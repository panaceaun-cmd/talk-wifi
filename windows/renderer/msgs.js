'use strict';
/* Сообщения: ответ, пересылка, поиск, голосовые, перевод, «печатает…», темы и PIN. Всё чужое выводится как текст. */
const T_MSG = {
  ru: { reply: 'Ответить', fwd: 'Переслать', fwdd: 'Переслано', trn: 'Перевести', cpy: 'Копировать', fwdTo: 'Кому переслать', fwdNo: 'Некому: сначала добавьте контакт.',
    findAll: 'Номер, имя или сообщение', findIn: 'Искать в этой переписке', fNone: 'Ничего не найдено', fHits: 'Сообщения',
    recTip: 'Нажмите и держите, пока говорите. Отпустите — уйдёт.', recNow: 'Говорите… Отпустите — отправится', recNo: 'Уведите влево или нажмите Esc — отмена', recOff: 'Отпустите, чтобы отменить', recMic: 'Микрофон недоступен. Проверьте, что он подключён и разрешён.', recCall: 'Во время разговора голосовое не записать.', vlost: 'Файл записи удалён с этого компьютера.',
    ty: 'печатает…', tyv: 'записывает голосовое…', tyn: 'печатают…',
    trT: 'Перевод', trTo: 'Перевести на', trFrom: 'Говорят на', myl: 'В голосовых я говорю на', trGo: 'Перевести', trWait: 'Переводит телефон собеседника через Google…', trInfo: 'Распознаёт речь и переводит Google на телефоне собеседника: он должен быть на связи и разрешить это у себя. Без интернета не работает.', trWeb: '🌐 Открыть в Google Переводчике', trSend: 'Отправить перевод', trVoice: 'Озвучить', trBy: 'Перевод Google',
    e_pc: 'У собеседника компьютер, а перевод делает телефон. Текст можно открыть в Google Переводчике.', e_off: 'Собеседник не в сети. Перевод делает его телефон, поэтому он нужен на связи.', e_time: 'Телефон собеседника не ответил. Возможно, там старая версия программы.', e_ask: 'На телефоне собеседника появился вопрос про перевод через Google. Когда он нажмёт «Разрешить», повторите.', e_old: 'Телефон собеседника не умеет распознавать записи: для этого нужен Android 13 или новее.', e_net: 'Нет интернета или Google не ответил. Попробуйте позже.', e_hear: 'Google не разобрал речь в этой записи.', e_busy: 'Телефон собеседника уже переводит. Подождите немного.', e_no: 'Перевести не получилось. Попробуйте ещё раз.', e_lang: 'Этот язык Google на телефоне не поддерживает.',
    noVoice: 'В Windows нет голоса для этого языка. Добавить: Параметры → Время и язык → Речь → Добавить голоса. Или откройте Google Переводчик.',
    look: 'Оформление', th_sky: 'Небо', th_dark: 'Тёмная', th_night: 'Ночь', th_warm: 'Закат', th_green: 'Лес', th_pink: 'Роза', th_auto: 'Вечером тёмная', thInfo: '«Вечером тёмная»: с 20:00 до 7:00 тёмная, днём «Небо».',
    rcp: 'Показывать «прочитано» и «печатает…»', rcpInfo: 'Если выключить, собеседники не узнают, что вы прочитали сообщение или печатаете.',
    pinT: 'Блокировка PIN-кодом', pinSet: 'Включить PIN-код', pinCh: 'Сменить PIN-код', pinRm: 'Выключить', pinNew: 'Новый PIN: 4–8 цифр', pinRep: 'Повторите PIN', pinOld: 'Нынешний PIN', pinBad: 'Неверный PIN', pinDiff: 'PIN-коды не совпадают', pinFmt: 'Нужно от 4 до 8 цифр', pinWait: 'Слишком много попыток. Подождите, секунд:', pinIn: 'Введите PIN-код', pinGo: 'Открыть', lockNow: '🔒 Заблокировать сейчас', lockAfter: 'Блокировать, когда окно не используется', lm0: 'сразу', lm1: '1 минуту', lm5: '5 минут', lm15: '15 минут', lm60: 'час',
    pinInfo: 'PIN закрывает переписку, контакты и настройки от тех, кто сел за ваш компьютер. Звонки проходят без PIN. Отпечаток пальца есть в версии для телефона.', forgot: 'Забыли PIN?', forgotQ: 'Восстановить PIN нельзя. Можно только стереть с этого компьютера переписку, контакты и группы и начать заново. Стереть?', forgotY: 'Стереть всё',
    pip: 'Поверх окон', pipOff: 'Убрать окошко', pipBad: 'Не удалось открыть маленькое окно.', scrSnd: 'Звук экрана', scrSndNo: 'Экран виден, но его звук передать не удалось.', scrSndTip: 'Собеседник слышит звук компьютера. Вам лучше быть в наушниках: иначе микрофон услышит его второй раз.' },
  en: { reply: 'Reply', fwd: 'Forward', fwdd: 'Forwarded', trn: 'Translate', cpy: 'Copy', fwdTo: 'Forward to', fwdNo: 'Nobody yet: add a contact first.',
    findAll: 'Number, name or message', findIn: 'Search this chat', fNone: 'Nothing found', fHits: 'Messages',
    recTip: 'Press and hold while you talk. Release to send.', recNow: 'Talk… Release to send', recNo: 'Move left or press Esc to cancel', recOff: 'Release to cancel', recMic: 'Microphone unavailable. Check that it is connected and allowed.', recCall: 'You cannot record a voice message during a call.', vlost: 'The recording was removed from this computer.',
    ty: 'typing…', tyv: 'recording a voice message…', tyn: 'are typing…',
    trT: 'Translation', trTo: 'Translate to', trFrom: 'Spoken language', myl: 'In voice messages I speak', trGo: 'Translate', trWait: "The other person's phone is translating with Google…", trInfo: "Google recognizes speech and translates on the other person's phone: it must be online and they must allow it. Needs the internet.", trWeb: '🌐 Open in Google Translate', trSend: 'Send translation', trVoice: 'Read aloud', trBy: 'Translated by Google',
    e_pc: 'The other person uses a computer, but translation runs on a phone. You can open text in Google Translate.', e_off: 'The other person is offline. Their phone does the translation, so it must be online.', e_time: "The other person's phone did not answer. It may have an old app version.", e_ask: "The other person's phone is asking about Google translation. Try again after they tap Allow.", e_old: "The other person's phone cannot recognize recordings: Android 13 or newer is needed.", e_net: 'No internet, or Google did not answer. Try later.', e_hear: 'Google could not make out the speech in this recording.', e_busy: "The other person's phone is already translating. Wait a moment.", e_no: 'Could not translate. Please try again.', e_lang: 'Google on the phone does not support this language.',
    noVoice: 'Windows has no voice for this language. Add one: Settings → Time & language → Speech → Add voices. Or open Google Translate.',
    look: 'Appearance', th_sky: 'Sky', th_dark: 'Dark', th_night: 'Night', th_warm: 'Sunset', th_green: 'Forest', th_pink: 'Rose', th_auto: 'Dark in the evening', thInfo: '"Dark in the evening": dark from 20:00 to 7:00, Sky by day.',
    rcp: 'Show "read" and "typing…"', rcpInfo: 'If off, others will not know that you read a message or are typing.',
    pinT: 'PIN lock', pinSet: 'Turn on PIN', pinCh: 'Change PIN', pinRm: 'Turn off', pinNew: 'New PIN: 4–8 digits', pinRep: 'Repeat the PIN', pinOld: 'Current PIN', pinBad: 'Wrong PIN', pinDiff: 'The PINs do not match', pinFmt: '4 to 8 digits needed', pinWait: 'Too many attempts. Wait, seconds:', pinIn: 'Enter PIN', pinGo: 'Open', lockNow: '🔒 Lock now', lockAfter: 'Lock when the window is not in use', lm0: 'at once', lm1: '1 minute', lm5: '5 minutes', lm15: '15 minutes', lm60: '1 hour',
    pinInfo: 'The PIN hides chats, contacts and settings from anyone at your computer. Calls come through without it. Fingerprint unlock is in the phone version.', forgot: 'Forgot PIN?', forgotQ: 'The PIN cannot be recovered. You can only erase chats, contacts and groups from this computer and start over. Erase?', forgotY: 'Erase all',
    pip: 'On top', pipOff: 'Close mini window', pipBad: 'Could not open the mini window.', scrSnd: 'Screen sound', scrSndNo: 'The screen is visible, but its sound could not be sent.', scrSndTip: 'The other person hears your computer. Use headphones, or the microphone will pick the sound up again.' },
};
/** Языки, которые знает переводчик Google на телефоне (ML Kit). */
const TR_LANGS = 'af sq ar be bn bg ca zh hr cs da nl en eo et fi fr gl ka de el gu ht he hi hu is id ga it ja kn ko lt lv mk ms mt mr no fa pl pt ro ru sk sl es sw sv ta te th tl tr uk ur vi cy'.split(' ');
const langName = (l) => { try { return new Intl.DisplayNames([S.lang], { type: 'language' }).of(l); } catch (e) { return l; } };
/** Язык моей речи: в настройках, иначе по языку программы. */
const myLang = () => S.myLang || (S.lang === 'ru' ? 'ru' : (navigator.language || 'en').split('-')[0]);
const langList = (id, now, f, off) => h('select', { id, class: 'grow', disabled: off, onchange: (e) => f(e.target.value) }, TR_LANGS.map((l) => [l, langName(l)]).sort((a, b) => a[1].localeCompare(b[1])).map(([l, n]) => h('option', { value: l, selected: l === now }, n)));
const say = (x) => { ui.toast = x; clearTimeout(ui.toastT); ui.toastT = setTimeout(() => { ui.toast = ''; render(); }, 5000); render(); };

