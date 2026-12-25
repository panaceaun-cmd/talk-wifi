package com.talkwifi

/**
 * Качество видео: чёткая картинка важнее ровно 30 кадров. Размер уменьшаем, только когда не справляется связь или сам телефон; если камера даёт мало кадров
 * (вечером, в тёмной комнате), размер не трогаем: меньше картинка света не прибавит. Соответствует vq.js. Проверки раз в 2 секунды.
 */
class SendQ {
    companion object {
        val H = intArrayOf(1080, 720, 540, 360, 270, 180)
        val RATE = intArrayOf(8_000_000, 4_500_000, 2_500_000, 1_200_000, 500_000, 250_000)      // предел потока, бит/с
        val MIN = intArrayOf(2_000_000, 1_000_000, 550_000, 280_000, 140_000, 0)                 // сколько нужно, чтобы картинка оставалась чёткой
        const val FLOOR = 3                                                                      // слабый телефон: не мельче 360
    }
    data class Set(val height: Int, val scale: Double, val rate: Int)
    private class Wait { var n = 0; var t = 0 }
    var lvl = -1; private set
    private var low = 0; private var good = 0; private var age = 0; private var now = 0; private var up = false
    private val wait = HashMap<Int, Wait>()
    /** scr — это экран: мелкий текст важнее плавности, а неподвижный экран кадров не даёт. src — кадров даёт камера, out — уходит от нас, rx — видит собеседник (null — не жалуется), h — высота картинки камеры, net — кодировщику не хватает связи, bw — её оценка, бит/с, enc — мс на кадр. */
    fun tick(src: Double, out: Double, rx: Double?, h: Int, peers: Int = 1, net: Boolean = false, bw: Double? = null, enc: Double = 0.0, scr: Boolean = false): Set? {
        if (h <= 0) return null; now += 2; age += 2; val last = H.size - 1; val old = lvl
        val cap = minOf(h, if (scr) 1600 else if (peers > 2) 720 else 1080); val top = H.indexOfFirst { it <= cap }.let { if (it < 0) last else it }      // нескольким собеседникам — скромнее
        if (lvl < top) { lvl = top; age = 0; up = false }
        if (lvl == old && age > 4) {
            val cam = if (src > 0) minOf(src, 30.0) else 30.0; val thin = net && ((bw != null && bw < MIN[lvl]) || (!scr && out < 0.8 * cam)); val lost = !scr && rx != null && out > 0 && rx < 0.7 * minOf(out, cam)
            val slow = !net && (if (scr) src > 5 && out < 0.4 * src else (out < 0.8 * cam || (enc > 60 && src > 0 && src < 22))) && lvl < FLOOR
            if (thin || lost || slow) {
                good = 0
                if (++low >= (if (up || (!scr && out < cam / 3)) 1 else 2) && lvl < last) {
                    val w = wait.getOrPut(lvl) { Wait() }; w.n++; w.t = now + minOf(120, 15 shl minOf(w.n - 1, 5))
                    var to = lvl + (if (!scr && out < cam / 3 && lvl + 2 <= (if (slow) FLOOR else last)) 2 else 1); if (thin && bw != null) to = maxOf(to, MIN.indexOfFirst { it <= bw * 0.9 }.let { if (it < 0) last else it })
                    lvl = minOf(last, to); up = false
                }
            } else { low = 0; good += 2; val w = wait[lvl - 1]; if (good >= 8) { up = lvl > top && (w == null || now >= w.t) && (bw == null || bw >= MIN[lvl - 1] * (if (good >= 14) 0.85 else 1.2)); if (up) lvl-- } }      // стало лучше — пробуем выше
        }
        if (lvl == old) return null; low = 0; good = 0; age = 0
        val to = if (lvl == top) cap else H[lvl]                 // у камеры 480 строк не превращаем их зря в 360
        return Set(to, maxOf(1.0, h.toDouble() / to), RATE[lvl])
    }
}
/** Камера еле тянет свой размер: один раз пробуем 720. Помогло — оставляем, нет (просто темно) — возвращаем лучший и больше не трогаем. */
class CamQ(private val best: Int) {
    private var low = 0; private var was = 0.0; private var n = 0; private var done = best <= 720
    /** Новая высота картинки камеры или 0. */
    fun tick(src: Double): Int {
        if (done || src <= 0) return 0
        if (was > 0) { if (++n < 4) return 0; done = true; return if (src >= maxOf(20.0, was * 1.4)) 0 else best }
        if (src >= 12) { low = 0; return 0 }; if (++low < 4) return 0; was = src; return 720
    }
}
