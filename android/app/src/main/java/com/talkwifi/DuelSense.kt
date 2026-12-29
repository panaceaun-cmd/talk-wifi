package com.talkwifi

import android.app.Activity
import android.content.Context
import android.hardware.Sensor
import android.hardware.SensorEvent
import android.hardware.SensorEventListener
import android.hardware.SensorManager
import android.os.Handler
import android.os.Looper
import android.view.Surface
import java.util.Locale
import kotlin.math.abs
import kotlin.math.sqrt

/**
 * Куда смотрит телефон в игре. Страница сама узнаёт это только на телефонах с гироскопом; на старых она получала нули и думала, что телефон лежит экраном вверх:
 * граната падала под ноги, а противники стояли за краем экрана. Поэтому датчики читает программа и берёт лучший из имеющихся; замолчавший или застывший меняет на следующий.
 * 4 — поворот по картинке камеры (EyeTurn) вместе с наклоном: когда гироскопа нет; 3 — гироскоп: полный поворот; 2 — наклон и магнитный компас: полный поворот, но с дрожью; 1 — только наклон: поворот по сторонам неизвестен, противники выходят спереди; 0 — датчиков нет.
 */
class DuelSense(private val act: Activity, noGyro: Boolean = false) : SensorEventListener {
    private val man = act.getSystemService(Context.SENSOR_SERVICE) as SensorManager; private val main = Handler(Looper.getMainLooper())
    private class Way(val kind: Int, val name: String, val list: List<Sensor>)
    private val ways: List<Way> = run {
        fun s(t: Int): Sensor? { return man.getDefaultSensor(t) }
        val gyro = !noGyro && s(Sensor.TYPE_GYROSCOPE) != null; val acc = s(Sensor.TYPE_ACCELEROMETER) ?: s(Sensor.TYPE_GRAVITY); val mag = s(Sensor.TYPE_MAGNETIC_FIELD)
        listOfNotNull(if (gyro) s(Sensor.TYPE_GAME_ROTATION_VECTOR)?.let { Way(3, "game", listOf(it)) } else null, if (gyro) s(Sensor.TYPE_ROTATION_VECTOR)?.let { Way(3, "rotation", listOf(it)) } else null,
            if (!gyro) s(Sensor.TYPE_GEOMAGNETIC_ROTATION_VECTOR)?.let { Way(2, "geomagnetic", listOf(it)) } else null, if (acc != null && mag != null) Way(2, "compass", listOf(acc, mag)) else null, if (acc != null) Way(1, "tilt", listOf(acc)) else null)
    }
    private var at = 0; private var on = false; private var good = 0L; private var alive = false; private val r = FloatArray(9); private val g = FloatArray(3); private val m = FloatArray(3); private var hasG = false; private var hasM = false; private val old = FloatArray(4)
    /** Гироскопа нет (или он поддельный): нужны кадры камеры. */
    var onWeak: (() -> Unit)? = null; val weak: Boolean get() = (ways.getOrNull(at)?.kind ?: 0) < 3
    private val eye = EyeTurn(); private var ey = 0.0; private var ep = 0.0; private var seen = 0L; private var goodEye = 0L; private var firstEye = 0L; private var world = false; private var zoomWas = 1f
    private val pos = EyePose(); private val up = FloatArray(3); private var hasUp = false; private var head = Double.NaN
    /** «вид;поворот экрана;девять чисел матрицы» — оси телефона в мире (восток, север, верх); пусто — ещё не известно. */
    @Volatile var pose = ""; private set
    val name: String get() = if (pose.startsWith("4")) "camera+" + (ways.getOrNull(at)?.name ?: "none") else ways.getOrNull(at)?.name ?: "none"
    fun start() { if (on) return; on = true; open() }
    fun stop() { on = false; main.removeCallbacks(watch); man.unregisterListener(this) }
    /** Кадр камеры: приходит из своего потока. */
    fun look(g: FloatArray, zoom: Float) { val t = android.os.SystemClock.elapsedRealtime(); synchronized(this) {
        if (!weak) return; if (zoom != zoomWas || t - seen > 700) { zoomWas = zoom; eye.reset() }; seen = t; val ok = eye.frame(g); val a = (eye.yaw - ey) / zoom; val b = (eye.pitch - ep) / zoom; ey = eye.yaw; ep = eye.pitch
        if (ok) { if (firstEye == 0L || t - goodEye > 1500) firstEye = t; goodEye = t }
        pos.turn(a, b); if (hasUp) pos.level(up, head, if (ok) 0.05 else 0.3); if (!world && ok && t - firstEye > 500) world = true; if (world && t - goodEye > 5000) world = false                      // темно или голая стена: снова только наклон
        if (world) tell() } }
    private fun tell() { pose = "4;0;" + (0..2).joinToString(",") { String.format(Locale.ROOT, "%.4f,%.4f,%.4f", pos.r[it], pos.u[it], -pos.f[it]) } }
    private fun open() { man.unregisterListener(this); hasG = false; hasM = false; old.fill(0f); alive = false; val w = ways.getOrNull(at); if (w == null) { pose = "0;${angle()};"; return }; good = android.os.SystemClock.elapsedRealtime(); var ok = true; for (s in w.list) ok = man.registerListener(this, s, SensorManager.SENSOR_DELAY_GAME, main) && ok; if (!ok) next("не включился") else main.postDelayed(watch, 1500) }
    private fun next(why: String) { android.util.Log.w("talkwifi", "датчик игры $name: $why"); main.removeCallbacks(watch); at++; if (on) open(); if (weak) onWeak?.invoke() }
    private val watch = object : Runnable { override fun run() { if (!on) return; if (android.os.SystemClock.elapsedRealtime() - good > 1400) next("молчит или застыл") else main.postDelayed(this, 1500) } }
    @Suppress("DEPRECATION")
    private fun angle() = when (act.windowManager.defaultDisplay.rotation) { Surface.ROTATION_90 -> 90; Surface.ROTATION_180 -> 180; Surface.ROTATION_270 -> 270; else -> 0 }
    override fun onAccuracyChanged(s: Sensor?, a: Int) {}
    override fun onSensorChanged(e: SensorEvent) {
        val w = ways.getOrNull(at) ?: return; val v = e.values
        if (w.kind == 3 || w.name == "geomagnetic") {
            if (v.size < 3 || v.take(3).any { !it.isFinite() } || v[0] == 0f && v[1] == 0f && v[2] == 0f) return                                       // одни нули — датчика на самом деле нет
            try { SensorManager.getRotationMatrixFromVector(r, if (v.size > 4) v.copyOf(4) else v) } catch (x: Exception) { return }
        } else {
            val k = if (w.kind == 1) 0.18f else 0.12f; val mag = e.sensor.type == Sensor.TYPE_MAGNETIC_FIELD; val to = if (mag) m else g; val has = if (mag) hasM else hasG; for (i in 0..2) to[i] = if (has) to[i] + (v[i] - to[i]) * k else v[i]; if (mag) hasM = true else hasG = true
            if (mag || !hasG || w.kind == 2 && !hasM) return; val l = sqrt(g[0] * g[0] + g[1] * g[1] + g[2] * g[2]); if (l < 1f) return
            if (w.kind == 1) { r.fill(0f); for (i in 0..2) r[6 + i] = g[i] / l } else if (!SensorManager.getRotationMatrix(r, null, g, m)) return
        }
        // хоть раз изменился — живой; числа с самого начала стоят намертво — это подделка
        if (abs(v[0] - old[0]) + abs(v[1] - old[1]) + abs(v[2] - old[2]) > 0f && (old[0] != 0f || old[1] != 0f || old[2] != 0f) || BuildConfig.SHOTS) alive = true; if (alive) good = android.os.SystemClock.elapsedRealtime(); for (i in 0..2) old[i] = v[i]
        if (w.kind < 3) synchronized(this) { // «верх» в осях экрана и стороны света по компасу — для поворота по камере
            val o = Math.toRadians(angle().toDouble()); val so = kotlin.math.sin(o).toFloat(); val co = kotlin.math.cos(o).toFloat(); up[0] = r[6] * co - r[7] * so; up[1] = r[6] * so + r[7] * co; up[2] = -r[8]; if (!hasUp) { hasUp = true; pos.level(up, head, 1.0) }; if (w.kind == 2 && abs(r[8]) < 0.9f) head = kotlin.math.atan2(-r[2].toDouble(), -r[5].toDouble()); if (world && android.os.SystemClock.elapsedRealtime() - seen < 700) return }
        pose = "${w.kind};${angle()};" + r.joinToString(",") { String.format(Locale.ROOT, "%.4f", it) }
    }
}
