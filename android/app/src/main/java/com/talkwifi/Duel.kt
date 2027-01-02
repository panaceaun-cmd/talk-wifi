package com.talkwifi

import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateListOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.setValue
import org.json.JSONObject

/**
 * Игра «AR Дуэль» с собеседником. Приглашение и бой идут внутри разговора: {t:"du", k} — i зову, y согласен, n отказ (e: no | busy | pc | old), x отмена или выход, m сообщение игры.
 * В приглашении — набор оружия c {w:{оружие:патроны, −1 — без счёта}, n:гранат, s:вид прицела, r:комната в метрах, h:жизнь в процентах}: он один на двоих. w — номер правил (RULES), со старой версией игры не соединяемся.
 * m: "coop" в приглашении — вместе против монстров («Прохождение» с напарниками, до четырёх человек, можно из общего разговора): снаряжение у каждого своё, сообщения {c:…} описаны в campaign.js.
 * Сообщения боя — только напрямую (рядом или прямой канал), не через сервер. Экран игры — DuelActivity.
 */
class Duel(private val c: Core) {
    /** Кого позвали и ждём ответа; out — первый из них. */
    private val outs = mutableStateListOf<String>(); val out: String? get() = outs.firstOrNull(); var inp by mutableStateOf<String?>(null)
    /** С кем играем: пока не null, открыт экран игры. У хозяина команды — первый согласившийся. */
    var live by mutableStateOf<String?>(null); var note by mutableStateOf("")
    /** Открыт выбор оружия перед приглашением. */
    var setup by mutableStateOf(false)
    /** Мой набор (его увидит и второй игрок), набор из приглашения и набор этой игры. */
    var mine: JSONObject = clean(null); var theirs by mutableStateOf<JSONObject?>(null); private var kit = clean(null)
    /** Вместе против монстров: я зову (duo), меня зовут (duoIn), идёт такая игра (coop). */
    var duo by mutableStateOf(false); var duoIn by mutableStateOf(false); var coop = false; private set
    var host = false; private var since = 0L; private var talked = false
    /** Связь — звездой: хозяин игры говорит с каждым, остальные только с ним. Здесь адрес → место (1…3); у гостя одна запись — хозяин. */
    private val crew = LinkedHashMap<String, Int>(); private val heard = HashMap<String, Long>(); private val wait = HashMap<String, ArrayDeque<String>>()
    private val inbox = ArrayDeque<Pair<Int, String>>()
    /** Страница игры готова принимать сообщения. */
    private var page: ((JSONObject) -> Unit)? = null
    private fun now() = System.currentTimeMillis()
    private fun say(a: String, k: String, f: JSONObject.() -> Unit = {}) = c.rcSay(a, JSONObject().put("t", "du").put("k", k).apply(f))
    /** Собеседник, с которым можно играть: разговор вдвоём и прямая связь. */
    fun mate(): String? = if (c.state == "talk" && c.gcall == null && c.canCam() && c.rc.ses == null && c.rc.ctl == null) c.peer?.takeIf { it.startsWith("m:") }?.removePrefix("m:") else null
    /** Все, кого можно позвать против монстров: собеседник или участники общего разговора, до которых есть прямая связь. */
    fun mates(): List<String> = if (c.gcall == null) listOfNotNull(mate()) else if (c.state != "talk" || c.rc.ses != null || c.rc.ctl != null) emptyList() else c.callWith().filter { c.rcWay(it) != null }

