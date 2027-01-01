package com.talkwifi

import android.Manifest
import android.annotation.SuppressLint
import android.app.Notification
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.app.Service
import android.content.ContentValues
import android.content.Context
import android.content.Intent
import android.content.pm.PackageManager
import android.content.pm.ServiceInfo
import android.hardware.display.DisplayManager
import android.hardware.display.VirtualDisplay
import android.media.*
import android.media.projection.MediaProjection
import android.media.projection.MediaProjectionConfig
import android.media.projection.MediaProjectionManager
import android.net.Uri
import android.os.*
import android.provider.DocumentsContract
import android.provider.MediaStore
import android.util.Base64
import android.util.DisplayMetrics
import android.view.Display
import androidx.activity.ComponentActivity
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.setValue
import androidx.core.app.NotificationCompat
import androidx.core.app.ServiceCompat
import androidx.core.content.ContextCompat
import org.json.JSONObject
import java.io.File
import java.nio.ByteBuffer
import java.nio.ByteOrder
import kotlin.math.abs

/**
 * Запись экрана телефона в MP4: картинка, звук программ и игр (Android 10+), рация команды, голоса в разговоре и, по настройке, свой голос.
 * Включает только хозяин телефона, согласие каждый раз спрашивает сам Android; пока запись идёт, в шторке висит уведомление с кнопкой «Выключить и сохранить».
 */
