'use strict';
// Windows-ядро отдельным процессом для wifi_lab: команды построчно в stdin, ответы в stdout.
const path = require('path'); const fs = require('fs'); const os = require('os'); const { Controller } = require('../../windows/src/controller');
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'pcl-')); const sig = [];
const c = new Controller({ dir, safeStorage: null, netOpts: { wan: false }, downloads: dir, host: { push() {}, copy() {}, notify() {}, signal: (m) => { if (!m.voice) sig.push(m); } } });
require('readline').createInterface({ input: process.stdin }).on('line', (l) => { const m = JSON.parse(l); let r; try { r = m.c === 'st' ? { ...c.snapshot(), me: c.me, relayed: c.mesh ? c.mesh.relayedBytes : 0 } : c.cmd(m.c, m); } catch (e) { r = String(e); } console.log('@' + JSON.stringify({ r })); });
