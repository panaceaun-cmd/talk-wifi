package com.talkwifi

import org.json.JSONObject

/**
 * Голос через телефон соседа. Своего интернета нет — сосед с интернетом сам соединяется с собеседником НАПРЯМУЮ (WebRTC DataChannel) и передаёт
 * по этому каналу наши пакеты. Сервер участвует только в знакомстве (сигналы tv). Пакеты зашифрованы для собеседника, сосед их прочитать не может.
 * Соответствует tun.js (там же описание сообщений tv и gv). Всё — в главном потоке.
 */
class Tun(private val me: String, private val host: Host) {
    interface Host {
        fun gate(): String?                                      // "me" (свой интернет) | связь с соседом | null
        fun near(id: String, o: JSONObject)
        fun far(a: String, o: JSONObject)
        fun pipe(x: String, k: String, o: JSONObject?, d: String?)   // свой канал: o — открыть, s — сигнал, d — пакет, x — закрыть
        fun recv(a: String, b: ByteArray)
        fun may(n: Int): Boolean
        fun changed()
    }
    private class End(val x: String, val ag: String?, var need: Long) { var on = false; val at = System.currentTimeMillis() }
    private class Hop(val down: String, val up: String) { var at = System.currentTimeMillis() }
    private class Stray(val a: String, val x: String, val o: JSONObject)
    private val ends = java.util.concurrent.ConcurrentHashMap<String, End>(); private val byX = HashMap<String, String>(); private val hops = HashMap<String, Hop>(); private val stray = ArrayList<Stray>()
    private fun now() = System.currentTimeMillis()
    val busy get() = hops.size
    fun on(a: String) = ends[a]?.on == true
    /** Разговор с этим человеком идёт голосом через интернет: держать канал. Вызывается раз в секунду обеими сторонами. */
    fun need(a: String) {
        val t = now(); val e = ends[a]
        if (e != null) { e.need = t; if (e.on || t - e.at < (if (e.x.isNotEmpty()) 11000 else 2000)) return }
        if (me < a) start(a) else { drop(a); ends[a] = End("", null, t); host.far(a, JSONObject().put("t", "tv").put("q", 1)) }
    }
    fun send(a: String, b: ByteArray) { val e = ends[a] ?: return; if (e.on) ag(e.x, e.ag, "d", null, b64(b)) }
    private fun start(a: String) {
        drop(a); val g = host.gate(); val x = if (g == null) "" else ByteArray(8).also { java.security.SecureRandom().nextBytes(it) }.joinToString("") { "%02x".format(it) }
        ends[a] = End(x, g, now()); if (x.isEmpty()) return
        byX[x] = a; ag(x, g, "o")
    }
    private fun drop(a: String) { val e = ends.remove(a) ?: return; if (e.x.isNotEmpty()) { byX.remove(e.x); ag(e.x, e.ag, "x") }; if (e.on) host.changed() }
    private fun gv(x: String, k: String, o: JSONObject?, d: String?) = JSONObject().put("t", "gv").put("i", x).put("k", k).apply { if (o != null) put("o", o); if (d != null) put("d", d) }
    /** Команда тому, кто держит сам канал: себе или соседу. */
    private fun ag(x: String, who: String?, k: String, o: JSONObject? = null, d: String? = null) { if (who == "me") host.pipe(x, k, o, d) else if (who != null) host.near(who, gv(x, k, o, d)) }
    /** Событие от канала: своего (from = "me") или соседского. k: s — сигнал собеседнику, u — готов, d — пакет, x — конец. */
    fun up(x: String, k: String, o: JSONObject?, d: String?, from: String) {
        hops[x]?.let { h -> if (h.up != from) return; h.at = now(); if (d != null && !host.may(d.length)) return; host.near(h.down, gv(x, k, o, d)); if (k == "x") hops.remove(x); return }
        val a = byX[x] ?: return; val e = ends[a] ?: return; if (e.ag != from) return
        when (k) {
            "s" -> host.far(a, JSONObject().put("t", "tv").put("x", x).put("o", o))
            "u" -> { e.on = true; host.changed() }
            "d" -> host.recv(a, unb64(d!!))
            "x" -> { byX.remove(x); ends[a] = End("", null, e.need); if (e.on) host.changed() }
        }
    }
    /** gv от соседа. */
    fun nearMsg(id: String, m: JSONObject) {
        val x = m.optString("i"); val k = m.optString("k"); val o = m.optJSONObject("o"); val d = if (m.has("d")) m.optString("d") else null
        if (!ID.matches(x) || k !in KINDS || (k == "s" && o == null) || (k == "d" && (d == null || d.length > 4000))) return
        val oo = if (k == "s") o else null; val dd = if (k == "d") d else null; var h = hops[x]
        if (h == null && x !in byX && (k == "o" || (k == "s" && o!!.optString("t") == "po"))) {                 // сосед просит соединить его с собеседником
            val u = host.gate(); if (u == null || u == id || !host.may(0) || hops.values.count { it.down == id } >= 8) { host.near(id, gv(x, "x", null, null)); return }
            h = Hop(id, u); hops[x] = h
        }
        if (h != null && h.down == id) { h.at = now(); if (dd != null && !host.may(dd.length)) return; ag(x, h.up, k, oo, dd); if (k == "x") hops.remove(x) } else up(x, k, oo, dd, id)
    }
    /** tv от собеседника. */
    fun farMsg(a: String, m: JSONObject) {
        val e = ends[a]
        if (m.has("q")) { if (me < a && !(e != null && (e.on || now() - e.at < 6000))) start(a); return }
        val x = m.optString("x"); val o = m.optJSONObject("o") ?: return; if (!ID.matches(x)) return
        if (o.optString("t") == "po") {
            if (x in byX || x in hops || me < a) return; val g = host.gate(); val need = e?.need ?: now(); drop(a); if (g == null) return
            ends[a] = End(x, g, need); byX[x] = a; ag(x, g, "s", o)
            val l = stray.filter { it.x == x && it.a == a }; stray.clear(); l.forEach { ag(x, g, "s", it.o) }; return
        }
        if (e != null && e.x == x) ag(x, e.ag, "s", o) else if (o.optString("t") == "pi") { stray.add(Stray(a, x, o)); if (stray.size > 40) stray.removeAt(0) }      // адрес обогнал предложение
    }
    /** Сосед отключился: каналы через него кончились, новые проложим через другого. */
    fun down(id: String) {
        hops.toMap().forEach { (x, h) -> if (h.down == id) { ag(x, h.up, "x"); hops.remove(x) } else if (h.up == id) { hops.remove(x); host.near(h.down, gv(x, "x", null, null)) } }
        ends.values.toList().forEach { if (it.ag == id) up(it.x, "x", null, null, id) }
    }
    fun tick() {
        val t = now(); ends.toMap().forEach { (a, e) -> if (t - e.need > 15000) drop(a) }
        hops.toMap().forEach { (x, h) -> if (t - h.at > 60000) { ag(x, h.up, "x"); host.near(h.down, gv(x, "x", null, null)); hops.remove(x) } }
    }
    fun stop() { ends.keys.toList().forEach { drop(it) }; hops.toMap().forEach { (x, h) -> ag(x, h.up, "x") }; hops.clear() }
    private fun b64(b: ByteArray) = android.util.Base64.encodeToString(b, android.util.Base64.NO_WRAP)
    private fun unb64(s: String) = android.util.Base64.decode(s, android.util.Base64.NO_WRAP)
    private companion object { val ID = Regex("[0-9a-f]{16}"); val KINDS = setOf("o", "s", "u", "d", "x") }
}
