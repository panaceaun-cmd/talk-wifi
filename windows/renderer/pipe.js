'use strict';
/* Прямой канал для файлов через интернет: WebRTC DataChannel между двумя компьютерами/телефонами. Знакомство идёт по зашифрованной связи,
   (ключ «v:…» — канал голоса для соседа без интернета, см. src/tun.js), поэтому подменить собеседника нельзя; сами файлы через посторонние узлы не проходят. Соответствует Pipe.kt. */
const pipes = new Map();
function pipeEnd(a, tell) { const p = pipes.get(a); if (!p) return; pipes.delete(a); clearTimeout(p.timer); try { p.pc.close(); } catch (e) { /* уже закрыт */ } if (tell) cmd('pipe', { addr: a, on: false }); }
const strayPi = [];                                                             // адреса, обогнавшие предложение (сообщения идут по двум узлам)
function pipeNew(a, x) {
  pipeEnd(a); const pc = new RTCPeerConnection(iceCfg()), p = { pc, dc: null, pending: [], x }; pipes.set(a, p);
  const sig = (obj) => cmd('pipe', { addr: a, obj: { ...obj, x } }), mine = () => pipes.get(a) === p;
  pc.onicecandidate = (e) => { if (!e.candidate) return; const s = (y) => { if (mine()) sig({ t: 'pi', m: e.candidate.sdpMid, i: e.candidate.sdpMLineIndex, s: y }); }; s(e.candidate.candidate); door(e.candidate.candidate, s); };
  pc.oniceconnectionstatechange = () => { const st = pc.iceConnectionState; if (!mine()) return; if (st === 'failed' || st === 'closed') pipeEnd(a, true); else if (st === 'disconnected') setTimeout(() => { if (mine() && pc.iceConnectionState === 'disconnected') pipeEnd(a, true); }, 2500); };
  p.use = (dc) => { p.dc = dc; dc.onopen = () => { clearTimeout(p.timer); if (mine()) cmd('pipe', { addr: a, on: true }); }; dc.onclose = () => { if (mine()) pipeEnd(a, true); }; dc.onmessage = (e) => { if (typeof e.data === 'string') cmd('pipe', { addr: a, data: e.data }); }; };
  pc.ondatachannel = (e) => p.use(e.channel); p.sig = sig; p.timer = setTimeout(() => { if (mine()) pipeEnd(a, true); }, 9000); return p;
}
async function onPipe(m) {
  const a = m.pipe; let p = pipes.get(a);
  try {
    if (m.data !== undefined) { if (p && p.dc && p.dc.readyState === 'open') p.dc.send(m.data); return; }
    if (m.close) { pipeEnd(a); return; }
    if (m.open) { p = pipeNew(a, 1 + Math.floor(Math.random() * 2e9)); p.use(p.pc.createDataChannel('f', a.startsWith('v:') ? { ordered: true, maxRetransmits: 1 } : {})); const o = await p.pc.createOffer(); await p.pc.setLocalDescription(o); p.sig({ t: 'po', s: o.sdp }); return; }
    const o = m.obj || {}; const flush = async () => { for (const c of p.pending.splice(0)) await p.pc.addIceCandidate(c).catch(() => {}); };
    if (o.t === 'po') { p = pipeNew(a, o.x); for (const q of strayPi) if (q.a === a && q.o.x === o.x) p.pending.push({ candidate: String(q.o.s), sdpMid: q.o.m, sdpMLineIndex: q.o.i }); await p.pc.setRemoteDescription({ type: 'offer', sdp: String(o.s) }); await flush(); const x = await p.pc.createAnswer(); await p.pc.setLocalDescription(x); p.sig({ t: 'pa', s: x.sdp }); }
    else if (!p || p.x !== o.x) { if (o.t === 'pi') { strayPi.push({ a, o }); if (strayPi.length > 40) strayPi.shift(); } } else if (o.t === 'pa') { await p.pc.setRemoteDescription({ type: 'answer', sdp: String(o.s) }); await flush(); }
    else if (o.t === 'pi') { const c = { candidate: String(o.s), sdpMid: o.m, sdpMLineIndex: o.i }; if (p.pc.remoteDescription) await p.pc.addIceCandidate(c).catch(() => {}); else p.pending.push(c); }
  } catch (e) { pipeEnd(a, true); }
}
window.addEventListener('online', () => cmd('netChanged'));
