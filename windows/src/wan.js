'use strict';
// Связь через интернет. Своего сервера нет: зашифрованные пакеты передают общедоступные узлы MQTT (по TLS). Соответствует Wan.kt в Android.
// Узел видит только случайные на вид адреса ящиков, размер и время: содержимое и ники закрыты дважды (ключ пары контактов + сеанс или «конверт»).
const tls = require('tls'); const net = require('net'); const crypto = require('crypto');
const { EventEmitter } = require('events');

// Первый — свой сервер (папка server), остальные — запасные.
const SERVERS = ['wss:talk-wifi.panacea-universal.workers.dev:443', 'tls:broker.hivemq.com:8883', 'tls:broker.emqx.io:8883'];
const MAX = 200 * 1024;
/** WebSocket поверх готового соединения: для своего сервера (Cloudflare). Снаружи ведёт себя как обычный сокет. */
class Ws extends EventEmitter {
  constructor(sock, host) {
    super(); this.sock = sock; this.host = host; this.raw = Buffer.alloc(0); this.open = false;
    sock.on('data', (d) => { this.raw = Buffer.concat([this.raw, d]); this._read(); }); sock.on('error', (e) => this.emit('error', e)); sock.once('close', () => this.emit('close'));
  }
  hello() { this.sock.write(`GET /mqtt HTTP/1.1\r\nHost: ${this.host}\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Key: ${crypto.randomBytes(16).toString('base64')}\r\nSec-WebSocket-Version: 13\r\nSec-WebSocket-Protocol: mqtt\r\n\r\n`); }
  _read() {
    if (!this.open) { const i = this.raw.indexOf('\r\n\r\n'); if (i < 0) { if (this.raw.length > 16384) this.destroy(); return; } if (!/^HTTP\/1\.1 101 /.test(this.raw.toString('latin1', 0, 20))) { this.destroy(); return; } this.raw = this.raw.subarray(i + 4); this.open = true; this.emit('open'); }
    while (this.raw.length >= 2) {
      const b = this.raw; let n = b[1] & 127, o = 2; if (n === 126) { if (b.length < 4) return; n = b.readUInt16BE(2); o = 4; } else if (n === 127) { if (b.length < 10) return; n = Number(b.readBigUInt64BE(2)); o = 10; }
      if (n > MAX + 1024 || b[1] & 128) { this.destroy(); return; } if (b.length < o + n) return; const op = b[0] & 15, x = Buffer.from(b.subarray(o, o + n)); this.raw = b.subarray(o + n);
      if (op === 8) { this.destroy(); return; } if (op === 9) this._frame(10, x); else if (op <= 2) this.emit('data', x);
    }
  }
  _frame(op, d) {
    const h = d.length < 126 ? Buffer.from([128 | op, 128 | d.length]) : d.length < 65536 ? Buffer.from([128 | op, 254, d.length >> 8, d.length & 255]) : Buffer.concat([Buffer.from([128 | op, 255, 0, 0, 0, 0]), Buffer.from([d.length >>> 24, (d.length >> 16) & 255, (d.length >> 8) & 255, d.length & 255])]);
    const m = crypto.randomBytes(4), x = Buffer.from(d); for (let i = 0; i < x.length; i++) x[i] ^= m[i & 3]; this.sock.write(Buffer.concat([h, m, x]));
  }
  write(b) { this._frame(2, b); } get writableLength() { return this.sock.writableLength; } setNoDelay(v) { this.sock.setNoDelay(v); } end() { this.sock.end(); } destroy() { this.sock.destroy(); }
}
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
    const plain = this.kind === 'tcp' || this.kind === 'ws', ws = this.kind[0] === 'w', base = plain ? net.connect({ host: this.host, port: this.port }) : tls.connect({ host: this.host, port: this.port, servername: this.host }); const s = this.sock = ws ? new Ws(base, this.host) : base;
    s.setNoDelay(true); const dead = setTimeout(() => s.destroy(), 12000);
    if (ws) base.on(plain ? 'connect' : 'secureConnect', () => s.hello());
    s.on(ws ? 'open' : plain ? 'connect' : 'secureConnect', () => s.write(frame(0x10, str('MQTT'), Buffer.from([4, 0, 0, 60]), str(this.clientId))));   // без «чистого сеанса»: важные сообщения ждут нас на узле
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
      clearTimeout(this.dead); this.up = true; this.wait = 1000; this.ka = setInterval(() => { this._ping(8000); this._ice(); }, 25000);
      // Метка самому себе: всё, что пришло раньше неё, лежало на узле, пока нас не было. Из такого берём только «конверты», а старые вызовы и сигналы — нет.
      this.mark = 'tw1/m/' + crypto.randomBytes(12).toString('hex'); this._sub([...this.topics, this.mark]); this._w(frame(0x30, str(this.mark))); this.liveT = setTimeout(() => this._live(), 4000);
    } else if (k === 3 && p.length >= 2) {
      const tl = p.readUInt16BE(0); let o = 2 + tl; const topic = p.toString('utf8', 2, o);
      if (h & 6) { this._w(Buffer.concat([Buffer.from([0x40, 2]), p.subarray(o, o + 2)])); o += 2; }
      if (topic === this.mark) this._live(); else if (topic === 'tw1/ice') { try { this.emit('ice', JSON.parse(p.toString('utf8', o))); } catch (e) { /* мусор */ } } else this.emit('msg', topic, p.subarray(o), this.live);
    }
  }
  _live() { if (this.live || !this.up) return; this.live = true; clearTimeout(this.liveT); this._w(frame(0xa2, this._id(), str(this.mark))); this._ice(); this.emit('state'); }
  /** Временный пропуск к ретранслятору видео: только на своём сервере, действует 6 часов, обновляем через 5. */
  _ice() { if (this.kind[0] !== 'w' || !this.live || Date.now() - (this.iceAt || 0) < 5 * 3600 * 1000) return; this.iceAt = Date.now(); this._w(frame(0x30, str('tw1/ice'))); }
  _sub(l) { for (let i = 0; i < l.length; i += 20) this._w(frame(0x82, this._id(), ...l.slice(i, i + 20).flatMap((t) => [str(t), Buffer.from([1])]))); }
  setTopics(want) {
    const add = [...want].filter((t) => !this.topics.has(t)), del = [...this.topics].filter((t) => !want.has(t)); this.topics = new Set(want); if (!this.up) return;
    if (add.length) this._sub(add); if (del.length) this._w(frame(0xa2, this._id(), ...del.map(str)));
  }
  publish(topic, b, qos) { if (!this.up || (!qos && this.sock.writableLength > 512 * 1024)) return false; this._w(qos ? frame(0x32, str(topic), this._id(), b) : frame(0x30, str(topic), b)); return true; }
}

