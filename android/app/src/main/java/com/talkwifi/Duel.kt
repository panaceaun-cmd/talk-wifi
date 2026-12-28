package com.talkwifi

import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.setValue
import org.json.JSONObject

/**
 * Игра «AR Дуэль» с собеседником. Приглашение и бой идут внутри разговора: {t:"du", k} — i зову, y согласен, n отказ (e: no | busy | pc), x отмена или выход, m сообщение игры.
 * Сообщения боя — только напрямую (рядом или прямой канал), не через сервер. Экран игры — DuelActivity.
 */
class Duel(private val c: Core) {
    var out by mutableStateOf<String?>(null); var inp by mutableStateOf<String?>(null)
    /** С кем играем: пока не null, открыт экран игры. */
    var live by mutableStateOf<String?>(null); var note by mutableStateOf("")
    var host = false; private var since = 0L; private var heard = 0L; private var talked = false
    private val inbox = ArrayDeque<String>(); private val wait = ArrayDeque<String>()
    /** Страница игры готова принимать сообщения. */
    private var page: ((JSONObject) -> Unit)? = null
    private fun now() = System.currentTimeMillis()
    private fun say(a: String, k: String, f: JSONObject.() -> Unit = {}) = c.rcSay(a, JSONObject().put("t", "du").put("k", k).apply(f))
    /** Собеседник, с которым можно играть: разговор вдвоём и прямая связь. */
    fun mate(): String? = if (c.state == "talk" && c.gcall == null && c.canCam() && c.rc.ses == null && c.rc.ctl == null) c.peer?.takeIf { it.startsWith("m:") }?.removePrefix("m:") else null

    fun invite() { val a = mate() ?: return; if (live != null || out != null) return; if (inp == a) { accept(); return }; if (say(a, "i")) { out = a; since = now() } else note = "duOff" }
    fun cancel() { val a = out ?: return; out = null; say(a, "x") }
    fun accept() { val a = inp ?: return; inp = null; if (mate() != a) return; if (say(a, "y")) begin(a, false) }
    fun decline() { val a = inp ?: return; inp = null; say(a, "n") { put("e", "no") } }
    private fun begin(a: String, h: Boolean) { out = null; inp = null; inbox.clear(); wait.clear(); page = null; host = h; since = now(); heard = 0; talked = false; live = a; c.duelOn(a) }
    /** Страница загрузилась: сообщаем, кто начинает, и отдаём то, что пришло раньше. */
    fun ready(f: (JSONObject) -> Unit) { if (live == null) return; page = f; f(JSONObject().put("e", "talk").put("host", host)); while (inbox.isNotEmpty()) f(JSONObject().put("e", "msg").put("d", inbox.removeFirst())) }
    fun send(d: String) { if (live == null || d.length > 4000) return; if (wait.isEmpty() && push(d)) return; if (!d.contains("\"ping\"") && !d.contains("\"info\"") && wait.size < 60) wait.add(d) }
    private fun push(d: String): Boolean { val a = live ?: return false; val w = c.rcWay(a) ?: return false; return c.rcChunk(a, w, JSONObject().put("t", "du").put("k", "m").put("d", d)) }
    /** Вышли из игры сами. */
    fun quit() { val a = live ?: return; end(); say(a, "x") }
    private fun end() { live = null; page = null; inbox.clear(); wait.clear(); c.duelOff() }
    /** Соперника больше нет: показываем причину, экран закроет игрок. */
    private fun gone(why: String) { val p = page; if (p == null) { note = why; end() } else { p(JSONObject().put("e", "gone").put("why", why)); page = null; talked = false; since = Long.MAX_VALUE } }
    fun on(a: String, m: JSONObject) {
        when (m.optString("k")) {
            "i" -> { if (live != null || c.rc.ses != null || c.rc.ctl != null) { say(a, "n") { put("e", "busy") }; return }; if (mate() != a) return
                if (out == a) { say(a, "y"); begin(a, c.myAddr < a); return }                              // позвали друг друга одновременно
                inp = a; since = now(); if (!c.appVisible) c.rcNote(a, "duel") }
            "y" -> if (out == a && mate() == a) begin(a, true)
            "n" -> if (out == a) { out = null; note = when (m.optString("e")) { "pc" -> "duPc"; "busy" -> "duBusy"; else -> "duNo" } }
            "x" -> if (inp == a) inp = null else if (live == a) gone("duBye")
            "m" -> { if (live != a || since == Long.MAX_VALUE) return; val d = m.optString("d"); if (d.length > 4000) return; heard = now(); talked = true; page?.invoke(JSONObject().put("e", "msg").put("d", d)) ?: if (inbox.size < 60) inbox.add(d) else Unit }
        }
    }
    fun tick() {
        val t = now(); if (out != null && t - since > 35000) { cancel(); note = "duOld" }; if (inp != null && t - since > 40000) inp = null
        if (live != null && since != Long.MAX_VALUE) { while (wait.isNotEmpty() && push(wait.first())) wait.removeFirst(); if (if (talked) t - heard > 25000 else t - since > 120000) { say(live!!, "x"); gone("duLost") } }
    }
    /** Разговор закончился — игра тоже. */
    fun over() { out = null; inp = null; if (live != null) gone("duEnd") }
}
