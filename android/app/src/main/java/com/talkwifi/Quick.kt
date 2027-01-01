package com.talkwifi

import android.util.Base64
import org.json.JSONObject
import java.net.DatagramPacket
import java.net.DatagramSocket
import java.net.InetAddress
import java.nio.ByteBuffer
import java.security.SecureRandom
import java.util.concurrent.ConcurrentHashMap
import javax.crypto.Cipher
import javax.crypto.spec.GCMParameterSpec
import javax.crypto.spec.SecretKeySpec

/**
 * Быстрый канал игры между устройствами в одной сети (роутер или Wi-Fi Direct): короткие пакеты UDP прямо с устройства на устройство, без очереди переписки.
 * Нужен потому, что WebView без интернета часто не видит сеть Wi-Fi Direct и не может проложить WebRTC. То же — windows/src/quick.js, описание — docs/PROTOCOL.md.
 * Порт и ключ устройства сообщают друг другу через свою защищённую связь ({t:"ar", k:"uq"}); пакет: номер получателя (4) · счётчик (8) · AES-128-GCM.
 */
class Quick(private val say: (String, JSONObject) -> Unit, private val ip: (String) -> InetAddress?, private val got: (String, String) -> Unit) {
    companion object { const val MAX = 8000 }
    private class Peer(val a: String) { val me = ByteArray(16); var sid = 0; @Volatile var key: SecretKeySpec? = null; @Volatile var port = 0; @Volatile var to = 0; var out = 0L; @Volatile var seen = 0L; @Volatile var told = 0L; @Volatile var ip: InetAddress? = null; @Volatile var ipAt = 0L }
    private val rnd = SecureRandom(); private val peers = ConcurrentHashMap<String, Peer>(); @Volatile private var s: DatagramSocket? = null
    /** Ход дела раз в 5 с (журнал talkwifi): по нему видно, где канал застрял. */
    private val cnt = ConcurrentHashMap<String, Int>(); @Volatile private var logAt = 0L
    private fun log(k: String) { cnt.merge(k, 1, Int::plus); val t = now(); if (t - logAt > 5000) { logAt = t; try { android.util.Log.i("talkwifi", "quick: " + cnt.toSortedMap() + peers.values.joinToString("") { " ${it.ip}:${it.port}" }) } catch (e: Throwable) { } } }
    private fun now() = System.currentTimeMillis()
    private fun peer(a: String) = peers.getOrPut(a) { Peer(a).also { rnd.nextBytes(it.me); it.sid = rnd.nextInt() } }
    fun start() { if (s != null) return; try { val x = DatagramSocket(); try { x.trafficClass = 0xB8; x.receiveBufferSize = 262144 } catch (e: Exception) { }; s = x; Thread({ loop(x) }, "quick").apply { priority = Thread.MAX_PRIORITY; isDaemon = true }.start() } catch (e: Exception) { } }
    fun stop() { val x = s; s = null; peers.clear(); try { x?.close() } catch (e: Exception) { } }
    private fun tell(p: Peer) { p.told = now(); log("tell"); say(p.a, JSONObject().put("t", "ar").put("k", "uq").put("p", s?.localPort ?: return).put("i", p.sid).put("y", Base64.encodeToString(p.me, Base64.NO_WRAP))) }
    /** Собеседник назвал свой порт и ключ. */
    fun on(a: String, m: JSONObject) { log("on"); if (s == null) return; try { val k = Base64.decode(m.getString("y"), Base64.NO_WRAP); val port = m.getInt("p"); if (k.size != 16 || port !in 1024..65535) return; val p = peer(a); val same = p.to == m.getInt("i") && p.port == port; if (!same) p.seen = 0L; p.key = SecretKeySpec(k, "AES"); p.to = m.getInt("i"); p.port = port; p.ipAt = 0L; if (!same || now() - p.told > 3000) tell(p) } catch (e: Exception) { } }
    /** from — номер отправителя: он новый в каждой игре, поэтому пара «ключ + счётчик» не повторяется. */
    private fun nonce(from: Int, n: Long) = ByteBuffer.allocate(12).putInt(from).putLong(n).array()
    /** false — канала (пока) нет. Вызывается не из главного потока. */
    fun send(a: String, t: String): Boolean {
        val x = s ?: return false; val p = peer(a); val k = p.key; if (k == null) { if (now() - p.told > 1500) tell(p); return false }
        if (now() - p.ipAt > 2000) { p.ip = ip(a); p.ipAt = now() }; val to = p.ip; if (to == null) { log("noip"); return false }; val b = t.toByteArray(); if (b.size > MAX) return false
        return try { synchronized(p) { val n = ++p.out; val c = Cipher.getInstance("AES/GCM/NoPadding"); c.init(Cipher.ENCRYPT_MODE, k, GCMParameterSpec(128, nonce(p.sid, n))); val e = c.doFinal(b); val q = ByteBuffer.allocate(12 + e.size).putInt(p.to).putLong(n).put(e).array(); x.send(DatagramPacket(q, q.size, to, p.port)) }; log("out"); true } catch (e: Exception) { log("err " + e); p.ipAt = 0L; false }
    }
    private fun loop(x: DatagramSocket) {
        val buf = ByteArray(MAX + 64); val d = DatagramPacket(buf, buf.size)
        while (s === x) try {
            d.length = buf.size; x.receive(d); log("in"); if (d.length < 29) continue; val h = ByteBuffer.wrap(buf, 0, d.length); val sid = h.getInt(); val n = h.getLong(); val p = peers.values.firstOrNull { it.sid == sid } ?: continue; if (n <= p.seen) continue      // повтор или опоздавший
            val c = Cipher.getInstance("AES/GCM/NoPadding"); c.init(Cipher.DECRYPT_MODE, SecretKeySpec(p.me, "AES"), GCMParameterSpec(128, nonce(p.to, n))); val t = String(c.doFinal(buf, 12, d.length - 12)); p.seen = n; log("ok"); got(p.a, t)
        } catch (e: Exception) { if (x.isClosed) return }
    }
}
