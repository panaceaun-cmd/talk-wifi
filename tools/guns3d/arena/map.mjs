/* Лабиринт «Штурма»: клетки 3×3 м, стены тонкие, на рёбрах клеток. Комнаты и коридоры строятся по числу-зерну одинаково на всех устройствах и повёрнуты на 180° — обе команды в равных условиях.
   Без графики: этим же кодом пользуются физика, пути ботов и монстров, проверка попаданий и проверки в node. z — вверх, метры. */
/** Ускорение свободного падения, м/с². */
import { furnish } from './rooms.mjs';
export const G = 9.81;
export const C = 3, H = 3, DOOR = 0.75, DH = 2.25, TH = 0.1, HW = 0.8, HB = 0.5, HT = 2.32;
export const rng = (s) => { let a = s >>> 0 || 1; const f = () => { a |= 0; a = a + 0x6d2b79f5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; f.i = (n) => Math.floor(f() * n); f.r = (x, y) => x + f() * (y - x); return f; };
const SIZE = { s: [10, 8], m: [13, 9], l: [16, 11], x: [20, 14] };

export class Maze {
  /** ex[y][x] — ребро справа от клетки (x−1): вертикальная стена на линии x; ey — горизонтальная на линии y. 0 — проход, 1 — стена, 2 — дверь, 3 — пролом в стене: порог полметра, его перепрыгивают. */
  constructor(seed, size = 'm') { for (let k = 0; ; k++) { this.seed = seed + k * 100003; this.size = size; this.build(rng(seed * 7919 + k), size); if (!this.whole()) continue; this.solids(); this.grid(); this.fl = new Map(); if (this.sound()) break; } this.seed = seed; }
  build(R, size) {
    const [W, D] = SIZE[size] || SIZE.m; this.W = W; this.D = D; const N = W * D, room = this.room = new Int16Array(N).fill(-1), id = (x, y) => y * W + x, twin = (i) => N - 1 - i; this.R = R; this.rooms = [];
    // прострел: прямой коридор через всю карту — по краю, второй ряд от края или поперёк; второй такой же напротив
    const mw = W % 2 ? 3 : 2, mh = D % 2 ? 3 : 2, lk = R.i(5), row = lk === 0 || lk === 3 ? 0 : lk === 4 && D < 8 ? 0 : 1, vert = lk < 3 && lk > 0 && (W - mw) / 2 > 3, col = 2 + R.i(Math.max(1, (W - mw) / 2 - 2)), lane = this.lane = new Uint8Array(N); this.lanes = vert ? [{ v: 1, i: col }, { v: 1, i: W - 1 - col }] : [{ v: 0, i: row }, { v: 0, i: D - 1 - row }]; for (const q of this.lanes) for (let i = 0; i < (q.v ? D : W); i++) lane[q.v ? id(q.i, i) : id(i, q.i)] = 1;
    const put = (x, y, w, h) => { const l = []; for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) { if (i < 0 || j < 0 || i >= W || j >= D) return false; l.push(id(i, j)); } if (l.some((i) => room[i] >= 0 || lane[i])) return false; const n = this.rooms.length; l.forEach((i) => { room[i] = n; }); this.rooms.push({ x, y, w, h, l }); return true; };
    // комнаты появления — у противоположных углов, посередине — общий зал
    const y0 = vert ? 0 : row + 1; put(0, y0 + R.i(D - 1 - 2 * y0), 2, 2); { const a = this.rooms[0]; put(W - a.x - a.w, D - a.y - a.h, a.w, a.h); } put((W - mw) / 2, (D - mh) / 2, mw, mh);
    for (let t = 0, n = 0; t < 160 && n < W * D / 26; t++) { const w = 2 + R.i(2), h = 2 + R.i(2), x = R.i(W - w + 1), y = R.i(D - h + 1), x2 = W - x - w, y2 = D - y - h, near = (a, b, c, d) => { for (let j = b - 1; j <= b + d; j++) for (let i = a - 1; i <= a + c; i++) if (i >= 0 && j >= 0 && i < W && j < D && room[id(i, j)] >= 0) return true; return false; }; if (Math.abs(x - x2) <= w && Math.abs(y - y2) <= h || near(x, y, w, h)) continue; if (put(x, y, w, h)) { put(x2, y2, w, h); n++; } }
    const ex = this.ex = Array.from({ length: D }, () => new Uint8Array(W + 1).fill(1)), ey = this.ey = Array.from({ length: D + 1 }, () => new Uint8Array(W).fill(1));
    const E = []; for (let y = 0; y < D; y++) for (let x = 0; x < W; x++) { if (x + 1 < W) E.push([id(x, y), id(x + 1, y)]); if (y + 1 < D) E.push([id(x, y), id(x, y + 1)]); }
    const open = (a, b, v) => { if (a > b) [a, b] = [b, a]; const x = a % W, y = a / W | 0; if (b === a + 1) ex[y][x + 1] = v; else ey[y + 1][x] = v; }, both = (a, b, v) => { open(a, b, v); open(twin(a), twin(b), v); };
    const up = Int32Array.from({ length: N }, (_, i) => i), find = (i) => { while (up[i] !== i) i = up[i] = up[up[i]]; return i; }; for (const [a, b] of E) if (room[a] >= 0 && room[a] === room[b]) { open(a, b, 0); up[find(a)] = find(b); }
    for (const q of this.lanes) for (let i = 0; i + 1 < (q.v ? D : W); i++) { const a = q.v ? id(q.i, i) : id(i, q.i), b = q.v ? id(q.i, i + 1) : id(i + 1, q.i); open(a, b, 0); up[find(a)] = find(b); }
    for (let i = E.length - 1; i > 0; i--) { const j = R.i(i + 1); [E[i], E[j]] = [E[j], E[i]]; }
    const doors = {}, kind = (a, b) => (room[a] < 0 && room[b] < 0 ? 0 : 2), cnt = (a, b) => { for (const i of [a, b]) if (room[i] >= 0) doors[room[i]] = (doors[room[i]] || 0) + 1; };
    for (const [a, b] of E) { if (room[a] >= 0 && room[a] === room[b]) continue; if (find(a) !== find(b)) { both(a, b, kind(a, b)); up[find(a)] = find(b); up[find(twin(a))] = find(twin(b)); cnt(a, b); cnt(twin(a), twin(b)); } }
    // лишние проходы: у каждого места несколько выходов, тупиков почти нет
    for (const [a, b] of E) { if (room[a] >= 0 && room[a] === room[b] || lane[a] && lane[b] && this.gate(a, b) === 0) continue; const k = kind(a, b), few = k === 2 ? Math.max(room[a] >= 0 ? 0 : 9, 0) || Math.min(...[a, b].filter((i) => room[i] >= 0).map((i) => doors[room[i]] || 0)) : 0; if (k === 2 ? few < 3 && R() < 0.5 : R() < 0.24) { both(a, b, k); if (k === 2) { cnt(a, b); cnt(twin(a), twin(b)); } } }
    // проломы от взрывов: между комнатами и из комнаты в коридор
    let hole = Math.max(2, Math.round(N / 45)); for (const [a, b] of E) { if (!hole) break; if (this.gate(a, b) !== 1 || room[a] < 0 && room[b] < 0 || room[a] === 0 || room[a] === 1 || room[b] === 0 || room[b] === 1 || R() < 0.45) continue; both(a, b, 3); hole--; }
  }
  whole() { const s = this.flood(0); return s.every((d) => d < 999) && this.rooms.length >= 5; }
  /** Ящики не перегородили ни одного места. */
  sound() { if (this.spawns.some((l) => l.length < 4)) return false; const d = this.field(...this.spawns[0][0]), n = this.gw; let bad = 0; for (let i = 0; i < d.length; i++) if (this.gf[i] && d[i] === 9999) bad++; if (bad > 90) return false; this.ok = d; for (let c = 0; c < this.W * this.D; c++) { const x = c % this.W * 6, y = (c / this.W | 0) * 6; let ok = false; for (let j = 0; j < 6 && !ok; j++) for (let i = 0; i < 6; i++) if (d[(y + j) * n + x + i] < 9999) { ok = true; break; } if (!ok) return false; } return true; }
  gate(a, b) { const W = this.W; if (a > b) [a, b] = [b, a]; const x = a % W, y = a / W | 0; return b === a + 1 && x + 1 < W ? this.ex[y][x + 1] : b === a + W ? this.ey[y + 1][x] : 1; }
  next(i) { const W = this.W, x = i % W, y = i / W | 0, l = []; if (x > 0 && this.ex[y][x] % 2 === 0) l.push(i - 1); if (x + 1 < W && this.ex[y][x + 1] % 2 === 0) l.push(i + 1); if (y > 0 && this.ey[y][x] % 2 === 0) l.push(i - W); if (y + 1 < this.D && this.ey[y + 1][x] % 2 === 0) l.push(i + W); return l; }
  /** Сколько клеток идти до i из каждой. */
  flood(i) { const d = new Int16Array(this.W * this.D).fill(999), q = [i]; d[i] = 0; for (let h = 0; h < q.length; h++) for (const n of this.next(q[h])) if (d[n] === 999) { d[n] = d[q[h]] + 1; q.push(n); } return d; }
  cell(x, y) { return Math.max(0, Math.min(this.D - 1, Math.floor(y / C))) * this.W + Math.max(0, Math.min(this.W - 1, Math.floor(x / C))); }
  mid(i) { return [(i % this.W + 0.5) * C, ((i / this.W | 0) + 0.5) * C]; }
  /** Мелкая сетка путей, шаг 0,5 м: где может пройти человек. */
  grid() { const n = this.gw = this.W * 6, m = this.gh = this.D * 6, g = this.gf = new Uint8Array(n * m); for (let y = 0; y < m; y++) for (let x = 0; x < n; x++) g[y * n + x] = this.free(x / 2 + 0.25, y / 2 + 0.25, 0.4) ? 1 : 0; }
  node(x, y) { const n = this.gw, m = this.gh, gx = Math.max(0, Math.min(n - 1, Math.floor(x * 2))), gy = Math.max(0, Math.min(m - 1, Math.floor(y * 2))); let b = gy * n + gx; if (this.gf[b]) return b; let w = 1e9, r = b; for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) { const a = gx + i, c = gy + j; if (a < 0 || c < 0 || a >= n || c >= m || !this.gf[c * n + a]) continue; const px = a / 2 + 0.25, py = c / 2 + 0.25, d = Math.hypot(px - x, py - y) + (this.clear(x, y, px, py) ? 0 : 3); if (d < w && this.cell(a / 2 + 0.25, c / 2 + 0.25) === this.cell(x, y)) { w = d; r = c * n + a; } } return r; }
  /** Расстояния до цели из каждой точки сетки; последние поля хранятся: за одной целью часто идут несколько преследователей. */
  field(x, y) { const t = this.node(x, y), L = this.fl = this.fl || new Map(); let d = L.get(t); if (d) return d; const n = this.gw, m = this.gh, g = this.gf, q = new Int32Array(n * m); d = new Int16Array(n * m).fill(9999); d[t] = 0; q[0] = t; for (let h = 0, e = 1; h < e; h++) { const c = q[h], cx = c % n, k = d[c] + 1; const go = (z) => { if (g[z] && d[z] === 9999) { d[z] = k; q[e++] = z; } }; if (cx > 0) go(c - 1); if (cx < n - 1) go(c + 1); if (c >= n) go(c - n); if (c < n * (m - 1)) go(c + n); } if (L.size > 40) L.delete(L.keys().next().value); L.set(t, d); return d; }
  clear(x0, y0, x1, y1) { for (let i = 1; i <= 4; i++) if (!this.free(x0 + (x1 - x0) * i / 4, y0 + (y1 - y0) * i / 4, 0.3)) return false; return true; }
  line(x0, y0, x1, y1) { const l = Math.hypot(x1 - x0, y1 - y0), k = Math.ceil(l / 0.2); for (let i = 1; i <= k; i++) if (!this.free(x0 + (x1 - x0) * i / k, y0 + (y1 - y0) * i / k, 0.36)) return false; return true; }
  /** Куда шагнуть, чтобы прийти к цели: самая далёкая точка пути, до которой можно дойти по прямой. */
  toward(x, y, tx, ty) { if (Math.hypot(tx - x, ty - y) < 6 && this.line(x, y, tx, ty)) return [tx, ty]; const d = this.field(tx, ty), n = this.gw; let c = this.node(x, y), b = null; for (let k = 0; k < 14; k++) { let w = d[c], z = -1; for (const e of k % 2 ? [n, -n, 1, -1] : [1, -1, n, -n]) if (c + e >= 0 && c + e < d.length && d[c + e] < w) { w = d[c + e]; z = c + e; } if (z < 0) break; c = z; const px = c % n / 2 + 0.25, py = (c / n | 0) / 2 + 0.25; if (!b || this.line(x, y, px, py)) b = [px, py]; else if (k > 3) break; } return b || [tx, ty]; }
  steps(x, y, tx, ty) { return this.field(tx, ty)[this.node(x, y)] / 2; }

  /** Всё твёрдое: ящики {x0,y0,z0,x1,y1,z1,k}. k: wall, lint — над дверью, crate, barrel, pillar. */
  solids() {
    this.holes = []; const S = this.S = [], W = this.W, D = this.D, R = rng(this.seed * 31 + 5); this.B = Array.from({ length: W * D }, () => []);
    const add = (x0, y0, z0, x1, y1, z1, k, o = {}) => { const s = { x0, y0, z0, x1, y1, z1, k, ...o }; S.push(s); for (let j = Math.max(0, Math.floor((y0 - 0.02) / C)); j <= Math.min(D - 1, Math.floor((y1 + 0.02) / C)); j++) for (let i = Math.max(0, Math.floor((x0 - 0.02) / C)); i <= Math.min(W - 1, Math.floor((x1 + 0.02) / C)); i++) this.B[j * W + i].push(s); return s; };
    const wall = (a, b, l, vert, v) => { const seg = (p, q, z0, z1, k) => (vert ? add(l - TH, p, z0, l + TH, q, z1, k) : add(p, l - TH, z0, q, l + TH, z1, k)); if (v === 1) seg(a - TH, b + TH, 0, H, 'wall'); else if (v === 2) { const m = (a + b) / 2; seg(a - TH, m - DOOR, 0, H, 'wall'); seg(m + DOOR, b + TH, 0, H, 'wall'); seg(m - DOOR, m + DOOR, DH, H, 'lint'); } else if (v === 3) { const m = (a + b) / 2; seg(a - TH, m - HW, 0, H, 'wall'); seg(m + HW, b + TH, 0, H, 'wall'); seg(m - HW, m + HW, 0, HB, 'sill'); seg(m - HW, m + HW, HT, H, 'over'); this.holes.push({ x: vert ? l : m, y: vert ? m : l, v: vert }); } };
    for (let y = 0; y < D; y++) for (let x = 0; x <= W; x++) wall(y * C, (y + 1) * C, x * C, true, this.ex[y][x]); for (let y = 0; y <= D; y++) for (let x = 0; x < W; x++) wall(x * C, (x + 1) * C, y * C, false, this.ey[y][x]);
    // укрытия в комнатах, одинаковые у обеих команд
    const LX = W * C, LY = D * C, two = (x, y, w, d, h, k, o) => { add(x - w / 2, y - d / 2, 0, x + w / 2, y + d / 2, h, k, o); if (Math.abs(x - LX / 2) + Math.abs(y - LY / 2) > 0.5) add(LX - x - w / 2, LY - y - d / 2, 0, LX - x + w / 2, LY - y + d / 2, h, k, o); };
    this.rooms.forEach((r, n) => { if (n !== 0 && n !== 2 && (n < 3 || n % 2 === 0)) return; const cx = (r.x + r.w / 2) * C, cy = (r.y + r.h / 2) * C, sp = n === 0; if (n === 2) { two(cx, cy, 0.9, 0.9, H, 'pillar'); two(cx + 2.3, cy + 1.2, 1.1, 1.1, 1.1, 'crate'); two(cx - 1.4, cy + 2.6, 1.1, 1.1, 1.1, 'crate'); return; } if (sp) { two(cx + (r.w * C / 2 - 1.2), cy + R.r(-0.4, 0.4), 1.1, 1.1, 1.1, 'crate'); return; }
      const m = 1 + R.i(3); for (let i = 0; i < m; i++) { const x = cx + R.r(-1, 1) * (r.w * C / 2 - 1.9), y = cy + R.r(-1, 1) * (r.h * C / 2 - 1.9), q = R(); if (S.some((s) => s.k !== 'wall' && s.k !== 'lint' && x + 1.4 > s.x0 && x - 1.4 < s.x1 && y + 1.4 > s.y0 && y - 1.4 < s.y1)) continue; if (i && q < 0.8) continue; if (q < 0.55) { two(x, y, 1.1, 1.1, 1.1, 'crate'); if (R() < 0.35) two(x + 0.15, y - 0.1, 0.7, 0.7, 1.8, 'crate', { z0: 1.1 }); } else if (q < 0.8) two(x, y, 0.62, 0.62, 0.92, 'barrel'); else two(x, y, 0.7, 0.7, H, 'pillar'); } });
    for (const s of S) if (s.k === 'crate' && s.z1 === 1.8) s.z0 = 1.1;
    // на концах прострела — ящик: за ним или на нём удобно стрелку
    { const q = this.lanes[0], f = R.i(2) ? 1 : -1, c = (q.i + 0.5) * C + f * 0.85; if (q.v) { two(c, 2.1, 1.1, 1.1, 1.1, 'crate'); two(c, D * C - 2.1, 1.1, 1.1, 1.1, 'crate'); } else { two(2.1, c, 1.1, 1.1, 1.1, 'crate'); two(W * C - 2.1, c, 1.1, 1.1, 1.1, 'crate'); } }
    for (const s of S) if (s.k === 'crate' || s.k === 'barrel') s.soft = 1; furnish(this, add, rng(this.seed * 53 + 9));
    // лампы: в каждой комнате и через клетку в коридорах; часть не горит — там нужен фонарик
    this.lamps = []; const lamp = (x, y, c, p, n) => { this.lamps.push({ x, y, z: H - 0.08, c, p, n }); }; const warm = [1, 0.78, 0.5], cold = [0.72, 0.88, 1], green = [0.75, 1, 0.8], red = [1, 0.16, 0.1];
    this.rooms.forEach((r, n) => { const c = n < 2 ? cold : [warm, cold, green, warm][(n + this.seed) % 4], big = r.w * r.h > 5; if (big) for (const s of [-1, 1]) lamp((r.x + r.w / 2) * C + (r.w >= r.h ? s * C * 0.75 : 0), (r.y + r.h / 2) * C + (r.w >= r.h ? 0 : s * C * 0.75), c, 5.2, n); else lamp((r.x + r.w / 2) * C, (r.y + r.h / 2) * C, c, 7, n); });
    const N = W * D; for (let i = 0; i < N; i++) if (this.room[i] < 0) { const j = Math.min(i, N - 1 - i), q = rng(j * 977 + this.seed)(), x = i % W, y = i / W | 0; if ((x + y) % 2 && q < 0.8) { const [a, b] = this.mid(i); lamp(a, b, q < 0.13 ? red : q < 0.45 ? warm : cold, q < 0.13 ? 3.2 : 3.6, -1); } }
    for (const l of this.lamps) { const c = this.cell(l.x, l.y); l.v = l.n < 0 && this.next(c).includes(c + W); }
    // места появления
    this.spawns = [0, 1].map((t) => { const r = this.rooms[t], l = []; for (const i of r.l) { const [a, b] = this.mid(i); for (const q of [-0.62, 0.62]) if (this.free(a + q, b + q * 0.5, 0.45)) l.push([a + q, b + q * 0.5]); } return l; });
  }
  free(x, y, r) { return !this.near(x, y).some((s) => s.k !== 'lint' && s.k !== 'over' && x + r > s.x0 && x - r < s.x1 && y + r > s.y0 && y - r < s.y1); }
  near(x, y) { return this.B[this.cell(x, y)]; }
  /** Луч: расстояние до твёрдого и нормаль; r — запас. Идёт по клеткам, проверяет только их содержимое. thru — пуля: мебель, ящики и бочки её не держат. */
  ray(o, d, max = 60, thru = false) {
    let best = max, n = null, hit = null; const L = Math.hypot(d[0], d[1]) || 1e-9; if (d[2] < -1e-6) { const t = -o[2] / d[2]; if (t < best) { best = t; n = [0, 0, 1]; hit = 'floor'; } } else if (d[2] > 1e-6) { const t = (H - o[2]) / d[2]; if (t < best) { best = t; n = [0, 0, -1]; hit = 'ceil'; } }
    let x = Math.floor(o[0] / C), y = Math.floor(o[1] / C); const sx = d[0] > 0 ? 1 : -1, sy = d[1] > 0 ? 1 : -1; let tx = d[0] ? ((x + (sx > 0 ? 1 : 0)) * C - o[0]) / d[0] : 1e9, ty = d[1] ? ((y + (sy > 0 ? 1 : 0)) * C - o[1]) / d[1] : 1e9; const dx = d[0] ? C / Math.abs(d[0]) : 1e9, dy = d[1] ? C / Math.abs(d[1]) : 1e9; let at = 0;
    while (at < best && x >= 0 && y >= 0 && x < this.W && y < this.D) {
      for (const s of this.B[y * this.W + x]) { if (thru && s.soft) continue; let a = 0, b = best, ax = -1; const lo = [s.x0, s.y0, s.z0], hi = [s.x1, s.y1, s.z1]; for (let i = 0; i < 3; i++) { if (Math.abs(d[i]) < 1e-9) { if (o[i] < lo[i] || o[i] > hi[i]) { a = 1e9; break; } continue; } let p = (lo[i] - o[i]) / d[i], q = (hi[i] - o[i]) / d[i]; if (p > q) [p, q] = [q, p]; if (p > a) { a = p; ax = i; } if (q < b) b = q; if (a > b) break; } if (a <= b && a < best && ax >= 0) { best = a; n = [0, 0, 0]; n[ax] = d[ax] > 0 ? -1 : 1; hit = s.k; } }
      if (tx < ty) { at = tx; tx += dx; x += sx; } else { at = ty; ty += dy; y += sy; } }
    void L; return { t: best, n, k: hit }; }
  sees(a, b, thru) { const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(...d); return l < 0.01 || this.ray(a, d.map((v) => v / l), l, thru).t >= l - 0.02; }

  /** Движение тела: b = {x,y,z,vx,vy,vz,h,r,ground}. Столкновения — выталкиванием из ящиков, на низкое можно встать. */
  move(b, dt) {
    const steps = Math.max(1, Math.ceil(Math.hypot(b.vx, b.vy) * dt / 0.12)), q = dt / steps; b.hitWall = false;
    for (let i = 0; i < steps; i++) { b.x += b.vx * q; b.y += b.vy * q; for (let it = 0; it < 2; it++) for (const s of this.near(b.x, b.y)) { if (s.z1 <= b.z + 0.32 || s.z0 >= b.z + b.h) continue; const cx = Math.max(s.x0, Math.min(b.x, s.x1)), cy = Math.max(s.y0, Math.min(b.y, s.y1)); let dx = b.x - cx, dy = b.y - cy; const l = Math.hypot(dx, dy); if (l >= b.r) continue; b.hitWall = true; if (l > 1e-5) { b.x = cx + dx / l * b.r; b.y = cy + dy / l * b.r; } else { const m = [b.x - s.x0, s.x1 - b.x, b.y - s.y0, s.y1 - b.y], k = m.indexOf(Math.min(...m)); if (k === 0) b.x = s.x0 - b.r; else if (k === 1) b.x = s.x1 + b.r; else if (k === 2) b.y = s.y0 - b.r; else b.y = s.y1 + b.r; } } }
    b.x = Math.max(b.r + TH, Math.min(this.W * C - b.r - TH, b.x)); b.y = Math.max(b.r + TH, Math.min(this.D * C - b.r - TH, b.y));
    b.vz -= G * dt; b.z += (b.vz + G * dt / 2) * dt; let fl = 0, top = H; for (const s of this.near(b.x, b.y)) if (b.x + b.r * 0.7 > s.x0 && b.x - b.r * 0.7 < s.x1 && b.y + b.r * 0.7 > s.y0 && b.y - b.r * 0.7 < s.y1) { if (s.z1 <= b.z + 0.34) fl = Math.max(fl, s.z1); else if (s.z0 > b.z + 0.5) top = Math.min(top, s.z0); }
    for (const m of this.mov) if (m.h <= b.z + 0.2 && Math.abs(m.x - b.x) < 0.33 && Math.abs(m.y - b.y) < 0.33) fl = Math.max(fl, m.h);
    if (b.z + b.h > top) { b.z = Math.max(fl, top - b.h); if (b.vz > 0) b.vz = 0; } b.ground = false; if (b.z <= fl + 0.001) { b.fell = b.vz < -2 ? -b.vz : 0; b.z = fl; b.vz = 0; b.ground = true; }
  }
  /** Стулья и тумбочки не мешают идти: тот, кто идёт (b), отодвигает их по полу. Возвращает сдвинутые. */
  nudge(b, r = 0.3) { let l = null; if (b.z > 0.2) return l; for (const m of this.mov) { const dx = m.x - b.x, dy = m.y - b.y, d = Math.hypot(dx, dy), q = r + 0.24; if (d >= q) continue; const k = (q - d + 0.01) / (d || 1), ux = d > 0.01 ? dx * k : q, uy = d > 0.01 ? dy * k : 0, go = (x, y) => { if (!this.free(x, y, 0.22) || this.cell(x, y) !== this.cell(m.x, m.y) && !this.sees([m.x, m.y, 0.3], [x, y, 0.3])) return false; m.dx = x - m.x; m.dy = y - m.y; m.x = x; m.y = y; m.a += (m.dx - m.dy) * 0.6; return true; }; if (go(m.x + ux, m.y + uy) || go(m.x + ux, m.y) || go(m.x, m.y + uy)) { m.off = 1; (l = l || []).push(m); } } return l; }
  /** Лампа, в которую попал луч: номер и расстояние. off — разбитые. */
  lampHit(o, d, max, off) { let b = null; this.lamps.forEach((l, i) => { if (off && off.has(i)) return; const t = d[2] > 0.02 ? (l.z - 0.02 - o[2]) / d[2] : -1; if (t <= 0 || t > max + 0.12 || b && t > b.t) return; const x = Math.abs(o[0] + d[0] * t - l.x), y = Math.abs(o[1] + d[1] * t - l.y); if (l.v ? x < 0.17 && y < 0.6 : x < 0.6 && y < 0.17) b = { i, t }; }); return b; }
  /** Случайное место подальше от всех точек из списка. */
  spot(pts, far, R = Math.random) { let b = null, m = -1; for (let i = 0; i < 24; i++) { const [cx, cy] = this.mid(Math.floor(R() * this.W * this.D)), x = cx + (R() - 0.5) * 1.2, y = cy + (R() - 0.5) * 1.2; if (!this.free(x, y, 0.5) || this.ok && this.ok[this.node(x, y)] === 9999) continue; const d = pts.reduce((q, p) => Math.min(q, Math.hypot(p[0] - x, p[1] - y)), 99); if (d > far) return [x, y]; if (d > m) { m = d; b = [x, y]; } } return b || this.mid(0); }
}
