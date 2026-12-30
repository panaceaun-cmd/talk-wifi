package com.talkwifi

import android.os.Build
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp

private val T = mapOf(
    "ru" to mapOf("go" to "● Записать игру", "now" to "■ Стоп и сохранить", "t" to "● Запись видео", "start" to "● Включить", "stop" to "■ Выключить и сохранить", "size" to "Разрешение видео", "scr" to "Как экран", "pos" to "Положение видео", "auto" to "Как сейчас", "land" to "Горизонтально", "port" to "Вертикально", "me" to "Мой голос", "talk" to "В рации и звонках", "all" to "Всегда", "off" to "Не писать", "dir" to "Папка для видео", "pick" to "Выбрать папку", "ask" to "Каждый раз спрашивать папку", "open" to "📂 Показать видео", "ok" to "Готово", "saved" to "Видео сохранено", "share" to "Сначала остановите показ экрана собеседнику.", "no" to "Android не разрешил запись экрана.", "space" to "Мало свободного места для видео.", "full" to "Кончилось место: запись остановлена, записанное сохранено.", "write" to "Не получилось записать файл: выберите другую папку.", "screen" to "Не получилось записать экран.",
        "info" to "Записывается весь экран со звуком: игры, видео, рация команды, разговоры в Talk Wi‑Fi. Программы, которые запрещают запись (платное видео, банки, звонки других мессенджеров), Android не отдаёт. Согласие на запись Android спрашивает каждый раз. Выключить можно и из шторки. Предупредите собеседников, что идёт запись: во многих странах это требование закона.", "old" to "На этом телефоне Android старше 10: звук игр и программ пишется через микрофон."),
    "en" to mapOf("go" to "● Record the screen", "now" to "■ Recording — stop and save", "t" to "● Video recording", "start" to "● Start", "stop" to "■ Stop and save", "size" to "Video resolution", "scr" to "As the screen", "pos" to "Video orientation", "auto" to "As now", "land" to "Landscape", "port" to "Portrait", "me" to "My voice", "talk" to "In radio and calls", "all" to "Always", "off" to "Do not record", "dir" to "Video folder", "pick" to "Choose folder", "ask" to "Ask for the folder every time", "open" to "📂 Show the video", "ok" to "Done", "saved" to "Video saved", "share" to "Stop sharing your screen first.", "no" to "Android did not allow screen recording.", "space" to "Not enough free space for video.", "full" to "No space left: recording stopped, the recorded part is saved.", "write" to "Could not write the file: choose another folder.", "screen" to "Could not record the screen.",
        "info" to "Records the whole screen with sound: games, video, team radio, Talk Wi‑Fi calls. Apps that forbid recording (paid video, banks, calls of other messengers) are not given by Android. Android asks for consent every time. You can also stop from the notification shade. Tell the people you talk to that you are recording: many countries require it by law.", "old" to "This phone runs Android older than 10: game and app sound is recorded through the microphone."))
private fun clock(ms: Long): String { val s = ms / 1000; return (if (s >= 3600) "${s / 3600}:" else "") + "%02d:%02d".format(s / 60 % 60, s % 60) }
@Composable
private fun recClock(): String { var x by remember { mutableStateOf("") }; LaunchedEffect(ScreenRec.on) { while (ScreenRec.on) { x = " · " + clock(ScreenRec.ms()); kotlinx.coroutines.delay(500) }; x = "" }; return x }
private var shown by mutableStateOf(false)

/** Красная кнопка главного меню. */
@Composable
fun RecButton(m: Modifier = Modifier) { val s = T[Core.lang]!!; val c = recClock(); GButton({ shown = true }, m, kind = GKind.Red, contentPadding = androidx.compose.foundation.layout.PaddingValues(6.dp, 2.dp)) { Text(if (ScreenRec.on) s["now"] + c else s["go"]!!, fontWeight = FontWeight.Bold, fontSize = 13.sp, maxLines = 1, softWrap = false) } }

@OptIn(ExperimentalLayoutApi::class)
@Composable
fun RecDialog() {
    if (!shown) return; val s = T[Core.lang]!!; val ctx = LocalContext.current; ScreenRec.tick; val on = ScreenRec.on; val busy = ScreenRec.busy
    @Composable fun pick(k: String, title: String, l: List<Pair<Any, String>>, cur: Any, lock: Boolean = false) { Text(title, Modifier.padding(top = 8.dp), fontWeight = FontWeight.Bold)
        FlowRow(horizontalArrangement = Arrangement.spacedBy(6.dp), verticalArrangement = Arrangement.spacedBy(6.dp)) { l.forEach { (v, n) -> GButton({ ScreenRec.set(ctx, k, v) }, enabled = !lock, kind = if (v == cur) GKind.Green else GKind.Light, contentPadding = PaddingValues(10.dp, 7.dp)) { Text(n, fontSize = 13.sp) } } } }
    AlertDialog(onDismissRequest = { shown = false }, title = { Text(s["t"]!!) }, text = { Column(Modifier.verticalScroll(rememberScrollState())) {
        GButton({ ScreenRec.start(ctx, true) }, Modifier.fillMaxWidth(), enabled = !on && !busy, kind = GKind.Red) { Text(s["start"]!!, fontWeight = FontWeight.Bold) }
        GButton({ ScreenRec.stop() }, Modifier.fillMaxWidth().padding(top = 6.dp), enabled = on) { Text(s["stop"] + recClock(), fontWeight = FontWeight.Bold) }
        if (ScreenRec.err.isNotEmpty()) Text("⚠ " + (s[ScreenRec.err] ?: s["screen"]), Modifier.padding(top = 6.dp), color = MaterialTheme.colorScheme.error)
        if (ScreenRec.last.isNotEmpty()) Text("✅ " + s["saved"] + ": " + ScreenRec.last, Modifier.padding(top = 6.dp), fontWeight = FontWeight.Bold)
        pick("size", s["size"]!!, listOf(480 to "480p", 720 to "720p", 1080 to "1080p", 0 to s["scr"]!!), ScreenRec.size(ctx), on); pick("pos", s["pos"]!!, listOf("auto" to s["auto"]!!, "land" to s["land"]!!, "port" to s["port"]!!), ScreenRec.pos(ctx), on); pick("mic", s["me"]!!, listOf("talk" to s["talk"]!!, "all" to s["all"]!!, "off" to s["off"]!!), ScreenRec.mic(ctx))
        Text(s["dir"]!!, Modifier.padding(top = 8.dp), fontWeight = FontWeight.Bold); Text(ScreenRec.folder(ctx), style = MaterialTheme.typography.bodySmall)
        FlowRow(horizontalArrangement = Arrangement.spacedBy(6.dp)) { GButton({ ScreenRec.pick(ctx) }, enabled = !on && !busy, kind = GKind.Light, contentPadding = PaddingValues(10.dp, 7.dp)) { Text(s["pick"]!!, fontSize = 13.sp) }; GButton({ ScreenRec.open(ctx) }, kind = GKind.Light, contentPadding = PaddingValues(10.dp, 7.dp)) { Text(s["open"]!!, fontSize = 13.sp) } }
        Row(verticalAlignment = Alignment.CenterVertically) { Checkbox(ScreenRec.ask(ctx), { ScreenRec.set(ctx, "ask", it) }); Text(s["ask"]!!) }
        Text(s["info"]!! + if (Build.VERSION.SDK_INT < 29) " " + s["old"] else "", style = MaterialTheme.typography.bodySmall)
    } }, confirmButton = { GButton({ shown = false }, kind = GKind.Light) { Text(s["ok"]!!) } })
}
