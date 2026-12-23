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
  c.stream = s; c.cam = s.getVideoTracks()[0] || null; applyMic(c); renderCall(); return s;
}
function applyMic(c) {
  const on = c.mode === 'w' ? c.talking : !c.muted;                              // рация: микрофон включён, только пока нажата кнопка
  if (c.stream) c.stream.getAudioTracks().forEach((x) => { x.enabled = on; });
  if (c.voice) c.voice.muted = !on;
}
function newCall(p) { return { peers: new Map(), vparts: new Set(), gid: null, relay: false, muted: false, talking: false, cam: null, invited: new Map(), tmp: false, panel: '', started: 0, at: Date.now(), lost: 0, ...p }; }
function beginTalk(c) {
  c.state = 'talk'; c.started = Date.now(); Ringer.stop(); cmd('inCall', { on: true });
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
const canCam = (c) => c.state === 'talk' && !c.relay && c.mode !== 'w' && !!c.stream;
/** Предложение соединения всегда делает «звонящий» этой пары, поэтому встречных предложений не бывает; второй просит его сигналом cam. */
async function setCam(on) {
  const c = call; if (!c || !canCam(c) || c.camBusy || on === !!c.cam) return; c.camBusy = true; c.camErr = false;
  try {
    if (on) {
      const s = await navigator.mediaDevices.getUserMedia({ video: { width: 640, height: 480 } }), tr = s.getVideoTracks()[0];
      if (call !== c) { tr.stop(); return; }
      c.cam = tr; c.noCam = false; c.stream.addTrack(tr);
      for (const p of c.peers.values()) {
        const v = vtr(p); if (v) { await v.sender.replaceTrack(tr); v.direction = 'sendrecv'; } else if (p.caller) p.pc.addTrack(tr, c.stream);
        sig(p.id, { t: 'cam', on: 1 }); if (p.caller && !(v && /send/.test(v.currentDirection || ''))) offer(p, false);
      }
    } else {
      const tr = c.cam; c.cam = null; c.stream.removeTrack(tr); tr.stop();
      for (const p of c.peers.values()) { const v = vtr(p); if (v) await v.sender.replaceTrack(null); sig(p.id, { t: 'cam', on: 0 }); }
    }
  } catch (e) { c.camErr = true; } finally { c.camBusy = false; }
  if (call === c) renderCall();
}
function onCam(c, p, on) {
  p.camOn = on; const v = vtr(p);
  if (on && p.caller) { if (!v) { p.pc.addTransceiver('video', { direction: 'recvonly' }); offer(p, false); } else if (!/recv/.test(v.currentDirection || '')) { v.direction = c.cam ? 'sendrecv' : 'recvonly'; offer(p, false); } }
  renderCall();
}
/* ---------- WebRTC ---------- */
function addPeer(c, id, addr, name, caller) {
  const pc = new RTCPeerConnection({ iceServers: [] }); const p = { id, addr, name, pc, caller, pending: [], remote: null, camOn: false }; c.had = true; c.invited.delete(addr);
  c.peers.set(id, p); c.stream.getTracks().forEach((x) => pc.addTrack(x, c.stream));
  if (caller && c.mode === 'v' && c.noCam) pc.addTransceiver('video', { direction: 'recvonly' });
  pc.onicecandidate = (e) => { if (e.candidate) sig(id, { t: 'ice', m: e.candidate.sdpMid, i: e.candidate.sdpMLineIndex, s: e.candidate.candidate }); };
  pc.ontrack = (e) => {
    p.remote = p.remote || new MediaStream(); p.remote.getTracks().forEach((x) => { if (x.kind === e.track.kind && x !== e.track) p.remote.removeTrack(x); }); p.remote.addTrack(e.track);
    if (!p.audio) { p.audio = h('audio', { autoplay: true }); document.getElementById('audios').append(p.audio); }
    if (p.audio.srcObject !== p.remote) p.audio.srcObject = p.remote; if (e.track.kind === 'video') { p.vt = e.track; p.camOn = true; } applySound(c); renderCall();
  };
  pc.oniceconnectionstatechange = () => { if (pc.iceConnectionState === 'failed') restart(p); };       // автовосстановление
  if (caller) offer(p, false); return p;
}
async function offer(p, iceRestart) {
  if (p.making || (!iceRestart && p.pc.signalingState !== 'stable')) { p.again = true; return; }          // предыдущее ещё обсуждается — повторим после ответа
  p.making = true; try { const o = await p.pc.createOffer({ iceRestart }); await p.pc.setLocalDescription(o); sig(p.id, { t: 'offer', s: o.sdp }); } catch (e) { /* соединение уже закрыто */ } finally { p.making = false; }
}
function restart(p) { if (p.caller && call && call.peers.get(p.id) === p) offer(p, true); }
async function flushIce(p) { const q = p.pending; p.pending = []; for (const x of q) await p.pc.addIceCandidate(x).catch(() => {}); }
function dropPeer(c, id, keep) { const p = c.peers.get(id); if (!p) return; c.peers.delete(id); p.pc.close(); if (p.audio) p.audio.remove(); renderCall(); if (!keep) alone(c); }
/** Временный групповой звонок: все вышли — завершаем. */
function alone(c) { if (call === c && c.tmp && c.had && !c.peers.size && !c.vparts.size && !c.invited.size) endCall(true); }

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
const sendAddr = (addr, obj) => cmd('sendAddr', { addr, obj });
const inCall = (c, addr) => [...c.peers.values()].some((p) => p.addr === addr) || c.vparts.has(addr);
const waitState = async (f) => { for (let i = 0; i < 60 && !f(); i++) await new Promise((r) => setTimeout(r, 50)); return !!f(); };
function addFar(c, id, addr) { c.vparts.add(addr); c.had = true; c.invited.delete(addr); ensureVoice(c).catch(() => {}); renderCall(); }
const hello = (c, re) => ({ t: 'gj', gid: c.gid, ts: c.ts, ...(re ? { re: 1 } : {}) });
/** Идущий разговор становится групповым: соединения не рвутся, меняется только «комната». */
function toGroup(c, gid) {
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
    c.invited.set(addr, Date.now()); sendAddr(addr, { t: 'ring', m: c.mode === 'w' ? 'w' : c.cam ? 'v' : 'a', g: r.id, r: c.relay, mem: r.mem });
  } finally { c.adding = false; renderCall(); }
}
function joinGroup(g, mode, relay, dir) {
  const c = call = newCall({ gid: g.id, name: '👥 ' + g.name, key: 'g:' + g.id, tmp: !!g.tmp, mode, relay, dir, ts: Math.floor((Math.random() * 2 - 1) * Number.MAX_SAFE_INTEGER) });
  beginTalk(c); c.ready.then(() => {
    othersOf(g.id).forEach((m) => { if (m.reach >= 0) cmd('sendAddr', { addr: m.addr, obj: hello(c) }); });
    linkGroup(c);
  }).catch(() => {});
}
function linkGroup(c) {
  if (c.relay || !c.stream) return;
  for (const [id, j] of joins.get(c.gid) || []) if (id.startsWith('m:')) { if (!c.vparts.has(j.addr)) addFar(c, id, j.addr); } else if (!c.peers.has(id) && c.ts > j.ts && S.peers.some((p) => p.id === id && p.connected)) addPeer(c, id, j.addr, j.name, true);
}
function acceptCall() {
  const inc = incoming; if (!inc) return; incoming = null; Ringer.stop(); cmd('ringEnd'); clearTimeout(inc.timer);
  if (inc.gid) { waitState(() => groupOf(inc.gid)).then((ok) => { if (ok && !call) joinGroup(groupOf(inc.gid), inc.mode, inc.relay, 'in'); }); render(); return; }
  const relay = inc.id.startsWith('m:');
  call = newCall({ id: inc.id, addr: inc.addr, name: inc.name, key: inc.addr, mode: relay && inc.mode === 'v' ? 'a' : inc.mode, role: 'callee', relay, dir: 'in' });
  if (relay) call.vparts.add(inc.addr);
  beginTalk(call); sig(inc.id, { t: 'yes' }); render();
}
function logCall(c) { cmd('logCall', { key: c.key, name: c.name.replace(/^👥 /, ''), dir: c.dir, mode: c.mode, t: c.at, dur: c.started ? Math.round((Date.now() - c.started) / 1000) : 0 }); }
function missIncoming(answer) { const i = incoming; if (!i) return; incoming = null; clearTimeout(i.timer); Ringer.stop(); cmd('ringEnd'); if (answer && (!i.gid || i.tmp)) sig(i.id, { t: 'no', ...(i.gid ? { g: i.gid } : {}) }); if (i.tmp) cmd('tmpEnd', { gid: i.gid }); logCall({ ...i, dir: 'miss', started: 0 }); render(); }
const declineCall = () => missIncoming(true);
function endCall(notify) {
  const c = call; if (!c) return; call = null; Ringer.stop(); cmd('inCall', { on: false });
  if (notify) { if (c.gid) othersOf(c.gid).forEach((m) => { if (m.reach >= 0) cmd('sendAddr', { addr: m.addr, obj: { t: 'gl', gid: c.gid } }); }); else sig(c.id, { t: 'bye' }); if (c.tmp) c.invited.forEach((_, a) => sendAddr(a, { t: 'gl', gid: c.gid })); }
  for (const id of [...c.peers.keys()]) dropPeer(c, id);
  if (c.voice) c.voice.stop(); if (c.stream) c.stream.getTracks().forEach((x) => x.stop());
  if (c.gid) joins.delete(c.gid); if (c.tmp) cmd('tmpEnd', { gid: c.gid }); logCall(c); renderCall(); render();
}
function setTalking(on) { if (!call || call.mode !== 'w' || call.talking === on) return; call.talking = on; applyMic(call); const b = document.getElementById('ptt'); if (b) { b.textContent = on ? t('speak') : t('hold'); b.className = 'btn ptt ' + (on ? 'red' : 'green'); } }
function toggleMute() { if (!call) return; call.muted = !call.muted; applyMic(call); renderCall(); }

