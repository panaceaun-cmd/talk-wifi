'use strict';
/* Звонки. Рядом и через интернет — WebRTC (с каждым собеседником своё соединение), через цепочку устройств или если интернет-провайдер
   не пускает напрямую — свой голосовой канал (voice.js). Собеседник определяется адресом, а не соединением: Wi-Fi ↔ интернет меняются на ходу.
   Сигналы идут через зашифрованную связь, формат совместим с Android (Core.kt, Call.kt). */
let call = null, incoming = null;
let asks = [];                                       // звонят нам, пока мы разговариваем: их можно взять в общий разговор
const joins = new Map();                             // группа -> (адрес -> номер входа): кто кому звонит, решает больший номер
const sendAddr = (addr, obj) => cmd('sendAddr', { addr, obj });
const WAN = 99;                                      // reach = 99: контакт на связи через интернет
const reachOf = (addr) => { const l = linkTo(addr); return l ? l.reach || 0 : -1; };
const isFar = (addr) => reachOf(addr) > 0 && reachOf(addr) < WAN;                   // по цепочке устройств рядом или через интернет соседа: только голос
const isGw = (addr) => reachOf(addr) === WAN - 1;                                    // у нас нет своего интернета, выходим через соседа
const tunOn = (addr) => !!(S && (S.tun || []).includes(addr));                       // сосед уже соединился с собеседником напрямую
const canTalk = (r) => r >= 0;
const sayFar = (addr) => sendAddr(addr, { t: 'far', ...(isGw(addr) ? { gw: 1 } : {}) });
const upTo = (addr) => !!linkTo(addr);
/** Узлы, которые подсказывают компьютеру его внешний адрес (сам разговор через них не идёт). */
const iceCfg = () => ({ iceServers: S && S.inet ? [{ urls: ['stun:stun.cloudflare.com:3478', 'stun:stun.l.google.com:19302', 'stun:stun.cloudflare.com:53'] }] : [] });      // ретрансляторов (TURN) нет намеренно: звук и видео идут только напрямую
/** Просим домашний роутер пропустить к нам этот порт (src/upnp.js): тогда к нам напрямую попадёт и телефон с мобильным интернетом. add получит ещё один наш адрес. */
function door(c, add) { const m = /^candidate:\S+ 1 udp \d+ (\d+\.\d+\.\d+\.\d+) (\d+) typ host/i.exec(c); if (!m || !S || !S.inet) return; Promise.resolve(cmd('door', { port: +m[2] })).then((a) => { const x = /^(\d+\.\d+\.\d+\.\d+):(\d+)$/.exec(a || ''); if (x) add(`candidate:77${m[2]} 1 udp 1677729023 ${x[1]} ${x[2]} typ srflx raddr ${m[1]} rport ${m[2]} generation 0`); }).catch(() => {}); }
const groupOf = (gid) => S.groups.find((g) => g.id === gid) || null;
const othersOf = (gid) => { const g = groupOf(gid); return g ? g.members.filter((m) => !m.me) : []; };

/** Камера: 1080p. Больше на экране собеседника не видно, а телефон и ноутбук перегружаются, и картинка выходит хуже. Не даёт хотя бы 24 кадра в этом размере — берём тот, где даёт. */
async function openCam(audio) {
  const size = { width: { ideal: 1920 }, height: { ideal: 1080 } }; let err;
  for (const video of [{ ...size, frameRate: { min: 24, ideal: 30 } }, { ...size, frameRate: { ideal: 30 } }, { width: 640, height: 480 }]) {
    try { const s = await navigator.mediaDevices.getUserMedia(audio ? { audio, video } : { video }); try { s.getVideoTracks()[0].contentHint = 'motion'; } catch (e) { /* не страшно */ } return s; } catch (e) { err = e; if (e.name === 'NotAllowedError' || e.name === 'NotFoundError') throw e; }
  }
  throw err;
}
/** Не начинать с мутной картинки: рядом сразу берём 4 Мбит/с, через интернет — 1,2. Дальше скорость подбирается сама. */
function brisk(sdp, addr) {
  const kb = reachOf(addr) === 0 ? 4000 : 1200; return sdp.replace(/a=rtpmap:(\d+) (VP8|VP9|H264|AV1)\/90000\r\n/g, (m, id) => (new RegExp('a=fmtp:' + id + ' ').test(sdp) ? m : m + 'a=fmtp:' + id + ' x-google-start-bitrate=' + kb + '\r\n')).replace(/a=fmtp:(\d+) ([^\r\n]*)/g, (m, id, x) => (new RegExp('a=rtpmap:' + id + ' (VP8|VP9|H264|AV1)/').test(sdp) && !/x-google-start/.test(x) ? m + ';x-google-start-bitrate=' + kb : m));
}
// ---- цвет видео собеседника: только на нашем экране ----
const COLOR0 = { sat: 125, bri: 100, con: 105 }; let color = { ...COLOR0 };
try { const x = JSON.parse(localStorage.getItem('color')); for (const k of Object.keys(COLOR0)) if (x && x[k] >= 0 && x[k] <= 250) color[k] = Number(x[k]); } catch (e) { /* ещё не настраивали */ }
function setColor(x) { color = { ...color, ...x }; try { localStorage.setItem('color', JSON.stringify(color)); } catch (e) { /* не страшно */ } showColor(); }
function showColor() { const d = document.getElementById('callLayer'); if (!d || !d.style.setProperty) return; for (const k of Object.keys(COLOR0)) { d.style.setProperty('--' + k, color[k] / 100); const r = document.getElementById('c-' + k), n = document.getElementById('n-' + k); if (r) r.value = color[k]; if (n) n.textContent = color[k] + '%'; } }
function colorBar() {
  const one = (k, ico, label, min, max) => h('label', { class: 'cset' }, h('span', null, ico + ' ' + label), h('input', { type: 'range', id: 'c-' + k, min, max, step: 5, value: color[k], oninput: (e) => setColor({ [k]: Number(e.target.value) }) }), h('b', { id: 'n-' + k }, color[k] + '%'));
  return h('div', { class: 'colorbar', id: 'colorbar' }, one('sat', '🎨', t('cSat'), 0, 250), one('bri', '☀️', t('cBri'), 50, 160), one('con', '◐', t('cCon'), 50, 160), btn('↺ ' + t('cReset'), 'light', () => setColor(COLOR0), { cls: 'small' }));
}
/** Раз в 2 секунды: сколько кадров уходит и доходит — и какой размер картинки отправлять каждому собеседнику. */
async function quality(c) {
  if (c.qBusy) return; c.qBusy = true; let src = 0, h = 0;
  try {
    for (const p of [...c.peers.values()]) {
      const st = await p.pc.getStats(); let out = null, inn = null, ms = null, bw = null; st.forEach((r) => { if (r.type === 'outbound-rtp' && r.kind === 'video') out = r; else if (r.type === 'inbound-rtp' && r.kind === 'video') inn = r; else if (r.type === 'media-source' && r.kind === 'video') ms = r; else if (r.type === 'candidate-pair' && r.nominated && r.availableOutgoingBitrate > 0) bw = r.availableOutgoingBitrate; });
      if (call !== c) return; const now = Date.now();
      if (inn && p.camOn && !p.bad) {                                                // что видим мы — собеседник должен знать, если до нас доходит меньше 30
        const f = inn.framesPerSecond || 0; p.inQ = inn.frameHeight ? Math.min(inn.frameHeight, inn.frameWidth) + 'p · ' + Math.round(f) : ''; if (!p.seen) p.seen = now; if (now - p.seen > 6000) { if (f < 27 || p.told) sendAddr(p.addr, { t: 'vq', f: Math.round(f) }); p.told = f < 27; }
      } else { p.seen = 0; p.inQ = ''; }
      const el = document.getElementById('q-' + p.addr); if (el) el.textContent = p.inQ;
      if (!vid(c) || !out || !ms || p.bad) { p.q = null; continue; }
      src = ms.framesPerSecond || 0; h = Math.min(ms.width || 0, ms.height || 0); p.q = p.q || new SendQ(); const rx = p.rx && now - p.rx.t < 7000 ? p.rx.f : null;
      const nf = (out.framesEncoded || 0) - (p.qf || 0), enc = nf > 0 ? ((out.totalEncodeTime || 0) - (p.qt || 0)) * 1000 / nf : 0; p.qf = out.framesEncoded || 0; p.qt = out.totalEncodeTime || 0;
      const set = p.q.tick({ src, out: out.framesPerSecond || 0, rx, h, peers: c.peers.size, net: out.qualityLimitationReason === 'bandwidth', bw, enc, scr: !!c.scr }); p.outQ = (out.frameHeight ? Math.min(out.frameHeight, out.frameWidth) : h) + 'p · ' + Math.round(out.framesPerSecond || 0);
      if (set) { const v = vtr(p); if (v) { const a = v.sender.getParameters(); if (a.encodings && a.encodings[0]) { a.degradationPreference = 'maintain-resolution'; Object.assign(a.encodings[0], { scaleResolutionDownBy: set.scale, maxBitrate: set.rate, maxFramerate: 30 }); await v.sender.setParameters(a).catch(() => { p.q = null; }); } } }
    }
    if (c.cam && !c.scr && h) { if (c.camFor !== c.cam) { c.camFor = c.cam; c.camQ = new CamQ(h); } const to = c.camQ.tick(src); if (to) await c.cam.applyConstraints({ width: { ideal: Math.round(to * 16 / 9) }, height: { ideal: to }, frameRate: { ideal: 30 } }).catch(() => {}); }
    const me = document.getElementById('q-me'); if (me) me.textContent = ([...c.peers.values()][0] || {}).outQ || '';
  } catch (e) { /* соединение закрылось */ } finally { c.qBusy = false; }
}
async function getMedia(c) {
  const audio = { echoCancellation: true, noiseSuppression: true, autoGainControl: true };
  let s;
  try { s = c.mode === 'v' ? await openCam(audio) : await navigator.mediaDevices.getUserMedia({ audio, video: false }); }
  catch (e) { if (c.rc && c.mode !== 'v') { c.hush = new AudioContext(); s = c.hush.createMediaStreamDestination().stream; } else if (c.mode !== 'v') throw e; else s = await navigator.mediaDevices.getUserMedia({ audio, video: false }).catch((x) => { if (!c.rc) throw x; c.hush = new AudioContext(); return c.hush.createMediaStreamDestination().stream; }); c.noCam = !s.getVideoTracks().length; }   // камеры нет — свой звук, чужое видео
  if (call !== c) { s.getTracks().forEach((x) => x.stop()); throw new Error('ended'); }
  c.stream = s; c.cam = s.getVideoTracks()[0] || null; applyMic(c); renderCall(); return s;
}
function applyMic(c) {
  if (c.mix) c.mix.duck();
  const on = c.mode === 'w' ? c.talking : !c.muted;                              // рация: микрофон включён, только пока нажата кнопка
  if (c.stream) c.stream.getAudioTracks().forEach((x) => { x.enabled = on; });
  if (c.voice) c.voice.muted = !on;
  if (c.state === 'talk') cmd('recMic', { on });                                  // в запись экрана мой голос идёт, только пока меня слышат
}
function newCall(p) { return { peers: new Map(), vparts: new Set(), gid: null, relay: false, muted: false, talking: false, cam: null, invited: new Map(), want: new Map(), tmp: false, panel: '', started: 0, at: Date.now(), lost: 0, ...p }; }
function beginTalk(c) {
  c.state = 'talk'; c.started = Date.now(); Ringer.stop(); cmd('inCall', { on: true }); cmd('recMic', { on: c.mode === 'w' ? c.talking : !c.muted });
  c.ready = getMedia(c).then(async () => {
    if (c.relay) await ensureVoice(c);
  });
  c.ready.catch((e) => { if (call === c) { ui.micErr = true; endCall(true); } }); renderCall();
}

