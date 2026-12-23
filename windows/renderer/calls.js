'use strict';
/* Звонки. Рядом — WebRTC (с каждым собеседником своё соединение), через цепочку устройств — свой голосовой канал (voice.js).
   Сигналы идут через зашифрованную связь, формат совместим с Android (Core.kt, Call.kt). */
let call = null, incoming = null;
const joins = new Map();                             // группа -> (id связи -> номер входа): кто кому звонит, решает больший номер
const sig = (id, obj) => cmd('send', { id, obj });
const groupOf = (gid) => S.groups.find((g) => g.id === gid) || null;
const othersOf = (gid) => { const g = groupOf(gid); return g ? g.members.filter((m) => !m.me) : []; };

async function getMedia(c) {
  const audio = { echoCancellation: true, noiseSuppression: true, autoGainControl: true };
  let s;
  try { s = await navigator.mediaDevices.getUserMedia({ audio, video: c.mode === 'v' ? { width: 640, height: 480 } : false }); }
  catch (e) { if (c.mode !== 'v') throw e; s = await navigator.mediaDevices.getUserMedia({ audio, video: false }); c.noCam = true; }   // камеры нет — свой звук, чужое видео
  if (call !== c) { s.getTracks().forEach((x) => x.stop()); throw new Error('ended'); }
  c.stream = s; applyMic(c); renderCall(); return s;
}
function applyMic(c) {
  const on = c.mode === 'w' ? c.talking : !c.muted;                              // рация: микрофон включён, только пока нажата кнопка
  if (c.stream) c.stream.getAudioTracks().forEach((x) => { x.enabled = on; });
  if (c.voice) c.voice.muted = !on;
}
function newCall(p) { return { peers: new Map(), vparts: new Set(), gid: null, relay: false, muted: false, talking: false, started: 0, at: Date.now(), lost: 0, ...p }; }
function beginTalk(c) {
  c.state = 'talk'; c.started = Date.now(); Ringer.stop(); cmd('inCall', { on: true });
  c.ready = getMedia(c).then(async () => {
    if (!c.relay) return;
    c.voice = new NetVoice(c.stream, (f) => { if (c.vparts.size) cmd('voice', { addrs: [...c.vparts], data: f }); }); applyMic(c); await c.voice.start();
  });
  c.ready.catch((e) => { if (call === c) { ui.micErr = true; endCall(true); } }); renderCall();
}

/* ---------- WebRTC ---------- */
function addPeer(c, id, addr, name, caller) {
  const pc = new RTCPeerConnection({ iceServers: [] }); const p = { id, addr, name, pc, caller, pending: [], remote: null };
  c.peers.set(id, p); c.stream.getTracks().forEach((x) => pc.addTrack(x, c.stream));
  if (caller && c.mode === 'v' && c.noCam) pc.addTransceiver('video', { direction: 'recvonly' });
  pc.onicecandidate = (e) => { if (e.candidate) sig(id, { t: 'ice', m: e.candidate.sdpMid, i: e.candidate.sdpMLineIndex, s: e.candidate.candidate }); };
  pc.ontrack = (e) => {
    p.remote = e.streams[0] || p.remote || new MediaStream(); if (!p.remote.getTracks().includes(e.track)) p.remote.addTrack(e.track);
    if (!p.audio) { p.audio = h('audio', { autoplay: true }); document.getElementById('audios').append(p.audio); }
    p.audio.srcObject = p.remote; if (e.track.kind === 'video') p.hasVideo = true; renderCall();
  };
  pc.oniceconnectionstatechange = () => { if (pc.iceConnectionState === 'failed') restart(p); };       // автовосстановление
  if (caller) offer(p, false); return p;
}
async function offer(p, iceRestart) { try { const o = await p.pc.createOffer({ iceRestart }); await p.pc.setLocalDescription(o); sig(p.id, { t: 'offer', s: o.sdp }); } catch (e) { /* соединение уже закрыто */ } }
function restart(p) { if (p.caller && call && call.peers.get(p.id) === p) offer(p, true); }
async function flushIce(p) { const q = p.pending; p.pending = []; for (const x of q) await p.pc.addIceCandidate(x).catch(() => {}); }
function dropPeer(c, id) { const p = c.peers.get(id); if (!p) return; c.peers.delete(id); p.pc.close(); if (p.audio) p.audio.remove(); renderCall(); }

