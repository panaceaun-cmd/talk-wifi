'use strict';
// Логика связи: подключение, сверка кода, проверка «паспорта», шифрованные сообщения. Соответствует Net.kt в Android-версии.
const crypto = require('crypto');
const { EventEmitter } = require('events');
const { Lan } = require('./lan');
const { Secure } = require('./secure');
const { Ident } = require('./ident');

const clean = (s) => String(s || '').replace(/[\u0000-\u001f\u007f]/g, '').slice(0, 20) || '?';

class Net extends EventEmitter {
  constructor(ident, trust, nick, opts = {}) {
    super();
    this.ident = ident; this.trust = trust; this.nick = nick;
    // номер запуска + начало адреса: контакты узнают друг друга ещё до соединения (подлинность потом доказывает ключ)
    this.myId = opts.myId || crypto.randomBytes(4).toString('hex') + Ident.addr(ident.pub()).slice(0, 8);
    // tokFor, scanned — метка из QR-кода: какую показать этому устройству; годится ли присланная
    this.mine = opts.mine || (() => []); this.okd = new Set(); this.tokFor = opts.tokFor || (() => ''); this.scanned = opts.scanned || (() => false); this.pendAt = new Map();      // адреса контактов; кому пользователь подтвердил код; когда начали подключаться
    this.names = new Map(); this.connected = new Set(); this.pending = new Set();
    this.sess = new Map(); this.pubs = new Map(); this.encPubs = new Map(); this.rejected = new Set(); this.linkAddr = new Map();
    this.lanWait = new Set(); this.heldId = new Map(); this.remember = new Set(); this.hits = new Map();
    this.routeJson = () => {};                                  // отправка «через сеть» (id вида m:адрес)
    this.firstSeen = new Map(); this.fails = new Map(); this.failAt = new Map();
    this.via = new Map(); this.tnames = new Map(); this.tunneled = new Set(); this.viaAddrs = new Set(); this.relay = true; this.beats = 0;   // знакомство через общего собеседника
    this.lastRx = new Map(); this.hbMs = opts.hbMs || 5000;
    this.forceUntil = 0; this.timers = new Set();
    this.lan = new Lan(this.myId, nick, opts);
    const l = this.lan;
    l.on('found', (id, nm, uid) => {
      if (!this.tunneled.has(uid) || this.connected.has(id)) { this.names.set(id, clean(nm)); if (!this.firstSeen.has(id)) this.firstSeen.set(id, Date.now()); }
      this._try(id, uid); this.emit('change');
    });
    l.on('lost', (id) => { if (!this.connected.has(id) && !l.isLinked(id)) this.names.delete(id); this.emit('change'); });
    l.on('failed', (id) => { this.pending.delete(id); this.fails.set(id, (this.fails.get(id) || 0) + 1); this.failAt.set(id, Date.now()); this._tryTunnel(id.slice(2)); });
    l.on('linked', (id, nm) => {
      this.pending.delete(id); this.fails.delete(id); this.failAt.delete(id);
      if (this.rejected.has(id)) { l.disconnect(id); return; }          // пользователь отказал этому устройству: не спрашиваем снова до «Обновить связь»
      this.names.set(id, clean(nm)); this.emit('unverify', id);
      this.connected.delete(id); this.sess.delete(id); this.lanWait.delete(id); this.heldId.delete(id);
      this._session(id);
      this._expire(id);
      this.emit('change');
    });
    l.on('data', (id, b) => this._onBytes(id, b));
    l.on('closed', (id) => this._dropped(id));
  }
  _later(ms, f) { const t = setTimeout(() => { this.timers.delete(t); f(); }, ms); this.timers.add(t); }
  /** Нет ключей за 20 с — обрываем; ключи есть, но код ещё сверяют люди — даём 2 минуты. */
  _expire(id) {
    const s = this.sess.get(id);
    this._later(20000, () => { if (this.sess.get(id) === s && !s.ready) this._close(id); });
    this._later(120000, () => { if (this.sess.get(id) === s && !this.connected.has(id) && !this.lanWait.has(id)) this._close(id); });
  }
  /** Начало адреса устройства, если его программа уже сообщает его. */
  _tag(id) { const u = id.slice(2); return u.length === 16 ? u.slice(8) : ''; }
  /** Можно ли подключаться без сверки кода: это контакт или запомненное устройство (ключ всё равно проверяется в _auth). */
  _free(id) {
    const g = this._tag(id), known = this.trust.get(this._name(id)); if (!g) return !!known;
    return this.mine().some((a) => a.startsWith(g)) || Object.values(this.trust.all()).some((f) => f.slice(0, 8).toLowerCase() === g);
  }
  /** Сменить ник на ходу. */
  rename(nick) { this.nick = nick; this.lan.nick = nick; this.lan._sendBeacon(); for (const id of this.connected) if (!id.startsWith('m:')) this.send(id, { t: 'hb', n: nick }); }
  /** Подключить того, кто рядом, прямо сейчас: забыть отказ и неудачи, не ждать очереди. tag — начало адреса контакта. */
  wake(id, tag) {
    const t = Date.now(); this.forceUntil = Math.max(this.forceUntil || 0, t + 20000);
    for (const k of this.lan.known()) { const i = 'L:' + k.i; if (i !== id && !(tag && this._tag(i) === tag)) continue; this.rejected.delete(i); this.fails.delete(i); this.failAt.delete(i); this._try(i, k.i); }
    this.lan._sendBeacon(); this.lan.sweep();
  }
  _name(id) { return this.names.get(id) || this.tnames.get(id) || ''; }
  _close(id) { if (!id.startsWith('T:')) { this.lan.disconnect(id); return; } if (this.sess.has(id)) this._raw(id, { t: 'x' }); this._dropTunnel(id); }
  _dropTunnel(id) { const was = this.sess.delete(id); this.remember.delete(id); this.lanWait.delete(id); this.heldId.delete(id); if (was) this.emit('unverify', id); }
  /** Обычно подключается тот, чей номер меньше; если за 3 секунды не вышло — пробует и второй (бывает, что один не слышит другого). */
  _try(id, uid) {
    const t = Date.now(), n = this.fails.get(id) || 0;
    if (this.pending.has(id) && t - (this.pendAt.get(id) || 0) > 15000) this.pending.delete(id);      // зависло — пробуем снова
    if (this.connected.has(id) || this.pending.has(id) || this.lan.isLinked(id) || this.rejected.has(id) || t - (this.failAt.get(id) || 0) < Math.min(4000 * n, 30000)) return;
    if (this.myId < uid || t < this.forceUntil || t - (this.firstSeen.get(id) || t) > 3000) { this.pending.add(id); this.pendAt.set(id, t); this.lan.connect(id); }
  }
  /** Напрямую не пускает роутер, но есть общий собеседник: сверяем код и обмениваемся ключами через него. */
  _tryTunnel(uid) {
    const x = this.via.get(uid), id = 'T:' + uid;
    if (!x || !this.connected.has(x) || (this.fails.get('L:' + uid) || 0) < 2 || this.rejected.has('L:' + uid) || this.tunneled.has(uid) || this.sess.has(id) || this.lan.isLinked('L:' + uid)) return;
    this._session(id); this._expire(id);
  }
  /** Рассказать проверенным собеседникам, кого ещё видно в этой сети: так телефоны узнают друг о друге через компьютер. */
  _gossip() {
    const direct = [...this.connected].filter((x) => x.startsWith('L:')); if (!direct.length) return;
    const l = this.lan.known().slice(0, 30).map((k) => ({ ...k, c: direct.includes('L:' + k.i) ? 1 : 0 })); for (const id of direct) this.send(id, { t: 'lp', l });
  }
  _onGossip(id, j) {
    for (const o of (Array.isArray(j.l) ? j.l : []).slice(0, 30)) {
      const u = String((o && o.i) || ''); if (!u || u === this.myId || u.length > 16) continue;
      this.tnames.set('T:' + u, clean(o.n)); if (o.c === 1) this.via.set(u, id); else if (this.via.get(u) === id) this.via.delete(u);
      this.lan.hint(u, clean(o.n), String(o.a), Number(o.p));
    }
  }
  /** Кадр знакомства через соседа: либо нам, либо передать дальше (только между нашими прямыми собеседниками). */
  _onTunnel(id, j) {
    const d = String(j.d || ''); if (!d || d.length > 4000) return;
    if (j.to !== undefined) { const to = 'L:' + String(j.to).slice(0, 16); if (this.relay && this.connected.has(to) && to !== id) this.send(to, { t: 'tn', from: id.slice(2), n: this.names.get(id) || '?', d }); return; }
    const u = String(j.from || '').slice(0, 16); if (!u || u === this.myId || this.rejected.has('L:' + u) || this.tunneled.has(u)) return;
    this.via.set(u, id); this.tnames.set('T:' + u, clean(j.n)); this._onBytes('T:' + u, Buffer.from(d, 'base64'));
  }
  start() { this.lan.start(); this.hb = setInterval(() => this._beat(), this.hbMs); }
  /** Проверка, что связь жива: обрыв Wi-Fi не закрывает TCP сам. Молчит дольше 4 интервалов — рвём и подключаемся заново. */
  _beat() {
    const now = Date.now(); if (this.beats++ % 2 === 0) this._gossip();
    for (const k of this.lan.known()) this._try('L:' + k.i, k.i);
    for (const u of [...this.via.keys()]) this._tryTunnel(u);
    for (const id of [...this.connected]) {
      if (id.startsWith('m:')) continue;
      this.send(id, { t: 'hb' });
      const last = this.lastRx.get(id); if (last && now - last > this.hbMs * 4) this.lan.disconnect(id);      // только если собеседник умеет «hb»
    }
  }
  /** Сеть сменилась: за полтора интервала проверяем все связи, мёртвые рвём и сразу ищем заново. */
  check() {
    const t = Date.now(); for (const id of this.connected) if (!id.startsWith('m:')) this.send(id, { t: 'hb' });
    this._later(this.hbMs * 1.5, () => { for (const id of [...this.connected]) if (!id.startsWith('m:') && this.lastRx.has(id) && this.lastRx.get(id) < t) this.lan.disconnect(id); });
    this.fails.clear(); this.failAt.clear(); this.lan.refresh();
  }
  stop() { clearInterval(this.hb); this.timers.forEach(clearTimeout); this.lan.stop(); this.sess.clear(); this.connected.clear(); }
  /** «Обновить связь»: забыть устаревший список, закрыть зависшие подключения, заново искать и дать подключиться любой стороне. */
  refresh() {
    this.forceUntil = Date.now() + 20000; this.pending.clear(); this.rejected.clear(); this.fails.clear(); this.failAt.clear();
    for (const [id, s] of [...this.sess]) if (!s.ready) { this._close(id); this.sess.delete(id); this.remember.delete(id); }
    for (const id of [...this.names.keys()]) if (!this.connected.has(id) && !this.sess.has(id)) this.names.delete(id);
    this.lan.refresh(); this.emit('change');
  }

