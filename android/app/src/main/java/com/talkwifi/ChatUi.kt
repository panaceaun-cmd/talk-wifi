package com.talkwifi

import android.os.Build
import androidx.compose.foundation.ExperimentalFoundationApi
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.combinedClickable
import androidx.compose.foundation.gestures.*
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.KeyboardActions
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.alpha
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.platform.LocalClipboardManager
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.AnnotatedString
import androidx.compose.ui.text.font.FontStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.text.input.PasswordVisualTransformation
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import kotlinx.coroutines.delay

internal val S2 = mapOf(
    "ru" to mapOf("reply" to "Ответить", "fwd" to "Переслать", "fwdd" to "Переслано", "trn" to "Перевести", "cpy" to "Копировать", "fwdTo" to "Кому переслать", "fwdNo" to "Некому: сначала добавьте контакт.",
        "findH" to "Номер, имя, сообщение", "findIn" to "Искать в переписке", "fNone" to "Ничего не найдено", "fHits" to "Сообщения",
        "recTip" to "Нажмите и держите, пока говорите", "recNow" to "Говорите… отпустите — уйдёт", "recNo" to "← увести влево — отмена", "recOff" to "Отпустите, чтобы отменить", "recMic" to "Нет доступа к микрофону. Разрешите его в настройках телефона.", "recCall" to "Во время разговора голосовое не записать.", "vlost" to "Записи больше нет на этом телефоне.",
        "ty" to "печатает…", "tyv" to "записывает голосовое…", "tyn" to "печатают…",
        "trT" to "Перевод", "trTo" to "Перевести на", "trFrom" to "Говорят на", "trGo" to "Перевести", "trWait" to "Google распознаёт и переводит…", "trInfo" to "Нужен интернет. Первый раз для каждого языка скачивается словарь Google (около 30 МБ).", "trSend" to "Отправить перевод", "trVoice" to "Озвучить", "trBy" to "Перевод Google",
        "e_old" to "Распознать запись этот телефон не может: нужен Android 13 или новее. Телефон собеседника тоже не помог.", "e_net" to "Нет интернета или Google не ответил. Попробуйте позже.", "e_hear" to "Google не разобрал речь. Проверьте, что язык записи выбран верно и что на телефоне есть программа Google.", "e_busy" to "Перевод уже идёт. Подождите немного.", "e_no" to "Перевести не получилось. Попробуйте ещё раз.", "e_lang" to "Этот язык Google не поддерживает.", "e_ask" to "Этот телефон распознать запись не может. На телефоне собеседника появился вопрос: когда он разрешит, повторите.",
        "gT" to "Перевод через Google", "gQ" to "Чтобы распознать и перевести голосовое, запись отправляется в Google. Текст переводится прямо на телефоне. Разрешить?", "gWho" to "просит перевести сообщение из вашей переписки.", "gYes" to "Разрешить", "gSet" to "Перевод через Google разрешён", "gInfo" to "Голосовые для перевода отправляются в Google. Собеседник с компьютером может попросить этот телефон перевести вашу с ним переписку.", "noVoice" to "На телефоне нет голоса Google для этого языка. Установите или обновите «Синтезатор речи Google».", "mylang" to "В голосовых я говорю на",
        "look" to "Оформление", "th_sky" to "Небо", "th_dark" to "Тёмная", "th_night" to "Ночь", "th_warm" to "Закат", "th_green" to "Лес", "th_pink" to "Роза", "th_auto" to "Вечером тёмная", "thInfo" to "«Вечером тёмная»: с 20:00 до 7:00 тёмная, днём «Небо».",
        "rcp" to "Показывать «прочитано» и «печатает…»", "rcpInfo" to "Если выключить, собеседники не узнают, что вы прочитали сообщение или печатаете.",
        "pinT" to "Блокировка программы", "pinSet" to "Включить PIN-код", "pinCh" to "Сменить PIN", "pinRm" to "Выключить", "pinNew" to "Новый PIN: 4–8 цифр", "pinRep" to "Повторите PIN", "pinOld" to "Нынешний PIN", "pinBad" to "Неверный PIN", "pinDiff" to "PIN-коды не совпадают", "pinFmt" to "Нужно от 4 до 8 цифр", "pinWait" to "Слишком много попыток. Подождите, секунд:", "pinIn" to "Введите PIN-код", "pinGo" to "Открыть",
        "bio" to "Открывать отпечатком пальца", "bioT" to "Вход в Talk Wi-Fi", "bioGo" to "👆 Отпечаток", "bioTip" to "Приложите палец к датчику", "bioNo" to "На телефоне не настроен отпечаток пальца: добавьте его в настройках телефона.",
        "lockAfter" to "Блокировать, когда программа свёрнута:", "lm0" to "сразу", "lm1" to "1 мин", "lm5" to "5 мин", "lm15" to "15 мин", "lm60" to "час", "pinInfo" to "Закрывает переписку, контакты и настройки. На звонки можно отвечать без PIN. Текст сообщений в уведомлениях скрывается.",
        "forgot" to "Забыли PIN?", "forgotQ" to "Восстановить PIN нельзя. Можно только стереть с этого телефона переписку, контакты и группы и начать заново. Стереть?", "forgotY" to "Стереть всё",
        "pip" to "Окошко", "scrSnd" to "Звук экрана", "scrSndNo" to "Звук экрана не передаётся: для этого нужен Android 10 или новее.", "scrSndTip" to "🎧 Лучше в наушниках. Платное видео и некоторые программы свой звук передавать не дают."),
    "en" to mapOf("reply" to "Reply", "fwd" to "Forward", "fwdd" to "Forwarded", "trn" to "Translate", "cpy" to "Copy", "fwdTo" to "Forward to", "fwdNo" to "Nobody yet: add a contact first.",
        "findH" to "Number, name, message", "findIn" to "Search this chat", "fNone" to "Nothing found", "fHits" to "Messages",
        "recTip" to "Press and hold while you talk", "recNow" to "Talk… release to send", "recNo" to "← slide left to cancel", "recOff" to "Release to cancel", "recMic" to "No access to the microphone. Allow it in phone settings.", "recCall" to "You cannot record a voice message during a call.", "vlost" to "The recording is no longer on this phone.",
        "ty" to "typing…", "tyv" to "recording a voice message…", "tyn" to "are typing…",
        "trT" to "Translation", "trTo" to "Translate to", "trFrom" to "Spoken language", "trGo" to "Translate", "trWait" to "Google is recognizing and translating…", "trInfo" to "Needs the internet. The first time, a Google dictionary (about 30 MB) is downloaded for each language.", "trSend" to "Send translation", "trVoice" to "Read aloud", "trBy" to "Translated by Google",
        "e_old" to "This phone cannot recognize recordings: Android 13 or newer is needed. The other person's phone could not help either.", "e_net" to "No internet, or Google did not answer. Try later.", "e_hear" to "Google could not make out the speech. Check the spoken language and that the Google app is installed.", "e_busy" to "A translation is already running. Wait a moment.", "e_no" to "Could not translate. Please try again.", "e_lang" to "Google does not support this language.", "e_ask" to "This phone cannot recognize recordings. The other person's phone is asking for permission: try again after they allow it.",
        "gT" to "Translation with Google", "gQ" to "To recognize and translate a voice message, the recording is sent to Google. Text is translated on the phone. Allow?", "gWho" to "asks to translate a message from your chat.", "gYes" to "Allow", "gSet" to "Translation with Google allowed", "gInfo" to "Voice messages are sent to Google for translation. A person on a computer can ask this phone to translate your chat with them.", "noVoice" to "There is no Google voice for this language. Install or update Speech Services by Google.", "mylang" to "In voice messages I speak",
        "look" to "Appearance", "th_sky" to "Sky", "th_dark" to "Dark", "th_night" to "Night", "th_warm" to "Sunset", "th_green" to "Forest", "th_pink" to "Rose", "th_auto" to "Dark in the evening", "thInfo" to "\"Dark in the evening\": dark from 20:00 to 7:00, Sky by day.",
        "rcp" to "Show \"read\" and \"typing…\"", "rcpInfo" to "If off, others will not know that you read a message or are typing.",
        "pinT" to "App lock", "pinSet" to "Turn on PIN", "pinCh" to "Change PIN", "pinRm" to "Turn off", "pinNew" to "New PIN: 4–8 digits", "pinRep" to "Repeat the PIN", "pinOld" to "Current PIN", "pinBad" to "Wrong PIN", "pinDiff" to "The PINs do not match", "pinFmt" to "4 to 8 digits needed", "pinWait" to "Too many attempts. Wait, seconds:", "pinIn" to "Enter PIN", "pinGo" to "Open",
        "bio" to "Unlock with fingerprint", "bioT" to "Open Talk Wi-Fi", "bioGo" to "👆 Fingerprint", "bioTip" to "Touch the sensor", "bioNo" to "No fingerprint is set up on this phone: add one in phone settings.",
        "lockAfter" to "Lock when the app is in the background:", "lm0" to "at once", "lm1" to "1 min", "lm5" to "5 min", "lm15" to "15 min", "lm60" to "1 h", "pinInfo" to "Hides chats, contacts and settings. Calls can be answered without the PIN. Message text is hidden in notifications.",
        "forgot" to "Forgot PIN?", "forgotQ" to "The PIN cannot be recovered. You can only erase chats, contacts and groups from this phone and start over. Erase?", "forgotY" to "Erase all",
        "pip" to "Mini window", "scrSnd" to "Screen sound", "scrSndNo" to "Screen sound is not sent: Android 10 or newer is needed.", "scrSndTip" to "🎧 Better with headphones. Paid video and some apps do not let their sound be shared."))

