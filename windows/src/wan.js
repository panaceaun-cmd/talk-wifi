'use strict';
// Связь через интернет. Своего сервера нет: зашифрованные пакеты передают общедоступные узлы MQTT (по TLS). Соответствует Wan.kt в Android.
// Узел видит только случайные на вид адреса ящиков, размер и время: содержимое и ники закрыты дважды (ключ пары контактов + сеанс или «конверт»).
const tls = require('tls'); const net = require('net'); const crypto = require('crypto');
const { EventEmitter } = require('events');

const SERVERS = ['tls:broker.hivemq.com:8883', 'tls:broker.emqx.io:8883'];
const MAX = 200 * 1024;
const hmac = (k, d) => crypto.createHmac('sha256', k).update(d).digest();
const varlen = (n) => { const o = []; do { let b = n % 128; n = Math.floor(n / 128); if (n) b |= 128; o.push(b); } while (n); return Buffer.from(o); };
const str = (s) => { const b = Buffer.from(s); return Buffer.concat([Buffer.from([b.length >> 8, b.length & 255]), b]); };
const frame = (h, ...p) => { const b = Buffer.concat(p); return Buffer.concat([Buffer.from([h]), varlen(b.length), b]); };

/** Минимальный клиент MQTT 3.1.1: один узел, вечное переподключение. */
class Mqtt extends EventEmitter {
  constructor(url, clientId) { super(); const [kind, host, port] = url.split(':'); Object.assign(this, { kind, host, port: Number(port), clientId, topics: new Set(), up: false, live: false, wait: 1000, pid: 0, buf: Buffer.alloc(0) }); }
  start() { this.on_ = true; this._open(); }
  /** Выход: договорить уже написанное, но больше ничего не принимать — непринятое узел отдаст при следующем запуске. */
  stop() { this.on_ = false; clearTimeout(this.timer); const s = this.sock; this.sock = null; if (s) { s.end(); setTimeout(() => s.destroy(), 1000).unref(); } this._drop(); }
  /** Сеть сменилась: если нас нет — подключиться сейчас, если есть — быстро проверить, жива ли связь. */
  kick() { if (!this.on_) return; this.wait = 1000; if (!this.sock) { clearTimeout(this.timer); this._open(); } else if (this.up) this._ping(4000); else { this._drop(); this._open(); } }
  _open() {
    if (!this.on_ || this.sock) return; this.buf = Buffer.alloc(0);
    const s = this.sock = this.kind === 'tcp' ? net.connect({ host: this.host, port: this.port }) : tls.connect({ host: this.host, port: this.port, servername: this.host });
    s.setNoDelay(true); const dead = setTimeout(() => s.destroy(), 12000);
    s.on(this.kind === 'tcp' ? 'connect' : 'secureConnect', () => s.write(frame(0x10, str('MQTT'), Buffer.from([4, 0, 0, 60]), str(this.clientId))));   // без «чистого сеанса»: важные сообщения ждут нас на узле
    s.on('data', (d) => { if (this.sock === s) { this.rx = Date.now(); this.buf = Buffer.concat([this.buf, d]); this._parse(); } });
    s.on('error', () => {}); s.once('close', () => { clearTimeout(dead); if (this.sock === s) { this._drop(); this._again(); } }); this.dead = dead;
  }
  _again() { if (!this.on_) return; clearTimeout(this.timer); this.timer = setTimeout(() => this._open(), this.wait + Math.random() * 300); this.wait = Math.min(this.wait * 2, 8000); }
  _drop() { const s = this.sock, was = this.up; this.sock = null; this.up = this.live = false; clearInterval(this.ka); clearTimeout(this.pong); clearTimeout(this.liveT); if (s) { s.destroy(); } if (was) this.emit('state'); }
  _ping(ms) { if (!this.up) return; const t = Date.now(), s = this.sock; this._w(Buffer.from([0xc0, 0])); clearTimeout(this.pong); this.pong = setTimeout(() => { if (this.sock === s && this.rx < t) { this._drop(); this.wait = 500; this._again(); } }, ms); }
  _w(b) { if (this.sock) this.sock.write(b); }
  _id() { this.pid = this.pid % 65535 + 1; return Buffer.from([this.pid >> 8, this.pid & 255]); }
  _parse() {
    while (this.buf.length >= 2 && this.sock) {
      let n = 0, m = 1, i = 1, b; do { if (i >= this.buf.length) return; if (i > 4) { this.sock.destroy(); return; } b = this.buf[i++]; n += (b & 127) * m; m *= 128; } while (b & 128);
      if (n > MAX) { this.sock.destroy(); return; } if (this.buf.length < i + n) return;
      const h = this.buf[0], p = Buffer.from(this.buf.subarray(i, i + n)); this.buf = this.buf.subarray(i + n); this._packet(h, p);
    }
  }
  _packet(h, p) {
    const k = h >> 4;
    if (k === 2) {
      if (p[1] !== 0) { this.sock.destroy(); return; }
      clearTimeout(this.dead); this.up = true; this.wait = 1000; this.ka = setInterval(() => this._ping(8000), 25000);
      // Метка самому себе: всё, что пришло раньше неё, лежало на узле, пока нас не было. Из такого берём только «конверты», а старые вызовы и сигналы — нет.
      this.mark = 'tw1/m/' + crypto.randomBytes(12).toString('hex'); this._sub([...this.topics, this.mark]); this._w(frame(0x30, str(this.mark))); this.liveT = setTimeout(() => this._live(), 4000);
    } else if (k === 3 && p.length >= 2) {
      const tl = p.readUInt16BE(0); let o = 2 + tl; const topic = p.toString('utf8', 2, o);
      if (h & 6) { this._w(Buffer.concat([Buffer.from([0x40, 2]), p.subarray(o, o + 2)])); o += 2; }
      if (topic === this.mark) this._live(); else this.emit('msg', topic, p.subarray(o), this.live);
    }
  }
  _live() { if (this.live || !this.up) return; this.live = true; clearTimeout(this.liveT); this._w(frame(0xa2, this._id(), str(this.mark))); this.emit('state'); }
  _sub(l) { for (let i = 0; i < l.length; i += 20) this._w(frame(0x82, this._id(), ...l.slice(i, i + 20).flatMap((t) => [str(t), Buffer.from([1])]))); }
  setTopics(want) {
    const add = [...want].filter((t) => !this.topics.has(t)), del = [...this.topics].filter((t) => !want.has(t)); this.topics = new Set(want); if (!this.up) return;
    if (add.length) this._sub(add); if (del.length) this._w(frame(0xa2, this._id(), ...del.map(str)));
  }
  publish(topic, b, qos) { if (!this.up || (!qos && this.sock.writableLength > 512 * 1024)) return false; this._w(qos ? frame(0x32, str(topic), this._id(), b) : frame(0x30, str(topic), b)); return true; }
}

