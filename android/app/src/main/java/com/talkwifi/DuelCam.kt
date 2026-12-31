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
class DuelCam(private val act: Activity, small: Boolean = false) : TextureView.SurfaceTextureListener {
    val view = TextureView(act).apply { surfaceTextureListener = this@DuelCam }
    /** 0 — запускается, 1 — работает, −1 — не вышло. */
    @Volatile var state = 0; private set
    @Volatile var max = 1f; private set
    private val main = Handler(Looper.getMainLooper()); private val man = act.getSystemService(Activity.CAMERA_SERVICE) as CameraManager
    private var id = ""; private var info: CameraCharacteristics? = null; private var pw = 1280; private var ph = 720; private var dev: CameraDevice? = null; private var ses: CameraCaptureSession? = null; private var req: CaptureRequest.Builder? = null; private var out: Surface? = null
    /** Слабому телефону хватает 1280×720; small — картинку никто не видит, она нужна только для поворота. */
    private val big = if (small) 640 else (act.getSystemService(Activity.ACTIVITY_SERVICE) as android.app.ActivityManager).let { m -> val i = android.app.ActivityManager.MemoryInfo(); m.getMemoryInfo(i); if (m.isLowRamDevice || i.totalMem < 3_500_000_000L || Runtime.getRuntime().availableProcessors() <= 4) 1280 else 1920 }
    /** Маленькие кадры для поворота по картинке (телефон без гироскопа): яркости EyeTurn.W×H, как на экране. Приходят из своего потока. Включать до start() или с restart(). */
    @Volatile var onEye: ((FloatArray, Float) -> Unit)? = null; private var eyes: android.media.ImageReader? = null; private var noReader = false; private var thr: android.os.HandlerThread? = null; private var peekAt = 0L; private var peek: Bitmap? = null
    fun restart() { if (dev != null) { close(); open() } }
    private var wanted = false; private var opening = false; private var turn = -1; private var zoom = 1f; private var tries = 0

