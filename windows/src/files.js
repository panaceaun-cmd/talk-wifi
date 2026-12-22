'use strict';
// Передача файлов напрямую: только после согласия получателя, кусками по зашифрованному каналу. Совместимо с Files.kt (Android).
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const MAX = 200 * 1024 * 1024, CHUNK = 16 * 1024, WINDOW = 64;
const PER_TICK = 3, TICK = 10;                 // не больше ~300 кусков в секунду: получатель отключает тех, кто шлёт быстрее 400
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function safe(n) {
  let s = String(n || '').split(/[/\\]/).pop().replace(/[^\p{L}\p{N} ._\-()]/gu, '').replace(/^[. ]+|[. ]+$/g, '').slice(0, 80);
  if (/^(con|prn|aux|nul|com\d|lpt\d)(\.|$)/i.test(s)) s = '_' + s;           // запрещённые имена Windows
  return s || 'file';
}

class Files {
  /** note(id, текст, моё) — запись в переписку; dir — папка для принятых файлов. */
  constructor(net, { dir, note, change }) {
    this.net = net; this.dir = dir; this.note = note; this.change = change || (() => {});
    this.outs = new Map(); this.acked = new Map(); this.ins = new Map(); this.progress = new Map();
  }
  offer(file, peers) {
    let size = 0; try { const st = fs.statSync(file); size = st.isFile() ? st.size : 0; } catch (e) { /* нет файла */ }
    const name = safe(path.basename(file));
    if (!peers.length) return false;
    if (size <= 0 || size > MAX) { this.note(peers[0], `⚠ ${name}: max 200 MB`, true); return false; }
    const f = crypto.randomBytes(4).toString('hex');
    this.outs.set(f, { file, name, size });
    for (const p of peers) this.net.send(p, { t: 'fo', f, n: name, s: size });
    this.note(peers[0], `📎 → ${name}`, true); return true;
  }
  reject(id, f) { this.net.send(id, { t: 'fn', f }); }
  accept(id, f, name, size) {
    if (!(size > 0 && size <= MAX)) { this.reject(id, f); return; }
    try {
      fs.mkdirSync(this.dir, { recursive: true });
      const { name: base, ext } = path.parse(safe(name)); let out = path.join(this.dir, base + ext);
      for (let i = 1; fs.existsSync(out) || fs.existsSync(out + '.part'); i++) out = path.join(this.dir, `${base} (${i})${ext}`);
      this.ins.set(`${id}|${f}`, { out, size, fd: fs.openSync(out + '.part', 'w'), got: 0, chunks: 0 });
      this.net.send(id, { t: 'fy', f });
    } catch (e) { this.note(id, `⚠ ✗ ${safe(name)}`, false); this.reject(id, f); }
  }
  _prog(key, name, pct) { const o = this.progress.get(key); if (o && o.pct === pct) return; if (pct == null) this.progress.delete(key); else this.progress.set(key, { name, pct }); this.change(); }
  handle(id, m) {
    const f = String(m.f || '').slice(0, 16), key = `${id}|${f}`;
    if (m.t === 'fy') { if (this.outs.has(f) && !this.acked.has(key)) this._send(id, f, key); }
    else if (m.t === 'fn') { const o = this.outs.get(f); if (o) this.note(id, `✗ ${o.name}`, true); }
    else if (m.t === 'fa') { if (this.acked.has(key)) this.acked.set(key, Math.max(this.acked.get(key), Number(m.n) || 0)); }
    else if (m.t === 'fc') {
      const i = this.ins.get(key); if (!i) return;
      const b = Buffer.from(String(m.d), 'base64'); i.got += b.length;
      if (i.got > i.size) { this._abort(id, key); return; }
      try { fs.writeSync(i.fd, b); } catch (e) { this._abort(id, key); return; }
      if (++i.chunks % 16 === 0) this.net.send(id, { t: 'fa', f, n: i.chunks });
      this._prog(key, path.basename(i.out), Math.floor(i.got * 100 / i.size));
    } else if (m.t === 'fe') {
      const i = this.ins.get(key); if (!i) return;
      if (i.got !== i.size) { this._abort(id, key); return; }                  // пришло не всё — не выдаём обрывок за целый файл
      this.ins.delete(key); this._prog(key, '', null);
      try { fs.closeSync(i.fd); fs.renameSync(i.out + '.part', i.out); this.note(id, `✅ ${path.basename(i.out)} → Downloads/TalkWifi`, false); }
      catch (e) { this.note(id, `⚠ ✗ ${path.basename(i.out)}`, false); }
    }
  }
  async _send(id, f, key) {
    const o = this.outs.get(f); this.acked.set(key, 0); let fh = null;
    try {
      fh = await fs.promises.open(o.file, 'r'); const buf = Buffer.alloc(CHUNK); let n = 0, sent = 0;
      for (;;) {
        const { bytesRead } = await fh.read(buf, 0, CHUNK, null); if (!bytesRead) break;
        for (let w = 0; n - this.acked.get(key) > WINDOW; w++) { if (w > 3000 || !this.net.connected.has(id)) throw new Error('stall'); await sleep(TICK); }
        if (!this.net.connected.has(id)) throw new Error('down');
        this.net.send(id, { t: 'fc', f, d: buf.toString('base64', 0, bytesRead) }); sent += bytesRead;
        this._prog(key, o.name, Math.min(99, Math.floor(sent * 100 / o.size)));
        if (++n % PER_TICK === 0) await sleep(TICK);
      }
      this.net.send(id, { t: 'fe', f }); this.note(id, `✅ → ${o.name}`, true);
    } catch (e) { this.note(id, `⚠ ✗ ${o.name}`, true); }
    finally { if (fh) await fh.close().catch(() => {}); this.acked.delete(key); this._prog(key, '', null); }
  }
  _abort(id, key) {
    const i = this.ins.get(key); if (!i) return; this.ins.delete(key); this._prog(key, '', null);
    try { fs.closeSync(i.fd); fs.unlinkSync(i.out + '.part'); } catch (e) { /* ignore */ }
    this.note(id, `⚠ ✗ ${path.basename(i.out)}`, false);
  }
  /** Связь оборвалась: недокачанные файлы удаляются. */
  down(id) { for (const k of [...this.ins.keys()]) if (k.startsWith(id + '|')) this._abort(id, k); }
}
module.exports = { Files, safe };
