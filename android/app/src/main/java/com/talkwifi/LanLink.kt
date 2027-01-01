package com.talkwifi

import android.content.Context
import android.net.ConnectivityManager
import android.net.Network
import android.net.NetworkCapabilities
import android.net.wifi.WifiManager
import android.os.Handler
import android.os.Looper
import org.json.JSONObject
import java.io.DataInputStream
import java.io.DataOutputStream
import java.net.DatagramPacket
import java.net.DatagramSocket
import java.net.Inet4Address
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
class LanLink(ctx: Context, private val myId: String, @Volatile var nick: String, private val cb: Cb) {
    interface Cb {
        fun onFound(id: String, nick: String, uid: String)
        fun onLost(id: String)
        fun onFailed(id: String)
        fun onLinked(id: String, nick: String)
        fun onData(id: String, b: ByteArray)
        fun onClosed(id: String)
        fun onInfo() {}                                          // изменилось, через что мы подключены (роутер, раздача Wi-Fi)
    }
    companion object { const val PORT = 47600; const val MAX = 65536 }

    private class Conn(val sock: Socket, val outgoing: Boolean) {
        var id = ""
        @Volatile var silent = false
        val out = DataOutputStream(sock.getOutputStream())
        val writer = Executors.newSingleThreadExecutor()       // своя очередь: зависшее соединение не тормозит остальные
    }
    private class Peer(val addr: InetAddress, val port: Int, val uid: String, val nick: String, val until: Long)

    private val peers = ConcurrentHashMap<String, Peer>()      // "L:<uid>" -> адрес из маячка
    private val replied = ConcurrentHashMap<String, Long>()
    private val conns = ConcurrentHashMap<String, Conn>()
    private val wifi = ctx.applicationContext.getSystemService(Context.WIFI_SERVICE) as WifiManager
    private val cm = ctx.applicationContext.getSystemService(Context.CONNECTIVITY_SERVICE) as? ConnectivityManager
    private val outs = ConcurrentHashMap<Network, DatagramSocket>()     // отправка именно через Wi-Fi, даже если телефон считает основной сетью мобильную или VPN
    private val main = Handler(Looper.getMainLooper())
    @Volatile private var running = false
    private var server: ServerSocket? = null
    private var udp: DatagramSocket? = null
    private var lock: WifiManager.MulticastLock? = null
    private var tcpPort = 0

