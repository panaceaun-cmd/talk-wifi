package com.talkwifi

import android.Manifest
import android.annotation.SuppressLint
import android.content.pm.PackageManager
import android.graphics.Color
import android.os.Build
import android.os.Bundle
import android.os.VibrationEffect
import android.os.Vibrator
import android.view.WindowManager
import android.webkit.*
import androidx.activity.ComponentActivity
import androidx.activity.OnBackPressedCallback
import androidx.activity.enableEdgeToEdge
import androidx.activity.result.contract.ActivityResultContracts
import androidx.core.content.ContextCompat
import androidx.core.view.WindowCompat
import androidx.core.view.WindowInsetsCompat
import androidx.core.view.WindowInsetsControllerCompat
import org.json.JSONObject

/** Открыть игру: join — к кому входим; во время разговора остальных зовёт сама страница. Разговор продолжается: звук на громкую, камера выключается. */
fun Storm.start(x: android.content.Context, join: String? = null, link: StormLink? = null, menu: Boolean = false): Boolean { val talk = Core.state == "talk"; enter()
    return try { x.startActivity(android.content.Intent(x, StormActivity::class.java).putExtra("join", join).putExtra("call", talk && join == null).putExtra("g", link?.g).putExtra("host", link?.h).putExtra("menu", menu).addFlags(android.content.Intent.FLAG_ACTIVITY_SINGLE_TOP or android.content.Intent.FLAG_ACTIVITY_NO_USER_ACTION or (if (x is InviteActivity) android.content.Intent.FLAG_ACTIVITY_NEW_TASK else 0))); true } catch (e: Exception) { closed(); false } }
/** Ссылка на сервер из переписки: h — адрес хозяина, g — номер игры. */
class StormLink(val h: String, val g: String) { companion object { private val RE = Regex("talkwifi://storm\\?h=([^&\\s]{1,200})&g=([a-z0-9]{4,20})")
    fun parse(s: String): StormLink? { val m = RE.find(s) ?: return null; return StormLink(android.net.Uri.decode(m.groupValues[1]), m.groupValues[2]) }
    fun short(s: String) = s.replace(RE, "").trim().removeSuffix("Войти в игру:").trim() } }
/** Экран игры «Штурм»: страница лежит внутри программы (assets/duel/arena.html); наружу — только прямое соединение с игроками. Микрофон нужен рации и спрашивается при первом нажатии. */
class StormActivity : ComponentActivity() {
    private val host = "appassets.androidplatform.net"; private var web: WebView? = null; private var ask: PermissionRequest? = null; private var sense: DuelSense? = null
    private val mic = registerForActivityResult(ActivityResultContracts.RequestPermission()) { ok -> ask?.let { if (ok) it.grant(arrayOf(PermissionRequest.RESOURCE_AUDIO_CAPTURE)) else it.deny() }; ask = null }

    private var askCam: PermissionRequest? = null; private val cam = registerForActivityResult(ActivityResultContracts.RequestPermission()) { ok -> askCam?.let { if (ok) it.grant(it.resources) else it.deny() }; askCam = null }

    /* Телефон без гироскопа: поворот считается по задней камере (EyeTurn), картинка остаётся под страницей и никуда не уходит. */
    @Volatile private var eye: DuelCam? = null; @Volatile private var eyeOn = false; @Volatile private var eyeNo = false; private var eyeAsk = false; private var box: android.widget.FrameLayout? = null
    private val eyePerm = registerForActivityResult(ActivityResultContracts.RequestPermission()) { ok -> eyeAsk = false; eyeNo = !ok; if (ok) eyeSet() }
    private fun eyeSet() {
        val p = box ?: return
        if (!eyeOn || !shown) { eye?.let { it.stop(); p.removeView(it.view) }; eye = null; if (!eyeOn) eyeNo = false; return }
        if (eye != null || eyeAsk || eyeNo) return
        if (ContextCompat.checkSelfPermission(this, Manifest.permission.CAMERA) != PackageManager.PERMISSION_GRANTED) { eyeAsk = true; eyePerm.launch(Manifest.permission.CAMERA); return }
        val c = DuelCam(this, true); c.onEye = { g, z -> sense?.look(g, z) }; eye = c; val k = resources.displayMetrics.density; p.addView(c.view, 0, android.widget.FrameLayout.LayoutParams((64 * k).toInt(), (36 * k).toInt())); c.start()
    }
    private var shown = false

