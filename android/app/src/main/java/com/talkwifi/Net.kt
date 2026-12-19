package com.talkwifi

import android.content.Context
import android.os.Handler
import android.os.Looper
import android.util.Base64
import com.google.android.gms.nearby.Nearby
import com.google.android.gms.nearby.connection.*
import org.json.JSONObject
import java.util.UUID

/**
 * Автопоиск без интернета: Google Nearby (Bluetooth/Wi-Fi) и общая Wi-Fi сеть (LanLink — для связи с Windows). Подключение защищено так:
 * 1) новое устройство — сверка 4-значного кода на обоих устройствах (+ «запомнить»);
 * 2) запомненное устройство — подключается без кода, но обязано подписать сеанс своим постоянным ключом;
 * 3) все сообщения шифруются сквозным шифрованием (ECDH + AES-GCM).
 */
class Net(
    ctx: Context, private val nick: String,
    private val onMsg: (String, JSONObject) -> Unit,
    private val onVerify: (String, String, String) -> Unit,
    private val onAlert: (String) -> Unit,                    // проверка подлинности не пройдена
    private val onChange: () -> Unit
) {
    private val client = Nearby.getConnectionsClient(ctx)
    private val main = Handler(Looper.getMainLooper())
    private val myId = UUID.randomUUID().toString().take(8)
    private val lanWait = mutableSetOf<String>()               // LAN-связь ждёт подтверждения кода пользователем
    private val heldId = mutableMapOf<String, JSONObject>()    // «паспорт» собеседника, пришедший раньше нашего подтверждения
    private fun isLan(id: String) = id.startsWith("L:")
    private val lan: LanLink = LanLink(ctx, myId, nick, object : LanLink.Cb {
        override fun onFound(id: String, nick: String, uid: String) {
            names[id] = clean(nick)
            if (id !in connected && id !in pending && !lan.isLinked(id) && (myId < uid || System.currentTimeMillis() < forceUntil)) { pending += id; lan.connect(id) }
            onChange()
        }
        override fun onLost(id: String) { if (id !in connected && !lan.isLinked(id)) names.remove(id); onChange() }
        override fun onFailed(id: String) { pending.remove(id) }
        override fun onLinked(id: String, nick: String) {
            pending.remove(id); names[id] = clean(nick)
            connected -= id; sess.remove(id); lanWait.remove(id); heldId.remove(id)
            session(id)
            main.postDelayed({ if (id !in connected && id !in lanWait && sess.containsKey(id)) txDisconnect(id) }, 20000)   // не прошёл проверку вовремя
            onChange()
        }
        override fun onData(id: String, b: ByteArray) { onBytes(id, b) }
        override fun onClosed(id: String) { dropped(id) }
    })
    private val service = "com.talkwifi.v1"
    val names = mutableMapOf<String, String>()
    val connected = mutableSetOf<String>()           // только после обмена ключами И проверки подлинности
    private val pending = mutableSetOf<String>()
    private val sess = mutableMapOf<String, Secure>()
    private val remember = mutableSetOf<String>()
    @Volatile private var forceUntil = 0L                  // после «Обновить связь» подключение может запросить любая сторона
    val pubs = mutableMapOf<String, ByteArray>()         // endpointId -> постоянный ключ устройства (после проверки)
    val encPubs = mutableMapOf<String, String>()         // endpointId -> ключ шифрования для сообщений офлайн
    val linkAddr = mutableMapOf<String, String>()        // endpointId -> адрес в сети ретрансляции
    var onAuthed: (String, ByteArray) -> Unit = { _, _ -> }
    var onBin: (String, ByteArray) -> Unit = { _, _ -> }
    var onDown: (String) -> Unit = {}
    var routeJson: (String, JSONObject) -> Unit = { _, _ -> }   // отправка пакета «через сеть» (id вида m:адрес)
    private val hits = mutableMapOf<String, ArrayDeque<Long>>()

    private fun clean(s: String) = s.filter { !it.isISOControl() }.take(20).ifBlank { "?" }
    private fun tx(id: String, bytes: ByteArray) { if (isLan(id)) lan.send(id, bytes) else client.sendPayload(id, Payload.fromBytes(bytes)) }
    private fun txDisconnect(id: String) { try { if (isLan(id)) lan.disconnect(id) else client.disconnectFromEndpoint(id) } catch (e: Exception) { } }
    private fun raw(id: String, o: JSONObject) = tx(id, o.toString().toByteArray())
    private fun sendIdMsg(id: String, s: Secure) =
        send(id, JSONObject().put("t", "id").put("k", b64(Ident.pub())).put("e", Ident.encPubB64()).put("sig", b64(Ident.sign(s.signData()))))
    private fun dropped(id: String) {
        connected -= id; pubs.remove(id); encPubs.remove(id); linkAddr.remove(id); onDown(id)
        pending.remove(id); sess.remove(id); remember.remove(id); lanWait.remove(id); heldId.remove(id); onChange()
    }
    private fun b64(b: ByteArray) = Base64.encodeToString(b, Base64.NO_WRAP)

    private fun flood(id: String): Boolean {
        val q = hits.getOrPut(id) { ArrayDeque() }; val now = System.currentTimeMillis()
        q.addLast(now); while (q.isNotEmpty() && now - q.first() > 1000) q.removeFirst()
        return q.size > 400            // звонки через ретрансляцию дают десятки пакетов в секунду
    }
    private fun session(id: String): Secure {
        val s = sess.getOrPut(id) { Secure() }
        if (!s.kSent) { s.kSent = true; raw(id, JSONObject().put("t", "k").put("p", s.publicKey())) }
        return s
    }
    private fun alert(id: String, nick: String) { onAlert(nick); txDisconnect(id) }

    private fun auth(id: String, s: Secure, j: JSONObject) {
        if (id in lanWait) { heldId[id] = j; return }               // ждём, пока пользователь подтвердит код
        val nm = names[id] ?: return
        val pub = Base64.decode(j.getString("k"), Base64.NO_WRAP); val sig = Base64.decode(j.getString("sig"), Base64.NO_WRAP)
        if (pub.size > 200 || !Ident.verify(pub, s.verifyData(), sig)) { alert(id, nm); return }   // нет подтверждения владения ключом
        val fp = Ident.fpFull(pub); val known = Trust.get(nm)
        if (known != null && known != fp) { alert(id, nm); return }                                  // под знакомым ником чужой ключ
        if (known == null && remember.remove(id)) Trust.set(nm, fp)
        val ad = Ident.addr(pub)
        if (linkAddr.any { it.value == ad && it.key != id && it.key in connected }) { txDisconnect(id); return }   // это устройство уже подключено другим способом
        pubs[id] = pub; linkAddr[id] = ad
        j.optString("e").let { if (it.length in 1..200) encPubs[id] = it }
        connected += id; onAuthed(id, pub); onChange()
    }

    private val cb = object : ConnectionLifecycleCallback() {
        override fun onConnectionInitiated(id: String, info: ConnectionInfo) {
            val nm = clean(info.endpointName.substringBeforeLast('|')); names[id] = nm
            if (Trust.get(nm) != null) client.acceptConnection(id, payloadCb)      // запомненное устройство: без кода
            else onVerify(id, nm, info.authenticationDigits)                        // новое: ждём подтверждения кода
        }
        override fun onConnectionResult(id: String, r: ConnectionResolution) {
            pending.remove(id)
            if (r.status.isSuccess) {
                session(id)
                main.postDelayed({ if (id !in connected && sess.containsKey(id)) txDisconnect(id) }, 20000)   // не прошёл проверку вовремя
            } else { sess.remove(id); remember.remove(id) }
            onChange()
        }
        override fun onDisconnected(id: String) { dropped(id) }
    }
    private val payloadCb = object : PayloadCallback() {
        override fun onPayloadReceived(id: String, p: Payload) { p.asBytes()?.let { onBytes(id, it) } }
        override fun onPayloadTransferUpdate(id: String, u: PayloadTransferUpdate) {}
    }
    private fun onBytes(id: String, bytes: ByteArray) {
        run {
            if (bytes.isEmpty() || bytes.size > 70000 || flood(id)) { txDisconnect(id); return }
            try {
                if (bytes[0] == 0x42.toByte()) {                       // бинарный пакет сети ретрансляции
                    val bs = sess[id]; if (bs != null && bs.ready && id in connected) onBin(id, bs.decrypt(bytes.copyOfRange(1, bytes.size)))
                    return
                }
                val j = JSONObject(String(bytes)); val t = j.getString("t")
                val s = sess[id] ?: if (t == "k") session(id) else return
                when (t) {
                    "k" -> if (!s.ready) {
                        s.accept(j.getString("p"))
                        if (isLan(id) && Trust.get(names[id] ?: "") == null) { lanWait.add(id); onVerify(id, names[id] ?: "?", s.sas()) }   // новое устройство по Wi-Fi: сверка кода
                        else sendIdMsg(id, s)
                    }
                    "e" -> if (s.ready) {
                        val inner = JSONObject(String(s.decrypt(Base64.decode(j.getString("d"), Base64.NO_WRAP))))
                        if (id in connected) onMsg(id, inner) else if (inner.getString("t") == "id") auth(id, s, inner)
                    }
                }
            } catch (e: Exception) { txDisconnect(id) }
        }
    }
    private val disc = object : EndpointDiscoveryCallback() {
        override fun onEndpointFound(id: String, info: DiscoveredEndpointInfo) {
            val parts = info.endpointName.split('|')
            names[id] = clean(parts[0]); val uid = parts.getOrElse(1) { "" }
            if (id !in connected && id !in pending && (myId < uid || System.currentTimeMillis() < forceUntil)) {
                pending += id
                client.requestConnection("$nick|$myId", id, cb).addOnFailureListener { pending.remove(id) }
            }
            onChange()
        }
        override fun onEndpointLost(id: String) { if (id !in connected) names.remove(id); onChange() }
    }

    fun accept(id: String, rememberDevice: Boolean) {
        if (rememberDevice) remember += id
        if (isLan(id)) {
            if (!lanWait.remove(id)) return
            val s = sess[id] ?: return
            sendIdMsg(id, s); heldId.remove(id)?.let { auth(id, s, it) }
        } else client.acceptConnection(id, payloadCb)
    }
    fun reject(id: String) {
        pending.remove(id)
        if (isLan(id)) { lanWait.remove(id); heldId.remove(id); sess.remove(id); remember.remove(id); lan.disconnect(id) } else client.rejectConnection(id)
    }
    fun start() {
        val s = Strategy.P2P_CLUSTER
        client.startAdvertising("$nick|$myId", service, cb, AdvertisingOptions.Builder().setStrategy(s).build())
        client.startDiscovery(service, disc, DiscoveryOptions.Builder().setStrategy(s).build())
        lan.start()
    }
    /** «Обновить связь»: забыть устаревший список, закрыть зависшие подключения, заново запустить поиск и дать запросить подключение любой стороне. */
    fun refresh() {
        forceUntil = System.currentTimeMillis() + 20000
        pending.clear()
        sess.keys.filter { it !in connected && it !in lanWait }.toList().forEach { txDisconnect(it); sess.remove(it); remember.remove(it) }
        names.keys.removeAll { it !in connected && !it.startsWith("m:") }
        try { client.stopDiscovery(); client.stopAdvertising() } catch (e: Exception) { }
        lan.refresh()
        start()
        onChange()
    }
    fun stop() { client.stopAllEndpoints(); client.stopAdvertising(); client.stopDiscovery(); lan.stop(); sess.clear(); connected.clear() }
    /** Отправка только по зашифрованному каналу (до проверки подлинности — только служебное сообщение «id»). */
    fun sendBin(id: String, b: ByteArray) {
        val s = sess[id] ?: return; if (!s.ready || id !in connected) return
        tx(id, byteArrayOf(0x42) + s.encrypt(b))
    }
    fun send(id: String, o: JSONObject) {
        if (id.startsWith("m:")) { routeJson(id.removePrefix("m:"), o); return }
        val s = sess[id] ?: return; if (!s.ready) return
        if (id !in connected && o.optString("t") != "id") return
        raw(id, JSONObject().put("t", "e").put("d", b64(s.encrypt(o.toString().toByteArray()))))
    }
}