  _flood(id) {
    const now = Date.now(); const q = (this.hits.get(id) || []).filter((t) => now - t <= 1000); q.push(now); this.hits.set(id, q);
    return q.length > 1200;                                   // передача файла и звонки через сеть дают сотни пакетов в секунду
  }
  _raw(id, obj) { if (id.startsWith('T:')) { const x = this.via.get(id.slice(2)); if (x) this.send(x, { t: 'tn', to: id.slice(2), d: Buffer.from(JSON.stringify(obj)).toString('base64') }); return; } this.lan.send(id, Buffer.from(JSON.stringify(obj))); }
  _session(id) {
    let s = this.sess.get(id); if (!s) { s = new Secure(); this.sess.set(id, s); }
    if (!s.kSent) { s.kSent = true; this._raw(id, { t: 'k', p: s.publicKey() }); }
    return s;
  }
  _sendId(id, s) {
    this.send(id, { t: 'id', k: this.ident.pub().toString('base64'), e: this.ident.encPubB64(), sig: this.ident.sign(s.signData()).toString('base64'), ...(this.tokFor(this._tag(id)) ? { q: this.tokFor(this._tag(id)) } : {}) });
  }
  _alert(id, nick) { this.emit('alert', nick); this._close(id); }
  _dropped(id) {
    const was = this.connected.has(id);
    this.connected.delete(id); this.pubs.delete(id); this.encPubs.delete(id); this.linkAddr.delete(id); this.lastRx.delete(id);
    this.pending.delete(id); this.sess.delete(id); this.remember.delete(id); this.lanWait.delete(id); this.heldId.delete(id); this.okd.delete(id);
    this.firstSeen.delete(id); for (const [u, x] of this.via) if (x === id) this.via.delete(u);
    this.emit('unverify', id);
    if (was) this.emit('down', id);
    this.emit('change');
  }

