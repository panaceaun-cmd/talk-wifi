package com.talkwifi

import android.Manifest
import android.annotation.SuppressLint
import android.content.pm.PackageManager
import android.graphics.Color
import android.media.AudioAttributes
import android.os.Build
import android.os.Bundle
import android.os.VibrationEffect
import android.os.Vibrator
import android.view.WindowManager
import android.webkit.*
import android.widget.FrameLayout
import androidx.activity.ComponentActivity
import androidx.activity.OnBackPressedCallback
import androidx.activity.enableEdgeToEdge
import androidx.activity.result.contract.ActivityResultContracts
import androidx.core.content.ContextCompat
import androidx.core.view.WindowCompat
import androidx.core.view.WindowInsetsCompat
import androidx.core.view.WindowInsetsControllerCompat
import org.json.JSONObject

/** Экран игры «AR Дуэль»: страница лежит внутри программы (assets/duel) и в интернет не ходит. Камера нужна только самой игре, картинка никуда не передаётся. */
class DuelActivity : ComponentActivity() {
    private val host = "appassets.androidplatform.net"; private var web: WebView? = null; private var eye: DuelCam? = null; private var sense: DuelSense? = null; private var camUsed = false; private var camp = false; private var coop = false
    private val cam = registerForActivityResult(ActivityResultContracts.RequestPermission()) { load() }
    private val mic = registerForActivityResult(ActivityResultContracts.RequestPermission()) { }
    /** Позвали из меню игры, и там согласились: тот же экран начинается заново уже как дуэль или игра вместе. */
    private val joinTick = object : Runnable { override fun run() { if (isFinishing) return; if (camp && !coop && Core.duel.live != null) { setIntent(android.content.Intent(this@DuelActivity, DuelActivity::class.java).putExtra("coop", Core.duel.coop)); recreate(); return }; if (camp && !coop) stormAsk(); window.decorView.postDelayed(this, 400) } }
    /** Приглашение в «Штурм», пока открыто меню игры: окно главного экрана отсюда не видно. */
    private var asked: android.view.View? = null; private var askedBy: String? = null
    private fun unask() { asked?.let { (it.parent as? android.view.ViewGroup)?.removeView(it) }; asked = null }
    private fun stormAsk() { val a = Core.storm.inp; if (a == askedBy) return; unask(); askedBy = a; if (a == null || Core.locked) return; val t = S[Core.lang] ?: return
        val v = androidx.compose.ui.platform.ComposeView(this).apply { isClickable = true; setBackgroundColor(0xCC000000.toInt()) }
        v.setContent { TalkTheme { InviteCard(t) { yes -> if (!yes) Core.storm.refuse() else Core.storm.accept()?.let { x -> if (Core.storm.start(this, x, menu = true)) finish() else toast(this, "WebView") } } } }
        asked = v; addContentView(v, android.view.ViewGroup.LayoutParams(-1, -1)) }
    private fun load() { web?.loadUrl("https://$host/index.html" + (if (coop) "?camp=1&coop=1" else if (camp) "?camp=1" else "?duel=1") + (if (again > 0) "&lite=1&again=$again" else "") + if (BuildConfig.SHOTS) "&soft=1" else "") }
    /** Сколько раз игру пришлось открывать заново. */
    private var again = 0
    private fun event(o: JSONObject) { web?.evaluateJavascript("window.lanEvent&&lanEvent($o)", null) }

