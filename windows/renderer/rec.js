'use strict';
/* Спрятанное окно записи: экран и звук компьютера + свой голос → MP4 кусками раз в секунду. */
let R = null; const DEC = new Float32Array(256); for (let i = 0; i < 256; i++) DEC[i] = (i & 128 ? 1 : -1) * (256 ** ((i & 127) / 127) - 1) / 255;      // как в рации игры: arena/net.js
const TYPES = ['avc1.640033', 'avc1.64002A', 'avc1.640028', 'avc1.42E01E'].flatMap((v) => ['mp4a.40.2', 'opus'].map((a) => [a, `video/mp4;codecs=${v},${a}`])).sort((x, y) => (x[0] === y[0] ? 0 : x[0] === 'opus' ? 1 : -1)).map((x) => x[1]);
async function recStart(o) {
  const [W, H] = o.px, k = o.size ? Math.min(1, o.size / Math.min(W, H)) : 1, w = Math.round(W * k / 2) * 2, h = Math.round(H * k / 2) * 2, video = { width: { max: w }, height: { max: h }, frameRate: { ideal: 30, max: 30 } };
  const sound = { echoCancellation: false, noiseSuppression: false, autoGainControl: false }; let s = null, err = '';
  for (const audio of o.sound ? [sound, false] : [false]) try { s = await navigator.mediaDevices.getDisplayMedia({ video, audio }); break; } catch (e) { err = e.name + ' ' + e.message; }       // у компьютера может не быть звуковой карты
  if (!s) return { ok: false, err };
  const a = new AudioContext({ sampleRate: 48000 }), out = a.createMediaStreamDestination(), lim = a.createDynamicsCompressor(); lim.threshold.value = -4; lim.knee.value = 4; lim.ratio.value = 12; lim.attack.value = 0.002; lim.release.value = 0.12; lim.connect(out); await a.resume();
  const hum = a.createConstantSource(), z = a.createGain(); z.gain.value = 0; hum.connect(z); z.connect(lim); hum.start();              // тишина тоже пишется: звук не отстаёт от картинки
  const at = s.getAudioTracks()[0]; if (at) a.createMediaStreamSource(new MediaStream([at])).connect(lim);
  const v = s.getVideoTracks()[0], q = v.getSettings(), px = (q.width || w) * (q.height || h); v.contentHint = 'motion'; const mimeType = TYPES.find((t) => MediaRecorder.isTypeSupported(t)); if (!mimeType) return { ok: false, err: 'mp4' };
  const m = new MediaRecorder(new MediaStream([v, out.stream.getAudioTracks()[0]]), { mimeType, videoBitsPerSecond: Math.round(Math.min(16e6, Math.max(2.5e6, px * 30 * 0.13))), audioBitsPerSecond: 160000 });
  R = { id: o.id, a, s, m, lim, q: Promise.resolve(), next: 0, mic: null, want: false }; const r = R; m.ondataavailable = (e) => { if (e.data.size) r.q = r.q.then(() => e.data.arrayBuffer()).then((b) => REC.data(o.id, new Uint8Array(b))); };
  m.onerror = () => REC.end(o.id); v.onended = () => REC.end(o.id); m.start(1000); return { ok: true, sound: !!at, mimeType, w: q.width, h: q.height };
}
async function recStop() { const r = R; if (!r) return; R = null; if (r.m.state !== 'inactive') await new Promise((f) => { r.m.onstop = f; r.m.stop(); }); await r.q; r.s.getTracks().forEach((t) => t.stop()); if (r.mic) r.mic.getTracks().forEach((t) => t.stop()); r.a.close(); }
async function mic(on) {
  const r = R; if (!r || r.want === on) return; r.want = on; if (!on) { if (r.mic) { r.mic.getTracks().forEach((t) => t.stop()); r.mic = null; } return; }
  try { const s = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } }); if (R !== r || !r.want || r.mic) { s.getTracks().forEach((t) => t.stop()); return; } r.mic = s; r.a.createMediaStreamSource(s).connect(r.lim); } catch (e) { r.want = false; }        // микрофона нет — пишем без него
}
/** Кадр рации из игры: 8 кГц, один байт на отсчёт, первые два байта служебные. */
function voice(d) { const r = R; if (!r) return; const s = atob(d), n = s.length - 2; if (n < 8) return; const b = r.a.createBuffer(1, n, 8000), c = b.getChannelData(0); for (let i = 0; i < n; i++) c[i] = DEC[s.charCodeAt(i + 2)]; const x = r.a.createBufferSource(); x.buffer = b; x.connect(r.lim); const t = r.a.currentTime, g = Math.max(t + (r.next > t ? 0 : 0.08), r.next); if (g > t + 0.6) return; x.start(g); r.next = g + n / 8000; }
REC.onMic(mic); REC.onVoice(voice);