object ScreenRec {
    var on by mutableStateOf(false); var busy by mutableStateOf(false); var err by mutableStateOf(""); var last by mutableStateOf(""); var tick by mutableStateOf(0)
    /** Звук программ пишется напрямую; false — Android старше 10 или нет разрешения, тогда всё слышит микрофон. */
    @Volatile var inner = true; @Volatile var lastUri: Uri? = null; @Volatile private var t0 = 0L; @Volatile private var tape: Tape? = null
    private val main = Handler(Looper.getMainLooper())
    private fun p(c: Context) = c.applicationContext.getSharedPreferences("rec", 0)
    fun size(c: Context) = p(c).getInt("size", 1080); fun pos(c: Context) = p(c).getString("pos", "auto")!!; fun mic(c: Context) = p(c).getString("mic", "talk")!!; fun ask(c: Context) = p(c).getBoolean("ask", true); fun dir(c: Context) = p(c).getString("dir", "")!!
    fun ms() = if (on) SystemClock.elapsedRealtime() - t0 else 0L
    fun set(c: Context, k: String, v: Any) {
        val e = p(c).edit(); when { k == "size" && v in listOf(480, 720, 1080, 0) -> e.putInt(k, v as Int); k == "pos" && v in listOf("auto", "land", "port") || k == "mic" && v in listOf("talk", "all", "off") || k == "dir" -> e.putString(k, v as String); k == "ask" && v is Boolean -> e.putBoolean(k, v); else -> return }
        e.apply(); if (k == "mic") tape?.mode = v as String; main.post { tick++ }
    }
    /** Папка словами: «Память телефона / Movies / Игры». */
    fun folder(c: Context): String { val d = dir(c); if (d.isEmpty()) return if (Build.VERSION.SDK_INT >= 29 || may(c, Manifest.permission.WRITE_EXTERNAL_STORAGE)) "Movies / Talk Wi-Fi" else "Android / data / com.talkwifi / files / Movies"
        return try { val i = DocumentsContract.getTreeDocumentId(Uri.parse(d)); val a = i.substringBefore(':'); (if (a == "primary") Notifs.s("recMem") else if (':' in i) "SD " + a else a) + i.substringAfter(':', "").split('/').filter { it.isNotEmpty() }.joinToString("") { " / $it" } } catch (e: Exception) { "Movies / Talk Wi-Fi" } }
    fun may(c: Context, x: String) = ContextCompat.checkSelfPermission(c, x) == PackageManager.PERMISSION_GRANTED
    fun state(c: Context): String = JSONObject().put("on", on).put("busy", busy).put("t", ms()).put("inner", tape?.inner ?: inner).put("folder", folder(c)).put("last", last).put("err", err)
        .put("set", JSONObject().put("size", size(c)).put("pos", pos(c)).put("mic", mic(c)).put("ask", ask(c))).toString()
    /** Команда со страницы игры. */
    fun cmd(a: android.app.Activity, s: String) { val o = try { JSONObject(s) } catch (e: Exception) { return }; when (o.optString("c")) {
        "voice" -> tape?.radio(o.optString("d")); "start" -> a.runOnUiThread { start(a, o.optBoolean("ask")) }; "stop" -> main.post { stop() }; "dir" -> a.runOnUiThread { pick(a) }; "open" -> a.runOnUiThread { open(a) }; "set" -> set(a, o.optString("k"), o.opt("v") ?: return) } }
    fun start(c: Context, askDir: Boolean) {
        if (on || busy) return; err = ""; last = ""; if (Core.scrOn || Core.rc.ses != null) { err = "share"; return }           // показ экрана и запись вместе Android не даёт
        go(c, Intent(c, RecActivity::class.java).putExtra("ask", askDir && ask(c)))
    }
    fun pick(c: Context) { if (!on && !busy) go(c, Intent(c, RecActivity::class.java).putExtra("dir", true)) }
    private fun go(c: Context, i: Intent) { busy = true; Core.busyOut = System.currentTimeMillis(); try { c.startActivity(i.addFlags(Intent.FLAG_ACTIVITY_NO_USER_ACTION or Intent.FLAG_ACTIVITY_NO_ANIMATION or if (c is android.app.Activity) 0 else Intent.FLAG_ACTIVITY_NEW_TASK)) } catch (e: Exception) { busy = false; err = "screen" } }
    fun open(c: Context) { try { val u = lastUri; Core.busyOut = System.currentTimeMillis(); c.startActivity(if (u != null) Intent(Intent.ACTION_VIEW).setDataAndType(u, "video/mp4").addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION) else Intent(Intent.ACTION_VIEW, MediaStore.Video.Media.EXTERNAL_CONTENT_URI)) } catch (e: Exception) { toast(c, Notifs.s("recNoApp")) } }
    /** Согласие получено, служба уже на переднем плане. */
    fun begin(s: RecService, code: Int, data: Intent) {
        try { val mp = s.getSystemService(MediaProjectionManager::class.java).getMediaProjection(code, data) ?: throw IllegalStateException("projection"); val x = Tape(s, mp, size(s), pos(s), mic(s)); tape = x; x.start(); inner = x.inner; t0 = SystemClock.elapsedRealtime(); on = true; busy = false }
        catch (e: Throwable) { android.util.Log.w("talkwifi", "REC start $e"); tape?.let { it.abort() }; tape = null; err = (e as? Bad)?.why ?: "screen"; busy = false; s.bye(); toast(s, Notifs.s("recBad")) }
    }
    class Bad(val why: String) : Exception(why)
    fun stop(why: String = "") {
        val x = tape ?: return; if (!on || busy) return; on = false; busy = true; if (why.isNotEmpty()) err = why; val sv = RecService.live
        Thread({ val r = try { x.finish() } catch (e: Throwable) { android.util.Log.w("talkwifi", "REC finish $e"); null }
            main.post { tape?.let { inner = it.inner }; tape = null; if (r != null) { last = r.first; lastUri = r.second } else if (err.isEmpty()) err = "write"; busy = false; tick++; sv?.let { s -> if (r != null) s.saved(r.first, r.second) else toast(s, Notifs.s("recBad")); s.bye() } } }, "rec-end").start()
    }
    /** Свой голос из разговора: только пока собеседники его слышат. */
    fun mine(b: ByteBuffer, ch: Int, rate: Int, bytes: Int) { val x = tape ?: return; if (Core.state != "talk" || (if (Core.mode == "w") !Core.talking else Core.muted)) { x.quiet(); return }; x.mine.put(b, ch, rate, bytes); x.calls() }
    /** Голоса собеседников: звук звонков Android чужой записи не отдаёт, поэтому берём свой же, перед динамиком. */
    fun far(d: ByteArray, ch: Int, rate: Int) { val x = tape ?: return; x.far.put(ByteBuffer.wrap(d), ch, rate, d.size) }
    fun mine(s: ShortArray, rate: Int) { val x = tape ?: return; x.mine.put(s, s.size, 1, rate); x.calls() }
    fun far(s: ShortArray, rate: Int) { tape?.far?.put(s, s.size, 1, rate) }
}

