#!/usr/bin/env python3
"""Звуки дома «Штурма»: разбитое окно (window, 2 секунды), скрип двери (door), выстрел в замок (lock).   python3 doors.py → assets/duel/s-*.ogg
Считаются по физике, как в glass.py: осколки — затухающие собственные частоты стекла, петли — срывы сухого трения, замок — звон железки. Чужих записей нет."""
import sys, os
H = os.path.dirname(os.path.abspath(__file__)); sys.argv = ['wild.py', '']
exec(compile(open(H + '/wild.py', encoding='utf-8').read().split('# жаба:')[0].replace('os.path.abspath(__file__)', repr(H + '/wild.py')), 'wild', 'exec')); R = np.random.default_rng(67)
def shard(f, d): q = t(d); return sum(np.sin(2 * np.pi * f * k * q + R.random() * 6) * np.exp(-q / (d * e)) * g for k, e, g in [(1, .22, 1), (1.72, .16, .7), (2.63, .1, .5), (3.9, .07, .35)])
# окно: удар, треск листа, крупные куски сыплются на пол, потом мелочь до двух секунд
n = int(SR * 2.05); x = np.zeros(n); put(x, flt(nz(.12), 700, 13000) * np.exp(-t(.12) / .018), 0, 2.8); put(x, flt(nz(.3), 50, 380) * np.exp(-t(.3) / .06), 0, 2.0)
for i in range(34): at = R.exponential(.03); put(x, shard(R.uniform(1500, 5200), R.uniform(.08, .3)), min(.3, at), R.uniform(.3, .9))
for i in range(120): at = .16 + abs(R.normal(.28, .3)); (at < 1.8) and put(x, shard(R.uniform(2200, 9500), R.uniform(.04, .2)), at, R.uniform(.12, .7) * np.exp(-at * 1.35))
for i in range(26): at = R.uniform(.7, 1.85); put(x, shard(R.uniform(3500, 9800), R.uniform(.03, .1)), at, R.uniform(.05, .22))
save('window', room(np.tanh(x * .75), .45), 2.0, .95, 4)
# дверь: петли скрипят, створка гудит, щелчок ручки
d = .75; n = int(SR * d); q = np.arange(n) / SR; f = np.interp(q / d, [0, .1, .35, .7, 1], [260, 420, 560, 380, 300]) * (1 + .1 * np.interp(np.arange(n), np.arange(0, n + 700, 700), R.standard_normal(n // 700 + 2))); ph = np.cumsum(f) / SR; saw = (ph % 1) ** 4; y = form(flt(saw - saw.mean(), 150, 8000), [(620, 70, 1.2), (1480, 160, 1.1), (2700, 330, .7)]); y = y / np.std(y) * np.interp(q / d, [0, .12, .4, .75, 1], [0, .7, 1, .5, 0]) * .55; put(y, flt(nz(.05), 700, 6000) * np.exp(-t(.05) / .008), 0, .8); put(y, flt(nz(.3), 40, 260) * np.exp(-t(.3) / .07), .05, .7)
save('door', room(np.tanh(y * .7), .3), .9, .75, 4)
n = int(SR * .6); y = np.zeros(n); put(y, flt(nz(.06), 900, 12000) * np.exp(-t(.06) / .007), 0, 2)
for f, g, e in [(1240, 1, .11), (2310, .8, .08), (3870, .6, .06), (5600, .4, .04)]: put(y, np.sin(2 * np.pi * f * t(.5)) * np.exp(-t(.5) / e), .002, g * .6)
for at in (.17, .24, .29): put(y, shard(R.uniform(2600, 5200), .08), at, .35)
save('lock', room(np.tanh(y * .8), .3), .6, .9, 4)
