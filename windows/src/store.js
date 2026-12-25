'use strict';
// Данные (контакты, история, ключи) хранятся только на этом компьютере. Файл шифруется средствами Windows (DPAPI) через Electron safeStorage.
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

class Store {
  constructor(dir, safeStorage) {
    this.file = path.join(dir, 'data.bin');
    this.ss = safeStorage;
    this.timer = null;
    this.dir = path.join(dir, 'chats'); this.saved = new Map();               // чат → что уже записано; у каждого чата свой файл, чтобы длинная история не переписывалась целиком
    this.data = this._load(); this._loadChats();
  }
  get encrypted() { return !!this.ss && this.ss.isEncryptionAvailable(); }
  _load() {
    try {
      const raw = fs.readFileSync(this.file);
      return JSON.parse(this.encrypted ? this.ss.decryptString(raw) : raw.toString('utf8'));
    } catch (e) { return {}; }
  }
  _enc(v) { const s = JSON.stringify(v); return this.encrypted ? this.ss.encryptString(s) : Buffer.from(s, 'utf8'); }
  _chatFile(k) { return path.join(this.dir, crypto.createHash('sha256').update(k).digest('hex').slice(0, 24) + '.bin'); }
  _sig(l) { return l.length + ':' + (l[0] || {}).t + ':' + (l[l.length - 1] || {}).t + ':' + (l[l.length - 1] || {}).x; }
  _loadChats() {
    const old = this.data.chats || {}, chats = {}; let l = []; try { l = fs.readdirSync(this.dir).filter((f) => f.endsWith('.bin')); } catch (e) { /* ещё нет */ }
    for (const f of l) try { const raw = fs.readFileSync(path.join(this.dir, f)), j = JSON.parse(this.encrypted ? this.ss.decryptString(raw) : raw.toString('utf8')); chats[j.k] = j.m; this.saved.set(j.k, this._sig(j.m)); } catch (e) { /* повреждён */ }
    this.data.chats = { ...chats, ...old };
  }
  _write(file, buf) { fs.mkdirSync(path.dirname(file), { recursive: true }); const tmp = file + '.tmp'; fs.writeFileSync(tmp, buf); fs.renameSync(tmp, file); }
  /** Изменилось сообщение в середине переписки: записать её заново. */
  touch(k) { if (this.saved.has(k)) this.saved.set(k, ''); }
  save() {
    clearTimeout(this.timer);
    this.timer = setTimeout(() => this.flush(), 300);
  }
  flush() {
    try {
      const { chats = {}, ...rest } = this.data;
      for (const [k, m] of Object.entries(chats)) { const s = this._sig(m); if (this.saved.get(k) !== s) { this._write(this._chatFile(k), this._enc({ k, m })); this.saved.set(k, s); } }
      this._write(this.file, this._enc(rest));                                // сначала чаты, потом остальное: при сбое старая запись цела
      for (const k of [...this.saved.keys()]) if (!chats[k]) { fs.rmSync(this._chatFile(k), { force: true }); this.saved.delete(k); }
    } catch (e) { /* не удалось записать — продолжаем работать в памяти */ }
  }
}
module.exports = { Store };
