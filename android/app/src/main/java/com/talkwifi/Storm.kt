package com.talkwifi

import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.setValue
import org.json.JSONObject

/**
 * Игра «Штурм» (вид от первого лица, телефоны и компьютеры вместе). Вся игра — в странице assets/duel/arena.html, экран — StormActivity.
 * Здесь только передача: {t:"ar", k} — i зову, y согласен, w принят, n отказ, x выход, o/a/c — прямое соединение (WebRTC), m — игра, пока прямого канала нет.
 * Звать могут контакты и доверенные устройства рядом. Через сервер данные боя не идут: только договорённость о соединении.
 */
class Storm(private val c: Core) {
    /** Кто зовёт: адрес и само приглашение; нажали «Принять» — оно уйдёт странице, когда та загрузится. */
    var inp by mutableStateOf<String?>(null); private set
    private var msg: JSONObject? = null; private var at = 0L; private val wait = ArrayDeque<Pair<String, JSONObject>>()
    /** Экран игры открыт; page — страница готова. */
    var open by mutableStateOf(false); private set; private var page: ((String, JSONObject) -> Unit)? = null
    private fun now() = System.currentTimeMillis()
    private fun known(a: String) = c.contacts[a]?.implicit == false || c.reach(a) == 0
    fun on(a: String, m: JSONObject) {
        if (!known(a)) return; val k = m.optString("k")
        if (open) { page?.invoke(a, m) ?: if (wait.size < 40) wait.add(a to m) else Unit; return }
        if (k == "i") { if (c.state != "idle" && c.state != "talk" || c.duel.live != null || c.rc.ses != null) { send(a, JSONObject().put("t", "ar").put("k", "n").put("g", m.optString("g")).put("e", "busy")); return }; inp = a; msg = m; at = now(); if (!c.appVisible) c.rcNote(a, "storm") }
        else if (k == "x" && a == inp) drop()
    }
    private fun drop() { inp = null; msg = null }
    /** Согласились: вернёт адрес, к кому входим. */
    fun accept(): String? { val a = inp ?: return null; msg?.let { wait.clear(); wait.add(a to it) }; drop(); return a }
    fun refuse() { val a = inp ?: return; val g = msg?.optString("g"); drop(); send(a, JSONObject().put("t", "ar").put("k", "n").put("g", g).put("e", "no")) }
    fun ready(f: (String, JSONObject) -> Unit) { page = f; while (wait.isNotEmpty()) wait.removeFirst().let { f(it.first, it.second) } }
    /** Открыть игру: join — к кому входим; во время разговора остальных зовёт сама страница. Разговор продолжается: звук на громкую, камера выключается. */
    fun start(x: android.content.Context, join: String? = null): Boolean { val talk = c.state == "talk"; c.busyOut = now(); if (!open) c.stormOn(); open = true
        return try { x.startActivity(android.content.Intent(x, StormActivity::class.java).putExtra("join", join).putExtra("call", talk && join == null).addFlags(android.content.Intent.FLAG_ACTIVITY_SINGLE_TOP or android.content.Intent.FLAG_ACTIVITY_NO_USER_ACTION)); true } catch (e: Exception) { closed(); false } }
    fun closed() { if (open) c.stormOff(); open = false; page = null; wait.clear() }
    fun send(a: String, m: JSONObject): Boolean = m.optString("t") == "ar" && known(a) && c.stormSay(a, m)
    fun tick() { if (inp != null && now() - at > 80000) drop() }
}
