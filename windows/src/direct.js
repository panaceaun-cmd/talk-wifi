'use strict';
// «Без роутера»: телефон создаёт свою сеть Wi-Fi (Direct.kt), ноутбук сам к ней подключается. Имя и пароль — общие для всех (docs/PROTOCOL.md).
// Чужие подключения не трогаем: пробуем, только когда Wi-Fi ноутбука ни к чему не подключён; вошли, а собеседников нет — выходим, чтобы Windows вернулась к домашней сети.
const os = require('os'), fs = require('fs'), path = require('path'); const { execFile } = require('child_process');
const NAME = 'DIRECT-TW-TalkWiFi', PASS = 'talkwifi-direct-1', PRE = '192.168.49.', PROFILE = 'Talk Wi-Fi Direct';
const FREE = 12000, EVERY = 14000, LONELY = 60000, REST = 45000;
const xml = () => `<?xml version="1.0"?><WLANProfile xmlns="http://www.microsoft.com/networking/WLAN/profile/v1"><name>${PROFILE}</name><SSIDConfig><SSID><hex>${Buffer.from(NAME).toString('hex').toUpperCase()}</hex><name>${NAME}</name></SSID></SSIDConfig><connectionType>ESS</connectionType><connectionMode>manual</connectionMode><MSM><security><authEncryption><authentication>WPA2PSK</authentication><encryption>AES</encryption><useOneX>false</useOneX></authEncryption><sharedKey><keyType>passPhrase</keyType><protected>false</protected><keyMaterial>${PASS}</keyMaterial></sharedKey></security></MSM></WLANProfile>`;
const run = (f, a) => new Promise((ok) => execFile(f, a, { windowsHide: true, timeout: 20000 }, (e, out) => ok({ err: e, out: String(out || '') })));
class Direct {
  /** o: links() — сколько собеседников связано через эту сеть; busy() — идёт разговор; change(). Остальное — для проверок. */
  constructor(o) { Object.assign(this, { win: process.platform === 'win32', run, ifs: () => os.networkInterfaces(), now: Date.now, dir: os.tmpdir(), links: () => 0, busy: () => false, change: () => {} }, o); this.on = true; this.st = 'off'; this.names = null; this.namesAt = 0; this.freeAt = 0; this.tryAt = 0; this.lone = 0; this.ready = new Set(); this.going = false; }
  _set(s) { if (s !== this.st) { this.st = s; this.change(s); } }
  /** Адаптеры Wi-Fi по-настоящему (не виртуальные), на любом языке Windows. */
  async _wifi() {
    if (this.names && this.now() - this.namesAt < 300000) return this.names;
    const r = await this.run('powershell.exe', ['-NoProfile', '-NonInteractive', '-Command', "[Console]::OutputEncoding=[Text.Encoding]::UTF8; Get-NetAdapter -Physical -ErrorAction SilentlyContinue | Where-Object { $_.NdisPhysicalMedium -eq 9 -and $_.Status -ne 'Disabled' } | ForEach-Object { 'IF|' + $_.Name }"]);
    this.namesAt = this.now(); this.names = r.out.split(/\r?\n/).filter((l) => l.startsWith('IF|')).map((l) => l.slice(3).trim()).filter(Boolean); return this.names;
  }
  _ip(n) { return (this.ifs()[n] || []).filter((i) => i.family === 'IPv4' && !i.internal).map((i) => i.address); }
  async _profile(n) {
    if (this.ready.has(n)) return; const f = path.join(this.dir, 'talkwifi-direct.xml'); fs.writeFileSync(f, xml());
    let r = await this.run('netsh', ['wlan', 'add', 'profile', 'filename=' + f, 'interface=' + n, 'user=current']); if (r.err) r = await this.run('netsh', ['wlan', 'add', 'profile', 'filename=' + f, 'interface=' + n]);
    try { fs.unlinkSync(f); } catch (e) { /* не страшно */ } if (!r.err) this.ready.add(n);
  }
  _off(n) { this.freeAt = 0; this.tryAt = this.now() + REST; return this.run('netsh', ['wlan', 'disconnect', 'interface=' + n]); }
  async tick() {
    if (!this.win || this.going) return; this.going = true;
    try {
      const t = this.now(), names = await this._wifi(); if (!names.length) { this._set('none'); return; }
      const mine = names.find((n) => this._ip(n).some((a) => a.startsWith(PRE)));
      if (mine) {
        if (!this.on) { await this._off(mine); this._set('off'); return; }
        this._set('in'); if (this.links() > 0 || this.busy()) this.lone = 0; else if (!this.lone) this.lone = t; else if (t - this.lone > LONELY) { this.lone = 0; await this._off(mine); this._set('find'); }
        return;
      }
      this.lone = 0; if (!this.on) { this._set('off'); return; }
      const free = names.find((n) => !this._ip(n).length); if (!free) { this.freeAt = 0; this._set('off'); return; }      // Wi-Fi занят домашней сетью
      if (!this.freeAt) this.freeAt = t; this._set('find'); if (t - this.freeAt < FREE || t < this.tryAt) return;      // даём Windows самой найти домашнюю сеть
      this.tryAt = t + EVERY; await this._profile(free); if (this.ready.has(free)) await this.run('netsh', ['wlan', 'connect', 'name=' + PROFILE, 'ssid=' + NAME, 'interface=' + free]);
    } catch (e) { /* Wi-Fi недоступен */ } finally { this.going = false; }
  }
  kick() { this.tryAt = 0; this.freeAt = this.freeAt && this.now() - FREE - 1; this.names = null; return this.tick(); }
  set(on) { this.on = !!on; return this.kick(); }
  /** Выход из программы: сеть нам больше не нужна. */
  async stop() { if (!this.win || !this.names) return; this.on = false; const m = this.names.find((n) => this._ip(n).some((a) => a.startsWith(PRE))); if (m) await this._off(m); }
}
module.exports = { Direct, NAME, PASS, PRE, PROFILE, xml };
