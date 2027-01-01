'use strict';
/* Окно Talk Wi-Fi: список рядом, контакты, чат, звонки (WebRTC). Всё, что приходит от других устройств, выводится как текст (не как HTML). */
const T = {
  ru: { tagline: 'Чат, звонки и файлы: рядом без интернета, далеко — через интернет',
viaGw: "через интернет соседа: голос и сообщения",
    addedBoth: "теперь в контактах у вас обоих", idEmpty: "Вставьте ID собеседника в поле выше или просто отсканируйте QR-код телефоном.",
    stOn: "на связи", stNear: "рядом, ещё не подключён: подключим и позовём", wantWait: "подключаем и зовём…", wantCode: "сверьте код в окне на обоих устройствах", wantNo: "не удалось подключить. Откройте Talk Wi‑Fi на том устройстве и проверьте, что оно в той же сети Wi‑Fi", lkYou: "Вы", lkMore: "Нажмите, чтобы увидеть путь до каждого", lkCable: "Кабель", lkNet: "Местная сеть", lkNear: "рядом", lkNone: "нет", lkNoLan: "не подключён", lkRouter: "Роутер", lkNoRouter: "без роутера", lkDirect: "напрямую", lkRelay: "Ретранслятор", lkVia: "через", lkNoRelay: "не нужен", lkInet: "Интернет", lkOwn: "свой, есть связь", lkOff: "выключен в «Ещё»", lkNoInet: "нет связи с сервером", lkNobody: "Сейчас никого нет на связи", lkOffl: "Сейчас не на связи", lkCapInet: "Через интернет. Звук, видео и файлы идут напрямую между вами, сервер только знакомит", lkCapGw: "Своего интернета нет, голос и сообщения идут через интернет соседа:", lkCapRelay: "Без интернета, через ретранслятор:", lkCapAp: "Без интернета, по Wi‑Fi. Сеть раздаёт", lkCapRouter: "Без интернета, по местной сети через роутер", lkCapHis: "Напрямую, без роутера: Wi‑Fi раздаёт собеседник", lkCapOwn: "Напрямую, без роутера и интернета", lkCapLan: "Напрямую по местной сети, без интернета",
    cSat: "Насыщенность", cBri: "Яркость", cCon: "Контраст", cReset: "Сброс",
    lens: "Лупа", zIn: "Приблизить", zOut: "Отдалить", zTip: "Или колесо мыши; тяните картинку, чтобы передвинуть", fullOn: "На весь экран", fullOff: "Обычное окно", scrShow: "Показать экран", scrStop: "Не показывать экран", scrNow: "Собеседник видит ваш экран", scrBad: "Не удалось показать экран. Попробуйте ещё раз.", scrWhich: "Какой экран показать?", scrMon: "Экран",
    findH: "Поиск по номеру",
    findGo: "Найти",
    findW: "Как только человек появится в сети, программа предложит добавить его.",
    prof: "Мой профиль",
    profPic: "🖼 Выбрать картинку",
    profBad: "Не удалось открыть эту картинку. Выберите JPG или PNG.",
    profInfo: "Ник и картинку видят ваши контакты. По номеру вас могут найти другие люди с Talk Wi-Fi.",
    vdup: "Устройство с таким именем у вас уже есть. Если это ваше второе устройство, сверьте код; потом можно дать ему другой ник.",
    fwQ: "Брандмауэр Windows может мешать телефонам находить этот компьютер.",
    fwYes: "Разрешить",
    fwNo: "Не сейчас",
    dialT: "Позвонить по номеру",
    dialH: "+34 612 345 678",
    dialGo: "Найти и позвонить",
    dbad: "Непонятный номер. Введите его целиком, например +34 612 345 678.",
    dcc: "Введите номер с кодом страны (+34…) или укажите свой номер в «Ещё»: код возьмём из него.",
    dself: "Это ваш собственный номер.",
    doff: "Этот человек есть в контактах, но сейчас не в сети.",
    dwait: "Ищем человека с номером",
    dwait2: "Когда он ответит, предложим позвонить. Найдётся, только если у него есть Talk Wi-Fi и он указал в программе этот номер.",
    myph: "Мой номер телефона",
    myphinfo: "Чтобы вас могли найти и вызвать по номеру, введите его с кодом страны. Контакты увидят его. СМС-проверки нет: номер каждый пишет сам, поэтому при первом знакомстве сверяйте человека голосом. Это звонки между программами Talk Wi-Fi: на обычные телефоны и в службу 112 позвонить нельзя.",
    phone: "Номер телефона",
    foundQ: "ответил на поиск по номеру. Номер он указал сам, проверки по СМС нет: убедитесь, что это нужный человек.",
    byQ: "ищет вас по номеру телефона. Добавить в контакты и разрешить звонки?",
    callnow: "📞 Добавить и позвонить",
tab_near: "Чаты",
    you: "Вы", chats: "Чаты и группы",
    nochats: "Переписки пока нет. Нажмите на контакт, чтобы написать.",
    conOn: "Контакты: в сети",
    of: "из",
    nearNew: "Рядом, не в контактах",
    older: "⬆ Показать раньше",
    today: "Сегодня",
    yday: "Вчера",
    attShot: "📷 Сфотографировать",
    attFile: "📄 Выбрать файл",
    shot: "Снять",
    again: "Переснять",
    camNo: "Камера недоступна. Проверьте, что она подключена и не занята другой программой.",
place: "Местоположение",
    attPlace: "📍 Моё местоположение",
    plWait: "Определяем, где вы…",
    plAcc: "точность, м:",
    plOpen: "🗺 Открыть в Google Картах",
    plRough: "Точность низкая: место может быть показано с большой ошибкой. Точнее всего определяет телефон.",
    plOff: "Windows не разрешает определять место. Включите «Службы определения местоположения» и доступ для классических приложений.",
    plSet: "⚙ Открыть настройки",
    plNo: "Определить место не удалось. На компьютере без GPS это бывает: отправьте место с телефона.",
askQ: "звонит вам. Взять в общий разговор?",
    bzwait: "Собеседник сейчас разговаривает. Ждём, пока он возьмёт вас в общий разговор…",
pcall: "Позвонить",
    pmic: "Рация",
    pcam: "Видеозвонок",
    pdel: "Удалить",
direct: "Связь без роутера (своя сеть Wi-Fi)", directTip: "Когда роутера нет, один из телефонов сам создаёт сеть Wi-Fi, а остальные телефоны и ноутбук к ней подключаются. Нужен только включённый Wi-Fi: ни интернет, ни Bluetooth не требуются. Встреча занимает до минуты, на телефонах программа должна быть открыта. Нужен Android 10 или новее.", dr_off: "Сейчас не нужна: есть обычная сеть Wi-Fi", dr_find: "🔎 Роутера нет: ищу телефоны рядом…", dr_host: "📡 Раздаю сеть, подключено устройств:", dr_in: "✅ Подключено к сети телефона рядом", dr_other: "Wi-Fi занят другим подключением (телевизор, принтер)", dr_none: "Это устройство так не умеет", cs_sec: "с", cs_find: "🔎 Подключение, шаг 1 из 3: роутера нет, ищу сеть телефона рядом…", cs_host0: "📡 Подключение, шаг 1 из 3: сеть создана, жду остальные устройства…", cs_host1: "🔗 Подключение, шаг 2 из 3: устройство вошло в сеть, знакомлюсь…", cs_in0: "🔗 Подключение, шаг 2 из 3: вошёл в сеть телефона, ищу собеседников…", cs_near: "🔗 Подключение, шаг 3 из 3: нашёл рядом", cs_code: "🔑 Последний шаг: сверьте код в окне на обоих устройствах", cs_look: "🔎 Ищу устройства рядом…", cs_tip: "Обычно это занимает до 30 секунд, иногда до 2 минут. Держите Talk Wi‑Fi открытой на всех устройствах, Wi‑Fi включён.", cs_long: "Долго не получается. Проверьте, что на другом устройстве открыта Talk Wi‑Fi той же версии и включён Wi‑Fi, и нажмите «Обновить связь».", cs_voice: "🔗 Ответили, соединяю голос…", cs_voice2: "🔗 Напрямую не выходит, пробую другой путь…", srvv: "Голос через сервер, если напрямую нельзя", srvvTip: "Когда сети не пускают вас напрямую, разговор и рация идут через сервер Talk Wi-Fi, а если он не отвечает — через запасной узел. Голос зашифрован для собеседника: сервер его услышать не может. Видео через сервер не идёт.", viaSrv: "Напрямую сети не пускают: голос идёт через сервер (зашифрован), видео нет", nodirect: "Соединиться напрямую не удалось: сеть одного из вас этого не пускает (так бывает у мобильных операторов и в гостевом Wi-Fi). Видео через сервер не идёт, а голос через сервер выключен в «Ещё» у одного из вас. Попробуйте с другой сети: домашнего Wi-Fi вместо мобильного интернета или наоборот. Сообщения доходят как обычно.",
    gw: "Голос через соседа не прошёл: устройство соседа с интернетом не смогло соединиться с собеседником напрямую. Причина обычно в мобильной сети или в старой версии программы у соседа или собеседника. Попробуйте ещё раз или через другую сеть. Сообщения доходят как обычно.", viaTun: "Голос идёт через интернет соседа, без видео",
    ndShort: "нет прямой связи",
    viaInet: "через интернет",
    inet: "Связь через интернет",
    inetinfo: "Когда контакт не рядом, программа связывается с ним через интернет. Сервер Talk Wi-Fi (Cloudflare; запасные узлы — HiveMQ, EMQX) только знакомит устройства и передаёт зашифрованные сообщения. Звук, видео и файлы идут напрямую между устройствами, через сервер — никогда. Сервер не может прочитать сообщения, но видит ваш IP-адрес, размер и время.",
    inet_on: "🌐 интернет: на связи",
    inet_off: "🌐 интернет: нет связи, подключаемся…",
    reqT: "👤 Запрос в контакты",
    reqQ: "хочет общаться с вами. Добавить в контакты? Имя мог написать кто угодно: если сомневаетесь, сверьте отпечаток.",
    f_wait: "ждём прямую связь, продолжим с этого места",
    f_ask: "жду, когда собеседник нажмёт «Да»", f_out: "Отправляю", f_in: "Получаю", f_of: "из", f_left: "осталось", f_h: "ч", f_m: "мин", f_s: "с", f_start: "начинаю…", f_to: "для", f_from: "от", dropT: "Отпустите — отправлю", dropNo: "Наведите файл на человека или откройте переписку с ним", dropOff: "Этому человеку сейчас нельзя отправить файл", dropEmpty: "Это не файл: перетащите файл из папки",
    f_big: "больше 25 МБ: ждём прямую связь или общий Wi-Fi",
    f_cancel: "Отменить передачу", nick: 'Ваш ник', go: 'Войти', near: 'Рядом', empty: 'Никого нет рядом…', tab_con: 'Контакты', tab_more: 'Ещё',
    refresh: 'Обновить связь', refreshing: 'Обновляем… ищем устройства и контакты', on: 'в сети', search: 'поиск…', offline: 'Нет связи — ждём восстановления',
    nocon: 'Контактов пока нет. Добавьте человека по ID или из списка «Рядом».', addc: '＋ Контакт', myid: 'Мой ID (отправьте его контакту любым способом)', copy: 'Копировать', paste: 'Вставить',
    pasteid: 'ID контакта', add: 'Добавить', bad: 'Неверный ID', fromnear: 'Рядом (подключены)', edit: 'Контакт', name: 'Имя', save: 'Сохранить', cancel: 'Отмена', delc: 'Удалить контакт',
    direct: 'рядом', offl: 'не в сети', msg: 'Сообщение', send: 'Отправить', delme: 'Удалить у меня', delboth: 'Удалить у обоих', tocon: '👤 В контакты',
    dq1: 'Удалить переписку с этим собеседником на этом компьютере?', dq2: 'Удалить переписку у вас и попросить собеседника удалить у себя? Если он не в сети, запрос не дойдёт.',
    hang: 'Завершить', ringing: 'Вызываем…', talk: 'Идёт разговор', inc_a: 'Входящий звонок', inc_w: 'Входящая рация', inc_v: 'Входящий видеозвонок', yes: 'Принять', no: 'Отклонить',
    hold: '🎙 ДЕРЖИТЕ И ГОВОРИТЕ (или пробел)', speak: '🔴 ГОВОРИТЕ…', wmode: 'Режим рации: микрофон включён, пока держите кнопку',
    vt: '🔒 Подтвердите подключение', vq: 'Код должен совпадать на обоих устройствах:', vy: 'Совпадает', vn: 'Не совпадает', rem: 'Запомнить устройство (потом без кода)',
    alertT: '⚠ Проверка подлинности не пройдена', alertQ: 'не смог подтвердить личность. Возможна подмена, соединение разорвано. Если на том устройстве переустановили программу, нажмите зелёную кнопку и сверьте код ещё раз.', retrust: 'Он переустановил — сверить код', ok: 'OK',
    recG: '● Записать игру', recOnB: '■ Стоп и сохранить', recT: '● Запись видео', recStart: '● Включить', recStop: '■ Выключить и сохранить', recSize: 'Разрешение видео', recScr: 'Как экран', recDir: 'Папка для видео', recPick: 'Выбрать папку', recAsk: 'Каждый раз спрашивать папку', recMe: 'Мой голос', recMtalk: 'В рации и звонках', recMall: 'Всегда', recMoff: 'Не писать', recOpen: '📂 Показать видео', recOk: 'Видео сохранено', recFull: 'На диске кончилось место. Записанное сохранено.', recBad: 'Не получилось записать экран.', recWr: 'Не получилось записать файл: проверьте папку для видео.', recHot: 'включить и выключить из любой программы',
    recInfo: 'Записывается всё, что видно на экране и слышно из компьютера: игры, видео, звонки, рация команды. Файл MP4. Предупредите собеседников, что идёт запись: во многих странах это требование закона.',
    storm: '🎮 Game CS-PANACEA', stormJoin: '⚔ Войти на сервер', stormAsk: 'Зовёт вас в игру Game CS-PANACEA', stormYes: 'Принять и играть', stormCall: 'Game CS-PANACEA',
    fp: 'Ваш отпечаток', trusted: 'Доверенные устройства', none: '—', clear: '🗑 Очистить всю историю', clq: 'Удалить всю переписку с этого компьютера?', encOn: 'Данные на компьютере зашифрованы средствами Windows.', encOff: '⚠ Шифрование Windows недоступно: данные хранятся без шифрования.',
    privnote: 'Контакты и переписка хранятся только на этом компьютере. Рядом связь идёт по общей Wi-Fi сети, далеко — через интернет (если включено).', back: 'Назад', nocam: 'Камера недоступна — звонок только со звуком.',
    upd_title: 'Обновление', upd_ver: 'Версия', upd_btn: 'Обновить приложение', upd_restart: 'Перезапустить и установить', upd_checking: 'Проверяем наличие новой версии…', upd_none: 'Установлена последняя версия', upd_down: 'Скачиваем версию', upd_ready: 'Скачано. Программа сейчас сама перезапустится с новой версией (если идёт разговор — после него).', upd_portable: 'Это версия без установки: кнопка откроет страницу, где можно скачать новую.', upd_dev: 'Обновление недоступно в этой сборке (запуск из исходников или сборка не через GitHub).', upd_err: 'Не удалось обновиться:',
    firewall: 'При первом запуске Windows спросит про доступ к сети — разрешите «частные сети».',
    tab_calls: 'Звонки', nocalls: 'Звонков пока нет', clearcalls: 'Очистить журнал звонков', groups: 'Группы', nogroups: 'Групп пока нет', newg: '＋ Новая группа', gname: 'Название группы', pick: 'Участники (контакты и устройства рядом):', create: 'Создать', nopick: 'Сначала добавьте контакт или подключитесь к кому-нибудь рядом.', delg: 'Удалить группу у меня', dqg: 'Удалить группу и её переписку на этом компьютере?',
    via: 'через сеть, переходов:', queued: 'Не в сети: сообщение сохранится и будет доставлено позже (⏳ → ✓, до 7 дней).', nokey: 'Не в сети. Писать «на потом» можно только контактам, с которыми вы уже соединялись.', viaNet: 'Звонок идёт через сеть устройств (только голос)', incall: 'Участников в звонке', mute: 'Микрофон', unmute: 'Микрофон выключен', camon: 'Включить камеру', camoff: 'Выключить камеру', snd: 'Громкая связь', sndwhere: 'Куда выводить звук', sndout: 'Устройство', vol: 'Громкость', addp: 'Добавить в разговор', addb: 'Позвать', addnone: 'Рядом и в контактах больше никого нет. Откройте Talk Wi‑Fi на третьем устройстве: оно появится здесь само.', voiceonly: 'только голос', calling: 'Вызываем', declined: 'не может ответить', noanswer: 'не отвечает', relink: 'Связь прервалась, восстанавливаем…', cut5: 'Связь прервалась, разговор завершён', hung: 'Собеседник положил трубку', 
    filein: 'хочет отправить файл', openf: '📂 Папка с файлами', photo: '📷 Фото', rmphoto: 'Убрать фото', myqr: 'Отсканируйте этот QR-код телефоном: Контакты → ＋ Контакт → Сканировать QR-код. Контакт появится сразу у вас обоих, здесь больше ничего нажимать не нужно.', micErr: 'Нет доступа к микрофону. Проверьте, что он подключён и разрешён: Параметры Windows → Конфиденциальность → Микрофон.', from: 'Звонит',
    relay: 'Работать как ретранслятор', relayinfo: 'Компьютер передаёт чужие зашифрованные пакеты дальше, чтобы сообщения и звонки доходили до тех, кто далеко, и делится интернетом программы с теми рядом, у кого его нет. Прочитать их он не может.', relayed: 'Передано через вас, КБ', auto: 'Запускать вместе с Windows (значок возле часов)', nosleep: 'Не давать компьютеру уснуть, пока он включён в розетку (спящий не примет звонок)', trayinfo: 'Крестик прячет окно в значок возле часов: звонки и сообщения продолжают приходить. Полный выход — правой кнопкой по значку → «Выйти».', quit: '⏻ Отключиться от сети' },
  en: { tagline: 'Chat, calls and files: offline nearby, over the internet far away',
viaGw: "via a neighbor's internet: voice and messages",
    addedBoth: "is now a contact on both devices", idEmpty: "Paste the other person's ID above, or just scan the QR code with a phone.",
    stOn: "connected", stNear: "nearby, not connected yet: we will connect and invite", wantWait: "connecting and inviting…", wantCode: "compare the code in the window on both devices", wantNo: "could not connect. Open Talk Wi‑Fi on that device and check it is on the same Wi‑Fi", lkYou: "You", lkMore: "Click to see the path to everyone", lkCable: "Cable", lkNet: "Local network", lkNear: "nearby", lkNone: "none", lkNoLan: "not connected", lkRouter: "Router", lkNoRouter: "no router", lkDirect: "direct", lkRelay: "Relay", lkVia: "via", lkNoRelay: "not needed", lkInet: "Internet", lkOwn: "own, connected", lkOff: "turned off under More", lkNoInet: "no server connection", lkNobody: "Nobody is connected right now", lkOffl: "Not connected right now", lkCapInet: "Over the internet. Audio, video and files go directly between you, the server only introduces", lkCapGw: "No internet of your own, voice and messages go through a neighbor's internet:", lkCapRelay: "Without internet, through a relay:", lkCapAp: "Without internet, over Wi‑Fi shared by", lkCapRouter: "Without internet, local network through the router", lkCapHis: "Direct, no router: the other person shares the Wi‑Fi", lkCapOwn: "Direct, no router and no internet", lkCapLan: "Direct over the local network, no internet",
    cSat: "Saturation", cBri: "Brightness", cCon: "Contrast", cReset: "Reset",
    lens: "Magnifier", zIn: "Zoom in", zOut: "Zoom out", zTip: "Or use the mouse wheel; drag the picture to move it", fullOn: "Full screen", fullOff: "Normal window", scrShow: "Share screen", scrStop: "Stop sharing", scrNow: "The other person sees your screen", scrBad: "Could not share the screen. Please try again.", scrWhich: "Which screen to share?", scrMon: "Screen",
    findH: "Find by number",
    findGo: "Find",
    findW: "As soon as the person is online, the app will offer to add them.",
    prof: "My profile",
    profPic: "🖼 Choose a picture",
    profBad: "Could not open this picture. Choose a JPG or PNG.",
    profInfo: "Your contacts see your nickname and picture. Other people with Talk Wi-Fi can find you by number.",
    vdup: "You already have a device with this name. If this is your second device, compare the code; you can give it another nickname later.",
    fwQ: "Windows Firewall may keep phones from finding this computer.",
    fwYes: "Allow",
    fwNo: "Not now",
    dialT: "Call by number",
    dialH: "+34 612 345 678",
    dialGo: "Find and call",
    dbad: "Unclear number. Enter it in full, for example +34 612 345 678.",
    dcc: "Enter the number with the country code (+34…) or set your own number under More: the code will be taken from it.",
    dself: "This is your own number.",
    doff: "This person is in your contacts but is offline now.",
    dwait: "Looking for the person with number",
    dwait2: "When they answer, we will offer to call. They are found only if they have Talk Wi-Fi and entered this number in it.",
    myph: "My phone number",
    myphinfo: "To let people find and call you by number, enter it with the country code. Your contacts will see it. There is no SMS check: everyone types their own number, so verify a new person by voice. These are calls between Talk Wi-Fi apps: regular phones and emergency services (112) cannot be called.",
    phone: "Phone number",
    foundQ: "answered your search by number. They typed the number themselves, there is no SMS check: make sure this is the right person.",
    byQ: "is looking for you by phone number. Add to contacts and allow calls?",
    callnow: "📞 Add and call",
tab_near: "Chats",
    you: "You", chats: "Chats and groups",
    nochats: "No conversations yet. Click a contact to write.",
    conOn: "Contacts online:",
    of: "of",
    nearNew: "Nearby, not in contacts",
    older: "⬆ Show earlier",
    today: "Today",
    yday: "Yesterday",
    attShot: "📷 Take a photo",
    attFile: "📄 Choose a file",
    shot: "Capture",
    again: "Retake",
    camNo: "Camera is unavailable. Check that it is connected and not used by another program.",
place: "Location",
    attPlace: "📍 My location",
    plWait: "Finding where you are…",
    plAcc: "accuracy, m:",
    plOpen: "🗺 Open in Google Maps",
    plRough: "Low accuracy: the place may be shown with a large error. A phone is the most accurate.",
    plOff: "Windows does not allow finding the location. Turn on Location services and access for desktop apps.",
    plSet: "⚙ Open settings",
    plNo: "Could not find the location. This happens on computers without GPS: send it from your phone.",
askQ: "is calling you. Add to this conversation?",
    bzwait: "They are in a call now. Waiting to be added to the conversation…",
pcall: "Call",
    pmic: "Walkie-talkie",
    pcam: "Video call",
    pdel: "Delete",
direct: "Link without a router (own Wi-Fi network)", directTip: "When there is no router, one of the phones creates a Wi-Fi network and the other phones and the laptop join it. Only Wi-Fi has to be on: no internet or Bluetooth needed. Meeting takes up to a minute, and the app must be open on the phones. Android 10 or newer is required.", dr_off: "Not needed now: there is a regular Wi-Fi network", dr_find: "🔎 No router: looking for phones nearby…", dr_host: "📡 Sharing the network, devices joined:", dr_in: "✅ Joined the network of a phone nearby", dr_other: "Wi-Fi is busy with another connection (TV, printer)", dr_none: "This device cannot do that", cs_sec: "s", cs_find: "🔎 Connecting, step 1 of 3: no router, looking for a phone network nearby…", cs_host0: "📡 Connecting, step 1 of 3: network created, waiting for the other devices…", cs_host1: "🔗 Connecting, step 2 of 3: a device has joined, getting acquainted…", cs_in0: "🔗 Connecting, step 2 of 3: joined the phone network, looking for people…", cs_near: "🔗 Connecting, step 3 of 3: found nearby", cs_code: "🔑 Last step: compare the code in the window on both devices", cs_look: "🔎 Looking for devices nearby…", cs_tip: "This usually takes up to 30 seconds, sometimes up to 2 minutes. Keep Talk Wi‑Fi open on all devices with Wi‑Fi on.", cs_long: "This is taking long. Check that Talk Wi‑Fi of the same version is open on the other device and its Wi‑Fi is on, then press Refresh.", cs_voice: "🔗 Answered, connecting the voice…", cs_voice2: "🔗 No direct path, trying another way…", srvv: "Voice through the server when direct is impossible", srvvTip: "When your networks do not allow a direct connection, calls and the radio go through the Talk Wi-Fi server, or a backup node if it does not answer. The voice is encrypted for the other person: the server cannot hear it. Video never goes through the server.", viaSrv: "No direct connection: voice goes through the server (encrypted), no video", nodirect: "Could not connect directly: the network of one of you does not allow it (this happens with mobile operators and guest Wi-Fi). Video never goes through the server, and voice through the server is turned off in More on one of your devices. Try another network: home Wi-Fi instead of mobile data or the other way round. Messages work as usual.",
    gw: "Voice through the neighbor did not work: the neighbor's device could not connect to the other person directly. Usually the reason is a mobile network or an old app version on the neighbor's or the other person's device. Try again or use another network. Messages work as usual.", viaTun: "Voice goes through a neighbor's internet, no video",
    ndShort: "no direct link",
    viaInet: "via the internet",
    inet: "Internet connection",
    inetinfo: "When a contact is not nearby, the app reaches them over the internet. The Talk Wi-Fi server (Cloudflare; backup nodes HiveMQ, EMQX) only introduces the devices and passes encrypted messages. Audio, video and files go directly between devices, never through the server. The server cannot read messages, but it sees your IP address, sizes and times.",
    inet_on: "🌐 internet: connected",
    inet_off: "🌐 internet: no link, connecting…",
    reqT: "👤 Contact request",
    reqQ: "wants to talk to you. Add to contacts? Anyone can type any name: if in doubt, compare the fingerprint.",
    f_wait: "waiting for a direct link, will continue from here",
    f_ask: "waiting for the recipient to press Yes", f_out: "Sending", f_in: "Receiving", f_of: "of", f_left: "left", f_h: "h", f_m: "min", f_s: "s", f_start: "starting…", f_to: "to", f_from: "from", dropT: "Release to send", dropNo: "Point at a person or open a chat with them", dropOff: "You cannot send a file to this person now", dropEmpty: "This is not a file: drag a file from a folder",
    f_big: "over 25 MB: waiting for a direct link or shared Wi-Fi",
    f_cancel: "Cancel transfer", nick: 'Your nickname', go: 'Start', near: 'Nearby', empty: 'Nobody nearby…', tab_con: 'Contacts', tab_more: 'More',
    refresh: 'Refresh connection', refreshing: 'Refreshing… searching for devices and contacts', on: 'online', search: 'searching…', offline: 'No link — waiting to reconnect',
    nocon: 'No contacts yet. Add a person by ID or from Nearby.', addc: '＋ Contact', myid: 'My ID (send it to a contact any way you like)', copy: 'Copy', paste: 'Paste',
    pasteid: 'Contact ID', add: 'Add', bad: 'Invalid ID', fromnear: 'Nearby (connected)', edit: 'Contact', name: 'Name', save: 'Save', cancel: 'Cancel', delc: 'Delete contact',
    direct: 'nearby', offl: 'offline', msg: 'Message', send: 'Send', delme: 'Delete for me', delboth: 'Delete for both', tocon: '👤 Add to contacts',
    dq1: 'Delete the conversation with this person on this computer?', dq2: 'Delete the conversation here and ask the other person to delete theirs? If they are offline the request will not arrive.',
    hang: 'Hang up', ringing: 'Calling…', talk: 'In call', inc_a: 'Incoming call', inc_w: 'Incoming walkie-talkie', inc_v: 'Incoming video call', yes: 'Accept', no: 'Decline',
    hold: '🎙 HOLD TO TALK (or Space)', speak: '🔴 TALKING…', wmode: 'Walkie-talkie: the mic is on only while you hold the button',
    vt: '🔒 Confirm connection', vq: 'The code must match on both devices:', vy: 'It matches', vn: 'Does not match', rem: 'Remember device (no code next time)',
    alertT: '⚠ Authentication failed', alertQ: 'could not prove its identity. It may be an impostor; the connection was dropped. If the app was reinstalled on that device, press the green button and compare the code again.', retrust: 'Reinstalled — compare code', ok: 'OK',
    recG: '● Record the game', recOnB: '■ Stop and save', recT: '● Video recording', recStart: '● Start', recStop: '■ Stop and save', recSize: 'Video resolution', recScr: 'As the screen', recDir: 'Video folder', recPick: 'Choose folder', recAsk: 'Ask for the folder every time', recMe: 'My voice', recMtalk: 'In radio and calls', recMall: 'Always', recMoff: 'Do not record', recOpen: '📂 Show the video', recOk: 'Video saved', recFull: 'The disk is full. What was recorded is saved.', recBad: 'Could not record the screen.', recWr: 'Could not write the file: check the video folder.', recHot: 'start and stop from any program',
    recInfo: 'Records everything seen on the screen and heard from the computer: games, video, calls, team radio. MP4 file. Tell the people you talk to that you are recording: many countries require it by law.',
    storm: '🎮 Game CS-PANACEA', stormJoin: '⚔ Join the server', stormAsk: 'Invites you to play Game CS-PANACEA', stormYes: 'Accept and play', stormCall: 'Game CS-PANACEA',
    fp: 'Your fingerprint', trusted: 'Trusted devices', none: '—', clear: '🗑 Clear all history', clq: 'Delete all conversations from this computer?', encOn: 'Data on this computer is encrypted with Windows.', encOff: '⚠ Windows encryption is unavailable: data is stored unencrypted.',
    privnote: 'Contacts and chats are stored only on this computer. Nearby, the link uses the shared Wi-Fi network; far away, the internet (if enabled).', back: 'Back', nocam: 'Camera unavailable — audio-only call.',
    upd_title: 'Update', upd_ver: 'Version', upd_btn: 'Update the app', upd_restart: 'Restart and install', upd_checking: 'Checking for a new version…', upd_none: 'You have the latest version', upd_down: 'Downloading version', upd_ready: 'Downloaded. The app will now restart with the new version (after the call, if there is one).', upd_portable: 'This is the portable version: the button opens the page with the new one.', upd_dev: 'Updating is unavailable in this build (run from source or not built on GitHub).', upd_err: 'Update failed:',
    firewall: 'On first start Windows will ask about network access — allow "private networks".',
    tab_calls: 'Calls', nocalls: 'No calls yet', clearcalls: 'Clear call log', groups: 'Groups', nogroups: 'No groups yet', newg: '＋ New group', gname: 'Group name', pick: 'Members (contacts and nearby devices):', create: 'Create', nopick: 'First add a contact or connect to someone nearby.', delg: 'Delete group for me', dqg: 'Delete the group and its messages on this computer?',
    via: 'via network, hops:', queued: 'Offline: the message is saved and will be delivered later (⏳ → ✓, up to 7 days).', nokey: 'Offline. You can leave messages only for contacts you have connected to before.', viaNet: 'The call goes through a chain of devices (voice only)', incall: 'In the call', mute: 'Microphone', unmute: 'Microphone off', camon: 'Camera on', camoff: 'Camera off', snd: 'Speaker', sndwhere: 'Play sound on', sndout: 'Device', vol: 'Volume', addp: 'Add to the call', addb: 'Invite', addnone: 'Nobody else nearby or in contacts. Open Talk Wi‑Fi on the third device: it will show up here.', voiceonly: 'voice only', calling: 'Calling', declined: 'cannot answer', noanswer: 'no answer', relink: 'Connection lost, reconnecting…', cut5: 'Connection lost, the call has ended', hung: 'The other person hung up', 
    filein: 'wants to send a file', openf: '📂 Received files', photo: '📷 Photo', rmphoto: 'Remove photo', myqr: 'Scan this QR code with the phone: Contacts → ＋ Contact → Scan QR code. The contact appears on both devices at once; nothing else to press here.', micErr: 'No access to the microphone. Check that it is connected and allowed: Windows Settings → Privacy → Microphone.', from: 'Calling',
    relay: 'Work as a relay', relayinfo: 'This computer forwards other people\'s encrypted packets so messages and calls reach farther, and shares the app\'s internet connection with nearby devices that have none. It cannot read them.', relayed: 'Relayed through you, KB', auto: 'Start with Windows (icon near the clock)', nosleep: 'Keep the computer awake while plugged in (a sleeping one cannot take calls)', trayinfo: 'Closing the window hides it to the icon near the clock: calls and messages keep arriving. To exit, right-click the icon → Quit.', quit: '⏻ Go offline' },
};

