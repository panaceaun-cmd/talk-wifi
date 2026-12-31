/* Движения рук от первого лица: правая держит рукоять и передёргивает затвор, левая лежит на цевье, меняет магазин, заряжает арбалет, ракету и подствольник, бросает гранату.
   Всё считается по времени перезарядки 0…1, поэтому рука и деталь всегда вместе. Мир здесь — камера: x вправо, y вверх, −z вперёд, сантиметры. */
import * as T from 'three'; import { Hand, facing, loadHands, ready } from './hand3d.js';
const V = (...a) => new T.Vector3(...a), ease = (t) => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t)), ONE = V(1, 1, 1);
/** Где у позы середина того, что держат (кисть, правая). */
const HOLD = { fist: V(0, -2.7, -6.9), trig: V(0, -2.7, -6.9), mag: V(0, -3.0, -7.6), cup: V(0, -3.5, -7.4), pinch: V(-3.4, -6.0, -9.6), ball: V(-0.6, -5.5, -8.2), open: V(0, -2, -8) };
const q = facing, G = (x, y, z, tilt) => ({ at: V(x, y, z), q: q([0.12, -Math.sin(tilt), -Math.cos(tilt)], [-1, 0, 0.1]), pose: 'trig' });
const UNDER = q([0.82, 0.28, -0.5], [0.1, 1, 0.12]), SIDE = q([0.28, 0.06, -1], [1, 0.1, 0.24]), OVER = q([0.42, 0.74, -0.52], [0.78, -0.6, -0.12]), UP = q([0.72, 0.12, -0.68], [-0.05, 1, 0.1]), KNOB = q([-0.45, 0.1, -0.9], [-0.55, -0.8, -0.1]);
/* r — правая на рукояти; l — левая в покое; m — как левая держит магазин (точка в осях магазина); k — кто взводит: left — левая сверху, knob — правая за рукоятку затвора */
const HANDS = {
  pistol: { r: G(0, -5.6, 6.2, 0.3), m: { at: V(0, -11.6, 8.6), q: SIDE, pose: 'mag' }, k: { left: V(0.2, 0.6, 1.6) } },
  rifle: { r: G(0, -7.4, 6.2, 0.34), l: { at: V(0, -1.0, -26), q: UNDER, pose: 'cup' }, lgl: { at: V(0, -5.4, -21), q: UNDER, pose: 'cup' }, m: { at: V(0, -14.5, -10.4), q: SIDE, pose: 'mag' }, k: { left: V(0.2, 0.6, -5) } },
  sniper: { r: G(0, -7.6, 6.6, 0.34), l: { at: V(0, -2.2, -27), q: UNDER, pose: 'cup' }, m: { at: V(0, -9.2, -8.4), q: UP, pose: 'cup' }, k: { knob: 1 } },
  heavy: { r: G(0, -8.6, 7.4, 0.34), l: { at: V(0, -2.6, -29), q: UNDER, pose: 'cup' }, m: { at: V(0, -12.6, -11.4), q: SIDE, pose: 'mag' }, k: { knob: 1 } },
  flint: { r: G(0, -6.4, 9.4, 0.62) }, revolver: { r: G(0, -6.2, 8.4, 0.5) },
  bow: { r: G(0, -7.2, 6.4, 0.34), l: { at: V(0, -2.6, -17), q: UNDER, pose: 'cup' } },
  ppsh: { r: G(0, -5.6, 9.4, 0.42), l: { at: V(0, -1.6, -20.5), q: UNDER, pose: 'cup' }, m: { at: V(0, -14.2, -7.6), q: UP, pose: 'cup' }, k: { knob: 1 } },
  pkm: { r: G(0, -7.6, 5.6, 0.34), l: { at: V(0, -2.2, -26), q: UNDER, pose: 'cup' }, m: { at: V(0.8, -13.4, -11.4), q: UP, pose: 'cup' }, k: { knob: 1 } },
  ak: { r: G(0, -7.6, 6.4, 0.36), l: { at: V(0, -1.6, -23.5), q: UNDER, pose: 'cup' }, lgl: { at: V(0, -6.2, -25), q: UNDER, pose: 'cup' }, m: { at: V(0, -13.6, -11.4), q: SIDE, pose: 'mag' }, k: { knob: 1 } },
  flame: { r: G(0, -7.2, 5.4, 0.3), l: { at: V(0, -7.0, -30.4), q: SIDE, pose: 'mag' }, m: { at: V(0, -12.4, -17), q: UP, pose: 'cup' }, k: { knob: 1 } },
  paint: { r: G(0, -8.0, 6.4, 0.34), l: { at: V(0, -7.4, -11.6), q: SIDE, pose: 'mag' }, m: { at: V(5.95, 8.5, -7.4), q: OVER, pose: 'cup' }, k: { knob: 1 } },
  rocket: { r: G(0, -9.4, 4.6, 0.2), l: { at: V(0, -4.4, -12), q: UNDER, pose: 'cup' } },
  knife: { r: { at: V(0, -0.2, 6.6), q: q([-0.86, 0.3, -0.42], [0.18, 0.9, -0.3]), pose: 'fist' } } };
