package androidx.core.content
object ContextCompat { @JvmStatic fun startForegroundService(c: android.content.Context, i: android.content.Intent) {} }
open class FileProvider { companion object { @JvmStatic fun getUriForFile(c: android.content.Context, a: String, f: java.io.File): android.net.Uri = android.net.Uri(f.path) } }
