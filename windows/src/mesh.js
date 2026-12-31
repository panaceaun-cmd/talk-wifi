'use strict';
// Сеть ретрансляции: связь с контактом через цепочку устройств. Соответствует Mesh.kt в Android (формат пакетов — docs/PROTOCOL.md).
const crypto = require('crypto');
const { Secure } = require('./secure');
const { Ident } = require('./ident');
const sealed = require('./sealed');

const RQ = 1, RP = 2, DATA = 3, SEALED = 4, BYE = 5, LOST = 6, HEAD = 43, NETTTL = 13;      // NETTTL — «отвечай через интернет»: у телефона включён мобильный интернет
const WAN = 99;                                                               // «число переходов» для связи через интернет
const DAY = 24 * 3600 * 1000;

class Mesh {
  constructor(net, ident, contacts, opts = {}) {
    this.net = net; this.ident = ident; this.contacts = contacts;            // contacts() -> { адрес: { pub(base64), name } }
    this.me = Ident.addr(ident.pub()); this.relay = true; this.relayedBytes = 0;
    this.tickMs = opts.tickMs || 3000;
    this.onJson = () => {}; this.onAudio = () => {}; this.onChange = () => {}; this.onTick = () => {}; this.onHello = () => {};
    this.routes = new Map(); this.seen = new Map(); this.sess = new Map(); this.pending = new Map(); this.until = new Map();
    this.pw = new Map(); this.lost = new Map(); this.duo = new Map(); this.srv = () => false; this.wan = null; this.wr = new Map(); this.wrqAt = new Map(); this.left = new Map();                   // связь через интернет: адрес -> до какого времени считаем его в сети
    this.rqAt = new Map(); this.probeAt = new Map(); this.carried = new Map(); this.wStart = 0; this.wCnt = 0;
  }
  neighbors() { return [...this.net.connected].filter((x) => !x.startsWith('m:')); }
  /** Путь к контакту: рядом → через цепочку устройств → через интернет. */
  raw(a) { const r = this.routes.get(a); return r && r.exp > Date.now() ? r : null; }
  near(a) { const r = this.raw(a); return r && r.hops > 1 && this._netFirst(a) ? null : r; }      // собеседник рядом по самому Wi-Fi — быстрее пути нет
  inNet(a) { return (this.wr.get(a) || 0) > Date.now() && !!(this.wan && this.wan.up); }
  /** Собеседник сам идёт к нам через интернет (у него включён мобильный) и просит отвечать так же, а не через соседние телефоны. */
  _netFirst(a) { return (this.pw.get(a) || 0) > Date.now() && this.inNet(a) && !this.wan.viaNear; }
  route(a) { return this.near(a) || ((this.wr.get(a) || 0) > Date.now() && this.wan && this.wan.up ? { via: 'W', hops: this.wan.viaNear ? WAN - 1 : WAN, exp: this.wr.get(a) } : null); }
  _tx(r, dst, b, o) { if (r.via === 'W') this.wan.send(dst, b, o); else this.net.sendBin(r.via, b); }
  // ---- интернет ----
  _wrq(a) { if (this.wan && this.wan.up) { this.wrqAt.set(a, Date.now()); const p = this._pkt(RQ, 1, this.me, a, Buffer.alloc(0)); this._see(Mesh._pid(p)); this.wan.send(a, p); } }
  /** Интернет появился или пропал. */
  onWan() { if (this.wan && this.wan.up) for (const a of Object.keys(this.contacts())) this._wrq(a); this.refresh(); }
  bye() { if (this.wan) for (const a of Object.keys(this.contacts())) if (this.wr.has(a)) this.wan.send(a, this._pkt(BYE, 1, this.me, a, Buffer.alloc(0))); }
  handleWan(a, b, live) {
    if (b.length < HEAD || b.toString('hex', 2, 18) !== a || b.toString('hex', 18, 34) !== this.me || this._see(Mesh._pid(b))) return;
    const kind = b[0]; if (kind === SEALED) { this._openSealed(a, b.subarray(HEAD)); return; }
    if (!live) return;                                                       // лежало на узле, пока нас не было: устарело
    if (kind === BYE) { this.wr.delete(a); this.left.set(a, Date.now()); this.refresh(); return; }
    if (Date.now() - (this.left.get(a) || 0) < 1500) { if (kind === RQ) setTimeout(() => this._wrq(a), 1600); return; }      // запоздалое по второму узлу не должно «оживить» ушедшего
    const fresh = !this.wr.has(a); this.wr.set(a, Date.now() + 75000);
    if (kind === DATA) { if (b[1] === NETTTL) this.pw.set(a, Date.now() + 20000); else this.pw.delete(a); }
    if (kind === RQ) { this.onHello(a); this.wan.send(a, this._pkt(RP, 1, this.me, a, Buffer.alloc(0))); if (fresh) this.pump(a); }
    else if (kind === RP) this.pump(a); else if (kind === DATA) this._data(a, b.subarray(HEAD));
    this.refresh();
  }
  hops(a) { const r = this.route(a); return r ? r.hops : null; }
  isDirect(a) { for (const [id, x] of this.net.linkAddr) if (x === a && this.net.connected.has(id)) return true; return false; }
  _see(pid) { if (this.seen.has(pid)) return true; this.seen.set(pid, 1); if (this.seen.size > 4000) this.seen.delete(this.seen.keys().next().value); return false; }