/** Звук одного источника: приводится к 48 кГц и ждёт своей очереди в смеси. */
class RecRing(private val ch: Int) {
    private val cap = 48000; private val buf = ShortArray(cap * ch); private var head = 0L; private var tail = 0L; private var ready = false; private var ph = 0.0; private val was = ShortArray(ch); private var tmp = ShortArray(0)
    fun put(b: ByteBuffer, c: Int, rate: Int, bytes: Int) { val s = b.duplicate().order(ByteOrder.LITTLE_ENDIAN); s.position(0); val sb = s.asShortBuffer(); val n = minOf(bytes / 2, sb.limit()); synchronized(this) { if (tmp.size < n) tmp = ShortArray(n); sb.get(tmp, 0, n); put(tmp, n / c, c, rate) } }
    @Synchronized fun put(s: ShortArray, n: Int, c: Int, rate: Int) {
        val step = rate / 48000.0; fun at(i: Int, k: Int) = if (i < 0) was[k].toInt() else s[i * c + if (c > 1) minOf(k, c - 1) else 0].toInt()
        while (ph < n) { val i = ph.toInt(); val f = ph - i; val w = ((head % cap) * ch).toInt(); for (k in 0 until ch) buf[w + k] = (at(i - 1, k) * (1 - f) + at(i, k) * f).toInt().toShort(); head++; ph += step }
        ph -= n; if (n > 0) for (k in 0 until ch) was[k] = at(n - 1, k).toShort()
    }
    @Synchronized fun add(o: FloatArray, n: Int, g: Float) {
        if (head - tail > 14400) tail = head - 2880 - n; var a = head - tail; if (!ready) { if (a < n + 2880) return; ready = true }; if (a < n) ready = false; a = minOf(a, n.toLong())      // запас 60 мс; отстали больше чем на 0,3 с — догоняем
        for (i in 0 until a.toInt()) { val r = ((tail % cap) * ch).toInt(); o[i * 2] += buf[r] * g; o[i * 2 + 1] += buf[r + ch - 1] * g; tail++ }
    }
    @Synchronized fun clear() { tail = head; ready = false }
}

