package com.talkwifi

import android.os.Handler
import android.util.Base64
import java.io.BufferedInputStream
import java.io.DataInputStream
import java.net.InetSocketAddress
import java.net.Socket
import java.security.KeyFactory
import java.security.MessageDigest
import java.security.SecureRandom
import java.security.spec.X509EncodedKeySpec
import java.util.concurrent.ConcurrentHashMap
import java.util.concurrent.LinkedBlockingQueue
import java.util.concurrent.TimeUnit
import java.util.concurrent.atomic.AtomicInteger
import javax.crypto.Cipher
import javax.crypto.KeyAgreement
import javax.crypto.Mac
import javax.crypto.spec.GCMParameterSpec
import javax.crypto.spec.SecretKeySpec
import javax.net.ssl.SSLSocket
import javax.net.ssl.SSLSocketFactory

/** Узел связи: настоящий или «через соседа». */
interface Node {
    val up: Boolean; val live: Boolean
    fun start(); fun stop(); fun kick(); fun setTopics(want: Set<String>)
    /** n — номер узла у соседа, где этого человека слышно (−1 — все). */
    fun publish(topic: String, b: ByteArray, keep: Boolean, n: Int = -1): Boolean
}

/** WebSocket поверх готового соединения — для своего сервера (Cloudflare). Снаружи обычные потоки. */
private class WsIn(private val s: Socket, private val i: java.io.InputStream, private val pong: (ByteArray) -> Unit) : java.io.InputStream() {
    private var left = 0
    private fun b(): Int { val x = i.read(); if (x < 0) throw java.io.EOFException(); return x }
    /** Первый байт кадра ждём обычное время (может ничего и не прийти), остальные — дольше: рвать кадр посередине нельзя. */
    private fun next(): Boolean {
        while (left == 0) {
            val h = i.read(); if (h < 0) return false
            val old = s.soTimeout; s.soTimeout = 15000
            try {
                var n = b().toLong(); if (n == 126L) n = (b().toLong() shl 8) or b().toLong() else if (n == 127L) { n = 0; repeat(8) { n = (n shl 8) or b().toLong() } }
                if (n > 210 * 1024) return false
                when (h and 15) { 8 -> return false; 0, 1, 2 -> left = n.toInt(); else -> { val d = ByteArray(n.toInt()) { b().toByte() }; if (h and 15 == 9) pong(d) } }
            } finally { s.soTimeout = old }
        }
        return true
    }
    override fun read(): Int { if (!next()) return -1; val x = b(); left--; return x }
    override fun read(d: ByteArray, o: Int, l: Int): Int { if (l == 0) return 0; if (!next()) return -1; val n = i.read(d, o, minOf(l, left)); if (n < 0) return -1; left -= n; return n }
}
private class WsOut(private val o: java.io.OutputStream) : java.io.OutputStream() {
    private val rnd = SecureRandom()
    override fun write(b: Int) = write(byteArrayOf(b.toByte()))
    override fun write(b: ByteArray, off: Int, len: Int) = frame(2, b.copyOfRange(off, off + len))
    @Synchronized fun frame(op: Int, d: ByteArray) {
        val m = ByteArray(4).also { rnd.nextBytes(it) }; val n = d.size; val x = java.io.ByteArrayOutputStream(n + 14); x.write(128 or op)
        if (n < 126) x.write(128 or n) else if (n < 65536) { x.write(254); x.write(n shr 8); x.write(n) } else { x.write(255); repeat(4) { x.write(0) }; for (k in 3 downTo 0) x.write(n shr (8 * k)) }
        x.write(m); for (k in d.indices) x.write(d[k].toInt() xor m[k and 3].toInt()); o.write(x.toByteArray())
    }
    override fun flush() = o.flush()
}

/**
 * Связь через интернет. Своего сервера нет: зашифрованные пакеты передают общедоступные узлы MQTT (по TLS). Соответствует wan.js в Windows.
 * Узел видит только случайные на вид адреса ящиков, размер и время: содержимое и ники закрыты дважды (ключ пары контактов + сеанс или «конверт»).
 * Методы вызываются в главном потоке, события приходят в него же.
 */
