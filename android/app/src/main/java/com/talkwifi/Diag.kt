package com.talkwifi

import android.Manifest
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
import android.provider.Settings
import androidx.core.content.ContextCompat

/** «Проверка связи»: что на этом телефоне мешает найти другие устройства. key — ключ текста в словаре S, fix — экран настроек, где это исправить. */
object Diag {
    class Problem(val key: String, val fix: Intent?)

    private fun granted(c: Context, p: String) = ContextCompat.checkSelfPermission(c, p) == PackageManager.PERMISSION_GRANTED
    fun check(c: Context): List<Problem> {
        val out = ArrayList<Problem>()
        val need = when {
            Build.VERSION.SDK_INT >= 33 -> listOf(Manifest.permission.BLUETOOTH_SCAN, Manifest.permission.BLUETOOTH_ADVERTISE, Manifest.permission.BLUETOOTH_CONNECT, Manifest.permission.NEARBY_WIFI_DEVICES)
            Build.VERSION.SDK_INT >= 31 -> listOf(Manifest.permission.BLUETOOTH_SCAN, Manifest.permission.BLUETOOTH_ADVERTISE, Manifest.permission.BLUETOOTH_CONNECT, Manifest.permission.ACCESS_FINE_LOCATION)
            else -> listOf(Manifest.permission.ACCESS_FINE_LOCATION)
        }
        if (need.any { !granted(c, it) }) out += Problem("d_perm", Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS, Uri.parse("package:${c.packageName}")))
        try { if (c.getSystemService(BluetoothManager::class.java)?.adapter?.isEnabled == false) out += Problem("d_bt", Intent(Settings.ACTION_BLUETOOTH_SETTINGS)) } catch (e: Exception) { }
        try { if (!(c.applicationContext.getSystemService(Context.WIFI_SERVICE) as WifiManager).isWifiEnabled) out += Problem("d_wifi", Intent(Settings.ACTION_WIFI_SETTINGS)) } catch (e: Exception) { }
        if (Build.VERSION.SDK_INT in 28..32) try { if (!c.getSystemService(LocationManager::class.java).isLocationEnabled) out += Problem("d_loc", Intent(Settings.ACTION_LOCATION_SOURCE_SETTINGS)) } catch (e: Exception) { }
        try {
            val cm = c.getSystemService(ConnectivityManager::class.java)
            if (cm.getNetworkCapabilities(cm.activeNetwork)?.hasTransport(NetworkCapabilities.TRANSPORT_VPN) == true) out += Problem("d_vpn", null)
        } catch (e: Exception) { }
        return out
    }
}
