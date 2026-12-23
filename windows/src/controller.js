'use strict';
// Состояние и команды приложения: контакты, переписка, группы, файлы, сообщения «на потом», журнал звонков, ретрансляция.
// Отделено от окна Electron, чтобы это можно было проверять тестами. Соответствует Core.kt в Android.
const crypto = require('crypto');
const { EventEmitter } = require('events');
const { Store } = require('./store');
const { Ident, Trust } = require('./ident');
const { Net } = require('./net');
const { Mesh } = require('./mesh');
const { Files } = require('./files');
const sealed = require('./sealed');

const SIGNAL = new Set(['ring', 'yes', 'no', 'bye', 'offer', 'answer', 'ice', 'gj', 'gl', 'cam', 'up']);
const IMPLICIT_OK = new Set(['gm', 'gj', 'gl', 'ring', 'ack', 'yes', 'no', 'bye', 'offer', 'answer', 'ice', 'cam', 'up']);
const FILE = new Set(['fy', 'fn', 'fa', 'fc', 'fe']);
const WEEK = 7 * 24 * 3600 * 1000;
const clean = (s, n) => String(s || '').replace(/[\u0000-\u001f\u007f|]/g, '').trim().slice(0, n);
const cleanNick = (s) => clean(s, 20);
const cleanName = (s) => clean(s, 30);
const gkey = (gid) => 'g:' + gid;

class Controller extends EventEmitter {
  /** host: { push, signal, notify, copy, pickFile?, openFolder?, setAutostart? }; netOpts — для тестов. */
  constructor({ dir, safeStorage, host, netOpts, updater, version, downloads }) {
    super();
    this.host = host; this.netOpts = netOpts || {}; this.downloads = downloads || dir;
    this.updater = updater || null; this.version = version || '';
    if (this.updater) this.updater.on('change', () => this.push());
    this.store = new Store(dir, safeStorage);
    const d = this.store.data;
    d.lang = d.lang || 'ru'; d.nick = d.nick || ''; d.contacts = d.contacts || {}; d.chats = d.chats || {};
    d.groups = d.groups || {}; d.photos = d.photos || {}; d.calls = d.calls || []; d.outbox = d.outbox || [];
    d.acked = d.acked || []; d.seen = d.seen || []; d.wipes = d.wipes || []; if (d.relay === undefined) d.relay = true; if (d.autostart === undefined) d.autostart = true; if (d.noSleep === undefined) d.noSleep = true;
    for (const g of Object.values(d.groups)) if (g.tmp) delete d.groups[g.id];          // временные группы звонков прошлого запуска
    this.ident = new Ident(this.store); this.trust = new Trust(this.store); this.me = Ident.addr(this.ident.pub());
    this.net = null; this.mesh = null; this.files = null;
    this.verifyQ = []; this.offers = []; this.alertNick = null; this.unread = {}; this.photoVer = 0; this.timer = null;
  }
  get d() { return this.store.data; }
  ru(a, b) { return this.d.lang === 'ru' ? a : b; }

  // ---- адреса ----
  directId(addr) { if (!this.net) return null; for (const [id, a] of this.net.linkAddr) if (a === addr && this.net.connected.has(id)) return id; return null; }
  addrOf(id) { return id.startsWith('m:') ? id.slice(2) : (this.net && this.net.linkAddr.get(id)) || null; }
  targetFor(addr) { return this.directId(addr) || (this.net && this.net.connected.has('m:' + addr) ? 'm:' + addr : null); }
  /** -1 не в сети, 0 рядом, N — через N переходов. */
  reach(addr) { if (this.directId(addr)) return 0; return this.net && this.net.connected.has('m:' + addr) ? this.mesh.hops(addr) || 1 : -1; }
  others(g) { return g.members.map((m) => m.a).filter((a) => a !== this.me); }
  isMember(g, addr) { return !!g && g.members.some((m) => m.a === addr); }
  title(addr, g) {
    const c = this.d.contacts[addr]; if (c) return c.name;
    const m = g && g.members.find((x) => x.a === addr); if (m) return m.n;
    const id = this.directId(addr); return (id && this.net.names.get(id)) || '?';
  }
  /** Название: у временной группы звонка — имена остальных участников. */
  gtitle(g) { return g.tmp ? this.others(g).map((a) => this.title(a, g)).join(', ').slice(0, 60) : g.name; }
  myId() { return 'tw1:' + Buffer.from(JSON.stringify({ k: this.ident.pub().toString('base64'), e: this.ident.encPubB64(), n: this.d.nick })).toString('base64url'); }
  _qr() {
    if (this.qrFor !== this.d.nick) {
      try { const q = require('qrcode-generator')(0, 'L'); q.addData(this.myId()); q.make(); this.qr = q.createDataURL(4, 12); } catch (e) { this.qr = ''; }
      this.qrFor = this.d.nick;
    }
    return this.qr;
  }

