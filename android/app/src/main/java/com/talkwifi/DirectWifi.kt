package com.talkwifi

import android.Manifest
import android.annotation.SuppressLint
import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.content.IntentFilter
import android.content.pm.PackageManager
import android.net.wifi.WifiManager
import android.net.wifi.p2p.WifiP2pConfig
import android.net.wifi.p2p.WifiP2pManager
import android.os.Build
import android.os.Looper
import android.os.SystemClock
import androidx.core.content.ContextCompat

/** Радио Wi-Fi Direct для Direct.kt. Имя и пароль своей сети Android позволяет задать начиная с версии 10. */
@SuppressLint("MissingPermission", "NewApi")
class DirectWifi(private val ctx: Context, private val onEvent: () -> Unit) : Direct.Radio {
    private val p2p = try { ctx.getSystemService(Context.WIFI_P2P_SERVICE) as? WifiP2pManager } catch (e: Exception) { null }
    private val wifi = ctx.applicationContext.getSystemService(Context.WIFI_SERVICE) as? WifiManager
    private var ch: WifiP2pManager.Channel? = null
    /** Телефон сообщил, что так не умеет. */
    var none = Build.VERSION.SDK_INT < 29 || p2p == null || !ctx.packageManager.hasSystemFeature(PackageManager.FEATURE_WIFI_DIRECT); private set
    var err = ""; private set
    private var seen = ""; private var freq = 0; private var noCh = false
    private val rx = object : BroadcastReceiver() { override fun onReceive(c: Context?, i: Intent?) { onEvent() } }
    private var on = false
    fun allowed() = ContextCompat.checkSelfPermission(ctx, if (Build.VERSION.SDK_INT >= 33) Manifest.permission.NEARBY_WIFI_DEVICES else Manifest.permission.ACCESS_FINE_LOCATION) == PackageManager.PERMISSION_GRANTED
    fun wifiOn() = try { wifi?.isWifiEnabled == true } catch (e: Exception) { false }
    fun start() { if (on || none) return; on = true; try { ContextCompat.registerReceiver(ctx, rx, IntentFilter(WifiP2pManager.WIFI_P2P_CONNECTION_CHANGED_ACTION).apply { addAction(WifiP2pManager.WIFI_P2P_STATE_CHANGED_ACTION) }, ContextCompat.RECEIVER_EXPORTED) } catch (e: Exception) { } }
    fun stop() { if (!on) return; on = false; try { ctx.unregisterReceiver(rx) } catch (e: Exception) { }; val c = ch; ch = null; try { if (Build.VERSION.SDK_INT >= 27) c?.close() } catch (e: Exception) { } }
    private fun chan(): WifiP2pManager.Channel? { if (none || !allowed()) return null; if (ch == null) ch = try { p2p?.initialize(ctx, Looper.getMainLooper()) { ch = null } } catch (e: Exception) { null }; return ch }
    /** Для разбора неполадок: adb logcat -s talkwifi. */
    fun log(s: String) { try { android.util.Log.i("talkwifi", "direct: $s") } catch (e: Throwable) { } }
    private fun act(what: String, cb: (Boolean) -> Unit) = object : WifiP2pManager.ActionListener {
        init { log(what) }
        override fun onSuccess() { err = ""; cb(true) }
        override fun onFailure(r: Int) { err = "$what $r"; log(err); if (r == WifiP2pManager.P2P_UNSUPPORTED) none = true; cb(false) }
    }
    private fun conf() = WifiP2pConfig.Builder().setNetworkName(Direct.NAME).setPassphrase(Direct.PASS)
    override fun look(cb: (Direct.Group?) -> Unit) { val c = chan() ?: return cb(null); try { p2p!!.requestGroupInfo(c) { g -> val x = if (g == null) "-" else "${g.networkName} go=${g.isGroupOwner} n=${g.clientList?.size}"; if (x != seen) { seen = x; log(x) }; freq = g?.frequency ?: 0; cb(g?.let { Direct.Group(it.networkName == Direct.NAME, it.isGroupOwner, it.clientList?.size ?: 0) }) } } catch (e: Exception) { err = "look ${e.message}"; cb(null) } }
    override fun join(wide: Boolean, cb: (Boolean) -> Unit) { val c = chan() ?: return cb(false); try { p2p!!.connect(c, (if (wide) conf().setGroupOperatingBand(WifiP2pConfig.GROUP_OWNER_BAND_2GHZ) else conf().setGroupOperatingFrequency(Direct.FREQ)).build(), act(if (wide) "join wide" else "join", cb)) } catch (e: Exception) { err = "join ${e.message}"; cb(false) } }
    /** 2,4 ГГц: этот диапазон есть у всех телефонов и ноутбуков и берёт дальше. Канал — наш общий; занять его не вышло — любой в этом диапазоне. */
    override fun host(cb: (Boolean) -> Unit) { val c = chan() ?: return cb(false)
        val wide = { try { p2p!!.createGroup(c, conf().setGroupOperatingBand(WifiP2pConfig.GROUP_OWNER_BAND_2GHZ).build(), act("host wide", cb)) } catch (e: Exception) { err = "host ${e.message}"; cb(false) } }
        if (noCh) return wide()
        try { p2p!!.createGroup(c, conf().setGroupOperatingFrequency(Direct.FREQ).build(), act("host") { ok -> if (ok) cb(true) else { noCh = true; wide() } }) } catch (e: Exception) { noCh = true; wide() } }
    /** Отменить незаконченное подключение и выйти из группы: отказ («нечего отменять») — это тоже готово. */
    override fun leave(cb: () -> Unit) {
        log("leave")
        val c = chan() ?: return cb(); val quiet = { f: () -> Unit -> object : WifiP2pManager.ActionListener { override fun onSuccess() { f() }; override fun onFailure(r: Int) { f() } } }
        try { p2p!!.cancelConnect(c, quiet { try { p2p.removeGroup(c, quiet(cb)) } catch (e: Exception) { cb() } }) } catch (e: Exception) { cb() }
    }
    /** Телефон иногда видит в списке и собственную сеть: чужая — та, что на другом канале, или когда их две.
     * Список сетей, который Android и так собирает сам (отдельный поиск не запускаем). Геолокация выключена — список пуст, это не страшно. */
    @Suppress("DEPRECATION")
    override fun rival() = try { val t = SystemClock.elapsedRealtime() * 1000; val l = wifi?.scanResults?.filter { it.SSID == Direct.NAME && t - it.timestamp < 25_000_000L }?.distinctBy { it.BSSID } ?: emptyList()
        l.size > 1 || l.any { it.frequency != freq } } catch (e: Exception) { false }
}
