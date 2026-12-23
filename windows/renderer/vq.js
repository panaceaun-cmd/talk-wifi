'use strict';
/* Качество видео: начинаем с лучшего, что даёт камера при 30 кадрах; не хватает связи или мощности — уменьшаем картинку, пока снова не станет 30.
   Соответствует Vq.kt. Проверки раз в 2 секунды. */
const VQ_H = [2160, 1440, 1080, 720, 540, 360, 270, 180], VQ_RATE = [18e6, 11e6, 7e6, 3.5e6, 2e6, 1e6, 5e5, 25e4];      // высота картинки и предел потока, бит/с
/** Отправка одному собеседнику. */
class SendQ {
  constructor() { this.lvl = -1; this.low = 0; this.good = 0; this.wait = {}; this.age = 0; this.now = 0; this.up = false; this.dark = false; this.base = 0; this.pr = null; }
  /** src — кадров даёт камера, out — уходит от нас, rx — видит собеседник (null — не жалуется), h — высота картинки камеры. Возвращает новые настройки или null. */
  tick({ src, out, rx, h, peers = 1, relay = false }) {
    if (!h) return null; this.now += 2; this.age += 2; const last = VQ_H.length - 1, old = this.lvl;
    const cap = Math.min(h, relay ? 720 : 9999, peers > 2 ? 720 : peers > 1 ? 1080 : 9999), f = VQ_H.findIndex((x) => x <= cap), top = f < 0 ? last : f;      // нескольким собеседникам и через ретранслятор — скромнее
    if (this.lvl < top) { this.lvl = top; this.age = 0; this.up = false; }
    if (src >= 27) { this.dark = false; this.pr = null; }
    if (this.lvl === old && this.age > 4) {
      // Камера даёт меньше 30: либо устройство не успевает (тогда поможет картинка меньше), либо просто темно (dark: не поможет, и портить её незачем).
      if (this.dark && !this.up) this.base = src;
      const want = src > 0 && this.dark ? 0.9 * (this.up ? Math.max(src, this.base) : src) : 27, eff = Math.min(out, src > 0 ? src : 99, rx == null ? 99 : rx);
      if (eff < want) {
        this.good = 0;
        if (++this.low >= (this.up || eff < want / 3 ? 1 : 2)) {
          const sag = src > 0 && src < 27 && !this.dark; if (sag && (!this.pr || src >= Math.max(this.pr.src * 1.3, this.pr.src + 4))) this.pr = { from: this.lvl, src, n: 0 };
          if (sag && (this.pr.n >= 2 || this.lvl === last)) { this.dark = true; this.base = src; this.lvl = this.pr.from; this.pr = null; this.low = this.age = 0; }       // дважды уменьшили, а камере всё равно: темно
          else if (this.lvl < last) { const w = this.wait[this.lvl] || { n: 0 }; w.n++; w.t = this.now + Math.min(300, 20 * 2 ** (w.n - 1)); this.wait[this.lvl] = w; if (this.pr) this.pr.n++; this.lvl = Math.min(last, this.lvl + (eff < want / 3 ? 3 : eff < want / 2 ? 2 : 1)); }
          this.up = false;
        }
      } else { this.low = 0; this.good += 2; const w = this.wait[this.lvl - 1]; if (this.good >= 12) { this.up = this.lvl > top && (!w || this.now >= w.t); if (this.up) this.lvl--; } }      // стало лучше — осторожно пробуем выше
    }
    if (this.lvl === old) return null; this.low = this.good = this.age = 0; const to = this.lvl === top ? cap : VQ_H[this.lvl];                              // у камеры 480 строк не превращаем их зря в 360
    return { height: to, scale: Math.max(1, h / to), rate: Math.min(VQ_RATE[this.lvl], relay ? 25e5 : 1e9) };
  }
}
/** Камера сама не даёт 30 кадров: пробуем её размер поменьше; не помогло (просто темно) — возвращаем лучший. */
class CamQ {
  constructor(h) { this.best = h; this.next = [1080, 720].filter((x) => x < h); this.low = 0; this.done = false; }
  tick(src) { if (this.done || !(src > 0)) return 0; if (src >= 27) { this.low = 0; return 0; } if (++this.low < (src < 10 ? 2 : 4)) return 0; this.low = 0; if (this.next.length) return this.next.shift(); this.done = true; return this.best; }
}
if (typeof module !== 'undefined') module.exports = { SendQ, CamQ, VQ_H };
