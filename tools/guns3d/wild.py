#!/usr/bin/env python3
"""Звуки новых противников, музыка и рация «Прохождения».   python3 wild.py папка_с_голосом [имя…] → assets/duel/s-*.ogg
Всё считается по формулам, чужих записей нет. Рация — открытый синтезатор Piper, русский голос dmitri (набор данных NabuCasa voice-datasets, CC0; github.com/k2-fsa/sherpa-onnx, tts-models); запускает pip-пакет piper-tts."""
import sys, os, json, types, subprocess, numpy as np
from scipy.signal import fftconvolve, resample_poly, butter, sosfilt
H = os.path.dirname(os.path.abspath(__file__)); D = sys.argv[1]; NAMES = sys.argv[2:]
src = open(H + '/sounds.py', encoding='utf-8').read().split("save('pistol'")[0]; S = types.ModuleType('s'); S.__file__ = os.path.abspath(__file__); sys.argv = ['x'] + NAMES; exec(compile(src, 'sounds', 'exec'), S.__dict__); globals().update({k: v for k, v in S.__dict__.items() if not k.startswith('__')}); OUT = S.OUT
R = np.random.default_rng(11)
def seq(d, l):
    o = np.zeros(int(SR * d))
    for at, x, v in l: put(o, x, at, v)
    return o
def room(x, rt=0.5): return fftconvolve(np.concatenate([x, np.zeros(int(SR * rt * 0.6))]), space(rt))[:len(x) + int(SR * rt * 0.5)]
def env(d, *p): n = int(SR * d); return np.interp(np.arange(n) / n, [a for a, _ in p], [b for _, b in p])
def glot(d, f, rough=0.05, sharp=8):                     # голосовые связки: толчки воздуха с частотой f(t)
    n = int(SR * d); fr = np.interp(np.arange(n) / n, np.linspace(0, 1, len(f)), f) * (1 + rough * flt(R.standard_normal(n), None, 40) * 8); ph = np.cumsum(fr) / SR; x = np.exp(-(ph % 1) * sharp); return x - x.mean()
