'use strict';
// QR-код: отсканировал один — контакт появляется у обоих, без кода сверки и вопросов.
const assert = require('assert'); const os = require('os'); const fs = require('fs'); const path = require('path');
const { Controller } = require('../src/controller'); const { Broker } = require('./broker');
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const until = async (n, f, ms = 12000) => { const t = Date.now(); while (!f()) { if (Date.now() - t > ms) throw new Error('не дождались: ' + n); await wait(15); } };
const all = [];
const mk = (nick, wan) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'qr-')), x = { nick, notes: [] };
  x.c = new Controller({ dir, safeStorage: null, netOpts: { udp: false, tickMs: 150, hbMs: 300, wan }, host: { push() {}, copy() {}, signal() {}, notify: (t, b) => x.notes.push(b) } }); x.c.cmd('start', { nick }); all.push(x); return x;
};
const uid = (x) => x.c.net.myId;
const see = async (a, b) => { await until('порты', () => a.c.net.lan.tcpPort && b.c.net.lan.tcpPort); if (uid(a) > uid(b)) [a, b] = [b, a]; const i = 'L:' + uid(b); a.c.net.lan.peers.set(i, { addr: '127.0.0.1', port: b.c.net.lan.tcpPort, uid: uid(b), seen: Date.now() + 1e9 }); a.c.net.lan.emit('found', i, b.nick, uid(b)); };
const has = (x, y) => { const c = x.c.d.contacts[y.c.me]; return !!(c && !c.implicit); };
const scan = (who, text) => assert(who.c.cmd('addContactById', { text }));
(async () => {
  const br = await new Broker().listen(), NET = [`tcp:127.0.0.1:${br.port}`], up = (x) => until(x.nick + ' в интернете', () => x.c.wan && x.c.wan.up);
  // 1. рядом, на экранах висит код сверки
  let A = mk('Ноутбук', false), B = mk('Телефон', false); await see(A, B); await until('код', () => A.c.verifyQ.length && B.c.verifyQ.length);
  A.c.cmd('qrShow', { fresh: true }); assert(A.c.snapshot().qr); scan(B, A.c.qrText()); await until('контакт у обоих', () => has(A, B) && has(B, A)); await until('соединились без кода', () => A.c.net.connected.size && B.c.net.connected.size);
  assert(!A.c.verifyQ.length && !B.c.verifyQ.length && !A.c.snapshot().request); await until('оба увидели «добавлен»', () => A.c.snapshot().added && B.c.snapshot().added); assert.strictEqual(A.c.snapshot().added.n, 'Телефон'); console.log('OK рядом: контакт у обоих, окно кода закрылось');
  // 1а. телефон уже нажал «Коды совпадают», ноутбук ещё нет
  A = mk('Ноутбук', false); B = mk('Телефон', false); await see(A, B); await until('код', () => A.c.verifyQ.length && B.c.verifyQ.length); B.c.cmd('verify', { accept: true }); await wait(200); assert(!B.c.net.connected.size);
  A.c.cmd('qrShow', { fresh: true }); scan(B, A.c.qrText()); await until('контакт у обоих', () => has(A, B) && has(B, A)); await until('соединились', () => A.c.net.connected.size && B.c.net.connected.size); await wait(300); assert(!A.c.verifyQ.length && !A.c.alertNick && !B.c.alertNick && A.c.net.connected.size); console.log('OK телефон подтвердил код раньше: контакт у обоих');
  // 2. уже соединены, но не в контактах
  A = mk('Ноутбук', false); B = mk('Телефон', false); await see(A, B); await until('код', () => A.c.verifyQ.length && B.c.verifyQ.length); for (const x of [A, B]) x.c.cmd('verify', { accept: true, remember: true }); await until('связь', () => A.c.net.pubs.size && B.c.net.pubs.size);
  A.c.cmd('qrShow', { fresh: true }); scan(B, A.c.qrText()); await until('контакт у обоих', () => has(A, B) && has(B, A), 4000); await until('ответ', () => !B.c.qTok.size); console.log('OK уже соединены: контакт у обоих');
  // 3. только через интернет; раньше этому человеку отказали
  A = mk('Ноутбук', NET); B = mk('Телефон', NET); await up(A); await up(B); A.c.d.noreq.push(B.c.me); A.c.cmd('qrShow', { fresh: true }); const old = A.c.qrText(); scan(B, old);
  await until('контакт у обоих', () => has(A, B) && has(B, A)); await until('ответ', () => !B.c.qTok.size); assert(!A.c.snapshot().request); assert(B.c.d.contacts[A.c.me].ek && A.c.d.contacts[B.c.me].ek); console.log('OK через интернет: контакт у обоих, без вопроса');
  // 4. метка не та или устарела; текстовый ID без метки — обычный запрос
  const C = mk('Чужой', NET), D = mk('Поздний', NET), E = mk('Старый', NET); for (const x of [C, D, E]) await up(x); A.c.cmd('qrShow', { fresh: true });
  scan(C, old); await until('запрос от чужого', () => A.c.snapshot().request); assert(!has(A, C)); A.c.cmd('request', { accept: false });
  A.c.qr1.t = Date.now() - 601000; scan(D, A.c.qrText()); await until('запрос от позднего', () => A.c.snapshot().request); assert(!has(A, D)); A.c.cmd('request', { accept: false });
  scan(E, A.c.myId()); await until('запрос по обычному ID', () => A.c.snapshot().request); assert(!has(A, E)); assert(!JSON.stringify(A.c.snapshot().myId).includes(A.c.qr1.v)); console.log('OK неверная, устаревшая метка и обычный ID: только запрос');
  // 5. оба отсканировали друг друга; свой код и мусор
  A = mk('Раз', NET); B = mk('Два', NET); await up(A); await up(B); for (const x of [A, B]) x.c.cmd('qrShow', { fresh: true }); const [ta, tb] = [A.c.qrText(), B.c.qrText()]; scan(A, tb); scan(B, ta); await until('оба', () => has(A, B) && has(B, A) && !A.c.qTok.size && !B.c.qTok.size);
  assert(!A.c.cmd('addContactById', { text: A.c.qrText() })); assert(!A.c.qTok.size); assert(!A.c.cmd('addContactById', { text: '' })); console.log('OK взаимное сканирование, свой код отклонён'); console.log('QR-КОД: ВСЁ ПРОВЕРЕНО'); process.exit(0);
})().catch((e) => { console.error('ОШИБКА:', e.stack); process.exit(1); });
