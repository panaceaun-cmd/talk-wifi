package com.talkwifi

import android.content.Intent
import android.net.Uri
import android.os.Build
import android.provider.Settings
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.Image
import androidx.compose.foundation.clickable
import androidx.compose.ui.graphics.asImageBitmap
import androidx.compose.ui.layout.ContentScale
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.gestures.awaitEachGesture
import androidx.compose.foundation.gestures.awaitFirstDown
import androidx.compose.foundation.gestures.calculatePan
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.KeyboardActions
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.hapticfeedback.HapticFeedbackType
import androidx.compose.ui.input.pointer.PointerEventPass
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.layout.onGloballyPositioned
import androidx.compose.ui.layout.onSizeChanged
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.LocalHapticFeedback
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.onClick
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.ui.text.input.KeyboardCapitalization
import androidx.compose.ui.unit.IntSize
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.round
import androidx.compose.ui.unit.sp
import org.json.JSONArray

/* Управление устройством: окна «открыть доступ» и «введите пароль», касания поверх экрана собеседника, клавиатура. Правила — в Remote.kt. */
internal val S3 = mapOf(
    "ru" to mapOf("rcGive" to "Дать управление", "rcCtl" to "Управлять", "rcT" to "Полный доступ к этому телефону", "rcQ" to "Вы точно хотите открыть полный доступ к своему устройству? Придумайте пароль, который должен ввести собеседник, или нажмите «Отмена».", "rcWho" to "Доступ получит",
        "rcWarn" to "⚠ Он сможет делать на этом телефоне почти всё то же, что и вы: открывать программы, переписку и банк. Давайте доступ только тому, кого знаете лично. Сотрудники банка, полиции и «техподдержки» о таком не просят никогда.",
        "rcPass" to "Придумайте пароль (от 4 знаков)", "rcRnd" to "🎲 Случайный", "rcFor" to "Доступ на:", "rch1" to "1 час", "rch3" to "3 часа", "rch12" to "12 часов", "rch24" to "1 сутки", "rch72" to "3 суток", "rch168" to "7 суток", "rcOpen" to "Открыть доступ",
        "rcTill" to "В этот срок пароль больше не нужен. Но показ экрана Android каждый раз спрашивает у вас: нажмите «Начать».", "rcWait" to "ждём, пока введёт пароль", "rcSend" to "💬 Отправить пароль в чат", "rcSent" to "✅ Пароль отправлен в чат. У собеседника он введётся сам.", "rcSay" to "Скажите пароль голосом или отправьте в чат этого разговора: там он введётся сам.", "rcOld" to "Если у собеседника ничего не появилось, ему нужно обновить программу.", "rcTries" to "Осталось попыток",
        "rcInT" to "Вам предлагают доступ к устройству", "rcInQ" to "предлагает вам полный доступ к своему устройству. Введите пароль, который пришлёт хозяин устройства.", "rcInA" to "Если он отправит пароль в чат, пароль введётся сам.", "rcInP" to "Пароль от хозяина устройства", "rcIn" to "Подключиться", "rcNo" to "Отказаться", "rcChk" to "Проверяем пароль…", "rcE_bad" to "Неверный пароль.", "rcE_off" to "Собеседник не отвечает. Попробуйте ещё раз.",
        "rcEr_bad" to "Не получилось: собеседник должен быть у вас в контактах и на прямой связи.", "rcEr_ses" to "Пока вашим телефоном управляют, новый доступ открыть нельзя.", "rcEr_off" to "Собеседник не в сети.", "rcHas" to "У собеседника уже есть доступ до", "rcOn" to "Включить управление", "rcRev" to "Отозвать", "rcTo" to "до", "rcA" to "администратор", "rcCtlNow" to "управляет этим телефоном", "rcOff" to "⛔ Отключить", "rcMic" to "Микрофон",
        "rcEnd" to "Закончить", "rcPan" to "☰ Панель", "rcMenu" to "⚙ Действия", "rcMon" to "🖥 Монитор", "rcKb" to "⌨", "rcZoom" to "🔍", "rcUac" to "Без прав администратора: когда Windows спросит подтверждение, «Да» должен нажать хозяин.", "rcTap" to "Касание — щелчок, долгое — правая кнопка, ведите пальцем — тянуть, два пальца — прокрутка. Меню можно перетащить пальцем. ▲ сворачивает его в мышку: тогда палец водит стрелку, а щёлкают левая и правая кнопки.", "rcL" to "ЛЕВ", "rcR" to "ПРАВ", "rcType" to "Печатайте: текст сразу уходит собеседнику",
        "a_apps" to "🗑 Удалить программы", "a_pick" to "📦 Запустить установщик…", "a_explorer" to "📁 Проводник", "a_settings" to "⚙ Параметры Windows", "a_taskmgr" to "📊 Диспетчер задач", "a_cmd" to "⌨ Командная строка", "a_devmgr" to "🔌 Диспетчер устройств", "a_win" to "⊞ Пуск", "a_tab" to "🔀 Alt+Tab", "a_reboot" to "🔁 Перезагрузить", "a_reset" to "♻ Переустановить Windows…", "a_back" to "◀ Назад", "a_home" to "● Домой", "a_recent" to "▢ Недавние", "a_shade" to "▽ Шторка",
        "rcRbQ" to "Перезагрузить компьютер собеседника? Несохранённое пропадёт. Когда он войдёт в Windows, программа запустится сама, и можно будет снова нажать «Управлять».", "rcRsQ" to "Откроется мастер Windows «Вернуть компьютер в исходное состояние». После переустановки Talk Wi-Fi на том компьютере не будет: первую настройку Windows и установку программы должен сделать человек рядом с ним. Открыть?",
        "rcAccT" to "Включите службу управления", "rcAccQ" to "Чтобы собеседник мог нажимать на вашем экране, включите в настройках Android службу «Talk Wi-Fi: управление этим телефоном». Она касается экрана за собеседника и только пока идёт управление; содержимое экрана не собирает и не передаёт. Когда доступа ни у кого не останется, она выключится сама.", "rcAcc1" to "Если пункт серый: откройте сведения о программе, нажмите ⋮ вверху справа и выберите «Разрешить ограниченные настройки».", "rcAccA" to "1. Сведения о программе", "rcAccB" to "2. Открыть спец. возможности", "rcAccOk" to "✅ Служба включена",
        "rcown" to "Хозяин отключил управление.", "rcctl" to "На компьютере собеседника не запустился помощник управления. Возможно, его заблокировал антивирус.", "rcacc" to "На телефоне собеседника не включена служба управления.", "rcend" to "Предложение доступа отменено.", "rcno" to "Собеседник отказался от доступа.", "rcfive" to "5 неверных паролей: предложение отменено.", "rcfar" to "Управлять можно только при прямой связи.",
        "scr2" to "Экран", "scr2off" to "Стоп", "duel" to "Game CS-PANACEA", "storm" to "Game CS-PANACEA", "stormTip" to "Вид от первого лица в лабиринте: командами или против монстров. Собеседник получит приглашение сам, разговор продолжится.", "duFar" to "AR Дуэль сейчас недоступна: между телефонами нет прямой связи.", "stormAsk" to "зовёт вас в игру Game CS-PANACEA.", "duT" to "AR Дуэль", "duMode" to "Дуэль друг с другом", "duoMode" to "Вместе против монстров", "duoWho" to "Кого позвать (вместе с вами — до 4 человек):", "duoAsk" to "зовёт вас вместе отстреливаться от монстров.", "duoTip" to "Вы напарники: видите одних и тех же монстров в одних и тех же местах, урон складывается. На каждого игрока монстров прибавляется: вдвоём их вдвое больше, вчетвером — вчетверо. Раненого поднимают, наведя на него телефон на 3 секунды. Встаньте рядом на свободном месте. Чтобы играть втроём или вчетвером, добавьте людей в разговор. Попали в напарника — он теряет вдвое меньше, чем в дуэли.", "duoKit" to "Уровень выбирает тот, кто пригласил. Оружие каждый отмечает у себя в меню игры («Снаряжение»). Опыт получают все.", "duWait" to "Ждём, пока собеседник согласится сыграть…", "duAsk" to "зовёт вас сыграть в AR Дуэль.", "duTip" to "Встаньте в одной комнате и наведите камеры друг на друга: видно комнату через заднюю камеру, попадание — когда противник в прицеле. Разговор продолжается, камера звонка на время игры выключится. Рядом друг с другом микрофон тоже выключится, включить его можно в игре.",
        "duVer" to "Версии игры разные: обновите Talk Wi-Fi на обоих телефонах («Ещё» → «Обновить приложение»).", "duSet" to "Настройки игры", "duSetTip" to "Набор один на двоих: у второго игрока будет такое же оружие.", "duInv" to "Пригласить", "duAmmo" to "Патроны", "duIdle" to "Сначала закончите разговор: игре нужна камера.", "duBuy" to "Купить", "duXp" to "Опыт", "duXpTip" to "Опыт даёт «🎮 Game CS-PANACEA» в главном меню. За него открывается новое оружие.", "duGl" to "Подствольные гранаты", "duGlTip" to "к автомату и калашникову, отдельная кнопка на экране", "duSh" to "Полицейский щит", "duShTip" to "держит пули и осколки, кроме ружей и ракеты; стрелять можно, только опустив", "duVib" to "Вибрация", "duVibTip" to "только на этом телефоне: мой выстрел, попадание в меня, взрыв", "duHead" to "Выстрел в голову — 100 % из любого оружия. Край, руки и ноги — половина от центра.", "duEdge" to "край", "duDmg" to "центр", "duMag" to "в магазине", "duRate" to "выстр./мин", "duRel" to "перезарядка", "duSec" to "с", "duNade" to "Гранаты", "duNadeTip" to "осколки: рядом 50 %, далеко 10 %; за укрытием не ранит", "duHp" to "Жизнь", "duHpTip" to "у каждого, от 10 до 1 000 000 %", "duSight" to "Вид прицела", "duRoom" to "Комната (от стен отскакивает граната)", "duNoWall" to "Без стен", "duKit" to "Оружие", "duGo" to "Играть", "duDecl" to "Не сейчас", "duNo" to "Собеседник пока не хочет играть.", "duBusy" to "Собеседник сейчас занят другим.", "duPc" to "У собеседника компьютер. Играть можно только с телефона на телефон.", "duOld" to "Нет ответа. Возможно, собеседнику нужно обновить программу.", "duOff" to "Собеседник не на связи.", "duBye" to "Противник вышел из игры.", "duLost" to "Связь с противником потеряна.", "duEnd" to "Разговор закончился.", "duWeb" to "Игра не запустилась. Обновите «Android System WebView» в Google Play.",
        "rcList" to "Доступ к устройствам", "rcMine" to "Моим телефоном могут управлять", "rcNone" to "Никто. Открыть доступ можно только во время разговора кнопкой «Дать управление».", "rcTheirs" to "Мне открыли доступ", "rcForget" to "Убрать"),
    "en" to mapOf("rcGive" to "Give control", "rcCtl" to "Control", "rcT" to "Full access to this phone", "rcQ" to "Do you really want to open full access to your device? Make up a password for the other person to enter, or press Cancel.", "rcWho" to "Access goes to",
        "rcWarn" to "⚠ They will be able to do almost everything you can on this phone: open apps, chats and banking. Give access only to someone you know personally. Banks, police and \"tech support\" never ask for this.",
        "rcPass" to "Make up a password (4+ characters)", "rcRnd" to "🎲 Random", "rcFor" to "Access for:", "rch1" to "1 hour", "rch3" to "3 hours", "rch12" to "12 hours", "rch24" to "1 day", "rch72" to "3 days", "rch168" to "7 days", "rcOpen" to "Open access",
        "rcTill" to "During this time no password is needed. Android still asks you about screen sharing every time: press Start.", "rcWait" to "waiting for the password", "rcSend" to "💬 Send password to chat", "rcSent" to "✅ Password sent to chat. It will be entered automatically.", "rcSay" to "Say the password or send it to the chat of this call: there it is entered automatically.", "rcOld" to "If nothing appeared on the other side, their app needs an update.", "rcTries" to "Attempts left",
        "rcInT" to "You are offered access to a device", "rcInQ" to "offers you full access to their device. Enter the password the owner sends you.", "rcInA" to "If they send it to the chat, it is entered automatically.", "rcInP" to "Password from the owner", "rcIn" to "Connect", "rcNo" to "Decline", "rcChk" to "Checking the password…", "rcE_bad" to "Wrong password.", "rcE_off" to "The other person is not answering. Try again.",
        "rcEr_bad" to "Did not work: the other person must be in your contacts and directly connected.", "rcEr_ses" to "You cannot open new access while your phone is being controlled.", "rcEr_off" to "The other person is offline.", "rcHas" to "They already have access until", "rcOn" to "Start control", "rcRev" to "Revoke", "rcTo" to "until", "rcA" to "administrator", "rcCtlNow" to "is controlling this phone", "rcOff" to "⛔ Disconnect", "rcMic" to "Mic",
        "rcEnd" to "Finish", "rcPan" to "☰ Panel", "rcMenu" to "⚙ Actions", "rcMon" to "🖥 Monitor", "rcKb" to "⌨", "rcZoom" to "🔍", "rcUac" to "No administrator rights: when Windows asks for confirmation, the owner must press Yes.", "rcTap" to "Tap to click, hold for right click, drag with one finger, scroll with two. Drag the menu to move it. ▲ folds it into a mouse: then your finger moves the pointer and the left and right buttons click.", "rcL" to "L", "rcR" to "R", "rcType" to "Type: the text goes to the other device at once",
        "a_apps" to "🗑 Uninstall programs", "a_pick" to "📦 Run an installer…", "a_explorer" to "📁 File Explorer", "a_settings" to "⚙ Windows Settings", "a_taskmgr" to "📊 Task Manager", "a_cmd" to "⌨ Command Prompt", "a_devmgr" to "🔌 Device Manager", "a_win" to "⊞ Start", "a_tab" to "🔀 Alt+Tab", "a_reboot" to "🔁 Restart", "a_reset" to "♻ Reinstall Windows…", "a_back" to "◀ Back", "a_home" to "● Home", "a_recent" to "▢ Recents", "a_shade" to "▽ Shade",
        "rcRbQ" to "Restart the other computer? Unsaved work will be lost. When they sign in to Windows, the app starts by itself and you can press Control again.", "rcRsQ" to "The Windows \"Reset this PC\" wizard will open. After reinstalling, Talk Wi-Fi will be gone from that computer: someone next to it must do the first Windows setup and install the app. Open it?",
        "rcAccT" to "Turn on the control service", "rcAccQ" to "For the other person to tap on your screen, turn on \"Talk Wi-Fi: control of this phone\" in Android accessibility settings. It taps for them only while control is on; it does not collect or send what is on the screen. When nobody has access, it turns itself off.", "rcAcc1" to "If the item is grey: open app info, press ⋮ at the top right and choose Allow restricted settings.", "rcAccA" to "1. App info", "rcAccB" to "2. Open accessibility", "rcAccOk" to "✅ Service is on",
        "rcown" to "The owner turned control off.", "rcctl" to "The control helper did not start on the other computer. An antivirus may have blocked it.", "rcacc" to "The control service is not turned on on the other phone.", "rcend" to "The access offer was cancelled.", "rcno" to "The other person declined access.", "rcfive" to "5 wrong passwords: the offer is cancelled.", "rcfar" to "Control needs a direct connection.",
        "scr2" to "Screen", "scr2off" to "Stop", "duel" to "Game CS-PANACEA", "storm" to "Game CS-PANACEA", "stormTip" to "First-person maze: team against team or against monsters. The other person gets an invitation, the call goes on.", "duFar" to "AR Duel is not available now: there is no direct link between the phones.", "stormAsk" to "invites you to play Game CS-PANACEA.", "duT" to "AR Duel", "duWait" to "Waiting for the other person to agree…", "duAsk" to "invites you to play AR Duel.", "duTip" to "Stand in the same room and point your cameras at each other: you see the room through the back camera and score when the opponent is in your sight. The call goes on, but the call camera is off during the game. When you are close, the microphone is off too; you can turn it on in the game.",
        "duMode" to "Duel each other", "duoMode" to "Together vs monsters", "duoWho" to "Who to invite (up to 4 with you):", "duoAsk" to "invites you to fight monsters together.", "duoTip" to "You are partners: you both see the same monsters in the same places and your damage adds up. Every player brings more monsters: twice as many for two, four times for four. To lift a wounded partner, point your phone at them for 3 seconds. Stand side by side in a clear space. To play with three or four, add people to the call. Hitting your partner takes half as much as in a duel.", "duoKit" to "The one who invites chooses the level. Each of you picks weapons in the game menu (Equipment). Everyone gets experience.", "duVer" to "Game versions differ: update Talk Wi-Fi on both phones (More → Update).", "duSet" to "Game settings", "duSetTip" to "One set for both: the other player gets the same weapons.", "duInv" to "Invite", "duAmmo" to "Ammo", "duIdle" to "Finish the call first: the game needs the camera.", "duBuy" to "Buy", "duXp" to "Experience", "duXpTip" to "Earn it in 🎮 Game CS-PANACEA in the main menu and unlock new weapons.", "duGl" to "Under-barrel grenades", "duGlTip" to "for the assault rifle and the Kalashnikov, with a separate button", "duSh" to "Police shield", "duShTip" to "stops bullets and fragments except sniper rifles and rockets; lower it to shoot", "duVib" to "Vibration", "duVibTip" to "this phone only: my shot, a hit on me, an explosion", "duHead" to "A head shot is 100% with any weapon. Edge, arms and legs are half of the centre.", "duEdge" to "edge", "duDmg" to "centre", "duMag" to "per magazine", "duRate" to "rounds/min", "duRel" to "reload", "duSec" to "s", "duNade" to "Grenades", "duNadeTip" to "fragments: 50% close, 10% far; no damage behind cover", "duHp" to "Life", "duHpTip" to "for each player, 10 to 1,000,000%", "duSight" to "Sight", "duRoom" to "Room (grenades bounce off the walls)", "duNoWall" to "No walls", "duKit" to "Weapons", "duGo" to "Play", "duDecl" to "Not now", "duNo" to "The other person does not want to play now.", "duBusy" to "The other person is busy.", "duPc" to "The other person is on a computer. The game works only between phones.", "duOld" to "No answer. The other person may need to update the app.", "duOff" to "The other person is offline.", "duBye" to "The opponent left the game.", "duLost" to "Lost connection to the opponent.", "duEnd" to "The call has ended.", "duWeb" to "The game did not start. Update Android System WebView in Google Play.",
        "rcList" to "Device access", "rcMine" to "Who can control my phone", "rcNone" to "Nobody. Access can only be opened during a call with the Give control button.", "rcTheirs" to "Devices opened to me", "rcForget" to "Remove"))

