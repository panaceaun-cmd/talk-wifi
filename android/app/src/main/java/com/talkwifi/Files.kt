package com.talkwifi

import android.content.ContentValues
import android.content.Context
import android.content.Intent
import android.net.Uri
import android.os.Build
import android.os.Environment
import android.os.Handler
import android.provider.MediaStore
import android.provider.OpenableColumns
import android.util.Base64
import org.json.JSONArray
import org.json.JSONObject
import java.io.File
import java.io.InputStream
import java.io.RandomAccessFile
import java.security.SecureRandom

/** Одна передача файла: для экрана и для докачки после перезапуска. */
class Xfer(val f: String, val addr: String, val name: String, val size: Long, val mine: Boolean, val uri: String, val t: Long, val mt: Long = 0, val vm: JSONObject? = null) {      // vm — это голосовое сообщение
    @Volatile var pos = 0L                 // приём: записано байт; отправка: подтверждено получателем
    @Volatile var ok = !mine               // получатель согласился
    @Volatile var st = "wait"              // go — идёт, wait — ждём связь, ask — ждём согласия, big — ждём прямого пути
    var last = 0L; var asked = 0L; var fin = 0L; var way: String? = null; var sentAck = 0L; var ackT: Runnable? = null; var raf: RandomAccessFile? = null
    val key get() = "$addr|$f"
    private var mt0 = 0L; private var mn = 0L; private var mv = 0.0
    /** Замер скорости; true — пора обновить экран (дважды в секунду: у большого файла процент меняется редко, а мегабайты бегут). */
    fun meter(): Boolean { val t = System.currentTimeMillis(); if (mt0 == 0L || t - mt0 > 4000 || pos < mn) { mt0 = t; mn = pos; mv = 0.0; return true }
        if (t - mt0 < 500) return false; val v = (pos - mn) * 1000.0 / (t - mt0); mv = if (mv > 0) mv * 0.7 + v * 0.3 else v; mt0 = t; mn = pos; return true }
    /** Байт в секунду; 0 — неизвестно или стоит. */
    val bps: Long get() = if (st == "go" && System.currentTimeMillis() - mt0 < 4000) mv.toLong() else 0L
}

/**
 * Передача файлов: только после согласия получателя, зашифрованными кусками, с докачкой после любого обрыва и перезапуска. Соответствует files.js.
 * Ведёт получатель: он помнит, сколько уже записано, и просит продолжить с этого места (fy {f,o}). Отправитель шлёт куски fc {f,o,d}.
 * Всё, кроме чтения файла при отправке, происходит в главном потоке.
 */
class Files(private val ctx: Context, private val main: Handler, private val host: Host) {
    interface Host {
        fun send(a: String, j: JSONObject): Boolean
        fun sure(a: String, j: JSONObject)                       // с доставкой «на потом»
        fun way(a: String, voice: Boolean): String?              // lan | pipe | hop | null; только в главном потоке
        fun voice(ev: String, x: Xfer, uri: String)              // голосовое: in — пришло, ok — дошло, fail — не дошло
        fun chunk(a: String, way: String, j: JSONObject): Boolean   // кусок файла: вызывается из потока отправки
        fun note(a: String, text: String, mine: Boolean, uri: String = "")
        fun changed(save: Boolean)
    }
    companion object {
        const val MAX = 4L * 1024 * 1024 * 1024; const val SLOW_MAX = 25L * 1024 * 1024; const val MONTH = 30L * 24 * 3600 * 1000
        var ASK = 5000L
        /** Путь → размер куска, сколько байт может быть «в дороге», сколько кусков подряд, пауза. wan — через общедоступный узел: бережно. */
        private val WAY = mapOf("lan" to longArrayOf(16384, 2L shl 20, 4, 10), "pipe" to longArrayOf(16384, 1L shl 20, 4, 10), "hop" to longArrayOf(8192, 65536, 1, 40))      // hop — по цепочке устройств, только голосовые
    }
    val outs = LinkedHashMap<String, Xfer>(); val ins = LinkedHashMap<String, Xfer>(); private val done = LinkedHashSet<String>()
    private class Job(@Volatile var off: Long) { @Volatile var tick = System.currentTimeMillis() }
    private val ways = java.util.concurrent.ConcurrentHashMap<String, String>()        // путь к каждому получателю: для потоков отправки
    private fun look(x: Xfer) { val w = host.way(x.addr, x.vm != null); if (w == null) ways.remove(x.key) else ways[x.key] = w }
    private val jobs = java.util.concurrent.ConcurrentHashMap<String, Job>()
    private fun now() = System.currentTimeMillis()
    private fun say(x: Xfer, text: String, ev: String = "", uri: String = "") { if (x.vm == null) host.note(x.addr, text, x.mine, uri) else if (ev.isNotEmpty()) host.voice(ev, x, uri) }
    private fun dir() = File(ctx.filesDir, "parts").apply { mkdirs() }
    private fun part(x: Xfer) = File(dir(), x.addr.take(16) + "_" + x.f)
    fun list(): List<Xfer> = outs.values.toList() + ins.values.toList()
    fun pct(x: Xfer) = minOf(99, (x.pos * 100 / x.size).toInt())
    fun st(x: Xfer) = if (x.mine && !x.ok) "ask" else x.st

