#!/usr/bin/env python3
"""Сжимает /tmp/g/f-*.png в assets/duel/f-*.webp."""
import os
from PIL import Image
D = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../android/app/src/main/assets/duel/')
for k in ['zombie', 'monster', 'soldier', 'soldierS', 'cover']: a = Image.open(f'/tmp/g/f-{k}.png').convert('RGBA'); a.save(D + f'f-{k}.webp', quality=80, method=6); print(k, a.size, os.path.getsize(D + f'f-{k}.webp') // 1024, 'КБ')