/* целимся: запястье опущено, предплечье уходит вниз и не закрывает обзор */
const DOWN = q([-0.05, 0.4, -0.9], [-1, 0, 0.1]);
const ELBOW = { 1: V(19, -30, 6), [-1]: V(-21, -46, -12) }, OFF = { at: V(-17, -33, -18), q: q([0.45, 0.4, -0.8], [0.7, 0.6, 0.1]), pose: 'open' };
export class Arms {
  /** v — View из guns3d.js; scene — сцена оружия. */
  constructor(v, scene) { this.v = v; this.scene = scene; this.props = {}; this.on = false; loadHands().then(() => { this.R = new Hand(1, 'trig'); this.L = new Hand(-1, 'cup'); for (const h of [this.R, this.L]) { h.matrixAutoUpdate = false; h.visible = false; scene.add(h); } }).catch((e) => console.warn('руки: ' + e)); }
  prop(k, make) { let o = this.props[k]; if (!o) { o = this.props[k] = make(); o.visible = false; this.scene.add(o); } return o; }
  /** Место кисти: держит точку at, повёрнута q; m — матрица детали, за которую держится. */
  spot(a, m, side) { const Q = a.q.clone(), P = a.at.clone(); if (m) { P.applyMatrix4(m); const r = new T.Quaternion(); m.decompose(V(), r, V()); Q.premultiply(r); } const h = HOLD[a.pose].clone(); h.x *= side; return { p: P.sub(h.applyQuaternion(Q)), q: Q, pose: a.pose }; }
  put(h, s) { h.as(s.pose); h.matrix.compose(s.p, s.q, ONE); h.matrixWorldNeedsUpdate = true; h.visible = true;
    // предплечье тянется к локтю, но запястье не ломается
    const e = ELBOW[h.side].clone().add(h.side > 0 ? V(-9, -16, -16).multiplyScalar(this.drop || 0) : V()).sub(s.p).applyQuaternion(s.q.clone().invert()); e.x *= h.side; e.normalize(); const z = V(0, 0, 1), a = z.angleTo(e); if (a > 0.62) e.lerpVectors(z, e, 0.62 / a).normalize(); h.arm.quaternion.setFromUnitVectors(z, e); }
  mixed(a, b, k) { return k <= 0 ? a : k >= 1 ? b : { p: a.p.clone().lerp(b.p, k), q: a.q.clone().slerp(b.q, k), pose: k < 0.5 ? a.pose : b.pose }; }
  /** Рукоятка затвора — самая правая точка подвижной части. */
  knob(k, slide) { const c = this.knobs = this.knobs || {}; if (c[k]) return c[k]; const s = V(), p = V(); let n = 0, m = -1e9; slide.updateMatrixWorld(true); const inv = slide.matrixWorld.clone().invert(), go = (f) => slide.traverse((o) => { const a = o.geometry && o.geometry.attributes.position; if (a) for (let i = 0; i < a.count; i++) f(p.fromBufferAttribute(a, i).applyMatrix4(o.matrixWorld).applyMatrix4(inv)); }); go((q) => { m = Math.max(m, q.x); }); go((q) => { if (q.x > m - 1) { s.add(q); n++; } }); return c[k] = s.divideScalar(n || 1); }
  /** Точки пути левой руки: [приходит, уходит, где]. */
  walk(l, t) { for (let i = 0; i < l.length; i++) { const [a, b, f] = l[i]; if (t < a) { if (!i) return f(); const p = l[i - 1], k = ease((t - p[1]) / (a - p[1])), s = this.mixed(p[2](), f(), k); s.seg = k < 0.5 ? i - 1 : i; return s; } if (t <= b) { const s = f(); s.seg = i; return s; } } return l[l.length - 1][2](); }
  frame(k, x, u, s, t, e, dt) { this.nk = s.nade === 'pnade' ? 'pnade' : '';
    if (!this.R) return; const H = HANDS[k], hide = s.scoped; for (const p in this.props) this.props[p].visible = false; if (!H || hide) { this.R.visible = this.L.visible = false; this.now = null; return; }
    const A = window.ARSENAL || {}, L = -1, g = x.matrixWorld, off = () => this.spot(OFF, null, L), M = u.mag; M.updateMatrixWorld(true); const aim = k === 'pistol' || k === 'revolver' || k === 'flint' ? ease(this.v.aim) : 0, low = H.r.pose === 'trig' ? this.mixed({ p: H.r.at, q: H.r.q, pose: 'trig' }, { p: H.r.at, q: DOWN, pose: 'trig' }, aim) : null, grip = this.spot(low ? { at: H.r.at, q: low.q, pose: 'trig' } : H.r, g, 1); this.drop = aim;
    /* ---- правая: рукоять; затвор справа — на миг отпускает её ---- */
    let r = grip; if (H.k && H.k.knob) { const o = t >= 0 ? (t - 0.72) * 5000 : e - 330, w = u.bolt ? ease((o + 230) / 200) * (1 - ease((o - 800) / 190)) : t >= 0 ? ease((t - 0.755) / 0.05) * (1 - ease((t - 0.925) / 0.05)) : 0; if (w > 0) r = this.mixed(grip, this.spot({ at: this.knob(k, u.slide), q: KNOB, pose: 'pinch' }, u.slide.matrixWorld, 1), w); } this.put(this.R, r);
    /* ---- левая ---- */
    const gl = (k === 'rifle' || k === 'ak') && s.arms && s.arms.gl, O = k === 'ak' ? [-0.8, -5] : [0, 0], rest = () => (H.l ? this.spot(gl ? H.lgl : H.l, g, L) : off()), at = (a, m = g) => () => this.spot(a, m, L), P = (o) => { o.visible = true; return o; }; let l;
    const th = s.now - (s.nadeAt === undefined ? -1e9 : s.nadeAt), gt = (s.now - (s.glAt === undefined ? -1e9 : s.glAt)) / 1000;
    if (th >= 0 && th < 660) l = this.toss(th, off);
    else if (gl && gt >= 0 && gt < 1.45 && t < 0) { const o = this.prop('shell', () => this.v.shell()), z = gt < 0.62 ? 0 : 1 - ease((gt - 0.62) / 0.36), pos = V(0, -4.6 + O[0] - z * 5, -34 + O[1] - z * 13 + (gt > 0.98 ? 8 : 0)); l = this.walk([[0, 0.14, rest], [0.4, 0.5, off], [0.7, 1.02, at({ at: V(0, 0, 1.2), q: SIDE, pose: 'pinch' }, new T.Matrix4().multiplyMatrices(g, new T.Matrix4().setPosition(pos)))], [1.34, 1.45, rest]], gt); if (gt > 0.5 && gt < 1.0) { P(o); o.position.copy(pos).applyMatrix4(g); o.quaternion.setFromRotationMatrix(g); if (l.seg === 1) o.position.add(l.p).sub(at({ at: V(0, 0, 1.2), q: SIDE, pose: 'pinch' }, new T.Matrix4().multiplyMatrices(g, new T.Matrix4().setPosition(pos)))().p); } }
    else if (t < 0) l = rest();
    else if (u.bow) { const on = ease((t - 0.25) / 0.45), z = -21 + 18.4 * on; l = this.walk([[0, 0.05, rest], [0.2, 0.7, at({ at: V(-0.6, 0.6, z), q: OVER, pose: 'cup' })], [0.745, 0.75, at({ at: V(-9, -13, 2), q: OVER, pose: 'pinch' })], [0.79, 0.965, at({ at: V(0, 0.9, -11), q: OVER, pose: 'pinch' }, M.matrixWorld)], [1, 1, rest]], t); }
    else if (u.rocket) l = this.walk([[0, 0.06, rest], [0.3, 0.4, off], [0.44, 0.66, at({ at: V(0, -0.4, -36), q: UNDER, pose: 'cup' }, M.matrixWorld)], [0.76, 0.86, at({ at: V(-3, 1, 2), q: OVER, pose: 'pinch' })], [1, 1, rest]], t);
    else if (u.revolver) { const n = (t - 0.14) / 0.112, i = Math.floor(n), f = n - i, inn = n >= 0 && n < 6 ? Math.sin(Math.min(1, f * 1.15) * Math.PI) : 0, c = this.prop('round', () => this.v.brass44()), a = { at: V(-1.4 - 6 * (1 - inn), -0.9 - 9 * (1 - inn), 8.4 + 3 * (1 - inn)), q: q([0.5, 0.35, -0.8], [0.8, 0.1, 0.5]), pose: 'pinch' }; l = this.walk([[0, 0.02, off], [0.13, 0.83, at(a)], [1, 1, off]], t); if (n > 0 && n < 6 && f < 0.5) { P(c).position.copy(a.at).add(V(0.4, 0.3, -1)).applyMatrix4(g); c.quaternion.setFromRotationMatrix(g); } }
    else if (u.flint) { const horn = this.prop('horn', () => this.v.horn()), pour = ease((t - 0.05) / 0.03) * (1 - ease((t - 0.27) / 0.03)), a = { at: V(-1.6, 5.4 + 1.4 * Math.sin(s.now / 160), -23.5), q: OVER, pose: 'cup' }; l = this.walk([[0, 0.02, off], [0.08, 0.27, at(a)], [0.315, 0.86, at({ at: V(0, 0, -20.5), q: SIDE, pose: 'pinch' }, M.matrixWorld)], [0.91, 0.955, at({ at: V(1.6, 3.4, 3.2), q: OVER, pose: 'pinch' })], [1, 1, off]], t); if (pour > 0.01) { P(horn).position.copy(a.at).applyMatrix4(g); horn.quaternion.setFromRotationMatrix(g); horn.rotateX(-0.9); horn.scale.setScalar(pour); } }
    else { const mg = { at: H.m.at, q: H.m.q, pose: H.m.pose }, back = u.slide.position.z, seq = [[0, 0.03, rest], [0.12, 0.735, at(mg, M.matrixWorld)]]; if (H.k.left) seq.push([0.79, 0.9, at({ at: H.k.left.clone().add(V(0, 0, back)), q: OVER, pose: 'cup' })]); seq.push([1, 1, rest]); l = this.walk(seq, t); }
    this.put(this.L, l); this.now = l;
  }
  /** Бросок: замах у плеча, рывок вперёд, граната уходит на 260-й мс, кисть раскрывается. */
  toss(ms, off) { const o = this.prop('nade' + (this.nk || ''), () => this.v.nadeModel(this.nk)), K = [[0, -17, -28, -26, 0.5], [110, -13, -8.5, -27, 1.35], [180, -10.5, -3.4, -31, 1.2], [262, -4.2, 1.4, -42, 0.45], [360, -2.6, -5.0, -46, 0.0], [660, -12, -38, -36, 0.1]]; let i = 0; while (i < K.length - 2 && ms > K[i + 1][0]) i++; const a = K[i], b = K[i + 1], t = (ms - a[0]) / (b[0] - a[0]), f = i === 0 ? ease(t) : i === 2 ? t : i === 4 ? t * t : t, m = (n) => a[n] + (b[n] - a[n]) * f, w = m(4), Q = q([0.2, Math.sin(w), -Math.cos(w)], [0.3, -Math.cos(w), -Math.sin(w)]), s = this.spot({ at: V(m(1), m(2), m(3)), q: Q, pose: ms < 255 ? 'ball' : 'open' }, null, -1); if (ms < 255) { o.visible = true; o.position.set(m(1), m(2), m(3)); o.quaternion.copy(Q); o.rotateX(0.5); o.scale.setScalar(1); } void off; return s; }
}
export { ready };
