package com.talkwifi

import android.app.AlarmManager
import android.app.PendingIntent
import android.app.Service
import android.content.Context
import android.content.Intent
import android.content.pm.ServiceInfo
import android.net.wifi.WifiManager
import android.os.IBinder
import android.os.PowerManager
import android.os.SystemClock
import androidx.core.app.ServiceCompat

/** Фоновая служба: держит связь с устройствами рядом, пока приложение свёрнуто или закрыто. */
class TalkService : Service() {
    companion object {
        @Volatile var instance: TalkService? = null
        private fun alarm(c: Context) = PendingIntent.getBroadcast(c, 20, Intent(c, BootReceiver::class.java).setAction(BootReceiver.WATCHDOG), PendingIntent.FLAG_IMMUTABLE or PendingIntent.FLAG_UPDATE_CURRENT)
        /** Сторож: если система всё же закрыла службу, через ms она запустится снова. */
        fun watchdog(c: Context, ms: Long = 15 * 60000L) { try { c.getSystemService(AlarmManager::class.java).setAndAllowWhileIdle(AlarmManager.ELAPSED_REALTIME_WAKEUP, SystemClock.elapsedRealtime() + ms, alarm(c)) } catch (e: Exception) { } }
        fun cancelWatchdog(c: Context) { try { c.getSystemService(AlarmManager::class.java).cancel(alarm(c)) } catch (e: Exception) { } }
    }
    // Wi-Fi ↔ мобильный интернет: восстанавливаем связь сразу, не дожидаясь, пока старые соединения «умрут».
    private var net: android.net.Network? = null
    private val netCb = object : android.net.ConnectivityManager.NetworkCallback() {
        private var first = true
        override fun onAvailable(n: android.net.Network) { val was = net; net = n; if (first) { first = false; return }; if (was != n) Core.ui { Core.netChanged() } }
        override fun onLost(n: android.net.Network) { if (net == n) net = null; Core.ui { Core.netChanged() } }
    }
    override fun onCreate() { super.onCreate(); try { getSystemService(android.net.ConnectivityManager::class.java).registerDefaultNetworkCallback(netCb) } catch (e: Exception) { } }
    private var cpu: PowerManager.WakeLock? = null
    private var wifi: WifiManager.WifiLock? = null
    /** «Всегда на связи»: процессор и Wi-Fi не засыпают при погашенном экране, иначе звонок не дойдёт. */
    fun locks() {
        val on = Core.awakeOn && Core.started
        try {
            if (on && cpu == null) cpu = getSystemService(PowerManager::class.java).newWakeLock(PowerManager.PARTIAL_WAKE_LOCK, "talkwifi:online").apply { setReferenceCounted(false); acquire() }
            if (!on) { cpu?.release(); cpu = null }
        } catch (e: Exception) { }
        try {
            @Suppress("DEPRECATION")
            if (on && wifi == null) wifi = (applicationContext.getSystemService(Context.WIFI_SERVICE) as WifiManager).createWifiLock(WifiManager.WIFI_MODE_FULL_HIGH_PERF, "talkwifi:online").apply { setReferenceCounted(false); acquire() }
            if (!on) { wifi?.release(); wifi = null }
        } catch (e: Exception) { }
    }
    /** Приложение смахнули из списка недавних: служба остаётся, а если телефон её закроет — поднимется через несколько секунд. */
    override fun onTaskRemoved(i: Intent?) { if (Core.shouldAutostart()) watchdog(this, 5000); super.onTaskRemoved(i) }
    override fun onBind(i: Intent?): IBinder? = null

    override fun onStartCommand(i: Intent?, flags: Int, startId: Int): Int {
        instance = this
        if (i?.action == "stop") {
            Core.shutdown(); locks(); cancelWatchdog(this); ServiceCompat.stopForeground(this, ServiceCompat.STOP_FOREGROUND_REMOVE); stopSelf(); return START_NOT_STICKY
        }
        if (i?.action == "nogame") { Core.storm.refuse(); return START_STICKY }
        if (i?.action == "decline") { Core.declineRing(); return START_STICKY }
        refresh()
        Core.ensureStarted(); locks(); watchdog(this)
        return START_STICKY
    }
    /** Обновить тип службы: во время звонка добавляются микрофон/камера. */
    fun refresh() {
        val call = Core.state == "talk"
        var types = ServiceInfo.FOREGROUND_SERVICE_TYPE_CONNECTED_DEVICE
        if (call) types = types or ServiceInfo.FOREGROUND_SERVICE_TYPE_MICROPHONE or (if (Core.camOn) ServiceInfo.FOREGROUND_SERVICE_TYPE_CAMERA else 0)
        val scr = if (Core.scrOn) ServiceInfo.FOREGROUND_SERVICE_TYPE_MEDIA_PROJECTION else 0      // показ экрана собеседнику
        try { ServiceCompat.startForeground(this, 1, Notifs.service(this, call), types or scr) }
        catch (e: Exception) {
            try { ServiceCompat.startForeground(this, 1, Notifs.service(this, call), ServiceInfo.FOREGROUND_SERVICE_TYPE_CONNECTED_DEVICE or scr) } catch (e2: Exception) {}
        }
    }
    override fun onDestroy() { instance = null; try { getSystemService(android.net.ConnectivityManager::class.java).unregisterNetworkCallback(netCb) } catch (e: Exception) { }; try { cpu?.release(); wifi?.release() } catch (e: Exception) { }; cpu = null; wifi = null; super.onDestroy() }
}
