'use strict';
// «Запечатанное» сообщение для того, кого сейчас нет в сети. Формат совместим с Android (Sealed.kt):
// [1 длина ключа][временный ключ SPKI][1 длина подписи][подпись DER][iv 12][шифртекст + тег 16].
const crypto = require('crypto');
const { Ident } = require('./ident');
const b64 = (b) => Buffer.from(b).toString('base64');
const pubKey = (der) => crypto.createPublicKey({ key: der, format: 'der', type: 'spki' });
const derive = (secret, info) => Buffer.from(crypto.hkdfSync('sha256', secret, Buffer.alloc(32), Buffer.from(info), 32));

function seal(plain, ekB64, ident) {
  const kp = crypto.generateKeyPairSync('ec', { namedCurve: 'prime256v1' });
  const eph = kp.publicKey.export({ type: 'spki', format: 'der' });
  const key = derive(crypto.diffieHellman({ privateKey: kp.privateKey, publicKey: pubKey(Buffer.from(ekB64, 'base64')) }), `tw-seal|${b64(eph)}|${ekB64}`);
  const iv = crypto.randomBytes(12); const c = crypto.createCipheriv('aes-256-gcm', key, iv);
  const ct = Buffer.concat([c.update(plain), c.final(), c.getAuthTag()]);
  const sig = ident.sign(Buffer.concat([eph, iv, ct]));
  return Buffer.concat([Buffer.from([eph.length]), eph, Buffer.from([sig.length]), sig, iv, ct]);
}
/** Запрос в контакты: отправитель ещё не знаком, его ключ — внутри «конверта», и подпись проверяется этим ключом. */
function openNew(p, ident) {
  try {
    const el = p[0], sl = p[1 + el], j = _decrypt(p, el, sl, ident); const pub = Buffer.from(String(j.k), 'base64');
    return pub.length <= 200 && Ident.verify(pub, Buffer.concat([p.subarray(1, 1 + el), p.subarray(2 + el + sl)]), p.subarray(2 + el, 2 + el + sl)) ? j : null;
  } catch (e) { return null; }
}
function _decrypt(p, el, sl, ident) {
  const eph = Buffer.from(p.subarray(1, 1 + el)), o = 2 + el + sl, iv = p.subarray(o, o + 12), ct = p.subarray(o + 12); if (ct.length < 16) throw new Error('size');
  const key = derive(crypto.diffieHellman({ privateKey: ident.encPriv, publicKey: pubKey(eph) }), `tw-seal|${b64(eph)}|${ident.encPubB64()}`);
  const d = crypto.createDecipheriv('aes-256-gcm', key, iv); d.setAuthTag(ct.subarray(ct.length - 16));
  return JSON.parse(Buffer.concat([d.update(ct.subarray(0, ct.length - 16)), d.final()]).toString('utf8'));
}
/** Проверяет подпись отправителя и расшифровывает. null — подделка или повреждение. */
function open(p, senderPub, ident) {
  try {
    let o = 0; const take = (n) => { if (o + n > p.length) throw new Error('size'); const x = p.subarray(o, o + n); o += n; return x; };
    const eph = Buffer.from(take(take(1)[0])), sig = take(take(1)[0]), iv = take(12), ct = p.subarray(o);
    if (ct.length < 16 || !Ident.verify(senderPub, Buffer.concat([eph, iv, ct]), sig)) return null;
    const key = derive(crypto.diffieHellman({ privateKey: ident.encPriv, publicKey: pubKey(eph) }), `tw-seal|${b64(eph)}|${ident.encPubB64()}`);
    const d = crypto.createDecipheriv('aes-256-gcm', key, iv); d.setAuthTag(ct.subarray(ct.length - 16));
    return JSON.parse(Buffer.concat([d.update(ct.subarray(0, ct.length - 16)), d.final()]).toString('utf8'));
  } catch (e) { return null; }
}
module.exports = { seal, open, openNew };