/* ---------- голосовые: удерживаем кнопку, говорим, отпускаем ---------- */
let rec = null;
const mmss = (s) => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
async function recStart(key, e) {
  if (rec) return; if (call) { say(t('recCall')); return; } const r = rec = { key, t: Date.now(), x: e ? e.clientX : 0, off: false, re: ui.re, chunks: [] }; render();
  try {
    r.stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } }); if (rec !== r) { r.stream.getTracks().forEach((x) => x.stop()); return; }
    r.mr = new MediaRecorder(r.stream, { mimeType: 'audio/webm;codecs=opus', audioBitsPerSecond: 32000 }); r.mr.ondataavailable = (x) => { if (x.data.size) r.chunks.push(x.data); }; r.mr.start(500); r.t = Date.now();
  } catch (x) { if (rec === r) { rec = null; say(t('recMic')); } return; }
  r.timer = setInterval(() => { const n = document.getElementById('recT'); if (n) n.textContent = mmss((Date.now() - r.t) / 1000); if (Date.now() - r.t > 1000) cmd('typing', { key, v: true }); if (Date.now() - r.t > 599000) recStop(true); }, 250);
}
function recStop(send) {
  const r = rec; if (!r) return; rec = null; clearInterval(r.timer); const d = (Date.now() - r.t) / 1000, end = () => { if (r.stream) r.stream.getTracks().forEach((x) => x.stop()); };
  if (!r.mr) { end(); if (send) say(t('recTip')); render(); return; }
  r.mr.onstop = async () => { end(); if (!send || r.off) return; if (d < 0.7) { say(t('recTip')); return; } const b = new Uint8Array(await new Blob(r.chunks).arrayBuffer()); if (await cmd('sendVoice', { key: r.key, data: b, d, l: myLang(), ext: 'webm', ...(r.re ? { re: r.re.t } : {}) })) { if (ui.re === r.re) ui.re = null; render(); } };
  try { r.mr.stop(); } catch (e) { end(); } render();
}
window.addEventListener('pointerup', () => { if (rec) recStop(!rec.off); });
window.addEventListener('pointercancel', () => recStop(false));
window.addEventListener('blur', () => recStop(false));
window.addEventListener('pointermove', (e) => { if (!rec) return; const off = rec.x - e.clientX > 90; if (off !== rec.off) { rec.off = off; render(); } });
window.addEventListener('keydown', (e) => { if (e.code === 'Escape' && rec) recStop(false); });

