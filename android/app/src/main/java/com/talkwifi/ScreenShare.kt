package com.talkwifi

import android.content.Context
import android.content.Intent
import android.hardware.display.DisplayManager
import android.hardware.display.VirtualDisplay
import android.media.projection.MediaProjection
import android.os.Handler
import android.os.Looper
import android.util.DisplayMetrics
import android.view.Display
import org.webrtc.*

/** Показ экрана собеседнику. data — согласие пользователя из системного окна Android; оно одноразовое. */
class ScreenShare(private val ctx: Context, data: Intent, private val onStop: () -> Unit) {
    private val main = Handler(Looper.getMainLooper())
    private val helper = SurfaceTextureHelper.create("scr", Rtc.egl.eglBaseContext)
    private val src = Rtc.factory(ctx).createVideoSource(true)
    private val cap = ScreenCapturerAndroid(data, object : MediaProjection.Callback() { override fun onStop() { main.post { onStop() } } })      // остановили из шторки Android
    private var size = look(); @Volatile private var live = true
    val track: VideoTrack
    /** Удалось ли взять и звук (Android 10+). */
    val sound: Boolean get() = snd != null
    private var snd: ScreenSound? = null
    init {
        try {
            cap.initialize(helper, ctx.applicationContext, src.capturerObserver); cap.startCapture(size.first, size.second, 30)
            track = Rtc.factory(ctx).createVideoTrack("s" + System.nanoTime(), src)
        } catch (e: Throwable) { live = false; try { cap.stopCapture() } catch (x: Throwable) { }; try { cap.dispose(); helper.dispose(); src.dispose() } catch (x: Throwable) { }; throw e }
        snd = cap.mediaProjection?.let { ScreenSound.start(it) }
        // Неподвижный экран новых кадров не даёт: повторяем последний, чтобы картинка у собеседника дошла до полной чёткости и появилась у тех, кто вошёл позже.
        main.postDelayed(object : Runnable { override fun run() { if (!live) return; try { helper.forceFrame() } catch (e: Throwable) { }; main.postDelayed(this, 250) } }, 500)
    }
    /** Размер экрана: короткая сторона не больше 1080. */
    private fun look(): Pair<Int, Int> {
        val m = DisplayMetrics(); @Suppress("DEPRECATION") ctx.getSystemService(DisplayManager::class.java).getDisplay(Display.DEFAULT_DISPLAY).getRealMetrics(m)
        val k = minOf(1f, 1080f / minOf(m.widthPixels, m.heightPixels)); return ((m.widthPixels * k).toInt() and 1.inv()) to ((m.heightPixels * k).toInt() and 1.inv())
    }
    /** Телефон повернули — меняем размер того же захвата (создать новый Android 14 уже не разрешает). */
    fun turn() {
        val s = look(); if (!live || s == size) return; size = s
        try {
            val f = ScreenCapturerAndroid::class.java.getDeclaredField("virtualDisplay").apply { isAccessible = true }
            val vd = f.get(cap) as? VirtualDisplay ?: return; helper.setTextureSize(s.first, s.second); vd.resize(s.first, s.second, 400)
        } catch (e: Throwable) { }                                   // не вышло — картинка останется с полями
    }
    fun stop() { if (!live) return; live = false; snd?.stop(); snd = null; try { cap.stopCapture() } catch (e: Throwable) { }; try { cap.dispose(); helper.dispose(); src.dispose() } catch (e: Throwable) { } }
}
