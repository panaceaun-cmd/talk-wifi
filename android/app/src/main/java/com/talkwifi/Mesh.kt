package com.talkwifi

import android.os.Handler
import android.util.Base64
import org.json.JSONObject
import java.nio.ByteBuffer
import java.security.SecureRandom

/**
 * Сеть ретрансляции: каждый телефон передаёт чужие зашифрованные пакеты дальше, поэтому связь идёт через цепочку телефонов.
 * - Маршруты ищутся по запросу (RQ/RP) и только для контактов.
 * - Между двумя контактами работает своё сквозное шифрование (ECDH + AES-GCM) и проверка подлинности подписью ключа-«паспорта».
 *   Телефоны-ретрансляторы видят только адреса (хэш ключа), размер и время пакетов, но не содержимое.
 * Все методы вызываются в главном потоке.
 */
class Mesh(private val net: Net, private val main: Handler, private val contacts: () -> Map<String, Contact>) {
    val me: String = Ident.addr(Ident.pub())
    private val mePub: ByteArray = Ident.pub()
    var relay = true
    var relayedBytes = 0L
    var onJson: (String, JSONObject) -> Unit = { _, _ -> }
    var onAudio: (String, ByteArray) -> Unit = { _, _ -> }
    var onChange: () -> Unit = {}
    var onTick: () -> Unit = {}

    private class Route(val via: String, val hops: Int, val exp: Long)
    private class Sess(val s: Secure) { var authed = false; var idSent = false; var hkSent = false }
    private val routes = HashMap<String, Route>()
    private val seen = object : LinkedHashMap<Long, Boolean>(512, 0.75f, false) {
        override fun removeEldestEntry(e: MutableMap.MutableEntry<Long, Boolean>?) = size > 4000
    }
    private val sess = HashMap<String, Sess>()
    private val pending = HashMap<String, ArrayDeque<ByteArray>>()
    private val until = HashMap<String, Long>()
    private val rqAt = HashMap<String, Long>()
    private val probeAt = HashMap<String, Long>()
    private class Carried(val b: ByteArray, val exp: Long)
    private val carried = LinkedHashMap<Long, Carried>()        // запечатанные сообщения для тех, кого пока нет в сети (до 24 ч, до 100 шт.)
    private val rnd = SecureRandom()
    private var wStart = 0L
    private var wCnt = 0

    private fun now() = System.currentTimeMillis()
    private fun hex(b: ByteArray, off: Int) = (off until off + 16).joinToString("") { "%02x".format(b[it]) }
    private fun unhex(s: String) = ByteArray(16) { s.substring(it * 2, it * 2 + 2).toInt(16).toByte() }
    private fun b64(b: ByteArray) = Base64.encodeToString(b, Base64.NO_WRAP)
    private fun neighbors() = net.connected.filter { !it.startsWith("m:") }
    private fun route(a: String): Route? = routes[a]?.takeIf { it.exp > now() }
    fun hops(a: String): Int? = route(a)?.hops

    private fun pkt(kind: Int, ttl: Int, src: String, dst: String, hops: Int, payload: ByteArray): ByteArray {
        val b = ByteArray(43 + payload.size)
        b[0] = kind.toByte(); b[1] = ttl.toByte()
        unhex(src).copyInto(b, 2); unhex(dst).copyInto(b, 18)
        ByteBuffer.wrap(b, 34, 8).putLong(rnd.nextLong()); b[42] = hops.toByte()
        payload.copyInto(b, 43)
        return b
    }
    private fun canRelay(sz: Int): Boolean {
        if (!relay) return false
        val n = now(); if (n - wStart > 1000) { wStart = n; wCnt = 0 }
        if (++wCnt > 400) return false                         // защита от перегрузки
        relayedBytes += sz; return true
    }

    // ---- события связи ----
    fun start() { main.postDelayed(loop, 3000) }
    fun stop() { main.removeCallbacks(loop) }
    private val loop = object : Runnable { override fun run() { tick(); main.postDelayed(this, 3000) } }
    private fun tick() {
        val t = now()
        until.entries.removeAll { it.value < t }
        pending.keys.toList().forEach { if (until[it] == null) pending.remove(it) else pump(it) }
        // Сами ищем контактов: нет маршрута или он скоро устареет — раз в 15 секунд спрашиваем сеть; путь есть, но проверка не завершена — продолжаем.
        contacts().keys.forEach { a ->
            val r = route(a); val st = sess[a]
            val stale = r == null || (r.exp != Long.MAX_VALUE && r.exp - t < 60000)
            if (stale && t - (probeAt[a] ?: 0) > 15000) { probeAt[a] = t; sendRq(a) }
            if (r != null && st?.authed != true) pump(a)
        }
        carried.entries.removeAll { it.value.exp < t }
        carried.entries.toList().forEach { (k, c) ->
            val dst = hex(c.b, 18)
            if (route(dst) != null) { forward(c.b, dst, c.b[1].toInt() and 0xff, c.b[42].toInt() and 0xff); carried.remove(k) }
        }
        refresh(); onTick()
    }
    fun onLink(id: String, pub: ByteArray) {
        val a = Ident.addr(pub); routes[a] = Route(id, 1, Long.MAX_VALUE); pump(a)
        val t = now()
        carried.values.toList().forEach { c ->
            if (c.exp > t && canRelay(c.b.size)) net.sendBin(id, c.b.copyOf().also { it[1] = ((it[1].toInt() and 0xff) - 1).coerceAtLeast(1).toByte(); it[42] = ((it[42].toInt() and 0xff) + 1).coerceAtMost(255).toByte() })
        }
        refresh()
    }
    fun onLinkDown(id: String) { routes.entries.removeAll { it.value.via == id }; refresh() }
    /** «Обновить связь»: забыть выученные пути, сбросить паузы между запросами и сразу заново искать всех контактов. */
    fun refreshAll() {
        routes.entries.removeAll { it.value.exp != Long.MAX_VALUE }
        rqAt.clear(); probeAt.clear()
        contacts().keys.forEach { a -> val st = sess[a]; if (st != null && !st.authed) sess.remove(a) }   // незавершённую проверку начнём заново
        contacts().keys.forEach { pump(it) }
        refresh()
    }
    fun forget(a: String) { sess.remove(a); pending.remove(a); until.remove(a); refresh() }

