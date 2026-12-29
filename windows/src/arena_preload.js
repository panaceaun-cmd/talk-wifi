'use strict';
const { contextBridge, ipcRenderer } = require('electron'); const ask = (k, ...a) => ipcRenderer.sendSync('arena:' + k, ...a);
contextBridge.exposeInMainWorld('APP', {
  me: () => ask('me'), people: async () => ask('people'), send: (a, o) => ask('send', a, o), near: (a) => ask('near', a), ip: () => ask('ip'), get inet() { return ask('inet'); }, exit: () => ask('exit'), ready: () => ask('ready'),
  onMsg: (f) => { ipcRenderer.on('arena:msg', (_e, a, o, n) => f(a, o, n)); },
});