  _status(mid) { return this.d.acked.includes(mid) ? 'ok' : this.d.outbox.some((o) => o.m === mid) ? 'wait' : 'fail'; }
  snapshot() {
    const n = this.net;
    const peers = n ? [...n.names.entries()].map(([id, name]) => {
      const addr = n.linkAddr.get(id) || null, c = addr && this.d.contacts[addr];
      return { id, name, connected: n.connected.has(id), addr, isContact: !!(c && !c.implicit), reach: 0 };
    }) : [];
    if (n) for (const a of n.viaAddrs) { const c = this.d.contacts[a], r = this.reach(a); if (c && r > 0) peers.push({ id: 'm:' + a, name: c.name, connected: true, addr: a, isContact: true, reach: r }); }
    const contacts = Object.values(this.d.contacts).filter((c) => !c.implicit).map((c) => {
      const reach = this.reach(c.addr);
      return { addr: c.addr, name: c.name, id: this.targetFor(c.addr), online: reach >= 0, reach, later: !!c.ek, photo: !!this.d.photos[c.addr] };
    });
    const groups = Object.values(this.d.groups).map((g) => ({ id: g.id, name: this.gtitle(g), tmp: !!g.tmp, members: g.members.map((m) => ({ addr: m.a, name: m.a === this.me ? this.d.nick : this.title(m.a, g), me: m.a === this.me, reach: m.a === this.me ? 0 : this.reach(m.a) })) }));
    const chats = {}; for (const [k, v] of Object.entries(this.d.chats)) chats[k] = v.slice(-300).map((m) => (m.mid && m.m ? { ...m, s: this._status(m.mid) } : m));
    return {
      lang: this.d.lang, nick: this.d.nick, started: !!n, encrypted: this.store.encrypted,
      fp: Ident.short(Ident.fpFull(this.ident.pub())), myId: this.d.nick ? this.myId() : '', qr: this.d.nick ? this._qr() : '',
      peers, contacts, groups, chats, calls: this.d.calls.slice(0, 200), unread: { ...this.unread }, photoVer: this.photoVer,
      verify: this.verifyQ[0] || null, alert: this.alertNick, offer: this.offers[0] || null,
      progress: this.files ? [...this.files.progress.values()].map((x) => ({ ...x })) : [],
      relay: this.d.relay, relayKb: this.mesh ? Math.floor(this.mesh.relayedBytes / 1024) : 0, autostart: !!this.d.autostart, noSleep: !!this.d.noSleep,
      version: this.version, update: this.updater ? { ...this.updater.state } : null,
      trusted: Object.entries(this.trust.all()).map(([nick, fp]) => ({ nick, fp: Ident.short(fp) })),
    };
  }
  push() { if (this.timer) return; this.timer = setTimeout(() => { this.timer = null; this.host.push(this.snapshot()); }, 60); }

