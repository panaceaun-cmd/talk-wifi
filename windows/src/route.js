'use strict';
// Через что идёт связь по местной сети: адрес роутера для каждого нашего адреса, Wi-Fi или кабель. Ничего никуда не отправляет.
const os = require('os'); const fs = require('fs'); const { execFile } = require('child_process');
const V4 = (l) => (l || []).filter((i) => i.family === 'IPv4' && !i.internal);
const strip = (a) => String(a || '').replace(/^::ffff:/, '');
/** «route print» выглядит одинаково на любом языке Windows: 0.0.0.0  0.0.0.0  роутер  наш адрес  метрика. */
function parseWin(txt) { const m = new Map(); for (const l of String(txt).split('\n')) { const x = l.match(/^\s*0\.0\.0\.0\s+0\.0\.0\.0\s+(\d+\.\d+\.\d+\.\d+)\s+(\d+\.\d+\.\d+\.\d+)\s+\d+/); if (x && !m.has(x[2])) m.set(x[2], x[1]); } return m; }
function parseLinux(txt, ifs = os.networkInterfaces()) {
  const m = new Map(); for (const l of String(txt).split('\n')) { const x = l.trim().split(/\s+/); if (x[1] !== '00000000' || !/^[0-9A-F]{8}$/i.test(x[2] || '') || x[2] === '00000000') continue; const gw = x[2].match(/../g).reverse().map((h) => parseInt(h, 16)).join('.'); for (const i of V4(ifs[x[0]])) if (!m.has(i.address)) m.set(i.address, gw); } return m;
}
const read = () => new Promise((r) => {
  if (process.platform === 'win32') execFile('route', ['print', '-4', '0.0.0.0'], { windowsHide: true, timeout: 8000 }, (e, out) => r(e ? null : parseWin(out)));
  else fs.readFile('/proc/net/route', 'utf8', (e, out) => r(e ? null : parseLinux(out)));
});
const kindOf = (name) => (/wi-?fi|wlan|^wl|беспровод|wireless|inal[aá]mbric|локальной сети\*|local area connection\*/i.test(name) ? 'wifi' : /ethernet|^eth|^en[opsx]\w*\d|локальной сети|local area/i.test(name) && !/^vEthernet/i.test(name) ? 'cable' : 'net');
class Routes {
  constructor(onChange) { this.gw = null; this.onChange = onChange; this.sig = ''; this.at = 0; }
  /** Обновить не чаще раза в 5 секунд. */
  async tick(force) { const t = Date.now(); if (this.busy || (!force && t - this.at < 5000)) return; this.at = t; this.busy = true; try { const m = await read(); if (m) this.gw = m; } finally { this.busy = false; } const s = JSON.stringify([[...(this.gw || [])], this.mine()]); if (s !== this.sig) { this.sig = s; this.onChange(); } }
  /** Наша местная сеть: сначала та, где есть роутер. */
  mine() {
    const l = []; for (const [name, a] of Object.entries(os.networkInterfaces())) for (const i of V4(a)) if (((this.gw && this.gw.get(i.address)) || /^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(i.address)) && !/^(vEthernet|docker|br-|virbr|VirtualBox|VMware)/i.test(name)) l.push({ k: kindOf(name), ip: i.address, gw: (this.gw && this.gw.get(i.address)) || '' });
    return l.sort((a, b) => (b.gw ? 1 : 0) - (a.gw ? 1 : 0))[0] || { k: '', ip: '', gw: '' };
  }
  medium(ip) { for (const [name, a] of Object.entries(os.networkInterfaces())) if (V4(a).some((i) => i.address === ip)) return kindOf(name); return 'net'; }
  /** Вид прямой связи: router — через роутер, ap — собеседник сам раздаёт сеть, own — без роутера (сеть раздаём мы), lan — не определено. */
  link(me, peer) {
    me = strip(me); peer = strip(peer); const m = this.medium(me); if (!this.gw || /^127\./.test(me) || !me) return { k: 'lan', m, gw: '' };
    const g = this.gw.get(me) || ''; return { k: !g ? 'own' : g === peer ? 'ap' : 'router', m, gw: g };
  }
}
module.exports = { Routes, parseWin, parseLinux, kindOf };