/** Одна запись: виртуальный экран → H.264, смесь звуков → AAC, вместе → MP4. */
class Tape(private val ctx: Context, private val mp: MediaProjection, size: Int, pos: String, @Volatile var mode: String) {
    val mine = RecRing(1); val far = RecRing(1); private val inn = RecRing(2); private val own = RecRing(1); private val rad = RecRing(1)
    private val out = RecOut(ctx); private var mux: MediaMuxer? = null; private var vc: MediaCodec? = null; private var ac: MediaCodec? = null; private var vd: VirtualDisplay? = null; @Volatile private var play: AudioRecord? = null; private var voice: AudioRecord? = null
    private val th = ArrayList<Thread>(); @Volatile private var go = true; @Volatile private var fail = ""; private var base = 0L; private var vt = -1; private var at = -1; private var ran = false; private val wait = ArrayList<Triple<Boolean, ByteBuffer, MediaCodec.BufferInfo>>(); private var lv = -1L; private var la = -1L; @Volatile private var frames = 0
    @Volatile var inner = false; @Volatile private var callAt = 0L; private val main = Handler(Looper.getMainLooper())
    fun calls() { callAt = SystemClock.elapsedRealtime() }; fun quiet() { callAt = SystemClock.elapsedRealtime(); mine.clear() }
    private val inCall get() = SystemClock.elapsedRealtime() - callAt < 700
    private val dm = DisplayMetrics().also { @Suppress("DEPRECATION") ctx.getSystemService(DisplayManager::class.java).getDisplay(Display.DEFAULT_DISPLAY).getRealMetrics(it) }
    private val dims: Pair<Int, Int> = run { val s = minOf(dm.widthPixels, dm.heightPixels); val l = maxOf(dm.widthPixels, dm.heightPixels); val k = if (size == 0) 1f else minOf(1f, size.toFloat() / s); val land = if (pos == "auto") dm.widthPixels > dm.heightPixels else pos == "land"; val a = (s * k).toInt(); val b = (l * k).toInt(); if (land) b to a else a to b }
    private fun codec(): android.view.Surface {
        var e: Throwable? = null
        for (k in floatArrayOf(1f, 0.85f, 0.67f, 0.5f)) { var c: MediaCodec? = null; try {
            c = MediaCodec.createEncoderByType("video/avc"); val v = c.codecInfo.getCapabilitiesForType("video/avc").videoCapabilities; val aw = maxOf(2, v.widthAlignment); val ah = maxOf(2, v.heightAlignment); val w = (dims.first * k).toInt() / aw * aw; val h = (dims.second * k).toInt() / ah * ah
            if (!v.isSizeSupported(w, h)) { c.release(); continue }
            val f = MediaFormat.createVideoFormat("video/avc", w, h); f.setInteger(MediaFormat.KEY_COLOR_FORMAT, MediaCodecInfo.CodecCapabilities.COLOR_FormatSurface); f.setInteger(MediaFormat.KEY_BIT_RATE, v.bitrateRange.clamp((w * h * 30 * 0.13f).toInt().coerceIn(2_000_000, 14_000_000))); f.setInteger(MediaFormat.KEY_FRAME_RATE, 30); f.setInteger(MediaFormat.KEY_I_FRAME_INTERVAL, 2)
            f.setLong(MediaFormat.KEY_REPEAT_PREVIOUS_FRAME_AFTER, 200_000L); if (Build.VERSION.SDK_INT >= 29) f.setFloat(MediaFormat.KEY_MAX_FPS_TO_ENCODER, 30f)            // экран на 90–120 Гц: пишем 30 кадров, чтобы не тормозила игра
            c.configure(f, null, null, MediaCodec.CONFIGURE_FLAG_ENCODE); val s = c.createInputSurface(); c.start(); vc = c; w0 = w; h0 = h; return s
        } catch (x: Throwable) { e = x; try { c?.release() } catch (y: Throwable) { } } }
        throw e ?: IllegalStateException("size")
    }
    var w0 = 0; var h0 = 0
    @SuppressLint("MissingPermission")
    fun start() {
        if (free() < 300_000_000L) throw ScreenRec.Bad("space"); ran = true
        mux = out.open(); val s = codec()
        ac = MediaCodec.createEncoderByType("audio/mp4a-latm").also { val f = MediaFormat.createAudioFormat("audio/mp4a-latm", 48000, 2); f.setInteger(MediaFormat.KEY_AAC_PROFILE, MediaCodecInfo.CodecProfileLevel.AACObjectLC); f.setInteger(MediaFormat.KEY_BIT_RATE, 160000); f.setInteger(MediaFormat.KEY_MAX_INPUT_SIZE, 16384); it.configure(f, null, null, MediaCodec.CONFIGURE_FLAG_ENCODE); it.start() }
        mp.registerCallback(object : MediaProjection.Callback() { override fun onStop() { main.post { ScreenRec.stop() } } }, main)                // остановили из шторки, погас экран или начался показ собеседнику — сохраняем
        base = System.nanoTime(); vd = mp.createVirtualDisplay("rec", w0, h0, dm.densityDpi, DisplayManager.VIRTUAL_DISPLAY_FLAG_AUTO_MIRROR, s, null, null)
        val micOk = ScreenRec.may(ctx, Manifest.permission.RECORD_AUDIO)
        if (Build.VERSION.SDK_INT >= 29 && micOk) { play = tap(); if (play != null) inner = true
            run("rec-in") { val b = ShortArray(960 * 2); var k = 0      // звук игры Android иногда отдаёт не сразу: пробуем ещё, а не пишем тишину
                while (go) { val r = play ?: if (k++ < 40) { Thread.sleep(300); tap()?.also { play = it; inner = true } } else null; if (r == null) { if (k >= 40) break; continue }
                    val n = r.read(b, 0, b.size); if (n < 0) { if (!go) break; inner = false; play = null; try { r.release() } catch (e: Throwable) { }; continue }; if (n > 0) inn.put(b, n / 2, 2, 48000) } } }
        if (micOk) run("rec-mic") { while (go) { val need = mode == "all" || (mode == "talk" && !inner); if (need && voice == null) openMic() else if (!need && voice != null) closeMic(); val r = voice; if (r == null) Thread.sleep(200) else { val b = ShortArray(960); val n = r.read(b, 0, b.size); if (n < 0) { closeMic(); Thread.sleep(500) } else own.put(b, n, 1, 48000) } }; closeMic() }
        run("rec-aac") { sound() }; run("rec-avc") { picture() }
    }
    /** Звук самой игры и программы, без микрофона. */
    @androidx.annotation.RequiresApi(29) @SuppressLint("MissingPermission")
    private fun tap(): AudioRecord? = try { AudioRecord.Builder().setAudioPlaybackCaptureConfig(AudioPlaybackCaptureConfiguration.Builder(mp).addMatchingUsage(AudioAttributes.USAGE_MEDIA).addMatchingUsage(AudioAttributes.USAGE_GAME).addMatchingUsage(AudioAttributes.USAGE_UNKNOWN).build())
            .setAudioFormat(AudioFormat.Builder().setEncoding(AudioFormat.ENCODING_PCM_16BIT).setSampleRate(48000).setChannelMask(AudioFormat.CHANNEL_IN_STEREO).build()).setBufferSizeInBytes(48000 / 5 * 4).build().also { it.startRecording(); check(it.recordingState == AudioRecord.RECORDSTATE_RECORDING) } } catch (e: Throwable) { android.util.Log.w("talkwifi", "REC in $e"); null }
    @SuppressLint("MissingPermission")
    private fun openMic() { voice = try { AudioRecord(MediaRecorder.AudioSource.MIC, 48000, AudioFormat.CHANNEL_IN_MONO, AudioFormat.ENCODING_PCM_16BIT, maxOf(AudioRecord.getMinBufferSize(48000, AudioFormat.CHANNEL_IN_MONO, AudioFormat.ENCODING_PCM_16BIT), 19200)).also { it.startRecording(); check(it.recordingState == AudioRecord.RECORDSTATE_RECORDING) } } catch (e: Throwable) { Thread.sleep(500); null } }
    private fun closeMic() { val r = voice ?: return; voice = null; try { r.stop() } catch (e: Throwable) { }; r.release(); own.clear() }
    private fun run(n: String, f: () -> Unit) { th += Thread({ Process.setThreadPriority(if (n == "rec-avc") Process.THREAD_PRIORITY_DEFAULT else Process.THREAD_PRIORITY_AUDIO); try { f() } catch (e: Throwable) { android.util.Log.w("talkwifi", "REC $n $e"); if (go && n != "rec-in" && n != "rec-mic") die("write") } }, n).also { it.start() } }
    private fun die(w: String) { if (fail.isEmpty()) { fail = w; main.post { ScreenRec.stop(w) } } }
    private fun free() = try { StatFs((ctx.getExternalFilesDir(null) ?: ctx.filesDir).path).availableBytes } catch (e: Exception) { Long.MAX_VALUE }
    /** Голос рации из «Штурма»: 8 кГц, байт на отсчёт (arena/net.js), два первых байта служебные. */
    fun radio(d: String) { if (mode != "talk" || !inner || inCall || d.length > 1400) return; val b = try { Base64.decode(d, Base64.DEFAULT) } catch (e: Exception) { return }; if (b.size < 10) return; rad.put(ShortArray(b.size - 2) { DEC[b[it + 2].toInt() and 255] }, b.size - 2, 1, 8000) }
    /** Смесь идёт по часам, а не по приходу данных: звук не уезжает от картинки, тишина остаётся тишиной. */
    private fun sound() {
        val c = ac!!; val n = 1024; val o = FloatArray(n * 2); val pcm = ByteBuffer.allocate(n * 4).order(ByteOrder.nativeOrder()); val inf = MediaCodec.BufferInfo(); var done = 0L; var g = 1f; var end = false; var look = 0
        while (true) {
            if (!end) { val due = (System.nanoTime() - base) * 48 / 1_000_000
                if (done + n <= due) {
                    java.util.Arrays.fill(o, 0f); inn.add(o, n, 1f); far.add(o, n, 1f); if (mode != "off") { mine.add(o, n, 1f); rad.add(o, n, 1f); if (!inCall) own.add(o, n, 1f) else own.clear() } else { mine.clear(); rad.clear() }
                    var pk = 1f; for (v in o) pk = maxOf(pk, abs(v)); val want = minOf(1f, 31000f / pk); if (want < g) g = want else g = minOf(want, g + 0.02f); pcm.clear(); for (v in o) pcm.putShort((v * g).toInt().coerceIn(-32768, 32767).toShort())
                    val i = c.dequeueInputBuffer(200_000); if (i >= 0) { val b = c.getInputBuffer(i)!!; b.clear(); pcm.flip(); b.put(pcm); c.queueInputBuffer(i, 0, n * 4, done * 1_000_000 / 48000, 0) }; done += n
                    if (++look % 230 == 0 && free() < 150_000_000L) die("full")
                } else if (!go) { val i = c.dequeueInputBuffer(200_000); if (i >= 0) { c.queueInputBuffer(i, 0, 0, done * 1_000_000 / 48000, MediaCodec.BUFFER_FLAG_END_OF_STREAM); end = true } } else Thread.sleep(4) }
            if (drain(c, inf, false, if (end) 100_000 else 0)) return
        }
    }
    private fun picture() { val inf = MediaCodec.BufferInfo(); val c = vc!!; while (true) if (drain(c, inf, true, 50_000)) return }
    @Volatile private var stopAt = 0L
    /** Забрать готовое из кодировщика; true — поток закончился. */
    private fun drain(c: MediaCodec, inf: MediaCodec.BufferInfo, video: Boolean, us: Long): Boolean {
        while (true) { val i = c.dequeueOutputBuffer(inf, us)
            if (i == MediaCodec.INFO_TRY_AGAIN_LATER) return stopAt > 0 && SystemClock.elapsedRealtime() - stopAt > 3000
            if (i == MediaCodec.INFO_OUTPUT_FORMAT_CHANGED) { synchronized(wait) { val m = mux!!; if (video) vt = m.addTrack(c.outputFormat) else at = m.addTrack(c.outputFormat); if (vt >= 0 && at >= 0) { m.start(); started = true; for (w in wait) put(w.first, w.second, w.third); wait.clear() } }; continue }
            if (i < 0) continue; val b = c.getOutputBuffer(i)
            if (b != null && inf.size > 0 && inf.flags and MediaCodec.BUFFER_FLAG_CODEC_CONFIG == 0) { b.position(inf.offset); b.limit(inf.offset + inf.size); val x = MediaCodec.BufferInfo(); x.set(0, inf.size, if (video) (inf.presentationTimeUs - base / 1000).let { if (it < -5_000_000 || it > 86_400_000_000) (System.nanoTime() - base) / 1000 else it } else inf.presentationTimeUs, inf.flags and MediaCodec.BUFFER_FLAG_END_OF_STREAM.inv())
                synchronized(wait) { if (started) put(video, b, x) else if (wait.size < 900) { val q = ByteBuffer.allocateDirect(inf.size); q.put(b); q.flip(); wait += Triple(video, q, x) } } }
            c.releaseOutputBuffer(i, false); if (inf.flags and MediaCodec.BUFFER_FLAG_END_OF_STREAM != 0) return true }
    }
    private var started = false
    private fun put(video: Boolean, b: ByteBuffer, x: MediaCodec.BufferInfo) { val l = if (video) lv else la; x.presentationTimeUs = maxOf(0L, x.presentationTimeUs, l + 1); if (video) { lv = x.presentationTimeUs; frames++ } else la = x.presentationTimeUs; mux!!.writeSampleData(if (video) vt else at, b, x) }
    /** Остановить, дописать хвосты и закрыть файл. Возвращает имя и адрес. */
    fun finish(): Pair<String, Uri>? {
        go = false; stopAt = SystemClock.elapsedRealtime(); try { vc?.signalEndOfInputStream() } catch (e: Throwable) { }; try { play?.stop() } catch (e: Throwable) { }; for (t in th) t.join(5000)
        var ok = started && frames > 0; try { mux?.stop() } catch (e: Throwable) { android.util.Log.w("talkwifi", "REC mux $e"); ok = false }; close(); return out.done(ok)
    }
    private fun close() { try { vd?.release() } catch (e: Throwable) { }; try { mp.stop() } catch (e: Throwable) { }; for (c in listOf(vc, ac)) { try { c?.stop() } catch (e: Throwable) { }; try { c?.release() } catch (e: Throwable) { } }; try { play?.release() } catch (e: Throwable) { }; try { mux?.release() } catch (e: Throwable) { } }
    fun abort() { go = false; stopAt = 1; for (t in th) t.join(1500); close(); if (ran) out.done(false) }
    private companion object { val DEC = ShortArray(256) { i -> ((if (i and 128 != 0) 1 else -1) * (Math.pow(256.0, (i and 127) / 127.0) - 1) / 255 * 32767).toInt().toShort() } }
}

