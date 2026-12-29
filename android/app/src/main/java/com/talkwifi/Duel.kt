package com.talkwifi

import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.setValue
import org.json.JSONObject

/**
 * Игра «AR Дуэль» с собеседником. Приглашение и бой идут внутри разговора: {t:"du", k} — i зову, y согласен, n отказ (e: no | busy | pc | old), x отмена или выход, m сообщение игры.
 * В приглашении — набор оружия c {w:{оружие:патроны, −1 — без счёта}, n:гранат, s:вид прицела, r:комната в метрах, h:жизнь в процентах}: он один на двоих. w — номер правил (RULES), со старой версией игры не соединяемся.
 * m: "coop" в приглашении — вдвоём против монстров («Прохождение» с напарником): снаряжение у каждого своё, сообщения {c:…} описаны в campaign.js.
 * Сообщения боя — только напрямую (рядом или прямой канал), не через сервер. Экран игры — DuelActivity.
 */
class Duel(private val c: Core) {
    var out by mutableStateOf<String?>(null); var inp by mutableStateOf<String?>(null)
    /** С кем играем: пока не null, открыт экран игры. */
    var live by mutableStateOf<String?>(null); var note by mutableStateOf("")
    /** Открыт выбор оружия перед приглашением. */
    var setup by mutableStateOf(false)
    /** Мой набор (его увидит и второй игрок), набор из приглашения и набор этой игры. */
    var mine: JSONObject = clean(null); var theirs by mutableStateOf<JSONObject?>(null); private var kit = clean(null)
    /** Вдвоём против монстров: я зову (duo), меня зовут (duoIn), идёт такая игра (coop). */
    var duo by mutableStateOf(false); var duoIn by mutableStateOf(false); var coop = false; private set
    var host = false; private var since = 0L; private var heard = 0L; private var talked = false
    private val inbox = ArrayDeque<String>(); private val wait = ArrayDeque<String>()
    /** Страница игры готова принимать сообщения. */
    private var page: ((JSONObject) -> Unit)? = null
    private fun now() = System.currentTimeMillis()
    private fun say(a: String, k: String, f: JSONObject.() -> Unit = {}) = c.rcSay(a, JSONObject().put("t", "du").put("k", k).apply(f))
    /** Собеседник, с которым можно играть: разговор вдвоём и прямая связь. */
    fun mate(): String? = if (c.state == "talk" && c.gcall == null && c.canCam() && c.rc.ses == null && c.rc.ctl == null) c.peer?.takeIf { it.startsWith("m:") }?.removePrefix("m:") else null