/** Голосовой канал через цепочку устройств: для звонка целиком или только для тех участников, до кого нет прямой связи. */
async function ensureVoice(c) {
  if (c.voice || !c.stream) return;
  c.voice = new NetVoice(c.stream, (f) => { if (c.vparts.size) cmd('voice', { addrs: [...c.vparts], data: f }); }); applyMic(c); await c.voice.start(); applySound(c);
}
/* ---------- громкая связь: куда выводить звук ---------- */
const sound = { id: '', vol: 1, list: [] };
function applySound(c) {
  c.peers.forEach((p) => { if (p.audio) { p.audio.volume = sound.vol; if (p.audio.setSinkId) p.audio.setSinkId(sound.id).catch(() => {}); } });
  if (c.voice && c.voice.ctx) { c.voice.volume(sound.vol); if (c.voice.ctx.setSinkId) c.voice.ctx.setSinkId(sound.id).catch(() => {}); }
}
async function openSound() {
  const c = call; if (!c) return; if (c.panel === 'sound') { c.panel = ''; renderCall(); return; }
  try { sound.list = (await navigator.mediaDevices.enumerateDevices()).filter((d) => d.kind === 'audiooutput'); } catch (e) { sound.list = []; }
  if (call === c) { c.panel = 'sound'; renderCall(); }
}
/* ---------- камера во время разговора ---------- */
const vtr = (p) => p.pc.getTransceivers().find((x) => x.receiver.track.kind === 'video' && x.currentDirection !== 'stopped') || null;
const canCam = (c) => c.state === 'talk' && !c.relay && (c.peers.size > 0 || !c.vparts.size) && c.mode !== 'w' && !!c.stream;
/** Что сейчас уходит собеседникам: мой экран, а если его не показываем — камера. */
const vid = (c) => c.scr || c.cam;
const camMsg = (c) => ({ t: 'cam', on: vid(c) ? 1 : 0, ...(c.scr ? { scr: 1 } : {}) });
/** Заменить картинку у всех собеседников, не прерывая разговор. */
async function sendVid(c) {
  const tr = vid(c);
  for (const p of [...c.peers.values()]) {
    p.q = null; const v = vtr(p); if (v) { await v.sender.replaceTrack(tr); if (tr) v.direction = 'sendrecv'; } else if (tr && p.caller) p.pc.addTrack(tr, c.stream);
    sendAddr(p.addr, camMsg(c)); if (tr && p.caller && !(v && /send/.test(v.currentDirection || ''))) offer(p, false);
  }
}
/** Предложение соединения всегда делает «звонящий» этой пары, поэтому встречных предложений не бывает; второй просит его сигналом cam. */
async function setCam(on) {
  const c = call; if (!c || !canCam(c) || c.camBusy || on === !!c.cam) return; c.camBusy = true; c.camErr = false;
  try {
    if (on) {
      const s = await openCam(), tr = s.getVideoTracks()[0];
      if (call !== c) { tr.stop(); return; }
      c.cam = tr; c.noCam = false; c.stream.addTrack(tr);
      if (!c.scr) await sendVid(c);                                               // пока показываем экран, камера ждёт своей очереди
    } else {
      const tr = c.cam; c.cam = null; c.stream.removeTrack(tr); tr.stop();
      if (!c.scr) await sendVid(c);
    }
  } catch (e) { c.camErr = true; } finally { c.camBusy = false; }
  if (call === c) renderCall();
}
/* ---------- звук экрана: подмешиваем к микрофону, чтобы его слышали и старые версии программы ---------- */
/** Экран со звуком; если звук Windows не отдаёт — показываем без него. */
async function getScreen(id, how) {
  const video = { frameRate: { ideal: 30, max: 30 } };
  if (how && how.audio) try { return await navigator.mediaDevices.getDisplayMedia({ video, audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } }); } catch (e) { await cmd('pickScreen', { id, mute: true }); }
  return navigator.mediaDevices.getDisplayMedia({ video, audio: false });
}
const micOf = (c) => (c.mix ? c.mix.track : c.stream.getAudioTracks()[0]);
/** duck — старая Windows отдаёт звук вместе с голосом собеседника: пока он говорит, звук экрана приглушаем, иначе он услышит себя. */
function startMix(c, scr, duck) {
  stopMix(c); const ctx = new AudioContext({ sampleRate: 48000 }), out = ctx.createMediaStreamDestination(), g = ctx.createGain(), mic = ctx.createMediaStreamSource(new MediaStream(c.stream.getAudioTracks())), src = ctx.createMediaStreamSource(new MediaStream([scr]));
  out.channelCount = 2; mic.connect(out); src.connect(g).connect(out); const m = c.mix = { ctx, scr, on: true, ears: new Map(), last: 0, track: out.stream.getAudioTracks()[0], set() { const t0 = ctx.currentTime; g.gain.cancelScheduledValues(t0); g.gain.setTargetAtTime(!m.on ? 0 : duck && Date.now() - m.last < 400 ? 0.03 : 0.8, t0, 0.02); } };
  try { m.track.contentHint = 'music'; } catch (e) { /* не страшно */ }
  m.duck = () => m.set(); m.timer = duck ? setInterval(() => { const b = new Float32Array(1024); for (const p of c.peers.values()) { const a = p.remote && p.remote.getAudioTracks()[0]; if (!a) continue; let n = m.ears.get(a); if (!n) { n = ctx.createAnalyser(); n.fftSize = 1024; ctx.createMediaStreamSource(new MediaStream([a])).connect(n); m.ears.set(a, n); } n.getFloatTimeDomainData(b); let e = 0; for (const x of b) e += x * x; if (Math.sqrt(e / b.length) > 0.006) m.last = Date.now(); } m.set(); }, 40) : 0;
  scr.onended = () => { if (c.mix === m) { stopMix(c); c.sndNo = true; renderCall(); } }; m.set(); sendMic(c, 128000);
}
function stopMix(c) { const m = c.mix; if (!m) return; c.mix = null; clearInterval(m.timer); m.scr.onended = null; m.scr.stop(); sendMic(c, 0); m.ctx.close().catch(() => {}); }
function sendMic(c, rate) { for (const p of c.peers.values()) micTo(c, p, rate); }
function micTo(c, p, rate) {
  const s = p.pc.getSenders().find((x) => x.track && x.track.kind === 'audio'), tr = c.stream && micOf(c); if (!s || !tr) return; s.replaceTrack(tr).catch(() => {});
  try { const a = s.getParameters(); if (a.encodings && a.encodings[0]) { if (rate) a.encodings[0].maxBitrate = rate; else delete a.encodings[0].maxBitrate; s.setParameters(a).catch(() => {}); } } catch (e) { /* ещё не соединились */ }
}
/* ---------- маленькое окно поверх других программ ---------- */
const pip = { v: null, on: false };
/** Видеоразговор: экран компьютера не гаснет; в голосовом гаснет как обычно. */
function awake(c) { const v = c.state === 'talk' && (c.mode === 'v' || !!vid(c) || seenVids(c).length > 0); if (c.awake !== v && c.state === 'talk') { c.awake = v; cmd('inCall', { on: true, video: v }); } }
const pipFrom = () => { if (!call) return null; const l = seenVids(call); return l.find((p) => p.scr) || l.find((p) => p.addr === call.zoomAt) || l[0] || null; };
async function setPip(on, quiet) {
  const p = pipFrom(); if (!on || !p) { pip.on = false; if (document.pictureInPictureElement) await document.exitPictureInPicture().catch(() => {}); if (pip.v) pip.v.srcObject = null; if (call) renderCall(); return false; }
  if (!pip.v) { const v = pip.v = h('video', { id: 'pipv', autoplay: true, playsinline: true }); v.muted = true; v.addEventListener('leavepictureinpicture', () => { if (pip.on) setPip(false); }); document.body.append(v); }
  try { if (pip.v.srcObject !== p.remote) pip.v.srcObject = p.remote; await pip.v.play().catch(() => {}); if (!pip.v.videoWidth) await new Promise((r) => { const d = setTimeout(r, 3000); pip.v.onloadedmetadata = () => { clearTimeout(d); r(); }; }); if (document.pictureInPictureElement !== pip.v) await pip.v.requestPictureInPicture(); pip.on = true; setFull(false); }
  catch (e) { pip.on = false; if (!quiet) say(t('pipBad')); }
  if (call) renderCall(); return pip.on;
}
/** Собеседник сменился или вышел — окошко показывает того, кого сейчас видно, или закрывается. */
function pipCheck() { if (!pip.on) return; const p = pipFrom(); if (!p) setPip(false); else if (pip.v.srcObject !== p.remote) { pip.v.srcObject = p.remote; pip.v.play().catch(() => {}); } }
/** Окно программы свернули во время видеоразговора: собеседник остаётся на виду. Развернули — окошко уже не нужно. */
window.autoPip = (on) => { if (call && call.rcOn) return false; if (on) { if (!pip.on && pipFrom()) { pip.auto = true; return setPip(true, true); } } else if (pip.on && pip.auto) { pip.auto = false; return setPip(false); } return pip.on; };
/* ---------- показать собеседнику свой экран ---------- */
async function shareScreen(id) {
  const c = call; if (!c || !canCam(c) || c.scrBusy) return; if (c.scr) { stopScreen(); return; } c.scrBusy = true; c.scrErr = false;
  try {
    if (!id) { const l = await cmd('screens') || []; if (call !== c) return; if (l.length > 1) { c.screens = l; c.panel = 'screens'; return; } id = l.length ? l[0].id : ''; }      // мониторов несколько — спросим, какой
    c.panel = ''; const how = await cmd('pickScreen', { id }); c.scrId = id; const s = await getScreen(id, how), tr = s.getVideoTracks()[0];
    if (call !== c) { s.getTracks().forEach((x) => x.stop()); return; } try { tr.contentHint = 'detail'; } catch (e) { /* не страшно */ }                                                                  // мелкий текст важнее плавности
    c.scr = tr; tr.onended = () => { if (c.scr === tr) stopScreen(); }; setFull(false); c.sndNo = !s.getAudioTracks().length; if (!c.sndNo) startMix(c, s.getAudioTracks()[0], !!(how && how.duck)); await sendVid(c);
  } catch (e) { c.scrErr = true; } finally { c.scrBusy = false; if (call === c) renderCall(); }
}
async function stopScreen() { const c = call; if (!c || !c.scr) return; if (c.rcOn) { c.rcOn = false; closeMini(); cmd('rcSession', { on: false }); cmd('rcWin', { on: false }); } const tr = c.scr; c.scr = null; tr.onended = null; tr.stop(); stopMix(c); await sendVid(c).catch(() => {}); if (call === c) renderCall(); }
function onCam(c, p, on, scr) {
  if (p.scr !== scr && c.zoom) c.zoom.delete(p.addr); p.scr = on && scr; p.camOn = on; const v = vtr(p);
  if (on && p.caller) { if (!v) { p.pc.addTransceiver('video', { direction: 'recvonly' }); offer(p, false); } else if (!/recv/.test(v.currentDirection || '')) { v.direction = vid(c) ? 'sendrecv' : 'recvonly'; offer(p, false); } }
  renderCall();
}
/* ---------- WebRTC ---------- */
function addPeer(c, addr, name, caller) {
  const pc = new RTCPeerConnection(iceCfg()); const p = { addr, name, pc, caller, pending: [], remote: null, camOn: false, bad: Date.now(), n: 0 }; c.had = true; c.invited.delete(addr);
  c.peers.set(addr, p); [micOf(c), vid(c)].filter(Boolean).forEach((x) => pc.addTrack(x, c.stream));
  if (caller && c.mode === 'v' && c.noCam && !vid(c)) pc.addTransceiver('video', { direction: 'recvonly' });
  pc.onicecandidate = (e) => { if (!e.candidate) return; const s = (x) => { if (pc.signalingState !== 'closed') sendAddr(addr, { t: 'ice', m: e.candidate.sdpMid, i: e.candidate.sdpMLineIndex, s: x }); }; s(e.candidate.candidate); if (reachOf(addr) >= WAN - 1) door(e.candidate.candidate, s); };
  pc.ontrack = (e) => {
    p.remote = p.remote || new MediaStream(); p.remote.getTracks().forEach((x) => { if (x.kind === e.track.kind && x !== e.track) p.remote.removeTrack(x); }); p.remote.addTrack(e.track);
    if (!p.audio) { p.audio = h('audio', { autoplay: true }); document.getElementById('audios').append(p.audio); }
    if (p.audio.srcObject !== p.remote) p.audio.srcObject = p.remote; if (e.track.kind === 'video') { p.vt = e.track; p.camOn = true; } applySound(c); renderCall();
  };
  pc.oniceconnectionstatechange = () => {                                        // автовосстановление: не ждём, пока браузер сдастся сам
    const st = pc.iceConnectionState; if (st === 'connected' || st === 'completed') { p.bad = 0; if (!p.ok && call && call.scr) { sendAddr(addr, camMsg(call)); if (call.mix) micTo(call, p, 128000); } p.ok = true; return; }
    if (!p.bad) p.bad = Date.now(); if (st === 'failed') restart(p); else if (st === 'disconnected') setTimeout(() => { if (pc.iceConnectionState === 'disconnected') restart(p); }, 1500);
  };
  if (caller) offer(p, false); return p;
}
async function offer(p, iceRestart) {
  if (p.making || (!iceRestart && p.pc.signalingState !== 'stable')) { p.again = true; return; }          // предыдущее ещё обсуждается — повторим после ответа
  p.making = true; try { const o = await p.pc.createOffer({ iceRestart }); await p.pc.setLocalDescription(o); sendAddr(p.addr, { t: 'offer', s: o.sdp, n: ++p.n }); } catch (e) { /* соединение уже закрыто */ } finally { p.making = false; }
}
/** Проложить путь заново. Предложения делает только «звонящий» пары, второй просит его об этом. */
function restart(p) { if (!call || call.peers.get(p.addr) !== p || Date.now() - (p.rs || 0) < 1000) return; p.rs = Date.now(); if (p.caller) { try { p.pc.setConfiguration(iceCfg()); } catch (e) { /* закрыто */ } offer(p, true); } else sendAddr(p.addr, { t: 'ri' }); }
/** Прямого соединения нет, а через сервер звук и видео не идут: честно говорим об этом. why: nodirect — сети не пускают, gw — у кого-то из двоих только интернет соседа. */
let callFail = null;
function failCall(name, why) { callFail = { name, why }; render(); }
/** Голос через сервер: настройка включена, собеседник в интернете, прямого пути (и пути через соседа) нет. */
const viaSrv = (a) => !!(S && S.srvv && S.inetUp) && reachOf(a) >= WAN - 1 && !tunOn(a);
function noDirect(c, p) { if (viaSrv(p.addr)) { goFar(c, p, true); return; } sendAddr(p.addr, { t: 'nd', ...(c.gid ? { g: c.gid } : {}) }); lostDirect(c, p.addr, p.name, 'nodirect'); }
function lostDirect(c, addr, name, why) {
  c.vparts.delete(addr);
  if (!c.gid) { endCall(true); failCall(name, why); return; }
  c.nd = c.nd || new Map(); c.nd.set(addr, Date.now()); c.invited.delete(addr); c.note = name + ' — ' + t('ndShort'); dropPeer(c, addr); if (call === c) { renderCall(); alone(c); }
}
const skipNd = (c, addr) => !!(c && c.nd && Date.now() - (c.nd.get(addr) || 0) < 60000);      // не вышло — через минуту попробуем снова
/** WebRTC не соединился, но есть цепочка устройств или сосед с интернетом: переходим на голос через них. */
function goFar(c, p, tell) { if (tell) sayFar(p.addr); dropPeer(c, p.addr, true); addFar(c, p.addr); }
async function flushIce(p) { const q = p.pending; p.pending = []; for (const x of q) await p.pc.addIceCandidate(x).catch(() => {}); }
function dropPeer(c, addr, keep) { const p = c.peers.get(addr); if (!p) return; c.peers.delete(addr); p.pc.close(); if (p.audio) p.audio.remove(); renderCall(); if (!keep) alone(c); }
/** Временный групповой звонок: все вышли — завершаем. */
function alone(c) { if (call === c && c.tmp && c.had && !c.peers.size && !c.vparts.size && !c.invited.size) endCall(true); }

