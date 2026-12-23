'use strict';
// Два приложения «Windows» обмениваются сообщениями по локальной петле: подключение с кодом, контакты, чат, удаление у обоих.
const assert = require('assert');
const os = require('os'); const fs = require('fs'); const path = require('path');
const { Controller } = require('../src/controller');

const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const until = async (f, ms = 5000) => { const t = Date.now(); while (!f()) { if (Date.now() - t > ms) throw new Error('timeout: ' + f); await wait(20); } };
const mk = (nick, myId) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'tw-'));
  const log = { notes: [], signals: [] };
  const c = new Controller({ dir, safeStorage: null, host: { push() {}, signal: (m) => log.signals.push(m), notify: (t, b) => log.notes.push([t, b]), copy() {} }, netOpts: { wan: false, udp: false, myId } });
  return { c, log };
};

(async () => {
  const A = mk('Alice', 'aaaa0001'), B = mk('Bob', 'bbbb0002');
  A.c.cmd('start', { nick: 'Alice' }); B.c.cmd('start', { nick: 'Bob' });
  await until(() => A.c.net.lan.tcpPort && B.c.net.lan.tcpPort);
  A.c.net.lan.peers.set('L:bbbb0002', { addr: '127.0.0.1', port: B.c.net.lan.tcpPort, uid: 'bbbb0002', seen: Date.now() });
  A.c.net.lan.emit('found', 'L:bbbb0002', 'Bob', 'bbbb0002');
  await until(() => A.c.verifyQ.length === 1 && B.c.verifyQ.length === 1);
  assert.strictEqual(A.c.snapshot().verify.digits, B.c.snapshot().verify.digits);
  A.c.cmd('verify', { accept: true, remember: true }); B.c.cmd('verify', { accept: true, remember: true });
  await until(() => A.c.snapshot().peers.some((p) => p.connected) && B.c.snapshot().peers.some((p) => p.connected));
  const aSees = A.c.snapshot().peers.find((p) => p.connected), bSees = B.c.snapshot().peers.find((p) => p.connected);
  console.log('OK подключение с кодом', A.c.net.lan.tcpPort ? '' : '');

  // контакты: Алиса добавляет Боба «с экрана рядом», Боб — по ID-строке (как делает Android)
  assert(A.c.cmd('addContactNearby', { id: aSees.id }));
  assert(B.c.cmd('addContactById', { text: A.c.myId() }));
  assert.strictEqual(Object.keys(A.c.d.contacts).length, 1); assert.strictEqual(Object.keys(B.c.d.contacts).length, 1);
  assert(!B.c.cmd('addContactById', { text: 'tw1:мусор' }), 'неверный ID отклоняется');

  // чат
  assert(A.c.cmd('chat', { addr: aSees.addr, text: 'Привет, Боб' }));
  await until(() => (B.c.d.chats[bSees.addr] || []).length === 1);
  assert.strictEqual(B.c.d.chats[bSees.addr][0].x, 'Привет, Боб'); assert.strictEqual(B.log.notes.at(-1)[0], 'Alice');
  B.c.cmd('chat', { addr: bSees.addr, text: 'Привет, Алиса' }); await until(() => (A.c.d.chats[aSees.addr] || []).length === 2);
  console.log('OK контакты и чат в обе стороны');

  // сигналы звонка доходят до окна; посторонние команды не пропускаются
  A.c.cmd('send', { id: aSees.id, obj: { t: 'ring', m: 'a' } }); await until(() => B.log.signals.some((s) => s.obj.t === 'ring' && s.name === 'Alice'));
  A.c.cmd('send', { id: aSees.id, obj: { t: 'chat', x: 'обход' } }); await wait(200);
  assert.strictEqual(B.c.d.chats[bSees.addr].length, 2, 'через команду send нельзя отправлять обычные сообщения');
  console.log('OK сигналы звонка, фильтр команд');

  // удаление у обоих
  A.c.cmd('wipe', { addr: aSees.addr, both: true });
  await until(() => !B.c.d.chats[bSees.addr]); assert(!A.c.d.chats[aSees.addr]);
  console.log('OK «удалить у обоих»');
  A.c.shutdown(); B.c.shutdown(); console.log('ВСЕ ПРОВЕРКИ КОНТРОЛЛЕРА ПРОЙДЕНЫ'); process.exit(0);
})().catch((e) => { console.error('ОШИБКА:', e.message); process.exit(1); });
