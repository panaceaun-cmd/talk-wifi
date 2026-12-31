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
        "ru" to mapOf("recCh" to "Запись экрана", "recNow" to "● Идёт запись экрана", "recTap" to "Нажмите, чтобы выключить и сохранить видео", "recStop" to "Выключить и сохранить", "recOk" to "Видео сохранено", "recBad" to "Не получилось записать экран", "recMem" to "Память телефона", "recNoApp" to "Нет программы, чтобы открыть видео", "voice" to "Голосовое", "gask" to "просит перевести сообщение через Google. Нажмите, чтобы разрешить или отказать.", "wantno" to "не удалось подключить: откройте там Talk Wi‑Fi и проверьте, что сеть Wi‑Fi та же", "both" to "теперь в контактах у вас обоих", "updok" to "Обновление скачано. Нажмите, чтобы установить.", "nd" to "нет прямой связи", "ask" to "звонит вам во время разговора. Откройте, чтобы взять в общий разговор", "place" to "Местоположение", "photo" to "Фото", "found" to "найден по номеру телефона", "bynum" to "ищет вас по номеру телефона", "svc" to "Talk Wi-Fi работает в фоне", "stop" to "Остановить", "hide" to "Новое сообщение", "ver" to "Подтвердите подключение — откройте приложение",
            "file" to "хочет отправить файл", "in" to "Входящий звонок", "rcin" to "Хочет управлять этим телефоном: вы открыли ему доступ", "duel" to "🎮 Зовёт сыграть в AR Дуэль", "storm" to "🎮 Зовёт в игру Game CS-PANACEA", "inCoop" to "🎮 Зовёт вместе отстреливаться от монстров", "rcask" to "Подключается по доступу, который вы открыли. Нажмите, чтобы показать экран", "rcoff" to "Предлагает доступ к своему устройству", "rcpass" to "🔑 Пароль для доступа к моему устройству: ", "inw" to "Входящая рация", "inv" to "Входящий видеозвонок", "gc" to "Групповой звонок", "call" to "Идёт звонок", "wiped" to "Собеседник удалил переписку с вами", "yes" to "Принять", "no" to "Отклонить", "noans" to "не отвечает", "req" to "хочет добавить вас в контакты", "nospace" to "не хватает места на телефоне", "nofile" to "файл изменён, удалён или к нему закрыт доступ", "oldver" to "у собеседника старая версия программы, ему нужно обновиться", "ch_svc" to "Фоновая работа (можно выключить)", "ch_msg" to "Сообщения", "ch_call" to "Звонки", "ch_game" to "Приглашения в игру", "play" to "Играть", "decl" to "не может ответить"),
        "en" to mapOf("recCh" to "Screen recording", "recNow" to "● Recording the screen", "recTap" to "Tap to stop and save the video", "recStop" to "Stop and save", "recOk" to "Video saved", "recBad" to "Could not record the screen", "recMem" to "Phone storage", "recNoApp" to "No app to open the video", "voice" to "Voice message", "gask" to "asks to translate a message with Google. Tap to allow or refuse.", "wantno" to "could not connect: open Talk Wi‑Fi there and check it is on the same Wi‑Fi", "both" to "is now a contact on both devices", "updok" to "The update is ready. Tap to install.", "nd" to "no direct link", "ask" to "is calling during your conversation. Open to add them", "place" to "Location", "photo" to "Photo", "found" to "was found by phone number", "bynum" to "is looking for you by phone number", "svc" to "Talk Wi-Fi is running in background", "stop" to "Stop", "hide" to "New message", "ver" to "Confirm connection — open the app",
            "file" to "wants to send a file", "in" to "Incoming call", "rcin" to "Wants to control this phone: you opened access", "duel" to "🎮 Invites you to AR Duel", "storm" to "🎮 Invites you to play Game CS-PANACEA", "inCoop" to "🎮 Invites you to fight monsters together", "rcask" to "Is connecting with the access you gave. Tap to share the screen", "rcoff" to "Offers access to their device", "rcpass" to "🔑 Password for access to my device: ", "inw" to "Incoming walkie-talkie", "inv" to "Incoming video call", "gc" to "Group call", "call" to "Call in progress", "wiped" to "Your contact deleted the conversation", "yes" to "Accept", "no" to "Decline", "noans" to "no answer", "req" to "wants to add you to contacts", "nospace" to "not enough space on the phone", "nofile" to "the file was changed, deleted or is no longer accessible", "oldver" to "the other person has an old version of the app and must update", "ch_svc" to "Background work (can be turned off)", "ch_msg" to "Messages", "ch_call" to "Calls", "ch_game" to "Game invitations", "play" to "Play", "decl" to "cannot answer"))
    fun s(k: String) = T[Core.lang]!![k]!!
    private val msgIds = mutableSetOf<Int>()

    fun init(ctx: Context) {
        if (Build.VERSION.SDK_INT < 26) return
        val nm = ctx.getSystemService(NotificationManager::class.java)
        nm.createNotificationChannel(NotificationChannel("svc", s("ch_svc"), NotificationManager.IMPORTANCE_LOW).apply { setShowBadge(false) })
        nm.deleteNotificationChannel("msg")                      // звук канала Android менять не даёт, поэтому канал новый
        nm.createNotificationChannel(NotificationChannel("chat", s("ch_msg"), NotificationManager.IMPORTANCE_HIGH).apply { setSound(tune(ctx), AudioAttributes.Builder().setUsage(AudioAttributes.USAGE_NOTIFICATION).setContentType(AudioAttributes.CONTENT_TYPE_SONIFICATION).build()) })
        nm.createNotificationChannel(NotificationChannel("call", s("ch_call"), NotificationManager.IMPORTANCE_HIGH).apply {
            setSound(RingtoneManager.getDefaultUri(RingtoneManager.TYPE_RINGTONE), AudioAttributes.Builder().setUsage(AudioAttributes.USAGE_NOTIFICATION_RINGTONE).build())
            enableVibration(true)
        })
        nm.createNotificationChannel(NotificationChannel("game", s("ch_game"), NotificationManager.IMPORTANCE_HIGH).apply { setSound(horn(ctx), AudioAttributes.Builder().setUsage(AudioAttributes.USAGE_NOTIFICATION_RINGTONE).setContentType(AudioAttributes.CONTENT_TYPE_SONIFICATION).build()); enableVibration(true); vibrationPattern = longArrayOf(0, 180, 90, 180, 90, 420) })
    }
    /** Наш сигнал сообщения: res/raw/msg.ogg. */
    private fun tune(ctx: Context) = android.net.Uri.parse("android.resource://${ctx.packageName}/${R.raw.msg}")
    /** Сигнал приглашения в игру: res/raw/invite.ogg. */
    fun horn(ctx: Context) = android.net.Uri.parse("android.resource://${ctx.packageName}/${R.raw.invite}")
    private var beepAt = 0L
    /** Программа открыта: уведомления нет, поэтому сигнал играет сама. Громкость и беззвучный режим — как у уведомлений телефона. */
    fun beep(ctx: Context) { val t = android.os.SystemClock.uptimeMillis(); if (t - beepAt < 900) return; beepAt = t
        try { val am = ctx.getSystemService(android.media.AudioManager::class.java); if (am.ringerMode != android.media.AudioManager.RINGER_MODE_NORMAL) return
            val p = android.media.MediaPlayer(); p.setAudioAttributes(AudioAttributes.Builder().setUsage(AudioAttributes.USAGE_NOTIFICATION).setContentType(AudioAttributes.CONTENT_TYPE_SONIFICATION).build()); p.setDataSource(ctx, tune(ctx)); p.setOnCompletionListener { it.release() }; p.setOnErrorListener { q, _, _ -> q.release(); true }; p.setOnPreparedListener { it.start() }; p.prepareAsync()
        } catch (e: Exception) { android.util.Log.w("talkwifi", "сигнал: $e") } }
    /** Скрыта ли строка «работает в фоне». Убрать её программа сама не может — так устроен Android; выключает владелец телефона одним переключателем. */
    fun shadeHidden(ctx: Context) = Build.VERSION.SDK_INT < 26 || try { ctx.getSystemService(NotificationManager::class.java).getNotificationChannel("svc")?.importance == NotificationManager.IMPORTANCE_NONE } catch (e: Exception) { true }
    fun shadeIntent(ctx: Context) = Intent(android.provider.Settings.ACTION_CHANNEL_NOTIFICATION_SETTINGS).putExtra(android.provider.Settings.EXTRA_APP_PACKAGE, ctx.packageName).putExtra(android.provider.Settings.EXTRA_CHANNEL_ID, "svc")
    private fun open(ctx: Context) = PendingIntent.getActivity(ctx, 0,
        Intent(ctx, MainActivity::class.java).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_SINGLE_TOP or Intent.FLAG_ACTIVITY_CLEAR_TOP),
        PendingIntent.FLAG_IMMUTABLE or PendingIntent.FLAG_UPDATE_CURRENT)
    private fun pub(ctx: Context, ch: String, text: String) = NotificationCompat.Builder(ctx, ch)
        .setSmallIcon(android.R.drawable.stat_notify_chat).setContentTitle("Talk Wi-Fi").setContentText(text).build()

    fun service(ctx: Context, inCall: Boolean): Notification {
        val stop = PendingIntent.getService(ctx, 1, Intent(ctx, TalkService::class.java).setAction("stop"), PendingIntent.FLAG_IMMUTABLE)
        return NotificationCompat.Builder(ctx, "svc").setSmallIcon(android.R.drawable.stat_notify_chat)
            .setContentTitle("Talk Wi-Fi").setContentText(if (inCall) s("call") else s("svc"))
            .setPriority(NotificationCompat.PRIORITY_MIN).setSilent(true).setOngoing(inCall).setContentIntent(open(ctx)).addAction(0, s("stop"), stop).build()
    }
    fun message(ctx: Context, id: Int, title: String, text: String): Notification {
        msgIds += id
        return NotificationCompat.Builder(ctx, "chat").setSound(tune(ctx)).setSmallIcon(android.R.drawable.stat_notify_chat)
            .setContentTitle(title).setContentText(text).setAutoCancel(true).setCategory(NotificationCompat.CATEGORY_MESSAGE)
            .setVisibility(NotificationCompat.VISIBILITY_PRIVATE).setPublicVersion(pub(ctx, "chat", s("hide")))
            .setContentIntent(open(ctx)).build()
    }
    fun simple(ctx: Context, title: String, text: String): Notification =
        NotificationCompat.Builder(ctx, "chat").setSound(tune(ctx)).setSmallIcon(android.R.drawable.stat_notify_chat).setContentTitle(title).setContentText(text)
            .setAutoCancel(true).setVisibility(NotificationCompat.VISIBILITY_PRIVATE).setPublicVersion(pub(ctx, "chat", s("hide")))
            .setContentIntent(open(ctx)).build()
    /** Приглашение в игру: на заблокированном экране — большое окно (InviteActivity), в другой программе — плашка с кнопками; сигнал повторяется 40 секунд. */
    fun game(ctx: Context, title: String, text: String): Notification {
        val fl = PendingIntent.FLAG_IMMUTABLE or PendingIntent.FLAG_UPDATE_CURRENT; val go = { n: Int, yes: Boolean -> PendingIntent.getActivity(ctx, n, Intent(ctx, InviteActivity::class.java).putExtra("yes", yes).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_CLEAR_TOP), fl) }
        val no = PendingIntent.getService(ctx, 22, Intent(ctx, TalkService::class.java).setAction("nogame"), fl)
        val n = NotificationCompat.Builder(ctx, "game").setSound(horn(ctx)).setVibrate(longArrayOf(0, 180, 90, 180, 90, 420)).setSmallIcon(android.R.drawable.stat_notify_chat).setContentTitle(title).setContentText(text)
            .setCategory(NotificationCompat.CATEGORY_CALL).setPriority(NotificationCompat.PRIORITY_MAX).setAutoCancel(true).setTimeoutAfter(40000)
            .setVisibility(NotificationCompat.VISIBILITY_PRIVATE).setPublicVersion(pub(ctx, "game", s("storm")))
            .addAction(0, s("play"), go(21, true)).addAction(0, s("no"), no).setFullScreenIntent(go(20, false), true).setContentIntent(go(20, false)).build()
        n.flags = n.flags or Notification.FLAG_INSISTENT
        return n
    }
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
    fun clearMessages(ctx: Context) { msgIds.toList().forEach { cancel(ctx, it) }; msgIds.clear(); cancel(ctx, 3); cancel(ctx, 4); cancel(ctx, 9) }
}
