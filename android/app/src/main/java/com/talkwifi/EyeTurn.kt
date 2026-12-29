package com.talkwifi

import kotlin.math.PI
import kotlin.math.abs
import kotlin.math.atan2
import kotlin.math.cos
import kotlin.math.hypot
import kotlin.math.sin
import kotlin.math.sqrt
import kotlin.math.tan

/**
 * Поворот телефона по картинке камеры — вместо гироскопа, которого нет на старых телефонах. Кадр ужимается до [W]×[H] точек, равномерных по углу, и сравнивается с опорным:
 * на сколько сдвинулись столбцы и строки, на столько повернулась камера. Опорный кадр меняется, только когда ушёл далеко, поэтому неподвижный телефон не «уплывает».
 * Без Android: проверяется на компьютере (android/jvmtest/eye.js). Кадры никуда не передаются и не сохраняются.
 */
class EyeTurn {
    companion object { const val W = 96; const val H = 54; private const val HALF = 33 * PI / 180                                  // половина угла зрения по длинной стороне — та же, что у игры (focal в arsenal.js)
        /** Радиан в одной точке. */
        const val STEP = 2 * HALF / W; private const val BANDS = 3
        /** Где в кадре шириной w брать столбец i (доли от середины, −1…1 по длинной стороне): точки равномерны по углу. */
        fun at(i: Int, n: Int) = tan((i + 0.5 - n / 2.0) * STEP) / tan(HALF) }
    /** Накопленный поворот, радианы: вправо и вверх. */
    var yaw = 0.0; private set; var pitch = 0.0; private set
    /** Насколько верим последнему сравнению, 0…1. */
    var conf = 0f; private set
    /** Кадр без общей яркости: из каждой точки вычтено среднее соседей — смена света и выдержки не мешает. c — столбцы по полосам, n — обычный размах мелочей. */
    private class Pic(g: FloatArray) {
        val h = FloatArray(W * H); val c = Array(BANDS) { FloatArray(W) }; var n = 0f
        init {
            val s = FloatArray((W + 1) * (H + 1)); for (y in 0 until H) { var r = 0f; for (x in 0 until W) { r += g[y * W + x]; s[(y + 1) * (W + 1) + x + 1] = s[y * (W + 1) + x + 1] + r } }
            for (y in 0 until H) { val y0 = maxOf(0, y - 6); val y1 = minOf(H, y + 7); for (x in 0 until W) { val x0 = maxOf(0, x - 6); val x1 = minOf(W, x + 7); val v = g[y * W + x] - (s[y1 * (W + 1) + x1] - s[y0 * (W + 1) + x1] - s[y1 * (W + 1) + x0] + s[y0 * (W + 1) + x0]) / ((y1 - y0) * (x1 - x0)); h[y * W + x] = v } }
            // яркие пятна не должны перевешивать бледные стены: делим на размах мелочей рядом (но не меньше шума камеры)
            for (y in 0 until H) { var r = 0f; for (x in 0 until W) { r += abs(h[y * W + x]); s[(y + 1) * (W + 1) + x + 1] = s[y * (W + 1) + x + 1] + r } }; val m = FloatArray(W * H)
            for (y in 0 until H) { val y0 = maxOf(0, y - 5); val y1 = minOf(H, y + 6); for (x in 0 until W) { val x0 = maxOf(0, x - 5); val x1 = minOf(W, x + 6); m[y * W + x] = (s[y1 * (W + 1) + x1] - s[y0 * (W + 1) + x1] - s[y1 * (W + 1) + x0] + s[y0 * (W + 1) + x0]) / ((y1 - y0) * (x1 - x0)) } }
            val calm = FloatArray(W * H / 7) { m[it * 7] }; calm.sort(); val noise = 1.2f + 3f * calm[calm.size / 4]                               // самая гладкая четверть кадра показывает шум камеры
            for (i in 0 until W * H) { val v = (h[i] / (m[i] * 0.6f + noise)).coerceIn(-3f, 3f); h[i] = v; n += abs(v); c[i / W * BANDS / H][i % W] += v }
            n = n / (W * H) + 0.05f
        }
        fun rows(x0: Int, x1: Int) = FloatArray(H).also { for (y in 0 until H) { var s = 0f; for (x in x0 until x1) s += h[y * W + x]; it[y] = s } }
    }
    private var key: Pic? = null; private var last: Pic? = null; private var ky = 0.0; private var kp = 0.0; private var kx = 0f; private var kz = 0f; private var kr = 0f; private var vx = 0f; private var vz = 0f; private var blind = 0
    fun reset() { key = null; last = null; vx = 0f; vz = 0f; kx = 0f; kz = 0f; kr = 0f }

