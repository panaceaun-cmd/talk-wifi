package com.talkwifi

import android.Manifest
import android.content.Intent
import android.content.pm.PackageManager
import android.net.Uri
import android.os.Build
import android.os.Bundle
import android.provider.Settings
import android.app.NotificationManager
import com.google.mlkit.vision.barcode.common.Barcode
import com.google.mlkit.vision.codescanner.GmsBarcodeScannerOptions
import com.google.mlkit.vision.codescanner.GmsBarcodeScanning
import android.os.PowerManager
import androidx.core.app.NotificationManagerCompat
import androidx.core.content.ContextCompat
import androidx.activity.ComponentActivity
import androidx.activity.compose.BackHandler
import androidx.activity.enableEdgeToEdge
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.compose.setContent
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.gestures.detectTapGestures
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.ui.draw.alpha
import androidx.compose.ui.draw.clip
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.layout.layout
import androidx.compose.ui.layout.onSizeChanged
import androidx.compose.ui.platform.LocalClipboardManager
import androidx.compose.ui.text.AnnotatedString
import androidx.compose.ui.unit.Dp
import java.text.SimpleDateFormat
import java.util.Date
import java.util.Locale
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.LazyRow
import androidx.compose.foundation.lazy.items
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.ui.graphics.asImageBitmap
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.foundation.lazy.rememberLazyListState
import androidx.compose.material3.*
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.semantics
import kotlin.math.roundToInt
import kotlinx.coroutines.delay
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.viewinterop.AndroidView
import org.webrtc.RendererCommon
import org.webrtc.SurfaceViewRenderer
import org.webrtc.VideoTrack

