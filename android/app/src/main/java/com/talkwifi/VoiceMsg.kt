package com.talkwifi

import android.content.Context
import android.media.*
import android.net.Uri
import android.os.Build
import android.speech.tts.TextToSpeech
import androidx.compose.runtime.*

/** Запись голосового: кнопку держат — пишем, отпустили — отправляем. */
object Rec {
    var on by mutableStateOf(false); var off by mutableStateOf(false); var at by mutableLongStateOf(0L)
    private var r: MediaRecorder? = null; private var f: java.io.File? = null
    fun start(ctx: Context): Boolean {
        if (on) return false; Player.stop(); val x = Core.newVoice()
        return try {
            @Suppress("DEPRECATION") val m = if (Build.VERSION.SDK_INT >= 31) MediaRecorder(ctx) else MediaRecorder(); r = m; f = x
            m.setAudioSource(MediaRecorder.AudioSource.MIC); m.setOutputFormat(MediaRecorder.OutputFormat.MPEG_4); m.setAudioEncoder(MediaRecorder.AudioEncoder.AAC); m.setAudioChannels(1); m.setAudioSamplingRate(44100); m.setAudioEncodingBitRate(48000); m.setMaxDuration(600000)
            m.setOutputFile(x.path); m.prepare(); m.start(); at = System.currentTimeMillis(); off = false; on = true; true
        } catch (e: Exception) { try { r?.release() } catch (x2: Exception) { }; r = null; x.delete(); false }
    }
    /** Возвращает запись и её длину в секундах; null — отменена или слишком короткая. */
    fun stop(keep: Boolean): Pair<java.io.File, Int>? {
        if (!on) return null; on = false; val ms = System.currentTimeMillis() - at; val x = f; val good = try { r?.stop(); true } catch (e: Exception) { false }; try { r?.release() } catch (e: Exception) { }; r = null; f = null
        if (x == null || !good || !keep || ms < 700) { x?.delete(); return null }; return x to maxOf(1, ((ms + 500) / 1000).toInt())
    }
}
/** Прослушивание голосовых. */
object Player {
    var id by mutableStateOf(""); var playing by mutableStateOf(false); var pos by mutableIntStateOf(0); var rate by mutableFloatStateOf(1f)
    private var p: MediaPlayer? = null
    fun toggle(ctx: Context, key: String, uri: String): Boolean {
        val m = p; if (id == key && m != null) { try { if (m.isPlaying) { m.pause(); playing = false } else { m.start(); speed(); playing = true } } catch (e: Exception) { stop() }; return true }
        stop(); return try {
            val n = MediaPlayer(); n.setAudioAttributes(AudioAttributes.Builder().setUsage(AudioAttributes.USAGE_MEDIA).setContentType(AudioAttributes.CONTENT_TYPE_SPEECH).build()); n.setDataSource(ctx, Uri.parse(uri)); n.setOnCompletionListener { stop() }; n.setOnErrorListener { _, _, _ -> stop(); true }
            n.prepare(); p = n; n.start(); id = key; playing = true; speed(); true
        } catch (e: Exception) { stop(); false }
    }
    private fun speed() { try { p?.let { it.playbackParams = it.playbackParams.setSpeed(rate) } } catch (e: Exception) { } }
    fun faster() { rate = if (rate == 1f) 1.5f else if (rate == 1.5f) 2f else 1f; if (playing) speed() }
    fun seek(k: Float) { try { p?.let { it.seekTo((it.duration * k).toInt().coerceAtLeast(0)); pos = it.currentPosition } } catch (e: Exception) { } }
    fun look() { try { pos = p?.currentPosition ?: 0 } catch (e: Exception) { } }
    fun stop() { try { p?.release() } catch (e: Exception) { }; p = null; id = ""; playing = false; pos = 0 }
}
/** Озвучка перевода голосом Google. */
object Speaker {
    private var t: TextToSpeech? = null; private var ready = false; private var next: (() -> Unit)? = null
    fun say(ctx: Context, x: String, l: String, bad: () -> Unit) {
        val go = { val e = t; val r = try { e?.setLanguage(java.util.Locale.forLanguageTag(l)) ?: -2 } catch (y: Exception) { -2 }
            if (r < 0) { bad(); if (r == TextToSpeech.LANG_MISSING_DATA) try { ctx.startActivity(android.content.Intent(TextToSpeech.Engine.ACTION_INSTALL_TTS_DATA).addFlags(android.content.Intent.FLAG_ACTIVITY_NEW_TASK)) } catch (y: Exception) { } }
            else x.chunked(TextToSpeech.getMaxSpeechInputLength() - 10).forEachIndexed { i, s -> e!!.speak(s, if (i == 0) TextToSpeech.QUEUE_FLUSH else TextToSpeech.QUEUE_ADD, null, "t$i") } }
        if (ready) { go(); return }; next = go; if (t != null) return
        val g = "com.google.android.tts"; val has = ctx.packageManager.queryIntentServices(android.content.Intent("android.intent.action.TTS_SERVICE"), 0).any { it.serviceInfo.packageName == g }; if (!has) { next = null; bad(); return }
        t = TextToSpeech(ctx.applicationContext, { s -> if (s == TextToSpeech.SUCCESS) { ready = true; next?.invoke() } else { t = null; bad() }; next = null }, g)
    }
    fun stop() { try { t?.stop() } catch (e: Exception) { } }
}
