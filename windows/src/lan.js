'use strict';
// Связь по общей Wi-Fi сети: UDP-маячки для поиска + TCP-соединение. Протокол описан в docs/PROTOCOL.md (общий с Android).
const dgram = require('dgram');
const net = require('net');
const os = require('os');
const { EventEmitter } = require('events');

const PORT = 47600, MAX = 65536;

class Lan extends EventEmitter {
  constructor(myId, nick, opts = {}) {
    super();
    this.myId = myId; this.nick = nick; this.useUdp = opts.udp !== false;
    this.peers = new Map();   // "L:<uid>" -> {addr, port, uid, seen}
    this.conns = new Map(); this.replied = new Map();
    this.tcpPort = 0; this.running = false;
  }
  isLinked(id) { return this.conns.has(id); }
  ends(id) { const c = this.conns.get(id); return c ? [c.sock.localAddress || '', c.sock.remoteAddress || ''] : null; }

  start() {
    if (this.running) return;
    this.running = true;
    this.server = net.createServer((s) => this._link(s, false));
    this.server.on('error', () => {});
    this.server.listen(0, '0.0.0.0', () => {
      this.tcpPort = this.server.address().port;
      this.emit('ready');
      if (this.useUdp) this._startUdp();
    });
  }
  _startUdp() {
    this.udp = dgram.createSocket({ type: 'udp4', reuseAddr: true });
    this.udp.on('message', (m, r) => this._beacon(m, r));
    this.udp.on('error', () => {});
    this.udp.bind(PORT, () => {
      try { this.udp.setBroadcast(true); } catch (e) { /* ignore */ }
      this._sendBeacon();
      let n = 0; this.sweep(); this.timer = setInterval(() => { this._tick(); if (++n === 4 || n === 9 || n % 20 === 0) this.sweep(); else if (!this.conns.size && n % 5 === 0) this.sweep(); }, 3000);       // никого нет — ищем чаще
    });
  }
  stop() {
    this.running = false;
    clearInterval(this.timer); clearInterval(this.sweeper);
    try { this.server && this.server.close(); } catch (e) { /* ignore */ }
    try { this.udp && this.udp.close(); } catch (e) { /* ignore */ }
    for (const c of this.conns.values()) { c.silent = true; c.sock.destroy(); }
    this.conns.clear(); this.peers.clear();
  }
  refresh() { this.peers.clear(); this.replied.clear(); this._sendBeacon(); this.sweep(); }
  known() { return [...this.peers.values()].map((p) => ({ i: p.uid, n: p.nick || '', a: p.addr, p: p.port })); }
  /** Адрес, о котором рассказал проверенный собеседник. Только адреса домашних сетей. */
  hint(uid, nick, addr, port) {
    if (!uid || uid.length > 16 || uid === this.myId || !(port >= 1024 && port < 65536) || net.isIPv4(addr) === false || !/^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|169\.254\.)/.test(addr)) return;
    const id = 'L:' + uid, old = this.peers.get(id); if (old && Date.now() - old.seen < 7000) return;
    this.peers.set(id, { addr, port, uid, nick, seen: Date.now() + 18000 }); this.emit('found', id, nick, uid);
  }
  /** Многие телефоны и роутеры не пропускают широковещательные пакеты, поэтому изредка обращаемся к каждому адресу своей сети лично. */
  sweep() {
    if (!this.udp || !this.tcpPort) return; clearInterval(this.sweeper);
    const list = [];
    for (const l of Object.values(os.networkInterfaces())) for (const i of l || []) if (i.family === 'IPv4' && !i.internal && /^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(i.address)) { const b = i.address.split('.').slice(0, 3).join('.'); for (let k = 1; k < 255; k++) if (`${b}.${k}` !== i.address) list.push(`${b}.${k}`); }
    const msg = this._msg(); this.sweeper = setInterval(() => { for (let k = 0; k < 8; k++) { const a = list.pop(); if (!a) { clearInterval(this.sweeper); return; } this._to(a, msg); } }, 20);
  }
  _msg(reply) { return Buffer.from(JSON.stringify({ t: 'tw', v: 1, i: this.myId, n: this.nick, p: this.tcpPort, ...(reply ? { r: 1 } : {}) })); }
  _to(a, msg) { try { this.udp.send(msg, PORT, a, () => {}); } catch (e) { /* ignore */ } }

  _targets() {
    const t = new Set(['255.255.255.255']);
    for (const list of Object.values(os.networkInterfaces())) for (const i of list || []) {
      if (i.family !== 'IPv4' || i.internal) continue;
      const ip = i.address.split('.').map(Number), mk = i.netmask.split('.').map(Number);
      t.add(ip.map((x, k) => (x | (~mk[k] & 255))).join('.'));
    }
    return [...t];
  }
  _sendBeacon() {
    if (!this.udp || !this.tcpPort) return;
    const msg = this._msg(); for (const a of this._targets()) this._to(a, msg);
    for (const [id, p] of this.peers) if (!this.conns.has(id)) this._to(p.addr, msg);              // и лично каждому известному
  }
  _tick() {
    this._sendBeacon();
    const now = Date.now();
    for (const [id, p] of this.peers) if (now - p.seen > 12000) { this.peers.delete(id); this.emit('lost', id); }
  }
  _beacon(msg, rinfo) {
    try {
      const j = JSON.parse(msg.toString('utf8'));
      if (j.t !== 'tw' || typeof j.i !== 'string' || j.i === this.myId || !j.i || j.i.length > 16) return;
      const port = Number(j.p); if (!(port > 0 && port < 65536)) return;
      const id = 'L:' + j.i;
      this.peers.set(id, { addr: rinfo.address, port, uid: j.i, nick: String(j.n || '').slice(0, 20), seen: Date.now() });
      if (!j.r && Date.now() - (this.replied.get(id) || 0) > 2500) { this.replied.set(id, Date.now()); this._to(rinfo.address, this._msg(true)); }   // отвечаем лично: вдруг он нас не слышит
      this.emit('found', id, String(j.n || '').slice(0, 20), j.i);
    } catch (e) { /* чужой пакет */ }
  }

  connect(id) {
    const p = this.peers.get(id);
    if (!p) { this.emit('failed', id); return; }
    const s = net.connect({ host: p.addr, port: p.port });
    const t = setTimeout(() => { s.destroy(); this.emit('failed', id); }, 3000);
    s.once('connect', () => { clearTimeout(t); this._link(s, true, id); });
    s.once('error', () => { clearTimeout(t); this.emit('failed', id); });
  }
  disconnect(id) { const c = this.conns.get(id); if (c) c.sock.destroy(); }
  send(id, buf) {
    const c = this.conns.get(id); if (!c) return;
    const h = Buffer.alloc(4); h.writeUInt32BE(buf.length);
    c.sock.write(Buffer.concat([h, buf]));
  }
  _raw(c, buf) { const h = Buffer.alloc(4); h.writeUInt32BE(buf.length); c.sock.write(Buffer.concat([h, buf])); }

  /** Оба конца сразу присылают «hello» (свой id и ник), затем идёт обмен кадрами [4 байта длины][данные]. */
  _link(sock, outgoing, want) {
    sock.setNoDelay(true);
    const c = { sock, outgoing, id: '', buf: Buffer.alloc(0), silent: false, hello: false };
    this._raw(c, Buffer.from(JSON.stringify({ t: 'hello', i: this.myId, n: this.nick })));
    const timer = setTimeout(() => sock.destroy(), 5000);
    sock.on('data', (d) => { c.buf = Buffer.concat([c.buf, d]); this._parse(c, timer); });
    sock.on('error', () => sock.destroy());
    sock.on('close', () => { clearTimeout(timer); this._closed(c); if (want && c.id !== want && !this.conns.has(want)) this.emit('failed', want); });      // не поздоровались — это тоже неудача, иначе больше не попробуем
  }
  _parse(c, timer) {
    while (c.buf.length >= 4) {
      const n = c.buf.readUInt32BE(0);
      if (n <= 0 || n > MAX) { c.sock.destroy(); return; }
      if (c.buf.length < 4 + n) return;
      const frame = Buffer.from(c.buf.subarray(4, 4 + n));
      c.buf = c.buf.subarray(4 + n);
      if (!c.hello) {
        let h; try { h = JSON.parse(frame.toString('utf8')); } catch (e) { c.sock.destroy(); return; }
        if (h.t !== 'hello' || typeof h.i !== 'string' || !h.i || h.i === this.myId || h.i.length > 16) { c.sock.destroy(); return; }
        c.id = 'L:' + h.i; c.hello = true; clearTimeout(timer);
        if (!this._register(c)) { c.silent = true; c.sock.destroy(); return; }
        this.emit('linked', c.id, String(h.n || '').slice(0, 20));
      } else this.emit('data', c.id, frame);
    }
  }
  /** Если с этим устройством уже есть соединение, оставляем то, которое открыл тот, у кого id меньше (оба конца решают одинаково). */
  _register(c) {
    const old = this.conns.get(c.id);
    if (old) {
      const keepNew = (this.myId < c.id.slice(2)) === c.outgoing;
      if (!keepNew) return false;
      old.silent = true; old.sock.destroy();
    }
    this.conns.set(c.id, c); return true;
  }
  _closed(c) {
    if (c.id && !c.silent && this.conns.get(c.id) === c) { this.conns.delete(c.id); this.emit('closed', c.id); }
  }
}
module.exports = { Lan, PORT };
