'use strict';
/* Управление устройством собеседника. Предложить доступ может только хозяин и только к своему устройству: сообщения «дай доступ» в протоколе нет.
   Доступ привязан к ключу собеседника (адресу), а не к одному паролю: чужой с тем же паролем не войдёт. Мышь и клавиши идут только напрямую, не через сервер.
   Сообщение { t: 'rc', k }: o — предлагаю, p — пароль, a — доступ открыт, n — отказ, x — доступ закрыт, g — включи показ, s — управление идёт / остановлено, l — управляющий закончил, m — другой монитор, e — мышь и клавиши. Соответствует Remote.kt. */
const crypto = require('crypto');
const TTL = 600000, TRIES = 5, HOLD = 600000, HOURS = [1, 3, 12, 24, 72, 168];
const hash = (p, s) => crypto.scryptSync(String(p).normalize('NFC'), s, 32);
const num = (x) => (typeof x === 'number' && Number.isFinite(x) ? x : 0), fr = (x) => Math.max(0, Math.min(1, num(x))).toFixed(5);
const ACTS = new Set(['taskmgr', 'cmd', 'settings', 'devmgr', 'apps', 'pick', 'reset', 'reboot', 'explorer']);
/** Команды собеседника → строки помощнику. Всё непонятное отбрасываем. */
function toHelper(l, adm) {
  const r = []; for (const e of Array.isArray(l) ? l.slice(0, 300) : []) { if (!Array.isArray(e)) continue; const [k, a, b] = e;
    if (k === 'm') r.push(['m', fr(a), fr(b)]); else if ((k === 'd' || k === 'u') && [0, 1, 2].includes(a)) r.push([k, a]); else if (k === 'w') r.push(['w', Math.round(Math.max(-1200, Math.min(1200, num(a))))]);
    else if (k === 'k' && Number.isInteger(a) && a >= 8 && a <= 254) r.push(['k', a, b ? 1 : 0]); else if (k === 't' && typeof a === 'string') r.push(['t', Buffer.from(a.slice(0, 2000)).toString('base64')]); else if (k === 'f') r.push(['f']);
    else if (k === 'a' && ACTS.has(a) && (a !== 'reset' || adm)) r.push(['a', a]); }
  return r;
}
class Remote {
  constructor(ctl) {
    this.c = ctl; this.offer = null; this.in = null; this.ses = null; this.ctl = null; this.fail = []; this.busy = false; const d = ctl.d; d.grants = d.grants || {}; d.access = d.access || {};
    this.timer = setInterval(() => this.tick(), 3000); if (this.timer.unref) this.timer.unref();
  }
  get h() { return this.c.host.remote || null; }
  get d() { return this.c.d; }
  known(a) { const c = this.d.contacts[a]; return !!(c && !c.implicit); }
  grant(a) { const g = Object.prototype.hasOwnProperty.call(this.d.grants, a) ? this.d.grants[a] : null; return g && g.till > Date.now() && this.known(a) ? g : null; }
  /** Можно ли впустить без вопросов: срок не вышел и хозяин не отключал управление только что. */
  auto(a) { const g = this.grant(a); return !!(g && !(g.hold > Date.now())); }
  say(a, o) { return this.c._sendTo(a, { t: 'rc', ...o }); }
  direct(a) { const r = this.c.reach(a); return r === 0 || r === 99; }
  view() {
    const nm = (a) => this.c.title(a), o = this.offer, i = this.in;
    return { can: !!(this.h && this.h.can), kind: 'pc', busy: this.busy, out: o ? { addr: o.addr, name: nm(o.addr), left: TRIES - o.n, sent: !!o.sent } : null, in: i ? { addr: i.addr, name: nm(i.addr), h: i.h, d: i.d, wait: !!i.wait, err: i.err || '', left: i.left } : null,
      grants: Object.entries(this.d.grants).filter(([a]) => this.grant(a)).map(([a, g]) => ({ addr: a, name: nm(a), till: g.till, adm: !!g.adm })), access: Object.fromEntries(Object.entries(this.d.access).filter(([, x]) => x.till > Date.now())),
      ses: this.ses ? { ...this.ses, name: nm(this.ses.addr) } : null, ctl: this.ctl };
  }
  save() { this.c.store.save(); this.c.push(); }

