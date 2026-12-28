#!/usr/bin/env python3
"""Звуки оружия для «AR Дуэли»: считаются по физике выстрела (ударная волна, выхлоп газов, механика, эхо), чужих записей нет.   python3 sounds.py → assets/duel/s-*.ogg"""
import numpy as np, subprocess, os, sys
from scipy.signal import butter, sosfilt, fftconvolve
SR = 44100; R = np.random.default_rng(7); OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../android/app/src/main/assets/duel/')
t = lambda d: np.arange(int(SR * d)) / SR
def flt(x, lo=None, hi=None, n=2):
    if lo: x = sosfilt(butter(n, lo, 'hp', fs=SR, output='sos'), x)
    if hi: x = sosfilt(butter(n, hi, 'lp', fs=SR, output='sos'), x)
    return x
nz = lambda d: R.standard_normal(int(SR * d))
def put(o, x, at, g=1.0):
    i = int(at * SR); n = min(len(x), len(o) - i)
    if n > 0: o[i:i + n] += x[:n] * g
def blast(T, d=None):                                   # волна Фридлендера: резкий скачок давления и разрежение
    q = t(d or T * 14); return (1 - q / T) * np.exp(-q / T)
def crack(T):                                           # N-волна сверхзвуковой пули
    q = t(T); return flt(np.concatenate([1 - 2 * q / T, np.zeros(200)]), 400, 16000)
def gas(d, tau, f0, f1):                                # выхлоп: шум, который темнеет и затихает
    x = nz(d); q = t(d)[:len(x)]; a = flt(x, 60, f0) * np.exp(-q / tau); b = flt(x, 40, f1) * np.exp(-q / (tau * 2.6)); return a + b * 0.8
def thump(f, d, k=0.6):
    q = t(d); return np.sin(2 * np.pi * (f * (0.45 * q + k * d * 0.12 * (1 - np.exp(-q / (d * 0.12)))))) * np.exp(-q / (d * 0.28)) * np.minimum(1, q / 0.0015)
def metal(fr, d, br=1.0):                               # лязг: затухающие собственные частоты металла
    q = t(d); o = sum(np.sin(2 * np.pi * f * q + R.random() * 6) * np.exp(-q / (d * k)) * g for f, k, g in fr); c = flt(nz(d), 1800, 11000) * np.exp(-q / 0.004) * br; return (o / len(fr) + c) * np.minimum(1, q / 0.0004)
def click(f, g=1.0, d=0.07): return metal([(f, 0.12, 1), (f * 1.63, 0.09, 0.8), (f * 2.41, 0.06, 0.6), (f * 3.87, 0.04, 0.5)], d, 1.6) * g
def space(rt, n=14, first=0.012, last=0.11, dark=3200):  # отклик места: отражения от стен и хвост
    h = np.zeros(int(SR * rt * 1.1)); h[0] = 1
    for i in range(n): at = first * (last / first) ** (i / n) * R.uniform(0.85, 1.15); e = flt(np.concatenate([[1.0], np.zeros(120)]), None, dark * R.uniform(0.6, 1.5), 1); put(h, e, at, R.choice([-1, 1]) * 0.5 * (1 - i / n * 0.6))
    q = np.arange(len(h)) / SR; tail = flt(R.standard_normal(len(h)), 120, dark) * np.exp(-6.9 * q / rt) * np.minimum(1, q / 0.03); return h + tail * 0.022
def save(name, x, drive=1.0, peak=0.97, q=5):
    x = np.tanh(x / np.max(np.abs(x)) * drive); x = flt(x, 28); x = x / np.max(np.abs(x)) * peak; n = int(SR * 0.05); x[-n:] *= np.linspace(1, 0, n) ** 2
    k = np.nonzero(np.abs(x) > 0.0015)[0]; x = x[:k[-1] + 1]; p = subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-c:a', 'libvorbis', '-q:a', str(q), OUT + 's-' + name + '.ogg'], input=x.astype('<f4').tobytes()); assert p.returncode == 0
    e = np.sqrt(np.convolve(x ** 2, np.ones(441) / 441, 'same')); c = np.fft.rfftfreq(len(x), 1 / SR); S = np.abs(np.fft.rfft(x)) ** 2; print(f'{name:8} {len(x) / SR:5.2f} с  {os.path.getsize(OUT + "s-" + name + ".ogg") // 1024:3} КБ  центр {int((c * S).sum() / S.sum())} Гц  до −30 дБ {np.nonzero(e > e.max() / 31.6)[0][-1] / SR:.2f} с')
def shot(d, T, tau, f0, f1, th, room, sonic=0, mech=(), g=(1, 1.1, 0.9)):
    o = np.zeros(int(SR * d)); put(o, flt(blast(T), None, 15000), 0.001, 2.2 * g[0]); put(o, gas(d * 0.8, tau, f0, f1), 0.0012, g[1]); put(o, thump(*th), 0.001, 1.6 * g[2])
    if sonic: put(o, crack(0.0004), 0, sonic)
    o = np.tanh(o * 1.5); o = fftconvolve(o, space(*room))[:len(o)]
    for at, x, v in mech: put(o, x, at, v)
    return o + flt(o, 650) * 1.6                          # динамик телефона не передаёт низ: выделяем то, что он слышит
