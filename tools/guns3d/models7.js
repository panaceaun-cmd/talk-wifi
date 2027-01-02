/* Прицелы на планку: коллиматор (красная точка на стекле) и короткая оптика ×2. Сантиметры, дуло в −Z; y = 0 — верх планки. userData.y — высота линии прицеливания. */
import * as T from 'three'; import { box, loft, Part, sec, turn } from './kit.js';
const move = (g, x = 0, y = 0, z = 0) => { g.translate(x, y, z); return g; };
/** Крепление: зажим на планку с винтом. */
const clamp = (p, z0, z1) => { p.add('alu', box(-1.25, 1.25, -0.5, 0.45, z0, z1, 0.14)); p.add('steel', move(turn([[0, 0.42], [0.5, 0.5], [0.8, 0.42]], 16).rotateY(Math.PI / 2), 1.2, -0.05, (z0 + z1) / 2)); };
export function reddot(m) {
  const root = new T.Group(), p = new Part(m); clamp(p, -2.6, 2.4); p.add('poly', box(-1.3, 1.3, 0.4, 0.95, -2.7, 2.5, 0.18)); p.add('poly', loft([[0.4, sec(-1.05, 1.05, 0.9, 1.35, 0.2)], [2.3, sec(-0.95, 0.95, 0.9, 1.15, 0.12)]]));
  // рамка со скруглёнными углами и козырёк
  const s = new T.Shape(), rr = (q, w, a, b, r) => { q.moveTo(-w + r, a); q.lineTo(w - r, a); q.quadraticCurveTo(w, a, w, a + r); q.lineTo(w, b - r); q.quadraticCurveTo(w, b, w - r, b); q.lineTo(-w + r, b); q.quadraticCurveTo(-w, b, -w, b - r); q.lineTo(-w, a + r); q.quadraticCurveTo(-w, a, -w + r, a); }; rr(s, 1.55, 0.7, 3.9, 0.7); const h = new T.Path(); rr(h, 1.27, 1.0, 3.62, 0.55); s.holes.push(h);
  const g = new T.ExtrudeGeometry(s, { depth: 1.5, bevelEnabled: true, bevelSize: 0.06, bevelThickness: 0.06, bevelOffset: -0.06, bevelSegments: 2, curveSegments: 8 }); g.translate(0, 0, -2.5); p.add('poly', g); p.add('steel', move(turn([[0, 0.3], [0.22, 0.3]], 14).rotateY(-Math.PI / 2), -1.28, 0.7, 1)); root.add(p.done());
  const gl = new T.Mesh(new T.PlaneGeometry(2.54, 2.62), new T.MeshBasicMaterial({ color: 0x6fa8c8, transparent: true, opacity: 0.1, depthWrite: false, side: T.DoubleSide })); gl.position.set(0, 2.31, -1.9); root.add(gl);
  const dot = new T.Group(); for (const [r, a] of [[0.17, 0.2], [0.09, 0.4], [0.045, 1]]) { const d = new T.Mesh(new T.CircleGeometry(r, 18), new T.MeshBasicMaterial({ color: a === 1 ? 0xff5a4a : 0xff1408, transparent: true, opacity: a, blending: T.AdditiveBlending, depthWrite: false, toneMapped: false })); dot.add(d); } dot.position.set(0, 2.31, -1.86); root.add(dot); root.userData = { y: 2.31, dot }; return root;
}
export function scope2(m) {
  const root = new T.Group(), p = new Part(m), y = 2.5; for (const z of [-2.2, 1.9]) { p.add('alu', box(-1.25, 1.25, -0.5, 0.5, z - 0.6, z + 0.6, 0.12)); p.add('alu', box(-0.6, 0.6, 0.4, 1.4, z - 0.5, z + 0.5, 0.1)); p.add('alu', turn([[z - 0.55, 1.62], [z + 0.55, 1.62]], 30, 0, y)); }
  p.add('poly', turn([[-6.2, 1.86], [-6, 1.95], [-4.4, 1.95], [-3.4, 1.4], [3, 1.4], [3.8, 1.75], [5.8, 1.75], [6, 1.65]], 36, 0, y), { wear: 0 }); for (let i = 0; i < 4; i++) p.add('poly', turn([[4.1 + i * 0.4, 1.82], [4.3 + i * 0.4, 1.82]], 36, 0, y), { wear: 0 });
  p.add('steel', move(turn([[0, 0.75], [1.0, 0.75], [1.15, 0.65]], 22).rotateX(-Math.PI / 2), 0, y + 1.2, -0.3)); p.add('steel', move(turn([[0, 0.7], [0.9, 0.7], [1.05, 0.6]], 22).rotateY(Math.PI / 2), 1.2, y, -0.3)); root.add(p.done());
  for (const [z, r, a] of [[6.03, 1.5, 0], [-6.23, 1.7, Math.PI]]) { const o = new T.Mesh(new T.CircleGeometry(r, 28), new T.MeshStandardMaterial({ color: 0x0c2230, roughness: 0.08, metalness: 0.9 })); o.position.set(0, y, z); o.rotation.y = a; root.add(o); } root.userData = { y }; return root;
}
/** Куда ставится: верх планки и место вдоль ствола. */
export const SEAT = { rifle: [2.8, -1.4], ak: [2.72, -0.6], ppsh: [2.1, 5.2], pkm: [2.85, 1.6], pistol: [1.72, -3.6, 0.72], revolver: [2.1, -5.5, 0.78], flint: [1.5, -8, 0.78], bow: [2.75, -3.5] };
