package com.talkwifi

import android.annotation.SuppressLint
import android.media.AudioAttributes
import android.media.AudioFormat
import android.media.AudioPlaybackCaptureConfiguration
import android.media.AudioRecord
import android.media.projection.MediaProjection
import android.os.Build
import java.nio.ByteBuffer
import java.nio.ByteOrder

/**
 * Звук экрана: то, что играют другие программы, подмешивается к микрофону, и собеседник слышит это вместе с голосом.
 * Голос самого собеседника Android сюда не отдаёт (у звонков другое назначение звука), поэтому эха нет.
 * Программы, запретившие запись (платное видео, некоторые плееры), остаются беззвучными: так решают их авторы.
 */
class ScreenSound private constructor(private val r: AudioRecord) {
    companion object {
        @Volatile var on = true; @Volatile var micOff = false
        private const val RATE = 48000; private const val CAP = RATE / 2           // запас — полсекунды
        private val buf = ShortArray(CAP); private var head = 0L; private var tail = 0.0; @Volatile private var live: ScreenSound? = null
        @SuppressLint("MissingPermission")
        fun start(p: MediaProjection): ScreenSound? {
            if (Build.VERSION.SDK_INT < 29) return null
            return try {
                val c = AudioPlaybackCaptureConfiguration.Builder(p).addMatchingUsage(AudioAttributes.USAGE_MEDIA).addMatchingUsage(AudioAttributes.USAGE_GAME).addMatchingUsage(AudioAttributes.USAGE_UNKNOWN).build()
                val r = AudioRecord.Builder().setAudioPlaybackCaptureConfig(c).setAudioFormat(AudioFormat.Builder().setEncoding(AudioFormat.ENCODING_PCM_16BIT).setSampleRate(RATE).setChannelMask(AudioFormat.CHANNEL_IN_MONO).build()).setBufferSizeInBytes(RATE / 5 * 2).build()
                r.startRecording(); if (r.recordingState != AudioRecord.RECORDSTATE_RECORDING) { r.release(); return null }
                synchronized(buf) { head = 0; tail = 0.0 }; ScreenSound(r).also { live = it; it.run() }
            } catch (e: Throwable) { null }
        }
        /** Вызывается для каждых 10 мс микрофона, до отправки. */
        fun mix(b: ByteBuffer, ch: Int, rate: Int, bytes: Int) {
            val s = live; if (s == null && !micOff) return; val out = b.duplicate().order(ByteOrder.LITTLE_ENDIAN); out.position(0); val sb = out.asShortBuffer(); val n = minOf(bytes / 2, sb.limit()); val step = RATE.toDouble() / rate
            synchronized(buf) {
                val need = n / ch * step; if (head - tail > CAP - need || head - tail > RATE / 8 + need) tail = maxOf(0.0, head - need - RATE / 25)      // отстали — догоняем: задержка не больше 0,1 с
                val play = s != null && on && head - tail >= need
                for (i in 0 until n / ch) { val x = if (play) { val v = buf[(tail.toLong() % CAP).toInt()].toInt(); tail += step; v } else 0
                    for (c in 0 until ch) { val k = i * ch + c; sb.put(k, ((if (micOff) 0 else sb.get(k).toInt()) + x * 4 / 5).coerceIn(-32768, 32767).toShort()) } }
            }
        }
    }
    @Volatile private var go = true
    private fun run() = Thread({ val t = ShortArray(RATE / 100); android.os.Process.setThreadPriority(android.os.Process.THREAD_PRIORITY_AUDIO)
        while (go) { val n = r.read(t, 0, t.size); if (n <= 0) { if (n < 0) break; continue }; synchronized(buf) { for (i in 0 until n) buf[((head + i) % CAP).toInt()] = t[i]; head += n } } }, "scr-snd").start()
    fun stop() { go = false; if (live === this) live = null; try { r.stop() } catch (e: Throwable) { }; try { r.release() } catch (e: Throwable) { } }
}