private fun ev(vararg x: Any) = JSONArray(x.toList())
private fun till(ms: Long) = java.text.SimpleDateFormat("d MMM, HH:mm", if (Core.lang == "ru") java.util.Locale("ru") else java.util.Locale.ENGLISH).format(java.util.Date(ms))
/** Состояние экрана управления. */
object RcView { var panel by mutableStateOf(false); var zoom by mutableStateOf(false); var kb by mutableStateOf(false); var menu by mutableStateOf(false); var bar by mutableStateOf(true); var pos by mutableStateOf(Offset.Zero); var give by mutableStateOf<String?>(null); fun reset() { panel = false; zoom = false; kb = false; menu = false; bar = true; pos = Offset.Zero } }

/** Касания поверх экрана собеседника. at переводит точку окна в точку его экрана (0…1) с учётом увеличения. */
@Composable
fun RcTouch(ph: Boolean, hover: Boolean, at: (Offset) -> Offset?) {
    val rc = Core.rc; val hap = LocalHapticFeedback.current; val f by rememberUpdatedState(at)
    Box(Modifier.fillMaxSize().semantics { contentDescription = "rc-touch" }.pointerInput(ph, hover) {      // hover — меню свёрнуто в мышку: палец водит стрелку, ничего не нажимая, кнопки мыши — на экране
        awaitEachGesture {
            val d = awaitFirstDown(requireUnconsumed = false); d.consume(); val p0 = f(d.position); val t0 = d.uptimeMillis; val slop = viewConfiguration.touchSlop; var last = p0
            if (ph) {
                val path = ArrayList<JSONArray>(); fun add(p: Offset?, t: Long) { if (p != null && path.size < 400) path.add(JSONArray(listOf(p.x.toDouble(), p.y.toDouble(), t))) }; add(p0, 0)
                while (true) { val e = awaitPointerEvent(); val c = e.changes.firstOrNull { it.id == d.id } ?: break; e.changes.forEach { it.consume() }; if (c.position != c.previousPosition) add(f(c.position), c.uptimeMillis - t0); if (!c.pressed) { last = f(c.position) ?: last; add(last, maxOf(1, c.uptimeMillis - t0)); break } }
                if (p0 != null && path.isNotEmpty()) rc.input(ev("p", JSONArray(path.toList()))); return@awaitEachGesture
            }
            var mode = 0; var y = 0f; var moved = Offset.Zero                         // 0 ждём, 1 тянем, 2 прокрутка, 3 правая кнопка уже нажата
            while (true) {
                val left = if (mode == 0) 480 - (android.os.SystemClock.uptimeMillis() - t0) else Long.MAX_VALUE
                val e = if (mode == 0) (if (left <= 0) null else withTimeoutOrNull(left) { awaitPointerEvent() }) else awaitPointerEvent()
                if (e == null) { mode = 3; if (p0 != null) { hap.performHapticFeedback(HapticFeedbackType.LongPress); rc.input(ev("m", p0.x.toDouble(), p0.y.toDouble()), ev("d", 2), ev("u", 2)) }; continue }
                val n = e.changes.count { it.pressed }; e.changes.forEach { it.consume() }; val pan = e.calculatePan(); moved += pan
                if (mode == 0 && n >= 2) { mode = 2; p0?.let { rc.input(ev("m", it.x.toDouble(), it.y.toDouble())) } }
                if (mode == 0 && moved.getDistance() > slop && p0 != null) { mode = 1; if (hover) rc.input(ev("m", p0.x.toDouble(), p0.y.toDouble())) else rc.input(ev("m", p0.x.toDouble(), p0.y.toDouble()), ev("d", 0)) }
                val pos = e.changes.firstOrNull { it.id == d.id }?.let { f(it.position) }
                if (mode == 1 && pos != null) { last = pos; rc.input(ev("m", pos.x.toDouble(), pos.y.toDouble())) }
                if (mode == 2) { y += pan.y / density * 3; if (kotlin.math.abs(y) >= 30) { rc.input(ev("w", y.toInt())); y = 0f } }
                if (n == 0) { if (mode == 1) { if (!hover) rc.input(ev("u", 0)) } else if (mode == 0 && p0 != null) rc.input(ev("m", p0.x.toDouble(), p0.y.toDouble()), ev("d", 0), ev("u", 0)); break }
            }
        }
    })
}
private fun key(vararg k: Int) { val l = k.map { ev("k", it, 1) } + k.reversed().map { ev("k", it, 0) }; Core.rc.input(*l.toTypedArray()) }