internal val S: Map<String, Map<String, String>> by lazy { S1.mapValues { (l, m) -> m + S2[l]!! + S3[l]!! } }
private val S1 = mapOf(
    "ru" to mapOf(
        "scrShow" to "Показать экран", "scrStop" to "Не показывать экран", "scrNow" to "Собеседник видит ваш экран. Откройте то, что хотите показать.", "scrBad" to "Не удалось показать экран. Попробуйте ещё раз.",
        "cSat" to "Насыщенность", "cBri" to "Яркость", "cCon" to "Контраст", "cReset" to "Сбросить цвет", "cMore" to "Яркость и контраст",
        "addb" to "Позвать", "lkBt" to "Bluetooth", "lkCapAp" to "Без интернета, по Wi‑Fi. Сеть раздаёт", "lkCapBt" to "Напрямую по Bluetooth, без роутера и интернета", "lkCapGw" to "Своего интернета нет, голос и сообщения идут через интернет соседа:", "lkCapHis" to "Напрямую, без роутера: Wi‑Fi раздаёт собеседник", "lkCapInet" to "Через интернет: звук и видео идут напрямую между вами", "lkCapLan" to "Напрямую по местной сети, без интернета", "lkCapNear" to "Напрямую (Bluetooth или Wi‑Fi), без роутера", "lkCapOwn" to "Напрямую, без роутера и интернета", "lkCapP2p" to "Напрямую между телефонами по Wi‑Fi, без роутера", "lkCapRelay" to "Без интернета, через ретранслятор:", "lkCapRouter" to "Без интернета, по местной сети через роутер", "lkInet" to "Интернет", "lkNear" to "Рядом", "lkNoInet" to "нет связи", "lkNoLan" to "нет Wi‑Fi", "lkNoRelay" to "не нужен", "lkNoRouter" to "без роутера", "lkNobody" to "Сейчас никого нет на связи", "lkOff" to "выключен", "lkOffl" to "Сейчас не на связи", "lkOwn" to "есть", "lkRelay" to "Ретранс.", "lkRouter" to "Роутер", "lkShare" to "раздаём сами", "lkVia" to "через", "lkYou" to "Вы", "stNear" to "рядом, ещё не подключён: подключим и позовём", "stOn" to "на связи", "wantCode" to "сверьте код в окне на обоих устройствах", "wantWait" to "подключаем и зовём…",
        "addedBoth" to "теперь в контактах у вас обоих", "scanErr" to "Сканер не открылся. Проверьте интернет: при первом запуске Android загружает его.",
        "findH" to "Поиск по номеру", "findGo" to "Найти", "findW" to "Как только человек появится в сети, программа предложит добавить его.", "prof" to "Мой профиль", "profPic" to "🖼 Выбрать картинку", "profBad" to "Не удалось открыть эту картинку. Выберите JPG или PNG.", "profInfo" to "Ник и картинку видят ваши контакты. По номеру вас могут найти другие люди с Talk Wi-Fi.", "vdup" to "Устройство с таким именем у вас уже есть. Если это ваше второе устройство, сверьте код; потом можно дать ему другой ник.",
        "direct" to "Связь без роутера (своя сеть Wi-Fi)", "directTip" to "Когда роутера нет, один из телефонов сам создаёт сеть Wi-Fi, а остальные телефоны и ноутбук к ней подключаются. Нужен только включённый Wi-Fi: ни интернет, ни Bluetooth не требуются. Встреча занимает до минуты, на телефонах программа должна быть открыта. Нужен Android 10 или новее.", "dr_off" to "Сейчас не нужна: есть обычная сеть Wi-Fi", "dr_find" to "🔎 Роутера нет: ищу телефоны рядом…", "dr_host" to "📡 Раздаю сеть, подключено устройств:", "dr_in" to "✅ Подключено к сети телефона рядом", "dr_other" to "Wi-Fi занят другим подключением (телевизор, принтер)", "dr_none" to "Это устройство так не умеет", "cs_sec" to "с", "cs_find" to "🔎 Подключение, шаг 1 из 3: роутера нет, ищу сеть телефона рядом…", "cs_host0" to "📡 Подключение, шаг 1 из 3: сеть создана, жду остальные устройства…", "cs_host1" to "🔗 Подключение, шаг 2 из 3: устройство вошло в сеть, знакомлюсь…", "cs_in0" to "🔗 Подключение, шаг 2 из 3: вошёл в сеть телефона, ищу собеседников…", "cs_near" to "🔗 Подключение, шаг 3 из 3: нашёл рядом", "cs_code" to "🔑 Последний шаг: сверьте код в окне на обоих устройствах", "cs_look" to "🔎 Ищу устройства рядом…", "cs_tip" to "Обычно это занимает до 30 секунд, иногда до 2 минут. Держите Talk Wi‑Fi открытой на всех устройствах, Wi‑Fi включён.", "cs_long" to "Долго не получается. Проверьте, что на другом устройстве открыта Talk Wi‑Fi той же версии и включён Wi‑Fi, и нажмите «Обновить связь».", "cs_voice" to "🔗 Ответили, соединяю голос…", "cs_voice2" to "🔗 Напрямую не выходит, пробую другой путь…", "srvv" to "Голос через сервер, если напрямую нельзя", "srvvTip" to "Когда сети не пускают вас напрямую, разговор и рация идут через сервер Talk Wi-Fi, а если он не отвечает — через запасной узел. Голос зашифрован для собеседника: сервер его услышать не может. Видео через сервер не идёт.", "viaSrv" to "Напрямую сети не пускают: голос идёт через сервер (зашифрован), видео нет", "nodirect" to "Соединиться напрямую не удалось: сеть одного из вас этого не пускает (так бывает у мобильных операторов и в гостевом Wi-Fi). Видео через сервер не идёт, а голос через сервер выключен в «Ещё» у одного из вас. Попробуйте с другой сети: домашнего Wi-Fi вместо мобильного интернета или наоборот. Сообщения доходят как обычно.", "gw" to "Голос через соседа не прошёл: устройство соседа с интернетом не смогло соединиться с собеседником напрямую. Причина обычно в мобильной сети или в старой версии программы у соседа или собеседника. Попробуйте ещё раз или через другую сеть. Сообщения доходят как обычно.", "viaTun" to "Голос идёт через интернет соседа, без видео", "ndShort" to "нет прямой связи",
        "pcall" to "Позвонить", "pmic" to "Рация", "pcam" to "Видеозвонок", "pdel" to "Удалить",
        "askQ" to "звонит вам. Взять в общий разговор?", "bzwait" to "Собеседник сейчас разговаривает. Ждём, пока он возьмёт вас в общий разговор…",
        "place" to "Местоположение", "attPlace" to "📍 Моё местоположение", "plWait" to "Определяем, где вы…", "plAcc" to "точность, м:", "plOpen" to "🗺 Открыть в Google Картах", "plSet" to "⚙ Открыть настройки", "plHint" to "Под крышей это может занять до минуты. Подойдите к окну или выйдите на улицу.", "plOff" to "Определение места в телефоне выключено.", "plNoPerm" to "Нет разрешения на местоположение. Разрешите его в настройках приложения.", "plRough" to "Точность пока низкая. Подождите: она станет лучше.",
        "t_near" to "Чаты", "chats" to "Чаты и группы", "nochats" to "Переписки пока нет. Нажмите на контакт, чтобы написать.", "conOn" to "Контакты: в сети", "of" to "из", "nearNew" to "Рядом, не в контактах", "today" to "Сегодня", "yday" to "Вчера", "you" to "Вы", "attShot" to "📷 Сфотографировать", "attMedia" to "🖼 Фото и видео", "attFile" to "📄 Выбрать файл", "camNo" to "Камера недоступна", "noopen" to "Файл не открывается: он удалён или для него нет программы",
        "viaGw" to "🌐 через интернет соседа: голос и сообщения", "dialT" to "Позвонить по номеру", "dialH" to "+34 612 345 678", "dialGo" to "Найти и позвонить", "dbad" to "Непонятный номер. Введите его целиком, например +34 612 345 678.", "dcc" to "Введите номер с кодом страны (+34…) или укажите свой номер в «Ещё»: код возьмём из него.", "dself" to "Это ваш собственный номер.", "doff" to "Этот человек есть в контактах, но сейчас не в сети.", "dwait" to "Ищем человека с номером", "dwait2" to "Когда он ответит, предложим позвонить. Найдётся, только если у него есть Talk Wi-Fi и он указал в программе этот номер.", "myph" to "Мой номер телефона", "myphinfo" to "Чтобы вас могли найти и вызвать по номеру, введите его с кодом страны. Контакты увидят его. СМС-проверки нет: номер каждый пишет сам, поэтому при первом знакомстве сверяйте человека голосом. Это звонки между программами Talk Wi-Fi: на обычные телефоны и в службу 112 позвонить нельзя.", "phone" to "Номер телефона", "foundQ" to "ответил на поиск по номеру. Номер он указал сам, проверки по СМС нет: убедитесь, что это нужный человек.", "byQ" to "ищет вас по номеру телефона. Добавить в контакты и разрешить звонки?", "callnow" to "📞 Добавить и позвонить", "book" to "Из телефонной книги",
        "viaInet" to "🌐 через интернет",
        "inet" to "Связь через интернет",
        "inetinfo" to "Когда контакт не рядом, программа связывается с ним через интернет (в том числе мобильный). Сервер Talk Wi-Fi (Cloudflare; запасные узлы — HiveMQ, EMQX) только знакомит устройства и передаёт зашифрованные сообщения. Звук, видео и файлы идут напрямую между устройствами, через сервер — никогда. Сервер не может прочитать сообщения, но видит ваш IP-адрес, размер и время.",
        "inet_on" to "🌐 Интернет: на связи",
        "inet_off" to "🌐 Интернет: нет связи, подключаемся…",
        "reqT" to "👤 Запрос в контакты",
        "reqQ" to "хочет общаться с вами. Добавить в контакты? Имя мог написать кто угодно: если сомневаетесь, сверьте отпечаток.",
        "f_wait" to "ждём прямую связь, продолжим с этого места",
        "f_ask" to "жду, когда собеседник нажмёт «Да»", "f_out" to "Отправляю", "f_in" to "Получаю", "f_of" to "из", "f_left" to "осталось", "f_h" to "ч", "f_m" to "мин", "f_s" to "с", "f_start" to "начинаю…", "f_to" to "для", "f_from" to "от", "f_u" to "КБ,МБ,ГБ",
        "f_big" to "больше 25 МБ: ждём прямую связь или общий Wi-Fi",
        "relink" to "Связь прервалась, восстанавливаем…",
        "share" to "📤 Отправить мой ID",
        "d_shade" to "Talk Wi-Fi висит в верхней шторке. Нажмите «Скрыть» и выключите там переключатель: звонки и сообщения будут приходить как раньше",
        "hide" to "Скрыть",
        "nick" to "Ваш ник", "go" to "Войти", "near" to "Рядом", "empty" to "Никого нет рядом…",
        "in" to "Входящий звонок от", "ringPlay" to "🎮 Принять и играть", "gameWait" to "🎮 Соединяю телефоны для игры…", "hung" to "Собеседник положил трубку", "cut5" to "Связь прервалась, разговор завершён", "noMore" to "Больше не показывать", "ringDuel" to "🎮 Зовёт в AR Дуэль. Ответите — игра и голосовая связь начнутся сами.", "ringCoop" to "🎮 Зовёт вместе отстреливаться от монстров. Ответите — игра и голосовая связь начнутся сами.", "inw" to "Входящая рация от", "inv" to "Входящий видеозвонок от", "yes" to "Принять", "no" to "Отклонить",
        "hang" to "Завершить", "ring" to "Вызываем…", "talk" to "Идёт разговор", "on" to "в сети", "search" to "поиск…", "msg" to "Сообщение",
        "send" to "Отправить", "back" to "Назад", "hold" to "🎙 ДЕРЖИТЕ И ГОВОРИТЕ", "speak" to "🔴 ГОВОРИТЕ…",
        "wmode" to "Режим рации: микрофон включён, пока держите кнопку", "offline" to "Нет связи — ждём восстановления",
        "vt" to "🔒 Подтвердите подключение", "vq" to "Код должен совпадать на обоих телефонах:", "vy" to "Совпадает", "vn" to "Не совпадает",
        "groups" to "Группы", "nogroups" to "Групп пока нет", "newg" to "Новая группа", "gname" to "Название группы",
        "pick" to "Участники (контакты и устройства рядом):", "create" to "Создать", "cancel" to "Отмена",
        "filein" to "хочет отправить файл", "cam" to "Камера", "ingc" to "Групповой звонок от", "gin" to "Участников в звонке:",
        "clear" to "🗑 Очистить историю и группы", "clq" to "Удалить всю историю и группы с этого телефона?",
                "t_con" to "Контакты", "t_calls" to "Звонки", "t_more" to "Ещё",
        "addc" to "＋ Контакт", "myid" to "Мой ID (отправьте его контакту любым способом)", "copy" to "Копировать", "paste" to "Вставить",
        "pasteid" to "ID контакта", "add" to "Добавить", "bad" to "Неверный ID", "nocon" to "Контактов пока нет. Добавьте человека по ID или из списка «Рядом».",
        "direct" to "рядом", "viaMesh" to "через сеть, прыжков:", "offl" to "не в сети", "edit" to "Контакт", "name" to "Имя", "chphoto" to "📷 Фото", "rmphoto" to "Убрать фото",
        "delc" to "Удалить контакт", "save" to "Сохранить", "nocalls" to "Звонков пока нет", "clearcalls" to "Очистить журнал звонков",
        "relay" to "Работать как ретранслятор", "relayinfo" to "Ваш телефон в фоне передаёт чужие зашифрованные пакеты, чтобы звонки и сообщения доходили дальше, и даёт выход в интернет программе у тех, кто рядом без связи. Содержимое он прочитать не может. Расходует батарею и трафик, в том числе мобильный.",
        "relayed" to "Передано через вас, КБ:", "delme" to "Удалить у меня", "delboth" to "Удалить у обоих", "tocon" to "👤 В контакты",
        "dq1" to "Удалить переписку и журнал звонков с этим собеседником на этом телефоне?", "dq2" to "Удалить переписку и журнал звонков у вас и попросить собеседника удалить у себя? Если он не в сети, запрос дойдёт позже. Файлы в «Загрузках» не удаляются.",
        "privnote" to "Контакты, фото, переписка и журнал звонков хранятся только на этом телефоне в зашифрованном виде.", "novideo" to "Видео работает только с контактами рядом",
        "ready" to "Готовность к звонкам", "r_notif" to "Уведомления разрешены", "r_batt" to "Без ограничений батареи (работа в фоне)", "r_fsi" to "Звонок на заблокированном экране", "fix" to "Исправить", "spk" to "Громкая связь", "vmin" to "Свернуть", "vfull" to "Видео", "cam_on" to "📷 Включить камеру", "cam_off" to "📹 Выкл. камеру", "camerr" to "Камера недоступна", "addp" to "Добавить", "addt" to "Добавить в разговор", "addnone" to "Рядом и в контактах больше никого нет. Откройте Talk Wi‑Fi на третьем устройстве: оно появится здесь само.", "calling" to "Вызываем", "voiceonly" to "только голос", "mic_on" to "🎤 Микрофон", "mic_off" to "🔇 Выключен",
        "d_title" to "Проверка связи", "d_batt" to "Телефон может усыпить программу: звонки не дойдут при погашенном экране", "d_notif" to "Уведомления запрещены: о звонке вы не узнаете", "d_fsi" to "Звонок не покажется на заблокированном экране", "d_mic" to "Нет доступа к микрофону", "awake" to "Всегда на связи", "awakeinfo" to "Телефон принимает звонки и сообщения с погашенным экраном. Расходует больше батареи; если выключить, звонок может не дойти, пока телефон спит.", "oem" to "Открыть «Автозапуск»", "d_perm" to "Нет разрешений «Устройства поблизости» / геолокации: поиск телефонов по Bluetooth не работает", "d_bt" to "Bluetooth выключен", "d_wifi" to "Wi-Fi выключен", "d_loc" to "Геолокация выключена: без неё поиск телефонов по Bluetooth не работает", "d_vpn" to "Включён VPN: он может мешать поиску по Wi-Fi", "d_near" to "Ошибка поиска Bluetooth:", "relayed_near" to "через соседнее устройство (сообщения и голос)",
        "r_oem" to "Если телефон всё равно «засыпает» (Xiaomi, Huawei, Samsung…) — включите автозапуск и снимите ограничения: dontkillmyapp.com",
        "scan" to "📷 Сканировать QR-код", "myqr" to "Мой QR-код: пусть собеседник отсканирует его. Контакт появится сразу у вас обоих.",
        "queued" to "Контакт не в сети: сообщение сохранится и будет доставлено позже (⏳ → ✓, до 7 дней).",
        "refresh" to "Обновить связь", "refreshing" to "Обновляем… ищем устройства и контакты",
        "tagline" to "Чат, звонки и файлы: рядом без интернета, далеко — через интернет",
        "upd_title" to "Обновление", "upd_ver" to "Версия", "upd_btn" to "Обновить приложение", "upd_checking" to "Проверяем наличие новой версии…", "upd_none" to "Установлена последняя версия",
        "upd_down" to "Скачиваем версию", "upd_wait" to "Ждём связь, продолжим с этого места", "upd_ready" to "Готово: подтвердите установку в окне Android.", "upd_perm" to "Разрешите этому приложению устанавливать обновления и вернитесь назад: установка продолжится.",
        "upd_err" to "Не удалось обновиться, скачанное сохранено — нажмите ещё раз:", "upd_badkey" to "Эта установка подписана старым временным ключом, поэтому обновить её поверх нельзя. Один раз удалите приложение и установите его заново: github.com/panaceaun-cmd/talk-wifi/releases/latest. Дальше кнопка будет работать.", "upd_norepo" to "Эта сборка сделана не на GitHub, поэтому обновить её кнопкой нельзя.",
        "bg" to "🔋 Разрешить работу в фоне", "quit" to "⏻ Выйти и остановить фон",
        "rem" to "Запомнить устройство (потом без кода)", "trusted" to "Доверенные устройства", "myfp" to "Ваш отпечаток", "none" to "—",
        "alertT" to "⚠ Проверка подлинности не пройдена", "alertQ" to "не смог подтвердить личность. Возможна подмена, соединение разорвано. Если на том устройстве переустановили программу, нажмите зелёную кнопку и сверьте код ещё раз.", "retrust" to "Он переустановил — сверить код", "ok" to "OK"),
    "en" to mapOf(
        "scrShow" to "Share screen", "scrStop" to "Stop sharing", "scrNow" to "The other person sees your screen. Open what you want to show.", "scrBad" to "Could not share the screen. Please try again.",
        "cSat" to "Saturation", "cBri" to "Brightness", "cCon" to "Contrast", "cReset" to "Reset colors", "cMore" to "Brightness and contrast",
        "addb" to "Invite", "lkBt" to "Bluetooth", "lkCapAp" to "Without internet, over Wi‑Fi shared by", "lkCapBt" to "Direct over Bluetooth, no router or internet", "lkCapGw" to "No internet of your own, voice and messages go through a neighbor's internet:", "lkCapHis" to "Direct, no router: the other person shares the Wi‑Fi", "lkCapInet" to "Over the internet: audio and video go directly between you", "lkCapLan" to "Direct over the local network, no internet", "lkCapNear" to "Direct (Bluetooth or Wi‑Fi), no router", "lkCapOwn" to "Direct, no router and no internet", "lkCapP2p" to "Direct phone-to-phone Wi‑Fi, no router", "lkCapRelay" to "Without internet, through a relay:", "lkCapRouter" to "Without internet, local network through the router", "lkInet" to "Internet", "lkNear" to "Nearby", "lkNoInet" to "no link", "lkNoLan" to "no Wi‑Fi", "lkNoRelay" to "not needed", "lkNoRouter" to "no router", "lkNobody" to "Nobody is connected right now", "lkOff" to "off", "lkOffl" to "Not connected right now", "lkOwn" to "yes", "lkRelay" to "Relay", "lkRouter" to "Router", "lkShare" to "we share it", "lkVia" to "via", "lkYou" to "You", "stNear" to "nearby, not connected yet: we will connect and invite", "stOn" to "connected", "wantCode" to "compare the code in the window on both devices", "wantWait" to "connecting and inviting…",
        "addedBoth" to "is now a contact on both devices", "scanErr" to "The scanner did not open. Check the internet: Android downloads it on first use.",
        "findH" to "Find by number", "findGo" to "Find", "findW" to "As soon as the person is online, the app will offer to add them.", "prof" to "My profile", "profPic" to "🖼 Choose a picture", "profBad" to "Could not open this picture. Choose a JPG or PNG.", "profInfo" to "Your contacts see your nickname and picture. Other people with Talk Wi-Fi can find you by number.", "vdup" to "You already have a device with this name. If this is your second device, compare the code; you can give it another nickname later.",
        "direct" to "Link without a router (own Wi-Fi network)", "directTip" to "When there is no router, one of the phones creates a Wi-Fi network and the other phones and the laptop join it. Only Wi-Fi has to be on: no internet or Bluetooth needed. Meeting takes up to a minute, and the app must be open on the phones. Android 10 or newer is required.", "dr_off" to "Not needed now: there is a regular Wi-Fi network", "dr_find" to "🔎 No router: looking for phones nearby…", "dr_host" to "📡 Sharing the network, devices joined:", "dr_in" to "✅ Joined the network of a phone nearby", "dr_other" to "Wi-Fi is busy with another connection (TV, printer)", "dr_none" to "This device cannot do that", "cs_sec" to "s", "cs_find" to "🔎 Connecting, step 1 of 3: no router, looking for a phone network nearby…", "cs_host0" to "📡 Connecting, step 1 of 3: network created, waiting for the other devices…", "cs_host1" to "🔗 Connecting, step 2 of 3: a device has joined, getting acquainted…", "cs_in0" to "🔗 Connecting, step 2 of 3: joined the phone network, looking for people…", "cs_near" to "🔗 Connecting, step 3 of 3: found nearby", "cs_code" to "🔑 Last step: compare the code in the window on both devices", "cs_look" to "🔎 Looking for devices nearby…", "cs_tip" to "This usually takes up to 30 seconds, sometimes up to 2 minutes. Keep Talk Wi‑Fi open on all devices with Wi‑Fi on.", "cs_long" to "This is taking long. Check that Talk Wi‑Fi of the same version is open on the other device and its Wi‑Fi is on, then press Refresh.", "cs_voice" to "🔗 Answered, connecting the voice…", "cs_voice2" to "🔗 No direct path, trying another way…", "srvv" to "Voice through the server when direct is impossible", "srvvTip" to "When your networks do not allow a direct connection, calls and the radio go through the Talk Wi-Fi server, or a backup node if it does not answer. The voice is encrypted for the other person: the server cannot hear it. Video never goes through the server.", "viaSrv" to "No direct connection: voice goes through the server (encrypted), no video", "nodirect" to "Could not connect directly: the network of one of you does not allow it (this happens with mobile operators and guest Wi-Fi). Video never goes through the server, and voice through the server is turned off in More on one of your devices. Try another network: home Wi-Fi instead of mobile data or the other way round. Messages work as usual.", "gw" to "Voice through the neighbor did not work: the neighbor's device could not connect to the other person directly. Usually the reason is a mobile network or an old app version on the neighbor's or the other person's device. Try again or use another network. Messages work as usual.", "viaTun" to "Voice goes through a neighbor's internet, no video", "ndShort" to "no direct link",
        "pcall" to "Call", "pmic" to "Walkie-talkie", "pcam" to "Video call", "pdel" to "Delete",
        "askQ" to "is calling you. Add to this conversation?", "bzwait" to "They are in a call now. Waiting to be added to the conversation…",
        "place" to "Location", "attPlace" to "📍 My location", "plWait" to "Finding where you are…", "plAcc" to "accuracy, m:", "plOpen" to "🗺 Open in Google Maps", "plSet" to "⚙ Open settings", "plHint" to "Indoors this can take up to a minute. Go near a window or outside.", "plOff" to "Location is turned off on this phone.", "plNoPerm" to "No location permission. Allow it in the app settings.", "plRough" to "Accuracy is still low. Wait: it will improve.",
        "t_near" to "Chats", "chats" to "Chats and groups", "nochats" to "No conversations yet. Tap a contact to write.", "conOn" to "Contacts online:", "of" to "of", "nearNew" to "Nearby, not in contacts", "today" to "Today", "yday" to "Yesterday", "you" to "You", "attShot" to "📷 Take a photo", "attMedia" to "🖼 Photos and videos", "attFile" to "📄 Choose a file", "camNo" to "Camera is unavailable", "noopen" to "Cannot open the file: it was deleted or no app can open it",
        "viaGw" to "🌐 via a neighbor's internet: voice and messages", "dialT" to "Call by number", "dialH" to "+34 612 345 678", "dialGo" to "Find and call", "dbad" to "Unclear number. Enter it in full, for example +34 612 345 678.", "dcc" to "Enter the number with the country code (+34…) or set your own number under More: the code will be taken from it.", "dself" to "This is your own number.", "doff" to "This person is in your contacts but is offline now.", "dwait" to "Looking for the person with number", "dwait2" to "When they answer, we will offer to call. They are found only if they have Talk Wi-Fi and entered this number in it.", "myph" to "My phone number", "myphinfo" to "To let people find and call you by number, enter it with the country code. Your contacts will see it. There is no SMS check: everyone types their own number, so verify a new person by voice. These are calls between Talk Wi-Fi apps: regular phones and emergency services (112) cannot be called.", "phone" to "Phone number", "foundQ" to "answered your search by number. They typed the number themselves, there is no SMS check: make sure this is the right person.", "byQ" to "is looking for you by phone number. Add to contacts and allow calls?", "callnow" to "📞 Add and call", "book" to "From phone book",
        "viaInet" to "🌐 via the internet",
        "inet" to "Internet connection",
        "inetinfo" to "When a contact is not nearby, the app reaches them over the internet (mobile data too). The Talk Wi-Fi server (Cloudflare; backup nodes HiveMQ, EMQX) only introduces the devices and passes encrypted messages. Audio, video and files go directly between devices, never through the server. The server cannot read messages, but it sees your IP address, sizes and times.",
        "inet_on" to "🌐 Internet: connected",
        "inet_off" to "🌐 Internet: no link, connecting…",
        "reqT" to "👤 Contact request",
        "reqQ" to "wants to talk to you. Add to contacts? Anyone can type any name: if in doubt, compare the fingerprint.",
        "f_wait" to "waiting for a direct link, will continue from here",
        "f_ask" to "waiting for the recipient to press Yes", "f_out" to "Sending", "f_in" to "Receiving", "f_of" to "of", "f_left" to "left", "f_h" to "h", "f_m" to "min", "f_s" to "s", "f_start" to "starting…", "f_to" to "to", "f_from" to "from", "f_u" to "KB,MB,GB",
        "f_big" to "over 25 MB: waiting for a direct link or shared Wi-Fi",
        "relink" to "Connection lost, reconnecting…",
        "share" to "📤 Send my ID",
        "d_shade" to "Talk Wi-Fi stays in the notification shade. Tap Hide and turn the switch off there: calls and messages will keep arriving",
        "hide" to "Hide",
        "nick" to "Your nickname", "go" to "Start", "near" to "Nearby", "empty" to "Nobody nearby…",
        "in" to "Incoming call from", "ringPlay" to "🎮 Accept and play", "gameWait" to "🎮 Connecting the phones for the game…", "hung" to "The other person hung up", "cut5" to "Connection lost, the call has ended", "noMore" to "Do not show again", "ringDuel" to "🎮 Invites you to AR Duel. If you answer, the game and voice start by themselves.", "ringCoop" to "🎮 Invites you to fight monsters together. If you answer, the game starts by itself.", "inw" to "Walkie-talkie request from", "inv" to "Incoming video call from", "yes" to "Accept", "no" to "Decline",
        "hang" to "Hang up", "ring" to "Calling…", "talk" to "In call", "on" to "online", "search" to "searching…", "msg" to "Message",
        "send" to "Send", "back" to "Back", "hold" to "🎙 HOLD TO TALK", "speak" to "🔴 TALKING…",
        "wmode" to "Walkie-talkie: mic is on only while you hold the button", "offline" to "No link — waiting to reconnect",
        "vt" to "🔒 Confirm connection", "vq" to "The code must match on both phones:", "vy" to "It matches", "vn" to "Does not match",
        "groups" to "Groups", "nogroups" to "No groups yet", "newg" to "New group", "gname" to "Group name",
        "pick" to "Members (contacts and nearby devices):", "create" to "Create", "cancel" to "Cancel",
        "filein" to "wants to send a file", "cam" to "Camera", "ingc" to "Group call from", "gin" to "In the call:",
        "clear" to "🗑 Clear history and groups", "clq" to "Delete all history and groups from this phone?",
                "t_con" to "Contacts", "t_calls" to "Calls", "t_more" to "More",
        "addc" to "＋ Contact", "myid" to "My ID (send it to a contact any way you like)", "copy" to "Copy", "paste" to "Paste",
        "pasteid" to "Contact ID", "add" to "Add", "bad" to "Invalid ID", "nocon" to "No contacts yet. Add a person by ID or from Nearby.",
        "direct" to "nearby", "viaMesh" to "via network, hops:", "offl" to "offline", "edit" to "Contact", "name" to "Name", "chphoto" to "📷 Photo", "rmphoto" to "Remove photo",
        "delc" to "Delete contact", "save" to "Save", "nocalls" to "No calls yet", "clearcalls" to "Clear call log",
        "relay" to "Work as a relay", "relayinfo" to "In the background your phone forwards other people's encrypted packets so calls and messages reach farther, and gives the app on nearby devices without a connection a way online. It cannot read the content. Uses battery and data, mobile data too.",
        "relayed" to "Relayed through you, KB:", "delme" to "Delete for me", "delboth" to "Delete for both", "tocon" to "👤 Add to contacts",
        "dq1" to "Delete the conversation and call log with this person on this phone?", "dq2" to "Delete the conversation and call log here and ask the other person to delete theirs? If they are offline the request arrives later. Files in Downloads are not deleted.",
        "privnote" to "Contacts, photos, chats and call log are stored only on this phone, encrypted.", "novideo" to "Video works only with contacts nearby",
        "ready" to "Call readiness", "r_notif" to "Notifications allowed", "r_batt" to "No battery restrictions (background work)", "r_fsi" to "Call on the lock screen", "fix" to "Fix", "spk" to "Speaker", "vmin" to "Minimise", "vfull" to "Video", "cam_on" to "📷 Camera on", "cam_off" to "📹 Camera off", "camerr" to "Camera is not available", "addp" to "Add", "addt" to "Add to the call", "addnone" to "Nobody else nearby or in contacts. Open Talk Wi‑Fi on the third device: it will show up here.", "calling" to "Calling", "voiceonly" to "voice only", "mic_on" to "🎤 Mic on", "mic_off" to "🔇 Mic off",
        "d_title" to "Connection check", "d_batt" to "The phone may put the app to sleep: calls will not arrive with the screen off", "d_notif" to "Notifications are blocked: you will not know about a call", "d_fsi" to "Calls will not show on the lock screen", "d_mic" to "No microphone access", "awake" to "Always reachable", "awakeinfo" to "The phone receives calls and messages with the screen off. Uses more battery; if you turn it off, a call may not arrive while the phone sleeps.", "oem" to "Open Autostart settings", "d_perm" to "No Nearby devices / location permission: finding phones over Bluetooth does not work", "d_bt" to "Bluetooth is off", "d_wifi" to "Wi-Fi is off", "d_loc" to "Location is off: it is needed to find phones over Bluetooth", "d_vpn" to "VPN is on: it may block the Wi-Fi search", "d_near" to "Bluetooth search error:", "relayed_near" to "through a nearby device (messages and voice)",
        "r_oem" to "If your phone still puts the app to sleep (Xiaomi, Huawei, Samsung…) enable autostart and remove limits: dontkillmyapp.com",
        "scan" to "📷 Scan QR code", "myqr" to "My QR code: let the other person scan it. The contact appears on both devices at once.",
        "queued" to "Contact is offline: the message is saved and will be delivered later (⏳ → ✓, up to 7 days).",
        "refresh" to "Refresh connection", "refreshing" to "Refreshing… searching for devices and contacts",
        "tagline" to "Chat, calls and files: offline nearby, over the internet far away",
        "upd_title" to "Update", "upd_ver" to "Version", "upd_btn" to "Update the app", "upd_checking" to "Checking for a new version…", "upd_none" to "You have the latest version",
        "upd_down" to "Downloading version", "upd_wait" to "Waiting for the connection, will continue from here", "upd_ready" to "Done: confirm the installation in the Android window.", "upd_perm" to "Allow this app to install updates, then go back: the installation will continue.",
        "upd_err" to "Update failed, the downloaded part is kept, press again:", "upd_badkey" to "This copy was signed with an old temporary key and cannot be updated in place. Uninstall it once and install again: github.com/panaceaun-cmd/talk-wifi/releases/latest. After that the button will work.", "upd_norepo" to "This build was not made on GitHub, so it cannot be updated with the button.",
        "bg" to "🔋 Allow background work", "quit" to "⏻ Quit and stop background",
        "rem" to "Remember device (no code next time)", "trusted" to "Trusted devices", "myfp" to "Your fingerprint", "none" to "—",
        "alertT" to "⚠ Authentication failed", "alertQ" to "could not prove its identity. It may be an impostor; the connection was dropped. If the app was reinstalled on that device, press the green button and compare the code again.", "retrust" to "Reinstalled — compare code", "ok" to "OK"))

