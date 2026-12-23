package com.talkwifi

import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import androidx.core.content.ContextCompat

/** После перезагрузки телефона или обновления приложения снова запускает фоновую службу (если пользователь не нажимал «Выйти»). */
class BootReceiver : BroadcastReceiver() {
    companion object { const val WATCHDOG = "com.talkwifi.WATCHDOG" }
    override fun onReceive(ctx: Context, i: Intent) {
        if (i.action in listOf(Intent.ACTION_BOOT_COMPLETED, Intent.ACTION_MY_PACKAGE_REPLACED, "android.intent.action.QUICKBOOT_POWERON", WATCHDOG) && Core.shouldAutostart()) {
            TalkService.watchdog(ctx)
            if (TalkService.instance == null) try { ContextCompat.startForegroundService(ctx, Intent(ctx, TalkService::class.java)) } catch (e: Exception) { }
        }
    }
}