    fun save(): JSONObject = JSONObject().put("x", JSONArray(list().map { JSONObject().put("f", it.f).put("a", it.addr).put("n", it.name).put("s", it.size).put("m", it.mine).put("u", it.uri).put("t", it.t).put("k", it.ok).put("z", it.mt).apply { it.vm?.let { v -> put("v", v) } } })).put("d", JSONArray(done.toList().takeLast(300)))
    fun load(o: JSONObject?) {
        o?.optJSONArray("d")?.let { d -> for (i in 0 until d.length()) done.add(d.getString(i)) }
        o?.optJSONArray("x")?.let { a -> for (i in 0 until a.length()) { val j = a.getJSONObject(i)
            val x = Xfer(j.getString("f"), j.getString("a"), j.getString("n"), j.getLong("s"), j.getBoolean("m"), j.optString("u"), j.getLong("t"), j.optLong("z"), j.optJSONObject("v")); x.ok = j.optBoolean("k")
            if (now() - x.t > MONTH) { if (!x.mine) part(x).delete(); continue }
            if (x.mine) outs[x.key] = x else {                  // телефон могли выключить внезапно: последние 256 КБ скачиваем ещё раз
                try { RandomAccessFile(part(x), "rw").use { r -> val n = maxOf(0L, r.length() - 262144); r.setLength(n); x.pos = n } } catch (e: Exception) { x.pos = 0 }
                ins[x.key] = x } } }
        val keep = ins.values.map { part(it).name }; dir().listFiles()?.forEach { if (it.name !in keep) it.delete() }
        main.postDelayed(ticker, 500)
    }
    fun stop() { main.removeCallbacks(ticker); stopped = true; ins.values.forEach { x -> x.ackT?.let { main.removeCallbacks(it) }; x.ackT = null; close(x) } }
    @Volatile private var stopped = false
    private val ticker = object : Runnable { override fun run() { try { tick() } catch (e: Exception) { }; if (!stopped) main.postDelayed(this, 500) } }

    private fun meta(uri: Uri): Triple<String, Long, Long> {
        ctx.contentResolver.query(uri, null, null, null, null)?.use { c ->
            if (c.moveToFirst()) {
                val n = c.getColumnIndex(OpenableColumns.DISPLAY_NAME); val s = c.getColumnIndex(OpenableColumns.SIZE); val z = c.getColumnIndex("last_modified")
                return Triple(if (n >= 0) c.getString(n) ?: "file" else "file", if (s >= 0) c.getLong(s) else -1L, if (z >= 0) c.getLong(z) else 0L)
            }
        }
        return Triple("file", -1L, 0L)
    }
    private fun safe(n: String) = n.substringAfterLast('/').substringAfterLast('\\')
        .filter { it !in "<>:\"|?*" && !it.isISOControl() && Character.getType(it) != Character.FORMAT.toInt() }.trim('.', ' ')          // имя как есть, кроме запрещённых знаков
        .let { if (it.length <= 150) it else { val e = if ('.' in it) "." + it.substringAfterLast('.').take(11) else ""; it.take(150 - e.length) + e } }.ifBlank { "file" }
    private fun offerMsg(x: Xfer) = JSONObject().put("t", "fo").put("v", 2).put("f", x.f).put("n", x.name).put("s", x.size).apply { x.vm?.let { put("vm", it) } }