/* ---------- нам звонят во время разговора ---------- */
function dropAsk(addr) { const a = asks.find((x) => x.m.addr === addr); if (!a) return null; clearTimeout(a.timer); asks = asks.filter((x) => x !== a); if (!asks.length) cmd('ringEnd'); renderCall(); return a; }
function onAsk(m) {
  dropAsk(m.addr); const miss = () => { if (dropAsk(m.addr)) logCall({ key: m.addr, name: m.name, dir: 'miss', mode: ['w', 'v'].includes(m.obj.m) ? m.obj.m : 'a', at: Date.now(), started: 0 }); };
  asks.push({ m, miss, timer: setTimeout(miss, 45000) }); sendAddr(m.addr, { t: 'bz' }); Ringer.play('in'); setTimeout(() => { if (call && call.state === 'talk') Ringer.stop(); }, 1500); renderCall();
}
function answerAsk(addr, yes) { if (!dropAsk(addr)) return; if (yes) addToCall(addr); else sendAddr(addr, { t: 'no' }); }
/** Участники по порядку: кто раньше в разговоре — тот выше. */
function people(c) { const g = c.gid && groupOf(c.gid), i = (a) => (g ? g.members.findIndex((m) => m.addr === a) : 0); return [...c.peers.keys(), ...c.vparts].filter((a, k, l) => l.indexOf(a) === k).sort((a, b) => i(a) - i(b)); }

