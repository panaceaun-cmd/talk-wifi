package com.talkwifi

import android.app.Application
import android.content.Intent
import android.graphics.Bitmap
import android.graphics.BitmapFactory
import android.net.Uri
import android.os.Handler
import android.os.Looper
import android.os.PowerManager
import android.util.Base64
import android.widget.Toast
import androidx.compose.runtime.*
import androidx.compose.runtime.snapshots.SnapshotStateList
import androidx.compose.ui.graphics.ImageBitmap
import androidx.compose.ui.graphics.asImageBitmap
import androidx.core.content.ContextCompat
import org.json.JSONArray
import org.json.JSONObject
import org.webrtc.VideoTrack
import java.io.ByteArrayOutputStream
import java.security.SecureRandom
import java.util.UUID
import java.util.concurrent.Executors

data class Msg(val mine: Boolean, val text: String, val mid: String = "")
data class GMember(val addr: String, val pub: String, val ek: String, val name: String)
data class Group(val id: String, val name: String, val members: List<GMember>, val tmp: Boolean = false)       // tmp — «комната» разговора, к которому добавили людей; в списке групп не видна
data class FileOffer(val id: String, val fid: String, val name: String, val size: Long)
data class Contact(val addr: String, val pub: String, val ek: String, val name: String, val photo: Boolean, val implicit: Boolean = false)
data class CallRec(val key: String, val name: String, val dir: String, val mode: String, val t: Long, val dur: Int = 0)   // dir: out | in | miss
data class OutItem(val mid: String, val dst: String, val sealed: String, val t: Long, val tries: Int = 0, val last: Long = 0)

/** Всё состояние и логика приложения. Данные о звонках, контактах и переписке хранятся только на телефоне (зашифрованно). */
object Core {
    lateinit var app: Application
    private var inited = false
    private val main = Handler(Looper.getMainLooper())
    private val io = Executors.newSingleThreadExecutor()
    val store by lazy { Store(app) }
    private val prefs get() = app.getSharedPreferences("p", 0)
    fun ui(r: () -> Unit) { if (Looper.myLooper() == Looper.getMainLooper()) r() else main.post(r) }
    private fun now() = System.currentTimeMillis()
    private fun b64(b: ByteArray) = Base64.encodeToString(b, Base64.NO_WRAP)

    // ---- состояние для экрана ----
    var lang by mutableStateOf("ru")
    var nick by mutableStateOf("")
    var started by mutableStateOf(false)
    var tick by mutableIntStateOf(0)
    var tab by mutableIntStateOf(0)                           // 0 рядом | 1 контакты | 2 звонки | 3 ещё
    var open by mutableStateOf<String?>(null)                 // id устройства, "c:<адрес>" или "g:<id>"
    var appVisible = false
    var ringFrom by mutableStateOf<String?>(null)
    var ringMode by mutableStateOf("a")
    var ringGid by mutableStateOf<String?>(null)
    private var ringRelay = false
    var state by mutableStateOf("idle")                       // idle | ringing | talk
    var mode by mutableStateOf("a")                           // a звонок | w рация | v видео
    var gcall by mutableStateOf<String?>(null)
    var peer by mutableStateOf<String?>(null)
    var peersIn by mutableIntStateOf(0)
    var talking by mutableStateOf(false)
    var muted by mutableStateOf(false)
    var speaker by mutableStateOf(false)
    var camOn by mutableStateOf(false)                        // моя камера включена
    var camErr by mutableStateOf(false)
    val invited = mutableStateMapOf<String, Long>()           // кого зовём в идущий разговор: адрес -> когда
    var callNote by mutableStateOf("")                        // «Вера — не отвечает»
    private var had = false                                   // в групповом разговоре уже кто-то был
    private val rtracks = mutableMapOf<String, VideoTrack>()  // видео собеседников, в том числе временно выключенное
    private val lost = mutableMapOf<String, Long>()           // связь с участником звонка прервалась: id -> когда
    var offerIn by mutableStateOf<FileOffer?>(null)
    var alertNick by mutableStateOf<String?>(null)
    var localVideo by mutableStateOf<VideoTrack?>(null)
    var relayOn by mutableStateOf(true)
    var awakeOn by mutableStateOf(true)                       // «Всегда на связи»: не засыпать при погашенном экране
    var relayKb by mutableLongStateOf(0L)
    var photoVer by mutableIntStateOf(0)
    var resumeTick by mutableIntStateOf(0)
    var refreshing by mutableStateOf(false)
    var upd by mutableStateOf("")                             // "" | checking | none | available | downloading | ready | need_perm | error | norepo
    var updInfo by mutableStateOf("")
    var updPct by mutableIntStateOf(0)
    private var updRel: Updater.Release? = null
    private var updFile: java.io.File? = null
    private val updIo = Executors.newSingleThreadExecutor()
    val myFp: String by lazy { try { Ident.short(Ident.fpFull(Ident.pub())) } catch (e: Exception) { "?" } }
    val myAddr: String by lazy { Ident.addr(Ident.pub()) }
    val verifyQ = mutableStateListOf<Triple<String, String, String>>()
    val remoteVideos = mutableStateMapOf<String, VideoTrack>()
    val groups = mutableStateMapOf<String, Group>()
    val contacts = mutableStateMapOf<String, Contact>()
    val callLog = mutableStateListOf<CallRec>()
    val outbox = mutableStateListOf<OutItem>()                // сообщения, ожидающие доставки
    val acked = mutableStateListOf<String>()                  // доставленные (подтверждены получателем)
    private val seenMids = LinkedHashSet<String>()            // уже принятые сообщения (защита от повторов)
    private val chats = mutableMapOf<String, SnapshotStateList<Msg>>()   // ключ: ник, "c:<адрес>" или "g:<id>"
    private val pendingWipes = mutableSetOf<String>()
    private val photoCache = mutableMapOf<String, ImageBitmap?>()

    // ---- сеть и звонки ----
    var net: Net? = null
    var mesh: Mesh? = null
    var files: Files? = null
    var media: LocalMedia? = null
    private val calls = mutableMapOf<String, Call>()
    private var voice: RelayVoice? = null                     // голос через сеть ретрансляции (1:1 и группа)
    private val vparts = mutableSetOf<String>()               // адреса участников такого звонка
    private var gRelay = false
    private val gj = mutableMapOf<String, MutableMap<String, Long>>()
    private var myTs = 0L
    private var wl: PowerManager.WakeLock? = null
    private var curRec: CallRec? = null
    private var talkStart = 0L
    private var ringtone: android.media.Ringtone? = null
    private fun startRing() { try { if (ringtone == null) ringtone = android.media.RingtoneManager.getRingtone(app, android.media.RingtoneManager.getDefaultUri(android.media.RingtoneManager.TYPE_RINGTONE)); ringtone?.play() } catch (e: Exception) { } }
    private fun stopRing() { try { ringtone?.stop() } catch (e: Exception) { } }
    /** Автозапуск после перезагрузки телефона — только если пользователь не нажимал «Выйти». */
    fun shouldAutostart() = prefs.getBoolean("auto", false) && nick.isNotBlank()