for (const l of ['ru', 'en']) Object.assign(T[l], T_MSG[l], T_RC[l]);
let S = null, lastJson = '', photos = {}, photoVer = -1;
const ui = { re: null, mm: 0, fw: null, tr: null, pin: null, sOn: false, sq: '', shits: [], si: 0, mhits: [], hit: 0, jump: 0, links: false, toast: '', toastT: 0, addedT: 0, find: '', findMsg: '', prof: false, profNick: '', profPh: '', profErr: false, tab: 0, chat: null, draft: '', add: false, paste: '', addErr: false, edit: null, editName: '', wipe: null, menu: false, refreshing: false, remember: true, confirmClear: false, newg: false, gname: '', att: false, sel: new Set(), micErr: false, dial: '', dialMsg: '', myph: null, myphErr: false, editPh: '', phErr: false };
const t = (k) => (T[S ? S.lang : 'ru'][k]) || k;

function h(tag, props, ...kids) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(props || {})) {
    if (v === false || v == null) continue;
    if (k === 'class') e.className = v;
    else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else if (k === 'value') e.value = v;
    else e.setAttribute(k, v === true ? '' : v);
  }
  for (const c of kids.flat(Infinity)) if (c != null && c !== false) e.append(c && c.nodeType ? c : document.createTextNode(String(c)));
  return e;
}
const btn = (label, kind, onclick, o = {}) => h('button', { class: 'btn ' + kind + (o.cls ? ' ' + o.cls : ''), onclick, disabled: o.disabled, title: o.title }, label);
/** Кнопка-картинка. Имя с «*» — надпись на картинке, берётся по языку. */
const art = (name, label, cls) => h('img', { class: cls, src: 'btn/' + name.replace('*', '_' + (S ? S.lang : 'ru')) + '.webp', alt: label, decoding: 'sync', draggable: 'false' });
const pic = (name, label, onclick, o = {}) => h('button', { class: 'pic ' + (o.cls || ''), onclick, disabled: o.disabled, title: label, 'aria-label': label }, art(name, label));
const CALLPIC = { a: ['call_s', 'pcall'], w: ['mic', 'pmic'], v: ['cam', 'pcam'] };
const callPic = (m, onclick, o) => pic(CALLPIC[m][0], t(CALLPIC[m][1]), onclick, o);
const cmd = (n, a) => window.api.cmd(n, a || {});
const isG = (key) => key.startsWith('g:');
const groupBy = (key) => S.groups.find((g) => 'g:' + g.id === key) || null;
const contact = (addr) => S.contacts.find((x) => x.addr === addr) || null;
const nameOf = (key) => { if (isG(key)) { const g = groupBy(key); return '👥 ' + (g ? g.name : '?'); } const c = contact(key); if (c) return c.name; const p = S.peers.find((x) => x.addr === key); return p ? p.name : S.names[key] || '?'; };
/** Связь с адресом: { id, reach } — напрямую или через сеть; null — не в сети. */
const linkTo = (addr) => { const c = contact(addr); if (c) return c.id ? { id: c.id, reach: c.reach } : null; const p = S.peers.find((x) => x.addr === addr && x.connected); if (p) return { id: p.id, reach: p.reach || 0 };
  for (const g of S.groups) { const m = g.members.find((x) => x.addr === addr && !x.me); if (m && m.reach >= 0) return { id: 'm:' + addr, reach: m.reach }; } return null; };      // участник группы, которого нет в контактах
