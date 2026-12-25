'use strict';
/* Качество видео: чёткая картинка важнее ровно 30 кадров. Размер уменьшаем, только когда не справляется связь или само устройство; если камера даёт мало кадров
   (вечером, в тёмной комнате), размер не трогаем: меньше картинка света не прибавит. Соответствует Vq.kt. Проверки раз в 2 секунды. */
const VQ_H = [1080, 720, 540, 360, 270, 180], VQ_RATE = [8e6, 4.5e6, 2.5e6, 1.2e6, 5e5, 25e4], VQ_MIN = [2e6, 1e6, 55e4, 28e4, 14e4, 0];      // высота картинки, предел потока и сколько нужно, чтобы она оставалась чёткой, бит/с
const VQ_FLOOR = 3;                                                                 // слабое устройство: не мельче 360
/** Отправка одному собеседнику. */
class SendQ {
  constructor() { this.lvl = -1; this.low = 0; this.good = 0; this.wait = {}; this.age = 0; this.now = 0; this.up = false; }
  /** src — кадров даёт камера, out — уходит от нас, rx — видит собеседник (null — не жалуется), h — высота картинки камеры,
      scr — это экран: мелкий текст важнее плавности, а неподвижный экран кадров не даёт; net — кодировщику не хватает связи, bw — её оценка, бит/с (null — неизвестна), enc — мс на кадр. Возвращает новые настройки или null. */
  tick({ src, out, rx, h, peers = 1, net = false, bw = null, enc = 0, scr = false }) {
    if (!h) return null; this.now += 2; this.age += 2; const last = VQ_H.length - 1, old = this.lvl;
    const cap = Math.min(h, scr ? 1600 : peers > 2 ? 720 : 1080), f = VQ_H.findIndex((x) => x <= cap), top = f < 0 ? last : f;                                   // нескольким собеседникам — скромнее
    if (this.lvl < top) { this.lvl = top; this.age = 0; this.up = false; }
    if (this.lvl === old && this.age > 4) {
      const cam = src > 0 ? Math.min(src, 30) : 30, thin = net && ((bw != null && bw < VQ_MIN[this.lvl]) || (!scr && out < 0.8 * cam)), lost = !scr && rx != null && out > 0 && rx < 0.7 * Math.min(out, cam);
      const slow = !net && (scr ? src > 5 && out < 0.4 * src : out < 0.8 * cam || (enc > 60 && src > 0 && src < 22)) && this.lvl < VQ_FLOOR;
      if (thin || lost || slow) {
        this.good = 0;
        if (++this.low >= (this.up || (!scr && out < cam / 3) ? 1 : 2) && this.lvl < last) {
          const w = this.wait[this.lvl] || { n: 0 }; w.n++; w.t = this.now + Math.min(120, 15 * 2 ** (w.n - 1)); this.wait[this.lvl] = w;
          let to = this.lvl + (!scr && out < cam / 3 && this.lvl + 2 <= (slow ? VQ_FLOOR : last) ? 2 : 1); if (thin && bw != null) { const i = VQ_MIN.findIndex((x) => x <= bw * 0.9); to = Math.max(to, i < 0 ? last : i); }
          this.lvl = Math.min(last, to); this.up = false;
        }
      } else { this.low = 0; this.good += 2; const w = this.wait[this.lvl - 1]; if (this.good >= 8) { this.up = this.lvl > top && (!w || this.now >= w.t) && (bw == null || bw >= VQ_MIN[this.lvl - 1] * (this.good >= 14 ? 0.85 : 1.2)); if (this.up) this.lvl--; } }      // стало лучше — пробуем выше
    }
    if (this.lvl === old) return null; this.low = this.good = this.age = 0; const to = this.lvl === top ? cap : VQ_H[this.lvl];                              // у камеры 480 строк не превращаем их зря в 360
    return { height: to, scale: Math.max(1, h / to), rate: VQ_RATE[this.lvl] };
  }
}
/** Камера еле тянет свой размер: один раз пробуем 720. Помогло — оставляем, нет (просто темно) — возвращаем лучший и больше не трогаем. */
class CamQ {
  constructor(h) { this.best = h; this.low = 0; this.was = 0; this.n = 0; this.done = h <= 720; }
  tick(src) {
    if (this.done || !(src > 0)) return 0;
    if (this.was) { if (++this.n < 4) return 0; this.done = true; return src >= Math.max(20, this.was * 1.4) ? 0 : this.best; }
    if (src >= 12) { this.low = 0; return 0; } if (++this.low < 4) return 0; this.was = src; return 720;
  }
}
if (typeof module !== 'undefined') module.exports = { SendQ, CamQ, VQ_H, VQ_MIN };
