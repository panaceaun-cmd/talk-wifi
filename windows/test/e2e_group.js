'use strict';
// Пять настоящих окон: двое говорят по видео, остальные звонят им сами и присоединяются. Проверяется деление экрана.  xvfb-run -a node test/e2e_group.js
const { spawn } = require('child_process'); const fs = require('fs'); const os = require('os'); const path = require('path'); const electron = require('electron');
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const until = async (what, f, ms = 25000) => { const t = Date.now(); for (;;) { const v = await f(); if (v) return v; if (Date.now() - t > ms) throw new Error('не дождались: ' + what); await wait(200); } };
const procs = [];
async function open(nick, port) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'twe-'));
  const p = spawn(electron, [path.join(__dirname, '..'), '--no-sandbox', '--inspect=' + (port + 100), '--remote-debugging-port=' + port, '--use-fake-device-for-media-stream'], { env: { TALKWIFI_WAN: 'off', ...process.env, TALKWIFI_DATA: dir }, stdio: ['ignore', 'pipe', 'pipe'] });
  let log = ''; p.stderr.on('data', (d) => { log += d; }); procs.push(p);
  const page = await until('окно ' + nick, async () => { try { return (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((x) => x.type === 'page'); } catch (e) { return null; } });
  const ws = new WebSocket(page.webSocketDebuggerUrl); await new Promise((r) => { ws.onopen = r; }); let n = 0; const w = new Map(); const errors = [];
  ws.onmessage = (e) => { const m = JSON.parse(e.data); if (m.id) w.get(m.id)(m); else if (m.method === 'Runtime.exceptionThrown') errors.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text); };
  const send = (method, params = {}) => new Promise((r) => { w.set(++n, r); ws.send(JSON.stringify({ id: n, method, params })); });
  await send('Runtime.enable');
  const js = async (x) => { const m = await send('Runtime.evaluate', { expression: x, awaitPromise: true, returnByValue: true }); if (m.result.exceptionDetails) throw new Error(nick + ': ' + x.slice(0, 80) + ' → ' + (m.result.exceptionDetails.exception?.description || '')); return m.result.result.value; };
  const shot = async (name) => { if (!process.env.SHOTS) return; const m = await send('Page.captureScreenshot', { format: 'png' }); fs.writeFileSync(path.join(process.env.SHOTS, name + '.png'), Buffer.from(m.result.data, 'base64')); };
  await until('экран ' + nick, () => js('typeof S !== "undefined" && !!S')); if (process.env.SHOTS && port === 9331) await shot('1-login');
  await js(`cmd('start', { nick: ${JSON.stringify(nick)} })`); return { nick, js, shot, errors, p, log: () => log };
}
(async () => {
  const N = ['Аня', 'Борис', 'Вера', 'Глеб', 'Дима'], all = []; for (let i = 0; i < 5; i++) all.push(await open(N[i], 9341 + i)); const [A, B, C, D, E] = all;
  await until('все связаны', async () => { let ok = 0; for (const x of all) { if (await x.js('!!S.verify')) await x.js("cmd('verify', { accept: true, remember: true })"); if (await x.js('S.peers.filter((p) => p.connected).length') === 4) ok++; } return ok === 5; }, 90000);
  const go = (x, who, mode) => x.js(`(() => { const p = S.peers.find((q) => q.name === '${who}'); ring(p.addr, p.id, p.name, '${mode}'); })()`);
  const tiles = (x) => x.js(`(() => { const b = document.querySelector('#callLayer .vids').getBoundingClientRect(); return [...document.querySelectorAll('#callLayer .tile')].map((e) => { const r = e.getBoundingClientRect(); return { n: e.querySelector('span').textContent, x: Math.round((r.left - b.left) / b.width * 100), y: Math.round((r.top - b.top) / b.height * 100), w: Math.round(r.width / b.width * 100), h: Math.round(r.height / b.height * 100), v: !!e.querySelector('video') }; }); })()`);
  const near = (a, b) => Math.abs(a - b) <= 2, same = (t, want) => t.length === want.length && want.every((w, i) => t[i].n === w[0] && near(t[i].x, w[1]) && near(t[i].y, w[2]) && near(t[i].w, w[3]) && near(t[i].h, w[4]));
  const lay = async (x, what, want) => { let t; await until(what, async () => same(t = await tiles(x), want), 30000).catch((e) => { throw new Error(e.message + ' ' + JSON.stringify(t)); }); };
  const size = (n) => until('в разговоре ' + n, async () => { for (const x of all.slice(0, n)) if ((await x.js('call ? call.peers.size + call.vparts.size : 0')) !== n - 1) return false; return true; }, 60000);
  await go(A, 'Борис', 'v'); await until('вызов', () => B.js('!!incoming')); await B.js('acceptCall()'); await size(2); await lay(A, 'один — весь экран', [['Борис', 0, 0, 100, 100]]);
  // Вера видит, что оба в сети, и звонит Ане
  if (!await C.js("['Аня', 'Борис'].every((n) => S.peers.find((p) => p.name === n).connected)")) throw new Error('во время разговора не видны в сети'); await go(C, 'Аня', 'v'); await until('Аня видит звонок', () => A.js("!!document.getElementById('askPanel')")); await until('Вера знает, что занято', () => C.js('!!(call && call.busy)')); await A.shot('20-ask'); await C.shot('21-busy');
  await A.js("document.querySelector('#askPanel button').click()"); await size(3); await lay(A, 'двое — друг под другом', [['Борис', 0, 0, 100, 50], ['Вера', 0, 50, 100, 50]]); await lay(B, 'у Бориса', [['Аня', 0, 0, 100, 50], ['Вера', 0, 50, 100, 50]]); if (await A.js('asks.length')) throw new Error('запрос не убран'); await wait(1500); await A.shot('22-two'); console.log('OK звонок занятому: взяли в общий разговор одной кнопкой, экран пополам — первый сверху');
  await go(D, 'Борис', 'v'); await until('Борис видит звонок', () => B.js("!!document.getElementById('askPanel')")); await B.js("document.querySelector('#askPanel button').click()"); await size(4); await lay(A, 'трое — друг под другом', [['Борис', 0, 0, 100, 33], ['Вера', 0, 33, 100, 33], ['Глеб', 0, 67, 100, 33]]); await wait(1500); await A.shot('23-three'); if (!await A.js("document.querySelector('.callname').textContent.includes('Глеб')")) throw new Error('в заголовке нет третьего'); console.log('OK третий — самый нижний');
  await go(E, 'Аня', 'a'); await until('Аня видит звонок', () => A.js("!!document.getElementById('askPanel')")); await A.js("document.querySelector('#askPanel button').click()"); await size(5); await lay(A, 'четверо — четыре окна', [['Борис', 0, 0, 50, 50], ['Вера', 50, 0, 50, 50], ['Глеб', 0, 50, 50, 50], ['Дима', 50, 50, 50, 50]]); if ((await tiles(A))[3].v) throw new Error('у Димы камера выключена'); await wait(1500); await A.shot('24-four'); console.log('OK четверо — четыре окна; без камеры видно имя');
  for (const x of [E, D, C]) { await x.js('endCall(true)'); await wait(700); } await lay(A, 'снова один', [['Борис', 0, 0, 100, 100]]);
  // отказ; звонящий передумал; разговор закончился раньше ответа
  await go(C, 'Аня', 'a'); await until('звонок', () => A.js('asks.length === 1')); await A.js("document.querySelectorAll('#askPanel button')[1].click()"); await until('Вере отказано', async () => !(await C.js('!!call'))); await go(C, 'Аня', 'a'); await until('звонок', () => A.js('asks.length === 1')); await C.js('endCall(true)'); await until('запрос снят', () => A.js('asks.length === 0 && !!call'));
  await go(C, 'Аня', 'a'); await until('звонок', () => A.js('asks.length === 1')); await A.js('endCall(true)'); await until('стал обычным звонком', () => A.js("!!incoming && incoming.name === 'Вера'")); await A.js('acceptCall()'); await until('говорят', async () => (await C.js("!!call && call.state === 'talk' && call.peers.size === 1")) && !(await B.js('!!call'))); await A.js('endCall(true)'); console.log('OK отказ, отмена и конец прежнего разговора');
  for (const x of all) if (x.errors && x.errors.length) throw new Error(x.nick + ': ' + x.errors.join(' | ').slice(0, 500)); console.log('ОБЩИЙ РАЗГОВОР И ДЕЛЕНИЕ ЭКРАНА: ВСЁ ПРОВЕРЕНО'); process.exit(0);
})().catch((e) => { console.error('ОШИБКА:', e.message); process.exit(1); });