@Composable
fun VideoView(track: VideoTrack?, mirror: Boolean, overlay: Boolean, modifier: Modifier) {
    val ctx = LocalContext.current
    val view = remember {
        SurfaceViewRenderer(ctx).apply {
            init(Rtc.egl.eglBaseContext, null); setMirror(mirror); setEnableHardwareScaler(true)
            setScalingType(RendererCommon.ScalingType.SCALE_ASPECT_FIT); if (overlay) setZOrderMediaOverlay(true)
        }
    }
    DisposableEffect(track) { try { track?.addSink(view) } catch (e: Exception) { }; onDispose { try { track?.removeSink(view) } catch (e: Exception) { } } }     // поток мог уже закрыться вместе со звонком
    DisposableEffect(Unit) { onDispose { view.release() } }
    AndroidView({ view }, modifier)
}

@Composable
fun Check(ok: Boolean, label: String, fixLabel: String, fix: () -> Unit) {
    Row(Modifier.fillMaxWidth(), verticalAlignment = Alignment.CenterVertically) {
        Text(if (ok) "✅" else "⚠️", Modifier.width(32.dp))
        Text(label, Modifier.weight(1f), style = MaterialTheme.typography.bodyMedium)
        if (!ok) GButton(fix, kind = GKind.Orange, contentPadding = PaddingValues(10.dp, 6.dp)) { Text(fixLabel) }
    }
}

@Composable
fun Avatar(addr: String?, name: String, size: Dp) {
    val ver = Core.photoVer
    val has = Core.hasPhoto(addr)
    val bmp = remember(addr, ver, has) { if (has) Core.photo(addr!!) else null }
    if (bmp != null) Image(bmp, null, Modifier.size(size).clip(CircleShape), contentScale = ContentScale.Crop)
    else Box(Modifier.size(size).clip(CircleShape).background(MaterialTheme.colorScheme.primaryContainer), contentAlignment = Alignment.Center) { Text(name.take(1).uppercase()) }
}

/** Окна участников: один — весь экран, двое и трое — друг под другом (первый сверху), четверо — четыре окна. */
@Composable
fun VideoGrid(hud: Boolean, top: androidx.compose.ui.unit.Dp, busy: () -> Unit) {
    val c = Core; val l = c.people(); val g = c.gcall?.let { c.groups[it] }
    BoxWithConstraints(Modifier.fillMaxSize()) {
        val n = l.size; val cols = if (n > 3) 2 else 1; val rows = (n + cols - 1) / cols
        l.forEachIndexed { i, a -> key(a) {
            val h = maxHeight / rows; val w = if (cols == 2 && n % 2 == 1 && i == n - 1) maxWidth else maxWidth / cols; val nm = c.nameOf(a, g).let { if (it == "?") c.nameFor(a) else it }; val tr = c.remoteVideos["m:$a"]
            Box(Modifier.offset(if (i % cols == 1) w else 0.dp, h * (i / cols)).size(w, h).padding(1.dp)) {
                val scr = c.remoteScr["m:$a"] == true
                if (tr != null) key(tr) { RemoteVideo(tr, scr, n > 1, hud, if (i < cols) top else 0.dp, busy) }
                else Box(Modifier.fillMaxSize().background(Color(0xFF16324A)), contentAlignment = Alignment.Center) { Avatar(a, nm, 72.dp) }
                if (tr != null) c.vinfo[a]?.let { Text(it, Modifier.align(Alignment.BottomEnd).padding(8.dp).clip(CircleShape).background(Color(0x66000000)).padding(horizontal = 6.dp, vertical = 1.dp), color = Color.White, fontSize = 10.sp) }
                if (n > 1 || scr) Text((if (scr) "🖥 " else "") + nm, Modifier.align(Alignment.BottomStart).padding(6.dp).clip(CircleShape).background(Color(0x99000000)).padding(horizontal = 8.dp, vertical = 2.dp), color = Color.White, fontSize = 12.sp, maxLines = 1)
            }
        } }
    }
}
/** Картинка вкладки: выбранная золотая, остальные серебристые. */
fun tabPic(lang: String, i: Int, on: Boolean): Int = when (i) {
    0 -> if (on) byLang(lang, R.drawable.btn_chats_ru_on, R.drawable.btn_chats_en_on) else byLang(lang, R.drawable.btn_chats_ru, R.drawable.btn_chats_en)
    1 -> if (on) byLang(lang, R.drawable.btn_contacts_ru_on, R.drawable.btn_contacts_en_on) else byLang(lang, R.drawable.btn_contacts_ru, R.drawable.btn_contacts_en)
    2 -> if (on) byLang(lang, R.drawable.btn_calls_ru_on, R.drawable.btn_calls_en_on) else byLang(lang, R.drawable.btn_calls_ru, R.drawable.btn_calls_en)
    else -> if (on) byLang(lang, R.drawable.btn_more_ru_on, R.drawable.btn_more_en_on) else byLang(lang, R.drawable.btn_more_ru, R.drawable.btn_more_en)
}
/** Аватар с точкой «в сети» и числом непрочитанных. */
@Composable
fun Face(addr: String?, name: String, on: Boolean, size: Dp, unread: Int) {
    Box { Avatar(addr, name, size)
        Box(Modifier.align(Alignment.BottomEnd).size(14.dp).clip(CircleShape).background(Color.White).padding(2.dp).clip(CircleShape).background(if (on) Color(0xFF16A34A) else Color(0xFF9AA5AD)))
        Box(Modifier.align(Alignment.TopEnd)) { Unread(unread) } }
}
@Composable
fun Unread(n: Int) { if (n > 0) Text("$n", Modifier.clip(CircleShape).background(Color(0xFFD0021B)).padding(horizontal = 6.dp, vertical = 1.dp), color = Color.White, fontSize = 11.sp, fontWeight = FontWeight.Bold) }
fun hhmm(ts: Long): String = SimpleDateFormat("HH:mm", Locale.getDefault()).format(Date(ts))
/** «Сегодня», «Вчера» или дата. */
fun dayName(ts: Long, t: Map<String, String>): String {
    val f = SimpleDateFormat("dd.MM.yyyy", Locale.getDefault()); val d = f.format(Date(ts)); val now = System.currentTimeMillis()
    return if (d == f.format(Date(now))) t["today"]!! else if (d == f.format(Date(now - 86400000L))) t["yday"]!! else d
}
val PIC = Regex("\\.(jpe?g|png|gif|webp|bmp|heic|heif)( |$)", RegexOption.IGNORE_CASE)
/** Уменьшенная картинка только для показа в переписке; сам файл не меняется. */
@Composable
fun Pic(uri: String) {
    val ctx = LocalContext.current; var bmp by remember(uri) { mutableStateOf<android.graphics.Bitmap?>(null) }; var bad by remember(uri) { mutableStateOf(false) }
    LaunchedEffect(uri) { bmp = kotlinx.coroutines.withContext(kotlinx.coroutines.Dispatchers.IO) { thumb(ctx, Uri.parse(uri)) }; bad = bmp == null }
    if (!bad) Box(Modifier.height(190.dp).widthIn(min = 80.dp).padding(8.dp)) { bmp?.let { Image(it.asImageBitmap(), null, Modifier.fillMaxHeight().clip(MaterialTheme.shapes.medium), contentScale = ContentScale.Fit) } }
}
fun thumb(ctx: android.content.Context, u: Uri): android.graphics.Bitmap? = try {
    if (Build.VERSION.SDK_INT >= 28) android.graphics.ImageDecoder.decodeBitmap(android.graphics.ImageDecoder.createSource(ctx.contentResolver, u)) { d, i, _ ->
        d.allocator = android.graphics.ImageDecoder.ALLOCATOR_SOFTWARE; d.setTargetSampleSize(maxOf(1, maxOf(i.size.width, i.size.height) / 800)) }
    else {
        val o = android.graphics.BitmapFactory.Options().apply { inJustDecodeBounds = true }; ctx.contentResolver.openInputStream(u).use { android.graphics.BitmapFactory.decodeStream(it, null, o) }
        val b = ctx.contentResolver.openInputStream(u).use { android.graphics.BitmapFactory.decodeStream(it, null, android.graphics.BitmapFactory.Options().apply { inSampleSize = Integer.highestOneBit(maxOf(1, maxOf(o.outWidth, o.outHeight) / 800)) }) }
        val deg = ctx.contentResolver.openInputStream(u)!!.use { when (android.media.ExifInterface(it).getAttributeInt(android.media.ExifInterface.TAG_ORIENTATION, 1)) { 6 -> 90f; 3 -> 180f; 8 -> 270f; else -> 0f } }
        if (b == null || deg == 0f) b else android.graphics.Bitmap.createBitmap(b, 0, 0, b.width, b.height, android.graphics.Matrix().apply { postRotate(deg) }, true)
    }
} catch (e: Throwable) { null }

/** Под торговой маркой: поиск по номеру (или имени) и профиль — аватарка с ником. */
private val L_OK = Color(0xFF22C55E); private val L_HOP = Color(0xFFFFA726); private val L_NET = Color(0xFF3EA6FF); private val L_NO = Color(0xFFFF5252); private val L_OFF = Color(0xFF6B7780); private val L_SUB = Color(0xFFC4DCF0)
/** Полоса на всю ширину под ником: каким путём мы связаны. В разговоре и в открытой переписке — путь до этого человека, иначе — общая картина (нажмите — путь до каждого). */
@Composable
fun LinkBar(t: Map<String, String>, brief: Boolean = false) {
    if (keyboardOpen()) return
    val c = Core; @Suppress("UNUSED_VARIABLE") val tk = c.tick; var all by rememberSaveable { mutableStateOf(false) }
    val some = c.callWith().ifEmpty { listOfNotNull(c.open?.takeIf { it.startsWith("c:") }?.removePrefix("c:")) }
    Column(Modifier.fillMaxWidth().background(Color(0xFF0B1B2B)).clickable(enabled = some.isEmpty()) { all = !all }.padding(horizontal = 8.dp, vertical = 5.dp)) {
        if (some.isNotEmpty()) { some.take(if (brief) 2 else 3).forEach { LinkRow(t, it) }; val m = some.size - (if (brief) 2 else 3); if (m > 0) Text("＋$m", color = L_SUB, fontSize = 11.sp) }
        else {
            val ps = c.paths(); val near = ps.count { it.second.r == 0 }; val hop = ps.filter { it.second.r in 1 until WAN - 1 }; val far = ps.count { it.second.r >= WAN - 1 }; val inf = c.net?.lanInfo() ?: LanLink.Info()
            Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(5.dp)) {
                val m = Modifier.weight(1f)
                LinkCell(m, if (near > 0) L_OK else if (inf.net.isEmpty()) L_NO else L_OFF, if (inf.net == "cable") "🔌" else "📶", "${t["lkNear"]}: $near",
                    if (inf.gw.isNotEmpty()) "🛜 " + t["lkRouter"] else if (inf.net == "ap") t["lkShare"]!! else if (inf.net.isEmpty()) t[if (near > 0) "lkBt" else "lkNoLan"]!! else t["lkNoRouter"]!!)
                LinkCell(m, if (hop.isNotEmpty()) L_HOP else L_OFF, "🔁", "${t["lkRelay"]}: ${hop.size}", if (hop.isEmpty()) t["lkNoRelay"]!! else hop.map { it.second.via }.distinct().joinToString(", "))
                LinkCell(m, if (c.viaGw) L_HOP else if (c.inetUp) L_NET else L_NO, "🌐", t["lkInet"]!!, if (c.viaGw) t["lkVia"] + " " + c.gwName() else if (c.inetUp) t["lkOwn"]!! + (if (far > 0) ": $far" else "") else if (!c.inetOn) t["lkOff"]!! else t["lkNoInet"]!!)
            }
            if (all) Column(Modifier.padding(top = 4.dp).heightIn(max = 220.dp).verticalScroll(rememberScrollState())) { if (ps.isEmpty()) Text(t["lkNobody"]!!, color = L_SUB, fontSize = 12.sp); ps.take(12).forEach { LinkRow(t, it.first) } }
        }
    }
}
@Composable
private fun LinkCell(m: Modifier, col: Color, ic: String, a: String, b: String) = Row(m.clip(RoundedCornerShape(8.dp)).background(Color(0xFF14304A)).height(IntrinsicSize.Min), verticalAlignment = Alignment.CenterVertically) {
    Box(Modifier.width(4.dp).fillMaxHeight().background(col)); Text(ic, Modifier.padding(start = 4.dp), fontSize = 13.sp)
    Column(Modifier.padding(horizontal = 4.dp, vertical = 3.dp)) { Text(a, color = Color.White, fontSize = 11.sp, lineHeight = 14.sp, fontWeight = FontWeight.Bold, maxLines = 1, overflow = TextOverflow.Ellipsis); Text(b, color = L_SUB, fontSize = 10.sp, lineHeight = 13.sp, maxLines = 1, overflow = TextOverflow.Ellipsis) }
}
/** Одна строка схемы: Вы — роутер — человек. */
@Composable
private fun LinkRow(t: Map<String, String>, a: String) {
    val c = Core; val p = c.path(a)
    // узлы между нами: подпись, цвет; и цвет линии перед каждым узлом
    val mid = ArrayList<Pair<String, Color>>(); val wires = ArrayList<Color>(); val cap: String
    if (p == null) { wires.add(L_NO); cap = "✖ " + t["lkOffl"] }
    else if (p.r == WAN) { mid.add("🌐 " + t["lkInet"] to Color(0xFF1654C0)); wires.add(L_NET); wires.add(L_NET); cap = t["lkCapInet"]!! }
    else if (p.r == WAN - 1) { mid.add("🔁 " + p.via to Color(0xFF9A5A00)); mid.add("🌐" to Color(0xFF1654C0)); wires.add(L_OK); wires.add(L_NET); wires.add(L_NET); cap = t["lkCapGw"] + " " + p.via }
    else if (p.r > 0) { mid.add("🔁 " + p.via to Color(0xFF9A5A00)); wires.add(L_OK); if (p.h > 1) { mid.add("🔁 ×${p.h - 1}" to Color(0xFF9A5A00)); wires.add(L_HOP) }; wires.add(L_HOP); cap = t["lkCapRelay"] + " " + p.via + (if (p.h > 1) " ＋${p.h - 1}" else "") }
    else { wires.add(L_OK); if (p.k == "router") { mid.add("🛜 " + p.via.ifEmpty { t["lkRouter"]!! } to Color(0xFF14713A)); wires.add(L_OK) }
        cap = when (p.k) { "router" -> if (p.via.isNotEmpty()) t["lkCapAp"] + " " + p.via else t["lkCapRouter"] + " " + p.gw; "ap" -> t["lkCapHis"]!!; "own" -> t["lkCapOwn"]!!; "bt" -> t["lkCapBt"]!!; "p2p" -> t["lkCapP2p"]!!; "near" -> t["lkCapNear"]!!; else -> t["lkCapLan"]!! } }
    Column(Modifier.fillMaxWidth().padding(vertical = 2.dp)) {
        Row(Modifier.fillMaxWidth(), verticalAlignment = Alignment.CenterVertically) {
            LinkChip("📱 " + t["lkYou"], Color(0xFF1C3F5E))
            wires.forEachIndexed { i, w -> Box(Modifier.weight(1f).height(4.dp).background(w)); mid.getOrNull(i)?.let { (x, col) -> LinkChip(x, col) } }
            LinkChip("👤 " + c.nameFor(a), Color(0xFF1C3F5E))
        }
        Text(cap, Modifier.fillMaxWidth(), color = L_SUB, fontSize = 11.sp, lineHeight = 14.sp, textAlign = androidx.compose.ui.text.style.TextAlign.Center, maxLines = 2, overflow = TextOverflow.Ellipsis)
    }
}
@Composable
private fun LinkChip(x: String, col: Color) = Text(x, Modifier.widthIn(max = 104.dp).clip(CircleShape).background(col).padding(horizontal = 8.dp, vertical = 3.dp), color = Color.White, fontSize = 12.sp, fontWeight = FontWeight.Bold, maxLines = 1, overflow = TextOverflow.Ellipsis)