/* ---------- прослушивание ---------- */
const player = { a: null, id: '', rate: 1 };
function play(key, m) {
  const id = key + m.t; if (!player.a) { player.a = new Audio(); player.a.onended = () => { player.id = ''; render(); }; player.a.onerror = () => { if (player.id) { player.id = ''; say(t('vlost')); } }; setInterval(playTick, 200); }
  const a = player.a; if (player.id === id) { if (a.paused) a.play().catch(() => {}); else a.pause(); render(); return; }
  player.id = id; player.d = m.vm.d; a.src = m.u || ''; a.playbackRate = player.rate; a.play().catch(() => {}); render();
}
function playTick() { const b = player.id && document.querySelector('.voice.on'); if (!b) return; const p = Math.min(1, player.a.currentTime / player.d); b.querySelector('i').style.width = p * 100 + '%'; b.querySelector('.vt').textContent = mmss(player.a.currentTime) + ' / ' + mmss(player.d); }
function voiceView(key, m) {
  const on = player.id === key + m.t, go = on && !player.a.paused, p = on ? Math.min(1, player.a.currentTime / m.vm.d) : 0;
  return h('div', { class: 'voice' + (on ? ' on' : '') }, h('button', { class: 'vplay', title: go ? '⏸' : '▶', onclick: (e) => { e.stopPropagation(); play(key, m); } }, go ? '⏸' : '▶'),
    h('div', { class: 'vbar', onclick: (e) => { e.stopPropagation(); if (player.id !== key + m.t) play(key, m); const r = e.currentTarget.getBoundingClientRect(); player.a.currentTime = m.vm.d * (e.clientX - r.left) / r.width; } }, h('i', { style: 'width:' + p * 100 + '%' })),
    h('span', { class: 'vt' }, (on ? mmss(player.a.currentTime) + ' / ' : '') + mmss(m.vm.d)), on ? h('button', { class: 'vrate', onclick: (e) => { e.stopPropagation(); player.rate = player.rate === 1 ? 1.5 : player.rate === 1.5 ? 2 : 1; player.a.playbackRate = player.rate; render(); } }, '×' + player.rate) : null);
}
/** Прочитать вслух голосом, который есть в Windows. */
function speak(x, l) {
  const v = speechSynthesis.getVoices().filter((y) => y.lang.toLowerCase().split(/[-_]/)[0] === l.split('-')[0]); if (!v.length) { say(t('noVoice')); return; }
  speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(x); u.voice = v.find((y) => /natural|online/i.test(y.name)) || v[0]; u.lang = u.voice.lang; speechSynthesis.speak(u);
}

