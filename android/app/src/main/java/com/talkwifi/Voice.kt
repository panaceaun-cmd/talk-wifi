package com.talkwifi

import android.annotation.SuppressLint
import android.content.Context
import android.media.*
import java.util.concurrent.ArrayBlockingQueue

/** IMA ADPCM: 4 бита на отсчёт. Состояние кодера записано в заголовок каждого кадра, поэтому потеря пакета не ломает звук дальше. */
class Adpcm {
    companion object {
        private val STEPS = intArrayOf(7, 8, 9, 10, 11, 12, 13, 14, 16, 17, 19, 21, 23, 25, 28, 31, 34, 37, 41, 45, 50, 55, 60, 66, 73, 80, 88, 97, 107, 118, 130, 143, 157, 173, 190, 209, 230, 253, 279, 307, 337, 371, 408, 449, 494, 544, 598, 658, 724, 796, 876, 963, 1060, 1166, 1282, 1411, 1552, 1707, 1878, 2066, 2272, 2499, 2749, 3024, 3327, 3660, 4026, 4428, 4871, 5358, 5894, 6484, 7132, 7845, 8630, 9493, 10442, 11487, 12635, 13899, 15289, 16818, 18500, 20350, 22385, 24623, 27086, 29794, 32767)
        private val ADJ = intArrayOf(-1, -1, -1, -1, 2, 4, 6, 8)
    }
    private var pred = 0
    private var idx = 0

    fun encode(pcm: ShortArray): ByteArray {
        val out = ByteArray(4 + pcm.size / 2)
        out[0] = (pred and 0xff).toByte(); out[1] = ((pred shr 8) and 0xff).toByte(); out[2] = idx.toByte()
        for (i in pcm.indices) {
            var diff = pcm[i] - pred; var code = 0
            if (diff < 0) { code = 8; diff = -diff }
            var step = STEPS[idx]; var vp = step shr 3
            if (diff >= step) { code = code or 4; diff -= step; vp += step }
            step = step shr 1
            if (diff >= step) { code = code or 2; diff -= step; vp += step }
            step = step shr 1
            if (diff >= step) { code = code or 1; vp += step }
            pred = (pred + if (code and 8 != 0) -vp else vp).coerceIn(-32768, 32767)
            idx = (idx + ADJ[code and 7]).coerceIn(0, 88)
            val o = 4 + i / 2
            out[o] = if (i % 2 == 0) code.toByte() else (out[o].toInt() or (code shl 4)).toByte()
        }
        return out
    }
    fun decode(b: ByteArray): ShortArray {
        if (b.size < 5) return ShortArray(0)
        var p = ((b[1].toInt() shl 8) or (b[0].toInt() and 0xff)).toShort().toInt()
        var ix = (b[2].toInt() and 0xff).coerceIn(0, 88)
        val n = (b.size - 4) * 2; val out = ShortArray(n)
        for (i in 0 until n) {
            val byte = b[4 + i / 2].toInt() and 0xff
            val code = if (i % 2 == 0) byte and 0x0f else byte shr 4
            val step = STEPS[ix]; var vp = step shr 3
            if (code and 4 != 0) vp += step
            if (code and 2 != 0) vp += step shr 1
            if (code and 1 != 0) vp += step shr 2
            p = (p + if (code and 8 != 0) -vp else vp).coerceIn(-32768, 32767)
            ix = (ix + ADJ[code and 7]).coerceIn(0, 88)
            out[i] = p.toShort()
        }
        return out
    }
}

