'use strict';
const FRAME = 640;                                   // 40 мс при 16 кГц
class Cap extends AudioWorkletProcessor {
  constructor() { super(); this.buf = new Int16Array(FRAME); this.n = 0; }
  process(inputs) {
    const ch = inputs[0][0]; if (!ch) return true;
    for (let i = 0; i < ch.length; i++) {
      this.buf[this.n++] = Math.max(-32768, Math.min(32767, Math.round(ch[i] * 32767)));
      if (this.n === FRAME) { this.port.postMessage(this.buf.slice()); this.n = 0; }
    }
    return true;
  }
}
class Play extends AudioWorkletProcessor {
  constructor() {
    super(); this.src = new Map();
    this.port.onmessage = ({ data: d }) => {
      if (d.drop) { this.src.delete(d.from); return; }
      let s = this.src.get(d.from); if (!s) { s = { q: [], pos: 0, on: false, need: 2, calm: 0 }; this.src.set(d.from, s); }
      s.q.push(d.pcm); if (s.q.length > s.need + 4) { s.q.shift(); s.pos = 0; }          // старое выбрасываем, задержка не копится
      if (s.q.length >= s.need) s.on = true;                                          // запас против дрожания сети: иссяк посреди речи — берём больше (до 240 мс)
    };
  }
  process(_i, outputs) {
    const o = outputs[0][0];
    for (const s of this.src.values()) {
      if (!s.on) continue;
      for (let i = 0; i < o.length; i++) {
        if (!s.q.length) { s.on = false; s.need = Math.min(6, s.need + 1); s.calm = 0; break; }
        o[i] += s.q[0][s.pos++] / 32768; if (s.pos >= s.q[0].length) { s.q.shift(); s.pos = 0; if (++s.calm > 750 && s.need > 2) { s.need--; s.calm = 0; } }
      }
    }
    for (let i = 0; i < o.length; i++) o[i] = Math.max(-1, Math.min(1, o[i]));
    return true;
  }
}
registerProcessor('tw-cap', Cap); registerProcessor('tw-play', Play);