    /** С этим человеком мы в одном разговоре и есть прямая связь (его звонок к нам мог ещё не установиться). */
    private fun near(a: String) = a in mates() || c.state == "talk" && c.gcall?.let { g -> c.groups[g]?.members?.any { it.addr == a } } == true && c.rcWay(a) != null
    /** Нам звонят, чтобы сыграть: кто, во что и когда. Ответили на звонок — значит согласны, второй раз не спрашиваем. */
    var called by mutableStateOf<Triple<String, String, Long>?>(null)
    /** Зовём из самой игры: звоним, а когда ответят и появится прямая связь — приглашаем. */
    private class Want(val a: String, val two: Boolean, val at: Long) { var talk = 0L; var sent = false }
    private var want: Want? = null; private var wantSay = ""
    fun call(a: String, two: Boolean, k: JSONObject?): String {
        if (live != null) return ""; val was = want; if (was != null) return wantSay; if (!two) mine = clean(k); duo = two; wantSay = ""
        if (c.state == "talk" && a in c.callWith()) { want = Want(a, two, now()).apply { talk = now() }; wantSay = "Приглашаю: " + c.nameFor(a) + "…"; return wantSay }
        if (c.state != "idle") return "Сейчас идёт другой разговор. Закончите его и позовите ещё раз"; val to = c.targetFor(a) ?: return c.nameFor(a) + " не в сети"
        want = Want(a, two, now()); wantSay = "Звоню: " + c.nameFor(a) + "… Когда ответят, игра начнётся сама"; c.ring(to, "a", false, if (two) "coop" else "duel"); return wantSay
    }
    /** Что показать в игре: текст и ждём ли ещё. */
    fun calling(): Pair<String, Boolean> = wantSay to (want != null)
    fun uncall() { val w = want ?: return; want = null; wantSay = "Отменено"; cancel(); if (w.talk == 0L && c.state == "ringing") c.endCall(true) }
    private fun wantTick(t: Long) { val w = want ?: return
        if (live != null) { want = null; wantSay = ""; return }
        if (c.state == "talk") { if (w.talk == 0L) { w.talk = t; wantSay = "Ответили! Соединяю телефоны напрямую…" }; if (!w.sent && w.a in mates()) { duo = w.two; note = ""; invite(listOf(w.a)); w.sent = outs.isNotEmpty(); w.talk = t; if (w.sent) wantSay = "Приглашение отправлено, ждём ответа…" } else if (w.sent && outs.isEmpty()) { want = null; wantSay = when (note) { "duPc" -> "На компьютере играть нельзя: нужна камера телефона"; "duBusy" -> "Собеседник занят другой игрой"; "duVer" -> "У вас разные версии: обновите Talk Wi-Fi на обоих телефонах"; else -> "Отказались от игры" } } else if (!w.sent && t - w.talk > 25000) { want = null; wantSay = "Прямой связи между телефонами нет: игра по интернету через сервер не идёт. Подключитесь к одному Wi-Fi" } }
        else if (c.state == "idle" && t - w.at > 2500) { want = null; wantSay = if (w.talk > 0) "Разговор прервался" else "Не ответили" } }
    /** only — кого позвать из общего разговора (не больше трёх). */
    fun invite(only: Collection<String>? = null, who: List<String> = mates()) {
        if (live != null || outs.isNotEmpty()) return; if (c.gcall != null) duo = true; val l = who.filter { only == null || it in only }.take(if (duo) 3 else 1); setup = false; if (l.isEmpty()) return; if (inp in l) { accept(); return }
        for (a in l) if (say(a, "i") { put("w", RULES); put("c", mine); if (duo) put("m", "coop") }) outs.add(a); since = now(); if (outs.isEmpty()) note = "duOff"
    }
    fun cancel() { outs.toList().forEach { say(it, "x") }; outs.clear() }
    fun accept() { val a = inp ?: return; inp = null; if (!near(a)) return; if (say(a, "y") { put("w", RULES) }) begin(a, false, theirs ?: clean(null), duoIn) }
    fun decline() { val a = inp ?: return; inp = null; say(a, "n") { put("e", "no") } }
    private fun begin(a: String, h: Boolean, k: JSONObject, two: Boolean) {
        want = null; wantSay = ""; called = null; kit = k; coop = two; setup = false; inp = null; outs.remove(a); if (!h || !two) cancel(); inbox.clear(); wait.clear(); crew.clear(); heard.clear(); page = null; host = h; since = now(); talked = false; crew[a] = if (h) 1 else 0; live = a; c.duelOn(a)
    }
    /** Согласился ещё один из команды, пока игра уже открыта. */
    private fun join(a: String) { outs.remove(a); val s = (1..3).firstOrNull { it !in crew.values } ?: run { say(a, "x"); return }; crew[a] = s; heard[a] = now() }
    /** Страница загрузилась: сообщаем, кто начинает, и отдаём то, что пришло раньше. */
    fun ready(f: (JSONObject) -> Unit) { if (live == null) return; page = f; f(JSONObject().put("e", "talk").put("host", host).put("cfg", kit)); while (inbox.isNotEmpty()) { val (s, d) = inbox.removeFirst(); f(JSONObject().put("e", "msg").put("s", s).put("d", d)) } }
    /** Всем в игре (у гостя — хозяину). */
    fun send(d: String) = crew.keys.toList().forEach { put(it, d) }
    /** Одному игроку команды; шлёт только хозяин. */
    fun sendTo(seat: Int, d: String) { if (host) crew.entries.firstOrNull { it.value == seat }?.let { put(it.key, d) } }
    private fun put(a: String, d: String) { if (live == null || d.length > 4000) return; val q = wait.getOrPut(a) { ArrayDeque() }; if (q.isEmpty() && push(a, d)) return; if (!d.contains("\"ping\"") && !d.contains("\"info\"") && !d.startsWith("{\"c\":\"s\"") && q.size < 60) q.add(d) }
    private fun push(a: String, d: String): Boolean { val w = c.rcWay(a) ?: return false; return c.rcChunk(a, w, JSONObject().put("t", "du").put("k", "m").put("d", d)) }
    /** Вышли из игры сами. */
    fun quit() { if (live == null) return; val l = crew.keys.toList(); cancel(); end(); l.forEach { say(it, "x") } }
    private fun end() { live = null; page = null; inbox.clear(); wait.clear(); crew.clear(); heard.clear(); c.duelOff() }
    /** Соперника больше нет: показываем причину, экран закроет игрок. */
    private fun gone(why: String) { val p = page; crew.clear(); cancel(); if (p == null) { note = why; end() } else { p(JSONObject().put("e", "gone").put("why", why)); page = null; talked = false; since = Long.MAX_VALUE } }
    /** Один вышел или потерялся: остальные играют дальше. */
    private fun left(a: String, why: String) { val s = crew.remove(a) ?: return; heard.remove(a); wait.remove(a); if (crew.isEmpty()) gone(why) else page?.invoke(JSONObject().put("e", "left").put("s", s)) }
    fun on(a: String, m: JSONObject) {
        when (m.optString("k")) {
            "i" -> { if (live != null || c.rc.ses != null || c.rc.ctl != null) { say(a, "n") { put("e", "busy") }; return }; val two = m.optString("m") == "coop"; if (!near(a) || !two && mate() != a) { if (c.state == "talk" && a in c.callWith()) { early = a; earlyM = m; earlyAt = now() }; return }      // прямой связи ещё нет: приглашение подождёт
                if (m.optInt("w") < RULES) { say(a, "n") { put("e", "old") }; note = "duVer"; return }; val k = clean(m.optJSONObject("c"))
                if (a in outs) { say(a, "y") { put("w", RULES) }; val h = c.myAddr < a; begin(a, h, if (h) mine else k, if (h) duo else two); return }                              // позвали друг друга одновременно
                inp = a; theirs = k; duoIn = two; setup = false; since = now(); val r = called; if (r != null && r.first == a && (r.second == "coop") == two && now() - r.third < 180000) { called = null; accept(); return }; if (!c.appVisible) c.rcNote(a, "duel") }
            "y" -> if (a in outs && near(a)) { if (m.optInt("w") < RULES) { outs.remove(a); say(a, "x"); note = "duVer" } else if (live == null) begin(a, true, mine, duo) else if (host && coop && since != Long.MAX_VALUE) join(a) } else if (a !in crew) say(a, "x")
            "n" -> if (outs.remove(a) && live == null && outs.isEmpty()) note = when (m.optString("e")) { "pc" -> "duPc"; "busy" -> "duBusy"; "old" -> "duVer"; else -> "duNo" }
            "x" -> if (inp == a) inp = null else if (live != null) left(a, "duBye")
            "m" -> { val s = crew[a] ?: return; val d = m.optString("d"); if (d.length > 4000) return; heard[a] = now(); talked = true; page?.invoke(JSONObject().put("e", "msg").put("s", s).put("d", d)) ?: if (inbox.size < 60) inbox.add(s to d) else Unit }
        }
    }
    private var early = ""; private var earlyM: JSONObject? = null; private var earlyAt = 0L
    fun tick() {
        val t = now(); earlyM?.let { m -> if (t - earlyAt > 20000 || live != null || c.state != "talk") earlyM = null else if (near(early)) { earlyM = null; on(early, m) } }; wantTick(t); if (outs.isNotEmpty() && t - since > 35000) { val alone = live == null; cancel(); if (alone) note = "duOld" }; if (inp != null && t - since > 40000) inp = null
        if (live != null && since != Long.MAX_VALUE) {
            for ((a, q) in wait) while (q.isNotEmpty() && push(a, q.first())) q.removeFirst()
            for (a in crew.keys.toList()) { val h = heard[a]; if (if (h != null) t - h > 25000 + (if (coop && !host) 5000 else 0) else t - since > 120000) { say(a, "x"); left(a, "duLost") } }
        }
    }
    /** Разговор закончился — игра тоже. */
    fun over() { called = null; setup = false; outs.clear(); inp = null; if (live != null) gone("duEnd") }
    companion object {
        const val RULES = 11
        /** Оружие и обычный запас патронов; параметры — в assets/duel/arms.js. */
        val ARMS = linkedMapOf("pistol" to 48, "rifle" to 120, "sniper" to 30, "heavy" to 10, "flint" to 5)
        /** Открывается за опыт из «Прохождения»; цены — те же, что в arms.js и campaign.js. gl — гранаты к подствольнику, shield — щит, torch — фонарик (в дуэли фонарик и нож есть всегда). */
        val PRICE = linkedMapOf("knife" to 100, "revolver" to 200, "shield" to 350, "bow" to 450, "gl" to 700, "torch" to 1000, "rocket" to 1200, "ppsh" to 2000, "ak" to 3000, "flame" to 4000, "pkm" to 5000); val PAID = linkedMapOf("knife" to -1, "revolver" to 36, "bow" to 15, "rocket" to 4, "ppsh" to 426, "ak" to 240, "flame" to 300, "pkm" to 600)
        /** Улучшения оружия для «Прохождения»: m — магазин, r — перезарядка, s — глушитель; цены — как в extra.js. */
        private val COST = linkedMapOf("pistol" to 100, "rifle" to 250, "sniper" to 300, "heavy" to 400, "flint" to 150, "revolver" to 150, "bow" to 200, "rocket" to 500, "ppsh" to 600, "pkm" to 900, "ak" to 600, "flame" to 700)
        val UPS: Map<String, Int> = linkedMapOf<String, Int>().apply { COST.forEach { (k, c) -> if (k == "ak") put("ak.d", 800) else if (k !in listOf("flint", "bow", "rocket")) { put("$k.m1", c); put("$k.m2", c * 2) }; put("$k.r1", c); put("$k.r2", c * 2); if (k !in listOf("bow", "rocket", "flame")) put("$k.s", c * 3 / 2); if (k in listOf("rifle", "ak", "ppsh", "pkm", "pistol", "revolver", "flint", "bow")) { put("$k.c", c); put("$k.z", c * 3 / 2) }; if (k in listOf("rifle", "ak", "ppsh", "pkm", "bow")) put("$k.x", c * 5 / 2) } }
        /** Что уже должно быть куплено. */
        fun need(k: String): List<String> { if (k !in UPS) return emptyList(); val g = k.substringBefore('.'); return (if (g in ARMS) emptyList() else listOf(g)) + (if (k.endsWith("2")) listOf(k.dropLast(1) + "1") else emptyList()) }
        val SIGHTS = listOf("ring", "cross", "dot", "mil", "chev"); val ROOMS = listOf(4, 6, 10, 0)
        /** Набор из сети или из памяти: только известное и в разумных пределах. */
        fun clean(o: JSONObject?): JSONObject {
            val w = JSONObject(); val i = o?.optJSONObject("w"); for ((k, d) in ARMS) { val n = if (i == null) d else i.optInt(k, 0); if (n != 0) w.put(k, if (n < 0) -1 else n.coerceAtMost(999)) }
            for (k in PAID.keys) { val n = i?.optInt(k, 0) ?: 0; if (n != 0) w.put(k, if (n < 0 || k == "knife") -1 else n.coerceAtMost(999)) }
            if (w.length() == 0) w.put("pistol", 48)
            return JSONObject().put("w", w).put("n", (o?.optInt("n", 3) ?: 3).coerceIn(0, 20)).put("s", (o?.optString("s") ?: "").takeIf { it in SIGHTS } ?: "ring").put("r", (o?.optInt("r", 6) ?: 6).coerceIn(0, 30)).put("h", (o?.optInt("h", 100) ?: 100).coerceIn(10, 1000000)).put("g", (o?.optInt("g", 0) ?: 0).coerceIn(0, 30)).put("sh", if ((o?.optInt("sh", 0) ?: 0) != 0) 1 else 0).put("m", (o?.optInt("m", 30) ?: 30).takeIf { it in listOf(30, 45, 60, 75) } ?: 30)
        }
    }
}
