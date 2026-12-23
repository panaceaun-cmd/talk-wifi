'use strict';
/* Голос «через сеть»: кадры IMA ADPCM по 40 мс, 16 кГц, моно — тот же формат, что Voice.kt в Android. */
const ADPCM_STEPS = [7, 8, 9, 10, 11, 12, 13, 14, 16, 17, 19, 21, 23, 25, 28, 31, 34, 37, 41, 45, 50, 55, 60, 66, 73, 80, 88, 97, 107, 118, 130, 143, 157, 173, 190, 209, 230, 253, 279, 307, 337, 371, 408, 449, 494, 544, 598, 658, 724, 796, 876, 963, 1060, 1166, 1282, 1411, 1552, 1707, 1878, 2066, 2272, 2499, 2749, 3024, 3327, 3660, 4026, 4428, 4871, 5358, 5894, 6484, 7132, 7845, 8630, 9493, 10442, 11487, 12635, 13899, 15289, 16818, 18500, 20350, 22385, 24623, 27086, 29794, 32767];
const ADPCM_ADJ = [-1, -1, -1, -1, 2, 4, 6, 8];
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
class Adpcm {
  constructor() { this.pred = 0; this.idx = 0; }
  encode(pcm) {
    const out = new Uint8Array(4 + (pcm.length >> 1));
    out[0] = this.pred & 255; out[1] = (this.pred >> 8) & 255; out[2] = this.idx;
    for (let i = 0; i < pcm.length; i++) {
      let diff = pcm[i] - this.pred, code = 0; if (diff < 0) { code = 8; diff = -diff; }
      let step = ADPCM_STEPS[this.idx], vp = step >> 3;
      if (diff >= step) { code |= 4; diff -= step; vp += step; } step >>= 1;
      if (diff >= step) { code |= 2; diff -= step; vp += step; } step >>= 1;
      if (diff >= step) { code |= 1; vp += step; }
      this.pred = clamp(this.pred + (code & 8 ? -vp : vp), -32768, 32767); this.idx = clamp(this.idx + ADPCM_ADJ[code & 7], 0, 88);
      out[4 + (i >> 1)] |= i % 2 ? code << 4 : code;
    }
    return out;
  }
  static decode(b) {
    if (b.length < 5) return new Int16Array(0);
    let p = ((b[1] << 8) | b[0]) << 16 >> 16, ix = clamp(b[2], 0, 88); const out = new Int16Array((b.length - 4) * 2);
    for (let i = 0; i < out.length; i++) {
      const by = b[4 + (i >> 1)], code = i % 2 ? by >> 4 : by & 15, step = ADPCM_STEPS[ix]; let vp = step >> 3;
      if (code & 4) vp += step; if (code & 2) vp += step >> 1; if (code & 1) vp += step >> 2;
      p = clamp(p + (code & 8 ? -vp : vp), -32768, 32767); ix = clamp(ix + ADPCM_ADJ[code & 7], 0, 88); out[i] = p;
    }
    return out;
  }
}
/** Микрофон → кадры → onFrame; кадры собеседников → смесь → динамик. */
class NetVoice {
  constructor(stream, onFrame) { this.stream = stream; this.onFrame = onFrame; this.enc = new Adpcm(); this.muted = false; this.closed = false; this.vol = 1; }
  volume(v) { this.vol = v; if (this.gain) this.gain.gain.value = v; }
  async start() {
    const c = this.ctx = new AudioContext({ sampleRate: 16000 });
    await c.audioWorklet.addModule('worklet.js'); if (this.closed) return;
    this.cap = new AudioWorkletNode(c, 'tw-cap'); this.out = new AudioWorkletNode(c, 'tw-play', { outputChannelCount: [1] });
    this.cap.port.onmessage = (e) => { if (!this.muted) this.onFrame(this.enc.encode(e.data)); };
    c.createMediaStreamSource(this.stream).connect(this.cap); this.cap.connect(c.destination); this.gain = c.createGain(); this.gain.gain.value = this.vol; this.out.connect(this.gain).connect(c.destination);
  }
  play(from, data) { const b = new Uint8Array(data); if (this.out && b.length >= 6 && b.length <= 2000) this.out.port.postMessage({ from, pcm: Adpcm.decode(b) }); }
  drop(from) { if (this.out) this.out.port.postMessage({ from, drop: true }); }
  stop() { this.closed = true; if (this.ctx) this.ctx.close().catch(() => {}); }
}
/** Гудки: входящий звонок и ожидание ответа. */
const Ringer = {
  ctx: null, timer: null, kind: '',
  play(kind) {
    if (this.kind === kind) return; this.stop(); if (!kind) return; this.kind = kind;
    try { this.ctx = new AudioContext(); } catch (e) { return; }
    const beep = () => {
      const c = this.ctx; if (!c) return;
      (kind === 'in' ? [[0, 660], [0.22, 880], [0.44, 660], [0.66, 880]] : [[0, 425]]).forEach(([at, f]) => {
        const o = c.createOscillator(), g = c.createGain(), t0 = c.currentTime + at, len = kind === 'in' ? 0.2 : 0.9;
        o.frequency.value = f; g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(kind === 'in' ? 0.25 : 0.08, t0 + 0.02); g.gain.setValueAtTime(kind === 'in' ? 0.25 : 0.08, t0 + len - 0.03); g.gain.linearRampToValueAtTime(0, t0 + len);
        o.connect(g).connect(c.destination); o.start(t0); o.stop(t0 + len);
      });
    };
    beep(); this.timer = setInterval(beep, kind === 'in' ? 2000 : 3500);
  },
  stop() { clearInterval(this.timer); if (this.ctx) this.ctx.close().catch(() => {}); this.ctx = null; this.kind = ''; },
};
if (typeof module !== 'undefined') module.exports = { Adpcm };