    fun chat(k: String) = chats.getOrPut(k) { mutableStateListOf() }
    fun addrOf(id: String): String? = if (id.startsWith("m:")) id.removePrefix("m:") else net?.linkAddr?.get(id)
    fun keyFor(id: String): String? { val a = addrOf(id); return if (a != null && contacts.containsKey(a)) "c:$a" else net?.names?.get(id) }
    fun titleFor(id: String): String = addrOf(id)?.let { contacts[it]?.name } ?: net?.names?.get(id) ?: "?"
    fun nameOf(a: String, g: Group? = null): String = contacts[a]?.name ?: g?.members?.firstOrNull { it.addr == a }?.name ?: "?"
    /** Название: у временной «комнаты» — имена остальных участников. */
    fun gtitle(g: Group): String = if (g.tmp) memberAddrs(g).joinToString(", ") { nameOf(it, g) }.take(60) else g.name
    fun directId(a: String): String? = net?.linkAddr?.entries?.firstOrNull { it.value == a && it.key in net!!.connected }?.key
    fun targetFor(a: String): String? = directId(a) ?: "m:$a".takeIf { net?.connected?.contains(it) == true }
    /** -1 не в сети, 0 рядом, N — через N прыжков. */
    fun reach(a: String): Int = if (directId(a) != null) 0 else if (net?.connected?.contains("m:$a") == true) (mesh?.hops(a) ?: 1) else -1
    fun chatKey(o: String) = if (o.startsWith("c:") || o.startsWith("g:")) o else net?.names?.get(o) ?: "?"
    fun memberAddrs(g: Group) = g.members.map { it.addr }.filter { it != myAddr }
    /** Кому можно отправить файлы / с кем возможен видеозвонок напрямую (только подключённые рядом). */
    fun targets(k: String): List<String> = when {
        k.startsWith("g:") -> groups[k.removePrefix("g:")]?.let { g -> memberAddrs(g).mapNotNull { directId(it) } } ?: emptyList()
        k.startsWith("c:") -> listOfNotNull(directId(k.removePrefix("c:")))
        else -> listOf(k)
    }
    private fun sendToAddr(a: String, j: JSONObject): Boolean { val t = targetFor(a) ?: return false; net?.send(t, j); return true }
    /** Важное сообщение: рядом — сразу; издалека или не в сети — «запечатанным» с подтверждением, чтобы не пропало. null — отправить нельзя, "" — ушло, иначе id для ⏳/✓. */
    private fun deliver(a: String, j: JSONObject): String? {
        if (reach(a) != 0) { val mid = outboxAdd(a, j); if (mid.isNotEmpty()) return mid }
        return if (sendToAddr(a, j)) "" else null
    }
    /** Можно ли добавить в контакты: незнакомый или известный только как участник группы. */
    fun canAdd(a: String) = contacts[a]?.implicit != false
    fun status(mid: String): String = if (acked.contains(mid)) "✓" else if (outbox.any { it.mid == mid }) "⏳" else "✗"

    fun init(a: Application) {
        if (inited) return
        inited = true; app = a
        Notifs.init(a)
        lang = prefs.getString("l", null) ?: "ru"
        nick = prefs.getString("n", "") ?: ""
        relayOn = prefs.getBoolean("relay", true)
        awakeOn = prefs.getBoolean("awake", true)
        store.load()?.let { o ->
            o.optJSONObject("c")?.let { c -> c.keys().forEach { k ->
                val arr = c.getJSONArray(k); for (i in 0 until arr.length()) { val p = arr.getJSONArray(i); chat(k).add(Msg(p.getBoolean(0), p.getString(1), p.optString(2, ""))) } } }
            o.optJSONArray("g")?.let { ga -> for (i in 0 until ga.length()) { val j = ga.getJSONObject(i)
                groups[j.getString("id")] = Group(j.getString("id"), j.getString("n"), parseMembers(j.getJSONArray("m"))) } }
            o.optJSONArray("k")?.let { ka -> for (i in 0 until ka.length()) { val j = ka.getJSONObject(i)
                contacts[j.getString("a")] = Contact(j.getString("a"), j.getString("p"), j.optString("e"), j.getString("n"), j.optBoolean("ph"), j.optBoolean("im")) } }
            o.optJSONArray("r")?.let { ra -> for (i in 0 until ra.length()) { val j = ra.getJSONObject(i)
                callLog.add(CallRec(j.getString("k"), j.getString("n"), j.getString("d"), j.getString("m"), j.getLong("t"), j.getInt("u"))) } }
            o.optJSONArray("w")?.let { wa -> for (i in 0 until wa.length()) pendingWipes.add(wa.getString(i)) }
            o.optJSONArray("o")?.let { oa -> for (i in 0 until oa.length()) { val j = oa.getJSONObject(i)
                outbox.add(OutItem(j.getString("m"), j.getString("d"), j.getString("s"), j.getLong("t"), j.optInt("n"), j.optLong("l"))) } }
            o.optJSONArray("a")?.let { aa -> for (i in 0 until aa.length()) acked.add(aa.getString(i)) }
            o.optJSONArray("s")?.let { sa -> for (i in 0 until sa.length()) seenMids.add(sa.getString(i)) }
        }
    }
    /** Кнопка «Обновить приложение»: проверить последнюю версию на GitHub → скачать → открыть установку (подтверждает пользователь). */
    fun updateApp() {
        if (upd == "checking" || upd == "downloading") return
        if (Updater.repo().isEmpty()) { upd = "norepo"; return }
        val f = updFile
        if (upd == "need_perm" && f != null) { installUpdate(f); return }
        upd = "checking"; updInfo = ""
        updIo.execute {
            try {
                val r = Updater.latest()
                if (r == null || !Updater.newer(r.version, BuildConfig.VERSION_NAME)) { ui { upd = "none" }; return@execute }
                ui { updRel = r; updInfo = r.version; upd = "downloading"; updPct = 0 }
                val file = Updater.download(app, r) { p -> ui { updPct = p } }
                ui { updFile = file; installUpdate(file) }
            } catch (e: Exception) { ui { upd = "error"; updInfo = (e.message ?: e.javaClass.simpleName).take(80) } }
        }
    }
    /** Вернулись из настроек, где разрешили установку: продолжаем сами, второй раз нажимать не нужно. */
    fun resumeUpdate() { val f = updFile; if (upd == "need_perm" && f != null && Updater.canInstall(app)) installUpdate(f) }
    private fun installUpdate(f: java.io.File) {
        if (!Updater.sameKey(app, f)) { upd = "badkey"; f.delete(); updFile = null; return }
        if (!Updater.canInstall(app)) { upd = "need_perm"; Updater.openInstallSettings(app); return }
        upd = "ready"; Updater.install(app, f)
    }
    fun changeLang(l: String) { lang = l; prefs.edit().putString("l", l).apply() }
    fun setAwake(on: Boolean) { awakeOn = on; prefs.edit().putBoolean("awake", on).apply(); TalkService.instance?.locks() }
    fun setRelay(on: Boolean) { relayOn = on; mesh?.relay = on; prefs.edit().putBoolean("relay", on).apply() }

