'use strict';
/* Уровни графики, плавающая чёткость, нагрев и «Проверка скорости». Запуск: xvfb-run -a npx electron --no-sandbox test/quality_web.js */
const { app, BrowserWindow, protocol, session } = require('electron'), fs = require('fs'), path = require('path'), os = require('os');
const DIR = path.join(__dirname, '../../android/app/src/main/assets/duel'), pre = path.join(os.tmpdir(), 'q-pre-' + process.pid + '.js');
for (const s of ['no-sandbox', 'enable-unsafe-swiftshader', 'ignore-gpu-blocklist', 'use-fake-device-for-media-stream', 'use-fake-ui-for-media-stream']) app.commandLine.appendSwitch(s); app.commandLine.appendSwitch('use-gl', 'angle'); app.commandLine.appendSwitch('use-angle', 'swiftshader');
protocol.registerSchemesAsPrivileged([{ scheme: 'duel', privileges: { standard: true, secure: true, supportFetchAPI: true, corsEnabled: true } }]);
app.whenReady().then(async () => {
  protocol.handle('duel', (r) => { const n = new URL(r.url).pathname.slice(1); try { return new Response(fs.readFileSync(path.join(DIR, n)), { headers: { 'content-type': { js: 'text/javascript', html: 'text/html', json: 'application/json', wasm: 'application/wasm', webp: 'image/webp' }[n.split('.').pop()] || 'application/octet-stream' } }); } catch (e) { return new Response('', { status: 404 }); } });
  session.defaultSession.setPermissionRequestHandler((w, p, c) => c(true)); await session.defaultSession.clearStorageData();
  fs.writeFileSync(pre, "Object.defineProperty(navigator,'hardwareConcurrency',{get:()=>8});window.HOT=0;window.LAN={heat:()=>window.HOT,start(){},setName(){},connect(){},close(){},update(){},version:()=>'x',ready(){},send(){},exit(){},micOff:()=>true,mic(){},vibrate(){}};");
  const w = new BrowserWindow({ width: 760, height: 360, useContentSize: true, webPreferences: { preload: pre, contextIsolation: false, sandbox: false, backgroundThrottling: false } }); w.loadURL('duel://g/index.html?camp=1');
  const js = (c) => w.webContents.executeJavaScript(`(async()=>{try{${c}}catch(e){return 'ОШИБКА '+e.stack}})()`), wait = (ms) => new Promise((r) => setTimeout(r, ms)); let bad = 0;
  const ok = (c, t, d) => { console.log((c ? 'OK ' : 'ПЛОХО ') + t + (c ? '' : ' ' + JSON.stringify(d))); if (!c) bad++; }, till = async (c, ms) => { const e = Date.now() + ms; let r; do { r = await js('return ' + c); if (r === true) return true; await wait(300); } while (Date.now() < e); return r; };
  await till('!!window.ARSENAL && !!ARSENAL.camp && !!window.guns3dStart', 20000); await wait(3000);
  let r = await js('return [ARSENAL.gfx,ARSENAL.level(),ARSENAL.lite]'); ok(r[0] === 'auto' && r[1] === 2 && !r[2], '«Авто»: сильный телефон начинает с «Красивой»', r);
  await js("window.LOG=[];setInterval(()=>LOG.push([ARSENAL.level(),window.guns3dView?guns3dView.scale||1:0]),200);await ARSENAL.camp.begin(1,true);setInterval(()=>{meHp=100},50)");
  r = await till('ARSENAL.lite', 90000); const log = await js('return LOG'); ok(r === true, 'телефон не успевает: в конце — «Быстрая»', log.slice(-3)); const sc = log.map((x) => x[1]).filter((x) => x);
  ok(Math.min(...sc) < 0.61, 'сначала снижалась чёткость, до 0,6', sc.slice(-5)); ok(log.some((x) => x[0] === 1), 'потом — уровень «Средняя»', log.slice(-9));
  r = await js("await new Promise(r=>setTimeout(r,1500));return [playing||inRound,!ARSENAL.bad||0,ARSENAL.lite,localStorage.gfxAuto||Object.keys(localStorage).join()]"); ok(r[2] === true, 'бой продолжается, выбор запомнен', r);
  await js("toMenu();ARSENAL.setGfx('1');await new Promise(r=>setTimeout(r,2500))"); r = await js('return [ARSENAL.level(),ARSENAL.lite,ARSENAL.lower()]'); ok(r[0] === 1 && !r[1] && !r[2], 'уровень, выбранный руками, сам не меняется', r);
  await js("ARSENAL.setGfx('3');await new Promise(r=>setTimeout(r,4000))"); r = await js('return [ARSENAL.level(),window.guns3d,!!guns3dView.shadowOn]'); ok(r[0] === 3 && r[2], '«Максимум»: настоящие тени', r);
  await js('HOT=3;await new Promise(r=>setTimeout(r,5600))'); r = await js('return [ARSENAL.heat,ARSENAL.level()]'); ok(r[0] === 3 && r[1] === 2, 'горячий телефон: уровень ниже', r); await js('HOT=0;await new Promise(r=>setTimeout(r,5600))');
  await js("ARSENAL.setGfx('0');await ARSENAL.camp.bench()"); r = await js("const t=ARSENAL.camp.report,b=document.getElementById('benchBox');return [t.rows.length,t.rows.every(x=>+x[1]>0&&+x[3]>=0),!!b,t.head,playing]"); ok(r[0] === 3 && r[1] && r[2] && !r[4], '«Проверка скорости»: три сцены, цифры и окно', r);
  r = await js("document.getElementById('benchClose').click();return !document.getElementById('benchBox')"); ok(r === true, 'окно закрывается', r);
  try { fs.unlinkSync(pre); } catch (e) {} console.log(bad ? 'ГРАФИКА: ОШИБОК ' + bad : 'ГРАФИКА: ВСЁ ПРОВЕРЕНО'); app.exit(bad ? 1 : 0);
});
