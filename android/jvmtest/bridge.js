'use strict';
// Настоящий код Android (Kotlin, на Java) <-> ядро Windows и Android <-> Android по настоящей сети: UDP-маячки + TCP.
const { spawn } = require('child_process'); const fs = require('fs'); const os = require('os'); const path = require('path'); const crypto = require('crypto'); const assert = require('assert');
const W = path.join(__dirname, '../../windows/'), J = process.env.TW_JVM || path.join(os.homedir(), '.cache/talkwifi-jvm'); const { Controller } = require(W + 'src/controller'); const { Adpcm } = require(W + 'renderer/voice');
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const until = async (n, f, ms = 20000) => { const t = Date.now(); let v; for (;;) { v = await f(); if (v) return v; if (Date.now() - t > ms) throw new Error('не дождались: ' + n); await wait(150); } };
const cp = ['app.jar', 'classes', 'ap/android-37/android.jar', 'kotlinc/lib/kotlin-stdlib.jar'].map((x) => path.join(J, x)).join(path.delimiter);
function phone(nick, opts = [], dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ph-'))) {
  const p = spawn('java', ['-Dfile.encoding=UTF-8', '-Dstdout.encoding=UTF-8', '-Dstdin.encoding=UTF-8', '-Dsun.stdout.encoding=UTF-8', '-Dtw.dir=' + dir, ...opts, '-cp', cp, 'com.talkwifi.MainKt'], { stdio: ['pipe', 'pipe', 'pipe'] });
  const q = []; let b = '', err = ''; p.stdout.on('data', (d) => { b += d; let i; while ((i = b.indexOf('\n')) >= 0) { const l = b.slice(0, i); b = b.slice(i + 1); if (l[0] === '@') q.shift()(JSON.parse(l.slice(1))); } }); p.stderr.on('data', (d) => { err += d; });
  const c = async (name, a = {}) => { const r = await new Promise((r) => { q.push(r); p.stdin.write(JSON.stringify({ c: name, ...a }) + '\n'); }); if (r.e) throw new Error(nick + ' ' + name + ': ' + r.e); return r.r; };
  return { nick, dir, p, c, st: async (k) => JSON.parse(await c('st', k ? { k } : {})), err: () => err.split('\n').filter((l) => /CRASH|Exception|at com/.test(l)).join('\n') };
}
function pc(nick) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'pc-')); const x = { sig: [], voice: [], dir };
  x.c = new Controller({ dir, safeStorage: null, netOpts: { wan: false }, downloads: dir + '/dl', host: { push() {}, copy() {}, notify() {}, signal: (m) => (m.voice ? x.voice : x.sig).push(m), pickFile: async () => x.pick } }); x.c.start(nick); return x;
}
module.exports = { phone, pc, wait, until, Adpcm };
if (require.main !== module) return;
(async () => {
  const w = pc('ПК'), a = phone('Телефон1'), b = phone('Телефон2'); await a.c('start', { n: 'Телефон1' }); await b.c('start', { n: 'Телефон2' });
  const codes = new Set();
  await until('все трое соединились', async () => {
    let n = 0; if (w.c.verifyQ.length) { codes.add(w.c.verifyQ[0].digits); w.c.cmd('verify', { accept: true, remember: true }); }
    for (const x of [a, b]) { const s = await x.st(); if (s.verify) { codes.add(s.verify); await x.c('accept'); } if (s.conn.filter((i) => i.startsWith('L:')).length === 2) n++; }
    return n === 2 && w.c.net.connected.size === 2; }, 40000);
  assert.strictEqual(codes.size, 3, 'коды на парах экранов совпали'); console.log('OK телефоны и ПК нашли друг друга по Wi-Fi маячкам, коды совпали', [...codes].join(' '));
  const sa = await a.st(), sb = await b.st(), A = sa.me, B = sb.me, P = w.c.me;
  assert(await a.c('byid', { x: w.c.myId() }) === 'true'); assert(w.c.cmd('addContactById', { text: sa.id })); await a.c('byid', { x: sb.id });
  await a.c('text', { k: 'c:' + P, x: 'с телефона: привет ёжик 👍' }); await until('сообщение на ПК', () => (w.c.d.chats[A] || []).some((m) => m.x === 'с телефона: привет ёжик 👍'));
  w.c.cmd('chat', { addr: A, text: 'с компьютера' }); await until('сообщение на телефоне', async () => (await a.st('c:' + P)).chat.includes('с компьютера')); console.log('OK чат Android ↔ Windows, русские буквы и эмодзи');
  const big = crypto.randomBytes(9 * 1024 * 1024 + 123); w.pick = path.join(w.dir, 'big.bin'); fs.writeFileSync(w.pick, big); await w.c.cmd('pickFile', { key: A }); await until('предложение файла', async () => (await a.st()).offer === 'big.bin');
  let t = Date.now(); await a.c('take'); await until('файл на телефоне', async () => (await a.st('c:' + P)).chat.some((x) => x.startsWith('✅')), 60000); assert(fs.readFileSync(a.dir + '/TalkWifi/big.bin').equals(big)); console.log('OK файл 9 МБ Windows → Android без искажений,', ((Date.now() - t) / 1000).toFixed(1), 'с');
  fs.writeFileSync(a.dir + '/ph.bin', big); t = Date.now(); await a.c('file', { k: 'c:' + P, p: a.dir + '/ph.bin' }); await until('предложение', () => w.c.offers.length); w.c.cmd('offer', { accept: true }); await until('файл на ПК', () => w.c.d.chats[A].some((m) => m.x.startsWith('✅ ph')), 60000); assert(fs.readFileSync(w.dir + '/dl/ph.bin').equals(big)); console.log('OK файл 9 МБ Android → Windows без искажений,', ((Date.now() - t) / 1000).toFixed(1), 'с');
  // звонок: вызов, ответ, сигналы
  await a.c('ring', { a: P, m: 'v' }); const r = await until('вызов на ПК', () => w.sig.find((s) => s.obj.t === 'ring')); assert.strictEqual(r.obj.m, 'v'); w.c.cmd('send', { id: r.id, obj: { t: 'yes' } }); await until('телефон в разговоре', async () => (await a.st()).state === 'talk'); w.c.cmd('send', { id: r.id, obj: { t: 'bye' } }); await until('завершён', async () => (await a.st()).state === 'idle');
  w.c.cmd('send', { id: r.id, obj: { t: 'ring', m: 'w' } }); await until('вызов на телефоне', async () => (await a.st()).ring); await a.c('answer'); await until('ответ', () => w.sig.some((s) => s.obj.t === 'yes')); await a.c('end'); await until('отбой', () => w.sig.some((s) => s.obj.t === 'bye')); assert.deepStrictEqual((await a.st()).log, ['in:w', 'out:v']); console.log('OK вызов и ответ в обе стороны, журнал звонков');
  // добавить человека в разговор телефон1 ↔ телефон2, камера
  await a.c('ring', { a: B, m: 'a' }); await until('вызов', async () => (await b.st()).ring); await b.c('answer'); await until('разговор', async () => (await a.st()).state === 'talk'); await a.c('cam'); assert((await a.st()).cam); await a.c('cam'); assert(!(await a.st()).cam);
  assert((await a.c('cands')).split(',').includes(P)); w.sig.length = 0; await a.c('addc', { a: P }); const inv = await until('приглашение на ПК', () => w.sig.find((s) => s.obj.t === 'ring' && s.tmp)); assert(inv.gname.includes('Телефон2') && inv.obj.r === false, inv.gname);
  await until('телефон2 перешёл в групповой', async () => (await b.st()).gcall === inv.gid && (await b.st()).state === 'talk'); assert.strictEqual((await a.st()).gcall, inv.gid); assert.strictEqual((await a.st()).inv, 1);
  w.c.cmd('send', { id: inv.id, obj: { t: 'no', g: inv.gid } }); await until('отказ виден', async () => (await a.st()).inv === 0 && (await a.st()).note.startsWith('ПК')); assert.strictEqual((await a.st()).state, 'talk'); await a.c('end'); await b.c('end'); await until('временная группа убрана', async () => (await a.st()).tmp + (await b.st()).tmp === 0);
  // наоборот: ПК добавляет телефон2 в разговор с телефоном1
  w.sig.length = 0; await a.c('ring', { a: P, m: 'a' }); const r1 = await until('вызов', () => w.sig.find((s) => s.obj.t === 'ring')); w.c.cmd('send', { id: r1.id, obj: { t: 'yes' } }); await until('разговор', async () => (await a.st()).state === 'talk');
  const cg = w.c.cmd('callGroup', { gid: '', sel: [A, B] }); w.c.cmd('sendAddr', { addr: A, obj: { t: 'up', g: cg.id, f: '', mem: cg.mem } }); w.c.cmd('sendAddr', { addr: B, obj: { t: 'ring', m: 'a', g: cg.id, r: false, mem: cg.mem } });
  await until('телефоны в одной комнате', async () => (await a.st()).gcall === cg.id && (await b.st()).gring === cg.id); await b.c('answer'); await until('телефон2 вошёл', async () => (await b.st()).gcall === cg.id); await until('ПК узнал о входе', () => w.sig.some((s) => s.obj.t === 'gj' && s.addr === B)); await a.c('end'); await b.c('end'); w.c.cmd('tmpEnd', { gid: cg.id }); await wait(500); console.log('OK добавление в разговор: Android → Windows и Windows → Android, отказ, камера');
  w.sig.length = 0;
  // группа + голос через сеть
  const g = await a.c('group', { n: 'Дача', s: [B, P] }); await until('группа', async () => w.c.d.groups[g] && (await b.st()).groups.includes(g)); w.c.cmd('chat', { addr: 'g:' + g, text: 'я с ПК' }); await until('групповое', async () => (await a.st('g:' + g)).chat.includes('ПК: я с ПК') && (await b.st('g:' + g)).chat.includes('ПК: я с ПК')); console.log('OK группа Android + Android + Windows');
  w.c.cmd('sendAddr', { addr: A, obj: { t: 'ring', m: 'a', g, r: true } }); await until('групповой вызов', async () => (await a.st()).gring === g); await a.c('answer'); w.c.cmd('sendAddr', { addr: A, obj: { t: 'gj', gid: g, ts: 5 } }); await until('участник', async () => (await a.st()).peersIn === 1);
  await a.c('frame'); await until('голос на ПК', () => w.voice.length >= 20); assert(Math.max(...Adpcm.decode(new Uint8Array(w.voice[15].data))) > 7000); const e = new Adpcm(), pcm = Int16Array.from({ length: 640 }, (_, i) => 9000 * Math.sin(i / 8)); e.encode(pcm); for (let i = 0; i < 20; i++) w.c.cmd('voice', { addrs: [A], data: e.encode(pcm) }); await until('голос на телефоне', async () => { const s = await a.st(); return s.vgot >= 20 && s.vpeak > 7000; }); await a.c('end'); console.log('OK голос (свой кодек) Android ↔ Windows');
  // «на потом»: ПК выключен, телефон пишет, ПК возвращается
  const dir = w.dir; w.c.shutdown(); await until('ПК ушёл', async () => (await a.st()).conn.filter((x) => x.startsWith('L:')).length === 1); await a.c('text', { k: 'c:' + P, x: 'прочитай позже' }); assert((await a.st('c:' + P)).chat.at(-1).endsWith('⏳'));
  w.c = new Controller({ dir, safeStorage: null, netOpts: { wan: false }, downloads: dir + '/dl', host: { push() {}, copy() {}, notify() {}, signal: (m) => w.sig.push(m) } }); w.c.start('ПК'); await until('доставлено позже', () => (w.c.d.chats[A] || []).some((m) => m.x === 'прочитай позже'), 40000); await until('✓', async () => (await a.st('c:' + P)).chat.at(-1).endsWith('✓'), 40000); assert(!w.c.verifyQ.length); console.log('OK сообщение «на потом» Android → Windows с ✓, повторное подключение без кода');
  // удаление у обоих
  await a.c('wipe', { k: 'c:' + P }); await until('стёрто', () => !w.c.d.chats[A]); console.log('OK «удалить у обоих»');
  for (const x of [a, b]) if (x.err()) throw new Error('исключения в коде Android:\n' + x.err()); console.log('НАСТОЯЩИЙ КОД ANDROID СОВМЕСТИМ С WINDOWS'); w.c.shutdown(); a.p.kill(); b.p.kill(); process.exit(0);
})().catch((e) => { console.error('ОШИБКА:', e.message); process.exit(1); });