/* ---------- одно сообщение ---------- */
const bare = (m, key) => { const x = plain(m); return isG(key) && !m.m && m.by ? x.replace(/^[^:]{1,30}: /, '') : x; };
async function jumpTo(key, a) { const r = await cmd('goto', { key, ...a }); if (!r) return; ui.jump = r; render(); }
function msgView(key, m) {
  const open = ui.mm === m.t, grpName = isG(key) && !m.m && m.vm ? m.x.split(': ')[0] : '', tap = m.f && !m.vm ? () => cmd('openMsg', { key, t: m.t }) : null;
  return h('div', { class: 'mw' + (m.m ? ' me' : ''), 'data-t': m.t },
    h('div', { class: 'm' + (m.m ? ' me' : '') + (tap ? ' click' : '') + (ui.hit === m.t ? ' hit' : ''), onclick: tap, oncontextmenu: (e) => { e.preventDefault(); ui.mm = open ? 0 : m.t; render(); } },
      m.fw ? h('div', { class: 'fwd' }, '↪ ' + t('fwdd')) : null,
      m.re ? h('div', { class: 'quote', onclick: (e) => { e.stopPropagation(); if (m.re.i) jumpTo(key, { i: m.re.i }); } }, h('b', null, m.re.n), h('span', null, m.re.x)) : null,
      m.u && !m.vm ? h('img', { class: 'pic', src: m.u, alt: '', onerror: (e) => e.target.remove() }) : null,
      m.vm ? [grpName ? h('b', { class: 'who1' }, grpName) : null, voiceView(key, m)] : plain(m), m.g ? placeCard(m.g) : null, !m.vm && stormLink(m.x) ? btn(t('stormJoin'), 'green', (e) => { e.stopPropagation(); const l = stormLink(m.x); cmd('arena', { link: { ...l, a: m.m || isG(key) ? l.h : key } }); }, { cls: 'small' }) : null,
      m.tx ? h('div', { class: 'tx' }, '📝 ' + m.tx) : null,
      m.tr ? h('div', { class: 'tr' }, h('div', null, '🌐 ' + m.tr.x), h('div', { class: 'row' }, h('span', { class: 'by' }, t('trBy') + ' · ' + langName(m.tr.l)), btn('🔊', 'light', (e) => { e.stopPropagation(); speak(m.tr.x, m.tr.l); }, { cls: 'small', title: t('trVoice') }), btn('➤ ' + t('trSend'), 'light', (e) => { e.stopPropagation(); cmd('chat', { addr: key, text: m.tr.x, re: m.t }); }, { cls: 'small' }))) : null,
      h('small', null, fmtTime(m.t), m.s ? h('span', { class: 'st ' + m.s }, MARK[m.s]) : null)),
    h('button', { class: 'more', title: '⋯', onclick: () => { ui.mm = open ? 0 : m.t; render(); } }, '⋯'),
    open ? h('div', { class: 'acts' }, btn('↩ ' + t('reply'), 'light', () => { ui.re = m; ui.mm = 0; render(); const d = document.getElementById('draft'); if (d) d.focus(); }, { cls: 'small' }),
      btn('↪ ' + t('fwd'), 'light', () => { ui.fw = { key, m, to: new Set() }; ui.mm = 0; render(); }, { cls: 'small' }),
      !m.f || m.vm ? btn('🌐 ' + t('trn'), 'light', () => { ui.tr = { key, t: m.t, to: S.trTo || S.lang, from: m.vm ? (m.vm.l || myLang()).split('-')[0] : '', st: '' }; ui.mm = 0; render(); }, { cls: 'small' }) : null,
      !m.vm ? btn('📋 ' + t('cpy'), 'light', () => { cmd('copyText', { text: bare(m, key) }); ui.mm = 0; render(); }, { cls: 'small' }) : null) : null);
}
const typingText = (key) => { const l = (S.typing || {})[key]; return !l || !l.length ? '' : (isG(key) ? l.map((x) => x.n).join(', ') + ' ' : '') + t(l[0].v ? 'tyv' : l.length > 1 ? 'tyn' : 'ty'); };

