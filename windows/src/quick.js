'use strict';
// Быстрый канал игры в одной сети: короткие пакеты UDP с устройства на устройство. То же, что Quick.kt на Android; описание — docs/PROTOCOL.md.
const dgram = require('dgram'), crypto = require('crypto'); const MAX = 8000;
class Quick {
  /** say(addr, obj) — через защищённую связь; ip(addr) — адрес собеседника в общей сети или ''; got(addr, text). */
  constructor(say, ip, got) { Object.assign(this, { say, ip, got }); this.peers = new Map(); this.s = null; this.port = 0; }
  _peer(a) { let p = this.peers.get(a); if (!p) this.peers.set(a, p = { a, me: crypto.randomBytes(16), sid: crypto.randomBytes(4).readInt32BE(0), key: null, port: 0, to: 0, out: 0, seen: 0, told: 0, ip: '', ipAt: 0 }); return p; }
  start() { if (this.s) return; const s = this.s = dgram.createSocket('udp4'); s.on('error', () => {}); s.on('message', (b) => this._in(b)); s.bind(0, () => { if (this.s !== s) return; this.port = s.address().port; try { s.setRecvBufferSize(262144); } catch (e) { /* не страшно */ } for (const p of this.peers.values()) this._tell(p); }); }
  stop() { const s = this.s; this.s = null; this.port = 0; this.peers.clear(); if (s) try { s.close(); } catch (e) { /* уже закрыт */ } }
  _tell(p) { if (!this.port) return; p.told = Date.now(); this.say(p.a, { t: 'ar', k: 'uq', p: this.port, i: p.sid, y: p.me.toString('base64') }); }
  on(a, m) { if (!this.s) return; const k = Buffer.from(String(m.y || ''), 'base64'), port = m.p | 0; if (k.length !== 16 || port < 1024 || port > 65535) return; const p = this._peer(a), same = p.to === (m.i | 0) && p.port === port; if (!same) p.seen = 0; p.key = k; p.to = m.i | 0; p.port = port; p.ipAt = 0; if (!same || Date.now() - p.told > 3000) this._tell(p); }
  /** from — номер отправителя: он новый в каждой игре, поэтому пара «ключ + счётчик» не повторяется. */
  static nonce(from, n) { const b = Buffer.alloc(12); b.writeInt32BE(from, 0); b.writeBigInt64BE(BigInt(n), 4); return b; }
  send(a, t) { if (!this.s) return false; const p = this._peer(a), now = Date.now(); if (!p.key) { if (now - p.told > 1500) this._tell(p); return false; } if (now - p.ipAt > 2000) { p.ip = this.ip(a); p.ipAt = now; } if (!p.ip) return false; const b = Buffer.from(t); if (b.length > MAX) return false;
    const n = ++p.out, c = crypto.createCipheriv('aes-128-gcm', p.key, Quick.nonce(p.sid, n)), e = Buffer.concat([c.update(b), c.final(), c.getAuthTag()]), h = Buffer.alloc(12); h.writeInt32BE(p.to, 0); h.writeBigInt64BE(BigInt(n), 4); try { this.s.send(Buffer.concat([h, e]), p.port, p.ip, (x) => { if (x) p.ipAt = 0; }); } catch (x) { return false; } return true; }
  _in(b) { if (b.length < 29) return; const sid = b.readInt32BE(0), n = Number(b.readBigInt64BE(4)); let p = null; for (const q of this.peers.values()) if (q.sid === sid) p = q; if (!p || n <= p.seen) return; try { const d = crypto.createDecipheriv('aes-128-gcm', p.me, Quick.nonce(p.to, n)); d.setAuthTag(b.subarray(b.length - 16)); const t = Buffer.concat([d.update(b.subarray(12, b.length - 16)), d.final()]).toString(); p.seen = n; this.got(p.a, t); } catch (e) { /* чужой или испорченный пакет */ } }
}
module.exports = { Quick, MAX };