const fmtTime = (ts) => new Date(ts).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
const fmtDate = (ts) => new Date(ts).toLocaleString([], { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });
const badge = (key) => (S.unread[key] ? h('span', { class: 'badge' }, S.unread[key]) : null);
const sizeOf = (n) => (n > 1048576 ? (n / 1048576).toFixed(1) + ' MB' : Math.max(1, Math.round(n / 1024)) + ' KB');
function avatar(addr, name, cls) { const x = photos[addr]; return x ? h('img', { class: 'avatar ' + (cls || ''), src: x, alt: '' }) : h('div', { class: 'avatar ' + (cls || '') }, (name || '?').slice(0, 1).toUpperCase()); }
function openChat(key) { ui.chat = key; ui.draft = ''; ui.re = null; ui.mm = 0; ui.sOn = false; ui.sq = ''; ui.shits = []; ui.hit = 0; ui.jump = 0; ui.menu = ui.att = false; cmd('read', { key }); render(); const d = document.getElementById('draft'); if (d) d.focus(); }

/* ---------- вид ---------- */
function banner() {
  return h('div', { id: 'banner' },
    h('div', { class: 'top' }, h('img', { class: 'logo', src: 'logo.png', alt: 'Panacea Universal' }), h('div', { class: 'mid' }, h('img', { class: 'art', src: 'banner.jpg', alt: 'Talk Wi-Fi' }))),
    S.started && !S.locked ? meBar() : null, S.started && !S.locked ? linkBar() : null,
    h('div', { class: 'strip' }, h('div', { class: 'tag' }, t('tagline')), h('button', { class: 'lang', onclick: () => cmd('lang', { lang: S.lang === 'ru' ? 'en' : 'ru' }) }, S.lang === 'ru' ? 'EN' : 'RU')));
}
/** Полоса на всю ширину: каким путём мы связаны. В разговоре и в открытой переписке — путь до этого человека, иначе — общая картина (нажмите — путь до каждого). */
function linkBar() {
  const c = call, some = c ? (c.gid ? [...new Set([...c.peers.keys(), ...c.vparts])] : [c.addr]) : ui.chat && !isG(ui.chat) ? [ui.chat] : null, P = S.paths || {};
  if (some && some.length) return h('div', { class: 'links' }, some.slice(0, 3).map(linkRow), some.length > 3 ? h('div', { class: 'lcap' }, '＋' + (some.length - 3)) : null);
  const all = Object.values(P), near = all.filter((p) => p.r === 0).length, N0 = S.net || {}, N = { ...N0, k: N0.k || (near ? 'net' : '') }, hop = all.filter((p) => p.r > 0 && p.r < WAN - 1), net = all.filter((p) => p.r >= WAN - 1).length;
  const cell = (cls, ic, a, b) => h('div', { class: 'lcell ' + cls }, h('span', { class: 'lic' }, ic), h('div', null, h('b', null, a), h('small', null, b)));
  return h('div', { class: 'links click', title: t('lkMore'), onclick: () => { ui.links = !ui.links; render(); } }, h('div', { class: 'lcells' },
    cell(N.k ? 'ok' : 'no', N.k === 'cable' ? '🔌' : '📶', (N.k === 'cable' ? t('lkCable') : N.k === 'net' ? t('lkNet') : 'Wi‑Fi') + ': ' + (N.k ? t('lkNear') + ' ' + near : t('lkNone')), !N.k ? t('lkNoLan') : N.gw ? '🛜 ' + t('lkRouter') + ' ' + N.gw : N.known ? t('lkNoRouter') : t('lkDirect')),
    cell(hop.length ? 'hop' : 'off', '🔁', t('lkRelay') + ': ' + (hop.length || t('lkNone')), hop.length ? t('lkVia') + ' ' + [...new Set(hop.map((p) => p.via))].join(', ') : t('lkNoRelay')),
    cell(N.inet === 'own' ? 'net' : N.inet === 'gw' ? 'hop' : 'no', '🌐', t('lkInet') + ': ' + (N.inet === 'own' || N.inet === 'gw' ? net : t('lkNone')), N.inet === 'own' ? t('lkOwn') : N.inet === 'gw' ? t('lkVia') + ' ' + N.gwn : t(N.inet === 'off' ? 'lkOff' : 'lkNoInet'))),
    ui.links ? h('div', { class: 'lall' }, Object.keys(P).length ? Object.keys(P).slice(0, 12).map(linkRow) : h('div', { class: 'lcap' }, t('lkNobody'))) : null);
}
/** Одна строка схемы: Вы — роутер — человек. */
function linkRow(a) {
  const p = (S.paths || {})[a], me = h('span', { class: 'ln' }, '💻 ' + t('lkYou')), him = h('span', { class: 'ln' }, '👤 ' + nameOf(a)), chip = (x, c2) => h('span', { class: 'ln ' + c2 }, x), wire = (c2, x) => h('span', { class: 'lw ' + c2 }, x ? h('i', null, x) : null), row = (c2, cap, ...k) => h('div', { class: 'lrow ' + c2, 'data-k': c2 }, h('div', { class: 'lpath' }, me, ...k, him), h('div', { class: 'lcap' }, cap));
  if (!p) return row('off', t('lkOffl'), wire('off', '✖'));
  if (p.r === WAN) return row('net', t('lkCapInet'), wire('net'), chip('🌐 ' + t('lkInet'), 'net'), wire('net'));
  if (p.r === WAN - 1) return row('hop', t('lkCapGw') + ' ' + p.via, wire('ok'), chip('🔁 ' + p.via, 'hop'), wire('net'), chip('🌐', 'net'), wire('net'));
  if (p.r > 0) return row('hop', t('lkCapRelay') + ' ' + p.via + (p.h > 1 ? ' ＋' + (p.h - 1) : ''), wire('ok'), chip('🔁 ' + p.via, 'hop'), ...(p.h > 1 ? [wire('hop'), chip('🔁 ×' + (p.h - 1), 'hop')] : []), wire('hop'));
  const m = p.m === 'cable' ? t('lkCable') : p.m === 'net' ? '' : 'Wi‑Fi';
  if (p.k === 'router') return row('ok', p.ap ? t('lkCapAp') + ' ' + p.ap : t('lkCapRouter') + ' ' + p.gw, wire('ok', m), chip('🛜 ' + (p.ap || t('lkRouter')), 'ok'), wire('ok'));
  return row('ok', p.k === 'ap' ? t('lkCapHis') : p.k === 'own' ? t('lkCapOwn') : t('lkCapLan'), wire('ok', m || t('lkDirect')));
}
/** Под торговой маркой: поиск по номеру (или имени) и профиль — аватарка с ником. */
function meBar() {
  const q = ui.find.trim().toLowerCase(), dg = q.replace(/\D/g, ''), hits = q ? S.contacts.filter((c) => c.name.toLowerCase().includes(q) || (dg.length > 2 && (c.phone || '').replace(/\D/g, '').includes(dg.replace(/^0+/, '')))).slice(0, 6) : [];
  return h('div', { class: 'mebar' }, h('div', { class: 'find' }, h('input', { type: 'text', id: 'find', maxlength: 60, placeholder: '🔍 ' + t('findAll'), value: ui.find, oninput: (e) => { ui.find = e.target.value; ui.findMsg = ''; findMsgs(ui.find, ''); render(); }, onkeydown: (e) => { if (e.key === 'Enter') findNumber(); if (e.key === 'Escape') { ui.find = ''; ui.findMsg = ''; render(); } } }),
    btn(t('findGo'), 'green', findNumber, { cls: 'small' }),
    hits.length || ui.findMsg || (q.length > 1 && ui.mhits.length) ? h('div', { class: 'found' }, q.length > 1 && ui.mhits.length ? [h('div', { class: 'note' }, '💬 ' + t('fHits') + ': ' + ui.mhits.length), ui.mhits.slice(0, 30).map((m) => h('div', { class: 'card click mhit', onclick: () => { ui.find = ''; ui.mhits = []; openChat(m.key); ui.hit = m.t; jumpTo(m.key, { t: m.t }); } }, h('div', { class: 'grow', style: 'min-width:0' }, h('div', { class: 'nm' }, nameOf(m.key)), h('div', { class: 'sub last' }, (m.m ? t('you') + ': ' : '') + m.x + (m.tx ? ' · ' + m.tx : ''))), h('div', { class: 'when' }, dayOf(m.t) === dayOf(Date.now()) ? fmtTime(m.t) : dayName(m.t))))] : null, hits.map((c) => h('div', { class: 'card click', onclick: () => { ui.find = ''; openChat(c.addr); } }, face(c.addr, c.name, c.online), h('div', { class: 'grow' }, h('div', { class: 'nm' }, c.name), h('div', { class: 'sub' }, c.phone || reachText(c))))), ui.findMsg ? h('p', { class: 'note', id: 'findMsg' }, ui.findMsg) : null) : null),
    h('button', { class: 'me', id: 'me', title: t('prof'), onclick: () => { ui.prof = true; ui.profNick = S.nick; ui.profPh = S.phone; ui.phErr = false; render(); } }, avatar(S.me, S.nick), h('span', { class: 'nm' }, S.nick), h('span', null, '✏')));
}
async function findNumber() {
  if (!ui.find.trim()) return; if (/[^\d\s+()-]/.test(ui.find)) { ui.findMsg = ui.mhits.length || S.contacts.some((c) => c.name.toLowerCase().includes(ui.find.trim().toLowerCase())) ? '' : t('fNone'); render(); return; } const r = await cmd('dial', { text: ui.find, mode: '' }); ui.findMsg = '';
  if (r && r.addr) { ui.find = ''; openChat(r.addr); return; } if (r && r.err) ui.findMsg = t('d' + r.err); else if (r && r.wait) { ui.findMsg = '🔎 ' + t('dwait') + ' ' + r.wait + '. ' + t('findW'); ui.find = ''; }
  render();
}
/** Картинка сжимается прямо здесь: квадрат 192×192 не больше 12 КБ, чтобы быстро доходила и через ретранслятор. */
async function setMyAvatar(file) {
  try {
    const b = await createImageBitmap(file), n = Math.min(b.width, b.height), cv = h('canvas', { width: 192, height: 192 }), g = cv.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, 192, 192); g.imageSmoothingQuality = 'high'; g.drawImage(b, (b.width - n) / 2, (b.height - n) / 2, n, n, 0, 0, 192, 192);
    for (let q = 0.9; q > 0.1; q -= 0.1) { const u = cv.toDataURL('image/jpeg', q); if (u.length < 16000) { await cmd('setMyAvatar', { data: u }); return; } }
  } catch (e) { ui.profErr = true; render(); }
}
function loginView() {
  const inp = h('input', { type: 'text', id: 'nick', class: 'grow', maxlength: 20, placeholder: t('nick'), value: S.nick, onkeydown: (e) => { if (e.key === 'Enter') go(); } });
  const go = () => { if (inp.value.trim()) cmd('start', { nick: inp.value }); };
  return h('div', { class: 'body' }, h('h3', null, t('nick')), h('div', { class: 'row' }, inp, btn(t('go'), 'green', go)),
    h('p', { class: 'note' }, t('firewall')), h('p', { class: 'note' }, t('trayinfo')));
}
const ICONS = { a: '📞', w: '🎙', v: '🎥' };
function callButtons(addr, link, name) {
  return [rcAccess(addr) ? btn('🖱 ' + t('rcCtl'), 'green', (e) => { e.stopPropagation(); rcStart(addr, name); }, { cls: 'small', disabled: !link || !!call }) : null, ...['a', 'w', 'v'].map((m) => callPic(m, (e) => { e.stopPropagation(); if (link) ring(addr, link.id, name, m); }, { disabled: !link || !!call || (m === 'v' && isFar(addr)) }))];
}
function tabsBar() {
  const un = Object.keys(S.unread).length;
  return h('div', { class: 'tabs' }, [['chats', 'tab_near'], ['contacts', 'tab_con'], ['calls', 'tab_calls'], ['more', 'tab_more']].map(([ic, k], i) =>
    h('div', { class: 'tab' }, pic(ic + '*' + (ui.tab === i ? '_on' : ''), t(k), () => { ui.tab = i; render(); }), i === 0 && un ? h('span', { class: 'badge' }, un) : null)));
}
const dayOf = (ts) => new Date(ts).toDateString();
const dayName = (ts) => (dayOf(ts) === dayOf(Date.now()) ? t('today') : dayOf(ts) === dayOf(Date.now() - 864e5) ? t('yday') : new Date(ts).toLocaleDateString([], { day: '2-digit', month: '2-digit', year: 'numeric' }));
const face = (addr, name, on, cls) => h('div', { class: 'face' }, avatar(addr, name, cls), h('i', { class: 'dot' + (on ? ' on' : '') }));
const byOnline = (a, b) => b.online - a.online || a.name.localeCompare(b.name);
/** Главный экран: все контакты (кто в сети — первыми), новые люди рядом, чаты и группы с последним сообщением. */
/** Ход подключения: что делается сейчас, сколько прошло и что проверить, если долго. Пусто — всё соединено. */
let linkFrom = 0;
function linkStep() {
  const near = S.peers.filter((p) => !p.connected && !p.addr && !p.of).map((p) => p.name), on = S.peers.some((p) => p.connected);
  if (on && !near.length && !S.verify) return null; if (S.verify) return [t('cs_code'), 0]; if (near.length) return [t('cs_near') + ': ' + near.join(', ') + '…', 1];
  return [t(S.direct && S.directSt === 'find' ? 'cs_find' : S.direct && S.directSt === 'in' ? 'cs_in0' : 'cs_look'), 1];
}
function linkText(q) { const s = Math.floor((Date.now() - linkFrom) / 1000); return [q[0] + ' · ' + s + ' ' + t('cs_sec'), q[1] ? t(s < 120 ? 'cs_tip' : 'cs_long') : '']; }
function stepBar() { const q = linkStep(); if (!q) { linkFrom = 0; return null; } if (!linkFrom) linkFrom = Date.now(); const [a, b] = linkText(q); return h('div', { class: 'card', id: 'stepBar' }, h('div', { class: 'grow' }, h('b', { id: 'lkA' }, a), q[1] ? h('div', { class: 'runbar' }, h('i', {})) : null, h('div', { class: 'note', id: 'lkB' }, b))); }
setInterval(() => { const a = document.getElementById('lkA'), q = a && S && linkStep(); if (!q) return; const x = linkText(q); a.textContent = x[0]; document.getElementById('lkB').textContent = x[1]; }, 1000);

