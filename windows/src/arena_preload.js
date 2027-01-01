'use strict';
const { contextBridge, ipcRenderer } = require('electron'); const ask = (k, ...a) => ipcRenderer.sendSync('arena:' + k, ...a);
contextBridge.exposeInMainWorld('APP', {
  me: () => ask('me'), people: async () => ask('people'), send: (a, o) => ask('send', a, o), near: (a) => ask('near', a), call: () => ipcRenderer.invoke('arena:call', 'st'), callDo: (k, l) => { ipcRenderer.invoke('arena:call', String(k), [...l].map(String)); }, /** короткий пакет в общей сети */ fast: (a, s) => { ipcRenderer.send('arena:fast', a, s); return true; }, onFast: (f) => { ipcRenderer.on('arena:fast', (_e, a, s) => f([[a, s]])); }, way: (a) => ask('way', a), map: (p) => ipcRenderer.invoke('arena:map', p), ip: () => ask('ip'), get inet() { return ask('inet'); }, exit: () => ask('exit'), say: (a, t) => ask('say', a, t), rec: () => ask('rec'), recCmd: (o) => ask('recCmd', o), ready: () => ask('ready'), grab: () => ask('grab'), progress: () => ask('progress'), earn: (n) => ask('earn', n), buy: (k) => ask('buy', k),
  onMsg: (f) => { ipcRenderer.on('arena:msg', (_e, a, o, n) => f(a, o, n)); },
});
