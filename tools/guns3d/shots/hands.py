#!/usr/bin/env python3
"""Обрезает снимки hands.js: h-*.webp, a-*.webp, r-*.webp, poses.js (POSES) и reel.js (REEL — слои и пути рук для быстрой графики)."""
import json, os, sys, glob
from PIL import Image
S = sys.argv[1]; D = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../../android/app/src/main/assets/duel/'); j = json.load(open(S + '/hands.json')); P = {}; total = 0
for f in glob.glob(D + 'r-*.webp'): os.remove(f)
def cut(k, z=1, q=82):
    global total
    a = Image.open(f'{S}/{k}.png').convert('RGBA'); W, H = a.size[0], 800; b = a.getchannel('A').point(lambda v: 255 if v > 8 else 0).getbbox()
    if not b: return None
    c = a.crop(b); c = c.resize((max(1, round(c.width * z)), max(1, round(c.height * z))), Image.LANCZOS) if z != 1 else c; c.save(D + k + '.webp', quality=q, method=6); total += os.path.getsize(D + k + '.webp')
    return [round(v, 4) for v in ((b[0] - W / 2) / H, (b[1] - H / 2) / H, (b[2] - W / 2) / H, (b[3] - H / 2) / H)]
for k, m in j['J'].items(): P[k] = cut(k, 1, 84) + [round(x, 4) for x in m['muz']]
open(D + 'poses.js', 'w').write('window.POSES=' + json.dumps(P) + ';\n'); R = {}
for k, r in j['R'].items():
    o = {'S': [[*(cut(f'r-{k}-{i}', .75) or [0, 0, 0, 0]), *[round(s[x], 4) for x in 'xyas'], 1 if k == 'nade' or 'S' in s else 0] for i, s in enumerate(r['S'])], 'F': [[round(x, 4) for x in f] for f in r['F']]}
    for b in 'no':
        if os.path.exists(f'{S}/r-{k}-{b}.png'): o[b] = cut(f'r-{k}-{b}', .8)
    # рука сверху или спереди рисуется поверх оружия, рука с магазином — позади
    for i, s in enumerate(r['S']): o['S'][i][8] = 1 if k in ('nade', 'flint', 'revolver') or s['key'][:1] in {'pistol': '23', 'rifle': '2', 'bow': '123', 'rocket': '3'}.get(k, '') and s['key'] else 0
    R[k] = o
R['knife'] = {'S': [cut(f'r-knife-{i}', .75) for i in range(7)]}
open(D + 'reel.js', 'w').write('/* Слои и пути рук для быстрой графики: tools/guns3d/shots/hands.js */\nwindow.REEL=' + json.dumps(R, separators=(',', ':')) + ';\n'); print('картинки', total // 1024, 'КБ', 'reel.js', os.path.getsize(D + 'reel.js') // 1024, 'КБ')
