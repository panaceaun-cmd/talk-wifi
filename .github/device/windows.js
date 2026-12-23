'use strict';
const { spawn, execFileSync, execSync } = require('child_process'); const fs = require('fs'); const path = require('path');
const wait = (ms) => new Promise((r) => setTimeout(r, ms)); const DIR = path.join(process.env.LOCALAPPDATA, 'Programs', 'talk-wifi-desktop'), EXE = path.join(DIR, 'Talk Wi-Fi.exe');
const until = async (n, f, ms = 120000) => { const t = Date.now(); for (;;) { let v = null; try { v = await f(); } catch (e) { /* ждём */ } if (v) return v; if (Date.now() - t > ms) throw new Error('не дождались: ' + n); await wait(500); } };
const ps = (c) => execFileSync('powershell', ['-NoProfile', '-Command', c]).toString().trim(); const ver = () => ps(`(Get-Item '${EXE}').VersionInfo.ProductVersion`);
const running = () => Number(ps(`@(Get-Process | Where-Object { $_.Path -eq '${EXE}' }).Count`));
async function js(x) { const u = (await (await fetch('http://127.0.0.1:9500/json')).json()).find((p) => p.type === 'page').webSocketDebuggerUrl, ws = new WebSocket(u); await new Promise((r, j) => { ws.onopen = r; ws.onerror = j; }); const v = await new Promise((r) => { ws.onmessage = (e) => r(JSON.parse(e.data).result); ws.send(JSON.stringify({ id: 1, method: 'Runtime.evaluate', params: { expression: x, awaitPromise: true, returnByValue: true } })); }); ws.close(); return v.result.value; }
(async () => {
  execFileSync(path.resolve('windows/dist/TalkWifi-Setup-0.15.0.exe'), ['/S']); await until('установка', () => fs.existsSync(EXE)); await wait(3000); console.log('установлена версия', ver());
  spawn(EXE, ['--remote-debugging-port=9500'], { detached: true, stdio: 'ignore' }).unref(); await until('окно', () => js('typeof S !== "undefined" && !!S'));
  await js("cmd('start', { nick: 'Tester' })"); await until('в сети', () => js('S.started')); await wait(1500); console.log('шифрование данных Windows:', await js('S.encrypted'));
  const run = () => ps("Get-ItemProperty 'HKCU:\\Software\\Microsoft\\Windows\\CurrentVersion\\Run' | Format-List | Out-String"); const r = run().split('\n').find((l) => /talk/i.test(l)); console.log('автозагрузка:', r); if (!r || !/--hidden/.test(r)) throw new Error('нет автозагрузки');
  await js("cmd('updateApp')"); let last = ''; const target = await until('обновление', async () => { let s; try { s = JSON.stringify(await js('S.update')); } catch (e) { s = 'программа закрылась для установки'; } if (s !== last) console.log(' ', last = s); const v = ver(); return v && !/^0\.15\.0/.test(v) && v; }, 300000);
  console.log('ОБНОВИЛОСЬ ДО', target); await until('программа запустилась сама', () => running() > 0, 60000); console.log('программа сама запустилась после обновления, процессов:', running());
  const d = path.join(process.env.APPDATA, 'talk-wifi-desktop'); console.log('данные на месте:', fs.existsSync(path.join(d, 'data.bin')) || fs.readdirSync(process.env.APPDATA).filter((x) => /talk/i.test(x)));
  execSync('taskkill /F /IM "Talk Wi-Fi.exe"'); spawn(EXE, ['--hidden', '--remote-debugging-port=9500'], { detached: true, stdio: 'ignore' }).unref(); await until('запуск как при включении Windows', () => js('S && S.started && S.nick === "Tester"')); console.log('запуск из автозагрузки: сразу в сети под своим ником, версия', await js('S.version')); console.log('WINDOWS: ВСЁ ПРОВЕРЕНО'); process.exit(0);
})().catch((e) => { console.log('ОШИБКА', e.message); process.exit(1); });
