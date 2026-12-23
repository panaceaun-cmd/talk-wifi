package com.talkwifi

/**
 * Качество видео: начинаем с лучшего, что даёт камера при 30 кадрах; не хватает связи или мощности — уменьшаем картинку, пока снова не станет 30.
 * Соответствует vq.js. Проверки раз в 2 секунды.
 */
class SendQ {
    companion object {
        val H = intArrayOf(2160, 1440, 1080, 720, 540, 360, 270, 180)
        val RATE = intArrayOf(18_000_000, 11_000_000, 7_000_000, 3_500_000, 2_000_000, 1_000_000, 500_000, 250_000)      // предел потока, бит/с
    }
    data class Set(val height: Int, val scale: Double, val rate: Int)
    private class Wait { var n = 0; var t = 0 }
    private class Probe(val from: Int, val src: Double) { var n = 0 }
    var lvl = -1; private set
    private var low = 0; private var good = 0; private var age = 0; private var now = 0; private var up = false; private var dark = false; private var base = 0.0; private var pr: Probe? = null
    private val wait = HashMap<Int, Wait>()
    /** src — кадров даёт камера, out — уходит от нас, rx — видит собеседник (null — не жалуется), h — высота картинки камеры. Возвращает новые настройки или null. */
    fun tick(src: Double, out: Double, rx: Double?, h: Int, peers: Int = 1, relay: Boolean = false): Set? {
        if (h <= 0) return null; now += 2; age += 2; val last = H.size - 1; val old = lvl
        val cap = minOf(h, if (relay) 720 else 9999, if (peers > 2) 720 else if (peers > 1) 1080 else 9999); val top = H.indexOfFirst { it <= cap }.let { if (it < 0) last else it }      // нескольким собеседникам и через ретранслятор — скромнее
        if (lvl < top) { lvl = top; age = 0; up = false }
        if (src >= 27) { dark = false; pr = null }
        if (lvl == old && age > 4) {
            // Камера даёт меньше 30: либо телефон не успевает (тогда поможет картинка меньше), либо просто темно (dark: не поможет, и портить её незачем).
            if (dark && !up) base = src
            val want = if (src > 0 && dark) 0.9 * (if (up) maxOf(src, base) else src) else 27.0; val eff = minOf(out, if (src > 0) src else 99.0, rx ?: 99.0)
            if (eff < want) {
                good = 0
                if (++low >= (if (up || eff < want / 3) 1 else 2)) {
                    val sag = src > 0 && src < 27 && !dark; if (sag && (pr == null || src >= maxOf(pr!!.src * 1.3, pr!!.src + 4))) pr = Probe(lvl, src)
                    if (sag && (pr!!.n >= 2 || lvl == last)) { dark = true; base = src; lvl = pr!!.from; pr = null; low = 0; age = 0 }       // дважды уменьшили, а камере всё равно: темно
                    else if (lvl < last) { val w = wait.getOrPut(lvl) { Wait() }; w.n++; w.t = now + minOf(300, 20 shl minOf(w.n - 1, 5)); pr?.let { it.n++ }; lvl = minOf(last, lvl + (if (eff < want / 3) 3 else if (eff < want / 2) 2 else 1)) }
                    up = false
                }
            } else { low = 0; good += 2; val w = wait[lvl - 1]; if (good >= 12) { up = lvl > top && (w == null || now >= w.t); if (up) lvl-- } }      // стало лучше — осторожно пробуем выше
        }
        if (lvl == old) return null; low = 0; good = 0; age = 0
        val to = if (lvl == top) cap else H[lvl]                 // у камеры 480 строк не превращаем их зря в 360
        return Set(to, maxOf(1.0, h.toDouble() / to), minOf(RATE[lvl], if (relay) 2_500_000 else Int.MAX_VALUE))
    }
}
/** Камера сама не даёт 30 кадров: пробуем её размер поменьше; не помогло (просто темно) — возвращаем лучший. */
class CamQ(private val best: Int) {
    private val next = ArrayDeque(listOf(1080, 720).filter { it < best }); private var low = 0; private var done = false
    /** Новая высота картинки камеры или 0. */
    fun tick(src: Double): Int { if (done || src <= 0) return 0; if (src >= 27) { low = 0; return 0 }; if (++low < (if (src < 10) 2 else 4)) return 0; low = 0; if (next.isNotEmpty()) return next.removeFirst(); done = true; return best }
}
