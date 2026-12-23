'use strict';
// Настоящие окна Electron на одном компьютере: сами находят друг друга по сети, сверяют код, пишут, звонят (WebRTC, тестовые камера и микрофон).
// Запуск: npm run test:e2e   (Linux без экрана: xvfb-run -a npm run test:e2e). Снимки экранов: папка из переменной SHOTS.
const { spawn } = require('child_process'); const fs = require('fs'); const os = require('os'); const path = require('path'); const electron = require('electron');
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const until = async (what, f, ms = 25000) => { const t = Date.now(); for (;;) { const v = await f(); if (v) return v; if (Date.now() - t > ms) throw new Error('не дождались: ' + what); await wait(200); } };
const procs = [];
async function open(nick, port) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'twe-'));
  const p = spawn(electron, [path.join(__dirname, '..'), '--no-sandbox', '--inspect=' + (port + 100), '--remote-debugging-port=' + port, '--use-fake-device-for-media-stream'], { env: { ...process.env, TALKWIFI_DATA: dir }, stdio: ['ignore', 'pipe', 'pipe'] });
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
const bytes = (kind) => `(async () => { let n = 0; for (const p of call ? call.peers.values() : []) (await p.pc.getStats()).forEach((r) => { if (r.type === 'inbound-rtp' && r.kind === '${kind}') n += ${kind === 'video' ? 'r.framesDecoded || 0' : 'r.packetsReceived || 0'}; }); return n; })()`;
(async () => {
  const A = await open('Аня', 9331), B = await open('Борис', 9332), C = await open('Вера', 9333), all = [A, B, C];
  await until('все нашли друг друга', async () => { let ok = 0; for (const x of all) { if (await x.js('!!S.verify')) { if (x === A) await A.shot('2-verify'); await x.js("cmd('verify', { accept: true, remember: true })"); } if (await x.js('S.peers.filter((p) => p.connected).length') === 2) ok++; } return ok === 3; }, 60000);
  console.log('OK три окна нашли друг друга маячками и подключились с кодом');
  const id = (x, who) => x.js(`S.peers.find((p) => p.name === '${who}').id`), ad = (x, who) => x.js(`S.peers.find((p) => p.name === '${who}').addr`);
  const ib = await id(A, 'Борис'), ab = await ad(A, 'Борис'), aa = await ad(B, 'Аня'), ac = await ad(A, 'Вера');
  await A.js(`cmd('addContactNearby', { id: '${ib}' })`); await A.js(`cmd('chat', { addr: '${ab}', text: 'Привет! Созвонимся?' })`); await until('сообщение', () => B.js(`(S.chats['${aa}'] || []).length === 1`));
  await B.js(`openChat('${aa}')`); await B.js(`cmd('chat', { addr: '${aa}', text: 'Давай 👍' })`); await until('ответ', () => A.js(`(S.chats['${ab}'] || []).length === 2`)); await A.shot('3-near'); await A.js(`openChat('${ab}')`); await A.shot('4-chat');
  for (const mode of ['a', 'v', 'w']) {
    await A.js(`ring('${ab}', '${ib}', 'Борис', '${mode}')`); await until('вызов', () => B.js('!!incoming')); if (mode === 'a') await B.shot('5-incoming'); await B.js('acceptCall()');
    await until('звук ' + mode, async () => (await A.js(bytes('audio'))) > 20 && (await B.js(bytes('audio'))) > 20);
    if (mode === 'v') { await until('видео', async () => (await A.js(bytes('video'))) > 10 && (await B.js(bytes('video'))) > 10); await wait(500); await A.shot('6-video'); }
    if (mode === 'w') {
      if (await A.js('call.stream.getAudioTracks()[0].enabled')) throw new Error('рация: микрофон должен быть выключен'); await A.js('setTalking(true)'); if (!await A.js('call.stream.getAudioTracks()[0].enabled')) throw new Error('рация: микрофон не включился'); await A.shot('7-ptt'); await A.js('setTalking(false)');
    }
    await (mode === 'v' ? B : A).js('endCall(true)'); await until('конец', async () => !(await A.js('!!call')) && !(await B.js('!!call'))); console.log('OK звонок', { a: 'голосом', v: 'с видео', w: 'рация' }[mode]);
  }
  const gid = await A.js(`cmd('createGroup', { name: 'Семья', sel: ['${ab}', '${ac}'] })`); await until('группа', async () => (await B.js(`!!groupOf('${gid}')`)) && (await C.js(`!!groupOf('${gid}')`)));
  await A.js(`ringGroup('${gid}', 'v')`); await until('вызов группы', async () => (await B.js('!!incoming')) && (await C.js('!!incoming'))); await B.js('acceptCall()'); await wait(700); await C.js('acceptCall()');
  await until('групповое видео: каждый видит двоих', async () => { for (const x of all) if (!(await x.js('call && call.peers.size === 2 && [...call.peers.values()].every((p) => p.hasVideo && p.pc.iceConnectionState !== "checking")') && (await x.js(bytes('video'))) > 20)) return false; return true; }, 40000);
  await wait(500); await C.shot('8-group'); await A.js('endCall(true)'); await until('вышла одна', async () => (await B.js('call.peers.size')) === 1 && (await C.js('call.peers.size')) === 1); await B.js('endCall(true)'); await C.js('endCall(true)'); console.log('OK групповой видеозвонок на троих, выход одного не прерывает остальных');
  // голос «через сеть» (свой кодек): включаем принудительно
  await A.js(`(() => { const g = groupOf('${gid}'); othersOf(g.id).forEach((m) => cmd('sendAddr', { addr: m.addr, obj: { t: 'ring', m: 'a', g: g.id, r: true } })); joinGroup(g, 'a', true, 'out'); })()`); await until('вызов', () => B.js('!!incoming')); await B.js('window.__n = 0; const _p = NetVoice.prototype.play; NetVoice.prototype.play = function (f, d) { window.__n += Math.max(...Adpcm.decode(new Uint8Array(d)).map(Math.abs)) > 500 ? 1 : 0; return _p.call(this, f, d); }; acceptCall()');
  await until('голос через сеть', async () => (await B.js('window.__n')) > 3 && (await B.js('call.voice && call.voice.ctx.state')) === 'running'); await B.js('endCall(true)'); await A.js('endCall(true)'); await C.js('incoming && declineCall()'); console.log('OK голос через сеть устройств: микрофон → кодек → динамик');
  await A.js('ui.chat = null; ui.tab = 2; render()'); await A.shot('9-calls'); await A.js('ui.tab = 1; ui.add = true; render()'); await A.shot('10-qr'); await A.js('ui.add = false; ui.tab = 3; render()'); await A.shot('11-more');
  // работа в фоне: окно закрыто крестиком -> программа жива, звонок показывает окно, разговор идёт
  const mainJs = async (port, x) => {                       // команда главному процессу Бориса
    const u = (await (await fetch(`http://127.0.0.1:${port}/json`)).json())[0].webSocketDebuggerUrl, ws = new WebSocket(u); await new Promise((r) => { ws.onopen = r; });
    const v = await new Promise((r) => { ws.onmessage = (e) => { const m = JSON.parse(e.data); if (m.id === 1) r(m.result); }; ws.send(JSON.stringify({ id: 1, method: 'Runtime.evaluate', params: { expression: `(() => { const { BrowserWindow } = require('electron'); const w = BrowserWindow.getAllWindows()[0]; return ${x}; })()`, returnByValue: true, includeCommandLineAPI: true } })); }); ws.close();
    if (v.exceptionDetails) throw new Error(v.exceptionDetails.exception.description); return v.result.value;
  };
  const vis = () => mainJs(9432, 'w.isVisible()'); await mainJs(9432, 'w.close()'); await until('окно спрятано', async () => !(await vis())); await wait(1500);
  await A.js(`cmd('chat', { addr: '${ab}', text: 'в фоне' })`); await until('сообщение в фоне', () => B.js(`S.chats['${aa}'].some((m) => m.x === 'в фоне')`));
  await A.js(`ring('${ab}', '${ib}', 'Борис', 'a')`); await until('окно появилось при звонке', async () => (await B.js('!!incoming')) && (await vis())); await B.js('acceptCall()');
  await until('разговор из фона', async () => (await A.js(bytes('audio'))) > 20 && (await B.js(bytes('audio'))) > 20); await A.js('endCall(true)'); await until('конец', async () => !(await B.js('!!call'))); console.log('OK фон: закрытое окно продолжает принимать сообщения и звонки');
  // Борис пропадает посреди разговора
  B.p.kill('SIGKILL'); await until('уход замечен', () => A.js("!S.peers.some((p) => p.name === 'Борис' && p.connected)")); console.log('OK уход собеседника замечен');
  const er = all.flatMap((x) => x.errors); if (er.length) throw new Error('ошибки в окне: ' + er.join('\n')); console.log('НАСТОЯЩИЕ ОКНА: ВСЁ ПРОВЕРЕНО');
})().then(() => 0, (e) => { console.error('ОШИБКА:', e.message); return 1; }).then((c) => { procs.forEach((p) => p.kill('SIGKILL')); process.exit(c); });
