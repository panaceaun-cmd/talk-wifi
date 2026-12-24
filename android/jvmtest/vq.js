'use strict';
// Подбор качества в Android решает то же, что в Windows, на тех же данных.   node android/jvmtest/vq.js
const fs = require('fs'); const os = require('os'); const path = require('path'); const assert = require('assert'); const { phone } = require('./bridge'); const f = path.join(os.tmpdir(), 'vq.json');
require('child_process').execFileSync('node', [path.join(__dirname, '../../windows/test/vq_test.js')], { env: { ...process.env, VQ_OUT: f } });
(async () => { const a = phone('К'); let n = 0; for (const s of JSON.parse(fs.readFileSync(f))) { assert.strictEqual(await a.c('vq', { s }), s.map((x) => x.want).join(' ')); n += s.length; } console.log('КАЧЕСТВО: Android = Windows, решений', n); process.exit(0); })().catch((e) => { console.error('ОШИБКА:', e.message); process.exit(1); });
