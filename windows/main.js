'use strict';
const { app, BrowserWindow, ipcMain, safeStorage, clipboard, Notification, session, Tray, Menu, nativeImage, dialog, shell, powerMonitor, powerSaveBlocker, desktopCapturer, screen } = require('electron');
const path = require('path');
const os = require('os');
const { Controller } = require('./src/controller');
const { Updater } = require('./src/updater');
const firewall = require('./src/firewall');
const { Control } = require('./src/control');
const arenaLib = require('./src/arena'); arenaLib.early(); let arena = null; const recLib = require('./src/rec'); let rec = null, callMic = false;
const recWhy = (e) => (e === 'full' ? ctl.ru('На диске кончилось место. Записанное сохранено.', 'The disk is full. What was recorded is saved.') : e === 'write' ? ctl.ru('Не получилось записать файл: проверьте папку для видео.', 'Could not write the file: check the video folder.') : ctl.ru('Не получилось записать экран.', 'Could not record the screen.'));

// Chromium по умолчанию прячет локальные адреса компьютера в WebRTC — для звонков по Wi-Fi они нужны.
app.commandLine.appendSwitch('disable-features', 'WebRtcHideLocalIpsWithMdns');
app.commandLine.appendSwitch('disable-component-update');                       // программа не обращается к серверам Google
app.setAppUserModelId('com.panaceauniversal.talkwifi');                       // без этого Windows не показывает уведомления
if (process.env.TALKWIFI_DATA && !app.isPackaged) app.setPath('userData', process.env.TALKWIFI_DATA);   // только для тестов

let win = null, ctl = null, tray = null, quitting = false, lastState = null, menuKey = '', hinted = false, blocker = null, inCall = false, inVideo = false, awakeId = null, shareId = null, shareSnd = '', scrShown = null, rcMin = false;
const control = new Control(app.isPackaged ? path.join(process.resourcesPath, 'TalkControl.exe') : process.env.TALKWIFI_HELPER || '');
/** Монитор, который сейчас показываем: туда и направляем мышь. */
const displayOf = () => screen.getAllDisplays().find((d) => String(d.id) === scrShown) || screen.getPrimaryDisplay();
const alive = () => win && !win.isDestroyed();
const ICON = path.join(__dirname, 'build', 'icon.ico');
function show() { if (!alive()) createWindow(); if (win.isMinimized()) win.restore(); win.show(); win.focus(); }