class Wan extends EventEmitter {
  /** contacts() -> { адрес: { ek } }; событие 'packet' (адрес, пакет, свежий), 'request' (конверт), 'state'. */
  constructor({ encPriv, me, contacts, id, servers }) {
    super(); Object.assign(this, { encPriv, me, contacts }); this.pairs = new Map(); this.byTopic = new Map(); this.last = new Map();
    this.inbox = Wan.inboxOf(me); this.list = (servers || SERVERS).map((u) => new Mqtt(u, id));
    this.list.forEach((c) => { c.on('state', () => { if (!c.up) this.last.forEach((l) => l.delete(c)); this.emit('state'); }); c.on('msg', (t, b, live) => this._in(c, t, b, live)); });
  }
  static inboxOf(addr) { return 'tw1/i/' + crypto.createHash('sha256').update('tw-inbox|' + addr).digest('hex').slice(0, 40); }
  get up() { return this.list.some((c) => c.live); }
  start() { this.sync(); this.list.forEach((c) => c.start()); }
  stop() { this.list.forEach((c) => c.stop()); }
  kick() { this.list.forEach((c) => c.kick()); }
  _pair(a) {
    const ek = (this.contacts()[a] || {}).ek; if (!ek) return null; const old = this.pairs.get(a); if (old && old.ek === ek) return old;
    try {
      const pub = crypto.createPublicKey({ key: Buffer.from(ek, 'base64'), format: 'der', type: 'spki' }), sec = crypto.diffieHellman({ privateKey: this.encPriv, publicKey: pub });
      const [x, y] = [this.me, a].sort(), k = Buffer.from(crypto.hkdfSync('sha256', sec, Buffer.alloc(32), Buffer.from(`tw-wan|${x}|${y}`), 32)), box = (to) => 'tw1/' + hmac(k, 'to|' + to).toString('hex').slice(0, 40);
      const p = { ek, key: hmac(k, 'enc'), out: box(a), in: box(this.me) }; this.pairs.set(a, p); return p;
    } catch (e) { return null; }
  }
  /** Список контактов изменился: подписаться на их ящики. */
  sync() {
    this.byTopic.clear(); for (const a of Object.keys(this.contacts())) { const p = this._pair(a); if (p) this.byTopic.set(p.in, a); }
    const want = new Set([this.inbox, ...this.byTopic.keys()]); this.list.forEach((c) => c.setTopics(want));
  }
  _in(c, topic, b, live) {
    if (topic === this.inbox) { this.emit('request', b); return; }
    const a = this.byTopic.get(topic), p = a && this._pair(a); if (!p || b.length < 28) return;
    try {
      const d = crypto.createDecipheriv('aes-256-gcm', p.key, b.subarray(0, 12)); d.setAAD(Buffer.from(this.me)); d.setAuthTag(b.subarray(b.length - 16));
      const x = Buffer.concat([d.update(b.subarray(12, b.length - 16)), d.final()]); if (live) { if (!this.last.has(a)) this.last.set(a, new Map()); this.last.get(a).set(c, Date.now()); } this.emit('packet', a, x, live);
    } catch (e) { /* чужой мусор в ящике */ }
  }
  /** keep — хранить на узле, пока получателя нет; bulk — голос и файлы: только один, самый живой узел. */
  send(a, pkt, { keep, bulk } = {}) {
    const p = this._pair(a), on = this.list.filter((c) => c.up); if (!p || !on.length) return false;
    const iv = crypto.randomBytes(12), e = crypto.createCipheriv('aes-256-gcm', p.key, iv); e.setAAD(Buffer.from(a)); const b = Buffer.concat([iv, e.update(pkt), e.final(), e.getAuthTag()]);
    const l = bulk ? [this._best(a, on)] : on;
    let ok = false; for (const c of l) ok = c.publish(p.out, b, keep ? 1 : 0) || ok; return ok;
  }
  /** Узел для голоса и файлов: первый (они перечислены по надёжности), где собеседник слышен прямо сейчас, иначе — где слышали его последним. */
  _best(a, on) { const l = this.last.get(a) || new Map(), at = (c) => l.get(c) || 0, since = Math.min(Date.now() - 6000, Math.max(...on.map(at)) - 3000); return on.find((c) => at(c) >= since); }
  request(addr, b) { let ok = false; for (const c of this.list) if (c.up) ok = c.publish(Wan.inboxOf(addr), b, 1) || ok; return ok; }
}
module.exports = { Wan, Mqtt, SERVERS };