    // ---- приём ----
    fun handle(from: String, b: ByteArray) {
        if (b.size < 43) return
        val kind = b[0].toInt() and 0xff; val ttl = b[1].toInt() and 0xff
        val src = hex(b, 2); val dst = hex(b, 18)
        val pid = ByteBuffer.wrap(b, 34, 8).long; val hops = b[42].toInt() and 0xff
        if (seen.put(pid, true) != null || src == me) return
        val old = routes[src]
        if (old == null || (old.exp != Long.MAX_VALUE && (old.exp < now() || hops + 1 <= old.hops))) routes[src] = Route(from, hops + 1, now() + 120000)
        when (kind) {
            1 -> if (dst == me) { if (contacts().containsKey(src)) route(src)?.let { net.sendBin(it.via, pkt(2, 12, me, src, 0, ByteArray(0))) } }   // отвечаем только контактам
                 else if (ttl > 1 && canRelay(b.size)) neighbors().filter { it != from }.forEach { net.sendBin(it, b.copyOf().also { c -> c[1] = (ttl - 1).toByte(); c[42] = (hops + 1).toByte() }) }
            2 -> if (dst == me) { pump(src); refresh() } else forward(b, dst, ttl, hops)
            3 -> if (dst == me) data(src, b.copyOfRange(43, b.size)) else forward(b, dst, ttl, hops)
            4 -> if (dst == me) openSealed(src, b.copyOfRange(43, b.size)) else relayOrCarry(b, dst, ttl, hops, from, pid)
        }
    }
    private fun forward(b: ByteArray, dst: String, ttl: Int, hops: Int) {
        if (ttl <= 1 || !canRelay(b.size)) return
        val r = route(dst) ?: return
        net.sendBin(r.via, b.copyOf().also { it[1] = (ttl - 1).toByte(); it[42] = (hops + 1).toByte() })
    }
    /** Чужое запечатанное сообщение: есть путь — передаём дальше, нет — носим с собой и отдаём, когда получатель или путь к нему появится. */
    private fun relayOrCarry(b: ByteArray, dst: String, ttl: Int, hops: Int, from: String, pid: Long) {
        if (!relay || ttl <= 1) return
        val r = route(dst)
        if (r != null && r.via != from) { forward(b, dst, ttl, hops); return }
        if (carried.size >= 100) carried.remove(carried.keys.first())
        carried[pid] = Carried(b.copyOf(), now() + 24 * 3600 * 1000L)
    }
    private fun openSealed(src: String, payload: ByteArray) {
        val c = contacts()[src] ?: return                      // от незнакомых адресов ничего не принимаем
        val j = Sealed.open(payload, c.pub) ?: return           // подпись не сошлась или повреждено
        if (j.optString("t") !in listOf("chat", "gm", "g", "ack")) return
        onJson(src, j)
    }
    /** Отправить запечатанное сообщение: есть путь — по нему, нет — всем соседям (они понесут дальше). */
    fun sendSealed(dst: String, payload: ByteArray) {
        val p = pkt(4, 30, me, dst, 0, payload); seen[ByteBuffer.wrap(p, 34, 8).long] = true
        val r = route(dst)
        if (r != null) net.sendBin(r.via, p) else neighbors().forEach { net.sendBin(it, p) }
    }
    private fun data(src: String, p: ByteArray) {
        val c = contacts()[src] ?: return                       // от незнакомых адресов ничего не принимаем
        if (p.isEmpty()) return
        try {
            when (p[0].toInt()) {
                0 -> {                                          // обмен временными ключами
                    val pk = b64(p.copyOfRange(1, p.size)); var st = sess[src]
                    if (st != null && st.s.peerEph == pk) { if (!st.authed) { sendHk(src, st); sendId(src, st) }; return }   // повторяет ключ — значит, наш ответ потерялся
                    if (st == null || st.s.ready) { st = Sess(Secure()); sess[src] = st }
                    if (!st.hkSent) sendHk(src, st)
                    st.s.accept(pk); st.authed = false; st.idSent = false
                    sendId(src, st)
                }
                1 -> {
                    val st = sess[src] ?: return; if (!st.s.ready) return
                    val plain = st.s.decrypt(p.copyOfRange(1, p.size)); if (plain.isEmpty()) return
                    when (plain[0].toInt().toChar()) {
                        'J' -> { val j = JSONObject(String(plain, 1, plain.size - 1))
                            if (j.getString("t") == "id") { if (!st.authed) authId(src, c, st, j) else if (!j.has("re")) sendId(src, st, true) }   // мы уже проверили его, а он нас ещё нет: повторяем
                            else if (st.authed) onJson(src, j) }
                        'A' -> if (st.authed) onAudio(src, plain.copyOfRange(1, plain.size))
                    }
                }
            }
        } catch (e: Exception) { }
    }
    private fun authId(src: String, c: Contact, st: Sess, j: JSONObject) {
        val pub = Base64.decode(j.getString("k"), Base64.NO_WRAP); val sig = Base64.decode(j.getString("sig"), Base64.NO_WRAP)
        if (pub.size > 200 || Ident.addr(pub) != src || b64(pub) != c.pub || !Ident.verify(pub, st.s.verifyData(), sig)) return   // подмена
        st.authed = true; pump(src); refresh()
    }

