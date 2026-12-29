package com.talkwifi

import android.Manifest
import android.annotation.SuppressLint
import android.app.NotificationManager
import android.bluetooth.BluetoothManager
import android.content.Context
import android.content.Intent
import android.content.pm.PackageManager
import android.location.LocationManager
import android.net.ConnectivityManager
import android.net.NetworkCapabilities
import android.net.Uri
import android.net.wifi.WifiManager
import android.os.Build
import android.os.PowerManager
import android.provider.Settings
import androidx.core.app.NotificationManagerCompat
import androidx.core.content.ContextCompat

/** «Проверка связи»: что на этом телефоне мешает найти другие устройства. key — ключ текста в словаре S, fix — экран настроек, где это исправить. */
object Diag {
    class Problem(val key: String, val fix: Intent?)

    private fun granted(c: Context, p: String) = ContextCompat.checkSelfPermission(c, p) == PackageManager.PERMISSION_GRANTED
    /** Экраны «Автозапуск» у производителей, которые сами закрывают фоновые программы. */
    private val OEM = listOf(
        "com.miui.securitycenter" to "com.miui.permcenter.autostart.AutoStartManagementActivity",
        "com.huawei.systemmanager" to "com.huawei.systemmanager.startupmgr.ui.StartupNormalAppListActivity",
        "com.hihonor.systemmanager" to "com.hihonor.systemmanager.startupmgr.ui.StartupNormalAppListActivity",
        "com.coloros.safecenter" to "com.coloros.safecenter.startupapp.StartupAppListActivity",
        "com.oplus.safecenter" to "com.oplus.safecenter.startupapp.view.StartupAppListActivity",
        "com.vivo.permissionmanager" to "com.vivo.permissionmanager.activity.BgStartUpManagerActivity")
    fun oemAutostart(): Boolean = Build.MANUFACTURER.lowercase() in listOf("xiaomi", "redmi", "poco", "huawei", "honor", "oppo", "realme", "oneplus", "vivo", "iqoo")
    fun openOem(c: Context) {
        for ((p, a) in OEM) try { c.startActivity(Intent().setClassName(p, a).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)); return } catch (e: Exception) { }
        try { c.startActivity(Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS, Uri.parse("package:${c.packageName}")).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)) } catch (e: Exception) { }
    }
    /** Разрешения Android, о которых напоминаем один раз. Bluetooth, Wi-Fi и геолокация сюда не входят: их выключают и включают каждый день. */
    val ONCE = setOf("d_batt", "d_notif", "d_fsi", "d_shade", "d_perm", "d_mic")
    fun batteryOk(c: Context) = c.getSystemService(PowerManager::class.java).isIgnoringBatteryOptimizations(c.packageName)
    @SuppressLint("BatteryLife")
    fun batteryIntent(c: Context) = Intent(Settings.ACTION_REQUEST_IGNORE_BATTERY_OPTIMIZATIONS, Uri.parse("package:${c.packageName}"))
    /** Что мешает принимать звонки, когда приложение свёрнуто или экран погашен. */
    private fun background(c: Context, out: MutableList<Problem>) {
        try { if (!batteryOk(c)) out += Problem("d_batt", batteryIntent(c)) } catch (e: Exception) { }
        try { if (!NotificationManagerCompat.from(c).areNotificationsEnabled()) out += Problem("d_notif", Intent(Settings.ACTION_APP_NOTIFICATION_SETTINGS).putExtra(Settings.EXTRA_APP_PACKAGE, c.packageName)) } catch (e: Exception) { }
        try { if (Build.VERSION.SDK_INT >= 34 && !c.getSystemService(NotificationManager::class.java).canUseFullScreenIntent()) out += Problem("d_fsi", Intent(Settings.ACTION_MANAGE_APP_USE_FULL_SCREEN_INTENT, Uri.parse("package:${c.packageName}"))) } catch (e: Exception) { }
        if (!Notifs.shadeHidden(c)) out += Problem("d_shade", Notifs.shadeIntent(c))
        if (!granted(c, Manifest.permission.RECORD_AUDIO)) out += Problem("d_mic", Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS, Uri.parse("package:${c.packageName}")))
    }
    fun check(c: Context): List<Problem> {
        val out = ArrayList<Problem>()
        background(c, out)
        val need = when {
            Build.VERSION.SDK_INT >= 33 -> listOf(Manifest.permission.BLUETOOTH_SCAN, Manifest.permission.BLUETOOTH_ADVERTISE, Manifest.permission.BLUETOOTH_CONNECT, Manifest.permission.NEARBY_WIFI_DEVICES, Manifest.permission.ACCESS_FINE_LOCATION)
            Build.VERSION.SDK_INT >= 31 -> listOf(Manifest.permission.BLUETOOTH_SCAN, Manifest.permission.BLUETOOTH_ADVERTISE, Manifest.permission.BLUETOOTH_CONNECT, Manifest.permission.ACCESS_FINE_LOCATION)
            else -> listOf(Manifest.permission.ACCESS_FINE_LOCATION)
        }
        if (need.any { !granted(c, it) }) out += Problem("d_perm", Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS, Uri.parse("package:${c.packageName}")))
        try { if (c.getSystemService(BluetoothManager::class.java)?.adapter?.isEnabled == false) out += Problem("d_bt", Intent(Settings.ACTION_BLUETOOTH_SETTINGS)) } catch (e: Exception) { }
        try { if (!(c.applicationContext.getSystemService(Context.WIFI_SERVICE) as WifiManager).isWifiEnabled) out += Problem("d_wifi", Intent(Settings.ACTION_WIFI_SETTINGS)) } catch (e: Exception) { }
        if (Build.VERSION.SDK_INT >= 28) try { if (!c.getSystemService(LocationManager::class.java).isLocationEnabled) out += Problem("d_loc", Intent(Settings.ACTION_LOCATION_SOURCE_SETTINGS)) } catch (e: Exception) { }
        try {
            val cm = c.getSystemService(ConnectivityManager::class.java)
            if (cm.getNetworkCapabilities(cm.activeNetwork)?.hasTransport(NetworkCapabilities.TRANSPORT_VPN) == true) out += Problem("d_vpn", null)
        } catch (e: Exception) { }
        return out
    }
}