/* ---------- личный и групповой звонок ---------- */
function ring(addr, id, name, mode) {
  if (call || incoming || !id) return;
  const relay = id.startsWith('m:');
  call = newCall({ id, addr, name, key: addr, mode: relay && mode === 'v' ? 'a' : mode, role: 'caller', state: 'ringing', relay, dir: 'out' });
  sig(id, { t: 'ring', m: call.mode }); Ringer.play('out'); renderCall();
}
/** Если кто-то доступен только через цепочку устройств, звонок идёт «через сеть» для всех (без видео). */
function ringGroup(gid, mode) {
  const g = groupOf(gid), on = othersOf(gid).filter((m) => m.reach >= 0); if (call || incoming || !g || !on.length) return;
  const relay = on.some((m) => m.reach > 0), m0 = relay && mode === 'v' ? 'a' : mode;
  on.forEach((m) => cmd('sendAddr', { addr: m.addr, obj: { t: 'ring', m: m0, g: gid, r: relay } }));
  joinGroup(g, m0, relay, 'out');
}
function joinGroup(g, mode, relay, dir) {
  const c = call = newCall({ gid: g.id, name: '👥 ' + g.name, key: 'g:' + g.id, mode, relay, dir, ts: Math.floor((Math.random() * 2 - 1) * Number.MAX_SAFE_INTEGER) });
  beginTalk(c); c.ready.then(() => {
    othersOf(g.id).forEach((m) => { if (m.reach >= 0) cmd('sendAddr', { addr: m.addr, obj: { t: 'gj', gid: g.id, ts: c.ts } }); });
    linkGroup(c);
  }).catch(() => {});
}
function linkGroup(c) {
  if (c.relay || !c.stream) return;
  for (const [id, j] of joins.get(c.gid) || []) if (!c.peers.has(id) && c.ts > j.ts && S.peers.some((p) => p.id === id && p.connected)) addPeer(c, id, j.addr, j.name, true);
}
function acceptCall() {
  const inc = incoming; if (!inc) return; incoming = null; Ringer.stop(); cmd('ringEnd'); clearTimeout(inc.timer);
  if (inc.gid) { const g = groupOf(inc.gid); if (g) joinGroup(g, inc.mode, inc.relay, 'in'); render(); return; }
  const relay = inc.id.startsWith('m:');
  call = newCall({ id: inc.id, addr: inc.addr, name: inc.name, key: inc.addr, mode: relay && inc.mode === 'v' ? 'a' : inc.mode, role: 'callee', relay, dir: 'in' });
  if (relay) call.vparts.add(inc.addr);
  beginTalk(call); sig(inc.id, { t: 'yes' }); render();
}
function logCall(c) { cmd('logCall', { key: c.key, name: c.name.replace(/^👥 /, ''), dir: c.dir, mode: c.mode, t: c.at, dur: c.started ? Math.round((Date.now() - c.started) / 1000) : 0 }); }
function missIncoming(answer) { const i = incoming; if (!i) return; incoming = null; clearTimeout(i.timer); Ringer.stop(); cmd('ringEnd'); if (answer && !i.gid) sig(i.id, { t: 'no' }); logCall({ ...i, dir: 'miss', started: 0 }); render(); }
const declineCall = () => missIncoming(true);
function endCall(notify) {
  const c = call; if (!c) return; call = null; Ringer.stop(); cmd('inCall', { on: false });
  if (notify) { if (c.gid) othersOf(c.gid).forEach((m) => { if (m.reach >= 0) cmd('sendAddr', { addr: m.addr, obj: { t: 'gl', gid: c.gid } }); }); else sig(c.id, { t: 'bye' }); }
  for (const id of [...c.peers.keys()]) dropPeer(c, id);
  if (c.voice) c.voice.stop(); if (c.stream) c.stream.getTracks().forEach((x) => x.stop());
  if (c.gid) joins.delete(c.gid); logCall(c); renderCall(); render();
}
function setTalking(on) { if (!call || call.mode !== 'w' || call.talking === on) return; call.talking = on; applyMic(call); const b = document.getElementById('ptt'); if (b) { b.textContent = on ? t('speak') : t('hold'); b.className = 'btn ptt ' + (on ? 'red' : 'green'); } }
function toggleMute() { if (!call) return; call.muted = !call.muted; applyMic(call); renderCall(); }

