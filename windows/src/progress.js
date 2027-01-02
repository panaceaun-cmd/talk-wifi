'use strict';
/** Опыт и купленное в «Штурме» на компьютере. Цены и порядок — те же, что на телефоне (Duel.kt: PRICE, UPS, need). d — данные программы, поле prog. */
const PRICE = { knife: 100, revolver: 200, shield: 350, bow: 450, gl: 700, torch: 1000, rocket: 1200, ppsh: 2000, ak: 3000, flame: 4000, pkm: 5000 };
const FREE = ['pistol', 'rifle', 'sniper', 'heavy', 'flint', 'rocket'], COST = { pistol: 100, rifle: 250, sniper: 300, heavy: 400, flint: 150, revolver: 150, bow: 200, rocket: 500, ppsh: 600, pkm: 900, ak: 600, flame: 700 }, UPS = {};
for (const [k, c] of Object.entries(COST)) { if (k === 'ak') UPS['ak.d'] = 800; else if (!['flint', 'bow', 'rocket'].includes(k)) { UPS[k + '.m1'] = c; UPS[k + '.m2'] = c * 2; } UPS[k + '.r1'] = c; UPS[k + '.r2'] = c * 2; if (!['bow', 'rocket', 'flame'].includes(k)) UPS[k + '.s'] = c * 3 / 2; if (['rifle', 'ak', 'ppsh', 'pkm', 'pistol', 'revolver', 'flint', 'bow'].includes(k)) { UPS[k + '.c'] = c; UPS[k + '.z'] = c * 3 / 2; } if (['rifle', 'ak', 'ppsh', 'pkm', 'bow'].includes(k)) UPS[k + '.x'] = c * 5 / 2; }
const lim = (n, a, b) => Math.max(a, Math.min(b, Math.round(Number(n) || 0)));
const get = (d) => { const p = d.prog && typeof d.prog === 'object' ? d.prog : {}; return { xp: lim(p.xp, 0, 99999999), tot: lim(p.tot, 0, 99999999), own: Array.isArray(p.own) ? p.own.filter((k) => k in PRICE || k in UPS) : [] }; };
const need = (k) => { if (!(k in UPS)) return []; const g = k.split('.')[0]; return [...(FREE.includes(g) ? [] : [g]), ...(k.endsWith('2') ? [k.slice(0, -1) + '1'] : [])]; };
const earn = (d, n) => { const p = get(d), q = lim(n, 0, 20000); p.xp = lim(p.xp + q, 0, 99999999); p.tot = lim(p.tot + q, 0, 99999999); return d.prog = p; };
const buy = (d, k) => { const p = get(d), c = PRICE[k] || UPS[k]; if (c && !p.own.includes(k) && p.xp >= c && need(k).every((x) => p.own.includes(x))) { p.xp -= c; p.own.push(k); } return d.prog = p; };
module.exports = { get, earn, buy, PRICE, UPS, need };
