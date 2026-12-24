'use strict';
// Три устройства по локальной петле: А — Б — В (А и В друг друга не видят). Группы, «на потом», ретрансляция, голос, файлы, восстановление связи.
const assert = require('assert'); const os = require('os'); const fs = require('fs'); const path = require('path'); const crypto = require('crypto');
const { Controller } = require('../src/controller'); const { safe } = require('../src/files'); const { Adpcm } = require('../renderer/voice');
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const until = async (f, ms = 8000) => { const t = Date.now(); while (!f()) { if (Date.now() - t > ms) throw new Error('timeout: ' + f); await wait(15); } };
const mk = (nick, myId, dir) => {
  dir = dir || fs.mkdtempSync(path.join(os.tmpdir(), 'tw-')); const x = { nick, myId, dir, notes: [], sig: [], voice: [], pick: null };
  x.c = new Controller({ dir, safeStorage: null, downloads: path.join(dir, 'dl'), netOpts: { wan: false, udp: false, myId, tickMs: 150, hbMs: 300 },
    host: { push() {}, copy() {}, notify: (t, b) => x.notes.push([t, b]), signal: (m) => (m.voice ? x.voice : x.sig).push(m), pickFile: async () => x.pick } });
  x.c.cmd('start', { nick }); return x;
};
const id = (x) => 'L:' + x.myId;
const see = (a, b) => { a.c.net.lan.peers.set(id(b), { addr: '127.0.0.1', port: b.c.net.lan.tcpPort, uid: b.myId, seen: Date.now() + 1e9 }); a.c.net.lan.emit('found', id(b), b.nick, b.myId); };
const link = async (a, b) => {
  await until(() => a.c.net.lan.tcpPort && b.c.net.lan.tcpPort); if (a.myId > b.myId) [a, b] = [b, a]; see(a, b);
  await until(() => { for (const x of [a, b]) if (x.c.verifyQ.length) x.c.cmd('verify', { accept: true, remember: true }); return a.c.net.connected.has(id(b)) && b.c.net.connected.has(id(a)); });
};
const addr = (x) => x.c.me; const texts = (x, k) => (x.c.d.chats[k] || []).map((m) => m.x);