  // ---- хозяин устройства ----
  /** Предложить доступ к СВОЕМУ устройству. Пока устройством управляют, новый доступ не открыть: собеседник не должен продлевать его себе сам. */
  async propose(addr, pass, hours, adm) {
    pass = String(pass || '').trim(); if (!this.h || !this.h.can || this.ses || this.busy || !this.known(addr) || !this.direct(addr) || pass.length < 4 || pass.length > 64 || !HOURS.includes(hours)) return { err: this.ses ? 'ses' : 'bad' };
    let secret = ''; if (adm) { this.busy = true; this.c.push(); try { secret = await this.h.install(Date.now() + hours * 3600000 + TTL); } catch (e) { secret = ''; } this.busy = false; if (!secret) { this.c.push(); return { err: 'adm' }; } this.d.rcAdm = { s: secret, till: Date.now() + hours * 3600000 + TTL }; }
    const salt = crypto.randomBytes(16); this.offer = { id: crypto.randomBytes(8).toString('hex'), addr, salt, h: hash(pass, salt), pass, hours, adm: !!adm, n: 0, until: Date.now() + TTL };
    if (!this.say(addr, { k: 'o', id: this.offer.id, h: hours, d: 'pc' })) { this.cancel(); return { err: 'off' }; } this.save(); return { ok: true };
  }
  /** Пароль прямо в чат: у собеседника он подставится сам. */
  sendPass() { const o = this.offer; if (!o) return false; o.sent = true; const ok = this.c._text(o.addr, this.c.ru('🔑 Пароль для доступа к моему устройству: ', '🔑 Password for access to my device: ') + o.pass, { rk: { id: o.id, p: o.pass } }); this.c.push(); return ok; }
  /** Хозяин сам написал пароль в чат — помечаем сообщение, чтобы он подставился. */
  mark(addr, text) { const o = this.offer; return o && o.addr === addr && o.until > Date.now() && text.includes(o.pass) ? { id: o.id, p: o.pass } : null; }
  cancel() { const o = this.offer; if (!o) return false; this.offer = null; this.say(o.addr, { k: 'n', id: o.id, e: 'end' }); this.dropAdm(); this.save(); return true; }
  revoke(addr) { if (!Object.prototype.hasOwnProperty.call(this.d.grants, addr)) return false; delete this.d.grants[addr]; if (this.ses && this.ses.addr === addr) this.stop(false); this.say(addr, { k: 'x' }); this.dropAdm(); this.save(); return true; }
  dropAdm() { const a = this.d.rcAdm; if (!a || (this.offer && this.offer.adm) || Object.keys(this.d.grants).some((x) => { const g = this.grant(x); return g && g.adm; })) return; delete this.d.rcAdm; if (this.h && this.h.remove) this.h.remove(a.s); }
  /** Показ экрана этому собеседнику начался (или закончился) — включаем управление, если доступ открыт. */
  async session(addr, on) {
    if (!on) { if (this.ses) this.stop(false); return false; } const g = this.grant(addr); if (!g || !this.h) return false;
    const n = this.ses = { addr, till: g.till, adm: false, on: false }, sec = g.adm && this.d.rcAdm && this.d.rcAdm.till > Date.now() ? this.d.rcAdm.s : ''; const r = await this.h.start(sec); if (this.ses !== n) return false;
    if (!r || !r.ok) { this.ses = null; this.say(addr, { k: 's', on: 0, e: 'ctl' }); this.c.push(); return false; }
    n.on = true; n.adm = !!r.adm; this.c._way(addr); this.say(addr, { k: 's', on: 1, d: 'pc', adm: r.adm ? 1 : 0, n: r.screens || 1, till: g.till }); this.c.push(); return true;
  }
  /** hold — хозяин отключил сам: ближайшие 10 минут без его согласия не впускаем. */
  stop(hold) { const s = this.ses; if (!s) return false; this.ses = null; if (this.h) this.h.stop(); const g = this.grant(s.addr); if (g && hold) { g.hold = Date.now() + HOLD; this.c.store.save(); } this.say(s.addr, { k: 's', on: 0, ...(hold ? { e: 'own' } : {}) }); this.c.host.signal({ rc: 'off', addr: s.addr }); this.c.push(); return true; }

