#!/usr/bin/env python3
"""Сигнал приглашения в игру: два призыва горна с басом. Считается с нуля, чужих записей нет.   python3 invite.py → res/raw/invite.ogg, windows/renderer/invite.ogg, assets/duel/s-invite.ogg"""
import os, shutil, subprocess, sys, wave
import numpy as np
SR = 48000; N = int(SR * 2.6); y = np.zeros(N); L = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../..')
def horn(t0, f, d, v=1.0):
    n = int(SR * (d + .25)); t = np.arange(n) / SR; e = np.minimum(1, t / .018) * np.where(t < d, 1 - .25 * t / d, .75 * np.exp(-(t - d) * 22)); ph = 2 * np.pi * np.cumsum(f * (1 + .004 * np.sin(2 * np.pi * 5.5 * t) * np.minimum(1, t * 4)) * (1 - .03 * np.exp(-t * 60))) / SR
    x = sum(np.sin(ph * k + .3 * k) / k ** 1.05 * np.exp(-max(0, k - 3) * (.16 + .5 * np.exp(-t * 9))) for k in range(1, 15)); i = int(t0 * SR); m = min(n, N - i); y[i:i + m] += (x * e * v)[:m]
def drum(t0, v=1.0):
    n = int(SR * .5); t = np.arange(n) / SR; x = np.sin(2 * np.pi * (58 * t + 5.5 * (1 - np.exp(-t * 28)))) * np.exp(-t * 9); i = int(t0 * SR); m = min(n, N - i); y[i:i + m] += (x * v * 1.6)[:m]
for s in (0, 1.18):
    for q, f, d in ((0, 392, .11), (.15, 392, .11), (.30, 523.25, .16), (.50, 659.25, .42 if not s else .62)): horn(s + q, f, d, .5); horn(s + q, f / 2, d, .3); horn(s + q, f * 1.4983 if q == .5 else f * 1.26, d, .2)
    drum(s, .8); drum(s + .5, 1)
r = y.copy()
for dt, g in ((.031, .3), (.057, .22), (.093, .15), (.141, .1)): k = int(dt * SR); r[k:] += y[:-k] * g
r = np.tanh(r / np.max(np.abs(r)) * 1.8); r *= .89 / np.max(np.abs(r)); r[-2400:] *= np.linspace(1, 0, 2400)
w = '/tmp/invite.wav'; f = wave.open(w, 'wb'); f.setnchannels(1); f.setsampwidth(2); f.setframerate(SR); f.writeframes((r * 32767).astype('<i2').tobytes()); f.close()
o = L + '/android/app/src/main/res/raw/invite.ogg'; subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', w, '-c:a', 'libvorbis', '-q:a', '3', '-map_metadata', '-1', '-bitexact', o], check=True); os.remove(w)
for d in ('/windows/renderer/invite.ogg', '/android/app/src/main/assets/duel/s-invite.ogg'): shutil.copy(o, L + d)
