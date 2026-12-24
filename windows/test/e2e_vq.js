'use strict';
// Качество видео в настоящих окнах: лучшее по умолчанию, при плохой связи — меньше картинка, но 30 кадров, потом обратно. Видеопоток идёт через свой ограничитель скорости: очередь, задержка, потери.
// xvfb-run -a node test/e2e_vq.js
const { spawn } = require('child_process'); const fs = require('fs'); const os = require('os'); const path = require('path'); const electron = require('electron');
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const until = async (what, f, ms = 25000) => { const t = Date.now(); for (;;) { const v = await f(); if (v) return v; if (Date.now() - t > ms) throw new Error('не дождались: ' + what); await wait(200); } };
const procs = [];
async function open(nick, port) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'twe-'));
  const p = spawn(electron, [path.join(__dirname, '..'), '--no-sandbox', '--inspect=' + (port + 100), '--remote-debugging-port=' + port, '--use-fake-device-for-media-stream=fps=30'], { env: { TALKWIFI_WAN: 'off', ...process.env, TALKWIFI_DATA: dir }, stdio: ['ignore', 'pipe', 'pipe'] });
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
const dgram = require('dgram'); let rate = 0;                                        // бит/с в каждую сторону; 0 — без ограничения
function pipeTo(send) { let free = 0; return (m) => { const now = Date.now(); if (!rate) { send(m); return; } free = Math.max(free, now) + m.length * 8000 / rate; if (free - now > 300) { free -= m.length * 8000 / rate; return; } setTimeout(() => send(m), free - now); }; }
const proxies = new Map();
function proxy(ip, port) {                                                           // узел перед ip:port; каждому отправителю — свой обратный сокет
  const k = ip + ':' + port; if (!proxies.has(k)) proxies.set(k, new Promise((r) => { const s = dgram.createSocket('udp4'), back = new Map(); s.on('message', (m, from) => { const f = from.address + ':' + from.port; let b = back.get(f); if (!b) { const u = dgram.createSocket('udp4'); const down = pipeTo((x) => s.send(x, from.port, from.address)); u.on('message', down); b = pipeTo((x) => u.send(x, port, ip)); back.set(f, b); } b(m); }); s.bind(0, ip, () => r(s.address().port)); })); return proxies.get(k);
}
(async () => {
  const A = await open('Аня', 9361), B = await open('Борис', 9362), all = [A, B];
  await until('связаны', async () => { for (const x of all) if (await x.js('!!S.verify')) await x.js("cmd('verify', { accept: true, remember: true })"); return (await A.js('S.peers.some((p) => p.connected)')) && (await B.js('S.peers.some((p) => p.connected)')); });
  process.env.CAM = process.env.CAM || '720'; for (const x of all) await x.js(`(() => { const g = navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices); navigator.mediaDevices.getUserMedia = (c) => { if (c.video && c.video.width && c.video.width.ideal) c.video = { ...c.video, width: { ideal: ${Math.round(process.env.CAM * 16 / 9)} }, height: { ideal: ${process.env.CAM} } }; return g(c); }; })()`);
  for (const x of all) {
    await x.js(`(() => { window.__need = []; window.__map = {}; const add = RTCPeerConnection.prototype.addIceCandidate; RTCPeerConnection.prototype.addIceCandidate = async function (c) { const f = String(c.candidate).split(' '); if (!/^udp$/i.test(f[2]) || !/^\\d+\\.\\d+\\.\\d+\\.\\d+$/.test(f[4])) return; const k = f[4] + ':' + f[5]; window.__need.push(k); while (!window.__map[k]) await new Promise((r) => setTimeout(r, 30)); f[5] = String(window.__map[k]); return add.call(this, { candidate: f.join(' '), sdpMid: c.sdpMid, sdpMLineIndex: c.sdpMLineIndex }); }; })()`);
    setInterval(async () => { try { for (const k of await x.js('window.__need.splice(0)')) { const [ip, port] = k.split(':'), to = await proxy(ip, Number(port)); await x.js(`window.__map['${k}'] = ${to}`); } } catch (e) { /* окно закрылось */ } }, 60);
  }
  const st = (x) => x.js(`(async () => { const p = [...call.peers.values()][0]; const r = await p.pc.getStats(); let o = {}, i = {}, m = {}; r.forEach((s) => { if (s.kind === 'video') { if (s.type === 'outbound-rtp') o = s; if (s.type === 'inbound-rtp') i = s; if (s.type === 'media-source') m = s; } }); return { cam: m.width + 'x' + m.height + '@' + Math.round(m.framesPerSecond), out: o.frameHeight, fps: Math.round(o.framesPerSecond), see: i.frameHeight, seeFps: Math.round(i.framesPerSecond), why: o.qualityLimitationReason, kbps: Math.round((o.targetBitrate || 0) / 1000), codec: o.encoderImplementation, enc: Math.round(1000 * o.totalEncodeTime / o.framesEncoded), qp: Math.round((o.qpSum || 0) / (o.framesEncoded || 1)), deg: p.pc.getSenders().find((x) => x.track && x.track.kind === 'video').getParameters().degradationPreference, lvl: p.q && p.q.lvl, scale: p.pc.getSenders().find((s) => s.track && s.track.kind === 'video').getParameters().encodings[0].scaleResolutionDownBy }; })()`);
  await A.js("(() => { const p = S.peers.find((q) => q.connected); ring(p.addr, p.id, p.name, 'v'); })()"); await until('вызов', () => B.js('!!incoming')); await B.js('acceptCall()'); await until('видео', () => A.js("!!document.querySelector('#callLayer .tile video')"));
  const watch = async (what, sec) => { const l = []; for (let i = 0; i < sec; i += 3) { await wait(3000); l.push(await st(A)); } console.log(what); for (const x of l.filter((_, i) => i % 3 === 2)) console.log('  ', JSON.stringify(x)); return l; };
  const full = await watch('свободная сеть', 45); rate = Number(process.env.RATE || 400e3); const bad = await watch('связь сузилась до ' + rate / 1e6 + ' Мбит/с', 60); rate = 0; const back = await watch('связь восстановилась', 90);
  const avg = (l) => Math.round(l.slice(-6).reduce((a, x) => a + x.seeFps, 0) / 6 * 10) / 10; console.log('кадров у собеседника:', avg(full), '→', avg(bad), '→', avg(back), '| высота картинки:', full.at(-1).see, '→', bad.at(-1).see, '→', back.at(-1).see);
  if (full.at(-1).see < Number(process.env.CAM) * 0.95 && !process.env.WEAK) throw new Error('на хорошей связи не лучшая картинка: ' + full.at(-1).see); if (avg(bad) < 20 || bad.at(-1).see >= full.at(-1).see) throw new Error('при плохой связи рывки'); if (back.at(-1).see < full.at(-1).see) throw new Error('качество не вернулось');
  // тёмная комната: камера даёт 12 кадров — размер прежний
  await A.js("call.cam.applyConstraints({ frameRate: 12 })"); const dim = await watch('камера даёт 12 кадров', 45); if (Math.min(...dim.map((x) => x.see)) < full.at(-1).see) throw new Error('в темноте картинка ухудшилась');
  // цвет: ползунок меняет картинку собеседника, настройка запоминается, разговор не дёргается
  const look = () => A.js("getComputedStyle(document.querySelector('#callLayer .tile video')).filter"); const f0 = await look(); await A.js("{ const r = document.getElementById('c-sat'); r.value = 200; r.dispatchEvent(new Event('input')); }"); const f1 = await look(); console.log('цвет:', f0, '→', f1); if (!/saturate\(1\.25\)/.test(f0) || !/saturate\(2\)/.test(f1)) throw new Error('насыщенность не меняется'); await A.js('renderCall()'); if (await A.js("document.getElementById('c-sat').value + document.getElementById('n-sat').textContent + JSON.parse(localStorage.getItem('color')).sat") !== '200200%200') throw new Error('настройка не запомнилась'); if (await A.js("getComputedStyle(document.getElementById('localVideo') || document.body).filter") !== 'none') throw new Error('своя камера не меняется');
  await A.shot('30-quality'); console.log('КАЧЕСТВО В ОКНАХ: ПРОВЕРЕНО'); process.exit(0);
})().catch((e) => { console.error('ОШИБКА:', e.message); process.exit(1); });