/** Меню управления: перетаскивается пальцем за любое место; ▲ сворачивает его в мышку с левой и правой кнопками. */
@OptIn(ExperimentalLayoutApi::class)
@Composable
fun BoxScope.RcBar(t: Map<String, String>) {
    val c = Core; val x = c.rcOn() ?: return; val v = RcView; var sure by remember { mutableStateOf("") }; val pc = x.d == "pc"
    @Composable fun B(s: String, on: Boolean = false, kind: GKind = GKind.Light, f: () -> Unit) = GButton(f, kind = if (on) GKind.Orange else kind, contentPadding = PaddingValues(9.dp, 6.dp)) { Text(s, fontSize = 12.sp, maxLines = 1, softWrap = false) }
    fun act(a: String) { v.menu = false; when (a) { "win" -> key(91); "tab" -> key(164, 9); "reboot", "reset" -> sure = a; else -> c.rc.input(ev("a", a)) } }
    var area by remember { mutableStateOf(IntSize.Zero) }; var me by remember { mutableStateOf(IntSize.Zero) }; val at = remember { arrayOfNulls<androidx.compose.ui.layout.LayoutCoordinates>(1) }
    fun fit(p: Offset) = Offset(p.x.coerceIn(-maxOf(0, area.width - me.width) / 2f, maxOf(0, area.width - me.width) / 2f), p.y.coerceIn(0f, maxOf(0, area.height - me.height).toFloat()))      // за край экрана не уезжает, в том числе после поворота
    Box(Modifier.fillMaxSize().windowInsetsPadding(WindowInsets.safeDrawing).padding(bottom = if (v.kb) 112.dp else 0.dp).onSizeChanged { area = it }) { Column(Modifier.align(Alignment.TopCenter).offset { fit(v.pos).round() }.onSizeChanged { me = it }.onGloballyPositioned { at[0] = it }.pointerInput(Unit) {      // считаем от экрана, а не от самого меню: оно ведь едет вместе с пальцем
            fun abs(p: Offset) = at[0]?.takeIf { it.isAttached }?.localToRoot(p) ?: p
            awaitEachGesture {
                val d = awaitFirstDown(requireUnconsumed = false); val from = abs(d.position); val was = fit(v.pos); var on = false
                val pass = if (v.bar && !v.menu) PointerEventPass.Initial else PointerEventPass.Main                 // раньше кнопок под пальцем: потянули меню — кнопка не нажмётся
                while (true) {
                    val h = awaitPointerEvent(pass).changes.firstOrNull { it.id == d.id } ?: break; if (!on && h.isConsumed) break                        // это нажали кнопку мыши или листают список
                    val k = abs(h.position) - from; if (!on && k.getDistance() > viewConfiguration.touchSlop) on = true; if (on) { h.consume(); v.pos = fit(was + k) }; if (!h.pressed) { if (!on && !v.bar) v.bar = true; break }
                }
            } }, horizontalAlignment = Alignment.CenterHorizontally) {
        if (!v.bar) RcMouse(t, pc) { v.bar = true } else Column(Modifier.clip(RoundedCornerShape(14.dp)).background(Color(0xEB0B1B2B)).padding(6.dp)) {
            FlowRow(horizontalArrangement = Arrangement.spacedBy(5.dp), verticalArrangement = Arrangement.spacedBy(5.dp)) {
                B(t["rcEnd"]!!, kind = GKind.Red) { c.rc.leave() }; B(t["rcMenu"]!!, v.menu) { v.menu = !v.menu }; B(t["rcKb"]!!, v.kb) { v.kb = !v.kb }; B(t["rcZoom"]!!, v.zoom) { v.zoom = !v.zoom }; if (x.n > 1) B(t["rcMon"]!!) { c.rc.mon() }; B(t["rcPan"]!!, v.panel) { v.panel = !v.panel }; B("▲") { v.bar = false; v.menu = false }
            }
            Text("✥ " + c.nameOf(x.addr) + " · " + t["rcTo"] + " " + till(x.till) + (if (x.adm) " · " + t["rcA"] else ""), color = Color.White, fontSize = 11.sp, maxLines = 1)
            if (v.menu) Column(Modifier.heightIn(max = 330.dp).verticalScroll(rememberScrollState())) {
                FlowRow(horizontalArrangement = Arrangement.spacedBy(5.dp), verticalArrangement = Arrangement.spacedBy(5.dp)) { (if (pc) listOf("apps", "pick", "explorer", "settings", "taskmgr", "cmd", "devmgr", "win", "tab", "reboot") + (if (x.adm) listOf("reset") else emptyList()) else listOf("back", "home", "recent", "shade")).forEach { a -> B(t["a_$a"]!!) { act(a) } } }
                if (pc) Text(t["rcTap"]!! + (if (!x.adm) "\n" + t["rcUac"] else ""), Modifier.padding(4.dp), color = Color(0xFFD5E6F5), fontSize = 11.sp, lineHeight = 14.sp)
            }
        }
    } }
    if (v.kb) RcKeys(t, pc)
    if (sure.isNotEmpty()) AlertDialog(onDismissRequest = { sure = "" }, title = { Text(t["a_$sure"]!!) }, text = { Text(t[if (sure == "reset") "rcRsQ" else "rcRbQ"]!!) }, confirmButton = { GButton({ c.rc.input(ev("a", sure)); sure = "" }, kind = GKind.Red) { Text(t["yes"]!!) } }, dismissButton = { GButton({ sure = "" }, kind = GKind.Light) { Text(t["cancel"]!!) } })
}
/** Свёрнутое меню — мышка: левая и правая кнопки по бокам, посередине значок (касание разворачивает меню, протягивание двигает). Кнопки можно держать: второй палец тогда тянет. */
@Composable
private fun RcMouse(t: Map<String, String>, pc: Boolean, open: () -> Unit) {
    val rc = Core.rc; val hap = LocalHapticFeedback.current
    @Composable fun Key(n: Int, l: String, id: String, shape: RoundedCornerShape) { var on by remember { mutableStateOf(false) }
        DisposableEffect(Unit) { onDispose { if (on) rc.input(ev("u", n)) } }                          // меню развернули или управление кончилось с зажатой кнопкой
        Box(Modifier.size(58.dp, 62.dp).clip(shape).background(if (on) Color(0xFFF28C00) else Color(0xFFE8F2FB)).border(2.dp, Color(0xFF7DB4E0), shape).semantics { contentDescription = id }.pointerInput(n) {
            awaitEachGesture { awaitFirstDown().consume(); on = true; hap.performHapticFeedback(HapticFeedbackType.LongPress); rc.input(ev("d", n)); try { while (true) { val e = awaitPointerEvent(); e.changes.forEach { it.consume() }; if (e.changes.none { it.pressed }) break } } finally { on = false; rc.input(ev("u", n)) } } }, contentAlignment = Alignment.Center) { Text(l, color = Color(0xFF0B1B2B), fontSize = 15.sp, fontWeight = FontWeight.Bold) } }
    Row(Modifier.clip(RoundedCornerShape(20.dp)).background(Color(0xD90B1B2B)).padding(4.dp), horizontalArrangement = Arrangement.spacedBy(3.dp), verticalAlignment = Alignment.CenterVertically) {
        if (pc) Key(0, t["rcL"]!!, "rc-left", RoundedCornerShape(topStart = 17.dp, bottomStart = 17.dp, topEnd = 4.dp, bottomEnd = 4.dp))
        Column(Modifier.size(54.dp, 62.dp).semantics { contentDescription = "rc-mouse"; onClick { open(); true } }, horizontalAlignment = Alignment.CenterHorizontally, verticalArrangement = Arrangement.Center) { Text("🖱", fontSize = 24.sp); Text("▼", color = Color.White, fontSize = 11.sp, lineHeight = 12.sp) }
        if (pc) Key(2, t["rcR"]!!, "rc-right", RoundedCornerShape(topStart = 4.dp, bottomStart = 4.dp, topEnd = 17.dp, bottomEnd = 17.dp))
    }
}
/** Клавиатура: сравниваем поле с тем, что уже отправлено, и досылаем разницу — так работают и подсказки, и ввод жестом. */
@Composable
private fun BoxScope.RcKeys(t: Map<String, String>, pc: Boolean) {
    val rc = Core.rc; var s by remember { mutableStateOf("") }
    fun del(n: Int) { repeat(n) { if (pc) key(8) else rc.input(ev("a", "del")) } }; fun enter() { if (pc) key(13) else rc.input(ev("a", "enter")); s = "" }
    @Composable fun K(l: String, f: () -> Unit) = GButton(f, kind = GKind.Light, contentPadding = PaddingValues(10.dp, 6.dp)) { Text(l, fontSize = 12.sp, maxLines = 1, softWrap = false) }
    Column(Modifier.align(Alignment.BottomCenter).imePadding().fillMaxWidth().background(MaterialTheme.colorScheme.background).padding(6.dp)) {
        Row(Modifier.horizontalScroll(rememberScrollState()).padding(bottom = 4.dp), horizontalArrangement = Arrangement.spacedBy(5.dp)) {
            K("⌫") { if (s.isNotEmpty()) s = s.dropLast(1); del(1) }; K("Enter") { enter() }
            if (pc) { K("Esc") { key(27) }; K("Tab") { key(9) }; K("Del") { key(46) }; K("←") { key(37) }; K("↑") { key(38) }; K("↓") { key(40) }; K("→") { key(39) }; K("Ctrl+A") { key(162, 65) }; K("Ctrl+C") { key(162, 67) }; K("Ctrl+V") { key(162, 86) }; K("Ctrl+Z") { key(162, 90) }; K("Alt+F4") { key(164, 115) }; K("F5") { key(116) } }
        }
        OutlinedTextField(s, { x -> val y = x.replace("\n", ""); val n = s.commonPrefixWith(y).length; del(s.length - n); if (y.length > n) rc.input(ev("t", y.substring(n))); s = y; if (x.contains('\n')) enter() }, Modifier.fillMaxWidth().semantics { contentDescription = "rc-keys" }, placeholder = { Text(t["rcType"]!!, fontSize = 12.sp) }, singleLine = true,
            keyboardOptions = KeyboardOptions(capitalization = KeyboardCapitalization.None, imeAction = ImeAction.Send), keyboardActions = KeyboardActions(onSend = { enter() }))
    }
}