  _pkt(kind, ttl, src, dst, payload) {
    const h = Buffer.alloc(HEAD); h[0] = kind; h[1] = ttl;
    Buffer.from(src, 'hex').copy(h, 2); Buffer.from(dst, 'hex').copy(h, 18); crypto.randomBytes(8).copy(h, 34);
    return Buffer.concat([h, payload]);
  }
  static _pid(b) { return b.toString('hex', 34, 42); }
  static _hop(b, ttl, hops) { const c = Buffer.from(b); c[1] = Math.max(1, ttl - 1); c[42] = Math.min(255, hops + 1); return c; }
  _canRelay(sz) {
    if (!this.relay) return false;
    const n = Date.now(); if (n - this.wStart > 1000) { this.wStart = n; this.wCnt = 0; }
    if (++this.wCnt > 400) return false;                                    // защита от перегрузки
    this.relayedBytes += sz; return true;
  }

  start() { this.timer = setInterval(() => this._tick(), this.tickMs); }
  stop() { clearInterval(this.timer); }
  _tick() {
    const t = Date.now();
    for (const [a, u] of this.until) if (u < t) { this.until.delete(a); this.pending.delete(a); }
    for (const a of [...this.pending.keys()]) this.pump(a);
    for (const a of Object.keys(this.contacts())) {
      const n = this.raw(a), st = this.sess.get(a), alive = (this.wr.get(a) || 0) > t; if (!alive) this.wr.delete(a);
      if (t - (this.wrqAt.get(a) || 0) > (alive ? 30000 : 90000)) this._wrq(a);
      if ((!n || (n.exp !== Infinity && n.exp - t < 60000)) && t - (this.probeAt.get(a) || 0) > 15000) { this.probeAt.set(a, t); this._sendRq(a); }
      if (this.route(a) && !(st && st.authed)) this.pump(a);
    }
    for (const [k, c] of [...this.carried]) {
      if (c.exp < t) { this.carried.delete(k); continue; }
      const dst = c.b.toString('hex', 18, 34);
      if (this.raw(dst)) { this._forward(c.b, dst); this.carried.delete(k); }
    }
    this.refresh(); this.onTick();
  }
  onLink(id, pub) {
    const a = Ident.addr(pub); this.routes.set(a, { via: id, hops: 1, exp: Infinity }); this.pump(a);
    const t = Date.now();
    for (const c of this.carried.values()) if (c.exp > t && this._canRelay(c.b.length)) this.net.sendBin(id, Mesh._hop(c.b, c.b[1], c.b[42]));
    this.refresh();
  }
  onLinkDown(id) { for (const [a, r] of this.routes) if (r.via === id) { this.routes.delete(a); if (this.contacts()[a]) { this._sendRq(a); this._wrq(a); this.pump(a); } } this.refresh(); }     // связь рядом пропала — сразу ищем другой путь
  refreshAll() {
    for (const [a, r] of this.routes) if (r.exp !== Infinity) this.routes.delete(a);
    this.rqAt.clear(); this.probeAt.clear(); this.onWan();
    for (const a of Object.keys(this.contacts())) { const st = this.sess.get(a); if (st && !st.authed) this.sess.delete(a); this.pump(a); }
    this.refresh();
  }
  forget(a) { this.wr.delete(a); this.wrqAt.delete(a); this.sess.delete(a); this.pending.delete(a); this.until.delete(a); this.refresh(); }

