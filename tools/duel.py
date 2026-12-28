#!/usr/bin/env python3
"""Кладёт новую версию игры «AR Дуэль» в Talk Wi-Fi.   python3 tools-duel.py путь/к/android/assets/index.html
Сама игра не меняется: убирается PeerJS (игра по коду здесь не нужна) и подключаются camera.js (зум), arms.js (параметры оружия), guns3d.js, arsenal.js (оружие и граната), talk.js — связь через разговор."""
import re, sys
s = open(sys.argv[1], encoding='utf-8').read(); s = re.sub(r'<script src="peerjs[^>]*></script>\n', '', s); assert s.count('</body>') == 1 and 'peerjs.min' not in s and 'cdn.jsdelivr' not in s
open('android/app/src/main/assets/duel/index.html', 'w', encoding='utf-8').write(s.replace('<script src="tf.min.js">', '<script src="camera.js"></script>\n<script src="tf.min.js">').replace('</body>', '<script src="arms.js"></script>\n<script src="guns3d.js"></script>\n<script src="arsenal.js"></script>\n<script src="talk.js"></script>\n</body>'))