/** Кнопки в разговоре: «Дать управление» и, если нам открыли доступ, «Управлять». */
@Composable
fun RcTools(t: Map<String, String>) {
    val c = Core; val a = c.peer?.removePrefix("m:") ?: return; if (c.gcall != null || c.state != "talk" || c.contacts[a]?.implicit != false || !c.canCam()) return
    Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(6.dp)) {
        if (c.rc.may(a) != null && c.rc.ctl == null && !c.scrOn) GButton({ c.rcStart(a) }, Modifier.weight(1f), contentPadding = PaddingValues(8.dp, 9.dp)) { Text("🖱 " + t["rcCtl"], maxLines = 1, fontSize = 13.sp) }
        if (c.rc.ses == null && c.rc.ctl == null) GButton({ RcView.give = a }, Modifier.weight(1f), kind = GKind.Light, contentPadding = PaddingValues(8.dp, 9.dp)) { Text("🖱 " + t["rcGive"], maxLines = 1, fontSize = 13.sp) }
    }
}
/** В переписке: подключиться к устройству, доступ к которому открыт. */
@Composable
fun RcChatButton(t: Map<String, String>, a: String) { val c = Core; val x = c.rc.may(a) ?: return; GButton({ c.rcStart(a) }, Modifier.fillMaxWidth().padding(vertical = 3.dp), enabled = c.state == "idle" && c.canTalk(a)) { Text("🖱 " + t["rcCtl"] + " · " + t["rcTo"] + " " + till(x.till)) } }

