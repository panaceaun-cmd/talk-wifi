'use strict';
const { app, BrowserWindow, ipcMain, safeStorage, clipboard, Notification, session, Tray, Menu, nativeImage, dialog, shell } = require('electron');
const path = require('path');
const { Controller } = require('./src/controller');
const { Updater } = require('./src/updater');

// Chromium по умолчанию прячет локальные адреса компьютера в WebRTC — для звонков по Wi-Fi они нужны.
app.commandLine.appendSwitch('disable-features', 'WebRtcHideLocalIpsWithMdns');
app.setAppUserModelId('com.panaceauniversal.talkwifi');                       // без этого Windows не показывает уведомления
if (process.env.TALKWIFI_DATA && !app.isPackaged) app.setPath('userData', process.env.TALKWIFI_DATA);   // только для тестов

let win = null, ctl = null, tray = null, quitting = false;
const alive = () => win && !win.isDestroyed();
const ICON = path.join(__dirname, 'build', 'icon.ico');
function show() { if (!alive()) createWindow(); if (win.isMinimized()) win.restore(); win.show(); win.focus(); }

function createWindow(hidden) {
  win = new BrowserWindow({
    width: 1000, height: 780, minWidth: 420, minHeight: 560, title: 'Talk Wi-Fi', autoHideMenuBar: true, show: !hidden, icon: ICON,
    webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, nodeIntegration: false, sandbox: true, backgroundThrottling: false, spellcheck: false, autoplayPolicy: 'no-user-gesture-required' },
  });
  win.loadFile(path.join(__dirname, 'renderer', 'index.html'));
  win.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
  win.webContents.on('will-navigate', (e) => e.preventDefault());
  // Крестик прячет окно в область уведомлений (возле часов): связь и звонки продолжают работать.
  win.on('close', (e) => { if (!quitting && tray && ctl && ctl.net) { e.preventDefault(); win.hide(); } });
}
function createTray() {
  try {
    const img = nativeImage.createFromPath(ICON); tray = new Tray(img.isEmpty() ? nativeImage.createEmpty() : img.resize({ width: 16, height: 16 }));
    const menu = () => tray.setContextMenu(Menu.buildFromTemplate([
      { label: ctl.ru('Открыть Talk Wi-Fi', 'Open Talk Wi-Fi'), click: show },
      { label: ctl.ru('Обновить связь', 'Refresh connection'), click: () => ctl.cmd('refresh', {}) },
      { type: 'separator' }, { label: ctl.ru('Выйти', 'Quit'), click: () => app.quit() }]));
    tray.setToolTip('Talk Wi-Fi'); menu(); tray.on('click', show); return menu;
  } catch (e) { tray = null; return () => {}; }
}

if (!app.requestSingleInstanceLock()) app.quit();
else app.whenReady().then(() => {
  // Окну разрешён только доступ к микрофону и камере (для звонков).
  session.defaultSession.setPermissionRequestHandler((wc, permission, cb) => cb(permission === 'media'));
  session.defaultSession.setPermissionCheckHandler((wc, permission) => permission === 'media');
  let au = null;
  try { if (app.isPackaged) au = require('electron-updater').autoUpdater; } catch (e) { au = null; }
  const updater = new Updater({ au, packaged: app.isPackaged, portable: !!process.env.PORTABLE_EXECUTABLE_DIR, version: app.getVersion() });
  let menu = () => {}, menuLang = '';
  ctl = new Controller({
    dir: app.getPath('userData'), safeStorage, updater, version: app.getVersion(), downloads: path.join(app.getPath('downloads'), 'TalkWifi'),
    host: {
      push: (s) => { if (alive()) win.webContents.send('state', s); if (s.lang !== menuLang) { menuLang = s.lang; menu(); } },
      signal: (m) => { if (alive()) win.webContents.send('signal', m); },
      notify: (title, body, call) => {
        if (call) { show(); win.flashFrame(true); return; }                      // звонок: показать окно, даже если оно было спрятано
        if (alive() && win.isFocused()) return;
        if (Notification.isSupported()) { const n = new Notification({ title, body }); n.on('click', show); n.show(); }
        if (alive()) win.flashFrame(true);
      },
      copy: (text) => clipboard.writeText(text),
      pickFile: async () => { const r = await dialog.showOpenDialog(win, { properties: ['openFile'] }); return r.canceled ? null : r.filePaths[0]; },
      openFolder: (d) => { require('fs').mkdirSync(d, { recursive: true }); shell.openPath(d); },
      setAutostart: (on) => { if (app.isPackaged && !process.env.PORTABLE_EXECUTABLE_DIR) app.setLoginItemSettings({ openAtLogin: on, args: ['--hidden'] }); },
    },
  });
  ipcMain.handle('cmd', (e, name, args) => ctl.cmd(String(name), args && typeof args === 'object' ? args : {}));
  menu = createTray(); menuLang = ctl.d.lang;
  if (ctl.d.auto && ctl.d.nick) ctl.start(ctl.d.nick);                            // ник уже введён раньше — сразу в сеть
  createWindow(process.argv.includes('--hidden') && !!tray);
  app.on('activate', show);
});
app.on('second-instance', show);
app.on('before-quit', () => { quitting = true; if (ctl) ctl.shutdown(); });
app.on('window-all-closed', () => app.quit());
