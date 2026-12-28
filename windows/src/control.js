'use strict';
/* Связь с помощником TalkControl.exe (helper/TalkControl.cs), который двигает мышь и нажимает клавиши.
   Обычный: запускаем сами. С правами администратора: хозяин один раз подтверждает установку, дальше помощник стартует заданием Планировщика. */
const { spawn, execFile } = require('child_process'); const crypto = require('crypto'); const fs = require('fs'); const net = require('net');
const PIPE = '\\\\.\\pipe\\TalkWiFiControl', TASK = 'TalkWiFiControl';
const SYS = (process.env.SystemRoot || 'C:\\Windows') + '\\System32\\';                                  // полные пути: чужая программа с тем же именем не подменит системную
const run = (f, a, ms = 30000) => new Promise((ok) => execFile(f, a, { windowsHide: true, timeout: ms }, (e, out) => ok({ code: e ? (typeof e.code === 'number' ? e.code : 1) : 0, out: String(out || '') })));
const q = (s) => "'" + String(s).replace(/'/g, "''") + "'";
class Control {
  constructor(exe) { this.exe = exe; this.w = null; this.admin = false; this.gen = 0; this.last = ''; }
  get ok() { return process.platform === 'win32' || !!process.env.TALKWIFI_CTL; }
  /** Начать управление. secret — помощник с правами администратора уже поставлен хозяином. */
  async start(secret, rect) {
    this.stop(); const g = ++this.gen; if (secret && await this._pipe(secret, g)) { /* администратор */ } else if (g === this.gen) await this._own(g);
    if (g !== this.gen) return false; if (this.w && rect) this.send(['s', rect.x, rect.y, rect.width, rect.height]); return !!this.w;
  }
  _in(s, done) { let b = ''; s.setEncoding('utf8'); s.on('data', (d) => { b += d; let i; while ((i = b.indexOf('\n')) >= 0) { const l = b.slice(0, i).trim(); b = b.slice(i + 1); this.last = l; if (l.startsWith('hi ')) { this.admin = l === 'hi 1'; done(true); } } }); }
  _own(g) {
    return new Promise((ok) => {
      const fake = process.env.TALKWIFI_CTL; let p; try { p = fake ? spawn('node', [fake], { stdio: ['pipe', 'pipe', 'ignore'] }) : spawn(this.exe, [], { windowsHide: true, stdio: ['pipe', 'pipe', 'ignore'] }); } catch (e) { ok(false); return; }
      const t = setTimeout(() => done(false), 10000), done = (v) => { clearTimeout(t); if (g !== this.gen || !v) { p.kill(); ok(false); return; } this.w = p.stdin; ok(true); };
      p.on('error', () => done(false)); p.on('exit', () => { if (this.w === p.stdin) this.w = null; done(false); }); p.stdin.on('error', () => {}); this._in(p.stdout, done);
    });
  }
  async _pipe(secret, g) {
    if (process.platform !== 'win32') return false; await run(SYS + 'schtasks.exe', ['/Run', '/TN', TASK]);
    for (let i = 0; i < 25 && g === this.gen; i++) { if (await new Promise((ok) => {
      const s = net.connect(PIPE), t = setTimeout(() => { s.destroy(); ok(false); }, 4000), done = (v) => { clearTimeout(t); if (v && g === this.gen) { this.w = s; ok(true); } else { s.destroy(); ok(false); } };
      s.on('error', () => done(false)); s.on('close', () => { if (this.w === s) this.w = null; done(false); }); s.on('connect', () => s.write('auth ' + secret + '\n')); this._in(s, done);
    })) return true; await new Promise((r) => setTimeout(r, 300)); }
    return false;
  }
  send(a) { if (this.w) try { this.w.write(a.join('\t') + '\n'); } catch (e) { this.w = null; } }
  stop() { this.gen++; const w = this.w; this.w = null; this.admin = false; if (w) try { w.write('f\n'); w.end(); } catch (e) { /* уже закрыт */ } }
  /** Поставить помощника с правами администратора: Windows спросит хозяина. Возвращает секрет или ''. */
  async install(till) {
    if (process.platform !== 'win32') return ''; const who = await run(SYS + 'whoami.exe', ['/user', '/fo', 'csv', '/nh']), sid = (/S-1-[\d-]+/.exec(who.out) || [])[0]; if (!sid || !fs.existsSync(this.exe)) return '';
    const secret = crypto.randomBytes(24).toString('hex'), hash = crypto.createHash('sha256').update(secret).digest('hex');
    const r = await run(SYS + 'WindowsPowerShell\\v1.0\\powershell.exe', ['-NoProfile', '-NonInteractive', '-ExecutionPolicy', 'Bypass', '-Command', `$ErrorActionPreference='Stop'; try { $p = Start-Process -FilePath ${q(this.exe)} -Verb RunAs -WindowStyle Hidden -Wait -PassThru -ArgumentList '--install','${sid}','${Math.floor(till / 1000)}','${hash}'; exit $p.ExitCode } catch { exit 99 }`], 180000);
    this.code = r.code; return r.code === 0 ? secret : '';
  }
  /** Убрать помощника раньше срока. Прав администратора уже не нужно: он удаляет себя сам. */
  async remove(secret) { if (!secret || process.platform !== 'win32') return; const c = new Control(this.exe); c.gen = 1; if (await c._pipe(secret, 1)) { c.w.write('bye\n'); c.w.end(); } }
}
module.exports = { Control };