    /** Похожесть (−1…1) линии при сдвиге l: a[x + l] ~ b[x]. */
    private fun match(a: FloatArray, b: FloatArray, l: Int): Float { var ab = 0f; var aa = 1e-3f; var bb = 1e-3f; for (x in maxOf(0, -l) until minOf(b.size, a.size - l)) { val p = a[x + l]; val q = b[x]; ab += p * q; aa += p * p; bb += q * q }; return ab / sqrt(aa * bb) }
    private fun rowsBest(cur: Pic, old: Pic, l: Int, near: Float): Int { val m0 = maxOf(0, -l); val m1 = minOf(W, W - l); if (m1 - m0 < W / 3) return near.toInt(); val mid = (m0 + m1) / 2; val a = arrayOf(cur.rows(m0 + l, mid + l), cur.rows(mid + l, m1 + l)); val b = arrayOf(old.rows(m0, mid), old.rows(mid, m1)); var best = -9f; var bl = 0; for (z in -H * 4 / 10..H * 4 / 10) { val v = match(a[0], b[0], z) + match(a[1], b[1], z) - 0.004f * abs(z - near); if (v > best) { best = v; bl = z } }; return bl }
    /** Средняя разница при сдвиге (l, z) в долях размаха; большие отличия (прошёл человек) обрезаны. Чем меньше, тем лучше. */
    private fun cost(cur: Pic, old: Pic, l: Int, z: Int): Float { val cut = 3f * old.n; var s = 0f; var n = 0; var y = maxOf(0, -z); val y1 = minOf(H, H - z); val x0 = maxOf(0, -l); val x1 = minOf(W, W - l); if ((y1 - y) * (x1 - x0) < W * H / 5) return 9f; while (y < y1) { var x = x0 + (y and 1); while (x < x1) { val d = abs(cur.h[(y + z) * W + x + l] - old.h[y * W + x]); s += if (d < cut) d else cut; n++; x += 2 }; y++ }; return s / n / old.n + 0.0012f * (abs(l) + abs(z)) }
    private val res = FloatArray(4)
    /** Клетки 12×9 голосуют отдельно: где картинка не совпала (идёт человек, качается штора), там клетка не участвует. */
    private val tile = FloatArray(48)
    private fun vote(cur: Pic, old: Pic, tx: Float, tz: Float, tr: Float) { val e = FloatArray(48); val f = FloatArray(48); var y = 0; while (y < H) { val v = y - H / 2f; var x = y and 1; while (x < W) { val u = x - W / 2f; val i = Math.round(x + tx - tr * v); val j = Math.round(y + tz + tr * u); if (i in 0 until W && j in 0 until H) { val c = cur.h[j * W + i]; val o = old.h[y * W + x]; val t = y / 9 * 8 + x / 12; e[t] += abs(c - o); f[t] += abs(c) + abs(o) }; x += 2 }; y++ }; for (t in 0 until 48) tile[t] = if (f[t] < 1f) 0f else ((0.62f - e[t] / f[t]) / 0.22f).coerceIn(0.02f, 1f) }
    /** Сдвиг cur относительно old → res: по горизонтали, по вертикали, наклон, доверие. nx, nz, nr — где ждём. */
    private fun shift(cur: Pic, old: Pic, nx: Float, nz: Float, nr: Float) {
        // куда могли сдвинуться: по каждой полосе отдельно и по всем вместе, туда, где ждём, и на месте
        val r = W * 45 / 100; val list = LinkedHashSet<Int>(); list.add(Math.round(nx)); val sum = FloatArray(2 * r + 1); for (b in 0 until BANDS) { var m = -9f; var ml = 0; for (l in -r..r) { val v = match(cur.c[b], old.c[b], l); sum[l + r] += v; if (v > m) { m = v; ml = l } }; list.add(ml) }
        repeat(3) { var m = -9f; var ml = 0; for (i in sum.indices) if (sum[i] > m) { m = sum[i]; ml = i }; list.add(ml - r); for (i in maxOf(0, ml - 3)..minOf(2 * r, ml + 3)) sum[i] = -9f }; list.add(0)
        var best = 99f; var bl = 0; var bz = 0; fun tryAt(l: Int, z: Int) { val v = cost(cur, old, l, z); if (v < best) { best = v; bl = l; bz = z } }
        for (l in list) { tryAt(l, Math.round(nz)); tryAt(l, rowsBest(cur, old, l, nz)) }
        var go = true; var steps = 0; while (go && steps++ < 8) { val l = bl; val z = bz; val was = best; for (dz in -1..1) for (dl in -1..1) if (dl != 0 || dz != 0) tryAt(l + dl, z + dz); go = best < was }
        // доли точки и наклон: метод наименьших квадратов, где у непохожих точек (чужое движение) вес мал
        var tx = bl.toFloat(); var tz = bz.toFloat(); var tr = nr; var fit = 0f; val sg = 1.2f * old.n
        for (it in 0 until 7) { if (it % 2 == 0) vote(cur, old, tx, tz, tr); var a00 = 1e-3f; var a01 = 0f; var a02 = 0f; var a11 = 1e-3f; var a12 = 0f; var a22 = 1e-1f; var b0 = 0f; var b1 = 0f; var b2 = 0f; var w = 0f; var n = 1e-3f; var nn = 1e-3f
            for (y in 1 until H - 1) { val v = y - H / 2f; for (x in 1 until W - 1) { val u = x - W / 2f; val px = x + tx - tr * v; val py = y + tz + tr * u; val i = px.toInt(); val j = py.toInt(); if (px < 1 || py < 1 || i > W - 3 || j > H - 3) continue; val fx = px - i; val fy = py - j; val q = j * W + i; val h = cur.h
                val c = (h[q] * (1 - fx) + h[q + 1] * fx) * (1 - fy) + (h[q + W] * (1 - fx) + h[q + W + 1] * fx) * fy; val o = y * W + x; val gx = (old.h[o + 1] - old.h[o - 1]) * 0.5f; val gy = (old.h[o + W] - old.h[o - W]) * 0.5f; val e = c - old.h[o]; val k = e / sg; val tw = tile[y / 9 * 8 + x / 12]; val ww = tw / (1f + k * k); val gr = gy * u - gx * v
                a00 += ww * gx * gx; a01 += ww * gx * gy; a02 += ww * gx * gr; a11 += ww * gy * gy; a12 += ww * gy * gr; a22 += ww * gr * gr; b0 += ww * gx * e; b1 += ww * gy * e; b2 += ww * gr * e; val t2 = 0.3f + 0.7f * tw; w += t2 * c * old.h[o]; n += t2 * c * c; nn += t2 * old.h[o] * old.h[o] } }
            fit = w / sqrt(n * nn); val d = a00 * (a11 * a22 - a12 * a12) - a01 * (a01 * a22 - a12 * a02) + a02 * (a01 * a12 - a11 * a02); if (d < 1e-3f) break
            val sx = (b0 * (a11 * a22 - a12 * a12) - a01 * (b1 * a22 - a12 * b2) + a02 * (b1 * a12 - a11 * b2)) / d; val sy = (a00 * (b1 * a22 - a12 * b2) - b0 * (a01 * a22 - a12 * a02) + a02 * (a01 * b2 - b1 * a02)) / d; val sr = (a00 * (a11 * b2 - b1 * a12) - a01 * (a01 * b2 - b1 * a02) + b0 * (a01 * a12 - a11 * a02)) / d
            tx -= sx.coerceIn(-1f, 1f); tz -= sy.coerceIn(-1f, 1f); tr = (tr - sr.coerceIn(-0.03f, 0.03f)).coerceIn(-0.4f, 0.4f); if (abs(sx) + abs(sy) < 0.01f && abs(sr) < 0.0005f) break }
        if (abs(tx - bl) > 3f || abs(tz - bz) > 3f) { tx = bl.toFloat(); tz = bz.toFloat(); fit *= 0.7f }; res[0] = tx; res[1] = tz; res[2] = tr; res[3] = fit
    }
    /** Новый кадр: яркости W×H, строка за строкой, как на экране. Возвращает true, если поворот понят. */
    fun frame(g: FloatArray): Boolean {
        val p = Pic(g); val k = key; if (k == null) { key = p; last = p; ky = yaw; kp = pitch; kx = 0f; kz = 0f; kr = 0f; conf = 0f; return false }
        shift(p, k, kx + vx, kz + vz, kr); var ok = res[3] > 0.5f; var fresh = false
        if (!ok) { val c = res.copyOf(); shift(p, last!!, vx, vz, 0f); if (res[3] > 0.45f) { ok = true; fresh = true; ky = yaw; kp = pitch; key = last; kx = 0f; kz = 0f } else c.copyInto(res) }       // опорный кадр устарел: сравниваем с прошлым
        conf = res[3].coerceIn(0f, 1f); val x = res[0]; val z = res[1]
        if (ok) { vx = x - kx; vz = z - kz; kx = x; kz = z; kr = res[2]; yaw = ky - x * STEP; pitch = kp + z * STEP ; blind = 0 } else if (blind++ < 2) { yaw -= vx * STEP; pitch += vz * STEP } else { vx = 0f; vz = 0f }                 // смазанный кадр: ещё мгновение продолжаем тем же ходом
        if (!ok || abs(x) > W * 0.24f || abs(z) > H * 0.24f || conf < 0.62f && !fresh) { key = p; ky = yaw; kp = pitch; kx = 0f; kz = 0f; kr = 0f }
        last = p; return ok
    }
}

