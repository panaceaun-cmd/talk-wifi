// Сервер Talk Wi-Fi: маленький узел MQTT 3.1.1 поверх WebSocket (Cloudflare Worker + Durable Object).
// Передаёт зашифрованные пакеты между ящиками и хранит важные (QoS 1), пока получателя нет. Прочитать содержимое не может. Журналов не ведёт.
// Ящик tw1/ice — выдача временного пропуска к ретранслятору видео (TURN), если заданы секреты TURN_ID и TURN_KEY.
import { DurableObject } from 'cloudflare:workers';
const DAY = 86400000, KEEP = 7 * DAY, MAXQ = 300, MAXSUB = 1000, MAXPKT = 200 * 1024;
const enc = new TextEncoder(), dec = new TextDecoder();
const cat = (...a) => { const o = new Uint8Array(a.reduce((n, x) => n + x.length, 0)); let i = 0; for (const x of a) { o.set(x, i); i += x.length; } return o; };
const str = (s) => { const b = enc.encode(s); return cat(Uint8Array.of(b.length >> 8, b.length & 255), b); };
const pk = (h, ...p) => { const b = cat(...p), l = []; let n = b.length; do { let x = n % 128; n = Math.floor(n / 128); if (n) x |= 128; l.push(x); } while (n); return cat(Uint8Array.of(h, ...l), b); };

export default {
  async fetch(req, env) {
    if (new URL(req.url).pathname !== '/mqtt') return new Response('Talk Wi-Fi: сервер работает', { headers: { 'content-type': 'text/plain; charset=utf-8' } });
    if (req.headers.get('Upgrade') !== 'websocket') return new Response('нужен WebSocket', { status: 426 });
    return env.HUB.get(env.HUB.idFromName('main')).fetch(req);
  },
};