function createWindow(hidden) {
  win = new BrowserWindow({
    width: 1000, height: 780, minWidth: 420, minHeight: 560, title: 'Talk Wi-Fi', autoHideMenuBar: true, show: !hidden, icon: ICON,
    webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, nodeIntegration: false, sandbox: true, backgroundThrottling: false, spellcheck: false, autoplayPolicy: 'no-user-gesture-required' },
  });
  win.loadFile(path.join(__dirname, 'renderer', 'index.html'));
  // Единственное своё второе окно — маленькое слева внизу, пока этим компьютером управляет собеседник. Поверх всего, без крестика.
  win.webContents.setWindowOpenHandler((o) => { if (o.frameName !== 'twmini' || o.url !== 'about:blank') return { action: 'deny' }; const a = displayOf().workArea, w = 260, h = 220;
    return { action: 'allow', overrideBrowserWindowOptions: { width: w, height: h, x: a.x + 8, y: a.y + a.height - h - 8, frame: false, resizable: false, minimizable: false, maximizable: false, fullscreenable: false, closable: true, alwaysOnTop: true, skipTaskbar: true, focusable: false, show: true, autoHideMenuBar: true, minWidth: 0, minHeight: 0, webPreferences: { preload: undefined, contextIsolation: true, nodeIntegration: false, sandbox: true, backgroundThrottling: false } } }; });
  win.webContents.on('did-create-window', (w) => { w.setAlwaysOnTop(true, 'screen-saver'); w.webContents.setWindowOpenHandler(() => ({ action: 'deny' })); w.webContents.on('will-navigate', (e) => e.preventDefault()); });
  win.webContents.on('will-navigate', (e) => e.preventDefault());
  for (const [ev, on] of [['enter-full-screen', true], ['leave-full-screen', false]]) win.on(ev, () => { if (alive()) win.webContents.send('signal', { full: on }); });
  for (const [ev, on] of [['minimize', true], ['hide', true], ['restore', false], ['show', false]]) win.on(ev, () => { if (inCall && alive()) win.webContents.executeJavaScript('window.autoPip && autoPip(' + on + ')', true).catch(() => {}); });      // свернули во время видеоразговора — собеседник остаётся в маленьком окне
  // Крестик прячет окно в область уведомлений (возле часов): связь и звонки продолжают работать.
  win.on('close', (e) => { if (!quitting && tray && ctl && ctl.net) {
      e.preventDefault(); win.hide();
      if (!hinted && !ctl.d.trayHint && Notification.isSupported()) { hinted = true; ctl.d.trayHint = true; ctl.store.save(); new Notification({ title: 'Talk Wi-Fi', body: ctl.ru('Программа работает в фоне: значок возле часов. Звонки и сообщения приходят.', 'Still running: see the icon near the clock. Calls and messages will arrive.') }).show(); }
    } });
}
/** Спящий компьютер не примет звонок: не даём ему уснуть во время разговора и, если включена галочка, пока он питается от сети. Экран гаснет как обычно, а в видеоразговоре не гаснет. */
function power() {
  if (inVideo && awakeId === null) awakeId = powerSaveBlocker.start('prevent-display-sleep'); else if (!inVideo && awakeId !== null) { powerSaveBlocker.stop(awakeId); awakeId = null; }
  const need = inCall || (ctl.d.noSleep && !!ctl.net && !powerMonitor.isOnBatteryPower());
  if (need && blocker === null) blocker = powerSaveBlocker.start('prevent-app-suspension'); else if (!need && blocker !== null) { powerSaveBlocker.stop(blocker); blocker = null; }
}
/** Автозагрузка вместе с Windows (окно спрятано, остаётся значок возле часов). Для версии без установки запускается её исходный файл. */
function setAutostart(on) {
  if (!app.isPackaged) return;
  const exe = process.env.PORTABLE_EXECUTABLE_FILE; app.setLoginItemSettings({ openAtLogin: on, args: ['--hidden'], ...(exe ? { path: exe } : {}) });
}
/** Кому можно позвонить прямо сейчас — в меню значка возле часов. */
function callMenu() {
  const on = lastState ? lastState.contacts.filter((c) => c.online).map((c) => [c.addr, c.name]).concat(lastState.peers.filter((p) => p.connected && p.addr && !p.isContact).map((p) => [p.addr, p.name])) : [];
  if (!on.length) return [{ label: ctl.ru('Никого нет в сети', 'Nobody online'), enabled: false }];
  return on.slice(0, 15).map(([a, n]) => ({ label: '📞 ' + n, click: () => { show(); if (alive()) win.webContents.send('signal', { dial: a }); } }));
}
function createTray() {
  try {
    const img = nativeImage.createFromPath(ICON); tray = new Tray(img.isEmpty() ? nativeImage.createEmpty() : img.resize({ width: 16, height: 16 }));
    const menu = () => tray.setContextMenu(Menu.buildFromTemplate([
      { label: ctl.ru('Открыть Talk Wi-Fi', 'Open Talk Wi-Fi'), click: show },
      { label: ctl.ru('Обновить связь', 'Refresh connection'), click: () => ctl.cmd('refresh', {}) },
      ...(rec ? [{ label: rec.on ? ctl.ru('■ Выключить запись и сохранить', '■ Stop recording and save') : ctl.ru('● Записать игру', '● Record the screen'), enabled: !rec.busy, click: () => rec.toggle() }] : []),
      { type: 'separator' }, ...callMenu(), { type: 'separator' }, { label: ctl.ru('Выйти', 'Quit'), click: () => app.quit() }]));
    menu(); tray.on('click', show); return menu;
  } catch (e) { tray = null; return () => {}; }
}