fun langName(l: String): String = java.util.Locale.forLanguageTag(l).getDisplayLanguage(java.util.Locale.forLanguageTag(Core.lang)).replaceFirstChar { it.uppercase() }
/** Выбор языка: кнопка со списком. */
@Composable
fun LangPick(now: String, pick: (String) -> Unit) {
    var open by remember { mutableStateOf(false) }; val l = remember(Core.lang) { (listOf("ru", "uk", "es", "en") + GoogleTr.langs.sortedBy { langName(it) }).distinct() }
    Box { GButton({ open = true }, kind = GKind.Light, contentPadding = PaddingValues(12.dp, 7.dp)) { Text(langName(now) + " ▾") }
        DropdownMenu(open, { open = false }, Modifier.heightIn(max = 340.dp)) { l.forEach { x -> DropdownMenuItem({ Text((if (x == now) "✅ " else "") + langName(x)) }, { open = false; pick(x) }) } } }
}
fun typingText(k: String, t: Map<String, String>): String { val l = Core.typing[k]?.values ?: return ""; if (l.isEmpty()) return ""; return (if (k.startsWith("g:")) l.joinToString(", ") { it.name } + " " else "") + (if (l.first().voice) t["tyv"] else if (l.size > 1) t["tyn"] else t["ty"]) }
fun toast(ctx: android.content.Context, x: String) = android.widget.Toast.makeText(ctx, x, android.widget.Toast.LENGTH_LONG).show()