class Wan(private val main: Handler, private val me: String, clientId: String, private val contacts: () -> Map<String, Contact>) {
    companion object {
        var servers = listOf("wss:talk-wifi.panacea-universal.workers.dev:443", "tls:broker.hivemq.com:8883", "tls:broker.emqx.io:8883")       // по надёжности: голос и файлы идут через первый живой
        fun inboxOf(a: String) = "tw1/i/" + hex(MessageDigest.getInstance("SHA-256").digest("tw-inbox|$a".toByteArray())).take(40)
        private fun hex(b: ByteArray) = b.joinToString("") { "%02x".format(it) }
        private fun hmac(k: ByteArray, d: ByteArray) = Mac.getInstance("HmacSHA256").apply { init(SecretKeySpec(k, "HmacSHA256")) }.doFinal(d)
    }
    var onPacket: (String, ByteArray, Boolean) -> Unit = { _, _, _ -> }          // адрес, пакет, свежий ли
    var onRequest: (ByteArray) -> Unit = {}
    var onState: () -> Unit = {}
    var onIce: (org.json.JSONObject) -> Unit = {}               // пропуск к ретранслятору видео от своего сервера
    private class Pair2(val ek: String, val key: SecretKeySpec, val out: String, val inn: String)
    private val pairs = HashMap<String, Pair2>()
    private val byTopic = HashMap<String, String>()
    private val last = HashMap<String, HashMap<Node, Long>>()
    private val rnd = SecureRandom()
    private val inbox = inboxOf(me)
    private val nodes = servers.map { Mqtt(it, clientId) }
    val near = Near()
    private val list: List<Node> = nodes + near
    var number = ""                                             // ящик моего номера телефона
    var guest: Set<String> = emptySet()                         // ящики соседей, у которых своего интернета нет
    var onNumber: (ByteArray) -> Unit = {}
    var onGuest: (String, ByteArray, Boolean, Int) -> Unit = { _, _, _, _ -> }
    /** Есть ли свой интернет; иначе — через соседа. */
    val direct get() = nodes.any { it.live }
    val viaNear get() = !direct && near.up
    private fun state() { near.check(); onState() }

    /** «Узел» через соседа: у нас интернета нет, а у него есть. Он передаёт наши запечатанные пакеты, прочитать их не может. */
    inner class Near : Node {
        private var id: String? = null; private var was: String? = null; private var topics: Set<String> = emptySet()
        var h = 0; private set
        val gate get() = id
        var tx: (String, org.json.JSONObject) -> Unit = { _, _ -> }
        private var n = -1; private val heard = HashMap<String, HashMap<Int, Long>>()
        override val up get() = id != null && !direct
        override val live get() = up
        /** true — состояние изменилось. */
        fun check(): Boolean { val now = if (up) id else null; if (now == was) return false; was?.let { tx(it, org.json.JSONObject().put("t", "gs").put("l", org.json.JSONArray())) }; was = now; if (now != null) ask(now); return true }
        fun set(i: String?, hops: Int) { id = i; h = hops; if (check()) onState() }
        private fun ask(i: String) = tx(i, org.json.JSONObject().put("t", "gs").put("l", org.json.JSONArray(topics.take(800))))
        override fun setTopics(want: Set<String>) { val same = want == topics; topics = want.toSet(); if (!same && up) id?.let { ask(it) } }
        override fun publish(topic: String, b: ByteArray, keep: Boolean, n: Int): Boolean {
            val i = id; if (i == null || !up) return false
            tx(i, org.json.JSONObject().put("t", "gp").put("p", topic).put("d", Base64.encodeToString(b, Base64.NO_WRAP)).apply { if (keep) put("q", 1); if (n >= 0) put("n", n) }); return true
        }
        fun deliver(topic: String, b: ByteArray, fresh: Boolean, k: Int) { if (up) { n = if (k in 0..15) k else -1; incoming(this, topic, b, fresh, n) } }
        fun hear(a: String) { if (n >= 0) heard.getOrPut(a) { HashMap() }[n] = System.currentTimeMillis() }
        fun best(a: String): Int { val m = heard[a] ?: return -1; val since = minOf(System.currentTimeMillis() - 6000, m.values.max() - 3000); return m.filter { it.value >= since }.keys.min() }
        override fun start() {}
        override fun stop() { id = null }
        override fun kick() { if (up) id?.let { ask(it) } }
    }
    val up get() = list.any { it.live }

