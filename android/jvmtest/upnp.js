'use strict';
// «Дверь в роутере» на Android (Upnp.kt) с поддельным роутером.   node android/jvmtest/upnp.js
const assert = require('assert'); const { phone } = require('./bridge'); const { router } = require('../../windows/test/upnp_test');
(async () => { const os = require('os'), ip = Object.values(os.networkInterfaces()).flat().find((i) => !i.internal && i.family === 'IPv4').address, a = phone('П'); const r = await router(ip); await a.c('upnp', { p: r.port, x: 40000, h: ip }).then((v) => { console.log(v, JSON.stringify(r.log)); assert.strictEqual(v, '203.0.113.7:40000'); }); assert.deepStrictEqual(r.log[1], ['AddPortMapping', 40000, ip, 3600]); console.log('ДВЕРЬ НА ANDROID: ПРОВЕРЕНО'); process.exit(0); })().catch((e) => { console.error('ОШИБКА:', e.stack); process.exit(1); });
