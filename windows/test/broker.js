'use strict';
// Маленький узел MQTT для проверок: сеансы, очередь для отсутствующих (в том числе QoS 0 — как у настоящих EMQX), можно «выдернуть кабель».
const net = require('net');
const len = (n) => { const o = []; do { let b = n % 128; n = Math.floor(n / 128); if (n) b |= 128; o.push(b); } while (n); return Buffer.from(o); };
const pk = (h, ...p) => { const b = Buffer.concat(p); return Buffer.concat([Buffer.from([h]), len(b.length), b]); };
class Broker {
  constructor() { this.ses = new Map(); this.socks = new Set(); this.bytes = 0; this.topics = new Set(); this.dead = false; this.log = []; }
  listen(port = 0) { return new Promise((r) => { this.srv = net.createServer((s) => this._conn(s)); this.srv.listen(port, '0.0.0.0', () => { this.port = this.srv.address().port; r(this); }); }); }
  /** Обрыв: соединения рвутся и новые не принимаются. hang — молча замолчать, не закрывая. */
  cut(on, hang) { this.dead = on; this.hang = on && hang; if (on && !hang) for (const s of this.socks) s.destroy(); }
  /** Сеть пропала только у одного: его не пускаем, остальные работают. */
  only(id, off) { this.ban = off ? id : null; const c = this.ses.get(id); if (off && c && c.s) c.s.destroy(); }
  close() { this.socks.forEach((s) => s.destroy()); this.srv.close(); }
  _conn(s) {
    if (this.dead && !this.hang) { s.destroy(); return; } this.socks.add(s); s.on('error', () => {}); let buf = Buffer.alloc(0), c = null; s.on('close', () => { this.socks.delete(s); if (c && c.s === s) c.s = null; });
    s.on('data', (d) => { if (this.hang) return; this.bytes += d.length; buf = Buffer.concat([buf, d]); for (;;) {
      if (buf.length < 2) return; let n = 0, m = 1, i = 1, b; do { if (i >= buf.length) return; b = buf[i++]; n += (b & 127) * m; m *= 128; } while (b & 128); if (buf.length < i + n) return; const h = buf[0], p = Buffer.from(buf.subarray(i, i + n)); buf = buf.subarray(i + n); const k = h >> 4;
      if (k === 1) { const id = p.toString('utf8', 12); c = this.ses.get(id); const present = c ? 1 : 0; if (this.ban === id) { s.destroy(); c = null; return; } if (!c) { c = { t: new Set(), q: [], in: [] }; this.ses.set(id, c); } if (c.s) c.s.destroy(); c.s = s; s.write(pk(0x20, Buffer.from([present, 0]))); c.q = c.in.splice(0).concat(c.q); c.q.splice(0).forEach((x) => { s.write(x); if (x[0] === 0x32) c.in.push(x); }); }
      else if (k === 4) c.in.shift();
      else if (k === 8 || k === 10) { let o = 2; const r = []; while (o < p.length) { const l = p.readUInt16BE(o), t = p.toString('utf8', o + 2, o + 2 + l); o += 2 + l + (k === 8 ? 1 : 0); if (k === 8) { c.t.add(t); r.push(1); } else c.t.delete(t); } s.write(k === 8 ? pk(0x90, p.subarray(0, 2), Buffer.from(r)) : pk(0xb0, p.subarray(0, 2))); }
      else if (k === 3) { const l = p.readUInt16BE(0), t = p.toString('utf8', 2, 2 + l); let o = 2 + l; const q = h & 6; if (q) { s.write(pk(0x40, p.subarray(o, o + 2))); o += 2; } this.topics.add(t); this.log.push(p); if (this.log.length > 5000) this.log.shift();
        const out = pk(q ? 0x32 : 0x30, p.subarray(0, 2 + l), q ? Buffer.from([0, 9]) : Buffer.alloc(0), p.subarray(o)); for (const x of this.ses.values()) if (x.t.has(t)) { if (x.s) { x.s.write(out); if (q) x.in.push(out); } else if (x.q.length < 1000) x.q.push(out); } }
      else if (k === 12) s.write(Buffer.from([0xd0, 0]));
    } });
  }
}
module.exports = { Broker };
if (require.main === module) new Broker().listen(Number(process.argv[2]) || 1883).then((b) => console.log('узел на порту', b.port));
