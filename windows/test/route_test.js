'use strict';
// Полоса связи: разбор таблицы маршрутов Windows (русской и английской) и вид прямой связи.
const assert = require('assert'); const { Routes, parseWin, parseLinux, kindOf } = require('../src/route');
const win = 'IPv4 таблица маршрута\r\nАктивные маршруты:\r\nСетевой адрес           Маска сети      Адрес шлюза       Интерфейс  Метрика\r\n          0.0.0.0          0.0.0.0      192.168.1.1     192.168.1.34     35\r\n          0.0.0.0          0.0.0.0         On-link         10.8.0.2      5\r\n        127.0.0.0        255.0.0.0         On-link         127.0.0.1    331\r\n';
const m = parseWin(win); assert.deepStrictEqual([...m], [['192.168.1.34', '192.168.1.1']]);
const l = parseLinux('Iface\tDestination\tGateway\neth0\t00000000\t0101A8C0\t0003\neth0\t0001A8C0\t00000000\t0001', { eth0: [{ family: 'IPv4', internal: false, address: '192.168.1.5' }] }); assert.deepStrictEqual([...l], [['192.168.1.5', '192.168.1.1']]);
const r = new Routes(() => {}); assert.strictEqual(r.link('192.168.1.34', '192.168.1.40').k, 'lan'); r.gw = m;
assert.strictEqual(r.link('::ffff:192.168.1.34', '192.168.1.40').k, 'router'); assert.strictEqual(r.link('192.168.1.34', '::ffff:192.168.1.1').k, 'ap'); assert.strictEqual(r.link('192.168.137.1', '192.168.137.20').k, 'own');
for (const [n, k] of [['Беспроводная сеть', 'wifi'], ['Wi-Fi', 'wifi'], ['Ethernet', 'cable'], ['Подключение по локальной сети', 'cable'], ['Подключение по локальной сети* 2', 'wifi'], ['wlan0', 'wifi'], ['enp3s0', 'cable'], ['vEthernet (WSL)', 'net']]) assert.strictEqual(kindOf(n), k, n);
console.log('OK роутер и вид связи определяются');
