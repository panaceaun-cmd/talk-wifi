package com.talkwifi

import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.setValue
import org.json.JSONObject

/**
 * Игра «Штурм» (вид от первого лица, телефоны и компьютеры вместе). Вся игра — в странице assets/duel/arena.html, экран — StormActivity.
 * Здесь только передача: {t:"ar", k} — i зову, y согласен, w принят, n отказ, x выход, o/a/c — прямое соединение (WebRTC), m — игра, пока прямого канала нет.
 * Звать могут контакты и доверенные устройства рядом. Данные боя идут напрямую или по цепочке рядом; через сервер — только если игрок сам на это согласился (напрямую не вышло).
 */
class Storm(private val c: Core) {
    /** Кто зовёт: адрес и само приглашение; нажали «Принять» — оно уйдёт странице, когда та загрузится. */
    var inp by mutableStateOf<String?>(null); private set
    private var msg: JSONObject? = null; private var at = 0L; private val wait = ArrayDeque<Pair<String, JSONObject>>()
    /** Экран игры открыт; page — страница готова. */
    var open by mutableStateOf(false); private set; private var page: ((String, JSONObject) -> Unit)? = null
    /** Название и режим сервера, куда зовут. */
    val about get() = msg?.optJSONObject("s")?.optString("n").orEmpty().take(32)
    /** Сигнал приглашения: повторяется, пока не ответили; во время разговора — один раз. Свёрнутая программа: звучит уведомление. */
    private var horn: android.media.MediaPlayer? = null; private var left = 0; private var hornAt = 0L; var rang = 0; private set
    private fun ring() { if (left <= 0 || inp == null) return; left--; hornAt = now(); rang++
        try { val am = c.app.getSystemService(android.media.AudioManager::class.java)
            if (am.ringerMode != android.media.AudioManager.RINGER_MODE_SILENT) { val v = c.app.getSystemService(android.os.Vibrator::class.java); val p = longArrayOf(0, 180, 90, 180, 90, 420); if (android.os.Build.VERSION.SDK_INT >= 26) v.vibrate(android.os.VibrationEffect.createWaveform(p, -1)) else @Suppress("DEPRECATION") v.vibrate(p, -1) }
            if (am.ringerMode != android.media.AudioManager.RINGER_MODE_NORMAL) return
            val p = horn ?: android.media.MediaPlayer().also { q -> q.setAudioAttributes(android.media.AudioAttributes.Builder().setUsage(android.media.AudioAttributes.USAGE_NOTIFICATION_RINGTONE).setContentType(android.media.AudioAttributes.CONTENT_TYPE_SONIFICATION).build()); q.setDataSource(c.app, Notifs.horn(c.app)); q.prepare(); horn = q }
            if (c.state == "talk") p.setVolume(0.3f, 0.3f) else p.setVolume(1f, 1f); p.seekTo(0); p.start()
        } catch (e: Exception) { android.util.Log.w("talkwifi", "приглашение: $e") } }
    /** Окно приглашения на экране: уведомление убираем, дальше сигнал играет сама программа. */
    fun seen() { Notifs.cancel(c.app, 13); if (rang == 0 || left == 0 && c.state != "talk") { left = if (c.state == "talk") 1 else 10; ring() } }
    private fun hush() { left = 0; rang = 0; try { horn?.release() } catch (e: Exception) { }; horn = null; Notifs.cancel(c.app, 13) }
    private fun now() = System.currentTimeMillis()
    private fun known(a: String) = c.contacts[a]?.implicit == false || c.reach(a) == 0
    /** На экране меню игры: приглашение покажет оно. */
    var menu = false
    fun on(a: String, m: JSONObject) {
        if (!known(a)) return; val k = m.optString("k"); if (k == "uq") { if (open) quick.on(a, m); return }
        if (open) { page?.invoke(a, m) ?: if (wait.size < 40) wait.add(a to m) else Unit; return }
        if (k == "i") { if (c.state != "idle" && c.state != "talk" || c.duel.live != null || c.rc.ses != null) { send(a, JSONObject().put("t", "ar").put("k", "n").put("g", m.optString("g")).put("e", "busy")); return }; val again = a == inp && msg?.optString("g") == m.optString("g"); inp = a; msg = m; at = now(); if (again) return; if (!c.appVisible && !(menu && !c.locked)) Notifs.post(c.app, 13, Notifs.game(c.app, c.nameFor(a), Notifs.s("storm") + (if (about.isEmpty()) "" else ": «$about»"))) else { left = if (c.state == "talk") 1 else 10; ring() } }
        else if (k == "x" && a == inp) drop()
    }
    private fun drop() { inp = null; msg = null; hush() }
    /** Согласились: вернёт адрес, к кому входим. */
    fun accept(): String? { val a = inp ?: return null; msg?.let { wait.clear(); wait.add(a to it) }; drop(); return a }
    fun refuse() { val a = inp ?: return; val g = msg?.optString("g"); drop(); send(a, JSONObject().put("t", "ar").put("k", "n").put("g", g).put("e", "no")) }
    fun ready(f: (String, JSONObject) -> Unit) { page = f; while (wait.isNotEmpty()) wait.removeFirst().let { f(it.first, it.second) } }
    /** Экран игры открывается: см. start в StormActivity.kt. */
    /** Быстрый канал в общей сети (Quick.kt). Пакеты складываем и отдаём странице пачкой: один вызов вместо десятка. */
    private val pack = java.util.concurrent.ConcurrentLinkedQueue<Pair<String, String>>(); private val due = java.util.concurrent.atomic.AtomicBoolean(); var fastOut: ((String) -> Unit)? = null
    val quick = Quick({ a, j -> c.onMain { send(a, j) } }, { a -> c.directId(a)?.let { c.lanIp(it) } }) { a, s -> if (pack.size < 400) pack.add(a to s); if (due.compareAndSet(false, true)) c.onMain { due.set(false); val l = org.json.JSONArray(); while (true) { val q = pack.poll() ?: break; l.put(org.json.JSONArray().put(q.first).put(q.second)) }; if (l.length() > 0) fastOut?.invoke(l.toString()) } }
    fun enter() { quick.start(); c.busyOut = now(); if (!open) c.stormOn(); open = true }
    fun closed() { quick.stop(); fastOut = null; front = false; if (open) c.stormOff(); open = false; page = null; wait.clear() }
    fun send(a: String, m: JSONObject): Boolean = m.optString("t") == "ar" && known(a) && c.stormSay(a, m)
    /** Игра сейчас на экране: о звонке скажет она сама. */
    @Volatile var front = false
    private var talked = false
    fun tick() { val tk = open && c.state == "talk"; if (tk && !talked && now() - c.busyOut > 1500) c.stormOn(); talked = tk; if (open) c.gameAddTick()
        if (inp != null && now() - at > 80000) { refuse(); return }; if (inp != null && left > 0 && now() - hornAt > 3500) ring() }
}
