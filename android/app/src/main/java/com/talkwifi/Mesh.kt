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
/** «Число переходов» для связи через интернет. */
const val WAN = 99
/** «Срок жизни» пакета, которым телефон просит отвечать через интернет, а не через соседей. */
const val NETTTL = 13
class Mesh(private val net: Net, private val main: Handler, private val contacts: () -> Map<String, Contact>) {
    val me: String = Ident.addr(Ident.pub())
    private val mePub: ByteArray = Ident.pub()
    var relay = true
    // связь через интернет: адрес -> до какого времени считаем контакт в сети
    var wan: Wan? = null
    private val wr = HashMap<String, Long>(); private val wrqAt = HashMap<String, Long>(); private val left = HashMap<String, Long>()
    var relayedBytes = 0L
    var onJson: (String, JSONObject) -> Unit = { _, _ -> }
    var onAudio: (String, ByteArray) -> Unit = { _, _ -> }
    var onChange: () -> Unit = {}
    var onTick: () -> Unit = {}
    var onHello: (String) -> Unit = {}                          // контакт только что появился в интернете или напомнил о себе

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
    /** Путь к контакту: рядом → через цепочку устройств → через интернет. */
    private fun raw(a: String): Route? = routes[a]?.takeIf { it.exp > now() }
    private fun near(a: String): Route? = raw(a)?.takeIf { it.hops <= 1 && it.via.startsWith("L:") } ?: if (netFirst(a)) null else raw(a)      // собеседник рядом по самому Wi-Fi — быстрее пути нет
    /** У телефона включён мобильный интернет (а Wi-Fi нет): до тех, кто сам в интернете, идём через него, а не через соседние телефоны. */
    var own: () -> Boolean = { false }
    private val pw = HashMap<String, Long>()                    // собеседник сам идёт к нам через интернет и просит отвечать так же
    fun inNet(a: String) = (wr[a] ?: 0L) > now() && wan?.up == true
    private fun netFirst(a: String) = inNet(a) && wan?.viaNear == false && (own() || (pw[a] ?: 0L) > now())
    private fun route(a: String): Route? = near(a) ?: (wr[a] ?: 0L).takeIf { it > now() && wan?.up == true }?.let { Route("W", if (wan?.viaNear == true) WAN - 1 else WAN, it) }
    private fun tx(r: Route, dst: String, b: ByteArray, bulk: Boolean = false) { if (r.via == "W") wan?.send(dst, b, bulk = bulk) else net.sendBin(r.via, b) }
    // ---- интернет ----
    private fun pidOf(b: ByteArray) = ByteBuffer.wrap(b, 34, 8).long
    private fun wrq(a: String) { val w = wan ?: return; if (!w.up) return; wrqAt[a] = now(); val p = pkt(1, 1, me, a, 0, ByteArray(0)); seen[pidOf(p)] = true; w.send(a, p) }
    /** Интернет появился или пропал. */
    fun onWan() { if (wan?.up == true) contacts().keys.toList().forEach { wrq(it) }; refresh() }
    fun bye() { wr.keys.toList().forEach { wan?.send(it, pkt(5, 1, me, it, 0, ByteArray(0))) }; wr.clear() }
    fun handleWan(a: String, b: ByteArray, live: Boolean) {
        if (b.size < 43 || hex(b, 2) != a || hex(b, 18) != me || seen.put(pidOf(b), true) != null) return
        val kind = b[0].toInt(); if (kind == 4) { openSealed(a, b.copyOfRange(43, b.size)); return }
        if (!live) return                                                          // лежало на узле, пока нас не было: устарело
        val t = now(); if (kind == 5) { wr.remove(a); left[a] = t; refresh(); return }
        if (t - (left[a] ?: 0L) < 1500) { if (kind == 1) main.postDelayed({ wrq(a) }, 1600); return }      // запоздалое по второму узлу не должно «оживить» ушедшего
        val fresh = !wr.containsKey(a); wr[a] = t + 75000
        if (kind == 3) { if (b[1].toInt() == NETTTL) pw[a] = t + 20000 else pw.remove(a) }
        when (kind) { 1 -> { onHello(a); wan?.send(a, pkt(2, 1, me, a, 0, ByteArray(0))); if (fresh) pump(a) }; 2 -> pump(a); 3 -> data(a, b.copyOfRange(43, b.size)) }
        refresh()
    }
    /** Через чьё соединение идём к человеку по цепочке. */
    fun via(a: String): String? = near(a)?.via
    fun hops(a: String): Int? = route(a)?.hops

