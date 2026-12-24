'use strict';
// Добавить в разговор того, кто рядом, но ещё не подключён; человек из прежнего общего разговора не пропадает из списка; полоса связи.   node android/jvmtest/add.js
const assert = require('assert'); const { phone, wait, until } = require('./bridge');
(async () => {
  const a = phone('Аня'), b = phone('Борис'); await a.c('start', { n: 'Аня' }); await b.c('start', { n: 'Борис' }); await until('связь двоих', async () => { for (const x of [a, b]) if ((await x.st()).verify) await x.c('accept'); return (await a.st()).addrs.length === 1 && (await b.st()).addrs.length === 1; }, 40000);
  const A = (await a.st()).me, B = (await b.st()).me; console.log('OK полоса:', await a.c('paths')); assert(/^Борис:0:/.test(await a.c('paths')));
  await a.c('ring', { a: B, m: 'a' }); await until('вызов', async () => (await b.st()).ring); await b.c('answer'); await until('разговор', async () => (await a.st()).state === 'talk'); assert.strictEqual(await a.c('people'), '');
  const v = phone('Вера'); await v.c('start', { n: 'Вера' }); const V = (await v.st()).me; await until('Вера видна рядом', async () => (await a.c('people')) === 'Вера:near', 40000); console.log('OK в списке та, что рядом, но код ещё не сверен');
  assert.strictEqual(await a.c('want', { n: 'Вера' }), 'near'); await until('Веру зовут сами', async () => { for (const x of [a, b, v]) if ((await x.st()).verify) await x.c('accept'); return (await v.st()).gring; }, 40000); await v.c('answer'); await until('Вера в разговоре', async () => (await v.st()).state === 'talk'); console.log('OK подключили и позвали сами');
  // Вера вышла: она в базе лишь как «участник группы», раньше такие пропадали из списка
  await v.c('end'); for (const x of [a, b]) await x.c('end'); await until('тихо', async () => (await a.st()).state === 'idle' && (await b.st()).state === 'idle' && (await v.st()).state === 'idle');
  await a.c('ring', { a: B, m: 'a' }); await until('вызов', async () => (await b.st()).ring); await b.c('answer'); await until('разговор', async () => (await a.st()).state === 'talk'); await until('Вера снова в списке', async () => (await a.c('people')) === 'Вера:on', 8000); assert((await a.c('cands')).includes(V)); await a.c('addc', { a: V }); await until('снова зовут', async () => (await v.st()).gring); await v.c('decline'); console.log('OK повторно: человек из прежнего разговора в списке');
  await a.c('end'); await b.c('end'); for (const x of [a, b, v]) if (x.err()) throw new Error('исключения в коде Android:\n' + x.err()); console.log('ТРЕТИЙ В РАЗГОВОР, ANDROID: ВСЁ ПРОВЕРЕНО'); process.exit(0);
})().catch((e) => { console.error('ОШИБКА:', e.stack); process.exit(1); });
