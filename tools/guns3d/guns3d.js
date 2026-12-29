/* Оружие в руках для AR Дуэли: 3D поверх камеры. Подменяет drawGun() игры; если 3D на телефоне не работает или тормозит, остаётся прежний рисунок. */
import * as T from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { materials } from './kit.js';
import { pistol, rifle, round } from './models.js';
import { flint, grenade, heavy, sniper } from './models2.js';
import { bow, knife, missile, revolver, rocket, shell40, under } from './models3.js';
import { Fx } from './fx3d.js';
import { Spider } from './spider3d.js';
import { Brute, generator, loot, Toad, Wing } from './beasts3d.js';
import { pkm, ppsh } from './models4.js';
import { cover, Foe, GRIP, loadFoe } from './foes3d.js';

const ease = (t) => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t)), mix = (a, b, k) => a + (b - a) * k;
/* Положение в руках: x, y, z рукояти и повороты; hip — от бедра, aim — через прицел. */
const POSE = {
  pistol: { hip: [6.2, -7.0, -27.5, 0.15, 0.165, 0.03], aim: [0, 0, -29] }, rifle: { hip: [8.6, -9.6, -25, 0.1, 0.125, 0.05], aim: [0, 0, -19.5] },
  sniper: { hip: [9.4, -11.6, -27, 0.1, 0.11, 0.05], aim: [0, 0, -20] }, heavy: { hip: [11.4, -13.6, -31, 0.1, 0.11, 0.05], aim: [0, 0, -22] }, flint: { hip: [7.4, -7.6, -34, 0.13, 0.17, 0.04], aim: [0, 0, -34] },
  revolver: { hip: [6.6, -7.2, -30, 0.14, 0.17, 0.03], aim: [0, 0, -31] }, bow: { hip: [8.6, -10.4, -29, 0.1, 0.12, 0.04], aim: [0, 0, -18] }, ppsh: { hip: [8.8, -9.4, -26, 0.1, 0.125, 0.05], aim: [0, 0, -21] }, pkm: { hip: [10.4, -11.4, -29, 0.1, 0.115, 0.04], aim: [0, 0, -22] }, rocket: { hip: [9.6, -6.4, -34, 0.05, 0.11, 0.02], aim: [4.6, 0, -24] }, knife: { hip: [8.2, -8.4, -27, 0.55, 0.5, -0.35], aim: [6, -7, -26] } };
