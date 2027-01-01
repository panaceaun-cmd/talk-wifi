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

data class Msg(val mine: Boolean, val text: String, val mid: String = "", val t: Long = 0, val uri: String = "",          // uri — файл, который можно открыть
    val id: String = "", val by: String = "", val re: Quote? = null, val fw: Boolean = false, val vd: Int = 0, val vl: String = "", val vs: String = "",      // номер, автор, цитата, переслано; голосовое: секунды, язык, доставка
    val rd: Set<String> = emptySet(), val told: Boolean = false, val tx: String = "", val tr: String = "", val trl: String = "")      // кто прочитал; я сообщил, что прочитал; распознанный текст, перевод и его язык
data class Quote(val i: String, val n: String, val x: String)
/** Google на телефоне: распознать речь в записи и перевести. Готово — ok(распознанное, перевод), иначе — код причины. */
interface Google { fun run(uri: String, lang: String, text: String, to: String, done: (ok: Pair<String, String>?, err: String) -> Unit) }
data class GMember(val addr: String, val pub: String, val ek: String, val name: String, val ph: String = "", val how: String = "", val call: String = "")     // ph, how (found | by), call — только для запросов в контакты
data class Group(val id: String, val name: String, val members: List<GMember>, val tmp: Boolean = false)       // tmp — «комната» разговора, к которому добавили людей; в списке групп не видна
data class FileOffer(val addr: String, val fid: String, val name: String, val size: Long)
data class Contact(val addr: String, val pub: String, val ek: String, val name: String, val photo: Boolean, val implicit: Boolean = false, val seen: Boolean = false, val phone: String = "", val phAuto: Boolean = false, val nk: String = "", val av: String = "")     // seen — через интернет от него уже что-то приходило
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
    /** О каждом разрешении программа напоминает один раз; ответ помнится и после обновлений. */
    fun toldOnce(k: String) = prefs.getStringSet("told", emptySet())!!.contains(k)
    fun told(k: String) { prefs.edit().putStringSet("told", prefs.getStringSet("told", emptySet())!! + k).apply() }
    fun ui(r: () -> Unit) { if (Looper.myLooper() == Looper.getMainLooper()) r() else main.post(r) }
    fun now() = System.currentTimeMillis()
    private fun b64(b: ByteArray) = Base64.encodeToString(b, Base64.NO_WRAP)

    // ---- состояние для экрана ----
    var lang by mutableStateOf("ru")
    var nick by mutableStateOf("")
    var started by mutableStateOf(false)
    var tick by mutableIntStateOf(0)
    var tab by mutableIntStateOf(0)                           // 0 чаты | 1 контакты | 2 звонки | 3 ещё
    var open by mutableStateOf<String?>(null)                 // id устройства, "c:<адрес>", "g:<id>" или "n:<ник>" (переписка с тем, кого уже нет рядом)
    var shown = false; var pip by mutableStateOf(false)       // экран открыт; от него осталось маленькое окошко с видео
    val appVisible get() = shown && !pip && !locked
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
    data class Ask(val addr: String, val name: String, val id: String, val m: JSONObject)
    val asks = mutableStateListOf<Ask>()                      // звонят нам, пока мы разговариваем: их можно взять в общий разговор
    var peerBusy by mutableStateOf(false)                     // тот, кому звоним, уже разговаривает
    var callNote by mutableStateOf("")                        // «Вера — не отвечает»
    private var had = false                                   // в групповом разговоре уже кто-то был
    private val rtracks = mutableMapOf<String, VideoTrack>()  // видео собеседников, в том числе временно выключенное
    private val lost = mutableMapOf<String, Long>()           // связь с участником звонка прервалась: id -> когда
    val offers = mutableStateListOf<FileOffer>()              // нам предлагают файлы
    val offerIn: FileOffer? get() = offers.firstOrNull()
    val reqs = mutableStateListOf<GMember>()                  // хотят добавить нас в контакты (через интернет)
    private val noReq = LinkedHashSet<String>()               // этим уже отказали
    val xfers = mutableStateListOf<Xfer>()                    // файлы в пути — для экрана
    var xferTick by mutableIntStateOf(0)
    var inetOn by mutableStateOf(true)                        // «Связь через интернет»
    var inetUp by mutableStateOf(false)
    var relink by mutableStateOf(false)                       // разговор: связь прервалась, восстанавливаем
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
    var updDone by mutableStateOf(0L); var updAll by mutableStateOf(0L); var updWait by mutableStateOf(false)      // байты закачки; ждём связь
    private var updRel: Updater.Release? = null
    private var updFile: java.io.File? = null
    private val updIo = Executors.newSingleThreadExecutor()
    val myFp: String by lazy { try { Ident.short(Ident.fpFull(Ident.pub())) } catch (e: Exception) { "?" } }
    val myAddr: String by lazy { Ident.addr(Ident.pub()) }
    val dups = HashSet<String>()                                // устройство с таким именем уже есть
    val verifyQ = mutableStateListOf<Triple<String, String, String>>()
    val remoteVideos = mutableStateMapOf<String, VideoTrack>()
    val remoteScr = mutableStateMapOf<String, Boolean>()       // собеседник показывает не камеру, а свой экран
    var scrOn by mutableStateOf(false); var scrErr by mutableStateOf(false); private var scr: ScreenShare? = null       // мой экран виден собеседнику
    // ---- управление устройством: правила в Remote.kt ----
    val rc = Remote(this); private var ringRc = false
    // ---- игра «AR Дуэль»: правила в Duel.kt ----
    /** Только проверочная сборка: считать, что гироскопа нет. */
    var noGyro = false
    /** Игра «Штурм»: см. Storm.kt. */
    internal fun onMain(f: () -> Unit) { main.post(f) }
    internal fun lanIp(id: String) = net?.ipOf(id)
    val storm = Storm(this); internal fun stormSay(a: String, m: JSONObject): Boolean { if (m.optString("k") == "m" && !m.optString("d").startsWith("~") && !m.optString("d").startsWith("^") && net?.jam(directId(a) ?: mesh?.first(a)) == true) return true; return sendToAddr(a, m) }
    val duel = Duel(this); private var duelCam = false; private var duelMic = false; private var duelSpk = false
    /** Началась игра: камеру отдаём ей, звук на громкую; рядом друг с другом микрофон выключаем, иначе телефоны засвистят. */
    internal fun duelOn(a: String) {
        if (scrOn) stopScreen(); duelCam = camOn; if (camOn) toggleCamera()
        duelMic = !muted && reach(a) == 0; if (duelMic) toggleMute(); duelSpk = !speaker && !AudioRoute.headset(app); if (duelSpk) toggleSpeaker()
    }
    /** Игра кончилась: всё как было до неё. */
    internal fun duelOff() { busyOut = now(); if (state != "talk") return; if (duelMic && muted) toggleMute(); if (duelSpk && speaker && !duelCam) toggleSpeaker(); if (duelCam && !camOn) toggleCamera() }
    /** «Штурм» во время разговора: слышно должно быть и собеседника, и игру; камеру выключаем, микрофон остаётся. */
    private var stCam = false; private var stSpk = false
    internal fun stormOn() { stCam = false; stSpk = false; if (state != "talk") return; if (scrOn) stopScreen(); stCam = camOn; if (camOn) toggleCamera(); stSpk = !speaker && !AudioRoute.headset(app); if (stSpk) toggleSpeaker() }
    // ---- трубка в игре ----
    private var gameAdd = emptyList<String>()
    /** s: idle — разговора нет, ring — звоним, in — звонят нам, talk — говорим; n — с кем, a — адреса. */
    fun gameCall(): String { val s = if (ringFrom != null) "in" else if (state == "ringing") "ring" else if (state == "talk") "talk" else "idle"; val id = ringFrom ?: peer; val g = ringGid ?: gcall
        return JSONObject().put("s", s).put("n", if (s == "idle") "" else if (g != null) groups[g]?.let { gtitle(it) } ?: "" else id?.let { titleFor(it) } ?: "").put("a", JSONArray(if (s == "talk") callWith() else emptyList<String>())).toString() }
    fun gameCallDo(k: String, who: List<String>) { when (k) {
        "hang" -> { gameAdd = emptyList(); if (ringFrom != null) declineRing() else if (state != "idle") endCall(true) }
        "take" -> if (ringFrom != null) acceptRing()
        "dial" -> if (state == "idle" && ringFrom == null) { val l = who.filter { it != myAddr && reach(it) >= 0 }; val id = l.firstOrNull()?.let { targetFor(it) }; if (id != null) { gameAdd = l.drop(1); ring(id, "a") } } }
        TalkService.instance?.refresh() }
    /** Играли втроём и больше: остальных добавляем, когда первый ответил. */
    internal fun gameAddTick() { if (gameAdd.isEmpty()) return; if (state == "idle") gameAdd = emptyList() else if (state == "talk") { val a = gameAdd.first(); gameAdd = gameAdd.drop(1); if (a !in callWith()) addToCall(a) } }
    internal fun stormOff() { busyOut = now(); if (state == "talk") { if (stSpk && speaker && !stCam) toggleSpeaker(); if (stCam && !camOn) toggleCamera() }; stCam = false; stSpk = false }
    internal fun rcSay(a: String, j: JSONObject) = sendToAddr(a, j)
    /** Идёт поиск: кнопка «Игра» уступает место найденному. */
    var finding by mutableStateOf(false)
    /** «Прохождение»: опыт, открытый уровень (1…11) и купленное. Хранится только на этом телефоне. */
    var prog by mutableStateOf(JSONObject("{\"xp\":0,\"lvl\":1,\"own\":[]}")); private set
    fun progOwn(k: String): Boolean = prog.optJSONArray("own")?.let { a -> (0 until a.length()).any { a.optString(it) == k } } == true
    /** tot — всего заработано: по нему звание, покупки его не уменьшают. */
    private fun progSet(xp: Int, lvl: Int, own: List<String>, plus: Int = 0) { val tot = (if (prog.has("tot")) prog.optInt("tot") else prog.optInt("xp") + progList().sumOf { Duel.PRICE[it] ?: 0 }) + plus; prog = JSONObject().put("xp", xp.coerceIn(0, 99_999_999)).put("tot", tot.coerceIn(0, 99_999_999)).put("lvl", lvl.coerceIn(1, 1000)).put("own", org.json.JSONArray(own)); prefs.edit().putString("prog", prog.toString()).apply() }
    private fun progList() = (Duel.PRICE.keys + Duel.UPS.keys).filter { progOwn(it) }
    @Synchronized fun gameEarn(n: Int, lvl: Int): String { progSet(prog.optInt("xp") + n.coerceIn(0, 20000), maxOf(prog.optInt("lvl", 1), minOf(lvl, prog.optInt("lvl", 1) + 1)), progList(), n.coerceIn(0, 20000)); return prog.toString() }
    @Synchronized fun gameBuy(k: String): String { val p = Duel.PRICE[k] ?: Duel.UPS[k]; if (p != null && Duel.need(k).all { progOwn(it) } && !progOwn(k) && prog.optInt("xp") >= p) progSet(prog.optInt("xp") - p, prog.optInt("lvl", 1), progList() + k); return prog.toString() }
    /** Вибрация в игре — только на этом телефоне. */
    var duelVib by mutableStateOf(true); private set
    fun vibrateInDuel(on: Boolean) { duelVib = on; prefs.edit().putBoolean("duelVib", on).apply() }
    fun duelKit(k: org.json.JSONObject) { duel.mine = Duel.clean(k); prefs.edit().putString("duel", duel.mine.toString()).apply() }
    internal fun rcSave() { prefs.edit().putString("rc", rc.dump()).apply() }
    /** Прямой путь для мыши и касаний: рядом или канал через интернет. Через сервер и чужие устройства они не идут. */
    internal fun rcWay(a: String): String? = fhost.way(a, false)
    internal fun rcChunk(a: String, w: String, j: JSONObject) = fhost.chunk(a, w, j)
    internal fun rcNote(a: String, k: String) { Notifs.post(app, 10, Notifs.simple(app, contacts[a]?.name ?: "Talk Wi-Fi", Notifs.s(k))) }
    /** Подключиться к устройству, доступ к которому нам открыли. */
    fun rcStart(a: String) { if (!rc.direct(a)) { rc.note = "rcfar"; return }; if (state == "talk" && gcall == null && peer == "m:$a") rc.go(a) else if (state == "idle") targetFor(a)?.let { ring(it, "v", true) } }
    /** Согласие Android на показ экрана получено: показываем и включаем управление. */
    fun rcScreen(data: android.content.Intent) { val a = rc.ask ?: return; rc.ask = null; if (scr == null) startScreen(data); if (scrOn) rc.session(a, true) }
    /** Мы сейчас управляем устройством собеседника: его экран виден, касания уходят ему. */
    fun rcOn(): RcCtl? = rc.ctl?.takeIf { state == "talk" && gcall == null && peer == "m:${it.addr}" && remoteScr["m:${it.addr}"] == true && remoteVideos.containsKey("m:${it.addr}") }
    /** Видео собеседника для маленького окна на моём экране. */
    fun rcVideo(a: String): VideoTrack? = remoteVideos["m:$a"]
    var busyUi by mutableStateOf(false)                        // открыт список или системный вопрос: панель разговора не прятать
    var hudMs = 2000L
    val groups = mutableStateMapOf<String, Group>()
    val contacts = mutableStateMapOf<String, Contact>()
    val callLog = mutableStateListOf<CallRec>()
    val outbox = mutableStateListOf<OutItem>()                // сообщения, ожидающие доставки
    val acked = mutableStateListOf<String>()                  // доставленные (подтверждены получателем)
    private val seenMids = LinkedHashSet<String>()            // уже принятые сообщения (защита от повторов)
    private val chats = mutableMapOf<String, SnapshotStateList<Msg>>()   // ключ: ник, "c:<адрес>" или "g:<id>"
    val unread = mutableStateMapOf<String, Int>()             // непрочитанные по чатам
    private val names = mutableMapOf<String, String>()        // как звали удалённых контактов
    private val savedChats = HashMap<String, String>()        // чат -> что уже записано на диск
    private val dirtyChats = java.util.concurrent.ConcurrentHashMap<String, List<Msg>>()
    private val dirtyState = java.util.concurrent.atomic.AtomicReference<JSONObject?>()
    private const val HISTORY = 10000                         // сообщений в каждом чате
    private val pendingWipes = mutableSetOf<String>()
    private val photoCache = mutableMapOf<String, ImageBitmap?>()

    // ---- сеть и звонки ----
    var net: Net? = null
    var mesh: Mesh? = null
    var files: Files? = null
    var wan: Wan? = null
    private var savedFiles: JSONObject? = null
    private class Pp(@Volatile var at: Long, val x: Int = 0, @Volatile var n: Int = 0) { @Volatile var fail = 0L; @Volatile var pipe: Pipe? = null; @Volatile var used = System.currentTimeMillis() }
    private val pipes = java.util.concurrent.ConcurrentHashMap<String, Pp>()      // прямые каналы для файлов через интернет
    private val reqAt = HashMap<String, Long>()
    private var callRelay = false
    // ---- номер телефона и общая сеть ----
    data class Look(val ph: String, val t: Long, val call: String, var aw: Long = 0, var al: Long = 0)
    var myPhone by mutableStateOf("")
    val look = mutableStateListOf<Look>()                     // кого ищем по номеру
    var viaGw by mutableStateOf(false)                        // выходим в интернет через соседа
    private var dialing: Triple<String, String, Long>? = null // после знакомства позвонить: адрес, вид, до какого времени
    private val gws = HashMap<String, Int>()                  // соседи с интернетом: связь -> сколько ступеней до него
    private val gwSubs = HashMap<String, Set<String>>()       // чьи ящики мы слушаем для соседей
    private val flSeen = LinkedHashSet<String>()
    private val rlAt = HashMap<String, Long>()
    private val csAt = HashMap<String, Long>()
    private val TOPIC = Regex("tw1/[A-Za-z0-9_/]{8,60}")
    private val BOX = Regex("tw1/[in]/[A-Za-z0-9_]{40}")
    var media: LocalMedia? = null
    private val calls = mutableMapOf<String, Call>()
    private var voice: RelayVoice? = null                     // голос через сеть ретрансляции (1:1 и группа)
    private val vparts = mutableSetOf<String>()               // адреса участников такого звонка
    private var gRelay = false
    /** С кем-то в разговоре напрямую соединиться не вышло: голос через узел связи. */
    private val gj = mutableMapOf<String, MutableMap<String, Long>>()
    private var myTs = 0L
    private var wl: PowerManager.WakeLock? = null
    private var curRec: CallRec? = null
    private var talkStart = 0L
    private var ringtone: android.media.Ringtone? = null
    private fun startRing() { try { if (ringtone == null) ringtone = android.media.RingtoneManager.getRingtone(app, android.media.RingtoneManager.getDefaultUri(android.media.RingtoneManager.TYPE_RINGTONE)); ringtone?.play() } catch (e: Exception) { } }
    private fun stopRing() { try { ringtone?.stop() } catch (e: Exception) { } }
    /** Автозапуск после перезагрузки телефона — только если пользователь не нажимал «Выйти». */
    // ---- цвет видео собеседника: только на этом экране ----
    var colSat by mutableIntStateOf(125); var colBri by mutableIntStateOf(100); var colCon by mutableIntStateOf(105)
    fun setColor(sat: Int = colSat, bri: Int = colBri, con: Int = colCon) {
        colSat = sat; colBri = bri; colCon = con; org.webrtc.ColorDrawer.sat = sat / 100f; org.webrtc.ColorDrawer.bri = bri / 100f; org.webrtc.ColorDrawer.con = con / 100f
        prefs.edit().putInt("cSat", sat).putInt("cBri", bri).putInt("cCon", con).apply()
    }
    var vtall by mutableStateOf(true)                          // картинка собеседника стоячая: форма маленького окна
    fun shouldAutostart() = prefs.getBoolean("auto", false) && nick.isNotBlank()

    fun chat(k: String) = chats.getOrPut(k) { mutableStateListOf() }
    fun addrOf(id: String): String? = if (id.startsWith("m:")) id.removePrefix("m:") else net?.linkAddr?.get(id)
    /** Имя устройства рядом, которого нет в контактах. */
    private fun nickOf(id: String): String? = net?.names?.get(id) ?: addrOf(id)?.let { directId(it) }?.let { net?.names?.get(it) }
    fun keyFor(id: String): String? { val a = addrOf(id); return if (a != null && contacts.containsKey(a)) "c:$a" else nickOf(id) }
    fun titleFor(id: String): String = addrOf(id)?.let { contacts[it]?.name } ?: nickOf(id) ?: "?"
    fun nameOf(a: String, g: Group? = null): String = contacts[a]?.name ?: g?.members?.firstOrNull { it.addr == a }?.name ?: "?"
    /** Название: у временной «комнаты» — имена остальных участников. */
    fun gtitle(g: Group): String = if (g.tmp) memberAddrs(g).joinToString(", ") { nameOf(it, g) }.take(60) else g.name
    fun directId(a: String): String? = net?.linkAddr?.entries?.firstOrNull { it.value == a && it.key in net!!.connected }?.key
    fun targetFor(a: String): String? = directId(a) ?: "m:$a".takeIf { net?.connected?.contains(it) == true }
    /** -1 не в сети, 0 рядом, N — через N прыжков, 98 — через интернет соседа, 99 — через интернет. */
    fun reach(a: String): Int = if (directId(a) != null) 0 else if (net?.connected?.contains("m:$a") == true) (mesh?.hops(a) ?: 1) else -1
    fun chatKey(o: String) = if (o.startsWith("c:") || o.startsWith("g:")) o else if (o.startsWith("n:")) o.removePrefix("n:") else net?.names?.get(o) ?: "?"
    fun memberAddrs(g: Group) = g.members.map { it.addr }.filter { it != myAddr }
    /** Только через цепочку устройств: там возможен лишь голос. Рядом и через интернет — полноценный звонок. */
    fun isFar(a: String) = reach(a) in 1 until WAN                // по цепочке устройств рядом или через интернет соседа: только голос
    fun isGw(a: String) = reach(a) == WAN - 1                     // у нас нет своего интернета, выходим через соседа
    fun canTalk(a: String) = reach(a) >= 0
    private var tun: Tun? = null; private val vpipes = HashMap<String, Pipe>(); private val vstray = ArrayList<Triple<String, JSONObject, Long>>()
    fun tunOn(a: String) = tun?.on(a) == true                     // сосед уже соединился с собеседником напрямую
    fun onSrv() = vparts.any { viaSrv(it) }
    fun viaTun() = state == "talk" && peersIn >= 0 && vparts.any { reach(it) >= WAN - 1 || tunOn(it) }
    private val tw = HashMap<String, Pair<Long, Boolean>>()       // с какого времени нет канала через соседа и был ли он
    var callFail by mutableStateOf<Pair<String, String>?>(null)   // «имя» и причина: nodirect | gw
    private val ndAt = HashMap<String, Long>()                    // с кем в этом разговоре не вышло напрямую: через минуту попробуем снова
    private fun skipNd(a: String) = state == "talk" && now() - (ndAt[a] ?: 0L) < 60000
    /** Кому уйдёт файл: тем, кто в сети, и контактам, которые появятся позже. */
    fun fileTo(k: String): List<String> = when {
        k.startsWith("g:") -> groups[k.removePrefix("g:")]?.let { memberAddrs(it) } ?: emptyList()
        k.startsWith("c:") -> listOf(k.removePrefix("c:"))
        else -> listOfNotNull(addrOf(k))
    }.filter { reach(it) >= 0 || contacts[it]?.ek?.isNotEmpty() == true }
    /** Участник разговора обозначается адресом («m:адрес»), а не соединением: Wi-Fi ↔ интернет меняются на ходу. */
    private fun cid(id: String) = addrOf(id)?.let { "m:$it" } ?: id
    private fun csend(id: String, j: JSONObject) = sendToAddr(id.removePrefix("m:"), j)
    private fun sendToAddr(a: String, j: JSONObject): Boolean { val t = targetFor(a) ?: return j.optString("t") in LIVE && mesh?.tunJson(a, j) == true; net?.send(t, j); return true }
    private val LIVE = setOf("yes", "no", "bye", "gj", "gl", "up", "nd", "bz", "ar")          // сервера сейчас нет, а канал через соседа есть: сигналы разговора идут по нему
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
        lang = prefs.getString("l", null) ?: "ru"
        try { JSONObject(prefs.getString("prog", "") ?: "").let { o -> prog = o; progSet(o.optInt("xp"), o.optInt("lvl", 1), progList()) } } catch (e: Exception) { }
        duelVib = prefs.getBoolean("duelVib", true); duel.mine = Duel.clean(try { org.json.JSONObject(prefs.getString("duel", "") ?: "") } catch (e: Exception) { null })
        setColor(prefs.getInt("cSat", 125), prefs.getInt("cBri", 100), prefs.getInt("cCon", 105))
        Notifs.init(a)
        if (prefs.getString("ver", "") != BuildConfig.VERSION_NAME) { prefs.edit().putString("ver", BuildConfig.VERSION_NAME).remove("updgo").apply(); Updater.clean(a) }
        openGoogle?.let { google = it(a) }
        nick = prefs.getString("n", "") ?: ""; myAv = prefs.getString("av", "") ?: ""
        relayOn = prefs.getBoolean("relay", true); receipts = prefs.getBoolean("rcp", true); theme = prefs.getString("theme", null) ?: "sky"; gOk = prefs.getBoolean("gok", false); trTo = prefs.getString("trto", null) ?: ""; myLang = prefs.getString("mylang", null) ?: ""; loadPin(); rc.load(prefs.getString("rc", null))
        awakeOn = prefs.getBoolean("awake", true)
        srvVoice = prefs.getBoolean("srvv", true); directOn = prefs.getBoolean("direct", true); inetOn = prefs.getBoolean("inet", true)
        myPhone = prefs.getString("phone", "") ?: ""
        store.loadChats().forEach { j -> val k = j.getString("k"); chat(k).addAll(parseChat(j.getJSONArray("m"))); savedChats[k] = sig(chat(k)) }
        store.load()?.let { o ->
            o.optJSONObject("c")?.let { c -> c.keys().forEach { k ->
                if (k !in chats) chat(k).addAll(parseChat(c.getJSONArray(k))) } }                   // запись старых версий: переедет в отдельные файлы
            o.optJSONObject("un")?.let { u -> u.keys().forEach { k -> unread[k] = u.optInt(k) } }
            o.optJSONObject("nm")?.let { u -> u.keys().forEach { k -> names[k] = u.optString(k) } }
            o.optJSONArray("g")?.let { ga -> for (i in 0 until ga.length()) { val j = ga.getJSONObject(i)
                groups[j.getString("id")] = Group(j.getString("id"), j.getString("n"), parseMembers(j.getJSONArray("m"))) } }
            o.optJSONArray("k")?.let { ka -> for (i in 0 until ka.length()) { val j = ka.getJSONObject(i)
                contacts[j.getString("a")] = Contact(j.getString("a"), j.getString("p"), j.optString("e"), j.getString("n"), j.optBoolean("ph"), j.optBoolean("im"), j.optBoolean("w"), j.optString("tl"), j.optBoolean("ta"), j.optString("nk"), j.optString("av")) } }
            o.optJSONArray("r")?.let { ra -> for (i in 0 until ra.length()) { val j = ra.getJSONObject(i)
                callLog.add(CallRec(j.getString("k"), j.getString("n"), j.getString("d"), j.getString("m"), j.getLong("t"), j.getInt("u"))) } }
            o.optJSONArray("w")?.let { wa -> for (i in 0 until wa.length()) pendingWipes.add(wa.getString(i)) }
            o.optJSONArray("o")?.let { oa -> for (i in 0 until oa.length()) { val j = oa.getJSONObject(i)
                outbox.add(OutItem(j.getString("m"), j.getString("d"), j.getString("s"), j.getLong("t"), j.optInt("n"), j.optLong("l"))) } }
            o.optJSONArray("a")?.let { aa -> for (i in 0 until aa.length()) acked.add(aa.getString(i)) }
            savedFiles = o.optJSONObject("f")
            o.optJSONArray("fo")?.let { a2 -> for (i in 0 until a2.length()) { val j = a2.getJSONObject(i); offers.add(FileOffer(j.getString("a"), j.getString("f"), j.getString("n"), j.getLong("s"))) } }
            o.optJSONArray("q")?.let { q -> parseMembers(q).forEach { m -> val j = (0 until q.length()).map { q.getJSONObject(it) }.first { it.getString("a") == m.addr }; reqs.add(m.copy(ph = j.optString("ph"), how = j.optString("how"), call = j.optString("call"))) } }
            o.optJSONArray("lk")?.let { a2 -> for (i in 0 until a2.length()) { val j = a2.getJSONObject(i); look.add(Look(j.getString("p"), j.getLong("t"), j.optString("c"))) } }
            o.optJSONArray("nq")?.let { a2 -> for (i in 0 until a2.length()) noReq.add(a2.getString(i)) }
            o.optJSONArray("s")?.let { sa -> for (i in 0 until sa.length()) seenMids.add(sa.getString(i)) }
        }
    }
    /** Кнопка «Обновить приложение»: проверить последнюю версию на GitHub → скачать → открыть установку (подтверждает пользователь). */
    fun updateApp() {
        if (upd == "checking" || upd == "downloading") return
        if (Updater.repo().isEmpty()) { upd = "norepo"; return }
        val f = updFile
        if ((upd == "need_perm" || upd == "loaded") && f != null) { installUpdate(f); return }
        upd = "checking"; updInfo = ""
        updIo.execute {
            try {
                val r = Updater.latest()
                if (r == null || !Updater.newer(r.version, BuildConfig.VERSION_NAME)) { ui { prefs.edit().remove("updgo").apply(); upd = "none" }; return@execute }
                ui { prefs.edit().putBoolean("updgo", true).apply(); updRel = r; updInfo = r.version; upd = "downloading"; updPct = 0 }
                ui { net?.quiet(true) }                                      // поиск по Bluetooth делит антенну с Wi-Fi и сильно замедляет закачку, особенно на старых телефонах
                val lock = app.getSystemService(PowerManager::class.java).newWakeLock(PowerManager.PARTIAL_WAKE_LOCK, "talkwifi:update"); lock.acquire(2 * 3600 * 1000L)
                val file = try { Updater.download(app, r) { d, n, w -> ui { updPct = if (n > 0) (d * 100 / n).toInt() else 0; updDone = d; updAll = n; updWait = w } } }
                    finally { try { lock.release() } catch (e: Exception) { }; ui { net?.quiet(false) } }
                ui { prefs.edit().remove("updgo").apply(); updFile = file; if (appVisible) installUpdate(file) else { upd = "loaded"; Notifs.post(app, 8, Notifs.simple(app, "Talk Wi-Fi ${r.version}", Notifs.s("updok"))) } }
            } catch (e: Exception) { ui { prefs.edit().remove("updgo").apply(); upd = "error"; updInfo = (e.message ?: e.javaClass.simpleName).take(80) } }
        }
    }
    /** Вернулись из настроек, где разрешили установку: продолжаем сами, второй раз нажимать не нужно. */
    fun resumeUpdate() { val f = updFile; if (upd == "loaded" && f != null) { Notifs.cancel(app, 8); installUpdate(f) } else if (upd == "need_perm" && f != null && Updater.canInstall(app)) installUpdate(f) }
    private fun installUpdate(f: java.io.File) {
        if (!Updater.sameKey(app, f)) { upd = "badkey"; f.delete(); updFile = null; return }
        if (!Updater.canInstall(app)) { upd = "need_perm"; Updater.openInstallSettings(app); return }
        upd = "ready"; Updater.install(app, f)
    }
    fun changeLang(l: String) { lang = l; prefs.edit().putString("l", l).apply(); Notifs.init(app) }
    fun setAwake(on: Boolean) { awakeOn = on; prefs.edit().putBoolean("awake", on).apply(); TalkService.instance?.locks() }
    fun setRelay(on: Boolean) { relayOn = on; mesh?.relay = on; prefs.edit().putBoolean("relay", on).apply(); gwTell() }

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

    private fun parseChat(a: JSONArray) = (0 until a.length()).map { val p = a.getJSONArray(it); val m = Msg(p.getBoolean(0), p.getString(1), p.optString(2, ""), p.optLong(3), p.optString(4, "")); val o = p.optJSONObject(5); if (o == null) m else
        m.copy(id = o.optString("i"), by = o.optString("b"), re = o.optJSONObject("re")?.let { q -> Quote(q.optString("i"), q.optString("n"), q.optString("x")) }, fw = o.has("fw"), vd = o.optInt("vd"), vl = o.optString("vl"), vs = o.optString("vs"),
            rd = o.optString("rd").split(',').filter { it.isNotEmpty() }.toSet(), told = o.has("r"), tx = o.optString("tx"), tr = o.optString("tr"), trl = o.optString("tl")) }
    private fun extras(m: Msg): JSONObject? { val o = JSONObject(); fun p(k: String, v: String) { if (v.isNotEmpty()) o.put(k, v) }
        p("i", m.id); p("b", m.by); p("vl", m.vl); p("vs", m.vs); p("rd", m.rd.joinToString(",")); p("tx", m.tx); p("tr", m.tr); p("tl", m.trl); m.re?.let { o.put("re", qj(it)) }; if (m.fw) o.put("fw", 1); if (m.vd > 0) o.put("vd", m.vd); if (m.told) o.put("r", 1); return if (o.length() == 0) null else o }
    private fun qj(q: Quote) = JSONObject().put("i", q.i).put("n", q.n).put("x", q.x)
    private fun sig(v: List<Msg>) = "${v.size}:${v.firstOrNull()?.hashCode()}:${v.lastOrNull()?.hashCode()}"
    private fun persist() {
        chats.forEach { (k, v) -> val s = sig(v); if (savedChats[k] != s && !(v.isEmpty() && k !in savedChats)) { savedChats[k] = s; dirtyChats[k] = v.toList() } }
        val o = JSONObject().put("un", JSONObject(unread.toMap())).put("nm", JSONObject(names.toMap()))
            .put("g", JSONArray(groups.values.filter { !it.tmp }.map { JSONObject().put("id", it.id).put("n", it.name).put("m", membersJson(it.members)) }))
            .put("k", JSONArray(contacts.values.map { JSONObject().put("a", it.addr).put("p", it.pub).put("e", it.ek).put("n", it.name).put("ph", it.photo).put("im", it.implicit).put("w", it.seen).put("nk", it.nk).put("av", it.av).put("tl", it.phone).put("ta", it.phAuto) }))
            .put("r", JSONArray(callLog.take(200).map { JSONObject().put("k", it.key).put("n", it.name).put("d", it.dir).put("m", it.mode).put("t", it.t).put("u", it.dur) }))
            .put("w", JSONArray(pendingWipes.toList()))
            .put("o", JSONArray(outbox.map { JSONObject().put("m", it.mid).put("d", it.dst).put("s", it.sealed).put("t", it.t).put("n", it.tries).put("l", it.last) }))
            .put("f", files?.save() ?: savedFiles ?: JSONObject())
            .put("fo", JSONArray(offers.map { JSONObject().put("a", it.addr).put("f", it.fid).put("n", it.name).put("s", it.size) }))
            .put("q", JSONArray(reqs.map { JSONObject().put("a", it.addr).put("p", it.pub).put("e", it.ek).put("n", it.name).put("ph", it.ph).put("how", it.how).put("call", it.call) }))
            .put("lk", JSONArray(look.map { JSONObject().put("p", it.ph).put("t", it.t).put("c", it.call) })).put("nq", JSONArray(noReq.toList().takeLast(200)))
            .put("a", JSONArray(acked.takeLast(500)))
            .put("s", JSONArray(seenMids.toList().takeLast(1000)))
        dirtyState.set(o)
        io.execute {                                              // если записей накопилось много, пишем только самую свежую
            val st = dirtyState.getAndSet(null) ?: return@execute; val bad = ArrayList<String>()
            dirtyChats.keys.toList().forEach { k -> val v = dirtyChats.remove(k); if (v != null && !store.saveChat(k, JSONArray(v.map { JSONArray().put(it.mine).put(it.text).put(it.mid).put(it.t).put(it.uri).apply { extras(it)?.let { e -> put(e) } } }))) bad.add(k) }
            if (bad.isEmpty()) store.save(st) else ui { bad.forEach { savedChats.remove(it) } }       // место кончилось: старая запись цела, повторим при следующем сохранении
        }
    }
    fun addMsg(k: String, mine: Boolean, text: String, mid: String = "", uri: String = "", ex: (Msg) -> Msg = { it }) {
        val l = chat(k); l.add(ex(Msg(mine, text, mid, maxOf(now(), (l.lastOrNull()?.t ?: 0L) + 1), uri)));      // время — ещё и номер сообщения в переписке
        while (l.size > HISTORY) l.removeAt(0)
        if (!mine && !(appVisible && open?.let { chatKey(it) } == k)) unread[k] = (unread[k] ?: 0) + 1
        persist()
        if (!mine && appVisible) Notifs.beep(app)
        if (!mine && !appVisible) {
            val title = when { k.startsWith("g:") -> "👥 " + (groups[k.removePrefix("g:")]?.name ?: ""); k.startsWith("c:") -> contacts[k.removePrefix("c:")]?.name ?: "?"; else -> k }
            Notifs.post(app, 1000 + (k.hashCode() and 0xfff), if (pinOn) Notifs.message(app, 1000 + (k.hashCode() and 0xfff), "Talk Wi-Fi", Notifs.s("hide")) else Notifs.message(app, 1000 + (k.hashCode() and 0xfff), title, Place.short(text)))
        }
    }

    fun read(k: String) { val was = unread.remove(k) != null; if (tellRead(k) || was) persist() }
    // ---- сообщения: ответ, пересылка, поиск, голосовые, «прочитано», «печатает…» (то же в controller.js) ----
    private val ID = Regex("[0-9a-f]{16}"); private val LANG = Regex("[a-z]{2,3}(-[A-Za-z]{2,4})?"); private const val VOICE_MAX = 8L shl 20
    private fun newId() = ByteArray(8).also { SecureRandom().nextBytes(it) }.joinToString("") { "%02x".format(it) }
    private fun clean(x: String, n: Int) = x.filter { !it.isISOControl() }.trim().take(n)
    /** Дополнения к сообщению из сети: номер, цитата, «переслано». Всё чужое, поэтому проверяем. */
    private fun extra(o: JSONObject, by: String): (Msg) -> Msg {
        val i = o.optString("i").takeIf { ID.matches(it) } ?: ""; val q = o.optJSONObject("re")?.let { Quote(it.optString("i").takeIf { x -> ID.matches(x) } ?: "", clean(it.optString("n"), 30), it.optString("x").take(160)) }
        return { it.copy(id = i, by = by, re = q, fw = o.optInt("fw") == 1) }
    }
    private fun edit(k: String, i: Int, f: (Msg) -> Msg) { val l = chat(k); l[i] = f(l[i]); savedChats[k] = "" }
    /** Кому уходит сообщение из этой переписки. */
    private fun mates(k: String): List<String> = if (k.startsWith("g:")) groups[k.removePrefix("g:")]?.let { memberAddrs(it) } ?: emptyList() else if (k.startsWith("c:")) listOf(k.removePrefix("c:")) else listOfNotNull(net?.names?.entries?.firstOrNull { it.value == k && it.key in net!!.connected }?.key?.let { addrOf(it) })
    /** Текст без «Имя: », которое в группе стоит перед чужими сообщениями. */
    fun bare(k: String, m: Msg): String = if (m.mine || !k.startsWith("g:") || m.by.isEmpty()) m.text else m.text.replace(Regex("^[^:]{1,30}: "), "")
    fun author(k: String, m: Msg): String = if (m.mine) nick else if (k.startsWith("g:")) nameOf(m.by, groups[k.removePrefix("g:")]) else titleOf(k)
    fun quote(k: String, m: Msg) = Quote(m.id, author(k, m), Place.short(bare(k, m)).take(120))
    /** Моё сообщение прочитали все, кому оно ушло. */
    fun isRead(k: String, m: Msg) = m.rd.isNotEmpty() && (!k.startsWith("g:") || groups[k.removePrefix("g:")]?.let { g -> memberAddrs(g).all { it in m.rd } } == true)
    fun mark(k: String, m: Msg): String = if (!m.mine) "" else if (isRead(k, m)) "✓✓" else if (m.vd > 0) (when (m.vs) { "ok" -> "✓"; "fail" -> "✗"; else -> "⏳" }) else if (m.mid.isNotEmpty()) status(m.mid) else ""
    var receipts by mutableStateOf(true)
    fun setReceiptsOn(on: Boolean) { receipts = on; prefs.edit().putBoolean("rcp", on).apply() }
    private fun tellRead(k: String): Boolean {
        val l = chat(k); val by = LinkedHashMap<String, MutableList<String>>(); var i = l.size - 1; var n = 0
        while (i >= 0 && n++ < 1000) { val m = l[i]; if (!m.mine && m.id.isNotEmpty()) { if (m.told) break; edit(k, i) { it.copy(told = true) }; val a = m.by.ifEmpty { mates(k).firstOrNull() ?: "" }; if (a.isNotEmpty()) by.getOrPut(a) { ArrayList() }.add(m.id) }; i-- }
        if (by.isEmpty()) return false; if (receipts) by.forEach { (a, ids) -> ids.chunked(60).forEach { deliver(a, JSONObject().put("t", "rd").put("i", JSONArray(it)).apply { if (k.startsWith("g:")) put("gid", k.removePrefix("g:")) }) } }; return true
    }
    private fun onRead(a: String, m: JSONObject) {
        val gid = m.optString("gid"); val g = groups[gid]; if (gid.isNotEmpty() && (g == null || g.members.none { it.addr == a })) return
        val k = if (g != null) "g:$gid" else keyFor("m:$a") ?: return; val arr = m.optJSONArray("i") ?: return; val ids = (0 until minOf(arr.length(), 100)).map { arr.optString(it) }.toMutableSet(); val l = chat(k); var i = l.size - 1
        while (i >= 0 && ids.isNotEmpty()) { val x = l[i]; if (x.mine && ids.remove(x.id)) edit(k, i) { it.copy(rd = it.rd + a) }; i-- }; persist()
    }
    class Ty(val name: String, val voice: Boolean, val until: Long)
    val typing = mutableStateMapOf<String, Map<String, Ty>>(); private val tyAt = HashMap<String, Long>()
    /** «Печатает…»: не чаще раза в 4 секунды и только тем, кто на связи. */
    fun tellTyping(o: String, voice: Boolean = false) {
        val k = chatKey(o); val t = now(); if (!receipts || net == null || t - (tyAt[k] ?: 0L) < 4000) return; tyAt[k] = t
        mates(k).forEach { a -> if (reach(a) >= 0) sendToAddr(a, JSONObject().put("t", "ty").apply { if (voice) put("v", 1); if (k.startsWith("g:")) put("gid", k.removePrefix("g:")) }) }
    }
    private fun onTyping(a: String, m: JSONObject) {
        val gid = m.optString("gid"); val g = groups[gid]; if (gid.isNotEmpty() && (g == null || g.members.none { it.addr == a })) return
        val k = if (g != null) "g:$gid" else keyFor("m:$a") ?: return; typing[k] = (typing[k] ?: emptyMap()) + (a to Ty(nameOf(a, g), m.optInt("v") == 1, now() + 6000)); main.postDelayed({ val l = (typing[k] ?: emptyMap()).filter { it.value.until > now() }; if (l.isEmpty()) typing.remove(k) else typing[k] = l }, 6100)
    }
    private fun quietTy(k: String, a: String) { typing[k]?.let { val l = it - a; if (l.isEmpty()) typing.remove(k) else typing[k] = l } }
    /** Поиск по всей переписке (или по одной): свежее — первым. */
    fun search(q0: String, only: String? = null): List<Pair<String, Msg>> {
        val q = q0.trim(); if (q.length < 2) return emptyList()
        return chats.filter { only == null || it.key == only }.flatMap { (k, l) -> l.toList().filter { it.text.contains(q, true) || it.tx.contains(q, true) || it.tr.contains(q, true) }.map { k to it } }.sortedByDescending { it.second.t }.take(200)
    }
    /** Чем открывать переписку из поиска. */
    fun openId(k: String) = if (k.startsWith("c:") || k.startsWith("g:")) k else net?.names?.entries?.firstOrNull { it.value == k && it.key in net!!.connected }?.key ?: "n:$k"
    var jump by mutableStateOf(0L)                             // к какому сообщению перейти, когда откроется переписка
    private fun voices() = java.io.File(app.filesDir, "voice").apply { mkdirs() }
    fun newVoice() = java.io.File(voices(), "v" + System.nanoTime() + ".m4a")
    private fun dur(d: Int) = "%d:%02d".format(d / 60, d % 60)
    fun sendVoice(o: String, f: java.io.File, sec: Int, l: String, re: Quote? = null, fw: Boolean = false): Boolean {
        val k = chatKey(o); val to = fileTo(o); val fs = files; if (fs == null || to.isEmpty() || f.length() !in 1..VOICE_MAX) { return false }
        val id = newId(); val d = sec.coerceIn(1, 600); val lg = l.takeIf { LANG.matches(it) } ?: ""; val u = androidx.core.content.FileProvider.getUriForFile(app, app.packageName + ".fileprovider", f)
        val vm = JSONObject().put("d", d).put("l", lg).put("i", id).apply { if (k.startsWith("g:")) put("g", k.removePrefix("g:")); re?.let { put("re", qj(it)) }; if (fw) put("fw", 1) }
        addMsg(k, true, "🎤 " + Notifs.s("voice") + " " + dur(d), "", u.toString()) { it.copy(id = id, re = re, fw = fw, vd = d, vl = lg, vs = "wait") }; fs.offer(u, to, vm); return true
    }
    private fun onVoice(ev: String, x: Xfer, uri: String) {
        val v = x.vm ?: return; val g = groups[v.optString("g")]; val a = x.addr; val k = if (v.has("g")) { if (g == null || g.members.none { it.addr == a }) return; "g:" + g.id } else keyFor("m:$a") ?: "c:$a"
        if (ev == "in") { val d = v.optInt("d", 1).coerceIn(1, 600); addMsg(k, false, (if (g != null) nameOf(a, g) + ": " else "") + "🎤 " + Notifs.s("voice") + " " + dur(d), "", uri) { m -> extra(v, a)(m).copy(vd = d, vl = v.optString("l").takeIf { LANG.matches(it) } ?: "") } }
        else { val id = v.optString("i"); val i = chat(k).indexOfLast { it.mine && it.id == id }; if (i >= 0 && chat(k)[i].vs != "ok") { edit(k, i) { it.copy(vs = ev) }; persist() } }
    }
    /** Переслать в другие переписки. Кто написал, не сообщаем. */
    fun forward(k: String, m: Msg, to: List<String>) {
        to.distinct().take(20).forEach { d ->
            if (m.vd > 0) { val src = java.io.File(voices(), Uri.decode(m.uri).substringAfterLast('/')); if (src.exists()) { val f = java.io.File(voices(), "v" + System.nanoTime() + "." + src.extension); src.copyTo(f); sendVoice(d, f, m.vd, m.vl, null, true) } }
            else if (m.uri.isNotEmpty()) files?.offer(Uri.parse(m.uri), fileTo(d)) else sendText(d, bare(k, m), null, true)
        }
    }
    // ---- перевод: распознаёт и переводит Google на этом телефоне; не умеет этот — просим телефон собеседника ----
    var google: Google? = null; var openGoogle: ((Application) -> Google)? = null
    var gOk by mutableStateOf(false)                           // хозяин телефона разрешил отправлять речь в Google
    var gAsk by mutableStateOf<String?>(null)                  // кто просит об этом: "" — мы сами
    var trTo by mutableStateOf("")
    var myLang by mutableStateOf("")                           // на каком языке я говорю в голосовых
    fun speech() = myLang.ifEmpty { if (lang == "ru") "ru" else java.util.Locale.getDefault().language }
    fun chooseLang(l: String) { myLang = l; prefs.edit().putString("mylang", l).apply() }
    private var trBusy = false; private class Tq(val a: String, val done: (Pair<String, String>?, String) -> Unit) { var till = System.currentTimeMillis() + 12000 }
    private val tqs = HashMap<String, Tq>()
    fun allowGoogle(on: Boolean) { gOk = on; gAsk = null; prefs.edit().putBoolean("gok", on).apply(); Notifs.cancel(app, 9) }
    fun translate(k: String, m: Msg, to: String, from: String = "", done: (String) -> Unit) {
        trTo = to; prefs.edit().putString("trto", to).apply(); if (trBusy) return done("busy"); trBusy = true
        val vl = from.ifEmpty { m.vl }; val src = m.tx.takeIf { vl == m.vl && it.isNotEmpty() } ?: if (m.vd > 0) "" else bare(k, m)
        fun fin(r: Pair<String, String>?, err: String) { trBusy = false; if (r != null) { val i = chat(k).indexOfFirst { it.t == m.t }; if (i >= 0) { edit(k, i) { it.copy(tx = if (m.vd > 0) r.first else "", vl = if (m.vd > 0) vl else "", tr = r.second, trl = to) }; persist() } }; done(if (r != null) "" else err) }
        val g = google; if (g == null) return fin(null, "no")
        g.run(if (src.isEmpty()) m.uri else "", vl, src, to) { r, e -> if (r != null || e != "old" || m.id.isEmpty()) fin(r, e) else {
            val gid = k.removePrefix("g:").takeIf { k.startsWith("g:") }; val a = (listOf(m.by) + mates(k)).firstOrNull { it.isNotEmpty() && it != myAddr && reach(it) >= 0 }
            if (a == null) fin(null, "old") else ask(a, JSONObject().put("to", to).put("i", m.id).put("l", vl).apply { gid?.let { put("gid", it) } }) { r2, e2 -> fin(r2, if (e2 == "ask") "ask" else "old") } } }
    }
    private fun ask(a: String, j: JSONObject, done: (Pair<String, String>?, String) -> Unit) {
        val q = newId(); val t = Tq(a, done); tqs[q] = t; sendToAddr(a, j.put("t", "tq").put("q", q))
        main.postDelayed(object : Runnable { override fun run() { if (tqs[q] !== t) return; if (now() > t.till) { tqs.remove(q); done(null, "time") } else main.postDelayed(this, 1000) } }, 1000)
    }
    private fun onTr(a: String, m: JSONObject) {
        val q = m.optString("q").take(16)
        if (m.optString("t") == "tr") { val w = tqs[q]?.takeIf { it.a == a } ?: return; if (m.has("w")) { w.till = now() + 180000; return }; tqs.remove(q); val x = m.optString("x").take(8000); w.done(if (x.isEmpty()) null else m.optString("s").take(8000) to x, m.optString("err").take(8)); return }
        fun say(f: JSONObject.() -> Unit) { sendToAddr(a, JSONObject().put("t", "tr").put("q", q).apply(f)) }
        val gid = m.optString("gid"); val g = groups[gid]; if (contacts[a]?.implicit != false && (g == null || g.members.none { it.addr == a })) return; val to = m.optString("to").takeIf { LANG.matches(it) } ?: return
        if (!gOk) { gAsk = nameOf(a, g); if (!appVisible) Notifs.post(app, 9, Notifs.simple(app, "🌐 " + nameOf(a, g), Notifs.s("gask"))); say { put("err", "ask") }; return }
        val gg = google ?: return say { put("err", "no") }; if (trBusy) return say { put("err", "busy") }
        val id = m.optString("i"); val x = m.optString("x").take(2000); val v = if (id.isEmpty()) null else chat(if (g != null) "g:$gid" else keyFor("m:$a") ?: return).lastOrNull { it.id == id && it.vd > 0 }; if (v == null && x.isBlank()) return say { put("err", "no") }
        trBusy = true; say { put("w", 1) }; gg.run(v?.uri ?: "", m.optString("l").takeIf { LANG.matches(it) } ?: v?.vl ?: "", if (v == null) x else "", to) { r, e -> trBusy = false; say { if (r != null) { put("x", r.second.take(8000)); if (v != null) put("s", r.first.take(8000)) } else put("err", e) } }
    }
    // ---- блокировка PIN-кодом и отпечатком ----
    var locked by mutableStateOf(false); var pinOn by mutableStateOf(false); var bioOn by mutableStateOf(false); var lockMin by mutableIntStateOf(0)
    private var pin: JSONObject? = null; private var leftAt = 0L; var busyOut = 0L             // открыли камеру или выбор файла: вернёмся — замок не нужен
    private fun pinHash(p: String, salt: ByteArray) = javax.crypto.SecretKeyFactory.getInstance("PBKDF2WithHmacSHA256").generateSecret(javax.crypto.spec.PBEKeySpec(p.toCharArray(), salt, 60000, 256)).encoded
    private fun loadPin() { pin = store.readBlob("pin.bin")?.let { try { JSONObject(String(it)) } catch (e: Exception) { null } }; pinOn = pin != null; locked = pinOn; bioOn = prefs.getBoolean("bio", false); lockMin = prefs.getInt("lockmin", 0) }
    private fun savePin() { pin?.let { store.writeBlob("pin.bin", it.toString().toByteArray()) } ?: store.deleteBlob("pin.bin"); pinOn = pin != null }
    /** Сколько секунд ждать после пяти ошибок подряд. */
    fun pinWait(): Int { val p = pin ?: return 0; val n = p.optInt("n"); return if (n < 5) 0 else (((p.optLong("t") + minOf(3600L, 30L shl minOf(n - 5, 10)) * 1000 - now()) + 999) / 1000).coerceIn(0, 3600).toInt() }
    fun pinOk(x: String): Boolean {
        val p = pin ?: return true; if (pinWait() > 0) return false; val ok = java.security.MessageDigest.isEqual(pinHash(x, Base64.decode(p.getString("s"), Base64.NO_WRAP)), Base64.decode(p.getString("h"), Base64.NO_WRAP))
        if (ok) p.put("n", 0) else p.put("n", p.optInt("n") + 1).put("t", now()); savePin(); return ok
    }
    fun unlock(x: String): Boolean { if (!pinOk(x)) return false; locked = false; return true }
    fun setPin(old: String, x: String): Boolean {
        if (!pinOk(old)) return false; if (x.isEmpty()) { pin = null; setBio(false) } else { if (!Regex("\\d{4,8}").matches(x)) return false; val s = ByteArray(16).also { SecureRandom().nextBytes(it) }; pin = JSONObject().put("s", b64(s)).put("h", b64(pinHash(x, s))) }
        savePin(); locked = false; return true
    }
    fun setBio(on: Boolean) { bioOn = on; prefs.edit().putBoolean("bio", on).apply() }
    fun setLockAfter(m: Int) { lockMin = m; prefs.edit().putInt("lockmin", m).apply() }
    fun left() { leftAt = now() }
    fun back() { if (pinOn && !locked && leftAt > 0 && now() - leftAt >= maxOf(1500L, lockMin * 60000L) && !(busyOut > 0 && now() - busyOut < 600000)) { locked = true; open = null }; busyOut = 0; leftAt = 0 }
    /** «Забыли PIN»: стереть с телефона переписку, контакты и группы и снять блокировку. */
    fun resetAll() { contacts.keys.toList().forEach { deleteContact(it) }; clearAll(); reqs.clear(); look.clear(); offers.clear(); noReq.clear(); chats.clear(); store.loadChats().forEach { store.saveChat(it.getString("k"), JSONArray()) }; pin = null; savePin(); setBio(false); locked = false; persist() }
    // ---- оформление ----
    var theme by mutableStateOf("sky")
    fun setLook(x: String) { theme = x; prefs.edit().putString("theme", x).apply() }
    /** Строка списка чатов. id — чем открывать, addr — чья это переписка (null — группа или незнакомый). */
    data class ChatRow(val key: String, val id: String, val title: String, val addr: String?, val last: Msg?, val online: Boolean)
    /** Название переписки, даже если контакт удалён. */
    fun titleOf(k: String): String = when { k.startsWith("g:") -> groups[k.removePrefix("g:")]?.name ?: "?"; k.startsWith("c:") -> contacts[k.removePrefix("c:")]?.name ?: names[k] ?: "?"; else -> k }
    /** Чаты и группы, свежие — первыми. */
    fun chatRows(): List<ChatRow> {
        val keys = chats.filter { it.value.isNotEmpty() && !(it.key.startsWith("g:") && it.key.removePrefix("g:") !in groups) }.keys + groups.values.filter { !it.tmp }.map { "g:" + it.id }
        return keys.toSet().map { k ->
            val a = if (k.startsWith("c:")) k.removePrefix("c:") else null; val g = if (k.startsWith("g:")) groups[k.removePrefix("g:")] else null
            val peer = if (a == null && g == null) net?.names?.entries?.firstOrNull { it.value == k && it.key in net!!.connected }?.key else null
            ChatRow(k, if (a != null || g != null) k else peer ?: "n:$k", titleOf(k), a, chats[k]?.lastOrNull(), if (g != null) memberAddrs(g).any { reach(it) >= 0 } else if (a != null) reach(a) >= 0 else peer != null)
        }.sortedByDescending { it.last?.t ?: 0L }
    }
    // ---- снимок камерой: полный снимок, как его сделала камера; лежит во внутренней памяти программы ----
    private fun shots() = java.io.File(app.filesDir, "shots").apply { mkdirs() }
    fun newShot() = java.io.File(shots(), Notifs.s("photo") + " " + java.text.SimpleDateFormat("yyyy-MM-dd HH-mm-ss", java.util.Locale.US).format(java.util.Date()) + ".jpg")
    /** Контакты для игры: сначала те, кто в сети. */
    fun gamePeople(): List<Triple<String, String, Int>> { val now = callWith(); return contacts.values.filter { !it.implicit || it.addr in now }.map { Triple(it.addr, it.name, if (it.addr in now) 2 else if (reach(it.addr) >= 0) 1 else 0) }.sortedWith(compareBy({ -it.third }, { it.second.lowercase() })).take(60) }
    /** Карточка результата игры: в чат k или, если k пуст, в другую программу. */
    fun gameFriends(): List<Pair<String, String>> { val now = callWith().map { "c:$it" }; val rows = chatRows().filter { it.key.startsWith("c:") || it.key.startsWith("g:") }.map { it.key }; return (now + rows + contacts.keys.map { "c:$it" }).distinct().filter { fileTo(it).isNotEmpty() }.take(8).map { it to titleOf(it) } }
    fun gameCard(b: ByteArray, k: String): android.net.Uri? { if (b.size < 1000 || b.size > 4_000_000) return null; val f = java.io.File(shots(), (if (lang == "ru") "Игра " else "Game ") + java.text.SimpleDateFormat("yyyy-MM-dd HH-mm-ss", java.util.Locale.US).format(java.util.Date()) + ".jpg"); f.writeBytes(b); if (k.isNotEmpty()) sendShot(f, k); return androidx.core.content.FileProvider.getUriForFile(app, app.packageName + ".fileprovider", f) }
    fun sendShot(f: java.io.File, k: String) { if (f.length() > 0) files?.offer(androidx.core.content.FileProvider.getUriForFile(app, app.packageName + ".fileprovider", f), fileTo(k)) else f.delete() }
    /** Снимки, на которые больше не ссылается ни переписка, ни передача, удаляем. */
    private fun shotsGc() {
        val used = (chats.values.flatMap { l -> l.map { it.uri } } + (files?.outs?.values?.map { it.uri } ?: return)).filter { it.isNotEmpty() }.map { Uri.decode(it).substringAfterLast('/') }.toSet()
        (shots().listFiles() ?: emptyArray()).plus(voices().listFiles() ?: emptyArray()).forEach { if (it.name !in used && now() - it.lastModified() > 600000) it.delete() }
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
    // ---- QR-код: отсканировал один — контакт появляется у обоих (то же в controller.js) ----
    private class Tok(val q: String) { val t = System.currentTimeMillis(); var at = 0L }
    private val qTok = LinkedHashMap<String, Tok>()             // чей код мы отсканировали -> метка из него
    private var qrV = ""; private var qrAt = 0L; var qrOn = false
    var added by mutableStateOf<Pair<String, Long>?>(null)      // кто только что появился в контактах у обоих
    /** В коде на экране кроме ID есть одноразовая метка: кто её прислал, тот видел наш экран. Действует, пока код показан, и ещё 10 минут. */
    fun qrText(): String = "tw1:" + Base64.encodeToString(JSONObject().put("k", b64(Ident.pub())).put("e", Ident.encPubB64()).put("n", nick).put("q", qrV).toString().toByteArray(), Base64.URL_SAFE or Base64.NO_WRAP)
    fun qrShow(fresh: Boolean) { if (fresh || qrV.isEmpty() || now() - qrAt > 600000) qrV = Base64.encodeToString(ByteArray(9).also { SecureRandom().nextBytes(it) }, Base64.URL_SAFE or Base64.NO_WRAP); qrAt = now(); qrOn = true }
    /** Нам прислали метку с нашего экрана: добавляем человека без вопросов и отвечаем ему. */
    private fun gotScan(q: String, k: String, ek: String, name: String, ph: String): Boolean {
        if (q.isEmpty() || q != qrV || now() - qrAt > 600000) return false
        val a = Ident.addr(Base64.decode(k, Base64.NO_WRAP)); val known = contacts[a]?.implicit == false
        if (!known) { if (!addContact(k, ek, name)) return false; addedNote(name) }
        val c = contacts[a] ?: return false; if (ph.isNotEmpty() && c.phone.isEmpty()) { contacts[a] = c.copy(phone = ph, phAuto = true); persist() }
        sendToAddr(a, JSONObject().put("t", "qo")); if (c.ek.isNotEmpty()) sendCard(a, c.ek); return true
    }
    private fun addedNote(name: String) { added = name to now(); if (!appVisible) Notifs.post(app, 6, Notifs.simple(app, "✅ $name", Notifs.s("both"))) }
    /** Мы отсканировали чужой код: сообщаем об этом всеми путями, пока не ответит (до 10 минут). */
    private fun qrTell(force: Boolean) {
        val t = now(); qTok.toMap().forEach { (a, e) ->
            val c = contacts[a]; if (c == null || t - e.t > 600000) { qTok.remove(a); return@forEach }; if (!force && t - e.at < 12000) return@forEach; e.at = t
            net?.linkAddr?.filter { it.value == a }?.keys?.forEach { net?.send(it, JSONObject().put("t", "qa").put("q", e.q)) }
            if (c.ek.isNotEmpty()) sendCard(a, c.ek, q = e.q)
        }
    }
    /** QR-код с вашим ID: собеседник сканирует его и добавляет вас в контакты (обмен ключами «лицом к лицу»). */
    fun myQr(): ImageBitmap? = try {
        val m = com.google.zxing.qrcode.QRCodeWriter().encode(qrText(), com.google.zxing.BarcodeFormat.QR_CODE, 512, 512)
        val px = IntArray(512 * 512) { if (m.get(it % 512, it / 512)) 0xFF000000.toInt() else 0xFFFFFFFF.toInt() }
        Bitmap.createBitmap(px, 512, 512, Bitmap.Config.ARGB_8888).asImageBitmap()
    } catch (e: Exception) { null }
    private fun addContact(pubB64: String, ek: String, name: String, implicit: Boolean = false): Boolean {
        val pub = Base64.decode(pubB64, Base64.NO_WRAP)
        if (pub.size > 200) return false
        val a = Ident.addr(pub); if (a == myAddr) return false
        val old = contacts[a]
        if (implicit && old != null) return true
        contacts[a] = Contact(a, pubB64, if (ek.isNotEmpty()) ek else old?.ek ?: "", name.trim().take(30).ifBlank { old?.name ?: "?" }, old?.photo ?: false, implicit, old?.seen ?: false, old?.phone ?: "", old?.phAuto ?: false, (old?.nk ?: "").ifEmpty { name.trim().take(30) }, old?.av ?: "")
        if (!implicit) { reqs.removeAll { it.addr == a }; noReq.remove(a) }
        persist(); wan?.sync(); mesh?.pump(a); mesh?.refresh(); if (!implicit) { requests(a); net?.recheck(verifyQ.map { it.first }) }; return true
    }
    fun addContactById(txt: String): Boolean = try {
        val j = JSONObject(String(Base64.decode(txt.trim().removePrefix("tw1:"), Base64.URL_SAFE)))
        val a = Ident.addr(Base64.decode(j.getString("k"), Base64.NO_WRAP)); val q = j.optString("q"); val tok = a != myAddr && Regex("[\\w-]{8,24}").matches(q)
        if (tok) qTok[a] = Tok(q)
        val ok = addContact(j.getString("k"), j.optString("e"), j.optString("n", "?")); if (tok) qrTell(true); ok
    } catch (e: Exception) { false }
    fun addContactNearby(id: String): Boolean {
        val p = net?.pubs?.get(id) ?: return false; val nk = net!!.names[id]; val a = Ident.addr(p)
        chats[nk]?.takeIf { it.isNotEmpty() && canAdd(a) }?.let { old -> chat("c:$a").addAll(0, old.toList()); old.clear(); unread.remove(nk)?.let { u -> unread["c:$a"] = u }; if (open == id) open = "c:$a" }       // переписка до знакомства остаётся с человеком
        return addContact(b64(p), net!!.encPubs[id] ?: "", net!!.names[id] ?: "?") }
    fun renameContact(a: String, name: String) { contacts[a]?.let { contacts[a] = it.copy(name = name.trim().take(30).ifBlank { it.name }) }; persist(); mesh?.refresh() }
    /** Номер в карточке контакта. false — номер непонятный. */
    fun setContactPhone(a: String, raw: String): Boolean {
        val ph = if (raw.isBlank()) "" else Phone.norm(raw, myPhone); if (raw.isNotBlank() && ph.isEmpty()) return false
        contacts[a]?.let { if (it.phone != ph) { contacts[a] = it.copy(phone = ph, phAuto = false); persist() } }; return true
    }
    fun deleteContact(a: String) {
        contacts[a]?.let { if (chats["c:$a"]?.isNotEmpty() == true) names["c:$a"] = it.name }; contacts.remove(a); store.deleteBlob("ph_$a.bin"); store.deleteBlob("av_$a.bin"); photoCache.remove(a); pendingWipes.remove(a); outbox.removeAll { it.dst == a }
        noReq.add(a); mesh?.forget(a); wan?.sync(); photoVer++; persist()
    }
    fun photo(a: String): ImageBitmap? = photoCache.getOrPut(a) {
        (store.readBlob("ph_$a.bin") ?: store.readBlob("av_$a.bin"))?.let { BitmapFactory.decodeByteArray(it, 0, it.size)?.asImageBitmap() }
    }
    // ---- профиль: ник и аватарка видны контактам ----
    var myAv by mutableStateOf("")                              // номер версии своей аватарки (начало отпечатка); пусто — нет
    private val profAt = HashSet<String>(); private val pqAt = HashMap<String, Long>()
    fun hasPhoto(a: String?) = a != null && (if (a == myAddr) myAv.isNotEmpty() else contacts[a]?.let { it.photo || it.av.isNotEmpty() } == true)
    fun me() = myAddr
    /** Контакт появился на связи — один раз сообщаем ему свой ник и номер картинки; саму картинку он попросит, если такой у него нет. */
    private fun profTick() { contacts.values.forEach { c -> if (!c.implicit) { if (reach(c.addr) < 0) profAt.remove(c.addr) else if (profAt.add(c.addr)) profTo(c.addr) } } }
    private fun profTo(a: String) { sendToAddr(a, JSONObject().put("t", "pf").put("n", nick).put("v", myAv)) }
    fun refreshProfile() = profAll()
    private fun profAll() { contacts.values.toList().forEach { if (!it.implicit && reach(it.addr) >= 0) profTo(it.addr) } }
    fun setNick(raw: String): Boolean {
        val n = raw.filter { !it.isISOControl() && it != '|' }.trim().take(20); if (n.isEmpty()) return false; if (n == nick) return true
        nick = n; prefs.edit().putString("n", n).apply(); net?.rename(n); profAll(); return true
    }
    /** Квадрат 192×192 не больше 12 КБ: быстро доходит и через ретранслятор. null — убрать картинку. */
    fun setMyAvatar(bmp: Bitmap?) {
        io.execute {
            try {
                var v = ""
                if (bmp == null) store.deleteBlob("av_$myAddr.bin") else {
                    val side = minOf(bmp.width, bmp.height); val sq = Bitmap.createScaledBitmap(Bitmap.createBitmap(bmp, (bmp.width - side) / 2, (bmp.height - side) / 2, side, side), 192, 192, true)
                    var q = 90; var d: ByteArray; do { val o = ByteArrayOutputStream(); sq.compress(Bitmap.CompressFormat.JPEG, q, o); d = o.toByteArray(); q -= 10 } while (d.size > 12000 && q > 5)
                    v = avVer(b64(d)); store.writeBlob("av_$myAddr.bin", d)
                }
                ui { myAv = v; prefs.edit().putString("av", v).apply(); photoCache.remove(myAddr); photoVer++; profAll() }
            } catch (e: Exception) { }
        }
    }
    private fun avVer(b: String) = java.security.MessageDigest.getInstance("SHA-256").digest(b.toByteArray()).joinToString("") { "%02x".format(it) }.take(12)
    private fun onProf(a: String, m: JSONObject) {
        val c = contacts[a] ?: return; if (c.implicit) return
        when (m.optString("t")) {
            "pfq" -> if (now() - (pqAt[a] ?: 0L) > 3000) { pqAt[a] = now(); sendToAddr(a, JSONObject().put("t", "pfd").put("v", myAv).put("d", store.readBlob("av_$myAddr.bin")?.let { b64(it) } ?: "")) }
            "pf" -> {
                val n = m.optString("n").filter { !it.isISOControl() }.trim().take(30); val v = m.optString("v").take(12); var x = c
                if (n.isNotEmpty()) { if (c.nk.isNotEmpty() && c.nk != n && c.name == c.nk) x = x.copy(name = n); x = x.copy(nk = n) }      // своё имя для контакта не трогаем
                if (v.isEmpty() && c.av.isNotEmpty()) { store.deleteBlob("av_$a.bin"); photoCache.remove(a); x = x.copy(av = ""); photoVer++ } else if (v.isNotEmpty() && v != c.av) sendToAddr(a, JSONObject().put("t", "pfq"))
                if (x != c) { contacts[a] = x; persist() }
            }
            "pfd" -> { val d = m.optString("d"); val v = m.optString("v").take(12); if (d.length > 17000 || v.isEmpty()) return
                val b = Base64.decode(d, Base64.NO_WRAP); if (b.size < 4 || b[0] != 0xFF.toByte() || b[1] != 0xD8.toByte()) return
                store.writeBlob("av_$a.bin", b); photoCache.remove(a); contacts[a] = c.copy(av = v); photoVer++; persist() }
        }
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
    private fun wipeLocal(key: String) { chats[key]?.clear(); unread.remove(key); shotsGc(); callLog.removeAll { it.key == key }; persist() }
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
    fun clearAll() { chats.values.forEach { it.clear() }; unread.clear(); names.clear(); shotsGc(); groups.clear(); callLog.clear(); outbox.clear(); acked.clear(); persist(); open = null }

    // ---- запуск / остановка ----
    fun begin(n: String) {
        nick = n; prefs.edit().putString("n", n).putBoolean("auto", true).apply()
        try { ContextCompat.startForegroundService(app, Intent(app, TalkService::class.java)) } catch (e: Exception) { }
        ensureStarted()
    }
    fun ensureStarted() {
        if (started || nick.isBlank()) return
        val n = Net(app, nick, { contacts.values.filter { !it.implicit }.map { it.addr } }, { g -> qTok.entries.firstOrNull { it.key.startsWith(g) }?.value?.q ?: "" }, { q, pub, ek, nm -> gotScan(q, b64(pub), ek, nm, "") }, { qrOn && now() - qrAt < 120000 }, { id, m -> ui { try { handle(id, m) } catch (e: Exception) { } } },
            { id, nm, d, dup -> ui { if (dup) dups.add(id) else dups.remove(id); verifyQ.removeAll { it.first == id }; verifyQ.add(Triple(id, nm, d)); if (!appVisible) Notifs.post(app, 3, Notifs.simple(app, "Talk Wi-Fi", Notifs.s("ver"))) } },
            { id -> ui { if (verifyQ.removeAll { it.first == id }) Notifs.cancel(app, 3) } },
            { nm -> ui { alertNick = nm; if (!appVisible) Notifs.post(app, 5, Notifs.simple(app, "⚠ Talk Wi-Fi", nm)) } }) {
            ui { tick++ }
        }
        net = n
        val m = Mesh(n, main) { contacts }
        mesh = m; m.relay = relayOn; startTun(m); startWan()
        m.onJson = { addr, j -> ui { try { handle("m:$addr", j) } catch (e: Exception) { } } }
        m.onAudio = { addr, b -> onAudio(addr, b) }
        m.onChange = { tick++ }
        m.own = { cell && wan?.direct == true }; m.srv = { srvVoice }
        val dw = DirectWifi(app) { ui { direct?.tick() } }; radio = dw
        direct = Direct(dw, object : Direct.Env {
            override fun now() = this@Core.now()
            override fun rnd(n: Int) = kotlin.random.Random.nextInt(n)
            override fun gone() = !directOn || dw.none || !dw.allowed() || !dw.wifiOn() || n.onWifi() || n.hotspot()
            override fun want() = !gone() && (state != "idle" || shown || storm.open || now() - shownAt < 600000)
            override fun links() = n.via(Direct.PRE)
            override fun busy() = state != "idle" || storm.open
            override fun role() = prefs.getInt("dirRole", 0)
            override fun strong() = strongPhone
            override fun met(role: Int) { if (role != prefs.getInt("dirRole", 0)) prefs.edit().putInt("dirRole", role).apply() }
            override fun changed(m: String) { main.post { linkTick() }; dw.log("$m links=${links()} busy=${busy()} want=${want()}"); directSt = m + (if (m == "host" && direct != null) ":" + direct!!.members else ""); if (m == "in" || m == "host") { n.look(); listOf(400L, 1000L, 2000L, 4000L, 9000L).forEach { main.postDelayed({ net?.look() }, it) } } }
        })
        n.directOn = { directOn && !dw.none }; if (directOn) dw.start(); main.removeCallbacks(quickDir); main.postDelayed(quickDir, 700)
        m.onTick = { if (shown) shownAt = now(); direct?.tick(); linkTick(); shadeTick(); tun?.tick(); profTick(); qrTell(false); lookup(false); autoDial(); relayKb = m.relayedBytes / 1024; retryWipes(); pumpOutbox(); rc.tick(); duel.tick(); storm.tick(); pipes.toMap().forEach { (a, p) -> if (p.pipe?.open == true && files?.busy(a) != true && now() - p.used > 120000) pipeEnd(a) } }
        n.onAuthed = { id, pub -> ui {
            val a = Ident.addr(pub); val e = n.encPubs[id]
            contacts[a]?.let { c -> if (e != null && c.ek != e) { contacts[a] = c.copy(ek = e); persist(); wan?.sync() } }   // обновить ключ шифрования знакомого устройства
            m.onLink(id, pub); files?.again(a); gwTell(id); requests(); lookup(true) } }
        n.onDown = { id -> ui { gws.remove(id); if (gwSubs.remove(id) != null) gwSync(); gwPick(); tun?.down(id); m.onLinkDown(id); calls.values.forEach { it.heal() } } }
        n.onBin = { id, b -> ui {
            if (b.isNotEmpty() && b[0] == 0x41.toByte()) addrOf(id)?.let { onAudio(it, b.copyOfRange(1, b.size)) }   // голос напрямую (групповой звонок через сеть)
            else m.handle(id, b) } }
        n.onIntro = { pub, ek, nm -> ui {
            val a = Ident.addr(pub); val old = contacts[a]
            addContact(b64(pub), ek, if (old != null && !old.implicit) old.name else nm); mesh?.pump(a) } }
        n.routeJson = { addr, j -> ui { m.sendJson(addr, j) } }
        files = Files(app, main, fhost).apply { load(savedFiles) }; refreshXfers(); shotsGc()
        n.start(); m.start(); started = true
        if (prefs.getBoolean("updgo", false)) main.postDelayed({ if (started) updateApp() }, 8000)      // закачку обновления прервали: продолжаем с того же места
    }
    // ---- интернет: те же контакты, когда рядом их нет ----
    private fun startTun(m: Mesh) {
        val t = Tun(myAddr, object : Tun.Host {
            override fun gate(): String? { val w = wan ?: return null; return if (w.direct) "me" else if (w.viaNear) w.near.gate else null }
            override fun near(id: String, o: JSONObject) { net?.send(id, o) }
            override fun far(a: String, o: JSONObject) { sendToAddr(a, o) }
            override fun recv(a: String, b: ByteArray) { try { m.handleTun(a, b) } catch (e: Exception) { } }
            override fun may(n: Int) = m.canRelay(n)
            override fun changed() { tick++ }
            override fun pipe(x: String, k: String, o: JSONObject?, d: String?) { voicePipe(x, k, o, d) }
        }); tun = t; m.tun = t
    }
    /** Канал голоса, который держим мы сами: для своего разговора или для соседа без интернета. */
    private fun voicePipe(x: String, k: String, o: JSONObject?, d: String?) {
        fun open(opener: Boolean, num: Int): Pipe? = try {
            vpipes.remove(x)?.close(); var p: Pipe? = null
            p = Pipe(app, main, opener, true, { j -> tun?.up(x, "s", j.put("x", num), null, "me") }, { tun?.up(x, "u", null, null, "me") }, { if (vpipes[x] === p) { vpipes.remove(x); tun?.up(x, "x", null, null, "me") } }, { s -> tun?.up(x, "d", null, s, "me") })
            vpipes[x] = p; p
        } catch (e: Throwable) { ui { tun?.up(x, "x", null, null, "me") }; null }
        when (k) {
            "o" -> open(true, SecureRandom().nextInt(Int.MAX_VALUE - 1) + 1)
            "d" -> vpipes[x]?.send(d ?: return)
            "x" -> vpipes.remove(x)?.close()
            "s" -> { val m = o ?: return; val t = m.optString("t")
                try { if (t == "po") { open(false, m.optInt("x"))?.let { p -> vstray.filter { it.first == x && now() - it.third < 8000 }.forEach { p.onSignal(it.second) }; vstray.removeAll { it.first == x }; p.onSignal(m) } }
                    else if (t == "pa" || t == "pi") { val p = vpipes[x]; if (p != null) p.onSignal(m) else if (t == "pi") { vstray.add(Triple(x, m, now())); if (vstray.size > 40) vstray.removeAt(0) } } } catch (e: Exception) { } }
        }
    }
    private fun startWan() {
        val m = mesh ?: return; if (!inetOn || wan != null) return
        val id = prefs.getString("wan", null) ?: ("tw" + ByteArray(10).also { SecureRandom().nextBytes(it) }.joinToString("") { "%02x".format(it) }).also { prefs.edit().putString("wan", it).apply() }
        val w = Wan(main, myAddr, id) { contacts }; wan = w; m.wan = w
        w.onPacket = { a, b, live -> try { contacts[a]?.let { if (!it.seen) { contacts[a] = it.copy(seen = true); persist() } }; m.handleWan(a, b, live) } catch (e: Exception) { } }
        w.onNumber = { b -> try { onNumber(b) } catch (e: Exception) { } }
        w.near.tx = { i, o -> net?.send(i, o) }
        w.onGuest = { p, b, live, k -> gwSubs.forEach { (i, s) -> if (p in s) net?.send(i, JSONObject().put("t", "gr").put("p", p).put("d", b64(b)).put("n", k).apply { if (!live) put("l", 0) }) } }
        listenNumber(); gwSync(); gwPick()
        w.onRequest = { b -> try { onRequest(b) } catch (e: Exception) { } }
        m.onHello = { a -> pipeRetry(a, 6000); profAt.remove(a) }
        w.onState = { inetUp = w.up; viaGw = w.viaNear; pipes.keys.toList().forEach { pipeRetry(it, 2000) }; m.onWan(); gwTell(); requests(); lookup(true); if (w.up) pumpOutbox(); tick++ }
        w.start()
    }
    private fun stopWan() { val w = wan ?: return; mesh?.bye(); wan = null; mesh?.wan = null; inetUp = false; viaGw = false; w.stop(); gwTell(); mesh?.refresh(); tick++ }
    // ---- мобильный интернет важнее соседей ----
    /** Телефон сейчас в мобильном интернете, а Wi-Fi нет: и говорим, и играем через него. */
    @Volatile private var cell = false
    private fun cellCheck() { cell = try { val cm = app.getSystemService(android.net.ConnectivityManager::class.java); val k = cm.getNetworkCapabilities(cm.activeNetwork); k != null && k.hasTransport(android.net.NetworkCapabilities.TRANSPORT_CELLULAR) && !k.hasTransport(android.net.NetworkCapabilities.TRANSPORT_WIFI) && k.hasCapability(android.net.NetworkCapabilities.NET_CAPABILITY_INTERNET) } catch (e: Exception) { false } }
    /** Кого мы сами попросили перейти в интернет: связь Bluetooth -> когда просили. */
    private val shAsk = HashMap<String, Long>(); private val shOff = HashMap<String, Long>()
    private fun shadeTick() {
        val n = net ?: return; val m = mesh ?: return; cellCheck(); val own = m.own(); val t = now()
        shAsk.keys.retainAll { it in n.connected || it in n.shade }
        n.shade.toList().forEach { id -> val a = n.linkAddr[id]; if (a == null || !m.inNet(a) || id in shAsk && !own) { n.send(id, JSONObject().put("t", "sh").put("on", 0)); shAsk.remove(id); shOff[a ?: ""] = t; n.show(id) } }
        if (own && state == "idle") n.blue().forEach { id -> val a = n.linkAddr[id] ?: return@forEach; if (m.inNet(a) && t - (shOff[a] ?: 0L) > 15000 && t - (shAsk[id] ?: 0L) > 8000) { shAsk[id] = t; n.send(id, JSONObject().put("t", "sh").put("on", 1)) } }
    }
    private fun onShade(id: String, on: Int) { val n = net ?: return; val a = n.linkAddr[id] ?: return
        when (on) { 1 -> if (mesh?.inNet(a) == true && state == "idle") { n.send(id, JSONObject().put("t", "sh").put("on", 2)); n.hide(id) } else mesh?.onWan()
            2 -> if (id in shAsk && mesh?.own?.invoke() == true) n.hide(id) else n.send(id, JSONObject().put("t", "sh").put("on", 0))
            else -> { shAsk.remove(id); n.show(id) } } }
    /** Голос через сервер, когда напрямую сети не пускают. Включено; выключается в «Ещё». */
    var srvVoice by mutableStateOf(true); private set
    fun switchSrv(on: Boolean) { srvVoice = on; prefs.edit().putBoolean("srvv", on).apply() }
    fun viaSrv(a: String) = srvVoice && mesh?.inNet(a) == true && !tunOn(a) && reach(a) >= WAN - 1
    // ---- своя сеть Wi-Fi без роутера (Direct.kt) ----
    /** Пока ищем соседей без роутера, радио проверяем чаще, чем раз в три секунды. */
    private val quickDir = object : Runnable { override fun run() { if (net == null) return; val m = direct?.mode; if (m == "find" || m == "host" && direct?.members == 0) direct?.tick(); main.postDelayed(this, if (m == "find") 600 else 1500) } }
    private val strongPhone by lazy { try { val i = android.app.ActivityManager.MemoryInfo(); app.getSystemService(android.app.ActivityManager::class.java).getMemoryInfo(i); i.totalMem > 5_300_000_000L } catch (e: Exception) { false } }
    private var direct: Direct? = null; private var radio: DirectWifi? = null; private var shownAt = 0L
    var directOn by mutableStateOf(true); private set
    var directSt by mutableStateOf("off"); private set
    /** Что сейчас происходит с подключением: ключ подписи и имя; пусто — всё соединено. linkFrom — с какого времени ждём. */
    var linkStep by mutableStateOf(""); private set
    var linkWho by mutableStateOf(""); private set
    var linkFrom = 0L; private set
    private fun linkTick() { val n = net; val near = if (n == null) emptyList() else callPeople().filter { it.st == "near" }; val own = direct?.mode ?: "off"
        val k = if (n == null || n.connected.isNotEmpty() && near.isEmpty() && verifyQ.isEmpty()) "" else if (verifyQ.isNotEmpty()) "cs_code" else if (near.isNotEmpty()) "cs_near" else when (own) { "find" -> "cs_find"; "host" -> if (direct!!.members > 0) "cs_host1" else "cs_host0"; "in" -> "cs_in0"; else -> "cs_look" }
        if (k.isEmpty()) linkFrom = 0L else if (linkFrom == 0L) linkFrom = now(); linkWho = near.joinToString(", ") { it.name }; linkStep = k }
    /** Разговор принят, а звук ещё не пошёл: сколько секунд соединяем (−1 — уже слышно). */
    fun voiceWait(): Int { if (state != "talk" || gcall != null || relink || calls.isEmpty() || calls.values.any { it.ok } || vparts.isNotEmpty()) return -1; return ((now() - talkStart) / 1000).toInt() }
    fun directSay(t: Map<String, String>): String { val (m, n) = (directSt + ":").split(":").let { it[0] to it[1] }; return (t[if (radio?.none == true) "dr_none" else "dr_$m"] ?: "") + (if (m == "host") " $n" else "") + (radio?.err?.takeIf { it.isNotEmpty() && m == "find" }?.let { " ($it)" } ?: "") }
    fun switchDirect(on: Boolean) { directOn = on; prefs.edit().putBoolean("direct", on).apply(); if (on) { radio?.start(); direct?.kick() } else direct?.stop() }
    fun setInet(on: Boolean) { inetOn = on; prefs.edit().putBoolean("inet", on).apply(); if (on) startWan() else stopWan() }
    /** Познакомиться через интернет: попросить тех, от кого мы ещё ничего не получали, добавить нас в контакты. */
    private fun requests(only: String? = null) {
        val up = wan?.up == true; val near = neighbors().isNotEmpty(); if (!up && !near) return; val t = now()
        contacts.values.filter { !it.implicit && !it.seen && it.ek.isNotEmpty() && reach(it.addr) < 0 }.forEach { c ->
            val w = up && (c.addr == only || t - (reqAt[c.addr] ?: 0L) > 6 * 3600 * 1000L); val f = near && (c.addr == only || t - (rlAt[c.addr] ?: 0L) > 600000L)
            if (w) reqAt[c.addr] = t; if (f) rlAt[c.addr] = t; if (w || f) sendCard(c.addr, c.ek, w, f)
        }
    }
    private fun card(q: String = "") = JSONObject().put("t", "cr").apply { if (q.isNotEmpty()) put("q", q) }.put("k", b64(Ident.pub())).put("e", Ident.encPubB64()).put("n", nick).put("ph", myPhone)
    /** Наша карточка — в личный ящик человека: через интернет и через тех, кто рядом. */
    private fun sendCard(a: String, ek: String, viaWan: Boolean = true, viaNear: Boolean = true, q: String = "") {
        try { val b = Sealed.seal(card(q).toString().toByteArray(), ek); if (viaWan) wan?.request(a, b); if (viaNear) flood(Wan.inboxOf(a), b) } catch (e: Exception) { }
    }
    private fun onRequest(b: ByteArray) { if (b.size < 3000) Sealed.openNew(b)?.let { if (it.optString("t") == "cr") gotCard(it, false) } }
    private fun onNumber(b: ByteArray) { if (b.size < 3000 && Phone.ready(myPhone) != null) Phone.open(myPhone, b)?.let { if (it.optString("t") == "cr") gotCard(it, true) } }
    /** Пришла чья-то карточка: ответ на наш поиск по номеру, поиск нас по номеру или запрос по ID. Номер в ней человек написал сам. */
    private fun gotCard(j: JSONObject, byNumber: Boolean) {
        val k = j.getString("k"); val a = Ident.addr(Base64.decode(k, Base64.NO_WRAP)); val c = contacts[a]; val ph = Phone.norm(j.optString("ph")); val e = j.optString("e").take(200); val t = now(); if (a == myAddr) return
        if (j.has("q") && gotScan(j.optString("q"), k, e, j.optString("n").filter { !it.isISOControl() }.trim().take(30).ifBlank { "?" }, ph)) return
        if (qTok.remove(a) != null && c != null) addedNote(c.name)
        val found = if (ph.isEmpty()) null else look.firstOrNull { it.ph == ph }
        if (c != null && !c.implicit) {                                               // уже знакомы, а он нас ищет: отвечаем сами
            if (found != null) { look.remove(found); if (found.call.isNotEmpty()) dialing = Triple(a, found.call, t + 60000) }
            if (ph.isNotEmpty() && (c.phone.isEmpty() || c.phAuto)) contacts[a] = c.copy(phone = ph, phAuto = true)
            if (byNumber && t - (csAt[a] ?: 0L) > 60000) { csAt[a] = t; sendCard(a, e.ifEmpty { c.ek }) }
            persist(); return
        }
        if ((a in noReq && found == null) || reqs.any { it.addr == a } || reqs.size >= 20) return
        val n = j.optString("n").filter { !it.isISOControl() }.trim().take(30).ifBlank { "?" }
        val q = GMember(a, k, e, n, ph, if (found != null) "found" else if (byNumber) "by" else "", found?.call ?: ""); if (found != null) reqs.add(0, q) else reqs.add(q); persist()
        if (!appVisible) Notifs.post(app, 6, Notifs.simple(app, "👤 $n", Notifs.s(if (found != null) "found" else if (byNumber) "bynum" else "req")))
    }
    fun answerRequest(yes: Boolean) {
        val q = reqs.firstOrNull() ?: return; reqs.removeAt(0); Notifs.cancel(app, 6); if (q.how == "found") look.removeAll { it.ph == q.ph }
        if (yes) {
            addContact(q.pub, q.ek, q.name); contacts[q.addr]?.let { if (q.ph.isNotEmpty()) contacts[q.addr] = it.copy(phone = q.ph, phAuto = q.how != "found") }
            sendCard(q.addr, q.ek); if (q.how == "found" && q.call.isNotEmpty()) dialing = Triple(q.addr, q.call, now() + 60000)
        } else noReq.add(q.addr)
        persist()
    }
    // ---- номер телефона ----
    /** Ящик номера вычисляется долго — в фоне, потом начинаем его слушать. */
    private fun listenNumber() {
        val ph = myPhone; if (ph.isEmpty()) { wan?.let { it.number = ""; it.sync() }; return }
        io.execute { val b = Phone.box(ph); ui { if (myPhone == ph) wan?.let { it.number = b.topic; it.sync() } } }
    }
    /** Мой номер: контакты узнают его сами. false — номер непонятный. */
    fun setMyPhone(raw: String): Boolean {
        val ph = if (raw.isBlank()) "" else Phone.norm(raw); if (raw.isNotBlank() && ph.isEmpty()) return false; if (ph == myPhone) return true
        myPhone = ph; prefs.edit().putString("phone", ph).apply(); listenNumber()
        contacts.values.filter { !it.implicit && it.ek.isNotEmpty() }.forEach { outboxAdd(it.addr, JSONObject().put("t", "cd").put("ph", ph)) }; return true
    }
    /** Повторяем поиск, пока человек не ответит (до 7 дней): сразу, при появлении связи и раз в полчаса. */
    private fun lookup(fast: Boolean) {
        val t = now(); if (look.isEmpty()) return; look.removeAll { t - it.t > 7 * 24 * 3600 * 1000L }
        fun due(x: Long) = t - x > (if (fast) 5000L else 1800000L)
        val up = wan?.up == true; val near = neighbors().isNotEmpty()
        look.toList().forEach { l ->
            val w = up && due(l.aw); val f = near && due(l.al); if (!w && !f) return@forEach
            if (w) l.aw = t; if (f) l.al = t; val c = card()
            io.execute { try { val b = Phone.seal(l.ph, c); val p = Phone.box(l.ph).topic; ui { if (w) wan?.put(p, b, true); if (f) flood(p, b) } } catch (e: Exception) { } }
        }
    }
    /** Набрали номер. "ring" — звоним контакту, "off" — контакт не в сети, "wait" — ищем человека, иначе ошибка: bad, cc, self. */
    fun dial(raw: String, mode: String): String {
        val ph = Phone.norm(raw, myPhone); if (ph.isEmpty()) return if (myPhone.isNotEmpty() || raw.trim().startsWith("+") || raw.trim().startsWith("00")) "bad" else "cc"
        if (ph == myPhone) return "self"
        val c = contacts.values.filter { !it.implicit && it.phone == ph }.sortedWith(compareBy({ it.phAuto }, { reach(it.addr) < 0 })).firstOrNull()
        if (c != null) { val to = targetFor(c.addr) ?: return "off"; if (state == "idle" && ringFrom == null) ring(to, mode); return "ring" }
        look.removeAll { it.ph == ph }; while (look.size > 9) look.removeAt(0); look.add(Look(ph, now(), mode)); lookup(true); persist(); return "wait"
    }
    /** Поиск из шапки: "c:адрес" — уже в контактах, "wait" — ищем в сети, иначе ошибка: bad, cc, self. */
    fun find(raw: String): String {
        val ph = Phone.norm(raw, myPhone); val c = if (ph.isEmpty()) null else contacts.values.firstOrNull { !it.implicit && it.phone == ph }
        return if (c != null) "c:${c.addr}" else dial(raw, "")
    }
    fun lookEnd(l: Look) { look.remove(l); persist() }
    private fun autoDial() { val d = dialing ?: return; if (now() > d.third) dialing = null else if (state == "idle" && ringFrom == null) targetFor(d.first)?.let { dialing = null; ring(it, d.second) } }
    // ---- соседи: поиск без интернета и мост в интернет ----
    private fun neighbors() = net?.connected?.filter { !it.startsWith("m:") } ?: emptyList()
    /** Письмо в ящик обходит всех, кто рядом, от устройства к устройству. */
    private fun flood(p: String, b: ByteArray, from: String? = null, i: String = ByteArray(8).also { SecureRandom().nextBytes(it) }.joinToString("") { "%02x".format(it) }, h: Int = 10) {
        flSeen.add(i); if (flSeen.size > 1000) flSeen.remove(flSeen.first())
        neighbors().forEach { if (it != from) net?.send(it, JSONObject().put("t", "fl").put("i", i).put("h", h).put("p", p).put("d", b64(b))) }
    }
    private fun gwSync() { val w = wan ?: return; w.guest = gwSubs.values.flatten().toSet(); w.sync() }
    private fun gwPick() { val g = gws.minByOrNull { it.value }; wan?.near?.set(g?.key, g?.value ?: 0) }
    /** Сказать соседям, есть ли через нас выход в интернет. Тому, через кого выходим сами, — нет: иначе получится кольцо. */
    private fun gwTell(only: String? = null) {
        val w = wan; val h = if (w == null || !relayOn) -1 else if (w.direct) 0 else if (w.viaNear) w.near.h + 1 else -1
        (if (only != null) listOf(only) else neighbors()).forEach { net?.send(it, JSONObject().put("t", "gi").put("h", if (h > 3 || (h > 0 && w?.near?.gate == it)) -1 else h)) }
    }
    private fun nearMsg(id: String, m: JSONObject) {
        val topic = m.optString("p"); fun body() = Base64.decode(m.optString("d"), Base64.NO_WRAP)
        when (m.getString("t")) {
            "gv" -> tun?.nearMsg(id, m)
            "gi" -> { val h = m.optInt("h", -1); if (h in 0..3) gws[id] = h else gws.remove(id); gwPick() }
            "gs" -> { val l = m.optJSONArray("l") ?: JSONArray(); val s = (0 until minOf(l.length(), 800)).map { l.optString(it) }.filter { TOPIC.matches(it) }.toSet(); if (s.isNotEmpty() && relayOn) gwSubs[id] = s else gwSubs.remove(id); gwSync() }
            "gp" -> { val b = body(); if (id in gwSubs && TOPIC.matches(topic) && b.size < 40000 && mesh?.canRelay(b.size) == true) wan?.put(topic, b, m.optInt("q") == 1, m.optInt("n", -1)) }
            "gr" -> wan?.near?.let { if (it.gate == id) it.deliver(topic, body(), m.optInt("l", 1) != 0, m.optInt("n", -1)) }
            "fl" -> { val i = m.optString("i").take(16); val b = body(); val h = m.optInt("h")
                if (i.isEmpty() || i in flSeen || b.size > 4000 || !BOX.matches(topic)) return
                if (topic == Wan.inboxOf(myAddr)) { flSeen.add(i); onRequest(b) } else if (topic == Phone.ready(myPhone)?.topic) { flSeen.add(i); onNumber(b) }
                else if (h > 1 && mesh?.canRelay(b.size) == true) flood(topic, b, id, i, minOf(h, 10) - 1) }
        }
    }
    /** Wi-Fi или мобильная сеть сменились: ничего не ждём, проверяем и восстанавливаем всё сразу. */
    fun netChanged() { val n = net ?: return; cellCheck(); n.check(); wan?.kick(); pipes.keys.toList().forEach { pipeRetry(it, 1500) }; mesh?.refreshAll(); calls.values.forEach { it.restartIce() } }

    // ---- файлы ----
    private fun refreshXfers() { val l = files?.list() ?: emptyList(); if (l != xfers.toList()) { xfers.clear(); xfers.addAll(l) }; xferTick++ }
    fun answerOffer(yes: Boolean) { val o = offers.firstOrNull() ?: return; offers.removeAt(0); if (yes) files?.accept(o.addr, o.fid, o.name, o.size) else files?.reject(o.addr, o.fid); persist() }
    private val fhost = object : Files.Host {
        override fun send(a: String, j: JSONObject): Boolean { val p = pipes[a]?.pipe; if (p?.open == true && reach(a) != 0) { p.send(j.toString()); return true }; return sendToAddr(a, j) }
        override fun sure(a: String, j: JSONObject) { deliver(a, j) }
        override fun way(a: String, voice: Boolean): String? {
            val r = reach(a); if (r == 0) return "lan"; val p = pipes[a]; if (p?.pipe?.open == true) { p.used = now(); return "pipe" }      // прямой канал уже есть — сервер не нужен
            if (voice && r in 1 until WAN - 1) return "hop"                    // голосовое маленькое: дойдёт и по цепочке устройств
            if (r != WAN) return null                                         // по цепочке и через интернет соседа — только сообщения, голос и место
            // Через интернет — только прямой канал. Не вышло — пробуем снова через 2, 4, 8… и до 60 с; файл ждёт. Просьба открыть канал (pq) могла потеряться — повторяем через 5 с.
            val t = now()
            if (p == null || (p.fail > 0 && t - p.fail > minOf(60000L, 1000L shl minOf(p.n, 6))) || (p.fail == 0L && t - p.at > (if (myAddr < a || p.pipe != null) 30000 else 5000))) {
                val n = p?.n ?: 0; if (myAddr < a) pipeOpen(a, true).n = n else { pipes[a] = Pp(t, 0, n); sendToAddr(a, JSONObject().put("t", "pq")) }
            }
            return null
        }
        override fun chunk(a: String, way: String, j: JSONObject): Boolean {
            when (way) {
                "pipe" -> pipes[a]?.pipe?.takeIf { it.open }?.send(j.toString()) ?: return false
                "lan" -> { val n = net ?: return false; n.send(directId(a) ?: return false, j) }
                "hop" -> ui { sendToAddr(a, j) }
                else -> return false
            }
            return true
        }
        override fun voice(ev: String, x: Xfer, uri: String) = onVoice(ev, x, uri)
        override fun note(a: String, text: String, mine: Boolean, uri: String) { addMsg(keyFor("m:$a") ?: "c:$a", mine, text, "", uri) }
        override fun changed(save: Boolean) { refreshXfers(); if (save) persist() }
    }
    /** Собеседник или мы только что вернулись в сеть: прежняя попытка соединиться напрямую бесполезна, начинаем новую сразу. */
    private fun pipeRetry(a: String, ms: Long) { val p = pipes[a] ?: return; if (p.pipe?.open != true && now() - p.at > ms) { p.fail = 1; p.n = 1 } }
    private fun pipeEnd(a: String) { pipes.remove(a)?.pipe?.close() }
    private val stray = ArrayList<Triple<String, JSONObject, Long>>()             // адреса путей, обогнавшие предложение (сообщения идут по двум узлам)
    private fun keepStray(a: String, m: JSONObject) { stray.add(Triple(a, m, now())); if (stray.size > 60) stray.removeAt(0) }
    private fun takeStray(a: String, t: String): List<JSONObject> { val l = stray.filter { it.first == a && it.second.optString("t") == t && now() - it.third < 8000 }; stray.removeAll(l.toSet()); return l.map { it.second } }
    private fun pipeOpen(a: String, opener: Boolean, x: Int = SecureRandom().nextInt(Int.MAX_VALUE - 1) + 1): Pp {
        val n = pipes[a]?.n ?: 0; pipeEnd(a); val p = Pp(now(), x, n); pipes[a] = p
        try {
            p.pipe = Pipe(app, main, opener, false, { sendToAddr(a, it.put("x", x)) }, { p.used = now(); p.n = 0; p.fail = 0 }, { if (pipes[a] === p) { if (p.pipe?.wasOpen == true) pipes.remove(a) else { p.pipe = null; p.n++; p.fail = now() } } },
                { x -> try { val j = JSONObject(x); if (j.getString("t") in FILE) handle("m:$a", j) } catch (e: Exception) { } })
        } catch (e: Throwable) { p.pipe = null; p.n++; p.fail = now() }
        return p
    }
    private val NEAR = setOf("fl", "gi", "gs", "gp", "gr", "gv")
    private val FILE = setOf("fy", "fn", "fa", "fc", "fe", "fd", "fx", "rc", "du")
    fun shutdown() {
        endCall(true); direct?.stop(); direct = null; radio?.stop(); radio = null; directSt = "off"; linkStep = ""; linkFrom = 0L; files?.let { savedFiles = it.save(); it.stop() }; tun?.stop(); tun = null; vpipes.values.toList().forEach { it.close() }; vpipes.clear(); pipes.keys.toList().forEach { pipeEnd(it) }; stopWan(); mesh?.stop(); net?.stop(); net = null; mesh = null; files = null; started = false; verifyQ.clear(); gws.clear(); gwSubs.clear(); tick++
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
        shownAt = now(); direct?.kick(); wan?.kick(); n.refresh()                                  // поиск рядом: перезапуск и повторное подключение
        mesh?.refreshAll()                                       // дальние контакты: новый поиск пути
        calls.values.forEach { it.restartIce() }                 // идущий звонок: переподключить поток
        outbox.toList().forEach { attempt(it) }                  // сообщения «позже»: отправить прямо сейчас
        retryWipes()
        tick++
        main.postDelayed({ refreshing = false; tick++ }, 6000)
    }

    // ---- чат и группы ----
    fun sendText(o: String, x: String, re: Quote? = null, fw: Boolean = false) {
        val n = net ?: return; val id = newId(); tyAt.remove(chatKey(o))
        fun JSONObject.ex(): JSONObject { put("i", id); if (re != null) put("re", qj(re)); if (fw) put("fw", 1); return this }
        val ex: (Msg) -> Msg = { it.copy(id = id, re = re, fw = fw) }
        when {
            o.startsWith("g:") -> {
                val g = groups[o.removePrefix("g:")] ?: return
                memberAddrs(g).forEach { a ->
                    val j = JSONObject().put("t", "gm").put("gid", g.id).put("x", x).ex()
                    deliver(a, j)                                    // не в сети — доставится позже
                }
                addMsg(o, true, x, ex = ex)
            }
            o.startsWith("c:") -> {
                val a = o.removePrefix("c:"); val j = JSONObject().put("t", "chat").put("x", x).ex(); rc.mark(a, x)?.let { j.put("rk", it) }
                deliver(a, j)?.let { mid -> addMsg(o, true, x, mid, ex = ex) }
            }
            else -> { n.send(o, JSONObject().put("t", "chat").put("x", x).ex()); addMsg(keyFor(o) ?: return, true, x, ex = ex) }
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
        main.removeCallbacks(eye); if (on) main.post(eye) else screen(false, false)
    }
    /** Видеоразговор: экран сам не гаснет ни в одном окне программы. Гаснет, только если накрыть датчик над экраном, и загорается, когда его открыли. */
    var videoTalk by mutableStateOf(false)
    private var bright: PowerManager.WakeLock? = null; private var near: PowerManager.WakeLock? = null
    private val eye = object : Runnable { override fun run() { val v = state == "talk" && (mode == "v" || camOn || scrOn || remoteVideos.isNotEmpty() || duel.live != null); screen(v, v && shown && !pip && duel.live == null); main.postDelayed(this, 1000) } }
    /** cover — следить за датчиком: только пока открыта сама программа, чтобы рука не гасила экран в других программах. */
    @Suppress("DEPRECATION") private fun screen(on: Boolean, cover: Boolean) {
        if (videoTalk != on) videoTalk = on
        try {
            val pm = app.getSystemService(PowerManager::class.java)
            if (on) { if (bright == null) bright = pm.newWakeLock(PowerManager.SCREEN_BRIGHT_WAKE_LOCK, "talkwifi:video").apply { setReferenceCounted(false) }; if (bright?.isHeld != true) bright?.acquire(4 * 60 * 60 * 1000L) } else if (bright?.isHeld == true) bright?.release()
            if (cover) { if (near == null && pm.isWakeLockLevelSupported(PowerManager.PROXIMITY_SCREEN_OFF_WAKE_LOCK)) near = pm.newWakeLock(PowerManager.PROXIMITY_SCREEN_OFF_WAKE_LOCK, "talkwifi:cover").apply { setReferenceCounted(false) }; if (near?.isHeld == false) near?.acquire(4 * 60 * 60 * 1000L) }
            else if (near?.isHeld == true) near?.release(PowerManager.RELEASE_FLAG_WAIT_FOR_NO_PROXIMITY)                // накрыт прямо сейчас — загорится, когда откроют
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
    private fun dropCall(id: String) { calls.remove(id)?.close(); rtracks.remove(id); remoteVideos.remove(id); remoteScr.remove(id); lost.remove(id); peersIn = calls.size + vparts.size }
    /** Участники по порядку: кто раньше в разговоре — тот выше. */
    fun people(): List<String> {
        val l = if (peersIn < 0) emptyList() else (calls.keys.map { it.removePrefix("m:") } + vparts).distinct(); val m = gcall?.let { groups[it] }?.members?.map { it.addr } ?: return l
        return l.sortedBy { m.indexOf(it) }
    }
    // ---- нам звонят во время разговора ----
    private fun onAsk(a: String, id: String, m: JSONObject) {
        dropAsk(a); val k = Ask(a, titleFor(id), id, m); asks.add(k); sendToAddr(a, JSONObject().put("t", "bz"))
        try { android.media.ToneGenerator(android.media.AudioManager.STREAM_VOICE_CALL, 70).let { t -> t.startTone(android.media.ToneGenerator.TONE_SUP_CALL_WAITING, 3000); main.postDelayed({ t.release() }, 3500) } } catch (e: Exception) { }
        if (!appVisible) Notifs.post(app, 7, Notifs.simple(app, "📞 " + k.name, Notifs.s("ask")))
        main.postDelayed({ if (asks.any { it === k }) missAsk(k) }, 45000)
    }
    private fun dropAsk(a: String): Boolean { val had = asks.removeAll { it.addr == a }; if (asks.isEmpty()) Notifs.cancel(app, 7); return had }
    private fun missAsk(k: Ask) { if (dropAsk(k.addr)) { callLog.add(0, CallRec("c:${k.addr}", k.name, "miss", k.m.optString("m", "a"), now())); persist() } }
    fun answerAsk(a: String, yes: Boolean) { if (!dropAsk(a)) return; if (yes) addToCall(a) else sendToAddr(a, JSONObject().put("t", "no")) }
    /** Все вышли из разговора, к которому добавляли людей, — завершаем. */
    private fun alone() { val g = gcall?.let { groups[it] } ?: return; if (g.tmp && had && calls.isEmpty() && vparts.isEmpty() && invited.isEmpty()) endCall(true) }
    private fun hello(re: Boolean = false) = JSONObject().put("t", "gj").put("gid", gcall).put("ts", myTs).apply { if (re) put("re", 1) }
    /** id — «m:адрес». far — только голос через цепочку устройств или узел. */
    private fun newCall(id: String, caller: Boolean, far: Boolean = false) {
        val a = id.removePrefix("m:")
        if (far || media == null) addFar(a)
        else {
            val c = Call(app, { j -> ui { csend(id, j) } }, caller, media!!, { inetOn && reach(id.removePrefix("m:")) >= WAN - 1 }, { outTrack() }) { tr -> ui { if (id in calls) { rtracks[id] = tr; remoteVideos[id] = tr } } }
            calls[id] = c; had = true; invited.remove(a); if (caller) c.offer()
        }
        peersIn = calls.size + vparts.size
    }
    /** Прямого соединения нет, а через сервер звук и видео не идут: честно говорим об этом. */
    private fun noDirect(id: String) { val a = id.removePrefix("m:"); if (viaSrv(a)) { goFar(id, true); return }; csend(id, JSONObject().put("t", "nd").apply { gcall?.let { put("g", it) } }); lostDirect(a, "nodirect") }
    private fun lostDirect(a: String, why: String) {
        val g = gcall?.let { groups[it] }; val nm = nameOf(a, g)
        if (g == null) { endCall(true); callFail = nm to why; return }
        ndAt[a] = now(); invited.remove(a); tw.remove(a); vparts.remove(a); voice?.drop(a); callNote = nm + " — " + Notifs.s("nd"); dropCall("m:$a"); alone()
    }
    private fun sayFar(a: String) { sendToAddr(a, JSONObject().put("t", "far").apply { if (isGw(a)) put("gw", 1) }) }
    /** WebRTC не соединился, но есть цепочка устройств или сосед с интернетом: переходим на голос через них. */
    private fun goFar(id: String, tell: Boolean) { if (tell) sayFar(id.removePrefix("m:")); dropCall(id); addFar(id.removePrefix("m:")) }
    private fun startMedia(m: String, relay: Boolean = false) {
        val mm = if (relay && m == "v") "a" else m              // видео через цепочку телефонов не поддерживается
        if (!relay) { media = LocalMedia(app, mm == "v"); if (mm == "w") media!!.mute(true); localVideo = media!!.video }
        gRelay = relay; camOn = localVideo != null; camErr = mm == "v" && localVideo == null; scrErr = false; callNote = ""; invited.clear(); wants.clear(); had = false; rtracks.clear()
        mode = mm; state = "talk"; ndAt.clear(); tw.clear(); relink = false; main.removeCallbacks(callLoop); main.postDelayed(callLoop, 1000); talkStart = now(); wake(true); muted = false; lost.clear()
        speaker = mm != "a" && !AudioRoute.headset(app); AudioRoute.enter(app, speaker); TalkService.instance?.refresh()
    }
    fun endCall(notify: Boolean) {
        val n = net; rc.over(); duel.over()
        calls.values.forEach { it.quiet() }
        if (notify && n != null) {
            val g = gcall
            if (g != null) groups[g]?.let { gr -> memberAddrs(gr).forEach { sendToAddr(it, JSONObject().put("t", "gl").put("gid", g)) } }
            else peer?.let { csend(it, JSONObject().put("t", "bye")) }
        }
        finishRec()
        calls.values.forEach { it.close() }; calls.clear()
        val inTalk = state == "talk"
        voice?.stop(); voice = null; vparts.clear(); gRelay = false
        scr?.stop(); scr = null; scrOn = false; sndHas = false; ScreenSound.micOff = false; media?.close(); media = null; lost.clear()
        if (inTalk) AudioRoute.leave(app)
        gcall?.let { gj.remove(it); if (groups[it]?.tmp == true) groups.remove(it) }
        ringGid?.let { if (groups[it]?.tmp == true) groups.remove(it) }
        rtracks.clear(); invited.clear(); wants.clear(); camOn = false; muted = false; had = false
        remoteVideos.clear(); remoteScr.clear(); vinfo.clear(); localVideo = null; peersIn = 0
        relink = false; main.removeCallbacks(callLoop); state = "idle"; peer = null; ringFrom = null; ringGid = null; gcall = null; mode = "a"; talking = false
        Notifs.cancel(app, 2); stopRing(); wake(false); TalkService.instance?.refresh()
        asks.toList().forEach { k -> dropAsk(k.addr); ui { try { handle(k.id, k.m) } catch (e: Exception) { } } }       // разговор кончился — теперь это обычный входящий звонок
    }
    private fun link(gid: String) {
        gj[gid]?.toMap()?.forEach { (id, ts) -> val a = id.removePrefix("m:")
            if (id !in calls && a !in vparts && reach(a) >= 0) { if (isFar(a)) { addFar(a); if (isGw(a)) sayFar(a) } else if (myTs > ts && canTalk(a) && !skipNd(a)) newCall(id, true) }
        }
    }
    /** Идущий разговор становится групповым: соединения не рвутся, меняется только «комната». */
    private fun toGroup(gid: String) {
        rc.over(); duel.over()                                    // управление и игра бывают только вдвоём
        val g = groups[gid] ?: return; val old = gcall
        gcall = gid; myTs = SecureRandom().nextLong(); peer = null; had = true
        if (old != null) { gj.remove(old); if (groups[old]?.tmp == true) groups.remove(old) }
        val me = hello(); memberAddrs(g).forEach { if (reach(it) >= 0) sendToAddr(it, me) }
        if (!gRelay) link(gid)
        tick++
    }
    /** Кого можно позвать в разговор: контакты и устройства рядом, кто в сети и ещё не участвует. */
    /** Кого можно позвать: st = on — на связи, near — рядом, но ещё не подключён, off — не в сети. Уже участвующих нет. */
    class Cand(val key: String, val name: String, val reach: Int, val st: String)
    fun callPeople(): List<Cand> {
        val n = net ?: return emptyList(); val busy = vparts + calls.keys.mapNotNull { addrOf(it) } + invited.keys + listOfNotNull(peer?.let { addrOf(it) })
        val l = LinkedHashMap<String, Cand>(); val seen = n.names.keys.filter { !it.startsWith("m:") && it !in n.connected && n.linkAddr[it] == null }      // видны рядом, связи ещё нет
        n.linkAddr.forEach { (id, a) -> if (id in n.connected && a !in busy) l[a] = Cand(a, contacts[a]?.name ?: n.names[id] ?: "?", 0, "on") }
        contacts.values.forEach { c -> val r = reach(c.addr); if (c.addr !in busy && c.addr !in l && (r >= 0 || !c.implicit)) l[c.addr] = Cand(c.addr, c.name, r, if (r >= 0) "on" else if (seen.any { n.tagOf(it).let { g -> g.isNotEmpty() && c.addr.startsWith(g) } }) "near" else "off") }
        val uids = HashSet<String>(); val have = busy + l.keys + n.linkAddr.values
        seen.forEach { id -> val g = n.tagOf(id); if (uids.add(n.uid(id)) && (g.isEmpty() || have.none { it.startsWith(g) })) l[id] = Cand(id, n.names[id] ?: "?", -1, "near") }
        return l.values.sortedWith(compareBy({ listOf("on", "near", "off").indexOf(it.st) }, { it.name.lowercase() }))
    }
    /** Кого подключаем, чтобы сразу позвать: ключ -> (имя, когда нажали). */
    val wants = mutableStateMapOf<String, Pair<String, Long>>()
    fun callThem(x: Cand) { if (x.st == "on") addToCall(x.key) else { wants[x.key] = x.name to now(); wake(x.key) } }
    private fun wake(k: String) { val direct = k.length == 32 && contacts.containsKey(k); net?.wake(if (direct) "" else k, if (direct) k.take(8) else ""); if (direct) mesh?.refreshAll() }
    private fun checkWants() {
        val n = net ?: return
        wants.toMap().forEach { (k, w) ->
            // пока сверяли код, соединение могло смениться (Bluetooth ↔ Wi-Fi): ищем то же устройство по его номеру
            val a = if (contacts.containsKey(k)) k else n.linkAddr[k]?.takeIf { k in n.connected } ?: n.linkAddr.entries.firstOrNull { it.key in n.connected && n.uid(it.key) == n.uid(k) }?.value
            if (a != null && (a in vparts || a in invited || calls.keys.any { addrOf(it) == a })) wants.remove(k)
            else if (a != null && canTalk(a)) { wants.remove(k); addToCall(a); return }
            else if (now() - w.second > 90000) { wants.remove(k); callNote = w.first + " — " + Notifs.s("wantno") }
            else if (verifyQ.isEmpty() && (now() - w.second) / 1000 % 10 == 9L) wake(k)
        }
    }
    // ---- полоса связи: каким путём мы связаны ----
    /** r — как в reach; k — вид прямой связи; via — через кого идём; h — сколько устройств между нами. */
    class Path(val r: Int, val k: String = "", val gw: String = "", val via: String = "", val h: Int = 0)
    private fun who(id: String?): String = id?.let { i -> addrOf(i)?.let { contacts[it]?.name } ?: net?.names?.get(i) } ?: "?"
    fun path(a: String): Path? {
        val n = net ?: return null; val r = reach(a); if (r < 0) return null
        if (r == 0) { val w = n.way(directId(a) ?: return null); val ap = if (w.k == "router") n.lanInfo().ways.entries.firstOrNull { it.value.peer == w.gw && it.key in n.connected }?.key else null; return Path(0, w.k, w.gw, if (ap != null) who(ap) else "") }
        if (r == WAN) return Path(r); if (r == WAN - 1) return Path(r, via = who(wan?.near?.gate)); return Path(r, via = who(mesh?.via(a)), h = maxOf(1, r - 1))
    }
    /** Все, с кем сейчас есть связь: адрес -> путь. */
    fun paths(): List<Pair<String, Path>> = ((net?.linkAddr?.values ?: emptyList<String>()) + contacts.keys).distinct().mapNotNull { a -> path(a)?.let { a to it } }
    fun nameFor(a: String) = contacts[a]?.name ?: net?.linkAddr?.entries?.firstOrNull { it.value == a }?.key?.let { net?.names?.get(it) } ?: gcall?.let { nameOf(a, groups[it]) } ?: "?"
    /** С кем разговор: кого показывать в полосе. */
    fun callWith(): List<String> = if (state == "idle") emptyList() else if (gcall != null) (calls.keys.mapNotNull { addrOf(it) } + vparts).distinct() else listOfNotNull(peer?.let { addrOf(it) })
    fun gwName() = if (viaGw) who(wan?.near?.gate) else ""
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
        sendToAddr(addr, JSONObject().put("t", "ring").put("m", if (mode == "w") "w" else if (camOn) "v" else "a").put("g", gid).put("r", gRelay).put("mem", mj).apply { if (!gRelay) put("w", 1) })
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
    fun ring(id0: String, m0: String, ctl: Boolean = false, game: String = "") {
        val id = cid(id0); val a = id.removePrefix("m:"); callRelay = isFar(a); val m = if (callRelay && m0 == "v") "a" else m0
        peer = id; mode = m; state = "ringing"; peerBusy = false; lost.clear(); main.removeCallbacks(callLoop); main.postDelayed(callLoop, 1000)
        curRec = CallRec(keyFor(id) ?: titleFor(id), titleFor(id), "out", m, now())
        csend(id, JSONObject().put("t", "ring").put("m", m).apply { if (!callRelay) put("w", 1); if (ctl) put("rc", 1); if (game.isNotEmpty()) put("gm", game) })
        val at = curRec!!.t
        main.postDelayed({ if (state == "ringing" && peer == id && curRec?.t == at) endCall(true) }, 50000)     // не отвечают
    }
    /** Групповой звонок. Кто доступен по цепочке устройств — с теми голос; с остальными напрямую, с видео. */
    fun ringGroup(g: Group, m0: String) {
        val others = memberAddrs(g); val on = others.filter { canTalk(it) }; val relay = on.isNotEmpty() && on.all { isFar(it) }
        val m = if (relay && m0 == "v") "a" else m0
        curRec = CallRec("g:${g.id}", gtitle(g), "out", m, now())
        val msg = JSONObject().put("t", "ring").put("m", m).put("g", g.id).put("r", relay).apply { if (!relay) put("w", 1) }
        on.forEach { sendToAddr(it, msg) }
        joinGroup(g.id, m, relay)
    }
    fun acceptRing() {
        val id = ringFrom ?: return; val gid = ringGid; ringFrom = null; ringGid = null; Notifs.cancel(app, 2); stopRing()
        curRec = curRec?.copy(dir = "in")
        if (gid != null) joinGroup(gid, ringMode, ringRelay)
        else {
            csend(id, JSONObject().put("t", "yes")); peer = id
            callRelay = ringRelay; startMedia(ringMode, callRelay); if (ringRc && !callRelay) rc.ask = id.removePrefix("m:"); ringRc = false      // собеседник подключается по открытому доступу
            if (callRelay) { newCall(id, false, true); val a = id.removePrefix("m:"); if (isGw(a)) sayFar(a) }
        }
    }
    fun declineRing() {
        val id = ringFrom ?: return
        if (ringGid == null) { csend(id, JSONObject().put("t", "no")); peer = null }
        else if (groups[ringGid!!]?.tmp == true) csend(id, JSONObject().put("t", "no").put("g", ringGid))
        missRing()
    }
    private fun missRing() {
        ringGid?.let { if (groups[it]?.tmp == true) groups.remove(it) }
        if (peer == ringFrom) peer = null; duel.called = null
        ringFrom = null; ringGid = null; Notifs.cancel(app, 2); stopRing(); finishRec()
    }
    /** Камера посреди разговора. Доступна при прямой связи; через цепочку устройств идёт только голос. */
    fun canCam() = state == "talk" && !gRelay && !(vparts.isNotEmpty() && calls.isEmpty()) && media != null && mode != "w"
    fun toggleCamera() {
        val md = media ?: return; if (!canCam()) return
        if (camOn) {
            localVideo = null; camOn = false; if (scr == null) calls.values.forEach { it.setCam(null) }; md.stopVideo()
        } else {
            camErr = !md.startVideo(); if (camErr) return
            localVideo = md.video; camOn = true
            if (scr == null) calls.values.forEach { it.setCam(md.video) }                 // пока показываем экран, камера ждёт своей очереди
            if (!speaker && !AudioRoute.headset(app)) toggleSpeaker()                    // смотрят на экран — звук на громкую
        }
        tellCam(); TalkService.instance?.refresh()
    }
    /** Что сейчас уходит собеседникам: мой экран, а если его не показываем — камера. */
    private fun outTrack(): VideoTrack? = scr?.track ?: media?.video
    private fun camMsg() = JSONObject().put("t", "cam").put("on", if (camOn || scrOn) 1 else 0).apply { if (scrOn) put("scr", 1) }
    private fun tellCam() { calls.forEach { (id, x) -> x.scrTold = scrOn; csend(id, camMsg()) } }
    /** Показать собеседникам мой экран. data — согласие из системного окна. */
    fun startScreen(data: android.content.Intent) {
        if (!canCam() || scr != null) return; scrErr = false; scrOn = true; TalkService.instance?.refresh()            // Android разрешает захват только службе с этим назначением
        try { scr = ScreenShare(app, data) { stopScreen() } } catch (e: Throwable) { scrOn = false; scrErr = true; TalkService.instance?.refresh(); return }
        sndHas = scr?.sound == true; sndOn = true; ScreenSound.on = true; micSet(); if (sndHas) calls.values.forEach { it.voiceRate(128000) }
        calls.values.forEach { it.setCam(outTrack()) }; tellCam()
        if (!speaker && !AudioRoute.headset(app)) toggleSpeaker()
    }
    fun stopScreen() {
        val s = scr ?: return; scr = null; scrOn = false; if (rc.ses != null) rc.stop(false); calls.values.forEach { it.setCam(outTrack()) }; tellCam(); s.stop(); if (sndHas) calls.values.forEach { it.voiceRate(null) }; sndHas = false; micSet(); TalkService.instance?.refresh()
    }
    fun ptt(on: Boolean) { talking = on; micSet(); voice?.muted = !on }
    fun toggleMute() { muted = !muted; micSet(); voice?.muted = muted }
    /** Пока вместе с экраном идёт его звук, дорожку не выключаем: в ней только обнуляется микрофон. */
    private fun micSet() { val off = if (mode == "w") !talking else muted; if (scr?.sound == true) { ScreenSound.micOff = off; media?.mute(false) } else { ScreenSound.micOff = false; media?.mute(off) } }
    var sndOn by mutableStateOf(true); var sndHas by mutableStateOf(false)            // звук экрана: включён; удалось ли его взять
    fun toggleSnd() { sndOn = !sndOn; ScreenSound.on = sndOn }
    fun toggleSpeaker() { speaker = !speaker; AudioRoute.speaker(app, speaker) }
    private const val PATIENCE = 60000L
    /** Разговор вдвоём уже шёл, и связь пропала: столько ждём восстановления, потом закрываем разговор сами. */
    private const val QUIT = 5000L
    /** Почему разговор закрылся сам: «hung» — собеседник положил трубку, «cut5» — связь не вернулась. Показывается один раз. */
    var ended by mutableStateOf(""); private val byeAt = HashMap<String, Long>()
    private val callLoop = object : Runnable { override fun run() { if (state == "idle") return; try { watchCall() } catch (e: Exception) { }; main.postDelayed(this, 1000) } }
    private var beat = 0
    val vinfo = mutableStateMapOf<String, String>()           // что видим: адрес -> «1080p · 30»
    /** Раз в секунду: связь прервалась — прокладываем путь заново; нет её минуту — завершаем. */
    private fun watchCall() {
        if (state == "ringing") { val p = peer ?: return; if (reach(p.removePrefix("m:")) >= 0) lost.remove(p) else if (now() - lost.getOrPut(p) { now() } > 10000) endCall(false); return }
        if (state != "talk") return
        if (wants.isNotEmpty()) checkWants()
        scr?.turn(); if (scrOn) calls.forEach { (id, x) -> if (x.ok && !x.scrTold) { x.scrTold = true; if (sndHas) x.voiceRate(128000); csend(id, camMsg()) } }      // вошёл позже — пусть знает, что это экран
        var weak = false; val t = now(); val plain = !camOn && !scrOn && remoteVideos.isEmpty()      // только голос: ждать прямого пути дольше незачем
        if (beat % 2 == 0) calls.toMap().forEach { (id, c) -> c.quality(calls.size, reach(id.removePrefix("m:")) == 0 || directId(id) != null, remoteVideos.containsKey(id), scrOn, { ui(it) }) { x, src -> val a = id.removePrefix("m:"); if (x.isEmpty()) vinfo.remove(a) else vinfo[a] = x; if (src > 0 && !scrOn && id == calls.keys.firstOrNull()) media?.camFps(src) } }
        calls.toMap().forEach { (id, c) ->
            val on = reach(id.removePrefix("m:")) >= 0 || (c.ok && c.bad == 0L)      // прямая связь есть — сервер для разговора не нужен
            if (!on) lost.getOrPut(id) { t } else if (lost.remove(id) != null) c.restartIce()
            if (c.bad > 0 && t - c.bad > 1500) weak = true
            if (gcall == null && c.ok && c.bad > 0 && t - c.bad > QUIT) { val r = reach(id.removePrefix("m:")); if (r in 0 until WAN || viaSrv(id.removePrefix("m:"))) { goFar(id, true); return@forEach } else { endCall(true); ended = "cut5"; return } }      // рядом есть цепочка устройств — голос идёт через неё, иначе разговор окончен
            if (on && c.bad > 0) {
                val near = reach(id.removePrefix("m:")) < WAN; val w = t - c.bad
                if ((c.caller || isGw(id.removePrefix("m:"))) && near && w > (if (c.ok) 20000 else if (plain) 7000 else 12000)) { goFar(id, true); return@forEach }
                if (c.caller && !near && w > (if (srvVoice) (if (plain && !c.ok) 6000 else 11000) else if (c.ok) 45000 else 25000)) { noDirect(id); if (state != "talk") return; return@forEach }
                c.heal()
            }
            if (t - (lost[id] ?: t) > PATIENCE || (c.bad > 0 && t - c.bad > PATIENCE + 15000)) { if (gcall == null) { endCall(true); return } else dropCall(id) }
        }
        // голос через соседа: сосед соединяется с собеседником напрямую; не вышло за 35 с (или 45 с после обрыва) — говорим об этом
        vparts.filter { reach(it) >= WAN - 1 || tunOn(it) }.forEach { a ->
            tun?.need(a); val w = tw.getOrPut(a) { t to false }
            if (tunOn(a)) tw[a] = t to true else if (viaSrv(a)) tw[a] = t to false
            else { if (w.second && t - w.first > 1500) weak = true
                if (t - w.first > (if (w.second) 45000 else 35000)) { sendToAddr(a, JSONObject().put("t", "nd").apply { gcall?.let { put("g", it) } }); lostDirect(a, "gw"); if (state != "talk") return } }
        }
        if (gcall == null) peer?.let { p -> val k = "p:$p"; val pa = p.removePrefix("m:"); if (calls[p]?.let { it.ok && it.bad == 0L } == true || (pa in vparts && tunOn(pa)) || reach(pa) >= 0 && (!(pa in vparts && reach(pa) >= WAN - 1) || viaSrv(pa))) lost.remove(k) else { weak = true; if (t - lost.getOrPut(k) { t } > (if (pa in vparts && tw[pa]?.second != false) QUIT * 2 else PATIENCE)) { endCall(false); ended = "cut5"; return } } }
        relink = weak; if (beat++ % 3 != 0) return
        val g = gcall?.let { groups[it] } ?: return
        vparts.toList().forEach { a -> val k = "far:$a"
            if (reach(a) in 0 until WAN - 1 || tunOn(a) || viaSrv(a)) lost.remove(k) else if (now() - lost.getOrPut(k) { now() } > PATIENCE) { lost.remove(k); vparts.remove(a); voice?.drop(a); peersIn = calls.size + vparts.size } }
        val inCall = vparts + calls.keys.mapNotNull { addrOf(it) }
        memberAddrs(g).forEach { if (canTalk(it) && !skipNd(it) && it !in inCall && it !in invited) sendToAddr(it, hello()) }      // вдруг первое «я вошёл» потерялось
        invited.toMap().forEach { (a, at) -> if (now() - at > 50000) { invited.remove(a); callNote = nameOf(a, g) + " — " + Notifs.s("noans") } }
        alone()
    }
    fun switchCamera() { media?.switchCamera() }

    // ---- входящие сообщения (уже расшифрованы и проверены) ----
    private fun handle(id: String, m: JSONObject) {
        val n = net ?: return
        val t = m.getString("t"); val a = addrOf(id)
        if (t in NEAR) { if (!id.startsWith("m:")) nearMsg(id, m); return }
        val implicit = a != null && contacts[a]?.implicit == true   // «участник группы»: ему разрешены только групповые сообщения и звонки
        if (implicit && id.startsWith("m:") && (t in listOf("chat", "g", "wipe", "wok") || (t == "ring" && !m.has("g")))) return   // рядом с ним — обычное подключение с кодом
        val cid = cid(id)                                            // для звонков: человек, а не соединение
        val mid = m.optString("mid")
        val tracked = mid.isNotEmpty() && t in listOf("chat", "gm", "g", "fo", "fn", "fx", "cd", "rd")
        if (tracked) {                                              // повторы одного сообщения отбрасываем, но подтверждаем снова
            val dup = !seenMids.add(mid); if (seenMids.size > 1000) seenMids.remove(seenMids.first())
            if (dup) { if (a != null) ackTo(a, mid); return }
        }
        if ((t == "ring" || t == "up") && m.has("mem") && a != null) onTmpGroup(a, m)             // разговор превращают в групповой
        // собеседник думает, что разговор идёт, а у нас он закончен (наше «положил трубку» потерялось): говорим ещё раз
        if (state == "idle" && ringFrom == null && a != null && t in listOf("offer", "ice", "ri", "far", "vq", "cam") && now() - (byeAt[a] ?: 0) > 1000) { byeAt[a] = now(); csend(cid, JSONObject().put("t", "bye")) }
        when (t) {
            "ring" -> if (state == "ringing" && gcall == null && peer == cid && m.has("g") && groups[m.getString("g")]?.tmp == true) {      // мы звонили занятому, и он взял нас в общий разговор
                peer = null; joinGroup(m.getString("g"), mode, m.optBoolean("r"))
            } else if (state == "talk" && !m.has("g") && a != null && cid !in calls && a !in vparts && a !in invited && peer != cid) onAsk(a, id, m)
            else if (state == "idle" && ringFrom == null) {
                val mm = m.optString("m", "a").takeIf { it in listOf("a", "w", "v") } ?: "a"
                val gid = m.optString("g").takeIf { it.isNotEmpty() }
                var title: String? = null; var text = ""
                if (gid == null) {
                    ringRc = m.has("rc") && a != null && rc.auto(a); ringMode = if (ringRc) "a" else mm; ringFrom = cid; peer = cid; ringGid = null; duel.called = if (a != null && m.optString("gm") in listOf("duel", "coop")) Triple(a, m.optString("gm"), now()) else null; ringRelay = id.startsWith("m:") && (!m.has("w") || (a != null && isFar(a))); title = titleFor(id)
                    curRec = CallRec(keyFor(id) ?: title, title, "miss", mm, now())
                    text = Notifs.s(if (ringRc) "rcin" else if (duel.called != null) (if (duel.called!!.second == "coop") "inCoop" else "duel") else when (mm) { "w" -> "inw"; "v" -> "inv"; else -> "in" })
                } else {
                    val g = groups[gid]; val rl = m.optBoolean("r")
                    if (g != null && a != null && g.members.any { it.addr == a } && (rl || g.tmp || m.has("w") || !id.startsWith("m:"))) {
                        ringMode = mm; ringFrom = cid; ringGid = gid; ringRelay = rl; title = "👥 ${gtitle(g)}"; text = "${Notifs.s("gc")}: ${nameOf(a, g)}"
                        curRec = CallRec("g:$gid", gtitle(g), "miss", mm, now())
                    }
                }
                if (title != null) {
                    if (!appVisible && !(storm.front && !locked)) Notifs.post(app, 2, Notifs.ring(app, title, text)) else startRing()
                    main.postDelayed({ if (ringFrom == cid && state == "idle") missRing() }, 45000)
                }
            } else if (!m.has("g")) n.send(id, JSONObject().put("t", "no"))
            else if (groups[m.getString("g")]?.tmp == true && gcall != m.getString("g") && ringGid != m.getString("g")) n.send(id, JSONObject().put("t", "no").put("g", m.getString("g")))   // занят
            "yes" -> if (gcall == null && peer == cid && state == "ringing") { startMedia(mode, callRelay); newCall(cid, true, callRelay) }
            "sh" -> onShade(id, m.optInt("on"))
            "nd" -> if (a != null) { if (gcall != null) { if (m.optString("g") == gcall && (cid in calls || a in vparts || a in invited)) lostDirect(a, if (a in vparts) "gw" else "nodirect") } else if (peer == cid && state != "idle") lostDirect(a, if (a in vparts || state == "ringing") "gw" else "nodirect") }
            "tv" -> if (a != null) tun?.farMsg(a, m)
            "qa" -> n.pubs[id]?.let { gotScan(m.optString("q"), b64(it), n.encPubs[id] ?: "", n.names[id] ?: "?", "") }
            "qo" -> if (a != null && qTok.remove(a) != null) contacts[a]?.let { addedNote(it.name) }
            "pf", "pfq", "pfd" -> if (a != null) onProf(a, m)
            "bz" -> if (state == "ringing" && peer == cid) peerBusy = true
            "no", "bye" -> if (!m.has("g") && asks.any { it.addr == a }) missAsk(asks.first { it.addr == a })
                else if (m.has("g")) { if (gcall == m.getString("g") && a != null && invited.remove(a) != null) { callNote = nameOf(a, groups[gcall!!]) + " — " + Notifs.s("decl"); alone() } }
                else if (gcall == null && peer == cid) { val talk = state == "talk"; endCall(false); if (talk) ended = "hung" }
            "up" -> { val gid = m.getString("g"); val g = groups[gid]      // собеседник добавил кого-то: разговор стал групповым
                if (g != null && g.tmp && a != null && g.members.any { it.addr == a }) {
                    if (ringGid != null && ringGid == m.optString("f")) ringGid = gid
                    else if (state == "talk" && gcall != gid && (peer == cid || cid in calls || a in vparts) && !(gcall?.let { groups[it]?.tmp == true && it < gid } ?: false)) toGroup(gid)   // оба добавили сразу — побеждает меньший номер
                    tick++
                } }
            "cam" -> if (m.optInt("on") == 1) { if (m.optInt("scr") == 1) remoteScr[cid] = true else remoteScr.remove(cid); rtracks[cid]?.let { remoteVideos[cid] = it }; calls[cid]?.peerCam() } else { remoteVideos.remove(cid); remoteScr.remove(cid) }
            "vq" -> calls[cid]?.peerSees(m.optDouble("f", 0.0))
            "ri" -> calls[cid]?.restartIce()
            "far" -> if (cid in calls) { if (m.has("gw") || reach(cid.removePrefix("m:")) < WAN || srvVoice) goFar(cid, false) else noDirect(cid) }
                else if (a != null && gcall == null && peer == cid && state == "talk") { if (a !in vparts) addFar(a) }      // его предложение соединиться до нас так и не дошло
                else if (m.has("gw") && a != null && state == "talk" && a !in vparts && gj[gcall ?: ""]?.containsKey(cid) == true) addFar(a)
            "gj" -> if (a != null && skipNd(a)) { /* недавно не вышло напрямую */ } else { val gid = m.getString("gid"); val g = groups[gid]
                if (g != null && a != null && g.members.any { it.addr == a }) {
                    val re = m.has("re")
                    if (gcall == gid && gRelay) { if (a !in vparts) { addFar(a); sendToAddr(a, hello()) } else if (!re) sendToAddr(a, hello(true)) }
                    else {
                        val ts = m.optLong("ts"); val old = gj.getOrPut(gid) { mutableMapOf() }.put(cid, ts)
                        if (gcall == gid) {
                            if (old != ts) {                          // вошёл или вошёл заново: сообщаем о себе, иначе он о нас не узнает
                                if (old != null) { dropCall(cid); vparts.remove(a) }
                                sendToAddr(a, hello())
                            } else if (!re) sendToAddr(a, hello(true))        // повторяет — значит, не услышал нас
                            link(gid)
                        }
                    }
                } }
            "gl" -> { val gid = m.getString("gid"); gj[gid]?.remove(cid)
                if (ringGid == gid && ringFrom == cid && groups[gid]?.tmp == true) missRing()
                else if (gcall == gid) { if (a != null) { vparts.remove(a); voice?.drop(a) }; dropCall(cid); alone() } }
            "chat" -> keyFor(id)?.let { if (a != null) quietTy(it, a); addMsg(it, false, m.getString("x").take(2000), ex = extra(m, a ?: "")); if (a != null) rc.onChat(a, m.optJSONObject("rk")) }
            "rc" -> if (a != null) rc.on(a, m)
            "du" -> if (a != null) duel.on(a, m)
            "ar" -> if (a != null) storm.on(a, m)
            "rd" -> if (a != null) onRead(a, m)
            "ty" -> if (a != null) onTyping(a, m)
            "tq", "tr" -> if (a != null) onTr(a, m)
            "ack" -> { val k = m.optString("mid"); if (k.isNotEmpty()) { outbox.removeAll { it.mid == k }; if (k !in acked) acked.add(k); persist() } }
            "wipe" -> { val k = keyFor(id); val who = n.names[id]
                if (k != null && (k.startsWith("c:") || (who != null && Trust.get(who) != null))) {
                    wipeLocal(k); n.send(id, JSONObject().put("t", "wok"))
                    try { Toast.makeText(app, Notifs.s("wiped"), Toast.LENGTH_LONG).show() } catch (e: Exception) { }
                } }
            "cd" -> if (a != null) { val ph = Phone.norm(m.optString("ph")); contacts[a]?.let { if (!it.implicit && (it.phone.isEmpty() || it.phAuto)) { contacts[a] = it.copy(phone = ph, phAuto = true); persist() } } }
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
                if (g != null && a != null && g.members.any { it.addr == a }) { quietTy("g:" + g.id, a); addMsg("g:" + g.id, false, "${nameOf(a, g)}: ${m.getString("x").take(2000)}", ex = extra(m, a)) } }
            "fo" -> if (a != null) { val s = m.getLong("s"); val f = m.getString("f").take(16); val nm = m.getString("n").take(80)
                if (offers.any { it.addr == a && it.fid == f } || files?.known(a, f) != false) { /* повтор */ }
                else if (m.optInt("v") != 2) { sendToAddr(a, JSONObject().put("t", "fn").put("f", f)); addMsg(keyFor(cid) ?: "c:$a", false, "⚠ 📎 $nm: " + Notifs.s("oldver")) }
                else if (s !in 1..Files.MAX || offers.size >= 20) files?.reject(a, f)
                else if (m.optJSONObject("vm")?.let { v -> s <= VOICE_MAX && (contacts[a]?.implicit == false || !id.startsWith("m:") || groups[v.optString("g")]?.members?.any { it.addr == a } == true) } == true) { val v = m.getJSONObject("vm"); quietTy(if (v.has("g")) "g:" + v.optString("g") else keyFor("m:$a") ?: "", a); files?.accept(a, f, nm, s, v) }      // голосовое принимаем без вопроса
                else { offers.add(FileOffer(a, f, nm, s)); persist(); if (!appVisible) Notifs.post(app, 4, Notifs.simple(app, titleFor(cid), "📎 " + Notifs.s("file"))) } }
            "fy", "fn", "fa", "fc", "fe", "fd", "fx" -> if (a != null) { if (t == "fx") offers.removeAll { it.addr == a && it.fid == m.optString("f") }; files?.handle(a, m) }
            "pq" -> if (a != null && myAddr < a) { val p = pipes[a]; if (p == null || (p.pipe?.open != true && now() - p.at > 8000)) pipeOpen(a, true) }
            "po" -> if (a != null) { val x = m.optInt("x"); pipeOpen(a, false, x).pipe?.let { p -> takeStray(a, "pi").filter { it.optInt("x") == x }.forEach { p.onSignal(it) }; p.onSignal(m) } }
            "pa", "pi" -> if (a != null) { val p = pipes[a]; if (p?.x == m.optInt("x")) p.pipe?.onSignal(m) else if (t == "pi") keepStray(a, m) }
            else -> { // offer / answer / ice
                if (t == "offer" && a != null && isGw(a) && state == "talk" && cid !in calls && (if (gcall == null) peer == cid else groups[gcall!!]?.members?.any { it.addr == a } == true)) { if (a !in vparts) addFar(a); sayFar(a); return }
                if (t == "offer" && a != null && skipNd(a)) return
                if (t == "offer" && a != null && a in vparts && state == "talk") { sayFar(a); return }      // у нас нет прямого выхода: только голос через цепочку
                if (t == "offer" && cid !in calls && media != null && a !in vparts) {
                    val gid = gcall
                    if (gid == null) { if (peer == cid) newCall(cid, false) }
                    else { val g = groups[gid]; if (g != null && a != null && g.members.any { it.addr == a } && gj[gid]?.containsKey(cid) == true) newCall(cid, false) }     // вышедший не возвращается запоздалым предложением
                }
                val cl = calls[cid]; if (cl == null) { if (t == "ice" && a != null) keepStray(a, m) } else { if (t == "offer" && a != null) takeStray(a, "ice").forEach { cl.onSignal(it) }; cl.onSignal(m) }
            }
        }
        if (tracked && a != null) ackTo(a, mid)                     // подтверждаем получение отправителю (он узнает, что доставлено)
    }
}