async function onSignal(m) {
  if (m.dial) { const l = linkTo(m.dial); if (l) ring(m.dial, l.id, nameOf(m.dial), 'a'); return; }                 // «Позвонить» из меню значка возле часов
  if (m.voice) { if (call && call.voice && call.vparts.has(m.addr)) call.voice.play(m.addr, m.data); return; }
  const o = m.obj || {}; const c = call;
  if (o.t === 'ring') {
    if (c || incoming) { if (!m.gid) sig(m.id, { t: 'no' }); return; }
    incoming = { id: m.id, addr: m.addr, name: m.name, gid: m.gid, gname: m.gname, key: m.key, relay: !!o.r, mode: ['a', 'w', 'v'].includes(o.m) ? o.m : 'a', at: Date.now() };
    if (m.gid) { incoming.from = m.name; incoming.name = '👥 ' + m.gname; }
    incoming.timer = setTimeout(() => missIncoming(false), 45000); Ringer.play('in'); render(); return;
  }
  if (o.t === 'gj') {
    if (c && c.gid === m.gid && c.relay) { if (!c.vparts.has(m.addr)) { c.vparts.add(m.addr); sig(m.id, { t: 'gj', gid: c.gid, ts: c.ts }); renderCall(); } return; }
    const g = joins.get(m.gid) || new Map(); joins.set(m.gid, g); const known = g.get(m.id); g.set(m.id, { ts: Number(o.ts) || 0, addr: m.addr, name: m.name });
    if (c && c.gid === m.gid && c.stream) { if (!known || known.ts !== Number(o.ts)) { if (known) dropPeer(c, m.id); sig(m.id, { t: 'gj', gid: c.gid, ts: c.ts }); } linkGroup(c); }
    return;
  }
  if (o.t === 'gl') { const g = joins.get(m.gid); if (g) g.delete(m.id); if (c && c.gid === m.gid) { c.vparts.delete(m.addr); if (c.voice) c.voice.drop(m.addr); dropPeer(c, m.id); renderCall(); } return; }
  if (o.t === 'no' || o.t === 'bye' || o.t === 'down') {
    if (incoming && incoming.id === m.id && !incoming.gid) missIncoming(false);
    else if (c && !c.gid && c.id === m.id && (o.t !== 'down' || c.state === 'ringing')) endCall(false);        // обрыв во время разговора: ждём восстановления (см. watch)
    return;
  }
  if (!c) return;
  if (o.t === 'yes') {
    if (c.gid || c.id !== m.id || c.role !== 'caller' || c.state !== 'ringing') return;
    if (c.relay) c.vparts.add(c.addr); beginTalk(c); await c.ready; if (call === c && !c.relay) addPeer(c, c.id, c.addr, c.name, true); return;
  }
  if (!['offer', 'answer', 'ice'].includes(o.t) || c.relay || c.state !== 'talk') return;
  if (c.gid ? !othersOf(c.gid).some((x) => x.addr === m.addr) : c.id !== m.id) return;
  await c.ready; if (call !== c) return;
  let p = c.peers.get(m.id);
  if (o.t === 'offer') {
    if (p && p.caller) return; if (!p) p = addPeer(c, m.id, m.addr, m.name, false);
    await p.pc.setRemoteDescription({ type: 'offer', sdp: String(o.s) }); await flushIce(p);
    const a = await p.pc.createAnswer(); await p.pc.setLocalDescription(a); sig(m.id, { t: 'answer', s: a.sdp });
  } else if (!p) return;
  else if (o.t === 'answer') { if (p.pc.signalingState === 'have-local-offer') { await p.pc.setRemoteDescription({ type: 'answer', sdp: String(o.s) }); await flushIce(p); } }
  else { const x = { candidate: String(o.s), sdpMid: o.m, sdpMLineIndex: o.i }; if (p.pc.remoteDescription) await p.pc.addIceCandidate(x).catch(() => {}); else p.pending.push(x); }
}
let chain = Promise.resolve();                                                 // сигналы обрабатываются строго по порядку
window.api.onSignal((m) => { if (m.voice) onSignal(m); else chain = chain.then(() => onSignal(m)).catch(() => {}); });

