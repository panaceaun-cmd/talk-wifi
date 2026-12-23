package com.talkwifi

import android.content.Context
import android.content.Intent
import android.net.Uri
import android.os.Build
import android.provider.Settings
import androidx.core.content.FileProvider
import org.json.JSONObject
import java.io.File
import java.net.HttpURLConnection
import java.net.URL
import java.security.MessageDigest

/**
 * Обновление из GitHub Releases (репозиторий задаётся при сборке в GitHub Actions). Сеть используется только после нажатия кнопки.
 * Установка защищена Android: новый APK принимается только если подписан тем же ключом, что и установленное приложение.
 */
object Updater {
    data class Release(val version: String, val apkUrl: String, val sha256: String?)

    fun repo(): String = BuildConfig.UPDATE_REPO

    /** Сравнение версий по числам: «0.14.30» новее «0.14.27». */
    fun newer(remote: String, local: String): Boolean {
        val a = remote.removePrefix("v").split('.').map { it.toIntOrNull() ?: 0 }
        val b = local.removePrefix("v").split('.').map { it.toIntOrNull() ?: 0 }
        for (i in 0 until maxOf(a.size, b.size)) { val x = a.getOrElse(i) { 0 }; val y = b.getOrElse(i) { 0 }; if (x != y) return x > y }
        return false
    }

    /** Последний релиз с APK. Блокирующий вызов — не из главного потока. */
    fun latest(): Release? = try { viaApi() } catch (e: Exception) { viaPage() }

    /** Запасной путь: у api.github.com лимит 60 запросов в час на адрес (мобильный интернет делит один адрес на многих), у обычной страницы его нет. Подлинность файла всё равно гарантирует подпись APK. */
    private fun viaPage(): Release? {
        val c = URL("https://github.com/${repo()}/releases/latest").openConnection() as HttpURLConnection
        c.connectTimeout = 10000; c.readTimeout = 10000; c.instanceFollowRedirects = false; c.setRequestProperty("User-Agent", "TalkWifi-updater")
        try {
            val to = c.getHeaderField("Location") ?: throw RuntimeException("HTTP ${c.responseCode}")
            val v = Regex("/releases/tag/v(\\d+(?:\\.\\d+)+)$").find(to)?.groupValues?.get(1) ?: return null
            return Release(v, "https://github.com/${repo()}/releases/download/v$v/TalkWifi-$v.apk", null)
        } finally { c.disconnect() }
    }
    private fun viaApi(): Release? {
        val c = URL("https://api.github.com/repos/${repo()}/releases/latest").openConnection() as HttpURLConnection
        c.connectTimeout = 8000; c.readTimeout = 8000
        c.setRequestProperty("Accept", "application/vnd.github+json"); c.setRequestProperty("User-Agent", "TalkWifi-updater")
        try {
            if (c.responseCode == 404) return null
            if (c.responseCode != 200) throw RuntimeException("HTTP ${c.responseCode}")
            val j = JSONObject(c.inputStream.bufferedReader().readText())
            val assets = j.getJSONArray("assets")
            for (i in 0 until assets.length()) {
                val a = assets.getJSONObject(i)
                if (a.getString("name").endsWith(".apk")) {
                    val d = a.optString("digest").removePrefix("sha256:")
                    return Release(j.getString("tag_name").removePrefix("v"), a.getString("browser_download_url"), d.takeIf { it.length == 64 })
                }
            }
            return null
        } finally { c.disconnect() }
    }

    /** Скачивает APK только с github.com / githubusercontent.com; если GitHub указал контрольную сумму — сверяет её. */
    fun download(ctx: Context, r: Release, onProgress: (Int) -> Unit): File {
        val dir = File(ctx.cacheDir, "updates").apply { mkdirs(); listFiles()?.forEach { it.delete() } }
        val out = File(dir, "TalkWifi.apk")
        val c = URL(r.apkUrl).openConnection() as HttpURLConnection
        c.connectTimeout = 10000; c.readTimeout = 20000; c.setRequestProperty("User-Agent", "TalkWifi-updater")
        try {
            if (c.responseCode != 200) throw RuntimeException("HTTP ${c.responseCode}")
            val host = c.url.host
            if (!(host == "github.com" || host.endsWith(".github.com") || host.endsWith(".githubusercontent.com"))) throw SecurityException("host")
            val total = c.contentLengthLong; val md = MessageDigest.getInstance("SHA-256")
            c.inputStream.use { ins -> out.outputStream().use { os ->
                val buf = ByteArray(32768); var n = 0L
                while (true) { val k = ins.read(buf); if (k < 0) break; os.write(buf, 0, k); md.update(buf, 0, k); n += k; if (total > 0) onProgress((n * 100 / total).toInt()) }
            } }
            if (r.sha256 != null && !md.digest().joinToString("") { "%02x".format(it) }.equals(r.sha256, true)) { out.delete(); throw SecurityException("sha256") }
            return out
        } finally { c.disconnect() }
    }

    /** Подписан ли скачанный файл тем же ключом, что установленное приложение. Иначе Android покажет лишь непонятное «Приложение не установлено». */
    @Suppress("DEPRECATION")
    fun sameKey(ctx: Context, f: File): Boolean = try {
        val pm = ctx.packageManager
        fun sig(p: android.content.pm.PackageInfo?): Set<String> = (if (Build.VERSION.SDK_INT >= 28) p?.signingInfo?.apkContentsSigners else p?.signatures)?.map { it.toCharsString() }?.toSet() ?: emptySet()
        val fl = if (Build.VERSION.SDK_INT >= 28) android.content.pm.PackageManager.GET_SIGNING_CERTIFICATES else android.content.pm.PackageManager.GET_SIGNATURES
        val a = sig(pm.getPackageInfo(ctx.packageName, fl)); val b = sig(pm.getPackageArchiveInfo(f.path, fl))
        a.isEmpty() || b.isEmpty() || a == b
    } catch (e: Exception) { true }
    fun canInstall(ctx: Context) = Build.VERSION.SDK_INT < 26 || ctx.packageManager.canRequestPackageInstalls()
    fun openInstallSettings(ctx: Context) {
        if (Build.VERSION.SDK_INT >= 26) ctx.startActivity(Intent(Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES, Uri.parse("package:${ctx.packageName}")).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK))
    }
    fun install(ctx: Context, f: File) {
        val uri = FileProvider.getUriForFile(ctx, ctx.packageName + ".fileprovider", f)
        ctx.startActivity(Intent(Intent.ACTION_VIEW).setDataAndType(uri, "application/vnd.android.package-archive")
            .addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION or Intent.FLAG_ACTIVITY_NEW_TASK))
    }
}
