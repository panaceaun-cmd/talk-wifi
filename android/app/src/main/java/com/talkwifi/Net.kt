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
    ctx: Context, private var nick: String, private val mine: () -> Collection<String>,
    private val tokFor: (String) -> String, private val scanned: (String, ByteArray, String, String) -> Boolean, private val qrOpen: () -> Boolean,      // метка из QR-кода: какую показать этому устройству; годится ли присланная; показан ли сейчас наш код
    private val onMsg: (String, JSONObject) -> Unit,
    private val onVerify: (String, String, String, Boolean) -> Unit,         // последнее: устройство с таким именем уже есть
    private val onUnverify: (String) -> Unit,                 // устройство ушло или переподключилось: старый код больше не действует
    private val onAlert: (String) -> Unit,                    // проверка подлинности не пройдена
    private val onChange: () -> Unit
) {
    private val client = Nearby.getConnectionsClient(ctx)
    private val main = Handler(Looper.getMainLooper())
    private val myId = UUID.randomUUID().toString().take(8) + Ident.addr(Ident.pub()).take(8)      // номер запуска + начало адреса: контакты узнают друг друга ещё до соединения (подлинность потом доказывает ключ)
    private val okd = mutableSetOf<String>()                   // кому пользователь подтвердил код
    private val pendAt = mutableMapOf<String, Long>(); private val asking = mutableSetOf<String>()      // когда начали подключаться; Bluetooth-связь ждёт решения
    private fun pend(id: String) { pending += id; pendAt[id] = System.currentTimeMillis() }
    /** Зависшее подключение не должно мешать новым попыткам. */
    private fun unstick(id: String) { if (id in pending && System.currentTimeMillis() - (pendAt[id] ?: 0L) > (if (id in asking) 120000 else if (isLan(id)) 15000 else 30000)) { pending -= id; if (asking.remove(id)) try { client.disconnectFromEndpoint(id) } catch (e: Exception) { } } }
    /** Можно ли подключаться без сверки кода: это контакт или запомненное устройство (ключ всё равно проверяется в auth). */
    private fun free(id: String): Boolean {
        val u = uidOf(id); if (u.length != 16) return Trust.get(nm(id) ?: "") != null
        val g = u.drop(8); return mine().any { it.startsWith(g) } || Trust.all().values.any { it.take(8).lowercase() == g }
    }
    /** Сменить ник на ходу. */
    fun rename(n: String) { nick = n; lan.rename(n); connected.filter { !it.startsWith("m:") }.forEach { send(it, JSONObject().put("t", "hb").put("n", n)) }; if (!hush) try { client.stopAdvertising(); advertise(gen) } catch (e: Exception) { } }
    private val lanWait = mutableSetOf<String>()               // LAN-связь ждёт подтверждения кода пользователем
    private val heldId = mutableMapOf<String, JSONObject>()    // «паспорт» собеседника, пришедший раньше нашего подтверждения
    private fun isLan(id: String) = id.startsWith("L:")
    private val lan: LanLink = LanLink(ctx, myId, nick, object : LanLink.Cb {
        override fun onFound(id: String, nick: String, uid: String) {
            if (uid in tunneled && id !in connected) { if (canTry(id, uid)) { pend(id); lan.connect(id) }; return }   // уже общаемся через соседа
            names[id] = clean(nick); firstSeen.getOrPut(id) { System.currentTimeMillis() }
            if (canTry(id, uid)) { pend(id); lan.connect(id) }
            onChange()
        }
        override fun onLost(id: String) { if (id !in connected && !lan.isLinked(id)) names.remove(id); onChange() }
        override fun onFailed(id: String) { pending.remove(id); fails[id] = (fails[id] ?: 0) + 1; failAt[id] = System.currentTimeMillis(); tryTunnel(uidOf(id)) }
        override fun onLinked(id: String, nick: String) {
            pending.remove(id); fails.remove(id); failAt.remove(id)
            if (uidOf(id) in rejected) { lan.disconnect(id); return }      // пользователь отказал: не спрашиваем снова до «Обновить связь»
            names[id] = clean(nick); onUnverify(id)
            connected -= id; sess.remove(id); lanWait.remove(id); heldId.remove(id)
            session(id)
            expire(id)
            onChange()
        }
        override fun onData(id: String, b: ByteArray) { onBytes(id, b) }
        override fun onClosed(id: String) { dropped(id) }
        override fun onInfo() { onChange() }
    })
    private val service = "com.talkwifi.v1"
    private val uids = mutableMapOf<String, String>()          // id соединения Nearby -> uid устройства (одинаков для Nearby и Wi-Fi)
    private val found = mutableMapOf<String, String>()         // устройства, которые Nearby видит сейчас: id -> uid
    private val triedAt = mutableMapOf<String, Long>()
    private val rejected = mutableSetOf<String>()              // uid устройств, которым пользователь отказал
    private val lastRx = mutableMapOf<String, Long>()          // последнее «жив» от тех, кто умеет hb
    private val firstSeen = mutableMapOf<String, Long>()
    private val fails = mutableMapOf<String, Int>(); private val failAt = mutableMapOf<String, Long>()
    private val via = mutableMapOf<String, String>()           // uid устройства -> общий собеседник (связь с ним прямая)
    private val tnames = mutableMapOf<String, String>()        // имена тех, с кем знакомимся через соседа
    private val tunneled = mutableSetOf<String>()              // uid, с кем уже познакомились через соседа
    val viaAddrs = mutableSetOf<String>()                      // адреса этих устройств: показываем в списке «Рядом»
    var onIntro: (ByteArray, String, String) -> Unit = { _, _, _ -> }
    var nearbyErr = ""                                         // последняя ошибка поиска Bluetooth/Nearby — для «Проверки связи»
    private val bw = mutableMapOf<String, Int>()                // скорость связи Nearby: по ней видно, Bluetooth это или Wi-Fi без роутера
    fun lanInfo() = lan.info
    /** Вид прямой связи для полосы: router | ap | own | lan — местная сеть; bt | p2p | near — без роутера. */
    fun way(id: String): LanLink.Way = if (isLan(id)) lan.info.ways[id] ?: LanLink.Way("lan", "", "") else LanLink.Way(when (bw[id]) { BandwidthInfo.Quality.LOW -> "bt"; BandwidthInfo.Quality.MEDIUM, BandwidthInfo.Quality.HIGH -> "p2p"; else -> "near" }, "", "")
    /** Начало адреса устройства, видного рядом, но ещё не подключённого (у старых версий его нет). */
    fun tagOf(id: String) = uidOf(id).let { if (it.length == 16) it.drop(8) else "" }
    fun uid(id: String) = uidOf(id)
    /** Подключить того, кто рядом, прямо сейчас: забыть отказ и неудачи, не ждать очереди. */
    fun wake(id: String, tag: String) {
        forceUntil = maxOf(forceUntil, System.currentTimeMillis() + 20000); val u = if (id.isEmpty()) "" else uidOf(id)
        fun hit(x: String) = (u.isNotEmpty() && x == u) || (tag.isNotEmpty() && x.length == 16 && x.drop(8) == tag)
        rejected.removeAll { hit(it) }
        lan.known().forEach { k -> val x = k[0] as String; val lid = "L:$x"; if (hit(x)) { fails.remove(lid); failAt.remove(lid); if (canTry(lid, x)) { pend(lid); lan.connect(lid) } } }
        found.toMap().forEach { (i, x) -> if (hit(x)) { triedAt.remove(i); tryNearby(i, x) } }
        lan.look()
    }
    private fun nm(id: String) = names[id] ?: tnames[id]
    private fun isTun(id: String) = id.startsWith("T:")
    /** Обычно подключается тот, чей номер меньше; если за 3 секунды не вышло — пробует и второй (бывает, что один не слышит другого). */
    private fun canTry(id: String, uid: String): Boolean {
        val t = System.currentTimeMillis(); unstick(id)
        if (id in connected || id in pending || lan.isLinked(id) || uid in rejected || viaNearby(uid) && uids.none { it.value == uid && (it.key in connected || it.key in shade) }) return false      // по Bluetooth уже связаны — Wi-Fi всё равно лучше, переходим на него
        if (t - (failAt[id] ?: 0L) < minOf(4000L * (fails[id] ?: 0), 30000L)) return false
        return myId < uid || t < forceUntil || t - (firstSeen[id] ?: t) > 3000
    }
    /** Напрямую не пускает роутер, но есть общий собеседник: сверяем код и обмениваемся ключами через него. Прочитать или подменить обмен он не может. */
    private fun tryTunnel(uid: String) {
        val x = via[uid] ?: return; val id = "T:$uid"
        if ((fails["L:$uid"] ?: 0) < 2 || uid in rejected || uid in tunneled || x !in connected || sess.containsKey(id) || lan.isLinked("L:$uid") || viaNearby(uid)) return
        session(id); expire(id)
    }
    private fun dropTunnel(id: String) { val was = sess.remove(id) != null; remember.remove(id); lanWait.remove(id); heldId.remove(id); if (was) onUnverify(id) }
    /** Рассказать проверенным собеседникам, кого ещё видно в этой сети: так телефоны узнают друг о друге через ноутбук. */
    private fun gossip() {
        val direct = connected.filter { isLan(it) }; if (direct.isEmpty()) return
        val l = org.json.JSONArray()
        lan.known().take(30).forEach { (u, n, ip, p) -> l.put(JSONObject().put("i", u).put("n", n).put("a", ip).put("p", p).put("c", if ("L:$u" in direct) 1 else 0)) }
        direct.forEach { send(it, JSONObject().put("t", "lp").put("l", l)) }
    }
    private fun onGossip(id: String, j: JSONObject) {
        val l = j.getJSONArray("l")
        for (i in 0 until minOf(l.length(), 30)) {
            val o = l.getJSONObject(i); val u = o.getString("i"); if (u == myId || u.isEmpty() || u.length > 16) continue
            tnames["T:$u"] = clean(o.optString("n"))
            if (o.optInt("c") == 1) via[u] = id else if (via[u] == id) via.remove(u)
            lan.hint(u, o.optString("n"), o.optString("a"), o.optInt("p"))
        }
    }
    /** Кадр знакомства через соседа: либо нам, либо передать дальше (только между нашими прямыми собеседниками). */
    private fun onTunnel(id: String, j: JSONObject) {
        val d = j.getString("d"); if (d.length > 4000) return
        if (j.has("to")) {
            val to = "L:" + j.getString("to").take(16); if (!Core.relayOn || to !in connected || to == id) return
            send(to, JSONObject().put("t", "tn").put("from", uidOf(id)).put("n", names[id] ?: "?").put("d", d)); return
        }
        val u = j.getString("from").take(16); if (u == myId || u in rejected || u in tunneled) return
        via[u] = id; tnames["T:$u"] = clean(j.optString("n")); onBytes("T:$u", Base64.decode(d, Base64.NO_WRAP))
    }
    private var beats = 0
    private var gen = 0                                        // номер запуска поиска: старые повторы не мешают новым
    private fun uidOf(id: String) = if (isLan(id) || isTun(id)) id.substring(2) else uids[id] ?: id
    private fun viaNearby(uid: String) = uids.any { it.value == uid && (it.key in connected || it.key in pending || sess.containsKey(it.key)) }
    /** Нет ключей за 20 с — обрываем; ключи есть, но код ещё сверяют люди — даём 2 минуты. */
    private fun expire(id: String) {
        val s = sess[id]
        main.postDelayed({ if (s != null && sess[id] === s && !s.ready) txDisconnect(id) }, 20000)
        main.postDelayed({ if (s != null && sess[id] === s && id !in connected && id !in lanWait) txDisconnect(id) }, 120000)
    }
    private fun tryNearby(id: String, uid: String) {
        val t = System.currentTimeMillis(); unstick(id)
        if (id in connected || id in pending || sess.containsKey(id) || uid in rejected || lan.isLinked("L:$uid") || viaNearby(uid)) return
        // первым пробует тот, чей номер меньше; через 8 секунд — и второй: бывает, что один не видит другого
        if (!(myId < uid || t < forceUntil || t - (firstSeen[id] ?: t) > 8000) || t - (triedAt[id] ?: 0L) < 12000 + (myId.hashCode() and 4095)) return
        triedAt[id] = t; pend(id)
        client.requestConnection("$nick|$myId", id, cb, ConnectionOptions.Builder().setConnectionType(kind()).build()).addOnFailureListener { pending.remove(id) }
    }
    /** Каждые 5 секунд: «я жив» по Wi-Fi (обрыв сети не закрывает TCP сам) и повторное подключение к тем, кто снова рядом. */
    private val beat = object : Runnable {
        override fun run() {
            val t = System.currentTimeMillis()
            connected.filter { isLan(it) }.forEach { id ->
                send(id, JSONObject().put("t", "hb"))
                val l = lastRx[id]; if (l != null && t - l > 20000) txDisconnect(id)
            }
            if (beats++ % 2 == 0) gossip()
            lan.known().forEach { k -> val u = k[0] as String; val lid = "L:$u"; if (canTry(lid, u)) { pend(lid); lan.connect(lid) } }
            via.keys.toList().forEach { tryTunnel(it) }
            found.toMap().forEach { (id, uid) -> tryNearby(id, uid) }
            // поиск по Bluetooth на многих телефонах сам тихо останавливается: пока так никто не подключён — перезапускаем раз в 2 минуты, иначе раз в 10
            if (!hush && beats % (if (connected.any { !isLan(it) && !it.startsWith("m:") }) 120 else 24) == 0) rescan()
            main.postDelayed(this, 5000)
        }
    }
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
    private fun tx(id: String, bytes: ByteArray) { if (isTun(id)) via[id.substring(2)]?.let { send(it, JSONObject().put("t", "tn").put("to", id.substring(2)).put("d", b64(bytes))) } else if (isLan(id)) lan.send(id, bytes) else { val p = Payload.fromBytes(bytes); if (load.size > 3000) load.clear(); load[p.id] = id to bytes.size; client.sendPayload(id, p).addOnFailureListener { load.remove(p.id) } } }
    private fun txDisconnect(id: String) { try { if (isTun(id)) { if (sess.containsKey(id)) raw(id, JSONObject().put("t", "x")); dropTunnel(id) } else if (isLan(id)) lan.disconnect(id) else client.disconnectFromEndpoint(id) } catch (e: Exception) { } }
    private fun raw(id: String, o: JSONObject) = tx(id, o.toString().toByteArray())
    private val prov = mutableSetOf<String>(); private val noAuto = mutableSetOf<String>()      // подключили по Bluetooth без вопроса, пока на экране наш QR-код: без метки из него не пускаем
    private fun sendIdMsg(id: String, s: Secure) =
        send(id, JSONObject().put("t", "id").apply { val u = uidOf(id); if (u.length == 16) tokFor(u.drop(8)).let { if (it.isNotEmpty()) put("q", it) } }.put("k", b64(Ident.pub())).put("e", Ident.encPubB64()).put("sig", b64(Ident.sign(s.signData()))))
    private fun dropped(id: String) {
        val was = id in connected; shade -= id; load.entries.removeAll { it.value.first == id }
        connected -= id; pubs.remove(id); encPubs.remove(id); linkAddr.remove(id); lastRx.remove(id); firstSeen.remove(id); via.entries.removeAll { it.value == id }; onUnverify(id); if (was) onDown(id)
        pending.remove(id); sess.remove(id); remember.remove(id); lanWait.remove(id); heldId.remove(id); okd.remove(id); asking.remove(id); prov.remove(id); bw.remove(id); onChange()
    }
    private fun b64(b: ByteArray) = Base64.encodeToString(b, Base64.NO_WRAP)

    private fun flood(id: String): Boolean {
        val q = hits.getOrPut(id) { ArrayDeque() }; val now = System.currentTimeMillis()
        q.addLast(now); while (q.isNotEmpty() && now - q.first() > 1000) q.removeFirst()
        return q.size > 1200           // передача файла и звонки через сеть дают сотни пакетов в секунду
    }
    private fun session(id: String): Secure {
        val s = sess.getOrPut(id) { Secure() }
        if (!s.kSent) { s.kSent = true; raw(id, JSONObject().put("t", "k").put("p", s.publicKey())) }
        return s
    }
    private fun alert(id: String, nick: String) { onAlert(nick); txDisconnect(id) }

    private fun auth(id: String, s: Secure, j: JSONObject) {
        if (id in pubs) return                                      // уже проверен: повтор паспорта
        val nm = nm(id) ?: return
        val pub = Base64.decode(j.getString("k"), Base64.NO_WRAP); val sig = Base64.decode(j.getString("sig"), Base64.NO_WRAP); val q = j.optString("q")
        if (id in lanWait) {                                        // ждём, пока пользователь подтвердит код
            heldId[id] = j; if (q.isNotEmpty() && pub.size <= 200 && Ident.verify(pub, s.verifyData(), sig)) scanned(q, pub, j.optString("e"), nm); return      // он отсканировал наш QR-код: станет контактом, и код не нужен
        }
        if (id in prov) { prov -= id; if (pub.size > 200 || !Ident.verify(pub, s.verifyData(), sig) || !(Ident.addr(pub) in mine() || scanned(q, pub, j.optString("e"), nm))) { noAuto += uidOf(id); txDisconnect(id); return } }
        if (pub.size > 200 || !Ident.verify(pub, s.verifyData(), sig)) { alert(id, nm); return }   // нет подтверждения владения ключом
        val fp = Ident.fpFull(pub); val ad = Ident.addr(pub); val tru = fp in Trust.all().values
        if (!okd.remove(id) && !tru && ad !in mine()) { alert(id, nm); return }                       // выдаёт себя за знакомое устройство, а ключ чужой
        if (remember.remove(id) && !tru) Trust.set(if (Trust.get(nm) != null) "$nm · ${fp.take(4)}" else nm, fp)      // два устройства с одним ником — не подделка: помним оба
        if (isTun(id)) {                                            // познакомились через соседа: дальше работает сеть ретрансляции (сообщения и голос)
            if (tunneled.add(id.substring(2))) { names.remove("L:" + id.substring(2)); viaAddrs.add(ad); onIntro(pub, j.optString("e"), nm) }
            main.postDelayed({ dropTunnel(id) }, 15000); onChange(); return
        }
        val old = linkAddr.entries.firstOrNull { it.value == ad && it.key != id && (it.key in connected || it.key in shade) }?.key
        if (old != null && !(isLan(id) && !isLan(old) && !isTun(old))) { txDisconnect(id); return }   // это устройство уже подключено другим способом
        pubs[id] = pub; linkAddr[id] = ad
        j.optString("e").let { if (it.length in 1..200) encPubs[id] = it }
        connected += id; onAuthed(id, pub); if (old != null) main.postDelayed({ if (id in connected) txDisconnect(old) }, 1500); onChange()      // связь по Bluetooth больше не нужна
    }

    private val cb = object : ConnectionLifecycleCallback() {
        override fun onConnectionInitiated(id: String, info: ConnectionInfo) {
            val nm = clean(info.endpointName.substringBeforeLast('|')); names[id] = nm
            if ('|' in info.endpointName) uids[id] = info.endpointName.substringAfterLast('|')
            if (uidOf(id) in rejected) { client.rejectConnection(id); return }
            asking += id
            if (free(id)) client.acceptConnection(id, payloadCb)                    // контакт или запомненное устройство: без кода
            else if (qrOpen() && uidOf(id).length == 16 && uidOf(id) !in noAuto) { prov += id; client.acceptConnection(id, payloadCb) }      // на экране наш QR-код: скорее всего, это тот, кто его отсканировал; проверим в auth
            else onVerify(id, nm, info.authenticationDigits, Trust.get(nm) != null)                        // новое: ждём подтверждения кода
        }
        override fun onConnectionResult(id: String, r: ConnectionResolution) {
            pending.remove(id); asking.remove(id)
            if (r.status.isSuccess) {
                session(id)
                expire(id)
            } else {
                sess.remove(id); remember.remove(id); okd.remove(id); onUnverify(id)
                if (r.status.statusCode == ConnectionsStatusCodes.STATUS_CONNECTION_REJECTED) rejected += uidOf(id)
            }
            onChange()
        }
        override fun onDisconnected(id: String) { dropped(id) }
        override fun onBandwidthChanged(id: String, b: BandwidthInfo) { bw[id] = b.quality; onChange() }
    }
    private val payloadCb = object : PayloadCallback() {
        override fun onPayloadReceived(id: String, p: Payload) { p.asBytes()?.let { onBytes(id, it) } }
        override fun onPayloadTransferUpdate(id: String, u: PayloadTransferUpdate) { if (u.status != PayloadTransferUpdate.Status.IN_PROGRESS) load.remove(u.payloadId) }
    }
    private fun onBytes(id: String, bytes: ByteArray) {
        run {
            if (bytes.isEmpty() || bytes.size > 70000 || flood(id)) { txDisconnect(id); return }
            try {
                if (lastRx.containsKey(id)) lastRx[id] = System.currentTimeMillis()
                if (bytes[0] == 0x42.toByte()) {                       // бинарный пакет сети ретрансляции
                    val bs = sess[id]; if (bs != null && bs.ready && (id in connected || id in shade)) onBin(id, bs.decrypt(bytes.copyOfRange(1, bytes.size)))
                    return
                }
                val j = JSONObject(String(bytes)); val t = j.getString("t")
                if (t == "x" && isTun(id)) { dropTunnel(id); return }
                if (t == "k" && isTun(id)) sess[id]?.let { if (it.ready && it.peerEph != j.getString("p")) dropTunnel(id) }      // собеседник начал заново
                val s = sess[id] ?: if (t == "k") session(id) else return
                when (t) {
                    "k" -> if (!s.ready) {
                        s.accept(j.getString("p")); if (isTun(id)) expire(id)
                        if ((isLan(id) || isTun(id)) && !free(id)) { lanWait.add(id); onVerify(id, nm(id) ?: "?", s.sas(), Trust.get(nm(id) ?: "") != null) }   // новое устройство по Wi-Fi: сверка кода
                        else sendIdMsg(id, s)
                    }
                    "e" -> if (s.ready) {
                        val inner = JSONObject(String(s.decrypt(Base64.decode(j.getString("d"), Base64.NO_WRAP))))
                        if (inner.optString("t") == "lp") { if (id in connected && isLan(id)) onGossip(id, inner) }
                        else if (inner.optString("t") == "tn") { if (id in connected && isLan(id)) onTunnel(id, inner) }
                        else if (inner.optString("t") == "hb") { if (id in connected) { if (isLan(id)) lastRx[id] = System.currentTimeMillis(); inner.optString("n").let { if (it.isNotEmpty()) { names[id] = clean(it); onChange() } } } }
                        else if (id in connected || id in shade) onMsg(id, inner) else if (inner.getString("t") == "id") auth(id, s, inner)
                    }
                }
            } catch (e: Exception) { txDisconnect(id) }
        }
    }
    private val disc = object : EndpointDiscoveryCallback() {
        override fun onEndpointFound(id: String, info: DiscoveredEndpointInfo) {
            val parts = info.endpointName.split('|')
            names[id] = clean(parts[0]); val uid = parts.getOrElse(1) { "" }
            uids[id] = uid; found[id] = uid; foundAt[id] = System.currentTimeMillis(); firstSeen.getOrPut(id) { System.currentTimeMillis() }; tryNearby(id, uid)
            onChange()
        }
        override fun onEndpointLost(id: String) { found.remove(id); firstSeen.remove(id); if (id !in connected) names.remove(id); onChange() }
    }

    /** Человека добавили в контакты, пока ждали сверки кода: код больше не нужен. */
    fun recheck(ids: List<String>) { ids.forEach { if (uidOf(it).length == 16 && free(it)) { onUnverify(it); accept(it, false) } }
        sess.toMap().forEach { (id, s) -> val u = uidOf(id); if (id !in lanWait && id !in pubs && u.length == 16 && tokFor(u.drop(8)).isNotEmpty()) sendIdMsg(id, s) } }      // код мы уже подтвердили, а потом отсканировали QR: повторяем паспорт с меткой
    fun accept(id: String, rememberDevice: Boolean) {
        if (rememberDevice) remember += id
        if (isLan(id) || isTun(id)) {
            if (!lanWait.remove(id)) return; okd += id
            val s = sess[id] ?: return
            sendIdMsg(id, s); heldId.remove(id)?.let { auth(id, s, it) }
        } else { okd += id; client.acceptConnection(id, payloadCb) }
    }
    fun reject(id: String) {
        rejected += uidOf(id)
        pending.remove(id)
        if (isTun(id)) txDisconnect(id) else if (isLan(id)) { lanWait.remove(id); heldId.remove(id); sess.remove(id); remember.remove(id); lan.disconnect(id) } else client.rejectConnection(id)
    }
    fun start() {
        nearbyErr = ""; gen++; if (!hush) { advertise(gen); discover(gen) }
        lan.start()
        main.removeCallbacks(beat); main.postDelayed(beat, 5000)
    }
    @Volatile private var hush = false
    /** Пауза поиска по Bluetooth на время закачки обновления. Уже установленные связи и Wi-Fi не затрагиваются. */
    fun quiet(on: Boolean) {
        if (hush == on) return; hush = on
        if (on) { gen++; try { client.stopDiscovery(); client.stopAdvertising() } catch (e: Exception) { } } else { gen++; advertise(gen); discover(gen) }
    }
    private val foundAt = mutableMapOf<String, Long>()
    private fun rescan() {
        val g = gen; val t = System.currentTimeMillis(); try { client.stopDiscovery() } catch (e: Exception) { }
        main.postDelayed({ if (g == gen && !hush) discover(g) }, 700)
        main.postDelayed({ found.keys.filter { (foundAt[it] ?: 0L) < t && it !in connected && it !in pending }.forEach { found.remove(it); firstSeen.remove(it); names.remove(it) }; onChange() }, 40000)      // кого не нашли заново — ушли
    }
    /** Работает своя сеть без роутера: Bluetooth не должен её разрывать. */
    var directOn: () -> Boolean = { false }
    fun onWifi() = lan.onWifi()
    fun hotspot() = lan.hotspot()
    fun via(pre: String) = lan.via(pre)
    fun ipOf(id: String) = lan.ipOf(id)
    fun look() = lan.look()
    /** В общей Wi-Fi сети Bluetooth-связь не должна выбивать телефон из этой сети: там его ищет компьютер. */
    private fun kind() = if (lan.onWifi() || directOn()) ConnectionType.NON_DISRUPTIVE else ConnectionType.BALANCED
    private fun already(e: Exception) = (e as? com.google.android.gms.common.api.ApiException)?.statusCode in listOf(ConnectionsStatusCodes.STATUS_ALREADY_ADVERTISING, ConnectionsStatusCodes.STATUS_ALREADY_DISCOVERING)
    // Bluetooth/Wi-Fi могли быть выключены или разрешение ещё не выдано: пробуем снова, пока не получится.
    private fun advertise(g: Int) {
        client.startAdvertising("$nick|$myId", service, cb, AdvertisingOptions.Builder().setStrategy(Strategy.P2P_CLUSTER).setConnectionType(kind()).build())
            .addOnSuccessListener { nearbyErr = "" }
            .addOnFailureListener { e -> if (already(e)) return@addOnFailureListener; nearbyErr = e.message ?: "?"; onChange(); main.postDelayed({ if (g == gen) advertise(g) }, 15000) }
    }
    private fun discover(g: Int) {
        client.startDiscovery(service, disc, DiscoveryOptions.Builder().setStrategy(Strategy.P2P_CLUSTER).build())
            .addOnFailureListener { e -> if (already(e)) return@addOnFailureListener; nearbyErr = e.message ?: "?"; onChange(); main.postDelayed({ if (g == gen) discover(g) }, 15000) }
    }
    /** «Обновить связь»: забыть устаревший список, закрыть зависшие подключения, заново запустить поиск и дать запросить подключение любой стороне. */
    fun refresh() {
        forceUntil = System.currentTimeMillis() + 20000
        pending.clear(); asking.clear(); rejected.clear(); triedAt.clear(); found.clear(); fails.clear(); failAt.clear()
        sess.filter { !it.value.ready }.keys.toList().forEach { txDisconnect(it); sess.remove(it); remember.remove(it) }
        names.keys.removeAll { it !in connected && !sess.containsKey(it) && !it.startsWith("m:") }
        try { client.stopDiscovery(); client.stopAdvertising() } catch (e: Exception) { }
        lan.refresh()
        start()
        onChange()
    }
    /** Сеть сменилась: за несколько секунд проверяем все связи по Wi-Fi, мёртвые рвём и сразу ищем заново. */
    fun check() {
        val t = System.currentTimeMillis(); connected.filter { isLan(it) }.forEach { send(it, JSONObject().put("t", "hb")) }
        main.postDelayed({ connected.filter { isLan(it) && (lastRx[it] ?: Long.MAX_VALUE) < t }.forEach { txDisconnect(it) } }, 7500)
        fails.clear(); failAt.clear(); lan.refresh()
    }
    fun stop() { gen++; main.removeCallbacks(beat); client.stopAllEndpoints(); client.stopAdvertising(); client.stopDiscovery(); lan.stop(); sess.clear(); connected.clear(); shade.clear(); load.clear() }
    /** Отправка только по зашифрованному каналу (до проверки подлинности — только служебное сообщение «id»). */
    fun sendBin(id: String, b: ByteArray) {
        val s = sess[id] ?: return; if (!s.ready || id !in connected && id !in shade) return
        tx(id, byteArrayOf(0x42) + s.encrypt(b))
    }
    // ---- связь по Bluetooth «в тени»: у одного из двоих включён мобильный интернет, и оба идут через него. Соединение не рвём: пропадёт интернет — оно тут же вернётся.
    val shade = mutableSetOf<String>()
    fun blue() = connected.filter { !isLan(it) && !isTun(it) && !it.startsWith("m:") }
    fun hide(id: String) { if (id !in connected || isLan(id)) return; connected -= id; shade += id; onDown(id); onChange() }
    fun show(id: String) { if (!shade.remove(id)) return; val p = pubs[id] ?: return; connected += id; onAuthed(id, p); onChange() }
    private val load = java.util.concurrent.ConcurrentHashMap<Long, Pair<String, Int>>()
    /** Bluetooth не успевает: новое место игрока важнее старого, поэтому лишнее не ставим в очередь (иначе она растёт до минут). */
    fun jam(id: String?) = id != null && !isLan(id) && load.values.sumOf { if (it.first == id) it.second else 0 } > 5000
    fun send(id: String, o: JSONObject) {
        if (id.startsWith("m:")) { routeJson(id.removePrefix("m:"), o); return }
        val s = sess[id] ?: return; if (!s.ready) return
        if (id !in connected && id !in shade && o.optString("t") != "id") return
        raw(id, JSONObject().put("t", "e").put("d", b64(s.encrypt(o.toString().toByteArray()))))
    }
}
