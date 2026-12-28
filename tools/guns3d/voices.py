#!/usr/bin/env python3
"""Голоса противников и звуки разрушений для «Прохождения».   python3 voices.py папка/kokoro-multi-lang-v1_0 → assets/duel/s-*.ogg
Речь — открытый синтезатор Kokoro (Apache 2.0, github.com/k2-fsa/sherpa-onnx, tts-models); рычание, чавканье, осколки и паук считаются по физике, чужих записей нет."""
import sys, os, types, numpy as np
from scipy.signal import stft, istft, fftconvolve, resample_poly
src = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'sounds.py'), encoding='utf-8').read().split("save('pistol'")[0]   # общие кирпичики: шум, фильтры, лязг, помещение
S = types.ModuleType('s'); S.__file__ = os.path.abspath(__file__); exec(compile(src, 'sounds', 'exec'), S.__dict__); globals().update({k: v for k, v in S.__dict__.items() if not k.startswith('__')})
import sherpa_onnx as so
D = sys.argv[1]; tts = so.OfflineTts(so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(kokoro=so.OfflineTtsKokoroModelConfig(model=D + '/model.onnx', voices=D + '/voices.bin', tokens=D + '/tokens.txt', data_dir=D + '/espeak-ng-data', lexicon=D + '/lexicon-us-en.txt'), num_threads=2)))
def say(text, sid, speed=1.0):
    a = tts.generate(text, sid=sid, speed=speed); x = resample_poly(np.array(a.samples), 147, 80); k = np.nonzero(np.abs(x) > 0.01)[0]; return x[k[0]:k[-1] + 2000]
