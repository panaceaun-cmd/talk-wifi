package com.talkwifi

import android.content.Context
import org.webrtc.*

/** Общие WebRTC-ресурсы приложения. */
object Rtc {
    val egl: EglBase by lazy { EglBase.create() }
    private var factory: PeerConnectionFactory? = null
    fun factory(ctx: Context): PeerConnectionFactory = factory ?: run {
        try { NetworkMonitorAutoDetect.setIncludeWifiDirect(true) } catch (e: Throwable) { }      // разговор и видео идут и через свою сеть без роутера
        PeerConnectionFactory.initialize(PeerConnectionFactory.InitializationOptions.builder(ctx.applicationContext).createInitializationOptions())
        PeerConnectionFactory.builder()
            .setAudioDeviceModule(org.webrtc.audio.JavaAudioDeviceModule.builder(ctx.applicationContext).setAudioBufferCallback { b, _, ch, rate, n, ts -> ScreenSound.mix(b, ch, rate, n); ScreenRec.mine(b, ch, rate, n); ts }.setPlaybackSamplesReadyCallback { ScreenRec.far(it.data, it.channelCount, it.sampleRate) }.createAudioDeviceModule())      // к микрофону можно подмешать звук экрана
            .setVideoEncoderFactory(DefaultVideoEncoderFactory(egl.eglBaseContext, true, true))
            .setVideoDecoderFactory(DefaultVideoDecoderFactory(egl.eglBaseContext))
            .createPeerConnectionFactory().also { factory = it }
    }
}

/** Микрофон и камера — один набор на весь звонок, его делят все соединения (нужно для групповых звонков). */
class LocalMedia(private val ctx: Context, withVideo: Boolean) {
    private val f = Rtc.factory(ctx)
    val audio: AudioTrack = f.createAudioTrack("a", f.createAudioSource(MediaConstraints().apply {
        mandatory.add(MediaConstraints.KeyValuePair("googEchoCancellation", "true"))
        mandatory.add(MediaConstraints.KeyValuePair("googNoiseSuppression", "true"))
    }))
    var video: VideoTrack? = null
    private var cap: CameraVideoCapturer? = null
    private var helper: SurfaceTextureHelper? = null
    private var vsrc: VideoSource? = null
    private class Fmt(val w: Int, val h: Int, val fps: Int)
    private var fmts: List<Fmt> = emptyList(); private var cur = 0; private var camQ: CamQ? = null; private var camName = ""
    private val main = android.os.Handler(android.os.Looper.getMainLooper())
    /** Размеры камеры от лучшего к худшему, начиная с 1080p: больше на экране собеседника не видно, а телефон перегружается, и картинка выходит хуже. Только те, где есть хотя бы 24 кадра (если таких нет — любые). */
    private fun formats(name: String): List<Fmt> {
        val all = try { Camera2Enumerator(ctx).getSupportedFormats(name) ?: emptyList() } catch (e: Exception) { emptyList() }
        val l = all.filter { it.width <= 3840 && it.height <= 2160 }.map { Fmt(it.width, it.height, it.framerate.max / 1000) }
        return l.filter { it.fps >= 24 }.ifEmpty { l }.let { x -> x.filter { it.w <= 1920 && it.h <= 1088 }.ifEmpty { x } }.sortedByDescending { it.w.toLong() * it.h }.ifEmpty { listOf(Fmt(960, 540, 30)) }
    }
    private fun use(name: String) { camName = name; fmts = formats(name); cur = 0; camQ = CamQ(fmts[0].h) }
    private fun set(i: Int) { if (i in fmts.indices && i != cur) { cur = i; try { cap?.changeCaptureFormat(fmts[i].w, fmts[i].h, 30) } catch (e: Exception) { } } }
    /** Камера не смогла работать в этом размере — берём следующий. */
    private fun fail() { main.post { val c = cap; if (c != null && cur + 1 < fmts.size) { val h = fmts[cur].h; cur = (cur + 1 until fmts.size).firstOrNull { fmts[it].h < h } ?: (cur + 1); camQ = CamQ(fmts[cur].h); try { c.stopCapture(); c.startCapture(fmts[cur].w, fmts[cur].h, 30) } catch (e: Exception) { } } } }
    private val events = object : CameraVideoCapturer.CameraEventsHandler {
        override fun onCameraError(e: String?) = fail()
        override fun onCameraFreezed(e: String?) = fail()
        override fun onCameraDisconnected() {}
        override fun onCameraOpening(n: String?) {}
        override fun onFirstFrameAvailable() {}
        override fun onCameraClosed() {}
    }
    /** Камера еле тянет свой размер: см. CamQ. */
    fun camFps(src: Double) { val h = camQ?.tick(src) ?: 0; if (h > 0) set(fmts.indexOfFirst { it.h <= h }.coerceAtLeast(0)) }

    init { if (withVideo) startVideo() }
    /** Включить камеру (в том числе посреди разговора). false — камеры нет или она недоступна. */
    fun startVideo(): Boolean {
        if (video != null) return true
        try {
            val e = Camera2Enumerator(ctx)
            val name = e.deviceNames.firstOrNull { e.isFrontFacing(it) } ?: e.deviceNames.firstOrNull() ?: return false
            val c = e.createCapturer(name, events) ?: return false; use(name)
            cap = c
            helper = SurfaceTextureHelper.create("cap", Rtc.egl.eglBaseContext)
            vsrc = f.createVideoSource(false)
            c.initialize(helper, ctx, vsrc!!.capturerObserver)
            c.startCapture(fmts[0].w, fmts[0].h, 30)
            video = f.createVideoTrack("v" + System.nanoTime(), vsrc)
            return true
        } catch (e: Exception) { stopVideo(); return false }
    }
    /** Выключить камеру: огонёк камеры на телефоне гаснет. */
    fun stopVideo() {
        val c = cap; val h = helper; val s = vsrc; video = null; cap = null; helper = null; vsrc = null
        try { c?.stopCapture() } catch (e: Exception) { }
        try { c?.dispose(); h?.dispose(); s?.dispose() } catch (e: Exception) { }
    }
    fun mute(b: Boolean) { audio.setEnabled(!b) }        // рация: mute(false) пока кнопка нажата
    fun switchCamera() {
        val e = Camera2Enumerator(ctx); val l = e.deviceNames; if (l.size < 2) return; val front = e.isFrontFacing(camName); val to = l.firstOrNull { e.isFrontFacing(it) != front } ?: l[(l.indexOf(camName) + 1) % l.size]
        cap?.switchCamera(object : CameraVideoCapturer.CameraSwitchHandler {
            override fun onCameraSwitchDone(f: Boolean) { main.post { if (cap != null) { use(to); try { cap?.changeCaptureFormat(fmts[0].w, fmts[0].h, 30) } catch (x: Exception) { } } } }      // у другой камеры свои размеры
            override fun onCameraSwitchError(m: String?) {}
        }, to)
    }
    fun close() { stopVideo(); audio.dispose() }
}
