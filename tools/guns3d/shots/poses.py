#!/usr/bin/env python3
"""Обрезает снимки poses.js, кладёт h-*.webp, a-*.webp и poses.js: [x0, y0, x1, y1, дуло x, дуло y] от середины экрана в долях его высоты."""
import json, os, sys
from PIL import Image
S = sys.argv[1]; D = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../../android/app/src/main/assets/duel/'); P = {}
for k, m in json.load(open(S + '/muz.json')).items():
    a = Image.open(f'{S}/{k}.png').convert('RGBA'); W, H = a.size[0], 800; b = a.getchannel('A').point(lambda v: 255 if v > 8 else 0).getbbox(); c = a.crop(b); c.save(D + k + '.webp', quality=84, method=6)
    P[k] = [round(v, 4) for v in ((b[0] - W / 2) / H, (b[1] - H / 2) / H, (b[2] - W / 2) / H, (b[3] - H / 2) / H, *m)]; print(k, c.size, os.path.getsize(D + k + '.webp') // 1024, 'КБ', P[k])
open(D + 'poses.js', 'w').write('window.POSES=' + json.dumps(P) + ';\n')