  _auth(id, s, j) {
    if (this.lanWait.has(id)) {                                            // ждём, пока пользователь подтвердит код
      this.heldId.set(id, j); const p = Buffer.from(String(j.k), 'base64');
      if (j.q && p.length <= 200 && Ident.verify(p, s.verifyData(), Buffer.from(String(j.sig), 'base64'))) this.scanned(String(j.q), p, String(j.e || ''), this._name(id));      // он отсканировал наш QR-код: станет контактом, и код не нужен
      return;
    }
    if (this.pubs.has(id)) return;                                         // уже проверен: повтор паспорта
    const nm = this._name(id); if (!nm) return;
    const pub = Buffer.from(String(j.k), 'base64'), sig = Buffer.from(String(j.sig), 'base64');
    if (pub.length > 200 || !Ident.verify(pub, s.verifyData(), sig)) { this._alert(id, nm); return; }   // нет подтверждения владения ключом
    const fp = Ident.fpFull(pub), ad = Ident.addr(pub), tru = Object.values(this.trust.all()).includes(fp), ok = this.okd.delete(id);
    if (!ok && !tru && !this.mine().includes(ad)) { this._alert(id, nm); return; }          // выдаёт себя за знакомое устройство, а ключ чужой
    if (this.remember.delete(id) && !tru) this.trust.set(this.trust.get(nm) ? nm + ' · ' + fp.slice(0, 4) : nm, fp);      // два устройства с одним ником — не подделка: помним оба
    if (id.startsWith('T:')) {                                             // познакомились через соседа: дальше работает сеть ретрансляции
      const u = id.slice(2); if (!this.tunneled.has(u)) { this.tunneled.add(u); this.names.delete('L:' + u); this.viaAddrs.add(ad); this.emit('intro', pub, String(j.e || ''), nm); }
      this._later(15000, () => this._dropTunnel(id)); this.emit('change'); return;
    }
    for (const [k, v] of this.linkAddr) if (v === ad && k !== id && this.connected.has(k)) { this.lan.disconnect(id); return; }   // уже подключено
    this.pubs.set(id, pub); if (typeof j.e === 'string' && j.e.length > 0 && j.e.length <= 200) this.encPubs.set(id, j.e);
    this.linkAddr.set(id, ad); this.connected.add(id);
    this.emit('authed', id, pub); this.emit('change');
  }

