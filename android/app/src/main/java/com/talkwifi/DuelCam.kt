package com.talkwifi

import android.annotation.SuppressLint
import android.app.Activity
import android.graphics.*
import android.hardware.camera2.*
import android.os.Build
import android.os.Handler
import android.os.Looper
import android.view.Surface
import android.view.TextureView
import java.io.ByteArrayOutputStream
import java.util.concurrent.CountDownLatch
import java.util.concurrent.TimeUnit

/**
 * Задняя камера для игры: картинка лежит под прозрачной страницей, приближение — самой камерой (объективы телефона и цифровой зум). Страница браузера Android такого зума не даёт.
 * Кадры никуда не передаются: страница забирает маленький квадрат, чтобы найти человека прямо на телефоне. Не запустилась (state = −1) — страница берёт камеру сама, как раньше.
 */
@Suppress("DEPRECATION")
class DuelCam(private val act: Activity) : TextureView.SurfaceTextureListener {
    val view = TextureView(act).apply { surfaceTextureListener = this@DuelCam }
    /** 0 — запускается, 1 — работает, −1 — не вышло. */
    @Volatile var state = 0; private set
    @Volatile var max = 1f; private set
    private val main = Handler(Looper.getMainLooper()); private val man = act.getSystemService(Activity.CAMERA_SERVICE) as CameraManager
    private var id = ""; private var info: CameraCharacteristics? = null; private var pw = 1280; private var ph = 720; private var dev: CameraDevice? = null; private var ses: CameraCaptureSession? = null; private var req: CaptureRequest.Builder? = null; private var out: Surface? = null
    /** Слабому телефону хватает 1280×720. */
    private val big = (act.getSystemService(Activity.ACTIVITY_SERVICE) as android.app.ActivityManager).let { m -> val i = android.app.ActivityManager.MemoryInfo(); m.getMemoryInfo(i); if (m.isLowRamDevice || i.totalMem < 3_500_000_000L || Runtime.getRuntime().availableProcessors() <= 4) 1280 else 1920 }
    private var wanted = false; private var opening = false; private var turn = -1; private var zoom = 1f; private var tries = 0

    fun start() { wanted = true; open() }
    fun stop() { wanted = false; close() }
    private fun close() { opening = false; try { ses?.close() } catch (e: Exception) { }; try { dev?.close() } catch (e: Exception) { }; ses = null; dev = null; req = null; out?.release(); out = null }
    private fun fail(why: String) { android.util.Log.w("talkwifi", "камера игры: $why"); close(); if (wanted && tries++ < 3) main.postDelayed({ open() }, 700) else if (state == 0) state = -1 }
    @SuppressLint("MissingPermission")
    private fun open() {
        val st = view.surfaceTexture; if (!wanted || opening || dev != null || st == null || state < 0) return
        try {
            if (id.isEmpty()) { id = man.cameraIdList.first { man.getCameraCharacteristics(it)[CameraCharacteristics.LENS_FACING] == CameraCharacteristics.LENS_FACING_BACK }; val c = man.getCameraCharacteristics(id); info = c
                max = (if (ratio()) c[CameraCharacteristics.CONTROL_ZOOM_RATIO_RANGE]!!.upper else c[CameraCharacteristics.SCALER_AVAILABLE_MAX_DIGITAL_ZOOM] ?: 1f).coerceIn(1f, 200f)
                val s = c[CameraCharacteristics.SCALER_STREAM_CONFIGURATION_MAP]!!.getOutputSizes(SurfaceTexture::class.java).filter { it.width <= big && it.height <= 1088 }; val b = s.filter { it.width * 9 / 16 in it.height - 8..it.height + 8 }.maxByOrNull { it.width } ?: s.maxBy { it.width * it.height }; pw = b.width; ph = b.height }
            st.setDefaultBufferSize(pw, ph); place(); opening = true
            man.openCamera(id, object : CameraDevice.StateCallback() {
                override fun onOpened(d: CameraDevice) { opening = false; if (!wanted) { d.close(); return }; dev = d; run(d, st) }
                override fun onDisconnected(d: CameraDevice) { d.close(); if (dev === d || opening) fail("занята") }
                override fun onError(d: CameraDevice, e: Int) { d.close(); fail("ошибка $e") }
            }, main)
        } catch (e: Exception) { fail(e.toString()) }
    }
    private fun run(d: CameraDevice, st: SurfaceTexture) = try {
        val s = Surface(st); out = s; val r = d.createCaptureRequest(CameraDevice.TEMPLATE_PREVIEW); r.addTarget(s); req = r
        if (info?.get(CameraCharacteristics.CONTROL_AF_AVAILABLE_MODES)?.contains(CaptureRequest.CONTROL_AF_MODE_CONTINUOUS_VIDEO) == true) r.set(CaptureRequest.CONTROL_AF_MODE, CaptureRequest.CONTROL_AF_MODE_CONTINUOUS_VIDEO)
        d.createCaptureSession(listOf(s), object : CameraCaptureSession.StateCallback() {
            override fun onConfigured(c: CameraCaptureSession) { if (dev !== d) return; ses = c; apply() }
            override fun onConfigureFailed(c: CameraCaptureSession) = fail("не настроилась")
        }, main)
    } catch (e: Exception) { fail(e.toString()) }
    private fun ratio() = Build.VERSION.SDK_INT >= 30 && info?.get(CameraCharacteristics.CONTROL_ZOOM_RATIO_RANGE) != null
    private fun apply() {
        val c = ses ?: return; val r = req ?: return
        try {
            if (Build.VERSION.SDK_INT >= 30 && ratio()) r.set(CaptureRequest.CONTROL_ZOOM_RATIO, zoom)
            else info?.get(CameraCharacteristics.SENSOR_INFO_ACTIVE_ARRAY_SIZE)?.let { a -> val w = (a.width() / zoom).toInt(); val h = (a.height() / zoom).toInt(); val x = (a.width() - w) / 2; val y = (a.height() - h) / 2; r.set(CaptureRequest.SCALER_CROP_REGION, Rect(x, y, x + w, y + h)) }
            c.setRepeatingRequest(r.build(), null, main)
        } catch (e: Exception) { android.util.Log.w("talkwifi", "камера игры: $e") }
    }
    /** Приближение; возвращает то, что камера примет. */
    fun zoom(z: Float): Float { val v = z.coerceIn(1f, max); main.post { if (v != zoom) { zoom = v; apply() } }; return v }

