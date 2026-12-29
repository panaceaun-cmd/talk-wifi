'use strict';
/* Арсенал «AR Дуэли»: оружие с разными параметрами (arms.js), запас патронов, ручная перезарядка, оптика с зумом камеры, граната, звуки, виды прицела.
   Подменяет функции игры (index.html), сама игра владельца не меняется. Набор приходит от приглашающего: {w:{оружие:патроны, −1 — без счёта}, n:гранат, s:прицел, r:комната в метрах, 0 — без стен, h:жизнь в процентах, g:гранат к подствольнику, sh:щит}. */
(() => {
  const RULES = 26, HEAD = 100, PIERCE = {sniper:1, heavy:1, rocket:1}, EYE = 1.4, NR = .05, LIMIT = 7;                          // RULES — номер правил: у обоих должен совпадать
  for(const k in GUNS) delete GUNS[k]; Object.assign(GUNS, window.ARMS);
  const DEF = {w:{pistol:48, rifle:120, sniper:15, heavy:10, flint:5}, n:3, s:'ring', r:6, h:100, g:0, sh:0};
  let cfg = DEF, res = {}, left = 0, css = 1, zoom = 4, nadeAt = -1e9, nades = [], booms = [], puffs = [], nadeId = 0, warnAt = -1e9, glLeft = 0, glAt = -1e9, shield = false, shieldAt = -1e9, swingAt = -1e9, tipAt = -1e9, tip = '', dryMe = false, dryFoe = false, settle = 0;
  const A = window.ARSENAL = {light:{dark:0, torch:0}, ceil:2.6, booms:[], rate:[], kit:Object.keys(DEF.w), nades:[], cam:null, scoped:false, camp:null};
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), hyp = Math.hypot, dot = (a, b) => a[0]*b[0] + a[1]*b[1] + a[2]*b[2];

  /* ---------- слабый телефон: лёгкая графика (готовые картинки вместо 3D, мельче холсты, 30 кадров), правила и темп стрельбы те же ---------- */
  const mem = k => { try{ return localStorage.getItem(k); }catch(e){ return null; } }, keep = (k, v) => { try{ localStorage.setItem(k, v); }catch(e){} };
  const forced = /[?&]lite=(\d)/.exec(location.search), saved = forced ? forced[1] : mem('lite'); A.lite = saved !== null ? saved === '1' : (navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 2;
  A.setLite = (on, byHand) => { A.lite = on; keep('lite', on ? '1' : '0'); if(byHand) keep('liteHand', '1'); if(on && window.guns3dStop) guns3dStop('лёгкая графика'); if(!on && window.guns3dStart) guns3dStart(); resize(); liteBtn.textContent = on ? '⚡ Графика: быстрая' : '✨ Графика: красивая'; };
  /* телефон не успевает: сам переходит на лёгкую; если человек выбрал красивую руками — не спорим */
  A.slow = () => { if(mem('liteHand')) return false; A.setLite(true); return true; };
  resize = () => { W = innerWidth; H = innerHeight; const d = A.low ? .75 : A.lite ? 1 : Math.min(window.devicePixelRatio || 1, 1.5); cv.width = W*d; cv.height = H*d; g.setTransform(d, 0, 0, d, 0, 0); }; addEventListener('resize', () => resize()); resize();
  const liteBtn = document.createElement('button'); liteBtn.id = 'liteBtn'; liteBtn.className = 'alt'; liteBtn.onclick = () => A.setLite(!A.lite, true); $('status').after(liteBtn); liteBtn.textContent = A.lite ? '⚡ Графика: быстрая' : '✨ Графика: красивая';

  /* ---------- распознавание людей: всегда в отдельном потоке, на процессоре — тогда ни стрельба, ни картинка его не ждут ---------- */
  loadDetector = async (from = 0) => {
    if(A.camp && !A.camp.people){ detectorMode = 0; detectorName = 'не нужно'; return {detect:async () => [], dispose(){}}; }      // в «Прохождении» людей искать не нужно
    const threads = !!(window.Worker && window.OffscreenCanvas && window.createImageBitmap), key = 'det21', was = Number(mem(key) === null ? -1 : mem(key)), bad = A.badDet = A.badDet || new Set(); if(from && detectorMode >= 0) bad.add(detectorMode);
    const run = async i => { if(bad.has(i)) return null; status('Подбираю способ распознавания: ' + DETECTORS[i].name + '…'); try{ const c = await DETECTORS[i].make(), ms = await testSpeed(c); if(ms !== null) return {i, ms, c}; if(c.dispose) c.dispose(); }catch(e){ console.warn(DETECTORS[i].name + ': ' + e.message); } return null; };
    let best = null; if(threads){ if(was === 0 || was === 1) best = await run(was); if(!best){ best = await run(1); if(!best || best.ms > 700){ const q = await run(0); if(q && (!best || q.ms < best.ms*.55)){ if(best) best.c.dispose(); best = q; } else if(q) q.c.dispose(); } } }
    for(const i of [3, 2]) if(!best) best = await run(i);                      // в главном потоке — только если иначе никак
    if(!best){ detectorName = 'НЕ РАБОТАЕТ'; detectorMode = DETECTORS.length; throw new Error('Распознавание людей не запускается на этом телефоне'); }
    detectorMode = best.i; detectorName = DETECTORS[best.i].name; detectorThread = DETECTORS[best.i].thread; keep(key, best.i); return best.c;
  };

  /* ---------- вид ---------- */
  const st = document.createElement('style');
  st.textContent = `#gunBtn{display:none!important}
    :root{--hp:clamp(118px,21vw,200px)}
    .bar{width:var(--hp);max-width:none;font-size:clamp(11px,1.6vw,13px);white-space:nowrap}
    #arms{left:calc(18px + env(safe-area-inset-left) + var(--hp));right:calc(18px + env(safe-area-inset-right) + var(--hp));top:calc(4px + env(safe-area-inset-top));display:flex;gap:4px;justify-content:center}
    #arms button{flex:1 1 0;min-width:0;max-width:84px;height:42px;padding:1px 2px;border-radius:9px;background:#000a;border:2px solid #fff3;display:flex;flex-direction:column;align-items:center;justify-content:space-between;touch-action:none}
    #arms button.on{border-color:#ffd54a;background:#3a3216d9}#arms button.no{opacity:.45}
    #arms img{width:100%;height:23px;object-fit:contain;pointer-events:none}#arms span{font-size:clamp(10px,1.5vw,12px);line-height:13px;font-weight:800;white-space:nowrap}
    #arms.many{gap:2px}#arms.many button{padding:1px 0;border-width:1.5px}#arms.many span{font-size:clamp(8.5px,1.25vw,12px);letter-spacing:-.35px}
    video,#game,canvas,.screen{top:0;left:0;right:0;bottom:0}
    #nadeBtn{left:calc(114px + env(safe-area-inset-left));bottom:calc(20px + env(safe-area-inset-bottom));width:54px;height:54px;border-radius:50%;padding:0;background:#182b1edd;border:2px solid #fff9;touch-action:none}
    #nadeBtn img{width:38px;height:41px;object-fit:contain;pointer-events:none;display:block;margin:auto}#nadeBtn b{position:absolute;right:-5px;top:-5px;min-width:20px;height:20px;border-radius:10px;background:#d9362b;font-size:13px;line-height:20px}
    #nadeBtn.no{opacity:.4}#nadeBtn:active{filter:brightness(1.6)}
    #glBtn,#shieldBtn,#knifeBtn{width:62px;height:62px;border-radius:50%;padding:0;background:#1b2430dd;border:2px solid #fff9;touch-action:none}#knifeBtn{right:calc(33px + env(safe-area-inset-right));bottom:calc(116px + env(safe-area-inset-bottom))}#knifeBtn img{width:50px;height:30px;object-fit:contain;pointer-events:none;display:block;margin:auto;transform:rotate(-38deg)}#knifeBtn:active{filter:brightness(1.6)}#glBtn{right:calc(120px + env(safe-area-inset-right));bottom:calc(110px + env(safe-area-inset-bottom))}#shieldBtn{width:46px;height:46px;left:calc(37px + env(safe-area-inset-left));bottom:calc(116px + env(safe-area-inset-bottom))}#shieldBtn img{width:34px!important;height:32px!important}#shieldBtn.on{background:#2f6fedcc}
    #glBtn img,#shieldBtn img{width:46px;height:42px;object-fit:contain;pointer-events:none;display:block;margin:auto}#glBtn b{position:absolute;right:-5px;top:-5px;min-width:22px;height:22px;border-radius:11px;background:#d9362b;font-size:14px;line-height:22px}#glBtn.no{opacity:.4}#glBtn:active{filter:brightness(1.6)}
    #zoomBar{right:calc(22px + env(safe-area-inset-right));top:calc(64px + env(safe-area-inset-top));bottom:calc(122px + env(safe-area-inset-bottom));width:52px;touch-action:none;background:#0009;border:2px solid #fff6;border-radius:26px}
    #zoomBar i{position:absolute;left:50%;top:28px;bottom:28px;width:4px;margin-left:-2px;background:#fff5;border-radius:2px}#zoomBar b{position:absolute;left:4px;right:4px;height:30px;margin-top:-15px;border-radius:15px;background:#ffd54a;color:#111;font-size:13px;line-height:30px;text-align:center}
    #zoomBar u{position:absolute;left:0;right:0;text-align:center;font-size:12px;text-decoration:none;color:#fffc}#zoomBar u:first-of-type{top:6px}#zoomBar u:last-of-type{bottom:6px}
    #boom{pointer-events:none}`;
  document.head.append(st);
  const el = (t, id, c, p) => { const e = document.createElement(t); if(id) e.id = id; if(c) e.className = c; p.append(e); return e; };
  const bc = document.createElement('canvas'); bc.id = 'boom'; video.after(bc); const b2 = bc.getContext('2d');
  const bar = el('div', 'arms', 'hud', $('game')), nb = el('button', 'nadeBtn', 'hud', $('game')); nb.innerHTML = '<img src="i-grenade.webp"><b></b>';
  const gb = el('button', 'glBtn', 'hud hidden', $('game')), sb = el('button', 'shieldBtn', 'hud hidden', $('game')); const kb = el('button', 'knifeBtn', 'hud hidden', $('game')); kb.innerHTML = '<img src="i-knife.webp">'; kb.onpointerdown = e => { e.preventDefault(); knife(); }; gb.innerHTML = '<img src="i-gl.webp"><b></b>'; sb.innerHTML = '<img src="i-shield.webp">';
  const zb = el('div', 'zoomBar', 'hud hidden', $('game')); zb.innerHTML = '<i></i><u></u><b></b><u>0</u>';
  const cells = {}, torchBtn = document.createElement('button'); torchBtn.id = 'torchBtn'; torchBtn.innerHTML = '<img src="i-torch.webp"><span>СВЕТ</span>'; torchBtn.onpointerdown = e => { e.preventDefault(); if(A.camp) A.camp.torch(); }; const num = v => v === Infinity ? '∞' : v;
  function build(){ const many = A.kit.length + (cfg.t ? 1 : 0) > 9; bar.classList.toggle('many', many); document.documentElement.style.setProperty('--hp', many ? 'clamp(104px,16vw,200px)' : 'clamp(118px,21vw,200px)'); bar.textContent = ''; if(cfg.t) bar.append(torchBtn); for(const k of A.kit){ const b = cells[k] = el('button', '', '', bar); b.innerHTML = `<img src="i-${k}.webp"><span></span>`; b.dataset.k = k; b.onpointerdown = e => { e.preventDefault(); pick(k); }; } }
  function setKit(c){
    const w = {}; if(c && c.w) for(const k in ARMS) if(Number.isFinite(c.w[k])) w[k] = c.w[k] < 0 ? -1 : clamp(Math.round(c.w[k]), 1, 999);
    cfg = Object.keys(w).length ? {w, n:clamp(Math.round(+c.n) || 0, 0, 20), s:['ring','cross','dot','mil','chev'].includes(c.s) ? c.s : 'ring', r:clamp(+c.r || 0, 0, 30), h:clamp(Math.round(+c.h) || 100, 10, 1000000), g:w.rifle ? clamp(Math.round(+c.g) || 0, 0, 30) : 0, sh:c.sh ? 1 : 0, t:c.t ? 1 : 0} : DEF; A.ceil = cfg.r ? 2.6 : 0; meHp = foeHp = cfg.h; $('foeBar').firstChild.textContent = cfg.h > 9999 ? 'ВРАГ ' : 'ПРОТИВНИК ';
    A.kit = Object.keys(ARMS).filter(k => cfg.w[k] && k !== 'knife'); if(!A.kit.length) A.kit = ['knife']; A.blade = !!cfg.w.knife && A.kit[0] !== 'knife'; build(); if(A.warmPics) A.warmPics(); if(!A.kit.includes(gun)) gun = switchFrom = A.kit[0]; fill(); if(window.guns3d === 'on' && window.guns3dView) guns3dView.prep(A.blade ? [...A.kit, 'knife'] : A.kit); for(const k of A.kit){ pic('h-' + k); if(POSES['a-' + k]) pic('a-' + k); } if(cfg.g) pic('h-riflegl'); if(A.blade) pic('h-knife'); hud();
  }
  function fill(){ ammo = {}; res = {}; for(const k of A.kit){ const all = cfg.w[k] < 0 ? Infinity : cfg.w[k]; ammo[k] = Math.min(GUNS[k].mag, all); res[k] = all - ammo[k]; } left = cfg.n; glLeft = cfg.g; shield = false; A.gl = cfg.g > 0; }
  /* улучшения из «Прохождения»: own — купленное («rifle.m1» — магазин, «.r1» — перезарядка, «.s» — глушитель) */
  const BASE = {}; A.tune = own => { for(const k in GUNS){ const G = GUNS[k], b = BASE[k] = BASE[k] || {mag:G.mag, reload:G.reload}, n = c => own.includes(k + '.' + c + '2') ? 2 : own.includes(k + '.' + c + '1') ? 1 : 0; G.mag = Math.round(b.mag*(1 + .25*n('m'))); G.reload = Math.round(b.reload*(1 - .15*n('r'))); G.sil = own.includes(k + '.s'); } };
  A.refill = () => { for(const k of A.kit) if(!GUNS[k].melee && res[k] !== Infinity) res[k] += Math.max(GUNS[k].mag > 1 ? GUNS[k].mag : 2, 1); if(cfg.n) left = Math.min(20, left + 1); if(cfg.g) glLeft = Math.min(30, glLeft + 1); hud(); };
  A.setKit = setKit; A.state = () => ({cfg, ammo, res, left, css, zoom, glLeft, shield, hw:hw.now, hwMax:hw.max, max:maxZoom(), nades, booms:booms.length, foe, sensor:!!sensor});

  /* ---------- вибрация: мой выстрел (слабее), попадание в меня и взрыв (важнее: выстрел их не перебивает); выключается на каждом телефоне отдельно ---------- */
  let vib = true, held = 0; try{ vib = LAN.vibOn ? !!LAN.vibOn() : mem('vib') !== '0'; }catch(e){}
  buzz = (p, pri = 2, amp = 255) => { const now = performance.now(), l = [].concat(p), sum = l.reduce((a, b) => a + b, 0); if(!vib && sum) return; if(pri < 2 && now < held) return; if(pri > 1 && sum) held = now + sum; A.buzzed = {p:l, pri, amp}; try{ if(window.LAN && LAN.vibrate) LAN.vibrate(l.join(',') + '@' + amp); else if(navigator.vibrate) navigator.vibrate(l); }catch(e){} };
  const KICK = {pistol:[[45], 150], sniper:[[130], 230], heavy:[[230], 255], flint:[[170], 240], revolver:[[90], 220], bow:[[30], 110], rocket:[[260], 255]};
  const vibBtn = document.createElement('button'); vibBtn.id = 'vibBtn'; vibBtn.className = 'alt'; $('liteBtn').after(vibBtn); const vibLook = () => vibBtn.textContent = vib ? '📳 Вибрация: включена' : '📴 Вибрация: выключена'; vibLook();
  A.setVib = on => { if(!on) buzz(0); vib = on; held = 0; try{ LAN.setVib ? LAN.setVib(on) : keep('vib', on ? '1' : '0'); }catch(e){} vibLook(); if(on) buzz(120); }; vibBtn.onclick = () => A.setVib(!vib);

  /* ---------- звуки ---------- */
  /* громкость: 0…1, хранится на телефоне; 0.7 — как было раньше */
  const lv0 = (k, d) => { const v = parseFloat(mem(k)); return v >= 0 && v <= 1 ? v : d; }, vol2 = v => v*v*2; let vG = lv0('vol', .7), vM = lv0('volM', .5); A.volume = v => { if(v !== undefined){ vG = clamp(v, 0, 1); keep('vol', vG); if(A.out) A.out.gain.value = vol2(vG); } return vG; }; A.musicVol = v => { if(v !== undefined){ vM = clamp(v, 0, 1); keep('volM', vM); if(A.outM) A.outM.gain.value = vM*2; } return vM; }; const noise0 = noise; noise = (d, v, f) => noise0(d, v*Math.min(1, vol2(vG)), f);
  const snd = {}, NAMES = ['pistol','rifle','sniper','heavy','flint','boom','bounce','roll','pin','throw','dry','bolt','magout','magin','rack','pour','ram','cock','revolver','bow','launch','bigboom','gl','swing','stab','clank','debris','plaster','ppsh','pkm','belt']; let bus = null, busOf = null, later = [];
  const unlock0 = unlockAudio, shot0 = gunshot;
  unlockAudio = () => { unlock0(); if(!ac || busOf === ac) return; busOf = ac; bus = ac.createDynamicsCompressor(); bus.threshold.value = -8; bus.ratio.value = 6; bus.attack.value = .001; bus.release.value = .15; { const o = A.out = ac.createGain(), m = A.outM = ac.createGain(); o.gain.value = vol2(A.volume()); m.gain.value = A.musicVol()*2; bus.connect(o); o.connect(ac.destination); m.connect(ac.destination); }
    NAMES.forEach(async n => { try{ snd[n] = await ac.decodeAudioData(await (await fetch('s-' + n + '.ogg')).arrayBuffer()); }catch(e){ console.warn('звук ' + n + ': ' + e); } }); };
  /* pan — число (−1 слева … 1 справа) или место источника [вправо, вверх, вперёд] в метрах: тогда в наушниках слышно и то, что за спиной */
  const HR = !((navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 4) <= 2); A.heard = null;
  /* одновременно звучит ограниченное число звуков: десять одинаковых криков разом на слух — один, а слабому телефону это десять дорожек */
  let voices = 0; const heardAt = {};
  function play(n, vol = 1, delay = 0, rate = 1, pan = 0){ if(!ac || !snd[n]) return null; const t0 = performance.now(), top = A.lite || A.q < .5 ? 12 : 24; if(!delay && Array.isArray(pan)){ if(t0 - (heardAt[n] || -1e9) < 45 || voices >= top && vol < .9 || voices >= top*1.5) return null; heardAt[n] = t0; } const live = ac.state === 'running'; if(live) voices++; const s = ac.createBufferSource(), v = ac.createGain(); if(live) s.onended = () => { voices--; }; s.buffer = snd[n]; s.playbackRate.value = rate; v.gain.value = vol; s.connect(v); if(Array.isArray(pan)){ const [x, y, z] = pan, l = Math.hypot(x, y, z) || 1, back = clamp(-z/l, 0, 1); A.heard = {n, x:x/l, back}; let o = v; if(back > .15){ const f = ac.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 9000 - 7000*back; o.connect(f); o = f; v.gain.value *= 1 - .2*back; } if(HR && voices < 10 && A.q > .5 && ac.createPanner){ const p = ac.createPanner(); p.panningModel = 'HRTF'; p.distanceModel = 'linear'; p.rolloffFactor = 0; if(p.positionX){ p.positionX.value = x/l; p.positionY.value = y/l; p.positionZ.value = -z/l; } else p.setPosition(x/l, y/l, -z/l); o.connect(p); p.connect(bus); v.gain.value *= 1.35; } else if(ac.createStereoPanner){ const p = ac.createStereoPanner(); p.pan.value = clamp(x/l, -1, 1); o.connect(p); p.connect(bus); } else o.connect(bus); } else if(pan && ac.createStereoPanner){ const p = ac.createStereoPanner(); p.pan.value = pan; v.connect(p); p.connect(bus); } else v.connect(bus); s.start(ac.currentTime + delay); return s; }
  /* музыка: три слоя одинаковой длины, играют вместе; громкость слоёв растёт с опасностью */
  const mus = {on:mem('music') !== '0', g:null, n:0}; A.music = d => { if(!ac || !busOf || !mus.on && !mus.g) return; if(!mus.g){ if(!['m1', 'm2', 'm3'].every(n => snd[n])) return; const at = ac.currentTime + .05; mus.g = ['m1', 'm2', 'm3'].map(n => { const s = ac.createBufferSource(), v = ac.createGain(); s.buffer = snd[n]; s.loop = true; v.gain.value = 0; s.connect(v); v.connect(A.outM || bus); s.start(at); return v; }); } d = +d || 0; const k = mus.on && d >= 0 ? 1 : 0, t = [k*(.2 + .1*d), k*.34*clamp(d*2.2 - .5, 0, 1), k*.42*clamp(d*2.4 - 1.3, 0, 1)]; mus.lvl = t; mus.g.forEach((v, i) => v.gain.setTargetAtTime(t[i], ac.currentTime, t[i] > v.gain.value ? .5 : 1.4)); };
  A.musicOn = on => { if(on === undefined) return mus.on; mus.on = on; keep('music', on ? '1' : '0'); if(!on) A.music(-1); return on; }; A.musicState = () => ({on:mus.on, live:!!mus.g, lvl:mus.lvl});
  A.load = async n => { if(snd[n] || !ac) return; try{ snd[n] = await ac.decodeAudioData(await (await fetch('s-' + n + '.ogg')).arrayBuffer()); }catch(e){ console.warn('звук ' + n + ': ' + e); } const l = Object.keys(snd).filter(k => /^r\d+$/.test(k)); if(l.length > 2) delete snd[l.find(k => k !== n)]; };
  /* шум удара считается один раз, а не при каждом укусе */
  const NZ = {}; noise = (dur, vol, freq) => { if(!ac) return; let b = NZ[dur]; if(!b || b.sampleRate !== ac.sampleRate){ const n = Math.floor(ac.sampleRate*dur), d = (b = NZ[dur] = ac.createBuffer(1, n, ac.sampleRate)).getChannelData(0); for(let i = 0; i < n; i++) d[i] = (Math.random()*2 - 1)*Math.pow(1 - i/n, 3); } const s = ac.createBufferSource(), f = ac.createBiquadFilter(), v = ac.createGain(); s.buffer = b; f.type = 'lowpass'; f.frequency.value = freq; v.gain.value = vol; s.connect(f); f.connect(v); v.connect(ac.destination); s.start(); };
  A.play = play; A.voices = () => voices; A.sounds = l => { for(const n of l) if(!NAMES.includes(n)) NAMES.push(n); };
  gunshot = (k, vol, wait = 0) => { if(k === 'knife') return; if(GUNS[k] && GUNS[k].sil && vol >= 1){ play('sil', .8, wait, (k === 'sniper' ? .8 : 1)*(.96 + Math.random()*.08)); if(k === 'sniper') play('bolt', .7, .33); return; } if(!play(k === 'rocket' ? 'launch' : k, vol, wait, .97 + Math.random()*.06)) shot0(GUNS[k] && GUNS[k].auto ? 'rifle' : 'pistol', vol); if(k === 'sniper' && vol >= 1) play('bolt', .7, .33); };
  const cut = () => { later.forEach(s => { try{ s && s.stop(); }catch(e){} }); later = []; };
  reloadSound = sec => { cut(); const L = (n, at, v) => later.push(play(n, v, at*sec)); if(reloadGun === 'flint'){ L('pour', .08, .9); L('pour', .17, .6); for(let i = 0; i < 4; i++) L('ram', .4 + i*.105, .9); L('cock', .92, 1); } else if(reloadGun === 'revolver'){ for(let i = 0; i < 6; i++) L('cock', .15 + i*.11, .5); L('rack', .86, .9); } else if(reloadGun === 'bow'){ L('ram', .15, .8); L('cock', .72, 1); L('magin', .86, .6); } else if(reloadGun === 'pkm'){ L('rack', .05, .8); L('magout', .16, 1); L('magin', .46, 1); L('belt', .58, .9); L('cock', .78, 1); L('rack', .88, 1); } else if(reloadGun === 'rocket'){ L('ram', .2, 1); L('magin', .66, 1); L('rack', .82, 1); } else { L('magout', .1, .9); L('magin', .68, 1); L(reloadGun === 'sniper' ? 'bolt' : 'rack', reloadGun === 'sniper' ? .72 : .8, .9); } };
  switchSound = () => { play('rack', .5, .2, 1.15); };

  /* ---------- зум камеры: сначала сама камера, остальное — увеличением кадра ---------- */
  const hw = {max:1, now:1};
  function maxZoom(){ if(window.EYE) hw.max = clamp(+LAN.maxZoom() || 1, 1, 200); return hw.max >= 2 ? hw.max : 8; }
  function pushHw(z){ if(!window.EYE) return; try{ hw.now = +LAN.setZoom(clamp(z, 1, maxZoom())) || 1; }catch(e){ hw.now = 1; } }
  const optic = () => !!GUNS[gun].optic, total = () => aiming ? (optic() ? zoom : ZOOM) : 1;
  function look(){ css = Math.max(1, total()/hw.now); video.style.transform = css > 1.001 ? 'scale(' + css + ')' : 'none'; }
  applyAim = () => { pushHw(total()); look(); $('aimBtn').classList.toggle('on', aiming); zb.classList.toggle('hidden', !(aiming && optic())); kb.classList.toggle('hidden', !A.blade || aiming && optic()); zoomLook(); };
  function setZoom(z){ zoom = clamp(z, 1, maxZoom()); if(aiming && optic()){ pushHw(zoom); look(); } zoomLook(); } A.setZoom = setZoom;
  function zoomLook(){ const M = maxZoom(), p = Math.log(zoom)/Math.log(M), u = zb.querySelectorAll('u'), b = zb.querySelector('b'); u[0].textContent = '×' + Math.round(M); b.textContent = '×' + (zoom < 10 ? zoom.toFixed(1) : Math.round(zoom)); b.style.top = `calc(28px + (100% - 56px)*${1 - p})`; }
  const slide = e => { e.preventDefault(); const r = zb.getBoundingClientRect(); setZoom(Math.pow(maxZoom(), clamp(1 - (e.clientY - r.top - 28)/(r.height - 56), 0, 1))); };
  zb.onpointerdown = e => { zb.setPointerCapture(e.pointerId); slide(e); }; zb.onpointermove = e => { if(e.buttons) slide(e); };
  // щипок двумя пальцами по экрану
  const touch = new Map(); let pinch = 0;
  cv.addEventListener('pointerdown', e => { touch.set(e.pointerId, [e.clientX, e.clientY]); pinch = 0; }); ['pointerup','pointercancel'].forEach(n => addEventListener(n, e => { touch.delete(e.pointerId); pinch = 0; }));
  addEventListener('pointermove', e => { if(!touch.has(e.pointerId)) return; touch.set(e.pointerId, [e.clientX, e.clientY]); if(touch.size !== 2 || !aiming || !optic()) return; const [a, b] = [...touch.values()], d = hyp(a[0] - b[0], a[1] - b[1]); if(pinch) setZoom(zoom*Math.pow(d/pinch, 1.6)); pinch = d; });
  let hwSeen = 1;                                                             // при каком зуме камеры найдены люди
  toScreen = ([x, y, w, h]) => { const s = Math.max(W/video.videoWidth, H/video.videoHeight)*css*hw.now/hwSeen, ox = (W - video.videoWidth*s)/2, oy = (H - video.videoHeight*s)/2; return [ox + x*s, oy + y*s, w*s, h*s]; };
  /* кадр для поиска человека: из камеры программы или из видео страницы */
  let cycle = 0; const centre0 = detectCentre; detectCentre = async side => { if(!window.EYE) return centre0(side);
    const x0 = (video.videoWidth - side)/2, y0 = (video.videoHeight - side)/2, a = await fetch(`frame?x=${x0.toFixed(1)}&y=${y0.toFixed(1)}&s=${side.toFixed(1)}&k=${cycle}&h=${A.lite ? 480 : 720}`); if(!a.ok) throw new Error('нет кадра камеры');
    const b = await createImageBitmap(await a.blob()); cropCanvas.getContext('2d').drawImage(b, 0, 0, 300, 300); b.close(); window.CAMERA_STILL = cropCanvas; const k = side/300; return (await limit(model.detect(cropCanvas, 6, .4), 15000)).filter(o => o.class === 'person').map(o => [x0 + o.bbox[0]*k, y0 + o.bbox[1]*k, o.bbox[2]*k, o.bbox[3]*k]); };
  detectLoop = async () => {
    if(A.camp && !A.camp.people){ seenAt = 1; people = []; A.camp.loop = false; return; }
    try{ if(video.videoWidth && (!seenAt || !$('game').classList.contains('hidden'))){
      cycle++; const started = performance.now(), z0 = hw.now, side = Math.min(video.videoWidth, video.videoHeight)/css; const s1 = side/nearScale; let found = await detectCentre(s1); found.forEach(p => p.side = s1);
      if(!found.some(underCentre)){ const other = nearScale === 1 ? 2.4 : 1, more = await detectCentre(side/other); more.forEach(p => p.side = side/other); if(more.some(underCentre)) nearScale = other; found = found.concat(more); }
      people = found; hwSeen = z0; seenAt = performance.now(); detMs = seenAt - started; detectFails = 0; track(); } }
    catch(e){ console.warn(e); if(++detectFails >= 3 && detectorMode < DETECTORS.length - 1){ detectFails = 0; detectorName = 'переключаюсь'; try{ model = await loadDetector(detectorMode + 1); }catch(err){ console.warn(err); } } }
    setTimeout(detectLoop, 60);
  };

  /* ---------- куда попала пуля: 0 — голова, 1 — центр корпуса, 2 — край, руки, ноги. Известна только рамка вокруг человека, поэтому доли — по строению тела ---------- */
  targetAt = (px, py) => A.camp ? A.camp.at(px, py) : personAt(px, py);
  const personAt = A.personAt = (px, py) => { if(performance.now() - seenAt > maxAge()) return null; const mid = video.videoHeight/2; for(const p of people){ const r = toScreen(p), [x, y, w, h] = r; if(px > x + w*.12 && px < x + w*.88 && py > y && py < y + h){ const s = (p.side || video.videoHeight)/2*.96; r.low = p[1] + p[3] > mid + s; r.top = p[1] < mid - s; return r; } } return null; };
  function zone(px, py, [x, y, w, h], low, top){ const dx = Math.abs(px - x - w/2)/w, dy = py - y; if(top) return dx < .26 ? 1 : 2;                 // голова за кадром
    const head = low ? w*.42 : h*.145, belt = low ? w*1.35 : h*.53; if(dy <= head) return dx < .22 ? 0 : 2; return dy <= belt && dx < .26 ? 1 : 2; }
  const hurt = (G, z) => z === 0 ? HEAD : z === 1 ? G.dmg : Math.round(G.dmg/2), ZONE = ['В ГОЛОВУ', 'В КОРПУС', 'В КРАЙ']; A.hurtBy = (k, z) => k === 'gl' ? 90 : hurt(GUNS[k], z); const zoneOf = (px, py, b) => b.zone !== undefined ? b.zone : zone(px, py, b, b.low, b.top); A.zone = zone; A.hurt = (k, z) => hurt(GUNS[k], z); A.dealt = 0;

  /* ---------- куда смотрит телефон ---------- */
  let sensor = null, V = {right:[1,0,0], up:[0,0,1], fwd:[0,1,0]};
  /* В программе датчики читает она сама (LAN.pose: «вид;поворот экрана;матрица»), см. DuelSense.kt. kind: 3 — гироскоп, 2 — компас, 1 — только наклон, 0 — датчиков нет.
     Без поворота (1 и 0) мир всегда перед игроком: sensor пуст, наклон вверх и вниз работает. */
  const own = !!(window.LAN && LAN.pose); let kind = -1, raw = ''; A.sense = () => kind;
  function sensePoll(){ if(!own) return; let s = ''; try{ s = String(LAN.pose()); }catch(e){} if(!s || s === raw) return; raw = s; const [k, ang, mt] = s.split(';'), was = kind; kind = +k;
    /* поворот по камере включился: то, что было перед глазами, остаётся перед глазами; выключился — тоже */ if(was !== kind && was >= 0){ if(kind === 4 && was < 2){ const R = mt.split(',').map(Number); turn = Math.atan2(-R[2], -R[5]); } else if(kind < 2 && was === 4){ const h = Math.atan2(V.fwd[0], V.fwd[1]); turn = 0; if(A.turned) A.turned(h); } } if(kind === 0){ sensor = null; V = {right:[1,0,0], up:[0,0,1], fwd:[0,1,0]}; return; } const R = mt.split(',').map(Number); if(R.length !== 9 || R.some(x => !(x*0 === 0))) return; const o = (+ang)*Math.PI/180, so = Math.sin(o), co = Math.cos(o);
    if(kind === 1){ const fz = clamp(-R[8], -1, 1), c = Math.sqrt(1 - fz*fz), rz = R[6]*co - R[7]*so, uz = R[6]*so + R[7]*co, l = hyp(rz, uz), sn = l > .2 ? rz/l : 0, cs = l > .2 ? uz/l : 1, u0 = [0, -fz, c]; let v = {right:[cs, u0[1]*sn, u0[2]*sn], up:[-sn, u0[1]*cs, u0[2]*cs], fwd:[0, c, fz]}; sensor = null; V = v; return; }
    const col = i => [R[i], R[i + 3], R[i + 6]], X = col(0), Y = col(1), Z = col(2), mx = (p, q, u, v) => p.map((x, i) => x*u + q[i]*v); let v = {right:mx(X, Y, co, -so), up:mx(X, Y, so, co), fwd:Z.map(x => -x)}; if(turn) for(const k of ['right', 'up', 'fwd']) v[k] = spinZ(v[k], turn);
    /* компас дрожит: мелкую дрожь сглаживаем сильно, быстрый поворот — почти нет */ if(kind === 2 && sensor){ const d = Math.acos(clamp(v.fwd[0]*sensor.fwd[0] + v.fwd[1]*sensor.fwd[1] + v.fwd[2]*sensor.fwd[2], -1, 1)), q = clamp(d*5, .06, .7), nz = a => { const l = hyp(...a) || 1; return a.map(x => x/l); }; const f = nz(sensor.fwd.map((x, i) => x + (v.fwd[i] - x)*q)), r1 = sensor.right.map((x, i) => x + (v.right[i] - x)*q), w = r1[0]*f[0] + r1[1]*f[1] + r1[2]*f[2], r = nz(r1.map((x, i) => x - f[i]*w)); v = {fwd:f, right:r, up:[r[1]*f[2] - r[2]*f[1], r[2]*f[0] - r[0]*f[2], r[0]*f[1] - r[1]*f[0]]}; }
    sensor = V = v; }
  let flatN = 0; addEventListener('deviceorientation', e => {
    if(own || e.beta === null || e.gamma === null) return; if(!e.alpha && !e.beta && !e.gamma){ if(++flatN > 3) return; } else flatN = 0; const r = Math.PI/180, a = (e.alpha || 0)*r, b = e.beta*r, c = e.gamma*r, sa = Math.sin(a), ca = Math.cos(a), sb = Math.sin(b), cb = Math.cos(b), sc = Math.sin(c), cc = Math.cos(c);
    const X = [ca*cc - sa*sb*sc, sa*cc + ca*sb*sc, -cb*sc], Y = [-sa*cb, ca*cb, sb], Z = [ca*sc + sa*sb*cc, sa*sc - ca*sb*cc, cb*cc], o = ((screen.orientation && screen.orientation.angle) || 0)*r, so = Math.sin(o), co = Math.cos(o), mixv = (p, q, u, v) => p.map((x, i) => x*u + q[i]*v);
    sensor = {right:mixv(X, Y, co, -so), up:mixv(X, Y, so, co), fwd:Z.map(x => -x)}; if(turn) for(const k of ['right', 'up', 'fwd']) sensor[k] = spinZ(sensor[k], turn); V = sensor; });
  /* общий с напарником мир: оба навели телефоны на один предмет — это направление становится нулём */
  let turn = 0; const spinZ = ([x, y, z], a) => [x*Math.cos(a) - y*Math.sin(a), x*Math.sin(a) + y*Math.cos(a), z]; A.align = () => { const h = Math.atan2(V.fwd[0], V.fwd[1]); turn += h; if(sensor) sensor = V = {right:spinZ(V.right, h), up:spinZ(V.up, h), fwd:spinZ(V.fwd, h)}; }; A.unalign = () => { turn = 0; };
  const focal = () => { const w = video.videoWidth || 1280, h = video.videoHeight || 720; return Math.max(w, h)/2/Math.tan(33*Math.PI/180)*Math.max(W/w, H/h)*css*hw.now; };
  function project(p){ const d = [p[0], p[1], p[2] - EYE], z = dot(d, V.fwd); if(z < .12) return null; const f = focal(); return {x:W/2 + dot(d, V.right)/z*f, y:H/2 - dot(d, V.up)/z*f, k:f/z, z}; }
  const flat = v => { const l = hyp(v[0], v[1]); return l < 1e-3 ? [0, 1] : [v[0]/l, v[1]/l]; };
  A.view = v => { V = v; sensor = v; };                                        // для проверок без датчиков

  /* ---------- где противник: направление и расстояние по росту фигуры ---------- */
  let foe = null, miss = 9;
  function track(){
    let best = null; for(const p of people){ const [x, y, w, h] = toScreen(p), off = Math.abs(x + w/2 - W/2); if(!best || off < best.off) best = {off, x, y, w, h, cut:p[1] + p[3] > video.videoHeight*.97 || p[1] < video.videoHeight*.02}; }
    if(!best){ miss++; return; } miss = 0; const f = focal(), a = (best.x + best.w/2 - W/2)/f, d = best.cut ? .52*f/best.w : 1.72*f/best.h;
    foe = {dir:flat(V.fwd.map((q, i) => q + V.right[i]*a)), d:clamp(d, .8, 15), t:performance.now()};
  }
  /* виден ли противник сейчас: 1 — виден, 0 — спрятался, −1 — камера смотрит в сторону */
  function sees(now){ if(!foe) return 0; if(miss < 2 && now - foe.t < maxAge() + 500) return 1; const p = project([foe.dir[0]*foe.d, foe.dir[1]*foe.d, 1]); return p && p.x > W*.08 && p.x < W*.92 ? 0 : now - foe.t < 4000 ? -1 : 0; }

  /* ---------- граната ---------- */
  function throwNade(){
    const now = performance.now(); if(!playing || left <= 0 || blocked(now) || now - nadeAt < 1400 || now - switchAt < SWITCH_MS) return; unlockAudio(); if(reloadUntil) stopReload(); nadeAt = now; left--; firing = false; play('pin', .9); play('throw', .8, .22); hud(); const r = round;
    setTimeout(() => { if(!inRound || r !== round) return;
      const t = performance.now(), pitch = Math.asin(clamp(V.fwd[2], -1, 1)), S = flat(V.fwd), known = foe && t - foe.t < 10000, F = known ? foe.dir : S, d = known ? foe.d : cfg.r ? Math.max(3, cfg.r*.6) : 6;
      const far = pitch < -.95 ? .45 : clamp(5*Math.exp(pitch*1.3), 1.5, 15), a = clamp(.44 + pitch*.5, .17, .87), h = 1.3, v = Math.sqrt(9.81*far*far/(2*Math.cos(a)**2*(h + far*Math.tan(a)))), along = S[0]*F[0] + S[1]*F[1], side = S[0]*F[1] - S[1]*F[0], c = v*Math.cos(a), R3 = x => Math.round(x*1000)/1000;
      const m = {t:'nade', id:++nadeId, round, p:[0, h, .35], v:[c*side, v*Math.sin(a), c*along].map(R3), d:R3(d), r:cfg.r}; send(m); if(A.camp) A.camp.nade(m, F); fly(m, true, F); }, 260);
  }
  A.throwNade = throwNade;
  /* щит поднят: ни стрелять, ни бросать нельзя */
  const say = t => { tip = t; tipAt = performance.now(); }; A.say = say;
  function blocked(now){ if(!shield && now - shieldAt > 260) return false; if(shield) say('ОПУСТИТЕ ЩИТ, ЧТОБЫ СТРЕЛЯТЬ'); return true; }
  function toggleShield(){ const now = performance.now(); if(!cfg.sh || !playing || now - shieldAt < 260) return; shield = !shield; shieldAt = now; firing = false; inPress = 0; if(shield && reloadUntil) stopReload(); if(shield && aiming){ aiming = false; applyAim(); } play(shield ? 'magin' : 'magout', .8); hud(); } A.toggleShield = toggleShield;
  /* ракета и граната из подствольника летят туда, куда смотрит прицел, и рвутся от удара */
  function launch(kind){ const now = performance.now(), known = !A.camp && foe && now - foe.t < 10000, S = flat(V.fwd), F = known ? foe.dir : S, d = known ? foe.d : cfg.r ? Math.max(3, cfg.r*.6) : 6, sp = kind === 'rocket' ? 15 : 17, up = V.fwd[2] + (kind === 'rocket' ? 0 : .06), ch = Math.sqrt(Math.max(.01, 1 - up*up)), R3 = x => Math.round(x*1000)/1000;
    const m = {t:'nade', k:kind, id:++nadeId, round, p:[.08, EYE - .14, .5], v:[sp*ch*(S[0]*F[1] - S[1]*F[0]), sp*up, sp*ch*(S[0]*F[0] + S[1]*F[1])].map(R3), d:R3(d), r:cfg.r}; send(m); if(A.camp) A.camp.nade(m, F); fly(m, true, F); }
  function fireGl(){ const now = performance.now(); if(!playing || gun !== 'rifle' || glLeft <= 0 || now - glAt < 1500 || now - switchAt < SWITCH_MS || reloadUntil || blocked(now)) return; unlockAudio(); glAt = now; glLeft--; recoil = 1.4; if(A.camp) A.camp.shell('gl'); play('gl', 1); play('magin', .7, .9); buzz([120], 1, 230); launch('gl'); hud(); check(); } A.fireGl = fireGl;
  /* полёт считается одинаково на обоих телефонах: x — вправо, y — вверх, z — от бросившего к противнику */
  function fly(m, mine, F){ const L = m.r ? Math.max(m.r, m.d + 1.5) : 0; nades.push({id:m.id, k:m.k || 'hand', mine, F, d:m.d, p:[...m.p], v:[...m.v], q:[0,0,0,1], z0:-(L - m.d)/2, z1:m.d + (L - m.d)/2, w:m.r*.4, wall:!!m.r, t0:performance.now(), n:0, rest:0, floor:false, trail:[]}); if(!mine){ warnAt = performance.now(); buzz([120, 60, 120]); play(m.k === 'rocket' ? 'launch' : m.k === 'gl' ? 'gl' : 'throw', .5); } }
  A.buddyNade = (m, F) => { fly({...m, id:'b' + m.id}, true, F); nades[nades.length - 1].buddy = true; play(m.k === 'rocket' ? 'launch' : m.k === 'gl' ? 'gl' : 'throw', .5); };
  const spot = n => { const [x, y, z] = n.p, X = n.mine ? x : -x, Z = n.mine ? z : n.d - z, F = n.F; return [F[1]*X + F[0]*Z, -F[0]*X + F[1]*Z, y]; };
  function spin(q, w, dt){ const l = hyp(...w); if(l < 1e-4) return q; const s = Math.sin(l*dt/2)/l, [ax, ay, az, aw] = [w[0]*s, w[1]*s, w[2]*s, Math.cos(l*dt/2)], [x, y, z, k] = q, o = [aw*x + ax*k + ay*z - az*y, aw*y - ax*z + ay*k + az*x, aw*z + ax*y - ay*x + az*k, aw*k - ax*x - ay*y - az*z], m = hyp(...o); return o.map(e => e/m); }
  function hitSound(n, v){ const a = spot(n); play('bounce', clamp(v*.28, .08, 1)/(1 + hyp(a[0], a[1])*.12), 0, .9 + Math.random()*.25); }
  function step(n, now){
    const dt = 1/120, until = Math.min(840, Math.floor((now - n.t0)/1000/dt));
    while(n.n < until && !n.done){ n.n++; const p = n.p, v = n.v;
      if(n.k !== 'hand'){ if(n.k === 'gl') v[1] -= 9.81*dt; for(let i = 0; i < 3; i++) p[i] += v[i]*dt; if(p[1] < NR || n.n*dt > 3.5 || n.wall && (Math.abs(p[0]) > n.w || p[2] < n.z0 || p[2] > n.z1 || p[1] > 2.7) || !A.camp && Math.abs(p[0]) < .42 && Math.abs(p[2] - n.d) < .3 && p[1] < 1.9 || A.camp && n.n % 3 === 0 && A.camp.touch(spot(n))){ p[1] = Math.max(p[1], NR); n.done = true; } continue; }
      if(!n.floor) v[1] -= 9.81*dt; for(let i = 0; i < 3; i++) p[i] += v[i]*dt;
      if(p[1] < NR){ p[1] = NR; if(v[1] < -.7){ hitSound(n, -v[1]); v[1] *= -.4; v[0] *= .74; v[2] *= .74; } else if(!n.floor){ v[1] = 0; n.floor = true; play('roll', .25); } }
      if(n.wall){ if(p[0] < -n.w || p[0] > n.w){ p[0] = clamp(p[0], -n.w, n.w); hitSound(n, Math.abs(v[0])); v[0] *= -.52; } if(p[2] < n.z0 || p[2] > n.z1){ p[2] = clamp(p[2], n.z0, n.z1); hitSound(n, Math.abs(v[2])); v[2] *= -.52; } }
      const s = hyp(v[0], v[2]); if(n.floor){ const k = Math.max(0, s - 1.25*dt)/(s || 1); v[0] *= k; v[2] *= k; if(s < .06) n.rest += dt; }
      if(n.rest > .6 || n.n*dt >= LIMIT) n.done = true; }
    const a = spot(n), last = n.at || a, fd = Math.min(.05, (now - (n.last || now))/1000); n.last = now; n.at = a; if(fd > 0) n.q = n.floor ? spin(n.q, [-(a[1] - last[1])/fd/.055, (a[0] - last[0])/fd/.055, 0], fd) : spin(n.q, [-7*n.F[1] , 7*n.F[0], 2.5], fd);
    if(n.k !== 'hand'){ const u = [a[0] - last[0], a[1] - last[1], a[2] - last[2]], l = hyp(...u); if(l > 1e-3 && window.FOES) n.q = FOES.qft([0, 0, -1], u.map(x => x/l)); }
    if(!n.floor){ n.trail.push(a); if(n.trail.length > (n.k === 'rocket' ? 44 : 14)) n.trail.shift(); } else n.trail.shift();
  }
  /* осколки: вплотную 50 %, дальше меньше, с 6 м — 10 %, дальше 8 м не достают; за укрытием — ничего */
  const BLAST = {hand:[50, 10, 1, 6, 8], gl:[90, 15, .9, 5, 6], rocket:[200, 40, 1.6, 7, 9]};      // вплотную, на краю, до скольки метров полный, где край, дальше — ничего
  A.boomAt = (at, k = 'hand') => burst({k, at, p:at, mine:false}, performance.now());                 // для проверок
  /* тряска экрана — силами видеокарты, без пересчёта страницы */
  let shookAt = -1e9; const SHAKE = ['none', 'translate(-12px,6px)', 'translate(10px,-8px)', 'translate(-6px,-4px)', 'none'].map(t => ({transform:t})), shake = A.shake = () => { const t = performance.now(); if(t - shookAt < (A.low || A.q < .6 ? 900 : 160)) return; shookAt = t; if(document.body.animate) document.body.animate(SHAKE, 300); };
  const shards = (d, k = 'hand') => { const [a, b, x, y, z] = BLAST[k] || BLAST.hand; return d > z ? 0 : Math.round(a - (a - b)*clamp((d - x)/(y - x), 0, 1)); }; A.shards = shards;
  function burst(n, now){
    A.lastSpot = n.p; const a = n.at, near = hyp(a[0], a[1], a[2] - EYE); booms.push(makeBoom(a, now, n.k === 'rocket' ? 2.1 : n.k === 'gl' ? .85 : 1)); play(n.k === 'rocket' ? 'bigboom' : 'boom', clamp(1.25/(1 + near*.07), .3, 1.2), near/340, .95 + Math.random()*.1); const vol = clamp(1.1/(1 + near*.1), .25, 1)*(n.k === 'rocket' ? 1.2 : 1); play('debris', vol*.9, .28 + near/340, .92 + Math.random()*.16); if(A.ceil){ play('plaster', vol, .55, .92 + Math.random()*.16); if(near < 6.5) hazeAt = now; } near < 4 ? buzz([500, 60, 260, 60, 140]) : near < 8 ? buzz([320, 60, 160], 2, 220) : buzz([200], 2, 140);
    if(near < 9) shake();
    // своя граната ранит и бросившего: у ног — 20 %, дальше меньше, с 4 м не достаёт
    if(n.mine && inRound){ const self = Math.round((n.buddy ? 10 : 20)*clamp(1 - (hyp(a[0], a[1]) - .9)/3.1, 0, 1)); A.selfHit = self; if(self && !block('hand')){ say((n.buddy ? 'ОСКОЛКИ НАПАРНИКА −' : 'СВОИ ОСКОЛКИ −') + self + '%'); takeHit(self); if(!inRound) return; } }
    if(A.camp){ A.camp.blast(a, n.k); return; }
    if(!n.mine || !inRound) return; const s = sees(now), at = s && foe ? [foe.dir[0]*foe.d, foe.dir[1]*foe.d] : null, dmg = at ? shards(hyp(a[0] - at[0], a[1] - at[1]), n.k) : 0; n.dmg = dmg; A.lastBurst = {s, dmg};
    if(dmg){ marker = 1; effects.push({x:W/2, y:H*.5, hit:true, soft:true, dmg, t:now}); if(solo && !A.camp){ foeHp = Math.max(0, foeHp - dmg); if(foeHp === 0) setTimeout(() => playing && finish(true), 400); } else send({t:'frag', round, dmg, k:n.k}); hud(); }
    else effects.push({x:W/2, y:H*.5, hit:true, soft:true, dmg:0, why:s ? 'ОСКОЛКИ НЕ ДОСТАЛИ' : foe ? 'ПРОТИВНИК В УКРЫТИИ' : 'НИКОГО НЕ ЗАДЕЛО', t:now});
  }

  /* ---------- взрыв ---------- */
  const puff = (stops) => { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'); for(let i = 0; i < 26; i++){ const a = Math.random()*6.28, r = Math.random()*30, R = 18 + Math.random()*18, u = x.createRadialGradient(64 + Math.cos(a)*r, 64 + Math.sin(a)*r, 0, 64 + Math.cos(a)*r, 64 + Math.sin(a)*r, R); stops.forEach(([p, q]) => u.addColorStop(p, q)); x.fillStyle = u; x.fillRect(0, 0, 128, 128); } return c; };
  const HOT = puff([[0, 'rgba(255,250,215,.55)'], [.5, 'rgba(255,205,90,.25)'], [1, 'rgba(255,150,30,0)']]), FIRE = puff([[0, 'rgba(255,170,50,.42)'], [.5, 'rgba(235,85,12,.24)'], [1, 'rgba(150,25,0,0)']]), SMOKE = puff([[0, 'rgba(52,48,45,.3)'], [.6, 'rgba(66,62,58,.15)'], [1, 'rgba(80,76,72,0)']]), WHITE = puff([[0, 'rgba(226,224,218,.26)'], [.6, 'rgba(206,204,198,.12)'], [1, 'rgba(196,194,188,0)']]);
  const rnd = (a, b) => a + Math.random()*(b - a), dome = () => { const a = Math.random()*6.283, u = Math.random(); const h = Math.sqrt(1 - u*u); return [Math.cos(a)*h, Math.sin(a)*h, u]; };
  /* Взрыв быстрой графики — готовые кадры: огонь и дым заранее сложены из клубов, в бою это две-четыре картинки на взрыв, сколько бы клубов в нём ни было. */
  const BN = 12, BP = (navigator.deviceMemory || 4) <= 2 ? 144 : 208, BX = {}; const bookOf = (k, life, half, fn) => { const c = BX[k] = document.createElement('canvas'); c.width = BP*4; c.height = BP*3; c.life = life; c.half = half; c.done = 0; c.step = () => { const i = c.done, x = c.getContext('2d'); x.save(); x.beginPath(); x.rect((i % 4)*BP, (i/4|0)*BP, BP, BP); x.clip(); x.translate((i % 4 + .5)*BP, ((i/4|0) + .8)*BP); fn(x, (i + .35)/BN*life, BP/2/half); x.restore(); c.done++; }; return c; };
  const blot = (x, img, X, Y, s, a, r) => { if(a <= 0) return; x.save(); x.globalAlpha = Math.min(1, a); x.translate(X, Y); x.rotate(r); x.drawImage(img, -s/2, -s/2, s, s); x.restore(); };
  { const fl = Array.from({length:22}, () => ({d:dome(), r:rnd(.2, 1.4), s:rnd(.5, 1.2), l:rnd(.4, .68), a:rnd(0, 6.28), w:rnd(-2, 2)})), sm = Array.from({length:22}, () => ({d:dome(), r:rnd(.3, 1.7), s:rnd(.9, 1.8), l:rnd(2, 3.2), a:rnd(0, 6.28), w:rnd(-.5, .5), up:rnd(.25, .7), o:rnd(0, .16)}));
    bookOf('fire', .68, 2.6, (x, t, m) => { x.globalCompositeOperation = 'lighter'; for(const o of fl){ if(t > o.l) continue; const u = t/o.l, q = o.r*(1 - Math.exp(-t*11)), X = o.d[0]*q*m, Y = -(o.d[2]*q + .25 + t*.8)*m; blot(x, FIRE, X, Y, o.s*(.7 + 1.3*u)*m, (1 - u)**.8, o.a + o.w*t); if(u < .45) blot(x, HOT, X, Y, o.s*(.6 + u)*m, 1 - u/.45, o.a); } });
    bookOf('smoke', 3.2, 3.6, (x, t, m) => { for(const o of sm){ const q = t - o.o; if(q < 0 || q > o.l) continue; const u = q/o.l, r = o.r*(1 - Math.exp(-q*4)); blot(x, SMOKE, o.d[0]*r*m, -(o.d[2]*r + o.up*q + .2)*m, o.s*(.5 + 1.4*Math.sqrt(u))*m, Math.min(1, q*7)*(1 - u)**1.6, o.a + o.w*q); } });
    (function next(){ const c = BX.fire.done < BN ? BX.fire : BX.smoke.done < BN ? BX.smoke : null; if(!c) return; c.step(); setTimeout(next, 16); })(); }
  const SCORCH = puff([[0, 'rgba(10,8,6,.5)'], [.6, 'rgba(12,9,7,.25)'], [1, 'rgba(13,10,8,0)']]);
  /* кадр из книги с плавным переходом в следующий; p — точка на полу под взрывом */
  const page = (c, p, t, z, al, flip) => { if(t < 0 || t >= c.life || al <= 0) return; const v = Math.max(0, t/c.life*BN - .35), i = Math.min(BN - 1, v|0), m = v - i, s = Math.min(c.half*2*z*p.k, W*2.2); reset(); for(const [j, a] of m > .04 && i < BN - 1 && A.q > .55 && !A.low ? [[i, 1 - m], [i + 1, m]] : [[i, i < BN - 1 ? 1 : 1 - Math.max(0, m)]]){ if(j >= c.done || a < .03) continue; b2.globalAlpha = Math.min(1, a*al); b2.setTransform(flip ? -bd : bd, 0, 0, bd, p.x*bd, p.y*bd); b2.drawImage(c, (j % 4)*BP, (j/4|0)*BP, BP, BP, -s/2, -s*.8, s, s); } reset(); };
  /* Запас скорости: 1 — телефон успевает, меньше — новых капель, искр и осколков становится меньше. Урон, темп стрельбы и сами противники от этого не меняются. */
  A.q = 1; let pace = 16, tickAt = 0; const pacing = now => { const d = now - tickAt; tickAt = now; if(d <= 0 || d > 400) return; pace += (Math.min(d, 120) - pace)*(d > pace ? .16 : .05); const to = clamp(1 - (pace - 21)/22, .25, 1); A.q += (to - A.q)*(to < A.q ? .3 : .02); }; A.pace = () => pace;
  function makeBoom(at, t, z = 1){ const mk = (n, f) => Array.from({length:Math.ceil(n*(A.lite ? .2 : 1)*(.3 + .7*A.q))}, f); return {at, t, z, flip:Math.random() < .5,
    flake:A.ceil ? mk(90, () => { const r = 3.2*Math.sqrt(z)*Math.sqrt(Math.random()), a = Math.random()*6.283; return {x:Math.cos(a)*r, y:Math.sin(a)*r, w:.04 + r/30 + (Math.random() < .6 ? Math.random()*.35 : Math.random()*2.6), v:rnd(2.2, 5), s:rnd(.008, .05)*(Math.random() < .2 ? 1.8 : 1), a:Math.random()*6.28, o:rnd(4, 14), c:200 + Math.random()*50|0}; }) : [], dust:A.ceil ? mk(14, () => { const r = 2.8*Math.sqrt(Math.random()), a = Math.random()*6.283; return {x:Math.cos(a)*r, y:Math.sin(a)*r, w:.05 + Math.random()*.7, l:rnd(2, 4), s:rnd(.9, 1.9), a:Math.random()*6.28, v:rnd(.25, .7)}; }) : [],
    spark:mk(64, () => ({d:dome(), v:rnd(5, 19), l:rnd(.25, .8)})), junk:mk(28, () => ({d:dome(), v:rnd(2.5, 9), l:rnd(.7, 1.4), s:rnd(.012, .04)}))}; }
  const sprite = (img, p, size, alpha, a) => { const s = size*p.k; if(alpha <= 0 || s < 1) return; const q = Math.min(s, A.lite ? 900 : 2600); b2.globalAlpha = alpha; b2.setTransform(bd*Math.cos(a), bd*Math.sin(a), -bd*Math.sin(a), bd*Math.cos(a), p.x*bd, p.y*bd); b2.drawImage(img, -q/2, -q/2, q, q); };
  A.put = (img, x, y, c, s, l, t, w, h) => { b2.setTransform(bd*c, bd*s, -bd*s, bd*c, x*bd, y*bd); b2.drawImage(img, l, t, w, h); };
  let bd = 1, dirty = false; const reset = () => b2.setTransform(bd, 0, 0, bd, 0, 0);
  function drawBoom(b, now){
    const Z = b.z, t = Math.max(0, now - b.t)/1000/(Z > 1.5 ? 1.35 : 1), c = b.at, at = (o, r, up = 0) => project([c[0] + o.d[0]*r*Z, c[1] + o.d[1]*r*Z, Math.max(.03, c[2] + o.d[2]*r*Z + up*Z)]);
    const pretty = window.guns3d === 'on' && !(window.guns3dView && guns3dView.fx.cheap);                                      // облако, осколки и пыль рисует 3D
    const pg = project([c[0], c[1], .01]), tilt = clamp(EYE/hyp(c[0], c[1], EYE), .05, 1);
    // подпалина и ударная волна по полу
    reset(); b2.globalCompositeOperation = 'source-over'; const so = Math.max(0, 1 - t/4.4)*(pretty ? clamp((t - .35)*1.6, 0, 1) : 1); if(pg){ if(so > .02){ const r = 1.25*Z*pg.k; b2.globalAlpha = .85*so; b2.drawImage(SCORCH, pg.x - r, pg.y - r*tilt, r*2, r*2*tilt); } if(t < .5){ const r = 6.5*(1 - Math.exp(-t*7))*Z*pg.k; b2.globalAlpha = .6*(1 - t*2); b2.strokeStyle = '#fff3d8'; b2.lineWidth = 9*(1 - t*2) + 1; b2.beginPath(); b2.ellipse(pg.x, pg.y, r, r*tilt, 0, 0, 7); b2.stroke(); } }
    if(!pretty){ if(pg){ if(booms.length - booms.indexOf(b) <= (A.q < .6 ? 1 : 3)) page(BX.smoke, pg, t, Z, .95, b.flip); b2.globalCompositeOperation = 'lighter'; page(BX.fire, pg, t, Z, 1, b.flip); }
    /* искры и осколки одного цвета рисуются одной линией за раз */
    reset(); b2.globalCompositeOperation = 'source-over'; if(t < 1.4){ b2.globalAlpha = clamp(1.6 - t*1.3, 0, 1); b2.fillStyle = '#1c1713'; for(const o of b.junk){ if(t > o.l) continue; const p = at(o, o.v*t, -4.9*t*t); if(p){ const s = Math.max(1.2, o.s*p.k); b2.fillRect(p.x - s/2, p.y - s/2, s, s*.7); } } }
    if(t < .8){ b2.globalCompositeOperation = 'lighter'; b2.lineCap = 'round'; b2.globalAlpha = clamp(1.15 - t*1.4, 0, 1); b2.strokeStyle = t < .2 ? '#fff0b8' : '#ff9a3c'; b2.lineWidth = Math.max(1.4, pg ? .018*pg.k : 1.4); b2.beginPath(); for(const o of b.spark){ if(t > o.l) continue; const w = q => at(o, o.v*(1 - Math.exp(-q*2.2))/2.2, -4.9*q*q), p = w(t), z = w(Math.max(0, t - .035)); if(p && z){ b2.moveTo(z.x, z.y); b2.lineTo(p.x, p.y); } } b2.stroke(); }
    // побелка: крошка и пластинки сыплются с потолка, лежат на полу, пыль оседает
    b2.globalCompositeOperation = 'source-over'; const T1 = (now - b.t)/1000; for(const o of b.dust){ const q = T1 - o.w; if(q < 0 || q > o.l) continue; const p = project([c[0] + o.x, c[1] + o.y, A.ceil - .15 - o.v*q]); if(p) sprite(WHITE, p, o.s*(.6 + 1.1*Math.sqrt(q/o.l)), Math.min(1, q*4)*(1 - q/o.l)*.8, o.a); } reset();
    b2.globalAlpha = clamp((5.2 - T1)*1.5, 0, 1); b2.fillStyle = '#dedbd2'; for(const o of b.flake){ const q = T1 - o.w; if(q < 0) continue; const z = Math.max(.012, A.ceil - o.v*(q - o.v/9.8*(1 - Math.exp(-9.8*q/o.v)))), p = project([c[0] + o.x, c[1] + o.y, z]); if(!p) continue; const s = Math.max(1.4, o.s*p.k*1.1), k = z > .02 ? .35 + .65*Math.abs(Math.sin((o.a + o.o*q)*.7)) : .4; b2.fillRect(p.x - s/2, p.y - s*k/2, s, s*k); } }
    if(t < .09){ const p = project(c); if(p) sprite(HOT, p, 5*Z, 1, 0); }
    reset(); b2.globalCompositeOperation = 'source-over'; const near = hyp(c[0], c[1]); if(t < .3){ b2.globalAlpha = .85*Math.exp(-t*13)*clamp(1.5 - near/12, .25, 1); b2.fillStyle = '#fff6e0'; b2.fillRect(0, 0, W, H); } b2.globalAlpha = 1;
  }
  function drawWorld(now){
    for(const n of nades) step(n, now); const done = nades.filter(n => n.done); if(done.length){ nades = nades.filter(n => !n.done); done.forEach(n => burst(n, now)); check(); }
    A.nades = nades; A.cam = {...V, f:focal(), eye:EYE}; A.scoped = aiming && optic() && now - switchAt > SWITCH_MS*.5;
    booms = booms.filter(b => now - b.t < 5400*(b.z > 1.5 ? 1.2 : 1)); if(booms.length > (A.lite ? 4 : 8)) booms.shift(); A.booms = booms; if(!nades.length && !booms.length && !dirty && !A.camp) return; bd = A.low ? .55 : A.lite ? A.camp ? 1 : .6 : Math.min(window.devicePixelRatio || 1, 1.25); const w = Math.round(W*bd), h = Math.round(H*bd); if(bc.width !== w || bc.height !== h){ bc.width = w; bc.height = h; } reset(); b2.clearRect(0, 0, W, H); dirty = nades.length + booms.length > 0; if($('game').classList.contains('hidden')) return;
    if(A.camp) A.camp.draw(b2, now);
    for(const n of nades){ const p = project(n.at), s = project([n.at[0], n.at[1], .005]); if(s){ const r = .07*s.k, tilt = clamp(EYE/hyp(n.at[0], n.at[1], EYE), .12, 1), h2 = 1 + n.at[2]*1.2; b2.globalAlpha = .5/h2; b2.fillStyle = '#000'; b2.beginPath(); b2.ellipse(s.x, s.y, r*h2, r*h2*tilt, 0, 0, 7); b2.fill(); }
      if(n.k !== 'hand'){ const big = n.k === 'rocket'; n.trail.forEach((q, i) => { if(i % 2) return; const c = project(q); if(c) sprite(WHITE, c, (big ? .5 : .22)*(1.5 - i/n.trail.length), (.15 + .5*i/n.trail.length)*(big ? 1 : .6), i); }); if(p && big){ b2.globalCompositeOperation = 'lighter'; sprite(HOT, p, .75 + Math.random()*.3, 1, 0); sprite(FIRE, p, 1.3, .8, 1); b2.globalCompositeOperation = 'source-over'; } reset(); }
      else b2.strokeStyle = '#fff', n.trail.forEach((q, i) => { const a = i && project(n.trail[i - 1]), c = project(q); if(a && c){ b2.globalAlpha = i/n.trail.length*.6; b2.lineWidth = Math.max(1, .03*c.k); b2.beginPath(); b2.moveTo(a.x, a.y); b2.lineTo(c.x, c.y); b2.stroke(); } }); b2.globalAlpha = 1;
      if(p && (A.lite || window.guns3d !== 'on')){ const q = clamp(.24*p.k, 20, H*.26); if(n.k === 'hand') { b2.save(); b2.translate(p.x, p.y); b2.rotate(n.floor ? n.at[0]*9 + n.at[1]*9 : (now - n.t0)/90); b2.drawImage(nb.querySelector('img'), -q/2, -q/2, q, q); b2.restore(); } } }
    for(const b of booms) try{ drawBoom(b, now); }catch(e){ if(!A.badBoom){ A.badBoom = 1; console.warn('взрыв: ' + e); } reset(); b2.globalAlpha = 1; b2.globalCompositeOperation = 'source-over'; }
  }
  function markNades(now){ for(const n of nades){ if(n.k !== 'hand' && n.mine) continue; const p = project(n.at); if(!p) continue; const r = Math.max(15, .16*p.k) + 3*Math.sin(now/70); g.globalAlpha = .9; g.strokeStyle = '#ff3b30'; g.lineWidth = 2.5; g.beginPath(); g.arc(p.x, p.y, r, 0, 7); g.stroke(); label(hyp(n.at[0], n.at[1]).toFixed(1) + ' м', p.x, p.y - r - 6, 13, '#ff8a7e'); g.globalAlpha = 1; } }

  /* ---------- оружие готовой картинкой (снята с тех же 3D-моделей): слабый телефон или нет 3D ---------- */
  const POSES = window.POSES || {}, pics = {}; const pic = n => { if(!pics[n]){ pics[n] = new Image(); pics[n].src = n + '.webp'; } return pics[n]; };
  const FL = document.createElement('canvas'); FL.width = FL.height = 96; { const x = FL.getContext('2d'), u = x.createRadialGradient(48, 48, 0, 48, 48, 48); u.addColorStop(0, '#fffbe8'); u.addColorStop(.25, '#ffe08af0'); u.addColorStop(.55, '#ff9a3c70'); u.addColorStop(1, '#ff600000'); x.fillStyle = u; x.fillRect(0, 0, 96, 96); }
  drawGun = now => { const dk = A.light.dark; dim = dk > .3 ? A.light.torch ? .68 : .84 : 0; gunPic(now); };
  let dim = 0; const dimmed = new Map(), shade = im => { if(!dim) return im; const key = im.src + dim; let c = dimmed.get(key); if(!c){ if(dimmed.size > 6) dimmed.clear(); c = document.createElement('canvas'); c.width = im.naturalWidth; c.height = im.naturalHeight; const x = c.getContext('2d'); x.drawImage(im, 0, 0); x.globalCompositeOperation = 'source-atop'; x.fillStyle = `rgba(0,0,0,${dim})`; x.fillRect(0, 0, c.width, c.height); dimmed.set(key, c); } return c; };
  /* Руки быстрой графики: слои (оружие без магазина, рука с магазином, рука у затвора) и пути движения сняты с 3D-моделей, см. reel.js. На кадр — две-три картинки. */
  const RL = window.REEL || {}, box4 = (n, P, dx = 0, dy = 0) => { const im = pic(n); if(!P || !im.naturalWidth) return false; g.drawImage(shade(im), W/2 + (P[0] + dx)*H, H/2 + (P[1] + dy)*H, (P[2] - P[0])*H, (P[3] - P[1])*H); return true; };
  const mid4 = P => [(P[0] + P[2])/2, (P[1] + P[3])/2];
  function hand(k, u, dx = 0, dy = 0, front){ const R = RL[k], n = R.F.length - 1, q = clamp(u, 0, 1)*n, i = Math.min(n, q|0), a = R.F[i], b = R.F[Math.min(n, i + 1)], m = a[1] === b[1] ? q - i : 0, S = R.S[a[1]]; if(!S || front !== undefined && !!S[8] !== front) return; const im = pic('r-' + k + '-' + a[1]); if(!im.naturalWidth) return; const L = j => a[j] + (b[j] - a[j])*m, an = a[4] + Math.atan2(Math.sin(b[4] - a[4]), Math.cos(b[4] - a[4]))*m, s = L(5)/S[7]; if(!(s > .2 && s < 5)) return; g.save(); g.translate(W/2 + (L(2) + dx)*H, H/2 + (L(3) + dy)*H); g.rotate(an - S[6]); g.scale(s, s); g.drawImage(shade(im), (S[0] - S[4])*H, (S[1] - S[5])*H, (S[2] - S[0])*H, (S[3] - S[1])*H); g.restore(); }
  /* u — доля перезарядки; k — чьи слои, base — картинка покоя. Оружие поднимается, рука делает своё, оружие опускается */
  function reel(k, base, u){ const R = RL[k], P = POSES[base]; if(!R || !P) return false; const w = Math.min(ease(u/.14), ease((1 - u)/.14)), f = R.F[Math.min(R.F.length - 1, Math.round(u*(R.F.length - 1)))], b = f[6] && R.o ? 'o' : 'n', B = R[b]; if(!pic('r-' + k + '-' + b).naturalWidth || !pic(base).naturalWidth) return false; const c0 = mid4(P), c1 = mid4(R.n || B), dx = c1[0] - c0[0], dy = c1[1] - c0[1], v = 1 - w; hand(k, u, -dx*v, -dy*v + v*v*.05, false); if(w < .5){ g.save(); const X = W/2 + (c0[0] + dx*w)*H, Y = H/2 + (c0[1] + dy*w)*H; g.translate(X, Y); g.rotate(-.22*w); g.translate(-X, -Y); box4(base, P, dx*w, dy*w); g.restore(); } else { g.save(); const X = W/2 + (c1[0] - dx*v)*H, Y = H/2 + (c1[1] - dy*v)*H; g.translate(X, Y); g.rotate(.3*v); g.translate(-X, -Y); box4('r-' + k + '-' + b, B, -dx*v, -dy*v); g.restore(); } hand(k, u, -dx*v, -dy*v, true); return true; }
  /* картинки набора загружаются заранее, а не в миг первой перезарядки */
  A.warmPics = () => { if(!A.lite) return; const l = ['nade']; for(const k of [...A.kit, ...(A.blade ? ['knife'] : []), ...(cfg.g ? ['gl'] : [])]) l.push(k); for(const k of l){ const R = RL[k]; if(POSES['h-' + k]) pic('h-' + k); if(R){ R.S.forEach((_, i) => pic('r-' + k + '-' + i)); for(const b of ['n', 'o']) if(R[b]) pic('r-' + k + '-' + b); } } };
  const gunPic = now => {
    { const ms = now - nadeAt; if(RL.nade && ms >= 0 && ms < 655) hand('nade', ms/660); }
    { const ms = now - swingAt, q = (switchPose(now).gun || gun) === 'knife' && ms >= 40 && ms < 385 ? RL.knife : 0; if(q){ const T7 = [70, 110, 150, 190, 240, 300, 350]; let i = 0; while(i < 6 && ms > (T7[i] + T7[i + 1])/2) i++; if(box4('r-knife-' + i, q.S[i])) return; } }
    if(!reloadUntil && gun === 'rifle' && cfg.g && now - glAt < 1450 && now >= glAt && !switchPose(now).gun && now - switchAt > SWITCH_MS && !switchPose(now).drop && reel('gl', 'h-riflegl', (now - glAt)/1450)) return;
    if(reloadUntil && RL[reloadGun] && reel(reloadGun, reloadGun === 'rifle' && cfg.g ? 'h-riflegl' : 'h-' + reloadGun, 1 - (reloadUntil - now)/GUNS[reloadGun].reload)) return;
    if(aiming && GUNS[gun].optic && A.scoped) return; const sw = switchPose(now), k = sw.gun || gun, n = aiming && !sw.gun && POSES['a-' + k] && !reloadUntil ? 'a-' + k : k === 'rifle' && cfg.g && POSES['h-riflegl'] ? 'h-riflegl' : 'h-' + k, P = POSES[n], im = pic(n); if(!P || !im.naturalWidth) return;
    const t = reloadUntil ? 1 - (reloadUntil - now)/GUNS[reloadGun].reload : -1, dip = t < 0 ? 0 : ease(t/.12)*(1 - ease((t - .88)/.12)), e = k === 'knife' ? 1e9 : now - lastShot, sw2 = k === 'knife' ? Math.sin(clamp((now - swingAt)/380, 0, 1)*Math.PI) : 0, kick = e < 0 || e > 400 ? 0 : (e < 25 ? e/25 : Math.exp(-(e - 25)/70))*Math.min(1.8, GUNS[gun].kick), px = W/2 + P[2]*H, py = H*1.05;
    g.save(); g.translate(px, py); if(sw2) g.translate(-sw2*H*.42, -sw2*H*.34); g.rotate(dip*.22 + sw.drop*.3 + kick*.03 - sw2*.3); g.scale(1 + kick*.05, 1 + kick*.05); g.translate(-px, -py + (sw.drop*.85 + dip*(.12 + .03*Math.sin(now/160)) + kick*.012)*H); g.drawImage(shade(im), W/2 + P[0]*H, H/2 + P[1]*H, (P[2] - P[0])*H, (P[3] - P[1])*H);
    if(e >= 0 && e < 55 && gun !== 'bow'){ const r = H*(.1 + .06*GUNS[gun].kick); g.globalCompositeOperation = 'lighter'; g.drawImage(FL, W/2 + P[4]*H - r, H/2 + P[5]*H - r, r*2, r*2); } A.muz = [W/2 + P[4]*H, H/2 + P[5]*H]; g.restore();
  };

  /* ---------- кровь на экране дуэли: капли разлетаются от раны и падают, у каждой блик; внутри — рваное пятно ---------- */
  splat = () => ({blob:Array.from({length:3}, () => ({a:rnd(0, 6.28), k:rnd(.5, 1), x:rnd(-7, 7), y:rnd(-7, 7), n:rnd(3, 6)|0, q:rnd(0, 6)})), drops:Array.from({length:A.lite ? 16 : 34}, () => { const a = rnd(0, 6.283), v = 40 + 330*Math.random()**2; return {x:Math.cos(a)*v, y:Math.sin(a)*v*.8 - rnd(20, 130), r:rnd(1, 5.5)*(1 - v/600), d:rnd(0, .03)}; }), mist:Array.from({length:7}, () => ({a:rnd(0, 6.28), d:rnd(6, 40), s:rnd(26, 60)}))});
  const RED = puff([[0, 'rgba(120,6,8,.4)'], [.6, 'rgba(95,3,5,.2)'], [1, 'rgba(70,0,2,0)']]);
  drawSplat = (e, age) => { const t = age/1000, S = e.drops, k = Math.min(1, age/70), al = age < 550 ? 1 : Math.max(0, 1 - (age - 550)/350); g.save(); g.translate(e.x, e.y); for(const m of S.mist){ const s = m.s*(.5 + 2.2*Math.sqrt(t)); g.globalAlpha = Math.max(0, 1 - t*2.4)*.8; g.drawImage(RED, Math.cos(m.a)*m.d*(1 + t*3) - s/2, Math.sin(m.a)*m.d*(1 + t*3) - s/2, s, s); }
    g.globalAlpha = al; for(const b of S.blob){ const R0 = 15*b.k*k, u = g.createRadialGradient(b.x - 3, b.y - 3, 0, b.x, b.y, R0*1.3); u.addColorStop(0, '#8d0b0e'); u.addColorStop(.6, '#5e0407'); u.addColorStop(1, '#360103'); g.fillStyle = u; g.beginPath(); for(let i = 0; i <= 40; i++){ const w = i/40*6.283, r = R0*(.62 + .16*Math.sin(w*b.n + b.q) + .34*Math.pow(Math.abs(Math.sin(w*(b.n + 1.5) + b.q)), 7)); g.lineTo(b.x + Math.cos(w)*r, b.y + Math.sin(w)*r); } g.fill(); }
    for(const d of S.drops){ const q = t - d.d; if(q < 0) continue; const f = (1 - Math.exp(-q*3.4))/3.4, x = d.x*f, y = d.y*f + 420*q*q, vx = d.x*Math.exp(-q*3.4), vy = d.y*Math.exp(-q*3.4) + 840*q, v = hyp(vx, vy), r = Math.max(.7, d.r); g.save(); g.translate(x, y); g.rotate(Math.atan2(vy, vx)); g.fillStyle = '#6a0508'; g.beginPath(); g.moveTo(r, 0); g.quadraticCurveTo(r*.6, r, -r*(1 + v/160), 0); g.quadraticCurveTo(r*.6, -r, r, 0); g.fill(); if(r > 2){ g.fillStyle = '#ff9a90aa'; g.beginPath(); g.arc(r*.25, -r*.3, r*.2, 0, 7); g.fill(); } g.restore(); } g.restore(); };

  /* ---------- стрельба и перезарядка ---------- */
  /* Выстрелы уходят противнику пачками не чаще раза в 0,12 с: первый — сразу. */
  let pack = null, packAt = -1e9, packTimer = 0; const flush = () => { clearTimeout(packTimer); packTimer = 0; if(pack){ send({t:'fire', round, ...pack}); pack = null; packAt = performance.now(); } };
  function fired(z){ if(pack && pack.gun !== gun) flush(); pack = pack || {gun, n:0, z:[0, 0, 0]}; pack.n++; if(z >= 0) pack.z[z]++; const w = 120 - (performance.now() - packAt); if(w <= 0) flush(); else if(!packTimer) packTimer = setTimeout(flush, w); }
  /* Очередь идёт по часам: если телефон задумался, пропущенные за это время выстрелы делаются сразу, темп у всех одинаковый. */
  let inPress = 0;
  function volley(until){ const G = GUNS[gun]; if(!firing || !G.auto || !playing) return; if(reloadUntil || until - switchAt < SWITCH_MS || until - nadeAt < 620){ inPress = 0; return; } if(inPress && until - lastShot > 1200) lastShot = until - 1200; for(let i = 0; i < 13 && firing && inPress && until - lastShot >= G.delay; i++) if(!shoot(lastShot + G.delay, i)) break; if(!inPress) shoot(until); }
  A.volley = volley;
  function stopReload(){ reloadUntil = 0; cut(); }
  function pick(k){ const now = performance.now(); if(k === gun || !cfg.w[k] || now - switchAt < SWITCH_MS || now - nadeAt < 500) return; unlockAudio(); if(reloadUntil) stopReload(); switchFrom = gun; switchAt = now; gun = k; firing = false; if(aiming){ aiming = false; applyAim(); } switchSound(); hud(); } A.pick = pick;
  const pose0 = switchPose; switchPose = now => { const ks = (now - swingAt)/430; if(A.blade && ks >= 0 && ks < 1) return {gun:'knife', drop:ks < .12 ? .35*(1 - ks/.12) : ks > .8 ? (ks - .8)*3 : 0}; const sh = clamp((now - shieldAt)/220, 0, 1), q = shield ? sh : 1 - sh; if(q > 0 && cfg.sh && now - shieldAt < 1e8) return {gun:null, drop:q}; const t = (now - nadeAt)/620; if(t >= 0 && t < 1) return {gun:null, drop:Math.sin(Math.min(1, t)*Math.PI)*.75}; return pose0(now); };
  shoot = (now, extra = 0) => {
    const G = GUNS[gun]; if(A.blade && now - swingAt < 430) return false; if(!playing || reloadUntil || now - switchAt < SWITCH_MS || now - nadeAt < 620 || now - lastShot < G.delay - .5) return false; if(shield || now - shieldAt < 200){ blocked(now); firing = false; return false; }
    if(G.melee) return stab(now, G); if(ammo[gun] <= 0){ if(firing) play('dry', .9); firing = false; return false; }
    lastShot = now; inPress++; A.extra = extra; if(A.camp) A.camp.fired(gun); if(A.rate.push(now) > 400) A.rate.shift(); ammo[gun]--; recoil = G.kick; shotFlash = 1; if(extra < 3) gunshot(gun, 1, extra*G.delay/1000); if(KICK[gun]) buzz(KICK[gun][0], 1, KICK[gun][1]); else if(inPress % 4 === 1) buzz([45, 55, 45, 55, 45, 55, 45], 1, 170);
    if(gun === 'flint'){ const m = (window.guns3d === 'on' && window.guns3dView && guns3dView.muz) || A.muz || [W/2 + 20, H/2 + 40]; for(let i = 0; i < (A.lite ? 7 : 16); i++) puffs.push({x:m[0], y:m[1], vx:rnd(-70, 40), vy:rnd(-80, 10), s:rnd(60, 150), a:rnd(0, 6), l:rnd(900, 2300), t:now + rnd(0, 90)}); }
    if(G.shell){ if(A.camp) A.camp.shell(gun); launch(G.shell); hud(); check(); return true; }
    // цель захвачена — попадание точное; снайперские без прицела бьют куда попало
    const aim0 = G.optic && !aiming ? null : targetAt(W/2, H/2), locked = aim0 && aim0.human ? null : aim0, wide = G.spread*(aiming ? G.optic ? .02 : .25 : 1), spread = locked ? Math.min(wide, locked[2]*.3, locked[1] + locked[3] - H/2 - 1, H/2 - locked[1] - 1) : wide, a = Math.random()*Math.PI*2, r = Math.random()*spread, x = W/2 + Math.cos(a)*r, y = H/2 + Math.sin(a)*r, hit = targetAt(x, y), z = hit ? zoneOf(x, y, hit) : -1, dmg = hit ? hurt(G, z) : 0; A.dealt += dmg;
    if(effects.length > (A.lite ? 2 : 9)) effects.splice(0, effects.length - (A.lite ? 2 : 9)); effects.push({x, y, hit:!!hit, dmg, z, t:now, drops:hit && !hit.human && !A.camp ? splat() : null, human:!!(hit && hit.human)});
    if(!solo) fired(z); if(A.camp) A.camp.shot(gun, hit, z, dmg, x, y); if(hit && !hit.human){ marker = 1; if(!extra) z ? tone(.04, 1900, 1500, .07, .25) : (tone(.04, 2600, 2500, .1, .3), tone(.13, 3400, 3300, .12, .3)); if(solo && !A.camp){ foeHp = Math.max(0, foeHp - dmg); if(foeHp === 0) setTimeout(() => playing && finish(true), 250); } }
    hud(); check(); return true;
  };
  /* нож: только вплотную */
  function knife(){ const now = performance.now(), K = GUNS.knife; if(!A.blade || !playing || now - swingAt < K.delay || now - switchAt < SWITCH_MS || now - nadeAt < 620 || blocked(now)) return; unlockAudio(); if(aiming){ aiming = false; applyAim(); } stab(now, K); } A.knife = knife;
  function stab(now, G){ swingAt = now; if(!A.blade) lastShot = now; firing = false; play('swing', .9); let hit = null, z = 1; if(A.camp){ hit = A.camp.near(G.melee); z = hit ? hit.zone : 1; } else { const b = targetAt(W/2, H/2); if(b && foe && foe.d < G.melee){ hit = b; z = zoneOf(W/2, H/2, b); } }
    const dmg = hit ? hurt(G, z) : 0; if(hit){ marker = 1; play('stab', 1, .1); buzz([70], 1, 220); effects.push({x:W/2, y:H/2, hit:true, dmg, z, t:now, drops:A.camp ? null : splat()}); A.dealt += dmg; if(A.camp) A.camp.hit(hit.foe, z, dmg, 'knife'); else if(!solo) fired(z); } else if(!A.camp && targetAt(W/2, H/2)) say('ПОДОЙДИТЕ БЛИЖЕ'); hud(); return true; }
  // нажатие срабатывает сразу; отпустили — досчитываем выстрелы ровно до этого мига
  $('fireBtn').onpointerdown = e => { e.preventDefault(); unlockAudio(); const now = performance.now(); firing = true; inPress = 0; shoot(now); };
  const release = e => { if(!firing) return; const at = e && e.timeStamp > 0 && e.timeStamp <= performance.now() ? e.timeStamp : performance.now(); volley(at); firing = false; inPress = 0; flush(); if(GUNS[gun].auto) buzz(0, 1); }; A.release = release;
  ['pointerup', 'pointercancel', 'pointerleave'].forEach(n => $('fireBtn').addEventListener(n, release, true));
  startReload = (now = performance.now()) => { if(!playing || reloadUntil || GUNS[gun].melee || shield && blocked(now) || now - switchAt < SWITCH_MS || now - lastShot < (gun === 'sniper' ? 1200 : 250) || ammo[gun] >= GUNS[gun].mag) return; if(!res[gun]){ play('dry', .7); return; } reloadGun = gun; reloadUntil = now + GUNS[gun].reload; reloadSound(GUNS[gun].reload/1000); hud(); };
  /* у обоих ничего не осталось — побеждает тот, у кого больше здоровья */
  function check(){ if(A.camp || cfg.g && glLeft) return; if(pack && !A.kit.some(k => ammo[k] > 0 || res[k] > 0)) flush(); if(!inRound || dryMe || nades.length || left > 0 || A.kit.some(k => !GUNS[k].melee && (ammo[k] > 0 || res[k] > 0))) return; dryMe = true; send({t:'dry', round}); both(); }
  function both(){ if(!dryMe || !dryFoe || !inRound) return; clearTimeout(settle); const r = round; settle = setTimeout(() => { if(!inRound || r !== round) return; const same = meHp === foeHp; finish(meHp > foeHp); if(same){ $('endTitle').textContent = 'НИЧЬЯ'; $('endTitle').style.color = '#ffd54a'; } $('endNote').textContent = 'У обоих кончились патроны и гранаты'; }, 1500); }
  /* Счётчики обновляются не чаще раза в кадр и только те, что изменились: раньше страница пересчитывалась на каждый выстрел и попадание. */
  const tx = (e, v) => { v = String(v); if(e.textContent !== v) e.textContent = v; }, wd = (e, v) => { v = Math.round(v*10)/10 + '%'; if(e.style.width !== v) e.style.width = v; }, cl = (e, c, on) => { on = !!on; if(e.classList.contains(c) !== on) e.classList.toggle(c, on); }; Object.assign(A, {tx, wd});
  let drawn = 0, hudQ = false; hud = () => { if(playing && performance.now() - drawn < 90) hudQ = true; else hudNow(); };
  const hudNow = () => { hudQ = false; tx($('meHp'), meHp); wd($('meFill'), meHp/cfg.h*100); if(!A.camp){ tx($('foeHp'), foeHp); wd($('foeFill'), foeHp/cfg.h*100); }
    for(const k of A.kit){ const b = cells[k]; if(!b) continue; cl(b, 'on', k === gun); cl(b, 'no', !ammo[k] && !res[k]); const s = b.sp || (b.sp = b.querySelector('span')); tx(s, GUNS[k].melee ? '∞' : k === gun && reloadUntil ? 'заряд…' : ammo[k] + '/' + num(res[k])); const c = ammo[k] ? '#fff' : '#ff8a5e'; if(s.col !== c) s.style.color = s.col = c; }
    tx(nb.querySelector('b'), left); cl(nb, 'no', left <= 0); cl(nb, 'hidden', !cfg.n); cl(gb, 'hidden', !cfg.g || gun !== 'rifle'); cl(gb, 'no', !glLeft); tx(gb.querySelector('b'), glLeft); cl(kb, 'hidden', !A.blade || aiming && optic()); cl(sb, 'hidden', !cfg.sh); cl(sb, 'on', shield); if(A.camp) A.camp.hud(); };
  const round0 = newRound; newRound = () => { cut(); nades = []; booms = []; puffs = []; nadeAt = glAt = shieldAt = swingAt = -1e9; shield = false; dryMe = dryFoe = false; clearTimeout(settle); unlockAudio(); round0(); meHp = foeHp = cfg.h; fill(); hud(); };
  takeHit = (dmg = 20, head = false) => { meHp = Math.max(0, meHp - dmg); hud(); send({t:'hp', hp:meHp, round}); const red = $('red'); red.style.transition = 'none'; red.style.opacity = Math.min(.8, .35 + dmg/110); clearTimeout(redTimer); redTimer = setTimeout(() => { red.style.transition = ''; red.style.opacity = 0; }, 180); shake(); buzz(head ? [420, 60, 420] : dmg >= 80 ? [380] : dmg >= 40 ? [110, 50, 200] : [90, 50, 90]); if(head) label2 = performance.now(); noise(.3, .9, 300); if(meHp <= 0) finish(false); };
  /* щит держит всё, кроме снайперских винтовок и ракеты */
  function block(k){ if(!shield || PIERCE[k]) return false; blkAt = performance.now(); play('clank', .9, 0, .92 + Math.random()*.16); buzz([60], 2, 200); send({t:'blk', round}); return true; } A.block = block;
  let label2 = -1e9, blkAt = -1e9; var hazeAt;
  const msg0 = onMessage, nums = (a, l) => Array.isArray(a) && a.length === 3 && a.every(x => Number.isFinite(x) && Math.abs(x) <= l);
  onMessage = m => {
    if(m.t === 'hit'){ lastPing = Date.now(); if(m.round === round && inRound && meHp > 0 && GUNS[m.gun]) takeHit(GUNS[m.gun].dmg); }
    else if(m.t === 'fire'){ lastPing = Date.now(); const G = GUNS[m.gun], n = clamp(Math.round(+m.n) || 0, 0, 14), z = [0, 1, 2].map(i => clamp(Math.round(+(m.z || [])[i]) || 0, 0, n)); if(!G || m.round !== round || !inRound) return; if(playing && !G.silent) for(let i = 0; i < Math.min(n, 4); i++) gunshot(m.gun, .3, i*G.delay/1000); const d = z.reduce((q, c, i) => q + c*hurt(G, i), 0); if(d && z[0] + z[1] + z[2] <= n && meHp > 0 && !block(m.gun)) takeHit(d, z[0] > 0); }
    else if(m.t === 'blk'){ lastPing = Date.now(); effects.push({x:W/2, y:H*.5, hit:true, soft:true, dmg:0, why:'ЩИТ! НЕ ПРОБИТ', t:performance.now()}); }
    else if(m.t === 'frag'){ lastPing = Date.now(); if(m.round === round && inRound && meHp > 0 && !block(m.k === 'rocket' ? 'rocket' : 'hand')) takeHit(clamp(Math.round(+m.dmg) || 0, 0, 200)); }
    else if(m.t === 'nade'){ lastPing = Date.now(); if(m.round === round && inRound && nades.length < 8 && ['hand', 'gl', 'rocket', undefined].includes(m.k) && nums(m.p, 5) && nums(m.v, 40) && m.d > 0 && m.d < 40) fly({id:'f' + m.id, k:m.k, p:m.p, v:m.v, d:m.d, r:clamp(+m.r || 0, 0, 30)}, false, foe && performance.now() - foe.t < 10000 ? foe.dir : flat(V.fwd)); }
    else if(m.t === 'dry'){ lastPing = Date.now(); if(m.round === round){ dryFoe = true; both(); } }
    else msg0(m);
  };
  myInfo = () => ({t:'info', v:RULES, det:detectorName, ms:Math.round(detMs), sees:!!targetAt(W/2, H/2), z:[hw.max, maxZoom()], eye:window.EYE, sn:!!sensor, g3:String(window.guns3d), lite:A.lite, fps:Math.round(A.fps || 0), au:ac ? Object.keys(snd).length : -1});
  foeLine = () => { if(solo || !conn) return null; if(!foeInfo ? Date.now() - roundAt > 6000 : foeInfo.v !== RULES) return ['Разные версии игры: обновите Talk Wi-Fi на обоих телефонах', '#ff6a5e']; if(!foeInfo) return null; if(foeInfo.det === 'НЕ РАБОТАЕТ') return ['У противника не работает распознавание людей', '#ff6a5e']; return ['Противник: ' + (foeInfo.sees ? 'ЦЕЛИТСЯ В ВАС' : 'вас не видит в прицеле') + ' · ' + (foeInfo.ms/1000).toFixed(1) + ' с', foeInfo.sees ? '#ff6a5e' : '#ddd']; };

  /* ---------- прицелы и подсказки ---------- */
  /* Надпись с обводкой — самое дорогое на экране: та, что повторяется, рисуется один раз в свою картинку */
  const LB = new Map(); let lbK = 0;
  function label(s, x, y, size, color, bold = 800){ s = String(s); const k = cv.width/W || 1; if(k !== lbK){ lbK = k; LB.clear(); } const key = s + '|' + size + color + bold; let e = LB.get(key); if(e){ LB.delete(key); LB.set(key, e); if(e.c){ g.drawImage(e.c, Math.round((x - e.w/2)*k)/k, Math.round((y - size*1.15)*k)/k, e.w, e.h); return; } if(++e.n > 2){ g.font = bold + ' ' + size + 'px system-ui'; const c = e.c = document.createElement('canvas'), w = Math.ceil((g.measureText(s).width + 12)*k), h = Math.ceil(size*1.65*k), q = c.getContext('2d'); c.width = w; c.height = h; e.w = w/k; e.h = h/k; q.setTransform(k, 0, 0, k, 0, 0); q.font = g.font; q.textAlign = 'center'; q.lineWidth = 4; q.strokeStyle = '#000c'; q.strokeText(s, e.w/2, size*1.15); q.fillStyle = color; q.fillText(s, e.w/2, size*1.15); return label(s, x, y, size, color, bold); } } else { LB.set(key, {n:1}); if(LB.size > 90) LB.delete(LB.keys().next().value); }
    g.font = bold + ' ' + size + 'px system-ui'; g.textAlign = 'center'; g.lineWidth = 4; g.strokeStyle = '#000c'; g.strokeText(s, x, y); g.fillStyle = color; g.fillText(s, x, y); }
  function reticle(x, y, r, color, w){
    const L = (...p) => { for(let i = 0; i < p.length; i += 4){ g.moveTo(x + p[i], y + p[i + 1]); g.lineTo(x + p[i + 2], y + p[i + 3]); } }, paint = () => { g.strokeStyle = '#0009'; g.lineWidth = w + 2; g.stroke(); g.strokeStyle = color; g.lineWidth = w; g.stroke(); }, s = cfg.s; g.beginPath();
    if(s === 'ring'){ g.arc(x, y, r, 0, 7); L(r - 10, 0, r + 10, 0, 10 - r, 0, -r - 10, 0, 0, r - 10, 0, r + 10, 0, 10 - r, 0, -r - 10); paint(); }
    else if(s === 'cross'){ const q = r*.22; L(q, 0, r, 0, -q, 0, -r, 0, 0, q, 0, r, 0, -q, 0, -r); paint(); }
    else if(s === 'mil'){ L(-r, 0, r, 0, 0, -r, 0, r); for(let i = -4; i <= 4; i++) if(i){ const p = i*r/5, h = i % 2 ? 4 : 8; L(p, -h, p, h, -h, p, h, p); } paint(); }
    else if(s === 'chev'){ const q = Math.max(9, r*.2); L(-q, q, 0, 0, 0, 0, q, q); for(let i = 1; i <= 3; i++) L(-q*(1 - i*.22), q + i*q*.8, q*(1 - i*.22), q + i*q*.8); paint(); }
    if(s === 'dot' || s === 'ring' || s === 'cross'){ g.fillStyle = s === 'dot' ? '#ff2a1e' : color === '#fff' || color === '#101010' ? '#ff3b30' : color; g.beginPath(); g.arc(x, y, s === 'dot' ? 5 : 2.5, 0, 7); g.fill(); if(s === 'dot'){ g.globalAlpha = .3; g.beginPath(); g.arc(x, y, 11, 0, 7); g.fill(); g.globalAlpha = 1; } }
  } A.reticle = reticle;
  drawSight = () => {
    const cx = W/2, cy = H/2, box = targetAt(cx, cy), on = !!box, G = GUNS[gun], z = on ? zoneOf(cx, cy, box) : -1;
    if(A.scoped){ const k = recoil*9, R = Math.min(W, H)*.47, y = cy - k; g.fillStyle = '#000'; g.beginPath(); g.rect(0, 0, W, H); g.moveTo(cx + R, y); g.arc(cx, y, R, 0, Math.PI*2, true); g.closePath(); g.fill('evenodd'); const v = g.createRadialGradient(cx, y, R*.8, cx, y, R); v.addColorStop(0, '#0000'); v.addColorStop(1, '#000d'); g.fillStyle = v; g.beginPath(); g.arc(cx, y, R, 0, 7); g.fill(); g.strokeStyle = '#2b2f33'; g.lineWidth = 5; g.stroke(); reticle(cx, y, R*(cfg.s === 'ring' ? .45 : .82), on ? '#ff3b30' : '#101010', 1.6); if(cfg.s !== 'mil' && cfg.s !== 'cross'){ g.strokeStyle = '#111c'; g.lineWidth = 3; g.beginPath(); [[1, 0], [-1, 0], [0, 1]].forEach(([a, b]) => { g.moveTo(cx + a*R*.6, y + b*R*.6); g.lineTo(cx + a*R, y + b*R); }); g.stroke(); } }
    else reticle(cx, cy, aiming ? 46 : Math.min(G.spread, H*.17), on ? '#ff3b30' : '#fff', 2);
    label((box && box.human ? A.camp && A.camp.co ? '✋ НАПАРНИК' : '✋ ЧЕЛОВЕК — НЕ СТРЕЛЯТЬ' : on ? '● ' + ['ГОЛОВА', 'ЦЕНТР', 'КРАЙ'][z] + ' −' + hurt(G, z) + '%' : 'цели нет') + (detMs ? ' · ' + (detMs/1000).toFixed(1) + ' с' : ''), cx, 64, box && box.human ? 17 : 14, box && box.human ? '#5ad1ff' : on ? z ? '#ff6a5e' : '#ffd54a' : '#fff', 700);
  };
  drawHints = now => {
    const cx = W/2, cy = H/2, hz = (now - (hazeAt || -1e9))/1000; if(hz > .25 && hz < 5){ g.globalAlpha = .34*clamp((hz - .25)*1.6, 0, 1)*Math.pow(clamp(1 - hz/5, 0, 1), 1.3)*(1 - A.light.dark*.8); g.fillStyle = '#cfcabd'; g.fillRect(0, 0, W, H); g.globalAlpha = 1; }                       // близкий взрыв: белёсая пыль в воздухе
    for(const p of puffs){ const t = now - p.t; if(t < 0 || t > p.l) continue; const u = t/p.l, s = p.s*(.4 + 2*Math.sqrt(u)); g.save(); g.globalAlpha = (1 - u)*.9; g.translate(p.x + p.vx*t/1000, p.y + p.vy*t/1000); g.rotate(p.a + u*.6); g.drawImage(WHITE, -s/2, -s/2, s, s); g.restore(); } puffs = puffs.filter(p => now - p.t < p.l); markNades(now); { const t = (now - nadeAt)/280; if(t >= 0 && t < 1 && !(A.lite ? RL.nade : window.guns3dView && guns3dView.arms && guns3dView.arms.R) && !nades.some(n => n.mine && !n.buddy && now - n.t0 < 300)){ const q = H*(.5 - .32*t), u = t*t; g.save(); g.globalAlpha = 1; g.translate(W*(.36 + .13*t), H*(1.12 - .72*Math.sin(Math.min(1, t*1.15)*Math.PI/2)) + u*H*.06); g.rotate(-.9 + t*2.6); g.drawImage(nb.querySelector('img'), -q/2, -q/2, q, q); g.restore(); } }
    if(reloadUntil){ const rest = Math.max(0, reloadUntil - now), t = 1 - rest/GUNS[reloadGun].reload; g.lineWidth = 5; g.strokeStyle = '#7beaff'; g.beginPath(); g.arc(cx, cy, 68, -Math.PI/2, -Math.PI/2 + t*Math.PI*2); g.stroke(); label('ПЕРЕЗАРЯДКА ' + (rest/1000).toFixed(rest > 9950 ? 0 : 1) + ' с', W*.2, cy, 16, '#a6f8ff', 900); if(reloadGun === 'flint') label(t < .3 ? 'насыпаю порох' : t < .4 ? 'кладу пулю' : t < .84 ? 'забиваю шомполом' : 'взвожу курок', W*.2, cy + 20, 13, '#ffe6b0', 700); }
    else if(!ammo[gun] && !GUNS[gun].melee) label(res[gun] ? 'ПУСТО — НАЖМИТЕ «ЗАРЯД»' : 'ПАТРОНЫ КОНЧИЛИСЬ', W*.2, cy, 15, '#ff6a5e', 900); else if(GUNS[gun].mag > 5 && ammo[gun] <= GUNS[gun].mag*.25) label('МАЛО ПАТРОНОВ', W*.2, cy, 15, '#ff8a5e', 900);
    if(now - tipAt < 1300) label(tip, cx, H*.3, 18, '#ffd54a', 900);
    const f = foeLine(); if(f) label(f[0], cx, 82, 13, f[1], 700); if(now - warnAt < 1800 && nades.some(n => !n.mine)) label('⚠ ГРАНАТА! ПРЯЧЬТЕСЬ', cx, H*.36, 26, '#ff3b30', 900);
    if(window.GUNS3D_SOFT && window.CAMERA_STILL) g.drawImage(CAMERA_STILL, 10, 100, 110, 110);      // проверочная сборка: что видит распознаватель
    if(now - label2 < 1200) label('ВАМ ПОПАЛИ В ГОЛОВУ', cx, H*.36, 22, '#ff3b30', 900);
    if(marker > .05){ g.save(); g.globalAlpha = Math.min(1, marker*1.4); g.strokeStyle = '#fff'; g.lineWidth = 4; g.beginPath(); [[1,1],[1,-1],[-1,1],[-1,-1]].forEach(([x, y]) => { g.moveTo(cx + x*9, cy + y*9); g.lineTo(cx + x*21, cy + y*21); }); g.stroke(); g.restore(); }
  };
  let plate = null;
  function shieldPic(){ const w = Math.round(W*1.1), h = Math.round(H*1.12); if(plate && plate.width === w && plate.height === h) return plate; const c = plate = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'), sx = w*.2, sy = h*.33, sw = w*.6, sh = h*.17; const u = x.createLinearGradient(0, 0, w, h); u.addColorStop(0, '#2b3036'); u.addColorStop(.45, '#181b1f'); u.addColorStop(1, '#0d0f11'); x.fillStyle = u; x.beginPath(); x.roundRect(0, 0, w, h, h*.09); x.fill();
    for(let i = 0; i < w*h/900; i++){ const v = Math.random()*70|0; x.fillStyle = `rgba(${v + 20},${v + 22},${v + 26},.22)`; x.fillRect(Math.random()*w, Math.random()*h, 1 + Math.random()*3, 1); } for(let i = 0; i < 40; i++){ x.strokeStyle = `rgba(190,200,210,${Math.random()*.12})`; x.lineWidth = .5 + Math.random(); x.beginPath(); const a = Math.random()*w, b = Math.random()*h; x.moveTo(a, b); x.lineTo(a + Math.random()*90 - 45, b + Math.random()*40 - 20); x.stroke(); }
    x.strokeStyle = '#3c434b'; x.lineWidth = h*.022; x.beginPath(); x.roundRect(h*.03, h*.03, w - h*.06, h - h*.06, h*.07); x.stroke(); x.fillStyle = '#23282e'; x.beginPath(); x.roundRect(sx - h*.05, sy - h*.05, sw + h*.1, sh + h*.1, h*.05); x.fill(); x.strokeStyle = '#4d5660'; x.lineWidth = 3; x.stroke(); const bolts = []; for(let i = 0; i <= 8; i++) bolts.push([sx - h*.026 + (sw + h*.052)*i/8, sy - h*.026], [sx - h*.026 + (sw + h*.052)*i/8, sy + sh + h*.026]); for(const [a, b] of bolts){ const q = x.createRadialGradient(a - 1, b - 1, 0, a, b, h*.012); q.addColorStop(0, '#aeb7c0'); q.addColorStop(1, '#2a2f35'); x.fillStyle = q; x.beginPath(); x.arc(a, b, h*.011, 0, 7); x.fill(); }
    // ручка и ремень с внутренней стороны
    x.fillStyle = '#101214'; x.beginPath(); x.roundRect(w*.36, h*.62, w*.28, h*.16, h*.03); x.fill(); x.fillStyle = '#2d333a'; x.beginPath(); x.roundRect(w*.41, h*.655, w*.18, h*.05, h*.025); x.fill(); x.fillStyle = '#5b646e'; x.fillRect(w*.41, h*.66, w*.18, h*.008); x.globalCompositeOperation = 'destination-out'; x.beginPath(); x.roundRect(sx, sy, sw, sh, h*.02); x.fill(); x.globalCompositeOperation = 'source-over'; const gl = x.createLinearGradient(sx, sy, sx + sw, sy + sh); gl.addColorStop(0, 'rgba(190,220,235,.16)'); gl.addColorStop(.4, 'rgba(255,255,255,.02)'); gl.addColorStop(.55, 'rgba(230,245,255,.16)'); gl.addColorStop(.62, 'rgba(255,255,255,.02)'); gl.addColorStop(1, 'rgba(160,190,210,.12)'); x.fillStyle = gl; x.fillRect(sx, sy, sw, sh); return c; }
  function drawShield(now){ if(!cfg.sh) return; const t = clamp((now - shieldAt)/220, 0, 1), q = shield ? ease(t) : 1 - ease(t); if(q <= 0) return; const c = shieldPic(), hit = Math.max(0, 1 - (now - blkAt)/180); g.save(); g.translate(W/2 + Math.sin(now/40)*hit*7, H/2 + (1 - q)*H*1.15 + hit*9); g.rotate(hit*.012); g.drawImage(c, -c.width/2, -c.height/2); if(hit){ g.globalAlpha = hit*.35; g.fillStyle = '#ffd9a0'; g.fillRect(-c.width/2, -c.height/2, c.width, c.height); } g.restore(); }
  /* Ошибка в одном кадре не останавливает игру: следующий кадр рисуется всегда */
  let bad = 0; const oops = (what, e) => { if(++bad < 6) console.warn(what + ': ' + (e && e.stack || e)); try{ g.setTransform(cv.width/W, 0, 0, cv.height/H, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; reset(); b2.globalAlpha = 1; b2.globalCompositeOperation = 'source-over'; }catch(q){} }; A.bad = () => bad;
  frame = now => { requestAnimationFrame(frame); try{ tick(now); }catch(e){ oops('кадр', e); } };
  const tick = now => {
    pacing(now); sensePoll(); volley(performance.now()); if(A.camp) A.camp.step(now); if(A.lite && now - drawn < 29)return; drawn = now; if(hudQ) hudNow();
    g.clearRect(0, 0, W, H); if(reloadUntil && now >= reloadUntil){ const n = Math.min(GUNS[reloadGun].mag - ammo[reloadGun], res[reloadGun]); ammo[reloadGun] += n; res[reloadGun] -= n; reloadUntil = 0; later = []; hud(); }
    shotFlash *= .72; marker *= .84; drawWorld(now);
    if(!$('game').classList.contains('hidden')){
      if(performance.now() - seenAt < maxAge()){ const h2 = A.camp && A.camp.people; g.strokeStyle = h2 ? '#5ad1ff' : '#ffd54a99'; g.lineWidth = h2 ? 3 : 2; people.map(toScreen).forEach(([x, y, w, h]) => { g.strokeRect(x, y, w, h); if(h2) label(A.camp && A.camp.co ? 'НАПАРНИК' : 'ЧЕЛОВЕК', x + w/2, Math.max(100, y - 6), 13, '#5ad1ff', 800); }); }
      effects = effects.filter(e => now - e.t < (e.soft || e.human ? 1500 : e.hit ? 900 : 350));
      effects.forEach(e => { const age = Math.max(0, now - e.t); if(e.hit){ if(e.drops) drawSplat(e, age); if(age < (e.soft || e.human ? 1400 : 400)) e.human ? label(A.camp && A.camp.co ? 'НАПАРНИКУ −' + Math.round(e.dmg/2) + '%' : 'ЭТО ЧЕЛОВЕК! ВАМ −' + e.dmg + '%', W*.72, H*.4, 20, '#5ad1ff', 900) : e.dmg ? label((e.soft ? 'ОСКОЛКИ' : ZONE[e.z] || 'ПОПАДАНИЕ') + ' −' + e.dmg + '%', W*.76, H*(e.soft ? .5 : .4), 24, e.z === 0 && !e.soft ? '#ffd54a' : '#fff', 900) : label(e.why, W*.76, H*.5, 17, '#ddd', 800); } else { const p = age/350; g.globalAlpha = 1 - p; g.fillStyle = '#ddd'; g.beginPath(); g.arc(e.x, e.y, 4 + p*8, 0, 7); g.fill(); g.globalAlpha = 1; } });
      drawSight(); drawGun(now); drawShield(now); drawHints(now); if(A.camp) A.camp.over(g, now);
    }
    recoil *= .8;
  };
  A.low = false; let slowN = 0, fn = 0, ft = performance.now(); requestAnimationFrame(function c(n){ fn++; if(n - ft > 1000){ A.fps = fn*1000/(n - ft); fn = 0; ft = n; /* и в быстрой графике кадров мало: рисуем мельче и с меньшим числом капель; вид тот же, отклик быстрее */ if(A.lite && A.camp && A.camp.on && !document.hidden){ slowN = A.fps < 24 ? slowN + 1 : Math.max(0, slowN - 1); if(slowN > 2 && !A.low && !window.GUNS3D_SOFT){ A.low = true; resize(); } } } requestAnimationFrame(c); });
  gb.onpointerdown = e => { e.preventDefault(); fireGl(); }; sb.onpointerdown = e => { e.preventDefault(); toggleShield(); }; Object.assign(A, {focal, zone, project, clamp, label, rnd, sprite, reset, puffs:{SMOKE, WHITE, HOT, FIRE}, view3:() => V, sensor3:() => !!sensor, cfgNow:() => cfg, hw, applied:() => css, swing:() => swingAt, nadeAt:() => nadeAt, glAt:() => glAt});
  nb.onpointerdown = e => { e.preventDefault(); throwNade(); };
  setKit(DEF); zoomLook();
})();
