#!/usr/bin/env python3
"""Кладёт новую версию игры «AR Дуэль» в Talk Wi-Fi.   python3 tools-duel.py путь/к/android/assets/index.html
Сама игра не меняется: убирается PeerJS (игра по коду здесь не нужна) и подключаются camera.js (зум), arms.js (параметры оружия), guns3d.js, arsenal.js (оружие и граната), talk.js — связь через разговор."""
import re, sys
s = open(sys.argv[1], encoding='utf-8').read(); s = re.sub(r'<script src="peerjs[^>]*></script>\n', '', s)
tick = 'setInterval(() => { if(playing && firing && GUNS[gun].auto) shoot(performance.now()); }, 20);'; assert tick in s; s = s.replace(tick, 'setInterval(() => { if(window.ARSENAL) ARSENAL.volley(performance.now()); }, 10);')   # очередь — по часам, см. arsenal.js
for q in ["$('fireBtn').onpointerdown = e => { e.preventDefault(); unlockAudio(); firing = true; shoot(performance.now()); };\n", "['pointerup','pointercancel','pointerleave'].forEach(n => $('fireBtn').addEventListener(n, () => firing = false));\n"]: assert q in s; s = s.replace(q, '')
assert s.count('</body>') == 1 and 'peerjs.min' not in s and 'cdn.jsdelivr' not in s
open('android/app/src/main/assets/duel/index.html', 'w', encoding='utf-8').write(s.replace('<script src="tf.min.js">', '<script src="camera.js"></script>\n<script src="tf.min.js">').replace('</body>', '<script src="arms.js"></script>\n<script src="poses.js"></script>\n<script src="foes.js"></script>\n<script src="spider.js"></script>\n<script src="beasts.js"></script>\n<script src="sheet.js"></script>\n<script src="guns3d.js"></script>\n<script src="arsenal.js"></script>\n<script src="radio.js"></script>\n<script src="wild.js"></script>\n<script src="extra.js"></script>\n<script src="campaign.js"></script>\n<script src="talk.js"></script>\n</body>'))