export class Hub extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env); this.sql = ctx.storage.sql; this.rate = new Map();
    this.sql.exec('CREATE TABLE IF NOT EXISTS sub(topic TEXT, cid TEXT, PRIMARY KEY(topic, cid)) WITHOUT ROWID; ' +
      'CREATE INDEX IF NOT EXISTS sub_cid ON sub(cid); CREATE TABLE IF NOT EXISTS seen(cid TEXT PRIMARY KEY, t INTEGER); ' +
      'CREATE TABLE IF NOT EXISTS q(id INTEGER PRIMARY KEY AUTOINCREMENT, cid TEXT, topic TEXT, body BLOB, t INTEGER); CREATE INDEX IF NOT EXISTS q_cid ON q(cid, id); ' +
      'CREATE TABLE IF NOT EXISTS ice(who TEXT, day INTEGER, n INTEGER, PRIMARY KEY(who, day)) WITHOUT ROWID;');
  }
  async fetch(req) {
    const [a, b] = Object.values(new WebSocketPair()); this.ctx.acceptWebSocket(b); b.serializeAttachment({ ip: req.headers.get('CF-Connecting-IP') || '?' });
    if (!(await this.ctx.storage.getAlarm())) await this.ctx.storage.setAlarm(Date.now() + DAY);
    return new Response(null, { status: 101, webSocket: a, headers: { 'Sec-WebSocket-Protocol': 'mqtt' } });
  }
  /** Раз в сутки: убрать неполученное за 7 дней и тех, кто не заходил месяц. */
  async alarm() {
    const t = Date.now(); this.sql.exec('DELETE FROM q WHERE t < ?', t - KEEP); this.sql.exec('DELETE FROM ice WHERE day < ?', Math.floor(t / DAY) - 1);
    this.sql.exec('DELETE FROM sub WHERE cid IN (SELECT cid FROM seen WHERE t < ?)', t - 30 * DAY); this.sql.exec('DELETE FROM seen WHERE t < ?', t - 30 * DAY); await this.ctx.storage.setAlarm(t + DAY);
  }
  _live(cid) { for (const w of this.ctx.getWebSockets()) { const s = w.deserializeAttachment(); if (s && s.cid === cid && w.readyState === 1) return w; } return null; }
  _send(w, b) { try { w.send(b); return true; } catch { return false; } }
  webSocketMessage(w, m) {
    if (typeof m === 'string') { w.close(1003); return; } const s = w.deserializeAttachment(), d = new Uint8Array(m);
    const r = this.rate.get(w) || { t: 0, n: 0 }, now = Date.now(); if (now - r.t > 10000) { r.t = now; r.n = 0; } this.rate.set(w, r); if (++r.n > 3000) { w.close(1008); return; }
    // один кадр WebSocket = целое число пакетов MQTT (так пишут наши программы)
    for (let o = 0; o < d.length;) {
      let n = 0, k = 1, i = o + 1, b; do { if (i >= d.length || i > o + 4) { w.close(1002); return; } b = d[i++]; n += (b & 127) * k; k *= 128; } while (b & 128);
      if (n > MAXPKT || i + n > d.length) { w.close(1009); return; } if (this._packet(w, s, d[o], d.subarray(i, i + n)) === false) { w.close(1002); return; } o = i + n;
    }
  }
  _packet(w, s, h, p) {
    const k = h >> 4, u16 = (o) => (p[o] << 8) | p[o + 1];
    if (k === 1) {
      const cid = dec.decode(p.subarray(12, 12 + u16(10))); if (!/^[\w-]{8,40}$/.test(cid)) return false; const old = this._live(cid); if (old && old !== w) { old.serializeAttachment({}); old.close(1000); }
      s.cid = cid; w.serializeAttachment(s); const had = [...this.sql.exec('SELECT 1 FROM seen WHERE cid = ?', cid)].length; this.sql.exec('INSERT OR REPLACE INTO seen VALUES(?, ?)', cid, Date.now()); this._send(w, pk(0x20, Uint8Array.of(had ? 1 : 0, 0)));
      for (const x of this.sql.exec('SELECT id, topic, body FROM q WHERE cid = ? ORDER BY id', cid)) this._send(w, pk(0x32, str(x.topic), this._pid(x.id), new Uint8Array(x.body))); return true;
    }
    if (!s.cid) return false;
    if (k === 12) { this._send(w, Uint8Array.of(0xd0, 0)); return true; }
    if (k === 4) { this.sql.exec('DELETE FROM q WHERE id = (SELECT id FROM q WHERE cid = ? AND (id % 65535) + 1 = ? ORDER BY id LIMIT 1)', s.cid, u16(0)); return true; }
    if (k === 8 || k === 10) {
      const res = []; for (let o = 2; o < p.length;) { const l = u16(o), t = dec.decode(p.subarray(o + 2, o + 2 + l)); o += 2 + l + (k === 8 ? 1 : 0); if (/^tw1\/m\/\w{8,40}$/.test(t)) { res.push(1); continue; }      // метка самому себе: в базу не пишем
        if (!/^tw1\/[\w/]{8,60}$/.test(t)) { res.push(0x80); continue; }      // ни «#», ни «+»: подслушать чужие ящики нельзя
        if (k === 10) this.sql.exec('DELETE FROM sub WHERE topic = ? AND cid = ?', t, s.cid); else if (this.sql.exec('SELECT count(*) n FROM sub WHERE cid = ?', s.cid).one().n < MAXSUB) { this.sql.exec('INSERT OR IGNORE INTO sub VALUES(?, ?)', t, s.cid); res.push(1); } else res.push(0x80); }
      this._send(w, k === 8 ? pk(0x90, p.slice(0, 2), Uint8Array.from(res)) : pk(0xb0, p.slice(0, 2))); return true;
    }
    if (k === 3) {
      const l = u16(0), topic = dec.decode(p.subarray(2, 2 + l)), q = h & 6; let o = 2 + l; const pid = q ? p.slice(o, o + 2) : null; if (q) o += 2; const body = p.slice(o);
      if (topic === 'tw1/ice') { this.ctx.waitUntil(this._ice(w, s)); return true; }
      if (topic.startsWith('tw1/m/')) { this._send(w, pk(0x30, str(topic), body)); return true; }
      for (const { cid } of this.sql.exec('SELECT cid FROM sub WHERE topic = ?', topic).toArray()) {
        const to = this._live(cid); let id = 0;
        if (q && body.length < 20000 && this.sql.exec('SELECT count(*) n FROM q WHERE cid = ?', cid).one().n < MAXQ) id = this.sql.exec('INSERT INTO q(cid, topic, body, t) VALUES(?, ?, ?, ?) RETURNING id', cid, topic, body, Date.now()).one().id;
        if (to) this._send(to, id ? pk(0x32, str(topic), this._pid(id), body) : pk(0x30, str(topic), body));
      }
      if (q) this._send(w, pk(0x40, pid)); return true;
    }
    if (k === 14) { w.close(1000); return true; } return false;
  }
  _pid(id) { const n = (id % 65535) + 1; return Uint8Array.of(n >> 8, n & 255); }
  /** Пропуск к ретранслятору на 6 часов. Ограничения, чтобы посторонние не истратили бесплатный объём: 40 на адрес и 600 всего в сутки. */
  async _ice(w, s) {
    const day = Math.floor(Date.now() / DAY), n = (who) => this.sql.exec('INSERT INTO ice VALUES(?, ?, 1) ON CONFLICT(who, day) DO UPDATE SET n = n + 1 RETURNING n', who, day).one().n; let out = {};
    if (this.env.TURN_ID && this.env.TURN_KEY && n(s.ip) <= 40 && n('*') <= 600) try {
      const r = await fetch('https://rtc.live.cloudflare.com/v1/turn/keys/' + this.env.TURN_ID + '/credentials/generate-ice-servers', { method: 'POST', headers: { authorization: 'Bearer ' + this.env.TURN_KEY, 'content-type': 'application/json' }, body: '{"ttl":21600}' }); if (r.ok) out = await r.json();
    } catch { /* без ретранслятора: прямой путь и голос через узел */ }
    this._send(w, pk(0x30, str('tw1/ice'), enc.encode(JSON.stringify(out))));
  }
  webSocketClose(w) { this.rate.delete(w); } webSocketError(w) { this.rate.delete(w); }
}
