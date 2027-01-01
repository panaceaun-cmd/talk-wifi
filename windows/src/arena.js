'use strict';
/**
 * Игра «Штурм» на компьютере: отдельное окно с той же страницей, что и на телефонах (android/app/src/main/assets/duel/arena.html).
 * Страница лежит внутри программы (протокол arena://) и сама в интернет не ходит, кроме прямого соединения с игроками. О соединении устройства
 * договариваются сообщениями {t:'ar'} через ту же защищённую связь, что и чат. Начинать бой могут только контакты и доверенные устройства рядом.
 */
const { app, BrowserWindow, ipcMain, protocol } = require('electron'); const upnp = require('./upnp'); const fs = require('fs'), os = require('os'), path = require('path');
const progress = require('./progress'); const { Quick } = require('./quick');
const DIR = () => (app.isPackaged ? path.join(process.resourcesPath, 'duel') : path.join(__dirname, '../../android/app/src/main/assets/duel'));
const MIME = { js: 'text/javascript', html: 'text/html', webp: 'image/webp', ogg: 'audio/ogg' };
/** До готовности приложения: страница считается безопасной (нужно для микрофона рации). */
const early = () => protocol.registerSchemesAsPrivileged([{ scheme: 'arena', privileges: { standard: true, secure: true, supportFetchAPI: true } }]);
/** Адрес, по которому нас видно в сети: Wi-Fi и кабель важнее виртуальных адаптеров. */
function myIp() { const l = Object.entries(os.networkInterfaces()).flatMap(([n, a]) => (a || []).filter((i) => !i.internal && i.family === 'IPv4' && !i.address.startsWith('169.254.')).map((i) => ({ n, a: i.address }))); const w = (x) => (/virtual|vethernet|vmware|hyper|docker|wsl|vpn|tap|tun/i.test(x.n) ? 2 : /^192\.168\.|^10\.|^172\./.test(x.a) ? 0 : 1); l.sort((x, y) => w(x) - w(y)); return l.length ? l[0].a : ''; }
class Arena {
  /** get: () => controller; icon; blocked — нельзя играть (идёт разговор) */
  constructor(get, icon) {
    this.get = get; this.icon = icon; this.win = null; this.ready = false; this.wait = []; this.ask = null; this.call = [];
    protocol.handle('arena', (r) => { const n = decodeURIComponent(new URL(r.url).pathname.slice(1)); if (!/^[\w-]+\.(html|js|webp|ogg|bin)$/.test(n)) return new Response('', { status: 404 }); try { return new Response(fs.readFileSync(path.join(DIR(), n)), { headers: { 'content-type': MIME[n.split('.').pop()] || 'application/octet-stream' } }); } catch (e) { return new Response('', { status: 404 }); } });
    const own = (e) => this.alive() && e.sender === this.win.webContents, on = (k, f) => ipcMain.on('arena:' + k, (e, ...a) => { let v = null; try { if (own(e)) v = f(...a); } catch (x) { console.warn('штурм ' + k + ': ' + x); } e.returnValue = v; });
    on('me', () => ({ a: this.get().me, n: this.get().d.nick || 'Игрок' })); on('people', () => this.people()); on('ip', myIp); on('inet', () => !!this.get().d.inet);
    on('send', (a, o) => !!(this.get().net && o && o.t === 'ar' && this.get()._sendTo(String(a), o))); on('near', (a) => !!this.get().directId(String(a)));
    this.quick = new Quick((a, o) => { const c = this.get(); if (c.net) c._sendTo(a, o); }, (a) => { const c = this.get(), id = c.directId(a), e = id && c.net && c.net.lan && c.net.lan.ends(id); return e ? String(e[1]).replace(/^::ffff:/, '') : ''; }, (a, s) => { if (this.ready && this.alive()) this.win.webContents.send('arena:fast', a, s); });
    ipcMain.handle('arena:call', (e, k, l) => { const h = this.get().host; return own(e) && h.gameCall && ['st', 'hang', 'take', 'dial'].includes(k) ? h.gameCall(k, Array.isArray(l) ? l.slice(0, 8).map(String) : []) : null; });
    ipcMain.on('arena:fast', (e, a, s) => { if (own(e) && typeof s === 'string') this.quick.send(String(a), s); });
    // Каким путём доходят сообщения: 0 — никак, 1 — одна сеть, 2 — цепочка рядом, 3 — через интернет
    on('way', (a) => { const r = this.get().reach(String(a)); return r < 0 ? 0 : r === 0 ? 1 : r < 98 ? 2 : 3; }); ipcMain.handle('arena:map', (e, p) => (own(e) ? upnp.map(p | 0).catch(() => '') : ''));
    on('progress', () => progress.get(this.get().d)); const save = (p) => { this.get().store.save(); return p; }; on('earn', (n) => save(progress.earn(this.get().d, n))); on('buy', (k) => save(progress.buy(this.get().d, String(k))));
    // Захват мыши после загрузки боя: щелчок «Начать» был давно, поэтому просит сама программа
    on('grab', () => { this.win.webContents.executeJavaScript('document.getElementById("gl").requestPointerLock()', true).catch(() => {}); return true; });
    on('rec', () => this.rec && this.rec.state()); on('recCmd', (o) => { if (this.rec) this.rec.cmd(o); return true; });
    on('say', (a, t) => { if (!/talkwifi:\/\/storm\?/.test(String(t)) || String(t).length > 400) return false; this.get().cmd('chat', { addr: String(a), text: String(t) }); return true; });
    on('ready', () => { this.ready = true; for (const m of this.wait.splice(0)) this.pass(m); return true; }); on('exit', () => { setImmediate(() => this.alive() && this.win.close()); return true; });
  }
  /** Это окно игры? */
  is(wc) { return this.alive() && !!wc && wc === this.win.webContents; }
  alive() { return this.win && !this.win.isDestroyed(); }
  people() { const c = this.get(); if (c.locked) return []; const l = Object.values(c.d.contacts).filter((x) => !x.implicit).map((x) => ({ k: x.addr, n: x.name, on: c.reach(x.addr) >= 0, talk: this.call.includes(x.addr) })), has = new Set(l.map((x) => x.k)); if (c.net) for (const [id, a] of c.net.linkAddr) if (c.net.connected.has(id) && !has.has(a)) { has.add(a); l.push({ k: a, n: c.net.names.get(id) || '?', on: true, talk: this.call.includes(a) }); } return l.sort((a, b) => (b.talk ? 1 : 0) - (a.talk ? 1 : 0) || b.on - a.on || a.n.localeCompare(b.n)).slice(0, 60); }
  pass(m) { if (this.alive()) this.win.webContents.send('arena:msg', m.addr, m.obj, m.name); }
  /** Сообщение игры от другого устройства. */
  on(addr, name, obj) {
    if (obj.k === 'uq') { if (this.alive()) this.quick.on(addr, obj); return false; }
    if (this.alive()) { if (this.ready) this.pass({ addr, name, obj }); else if (this.wait.length < 40) this.wait.push({ addr, name, obj }); if (obj.k === 'i' && !this.win.isFocused()) this.win.flashFrame(true); return false; }
    if (obj.k === 'i') { this.ask = { addr, name, obj, t: Date.now() }; return true; } if (obj.k === 'x' && this.ask && this.ask.addr === addr) this.ask = null; return false; }
  /** call — с кем сейчас разговор: их игра зовёт сама. */
  open(join, call = [], link = null) {
    this.call = call;     if (this.alive()) { this.win.show(); this.win.focus(); if (link && this.ready && /^[a-z0-9]{4,20}$/.test(link.g)) this.win.webContents.executeJavaScript(`ARENA.byLink(${JSON.stringify(String(link.a || link.h))},${JSON.stringify(link.g)})`).catch(() => {}); return; } const q = join && this.ask && Date.now() - this.ask.t < 90000 ? this.ask : null; this.ask = null; this.ready = false; this.wait = q ? [q] : [];
    const w = this.win = new BrowserWindow({ width: 1280, height: 760, minWidth: 640, minHeight: 400, title: 'Game CS-PANACEA — Talk Wi-Fi', icon: this.icon, backgroundColor: '#0b0e12', autoHideMenuBar: true, fullscreen: !process.env.TALKWIFI_DATA, webPreferences: { preload: path.join(__dirname, 'arena_preload.js'), contextIsolation: true, nodeIntegration: false, sandbox: true, backgroundThrottling: false, spellcheck: false, autoplayPolicy: 'no-user-gesture-required' } });
    w.removeMenu();                                                          // иначе Ctrl+W (присесть и идти вперёд) закрыл бы окно
    w.webContents.on('before-input-event', (e, i) => { if (i.type === 'keyDown' && i.key === 'F11') { w.setFullScreen(!w.isFullScreen()); e.preventDefault(); } }); w.webContents.setWindowOpenHandler(() => ({ action: 'deny' })); w.webContents.on('will-navigate', (e, u) => { if (!String(u).startsWith('arena://g/')) e.preventDefault(); });
    w.on('closed', () => { if (this.win === w) { this.win = null; this.ready = false; this.quick.stop(); } }); this.quick.start(); w.loadURL('arena://g/arena.html?pc=1' + (call.length && !q ? '&call=1' : '') + (q ? '&join=' + encodeURIComponent(q.addr) : link && /^[a-z0-9]{4,20}$/.test(link.g) ? '&join=' + encodeURIComponent(link.a || link.h) + '&g=' + link.g + '&host=' + encodeURIComponent(link.h || '') : ''));
  }
  /** На приглашение ответили (или оно устарело): окно программы больше не держим поверх остальных. */
  calm() { if (!this.pop) return; this.pop = false; if (this.free) this.free(); }
  refuse() { const q = this.ask; this.ask = null; if (q && this.get().net) this.get()._sendTo(q.addr, { t: 'ar', k: 'n', g: q.obj.g, e: 'no' }); }
}
module.exports = { Arena, early, myIp };
