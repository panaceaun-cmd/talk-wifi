'use strict';
// Состояние и команды приложения: контакты, переписка, группы, файлы, сообщения «на потом», журнал звонков, ретрансляция.
// Отделено от окна Electron, чтобы это можно было проверять тестами. Соответствует Core.kt в Android.
const { Direct, PRE } = require('./direct');
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');
const { EventEmitter } = require('events');
const { Store } = require('./store');
const { Ident, Trust } = require('./ident');
const { Net } = require('./net');
const { Routes } = require('./route');
const { Mesh, WAN } = require('./mesh');
const { Wan } = require('./wan');
const phone = require('./phone');
const place = require('./place');
const { Files } = require('./files');
const sealed = require('./sealed');
const { Tun } = require('./tun');
const { Remote } = require('./remote');

const SIGNAL = new Set(['ring', 'yes', 'no', 'bye', 'offer', 'answer', 'ice', 'gj', 'gl', 'cam', 'up', 'far', 'ri', 'bz', 'vq', 'nd']);
const NEAR = new Set(['fl', 'gi', 'gs', 'gp', 'gr', 'gv']);                          // между соседями: поиск людей и мост в интернет
const HISTORY = 10000, IMG = /\.(jpe?g|png|gif|webp|bmp)$/i;             // сколько сообщений хранить в каждом чате
const PIPE = new Set(['po', 'pa', 'pi', 'pq']);                                // прямой канал для файлов через интернет
const IMPLICIT_OK = new Set(['gm', 'gj', 'gl', 'ring', 'ack', 'yes', 'no', 'bye', 'offer', 'answer', 'ice', 'cam', 'up', 'far', 'ri', 'bz', 'vq', 'nd', 'tv', 'rd', 'ty', 'tq', 'tr', 'po', 'pa', 'pi', 'pq', 'fo', 'fy', 'fn', 'fa', 'fc', 'fe', 'fd', 'fx']);
const FILE = new Set(['fy', 'fn', 'fa', 'fc', 'fe', 'fd', 'fx']);
const ID = /^[0-9a-f]{16}$/, newId = () => crypto.randomBytes(8).toString('hex');
const VOICE_MAX = 8 << 20;                                                  // голосовое сообщение: до 10 минут
const WEEK = 7 * 24 * 3600 * 1000;
const clean = (s, n) => String(s || '').replace(/[\u0000-\u001f\u007f|]/g, '').trim().slice(0, n);
const cleanNick = (s) => clean(s, 20);
const cleanName = (s) => clean(s, 30);
const gkey = (gid) => 'g:' + gid;

const THEMES = ['sky', 'dark', 'night', 'warm', 'green', 'pink', 'auto'];
/** Пока программа закрыта PIN-кодом, работают только звонки и сам PIN. */
const WHEN_LOCKED = new Set(['state', 'refreshPin', 'unlock', 'lock', 'resetAll', 'lang', 'photos', 'send', 'sendAddr', 'voice', 'pipe', 'tun', 'full', 'inCall', 'ringEnd', 'logCall', 'callGroup', 'tmpEnd', 'netChanged', 'refresh', 'updateApp', 'screens', 'pickScreen', 'rcSession', 'rcStop', 'rcShare', 'rcRevoke', 'rcWin']);
const lang = (l) => (/^[a-z]{2,3}(-[A-Za-z]{2,4})?$/.test(l) ? l : '');
const dur = (d) => Math.floor(d / 60) + ':' + String(d % 60).padStart(2, '0');
/** Дополнения к сообщению из сети: номер, цитата, «переслано». Всё чужое, поэтому проверяем. */
function extra(o, by) {
  const e = { by }; if (ID.test(o.i)) e.i = o.i; if (o.fw) e.fw = 1;
  if (o.re && typeof o.re === 'object') e.re = { i: ID.test(o.re.i) ? o.re.i : '', n: cleanName(o.re.n), x: String(o.re.x || '').slice(0, 160) }; return e;
}

class Controller extends EventEmitter {
  /** host: { push, signal, notify, copy, pickFile?, openFolder?, setAutostart? }; netOpts — для тестов. */
  constructor({ dir, safeStorage, host, netOpts, updater, version, downloads }) {
    super();
    this.dir = dir; this.host = host; this.netOpts = netOpts || {}; this.downloads = downloads || dir;
    this.updater = updater || null; this.version = version || '';
    if (this.updater) this.updater.on('change', () => this.push());
    this.store = new Store(dir, safeStorage);
    const d = this.store.data;
    d.lang = d.lang || 'ru'; d.nick = d.nick || ''; d.contacts = d.contacts || {}; d.chats = d.chats || {};
    d.groups = d.groups || {}; d.photos = d.photos || {}; d.calls = d.calls || []; d.outbox = d.outbox || [];
    d.acked = d.acked || []; d.seen = d.seen || []; d.wipes = d.wipes || []; if (d.relay === undefined) d.relay = true; if (d.autostart === undefined) d.autostart = true; if (d.noSleep === undefined) d.noSleep = true; if (d.inet === undefined) d.inet = true;
    d.offers = d.offers || []; d.reqs = d.reqs || []; d.noreq = d.noreq || []; d.phone = d.phone || ''; d.av = d.av || {}; d.myAv = d.myAv || { v: '', d: '' }; d.look = d.look || []; d.names = d.names || {}; if (d.receipts === undefined) d.receipts = true; d.theme = d.theme || 'sky'; d.trTo = d.trTo || ''; d.myLang = d.myLang || ''; d.lockMin = d.lockMin === undefined ? 1 : d.lockMin; d.wanId = d.wanId || 'tw' + crypto.randomBytes(10).toString('hex');
    for (const g of Object.values(d.groups)) if (g.tmp) delete d.groups[g.id];          // временные группы звонков прошлого запуска
    this.ident = new Ident(this.store); this.trust = new Trust(this.store); this.me = Ident.addr(this.ident.pub());
    this.net = null; this.mesh = null; this.files = null; this.rc = new Remote(this);
    this.direct = new Direct({ dir: this.dir, links: () => (this.net ? [...this.net.connected].filter((id) => { const e = this.net.lan.ends(id); return e && String(e[1]).replace(/^::ffff:/, '').startsWith(PRE); }).length : 0), busy: () => !!this.talking || !!(this.host.gaming && this.host.gaming()), home: () => String(this.d.homeNet || ''), setHome: (x) => { this.d.homeNet = String(x).slice(0, 64); this.store.save(); }, change: (s) => { if (s === 'in') for (const ms of [500, 3000, 8000]) setTimeout(() => { if (this.net) this.net.lan.refresh(); }, ms).unref(); this.push(); } }); this.direct.on = this.d.direct !== false;
    this.routes = new Routes(() => this.push()); this.wan = null; this.shown = { key: '', n: 200 }; this.gws = new Map(); this.gwSubs = new Map(); this.flSeen = new Map(); this.dialing = null; this.pipes = new Map(); this.profAt = new Set(); this.qr1 = { v: '', t: 0 }; this.qTok = new Map(); this.added = null; this.verifyQ = []; this.alertNick = null; this.unread = {}; this.photoVer = 0; this.timer = null; this.typing = new Map(); this.tyAt = new Map(); this.trq = new Map(); this.locked = !!d.pin; this.pinBad = d.pinBad || { n: 0, t: 0 };
  }
  get d() { return this.store.data; }
  get offers() { return this.d.offers; }
  ru(a, b) { return this.d.lang === 'ru' ? a : b; }

  // ---- адреса ----
  directId(addr) { if (!this.net) return null; for (const [id, a] of this.net.linkAddr) if (a === addr && this.net.connected.has(id)) return id; return null; }
  addrOf(id) { return id.startsWith('m:') ? id.slice(2) : (this.net && this.net.linkAddr.get(id)) || null; }
  targetFor(addr) { return this.directId(addr) || (this.net && this.net.connected.has('m:' + addr) ? 'm:' + addr : null); }
  /** -1 не в сети, 0 рядом, N — через N переходов, 98 — через интернет соседа, 99 — через интернет. */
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
  // ---- QR-код: отсканировал один — контакт появляется у обоих ----
  /** В коде на экране кроме ID есть одноразовая метка: кто её прислал, тот видел наш экран. Действует, пока код показан, и ещё 10 минут. */
  qrText() { return 'tw1:' + Buffer.from(JSON.stringify({ k: this.ident.pub().toString('base64'), e: this.ident.encPubB64(), n: this.d.nick, q: this.qr1.v })).toString('base64url'); }
  qrShow(fresh) { const t = Date.now(); if (fresh || !this.qr1.v || t - this.qr1.t > 600000) this.qr1.v = crypto.randomBytes(9).toString('base64url'); this.qr1.t = t; this.push(); return true; }
  /** Нам прислали метку с нашего экрана: добавляем человека без вопросов и отвечаем ему. */
  _scanned(q, k, ek, name, ph) {
    if (!q || q !== this.qr1.v || Date.now() - this.qr1.t > 600000) return false; const a = Ident.addr(Buffer.from(k, 'base64')), old = this.d.contacts[a], known = old && !old.implicit;
    if (!known) { if (!this.addContact(k, name, ek)) return false; this.d.noreq = this.d.noreq.filter((x) => x !== a); this._addedNote(name); }
    const c = this.d.contacts[a]; if (ph && !c.ph) { c.ph = ph; c.pa = true; } this.store.save(); this._sendTo(a, { t: 'qo' }); if (c.ek) this._sendCard(a, c.ek); this.push(); return true;
  }
  _addedNote(name) { this.added = { n: name, t: Date.now() }; this.host.notify('Talk Wi-Fi', '✅ ' + name + this.ru(' теперь в контактах у вас обоих', ' is now a contact on both devices')); }
  /** Мы отсканировали чужой код: сообщаем об этом всеми путями, пока не ответит (до 10 минут). */
  _qrTell(now) {
    const t = Date.now(); for (const [a, e] of [...this.qTok]) {
      const c = this.d.contacts[a]; if (!c || t - e.t > 600000) { this.qTok.delete(a); continue; } if (!now && t - e.at < 12000) continue; e.at = t;
      if (this.net) for (const [id, x] of this.net.linkAddr) if (x === a) this.net.send(id, { t: 'qa', q: e.q });
      if (c.ek) this._sendCard(a, c.ek, true, true, e.q);
    }
  }
  _qr() {
    if (this.qrFor !== this.d.nick + this.qr1.v) {
      try { const q = require('qrcode-generator')(0, 'L'); q.addData(this.qrText()); q.make(); this.qr = q.createDataURL(4, 12); } catch (e) { this.qr = ''; }
      this.qrFor = this.d.nick + this.qr1.v;
    }
    return this.qr;
  }