  // ---- запуск ----
  start(nick) {
    nick = cleanNick(nick); if (!nick || this.net) return;
    this.d.nick = nick; this.d.auto = true; this.store.save(); if (this.host.setAutostart) this.host.setAutostart(this.d.autostart);
    const n = this.net = new Net(this.ident, this.trust, nick, this.netOpts);
    const m = this.mesh = new Mesh(n, this.ident, () => this.d.contacts, this.netOpts);
    m.relay = this.d.relay; n.relay = this.d.relay;
    m.onJson = (addr, j) => this._safe(() => this._onMsg('m:' + addr, j));
    m.onAudio = (addr, b) => this.host.signal({ voice: true, addr, data: b });
    m.onChange = () => this.push();
    m.onTick = () => { this._retryWipes(); this._pumpOutbox(); };
    this.files = new Files(n, { dir: this.downloads, note: (id, x, mine) => { const a = this.addrOf(id) || this.lastAddr.get(id); if (a) { this._add(a, mine, x); if (!mine) this._notify(a, x); this.push(); } }, change: () => this.push() });
    this.lastAddr = new Map();                                        // чтобы записать «файл не дошёл» после обрыва
    n.routeJson = (addr, j) => m.sendJson(addr, j);
    n.on('change', () => this.push());
    n.on('verify', (v) => { this.verifyQ = this.verifyQ.filter((x) => x.id !== v.id); this.verifyQ.push(v); this.host.notify('Talk Wi-Fi', '🔒 ' + v.name); this.push(); });
    n.on('unverify', (id) => { this.verifyQ = this.verifyQ.filter((x) => x.id !== id); this.push(); });
    n.on('intro', (pub, ek, nm) => { const a = Ident.addr(pub), old = this.d.contacts[a]; this.addContact(pub.toString('base64'), old && !old.implicit ? old.name : nm, ek); m.pump(a); this.push(); });
    n.on('alert', (nk) => { this.alertNick = nk; this.push(); });
    n.on('authed', (id, pub) => {
      const a = Ident.addr(pub), c = this.d.contacts[a], e = n.encPubs.get(id); this.lastAddr.set(id, a);
      if (c && e && c.ek !== e) { c.ek = e; this.store.save(); }
      m.onLink(id, pub); this._retryWipes(); this._pumpOutbox();
    });
    n.on('down', (id) => { m.onLinkDown(id); this.files.down(id); this.offers = this.offers.filter((o) => o.id !== id); this.host.signal({ id, obj: { t: 'down' } }); this.push(); });
    n.on('bin', (id, b) => this._safe(() => {
      if (b[0] === 0x41) { const a = this.addrOf(id); if (a) this.host.signal({ voice: true, addr: a, data: b.subarray(1) }); } else m.handle(id, b);
    }));
    n.on('msg', (id, o) => this._safe(() => this._onMsg(id, o)));
    n.start(); m.start(); if (this.host.power) this.host.power(); this.push();
  }
  _safe(f) { try { f(); } catch (e) { /* некорректное сообщение от другого устройства не должно останавливать приложение */ } }
  stopNet() { if (this.net) { this.mesh.stop(); this.net.stop(); this.net = null; this.mesh = null; this.files = null; this.verifyQ = []; this.offers = []; } }
  shutdown() { this.stopNet(); this.store.flush(); }

  // ---- переписка ----
  _add(key, mine, x, mid) {
    const c = (this.d.chats[key] = this.d.chats[key] || []); const m = { m: mine, x, t: Date.now() }; if (mid) m.mid = mid;
    c.push(m); if (c.length > 300) c.splice(0, c.length - 300);
    if (!mine) this.unread[key] = (this.unread[key] || 0) + 1;
    this.store.save();
  }
  _notify(key, x) { this.host.notify(key.startsWith('g:') ? '👥 ' + ((this.d.groups[key.slice(2)] || {}).name || '') : this.title(key), String(x).slice(0, 100)); }
  _wipeLocal(key) { delete this.d.chats[key]; delete this.unread[key]; this.d.calls = this.d.calls.filter((c) => c.key !== key); this.store.save(); }
  /** Важное сообщение: рядом — сразу; издалека или не в сети — «запечатанным» с подтверждением, чтобы оно не пропало. Возвращает true, id или ''. */
  _deliver(addr, j) {
    if (this.reach(addr) !== 0) { const mid = this._outboxAdd(addr, j); if (mid) return mid; }
    return this._sendTo(addr, j);
  }
  _sendTo(addr, j) { const id = this.targetFor(addr); if (!id) return false; this.net.send(id, j); return true; }