  // ---- приём ----
  handle(from, b) {
    if (b.length < HEAD) return;
    const kind = b[0], ttl = b[1], hops = b[42], src = b.toString('hex', 2, 18), dst = b.toString('hex', 18, 34), pid = Mesh._pid(b);
    if (this._see(pid) || src === this.me) return;
    const old = this.routes.get(src);
    if (!old || (old.exp !== Infinity && (old.exp < Date.now() || hops + 1 <= old.hops))) this.routes.set(src, { via: from, hops: hops + 1, exp: Date.now() + 120000 });
    const mine = dst === this.me;
    if (kind === RQ) {
      if (mine) { const r = this.contacts()[src] && this.raw(src); if (r) this.net.sendBin(r.via, this._pkt(RP, 12, this.me, src, Buffer.alloc(0))); }   // отвечаем только контактам
      else if (ttl > 1 && this._canRelay(b.length)) for (const n of this.neighbors()) if (n !== from) this.net.sendBin(n, Mesh._hop(b, ttl, hops));
    } else if (kind === RP) { if (mine) { this.pump(src); this.refresh(); } else this._forward(b, dst); }
    else if (kind === DATA) { if (mine) this._data(src, b.subarray(HEAD)); else this._forward(b, dst); }
    else if (kind === SEALED) { if (mine) this._openSealed(src, b.subarray(HEAD)); else this._relayOrCarry(b, dst, from, pid); }
    else if (kind === LOST) { if (!mine) this._forward(b, dst); else if (b.length === 59) { const x = b.toString('hex', 43), r = this.routes.get(x); if (r && r.via === from && r.exp !== Infinity) { this.routes.delete(x); this._sendRq(x); this._wrq(x); this.refresh(); } } }      // сосед больше не знает дороги: не ждать, пока путь устареет сам
  }
  _forward(b, dst) {
    if (b[1] <= 1 || !this._canRelay(b.length)) return;
    const r = this.raw(dst); if (r) { this.net.sendBin(r.via, Mesh._hop(b, b[1], b[42])); return; }
    if (b[0] !== DATA) return; const src = b.toString('hex', 2, 18), k = src + dst, t = Date.now(); if (t - (this.lost.get(k) || 0) < 2000) return; if (this.lost.size > 200) this.lost.clear(); this.lost.set(k, t);
    const q = this.raw(src); if (q) this.net.sendBin(q.via, this._pkt(LOST, 12, this.me, src, Buffer.from(dst, 'hex')));
  }
  _relayOrCarry(b, dst, from, pid) {
    if (!this.relay || b[1] <= 1) return;
    const r = this.raw(dst);
    if (r && r.via !== from) { this._forward(b, dst); return; }
    if (this.carried.size >= 100) this.carried.delete(this.carried.keys().next().value);
    this.carried.set(pid, { b: Buffer.from(b), exp: Date.now() + DAY });
  }
  _openSealed(src, payload) {
    const c = this.contacts()[src]; if (!c) return;                          // от незнакомых адресов ничего не принимаем
    const j = sealed.open(payload, Buffer.from(c.pub, 'base64'), this.ident);
    if (j && ['chat', 'gm', 'g', 'ack', 'fo', 'fn', 'fx', 'cd', 'rd'].includes(j.t)) this.onJson(src, j);
  }
  sendSealed(dst, payload) {
    const p = this._pkt(SEALED, 30, this.me, dst, payload); this._see(Mesh._pid(p));
    const r = this.near(dst); if (r) this.net.sendBin(r.via, p); else for (const n of this.neighbors()) this.net.sendBin(n, p);
    if (this.wan && (!r || r.exp !== Infinity)) this.wan.send(dst, p, { keep: true });      // и через интернет: узел сохранит, если получателя пока нет; повтор он отбросит
  }
  _data(src, p) {
    const c = this.contacts()[src]; if (!c || !p.length) return;
    try {
      if (p[0] === 0) {                                                      // обмен временными ключами
        const pk = p.subarray(1).toString('base64'); let st = this.sess.get(src);
        if (st && st.s.peerKey === pk) { if (!st.authed) { this._sendHk(src, st); this._sendId(src, st); } return; }   // повторяет ключ — значит, наш ответ потерялся
        if (!st || st.s.ready) { st = { s: new Secure(), authed: false, idSent: false, hkSent: false }; this.sess.set(src, st); }
        if (!st.hkSent) this._sendHk(src, st);
        st.s.accept(pk); st.authed = false; st.idSent = false; this._sendId(src, st);
      } else if (p[0] === 1) {
        const st = this.sess.get(src); if (!st || !st.s.ready) return;
        const plain = st.s.decrypt(p.subarray(1)); if (!plain.length) return;
        if (plain[0] === 0x4a) {
          const j = JSON.parse(plain.toString('utf8', 1));
          if (j.t === 'id') { if (!st.authed) this._authId(src, c, st, j); else if (!j.re) this._sendId(src, st, true); }   // мы уже проверили его, а он нас ещё нет: повторяем
          else if (st.authed) this.onJson(src, j);
        } else if (plain[0] === 0x41 && st.authed) this.onAudio(src, plain.subarray(1));
        else if (plain[0] === 0x42 && st.authed) for (let i = 1; i + 2 <= plain.length;) { const n = plain.readUInt16BE(i); i += 2; if (!n || i + n > plain.length) break; this.onAudio(src, plain.subarray(i, i + n)); i += n; }      // два кусочка голоса сразу: через сервер так вдвое меньше пакетов
      }
    } catch (e) { /* повреждённый или чужой пакет */ }
  }
  _authId(src, c, st, j) {
    const pub = Buffer.from(String(j.k), 'base64'), sig = Buffer.from(String(j.sig), 'base64');
    if (pub.length > 200 || Ident.addr(pub) !== src || pub.toString('base64') !== c.pub || !Ident.verify(pub, st.s.verifyData(), sig)) return;
    st.authed = true; this.pump(src); this.refresh();
  }