/* ---------- поиск ---------- */
let sTimer = null;
function findMsgs(q, key) { clearTimeout(sTimer); sTimer = setTimeout(async () => { const r = q.trim().length > 1 ? await cmd('search', { q, key }) : []; if (key) { ui.shits = r || []; ui.si = 0; if (ui.shits.length) stepHit(0); else { ui.hit = 0; render(); } } else { ui.mhits = r || []; render(); } }, 200); }
function stepHit(d) { const n = ui.shits.length; if (!n) return; ui.si = (ui.si + d + n) % n; ui.hit = ui.shits[ui.si].t; jumpTo(ui.chat, { t: ui.hit }); }
function chatSearch(key) {
  return h('div', { class: 'row', id: 'csearch' }, h('input', { type: 'text', id: 'sq', class: 'grow', maxlength: 80, placeholder: '🔍 ' + t('findIn'), value: ui.sq, oninput: (e) => { ui.sq = e.target.value; findMsgs(ui.sq, key); }, onkeydown: (e) => { if (e.key === 'Enter') stepHit(e.shiftKey ? -1 : 1); if (e.key === 'Escape') { ui.sOn = false; ui.hit = 0; render(); } } }),
    h('span', { class: 'note' }, ui.sq.trim().length > 1 ? (ui.shits.length ? ui.si + 1 + ' / ' + ui.shits.length : t('fNone')) : ''), btn('▲', 'light', () => stepHit(1), { cls: 'small' }), btn('▼', 'light', () => stepHit(-1), { cls: 'small' }), btn('✖', 'light', () => { ui.sOn = false; ui.hit = 0; render(); }, { cls: 'small' }));
}

