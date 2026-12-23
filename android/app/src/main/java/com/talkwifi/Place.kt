package com.talkwifi

import android.annotation.SuppressLint
import android.content.Context
import android.location.Location
import android.location.LocationListener
import android.location.LocationManager
import android.os.Bundle
import android.os.Looper
import java.util.Locale

/** Местоположение — обычное сообщение со ссылкой на Google Карты: его поймёт и старая версия, и любая другая программа. Соответствует place.js в Windows. */
object Place {
    data class P(val lat: Double, val lon: Double, val acc: Int, val raw: String)
    private val RE = Regex("📍 https://www\\.google\\.com/maps/search/\\?api=1&query=(-?[0-9]{1,2}\\.[0-9]{1,8}),(-?[0-9]{1,3}\\.[0-9]{1,8})(?: ±([0-9]{1,6}))?")
    fun coords(lat: Double, lon: Double, sep: String = ",") = String.format(Locale.US, "%.6f%s%.6f", lat, sep, lon)
    fun url(lat: Double, lon: Double) = "https://www.google.com/maps/search/?api=1&query=" + coords(lat, lon)
    fun text(lat: Double, lon: Double, acc: Float) = "📍 " + url(lat, lon) + (if (acc > 0) " ±" + Math.round(acc).coerceIn(1, 999999) else "")
    fun parse(s: String): P? { if ('?' !in s) return null; val m = RE.find(s) ?: return null; val a = m.groupValues[1].toDouble(); val o = m.groupValues[2].toDouble(); return if (a in -90.0..90.0 && o in -180.0..180.0) P(a, o, m.groupValues[3].toIntOrNull() ?: 0, m.value) else null }
    /** Вместо длинной ссылки — слова: для уведомлений, списка чатов и переписки. */
    fun short(s: String): String = parse(s)?.let { s.replace(it.raw, "📍 " + Notifs.s("place")) } ?: s
}

/** Определяет место, пока открыто окно отправки: спутники, Wi-Fi и сотовая сеть сразу, показываем самое точное. Интернет для GPS не нужен. */
class Locator(ctx: Context, private val onFix: (Location) -> Unit) : LocationListener {
    private val lm = ctx.getSystemService(LocationManager::class.java)
    private var best: Location? = null
    /** false — определение места выключено в телефоне. */
    @SuppressLint("MissingPermission") fun start(): Boolean {
        val l = lm.getProviders(true).filter { it != LocationManager.PASSIVE_PROVIDER }
        if (l.isEmpty() || (android.os.Build.VERSION.SDK_INT >= 28 && !lm.isLocationEnabled)) return false
        l.forEach { p -> try { lm.getLastKnownLocation(p)?.let { if (System.currentTimeMillis() - it.time < 60000) take(it) }; lm.requestLocationUpdates(p, 1000L, 0f, this, Looper.getMainLooper()) } catch (e: Exception) { } }
        return true
    }
    fun stop() { try { lm.removeUpdates(this) } catch (e: Exception) { } }
    private fun take(n: Location) { val b = best; if (b == null || n.accuracy <= b.accuracy || n.time - b.time > 15000) { best = n; onFix(n) } }
    override fun onLocationChanged(l: Location) = take(l)
    @Deprecated("") override fun onStatusChanged(p: String?, s: Int, e: Bundle?) {}           // на Android 7–9 без этих трёх методов программа падает
    override fun onProviderEnabled(p: String) {}
    override fun onProviderDisabled(p: String) {}
}