  // ---- отправка ----
  _sendData(dst, payload, o) { const r = this.route(dst); if (r) this._tx(r, dst, this._pkt(DATA, 12, this.me, dst, payload), o); }
  _sendHk(dst, st) { st.hkSent = true; this._sendData(dst, Buffer.concat([Buffer.from([0]), st.s.pubDer])); }
  _sendEnc(dst, st, tag, body, o) { this._sendData(dst, Buffer.concat([Buffer.from([1]), st.s.encrypt(Buffer.concat([Buffer.from([tag]), body]))]), o); }
  _sendId(dst, st, re) {
    st.idSent = true;
    this._sendEnc(dst, st, 0x4a, Buffer.from(JSON.stringify({ t: 'id', ...(re ? { re: 1 } : {}), k: this.ident.pub().toString('base64'), sig: this.ident.sign(st.s.signData()).toString('base64') })));
  }
  _sendRq(dst) {
    const t = Date.now(); if (t - (this.rqAt.get(dst) || 0) < Math.min(3000, this.tickMs)) return;
    this.rqAt.set(dst, t);
    const p = this._pkt(RQ, 10, this.me, dst, Buffer.alloc(0)); this._see(Mesh._pid(p));
    for (const n of this.neighbors()) this.net.sendBin(n, p);
  }
  /** Найти маршрут → обменяться ключами → проверить подпись → отправить накопленное. */
  pump(dst) {
    if (!this.contacts()[dst] || this.isDirect(dst)) return;
    if (!this.route(dst)) { this._sendRq(dst); if (Date.now() - (this.wrqAt.get(dst) || 0) > 5000) this._wrq(dst); return; }
    let st = this.sess.get(dst);
    if (!st) { st = { s: new Secure(), authed: false, idSent: false, hkSent: false }; this.sess.set(dst, st); }
    if (!st.s.ready) { this._sendHk(dst, st); return; }
    if (!st.authed) this._sendId(dst, st);
    if (st.authed) { const q = this.pending.get(dst); this.pending.delete(dst); (q || []).forEach((b) => this._sendEnc(dst, st, 0x4a, b)); }
  }
  sendJson(dst, j) {
    if (!this.contacts()[dst]) return;
    const body = Buffer.from(JSON.stringify(j)), st = this.sess.get(dst);
    if (st && st.authed && this.route(dst)) { this._sendEnc(dst, st, 0x4a, body, { bulk: j.t === 'fc' || (j.t === 'ar' && j.k === 'm') }); return; }
    if (j.t === 'chat' || j.t === 'wipe') {
      const q = this.pending.get(dst) || []; if (q.length < 50) q.push(body);
      this.pending.set(dst, q); this.until.set(dst, Date.now() + 90000);
    }
    this.pump(dst);
  }
  /** Голос — напрямую, по цепочке устройств рядом или через прямой канал соседа с интернетом (tun). А если ничего этого нет и настройка разрешает — через сервер: голос зашифрован для собеседника. */
  sendAudio(dst, frame) { const st = this.sess.get(dst); if (!st || !st.authed) return; if (this.near(dst)) this._sendEnc(dst, st, 0x41, frame, { bulk: true }); else if (this.tun && this.tun.on(dst)) this.tun.send(dst, this._pkt(DATA, 1, this.me, dst, Buffer.concat([Buffer.from([1]), st.s.encrypt(Buffer.concat([Buffer.from([0x41]), frame]))]))); else if (this.srv() && this.inNet(dst)) { const a = this.duo.get(dst); this.duo.delete(dst); if (!a) this.duo.set(dst, frame); else this._sendEnc(dst, st, 0x42, Buffer.concat([a, frame].flatMap((f) => [Buffer.from([f.length >> 8, f.length & 255]), f])), { bulk: true }); } }
  /** Сервера сейчас нет, а канал через соседа есть: сигналы (например, «отбой») идут по нему. */
  tunJson(dst, j) { const st = this.sess.get(dst); if (!st || !st.authed || !this.tun || !this.tun.on(dst)) return false; this.tun.send(dst, this._pkt(DATA, 1, this.me, dst, Buffer.concat([Buffer.from([1]), st.s.encrypt(Buffer.concat([Buffer.from([0x4a]), Buffer.from(JSON.stringify(j))]))]))); return true; }
  handleTun(a, b) { if (b.length < HEAD || b[0] !== DATA || b.toString('hex', 2, 18) !== a || b.toString('hex', 18, 34) !== this.me || this._see(Mesh._pid(b))) return; this._data(a, b.subarray(HEAD)); }

  /** Контакты, до которых есть защищённый путь, попадают в список подключённых как «m:адрес». */
  refresh() {
    const cs = this.contacts();
    const want = new Set(Object.keys(cs).filter((a) => { const st = this.sess.get(a); return st && st.authed && this.route(a) && !this.isDirect(a); }));
    for (const id of [...this.net.connected]) if (id.startsWith('m:') && !want.has(id.slice(2))) this.net.connected.delete(id);
    for (const a of want) this.net.connected.add('m:' + a);
    this.onChange();
  }
}
module.exports = { Mesh, WAN };
