/* Дым, который остаётся там, где его надымили: клетки 1×1×0,75 м. Он поднимается, растекается под потолком, проходит в двери, но не сквозь стены, и сам рассеивается.
   d — пороховой дым и пыль (почти сходит за 5 секунд), b — чёрный дым огня и взрывов (держится дольше). Без графики: этим же дымом боты «не видят». */
import { C } from './map.mjs';
export const NZ = 4, DZ = 0.75;
export class Cloud {
  constructor(maze) { const X = this.nx = maze.W * C, Y = this.ny = maze.D * C, n = X * Y * NZ; this.z = maze; this.d = new Float32Array(n); this.b = new Float32Array(n); this.o = new Float32Array(n); this.ac = 0; this.sum = 0; const ex = this.ex = new Uint8Array(n), ey = this.ey = new Uint8Array(n);
    for (let k = 0; k < NZ; k++) for (let y = 0; y < Y; y++) for (let x = 0; x < X; x++) { const i = (k * Y + y) * X + x, cx = x / C | 0, cy = y / C | 0, via = (v, m) => (v === 0 ? 1 : v === 2 && m === 1 && k < 3 || v === 3 && m === 1 && k < 3 && k > 0 ? 1 : 0); ex[i] = x + 1 >= X ? 0 : (x + 1) % C ? 1 : via(maze.ex[cy][cx + 1], y % C); ey[i] = y + 1 >= Y ? 0 : (y + 1) % C ? 1 : via(maze.ey[cy + 1][cx], x % C); } }
  at(x, y, z) { const X = this.nx, Y = this.ny, k = Math.max(0, Math.min(NZ - 1, z / DZ | 0)); return (k * Y + Math.max(0, Math.min(Y - 1, y | 0))) * X + Math.max(0, Math.min(X - 1, x | 0)); }
  /** Надымить n единиц в точке; black — чёрный. */
  add(p, n, black) { const i = this.at(p[0], p[1], p[2]), a = black ? this.b : this.d; a[i] = Math.min(9, a[i] + n); this.sum += n; }
  /** Сразу облаком вокруг точки (взрыв): только туда, куда дошло. */
  puff(p, n, r, black) { const l = []; for (let k = 0; k < NZ; k++) for (let y = Math.floor(p[1] - r); y <= p[1] + r; y++) for (let x = Math.floor(p[0] - r); x <= p[0] + r; x++) { if (x < 0 || y < 0 || x >= this.nx || y >= this.ny) continue; const c = [x + 0.5, y + 0.5, (k + 0.5) * DZ], e = Math.hypot(c[0] - p[0], c[1] - p[1], (c[2] - p[2]) * 0.7) / r; if (e < 1 && (e < 0.3 || this.z.sees([p[0], p[1], Math.max(0.2, p[2])], c))) l.push([c, 1.2 - e]); } const s = l.reduce((a, q) => a + q[1], 0) || 1; for (const [c, w] of l) this.add(c, n * w / s, black); }
  step(dt) { this.ac += dt; if (this.ac < 0.1) return; const q = Math.min(0.3, this.ac); this.ac = 0; if (this.sum < 0.02) return; this.sum = this.flow(this.d, q, 0.56, 0.8, 0.45, 0.7) + this.flow(this.b, q, this.quick > 0 ? 1.5 : 0.26, 0.16, 0.75, 1.7); if (this.quick > 0) this.quick -= q; }
  /** Растекание по разнице; up — во сколько раз внизу дыма меньше, чем вверху, когда всё успокоилось. */
  flow(a, dt, fade, up, side, lift) { const X = this.nx, XY = X * this.ny, o = this.o, K = Math.min(0.15, dt * side), V = Math.min(0.3, dt * lift), e = Math.exp(-dt * fade); let s = 0; o.set(a); for (let i = 0, n = a.length; i < n; i++) { const v = a[i]; if (this.ex[i]) { const f = (v - a[i + 1]) * K; if (f) { o[i] -= f; o[i + 1] += f; } } if (this.ey[i]) { const f = (v - a[i + X]) * K; if (f) { o[i] -= f; o[i + X] += f; } } if (i + XY < n) { const f = (v - a[i + XY] * up) * V; if (f) { o[i] -= f; o[i + XY] += f; } } } for (let i = 0; i < a.length; i++) { let v = o[i] * e; if (v < 0.003) v = 0; a[i] = v; s += v; } return s; }
  /** Сколько дыма между двумя точками. */
  haze(a, b) { if (this.sum < 0.02) return 0; const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(...d), n = Math.ceil(l / 0.6); let s = 0; for (let i = 0; i < n; i++) { const t = (i + 0.5) / n, k = this.at(a[0] + d[0] * t, a[1] + d[1] * t, a[2] + d[2] * t); s += this.d[k] + this.b[k] * 1.3; } return s * l / n; }
  /** Дым вокруг глаз: [серый, чёрный], сглаженно. */
  near(x, y, z) { let g = 0, b = 0; for (const [i, j] of [[-0.4, -0.4], [0.4, -0.4], [-0.4, 0.4], [0.4, 0.4]]) for (const k of [-0.25, 0.25]) { const q = this.at(x + i, y + j, z + k); g += this.d[q]; b += this.b[q]; } return [g / 8, b / 8]; }
  clear() { this.d.fill(0); this.b.fill(0); this.sum = 0; this.quick = 0; }
}
