'use strict';
// Проверка, что все экраны строятся без ошибок (поддельный DOM, без браузера и Electron).
const fs = require('fs'); const vm = require('vm'); const path = require('path');
function el(tag) {
  const e = { tag, children: [], attrs: {}, style: {}, dataset: {}, listeners: {}, className: '', textContent: '', value: '', nodeType: 1,
    append(...k) { this.children.push(...k); }, replaceChildren(...k) { this.children = k; }, setAttribute(k, v) { this.attrs[k] = v; },
    addEventListener(n, f) { this.listeners[n] = f; }, focus() {}, setSelectionRange() {}, querySelectorAll() { return []; }, remove() {} };
  return e;
}
const byId = {}; for (const id of ['app', 'callLayer', 'audios']) byId[id] = el('div');
const calls = []; let stateCb = null, signalCb = null;
const doc = { createElement: el, createTextNode: (s) => ({ nodeType: 3, text: String(s) }), getElementById: (id) => byId[id] || null, activeElement: null, hasFocus: () => true };
const sandbox = { document: doc, console, setInterval: () => 0, clearInterval() {}, setTimeout: () => 0, clearTimeout() {}, Uint8Array, Int16Array, MediaStream: function () {}, navigator: {}, RTCPeerConnection: function () {} };
sandbox.window = { addEventListener() {}, document: doc, api: { cmd: async (n, a) => { calls.push([n, a]); return n === 'state' ? S : n === 'photos' ? {} : true; }, onState: (f) => { stateCb = f; }, onSignal: (f) => { signalCb = f; } } };
vm.createContext(sandbox);
const S = { lang: 'ru', nick: 'Алиса', started: true, encrypted: true, fp: 'AAAA BBBB CCCC DDDD', myId: 'tw1:xyz', qr: 'data:image/gif;base64,AA', photoVer: 0, unread: { a1: 2 }, offer: null, request: null, phone: '+34600000001', look: ['+34600000002'], inet: true, inetUp: true, progress: [{ key: 'k', addr: 'a1', name: 'f', pct: 5, st: 'wait', mine: true }], relay: true, relayKb: 7, autostart: false,
  net: { k: 'wifi', gw: '192.168.1.1', known: true, inet: 'own', gwn: '' }, paths: { a1: { r: 0, k: 'router', m: 'wifi', gw: '192.168.1.1', ap: '' }, a3: { r: 0, k: 'own', m: 'wifi', gw: '' }, a8: { r: 2, via: 'Боб', h: 1 }, a9: { r: 99 }, a7: { r: 98, via: 'Боб' } }, known: [{ addr: 'a5', name: 'Из группы', reach: 99 }],
  peers: [{ id: 'L:1', name: 'Боб <script>', connected: true, addr: 'a1', isContact: true }, { id: 'L:2', name: 'Вера', connected: false, addr: null, isContact: false }, { id: 'L:3', name: 'Гена', connected: true, addr: 'a3', isContact: false }],
  contacts: [{ addr: 'a1', name: 'Боб', id: 'L:1', online: true, reach: 0, later: true, phone: '+34600000003' }, { addr: 'a9', name: 'Ян', id: null, online: false, reach: -1, later: true }, { addr: 'a8', name: 'Дальний', id: 'm:a8', online: true, reach: 2, later: true }],
  groups: [{ id: 'g1', name: 'Семья', members: [{ addr: 'me', name: 'Алиса', me: true, reach: 0 }, { addr: 'a1', name: 'Боб', reach: 0 }] }],
  calls: [{ key: 'a1', name: 'Боб', dir: 'miss', mode: 'v', t: 1, dur: 0 }, { key: 'g:g1', name: 'Семья', dir: 'out', mode: 'a', t: 2, dur: 65 }],
  chats: { a7: [{ m: false, x: '✅ кот.jpg', t: 9, f: 'x', u: 'file:///x' }], a1: [{ m: true, x: 'Привет', t: 1 }, { m: false, x: '<b>hi</b>', t: 2 }], a6: [{ m: false, x: '📍 https://x', t: 10, g: { lat: 39.889, lon: -0.085, acc: 12, raw: '📍 https://x' } }], a9: [{ m: true, x: 'потом', t: 3, mid: 'z', s: 'wait' }] }, verify: null, alert: null, counts: { a1: 900, a9: 1 }, names: { a7: 'Ушедший' }, version: '0.15.1', update: { s: 'idle', version: '0.15.1', newVersion: '', pct: 0, err: '' }, trusted: [{ nick: 'Боб', fp: 'AAAA BBBB CCCC DDDD' }] };
