'use strict';
const { contextBridge, ipcRenderer, webUtils } = require('electron');
contextBridge.exposeInMainWorld('api', {
  cmd: (name, args) => ipcRenderer.invoke('cmd', name, args),
  /** Брошенные в окно файлы. Путь известен только для настоящего файла из проводника. */
  drop: (key, ...files) => ipcRenderer.invoke('drop', String(key), files.map((f) => { try { return webUtils.getPathForFile(f); } catch (e) { return ''; } }).filter(Boolean)),
  onState: (cb) => ipcRenderer.on('state', (_e, s) => cb(s)),
  onSignal: (cb) => ipcRenderer.on('signal', (_e, m) => cb(m)),
});
