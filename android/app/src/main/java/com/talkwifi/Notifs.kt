package com.talkwifi

import android.app.*
import android.content.Context
import android.content.Intent
import android.media.AudioAttributes
import android.media.RingtoneManager
import android.os.Build
import androidx.core.app.NotificationCompat

/** Уведомления: сообщения, входящие звонки, подтверждения, фоновая работа. Текст на экране блокировки скрыт. */
object Notifs {
    private val T = mapOf(
        "ru" to mapOf("svc" to "Talk Wi-Fi работает в фоне", "stop" to "Остановить", "hide" to "Новое сообщение", "ver" to "Подтвердите подключение — откройте приложение",
            "file" to "хочет отправить файл", "in" to "Входящий звонок", "inw" to "Входящая рация", "inv" to "Входящий видеозвонок", "gc" to "Групповой звонок", "call" to "Идёт звонок", "wiped" to "Собеседник удалил переписку с вами", "yes" to "Принять", "no" to "Отклонить", "noans" to "не отвечает", "decl" to "не может ответить"),
        "en" to mapOf("svc" to "Talk Wi-Fi is running in background", "stop" to "Stop", "hide" to "New message", "ver" to "Confirm connection — open the app",
            "file" to "wants to send a file", "in" to "Incoming call", "inw" to "Incoming walkie-talkie", "inv" to "Incoming video call", "gc" to "Group call", "call" to "Call in progress", "wiped" to "Your contact deleted the conversation", "yes" to "Accept", "no" to "Decline", "noans" to "no answer", "decl" to "cannot answer"))
    fun s(k: String) = T[Core.lang]!![k]!!
    private val msgIds = mutableSetOf<Int>()

    fun init(ctx: Context) {
        if (Build.VERSION.SDK_INT < 26) return
        val nm = ctx.getSystemService(NotificationManager::class.java)
        nm.createNotificationChannel(NotificationChannel("svc", "Talk Wi-Fi", NotificationManager.IMPORTANCE_LOW))
        nm.createNotificationChannel(NotificationChannel("msg", "Messages", NotificationManager.IMPORTANCE_HIGH))
        nm.createNotificationChannel(NotificationChannel("call", "Calls", NotificationManager.IMPORTANCE_HIGH).apply {
            setSound(RingtoneManager.getDefaultUri(RingtoneManager.TYPE_RINGTONE), AudioAttributes.Builder().setUsage(AudioAttributes.USAGE_NOTIFICATION_RINGTONE).build())
            enableVibration(true)
        })
    }
    private fun open(ctx: Context) = PendingIntent.getActivity(ctx, 0,
        Intent(ctx, MainActivity::class.java).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_SINGLE_TOP or Intent.FLAG_ACTIVITY_CLEAR_TOP),
        PendingIntent.FLAG_IMMUTABLE or PendingIntent.FLAG_UPDATE_CURRENT)
    private fun pub(ctx: Context, ch: String, text: String) = NotificationCompat.Builder(ctx, ch)
        .setSmallIcon(android.R.drawable.stat_notify_chat).setContentTitle("Talk Wi-Fi").setContentText(text).build()

    fun service(ctx: Context, inCall: Boolean): Notification {
        val stop = PendingIntent.getService(ctx, 1, Intent(ctx, TalkService::class.java).setAction("stop"), PendingIntent.FLAG_IMMUTABLE)
        return NotificationCompat.Builder(ctx, "svc").setSmallIcon(android.R.drawable.stat_notify_chat)
            .setContentTitle("Talk Wi-Fi").setContentText(if (inCall) s("call") else s("svc"))
            .setOngoing(true).setContentIntent(open(ctx)).addAction(0, s("stop"), stop).build()
    }
    fun message(ctx: Context, id: Int, title: String, text: String): Notification {
        msgIds += id
        return NotificationCompat.Builder(ctx, "msg").setSmallIcon(android.R.drawable.stat_notify_chat)
            .setContentTitle(title).setContentText(text).setAutoCancel(true).setCategory(NotificationCompat.CATEGORY_MESSAGE)
            .setVisibility(NotificationCompat.VISIBILITY_PRIVATE).setPublicVersion(pub(ctx, "msg", s("hide")))
            .setContentIntent(open(ctx)).build()
    }
    fun simple(ctx: Context, title: String, text: String): Notification =
        NotificationCompat.Builder(ctx, "msg").setSmallIcon(android.R.drawable.stat_notify_chat).setContentTitle(title).setContentText(text)
            .setAutoCancel(true).setVisibility(NotificationCompat.VISIBILITY_PRIVATE).setPublicVersion(pub(ctx, "msg", s("hide")))
            .setContentIntent(open(ctx)).build()
    /** Входящий звонок: открывает отдельный экран звонка (он показывается поверх блокировки, но не показывает переписку). */
    fun ring(ctx: Context, title: String, text: String): Notification {
        val fl = PendingIntent.FLAG_IMMUTABLE or PendingIntent.FLAG_UPDATE_CURRENT
        val task = Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_CLEAR_TOP
        val show = PendingIntent.getActivity(ctx, 10, Intent(ctx, IncomingCallActivity::class.java).addFlags(task), fl)
        val accept = PendingIntent.getActivity(ctx, 11, Intent(ctx, IncomingCallActivity::class.java).putExtra("accept", true).addFlags(task), fl)
        val decline = PendingIntent.getService(ctx, 12, Intent(ctx, TalkService::class.java).setAction("decline"), fl)
        val n = NotificationCompat.Builder(ctx, "call").setSmallIcon(android.R.drawable.stat_notify_chat).setContentTitle(title).setContentText(text)
            .setCategory(NotificationCompat.CATEGORY_CALL).setPriority(NotificationCompat.PRIORITY_MAX).setAutoCancel(true).setTimeoutAfter(45000)
            .setVisibility(NotificationCompat.VISIBILITY_PRIVATE).setPublicVersion(pub(ctx, "call", s("in")))
            .addAction(0, s("yes"), accept).addAction(0, s("no"), decline)
            .setFullScreenIntent(show, true).setContentIntent(show).build()
        n.flags = n.flags or Notification.FLAG_INSISTENT          // звонок повторяется, пока не ответили
        return n
    }

    fun post(ctx: Context, id: Int, n: Notification) { try { ctx.getSystemService(NotificationManager::class.java).notify(id, n) } catch (e: Exception) {} }
    fun cancel(ctx: Context, id: Int) { try { ctx.getSystemService(NotificationManager::class.java).cancel(id) } catch (e: Exception) {} }
    fun clearMessages(ctx: Context) { msgIds.toList().forEach { cancel(ctx, it) }; msgIds.clear(); cancel(ctx, 3); cancel(ctx, 4) }
}