  // ---- сообщения «на потом»: шифруются сразу и отправляются, пока получатель не подтвердит (до 7 дней) ----
  _outboxAdd(dst, j) {
    const c = this.d.contacts[dst]; if (!c || !c.ek) return '';
    const mid = crypto.randomBytes(8).toString('hex');
    let s; try { s = sealed.seal(Buffer.from(JSON.stringify({ ...j, mid })), c.ek, this.ident).toString('base64'); } catch (e) { return ''; }
    const o = { m: mid, d: dst, s, t: Date.now(), n: 0, l: 0 };
    this.d.outbox.push(o); this._attempt(o); this.store.save(); return mid;
  }
  _attempt(o) { if (this.mesh) this.mesh.sendSealed(o.d, Buffer.from(o.s, 'base64')); o.n++; o.l = Date.now(); }
  _pumpOutbox() {
    const t = Date.now(); let ch = false;
    for (const o of [...this.d.outbox]) {
      if (t - o.t > WEEK) { this.d.outbox.splice(this.d.outbox.indexOf(o), 1); ch = true; continue; }
      const back = Math.min(30000 * 2 ** Math.min(o.n, 5), 15 * 60000);
      if (t - o.l >= back || (this.reach(o.d) >= 0 && t - o.l >= (this.netOpts.tickMs || 10000))) { this._attempt(o); ch = true; }
    }
    if (ch) { this.store.save(); this.push(); }
  }
  _ackTo(addr, mid) { const c = this.d.contacts[addr]; if (c && c.ek && this.mesh) this.mesh.sendSealed(addr, sealed.seal(Buffer.from(JSON.stringify({ t: 'ack', mid })), c.ek, this.ident)); }
  _sendWipe(a) { const j = { t: 'wipe' }; if (!this._sendTo(a, j) && this.mesh) this.mesh.sendJson(a, j); }
  _retryWipes() { for (const a of this.d.wipes) if (this.reach(a) >= 0) this._sendWipe(a); }