    private fun pkt(kind: Int, ttl: Int, src: String, dst: String, hops: Int, payload: ByteArray): ByteArray {
        val b = ByteArray(43 + payload.size)
        b[0] = kind.toByte(); b[1] = ttl.toByte()
        unhex(src).copyInto(b, 2); unhex(dst).copyInto(b, 18)
        ByteBuffer.wrap(b, 34, 8).putLong(rnd.nextLong()); b[42] = hops.toByte()
        payload.copyInto(b, 43)
        return b
    }
    fun canRelay(sz: Int): Boolean {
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
            val r = raw(a); val st = sess[a]; val alive = (wr[a] ?: 0L) > t; if (!alive) wr.remove(a)
            if (t - (wrqAt[a] ?: 0L) > (if (alive) 30000 else 90000)) wrq(a)
            val stale = r == null || (r.exp != Long.MAX_VALUE && r.exp - t < 60000)
            if (stale && t - (probeAt[a] ?: 0) > 15000) { probeAt[a] = t; sendRq(a) }
            if (route(a) != null && st?.authed != true) pump(a)
        }
        carried.entries.removeAll { it.value.exp < t }
        carried.entries.toList().forEach { (k, c) ->
            val dst = hex(c.b, 18)
            if (raw(dst) != null) { forward(c.b, dst, c.b[1].toInt() and 0xff, c.b[42].toInt() and 0xff); carried.remove(k) }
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
    /** Связь рядом пропала — сразу ищем другой путь. */
    fun onLinkDown(id: String) { val l = routes.filter { it.value.via == id }.keys.toList(); routes.keys.removeAll(l.toSet()); l.filter { contacts().containsKey(it) }.forEach { sendRq(it); wrq(it); pump(it) }; refresh() }
    /** «Обновить связь»: забыть выученные пути, сбросить паузы между запросами и сразу заново искать всех контактов. */
    fun refreshAll() {
        routes.entries.removeAll { it.value.exp != Long.MAX_VALUE }
        rqAt.clear(); probeAt.clear(); onWan()
        contacts().keys.forEach { a -> val st = sess[a]; if (st != null && !st.authed) sess.remove(a) }   // незавершённую проверку начнём заново
        contacts().keys.forEach { pump(it) }
        refresh()
    }
    fun forget(a: String) { wr.remove(a); wrqAt.remove(a); sess.remove(a); pending.remove(a); until.remove(a); refresh() }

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
            1 -> if (dst == me) { if (contacts().containsKey(src)) raw(src)?.let { net.sendBin(it.via, pkt(2, 12, me, src, 0, ByteArray(0))) } }   // отвечаем только контактам
                 else if (ttl > 1 && canRelay(b.size)) neighbors().filter { it != from }.forEach { net.sendBin(it, b.copyOf().also { c -> c[1] = (ttl - 1).toByte(); c[42] = (hops + 1).toByte() }) }
            2 -> if (dst == me) { pump(src); refresh() } else forward(b, dst, ttl, hops)
            3 -> if (dst == me) data(src, b.copyOfRange(43, b.size)) else forward(b, dst, ttl, hops)
            4 -> if (dst == me) openSealed(src, b.copyOfRange(43, b.size)) else relayOrCarry(b, dst, ttl, hops, from, pid)
            6 -> if (dst == me && b.size == 59) { val x = hex(b, 43); if (routes[x]?.let { it.via == from && it.exp != Long.MAX_VALUE } == true) { routes.remove(x); sendRq(x); wrq(x); refresh() } } else forward(b, dst, ttl, hops)      // сосед больше не знает дороги: не ждать, пока путь устареет сам
        }
    }
    private val lost = HashMap<String, Long>()
    private fun forward(b: ByteArray, dst: String, ttl: Int, hops: Int) {
        if (ttl <= 1 || !canRelay(b.size)) return
        val r = raw(dst) ?: run { if (b[0].toInt() == 3) { val src = hex(b, 2); if (now() - (lost[src + dst] ?: 0L) > 2000) { if (lost.size > 200) lost.clear(); lost[src + dst] = now(); raw(src)?.let { net.sendBin(it.via, pkt(6, 12, me, src, 0, unhex(dst))) } } }; return }
        net.sendBin(r.via, b.copyOf().also { it[1] = (ttl - 1).toByte(); it[42] = (hops + 1).toByte() })
    }
    /** Чужое запечатанное сообщение: есть путь — передаём дальше, нет — носим с собой и отдаём, когда получатель или путь к нему появится. */
    private fun relayOrCarry(b: ByteArray, dst: String, ttl: Int, hops: Int, from: String, pid: Long) {
        if (!relay || ttl <= 1) return
        val r = raw(dst)
        if (r != null && r.via != from) { forward(b, dst, ttl, hops); return }
        if (carried.size >= 100) carried.remove(carried.keys.first())
        carried[pid] = Carried(b.copyOf(), now() + 24 * 3600 * 1000L)
    }
    private fun openSealed(src: String, payload: ByteArray) {
        val c = contacts()[src] ?: return                      // от незнакомых адресов ничего не принимаем
        val j = Sealed.open(payload, c.pub) ?: return           // подпись не сошлась или повреждено
        if (j.optString("t") !in listOf("chat", "gm", "g", "ack", "fo", "fn", "fx", "cd", "rd")) return
        onJson(src, j)
    }
    /** Отправить запечатанное сообщение: есть путь — по нему, нет — всем соседям (они понесут дальше). */
    fun sendSealed(dst: String, payload: ByteArray) {
        val p = pkt(4, 30, me, dst, 0, payload); seen[ByteBuffer.wrap(p, 34, 8).long] = true
        val r = near(dst)
        if (r != null) net.sendBin(r.via, p) else neighbors().forEach { net.sendBin(it, p) }
        if (r == null || r.exp != Long.MAX_VALUE) wan?.send(dst, p, keep = true)      // и через интернет: узел сохранит, если получателя пока нет; повтор он отбросит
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
                        'B' -> if (st.authed) { var i = 1; while (i + 2 <= plain.size) { val n = ((plain[i].toInt() and 255) shl 8) or (plain[i + 1].toInt() and 255); i += 2; if (n == 0 || i + n > plain.size) break; onAudio(src, plain.copyOfRange(i, i + n)); i += n } }      // два кусочка голоса сразу: через сервер так вдвое меньше пакетов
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
    private fun sendData(dst: String, payload: ByteArray, bulk: Boolean = false): Boolean {
        val r = route(dst) ?: return false
        tx(r, dst, pkt(3, if (r.via == "W" && own()) NETTTL else 12, me, dst, 0, payload), bulk); return true
    }
    private fun sendHk(dst: String, st: Sess) { st.hkSent = true; sendData(dst, byteArrayOf(0) + Base64.decode(st.s.publicKey(), Base64.NO_WRAP)) }
    private fun sendEnc(dst: String, st: Sess, plain: ByteArray, bulk: Boolean = false) { sendData(dst, byteArrayOf(1) + st.s.encrypt(plain), bulk) }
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
        if (route(dst) == null) { sendRq(dst); if (now() - (wrqAt[dst] ?: 0L) > 5000) wrq(dst); return }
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
        if (st != null && st.authed && route(dst) != null) { sendEnc(dst, st, plain, j.optString("t").let { it == "fc" || it == "ar" && j.optString("k") == "m" }); return }
        if (j.optString("t") in listOf("chat", "wipe")) { pending.getOrPut(dst) { ArrayDeque() }.let { if (it.size < 50) it.add(plain) }; until[dst] = now() + 90000 }
        pump(dst)
    }
    var tun: Tun? = null
    /** Разрешён ли голос через сервер, когда прямого пути нет (настройка). Он зашифрован для собеседника: сервер его услышать не может. */
    var srv: () -> Boolean = { false }
    private val duo = HashMap<String, ByteArray>()
    /** Голос — напрямую, по цепочке устройств рядом, через прямой канал соседа с интернетом (tun), а если ничего этого нет — через сервер. */
    fun sendAudio(dst: String, frame: ByteArray) {
        val st = sess[dst] ?: return
        if (!st.authed) return; val plain = byteArrayOf('A'.code.toByte()) + frame
        if (near(dst) != null) sendEnc(dst, st, plain, true) else tun?.let { if (it.on(dst)) it.send(dst, pkt(3, 1, me, dst, 0, byteArrayOf(1) + st.s.encrypt(plain))) else if (srv() && inNet(dst)) {
            val a = duo.remove(dst); if (a == null) duo[dst] = frame else sendEnc(dst, st, byteArrayOf('B'.code.toByte()) + part(a) + part(frame), true) } }
    }
    private fun part(f: ByteArray) = byteArrayOf((f.size shr 8).toByte(), f.size.toByte()) + f
    /** Через кого идёт связь рядом (для защиты от очереди в медленном Bluetooth). */
    fun first(a: String): String? = near(a)?.via
    /** Сервера сейчас нет, а канал через соседа есть: сигналы (например, «отбой») идут по нему. */
    fun tunJson(dst: String, j: JSONObject): Boolean {
        val st = sess[dst] ?: return false; val u = tun ?: return false; if (!st.authed || !u.on(dst)) return false
        u.send(dst, pkt(3, 1, me, dst, 0, byteArrayOf(1) + st.s.encrypt(byteArrayOf('J'.code.toByte()) + j.toString().toByteArray()))); return true
    }
    fun handleTun(a: String, b: ByteArray) {
        if (b.size < 43 || b[0].toInt() != 3 || hex(b, 2) != a || hex(b, 18) != me || seen.put(pidOf(b), true) != null) return
        data(a, b.copyOfRange(43, b.size))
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