/** Куда пишется файл: выбранная папка (телефон, карта, облако) или «Movies / Talk Wi-Fi». */
class RecOut(private val ctx: Context) {
    private var pfd: ParcelFileDescriptor? = null; private var uri: Uri? = null; private var tmp: File? = null; private var file: File? = null; private var name = ""; private var pend = false; private val cr = ctx.contentResolver; private var where = ""
    fun open(): MediaMuxer {
        name = "Talk Wi-Fi " + java.text.SimpleDateFormat("yyyy-MM-dd HH-mm-ss", java.util.Locale.US).format(java.util.Date()) + ".mp4"; val d = ScreenRec.dir(ctx); where = ScreenRec.folder(ctx)
        if (d.isNotEmpty()) try { val t = Uri.parse(d); uri = DocumentsContract.createDocument(cr, DocumentsContract.buildDocumentUriUsingTree(t, DocumentsContract.getTreeDocumentId(t)), "video/mp4", name)
            // Обычная папка пишется напрямую. Облако и старый Android — сначала в память программы, потом копией.
            if (uri != null && Build.VERSION.SDK_INT >= 26 && t.authority == "com.android.externalstorage.documents") try { pfd = cr.openFileDescriptor(uri!!, "rw"); return MediaMuxer(pfd!!.fileDescriptor, MediaMuxer.OutputFormat.MUXER_OUTPUT_MPEG_4) } catch (e: Exception) { pfd?.close(); pfd = null }
        } catch (e: Exception) { uri = null }                                   // папку удалили или вынули карту — пишем в папку по умолчанию
        if (uri != null) { tmp = File(ctx.getExternalFilesDir(null) ?: ctx.filesDir, "rec.tmp"); return MediaMuxer(tmp!!.path, MediaMuxer.OutputFormat.MUXER_OUTPUT_MPEG_4) }
        if (d.isNotEmpty()) where = "Movies / Talk Wi-Fi"
        if (Build.VERSION.SDK_INT >= 29) { uri = cr.insert(MediaStore.Video.Media.EXTERNAL_CONTENT_URI, ContentValues().apply { put(MediaStore.Video.Media.DISPLAY_NAME, name); put(MediaStore.Video.Media.MIME_TYPE, "video/mp4"); put(MediaStore.Video.Media.RELATIVE_PATH, "Movies/Talk Wi-Fi"); put(MediaStore.Video.Media.IS_PENDING, 1) }) ?: throw ScreenRec.Bad("write"); pend = true; pfd = cr.openFileDescriptor(uri!!, "rw"); return MediaMuxer(pfd!!.fileDescriptor, MediaMuxer.OutputFormat.MUXER_OUTPUT_MPEG_4) }
        @Suppress("DEPRECATION") val dir = File(if (ScreenRec.may(ctx, Manifest.permission.WRITE_EXTERNAL_STORAGE)) Environment.getExternalStoragePublicDirectory(Environment.DIRECTORY_MOVIES) else ctx.getExternalFilesDir(Environment.DIRECTORY_MOVIES), "Talk Wi-Fi"); dir.mkdirs(); file = File(dir, name); return MediaMuxer(file!!.path, MediaMuxer.OutputFormat.MUXER_OUTPUT_MPEG_4)
    }
    fun done(ok: Boolean): Pair<String, Uri>? {
        try { pfd?.close() } catch (e: Exception) { }; var good = ok; val u = uri; val t = tmp; val f = file
        if (good && t != null && u != null) try { cr.openOutputStream(u, "w")!!.use { o -> t.inputStream().use { it.copyTo(o, 1 shl 18) } } } catch (e: Exception) { android.util.Log.w("talkwifi", "REC copy $e"); good = false }
        t?.delete()
        if (f != null) { if (!good) { f.delete(); return null }; MediaScannerConnection.scanFile(ctx, arrayOf(f.path), arrayOf("video/mp4"), null); val x = try { androidx.core.content.FileProvider.getUriForFile(ctx, ctx.packageName + ".fileprovider", f) } catch (e: Exception) { Uri.fromFile(f) }; return "$where / $name" to x }
        if (u == null) return null; if (!good) { try { if (pend) cr.delete(u, null, null) else DocumentsContract.deleteDocument(cr, u) } catch (e: Exception) { }; return null }
        if (pend) cr.update(u, ContentValues().apply { put(MediaStore.Video.Media.IS_PENDING, 0) }, null, null); return "$where / $name" to u
    }
}