    private fun parseMembers(arr: JSONArray): List<GMember> {
        val out = ArrayList<GMember>()
        for (i in 0 until minOf(arr.length(), 20)) {
            try {
                val j = arr.getJSONObject(i); val p = j.getString("p"); val pub = Base64.decode(p, Base64.NO_WRAP)
                if (pub.size <= 200 && Ident.addr(pub) == j.getString("a")) out.add(GMember(j.getString("a"), p, j.optString("e"), j.optString("n", "?").take(30)))
            } catch (e: Exception) { }
        }
        return out
    }
    private fun membersJson(l: List<GMember>) = JSONArray(l.map { JSONObject().put("a", it.addr).put("p", it.pub).put("e", it.ek).put("n", it.name) })

    private fun persist() {
        val c = JSONObject()
        chats.forEach { (k, v) -> c.put(k, JSONArray(v.takeLast(300).map { JSONArray().put(it.mine).put(it.text).put(it.mid) })) }
        val o = JSONObject().put("c", c)
            .put("g", JSONArray(groups.values.filter { !it.tmp }.map { JSONObject().put("id", it.id).put("n", it.name).put("m", membersJson(it.members)) }))
            .put("k", JSONArray(contacts.values.map { JSONObject().put("a", it.addr).put("p", it.pub).put("e", it.ek).put("n", it.name).put("ph", it.photo).put("im", it.implicit) }))
            .put("r", JSONArray(callLog.take(200).map { JSONObject().put("k", it.key).put("n", it.name).put("d", it.dir).put("m", it.mode).put("t", it.t).put("u", it.dur) }))
            .put("w", JSONArray(pendingWipes.toList()))
            .put("o", JSONArray(outbox.map { JSONObject().put("m", it.mid).put("d", it.dst).put("s", it.sealed).put("t", it.t).put("n", it.tries).put("l", it.last) }))
            .put("a", JSONArray(acked.takeLast(500)))
            .put("s", JSONArray(seenMids.toList().takeLast(1000)))
        io.execute { store.save(o) }
    }
    fun addMsg(k: String, mine: Boolean, text: String, mid: String = "") {
        chat(k).add(Msg(mine, text, mid)); persist()
        if (!mine && !appVisible) {
            val title = when { k.startsWith("g:") -> "👥 " + (groups[k.removePrefix("g:")]?.name ?: ""); k.startsWith("c:") -> contacts[k.removePrefix("c:")]?.name ?: "?"; else -> k }
            Notifs.post(app, 1000 + (k.hashCode() and 0xfff), Notifs.message(app, 1000 + (k.hashCode() and 0xfff), title, text))
        }
    }

    // ---- доставка позже: исходящие, которые ждут получателя ----
    /** Шифрует сообщение для получателя заранее и кладёт в очередь; будет отправляться, пока не придёт подтверждение (до 7 дней). Возвращает id или "" если нет ключа. */
    private fun outboxAdd(dst: String, j: JSONObject): String {
        val ek = contacts[dst]?.ek?.takeIf { it.isNotEmpty() } ?: return ""
        val mid = ByteArray(8).also { SecureRandom().nextBytes(it) }.joinToString("") { "%02x".format(it) }
        j.put("mid", mid)
        val item = OutItem(mid, dst, b64(Sealed.seal(j.toString().toByteArray(), ek)), now())
        outbox.add(item); persist(); attempt(item); return mid
    }
    private fun attempt(o: OutItem) {
        val i = outbox.indexOfFirst { it.mid == o.mid }; if (i < 0) return
        mesh?.sendSealed(o.dst, Base64.decode(o.sealed, Base64.NO_WRAP))
        outbox[i] = o.copy(tries = o.tries + 1, last = now())
    }
    private fun pumpOutbox() {
        val t = now()
        outbox.toList().forEach {
            if (t - it.t > 7 * 24 * 3600 * 1000L) { outbox.remove(it); persist() }
            else {
                val backoff = minOf(30000L shl minOf(it.tries, 5), 15 * 60000L)
                if (t - it.last >= backoff || (reach(it.dst) >= 0 && t - it.last >= 10000)) attempt(it)
            }
        }
    }
    private fun ackTo(a: String, mid: String) {
        val ek = contacts[a]?.ek?.takeIf { it.isNotEmpty() } ?: return
        mesh?.sendSealed(a, Sealed.seal(JSONObject().put("t", "ack").put("mid", mid).toString().toByteArray(), ek))
    }