/* ---------- личный и групповой звонок ---------- */
function ring(addr, id, name, mode, rc) {
  if (call || incoming || !id) return;
  const relay = isFar(addr);
  call = newCall({ addr, name, key: addr, mode: relay && mode === 'v' ? 'a' : mode, role: 'caller', state: 'ringing', relay, dir: 'out', rc: !!rc });
  sendAddr(addr, { t: 'ring', m: call.mode, ...(rc ? { rc: 1 } : {}), ...(relay ? {} : { w: 1 }) }); Ringer.play('out'); renderCall();
}
/** Трубка в игре (окно игры отдельно, а разговор живёт здесь): st — что сейчас, hang — положить, take — ответить, dial — позвонить. */
window.gameCall = (k, l) => {
  if (k === 'hang') { if (incoming) declineCall(); else endCall(true); } else if (k === 'take') acceptCall();
  else if (k === 'dial' && !call && !incoming) { const on = l.filter((a) => linkTo(a)); if (on.length) { const a = on[0]; ring(a, linkTo(a).id, nameOf(a), 'a'); const c = call; if (c) c.more = on.slice(1); const go = setInterval(() => { if (call !== c || !c.more.length) clearInterval(go); else if (c.state === 'talk' && !c.adding) addToCall(c.more.shift()); }, 1500); } }
  const c = call, s = incoming ? 'in' : !c ? 'idle' : c.state === 'talk' ? 'talk' : 'ring'; return { s, n: incoming ? incoming.name : c ? c.name.replace(/^👥 /, '') : '', a: s === 'talk' ? (c.gid ? people(c) : [c.addr]) : [] };
};
/** Кто доступен по цепочке устройств — с теми голос; с остальными напрямую, с видео. */
function ringGroup(gid, mode) {
  const g = groupOf(gid), on = othersOf(gid).filter((m) => canTalk(m.reach)); if (call || incoming || !g || !on.length) return;
  const relay = on.every((m) => m.reach > 0 && m.reach < WAN), m0 = relay && mode === 'v' ? 'a' : mode;
  on.forEach((m) => sendAddr(m.addr, { t: 'ring', m: m0, g: gid, r: relay, ...(relay ? {} : { w: 1 }) }));
  joinGroup(g, m0, relay, 'out');
}
const inCall = (c, addr) => c.peers.has(addr) || c.vparts.has(addr);
const waitState = async (f) => { for (let i = 0; i < 60 && !f(); i++) await new Promise((r) => setTimeout(r, 50)); return !!f(); };
function addFar(c, addr) { c.vparts.add(addr); c.had = true; c.invited.delete(addr); ensureVoice(c).catch(() => {}); renderCall(); }
const hello = (c, re) => ({ t: 'gj', gid: c.gid, ts: c.ts, ...(re ? { re: 1 } : {}) });
/** Идущий разговор становится групповым: соединения не рвутся, меняется только «комната». */
function toGroup(c, gid) {
  if (c.rcOn) stopScreen(); if (RC().ctl) cmd('rcLeave');                             // управление бывает только вдвоём
  if (c.gid) joins.delete(c.gid); const g = groupOf(gid);
  Object.assign(c, { gid, tmp: true, key: 'g:' + gid, name: '👥 ' + g.name, ts: Math.floor((Math.random() * 2 - 1) * Number.MAX_SAFE_INTEGER), had: true });
  othersOf(gid).forEach((m) => { if (m.reach >= 0) sendAddr(m.addr, hello(c)); }); linkGroup(c); renderCall();
}
/** Добавить человека в разговор. */
async function addToCall(addr) {
  const c = call; if (!c || c.state !== 'talk' || c.adding) return; c.adding = true; c.panel = '';
  try {
    const now = c.gid ? othersOf(c.gid).map((m) => m.addr) : [c.addr], from = c.gid || '', cur = c.gid ? groupOf(c.gid) : null;
    const r = await cmd('callGroup', { gid: cur && cur.tmp ? cur.id : '', sel: [...now, addr] });
    if (!r || !(await waitState(() => othersOf(r.id).some((m) => m.addr === addr))) || call !== c) return;
    now.forEach((a) => sendAddr(a, { t: 'up', g: r.id, f: from, mem: r.mem }));
    if (c.gid !== r.id) toGroup(c, r.id); else c.name = '👥 ' + groupOf(r.id).name;
    c.invited.set(addr, Date.now()); sendAddr(addr, { t: 'ring', m: c.mode === 'w' ? 'w' : c.cam ? 'v' : 'a', g: r.id, r: c.relay, ...(c.relay ? {} : { w: 1 }), mem: r.mem });
  } finally { c.adding = false; renderCall(); }
}
function joinGroup(g, mode, relay, dir) {
  const c = call = newCall({ gid: g.id, name: '👥 ' + g.name, key: 'g:' + g.id, tmp: !!g.tmp, mode, relay, dir, ts: Math.floor((Math.random() * 2 - 1) * Number.MAX_SAFE_INTEGER) });
  beginTalk(c); c.ready.then(() => {
    othersOf(g.id).forEach((m) => { if (m.reach >= 0) sendAddr(m.addr, hello(c)); });
    linkGroup(c);
  }).catch(() => {});
}
function linkGroup(c) {
  if (c.relay || !c.stream) return;
  for (const [a, j] of joins.get(c.gid) || []) if (isFar(a)) { if (!inCall(c, a)) { addFar(c, a); if (isGw(a)) sayFar(a); } } else if (!inCall(c, a) && c.ts > j.ts && canTalk(reachOf(a)) && !skipNd(c, a)) addPeer(c, a, j.name, true);
}
function acceptCall() {
  const inc = incoming; if (!inc) return; incoming = null; Ringer.stop(); cmd('ringEnd'); clearTimeout(inc.timer);
  if (inc.gid) { waitState(() => groupOf(inc.gid)).then((ok) => { if (ok && !call) joinGroup(groupOf(inc.gid), inc.mode, inc.relay, 'in'); }); render(); return; }
  const relay = inc.far;
  call = newCall({ addr: inc.addr, name: inc.name, key: inc.addr, mode: relay && inc.mode === 'v' ? 'a' : inc.mode, role: 'callee', relay, dir: 'in', ...(inc.rc ? { rc: true, muted: true } : {}) });
  if (relay) call.vparts.add(inc.addr);
  beginTalk(call); sendAddr(inc.addr, { t: 'yes' }); if (relay && isGw(inc.addr)) sayFar(inc.addr); render();
}
function logCall(c) { cmd('logCall', { key: c.key, name: c.name.replace(/^👥 /, ''), dir: c.dir, mode: c.mode, t: c.at, dur: c.started ? Math.round((Date.now() - c.started) / 1000) : 0 }); }
function missIncoming(answer) { const i = incoming; if (!i) return; incoming = null; clearTimeout(i.timer); Ringer.stop(); cmd('ringEnd'); if (answer && (!i.gid || i.tmp)) sendAddr(i.addr, { t: 'no', ...(i.gid ? { g: i.gid } : {}) }); if (i.tmp) cmd('tmpEnd', { gid: i.gid }); logCall({ ...i, dir: 'miss', started: 0 }); render(); }
const declineCall = () => missIncoming(true);
function endCall(notify) {
  const c = call; if (!c) return; call = null; Ringer.stop(); cmd('inCall', { on: false }); if (c.rcOn) { c.rcOn = false; cmd('rcSession', { on: false }); cmd('rcWin', { on: false }); } closeMini(); if (RC().ctl) cmd('rcLeave'); if (c.hush) c.hush.close().catch(() => {});
  if (notify) { if (c.gid) othersOf(c.gid).forEach((m) => { if (m.reach >= 0) sendAddr(m.addr, { t: 'gl', gid: c.gid }); }); else sendAddr(c.addr, { t: 'bye' }); if (c.tmp) c.invited.forEach((_, a) => sendAddr(a, { t: 'gl', gid: c.gid })); }
  if (c.mix) stopMix(c); for (const id of [...c.peers.keys()]) dropPeer(c, id); if (pip.on) setPip(false);
  if (c.voice) c.voice.stop(); if (c.stream) c.stream.getTracks().forEach((x) => x.stop()); if (c.scr) { c.scr.onended = null; c.scr.stop(); } setFull(false);
  if (c.gid) joins.delete(c.gid); if (c.tmp) cmd('tmpEnd', { gid: c.gid }); logCall(c); renderCall(); render();
  for (const a of asks.slice()) { dropAsk(a.m.addr); setTimeout(() => window.dispatchEvent(new CustomEvent('ask', { detail: a.m })), 0); }      // разговор кончился — теперь это обычный входящий звонок
}
function setTalking(on) { if (!call || call.mode !== 'w' || call.talking === on) return; call.talking = on; applyMic(call); const b = document.getElementById('ptt'); if (b) { b.textContent = on ? t('speak') : t('hold'); b.className = 'btn ptt ' + (on ? 'red' : 'green'); } }
function toggleMute() { if (!call) return; call.muted = !call.muted; applyMic(call); renderCall(); }

