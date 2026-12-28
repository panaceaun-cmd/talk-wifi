/* Процедурная геометрия и PBR-текстуры: ни одной готовой модели или картинки, всё считается при запуске. Размеры — в сантиметрах; ствол смотрит в −Z, верх +Y. */
import * as T from 'three';
import { mergeGeometries, toCreasedNormals } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

/* ---------- геометрия ---------- */
/** Прямоугольное сечение со срезанными углами: [слева снизу, справа снизу, справа сверху, слева сверху]. */
export function sec(x0, x1, y0, y1, c = 0.1) {
  const [a, b, d, e] = Array.isArray(c) ? c : [c, c, c, c];
  return [[x0 + a, y0], [x1 - b, y0], [x1, y0 + b], [x1, y1 - d], [x1 - d, y1], [x0 + e, y1], [x0, y1 - e], [x0, y0 + a]];
}
export const ring = (r, n = 24, cx = 0, cy = 0, sy = 1) => Array.from({ length: n }, (_, i) => { const a = i / n * Math.PI * 2; return [cx + Math.cos(a) * r, cy + Math.sin(a) * r * sy]; });
const shrink = (p, k) => { let cx = 0, cy = 0; p.forEach((q) => { cx += q[0] / p.length; cy += q[1] / p.length; }); const w = Math.max(...p.map((q) => Math.abs(q[0] - cx))), h = Math.max(...p.map((q) => Math.abs(q[1] - cy))); return p.map(([x, y]) => [cx + (x - cx) * (1 - k / w), cy + (y - cy) * (1 - k / h)]); };
/** Тело, натянутое на сечения: [[z, точки], …] от дула к затыльнику. */
export function loft(st, caps = true) {
  const v = [], tri = (a, b, c) => v.push(...a, ...b, ...c), P = st.map(([z, p]) => p.map(([x, y]) => [x, y, z])), n = P[0].length;
  for (let i = 0; i + 1 < P.length; i++) for (let j = 0; j < n; j++) { const k = (j + 1) % n, a = P[i][j], b = P[i][k], c = P[i + 1][k], d = P[i + 1][j]; tri(a, b, c); tri(a, c, d); }
  if (caps) { const cap = (q, flip) => { const f = T.ShapeUtils.triangulateShape(q.map((p) => new T.Vector2(p[0], p[1])), []); f.forEach(([a, b, c]) => (flip ? tri(q[a], q[c], q[b]) : tri(q[a], q[b], q[c]))); }; cap(P[0], true); cap(P[P.length - 1], false); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(v, 3)); return g;
}
/** Брусок с фасками на всех рёбрах. */
export function bar(z0, z1, s, e = 0.1) { const i = shrink(s, e); return loft([[z0, i], [z0 + e, s], [z1 - e, s], [z1, i]]); }
export const box = (x0, x1, y0, y1, z0, z1, c = 0.06) => bar(z0, z1, sec(x0, x1, y0, y1, c), Math.min(c, (z1 - z0) / 3));
/** Цилиндр вдоль ствола по точкам [z, радиус]. */
export const turn = (pts, n = 32, cx = 0, cy = 0, caps = true) => loft(pts.map(([z, r]) => [z, ring(Math.max(r, 0.001), n, cx, cy)]), caps);
/** Пластина по профилю сбоку: точки [вперёд, вверх], толщина w, фаска b, вырезы holes. */
export function plate(pts, w, b = 0.12, holes = [], x = 0, seg = 2) {
  const s = new T.Shape(); if (typeof pts === 'function') pts(s); else s.setFromPoints(pts.map((p) => new T.Vector2(p[0], p[1])));
  holes.forEach((h) => { const q = new T.Path(); if (typeof h === 'function') h(q); else q.setFromPoints(h.map((p) => new T.Vector2(p[0], p[1]))); s.holes.push(q); });
  const g = new T.ExtrudeGeometry(s, { depth: Math.max(0.01, w - 2 * b), bevelEnabled: b > 0, bevelSize: b, bevelThickness: b, bevelOffset: -b, bevelSegments: seg, curveSegments: 10 });
  g.translate(0, 0, -(w - 2 * b) / 2); g.rotateY(Math.PI / 2); g.translate(x, 0, 0); return g;
}
/** Штифт или кнопка поперёк ствола. */
export function pin(z, y, r, x0, x1, n = 18) { const g = turn([[-x1, r * 0.8], [-x1 + r * 0.2, r], [-x0 - r * 0.2, r], [-x0, r * 0.8]], n); g.rotateY(-Math.PI / 2); g.translate(0, y, z); return g; }
export const slot = (u0, u1, v0, v1) => (p) => { const r = (v1 - v0) / 2, m = (v0 + v1) / 2; p.moveTo(u0 + r, v0); p.lineTo(u1 - r, v0); p.absarc(u1 - r, m, r, -Math.PI / 2, Math.PI / 2, false); p.lineTo(u0 + r, v1); p.absarc(u0 + r, m, r, Math.PI / 2, Math.PI * 1.5, false); };
export const move = (g, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) => { if (rx) g.rotateX(rx); if (ry) g.rotateY(ry); if (rz) g.rotateZ(rz); g.translate(x, y, z); return g; };