    // ---- отправка ----
    private fun sendData(dst: String, payload: ByteArray): Boolean {
        val r = route(dst) ?: return false
        net.sendBin(r.via, pkt(3, 12, me, dst, 0, payload)); return true
    }
    private fun sendHk(dst: String, st: Sess) { st.hkSent = true; sendData(dst, byteArrayOf(0) + Base64.decode(st.s.publicKey(), Base64.NO_WRAP)) }
    private fun sendEnc(dst: String, st: Sess, plain: ByteArray) { sendData(dst, byteArrayOf(1) + st.s.encrypt(plain)) }
    private fun sendId(dst: String, st: Sess, re: Boolean = false) {
        st.idSent = true
        val j = JSONObject().put("t", "id").put("k", b64(mePub)).put("sig", b64(Ident.sign(st.s.signData()))); if (re) j.put("re", 1)
        sendEnc(dst, st, byteArrayOf('J'.code.toByte()) + j.toString().toByteArray())
    }
    private fun sendRq(dst: String) {
        val t = now(); if (t - (rqAt[dst] ?: 0) < 3000) return
        rqAt[dst] = t
        val p = pkt(1, 10, me, dst, 0, ByteArray(0)); seen[ByteBuffer.wrap(p, 34, 8).long] = true
        neighbors().forEach { net.sendBin(it, p) }
    }
    /** Продвигает связь с контактом: найти маршрут → обменяться ключами → проверить подпись → отправить накопленное. */
    fun pump(dst: String) {
        if (!contacts().containsKey(dst)) return
        if (net.linkAddr.any { it.value == dst && it.key in net.connected }) return      // подключены напрямую — сеть не нужна
        if (route(dst) == null) { sendRq(dst); return }
        var st = sess[dst]; if (st == null) { st = Sess(Secure()); sess[dst] = st }
        if (!st.s.ready) { sendHk(dst, st); return }
        if (!st.authed) sendId(dst, st)
        if (st.authed) pending.remove(dst)?.forEach { sendEnc(dst, st, it) }
    }
    /** Сообщения чата и команда удаления ждут до 90 секунд, пока найдётся путь; остальное (звонки) не копится. */
    fun sendJson(dst: String, j: JSONObject) {
        if (!contacts().containsKey(dst)) return
        val plain = byteArrayOf('J'.code.toByte()) + j.toString().toByteArray()
        val st = sess[dst]
        if (st != null && st.authed && route(dst) != null) { sendEnc(dst, st, plain); return }
        if (j.optString("t") in listOf("chat", "wipe")) { pending.getOrPut(dst) { ArrayDeque() }.let { if (it.size < 50) it.add(plain) }; until[dst] = now() + 90000 }
        pump(dst)
    }
    fun sendAudio(dst: String, frame: ByteArray) {
        val st = sess[dst] ?: return
        if (st.authed && route(dst) != null) sendEnc(dst, st, byteArrayOf('A'.code.toByte()) + frame)
    }

    /** Показать контактов, до которых есть защищённый путь, в общем списке устройств как «m:адрес». */
    fun refresh() {
        val want = contacts().keys.filter { a -> sess[a]?.authed == true && route(a) != null && net.linkAddr.none { it.value == a && it.key in net.connected } }.toSet()
        net.connected.removeAll { it.startsWith("m:") && it.removePrefix("m:") !in want }
        net.names.keys.removeAll { it.startsWith("m:") && it.removePrefix("m:") !in want }
        want.forEach { a -> net.connected.add("m:$a"); net.names["m:$a"] = contacts()[a]?.name ?: "?" }
        onChange()
    }
}
