'use strict';
/* Голос через телефон соседа. Своего интернета нет (или прямой звонок невозможен) — сосед с интернетом сам соединяется с собеседником НАПРЯМУЮ
   (WebRTC DataChannel) и передаёт по этому каналу наши пакеты. Сервер участвует только в знакомстве (сигналы tv). Пакеты зашифрованы для собеседника:
   сосед их прочитать не может. Соответствует Tun.kt.
   Собеседники: tv {x, o} — сигнал канала x, tv {q:1} — «открой канал» (открывает тот, у кого адрес меньше).
   Соседи: gv {i, k, o|d}: k = o — открой, s — сигнал, u — канал готов, d — пакет, x — конец. */
const crypto = require('crypto');
const GRACE = 15000;
class Tun {
  /** host: gate() — 'me' (свой интернет) | связь с соседом | null; near(связь, o); far(адрес, o); pipe(ключ, {open|obj|data|close}); recv(адрес, пакет); may(размер); change(). */
  constructor(me, host) { this.me = me; this.host = host; this.ends = new Map(); this.byX = new Map(); this.hops = new Map(); this.stray = []; }
  on(a) { const e = this.ends.get(a); return !!e && e.on; }
  list() { return [...this.ends].filter(([, e]) => e.on).map(([a]) => a); }
  /** Разговор с этим человеком идёт голосом через интернет: держать канал. Вызывается раз в секунду обеими сторонами. */
  need(a) {
    const t = Date.now(), e = this.ends.get(a); if (e) e.need = t; if (e && e.on) return;
    if (e && e.x && t - e.at < 11000) return; if (e && !e.x && t - e.at < 2000) return;
    if (this.me < a) this._start(a); else { this._drop(a); this.ends.set(a, { x: '', on: false, at: t, need: t, ag: null }); this.host.far(a, { t: 'tv', q: 1 }); }
  }
  send(a, b) { const e = this.ends.get(a); if (e && e.on) this._ag(e.x, e.ag, { k: 'd', d: b.toString('base64') }); }
  _start(a) {
    this._drop(a); const t = Date.now(), ag = this.host.gate(), x = ag ? crypto.randomBytes(8).toString('hex') : ''; this.ends.set(a, { x, on: false, at: t, need: t, ag }); if (!x) return;
    this.byX.set(x, a); this._ag(x, ag, { k: 'o' });
  }
  _drop(a) { const e = this.ends.get(a); if (!e) return; this.ends.delete(a); if (e.x) { this.byX.delete(e.x); this._ag(e.x, e.ag, { k: 'x' }); } if (e.on) this.host.change(); }
  /** Команда тому, кто держит сам канал: себе или соседу. */
  _ag(x, who, m) {
    if (who !== 'me') { if (who) this.host.near(who, { t: 'gv', i: x, ...m }); return; }
    this.host.pipe('v:' + x, m.k === 'o' ? { open: true } : m.k === 's' ? { obj: m.o } : m.k === 'd' ? { data: m.d } : { close: true });
  }
  /** Событие от канала: своего (from = 'me') или соседского. */
  _up(x, m, from) {
    const h = this.hops.get(x); if (h) { if (h.up !== from) return; h.at = Date.now(); if (m.k === 'd' && !this.host.may(m.d.length)) return; this.host.near(h.down, { t: 'gv', i: x, ...m }); if (m.k === 'x') this.hops.delete(x); return; }
    const a = this.byX.get(x), e = a && this.ends.get(a); if (!e || e.ag !== from) return;
    if (m.k === 's') this.host.far(a, { t: 'tv', x, o: m.o }); else if (m.k === 'u') { e.on = true; this.host.change(); }
    else if (m.k === 'd') this.host.recv(a, Buffer.from(m.d, 'base64')); else if (m.k === 'x') { const was = e.on; this.byX.delete(x); this.ends.set(a, { x: '', on: false, at: Date.now(), need: e.need, ag: null }); if (was) this.host.change(); }
  }
  /** Окно сообщает о канале, который держим мы сами. */
  local(x, a) { if (a.obj) this._up(x, { k: 's', o: a.obj }, 'me'); else if (typeof a.data === 'string') this._up(x, { k: 'd', d: a.data }, 'me'); else this._up(x, { k: a.on ? 'u' : 'x' }, 'me'); }
  /** gv от соседа. */
  nearMsg(id, m) {
    const x = String(m.i || ''), k = m.k; if (!/^[0-9a-f]{16}$/.test(x) || !['o', 's', 'u', 'd', 'x'].includes(k) || (k === 's' && (!m.o || typeof m.o !== 'object')) || (k === 'd' && (typeof m.d !== 'string' || m.d.length > 4000))) return;
    const c = { k, ...(k === 's' ? { o: m.o } : k === 'd' ? { d: m.d } : {}) }; let h = this.hops.get(x);
    if (!h && !this.byX.has(x) && (k === 'o' || (k === 's' && m.o.t === 'po'))) {                       // сосед просит соединить его с собеседником
      const up = this.host.gate(); if (!up || up === id || !this.host.may(0) || [...this.hops.values()].filter((v) => v.down === id).length >= 8) { this.host.near(id, { t: 'gv', i: x, k: 'x' }); return; }
      this.hops.set(x, h = { down: id, up, at: Date.now() });
    }
    if (h && h.down === id) { h.at = Date.now(); if (k === 'd' && !this.host.may(m.d.length)) return; this._ag(x, h.up, c); if (k === 'x') this.hops.delete(x); } else this._up(x, c, id);
  }
  /** tv от собеседника. */
  farMsg(a, m) {
    if (m.q) { const e = this.ends.get(a); if (this.me < a && !(e && (e.on || Date.now() - e.at < 6000))) this._start(a); return; }
    const x = String(m.x || ''), o = m.o; if (!/^[0-9a-f]{16}$/.test(x) || !o || typeof o !== 'object') return; let e = this.ends.get(a);
    if (o.t === 'po') {
      if (this.byX.has(x) || this.hops.has(x) || this.me < a) return; const ag = this.host.gate(), need = e ? e.need : Date.now(); this._drop(a); if (!ag) return; this.ends.set(a, { x, on: false, at: Date.now(), need, ag }); this.byX.set(x, a); this._ag(x, ag, { k: 's', o });
      for (const q of this.stray.splice(0)) if (q.x === x && q.a === a) this._ag(x, ag, { k: 's', o: q.o }); return;
    }
    if (e && e.x === x) this._ag(x, e.ag, { k: 's', o }); else if (o.t === 'pi') { this.stray.push({ a, x, o }); if (this.stray.length > 40) this.stray.shift(); }      // адрес обогнал предложение
  }
  /** Сосед отключился: каналы через него кончились, новые проложим через другого. */
  down(id) { for (const [x, h] of [...this.hops]) if (h.down === id) { this._ag(x, h.up, { k: 'x' }); this.hops.delete(x); } else if (h.up === id) { this.hops.delete(x); this.host.near(h.down, { t: 'gv', i: x, k: 'x' }); } for (const e of [...this.ends.values()]) if (e.ag === id) this._up(e.x, { k: 'x' }, id); }
  tick() { const t = Date.now(); for (const [a, e] of [...this.ends]) if (t - e.need > GRACE) this._drop(a); for (const [x, h] of [...this.hops]) if (t - h.at > 60000) { this._ag(x, h.up, { k: 'x' }); this.host.near(h.down, { t: 'gv', i: x, k: 'x' }); this.hops.delete(x); } }
  stop() { for (const a of [...this.ends.keys()]) this._drop(a); for (const [x, h] of this.hops) this._ag(x, h.up, { k: 'x' }); this.hops.clear(); }
}
module.exports = { Tun };