function nearTab() {
  const news = S.peers.filter((p) => !p.isContact && (p.connected || !S.contacts.some((c) => c.name === p.name))), groups = S.groups.filter((g) => !g.tmp), last = (k) => (S.chats[k] || []).at(-1);
  const rows = [...new Set([...Object.keys(S.chats).filter((k) => S.chats[k].length && !(isG(k) && !groups.some((g) => 'g:' + g.id === k))), ...groups.map((g) => 'g:' + g.id)])].sort((a, b) => ((last(b) || {}).t || 0) - ((last(a) || {}).t || 0));
  const row = (k) => {
    const m = last(k), g = isG(k) ? groupBy(k) : null, link = g ? null : linkTo(k), on = g ? g.members.some((x) => !x.me && x.reach >= 0) : !!link;
    return h('div', { class: 'card click chatrow', 'data-key': k, onclick: () => openChat(k) }, g ? h('div', { class: 'face' }, h('div', { class: 'avatar' }, '👥'), h('i', { class: 'dot' + (on ? ' on' : '') })) : face(k, nameOf(k), on),
      h('div', { class: 'grow', style: 'min-width:0' }, h('div', { class: 'nm' }, g ? g.name : nameOf(k)), h('div', { class: 'sub last' + (typingText(k) ? ' typing' : '') }, typingText(k) ? typingText(k) : m ? (m.m ? (m.s ? MARK[m.s].trim() + ' ' : '') + t('you') + ': ' : '') + plain(m) : g ? g.members.map((x) => x.name).join(', ') : '')),
      h('div', { class: 'when' }, m ? (dayOf(m.t) === dayOf(Date.now()) ? fmtTime(m.t) : dayName(m.t)) : '', badge(k)),
      g ? callPic('a', (e) => { e.stopPropagation(); ringGroup(g.id, 'a'); }, { disabled: !on || !!call }) : callPic('a', (e) => { e.stopPropagation(); const l = linkTo(k); if (l) ring(k, l.id, nameOf(k), 'a'); }, { disabled: !link || !!call }));
  };
  return h('div', { class: 'scroll', id: 'scroll' },
    S.contacts.length ? [h('h3', null, `👤 ${t('conOn')} ${S.contacts.filter((c) => c.online).length} ${t('of')} ${S.contacts.length}`),
      h('div', { class: 'strip2', id: 'strip2' }, S.contacts.slice().sort(byOnline).map((c) => h('div', { class: 'who' + (c.online ? '' : ' away'), title: c.name + ' · ' + reachText(c), onclick: () => openChat(c.addr) }, face(c.addr, c.name, c.online, 'mid'), h('span', null, c.name), badge(c.addr))))] : h('p', null, t('nocon')),
    news.length ? [h('h3', null, '📡 ' + t('nearNew')), news.map((p) => h('div', { class: 'card' }, art('device*', '', 'dev'),
      h('div', { class: 'grow click', onclick: () => { if (p.connected && p.addr) openChat(p.addr); } }, h('div', { class: 'nm' }, p.name), h('div', { class: 'sub' }, p.connected ? t('on') : t('search'))), badge(p.addr),
      p.connected && p.addr ? pic('addc_s', t('tocon'), () => cmd('addContactNearby', { id: p.id })) : null,
      callButtons(p.addr, p.connected ? { id: p.id, reach: p.reach || 0 } : null, p.name)))] : null,
    h('div', { class: 'row', style: 'margin-top:8px' }, h('h3', { class: 'grow' }, '💬 ' + t('chats')), pic('neww*', t('newg'), () => { ui.newg = true; ui.gname = ''; ui.sel = new Set(); render(); })),
    rows.length ? rows.map(row) : h('p', { class: 'note' }, t('nochats')));
}
/** Текст без длинной ссылки — для списка чатов и самой переписки. */
/** Ссылка на сервер «Штурма» в сообщении. */
const STORM = /talkwifi:\/\/storm\?h=([^&\s]{1,200})&g=([a-z0-9]{4,20})/, stormLink = (x) => { const m = STORM.exec(x || ''); if (!m) return null; try { return { h: decodeURIComponent(m[1]), g: m[2] }; } catch (e) { return null; } };
const plain = (m) => (stormLink(m.x) ? m.x.replace(STORM, '').replace(/Войти в игру:\s*$/, '').trim() : m.g ? m.x.replace(m.g.raw, '📍 ' + t('place')) : m.x);
const placeCard = (g) => h('div', { class: 'place' }, h('div', null, g.lat.toFixed(6) + ', ' + g.lon.toFixed(6) + (g.acc ? ' · ' + t('plAcc') + ' ' + g.acc : '')), btn(t('plOpen'), 'green', () => cmd('openMap', { lat: g.lat, lon: g.lon }), { cls: 'small' }));
/** 📍 Определить место, показать его и отправить только после подтверждения. */
async function sharePlace(key) {
  let open = true; const box = h('div', { class: 'overlay', id: 'placeLayer' }), close = () => { open = false; box.remove(); }, show = (body, ...b) => box.replaceChildren(h('div', { class: 'dlg' }, h('h2', null, '📍 ' + t('place')), body, h('div', { class: 'btns' }, btn(t('cancel'), 'light', close), b)));
  show(h('p', null, '⏳ ' + t('plWait'))); document.body.append(box); const r = (await cmd('locate')) || { err: 'unknown' }; if (!open) return;
  if (r.err) { show(h('p', null, t(r.err === 'denied' ? 'plOff' : 'plNo')), btn(t('plSet'), 'orange', () => cmd('locSettings'))); return; }
  show(h('div', null, placeCard({ lat: r.lat, lon: r.lon, acc: Math.round(r.acc) }), r.acc > 200 || !r.acc ? h('p', { class: 'note', style: 'color:#b00020' }, t('plRough')) : null), btn(t('send'), 'green', () => { close(); cmd('sendPlace', { key, lat: r.lat, lon: r.lon, acc: r.acc }); }));
}
/** 📷 Снимок камерой компьютера. Отправляется то, что отдала камера, без пережатия. */
async function takeShot(key) {
  let st, blob = null; const v = h('video', { autoplay: true, playsinline: true }), box = h('div', { class: 'overlay', id: 'shotLayer' }), close = () => { if (st) st.getTracks().forEach((x) => x.stop()); box.remove(); };
  try { st = await navigator.mediaDevices.getUserMedia({ video: { width: { ideal: 4096 }, height: { ideal: 2160 } } }); } catch (e) { box.append(dialog('📷', h('p', null, t('camNo')), [btn(t('ok'), 'green', close)]).firstChild); document.body.append(box); return; }
  v.muted = true; v.srcObject = st; const live = () => { blob = null; box.replaceChildren(h('div', { class: 'dlg shot' }, v, h('div', { class: 'btns' }, btn(t('cancel'), 'light', close), btn('📷 ' + t('shot'), 'green', snap)))); v.play().catch(() => {}); };
  const snap = async () => {
    try { blob = await new ImageCapture(st.getVideoTracks()[0]).takePhoto(); if (!/^image\/(jpeg|png)$/.test(blob.type)) blob = null; } catch (e) { blob = null; }
    if (!blob) { const c = h('canvas', { width: v.videoWidth, height: v.videoHeight }); c.getContext('2d').drawImage(v, 0, 0); blob = await new Promise((r) => c.toBlob(r, 'image/png')); }      // без потерь
    const img = h('canvas'), b = await createImageBitmap(blob); img.width = b.width; img.height = b.height; img.getContext('2d').drawImage(b, 0, 0);
    box.replaceChildren(h('div', { class: 'dlg shot' }, img, h('div', { class: 'btns' }, btn(t('cancel'), 'light', close), btn('↩ ' + t('again'), 'orange', live), btn(t('send'), 'green', async () => { const d = new Uint8Array(await blob.arrayBuffer()); close(); cmd('sendShot', { key, data: d, ext: blob.type === 'image/png' ? 'png' : 'jpg' }); }))));
  };
  document.body.append(box); live();
}
const reachText = (c) => (c.reach === 0 ? t('direct') : c.reach === WAN ? '🌐 ' + t('viaInet') : c.reach === WAN - 1 ? '🌐 ' + t('viaGw') : c.reach > 0 ? t('via') + ' ' + c.reach : t('offl'));
function contactsTab() {
  return h('div', { class: 'scroll', id: 'scroll' },
    h('div', { class: 'row' }, h('h3', { class: 'grow' }, `${t('conOn')} ${S.contacts.filter((c) => c.online).length} ${t('of')} ${S.contacts.length}`), pic('addc*', t('addc'), () => { ui.add = true; ui.paste = ''; ui.addErr = false; cmd('qrShow', { fresh: true }); render(); })),
    S.contacts.length ? S.contacts.slice().sort(byOnline).map((c) => h('div', { class: 'card click', 'data-key': c.addr, onclick: () => openChat(c.addr) },
      face(c.addr, c.name, c.online), h('div', { class: 'grow' }, h('div', { class: 'nm' }, c.name), h('div', { class: 'sub' }, (c.phone ? c.phone + ' · ' : '') + reachText(c))), badge(c.addr),
      callButtons(c.addr, linkTo(c.addr), c.name), btn('✏', 'light', (e) => { e.stopPropagation(); ui.edit = c.addr; ui.editName = c.name; ui.editPh = c.phone; ui.phErr = false; render(); }, { cls: 'small' }))) : h('p', null, t('nocon')));
}
/** Набор номера: контакту звоним сразу, незнакомого сначала находим. */
async function dialNumber(mode) {
  const r = await cmd('dial', { text: ui.dial, mode }); ui.dialMsg = '';
  if (r && r.err) ui.dialMsg = t('d' + r.err); else if (r && r.addr) { const l = linkTo(r.addr); if (l) { ui.dial = ''; ring(r.addr, l.id, nameOf(r.addr), mode === 'v' && isFar(r.addr) ? 'a' : mode); } else { ui.dialMsg = t('doff'); openChat(r.addr); return; } } else if (r && r.wait) ui.dial = '';
  render();
}
function dialBox() {
  return h('div', { class: 'card', style: 'display:block' }, h('h3', null, '🔢 ' + t('dialT')), h('div', { class: 'row' }, h('input', { type: 'tel', id: 'dial', class: 'grow', maxlength: 24, placeholder: t('dialH'), value: ui.dial, oninput: (e) => { ui.dial = e.target.value; }, onkeydown: (e) => { if (e.key === 'Enter') dialNumber('a'); } }),
    ['a', 'w', 'v'].map((m) => (m === 'a' ? pic('call*', t('pcall'), () => dialNumber(m), { disabled: !!call, cls: 'mid' }) : callPic(m, () => dialNumber(m), { disabled: !!call, cls: 'mid' })))), ui.dialMsg ? h('p', { class: 'note', style: 'color:#b00020;font-weight:700' }, ui.dialMsg) : null,
    S.look.map((p) => h('div', { class: 'row' }, h('span', { class: 'grow note' }, '🔎 ' + t('dwait') + ' ' + p), btn('✖', 'light', () => cmd('lookEnd', { ph: p }), { cls: 'small' }))), S.look.length ? h('p', { class: 'note' }, t('dwait2')) : null);
}
function callsTab() {
  const arrow = { out: '↗', in: '↙', miss: '✖' };
  return h('div', { class: 'scroll', id: 'scroll' }, dialBox(), S.calls.length ? S.calls.map((r) => h('div', { class: 'card' },
    h('div', { class: 'arrow ' + r.dir }, arrow[r.dir] || ''), h('div', { class: 'grow' }, h('div', { class: 'nm' }, (contact(r.key) ? contact(r.key).name : r.name) + (r.mode === 'a' ? '' : ' ' + ICONS[r.mode])),
      h('div', { class: 'sub' }, fmtDate(r.t) + (r.dur ? ' · ' + Math.floor(r.dur / 60) + ':' + String(r.dur % 60).padStart(2, '0') : ''))), pic('delete_s', t('pdel'), () => cmd('deleteCall', { t: r.t })))) : h('p', null, t('nocalls')),
  S.calls.length ? btn(t('clearcalls'), 'light', () => cmd('clearCalls')) : null);
}
const check = (label, on, f) => h('label', { class: 'row' }, h('input', { type: 'checkbox', checked: on, onchange: (e) => f(e.target.checked) }), h('b', null, label));
function moreTab() {
  const u = S.update || { s: 'dev' };
  const status = { checking: t('upd_checking'), none: t('upd_none'), downloading: t('upd_down') + ' ' + (u.newVersion || '') + ': ' + (u.pct || 0) + '%', ready: t('upd_ready'), portable: t('upd_portable'), dev: t('upd_dev'), error: t('upd_err') + ' ' + (u.err || '') }[u.s] || '';
  return h('div', { class: 'scroll', id: 'scroll' }, h('div', { class: 'card', style: 'display:block' },
    h('h3', null, t('upd_title')), h('p', { class: 'note' }, t('upd_ver') + ': ' + (S.version || '')), status ? h('p', { class: 'note' }, status) : null,
    btn('🔄 ' + (u.s === 'ready' ? t('upd_restart') : t('upd_btn')), 'green', () => cmd('updateApp'), { cls: 'big', disabled: ['checking', 'downloading', 'dev'].includes(u.s) }),
    h('hr'), h('h3', null, '📱 ' + t('myph')), h('div', { class: 'row' }, h('input', { type: 'tel', id: 'myph', class: 'grow', maxlength: 24, placeholder: t('dialH'), value: ui.myph === null ? S.phone : ui.myph, oninput: (e) => { ui.myph = e.target.value; } }), btn(t('save'), 'green', async () => { ui.myphErr = !(await cmd('setPhone', { text: ui.myph === null ? S.phone : ui.myph })); if (!ui.myphErr) ui.myph = null; render(); }, { cls: 'small' })), ui.myphErr ? h('p', { class: 'note', style: 'color:#b00020' }, t('dbad')) : null, h('p', { class: 'note' }, t('myphinfo')),
    rcSettings(), lookSettings(),
    h('hr'), check(t('auto'), S.autostart, (on) => cmd('autostart', { on })), check(t('nosleep'), S.noSleep, (on) => cmd('noSleep', { on })), h('p', { class: 'note' }, t('trayinfo')),
    check(t('inet'), S.inet, (on) => cmd('inet', { on })), h('p', { class: 'note' }, t('inetinfo')), S.inet ? h('p', { class: 'note', id: 'inetState' }, S.inetUp ? t('inet_on') : t('inet_off')) : null, S.inet ? check(t('srvv'), S.srvv, (on) => cmd('srvv', { on })) : null, S.inet ? h('p', { class: 'note' }, t('srvvTip')) : null,
    check(t('direct'), S.direct, (on) => cmd('direct', { on })), S.direct ? h('p', { class: 'note', id: 'directSt' }, t('dr_' + S.directSt)) : null, h('p', { class: 'note' }, t('directTip')),
    check(t('relay'), S.relay, (on) => cmd('relay', { on })), h('p', { class: 'note' }, t('relayinfo') + ' ' + t('relayed') + ': ' + S.relayKb), btn(t('openf'), 'light', () => cmd('openFolder')),
    h('hr'), h('p', { class: 'note' }, t('privnote')), h('p', { class: 'note' }, S.encrypted ? t('encOn') : t('encOff')),
    h('p', { class: 'note' }, t('fp') + ': ' + S.fp), h('h3', null, t('trusted')),
    S.trusted.length ? S.trusted.map((x) => h('div', { class: 'row' }, h('span', { class: 'grow note' }, x.nick + ' · ' + x.fp), pic('delete_s', t('pdel'), () => cmd('forgetTrust', { nick: x.nick })))) : h('p', { class: 'note' }, t('none')),
    h('div', { class: 'row', style: 'margin-top:10px' }, btn(t('clear'), 'light', () => { ui.confirmClear = true; render(); }), btn(t('quit'), 'red', () => { if (call) endCall(true); cmd('stop'); }))));
}
/** «45,2 МБ» — с десятыми, чтобы было видно, что передача идёт. */
function mb(n) { const u = S.lang === 'en' ? ['KB', 'MB', 'GB'] : ['КБ', 'МБ', 'ГБ'], g = n >= 1073741824 ? 2 : n >= 1048576 ? 1 : 0, v = n / 1024 ** (g + 1); return v.toLocaleString(S.lang === 'en' ? 'en' : 'ru', { minimumFractionDigits: g ? g : 0, maximumFractionDigits: g ? g : 0 }) + ' ' + u[g]; }
function leftText(s) { s = Math.ceil(s); return s >= 3600 ? Math.floor(s / 3600) + ' ' + t('f_h') + ' ' + Math.floor(s % 3600 / 60) + ' ' + t('f_m') : s >= 60 ? Math.floor(s / 60) + ' ' + t('f_m') + ' ' + s % 60 + ' ' + t('f_s') : s + ' ' + t('f_s'); }
/** Ход передачи файла: сколько мегабайт, процентов, скорость и сколько осталось. who — показать, кому или от кого. */
function fileBar(p, who) {
  const a = p.st === 'ask' ? mb(p.size) + ' · ⏳ ' + t('f_ask') : mb(p.got) + ' ' + t('f_of') + ' ' + mb(p.size) + ' · ' + p.pct + '%' + (p.st !== 'go' ? ' · ⏸ ' + t('f_' + p.st) : p.bps ? ' · ' + mb(p.bps) + '/' + t('f_s') + ' · ' + t('f_left') + ' ' + leftText((p.size - p.got) / p.bps) : ' · ' + t('f_start'));
  return h('div', { class: 'card fbar' + (who ? ' click' : ''), onclick: who ? () => openChat(p.addr) : null }, h('div', { class: 'grow', style: 'min-width:0' }, h('b', { class: 'fn' }, (p.mine ? '📤 ' + t('f_out') : '📥 ' + t('f_in')) + (who ? ' ' + t(p.mine ? 'f_to' : 'f_from') + ' ' + nameOf(p.addr) : '') + ': ' + p.name), h('div', { class: 'fbl' }, h('i', { style: 'width:' + p.pct + '%' })), h('div', { class: 'ft' }, a)),
    btn('✖', 'light', (e) => { if (e) e.stopPropagation(); cmd('fileCancel', { key: p.key }); }, { cls: 'small', title: t('f_cancel') }));
}
/** Файл тащат мышью: подсказка поверх окна и отправка тому, на кого навели, или в открытую переписку. */
const canSend = (key) => isG(key) ? !!groupBy(key) : !!linkTo(key) || !!((contact(key) || {}).later);
const dropKey = (e) => { if (ui.chat) return ui.chat; const r = e.target && e.target.closest && e.target.closest('[data-key]'); return r ? r.dataset.key : ''; };
let dropOff = 0;
function dropShow(key) {
  let d = document.getElementById('dropL'); if (key === null) { if (d) d.remove(); return; } const s = !key ? '📎 ' + t('dropNo') : canSend(key) ? '📥 ' + t('dropT') + ': ' + nameOf(key) : '⛔ ' + t('dropOff') + ': ' + nameOf(key);
  if (!d) { d = document.createElement('div'); d.id = 'dropL'; d.append(document.createElement('b')); document.body.append(d); } d.className = key && canSend(key) ? 'yes' : ''; d.firstChild.textContent = s;
}
function toast(x) { ui.toast = x; clearTimeout(ui.toastT); ui.toastT = setTimeout(() => { ui.toast = ''; render(); }, 6000); render(); }
function dragOver(e) { if (!S || !S.started || S.locked || !e.dataTransfer || ![...e.dataTransfer.types].includes('Files')) return; e.preventDefault(); const k = dropKey(e); e.dataTransfer.dropEffect = k && canSend(k) ? 'copy' : 'none'; dropShow(k); clearTimeout(dropOff); dropOff = setTimeout(() => dropShow(null), 900); }
async function dropFiles(e) {
  if (!S || !e.dataTransfer || ![...e.dataTransfer.types].includes('Files')) return; e.preventDefault(); clearTimeout(dropOff); dropShow(null); if (!S.started || S.locked) return;
  const k = dropKey(e), l = [...e.dataTransfer.files]; if (!k) { toast('📎 ' + t('dropNo')); return; } if (!canSend(k)) { toast('⛔ ' + t('dropOff')); return; } if (!l.length) { toast('📎 ' + t('dropEmpty')); return; }
  if (ui.chat !== k) openChat(k); if (!await window.api.drop(k, ...l)) toast('⚠ ' + t('dropEmpty'));
}
if (document.addEventListener) { document.addEventListener('dragenter', dragOver); document.addEventListener('dragover', dragOver); document.addEventListener('drop', dropFiles); }
const MARK = { ok: ' ✓', wait: ' ⏳', fail: ' ✗', read: ' ✓✓' };
function chatView() {
  const key = ui.chat, grp = isG(key) ? groupBy(key) : null, c = contact(key), link = grp ? null : linkTo(key), msgs = S.chats[key] || [];
  const online = grp ? grp.members.some((m) => !m.me && m.reach >= 0) : !!link;
  const can = !!grp || online || !!(c && c.later);
  const send = () => { const el = document.getElementById('draft'); const x = ui.draft.trim(); if (x && can) { cmd('chat', { addr: key, text: x, ...(ui.re ? { re: ui.re.t } : {}) }); ui.draft = ''; ui.re = null; if (el) el.value = ''; render(); } };
  const item = (label, kind, f) => btn(label, kind, () => { ui.menu = false; f(); render(); });
  return h('div', { class: 'body' },
    h('div', { class: 'row' }, c ? avatar(key, c.name) : null, h('div', { class: 'grow', style: 'min-width:0' }, h('h3', { class: 'nm' }, nameOf(key)), typingText(key) ? h('div', { class: 'note typing', id: 'typing' }, typingText(key)) : null, grp ? h('div', { class: 'note' }, grp.members.map((m) => m.name + (m.me || m.reach >= 0 ? ' 🟢' : '')).join(', ')) : null),
      grp ? ['a', 'w', 'v'].map((m) => callPic(m, () => ringGroup(grp.id, m), { disabled: !online || !!call })) : callButtons(key, link, nameOf(key)),
      btn('🔍', 'light', () => { ui.sOn = !ui.sOn; ui.hit = 0; render(); if (ui.sOn) document.getElementById('sq').focus(); }, { cls: 'small', title: t('findIn') }), h('div', { style: 'position:relative' }, btn('⋮', 'light', () => { ui.menu = !ui.menu; render(); }, { cls: 'small' }),
        ui.menu ? h('div', { class: 'menu' },
          !c && link ? item(t('tocon'), 'orange', () => cmd('addContactNearby', { id: link.id })) : null,
          item(grp ? t('delg') : t('delme'), 'light', () => { ui.wipe = { addr: key, both: false }; }),
          grp ? null : item(t('delboth'), 'light', () => { ui.wipe = { addr: key, both: true }; })) : null), btn('✕', 'light', () => { ui.chat = null; ui.menu = false; render(); }, { cls: 'small', id: 'chatX', title: t('cancel') })),
    ui.sOn ? chatSearch(key) : null,
    link && link.reach > 0 ? h('div', { class: 'note' }, reachText(link)) : null,
    online ? null : h('div', { class: 'note', style: 'color:#b00020;font-weight:700' }, can ? t('queued') : c ? t('nokey') : t('offline')),
    h('div', { class: 'msgs', id: 'msgs' }, (S.counts[key] || 0) > msgs.length ? btn(t('older'), 'light', () => cmd('older', { key }), { cls: 'small older' }) : null,
      msgs.map((m, i) => [!i || dayOf(m.t) !== dayOf(msgs[i - 1].t) ? h('div', { class: 'day' }, dayName(m.t)) : null,
        msgView(key, m)])),
    S.progress.filter((p) => p.addr === key || (grp && grp.members.some((m) => m.addr === p.addr))).map((p) => fileBar(p)),
    ui.re ? h('div', { class: 'rebar', id: 'rebar' }, h('div', { class: 'quote grow' }, h('b', null, ui.re.m ? t('you') : isG(key) ? ui.re.x.split(': ')[0] : nameOf(key)), h('span', null, bare(ui.re, key).slice(0, 120))), btn('✖', 'light', () => { ui.re = null; render(); }, { cls: 'small' })) : null,
    h('div', { class: 'row' }, rec && rec.key === key ? h('div', { class: 'recbar grow' + (rec.off ? ' off' : ''), id: 'recbar' }, h('b', null, '🔴 '), h('b', { id: 'recT' }, mmss((Date.now() - rec.t) / 1000)), h('span', null, rec.off ? t('recOff') : t('recNow')), h('small', null, rec.off ? '' : t('recNo'))) : [h('div', { style: 'position:relative' }, btn('📎', 'light', () => { ui.att = !ui.att; render(); }, { disabled: !can }), ui.att ? h('div', { class: 'menu up' }, btn(t('attShot'), 'light', () => { ui.att = false; render(); takeShot(key); }), btn(t('attPlace'), 'light', () => { ui.att = false; render(); sharePlace(key); }), btn(t('attFile'), 'light', () => { ui.att = false; render(); cmd('pickFile', { key }); })) : null),
      h('input', { type: 'text', id: 'draft', class: 'grow', maxlength: 2000, placeholder: t('msg'), value: ui.draft, disabled: !can,
        oninput: (e) => { const was = !ui.draft; ui.draft = e.target.value; if (ui.draft.trim()) cmd('typing', { key }); if (was !== !ui.draft) render(); }, onkeydown: (e) => { if (e.key === 'Enter' && !e.isComposing) send(); if (e.key === 'Escape' && ui.re) { ui.re = null; render(); } } })],
      ui.draft.trim() && !rec ? btn(t('send'), 'green', send, { disabled: !can }) : h('button', { class: 'btn green mic', id: 'bRec', title: t('recTip'), 'aria-label': t('recTip'), disabled: !can || !!call, onpointerdown: (e) => { e.preventDefault(); recStart(key, e); } }, '🎤')));
}
/** Важное окно должно быть видно и поверх экрана разговора. */
function topmost(d) { d.className = 'overlay over'; return d; }
function dialog(title, content, buttons) { return h('div', { class: 'overlay' }, h('div', { class: 'dlg' }, h('h2', null, title), content, h('div', { class: 'btns' }, buttons))); }
/** Выбранное фото сжимается до квадрата 256×256 прямо здесь и хранится только на этом компьютере. */
async function setPhoto(addr, file) {
  try {
    const b = await createImageBitmap(file), n = Math.min(b.width, b.height), cv = h('canvas', { width: 256, height: 256 });
    cv.getContext('2d').drawImage(b, (b.width - n) / 2, (b.height - n) / 2, n, n, 0, 0, 256, 256); await cmd('setPhoto', { addr, data: cv.toDataURL('image/jpeg', 0.85) });
  } catch (e) { /* не картинка */ }
}
function dialogs() {
  const out = [], close = (k, v) => () => { ui[k] = v; render(); };
  if (ui.wipe) { const g = isG(ui.wipe.addr); out.push(dialog(g ? t('delg') : ui.wipe.both ? t('delboth') : t('delme'), h('p', null, g ? t('dqg') : ui.wipe.both ? t('dq2') : t('dq1')),
    [btn(t('cancel'), 'light', close('wipe', null)), btn(t('yes'), 'green', () => { const w = ui.wipe; ui.wipe = null; ui.chat = null; if (g) cmd('deleteGroup', { gid: w.addr.slice(2) }); else cmd('wipe', w); render(); })])); }
  msgDialogs(out);
  if (ui.confirmClear) out.push(dialog(t('clear'), h('p', null, t('clq')), [btn(t('cancel'), 'light', close('confirmClear', false)), btn(t('yes'), 'green', () => { ui.confirmClear = false; cmd('clearAll'); render(); })]));
  if (ui.newg) {
    const c = S.contacts.map((x) => [x.addr, x.name]).concat(S.peers.filter((p) => p.connected && p.addr && !p.isContact).map((p) => [p.addr, p.name]));
    out.push(dialog(t('newg'), h('div', null, h('input', { type: 'text', id: 'gname', style: 'width:100%', maxlength: 30, placeholder: t('gname'), value: ui.gname, oninput: (e) => { ui.gname = e.target.value; } }), h('p', null, c.length ? t('pick') : t('nopick')),
      c.map(([a, n]) => h('label', { class: 'row' }, h('input', { type: 'checkbox', checked: ui.sel.has(a), onchange: (e) => { if (e.target.checked) ui.sel.add(a); else ui.sel.delete(a); } }), n))),
    [btn(t('cancel'), 'light', close('newg', false)), pic('news*', t('create'), async () => { if (!ui.gname.trim() || !ui.sel.size) return; const id = await cmd('createGroup', { name: ui.gname, sel: [...ui.sel] }); if (id) { ui.newg = false; render(); } })]));
  }
  if (ui.add) {
    const near = S.peers.filter((p) => p.connected && p.addr && !p.isContact);
    out.push(dialog(t('addc'), h('div', null, S.qr ? h('div', { style: 'text-align:center' }, h('p', { class: 'note' }, t('myqr')), h('img', { class: 'qr', src: S.qr, alt: 'QR' })) : null,
      h('p', { class: 'note' }, t('myid')), h('textarea', { class: 'idbox', readonly: true }, S.myId), btn(t('copy'), 'light', () => cmd('copyId'), { cls: 'small' }),
      h('p', null, t('pasteid')), h('textarea', { class: 'idbox grow', id: 'pasteid', value: ui.paste, oninput: async (e) => { ui.paste = e.target.value; ui.addErr = false; if (/^\s*tw1:/.test(ui.paste) && await cmd('addContactById', { text: ui.paste })) { ui.add = false; ui.paste = ''; render(); } } }),
      ui.addErr ? h('p', { style: 'color:#b00020' }, t(ui.addErr === 'empty' ? 'idEmpty' : 'bad')) : null,
      near.length ? h('div', null, h('h3', null, t('fromnear')), near.map((p) => h('div', { class: 'row' }, h('span', { class: 'grow' }, p.name), btn('＋', 'green', () => { cmd('addContactNearby', { id: p.id }); }, { cls: 'small' })))) : null),
      [btn(t('cancel'), 'light', close('add', false)),
        btn(t('add'), 'green', async () => { if (!ui.paste.trim()) { ui.addErr = 'empty'; render(); return; } ui.addErr = !(await cmd('addContactById', { text: ui.paste })); if (!ui.addErr) ui.add = false; render(); })]));
  }
  if (ui.prof) {
    const pick = h('input', { type: 'file', id: 'profPick', accept: 'image/*', style: 'display:none', onchange: (e) => { ui.profErr = false; if (e.target.files[0]) setMyAvatar(e.target.files[0]); } });
    out.push(dialog(t('prof'), h('div', null, h('div', { class: 'row' }, avatar(S.me, S.nick, 'large'), pick, btn(t('profPic'), 'light', () => pick.click()), S.myAv ? btn(t('rmphoto'), 'light', () => cmd('setMyAvatar', {})) : null), ui.profErr ? h('p', { style: 'color:#b00020' }, t('profBad')) : null,
      h('p', null, t('nick')), h('input', { type: 'text', id: 'profNick', style: 'width:100%', maxlength: 20, value: ui.profNick, oninput: (e) => { ui.profNick = e.target.value; } }),
      h('p', null, '📱 ' + t('myph')), h('input', { type: 'tel', id: 'profPh', style: 'width:100%', maxlength: 24, placeholder: t('dialH'), value: ui.profPh, oninput: (e) => { ui.profPh = e.target.value; } }), ui.phErr ? h('p', { style: 'color:#b00020' }, t('dbad')) : null,
      h('p', { class: 'note' }, t('profInfo'))),
    [btn(t('cancel'), 'light', close('prof', false)), btn(t('save'), 'green', async () => { if (!ui.profNick.trim()) return; ui.phErr = (ui.profPh || '') !== S.phone && !(await cmd('setPhone', { text: ui.profPh || '' })); await cmd('setNick', { nick: ui.profNick }); if (!ui.phErr) ui.prof = false; render(); })]));
  }
  if (ui.edit) {
    const c = contact(ui.edit);
    if (!c) ui.edit = null; else {
      const pick = h('input', { type: 'file', accept: 'image/*', style: 'display:none', onchange: (e) => { if (e.target.files[0]) setPhoto(c.addr, e.target.files[0]); } });
      out.push(dialog(t('edit'), h('div', null, h('div', { class: 'row' }, avatar(c.addr, c.name, 'large'), pick, btn(t('photo'), 'light', () => pick.click()), c.photo ? btn(t('rmphoto'), 'light', () => cmd('setPhoto', { addr: c.addr })) : null),
        h('p', null, t('name')), h('input', { type: 'text', id: 'ename', style: 'width:100%', maxlength: 30, value: ui.editName, oninput: (e) => { ui.editName = e.target.value; } }),
        h('p', null, t('phone')), h('input', { type: 'tel', id: 'eph', style: 'width:100%', maxlength: 24, placeholder: t('dialH'), value: ui.editPh, oninput: (e) => { ui.editPh = e.target.value; } }), ui.phErr ? h('p', { style: 'color:#b00020' }, t('dbad')) : null,
        h('p', { class: 'note' }, 'ID: ' + c.addr.slice(0, 16)), pic('delete*', t('delc'), () => { cmd('deleteContact', { addr: c.addr }); ui.edit = null; if (ui.chat === c.addr) ui.chat = null; render(); })),
      [btn(t('cancel'), 'light', close('edit', null)), btn(t('save'), 'green', async () => { ui.phErr = !(await cmd('renameContact', { addr: c.addr, name: ui.editName, phone: ui.editPh || '' })); if (!ui.phErr) ui.edit = null; render(); })]));
    }
  }
  if (S.offer) out.push(dialog('📎 ' + S.offer.from + ' ' + t('filein'), h('p', null, S.offer.name + ' · ' + sizeOf(S.offer.size)), [btn(t('no'), 'red', () => cmd('offer', { accept: false })), btn(t('yes'), 'green', () => cmd('offer', { accept: true }))]));
  if (S.request) out.push(dialog(t('reqT'), h('div', null, h('p', null, '«' + S.request.n + '» ' + (S.request.ph ? '(' + S.request.ph + ') ' : '') + t(S.request.found ? 'foundQ' : S.request.by ? 'byQ' : 'reqQ')), h('p', { class: 'note' }, S.request.fp)), [btn(t('no'), 'red', () => cmd('request', { accept: false })), btn(t(S.request.found && S.request.call ? 'callnow' : 'yes'), 'green', () => cmd('request', { accept: true }))]));
  if (ui.micErr) out.push(dialog('🎤', h('p', null, t('micErr')), [btn(t('ok'), 'green', close('micErr', false))]));
  if (callFail) out.push(dialog('📞 ' + callFail.name, h('p', null, t(callFail.why)), [btn(t('ok'), 'green', () => { callFail = null; render(); })]));
  const sys = out.length;                                                   // дальше — вопросы, которых ждёт другое устройство: видны и во время разговора
  if (S.alert) out.push(dialog(t('alertT'), h('p', null, '«' + S.alert + '» ' + t('alertQ')), [btn(t('cancel'), 'light', () => cmd('dismissAlert')), btn(t('retrust'), 'green', () => cmd('retrust'))]));
  if (S.verify) out.push(dialog(t('vt'), h('div', null, h('div', null, S.verify.name), S.verify.dup ? h('p', { class: 'note' }, t('vdup')) : null, h('div', null, t('vq')), h('div', { class: 'digits' }, S.verify.digits),
    h('label', null, h('input', { type: 'checkbox', checked: ui.remember, onchange: (e) => { ui.remember = e.target.checked; } }), ' ' + t('rem'))),
    [btn(t('vn'), 'red', () => cmd('verify', { accept: false })), btn(t('vy'), 'green', () => cmd('verify', { accept: true, remember: ui.remember }))]));
  rcDialogs(out);
  if (ui.rec) { const d = recDialog(); if (d) out.push(d); }
  if (ui.game) { const g = ui.game, end = (o) => () => { ui.game = null; horn(false); cmd('arena', o); render(); }, d = dialog('', h('div', { class: 'inv' }, h('div', { class: 'invi' }, '🎮'), avatar(g.addr, g.name, 'big'), h('h1', null, g.name), h('p', null, t('stormAsk')), g.sv ? h('p', { class: 'note' }, '«' + g.sv + '»') : null), [btn(t('stormYes'), 'green', end({ join: true }), { cls: 'big' }), btn(t('no'), 'red', end({ no: true }), { cls: 'big' })]); d.firstChild.classList.add('invite'); out.push(d); }
  if (incoming) out.push(dialog(t('inc_' + incoming.mode) + ': ' + incoming.name, h('p', null, incoming.gid ? t('from') + ': ' + incoming.from : '📞'), [btn(t('no'), 'red', declineCall), btn(t('yes'), 'green', acceptCall)]));
  out.slice(sys).forEach(topmost); return out;
}
/* ---------- запись экрана ---------- */
let vrec = null, recAt = 0; const clock = (ms) => { const s = Math.floor(ms / 1000), z = (n) => String(n).padStart(2, '0'); return (s >= 3600 ? Math.floor(s / 3600) + ':' : '') + z(Math.floor(s / 60) % 60) + ':' + z(s % 60); };
const recTime = () => (vrec && vrec.on ? clock(Date.now() - recAt) : '');
function recSet(s) { if (!s) return; vrec = s; recAt = Date.now() - s.t; }
const recCmd = async (o) => { recSet(await cmd('rec', o)); render(); };
const recBtn = () => btn((vrec && vrec.on ? t('recOnB') : t('recG')) + (vrec && vrec.on ? ' · ' + recTime() : ''), 'red', () => { ui.rec = true; recCmd({}); }, { cls: 'storm rec' });
function recDialog() {
  const s = vrec && vrec.set; if (!s) return ''; const pick = (k, l) => h('div', { class: 'row', style: 'flex-wrap:wrap;margin-bottom:8px' }, l.map(([v, n]) => btn(n, s[k] === v ? 'green' : 'light', () => recCmd({ c: 'set', k, v }), { cls: 'small', disabled: vrec.on && k === 'size' })));
  return dialog(t('recT'), h('div', { id: 'recBox' }, h('div', { class: 'row', style: 'margin-bottom:10px' }, btn(t('recStart'), 'red', () => recCmd({ c: 'start', ask: true }), { disabled: vrec.on || vrec.busy }), btn(t('recStop') + (vrec.on ? ' · ' + recTime() : ''), 'green', () => recCmd({ c: 'stop' }), { cls: 'rec', disabled: !vrec.on })),
    ui.recMsg ? h('p', { id: 'recMsg' }, h('b', null, ui.recMsg)) : null, h('b', null, t('recSize')), pick('size', [[480, '480p'], [720, '720p'], [1080, '1080p'], [0, t('recScr')]]), h('b', null, t('recMe')), pick('mic', [['talk', t('recMtalk')], ['all', t('recMall')], ['off', t('recMoff')]]),
    h('b', null, t('recDir')), h('p', { class: 'note', style: 'word-break:break-all;margin:2px 0 6px' }, vrec.folder), h('div', { class: 'row', style: 'flex-wrap:wrap' }, btn(t('recPick'), 'light', () => recCmd({ c: 'dir' }), { cls: 'small', disabled: vrec.on || vrec.busy }), btn(t('recOpen'), 'light', () => recCmd({ c: 'open' }), { cls: 'small' })),
    check(t('recAsk'), s.ask, (on) => recCmd({ c: 'set', k: 'ask', v: on })), vrec.hot ? h('p', { class: 'note' }, h('b', null, vrec.hot), ' — ' + t('recHot')) : null, h('p', { class: 'note' }, t('recInfo'))), [btn(t('ok'), 'light', () => { ui.rec = false; ui.recMsg = ''; render(); })]);
}
setInterval(() => { if (vrec && vrec.on) document.querySelectorAll('.btn.rec').forEach((b) => { b.textContent = b.textContent.replace(/(· )[\d:]+$/, '$1' + recTime()); }); }, 500);
function render() {
  if (!S) return;
  const root = document.getElementById('app'); applyTheme();
  const act = document.activeElement; const keep = act && act.id; const pos = act && act.selectionStart;
  const pg = document.scrollingElement, top = pg && root.dataset.tab === (ui.chat ? 'chat' : String(ui.tab)) ? pg.scrollTop : 0;
  const om = document.getElementById('msgs'), stick = !om || om.dataset.key !== ui.chat || om.scrollHeight - om.scrollTop - om.clientHeight < 60, mtop = om ? om.scrollTop : 0, mh = om ? om.scrollHeight : 0, mfirst = om ? om.dataset.first : ''; const st2 = document.getElementById('strip2'), sleft = st2 && st2.scrollLeft;
  const kids = [banner()]; if (ui.toast) kids.push(h('div', { id: 'toast', onclick: () => { ui.toast = ''; render(); } }, ui.toast));
  if (S.locked) kids.push(lockView());
  else if (!S.started) kids.push(loginView());
  else if (ui.chat) kids.push(chatView());
  else {
    const body = h('div', { class: 'body' }, tabsBar());
    if (ui.tab === 0) { const b = stepBar(); if (b) body.append(b); }
    if (S.fw && ui.tab < 2) body.append(h('div', { class: 'card', id: 'fw' }, h('div', { class: 'grow' }, '🛡 ' + t('fwQ')), btn(t('fwNo'), 'light', () => cmd('fw', {}), { cls: 'small' }), btn(t('fwYes'), 'green', () => cmd('fw', { allow: true }), { cls: 'small' })));
    if (ui.tab < 2) body.append(pic('refresh*', t('refresh'), doRefresh, { cls: 'wide', disabled: ui.refreshing }), ui.refreshing ? h('div', { class: 'note', style: 'text-align:center' }, t('refreshing')) : '');
    if (S.progress.length) body.append(h('div', { id: 'fbars' }, S.progress.map((p) => fileBar(p, true))));
    body.append([nearTab, contactsTab, callsTab, moreTab][ui.tab]());
    kids.push(body, h('div', { class: 'row gamerow' }, btn(t('storm'), 'green', () => cmd('arena', {}), { cls: 'storm' }), recBtn()));                    // всегда внизу окна, на всех вкладках
  }
  root.className = S.started && ui.chat ? 'inchat' : 'page';                       // вкладки: вся страница прокручивается целиком, вместе с шапкой
  root.replaceChildren(...kids, ...(S.locked ? dialogs().filter((d) => d.classList.contains('over')) : dialogs()));
  const m = document.getElementById('msgs'); if (m) { const f = String(((S.chats[ui.chat] || [])[0] || {}).t || ''); m.dataset.key = ui.chat; m.dataset.first = f; m.scrollTop = stick ? m.scrollHeight : f !== mfirst ? mtop + m.scrollHeight - mh : mtop; if (ui.jump) { const e = m.querySelector(`[data-t="${ui.jump}"]`); if (e) { ui.jump = 0; e.scrollIntoView({ block: 'center' }); } } }      // подгрузили раньше — остаёмся на том же месте
  const s2 = document.getElementById('strip2'); if (s2 && s2.dataset && sleft) s2.scrollLeft = sleft;
  if (keep) { const el = document.getElementById(keep); if (el) { el.focus({ preventScroll: true }); try { el.setSelectionRange(pos, pos); } catch (e) { /* не текстовое поле */ } } }
  root.dataset.tab = ui.chat ? 'chat' : String(ui.tab); if (pg) pg.scrollTop = top;
}
function doRefresh() { ui.refreshing = true; render(); cmd('refresh'); setTimeout(() => { ui.refreshing = false; render(); }, 6000); }

