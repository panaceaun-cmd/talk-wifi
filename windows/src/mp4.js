'use strict';
/**
 * Запись идёт кусками (fragmented MP4): если компьютер выключится, всё записанное до этого цело. Когда запись закончена, файл превращается в обычный MP4,
 * который понимают все плееры и мессенджеры: в конец дописывается полная таблица кадров, а служебные блоки кусков помечаются как свободное место. Сами кадры не копируются.
 */
const fs = require('fs');
const box = (t, ...a) => { const b = Buffer.concat(a); const h = Buffer.alloc(8); h.writeUInt32BE(b.length + 8, 0); h.write(t, 4, 'latin1'); return Buffer.concat([h, b]); };
const u32 = (...v) => { const b = Buffer.alloc(v.length * 4); v.forEach((x, i) => b.writeUInt32BE(x >>> 0, i * 4)); return b; };
/** Блоки внутри буфера: [тип, начало содержимого, конец]. */
function* kids(b, p = 0, end = b.length) { while (p + 8 <= end) { let n = b.readUInt32BE(p), h = 8; if (n === 1) { n = Number(b.readBigUInt64BE(p + 8)); h = 16; } else if (n === 0) n = end - p; if (n < h || p + n > end) return; yield [b.toString('latin1', p + 4, p + 8), p + h, p + n, p]; p += n; } }
const find = (b, t, p, e) => { for (const k of kids(b, p, e)) if (k[0] === t) return k; return null; };
const patch = (raw, t, f) => { for (const k of kids(raw, 8)) if (k[0] === t) { const c = Buffer.from(raw.subarray(k[3], k[2])); return Buffer.concat([raw.subarray(0, k[3]), f(c), raw.subarray(k[2])]); } return raw; };
const resize = (b) => { b.writeUInt32BE(b.length, 0); return b; };
const run = (l) => { const o = []; for (const v of l) if (o.length && o[o.length - 1][1] === v) o[o.length - 1][0]++; else o.push([1, v]); return o; };
/** Длительность в mvhd, tkhd, mdhd. */
const dur = (b, v, at0, at1) => { const c = Buffer.from(b); if (c[8] === 1) c.writeBigUInt64BE(BigInt(v), at1); else c.writeUInt32BE(Math.min(v, 0xffffffff), at0); return c; };