  _status(mid) { return this.d.acked.includes(mid) ? 'ok' : this.d.outbox.some((o) => o.m === mid) ? 'wait' : 'fail'; }
  snapshot() {
    const n = this.net;
    const peers = n ? [...n.names.entries()].map(([id, name]) => {
      const addr = n.linkAddr.get(id) || null, c = addr && this.d.contacts[addr];
      const tag = addr ? '' : n._tag(id), of = tag ? Object.values(this.d.contacts).find((x) => !x.implicit && x.addr.startsWith(tag)) : null;      // контакт, которого видно, но связи ещё нет
      return { id, name, connected: n.connected.has(id), addr, isContact: !!(c && !c.implicit), reach: 0, ...(of ? { of: of.addr } : {}), ...(tag ? { tag } : {}) };
    }) : [];
    if (n) for (const a of n.viaAddrs) { const c = this.d.contacts[a], r = this.reach(a); if (c && r > 0) peers.push({ id: 'm:' + a, name: c.name, connected: true, addr: a, isContact: true, reach: r }); }
    const contacts = Object.values(this.d.contacts).filter((c) => !c.implicit).map((c) => {
      const reach = this.reach(c.addr);
      return { addr: c.addr, name: c.name, id: this.targetFor(c.addr), online: reach >= 0, reach, phone: c.ph || '', later: !!c.ek, photo: !!this.d.photos[c.addr], av: !!this.d.av[c.addr], nk: c.nk || '' };
    });
    const groups = Object.values(this.d.groups).map((g) => ({ id: g.id, name: this.gtitle(g), tmp: !!g.tmp, members: g.members.map((m) => ({ addr: m.a, name: m.a === this.me ? this.d.nick : this.title(m.a, g), me: m.a === this.me, reach: m.a === this.me ? 0 : this.reach(m.a) })) }));
    const chats = {}; if (!this.locked) for (const [k, v] of Object.entries(this.d.chats)) chats[k] = v.slice(-(this.shown.key === k ? this.shown.n : 200)).map((m) => this._show(k, m));
    return {
      lang: this.d.lang, nick: this.d.nick, added: this.added, me: this.me, myAv: !!this.d.myAv.d, fw: !!this.d.fwAsk, started: !!n, encrypted: this.store.encrypted,
      fp: Ident.short(Ident.fpFull(this.ident.pub())), myId: this.d.nick ? this.myId() : '', qr: this.d.nick ? this._qr() : '',
      locked: this.locked, pin: !!this.d.pin, lockMin: this.d.lockMin, pinWait: this._pinWait(), theme: this.d.theme, receipts: !!this.d.receipts, trTo: this.d.trTo, myLang: this.d.myLang, typing: this._typing(),
      peers, contacts, groups, net: this._netInfo(), paths: this._paths(), known: Object.values(this.d.contacts).filter((c) => c.implicit && this.reach(c.addr) > 0).map((c) => ({ addr: c.addr, name: c.name, reach: this.reach(c.addr) })), chats, calls: this.locked ? [] : this.d.calls.slice(0, 200), unread: { ...this.unread }, counts: Object.fromEntries(Object.entries(this.d.chats).map(([k, v]) => [k, v.length])), names: { ...this.d.names }, photoVer: this.photoVer,
      verify: this.verifyQ[0] || null, alert: this.alertNick, offer: this.offers[0] && !this.locked ? { ...this.offers[0], from: this.title(this.offers[0].addr) } : null, request: this.locked ? null : this.d.reqs[0] || null, phone: this.d.phone, look: this.d.look.map((l) => l.ph), tun: this.tun ? this.tun.list() : [], viaNear: !!(this.wan && this.wan.viaNear),
      progress: this.files ? this.files.list() : [], inet: !!this.d.inet, srvv: this.d.srvv !== false, direct: this.d.direct !== false, directSt: this.direct.st, inetUp: !!(this.wan && this.wan.up), 
      relay: this.d.relay, relayKb: this.mesh ? Math.floor(this.mesh.relayedBytes / 1024) : 0, autostart: !!this.d.autostart, noSleep: !!this.d.noSleep,
      version: this.version, update: this.updater ? { ...this.updater.state } : null,
      rc: this.rc.view(), trusted: Object.entries(this.trust.all()).map(([nick, fp]) => ({ nick, fp: Ident.short(fp) })),
    };
  }
  /** Сообщение для экрана: место на карте, доставка, картинка, голосовое. */
  _show(k, m) {
    if (!m.f && !m.mid && !m.rd && !m.x.includes('📍') && !m.vm) return m; const o = { ...m };
    if (m.x.includes('📍')) o.g = place.parse(m.x);
    if (m.m) { const s = this._isRead(k, m) ? 'read' : m.vm ? m.vs || 'wait' : m.mid ? this._status(m.mid) : ''; if (s) o.s = s; }
    if (m.f && (m.vm || IMG.test(m.f))) o.u = pathToFileURL(m.f).href;
    return o;
  }
  _isRead(k, m) { if (!m.rd) return false; if (!k.startsWith('g:')) return true; const g = this.d.groups[k.slice(2)]; return !!g && Array.isArray(m.rd) && this.others(g).every((a) => m.rd.includes(a)); }
  _typing() { const o = {}, t = Date.now(); for (const [k, m] of this.typing) { const l = [...m].filter(([, e]) => e.t > t); if (l.length && !this.locked) o[k] = l.map(([a, e]) => ({ n: this.title(a, k.startsWith('g:') ? this.d.groups[k.slice(2)] : null), v: e.v })); } return o; }
  // ---- полоса связи: каким путём мы связаны с каждым ----
  _who(id) { const a = this.net && this.net.linkAddr.get(id); return a ? this.title(a) : (this.net && this.net.names.get(id)) || '?'; }
  _netInfo() {
    const m = this.routes.mine(), w = this.wan; return { k: m.k, gw: m.gw, known: !!this.routes.gw, inet: !this.d.inet ? 'off' : w && w.direct ? 'own' : w && w.viaNear ? 'gw' : '', gwn: w && !w.direct && w.viaNear ? this._who(w.near.id) : '' };
  }
  /** r — как в reach; k — вид прямой связи (route.js); via — через кого идём; h — сколько устройств между нами. */
  _path(a) {
    const r = this.reach(a), n = this.net; if (r < 0) return null;
    if (r === 0) { const id = this.directId(a), e = n.lan.ends(id), l = e ? this.routes.link(e[0], e[1]) : { k: 'lan', m: 'net', gw: '' }; let ap = ''; if (l.k === 'router') for (const x of n.connected) { const y = n.lan.ends(x); if (y && String(y[1]).replace(/^::ffff:/, '') === l.gw) ap = this._who(x); } return { r, ...l, ap }; }
    if (r === WAN) return { r }; if (r === WAN - 1) return { r, via: this._who(this.wan.near.id) };
    const x = this.mesh.near(a); return { r, via: x ? this._who(x.via) : '?', h: Math.max(1, r - 1) };
  }
  _paths() { const o = {}; if (!this.net) return o; for (const a of new Set([...this.net.linkAddr.values(), ...Object.keys(this.d.contacts)])) { const p = this._path(a); if (p) o[a] = p; } return o; }
  push() { if (this.timer) return; this.timer = setTimeout(() => { this.timer = null; this.host.push(this.snapshot()); }, 60); }