/** Развёртка по трём осям (1 единица = 1 см), сглаживание пологих граней и потёртости на узких фасках. */
function finish(g, o) {
  g = g.index ? g.toNonIndexed() : g; for (const k of Object.keys(g.attributes)) if (k !== 'position') g.deleteAttribute(k);
  g = toCreasedNormals(g, o.crease || 0.55); const p = g.attributes.position, n = p.count, uv = new Float32Array(n * 2), col = new Float32Array(n * 3), a = new T.Vector3(), b = new T.Vector3(), c = new T.Vector3(), e1 = new T.Vector3(), e2 = new T.Vector3(), f = new T.Vector3();
  for (let i = 0; i < n; i += 3) {
    a.fromBufferAttribute(p, i); b.fromBufferAttribute(p, i + 1); c.fromBufferAttribute(p, i + 2); e1.subVectors(b, a); e2.subVectors(c, a); f.crossVectors(e1, e2); const area = f.length(), L = Math.max(e1.length(), e2.length(), b.distanceTo(c)), thin = L > 0 ? area / L : 0; f.divideScalar(area || 1);
    const ax = Math.abs(f.x), ay = Math.abs(f.y), az = Math.abs(f.z), edge = o.wear && thin < 0.17 ? o.wear : 0, off = o.off || 0;
    [a, b, c].forEach((q, k) => {
      const u = ax >= ay && ax >= az ? [q.z, q.y] : ay >= az ? [q.x + 3.3, q.z] : [q.x, q.y + 5.1]; uv[(i + k) * 2] = u[0] + off; uv[(i + k) * 2 + 1] = u[1] + off * 0.7;
      const s = Math.sin(q.z * 1.7 + q.y * 2.3) * Math.sin(q.z * 0.63 - q.x * 1.9), m = 1 + edge * Math.max(0, 0.55 + s); for (let j = 0; j < 3; j++) col[(i + k) * 3 + j] = m;
    });
  }
  g.setAttribute('uv', new T.BufferAttribute(uv, 2)); g.setAttribute('color', new T.BufferAttribute(col, 3)); return g;
}
/** Подвижная деталь: всё из одного материала склеивается в одну сетку, чтобы телефону было легко. */
export class Part {
  constructor(m) { this.m = m; this.l = {}; this.g = new T.Group(); this.n = 0; }
  add(mat, g, o = {}) { const w = { steel: 1.5, alu: 0.6, poly: 0.3, bright: 0.4, gold: 0.5, blue: 1.2, olive: 1.0 }[mat] || 0; (this.l[mat] = this.l[mat] || []).push(finish(g, { wear: o.wear === undefined ? w : o.wear, crease: o.crease, off: this.n++ * 1.37 })); return this; }
  /** Та же деталь с обеих сторон. */
  both(mat, f, o) { this.add(mat, f(1), o); const g = f(1); g.scale(-1, 1, 1); const h = g.index ? g.toNonIndexed() : g, p = h.attributes.position; for (let i = 0; i < p.count; i += 3) { const x = p.getX(i + 1), y = p.getY(i + 1), z = p.getZ(i + 1); p.setXYZ(i + 1, p.getX(i + 2), p.getY(i + 2), p.getZ(i + 2)); p.setXYZ(i + 2, x, y, z); } return this.add(mat, h, o); }
  done() { for (const k of Object.keys(this.l)) { const x = new T.Mesh(mergeGeometries(this.l[k]), this.m[k]); x.frustumCulled = false; this.g.add(x); } this.l = null; return this.g; }
}