const byeAt = new Map();
async function onSignal(m) {
  if (m.dial) { const l = linkTo(m.dial); if (l) ring(m.dial, l.id, nameOf(m.dial), m.mode || 'a'); return; }                 // «Позвонить» из меню значка возле часов
  if ('full' in m) { hud.full = m.full; if (call) renderCall(); return; }
  if (m.pipe) { onPipe(m); return; }
  if (m.net) { if (call) call.peers.forEach(restart); return; }                       // сеть изменилась
  if (m.voice) { if (call && call.voice && call.vparts.has(m.addr)) call.voice.play(m.addr, m.data); return; }
  if (m.rec) { recSet(m.rec); render(); return; } if (m.recDone) { const d = m.recDone; ui.recMsg = d.ok ? '✅ ' + t('recOk') + ': ' + d.f + (d.err ? '. ⚠ ' + t('recFull') : '') : '⚠ ' + t(d.err === 'full' ? 'recFull' : d.err === 'write' ? 'recWr' : 'recBad'); if (!ui.rec) { ui.toast = ui.recMsg; setTimeout(() => { ui.toast = ''; render(); }, 7000); } render(); return; }
  if ('arena' in m) { ui.game = m.arena; ui.gameT = Date.now(); horn(!!m.arena); render(); return; }
  if (m.duel) { if (m.duel.k === 'i') say('🎮 ' + nameOf(m.addr) + ': ' + t('duelPc')); return; }
  const o = m.obj || {}; const c = call;
  if (!c && !incoming && m.addr && !m.gid && ['offer', 'ice', 'ri', 'far', 'vq', 'cam'].includes(o.t) && Date.now() - (byeAt.get(m.addr) || 0) > 1000) { byeAt.set(m.addr, Date.now()); sendAddr(m.addr, { t: 'bye' }); }      // собеседник думает, что разговор идёт: наше «положил трубку» потерялось
  if (o.t === 'nd') { if (c && c.gid ? inCall(c, m.addr) || c.invited.has(m.addr) : c && c.addr === m.addr) lostDirect(c, m.addr, c.gid ? nameIn(c, m.addr) : c.name, c.vparts.has(m.addr) || c.state === 'ringing' ? 'gw' : 'nodirect'); return; }
  if ((o.t === 'gj' || o.t === 'offer') && skipNd(c, m.addr)) return;
  if (o.t === 'ring') {
    if (c && c.state === 'ringing' && !c.gid && c.addr === m.addr && m.gid && m.tmp) {                 // мы звонили занятому, и он взял нас в общий разговор
      if (await waitState(() => groupOf(m.gid)) && call === c) { Ringer.stop(); joinGroup(groupOf(m.gid), o.r && c.mode === 'v' ? 'a' : c.mode, !!o.r, 'out'); } return;
    }
    if (c && c.state === 'talk' && !m.gid && !inCall(c, m.addr) && !c.invited.has(m.addr) && (c.gid || c.addr !== m.addr)) { onAsk(m); return; }
    if (c || incoming) { if ((!m.gid || m.tmp) && !(c && c.gid === m.gid)) sendAddr(m.addr, { t: 'no', ...(m.gid ? { g: m.gid } : {}) }); return; }
    incoming = { far: (!!m.id && m.id.startsWith('m:') && !o.w) || isFar(m.addr), addr: m.addr, name: m.name, gid: m.gid, gname: m.gname, key: m.key, tmp: m.tmp, relay: !!o.r, mode: ['a', 'w', 'v'].includes(o.m) ? o.m : 'a', at: Date.now() };
    if (m.gid) { incoming.from = m.name; incoming.name = '👥 ' + m.gname; }
    incoming.timer = setTimeout(() => missIncoming(false), 45000); Ringer.play('in');
    if (m.grant && !m.gid && !incoming.far) {                                       // доступ этому человеку открыт хозяином: принимаем сами, микрофон и камера выключены, всё видно на экране
      Object.assign(incoming, { rc: true, mode: 'a' }); acceptCall(); setTimeout(() => { if (call && call.rc) Ringer.play('in'); setTimeout(() => Ringer.stop(), 1500); }, 100); cmd('rcShare', { addr: m.addr }); return;
    }
    render(); return;
  }
  if (o.t === 'up') {                                                            // собеседник добавил кого-то: разговор стал групповым
    if (!m.gid || !(await waitState(() => groupOf(m.gid)))) return;
    if (incoming && incoming.gid && incoming.gid === o.f) { incoming.gid = m.gid; incoming.tmp = true; return; }
    const n = call; if (!n || n.state !== 'talk' || n.gid === m.gid || !((!n.gid && n.addr === m.addr) || inCall(n, m.addr))) return;
    if (n.tmp && n.gid < m.gid) return;                                           // оба добавили одновременно: побеждает меньший номер
    await n.ready; if (call === n) toGroup(n, m.gid); return;
  }
  if (o.t === 'gj') {
    const mine = c && c.gid === m.gid;
    if (mine && c.relay) { if (!c.vparts.has(m.addr)) { addFar(c, m.addr); sendAddr(m.addr, hello(c)); } else if (!o.re) sendAddr(m.addr, hello(c, true)); return; }
    const g = joins.get(m.gid) || new Map(); joins.set(m.gid, g); const known = g.get(m.addr), ts = Number(o.ts) || 0; g.set(m.addr, { ts, name: m.name });
    if (mine && c.stream) {
      if (known && known.ts !== ts) { dropPeer(c, m.addr, true); c.vparts.delete(m.addr); }
      if (!known || known.ts !== ts) sendAddr(m.addr, hello(c)); else if (!o.re) sendAddr(m.addr, hello(c, true));               // повторяет — значит, не услышал нас
      linkGroup(c);
    }
    return;
  }
  if (o.t === 'gl') {
    const g = joins.get(m.gid); if (g) g.delete(m.addr); if (incoming && incoming.tmp && incoming.gid === m.gid && incoming.addr === m.addr) { missIncoming(false); return; }
    if (c && c.gid === m.gid) { c.vparts.delete(m.addr); if (c.voice) c.voice.drop(m.addr); dropPeer(c, m.addr); if (call === c) { renderCall(); alone(c); } } return;
  }
  if (o.t === 'no' && m.gid) { if (c && c.gid === m.gid && c.invited.delete(m.addr)) { c.note = m.name + ' — ' + t('declined'); renderCall(); alone(c); } return; }
  if (o.t === 'vq') { const p = c && c.peers.get(m.addr); if (p) p.rx = { f: Number(o.f) || 0, t: Date.now() }; return; }
  if (o.t === 'cam') { const p = c && c.peers.get(m.addr); if (p) onCam(c, p, !!o.on, !!o.scr); return; }
  if (o.t === 'ri' || o.t === 'far') { const p = c && c.peers.get(m.addr); if (p) { if (o.t === 'ri') restart(p); else if (o.gw || reachOf(m.addr) < WAN || S.srvv) goFar(c, p, false); else noDirect(c, p); } else if (c && !c.gid && c.addr === m.addr && c.state === 'talk') { if (!c.vparts.has(m.addr)) addFar(c, m.addr); } else if (o.gw && c && c.gid && c.stream && !c.vparts.has(m.addr) && othersOf(c.gid).some((x) => x.addr === m.addr) && (joins.get(c.gid) || new Map()).has(m.addr)) addFar(c, m.addr); return; }
  if (o.t === 'bz') { if (c && c.state === 'ringing' && c.addr === m.addr) { c.busy = true; renderCall(); } return; }
  if (o.t === 'no' || o.t === 'bye') {
    const k = !m.gid && asks.find((x) => x.m.addr === m.addr); if (k) { k.miss(); return; }
    if (incoming && incoming.addr === m.addr && !incoming.gid) missIncoming(false);
    else if (c && !c.gid && c.addr === m.addr) { const talk = c.state === 'talk'; endCall(false); if (talk) say(t('hung')); }
    return;
  }
  if (o.t === 'ice' && !(c && c.peers.has(m.addr))) { strayIce.push({ a: m.addr, o, t: Date.now() }); if (strayIce.length > 60) strayIce.shift(); }     // обогнал предложение
  if (!c) return;
  if (o.t === 'yes') {
    if (c.gid || c.addr !== m.addr || c.role !== 'caller' || c.state !== 'ringing') return;
    if (c.relay) c.vparts.add(c.addr); beginTalk(c); await c.ready; if (call === c && !c.relay) addPeer(c, c.addr, c.name, true); return;
  }
  if (o.t === 'offer' && isGw(m.addr) && c.state === 'talk' && !c.peers.has(m.addr) && (c.gid ? othersOf(c.gid).some((x) => x.addr === m.addr) : c.addr === m.addr)) { if (!c.vparts.has(m.addr)) addFar(c, m.addr); sayFar(m.addr); return; }
  if (o.t === 'offer' && inCall(c, m.addr) && c.vparts.has(m.addr)) { sayFar(m.addr); return; }              // у нас нет прямого выхода: только голос через цепочку
  if (!['offer', 'answer', 'ice'].includes(o.t) || c.relay || c.state !== 'talk') return;
  if (c.gid ? !othersOf(c.gid).some((x) => x.addr === m.addr) : c.addr !== m.addr) return;
  await c.ready; if (call !== c) return;
  let p = c.peers.get(m.addr);
  if (o.t === 'offer') {
    if (p && p.caller) return; if (!p && c.gid && !(joins.get(c.gid) || new Map()).has(m.addr)) return;      // он уже вышел: запоздалое предложение не должно вернуть «призрака»
    if (!p) { if (c.vparts.has(m.addr)) return; p = addPeer(c, m.addr, m.name, false); for (const q of strayIce.splice(0)) if (q.a === m.addr && Date.now() - q.t < 8000) p.pending.push({ candidate: String(q.o.s), sdpMid: q.o.m, sdpMLineIndex: q.o.i }); }
    await p.pc.setRemoteDescription({ type: 'offer', sdp: brisk(String(o.s), p.addr) }); await flushIce(p);
    const v = vtr(p); if (v && c.cam) { if (v.sender.track !== c.cam) await v.sender.replaceTrack(c.cam); v.direction = 'sendrecv'; }
    const a = await p.pc.createAnswer(); await p.pc.setLocalDescription(a); sendAddr(m.addr, { t: 'answer', s: a.sdp, n: o.n });
  } else if (!p) return;
  else if (o.t === 'answer') { if (p.pc.signalingState === 'have-local-offer' && (o.n === undefined || o.n === p.n)) {          // ответ на прежнее предложение уже не нужен
      await p.pc.setRemoteDescription({ type: 'answer', sdp: brisk(String(o.s), p.addr) }); await flushIce(p); if (p.again) { p.again = false; offer(p, false); } } }
  else { const x = { candidate: String(o.s), sdpMid: o.m, sdpMLineIndex: o.i }; if (p.pc.remoteDescription) await p.pc.addIceCandidate(x).catch(() => {}); else p.pending.push(x); }
}
window.addEventListener('ask', (e) => { chain = chain.then(() => onSignal(e.detail)).catch(() => {}); });
const strayIce = [];
let chain = Promise.resolve();                                                 // сигналы обрабатываются строго по порядку
let pchain = Promise.resolve();
/** Сигнал приглашения в игру: повторяется, пока не ответили; во время разговора — один раз и тише. */
let invT = 0, invA = null; function horn(on) { clearInterval(invT); invT = 0; if (!on) { if (invA) invA.pause(); return; } let n = 0; const go = () => { if (!ui.game) { horn(false); return; } if (Date.now() - ui.gameT > 80000) { ui.game = null; cmd('arena', { no: true }); horn(false); render(); return; } if (n++ > (call ? 0 : 9)) return; window.invites = (window.invites || 0) + 1; invA = invA || new Audio('invite.ogg'); invA.currentTime = 0; invA.volume = call ? 0.35 : 0.9; invA.play().catch(() => {}); }; go(); invT = setInterval(go, 3600); }
let beepAt = 0; const beep = () => { if (Date.now() - beepAt < 900) return; beepAt = Date.now(); window.beeps = (window.beeps || 0) + 1; const a = new Audio('msg.ogg'); a.volume = 0.8; a.play().catch(() => {}); };
window.api.onSignal((m) => { if (m.beep) return beep(); if (m.voice || m.net || m.data !== undefined) onSignal(m); else if (m.pipe) pchain = pchain.then(() => onPipe(m)).catch(() => {}); else chain = chain.then(() => onSignal(m)).catch(() => {}); });