  // ---- запуск ----
  start(nick) {
    nick = cleanNick(nick); if (!nick || this.net) return;
    this.d.nick = nick; this.d.auto = true; this.store.save(); if (this.host.setAutostart) this.host.setAutostart(this.d.autostart);
    const n = this.net = new Net(this.ident, this.trust, nick, { ...this.netOpts, mine: () => Object.values(this.d.contacts).filter((c) => !c.implicit).map((c) => c.addr),
      tokFor: (g) => { const e = g && [...this.qTok].find(([x]) => x.startsWith(g)); return e ? e[1].q : ''; }, scanned: (q, pub, ek, nm) => this._scanned(q, pub.toString('base64'), ek, nm) });
    const m = this.mesh = new Mesh(n, this.ident, () => this.d.contacts, this.netOpts); m.srv = () => this.d.srvv !== false; this.routes.tick(true); this._wanStart();
    m.relay = this.d.relay; n.relay = this.d.relay;
    m.onJson = (addr, j) => this._safe(() => this._onMsg('m:' + addr, j));
    m.onAudio = (addr, b) => this.host.signal({ voice: true, addr, data: b });
    m.onChange = () => this.push();
    this.tun = m.tun = new Tun(this.me, { near: (id, o) => n.send(id, o), far: (a, o) => this._sendTo(a, o), recv: (a, b) => this._safe(() => m.handleTun(a, b)), change: () => this.push(), may: (z) => m._canRelay(z),
      gate: () => { const w = this.wan; return !w ? null : w.direct ? 'me' : w.viaNear ? w.near.id : null; },
      pipe: (k, o) => this.host.signal({ pipe: k, ...o }) });
    m.onTick = () => { this.direct.tick(); this.tun.tick(); this._profTick(); this._qrTell(); this.routes.tick(); this._retryWipes(); this._pumpOutbox(); this._lookup(); this._autoDial(); for (const [a, p] of this.pipes) if (p.on && !this.files.busy(a) && Date.now() - (p.t || 0) > 120000) this._pipeEnd(a); };
    this.files = new Files({ send: (a, j) => this._fsend(a, j), sure: (a, j) => this._deliver(a, j), way: (a, x) => this._way(a, x) },
      { dir: this.downloads, voiceDir: path.join(this.dir, 'voice'), voice: (ev, a, x, f) => this._voiceEv(ev, a, x, f), store: this.store, askMs: this.netOpts.askMs, note: (a, x, mine, f) => { this._add(a, mine, x, '', f); if (!mine) this._notify(a, x); this.push(); }, change: () => this.push() });
    n.routeJson = (addr, j) => m.sendJson(addr, j);
    n.on('change', () => this.push());
    n.on('verify', (v) => { this.verifyQ = this.verifyQ.filter((x) => x.id !== v.id); this.verifyQ.push(v); this.host.notify('Talk Wi-Fi', '🔒 ' + v.name); this.push(); });
    n.on('unverify', (id) => { this.verifyQ = this.verifyQ.filter((x) => x.id !== id); this.push(); });
    n.on('intro', (pub, ek, nm) => { const a = Ident.addr(pub), old = this.d.contacts[a]; this.addContact(pub.toString('base64'), old && !old.implicit ? old.name : nm, ek); m.pump(a); this.push(); });
    n.on('alert', (nk) => { this.alertNick = nk; this.push(); });
    n.on('authed', (id, pub) => {
      const a = Ident.addr(pub), c = this.d.contacts[a], e = n.encPubs.get(id);
      if (c && e && c.ek !== e) { c.ek = e; this.store.save(); if (this.wan) this.wan.sync(); }
      m.onLink(id, pub); this._retryWipes(); this._pumpOutbox(); this.files.again(a); this._gwTell(id); this.profAt.delete(a); this._profTick(); this._requests(); this._lookup(true);
    });
    n.on('down', (id) => { this.gws.delete(id); if (this.gwSubs.delete(id)) this._gwSync(); this._gwPick(); this.tun.down(id); m.onLinkDown(id); this.host.signal({ net: true }); this.push(); });
    n.on('bin', (id, b) => this._safe(() => {
      if (b[0] === 0x41) { const a = this.addrOf(id); if (a) this.host.signal({ voice: true, addr: a, data: b.subarray(1) }); } else m.handle(id, b);
    }));
    n.on('msg', (id, o) => this._safe(() => this._onMsg(id, o)));
    n.start(); m.start(); if (this.host.power) this.host.power(); this.push();
  }
  _safe(f) { try { f(); } catch (e) { if (process.env.TW_DEBUG) console.error(e); /* некорректное сообщение от другого устройства не должно останавливать приложение */ } }
  stopNet() {
    if (!this.net) return; this.tun.stop(); this.files.stop(); this.mesh.bye(); this.mesh.stop(); for (const a of [...this.pipes.keys()]) this._pipeEnd(a);
    const w = this.wan; if (w) { this.wan = null; w.stop(); } this.net.stop(); this.net = null; this.mesh = null; this.tun = null; this.files = null; this.verifyQ = []; this.gws.clear(); this.gwSubs.clear();
  }

