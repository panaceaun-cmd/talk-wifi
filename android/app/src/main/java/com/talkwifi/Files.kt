package com.talkwifi

import android.content.ContentValues
import android.content.Context
import android.net.Uri
import android.os.Build
import android.os.Environment
import android.provider.MediaStore
import android.provider.OpenableColumns
import android.util.Base64
import org.json.JSONObject
import java.io.File
import java.io.FileOutputStream
import java.io.IOException
import java.io.OutputStream
import java.util.UUID
import java.util.concurrent.ConcurrentHashMap

/** Передача файлов напрямую: только после согласия получателя, кусками по зашифрованному каналу. */
class Files(private val ctx: Context, private val net: Net, private val note: (String, String, Boolean) -> Unit) {
    companion object { const val MAX = 200L * 1024 * 1024; const val CHUNK = 16 * 1024; const val WINDOW = 64 }
    private class Out(val uri: Uri, val name: String)
    private class In(val name: String, val size: Long, val os: OutputStream, val uri: Uri?) { var got = 0L; var chunks = 0 }
    private val outs = ConcurrentHashMap<String, Out>()
    private val acked = ConcurrentHashMap<String, Int>()
    private val ins = ConcurrentHashMap<String, In>()

    private fun meta(uri: Uri): Pair<String, Long> {
        ctx.contentResolver.query(uri, null, null, null, null)?.use { c ->
            if (c.moveToFirst()) {
                val n = c.getColumnIndex(OpenableColumns.DISPLAY_NAME); val s = c.getColumnIndex(OpenableColumns.SIZE)
                return (if (n >= 0) c.getString(n) else "file") to (if (s >= 0) c.getLong(s) else -1L)
            }
        }
        return "file" to -1L
    }
    private fun safe(n: String) = n.substringAfterLast('/').substringAfterLast('\\')
        .filter { it.isLetterOrDigit() || it in " ._-()" }.trim('.').take(80).ifBlank { "file" }

    /** Предложить файл (получатель должен согласиться). */
    fun offer(uri: Uri, peers: List<String>) {
        val (name, size) = meta(uri)
        if (peers.isEmpty()) return
        if (size <= 0 || size > MAX) { note(peers.first(), "⚠ $name: max 200 MB", true); return }
        val fid = UUID.randomUUID().toString().take(8)
        outs[fid] = Out(uri, safe(name))
        peers.forEach { net.send(it, JSONObject().put("t", "fo").put("f", fid).put("n", safe(name)).put("s", size)) }
        note(peers.first(), "📎 → $name", true)
    }
    fun reject(peer: String, fid: String) = net.send(peer, JSONObject().put("t", "fn").put("f", fid))

    /** Принять входящий файл: сохраняется в «Загрузки/TalkWifi». */
    fun accept(peer: String, fid: String, name: String, size: Long) {
        if (size <= 0 || size > MAX) return reject(peer, fid)
        val n = safe(name); var uri: Uri? = null
        val os: OutputStream = if (Build.VERSION.SDK_INT >= 29) {
            val v = ContentValues().apply {
                put(MediaStore.Downloads.DISPLAY_NAME, n); put(MediaStore.Downloads.RELATIVE_PATH, "Download/TalkWifi"); put(MediaStore.Downloads.IS_PENDING, 1)
            }
            uri = ctx.contentResolver.insert(MediaStore.Downloads.EXTERNAL_CONTENT_URI, v)!!
            ctx.contentResolver.openOutputStream(uri)!!
        } else {
            val d = File(ctx.getExternalFilesDir(Environment.DIRECTORY_DOWNLOADS), "TalkWifi").apply { mkdirs() }
            FileOutputStream(File(d, n))
        }
        ins["$peer|$fid"] = In(n, size, os, uri)
        net.send(peer, JSONObject().put("t", "fy").put("f", fid))
    }

    fun handle(id: String, m: JSONObject) {
        val fid = m.getString("f").take(16); val key = "$id|$fid"
        when (m.getString("t")) {
            "fy" -> { val o = outs[fid] ?: return; acked[key] = 0
                Thread {
                    try {
                        ctx.contentResolver.openInputStream(o.uri)!!.use { input ->
                            val buf = ByteArray(CHUNK); var n = 0; var r: Int
                            while (input.read(buf).also { r = it } > 0) {
                                var waited = 0
                                while (n - (acked[key] ?: 0) > WINDOW) {          // ждём подтверждений получателя
                                    Thread.sleep(5); if (++waited > 6000 || id !in net.connected) throw IOException("stall")
                                }
                                net.send(id, JSONObject().put("t", "fc").put("f", fid).put("d", Base64.encodeToString(buf, 0, r, Base64.NO_WRAP)))
                                n++; if (n % 3 == 0) Thread.sleep(10)              // ~300 кусков в секунду: быстрее получатель сочтёт потоком-атакой
                            }
                            net.send(id, JSONObject().put("t", "fe").put("f", fid))
                        }
                        note(id, "✅ → ${o.name}", true)
                    } catch (e: Exception) { note(id, "⚠ ✗ ${o.name}", true) } finally { acked.remove(key) }
                }.start() }
            "fn" -> note(id, "✗ ${outs[fid]?.name ?: ""}", true)
            "fa" -> acked.merge(key, m.getInt("n")) { a, b -> maxOf(a, b) }
            "fc" -> { val i = ins[key] ?: return
                val b = Base64.decode(m.getString("d"), Base64.NO_WRAP); i.got += b.size
                if (i.got > i.size) { abort(key); return }
                i.os.write(b); i.chunks++
                if (i.chunks % 16 == 0) net.send(id, JSONObject().put("t", "fa").put("f", fid).put("n", i.chunks)) }
            "fe" -> { val i = ins[key] ?: return
                if (i.got != i.size) { abort(key); note(id, "⚠ ✗ ${i.name}", false); return }      // пришло не всё
                ins.remove(key); i.os.close()
                i.uri?.let { ctx.contentResolver.update(it, ContentValues().apply { put(MediaStore.Downloads.IS_PENDING, 0) }, null, null) }
                note(id, "✅ ${i.name} → Downloads/TalkWifi", false) }
        }
    }
    /** Связь оборвалась: недокачанные файлы удаляются. */
    fun down(id: String) { ins.keys.filter { it.startsWith("$id|") }.forEach { abort(it) } }
    private fun abort(key: String) { ins.remove(key)?.let { try { it.os.close() } catch (e: Exception) {}; it.uri?.let { u -> ctx.contentResolver.delete(u, null, null) } } }
}
