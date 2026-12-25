'use strict';
// Подбор качества видео на модели: связь (бит/с), сила устройства (какую высоту успевает кодировать) и камера (сколько кадров даёт).
const assert = require('assert'); const { SendQ, CamQ, VQ_H, VQ_MIN } = require('../renderer/vq'); const steps = [];      // steps — те же входные данные для Vq.kt
/** Одно устройство: bps — связь, pow — высота, которую успевает кодировать при 30 кадрах, cam — кадров даёт камера. */
function sim(o) {
  const q = new SendQ(), h = o.h || 1080, s = { cur: h, rate: 25e5, hist: [], changes: 0, q }; const at = (x, t) => (typeof x === 'function' ? x(t) : x), log = []; steps.push(log);
  for (let t = 0; t < (o.secs || 300); t += 2) {
    const bps = at(o.bps || 1e9, t), pow = at(o.pow || 9999, t), cam = at(o.cam || 30, t), i = VQ_H.findIndex((x) => x <= s.cur), need = VQ_MIN[i < 0 ? 5 : i] * 0.6;
    const net = bps < s.rate, out = Math.min(cam, bps < need ? Math.max(2, Math.round(30 * bps / need)) : 30, s.cur > pow ? Math.max(3, Math.round(30 * (pow / s.cur) ** 2)) : 30);
    const x = { src: cam, out, rx: o.rx && o.rx(s.cur, t) != null ? o.rx(s.cur, t) : null, h, peers: o.peers || 1, net, bw: o.nobw ? null : Math.min(bps, s.rate * 1.5), enc: s.cur > pow ? 80 : 15 }; log.push(x);
    const r = q.tick(x); log.at(-1).want = r ? r.height + '/' + r.rate : '-'; if (r) { s.cur = r.height; s.rate = r.rate; s.changes++; } s.hist.push([s.cur, out]);
  }
  s.share = (h2) => s.hist.filter((x) => x[0] >= h2).length / s.hist.length; return s;
}
let s = sim({}); assert.deepStrictEqual([s.cur, s.changes], [1080, 1], 'хорошая связь: сразу 1080p и без скачков');
for (const cam of [24, 20, 15, 11, 7]) { s = sim({ cam, secs: 900 }); assert.deepStrictEqual([s.cur, s.changes], [1080, 1], `темно, камера даёт ${cam}: картинка не портится`); }
s = sim({ cam: (t) => 10 + (t / 2 * 7) % 9, secs: 900 }); assert.strictEqual(s.share(1080), 1, 'камера скачет 10–18: стоим на 1080p'); console.log('OK темнота и медленная камера картинку не уменьшают');
for (const [bps, lo, hi] of [[15e5, 720, 720], [7e5, 540, 540], [4e5, 360, 360], [2e5, 270, 270], [8e4, 180, 180]]) for (const nobw of [false, true]) {
  s = sim({ bps, nobw, secs: 600 }); const m = s.hist.slice(20).map((x) => x[0]).sort((a, b) => a - b)[Math.floor((s.hist.length - 20) / 2)], bad = s.hist.slice(15).filter((x) => x[1] < 24).length / (s.hist.length - 15);
  assert(nobw ? m >= lo && bad < 0.12 : m >= lo && m <= hi && bad < 0.02, `связь ${bps}: чаще всего ${m}, рывков ${bad}`); }
s = sim({ bps: (t) => (t < 60 ? 4e5 : 1e8), secs: 200 }); assert.strictEqual(s.hist[29][0], 360); assert.strictEqual(s.cur, 1080, 'связь наладилась: вернулись к лучшему'); assert(s.hist.findIndex((x, i) => i > 30 && x[0] === 1080) * 2 - 60 <= 80, 'и быстро'); console.log('OK слабая связь: чёткая картинка поменьше, потом обратно');
for (const pow of [720, 540, 360]) { s = sim({ pow, secs: 600 }); const late = s.hist.slice(15), bad = late.filter((x) => x[1] < 24).length / late.length; assert(bad < 0.12, `слабое устройство ${pow}: рывков ${bad}`); assert(Math.min(...late.map((x) => x[0])) >= 360, 'не мельче 360'); }
s = sim({ pow: 180, secs: 600 }); assert(Math.min(...s.hist.map((x) => x[0])) >= 360); console.log('OK слабое устройство: не мельче 360');
s = sim({ rx: (h) => (h > 720 ? 12 : null), secs: 300 }); assert(s.share(720) > 0.95 && s.hist.slice(20).filter((x) => x[0] > 720).length < 20, 'собеседник не успевает 1080p'); s = sim({ cam: 14, rx: () => 14, secs: 300 }); assert.strictEqual(s.cur, 1080, 'он видит столько, сколько мы шлём');
assert.strictEqual(new SendQ().tick({ src: 30, out: 30, h: 2160 }).height, 1080); assert.strictEqual(new SendQ().tick({ src: 30, out: 30, h: 2160, peers: 4 }).height, 720); assert.strictEqual(new SendQ().tick({ src: 30, out: 30, h: 480 }).height, 480, 'камеру 480 не уменьшаем');
{ // экран: неподвижный кадров почти не даёт — размер прежний; связь правда слабая — уменьшаем
  const run = (f, n = 100) => { const q = new SendQ(), log = []; steps.push(log); let hh = 0, r; for (let i = 0; i < n; i++) { const x = { rx: null, h: 1600, peers: 3, net: false, bw: 9e6, enc: 20, scr: true, ...f(i) }; r = q.tick(x); log.push({ ...x, want: r ? r.height + '/' + r.rate : '-' }); if (r) hh = r.height; } return hh; };
  assert.strictEqual(run((i) => ({ src: i % 7 ? 0 : 5, out: i % 7 ? 0 : 4, rx: 1 })), 1600, 'экран стоит — чёткость полная'); assert.strictEqual(run(() => ({ src: 30, out: 20 })), 1600); assert(run(() => ({ src: 30, out: 5 })) >= 360); assert.strictEqual(run(() => ({ src: 10, out: 3, net: true, bw: 7e5 })), 540); assert.strictEqual(new SendQ().tick({ src: 0, out: 0, h: 2160, scr: true }).height, 1600); console.log('OK показ экрана: мелкий текст остаётся чётким'); }
{ const run = (f) => { const c = new CamQ(1080), l = []; let cur = 1080; for (let i = 0; i < 40; i++) { const x = c.tick(f(cur)); if (x) { l.push(x); cur = x; } } return l; };
  assert.deepStrictEqual(run(() => 11), [720, 1080], 'темно: попробовали один раз и вернули'); assert.deepStrictEqual(run((h) => (h > 720 ? 8 : 30)), [720], 'камера не тянет 1080: осталось 720'); assert.deepStrictEqual(run(() => 15), []); assert.deepStrictEqual(new CamQ(720).tick(5), 0); }
console.log('OK камера'); if (process.env.VQ_OUT) require('fs').writeFileSync(process.env.VQ_OUT, JSON.stringify(steps)); console.log('КАЧЕСТВО ВИДЕО: ВСЕ ПРОВЕРКИ ПРОЙДЕНЫ');
