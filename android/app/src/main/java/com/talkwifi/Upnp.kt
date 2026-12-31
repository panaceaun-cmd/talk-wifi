package com.talkwifi

import java.net.*

/**
 * Дверь в домашнем роутере (UPnP): на время разговора или боя просим роутер пропускать один порт прямо к нам. Тогда к нам напрямую попадает даже телефон
 * с мобильным интернетом, которому оператор меняет адрес для каждого соединения. Срок — час, роутер закрывает порт сам. Роутер не умеет или у провайдера
 * общий адрес — вернём пустую строку. Соответствует upnp.js.
 */
object Upnp {
    private class Gate(val url: String, val type: String, val me: String, val ext: String)
    private var gate: Gate? = null; private var at = 0L; private var by = ""
    private val inside = Regex("^(10\\.|127\\.|169\\.254\\.|192\\.168\\.|172\\.(1[6-9]|2\\d|3[01])\\.|100\\.(6[4-9]|[7-9]\\d|1[01]\\d|12[0-7])\\.|0\\.)")
    private val pool = java.util.concurrent.Executors.newSingleThreadExecutor { Thread(it, "upnp").apply { isDaemon = true } }
    @Volatile var port = 1900; @Volatile var host = "239.255.255.250"; @Volatile var any = false          // для проверок
    private fun home(ip: String) = any || inside.containsMatchIn(ip)
    fun localIp(): String = try { DatagramSocket().use { it.connect(InetAddress.getByName("192.0.2.1"), 9); it.localAddress.hostAddress ?: "" } } catch (e: Exception) { "" }
    private fun tag(s: String, t: String) = Regex("<(?:\\w+:)?$t>([^<]*)<").find(s)?.groupValues?.get(1)?.trim() ?: ""
    private fun http(url: String, act: String? = null, type: String = "", body: String = ""): Pair<Int, String> {
        // свой запрос по сокету: система не пускает открытый HTTP, а роутеры другого не умеют; ходим только внутри дома
        val u = URL(url); Socket().use { s -> s.connect(InetSocketAddress(u.host, if (u.port > 0) u.port else 80), 3000); s.soTimeout = 3000; val b = body.toByteArray(); val h = StringBuilder((if (act == null) "GET " else "POST ") + (u.file.ifEmpty { "/" }) + " HTTP/1.0\r\nHost: ${u.host}:${if (u.port > 0) u.port else 80}\r\nConnection: close\r\n"); if (act != null) h.append("Content-Type: text/xml; charset=\"utf-8\"\r\nSOAPAction: \"$type#$act\"\r\nContent-Length: ${b.size}\r\n"); h.append("\r\n")
            s.getOutputStream().apply { write(h.toString().toByteArray()); write(b); flush() }; val o = java.io.ByteArrayOutputStream(); val q = ByteArray(4096); val i = s.getInputStream(); try { while (o.size() < 200000) { val n = i.read(q); if (n < 0) break; o.write(q, 0, n) } } catch (e: SocketTimeoutException) { }; val t = o.toString("UTF-8"); return (Regex("^HTTP/\\S+ (\\d+)").find(t)?.groupValues?.get(1)?.toInt() ?: 0) to t.substringAfter("\r\n\r\n") }
    }
    private fun soap(url: String, type: String, act: String, args: List<Pair<String, String>> = emptyList()) = http(url, act, type, "<?xml version=\"1.0\"?><s:Envelope xmlns:s=\"http://schemas.xmlsoap.org/soap/envelope/\" s:encodingStyle=\"http://schemas.xmlsoap.org/soap/encoding/\"><s:Body><u:$act xmlns:u=\"$type\">" + args.joinToString("") { "<${it.first}>${it.second}</${it.first}>" } + "</u:$act></s:Body></s:Envelope>")
    private fun find(me: String): Gate? = DatagramSocket(0, InetAddress.getByName(me)).use { s ->
        val ask = { for (st in listOf("urn:schemas-upnp-org:device:InternetGatewayDevice:1", "urn:schemas-upnp-org:service:WANIPConnection:1", "urn:schemas-upnp-org:service:WANPPPConnection:1")) { val b = "M-SEARCH * HTTP/1.1\r\nHOST: 239.255.255.250:1900\r\nMAN: \"ssdp:discover\"\r\nMX: 1\r\nST: $st\r\n\r\n".toByteArray(); s.send(DatagramPacket(b, b.size, InetAddress.getByName(host), port)) } }
        ask(); s.soTimeout = 400; val end = System.currentTimeMillis() + 2500; val seen = HashSet<String>(); var n = 0
        while (System.currentTimeMillis() < end && seen.size < 8) { val p = DatagramPacket(ByteArray(2048), 2048); try { s.receive(p) } catch (e: SocketTimeoutException) { if (n++ == 0) ask(); continue }
            val loc = Regex("(?im)^location:\\s*(\\S+)").find(String(p.data, 0, p.length))?.groupValues?.get(1) ?: continue; if (!seen.add(loc)) continue; val from = p.address.hostAddress ?: continue
            try { val u = URL(loc); if (u.protocol != "http" || u.host != from || !home(from)) continue; val x = http(loc).second
                for (m in Regex("<service>([\\s\\S]*?)</service>").findAll(x)) { val t = tag(m.groupValues[1], "serviceType"); if (!Regex(":WAN(IP|PPP)Connection:\\d$").containsMatchIn(t)) continue; val c = URL(u, tag(m.groupValues[1], "controlURL")); if (c.host != from) continue; return Gate(c.toString(), t, me, tag(soap(c.toString(), t, "GetExternalIPAddress").second, "NewExternalIPAddress")) } } catch (e: Exception) { } }
        null }
    private fun open(p: Int): String {
        val me = localIp(); if (p !in 1024..65535 || !home(me)) return ""; val t = System.currentTimeMillis()
        if (by != me || t - at > (if (gate != null) 600000 else 60000)) { gate = try { find(me) } catch (e: Exception) { null }; at = System.currentTimeMillis(); by = me }
        val g = gate ?: return ""; if (!Regex("^\\d+\\.\\d+\\.\\d+\\.\\d+$").matches(g.ext) || inside.containsMatchIn(g.ext) && !any) return ""
        for (e in listOf(p, 20000 + (Math.random() * 40000).toInt())) { val r = soap(g.url, g.type, "AddPortMapping", listOf("NewRemoteHost" to "", "NewExternalPort" to "$e", "NewProtocol" to "UDP", "NewInternalPort" to "$p", "NewInternalClient" to me, "NewEnabled" to "1", "NewPortMappingDescription" to "Talk Wi-Fi", "NewLeaseDuration" to "3600")); if (r.first == 200) return "${g.ext}:$e"; if (r.second.contains("<errorCode>725<")) return "" }
        return ""
    }
    /** Открыть снаружи порт к нашему UDP-порту: done получит «внешний адрес:порт» или "" (в своём потоке). */
    fun map(p: Int, done: (String) -> Unit) { try { pool.execute { done(try { open(p) } catch (e: Exception) { "" }) } } catch (e: Exception) { done("") } }
    /** Свой адрес в домашней сети среди найденных — просим для него дверь и отдаём собеседнику ещё один адрес. */
    fun extra(sdp: String, far: Boolean, add: (String) -> Unit) { if (!far) return; val m = Regex("^candidate:\\S+ 1 udp \\d+ (\\d+\\.\\d+\\.\\d+\\.\\d+) (\\d+) typ host", RegexOption.IGNORE_CASE).find(sdp) ?: return; val ip = m.groupValues[1]; val p = m.groupValues[2]; if (!inside.containsMatchIn(ip) || ip.startsWith("127.") || ip != localIp()) return; map(p.toInt()) { a -> val x = a.split(':'); if (x.size == 2) add("candidate:77$p 1 udp 1677729023 ${x[0]} ${x[1]} typ srflx raddr $ip rport $p generation 0") } }
}
