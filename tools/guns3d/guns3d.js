/* Оружие в руках для AR Дуэли: 3D поверх камеры. Подменяет drawGun() игры; если 3D на телефоне не работает или тормозит, остаётся прежний рисунок. */
import * as T from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { materials } from './kit.js';
import { pistol, rifle, round } from './models.js';
import { flint, grenade, heavy, sniper } from './models2.js';

const ease = (t) => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t)), mix = (a, b, k) => a + (b - a) * k;
/* Положение в руках: x, y, z рукояти и повороты; hip — от бедра, aim — через прицел. */
const POSE = {
  pistol: { hip: [6.2, -7.0, -27.5, 0.15, 0.165, 0.03], aim: [0, 0, -29] }, rifle: { hip: [8.6, -9.6, -25, 0.1, 0.125, 0.05], aim: [0, 0, -19.5] },
  sniper: { hip: [9.4, -11.6, -27, 0.1, 0.11, 0.05], aim: [0, 0, -20] }, heavy: { hip: [11.4, -13.6, -31, 0.1, 0.11, 0.05], aim: [0, 0, -22] }, flint: { hip: [7.4, -7.6, -34, 0.13, 0.17, 0.04], aim: [0, 0, -34] } };
/* отдача, как быстро гаснет, вспышка, свет */
const FEEL = { pistol: [1, 85, 10, 1700], rifle: [0.5, 55, 13, 1700], sniper: [1.7, 130, 20, 3000], heavy: [2.8, 190, 32, 5200], flint: [1.9, 170, 17, 2400] };
const MAKE = { pistol, rifle, sniper, heavy, flint };
class View {
  constructor(cv) {
    this.r = new T.WebGLRenderer({ canvas: cv, alpha: true, antialias: true, powerPreference: 'high-performance', failIfMajorPerformanceCaveat: !window.GUNS3D_SOFT }); const r = this.r; r.toneMapping = T.ACESFilmicToneMapping; r.setClearColor(0, 0);
    const s = this.s = new T.Scene(), pm = new T.PMREMGenerator(r); s.environment = pm.fromScene(new RoomEnvironment(), 0.03).texture; pm.dispose(); this.sun = new T.DirectionalLight(0xfff4e6, 2); this.sun.position.set(-18, 40, 22); s.add(this.sun); this.fire = new T.PointLight(0xffb45a, 0, 140, 1.4); s.add(this.fire);
    this.c = new T.PerspectiveCamera(42, 2, 1, 400); const m = this.m = materials((navigator.deviceMemory || 4) < 4 || (navigator.hardwareConcurrency || 4) < 6 ? 256 : 512); this.g = {}; this.home = {}; this.shells = [];
    this.flash = this.spark(); s.add(this.flash);
    // мир за окном камеры: гранаты летят в комнате, а не приклеены к экрану
    this.w3 = new T.Scene(); this.w3.environment = s.environment; this.wl = new T.DirectionalLight(0xfff4e6, 2.2); this.wl.position.set(1, 2, 6); this.w3.add(this.wl); this.wc = new T.PerspectiveCamera(50, 2, 0.05, 120); this.nades = []; r.autoClear = false;
    this.aim = 0; this.roll = 0; this.last = 0; this.shot = -1e9; this.ammo = -1; this.px = 0; this.slow = 0; this.n = 0;
  }
  /** Модель строится, когда понадобилась; prep строит набор заранее, по одной за раз. */
  gun(k) {
    if (this.g[k]) return this.g[k]; const g = MAKE[k](this.m), u = g.userData; if (u.stock) u.stock.visible = false; g.rotation.order = 'YXZ'; this.g[k] = g; this.home[k] = u.mag.position.clone(); this.s.add(g);
    if (u.brass) for (let i = 0; i < (k === 'rifle' ? 6 : 2); i++) { const o = round(this.m, ...u.brass); o.visible = false; o.userData = { k, t: 9 }; this.s.add(o); this.shells.push(o); }
    this.r.compile(this.s, this.c); g.visible = false; return g;
  }
  prep(l) { const q = l.filter((k) => MAKE[k]); const go = () => { if (q.length) { this.gun(q.shift()); setTimeout(go, 30); } else this.nade(0); }; go(); }
  nade(i) { while (this.nades.length <= i) { const o = this.nades.length ? this.nades[0].clone() : grenade(this.m); o.scale.setScalar(0.019); o.visible = false; this.w3.add(o); this.nades.push(o); if (this.nades.length === 1) this.r.compile(this.w3, this.wc); } return this.nades[i]; }
  spark() {
    const N = 192, c = document.createElement('canvas'); c.width = c.height = N; const g = c.getContext('2d'), h = N / 2; g.globalCompositeOperation = 'lighter';
    const glow = (r, l) => { const z = g.createRadialGradient(0, 0, 0, 0, 0, r); l.forEach(([p, q]) => z.addColorStop(p, q)); g.fillStyle = z; g.fillRect(-r, -r, 2 * r, 2 * r); };
    // языки пламени разной длины: сжатое в полосу свечение, повёрнутое вокруг ствола
    [[0, 0.95, 0.2], [0.9, 0.62, 0.26], [1.75, 0.85, 0.17], [2.7, 0.55, 0.3], [3.5, 0.9, 0.2], [4.3, 0.5, 0.28], [5.3, 0.75, 0.22]].forEach(([a, l, w]) => { g.save(); g.translate(h + Math.cos(a) * h * l * 0.4, h + Math.sin(a) * h * l * 0.4); g.rotate(a); g.scale(1, w); glow(h * l * 0.58, [[0, 'rgba(255,214,130,.75)'], [0.35, 'rgba(255,150,50,.42)'], [1, 'rgba(255,70,0,0)']]); g.restore(); });
    g.translate(h, h); glow(h * 0.95, [[0, 'rgba(255,170,80,.4)'], [0.4, 'rgba(255,120,40,.13)'], [1, 'rgba(255,80,0,0)']]); glow(h * 0.36, [[0, 'rgba(255,255,245,1)'], [0.45, 'rgba(255,240,190,.85)'], [1, 'rgba(255,190,90,0)']]);
    const o = new T.Mesh(new T.PlaneGeometry(1, 1), new T.MeshBasicMaterial({ map: new T.CanvasTexture(c), transparent: true, blending: T.AdditiveBlending, depthWrite: false, toneMapped: false })); o.visible = false; return o;
  }
  size(w, h, d) { if (this.w === w && this.h === h && this.d === d) return; Object.assign(this, { w, h, d }); this.r.setPixelRatio(d); this.r.setSize(w, h, false); this.c.aspect = w / h; this.c.updateProjectionMatrix(); }
  /** Свет комнаты: средний цвет кадра камеры окрашивает и осветляет оружие. */
  room(v) { const c = this.rc || (this.rc = Object.assign(document.createElement('canvas'), { width: 8, height: 8 })), g = c.getContext('2d', { willReadFrequently: true }); try { g.drawImage(v, 0, 0, 8, 8); const d = g.getImageData(0, 0, 8, 8).data; let r = 0, q = 0, b = 0; for (let i = 0; i < 256; i += 4) { r += d[i]; q += d[i + 1]; b += d[i + 2]; } const l = (r + q + b) / 3 / 64 / 255; if (l < 0.004) return; const k = 1 / (64 * 255 * l); this.want = { l: mix(0.55, 1.75, Math.min(1, l * 1.35)), c: [mix(1, r * k, 0.35), mix(1, q * k, 0.35), mix(1, b * k, 0.35)] }; } catch (e) { /* кадра ещё нет */ } }
  eject(k, x) { const o = this.shells.find((q) => q.userData.k === k && q.userData.t > 0.7); if (!o) return; o.userData.t = 0; o.visible = true; o.position.copy(x.localToWorld(x.userData.port.clone())); o.quaternion.copy(x.quaternion); const R = () => Math.random(); o.userData.v = new T.Vector3(70 + R() * 35, 62 + R() * 30, 14 + R() * 22); o.userData.w = new T.Vector3(R() * 20, 14 + R() * 22, R() * 12); }
  /** Один кадр. s: now, gun, shown, drop, reload (0…1 или −1), aiming, ammo, shotAt, video. */
  frame(s) {
    const dt = Math.max(0.001, Math.min(0.05, (s.now - this.last) / 1000 || 0.016)); this.last = s.now; const k = s.shown, x = this.gun(k), u = x.userData, P = POSE[k], [heavy, fade, big, lamp] = FEEL[k]; for (const q in this.g) this.g[q].visible = q === k;
    this.aim = mix(this.aim, s.aiming && s.reload < 0 && s.drop < 0.05 ? 1 : 0, 1 - Math.exp(-dt * 16)); const a = ease(this.aim);
    if (s.shotAt !== this.shot && s.shotAt > 0) { this.shot = s.shotAt; this.at = s.now; this.roll = (Math.random() - 0.5); if (u.brass && !u.bolt) this.eject(k, x); this.late = u.bolt; this.flash.rotation.z = Math.random() * 6; this.flash.userData.s = 0.8 + Math.random() * 0.5; }
    const e = s.now - (this.at || -1e9), kick = e < 30 ? e / 30 : Math.exp(-(e - 30) / fade), t = s.reload, dip = t < 0 ? 0 : ease(t / 0.14) * (1 - ease((t - 0.86) / 0.14)), sway = 1 - a * 0.85, T0 = s.now / 1000;
    // поза: дыхание, отдача, наклон при перезарядке, уход вниз при смене оружия
    const H = P.hip, A = [P.aim[0], P.aim[1] - u.sight, P.aim[2]], bx = Math.sin(T0 * 1.1) * 0.12 * sway, by = Math.sin(T0 * 2.2) * 0.1 * sway;
    const narrow = Math.min(1, this.w / this.h / 1.75); x.position.set(mix(H[0] * narrow, A[0], a) + bx - dip * 2.4 + kick * this.roll * 0.4, mix(H[1], A[1], a) + by + dip * 2.2 - s.drop * 24 + kick * 0.35 * heavy, mix(H[2], A[2], a) + kick * 2.6 * heavy - dip * 2);
    x.rotation.set(mix(H[3], 0, a) + kick * mix(0.15, 0.06, a) * heavy + dip * 0.34 - s.drop * 0.9, mix(H[4], 0, a) + kick * this.roll * 0.03 + dip * 0.25, mix(H[5], 0, a) + kick * this.roll * 0.06 - dip * 0.55 + s.drop * 0.25);
    // затвор: откат от выстрела, задержка на пустом магазине, взвод в конце перезарядки
    let back = e < 28 ? e / 28 : e < 95 ? 1 - (e - 28) / 67 : 0; const empty = k === 'pistol' && (s.ammo === 0 || (t >= 0 && this.dry)); if (t < 0) this.dry = s.ammo === 0; if (u.bolt) back = 0; if (empty && e > 28 && t < 0.88) back = 1; if (t >= 0 && !empty) back = Math.max(back, t > 0.76 && t < 0.92 ? Math.sin((t - 0.76) / 0.16 * Math.PI) : 0);
    if (u.bolt) { const o = t >= 0 ? (t - 0.72) * 5000 : e - 330; const lift = ease(o / 110) * (1 - ease((o - 760) / 110)); u.slide.rotation.z = lift * 1.05; back = ease((o - 100) / 200) * (1 - ease((o - 480) / 240)); if (t < 0 && this.late && o > 260 && o < 700) { this.late = false; this.eject(k, x); } }
    if (!u.flint) u.slide.position.z = back * u.travel;
    // магазин: выпадает и вставляется новый
    const M = u.mag; let far = 0; M.visible = true; if (u.flint) this.ram(u, t, e, s.ammo); else { M.rotation.set(0, 0, 0); if (t > 0.12 && t < 0.42) { const p = (t - 0.12) / 0.3; far = p * p * 46; M.rotation.set(p * 0.5, 0, p * 0.4); M.visible = p < 0.97; } else if (t >= 0.42 && t < 0.72) far = (1 - ease((t - 0.42) / 0.28)) * 26; M.position.copy(this.home[k]).addScaledVector(u.magDir, far); }
    x.updateMatrixWorld(true); const muz = x.localToWorld(new T.Vector3(0, 0, u.muzzle - 1)), f = this.flash, on = e < 48; f.visible = on; this.fire.intensity = on ? lamp * (1 - e / 60) : 0; if (on) { f.position.copy(muz); f.scale.setScalar(big * f.userData.s * (0.7 + e / 90) * mix(1, 0.6, a)); f.quaternion.copy(this.c.quaternion); f.rotateZ(this.roll * 6); this.fire.position.copy(muz).add(new T.Vector3(0, 2.5, 3)); }
    for (const o of this.shells) { const q = o.userData; if (q.t > 0.7) { o.visible = false; continue; } q.t += dt; q.v.y -= 380 * dt; o.position.addScaledVector(q.v, dt); o.rotation.x += q.w.x * dt; o.rotation.y += q.w.y * dt; o.rotation.z += q.w.z * dt; }
    if (s.video && this.n++ % 20 === 0) this.room(s.video); if (this.want) { const w = this.want, z = 1 - Math.exp(-dt * 3); this.lit = mix(this.lit || 1, w.l, z); this.s.environmentIntensity = this.lit * 1.25; this.sun.intensity = this.lit * 2; this.sun.color.setRGB(...w.c); }
    this.r.clear(); const Z = s.arms; let live = 0;
    if (Z && Z.cam) for (const n of Z.nades) { const o = this.nade(live++); o.position.set(...n.at); o.quaternion.set(...n.q); o.visible = true; } for (let i = live; i < this.nades.length; i++) this.nades[i].visible = false;
    if (live) { const C = Z.cam, c = this.wc; c.fov = Math.atan(this.h / 2 / C.f) * 360 / Math.PI; c.aspect = this.w / this.h; c.updateProjectionMatrix(); c.position.set(0, 0, C.eye); c.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(new T.Vector3(...C.right), new T.Vector3(...C.up), new T.Vector3(...C.fwd).negate())); this.w3.environmentIntensity = (this.lit || 1) * 1.3; this.r.render(this.w3, c); this.r.clearDepth(); }
    x.visible = !s.scoped; this.r.render(this.s, this.c); const q = muz.project(this.c); this.muz = [(q.x + 1) / 2 * this.w, (1 - q.y) / 2 * this.h];
  }
  /** Кремнёвый: курок бьёт по огниву; зарядка — порох, пуля, шомпол, взвод. */
  ram(u, t, e, ammo) {
    const M = u.mag, z = this.home.flint; M.rotation.set(0, 0, 0); M.position.copy(z); const down = 0.95; let cock = ammo > 0 ? 0 : 1; if (e < 60) cock = Math.min(1, e / 35);
    if (t >= 0) {
      cock = 1 - ease((t - 0.92) / 0.05); const out = ease((t - 0.3) / 0.08) * (1 - ease((t - 0.84) / 0.07));                           // шомпол вынут и стоит против ствола
      if (out > 0) { const p = (t - 0.4) / 0.42, push = p > 0 && p < 1 ? Math.abs(Math.sin(p * Math.PI * 4)) * (0.55 + 0.45 * Math.min(1, p * 1.5)) : 0; M.position.set(0, mix(z.y, 0, ease(out * 1.6 - 0.6)), z.z - out * 27 + push * 21); }
    }
    u.slide.rotation.x = -cock * down + 0.12; u.friz.rotation.x = -(t >= 0 && t < 0.9 ? 1 : e < 5000 && ammo === 0 ? 1 : 0) * 0.9;
  }
}
/* ---------- включение в игру ---------- */
/* global gun, recoil, switchPose, reloadUntil, reloadGun, GUNS, aiming, ammo, lastShot, video, W, H, drawGun */
function plug() {
  const old = window.drawGun, cv = document.createElement('canvas'), after = document.getElementById('boom') || document.getElementById('cam'); cv.id = 'gun3d'; cv.style.cssText = 'pointer-events:none;display:none'; after.after(cv); let v, seen = 0, d = Math.min(window.devicePixelRatio || 1, 1.5), slow = 0, was = 0;
  const off = (why) => { console.warn('3D-оружие выключено: ' + why); window.guns3d = 'off: ' + why; drawGun = old; cv.remove(); window.guns3dStop = null; try { v && v.r.dispose(); } catch (e) { /* уже нет */ } v = null; };
  try { v = new View(cv); } catch (e) { off(e.message || e); return; } cv.addEventListener('webglcontextlost', (e) => { e.preventDefault(); off('графика сброшена'); }); window.guns3d = 'on'; window.guns3dView = v; window.guns3dStop = off; const arms = window.ARSENAL; if (arms) v.prep(arms.kit); else v.prep(['pistol', 'rifle']);
  drawGun = (now) => {
    const p = switchPose(now), t = reloadUntil ? Math.max(0, Math.min(1, 1 - (reloadUntil - now) / GUNS[reloadGun].reload)) : -1; seen = now; if (cv.style.display) { cv.style.display = ''; was = 0; } v.size(W, H, d);
    try { v.frame({ now, gun, shown: p.gun || gun, drop: p.drop, reload: t, aiming, ammo: ammo[p.gun || gun], shotAt: lastShot, arms: window.ARSENAL, scoped: window.ARSENAL && ARSENAL.scoped, video: window.EYE ? window.CAMERA_STILL || null : video.readyState > 1 ? video : null }); } catch (e) { off(e.message || e); return; }
    // телефон не успевает: раз уменьшаем чёткость, потом — лёгкая графика (готовые картинки)
    if (was && !window.GUNS3D_SOFT) { slow = now - was > 30 ? slow + 1 : Math.max(0, slow - 0.7); if (slow > 30) { slow = 0; if (d > 0.8 && now - was < 60) d = 0.75; else if (!window.ARSENAL || ARSENAL.slow()) { if (v) off('телефон не успевает'); } else d = 0.6; } } was = now;
  };
  (function idle(n) { if (!v) return; if (n - seen > 150 && !cv.style.display) cv.style.display = 'none'; requestAnimationFrame(idle); })(0);
}
if (/[?&]soft/.test(location.search)) window.GUNS3D_SOFT = 1;                    // проверочная сборка на эмуляторе без видеокарты
window.guns3dStart = () => { if (window.guns3d !== 'on') plug(); };
if (typeof drawGun === 'function') setTimeout(() => { if (window.ARSENAL && ARSENAL.lite) window.guns3d = 'off: лёгкая графика'; else plug(); }, 250);                          // сначала показать «Готовлю игру»: текстуры считаются секунду-две
export { View };