if (!app.requestSingleInstanceLock()) app.quit();
else app.whenReady().then(() => {
  // Окну разрешён только доступ к микрофону и камере (для звонков); к экрану — один раз и только после нажатия «Показать экран».
  // Игре «Штурм» — ещё и захват мыши: без него она не водит взгляд и не стреляет.
  const okPerm = (p, wc) => p === 'media' || (p === 'display-capture' && shareId !== null) || (['pointerLock', 'fullscreen'].includes(p) && !!arena && arena.is(wc));
  session.defaultSession.setPermissionRequestHandler((wc, permission, cb) => cb(okPerm(permission, wc)));
  session.defaultSession.setPermissionCheckHandler((wc, permission) => okPerm(permission, wc));
  session.defaultSession.setDisplayMediaRequestHandler(async (req, cb) => {
    const id = shareId; if (id === null) { cb({}); return; } shareId = null;
    try { const l = await desktopCapturer.getSources({ types: ['screen'], thumbnailSize: { width: 0, height: 0 } }); const s = l.find((x) => x.id === id) || l[0]; cb(s ? { video: s, ...(req.audioRequested && shareSnd ? { audio: shareSnd } : {}) } : {}); } catch (e) { cb({}); }
  });
  arena = new arenaLib.Arena(() => ctl, ICON); arena.free = () => { if (win && !win.isDestroyed()) { win.setAlwaysOnTop(false); win.flashFrame(false); } };
  rec = new recLib.Rec({ get: () => ctl.d, save: () => ctl.store.save(), ru: (a, b) => ctl.ru(a, b), near: () => (arena.alive() ? arena.win : alive() && win.isVisible() && !win.isMinimized() ? win : null), callMic: () => inCall && callMic,
    changed: (s) => { if (alive()) win.webContents.send('signal', { rec: s }); menu(); }, said: (ok, f, err) => { const body = ok ? f : recWhy(err); if (alive()) win.webContents.send('signal', { recDone: { ok, f, err } }); if ((!alive() || !win.isFocused()) && Notification.isSupported()) { const n = new Notification({ title: ok ? ctl.ru('Видео сохранено', 'Video saved') : ctl.ru('Запись экрана', 'Screen recording'), body, silent: true }); if (ok) n.on('click', () => rec.open()); n.show(); } } });
  arena.rec = rec; let au = null;
  try { if (app.isPackaged) au = require('electron-updater').autoUpdater; } catch (e) { au = null; }
  const updater = new Updater({ au, packaged: app.isPackaged, portable: !!process.env.PORTABLE_EXECUTABLE_DIR, version: app.getVersion(),
    busy: () => inCall || rec.on || rec.busy, openPage: () => shell.openExternal('https://github.com/panaceaun-cmd/talk-wifi/releases/latest') });
  let menu = () => {}; const shown = new Map();
  ctl = new Controller({
    dir: app.getPath('userData'), safeStorage, updater, ...(process.env.TALKWIFI_WAN && !app.isPackaged ? { netOpts: { wan: process.env.TALKWIFI_WAN === 'off' ? false : process.env.TALKWIFI_WAN.split(','), udp: !process.env.TALKWIFI_NOLAN } } : {}), version: app.getVersion(), downloads: path.join(app.getPath('downloads'), 'TalkWifi'),
    host: {
      push: (s) => { if (alive()) win.webContents.send('state', s); lastState = s;
        const key = JSON.stringify([s.lang, s.started, s.contacts.map((c) => [c.name, c.online]), s.peers.map((p) => [p.name, p.connected])]); if (key !== menuKey) { menuKey = key; menu(); }
        const un = Object.values(s.unread).reduce((a, b) => a + b, 0); if (tray) tray.setToolTip('Talk Wi-Fi · ' + (s.started ? ctl.ru('на связи', 'online') : ctl.ru('отключено', 'offline')) + (un ? ' · ✉ ' + un : ''));
      },
      signal: (m) => { if (m.rc) { if (alive()) win.webContents.executeJavaScript(`window.rcSignal(${JSON.stringify(m)})`, true).catch(() => {}); return; } if (alive()) win.webContents.send('signal', m); },
      notify: (title, body, call) => {
        if (call) { show(); win.setAlwaysOnTop(true, 'screen-saver'); win.flashFrame(true); return; }                      // звонок: показать окно, даже если оно было спрятано
        if (alive()) win.webContents.send('signal', { beep: 1 });                                                       // сигнал сообщения звучит всегда: и в открытом окне, и из значка у часов
        if (alive() && win.isFocused()) return;
        if (Notification.isSupported()) { const n = new Notification({ title, body, silent: true }); n.on('click', show); n.show(); }
        if (alive()) win.flashFrame(true);
      },
      gameCall: (k, l) => (alive() ? win.webContents.executeJavaScript(`window.gameCall(${JSON.stringify(k)},${JSON.stringify(l)})`, true).catch(() => null) : null),
      gaming: () => !!arena && arena.alive(),
      arena: (addr, name, o) => { const was = arena.ask, hit = arena.on(addr, name, o); if (was && !arena.ask) { arena.calm(); if (alive()) win.webContents.send('signal', { arena: null }); } if (!hit) return; arena.pop = true; const s = o.s || {}; if (alive()) win.webContents.send('signal', { arena: { addr, name, sv: String(s.n || '').slice(0, 32) } }); if (alive() && !process.env.TALKWIFI_DATA) { if (win.isMinimized()) win.restore(); else win.showInactive(); win.setAlwaysOnTop(true, 'screen-saver'); } /* приглашение: окно поверх остальных, пока не ответили */ if (!alive() || !win.isFocused()) { if (Notification.isSupported()) { const n = new Notification({ title: name, body: ctl.ru('🎮 Зовёт вас в игру Game CS-PANACEA', '🎮 Invites you to play Game CS-PANACEA') }); n.on('click', show); n.show(); } if (alive()) win.flashFrame(true); } },
      arenaOpen: (join, call, link) => { arena.calm(); arena.open(join, call, link); }, arenaNo: () => { arena.calm(); arena.refuse(); },
      ringEnd: () => { if (alive()) { win.setAlwaysOnTop(false); win.flashFrame(false); } },
      full: (on) => { if (alive() && win.isFullScreen() !== on) win.setFullScreen(on); },
      screens: async () => { const m = String(screen.getPrimaryDisplay().id); return (await desktopCapturer.getSources({ types: ['screen'], thumbnailSize: { width: 320, height: 200 } })).map((s) => { shown.set(s.id, s.display_id); return { id: s.id, img: s.thumbnail.toDataURL(), main: s.display_id === m }; }); },
      remote: {
        get can() { return control.ok; },
        start: async (secret) => { const d = displayOf(), b = process.platform === 'win32' ? screen.dipToScreenRect(null, d.bounds) : d.bounds, ok = await control.start(secret, b); return { ok, adm: control.admin, screens: screen.getAllDisplays().length }; },
        send: (a) => { if (a[0] === 'a' && a[1] === 'reboot') ctl.store.flush(); control.send(a); }, stop: () => control.stop(), install: (till) => control.install(till), remove: (s) => control.remove(s),
        clip: () => clipboard.readText(),
        // Пока компьютером управляют, большое окно не мешает; потом возвращается.
        win: (on) => { if (!alive()) return; if (on) { if (!win.isMinimized() && win.isVisible()) { rcMin = true; win.minimize(); } } else if (rcMin) { rcMin = false; win.restore(); } },
      },
      // Звук компьютера без голоса собеседника умеют отдавать Windows 11 и Server 2022+; на более старых голос приглушает окно (duck).
      pickScreen: (id, mute) => { shareId = id; scrShown = shown.get(id) || null; setTimeout(() => { shareId = null; }, 5000); const own = Number(os.release().split('.')[2]) >= 20348; shareSnd = mute || process.platform !== 'win32' ? '' : own ? 'loopbackWithoutChrome' : 'loopback'; return { audio: !!shareSnd, duck: !own }; },
      copy: (text) => clipboard.writeText(text),
      pickFile: async () => { const r = await dialog.showOpenDialog(win, { properties: ['openFile'] }); return r.canceled ? null : r.filePaths[0]; },
      openFile: (f, img) => { if (img) shell.openPath(f); else shell.showItemInFolder(f); },      // программы и документы сами не запускаем: показываем в папке
      locate: () => require('./src/place').locate(), openUrl: (u) => { if (/^(https:\/\/www\.google\.com\/maps\/|https:\/\/translate\.google\.com\/\?|ms-settings:privacy-location$)/.test(u)) shell.openExternal(u); },
      openFolder: (d) => { require('fs').mkdirSync(d, { recursive: true }); shell.openPath(d); },
      allowFirewall: async () => { await firewall.allow(process.execPath); fwCheck(); },
      setAutostart, power: (on, video) => { if (on !== undefined) { inCall = on; inVideo = !!video; if (!on) callMic = false; rec.mic(); } power(); },
    },
  });
  ipcMain.handle('drop', (e, key, paths) => ctl.cmd('dropFiles', { key, paths }));
  ipcMain.handle('cmd', (e, name, args) => (name === 'dropFiles' ? false : name === 'rec' ? rec.cmd(args) : name === 'recMic' ? (callMic = !!(args && args.on), rec.mic(), true) : ctl.cmd(String(name), args && typeof args === 'object' ? args : {})));
  // Брандмауэр мешает телефонам находить ноутбук — предложим разрешить (один раз; «Не сейчас» больше не спрашивает до следующей версии).
  const fwCheck = async () => { if (process.platform !== 'win32' || !app.isPackaged || process.env.PORTABLE_EXECUTABLE_FILE) return; const ok = await firewall.check(process.execPath); ctl.d.fwAsk = ok === false && ctl.d.fwNo !== app.getVersion(); if (!ctl.d.fwAsk) ctl.d.fwNo = ok ? '' : ctl.d.fwNo; ctl.push(); };
  setTimeout(fwCheck, 6000);
  menu = createTray();
  powerMonitor.on('resume', () => { ctl.cmd('refresh', {}); ctl.netChanged(); });    // компьютер проснулся — сразу ищем всех заново
  // Wi-Fi, кабель или мобильная точка сменились — восстанавливаем связь сразу, не дожидаясь, пока старые соединения «умрут».
  const nets = () => Object.entries(os.networkInterfaces()).flatMap(([n, l]) => (l || []).filter((i) => !i.internal && i.family === 'IPv4').map((i) => n + i.address)).sort().join(); let was = nets();
  setInterval(() => { const x = nets(); if (x !== was) { was = x; ctl.netChanged(); setTimeout(() => ctl.netChanged(), 3000); } }, 2000);
  powerMonitor.on('unlock-screen', () => ctl.cmd('refresh', {})); powerMonitor.on('lock-screen', () => ctl.cmd('lock', {}));
  powerMonitor.on('on-ac', power); powerMonitor.on('on-battery', power); power();
  if (ctl.d.auto && ctl.d.nick) ctl.start(ctl.d.nick);                            // ник уже введён раньше — сразу в сеть
  createWindow(process.argv.includes('--hidden') && !!tray);
  app.on('activate', show);
});
app.on('second-instance', show);
app.on('before-quit', (e) => { if (rec && (rec.on || rec.stopping)) { e.preventDefault(); rec.stop().finally(() => app.quit()); return; } quitting = true; require('./src/upnp').closeAll().catch(() => {}); if (ctl) ctl.shutdown(); });
app.on('window-all-closed', () => app.quit());