/** Раз в секунду: таймер, ожидание ответа не дольше 50 с, восстановление после обрыва (до минуты). */
const PATIENCE = 60000, QUIT = 5000;
function watch() {
  if (incoming && S) { if (upTo(incoming.addr)) incoming.gone = 0; else if (!incoming.gone) incoming.gone = Date.now(); else if (Date.now() - incoming.gone > 10000) missIncoming(false); }
  const c = call; if (!c || !S) return;
  if (c.state === 'ringing') { if (upTo(c.addr)) c.gone = 0; else if (!c.gone) c.gone = Date.now(); if (Date.now() - c.at > 50000 || (c.gone && Date.now() - c.gone > 10000)) endCall(true); return; }
  if (c.want.size) { checkWant(c); if (call !== c) return; }
  const s = Math.floor((Date.now() - c.started) / 1000), el = document.getElementById('ctimer'), now = Date.now(); let weak = false;
  for (const p of [...c.peers.values()]) {
    const u = upTo(p.addr) || (p.ok && !p.bad);                                                    // прямая связь есть — сервер для разговора не нужен
    if (!u) p.lost = p.lost || now; else if (p.lost) { p.lost = 0; restart(p); }
    if (p.bad && now - p.bad > 1500) weak = true;
    if (p.bad && u && now - (p.rs || p.bad) > 4000) restart(p);                                    // путь не нашёлся — пробуем ещё
    // разговор вдвоём уже шёл, и связь пропала: ждём 5 секунд. Рядом есть цепочка устройств — голос идёт через неё, иначе разговор закрывается сам
    if (!c.gid && p.ok && p.bad && now - p.bad > QUIT) { const r = reachOf(p.addr); if (r >= 0 && r < WAN || viaSrv(p.addr)) { goFar(c, p, true); continue; } endCall(true); say(t('cut5')); return; }
    if (p.bad && u && !p.lost && (p.caller || isGw(p.addr))) { const near = reachOf(p.addr) < WAN, w = now - p.bad; if (near && w > (p.ok ? 20000 : c.mode === 'v' ? 12000 : 7000)) { goFar(c, p, true); continue; } if (!near && w > (S.srvv ? (c.mode === 'v' || p.ok ? 11000 : 6000) : p.ok ? 45000 : 25000)) { noDirect(c, p); if (call !== c) return; continue; } }
    if ((p.lost && now - p.lost > PATIENCE) || (p.bad && now - p.bad > PATIENCE + 15000)) { if (!c.gid) { endCall(true); return; } dropPeer(c, p.addr); }
  }
  // голос через соседа: сосед соединяется с собеседником напрямую; не вышло за 35 с (или 45 с после обрыва) — говорим об этом
  const need = [...c.vparts].filter((a) => reachOf(a) >= WAN - 1 || tunOn(a)); if (need.length) cmd('tun', { addrs: need }); c.tw = c.tw || new Map();
  for (const a of need) {
    const w = c.tw.get(a) || { t: now, ok: false }; c.tw.set(a, w); if (tunOn(a)) { w.t = now; w.ok = true; } else if (viaSrv(a)) { w.t = now; w.ok = false; } else if (w.ok && now - w.t > 1500) weak = true;
    if (now - w.t > (w.ok ? 45000 : 35000)) { sendAddr(a, { t: 'nd', ...(c.gid ? { g: c.gid } : {}) }); c.vparts.delete(a); c.tw.delete(a); if (c.voice) c.voice.drop(a); lostDirect(c, a, c.gid ? nameIn(c, a) : c.name, 'gw'); if (call !== c) return; }
  }
  if (!c.gid) { const p = c.peers.get(c.addr), far = c.vparts.has(c.addr), bad = far && reachOf(c.addr) >= WAN - 1 && !tunOn(c.addr) && !viaSrv(c.addr); if ((far && tunOn(c.addr)) || (p && p.ok && !p.bad) || (upTo(c.addr) && !bad)) c.lost = 0; else if (!c.lost) c.lost = now; else if (now - c.lost > (far && (!c.tw || !c.tw.has(c.addr) || c.tw.get(c.addr).ok) ? QUIT * 2 : PATIENCE)) { endCall(false); say(t('cut5')); return; } }
  if (c.gid) {
    for (const a of [...c.vparts]) { const ok = othersOf(c.gid).some((m) => m.addr === a && ((m.reach >= 0 && m.reach < WAN - 1) || tunOn(a) || viaSrv(a))); c.far = c.far || {}; if (ok) delete c.far[a]; else if (Date.now() - (c.far[a] = c.far[a] || Date.now()) > PATIENCE) { c.vparts.delete(a); if (c.voice) c.voice.drop(a); renderCall(); } }
    if (s % 4 === 0 && c.stream) othersOf(c.gid).forEach((m) => { if (canTalk(m.reach) && !skipNd(c, m.addr) && !inCall(c, m.addr) && !c.invited.has(m.addr)) sendAddr(m.addr, hello(c)); });     // вдруг первое «я вошёл» потерялось
    for (const [a, at] of c.invited) if (Date.now() - at > 50000) { c.invited.delete(a); c.note = nameIn(c, a) + ' — ' + t('noanswer'); renderCall(); }
    alone(c); if (call !== c) return;
  }
  if (s % 2 === 0 && c.peers.size) quality(c);
  const wait = !c.gid && c.peers.size > 0 && !c.vparts.size && ![...c.peers.values()].some((p) => p.ok);      // приняли, а звук ещё не пошёл
  if (el) el.textContent = (wait ? t(s < 5 ? 'cs_voice' : 'cs_voice2') : c.lost || weak ? t('relink') : t('talk')) + ' · ' + Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
}
setInterval(watch, 1000);