@Composable
fun MeBar(t: Map<String, String>, open: (String) -> Unit, profile: () -> Unit) {
    val c = Core; var q by rememberSaveable { mutableStateOf("") }; var msg by remember { mutableStateOf("") }; val focus = androidx.compose.ui.platform.LocalFocusManager.current
    LaunchedEffect(q.isBlank()) { c.finding = q.isNotBlank() }; DisposableEffect(Unit) { onDispose { c.finding = false } }
    fun go() { if (q.isBlank()) return; if (q.any { !it.isDigit() && it !in " +-()" }) { focus.clearFocus(); if (c.search(q).isEmpty() && c.contacts.values.none { it.name.contains(q.trim(), true) }) msg = t["fNone"]!!; return }; val r = c.find(q); focus.clearFocus(); if (r.startsWith("c:")) { q = ""; msg = ""; open(r) } else if (r == "wait") { msg = "🔎 ${t["dwait"]} ${c.look.lastOrNull()?.ph ?: ""}. ${t["findW"]}"; q = "" } else msg = t["d$r"] ?: "" }
    Column(Modifier.fillMaxWidth().padding(start = 8.dp, end = 8.dp, bottom = 8.dp)) {
        Row(Modifier.fillMaxWidth(), verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(8.dp)) {
            Row(Modifier.weight(1f).height(44.dp).clip(CircleShape).background(Color.White).border(1.dp, Color(0xFF5BA9FF), CircleShape), verticalAlignment = Alignment.CenterVertically) {
                Box(Modifier.weight(1f).padding(start = 14.dp), contentAlignment = Alignment.CenterStart) {
                    if (q.isEmpty()) Text(t["findH"]!!, color = Color(0xFF6B7780), fontSize = 14.sp, maxLines = 1, overflow = TextOverflow.Ellipsis)
                    androidx.compose.foundation.text.BasicTextField(q, { q = it.take(60); msg = "" }, Modifier.fillMaxWidth(), singleLine = true, textStyle = androidx.compose.ui.text.TextStyle(color = Color.Black, fontSize = 15.sp),
                        keyboardOptions = androidx.compose.foundation.text.KeyboardOptions(keyboardType = androidx.compose.ui.text.input.KeyboardType.Text, imeAction = androidx.compose.ui.text.input.ImeAction.Search),
                        keyboardActions = androidx.compose.foundation.text.KeyboardActions(onSearch = { go() }, onDone = { go() }))
                }
                Box(Modifier.size(44.dp).clip(CircleShape).background(Color(0xFF1654C0)).clickable { go() }, contentAlignment = Alignment.Center) { Text("🔍", fontSize = 18.sp) }
            }
            Row(Modifier.widthIn(max = 150.dp).height(44.dp).clip(CircleShape).background(Color(0xFF12263A)).border(1.dp, Color(0xFF5BA9FF), CircleShape).clickable(onClick = profile).padding(start = 3.dp, end = 10.dp), verticalAlignment = Alignment.CenterVertically) {
                Avatar(c.me(), c.nick, 38.dp); Text(c.nick, Modifier.padding(start = 8.dp).weight(1f, false), color = Color.White, fontWeight = FontWeight.Bold, fontSize = 14.sp, maxLines = 1, overflow = TextOverflow.Ellipsis); Text(" ✏", color = Color.White, fontSize = 13.sp)
            }
        }
        val s = q.trim().lowercase(); val dg = s.filter { it.isDigit() }.trimStart('0')
        val hits = if (s.isEmpty()) emptyList() else c.contacts.values.filter { !it.implicit && (it.name.lowercase().contains(s) || dg.length > 2 && it.phone.filter { x -> x.isDigit() }.contains(dg)) }.take(4)
        hits.forEach { ct -> Row(Modifier.fillMaxWidth().padding(top = 4.dp).card().clickable { q = ""; focus.clearFocus(); open("c:${ct.addr}") }.padding(6.dp), verticalAlignment = Alignment.CenterVertically) {
            Face(ct.addr, ct.name, c.reach(ct.addr) >= 0, 36.dp, 0); Column(Modifier.padding(start = 8.dp)) { Text(ct.name, style = MaterialTheme.typography.titleSmall); if (ct.phone.isNotEmpty()) Text(ct.phone, style = MaterialTheme.typography.bodySmall) } } }
        val found = remember(s, c.tick) { if (s.length < 2) emptyList() else c.search(s).take(30) }
        if (found.isNotEmpty()) Column(Modifier.padding(top = 4.dp).heightIn(max = 260.dp).verticalScroll(rememberScrollState())) { Text("💬 ${t["fHits"]}: ${found.size}", color = Color.White, fontSize = 12.sp)
            found.forEach { (k, m) -> Column(Modifier.fillMaxWidth().card().clickable { q = ""; focus.clearFocus(); c.jump = m.t; open(c.openId(k)) }.padding(horizontal = 10.dp, vertical = 6.dp)) {
                Row { Text(c.titleOf(k), Modifier.weight(1f), style = MaterialTheme.typography.titleSmall, maxLines = 1); Text(if (dayName(m.t, t) == t["today"]) hhmm(m.t) else dayName(m.t, t), fontSize = 11.sp, color = pal.sub) }
                Text((if (m.mine) t["you"] + ": " else "") + Place.short(m.text) + (if (m.tx.isNotEmpty()) " · " + m.tx else ""), style = MaterialTheme.typography.bodySmall, maxLines = 2, overflow = TextOverflow.Ellipsis) } } }
        if (msg.isNotEmpty()) Text(msg, Modifier.padding(top = 6.dp).clickable { msg = "" }, color = Color.White, fontSize = 13.sp)
    }
}
@Composable
fun ProfileDialog(t: Map<String, String>, close: () -> Unit) {
    val c = Core; val ctx = LocalContext.current; var nick by rememberSaveable { mutableStateOf(c.nick) }; var ph by rememberSaveable { mutableStateOf(c.myPhone) }; var err by remember { mutableStateOf("") }
    val pick = rememberLauncherForActivityResult(ActivityResultContracts.GetContent()) { u -> if (u != null) Thread { val b = thumb(ctx, u); android.os.Handler(android.os.Looper.getMainLooper()).post { if (b == null) err = t["profBad"]!! else { err = ""; c.setMyAvatar(b) } } }.start() }
    fun save() { if (nick.isNotBlank()) { c.setNick(nick); if (ph == c.myPhone || c.setMyPhone(ph)) close() else err = t["dbad"]!! } }
    val done = androidx.compose.foundation.text.KeyboardActions(onDone = { save() })      // на маленьком экране клавиатура прикрывает кнопку
    AlertDialog(onDismissRequest = close, modifier = Modifier.imePadding(), title = { Text(t["prof"]!!) }, text = { Column(Modifier.verticalScroll(androidx.compose.foundation.rememberScrollState())) {
        Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(12.dp)) {
            Box(Modifier.clickable { c.busyOut = System.currentTimeMillis(); pick.launch("image/*") }) { Avatar(c.me(), nick, 84.dp) }
            Column(verticalArrangement = Arrangement.spacedBy(6.dp)) { GButton({ c.busyOut = System.currentTimeMillis(); pick.launch("image/*") }, contentPadding = PaddingValues(12.dp, 8.dp)) { Text(t["profPic"]!!) }; if (c.myAv.isNotEmpty()) GButton({ c.setMyAvatar(null) }, kind = GKind.Light, contentPadding = PaddingValues(12.dp, 8.dp)) { Text(t["rmphoto"]!!) } }
        }
        OutlinedTextField(nick, { nick = it.filter { ch -> !ch.isISOControl() && ch != '|' }.take(20) }, label = { Text(t["nick"]!!) }, singleLine = true, modifier = Modifier.fillMaxWidth().padding(top = 8.dp), keyboardActions = done, keyboardOptions = androidx.compose.foundation.text.KeyboardOptions(imeAction = androidx.compose.ui.text.input.ImeAction.Done))
        OutlinedTextField(ph, { ph = it.take(24); err = "" }, label = { Text(t["myph"]!!) }, placeholder = { Text(t["dialH"]!!) }, singleLine = true, modifier = Modifier.fillMaxWidth(), keyboardActions = done, keyboardOptions = androidx.compose.foundation.text.KeyboardOptions(keyboardType = androidx.compose.ui.text.input.KeyboardType.Phone, imeAction = androidx.compose.ui.text.input.ImeAction.Done))
        if (err.isNotEmpty()) Text(err, color = MaterialTheme.colorScheme.error, style = MaterialTheme.typography.bodySmall)
        Text(t["profInfo"]!!, Modifier.padding(top = 6.dp), style = MaterialTheme.typography.bodySmall)
    } }, confirmButton = { GButton({ save() }) { Text(t["save"]!!) } }, dismissButton = { GButton(close, kind = GKind.Light) { Text(t["cancel"]!!) } })
}

@Composable
fun PlaceCard(lat: Double, lon: Double, acc: Int, t: Map<String, String>) {
    val ctx = LocalContext.current
    Column(Modifier.padding(horizontal = 12.dp, vertical = 4.dp)) {
        Text(Place.coords(lat, lon, ", ") + if (acc > 0) "\n${t["plAcc"]} $acc" else "", style = MaterialTheme.typography.bodySmall)
        GButton({ try { ctx.startActivity(Intent(Intent.ACTION_VIEW, Uri.parse(Place.url(lat, lon)))) } catch (e: Exception) { } }, Modifier.padding(top = 4.dp), contentPadding = PaddingValues(12.dp, 8.dp)) { Text(t["plOpen"]!!) }
    }
}
/** Определить место, показать его и отправить только после подтверждения. */
@Composable
fun PlaceDialog(t: Map<String, String>, close: () -> Unit, send: (String) -> Unit) {
    val ctx = LocalContext.current; var fix by remember { mutableStateOf<android.location.Location?>(null) }; var off by remember { mutableStateOf(false) }
    val perm = ContextCompat.checkSelfPermission(ctx, Manifest.permission.ACCESS_COARSE_LOCATION) == PackageManager.PERMISSION_GRANTED
    DisposableEffect(Core.resumeTick, perm) { val l = Locator(ctx) { fix = it }; off = perm && !l.start(); onDispose { l.stop() } }        // вернулись из настроек — пробуем снова
    AlertDialog(onDismissRequest = close, title = { Text("📍 " + t["place"]!!) }, text = { Column {
        val f = fix
        if (!perm) { Text(t["plNoPerm"]!!); GButton({ try { ctx.startActivity(Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS, Uri.parse("package:" + ctx.packageName))) } catch (e: Exception) { } }, kind = GKind.Orange) { Text(t["plSet"]!!) } }
        else if (off) { Text(t["plOff"]!!); GButton({ try { ctx.startActivity(Intent(Settings.ACTION_LOCATION_SOURCE_SETTINGS)) } catch (e: Exception) { } }, kind = GKind.Orange) { Text(t["plSet"]!!) } }
        else if (f == null) { Text("⏳ " + t["plWait"]!!); Text(t["plHint"]!!, style = MaterialTheme.typography.bodySmall) }
        else { PlaceCard(f.latitude, f.longitude, Math.round(f.accuracy), t); if (f.accuracy > 100) Text(t["plRough"]!!, color = MaterialTheme.colorScheme.error, style = MaterialTheme.typography.bodySmall) }
    } }, confirmButton = { GButton({ fix?.let { send(Place.text(it.latitude, it.longitude, it.accuracy)) } }, enabled = fix != null) { Text(t["send"]!!) } },
        dismissButton = { GButton(close, kind = GKind.Light) { Text(t["cancel"]!!) } })
}