  // ---- тот, кому открыли доступ ----
  enter(pass) { const i = this.in; if (!i || i.wait) return false; pass = String(pass || '').trim().slice(0, 64); if (!pass) return false; i.wait = Date.now(); i.err = ''; if (!this.say(i.addr, { k: 'p', id: i.id, p: pass })) { i.wait = 0; i.err = 'off'; } this.c.push(); return true; }
  decline() { const i = this.in; if (!i) return false; this.in = null; this.say(i.addr, { k: 'x', id: i.id }); this.c.push(); return true; }
  /** Включить управление в уже открытом доступе (во время разговора). */
  go(addr) { const x = this.d.access[addr]; return !!(x && x.till > Date.now() && this.say(addr, { k: 'g' })); }
  leave() { const s = this.ctl; if (!s) return false; this.ctl = null; this.say(s.addr, { k: 'l' }); this.c.push(); return true; }
  forget(addr) { if (!Object.prototype.hasOwnProperty.call(this.d.access, addr)) return false; delete this.d.access[addr]; this.say(addr, { k: 'x' }); if (this.ctl && this.ctl.addr === addr) this.ctl = null; this.save(); return true; }
  input(l) { const s = this.ctl; if (!s || !Array.isArray(l) || !l.length) return false; const w = this.c._way(s.addr); if (w !== 'lan' && w !== 'pipe') return false; return !!this.c._fsend(s.addr, { t: 'rc', k: 'e', e: l.slice(0, 300) }); }
  mon() { return !!(this.ctl && this.say(this.ctl.addr, { k: 'm' })); }

