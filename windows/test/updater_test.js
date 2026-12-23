'use strict';
// Проверка кнопки обновления с поддельным autoUpdater: проверка → скачивание → «готово» → установка; ошибки; сборки без обновления.
const assert = require('assert');
const { EventEmitter } = require('events');
const { Updater } = require('../src/updater');

const fakeAu = () => { const a = new EventEmitter(); a.calls = []; a.checkForUpdates = async () => { a.calls.push('check'); }; a.downloadUpdate = async () => { a.calls.push('download'); }; a.quitAndInstall = (...x) => a.calls.push('install:' + x.join()); return a; };
(async () => {
  let busy = true; const au = fakeAu(); const u = new Updater({ au, packaged: true, portable: false, version: '0.14.1', busy: () => busy, delay: 10 });
  assert.strictEqual(u.state.s, 'idle');
  u.start(); assert.strictEqual(u.state.s, 'checking'); await new Promise((r) => setImmediate(r)); assert.deepStrictEqual(au.calls, ['check']);
  au.emit('update-not-available'); assert.strictEqual(u.state.s, 'none');
  u.start(); await new Promise((r) => setImmediate(r));
  au.emit('update-available', { version: '0.14.5' }); assert.strictEqual(u.state.s, 'downloading'); assert.strictEqual(u.state.newVersion, '0.14.5');
  au.emit('download-progress', { percent: 41.6 }); assert.strictEqual(u.state.pct, 42);
  u.start(); assert.strictEqual(au.calls.filter((c) => c === 'check').length, 2, 'во время скачивания кнопка ничего не делает');
  au.emit('update-downloaded'); assert.strictEqual(u.state.s, 'ready');
  await new Promise((r) => setTimeout(r, 40)); assert(!au.calls.some((c) => c.startsWith('install')), 'во время разговора не перезапускаемся');
  busy = false; await new Promise((r) => setTimeout(r, 40)); assert.deepStrictEqual(au.calls.filter((c) => c.startsWith('install')), ['install:true,true'], 'установка идёт сама, один раз и без окон');
  console.log('OK обновление: проверка → скачивание → установка');

  const au2 = fakeAu(); au2.checkForUpdates = async () => { throw new Error('нет сети'); };
  const u2 = new Updater({ au: au2, packaged: true, portable: false, version: '1' }); u2.start(); await new Promise((r) => setTimeout(r, 10));
  assert.strictEqual(u2.state.s, 'error'); assert(u2.state.err.includes('нет сети'));
  assert.strictEqual(new Updater({ au: null, packaged: false, version: '1' }).state.s, 'dev');
  assert.strictEqual(new Updater({ au: fakeAu(), packaged: true, portable: true, version: '1' }).state.s, 'portable');
  console.log('OK ошибки, запуск из исходников, portable'); process.exit(0);
})().catch((e) => { console.error('ОШИБКА:', e.stack || e.message); process.exit(1); });