    /** Что может вызвать страница игры. Вызовы приходят не из главного потока. */
    private inner class Bridge {
        @JavascriptInterface fun start(n: String) {}
        @JavascriptInterface fun setName(n: String) {}
        @JavascriptInterface fun connect(ip: String, p: Int) {}
        @JavascriptInterface fun close() {}
        @JavascriptInterface fun update() {}
        @JavascriptInterface fun version() = "в Talk Wi-Fi"
        @JavascriptInterface fun ready() { runOnUiThread { Core.duel.ready { if (it.optString("e") == "gone") it.put("why", S[Core.lang]?.get(it.optString("why")) ?: ""); event(it) } } }
        @JavascriptInterface fun send(line: String) { runOnUiThread { Core.duel.send(line) } }
        @JavascriptInterface fun sendTo(seat: Int, line: String) { runOnUiThread { Core.duel.sendTo(seat, line) } }
        @JavascriptInterface fun exit() { runOnUiThread { leave() } }
        /** Режим «Штурм» из главного меню игры; выход из него возвращает сюда. */
        @JavascriptInterface fun storm() { runOnUiThread { if (Core.storm.start(this@DuelActivity, menu = true)) finish() else toast(this@DuelActivity, "WebView") } }
        /** Запись экрана в видео: та же, что в «Штурме». */
        @JavascriptInterface fun rec(): String = ScreenRec.state(this@DuelActivity)
        @JavascriptInterface fun recCmd(s: String) = ScreenRec.cmd(this@DuelActivity, s)
        @JavascriptInterface fun progress(): String = Core.prog.toString()
        @JavascriptInterface fun earn(n: Int, lvl: Int): String = Core.gameEarn(n, lvl)
        @JavascriptInterface fun buy(k: String): String = Core.gameBuy(k)
        /** Куда смотрит телефон: см. DuelSense. */
        @JavascriptInterface fun pose(): String = sense?.pose ?: ""
        @JavascriptInterface fun eyeGrid(): String = if (BuildConfig.SHOTS) eye?.seen?.joinToString(",") { it.toInt().toString() } ?: "" else ""
        @JavascriptInterface fun eyeAbout(): String = eye?.about ?: ""
        /** Нагрев телефона по оценке Android: 0 — нет, 1 — слабый, 2 — заметный, 3 и выше — сильный. */
        @JavascriptInterface fun heat(): Int = if (Build.VERSION.SDK_INT >= 29) try { getSystemService(android.os.PowerManager::class.java).currentThermalStatus } catch (e: Exception) { 0 } else 0
        @JavascriptInterface fun poseName(): String = sense?.name ?: "none"
        /** Контакты и приглашение прямо из игры; на запертой программе список не показываем. */
        @JavascriptInterface fun people(): String { if (Core.locked) return "[]"; val l = try { Core.gamePeople() } catch (e: Exception) { emptyList() }; mates = l.map { it.first }.toSet(); return org.json.JSONArray(l.map { JSONObject().put("k", it.first).put("n", it.second).put("on", it.third > 0).put("talk", it.third == 2) }).toString() }
        private var mates = emptySet<String>()
        @JavascriptInterface fun invite(k: String, mode: String, kit: String): String {
            if (k !in mates || kit.length > 4000) return ""; if (ContextCompat.checkSelfPermission(this@DuelActivity, Manifest.permission.RECORD_AUDIO) != PackageManager.PERMISSION_GRANTED) { runOnUiThread { mic.launch(Manifest.permission.RECORD_AUDIO) }; return "Разрешите микрофон: приглашение идёт звонком. Потом нажмите ещё раз" }
            runOnUiThread { Core.duel.call(k, mode == "coop", try { JSONObject(kit) } catch (e: Exception) { null }) }; return "Зову…" }
        @JavascriptInterface fun inviting(): String { val (t, on) = Core.duel.calling(); return JSONObject().put("on", on).apply { if (t.isNotEmpty()) put("t", t) }.toString() }
        @JavascriptInterface fun uninvite() { runOnUiThread { Core.duel.uncall() } }
        @JavascriptInterface fun nick(): String = Core.nick
        /** Кому можно отправить карточку результата; на запертой программе список не показываем. */
        private var known = emptySet<String>()
        @JavascriptInterface fun friends(): String { if (Core.locked) return "[]"; val l = try { Core.gameFriends() } catch (e: Exception) { emptyList() }; known = l.map { it.first }.toSet(); return org.json.JSONArray(l.map { JSONObject().put("k", it.first).put("n", it.second) }).toString() }
        @JavascriptInterface fun card(url: String, k: String): Boolean { if (url.length > 6_000_000 || !url.startsWith("data:image/jpeg;base64,") || k.isNotEmpty() && k !in known) return false; val b = try { android.util.Base64.decode(url.substringAfter(','), android.util.Base64.DEFAULT) } catch (e: Exception) { return false }
            runOnUiThread { val u = Core.gameCard(b, k); if (u != null && k.isEmpty()) try { startActivity(android.content.Intent.createChooser(android.content.Intent(android.content.Intent.ACTION_SEND).setType("image/jpeg").putExtra(android.content.Intent.EXTRA_STREAM, u).addFlags(android.content.Intent.FLAG_GRANT_READ_URI_PERMISSION), null).apply { clipData = android.content.ClipData.newRawUri("", u) }) } catch (e: Exception) { } }; return true }
        /** «Поделиться» в меню паузы дуэли: готовый текст со ссылкой — в любую программу. */
        @JavascriptInterface fun shareText(t: String) { if (t.length > 500) return; runOnUiThread { try { startActivity(android.content.Intent.createChooser(android.content.Intent(android.content.Intent.ACTION_SEND).setType("text/plain").putExtra(android.content.Intent.EXTRA_TEXT, t), null)) } catch (e: Exception) { } } }
        /* Камера телефона с настоящим зумом: см. DuelCam. */
        @JavascriptInterface fun cam() { runOnUiThread { camUsed = true; eye?.start() } }
        @JavascriptInterface fun camState(): Int = eye?.state ?: -1
        @JavascriptInterface fun camOff() { runOnUiThread { camUsed = false; eye?.stop() } }
        @JavascriptInterface fun maxZoom(): Double = (eye?.max ?: 1f).toDouble()
        @JavascriptInterface fun setZoom(z: Double): Double = (eye?.zoom(z.toFloat()) ?: 1f).toDouble()
        /** Поиск людей силами программы: 0 — готовится, больше нуля — мс на кадр, −1 — нельзя. */
        @JavascriptInterface fun finder(): Int = Finder.ms
        /** Только проверочная сборка: найти человека на присланной картинке 300×300. */
        @JavascriptInterface fun findTest(b64: String): String = if (!BuildConfig.SHOTS) "" else try { val b = android.util.Base64.decode(b64, 0); Finder.find(android.graphics.BitmapFactory.decodeByteArray(b, 0, b.size).copy(android.graphics.Bitmap.Config.ARGB_8888, false)) } catch (e: Throwable) { "" + e }
        @JavascriptInterface fun torch(on: Boolean): Boolean = eye?.torch(on) ?: false
        @JavascriptInterface fun micOff(): Boolean = Core.muted
        @JavascriptInterface fun mic(): Boolean { val off = !Core.muted; runOnUiThread { if (Core.muted != off) Core.toggleMute() }; return off }
        @JavascriptInterface fun vibOn(): Boolean = Core.duelVib
        @JavascriptInterface fun setVib(on: Boolean) { runOnUiThread { Core.vibrateInDuel(on) } }
        @JavascriptInterface fun vibrate(p: String) { runOnUiThread { buzz(p) } }
    }
    /** «вкл,пауза,вкл@сила»: сила 1…255. */
    @Suppress("DEPRECATION")
    private fun buzz(p: String) { try {
        val v = getSystemService(VIBRATOR_SERVICE) as Vibrator; val l = p.substringBefore('@').split(",").map { it.trim().toLong().coerceIn(0, 2000) }.take(10); val amp = (p.substringAfter('@', "255").toIntOrNull() ?: 255).coerceIn(1, 255); v.cancel(); if (!Core.duelVib || l.none { it > 0 }) return
        val t = longArrayOf(0) + l; val how = AudioAttributes.Builder().setUsage(AudioAttributes.USAGE_GAME).setContentType(AudioAttributes.CONTENT_TYPE_SONIFICATION).build()
        if (Build.VERSION.SDK_INT >= 26) v.vibrate(if (v.hasAmplitudeControl()) VibrationEffect.createWaveform(t, IntArray(t.size) { if (it % 2 == 1) amp else 0 }, -1) else VibrationEffect.createWaveform(t, -1), how) else v.vibrate(t, -1, how)
    } catch (e: Exception) { android.util.Log.w("talkwifi", "вибрация: $e") } }

    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(b: Bundle?) {
        super.onCreate(b); coop = intent.getBooleanExtra("coop", false); camp = coop || intent.getBooleanExtra("camp", false); again = intent.getIntExtra("again", 0); if ((!camp || coop) && Core.duel.live == null) { finish(); return }
        enableEdgeToEdge(); window.addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON); if (Build.VERSION.SDK_INT >= 28) window.attributes = window.attributes.apply { layoutInDisplayCutoutMode = WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES }
        val w = try { WebView(this) } catch (e: Exception) { Core.duel.note = "duWeb"; Core.duel.quit(); finish(); return }; web = w
        if (BuildConfig.SHOTS) WebView.setWebContentsDebuggingEnabled(true)                     // только проверочная сборка: робот заглядывает внутрь игры
        w.setBackgroundColor(Color.TRANSPARENT); val e = DuelCam(this); eye = e; w.settings.apply { javaScriptEnabled = true; domStorageEnabled = true; mediaPlaybackRequiresUserGesture = false; allowFileAccess = false; allowContentAccess = false }
        w.addJavascriptInterface(Bridge(), "LAN"); Finder.start(applicationContext)
        w.webViewClient = object : WebViewClient() {
            private fun none() = WebResourceResponse("text/plain", "utf-8", 404, "Not Found", emptyMap(), "".byteInputStream())
            override fun shouldInterceptRequest(v: WebView, r: WebResourceRequest): WebResourceResponse? {
                if (r.url.scheme == "blob" || r.url.scheme == "data") return null; if (r.url.host != host) return none()                    // игре интернет не нужен
                val n = r.url.path?.drop(1).orEmpty().ifEmpty { "index.html" }; if (n.contains("..")) return none()
                if (n == "frame") return try { val q = { k: String -> r.url.getQueryParameter(k)!!.toFloat() }; val b = eye?.square(q("x"), q("y"), q("s").coerceAtLeast(8f), r.url.getQueryParameter("k") ?: "", q("h").toInt().coerceIn(240, 1080)); if (b == null) none() else WebResourceResponse("image/jpeg", null, 200, "OK", mapOf("Cache-Control" to "no-store"), b.inputStream()) } catch (e: Exception) { none() }
                if (n == "people") return try { val q = { k: String -> r.url.getQueryParameter(k)!!.toFloat() }; val o = eye?.people(q("x"), q("y"), q("s").coerceAtLeast(8f), r.url.getQueryParameter("k") ?: "", q("h").toInt().coerceIn(240, 1080)); if (o == null) none() else WebResourceResponse("application/json", "utf-8", 200, "OK", mapOf("Cache-Control" to "no-store"), o.byteInputStream()) } catch (e: Throwable) { none() }
                val mime = when (n.substringAfterLast('.')) { "js" -> "text/javascript"; "json" -> "application/json"; "wasm" -> "application/wasm"; "html" -> "text/html"; "webp" -> "image/webp"; "ogg" -> "audio/ogg"; else -> "application/octet-stream" }
                return try { WebResourceResponse(mime, "utf-8", assets.open("duel/$n")) } catch (e: Exception) { none() }
            }
            override fun shouldOverrideUrlLoading(v: WebView, r: WebResourceRequest) = r.url.host != host
            override fun onRenderProcessGone(v: WebView, d: RenderProcessGoneDetail): Boolean {
                android.util.Log.w("talkwifi", "GAMEGONE crash=${d.didCrash()} again=$again"); eye?.stop()
                // не хватило памяти: «Прохождение» открывается заново в быстрой графике, дуэль заканчивается, разговор продолжается
                if (camp && !coop && again < 2) { intent.putExtra("again", again + 1); recreate(); return true }
                web = null; Core.duel.note = "duWeb"; Core.duel.quit(); finish(); return true
            }
        }
        w.webChromeClient = object : WebChromeClient() { override fun onPermissionRequest(r: PermissionRequest) { if (r.origin.host == host && PermissionRequest.RESOURCE_VIDEO_CAPTURE in r.resources) r.grant(arrayOf(PermissionRequest.RESOURCE_VIDEO_CAPTURE)) else r.deny() } }
        setContentView(FrameLayout(this).apply { setBackgroundColor(Color.BLACK); addView(e.view, FrameLayout.LayoutParams(-1, -1)); addView(w, FrameLayout.LayoutParams(-1, -1)) }); hideBars()
        onBackPressedDispatcher.addCallback(this, object : OnBackPressedCallback(true) { override fun handleOnBackPressed() { val x = web; if (x == null) finish() else x.evaluateJavascript("window.onBack?onBack():false") { if (it != "true") leave() } } })
        if (ContextCompat.checkSelfPermission(this, Manifest.permission.CAMERA) == PackageManager.PERMISSION_GRANTED) load() else cam.launch(Manifest.permission.CAMERA)
    }
    private fun hideBars() { WindowCompat.getInsetsController(window, window.decorView).apply { systemBarsBehavior = WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE; hide(WindowInsetsCompat.Type.systemBars()) } }
    override fun onWindowFocusChanged(f: Boolean) { super.onWindowFocusChanged(f); if (f) hideBars() }
    private fun leave() { if (!camp || coop) Core.duel.quit(); finish() }
    /** Позвали на дуэль, пока открыто «Прохождение» (или наоборот): экран начинается заново. */
    override fun onNewIntent(i: android.content.Intent) { super.onNewIntent(i); if (i.getBooleanExtra("camp", false) != (camp && !coop) || i.getBooleanExtra("coop", false) != coop) { setIntent(i); recreate() } }
    /** Программу свернули — звук игры выключается, вернулись — включается. Разговор при этом продолжается. */
    private fun hush(on: Boolean) { web?.evaluateJavascript("window.gameHush&&gameHush($on)", null) }
    override fun onStart() { super.onStart(); Core.storm.menu = camp && !coop; hush(false); window.decorView.removeCallbacks(joinTick); if (camp && !coop) window.decorView.postDelayed(joinTick, 400); if (sense == null && web != null) sense = DuelSense(this, BuildConfig.SHOTS && Core.noGyro).also { s -> val f = { eye?.let { c -> if (c.onEye == null) { c.onEye = { g, z -> s.look(g, z) }; c.restart() } } }; s.onWeak = { f() }; if (s.weak) f() }; sense?.start(); if (camUsed) eye?.start() }
    override fun onStop() { unask(); askedBy = null; Core.storm.menu = false; hush(true); window.decorView.removeCallbacks(joinTick); sense?.stop(); eye?.stop(); super.onStop() }
    override fun onDestroy() { eye?.stop(); eye = null; web?.destroy(); web = null; if (isFinishing && (!camp || coop)) Core.duel.quit(); super.onDestroy() }
}