    /** Что может вызвать страница. Вызовы приходят не из главного потока. */
    private inner class Bridge {
        private var known = emptySet<String>(); @Volatile private var near = emptySet<String>()
        @JavascriptInterface fun me(): String = JSONObject().put("a", Core.myAddr).put("n", Core.nick.ifEmpty { "Игрок" }).toString()
        @JavascriptInterface fun people(): String { if (Core.locked) return "[]"; val l = try { Core.gamePeople() } catch (e: Exception) { emptyList() }; known = l.map { it.first }.toSet(); return org.json.JSONArray(l.map { JSONObject().put("k", it.first).put("n", it.second).put("on", it.third > 0).put("talk", it.third == 2) }).toString() }
        @JavascriptInterface fun send(a: String, m: String): Boolean { if (m.length > 60000) return false; val j = try { JSONObject(m) } catch (e: Exception) { return false }; if (j.optString("k") == "i" && Core.reach(a) < 0) return false; runOnUiThread { Core.storm.send(a, j) }; return true }
        /** Короткий пакет игры прямо в общей сети; false — быстрого канала нет, страница пошлёт обычным путём. */
        @JavascriptInterface fun fast(a: String, s: String): Boolean = Core.storm.quick.send(a, s)
        /** Разговор: что с ним сейчас и «положить — ответить — позвонить» прямо из игры. */
        @JavascriptInterface fun call(): String = try { Core.gameCall() } catch (e: Exception) { "{\"s\":\"idle\",\"n\":\"\"}" }
        @JavascriptInterface fun callDo(k: String, l: String) { val a = try { org.json.JSONArray(l).let { j -> (0 until minOf(8, j.length())).map { j.getString(it) } } } catch (e: Exception) { emptyList() }; runOnUiThread { Core.gameCallDo(k, a) } }
        @JavascriptInterface fun near(a: String): Boolean = try { Core.reach(a) == 0 } catch (e: Exception) { false }
        /** Каким путём доходят сообщения: 0 — никак, 1 — одна сеть, 2 — цепочка телефонов рядом, 3 — через интернет. */
        @JavascriptInterface fun way(a: String): Int = try { Core.reach(a).let { if (it < 0) 0 else if (it == 0) 1 else if (it < WAN - 1) 2 else 3 } } catch (e: Exception) { 0 }
        /** Попросить роутер открыть порт (Upnp.kt); ответ — в MAPS[key]. */
        @JavascriptInterface fun map(port: Int, key: String) { if (!Regex("m\\d{1,5}").matches(key)) return; Upnp.map(port) { r -> runOnUiThread { web?.evaluateJavascript("window.MAPS&&MAPS['$key']&&MAPS['$key']('$r')", null) } } }
        /** Адрес телефона в сети Wi-Fi: WebView прячет его за именем *.local, которое другие устройства не поймут. */
        @JavascriptInterface fun ip(): String = try { val l = java.net.NetworkInterface.getNetworkInterfaces().toList().filter { it.isUp && !it.isLoopback }.flatMap { n -> n.inetAddresses.toList().filter { it is java.net.Inet4Address && it.isSiteLocalAddress }.map { n.name to it.hostAddress!! } }; (l.firstOrNull { it.first.startsWith("wlan") } ?: l.firstOrNull { it.first.startsWith("p2p") } /* своя сеть без роутера важнее мобильной */ ?: l.firstOrNull { Regex("^(ap|swlan|softap|eth)").containsMatchIn(it.first) } ?: l.firstOrNull())?.second ?: "" } catch (e: Exception) { "" }
        @JavascriptInterface fun inet(): Boolean = Core.inetOn
        @JavascriptInterface fun heat(): Int = if (Build.VERSION.SDK_INT >= 29) try { getSystemService(android.os.PowerManager::class.java).currentThermalStatus } catch (e: Exception) { 0 } else 0
        @Suppress("DEPRECATION")
        @JavascriptInterface fun vibrate(ms: Int) { if (Core.duelVib) try { val v = getSystemService(VIBRATOR_SERVICE) as Vibrator; val t = ms.coerceIn(1, 500).toLong(); if (Build.VERSION.SDK_INT >= 26) v.vibrate(VibrationEffect.createOneShot(t, VibrationEffect.DEFAULT_AMPLITUDE)) else v.vibrate(t) } catch (e: Exception) { } }
        @JavascriptInterface fun ready() { runOnUiThread { Core.storm.fastOut = { l -> web?.evaluateJavascript("window.arenaFast&&arenaFast($l)", null) }; Core.storm.ready { a, m -> web?.evaluateJavascript("window.arenaMsg&&arenaMsg(${JSONObject.quote(a)},$m,${JSONObject.quote(Core.nameFor(a))})", null) } } }
        /** Опыт и покупки — общие с «Прохождением» AR Дуэли. */
        @JavascriptInterface fun progress(): String = Core.prog.toString()
        @JavascriptInterface fun earn(n: Int): String = Core.gameEarn(n, 1)
        @JavascriptInterface fun buy(k: String): String = Core.gameBuy(k)
        /** Как повёрнут телефон: см. DuelSense. */
        @JavascriptInterface fun pose(): String = sense?.pose ?: ""
        @JavascriptInterface fun poseName(): String = sense?.name ?: "none"
        /** Прицел по камере для телефона без гироскопа. on — сейчас нужен. Ответ: 0 — не нужна, 1 — работает, 2 — запускается, −1 — нет разрешения, −2 — камера не открылась. */
        @JavascriptInterface fun eyes(on: Boolean): Int { val need = on && sense?.weak == true; if (need != eyeOn) { eyeOn = need; runOnUiThread { eyeSet() } }; if (!need) return 0; if (eyeNo) return -1; return when (eye?.state) { 1 -> 1; -1 -> -2; else -> 2 } }
        /** Запись экрана в видео: состояние и команды кнопок игры. */
        @JavascriptInterface fun rec(): String = ScreenRec.state(this@StormActivity)
        @JavascriptInterface fun recCmd(s: String) = ScreenRec.cmd(this@StormActivity, s)
        /** Ссылка на сервер — обычным сообщением в чат контакта. */
        @JavascriptInterface fun say(a: String, t: String) { if (a !in known || t.length > 400 || StormLink.parse(t) == null) return; runOnUiThread { Core.sendText("c:$a", t) } }
        @JavascriptInterface fun exit() { runOnUiThread { val back = intent.getBooleanExtra("menu", false); finish(); if (back) try { startActivity(android.content.Intent(this@StormActivity, DuelActivity::class.java).putExtra("camp", true).addFlags(android.content.Intent.FLAG_ACTIVITY_NO_USER_ACTION)) } catch (e: Exception) { } } }
    }

    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(b: Bundle?) {
        super.onCreate(b); val join = intent.getStringExtra("join"); if (!Core.storm.open) { done = true; finish(); return }
        enableEdgeToEdge(); window.addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON); if (Build.VERSION.SDK_INT >= 28) window.attributes = window.attributes.apply { layoutInDisplayCutoutMode = WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES }
        val w = try { WebView(this) } catch (e: Exception) { Core.duel.note = "duWeb"; finish(); return }; web = w
        if (BuildConfig.SHOTS) WebView.setWebContentsDebuggingEnabled(true)                     // только проверочная сборка
        w.setBackgroundColor(Color.BLACK); w.settings.apply { javaScriptEnabled = true; domStorageEnabled = true; mediaPlaybackRequiresUserGesture = false; allowFileAccess = false; allowContentAccess = false; textZoom = 100 }
        w.addJavascriptInterface(Bridge(), "STORM")
        w.webViewClient = object : WebViewClient() {
            private fun none() = WebResourceResponse("text/plain", "utf-8", 404, "Not Found", emptyMap(), "".byteInputStream())
            override fun shouldInterceptRequest(v: WebView, r: WebResourceRequest): WebResourceResponse? {
                if (r.url.scheme == "blob" || r.url.scheme == "data") return null; if (r.url.host != host) return none(); val n = r.url.path?.drop(1).orEmpty(); if (!Regex("[\\w-]+\\.(html|js|webp|ogg|bin)").matches(n)) return none()
                val mime = when (n.substringAfterLast('.')) { "js" -> "text/javascript"; "html" -> "text/html"; "webp" -> "image/webp"; "ogg" -> "audio/ogg"; else -> "application/octet-stream" }
                return try { WebResourceResponse(mime, "utf-8", assets.open("duel/$n")) } catch (e: Exception) { none() }
            }
            override fun shouldOverrideUrlLoading(v: WebView, r: WebResourceRequest) = r.url.host != host
            override fun onRenderProcessGone(v: WebView, d: RenderProcessGoneDetail): Boolean { android.util.Log.w("talkwifi", "STORMGONE crash=${d.didCrash()}"); web = null; Core.duel.note = "duWeb"; finish(); return true }
        }
        w.webChromeClient = object : WebChromeClient() {
            override fun onPermissionRequest(r: PermissionRequest) { if (r.origin.host == host && r.resources.contentEquals(arrayOf(PermissionRequest.RESOURCE_VIDEO_CAPTURE))) { /* лицо игрока в углу записи: включает он сам */ if (ContextCompat.checkSelfPermission(this@StormActivity, Manifest.permission.CAMERA) == PackageManager.PERMISSION_GRANTED) r.grant(r.resources) else { askCam?.deny(); askCam = r; cam.launch(Manifest.permission.CAMERA) }; return }; if (r.origin.host != host || PermissionRequest.RESOURCE_AUDIO_CAPTURE !in r.resources) { r.deny(); return }; if (ContextCompat.checkSelfPermission(this@StormActivity, Manifest.permission.RECORD_AUDIO) == PackageManager.PERMISSION_GRANTED) r.grant(arrayOf(PermissionRequest.RESOURCE_AUDIO_CAPTURE)) else { ask = r; mic.launch(Manifest.permission.RECORD_AUDIO) } }
            override fun onConsoleMessage(m: ConsoleMessage): Boolean { if (m.messageLevel() == ConsoleMessage.MessageLevel.ERROR || BuildConfig.SHOTS) android.util.Log.w("talkwifi", "STORM ${m.message()}"); return true }
        }
        box = android.widget.FrameLayout(this).apply { setBackgroundColor(Color.BLACK); addView(w, android.widget.FrameLayout.LayoutParams(-1, -1)) }; setContentView(box); hideBars()
        onBackPressedDispatcher.addCallback(this, object : OnBackPressedCallback(true) { override fun handleOnBackPressed() { val x = web; if (x == null) finish() else x.evaluateJavascript("window.onBack?onBack():false") { if (it != "true") finish() } } })
        w.loadUrl("https://$host/arena.html?phone=1" + (if (join != null) "&join=" + android.net.Uri.encode(join) + (intent.getStringExtra("g")?.let { "&g=$it&host=" + android.net.Uri.encode(intent.getStringExtra("host") ?: "") } ?: "") else if (intent.getBooleanExtra("call", false)) "&call=1" else "") + if (BuildConfig.SHOTS) "&shots=1" else "")
    }
    private fun hideBars() { WindowCompat.getInsetsController(window, window.decorView).apply { systemBarsBehavior = WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE; hide(WindowInsetsCompat.Type.systemBars()) } }
    override fun onWindowFocusChanged(f: Boolean) { super.onWindowFocusChanged(f); if (f) hideBars() }
    private fun hush(on: Boolean) { web?.evaluateJavascript("window.gameHush&&gameHush($on)", null) }
    override fun onStart() { super.onStart(); hush(false); if (sense == null) sense = DuelSense(this, BuildConfig.SHOTS && Core.noGyro); sense?.start(); shown = true; Core.storm.front = true; fast(true); if (eyeOn) eyeSet() }
    override fun onStop() { fast(false); hush(true); sense?.stop(); shown = false; Core.storm.front = false; eyeSet(); super.onStop() }
    /** Пока игра на экране, Wi‑Fi не дремлет между пакетами: иначе пинг напрямую скачет на 50–150 мс. Без Wi‑Fi не мешает. */
    private var quick: android.net.wifi.WifiManager.WifiLock? = null
    private fun fast(on: Boolean) { try {
        if (on && quick == null) { @Suppress("DEPRECATION") val mode = if (Build.VERSION.SDK_INT >= 29) android.net.wifi.WifiManager.WIFI_MODE_FULL_LOW_LATENCY else android.net.wifi.WifiManager.WIFI_MODE_FULL_HIGH_PERF
            quick = (applicationContext.getSystemService(WIFI_SERVICE) as android.net.wifi.WifiManager).createWifiLock(mode, "talkwifi:storm").apply { setReferenceCounted(false); acquire() } }
        if (!on) { quick?.release(); quick = null }
    } catch (e: Exception) { } }
    /** Закрываемся сразу, а не когда Android дойдёт до onDestroy (бывает и через 10 секунд): новое приглашение должно показать программа, а не уходящий экран. */
    private var done = false
    private fun over() { if (done) return; done = true; web?.evaluateJavascript("window.ARENA&&ARENA.act('x')", null); Core.storm.closed() }
    override fun finish() { over(); super.finish() }
    override fun onDestroy() { if (isFinishing) over(); eye?.stop(); eye = null; box = null; web?.destroy(); web = null; super.onDestroy() }
}
