'use strict';
// Передача файлов: только после согласия получателя, зашифрованными кусками, с докачкой после любого обрыва и перезапуска. Совместимо с Files.kt.
// Ведёт получатель: он помнит, сколько уже записано, и просит продолжить с этого места (fy {f,o}). Отправитель шлёт куски fc {f,o,d}.
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const MAX = 4 * 1024 * 1024 * 1024, SLOW_MAX = 25 * 1024 * 1024, MONTH = 30 * 24 * 3600 * 1000;
/** Путь → размер куска, сколько байт может быть «в дороге», сколько кусков подряд, пауза. wan — через общедоступный узел: бережно. */
const WAY = { lan: [16384, 2 << 20, 4, 10], pipe: [16384, 1 << 20, 4, 10], hop: [8192, 65536, 1, 40] };      // hop — по цепочке устройств, только голосовые
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function safe(n) {
  let s = String(n || '').split(/[/\\]/).pop().replace(/[<>:"|?*\p{Cc}\p{Cf}]/gu, '').replace(/^[. ]+|[. ]+$/g, '');
  if (s.length > 150) { const e = path.extname(s).slice(0, 12); s = s.slice(0, 150 - e.length) + e; }          // имя как есть; длинное укорачиваем, не теряя расширения
  if (/^(con|prn|aux|nul|com\d|lpt\d)(\.|$)/i.test(s)) s = '_' + s;           // запрещённые имена Windows
  return s || 'file';
}

class Files {
  /** host: send(адрес, сообщение), sure(адрес, сообщение) — с доставкой «на потом», way(адрес) -> lan|pipe|null; store.data.fo / fi / fd — отправка, приём, законченные. */
  constructor(host, { dir, voiceDir, voice, note, change, store, askMs }) {
    this.host = host; this.dir = dir; this.voiceDir = voiceDir || dir; this.voice = voice || (() => {}); this.note = note; this.change = change || (() => {}); this.store = store; this.askMs = askMs || 5000;
    const d = store.data; d.fo = d.fo || {}; d.fi = d.fi || {}; d.fd = d.fd || []; const t = Date.now();
    for (const k of ['fo', 'fi']) for (const [key, x] of Object.entries(d[k])) { if (t - x.t > MONTH) { if (k === 'fi') this._rm(x); delete d[k][key]; } else x.st = 'wait'; }
    // После внезапного выключения хвост файла мог не дописаться на диск: перепроверяем последний мегабайт, скачав его ещё раз.
    for (const x of Object.values(d.fi)) { try { const n = Math.max(0, fs.statSync(x.out + '.part').size - (x.clean ? 0 : 1 << 20)); fs.truncateSync(x.out + '.part', n); x.got = n; } catch (e) { x.got = 0; } x.clean = false; }
    store.save(); this.sp = new WeakMap(); this.jobs = new Map(); this.fds = new Map(); this.timer = setInterval(() => this._tick(), 500);
  }
  get outs() { return this.store.data.fo; }
  get ins() { return this.store.data.fi; }
  /** Для экрана: что передаётся и что ждёт связи. */
  list() {
    const seen = (x) => !x.vm;                                                 // у голосовых своя отметка в переписке
    const f = (mine) => ([key, x]) => ({ key, addr: x.addr, name: x.name, mine, size: x.size, got: (mine ? x.ack : x.got) || 0, bps: this._speed(x), pct: Math.min(99, Math.floor((mine ? x.ack || 0 : x.got || 0) * 100 / x.size)), st: mine && !x.ok ? 'ask' : x.st || 'wait' });
    return [...Object.entries(this.outs).filter(([, x]) => seen(x)).map(f(true)), ...Object.entries(this.ins).filter(([, x]) => seen(x)).map(f(false))];
  }
  /** Сколько прошло, с какой скоростью и сколько ещё: скорость — среднее за последние секунды. */
  _speed(x) { const s = this.sp.get(x); return s && x.st === 'go' && Date.now() - s.t < 4000 ? Math.round(s.v) : 0; }
  _st(x, st) { if (x.st !== st) { x.st = st; this.change(); } }
  _fo(x) { return { t: 'fo', v: 2, f: x.f, n: x.name, s: x.size, ...(x.vm ? { vm: x.vm } : {}) }; }
  /** Строка в переписке о передаче; о голосовом сообщает само голосовое. */
  _say(x, a, text, mine, file, ev) { if (x.vm) { if (ev) this.voice(ev, a, x, file); } else this.note(a, text, mine, file); }
  /** vm — это голосовое сообщение: длительность, язык, номер. */
  offer(file, addrs, vm) {
    let s = null; try { s = fs.statSync(file); } catch (e) { /* нет файла */ }
    const name = safe(path.basename(file)); if (!addrs.length) return false;
    if (!s || !s.isFile() || s.size <= 0 || s.size > MAX) { const en = this.store.data.lang === 'en'; this.note(addrs[0], `⚠ ${name}: ` + (!s ? (en ? 'file not found' : 'файл не найден') : s.isDirectory() ? (en ? 'a folder cannot be sent: pack it into a ZIP archive' : 'папку отправить нельзя: упакуйте её в архив ZIP') : s.size > MAX ? (en ? 'larger than 4 GB' : 'больше 4 ГБ, такой файл не отправить') : (en ? 'the file is empty' : 'файл пустой')), true); return false; }
    const f = crypto.randomBytes(6).toString('hex');
    for (const a of addrs) { this.outs[`${a}|${f}`] = { f, addr: a, file, name, size: s.size, mt: Math.floor(s.mtimeMs), t: Date.now(), ack: 0, ok: false, st: 'wait', ...(vm ? { vm } : {}) }; this.host.sure(a, this._fo(this.outs[`${a}|${f}`])); if (!vm) this.note(a, `📎 → ${name}`, true, file); }
    this.store.save(); this.change(); return true;
  }
  /** Получатель снова на связи: вдруг предложение до него не дошло. Повтор он узнает по номеру. */
  again(a) { for (const x of Object.values(this.outs)) if (x.addr === a && !x.ok) this.host.send(a, this._fo(x)); }
  known(a, f) { return !!this.ins[`${a}|${f}`] || this.store.data.fd.includes(`${a}|${f}`); }
  reject(a, f) { this._done(`${a}|${f}`); this.host.sure(a, { t: 'fn', f }); }
  accept(a, f, name, size, vm) {
    if (!(size > 0 && size <= MAX)) { this.reject(a, f); return; }
    try {
      const dir = vm ? this.voiceDir : this.dir; fs.mkdirSync(dir, { recursive: true });
      const { name: base, ext } = path.parse(safe(name)); let out = path.join(dir, base + ext);
      for (let i = 1; fs.existsSync(out) || fs.existsSync(out + '.part'); i++) out = path.join(dir, `${base} (${i})${ext}`);
      fs.writeFileSync(out + '.part', ''); this.ins[`${a}|${f}`] = { f, addr: a, name: path.basename(out), out, size, got: 0, t: Date.now(), st: 'wait', ...(vm ? { vm } : {}) };
      this.store.save(); this._ask(`${a}|${f}`, true); this.change();
    } catch (e) { this.note(a, `⚠ ✗ ${safe(name)}`, false); this.reject(a, f); }
  }
  /** Кнопка ✖: отменить у обоих. */
  cancel(key) {
    const o = this.outs[key], i = this.ins[key], x = o || i; if (!x) return; this.host.sure(x.addr, { t: 'fx', f: x.f });
    if (o) delete this.outs[key]; else this._drop(key); this._say(x, x.addr, `✗ ${x.name}`, !!o, '', o ? 'fail' : ''); this.store.save(); this.change();
  }
  _done(key) { const d = this.store.data.fd; if (!d.includes(key)) { d.push(key); if (d.length > 300) d.shift(); } }
  _rm(x) { try { fs.unlinkSync(x.out + '.part'); } catch (e) { /* уже нет */ } }
  _close(key) { const h = this.fds.get(key); if (h !== undefined) { this.fds.delete(key); try { fs.closeSync(h); } catch (e) { /* ignore */ } } }
  _drop(key) { const x = this.ins[key]; this._close(key); delete this.ins[key]; if (x) this._rm(x); this._done(key); }

  _ask(key, now) {
    const x = this.ins[key], t = Date.now(); if (!x || (!now && t - (x.asked || 0) < this.askMs)) return;
    const w = this.host.way(x.addr, x); if (!w) { this._st(x, 'wait'); return; }
    if (w === 'wan' && x.size - x.got > SLOW_MAX) { this._st(x, 'big'); return; }        // общедоступный узел не для больших файлов: ждём прямого пути
    x.asked = t; x.way = w; this.host.send(x.addr, { t: 'fy', f: x.f, o: x.got });
  }
  _tick() {
    const t = Date.now();
    for (const key of Object.keys(this.ins)) {
      const x = this.ins[key], w = this.host.way(x.addr, x);
      if (!w) { this._st(x, 'wait'); x.way = null; } else if (w !== x.way) this._ask(key, true);                       // связь вернулась или нашёлся путь лучше — сразу продолжаем
      else if (t - (x.last || 0) > this.askMs) { if (x.st === 'go') this._st(x, 'wait'); this._ask(key); }
    }
    for (const [key, x] of Object.entries(this.outs)) if (x.ok && x.ack >= x.size && !this.jobs.has(key) && t - (x.fin || 0) > this.askMs) { x.fin = t; this.host.send(x.addr, { t: 'fe', f: x.f }); }   // не дождались «получено»
  }
  handle(a, m) {
    const f = String(m.f || '').slice(0, 16), key = `${a}|${f}`, o = this.outs[key], i = this.ins[key];
    if (m.t === 'fy') { if (!o) this.host.send(a, { t: 'fx', f }); else if (!Number.isInteger(m.o) || m.o < 0 || m.o > o.size) { if (m.o === undefined) this.note(a, `⚠ ${o.name}: у собеседника старая версия программы, ему нужно обновиться`, true); } else { o.ok = true; this._start(key, m.o); } }
    else if (m.t === 'fa') { const j = this.jobs.get(key); if (o && m.n > (o.ack || 0) && m.n <= o.size) { o.ack = m.n; this._pct(o, o.ack); } if (j) j.tick = Date.now(); }
    else if (m.t === 'fd') { if (o) { delete this.outs[key]; this._say(o, a, `✅ → ${o.name}`, true, '', 'ok'); this.store.save(); this.change(); } }
    else if (m.t === 'fn' || m.t === 'fx') { const x = o || i; if (!x) return; if (o) delete this.outs[key]; else this._drop(key); this._say(x, a, `✗ ${x.name}`, !!o, '', o ? 'fail' : ''); this.store.save(); this.change(); }
    else if (m.t === 'fc' || m.t === 'fe') {
      if (!i) { this.host.send(a, { t: this.store.data.fd.includes(key) ? 'fd' : 'fx', f }); return; } if (m.t === 'fe') { this._ask(key); return; }
      const t = Date.now(); if (m.o !== i.got) { if (m.o > i.got && t - (i.asked || 0) > 1000) this._ask(key, true); return; }          // дырка или повтор
      const b = Buffer.from(String(m.d), 'base64'); if (!b.length || i.got + b.length > i.size) return;
      try { if (!this.fds.has(key)) { const h = fs.openSync(i.out + '.part', 'r+'); this.fds.set(key, h); fs.ftruncateSync(h, i.got); } fs.writeSync(this.fds.get(key), b, 0, b.length, i.got); }
      catch (e) { this._close(key); this.note(a, `⚠ ${i.name}: ${e.code === 'ENOSPC' ? 'нет места на диске' : e.code || e.message}`, false); this._drop(key); this.host.sure(a, { t: 'fx', f }); this.store.save(); this.change(); return; }
      i.got += b.length; i.last = t; this._st(i, 'go'); this._pct(i, i.got);
      if (i.got === i.size) { this._finish(a, key, i); return; }
      if (i.got - (i.sentAck || 0) >= 131072) this._ack(a, i); else if (!i.ackT) i.ackT = setTimeout(() => this._ack(a, i), 120);
    }
  }
  _ack(a, i) { clearTimeout(i.ackT); delete i.ackT; i.sentAck = i.got; this.host.send(a, { t: 'fa', f: i.f, n: i.got }); }
  _pct(x, n) {
    const t = Date.now(), p = Math.floor(n * 100 / x.size); let s = this.sp.get(x), go = false; if (!s || t - s.t > 4000 || n < s.n) { s = { t, n, v: 0 }; this.sp.set(x, s); go = true; }
    else if (t - s.t >= 500) { const v = (n - s.n) * 1000 / (t - s.t); s.v = s.v ? s.v * 0.7 + v * 0.3 : v; s.t = t; s.n = n; go = true; }      // большой файл: процент меняется редко, а мегабайты — дважды в секунду
    if (p !== x.p || go) { x.p = p; this.change(); }
  }
  _finish(a, key, i) {
    clearTimeout(i.ackT); try { fs.fsyncSync(this.fds.get(key)); } catch (e) { /* ignore */ } this._close(key); delete this.ins[key]; this._done(key);
    try { let out = i.out; const { dir, name, ext } = path.parse(out); for (let n = 1; fs.existsSync(out); n++) out = path.join(dir, `${name} (${n})${ext}`); fs.renameSync(i.out + '.part', out); this._say(i, a, `✅ ${path.basename(out)} → Downloads/TalkWifi`, false, out, 'in'); this.host.send(a, { t: 'fd', f: i.f }); }
    catch (e) { this.note(a, `⚠ ✗ ${i.name}`, false); }
    this.store.save(); this.change();
  }
  _start(key, off) {
    const o = this.outs[key], j = this.jobs.get(key); o.ack = off;
    if (j) { j.off = off; j.tick = Date.now(); } else { this.jobs.set(key, { off, tick: Date.now() }); this._send(key).catch(() => {}); } this.store.save();
  }
  async _send(key) {
    const o = this.outs[key], j = this.jobs.get(key); let fh = null, n = 0, t0 = Date.now();
    try {
      const s = await fs.promises.stat(o.file).catch(() => null);
      if (!s || s.size !== o.size || Math.floor(s.mtimeMs) !== o.mt) { delete this.outs[key]; this.host.sure(o.addr, { t: 'fx', f: o.f }); this._say(o, o.addr, `⚠ ✗ ${o.name}: файл изменён или удалён`, true, '', 'fail'); this.store.save(); return; }
      fh = await fs.promises.open(o.file, 'r'); const buf = Buffer.alloc(16384);
      while (this.outs[key] === o) {
        const w = this.host.way(o.addr, o), W = WAY[w]; if (!W) break; const at = j.off;
        if (at >= o.size || at - o.ack > W[1]) { if (at >= o.size && o.ack >= o.size) break; if (Date.now() - j.tick > 3 * this.askMs) break; await sleep(5); continue; }
        const { bytesRead } = await fh.read(buf, 0, Math.min(W[0], o.size - at), at); if (!bytesRead) break;
        if (j.off !== at) continue;                                            // пока читали, получатель попросил с другого места
        if (this.host.send(o.addr, { t: 'fc', f: o.f, o: at, d: buf.toString('base64', 0, bytesRead) }) === false) break;
        j.off = at + bytesRead; this._st(o, 'go'); if (++n % W[2] === 0) { const due = t0 + n / W[2] * W[3], late = Date.now() - due; if (late < 0) await sleep(-late); else if (late > 300) { t0 = Date.now(); n = 0; await sleep(0); } }      // темп по часам: таймер Windows грубый
      }
    } finally { if (fh) await fh.close().catch(() => {}); this.jobs.delete(key); this._st(o, 'wait'); this.change(); }
  }
  /** Есть ли что передавать этому человеку прямо сейчас. */
  busy(a) { return Object.values(this.ins).some((x) => x.addr === a) || Object.values(this.outs).some((x) => x.addr === a && x.ok); }
  stop() { clearInterval(this.timer); for (const x of Object.values(this.ins)) { clearTimeout(x.ackT); delete x.ackT; } for (const k of [...this.fds.keys()]) this._close(k); for (const x of Object.values(this.ins)) x.clean = true; this.outsStop = true; }
}
module.exports = { Files, safe };
