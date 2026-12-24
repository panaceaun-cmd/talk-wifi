'use strict';
// Вся страница прокручивается до конца списка, вместе с шапкой.   xvfb-run -a node test/e2e_page.js
const { spawn } = require('child_process'); const fs = require('fs'); const os = require('os'); const path = require('path'); const crypto = require('crypto'); const electron = require('electron'); const { Broker } = require('./broker'); 
const wait = (ms) => new Promise((r) => setTimeout(r, ms)); 
const until = async (what, f, ms = 30000) => { const t = Date.now(); for (;;) { const v = await f(); if (v) return Date.now() - t; if (Date.now() - t > ms) throw new Error('не дождались: ' + what); await wait(100); } };
const procs = [];
async function open(nick, port, env) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'twe-')); const p = spawn(electron, [path.join(__dirname, '..'), '--no-sandbox', '--inspect=' + (port + 100), '--remote-debugging-port=' + port, '--use-fake-device-for-media-stream'], { env: { ...process.env, HOME: dir, XDG_DOWNLOAD_DIR: dir, TALKWIFI_DATA: dir, ...env }, stdio: 'ignore' }); procs.push(p);
  const conn = async (url) => { const ws = new WebSocket(url); await new Promise((r) => { ws.onopen = r; }); let n = 0; const w = new Map(), errors = []; ws.onmessage = (e) => { const m = JSON.parse(e.data); if (m.id) w.get(m.id)(m); else if (m.method === 'Runtime.exceptionThrown') errors.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text); };
    const send = (method, params = {}) => new Promise((r) => { w.set(++n, r); ws.send(JSON.stringify({ id: n, method, params })); }); await send('Runtime.enable'); return { errors, send, js: async (x) => { const m = await send('Runtime.evaluate', { expression: x, awaitPromise: true, returnByValue: true, includeCommandLineAPI: true }); if (m.result.exceptionDetails) throw new Error(nick + ': ' + x.slice(0, 90) + ' → ' + (m.result.exceptionDetails.exception?.description || '')); return m.result.result.value; } }; };
  let page; await until('окно ' + nick, async () => { try { page = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((x) => x.type === 'page'); } catch (e) { /* ещё нет */ } return page; });
  const w = await conn(page.webSocketDebuggerUrl), m = await conn((await (await fetch(`http://127.0.0.1:${port + 100}/json`)).json())[0].webSocketDebuggerUrl); await until('экран', () => w.js('typeof S !== "undefined" && !!S')); await w.js(`cmd('start', { nick: ${JSON.stringify(nick)} })`);
  const pick = (f) => m.js(`require('electron').dialog.showOpenDialog = async () => ({ canceled: false, filePaths: [${JSON.stringify(f)}] }), 1`);
  const shot = async (name) => { if (process.env.SHOTS) fs.writeFileSync(path.join(process.env.SHOTS, name + '.png'), Buffer.from((await w.send('Page.captureScreenshot', { format: 'png' })).result.data, 'base64')); };
  return { send: w.send, nick, js: w.js, errors: w.errors, main: m.js, dir, pick, shot, down: () => m.js("require('electron').app.getPath('downloads')") };
}
(async () => {
  const A = await open('Аня', 9391, { TALKWIFI_WAN: 'tcp:127.0.0.1:1' });
  await until('вход', () => A.js('S.started'));
  await A.js('{ const r = render; render = function () { if (window.__S) S = window.__S; r(); }; }');      // настоящие обновления не должны затирать проверочный список
  const fill = (n) => A.js(`(() => { const c = Array.from({ length: ${n} }, (_, i) => ({ addr: 'f' + String(i).padStart(31, '0'), name: 'Контакт ' + (i + 1), id: null, online: i % 3 === 0, reach: i % 3 === 0 ? 0 : -1, later: true, phone: '' })); window.__S = { ...S, contacts: c, chats: Object.fromEntries(c.map((x, i) => [x.addr, [{ m: true, x: 'Сообщение ' + (i + 1), t: 1000 + i, s: 'ok' }]])), counts: {}, calls: c.map((x, i) => ({ key: x.addr, name: x.name, dir: 'in', mode: 'a', t: 2000 + i, dur: 5 })) }; render(); })()`);
  const pos = () => A.js('document.scrollingElement.scrollTop');
  for (const [w, hh] of [[1000, 780], [420, 560]]) {
    await A.send('Emulation.setDeviceMetricsOverride', { width: w, height: hh, deviceScaleFactor: 1, mobile: false });
    for (const tab of [0, 1, 2, 3]) {
      await fill(15); await A.js(`ui.tab = ${tab}; ui.chat = null; render(); document.scrollingElement.scrollTop = 0`); await wait(200); const max = await A.js('document.scrollingElement.scrollHeight - innerHeight'); if (max < 50) throw new Error(`вкладка ${tab}: прокручивать нечего`); if (tab === 0) await A.shot('page-' + w + '-top');
      await A.send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: 200, y: 60 }); await A.send('Input.dispatchMouseEvent', { type: 'mouseWheel', x: 200, y: 60, deltaX: 0, deltaY: 200 }); await wait(500); const p1 = await pos(); if (p1 < 40) throw new Error('колесо над баннером не прокручивает: ' + p1);
      await fill(15); await A.js('render()'); if (Math.abs(await pos() - p1) > 2) throw new Error('после обновления страница прыгнула: ' + p1 + ' → ' + await pos());
      await A.js('document.scrollingElement.scrollTop = 1e6'); await wait(200); const ok = await A.js("(() => { const s = document.getElementById('scroll'), r = s.lastElementChild.getBoundingClientRect(); return r.bottom <= innerHeight + 1 && r.bottom > 0; })()"); if (!ok) throw new Error(`вкладка ${tab}: конец списка не виден`); if (tab === 0) await A.shot('page-' + w + '-end');
      if (await A.js('document.documentElement.scrollWidth > innerWidth + 1')) throw new Error('страница шире окна ' + w);
    }
    await A.js("ui.tab = 1; render()"); if (await pos() !== 0) throw new Error('новая вкладка открывается сверху');
    await A.js("openChat(S.contacts[0].addr)"); await wait(200); const d = await A.js("(() => { const r = document.getElementById('draft').getBoundingClientRect(), m = document.getElementById('msgs').getBoundingClientRect(); return [r.bottom <= innerHeight, m.height, document.scrollingElement.scrollHeight <= innerHeight + 1]; })()"); console.log('  переписка', w + '×' + hh, JSON.stringify(d)); if (!d[0] || d[1] < 80 || !d[2]) throw new Error('в переписке не видно поле ввода'); await A.shot('page-' + w + '-chat');
    console.log('OK окно', w + '×' + hh + ': все вкладки до конца, без прыжков');
  }
  if (A.errors.length) throw new Error(A.errors.join('\n')); console.log('СТРАНИЦА ЦЕЛИКОМ: ВСЁ ПРОВЕРЕНО'); procs.forEach((p) => p.kill('SIGKILL')); process.exit(0);
})().catch((e) => { console.error('ОШИБКА:', e.message); procs.forEach((p) => p.kill('SIGKILL')); process.exit(1); });
