'use strict';
// Управление устройством: предлагает только хозяин, пароль, попытки, срок, отзыв, команды только напрямую и только при открытом показе.
const assert = require('assert'); const os = require('os'); const fs = require('fs'); const path = require('path');
const { Controller } = require('../src/controller'); const { toHelper } = require('../src/remote'); const { Broker } = require('./broker');
const wait = (ms) => new Promise((r) => setTimeout(r, ms)); const until = async (n, f, ms = 15000) => { const t = Date.now(); while (!f()) { if (Date.now() - t > ms) throw new Error('не дождались: ' + n); await wait(15); } };
(async () => {
  assert.deepStrictEqual(toHelper([['m', 0.5, 9], ['d', 0], ['d', 7], ['k', 65, 1], ['k', 65.5, 1], ['k', 3, 1], ['w', 99999], ['t', 'я\n'], ['a', 'taskmgr'], ['a', 'format'], ['a', 'reset'], ['s', 1, 2, 3, 4], 'bye', null, ['m', NaN, '1\tx']], false),
    [['m', '0.50000', '1.00000'], ['d', 0], ['k', 65, 1], ['w', 1200], ['t', Buffer.from('я\n').toString('base64')], ['a', 'taskmgr'], ['m', '0.00000', '0.00000']]); assert.deepStrictEqual(toHelper([['a', 'reset']], true), [['a', 'reset']]); assert.deepStrictEqual(toHelper('x'), []);
  const br = await new Broker().listen(), mk = (nick, id) => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'rc-')), x = { dir, sig: [], sent: [], on: 0, said: [], removed: [] }, onPipe = require('./fakepipe')(x);
    const remote = { can: true, start: async (s) => { x.on++; x.secret = s; return { ok: true, adm: !!s, screens: 2 }; }, send: (e) => x.sent.push(e.join(' ')), stop: () => { x.on--; }, install: async () => (x.uac ? 'sekret' : ''), remove: (s) => x.removed.push(s) };
    x.c = new Controller({ dir, safeStorage: null, downloads: path.join(dir, 'dl'), netOpts: { udp: false, myId: id, wan: ['tcp:127.0.0.1:' + br.port], tickMs: 200, askMs: 500 }, host: { push: () => {}, notify: (...m) => x.said.push(m.join(' ')), signal: (m) => (m.pipe ? onPipe(m) : x.sig.push(m)), remote } }); x.c.start(nick); return x; };
  const A = mk('Папа', 'aaaa0001'), B = mk('Сын', 'bbbb0002'), C = mk('Чужой', 'cccc0003'); await until('узел', () => [A, B, C].every((x) => x.c.wan.up));
  for (const x of [A, B, C]) for (const y of [A, B, C]) if (x !== y) x.c.cmd('addContactById', { text: y.c.myId() }); const a = A.c.me, b = B.c.me, c = C.c.me;
  await until('связь', () => [A, B, C].every((x) => [a, b, c].every((y) => y === x.c.me || x.c.reach(y) >= 0)));
  const rc = (x) => x.c.snapshot().rc, off = (o = {}) => B.c.cmd('rcOffer', { addr: a, pass: 'слон 77', hours: 24, ...o }), low = (x, to, o) => x.c._sendTo(to, { t: 'rc', ...o });

  // без предложения не пускает никто и ничто
  assert.strictEqual(A.c.cmd('rcGo', { addr: b }), false); low(A, b, { k: 'g' }); low(A, b, { k: 'p', id: '', p: '' }); low(A, b, { k: 'e', e: [['d', 0]] }); low(A, b, { k: 'a', id: 'x', till: Date.now() + 9e9 }); low(A, b, { k: 's', on: 1 }); A.c._sendTo(b, { t: 'ring', m: 'a', rc: 1 }); await wait(500);
  assert(!B.sent.length && !B.on && !B.sig.some((m) => m.rc || m.grant) && !rc(B).ctl && !Object.keys(rc(B).access).length && !rc(B).grants.length); assert.strictEqual(await B.c.cmd('rcSession', { addr: a, on: true }), false); console.log('OK без предложения хозяина доступа нет');
  assert.deepStrictEqual([await off({ pass: '12' }), await off({ hours: 9999 }), await off({ addr: 'нет' })].map((x) => x.err), ['bad', 'bad', 'bad']);

  // пять неверных паролей — предложение сгорело
  assert((await off()).ok); await until('предложение', () => rc(A).in); assert.strictEqual(rc(A).in.h, 24); assert(!JSON.stringify(rc(B)).includes('слон'));
  for (let i = 0; i < 5; i++) { A.c.cmd('rcEnter', { pass: 'мимо' + i }); await until('отказ', () => !rc(A).in || (!rc(A).in.wait && rc(A).in.left === 4 - i)); } assert(!rc(A).in && !rc(B).out && !rc(B).grants.length); low(A, b, { k: 'p', id: 'x', p: 'слон 77' }); await wait(200); assert(!rc(B).grants.length); console.log('OK подбор: после 5 ошибок предложение сгорает');
  // чужой с верным паролем не войдёт
  await off(); await until('предложение', () => rc(A).in); const id = B.c.rc.offer.id; low(C, b, { k: 'p', id, p: 'слон 77' }); await wait(300); assert(!rc(B).grants.length && rc(B).out);
  // пароль через чат: подставился сам
  assert(B.c.cmd('rcSendPass')); await until('доступ', () => rc(A).access[b] && rc(B).grants.length === 1); const g = rc(B).grants[0]; assert(g.addr === a && Math.abs(g.till - Date.now() - 86400000) < 5000 && !g.adm); assert(B.sig.some((m) => m.rc === 'go' && m.addr === a)); assert(!('rk' in A.c.d.chats[b].at(-1))); console.log('OK пароль из чата вводится сам, доступ на 24 часа, чужому нет');
  low(A, b, { k: 'p', id, p: 'слон 77' }); await wait(200); assert.strictEqual(rc(B).grants[0].till, g.till);                 // повтор не продлевает

  // команды: только при показе экрана и только от него
  A.c.cmd('rcInput', { e: [['d', 0]] }); low(A, b, { k: 'e', e: [['d', 0]] }); await wait(200); assert(!B.sent.length); assert(await B.c.cmd('rcSession', { addr: a, on: true })); await until('управление', () => rc(A).ctl); assert(rc(A).ctl.n === 2 && rc(A).ctl.d === 'pc');
  await until('прямой канал', () => A.c.cmd('rcInput', { e: [['m', 0.25, 0.5], ['d', 0], ['u', 0]] })); await until('дошло', () => B.sent.length >= 3); assert.deepStrictEqual(B.sent.slice(0, 3), ['m 0.25000 0.50000', 'd 0', 'u 0']); assert(A.pipesUsed > 0 || A.pipeBytes >= 0); const n = B.sent.length; low(C, b, { k: 'e', e: [['d', 0]] }); await wait(200); assert.strictEqual(B.sent.length, n);
  A.c.cmd('rcMon'); await until('монитор', () => B.sig.some((m) => m.rc === 'mon')); assert.strictEqual((await off({ addr: c })).err, 'ses'); assert.strictEqual((await off()).err, 'ses'); console.log('OK команды идут напрямую; во время управления новый доступ не открыть');
  A.direct = B.direct = false; A.pipeCut(); B.pipeCut(); await wait(300); assert.strictEqual(A.c.cmd('rcInput', { e: [['d', 0]] }), false); A.direct = B.direct = true; console.log('OK нет прямого канала — через сервер команды не идут');

  // хозяин отключил — сам собой не возвращается; звонок с меткой в этот срок обычный
  B.c.cmd('rcStop'); await until('отключён', () => !rc(A).ctl); assert(B.on === 0 && rc(B).grants.length === 1 && !B.c.rc.auto(a)); B.sig.length = 0; A.c.cmd('rcGo', { addr: b }); A.c._sendTo(b, { t: 'ring', m: 'a', rc: 1 }); await until('звонок', () => B.sig.some((m) => m.obj)); assert(!B.sig.some((m) => m.grant || m.rc === 'go')); await until('причина', () => A.sig.some((m) => m.rc === 'why' && m.e === 'own'));
  B.c.d.grants[a].hold = 0; B.sig.length = 0; A.c._sendTo(b, { t: 'ring', m: 'a', rc: 1 }); await until('звонок', () => B.sig.some((m) => m.grant)); A.c.cmd('rcGo', { addr: b }); await until('сам', () => B.sig.some((m) => m.rc === 'go')); console.log('OK в течение срока подключается сам, кроме 10 минут после «Отключить»');
  // перезапуск программы хозяина
  B.c.store.flush(); const { Store } = require('../src/store'); assert(new Store(B.dir, null).data.grants[a].till === g.till); console.log('OK доступ переживает перезапуск');
  // управляющий закончил сам, потом срок вышел
  await B.c.cmd('rcSession', { addr: a, on: true }); await until('снова', () => rc(A).ctl); A.c.cmd('rcLeave'); await until('закончил', () => B.on === 0 && !rc(B).ses); assert(B.c.rc.auto(a));
  await B.c.cmd('rcSession', { addr: a, on: true }); await until('снова', () => rc(A).ctl); B.c.d.grants[a].till = Date.now() - 1; low(A, b, { k: 'e', e: [['d', 0]] }); await until('срок', () => B.on === 0); B.c.rc.tick(); await until('нет доступа', () => !rc(A).access[b] && !rc(A).ctl && !rc(B).grants.length); console.log('OK срок вышел — управление прекратилось у обоих');

  // администратор: отказ в окне Windows, согласие, отзыв убирает помощника
  assert.strictEqual((await off({ adm: true })).err, 'adm'); B.uac = true; assert((await off({ adm: true, hours: 1 })).ok); await until('предложение', () => rc(A).in); A.c.cmd('rcEnter', { pass: 'слон 77' }); await until('доступ', () => rc(A).access[b]?.adm); await B.c.cmd('rcSession', { addr: a, on: true }); await until('админ', () => rc(A).ctl?.adm); assert.strictEqual(B.secret, 'sekret');
  B.c.cmd('rcRevoke', { addr: a }); await until('отозван', () => !rc(A).access[b] && !rc(A).ctl); assert(B.on === 0 && B.removed.includes('sekret') && !B.c.d.rcAdm); console.log('OK права администратора: только с согласия, отзыв их убирает');
  await off(); await until('предложение', () => rc(A).in); A.c.cmd('rcDecline'); await until('отказался', () => !rc(B).out); await off(); await until('предложение', () => rc(A).in); B.c.cmd('rcCancel'); await until('отменено', () => !rc(A).in);
  await off(); await until('предложение', () => rc(A).in); A.c.cmd('rcEnter', { pass: 'слон 77' }); await until('доступ', () => rc(A).access[b]); B.c.cmd('deleteContact', { addr: a }); B.c.rc.tick(); assert(!rc(B).grants.length); console.log('OK отмена, отказ, удаление контакта закрывает доступ');
  for (const x of [A, B, C]) x.c.shutdown(); br.close && br.close(); console.log('RC OK'); process.exit(0);
})().catch((e) => { console.error(e); process.exit(1); });
