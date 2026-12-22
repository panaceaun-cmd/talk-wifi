package com.talkwifi

import android.content.Context
import android.net.wifi.WifiManager
import android.os.Handler
import android.os.Looper
import org.json.JSONObject
import java.io.DataInputStream
import java.io.DataOutputStream
import java.net.DatagramPacket
import java.net.DatagramSocket
import java.net.InetAddress
import java.net.InetSocketAddress
import java.net.NetworkInterface
import java.net.ServerSocket
import java.net.Socket
import java.util.concurrent.ConcurrentHashMap
import java.util.concurrent.Executors

/**
 * Связь по общей Wi-Fi сети (без интернета): UDP-маячки для поиска + TCP-соединение. Нужна, чтобы приложение работало и с Windows.
 * Протокол описан в docs/PROTOCOL.md. Все колбэки вызываются в главном потоке.
 */
class LanLink(ctx: Context, private val myId: String, private val nick: String, private val cb: Cb) {
    interface Cb {
        fun onFound(id: String, nick: String, uid: String)
        fun onLost(id: String)
        fun onFailed(id: String)
        fun onLinked(id: String, nick: String)
        fun onData(id: String, b: ByteArray)
        fun onClosed(id: String)
    }
    companion object { const val PORT = 47600; const val MAX = 65536 }

    private class Conn(val sock: Socket, val outgoing: Boolean) {
        var id = ""
        @Volatile var silent = false
        val out = DataOutputStream(sock.getOutputStream())
        val writer = Executors.newSingleThreadExecutor()       // своя очередь: зависшее соединение не тормозит остальные
    }
    private class Peer(val addr: InetAddress, val port: Int, val uid: String, val seen: Long)

    private val peers = ConcurrentHashMap<String, Peer>()      // "L:<uid>" -> адрес из маячка
    private val conns = ConcurrentHashMap<String, Conn>()
    private val wifi = ctx.applicationContext.getSystemService(Context.WIFI_SERVICE) as WifiManager
    private val main = Handler(Looper.getMainLooper())
    @Volatile private var running = false
    private var server: ServerSocket? = null
    private var udp: DatagramSocket? = null
    private var lock: WifiManager.MulticastLock? = null
    private var tcpPort = 0

    fun isLinked(id: String) = conns.containsKey(id)

    fun start() {
        if (running) return
        running = true
        try { lock = wifi.createMulticastLock("talkwifi").apply { setReferenceCounted(false); acquire() } } catch (e: Exception) { }
        try { server = ServerSocket(0); tcpPort = server!!.localPort } catch (e: Exception) { running = false; return }
        Thread { acceptLoop() }.start()
        try { udp = DatagramSocket(null).apply { reuseAddress = true; broadcast = true; bind(InetSocketAddress(PORT)) } } catch (e: Exception) { udp = null }
        Thread { beaconLoop() }.start()
        if (udp != null) Thread { recvLoop() }.start()
    }
    fun stop() {
        running = false
        try { server?.close() } catch (e: Exception) { }
        try { udp?.close() } catch (e: Exception) { }
        conns.values.forEach { it.silent = true; it.writer.shutdownNow(); try { it.sock.close() } catch (e: Exception) { } }
        conns.clear(); peers.clear(); server = null; udp = null
        try { lock?.release() } catch (e: Exception) { }
    }
    /** «Обновить связь»: забыть найденных и сразу разослать маячок. */
    fun refresh() { peers.clear(); Thread { sendBeacon() }.start() }

