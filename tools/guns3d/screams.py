#!/usr/bin/env python3
"""Крики «Штурма»: боль в огне (scream1–2) и предсмертные (die1–3).   python3 screams.py [имя…] → assets/duel/s-*.ogg
Голос считается по физике: толчки связок, срыв на хрип, форма рта для «А-а», выдох в конце. Чужих записей нет."""
import sys, os
H = os.path.dirname(os.path.abspath(__file__)); names = sys.argv[1:]; sys.argv = ['wild.py', ''] + names
exec(compile(open(H + '/wild.py', encoding='utf-8').read().split('# жаба:')[0].replace('os.path.abspath(__file__)', repr(H + '/wild.py')), 'wild', 'exec')); R = np.random.default_rng(23)
def cry(d, f, vol, rough=.05, sub=.35, mouth=(0, 0), breath=.16):
    """f — высота по времени, vol — громкость, rough — дрожь, sub — хрип (связки бьются через раз), mouth — рот от 0 (открыт, «А») до 1 (закрывается, «Ы»)."""
    n = int(SR * d); q = np.arange(n) / n; x = glot(d, f, rough, 5.5) + sub * glot(d, [v / 2 for v in f], rough * 1.6, 9); x *= 1 + .3 * flt(R.standard_normal(n), 25, 75) * 6; m = np.interp(q, np.linspace(0, 1, len(mouth)), mouth)
    a = form(x, [(820, 190, 1.25), (1280, 230, 1.1), (2650, 420, .85), (3500, 500, .6), (4600, 700, .22)]); b = form(x, [(420, 130, 1.3), (1050, 230, .7), (2350, 380, .4), (3300, 450, .22)]); a /= np.std(a); b /= np.std(b); air = flt(nz(d)[:n], 900, 6500); y = a * (1 - m) + b * m * .8 + air / np.std(air) * breath * (1 + 2 * q)
    return y * np.interp(q, np.linspace(0, 1, len(vol)), vol)
out = lambda n, x, rt=.7: save(n, room(np.tanh(x * .75), rt), 1.5, .93, 4)
out('scream1', seq(2.5, [(0, cry(1.25, [250, 390, 455, 470, 440, 400, 330], [0, .9, 1, 1, .95, .8, 0], .05, .45), 1), (1.42, cry(.95, [300, 430, 480, 420, 290], [0, 1, 1, .8, 0], .06, .55, (0, 0, .2)), .95)]))
out('scream2', seq(2.4, [(0, cry(.55, [280, 410, 440, 350], [0, 1, .95, 0], .05, .4), .9), (.68, cry(1.6, [270, 420, 495, 510, 470, 430, 350, 260], [0, .9, 1, 1, 1, .85, .6, 0], .065, .6, (0, 0, 0, .35)), 1)]))
out('die1', seq(1.5, [(0, cry(1.35, [230, 330, 345, 300, 235, 170, 115], [0, 1, 1, .8, .55, .3, 0], .04, .4, (0, 0, .3, .8)), 1)])); out('die2', seq(1.25, [(0, cry(.28, [190, 260, 210], [0, 1, 0], .05, .5, (.2, .5)), .9), (.33, cry(.85, [240, 290, 225, 150, 95], [0, .95, .7, .35, 0], .06, .7, (.1, .5, 1), .3), .95)])); out('die3', seq(1.15, [(0, cry(1.0, [290, 385, 400, 330, 220, 130], [0, 1, .95, .7, .35, 0], .05, .35, (0, .1, .6)), 1)]))