(async () => {
  // ---- отказ не приводит к бесконечным повторным вопросам ----
  const R1 = mk('Р1', 'aaaa1111'), R2 = mk('Р2', 'bbbb1111'); await until(() => R1.c.net.lan.tcpPort && R2.c.net.lan.tcpPort);
  see(R1, R2); await until(() => R1.c.verifyQ.length && R2.c.verifyQ.length); R2.c.cmd('verify', { accept: false });
  await until(() => !R1.c.verifyQ.length); see(R1, R2); await wait(300); assert.strictEqual(R2.c.verifyQ.length + R1.c.verifyQ.length, 0, 'после отказа код больше не спрашивается');
  R1.c.shutdown(); R2.c.shutdown(); console.log('OK отказ: окно с кодом не появляется снова');

  // ---- переустановка: чужой ключ под знакомым ником → одна кнопка → снова сверка кода ----
  const Q = mk('Кто', 'bbbb2222'); let W = mk('Тел', 'aaaa2222'); await link(Q, W); W.c.shutdown(); await until(() => !Q.c.net.connected.size);
  W = mk('Тел', 'aaaa3333'); await until(() => W.c.net.lan.tcpPort); see(W, Q); await until(() => { if (W.c.verifyQ.length) W.c.cmd('verify', { accept: true, remember: true }); return Q.c.alertNick === 'Тел'; });
  Q.c.cmd('retrust'); await until(() => !Q.c.net.connected.size && !W.c.net.sess.size); await link(W, Q); Q.c.shutdown(); W.c.shutdown(); console.log('OK переустановленное устройство принимается одной кнопкой со сверкой кода');

  let A = mk('Аня', 'aaaa0001'); const B = mk('Борис', 'bbbb0002'); let V = mk('Вера', 'cccc0003');
  await link(A, B); await link(B, V);
  assert(A.c.cmd('addContactById', { text: V.c.myId() }) && V.c.cmd('addContactById', { text: A.c.myId() }));
  // ---- ретрансляция: А и В общаются через Б ----
  await until(() => A.c.reach(addr(V)) > 0 && V.c.reach(addr(A)) > 0); assert.strictEqual(A.c.reach(addr(V)), 2);
  A.c.cmd('chat', { addr: addr(V), text: 'через Бориса' }); await until(() => texts(V, addr(A)).includes('через Бориса'));
  assert(!JSON.stringify(B.c.d.chats).includes('через Бориса')); assert(B.c.mesh.relayedBytes > 0);
  console.log('OK сообщение через цепочку, переходов:', A.c.reach(addr(V)));
  // голос через цепочку
  A.c.cmd('send', { id: 'm:' + addr(V), obj: { t: 'ring', m: 'a' } }); await until(() => V.sig.some((s) => s.obj.t === 'ring' && s.id === 'm:' + addr(A)));
  const pcm = Int16Array.from({ length: 640 }, (_, i) => Math.round(9000 * Math.sin(i / 8))), enc = new Adpcm(); enc.encode(pcm);
  for (let i = 0; i < 25; i++) A.c.cmd('voice', { addrs: [addr(V)], data: enc.encode(pcm) });
  await until(() => V.voice.length === 25); const back = Adpcm.decode(new Uint8Array(V.voice[24].data)); let err = 0; for (let i = 0; i < 640; i++) err += Math.abs(back[i] - pcm[i]);
  assert(err / 640 < 900, 'голос искажён: ' + err / 640); console.log('OK голос через цепочку, средняя ошибка', Math.round(err / 640), 'из 9000');
  A.c.cmd('chat', { addr: addr(V), text: '📍 https://www.google.com/maps/search/?api=1&query=39.8890000,-0.0850000 ±12' }); await until(() => texts(V, addr(A)).some((x) => x.startsWith('📍'))); assert.strictEqual(A.c._way(addr(V)), null, 'файлы по цепочке не идут'); assert.strictEqual(A.c._way(addr(B)), 'lan'); console.log('OK координаты через цепочку; файл ждёт прямой связи');
  // ---- группа ----
  A.c.cmd('addContactNearby', { id: id(B) }); const gid = A.c.cmd('createGroup', { name: 'Семья', sel: [addr(B), addr(V)] });
  await until(() => B.c.d.groups[gid] && V.c.d.groups[gid]);
  V.c.cmd('chat', { addr: 'g:' + gid, text: 'всем привет' }); await until(() => texts(A, 'g:' + gid).some((x) => x.endsWith('всем привет')) && texts(B, 'g:' + gid).some((x) => x.endsWith('всем привет')));
  B.c.cmd('sendAddr', { addr: addr(A), obj: { t: 'ring', m: 'a', g: gid, r: false } }); await until(() => A.sig.some((s) => s.gid === gid && s.gname === 'Семья'));
  assert.strictEqual(B.c.snapshot().contacts.length, 0, 'участники группы не попадают в контакты сами'); console.log('OK группа, групповое сообщение, групповой вызов');
  // ---- файлы ----
  const src = path.join(A.dir, 'отчёт 2026.bin'), data = crypto.randomBytes(3 * 1024 * 1024 + 77); fs.writeFileSync(src, data); A.pick = src;
  assert(await A.c.cmd('pickFile', { key: addr(B) })); await until(() => B.c.offers.length); B.c.cmd('offer', { accept: true });
  await until(() => texts(B, addr(A)).some((x) => x.startsWith('✅')), 20000); assert(fs.readFileSync(path.join(B.dir, 'dl', 'отчёт 2026.bin')).equals(data)); assert(A.c.net.connected.has(id(B)));
  await A.c.cmd('pickFile', { key: addr(B) }); await until(() => B.c.offers.length); B.c.cmd('offer', { accept: false }); await until(() => texts(A, addr(B)).some((x) => x.startsWith('✗')));
  assert.strictEqual(safe('..\\..\\con.txt'), '_con.txt'); assert.strictEqual(safe('../a<b>:c.exe.'), 'abc.exe'); console.log('OK файл 3 МБ передан без искажений, отказ, безопасные имена');
  // ---- «на потом»: В выключена, А пишет, В возвращается ----
  const vdir = V.dir; V.c.shutdown(); await until(() => !B.c.net.connected.has(id(V)));                     // А ещё не знает, что В ушла
  assert(A.c.cmd('chat', { addr: addr(V), text: 'прочитай потом' })); const last = () => A.c.snapshot().chats[addr(V)].at(-1); assert.strictEqual(last().s, 'wait');
  await wait(300); assert(B.c.mesh.carried.size >= 1, 'сосед носит запечатанное сообщение');
  A.c.shutdown(); await until(() => !B.c.net.connected.has(id(A)));                       // отправитель тоже ушёл — доставляет сосед
  V = mk('Вера', 'dddd0004', vdir); await link(B, V); await until(() => texts(V, addr(A)).includes('прочитай потом'));
  A = mk('Аня', 'aaaa0005', A.dir); await link(A, B); await until(() => last().s === 'ok'); await wait(400);
  assert.strictEqual(texts(V, addr(A)).filter((x) => x === 'прочитай потом').length, 1, 'без повторов'); console.log('OK сообщение «на потом» через соседа, подтверждение ✓, без повторов');
  // ---- удаление у обоих издалека, история сохраняется после перезапуска ----
  A.c.cmd('wipe', { addr: addr(V), both: true }); await until(() => !V.c.d.chats[addr(A)] && !A.c.d.wipes.length); assert(texts(A, 'g:' + gid).length); console.log('OK «удалить у обоих» через цепочку');
  // ---- знакомство через цепочку переживает потерю половины пакетов ----
  for (let k = 0; k < 12; k++) {
    let n = 0; const snd = B.c.net.sendBin.bind(B.c.net); B.c.net.sendBin = (i, b) => { if (b[0] === 3 && n < 8) { n++; if (Math.random() < 0.6) return; } snd(i, b); };
    for (const [x, y] of [[A, V], [V, A]]) if (k % 3 !== (x === A ? 1 : 2)) x.c.mesh.sess.delete(addr(y)); A.c.mesh.pump(addr(V)); V.c.mesh.pump(addr(A));
    const okA = () => { const s = A.c.mesh.sess.get(addr(V)), v = V.c.mesh.sess.get(addr(A)); return s && v && s.authed && v.authed && s.s.peerKey === v.s.publicKey(); }; await until(okA, 6000); B.c.net.sendBin = snd;
  }
  console.log('OK связь через цепочку восстанавливается при потере пакетов (12 раз)');
  // ---- «зависшее» соединение (пропал Wi-Fi): обнаруживается и восстанавливается ----
  const ca = A.c.net.lan.conns.get(id(B)); await wait(700); ca.sock.pause(); ca.sock.write = () => true; const t0 = Date.now();
  await until(() => !A.c.net.connected.has(id(B)) && !B.c.net.connected.has(id(A)), 5000); see(A, B); await until(() => A.c.net.connected.has(id(B)) && B.c.net.connected.has(id(A)));
  console.log('OK зависшее соединение замечено за', Date.now() - t0, 'мс и восстановлено'); 
  [A, B, V].forEach((x) => x.c.shutdown()); console.log('ВСЕ НОВЫЕ ФУНКЦИИ ПРОВЕРЕНЫ'); process.exit(0);
})().catch((e) => { console.error('ОШИБКА:', e.stack); process.exit(1); });