    /** Предложить файл (получатель должен согласиться). */
    fun offer(uri: Uri, addrs: List<String>, vm: JSONObject? = null) {
        if (addrs.isEmpty()) return
        try { ctx.contentResolver.takePersistableUriPermission(uri, Intent.FLAG_GRANT_READ_URI_PERMISSION) } catch (e: Exception) { }      // чтобы продолжить и после перезапуска
        val (n, size, mt) = try { meta(uri) } catch (e: Exception) { Triple("file", -1L, 0L) }; val name = safe(n)
        if (size <= 0 || size > MAX) { host.note(addrs.first(), "⚠ $name: max 4 GB", true); return }
        val f = ByteArray(6).also { SecureRandom().nextBytes(it) }.joinToString("") { "%02x".format(it) }
        addrs.forEach { a -> val x = Xfer(f, a, name, size, true, uri.toString(), now(), mt, vm); outs[x.key] = x; host.sure(a, offerMsg(x)); say(x, "📎 → $name", "", uri.toString()) }
        host.changed(true)
    }
    /** Получатель снова на связи: вдруг предложение до него не дошло. Повтор он узнает по номеру. */
    fun again(a: String) = outs.values.filter { it.addr == a && !it.ok }.forEach { host.send(a, offerMsg(it)) }
    fun known(a: String, f: String) = "$a|$f" in ins || "$a|$f" in done
    fun reject(a: String, f: String) { finish("$a|$f"); host.sure(a, JSONObject().put("t", "fn").put("f", f)); host.changed(true) }
    /** Принять входящий файл: по окончании он окажется в «Загрузки/TalkWifi». */
    fun accept(a: String, f: String, name: String, size: Long, vm: JSONObject? = null) {
        if (size <= 0 || size > MAX) return reject(a, f)
        val x = Xfer(f, a, safe(name), size, false, "", now(), 0, vm); part(x).delete()
        if (dir().usableSpace < size + (20L shl 20)) { host.note(a, "⚠ ${x.name}: " + Notifs.s("nospace"), false); return reject(a, f) }
        ins[x.key] = x; ask(x, true); host.changed(true)
    }
    /** Кнопка ✖: отменить у обоих. */
    fun cancel(x: Xfer) { host.sure(x.addr, JSONObject().put("t", "fx").put("f", x.f)); if (x.mine) outs.remove(x.key) else drop(x); say(x, "✗ ${x.name}", if (x.mine) "fail" else ""); host.changed(true) }
    private fun finish(key: String) { done.add(key); if (done.size > 300) done.remove(done.first()) }
    private fun close(x: Xfer) { try { x.raf?.close() } catch (e: Exception) { }; x.raf = null }
    private fun drop(x: Xfer) { x.ackT?.let { main.removeCallbacks(it) }; close(x); ins.remove(x.key); part(x).delete(); finish(x.key) }
    private fun state(x: Xfer, s: String) { if (x.st != s) { x.st = s; host.changed(false) } }

