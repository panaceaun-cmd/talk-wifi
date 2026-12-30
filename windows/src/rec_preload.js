'use strict';
const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('REC', { data: (id, u) => ipcRenderer.send('rec:data', id, u), end: (id) => ipcRenderer.send('rec:end', id), onMic: (f) => ipcRenderer.on('rec:mic', (_e, on) => f(on)), onVoice: (f) => ipcRenderer.on('rec:voice', (_e, d) => f(d)) });