function videoEl(holder, stream, muted, id) {
  if (!holder.el) { holder.el = h('video', { autoplay: true, playsinline: true, id }); holder.el.muted = muted; holder.el.addEventListener('resize', () => { fitVideos(); applyZoom(); }); }
  if (holder.el.srcObject !== stream) holder.el.srcObject = stream; return holder.el;
}
const nameIn = (c, a) => { const m = othersOf(c.gid).find((x) => x.addr === a); return m ? m.name : '?'; };
/** Кого можно добавить: st = on — на связи, near — рядом, но ещё не подключён, off — не в сети. Уже участвующих нет. */
function candidates(c) {
  const busy = (a) => (a === c.addr && !c.gid) || inCall(c, a) || c.invited.has(a), l = [], seen = new Set(), put = (key, name, reach, st) => { if (busy(key) || seen.has(key)) return; seen.add(key); l.push({ key, name, reach, st }); };
  for (const p of S.peers) if (p.connected && p.addr) put(p.addr, p.name, p.reach || 0, 'on');
  for (const x of S.contacts) if (x.online) put(x.addr, x.name, x.reach, 'on'); for (const x of S.known || []) put(x.addr, x.name, x.reach, 'on');
  for (const x of S.contacts) if (!x.online) put(x.addr, x.name, -1, S.peers.some((p) => p.of === x.addr) ? 'near' : 'off');
  const parts = [c.gid ? '' : c.addr, ...c.peers.keys(), ...c.vparts, ...c.invited.keys()].filter(Boolean);
  for (const p of S.peers) if (!p.connected && !p.addr && !p.of && !(p.tag && parts.concat([...seen]).some((a) => a.startsWith(p.tag)))) put(p.id, p.name, -1, 'near');
  return l.sort((a, b) => ['on', 'near', 'off'].indexOf(a.st) - ['on', 'near', 'off'].indexOf(b.st));
}
/** Позвать: кто на связи — сразу; кто рядом или не в сети — подключаем (до 90 секунд) и зовём, как только появится. */
function callThem(x) {
  const c = call; if (!c) return; if (x.st === 'on') { addToCall(x.key); return; }
  c.want.set(x.key, { t: Date.now(), name: x.name }); cmd('wake', /^L:/.test(x.key) ? { id: x.key } : { addr: x.key }); renderCall();
}
function checkWant(c) {
  for (const [k, w] of [...c.want]) {
    const p = /^L:/.test(k) ? S.peers.find((x) => x.id === k && x.connected && x.addr) : null, a = p ? p.addr : /^L:/.test(k) ? '' : k;
    if (a && (inCall(c, a) || c.invited.has(a))) c.want.delete(k); else if (a && linkTo(a)) { if (!c.adding) { c.want.delete(k); addToCall(a); } return; }
    else if (Date.now() - w.t > 90000) { c.want.delete(k); c.note = w.name + ' — ' + t('wantNo'); renderCall(); }
    else if (!S.verify && Math.floor((Date.now() - w.t) / 1000) % 10 === 9) cmd('wake', /^L:/.test(k) ? { id: k } : { addr: k });
  }
}
function callPanel(c) {
  const shut = btn('✖', 'light', () => { c.panel = ''; renderCall(); }, { cls: 'small' });
  if (c.panel === 'add') {
    const l = candidates(c);
    return h('div', { class: 'cpanel', id: 'addPanel' }, h('div', { class: 'row' }, h('h3', { class: 'grow' }, t('addp')), shut), l.length ? l.map((x) => { const w = c.want.has(x.key); return h('div', { class: 'row' }, h('div', { class: 'grow' }, h('div', { class: 'nm' }, x.name), h('div', { class: 'note' }, w ? '⏳ ' + t(S.verify ? 'wantCode' : 'wantWait') : x.st === 'on' ? (x.reach > 0 && x.reach < WAN ? '🟢 ' + t('voiceonly') : '🟢 ' + t('stOn')) : x.st === 'near' ? '🟡 ' + t('stNear') : '⚪ ' + t('offl'))), btn('📞 ' + t('addb'), x.st === 'off' ? 'light' : 'green', () => callThem(x), { cls: 'small', disabled: w })); }) : h('p', { class: 'note' }, t('addnone')));
  }
  if (c.panel === 'screens') return h('div', { class: 'cpanel', id: 'scrPanel' }, h('div', { class: 'row' }, h('h3', { class: 'grow' }, t('scrWhich')), shut), h('div', { class: 'screens' }, (c.screens || []).map((x, i) => h('button', { class: 'btn light', onclick: () => shareScreen(x.id) }, h('img', { src: x.img, alt: '' }), t('scrMon') + ' ' + (i + 1)))));
  if (c.panel === 'sound') {
    return h('div', { class: 'cpanel', id: 'soundPanel' }, h('div', { class: 'row' }, h('h3', { class: 'grow' }, t('sndwhere')), shut),
      sound.list.map((d, i) => btn((d.deviceId === sound.id || (!sound.id && d.deviceId === 'default') ? '✅ ' : '') + (d.label || t('sndout') + ' ' + (i + 1)), 'light', () => { sound.id = d.deviceId; applySound(c); renderCall(); })),
      h('label', { class: 'row' }, t('vol'), h('input', { type: 'range', class: 'grow', min: 0, max: 100, value: Math.round(sound.vol * 100), oninput: (e) => { sound.vol = e.target.value / 100; applySound(c); } })));
  }
  return null;
}
/** Видео заполняет своё окно, но если при этом срезалась бы большая часть картинки (лица), показываем её целиком. */
function fitVideos() { document.querySelectorAll('#callLayer .tile[data-a] video').forEach((v) => { const r = v.videoWidth && v.clientHeight ? (v.clientWidth / v.clientHeight) / (v.videoWidth / v.videoHeight) : 1; v.style.objectFit = !v.closest('.fill') || Math.max(r, 1 / r) > 1.7 ? 'contain' : 'cover'; }); }
window.addEventListener('resize', () => { fitVideos(); applyZoom(); });
/* ---------- видео на весь экран, панели поверх него прячутся ---------- */
const hud = { on: true, t: 0, x: -1, y: -1, held: false, full: false, ms: 2000 };
const seenVids = (c) => [...c.peers.values()].filter((p) => p.vt && p.camOn);
/** Прятать можно, только когда есть на что смотреть и нас ни о чём не спрашивают. */
const hudMay = () => !!call && call.state === 'talk' && !hud.held && !call.scr && !call.panel && !asks.length && !(S && (S.verify || S.alert)) && !ui.rc && !RC().in && !RC().out && !rcst.hud && seenVids(call).length > 0;
function hudShow() { hud.t = Date.now(); if (!hud.on) { hud.on = true; hudDraw(); } }
function hudDraw() { const e = document.querySelector('#callLayer .call.video'); if (!e) return; e.classList.toggle('idle', !hud.on); if (!hud.on && document.activeElement && e.contains(document.activeElement)) document.activeElement.blur(); hudRoom(); }
/** Моя картинка не должна прятаться под верхней панелью. */
function hudRoom() { const e = document.querySelector('#callLayer .hud.top'); if (e) e.parentNode.style.setProperty('--room', (hud.on ? e.offsetHeight : 0) + 'px'); }
setInterval(() => { if (hud.on && Date.now() - hud.t >= hud.ms && hudMay()) { hud.on = false; hudDraw(); } }, 200);
/** Во весь экран — вместе с панелью задач Windows. Esc возвращает окно. */
function setFull(on) { if (hud.full === on) return; hud.full = on; cmd('full', { on }); }
window.addEventListener('mousemove', (e) => { if (!call || (e.screenX === hud.x && e.screenY === hud.y)) return; hud.x = e.screenX; hud.y = e.screenY; if (rcOn()) return; if (!(drag.size && drag.moved)) hudShow(); });      // браузер присылает «движение» и без движения мыши
window.addEventListener('keydown', (e) => { if (!call || rcOn()) return; hudShow(); if (e.code === 'Escape' && hud.full) { setFull(false); renderCall(); } });
/* ---------- увеличить видео: лупа + и −, колесо мыши, два пальца на сенсорном экране; тянуть — передвигать ---------- */
const ZMAX = 8, drag = new Map(); drag.moved = false;
const zoomOf = (c, a) => { c.zoom = c.zoom || new Map(); if (!c.zoom.has(a)) c.zoom.set(a, { s: 1, x: 0, y: 0 }); return c.zoom.get(a); };
const zoomAddr = (c) => { const l = seenVids(c).map((p) => p.addr); return l.includes(c.zoomAt) ? c.zoomAt : l[0]; };
/** Не даём утащить картинку за край. W, H — окно, w, h — сама картинка в нём без увеличения. */
function zoomFit(z, W, H, w, h2) { z.s = Math.max(1, Math.min(ZMAX, z.s)); const mx = Math.max(0, (w * z.s - W) / 2), my = Math.max(0, (h2 * z.s - H) / 2); z.x = Math.max(-mx, Math.min(mx, z.x)); z.y = Math.max(-my, Math.min(my, z.y)); return z; }
function applyZoom() {
  const c = call; if (!c || !document.querySelectorAll) return;
  document.querySelectorAll('#callLayer .tile[data-a]').forEach((e) => {
    const v = e.querySelector('video'); if (!v) return; const z = zoomOf(c, e.dataset.a), W = e.clientWidth, H = e.clientHeight, k = v.videoWidth ? (v.style.objectFit === 'cover' ? Math.max : Math.min)(W / v.videoWidth, H / v.videoHeight) : 0;
    zoomFit(z, W, H, k ? v.videoWidth * k : W, k ? v.videoHeight * k : H); v.style.transform = z.s > 1 ? `translate(${z.x}px, ${z.y}px) scale(${z.s})` : ''; e.classList.toggle('zoomed', z.s > 1);
  });
  const n = document.getElementById('zoomNow'), a = zoomAddr(c); if (n && a) n.textContent = Math.round(zoomOf(c, a).s * 100) + '%';
}
/** Увеличить в k раз; точка (px, py) от середины окна остаётся на месте. */
function zoomBy(a, k, px = 0, py = 0) { const c = call; if (!c || !a) return; const z = zoomOf(c, a), s = Math.max(1, Math.min(ZMAX, z.s * k)), r = s / z.s; z.x = px - (px - z.x) * r; z.y = py - (py - z.y) * r; z.s = s; c.zoomAt = a; applyZoom(); }
function zoomBar(c) {
  const a = () => zoomAddr(c); return h('div', { class: 'zoombar', id: 'zoombar' }, btn('−', 'light', () => zoomBy(a(), 1 / 1.25), { title: t('zOut') }), h('b', { id: 'zoomNow' }, Math.round((a() ? zoomOf(c, a()).s : 1) * 100) + '%'), btn('+', 'light', () => zoomBy(a(), 1.25), { title: t('zIn') }), btn('↺ 100%', 'light', () => zoomBy(a(), 0.01), { cls: 'small' }), h('span', { class: 'note' }, t('zTip')));
}
const tileAt = (e) => (e.target.closest ? e.target.closest('#callLayer .tile[data-a]') : null), fromMid = (e, x, y) => { const r = e.getBoundingClientRect(); return [x - r.left - r.width / 2, y - r.top - r.height / 2]; };
window.addEventListener('wheel', (e) => { const el = tileAt(e); if (!el) return; e.preventDefault(); zoomBy(el.dataset.a, Math.exp(-Math.max(-150, Math.min(150, e.deltaY)) * 0.002), ...fromMid(el, e.clientX, e.clientY)); }, { passive: false });
window.addEventListener('dblclick', (e) => { const el = tileAt(e); if (!el) return; const z = zoomOf(call, el.dataset.a); zoomBy(el.dataset.a, z.s > 1 ? 0.01 : 2.5, ...fromMid(el, e.clientX, e.clientY)); });
window.addEventListener('pointerdown', (e) => { if (!call || rcOn()) return; const el = tileAt(e); if (el) { drag.el = el.dataset.a; drag.set(e.pointerId, { x: e.clientX, y: e.clientY }); if (drag.size === 1) drag.moved = false; } else if (e.target.closest && e.target.closest('#callLayer')) hud.held = true; if (e.pointerType === 'mouse' || !el) hudShow(); });
window.addEventListener('pointermove', (e) => {
  const p = drag.get(e.pointerId); if (!p || !call) return; const el = document.querySelector(`#callLayer .tile[data-a="${drag.el}"]`); if (!el) return; const o = [...drag.entries()].find(([i]) => i !== e.pointerId), z = zoomOf(call, drag.el);
  if (o) { const q = o[1], d0 = Math.hypot(p.x - q.x, p.y - q.y), d1 = Math.hypot(e.clientX - q.x, e.clientY - q.y); z.x += (e.clientX - p.x) / 2; z.y += (e.clientY - p.y) / 2; if (d0 > 10) zoomBy(drag.el, d1 / d0, ...fromMid(el, (e.clientX + q.x) / 2, (e.clientY + q.y) / 2)); drag.moved = true; }
  else if (z.s > 1) { z.x += e.clientX - p.x; z.y += e.clientY - p.y; if (Math.hypot(e.clientX - p.x, e.clientY - p.y) > 1) drag.moved = true; applyZoom(); }
  p.x = e.clientX; p.y = e.clientY;
});
['pointerup', 'pointercancel'].forEach((n) => window.addEventListener(n, (e) => { hud.held = false; const was = drag.delete(e.pointerId); if (was && e.pointerType !== 'mouse' && !drag.moved) hudShow(); if (!drag.size) drag.moved = false; }));
function renderCall() {
  const layer = document.getElementById('callLayer'); const c = call;
  if (!c) { layer.replaceChildren(); return; } miniDraw(); pipCheck(); awake(c);
  const tiles = [...c.peers.values()].filter((p) => p.vt && p.camOn), video = c.state === 'talk' && (tiles.length > 0 || !!c.cam);
  if (c.tmp && c.gid && groupOf(c.gid)) c.name = '👥 ' + groupOf(c.gid).name;                      // добавили ещё кого-то
  const kids = [linkBar(), h('div', { class: 'callname' }, (video ? '🎥 ' : c.mode === 'w' ? '🎙 ' : '📞 ') + c.name),
    h('div', { id: 'ctimer' }, c.state === 'ringing' ? t(c.busy ? 'bzwait' : 'ringing') : t('talk')),
    c.gid ? h('div', { class: 'note' }, t('incall') + ': ' + (1 + c.peers.size + c.vparts.size)) : null, c.vparts.size && [...c.vparts].some((a) => reachOf(a) >= WAN - 1 || tunOn(a)) ? h('div', { class: 'note', id: 'viaTun' }, t([...c.vparts].some(viaSrv) ? 'viaSrv' : 'viaTun')) : c.relay ? h('div', { class: 'note' }, t('viaNet')) : null,
    c.noCam || c.camErr ? h('div', { class: 'note' }, t('nocam')) : null, c.scrErr ? h('div', { class: 'note' }, t('scrBad')) : null, c.scr && c.sndNo ? h('div', { class: 'note' }, t('scrSndNo')) : c.mix && c.mix.on ? h('div', { class: 'note' }, '🎧 ' + t('scrSndTip')) : null, c.invited.size ? h('div', { class: 'note' }, '📞 ' + t('calling') + ': ' + [...c.invited.keys()].map((a) => nameIn(c, a)).join(', ')) : c.note ? h('div', { class: 'note' }, c.note) : null];
  if (c.scr) kids.push(h('div', { class: 'scrOn', id: 'scrOn', title: t('scrSndTip') }, '🖥 ' + t('scrNow'), c.mix ? btn((c.mix.on ? '🔊 ' : '🔇 ') + t('scrSnd'), c.mix.on ? 'orange' : 'light', () => { c.mix.on = !c.mix.on; c.mix.set(); renderCall(); }, { cls: 'small', title: t('scrSndTip') }) : null, btn(t('scrStop'), 'red', stopScreen, { cls: 'small' })));
  const topN = kids.length; let vidsEl = null;
  if (video) {
    // Окна участников: один — весь экран, двое и трое — друг под другом, четверо — четыре окна.
    const ppl = people(c), vids = ppl.map((a, i) => { const p = c.peers.get(a), on = p && p.vt && p.camOn, n = p ? p.name : c.gid ? nameIn(c, a) : c.name; if (on) p.v = p.v || {};
      return h('div', { 'data-a': on ? a : null, class: 'tile' + (on && p.scr ? ' scr' : ppl.length > 1 ? ' fill' : ''), style: ppl.length > 4 && ppl.length % 2 && i === ppl.length - 1 ? 'grid-column: 1 / -1' : null }, on ? videoEl(p.v, p.remote, true) : h('div', { class: 'noVideo' }, avatar(a, n, 'large')), h('span', null, (on && p.scr ? '🖥 ' : '') + n), on ? h('small', { class: 'q', id: 'q-' + a }, p.inQ || '') : null); });   // звук — отдельным <audio>
    c.self = c.self || {};
    const mine = c.cam && !c.scr; vidsEl = h('div', { class: 'vids', style: '--n:' + (vids.length > 3 ? 2 : 1) }, vids, mine ? videoEl(c.self, c.stream, true, 'localVideo') : null, mine ? h('small', { class: 'q me', id: 'q-me' }, ([...c.peers.values()][0] || {}).outQ || '') : null);
    if (tiles.length && c.zoomOn) kids.push(zoomBar(c)); if (tiles.some((p) => !p.scr)) kids.push(colorBar());
    if (tiles.length && !c.fullDone && !c.scr) { c.fullDone = true; hudShow(); setFull(true); }
  } else kids.push(h('div', { style: 'flex:1' }));
  if (c.mode === 'w' && c.state === 'talk') {
    const b = h('button', { id: 'ptt', class: 'btn ptt ' + (c.talking ? 'red' : 'green') }, c.talking ? t('speak') : t('hold'));
    b.addEventListener('pointerdown', () => setTalking(true)); ['pointerup', 'pointerleave', 'pointercancel'].forEach((e) => b.addEventListener(e, () => setTalking(false)));
    kids.push(h('div', { class: 'note' }, t('wmode')), b);
  }
  if (asks.length && c.state === 'talk') { const a = asks[0].m; kids.push(h('div', { class: 'cpanel', id: 'askPanel' }, h('b', null, '📞 ' + a.name + ' ' + t('askQ')), h('div', { class: 'row' }, btn('👤＋ ' + t('addb'), 'green', () => answerAsk(a.addr, true)), btn(t('no'), 'red', () => answerAsk(a.addr, false))))); }
  const talk = c.state === 'talk', tool = (ico, label, kind, f, id) => h('button', { class: 'btn tool ' + kind, id, onclick: f }, h('span', null, ico), label);
  kids.push(callPanel(c), h('div', { class: 'tools' },
    talk && c.mode !== 'w' ? tool(c.muted ? '🔇' : art('mic', ''), c.muted ? t('unmute') : t('mute'), c.muted ? 'orange' : 'light', toggleMute, 'bMic') : null,
    canCam(c) ? tool(art('cam', ''), c.cam ? t('camoff') : t('camon'), c.cam ? 'orange' : 'light', () => setCam(!c.cam), 'bCam') : null,
    talk ? tool('🔊', t('snd'), c.panel === 'sound' ? 'orange' : 'light', openSound, 'bSnd') : null,
    tiles.length ? tool('🔍', t('lens'), c.zoomOn ? 'orange' : 'light', () => { c.zoomOn = !c.zoomOn; renderCall(); }, 'bZoom') : null,
    canCam(c) ? tool('🖥', c.scr ? t('scrStop') : t('scrShow'), c.scr ? 'orange' : 'light', () => shareScreen(), 'bScr') : null,
    tiles.length ? tool('🗔', pip.on ? t('pipOff') : t('pip'), pip.on ? 'orange' : 'light', () => { pip.auto = false; setPip(!pip.on); }, 'bPip') : null,
    ...rcTools(c, tool),
    video ? tool(hud.full ? '🗗' : '⛶', t(hud.full ? 'fullOff' : 'fullOn'), 'light', () => { setFull(!hud.full); renderCall(); }, 'bFull') : null,
    talk ? tool('👤＋', t('addp'), c.panel === 'add' ? 'orange' : 'light', () => { c.panel = c.panel === 'add' ? '' : 'add'; renderCall(); }, 'bAdd') : null,
    talk ? tool('🎮', t('stormCall'), 'light', () => cmd('arena', { call: [...new Set([c.gid ? '' : c.addr, ...c.peers.keys()].filter(Boolean))] }), 'bStorm') : null,
    tool('📵', t('hang'), 'red', () => endCall(true), 'bEnd')));
  if (video) layer.replaceChildren(h('div', { class: 'call video' + (hud.on ? '' : ' idle') + (rcOn() ? ' ctl' : '') }, vidsEl, rcBar(), h('div', { class: 'hud top' }, ...kids.slice(0, topN).filter(Boolean)), h('div', { class: 'hud bot' }, ...kids.slice(topN).filter(Boolean))));
  else { hud.on = true; layer.replaceChildren(h('div', { class: 'call' }, ...kids.filter(Boolean))); }
  layer.querySelectorAll('video').forEach((v) => { if (v.paused) v.play().catch(() => {}); }); fitVideos(); showColor(); applyZoom(); if (video) hudRoom();           // после переноса в новый экран видео надо продолжить
}
const typing = () => { const a = document.activeElement; return a && (a.tagName === 'INPUT' || a.tagName === 'TEXTAREA'); };
window.addEventListener('keydown', (e) => { if (e.code === 'Space' && call && call.mode === 'w' && !typing()) { e.preventDefault(); if (!e.repeat) setTalking(true); } });
window.addEventListener('keyup', (e) => { if (e.code === 'Space' && call && call.mode === 'w') { if (!typing()) e.preventDefault(); setTalking(false); } });
['blur', 'pointerup'].forEach((e) => window.addEventListener(e, () => setTalking(false)));