    private fun ask(x: Xfer, now: Boolean) {
        val t = now(); if (!now && t - x.asked < ASK) return
        val w = host.way(x.addr, x.vm != null) ?: return state(x, "wait")
        if (w == "wan" && x.size - x.pos > SLOW_MAX) return state(x, "big")       // общедоступный узел не для больших файлов: ждём прямого пути
        x.asked = t; x.way = w; host.send(x.addr, JSONObject().put("t", "fy").put("f", x.f).put("o", x.pos))
    }
    private fun tick() {
        val t = now(); jobs.keys.forEach { k -> outs[k]?.let { look(it) } }
        ins.values.toList().forEach { x -> val w = host.way(x.addr, x.vm != null)
            if (w == null) { state(x, "wait"); x.way = null } else if (w != x.way) ask(x, true)             // связь вернулась или нашёлся путь лучше — сразу продолжаем
            else if (t - x.last > ASK) { if (x.st == "go") state(x, "wait"); ask(x, false) } }
        outs.values.toList().forEach { x -> if (x.ok && x.pos >= x.size && !jobs.containsKey(x.key) && t - x.fin > ASK) { x.fin = t; host.send(x.addr, JSONObject().put("t", "fe").put("f", x.f)) } }   // не дождались «получено»
    }
    fun handle(a: String, m: JSONObject) {
        val f = m.getString("f").take(16); val key = "$a|$f"; val o = outs[key]; val i = ins[key]; val t = m.getString("t")
        fun say(k: String) { host.send(a, JSONObject().put("t", k).put("f", f)) }
        when (t) {
            "fy" -> if (o == null) say("fx") else if (!m.has("o")) host.note(a, "⚠ ${o.name}: " + Notifs.s("oldver"), true) else { val p = m.getLong("o"); if (p in 0..o.size) { o.ok = true; start(o, p); host.changed(true) } }
            "fa" -> { val n = m.getLong("n"); if (o != null && n > o.pos && n <= o.size) { val was = pct(o); o.pos = n; if (o.meter() || pct(o) != was) host.changed(false) }; jobs[key]?.tick = now() }
            "fd" -> if (o != null) { outs.remove(key); say(o, "✅ → ${o.name}", "ok"); host.changed(true) }
            "fn", "fx" -> (o ?: i)?.let { x -> if (x.mine) outs.remove(key) else drop(x); say(x, "✗ ${x.name}", if (x.mine) "fail" else ""); host.changed(true) }
            "fc", "fe" -> {
                if (i == null) { say(if (key in done) "fd" else "fx"); return }
                if (t == "fe") { ask(i, false); return }
                val off = m.getLong("o"); if (off != i.pos) { if (off > i.pos && now() - i.asked > 1000) ask(i, true); return }          // дырка или повтор
                val b = Base64.decode(m.getString("d"), Base64.NO_WRAP); if (b.isEmpty() || i.pos + b.size > i.size) return
                try { val r = i.raf ?: RandomAccessFile(part(i), "rw").also { it.setLength(i.pos); i.raf = it }; r.seek(i.pos); r.write(b) }
                catch (e: Exception) { host.note(a, "⚠ ${i.name}: ${e.message?.take(60)}", false); drop(i); host.sure(a, JSONObject().put("t", "fx").put("f", f)); host.changed(true); return }
                val was = pct(i); i.pos += b.size; i.last = now(); state(i, "go"); if (i.meter() || pct(i) != was) host.changed(false)
                if (i.pos == i.size) { complete(a, i); return }
                if (i.pos - i.sentAck >= 131072) ack(i) else if (i.ackT == null) { val r = Runnable { ack(i) }; i.ackT = r; main.postDelayed(r, 120) }
            }
        }
    }
    private fun ack(i: Xfer) { i.ackT?.let { main.removeCallbacks(it) }; i.ackT = null; i.sentAck = i.pos; host.send(i.addr, JSONObject().put("t", "fa").put("f", i.f).put("n", i.pos)) }
    /** Всё получено: переносим в «Загрузки/TalkWifi» (большой файл копируется в фоне). */
    private fun complete(a: String, x: Xfer) {
        x.ackT?.let { main.removeCallbacks(it) }; close(x); ins.remove(x.key); finish(x.key); host.send(a, JSONObject().put("t", "fd").put("f", x.f)); host.changed(true)
        Thread {
            val p = part(x); var u = ""; val r = try { if (x.vm != null) { u = keep(p, x.name) } else u = publish(p, x.name); p.delete(); "✅ ${x.name} → Downloads/TalkWifi" } catch (e: Exception) { "⚠ ✗ ${x.name}: ${e.message?.take(60)}" }
            main.post { say(x, r, if (u.isNotEmpty()) "in" else "", u) }
        }.start()
    }
    /** Голосовое остаётся внутри программы, в «Загрузки» не попадает. */
    private fun keep(p: File, name: String): String {
        val d = File(ctx.filesDir, "voice").apply { mkdirs() }; val f = File(d, "r" + System.nanoTime() + "." + name.substringAfterLast('.', "m4a").filter { it.isLetterOrDigit() }.take(4)); if (!p.renameTo(f)) p.copyTo(f)
        return androidx.core.content.FileProvider.getUriForFile(ctx, ctx.packageName + ".fileprovider", f).toString()
    }
    /** Возвращает адрес сохранённого файла, чтобы его можно было открыть из переписки. */
    private fun publish(p: File, name: String): String {
        if (Build.VERSION.SDK_INT >= 29) {
            val cr = ctx.contentResolver
            val uri = cr.insert(MediaStore.Downloads.EXTERNAL_CONTENT_URI, ContentValues().apply {
                put(MediaStore.Downloads.DISPLAY_NAME, name); put(MediaStore.Downloads.RELATIVE_PATH, "Download/TalkWifi"); put(MediaStore.Downloads.IS_PENDING, 1) })!!
            try { cr.openOutputStream(uri)!!.use { o -> p.inputStream().use { it.copyTo(o, 1 shl 18) } }; cr.update(uri, ContentValues().apply { put(MediaStore.Downloads.IS_PENDING, 0) }, null, null) }
            catch (e: Exception) { cr.delete(uri, null, null); throw e }
            return uri.toString()
        } else {
            val d = File(ctx.getExternalFilesDir(Environment.DIRECTORY_DOWNLOADS), "TalkWifi").apply { mkdirs() }; var f = File(d, name); var n = 1
            while (f.exists()) f = File(d, name.substringBeforeLast('.', name) + " (${n++})" + (if ('.' in name) "." + name.substringAfterLast('.') else ""))
            if (!p.renameTo(f)) p.copyTo(f)
            return androidx.core.content.FileProvider.getUriForFile(ctx, ctx.packageName + ".fileprovider", f).toString()
        }
    }
    private fun start(o: Xfer, off: Long) {
        o.pos = off; look(o); val j = jobs[o.key]; if (j != null) { j.off = off; j.tick = now(); return }
        val job = Job(off); jobs[o.key] = job
        Thread({ var gone = false
            try { gone = !pump(o, job) } catch (e: java.io.FileNotFoundException) { gone = true } catch (e: SecurityException) { gone = true } catch (e: Exception) { }
            jobs.remove(o.key)
            main.post { if (outs[o.key] === o) { o.st = "wait"; if (gone) { outs.remove(o.key); host.sure(o.addr, JSONObject().put("t", "fx").put("f", o.f)); say(o, "⚠ ✗ ${o.name}: " + Notifs.s("nofile"), "fail") }; host.changed(gone) } }
        }, "file-out").start()
    }
    /** Исходный файл без изменений: Android 12+ просим не перекодировать видео. */
    private fun raw(u: Uri): InputStream? = if (Build.VERSION.SDK_INT >= 31) try { ctx.contentResolver.openTypedAssetFileDescriptor(u, "*/*", android.os.Bundle().apply { putBoolean(MediaStore.EXTRA_ACCEPT_ORIGINAL_MEDIA_FORMAT, true) })?.createInputStream() } catch (e: java.io.FileNotFoundException) { ctx.contentResolver.openInputStream(u) } else ctx.contentResolver.openInputStream(u)
    private fun open(o: Xfer, at: Long): InputStream { val s = raw(Uri.parse(o.uri)) ?: throw java.io.FileNotFoundException(); var left = at
        if (s is java.io.FileInputStream) try { s.channel.position(s.channel.position() + at); return s } catch (e: Exception) { }                 // сразу к нужному месту; если источник так не умеет — пролистываем
        while (left > 0) { val n = s.skip(left); if (n > 0) left -= n else if (s.read() >= 0) left-- else { s.close(); throw java.io.FileNotFoundException() } }; return s }
    /** false — файла больше нет или он стал короче. */
    private fun pump(o: Xfer, j: Job): Boolean {
        var s: InputStream? = null; var pos = -1L; var n = 0L; val buf = ByteArray(16384)
        val (_, size, mt) = try { meta(Uri.parse(o.uri)) } catch (e: Exception) { return false }; if (size != o.size || mt != o.mt) return false       // файл изменили: дописывать его к старой половине нельзя
        try {
            while (!stopped && outs[o.key] === o) {
                val w = ways[o.key] ?: return true; val W = WAY[w]!!; val at = j.off
                if (at >= o.size || at - o.pos > W[1]) { if ((at >= o.size && o.pos >= o.size) || now() - j.tick > 3 * ASK) return true; Thread.sleep(5); continue }
                if (pos != at) { s?.close(); s = open(o, at); pos = at }
                val want = minOf(W[0], o.size - at).toInt(); var r = 0; while (r < want) { val k = s!!.read(buf, r, want - r); if (k <= 0) return false; r += k }
                pos += r; if (j.off != at) continue                    // пока читали, получатель попросил с другого места
                if (!host.chunk(o.addr, w, JSONObject().put("t", "fc").put("f", o.f).put("o", at).put("d", Base64.encodeToString(buf, 0, r, Base64.NO_WRAP)))) return true
                synchronized(j) { if (j.off == at) j.off = at + r }; if (o.st != "go") main.post { state(o, "go") }
                if (++n % W[2] == 0L) Thread.sleep(W[3])
            }
        } finally { try { s?.close() } catch (e: Exception) { } }
        return true
    }
    /** Есть ли что передавать этому человеку. */
    fun busy(a: String) = ins.values.any { it.addr == a } || outs.values.any { it.addr == a && it.ok }
}