    fun start() { wanted = true; open() }
    fun stop() { wanted = false; close() }
    private fun close() { opening = false; try { ses?.close() } catch (e: Exception) { }; try { dev?.close() } catch (e: Exception) { }; ses = null; dev = null; req = null; out?.release(); out = null; try { eyes?.close() } catch (e: Exception) { }; eyes = null; thr?.quitSafely(); thr = null }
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
        val list = arrayListOf(s); if (onEye != null && !noReader) reader()?.let { list.add(it.surface); r.addTarget(it.surface) }
        d.createCaptureSession(list, object : CameraCaptureSession.StateCallback() {
            override fun onConfigured(c: CameraCaptureSession) { if (dev !== d) return; ses = c; apply() }
            override fun onConfigureFailed(c: CameraCaptureSession) { if (eyes != null) noReader = true; fail("не настроилась") }
        }, main)
    } catch (e: Exception) { fail(e.toString()) }
    /** Второй поток кадров. Берём самый маленький размер ТОЙ ЖЕ формы, что и картинка на экране (в крайнем случае такой же, как экранный): кадр другой формы некоторые камеры сплющивают, и поворот вверх-вниз считался бы неверно. */
    private fun reader(): android.media.ImageReader? = try {
        val all = info!![CameraCharacteristics.SCALER_STREAM_CONFIGURATION_MAP]!!.getOutputSizes(ImageFormat.YUV_420_888).filter { it.width in 160..maxOf(720, pw) }; val z = all.filter { kotlin.math.abs(it.width * ph - it.height * pw) <= pw * 12 }.minByOrNull { it.width } ?: all.minByOrNull { it.width }
        if (z == null) { noReader = true; null } else { val h = android.os.HandlerThread("eye").apply { start() }; thr = h; android.media.ImageReader.newInstance(z.width, z.height, ImageFormat.YUV_420_888, 2).also { q -> eyes = q; q.setOnImageAvailableListener({ x -> try { x.acquireLatestImage()?.use { grab(it) } } catch (e: Exception) { } }, Handler(h.looper)) } }
    } catch (e: Exception) { noReader = true; null }
    /** Только проверочная сборка: последний маленький кадр, чтобы сравнить его с экраном. */
    @Volatile var seen: FloatArray? = null
    val about: String get() = "экран ${pw}×$ph, малый ${eyes?.width}×${eyes?.height}, запасной $noReader, поворот $turn, датчик ${info?.get(CameraCharacteristics.SENSOR_ORIENTATION)}"
    private val grid = FloatArray(EyeTurn.W * EyeTurn.H); private var bytes = ByteArray(0)
    /** Кадр → точки, равномерные по углу. Поток может быть другой формы, чем экран: длинная сторона у них общая. */
    private fun sample(w: Int, h: Int, rel: Int, get: (Int, Int) -> Float) {
        val W = EyeTurn.W; val H = EyeTurn.H; val odd = rel % 180 != 0; val lw = if (odd) h else w; val lh = if (odd) w else h; val half = maxOf(lw, lh) / 2f; val kx = half * (if (lw >= lh) 1f else lw.toFloat() / lh); val st = maxOf(1, lw / W / 2)
        for (y in 0 until H) { val b = (lh / 2f + EyeTurn.at(y, H).toFloat() * half); for (x in 0 until W) { val a = (lw / 2f + EyeTurn.at(x, W).toFloat() * kx); var s = 0f
            for (q in 0..1) for (p in 0..1) { val u = (a + (p * 2 - 1) * st * 0.5f).toInt().coerceIn(0, lw - 1); val v = (b + (q * 2 - 1) * st * 0.5f).toInt().coerceIn(0, lh - 1); s += when (rel) { 0 -> get(u, v); 180 -> get(w - 1 - u, h - 1 - v); 90 -> get(v, h - 1 - u); else -> get(w - 1 - v, u) } }; grid[y * W + x] = s * 0.25f } }
        if (BuildConfig.SHOTS) seen = grid.copyOf(); onEye?.invoke(grid, zoom)
    }
    private fun grab(i: android.media.Image) { val p = i.planes[0]; val b = p.buffer; val n = b.remaining(); if (bytes.size < n) bytes = ByteArray(n); b.get(bytes, 0, n); val rs = p.rowStride; val ps = p.pixelStride; val so = info?.get(CameraCharacteristics.SENSOR_ORIENTATION) ?: 90; val rel = (so - maxOf(0, turn) * 90 + 360) % 360; sample(i.width, i.height, rel) { x, y -> val o = y * rs + x * ps; if (o < n) (bytes[o].toInt() and 255).toFloat() else 0f } }
    /** Запасной путь, если второй поток камера не дала: снимок с экранной картинки. */
    private fun grabView() { val t = android.os.SystemClock.uptimeMillis(); if (t - peekAt < 45 || view.width < 1) return; peekAt = t; val (nw, nh) = natural(); val k = 200f / maxOf(nw, nh); val w = (nw * k).toInt(); val h = (nh * k).toInt(); var b = peek; if (b == null || b.width != w || b.height != h) { b = Bitmap.createBitmap(w, h, Bitmap.Config.ARGB_8888); peek = b }; view.getBitmap(b!!); val px = IntArray(w * h); b.getPixels(px, 0, w, 0, 0, w, h); val rel = (360 - maxOf(0, turn) * 90) % 360; sample(w, h, rel) { x, y -> ((px[y * w + x] shr 8) and 255).toFloat() } }
    private fun ratio() = Build.VERSION.SDK_INT >= 30 && info?.get(CameraCharacteristics.CONTROL_ZOOM_RATIO_RANGE) != null
    private fun apply() {
        val c = ses ?: return; val r = req ?: return
        try {
            if (Build.VERSION.SDK_INT >= 30 && ratio()) r.set(CaptureRequest.CONTROL_ZOOM_RATIO, zoom)
            else info?.get(CameraCharacteristics.SENSOR_INFO_ACTIVE_ARRAY_SIZE)?.let { a -> val w = (a.width() / zoom).toInt(); val h = (a.height() / zoom).toInt(); val x = (a.width() - w) / 2; val y = (a.height() - h) / 2; r.set(CaptureRequest.SCALER_CROP_REGION, Rect(x, y, x + w, y + h)) }
            r.set(CaptureRequest.FLASH_MODE, if (lamp) CaptureRequest.FLASH_MODE_TORCH else CaptureRequest.FLASH_MODE_OFF)
            c.setRepeatingRequest(r.build(), null, main)
        } catch (e: Exception) { android.util.Log.w("talkwifi", "камера игры: $e") }
    }
    /** Вспышка как фонарик; false — вспышки в телефоне нет. */
    private var lamp = false; fun torch(on: Boolean): Boolean { if (info?.get(CameraCharacteristics.FLASH_INFO_AVAILABLE) != true) return false; main.post { if (on != lamp) { lamp = on; apply() } }; return true }
    /** Приближение; возвращает то, что камера примет. */
    fun zoom(z: Float): Float { val v = z.coerceIn(1f, max); main.post { if (v != zoom) { zoom = v; apply() } }; return v }

    /* Картинка камеры → экран w×h: повернуть под положение телефона и заполнить с обрезкой. */
    private fun natural(): Pair<Int, Int> = if ((info?.get(CameraCharacteristics.SENSOR_ORIENTATION) ?: 90) % 180 == 0) pw to ph else ph to pw
    private fun toScreen(m: Matrix, nw: Float, nh: Float, w: Float, h: Float, rot: Int) { val odd = rot % 2 == 1; val s = maxOf(w / (if (odd) nh else nw), h / (if (odd) nw else nh)); m.postTranslate(-nw / 2, -nh / 2); m.postRotate(-90f * rot); m.postScale(s, s); m.postTranslate(w / 2, h / 2) }
    private fun place() { val w = view.width.toFloat(); val h = view.height.toFloat(); if (w < 1 || h < 1) return; turn = act.windowManager.defaultDisplay.rotation; val (nw, nh) = natural(); val m = Matrix(); m.setScale(nw / w, nh / h); toScreen(m, nw.toFloat(), nh.toFloat(), w, h, turn); view.setTransform(m) }
    /** Квадрат со стороной s в кадре высотой 720 точек, как он виден на экране, 300×300. Вызывать не из главного потока. */
    private var shot: Bitmap? = null; private var shotKey = ""; private var shotRot = 0; private var shotW = 1f; private var shotH = 1f
    fun square(x: Float, y: Float, s: Float, key: String, side: Int): ByteArray? { val o = crop(x, y, s, key, side) ?: return null; return ByteArrayOutputStream().also { o.compress(Bitmap.CompressFormat.JPEG, 88, it); o.recycle() }.toByteArray() }
    /** Люди на том же квадрате, см. Finder. */
    fun people(x: Float, y: Float, s: Float, key: String, side: Int): String? { val o = crop(x, y, s, key, side) ?: return null; return try { Finder.find(o) } finally { o.recycle() } }
    @Synchronized private fun crop(x: Float, y: Float, s: Float, key: String, side: Int): Bitmap? {
        if (key != shotKey || shot == null) { shot?.recycle(); shot = null; shotKey = key
        var b: Bitmap? = null; var rot = 0; var w = 0f; var h = 0f; val l = CountDownLatch(1); main.post { try { if (state == 1 && view.width > 0) { val (nw, nh) = natural(); val k = side.toFloat() / minOf(nw, nh); b = view.getBitmap((nw * k).toInt(), (nh * k).toInt()); rot = act.windowManager.defaultDisplay.rotation; w = view.width.toFloat(); h = view.height.toFloat() } } catch (e: Exception) { }; l.countDown() }
        if (!l.await(2, TimeUnit.SECONDS)) return null; shot = b ?: return null; shotRot = rot; shotW = w; shotH = h }
        val a = shot ?: return null
        val o = Bitmap.createBitmap(300, 300, Bitmap.Config.ARGB_8888); val m = Matrix(); toScreen(m, a.width.toFloat(), a.height.toFloat(), 720f * shotW / shotH, 720f, shotRot); m.postTranslate(-x, -y); m.postScale(300f / s, 300f / s); Canvas(o).drawBitmap(a, m, Paint(Paint.FILTER_BITMAP_FLAG))
        return o
    }
    override fun onSurfaceTextureAvailable(s: SurfaceTexture, w: Int, h: Int) = open()
    override fun onSurfaceTextureSizeChanged(s: SurfaceTexture, w: Int, h: Int) = place()
    override fun onSurfaceTextureDestroyed(s: SurfaceTexture): Boolean { close(); return true }
    override fun onSurfaceTextureUpdated(s: SurfaceTexture) { if (state == 0) state = 1; tries = 0; if (onEye != null && noReader) try { grabView() } catch (e: Exception) { }; if (act.windowManager.defaultDisplay.rotation != turn) place() }
}