/** «Узел» через соседа: у нас интернета нет, а у него есть. Он передаёт наши запечатанные пакеты, прочитать их не может. */
class Near extends EventEmitter {
  constructor(wan) { super(); this.wan = wan; this.id = null; this.h = 0; this.was = null; this.topics = new Set(); this.n = -1; this.heard = new Map(); this.tx = () => {}; }
  get up() { return !!this.id && !this.wan.direct; } get live() { return this.up; }
  set(id, h) { this.id = id; this.h = h; this.check(); }
  check() { const now = this.up ? this.id : null; if (now === this.was) return; if (this.was) this.tx(this.was, { t: 'gs', l: [] }); this.was = now; if (now) this._ask(); this.emit('state'); }
  _ask() { this.tx(this.id, { t: 'gs', l: [...this.topics].slice(0, 800) }); }
  setTopics(want) { const same = want.size === this.topics.size && [...want].every((t) => this.topics.has(t)); this.topics = new Set(want); if (this.up && !same) this._ask(); }
  /** n — номер узла у соседа, где этого человека слышно: голос и файлы идут только через него, а не через все сразу. */
  publish(topic, b, qos, n = -1) { if (!this.up) return false; this.tx(this.id, { t: 'gp', p: topic, d: b.toString('base64'), ...(qos ? { q: 1 } : {}), ...(n >= 0 ? { n } : {}) }); return true; }
  hear(a) { if (this.n < 0) return; let m = this.heard.get(a); if (!m) this.heard.set(a, m = new Map()); m.set(this.n, Date.now()); }
  best(a) { const m = this.heard.get(a); if (!m) return -1; const since = Math.min(Date.now() - 6000, Math.max(...m.values()) - 3000); return Math.min(...[...m].filter((x) => x[1] >= since).map((x) => x[0])); }
  start() {} stop() { this.id = null; } kick() { if (this.up) this._ask(); }
}