@Composable
fun QuoteBox(q: Quote, m: Modifier = Modifier) = Row(m.height(IntrinsicSize.Min).clip(RoundedCornerShape(6.dp)).background(Color(0x307F96AA))) {
    Box(Modifier.width(4.dp).fillMaxHeight().background(pal.link)); Column(Modifier.padding(horizontal = 8.dp, vertical = 3.dp)) { Text(q.n, color = pal.link, fontSize = 12.sp, fontWeight = FontWeight.Bold, maxLines = 1); Text(q.x, fontSize = 13.sp, maxLines = 2, overflow = TextOverflow.Ellipsis) }
}
@Composable
fun VoiceBox(k: String, m: Msg, t: Map<String, String>) {
    val ctx = LocalContext.current; val key = k + m.t; val on = Player.id == key; LaunchedEffect(on, Player.playing) { while (on && Player.playing) { Player.look(); delay(150) } }
    val sec = if (on) Player.pos / 1000 else 0; fun f(x: Int) = "%d:%02d".format(x / 60, x % 60)
    Row(Modifier.width(250.dp).padding(start = 8.dp, end = 10.dp, top = 6.dp), verticalAlignment = Alignment.CenterVertically) {
        Box(Modifier.size(42.dp).clip(CircleShape).background(Color(0xFF0B8A1B)).clickable { if (!Player.toggle(ctx, key, m.uri)) toast(ctx, t["vlost"]!!) }.semantics { contentDescription = "play" }, contentAlignment = Alignment.Center) { Text(if (on && Player.playing) "⏸" else "▶", color = Color.White, fontSize = 16.sp) }
        Slider(if (on) (Player.pos / 1000f / m.vd).coerceIn(0f, 1f) else 0f, { if (on) Player.seek(it) }, Modifier.weight(1f).height(32.dp).padding(horizontal = 4.dp), enabled = on)
        Column(horizontalAlignment = Alignment.CenterHorizontally) { Text(if (on) f(sec) else f(m.vd), fontSize = 12.sp); if (on) Text("×" + (if (Player.rate == 1.5f) "1.5" else Player.rate.toInt().toString()), Modifier.clip(CircleShape).border(1.dp, pal.line, CircleShape).clickable { Player.faster() }.padding(horizontal = 8.dp, vertical = 2.dp), fontSize = 12.sp) }
    }
}
class MsgActs(val file: (String) -> Unit, val reply: (Msg) -> Unit, val fwd: (Msg) -> Unit, val tr: (Msg) -> Unit, val goto: (String) -> Unit, val send: (String, Msg) -> Unit)
/** Одно сообщение. Действия — долгим касанием или кнопкой «⋯». */
@OptIn(ExperimentalFoundationApi::class)
@Composable
fun MsgView(k: String, msg: Msg, t: Map<String, String>, hit: Boolean, a: MsgActs) {
    val c = Core; val mine = msg.mine; val ctx = LocalContext.current; val clip = LocalClipboardManager.current; var menu by remember { mutableStateOf(false) }; val voice = msg.vd > 0
    Row(Modifier.fillMaxWidth().padding(vertical = 2.dp), horizontalArrangement = if (mine) Arrangement.End else Arrangement.Start) {
        Surface(Modifier.widthIn(max = 300.dp).then(if (hit) Modifier.border(3.dp, Color(0xFFF2B705), MaterialTheme.shapes.medium) else Modifier), shape = MaterialTheme.shapes.medium, color = if (mine) pal.mine else pal.inn, contentColor = pal.text) {
            Column(Modifier.combinedClickable(onLongClick = { menu = true }, onClick = { if (msg.uri.isNotEmpty() && !voice) a.file(msg.uri) }), horizontalAlignment = Alignment.End) {
                if (msg.fw) Text("↪ " + t["fwdd"], Modifier.align(Alignment.Start).padding(start = 12.dp, top = 4.dp), fontSize = 11.sp, fontStyle = FontStyle.Italic, color = pal.sub)
                msg.re?.let { q -> QuoteBox(q, Modifier.align(Alignment.Start).padding(start = 8.dp, end = 8.dp, top = 6.dp).clickable { if (q.i.isNotEmpty()) a.goto(q.i) }) }
                if (voice) { if (k.startsWith("g:") && !mine) Text(c.author(k, msg), Modifier.align(Alignment.Start).padding(start = 12.dp, top = 4.dp), fontSize = 12.sp, fontWeight = FontWeight.Bold, color = pal.link); VoiceBox(k, msg, t) }
                else {
                    if (msg.uri.isNotEmpty() && PIC.containsMatchIn(msg.text)) Pic(msg.uri)
                    val pl = remember(msg.text) { Place.parse(msg.text) }
                    val st = remember(msg.text) { StormLink.parse(msg.text) }
                    Text(if (pl != null) Place.short(msg.text) else if (st != null) StormLink.short(msg.text) else msg.text, Modifier.align(Alignment.Start).padding(start = 12.dp, end = 12.dp, top = 6.dp))
                    if (pl != null) PlaceCard(pl.lat, pl.lon, pl.acc, t)
                    if (st != null) GButton({ if (c.state == "ringing") toast(ctx, t["duIdle"]!!) else if (!c.storm.start(ctx, if (mine || !k.startsWith("c:")) st.h else k.removePrefix("c:"), st)) toast(ctx, t["duWeb"]!!) }, Modifier.align(Alignment.Start).padding(horizontal = 12.dp, vertical = 6.dp)) { Text("⚔ " + (if (c.lang == "ru") "Войти на сервер" else "Join the server"), fontWeight = FontWeight.Bold) }
                }
                if (msg.tx.isNotEmpty()) Text("📝 " + msg.tx, Modifier.align(Alignment.Start).padding(horizontal = 12.dp, vertical = 3.dp), fontSize = 13.sp, color = pal.sub)
                if (msg.tr.isNotEmpty()) Column(Modifier.fillMaxWidth().padding(horizontal = 12.dp, vertical = 4.dp)) {
                    HorizontalDivider(Modifier.padding(vertical = 4.dp), color = pal.line); Text("🌐 " + msg.tr); Text(t["trBy"] + " · " + langName(msg.trl), fontSize = 11.sp, color = pal.sub)
                    Row(Modifier.padding(top = 4.dp), horizontalArrangement = Arrangement.spacedBy(6.dp)) { GButton({ Speaker.say(ctx, msg.tr, msg.trl) { toast(ctx, t["noVoice"]!!) } }, Modifier.semantics { contentDescription = t["trVoice"]!! }, kind = GKind.Light, contentPadding = PaddingValues(10.dp, 6.dp)) { Text("🔊") }; GButton({ a.send(msg.tr, msg) }, kind = GKind.Light, contentPadding = PaddingValues(10.dp, 6.dp)) { Text("➤ " + t["trSend"], fontSize = 13.sp, maxLines = 1) } }
                }
                val mk = c.mark(k, msg)
                Row(Modifier.padding(start = 6.dp, end = 10.dp, bottom = 3.dp), verticalAlignment = Alignment.CenterVertically) {
                    Box { Text("⋯", Modifier.clip(CircleShape).clickable { menu = true }.padding(horizontal = 8.dp).semantics { contentDescription = "menu" }, fontSize = 16.sp, color = pal.sub)
                        DropdownMenu(menu, { menu = false }) {
                            DropdownMenuItem({ Text("↩ " + t["reply"]) }, { menu = false; a.reply(msg) }); DropdownMenuItem({ Text("↪ " + t["fwd"]) }, { menu = false; a.fwd(msg) })
                            if (voice || msg.uri.isEmpty()) DropdownMenuItem({ Text("🌐 " + t["trn"]) }, { menu = false; a.tr(msg) })
                            if (!voice) DropdownMenuItem({ Text("📋 " + t["cpy"]) }, { menu = false; clip.setText(AnnotatedString(c.bare(k, msg))) })
                        } }
                    Text(if (msg.t > 0) hhmm(msg.t) else "", fontSize = 10.sp, color = pal.sub); if (mk.isNotEmpty()) Text(" $mk", fontSize = 11.sp, color = if (mk == "✓✓") Color(0xFF1DA1F2) else pal.sub, fontWeight = FontWeight.Bold)
                }
            }
        }
    }
}
/** Кнопка микрофона: держите — говорите, отпустите — отправится, уведите влево — отмена. */
@Composable
fun MicButton(t: Map<String, String>, ok: Boolean, tick: () -> Unit, done: (java.io.File, Int) -> Unit) {
    val ctx = LocalContext.current; val c = Core; val end by rememberUpdatedState(done); val ty by rememberUpdatedState(tick)
    val ask = androidx.activity.compose.rememberLauncherForActivityResult(androidx.activity.result.contract.ActivityResultContracts.RequestPermission()) { toast(ctx, t[if (it) "recTip" else "recMic"]!!) }
    LaunchedEffect(Rec.on) { while (Rec.on) { delay(1000); if (Rec.on) ty() } }
    DisposableEffect(Unit) { onDispose { Rec.stop(false) } }
    Box(Modifier.size(54.dp, 46.dp).alpha(if (ok) 1f else 0.45f).clip(RoundedCornerShape(14.dp)).background(if (Rec.on) Color(0xFFD0021B) else Color(0xFF16A34A)).border(2.dp, Color(0xFFF2B705), RoundedCornerShape(14.dp)).semantics { contentDescription = t["recTip"]!! }.pointerInput(ok) {
        if (!ok) return@pointerInput
        awaitEachGesture {
            val d = awaitFirstDown(); d.consume()
            if (c.state != "idle") { toast(ctx, t["recCall"]!!); return@awaitEachGesture }
            if (androidx.core.content.ContextCompat.checkSelfPermission(ctx, android.Manifest.permission.RECORD_AUDIO) != android.content.pm.PackageManager.PERMISSION_GRANTED) { ask.launch(android.Manifest.permission.RECORD_AUDIO); return@awaitEachGesture }
            if (!Rec.start(ctx)) { toast(ctx, t["recMic"]!!); return@awaitEachGesture }
            var up = false
            try { while (true) { val e = awaitPointerEvent(); val p = e.changes.firstOrNull { it.id == d.id } ?: break; Rec.off = d.position.x - p.position.x > 90 * density; p.consume(); if (!p.pressed) { up = true; break } } }
            finally { val drop = Rec.off || !up; val r = Rec.stop(!drop); if (r != null) end(r.first, r.second) else if (!drop) toast(ctx, t["recTip"]!!) }
        }
    }, contentAlignment = Alignment.Center) { Text("🎤", fontSize = 20.sp) }
}
@Composable
fun RecBar(t: Map<String, String>, m: Modifier) {
    var now by remember { mutableLongStateOf(System.currentTimeMillis()) }; LaunchedEffect(Unit) { while (true) { now = System.currentTimeMillis(); delay(200) } }; val s = ((now - Rec.at) / 1000).toInt().coerceAtLeast(0)
    Row(m.padding(end = 6.dp).heightIn(min = 46.dp).clip(RoundedCornerShape(12.dp)).background(pal.inn).border(2.dp, Color(0xFFD0021B), RoundedCornerShape(12.dp)).padding(horizontal = 10.dp, vertical = 4.dp), verticalAlignment = Alignment.CenterVertically) {
        Text("🔴 %d:%02d".format(s / 60, s % 60), fontWeight = FontWeight.Bold); Column(Modifier.padding(start = 10.dp)) { Text(t[if (Rec.off) "recOff" else "recNow"]!!, fontSize = 13.sp); if (!Rec.off) Text(t["recNo"]!!, fontSize = 11.sp, color = pal.sub) }
    }
}
@Composable
fun ForwardDialog(k: String, m: Msg, t: Map<String, String>, close: () -> Unit, done: (List<String>) -> Unit) {
    val c = Core; val sel = remember { mutableStateListOf<String>() }; val l = c.contacts.values.filter { !it.implicit }.sortedBy { it.name.lowercase() }.map { "c:" + it.addr to it.name } + c.groups.values.filter { !it.tmp }.map { "g:" + it.id to "👥 " + it.name }
    AlertDialog(onDismissRequest = close, title = { Text("↪ " + t["fwdTo"]) }, text = { Column(Modifier.verticalScroll(rememberScrollState())) { Text(c.bare(k, m).take(120), fontSize = 12.sp, color = pal.sub, maxLines = 2)
        if (l.isEmpty()) Text(t["fwdNo"]!!); l.forEach { (id, n) -> Row(Modifier.fillMaxWidth().clickable { if (id in sel) sel.remove(id) else sel.add(id) }, verticalAlignment = Alignment.CenterVertically) { Checkbox(id in sel, null, Modifier.padding(8.dp)); Text(n) } } } },
        confirmButton = { GButton({ c.forward(k, m, sel.toList()); done(sel.toList()) }, enabled = sel.isNotEmpty()) { Text(t["send"]!!) } }, dismissButton = { GButton(close, kind = GKind.Light) { Text(t["cancel"]!!) } })
}
@Composable
fun TranslateDialog(k: String, m: Msg, t: Map<String, String>, close: () -> Unit) {
    val c = Core; var to by remember { mutableStateOf(c.trTo.ifEmpty { c.lang }) }; var from by remember { mutableStateOf(m.vl.substringBefore('-').ifEmpty { c.speech() }) }; var st by remember { mutableStateOf("") }
    fun go() { st = "wait"; c.translate(k, m, to, if (m.vd > 0 && from != m.vl.substringBefore('-')) from else "") { e -> if (e.isEmpty()) close() else st = e } }
    AlertDialog(onDismissRequest = close, title = { Text("🌐 " + t["trT"]) }, text = { Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
        if (m.vd > 0) Row(verticalAlignment = Alignment.CenterVertically) { Text(t["trFrom"]!!, Modifier.weight(1f)); LangPick(from) { from = it } }
        Row(verticalAlignment = Alignment.CenterVertically) { Text(t["trTo"]!!, Modifier.weight(1f)); LangPick(to) { to = it } }
        Text(t["trInfo"]!!, fontSize = 12.sp, color = pal.sub)
        if (st == "wait") { LinearProgressIndicator(Modifier.fillMaxWidth()); Text(t["trWait"]!!) } else if (st.isNotEmpty()) Text(t["e_$st"] ?: t["e_no"]!!, color = MaterialTheme.colorScheme.error)
    } }, confirmButton = { GButton({ if (m.vd > 0 && !c.gOk) c.gAsk = "" else go() }, enabled = st != "wait") { Text(t["trGo"]!!) } }, dismissButton = { GButton(close, kind = GKind.Light) { Text(t["cancel"]!!) } })
    var had by remember { mutableStateOf(c.gOk) }; LaunchedEffect(c.gOk) { if (c.gOk && !had) { had = true; go() } }                      // разрешили — сразу продолжаем
}
@Composable
fun GoogleDialog(t: Map<String, String>) { val w = Core.gAsk ?: return
    AlertDialog(onDismissRequest = { Core.gAsk = null }, title = { Text("🌐 " + t["gT"]) }, text = { Column { if (w.isNotEmpty()) Text("«$w» ${t["gWho"]}", Modifier.padding(bottom = 8.dp), fontWeight = FontWeight.Bold); Text(t["gQ"]!!) } },
        confirmButton = { GButton({ Core.allowGoogle(true) }) { Text(t["gYes"]!!) } }, dismissButton = { GButton({ Core.gAsk = null }, kind = GKind.Light) { Text(t["cancel"]!!) } })
}

