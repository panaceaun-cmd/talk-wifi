package com.talkwifi

import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateMapOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.setValue
import org.json.JSONArray
import org.json.JSONObject
import java.security.MessageDigest
import java.security.SecureRandom

data class Grant(val till: Long, val hold: Long = 0)
/** Устройство, доступ к которому нам открыли: d = pc | ph. */
data class Access(val till: Long, val d: String, val adm: Boolean)
data class RcOffer(val id: String, val addr: String, val pass: String, val hours: Int, val until: Long, val n: Int = 0, val sent: Boolean = false)
data class RcIn(val id: String, val addr: String, val hours: Int, val d: String, val at: Long, val wait: Long = 0, val err: String = "", val left: Int = 5)
data class RcCtl(val addr: String, val d: String, val adm: Boolean, val n: Int, val till: Long)

/** «Руки»: служба специальных возможностей, которая касается экрана за собеседника. null — хозяин её не включил. */
interface Hands { fun begin(addr: String); fun input(l: JSONArray); fun end(); fun off() }

/**
 * Управление устройством собеседника. Соответствует remote.js: предложить доступ может только хозяин и только к своему устройству,
 * сообщения «дай доступ» нет; доступ привязан к ключу собеседника; касания и клавиши идут только напрямую, не через сервер.
 */
class Remote(private val c: Core) {
    companion object { const val TTL = 600000L; const val TRIES = 5; const val HOLD = 600000L; val HOURS = listOf(1, 3, 12, 24, 72, 168) }
    val grants = mutableStateMapOf<String, Grant>(); val access = mutableStateMapOf<String, Access>()
    var offer by mutableStateOf<RcOffer?>(null); var inp by mutableStateOf<RcIn?>(null)
    var ses by mutableStateOf<String?>(null); var ctl by mutableStateOf<RcCtl?>(null)
    /** Кому нужно включить показ экрана: Android спросит согласие хозяина. */
    var ask by mutableStateOf<String?>(null)
    var note by mutableStateOf("")
    @Volatile var hands: Hands? = null; var handsOn by mutableStateOf(false)
    private fun now() = System.currentTimeMillis()
    private fun known(a: String) = c.contacts[a]?.implicit == false
    fun grant(a: String): Grant? = grants[a]?.takeIf { it.till > now() && known(a) }
    fun auto(a: String) = grant(a)?.let { it.hold <= now() } == true
    fun may(a: String): Access? = access[a]?.takeIf { it.till > now() }
    fun direct(a: String) = c.reach(a).let { it == 0 || it == WAN }
    private fun say(a: String, k: String, f: JSONObject.() -> Unit = {}) = c.rcSay(a, JSONObject().put("t", "rc").put("k", k).apply(f))

    fun load(s: String?) { try { val o = JSONObject(s ?: return); o.optJSONObject("g")?.let { g -> g.keys().forEach { grants[it] = Grant(g.getLong(it)) } }; o.optJSONObject("a")?.let { g -> g.keys().forEach { k -> val x = g.getJSONObject(k); access[k] = Access(x.getLong("t"), x.getString("d"), x.optBoolean("m")) } } } catch (e: Exception) { } }
    fun dump() = JSONObject().put("g", JSONObject().apply { grants.forEach { (a, g) -> put(a, g.till) } }).put("a", JSONObject().apply { access.forEach { (a, x) -> put(a, JSONObject().put("t", x.till).put("d", x.d).put("m", x.adm)) } }).toString()

    // ---- хозяин устройства ----
    /** Предложить доступ к СВОЕМУ устройству. Пока им управляют, новый доступ не открыть: собеседник не должен продлевать его себе сам. */
    fun propose(a: String, pass0: String, hours: Int): String {
        val pass = pass0.trim(); if (ses != null) return "ses"; if (hands == null) return "acc"
        if (!known(a) || !direct(a) || pass.length !in 4..64 || hours !in HOURS) return "bad"
        val o = RcOffer(ByteArray(8).also { SecureRandom().nextBytes(it) }.joinToString("") { "%02x".format(it) }, a, pass, hours, now() + TTL)
        if (!say(a, "o") { put("id", o.id).put("h", hours).put("d", "ph") }) return "off"; offer = o; return ""
    }
    /** Пароль прямо в чат: у собеседника он подставится сам. */
    fun sendPass() { val o = offer ?: return; offer = o.copy(sent = true); c.sendText("c:${o.addr}", Notifs.s("rcpass") + o.pass) }
    /** Пароль, который хозяин отправляет в чат: помечаем сообщение, чтобы он подставился. */
    fun mark(a: String, x: String): JSONObject? = offer?.takeIf { it.addr == a && it.until > now() && x.contains(it.pass) }?.let { JSONObject().put("id", it.id).put("p", it.pass) }
    fun cancel() { val o = offer ?: return; offer = null; say(o.addr, "n") { put("id", o.id).put("e", "end") }; rest() }
    fun revoke(a: String) { grants.remove(a) ?: return; if (ses == a) stop(false); say(a, "x"); rest(); c.rcSave() }
    /** Доступа больше ни у кого нет — служба управления выключает себя сама. */
    private fun rest() { if (offer == null && grants.keys.none { grant(it) != null }) hands?.off() }
    fun session(a: String, on: Boolean): Boolean {
        if (!on) { stop(false); return false }; val g = grant(a) ?: return false
        val h = hands ?: run { say(a, "s") { put("on", 0).put("e", "acc") }; return false }
        ses = a; ask = null; h.begin(a); c.rcWay(a); say(a, "s") { put("on", 1).put("d", "ph").put("adm", 0).put("n", 1).put("till", g.till) }; return true
    }
    /** hold — хозяин отключил сам: ближайшие 10 минут без его согласия не впускаем. */
    fun stop(hold: Boolean) {
        val a = ses ?: return; ses = null; hands?.end(); if (hold) grants[a]?.let { grants[a] = it.copy(hold = now() + HOLD) }
        say(a, "s") { put("on", 0); if (hold) put("e", "own") }; c.stopScreen()
    }