    // ---- контакты ----
    fun myId(): String = "tw1:" + Base64.encodeToString(JSONObject().put("k", b64(Ident.pub())).put("e", Ident.encPubB64()).put("n", nick).toString().toByteArray(), Base64.URL_SAFE or Base64.NO_WRAP)
    /** QR-код с вашим ID: собеседник сканирует его и добавляет вас в контакты (обмен ключами «лицом к лицу»). */
    fun myQr(): ImageBitmap? = try {
        val m = com.google.zxing.qrcode.QRCodeWriter().encode(myId(), com.google.zxing.BarcodeFormat.QR_CODE, 512, 512)
        val px = IntArray(512 * 512) { if (m.get(it % 512, it / 512)) 0xFF000000.toInt() else 0xFFFFFFFF.toInt() }
        Bitmap.createBitmap(px, 512, 512, Bitmap.Config.ARGB_8888).asImageBitmap()
    } catch (e: Exception) { null }
    private fun addContact(pubB64: String, ek: String, name: String, implicit: Boolean = false): Boolean {
        val pub = Base64.decode(pubB64, Base64.NO_WRAP)
        if (pub.size > 200) return false
        val a = Ident.addr(pub); if (a == myAddr) return false
        val old = contacts[a]
        if (implicit && old != null) return true
        contacts[a] = Contact(a, pubB64, if (ek.isNotEmpty()) ek else old?.ek ?: "", name.trim().take(30).ifBlank { old?.name ?: "?" }, old?.photo ?: false, implicit)
        persist(); mesh?.pump(a); mesh?.refresh(); return true
    }
    fun addContactById(txt: String): Boolean = try {
        val j = JSONObject(String(Base64.decode(txt.trim().removePrefix("tw1:"), Base64.URL_SAFE)))
        addContact(j.getString("k"), j.optString("e"), j.optString("n", "?"))
    } catch (e: Exception) { false }
    fun addContactNearby(id: String): Boolean { val p = net?.pubs?.get(id) ?: return false; return addContact(b64(p), net!!.encPubs[id] ?: "", net!!.names[id] ?: "?") }
    fun renameContact(a: String, name: String) { contacts[a]?.let { contacts[a] = it.copy(name = name.trim().take(30).ifBlank { it.name }) }; persist(); mesh?.refresh() }
    fun deleteContact(a: String) {
        contacts.remove(a); store.deleteBlob("ph_$a.bin"); photoCache.remove(a); pendingWipes.remove(a); outbox.removeAll { it.dst == a }
        mesh?.forget(a); photoVer++; persist()
    }
    fun photo(a: String): ImageBitmap? = photoCache.getOrPut(a) {
        store.readBlob("ph_$a.bin")?.let { BitmapFactory.decodeByteArray(it, 0, it.size)?.asImageBitmap() }
    }
    fun setPhoto(a: String, uri: Uri) {
        io.execute {
            try {
                val bo = BitmapFactory.Options().apply { inJustDecodeBounds = true }
                app.contentResolver.openInputStream(uri)?.use { BitmapFactory.decodeStream(it, null, bo) }
                var sample = 1; while (bo.outWidth / (sample * 2) >= 512 && bo.outHeight / (sample * 2) >= 512) sample *= 2
                val bmp = app.contentResolver.openInputStream(uri)?.use { BitmapFactory.decodeStream(it, null, BitmapFactory.Options().apply { inSampleSize = sample }) } ?: return@execute
                val side = minOf(bmp.width, bmp.height)
                val sq = Bitmap.createBitmap(bmp, (bmp.width - side) / 2, (bmp.height - side) / 2, side, side)
                val out = ByteArrayOutputStream(); Bitmap.createScaledBitmap(sq, 256, 256, true).compress(Bitmap.CompressFormat.JPEG, 85, out)
                store.writeBlob("ph_$a.bin", out.toByteArray())
                ui { photoCache.remove(a); contacts[a]?.let { contacts[a] = it.copy(photo = true) }; photoVer++; persist() }
            } catch (e: Exception) { }
        }
    }
    fun clearPhoto(a: String) { store.deleteBlob("ph_$a.bin"); photoCache.remove(a); contacts[a]?.let { contacts[a] = it.copy(photo = false) }; photoVer++; persist() }

    // ---- удаление данных ----
    private fun wipeLocal(key: String) { chats[key]?.clear(); callLog.removeAll { it.key == key }; persist() }
    /** Удалить переписку и журнал звонков с этим собеседником у себя (и, если both, попросить удалить у собеседника). */
    fun wipe(o: String, both: Boolean) {
        val key = chatKey(o)
        if (both && !o.startsWith("g:")) {
            if (o.startsWith("c:")) { val a = o.removePrefix("c:"); pendingWipes.add(a); sendWipe(a) }
            else net?.send(o, JSONObject().put("t", "wipe"))
        }
        wipeLocal(key)
    }
    private fun sendWipe(a: String) { val j = JSONObject().put("t", "wipe"); val t = targetFor(a); if (t != null) net?.send(t, j) else mesh?.sendJson(a, j) }
    private fun retryWipes() { pendingWipes.toList().forEach { if (reach(it) >= 0) sendWipe(it) } }
    fun clearCallLog() { callLog.clear(); persist() }
    fun deleteCallRec(r: CallRec) { callLog.remove(r); persist() }
    fun clearAll() { chats.values.forEach { it.clear() }; groups.clear(); callLog.clear(); outbox.clear(); acked.clear(); persist(); open = null }