/** Раз в секунду: таймер, ожидание ответа не дольше 50 с, восстановление после обрыва (до 30 с). */
function watch() {
  const c = call; if (!c || !S) return;
  if (c.state === 'ringing') { if (Date.now() - c.at > 50000) endCall(true); return; }
  const s = Math.floor((Date.now() - c.started) / 1000), el = document.getElementById('ctimer');
  const up = (id, addr) => (id.startsWith('m:') ? S.contacts.some((x) => x.addr === addr && x.reach >= 0) : S.peers.some((x) => x.id === id && x.connected));
  if (!c.gid) {
    if (up(c.id, c.addr)) { if (c.lost) { c.lost = 0; c.peers.forEach(restart); } } else if (!c.lost) c.lost = Date.now(); else if (Date.now() - c.lost > 30000) { endCall(false); return; }
  } else for (const p of [...c.peers.values()]) { if (up(p.id, p.addr)) { if (p.lost) { p.lost = 0; restart(p); } } else if (!p.lost) p.lost = Date.now(); else if (Date.now() - p.lost > 30000) dropPeer(c, p.id); }
  if (el) el.textContent = (c.lost ? t('relink') : t('talk')) + ' · ' + Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
}
setInterval(watch, 1000);

function videoEl(holder, stream, muted, id) {
  if (!holder.el) { holder.el = h('video', { autoplay: true, playsinline: true, id }); holder.el.muted = muted; }
  if (holder.el.srcObject !== stream) holder.el.srcObject = stream; return holder.el;
}
function renderCall() {
  const layer = document.getElementById('callLayer'); const c = call;
  if (!c) { layer.replaceChildren(); return; }
  const kids = [h('div', { class: 'callname' }, (c.mode === 'v' ? '🎥 ' : c.mode === 'w' ? '🎙 ' : '📞 ') + c.name),
    h('div', { id: 'ctimer' }, c.state === 'ringing' ? t('ringing') : t('talk')),
    c.gid ? h('div', { class: 'note' }, t('incall') + ': ' + (1 + c.peers.size + c.vparts.size)) : null, c.relay ? h('div', { class: 'note' }, t('viaNet')) : null, c.noCam ? h('div', { class: 'note' }, t('nocam')) : null];
  if (c.mode === 'v' && c.state === 'talk') {
    const vids = [...c.peers.values()].filter((p) => p.hasVideo).map((p) => { p.v = p.v || {}; return h('div', { class: 'tile' }, videoEl(p.v, p.remote, true), h('span', null, p.name)); });   // звук — отдельным <audio>
    c.self = c.self || {};
    kids.push(h('div', { class: 'vids', style: '--n:' + Math.ceil(Math.sqrt(vids.length || 1)) }, vids, c.stream && !c.noCam ? videoEl(c.self, c.stream, true, 'localVideo') : null));
  } else kids.push(h('div', { style: 'flex:1' }));
  if (c.mode === 'w' && c.state === 'talk') {
    const b = h('button', { id: 'ptt', class: 'btn ptt ' + (c.talking ? 'red' : 'green') }, c.talking ? t('speak') : t('hold'));
    b.addEventListener('pointerdown', () => setTalking(true)); ['pointerup', 'pointerleave', 'pointercancel'].forEach((e) => b.addEventListener(e, () => setTalking(false)));
    kids.push(h('div', { class: 'note' }, t('wmode')), b);
  }
  kids.push(h('div', { class: 'row', style: 'width:100%;max-width:520px' }, c.mode !== 'w' && c.state === 'talk' ? btn(c.muted ? t('unmute') : t('mute'), c.muted ? 'orange' : 'light', toggleMute, { cls: 'big' }) : null, btn(t('hang'), 'red', () => endCall(true), { cls: 'big' })));
  layer.replaceChildren(h('div', { class: 'call' }, ...kids.filter(Boolean)));
  layer.querySelectorAll('video').forEach((v) => { if (v.paused) v.play().catch(() => {}); });           // после переноса в новый экран видео надо продолжить
}
const typing = () => { const a = document.activeElement; return a && (a.tagName === 'INPUT' || a.tagName === 'TEXTAREA'); };
window.addEventListener('keydown', (e) => { if (e.code === 'Space' && call && call.mode === 'w' && !typing()) { e.preventDefault(); if (!e.repeat) setTalking(true); } });
window.addEventListener('keyup', (e) => { if (e.code === 'Space' && call && call.mode === 'w') { if (!typing()) e.preventDefault(); setTalking(false); } });
['blur', 'pointerup'].forEach((e) => window.addEventListener(e, () => setTalking(false)));