@OptIn(ExperimentalLayoutApi::class)
@Composable
fun RcDialogs(t: Map<String, String>) {
    val c = Core; val rc = c.rc; val ctx = LocalContext.current
    LaunchedEffect(rc.note) { if (rc.note.isNotEmpty()) { t[rc.note]?.let { toast(ctx, it) }; rc.note = "" } }
    LaunchedEffect(c.rcOn() == null) { RcView.reset() }; LaunchedEffect(c.state) { if (c.state != "talk") RcView.give = null }
    val hold = RcView.give != null || rc.inp != null || rc.offer != null; LaunchedEffect(hold) { c.busyUi = hold }
    // доступ открыт — Android спрашивает хозяина о показе экрана (каждый раз; обойти это нельзя и не нужно)
    val go = rememberLauncherForActivityResult(ActivityResultContracts.StartActivityForResult()) { r -> val f = { c.busyUi = false; val d = r.data; if (r.resultCode == android.app.Activity.RESULT_OK && d != null) { c.rcScreen(d); if (rc.ses != null) (ctx as? android.app.Activity)?.moveTaskToBack(true) } else rc.refuse() }; val a = ctx as? android.app.Activity; if (a == null) f() else Upright.done(a, f) }
    val askNow = rc.ask != null && c.appVisible && c.canCam()
    LaunchedEffect(rc.ask, askNow, c.resumeTick) { val a = rc.ask ?: return@LaunchedEffect; if (!askNow) { if (!c.appVisible) c.rcNote(a, "rcask"); return@LaunchedEffect }; if (rc.hands == null) { rc.noHands(a); RcView.give = a; return@LaunchedEffect }
        if (c.scrOn) { rc.session(a, true); return@LaunchedEffect }
        try { c.busyUi = true; c.busyOut = System.currentTimeMillis(); val mp = ctx.getSystemService(android.media.projection.MediaProjectionManager::class.java); val f = { try { go.launch(if (Build.VERSION.SDK_INT >= 34) mp.createScreenCaptureIntent(android.media.projection.MediaProjectionConfig.createConfigForDefaultDisplay()) else mp.createScreenCaptureIntent()) } catch (e: Exception) { c.busyUi = false; rc.refuse() } }; val act = ctx as? android.app.Activity; if (act == null) f() else Upright.ask(act, f) } catch (e: Exception) { c.busyUi = false; rc.refuse() } }

    rc.inp?.let { i -> var p by remember(i.id) { mutableStateOf("") }
        AlertDialog(onDismissRequest = {}, modifier = Modifier.imePadding(), title = { Text("🖱 " + t["rcInT"]) }, text = { Column(Modifier.verticalScroll(rememberScrollState())) {
            Text(c.nameOf(i.addr) + " " + t["rcInQ"]); Text(t["rcFor"] + " " + t["rch${i.hours}"] + ". " + t["rcInA"], Modifier.padding(vertical = 6.dp), style = MaterialTheme.typography.bodySmall)
            OutlinedTextField(p, { p = it.take(64) }, enabled = i.wait == 0L, singleLine = true, label = { Text(t["rcInP"]!!) }, modifier = Modifier.fillMaxWidth().semantics { contentDescription = "rc-pass" }, keyboardActions = KeyboardActions(onDone = { rc.enter(p); p = "" }))
            if (i.wait > 0) Text("⏳ " + t["rcChk"]) else if (i.err.isNotEmpty()) Text(t["rcE_" + i.err] + (if (i.err == "bad") " " + t["rcTries"] + ": " + i.left else ""), color = MaterialTheme.colorScheme.error)
        } }, confirmButton = { GButton({ rc.enter(p); p = "" }, enabled = i.wait == 0L && p.isNotBlank()) { Text(t["rcIn"]!!) } }, dismissButton = { GButton({ rc.decline() }, kind = GKind.Light) { Text(t["rcNo"]!!) } })
    }
    rc.offer?.let { o ->
        AlertDialog(onDismissRequest = {}, title = { Text("🖱 " + c.nameOf(o.addr) + ": " + t["rcWait"]) }, text = { Column { Text(t[if (o.sent) "rcSent" else "rcSay"]!!); if (o.n > 0) Text(t["rcTries"] + ": " + (Remote.TRIES - o.n), color = MaterialTheme.colorScheme.error); Text(t["rcOld"]!!, Modifier.padding(top = 6.dp), style = MaterialTheme.typography.bodySmall) } },
            confirmButton = { if (!o.sent) GButton({ rc.sendPass() }) { Text(t["rcSend"]!!) } }, dismissButton = { GButton({ rc.cancel() }, kind = GKind.Light) { Text(t["cancel"]!!) } })
        return
    }
    val a = RcView.give ?: return; val shut = { RcView.give = null }
    if (!rc.handsOn) {
        AlertDialog(onDismissRequest = shut, title = { Text("🖱 " + t["rcAccT"]) }, text = { Column(Modifier.verticalScroll(rememberScrollState())) { Text(t["rcAccQ"]!!); if (Build.VERSION.SDK_INT >= 33) { Text(t["rcAcc1"]!!, Modifier.padding(vertical = 8.dp), style = MaterialTheme.typography.bodySmall)
            GButton({ c.busyOut = System.currentTimeMillis(); try { ctx.startActivity(Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS, Uri.parse("package:" + ctx.packageName))) } catch (e: Exception) { } }, Modifier.fillMaxWidth(), kind = GKind.Light) { Text(t["rcAccA"]!!) } } } },
            confirmButton = { GButton({ c.busyOut = System.currentTimeMillis(); try { ctx.startActivity(Intent(Settings.ACTION_ACCESSIBILITY_SETTINGS)) } catch (e: Exception) { } }) { Text(t["rcAccB"]!!) } }, dismissButton = { GButton(shut, kind = GKind.Light) { Text(t["cancel"]!!) } }); return
    }
    rc.grant(a)?.let { g -> AlertDialog(onDismissRequest = shut, title = { Text("🖱 " + c.nameOf(a)) }, text = { Text(t["rcHas"] + " " + till(g.till)) }, confirmButton = { GButton({ shut(); rc.ask = a }) { Text(t["rcOn"]!!) } }, dismissButton = { GButton({ rc.revoke(a); shut() }, kind = GKind.Red) { Text(t["rcRev"]!!) } }); return }
    var p by remember(a) { mutableStateOf("") }; var h by remember(a) { mutableIntStateOf(24) }; var err by remember(a) { mutableStateOf("") }
    AlertDialog(onDismissRequest = shut, modifier = Modifier.imePadding(), title = { Text("🖱 " + t["rcT"]) }, text = { Column(Modifier.verticalScroll(rememberScrollState())) {
        Text(t["rcQ"]!!, fontWeight = FontWeight.Bold); Text(t["rcWho"] + ": " + c.nameOf(a), Modifier.padding(vertical = 4.dp))
        Text(t["rcWarn"]!!, Modifier.clip(RoundedCornerShape(10.dp)).background(Color(0xFFFFF3CD)).border(2.dp, Color(0xFFF2B705), RoundedCornerShape(10.dp)).padding(8.dp), color = Color(0xFF5C3B00), fontSize = 13.sp, lineHeight = 17.sp)
        OutlinedTextField(p, { p = it.take(64) }, singleLine = true, label = { Text(t["rcPass"]!!) }, modifier = Modifier.fillMaxWidth().padding(top = 6.dp).semantics { contentDescription = "rc-new" }); GButton({ p = (100000 + java.security.SecureRandom().nextInt(900000)).toString() }, Modifier.padding(top = 4.dp), kind = GKind.Light, contentPadding = PaddingValues(10.dp, 6.dp)) { Text(t["rcRnd"]!!) }
        Text(t["rcFor"]!!, Modifier.padding(top = 6.dp)); FlowRow(horizontalArrangement = Arrangement.spacedBy(6.dp)) { Remote.HOURS.forEach { n -> FilterChip(h == n, { h = n }, { Text(t["rch$n"]!!) }) } }
        Text(t["rcTill"]!!, style = MaterialTheme.typography.bodySmall); if (err.isNotEmpty()) Text(t["rcEr_$err"] ?: err, color = MaterialTheme.colorScheme.error)
    } }, confirmButton = { GButton({ err = rc.propose(a, p, h); if (err.isEmpty()) shut() }, enabled = p.trim().length >= 4) { Text(t["rcOpen"]!!) } }, dismissButton = { GButton(shut, kind = GKind.Light) { Text(t["cancel"]!!) } })
}
/** «Ещё»: кому открыт доступ и кто открыл нам. */
@Composable
fun RcCard(t: Map<String, String>) { val c = Core; c.tick; Column(Modifier.fillMaxWidth().panel().padding(12.dp)) {
    @Composable fun R(s: String, b: String, k: GKind, f: () -> Unit) = Row(Modifier.fillMaxWidth().padding(vertical = 3.dp), verticalAlignment = Alignment.CenterVertically) { Text(s, Modifier.weight(1f)); GButton(f, kind = k, contentPadding = PaddingValues(10.dp, 6.dp)) { Text(b, fontSize = 13.sp) } }
    Text("🖱 " + t["rcList"], style = MaterialTheme.typography.titleSmall); val g = c.rc.grants.keys.toList().mapNotNull { a -> c.rc.grant(a)?.let { a to it } }
    Text(t["rcMine"]!!, Modifier.padding(top = 4.dp), fontWeight = FontWeight.Bold); if (g.isEmpty()) Text(t["rcNone"]!!, style = MaterialTheme.typography.bodySmall); g.forEach { (a, x) -> R(c.nameOf(a) + " · " + t["rcTo"] + " " + till(x.till), t["rcRev"]!!, GKind.Red) { c.rc.revoke(a) } }
    val l = c.rc.access.keys.toList().mapNotNull { a -> c.rc.may(a)?.let { a to it } }; if (l.isNotEmpty()) Text(t["rcTheirs"]!!, Modifier.padding(top = 4.dp), fontWeight = FontWeight.Bold); l.forEach { (a, _) -> R(c.nameOf(a), t["rcForget"]!!, GKind.Light) { c.rc.forget(a) }; RcChatButton(t, a) }
} }