/** Держит запись, пока программа свёрнута: так требует Android. */
class RecService : Service() {
    companion object { @Volatile var live: RecService? = null; private const val ID = 77 }
    override fun onBind(i: Intent?): IBinder? = null
    override fun onStartCommand(i: Intent?, f: Int, id: Int): Int {
        if (i?.action == "stop") { ScreenRec.stop(); if (!ScreenRec.on && !ScreenRec.busy) bye(); return START_NOT_STICKY }
        @Suppress("DEPRECATION") val d = i?.getParcelableExtra<Intent>("data"); if (d == null) { bye(); return START_NOT_STICKY }; live = this
        val types = ServiceInfo.FOREGROUND_SERVICE_TYPE_MEDIA_PROJECTION or if (Build.VERSION.SDK_INT >= 30 && ScreenRec.may(this, Manifest.permission.RECORD_AUDIO)) ServiceInfo.FOREGROUND_SERVICE_TYPE_MICROPHONE else 0
        try { ServiceCompat.startForeground(this, ID, note(), if (Build.VERSION.SDK_INT >= 29) types else 0) } catch (e: Exception) { try { ServiceCompat.startForeground(this, ID, note(), if (Build.VERSION.SDK_INT >= 29) ServiceInfo.FOREGROUND_SERVICE_TYPE_MEDIA_PROJECTION else 0) } catch (x: Exception) { ScreenRec.err = "screen"; ScreenRec.busy = false; stopSelf(); return START_NOT_STICKY } }
        ScreenRec.begin(this, i.getIntExtra("code", 0), d); return START_NOT_STICKY
    }
    private fun ch() { if (Build.VERSION.SDK_INT >= 26) getSystemService(NotificationManager::class.java).createNotificationChannel(NotificationChannel("rec", Notifs.s("recCh"), NotificationManager.IMPORTANCE_LOW).apply { setShowBadge(false) }) }
    private fun note(): Notification { ch(); val stop = PendingIntent.getService(this, 7, Intent(this, RecService::class.java).setAction("stop"), PendingIntent.FLAG_IMMUTABLE)
        return NotificationCompat.Builder(this, "rec").setSmallIcon(android.R.drawable.presence_video_busy).setContentTitle(Notifs.s("recNow")).setContentText(Notifs.s("recTap")).setColor(0xFFE01616.toInt()).setOngoing(true).setSilent(true).setUsesChronometer(true).setWhen(System.currentTimeMillis()).setContentIntent(stop).addAction(0, Notifs.s("recStop"), stop).setForegroundServiceBehavior(NotificationCompat.FOREGROUND_SERVICE_IMMEDIATE).build() }
    fun saved(name: String, u: Uri) { ch(); toast(this, Notifs.s("recOk") + ": " + name)
        try { val v = PendingIntent.getActivity(this, 8, Intent(Intent.ACTION_VIEW).setDataAndType(u, "video/mp4").addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION or Intent.FLAG_ACTIVITY_NEW_TASK), PendingIntent.FLAG_IMMUTABLE or PendingIntent.FLAG_UPDATE_CURRENT)
            getSystemService(NotificationManager::class.java).notify(ID + 1, NotificationCompat.Builder(this, "rec").setSmallIcon(android.R.drawable.presence_video_online).setContentTitle(Notifs.s("recOk")).setContentText(name).setStyle(NotificationCompat.BigTextStyle().bigText(name)).setAutoCancel(true).setSilent(true).setContentIntent(v).build()) } catch (e: Exception) { } }
    fun bye() { live = null; ServiceCompat.stopForeground(this, ServiceCompat.STOP_FOREGROUND_REMOVE); stopSelf() }
}