async function onSignal(m) {
  if (m.dial) { const l = linkTo(m.dial); if (l) ring(m.dial, l.id, nameOf(m.dial), 'a'); return; }                 // «Позвонить» из меню значка возле часов
  if (m.voice) { if (call && call.voice && call.vparts.has(m.addr)) call.voice.play(m.addr, m.data); return; }
  const o = m.obj || {}; const c = call;
  if (o.t === 'ring') {
    if (c || incoming) { if ((!m.gid || m.tmp) && !(c && c.gid === m.gid)) sig(m.id, { t: 'no', ...(m.gid ? { g: m.gid } : {}) }); return; }
    incoming = { id: m.id, addr: m.addr, name: m.name, gid: m.gid, gname: m.gname, key: m.key, tmp: m.tmp, relay: !!o.r, mode: ['a', 'w', 'v'].includes(o.m) ? o.m : 'a', at: Date.now() };
    if (m.gid) { incoming.from = m.name; incoming.name = '👥 ' + m.gname; }
    incoming.timer = setTimeout(() => missIncoming(false), 45000); Ringer.play('in'); render(); return;
  }
  if (o.t === 'up') {                                                            // собеседник добавил кого-то: разговор стал групповым
    if (!m.gid || !(await waitState(() => groupOf(m.gid)))) return;
    if (incoming && incoming.gid && incoming.gid === o.f) { incoming.gid = m.gid; incoming.tmp = true; return; }
    const n = call; if (!n || n.state !== 'talk' || n.gid === m.gid || !(n.id === m.id || n.peers.has(m.id) || n.vparts.has(m.addr))) return;
    if (n.tmp && n.gid < m.gid) return;                                           // оба добавили одновременно: побеждает меньший номер
    await n.ready; if (call === n) toGroup(n, m.gid); return;
  }
  if (o.t === 'gj') {
    const mine = c && c.gid === m.gid;
    if (mine && c.relay) { if (!c.vparts.has(m.addr)) { addFar(c, m.id, m.addr); sig(m.id, hello(c)); } else if (!o.re) sig(m.id, hello(c, true)); return; }
    const g = joins.get(m.gid) || new Map(); joins.set(m.gid, g); const known = g.get(m.id), ts = Number(o.ts) || 0; g.set(m.id, { ts, addr: m.addr, name: m.name });
    if (mine && c.stream) {
      if (known && known.ts !== ts) dropPeer(c, m.id, true);
      if (!known || known.ts !== ts) sig(m.id, hello(c)); else if (!o.re) sig(m.id, hello(c, true));               // повторяет — значит, не услышал нас
      linkGroup(c);
    }
    return;
  }
  if (o.t === 'gl') {
    const g = joins.get(m.gid); if (g) g.delete(m.id); if (incoming && incoming.tmp && incoming.gid === m.gid && incoming.id === m.id) { missIncoming(false); return; }
    if (c && c.gid === m.gid) { c.vparts.delete(m.addr); if (c.voice) c.voice.drop(m.addr); dropPeer(c, m.id); if (call === c) { renderCall(); alone(c); } } return;
  }
  if (o.t === 'no' && m.gid) { if (c && c.gid === m.gid && c.invited.delete(m.addr)) { c.note = m.name + ' — ' + t('declined'); renderCall(); alone(c); } return; }
  if (o.t === 'cam') { const p = c && c.peers.get(m.id); if (p) onCam(c, p, !!o.on); return; }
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
    if (p && p.caller) return; if (!p && c.gid && !(joins.get(c.gid) || new Map()).has(m.id)) return;      // он уже вышел: запоздалое предложение не должно вернуть «призрака»
    if (!p) p = addPeer(c, m.id, m.addr, m.name, false);
    await p.pc.setRemoteDescription({ type: 'offer', sdp: String(o.s) }); await flushIce(p);
    const v = vtr(p); if (v && c.cam) { if (v.sender.track !== c.cam) await v.sender.replaceTrack(c.cam); v.direction = 'sendrecv'; }
    const a = await p.pc.createAnswer(); await p.pc.setLocalDescription(a); sig(m.id, { t: 'answer', s: a.sdp });
  } else if (!p) return;
  else if (o.t === 'answer') { if (p.pc.signalingState === 'have-local-offer') { await p.pc.setRemoteDescription({ type: 'answer', sdp: String(o.s) }); await flushIce(p); if (p.again) { p.again = false; offer(p, false); } } }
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
  if (c.gid) {
    for (const a of [...c.vparts]) { const ok = othersOf(c.gid).some((m) => m.addr === a && m.reach >= 0); c.far = c.far || {}; if (ok) delete c.far[a]; else if (Date.now() - (c.far[a] = c.far[a] || Date.now()) > 30000) { c.vparts.delete(a); if (c.voice) c.voice.drop(a); renderCall(); } }
    if (s % 4 === 0 && c.stream) othersOf(c.gid).forEach((m) => { if (m.reach >= 0 && !inCall(c, m.addr) && !c.invited.has(m.addr)) sendAddr(m.addr, hello(c)); });     // вдруг первое «я вошёл» потерялось
    for (const [a, at] of c.invited) if (Date.now() - at > 50000) { c.invited.delete(a); c.note = nameIn(c, a) + ' — ' + t('noanswer'); renderCall(); }
    alone(c); if (call !== c) return;
  }
  if (el) el.textContent = (c.lost ? t('relink') : t('talk')) + ' · ' + Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
}
setInterval(watch, 1000);