    private fun acceptLoop() {
        while (running) {
            val s = try { server!!.accept() } catch (e: Exception) { break }
            Thread { link(s, false) }.start()
        }
    }
    private fun sendBeacon() {
        val d = udp ?: return
        val msg = JSONObject().put("t", "tw").put("v", 1).put("i", myId).put("n", nick).put("p", tcpPort).toString().toByteArray()
        val targets = mutableSetOf("255.255.255.255")
        try {
            NetworkInterface.getNetworkInterfaces()?.toList()?.forEach { ni ->
                if (ni.isUp && !ni.isLoopback) ni.interfaceAddresses.forEach { ia -> ia.broadcast?.hostAddress?.let { targets.add(it) } }
            }
        } catch (e: Exception) { }
        targets.forEach { try { d.send(DatagramPacket(msg, msg.size, InetAddress.getByName(it), PORT)) } catch (e: Exception) { } }
    }
    private fun beaconLoop() {
        while (running) {
            sendBeacon()
            val now = System.currentTimeMillis()
            peers.entries.filter { now - it.value.seen > 12000 }.forEach { peers.remove(it.key); main.post { cb.onLost(it.key) } }
            try { Thread.sleep(3000) } catch (e: InterruptedException) { }
        }
    }
    private fun recvLoop() {
        val buf = ByteArray(512)
        while (running) {
            try {
                val p = DatagramPacket(buf, buf.size); udp!!.receive(p)
                val j = JSONObject(String(p.data, 0, p.length))
                if (j.optString("t") != "tw") continue
                val uid = j.getString("i"); if (uid == myId || uid.isEmpty() || uid.length > 16) continue
                val nm = j.optString("n").take(20); val port = j.getInt("p")
                val id = "L:$uid"
                peers[id] = Peer(p.address, port, uid, System.currentTimeMillis())
                main.post { cb.onFound(id, nm, uid) }
            } catch (e: Exception) { if (!running) break }
        }
    }

    fun connect(id: String) {
        val p = peers[id]
        if (p == null) { main.post { cb.onFailed(id) }; return }
        Thread {
            try { val s = Socket(); s.connect(InetSocketAddress(p.addr, p.port), 3000); link(s, true) }
            catch (e: Exception) { main.post { cb.onFailed(id) } }
        }.start()
    }
    fun disconnect(id: String) { conns[id]?.let { close(it) } }
    fun send(id: String, b: ByteArray) {
        val c = conns[id] ?: return
        try { c.writer.execute { try { write(c, b) } catch (e: Exception) { close(c) } } } catch (e: Exception) { }     // соединение уже закрыто
    }

    private fun write(c: Conn, b: ByteArray) { synchronized(c) { c.out.writeInt(b.size); c.out.write(b); c.out.flush() } }
    private fun readFrame(inp: DataInputStream): ByteArray {
        val n = inp.readInt(); if (n <= 0 || n > MAX) throw Exception("frame")
        val b = ByteArray(n); inp.readFully(b); return b
    }
    /** Оба конца сразу присылают «hello» (свой id и ник), затем идёт обмен кадрами [4 байта длины][данные]. */
    private fun link(s: Socket, outgoing: Boolean) {
        val c = try { s.tcpNoDelay = true; Conn(s, outgoing) } catch (e: Exception) { try { s.close() } catch (x: Exception) { }; return }
        try {
            s.soTimeout = 5000
            write(c, JSONObject().put("t", "hello").put("i", myId).put("n", nick).toString().toByteArray())
            val inp = DataInputStream(s.getInputStream())
            val h = JSONObject(String(readFrame(inp)))
            if (h.optString("t") != "hello") throw Exception("hello")
            val uid = h.getString("i"); if (uid == myId || uid.isEmpty() || uid.length > 16) throw Exception("id")
            val nm = h.optString("n").take(20)
            val id = "L:$uid"; c.id = id
            s.soTimeout = 0
            if (!register(c)) { c.silent = true; close(c); return }
            main.post { cb.onLinked(id, nm) }
            while (running && !c.silent) { val f = readFrame(inp); main.post { cb.onData(id, f) } }
        } catch (e: Exception) { }
        close(c)
    }
    /** Если с этим устройством уже есть соединение, оставляем то, которое открыл тот, у кого id меньше (оба конца решают одинаково). */
    @Synchronized private fun register(c: Conn): Boolean {
        val old = conns[c.id]
        if (old != null) {
            val keepNew = (myId < c.id.removePrefix("L:")) == c.outgoing
            if (!keepNew) return false
            old.silent = true; try { old.sock.close() } catch (e: Exception) { }
        }
        conns[c.id] = c; return true
    }
    private fun close(c: Conn) {
        c.writer.shutdownNow()
        try { c.sock.close() } catch (e: Exception) { }
        if (c.id.isNotEmpty() && !c.silent && conns.remove(c.id, c)) main.post { cb.onClosed(c.id) }
    }
}
