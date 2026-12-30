#!/usr/bin/env python3
"""Звуки обстановки «Штурма»: разбитая лампа (glass) и стул, который двигают по бетону (scrape).   python3 glass.py → assets/duel/s-*.ogg
Считаются по физике: звон осколков — затухающие собственные частоты стекла, скрежет — срывы ножки по шершавому полу. Чужих записей нет."""
import sys, os
H = os.path.dirname(os.path.abspath(__file__)); sys.argv = ['wild.py', '']
exec(compile(open(H + '/wild.py', encoding='utf-8').read().split('# жаба:')[0].replace('os.path.abspath(__file__)', repr(H + '/wild.py')), 'wild', 'exec')); R = np.random.default_rng(31)
def shard(f, d): q = t(d); return sum(np.sin(2 * np.pi * f * k * q + R.random() * 6) * np.exp(-q / (d * e)) * g for k, e, g in [(1, .22, 1), (1.72, .16, .7), (2.63, .1, .5), (3.9, .07, .35)])
n = int(SR * 1.1); x = np.zeros(n); b = flt(nz(.09), 900, 12000) * np.exp(-t(.09) / .012); put(x, b, 0, 2.2); put(x, flt(nz(.25), 60, 420) * np.exp(-t(.25) / .05), 0, 1.6)
for i in range(46): at = min(.95, .004 + R.exponential(.13)); put(x, shard(R.uniform(2300, 8200), R.uniform(.05, .22)), at, R.uniform(.12, .6) * np.exp(-at * 1.6))
save('glass', room(np.tanh(x * .8), .5), 1.3, .93, 4)
d = .5; n = int(SR * d); q = np.arange(n) / SR; f = np.interp(q / d, [0, .15, .6, 1], [120, 215, 185, 95]) * (1 + .12 * np.interp(np.arange(n), np.arange(0, n + 900, 900), R.standard_normal(n // 900 + 2))); ph = np.cumsum(f) / SR; saw = (ph % 1) ** 3; stick = flt(saw - saw.mean(), 90, 7000); y = form(stick, [(410, 90, 1.2), (930, 150, 1), (1750, 260, .8), (3100, 500, .35)]); y = y / np.std(y) + .5 * flt(nz(d)[:n], 500, 5200) / .5 * (.35 + .65 * (saw > .55)); e = np.interp(q / d, [0, .06, .3, .7, 1], [0, 1, .8, .9, 0])
save('scrape', room(np.tanh(y * e * .6), .35), 1.1, .8, 4)
