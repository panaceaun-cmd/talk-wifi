/* Чёрный дым над пожаром: плотные клубы поднимаются на полкилометра, расширяются, их сносит на север (на карте — вверх), и там они тают.
   Каждый клуб живёт сам по формуле, поэтому столб из десятков клубов почти ничего не стоит: один вызов отрисовки на все пожары. */
const R = (a, b) => a + Math.random() * (b - a);
/** Ветер у земли, м/с: вдоль карты вверх. */
export const WIND = 0.9; const LIFE = 58;
export class Plume {
  /** mesh — сетка с местами a (точка, размер), b (поворот, картинка, 1, 1), c (цвет, плотность); n — сколько клубов. */
  constructor(mesh, n, ql, tiles) { this.m = mesh; this.n = n; this.ql = ql; this.tiles = tiles; this.L = []; this.S = new Map(); this.day = 1; this.ord = []; }
  /** Огонь горит в точке p; w — ширина основания, k — сила 0…1. Звать каждый кадр, пока горит. */
  feed(id, p, w, k, dt) { let s = this.S.get(id); if (!s) this.S.set(id, s = { n: 0, ac: 1 }); s.ac += dt * (this.ql ? 5 : 3.2); if (s.ac < 1) return; s.ac = Math.min(1, s.ac - 1); const i = s.n++; /* высоко дым широкий, и клубов там нужно в разы меньше: доживают не все */ this.L.push({ x: p[0] + R(-w, w) * 0.5, y: p[1] + R(-w, w) * 0.5, z: p[2], t: 0, l: i % 8 === 0 ? LIFE : i % 4 === 0 ? 24 : i % 2 === 0 ? 11 : 5.5, w, k, a: Math.random(), b: Math.random(), r: Math.random() * 6.28, v: R(-0.5, 0.5) }); if (this.L.length > this.n) this.L.shift(); }
  /** Где клуб через t секунд: сначала почти вверх, чем выше — тем сильнее сносит на север. */
  static at(q, t, o = {}) { o.r = q.w * 0.75 + 0.62 * t + 0.011 * t * t + (q.a - 0.5) * 0.3 * t; const s = o.r * 0.42; o.x = q.x + Math.sin(q.r + t * 0.33) * s * (q.b - 0.2) + (q.a - 0.5) * s; o.y = q.y + WIND * t * 0.8 + 0.085 * t * t + Math.cos(q.r * 2 + t * 0.27) * s * (q.a - 0.5); o.z = q.z + 3.1 * t + 0.1 * t * t + (q.b - 0.5) * s; return o; }
  step(dt, cam) { const L = this.L; let n = 0; for (const q of L) { q.t += dt; if (q.t < q.l) L[n++] = q; } L.length = n; this.m.visible = n > 0 && !!cam; if (!this.m.visible) return; const g = this.m.geometry.attributes, A = g.a.array, B = g.b.array, Q = g.c.array, e = cam.position, O = this.ord; O.length = 0; for (const q of L) { const p = Plume.at(q, q.t, q.p = q.p || {}); q.d = (p.x - e.x) ** 2 + (p.y - e.y) ** 2 + (p.z - e.z) ** 2; O.push(q); } O.sort((a, b) => b.d - a.d);
    O.forEach((q, j) => { const i = j * 4, p = q.p, u = q.t / LIFE, end = Math.min(1, (1 - q.t / q.l) * 3), al = 0.93 * q.k * Math.min(1, q.t * 2.2) * end * (1 - u) ** 1.25, hot = Math.max(0, 1 - q.t / 0.9), c = (0.006 + 0.05 * q.a * q.a + 0.17 * u * u) * this.day + 0.003; A[i] = p.x; A[i + 1] = p.y; A[i + 2] = p.z; A[i + 3] = p.r * 2.5; B[i] = q.r + q.v * q.t * 0.5 / (1 + u * 4); B[i + 1] = this.tiles[q.a > 0.5 ? 1 : 0]; B[i + 2] = 1; B[i + 3] = 1; Q[i] = c + hot * 0.3; Q[i + 1] = c * 0.97 + hot * 0.07; Q[i + 2] = c * 0.94; Q[i + 3] = al; }); this.m.geometry.instanceCount = n; for (const k of ['a', 'b', 'c']) { g[k].clearUpdateRanges(); g[k].addUpdateRange(0, n * 4); g[k].needsUpdate = true; } }
  clear() { this.L.length = 0; this.S.clear(); this.m.visible = false; }
}
