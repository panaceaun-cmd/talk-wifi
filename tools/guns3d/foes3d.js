/* Противники «Прохождения» в 3D: тело из foe-*.bin, движение из foes.js, в руках солдата — та же модель оружия, что и у игрока. */
import * as T from 'three';
const F = () => window.FOES, geo = {};
function parse(b) {
  const L = new DataView(b).getUint32(0, true), h = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, L))); let o = 4 + L; const take = (C, n) => { const a = new C(b, o, n); o += Math.ceil(a.byteLength / 4) * 4; return a; };
  const p = take(Uint16Array, h.nv * 3), n = take(Int8Array, h.nv * 3), c = take(Uint8Array, h.nv * 4), j = take(Uint8Array, h.nv * 4), w = take(Uint8Array, h.nv * 4), i = take(Uint16Array, h.ni), P = new Float32Array(h.nv * 3), C = new Float32Array(h.nv * 3), U = new Float32Array(h.nv * 2);
  for (let v = 0; v < h.nv; v++) { for (let q = 0; q < 3; q++) { P[v * 3 + q] = p[v * 3 + q] / 65535 * h.sz + h.lo[q]; C[v * 3 + q] = (c[v * 4 + q] / 255) ** 3.5; } U[v * 2] = c[v * 4 + 3] / 255; }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(P, 3)); g.setAttribute('normal', new T.BufferAttribute(n, 3, true)); g.setAttribute('color', new T.BufferAttribute(C, 3)); g.setAttribute('uv', new T.BufferAttribute(U, 2)); g.setAttribute('skinIndex', new T.BufferAttribute(j, 4)); g.setAttribute('skinWeight', new T.BufferAttribute(w, 4, true)); g.setIndex(new T.BufferAttribute(i, 1)); g.addGroup(0, h.main, 0); g.addGroup(h.main, h.ni - h.main, 1); g.boundingSphere = new T.Sphere(new T.Vector3(0, 0, 1), 3); return g;
}
export const loadFoe = (k) => geo[k] = geo[k] || fetch('foe-' + k + '.bin').then((r) => r.arrayBuffer()).then(parse);
/** Один противник; pose — ответ FOES.pose. */
export class Foe {
  constructor(k, g) {
    this.k = k; const K = F().KIND[k], bones = K.off.map((o, i) => { const b = new T.Bone(); b.position.set(...o); return b; }); F().P.forEach((p, i) => { if (p >= 0) bones[p].add(bones[i]); });
    // шероховатость лежит в uv.x: кожа блестит, ткань — нет; мелкое зерно, чтобы вблизи не было «пластилина»
    const m = this.mat = new T.MeshStandardMaterial({ vertexColors: true, metalness: 0, roughness: 1 }), tone = this.tone = { value: new T.Color(1, 1, 1) }, hurt = this.hurt = { value: 0 };
    m.onBeforeCompile = (s) => { s.uniforms.tone = tone; s.uniforms.hurt = hurt; s.vertexShader = 'varying vec3 vRest; varying float vRough;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvRest = position; vRough = uv.x;'); s.fragmentShader = 'uniform vec3 tone; uniform float hurt; varying vec3 vRest; varying float vRough;\nfloat h3(vec3 p){ return fract(sin(dot(floor(p), vec3(12.9898, 78.233, 37.719))) * 43758.5453); }\n' + s.fragmentShader.replace('#include <color_fragment>', '#include <color_fragment>\nfloat gr = h3(vRest * 420.0) * 0.6 + h3(vRest * 170.0) * 0.4; diffuseColor.rgb *= (0.84 + gr * 0.32) * tone; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.35, 0.02, 0.015), hurt);').replace('#include <roughnessmap_fragment>', 'float roughnessFactor = clamp(vRough + (gr - 0.5) * 0.25, 0.05, 1.0);'); };
    const glow = new T.MeshBasicMaterial({ vertexColors: true, toneMapped: false }), o = this.o = new T.SkinnedMesh(g, [m, glow]); o.frustumCulled = false; o.add(bones[0]); o.updateMatrixWorld(true); o.bind(new T.Skeleton(bones)); this.b = bones; this.root = new T.Group(); this.root.add(o); this.root.visible = false;
  }
  /** Оружие в руках солдата: модель g (см, ствол в −Z), grip — точка рукояти. */
  arm(g, grip) { if (this.gun === g) return; if (this.gun) this.root.remove(this.gun); this.gun = g; this.grip = grip; if (g) { g.scale.setScalar(0.0105); g.rotation.set(Math.PI / 2, 0, 0); this.root.add(g); } }
  set(p, x, y, z, yaw) { p.q.forEach((q, i) => this.b[i].quaternion.set(...q)); this.b[0].position.set(...p.root); this.root.position.set(x, y, z); this.root.rotation.set(0, 0, yaw); if (this.gun) { const h = p.pos[11], c = 0.0105, [gx, gy, gz] = this.grip; this.gun.position.set(h[0] - gx * c, h[1] + 0.03 + gz * c, h[2] - gy * c); this.gun.rotation.x = Math.PI / 2 + (this.tilt || 0); } }
}
export const GRIP = { pistol: [0, -6, 6], rifle: [0, -7.5, 5.8], sniper: [0, -8, 6], heavy: [0, -9, 7], flint: [0, -6, 9], revolver: [0, -6, 7], bow: [0, -7, 6], rocket: [0, -9, 4], ppsh: [0, -6, 7], pkm: [0, -7.5, 5], ak: [0, -7.5, 5.8] };
/** Бетонное укрытие для солдата. */
export function cover() {
  const s = new T.Shape([[-0.32, 0], [0.32, 0], [0.3, 0.1], [0.17, 0.32], [0.12, 0.86], [-0.12, 0.86], [-0.17, 0.32], [-0.3, 0.1]].map((p) => new T.Vector2(...p))), g = new T.ExtrudeGeometry(s, { depth: 1.24, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 2 }); g.rotateX(Math.PI / 2); g.rotateZ(Math.PI / 2); g.translate(-0.62, 0, 0); g.computeBoundingBox(); const b = g.boundingBox; g.translate(-(b.min.x + b.max.x) / 2, -(b.min.y + b.max.y) / 2, -b.min.z);
  const N = 256, c = document.createElement('canvas'); c.width = c.height = N; const x = c.getContext('2d'); x.fillStyle = '#8f8b82'; x.fillRect(0, 0, N, N); for (let i = 0; i < 5200; i++) { const v = 90 + Math.random() * 90; x.fillStyle = `rgba(${v},${v * 0.98},${v * 0.92},.35)`; x.fillRect(Math.random() * N, Math.random() * N, 1 + Math.random() * 2, 1 + Math.random() * 2); } for (let i = 0; i < 26; i++) { x.fillStyle = `rgba(40,36,30,${0.05 + Math.random() * 0.1})`; const w = 6 + Math.random() * 40; x.fillRect(Math.random() * N, Math.random() * N, w * 0.3, w * 2); } const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.colorSpace = T.SRGBColorSpace; return new T.Mesh(g, new T.MeshStandardMaterial({ map: t, bumpMap: t, bumpScale: 1.5, roughness: 0.95 }));
}
