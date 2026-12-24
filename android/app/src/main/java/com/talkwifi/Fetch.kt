package com.talkwifi

import org.json.JSONObject
import java.io.File
import java.io.IOException
import java.io.RandomAccessFile
import java.net.HttpURLConnection
import java.net.URL
import java.security.MessageDigest
import java.util.BitSet
import java.util.concurrent.atomic.AtomicLong

/**
 * Закачка обновления на медленной и рвущейся связи:
 * — файл качается кусками в несколько соединений; готовые куски записаны, поэтому после обрыва, выхода или перезагрузки продолжаем с того же места;
 * — APK — это архив: части, которые не изменились (библиотеки, картинки), берём из уже установленного приложения, из сети — только новое;
 * — в конце сверяется контрольная сумма всего файла.
 */
class Fetch(private val dir: File, private val url: String, private val sha: String?, private val installed: File?, private val hostOk: (URL) -> Boolean,
            private val note: (done: Long, total: Long, waiting: Boolean) -> Unit) {
    companion object { const val PART = 128 * 1024; private const val RUN = 8; private const val WORKERS = 3; var GIVEUP = 30 * 60 * 1000L; var READ = 15000 }
    private val part = File(dir, "app.part"); private val meta = File(dir, "app.json")
    private var size = 0L; private var skip = 0L; private lateinit var have: BitSet; private lateinit var busy: BitSet
    private val got = AtomicLong(); @Volatile private var lastByte = System.currentTimeMillis(); @Volatile private var direct: String? = null; @Volatile private var fatal: Exception? = null; private var saidAt = 0L
    val fetched get() = got.get()                                // сколько байт на самом деле пришло из сети
    val reused get() = skip
    private fun count() = ((size + PART - 1) / PART).toInt()
    private fun len(i: Int) = minOf(PART.toLong(), size - i.toLong() * PART)

    private class Gone(m: String) : IOException(m)
    /** Блокирующий вызов. Возвращает готовый проверенный файл. */
    fun run(): File {
        dir.mkdirs(); val out = File(dir, "TalkWifi.apk"); if (sha != null && out.exists() && sum(out).equals(sha, true)) return out      // уже скачан, установку просто отложили
        dir.listFiles()?.forEach { if (it != part && it != meta) it.delete() }
        size = remoteSize(); var reuse = sha != null && installed != null
        repeat(2) {
            if (!load()) { wipe(); have = BitSet(); skip = 0; if (dir.usableSpace in 1 until size + 20_000_000) throw IOException("нет места в памяти телефона"); RandomAccessFile(part, "rw").use { f -> f.setLength(size) }; save() }
            busy = BitSet(); if (reuse && skip == 0L) try { fromInstalled() } catch (e: IOException) { throw e } catch (e: Exception) { /* другой вид архива — качаем целиком */ }
            say(false); pull((0 until count()).toList())
            if (sha == null || sum(part).equals(sha, true)) { if (!part.renameTo(out)) throw IOException("rename"); meta.delete(); return out }
            wipe(); reuse = false                                // не сошлось: один раз заново, целиком из сети
        }
        throw SecurityException("sha256")
    }
    private fun wipe() { part.delete(); meta.delete() }
    private fun load(): Boolean = try {
        val j = JSONObject(meta.readText()); val ok = j.getString("u") == url && j.getLong("s") == size && j.getString("h") == (sha ?: "") && part.length() == size
        if (ok) { skip = j.getLong("k"); have = BitSet().apply { j.getString("d").forEachIndexed { i, c -> if (c == '1') set(i) } } }; ok
    } catch (e: Exception) { false }
    @Synchronized private fun save() {
        val t = File(dir, "app.json.new"); t.writeText(JSONObject().put("u", url).put("s", size).put("h", sha ?: "").put("k", skip).put("d", String(CharArray(count()) { if (have[it]) '1' else '0' })).toString()); t.renameTo(meta)
    }
    private fun sum(f: File): String { val md = MessageDigest.getInstance("SHA-256"); f.inputStream().use { s -> val b = ByteArray(65536); while (true) { val k = s.read(b); if (k < 0) break; md.update(b, 0, k) } }; return md.digest().joinToString("") { "%02x".format(it) } }

    // ---- сеть ----
    private fun open(from: Long, to: Long): HttpURLConnection {
        val c = URL(direct ?: url).openConnection() as HttpURLConnection
        c.connectTimeout = 12000; c.readTimeout = READ; c.setRequestProperty("User-Agent", "TalkWifi-updater"); c.setRequestProperty("Accept-Encoding", "identity"); c.setRequestProperty("Range", "bytes=$from-$to")
        try {
            val code = c.responseCode
            if (code in 400..499 && direct != null) { direct = null; throw IOException("HTTP $code") }        // временная ссылка на хранилище устарела — попросим новую
            if (code == 404) throw Gone("HTTP 404"); if (code != 206 && code != 200) throw IOException("HTTP $code")
            if (!hostOk(c.url)) throw SecurityException("host"); if (code == 206) direct = c.url.toString(); return c
        } catch (e: Exception) { c.disconnect(); throw e }
    }
    private fun remoteSize(): Long {
        val t = System.currentTimeMillis()
        while (true) try {
            val c = open(0, 0); try { val n = if (c.responseCode == 206) c.getHeaderField("Content-Range").substringAfter('/').toLong() else c.contentLengthLong; if (n <= 0 || n > 500_000_000) throw IOException("size"); return n } finally { c.disconnect() }
        } catch (e: Gone) { throw e } catch (e: IOException) { if (System.currentTimeMillis() - t > 60000) throw e; note(0, 0, true); Thread.sleep(3000) }
    }
    /** Следующие подряд идущие недостающие куски; null — всё разобрано. */
    @Synchronized private fun take(want: List<Int>): IntRange? {
        val a = want.firstOrNull { !have[it] && !busy[it] } ?: return null; var b = a; val s = want.toHashSet()
        while (b + 1 - a < RUN && b + 1 in s && !have[b + 1] && !busy[b + 1]) b++
        for (i in a..b) busy.set(i); return a..b
    }
    @Synchronized private fun free(r: IntRange) { for (i in r) busy.clear(i) }
    @Synchronized private fun mark(i: Int) { have.set(i); save() }
    @Synchronized private fun left(want: List<Int>) = want.any { !have[it] }
    private fun pull(want: List<Int>) {
        lastByte = System.currentTimeMillis(); fatal = null
        val l = (1..WORKERS).map { Thread { worker(want) }.apply { isDaemon = true; start() } }
        while (l.any { it.isAlive }) { Thread.sleep(200); say(System.currentTimeMillis() - lastByte > 6000) }
        fatal?.let { throw it }; if (left(want)) throw IOException("нет связи")
    }
    private fun worker(want: List<Int>) {
        var bad = 0
        while (fatal == null && left(want)) {
            val r = take(want); if (r == null) { Thread.sleep(200); continue }                     // остальное качают соседние потоки; если у них сорвётся — возьмём
            try { part(r); bad = 0 }
            catch (e: SecurityException) { fatal = e } catch (e: Gone) { fatal = e }
            catch (e: Exception) { if (System.currentTimeMillis() - lastByte > GIVEUP) fatal = IOException("нет связи"); free(r); Thread.sleep(minOf(10000L, 500L shl minOf(bad++, 5))) }
            finally { free(r) }
        }
    }
    private fun part(r: IntRange) {
        val from = r.first.toLong() * PART; val to = r.last.toLong() * PART + len(r.last) - 1; val c = open(from, to)
        try {
            c.inputStream.use { s ->
                if (c.responseCode == 200) { var n = from; while (n > 0) { val k = s.skip(n); if (k <= 0) { if (s.read() < 0) throw IOException("eof"); n-- } else n -= k } }      // сервер не умеет куски
                RandomAccessFile(part, "rw").use { f ->
                    val b = ByteArray(16384); for (i in r) {
                        f.seek(i.toLong() * PART); var n = len(i)
                        while (n > 0) { val k = s.read(b, 0, minOf(b.size.toLong(), n).toInt()); if (k < 0) throw IOException("eof"); f.write(b, 0, k); n -= k; got.addAndGet(k.toLong()); lastByte = System.currentTimeMillis() }
                        mark(i)
                    }
                }
            }
        } finally { if (c.responseCode == 200) c.disconnect() }
    }
    private fun say(waiting: Boolean) { val t = System.currentTimeMillis(); if (t - saidAt < 300) return; saidAt = t; val d = synchronized(this) { (0 until count()).filter { have[it] }.sumOf { len(it) } }; note(maxOf(0, d - skip), size - skip, waiting) }

    // ---- неизменившиеся части из установленного приложения ----
    private class Entry(val name: String, val crc: Long, val csize: Long, val usize: Long, val method: Int, val off: Long)
    private fun central(f: RandomAccessFile, need: (Long, Long) -> Unit): List<Entry> {
        val n = f.length(); val tail = minOf(n, 66000L); need(n - tail, n); val t = ByteArray(tail.toInt()); f.seek(n - tail); f.readFully(t)
        fun u2(b: ByteArray, i: Int) = (b[i].toInt() and 255) or ((b[i + 1].toInt() and 255) shl 8)
        fun u4(b: ByteArray, i: Int) = (u2(b, i).toLong()) or (u2(b, i + 2).toLong() shl 16)
        val e = (t.size - 22 downTo 0).first { u4(t, it) == 0x06054b50L }; val cs = u4(t, e + 12); val co = u4(t, e + 16); require(co + cs <= n && cs < 5_000_000)
        need(co, co + cs); val c = ByteArray(cs.toInt()); f.seek(co); f.readFully(c); val out = ArrayList<Entry>(); var i = 0
        while (i + 46 <= c.size && u4(c, i) == 0x02014b50L) {
            val nl = u2(c, i + 28); out.add(Entry(String(c, i + 46, nl), u4(c, i + 16), u4(c, i + 20), u4(c, i + 24), u2(c, i + 10), u4(c, i + 42))); i += 46 + nl + u2(c, i + 30) + u2(c, i + 32)
        }
        return out.sortedBy { it.off }
    }
    private fun fromInstalled() {
        val src = installed ?: return
        RandomAccessFile(src, "r").use { old -> RandomAccessFile(part, "rw").use { f ->
            val mine = central(old) { _, _ -> }.associateBy { it.name }
            val new = central(f) { a, b -> pull(((a / PART).toInt()..((b - 1) / PART).toInt()).toList()) }
            val fresh = BitSet(); val buf = ByteArray(65536)
            for (k in 0 until new.size - 1) {
                val e = new[k]; val o = mine[e.name] ?: continue
                if (e.csize < 2L * PART || o.crc != e.crc || o.csize != e.csize || o.usize != e.usize || o.method != e.method) continue
                val to = new[k + 1].off; val at = to - e.csize; if (at < e.off + 30) continue           // данные стоят вплотную перед следующей записью
                old.seek(o.off + 26); val h = ByteArray(4); old.readFully(h); val from = o.off + 30 + ((h[0].toInt() and 255) or ((h[1].toInt() and 255) shl 8)) + ((h[2].toInt() and 255) or ((h[3].toInt() and 255) shl 8))
                old.seek(from); f.seek(at); var n = e.csize; while (n > 0) { val x = old.read(buf, 0, minOf(buf.size.toLong(), n).toInt()); if (x < 0) throw IllegalStateException(); f.write(buf, 0, x); n -= x }
                for (i in ((at + PART - 1) / PART).toInt() until (to / PART).toInt()) if (!have[i]) fresh.set(i)
            }
            // края больших частей перезаписаны теми же байтами, что придут из сети; уже скачанные куски не портим: байты те же, итог проверит контрольная сумма
            synchronized(this) { skip = fresh.cardinality().toLong() * PART; have.or(fresh); save() }
        } }
    }
}