def form(x, l): return sum(flt(x, f - w, f + w) * g for f, w, g in l)
# жаба: короткие толчки воздуха в горловом мешке
def croak(d, f, rate): n = int(SR * d); q = np.arange(n) / SR; p = np.maximum(0, np.sin(2 * np.pi * rate * q)) ** 3; x = glot(d, f, 0.1, 6) * p; return (form(x, [(330, 110, 1.2), (780, 200, 1), (1500, 320, .55), (2600, 500, .25)]) + flt(nz(d), 300, 2500) * p * .03) * env(d, (0, 0), (.08, 1), (.8, 1), (1, 0))
for i, (d, f, r) in enumerate([(.62, [95, 120, 108], 31), (.85, [78, 98, 82], 24)]): x = croak(d, f, r); save(f'toad{i + 1}', room(x / np.std(x), .45), 1.6, .9, 3)
x = nz(.28); save('hop', seq(.5, [(0, flt(x, 250, 1800) * env(.28, (0, 0), (.3, 1), (1, 0)), .5), (.02, thump(120, .12), .8)]), 1.3, .7, 3)
# мышь: писк-щебет вверх за слух и хлопки перепонок
def chirp(a, b, d): n = int(SR * d); q = np.arange(n) / n; f = a * (b / a) ** q; ph = 2 * np.pi * np.cumsum(f) / SR; return (np.sin(ph) + .4 * np.sin(2 * ph)) * np.sin(np.pi * q) ** .6
def bat(n): return seq(.75, [(i * .085 + R.uniform(0, .02), chirp(R.uniform(5200, 7600), R.uniform(2700, 3900), R.uniform(.035, .07)), R.uniform(.5, 1)) for i in range(n)] + [(.02, flt(nz(.6), 3000, 9000) * env(.6, (0, 0), (.2, 1), (1, 0)), .05)])
save('bat1', room(bat(6), .3), 1.5, .72, 3); save('bat2', room(bat(4), .3), 1.5, .72, 3)
def flapw(d, lo, hi): n = int(SR * d); return flt(nz(d), lo, hi) * np.sin(np.pi * np.linspace(0, 1, n)) ** 2
save('flap', seq(.6, [(i * .13, flapw(.11, 180, 1500), 1) for i in range(4)]), 1.2, .6, 3)
save('wings', seq(1.5, [(i * .5, flapw(.42, 60, 700), 1) for i in range(3)] + [(i * .5 + .1, thump(62, .3), .7) for i in range(3)]), 1.5, .85, 3)
# птеродактиль: пронзительный крик с хрипом и срывом
def scream(d, f): x = glot(d, f, .09, 10); n = len(x); q = np.arange(n) / SR; x = x * (1 + .5 * np.sin(2 * np.pi * 57 * q)); y = form(x, [(1150, 300, 1), (2300, 520, 1.3), (3600, 700, 1), (5200, 900, .5)]); return (y / np.std(y) + .35 * flt(nz(d), 1800, 8000)) * env(d, (0, 0), (.05, 1), (.7, .95), (1, 0))
save('screech1', room(scream(1.35, [620, 1250, 1500, 1320, 760]), 1.3), 2.0, .95, 4); save('screech2', room(seq(1.4, [(0, scream(.4, [900, 1500, 1050]), 1), (.5, scream(.75, [800, 1650, 1420, 700]), 1)]), 1.2), 2.0, .95, 4)
# громила: рёв внутри железного шлема, шаги, удар по броне
def helm(x): h = np.zeros(int(SR * .06)); h[0] = 1; [put(h, np.array([1.0]), a, g) for a, g in [(.0021, .6), (.0047, .45), (.0083, .3), (.013, .2)]]; return fftconvolve(x, h)[:len(x)]
x = glot(1.9, [58, 74, 96, 82, 50], .14, 7); y = form(x, [(240, 110, 1.4), (520, 160, 1.2), (950, 260, .8), (2100, 500, .3)]); y = helm(y / np.std(y) + .3 * flt(nz(1.9), 200, 2500)) * env(1.9, (0, 0), (.1, 1), (.75, .9), (1, 0)); save('roar', room(y, 1.1), 2.4, .98, 4)
pl = lambda f, d: metal([(f, .2, 1), (f * 1.53, .16, .8), (f * 2.31, .1, .6), (f * 3.7, .06, .4)], d, 1.4)
save('stomp', room(seq(.8, [(0, thump(52, .45), 2), (.01, flt(nz(.12), 80, 900) * np.exp(-t(.12) / .03), 1), (.05, pl(620, .25), .35), (.11, pl(870, .2), .22)]), .6), 1.8, .95, 3)
save('armor', seq(.4, [(0, pl(1350, .38), 1), (.002, click(3100, d=.05), .8)]), 1.3, .75, 3)
save('sil', seq(.3, [(0, flt(nz(.16), 250, 3600) * np.exp(-t(.16) / .022), 1), (0, thump(170, .09), .9), (.035, click(2300, d=.05), .55), (.07, click(1700, d=.05), .5)]), 1.4, .55, 4)
save('pick', seq(.5, [(0, click(900, d=.09), .8), (.07, np.sin(2 * np.pi * 660 * t(.16)) * np.exp(-t(.16) / .06), .5), (.16, np.sin(2 * np.pi * 990 * t(.28)) * np.exp(-t(.28) / .09), .55)]), 1.1, .7, 3)
save('rank', room(seq(1.6, [(i * .13, sum(np.sin(2 * np.pi * f * m * t(.9)) / m for m in (1, 2, 3)) * np.exp(-t(.9) / .28) * np.minimum(1, t(.9) / .01), .6) for i, f in enumerate([392, 523.3, 659.3, 784])]), .9), 1.2, .8, 4)
n = int(SR * 2.4); q = np.arange(n) / SR; g = glot(2.4, [27, 27.6, 27], .03, 5); x = form(g, [(90, 45, 1.3), (230, 90, 1), (640, 200, .5), (1500, 500, .22)]); x = x / np.std(x) + .12 * flt(nz(2.4), 700, 5000) * (1 + np.sin(2 * np.pi * 27 * q)); x *= env(2.4, (0, 0), (.15, 1), (.85, 1), (1, 0)); save('gen', x, 1.3, .7, 2)
# плакальщица: женский вой, дрожащий и сползающий; горящий череп: хохот сквозь огонь
def wail(d, f, v=6): n = int(SR * d); q = np.arange(n) / SR; x = glot(d, f, .03, 5) * (1 + .25 * np.sin(2 * np.pi * v * q)); y = form(x, [(420, 120, .7), (900, 180, 1.2), (1500, 260, .8), (2900, 420, .7), (3900, 500, .3)]); return (y / np.std(y) + .22 * flt(nz(d), 1200, 7000)) * env(d, (0, 0), (.18, 1), (.7, .85), (1, 0))
save('wail1', room(wail(2.1, [330, 520, 690, 640, 480, 300]), 1.6), 1.5, .85, 3); save('wail2', room(wail(1.7, [420, 390, 440, 330, 250], 5) * .8, 1.8), 1.3, .7, 3)
x = nz(1.3); q = np.arange(len(x)) / SR; save('flame', flt(x, 90, 900) * (1 + .7 * flt(R.standard_normal(len(x)), None, 9) * 14) * env(1.3, (0, 0), (.2, 1), (.7, .8), (1, 0)), 1.4, .6, 3)
def ha(f, d=.13): return form(glot(d, [f * 1.15, f, f * .8], .12, 6), [(620, 160, 1.2), (1150, 220, 1), (2500, 420, .5)]) * env(d, (0, 0), (.15, 1), (1, 0))
save('laugh', room(helm(seq(1.5, [(i * .155, ha(f), 1) for i, f in enumerate([150, 165, 172, 160, 140, 122, 104, 88])] + [(0, flt(nz(1.3), 100, 900) * env(1.3, (0, 0), (.2, 1), (1, 0)), .03)])), .9), 2.0, .9, 3)
# ---------- музыка: три слоя по 16 секунд, кольцом без шва; слои добавляются с опасностью ----------
def ring_(x, n):                                         # хвост возвращается в начало — шва не слышно
    o = x[:n].copy(); r = x[n:2 * n]; o[:len(r)] += r; return o
