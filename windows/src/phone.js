'use strict';
// Номер телефона как способ найти человека. Сам номер никуда не публикуется: из него медленно вычисляются «ящик» и ключ к нему,
// поэтому написать в ящик и прочитать письмо может только тот, кто знает номер. Соответствует Phone.kt.
const crypto = require('crypto');
const TWO = new Set('20 27 30 31 32 33 34 36 39 40 41 43 44 45 46 47 48 49 51 52 53 54 55 56 57 58 60 61 62 63 64 65 66 81 82 84 86 90 91 92 93 94 95 98'.split(' '));
const ccOf = (e) => (/^\+[17]/.test(e) ? e[1] : TWO.has(e.slice(1, 3)) ? e.slice(1, 3) : e.slice(1, 4));
/** «612 34 56 78» → «+34612345678» (код страны берётся из своего номера). '' — непонятный номер. */
function norm(raw, own) {
  let s = String(raw || '').replace(/[\s().\-\u00a0\u2010-\u2015/]/g, ''); if (/^00/.test(s)) s = '+' + s.slice(2);
  if (s[0] !== '+') { if (!own || !/^\d{6,13}$/.test(s)) return ''; const cc = ccOf(own); if (cc === '7' && s.length === 11 && s[0] === '8') s = s.slice(1); else if (cc !== '39' && s[0] === '0') s = s.replace(/^0+/, ''); s = '+' + cc + s; }
  return /^\+[1-9]\d{7,14}$/.test(s) ? s : '';
}
const cache = new Map();
function box(ph) { let b = cache.get(ph); if (!b) { const k = crypto.pbkdf2Sync(ph, 'tw-num|v1', 60000, 52, 'sha256'); b = { topic: 'tw1/n/' + k.toString('hex', 0, 20), key: k.subarray(20) }; cache.set(ph, b); } return b; }
const signed = (to, j) => Buffer.from(['tw-num', to, j.k, j.e, j.n, j.ph].join('|'));
/** Письмо владельцу номера to: моя подписанная карточка. */
function seal(to, card, ident) { const iv = crypto.randomBytes(12), c = crypto.createCipheriv('aes-256-gcm', box(to).key, iv); return Buffer.concat([iv, c.update(JSON.stringify({ ...card, sig: ident.sign(signed(to, card)).toString('base64') })), c.final(), c.getAuthTag()]); }
function open(me, b, verify) {
  try { const d = crypto.createDecipheriv('aes-256-gcm', box(me).key, b.subarray(0, 12)); d.setAuthTag(b.subarray(b.length - 16)); const j = JSON.parse(Buffer.concat([d.update(b.subarray(12, b.length - 16)), d.final()]).toString('utf8'));
    return verify(Buffer.from(String(j.k), 'base64'), signed(me, j), Buffer.from(String(j.sig), 'base64')) ? j : null; } catch (e) { return null; }
}
module.exports = { norm, box, seal, open };