// ---- «Ещё»: оформление, блокировка, отметки, перевод ----
@OptIn(ExperimentalLayoutApi::class)
@Composable
fun LookCard(t: Map<String, String>) { val c = Core; Column(Modifier.fillMaxWidth().panel().padding(12.dp)) {
    Text("🎨 " + t["look"], style = MaterialTheme.typography.titleSmall)
    FlowRow(Modifier.padding(vertical = 6.dp), horizontalArrangement = Arrangement.spacedBy(8.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) { (PALS.keys + "auto").forEach { x -> val p = PALS[if (x == "auto") "dark" else x]!!
        Column(Modifier.width(92.dp).clip(RoundedCornerShape(12.dp)).background(p.bg[1]).border(3.dp, if (c.theme == x) Color(0xFFF2B705) else pal.line, RoundedCornerShape(12.dp)).clickable { c.setLook(x) }.semantics { contentDescription = "theme-$x" }) {
            Row(Modifier.fillMaxWidth().height(24.dp)) { Box(Modifier.weight(1f).fillMaxHeight().background(if (x == "auto") PALS["sky"]!!.line else p.line)); Box(Modifier.weight(1f).fillMaxHeight().background(p.mine)) }
            Text(t["th_$x"]!!, Modifier.fillMaxWidth().padding(4.dp), color = p.text, fontSize = 12.sp, lineHeight = 14.sp, minLines = 2, fontWeight = FontWeight.Bold, textAlign = androidx.compose.ui.text.style.TextAlign.Center) } } }
    Text(t["thInfo"]!!, style = MaterialTheme.typography.bodySmall)
} }
@OptIn(ExperimentalLayoutApi::class)
@Composable
fun LockCard(t: Map<String, String>) { val c = Core; val ctx = LocalContext.current; var dlg by remember { mutableStateOf("") }; Column(Modifier.fillMaxWidth().panel().padding(12.dp)) {
    Text("🔒 " + t["pinT"], style = MaterialTheme.typography.titleSmall)
    if (!c.pinOn) GButton({ dlg = "set" }, Modifier.padding(vertical = 6.dp)) { Text(t["pinSet"]!!) }
    else {
        Row(Modifier.padding(vertical = 6.dp), horizontalArrangement = Arrangement.spacedBy(8.dp)) { GButton({ dlg = "set" }, kind = GKind.Light) { Text(t["pinCh"]!!) }; GButton({ dlg = "off" }, kind = GKind.Light) { Text(t["pinRm"]!!) } }
        Row(verticalAlignment = Alignment.CenterVertically) { Text(t["bio"]!!, Modifier.weight(1f)); Switch(c.bioOn, { if (it && !Finger.can(ctx)) toast(ctx, t["bioNo"]!!) else c.setBio(it) }) }
        Text(t["lockAfter"]!!, Modifier.padding(top = 4.dp)); FlowRow(horizontalArrangement = Arrangement.spacedBy(6.dp)) { listOf(0, 1, 5, 15, 60).forEach { m -> FilterChip(c.lockMin == m, { c.setLockAfter(m) }, { Text(t["lm$m"]!!) }) } }
    }
    Text(t["pinInfo"]!!, style = MaterialTheme.typography.bodySmall)
}; if (dlg.isNotEmpty()) PinDialog(t, dlg == "off") { dlg = "" } }
@Composable
fun ChatCard(t: Map<String, String>) { val c = Core; Column(Modifier.fillMaxWidth().panel().padding(12.dp)) {
    Row(verticalAlignment = Alignment.CenterVertically) { Text(t["rcp"]!!, Modifier.weight(1f), style = MaterialTheme.typography.titleSmall); Switch(c.receipts, { c.setReceiptsOn(it) }) }; Text(t["rcpInfo"]!!, style = MaterialTheme.typography.bodySmall)
    Row(Modifier.padding(top = 8.dp), verticalAlignment = Alignment.CenterVertically) { Text(t["gSet"]!!, Modifier.weight(1f), style = MaterialTheme.typography.titleSmall); Switch(c.gOk, { c.allowGoogle(it) }) }; Text(t["gInfo"]!!, style = MaterialTheme.typography.bodySmall)
    Row(Modifier.padding(top = 8.dp), verticalAlignment = Alignment.CenterVertically) { Text(t["mylang"]!!, Modifier.weight(1f)); LangPick(c.speech()) { c.chooseLang(it) } }
} }
@Composable
private fun PinField(v: String, label: String, done: () -> Unit = {}, set: (String) -> Unit) = OutlinedTextField(v, { set(it.filter { x -> x.isDigit() }.take(8)) }, label = { Text(label) }, singleLine = true, visualTransformation = PasswordVisualTransformation(), modifier = Modifier.fillMaxWidth(),
    keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.NumberPassword, imeAction = ImeAction.Done), keyboardActions = KeyboardActions(onDone = { done() }))
