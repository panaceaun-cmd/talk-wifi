import subprocess, time, re, sys, xml.etree.ElementTree as ET
P = 'com.talkwifi'; APK = 'out/old.apk'; FROM = open('out/from').read().strip()
def sh(c, t=90): return subprocess.run(['adb', 'shell', c], capture_output=True, text=True, timeout=t).stdout
def adb(*a, t=300): r = subprocess.run(['adb', *a], capture_output=True, text=True, timeout=t); return r.stdout + r.stderr
def nodes():
    for _ in range(5):
        sh('rm -f /sdcard/u.xml'); sh('uiautomator dump /sdcard/u.xml'); x = sh('cat /sdcard/u.xml')
        try: return [(n.get('text') or n.get('content-desc') or '', [int(v) for v in re.findall(r'\d+', n.get('bounds'))], n.get('class')) for n in ET.fromstring(x[x.index('<?xml'):]).iter('node')]
        except Exception: time.sleep(2)
    return []
def texts(): return [t for t, _, _ in nodes() if t]
def tap(b): sh(f'input tap {(b[0]+b[2])//2} {(b[1]+b[3])//2}'); time.sleep(1.5)
def find(s, tries=15, scroll=False):
    for _ in range(tries):
        for t, b, _ in nodes():
            if re.search(s, t): return b
        if scroll: sh('input swipe 160 500 160 250 300')
        time.sleep(1.5)
    raise Exception('нет на экране: ' + s + ' | есть: ' + ' / '.join(texts())[:600])
def ok(n, v, info=''): print(('OK  ' if v else 'НЕТ ') + n, info, flush=True); bad.append(n) if not v else None
bad = []
try:
    print(adb('install', '-g', APK).strip()[-60:]); sh(f'appops set {P} REQUEST_INSTALL_PACKAGES allow'); sh(f'logcat -c'); sh(f'am start -W -n {P}/.MainActivity'); time.sleep(5)
    ok('приложение запустилось', bool(sh(f'pidof {P}').strip())); print('экран входа:', texts())
    f = [b for t, b, c in nodes() if 'EditText' in (c or '')]; tap(f[0] if f else find('Ваш ник')); sh('input text Tester'); time.sleep(1); sh('input keyevent 111'); time.sleep(1); tap(find('^Войти$')); time.sleep(5); print('после входа:', texts())
    for _ in range(4):
        b = [b for t, b, _ in nodes() if re.search(r'^(Allow|ALLOW|Разрешить|While using the app)$', t)]
        if not b: break
        tap(b[0]); time.sleep(2)
    ok('работа без ограничений батареи', P in sh('dumpsys deviceidle whitelist')); time.sleep(3); tt = texts(); ok('вкладки видны', any('Контакты' in x for x in tt), tt); ok('поиск по Bluetooth запустился', not any('Ошибка поиска' in x for x in tt))
    svc = lambda: 'isForeground=true' in sh(f'dumpsys activity services {P}'); ok('фоновая служба', svc()); ok('не засыпает', 'talkwifi:online' in sh('dumpsys power'))
    ok('поиск по Wi-Fi слушает', 'B9F0' in sh('cat /proc/net/udp /proc/net/udp6').upper())
    sh('input keyevent 3'); sh('input keyevent 26'); pid = sh(f'pidof {P}').strip(); time.sleep(5); sh('dumpsys battery unplug; dumpsys deviceidle force-idle'); time.sleep(90)
    ok('экран погашен + глубокий сон 90 с: работает', svc() and sh(f'pidof {P}').strip() == pid); sh('dumpsys deviceidle unforce; dumpsys battery reset; input keyevent 224; wm dismiss-keyguard'); time.sleep(3)
    # смахнули из недавних
    sh(f'am start -W -n {P}/.MainActivity'); time.sleep(3); sh('input keyevent 187'); time.sleep(3); sh('input swipe 160 320 160 20 150'); time.sleep(12); ok('смахнули из недавних: работает', svc())
    sh(f'am start -W -n {P}/.MainActivity'); time.sleep(4); ok('открывается сразу, без ввода ника', any('Контакты' in x for x in texts()))
    tap(find('^Ещё$')); print('Ещё:', texts()); tap(find('Обновить приложение')); seen = []; tries = 0
    rx = lambda: sum(int(l.split()[1]) for l in sh('cat /proc/net/dev').replace(':', ': ').splitlines() if re.match(r'\s*(wlan|eth|rmnet|radio)', l)); r0 = rx()
    for _ in range(150):
        t = texts(); pk = sh('dumpsys activity activities | grep -m1 -i topResumedActivity')
        s = ([x for x in t if re.search('Скачиваем|Проверяем|подтвердите|старым|последняя|Не удалось|Разрешите', x)] or [pk.strip()[-90:]])[0]
        if not seen or seen[-1] != s: seen.append(s); print('  обновление:', s, flush=True)
        if 'Не удалось' in s and tries < 6: tries += 1; time.sleep(20); tap(find('Обновить приложение')); time.sleep(3); continue
        if 'packageinstaller' in pk or re.search('старым|последняя|Не удалось', s): break
        time.sleep(1)
    ok('кнопка скачала обновление и дошла до установки/проверки ключа', 'packageinstaller' in pk or 'старым' in seen[-1])
    print('получено из сети за время обновления, МБ:', round((rx() - r0) / 1048576, 1))
    if 'packageinstaller' in pk:
        for _ in range(2):
            for x in ('^(Update|Install|UPDATE|INSTALL)$',):
                try: tap(find(x, 5))
                except Exception: pass
        time.sleep(25)
    v = re.findall(r'versionName=\S+', sh(f'dumpsys package {P}')); print('версия:', v)
    if FROM: ok('ОБНОВИЛОСЬ КНОПКОЙ', v and v[0] != 'versionName=' + FROM); ok('после обновления работает само', svc())
    sh('am start -W -n com.talkwifi/.MainActivity'); time.sleep(5); w = sh('dumpsys window windows'); w = w[w.find('com.talkwifi/com.talkwifi.MainActivity'):][:3000]; png = subprocess.run(['adb', 'exec-out', 'screencap', '-p'], capture_output=True, timeout=60).stdout      # запрещённый экран снимается сплошным чёрным: файл крошечный
    ok('СКРИНШОТ РАЗРЕШЁН', bool(w) and 'SECURE' not in w and len(png) > 15000, '%d байт' % len(png))
    crash = [l for l in sh('logcat -d -b crash').splitlines() if 'talkwifi' in l.lower() or 'Exception' in l]; ok('нет падений', not crash, crash[:12])
    adb('reboot'); time.sleep(20); adb('wait-for-device'); 
    for _ in range(60):
        if sh('getprop sys.boot_completed').strip() == '1': break
        time.sleep(3)
    time.sleep(45); ok('после перезагрузки служба запустилась сама', svc())
except Exception as e: print('ОШИБКА', repr(e)); bad.append(str(e))
print('ИТОГ:', 'ВСЁ ПРОВЕРЕНО' if not bad else 'проблемы: ' + '; '.join(bad)); sys.exit(1 if bad else 0)
