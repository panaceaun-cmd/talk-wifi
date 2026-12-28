'use strict';
/* Управление устройством: окна «открыть доступ» и «введите пароль», мышь и клавиатура поверх экрана собеседника, маленькое окно на экране хозяина.
   Правила (кто, кому и насколько) — в src/remote.js; здесь только показ и ввод. */
const T_RC = {
  ru: { rcGive: 'Дать управление', rcCtl: 'Управлять', rcT: 'Полный доступ к этому компьютеру', rcQ: 'Вы точно хотите открыть полный доступ к своему устройству? Придумайте пароль, который должен ввести собеседник, или нажмите «Отмена».', rcWho: 'Доступ получит', rcWarn: '⚠ Он сможет делать на этом компьютере всё то же, что и вы: открывать файлы, почту и банк, ставить и удалять программы. Давайте доступ только тому, кого знаете лично. Сотрудники банка, полиции и «техподдержки» о таком не просят никогда.',
    rcPass: 'Придумайте пароль (от 4 знаков)', rcRnd: '🎲 Случайный', rcFor: 'Доступ на', rch1: '1 час', rch3: '3 часа', rch12: '12 часов', rch24: '1 сутки (24 часа)', rch72: '3 суток', rch168: '7 суток', rcAdm: 'С правами администратора', rcAdmI: 'Чтобы ставить и удалять программы без вашего участия. Windows один раз спросит у вас подтверждение: нажмите «Да». Помощник сам удалится, когда срок выйдет.', rcOpen: 'Открыть доступ', rcSys: 'Windows спрашивает подтверждение…', rcTill: 'В этот срок он сможет подключаться сам, даже после перезагрузки. Микрофон и камера при этом выключены, а на экране видно, кто управляет.',
    rcWait: 'ждём, пока введёт пароль', rcSend: '💬 Отправить пароль в чат', rcSent: '✅ Пароль отправлен в чат. У собеседника он введётся сам.', rcSay: 'Скажите пароль голосом или отправьте в чат этого разговора: там он введётся сам.', rcOld: 'Если у собеседника ничего не появилось, ему нужно обновить программу.', rcTries: 'Осталось попыток', 
    rcInT: 'Вам предлагают доступ к устройству', rcInQ: 'предлагает вам полный доступ к своему устройству. Введите пароль, который пришлёт хозяин устройства.', rcInA: 'Если он отправит пароль в чат, пароль введётся сам.', rcInP: 'Пароль от хозяина устройства', rcIn: 'Подключиться', rcNo: 'Отказаться', rcChk: 'Проверяем пароль…', rcE_bad: 'Неверный пароль.', rcE_off: 'Собеседник не отвечает. Попробуйте ещё раз.',
    rcEr_bad: 'Не получилось: собеседник должен быть у вас в контактах и на прямой связи.', rcEr_ses: 'Пока вашим компьютером управляют, новый доступ открыть нельзя.', rcEr_adm: 'Windows не дала права администратора: в её окне нажали «Нет» или оно закрылось. Снимите галочку или попробуйте ещё раз.', rcEr_off: 'Собеседник не в сети.',
    rcHas: 'У собеседника уже есть доступ до', rcOn: 'Включить управление', rcRev: 'Отозвать доступ', rcTo: 'до', rcA: 'администратор', rcCtlNow: 'управляет этим компьютером', rcOff: '⛔ Отключить', rcMic: 'Микрофон', rcEnd: 'Закончить', rcPan: 'Панель', rcMenu: 'Действия', rcMon: 'Монитор', rcUac: 'Без прав администратора: когда Windows спросит подтверждение, «Да» должен нажать хозяин.',
    a_apps: '🗑 Удалить программы', a_pick: '📦 Запустить установщик…', a_explorer: '📁 Проводник', a_settings: '⚙ Параметры Windows', a_taskmgr: '📊 Диспетчер задач', a_cmd: '⌨ Командная строка', a_devmgr: '🔌 Диспетчер устройств', a_win: '⊞ Пуск', a_tab: '🔀 Alt+Tab', a_paste: '📋 Вставить мой текст', a_reboot: '🔁 Перезагрузить', a_reset: '♻ Переустановить Windows…', a_back: '◀ Назад', a_home: '● Домой', a_recent: '▢ Недавние', a_shade: '▽ Шторка',
    rcRbQ: 'Перезагрузить компьютер собеседника? Несохранённое пропадёт. Когда он войдёт в Windows, программа запустится сама и управление вернётся.', rcRsQ: 'Откроется мастер Windows «Вернуть компьютер в исходное состояние». После переустановки Talk Wi-Fi на том компьютере не будет: первую настройку Windows и установку программы должен сделать человек рядом с ним. Открыть?', rcRb: 'Ждём, пока компьютер перезагрузится…',
    rcW_own: 'Хозяин отключил управление.', rcW_ctl: 'На устройстве собеседника не запустился помощник управления. Возможно, его заблокировал антивирус.', rcW_acc: 'На телефоне собеседника не включена служба управления.', rcEndd: 'Предложение доступа отменено.', rcNoo: 'Собеседник отказался от доступа.', rcFar: 'Управлять можно только при прямой связи.',
    rcList: 'Доступ к устройствам', rcMine: 'Моим компьютером могут управлять', rcNone: 'Никто. Открыть доступ можно только во время разговора кнопкой «Дать управление».', rcTheirs: 'Мне открыли доступ', rcForget: 'Убрать', duelPc: 'зовёт в игру AR Дуэль. Она работает только на телефонах.' },
  en: { rcGive: 'Give control', rcCtl: 'Control', rcT: 'Full access to this computer', rcQ: 'Do you really want to open full access to your device? Make up a password for the other person to enter, or press Cancel.', rcWho: 'Access goes to', rcWarn: '⚠ They will be able to do everything you can on this computer: open files, mail and banking, install and remove programs. Give access only to someone you know personally. Banks, police and "tech support" never ask for this.',
    rcPass: 'Make up a password (4+ characters)', rcRnd: '🎲 Random', rcFor: 'Access for', rch1: '1 hour', rch3: '3 hours', rch12: '12 hours', rch24: '1 day (24 hours)', rch72: '3 days', rch168: '7 days', rcAdm: 'With administrator rights', rcAdmI: 'To install and remove programs without you. Windows will ask you once: press Yes. The helper removes itself when the time is over.', rcOpen: 'Open access', rcSys: 'Windows is asking for confirmation…', rcTill: 'During this time they can connect on their own, even after a restart. The microphone and camera stay off, and the screen shows who is in control.',
    rcWait: 'waiting for the password', rcSend: '💬 Send password to chat', rcSent: '✅ Password sent to chat. It will be entered automatically.', rcSay: 'Say the password or send it to the chat of this call: there it is entered automatically.', rcOld: 'If nothing appeared on the other side, their app needs an update.', rcTries: 'Attempts left',
    rcInT: 'You are offered access to a device', rcInQ: 'offers you full access to their device. Enter the password the owner sends you.', rcInA: 'If they send it to the chat, it is entered automatically.', rcInP: 'Password from the owner', rcIn: 'Connect', rcNo: 'Decline', rcChk: 'Checking the password…', rcE_bad: 'Wrong password.', rcE_off: 'The other person is not answering. Try again.',
    rcEr_bad: 'Did not work: the other person must be in your contacts and directly connected.', rcEr_ses: 'You cannot open new access while your computer is being controlled.', rcEr_adm: 'Windows did not grant administrator rights: No was pressed or the window closed. Untick the box or try again.', rcEr_off: 'The other person is offline.',
    rcHas: 'They already have access until', rcOn: 'Start control', rcRev: 'Revoke access', rcTo: 'until', rcA: 'administrator', rcCtlNow: 'is controlling this computer', rcOff: '⛔ Disconnect', rcMic: 'Microphone', rcEnd: 'Finish', rcPan: 'Panel', rcMenu: 'Actions', rcMon: 'Monitor', rcUac: 'No administrator rights: when Windows asks for confirmation, the owner must press Yes.',
    a_apps: '🗑 Uninstall programs', a_pick: '📦 Run an installer…', a_explorer: '📁 File Explorer', a_settings: '⚙ Windows Settings', a_taskmgr: '📊 Task Manager', a_cmd: '⌨ Command Prompt', a_devmgr: '🔌 Device Manager', a_win: '⊞ Start', a_tab: '🔀 Alt+Tab', a_paste: '📋 Paste my text', a_reboot: '🔁 Restart', a_reset: '♻ Reinstall Windows…', a_back: '◀ Back', a_home: '● Home', a_recent: '▢ Recents', a_shade: '▽ Shade',
    rcRbQ: 'Restart the other computer? Unsaved work will be lost. When they sign in to Windows, the app starts by itself and control returns.', rcRsQ: 'The Windows "Reset this PC" wizard will open. After reinstalling, Talk Wi-Fi will be gone from that computer: someone next to it must do the first Windows setup and install the app. Open it?', rcRb: 'Waiting for the computer to restart…',
    rcW_own: 'The owner turned control off.', rcW_ctl: 'The control helper did not start on the other device. An antivirus may have blocked it.', rcW_acc: 'The control service is not turned on on the other phone.', rcEndd: 'The access offer was cancelled.', rcNoo: 'The other person declined access.', rcFar: 'Control needs a direct connection.',
    rcList: 'Device access', rcMine: 'Who can control my computer', rcNone: 'Nobody. Access can only be opened during a call with the Give control button.', rcTheirs: 'Devices opened to me', rcForget: 'Remove', duelPc: 'invites you to AR Duel. It works only on phones.' },
};
const RC = () => (S && S.rc) || { grants: [], access: {} };
const rcTime = (ms) => new Date(ms).toLocaleString(S.lang === 'ru' ? 'ru-RU' : 'en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
const rcGrant = (a) => RC().grants.find((g) => g.addr === a), rcAccess = (a) => { const x = RC().access[a]; return x && x.till > Date.now() ? x : null; };
/** Мы сейчас управляем устройством собеседника: мышь и клавиатура уходят ему. */
const rcOn = () => { const x = RC().ctl; if (!x || !call || call.gid || call.addr !== x.addr) return null; const p = call.peers.get(x.addr); return p && p.scr && p.vt ? x : null; };
const rcDirect = (a) => { const r = reachOf(a); return r === 0 || r === WAN; };

/* ---------- хозяин: показ экрана вместе с управлением ---------- */
let mini = null; const rcst = { q: [], t: 0, menu: false, bar: true, hud: false, wait: null, path: null };
const later = (ms) => new Promise((r) => setTimeout(r, ms));
/** Вызывается из main.js «от имени пользователя»: иначе Chromium не даст показать экран. */
window.rcSignal = async (m) => {
  if (m.rc === 'go') { await rcShare(m.addr); return; } const c = call;
  if (m.rc === 'mon' && c && c.rcOn && c.scr && !c.scrBusy) { const l = await cmd('screens') || []; if (l.length < 2 || call !== c) return; const i = l.findIndex((x) => x.id === c.scrId); await swapScreen(c, l[(i + 1) % l.length].id); return; }
  if (m.rc === 'off') { closeMini(); if (c && c.rcOn) { c.rcOn = false; stopScreen(); } cmd('rcWin', { on: false }); renderCall(); return; }
  if (m.rc === 'why' && T_RC.ru['rcW_' + m.e]) say(t('rcW_' + m.e)); else if (m.rc === 'end') say(t('rcEndd')); else if (m.rc === 'no') { ui.rc = null; say(t('rcNoo')); }
};
async function rcShare(addr) {
  const c = call; if (!c || c.gid || c.addr !== addr || c.rcBusy) return; c.rcBusy = true; ui.rc = null;
  try {
    for (let i = 0; i < 200 && call === c && !(canCam(c) && c.peers.get(addr) && c.peers.get(addr).ok); i++) await later(100); if (call !== c || !canCam(c)) return;
    if (!c.scr) { const l = await cmd('screens') || []; await shareScreen((l.find((x) => x.main) || l[0] || { id: '' }).id); } if (call !== c || !c.scr) return;
    c.rcOn = true; if (!await cmd('rcSession', { addr, on: true })) { c.rcOn = false; stopScreen(); say(t('rcW_ctl')); return; } openMini(c); cmd('rcWin', { on: true });
  } finally { c.rcBusy = false; if (call === c) renderCall(); }
}
async function swapScreen(c, id) {
  c.scrBusy = true; try { const how = await cmd('pickScreen', { id, mute: true }), s = await getScreen(id, how), tr = s.getVideoTracks()[0]; if (call !== c || !c.scr) { tr.stop(); return; } try { tr.contentHint = 'detail'; } catch (e) { /* не страшно */ }
    const was = c.scr; c.scr = tr; c.scrId = id; tr.onended = () => { if (c.scr === tr) stopScreen(); }; was.onended = null; was.stop(); await sendVid(c); await cmd('rcSession', { addr: c.addr, on: true }); cmd('rcWin', { on: true }); } catch (e) { /* остаёмся на прежнем */ } finally { c.scrBusy = false; }
}
/** Маленькое окно слева внизу поверх всего: кто управляет, его видео, микрофон и «Отключить». Закрыть его, не отключив управление, нельзя. */
function openMini(c) {
  if (mini && !mini.closed) return; mini = window.open('about:blank', 'twmini'); if (!mini) return; const d = mini.document; d.title = 'Talk Wi-Fi'; d.body.style.cssText = 'margin:0;overflow:hidden;background:#0b1b2b;color:#fff;font:600 13px "Segoe UI",sans-serif;user-select:none;border:3px solid #b3261e;box-sizing:border-box;height:100vh;display:flex;flex-direction:column;-webkit-app-region:drag';
  mini.addEventListener('beforeunload', () => { if (call === c && c.rcOn) cmd('rcStop'); }); miniDraw();
}
function closeMini() { const m = mini; mini = null; if (m && !m.closed) m.close(); }
function miniDraw() {
  const c = call; if (!mini || mini.closed) return; if (!c || !c.rcOn) { closeMini(); return; } const d = mini.document, p = c.peers.get(c.addr), on = p && p.vt && p.camOn, b = (x, bg, f) => h('button', { style: 'flex:1;border:0;border-radius:8px;padding:7px 4px;font:700 12px "Segoe UI",sans-serif;cursor:pointer;color:#fff;background:' + bg + ';-webkit-app-region:no-drag', onclick: f }, x);
  let v = d.getElementById('mv'); if (!v) { v = d.createElement('video'); v.id = 'mv'; v.autoplay = true; v.muted = true; v.style.cssText = 'flex:1;min-height:0;width:100%;object-fit:cover;background:#14304a'; d.body.replaceChildren(v); } if (on) { if (v.srcObject !== p.remote) { v.srcObject = p.remote; v.play().catch(() => {}); } } else v.srcObject = null; v.style.display = on ? '' : 'none';
  const row = h('div', { id: 'mr', style: 'padding:6px;display:flex;flex-direction:column;gap:6px;' + (on ? '' : 'flex:1;justify-content:center;text-align:center') }, on ? null : h('div', { style: 'font-size:34px' }, '🖱'), h('div', { style: 'overflow:hidden;text-overflow:ellipsis;' + (on ? 'white-space:nowrap' : '') }, '🔴 ' + c.name + ' ' + t('rcCtlNow')), h('div', { style: 'display:flex;gap:6px' }, b((c.muted ? '🔇 ' : '🎤 ') + t('rcMic'), c.muted ? '#5b6b7a' : '#0b8a1b', toggleMute), b(t('rcOff'), '#d0021b', () => cmd('rcStop'))));
  const old = d.getElementById('mr'); if (old) old.replaceWith(row); else d.body.append(row);
}

/* ---------- тот, кто управляет ---------- */
function rcSend(e, now) { rcst.q.push(e); if (now || rcst.q.length > 200) rcFlush(); else if (!rcst.t) rcst.t = setTimeout(rcFlush, 14); }
function rcFlush() { clearTimeout(rcst.t); rcst.t = 0; const q = rcst.q; rcst.q = []; if (q.length && rcOn()) cmd('rcInput', { e: q }); }
/** Точка на экране собеседника от 0 до 1; null — мимо картинки. */
function rcAt(e, any) {
  const x = rcOn(); if (!x) return null; const v = document.querySelector(`#callLayer .tile[data-a="${x.addr}"] video`); if (!v || !v.videoWidth || (!any && !(e.target.closest && e.target.closest('#callLayer .tile[data-a]')))) return null;
  const r = v.getBoundingClientRect(), k = Math.min(r.width / v.videoWidth, r.height / v.videoHeight), w = v.videoWidth * k, h2 = v.videoHeight * k, px = (e.clientX - r.left - (r.width - w) / 2) / w, py = (e.clientY - r.top - (r.height - h2) / 2) / h2;
  if (!any && (px < 0 || py < 0 || px > 1 || py > 1)) return null; return [Math.max(0, Math.min(1, px)), Math.max(0, Math.min(1, py))];
}
const rcHeld = new Set(), stopEv = (e) => { e.preventDefault(); e.stopImmediatePropagation(); };
window.addEventListener('pointerdown', (e) => { const x = rcOn(), a = x && rcAt(e); if (!a) return; stopEv(e); rcst.menu = false; if (document.activeElement) document.activeElement.blur(); try { e.target.setPointerCapture(e.pointerId); } catch (y) { /* не страшно */ } rcHeld.add(e.button); if (x.d === 'ph') { if (e.button === 2) rcSend(['a', 'back'], true); else rcst.path = [[...a, 0]], rcst.pt = Date.now(); } else { rcSend(['m', ...a]); rcSend(['d', e.button], true); } }, true);
window.addEventListener('pointermove', (e) => { const x = rcOn(); if (!x) return; const a = rcAt(e, rcHeld.size > 0); if (!a) return; e.stopImmediatePropagation(); if (x.d === 'ph') { if (rcst.path && rcst.path.length < 400) rcst.path.push([...a, Date.now() - rcst.pt]); return; } const q = rcst.q, l = q[q.length - 1]; if (l && l[0] === 'm') { l[1] = a[0]; l[2] = a[1]; } else rcSend(['m', ...a]); }, true);
['pointerup', 'pointercancel'].forEach((n) => window.addEventListener(n, (e) => { const x = rcOn(); if (!x) { rcHeld.clear(); return; } if (e.button >= 0 && !rcHeld.delete(e.button)) return; const a = rcAt(e, true); stopEv(e); if (x.d === 'ph') { if (rcst.path) { rcst.path.push([...(a || rcst.path[0]), Math.max(1, Date.now() - rcst.pt)]); rcSend(['p', rcst.path], true); rcst.path = null; } } else { if (a) rcSend(['m', ...a]); rcSend(['u', e.button], true); } }, true));
window.addEventListener('wheel', (e) => { const x = rcOn(), a = x && rcAt(e); if (!a) return; stopEv(e); rcSend(['w', Math.max(-600, Math.min(600, Math.round(-e.deltaY * (e.deltaMode ? 40 : 1.2)))), ...a]); }, { passive: false, capture: true });
window.addEventListener('dblclick', (e) => { if (rcOn() && rcAt(e)) stopEv(e); }, true); window.addEventListener('contextmenu', (e) => { if (rcOn()) e.preventDefault(); }, true);
const VK = { Backspace: 8, Tab: 9, Enter: 13, NumpadEnter: 13, ShiftLeft: 160, ShiftRight: 161, ControlLeft: 162, ControlRight: 163, AltLeft: 164, AltRight: 165, Pause: 19, CapsLock: 20, Escape: 27, Space: 32, PageUp: 33, PageDown: 34, End: 35, Home: 36, ArrowLeft: 37, ArrowUp: 38, ArrowRight: 39, ArrowDown: 40, PrintScreen: 44, Insert: 45, Delete: 46, MetaLeft: 91, MetaRight: 92, ContextMenu: 93, NumpadMultiply: 106, NumpadAdd: 107, NumpadSubtract: 109, NumpadDecimal: 110, NumpadDivide: 111, NumLock: 144, ScrollLock: 145, Semicolon: 186, Equal: 187, Comma: 188, Minus: 189, Period: 190, Slash: 191, Backquote: 192, BracketLeft: 219, Backslash: 220, BracketRight: 221, Quote: 222 };
const vkOf = (c) => VK[c] || (/^Key[A-Z]$/.test(c) ? c.charCodeAt(3) : /^Digit\d$/.test(c) ? c.charCodeAt(5) : /^Numpad\d$/.test(c) ? 96 + Number(c[6]) : /^F([1-9]|1\d|2[0-4])$/.test(c) ? 111 + Number(c.slice(1)) : 0);
const rcKeys = (e) => { const x = rcOn(); return x && !typing() && !ui.rcAsk && !document.querySelector('.overlay.over') ? x : null; };
/** Буквы уходят готовыми знаками — раскладка у собеседника не важна. Сочетания и служебные клавиши — кодами. */
window.addEventListener('keydown', (e) => {
  const x = rcKeys(e); if (!x) return; stopEv(e); const altGr = e.getModifierState && e.getModifierState('AltGraph'), chr = e.key.length === 1 && ((!e.ctrlKey && !e.altKey && !e.metaKey) || altGr);
  if (x.d === 'ph') { if (chr) rcSend(['t', e.key]); else if (e.code === 'Escape') rcSend(['a', 'back'], true); else if (e.code === 'Backspace') rcSend(['a', 'del'], true); else if (/Enter$/.test(e.code)) rcSend(['a', 'enter'], true); else if (e.ctrlKey && e.code === 'KeyV') rcPaste(); return; }
  if (chr && e.code !== 'Space') rcSend(['t', e.key]); else { const k = vkOf(e.code); if (k) { rcHeldK.add(k); rcSend(['k', k, 1], true); } }
}, true);
const rcHeldK = new Set();
window.addEventListener('keyup', (e) => { if (!rcKeys(e)) return; stopEv(e); const k = vkOf(e.code); if (k && rcHeldK.delete(k)) rcSend(['k', k, 0], true); }, true);
window.addEventListener('blur', () => { if (rcOn() && (rcHeldK.size || rcHeld.size)) rcSend(['f'], true); rcHeldK.clear(); rcHeld.clear(); rcst.path = null; });
async function rcPaste() { const x = await cmd('rcClip'); if (x) rcSend(['t', String(x).slice(0, 2000)], true); }
function rcAct(a) {
  rcst.menu = false; if (a === 'win') { rcSend(['k', 91, 1]); rcSend(['k', 91, 0], true); } else if (a === 'tab') { for (const y of [[164, 1], [9, 1], [9, 0], [164, 0]]) rcSend(['k', ...y]); rcFlush(); } else if (a === 'paste') rcPaste(); else if (a === 'reboot' || a === 'reset') { ui.rcAsk = a; render(); } else rcSend(['a', a], true); renderCall();
}
/** Меню управления перетаскивается мышью: rcst.pos — место левого верхнего угла; за край окна не уезжает. */
const rcPos = () => (rcst.pos ? `left:${rcst.pos[0]}px;top:${rcst.pos[1]}px;transform:none;border-radius:14px` : '');
let rcDrag = null;
function rcFit() { const el = document.getElementById('rcbar'); if (!el || !rcst.pos) return; const w = Math.max(0, innerWidth - el.offsetWidth), z = Math.max(0, innerHeight - el.offsetHeight); rcst.pos = [Math.max(0, Math.min(w, rcst.pos[0])), Math.max(0, Math.min(z, rcst.pos[1]))]; el.style.cssText = rcPos(); }
window.addEventListener('mousedown', (e) => { const el = e.target.closest && e.target.closest('#rcbar'); if (!el || e.button || e.target.closest('#rcmenu')) return; const r = el.getBoundingClientRect(); rcDrag = { x: e.clientX, y: e.clientY, l: r.left, t: r.top, on: false }; });
window.addEventListener('mousemove', (e) => { const d = rcDrag; if (!d) return; if (!(e.buttons & 1)) { rcDrag = null; return; } const x = e.clientX - d.x, y = e.clientY - d.y; if (!d.on && Math.hypot(x, y) < 6) return; d.on = true; rcst.pos = [d.l + x, d.t + y]; rcFit(); });
window.addEventListener('click', (e) => { const d = rcDrag; rcDrag = null; if (d && d.on) stopEv(e); }, true); window.addEventListener('resize', rcFit);
/** Полоска управления сверху посередине; ▲ сворачивает её, чтобы не закрывала экран. */
function rcBar() {
  const x = rcOn(); if (!x) { rcst.hud = false; return null; } if (rcst.pos) requestAnimationFrame(rcFit); if (!rcst.bar) return h('div', { class: 'rcbar mini', id: 'rcbar', style: rcPos() }, btn('🖱 ▼', 'light', () => { rcst.bar = true; renderCall(); }, { cls: 'small' }));
  const l = x.d === 'ph' ? ['back', 'home', 'recent', 'shade', 'paste'] : ['apps', 'pick', 'explorer', 'settings', 'taskmgr', 'cmd', 'devmgr', 'win', 'tab', 'paste', 'reboot', ...(x.adm ? ['reset'] : [])];
  return h('div', { class: 'rcbar', id: 'rcbar', style: rcPos() }, h('b', null, '✥ ' + call.name + ' · ' + t('rcTo') + ' ' + rcTime(x.till) + (x.adm ? ' · ' + t('rcA') : '')), x.d === 'ph' ? l.slice(0, 3).map((a) => btn(t('a_' + a), 'light', () => rcAct(a), { cls: 'small' })) : null,
    h('div', { style: 'position:relative' }, btn('⚙ ' + t('rcMenu') + ' ▾', 'light', () => { rcst.menu = !rcst.menu; renderCall(); }, { cls: 'small' }), rcst.menu ? h('div', { class: 'menu', id: 'rcmenu', style: rcst.pos ? (rcst.pos[1] > innerHeight / 2 ? 'top:auto;bottom:100%;' : '') + (rcst.pos[0] > innerWidth / 2 ? 'left:auto;right:0;' : '') : '' }, l.map((a) => btn(t('a_' + a), 'light', () => rcAct(a))), x.d === 'pc' && !x.adm ? h('p', { class: 'note' }, t('rcUac')) : null) : null),
    x.n > 1 ? btn('🖥 ' + t('rcMon'), 'light', () => cmd('rcMon'), { cls: 'small' }) : null, btn('☰ ' + t('rcPan'), rcst.hud ? 'orange' : 'light', () => { rcst.hud = !rcst.hud; hud.on = rcst.hud; renderCall(); }, { cls: 'small' }), btn(t('rcEnd'), 'red', () => cmd('rcLeave'), { cls: 'small' }), btn('▲', 'light', () => { rcst.bar = false; rcst.menu = false; renderCall(); }, { cls: 'small' }));
}
/** Подключиться к устройству, доступ к которому нам открыли: в разговоре — сразу, иначе через звонок, который там примется сам. */
function rcStart(a, name) { if (!rcDirect(a)) { say(t('rcFar')); return; } if (call) { if (!call.gid && call.addr === a) cmd('rcGo', { addr: a }); return; } const l = linkTo(a); if (l) ring(a, l.id, name, 'v', true); }
function rcTools(c, tool) {
  if (c.gid || c.state !== 'talk' || !contact(c.addr)) return []; const x = RC(), r = [];
  if (rcAccess(c.addr) && !x.ctl && !c.scr) r.push(tool('🖱', t('rcCtl'), 'green', () => rcStart(c.addr, c.name), 'bRcGo'));
  if (x.can && canCam(c) && !x.ses && !x.ctl) r.push(tool('🖱', t('rcGive'), x.out ? 'orange' : 'light', () => { ui.rc = { addr: c.addr, name: c.name, pass: '', hours: 24, adm: false }; render(); }, 'bRc')); return r;
}

/* ---------- окна ---------- */
function rcDialogs(out) {
  const x = RC(), shut = () => { ui.rc = null; render(); };
  if (x.in) {
    const go = () => { if ((ui.rcPw || '').trim()) { cmd('rcEnter', { pass: ui.rcPw }); ui.rcPw = ''; } };
    out.push(dialog('🖱 ' + t('rcInT'), h('div', { id: 'rcIn' }, h('p', null, h('b', null, x.in.name), ' ', t('rcInQ')), h('p', { class: 'note' }, t('rcFor') + ' ' + t('rch' + x.in.h) + '. ' + t('rcInA')), h('input', { type: 'text', id: 'rcPw', maxlength: 64, autocomplete: 'off', style: 'width:100%', placeholder: t('rcInP'), value: ui.rcPw || '', disabled: x.in.wait, oninput: (e) => { ui.rcPw = e.target.value; }, onkeydown: (e) => { if (e.key === 'Enter') go(); } }),
      x.in.wait ? h('p', null, '⏳ ' + t('rcChk')) : x.in.err ? h('p', { style: 'color:var(--bad)' }, t('rcE_' + x.in.err) + (x.in.err === 'bad' ? ' ' + t('rcTries') + ': ' + x.in.left : '')) : null), [btn(t('rcNo'), 'light', () => { ui.rcPw = ''; cmd('rcDecline'); }), btn(t('rcIn'), 'green', go, { disabled: x.in.wait })]));
  }
  if (x.out) out.push(dialog('🖱 ' + x.out.name + ': ' + t('rcWait'), h('div', { id: 'rcOut' }, h('p', null, t(x.out.sent ? 'rcSent' : 'rcSay')), x.out.left < 5 ? h('p', { style: 'color:var(--bad)' }, t('rcTries') + ': ' + x.out.left) : null, h('p', { class: 'note' }, t('rcOld'))), [btn(t('cancel'), 'light', () => cmd('rcCancel')), x.out.sent ? null : btn(t('rcSend'), 'green', () => cmd('rcSendPass'))]));
  else if (ui.rc) {
    const r = ui.rc, g = rcGrant(r.addr);
    if (g && !r.fresh) out.push(dialog('🖱 ' + r.name, h('p', null, t('rcHas') + ' ' + rcTime(g.till) + (g.adm ? ' · ' + t('rcA') : '')), [btn(t('cancel'), 'light', shut), btn(t('rcRev'), 'red', () => { cmd('rcRevoke', { addr: r.addr }); shut(); }), btn(t('rcOn'), 'green', () => { ui.rc = null; render(); cmd('rcShare', { addr: r.addr }); })]));
    else {
      const go = async () => { if (r.busy) return; r.err = ''; r.busy = true; render(); const y = await cmd('rcOffer', { addr: r.addr, pass: r.pass, hours: r.hours, adm: r.adm }); r.busy = false; if (y && y.ok) ui.rc = null; else r.err = (y && y.err) || 'bad'; render(); };
      out.push(dialog('🖱 ' + t('rcT'), h('div', { id: 'rcDlg' }, h('p', null, h('b', null, t('rcQ'))), h('p', null, t('rcWho') + ': ', h('b', null, r.name)), h('p', { class: 'rcwarn' }, t('rcWarn')),
        h('div', { class: 'row' }, h('input', { type: 'text', id: 'rcPass', class: 'grow', maxlength: 64, autocomplete: 'off', placeholder: t('rcPass'), value: r.pass, oninput: (e) => { const was = r.pass.trim().length > 3; r.pass = e.target.value; if (was !== r.pass.trim().length > 3) render(); } }), btn(t('rcRnd'), 'light', () => { r.pass = String(100000 + crypto.getRandomValues(new Uint32Array(1))[0] % 900000); render(); }, { cls: 'small' })),
        h('label', { class: 'row', style: 'margin-top:8px' }, t('rcFor'), h('select', { id: 'rcHours', class: 'grow', onchange: (e) => { r.hours = Number(e.target.value); } }, [1, 3, 12, 24, 72, 168].map((n) => h('option', { value: n, selected: n === r.hours }, t('rch' + n))))), h('p', { class: 'note' }, t('rcTill')),
        h('div', { style: 'margin-top:8px' }, check(t('rcAdm'), r.adm, (on) => { r.adm = on; render(); })), h('p', { class: 'note' }, t('rcAdmI')), r.busy && r.adm ? h('p', null, '🛡 ' + t('rcSys')) : r.err ? h('p', { style: 'color:var(--bad)' }, t('rcEr_' + r.err)) : null),
      [btn(t('cancel'), 'light', shut), btn(t('rcOpen'), 'green', go, { disabled: r.busy || r.pass.trim().length < 4 })]));
    }
  }
  if (ui.rcAsk) { const a = ui.rcAsk, x2 = rcOn(); if (!x2) ui.rcAsk = null; else out.push(dialog(t('a_' + a), h('p', null, t(a === 'reboot' ? 'rcRbQ' : 'rcRsQ')), [btn(t('cancel'), 'light', () => { ui.rcAsk = null; render(); }), btn(t('yes'), 'red', () => { ui.rcAsk = null; if (a === 'reboot') rcst.wait = { addr: x2.addr, name: call.name, from: Date.now() + 20000, till: Date.now() + 1200000 }; rcSend(['a', a], true); if (a === 'reboot') say(t('rcRb')); render(); })])); }
}
/** «Ещё»: кому открыт доступ и кто открыл нам. */
function rcSettings() {
  const x = RC(), l = Object.entries(x.access); return [h('hr'), h('h3', null, '🖱 ' + t('rcList')), h('b', null, t('rcMine')), x.grants.length ? x.grants.map((g) => h('div', { class: 'row' }, h('span', { class: 'grow' }, g.name + ' · ' + t('rcTo') + ' ' + rcTime(g.till) + (g.adm ? ' · ' + t('rcA') : '')), btn(t('rcRev'), 'red', () => cmd('rcRevoke', { addr: g.addr }), { cls: 'small', disabled: false }))) : h('p', { class: 'note' }, t('rcNone')),
    l.length ? h('b', null, t('rcTheirs')) : null, l.map(([a, y]) => h('div', { class: 'row' }, h('span', { class: 'grow' }, nameOf(a) + ' · ' + t('rcTo') + ' ' + rcTime(y.till)), btn('🖱 ' + t('rcCtl'), 'green', () => rcStart(a, nameOf(a)), { cls: 'small', disabled: !linkTo(a) || !!call }), btn(t('rcForget'), 'light', () => cmd('rcForget', { addr: a }), { cls: 'small' })))];
}
/** Состояние изменилось: перерисовать разговор; компьютер вернулся после перезагрузки — подключиться снова. */
let rcKey = '';
function rcState() {
  const x = RC(), k = JSON.stringify([x.ctl, x.ses, x.out, Object.keys(x.access), x.grants]); if (k !== rcKey) { rcKey = k; if (call) { if (x.ctl && call.zoom) call.zoom.clear(); if (x.ctl && !hud.full) setFull(true); if (x.ctl) { hud.on = false; rcst.hud = false; } renderCall(); } }
  const w = rcst.wait; if (w && Date.now() > w.till) rcst.wait = null; else if (w && Date.now() > w.from && !call && !incoming && linkTo(w.addr) && rcAccess(w.addr)) { rcst.wait = null; rcStart(w.addr, w.name); }
}
setInterval(() => { if (rcst.wait && S) rcState(); }, 3000);