    fun start() { sync(); list.forEach { it.start() } }
    fun stop() { list.forEach { it.stop() } }
    /** Сеть сменилась: не ждать таймеров. */
    fun kick() { list.forEach { it.kick() } }
    private fun pair(a: String): Pair2? {
        val ek = contacts()[a]?.ek?.takeIf { it.isNotEmpty() } ?: return null
        pairs[a]?.let { if (it.ek == ek) return it }
        return try {
            val ka = KeyAgreement.getInstance("ECDH").apply { init(Ident.enc().private); doPhase(KeyFactory.getInstance("EC").generatePublic(X509EncodedKeySpec(Base64.decode(ek, Base64.NO_WRAP))), true) }
            val (x, y) = if (me < a) me to a else a to me
            val k = hmac(hmac(ByteArray(32), ka.generateSecret()), "tw-wan|$x|$y".toByteArray() + byteArrayOf(1))
            fun box(to: String) = "tw1/" + hex(hmac(k, "to|$to".toByteArray())).take(40)
            Pair2(ek, SecretKeySpec(hmac(k, "enc".toByteArray()), "AES"), box(a), box(me)).also { pairs[a] = it }
        } catch (e: Exception) { null }
    }
    /** Список контактов изменился: подписаться на их ящики. */
    fun sync() {
        byTopic.clear(); contacts().keys.toList().forEach { a -> pair(a)?.let { byTopic[it.inn] = a } }
        val want = byTopic.keys.toSet() + inbox + guest + (if (number.isEmpty()) emptySet() else setOf(number)); list.forEach { it.setTopics(want) }
    }
    private fun incoming(c: Node, topic: String, b: ByteArray, live: Boolean, idx: Int) {
        if (topic in guest) onGuest(topic, b, live, idx)                 // это соседу, у которого своего интернета нет
        if (topic == number) { onNumber(b); return }
        if (topic == inbox) { onRequest(b); return }
        val a = byTopic[topic] ?: return; val p = pair(a) ?: return; if (b.size < 28) return
        val x = try { Cipher.getInstance("AES/GCM/NoPadding").apply { init(Cipher.DECRYPT_MODE, p.key, GCMParameterSpec(128, b, 0, 12)); updateAAD(me.toByteArray()) }.doFinal(b, 12, b.size - 12) } catch (e: Exception) { return }   // чужой мусор
        if (live) { last.getOrPut(a) { HashMap() }[c] = System.currentTimeMillis(); if (c === near) near.hear(a) }
        onPacket(a, x, live)
    }
    /** keep — хранить на узле, пока получателя нет; bulk — голос и файлы: только один узел, где собеседник недавно был слышен. */
    fun send(a: String, pkt: ByteArray, keep: Boolean = false, bulk: Boolean = false): Boolean {
        val on = list.filter { it.up }; val p = pair(a) ?: return false; if (on.isEmpty()) return false
        val iv = ByteArray(12).also { rnd.nextBytes(it) }
        val b = iv + Cipher.getInstance("AES/GCM/NoPadding").apply { init(Cipher.ENCRYPT_MODE, p.key, GCMParameterSpec(128, iv)); updateAAD(a.toByteArray()) }.doFinal(pkt)
        val t = System.currentTimeMillis()
        fun at(c: Node) = last[a]?.get(c) ?: 0L
        // голос и файлы: первый узел (они перечислены по надёжности), где собеседник слышен прямо сейчас, иначе — где слышали его последним
        val l = if (bulk) listOf(minOf(t - 6000, on.maxOf { at(it) } - 3000).let { since -> on.first { at(it) >= since } }) else on
        var ok = false; l.forEach { if (it.publish(p.out, b, keep, if (bulk && it === near) near.best(a) else -1)) ok = true }; return ok
    }
    fun request(a: String, b: ByteArray) = put(inboxOf(a), b, true)
    /** n — просьба соседа отправить только через этот узел; если его сейчас нет — через все. */
    fun put(topic: String, b: ByteArray, keep: Boolean, n: Int = -1): Boolean {
        if (viaNear) return near.publish(topic, b, keep, n)
        val one = nodes.getOrNull(n)?.takeIf { it.live }; var ok = false; (if (one != null) listOf(one) else list).forEach { if (it.up && it.publish(topic, b, keep)) ok = true }; return ok
    }