def vocode(x, f0, breath, shift=1.0, rough=0.3, sub=0.5):
    """Чужое горло: форма рта из речи (огибающая спектра), вместо связок — хрип f0 Гц и дыхание; shift < 1 — глотка больше."""
    n = 2048; _, _, Z = stft(x, SR, nperseg=n, noverlap=n * 3 // 4); L = np.log(np.abs(Z) + 1e-5); C = np.fft.irfft(L, axis=0); C[44:-44] = 0; V = np.exp(np.fft.rfft(C, axis=0).real); b = np.arange(V.shape[0]); V = np.array([np.interp(b / shift, b, v) for v in V.T]).T
    m = len(x) + n; q = np.arange(m) / m; fr = np.interp(q, np.linspace(0, 1, len(f0)), f0) * (1 + flt(R.standard_normal(m), None, 25) * 8 * rough); ph = np.cumsum(fr) / SR; w = ph % 1; p = np.exp(-w * 9) - 0.11 + sub * (np.exp(-((ph / 2) % 1) * 14) - 0.07); p = p / p.std() * (1 + rough * flt(R.standard_normal(m), None, 60) * 4) * (1 - breath) + R.standard_normal(m) * breath
    _, _, E = stft(p, SR, nperseg=n, noverlap=n * 3 // 4); k = min(E.shape[1], V.shape[1]); _, y = istft(E[:, :k] * V[:, :k], SR, nperseg=n, noverlap=n * 3 // 4); return y / np.max(np.abs(y))
def room(x, rt=0.5): return fftconvolve(np.concatenate([x, np.zeros(int(SR * rt * 0.6))]), space(rt))[:len(x) + int(SR * rt * 0.5)]
def mixd(d, *l): return seq2(d, l)
def seq2(d, l):
    o = np.zeros(int(SR * d))
    for at, x, v in l: put(o, x, at, v)
    return o
rub = lambda d, lo, hi: flt(nz(d), lo, hi) * np.hanning(int(SR * d)) ** 0.7
# ---------- солдаты: команда криком через тактическую рацию ----------
for i, (text, sid, sp) in enumerate([('Surrender! Get down on the ground! Hands behind your back!', 11, 1.1), ('Get down on the ground, now! Hands behind your back!', 14, 1.0), ('Surrender! Lie down on the floor! Hands behind your back!', 16, 1.1), ('Drop your weapon! Surrender!', 17, 1.1)]):
    x = say(text, sid, sp); x = resample_poly(x, 15, 16); x = x / np.max(np.abs(x)); e = np.sqrt(np.convolve(x ** 2, np.ones(1500) / 1500, 'same')) + 0.05; x = x / e ** 0.55; x = flt(x, 260, 7000) + flt(x, 1500, 4200) * 1.3; x = np.tanh(x / np.max(np.abs(x)) * 3.4)
    save(f'sol{i + 1}', room(x, 0.55), 1.3, 0.95, 4)
# ---------- зомби: блеют, шепчут невнятное (речь задом наперёд, без голоса), чавкают ----------
Z = [('Bear, meh, bear.', 11, 0.55, [92, 78, 88, 60], 0.35, 0.84), ('Meh. Blah, bear, meh.', 17, 0.55, [74, 96, 70, 55], 0.4, 0.8), ('Ugh, bear, ugh.', 16, 0.5, [66, 82, 58], 0.45, 0.78)]
for i, (text, sid, sp, f0, br, sh) in enumerate(Z): x = vocode(say(text, sid, sp), f0, br, sh, 0.4, 0.8); x = flt(x, 230) + flt(x, 500, 1500) * 1.6 + flt(x, 1500, 5000) * 3.2; x /= np.max(np.abs(x)); save(f'zombie{i + 1}', room(np.tanh(x * 2.4), 0.6), 1.5, 0.9, 4)
W = [('Come closer, the flesh is so warm.', 11, 0.8), ('She is still hungry, so hungry.', 14, 0.78), ('Hush, the others are asleep.', 17, 0.76)]
for i, (text, sid, sp) in enumerate(W): x = vocode(say(text, sid, sp)[::-1], [60, 70, 52], 0.93, 0.88, 0.6, 1.0); x = flt(x, 220) + flt(x, 2200, 9000) * 1.6; save(f'whisper{i + 1}', room(np.tanh(x * 2.2), 0.7), 1.2, 0.8, 4)
def bub(f, d=0.05): q = t(d); return np.sin(2 * np.pi * (f * q + f * 9 * q * q)) * np.exp(-q / (d * 0.22)) * np.minimum(1, q / 0.001)
def smack(d, lo, hi, g=1.0):                              # мокрый рот: смыкание, отлипание, пузырьки слюны
    n = int(SR * d); q = np.arange(n) / SR; o = flt(nz(d), lo, hi) * (np.exp(-((q - d * 0.3) / (d * 0.13)) ** 2) + 0.7 * np.exp(-((q - d * 0.72) / (d * 0.08)) ** 2)); o = o / np.max(np.abs(o)); put(o, thump(150, min(d, 0.12)), d * 0.24, 0.9)
    for _ in range(int(9 * g)): put(o, bub(R.uniform(420, 1900), R.uniform(0.02, 0.06)), R.uniform(0.25, 0.9) * d, R.uniform(0.15, 0.5))
    put(o, click(R.uniform(1900, 3000), d=0.03), d * 0.7, 0.22); return o
save('bite', seq2(1.5, [(0, vocode(say('Hum, num.', 11, 0.8), [90, 70], 0.4, 0.8, 0.6), 0.45)] + [(0.12 + i * 0.31 + R.uniform(-.03, .03), smack(0.27, 260, 2800), 1.0) for i in range(4)]), 1.7, 0.95, 4)
# ---------- монстры: рык из большой груди и собачье чавканье ----------
def growl(d, f0, env, am=24, bright=1.0):
    n = int(SR * d); q = np.arange(n) / SR; x = np.zeros(n)
    for k, (m, g) in enumerate([(1, 1), (0.5, 0.9), (1.47, 0.5)]): fr = np.interp(q / d, np.linspace(0, 1, len(f0)), f0) * m * (1 + flt(R.standard_normal(n), None, 18) * 3); ph = np.cumsum(fr) / SR; x += (np.exp(-(ph % 1) * 7) - 0.14) * g
    x = x * (0.62 + 0.38 * np.sin(2 * np.pi * np.cumsum(am * (1 + flt(R.standard_normal(n), None, 6) * 9)) / SR)) ; x = x / np.std(x) + flt(R.standard_normal(n), None, 5000) * 0.55 * np.abs(np.sin(np.pi * am * q)) ** 2; o = np.zeros(n)
    for f, w, g in [(260, 120, 1.2), (560, 190, 1.0), (1150, 300, 0.75 * bright), (2300, 600, 0.45 * bright), (3700, 900, 0.16 * bright)]: o += flt(x, f - w, f + w) * g
    return np.tanh(o / np.std(o) * 0.9) * np.interp(q / d, np.linspace(0, 1, len(env)), env)
save('beast1', room(seq2(2.3, [(0, growl(2.2, [52, 60, 95, 120, 70, 48], [0, .5, .8, 1, .9, .5, 0], 26), 1), (0.55, vocode(say('Roar!', 17, 0.6), [120, 190, 90], 0.45, 0.66, 0.9), 0.55)]), 0.8), 2.4, 0.98, 4)
save('beast2', room(growl(2.6, [44, 50, 46, 62, 42], [0, .7, 1, .8, 1, .6, 0], 21, 0.8), 0.6), 2.2, 0.98, 4)
save('beast3', room(seq2(1.7, [(0, growl(1.6, [80, 150, 210, 120, 60], [0, 1, 1, .8, .4, 0], 31, 1.5), 1), (0.05, vocode(say('Raw!', 16, 0.5), [150, 260, 110], 0.5, 0.7, 0.9), 0.7)]), 0.9), 2.8, 0.98, 4)
save('chomp', seq2(1.35, [(0, growl(1.3, [58, 74, 60, 80, 55], [0, 1, .7, 1, .7, 0], 27), 0.42)] + [(0.05 + i * 0.205 + R.uniform(-.02, .02), smack(0.19, 320, 4200, 1.4), 1.15) for i in range(6)] + [(0.08 + i * 0.205, metal([(980, .1, 1), (1750, .07, .7), (2600, .05, .4)], 0.05, 1.2), 0.45) for i in range(6)]), 1.9, 0.98, 4)
# ---------- паук ----------
h = nz(1.7); q = t(1.7); save('hiss', room((flt(h, 2600, 11000) + flt(h, 900, 2400) * 0.35) * (0.6 + 0.4 * np.sin(2 * np.pi * (17 * q + 9 * q * q))) * np.interp(q / 1.7, [0, .08, .5, .8, 1], [0, 1, .75, .9, 0]), 0.4), 1.6, 0.8, 4)
o = np.zeros(int(SR * 1.3)); at = 0.0
while at < 1.15: put(o, metal([(R.uniform(1500, 2100), .08, 1), (R.uniform(2900, 3700), .05, .8), (R.uniform(5200, 6400), .03, .4)], 0.05, 2.2), at, R.uniform(0.45, 1)); put(o, thump(240, 0.04), at, 0.35); at += R.choice([0.045, 0.06, 0.085, 0.14])
save('legs', room(o, 0.35), 1.3, 0.75, 4)
o = np.zeros(int(SR * 1.8)); put(o, smack(0.14, 500, 4000, 0.6), 0, 0.9); z = nz(1.7); q = t(1.7); put(o, flt(z, 3000, 12000) * (0.35 + 0.65 * np.abs(flt(R.standard_normal(len(z)), None, 45) * 9)) * np.exp(-q / 0.55) * np.minimum(1, q / 0.03), 0.06, 0.55)
for _ in range(120): put(o, bub(R.uniform(900, 4200), 0.018), 0.05 + R.gamma(1.6, 0.25), R.uniform(0.05, 0.3))
save('acid', o, 1.4, 0.8, 4)
save('fall', seq2(0.9, [(0, thump(70, 0.4), 1.6), (0.004, flt(nz(0.2), 120, 1400) * np.exp(-t(0.2) / 0.04), 1.0), (0.05, smack(0.25, 300, 3000), 0.5)] + [(0.02 + R.random() * 0.22, click(R.uniform(1600, 2600), d=0.04), 0.4) for _ in range(9)]), 1.7, 0.95, 4)
# ---------- после взрыва: осколки звенят и катятся, штукатурка шуршит и сыплется ----------
def chunk(): f = R.uniform(700, 3400); return metal([(f, .09, 1), (f * R.uniform(1.4, 1.7), .06, .8), (f * R.uniform(2.2, 2.9), .035, .5)], 0.07, 2.4) if R.random() < 0.45 else flt(nz(0.05), R.uniform(300, 1500), R.uniform(2500, 7000)) * np.exp(-t(0.05) / R.uniform(0.003, 0.011))
o = np.zeros(int(SR * 3.2))
for _ in range(95):                                       # каждый осколок скачет: удары всё чаще и тише
    a, g, dt = R.gamma(1.7, 0.36), R.uniform(0.15, 1) ** 2, R.uniform(0.1, 0.3)
    for _ in range(R.integers(2, 6)): put(o, chunk(), a, g); a += dt; dt *= 0.62; g *= 0.55
save('debris', room(o, 0.7), 1.5, 0.8, 4)
o = np.zeros(int(SR * 4.2)); q = t(4.0); z = nz(4.0); put(o, flt(z, 1500, 9000) * np.interp(q, [0, .35, 1, 2.2, 4], [0, 1, .7, .3, 0]) * (0.5 + 0.5 * np.abs(flt(R.standard_normal(len(z)), None, 14) * 14)), 0, 0.3)
for _ in range(1500): put(o, flt(nz(0.008), 1800, 11000) * np.exp(-t(0.008) / 0.0016), R.gamma(2.2, 0.55), R.uniform(0.05, 0.5))
for _ in range(16): put(o, flt(nz(0.11), 160, 2200) * np.exp(-t(0.11) / 0.02), 0.2 + R.gamma(2, 0.42), R.uniform(0.4, 1.1))
save('plaster', room(o, 0.5), 1.4, 0.75, 4)
# ---------- свет ----------
q = t(1.0); buzz = np.sign(np.sin(2 * np.pi * 100 * q)) * 0.4 + flt(R.standard_normal(len(q)), 2000, 9000) * (np.sin(2 * np.pi * 100 * q) > 0.6); save('zap', seq2(1.1, [(0, buzz[:int(SR * .16)], .7), (0.16, click(700, d=0.12), 1), (0.4, buzz[:int(SR * .07)], .6), (0.5, click(800, d=0.1), .8), (0.7, buzz[:int(SR * .2)], .5)]), 1.4, 0.7, 4)
save('off', seq2(1.6, [(0, click(420, d=0.25), 1), (0, thump(85, 0.5), 1.1), (0.02, np.sin(2 * np.pi * np.cumsum(np.interp(t(1.4), [0, 1.4], [110, 24])) / SR) * np.exp(-t(1.4) / 0.5), 0.6)]), 1.5, 0.85, 4)
save('torch', seq2(0.16, [(0, click(2100, d=0.05), 0.8), (0.05, click(1500, d=0.07), 1)]), 1, 0.6, 4)