    // ---- запуск / остановка ----
    fun begin(n: String) {
        nick = n; prefs.edit().putString("n", n).putBoolean("auto", true).apply()
        try { ContextCompat.startForegroundService(app, Intent(app, TalkService::class.java)) } catch (e: Exception) { }
        ensureStarted()
    }
    fun ensureStarted() {
        if (started || nick.isBlank()) return
        val n = Net(app, nick, { id, m -> ui { try { handle(id, m) } catch (e: Exception) { } } },
            { id, nm, d -> ui { verifyQ.removeAll { it.first == id }; verifyQ.add(Triple(id, nm, d)); if (!appVisible) Notifs.post(app, 3, Notifs.simple(app, "Talk Wi-Fi", Notifs.s("ver"))) } },
            { id -> ui { if (verifyQ.removeAll { it.first == id }) Notifs.cancel(app, 3) } },
            { nm -> ui { alertNick = nm; if (!appVisible) Notifs.post(app, 5, Notifs.simple(app, "⚠ Talk Wi-Fi", nm)) } }) {
            ui { tick++; val p = peer; if (gcall == null && p != null && p !in net!!.connected && state == "ringing") endCall(false) }
        }
        net = n
        val m = Mesh(n, main) { contacts }
        mesh = m; m.relay = relayOn
        m.onJson = { addr, j -> ui { try { handle("m:$addr", j) } catch (e: Exception) { } } }
        m.onAudio = { addr, b -> onAudio(addr, b) }
        m.onChange = { tick++ }
        m.onTick = { relayKb = m.relayedBytes / 1024; retryWipes(); pumpOutbox(); watchCall() }
        n.onAuthed = { id, pub -> ui {
            val a = Ident.addr(pub); val e = n.encPubs[id]
            contacts[a]?.let { c -> if (e != null && c.ek != e) { contacts[a] = c.copy(ek = e); persist() } }   // обновить ключ шифрования знакомого устройства
            m.onLink(id, pub) } }
        n.onDown = { id -> ui { m.onLinkDown(id); files?.down(id); if (offerIn?.id == id) offerIn = null } }
        n.onBin = { id, b -> ui {
            if (b.isNotEmpty() && b[0] == 0x41.toByte()) addrOf(id)?.let { onAudio(it, b.copyOfRange(1, b.size)) }   // голос напрямую (групповой звонок через сеть)
            else m.handle(id, b) } }
        n.onIntro = { pub, ek, nm -> ui {
            val a = Ident.addr(pub); val old = contacts[a]
            addContact(b64(pub), ek, if (old != null && !old.implicit) old.name else nm); mesh?.pump(a) } }
        n.routeJson = { addr, j -> ui { m.sendJson(addr, j) } }
        files = Files(app, n) { pid, text, mine -> ui { addMsg(keyFor(pid) ?: pid, mine, text) } }
        n.start(); m.start(); started = true
    }
    fun shutdown() {
        endCall(true); mesh?.stop(); net?.stop(); net = null; mesh = null; files = null; started = false; verifyQ.clear(); tick++
        prefs.edit().putBoolean("auto", false).apply()
        try { app.stopService(Intent(app, TalkService::class.java)) } catch (e: Exception) { }
    }
    fun verifyAccept(remember: Boolean) { val v = verifyQ.firstOrNull() ?: return; net?.accept(v.first, remember); verifyQ.removeAt(0); Notifs.cancel(app, 3) }
    fun verifyReject() { val v = verifyQ.firstOrNull() ?: return; net?.reject(v.first); verifyQ.removeAt(0); Notifs.cancel(app, 3) }
    /** «Он переустановил программу»: забыть старый ключ и сверить код заново. */
    fun retrust() { alertNick?.let { Trust.forget(it) }; alertNick = null; Notifs.cancel(app, 5); refreshLinks() }
    fun forgetTrust(n: String) { Trust.forget(n); tick++ }
    /** Кнопка «Обновить связь»: заново ищет устройства и контакты, возобновляет недавно оборвавшуюся связь, повторяет отправку ожидающих сообщений. */
    fun refreshLinks() {
        val n = net ?: return; if (refreshing) return
        refreshing = true
        n.refresh()                                              // поиск рядом: перезапуск и повторное подключение
        mesh?.refreshAll()                                       // дальние контакты: новый поиск пути
        calls.values.forEach { it.restartIce() }                 // идущий звонок: переподключить поток
        outbox.toList().forEach { attempt(it) }                  // сообщения «позже»: отправить прямо сейчас
        retryWipes()
        tick++
        main.postDelayed({ refreshing = false; tick++ }, 6000)
    }

    // ---- чат и группы ----
    fun sendText(o: String, x: String) {
        val n = net ?: return
        when {
            o.startsWith("g:") -> {
                val g = groups[o.removePrefix("g:")] ?: return
                memberAddrs(g).forEach { a ->
                    val j = JSONObject().put("t", "gm").put("gid", g.id).put("x", x)
                    deliver(a, j)                                    // не в сети — доставится позже
                }
                addMsg(o, true, x)
            }
            o.startsWith("c:") -> {
                val a = o.removePrefix("c:"); val j = JSONObject().put("t", "chat").put("x", x)
                deliver(a, j)?.let { mid -> addMsg(o, true, x, mid) }
            }
            else -> { n.send(o, JSONObject().put("t", "chat").put("x", x)); addMsg(keyFor(o) ?: return, true, x) }
        }
    }
    /** Кого можно позвать в группу: контакты и подключённые рядом устройства. */
    fun groupCandidates(): List<Pair<String, String>> {
        val l = LinkedHashMap<String, String>()
        contacts.values.filter { !it.implicit }.sortedBy { it.name.lowercase() }.forEach { l[it.addr] = it.name }
        net?.let { n -> n.linkAddr.forEach { (id, a) -> if (id in n.connected && a !in l && !contacts.containsKey(a)) l[a] = n.names[id] ?: "?" } }
        return l.toList()
    }
    private fun memberFor(a: String): GMember? =
        contacts[a]?.let { GMember(a, it.pub, it.ek, it.name) }
            ?: net?.linkAddr?.entries?.firstOrNull { it.value == a }?.key?.let { id -> net!!.pubs[id]?.let { GMember(a, b64(it), net!!.encPubs[id] ?: "", net!!.names[id] ?: "?") } }
    fun createGroup(name: String, sel: List<String>) {
        val members = listOf(GMember(myAddr, b64(Ident.pub()), Ident.encPubB64(), nick)) + sel.mapNotNull { memberFor(it) }
        val g = Group(UUID.randomUUID().toString().take(8), name.trim().take(30), members)
        groups[g.id] = g; persist()
        members.filter { it.addr != myAddr && !contacts.containsKey(it.addr) }.forEach { addContact(it.pub, it.ek, it.name, implicit = true) }
        memberAddrs(g).forEach { a ->
            val j = JSONObject().put("t", "g").put("gid", g.id).put("name", g.name).put("m", membersJson(g.members))
            deliver(a, j)                                            // приглашение дойдёт, когда участник появится в сети
        }
    }

    // ---- журнал звонков ----
    private fun finishRec() {
        curRec?.let { r -> val dur = if (talkStart > 0) ((now() - talkStart) / 1000).toInt() else 0; callLog.add(0, r.copy(dur = dur)); persist() }
        curRec = null; talkStart = 0
    }

