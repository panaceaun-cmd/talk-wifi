package com.talkwifi

import android.content.Context
import android.media.AudioDeviceInfo
import android.media.AudioManager
import android.os.Build

/** Куда идёт звук звонка: разговорный динамик/гарнитура или громкая связь. Рация и видео включаются сразу на громкой, если нет гарнитуры. */
object AudioRoute {
    private val HEADSETS = setOf(AudioDeviceInfo.TYPE_WIRED_HEADSET, AudioDeviceInfo.TYPE_WIRED_HEADPHONES, AudioDeviceInfo.TYPE_USB_HEADSET,
        AudioDeviceInfo.TYPE_BLUETOOTH_SCO, AudioDeviceInfo.TYPE_BLUETOOTH_A2DP, AudioDeviceInfo.TYPE_BLE_HEADSET)
    private fun am(ctx: Context) = ctx.getSystemService(AudioManager::class.java)

    fun headset(ctx: Context): Boolean = try { am(ctx).getDevices(AudioManager.GET_DEVICES_OUTPUTS).any { it.type in HEADSETS } } catch (e: Exception) { false }
    fun enter(ctx: Context, speaker: Boolean) { try { am(ctx).mode = AudioManager.MODE_IN_COMMUNICATION } catch (e: Exception) { }; speaker(ctx, speaker) }
    fun speaker(ctx: Context, on: Boolean) {
        try {
            val a = am(ctx)
            if (Build.VERSION.SDK_INT >= 31) {
                if (on) a.availableCommunicationDevices.firstOrNull { it.type == AudioDeviceInfo.TYPE_BUILTIN_SPEAKER }?.let { a.setCommunicationDevice(it) }
                else a.clearCommunicationDevice()
            } else @Suppress("DEPRECATION") { a.isSpeakerphoneOn = on }
        } catch (e: Exception) { }
    }
    fun leave(ctx: Context) { speaker(ctx, false); try { am(ctx).mode = AudioManager.MODE_NORMAL } catch (e: Exception) { } }
}
