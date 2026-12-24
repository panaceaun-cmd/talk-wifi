'use strict';
// Вызов по номеру (без интернета и через интернет) и общая сеть: А — Б — В рядом, интернет только у В; Г далеко, виден лишь через интернет.
const assert = require('assert'); const os = require('os'); const fs = require('fs'); const path = require('path');
const { Controller } = require('../src/controller'); const { Broker } = require('./broker'); const phone = require('../src/phone');
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const until = async (n, f, ms = 12000) => { const t = Date.now(); while (!f()) { if (Date.now() - t > ms) throw new Error('не дождались: ' + n); await wait(15); } return Date.now() - t; };
(async () => {
  assert.strictEqual(phone.norm('612 34-56 78', '+34600000001'), '+34612345678'); assert.strictEqual(phone.norm('8 912 345 67 89', '+79000000000'), '+79123456789'); assert.strictEqual(phone.norm('0044 20 7946 0958'), '+442079460958'); assert.strictEqual(phone.norm('112', '+34600000001'), ''); assert.strictEqual(phone.norm('612345678'), '');
  assert.strictEqual(phone.box('+34612345678').topic, 'tw1/n/' + require('crypto').pbkdf2Sync('+34612345678', 'tw-num|v1', 60000, 20, 'sha256').toString('hex')); console.log('OK номера приводятся к одному виду, код страны из своего номера');
  const br = await new Broker().listen(), NET = [`tcp:127.0.0.1:${br.port}`], OFF = ['tcp:127.0.0.1:1'];
  const mk = (nick, myId, wan, ph) => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'tw-')), x = { nick, myId, dir, notes: [], sig: [], voice: [], pick: null };
    x.c = new Controller({ dir, safeStorage: null, downloads: path.join(dir, 'dl'), netOpts: { udp: false, myId, tickMs: 150, hbMs: 300, wan, askMs: 700, pipeMs: 400 }, host: { push() {}, copy() {}, notify: (t, b) => x.notes.push([t, b]), signal: (m) => (m.voice ? x.voice : x.sig).push(m), pickFile: async () => x.pick } });
    x.c.cmd('start', { nick }); if (ph) assert(x.c.cmd('setPhone', { text: ph })); return x;
  };
  const id = (x) => 'L:' + x.myId, see = (a, b) => { a.c.net.lan.peers.set(id(b), { addr: '127.0.0.1', port: b.c.net.lan.tcpPort, uid: b.myId, seen: Date.now() + 1e9 }); a.c.net.lan.emit('found', id(b), b.nick, b.myId); };
  const link = async (a, b) => { await until('порты', () => a.c.net.lan.tcpPort && b.c.net.lan.tcpPort); if (a.myId > b.myId) [a, b] = [b, a]; see(a, b); await until('рядом', () => { for (const x of [a, b]) if (x.c.verifyQ.length) x.c.cmd('verify', { accept: true, remember: true }); return a.c.net.connected.has(id(b)) && b.c.net.connected.has(id(a)); }); };
  const texts = (x, y) => (x.c.d.chats[y.c.me] || []).map((m) => m.x), last = (x, y) => (x.c.snapshot().chats[y.c.me] || []).at(-1) || {};
  const A = mk('Аня', 'aaaa0001', OFF, '+34 600 000 001'), B = mk('Борис', 'bbbb0002', OFF), V = mk('Вера', 'cccc0003', OFF, '+34600000003');
  await link(A, B); await link(B, V);
  // ---- без интернета: Аня набирает номер Веры, Вера видна только через Бориса ----
  assert.strictEqual(B.c.cmd('dial', { text: '600000003', mode: 'a' }).err, 'cc'); assert.strictEqual(A.c.cmd('dial', { text: '12', mode: 'a' }).err, 'bad'); assert.strictEqual(A.c.cmd('dial', { text: '600000001', mode: 'a' }).err, 'self');
  assert.strictEqual(A.c.cmd('dial', { text: '600 00 00 03', mode: 'a' }).wait, '+34600000003'); await until('Вера видит, кто ищет', () => V.c.snapshot().request); let r = V.c.snapshot().request; assert(r.n === 'Аня' && r.by && r.ph === '+34600000001'); assert(!B.c.snapshot().request, 'посторонний ничего не видит');
  V.c.cmd('request', { accept: true }); await until('Ане предложено позвонить', () => A.c.snapshot().request); r = A.c.snapshot().request; assert(r.found && r.n === 'Вера' && r.fp.length > 5); A.c.cmd('request', { accept: true });
  await until('звонок сам', () => A.sig.some((s) => s.dial === V.c.me && s.mode === 'a')); assert.strictEqual(A.c.reach(V.c.me), 2); assert.strictEqual(A.c.snapshot().look.length, 0); console.log('OK без интернета: найдена по номеру через соседа, согласие с двух сторон, звонок начинается сам');
  assert.strictEqual(A.c.cmd('dial', { text: '+34600000003', mode: 'a' }).addr, V.c.me); assert.strictEqual(V.c.cmd('dial', { text: '600000001', mode: 'a' }).addr, A.c.me); assert(A.c.snapshot().contacts.find((c) => c.addr === V.c.me).phone === '+34600000003'); console.log('OK номер записан у обоих, следующий вызов по номеру — сразу');
  // ---- у Веры появился интернет: Аня ищет далёкого Глеба ----
  const G = mk('Глеб', 'dddd0004', NET, '+34600000004'); await until('Глеб в интернете', () => G.c.wan.up);
  A.c.cmd('dial', { text: '600000004', mode: 'v' }); await wait(500); assert(!G.c.snapshot().request, 'пока моста нет');
  const nodes = V.c.wan.nodes[0]; nodes.stop(); const W = V.c; W.cmd('inet', { on: false }); W.netOpts ? (W.netOpts.wan = NET) : (W.o.netOpts.wan = NET); W.cmd('inet', { on: true }); await until('у Веры интернет', () => W.wan && W.wan.direct);
  await until('мост дошёл до Ани', () => A.c.wan.viaNear && B.c.wan.viaNear && !W.wan.viaNear); await until('Глеб видит Аню', () => G.c.snapshot().request); assert.strictEqual(G.c.snapshot().request.n, 'Аня'); G.c.cmd('request', { accept: true });
  await until('Аня видит Глеба', () => (A.c.snapshot().request || {}).found); A.c.cmd('request', { accept: true }); await until('на связи', () => A.c.reach(G.c.me) === 98 && G.c.reach(A.c.me) >= 98); await until('звонок', () => A.sig.some((s) => s.dial === G.c.me && s.mode === 'v')); console.log('OK мост: у Ани и Бориса интернета нет, но через Веру Аня нашла Глеба по номеру; ступеней', A.c.wan.near.h + 1);
  A.c.cmd('chat', { addr: G.c.me, text: 'через мост' }); await until('чат', () => texts(G, A).includes('через мост')); await until('✓', () => last(A, G).s === 'ok'); G.c.cmd('chat', { addr: A.c.me, text: 'ответ' }); await until('ответ', () => texts(A, G).includes('ответ'));
  G.c.cmd('sendAddr', { addr: A.c.me, obj: { t: 'ring', m: 'a', w: 1 } }); await until('вызов', () => A.sig.some((s) => s.obj && s.obj.t === 'ring' && s.addr === G.c.me));
  for (let i = 0; i < 20; i++) { A.c.cmd('voice', { addrs: [G.c.me], data: Buffer.alloc(330, i) }); G.c.cmd('voice', { addrs: [A.c.me], data: Buffer.alloc(330, i) }); await wait(20); } await wait(500); assert(!G.voice.length && !A.voice.length, 'голос через сервер'); console.log('OK мост: сообщения с ✓ и сигналы в обе стороны, голос через сервер не идёт');
  A.c.cmd('chat', { addr: G.c.me, text: '📍 https://www.google.com/maps/search/?api=1&query=39.889,-0.085 ±10' }); await until('место', () => texts(G, A).some((x) => x.startsWith('📍'))); console.log('OK мост: место дошло');
  A.pick = path.join(A.dir, 'ф.bin'); fs.writeFileSync(A.pick, require('crypto').randomBytes(300000)); await A.c.cmd('pickFile', { key: G.c.me }); await until('предложение файла', () => G.c.snapshot().offer); const b0 = Buffer.concat(br.log).length; G.c.cmd('offer', { accept: true }); await wait(3000); assert(!fs.existsSync(path.join(G.dir, 'dl', 'ф.bin')) && Buffer.concat(br.log).length - b0 < 60000, 'файл не должен идти через сервер'); assert.strictEqual(G.c.snapshot().progress[0].st, 'wait'); A.c.cmd('fileCancel', { key: A.c.snapshot().progress[0].key }); console.log('OK мост: файл ждёт прямой связи');
  for (const s of ['Аня', 'через мост', '34600000004']) assert(!Buffer.concat(br.log).includes(s), 'видно на узле: ' + s);
  // ---- мост пропал и вернулся ----
  br.cut(true); await until('пропажа замечена', () => !A.c.wan.up && A.c.reach(G.c.me) === -1); A.c.cmd('chat', { addr: G.c.me, text: 'пока нет сети' }); await wait(300); br.cut(false); await until('вернулся', () => A.c.reach(G.c.me) === 98, 15000); await until('дошло', () => texts(G, A).includes('пока нет сети')); console.log('OK мост: после обрыва всё восстановилось само');
  W.cmd('relay', { on: false }); await until('Вера выключила помощь', () => !A.c.wan.viaNear); W.cmd('relay', { on: true }); await until('включила', () => A.c.reach(G.c.me) === 98); console.log('OK мост выключается настройкой «ретрансляция»');
  assert(A.c.cmd('setPhone', { text: '+34600000009' })); await until('новый номер у Глеба', () => G.c.d.contacts[A.c.me].ph === '+34600000009'); await until('и у Веры', () => W.d.contacts[A.c.me].ph === '+34600000009'); console.log('OK смена номера доходит до контактов');
  for (const x of [A, B, V, G]) x.c.shutdown(); br.close && br.close(); console.log('НОМЕРА И ОБЩАЯ СЕТЬ: ВСЕ ПРОВЕРКИ ПРОЙДЕНЫ'); process.exit(0);
})().catch((e) => { console.error('ОШИБКА:', e); process.exit(1); });
