/* Отдача от попаданий: тело дёргается туда, куда летела пуля, голова — сильнее всего. Пружины: рывок за доли секунды, возврат плавный. Правил игры не меняет. */
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), hyp = Math.hypot;
/** Сила толчка: винтовочная пуля — 1. */
export const PUSH = { pistol: 0.75, revolver: 1.15, flint: 1.2, bow: 0.8, rifle: 1, ak: 1.15, ppsh: 0.8, pkm: 1.3, sniper: 1.6, heavy: 2, knife: 0.8, paint: 0.45, hand: 1.9, gl: 1.9, rocket: 2.3, car: 2.3, box: 2.3, mine: 1.9, skull: 1.3, zombie: 0.8, monster: 1.3, brute: 1.6 };
/** Огонь жжёт, но не толкает. */
export const SOFT = { flame: 1, fire: 1, pyre: 1, fall: 1 };
/** Пружина: x — отклонение, v — скорость, w — жёсткость, z — затухание. Устойчива при любом шаге. */
const go = (o, i, w, z, dt, top) => { for (let t = dt; t > 1e-4; t -= 0.01) { const h = Math.min(t, 0.01); o.v[i] += (-w * w * o.x[i] - 2 * z * w * o.v[i]) * h; o.x[i] += o.v[i] * h; } if (Math.abs(o.x[i]) > top) { o.x[i] = Math.sign(o.x[i]) * top; o.v[i] *= 0.3; } };
/** Тело: 0–2 голова (назад, вправо, поворот), 3–5 туловище, 6–7 сдвиг (вправо, вперёд), 8 — присел от удара в ноги. */
export class Jolt {
  constructor() { this.x = new Float32Array(9); this.v = new Float32Array(9); this.on = false; }
  /** d — куда летела пуля (мир), yaw — куда смотрит тело, z — 0 голова, 1 тело, 2 ноги; k — сила. */
  hit(d, yaw, z, k = 1) { const l = hyp(d[0], d[1]) || 1, x = d[0] / l, y = d[1] / l, c = Math.cos(yaw), s = Math.sin(yaw), lx = x * c - y * s, ly = x * s + y * c, v = this.v, r = Math.random() - 0.5, H = z === 0 ? 11 : z === 1 ? 2.6 : 1, B = z === 0 ? 2.1 : z === 1 ? 5.2 : 2; k = Math.min(2.2, k); this.on = true;
    v[0] -= ly * H * k; v[1] += lx * H * k; v[2] += (r * 0.9 + lx * 0.35 * (ly > 0 ? 1 : -1)) * H * k; v[3] -= ly * B * k; v[4] += lx * B * k; v[5] += r * 1.9 * B * k; const S = (z === 0 ? 0.55 : z === 1 ? 1 : 0.7) * k; v[6] += lx * S; v[7] += ly * S; if (z === 2) v[8] += 1.5 * k; }
  step(dt) { if (!this.on) return; go(this, 0, 11, 0.42, dt, 0.95); go(this, 1, 11, 0.42, dt, 0.8); go(this, 2, 11, 0.5, dt, 0.8); for (const i of [3, 4, 5]) go(this, i, 11.5, 0.45, dt, 0.5); go(this, 6, 9, 0.6, dt, 0.16); go(this, 7, 9, 0.6, dt, 0.16); go(this, 8, 9, 0.7, dt, 0.16); let e = 0; for (let i = 0; i < 9; i++) e += Math.abs(this.x[i]) + Math.abs(this.v[i]) * 0.1; if (e < 0.002) { this.x.fill(0); this.v.fill(0); this.on = false; } }
}
/** Взгляд игрока: 0 — вверх, 1 — наклон головы вправо, 2 — поворот вправо. */
export class Neck {
  constructor() { this.x = new Float32Array(3); this.v = new Float32Array(3); this.a = [0, 0]; }
  hit(d, yaw, z, k = 1) { const l = hyp(d[0], d[1]) || 1, x = d[0] / l, y = d[1] / l, c = Math.cos(yaw), s = Math.sin(yaw), lx = x * c - y * s, ly = x * s + y * c, r = Math.random() - 0.5, P = z === 0 ? 11.5 : z === 1 ? 1.9 : 0.9, q = z === 0 ? 14.5 : z === 1 ? 3.4 : 1.8; k = clamp(k, 0.4, 1.5); const v = this.v; v[0] -= ly * P * k; v[1] += (lx + r * 0.3) * q * k; v[2] += (lx * 0.35 + r * 0.25) * P * k; }
  /** Прицел уходит вместе с головой и возвращается; поправки игрока остаются. */
  step(dt, me) { const on = this.v[0] || this.v[1] || this.v[2] || this.x[0] || this.x[1] || this.x[2]; if (!on) return; go(this, 0, 9.5, 0.85, dt, 0.5); go(this, 1, 9.5, 0.72, dt, 0.62); go(this, 2, 9.5, 0.85, dt, 0.3); if (hyp(...this.x) + hyp(...this.v) * 0.1 < 0.0012) this.clear(true); const p = clamp(me.pitch + this.x[0] - this.a[0], -1.45, 1.45); this.a[0] += p - me.pitch; me.pitch = p; me.yaw += this.x[2] - this.a[1]; this.a[1] = this.x[2]; }
  clear(keep) { this.x.fill(0); this.v.fill(0); if (!keep) this.a = [0, 0]; }
}
