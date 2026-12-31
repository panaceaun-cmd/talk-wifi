'use strict';
// «Дверь в роутере» (src/upnp.js): поддельный домашний роутер.   node test/upnp_test.js ; router() берёт и android/jvmtest/upnp.js
const dgram = require('dgram'), http = require('http'), assert = require('assert');
async function router(ip, ext = '203.0.113.7', refuse = new Set()) {
  const log = [], T = 'urn:schemas-upnp-org:service:WANIPConnection:1';
  const h = http.createServer((q, s) => { let b = ''; q.on('data', (d) => { b += d; }); q.on('end', () => { const act = String(q.headers.soapaction || '').replace(/.*#|"/g, ''); if (q.url === '/d.xml') { s.end(`<root><device><serviceList><service><serviceType>${T}</serviceType><controlURL>/ctl</controlURL></service></serviceList></device></root>`); return; } const p = +(/<NewExternalPort>(\d+)/.exec(b) || [])[1]; log.push([act, p, (/<NewInternalClient>([^<]*)/.exec(b) || [])[1], +(/<NewLeaseDuration>(\d+)/.exec(b) || [])[1]]); if (act === 'AddPortMapping' && refuse.has(p)) { s.statusCode = 500; s.end('<errorCode>718</errorCode>'); return; } s.end(`<x><u:R><NewExternalIPAddress>${ext}</NewExternalIPAddress></u:R></x>`); }); });
  await new Promise((r) => h.listen(0, ip, r)); const u = dgram.createSocket('udp4'); u.on('message', (m, r) => { if (/M-SEARCH/.test(m)) u.send(`HTTP/1.1 200 OK\r\nLOCATION: http://${ip}:${h.address().port}/d.xml\r\nST: x\r\n\r\n`, r.port, r.address); }); await new Promise((r) => u.bind(0, ip, r));
  return { log, port: u.address().port, close: () => { h.close(); u.close(); } };
}
module.exports = { router };
if (require.main === module) (async () => {
  const U = require('../src/upnp'), ip = await U.localIp(); assert(ip, 'свой адрес'); const r = await router(ip, '198.51.100.9', new Set([40001])); U.PORT = r.port; U.HOST = ip; U.ANY = true;
  assert.strictEqual(await U.map(40000), '198.51.100.9:40000'); const x = r.log.find((q) => q[0] === 'AddPortMapping'); assert.deepStrictEqual(x, ['AddPortMapping', 40000, ip, 3600]);
  const o = await U.map(40001); assert(/^198\.51\.100\.9:\d+$/.test(o) && !o.endsWith(':40001'), 'порт занят — берём другой: ' + o); assert.strictEqual(await U.map(80), '', 'служебные порты не трогаем'); await U.closeAll(); assert.strictEqual(r.log.filter((q) => q[0] === 'DeletePortMapping').length, 2); r.close(); console.log('ДВЕРЬ В РОУТЕРЕ: ВСЁ ПРОВЕРЕНО'); process.exit(0);
})().catch((e) => { console.error('ОШИБКА:', e.stack); process.exit(1); });
