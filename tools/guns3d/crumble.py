#!/usr/bin/env python3
"""После взрыва ещё две секунды сыплются штукатурка, кирпичная крошка и мусор (crumble).   python3 crumble.py → assets/duel/s-crumble.ogg
Считается: сотни мелких ударов камешков и хлопьев по бетону, шорох песка, несколько увесистых кусков. Чужих записей нет."""
import sys, os
H = os.path.dirname(os.path.abspath(__file__)); sys.argv = ['wild.py', '']
exec(compile(open(H + '/wild.py', encoding='utf-8').read().split('# жаба:')[0].replace('os.path.abspath(__file__)', repr(H + '/wild.py')), 'wild', 'exec')); R = np.random.default_rng(77)
D = 2.7; n = int(SR * D); x = np.zeros(n)
def knock(f, d, k): q = t(d); return (np.sin(2 * np.pi * f * q * (1 - .12 * q / d) + R.random() * 6) * .6 + np.sin(2 * np.pi * f * 2.37 * q + R.random() * 6) * .3) * np.exp(-q / (d * .22)) + k * flt(nz(d), max(300, f * .8), min(14000, f * 6)) * np.exp(-q / (d * .1))
env = lambda a: np.exp(-a / 1.25) * min(1, a / .05 + .25)
for i in range(520): a = R.random() ** 1.35 * (D - .25); put(x, knock(R.uniform(1400, 6800), R.uniform(.012, .05), 1.2), a, R.uniform(.03, .26) * env(a))
for i in range(64): a = R.random() ** 1.3 * (D - .4); put(x, knock(R.uniform(420, 1500), R.uniform(.04, .11), 1), a, R.uniform(.2, .62) * env(a))
for i in range(9): a = .05 + R.random() * 1.9; put(x, knock(R.uniform(110, 300), R.uniform(.12, .22), .8), a, R.uniform(.5, 1) * env(a)); put(x, knock(R.uniform(300, 800), .07, 1), a + R.uniform(.09, .2), .35 * env(a))
q = np.arange(n) / SR; sand = flt(nz(D)[:n], 2200, 11000); sand /= np.std(sand); g = np.interp(np.arange(n), np.arange(0, n + 1400, 1400), .5 + .5 * R.random(n // 1400 + 2)); x[:n] += sand * g * .05 * np.exp(-q / 1.1) * np.minimum(1, q / .08 + .2)
x *= np.minimum(1, (D - q) / .35); save('crumble', room(np.tanh(x * 1.1), .4), D, .9, 4)
