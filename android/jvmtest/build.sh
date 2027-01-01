#!/usr/bin/env bash
# Собирает НАСТОЯЩЕЕ ядро Android (Core, Net, LanLink, Mesh, Files…) для запуска на обычной Java и соединяет его с Windows-версией по сети.
# Нужны: JDK 17+, git, curl, unzip, node. Запуск: bash android/jvmtest/build.sh && node android/jvmtest/bridge.js
# Не проверяются: Bluetooth/Nearby, WebRTC, микрофон, экраны и фоновая работа Android — это только на телефоне.
set -e
HERE="$(cd "$(dirname "$0")" && pwd)"; K="$HERE/../app/src/main/java/com/talkwifi"; W="${TW_JVM:-$HOME/.cache/talkwifi-jvm}"; mkdir -p "$W"; cd "$W"
[ -d kotlinc ] || { curl -sSfL -o k.zip https://github.com/JetBrains/kotlin/releases/download/v2.0.20/kotlin-compiler-2.0.20.zip; unzip -q k.zip; rm k.zip; }
[ -d json ] || git clone -q --depth 1 https://github.com/stleary/JSON-java json
[ -d ap ] || { git clone -q --depth 1 --filter=blob:none --sparse https://github.com/Sable/android-platforms ap; git -C ap sparse-checkout set android-37; }
rm -rf kt2 classes; mkdir kt2 classes; JAR=ap/android-37/android.jar
javac -nowarn -d classes -cp $JAR $(find "$HERE/android-src" json/src/main/java -name '*.java')
for f in Vq Fetch Wan Tun Phone Place Pipe Net LanLink Core Call Files Mesh Sealed Secure Ident Store Updater AudioRoute Remote Duel Storm Upnp Direct Quick; do cp "$K/$f.kt" kt2/; done
python3 -I - "$K" <<'P'
import sys,re
K=sys.argv[1]
s=open('kt2/Ident.kt').read()     # вместо Android Keystore — обычный ключ в памяти (тот же алгоритм)
a=s.index('    private fun pair()'); b=s.index('    fun pub(): ByteArray')
s=s[:a]+'    private val kp by lazy { val f = java.io.File(System.getProperty("tw.dir"), "id.key"); if (f.exists()) java.io.ObjectInputStream(f.inputStream()).use { it.readObject() as KeyPair } else KeyPairGenerator.getInstance("EC").apply { initialize(ECGenParameterSpec("secp256r1")) }.generateKeyPair().also { k -> java.io.ObjectOutputStream(f.outputStream()).use { it.writeObject(k) } } }\n    private fun pair(): Pair<PrivateKey, PublicKey> = kp.private to kp.public\n'+s[b:]
open('kt2/Ident.kt','w').write(s)
s=open('kt2/Store.kt').read()
a=s.index('    private fun key()'); b=s.index('    @Synchronized fun writeBlob')
s=s[:a]+'    private val k: SecretKey = javax.crypto.spec.SecretKeySpec(ByteArray(32), "AES")\n    private fun key() = k\n'+s[b:]
open('kt2/Store.kt','w').write(s)
s=open('kt2/LanLink.kt').read(); s=s.replace('        if (running) return\n','        if (running || System.getProperty("tw.nolan") != null) return\n',1); open('kt2/LanLink.kt','w').write(s)     # «другой город»: локальной сети нет
v=open(K+'/Voice.kt').read(); v=v[:v.index('/** Голос для звонков')]
v+='''
class RelayVoice(ctx: Context, val onFrame: (ByteArray) -> Unit) { var muted = false; @Volatile var got = 0; @Volatile var peak = 0
  fun start() { last = this }; fun stop() {}; fun drop(f: String) {}
  fun play(f: String, b: ByteArray) { got++; peak = maxOf(peak, Adpcm().decode(b).maxOf { kotlin.math.abs(it.toInt()) }) }
  companion object { var last: RelayVoice? = null } }
'''
open('kt2/Voice.kt','w').write(v)
P
cat > kt2/Main.kt <<'K'
package com.talkwifi
import org.json.JSONObject
import org.json.JSONArray
object Notifs { val log = java.util.concurrent.CopyOnWriteArrayList<String>(); fun init(c: Any) {}; fun s(k: String) = k; fun shadeHidden(a: Any) = true; fun message(a: Any, i: Int, t: String, x: String) = "$t: $x"; fun beep(c: Any) {}; fun horn(a: Any) = android.net.Uri.parse("a:b"); fun game(a: Any, t: String, x: String) = "$t: $x"; fun simple(a: Any, t: String, x: String) = "$t: $x"; fun ring(a: Any, t: String, x: String) = "RING $t"; fun post(c: Any, i: Int, n: String) { log.add(n) }; fun cancel(c: Any, i: Int) {} }
class DirectWifi(c: Any, val e: () -> Unit) : Direct.Radio { fun log(s: String) {}; val none = System.getProperty("tw.direct") == null; var err = ""; fun allowed() = true; fun wifiOn() = true; fun start() {}; fun stop() {}; override fun look(cb: (Direct.Group?) -> Unit) = cb(null); override fun join(wide: Boolean, cb: (Boolean) -> Unit) = cb(true); override fun host(cb: (Boolean) -> Unit) = cb(true); override fun leave(cb: () -> Unit) = cb(); override fun rival() = false }
class TalkService { fun refresh() {}; fun locks() {}; companion object { var instance: TalkService? = null } }
fun <T> onUi(f: () -> T): T { val r = java.util.concurrent.CompletableFuture<T>(); Core.ui { try { r.complete(f()) } catch (e: Throwable) { r.completeExceptionally(e) } }; return r.get() }
@Volatile var trR = ""; val duEv = java.util.concurrent.CopyOnWriteArrayList<String>(); val handsLog = java.util.concurrent.CopyOnWriteArrayList<String>(); @Volatile var handsOn = false
fun main() {
  Core.init(android.app.Application()); val c = Core; System.getProperty("tw.wan").let { if (it == null) c.setInet(false) else Wan.servers = it.split(",") }; Files.ASK = 1500
  while (true) { val l = readLine() ?: break; val j = JSONObject(l); val o = JSONObject()
    try { o.put("r", onUi { when (j.getString("c")) {
      "start" -> { c.begin(j.getString("n")); "ok" }
      "accept" -> { c.verifyAccept(true); "ok" }
      "cell" -> { val f = c.javaClass.getDeclaredField("mesh"); f.isAccessible = true; (f.get(c) as Mesh).own = { j.getBoolean("on") }; "ok" }
      "srv" -> { c.switchSrv(j.getBoolean("on")); "ok" }
      "text" -> { c.sendText(j.getString("k"), j.getString("x")); "ok" }
      "byid" -> c.addContactById(j.getString("x")).toString()
      "add" -> c.addContactNearby(c.directId(j.getString("a"))!!).toString()
      "ring" -> { c.ring(c.targetFor(j.getString("a"))!!, j.getString("m")); "ok" }
      "answer" -> { c.acceptRing(); "ok" }
      "fetch" -> { Fetch.READ = 1500; Fetch.GIVEUP = j.optLong("give", 60000); val f = Fetch(java.io.File(j.getString("d")), j.getString("u"), j.optString("h").ifEmpty { null }, j.optString("i").ifEmpty { null }?.let { java.io.File(it) }, { true }) { a, b, w -> if (b > 0) System.out.println("P ${a * 100 / b} $w") }
          Thread { try { val r = f.run(); System.out.println("F ok ${r.length()} ${f.fetched} ${f.reused}") } catch (e: Exception) { System.out.println("F err ${e.message}") } }.start(); "ok" }
      "scr" -> { val u = Class.forName("sun.misc.Unsafe").getDeclaredField("theUnsafe").apply { isAccessible = true }.get(null) as sun.misc.Unsafe; c.startScreen(u.allocateInstance(android.content.Intent::class.java) as android.content.Intent); c.scrOn.toString() }
      "rc" -> JSONObject().put("out", c.rc.offer?.addr ?: "").put("in", c.rc.inp?.let { it.addr + ":" + it.d + ":" + it.hours + ":" + it.err + ":" + it.left } ?: "").put("g", JSONObject(c.rc.grants.mapValues { it.value.till })).put("a", JSONObject(c.rc.access.mapValues { it.value.d })).put("ses", c.rc.ses ?: "").put("ctl", c.rc.ctl?.let { it.addr + ":" + it.d + ":" + it.n } ?: "").put("ask", c.rc.ask ?: "").put("note", c.rc.note).put("hands", handsLog.joinToString("|")).put("on", handsOn).toString()
      "hands" -> { c.rc.hands = object : Hands { override fun begin(addr: String) { handsOn = true }; override fun input(l: JSONArray) { handsLog.add(l.toString()) }; override fun end() { handsOn = false }; override fun off() { c.rc.hands = null } }; "ok" }
      "rcOffer" -> c.rc.propose(j.getString("a"), j.getString("p"), j.optInt("h", 24))
      "rcChat" -> { c.rc.sendPass(); "ok" }
      "rcEnter" -> { c.rc.enter(j.getString("p")); "ok" }
      "rcScreen" -> { val u = Class.forName("sun.misc.Unsafe").getDeclaredField("theUnsafe").apply { isAccessible = true }.get(null) as sun.misc.Unsafe; c.rcScreen(u.allocateInstance(android.content.Intent::class.java) as android.content.Intent); c.scrOn.toString() }
      "rcInput" -> { val a = j.getJSONArray("e"); c.rc.input(*(0 until a.length()).map { a.getJSONArray(it) }.toTypedArray()).toString() }
      "rcStop" -> { c.rc.stop(true); "ok" }
      "rcRevoke" -> { c.rc.revoke(j.getString("a")); "ok" }
      "prog" -> c.prog.toString()
      "earn" -> c.gameEarn(j.getInt("n"), j.getInt("l"))
      "buy" -> c.gameBuy(j.getString("k"))
      "storm" -> JSONObject().put("in", c.storm.inp ?: "").put("ev", duEv.joinToString("|")).toString()
      "stGo" -> { val a = c.storm.accept(); c.storm.enter(); c.storm.ready { x, m -> duEv.add(x.take(6) + m) }; c.storm.fastOut = { l -> duEv.add("FAST" + l) }; a ?: "" }
      "stFast" -> c.storm.quick.send(j.getString("a"), j.getString("s"))
      "upnp" -> { Upnp.port = j.getInt("p"); Upnp.host = j.getString("h"); Upnp.any = true; val q = java.util.concurrent.LinkedBlockingQueue<String>(); Upnp.map(j.getInt("x")) { q.add(it) }; q.poll(9, java.util.concurrent.TimeUnit.SECONDS) ?: "?" }
      "stNo" -> { c.storm.refuse(); "ok" }
      "stSend" -> c.storm.send(j.getString("a"), j.getJSONObject("m")).toString()
      "duKit" -> { c.duel.mine = Duel.clean(j.getJSONObject("kit")); "ok" }
      "du" -> JSONObject().put("kit", c.duel.theirs?.toString() ?: "").put("out", c.duel.out ?: "").put("in", c.duel.inp ?: "").put("live", c.duel.live ?: "").put("host", c.duel.host).put("note", c.duel.note).put("ev", duEv.joinToString("|")).put("mic", c.muted).toString()
      "duGo" -> { c.duel.duo = false; c.duel.invite(); "ok" }
      "duTeam" -> { c.duel.duo = true; val l = j.getString("a").split(","); c.duel.invite(null, l); "ok" }
      "duCall" -> c.duel.call(j.getString("a"), j.optBoolean("two"), JSONObject("{\"w\":{\"pistol\":12},\"h\":100}"))
      "duCalling" -> c.duel.calling().toString() + " " + (c.duel.called?.second ?: "")
      "duMates" -> "${c.duel.mates().size} ${c.callWith().size} ${c.gcall != null} ${c.canCam()} " + c.callWith().joinToString { c.rcWay(it) ?: "-" }
      "duSendTo" -> { c.duel.sendTo(j.getInt("s"), j.getString("d")); "ok" }
      "duYes" -> { c.duel.accept(); "ok" }
      "duNo" -> { c.duel.decline(); "ok" }
      "duCancel" -> { c.duel.cancel(); "ok" }
      "duReady" -> { c.duel.ready { duEv.add(it.toString()) }; "ok" }
      "duSend" -> { c.duel.send(j.getString("d")); "ok" }
      "duQuit" -> { c.duel.quit(); "ok" }
      "duClr" -> { duEv.clear(); c.duel.note = ""; "ok" }
      "rcStart" -> { c.rcStart(j.getString("a")); "ok" }
      "rcLeave" -> { c.rc.leave(); "ok" }
      "rcReload" -> { val x = Remote(c); x.load(c.rc.dump()); x.dump() }
      "scrOff" -> { c.stopScreen(); c.scrOn.toString() }
      "rscr" -> c.remoteScr.size.toString()
      "qr" -> { c.qrShow(true); c.qrText() }
      "qrOff" -> { c.qrOn = false; "ok" }
      "nick" -> c.setNick(j.getString("n")).toString()
      "av" -> { c.store.writeBlob("av_${c.me()}.bin", android.util.Base64.decode(j.getString("d"), 2)); c.myAv = j.getString("v"); c.refreshProfile(); "ok" }
      "find" -> c.find(j.getString("x"))
      "clrf" -> { c.callFail = null; "ok" }
      "end" -> { c.endCall(true); "ok" }
      "group" -> { val a = j.getJSONArray("s"); c.createGroup(j.getString("n"), (0 until a.length()).map { a.getString(it) }); c.groups.keys.first() }
      "ringg" -> { c.ringGroup(c.groups[j.getString("g")]!!, "a"); "ok" }
      "addc" -> { c.addToCall(j.getString("a")); "ok" }
      "cam" -> { c.toggleCamera(); "ok" }
      "decline" -> { c.declineRing(); "ok" }
      "cands" -> c.callPeople().filter { it.st == "on" }.joinToString(",") { it.key }
      "people" -> c.callPeople().joinToString(",") { it.name + ":" + it.st }
      "want" -> { val x = c.callPeople().first { it.name == j.getString("n") }; c.callThem(x); x.st }
      "paths" -> c.paths().joinToString(",") { (a, p) -> c.nameFor(a) + ":" + p.r + ":" + p.k + ":" + p.via + ":" + p.h }
      "frame" -> { val pcm = ShortArray(640) { (9000 * kotlin.math.sin(it / 8.0)).toInt().toShort() }; val e = Adpcm(); repeat(20) { RelayVoice.last!!.onFrame(e.encode(pcm)) }; "ok" }
      "file" -> { c.files!!.offer(android.net.Uri(j.getString("p")), c.fileTo(j.getString("k"))); "ok" }
      "take" -> { c.answerOffer(true); "ok" }
      "wipe" -> { c.wipe(j.getString("k"), true); "ok" }
      "req" -> { c.answerRequest(j.optBoolean("y", true)); "ok" }
      "phone" -> c.setMyPhone(j.getString("x")).toString()
      "dial" -> c.dial(j.getString("x"), j.optString("m", "a"))
      "relay" -> { c.setRelay(j.getBoolean("on")); "ok" }
      "inet" -> { c.setInet(j.getBoolean("on")); "ok" }
      "rows" -> JSONArray(c.chatRows().map { JSONObject().put("k", it.key).put("t", it.title).put("on", it.online).put("un", c.unread[it.key] ?: 0).put("x", it.last?.text ?: "").put("uri", it.last?.uri ?: "").put("at", it.last?.t ?: 0) }).toString()
      "fill" -> { repeat(j.getInt("n")) { i -> c.addMsg(j.getString("k"), true, "строка $i") }; "ok" }
      "read" -> { c.read(j.getString("k")); "ok" }
      "voice" -> { val f = c.newVoice(); java.io.File(j.getString("p")).copyTo(f, true); c.sendVoice(j.getString("k"), f, j.getInt("d"), "ru", c.chat(j.getString("k")).lastOrNull { !it.mine }?.let { c.quote(j.getString("k"), it) }).toString() }
      "reply" -> { val m = c.chat(j.getString("k")).last(); c.sendText(j.getString("k"), j.getString("x"), c.quote(j.getString("k"), m)); "ok" }
      "last" -> { val k = j.getString("k"); val m = c.chat(k).last(); JSONObject().put("x", m.text).put("m", m.mine).put("mark", c.mark(k, m)).put("re", m.re?.let { it.n + "|" + it.x } ?: "").put("fw", m.fw).put("vd", m.vd).put("uri", m.uri).put("tx", m.tx).put("tr", m.tr).put("id", m.id).toString() }
      "fwd" -> { val k = j.getString("k"); c.forward(k, c.chat(k).last(), listOf(j.getString("to"))); "ok" }
      "typing" -> { c.tellTyping(j.getString("k"), j.optBoolean("v")); "ok" }
      "ty" -> c.typing[j.getString("k")]?.values?.joinToString(",") { it.name + ":" + it.voice } ?: ""
      "search" -> c.search(j.getString("x")).joinToString("|") { it.second.text }
      "goog" -> { c.google = object : Google { override fun run(uri: String, lang: String, text: String, to: String, done: (Pair<String, String>?, String) -> Unit) { if (j.optString("err").isNotEmpty()) done(null, j.getString("err")) else done((if (uri.isEmpty()) text else "слова") to "$to:" + (if (uri.isEmpty()) text else "слова"), "") } }; if (j.optBoolean("ok")) c.allowGoogle(true); "ok" }
      "tr" -> { val k = j.getString("k"); val b = java.lang.StringBuilder(); c.translate(k, c.chat(k).last(), j.getString("to")) { b.append(it.ifEmpty { "ok" }); trR = b.toString() }; trR = ""; "ok" }
      "trr" -> trR
      "pin" -> c.setPin(j.optString("o"), j.optString("p")).toString() + c.pinOn
      "lock" -> { c.locked = true; "ok" }
      "unlock" -> c.unlock(j.getString("p")).toString() + ":" + c.pinWait()
      "save" -> { c.store.loadChats().size.toString() }
      "count" -> c.chat(j.getString("k")).size.toString()
      "delc" -> { c.deleteContact(j.getString("a")); "ok" }
      "place" -> Place.parse(j.getString("x"))!!.let { "${it.lat} ${it.lon} ${it.acc} " + Place.short(j.getString("x")) }
      "ptext" -> Place.text(j.getDouble("a"), j.getDouble("o"), j.getDouble("r").toFloat())
      "ask" -> { c.answerAsk(c.asks.first().addr, j.optBoolean("y", true)); "ok" }
      "vq" -> { val q = SendQ(); val a = j.getJSONArray("s"); (0 until a.length()).joinToString(" ") { i -> val x = a.getJSONObject(i); q.tick(x.getDouble("src"), x.getDouble("out"), if (x.isNull("rx")) null else x.getDouble("rx"), x.getInt("h"), x.optInt("peers", 1), x.optBoolean("net"), if (x.isNull("bw")) null else x.getDouble("bw"), x.optDouble("enc", 0.0), x.optBoolean("scr"))?.let { "${it.height}/${it.rate}" } ?: "-" } }
      "net" -> { c.netChanged(); "ok" }
      "cancel" -> { c.files!!.cancel(c.xfers.first()); "ok" }
      "refresh" -> { c.refreshLinks(); "ok" }
      "quit" -> { kotlin.system.exitProcess(0) }
      else -> JSONObject().put("id", c.myId()).put("me", c.myAddr).put("verify", c.verifyQ.firstOrNull()?.third ?: "").put("state", c.state).put("mode", c.mode).put("ring", c.ringFrom != null).put("gring", c.ringGid ?: "").put("offer", c.offerIn?.name ?: "")
        .put("conn", JSONArray(c.net?.connected?.toList() ?: listOf<String>())).put("addrs", JSONArray(c.net?.linkAddr?.values?.toList() ?: listOf<String>())).put("groups", JSONArray(c.groups.keys.toList())).put("peersIn", c.peersIn).put("gcall", c.gcall ?: "").put("inv", c.invited.size).put("note", c.callNote).put("req", c.reqs.firstOrNull()?.name ?: "").put("how", c.reqs.firstOrNull()?.how ?: "").put("gw", c.viaGw).put("ask", c.asks.firstOrNull()?.name ?: "").put("busy", c.peerBusy).put("people", JSONArray(c.people())).put("look", c.look.size).put("tel", JSONObject(c.contacts.mapValues { it.value.phone })).put("inet", c.inetUp).put("reach", JSONObject(c.contacts.keys.associateWith { c.reach(it) })).put("nlog", JSONArray(Notifs.log.toList())).put("alert", c.alertNick ?: "").put("cn", JSONObject(c.contacts.mapValues { it.value.name })).put("av", JSONObject(c.contacts.mapValues { it.value.av })).put("tun", JSONArray(c.contacts.keys.filter { c.tunOn(it) })).put("viaTun", c.viaTun()).put("fail", c.callFail?.second ?: "").put("xf", JSONArray(c.xfers.map { JSONObject().put("pos", it.pos).put("st", c.files!!.st(it)).put("n", it.name) })).put("cam", c.camOn).put("tmp", c.groups.values.count { it.tmp })
        .put("vgot", RelayVoice.last?.got ?: 0).put("vpeak", RelayVoice.last?.peak ?: 0).put("log", JSONArray(c.callLog.map { it.dir + ":" + it.mode }))
        .put("chat", if (j.has("k")) JSONArray(c.chat(j.getString("k")).toList().map { it.text + (if (it.mid.isNotEmpty()) c.status(it.mid) else "") }) else JSONArray()).toString()
    } }) } catch (e: Throwable) { o.put("e", (e.cause ?: e).toString()) }
    println("@" + o) }
}
K
kotlinc/bin/kotlinc -nowarn -no-reflect -cp classes:$JAR -d app.jar "$HERE"/stubs/*.kt kt2/*.kt