  // ---- интернет: те же контакты, когда рядом их нет ----
  _wanStart() {
    if (!this.d.inet || this.netOpts.wan === false || this.wan || !this.mesh) return; const m = this.mesh;
    const w = this.wan = m.wan = new Wan({ encPriv: this.ident.encPriv, me: this.me, contacts: () => this.d.contacts, id: this.d.wanId, servers: this.netOpts.wan });
    w.on('packet', (a, b, live) => this._safe(() => { const c = this.d.contacts[a]; if (c && !c.w) { c.w = true; this.store.save(); } m.handleWan(a, b, live); }));
    w.on('request', (b) => this._safe(() => this._onRequest(b))); w.on('number', (b) => this._safe(() => this._onNumber(b)));
    w.near.tx = (id, o) => this.net && this.net.send(id, o); w.on('guest', (p, b, live, k) => { for (const [id, s] of this.gwSubs) if (s.has(p)) this.net.send(id, { t: 'gr', p, d: b.toString('base64'), n: k, ...(live ? {} : { l: 0 }) }); });
    w.number = this.d.phone ? phone.box(this.d.phone).topic : ''; this._gwSync(); this._gwPick();
    m.onHello = (a) => { this._pipeRetry(a, 6000); this.profAt.delete(a); };
    w.on('state', () => { for (const a of [...this.pipes.keys()]) this._pipeRetry(a, 2000); m.onWan(); this._gwTell(); this._requests(); this._lookup(true); if (w.up) this._pumpOutbox(); this.push(); });
    w.start();
  }
  _wanStop() { const w = this.wan; if (!w) return; this.mesh.bye(); this.wan = null; this.mesh.wan = null; this.mesh.wr.clear(); w.stop(); this._gwTell(); this.mesh.refresh(); }
  /** Познакомиться через интернет: попросить тех, от кого мы ещё ни разу ничего не получали, добавить нас в контакты. */
  _requests(only) {
    const up = !!(this.wan && this.wan.up), near = this._neighbors().length > 0, t = Date.now(); if (!up && !near) return;
    for (const c of Object.values(this.d.contacts)) if (!c.implicit && c.ek && !c.w && this.reach(c.addr) < 0) {
      const now = only === c.addr, viaWan = up && (now || t - (c.rq || 0) > 6 * 3600 * 1000), viaNear = near && (now || t - (c.rl || 0) > 600000); if (!viaWan && !viaNear) continue;
      this._sendCard(c.addr, c.ek, viaWan, viaNear); if (viaWan) c.rq = t; if (viaNear) c.rl = t;
    }
    this.store.save();
  }
  _card(q) { return { ...(q ? { q } : {}), t: 'cr', k: this.ident.pub().toString('base64'), e: this.ident.encPubB64(), n: this.d.nick, ph: this.d.phone }; }
  /** Наша карточка — в личный ящик человека: через интернет и через тех, кто рядом. */
  _sendCard(addr, ek, viaWan = true, viaNear = true, q = '') { try { const b = sealed.seal(Buffer.from(JSON.stringify(this._card(q))), ek, this.ident); if (viaWan && this.wan) this.wan.request(addr, b); if (viaNear) this._flood(Wan.inboxOf(addr), b); } catch (e) { /* негодный ключ */ } }
  _onRequest(b) { const j = b.length < 3000 ? sealed.openNew(b, this.ident) : null; if (j && j.t === 'cr') this._gotCard(j, false); }
  _onNumber(b) { const j = this.d.phone && b.length < 3000 ? phone.open(this.d.phone, b, Ident.verify) : null; if (j && j.t === 'cr') this._gotCard(j, true); }
  /** Пришла чья-то карточка: ответ на наш поиск по номеру, поиск нас по номеру или запрос по ID. Номер в ней человек написал сам. */
  _gotCard(j, byNumber) {
    const pub = Buffer.from(String(j.k), 'base64'), a = Ident.addr(pub), c = this.d.contacts[a], ph = phone.norm(j.ph), e = String(j.e || '').slice(0, 200), t = Date.now(); if (a === this.me) return;
    if (j.q && this._scanned(String(j.q), pub.toString('base64'), e, cleanName(j.n) || '?', ph)) return; if (this.qTok.delete(a) && c) this._addedNote(c.name);
    if (c && !c.implicit) { const l = ph && this.d.look.find((x) => x.ph === ph); if (l) { this.d.look = this.d.look.filter((x) => x !== l); if (l.call) this.dialing = { addr: a, mode: l.call, until: t + 60000 }; } if (ph && (!c.ph || c.pa)) { c.ph = ph; c.pa = true; } if (byNumber && t - (c.cs || 0) > 60000) { c.cs = t; this._sendCard(a, e || c.ek); } this.store.save(); this.push(); return; }      // уже знакомы, а он нас ищет: отвечаем сами
    const found = ph && this.d.look.find((l) => l.ph === ph); if ((this.d.noreq.includes(a) && !found) || this.d.reqs.some((x) => x.a === a) || this.d.reqs.length >= 20) return;
    const n = cleanName(j.n) || '?'; const r = { a, k: pub.toString('base64'), e, n, ph, fp: Ident.short(Ident.fpFull(pub)), ...(found ? { found: 1, call: found.call } : byNumber ? { by: 1 } : {}) }; if (found) this.d.reqs.unshift(r); else this.d.reqs.push(r); this.store.save();
    this.host.notify('Talk Wi-Fi', '👤 ' + n + (found ? this.ru(' найден по номеру ', ' was found by number ') + ph : byNumber ? this.ru(' ищет вас по номеру телефона', ' is looking for you by phone number') : this.ru(' хочет добавить вас в контакты', ' wants to add you to contacts'))); this.push();
  }
  // ---- профиль: ник и аватарка видны контактам ----
  /** Номер версии картинки — начало её отпечатка: собеседник попросит саму картинку, только если такой у него нет. */
  _profTo(a) { const c = this.d.contacts[a]; if (c && !c.implicit) this._sendTo(a, { t: 'pf', n: this.d.nick, v: this.d.myAv.v }); }
  _profAll() { for (const c of Object.values(this.d.contacts)) if (!c.implicit && this.reach(c.addr) >= 0) this._profTo(c.addr); }
  /** Контакт появился на связи — один раз сообщаем ему свой ник и номер картинки. */
  _profTick() { for (const c of Object.values(this.d.contacts)) { if (c.implicit) continue; if (this.reach(c.addr) < 0) this.profAt.delete(c.addr); else if (!this.profAt.has(c.addr)) { this.profAt.add(c.addr); this._profTo(c.addr); } } }
  setNick(nick) { nick = cleanNick(nick); if (!nick) return false; if (nick === this.d.nick) return true; this.d.nick = nick; if (this.net) this.net.rename(nick); this.store.save(); this._profAll(); this.push(); return true; }
  setMyAvatar(data) {
    if (data) { const m = /^data:image\/jpeg;base64,([A-Za-z0-9+/=]{1,17000})$/.exec(data); if (!m) return false; this.d.myAv = { v: crypto.createHash('sha256').update(m[1]).digest('hex').slice(0, 12), d: m[1] }; } else this.d.myAv = { v: '', d: '' };
    this.photoVer++; this.store.save(); this._profAll(); this.push(); return true;
  }
  _onProf(a, o) {
    const c = this.d.contacts[a]; if (!c || c.implicit) return;
    if (o.t === 'pfq') { if (Date.now() - (c.pq || 0) > 3000) { c.pq = Date.now(); this._sendTo(a, { t: 'pfd', v: this.d.myAv.v, d: this.d.myAv.d }); } return; }
    const have = (this.d.av[a] || {}).v || '';
    if (o.t === 'pf') {
      const n = cleanName(o.n), v = String(o.v || '').slice(0, 12); if (n) { if (c.nk && c.nk !== n && c.name === c.nk) c.name = n; c.nk = n; }      // своё имя для контакта не трогаем
      if (!v && have) { delete this.d.av[a]; this.photoVer++; } else if (v && v !== have) this._sendTo(a, { t: 'pfq' });
    } else { const d = String(o.d || ''), v = String(o.v || '').slice(0, 12); if (d.length > 17000 || !/^[A-Za-z0-9+/=]*$/.test(d) || (d && Buffer.from(d, 'base64').readUInt16BE(0) !== 0xffd8)) return; if (d && v) this.d.av[a] = { v, d }; else delete this.d.av[a]; this.photoVer++; }
    this.store.save(); this.push();
  }
  // ---- номер телефона ----
  /** Повторяем поиск, пока человек не ответит (до 7 дней): сразу, при появлении связи и раз в полчаса. */
  _lookup(now) {
    const t = Date.now(), all = this.d.look; if (!all.length) return; this.d.look = all.filter((l) => t - l.t < WEEK);
    const due = (x) => t - (x || 0) > (now ? 5000 : 1800000), up = !!(this.wan && this.wan.up), near = this._neighbors().length > 0;                          // через интернет и вокруг — отдельные сроки
    for (const l of this.d.look) { const w = up && due(l.aw), f = near && due(l.al); if (!w && !f) continue; const b = phone.seal(l.ph, this._card(), this.ident), p = phone.box(l.ph).topic; if (w) { l.aw = t; this.wan.put(p, b, true); } if (f) { l.al = t; this._flood(p, b); } }
  }
  setPhone(raw) {
    const ph = raw ? phone.norm(raw) : ''; if (raw && !ph) return false; if (ph === this.d.phone) return true; this.d.phone = ph; if (this.wan) { this.wan.number = ph ? phone.box(ph).topic : ''; this.wan.sync(); }
    if (this.net) for (const c of Object.values(this.d.contacts)) if (!c.implicit && c.ek) this._outboxAdd(c.addr, { t: 'cd', ph }); this.store.save(); this.push(); return true;
  }
  /** Набрали номер: контакт — сразу адрес для звонка; незнакомый — ищем человека, после его согласия позвоним сами. */
  dial(raw, mode) {
    const ph = phone.norm(raw, this.d.phone); if (!ph) return { err: this.d.phone || /^\s*(\+|00)/.test(raw) ? 'bad' : 'cc' }; if (ph === this.d.phone) return { err: 'self' };
    const l = Object.values(this.d.contacts).filter((c) => !c.implicit && c.ph === ph).sort((x, y) => (x.pa ? 1 : 0) - (y.pa ? 1 : 0) || (this.reach(y.addr) >= 0) - (this.reach(x.addr) >= 0)); if (l.length) return { addr: l[0].addr, ph };
    this.d.look = this.d.look.filter((x) => x.ph !== ph).slice(-9); this.d.look.push({ ph, t: Date.now(), call: ['a', 'w', 'v'].includes(mode) ? mode : '' }); this._lookup(true); this.store.save(); this.push(); return { wait: ph };
  }
  _autoDial() { const d = this.dialing; if (!d) return; if (Date.now() > d.until) this.dialing = null; else if (this.reach(d.addr) >= 0) { this.dialing = null; this.host.signal({ dial: d.addr, mode: d.mode }); } }
  // ---- соседи: поиск без интернета и мост в интернет ----
  _neighbors() { return this.net ? [...this.net.connected].filter((x) => !x.startsWith('m:')) : []; }
  /** Письмо в ящик обходит всех, кто рядом, от устройства к устройству. */
  _flood(p, b, from, i = crypto.randomBytes(8).toString('hex'), h = 10) { this.flSeen.set(i, 1); if (this.flSeen.size > 1000) this.flSeen.delete(this.flSeen.keys().next().value); for (const id of this._neighbors()) if (id !== from) this.net.send(id, { t: 'fl', i, h, p, d: b.toString('base64') }); }
  _gwSync() { if (!this.wan) return; this.wan.guest = new Set([...this.gwSubs.values()].flatMap((s) => [...s])); this.wan.sync(); }
  _gwPick() { if (!this.wan) return; let best = null; for (const [id, h] of this.gws) if (!best || h < best[1]) best = [id, h]; this.wan.near.set(best ? best[0] : null, best ? best[1] : 0); }
  /** Сказать соседям, есть ли через нас выход в интернет. Тому, через кого выходим сами, — нет: иначе получится кольцо. */
  _gwTell(only) { const w = this.wan, h = !w || !this.d.relay ? -1 : w.direct ? 0 : w.viaNear ? w.near.h + 1 : -1; for (const id of only ? [only] : this._neighbors()) this.net.send(id, { t: 'gi', h: h > 3 || (h > 0 && w.near.id === id) ? -1 : h }); }
  _nearMsg(id, o) {
    const topic = String(o.p || ''), body = () => Buffer.from(String(o.d || ''), 'base64');
    if (o.t === 'gv') { this.tun.nearMsg(id, o); return; }
    if (o.t === 'gi') { const h = Number(o.h); if (h >= 0 && h <= 3) this.gws.set(id, h); else this.gws.delete(id); this._gwPick(); }
    else if (o.t === 'gs') { const l = (Array.isArray(o.l) ? o.l : []).filter((x) => /^tw1\/[\w/]{8,60}$/.test(x)).slice(0, 800); if (l.length && this.d.relay) this.gwSubs.set(id, new Set(l)); else this.gwSubs.delete(id); this._gwSync(); }
    else if (o.t === 'gp') { const b = body(); if (this.wan && this.gwSubs.has(id) && /^tw1\/[\w/]{8,60}$/.test(topic) && b.length < 40000 && this.mesh._canRelay(b.length)) this.wan.put(topic, b, !!o.q, Number.isInteger(o.n) ? o.n : -1); }
    else if (o.t === 'gr') { if (this.wan && this.wan.near.id === id && this.wan.near.up) { this.wan.near.n = Number.isInteger(o.n) && o.n >= 0 && o.n < 16 ? o.n : -1; this.wan.near.emit('msg', topic, body(), o.l !== 0); } }
    else if (o.t === 'fl') {
      const i = String(o.i || '').slice(0, 16), b = body(), h = Number(o.h); if (!i || this.flSeen.has(i) || b.length > 4000 || !/^tw1\/[in]\/\w{40}$/.test(topic)) return;
      if (topic === Wan.inboxOf(this.me)) { this.flSeen.set(i, 1); this._onRequest(b); } else if (this.d.phone && topic === phone.box(this.d.phone).topic) { this.flSeen.set(i, 1); this._onNumber(b); } else if (h > 1 && this.mesh._canRelay(b.length)) this._flood(topic, b, id, i, Math.min(h, 10) - 1);
    }
  }
  // ---- путь для файлов ----
  _way(a, x) {
    const r = this.reach(a); if (r === 0) return 'lan'; const p = this.pipes.get(a); if (p && p.on) { p.t = Date.now(); return 'pipe'; }      // прямой канал уже есть — сервер не нужен
    if (x && x.vm && r > 0 && r < WAN - 1) return 'hop';                         // голосовое маленькое: дойдёт и по цепочке устройств
    if (r !== WAN) return null;                                                 // по цепочке и через интернет соседа — только сообщения, голос и место
    // Через интернет — только прямой канал. Не вышло — пробуем снова через 2, 4, 8… и до 60 с; файл ждёт. Просьба открыть канал (pq) могла потеряться — повторяем через 5 с.
    const t = Date.now(); if (!p || (p.fail && t - p.fail > Math.min(60000, 1000 * 2 ** p.n)) || t - p.at > (this.me < a ? 30000 : 5000) && !p.fail) { this.pipes.set(a, { at: t, on: false, n: p ? p.n || 0 : 0 }); if (this.me < a) this.host.signal({ pipe: a, open: true }); else this._sendTo(a, { t: 'pq' }); }
    return null;
  }
  _fsend(a, j) { const p = this.pipes.get(a); if (p && p.on && this.reach(a) !== 0) { this.host.signal({ pipe: a, data: JSON.stringify(j) }); return true; } const r = this.reach(a), hop = r > 0 && r < WAN - 1; return j.t === 'fc' && r !== 0 && !hop ? false : this._sendTo(a, j); }
  /** Собеседник или мы только что вернулись в сеть: прежняя попытка соединиться напрямую бесполезна, начинаем новую сразу. */
  _pipeRetry(a, ms) { const p = this.pipes.get(a); if (p && !p.on && Date.now() - p.at > ms) { p.fail = 1; p.n = 1; } }
  _pipeEnd(a) { this.pipes.delete(a); this.host.signal({ pipe: a, close: true }); }
  /** Сеть компьютера изменилась или он проснулся: ничего не ждём, проверяем и восстанавливаем всё сразу. */
  netChanged() { if (!this.net) return; this.net.check(); if (this.wan) this.wan.kick(); for (const a of this.pipes.keys()) this._pipeRetry(a, 1500); this.mesh.refreshAll(); this.host.signal({ net: true }); }
  shutdown() { this.rc.close(false); this.stopNet(); this.store.flush(); }