BPM, L = 90, 16.0; N0 = int(SR * L); beat = 60 / BPM; W = np.zeros
def msave(name, x, peak, q):
    if NAMES and name not in NAMES: return
    x = x / np.max(np.abs(x)) * peak; y = x.astype('<f4').tobytes(); subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-ar', '32000', '-c:a', 'libvorbis', '-q:a', str(q), OUT + 's-' + name + '.ogg'], input=y, check=True); print(name, os.path.getsize(OUT + 's-' + name + '.ogg') // 1024, 'КБ')
def pad(f, d, dark): q = t(d); x = sum(((q * f * k + R.random()) % 1 - .5) for k in (1, 1.006, .994, .5)); x = flt(x, 35, dark, 2); return x * np.minimum(1, q / (d * .35)) * np.minimum(1, (d - q) / (d * .35))
E2 = lambda s: 55 * 2 ** (s / 12)
m1 = W(2 * N0)
for i, ch in enumerate([(0, 7, 12, 15), (0, 7, 13, 16), (-2, 5, 10, 17), (-4, 3, 8, 15)]):
    for k, s in enumerate(ch): put(m1, pad(E2(s), 6.4, 320 + 130 * k), i * 4.0, .5 if k else .9)
wind = flt(R.standard_normal(2 * N0), 180, 700) * (1 + .8 * np.sin(2 * np.pi * np.arange(2 * N0) / N0 * 3)); m1 += wind * .1 * (np.arange(2 * N0) < N0); msave('m1', ring_(m1, N0), .8, 1)
m2 = W(2 * N0)
for i in range(24 * 2):
    a = i * beat / 2; bar = int(a // 4) % 4; root = (0, 1, -2, -4)[bar]
    if a < L: q = t(.24); f = E2(root + (12 if i % 8 in (3, 6) else 0)); put(m2, flt(np.sign(np.sin(2 * np.pi * f * q)) * .6 + np.sin(2 * np.pi * f * q), 40, 700 + 260 * (i % 4 == 0)) * np.exp(-q / .11) * np.minimum(1, q / .004), a, .8 if i % 2 == 0 else .55)
for i in range(24): put(m2, flt(nz(.05), 6000, 14000) * np.exp(-t(.05) / .012), (i + .5) * beat, .12)
msave('m2', ring_(m2, N0), .8, 1)
m3 = W(2 * N0); tom = lambda f: thump(f, .5) * 1.4 + np.pad(flt(nz(.04), 200, 2500) * np.exp(-t(.04) / .008), (0, int(SR * .5) - int(SR * .04))) * .5
for b in range(6):
    b0 = b * 4 * beat
    for k, f, g in [(0, 55, 1), (.75, 55, .7), (1, 88, .75), (1.5, 55, .8), (2, 55, 1), (2.75, 70, .7), (3, 88, .9), (3.5, 110, .7), (3.75, 110, .6)]: put(m3, tom(f), b0 + k * beat, g)
    for k in (1, 3): put(m3, flt(nz(.22), 900, 9000) * np.exp(-t(.22) / .05), b0 + k * beat, .4)
    for k in range(16): put(m3, flt(nz(.03), 7000, 15000) * np.exp(-t(.03) / .007), b0 + k * beat / 4, .16 if k % 4 else .28)
for i, s in enumerate((24, 25, 24, 22)):                 # резкие смычки
    for k in range(12): q = t(.17); f = E2(s); x = sum(((q * f * z) % 1 - .5) for z in (1, 1.008, 1.5)); put(m3, flt(x, 250, 3800) * np.sin(np.pi * np.minimum(1, q / .17)) ** .5, i * 4 + k * beat / 2, .22 if k % 3 else .34)
msave('m3', ring_(m3, N0), .85, 1)
# ---------- рация ----------
RD = json.loads(open(OUT + 'radio.js', encoding='utf-8').read().split('=', 1)[1])
if not NAMES or any(n.startswith('r') and n[1:].isdigit() for n in NAMES):
    from piper_tts import PiperVoice, SynthesisConfig; tts = PiperVoice.load(D + '/ru_RU-dmitri-medium.onnx'); tot = 0; long = {}
    for k, l in RD.items():
        x = np.concatenate([c.audio_float_array for c in tts.synthesize(' '.join(l[:-1]), SynthesisConfig(length_scale=1.28))]); x = resample_poly(x, 320, 441); bp = lambda y, lo, hi: sosfilt(butter(4, [lo, hi], 'bandpass', fs=16000, output='sos'), y); x = x / np.max(np.abs(x)); e = np.sqrt(np.convolve(x ** 2, np.ones(500) / 500, 'same')) + .06; x = np.tanh(bp(x / e ** .5, 300, 3700) * 1.8); x = x / np.max(np.abs(x)); n = len(x); pre, post = 2600, 2600; y = np.zeros(n + pre + post); y[pre:pre + n] = x * .85; y += bp(R.standard_normal(len(y)), 700, 3600) * .014
        for at, f in ((300, 1450), (n + pre + 500, 1050)): z = np.arange(900) / 16000; y[at:at + 900] += np.sin(2 * np.pi * f * z) * np.sin(np.pi * np.arange(900) / 900) * .28
        f = OUT + f's-r{k}.ogg'; subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'f32le', '-ar', '16000', '-ac', '1', '-i', '-', '-c:a', 'libvorbis', '-q:a', '1', f], input=(y * .8).astype('<f4').tobytes(), check=True); tot += os.path.getsize(f); long[k] = round(len(y) / 16000, 1)
    print('рация', tot // 1024, 'КБ', long)