/** Оси экрана в мире (восток, север, верх): вправо, вверх, вперёд. Быстро ведёт камера, «верх» не даёт уплыть датчик наклона, стороны света — компас, если он есть. */
class EyePose {
    val r = doubleArrayOf(1.0, 0.0, 0.0); val u = doubleArrayOf(0.0, 0.0, 1.0); val f = doubleArrayOf(0.0, 1.0, 0.0)
    /** a — взгляд ушёл вправо, b — вверх, радианы. */
    fun turn(a: Double, b: Double) { val ca = cos(a); val sa = sin(a); for (i in 0..2) { val x = r[i]; val y = f[i]; r[i] = x * ca - y * sa; f[i] = y * ca + x * sa }; val cb = cos(b); val sb = sin(b); for (i in 0..2) { val x = f[i]; val y = u[i]; f[i] = x * cb + y * sb; u[i] = y * cb - x * sb } }
    /** Подтянуть «верх» к датчику наклона (up — верх мира в осях экрана); k — насколько сильно. Поворот по сторонам не меняется, только понемногу идёт к компасу head. */
    fun level(up: FloatArray, head: Double, k: Double) {
        val e = doubleArrayOf(r[2], u[2], f[2]); for (i in 0..2) e[i] += (up[i] - e[i]) * k; val l = sqrt(e[0] * e[0] + e[1] * e[1] + e[2] * e[2]); if (l < 1e-6) return; for (i in 0..2) e[i] /= l
        // смотрим почти отвесно — направление берём у верхнего края экрана
        var h = if (abs(f[2]) < 0.94) atan2(f[0], f[1]) else if (f[2] < 0) atan2(u[0], u[1]) else atan2(-u[0], -u[1]); if (!head.isNaN()) { val d = atan2(sin(head - h), cos(head - h)); h += d * (if (k >= 1 ) 1.0 else if (abs(d) > 0.9) 0.02 else 0.004) }
        val z = e[2].coerceIn(-0.999, 0.999); val c = sqrt(1 - z * z); val sh = sin(h); val ch = cos(h); val m = maxOf(1e-6, hypot(e[0], e[1])); val sn = e[0] / m; val cs = e[1] / m; val r0 = doubleArrayOf(ch, -sh, 0.0); val u0 = doubleArrayOf(-z * sh, -z * ch, c)
        f[0] = c * sh; f[1] = c * ch; f[2] = z; for (i in 0..2) { r[i] = r0[i] * cs + u0[i] * sn; u[i] = u0[i] * cs - r0[i] * sn }
    }
}