save('pistol', shot(1.1, 0.0006, 0.022, 9000, 1500, (165, 0.16), (0.75,), 0, [(0.038, click(2300), 0.35), (0.074, click(1700), 0.4)]), 1.7)
save('rifle', shot(1.0, 0.0008, 0.018, 11000, 1900, (140, 0.15), (0.7, 14, 0.01, 0.09, 4200), 2.2, [(0.03, click(2900), 0.22), (0.062, click(2100), 0.25)]), 1.9)
save('sniper', shot(2.3, 0.0013, 0.04, 9500, 1100, (98, 0.3), (1.7, 18, 0.016, 0.28, 2800), 2.6), 1.9)
save('heavy', shot(3.0, 0.0024, 0.075, 7500, 700, (62, 0.55), (2.2, 20, 0.018, 0.36, 2200), 2.4, [(0.12, click(900), 0.35), (0.2, click(700), 0.4)], (1.2, 1.3, 1.4)), 2.4)
# кремнёвый: щелчок курка, вспышка пороха на полке, потом глухой раскатистый выстрел
f = np.zeros(int(SR * 2.1)); put(f, click(1500, d=0.09), 0, 0.5); h = nz(0.12); put(f, flt(h, 1500, 9000) * np.hanning(len(h)) ** 0.5 * np.exp(-t(0.12)[:len(h)] / 0.05), 0.012, 0.28); put(f, shot(2.0, 0.0034, 0.085, 3800, 520, (72, 0.5), (1.5, 16, 0.016, 0.24, 1800), 0, (), (0.9, 1.4, 1.2)), 0.075); save('flint', f, 1.6)
# взрыв гранаты: удар, раскат, обломки
b = np.zeros(int(SR * 3.6)); put(b, flt(blast(0.007), None, 9000), 0.001, 3); put(b, gas(2.6, 0.16, 6000, 420), 0.002, 1.5); put(b, thump(46, 1.1), 0.001, 2.6); put(b, thump(31, 1.6), 0.02, 1.4); b = np.tanh(b * 1.8); b = fftconvolve(b, space(2.4, 22, 0.014, 0.4, 1700))[:len(b)]
for i in range(46): at = 0.16 + R.gamma(2, 0.22); put(b, flt(nz(0.05), R.uniform(700, 2600), R.uniform(3000, 9000)) * np.exp(-t(0.05) / R.uniform(0.003, 0.012)), at, 0.05 * R.random() * np.exp(-at))
save('boom', b + flt(b, 500) * 1.6, 2.2)
save('bounce', metal([(1240, .16, 1), (2130, .12, .7), (3420, .08, .5), (560, .1, .9)], 0.22, 1.4) + np.pad(thump(150, 0.09), (0, int(SR * 0.22) - int(SR * 0.09))) * 0.9, 1.2, 0.8, 4)
roll = np.zeros(int(SR * 0.9))
for i in range(34): put(roll, metal([(900 + R.uniform(-120, 160), .1, 1), (1900, .07, .5)], 0.05, 0.7), R.random() * 0.82, R.uniform(0.15, 0.6))
save('roll', roll * np.hanning(len(roll)) ** 0.4, 1, 0.5, 3)
def seq(d, *l):
    o = np.zeros(int(SR * d))
    for at, x, v in l: put(o, x, at, v)
    return o
rub = lambda d, lo, hi: flt(nz(d), lo, hi) * np.hanning(int(SR * d)) ** 0.7
save('pin', seq(0.5, (0, click(3600, d=0.12), 0.7), (0.05, rub(0.08, 3000, 9000), 0.12), (0.26, click(2400, d=0.2), 0.8)), 1, 0.6, 4)
save('throw', rub(0.34, 250, 1500) * np.linspace(0.4, 1, int(SR * 0.34)), 1, 0.4, 3)
save('dry', seq(0.12, (0, click(2600, d=0.05), 0.8), (0.03, click(1700, d=0.05), 0.35)), 1, 0.6, 4)
save('bolt', seq(0.95, (0, click(1500, d=0.1), 0.8), (0.09, rub(0.16, 1200, 6000), 0.14), (0.25, click(1100, d=0.12), 1), (0.5, rub(0.16, 1200, 6000), 0.14), (0.66, click(1300, d=0.1), 0.9), (0.76, click(2000, d=0.1), 0.8)), 1, 0.7, 4)
save('magout', seq(0.42, (0, click(2300), 0.7), (0.06, rub(0.2, 900, 4500), 0.12), (0.3, click(650, d=0.1), 0.35)), 1, 0.6, 4); save('magin', seq(0.34, (0, rub(0.12, 900, 4500), 0.12), (0.12, click(980, d=0.12), 1), (0.15, click(1900), 0.5)), 1, 0.75, 4); save('rack', seq(0.34, (0, rub(0.09, 1500, 7000), 0.16), (0.08, click(1500, d=0.09), 0.9), (0.19, click(2100, d=0.1), 1)), 1, 0.75, 4)
# пистоль: порох из рожка, пуля, шомпол, взвод курка
pour = np.zeros(int(SR * 1.6))
for i in range(900): put(pour, flt(nz(0.006), 3000, 12000) * np.exp(-t(0.006) / 0.0012), R.random() * 1.5, R.uniform(0.1, 0.5))
save('pour', pour * np.hanning(len(pour)) ** 0.4, 1, 0.3, 3); save('ram', seq(1.0, (0, rub(0.42, 500, 3000), 0.3), (0.4, click(420, d=0.12), 0.8), (0.55, rub(0.35, 500, 2600), 0.22)), 1, 0.55, 3); save('cock', seq(0.5, (0, click(1300, d=0.08), 0.6), (0.24, click(1000, d=0.12), 1)), 1, 0.7, 4)