  // ---- входящие (уже расшифрованы и проверены) ----
  _onMsg(id, o) {
    const n = this.net, addr = this.addrOf(id);
    if (!n || !o || typeof o.t !== 'string' || !addr) return;
    const c = this.d.contacts[addr], t = o.t, relay = id.startsWith('m:');
    if (c && c.implicit && relay && (!IMPLICIT_OK.has(t) || (t === 'ring' && !o.g))) return;   // «участник группы» издалека: только групповое общение
    const mid = typeof o.mid === 'string' ? o.mid.slice(0, 32) : '', tracked = mid && ['chat', 'gm', 'g'].includes(t);
    if (tracked) {
      if (this.d.seen.includes(mid)) { this._ackTo(addr, mid); return; }
      this.d.seen.push(mid); if (this.d.seen.length > 1000) this.d.seen.shift();
    }
    if ((t === 'ring' || t === 'up') && o.mem) this._tmpGroup(addr, o);                    // разговор превращают в групповой
    const g = Object.prototype.hasOwnProperty.call(this.d.groups, String(o.gid || o.g)) ? this.d.groups[String(o.gid || o.g)] : null;
    if (t === 'chat') { const x = String(o.x || '').slice(0, 2000); this._add(addr, false, x); this._notify(addr, x); }
    else if (t === 'gm') { if (this.isMember(g, addr)) { const x = `${this.title(addr, g)}: ${String(o.x || '').slice(0, 2000)}`; this._add(gkey(g.id), false, x); this._notify(gkey(g.id), x); } }
    else if (t === 'g') this._onGroup(addr, o);
    else if (t === 'ack') { const k = String(o.mid || ''); const had = this.d.outbox.length; this.d.outbox = this.d.outbox.filter((x) => x.m !== k); if (had !== this.d.outbox.length) { this.d.acked.push(k); if (this.d.acked.length > 500) this.d.acked.shift(); } this.store.save(); }
    else if (t === 'wipe') {                                              // собеседник просит удалить переписку у обоих
      if ((c && !c.implicit) || (!relay && this.trust.get(n.names.get(id) || ''))) { this._wipeLocal(addr); n.send(id, { t: 'wok' }); this.host.notify('Talk Wi-Fi', this.ru('Собеседник удалил переписку с вами', 'Your contact deleted the conversation')); }
    } else if (t === 'wok') { this.d.wipes = this.d.wipes.filter((a) => a !== addr); this.store.save(); }
    else if (SIGNAL.has(t)) {
      if (t === 'gj' || t === 'gl' || t === 'up' || (t === 'ring' && o.g)) { if (!this.isMember(g, addr) || (t === 'ring' && !o.r && relay && !g.tmp)) return; }
      this.host.signal({ id, addr, name: this.title(addr, g), gid: g ? g.id : null, gname: g ? this.gtitle(g) : '', tmp: !!(g && g.tmp), key: g ? gkey(g.id) : addr, obj: o });
      if (t === 'ring') this.host.notify(g ? '👥 ' + this.gtitle(g) : this.title(addr), this.ru('Входящий звонок', 'Incoming call'), true);
    } else if (t === 'fo' && !relay) {
      const f = String(o.f || '').slice(0, 16), size = Number(o.s);
      if (!f || !(size > 0 && size <= 200 * 1024 * 1024) || this.offers.length >= 5) n.send(id, { t: 'fn', f });
      else { this.offers.push({ id, f, name: String(o.n || 'file').slice(0, 80), size, from: this.title(addr) }); this.host.notify(this.title(addr), '📎 ' + String(o.n || '').slice(0, 80)); }
    } else if (FILE.has(t) && !relay) { this.files.handle(id, o); if (t === 'fc' || t === 'fa') return; }
    if (tracked) { this.store.save(); this._ackTo(addr, mid); }
    this.push();
  }
  _members(arr) {
    const out = [];
    for (const m of (Array.isArray(arr) ? arr : []).slice(0, 20)) {
      const pub = Buffer.from(String((m && m.p) || ''), 'base64');
      if (pub.length && pub.length <= 200 && Ident.addr(pub) === m.a) out.push({ a: m.a, p: pub.toString('base64'), e: String(m.e || '').slice(0, 200), n: cleanName(m.n) || '?' });
    }
    return out;
  }
  _onGroup(addr, o) {
    const mem = this._members(o.m), gid = String(o.gid || '').slice(0, 16);
    if (!/^[\w-]{1,16}$/.test(gid) || Object.prototype.hasOwnProperty.call(this.d.groups, gid) || !mem.some((m) => m.a === addr) || !mem.some((m) => m.a === this.me)) return;
    this.d.groups[gid] = { id: gid, name: cleanName(o.name) || '?', members: mem };
    for (const m of mem) if (m.a !== this.me && !this.d.contacts[m.a]) this.addContact(m.p, m.n, m.e, true);
    this.store.save(); this.host.notify('Talk Wi-Fi', '👥 ' + this.d.groups[gid].name);
  }
  /** Временная группа звонка: создаётся приглашением, расширяется любым её участником, в списке групп не видна. */
  _tmpGroup(addr, o) {
    const mem = this._members(o.mem), gid = String(o.g || '').slice(0, 16), has = Object.prototype.hasOwnProperty.call(this.d.groups, gid), old = has ? this.d.groups[gid] : null;
    if (!/^[\w-]{1,16}$/.test(gid) || !mem.some((m) => m.a === addr) || !mem.some((m) => m.a === this.me) || (old && (!old.tmp || !this.isMember(old, addr)))) return;
    const all = old ? old.members.concat(mem.filter((m) => !this.isMember(old, m.a))).slice(0, 20) : mem;
    this.d.groups[gid] = { id: gid, name: '', tmp: true, members: all };
    for (const m of all) if (m.a !== this.me && !this.d.contacts[m.a]) this.addContact(m.p, m.n, m.e, true);
    this.push();
  }
  /** Собрать (или расширить) временную группу звонка. Возвращает { id, mem } для приглашений. */
  callGroup(gid, sel) {
    if (!this.net || !Array.isArray(sel)) return null;
    const old = gid && this.d.groups[gid] && this.d.groups[gid].tmp ? this.d.groups[gid] : null, mem = this._pick(sel);
    if (old) for (const m of old.members) if (!mem.some((x) => x.a === m.a)) mem.push(m);
    if (mem.length < 3 || mem.length > 20) return null;
    const g = { id: old ? old.id : crypto.randomBytes(4).toString('hex'), name: '', tmp: true, members: mem }; this.d.groups[g.id] = g; this.push();
    return { id: g.id, mem };
  }
  createGroup(name, sel) {
    name = cleanName(name); if (!name || !this.net || !Array.isArray(sel)) return null;
    const members = this._pick(sel); if (members.length < 2) return null;
    const g = { id: crypto.randomBytes(4).toString('hex'), name, members }; this.d.groups[g.id] = g; this.store.save();
    for (const a of this.others(g)) { this._deliver(a, { t: 'g', gid: g.id, name, m: members }); }
    this.push(); return g.id;
  }
  /** Участники по адресам: я и выбранные контакты или устройства рядом. */
  _pick(sel) {
    const members = [{ a: this.me, p: this.ident.pub().toString('base64'), e: this.ident.encPubB64(), n: this.d.nick }];
    for (const a of new Set(sel.map(String))) {
      const c = this.d.contacts[a], id = this.directId(a);
      if (c) members.push({ a, p: c.pub, e: c.ek || '', n: c.name });
      else if (id) { const m = { a, p: this.net.pubs.get(id).toString('base64'), e: this.net.encPubs.get(id) || '', n: this.net.names.get(id) || '?' }; members.push(m); this.addContact(m.p, m.n, m.e, true); }
      if (members.length === 20) break;
    }
    return members;
  }