  _onBytes(id, buf) {
    if (buf.length === 0 || buf.length > 70000 || this._flood(id)) { this._close(id); return; }
    if (this.lastRx.has(id)) this.lastRx.set(id, Date.now());
    try {
      if (buf[0] === 0x42) {                                     // двоичный пакет: сеть ретрансляции или голос
        const bs = this.sess.get(id); if (bs && bs.ready && this.connected.has(id)) this.emit('bin', id, bs.decrypt(buf.subarray(1)));
        return;
      }
      const j = JSON.parse(buf.toString('utf8')); const t = j.t;
      if (t === 'x' && id.startsWith('T:')) { this._dropTunnel(id); return; }
      if (t === 'k' && id.startsWith('T:')) { const o = this.sess.get(id); if (o && o.ready && o.peerKey !== j.p) this._dropTunnel(id); }      // собеседник начал заново
      let s = this.sess.get(id);
      if (!s) { if (t === 'k') s = this._session(id); else return; }
      if (t === 'k') {
        if (!s.ready) {
          s.accept(j.p); if (id.startsWith('T:')) this._expire(id);
          if (!this._free(id)) { this.lanWait.add(id); this.emit('verify', { id, name: this._name(id) || '?', digits: s.sas(), dup: !!this.trust.get(this._name(id)) }); }   // новое устройство: сверка кода
          else this._sendId(id, s);
        }
      } else if (t === 'e' && s.ready) {
        const inner = JSON.parse(s.decrypt(Buffer.from(String(j.d), 'base64')).toString('utf8'));
        if (inner.t === 'lp' || inner.t === 'tn') { if (this.connected.has(id) && id.startsWith('L:')) { if (inner.t === 'lp') this._onGossip(id, inner); else this._onTunnel(id, inner); } return; }
        if (inner.t === 'hb') { if (this.connected.has(id)) { this.lastRx.set(id, Date.now()); if (inner.n) { this.names.set(id, clean(inner.n)); this.emit('change'); } } return; }
        if (this.connected.has(id)) this.emit('msg', id, inner);
        else if (inner.t === 'id') this._auth(id, s, inner);
      }
    } catch (e) { this._close(id); }
  }

