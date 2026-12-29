package com.talkwifi

import android.content.Context
import android.graphics.Bitmap
import org.json.JSONArray
import org.tensorflow.lite.Interpreter
import java.nio.ByteBuffer
import java.nio.ByteOrder

/**
 * Поиск людей на кадре камеры игры силами самой программы: нейросеть SSD MobileNet V2 (Google, лицензия Apache 2.0, файл assets/duel/person.bin) на процессоре телефона.
 * На старых телефонах то же самое внутри страницы занимало секунды. Кадры никуда не передаются и не сохраняются.
 */
object Finder {
    private const val N = 300
    /** 0 — загружается, больше нуля — готово и столько миллисекунд занимает один кадр, −1 — не запустилась (тогда люди ищутся прежним способом, в странице). */
    @Volatile var ms = 0; private set
    private var net: Interpreter? = null; private var busy = false
    private val input = ByteBuffer.allocateDirect(N * N * 3).order(ByteOrder.nativeOrder()); private val px = IntArray(N * N); private val raw = ByteArray(N * N * 3)
    private val score = Array(1) { FloatArray(20) }; private val box = Array(1) { Array(20) { FloatArray(4) } }; private val count = FloatArray(1); private val kind = Array(1) { FloatArray(20) }
    private val out = mapOf<Int, Any>(0 to score, 1 to box, 2 to count, 3 to kind)

    fun start(c: Context) { synchronized(this) { if (busy || ms > 0) return; busy = true; ms = 0 }
        Thread({ ms = try {
            val b = c.assets.open("duel/person.bin").use { it.readBytes() }; val m = ByteBuffer.allocateDirect(b.size).order(ByteOrder.nativeOrder()).apply { put(b); rewind() }
            val cores = Runtime.getRuntime().availableProcessors(); val i = Interpreter(m, Interpreter.Options().setNumThreads(if (cores >= 6) 4 else if (cores >= 4) 2 else 1)); net = i
            val e = Bitmap.createBitmap(N, N, Bitmap.Config.ARGB_8888); repeat(2) { find(e) }; val t = System.nanoTime(); repeat(3) { find(e) }; e.recycle(); maxOf(1, ((System.nanoTime() - t) / 3_000_000).toInt())
        } catch (e: Throwable) { android.util.Log.w("talkwifi", "поиск людей: $e"); -1 }; busy = false; android.util.Log.i("talkwifi", "поиск людей: $ms мс") }, "finder").start() }

    /** Люди на квадрате 300×300: [[x, y, ширина, высота], …] в долях стороны. Не из главного потока. */
    @Synchronized fun find(b: Bitmap): String {
        val n = net ?: throw IllegalStateException("не готово"); b.getPixels(px, 0, N, 0, 0, N, N); var j = 0; for (p in px) { raw[j++] = (p shr 16).toByte(); raw[j++] = (p shr 8).toByte(); raw[j++] = p.toByte() }
        input.rewind(); input.put(raw); input.rewind(); n.runForMultipleInputsOutputs(arrayOf<Any>(input), out); val a = JSONArray()
        for (i in 0 until minOf(20, count[0].toInt())) if (kind[0][i].toInt() == 0 && score[0][i] >= 0.42f) { val q = box[0][i]; val y0 = q[0].coerceIn(0f, 1f); val x0 = q[1].coerceIn(0f, 1f); val y1 = q[2].coerceIn(0f, 1f); val x1 = q[3].coerceIn(0f, 1f); if (x1 - x0 > 0.02f && y1 - y0 > 0.04f) a.put(JSONArray(listOf(x0, y0, x1 - x0, y1 - y0).map { Math.round(it * 1000) / 1000.0 })) }
        return a.toString()
    }
}