function onState(s) {
  const j = JSON.stringify(s); if (j === lastJson) return; lastJson = j; const first = !S; S = s;
  if (s.added && s.added.t !== ui.addedT) { ui.addedT = s.added.t; if (!first) { ui.add = false; ui.toast = '✅ ' + s.added.n + ' — ' + t('addedBoth'); clearTimeout(ui.toastT); ui.toastT = setTimeout(() => { ui.toast = ''; render(); }, 6000); } }
  if (S.locked) Object.assign(ui, { find: '', mhits: [], shits: [], sq: '', draft: '', re: null, fw: null, tr: null, pin: null, chat: null, edit: null, prof: false, add: false, newg: false });
  if (!S.started || (ui.chat && isG(ui.chat) && !groupBy(ui.chat))) ui.chat = null;
  if (ui.chat && S.unread[ui.chat] && document.hasFocus()) cmd('read', { key: ui.chat });
  if (S.photoVer !== photoVer) { photoVer = S.photoVer; cmd('photos').then((p) => { photos = p || {}; render(); }); }
  render(); rcState(); if (call && call.panel === 'add') renderCall(); else if (call) { const l = document.querySelector('#callLayer .links'); if (l) l.replaceWith(linkBar()); }
}
window.addEventListener('focus', () => { if (S && ui.chat && S.unread[ui.chat]) cmd('read', { key: ui.chat }); });
setInterval(() => { if (ui.add) cmd('qrShow'); }, 60000);                                // код на экране — метка в нём действует
window.api.onState(onState);
cmd('state').then(onState);