  onChat(addr, rk) { if (rk && this.in && this.in.addr === addr && this.in.id === String(rk.id) && typeof rk.p === 'string') this.enter(rk.p); }
  on(addr, o) {
    if (!this.known(addr)) return; const t = Date.now(), k = o.k;
    if (k === 'e') { const s = this.ses; if (!s || !s.on || s.addr !== addr) return; if (!this.grant(addr)) { this.stop(false); return; } for (const x of toHelper(o.e, s.adm)) this.h.send(x); return; }
    if (k === 'o') { if (this.in && this.in.addr !== addr) return; this.in = { addr, id: String(o.id || '').slice(0, 32), h: HOURS.includes(o.h) ? o.h : 24, d: o.d === 'ph' ? 'ph' : 'pc', t, left: TRIES }; this.c.host.notify(this.c.title(addr), this.c.ru('Предлагает доступ к своему устройству', 'Offers access to their device')); }
    else if (k === 'p') {
      const f = this.offer; if (!f || f.addr !== addr || f.id !== o.id || f.until < t) { this.say(addr, { k: 'n', id: o.id, e: 'end' }); return; }
      if (!crypto.timingSafeEqual(hash(String(o.p || '').slice(0, 64), f.salt), f.h)) { f.n++; if (f.n >= TRIES) { this.say(addr, { k: 'n', id: f.id, e: 'end' }); this.offer = null; this.dropAdm(); this.c.host.notify(this.c.title(addr), this.c.ru('5 неверных паролей: предложение отменено', '5 wrong passwords: the offer is cancelled')); } else this.say(addr, { k: 'n', id: f.id, e: 'bad', left: TRIES - f.n }); this.c.push(); return; }
      this.offer = null; const g = this.d.grants[addr] = { till: t + f.hours * 3600000, adm: f.adm, at: t }; this.say(addr, { k: 'a', id: f.id, till: g.till, d: 'pc', adm: f.adm ? 1 : 0 }); this.save(); this.c.host.signal({ rc: 'go', addr });
    }
    else if (k === 'a') { const i = this.in; if (!i || i.addr !== addr || i.id !== o.id || !i.wait) return; this.in = null; this.d.access[addr] = { till: Math.min(num(o.till), t + 169 * 3600000), d: i.d, adm: !!o.adm }; this.save(); }
    else if (k === 'n') { const i = this.in; if (!i || i.addr !== addr || i.id !== o.id) return; if (o.e === 'bad') { i.wait = 0; i.err = 'bad'; i.left = num(o.left); } else { this.in = null; this.c.host.signal({ rc: 'end', addr }); } }
    else if (k === 'x') { if (this.offer && this.offer.addr === addr && o.id === this.offer.id) { this.offer = null; this.dropAdm(); this.c.host.signal({ rc: 'no', addr }); } else if (!o.id) { delete this.d.access[addr]; if (this.ctl && this.ctl.addr === addr) this.ctl = null; if (this.grant(addr)) { delete this.d.grants[addr]; if (this.ses && this.ses.addr === addr) this.stop(false); this.dropAdm(); } this.save(); } }
    else if (k === 'g') { if (this.auto(addr)) { if (!this.ses) this.c.host.signal({ rc: 'go', addr }); } else this.say(addr, this.grant(addr) ? { k: 's', on: 0, e: 'own' } : { k: 'x' }); }
    else if (k === 's') {
      const x = this.d.access[addr]; if (o.on) { if (!x || x.till <= t) return; this.ctl = { addr, d: o.d === 'ph' ? 'ph' : 'pc', adm: !!o.adm, n: Math.max(1, Math.min(9, num(o.n) || 1)), till: x.till }; this.c._way(addr); } else { if (this.ctl && this.ctl.addr === addr) this.ctl = null; if (o.e) this.c.host.signal({ rc: 'why', addr, e: String(o.e).slice(0, 8) }); }
    }
    else if (k === 'l') { if (this.ses && this.ses.addr === addr) this.stop(false); }
    else if (k === 'm') { if (this.ses && this.ses.on && this.ses.addr === addr) this.c.host.signal({ rc: 'mon', addr }); }
    this.c.push();
  }
  tick() {
    const t = Date.now(); let ch = false; if (this.offer && this.offer.until < t) this.cancel(); if (this.in && t - this.in.t > TTL) { this.in = null; ch = true; } if (this.in && this.in.wait && t - this.in.wait > 15000) { this.in.wait = 0; this.in.err = 'off'; ch = true; }
    for (const [a, g] of Object.entries(this.d.grants)) if (!(g.till > t) || !this.known(a)) { delete this.d.grants[a]; if (this.ses && this.ses.addr === a) this.stop(false); this.say(a, { k: 'x' }); ch = true; }
    for (const [a, x] of Object.entries(this.d.access)) if (!(x.till > t)) { delete this.d.access[a]; if (this.ctl && this.ctl.addr === a) this.ctl = null; ch = true; }
    if (ch) { this.dropAdm(); this.save(); }
    const s = this.ses || this.ctl; if (s && s.addr) this.c._way(s.addr);                                 // держим прямой канал открытым
  }
  /** Удаление данных и выход: управлять больше некому. */
  close(wipe) { clearInterval(this.timer); if (this.ses) this.stop(false); if (wipe) { const a = this.d.rcAdm; if (a && this.h && this.h.remove) this.h.remove(a.s); } }
}
module.exports = { Remote, toHelper, HOURS };