    // ---- звонки ----
    private fun wake(on: Boolean) {
        try {
            if (on) { if (wl == null) wl = app.getSystemService(PowerManager::class.java).newWakeLock(PowerManager.PARTIAL_WAKE_LOCK, "talkwifi:call"); wl?.acquire(4 * 60 * 60 * 1000L) }
            else wl?.let { if (it.isHeld) it.release() }
        } catch (e: Exception) { }
    }
    /** Звук одному участнику «через сеть»: напрямую по связи, если он рядом, иначе по зашифрованному пути через ретрансляторы. */
    private fun sendAudioTo(a: String, f: ByteArray) {
        val d = directId(a)
        if (d != null) net?.sendBin(d, byteArrayOf(0x41) + f) else mesh?.sendAudio(a, f)
    }
    private fun onAudio(addr: String, b: ByteArray) { if (addr in vparts) voice?.play(addr, b) }
    private fun startVoice() {
        val v = RelayVoice(app) { f -> ui { vparts.toList().forEach { sendAudioTo(it, f) } } }
        v.muted = if (mode == "w") !talking else muted; voice = v; try { v.start() } catch (e: Exception) { }
    }
    /** Участник без прямой связи: голос с ним идёт через цепочку устройств, остальные остаются на обычном звонке. */
    private fun addFar(a: String) { vparts.add(a); had = true; invited.remove(a); if (voice == null) startVoice(); peersIn = calls.size + vparts.size }
    private fun dropCall(id: String) { calls.remove(id)?.close(); rtracks.remove(id); remoteVideos.remove(id); lost.remove(id); peersIn = calls.size + vparts.size }
    /** Все вышли из разговора, к которому добавляли людей, — завершаем. */
    private fun alone() { val g = gcall?.let { groups[it] } ?: return; if (g.tmp && had && calls.isEmpty() && vparts.isEmpty() && invited.isEmpty()) endCall(true) }
    private fun hello(re: Boolean = false) = JSONObject().put("t", "gj").put("gid", gcall).put("ts", myTs).apply { if (re) put("re", 1) }
    private fun newCall(id: String, caller: Boolean) {
        if (id.startsWith("m:")) {                              // звонок 1:1 через цепочку телефонов: свой голосовой канал
            addFar(id.removePrefix("m:"))
        } else {
            val c = Call(app, net!!, id, caller, media!!, { media?.video }) { tr -> ui { if (id in calls) { rtracks[id] = tr; remoteVideos[id] = tr } } }
            calls[id] = c; had = true; addrOf(id)?.let { invited.remove(it) }; if (caller) c.offer()
        }
        peersIn = calls.size + vparts.size
    }
    private fun startMedia(m: String, relay: Boolean = false) {
        val mm = if (relay && m == "v") "a" else m              // видео через цепочку телефонов не поддерживается
        if (!relay) { media = LocalMedia(app, mm == "v"); if (mm == "w") media!!.mute(true); localVideo = media!!.video }
        gRelay = relay; camOn = localVideo != null; camErr = mm == "v" && localVideo == null; callNote = ""; invited.clear(); had = false; rtracks.clear()
        mode = mm; state = "talk"; talkStart = now(); wake(true); muted = false; lost.clear()
        speaker = mm != "a" && !AudioRoute.headset(app); AudioRoute.enter(app, speaker); TalkService.instance?.refresh()
    }
    fun endCall(notify: Boolean) {
        val n = net
        calls.values.forEach { it.quiet() }
        if (notify && n != null) {
            val g = gcall
            if (g != null) groups[g]?.let { gr -> memberAddrs(gr).forEach { sendToAddr(it, JSONObject().put("t", "gl").put("gid", g)) } }
            else peer?.let { n.send(it, JSONObject().put("t", "bye")) }
        }
        finishRec()
        calls.values.forEach { it.close() }; calls.clear()
        val inTalk = state == "talk"
        voice?.stop(); voice = null; vparts.clear(); gRelay = false
        media?.close(); media = null; lost.clear()
        if (inTalk) AudioRoute.leave(app)
        gcall?.let { gj.remove(it); if (groups[it]?.tmp == true) groups.remove(it) }
        ringGid?.let { if (groups[it]?.tmp == true) groups.remove(it) }
        rtracks.clear(); invited.clear(); camOn = false; muted = false; had = false
        remoteVideos.clear(); localVideo = null; peersIn = 0
        state = "idle"; peer = null; ringFrom = null; ringGid = null; gcall = null; mode = "a"; talking = false
        Notifs.cancel(app, 2); stopRing(); wake(false); TalkService.instance?.refresh()
    }
    private fun link(gid: String) {
        gj[gid]?.toMap()?.forEach { (id, ts) ->
            if (id.startsWith("m:")) { val a = id.removePrefix("m:"); if (id in net!!.connected && a !in vparts) addFar(a) }
            else if (id in net!!.connected && id !in calls && myTs > ts) newCall(id, true)
        }
    }
    /** Идущий разговор становится групповым: соединения не рвутся, меняется только «комната». */
    private fun toGroup(gid: String) {
        val g = groups[gid] ?: return; val old = gcall
        gcall = gid; myTs = SecureRandom().nextLong(); peer = null; had = true
        if (old != null) { gj.remove(old); if (groups[old]?.tmp == true) groups.remove(old) }
        val me = hello(); memberAddrs(g).forEach { if (reach(it) >= 0) sendToAddr(it, me) }
        if (!gRelay) link(gid)
        tick++
    }
    /** Кого можно позвать в разговор: контакты и устройства рядом, кто в сети и ещё не участвует. */
    fun callCandidates(): List<Pair<String, String>> {
        val busy = vparts + calls.keys.mapNotNull { addrOf(it) } + invited.keys + listOfNotNull(peer?.let { addrOf(it) })
        return groupCandidates().filter { it.first !in busy && reach(it.first) >= 0 }
    }
    /** Добавить человека в разговор. */
    fun addToCall(addr: String) {
        if (state != "talk" || net == null) return
        val cur = gcall?.let { groups[it] }
        val now = if (cur != null) memberAddrs(cur) else listOfNotNull(peer?.let { addrOf(it) })
        val add = memberFor(addr) ?: return
        val mem = listOf(GMember(myAddr, b64(Ident.pub()), Ident.encPubB64(), nick)) +
            (now - addr).mapNotNull { a -> memberFor(a) ?: cur?.members?.firstOrNull { it.addr == a } } + add
        if (now.isEmpty() || mem.size !in 3..20) return
        val gid = if (cur?.tmp == true) cur.id else UUID.randomUUID().toString().take(8)
        putTmp(gid, mem)
        val mj = membersJson(mem)
        now.forEach { sendToAddr(it, JSONObject().put("t", "up").put("g", gid).put("f", gcall ?: "").put("mem", mj)) }
        if (gcall != gid) toGroup(gid)
        invited[addr] = now(); callNote = ""
        sendToAddr(addr, JSONObject().put("t", "ring").put("m", if (mode == "w") "w" else if (camOn) "v" else "a").put("g", gid).put("r", gRelay).put("mem", mj))
    }
    private fun putTmp(gid: String, mem: List<GMember>) {
        groups[gid] = Group(gid, "", mem, true)
        mem.filter { it.addr != myAddr && !contacts.containsKey(it.addr) }.forEach { addContact(it.pub, it.ek, it.name, implicit = true) }
    }
    /** Приглашение в «комнату»: создать её или дополнить участниками. Менять может только тот, кто в ней состоит. */
    private fun onTmpGroup(a: String, m: JSONObject) {
        val gid = m.optString("g").take(16); val mem = parseMembers(m.getJSONArray("mem")); val old = groups[gid]
        if (gid.isEmpty() || mem.none { it.addr == a } || mem.none { it.addr == myAddr } || (old != null && (!old.tmp || old.members.none { it.addr == a }))) return
        putTmp(gid, if (old == null) mem else (old.members + mem.filter { n -> old.members.none { it.addr == n.addr } }).take(20))
    }
    private fun joinGroup(gid: String, m: String, relay: Boolean) {
        val g = groups[gid] ?: return
        startMedia(m, relay); gcall = gid; gRelay = relay; myTs = SecureRandom().nextLong()
        if (relay && voice == null) startVoice()
        val msg = hello()
        memberAddrs(g).forEach { if (reach(it) >= 0) sendToAddr(it, msg) }
        if (!relay) link(gid)
    }
    fun ring(id: String, m0: String) {
        val m = if (id.startsWith("m:") && m0 == "v") "a" else m0
        peer = id; mode = m; state = "ringing"
        curRec = CallRec(keyFor(id) ?: titleFor(id), titleFor(id), "out", m, now())
        net!!.send(id, JSONObject().put("t", "ring").put("m", m))
        val at = curRec!!.t
        main.postDelayed({ if (state == "ringing" && peer == id && curRec?.t == at) endCall(true) }, 50000)     // не отвечают
    }
    /** Групповой звонок. Если кто-то доступен только через сеть, звонок идёт «через сеть» для всех (без видео). */
    fun ringGroup(g: Group, m0: String) {
        val others = memberAddrs(g); val relay = others.any { reach(it) > 0 }
        val m = if (relay && m0 == "v") "a" else m0
        curRec = CallRec("g:${g.id}", gtitle(g), "out", m, now())
        val msg = JSONObject().put("t", "ring").put("m", m).put("g", g.id).put("r", relay)
        others.forEach { if (reach(it) >= 0) sendToAddr(it, msg) }
        joinGroup(g.id, m, relay)
    }
    fun acceptRing() {
        val id = ringFrom ?: return; val gid = ringGid; ringFrom = null; ringGid = null; Notifs.cancel(app, 2); stopRing()
        curRec = curRec?.copy(dir = "in")
        if (gid != null) joinGroup(gid, ringMode, ringRelay)
        else {
            net!!.send(id, JSONObject().put("t", "yes")); peer = id
            val relay = id.startsWith("m:"); startMedia(ringMode, relay)
            if (relay) newCall(id, false)
        }
    }
    fun declineRing() {
        val id = ringFrom ?: return
        if (ringGid == null) { net!!.send(id, JSONObject().put("t", "no")); peer = null }
        else if (groups[ringGid!!]?.tmp == true) net!!.send(id, JSONObject().put("t", "no").put("g", ringGid))
        missRing()
    }
    private fun missRing() {
        ringGid?.let { if (groups[it]?.tmp == true) groups.remove(it) }
        if (peer == ringFrom) peer = null
        ringFrom = null; ringGid = null; Notifs.cancel(app, 2); stopRing(); finishRec()
    }
    /** Камера посреди разговора. Доступна при прямой связи; через цепочку устройств идёт только голос. */
    fun canCam() = state == "talk" && !gRelay && media != null && mode != "w"
    fun toggleCamera() {
        val md = media ?: return; if (!canCam()) return
        if (camOn) {
            calls.values.forEach { it.setCam(null) }; localVideo = null; camOn = false; md.stopVideo()
        } else {
            camErr = !md.startVideo(); if (camErr) return
            localVideo = md.video; camOn = true
            calls.values.forEach { it.setCam(md.video) }
            if (!speaker && !AudioRoute.headset(app)) toggleSpeaker()                    // смотрят на экран — звук на громкую
        }
        calls.keys.forEach { net?.send(it, JSONObject().put("t", "cam").put("on", if (camOn) 1 else 0)) }
        TalkService.instance?.refresh()
    }
    fun ptt(on: Boolean) { talking = on; media?.mute(!on); voice?.muted = !on }
    fun toggleMute() { muted = !muted; media?.mute(muted); voice?.muted = muted }
    fun toggleSpeaker() { speaker = !speaker; AudioRoute.speaker(app, speaker) }
    /** Раз в 3 секунды во время разговора: связь вернулась — переподключаем поток; нет её 30 секунд — завершаем. */
    private fun watchCall() {
        val n = net ?: return; if (state != "talk") return
        val ids = if (gcall == null) listOfNotNull(peer) else calls.keys.toList()
        ids.forEach { id ->
            if (id in n.connected) { if (lost.remove(id) != null) calls[id]?.restartIce() }
            else if (now() - lost.getOrPut(id) { now() } > 30000) {
                lost.remove(id)
                if (gcall == null) { endCall(false); return } else dropCall(id)
            }
        }
        val g = gcall?.let { groups[it] } ?: return
        vparts.toList().forEach { a -> val k = "far:$a"
            if (reach(a) >= 0) lost.remove(k) else if (now() - lost.getOrPut(k) { now() } > 30000) { lost.remove(k); vparts.remove(a); voice?.drop(a); peersIn = calls.size + vparts.size } }
        val inCall = vparts + calls.keys.mapNotNull { addrOf(it) }
        memberAddrs(g).forEach { if (reach(it) >= 0 && it !in inCall && it !in invited) sendToAddr(it, hello()) }      // вдруг первое «я вошёл» потерялось
        invited.toMap().forEach { (a, at) -> if (now() - at > 50000) { invited.remove(a); callNote = nameOf(a, g) + " — " + Notifs.s("noans") } }
        alone()
    }
    fun switchCamera() { media?.switchCamera() }