  // ---- переписка ----
  /** Голосовое: in — пришло целиком, ok — дошло, fail — не дошло (отменено). x — запись о передаче. */
  _voiceEv(ev, a, x, f) {
    const v = x.vm, g = v.g ? this.d.groups[v.g] : null, key = g ? gkey(g.id) : a;
    if (ev === 'in') {
      if (v.g && !this.isMember(g, a)) return; const m = this._add(key, false, (g ? this.title(a, g) + ': ' : '') + '🎤 ' + this.ru('Голосовое', 'Voice message') + ' ' + dur(v.d), '', f, { i: v.i, by: a, vm: { d: v.d, l: v.l }, ...(v.re ? { re: v.re } : {}), ...(v.fw ? { fw: 1 } : {}) }); this._notify(key, m.x);
    } else { const m = (this.d.chats[key] || []).find((y) => y.m && y.i === v.i); if (m && m.vs !== 'ok') { m.vs = ev; this.store.touch(key); this.store.save(); } }
    this.push();
  }
  /** Цитата: на какое сообщение отвечают. */
  _quote(key, t) {
    const m = (this.d.chats[key] || []).find((x) => x.t === t); if (!m) return null; const g = key.startsWith('g:') ? this.d.groups[key.slice(2)] : null;
    return { i: m.i || '', n: m.m ? this.d.nick : this.title(m.by || key, g), x: place.short(this._bare(key, m), this.ru('Местоположение', 'Location')).slice(0, 120) };
  }
  /** Текст без «Имя: », которое в группе стоит перед чужими сообщениями. */
  _bare(key, m) { if (m.m || !key.startsWith('g:') || !m.by) return m.x; const p = this.title(m.by, this.d.groups[key.slice(2)]) + ': '; return m.x.startsWith(p) ? m.x.slice(p.length) : m.x.replace(/^[^:]{1,30}: /, ''); }
  sendVoice(key, data, d, l, re, ext, fw) {
    const g = key.startsWith('g:') ? this.d.groups[key.slice(2)] : null, to = this._fileTo(key), b = Buffer.from(data || []); if (!this.net || !this.files || !to.length || !b.length || b.length > VOICE_MAX) return false;
    const dir = path.join(this.dir, 'voice'), i = newId(), z = (x) => String(x).padStart(2, '0'), n = new Date(); fs.mkdirSync(dir, { recursive: true });
    const f = path.join(dir, `${this.ru('Голосовое', 'Voice')} ${n.getFullYear()}-${z(n.getMonth() + 1)}-${z(n.getDate())} ${z(n.getHours())}-${z(n.getMinutes())}-${z(n.getSeconds())} ${i.slice(0, 4)}.${ext === 'm4a' ? 'm4a' : 'webm'}`); fs.writeFileSync(f, b);
    const vm = { d: Math.min(600, Math.max(1, Math.round(d) || 1)), l: lang(l), i, ...(g ? { g: g.id } : {}), ...(re ? { re } : {}), ...(fw ? { fw: 1 } : {}) };
    this._add(key, true, '🎤 ' + this.ru('Голосовое', 'Voice message') + ' ' + dur(vm.d), '', f, { i, vm: { d: vm.d, l: vm.l }, vs: 'wait', ...(re ? { re } : {}), ...(fw ? { fw: 1 } : {}) });
    this.files.offer(f, to, vm); this.push(); return true;
  }
  /** Переслать сообщение в другие переписки. Кто его написал, не сообщаем. */
  forward(key, t, to) {
    const m = (this.d.chats[key] || []).find((x) => x.t === t); if (!m) return false; let ok = false;
    for (const k of [...new Set((to || []).map(String))].slice(0, 20)) {
      if (m.vm) { try { ok = this.sendVoice(k, fs.readFileSync(m.f), m.vm.d, m.vm.l, null, path.extname(m.f).slice(1), true) || ok; } catch (e) { /* файла уже нет */ } }
      else if (m.f) { const a = this._fileTo(k); if (a.length && this.files && fs.existsSync(m.f)) ok = this.files.offer(m.f, a) || ok; }
      else ok = this._text(k, this._bare(key, m), { fw: 1 }) || ok;
    }
    return ok;
  }
  /** Поиск по всей переписке (или по одной): свежее — первым. */
  search(q, key) {
    q = String(q || '').trim().toLowerCase(); if (q.length < 2) return []; const out = [];
    for (const [k, l] of Object.entries(this.d.chats)) if (!key || k === key) for (const m of l) if ([m.x, m.tx, m.tr && m.tr.x].some((x) => x && x.toLowerCase().includes(q))) out.push({ key: k, t: m.t, m: m.m, x: m.x, ...(m.tx ? { tx: m.tx } : {}) });
    return out.sort((a, b) => b.t - a.t).slice(0, 200);
  }
  /** Переписку увидели: сообщаем авторам, что прочитали. Просим не больше одного раза. */
  _read(key) {
    const l = this.d.chats[key] || [], by = new Map(); let ch = false;
    for (let n = l.length - 1, k = 0; n >= 0 && k < 1000; n--, k++) { const m = l[n]; if (m.m || !m.i) continue; if (m.r) break; m.r = 1; ch = true; const a = m.by || key; if (!by.has(a)) by.set(a, []); by.get(a).push(m.i); }
    if (!ch) return; this.store.touch(key); this.store.save(); if (!this.d.receipts) return;
    for (const [a, i] of by) for (let n = 0; n < i.length; n += 60) this._deliver(a, { t: 'rd', i: i.slice(n, n + 60), ...(key.startsWith('g:') ? { gid: key.slice(2) } : {}) });
  }
  _onRead(addr, g, o) {
    if (o.gid && !this.isMember(g, addr)) return; const key = g ? gkey(g.id) : addr, ids = new Set((Array.isArray(o.i) ? o.i : []).slice(0, 100).map(String)), l = this.d.chats[key] || [];
    for (let n = l.length - 1; n >= 0 && ids.size; n--) { const m = l[n]; if (!m.m || !ids.delete(m.i)) continue; if (g) { if (!(m.rd = m.rd || []).includes(addr)) m.rd.push(addr); } else m.rd = 1; }
    this.store.touch(key);
  }
  /** «Печатает…»: не чаще раза в 4 секунды и только тем, кто на связи. */
  _tell(key, v) {
    const t = Date.now(); if (!this.net || !this.d.receipts || t - (this.tyAt.get(key) || 0) < 4000) return; this.tyAt.set(key, t);
    const g = key.startsWith('g:') ? this.d.groups[key.slice(2)] : null; for (const a of g ? this.others(g) : [key]) if (this.reach(a) >= 0) this._sendTo(a, { t: 'ty', ...(v ? { v: 1 } : {}), ...(g ? { gid: g.id } : {}) });
  }
  _onTyping(addr, g, o) {
    if (o.gid && !this.isMember(g, addr)) return; const k = g ? gkey(g.id) : addr; if (!this.typing.has(k)) this.typing.set(k, new Map());
    this.typing.get(k).set(addr, { t: Date.now() + 6000, v: !!o.v }); setTimeout(() => this.push(), 6100).unref();
  }
  _quiet(key, addr) { const m = this.typing.get(key); if (m) m.delete(addr); }
  // ---- перевод: распознаёт и переводит телефон собеседника (на нём есть службы Google), компьютер только просит ----
  translate(key, t, to, from) {
    const m = (this.d.chats[key] || []).find((x) => x.t === t), g = key.startsWith('g:') ? this.d.groups[key.slice(2)] : null; if (!m || !this.net) return Promise.resolve({ err: 'no' });
    this.d.trTo = lang(to) || 'ru'; this.store.save(); const who = (g ? [...new Set([m.by, ...this.others(g)])] : [key]).filter((a) => a && a !== this.me && this.reach(a) >= 0); if (!who.length) return Promise.resolve({ err: 'off' });
    const again = !!(m.vm && lang(from) && from !== m.vm.l); if (again) { m.vm.l = from; m.tx = ''; } if (m.vm && !m.tx && !m.i) return Promise.resolve({ err: 'no' });      // язык записи указали другой — распознаём заново
    const ask = (a) => new Promise((done) => {
      const q = newId(), end = (r) => { clearTimeout(tm); this.trq.delete(q); done(r); }; let tm = setTimeout(() => end({ err: 'time' }), this.netOpts.trMs || 12000);
      this.trq.set(q, { a, end, wait: () => { clearTimeout(tm); tm = setTimeout(() => end({ err: 'time' }), 180000); } });
      this._sendTo(a, { t: 'tq', q, to: this.d.trTo, ...(m.vm && !m.tx ? { i: m.i, l: m.vm.l, ...(g ? { gid: g.id } : {}) } : { x: m.tx || this._bare(key, m) }) });
    });
    return (async () => {
      let last = { err: 'time' };
      for (const a of who.slice(0, 5)) { const r = await ask(a); if (r.x) { if (r.s) m.tx = r.s; m.tr = { l: this.d.trTo, x: r.x }; this.store.touch(key); this.store.save(); this.push(); return { ok: true }; } if (last.err === 'time' || r.err === 'ask') last = r; }
      return last;
    })();
  }
  _onTr(addr, o) {
    if (o.t === 'tq') { this._sendTo(addr, { t: 'tr', q: String(o.q || '').slice(0, 16), err: 'pc' }); return; }        // на компьютере служб Google нет
    const w = this.trq.get(String(o.q || '')); if (!w || w.a !== addr) return; if (o.w) { w.wait(); return; }
    w.end(o.x ? { x: String(o.x).slice(0, 8000), s: String(o.s || '').slice(0, 8000) } : { err: /^[a-z]{2,8}$/.test(o.err) ? o.err : 'no' });
  }
  // ---- блокировка PIN-кодом ----
  _pinHash(pin, s) { return crypto.scryptSync(String(pin), Buffer.from(s, 'hex'), 32).toString('hex'); }
  _pinWait() { const b = this.pinBad; return b.n < 5 ? 0 : Math.max(0, Math.ceil((b.t + Math.min(3600, 30 * 2 ** (b.n - 5)) * 1000 - Date.now()) / 1000)); }
  _pinOk(pin) {
    const p = this.d.pin; if (!p) return true; if (this._pinWait()) return false; const ok = crypto.timingSafeEqual(Buffer.from(this._pinHash(pin, p.s), 'hex'), Buffer.from(p.h, 'hex'));
    this.pinBad = this.d.pinBad = ok ? { n: 0, t: 0 } : { n: this.pinBad.n + 1, t: Date.now() }; this.store.save(); return ok;
  }
  setPin(old, pin) {
    if (!this._pinOk(old)) return false; if (!pin) this.d.pin = null; else { if (!/^\d{4,8}$/.test(pin)) return false; const s = crypto.randomBytes(16).toString('hex'); this.d.pin = { s, h: this._pinHash(pin, s) }; }
    this.locked = false; this.store.save(); this.push(); return true;
  }
  /** «Забыли PIN»: стереть на этом компьютере переписку, контакты и группы и снять блокировку. */
  resetAll() {
    for (const a of Object.keys(this.d.contacts)) { delete this.d.contacts[a]; if (this.mesh) this.mesh.forget(a); } Object.assign(this.d, { photos: {}, av: {}, names: {}, reqs: [], look: [], offers: [], wipes: [], pin: null, pinBad: null }); this.pinBad = { n: 0, t: 0 }; this.locked = false; this.photoVer++;
    this.rc.tick(); if (this.wan) this.wan.sync(); return this.cmd('clearAll', {});
  }
  _add(key, mine, x, mid, f, ex) {
    const c = (this.d.chats[key] = this.d.chats[key] || []); const m = { m: mine, x, t: Date.now() }; if (mid) m.mid = mid; if (f) m.f = f; if (ex) Object.assign(m, ex); const prev = c[c.length - 1]; if (prev && m.t <= prev.t) m.t = prev.t + 1;      // время — ещё и номер сообщения в переписке
    c.push(m); if (c.length > HISTORY) c.splice(0, c.length - HISTORY);
    if (!mine) this.unread[key] = (this.unread[key] || 0) + 1;
    this.store.save(); return m;
  }
  _notify(key, x) { if (this.locked) { this.host.notify('Talk Wi-Fi', this.ru('Новое сообщение', 'New message')); return; } this.host.notify(key.startsWith('g:') ? '👥 ' + ((this.d.groups[key.slice(2)] || {}).name || '') : this.title(key), place.short(String(x), this.ru('Местоположение', 'Location')).slice(0, 100)); }
  _wipeLocal(key) { delete this.d.chats[key]; delete this.unread[key]; this.d.calls = this.d.calls.filter((c) => c.key !== key); this.store.save(); this._shotsGc(); }
  /** Снимки, на которые больше не ссылается ни переписка, ни передача, удаляем. */
  _shotsGc() {
    for (const sub of ['shots', 'voice']) this._gc(path.join(this.dir, sub));
  }
  _gc(dir) {
    let l; try { l = fs.readdirSync(dir); } catch (e) { return; }
    const used = new Set([...Object.values(this.d.chats).flat().map((m) => m.f), ...Object.values(this.d.fo || {}).map((x) => x.file), ...Object.values(this.d.fi || {}).flatMap((x) => [x.out, x.out + '.part'])]); for (const f of l) if (!used.has(path.join(dir, f))) try { fs.unlinkSync(path.join(dir, f)); } catch (e) { /* занят */ }
  }
  /** Кому уйдёт файл из этого чата. */
  _fileTo(key) { const g = key.startsWith('g:') ? this.d.groups[key.slice(2)] : null; return (g ? this.others(g) : [key]).filter((x) => this.reach(x) >= 0 || (this.d.contacts[x] || {}).ek); }
  /** Важное сообщение: рядом — сразу; издалека или не в сети — «запечатанным» с подтверждением, чтобы оно не пропало. Возвращает true, id или ''. */
  _deliver(addr, j) {
    if (this.reach(addr) !== 0) { const mid = this._outboxAdd(addr, j); if (mid) return mid; }
    return this._sendTo(addr, j);
  }
  _sendTo(addr, j) { const id = this.targetFor(addr); if (!id) return j.t !== 'tv' && (SIGNAL.has(j.t) || j.t === 'ar') && !!this.mesh && this.mesh.tunJson(addr, j); this.net.send(id, j); return true; }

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
    const c = this.d.contacts[addr], t = o.t, relay = id.startsWith('m:'); if (NEAR.has(t)) { if (!relay) this._nearMsg(id, o); return; }
    if (c && c.implicit && relay && (!IMPLICIT_OK.has(t) || (t === 'ring' && !o.g))) return;   // «участник группы» издалека: только групповое общение
    if (t === 'qa') { const p = n.pubs.get(id); if (p) this._scanned(String(o.q || ''), p.toString('base64'), n.encPubs.get(id) || '', n.names.get(id) || '?'); return; }
    if (t === 'qo') { if (this.qTok.delete(addr) && c) { this._addedNote(c.name); this.push(); } return; }
    if (t === 'pf' || t === 'pfq' || t === 'pfd') { this._onProf(addr, o); return; }
    if (t === 'tv') { this.tun.farMsg(addr, o); return; }
    const mid = typeof o.mid === 'string' ? o.mid.slice(0, 32) : '', tracked = mid && ['chat', 'gm', 'g', 'fo', 'fn', 'fx', 'cd', 'rd'].includes(t);
    if (tracked) {
      if (this.d.seen.includes(mid)) { this._ackTo(addr, mid); return; }
      this.d.seen.push(mid); if (this.d.seen.length > 1000) this.d.seen.shift();
    }
    if ((t === 'ring' || t === 'up') && o.mem) this._tmpGroup(addr, o);                    // разговор превращают в групповой
    const g = Object.prototype.hasOwnProperty.call(this.d.groups, String(o.gid || o.g)) ? this.d.groups[String(o.gid || o.g)] : null;
    if (t === 'cd') { const ph = phone.norm(o.ph); if (c && !c.implicit && (!c.ph || c.pa)) { c.ph = ph; c.pa = true; } }
    else if (t === 'chat') { const x = String(o.x || '').slice(0, 2000); this._quiet(addr, addr); this._add(addr, false, x, '', '', extra(o, addr)); this._notify(addr, x); if (o.rk && typeof o.rk === 'object') this.rc.onChat(addr, o.rk); }
    else if (t === 'gm') { if (this.isMember(g, addr)) { const x = `${this.title(addr, g)}: ${String(o.x || '').slice(0, 2000)}`; this._quiet(gkey(g.id), addr); this._add(gkey(g.id), false, x, '', '', extra(o, addr)); this._notify(gkey(g.id), x); } }
    else if (t === 'rd') this._onRead(addr, g, o);
    else if (t === 'ty') this._onTyping(addr, g, o);
    else if (t === 'tq' || t === 'tr') { this._onTr(addr, o); return; }
    else if (t === 'rc') { this.rc.on(addr, o); return; }
    else if (t === 'du') { if (o.k === 'i') { this._sendTo(addr, { t: 'du', k: 'n', e: 'pc' }); this.host.notify(this.title(addr), this.ru('Зовёт в игру AR Дуэль. Она работает только на телефонах', 'Invites you to AR Duel. It works only on phones')); } this.host.signal({ duel: o, addr }); return; }      // игре нужна камера телефона
    else if (t === 'ar') { if (((c && !c.implicit) || !relay) && this.host.arena) this.host.arena(addr, this.title(addr), o); return; }      // игра «Штурм»: см. src/arena.js
    else if (t === 'g') this._onGroup(addr, o);
    else if (t === 'ack') { const k = String(o.mid || ''); const had = this.d.outbox.length; this.d.outbox = this.d.outbox.filter((x) => x.m !== k); if (had !== this.d.outbox.length) { this.d.acked.push(k); if (this.d.acked.length > 500) this.d.acked.shift(); } this.store.save(); }
    else if (t === 'wipe') {                                              // собеседник просит удалить переписку у обоих
      if ((c && !c.implicit) || (!relay && this.trust.get(n.names.get(id) || ''))) { this._wipeLocal(addr); n.send(id, { t: 'wok' }); this.host.notify('Talk Wi-Fi', this.ru('Собеседник удалил переписку с вами', 'Your contact deleted the conversation')); }
    } else if (t === 'wok') { this.d.wipes = this.d.wipes.filter((a) => a !== addr); this.store.save(); }
    else if (SIGNAL.has(t)) {
      if (t === 'gj' || t === 'gl' || t === 'up' || (t === 'ring' && o.g)) { if (!this.isMember(g, addr) || (t === 'ring' && !o.r && !o.w && relay && !g.tmp)) return; }
      this.host.signal({ id, addr, name: this.title(addr, g), gid: g ? g.id : null, gname: g ? this.gtitle(g) : '', tmp: !!(g && g.tmp), key: g ? gkey(g.id) : addr, obj: o, ...(t === 'ring' && !g && o.rc && this.rc.auto(addr) ? { grant: true } : {}) });
      if (t === 'ring' && !(o.rc && !g && this.rc.auto(addr))) this.host.notify(g ? '👥 ' + this.gtitle(g) : this.title(addr), this.ru('Входящий звонок', 'Incoming call'), true);
    } else if (t === 'fo') {
      const f = String(o.f || '').slice(0, 16), size = Number(o.s);
      if (!f || this.offers.some((x) => x.addr === addr && x.f === f) || this.files.known(addr, f)) { /* повтор */ }
      else if (o.v !== 2) { n.send(id, { t: 'fn', f }); this._add(addr, false, '⚠ 📎 ' + String(o.n || '').slice(0, 80) + this.ru(': у собеседника старая версия программы, ему нужно обновиться', ': the sender must update the app')); }
      else if (!(size > 0 && size <= 4 * 1024 ** 3) || this.offers.length >= 20) this.files.reject(addr, f);
      else if (o.vm && size <= VOICE_MAX && (!relay || (c && !c.implicit) || (o.vm.g && this.isMember(this.d.groups[String(o.vm.g)], addr)))) { this._quiet(o.vm.g ? gkey(String(o.vm.g)) : addr, addr); this.files.accept(addr, f, String(o.n || 'voice.m4a').slice(0, 80), size, { d: Math.min(600, Math.max(1, Math.round(Number(o.vm.d)) || 1)), l: lang(o.vm.l), ...(o.vm.g ? { g: String(o.vm.g).slice(0, 16) } : {}), ...extra(o.vm, addr) }); }      // голосовое принимаем без вопроса
      else { this.offers.push({ addr, f, name: String(o.n || 'file').slice(0, 80), size }); this.host.notify(this.title(addr), '📎 ' + String(o.n || '').slice(0, 80)); }
    } else if (FILE.has(t)) { if (t === 'fx') this.d.offers = this.offers.filter((x) => !(x.addr === addr && x.f === o.f)); this.files.handle(addr, o); if (t === 'fc' || t === 'fa') return; }
    else if (t === 'pq') { const p = this.pipes.get(addr); if (this.me < addr && !(p && (p.on || Date.now() - p.at < 8000))) { this.pipes.set(addr, { at: Date.now(), on: false }); this.host.signal({ pipe: addr, open: true }); } return; }
    else if (PIPE.has(t)) { if (!this.pipes.has(addr)) this.pipes.set(addr, { at: Date.now(), on: false }); this.host.signal({ pipe: addr, obj: o }); return; }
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
    this.d.contacts[addr] = { ...(old || {}), addr, pub: pub.toString('base64'), ek: String(ek || '').slice(0, 200) || (old && old.ek) || '', name: cleanName(name) || (old && old.name) || '?', implicit, nk: (old && old.nk) || cleanName(name) || '' };
    if (!implicit && this.net) this.net.recheck();
    this.d.reqs = this.d.reqs.filter((x) => implicit || x.a !== addr); if (old) Object.assign(this.d.contacts[addr], { w: old.w, rq: old.rq, ph: old.ph, pa: old.pa });
    this.store.save(); if (this.mesh) { if (this.wan) this.wan.sync(); this.mesh.pump(addr); this.mesh.refresh(); if (!implicit) this._requests(addr); } return true;
  }
  _text(key, text, ex = {}) {
    const x = String(text || '').trim().slice(0, 2000); if (!this.net || !x) return false; const i = newId(), w = { i, ...(ex.re ? { re: ex.re } : {}), ...(ex.fw ? { fw: 1 } : {}) };
    if (key.startsWith('g:')) {
      const g = this.d.groups[key.slice(2)]; if (!g) return false;
      for (const a of this.others(g)) this._deliver(a, { t: 'gm', gid: g.id, x, ...w });
      this._add(key, true, x, '', '', w);
    } else { const rk = ex.rk || this.rc.mark(key, x), ok = this._deliver(key, { t: 'chat', x, ...w, ...(rk ? { rk } : {}) }); if (!ok) return false; this._add(key, true, x, typeof ok === 'string' ? ok : '', '', w); }
    this.tyAt.delete(key);
    this.push(); return true;
  }
  /** Команды от окна. */
  cmd(name, a) {
    const n = this.net; if (this.locked && !WHEN_LOCKED.has(name)) return false;
    switch (name) {
      case 'state': return this.snapshot();
      case 'start': this.start(a.nick); return true;
      case 'stop': this.d.auto = false; this.direct.stop().then(() => { this.direct.on = this.d.direct !== false; }); this.stopNet(); if (this.host.power) this.host.power(); this.store.save(); this.push(); return true;
      case 'lang': this.d.lang = a.lang === 'en' ? 'en' : 'ru'; this.store.save(); this.push(); return true;
      case 'refresh': if (n) { this.direct.kick(); n.refresh(); if (this.wan) this.wan.kick(); this.host.signal({ net: true }); this.mesh.refreshAll(); this.d.outbox.forEach((o) => this._attempt(o)); this._retryWipes(); } return true;
      case 'verify': { const v = this.verifyQ.shift(); if (v && n) { if (a.accept) n.accept(v.id, !!a.remember); else n.reject(v.id); } this.push(); return true; }
      case 'retrust': { const nk = this.alertNick; this.alertNick = null; if (nk) this.trust.forget(nk); if (n) n.refresh(); this.push(); return true; }      // «он переустановил программу»: забыть старый ключ и сверить код заново
      case 'dismissAlert': this.alertNick = null; this.push(); return true;
      case 'send': if (n && a.obj && SIGNAL.has(a.obj.t)) n.send(String(a.id), a.obj); return true;       // только служебные сообщения звонка
      case 'wake': { if (!n) return false; const ad = String(a.addr || ''); n.wake(String(a.id || ''), ad.slice(0, 8)); if (ad) { this.mesh._wrq(ad); this.mesh.refreshAll(); } return true; }      // позвать в разговор того, кто рядом, но ещё не подключён
      case 'arena': if (this.host.arenaOpen) { if (a.no) this.host.arenaNo(); else this.host.arenaOpen(!!a.join, Array.isArray(a.call) ? a.call.slice(0, 8).map(String) : [], a.link && typeof a.link === 'object' ? { a: String(a.link.a || ''), h: String(a.link.h || ''), g: String(a.link.g || '') } : null); } return true;
      case 'door': return this.d.inet ? require('./upnp').map(a.port | 0).catch(() => '') : '';
      case 'sendAddr': if (n && a.obj && (SIGNAL.has(a.obj.t) || a.obj.t === 'du' || a.obj.t === 'ar')) return this._sendTo(String(a.addr), a.obj); return false;
      case 'voice': if (n) { const b = Buffer.from(a.data); if (b.length <= 2000) for (const x of (a.addrs || []).slice(0, 20)) { const id = this.directId(x); if (id) n.sendBin(id, Buffer.concat([Buffer.from([0x41]), b])); else this.mesh.sendAudio(x, b); } } return true;
      case 'chat': return this._text(String(a.addr), a.text, { re: a.re ? this._quote(String(a.addr), a.re) : null });
      case 'sendVoice': return this.sendVoice(String(a.key), a.data, a.d, a.l, a.re ? this._quote(String(a.key), a.re) : null, a.ext);
      case 'forward': return this.forward(String(a.key), a.t, a.to);
      case 'search': return this.search(a.q, a.key ? String(a.key) : '');
      case 'goto': { const k = String(a.key), l = this.d.chats[k] || [], n0 = l.findIndex((m) => (a.i ? m.i === a.i : m.t === a.t)); if (n0 < 0) return false; this.shown = { key: k, n: Math.max(200, l.length - n0 + 50) }; this.push(); return l[n0].t; }
      case 'typing': this._tell(String(a.key), !!a.v); return true;
      case 'translate': return this.translate(String(a.key), a.t, a.to, a.from);
      case 'myLang': this.d.myLang = lang(a.l); this.store.save(); this.push(); return true;
      case 'openTr': { const m = (this.d.chats[String(a.key)] || []).find((x) => x.t === a.t), x = m && (m.tx || (m.vm ? '' : this._bare(String(a.key), m))); if (!x || !this.host.openUrl) return false; this.host.openUrl('https://translate.google.com/?sl=auto&tl=' + (lang(a.to) || 'ru') + '&op=translate&text=' + encodeURIComponent(x.slice(0, 1500))); return true; }
      case 'theme': if (THEMES.includes(a.theme)) { this.d.theme = a.theme; this.store.save(); this.push(); } return true;
      case 'receipts': this.d.receipts = !!a.on; this.store.save(); this.push(); return true;
      case 'setPin': return this.setPin(a.old, a.pin);
      case 'lockMin': if ([0, 1, 5, 15, 60].includes(a.min)) { this.d.lockMin = a.min; this.store.save(); this.push(); } return true;
      case 'lock': if (this.d.pin && !this.locked) { this.locked = true; this.push(); } return true;
      case 'unlock': { const ok = this._pinOk(a.pin); if (ok) this.locked = false; this.push(); return ok; }
      case 'resetAll': return this.resetAll();
      case 'sendShot': {                                                       // снимок с камеры: байты как их отдала камера
        const to = this._fileTo(String(a.key)), b = Buffer.from(a.data || []), ext = a.ext === 'png' ? 'png' : 'jpg'; if (!n || !to.length || !this.files || !b.length || b.length > 64 << 20) return false;
        const d = new Date(), z = (x) => String(x).padStart(2, '0'), dir = path.join(this.dir, 'shots'); fs.mkdirSync(dir, { recursive: true });
        const f = path.join(dir, `${this.ru('Фото', 'Photo')} ${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())} ${z(d.getHours())}-${z(d.getMinutes())}-${z(d.getSeconds())}.${ext}`); fs.writeFileSync(f, b); return this.files.offer(f, to);
      }
      case 'locate': return this.host.locate ? this.host.locate() : { err: 'unknown' };
      case 'sendPlace': { const x = place.text(Number(a.lat), Number(a.lon), Number(a.acc)); return x ? this.cmd('chat', { addr: a.key, text: x }) : false; }
      case 'openMap': { const u = place.url(Number(a.lat), Number(a.lon)); if (!u || !this.host.openUrl) return false; this.host.openUrl(u); return true; }        // адрес собираем сами из чисел, чужую ссылку не открываем
      case 'locSettings': if (this.host.openUrl) this.host.openUrl('ms-settings:privacy-location'); return true;
      case 'openMsg': { const m = (this.d.chats[String(a.key)] || []).find((x) => x.t === a.t && x.f); if (!m || !this.host.openFile || !fs.existsSync(m.f)) return false; this.host.openFile(m.f, IMG.test(m.f)); return true; }
      case 'older': { const k = String(a.key); this.shown = { key: k, n: (this.shown.key === k ? this.shown.n : 200) + 300 }; this.push(); return true; }
      case 'read': if (this.shown.key !== a.key) this.shown = { key: '', n: 200 }; this._read(String(a.key)); if (this.unread[a.key]) { delete this.unread[a.key]; this.push(); } return true;
      case 'createGroup': return this.createGroup(a.name, a.sel);
      case 'callGroup': return this.callGroup(a.gid ? String(a.gid) : '', a.sel);
      case 'tmpEnd': { const g = this.d.groups[String(a.gid)]; if (g && g.tmp) { delete this.d.groups[g.id]; this.push(); } return true; }
      case 'deleteGroup': delete this.d.groups[a.gid]; this._wipeLocal(gkey(a.gid)); this.push(); return true;
      case 'logCall': this.d.calls.unshift({ key: String(a.key), name: cleanName(a.name), dir: String(a.dir), mode: String(a.mode), t: Number(a.t), dur: Number(a.dur) || 0 }); this.d.calls.length = Math.min(this.d.calls.length, 200); this.store.save(); this.push(); return true;
      case 'deleteCall': this.d.calls = this.d.calls.filter((c) => c.t !== a.t); this.store.save(); this.push(); return true;
      case 'clearCalls': this.d.calls = []; this.store.save(); this.push(); return true;
      case 'pickFile': {
        const to = this._fileTo(String(a.key));
        if (!n || !to.length || !this.host.pickFile) return false;
        return Promise.resolve(this.host.pickFile()).then((f) => (f && this.files ? this.files.offer(f, to) : false));
      }
      case 'dropFiles': {                                  // перетащили мышью: пути даёт только прослойка окна, страница подставить их не может
        const to = this._fileTo(String(a.key)); if (!n || !to.length || !this.files || !Array.isArray(a.paths)) return false;
        return a.paths.slice(0, 50).map((f) => this.files.offer(String(f), to)).some(Boolean);
      }
      case 'offer': { const o = this.offers.shift(); if (o && this.files) { if (a.accept) this.files.accept(o.addr, o.f, o.name, o.size); else this.files.reject(o.addr, o.f); } this.store.save(); this.push(); return true; }
      case 'fileCancel': if (this.files) this.files.cancel(String(a.key)); return true;
      case 'request': { const r = this.d.reqs.shift(); if (r) { if (r.found) this.d.look = this.d.look.filter((l) => l.ph !== r.ph); if (a.accept) { this.addContact(r.k, r.n, r.e); const c = this.d.contacts[r.a]; if (c && r.ph) { c.ph = r.ph; c.pa = !r.found; } this._sendCard(r.a, r.e); if (r.found && r.call) this.dialing = { addr: r.a, mode: r.call, until: Date.now() + 60000 }; } else { this.d.noreq.push(r.a); if (this.d.noreq.length > 200) this.d.noreq.shift(); } } this.store.save(); this.push(); return true; }
      case 'setPhone': return this.setPhone(String(a.text || '').trim());
      case 'dial': return this.dial(String(a.text || ''), a.mode);
      case 'lookEnd': this.d.look = this.d.look.filter((l) => l.ph !== a.ph); this.store.save(); this.push(); return true;
      case 'direct': this.d.direct = !!a.on; this.direct.set(!!a.on); this.store.save(); this.push(); return true;
      case 'srvv': this.d.srvv = !!a.on; this.store.save(); this.push(); return true;
      case 'inet': this.d.inet = !!a.on; if (n) { if (a.on) this._wanStart(); else this._wanStop(); } this.store.save(); this.push(); return true;
      case 'netChanged': this.netChanged(); return true;
      case 'pipe': { const x = String(a.addr), p = this.pipes.get(x); if (n && x.startsWith('v:')) { this.tun.local(x.slice(2), a); return true; } if (!n || !p) return false;                      // окно сообщает о прямом канале
        if (a.obj && PIPE.has(a.obj.t)) return this._sendTo(x, a.obj); if (typeof a.data === 'string') { this._safe(() => { const o = JSON.parse(a.data); if (FILE.has(o.t) || o.t === 'rc' || o.t === 'du') this._onMsg('m:' + x, o); }); return true; }
        if (!a.on && p.on) this.pipes.delete(x); else { p.on = !!a.on; p.t = Date.now(); if (p.on) { p.n = 0; p.fail = 0; } else { p.n = (p.n || 0) + 1; p.fail = p.t; } } return true; }      // работал и оборвался — прокладываем заново сразу
      case 'tun': if (n) for (const x of (a.addrs || []).slice(0, 20)) if (this.d.contacts[x]) this.tun.need(x); return true;      // с кем сейчас говорим голосом через интернет
      case 'full': if (this.host.full) this.host.full(!!a.on); return true;
      case 'screens': return this.host.screens ? this.host.screens() : [];
      case 'pickScreen': return this.host.pickScreen ? this.host.pickScreen(String(a.id || ''), !!a.mute) || true : true;
      // управление устройством: предложить доступ, пароль, отозвать; подключиться, если нам его открыли
      case 'rcOffer': return n ? this.rc.propose(String(a.addr), a.pass, Number(a.hours), !!a.adm) : { err: 'off' };
      case 'rcSendPass': return this.rc.sendPass(); case 'rcCancel': return this.rc.cancel(); case 'rcRevoke': return this.rc.revoke(String(a.addr)); case 'rcStop': return this.rc.stop(true);
      case 'rcEnter': return this.rc.enter(a.pass); case 'rcDecline': return this.rc.decline(); case 'rcGo': return this.rc.go(String(a.addr)); case 'rcLeave': return this.rc.leave(); case 'rcForget': return this.rc.forget(String(a.addr));
      case 'rcSession': return this.rc.session(String(a.addr), !!a.on); case 'rcShare': this.host.signal({ rc: 'go', addr: String(a.addr) }); return true;
      case 'rcClip': return this.rc.ctl && this.host.remote && this.host.remote.clip ? this.host.remote.clip() : ''; case 'rcWin': if (this.host.remote && this.host.remote.win) this.host.remote.win(!!a.on); return true;
      case 'rcInput': return this.rc.input(a.e); case 'rcMon': return this.rc.mon();
      case 'inCall': this.talking = !!a.on; if (this.host.power) this.host.power(!!a.on, !!(a.on && a.video)); return true;
      case 'noSleep': this.d.noSleep = !!a.on; if (this.host.power) this.host.power(); this.store.save(); this.push(); return true;
      case 'ringEnd': if (this.host.ringEnd) this.host.ringEnd(); return true;
      case 'openFolder': if (this.host.openFolder) this.host.openFolder(this.downloads); return true;
      case 'qrShow': return this.qrShow(!!a.fresh);
      case 'addContactById': {
        try { const j = JSON.parse(Buffer.from(String(a.text).trim().replace(/^tw1:/, ''), 'base64url').toString('utf8')); const ad = Ident.addr(Buffer.from(String(j.k), 'base64')), q = typeof j.q === 'string' && /^[\w-]{8,24}$/.test(j.q) && ad !== this.me ? j.q : ''; if (q) this.qTok.set(ad, { q, t: Date.now(), at: 0 }); const ok = this.addContact(j.k, j.n, j.e); if (q) this._qrTell(true); this.push(); return ok; }
        catch (e) { return false; }
      }
      case 'addContactNearby': { const p = n && n.pubs.get(a.id); if (!p) return false; const ok = this.addContact(p.toString('base64'), n.names.get(a.id), n.encPubs.get(a.id)); this.push(); return ok; }
      case 'renameContact': { const c = this.d.contacts[a.addr]; if (c) { if (a.phone !== undefined) { const ph = a.phone ? phone.norm(a.phone, this.d.phone) : ''; if (a.phone && !ph) return false; if (ph !== (c.ph || '')) { c.ph = ph; c.pa = false; } } c.name = cleanName(a.name) || c.name; this.store.save(); this.push(); } return true; }
      case 'deleteContact':
        if (this.d.contacts[a.addr] && this.d.chats[a.addr]) this.d.names[a.addr] = this.d.contacts[a.addr].name; delete this.d.contacts[a.addr]; delete this.d.photos[a.addr]; delete this.d.av[a.addr]; this.photoVer++; this.d.outbox = this.d.outbox.filter((o) => o.d !== a.addr); this.d.wipes = this.d.wipes.filter((x) => x !== a.addr);
        this.d.noreq.push(a.addr); if (this.mesh) this.mesh.forget(a.addr); if (this.wan) this.wan.sync(); this.store.save(); this.push(); return true;
      case 'photos': { const p = {}, j = (d) => 'data:image/jpeg;base64,' + d; for (const [k, v] of Object.entries(this.d.av)) p[k] = j(v.d); if (this.d.myAv.d) p[this.me] = j(this.d.myAv.d); return { ...p, ...this.d.photos }; }      // фото, выбранное вами для контакта, важнее его аватарки
      case 'setNick': return this.setNick(a.nick);
      case 'setMyAvatar': return this.setMyAvatar(a.data);
      case 'fw': this.d.fwAsk = false; if (!a.allow) this.d.fwNo = String(this.version || ''); this.store.save(); this.push(); if (a.allow && this.host.allowFirewall) this.host.allowFirewall(); return true;
      case 'setPhoto':
        if (!this.d.contacts[a.addr]) return false;
        if (a.data) { if (!/^data:image\/jpeg;base64,[A-Za-z0-9+/=]{1,200000}$/.test(a.data)) return false; this.d.photos[a.addr] = a.data; } else delete this.d.photos[a.addr];
        this.photoVer++; this.store.save(); this.push(); return true;
      case 'wipe': {
        const key = String(a.addr);
        if (a.both && !key.startsWith('g:')) { if (this.d.contacts[key] && !this.d.wipes.includes(key)) this.d.wipes.push(key); this._sendWipe(key); }
        this._wipeLocal(key); this.push(); return true;
      }
      case 'clearAll': this.d.chats = {}; this._shotsGc(); this.d.groups = {}; this.d.calls = []; this.d.outbox = []; this.d.acked = []; this.unread = {}; this.store.save(); this.push(); return true;
      case 'forgetTrust': this.trust.forget(String(a.nick)); this.push(); return true;
      case 'relay': this.d.relay = !!a.on; if (this.mesh) { this.mesh.relay = this.net.relay = this.d.relay; this._gwTell(); } this.store.save(); this.push(); return true;
      case 'autostart': this.d.autostart = !!a.on; if (this.host.setAutostart) this.host.setAutostart(this.d.autostart); this.store.save(); this.push(); return true;
      case 'updateApp': if (this.updater) this.updater.start(); return true;
      case 'refreshPin': this.push(); return true;
      case 'copyText': this.host.copy(String(a.text || '').slice(0, 20000)); return true;
      case 'copyId': this.host.copy(this.myId()); return true;
      default: return false;
    }
  }
}
module.exports = { Controller, cleanNick };