    fun invite() { val a = mate() ?: return; if (live != null || out != null) return; setup = false; if (inp == a) { accept(); return }; if (say(a, "i") { put("w", RULES); put("c", mine); if (duo) put("m", "coop") }) { out = a; since = now() } else note = "duOff" }
    fun cancel() { val a = out ?: return; out = null; say(a, "x") }
    fun accept() { val a = inp ?: return; inp = null; if (mate() != a) return; if (say(a, "y") { put("w", RULES) }) begin(a, false, theirs ?: clean(null), duoIn) }
    fun decline() { val a = inp ?: return; inp = null; say(a, "n") { put("e", "no") } }
    private fun begin(a: String, h: Boolean, k: JSONObject, two: Boolean) { kit = k; coop = two; setup = false; out = null; inp = null; inbox.clear(); wait.clear(); page = null; host = h; since = now(); heard = 0; talked = false; live = a; c.duelOn(a) }
    /** Страница загрузилась: сообщаем, кто начинает, и отдаём то, что пришло раньше. */
    fun ready(f: (JSONObject) -> Unit) { if (live == null) return; page = f; f(JSONObject().put("e", "talk").put("host", host).put("cfg", kit)); while (inbox.isNotEmpty()) f(JSONObject().put("e", "msg").put("d", inbox.removeFirst())) }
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
                if (m.optInt("w") < RULES) { say(a, "n") { put("e", "old") }; note = "duVer"; return }; val k = clean(m.optJSONObject("c"))
                if (out == a) { say(a, "y") { put("w", RULES) }; val h = c.myAddr < a; begin(a, h, if (h) mine else k, if (h) duo else m.optString("m") == "coop"); return }                              // позвали друг друга одновременно
                inp = a; theirs = k; duoIn = m.optString("m") == "coop"; setup = false; since = now(); if (!c.appVisible) c.rcNote(a, "duel") }
            "y" -> if (out == a && mate() == a) { if (m.optInt("w") < RULES) { out = null; say(a, "x"); note = "duVer" } else begin(a, true, mine, duo) }
            "n" -> if (out == a) { out = null; note = when (m.optString("e")) { "pc" -> "duPc"; "busy" -> "duBusy"; "old" -> "duVer"; else -> "duNo" } }
            "x" -> if (inp == a) inp = null else if (live == a) gone("duBye")
            "m" -> { if (live != a || since == Long.MAX_VALUE) return; val d = m.optString("d"); if (d.length > 4000) return; heard = now(); talked = true; page?.invoke(JSONObject().put("e", "msg").put("d", d)) ?: if (inbox.size < 60) inbox.add(d) else Unit }
        }
    }
    fun tick() {
        val t = now(); if (out != null && t - since > 35000) { cancel(); note = "duOld" }; if (inp != null && t - since > 40000) inp = null
        if (live != null && since != Long.MAX_VALUE) { while (wait.isNotEmpty() && push(wait.first())) wait.removeFirst(); if (if (talked) t - heard > 25000 else t - since > 120000) { say(live!!, "x"); gone("duLost") } }
    }
    /** Разговор закончился — игра тоже. */
    fun over() { setup = false; out = null; inp = null; if (live != null) gone("duEnd") }
    companion object {
        const val RULES = 8
        /** Оружие и обычный запас патронов; параметры — в assets/duel/arms.js. */
        val ARMS = linkedMapOf("pistol" to 48, "rifle" to 120, "sniper" to 15, "heavy" to 10, "flint" to 5)
        /** Открывается за опыт из «Прохождения»; цены — те же, что в arms.js и campaign.js. gl — гранаты к подствольнику, shield — щит, torch — фонарик (только в «Прохождении»). */
        val PRICE = linkedMapOf("knife" to 100, "revolver" to 200, "shield" to 350, "bow" to 450, "gl" to 700, "torch" to 1000, "rocket" to 1200, "ppsh" to 2000, "pkm" to 5000); val PAID = linkedMapOf("knife" to -1, "revolver" to 36, "bow" to 15, "rocket" to 4, "ppsh" to 426, "pkm" to 600)
        val SIGHTS = listOf("ring", "cross", "dot", "mil", "chev"); val ROOMS = listOf(4, 6, 10, 0)
        /** Набор из сети или из памяти: только известное и в разумных пределах. */
        fun clean(o: JSONObject?): JSONObject {
            val w = JSONObject(); val i = o?.optJSONObject("w"); for ((k, d) in ARMS) { val n = if (i == null) d else i.optInt(k, 0); if (n != 0) w.put(k, if (n < 0) -1 else n.coerceAtMost(999)) }
            for (k in PAID.keys) { val n = i?.optInt(k, 0) ?: 0; if (n != 0) w.put(k, if (n < 0 || k == "knife") -1 else n.coerceAtMost(999)) }
            if (w.length() == 0) w.put("pistol", 48)
            return JSONObject().put("w", w).put("n", (o?.optInt("n", 3) ?: 3).coerceIn(0, 20)).put("s", (o?.optString("s") ?: "").takeIf { it in SIGHTS } ?: "ring").put("r", (o?.optInt("r", 6) ?: 6).coerceIn(0, 30)).put("h", (o?.optInt("h", 100) ?: 100).coerceIn(10, 1000000)).put("g", (o?.optInt("g", 0) ?: 0).coerceIn(0, 30)).put("sh", if ((o?.optInt("sh", 0) ?: 0) != 0) 1 else 0)
        }
    }
}
