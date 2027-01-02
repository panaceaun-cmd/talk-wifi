/* Снаряжение, опыт, звания и награды «Штурма». Опыт и покупки хранит программа: на телефоне они общие с «Прохождением» AR Дуэли, цены те же (Duel.kt, windows/src/progress.js). */
import { GUN } from './sim.mjs';
export const SLOTS = [['a', 2, 'Пистолет', ['pistol', 'revolver', 'flint', 'bow']], ['b', 3, 'Автомат', ['rifle', 'ak', 'ppsh', 'pkm', 'paint']], ['c', 4, 'Ружьё', ['sniper', 'heavy']], ['d', 5, 'Гранатомёт', ['rocket', 'flame']]];
const FREE = ['paint', 'pistol', 'flint', 'rifle', 'sniper', 'heavy', 'rocket', 'knife']; export const PRICE = { revolver: 200, bow: 450, ppsh: 2000, ak: 3000, flame: 4000, pkm: 5000 };
export const ABOUT = { pistol: 'патроны без счёта', revolver: '6 патронов, бьёт сильно', flint: 'один выстрел — один враг, заряжать 20 секунд', bow: 'бесшумный, одна стрела; ставятся все прицелы', rifle: 'точный, с подствольником', ak: 'сильнее автомата, с подствольником, магазин на 30', ppsh: 'диск 71, тысяча выстрелов в минуту', pkm: 'короб 100, сильный и тяжёлый: с ним бегают медленнее', sniper: 'оптика ×4, самозарядная', heavy: 'оптика ×6, один выстрел насмерть, тяжёлый', paint: 'фидер 200 шариков, 5 выстрелов в секунду; дальше 30 метров — только очередями и навесом', rocket: 'ракета, огромный взрыв', flame: 'струя огня на 8 метров' };
const COST = { pistol: 100, rifle: 250, sniper: 300, heavy: 400, flint: 150, revolver: 150, bow: 200, ppsh: 600, pkm: 900, ak: 600, flame: 700 };
/** Улучшения: [код, название, цена, что нужно раньше]. */
export const ups = (k) => { const c = COST[k], l = []; if (!c) return l; if (OPTIC.includes(k)) l.push([k + '.c', 'Коллиматорный прицел (красная точка)', c], [k + '.z', 'Короткая оптика ×2', c * 3 / 2]); if (LONG.includes(k)) l.push([k + '.x', 'Оптика ×4', c * 5 / 2]); l.push([k + '.r1', 'Перезарядка быстрее на 15%', c], [k + '.r2', 'Перезарядка быстрее на 30%', c * 2, k + '.r1']); if (SILENT.includes(k)) l.push([k + '.s', 'Глушитель', c * 3 / 2]); return l; };
/** На что ставятся коллиматор и оптика ×2, и на что — ещё и ×4. Увеличенных магазинов в этой игре нет: у всех штатные. */
export const LONG = ['rifle', 'ak', 'ppsh', 'pkm', 'bow'], OPTIC = [...LONG, 'pistol', 'revolver', 'flint'];
/** Прицелы: номер, окончание покупки, название, чем хорош. */
export const SIGHT = [[0, '', 'Штатный', 'мушка и целик, как на заводе'], [1, '.c', 'Коллиматор', 'красная точка: целиться быстрее и точнее'], [2, '.z', 'Оптика ×2', 'приближает вдвое'], [3, '.x', 'Оптика ×4', 'приближает вчетверо, для дальних целей']];
/** На что ставится глушитель. */
export const SILENT = ['pistol', 'revolver', 'flint', 'rifle', 'ak', 'ppsh', 'pkm', 'sniper', 'heavy'];
export const RANKS = [[0, 'Новобранец'], [300, 'Рядовой'], [800, 'Ефрейтор'], [1500, 'Младший сержант'], [2500, 'Сержант'], [4000, 'Старший сержант'], [6000, 'Старшина'], [9000, 'Прапорщик'], [13000, 'Лейтенант'], [18000, 'Старший лейтенант'], [25000, 'Капитан'], [35000, 'Майор'], [50000, 'Подполковник'], [70000, 'Полковник'], [100000, 'Командир']];
export class Gear {
  /** app: progress(), earn(n), buy(k); mem/keep — память этого устройства; say — сообщение о награде. */
  constructor(app, mem, keep, say) { Object.assign(this, { app, mem, keep, say }); this.P = { xp: 0, tot: 0, own: [] }; this.load(); this.Q = { a: 'pistol', b: 'rifle', c: 'sniper', d: 'rocket', v: 0, ...mem('kit', {}) }; this.tidy(); this.free = false; this.lent = null; this.stock = null; this.S = { kills: 0, mons: 0, heads: 0, knife: 0, boom: 0, gl: 0, brute: 0, wins: 0, rounds: 0, clean: 0, top: 0, tut: 0, mates: 0, got: [], ...mem('stats', {}) }; if (!Array.isArray(this.S.got)) this.S.got = []; }
  take(o) { if (o && typeof o === 'object') this.P = { xp: o.xp | 0, tot: Math.max(o.tot | 0, o.xp | 0), own: Array.isArray(o.own) ? o.own : [] }; }
  load() { try { this.take(this.app.progress ? this.app.progress() : this.mem('prog', {})); } catch (e) { console.warn('опыт: ' + e); } }
  own(k) { return this.free || this.has(k); }
  /** Куплено на самом деле (без учёта открытого сервера). */
  has(k) { return FREE.includes(k) || this.P.own.includes(k); }
  price(k) { if (PRICE[k]) return PRICE[k]; const u = ups(k.split('.')[0]).find((q) => q[0] === k); return u ? u[2] : 1e9; }
  can(k) { if (this.has(k) || this.P.xp < this.price(k)) return false; const g = k.split('.')[0], u = g === k ? null : ups(g).find((q) => q[0] === k); return g === k || !!u && this.own(g) && (!u[3] || this.own(u[3])); }
  buy(k) { if (!this.can(k)) return false; if (this.app.buy) this.take(this.app.buy(k)); else { this.P.xp -= this.price(k); this.P.own.push(k); this.keep('prog', this.P); } if (/\.s$/.test(k) && this.has(k)) this.mute(k.slice(0, -2), 1); if (/\.[czx]$/.test(k) && this.has(k)) this.optic(k.slice(0, -2), '.czx'.indexOf(k.slice(-1))); return this.has(k); }
  earn(n) { n = Math.round(n); if (!(n > 0)) return; if (this.app.earn) this.take(this.app.earn(n)); else { this.P.xp += n; this.P.tot += n; this.keep('prog', this.P); } }
  tidy() { for (const [s, , , l] of SLOTS) if (!l.includes(this.Q[s])) this.Q[s] = l[0]; if (this.Q.n !== 'pnade') this.Q.n = 'hand'; }
  /** Правило сервера: lent — набор хозяина (один на всех), free — открыто всё оружие со всеми улучшениями. Мой выбор при этом не теряется. */
  rule(lent, free) { this.free = !!free; this.lent = null; if (lent && typeof lent === 'object') { const L = { o: {}, n: lent.n === 'pnade' ? 'pnade' : 'hand', s: {}, u: Array.isArray(lent.u) ? lent.u.map(String).slice(0, 60) : [] }; for (const [s, , , l] of SLOTS) L[s] = l.includes(lent[s]) ? lent[s] : l[0]; for (const k of SILENT) if (lent.s && lent.s[k]) L.s[k] = 1; for (const k of OPTIC) if (lent.o && [1, 2, 3].includes(lent.o[k])) L.o[k] = lent.o[k]; this.lent = L; } }
  /** Что взято в ячейку: недоступное сейчас заменяется простым. */
  at(s) { const l = SLOTS.find((q) => q[0] === s)[3], q = this.stock && this.stock.g, k = this.lent ? this.lent[s] : this.own(this.Q[s]) ? this.Q[s] : l[0]; if (!q || q[k].s) return k; /* хозяин запретил — ближайшее разрешённое */ return l.find((e) => q[e].s && (q[e].s === 2 || this.own(e))) || null; }
  get nade() { return this.lent ? this.lent.n : this.Q.n; }
  bombs(k) { this.Q.n = k; this.tidy(); this.keep('kit', this.Q); }
  /** Мой набор для остальных: оружие, магазин, глушители, улучшения, гранаты. */
  kit() { const o = { n: this.nade, s: {}, o: {}, u: [] }; for (const [s] of SLOTS) { const k = o[s] = this.at(s); if (!k) { o[s] = SLOTS.find((q) => q[0] === s)[3][0]; continue; } if (this.sil(k)) o.s[k] = 1; if (this.opt(k)) o.o[k] = this.opt(k); for (const q of ups(k)) if (this.own(q[0])) o.u.push(q[0]); } return o; }
  choose(k) { const s = SLOTS.find((q) => q[3].includes(k)); if (!s || !this.own(k)) return; this.Q[s[0]] = k; this.tidy(); this.keep('kit', this.Q); }
  /** Надет ли глушитель. */
  sil(k) { if (this.lent) return !!this.lent.s[k]; return !!(this.Q.s && this.Q.s[k] && this.own(k + '.s')); }
  mute(k, on) { this.Q.s = { ...(this.Q.s || {}), [k]: on ? 1 : 0 }; this.keep('kit', this.Q); }
  /** Прицел на оружии: 0 — свой, 1 — коллиматор, 2 — оптика ×2, 3 — ×4. */
  opt(k) { if (this.lent) return this.lent.o[k] | 0; const n = this.Q.o ? this.Q.o[k] | 0 : 0; return n && SIGHT[n] && (n < 3 || LONG.includes(k)) && this.own(k + SIGHT[n][1]) ? n : 0; }
  optic(k, n) { this.Q.o = { ...(this.Q.o || {}), [k]: n }; this.keep('kit', this.Q); }
  /** Всё оружие с собой, по ячейкам: своё и то, что хозяин выдал каждому. */
  get order() { const q = this.stock && this.stock.g, l = SLOTS.flatMap((s) => { const k = this.at(s[0]); return s[3].filter((e) => e === k || q && q[e].s === 2).sort((a, b) => (b === k) - (a === k)); }); return l.length ? l : ['pistol']; }
  /** Параметры моего оружия. up — действуют улучшения (только против монстров: команда на команду — у всех поровну). */
  gun(k, up) { const G = { ...GUN[k] }, own = (q) => (this.lent ? this.lent.u.includes(q) : this.own(q)); G.opt = this.opt(k); if (G.opt > 1) G.zoom = G.opt === 3 ? 4 : 2; const e = this.stock && this.stock.g[k]; if (e) { G.mag = e.m; G.res = e.r < 0 ? Infinity : e.r; } if (up) { G.reload = Math.round(G.reload * (own(k + '.r2') ? 0.7 : own(k + '.r1') ? 0.85 : 1)); } return G; }
  get rank() { let i = 0; while (i + 1 < RANKS.length && this.P.tot >= RANKS[i + 1][0]) i++; return i; }
  get medals() { const S = this.S; return [['first', '🎖', 'Первая кровь', 'первый побеждённый противник', S.kills >= 1], ['k50', '⚔', 'Боец', '50 побеждённых противников', S.kills >= 50], ['k500', '💀', 'Гроза коридоров', '500 побеждённых противников', S.kills >= 500], ['m100', '🧟', 'Охотник', '100 монстров', S.mons >= 100], ['m1000', '👹', 'Истребитель', '1000 монстров', S.mons >= 1000], ['h50', '🎯', 'Меткий стрелок', '50 попаданий в голову насмерть', S.heads >= 50], ['h300', '🦅', 'Снайпер', '300 попаданий в голову насмерть', S.heads >= 300], ['knife', '🔪', 'Вплотную', '10 побед ножом', S.knife >= 10], ['boom', '💣', 'Подрывник', '30 побед взрывом', S.boom >= 30], ['gl', '💥', 'Точно в цель', '10 побед из подствольника', S.gl >= 10], ['brute', '🛡', 'Консервный нож', 'побеждён громила', S.brute >= 1], ['w1', '🏅', 'Первая победа', 'выигран бой команда на команду', S.wins >= 1], ['w10', '🏆', 'Победитель', '10 выигранных боёв', S.wins >= 10], ['w50', '👑', 'Непобедимые', '50 выигранных боёв', S.wins >= 50], ['r25', '🚩', 'Штурмовик', '25 выигранных раундов', S.rounds >= 25], ['clean', '✨', 'Без царапины', 'раунд выигран без единой раны', S.clean >= 1], ['l10', '⭐', 'Десятый этаж', 'пройден 10-й уровень монстров', S.top >= 10], ['l25', '🌟', 'Четверть пути', 'пройден 25-й уровень монстров', S.top >= 25], ['l50', '🏰', 'Полпути', 'пройден 50-й уровень монстров', S.top >= 50], ['l100', '🌅', 'Рассвет', 'пройден 100-й уровень монстров', S.top >= 100], ['tut', '🎓', 'Курсант', 'пройдено обучение', S.tut >= 1], ['mates', '🤝', 'Одна команда', 'бой вместе с живым игроком', S.mates >= 1]]; }
  /** Записать в счёт и выдать новые награды. */
  add(o) { for (const k in o) this.S[k] = k === 'top' ? Math.max(this.S.top, o[k]) : (this.S[k] || 0) + o[k]; for (const m of this.medals) if (m[4] && !this.S.got.includes(m[0])) { this.S.got.push(m[0]); this.say(m[1] + ' Награда: ' + m[2]); } this.keep('stats', this.S); }
}