  // ---- контакты ----
  addContact(pubB64, name, ek, implicit = false) {
    const pub = Buffer.from(String(pubB64), 'base64');
    if (pub.length === 0 || pub.length > 200) return false;
    try { crypto.createPublicKey({ key: pub, format: 'der', type: 'spki' }); } catch (e) { return false; }
    const addr = Ident.addr(pub); if (addr === this.me) return false;
    const old = this.d.contacts[addr]; if (implicit && old) return true;
    this.d.contacts[addr] = { addr, pub: pub.toString('base64'), ek: String(ek || '').slice(0, 200) || (old && old.ek) || '', name: cleanName(name) || (old && old.name) || '?', implicit };
    this.store.save(); if (this.mesh) { this.mesh.pump(addr); this.mesh.refresh(); } return true;
  }
  _text(key, text) {
    const x = String(text || '').trim().slice(0, 2000); if (!this.net || !x) return false;
    if (key.startsWith('g:')) {
      const g = this.d.groups[key.slice(2)]; if (!g) return false;
      for (const a of this.others(g)) this._deliver(a, { t: 'gm', gid: g.id, x });
      this._add(key, true, x);
    } else { const ok = this._deliver(key, { t: 'chat', x }); if (!ok) return false; this._add(key, true, x, typeof ok === 'string' ? ok : ''); }
    this.push(); return true;
  }
  /** Команды от окна. */
  cmd(name, a) {
    const n = this.net;
    switch (name) {
      case 'state': return this.snapshot();
      case 'start': this.start(a.nick); return true;
      case 'stop': this.d.auto = false; this.stopNet(); if (this.host.power) this.host.power(); this.store.save(); this.push(); return true;
      case 'lang': this.d.lang = a.lang === 'en' ? 'en' : 'ru'; this.store.save(); this.push(); return true;
      case 'refresh': if (n) { n.refresh(); this.mesh.refreshAll(); this.d.outbox.forEach((o) => this._attempt(o)); this._retryWipes(); } return true;
      case 'verify': { const v = this.verifyQ.shift(); if (v && n) { if (a.accept) n.accept(v.id, !!a.remember); else n.reject(v.id); } this.push(); return true; }
      case 'retrust': { const nk = this.alertNick; this.alertNick = null; if (nk) this.trust.forget(nk); if (n) n.refresh(); this.push(); return true; }      // «он переустановил программу»: забыть старый ключ и сверить код заново
      case 'dismissAlert': this.alertNick = null; this.push(); return true;
      case 'send': if (n && a.obj && SIGNAL.has(a.obj.t)) n.send(String(a.id), a.obj); return true;       // только служебные сообщения звонка
      case 'sendAddr': if (n && a.obj && SIGNAL.has(a.obj.t)) return this._sendTo(String(a.addr), a.obj); return false;
      case 'voice': if (n) { const b = Buffer.from(a.data); if (b.length <= 2000) for (const x of (a.addrs || []).slice(0, 20)) { const id = this.directId(x); if (id) n.sendBin(id, Buffer.concat([Buffer.from([0x41]), b])); else this.mesh.sendAudio(x, b); } } return true;
      case 'chat': return this._text(String(a.addr), a.text);
      case 'read': if (this.unread[a.key]) { delete this.unread[a.key]; this.push(); } return true;
      case 'createGroup': return this.createGroup(a.name, a.sel);
      case 'callGroup': return this.callGroup(a.gid ? String(a.gid) : '', a.sel);
      case 'tmpEnd': { const g = this.d.groups[String(a.gid)]; if (g && g.tmp) { delete this.d.groups[g.id]; this.push(); } return true; }
      case 'deleteGroup': delete this.d.groups[a.gid]; this._wipeLocal(gkey(a.gid)); this.push(); return true;
      case 'logCall': this.d.calls.unshift({ key: String(a.key), name: cleanName(a.name), dir: String(a.dir), mode: String(a.mode), t: Number(a.t), dur: Number(a.dur) || 0 }); this.d.calls.length = Math.min(this.d.calls.length, 200); this.store.save(); this.push(); return true;
      case 'deleteCall': this.d.calls = this.d.calls.filter((c) => c.t !== a.t); this.store.save(); this.push(); return true;
      case 'clearCalls': this.d.calls = []; this.store.save(); this.push(); return true;
      case 'pickFile': {
        const key = String(a.key), ids = key.startsWith('g:') ? (this.d.groups[key.slice(2)] ? this.others(this.d.groups[key.slice(2)]).map((x) => this.directId(x)).filter(Boolean) : []) : [this.directId(key)].filter(Boolean);
        if (!n || !ids.length || !this.host.pickFile) return false;
        return Promise.resolve(this.host.pickFile()).then((f) => (f && this.files ? this.files.offer(f, ids) : false));
      }
      case 'offer': { const o = this.offers.shift(); if (o && this.files) { if (a.accept) this.files.accept(o.id, o.f, o.name, o.size); else this.files.reject(o.id, o.f); } this.push(); return true; }
      case 'inCall': if (this.host.power) this.host.power(!!a.on); return true;
      case 'noSleep': this.d.noSleep = !!a.on; if (this.host.power) this.host.power(); this.store.save(); this.push(); return true;
      case 'ringEnd': if (this.host.ringEnd) this.host.ringEnd(); return true;
      case 'openFolder': if (this.host.openFolder) this.host.openFolder(this.downloads); return true;
      case 'addContactById': {
        try { const j = JSON.parse(Buffer.from(String(a.text).trim().replace(/^tw1:/, ''), 'base64url').toString('utf8')); const ok = this.addContact(j.k, j.n, j.e); this.push(); return ok; }
        catch (e) { return false; }
      }
      case 'addContactNearby': { const p = n && n.pubs.get(a.id); if (!p) return false; const ok = this.addContact(p.toString('base64'), n.names.get(a.id), n.encPubs.get(a.id)); this.push(); return ok; }
      case 'renameContact': { const c = this.d.contacts[a.addr]; if (c) { c.name = cleanName(a.name) || c.name; this.store.save(); this.push(); } return true; }
      case 'deleteContact':
        delete this.d.contacts[a.addr]; delete this.d.photos[a.addr]; this.photoVer++; this.d.outbox = this.d.outbox.filter((o) => o.d !== a.addr); this.d.wipes = this.d.wipes.filter((x) => x !== a.addr);
        if (this.mesh) this.mesh.forget(a.addr); this.store.save(); this.push(); return true;
      case 'photos': return { ...this.d.photos };
      case 'setPhoto':
        if (!this.d.contacts[a.addr]) return false;
        if (a.data) { if (!/^data:image\/jpeg;base64,[A-Za-z0-9+/=]{1,200000}$/.test(a.data)) return false; this.d.photos[a.addr] = a.data; } else delete this.d.photos[a.addr];
        this.photoVer++; this.store.save(); this.push(); return true;
      case 'wipe': {
        const key = String(a.addr);
        if (a.both && !key.startsWith('g:')) { if (this.d.contacts[key] && !this.d.wipes.includes(key)) this.d.wipes.push(key); this._sendWipe(key); }
        this._wipeLocal(key); this.push(); return true;
      }
      case 'clearAll': this.d.chats = {}; this.d.groups = {}; this.d.calls = []; this.d.outbox = []; this.d.acked = []; this.unread = {}; this.store.save(); this.push(); return true;
      case 'forgetTrust': this.trust.forget(String(a.nick)); this.push(); return true;
      case 'relay': this.d.relay = !!a.on; if (this.mesh) this.mesh.relay = this.net.relay = this.d.relay; this.store.save(); this.push(); return true;
      case 'autostart': this.d.autostart = !!a.on; if (this.host.setAutostart) this.host.setAutostart(this.d.autostart); this.store.save(); this.push(); return true;
      case 'updateApp': if (this.updater) this.updater.start(); return true;
      case 'copyId': this.host.copy(this.myId()); return true;
      default: return false;
    }
  }
}
module.exports = { Controller, cleanNick };
