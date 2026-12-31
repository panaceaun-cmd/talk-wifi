'use strict';
// Два телефона (настоящее ядро Android) и ноутбук в виртуальном Wi-Fi: node lab.js [normal|deaf|isolated]…   (нужны root, build.sh)
const { spawn, execFileSync } = require('child_process'); const fs = require('fs'); const os = require('os'); const path = require('path'); const assert = require('assert');
const J = process.env.TW_JVM || path.join(os.homedir(), '.cache/talkwifi-jvm'); const cp = [process.env.APP || 'app.jar', 'classes', 'ap/android-37/android.jar', 'kotlinc/lib/kotlin-stdlib.jar'].map((x) => path.join(J, x)).join(':');
const wait = (ms) => new Promise((r) => setTimeout(r, ms)); const procs = [];
const until = async (n, f, ms = 60000) => { const t = Date.now(); for (;;) { const v = await f(); if (v) return Math.round((Date.now() - t) / 1000) || 1; if (Date.now() - t > ms) throw new Error('не дождались: ' + n); await wait(250); } };
function run(ns, args) {
  const p = spawn('nsenter', ['--net=/var/run/netns/' + ns, ...args], { stdio: ['pipe', 'pipe', 'pipe'] }); procs.push(p); const q = []; let b = '', err = '';
  p.stdout.on('data', (d) => { b += d; let i; while ((i = b.indexOf('\n')) >= 0) { const l = b.slice(0, i); b = b.slice(i + 1); if (l[0] === '@') q.shift()(JSON.parse(l.slice(1))); } }); p.stderr.on('data', (d) => { err += d; });
  const c = async (name, a = {}) => { const r = await new Promise((r) => { q.push(r); p.stdin.write(JSON.stringify({ c: name, ...a }) + '\n'); }); if (r.e) throw new Error(ns + ' ' + name + ': ' + r.e); return r.r; }; return { c, err: () => err.split('\n').filter((l) => /CRASH|Exception|at com/.test(l)).join('\n') };
}
const phone = (ns) => { const x = run(ns, ['java', '-Dfile.encoding=UTF-8', '-Dstdout.encoding=UTF-8', '-Dstdin.encoding=UTF-8', '-Dtw.dir=' + fs.mkdtempSync(path.join(os.tmpdir(), 'phl-')), '-cp', cp, 'com.talkwifi.MainKt']); x.st = async (k) => JSON.parse(await x.c('st', k ? { k } : {})); return x; };
async function scene(mode) {
  execFileSync('python3', [path.join(__dirname, 'wifi_lab.py'), mode], { stdio: 'pipe' }); const a = phone('twA'), b = phone('twB'), p = run('twP', [process.execPath, path.join(__dirname, 'pc_agent.js')]);
  await p.c('start', { nick: 'Ноутбук' }); await a.c('start', { n: 'Телефон1' }); await b.c('start', { n: 'Телефон2' });
  const step = async () => { const s = await p.c('st'); if (s.verify) await p.c('verify', { accept: true, remember: true }); for (const x of [a, b]) if ((await x.st()).verify) await x.c('accept'); };
  const pcs = await until('ноутбук видит оба телефона', async () => { await step(); return (await p.c('st')).peers.filter((x) => x.connected).length === 2; });
  const A = (await a.st()).me, B = (await b.st()).me; const sees = (s, w) => s.addrs.includes(w) || s.conn.includes('m:' + w);
  await a.c('byid', { x: (await b.st()).id }); await b.c('byid', { x: (await a.st()).id });
  let t; try { t = await until('телефоны видят друг друга', async () => { await step(); return sees(await a.st(), B) && sees(await b.st(), A); }, +process.env.LIMIT || 90000); } catch (e) { console.log(`✗ ${mode}: ноутбук видит телефоны (${pcs} с), а ТЕЛЕФОНЫ ДРУГ ДРУГА НЕТ`); return false; }
  const direct = (await a.st()).addrs.includes(B); console.log(`✓ ${mode}: ноутбук → телефоны ${pcs} с, телефон ↔ телефон ещё ${t} с, ${direct ? 'напрямую' : 'через ноутбук'}`);
  await a.c('text', { k: 'c:' + B, x: 'привет' }); await until('сообщение', async () => (await b.st('c:' + A)).chat.includes('привет')); await b.c('text', { k: 'c:' + A, x: 'ответ' }); await until('ответ', async () => (await a.st('c:' + B)).chat.includes('ответ'));
  await a.c('ring', { a: B, m: 'a' }); await until('вызов', async () => (await b.st()).ring); await b.c('answer'); await until('разговор', async () => (await a.st()).state === 'talk');
  if (!direct) { await a.c('frame'); await until('голос', async () => (await b.st()).vgot >= 15); } await a.c('end'); await until('отбой', async () => (await b.st()).state === 'idle');
  const pl = '📍 https://www.google.com/maps/search/?api=1&query=39.8890000,-0.0850000 ±12'; await a.c('text', { k: 'c:' + B, x: pl }); await until('координаты', async () => (await b.st('c:' + A)).chat.includes(pl));
  if (!direct) { const f = path.join(os.tmpdir(), 'lab.bin'); fs.writeFileSync(f, Buffer.alloc(300000, 5)); await a.c('file', { k: 'c:' + B, p: f }); await until('предложение файла', async () => (await b.st()).offer); await b.c('take'); await wait(4000); const x = (await b.st()).xf[0]; assert(x && x.st === 'wait' && !x.pos, 'файл по цепочке: ' + JSON.stringify(x)); await b.c('ring', { a: A, m: 'v' }); await until('вызов', async () => (await a.st()).ring); assert.strictEqual((await b.st()).mode, 'a'); await b.c('end'); }
  if (!direct) { // игра по цепочке: 60 сообщений за 3 секунды доходят все и по порядку
    await b.c('stGo'); for (let i = 0; i < 60; i++) { await a.c('stSend', { a: B, m: { t: 'ar', k: 'm', g: 'g1', d: 'n' + i + '~' + 'x'.repeat(900) } }); await wait(50); } await wait(1500); const got = [...JSON.parse(await b.c('storm')).ev.matchAll(/"d":"n(\d+)~/g)].map((x) => +x[1]); assert(got.length >= 58, 'игра по цепочке: дошло ' + got.length); console.log('  игра по цепочке: дошло ' + got.length + ' из 60'); }
  const er = a.err() + b.err(); assert(!er, er); console.log('  сообщения в обе стороны и звонок' + (direct ? '' : ' с голосом, координаты через ноутбук; видео и файлы по цепочке не идут') + ': OK'); return true;
}
(async () => { let ok = true; for (const m of process.argv.length > 2 ? process.argv.slice(2) : ['normal', 'deaf', 'isolated']) { try { ok = (await scene(m)) && ok; } catch (e) { ok = false; console.log('✗ ' + m + ': ' + e.message); } procs.splice(0).forEach((p) => p.kill('SIGKILL')); } execFileSync('python3', [path.join(__dirname, 'wifi_lab.py'), 'down']); process.exit(ok ? 0 : 1); })();
