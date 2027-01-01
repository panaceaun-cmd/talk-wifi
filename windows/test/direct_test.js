'use strict';
// «Без роутера» на компьютере: когда входим в сеть телефона, когда не мешаем и когда уходим. Windows здесь выдуманная.
const assert = require('assert'); const { Direct, NAME, PASS, PROFILE, xml } = require('../src/direct'); const fs = require('fs'), path = require('path');
(async () => {
  let t = 1e6, home = false, phone = false, wlan = null, links = 0, busy = false; const log = [];
  const d = new Direct({ win: true, now: () => t, links: () => links, busy: () => busy, ifs: () => ({ 'Беспроводная сеть': wlan ? [{ family: 'IPv4', address: wlan, internal: false }] : undefined, Ethernet: [{ family: 'IPv4', address: '10.0.0.5', internal: false }] }),
    run: async (f, a) => { const s = f + ' ' + a.join(' '); if (f.startsWith('power')) return { err: null, out: 'IF|Беспроводная сеть\r\n' }; log.push(s); if (/ add profile /.test(s)) { assert(fs.readFileSync(a[3].slice(9), 'utf8').includes(PASS)); } if (/ connect /.test(s) && phone) wlan = '192.168.49.77'; if (/ disconnect /.test(s)) wlan = null; return { err: null, out: '' }; } });
  const go = async (s) => { for (let i = 0; i < s; i += 3) { t += 3000; if (!wlan && home && i > 5) wlan = '192.168.1.7'; await d.tick(); } }, n = (re) => log.filter((x) => re.test(x)).length;
  home = true; await go(30); assert.strictEqual(d.st, 'off'); assert.strictEqual(log.length, 0, 'домашнюю сеть не трогаем'); console.log('OK домашняя сеть есть — ноутбук никуда не переключается');
  home = false; wlan = null; await go(60); assert.strictEqual(d.st, 'find'); assert(n(/ connect /) >= 2 && n(/ connect /) <= 7 && n(/add profile/) === 1, log.join('\n')); assert(log.find((x) => x.includes('name=' + PROFILE) && x.includes('ssid=' + NAME) && x.includes('interface=Беспроводная сеть')));
  phone = true; await go(20); assert.strictEqual(d.st, 'in'); links = 2; await go(300); assert.strictEqual(n(/disconnect/), 0); console.log('OK роутера нет — вошёл в сеть телефона и держится, пока есть собеседники');
  links = 0; busy = true; await go(120); assert.strictEqual(n(/disconnect/), 0, 'во время разговора не выходим'); busy = false; phone = false; await go(75); assert.strictEqual(n(/disconnect/), 1); home = true; await go(40); assert.strictEqual(wlan, '192.168.1.7'); console.log('OK собеседников нет — вышел и вернулся в домашнюю сеть');
  home = false; wlan = null; phone = true; await go(60); assert.strictEqual(d.st, 'in'); await d.set(false); assert.strictEqual(wlan, null); await go(90); assert.strictEqual(wlan, null); assert.strictEqual(d.st, 'off'); console.log('OK выключено в настройках — не подключается');
  // имя и пароль одинаковы в обеих программах
  const k = fs.readFileSync(path.join(__dirname, '../../android/app/src/main/java/com/talkwifi/Direct.kt'), 'utf8'); assert(k.includes(`NAME = "${NAME}"`) && k.includes(`PASS = "${PASS}"`)); assert(xml().includes(Buffer.from(NAME).toString('hex').toUpperCase()));
  console.log('БЕЗ РОУТЕРА, КОМПЬЮТЕР: ВСЁ ПРОВЕРЕНО');
})().catch((e) => { console.error(e); process.exit(1); });
