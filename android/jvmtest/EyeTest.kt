package com.talkwifi
import kotlin.math.*
import java.util.Random
// Поворот по картинке: выдуманная комната, камера ходит по заданному пути, считаем, на сколько ошибся EyeTurn.   bash android/jvmtest/eye.sh
class Room(seed: Long, val soft: Int) { val w = 1440; val h = 720; val t = FloatArray(w * h)
    init { val r = Random(seed); fun box(x: Int, y: Int, a: Int, b: Int, v: Float) { for (j in y until min(h, y + b)) for (i in x until x + a) t[j * w + (i % w)] = v }
        for (j in 0 until h) for (i in 0 until w) t[j * w + i] = if (j < 250) 190f else if (j > 470) 90f else 150f; repeat(soft) { box(r.nextInt(w), 180 + r.nextInt(300), 8 + r.nextInt(90), 8 + r.nextInt(110), 40f + r.nextInt(200)) } }
    fun see(yaw: Double, pitch: Double): Float { val x = ((yaw / (2 * PI) % 1 + 1) % 1 * w).let { it }; val y = ((0.5 - pitch / PI) * h).coerceIn(0.0, h - 1.001); val i = x.toInt() % w; val j = y.toInt(); val a = (x - x.toInt()).toFloat(); val b = (y - j).toFloat(); val i2 = (i + 1) % w; val j2 = min(h - 1, j + 1); return (t[j * w + i] * (1 - a) + t[j * w + i2] * a) * (1 - b) + (t[j2 * w + i] * (1 - a) + t[j2 * w + i2] * a) * b } }
fun shotOf(m: Room, yaw: Double, pitch: Double, roll: Double, light: Float, noise: Float, r: Random, person: Double?): FloatArray { val f = EyeTurn.W / 2 / tan(33 * PI / 180); val g = FloatArray(EyeTurn.W * EyeTurn.H)
    for (y in 0 until EyeTurn.H) for (x in 0 until EyeTurn.W) { val a = EyeTurn.at(x, EyeTurn.W) * EyeTurn.W / 2 / f; val b = -EyeTurn.at(y, EyeTurn.H) * EyeTurn.W / 2 / f; val c = cos(roll); val s = sin(roll); val rx = a * c - b * s; val ry = a * s + b * c
        val vz = ry * cos(pitch) + sin(pitch); val vf = cos(pitch) - ry * sin(pitch); val yw = yaw + atan2(rx, vf); val pt = atan2(vz, hypot(rx, vf)); var v = m.see(yw, pt); if (person != null) { val d = atan2(sin(yw - person), cos(yw - person)); if (abs(d) < 0.13 && pt < 0.12) v = 80f + 14 * sin(pt * 40).toFloat() }; g[y * EyeTurn.W + x] = v * light + (r.nextGaussian() * noise).toFloat() }
    return g }
fun main() { var bad = 0; val deg = 180 / PI
    fun run(name: String, soft: Int, fps: Double, noise: Float, limit: Double, person: Boolean = false, path: (Double) -> DoubleArray) { var worst = 0.0; var end = 0.0; var lost = 0; var n = 0; var ns = 0L
        for (seed in 1L..4L) { val m = Room(seed, soft); val r = Random(seed); val e = EyeTurn(); var was = 0.0; val p0 = path(0.0); var t = 0.0; while (t < 20) { val p = path(t); val g = shotOf(m, p[0], p[1], p.getOrElse(2) { 0.0 }, (1 + 0.25 * sin(t * 0.7)).toFloat(), noise, r, if (person) 0.3 * sin(t) else null); val a = System.nanoTime(); if (!e.frame(g) && n > 0) lost++; ns += System.nanoTime() - a; n++; val d = abs(e.yaw - (p[0] - p0[0])) * deg; if (System.getenv("DBG") != null && abs(d - was) > 1.0) println("   $name seed $seed t %.2f прыжок %.1f доверие %.2f".format(t, d - was, e.conf)); was = d; worst = max(worst, d); end = max(end, d.let { if (t > 19.9) it else 0.0 }); t += 1 / fps } }
        val ok = worst < limit; if (!ok) bad++; println("%s %-34s наибольшая ошибка %.1f°, в конце %.1f°, потеряно кадров %d из %d, %.2f мс на кадр".format(if (ok) "OK " else "ПЛОХО", name, worst, end, lost, n, ns / 1e6 / n)) }
    run("стоит, рука дрожит", 60, 30.0, 2f, 1.0) { t -> doubleArrayOf(0.01 * sin(t * 9), 0.01 * sin(t * 7), 0.01 * sin(t * 5)) }
    run("смотрит влево и вправо", 60, 30.0, 2f, 4.0) { t -> doubleArrayOf(0.9 * sin(t * 0.9), 0.1 * sin(t * 0.7), 0.04 * sin(t)) }
    run("быстрые повороты, 20 кадров", 60, 20.0, 2f, 8.0) { t -> doubleArrayOf(1.4 * sin(t * 1.6), 0.15 * sin(t * 1.1), 0.05 * sin(t)) }
    run("полный круг, 15 кадров", 60, 15.0, 2f, 12.0) { t -> doubleArrayOf(t * 2 * PI / 10, 0.05 * sin(t)) }
    run("в кадре ходит человек", 60, 25.0, 2f, 40.0, true) { t -> doubleArrayOf(0.5 * sin(t * 0.7), 0.05 * sin(t)) }
    run("полупустая комната, шум", 25, 25.0, 5f, 32.0) { t -> doubleArrayOf(0.7 * sin(t * 0.8), 0.08 * sin(t)) }
    // камера вместе с датчиком наклона: противник не должен ездить по экрану, даже когда телефон наклонён и завален набок
    var slip = 0.0; for (seed in 1L..4L) { val m = Room(seed, 60); val r = Random(seed); val e = EyeTurn(); val q = EyePose(); var ey = 0.0; var ep = 0.0; val lag = FloatArray(3); var t = 0.0; var first = true; var y0 = 0.0
        while (t < 20) { val p = doubleArrayOf(0.8 * sin(t * 0.9), -0.25 + 0.2 * sin(t * 0.7), 0.12 * sin(t * 0.8)); val g = shotOf(m, p[0], p[1], p[2], 1f, 2f, r, null); val real = floatArrayOf((cos(p[1]) * sin(p[2])).toFloat(), (cos(p[1]) * cos(p[2])).toFloat(), sin(p[1]).toFloat()); for (i in 0..2) lag[i] = if (first) real[i] else lag[i] + (real[i] + r.nextGaussian().toFloat() * 0.03f - lag[i]) * 0.25f
            e.frame(g); q.turn(e.yaw - ey, e.pitch - ep); ey = e.yaw; ep = e.pitch; q.level(lag, Double.NaN, if (first) 1.0 else 0.05); if (first) { y0 = p[0]; first = false }
            if (t > 1) { val ty = atan2(q.f[0], q.f[1]) - (p[0] - y0); val tp = asin(q.f[2]) - p[1]; slip = max(slip, hypot(ty, tp) * deg) }; t += 1 / 25.0 } }
    println("%s камера и датчик наклона: противник сместился не больше чем на %.1f°".format(if (slip < 7) "OK " else "ПЛОХО", slip)); if (slip >= 7) bad++
    if (bad > 0) { println("ОШИБКА: $bad"); kotlin.system.exitProcess(1) }; println("ПОВОРОТ ПО КАМЕРЕ: ВСЁ ПРОВЕРЕНО") }
