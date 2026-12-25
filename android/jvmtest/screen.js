'use strict';
// Показ экрана на настоящем коде Android и Windows: собеседник знает, что это экран, а не камера.   node android/jvmtest/screen.js
const assert = require('assert'); const { phone, wait, until } = require('./bridge');
(async () => {
  const a = phone('Аня'), b = phone('Борис'); await a.c('start', { n: 'Аня' }); await b.c('start', { n: 'Борис' }); await until('связь', async () => { for (const x of [a, b]) if ((await x.st()).verify) await x.c('accept'); return (await a.st()).addrs.length === 1 && (await b.st()).addrs.length === 1; }, 40000);
  assert.strictEqual(await a.c('scr'), 'false', 'без разговора показывать некому'); const B = (await b.st()).me; await a.c('ring', { a: B, m: 'a' }); await until('вызов', async () => (await b.st()).ring); await b.c('answer'); await until('разговор', async () => (await a.st()).state === 'talk'); await wait(800);
  assert.strictEqual(await a.c('scr'), 'true'); await until('Борис видит экран', async () => (await b.c('rscr')) === '1'); await a.c('cam'); await wait(600); assert.strictEqual(await b.c('rscr'), '1', 'камера не перебивает экран'); assert.strictEqual(await a.c('scrOff'), 'false'); await until('экран убран, идёт камера', async () => (await b.c('rscr')) === '0');
  await a.c('scr'); await until('снова экран', async () => (await b.c('rscr')) === '1'); await a.c('end'); await until('тихо', async () => (await b.st()).state === 'idle'); assert.strictEqual(await b.c('rscr'), '0'); assert.strictEqual(await a.c('scrOff'), 'false');
  for (const x of [a, b]) if (x.err()) throw new Error('исключения в коде Android:\n' + x.err()); console.log('ПОКАЗ ЭКРАНА, ANDROID: ВСЁ ПРОВЕРЕНО'); process.exit(0);
})().catch((e) => { console.error('ОШИБКА:', e.stack); process.exit(1); });