    /** Минимальный клиент MQTT 3.1.1: один узел, вечное переподключение. Читает и пишет в своих потоках. */
    private inner class Mqtt(url: String, private val cid: String) : Node {
        private val kind = url.substringBefore(':'); private val host = url.split(':')[1]; private val port = url.split(':')[2].toInt()
        @Volatile private var on = false
        @Volatile private var ses: Ses? = null
        @Volatile private var wake = Object()
        @Volatile private var hurry = false
        @Volatile private var topics: Set<String> = emptySet()
        override val up get() = ses?.up == true
        override val live get() = ses?.live == true
        private val pid = AtomicInteger()
        private val ws = kind.startsWith("w")
        @Volatile private var iceAt = 0L
        /** Пропуск к ретранслятору действует 6 часов, обновляем через 5. */
        private fun askIce(s: Ses) { val t = System.currentTimeMillis(); if (!ws || !s.live || t - iceAt < 5 * 3600 * 1000L) return; iceAt = t; s.put(frame(0x30, str("tw1/ice"))) }

        private inner class Ses(val s: Socket) {
            @Volatile var up = false; @Volatile var live = false; @Volatile var rx = System.currentTimeMillis(); @Volatile var pingAt = 0L; @Volatile var pingMs = 8000L
            val q = LinkedBlockingQueue<ByteArray>(); val bytes = AtomicInteger(); val mark = "tw1/m/" + hex(ByteArray(12).also { rnd.nextBytes(it) }); @Volatile var end = false
            fun put(b: ByteArray) { bytes.addAndGet(b.size); q.add(b) }
            fun close() { end = true; try { s.close() } catch (e: Exception) { } }
            fun goLive() { if (live || !up || end) return; live = true; put(frame(0xa2, id(), str(mark))); askIce(this); if (ses === this) state() }
        }
        private fun str(s: String): ByteArray { val b = s.toByteArray(); return byteArrayOf((b.size shr 8).toByte(), b.size.toByte()) + b }
        private fun id(): ByteArray { val n = (pid.getAndIncrement() and 0x7fff) + 1; return byteArrayOf((n shr 8).toByte(), n.toByte()) }
        private fun frame(h: Int, vararg p: ByteArray): ByteArray {
            var n = p.sumOf { it.size }; val o = java.io.ByteArrayOutputStream(n + 5); o.write(h)
            do { var b = n % 128; n /= 128; if (n > 0) b = b or 128; o.write(b) } while (n > 0)
            p.forEach { o.write(it) }; return o.toByteArray()
        }
        private fun sub(s: Ses, l: Collection<String>) = l.chunked(20).forEach { c -> s.put(frame(0x82, id(), *c.flatMap { listOf(str(it), byteArrayOf(1)) }.toTypedArray())) }
        override fun setTopics(want: Set<String>) {
            val add = want - topics; val del = topics - want; topics = want; val s = ses ?: return; if (!s.up) return
            if (add.isNotEmpty()) sub(s, add); if (del.isNotEmpty()) s.put(frame(0xa2, id(), *del.map { str(it) }.toTypedArray()))
        }
        override fun publish(topic: String, b: ByteArray, keep: Boolean, n: Int): Boolean {
            val s = ses ?: return false; if (!s.up || (!keep && s.bytes.get() > 512 * 1024)) return false
            s.put(if (keep) frame(0x32, str(topic), id(), b) else frame(0x30, str(topic), b)); return true
        }
        override fun start() { on = true; Thread({ loop() }, "wan-$host").apply { isDaemon = true }.start() }
        /** Выход: договорить уже написанное, но больше ничего не принимать — непринятое узел отдаст при следующем запуске. */
        override fun stop() { on = false; val s = ses; ses = null; s?.let { it.up = false; it.end = true; it.q.add(ByteArray(0)); main.postDelayed({ it.close() }, 1000) }; poke() }
        override fun kick() { val s = ses; if (s == null) poke() else if (s.up) { s.pingMs = 4000; s.pingAt = System.currentTimeMillis(); s.put(byteArrayOf(0xc0.toByte(), 0)) } else s.close() }
        private fun poke() { hurry = true; synchronized(wake) { wake.notifyAll() } }
        private fun loop() {
            var pause = 1000L
            while (on) {
                hurry = false; if (run()) pause = 1000
                if (!on) break
                synchronized(wake) { if (!hurry) try { wake.wait(pause + rnd.nextInt(300)) } catch (e: InterruptedException) { } }
                pause = if (hurry) 1000 else minOf(pause * 2, 8000)
            }
        }
        private fun event(s: Ses, f: () -> Unit) { main.post { if (on && ses === s) f() } }
        /** Одно подключение от начала до обрыва. true — узел нас принял. */
        private fun run(): Boolean {
            var ok = false; var ss: Ses? = null
            try {
                val raw = Socket(); raw.connect(InetSocketAddress(host, port), 10000); raw.tcpNoDelay = true
                val sock = if (kind == "tcp" || kind == "ws") raw else ((SSLSocketFactory.getDefault() as SSLSocketFactory).createSocket(raw, host, port, true) as SSLSocket).apply {
                    sslParameters = sslParameters.apply { endpointIdentificationAlgorithm = "HTTPS" }; soTimeout = 10000; startHandshake() }                       // проверяем, что это тот самый узел
                sock.soTimeout = 1000; val s = Ses(sock); ss = s; ses = s; if (!on) { s.close(); return false }
                var out: java.io.OutputStream = sock.getOutputStream(); var src: java.io.InputStream = BufferedInputStream(sock.getInputStream(), 32768)
                if (ws) {
                    val k = Base64.encodeToString(ByteArray(16).also { rnd.nextBytes(it) }, Base64.NO_WRAP); sock.soTimeout = 10000
                    out.write("GET /mqtt HTTP/1.1\r\nHost: $host\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Key: $k\r\nSec-WebSocket-Version: 13\r\nSec-WebSocket-Protocol: mqtt\r\n\r\n".toByteArray()); out.flush()
                    val hd = StringBuilder(); while (!hd.endsWith("\r\n\r\n")) { val c = src.read(); if (c < 0 || hd.length > 16384) return false; hd.append(c.toChar()) }
                    if (!hd.startsWith("HTTP/1.1 101 ")) return false
                    val w = WsOut(out); out = w; src = WsIn(sock, src) { d -> try { w.frame(10, d); w.flush() } catch (e: Exception) { } }; sock.soTimeout = 1000
                }
                out.write(frame(0x10, str("MQTT"), byteArrayOf(4, 0, 0, 60), str(cid))); out.flush()                                // без «чистого сеанса»: важные сообщения ждут нас на узле
                Thread({ try { while (!s.end || s.q.isNotEmpty()) { val b = s.q.poll(1, TimeUnit.SECONDS) ?: continue; if (b.isEmpty()) break; out.write(b); if (s.q.isEmpty()) out.flush(); s.bytes.addAndGet(-b.size) }; out.flush() } catch (e: Exception) { }; s.close() }, "wan-w").apply { isDaemon = true }.start()
                val inp = DataInputStream(src); val t0 = System.currentTimeMillis(); var liveAt = 0L
                while (!s.end) {
                    val h = try { inp.read() } catch (e: java.net.SocketTimeoutException) { -2 }; val t = System.currentTimeMillis()
                    if (s.up && !s.live && t - liveAt > 4000) event(s) { s.goLive() }
                    if (s.pingAt > 0 && s.rx < s.pingAt && t - s.pingAt > s.pingMs) break                                                   // молчит — связь мертва
                    if (s.up && t - maxOf(s.pingAt, liveAt) > 25000) { s.pingMs = 8000; s.pingAt = t; s.put(byteArrayOf(0xc0.toByte(), 0)); askIce(s) }
                    if (h == -2) { if (!s.up && t - t0 > 10000) break; continue }
                    if (h < 0) break
                    sock.soTimeout = 15000; var n = 0; var m = 1; var i = 0; while (true) { val b = inp.readUnsignedByte(); n += (b and 127) * m; m *= 128; if (b and 128 == 0) break; if (++i > 3) return ok }
                    if (n > 200 * 1024) return ok; val p = ByteArray(n); inp.readFully(p); sock.soTimeout = 1000; s.rx = System.currentTimeMillis()
                    when (h shr 4) {
                        2 -> { if (p[1].toInt() != 0) return ok; ok = true; liveAt = s.rx; s.up = true
                            // Метка самому себе: всё, что пришло раньше неё, лежало на узле, пока нас не было. Из такого берём только «конверты», а старые вызовы — нет.
                            sub(s, topics + s.mark); s.put(frame(0x30, str(s.mark))) }
                        3 -> { val tl = ((p[0].toInt() and 255) shl 8) or (p[1].toInt() and 255); var o = 2 + tl; val topic = String(p, 2, tl)
                            val rid = if (h and 6 != 0) p.copyOfRange(o, o + 2).also { o += 2 } else null; val body = p.copyOfRange(o, p.size)
                            if (topic == s.mark) event(s) { s.goLive() } else if (topic == "tw1/ice") event(s) { try { onIce(org.json.JSONObject(String(body))) } catch (e: Exception) { } } else main.post { if (on && ses === s) { incoming(this, topic, body, s.live, nodes.indexOf(this)); if (rid != null) s.put(byteArrayOf(0x40, 2) + rid) } } }    // «принято» говорим узлу, только когда действительно приняли
                    }
                }
            } catch (e: Exception) { }
            finally { val s = ss; if (s != null) { val was = s.up; s.up = false; s.live = false; s.close(); if (ses === s) { ses = null; if (was) main.post { last.values.forEach { it.remove(this) }; if (on) state() } } } }
            return ok
        }
    }
}