    // ---- входящие сообщения (уже расшифрованы и проверены) ----
    private fun handle(id: String, m: JSONObject) {
        val n = net ?: return
        val t = m.getString("t"); val a = addrOf(id)
        val implicit = a != null && contacts[a]?.implicit == true   // «участник группы»: ему разрешены только групповые сообщения и звонки
        if (implicit && id.startsWith("m:") && (t !in listOf("gm", "gj", "gl", "ring", "ack", "yes", "no", "bye", "up", "cam") || (t == "ring" && !m.has("g")))) return   // рядом с ним — обычное подключение с кодом
        val mid = m.optString("mid")
        val tracked = mid.isNotEmpty() && t in listOf("chat", "gm", "g")
        if (tracked) {                                              // повторы одного сообщения отбрасываем, но подтверждаем снова
            val dup = !seenMids.add(mid); if (seenMids.size > 1000) seenMids.remove(seenMids.first())
            if (dup) { if (a != null) ackTo(a, mid); return }
        }
        if ((t == "ring" || t == "up") && m.has("mem") && a != null) onTmpGroup(a, m)             // разговор превращают в групповой
        when (t) {
            "ring" -> if (state == "idle" && ringFrom == null) {
                val mm = m.optString("m", "a").takeIf { it in listOf("a", "w", "v") } ?: "a"
                val gid = m.optString("g").takeIf { it.isNotEmpty() }
                var title: String? = null; var text = ""
                if (gid == null) {
                    ringMode = mm; ringFrom = id; peer = id; ringGid = null; title = titleFor(id)
                    curRec = CallRec(keyFor(id) ?: title, title, "miss", mm, now())
                    text = Notifs.s(when (mm) { "w" -> "inw"; "v" -> "inv"; else -> "in" })
                } else {
                    val g = groups[gid]; val rl = m.optBoolean("r")
                    if (g != null && a != null && g.members.any { it.addr == a } && (rl || g.tmp || !id.startsWith("m:"))) {
                        ringMode = mm; ringFrom = id; ringGid = gid; ringRelay = rl; title = "👥 ${gtitle(g)}"; text = "${Notifs.s("gc")}: ${nameOf(a, g)}"
                        curRec = CallRec("g:$gid", gtitle(g), "miss", mm, now())
                    }
                }
                if (title != null) {
                    if (!appVisible) Notifs.post(app, 2, Notifs.ring(app, title, text)) else startRing()
                    main.postDelayed({ if (ringFrom == id && state == "idle") missRing() }, 45000)
                }
            } else if (!m.has("g")) n.send(id, JSONObject().put("t", "no"))
            else if (groups[m.getString("g")]?.tmp == true && gcall != m.getString("g") && ringGid != m.getString("g")) n.send(id, JSONObject().put("t", "no").put("g", m.getString("g")))   // занят
            "yes" -> if (gcall == null && peer == id && state == "ringing") { val relay = id.startsWith("m:"); startMedia(mode, relay); newCall(id, true) }
            "no", "bye" -> if (m.has("g")) { if (gcall == m.getString("g") && a != null && invited.remove(a) != null) { callNote = nameOf(a, groups[gcall!!]) + " — " + Notifs.s("decl"); alone() } }
                else if (gcall == null && peer == id) endCall(false)
            "up" -> { val gid = m.getString("g"); val g = groups[gid]      // собеседник добавил кого-то: разговор стал групповым
                if (g != null && g.tmp && a != null && g.members.any { it.addr == a }) {
                    if (ringGid != null && ringGid == m.optString("f")) ringGid = gid
                    else if (state == "talk" && gcall != gid && (peer == id || id in calls || a in vparts) && !(gcall?.let { groups[it]?.tmp == true && it < gid } ?: false)) toGroup(gid)   // оба добавили сразу — побеждает меньший номер
                    tick++
                } }
            "cam" -> if (m.optInt("on") == 1) { rtracks[id]?.let { remoteVideos[id] = it }; calls[id]?.peerCam() } else remoteVideos.remove(id)
            "gj" -> { val gid = m.getString("gid"); val g = groups[gid]
                if (g != null && a != null && g.members.any { it.addr == a }) {
                    val re = m.has("re")
                    if (gcall == gid && gRelay) { if (a !in vparts) { addFar(a); sendToAddr(a, hello()) } else if (!re) sendToAddr(a, hello(true)) }
                    else {
                        val ts = m.optLong("ts"); val old = gj.getOrPut(gid) { mutableMapOf() }.put(id, ts)
                        if (gcall == gid) {
                            if (old != ts) {                          // вошёл или вошёл заново: сообщаем о себе, иначе он о нас не узнает
                                if (old != null) dropCall(id)
                                sendToAddr(a, hello())
                            } else if (!re) sendToAddr(a, hello(true))        // повторяет — значит, не услышал нас
                            link(gid)
                        }
                    }
                } }
            "gl" -> { val gid = m.getString("gid"); gj[gid]?.remove(id)
                if (ringGid == gid && ringFrom == id && groups[gid]?.tmp == true) missRing()
                else if (gcall == gid) { if (a != null) { vparts.remove(a); voice?.drop(a) }; dropCall(id); alone() } }
            "chat" -> keyFor(id)?.let { addMsg(it, false, m.getString("x").take(2000)) }
            "ack" -> { val k = m.optString("mid"); if (k.isNotEmpty()) { outbox.removeAll { it.mid == k }; if (k !in acked) acked.add(k); persist() } }
            "wipe" -> { val k = keyFor(id); val who = n.names[id]
                if (k != null && (k.startsWith("c:") || (who != null && Trust.get(who) != null))) {
                    wipeLocal(k); n.send(id, JSONObject().put("t", "wok"))
                    try { Toast.makeText(app, Notifs.s("wiped"), Toast.LENGTH_LONG).show() } catch (e: Exception) { }
                } }
            "wok" -> a?.let { if (pendingWipes.remove(it)) persist() }
            "g" -> {
                val mem = parseMembers(m.getJSONArray("m")); val gid = m.getString("gid").take(16)
                if (a != null && mem.any { it.addr == a } && mem.any { it.addr == myAddr } && gid !in groups) {
                    groups[gid] = Group(gid, m.optString("name", "?").take(30), mem)
                    mem.filter { it.addr != myAddr && !contacts.containsKey(it.addr) }.forEach { addContact(it.pub, it.ek, it.name, implicit = true) }   // участники группы доступны для групповых сообщений и звонков
                    persist()
                }
            }
            "gm" -> { val g = groups[m.getString("gid")]
                if (g != null && a != null && g.members.any { it.addr == a }) addMsg("g:" + g.id, false, "${nameOf(a, g)}: ${m.getString("x").take(2000)}") }
            "fo" -> if (!id.startsWith("m:")) { val s = m.getLong("s")
                if (offerIn == null && s in 1..Files.MAX) {
                    offerIn = FileOffer(id, m.getString("f").take(16), m.getString("n").take(80), s)
                    if (!appVisible) Notifs.post(app, 4, Notifs.simple(app, titleFor(id), "📎 " + Notifs.s("file")))
                } else files?.reject(id, m.getString("f").take(16)) }
            "fy", "fn", "fa", "fc", "fe" -> if (!id.startsWith("m:")) files?.handle(id, m)
            else -> { // offer / answer / ice
                if (t == "offer" && id !in calls && media != null) {
                    val gid = gcall
                    if (gid == null) { if (peer == id) newCall(id, false) }
                    else { val g = groups[gid]; if (g != null && a != null && g.members.any { it.addr == a } && gj[gid]?.containsKey(id) == true) newCall(id, false) }     // вышедший не возвращается запоздалым предложением
                }
                calls[id]?.onSignal(m)
            }
        }
        if (tracked && a != null) ackTo(a, mid)                     // подтверждаем получение отправителю (он узнает, что доставлено)
    }
}
