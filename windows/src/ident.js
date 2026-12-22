'use strict';
// Постоянный «паспорт» устройства: ключ подписи ECDSA P-256. Формат совместим с Android (открытый ключ SPKI/DER, подпись DER).
const crypto = require('crypto');

class Ident {
  constructor(store) {
    this.store = store;
    const d = store.data;
    if (!d.identity) {
      const kp = crypto.generateKeyPairSync('ec', { namedCurve: 'prime256v1' });
      d.identity = {
        priv: kp.privateKey.export({ type: 'pkcs8', format: 'der' }).toString('base64'),
        pub: kp.publicKey.export({ type: 'spki', format: 'der' }).toString('base64'),
      };
      store.save();
    }
    if (!d.enc) {                                            // ключ для сообщений, отправленных, пока нас не было в сети
      const kp = crypto.generateKeyPairSync('ec', { namedCurve: 'prime256v1' });
      d.enc = { priv: kp.privateKey.export({ type: 'pkcs8', format: 'der' }).toString('base64'), pub: kp.publicKey.export({ type: 'spki', format: 'der' }).toString('base64') };
      store.save();
    }
    this.encPriv = crypto.createPrivateKey({ key: Buffer.from(d.enc.priv, 'base64'), format: 'der', type: 'pkcs8' });
    this.privKey = crypto.createPrivateKey({ key: Buffer.from(d.identity.priv, 'base64'), format: 'der', type: 'pkcs8' });
    this.pubDer = Buffer.from(d.identity.pub, 'base64');
  }
  pub() { return this.pubDer; }
  encPubB64() { return this.store.data.enc.pub; }
  sign(data) { return crypto.sign('sha256', data, this.privKey); }
  static verify(pubDer, data, sig) {
    try { return crypto.verify('sha256', data, crypto.createPublicKey({ key: pubDer, format: 'der', type: 'spki' }), sig); } catch (e) { return false; }
  }
  static fpFull(pub) { return crypto.createHash('sha256').update(pub).digest('hex').toUpperCase(); }
  static addr(pub) { return Ident.fpFull(pub).slice(0, 32).toLowerCase(); }
  static short(fp) { return fp.slice(0, 16).match(/.{4}/g).join(' '); }
}

/** Запомненные устройства: ник → полный отпечаток ключа. */
class Trust {
  constructor(store) { this.store = store; if (!store.data.trust) store.data.trust = {}; }
  get(nick) { return this.store.data.trust[nick] || null; }
  set(nick, fp) { this.store.data.trust[nick] = fp; this.store.save(); }
  forget(nick) { delete this.store.data.trust[nick]; this.store.save(); }
  all() { return { ...this.store.data.trust }; }
}
module.exports = { Ident, Trust };
