#!/usr/bin/env python3
"""Сжимает /tmp/g/f-*.png в assets/duel/f-*.webp."""
import os, sys
from PIL import Image
D = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../android/app/src/main/assets/duel/')
L = ['f-' + k for k in (sys.argv[1:] or ['zombie', 'monster', 'soldier', 'soldierS', 'cover', 'brute'])] + ['p-med', 'p-ammo', 'p-gen']
for k in L: a = Image.open(f'/tmp/g/{k}.png').convert('RGBA'); a.save(D + f'{k}.webp', quality=80, method=6); print(k, a.size, os.path.getsize(D + f'{k}.webp') // 1024, 'КБ')