/** Прозрачный экран: разрешения, выбор папки и согласие Android на захват. Поверх игры, игра не закрывается. */
class RecActivity : ComponentActivity() {
    private var passed = false
    private val perms = registerForActivityResult(ActivityResultContracts.RequestMultiplePermissions()) { next() }
    private val tree = registerForActivityResult(ActivityResultContracts.OpenDocumentTree()) { u ->
        if (u == null) finish() else { try { contentResolver.takePersistableUriPermission(u, Intent.FLAG_GRANT_READ_URI_PERMISSION or Intent.FLAG_GRANT_WRITE_URI_PERMISSION); ScreenRec.set(this, "dir", u.toString()) } catch (e: Exception) { }; if (intent.getBooleanExtra("dir", false)) finish() else consent() } }
    private val grab = registerForActivityResult(ActivityResultContracts.StartActivityForResult()) { r -> Upright.done(this) { val d = r.data
        if (r.resultCode == RESULT_OK && d != null) try { passed = true; ContextCompat.startForegroundService(this, Intent(this, RecService::class.java).putExtra("code", r.resultCode).putExtra("data", d)) } catch (e: Exception) { passed = false; ScreenRec.err = "screen" } else ScreenRec.err = "no"
        finish() } }
    override fun onCreate(b: Bundle?) {
        super.onCreate(b); if (b != null) { finish(); return }; Core.busyUi = true; if (intent.getBooleanExtra("dir", false)) { folder(); return }
        val l = ArrayList<String>(); if (!ScreenRec.may(this, Manifest.permission.RECORD_AUDIO)) l += Manifest.permission.RECORD_AUDIO; if (Build.VERSION.SDK_INT >= 33 && !ScreenRec.may(this, Manifest.permission.POST_NOTIFICATIONS)) l += Manifest.permission.POST_NOTIFICATIONS; if (Build.VERSION.SDK_INT < 29 && !ScreenRec.may(this, Manifest.permission.WRITE_EXTERNAL_STORAGE)) l += Manifest.permission.WRITE_EXTERNAL_STORAGE
        if (l.isEmpty()) next() else perms.launch(l.toTypedArray())
    }
    private fun next() { if (intent.getBooleanExtra("ask", false)) folder() else consent() }
    private fun folder() { try { tree.launch(ScreenRec.dir(this).takeIf { it.isNotEmpty() }?.let { val t = Uri.parse(it); DocumentsContract.buildDocumentUriUsingTree(t, DocumentsContract.getTreeDocumentId(t)) } ?: DocumentsContract.buildDocumentUri("com.android.externalstorage.documents", "primary:Movies")) } catch (e: Exception) { if (intent.getBooleanExtra("dir", false)) finish() else consent() } }      // на телефоне нет выбора папок — пишем в папку по умолчанию
    private fun consent() = Upright.ask(this) { try { val mp = getSystemService(MediaProjectionManager::class.java); grab.launch(if (Build.VERSION.SDK_INT >= 34) mp.createScreenCaptureIntent(MediaProjectionConfig.createConfigForDefaultDisplay()) else mp.createScreenCaptureIntent()) } catch (e: Exception) { ScreenRec.err = "screen"; finish() } }
    override fun finish() { Core.busyUi = false; if (!passed) ScreenRec.busy = false; super.finish(); @Suppress("DEPRECATION") overridePendingTransition(0, 0) }
    override fun onDestroy() { if (isFinishing) Core.busyUi = false; super.onDestroy() }
}
