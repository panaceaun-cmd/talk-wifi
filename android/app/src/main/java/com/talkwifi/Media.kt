package com.talkwifi

import android.content.Context
import org.webrtc.*

/** Общие WebRTC-ресурсы приложения. */
object Rtc {
    val egl: EglBase by lazy { EglBase.create() }
    private var factory: PeerConnectionFactory? = null
    fun factory(ctx: Context): PeerConnectionFactory = factory ?: run {
        PeerConnectionFactory.initialize(PeerConnectionFactory.InitializationOptions.builder(ctx.applicationContext).createInitializationOptions())
        PeerConnectionFactory.builder()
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

    init { if (withVideo) startVideo() }
    /** Включить камеру (в том числе посреди разговора). false — камеры нет или она недоступна. */
    fun startVideo(): Boolean {
        if (video != null) return true
        try {
            val e = Camera2Enumerator(ctx)
            val c = e.deviceNames.firstOrNull { e.isFrontFacing(it) }?.let { e.createCapturer(it, null) }
                ?: e.deviceNames.firstNotNullOfOrNull { e.createCapturer(it, null) } ?: return false
            cap = c
            helper = SurfaceTextureHelper.create("cap", Rtc.egl.eglBaseContext)
            vsrc = f.createVideoSource(false)
            c.initialize(helper, ctx, vsrc!!.capturerObserver)
            c.startCapture(960, 540, 24)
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
    fun switchCamera() { cap?.switchCamera(null) }
    fun close() { stopVideo(); audio.dispose() }
}