    fun isLinked(id: String) = conns.containsKey(id)
    // ---- полоса связи: через что идёт местная сеть (то же в windows/src/route.js) ----
    /** k: router — через роутер, ap — собеседник сам раздаёт сеть, own — без роутера, lan — не определено; gw — адрес роутера. */
    data class Way(val k: String, val gw: String, val peer: String)
    /** net: wifi | cable | ap (раздаём сами) | пусто — местной сети нет. */
    data class Info(val net: String = "", val gw: String = "", val ways: Map<String, Way> = emptyMap())
    @Volatile var info = Info(); private set
    /** Телефон сам раздаёт Wi-Fi: такая сеть среди обычных не числится, видна по имени. */
    private fun sharing() = try { NetworkInterface.getNetworkInterfaces()?.toList()?.any { ni -> ni.isUp && Regex("^(ap|swlan|wlan|softap|wifi_ap|p2p)").containsMatchIn(ni.name) && ni.interfaceAddresses.any { it.address is Inet4Address && (!ni.name.startsWith("p2p") || it.address.hostAddress?.endsWith(".1") == true) } } == true } catch (e: Exception) { false }
    /** Вошли в сеть соседнего телефона (Wi-Fi Direct). */
    private fun joined() = try { NetworkInterface.getNetworkInterfaces()?.toList()?.any { ni -> ni.isUp && ni.name.startsWith("p2p") && ni.interfaceAddresses.any { it.address is Inet4Address } } == true } catch (e: Exception) { false }
    private fun lookInfo() {
        val nets = wifiNets(); val gws = HashMap<String, String>()
        nets.forEach { n -> cm?.getLinkProperties(n)?.let { lp ->
            val g = lp.routes.firstOrNull { it.isDefaultRoute && it.gateway is Inet4Address && it.gateway?.isAnyLocalAddress == false }?.gateway?.hostAddress ?: ""
            lp.linkAddresses.forEach { if (it.address is Inet4Address) gws[it.address.hostAddress ?: ""] = g } } }
        val ways = conns.mapValues { (_, c) ->
            val me = c.sock.localAddress?.hostAddress ?: ""; val peer = c.sock.inetAddress?.hostAddress ?: ""; val g = gws[me]
            when { cm == null || me.startsWith("127.") || me.isEmpty() -> Way("lan", "", peer); g.isNullOrEmpty() -> Way("own", "", peer); g == peer -> Way("ap", g, peer); else -> Way("router", g, peer) } }
        val cable = nets.isNotEmpty() && nets.none { cm?.getNetworkCapabilities(it)?.hasTransport(NetworkCapabilities.TRANSPORT_WIFI) == true }
        val x = Info(if (cable) "cable" else if (nets.isNotEmpty()) "wifi" else if (sharing()) "ap" else if (joined()) "wifi" else "", gws.values.firstOrNull { it.isNotEmpty() } ?: "", ways)
        if (x != info) { info = x; main.post { cb.onInfo() } }
    }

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
        outs.values.forEach { it.close() }; outs.clear()
        try { lock?.release() } catch (e: Exception) { }
    }
    /** «Обновить связь»: забыть найденных и сразу разослать маячок. */
    fun refresh() { peers.clear(); replied.clear(); Thread { sendBeacon(); sweep() }.start() }

    /** Поискать ещё раз, не забывая уже найденных. */
    fun look() { Thread { sendBeacon(); sweep() }.start() }
    /** Известные адреса устройств в этой сети — ими делимся с уже проверенными собеседниками. */
    fun known(): List<Array<Any>> = peers.values.map { arrayOf<Any>(it.uid, it.nick, it.addr.hostAddress ?: "", it.port) }
    /** Адрес, о котором рассказал проверенный собеседник (например, ноутбук). Только адреса домашних сетей. */
    fun hint(uid: String, nick: String, ip: String, port: Int) {
        if (uid.isEmpty() || uid.length > 16 || uid == myId || port !in 1024..65535 || !ip.matches(Regex("\\d{1,3}(\\.\\d{1,3}){3}"))) return
        val a = try { InetAddress.getByName(ip) } catch (e: Exception) { return }
        if (!a.isSiteLocalAddress && !a.isLinkLocalAddress) return
        val old = peers["L:$uid"]; if (old != null && old.until > System.currentTimeMillis() + 5000) return
        peers["L:$uid"] = Peer(a, port, uid, nick.take(20), System.currentTimeMillis() + 30000)
        main.post { cb.onFound("L:$uid", nick.take(20), uid) }
    }
    private fun wifiNets(): List<Network> = try {
        @Suppress("DEPRECATION") (cm?.allNetworks?.toList() ?: emptyList()).filter { n -> cm?.getNetworkCapabilities(n)?.let { c ->
            (c.hasTransport(NetworkCapabilities.TRANSPORT_WIFI) || c.hasTransport(NetworkCapabilities.TRANSPORT_ETHERNET)) && !c.hasTransport(NetworkCapabilities.TRANSPORT_VPN) } == true }
    } catch (e: Exception) { emptyList() }
    fun onWifi() = wifiNets().isNotEmpty()
    /** Раздаёт ли телефон обычную точку доступа (своя сеть Wi-Fi Direct не в счёт). */
    fun hotspot() = try { NetworkInterface.getNetworkInterfaces()?.toList()?.any { ni -> ni.isUp && Regex("^(ap|swlan|softap|wifi_ap|wlan)").containsMatchIn(ni.name) && ni.interfaceAddresses.any { it.address is Inet4Address && it.address.isSiteLocalAddress } } == true } catch (e: Exception) { false }
    /** Адрес собеседника, с которым есть связь в общей сети. */
    fun ipOf(id: String): InetAddress? = conns[id]?.sock?.inetAddress
    /** Сколько собеседников связано через сеть с таким началом адреса. */
    fun via(pre: String) = conns.values.count { it.sock.inetAddress?.hostAddress?.startsWith(pre) == true }
    private fun num(a: InetAddress): Int { val b = a.address; return ((b[0].toInt() and 255) shl 24) or ((b[1].toInt() and 255) shl 16) or ((b[2].toInt() and 255) shl 8) or (b[3].toInt() and 255) }
    private fun ip(n: Int) = "${n ushr 24}.${(n ushr 16) and 255}.${(n ushr 8) and 255}.${n and 255}"
    /** Адреса этого телефона в локальных сетях: адрес и длина маски (мобильная сеть и VPN не нужны). */
    private fun mine(): List<Pair<InetAddress, Int>> {
        val out = LinkedHashMap<InetAddress, Int>()
        try { wifiNets().forEach { n -> cm?.getLinkProperties(n)?.linkAddresses?.forEach { if (it.address is Inet4Address) out[it.address] = it.prefixLength } } } catch (e: Exception) { }
        try {                                                                  // раздача Wi-Fi с этого телефона среди обычных сетей не числится
            NetworkInterface.getNetworkInterfaces()?.toList()?.forEach { ni ->
                if (ni.isUp && !ni.isLoopback && !ni.isPointToPoint && !ni.name.startsWith("rmnet")) ni.interfaceAddresses.forEach { ia ->
                    if (ia.address is Inet4Address && ia.address.isSiteLocalAddress) out.putIfAbsent(ia.address, ia.networkPrefixLength.toInt()) }
            }
        } catch (e: Exception) { }
        return out.toList().filter { it.second in 8..30 }
    }
    private fun same(a: InetAddress, b: InetAddress, len: Int) = b is Inet4Address && (num(a) xor num(b)) ushr (32 - len) == 0

    private fun acceptLoop() {
        while (running) {
            val s = try { server!!.accept() } catch (e: Exception) { break }
            Thread { link(s, false) }.start()
        }
    }
    private fun beacon(reply: Boolean = false): ByteArray {
        val j = JSONObject().put("t", "tw").put("v", 1).put("i", myId).put("n", nick).put("p", tcpPort); if (reply) j.put("r", 1)
        return j.toString().toByteArray()
    }
    private fun sendTo(ip: String, msg: ByteArray) {
        val p = try { DatagramPacket(msg, msg.size, InetAddress.getByName(ip), PORT) } catch (e: Exception) { return }
        wifiNets().forEach { n ->
            try { outs.getOrPut(n) { DatagramSocket().also { it.broadcast = true; n.bindSocket(it) } }.send(p) } catch (e: Exception) { outs.remove(n)?.close() }
        }
        try { udp?.send(p) } catch (e: Exception) { }
    }
    /** Маячок: всем сразу (широковещательно) и лично каждому известному устройству. */
    private fun sendBeacon() {
        val msg = beacon(); val targets = mutableSetOf("255.255.255.255")
        mine().forEach { (a, len) -> targets.add(ip(num(a) or (-1 ushr len))) }
        val ids = conns.keys.toSet(); peers.forEach { (id, p) -> if (id !in ids) p.addr.hostAddress?.let { targets.add(it) } }
        targets.forEach { sendTo(it, msg) }
    }
    /** Многие телефоны и роутеры не пропускают широковещательные пакеты, поэтому изредка обращаемся к каждому адресу своей сети лично. */
    private fun sweep() {
        val msg = beacon()
        mine().forEach { (a, _) ->
            val me = num(a); val base = me and 0xffffff00.toInt()
            for (i in 1..254) { if (!running) return; if (base or i != me) { sendTo(ip(base or i), msg); if (i % 4 == 0) try { Thread.sleep(10) } catch (e: InterruptedException) { } } }
        }
    }
    /** Телефон ушёл из Wi-Fi: соединения со старого адреса мертвы, закрываем сразу, чтобы быстрее подключиться заново. */
    private fun dropStale() {
        if (conns.isEmpty()) return
        val now = mine().map { it.first }; if (now.isEmpty() && cm == null) return
        conns.values.toList().forEach { c -> val a = c.sock.localAddress; if (a != null && !a.isLoopbackAddress && a is Inet4Address && a !in now) close(c) }
    }
    private fun beaconLoop() {
        var n = 0
        while (running) {
            try { dropStale() } catch (e: Exception) { }
            try { lookInfo() } catch (e: Exception) { }
            sendBeacon()
            if (n in setOf(0, 4, 9) || n % 20 == 19 || (conns.isEmpty() && n % 5 == 4)) sweep(); n++          // в начале и пока никого нет — чаще, потом раз в минуту
            val now = System.currentTimeMillis()
            peers.entries.filter { now > it.value.until }.forEach { peers.remove(it.key); main.post { cb.onLost(it.key) } }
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
                val now = System.currentTimeMillis()
                peers[id] = Peer(p.address, port, uid, nm, now + 12000)
                if (j.optInt("r") == 0 && now - (replied[id] ?: 0L) > 2500) { replied[id] = now; p.address.hostAddress?.let { sendTo(it, beacon(true)) } }   // отвечаем лично: вдруг он нас не слышит
                main.post { cb.onFound(id, nm, uid) }
            } catch (e: Exception) { if (!running) break }
        }
    }

    fun connect(id: String) {
        val p = peers[id]
        if (p == null) { main.post { cb.onFailed(id) }; return }
        Thread {
            val net = try { wifiNets().firstOrNull { n -> cm?.getLinkProperties(n)?.linkAddresses?.any { it.address is Inet4Address && same(it.address, p.addr, it.prefixLength) } == true } } catch (e: Exception) { null }
            for (n in if (net != null) listOf(net, null) else listOf(null)) {
                val s = Socket()
                try { n?.bindSocket(s); s.connect(InetSocketAddress(p.addr, p.port), 3000) } catch (e: Exception) { try { s.close() } catch (x: Exception) { }; continue }
                link(s, true, id); return@Thread
            }
            main.post { cb.onFailed(id) }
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
    private fun link(s: Socket, outgoing: Boolean, want: String = "") {
        val c = try { s.tcpNoDelay = true; Conn(s, outgoing) } catch (e: Exception) { try { s.close() } catch (x: Exception) { }; lost(want, ""); return }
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
            if (!register(c)) { c.silent = true; close(c); lost(want, id); return }
            try { lookInfo() } catch (e: Exception) { }
            main.post { cb.onLinked(id, nm) }
            while (running && !c.silent) { val f = readFrame(inp); main.post { cb.onData(id, f) } }
        } catch (e: Exception) { }
        close(c); lost(want, c.id)
    }
    /** Не поздоровались (или ответило другое устройство) — это тоже неудача, иначе больше не попробуем. */
    private fun lost(want: String, got: String) { if (want.isNotEmpty() && want != got && !conns.containsKey(want)) main.post { cb.onFailed(want) } }
    fun rename(n: String) { nick = n; Thread { sendBeacon() }.start() }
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
