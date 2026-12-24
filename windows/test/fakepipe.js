'use strict';
/* Имитация прямого канала для проверок без окна: вместо WebRTC — обычное соединение внутри машины (как android/jvmtest/stubs/Webrtc.kt). Повторяет порядок renderer/pipe.js.
   x.c — Controller; x.direct = false — «сети не пускают напрямую». Возвращает обработчик сигналов { pipe }. */
const net = require('net');
module.exports = (x) => {
  const P = new Map(); x.pipesUsed = 0; x.pipeBytes = 0;
  const cmd = (a, o) => setImmediate(() => x.c.cmd('pipe', { addr: a, ...o }));
  const end = (a, tell) => { const p = P.get(a); if (!p) return; P.delete(a); clearTimeout(p.t); if (p.s) p.s.destroy(); if (p.srv) p.srv.close(); if (tell) cmd(a, { on: false }); };
  const mk = (a, id) => { end(a); const p = { id, t: setTimeout(() => { if (P.get(a) === p) end(a, true); }, 3000) }; P.set(a, p); return p; };
  const use = (a, p, s) => { p.s = s; clearTimeout(p.t); x.pipesUsed++; s.setNoDelay(true); cmd(a, { on: true }); let b = Buffer.alloc(0); s.on('error', () => {}); s.on('close', () => { if (P.get(a) === p) end(a, true); });
    s.on('data', (d) => { b = b.length ? Buffer.concat([b, d]) : d; let i, o = 0; while ((i = b.indexOf(10, o)) >= 0) { x.pipeBytes += i - o; cmd(a, { data: b.toString('utf8', o, i) }); o = i + 1; } b = b.subarray(o); }); };
  x.pipeCut = () => { for (const a of [...P.keys()]) end(a, true); };
  return (m) => {
    const a = m.pipe, p = P.get(a), sig = (id, o) => cmd(a, { obj: { ...o, x: id } });
    if (m.data !== undefined) { if (p && p.s) p.s.write(m.data + '\n'); return; } if (m.close) { end(a); return; }
    if (m.open) { const n = mk(a, 1 + Math.floor(Math.random() * 2e9)); n.srv = net.createServer((s) => use(a, n, s)).listen(0, '127.0.0.1', () => sig(n.id, { t: 'po', s: 'FAKE ' + n.srv.address().port })); return; }
    const o = m.obj || {}; if (o.t === 'po') { const n = mk(a, o.x); if (x.direct !== false) { const s = net.connect(Number(o.s.slice(5)), '127.0.0.1', () => use(a, n, s)); s.on('error', () => {}); } sig(n.id, { t: 'pa', s: 'FAKE 0' }); }
  };
};
