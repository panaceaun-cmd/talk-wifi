/* Где оружие держат, как оно поднимается при перезарядке и как отдаёт — общее для AR Дуэли (guns3d.js) и «Штурма» (arena/view.js). */
import { pistol, rifle } from './models.js'; import { flint, heavy, sniper } from './models2.js'; import { bow, knife, revolver, rocket } from './models3.js'; import { pkm, ppsh } from './models4.js'; import { ak, flame } from './models5.js'; import { paint } from './models6.js';
/* Положение в руках: x, y, z рукояти и повороты; hip — от бедра, aim — через прицел. */
export const POSE = {
  pistol: { hip: [6.2, -7.0, -27.5, 0.15, 0.165, 0.03], aim: [0, 0, -29] }, rifle: { hip: [8.6, -9.6, -25, 0.1, 0.125, 0.05], aim: [0, 0, -19.5] },
  sniper: { hip: [9.4, -11.6, -27, 0.1, 0.11, 0.05], aim: [0, 0, -20] }, heavy: { hip: [11.4, -13.6, -31, 0.1, 0.11, 0.05], aim: [0, 0, -22] }, flint: { hip: [7.4, -7.6, -34, 0.13, 0.17, 0.04], aim: [0, 0, -34] },
  revolver: { hip: [6.6, -7.2, -30, 0.14, 0.17, 0.03], aim: [0, 0, -31] }, bow: { hip: [8.6, -10.4, -29, 0.1, 0.12, 0.04], aim: [0, 0, -18] }, ppsh: { hip: [8.8, -9.4, -26, 0.1, 0.125, 0.05], aim: [0, 0, -21] }, pkm: { hip: [10.4, -11.4, -29, 0.1, 0.115, 0.04], aim: [0, 0, -22] }, ak: { hip: [8.8, -9.4, -25, 0.1, 0.125, 0.05], aim: [0, 0, -20] }, flame: { hip: [10.8, -13.2, -36, 0.1, 0.12, 0.04], aim: [0, 0, -22] }, paint: { hip: [10.6, -14.6, -30, 0.1, 0.125, 0.04], aim: [0, 0, -21] }, rocket: { hip: [9.6, -6.4, -34, 0.05, 0.11, 0.02], aim: [4.6, 0, -24] }, knife: { hip: [8.2, -8.4, -27, 0.55, 0.5, -0.35], aim: [6, -7, -26] } };
/* насколько оружие поднимается при перезарядке: чтобы рука и магазин были видны, а не уходили под край экрана */
export const LIFT = { pistol: 10.8, rifle: 7.5, sniper: 7, heavy: 7.5, revolver: 7, flint: 3.5, bow: 4, ppsh: 7, pkm: 7.5, rocket: 2.2, ak: 7.5, flame: 7, paint: -2 };
/* отдача, как быстро гаснет, вспышка, свет */
export const FEEL = { pistol: [1, 85, 10, 1700], rifle: [0.5, 55, 13, 1700], sniper: [1.7, 130, 20, 3000], heavy: [2.8, 190, 32, 5200], flint: [1.9, 170, 17, 2400], revolver: [1.6, 120, 15, 2300], bow: [0.35, 90, 0, 0], ppsh: [0.42, 40, 12, 1700], ak: [0.7, 55, 15, 2200], flame: [0.12, 60, 0, 0], pkm: [0.8, 60, 18, 2900], paint: [0.3, 70, 0, 0], rocket: [1.8, 260, 24, 5200], knife: [0, 90, 0, 0] };
export const MAKE = { pistol, rifle, sniper, heavy, flint, revolver, bow, rocket, knife, ppsh, pkm, ak, flame, paint };