class MainActivity : ComponentActivity() {
    override fun onCreate(b: Bundle?) {
        super.onCreate(b)
        enableEdgeToEdge()
        if (!Core.started && Core.shouldAutostart()) Core.begin(Core.nick)             // ник уже введён раньше: сразу в сеть, без экрана входа
        if (BuildConfig.SHOTS) Core.noGyro = intent.getBooleanExtra("nogyro", false); if (BuildConfig.SHOTS) Core.hudMs = intent.getLongExtra("hud", 2000)                     // только в проверочной сборке: робот читает экран дольше 2 секунд
        setContent { val p = pal; LaunchedEffect(p.dark) { androidx.core.view.WindowCompat.getInsetsController(window, window.decorView).let { it.isAppearanceLightStatusBars = !p.dark; it.isAppearanceLightNavigationBars = !p.dark } }
            LaunchedEffect(Core.pinOn) { if (Build.VERSION.SDK_INT >= 33) setRecentsScreenshotEnabled(!Core.pinOn) }      // скриншоты разрешены (просьба владельца); но с PIN-кодом в списке недавних программ переписка не видна
            LaunchedEffect(Core.videoTalk) { val f = android.view.WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON; if (Core.videoTalk) window.addFlags(f) else window.clearFlags(f) }      // видеоразговор: экран не гаснет в любом окне
            TalkTheme { if (Core.pip) PipView() else if (Core.locked) LockGate(this@MainActivity) else App() } }
    }
    // ---- маленькое окно поверх других программ ----
    private val canPip by lazy { Build.VERSION.SDK_INT >= 26 && packageManager.hasSystemFeature(PackageManager.FEATURE_PICTURE_IN_PICTURE) }
    private fun pipReady() = canPip && Core.state == "talk" && Core.remoteVideos.isNotEmpty() && !Core.busyUi && Core.rc.ses == null && Core.rc.ask == null && Core.duel.live == null && !Core.storm.open
    @androidx.annotation.RequiresApi(26)
    private fun pipParams(auto: Boolean): android.app.PictureInPictureParams { val a = Core.people().firstOrNull { Core.remoteVideos.containsKey("m:$it") }; val tall = a == null || Core.remoteScr["m:$a"] != true && Core.vtall
        return android.app.PictureInPictureParams.Builder().setAspectRatio(if (tall) android.util.Rational(9, 16) else android.util.Rational(16, 9)).apply { if (Build.VERSION.SDK_INT >= 31) { setAutoEnterEnabled(auto); setSeamlessResizeEnabled(false) } }.build() }
    fun goPip(): Boolean = pipReady() && try { enterPictureInPictureMode(pipParams(true)) } catch (e: Exception) { false }
    override fun onUserLeaveHint() { super.onUserLeaveHint(); if (Build.VERSION.SDK_INT < 31) goPip() }
    override fun onPictureInPictureModeChanged(on: Boolean, cfg: android.content.res.Configuration) { super.onPictureInPictureModeChanged(on, cfg); Core.pip = on; if (on) Core.left() else if (Core.shown) Core.back() }
    @Composable private fun PipView() {
        if (Core.remoteVideos.isNotEmpty()) VideoGrid(false, 0.dp) {} else Box(Modifier.fillMaxSize().background(Color.Black), contentAlignment = Alignment.Center) { Text("🎥", fontSize = 32.sp) }
        LaunchedEffect(Core.state) { if (Core.state == "idle") { delay(800); if (Core.pip) moveTaskToBack(false) } }                      // разговор закончился — окошко больше не нужно
    }
    override fun onNewIntent(i: Intent) { super.onNewIntent(i); if (BuildConfig.SHOTS) Core.noGyro = i.getBooleanExtra("nogyro", false); if (BuildConfig.SHOTS && i.hasExtra("hud")) Core.hudMs = i.getLongExtra("hud", 2000) }
    /** Открыть файл из переписки программой, которая есть на телефоне. */
    private fun openFile(uri: String, t: Map<String, String>) = try { val u = Uri.parse(uri); startActivity(Intent(Intent.ACTION_VIEW).setDataAndType(u, contentResolver.getType(u) ?: "*/*").addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION)) }
        catch (e: Exception) { android.widget.Toast.makeText(this, t["noopen"], android.widget.Toast.LENGTH_LONG).show() }
    override fun onStart() { super.onStart(); Core.shown = true; Core.back(); Notifs.clearMessages(this) }
    override fun onResume() { super.onResume(); Core.resumeTick++; Core.resumeUpdate(); TalkService.instance?.refresh() }
    override fun onStop() { Core.shown = false; if (!Core.pip) Core.left(); Player.stop(); Speaker.stop(); super.onStop() }
    // Приложение больше не останавливает связь при закрытии экрана: её держит TalkService.

    @Composable fun App() {
        val c = Core
        var draft by remember { mutableStateOf("") }
        var newGroup by remember { mutableStateOf(false) }
        var confirmClear by remember { mutableStateOf(false) }
        var gName by remember { mutableStateOf("") }
        val sel = remember { mutableStateListOf<String>() }
        var rem by remember { mutableStateOf(true) }
        var addDlg by remember { mutableStateOf(false) }
        var pasteTxt by remember { mutableStateOf("") }
        var addErr by remember { mutableStateOf(false) }
        var editAddr by remember { mutableStateOf<String?>(null) }
        var editName by remember { mutableStateOf("") }
        var editPh by remember { mutableStateOf("") }
        var phErr by remember { mutableStateOf(false) }
        var dialNo by remember { mutableStateOf("") }
        var dialMsg by remember { mutableStateOf("") }
        var myPh by remember { mutableStateOf<String?>(null) }
        var myPhErr by remember { mutableStateOf(false) }
        var wipeAsk by remember { mutableStateOf<Pair<String, Boolean>?>(null) }
        var prof by rememberSaveable { mutableStateOf(false) }
        var menu by remember { mutableStateOf(false) }
        var callMin by remember { mutableStateOf(false) }          // видеоразговор свёрнут
        val clip = LocalClipboardManager.current
        val ctx = LocalContext.current
        val df = remember { SimpleDateFormat("dd.MM HH:mm", Locale.getDefault()) }
        val t = S[c.lang]!!
        @Suppress("UNUSED_VARIABLE") val tk = c.tick               // перерисовка при поиске устройств

        val perms = remember {
            buildList {
                add(Manifest.permission.RECORD_AUDIO); add(Manifest.permission.CAMERA); add(Manifest.permission.ACCESS_FINE_LOCATION); add(Manifest.permission.ACCESS_COARSE_LOCATION)
                if (Build.VERSION.SDK_INT >= 31) { add(Manifest.permission.BLUETOOTH_SCAN); add(Manifest.permission.BLUETOOTH_ADVERTISE); add(Manifest.permission.BLUETOOTH_CONNECT) }
                if (Build.VERSION.SDK_INT >= 33) { add(Manifest.permission.NEARBY_WIFI_DEVICES); add(Manifest.permission.POST_NOTIFICATIONS) }
            }.toTypedArray()
        }
        val askPerms = rememberLauncherForActivityResult(ActivityResultContracts.RequestMultiplePermissions()) {
            c.begin(c.nick)
            try { if (!Diag.batteryOk(ctx) && !c.toldOnce("batt")) { c.told("batt"); startActivity(Diag.batteryIntent(ctx)) } } catch (e: Exception) { }      // один вопрос Android: разрешить работу в фоне
        }
        val picker = rememberLauncherForActivityResult(ActivityResultContracts.OpenDocument()) { uri ->
            val k = c.open; if (uri != null && k != null) c.files?.offer(uri, c.fileTo(k))
        }
        var att by remember { mutableStateOf(false) }
        var shot by rememberSaveable { mutableStateOf("") }        // «куда|файл»: камера может вытеснить программу из памяти
        val camera = rememberLauncherForActivityResult(ActivityResultContracts.TakePicture()) { val s = shot; shot = ""; if ('|' in s) c.sendShot(java.io.File(s.substringAfter('|')), s.substringBefore('|')) }
        fun shoot() {
            val k = c.open ?: return; val f = c.newShot(); shot = "$k|${f.path}"
            c.busyOut = System.currentTimeMillis(); try { camera.launch(androidx.core.content.FileProvider.getUriForFile(ctx, "$packageName.fileprovider", f)) } catch (e: Exception) { shot = ""; android.widget.Toast.makeText(ctx, t["camNo"], android.widget.Toast.LENGTH_LONG).show() }
        }
        val askCamera = rememberLauncherForActivityResult(ActivityResultContracts.RequestPermission()) { if (it) shoot() else android.widget.Toast.makeText(ctx, t["camNo"], android.widget.Toast.LENGTH_LONG).show() }
        var placeFor by remember { mutableStateOf<String?>(null) }     // кому отправляем место; null — окно закрыто
        val askPlace = rememberLauncherForActivityResult(ActivityResultContracts.RequestMultiplePermissions()) { placeFor = c.open }
        val photoPicker = rememberLauncherForActivityResult(ActivityResultContracts.GetContent()) { uri ->
            val a = editAddr; if (uri != null && a != null) c.setPhoto(a, uri)
        }
        // телефонная книга: Android показывает свой список и отдаёт нам только один выбранный номер, разрешение на все контакты не нужно
        val book = rememberLauncherForActivityResult(ActivityResultContracts.StartActivityForResult()) { r ->
            r.data?.data?.let { u -> try { contentResolver.query(u, arrayOf(android.provider.ContactsContract.CommonDataKinds.Phone.NUMBER), null, null, null)?.use { q -> if (q.moveToFirst()) { dialNo = q.getString(0) ?: ""; dialMsg = "" } } } catch (e: Exception) { } }
        }
        fun dial(m: String) { val r = c.dial(dialNo, m); dialMsg = when (r) { "ring", "wait" -> { dialNo = ""; "" }; else -> t["d$r"]!! } }
        val pageState = rememberLazyListState()                // место на странице сохраняется, когда открывают переписку и возвращаются
        BackHandler(c.open != null) { c.open = null }

        val video = c.state == "talk" && (c.localVideo != null || c.remoteVideos.isNotEmpty())
        if (canPip && Build.VERSION.SDK_INT >= 31) { val ready = video && c.remoteVideos.isNotEmpty() && !c.busyUi && c.duel.live == null && !c.storm.open; val scr = c.remoteScr.values.any { it }; LaunchedEffect(ready, scr, c.vtall) { try { setPictureInPictureParams(pipParams(ready)) } catch (e: Exception) { } } }      // Android сам оставит окошко при жесте «домой»
        LaunchedEffect(video) { callMin = false }
        BackHandler(video && !callMin) { callMin = true }
        // согласие на показ экрана спрашивает сам Android; ответ ждём здесь, а не в панели: она может спрятаться
        val askScr = rememberLauncherForActivityResult(ActivityResultContracts.StartActivityForResult()) { r -> Upright.done(this@MainActivity) { c.busyUi = false; r.data?.let { if (r.resultCode == RESULT_OK) c.startScreen(it) } } }
        val share: () -> Unit = { if (c.scrOn) c.stopScreen() else try { c.busyUi = true; c.busyOut = System.currentTimeMillis(); val mp = getSystemService(android.media.projection.MediaProjectionManager::class.java)
            Upright.ask(this@MainActivity) { try { askScr.launch(if (Build.VERSION.SDK_INT >= 34) mp.createScreenCaptureIntent(android.media.projection.MediaProjectionConfig.createConfigForDefaultDisplay()) else mp.createScreenCaptureIntent()) } catch (e: Exception) { c.busyUi = false; c.scrErr = true } } } catch (e: Exception) { c.busyUi = false; c.scrErr = true } }
        // ---- видеоразговор: видео на весь экран, панели поверх него прячутся через 2 секунды; касание возвращает их ----
        if (video && !callMin) {
            var hud by remember { mutableStateOf(true) }; var poke by remember { mutableIntStateOf(0) }; val touch = remember { booleanArrayOf(false, false) }      // палец на экране; идёт жест
            val voiced = remember { getSystemService(android.view.accessibility.AccessibilityManager::class.java)?.isTouchExplorationEnabled == true }          // экран читают вслух — ничего не прячем
            val rcOn = c.rcOn() != null; LaunchedEffect(rcOn, RcView.panel) { hud = !rcOn || RcView.panel }
            val may = !rcOn && c.remoteVideos.isNotEmpty() && !c.scrOn && !c.busyUi && c.asks.isEmpty() && c.verifyQ.isEmpty() && !voiced
            LaunchedEffect(hud, poke, may) { if (hud && may) { do delay(c.hudMs) while (touch[0]); hud = false } }
            LaunchedEffect(may, rcOn) { if (!may && !rcOn) hud = true }
            val bars = remember { androidx.core.view.WindowCompat.getInsetsController(window, window.decorView).apply { systemBarsBehavior = androidx.core.view.WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE } }
            LaunchedEffect(hud) { val x = androidx.core.view.WindowInsetsCompat.Type.systemBars(); if (hud) bars.show(x) else bars.hide(x) }
            DisposableEffect(Unit) { onDispose { bars.show(androidx.core.view.WindowInsetsCompat.Type.systemBars()) } }
            Box(Modifier.fillMaxSize().background(Color.Black).pointerInput(Unit) {
                awaitPointerEventScope { while (true) {
                    val d = awaitPointerEvent(androidx.compose.ui.input.pointer.PointerEventPass.Initial).changes.any { it.pressed }
                    if (d && !touch[0]) touch[1] = false; if (!d && touch[0] && !touch[1] && c.rcOn() == null) hud = true; touch[0] = d; if (hud) poke++
                } }
            }) {
                var topH by remember { mutableIntStateOf(0) }; val dens = androidx.compose.ui.platform.LocalDensity.current
                Box(if (rcOn && RcView.kb) Modifier.fillMaxSize().imePadding().padding(top = 76.dp, bottom = 112.dp) else Modifier.fillMaxSize()) { VideoGrid(hud, with(dens) { topH.toDp() }) { touch[1] = true; if (may) hud = false } }      // печатаем — экран собеседника остаётся виден над клавиатурой
                Column(Modifier.fillMaxWidth().align(Alignment.TopCenter)) {
                    Box(Modifier.fillMaxWidth().onSizeChanged { topH = it.height }) { if (hud) Box(Modifier.background(Color(0xD90B1B2B)).windowInsetsPadding(WindowInsets.safeDrawing.only(WindowInsetsSides.Top + WindowInsetsSides.Horizontal))) { LinkBar(t, true) } }
                    if (!c.scrOn && !rcOn) c.localVideo?.let { lv -> key(lv) { VideoView(lv, true, true, Modifier.align(Alignment.End).padding(8.dp).size(84.dp, 112.dp)) } }
                }
                if (hud) Column(Modifier.fillMaxWidth().align(Alignment.BottomCenter).background(MaterialTheme.colorScheme.background.copy(alpha = 0.88f)).windowInsetsPadding(WindowInsets.safeDrawing.only(WindowInsetsSides.Bottom + WindowInsetsSides.Horizontal)).padding(horizontal = 10.dp, vertical = 6.dp).verticalScroll(rememberScrollState())) {
                    if (c.remoteVideos.keys.any { c.remoteScr[it] != true }) ColorBar(t); CallPanel(t, true, true, share) { callMin = true } }
                RcBar(t)
            }
        }
        else Column(Modifier.safeDrawingPadding().fillMaxSize()) {
val page = c.started && c.open == null                    // вкладки: вся страница прокручивается целиком, вместе с шапкой
            val head: @Composable () -> Unit = { Banner(c.lang, t["tagline"]!!, { if (c.started) { MeBar(t, { c.open = it }) { prof = true }; LinkBar(t) } }, c.state != "idle" || c.open != null) { c.changeLang(if (c.lang == "ru") "en" else "ru") } }
            if (!page) head()
            Column(Modifier.weight(1f).fillMaxWidth().padding(horizontal = if (page) 0.dp else 12.dp, vertical = if (page) 0.dp else 8.dp)) {
            if (!c.started) {
                OutlinedTextField(c.nick, { c.nick = it.filter { ch -> !ch.isISOControl() && ch != '|' }.take(20) }, label = { Text(t["nick"]!!) }, singleLine = true, modifier = Modifier.fillMaxWidth())
                Spacer(Modifier.height(8.dp))
                GButton({ if (c.nick.isNotBlank()) askPerms.launch(perms) }) { Text(t["go"]!!) }
            } else {
                val id = c.open
                if (id == null) {
                    val conn = c.net?.connected ?: emptySet()
                    val news = (c.net?.names?.entries?.toList() ?: emptyList()).filter { (pid, nm) -> !pid.startsWith("m:") && (c.addrOf(pid)?.let { c.canAdd(it) } ?: c.contacts.values.none { it.name == nm }) }
                    val people = c.contacts.values.filter { !it.implicit }.map { it to (c.reach(it.addr) >= 0) }.sortedWith(compareBy({ !it.second }, { it.first.name.lowercase() }))
                    val rows = c.chatRows()
                    var toldN by remember { mutableIntStateOf(0) }; val probs = remember(c.resumeTick, c.refreshing, toldN) { Diag.check(ctx).filter { !c.toldOnce(it.key) } }      // о разрешении напоминаем один раз и навсегда запоминаем
                    val nerr = c.net?.nearbyErr ?: ""
                    // поиск: строка и найденное всегда наверху, даже когда открылась клавиатура
                    LaunchedEffect(c.finding) { if (c.finding) repeat(8) { pageState.scrollToItem(0); kotlinx.coroutines.delay(150) } }
                    LazyColumn(Modifier.weight(1f).fillMaxWidth(), state = pageState, contentPadding = PaddingValues(start = 12.dp, end = 12.dp, bottom = 12.dp)) {
                    if (c.tick < 0) return@LazyColumn                    // список обновляется вместе со связью
                    item(key = "head") { Column(Modifier.fillMaxWidth()) {
                    Box(Modifier.layout { m, k -> val p = 12.dp.roundToPx(); val x = m.measure(k.copy(minWidth = k.maxWidth + 2 * p, maxWidth = k.maxWidth + 2 * p)); layout(k.maxWidth, x.height) { x.place(-p, 0) } }) { head() }      // шапка — на всю ширину, без полей
                    // ---- вкладки ----
                    Row(Modifier.fillMaxWidth().padding(vertical = 6.dp), horizontalArrangement = Arrangement.spacedBy(4.dp)) {
                        listOf("t_near", "t_con", "t_calls", "t_more").forEachIndexed { i, k ->
                            PicTab(tabPic(c.lang, i, c.tab == i), t[k]!!, c.tab == i, { c.tab = i }, Modifier.weight(1f))
                        }
                    }
                    if (c.tab == 0 || c.tab == 1) {
                        Image(painterResource(byLang(c.lang, R.drawable.btn_refresh_n_ru, R.drawable.btn_refresh_n_en)), t["refresh"]!!, Modifier.widthIn(max = 420.dp).fillMaxWidth().align(Alignment.CenterHorizontally).alpha(if (c.refreshing) 0.45f else 1f)
                            .clip(CircleShape).clickable(enabled = !c.refreshing) { c.refreshLinks() }, contentScale = ContentScale.FillWidth)
                        if (c.refreshing) Text(t["refreshing"]!!, Modifier.align(Alignment.CenterHorizontally), style = MaterialTheme.typography.bodySmall)
                        Spacer(Modifier.height(6.dp))
                    }
                    } }
                    when (c.tab) {
                        0 -> { // ===== Рядом + группы =====
                            if (c.linkStep.isNotEmpty()) item { LinkSteps(t) }
                            else if (c.directOn && c.directSt != "off") item { Text(c.directSay(t), Modifier.fillMaxWidth().padding(vertical = 4.dp), style = MaterialTheme.typography.bodyMedium) }
                            if (c.xfers.any { it.vm == null }) item { val xt = c.xferTick; val fs = c.files; if (fs != null) Column { c.xfers.filter { it.vm == null }.forEach { x -> FileBar(x, fs, t, xt, c.nameOf(x.addr)) { c.open = "c:" + x.addr } } } }
                            if (probs.isNotEmpty() || nerr.isNotEmpty()) item { Column(Modifier.fillMaxWidth().card().padding(8.dp)) {
                                Text("⚠️ " + t["d_title"]!!, style = MaterialTheme.typography.titleSmall)
                                probs.forEach { p -> Row(verticalAlignment = Alignment.CenterVertically) {
                                    Text("• " + t[p.key]!!, Modifier.weight(1f), style = MaterialTheme.typography.bodySmall)
                                    p.fix?.let { fx -> GButton({ if (p.key in Diag.ONCE) c.told(p.key); try { startActivity(fx) } catch (e: Exception) { } }, kind = GKind.Orange, contentPadding = PaddingValues(10.dp, 6.dp)) { Text(t[if (p.key == "d_shade") "hide" else "fix"]!!) } }
                                    if (p.key in Diag.ONCE) Text("✕", Modifier.clip(CircleShape).clickable { c.told(p.key); toldN++ }.padding(horizontal = 12.dp, vertical = 8.dp).semantics { contentDescription = t["noMore"]!! }, fontSize = 18.sp)
                                } }
                                if (nerr.isNotEmpty()) Text("${t["d_near"]} ${nerr.take(120)}", style = MaterialTheme.typography.bodySmall)
                            } }
                                item {
                                    if (people.isEmpty()) Text(t["nocon"]!!) else {
                                        Text("👤 ${t["conOn"]} ${people.count { it.second }} ${t["of"]} ${people.size}", style = MaterialTheme.typography.titleMedium)
                                        LazyRow(Modifier.fillMaxWidth().padding(vertical = 6.dp), horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                                            items(people) { (ct, on) ->
                                                Column(Modifier.width(66.dp).clickable { draft = ""; c.open = "c:${ct.addr}" }, horizontalAlignment = Alignment.CenterHorizontally) {
                                                    Face(ct.addr, ct.name, on, 52.dp, c.unread["c:${ct.addr}"] ?: 0)
                                                    Text(ct.name, maxLines = 1, overflow = TextOverflow.Ellipsis, fontWeight = if (on) FontWeight.Bold else FontWeight.Normal, style = MaterialTheme.typography.bodySmall)
                                                }
                                            }
                                        }
                                    }
                                }
                                if (news.isNotEmpty()) item { Text("📡 " + t["nearNew"]!!, style = MaterialTheme.typography.titleMedium) }
                                items(news) { (pid, name) ->
                                    val ok = pid in conn; val a = c.addrOf(pid)
                                    Column(Modifier.fillMaxWidth().card().clickable { draft = ""; c.open = pid }.padding(8.dp)) {
                                        Row(verticalAlignment = Alignment.CenterVertically) {
                                            Image(painterResource(byLang(c.lang, R.drawable.btn_device_ru, R.drawable.btn_device_en)), null, Modifier.height(44.dp)); Spacer(Modifier.width(10.dp))
                                            Text("$name · ${if (ok) t["on"]!! else t["search"]!!}", Modifier.weight(1f), fontWeight = FontWeight.Bold)
                                        }
                                        if (ok) Row(Modifier.fillMaxWidth().padding(top = 6.dp), horizontalArrangement = Arrangement.spacedBy(12.dp, Alignment.End), verticalAlignment = Alignment.CenterVertically) {
                                            if (a != null) PicButton(R.drawable.btn_addc_s, t["tocon"]!!, { c.addContactNearby(pid) }, height = 42.dp)
                                            for (m in listOf("a", "w", "v")) CallPic(m, t, { c.ring(pid, m) }, 42.dp, c.state == "idle")
                                        }
                                    }
                                }
                                item {
                                    Row(Modifier.fillMaxWidth().padding(top = 8.dp), verticalAlignment = Alignment.CenterVertically) {
                                        Text("💬 " + t["chats"]!!, Modifier.weight(1f), style = MaterialTheme.typography.titleMedium)
                                        PicButton(byLang(c.lang, R.drawable.btn_neww_ru, R.drawable.btn_neww_en), t["newg"]!!, { sel.clear(); gName = ""; newGroup = true }, height = 42.dp)
                                    }
                                    if (rows.isEmpty()) Text(t["nochats"]!!)
                                }
                                items(rows, key = { it.key }) { w ->
                                    val g = if (w.key.startsWith("g:")) c.groups[w.key.removePrefix("g:")] else null; val m = w.last
                                    Row(Modifier.fillMaxWidth().card().clickable { draft = ""; c.open = w.id }.padding(8.dp), verticalAlignment = Alignment.CenterVertically) {
                                        Face(w.addr, if (g != null) "👥" else w.title, w.online, 44.dp, 0)
                                        Column(Modifier.weight(1f).padding(horizontal = 10.dp)) {
                                            Text(w.title, maxLines = 1, overflow = TextOverflow.Ellipsis, style = MaterialTheme.typography.titleSmall)
                                            val ty = typingText(w.key, t); if (ty.isNotEmpty()) Text(ty, color = Color(0xFF16A34A), fontStyle = FontStyle.Italic, fontWeight = FontWeight.Bold, maxLines = 1, style = MaterialTheme.typography.bodySmall) else
                                            Text(if (m != null) (if (m.mine) c.mark(w.key, m).let { if (it.isEmpty()) "" else "$it " } + t["you"] + ": " else "") + Place.short(m.text) else g?.members?.joinToString(", ") { it.name } ?: "", maxLines = 1, overflow = TextOverflow.Ellipsis, style = MaterialTheme.typography.bodySmall)
                                        }
                                        Column(Modifier.padding(end = 6.dp), horizontalAlignment = Alignment.End) {
                                            if (m != null && m.t > 0) Text(if (dayName(m.t, t) == t["today"]) hhmm(m.t) else dayName(m.t, t), fontSize = 11.sp, color = pal.sub)
                                            Unread(c.unread[w.key] ?: 0)
                                        }
                                        CallPic("a", t, { if (g != null) c.ringGroup(g, "a") else if (w.addr != null) c.targetFor(w.addr)?.let { c.ring(it, "a") } else c.ring(w.id, "a") }, 40.dp, w.online && c.state == "idle")
                                    }
                                }
                        }
                        1 -> { // ===== Контакты =====
                            item { Row(verticalAlignment = Alignment.CenterVertically) {
                                Text("${t["conOn"]} ${c.contacts.values.count { !it.implicit && c.reach(it.addr) >= 0 }} ${t["of"]} ${c.contacts.values.count { !it.implicit }}", Modifier.weight(1f), style = MaterialTheme.typography.titleMedium)
                                PicButton(byLang(c.lang, R.drawable.btn_addc_ru, R.drawable.btn_addc_en), t["addc"]!!, { pasteTxt = ""; addErr = false; addDlg = true }, height = 60.dp)
                            } }
                            if (c.contacts.values.none { !it.implicit }) item { Text(t["nocon"]!!) }
                                items(c.contacts.values.filter { !it.implicit }.sortedWith(compareBy({ c.reach(it.addr) < 0 }, { it.name.lowercase() }))) { ct ->
                                    val r = c.reach(ct.addr)
                                    Column(Modifier.fillMaxWidth().card().clickable { draft = ""; c.open = "c:${ct.addr}" }.padding(8.dp)) { Row(verticalAlignment = Alignment.CenterVertically) {
                                        Face(ct.addr, ct.name, r >= 0, 44.dp, c.unread["c:${ct.addr}"] ?: 0)
                                        Column(Modifier.weight(1f).padding(horizontal = 10.dp)) {
                                            Text(ct.name, style = MaterialTheme.typography.titleSmall)
                                            if (ct.phone.isNotEmpty()) Text(ct.phone, style = MaterialTheme.typography.bodySmall)
                                            Text(if (r == 0) t["direct"]!! else if (r == WAN) t["viaInet"]!! else if (r == WAN - 1) t["viaGw"]!! else if (r > 0) "${t["viaMesh"]} $r" else t["offl"]!!, style = MaterialTheme.typography.bodySmall)
                                        }
                                        GButton({ editName = ct.name; editPh = ct.phone; phErr = false; editAddr = ct.addr }, kind = GKind.Light, contentPadding = PaddingValues(10.dp, 6.dp)) { Text("✏") }
                                        }
                                        if (r >= 0 && c.state == "idle") Row(Modifier.fillMaxWidth().padding(top = 4.dp), horizontalArrangement = Arrangement.spacedBy(14.dp, Alignment.End), verticalAlignment = Alignment.CenterVertically) {
                                            for (m in listOf("a", "w", "v")) if (m != "v" || !c.isFar(ct.addr)) CallPic(m, t, { c.targetFor(ct.addr)?.let { c.ring(it, m) } }, 42.dp, c.canTalk(ct.addr))
                                        }
                                    }
                                }
                        }
                        2 -> { // ===== Журнал звонков (только на этом телефоне) =====
                            item { Column(Modifier.fillMaxWidth().card().padding(10.dp)) {
                                OutlinedTextField(dialNo, { dialNo = it.take(24); dialMsg = "" }, label = { Text(t["dialT"]!!) }, placeholder = { Text(t["dialH"]!!) }, singleLine = true, modifier = Modifier.fillMaxWidth(),
                                    keyboardOptions = androidx.compose.foundation.text.KeyboardOptions(keyboardType = androidx.compose.ui.text.input.KeyboardType.Phone))
                                Row(Modifier.fillMaxWidth().padding(top = 6.dp), horizontalArrangement = Arrangement.spacedBy(6.dp), verticalAlignment = Alignment.CenterVertically) {
                                    GButton({ try { book.launch(Intent(Intent.ACTION_PICK, android.provider.ContactsContract.CommonDataKinds.Phone.CONTENT_URI)) } catch (e: Exception) { } }, kind = GKind.Light, contentPadding = PaddingValues(10.dp, 8.dp)) { Text("📒") }
                                    Spacer(Modifier.weight(1f))
                                    val dOk = dialNo.isNotBlank() && c.state == "idle"
                                    PicButton(byLang(c.lang, R.drawable.btn_call_ru, R.drawable.btn_call_en), t["pcall"]!!, { dial("a") }, height = 54.dp, enabled = dOk)
                                    for (m in listOf("w", "v")) { Spacer(Modifier.width(4.dp)); CallPic(m, t, { dial(m) }, 48.dp, dOk) }
                                }
                                if (dialMsg.isNotEmpty()) Text(dialMsg, color = MaterialTheme.colorScheme.error, style = MaterialTheme.typography.bodySmall)
                                c.look.toList().forEach { l -> Row(verticalAlignment = Alignment.CenterVertically) { Text("🔎 ${t["dwait"]} ${l.ph}", Modifier.weight(1f), style = MaterialTheme.typography.bodySmall); TextButton({ c.lookEnd(l) }) { Text("✖") } } }
                                if (c.look.isNotEmpty()) Text(t["dwait2"]!!, style = MaterialTheme.typography.bodySmall)
                            } }
                            if (c.callLog.isEmpty()) item { Text(t["nocalls"]!!) }
                                items(c.callLog.toList()) { r ->
                                    val nm = if (r.key.startsWith("c:")) c.contacts[r.key.removePrefix("c:")]?.name ?: r.name else r.name
                                    Row(Modifier.fillMaxWidth().card().padding(horizontal = 8.dp, vertical = 6.dp), verticalAlignment = Alignment.CenterVertically) {
                                        Text(when (r.dir) { "out" -> "↗"; "in" -> "↙"; else -> "✖" }, Modifier.width(28.dp),
                                            color = if (r.dir == "miss") MaterialTheme.colorScheme.error else MaterialTheme.colorScheme.onSurface)
                                        Column(Modifier.weight(1f)) {
                                            Text(nm + when (r.mode) { "w" -> " 🎙"; "v" -> " 🎥"; else -> "" }, style = MaterialTheme.typography.titleSmall)
                                            Text(df.format(Date(r.t)) + if (r.dur > 0) " · %d:%02d".format(r.dur / 60, r.dur % 60) else "", style = MaterialTheme.typography.bodySmall)
                                        }
                                        PicButton(R.drawable.btn_delete_s, t["pdel"]!!, { c.deleteCallRec(r) }, height = 34.dp)
                                    }
                                }
                            if (c.callLog.isNotEmpty()) item { GButton({ c.clearCallLog() }, Modifier.padding(top = 6.dp), kind = GKind.Light) { Text(t["clearcalls"]!!) } }
                        }
                        else -> { // ===== Ещё: ретранслятор, безопасность =====
                                item { Column(Modifier.fillMaxWidth().panel().padding(12.dp)) {
                                    Text(t["upd_title"]!!, style = MaterialTheme.typography.titleSmall)
                                    Text("${t["upd_ver"]}: ${BuildConfig.VERSION_NAME}", style = MaterialTheme.typography.bodySmall)
                                    val us = when (c.upd) { "checking" -> t["upd_checking"]!!; "none" -> t["upd_none"]!!; "downloading" -> (if (c.updWait) t["upd_wait"]!! else "${t["upd_down"]} ${c.updInfo}") + ": ${c.updPct}%" + (if (c.updAll > 0) " · %.1f / %.1f MB".format(c.updDone / 1048576.0, c.updAll / 1048576.0) else "")
                                        "ready", "loaded" -> t["upd_ready"]!!; "need_perm" -> t["upd_perm"]!!; "error" -> "${t["upd_err"]} ${c.updInfo}"; "norepo" -> t["upd_norepo"]!!; "badkey" -> t["upd_badkey"]!!; else -> "" }
                                    if (us.isNotEmpty()) Text(us, style = MaterialTheme.typography.bodySmall)
                                    GButton({ c.updateApp() }, Modifier.fillMaxWidth().padding(vertical = 6.dp), enabled = c.upd != "checking" && c.upd != "downloading", contentPadding = PaddingValues(12.dp)) {
                                        Text("🔄 " + t["upd_btn"]!!, fontSize = 16.sp) }
                                } }
                                item { Column(Modifier.fillMaxWidth().panel().padding(12.dp)) {
                                    Text("📱 " + t["myph"]!!, style = MaterialTheme.typography.titleSmall)
                                    Row(verticalAlignment = Alignment.CenterVertically) {
                                        OutlinedTextField(myPh ?: c.myPhone, { myPh = it.take(24); myPhErr = false }, Modifier.weight(1f), placeholder = { Text(t["dialH"]!!) }, singleLine = true, isError = myPhErr,
                                            keyboardOptions = androidx.compose.foundation.text.KeyboardOptions(keyboardType = androidx.compose.ui.text.input.KeyboardType.Phone))
                                        Spacer(Modifier.width(6.dp)); GButton({ if (c.setMyPhone(myPh ?: c.myPhone)) myPh = null else myPhErr = true }, contentPadding = PaddingValues(12.dp, 8.dp)) { Text(t["save"]!!) }
                                    }
                                    if (myPhErr) Text(t["dbad"]!!, color = MaterialTheme.colorScheme.error, style = MaterialTheme.typography.bodySmall)
                                    Text(t["myphinfo"]!!, style = MaterialTheme.typography.bodySmall)
                                } }
                                item { Column(Modifier.fillMaxWidth().panel().padding(12.dp)) {
                                    @Suppress("UNUSED_VARIABLE") val rt = c.resumeTick
                                    val okN = NotificationManagerCompat.from(this@MainActivity).areNotificationsEnabled()
                                    val okB = getSystemService(PowerManager::class.java).isIgnoringBatteryOptimizations(packageName)
                                    val okF = Build.VERSION.SDK_INT < 34 || getSystemService(NotificationManager::class.java).canUseFullScreenIntent()
                                    Text(t["ready"]!!, style = MaterialTheme.typography.titleSmall)
                                    Check(okN, t["r_notif"]!!, t["fix"]!!) { startActivity(Intent(Settings.ACTION_APP_NOTIFICATION_SETTINGS).putExtra(Settings.EXTRA_APP_PACKAGE, packageName)) }
                                    Check(okB, t["r_batt"]!!, t["fix"]!!) { startActivity(Intent(Settings.ACTION_REQUEST_IGNORE_BATTERY_OPTIMIZATIONS, Uri.parse("package:$packageName"))) }
                                    Check(okF, t["r_fsi"]!!, t["fix"]!!) { if (Build.VERSION.SDK_INT >= 34) startActivity(Intent(Settings.ACTION_MANAGE_APP_USE_FULL_SCREEN_INTENT, Uri.parse("package:$packageName"))) }
                                    Text(t["r_oem"]!!, style = MaterialTheme.typography.bodySmall)
                                    if (Diag.oemAutostart()) GButton({ Diag.openOem(ctx) }, kind = GKind.Orange, contentPadding = PaddingValues(10.dp, 6.dp)) { Text(t["oem"]!!) }
                                    Row(Modifier.padding(top = 6.dp), verticalAlignment = Alignment.CenterVertically) {
                                        Text(t["awake"]!!, Modifier.weight(1f), style = MaterialTheme.typography.titleSmall)
                                        Switch(c.awakeOn, { c.setAwake(it) })
                                    }
                                    Text(t["awakeinfo"]!!, style = MaterialTheme.typography.bodySmall)
                                } }
                                item { RcCard(t) }
                                item { LookCard(t) }
                                item { LockCard(t) }
                                item { ChatCard(t) }
                                item { Column(Modifier.fillMaxWidth().panel().padding(12.dp)) {
                                    Row(verticalAlignment = Alignment.CenterVertically) {
                                        Text(t["inet"]!!, Modifier.weight(1f), style = MaterialTheme.typography.titleSmall)
                                        Switch(c.inetOn, { c.setInet(it) })
                                    }
                                    if (c.inetOn) Text(if (c.inetUp) t["inet_on"]!! else t["inet_off"]!!, style = MaterialTheme.typography.bodySmall)
                                    Text(t["inetinfo"]!!, Modifier.padding(bottom = 8.dp), style = MaterialTheme.typography.bodySmall)
                                    if (c.inetOn) { Row(verticalAlignment = Alignment.CenterVertically) { Text(t["srvv"]!!, Modifier.weight(1f), style = MaterialTheme.typography.titleSmall); Switch(c.srvVoice, { c.switchSrv(it) }) }
                                        Text(t["srvvTip"]!!, Modifier.padding(bottom = 8.dp), style = MaterialTheme.typography.bodySmall) }
                                } }
                                item { Column(Modifier.fillMaxWidth().panel().padding(12.dp)) {
                                    Row(verticalAlignment = Alignment.CenterVertically) { Text(t["direct"]!!, Modifier.weight(1f), style = MaterialTheme.typography.titleSmall); Switch(c.directOn, { c.switchDirect(it) }) }
                                    if (c.directOn) Text(c.directSay(t), style = MaterialTheme.typography.bodySmall)
                                    Text(t["directTip"]!!, style = MaterialTheme.typography.bodySmall)
                                } }
                                item { Column(Modifier.fillMaxWidth().panel().padding(12.dp)) {
                                    Row(verticalAlignment = Alignment.CenterVertically) {
                                        Text(t["relay"]!!, Modifier.weight(1f), style = MaterialTheme.typography.titleSmall)
                                        Switch(c.relayOn, { c.setRelay(it) })
                                    }
                                    Text(t["relayinfo"]!!, style = MaterialTheme.typography.bodySmall)
                                    Text("${t["relayed"]} ${c.relayKb}", Modifier.padding(top = 4.dp), style = MaterialTheme.typography.bodySmall)
                                } }
                                item { Column(Modifier.fillMaxWidth().panel().padding(12.dp)) {
                                    Text(t["privnote"]!!, Modifier.padding(top = 8.dp), style = MaterialTheme.typography.bodySmall)
                                    Text("${t["myfp"]}: ${c.myFp}", Modifier.padding(top = 8.dp), style = MaterialTheme.typography.bodySmall)
                                    Text(t["trusted"]!!, Modifier.padding(top = 8.dp), style = MaterialTheme.typography.titleSmall)
                                    val tr = Trust.all()
                                    if (tr.isEmpty()) Text(t["none"]!!)
                                    tr.forEach { (n, fp) -> Row(verticalAlignment = Alignment.CenterVertically) {
                                        Text("$n · ${Ident.short(fp)}", Modifier.weight(1f), style = MaterialTheme.typography.bodySmall)
                                        PicButton(R.drawable.btn_delete_s, t["pdel"]!!, { c.forgetTrust(n) }, height = 32.dp) } }
                                    GButton({ confirmClear = true }, Modifier.padding(top = 6.dp), kind = GKind.Light) { Text(t["clear"]!!) }
                                    GButton({ c.shutdown() }, Modifier.padding(top = 6.dp), kind = GKind.Red) { Text(t["quit"]!!) }
                                } }
                        }
                    }
                    }
                    // «Игра» и запись видео: всегда внизу экрана, на всех вкладках и при прокрутке; во время разговора камера занята звонком
                    Row(Modifier.fillMaxWidth().background(MaterialTheme.colorScheme.background).padding(horizontal = 12.dp, vertical = 6.dp), horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                        GButton({ if (c.state == "talk") { if (c.duel.inp != null) c.duel.accept() else c.duel.setup = true } else if (c.state != "idle") toast(ctx, t["duIdle"]!!) else try { ctx.startActivity(Intent(ctx, DuelActivity::class.java).putExtra("camp", true).addFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP)) } catch (e: Exception) { toast(ctx, t["duWeb"]!!) } }, Modifier.weight(1.12f).height(40.dp), kind = GKind.Orange, contentPadding = PaddingValues(6.dp, 2.dp)) { Text("🎮 " + t["duel"], fontWeight = FontWeight.Bold, fontSize = 13.sp, maxLines = 1, softWrap = false) }
                        RecButton(Modifier.weight(0.88f).height(40.dp))
                    }
                } else {
                    // ===== Чат =====
                    val isG = id.startsWith("g:"); val isC = id.startsWith("c:")
                    val addr = if (isC) id.removePrefix("c:") else c.addrOf(id)
                    val g = if (isG) c.groups[id.removePrefix("g:")] else null
                    val title = when { isG -> g?.name ?: "?"; else -> c.titleOf(c.chatKey(id)) }
                    val reach = when { isG -> if (g != null && c.memberAddrs(g).any { c.reach(it) >= 0 }) 0 else -1; isC -> c.reach(addr ?: ""); else -> if (id in (c.net?.connected ?: emptySet())) 0 else -1 }
                    val online = reach >= 0
                    val ok = online || isG || (isC && c.contacts[addr]?.ek?.isNotEmpty() == true)   // писать можно и тем, кого нет в сети: доставится позже
                    val msgs = c.chat(c.chatKey(id))
                    val ls = rememberLazyListState()
                    var first by remember(id) { mutableStateOf(true) }
                    val ck = c.chatKey(id); var re by remember(id) { mutableStateOf<Msg?>(null) }; var fwd by remember(id) { mutableStateOf<Msg?>(null) }; var tr by remember(id) { mutableStateOf<Msg?>(null) }; var hit by remember(id) { mutableLongStateOf(0L) }
                    var sOn by remember(id) { mutableStateOf(false) }; var sq by remember(id) { mutableStateOf("") }; var si by remember(id) { mutableIntStateOf(0) }
                    val hits = remember(id, sq, msgs.size, sOn) { if (sOn) c.search(sq, ck).map { it.second.t } else emptyList() }
                    LaunchedEffect(id, c.jump, msgs.size) { val j = c.jump; if (j > 0) { val i = msgs.indexOfFirst { it.t == j }; if (i >= 0) { first = false; hit = j; ls.scrollToItem(i, -ls.layoutInfo.viewportSize.height / 6) }; c.jump = 0 } }
                    LaunchedEffect(id, msgs.size, c.resumeTick, c.appVisible) { if (c.appVisible) c.read(ck); if (hit > 0 && msgs.lastOrNull()?.mine != true) { first = false; return@LaunchedEffect }; if (msgs.isNotEmpty() && c.jump == 0L) { if (first) ls.scrollToItem(msgs.size - 1) else ls.animateScrollToItem(msgs.size - 1) }; first = false }
                    Row(verticalAlignment = Alignment.CenterVertically) {
                        if (isC) { Avatar(addr, title, 36.dp); Spacer(Modifier.width(6.dp)) }
                        Column(Modifier.weight(1f)) { Text(title, style = MaterialTheme.typography.titleMedium, maxLines = 1, overflow = TextOverflow.Ellipsis); val ty = typingText(ck, t); if (ty.isNotEmpty()) Text(ty, color = Color(0xFF16A34A), fontSize = 12.sp, fontStyle = FontStyle.Italic, fontWeight = FontWeight.Bold, maxLines = 1) }
                        GButton({ sOn = !sOn; sq = ""; si = 0; hit = 0 }, Modifier.padding(end = 6.dp).semantics { contentDescription = t["findIn"]!! }, kind = GKind.Light, contentPadding = PaddingValues(10.dp, 6.dp)) { Text("🔍", fontSize = 16.sp) }
                        Box {
                            GButton({ menu = true }, kind = GKind.Light, contentPadding = PaddingValues(12.dp, 6.dp)) { Text("⋮", fontSize = 18.sp) }
                            DropdownMenu(menu, { menu = false }) {
                                if (!isG && addr != null && c.canAdd(addr) && c.directId(addr) != null) DropdownMenuItem({ Text(t["tocon"]!!) }, { menu = false; c.directId(addr)?.let { c.addContactNearby(it) } })
                                DropdownMenuItem({ Text(t["delme"]!!) }, { menu = false; wipeAsk = id to false })
                                if (!isG) DropdownMenuItem({ Text(t["delboth"]!!) }, { menu = false; wipeAsk = id to true })
                            }
                        }
                        GButton({ c.open = null }, Modifier.padding(start = 6.dp).semantics { contentDescription = t["back"]!! }, kind = GKind.Light, contentPadding = PaddingValues(12.dp, 6.dp)) { Text("✕", fontSize = 18.sp) }
                    }
                    if (sOn) Row(Modifier.fillMaxWidth().padding(top = 4.dp), verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(4.dp)) {
                        OutlinedTextField(sq, { sq = it.take(80); si = 0; val h = c.search(it, ck); if (h.isNotEmpty()) c.jump = h[0].second.t else hit = 0 }, Modifier.weight(1f), placeholder = { Text(t["findIn"]!!, maxLines = 1) }, singleLine = true)
                        Text(if (sq.trim().length < 2) "" else if (hits.isEmpty()) "0" else "${si + 1}/${hits.size}", fontSize = 12.sp)
                        fun step(d: Int) { if (hits.isNotEmpty()) { si = (si + d + hits.size) % hits.size; c.jump = hits[si] } }
                        GButton({ step(1) }, kind = GKind.Light, contentPadding = PaddingValues(9.dp, 6.dp)) { Text("▲") }; GButton({ step(-1) }, kind = GKind.Light, contentPadding = PaddingValues(9.dp, 6.dp)) { Text("▼") }
                    }
                    Row(Modifier.fillMaxWidth().padding(vertical = 3.dp), horizontalArrangement = Arrangement.spacedBy(12.dp), verticalAlignment = Alignment.CenterVertically) {
                        Column(Modifier.weight(1f)) {
                            if (isC && reach > 0) Text(if (reach == WAN) t["viaInet"]!! else if (reach == WAN - 1) t["viaGw"]!! else "${t["viaMesh"]} $reach", style = MaterialTheme.typography.bodySmall)
                            if (!online) Text(if (ok) t["queued"]!! else t["offline"]!!, style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.error)
                        }
                        for (m in listOf("a", "w", "v")) if (m != "v" || !isC || !c.isFar(addr ?: "")) CallPic(m, t, {
                            if (isG && g != null) c.ringGroup(g, m) else if (isC) c.targetFor(addr ?: "")?.let { c.ring(it, m) } else c.ring(id, m)
                        }, 40.dp, online && c.state == "idle")
                    }
                    if (isC && addr != null) RcChatButton(t, addr)
                    LazyColumn(Modifier.weight(1f), state = ls) {
                        val all = msgs.toList()
                        items(all.size) { i -> val msg = all[i]
                            if (msg.t > 0 && (i == 0 || dayName(all[i - 1].t, t) != dayName(msg.t, t))) Box(Modifier.fillMaxWidth().padding(vertical = 4.dp), contentAlignment = Alignment.Center) { Text(dayName(msg.t, t), Modifier.clip(CircleShape).background(pal.day).padding(horizontal = 10.dp, vertical = 2.dp), fontSize = 11.sp) }
                            MsgView(ck, msg, t, hit == msg.t, MsgActs({ openFile(it, t) }, { re = it }, { fwd = it }, { tr = it }, { q -> msgs.firstOrNull { it.id == q }?.let { c.jump = it.t } }, { x, m -> c.sendText(id, x, c.quote(ck, m)) }))
                        }
                    }
                    fwd?.let { m -> ForwardDialog(ck, m, t, { fwd = null }) { l -> fwd = null; if (l.size == 1) c.open = l[0] } }
                    tr?.let { m -> TranslateDialog(ck, m, t) { tr = null } }
                    @Suppress("UNUSED_VARIABLE") val xt = c.xferTick
                    val who = if (g != null) c.memberAddrs(g) else listOfNotNull(addr)
                    c.xfers.filter { it.addr in who && it.vm == null }.forEach { x -> val fs = c.files
                        if (fs != null) FileBar(x, fs, t, xt, null)
                    }
                    re?.let { m -> Row(Modifier.fillMaxWidth().padding(vertical = 4.dp), verticalAlignment = Alignment.CenterVertically) { QuoteBox(c.quote(ck, m), Modifier.weight(1f)); GButton({ re = null }, Modifier.padding(start = 6.dp), kind = GKind.Light, contentPadding = PaddingValues(10.dp, 6.dp)) { Text("✖") } } }
                    Row(verticalAlignment = Alignment.CenterVertically) {
                        if (Rec.on) RecBar(t, Modifier.weight(1f)) else {
                        Box {
                            GButton({ att = true }, enabled = ok, kind = GKind.Light, contentPadding = PaddingValues(10.dp, 8.dp)) { Text("📎") }
                            DropdownMenu(att, { att = false }) {
                                DropdownMenuItem({ Text(t["attShot"]!!) }, { att = false; if (androidx.core.content.ContextCompat.checkSelfPermission(ctx, Manifest.permission.CAMERA) == android.content.pm.PackageManager.PERMISSION_GRANTED) shoot() else askCamera.launch(Manifest.permission.CAMERA) })
                                DropdownMenuItem({ Text(t["attMedia"]!!) }, { att = false; c.busyOut = System.currentTimeMillis(); picker.launch(arrayOf("image/*", "video/*")) })
                                DropdownMenuItem({ Text(t["attPlace"]!!) }, { att = false
                                    if (ContextCompat.checkSelfPermission(ctx, Manifest.permission.ACCESS_FINE_LOCATION) == PackageManager.PERMISSION_GRANTED) placeFor = id
                                    else askPlace.launch(arrayOf(Manifest.permission.ACCESS_FINE_LOCATION, Manifest.permission.ACCESS_COARSE_LOCATION)) })
                                DropdownMenuItem({ Text(t["attFile"]!!) }, { att = false; c.busyOut = System.currentTimeMillis(); picker.launch(arrayOf("*/*")) })
                            }
                        }
                        OutlinedTextField(draft, { draft = it; if (it.isNotBlank()) c.tellTyping(id) }, Modifier.weight(1f), placeholder = { Text(t["msg"]!!, maxLines = 1) }, maxLines = 3)
                        Spacer(Modifier.width(6.dp)) }
                        if (draft.isNotBlank() && !Rec.on) GButton({ val x = draft.trim(); if (x.isNotEmpty() && ok) { c.sendText(id, x, re?.let { c.quote(ck, it) }); draft = ""; re = null; hit = 0 } }, enabled = ok) { Text(t["send"]!!) }
                        else key("mic") { MicButton(t, ok, { c.tellTyping(id, true) }) { f, sec -> if (c.sendVoice(id, f, sec, c.speech(), re?.let { c.quote(ck, it) })) { re = null; hit = 0 } } }
                    }
                }
                // ---- панель звонка ----
                if (c.state != "idle") Column(Modifier.padding(horizontal = if (page) 12.dp else 0.dp).padding(bottom = if (page) 8.dp else 0.dp)) { HorizontalDivider(Modifier.padding(vertical = 8.dp)); CallPanel(t, video, false, share) { callMin = false } }      // кнопки разговора всегда на виду, список прокручивается над ними
            }
            }
        }

        // ---- диалоги ----
        placeFor?.let { to -> PlaceDialog(t, { placeFor = null }) { x -> placeFor = null; c.sendText(to, x) } }
        c.callFail?.let { (nm, why) -> AlertDialog(onDismissRequest = { c.callFail = null }, title = { Text("📞 $nm") }, text = { Text(t[why]!!) }, confirmButton = { GButton({ c.callFail = null }) { Text("OK") } }) }
        c.added?.let { (nm, at) -> LaunchedEffect(at) { addDlg = false; android.widget.Toast.makeText(ctx, "✅ $nm — ${t["addedBoth"]}", android.widget.Toast.LENGTH_LONG).show(); c.added = null } }
        if (prof) ProfileDialog(t) { prof = false }
        GoogleDialog(t); RcDialogs(t); DuelDialogs(t); RecDialog()
        c.verifyQ.firstOrNull()?.let { (vid, name, digits) ->
            AlertDialog(onDismissRequest = {}, title = { Text(t["vt"]!!) },
                text = { Column { Text(name); if (vid in c.dups) Text(t["vdup"]!!, style = MaterialTheme.typography.bodySmall); Text(t["vq"]!!); Text(digits, style = MaterialTheme.typography.headlineLarge)
                    Row(verticalAlignment = Alignment.CenterVertically) { Checkbox(rem, { rem = it }); Text(t["rem"]!!) } } },
                confirmButton = { GButton({ c.verifyAccept(rem) }) { Text(t["vy"]!!) } },
                dismissButton = { GButton(kind = GKind.Red, onClick = { c.verifyReject() }) { Text(t["vn"]!!) } })
        }
        c.alertNick?.let { n ->
            AlertDialog(onDismissRequest = { c.alertNick = null }, title = { Text(t["alertT"]!!) },
                text = { Text("«$n» ${t["alertQ"]}") }, confirmButton = { GButton({ c.retrust() }) { Text(t["retrust"]!!) } },
                dismissButton = { GButton(kind = GKind.Light, onClick = { c.alertNick = null }) { Text(t["cancel"]!!) } })
        }
        c.ringFrom?.let { id ->
            val gid = c.ringGid
            AlertDialog(onDismissRequest = {},
                title = { Text(if (gid != null) "👥 ${c.groups[gid]?.let { c.gtitle(it) } ?: ""}" else "${when (c.ringMode) { "w" -> t["inw"]; "v" -> t["inv"]; else -> t["in"] }} ${c.titleFor(id)}") },
                text = { if (gid != null) Text("${t["ingc"]} ${c.titleFor(id)}") else c.duel.called?.let { Text(t[if (it.second == "coop") "ringCoop" else "ringDuel"]!!, fontWeight = FontWeight.Bold) } },
                confirmButton = { GButton({ c.acceptRing() }) { Text(t[if (gid == null && c.duel.called != null) "ringPlay" else "yes"]!!) } },
                dismissButton = { GButton(kind = GKind.Red, onClick = { c.declineRing() }) { Text(t["no"]!!) } })
        }
        c.reqs.firstOrNull()?.let { q ->
            AlertDialog(onDismissRequest = {}, title = { Text(t["reqT"]!!) },
                text = { Column { Text("«${q.name}» ${if (q.ph.isNotEmpty()) "(${q.ph}) " else ""}${t[when (q.how) { "found" -> "foundQ"; "by" -> "byQ"; else -> "reqQ" }]}"); Text(Ident.short(Ident.fpFull(android.util.Base64.decode(q.pub, android.util.Base64.NO_WRAP))), style = MaterialTheme.typography.bodySmall) } },
                confirmButton = { GButton({ c.answerRequest(true) }) { Text(if (q.call.isNotEmpty()) t["callnow"]!! else t["yes"]!!) } },
                dismissButton = { GButton(kind = GKind.Light, onClick = { c.answerRequest(false) }) { Text(t["no"]!!) } })
        }
        c.offerIn?.let { o ->
            AlertDialog(onDismissRequest = {},
                title = { Text("📎 ${c.titleFor("m:" + o.addr)} ${t["filein"]}") },
                text = { Text("${o.name}\n" + (if (o.size > 1048576) "%.1f MB".format(o.size / 1048576.0) else "${maxOf(1, o.size / 1024)} KB")) },
                confirmButton = { GButton({ c.answerOffer(true) }) { Text(t["yes"]!!) } },
                dismissButton = { GButton(kind = GKind.Light, onClick = { c.answerOffer(false) }) { Text(t["no"]!!) } })
        }
        wipeAsk?.let { (o, both) ->
            AlertDialog(onDismissRequest = { wipeAsk = null }, title = { Text(if (both) t["delboth"]!! else t["delme"]!!) }, text = { Text(if (both) t["dq2"]!! else t["dq1"]!!) },
                confirmButton = { GButton({ c.wipe(o, both); wipeAsk = null; c.open = null }) { Text(t["yes"]!!) } },
                dismissButton = { GButton(kind = GKind.Light, onClick = { wipeAsk = null }) { Text(t["cancel"]!!) } })
        }
        if (confirmClear) {
            AlertDialog(onDismissRequest = { confirmClear = false }, title = { Text(t["clear"]!!) }, text = { Text(t["clq"]!!) },
                confirmButton = { GButton({ c.clearAll(); confirmClear = false }) { Text(t["yes"]!!) } },
                dismissButton = { GButton(kind = GKind.Light, onClick = { confirmClear = false }) { Text(t["cancel"]!!) } })
        }
        if (addDlg) {
            val near = (c.net?.connected ?: emptySet()).filter { !it.startsWith("m:") && c.net?.pubs?.containsKey(it) == true && c.addrOf(it)?.let { a -> c.canAdd(a) } == true }
            // правильный ID добавляется сразу после вставки: кнопку «Добавить» на маленьком экране может закрывать клавиатура
            fun typed(x: String) { pasteTxt = x; addErr = false; if (x.trim().startsWith("tw1:") && c.addContactById(x)) { addDlg = false; pasteTxt = "" } }
            AlertDialog(onDismissRequest = { addDlg = false }, modifier = Modifier.imePadding(), title = { Text(t["addc"]!!) },
                text = { Column(Modifier.verticalScroll(rememberScrollState())) {
                    Text(t["myid"]!!, style = MaterialTheme.typography.bodySmall)
                    Row(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                        GButton({ try { startActivity(Intent.createChooser(Intent(Intent.ACTION_SEND).setType("text/plain").putExtra(Intent.EXTRA_TEXT, c.myId()), null)) } catch (e: Exception) { } }) { Text(t["share"]!!) }
                        GButton({ clip.setText(AnnotatedString(c.myId())) }, kind = GKind.Light) { Text(t["copy"]!!) }
                    }
                    val qr = remember(c.nick, addDlg) { c.qrShow(true); c.myQr() }
                    DisposableEffect(Unit) { onDispose { c.qrOn = false } }
                    LaunchedEffect(Unit) { while (true) { kotlinx.coroutines.delay(30000); c.qrShow(false) } }      // код на экране — метка в нём действует
                    if (qr != null) {
                        Text(t["myqr"]!!, style = MaterialTheme.typography.bodySmall)
                        Image(qr, null, Modifier.size(220.dp).padding(vertical = 6.dp))
                    }
                    GButton({
                        GmsBarcodeScanning.getClient(ctx, GmsBarcodeScannerOptions.Builder().setBarcodeFormats(Barcode.FORMAT_QR_CODE).build()).startScan()
                            .addOnSuccessListener { bc -> if (bc.rawValue?.let { c.addContactById(it) } == true) addDlg = false else addErr = true }
                            .addOnFailureListener { android.widget.Toast.makeText(ctx, t["scanErr"], android.widget.Toast.LENGTH_LONG).show() }
                    }) { Text(t["scan"]!!) }
                    OutlinedTextField(pasteTxt, { typed(it) }, label = { Text(t["pasteid"]!!) }, maxLines = 3, modifier = Modifier.fillMaxWidth())
                    if (addErr) Text(t["bad"]!!, color = MaterialTheme.colorScheme.error)
                    GButton({ clip.getText()?.text?.let { typed(it) } }, kind = GKind.Light) { Text(t["paste"]!!) }
                    if (near.isNotEmpty()) Text(t["near"]!!, Modifier.padding(top = 8.dp), style = MaterialTheme.typography.titleSmall)
                    near.forEach { nid -> Row(verticalAlignment = Alignment.CenterVertically) {
                        Text(c.net?.names?.get(nid) ?: "?", Modifier.weight(1f)); GButton({ c.addContactNearby(nid) }) { Text("＋") } } }
                } },
                confirmButton = { GButton({ if (c.addContactById(pasteTxt)) { addDlg = false; pasteTxt = "" } else addErr = true }, enabled = pasteTxt.isNotBlank()) { Text(t["add"]!!) } },
                dismissButton = { GButton(kind = GKind.Light, onClick = { addDlg = false }) { Text(t["cancel"]!!) } })
        }
        editAddr?.let { a ->
            val ct = c.contacts[a]
            if (ct == null) editAddr = null else AlertDialog(onDismissRequest = { editAddr = null }, title = { Text(t["edit"]!!) },
                text = { Column {
                    Row(verticalAlignment = Alignment.CenterVertically) { Avatar(a, ct.name, 56.dp); Spacer(Modifier.width(12.dp))
                        Column { GButton({ c.busyOut = System.currentTimeMillis(); photoPicker.launch("image/*") }, kind = GKind.Light) { Text(t["chphoto"]!!) }
                            if (ct.photo) GButton({ c.clearPhoto(a) }, kind = GKind.Light) { Text(t["rmphoto"]!!) } } }
                    OutlinedTextField(editName, { editName = it.take(30) }, label = { Text(t["name"]!!) }, singleLine = true, modifier = Modifier.fillMaxWidth())
                    OutlinedTextField(editPh, { editPh = it.take(24); phErr = false }, label = { Text(t["phone"]!!) }, placeholder = { Text(t["dialH"]!!) }, singleLine = true, isError = phErr, modifier = Modifier.fillMaxWidth(),
                        keyboardOptions = androidx.compose.foundation.text.KeyboardOptions(keyboardType = androidx.compose.ui.text.input.KeyboardType.Phone))
                    if (phErr) Text(t["dbad"]!!, color = MaterialTheme.colorScheme.error, style = MaterialTheme.typography.bodySmall)
                    Text("ID: ${Ident.short(Ident.fpFull(android.util.Base64.decode(ct.pub, android.util.Base64.NO_WRAP)))}", Modifier.padding(top = 6.dp), style = MaterialTheme.typography.bodySmall)
                    PicButton(byLang(c.lang, R.drawable.btn_delete_ru, R.drawable.btn_delete_en), t["delc"]!!, { c.deleteContact(a); editAddr = null }, Modifier.padding(top = 6.dp), 60.dp)
                } },
                confirmButton = { GButton({ if (c.setContactPhone(a, editPh)) { c.renameContact(a, editName); editAddr = null } else phErr = true }) { Text(t["save"]!!) } },
                dismissButton = { GButton(kind = GKind.Light, onClick = { editAddr = null }) { Text(t["cancel"]!!) } })
        }
        if (newGroup) {
            val cands = c.groupCandidates()
            AlertDialog(onDismissRequest = { newGroup = false }, title = { Text(t["newg"]!!) },
                text = { Column {
                    OutlinedTextField(gName, { gName = it.take(30) }, label = { Text(t["gname"]!!) }, singleLine = true)
                    Text(t["pick"]!!, Modifier.padding(top = 8.dp))
                    cands.forEach { (ad, nm) -> Row(verticalAlignment = Alignment.CenterVertically) {
                        Checkbox(ad in sel, { ch -> if (ch) sel.add(ad) else sel.remove(ad) }); Text(nm) } }
                } },
                confirmButton = { PicButton(byLang(c.lang, R.drawable.btn_news_ru, R.drawable.btn_news_en), t["create"]!!, {
                    if (gName.isNotBlank() && sel.isNotEmpty()) { c.createGroup(gName, sel.toList()); newGroup = false }
                }, height = 60.dp) },
                dismissButton = { GButton(kind = GKind.Light, onClick = { newGroup = false }) { Text(t["cancel"]!!) } })
        }
    }
}

