'use strict';
/* Огнемёт: струя горящей смеси летит дугой, отскакивает от стены, поджигает стену, пол и всё, чего коснулась. Мир — как в arsenal.js: x вправо, y вперёд, z вверх, метры; игрок в начале координат.
   Скорость 16,8 м/с: навесом (45°) — 30 м, прямо — около 10 м. Кого и как жжёт, решает campaign.js (camp.flame) и дуэль (hitFoe). Рисуется поверх всего, поэтому огонь виден и в темноте. */
(() => {
  const A = ARSENAL, {clamp, rnd, project} = A, hyp = Math.hypot, V0 = 16.8, WALL = 9, LIFE = 6.5, SELF = 5.08; let drops = [], burns = [], last = 0, me = 0, tickMe = 0, meDmg = 5, lastFire = -1e9, sent = -1e9, loop = null, hitAt = -1e9, crack = 0;
  const few = () => A.low ? 7 : A.lite ? 10 : 18, F = A.fl = {drops:() => drops, burns:() => burns, me:() => me > performance.now()};
  F.wall = () => { const c = A.cfgNow(); return !c.r ? 0 : A.camp ? A.camp.open() ? 0 : WALL : Math.max(4, c.r); };
  F.clear = () => { drops = []; burns = []; me = 0; lastFire = -1e9; quiet(); };
  const quiet = () => { if(loop){ try{ loop.stop(); }catch(e){} loop = null; } };
  /* новая порция смеси; k — номер выстрела, пропущенного медленным кадром */
  const add = (p, v, own) => { if(drops.length > (A.lite ? 26 : 60)) drops.shift(); drops.push({p, v, t:0, own, b:0, s:rnd(.85, 1.25), a:rnd(0, 6.28)}); };
  F.fire = (now, k = 0) => { const V = A.view3(), up = .035, f = V.fwd, r = V.right, u = V.up, p = [0, 1, 2].map(i => f[i]*.62 + r[i]*.07 - u[i]*.1 + (i === 2 ? 1.4 : 0)), v = [0, 1, 2].map(i => (f[i] + u[i]*up)*V0 + rnd(-.45, .45)); for(let i = 0; i < 3; i++) p[i] += v[i]*k*.06; add(p, v, true); lastFire = now;
    if(!loop) loop = A.loop('jet', .9); if(now - sent > 130){ sent = now; const R = x => Math.round(x*100)/100; if(A.camp) A.camp.jet(p.map(R), v.map(R)); else A.jetOut(p, v, R); } };
  F.add = (p, v) => { add([...p], [...v], false); if(performance.now() - heard > 400){ heard = performance.now(); A.play('ignite', .5); } }; let heard = 0;
  /* огонь на полу или стене: рядом с уже горящим — разгорается, а не множится */
  const burn = (x, y, z, wall) => { for(const b of burns) if(b.wall === wall && hyp(b.x - x, b.y - y, b.z - z) < .5){ b.e = Math.max(b.e, performance.now() + LIFE*1000); b.s = Math.min(1.35, b.s + .05); return; } if(burns.length >= few()){ let o = 0; burns.forEach((b, i) => { if(b.e < burns[o].e) o = i; }); burns.splice(o, 1); } burns.push({x, y, z, wall, t:performance.now(), e:performance.now() + LIFE*1000, s:rnd(.75, 1.05), o:rnd(0, 12)}); if(performance.now() - crack > 260){ crack = performance.now(); A.play('ignite', .55, 0, rnd(.85, 1.2)); } };
  F.burn = burn; F.near = (x, y, z = 0) => burns.some(b => hyp(b.x - x, b.y - y) < .55 && Math.abs(b.z - z) < 1);
  /* поджёг себя: 5 % в секунду, пять секунд; в дуэли от струи противника — 10 % */
  F.light = (d = 5) => { const now = performance.now(); if(me < now){ tickMe = now; A.say('🔥 ВЫ ГОРИТЕ −' + d + '% В СЕКУНДУ'); A.play('ignite', 1); meDmg = d; } else meDmg = Math.max(meDmg, d); me = now + SELF*1000; };
  function step(dt){ const R = F.wall(), top = R && A.ceil ? A.ceil - .06 : 1e9, foe = A.camp ? null : A.foeAt();
    for(const d of drops){ d.t += dt; const p = d.p, v = d.v; v[2] -= 9.81*dt; for(let i = 0; i < 3; i++) p[i] += v[i]*dt; const r = hyp(p[0], p[1]);
      if(R && r > R && d.t < 6){ const nx = p[0]/r, ny = p[1]/r, vn = v[0]*nx + v[1]*ny; if(vn > 0){ if(p[2] > .05) burn(nx*R, ny*R, clamp(p[2], .1, 2.4), true); /* отскок: вдоль стены смесь растекается, назад летит четверть скорости */ const tx = v[0] - vn*nx, ty = v[1] - vn*ny, back = vn*rnd(.16, .34); v[0] = tx*.4 - nx*back; v[1] = ty*.4 - ny*back; v[2] *= .4; p[0] = nx*(R - .02); p[1] = ny*(R - .02); d.b++; d.s *= .8; } }
      if(p[2] > top && v[2] > 0){ v[2] *= -.25; v[0] *= .7; v[1] *= .7; p[2] = top; d.b++; }
      if(p[2] < .03){ d.end = true; if(r < 40) burn(p[0], p[1], 0, false); if(r < .8 && d.own) F.light(); continue; }
      if(d.b && d.own && r < .5 && p[2] < 1.7){ d.end = true; F.light(); continue; }
      if(A.camp){ if(A.camp.flame(p)){ d.end = Math.random() < .6; v[0] *= .5; v[1] *= .5; } } else if(d.own && foe && hyp(p[0] - foe[0], p[1] - foe[1]) < .55 && p[2] < 1.95){ d.end = true; const now = performance.now(); if(now - hitAt > 450){ hitAt = now; A.burnFoe(); } }
      if(d.t > 7) d.end = true; }
    if(drops.some(d => d.end)) drops = drops.filter(d => !d.end); }
  F.step = now => { const dt = clamp((now - last)/1000, 0, .1); last = now; if(loop && now - lastFire > 170) quiet(); if(!drops.length && !burns.length && me < now){ return; } for(let i = 0; i < 3; i++) step(dt/3); if(burns.length && burns.some(b => b.e < now)) burns = burns.filter(b => b.e > now);
    if(A.alive()) for(const b of burns) if(!b.wall && !b.hot && hyp(b.x, b.y) < .8){ b.hot = true; F.light(); } if(me > now && A.alive()){ if(now - tickMe >= 1000){ tickMe += 1000; A.scorch(meDmg); } } else if(me && !A.alive()) me = 0; };
  /* ---------- рисование: язык пламени — готовые 16 кадров, на экран идёт одна картинка на огонёк ---------- */
  const N = 16, CW = 96, CH = 144; let book = null; function pages(){ const {HOT, FIRE} = A.puffs, c = document.createElement('canvas'); c.width = CW*8; c.height = CH*2; const x = c.getContext('2d'); x.globalCompositeOperation = 'lighter'; const L = Array.from({length:20}, (_, i) => ({x:Math.sin(i*2.4)*(.62 + .3*Math.sin(i*5.1)), o:i/20, k:1 + (i % 3 === 0 ? 1 : 0), s:.75 + .4*Math.abs(Math.sin(i*7.7))}));
    for(let f = 0; f < N; f++){ x.save(); x.beginPath(); x.rect((f % 8)*CW, (f >> 3)*CH, CW, CH); x.clip(); x.translate((f % 8 + .5)*CW, ((f >> 3) + 1)*CH); for(const e of L){ const q = (f/N*e.k + e.o) % 1, w = CW*.3*(1 - q*.85), X = e.x*w + Math.sin(q*7 + e.o*20)*5*q, Y = -CH*(.09 + .8*q*(1 - .28*Math.abs(e.x))), s = CW*.62*e.s*(1 - q*.72); x.globalAlpha = Math.min(1, q*6)*(1 - q)*.95; x.drawImage(FIRE, X - s/2, Y - s*.7, s, s*1.4); if(q < .45){ const z = s*.55; x.globalAlpha = (1 - q/.45)*.75; x.drawImage(HOT, X - z/2, Y - z*.6, z, z*1.2); } } x.restore(); } book = c; }
  const tongue = F.tongue = (g, x, y, w, h, now, o = 0, a = 1) => { if(!book) pages(); if(a <= 0 || w < 2 || x + w < 0 || x - w > W || y < 0 || y - h > H) return; const i = ((now/52 + o) | 0) % N; g.globalAlpha = Math.min(1, a); g.drawImage(book, (i % 8)*CW, (i >> 3)*CH, CW, CH, x - w/2, y - h, w, h); };
  F.draw = (g, now) => { if(!drops.length && !burns.length && me < now && !(A.camp && A.camp.burning())) return; if(!book) pages(); const {HOT, FIRE, SMOKE} = A.puffs; g.save();
    const w3 = A.war && A.war.ready(); /* огонь и дым рисует 3D-сцена */ if(!A.lite && !w3) for(const b of burns){ const p = project([b.x, b.y, b.z + .9 + .25*Math.sin(now/300 + b.o)]); if(p){ const s = .9*p.k*b.s; g.globalAlpha = .5; g.drawImage(SMOKE, p.x - s/2, p.y - s/2, s, s); } }
    g.globalCompositeOperation = 'lighter'; if(!w3) for(const b of burns){ const p = project([b.x, b.y, b.z]); if(!p) continue; const a = clamp((b.e - now)/1200, 0, 1)*clamp((now - b.t)/160, 0, 1), w = (b.wall ? .85 : .8)*p.k*b.s, h = (b.wall ? 1.15 : .95)*p.k*b.s*(.75 + .25*a); g.globalAlpha = .3*a; g.drawImage(FIRE, p.x - w, p.y - w*(b.wall ? .7 : .22), w*2, w*(b.wall ? 1.4 : .44)); tongue(g, p.x, p.y + h*.07, w, h, now, b.o, a); if(!A.lite) tongue(g, p.x + w*.3, p.y + h*.07, w*.7, h*.72, now, b.o + 6, a*.9); }
    if(A.camp && !w3) A.camp.flames(g, now);
    if(!w3) for(let i = 0; i < drops.length; i++){ const d = drops[i], p = project(d.p); if(!p) continue; const q = project([d.p[0] - d.v[0]*.05, d.p[1] - d.v[1]*.05, d.p[2] - d.v[2]*.05]) || p, r = (.1 + Math.min(.34, d.t*.5))*p.k*d.s, dx = p.x - q.x, dy = p.y - q.y, l = hyp(dx, dy), m = Math.min(4, Math.ceil(l/(r*.9 + 1))); for(let j = 0; j <= m; j++){ const u = m ? j/m : 1, x = q.x + dx*u, y = q.y + dy*u, z = r*(1.7 + .5*Math.sin(now/40 + i + j)); g.globalAlpha = .55; g.drawImage(FIRE, x - z, y - z, z*2, z*2); if(d.t < .7){ const s = z*(1 - d.t)*.75; g.globalAlpha = .7; g.drawImage(HOT, x - s, y - s, s*2, s*2); } } }
    if(now - lastFire < 110){ const m = (window.guns3d === 'on' && window.guns3dView && guns3dView.muz) || A.muz; if(m){ const s = H*(.09 + .03*Math.sin(now/23)); g.globalAlpha = .9; g.drawImage(HOT, m[0] - s, m[1] - s, s*2, s*2); g.drawImage(FIRE, m[0] - s*1.5, m[1] - s*1.5, s*3, s*3); } }
    if(me > now){ const a = clamp((me - now)/900, 0, 1)*.8; for(let i = 0; i < 9; i++) tongue(g, W*(i + .5)/9, H*1.04, W*.17, H*(.3 + .12*Math.sin(now/170 + i*2)*(1 + Math.abs(i - 4)*.2)) + Math.abs(i - 4)*H*.03, now, i*5, a); }
    g.restore(); };
  F.glow = () => Math.min(1, burns.length*.12 + (drops.length ? .5 : 0));
})();