    /** Хозяин не согласился показать экран. */
    fun refuse() { val a = ask ?: return; ask = null; say(a, "s") { put("on", 0).put("e", "own") } }
    fun noHands(a: String) { ask = null; say(a, "s") { put("on", 0).put("e", "acc") } }

    // ---- тот, кому открыли доступ ----
    fun enter(p: String) { val i = inp ?: return; if (i.wait > 0 || p.isBlank()) return; inp = i.copy(wait = now(), err = ""); if (!say(i.addr, "p") { put("id", i.id).put("p", p.trim().take(64)) }) inp = i.copy(wait = 0, err = "off") }
    fun decline() { val i = inp ?: return; inp = null; say(i.addr, "x") { put("id", i.id) } }
    fun go(a: String) { if (may(a) != null) say(a, "g") }
    fun leave() { val x = ctl ?: return; ctl = null; say(x.addr, "l") }
    fun forget(a: String) { access.remove(a) ?: return; say(a, "x"); if (ctl?.addr == a) ctl = null; c.rcSave() }
    fun input(vararg e: JSONArray): Boolean { val x = ctl ?: return false; val w = c.rcWay(x.addr) ?: return false; return c.rcChunk(x.addr, w, JSONObject().put("t", "rc").put("k", "e").put("e", JSONArray(e.toList()))) }
    fun mon() { ctl?.let { say(it.addr, "m") } }
    fun onChat(a: String, rk: JSONObject?) { val i = inp ?: return; if (rk != null && i.addr == a && rk.optString("id") == i.id) enter(rk.optString("p")) }

    fun on(a: String, m: JSONObject) {
        if (!known(a)) return; val t = now(); val id = m.optString("id")
        when (m.optString("k")) {
            "e" -> { if (ses != a) return; if (grant(a) == null) { stop(false); return }; val l = m.optJSONArray("e") ?: return; if (l.length() <= 300) hands?.input(l) }
            "o" -> { if (inp != null && inp!!.addr != a) return; inp = RcIn(id.take(32), a, m.optInt("h").takeIf { it in HOURS } ?: 24, if (m.optString("d") == "ph") "ph" else "pc", t); if (!c.appVisible) c.rcNote(a, "rcoff") }
            "p" -> { val o = offer
                if (o == null || o.addr != a || o.id != id || o.until < t) { say(a, "n") { put("id", id).put("e", "end") }; return }
                if (!MessageDigest.isEqual(m.optString("p").toByteArray(), o.pass.toByteArray())) {
                    val n = o.n + 1; if (n >= TRIES) { offer = null; say(a, "n") { put("id", id).put("e", "end") }; note = "rcfive"; rest() } else { offer = o.copy(n = n); say(a, "n") { put("id", id).put("e", "bad").put("left", TRIES - n) } }; return }
                offer = null; val g = Grant(t + o.hours * 3600000L); grants[a] = g; say(a, "a") { put("id", id).put("till", g.till).put("d", "ph").put("adm", 0) }; c.rcSave(); ask = a }
            "a" -> { val i = inp ?: return; if (i.addr != a || i.id != id || i.wait == 0L) return; inp = null; access[a] = Access(minOf(m.optLong("till"), t + 169 * 3600000L), i.d, m.optInt("adm") == 1); c.rcSave() }
            "n" -> { val i = inp ?: return; if (i.addr != a || i.id != id) return; if (m.optString("e") == "bad") inp = i.copy(wait = 0, err = "bad", left = m.optInt("left")) else { inp = null; note = "rcend" } }
            "x" -> if (id.isNotEmpty()) { if (offer?.addr == a && offer?.id == id) { offer = null; note = "rcno"; rest() } } else { access.remove(a); if (ctl?.addr == a) ctl = null; if (grants.containsKey(a)) { grants.remove(a); if (ses == a) stop(false); rest() }; c.rcSave() }
            "g" -> if (auto(a)) { if (ses == null) ask = a } else if (grant(a) != null) say(a, "s") { put("on", 0).put("e", "own") } else say(a, "x")
            "s" -> if (m.optInt("on") == 1) { val x = may(a) ?: return; ctl = RcCtl(a, if (m.optString("d") == "ph") "ph" else "pc", m.optInt("adm") == 1, m.optInt("n", 1).coerceIn(1, 9), x.till); c.rcWay(a) } else { if (ctl?.addr == a) ctl = null; when (m.optString("e")) { "own" -> note = "rcown"; "ctl" -> note = "rcctl"; "acc" -> note = "rcacc" } }
            "l" -> if (ses == a) stop(false)
        }
    }
    fun tick() {
        val t = now(); offer?.let { if (it.until < t) cancel() }; inp?.let { if (t - it.at > TTL) inp = null else if (it.wait > 0 && t - it.wait > 15000) inp = it.copy(wait = 0, err = "off") }; var ch = false
        grants.toMap().forEach { (a, g) -> if (g.till <= t || !known(a)) { grants.remove(a); if (ses == a) stop(false); say(a, "x"); ch = true } }
        access.toMap().forEach { (a, x) -> if (x.till <= t) { access.remove(a); if (ctl?.addr == a) ctl = null; ch = true } }
        if (ch) { rest(); c.rcSave() }; (ses ?: ctl?.addr)?.let { c.rcWay(it) }
    }
    /** Разговор закончился: управлять больше нечем. */
    fun over() { if (ses != null) stop(false); if (ctl != null) leave(); ask = null }
}