/** Ход подключения: что делается сейчас, сколько прошло и что проверить, если долго. */
@Composable
fun LinkSteps(t: Map<String, String>) {
    val c = Core; var s by remember { mutableStateOf(0) }
    LaunchedEffect(Unit) { while (true) { s = if (c.linkFrom == 0L) 0 else ((c.now() - c.linkFrom) / 1000).toInt(); kotlinx.coroutines.delay(500) } }
    Column(Modifier.fillMaxWidth().card().padding(10.dp)) {
        Text((t[c.linkStep] ?: "") + (if (c.linkStep == "cs_near") ": ${c.linkWho}…" else "") + " · $s ${t["cs_sec"]}", style = MaterialTheme.typography.titleSmall)
        if (c.linkStep != "cs_code") { LinearProgressIndicator(Modifier.fillMaxWidth().padding(vertical = 8.dp)); Text(t[if (s < 120) "cs_tip" else "cs_long"]!!, style = MaterialTheme.typography.bodySmall) }
    }
}

/** Панель разговора: кто на связи, рация, кнопки, «Завершить». */
@Composable
fun CallPanel(t: Map<String, String>, video: Boolean, full: Boolean, share: (() -> Unit)?, onSize: () -> Unit) {
    val c = Core
    val gn = c.gcall?.let { c.groups[it] }?.let { c.gtitle(it) }; var vw by remember { mutableStateOf(-1) }; LaunchedEffect(c.state) { while (c.state == "talk") { vw = c.voiceWait(); kotlinx.coroutines.delay(500) }; vw = -1 }
    val who = if (gn != null) "👥 $gn · " else c.peer?.let { c.titleFor(it) + " · " } ?: ""
    Text(who + (if (c.state == "ringing") t[if (c.peerBusy) "bzwait" else "ring"]!! else if (c.relink) t["relink"]!! else if (vw >= 0) t[if (vw < 5) "cs_voice" else "cs_voice2"] + " $vw ${t["cs_sec"]}" else t["talk"]!!) + (if (gn != null) " · ${t["gin"]} ${c.peersIn + 1}" else ""), style = MaterialTheme.typography.titleSmall, maxLines = 3)
    Spacer(Modifier.height(4.dp))
    if (c.state == "talk" && c.mode == "w") {
        Text(t["wmode"]!!, style = MaterialTheme.typography.bodySmall)
        Surface(
            Modifier.fillMaxWidth().height(96.dp).padding(vertical = 6.dp).pointerInput(Unit) {
                detectTapGestures(onPress = { c.ptt(true); tryAwaitRelease(); c.ptt(false) })
            },
            shape = MaterialTheme.shapes.large,
            color = if (c.talking) MaterialTheme.colorScheme.error else MaterialTheme.colorScheme.primary
        ) { Box(contentAlignment = Alignment.Center) { Text(if (c.talking) t["speak"]!! else t["hold"]!!, color = MaterialTheme.colorScheme.onPrimary, style = MaterialTheme.typography.titleMedium) } }
    }
    if (c.tick >= 0 && c.viaTun()) Text(t[if (c.onSrv()) "viaSrv" else "viaTun"]!!, style = MaterialTheme.typography.bodySmall)
    if (c.state == "talk") CallButtons(t, share)
    Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(6.dp)) {
        GButton({ c.endCall(true) }, Modifier.weight(1.1f), kind = GKind.Red, contentPadding = PaddingValues(6.dp, 9.dp)) { Text(t["hang"]!!, maxLines = 1, softWrap = false) }
        if (c.camOn && c.state == "talk") GButton({ c.switchCamera() }, kind = GKind.Light) { Text("🔄") }
        if (video) GButton(onSize, Modifier.weight(1.05f), kind = GKind.Light, contentPadding = PaddingValues(6.dp, 9.dp)) { Text(if (full) "💬 " + t["vmin"]!! else "🎥 " + t["vfull"]!!, maxLines = 1, fontSize = 13.sp) }
    }
}
/** Под видео: насыщенность цветов; «⚙» — ещё яркость и контраст, «↺» — вернуть как было. Меняется только картинка на этом экране. */
@Composable
fun ColorBar(t: Map<String, String>) {
    val c = Core; var more by rememberSaveable { mutableStateOf(false) }
    @Composable fun One(ico: String, name: String, v: Int, r: ClosedFloatingPointRange<Float>, set: (Int) -> Unit, end: @Composable () -> Unit = {}) = Row(Modifier.fillMaxWidth().height(34.dp), verticalAlignment = Alignment.CenterVertically) {
        Text("$ico $name", Modifier.width(118.dp), fontSize = 12.sp, maxLines = 1)
        Slider(v.toFloat(), { set((it / 5).roundToInt() * 5) }, Modifier.weight(1f).semantics { contentDescription = name }, valueRange = r)
        Text("$v%", Modifier.width(44.dp).padding(start = 6.dp), fontSize = 12.sp, fontWeight = FontWeight.Bold, maxLines = 1); end()
    }
    One("🎨", t["cSat"]!!, c.colSat, 0f..250f, { c.setColor(sat = it) }) { Text(if (more) "▾" else "⚙", Modifier.clip(CircleShape).clickable { more = !more }.padding(horizontal = 8.dp, vertical = 4.dp).semantics { contentDescription = t["cMore"]!! }, fontSize = 18.sp) }
    if (more) {
        One("☀️", t["cBri"]!!, c.colBri, 50f..160f, { c.setColor(bri = it) }); One("◐", t["cCon"]!!, c.colCon, 50f..160f, { c.setColor(con = it) })
        Text("↺ " + t["cReset"]!!, Modifier.clickable { c.setColor(125, 100, 105) }.padding(vertical = 4.dp), fontSize = 13.sp, fontWeight = FontWeight.Bold)
    }
}
/** Кнопки во время разговора: громкая связь, микрофон, камера, добавить человека. */
@Composable
fun CallButtons(t: Map<String, String>, share: (() -> Unit)? = null) {
    val c = Core; val ctx = LocalContext.current
    var add by remember { mutableStateOf(false) }
    LaunchedEffect(add) { c.busyUi = add }; DisposableEffect(Unit) { onDispose { if (add) c.busyUi = false } }
    val askCam = rememberLauncherForActivityResult(ActivityResultContracts.RequestPermission()) { c.busyUi = false; if (it) c.toggleCamera() }
    val pad = PaddingValues(10.dp, 9.dp)
    @Composable fun Tool(on: Boolean, label: String, mod: Modifier, pic: Int = 0, f: () -> Unit) = GButton(f, mod, kind = if (on) GKind.Orange else GKind.Light, contentPadding = if (pic != 0) PaddingValues(6.dp, 7.dp) else pad) {
        if (pic != 0) { Image(painterResource(pic), null, Modifier.height(22.dp)); Spacer(Modifier.width(4.dp)) }; Text(if (pic != 0) label.substringAfter(' ') else label, maxLines = 1, softWrap = false, fontSize = if (pic != 0) 12.sp else 13.sp) }
    Column(Modifier.fillMaxWidth().padding(bottom = 6.dp), verticalArrangement = Arrangement.spacedBy(6.dp)) {
        c.asks.firstOrNull()?.let { k -> Column(Modifier.fillMaxWidth().card().padding(8.dp)) {
            Text("📞 ${k.name} ${t["askQ"]}", style = MaterialTheme.typography.titleSmall)
            Row(Modifier.padding(top = 4.dp), horizontalArrangement = Arrangement.spacedBy(6.dp)) { GButton({ c.answerAsk(k.addr, true) }, Modifier.weight(1.4f)) { Text("👤＋ " + t["add"]!!, maxLines = 1) }; GButton({ c.answerAsk(k.addr, false) }, Modifier.weight(1f), kind = GKind.Red) { Text(t["no"]!!, maxLines = 1) } }
        } }
        if (c.invited.isNotEmpty()) Text("📞 ${t["calling"]}: " + c.invited.keys.joinToString(", ") { a -> c.nameOf(a, c.gcall?.let { c.groups[it] }) }, style = MaterialTheme.typography.bodySmall)
        else if (c.callNote.isNotEmpty()) Text(c.callNote, style = MaterialTheme.typography.bodySmall)
        if (c.scrOn) Row(Modifier.fillMaxWidth().clip(RoundedCornerShape(12.dp)).background(Color(0xFFB3261E)).padding(8.dp), verticalAlignment = Alignment.CenterVertically) {
            Text("🖥 " + t["scrNow"]!!, Modifier.weight(1f), color = Color.White, fontSize = 13.sp, fontWeight = FontWeight.Bold)
            if (c.sndHas) GButton({ c.toggleSnd() }, kind = if (c.sndOn) GKind.Orange else GKind.Light, contentPadding = PaddingValues(8.dp, 5.dp)) { Text((if (c.sndOn) "🔊 " else "🔇 ") + t["scrSnd"], fontSize = 12.sp, maxLines = 1) }
        }
        if (c.scrOn) Text(t[if (c.sndHas) "scrSndTip" else "scrSndNo"]!!, fontSize = 11.sp, lineHeight = 14.sp)
        if (c.scrErr) Text(t["scrBad"]!!, style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.error)
        if (c.camErr) Text(t["camerr"]!!, style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.error)
        Row(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
            Tool(c.speaker, (if (c.speaker) "🔊 " else "🔈 ") + t["spk"]!!, Modifier.weight(1f)) { c.toggleSpeaker() }
            if (c.mode != "w") Tool(c.muted, if (c.muted) t["mic_off"]!! else t["mic_on"]!!, Modifier.weight(1f), if (c.muted) 0 else R.drawable.btn_mic) { c.toggleMute() }
        }
        Row(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
            if (c.canCam()) Tool(c.camOn, if (c.camOn) t["cam_off"]!! else t["cam_on"]!!, Modifier.weight(1f), R.drawable.btn_cam) {
                if (c.camOn || ContextCompat.checkSelfPermission(ctx, Manifest.permission.CAMERA) == PackageManager.PERMISSION_GRANTED) c.toggleCamera() else { c.busyUi = true; askCam.launch(Manifest.permission.CAMERA) }
            }
            // на заблокированном экране список контактов не показываем
            if (!ctx.getSystemService(android.app.KeyguardManager::class.java).isKeyguardLocked && !c.locked) Tool(false, "👤＋ " + t["addp"]!!, Modifier.weight(1f)) { add = true }
        }
        val act = ctx as? MainActivity; val pipOk = act != null && share != null && c.remoteVideos.isNotEmpty() && Build.VERSION.SDK_INT >= 26 && ctx.packageManager.hasSystemFeature(PackageManager.FEATURE_PICTURE_IN_PICTURE)
        // «Экран» вдвое уже прежней кнопки: рядом помещается «Игра» (в общем разговоре — против монстров, до 4 человек)
        if (share != null && c.canCam()) Row(horizontalArrangement = Arrangement.spacedBy(6.dp)) { val small = PaddingValues(4.dp, 9.dp)
            GButton({ share() }, Modifier.weight(0.5f).semantics { contentDescription = t[if (c.scrOn) "scrStop" else "scrShow"]!! }, kind = if (c.scrOn) GKind.Orange else GKind.Light, contentPadding = small) { Text("🖥 " + t[if (c.scrOn) "scr2off" else "scr2"], maxLines = 1, softWrap = false, fontSize = 13.sp) }
            GButton({ if (c.duel.inp != null) c.duel.accept() else c.duel.setup = true }, Modifier.weight(1f), enabled = c.state == "talk", contentPadding = small) { Text("🎮 " + t["duel"], maxLines = 1, softWrap = false, fontSize = 11.5.sp) }
            if (pipOk) Tool(false, "📌 " + t["pip"]!!, Modifier.weight(0.7f)) { act!!.goPip() } }
        if (share != null) RcTools(t)
    }
    if (add) {
        @Suppress("UNUSED_VARIABLE") val tk = c.tick
        val l = c.callPeople()
        AlertDialog(onDismissRequest = { add = false }, title = { Text(t["addt"]!!) }, text = {
            if (l.isEmpty()) Text(t["addnone"]!!) else LazyColumn(Modifier.heightIn(max = 360.dp)) {
                items(l) { x -> val w = c.wants.containsKey(x.key)
                    Row(Modifier.fillMaxWidth().padding(vertical = 4.dp), verticalAlignment = Alignment.CenterVertically) {
                        Column(Modifier.weight(1f).padding(end = 6.dp)) {
                            Text(x.name, style = MaterialTheme.typography.titleSmall, maxLines = 1, overflow = TextOverflow.Ellipsis)
                            Text(if (w) "⏳ " + t[if (c.verifyQ.isNotEmpty()) "wantCode" else "wantWait"] else when (x.st) { "on" -> "🟢 " + t[if (c.isFar(x.key)) "voiceonly" else "stOn"]; "near" -> "🟡 " + t["stNear"]; else -> "⚪ " + t["lkOffl"] }, style = MaterialTheme.typography.bodySmall)
                        }
                        GButton({ c.callThem(x); if (x.st == "on") add = false }, enabled = !w, kind = if (x.st == "off") GKind.Light else GKind.Green) { Text("📞 " + t["addb"]) }
                    } }
            }
        }, confirmButton = { GButton({ add = false }, kind = GKind.Light) { Text(t["cancel"]!!) } })
    }
}