/* ---------- окна ---------- */
function msgDialogs(out) {
  const shut = (k) => () => { ui[k] = null; render(); };
  if (ui.fw) {
    const l = S.contacts.slice().sort(byOnline).map((c) => [c.addr, c.name]).concat(S.groups.filter((g) => !g.tmp).map((g) => ['g:' + g.id, '👥 ' + g.name]));
    out.push(dialog('↪ ' + t('fwdTo'), h('div', { id: 'fwList' }, h('p', { class: 'note' }, bare(ui.fw.m, ui.fw.key).slice(0, 120)), l.length ? l.map(([k, n]) => h('label', { class: 'row' }, h('input', { type: 'checkbox', checked: ui.fw.to.has(k), onchange: (e) => { if (e.target.checked) ui.fw.to.add(k); else ui.fw.to.delete(k); } }), n)) : h('p', null, t('fwdNo'))),
      [btn(t('cancel'), 'light', shut('fw')), btn(t('send'), 'green', async () => { const f = ui.fw; if (!f.to.size) return; ui.fw = null; render(); if (await cmd('forward', { key: f.key, t: f.m.t, to: [...f.to] }) && f.to.size === 1) openChat([...f.to][0]); })]));
  }
  if (ui.tr) {
    const x = ui.tr, m = (S.chats[x.key] || []).find((y) => y.t === x.t), txt = m && (!m.vm || m.tx);
    out.push(dialog('🌐 ' + t('trT'), h('div', { id: 'trDlg' }, h('p', { class: 'note' }, t('trInfo')), m && m.vm ? h('label', { class: 'row', style: 'margin-bottom:6px' }, t('trFrom'), langList('trFrom', x.from, (l) => { x.from = l; }, x.st === 'wait')) : null, h('label', { class: 'row' }, t('trTo'), langList('trLang', x.to, (l) => { x.to = l; }, x.st === 'wait')),
      x.st ? h('p', { id: 'trSt', style: x.st === 'wait' ? null : 'color:var(--bad)' }, x.st === 'wait' ? '⏳ ' + t('trWait') : t('e_' + x.st)) : null, txt ? btn(t('trWeb'), 'light', () => cmd('openTr', { key: x.key, t: x.t, to: x.to }), { cls: 'small' }) : null),
    [btn(t('cancel'), 'light', shut('tr')), btn(t('trGo'), 'green', async () => { x.st = 'wait'; render(); const r = await cmd('translate', { key: x.key, t: x.t, to: x.to, ...(m && m.vm && x.from !== (m.vm.l || '').split('-')[0] ? { from: x.from } : {}) }); if (ui.tr !== x) return; if (r && r.ok) ui.tr = null; else x.st = r && T_MSG.ru['e_' + r.err] ? r.err : 'no'; render(); }, { disabled: x.st === 'wait' })]));
  }
  if (ui.pin) {
    const p = ui.pin, inp = (k, ph) => h('input', { type: 'password', inputmode: 'numeric', id: 'pin-' + k, maxlength: 8, style: 'width:100%;margin-top:6px', placeholder: ph, value: p[k] || '', oninput: (e) => { p[k] = e.target.value.replace(/\D/g, ''); }, onkeydown: (e) => { if (e.key === 'Enter') save(); } });
    const save = async () => { p.err = p.off ? '' : !/^\d{4,8}$/.test(p.a || '') ? 'pinFmt' : p.a !== p.b ? 'pinDiff' : ''; if (!p.err) { if (await cmd('setPin', { old: p.old || '', pin: p.off ? '' : p.a })) ui.pin = null; else p.err = 'pinBad'; } render(); };
    out.push(dialog('🔒 ' + t('pinT'), h('div', null, S.pin ? inp('old', t('pinOld')) : null, p.off ? null : [inp('a', t('pinNew')), inp('b', t('pinRep'))], p.err ? h('p', { style: 'color:var(--bad)' }, p.err === 'pinBad' && S.pinWait ? t('pinWait') + ' ' + S.pinWait : t(p.err)) : null), [btn(t('cancel'), 'light', shut('pin')), btn(t('save'), 'green', save)]));
  }
}