/** Голос для звонков «через сеть» (1:1 и группа): WebRTC так не умеет, поэтому звук идёт своими кадрами по 40 мс, 16 кГц. Голоса нескольких людей смешиваются. */
class RelayVoice(private val ctx: Context, private val onFrame: (ByteArray) -> Unit) {
    @Volatile var muted = false
    @Volatile private var running = false
    private val rate = 16000
    private val frame = 640                                   // 40 мс
    /** Кадры одного собеседника. Начинаем с небольшим запасом; иссякло посреди речи — сеть неровная, запас больше (до 240 мс); накопилось лишнее — догоняем. */
    private class Src { private val q = ArrayBlockingQueue<ShortArray>(24); private var need = 2; private var on = false; private var calm = 0
        fun put(p: ShortArray) { if (!q.offer(p)) { q.poll(); q.offer(p) } }
        fun next(): ShortArray? { if (!on) { if (q.size < need) return null; on = true }; val p = q.poll(); if (p == null) { on = false; need = minOf(6, need + 1); calm = 0; return null }; if (++calm > 750 && need > 2) { need--; calm = 0 }; if (q.size > need + 3) q.poll(); return p } }
    private val sources = java.util.concurrent.ConcurrentHashMap<String, Src>()
    private val decoders = java.util.concurrent.ConcurrentHashMap<String, Adpcm>()
    private var rec: AudioRecord? = null
    private var trk: AudioTrack? = null
    private var oldMode = AudioManager.MODE_NORMAL

    @SuppressLint("MissingPermission")
    fun start() {
        running = true
        val am = ctx.getSystemService(AudioManager::class.java)
        oldMode = am.mode; am.mode = AudioManager.MODE_IN_COMMUNICATION
        val inBuf = maxOf(AudioRecord.getMinBufferSize(rate, AudioFormat.CHANNEL_IN_MONO, AudioFormat.ENCODING_PCM_16BIT), frame * 4)
        rec = AudioRecord(MediaRecorder.AudioSource.VOICE_COMMUNICATION, rate, AudioFormat.CHANNEL_IN_MONO, AudioFormat.ENCODING_PCM_16BIT, inBuf)
        val outBuf = maxOf(AudioTrack.getMinBufferSize(rate, AudioFormat.CHANNEL_OUT_MONO, AudioFormat.ENCODING_PCM_16BIT), frame * 4)
        trk = AudioTrack.Builder()
            .setAudioAttributes(AudioAttributes.Builder().setUsage(AudioAttributes.USAGE_VOICE_COMMUNICATION).setContentType(AudioAttributes.CONTENT_TYPE_SPEECH).build())
            .setAudioFormat(AudioFormat.Builder().setSampleRate(rate).setEncoding(AudioFormat.ENCODING_PCM_16BIT).setChannelMask(AudioFormat.CHANNEL_OUT_MONO).build())
            .setBufferSizeInBytes(outBuf).setTransferMode(AudioTrack.MODE_STREAM).build().also { it.play() }
        try { rec?.startRecording() } catch (e: Exception) { }     // микрофон занят: собеседников всё равно слышно
        Thread {                                               // микрофон -> кадры
            val enc = Adpcm(); val buf = ShortArray(frame)
            while (running) {
                var got = 0
                while (got < frame && running) { val r = rec?.read(buf, got, frame - got) ?: -1; if (r <= 0) { try { Thread.sleep(40) } catch (e: InterruptedException) { }; break }; got += r }
                if (got == frame && !muted) { ScreenRec.mine(buf, rate); onFrame(enc.encode(buf)) }
            }
        }.start()
        Thread {                                               // кадры всех собеседников -> смесь -> динамик (запись в AudioTrack задаёт темп)
            val mix = IntArray(frame)
            while (running) {
                java.util.Arrays.fill(mix, 0)
                for (q in sources.values) { val p = q.next() ?: continue; for (i in 0 until minOf(frame, p.size)) mix[i] += p[i].toInt() }
                val out = ShortArray(frame) { mix[it].coerceIn(-32768, 32767).toShort() }
                if (sources.isNotEmpty()) ScreenRec.far(out, rate); trk?.write(out, 0, frame)
            }
        }.start()
    }
    fun play(from: String, b: ByteArray) {
        if (b.size < 6 || b.size > 2000) return
        val pcm = decoders.getOrPut(from) { Adpcm() }.decode(b)
        sources.getOrPut(from) { Src() }.put(pcm)
    }
    fun drop(from: String) { sources.remove(from); decoders.remove(from) }
    fun stop() {
        running = false
        try { rec?.stop() } catch (e: Exception) { }
        rec?.release(); trk?.release(); rec = null; trk = null
        try { ctx.getSystemService(AudioManager::class.java).mode = oldMode } catch (e: Exception) { }
    }
}