class Wan extends EventEmitter {
  /** contacts() -> { адрес: { ek } }; событие 'packet' (адрес, пакет, свежий), 'request' (конверт), 'state'. */
  constructor({ encPriv, me, contacts, id, servers }) {
    super(); Object.assign(this, { encPriv, me, contacts }); this.pairs = new Map(); this.byTopic = new Map(); this.last = new Map();
    this.ice = []; this.iceT = 0; this.inbox = Wan.inboxOf(me); this.nodes = (servers || SERVERS).map((u) => new Mqtt(u, id)); this.near = new Near(this); this.list = [...this.nodes, this.near]; this.number = ''; this.guest = new Set();
    this.list.forEach((c) => { c.on('state', () => { if (!c.up) this.last.forEach((l) => l.delete(c)); if (c !== this.near) this.near.check(); this.emit('state'); }); c.on('ice', (j) => { const l = (Array.isArray(j.iceServers) ? j.iceServers : []).filter((x) => x && x.username).map((x) => ({ urls: [].concat(x.urls).filter((u) => /^turns?:/.test(u) && !/:53[?]?/.test(u)), username: String(x.username), credential: String(x.credential) })); if (l.length) { this.ice = l; this.iceT = Date.now(); } this.emit('state'); }); c.on('msg', (t, b, live) => this._in(c, t, b, live)); });
  }
  static inboxOf(addr) { return 'tw1/i/' + crypto.createHash('sha256').update('tw-inbox|' + addr).digest('hex').slice(0, 40); }
  /** Есть ли свой интернет; иначе — через соседа. */
  get direct() { return this.nodes.some((c) => c.live); }
  get viaNear() { return !this.direct && this.near.up; }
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
    const want = new Set([this.inbox, ...(this.number ? [this.number] : []), ...this.byTopic.keys(), ...this.guest]); this.list.forEach((c) => c.setTopics(want));
  }
  _in(c, topic, b, live) {
    if (this.guest.has(topic)) this.emit('guest', topic, b, live, c === this.near ? this.near.n : this.nodes.indexOf(c));                   // это соседу, у которого своего интернета нет
    if (topic === this.inbox) { this.emit('request', b); return; } if (topic === this.number) { this.emit('number', b); return; }
    const a = this.byTopic.get(topic), p = a && this._pair(a); if (!p || b.length < 28) return;
    try {
      const d = crypto.createDecipheriv('aes-256-gcm', p.key, b.subarray(0, 12)); d.setAAD(Buffer.from(this.me)); d.setAuthTag(b.subarray(b.length - 16));
      const x = Buffer.concat([d.update(b.subarray(12, b.length - 16)), d.final()]); if (live) { if (!this.last.has(a)) this.last.set(a, new Map()); this.last.get(a).set(c, Date.now()); if (c === this.near) c.hear(a); } this.emit('packet', a, x, live);
    } catch (e) { /* чужой мусор в ящике */ }
  }
  /** keep — хранить на узле, пока получателя нет; bulk — голос и файлы: только один, самый живой узел. */
  send(a, pkt, { keep, bulk } = {}) {
    const p = this._pair(a), on = this.list.filter((c) => c.up); if (!p || !on.length) return false;
    const iv = crypto.randomBytes(12), e = crypto.createCipheriv('aes-256-gcm', p.key, iv); e.setAAD(Buffer.from(a)); const b = Buffer.concat([iv, e.update(pkt), e.final(), e.getAuthTag()]);
    const l = bulk ? [this._best(a, on)] : on;
    let ok = false; for (const c of l) ok = c.publish(p.out, b, keep ? 1 : 0, bulk && c === this.near ? c.best(a) : -1) || ok; return ok;
  }
  /** Узел для голоса и файлов: первый (они перечислены по надёжности), где собеседник слышен прямо сейчас, иначе — где слышали его последним. */
  _best(a, on) { const l = this.last.get(a) || new Map(), at = (c) => l.get(c) || 0, since = Math.min(Date.now() - 6000, Math.max(...on.map(at)) - 3000); return on.find((c) => at(c) >= since); }
  request(addr, b) { return this.put(Wan.inboxOf(addr), b, true); }
  /** n — просьба соседа отправить только через этот узел; если его сейчас нет — через все. */
  put(topic, b, keep, n = -1) { if (this.viaNear) return this.near.publish(topic, b, keep ? 1 : 0, n); const one = this.nodes[n]; let ok = false; for (const c of one && one.live ? [one] : this.list) if (c.up) ok = c.publish(topic, b, keep ? 1 : 0) || ok; return ok; }
}
module.exports = { Wan, Mqtt, SERVERS };