function finish(file) {
  const fd = fs.openSync(file, 'r+'); try {
    const size = fs.fstatSync(fd).size, rd = (p, n) => { const b = Buffer.alloc(n); fs.readSync(fd, b, 0, n, p); return b; }, tr = new Map(), old = []; let moov = null, moovAt = 0, p = 0;
    while (p + 8 <= size) {
      const h = rd(p, 16); let n = h.readUInt32BE(0); const t = h.toString('latin1', 4, 8); if (n === 1) n = Number(h.readBigUInt64BE(8)); if (n === 0) n = size - p; if (n < 8 || p + n > size) break;
      if (t === 'moov') { moov = rd(p, n); moovAt = p; for (const k of kids(moov, 8)) if (k[0] === 'trak') { const tk = find(moov, 'tkhd', k[1], k[2]), md = find(moov, 'mdia', k[1], k[2]), hd = find(moov, 'mdhd', md[1], md[2]), v1 = moov[tk[1]] === 1, m1 = moov[hd[1]] === 1; tr.set(moov.readUInt32BE(tk[1] + (v1 ? 20 : 12)), { raw: moov.subarray(k[3], k[2]), ts: moov.readUInt32BE(hd[1] + (m1 ? 20 : 12)), at: [], size: [], dt: [], ct: [], key: [], first: null, def: [0, 0, 0] }); } else if (k[0] === 'mvex') for (const x of kids(moov, k[1], k[2])) if (x[0] === 'trex') { const T = tr.get(moov.readUInt32BE(x[1] + 4)); if (T) T.def = [moov.readUInt32BE(x[1] + 12), moov.readUInt32BE(x[1] + 16), moov.readUInt32BE(x[1] + 20)]; } }
      if (t === 'moof' && moov) { const b = rd(p, n); old.push(p); let after = p; for (const f of kids(b, 8)) if (f[0] === 'traf') { let T = null, base = p, d = null, i = 0; for (const x of kids(b, f[1], f[2])) { const fl = b.readUInt32BE(x[1]) & 0xffffff; let q = x[1] + 4;
        if (x[0] === 'tfhd') { T = tr.get(b.readUInt32BE(q)); if (!T) break; q += 4; d = T.def.slice(); if (fl & 1) { base = Number(b.readBigUInt64BE(q)); q += 8; } else base = fl & 0x20000 ? p : after; if (fl & 2) q += 4; if (fl & 8) { d[0] = b.readUInt32BE(q); q += 4; } if (fl & 16) { d[1] = b.readUInt32BE(q); q += 4; } if (fl & 32) d[2] = b.readUInt32BE(q); }
        else if (x[0] === 'tfdt') { const v = b[x[1]] === 1 ? Number(b.readBigUInt64BE(q)) : b.readUInt32BE(q); if (T.first === null) T.first = v; else { const s = T.first + T.sum; if (v !== s && T.dt.length && T.dt[T.dt.length - 1] + v - s > 0) { T.dt[T.dt.length - 1] += v - s; T.sum += v - s; } } }     // пауза между кусками — кадр просто держится дольше
        else if (x[0] === 'trun') { const v1 = b[x[1]] === 1, c = b.readUInt32BE(q); q += 4; let o = base; if (fl & 1) { o = base + b.readInt32BE(q); q += 4; } let ff = null; if (fl & 4) { ff = b.readUInt32BE(q); q += 4; } for (let j = 0; j < c; j++) { let a = d[0], s = d[1], g = j === 0 && ff !== null ? ff : d[2], w = 0; if (fl & 0x100) { a = b.readUInt32BE(q); q += 4; } if (fl & 0x200) { s = b.readUInt32BE(q); q += 4; } if (fl & 0x400) { g = b.readUInt32BE(q); q += 4; } if (fl & 0x800) { w = v1 ? b.readInt32BE(q) : b.readUInt32BE(q); q += 4; } if (o + s > size) break; T.at.push(o); T.size.push(s); T.dt.push(a); T.ct.push(w); T.sum = (T.sum || 0) + a; if (!(g & 0x10000)) T.key.push(T.at.length); o += s; i++; } after = o; } } void i; } }
      p += n;
    }
    if (!moov || !old.length) return false; const mv1 = moov[find(moov, 'mvhd', 8, moov.length)[1]] === 1, mts = moov.readUInt32BE(find(moov, 'mvhd', 8, moov.length)[1] + (mv1 ? 20 : 12)), traks = []; let total = 0; const t0 = Math.min(...[...tr.values()].filter((T) => T.at.length).map((T) => T.first / T.ts));
    const end = (T) => (T.first + T.sum) / T.ts, last = Math.max(...[...tr.values()].filter((T) => T.at.length).map(end)); for (const T of tr.values()) if (T.at.length && last - end(T) > 0.02) { const add = Math.round((last - end(T)) * T.ts); T.dt[T.dt.length - 1] += add; T.sum += add; }      // экран не менялся — последний кадр держится до конца звука
    for (const T of tr.values()) { if (!T.at.length) continue; const n = T.at.length, sum = T.dt.reduce((a, b) => a + b, 0), lead = Math.max(0, Math.round((T.first / T.ts - t0) * mts)), md = Math.round(sum / T.ts * mts); total = Math.max(total, lead + md);
      const st = run(T.dt), chunks = []; for (let i = 0; i < n; i++) if (i && T.at[i] === T.at[i - 1] + T.size[i - 1] && chunks[chunks.length - 1][1] < 200) chunks[chunks.length - 1][1]++; else chunks.push([T.at[i], 1]);
      const sc = []; chunks.forEach((c, i) => { if (!sc.length || sc[sc.length - 1][1] !== c[1]) sc.push([i + 1, c[1], 1]); }); const big = T.at[n - 1] > 0xffffffff, co = Buffer.alloc(chunks.length * (big ? 8 : 4)); chunks.forEach((c, i) => (big ? co.writeBigUInt64BE(BigInt(c[0]), i * 8) : co.writeUInt32BE(c[0], i * 4)));
      const parts = (stsd) => [stsd, box('stts', u32(0, st.length, ...st.flat())), ...(T.ct.some((v) => v) ? [(() => { const r = run(T.ct), b = Buffer.alloc(8 + r.length * 8); b[0] = 1; b.writeUInt32BE(r.length, 4); r.forEach(([c, v], i) => { b.writeUInt32BE(c, 8 + i * 8); b.writeInt32BE(v, 12 + i * 8); }); return box('ctts', b); })()] : []), ...(T.key.length < n ? [box('stss', u32(0, T.key.length), big32(T.key))] : []), box('stsz', u32(0, 0, n), big32(T.size)), box('stsc', u32(0, sc.length, ...sc.flat())), box(big ? 'co64' : 'stco', u32(0, chunks.length), co)];
      let raw = Buffer.from(T.raw); raw = patch(raw, 'tkhd', (b) => dur(b, lead + md, 28, 36)); raw = patch(raw, 'mdia', (m) => { m = patch(m, 'mdhd', (b) => dur(b, sum, 24, 32)); return resize(patch(m, 'minf', (f) => resize(patch(f, 'stbl', (s) => { const k = find(s, 'stsd', 8, s.length); return box('stbl', ...parts(s.subarray(k[3], k[2]))); })))); });
      const e = [...kids(raw, 8)].find((k) => k[0] === 'edts'); if (e) raw = Buffer.concat([raw.subarray(0, e[3]), raw.subarray(e[2])]); if (lead) { const k = find(raw, 'tkhd', 8, raw.length); raw = Buffer.concat([raw.subarray(0, k[2]), box('edts', box('elst', u32(0, 2, lead, 0xffffffff, 0x10000, md, 0, 0x10000))), raw.subarray(k[2])]); } traks.push(resize(raw)); }
    const mh = find(moov, 'mvhd', 8, moov.length), out = box('moov', dur(moov.subarray(mh[3], mh[2]), total, 24, 32), ...traks);
    // порядок важен: сначала новая таблица на диске, и только потом прежние блоки становятся свободным местом
    fs.writeSync(fd, out, 0, out.length, p); fs.ftruncateSync(fd, p + out.length); fs.fsyncSync(fd); const free = Buffer.from('free', 'latin1'); fs.writeSync(fd, free, 0, 4, moovAt + 4); for (const o of old) fs.writeSync(fd, free, 0, 4, o + 4);
    return { ms: Math.round(total / mts * 1000), tracks: traks.length };
  } finally { fs.closeSync(fd); }
}
const big32 = (l) => { const b = Buffer.alloc(l.length * 4); l.forEach((v, i) => b.writeUInt32BE(v, i * 4)); return b; };
module.exports = { finish };
