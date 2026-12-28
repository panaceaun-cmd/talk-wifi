'use strict';
/* Паук (последний противник 10-го и 20-го уровня): где тело и суставы восьми лап в каждый миг. Без графики: общее для 3D, быстрой графики и проверки попаданий. Метры, z — вверх. */
(function(root){
  const add = (a, b, k = 1) => [a[0] + b[0]*k, a[1] + b[1]*k, a[2] + b[2]*k], crs = (a, b) => [a[1]*b[2] - a[2]*b[1], a[2]*b[0] - a[0]*b[2], a[0]*b[1] - a[1]*b[0]], nrm = a => { const l = Math.hypot(...a) || 1; return a.map(x => x/l); }, dot = (a, b) => a[0]*b[0] + a[1]*b[1] + a[2]*b[2], mix = (a, b, k) => a + (b - a)*k;
  const ANG = [.55, 1.12, 1.85, 2.55], LEN = [.86, .74, .7, .88];
  /* c — середина груди, u — куда спина, f — куда голова; run — перебирает лапами 0…1, curl — поджал лапы 0…1, h — высота над опорой, reach — тянет передние лапы */
  function pose({c, u, f, t, run = 0, curl = 0, h = .27, reach = 0, sp = 2.6}){
    u = nrm(u); f = nrm(add(f, u, -dot(f, u))); const r = crs(f, u), w = (x, y, z) => add(add(add(c, r, x), f, y), u, z), legs = [];
    for(let i = 0; i < 8; i++){ const s = i < 4 ? -1 : 1, n = i % 4, ph = (t*sp + ((n + (s > 0 ? 1 : 0)) % 2)*.5 + n*.06)*Math.PI*2, up = Math.max(0, Math.sin(ph))*.13*run + .008*Math.sin(t*9 + i*2), sw = Math.cos(ph)*.13*run, a = ANG[n] + (n === 0 ? -.25*reach : 0), R = LEN[n]*(1 - .62*curl), x = Math.sin(a)*s, y = Math.cos(a), rc = n === 0 ? reach : 0;
      const foot = [x*R, y*R + sw, mix(mix(-h, -.12, curl), .16 + .1*Math.sin(t*11 + i), rc) + up], knee = [x*R*.46, y*R*.46 + sw*.4, mix(.27, .2, curl) + up*.8 + .1*rc], ank = [x*R*(.88 - .1*curl), y*R*(.88 - .1*curl) + sw*.8, mix(-.01, .06, curl) + up + .16*rc];
      legs.push([w(x*.11, y*.12, -.01), w(...knee), w(...ank), w(...foot)]); }
    return {c, r, f, u, t, legs, mouth:w(0, .2, -.15), abd:w(0, -.33, .05), head:w(0, .12, .01)};
  }
  /* суставы для попаданий: 0–2 — брюшко, 3–5 — голова с грудью, дальше лапы */
  const joints = P => { const J = [P.abd, P.abd, P.abd, P.c, P.head, P.mouth]; for(const l of P.legs) J.push(...l); return J; };
  const BODY = [[4, 4, .15, 0], [3, 3, .16, 1], [0, 0, .25, 1]]; for(let i = 0; i < 8; i++) for(let k = 0; k < 3; k++) BODY.push([6 + i*4 + k, 7 + i*4 + k, .045, 2]);
  root.SPIDER = {pose, joints, BODY};
})(typeof window !== 'undefined' ? window : globalThis);