/* ---------- темы и блокировка ---------- */
const THEMES = ['sky', 'dark', 'night', 'warm', 'green', 'pink', 'auto'];
function applyTheme() { const n = new Date().getHours(), x = S && S.theme === 'auto' ? (n >= 20 || n < 7 ? 'dark' : 'sky') : (S && S.theme) || 'sky'; const d = document.documentElement; if (d && d.dataset && document.documentElement.dataset.theme !== x) document.documentElement.dataset.theme = x; }
setInterval(applyTheme, 60000);
function lookSettings() {
  return [h('hr'), h('h3', null, '🎨 ' + t('look')), h('div', { class: 'themes' }, THEMES.map((x) => h('button', { class: 'theme t-' + x + (S.theme === x ? ' on' : ''), id: 'th-' + x, onclick: () => cmd('theme', { theme: x }) }, h('i'), h('i'), h('span', null, t('th_' + x))))), h('p', { class: 'note' }, t('thInfo')),
    h('hr'), h('h3', null, '🔒 ' + t('pinT')), h('div', { class: 'row', style: 'flex-wrap:wrap' }, S.pin ? [btn(t('pinCh'), 'light', () => { ui.pin = {}; render(); }), btn(t('pinRm'), 'light', () => { ui.pin = { off: true }; render(); }), btn(t('lockNow'), 'orange', () => cmd('lock'))] : btn(t('pinSet'), 'green', () => { ui.pin = {}; render(); })),
    S.pin ? h('label', { class: 'row', style: 'margin-top:6px' }, t('lockAfter'), h('select', { id: 'lockMin', onchange: (e) => cmd('lockMin', { min: Number(e.target.value) }) }, [0, 1, 5, 15, 60].map((n) => h('option', { value: n, selected: S.lockMin === n }, t('lm' + n))))) : null, h('p', { class: 'note' }, t('pinInfo')),
    h('hr'), check(t('rcp'), S.receipts, (on) => cmd('receipts', { on })), h('p', { class: 'note' }, t('rcpInfo')), h('label', { class: 'row' }, '🎤 ' + t('myl'), langList('myLang', myLang(), (l) => cmd('myLang', { l })))];
}
function lockView() {
  const go = async () => { const p = ui.pinIn || ''; ui.pinIn = ''; ui.pinErr = !(await cmd('unlock', { pin: p })); render(); };
  if (S.pinWait) setTimeout(() => cmd('refreshPin'), 1000);
  return h('div', { class: 'body lock', id: 'lock' }, h('div', { class: 'big' }, '🔒'), h('h2', null, t('pinIn')), h('input', { type: 'password', inputmode: 'numeric', id: 'pinIn', maxlength: 8, value: ui.pinIn || '', oninput: (e) => { ui.pinIn = e.target.value.replace(/\D/g, ''); }, onkeydown: (e) => { if (e.key === 'Enter') go(); } }), btn(t('pinGo'), 'green', go, { disabled: !!S.pinWait }),
    S.pinWait ? h('p', { style: 'color:var(--bad)' }, t('pinWait') + ' ' + S.pinWait) : ui.pinErr ? h('p', { style: 'color:var(--bad)' }, t('pinBad')) : null, btn(t('forgot'), 'light', () => { ui.forgot = true; render(); }, { cls: 'small' }),
    ui.forgot ? dialog(t('forgot'), h('p', null, t('forgotQ')), [btn(t('cancel'), 'light', () => { ui.forgot = false; render(); }), btn(t('forgotY'), 'red', () => { ui.forgot = false; ui.pinErr = false; cmd('resetAll'); })]) : null);
}
let lockT = null;
window.addEventListener('blur', () => { clearTimeout(lockT); if (S && S.pin && !S.locked) lockT = setTimeout(() => cmd('lock'), S.lockMin ? S.lockMin * 60000 : 1500); });
window.addEventListener('focus', () => clearTimeout(lockT));