function videoEl(holder, stream, muted, id) {
  if (!holder.el) { holder.el = h('video', { autoplay: true, playsinline: true, id }); holder.el.muted = muted; }
  if (holder.el.srcObject !== stream) holder.el.srcObject = stream; return holder.el;
}
const nameIn = (c, a) => { const m = othersOf(c.gid).find((x) => x.addr === a); return m ? m.name : '?'; };
/** Кого можно добавить: контакты и устройства рядом, кто в сети и ещё не в разговоре. */
function candidates(c) {
  const busy = (a) => a === c.addr && !c.gid ? true : inCall(c, a) || c.invited.has(a);
  return S.contacts.filter((x) => x.online).map((x) => [x.addr, x.name, x.reach]).concat(S.peers.filter((p) => p.connected && p.addr && !p.isContact).map((p) => [p.addr, p.name, p.reach || 0])).filter(([a]) => !busy(a));
}
function callPanel(c) {
  const shut = btn('✖', 'light', () => { c.panel = ''; renderCall(); }, { cls: 'small' });
  if (c.panel === 'add') {
    const l = candidates(c);
    return h('div', { class: 'cpanel', id: 'addPanel' }, h('div', { class: 'row' }, h('h3', { class: 'grow' }, t('addp')), shut), l.length ? l.map(([a, n, r]) => h('div', { class: 'row' }, h('span', { class: 'grow nm' }, n + (r > 0 ? ' · ' + t('voiceonly') : '')), btn('📞 ' + t('addb'), 'green', () => addToCall(a), { cls: 'small' }))) : h('p', { class: 'note' }, t('addnone')));
  }
  if (c.panel === 'sound') {
    return h('div', { class: 'cpanel', id: 'soundPanel' }, h('div', { class: 'row' }, h('h3', { class: 'grow' }, t('sndwhere')), shut),
      sound.list.map((d, i) => btn((d.deviceId === sound.id || (!sound.id && d.deviceId === 'default') ? '✅ ' : '') + (d.label || t('sndout') + ' ' + (i + 1)), 'light', () => { sound.id = d.deviceId; applySound(c); renderCall(); })),
      h('label', { class: 'row' }, t('vol'), h('input', { type: 'range', class: 'grow', min: 0, max: 100, value: Math.round(sound.vol * 100), oninput: (e) => { sound.vol = e.target.value / 100; applySound(c); } })));
  }
  return null;
}
function renderCall() {
  const layer = document.getElementById('callLayer'); const c = call;
  if (!c) { layer.replaceChildren(); return; }
  const tiles = [...c.peers.values()].filter((p) => p.vt && p.camOn), video = c.state === 'talk' && (tiles.length > 0 || !!c.cam);
  const kids = [h('div', { class: 'callname' }, (video ? '🎥 ' : c.mode === 'w' ? '🎙 ' : '📞 ') + c.name),
    h('div', { id: 'ctimer' }, c.state === 'ringing' ? t('ringing') : t('talk')),
    c.gid ? h('div', { class: 'note' }, t('incall') + ': ' + (1 + c.peers.size + c.vparts.size)) : null, c.relay ? h('div', { class: 'note' }, t('viaNet')) : null,
    c.noCam || c.camErr ? h('div', { class: 'note' }, t('nocam')) : null, c.invited.size ? h('div', { class: 'note' }, '📞 ' + t('calling') + ': ' + [...c.invited.keys()].map((a) => nameIn(c, a)).join(', ')) : c.note ? h('div', { class: 'note' }, c.note) : null];
  if (video) {
    const vids = tiles.map((p) => { p.v = p.v || {}; return h('div', { class: 'tile' }, videoEl(p.v, p.remote, true), h('span', null, p.name)); });   // звук — отдельным <audio>
    c.self = c.self || {};
    kids.push(h('div', { class: 'vids', style: '--n:' + Math.ceil(Math.sqrt(vids.length || 1)) }, vids, c.cam ? videoEl(c.self, c.stream, true, 'localVideo') : null));
  } else kids.push(h('div', { style: 'flex:1' }));
  if (c.mode === 'w' && c.state === 'talk') {
    const b = h('button', { id: 'ptt', class: 'btn ptt ' + (c.talking ? 'red' : 'green') }, c.talking ? t('speak') : t('hold'));
    b.addEventListener('pointerdown', () => setTalking(true)); ['pointerup', 'pointerleave', 'pointercancel'].forEach((e) => b.addEventListener(e, () => setTalking(false)));
    kids.push(h('div', { class: 'note' }, t('wmode')), b);
  }
  const talk = c.state === 'talk', tool = (ico, label, kind, f, id) => h('button', { class: 'btn tool ' + kind, id, onclick: f }, h('span', null, ico), label);
  kids.push(callPanel(c), h('div', { class: 'tools' },
    talk && c.mode !== 'w' ? tool(c.muted ? '🔇' : '🎤', c.muted ? t('unmute') : t('mute'), c.muted ? 'orange' : 'light', toggleMute, 'bMic') : null,
    canCam(c) ? tool(c.cam ? '📹' : '📷', c.cam ? t('camoff') : t('camon'), c.cam ? 'orange' : 'light', () => setCam(!c.cam), 'bCam') : null,
    talk ? tool('🔊', t('snd'), c.panel === 'sound' ? 'orange' : 'light', openSound, 'bSnd') : null,
    talk ? tool('👤＋', t('addp'), c.panel === 'add' ? 'orange' : 'light', () => { c.panel = c.panel === 'add' ? '' : 'add'; renderCall(); }, 'bAdd') : null,
    tool('📵', t('hang'), 'red', () => endCall(true), 'bEnd')));
  layer.replaceChildren(h('div', { class: 'call' }, ...kids.filter(Boolean)));
  layer.querySelectorAll('video').forEach((v) => { if (v.paused) v.play().catch(() => {}); });           // после переноса в новый экран видео надо продолжить
}
const typing = () => { const a = document.activeElement; return a && (a.tagName === 'INPUT' || a.tagName === 'TEXTAREA'); };
window.addEventListener('keydown', (e) => { if (e.code === 'Space' && call && call.mode === 'w' && !typing()) { e.preventDefault(); if (!e.repeat) setTalking(true); } });
window.addEventListener('keyup', (e) => { if (e.code === 'Space' && call && call.mode === 'w') { if (!typing()) e.preventDefault(); setTalking(false); } });
['blur', 'pointerup'].forEach((e) => window.addEventListener(e, () => setTalking(false)));
