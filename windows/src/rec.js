'use strict';
/**
 * Запись экрана компьютера в MP4: картинка, все звуки компьютера (игра, голоса собеседников и команды) и, по настройке, свой голос.
 * Пишет спрятанное окно в отдельной сессии: у обычных окон программы доступа к экрану по-прежнему нет. Запись включает только сам хозяин компьютера.
 */
const { app, BrowserWindow, ipcMain, session, desktopCapturer, dialog, screen, shell, globalShortcut, powerSaveBlocker } = require('electron'); const fs = require('fs'), path = require('path');
const { finish } = require('./mp4');
const SIZES = [480, 720, 1080, 0], MICS = ['talk', 'all', 'off'], HOT = 'CommandOrControl+Shift+F12', two = (n) => String(n).padStart(2, '0');
class Rec {
  /** o: { get: настройки, save, ru, near: () => окно, у которого спрашивать и чей монитор писать, icon, changed(state), said(ok, file, err), callMic: () => слышно ли меня в разговоре } */
  constructor(o) {
    this.o = o; this.on = false; this.busy = false; this.err = ''; this.last = ''; this.t0 = 0; this.win = null; this.fd = null; this.q = Promise.resolve(); this.id = 0;
    const own = (e) => this.win && !this.win.isDestroyed() && e.sender === this.win.webContents;
    ipcMain.on('rec:data', (e, id, u) => { if (own(e) && id === this.id && this.fd !== null) { const b = Buffer.from(u); try { let p = 0; while (p < b.length) p += fs.writeSync(this.fd, b, p); this.bytes += b.length; } catch (x) { this.err = x.code === 'ENOSPC' ? 'full' : 'write'; this.stop(); } } });
    ipcMain.on('rec:end', (e, id) => { if (own(e) && id === this.id) this.stop(); });       // экран перестали отдавать
    this.hot = false; if (process.platform === 'win32') try { this.hot = globalShortcut.register(HOT, () => this.toggle()); } catch (e) { /* клавиши заняты другой программой */ }
  }
  get set() { const d = this.o.get(); d.rec = d.rec || {}; const s = d.rec; return { size: SIZES.includes(s.size) ? s.size : 1080, mic: MICS.includes(s.mic) ? s.mic : 'talk', ask: s.ask !== false, dir: s.dir || '' }; }
  put(k, v) { const d = this.o.get(); d.rec = { ...(d.rec || {}), [k]: v }; this.o.save(); this.tell(); }
  def() { return (!app.isPackaged && process.env.TALKWIFI_REC) || path.join(app.getPath('videos'), 'Talk Wi-Fi'); }
  state() { const s = this.set; return { on: this.on, busy: this.busy, t: this.on ? Date.now() - this.t0 : 0, set: { ...s, pos: '' }, folder: s.dir || this.def(), last: this.last, len: this.len || 0, err: this.err, hot: this.hot ? 'Ctrl+Shift+F12' : '', pc: true }; }
  tell() { this.o.changed(this.state()); }
  async cmd(a) {
    a = a && typeof a === 'object' ? a : {};
    if (a.c === 'start') await this.start(!!a.ask); else if (a.c === 'stop') await this.stop(); else if (a.c === 'toggle') await this.toggle();
    else if (a.c === 'dir') await this.pick(); else if (a.c === 'open') this.open(); else if (a.c === 'voice') this.voice(a.d);
    else if (a.c === 'set') { if (a.k === 'size' && SIZES.includes(a.v) || a.k === 'mic' && MICS.includes(a.v) || a.k === 'ask' && typeof a.v === 'boolean') this.put(a.k, a.v); if (a.k === 'mic') this.mic(); }
    return this.state();
  }
  toggle() { return this.on ? this.stop() : this.start(false); }
  async pick() {
    if (this.busy) return false; this.busy = true; this.tell();
    try { const w = this.o.near(), d = this.set.dir || this.def(); fs.mkdirSync(d, { recursive: true }); const p = { title: this.o.ru('Куда сохранить видео', 'Where to save the video'), buttonLabel: this.o.ru('Сохранять сюда', 'Save here'), defaultPath: d, properties: ['openDirectory', 'createDirectory'] };
      const r = w ? await dialog.showOpenDialog(w, p) : await dialog.showOpenDialog(p); if (r.canceled || !r.filePaths[0]) return false; this.put('dir', r.filePaths[0]); return true; } catch (e) { return false; } finally { this.busy = false; this.tell(); }
  }
  name(d) { const n = new Date(), b = `Talk Wi-Fi ${n.getFullYear()}-${two(n.getMonth() + 1)}-${two(n.getDate())} ${two(n.getHours())}-${two(n.getMinutes())}-${two(n.getSeconds())}`; let f = path.join(d, b + '.mp4'); for (let i = 2; fs.existsSync(f); i++) f = path.join(d, `${b} (${i}).mp4`); return f; }
  async start(ask) {
    if (this.on || this.busy) return; if (ask && this.set.ask && !await this.pick()) return; this.busy = true; this.err = ''; this.last = ''; this.tell();
    try {
      let dir = this.set.dir; try { if (dir) fs.accessSync(dir, fs.constants.W_OK); } catch (e) { dir = ''; } if (!dir) { dir = this.def(); fs.mkdirSync(dir, { recursive: true }); }      // флешку вынули — пишем в папку по умолчанию
      this.file = this.name(dir); this.fd = fs.openSync(this.file, 'wx'); this.bytes = 0; const id = ++this.id; const r = await this.run(id); if (id !== this.id) return; if (!r.ok) throw new Error(r.err || 'screen');
      this.on = true; this.t0 = Date.now(); this.sound = r.sound; if (this.awake === undefined) this.awake = powerSaveBlocker.start('prevent-display-sleep');
      this.watch = setInterval(() => { fs.statfs(path.dirname(this.file), (e, s) => { if (!e && s.bavail * s.bsize < 200e6 && this.on) { this.err = 'full'; this.stop(); } }); }, 5000);
    } catch (e) { console.warn('запись: ' + e.message); this.err = e.code === 'ENOSPC' ? 'full' : 'screen'; this.close(); if (this.fd !== null) { fs.closeSync(this.fd); this.fd = null; } try { if (this.file && !this.bytes) fs.unlinkSync(this.file); } catch (x) { /* файла нет */ } this.o.said(false, '', this.err); }
    this.busy = false; this.tell();
  }
  async run(id) {
    const s = this.set, near = this.o.near(), d = near ? screen.getDisplayMatching(near.getBounds()) : screen.getDisplayNearestPoint(screen.getCursorScreenPoint()), ses = session.fromPartition('rec'), page = path.join(__dirname, '../renderer/rec.html');
    ses.setPermissionRequestHandler((wc, p, cb) => cb(p === 'media' || p === 'display-capture')); ses.setPermissionCheckHandler((wc, p) => p === 'media' || p === 'display-capture');
    ses.setDisplayMediaRequestHandler(async (q, cb) => { try { const l = await desktopCapturer.getSources({ types: ['screen'], thumbnailSize: { width: 0, height: 0 } }), v = l.find((x) => x.display_id === String(d.id)) || l[0]; cb(v ? { video: v, ...(q.audioRequested ? { audio: 'loopback' } : {}) } : {}); } catch (e) { cb({}); } });
    const w = this.win = new BrowserWindow({ show: false, webPreferences: { preload: path.join(__dirname, 'rec_preload.js'), partition: 'rec', contextIsolation: true, nodeIntegration: false, sandbox: true, backgroundThrottling: false, autoplayPolicy: 'no-user-gesture-required' } });
    w.webContents.setWindowOpenHandler(() => ({ action: 'deny' })); w.webContents.on('will-navigate', (e) => e.preventDefault()); w.webContents.on('render-process-gone', () => { if (this.win === w) this.stop(true); });
    await w.loadFile(page); const px = [Math.round(d.size.width * d.scaleFactor), Math.round(d.size.height * d.scaleFactor)], r = await w.webContents.executeJavaScript(`recStart(${JSON.stringify({ id, px, size: s.size, sound: process.platform === 'win32' })})`, true); this.mic(); return r;
  }
  /** Свой голос: «Всегда» — микрофон открыт всю запись; «Рация и звонки» — только пока меня слышат собеседники (рация игры присылает голос сама). */
  mic() { if (!this.win || this.win.isDestroyed()) return; const m = this.set.mic; this.win.webContents.send('rec:mic', m === 'all' || (m === 'talk' && !!this.o.callMic())); }
  voice(d) { if (this.on && this.win && !this.win.isDestroyed() && this.set.mic === 'talk' && !this.o.callMic() && d && d.length < 1000) this.win.webContents.send('rec:voice', d); }
  close() { clearInterval(this.watch); if (this.awake !== undefined) { powerSaveBlocker.stop(this.awake); this.awake = undefined; } const w = this.win; this.win = null; if (w && !w.isDestroyed()) w.destroy(); }
  stop(dead) { if (this.stopping) return this.stopping; if (!this.on) return Promise.resolve(); return (this.stopping = this.end(dead).finally(() => { this.stopping = null; })); }
  async end(dead) {
    this.len = Date.now() - this.t0; this.on = false; this.busy = true; this.tell(); const w = this.win;
    if (!dead && w && !w.isDestroyed()) await Promise.race([w.webContents.executeJavaScript('recStop()').catch(() => {}), new Promise((r) => setTimeout(r, 8000))]);
    const fd = this.fd; this.fd = null; try { fs.closeSync(fd); } catch (e) { /* уже закрыт */ } this.close(); let ok = this.bytes > 0;
    if (ok) try { this.info = finish(this.file); } catch (e) { console.warn('запись, таблица кадров: ' + e.message); }       // и без таблицы файл открывается: он остаётся кусочным
    if (!ok) { try { fs.unlinkSync(this.file); } catch (e) { /* нет файла */ } if (!this.err) this.err = 'screen'; } else this.last = this.file;
    this.busy = false; this.tell(); this.o.said(ok, this.last, this.err);
  }
  open() { if (this.last && fs.existsSync(this.last)) shell.showItemInFolder(this.last); else { const d = this.set.dir || this.def(); try { fs.mkdirSync(d, { recursive: true }); } catch (e) { /* откроется ошибка Windows */ } shell.openPath(d); } }
}
module.exports = { Rec };
