'use strict';
// Закачка обновления (Fetch.kt) на плохой связи: обрывы, зависания, устаревшая ссылка, убитая программа, неизменившиеся части — из установленного приложения.
// node fetch.js <прежний.apk> <новый.apk>
const fs = require('fs'); const os = require('os'); const path = require('path'); const http = require('http'); const crypto = require('crypto'); const assert = require('assert'); const { phone, wait } = require('./bridge');
const [oldF, newF] = process.argv.slice(2), N = fs.readFileSync(newF), sha = crypto.createHash('sha256').update(N).digest('hex');
const net = { rate: 0, cut: 0, hang: 0, off: false, ranges: true, link: 1, sent: 0, reqs: 0, bad: false }; let left = 1;
const srv = http.createServer(async (q, r) => {
  r.setMaxListeners(0); if (net.off) { q.socket.destroy(); return; } net.reqs++;
  if (q.url === '/get') { r.writeHead(302, { location: '/store?k=' + net.link }); r.end(); return; }      // как GitHub: временная ссылка на хранилище
  if (q.url !== '/store?k=' + net.link) { r.writeHead(403); r.end(); return; }
  const m = /bytes=(\d+)-(\d+)/.exec(q.headers.range || ''), a = net.ranges && m ? +m[1] : 0, b = net.ranges && m ? Math.min(+m[2], N.length - 1) : N.length - 1;
  r.writeHead(net.ranges && m ? 206 : 200, { 'content-length': b - a + 1, ...(net.ranges && m ? { 'content-range': `bytes ${a}-${b}/${N.length}` } : {}) });
  for (let o = a; o <= b; o += 16384) {
    if (net.off || (b > a && net.cut && Math.random() < net.cut)) { r.destroy(); return; } if (b > a && net.hang && Math.random() < net.hang) return;
    const c = Buffer.from(N.subarray(o, Math.min(o + 16384, b + 1))); if (net.bad && o > 1e6) c[0] ^= 1; net.sent += c.length; if (!r.write(c)) await Promise.race([new Promise((k) => r.once('drain', k)), new Promise((k) => r.once('close', k))]); if (r.destroyed) return; if (net.rate) await wait(16384 / net.rate * 1000);
  } r.end();
});
(async () => {
  await new Promise((k) => srv.listen(0, '127.0.0.1', k)); const url = `http://127.0.0.1:${srv.address().port}/get`, dir = () => fs.mkdtempSync(path.join(os.tmpdir(), 'ft-'));
  const run = (d, o = {}) => { const p = phone('Т'), x = { p, w: 0, pct: 0 }; let b = ''; x.done = new Promise((k) => p.p.stdout.on('data', (s) => { b += s; for (const l of b.split('\n').slice(0, -1)) { const m = /^P (-?\d+) (\w+)/.exec(l); if (m) { x.pct = +m[1]; if (m[2] === 'true') x.w++; } if (l.startsWith('F ')) k(l); } b = b.slice(b.lastIndexOf('\n') + 1); })); p.c('fetch', { d, u: url, h: sha, i: oldF, ...o }); return x; };
  const good = (d) => assert(fs.readFileSync(path.join(d, 'TalkWifi.apk')).equals(N), 'файл искажён'), reset = (o) => Object.assign(net, { rate: 0, cut: 0, hang: 0, off: false, ranges: true, sent: 0, reqs: 0, bad: false }, o), MB = (n) => (n / 1048576).toFixed(1);
  reset(); let d = dir(), x = run(d), r = await x.done; assert(r.startsWith('F ok'), r); good(d); const save = net.sent; console.log(`OK обновление ${MB(N.length)} МБ: из сети ${MB(net.sent)} МБ, остальное взято из установленного приложения`); x.p.p.kill();
  reset(); d = dir(); x = run(d, { i: '' }); r = await x.done; assert(r.startsWith('F ok'), r); good(d); assert(net.sent < N.length * 1.02); console.log('OK без прежнего приложения: скачан целиком'); x.p.p.kill();
  reset({ cut: 0.02, hang: 0.002 }); d = dir(); x = run(d, { i: '' }); setTimeout(() => { net.link++; }, 1500); r = await x.done; assert(r.startsWith('F ok'), r); good(d); console.log(`OK постоянные обрывы и зависания, ссылка устарела посередине: ${net.reqs} соединений, лишнего скачано ${Math.round((net.sent / N.length - 1) * 100)}%`); x.p.p.kill();
  reset({ rate: 1.5e6 }); d = dir(); x = run(d, { i: '' }); while (x.pct < 30) await wait(50); net.off = true; await wait(8000); assert(x.w > 0, 'должно быть видно «ждём связь»'); const p1 = x.pct; net.off = false; net.rate = 0; net.sent = 0; r = await x.done; assert(r.startsWith('F ok'), r); good(d); assert(net.sent < N.length * (1.05 - p1 / 100) + 2e6); console.log(`OK сети не было 8 с: продолжено с ${p1}%`); x.p.p.kill();
  reset({ rate: 1.5e6 }); d = dir(); x = run(d, { i: '' }); while (x.pct < 40) await wait(50); x.p.p.kill('SIGKILL'); const p2 = x.pct; await wait(500); reset(); x = run(d, { i: '' }); r = await x.done; assert(r.startsWith('F ok'), r); good(d); assert(net.sent < N.length * (1 - p2 / 100) + 3e6, 'скачано заново ' + net.sent); console.log(`OK программа убита на ${p2}%: после запуска докачано только ${MB(net.sent)} МБ`); x.p.p.kill();
  reset(); x = run(d, { i: '' }); r = await x.done; assert(r.startsWith('F ok') && net.sent < 100, 'готовый файл качается снова'); console.log('OK готовый файл повторно не качается'); x.p.p.kill();
  reset({ ranges: false }); d = dir(); x = run(d, { i: '' }); r = await x.done; assert(r.startsWith('F ok'), r); good(d); console.log('OK сервер без докачки: файл получен'); x.p.p.kill();
  reset({ bad: true }); d = dir(); x = run(d, { i: '' }); r = await x.done; assert(r === 'F err sha256', r); assert(!fs.existsSync(path.join(d, 'TalkWifi.apk'))); console.log('OK подменённый файл отвергнут'); x.p.p.kill();
  console.log('ЗАКАЧКА ОБНОВЛЕНИЯ: ВСЁ ПРОВЕРЕНО'); process.exit(0);
})().catch((e) => { console.error('ОШИБКА:', e.stack.split('\n').slice(0, 4).join('\n')); process.exit(1); });