/* ---------- текстуры ---------- */
function rng(s) { return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
/** Бесшовный шум: k ячеек на картинку, несколько октав. */
function noise(N, k, oct, seed, sx = 1, sy = 1) {
  const o = new Float32Array(N * N); let amp = 1, sum = 0; const r = rng(seed);
  for (let q = 0; q < oct; q++, k *= 2, amp *= 0.5) {
    const kx = Math.max(1, Math.round(k * sx)), ky = Math.max(1, Math.round(k * sy)), t = new Float32Array(kx * ky).map(() => r()); sum += amp;
    for (let y = 0; y < N; y++) { const v = y / N * ky, y0 = v | 0, fy = v - y0, wy = fy * fy * (3 - 2 * fy), r0 = (y0 % ky) * kx, r1 = ((y0 + 1) % ky) * kx; for (let x = 0; x < N; x++) { const u = x / N * kx, x0 = u | 0, fx = u - x0, wx = fx * fx * (3 - 2 * fx), a = x0 % kx, b = (x0 + 1) % kx; o[y * N + x] += amp * ((t[r0 + a] * (1 - wx) + t[r0 + b] * wx) * (1 - wy) + (t[r1 + a] * (1 - wx) + t[r1 + b] * wx) * wy); } }
  }
  for (let i = 0; i < o.length; i++) o[i] /= sum; return o;
}
/** Царапины: тонкие линии разной глубины. */
function scratches(N, n, seed, len, dir = 0, spread = 3.2) {
  const c = document.createElement('canvas'); c.width = c.height = N; const g = c.getContext('2d', { willReadFrequently: true }), r = rng(seed); g.lineCap = 'round';
  for (let i = 0; i < n; i++) { const a = dir + (r() - 0.5) * spread, l = len * (0.2 + r()), x = r() * N, y = r() * N, w = 0.5 + r() * 0.9; g.strokeStyle = `rgba(255,255,255,${0.12 + r() * 0.6})`; g.lineWidth = w; for (const dx of [-N, 0, N]) for (const dy of [-N, 0, N]) { g.beginPath(); g.moveTo(x + dx, y + dy); g.quadraticCurveTo(x + dx + Math.cos(a) * l * 0.5 + (r() - 0.5) * 6, y + dy + Math.sin(a) * l * 0.5, x + dx + Math.cos(a) * l, y + dy + Math.sin(a) * l); g.stroke(); } }
  const d = g.getImageData(0, 0, N, N).data, o = new Float32Array(N * N); for (let i = 0; i < o.length; i++) o[i] = d[i * 4 + 3] / 255; return o;
}
function tex(N, f, srgb, cm) {
  const d = new Uint8Array(N * N * 4); for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const i = (y * N + x) * 4, c = f(y * N + x, x, y); d[i] = c[0]; d[i + 1] = c[1]; d[i + 2] = c[2]; d[i + 3] = 255; }
  const t = new T.DataTexture(d, N, N); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(1 / cm, 1 / cm); t.magFilter = T.LinearFilter; t.minFilter = T.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; if (srgb) t.colorSpace = T.SRGBColorSpace; t.needsUpdate = true; return t;
}
const B = (v) => Math.max(0, Math.min(255, v * 255)), mix = (a, b, k) => a + (b - a) * k, step = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
/** Карта нормалей из высот. */
const normals = (N, h, k, cm) => (k *= N / 512 * 0.8, tex(N, (i, x, y) => { const dx = (h[y * N + (x + 1) % N] - h[y * N + (x + N - 1) % N]) * k, dy = (h[((y + 1) % N) * N + x] - h[((y + N - 1) % N) * N + x]) * k, l = 1 / Math.sqrt(dx * dx + dy * dy + 1); return [B(-dx * l / 2 + 0.5), B(-dy * l / 2 + 0.5), B(l / 2 + 0.5)]; }, false, cm));
/** Полный набор карт материала: цвет, шероховатость (G), металл (B), нормали. */
function pbr(N, cm, f, height, k, o = {}) {
  const s = Array.from({ length: N * N }, (_, i) => f(i)), c = tex(N, (i) => [B(s[i].c[0]), B(s[i].c[1]), B(s[i].c[2])], true, cm), rm = tex(N, (i) => [255, B(s[i].r), B(s[i].m)], false, cm);
  return new T.MeshStandardMaterial({ map: c, roughnessMap: rm, metalnessMap: rm, roughness: 1, metalness: 1, normalMap: normals(N, height, k, cm), vertexColors: true, envMapIntensity: 1, ...o });
}
export function materials(N = 512) {
  const big = noise(N, 3, 5, 11), mid = noise(N, 24, 3, 12), fine = noise(N, 128, 2, 13), scr = scratches(N, 260, 5, N * 0.16), scr2 = scratches(N, 46, 9, N * 0.3), brush = noise(N, 200, 2, 21, 0.03, 1), grain = noise(N, 90, 2, 31), z = (f) => Float32Array.from({ length: N * N }, (_, i) => f(i, i % N, (i / N) | 0));
  const M = {};
  // воронёная сталь: тёмное покрытие, местами стёрто до металла, следы пальцев
  M.steel = pbr(N, 9, (i) => { const w = Math.min(1, step(0.62, 0.8, big[i]) * step(0.45, 0.7, mid[i]) * 0.55 + scr2[i] * 0.55), v = 0.29 + (big[i] - 0.5) * 0.09 + (fine[i] - 0.5) * 0.05; return { c: [mix(v, 0.56, w), mix(v * 1.02, 0.555, w), mix(v * 1.08, 0.55, w)], r: Math.min(0.9, 0.36 + (mid[i] - 0.5) * 0.3 + big[i] * 0.12 + scr[i] * 0.1 - w * 0.08), m: 0.94 }; }, z((i) => fine[i] * 0.35 + mid[i] * 0.2 - scr[i] * 0.55 - scr2[i] * 0.7), 0.9);
  // анодированный алюминий: матовый, мелкая пескоструйная зернистость
  M.alu = pbr(N, 7, (i) => { const w = scr2[i] * 0.4, v = 0.25 + (big[i] - 0.5) * 0.07 + (grain[i] - 0.5) * 0.05; return { c: [mix(v, 0.5, w), mix(v * 1.01, 0.5, w), mix(v * 1.04, 0.51, w)], r: 0.5 + (fine[i] - 0.5) * 0.24 + (big[i] - 0.5) * 0.18, m: 0.82 }; }, z((i) => fine[i] * 0.7 - scr2[i] * 0.8), 0.45);
  // полимер: чёрный с литьевой шагренью
  M.poly = pbr(N, 5, (i) => { const v = 0.17 + (big[i] - 0.5) * 0.03 + (fine[i] - 0.5) * 0.04 + scr[i] * 0.05; return { c: [v, v, v * 1.03], r: 0.66 + (grain[i] - 0.5) * 0.25 - big[i] * 0.08, m: 0 }; }, z((i) => fine[i] * 0.8 + grain[i] * 0.25), 1.5);
  // насечка рукояти: пирамидки
  M.grip = pbr(N, 4, (i) => { const x = i % N, y = (i / N) | 0, k = N / 16, a = Math.abs(((x + y) % k) / k - 0.5) * 2, b = Math.abs(((x - y + N * 4) % k) / k - 0.5) * 2, t = 1 - Math.max(a, b), v = 0.095 + t * 0.09 + (fine[i] - 0.5) * 0.03; return { c: [v, v, v * 1.02], r: 0.78 - t * 0.12, m: 0 }; }, z((i, x, y) => { const k = N / 16, a = Math.abs(((x + y) % k) / k - 0.5) * 2, b = Math.abs(((x - y + N * 4) % k) / k - 0.5) * 2; return (1 - Math.max(a, b)) * 3 + fine[i] * 0.2; }), 1.6);
  // шлифованная сталь ствола и затвора
  M.bright = pbr(N, 6, (i) => { const v = 0.56 + (brush[i] - 0.5) * 0.18 + (big[i] - 0.5) * 0.1; return { c: [v, v * 0.985, v * 0.96], r: 0.24 + brush[i] * 0.2 + scr[i] * 0.1, m: 1 }; }, z((i) => brush[i] + scr[i] * 0.4), 0.7);
  // орех под маслом: волокна вдоль ствола
  const gr = noise(N, 70, 3, 41, 0.05, 1), fib = noise(N, 190, 2, 43, 0.04, 1); M.wood = pbr(N, 11, (i) => { const y = (i / N) | 0, w = 0.5 + 0.5 * Math.sin((y / N * 9 + big[i] * 5) * 6.283), t = w * 0.4 + gr[i] * 0.45 + (fib[i] - 0.5) * 0.5; return { c: [0.17 + t * 0.24, 0.085 + t * 0.15, 0.04 + t * 0.075], r: 0.36 + fib[i] * 0.22 + scr[i] * 0.06, m: 0 }; }, z((i) => fib[i] * 0.8 + gr[i] * 0.4 + scr2[i] * -0.2), 0.8);
  M.grip2 = pbr(N, 3, (i) => { const x = i % N, y = (i / N) | 0, k = N / 12, a = Math.abs(((x + y) % k) / k - 0.5) * 2, b = Math.abs(((x - y + N * 4) % k) / k - 0.5) * 2, t = 1 - Math.max(a, b); return { c: [0.17 + t * 0.2, 0.075 + t * 0.1, 0.032 + t * 0.04], r: 0.6 - t * 0.1, m: 0 }; }, z((i, x, y) => { const k = N / 12, a = Math.abs(((x + y) % k) / k - 0.5) * 2, b = Math.abs(((x - y + N * 4) % k) / k - 0.5) * 2; return (1 - Math.max(a, b)) * 3; }), 1.4);
  // старая латунь с патиной и синёная сталь
  M.gold = pbr(N, 6, (i) => { const t = step(0.4, 0.75, big[i]) * 0.6 + mid[i] * 0.25; return { c: [0.8 - t * 0.32, 0.6 - t * 0.3, 0.27 - t * 0.14], r: 0.26 + t * 0.35 + scr[i] * 0.12, m: 1 }; }, z((i) => mid[i] * 0.4 - scr[i] * 0.5), 0.5);
  M.blue = pbr(N, 8, (i) => { const w = scr2[i] * 0.5 + step(0.6, 0.85, big[i]) * 0.35; return { c: [mix(0.15, 0.45, w), mix(0.165, 0.43, w), mix(0.205, 0.41, w)], r: 0.3 + (mid[i] - 0.5) * 0.25 + scr[i] * 0.1, m: 0.95 }; }, z((i) => mid[i] * 0.3 - scr[i] * 0.4), 0.5);
  // краска гранаты: оливковая, со сколами до чугуна
  M.olive = pbr(N, 7, (i) => { const w = step(0.66, 0.74, big[i] * 0.5 + mid[i] * 0.5) + scr2[i] * 0.4, v = 0.9 + (mid[i] - 0.5) * 0.3; return { c: [mix(0.17 * v, 0.33, w), mix(0.19 * v, 0.32, w), mix(0.1 * v, 0.3, w)], r: mix(0.62, 0.42, w) + (fine[i] - 0.5) * 0.2, m: Math.min(1, w) * 0.8 }; }, z((i) => fine[i] * 0.9 + mid[i] * 0.5 - scr2[i] * 0.6), 1.2);
  M.lens = new T.MeshPhysicalMaterial({ color: 0x1b1038, roughness: 0.05, metalness: 0.4, envMapIntensity: 2, iridescence: 1, iridescenceIOR: 1.8, side: T.DoubleSide });
  // латунь гильз
  M.brass = pbr(256, 3, (i) => { const y = ((i / 256) | 0) * 2 * N + (i % 256) * 2, t = big[y % (N * N)]; return { c: [0.88 - t * 0.12, 0.68 - t * 0.14, 0.33 - t * 0.08], r: 0.34 + t * 0.2, m: 1 }; }, new Float32Array(65536), 0);
  M.dark = new T.MeshStandardMaterial({ color: 0x050505, roughness: 0.95, metalness: 0, vertexColors: true });
  M.glow = new T.MeshStandardMaterial({ color: 0x0b2a10, emissive: 0x57ff6a, emissiveIntensity: 1.1, roughness: 0.4, vertexColors: true });
  M.red = new T.MeshStandardMaterial({ color: 0x7a0d0a, emissive: 0xff2a18, emissiveIntensity: 0.35, roughness: 0.5, vertexColors: true });
  M.glass = new T.MeshPhysicalMaterial({ color: 0x9fc4ff, roughness: 0.02, metalness: 0, transparent: true, opacity: 0.1, envMapIntensity: 1.6, side: T.DoubleSide, depthWrite: false });
  return M;
}
