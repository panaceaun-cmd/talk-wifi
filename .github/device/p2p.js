'use strict';
// «Без роутера» на двух настоящих Android (эмуляторы): обычной сети Wi-Fi нет, программа сама создаёт сеть Wi-Fi Direct.
// Сеть у первого проверяется строго; встреча двух эмуляторов зависит от того, соединяет ли их эмулятор по воздуху, поэтому о ней только сообщаем.
const { execFileSync, spawn } = require('child_process'); const fs = require('fs'); const P = 'com.talkwifi', wait = (ms) => new Promise((r) => setTimeout(r, ms)), t0 = Date.now(), say = (...a) => console.log(((Date.now() - t0) / 1000).toFixed(0).padStart(4), ...a);
const run = (f, a, ms = 180000) => { try { return execFileSync(f, a, { encoding: 'utf8', timeout: ms, stdio: ['ignore', 'pipe', 'pipe'] }); } catch (e) { return String(e.stdout || '') + String(e.stderr || ''); } };
class Dev { constructor(s) { this.s = s; } adb(...a) { return run('adb', ['-s', this.s, ...a]); } sh(c) { return this.adb('shell', c); }
  nodes() { let x = ''; for (let i = 0; i < 4 && !x.includes('<node'); i++) x = this.sh('rm -f /sdcard/u.xml; uiautomator dump /sdcard/u.xml > /dev/null 2>&1; cat /sdcard/u.xml 2>/dev/null'); return [...x.matchAll(/<node [^>]*>/g)].map(([n]) => { const g = (k) => (n.match(new RegExp(` ${k}="([^"]*)"`)) || [])[1] || ''; const b = (g('bounds').match(/\d+/g) || [0, 0, 0, 0]).map(Number); return { t: g('text') || g('content-desc'), c: g('class'), b }; }); }
  tap(n) { this.sh(`input tap ${(n.b[0] + n.b[2]) >> 1} ${(n.b[1] + n.b[3]) >> 1}`); }
  texts() { return this.nodes().map((n) => n.t).filter(Boolean).join(' / '); }
  ip() { return this.sh('ip -4 -o addr').split('\n').filter((l) => /192\.168\.49\./.test(l)).map((l) => l.trim().split(/\s+/).slice(1, 4).join(' ')).join('; '); }
  shot(n) { try { fs.writeFileSync('out/p2p-' + n + '.png', execFileSync('adb', ['-s', this.s, 'exec-out', 'screencap', '-p'], { maxBuffer: 3e7 })); } catch (e) { /* без снимка */ } }
  async prepare(nick) {
    say(nick, 'установка:', this.adb('install', '-g', 'out/call.apk').trim().slice(-20)); this.sh('svc wifi enable; settings put system screen_off_timeout 1800000'); await wait(3000);
    const nets = this.sh('cmd wifi list-networks'); for (const l of nets.split('\n')) { const m = l.match(/^(\d+)\s/); if (m) this.sh('cmd wifi forget-network ' + m[1]); } await wait(3000);
    say(nick, 'обычная сеть:', this.sh('ip -4 -o addr show wlan0').trim().slice(0, 80) || 'нет', '· умеет Wi-Fi Direct:', /wifi\.direct/.test(this.sh('pm list features')));
    this.sh('dumpsys deviceidle whitelist +' + P); this.sh(`am start -W -n ${P}/.MainActivity`); await wait(6000); const e = this.nodes().find((n) => /EditText/.test(n.c)); if (e) { this.tap(e); this.sh('input text ' + nick); await wait(700); this.sh('input keyevent 111'); await wait(700); const b = this.nodes().find((n) => /^(Войти|Sign in|Enter|Start)$/.test(n.t)); if (b) this.tap(b); }
    await wait(4000); for (const n of this.nodes()) if (/^(Allow|ALLOW)$/.test(n.t)) { this.tap(n); break; } say(nick, 'экран:', this.texts().slice(0, 260)); }
}
(async () => {
  const A = new Dev('emulator-5554'); say(run('emulator', ['-version']).split('\n')[0] || run(process.env.ANDROID_HOME + '/emulator/emulator', ['-version']).split('\n')[0]);
  const home = process.env.ANDROID_HOME, tool = home + '/cmdline-tools/latest/bin/avdmanager'; say('второй телефон:', run('bash', ['-c', `echo no | ${tool} create avd --force -n two --abi google_apis/x86_64 --package "system-images;android-34;google_apis;x86_64" 2>&1 | tail -1`]).trim());
  const lg = fs.openSync('out/two.txt', 'w'); spawn(home + '/emulator/emulator', ['-avd', 'two', '-port', '5556', '-no-window', '-gpu', 'swangle_indirect', '-noaudio', '-no-boot-anim', '-memory', '2560', '-no-snapshot', '-wifi-client-port', '5999'], { stdio: ['ignore', lg, lg], detached: true }).unref();
  const B = new Dev('emulator-5556'); await A.prepare('Anna'); let two = false, joined = false; for (let i = 0; i < 60 && !two; i++) { two = B.sh('getprop sys.boot_completed').trim() === '1'; if (!two) await wait(5000); } say('второй загрузился:', two);
  let own = ''; for (let i = 0; i < 30 && !own; i++) { own = A.ip(); if (!own) await wait(4000); } say('первый, своя сеть:', own || 'НЕТ', '·', A.texts().match(/(📡|🔎|✅)[^/]*/)?.[0] || ''); A.shot('a');
  const st = A.sh('dumpsys wifip2p'); say('dumpsys:', (st.match(/networkName: [^\n]*|network: [^\n]*|mGroup[^\n]*|isGO[^\n]*|passphrase[^\n]*|frequency[^\n]*/g) || []).slice(0, 8).join(' | ').slice(0, 600)); if (!own) { say(st.slice(0, 2500)); say(A.sh('logcat -d -s WifiP2pService:* WifiP2pNative:* wpa_supplicant:* | tail -40')); }
  if (two) { await B.prepare('Boris'); let met = false; for (let i = 0; i < 45 && !met; i++) { const a = A.ip(), b = B.ip(); met = !!a && !!b && a !== b && /49\.1\//.test(a) !== /49\.1\//.test(b); if (i % 5 === 0) say('  A:', a || '—', '· B:', b || '—'); if (!met) await wait(4000); }
    say('  поиск сетей у B:', B.sh('cmd wifi start-scan; sleep 4; cmd wifi list-scan-results').split('\n').slice(0, 6).join(' | ').slice(0, 500)); if (!met) say(B.sh('logcat -d | grep -iE "p2p|supplicant" | tail -40'));
    say(met ? 'ДВА ТЕЛЕФОНА В ОДНОЙ СЕТИ БЕЗ РОУТЕРА' : 'эмуляторы друг друга по воздуху не слышат'); B.shot('b'); if (met) { const code = async (d, n) => { for (let i = 0; i < 20; i++) { const b = d.nodes().find((x) => /^(Совпадает|It matches|Matches)$/.test(x.t)); if (b) { d.tap(b); say('  код подтверждён:', n); return true; } await wait(1500); } return false; }; const ca = await code(A, 'A'), cb = await code(B, 'B'); await wait(8000);
      let ok = 0, n = 0; for (let i = 0; i < 24; i++) { const a = A.ip(), b = B.ip(); n++; if (a && b && /49\.1\//.test(a) !== /49\.1\//.test(b)) ok++; else say('  связь пропала:', a || '—', b || '—'); await wait(5000); } const x = A.texts(), y = B.texts(); say('сеть держалась', ok, 'из', n, 'проверок за 2 минуты'); say('A:', x.slice(0, 700)); say('B:', y.slice(0, 700)); joined = ca && cb && ok >= n - 1 && /Boris/.test(x) && /Anna/.test(y); say(joined ? 'ТЕЛЕФОНЫ СВЯЗАНЫ НАПРЯМУЮ БЕЗ РОУТЕРА' : 'СВЯЗЬ НЕ УДЕРЖАЛАСЬ');
      A.shot('a2'); B.shot('b2'); } }
  for (const [d, n] of [[A, 'A'], [B, 'B']]) say(n + ':\n' + d.sh('logcat -d -s talkwifi:* | grep direct | tail -60'));
  const bad = A.sh('logcat -d -b crash').includes(P); say('падения:', bad); if (!own || bad || !joined) { say('НЕ ВЫШЛО'); process.exit(1); } say('СВОЯ СЕТЬ WI-FI НА ANDROID: ПРОВЕРЕНО'); process.exit(0);
})().catch((e) => { say('ОШИБКА', e.stack); process.exit(1); });