  /** Человека добавили в контакты, пока ждали сверки кода: код больше не нужен. */
  recheck() { for (const id of [...this.lanWait]) if (this._tag(id) && this._free(id)) { this.emit('unverify', id); this.accept(id, false); }
    for (const [id, s] of this.sess) if (!this.lanWait.has(id) && !this.pubs.has(id) && this.tokFor(this._tag(id))) this._sendId(id, s); }      // код мы уже подтвердили, а потом отсканировали QR: повторяем паспорт с меткой
  accept(id, rememberDevice) {
    if (rememberDevice) this.remember.add(id);
    if (!this.lanWait.delete(id)) return; this.okd.add(id);
    const s = this.sess.get(id); if (!s) return;
    this._sendId(id, s);
    const held = this.heldId.get(id); this.heldId.delete(id);
    if (held) this._auth(id, s, held);
  }
  reject(id) {
    this.rejected.add('L:' + id.slice(2)); if (id.startsWith('T:')) { this._close(id); return; }
    this.pending.delete(id); this.lanWait.delete(id); this.heldId.delete(id); this.sess.delete(id); this.remember.delete(id);
    this.lan.disconnect(id);
  }
  /** Отправка только по зашифрованному каналу (до проверки подлинности — только служебное сообщение «id»). */
  sendBin(id, buf) {
    const s = this.sess.get(id); if (!s || !s.ready || !this.connected.has(id)) return;
    this.lan.send(id, Buffer.concat([Buffer.from([0x42]), s.encrypt(buf)]));
  }
  send(id, obj) {
    if (id.startsWith('m:')) { this.routeJson(id.slice(2), obj); return; }
    const s = this.sess.get(id); if (!s || !s.ready) return;
    if (!this.connected.has(id) && obj.t !== 'id') return;
    this._raw(id, { t: 'e', d: s.encrypt(Buffer.from(JSON.stringify(obj))).toString('base64') });
  }
}
module.exports = { Net, clean };
