'use strict';
// QR-код на настоящем коде Android и Windows: отсканировал один — контакт у обоих.   node android/jvmtest/qr.js
const fs = require('fs'); const os = require('os'); const path = require('path'); const assert = require('assert'); const { phone, wait, until } = require('./bridge'); const { Controller } = require('../../windows/src/controller');
const pc = (nick) => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'pq-')), c = new Controller({ dir, safeStorage: null, netOpts: { wan: false }, downloads: dir + '/dl', host: { push() {}, copy() {}, notify() {}, signal() {} } }); c.cmd('start', { nick }); return c; };
const has = (c, a) => !!(c.d.contacts[a] && !c.d.contacts[a].implicit);
(async () => {
  // 1. как у пользователя: код на ноутбуке, сканирует телефон; окно кода сверки ещё висит
  let w = pc('Ноутбук'), a = phone('Телефон'); await a.c('start', { n: 'Телефон' }); await until('код у обоих', async () => w.verifyQ.length && (await a.st()).verify, 40000); let A = (await a.st()).me;
  w.cmd('qrShow', { fresh: true }); assert.strictEqual(await a.c('byid', { x: w.qrText() }), 'true'); await until('контакт на ноутбуке', () => has(w, A)); await until('соединились', async () => (await a.st()).addrs.includes(w.me) && w.net.connected.size);
  assert(!w.verifyQ.length && !(await a.st()).verify && !w.snapshot().request); assert.strictEqual(w.snapshot().added.n, 'Телефон'); console.log('OK телефон отсканировал ноутбук: контакт у обоих, код не понадобился');
  await a.c('text', { k: 'c:' + w.me, x: 'привет' }); await until('сообщение', () => (w.d.chats[A] || []).some((m) => m.x === 'привет')); console.log('OK переписка сразу работает');
  // 2. код на телефоне, сканирует другой телефон
  const b = phone('Второй'); await b.c('start', { n: 'Второй' }); const B = (await b.st()).me; await until('код у двух телефонов', async () => (await a.st()).verify && (await b.st()).verify, 40000);
  const q = await a.c('qr'); assert.strictEqual(await b.c('byid', { x: q }), 'true'); await until('соединились', async () => (await a.st()).addrs.includes(B) && (await b.st()).addrs.includes(A), 30000);
  assert.strictEqual((await b.c('byid', { x: 'tw1:мусор' })), 'false'); console.log('OK телефон отсканировал телефон: контакт у обоих');
  // 3. код на телефоне, компьютер уже соединён с ним по коду
  const v = pc('Второй ПК'); await until('связь по коду', async () => { if (v.verifyQ.length) v.cmd('verify', { accept: true }); const s = await a.st(); if (s.verify) await a.c('accept'); return [...v.net.linkAddr.values()].includes(A) && (await a.st()).addrs.includes(v.me); }, 40000);
  assert(v.cmd('addContactById', { text: await a.c('qr') })); await until('ответ телефона', () => !v.qTok.size); assert(v.snapshot().added); console.log('OK уже соединены: телефон добавил и ответил');
  for (const x of [a, b]) if (x.err()) throw new Error('исключения в коде Android:\n' + x.err()); console.log('QR ANDROID И WINDOWS: ВСЁ ПРОВЕРЕНО'); process.exit(0);
})().catch((e) => { console.error('ОШИБКА:', e.stack); process.exit(1); });