    /* Картинка камеры → экран w×h: повернуть под положение телефона и заполнить с обрезкой. */
    private fun natural(): Pair<Int, Int> = if ((info?.get(CameraCharacteristics.SENSOR_ORIENTATION) ?: 90) % 180 == 0) pw to ph else ph to pw
    private fun toScreen(m: Matrix, nw: Float, nh: Float, w: Float, h: Float, rot: Int) { val odd = rot % 2 == 1; val s = maxOf(w / (if (odd) nh else nw), h / (if (odd) nw else nh)); m.postTranslate(-nw / 2, -nh / 2); m.postRotate(-90f * rot); m.postScale(s, s); m.postTranslate(w / 2, h / 2) }
    private fun place() { val w = view.width.toFloat(); val h = view.height.toFloat(); if (w < 1 || h < 1) return; turn = act.windowManager.defaultDisplay.rotation; val (nw, nh) = natural(); val m = Matrix(); m.setScale(nw / w, nh / h); toScreen(m, nw.toFloat(), nh.toFloat(), w, h, turn); view.setTransform(m) }
    /** Квадрат со стороной s в кадре высотой 720 точек, как он виден на экране, 300×300. Вызывать не из главного потока. */
    private var shot: Bitmap? = null; private var shotKey = ""; private var shotRot = 0; private var shotW = 1f; private var shotH = 1f
    @Synchronized fun square(x: Float, y: Float, s: Float, key: String, side: Int): ByteArray? {
        if (key != shotKey || shot == null) { shot?.recycle(); shot = null; shotKey = key
        var b: Bitmap? = null; var rot = 0; var w = 0f; var h = 0f; val l = CountDownLatch(1); main.post { try { if (state == 1 && view.width > 0) { val (nw, nh) = natural(); val k = side.toFloat() / minOf(nw, nh); b = view.getBitmap((nw * k).toInt(), (nh * k).toInt()); rot = act.windowManager.defaultDisplay.rotation; w = view.width.toFloat(); h = view.height.toFloat() } } catch (e: Exception) { }; l.countDown() }
        if (!l.await(2, TimeUnit.SECONDS)) return null; shot = b ?: return null; shotRot = rot; shotW = w; shotH = h }
        val a = shot ?: return null
        val o = Bitmap.createBitmap(300, 300, Bitmap.Config.ARGB_8888); val m = Matrix(); toScreen(m, a.width.toFloat(), a.height.toFloat(), 720f * shotW / shotH, 720f, shotRot); m.postTranslate(-x, -y); m.postScale(300f / s, 300f / s); Canvas(o).drawBitmap(a, m, Paint(Paint.FILTER_BITMAP_FLAG))
        return ByteArrayOutputStream().also { o.compress(Bitmap.CompressFormat.JPEG, 88, it); o.recycle() }.toByteArray()
    }
    override fun onSurfaceTextureAvailable(s: SurfaceTexture, w: Int, h: Int) = open()
    override fun onSurfaceTextureSizeChanged(s: SurfaceTexture, w: Int, h: Int) = place()
    override fun onSurfaceTextureDestroyed(s: SurfaceTexture): Boolean { close(); return true }
    override fun onSurfaceTextureUpdated(s: SurfaceTexture) { if (state == 0) state = 1; tries = 0; if (act.windowManager.defaultDisplay.rotation != turn) place() }
}