/** Экран звонка, открытый отдельно от программы (телефон был заблокирован или программа свёрнута): приглашение в игру и запуск игры нужны и здесь. */
@Composable
fun CallGame(t: Map<String, String>, onClose: () -> Unit) {
    val c = Core; val d = c.duel; val ctx = LocalContext.current; val big = PaddingValues(16.dp, 14.dp)
    fun go(i: Intent) { c.busyOut = System.currentTimeMillis(); if (Build.VERSION.SDK_INT >= 26) (ctx as? android.app.Activity)?.let { a -> try { a.getSystemService(android.app.KeyguardManager::class.java).requestDismissKeyguard(a, null) } catch (e: Exception) { } }; ctx.startActivity(i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_SINGLE_TOP)); onClose() }
    LaunchedEffect(d.live) { if (d.live != null) try { go(Intent(ctx, DuelActivity::class.java).putExtra("coop", d.coop)) } catch (e: Exception) { d.quit() } }
    LaunchedEffect(d.note) { if (d.note.isNotEmpty() && !c.shown) { t[d.note]?.let { toast(ctx, it) }; d.note = "" } }
    if (c.state != "talk") return; val a = d.inp
    if (a != null) Column(Modifier.fillMaxWidth().card().padding(12.dp), verticalArrangement = Arrangement.spacedBy(10.dp)) {
        Text("🎮 " + c.nameFor(a) + " " + t[if (d.duoIn) "duoAsk" else "duAsk"], fontWeight = FontWeight.Bold)
        GButton({ d.accept() }, Modifier.fillMaxWidth(), contentPadding = big) { Text(t["ringPlay"]!!, fontSize = 18.sp) }
        GButton({ d.decline() }, Modifier.fillMaxWidth(), kind = GKind.Light) { Text(t["duDecl"]!!) }
    }
    else if (c.tick >= 0 && d.called?.let { System.currentTimeMillis() - it.third < 90000 } == true) Row(Modifier.fillMaxWidth().card().padding(12.dp), verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(10.dp)) { CircularProgressIndicator(Modifier.size(24.dp)); Text(t["gameWait"]!!, fontWeight = FontWeight.Bold) }
    else if (c.tick >= 0 && c.state == "talk" && !c.locked) GButton({ d.setup = true; go(Intent(ctx, MainActivity::class.java)) }, Modifier.fillMaxWidth(), kind = GKind.Orange) { Text("🎮 " + t["duel"]) }
}

/** Приглашение в игру и запуск её экрана. */
@Composable
fun DuelDialogs(t: Map<String, String>) {
    val c = Core; val d = c.duel; val ctx = LocalContext.current
    LaunchedEffect(c.ended) { if (c.ended.isNotEmpty()) { t[c.ended]?.let { toast(ctx, it) }; c.ended = "" } }
    LaunchedEffect(d.note) { if (d.note.isNotEmpty()) { t[d.note]?.let { toast(ctx, it) }; d.note = "" } }
    LaunchedEffect(d.live, c.resumeTick) { if (d.live != null && c.shown) { c.busyOut = System.currentTimeMillis(); try { ctx.startActivity(Intent(ctx, DuelActivity::class.java).putExtra("coop", d.coop).addFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP or Intent.FLAG_ACTIVITY_NO_USER_ACTION)) } catch (e: Exception) { d.quit() } } }
    val hold = d.out != null || d.inp != null || d.setup || c.storm.inp != null; LaunchedEffect(hold) { c.busyUi = hold }
    if (d.setup) DuelSetup(t)
    if (c.storm.inp != null) androidx.compose.ui.window.Dialog({}, androidx.compose.ui.window.DialogProperties(usePlatformDefaultWidth = false)) { InviteCard(t) { yes -> if (!yes) c.storm.refuse() else c.storm.accept()?.let { x -> if (!c.storm.start(ctx, x)) toast(ctx, t["duWeb"]!!) } } }
    d.out?.let { a -> AlertDialog(onDismissRequest = {}, title = { Text("🎮 " + t["duT"]) }, text = { Column(Modifier.verticalScroll(rememberScrollState())) { Text(c.nameFor(a) + ": " + t["duWait"], fontWeight = FontWeight.Bold); Text(t[if (d.duo) "duoTip" else "duTip"]!!, Modifier.padding(top = 8.dp), style = MaterialTheme.typography.bodySmall) } }, confirmButton = {}, dismissButton = { GButton({ d.cancel() }, kind = GKind.Light) { Text(t["cancel"]!!) } }) }
    d.inp?.let { a -> AlertDialog(onDismissRequest = {}, title = { Text("🎮 " + t["duT"]) }, text = { Column(Modifier.verticalScroll(rememberScrollState())) { Text(c.nameFor(a) + " " + t[if (d.duoIn) "duoAsk" else "duAsk"], fontWeight = FontWeight.Bold); if (!d.duoIn) d.theirs?.let { DuelKitLine(t, it) }; Spacer(Modifier.height(8.dp)); DuelVib(t); Text(t[if (d.duoIn) "duoTip" else "duTip"]!!, Modifier.padding(top = 8.dp), style = MaterialTheme.typography.bodySmall) } }, confirmButton = { GButton({ d.accept() }) { Text(t["duGo"]!!) } }, dismissButton = { GButton({ d.decline() }, kind = GKind.Light) { Text(t["duDecl"]!!) } }) }
}