for (const f of ['voice.js', 'pipe.js', 'vq.js', 'calls.js', 'msgs.js', 'rc.js', 'app.js']) vm.runInContext(fs.readFileSync(path.join(__dirname, '../renderer', f), 'utf8'), sandbox);
const texts = () => { const o = []; (function w(x) { if (!x) return; if (x.text) o.push(x.text); (x.children || []).forEach(w); })(byId.app); return o; };
const need = (s, where) => { if (!texts().some((x) => x.includes(s))) throw new Error(`«${where}»: нет текста «${s}»`); };
const run = (c) => vm.runInContext(c, sandbox);
(async () => {
  await new Promise((r) => setTimeout(r, 0)); stateCb({ ...S, nick: 'я' }); stateCb(S);
  need('Чат, звонки и файлы', 'шапка'); need('Боб', 'Рядом'); need('Семья', 'Рядом'); need('Ушедший', 'чаты'); need('Ян', 'контакты'); need('в сети 2 из 3', 'кто в сети'); need('Вы: потом', 'последнее сообщение');
  for (const lang of ['ru', 'en']) {
    stateCb({ ...S, lang });
    for (const [tab, s] of [[0, 'Гена'], [1, 'Дальний'], [2, '1:05'], [3, 'AAAA BBBB']]) { run(`ui.tab = ${tab}; render();`); need(s, 'вкладка ' + tab); }
    for (const [k, s] of [['a1', lang === 'ru' ? 'Показать раньше' : 'Show earlier'], ['a7', 'кот.jpg'], ['a6', '39.889000, -0.085000'], ['a1', 'Привет'], ['a9', '⏳'], ['g:g1', 'Семья'], ['a8', '2']]) { run(`ui.chat = '${k}'; ui.menu = ui.att = true; render();`); need(s, 'чат ' + k); }
    run("ui.chat = null; ui.menu = false;");
    for (const [set, un, s] of [["ui.newg = true", 'ui.newg = false', 'Гена'], ["ui.add = true; ui.addErr = true", 'ui.add = false', 'Гена'], ["ui.edit = 'a1'", 'ui.edit = null', 'a1'], ["ui.wipe = { addr: 'g:g1' }", 'ui.wipe = null', ''], ["ui.wipe = { addr: 'a1', both: true }", 'ui.wipe = null', ''], ['ui.confirmClear = true', 'ui.confirmClear = false', ''], ['ui.micErr = true', 'ui.micErr = false', '🎤']]) { run(set + '; render();'); need(s, set); run(un); }
    if (texts().some((x) => /^[a-z]+_?[a-z]*$/.test(x) && !/^(offline|nearby|online)$/.test(x))) throw new Error('не переведён ключ: ' + texts().filter((x) => /^[a-z_]+$/.test(x)));
  }
  stateCb(S); need('Роутер 192.168.1.1', 'полоса'); need('через Боб', 'полоса: ретранслятор'); run('ui.links = true; render();'); need('через роутер', 'путь'); need('интернет соседа', 'путь'); need('без роутера', 'путь'); run('ui.links = false; render();'); console.log('OK полоса связи');
  const T = run('T'), a = Object.keys(T.ru), b = Object.keys(T.en); const miss = a.filter((k) => !b.includes(k)).concat(b.filter((k) => !a.includes(k))); if (miss.length) throw new Error('нет перевода: ' + miss);
  const src = ['calls.js', 'msgs.js', 'rc.js', 'app.js'].map((f) => fs.readFileSync(path.join(__dirname, '../renderer', f), 'utf8')).join('\n'); for (const m of src.matchAll(/\bt\('(\w+)'\)/g)) if (!T.ru[m[1]]) throw new Error('нет текста для ключа ' + m[1]);
  console.log('OK вкладки, чаты, диалоги, переводы RU/EN');
  for (const v of [{ verify: { id: 'L:1', name: 'Боб', digits: '1234' } }, { alert: 'Мошенник' }, { offer: { id: 'L:1', f: 'x', name: 'f.pdf', size: 5e6, from: 'Боб' } }, { request: { a: 'x', n: 'Гость', fp: 'AAAA' } }, { started: false }]) stateCb({ ...S, ...v });
  run('ui.tab = 3; render();');
  for (const st of ['checking', 'none', 'downloading', 'ready', 'portable', 'dev', 'error']) stateCb({ ...S, update: { s: st, version: '0.15.1', newVersion: '0.15.2', pct: 40, err: 'x' } });
  run('Ringer.play = () => {}; Ringer.stop = () => {};'); const tickq = () => new Promise((r) => setTimeout(r, 5));
  signalCb({ id: 'L:1', addr: 'a1', name: 'Боб', key: 'a1', obj: { t: 'ring', m: 'v' } }); await tickq(); need('Боб', 'входящий'); if (!run('incoming')) throw new Error('нет входящего звонка');
  signalCb({ id: 'L:1', addr: 'a1', name: 'Боб', key: 'a1', obj: { t: 'bye' } }); await tickq(); if (run('incoming')) throw new Error('звонок не снят'); if (!calls.some((c) => c[0] === 'logCall' && c[1].dir === 'miss')) throw new Error('пропущенный звонок не записан');
  console.log('OK код сверки, тревога, файл, обновление, входящий и пропущенный звонок'); process.exit(0);
})().catch((e) => { console.error('ОШИБКА:', e.stack || e.message); process.exit(1); });