@Composable
fun PinDialog(t: Map<String, String>, off: Boolean, close: () -> Unit) {
    val c = Core; var old by remember { mutableStateOf("") }; var a by remember { mutableStateOf("") }; var b by remember { mutableStateOf("") }; var err by remember { mutableStateOf("") }
    fun save() { err = if (off) "" else if (a.length !in 4..8) "pinFmt" else if (a != b) "pinDiff" else ""; if (err.isEmpty()) { if (c.setPin(old, if (off) "" else a)) close() else err = "pinBad" } }
    AlertDialog(onDismissRequest = close, modifier = Modifier.imePadding(), title = { Text("🔒 " + t["pinT"]) }, text = { Column(Modifier.verticalScroll(rememberScrollState())) {
        if (c.pinOn) PinField(old, t["pinOld"]!!, { if (off) save() }) { old = it }; if (!off) { PinField(a, t["pinNew"]!!) { a = it }; PinField(b, t["pinRep"]!!, { save() }) { b = it } }
        if (err.isNotEmpty()) Text(if (err == "pinBad" && c.pinWait() > 0) t["pinWait"] + " " + c.pinWait() else t[err]!!, color = MaterialTheme.colorScheme.error)
    } }, confirmButton = { GButton({ save() }) { Text(t["save"]!!) } }, dismissButton = { GButton(close, kind = GKind.Light) { Text(t["cancel"]!!) } })
}
/** Отпечаток пальца: проверяет сам Android, программа получает только ответ «да». */
object Finger {
    fun can(ctx: android.content.Context): Boolean = try {
        if (Build.VERSION.SDK_INT >= 30) ctx.getSystemService(android.hardware.biometrics.BiometricManager::class.java).canAuthenticate(android.hardware.biometrics.BiometricManager.Authenticators.BIOMETRIC_WEAK) == 0
        else if (Build.VERSION.SDK_INT == 29) @Suppress("DEPRECATION") (ctx.getSystemService(android.hardware.biometrics.BiometricManager::class.java).canAuthenticate() == 0)
        else @Suppress("DEPRECATION") ctx.getSystemService(android.hardware.fingerprint.FingerprintManager::class.java)?.let { it.isHardwareDetected && it.hasEnrolledFingerprints() } == true
    } catch (e: Throwable) { false }
    /** Возвращает «отменить». На Android до 9 своего окна у системы нет: подсказку показывает экран блокировки. */
    fun ask(a: android.app.Activity, title: String, cancel: String, ok: () -> Unit): () -> Unit {
        val stop = android.os.CancellationSignal(); try {
            if (Build.VERSION.SDK_INT >= 28) android.hardware.biometrics.BiometricPrompt.Builder(a).setTitle(title).setNegativeButton(cancel, a.mainExecutor) { _, _ -> }.build().authenticate(stop, a.mainExecutor, object : android.hardware.biometrics.BiometricPrompt.AuthenticationCallback() { override fun onAuthenticationSucceeded(r: android.hardware.biometrics.BiometricPrompt.AuthenticationResult?) = ok() })
            else @Suppress("DEPRECATION") a.getSystemService(android.hardware.fingerprint.FingerprintManager::class.java)?.authenticate(null, stop, 0, object : android.hardware.fingerprint.FingerprintManager.AuthenticationCallback() { override fun onAuthenticationSucceeded(r: android.hardware.fingerprint.FingerprintManager.AuthenticationResult?) = ok() }, null)
        } catch (e: Throwable) { }; return { try { stop.cancel() } catch (e: Throwable) { } }
    }
}
/** Программа закрыта: видны только замок и текущий звонок. */
@Composable
fun LockGate(act: android.app.Activity) {
    val c = Core; val t = S[c.lang]!!; var x by remember { mutableStateOf("") }; var bad by remember { mutableStateOf(false) }; var wait by remember { mutableIntStateOf(c.pinWait()) }; var forgot by remember { mutableStateOf(false) }
    LaunchedEffect(bad, wait) { if (wait > 0) { delay(1000); wait = c.pinWait() } }
    fun go() { if (c.unlock(x)) return; x = ""; bad = true; wait = c.pinWait() }
    val stop = remember { arrayOfNulls<() -> Unit>(1) }; fun finger() { stop[0]?.invoke(); stop[0] = Finger.ask(act, t["bioT"]!!, t["cancel"]!!) { c.locked = false } }
    val canBio = c.bioOn && remember { Finger.can(act) }; LaunchedEffect(c.resumeTick, c.state) { if (canBio && c.state == "idle" && c.ringFrom == null && c.shown) finger() }; DisposableEffect(Unit) { onDispose { stop[0]?.invoke() } }
    val video = c.state == "talk" && c.remoteVideos.isNotEmpty()
    Column(Modifier.fillMaxSize().safeDrawingPadding().imePadding().padding(horizontal = 16.dp), horizontalAlignment = Alignment.CenterHorizontally) {
        if (video) Box(Modifier.weight(1f).fillMaxWidth()) { VideoGrid(true, 0.dp) {} }
        Column(if (video) Modifier else Modifier.weight(1f).verticalScroll(rememberScrollState()), horizontalAlignment = Alignment.CenterHorizontally, verticalArrangement = Arrangement.spacedBy(10.dp, Alignment.CenterVertically)) {
            if (!video) Text("🔒", Modifier.padding(top = 24.dp), fontSize = 56.sp); Text(t["pinIn"]!!, style = MaterialTheme.typography.titleLarge)
            OutlinedTextField(x, { v -> x = v.filter { it.isDigit() }.take(8); bad = false }, Modifier.width(220.dp).semantics { contentDescription = "PIN" }, singleLine = true, visualTransformation = PasswordVisualTransformation(), textStyle = LocalTextStyle.current.copy(fontSize = 24.sp, textAlign = androidx.compose.ui.text.style.TextAlign.Center),
                keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.NumberPassword, imeAction = ImeAction.Done), keyboardActions = KeyboardActions(onDone = { go() }))
            if (wait > 0) Text(t["pinWait"] + " " + wait, color = MaterialTheme.colorScheme.error) else if (bad) Text(t["pinBad"]!!, color = MaterialTheme.colorScheme.error)
            Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) { GButton({ go() }, enabled = wait == 0 && x.length >= 4) { Text(t["pinGo"]!!) }; if (canBio) GButton({ finger() }, kind = GKind.Light) { Text(t["bioGo"]!!) } }
            if (canBio && Build.VERSION.SDK_INT < 28) Text(t["bioTip"]!!); if (!video) Text(t["forgot"]!!, Modifier.clickable { forgot = true }.padding(12.dp), color = pal.link)
        }
        if (c.state != "idle") CallPanel(t, false, false, null) {}
    }
    c.ringFrom?.let { id -> val g = c.ringGid; AlertDialog(onDismissRequest = {}, title = { Text(if (g != null) "👥 ${c.groups[g]?.let { c.gtitle(it) } ?: ""}" else "${when (c.ringMode) { "w" -> t["inw"]; "v" -> t["inv"]; else -> t["in"] }} ${c.titleFor(id)}") }, confirmButton = { GButton({ c.acceptRing() }) { Text(t["yes"]!!) } }, dismissButton = { GButton({ c.declineRing() }, kind = GKind.Red) { Text(t["no"]!!) } }) }
    if (forgot) AlertDialog(onDismissRequest = { forgot = false }, title = { Text(t["forgot"]!!) }, text = { Text(t["forgotQ"]!!) }, confirmButton = { GButton({ forgot = false; c.resetAll() }, kind = GKind.Red) { Text(t["forgotY"]!!) } }, dismissButton = { GButton({ forgot = false }, kind = GKind.Light) { Text(t["cancel"]!!) } })
}