private class Arm(val id: String, val name: String, val dmg: Int, val mag: Int, val delay: Int, val reload: Int)
/** Параметры оружия берутся из того же файла, что и в игре. */
@Composable
private fun arms(): List<Arm> { val ctx = LocalContext.current; return remember(Core.lang) { try { val o = org.json.JSONObject(ctx.assets.open("duel/arms.js").bufferedReader().readText().substringAfter("=")); (Duel.ARMS.keys + Duel.PAID.keys).map { k -> val x = o.getJSONObject(k); Arm(k, if (Core.lang == "ru") x.getString("name").lowercase().replaceFirstChar { it.uppercase() } else x.getString("en"), x.getInt("dmg"), x.getInt("mag"), x.getInt("delay"), x.getInt("reload")) } } catch (e: Exception) { emptyList() } } }
@Composable
private fun ArmPic(id: String, w: Int, h: Int) { val ctx = LocalContext.current; val b = remember(id) { try { ctx.assets.open("duel/i-$id.webp").use { android.graphics.BitmapFactory.decodeStream(it) }?.asImageBitmap() } catch (e: Exception) { null } }; Box(Modifier.size(w.dp, h.dp).clip(RoundedCornerShape(8.dp)).background(Color(0xFF39424B)).padding(4.dp), contentAlignment = Alignment.Center) { if (b != null) Image(b, null, Modifier.fillMaxSize(), contentScale = ContentScale.Fit) } }
/** Чем предлагают играть. */
@Composable
private fun DuelKitLine(t: Map<String, String>, k: org.json.JSONObject) {
    val w = k.getJSONObject("w"); Text(t["duHp"] + ": " + "%,d".format(java.util.Locale.ROOT, k.getInt("h")).replace(',', ' ') + " %", Modifier.padding(top = 8.dp), fontWeight = FontWeight.Bold); Text(t["duKit"]!! + ":", Modifier.padding(top = 8.dp), fontWeight = FontWeight.Bold)
    arms().filter { w.has(it.id) }.forEach { a -> Row(Modifier.padding(top = 4.dp), verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(8.dp)) { ArmPic(a.id, 72, 32); Text(a.name + if (a.id == "knife") "" else " · " + w.getInt(a.id).let { if (it < 0) "∞" else "$it" }, style = MaterialTheme.typography.bodyMedium) } }
    if (k.getInt("n") > 0) Row(Modifier.padding(top = 4.dp), verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(8.dp)) { ArmPic("grenade", 72, 32); Text(t["duNade"] + " · " + k.getInt("n"), style = MaterialTheme.typography.bodyMedium) }
    if (k.optInt("g") > 0) Row(Modifier.padding(top = 4.dp), verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(8.dp)) { ArmPic("gl", 72, 32); Text(t["duGl"] + " · " + k.getInt("g"), style = MaterialTheme.typography.bodyMedium) }
    if (k.optInt("sh") > 0) Row(Modifier.padding(top = 4.dp), verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(8.dp)) { ArmPic("shield", 72, 32); Text(t["duSh"]!!, style = MaterialTheme.typography.bodyMedium) }
}
@Composable
private fun BuyButton(t: Map<String, String>, id: String, done: () -> Unit) { val p = Duel.PRICE[id] ?: return; GButton({ Core.gameBuy(id); if (Core.progOwn(id)) done() }, enabled = Core.prog.optInt("xp") >= p, contentPadding = PaddingValues(10.dp, 8.dp)) { Text("${t["duBuy"]} ⭐$p", fontSize = 13.sp, maxLines = 1, softWrap = false) } }
@Composable
private fun DuelVib(t: Map<String, String>) = Row(Modifier.fillMaxWidth(), verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(8.dp)) { Column(Modifier.weight(1f)) { Text("📳 " + t["duVib"], fontWeight = FontWeight.Bold); Text(t["duVibTip"]!!, style = MaterialTheme.typography.bodySmall) }; Switch(Core.duelVib, { Core.vibrateInDuel(it) }, Modifier.semantics { contentDescription = t["duVib"]!! }) }
@Composable
private fun Stepper(label: String, v: String, less: () -> Unit, more: () -> Unit) = Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(6.dp)) {
    GButton(less, Modifier.size(46.dp, 40.dp).semantics { contentDescription = "$label −" }, kind = GKind.Light, contentPadding = PaddingValues(0.dp)) { Text("−", fontSize = 20.sp) }; Text(v, Modifier.width(44.dp), fontWeight = FontWeight.Bold, textAlign = androidx.compose.ui.text.style.TextAlign.Center); GButton(more, Modifier.size(46.dp, 40.dp).semantics { contentDescription = "$label +" }, kind = GKind.Light, contentPadding = PaddingValues(0.dp)) { Text("+", fontSize = 20.sp) }
}
/** Во время разговора: «Штурм» с теми, с кем говорим. */
@Composable
private fun StormRow(t: Map<String, String>, go: () -> Unit) = Column(Modifier.fillMaxWidth()) { GButton(go, Modifier.fillMaxWidth(), kind = GKind.Green) { Text("⚔ " + t["storm"], fontWeight = FontWeight.Bold) }; Text(t["stormTip"]!!, style = MaterialTheme.typography.bodySmall) }
/** Выбор оружия, патронов, гранат, прицела и комнаты — у того, кто приглашает. */
@Composable
private fun DuelSetup(t: Map<String, String>) {
    val c = Core; val d = c.duel; val ctx0 = LocalContext.current; val list = arms(); val from = remember { d.mine }; val w0 = from.getJSONObject("w")
    val ammo = remember { mutableStateMapOf<String, Int>().apply { (Duel.ARMS + Duel.PAID).forEach { (k, n) -> put(k, if (w0.has(k)) w0.getInt(k) else n) } } }; val on = remember { mutableStateMapOf<String, Boolean>().apply { (Duel.ARMS.keys + Duel.PAID.keys).forEach { put(it, w0.has(it) && (it !in Duel.PAID || Core.progOwn(it))) } } }
    var nades by remember { mutableIntStateOf(from.getInt("n")) }; var sight by remember { mutableStateOf(from.getString("s")) }; var room by remember { mutableIntStateOf(from.getInt("r")) }; var hp by remember { mutableStateOf(from.getInt("h").toString()) }
    var gl by remember { mutableIntStateOf(if (c.progOwn("gl")) from.getInt("g") else 0) }; var sh by remember { mutableStateOf(c.progOwn("shield") && from.getInt("sh") == 1) }
    @Suppress("UNUSED_VARIABLE") val tk = c.tick; val near = d.mates(); val team = c.gcall != null; val who = remember { mutableStateMapOf<String, Boolean>() }
    val stormGo = { d.setup = false; if (!c.storm.start(ctx0)) toast(ctx0, t["duWeb"]!!) }
    if (near.isEmpty()) { if (c.state != "talk") { LaunchedEffect(Unit) { d.setup = false }; return }      // прямой связи для AR Дуэли нет, а «Штурм» можно и так
        AlertDialog(onDismissRequest = { d.setup = false }, title = { Text("🎮 " + t["duel"]) }, text = { Column(verticalArrangement = Arrangement.spacedBy(8.dp)) { StormRow(t, stormGo); Text(t["duFar"]!!, style = MaterialTheme.typography.bodySmall) } }, confirmButton = {}, dismissButton = { GButton({ d.setup = false }, kind = GKind.Light) { Text(t["cancel"]!!) } }); return }
    if (team) LaunchedEffect(Unit) { d.duo = true }
    AlertDialog(onDismissRequest = { d.setup = false }, title = { Text("🎮 " + t["duSet"]) }, text = { Column(Modifier.verticalScroll(rememberScrollState()), verticalArrangement = Arrangement.spacedBy(8.dp)) {
        StormRow(t, stormGo)
        if (!team) Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(6.dp)) { listOf(false to "⚔ " + t["duMode"], true to "🤝 " + t["duoMode"]).forEach { (v, s) -> GButton({ d.duo = v }, Modifier.weight(1f), kind = if (d.duo == v) GKind.Green else GKind.Light, contentPadding = PaddingValues(4.dp, 10.dp)) { Text(s, fontSize = 13.sp, textAlign = androidx.compose.ui.text.style.TextAlign.Center) } } }
        if (d.duo || team) { Text(t["duoTip"]!!); if (team) { Text(t["duoWho"]!!, fontWeight = FontWeight.Bold); near.forEach { a -> val on = who[a] ?: (near.indexOf(a) < 3); Row(Modifier.fillMaxWidth(), verticalAlignment = Alignment.CenterVertically) { Text(c.nameFor(a), Modifier.weight(1f)); Switch(on, { v -> if (!v || near.count { who[it] ?: (near.indexOf(it) < 3) } < 3) who[a] = v }, Modifier.semantics { contentDescription = c.nameFor(a) }) } } }; DuelVib(t); Text(t["duoKit"]!!, style = MaterialTheme.typography.bodySmall); return@Column }
        Text(t["duSetTip"]!!, style = MaterialTheme.typography.bodySmall)
        Row(Modifier.fillMaxWidth(), verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(8.dp)) { Column(Modifier.weight(1f)) { Text("❤ " + t["duHp"], fontWeight = FontWeight.Bold); Text(t["duHpTip"]!!, style = MaterialTheme.typography.bodySmall) }
            OutlinedTextField(hp, { v -> hp = v.filter { it.isDigit() }.trimStart('0').take(7).let { if ((it.toIntOrNull() ?: 0) > 1000000) "1000000" else it } }, Modifier.width(132.dp).semantics { contentDescription = "life" }, singleLine = true, suffix = { Text("%") }, keyboardOptions = KeyboardOptions(keyboardType = androidx.compose.ui.text.input.KeyboardType.Number, imeAction = ImeAction.Done)) }
        Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(4.dp)) { listOf(100 to "100", 500 to "500", 1000 to "1000", 10000 to if (c.lang == "ru") "10 т." else "10K", 1000000 to if (c.lang == "ru") "1 млн" else "1M").forEach { (n, s) -> GButton({ hp = "$n" }, Modifier.weight(1f), kind = if (hp == "$n") GKind.Green else GKind.Light, contentPadding = PaddingValues(1.dp, 8.dp)) { Text(s, fontSize = 12.sp, maxLines = 1, softWrap = false) } } }
        DuelVib(t); Text(t["duHead"]!!, style = MaterialTheme.typography.bodySmall)
        Row(Modifier.fillMaxWidth(), verticalAlignment = Alignment.CenterVertically) { Column(Modifier.weight(1f)) { Text("⭐ " + t["duXp"] + ": " + c.prog.optInt("xp"), fontWeight = FontWeight.Bold); Text(t["duXpTip"]!!, style = MaterialTheme.typography.bodySmall) } }
        list.forEach { a -> val use = on[a.id] == true; val locked = a.id in Duel.PAID && !c.progOwn(a.id); Column(Modifier.fillMaxWidth().border(1.dp, if (use) MaterialTheme.colorScheme.primary else MaterialTheme.colorScheme.outlineVariant, RoundedCornerShape(12.dp)).padding(8.dp)) {
            Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(8.dp)) { ArmPic(a.id, 92, 40); Text(a.name, Modifier.weight(1f), fontWeight = FontWeight.Bold); if (locked) BuyButton(t, a.id) { on[a.id] = true } else Switch(use, { v -> if (v || on.count { it.value } > 1) on[a.id] = v }, Modifier.semantics { contentDescription = a.name }) }
            Text("${t["duDmg"]} ${a.dmg}%, ${t["duEdge"]} ${a.dmg / 2}% · ${a.mag} ${t["duMag"]}" + (if (a.mag > 1) " · ${60000 / a.delay} ${t["duRate"]}" else "") + " · ${t["duRel"]} ${if (a.reload % 1000 == 0) "${a.reload / 1000}" else "${a.reload / 1000}.${a.reload % 1000 / 100}"} ${t["duSec"]}", style = MaterialTheme.typography.bodySmall)
            if (use && a.id != "knife") Row(Modifier.fillMaxWidth(), verticalAlignment = Alignment.CenterVertically) { val n = ammo[a.id]!!; val top = a.mag * 10; Text(t["duAmmo"]!!, Modifier.weight(1f)); Stepper(a.name, if (n < 0) "∞" else "$n", { ammo[a.id] = if (n < 0) top else maxOf(a.mag, n - a.mag) }, { ammo[a.id] = if (n < 0 || n + a.mag > top) -1 else n + a.mag }) }
        } }
        Row(Modifier.fillMaxWidth(), verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(8.dp)) { ArmPic("grenade", 46, 46); Column(Modifier.weight(1f)) { Text(t["duNade"]!!, fontWeight = FontWeight.Bold); Text(t["duNadeTip"]!!, style = MaterialTheme.typography.bodySmall) } }
        Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.End) { Stepper(t["duNade"]!!, "$nades", { nades = maxOf(0, nades - 1) }, { nades = minOf(20, nades + 1) }) }
        Row(Modifier.fillMaxWidth(), verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(8.dp)) { ArmPic("gl", 62, 40); Column(Modifier.weight(1f)) { Text(t["duGl"]!!, fontWeight = FontWeight.Bold); Text(t["duGlTip"]!!, style = MaterialTheme.typography.bodySmall) }; if (!c.progOwn("gl")) BuyButton(t, "gl") { gl = 5 } }
        if (c.progOwn("gl")) Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.End) { Stepper(t["duGl"]!!, "$gl", { gl = maxOf(0, gl - 1) }, { gl = minOf(30, gl + 1) }) }
        Row(Modifier.fillMaxWidth(), verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(8.dp)) { ArmPic("shield", 46, 46); Column(Modifier.weight(1f)) { Text(t["duSh"]!!, fontWeight = FontWeight.Bold); Text(t["duShTip"]!!, style = MaterialTheme.typography.bodySmall) }; if (!c.progOwn("shield")) BuyButton(t, "shield") { sh = true } else Switch(sh, { sh = it }, Modifier.semantics { contentDescription = t["duSh"]!! }) }
        Text(t["duSight"]!!, fontWeight = FontWeight.Bold)
        Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(6.dp)) { Duel.SIGHTS.forEach { s -> Box(Modifier.weight(1f).aspectRatio(1f).clip(RoundedCornerShape(10.dp)).background(Color(0xFF39424B)).border(if (s == sight) 3.dp else 0.dp, if (s == sight) MaterialTheme.colorScheme.primary else Color.Transparent, RoundedCornerShape(10.dp)).clickable { sight = s }.semantics { contentDescription = "sight $s" }) { Canvas(Modifier.fillMaxSize().padding(7.dp)) { reticle(s) } } } }
        Text(t["duRoom"]!!, fontWeight = FontWeight.Bold)
        Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(6.dp)) { Duel.ROOMS.forEach { r -> GButton({ room = r }, Modifier.weight(if (r == 0) 1.5f else 1f), kind = if (r == room) GKind.Green else GKind.Light, contentPadding = PaddingValues(2.dp, 8.dp)) { Text(if (r == 0) t["duNoWall"]!! else "$r м".let { if (c.lang == "ru") it else "$r m" }, fontSize = 13.sp, maxLines = 1, softWrap = false) } } }
        Text(t["duTip"]!!, style = MaterialTheme.typography.bodySmall)
    } }, confirmButton = { GButton({ val w = org.json.JSONObject(); (Duel.ARMS.keys + Duel.PAID.keys).forEach { if (on[it] == true) w.put(it, ammo[it]) }; c.duelKit(org.json.JSONObject().put("w", w).put("n", nades).put("s", sight).put("r", room).put("h", hp.toIntOrNull() ?: 100).put("g", if (on["rifle"] == true || on["ak"] == true) gl else 0).put("sh", if (sh) 1 else 0)); d.invite(if (team) near.filter { who[it] ?: (near.indexOf(it) < 3) } else null) }) { Text(t["duInv"]!!) } }, dismissButton = { GButton({ d.setup = false }, kind = GKind.Light) { Text(t["cancel"]!!) } })
}
private fun androidx.compose.ui.graphics.drawscope.DrawScope.reticle(s: String) {
    val m = center; val r = size.minDimension / 2; val k = r * 0.09f; val w = Color.White; val red = Color(0xFFFF3B30); fun ln(a: Float, b: Float, x: Float, y: Float) = drawLine(w, m + Offset(a * r, b * r), m + Offset(x * r, y * r), k)
    when (s) {
        "ring" -> { drawCircle(w, r * 0.68f, m, style = androidx.compose.ui.graphics.drawscope.Stroke(k)); ln(0.45f, 0f, 0.95f, 0f); ln(-0.45f, 0f, -0.95f, 0f); ln(0f, 0.45f, 0f, 0.95f); ln(0f, -0.45f, 0f, -0.95f); drawCircle(red, k, m) }
        "cross" -> { ln(0.25f, 0f, 0.95f, 0f); ln(-0.25f, 0f, -0.95f, 0f); ln(0f, 0.25f, 0f, 0.95f); ln(0f, -0.25f, 0f, -0.95f); drawCircle(red, k, m) }
        "dot" -> { drawCircle(red.copy(alpha = 0.35f), r * 0.34f, m); drawCircle(red, r * 0.16f, m) }
        "mil" -> { ln(-0.95f, 0f, 0.95f, 0f); ln(0f, -0.95f, 0f, 0.95f); for (i in listOf(-0.7f, -0.35f, 0.35f, 0.7f)) { ln(i, -0.13f, i, 0.13f); ln(-0.13f, i, 0.13f, i) } }
        else -> { ln(-0.35f, 0.35f, 0f, 0f); ln(0f, 0f, 0.35f, 0.35f); ln(-0.25f, 0.6f, 0.25f, 0.6f); ln(-0.15f, 0.85f, 0.15f, 0.85f) }
    }
}