/* отдача, как быстро гаснет, вспышка, свет */
const FEEL = { pistol: [1, 85, 10, 1700], rifle: [0.5, 55, 13, 1700], sniper: [1.7, 130, 20, 3000], heavy: [2.8, 190, 32, 5200], flint: [1.9, 170, 17, 2400], revolver: [1.6, 120, 15, 2300], bow: [0.35, 90, 0, 0], ppsh: [0.42, 40, 12, 1700], pkm: [0.8, 60, 18, 2900], rocket: [1.8, 260, 24, 5200], knife: [0, 90, 0, 0] };
const MAKE = { pistol, rifle, sniper, heavy, flint, revolver, bow, rocket, knife, ppsh, pkm };
class View {
  constructor(cv) {
    this.r = new T.WebGLRenderer({ canvas: cv, alpha: true, antialias: true, powerPreference: 'high-performance', failIfMajorPerformanceCaveat: !window.GUNS3D_SOFT }); const r = this.r; r.toneMapping = T.ACESFilmicToneMapping; r.setClearColor(0, 0);
    const s = this.s = new T.Scene(), pm = new T.PMREMGenerator(r); s.environment = pm.fromScene(new RoomEnvironment(), 0.03).texture; pm.dispose(); this.sun = new T.DirectionalLight(0xfff4e6, 2); this.sun.position.set(-18, 40, 22); s.add(this.sun); this.fire = new T.PointLight(0xffb45a, 0, 140, 1.4); s.add(this.fire);
    this.c = new T.PerspectiveCamera(42, 2, 1, 400); const m = this.m = materials((navigator.deviceMemory || 4) < 4 || (navigator.hardwareConcurrency || 4) < 6 ? 256 : 512); this.g = {}; this.home = {}; this.shells = []; r.debug.onShaderError = (gl, p, a, b) => { this.broken = 'шейдер: ' + String(gl.getProgramInfoLog(p) || gl.getShaderInfoLog(b) || gl.getShaderInfoLog(a) || '').slice(0, 160); };
    this.flash = this.spark(); s.add(this.flash);
    // мир за окном камеры: гранаты летят в комнате, а не приклеены к экрану
    this.w3 = new T.Scene(); this.w3.environment = s.environment; this.wl = new T.DirectionalLight(0xfff4e6, 2.2); this.wl.position.set(1, 2, 6); this.w3.add(this.wl); this.fx = new Fx(r, this.w3); this.wc = new T.PerspectiveCamera(50, 2, 0.05, 120); this.nades = { hand: [], gl: [], rocket: [] }; r.autoClear = false; r.localClippingEnabled = true; this.floor = new T.Plane(new T.Vector3(0, 0, 1), 0); this.foes = {}; this.covers = []; this.holes = []; this.byId = new Map();
    this.aim = 0; this.roll = 0; this.last = 0; this.shot = -1e9; this.ammo = -1; this.px = 0; this.slow = 0; this.n = 0;
  }
  /** Модель строится, когда понадобилась; prep строит набор заранее, по одной за раз. */
  gun(k) {
    if (this.g[k]) return this.g[k]; const g = MAKE[k](this.m), u = g.userData; if (u.stock) u.stock.visible = false; g.rotation.order = 'YXZ'; this.g[k] = g; this.home[k] = u.mag.position.clone(); this.s.add(g); if (['pistol', 'rifle', 'sniper', 'ppsh'].includes(k)) { const L = k === 'sniper' ? 17 : 13, R = k === 'sniper' ? 2 : 1.75, c = u.sil = new T.Mesh(new T.CylinderGeometry(R, R, L, 24).rotateX(Math.PI / 2), new T.MeshStandardMaterial({ color: 0x17191c, roughness: 0.55, metalness: 0.7 })), e = new T.Mesh(new T.CylinderGeometry(R * 0.36, R * 0.36, 0.2, 16).rotateX(Math.PI / 2), new T.MeshBasicMaterial({ color: 0 })); e.position.z = -L / 2 - 0.02; c.add(e); for (const z of [-0.36, 0.36]) { const q = new T.Mesh(new T.TorusGeometry(R, 0.14, 6, 24), c.material); q.position.z = z * L; c.add(q); } c.position.set(0, 0, u.muzzle - L / 2 + 1.5); c.visible = false; g.add(c); u.silL = L - 1.5; } if (k === 'rifle') { u.gl = under(this.m); u.gl.visible = false; g.add(u.gl); }
    if (u.brass) for (let i = 0; i < (k === 'rifle' ? 6 : k === 'ppsh' || k === 'pkm' ? 8 : 2); i++) { const o = round(this.m, ...u.brass); o.visible = false; o.userData = { k, t: 9 }; this.s.add(o); this.shells.push(o); }
    this.r.compile(this.s, this.c); g.visible = false; return g;
  }
  prep(l) { const q = l.filter((k) => MAKE[k]); const go = () => { if (q.length) { this.gun(q.shift()); setTimeout(go, 30); } else this.nade(0); }; go(); }
  nade(i, k = 'hand') { const l = this.nades[k]; while (l.length <= i) { const o = l.length ? l[0].clone() : (k === 'hand' ? grenade : k === 'gl' ? shell40 : missile)(this.m); o.scale.setScalar(k === 'rocket' ? 0.013 : 0.019); o.visible = false; this.w3.add(o); l.push(o); if (l.length === 1) this.r.compile(this.w3, this.wc); } return l[i]; }
  /** Противники: по два тела каждого вида, укрытия и провалы в полу. */
  async prepFoes() {
    if (this.foesOk) return; const spots = (rad, stops) => { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 0, 64, 64, 64); stops.forEach(([p, q]) => g.addColorStop(p, q)); x.fillStyle = g; x.beginPath(); for (let i = 0; i <= 40; i++) { const a = i / 40 * Math.PI * 2, r = rad ? 52 + Math.sin(a * 5) * 5 + Math.sin(a * 9 + 1) * 6 : 64; x.lineTo(64 + Math.cos(a) * r, 64 + Math.sin(a) * r); } x.fill(); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; return new T.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, toneMapped: false }); };
    const hole = spots(1, [[0, '#050302'], [0.7, '#080504'], [0.86, '#2a1e14'], [1, '#3a2c1c']]), dark = spots(0, [[0, 'rgba(0,0,0,.62)'], [0.5, 'rgba(0,0,0,.4)'], [1, 'rgba(0,0,0,0)']]);
    for (let i = 0; i < 12; i++) { const h = new T.Mesh(new T.PlaneGeometry(1.3, 1.3), i < 6 ? hole.clone() : dark.clone()); h.position.z = i < 6 ? 0.004 : 0.006; h.material.clippingPlanes = h.cut = this.cuts(); h.renderOrder = -1; h.visible = false; this.w3.add(h); this.holes.push(h); }
    for (const k of ['zombie', 'monster', 'soldier']) { const g = await loadFoe(k); this.bodies = this.bodies || {}; this.bodies[k] = g; this.foes[k] = []; for (let i = 0; i < 2; i++) this.body(k); await new Promise((r) => setTimeout(r, 20)); }
    for (let i = 0; i < 4; i++) { const c = cover(); c.material.clippingPlanes = c.cut = this.cuts(); c.visible = false; this.w3.add(c); this.covers.push(c); }
    this.bodies.brute = this.bodies.zombie; this.foes.brute = []; this.body('brute'); this.wild = { toad: [], crawl: [], bat: [], ptero: [] }; for (const k in this.wild) { this.beast(k); await new Promise((r) => setTimeout(r, 10)); } this.gen = generator(); this.w3.add(this.gen); this.loot = { med: [loot('med')], ammo: [loot('ammo')] }; for (const k in this.loot) { this.loot[k][0].visible = false; this.w3.add(this.loot[k][0]); }
    this.spider = new Spider(); this.w3.add(this.spider.root); this.w3.environmentRotation.x = Math.PI / 2; this.spider.root.visible = true; for (const k in this.foes) this.foes[k][0].root.visible = true; for (const k in this.wild) this.wild[k][0].root.visible = true; this.r.compile(this.w3, this.wc); for (const k in this.wild) this.wild[k][0].root.visible = false; this.gen.visible = false; this.props = true; for (const k in this.foes) this.foes[k][0].root.visible = false; this.spider.root.visible = false; this.foesOk = true;
  }
  /** Ещё одно тело: лишние создаются, только когда на экране их не хватает. */
  body(k) { const f = k === 'brute' ? new Brute(this.bodies[k]) : new Foe(k, this.bodies[k]); f.mat.clippingPlanes = f.o.material[1].clippingPlanes = f.cut = this.cuts(); if (f.st) f.st.clippingPlanes = f.glow.clippingPlanes = f.cut; this.w3.add(f.root); this.foes[k].push(f); return f; }
  beast(k) { const b = k === 'toad' ? new Toad() : k === 'crawl' ? new Spider(0.42, 1) : new Wing(k); if (b.cut) { b.pl = this.cuts(); b.cut(b.pl); } this.w3.add(b.root); this.wild[k].push(b); return b; }
  /** Генератор, аптечки и патроны. */
  drawProps(C) { const g = C.on && C.gen ? C.gen() : null; this.gen.visible = !!g; if (g) { this.gen.position.set(g.x, g.y, 0); this.gen.rotation.z = Math.atan2(g.y, g.x) + Math.PI / 2 + 0.35; const on = g.hp > 0, sh = on ? 0.0025 : 0; this.gen.body.position.set((Math.random() - 0.5) * sh, 0, (Math.random() - 0.5) * sh); this.gen.lamp.material.color.setHex(on ? (g.hp > g.max * 0.3 ? 0x40ff60 : 0xff3020) : 0x201010); this.gen.body.material.color.setScalar(on ? 1 : 0.35); } const n = { med: 0, ammo: 0 }; for (const o of C.on && C.loot ? C.loot : []) { const l = this.loot[o.k], i = n[o.k]++; if (!l[i]) { if (i > 5) continue; l.push(l[0].clone()); this.w3.add(l[i]); } const m = l[i], left = 14 - (C.T - o.t); m.visible = left > 3 || (C.T * 5) % 1 > 0.4; m.position.set(o.x, o.y, 0.2 + 0.03 * Math.sin(C.T * 3 + o.id)); m.rotation.z = Math.atan2(o.y, o.x) + Math.PI / 2 + 0.5 * Math.sin(C.T * 1.2 + o.id); } for (const k in n) for (let i = n[k]; i < this.loot[k].length; i++) this.loot[k][i].visible = false; }
  /** Срезы: пол и четыре края экрана телевизора (в тренировке). Число плоскостей не меняется, чтобы шейдеры не пересобирались. */
  cuts() { return Array.from({ length: 5 }, () => new T.Plane(new T.Vector3(0, 0, 1), 1e3)); }
  cutBy(l, z, win) { l[0].normal.set(0, 0, 1); l[0].constant = -z; for (let i = 0; i < 4; i++) { const p = l[i + 1]; if (win) { p.normal.set(...win.pl[i]); p.constant = -1.4 * win.pl[i][2]; } else { p.normal.set(0, 0, 1); p.constant = 1e3; } } }
  /** Расставить тела по противникам прохождения. */
  drawFoes(C) {
    this.drawProps(C); const used = new Set(), wu = { toad: 0, crawl: 0, bat: 0, ptero: 0 }; let cv = 0, hl = 0, sh = 6; for (const h of this.holes) h.visible = false; for (const c of this.covers) c.visible = false; this.spider.root.visible = false;
    for (const f of C.on ? C.foes : []) { if (f.kind === 'spider') { if (f.Q) this.spider.set(f.Q, Math.max(0, 1 - (C.T - f.flinch) / 0.2)); continue; }
      if (this.wild[f.kind]) { if (!f.Q) continue; const l = this.wild[f.kind], b = l[wu[f.kind]] || (l.length < 8 ? this.beast(f.kind) : null); if (!b) continue; wu[f.kind]++; b.set(f.Q, Math.max(0, 1 - (C.T - f.flinch) / 0.2)); if (b.pl) this.cutBy(b.pl, f.far || f.s === 'rise' && !f.roof ? f.base || 0 : -9, f.far ? C.win : null); const d = this.holes[sh]; if (sh < 12 && !f.roof) { sh++; const z = Math.max(0, f.z), q = f.kind === 'ptero' ? 1.6 : 0.62; d.visible = true; d.position.set(f.x, f.y, (f.base || 0) + 0.006); this.cutBy(d.cut, -9, f.far ? C.win : null); d.material.opacity = 0.75 * Math.max(0.12, 1 - z / 3.2) * Math.max(0, 1 - (f.sink || 0) * 3); d.scale.setScalar(q * (f.k || 1)); } continue; }
      if (!f.P) continue; let b = this.byId.get(f.id); if (!b || !b.root) { b = this.foes[f.kind].find((q) => !used.has(q) && ![...this.byId.entries()].some(([id, w]) => w === q && C.foes.some((z) => z.id === id))); if (!b && this.foes[f.kind].length < 6) b = this.body(f.kind); if (!b) continue; this.byId.set(f.id, b); b.tone.value.setScalar(f.tone); if (f.kind === 'soldier') { const w = this.gun(f.gun), c = w.clone(); c.traverse((o) => { o.visible = true; }); const L = c.children; void L; c.position.set(0, 0, 0); b.arm(c, GRIP[f.gun]); } }
      used.add(b); b.root.visible = true; b.hurt.value = f.kind === 'brute' ? Math.max(0, 1 - (C.T - f.flinch) / 0.2) * (C.WD.open(f) ? 0.6 : 0) : Math.max(0, 1 - (C.T - f.t0) / 0.2) * (f.s === 'hurt' ? 0.55 : 0); b.tilt = f.s === 'die' ? -1.2 * Math.min(1, C.T - f.t0) : -0.05 * f.kick; const k = f.k || 1, z0 = f.base || 0, cw = f.far ? C.win : null; b.set(f.P, f.x, f.y, z0 - (f.sink || 0), f.yaw); b.root.scale.setScalar(k); this.cutBy(b.cut, z0, cw); if (b.look) b.look(C.T, C.WD.open(f));
      if (f.kind === 'soldier') { const c = this.covers[cv++]; if (c) { const n = [-f.x / (f.r || 1), -f.y / (f.r || 1)], u = f.s === 'rise' ? Math.min(1, (C.T - f.t0) / f.dur) : f.s === 'die' ? Math.max(0, 1 - (f.sink || 0) * 3) : 1; c.visible = true; c.position.set(f.x + n[0] * 0.62 * k, f.y + n[1] * 0.62 * k, z0 - 0.9 * k * (1 - u * u * (3 - 2 * u))); c.scale.setScalar(k); this.cutBy(c.cut, z0, cw); c.rotation.z = Math.atan2(n[1], n[0]) - Math.PI / 2; } }
      else { if (f.s === 'rise') f.hole = [f.x, f.y, C.T, z0]; const a = f.hole ? (f.s === 'rise' ? Math.min(1, (C.T - f.t0) / f.dur * 4) : Math.max(0, 1 - (C.T - f.hole[2]) / 2.5)) : 0, h = this.holes[hl]; if (a > 0 && hl < 6) { hl++; h.visible = true; h.position.x = f.hole[0]; h.position.y = f.hole[1]; h.rotation.z = f.id; h.material.opacity = a; h.scale.setScalar((0.5 + 0.5 * a) * k); h.position.z = f.hole[3] + 0.004; this.cutBy(h.cut, -9, cw); } }
      const d = this.holes[sh]; if (sh < 12 && f.s !== 'rise') { sh++; d.visible = true; d.position.x = f.x; d.position.y = f.y; d.position.z = z0 + 0.006; this.cutBy(d.cut, -9, cw); d.material.opacity = 0.9 * Math.max(0, 1 - (f.sink || 0) * 3); d.scale.setScalar((f.kind === 'monster' || f.s === 'die' ? 1.25 : 0.8) * k); } }
    for (const k in wu) for (let i = wu[k]; i < this.wild[k].length; i++) this.wild[k][i].root.visible = false; for (const k in this.foes) for (const b of this.foes[k]) if (!used.has(b)) b.root.visible = false; for (const id of [...this.byId.keys()]) if (!C.foes.some((f) => f.id === id)) this.byId.delete(id);
  }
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
    if (this.broken) throw new Error(this.broken);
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
    if (u.gl) u.gl.visible = !!(s.arms && s.arms.gl); const quiet = u.sil && GUNS[k] && GUNS[k].sil; if (u.sil) u.sil.visible = !!quiet;
    if (u.revolver) { const shots = 6 - s.ammo; this.cyl = mix(this.cyl || 0, shots * Math.PI / 3 + (t >= 0 ? t * Math.PI * 4 : 0), 1 - Math.exp(-dt * 22)); u.cyl.rotation.z = this.cyl; u.slide.rotation.x = e < 40 ? 0.1 : e < 260 ? mix(0.1, 0.62, ease((e - 60) / 200)) : 0.62; }
    else if (u.bow) { const on = t < 0 ? (s.ammo > 0 ? 1 : 0) : ease((t - 0.25) / 0.45), z = mix(-21, -2.6, on); u.str.children.forEach((q) => { const x = q.userData.x * 22.4, dx = -x, dz = z + 21.8, l = Math.hypot(dx, dz, 1); q.position.set(x / 2, 0.1, (z - 21.8) / 2); q.scale.set(1, l, 1); q.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), new T.Vector3(dx / l, 1 / l, dz / l)); }); }
    else if (u.knife) { const q = Math.sin(Math.max(0, Math.min(1, (s.now - (s.swing || -1e9)) / 380)) * Math.PI); x.position.x -= q * 7; x.position.y += q * 3.4; x.position.z -= q * 15; x.rotation.x -= q * 0.5; x.rotation.y -= q * 0.32; x.rotation.z += q * 0.5; }
    else if (!u.flint) u.slide.position.z = back * u.travel;
    // магазин: выпадает и вставляется новый
    const M = u.mag; let far = 0; M.visible = true; if (u.flint) this.ram(u, t, e, s.ammo); else if (u.bow || u.rocket) { M.visible = t < 0 ? s.ammo > 0 : t > (u.rocket ? 0.4 : 0.74); M.position.copy(this.home[k]); if (t >= 0) M.position.z += (1 - ease((t - (u.rocket ? 0.4 : 0.74)) / 0.22)) * (u.rocket ? -46 : -20); } else if (u.revolver || u.knife) { /* магазина нет */ } else { M.rotation.set(0, 0, 0); if (t > 0.12 && t < 0.42) { const p = (t - 0.12) / 0.3; far = p * p * 46; M.rotation.set(p * 0.5, 0, p * 0.4); M.visible = p < 0.97; } else if (t >= 0.42 && t < 0.72) far = (1 - ease((t - 0.42) / 0.28)) * 26; M.position.copy(this.home[k]).addScaledVector(u.magDir, far); }
    x.updateMatrixWorld(true); const muz = x.localToWorld(new T.Vector3(0, 0, u.muzzle - 1)), f = this.flash, on = e < 48 && big > 0 && !quiet; f.visible = on; this.fire.intensity = on ? lamp * (1 - e / 60) : 0; if (on) { f.position.copy(muz); f.scale.setScalar(big * f.userData.s * (0.7 + e / 90) * mix(1, 0.6, a)); f.quaternion.copy(this.c.quaternion); f.rotateZ(this.roll * 6); this.fire.position.copy(muz).add(new T.Vector3(0, 2.5, 3)); }
    for (const o of this.shells) { const q = o.userData; if (q.t > 0.7) { o.visible = false; continue; } q.t += dt; q.v.y -= 380 * dt; o.position.addScaledVector(q.v, dt); o.rotation.x += q.w.x * dt; o.rotation.y += q.w.y * dt; o.rotation.z += q.w.z * dt; }
    if (s.video && this.n++ % 20 === 0) this.room(s.video); if (this.want) { const w = this.want, z = 1 - Math.exp(-dt * 3); this.lit = mix(this.lit || 1, w.l, z); this.s.environmentIntensity = this.lit * 1.25; this.sun.intensity = this.lit * 2; this.sun.color.setRGB(...w.c); }
    this.r.clear(); const Z = s.arms; let live = 0;
    const cnt = { hand: 0, gl: 0, rocket: 0 }, camp = Z && Z.cam && Z.camp && this.foesOk && Z.camp.on; if (Z && Z.cam) for (const n of Z.nades) { live++; const o = this.nade(cnt[n.k || 'hand']++, n.k || 'hand'); o.position.set(...n.at); o.quaternion.set(...n.q); o.visible = true; } for (const q in cnt) for (let i = cnt[q]; i < this.nades[q].length; i++) this.nades[q][i].visible = false; if (camp) this.drawFoes(Z.camp); else if (this.foesOk) this.drawFoes({ foes: [], on: false });
    const lt = Z && Z.light || { dark: 0, torch: 0 }, dim = 1 - 0.93 * lt.dark, boom = Z && Z.cam && this.fx.step(s.now, dt, Z, camp ? Z.camp : null, Math.min(1, 0.3 + 0.45 * (this.lit || 1)) * dim);
    if (live || camp || boom) { const C = Z.cam, c = this.wc; c.fov = Math.atan(this.h / 2 / C.f) * 360 / Math.PI; c.aspect = this.w / this.h; c.updateProjectionMatrix(); c.position.set(0, 0, C.eye); c.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(new T.Vector3(...C.right), new T.Vector3(...C.up), new T.Vector3(...C.fwd).negate())); this.w3.environmentIntensity = (this.lit || 1) * 1.3 * dim; this.wl.intensity = 2.2 * dim; const sp = this.fx.spot; sp.intensity = lt.torch ? 26 : 0; if (lt.torch) { sp.position.set(0, 0, C.eye - 0.12); sp.target.position.set(C.fwd[0] * 5, C.fwd[1] * 5, C.eye + C.fwd[2] * 5); } this.r.render(this.w3, c); if (boom) this.fx.render(c, this.w, this.h); this.r.clearDepth(); }
    if (dim < 1) { this.s.environmentIntensity *= dim + 0.12; this.sun.intensity *= dim; } else if (this.dimmed) { this.s.environmentIntensity = (this.lit || 1) * 1.25; this.sun.intensity = (this.lit || 1) * 2; } this.dimmed = dim < 1; x.visible = !s.scoped; this.r.render(this.s, this.c); const q = muz.project(this.c); this.muz = [(q.x + 1) / 2 * this.w, (1 - q.y) / 2 * this.h];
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
  const old = window.drawGun, cv = document.createElement('canvas'), camp = window.ARSENAL && ARSENAL.camp, after = !camp && document.getElementById('boom') || document.getElementById('cam'); cv.id = 'gun3d'; cv.style.cssText = 'pointer-events:none;display:none'; after.after(cv); let v, seen = 0, d = Math.min(window.devicePixelRatio || 1, 1.5), slow = 0, was = 0;
  const off = (why) => { console.warn('3D-оружие выключено: ' + why); window.guns3d = 'off: ' + why; drawGun = old; cv.remove(); window.guns3dStop = null; try { v && v.r.dispose(); } catch (e) { /* уже нет */ } v = null; };
  try { v = new View(cv); } catch (e) { off(e.message || e); return; } cv.addEventListener('webglcontextlost', (e) => { e.preventDefault(); off('графика сброшена'); }); window.guns3d = 'on'; window.guns3dView = v; window.guns3dStop = off; const arms = window.ARSENAL; if (arms) v.prep(arms.kit); else v.prep(['pistol', 'rifle']);
  drawGun = (now) => {
    const p = switchPose(now), t = reloadUntil ? Math.max(0, Math.min(1, 1 - (reloadUntil - now) / GUNS[reloadGun].reload)) : -1; seen = now; if (cv.style.display) { cv.style.display = ''; was = 0; } v.size(W, H, d);
    try { v.frame({ now, gun, shown: p.gun || gun, drop: p.drop, reload: t, aiming, ammo: ammo[p.gun || gun], shotAt: lastShot, arms: window.ARSENAL, swing: window.ARSENAL && ARSENAL.swing ? ARSENAL.swing() : 0, scoped: window.ARSENAL && ARSENAL.scoped, video: window.EYE ? window.CAMERA_STILL || null : video.readyState > 1 ? video : null }); } catch (e) { off(e.message || e); return; }
    // телефон не успевает: раз уменьшаем чёткость, потом — лёгкая графика (готовые картинки)
    if (was && !window.GUNS3D_SOFT && v.fx.live) { if (now - was > 36) v.fx.heavy(); } else if (was && !window.GUNS3D_SOFT) { slow = now - was > 30 ? slow + 1 : Math.max(0, slow - 0.7); if (slow > 30) { slow = 0; if (d > 0.8 && now - was < 60) d = 0.75; else if (!window.ARSENAL || ARSENAL.slow()) { if (v) off('телефон не успевает'); } else d = 0.6; } } was = now;
  };
  (function idle(n) { if (!v) return; if (n - seen > 150 && !cv.style.display) cv.style.display = 'none'; requestAnimationFrame(idle); })(0);
}
if (/[?&]soft/.test(location.search)) window.GUNS3D_SOFT = 1;                    // проверочная сборка на эмуляторе без видеокарты
window.guns3dStart = () => { if (window.guns3d !== 'on') plug(); };
if (typeof drawGun === 'function') setTimeout(() => { if (window.ARSENAL && ARSENAL.lite) window.guns3d = 'off: лёгкая графика'; else plug(); }, 250);                          // сначала показать «Готовлю игру»: текстуры считаются секунду-две
export { View };
