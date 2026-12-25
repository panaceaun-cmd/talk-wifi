package com.talkwifi

import android.app.Application
import android.content.ComponentName
import android.content.Intent
import android.media.*
import android.net.Uri
import android.os.*
import android.speech.*
import com.google.mlkit.nl.languageid.LanguageIdentification
import com.google.mlkit.nl.translate.*

/**
 * Перевод через Google, официальными средствами и без ключей: речь из записи распознаёт служба Google на телефоне (Android 13+),
 * текст переводит Google ML Kit. Нужен интернет: распознавание идёт на сервере Google, а языки скачиваются при первом использовании.
 */
class GoogleTr(private val app: Application) : Google {
    private val main = Handler(Looper.getMainLooper())
    override fun run(uri: String, lang: String, text: String, to: String, done: (Pair<String, String>?, String) -> Unit) {
        var over = false; fun fin(r: Pair<String, String>?, e: String) = main.post { if (!over) { over = true; done(r, e) } }
        main.postDelayed({ fin(null, "net") }, 170000)                     // Google молчит — не ждём вечно
        val target = TranslateLanguage.fromLanguageTag(to.substringBefore('-')); if (target == null) { fin(null, "lang"); return }
        if (uri.isEmpty()) { translate(text, lang, target) { r, e -> fin(r?.let { text to it }, e) }; return }
        if (Build.VERSION.SDK_INT < 33) { fin(null, "old"); return }
        Thread { val pcm = try { decode(Uri.parse(uri)) } catch (e: Throwable) { null }
            main.post { if (pcm == null || pcm.size < 3200) fin(null, "hear") else hear(pcm, region(lang), services(), "hear") { x, e -> if (x.isNullOrBlank()) fin(null, e) else translate(x, lang, target) { r, e2 -> fin(r?.let { x to it }, e2) } } } }.start()
    }
    private fun translate(x: String, hint: String, to: String, done: (String?, String) -> Unit) {
        fun go(src: String) {
            if (src == to) { done(x, ""); return }
            val c = Translation.getClient(TranslatorOptions.Builder().setSourceLanguage(src).setTargetLanguage(to).build())
            c.downloadModelIfNeeded().addOnSuccessListener { c.translate(x).addOnSuccessListener { done(it, ""); c.close() }.addOnFailureListener { done(null, "no"); c.close() } }.addOnFailureListener { done(null, "net"); c.close() }
        }
        val h = TranslateLanguage.fromLanguageTag(hint.substringBefore('-')); if (h != null) { go(h); return }
        LanguageIdentification.getClient().identifyLanguage(x).addOnSuccessListener { l -> val s = TranslateLanguage.fromLanguageTag(l) ?: TranslateLanguage.fromLanguageTag(Core.lang); if (s == null) done(null, "lang") else go(s) }.addOnFailureListener { done(null, "no") }
    }
    /** «ru» → «ru-RU»: распознаванию нужна и страна. */
    private fun region(l: String): String = if ('-' in l) l else android.icu.util.ULocale.addLikelySubtags(android.icu.util.ULocale(l.ifEmpty { Core.speech() })).let { it.language + "-" + it.country }
    /** Только службы самого Google; другие распознаватели, даже если стоят по умолчанию, не используем. */
    private fun services(): List<ComponentName> = app.packageManager.queryIntentServices(Intent(RecognitionService.SERVICE_INTERFACE), 0).map { ComponentName(it.serviceInfo.packageName, it.serviceInfo.name) }
        .filter { it.packageName in GOOGLE }.sortedBy { GOOGLE.indexOf(it.packageName) }
    private fun hear(pcm: ByteArray, lang: String, l: List<ComponentName>, err: String, done: (String?, String) -> Unit) {
        val c = l.firstOrNull(); if (c == null) { done(null, err); return }
        if (Build.VERSION.SDK_INT < 33) return
        val out = StringBuilder(); var part = ""; var over = false; var r: SpeechRecognizer? = null; var pipe: Array<ParcelFileDescriptor>? = null
        fun end(e: String) { if (over) return; over = true; try { r?.destroy() } catch (x: Exception) { }; pipe?.forEach { try { it.close() } catch (x: Exception) { } }
            val x = (out.toString() + " " + part).trim(); if (x.isNotEmpty()) done(x, "") else hear(pcm, lang, l.drop(1), e, done) }
        fun text(b: Bundle?) = b?.getStringArrayList(SpeechRecognizer.RESULTS_RECOGNITION)?.firstOrNull() ?: ""
        try {
            val p = ParcelFileDescriptor.createPipe(); pipe = p; r = SpeechRecognizer.createSpeechRecognizer(app, c)
            r.setRecognitionListener(object : RecognitionListener {
                override fun onReadyForSpeech(b: Bundle?) {}
                override fun onBeginningOfSpeech() {}
                override fun onRmsChanged(v: Float) {}
                override fun onBufferReceived(b: ByteArray?) {}
                override fun onEndOfSpeech() {}
                override fun onEvent(t: Int, b: Bundle?) {}
                override fun onPartialResults(b: Bundle?) { text(b).let { if (it.isNotBlank()) part = it } }
                override fun onSegmentResults(b: Bundle) { text(b).let { if (it.isNotBlank()) out.append(' ').append(it) }; part = "" }
                override fun onEndOfSegmentedSession() = end("hear")
                override fun onResults(b: Bundle?) { text(b).let { if (it.isNotBlank()) out.append(' ').append(it) }; part = ""; end("hear") }
                override fun onError(e: Int) = end(when (e) { SpeechRecognizer.ERROR_NETWORK, SpeechRecognizer.ERROR_NETWORK_TIMEOUT, SpeechRecognizer.ERROR_SERVER, SpeechRecognizer.ERROR_SERVER_DISCONNECTED -> "net"; SpeechRecognizer.ERROR_LANGUAGE_NOT_SUPPORTED, SpeechRecognizer.ERROR_LANGUAGE_UNAVAILABLE -> "lang"; SpeechRecognizer.ERROR_NO_MATCH, SpeechRecognizer.ERROR_SPEECH_TIMEOUT -> "hear"; else -> "no" })
            })
            r.startListening(Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH).putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL, RecognizerIntent.LANGUAGE_MODEL_FREE_FORM).putExtra(RecognizerIntent.EXTRA_LANGUAGE, lang).putExtra(RecognizerIntent.EXTRA_PARTIAL_RESULTS, true)
                .putExtra(RecognizerIntent.EXTRA_AUDIO_SOURCE, p[0]).putExtra(RecognizerIntent.EXTRA_AUDIO_SOURCE_CHANNEL_COUNT, 1).putExtra(RecognizerIntent.EXTRA_AUDIO_SOURCE_ENCODING, AudioFormat.ENCODING_PCM_16BIT).putExtra(RecognizerIntent.EXTRA_AUDIO_SOURCE_SAMPLING_RATE, RATE)
                .putExtra(RecognizerIntent.EXTRA_SEGMENTED_SESSION, RecognizerIntent.EXTRA_AUDIO_SOURCE))                      // запись целиком, а не до первой паузы
            Thread { try { ParcelFileDescriptor.AutoCloseOutputStream(p[1]).use { o -> val tail = ByteArray(RATE); var i = 0; val all = pcm + tail; while (i < all.size && !over) { val n = minOf(3200, all.size - i); o.write(all, i, n); i += n; Thread.sleep(95) } } } catch (e: Exception) { } }.start()      // в темпе речи: при быстрой подаче Google теряет слова
            main.postDelayed({ end("net") }, pcm.size / (RATE * 2) * 1000L * 3 / 2 + 25000)
        } catch (e: Throwable) { end("no") }
    }
    /** Запись → PCM 16 кГц моно, 16 бит. */
    private fun decode(u: Uri): ByteArray {
        val ex = MediaExtractor(); app.contentResolver.openFileDescriptor(u, "r")!!.use { ex.setDataSource(it.fileDescriptor) }
        val i = (0 until ex.trackCount).first { ex.getTrackFormat(it).getString(MediaFormat.KEY_MIME)!!.startsWith("audio/") }; val f = ex.getTrackFormat(i); ex.selectTrack(i)
        val d = MediaCodec.createDecoderByType(f.getString(MediaFormat.KEY_MIME)!!); d.configure(f, null, null, 0); d.start(); var rate = f.getInteger(MediaFormat.KEY_SAMPLE_RATE); var ch = f.getInteger(MediaFormat.KEY_CHANNEL_COUNT)
        val out = java.io.ByteArrayOutputStream(); val info = MediaCodec.BufferInfo(); var eos = false; var pos = 0.0; var sum = 0; var cnt = 0
        try { while (true) {
            if (!eos) { val b = d.dequeueInputBuffer(10000); if (b >= 0) { val n = ex.readSampleData(d.getInputBuffer(b)!!, 0); if (n < 0) { eos = true; d.queueInputBuffer(b, 0, 0, 0, MediaCodec.BUFFER_FLAG_END_OF_STREAM) } else { d.queueInputBuffer(b, 0, n, ex.sampleTime, 0); ex.advance() } } }
            val o = d.dequeueOutputBuffer(info, 10000)
            if (o == MediaCodec.INFO_OUTPUT_FORMAT_CHANGED) { rate = d.outputFormat.getInteger(MediaFormat.KEY_SAMPLE_RATE); ch = d.outputFormat.getInteger(MediaFormat.KEY_CHANNEL_COUNT) }
            else if (o >= 0) {
                val s = d.getOutputBuffer(o)!!.order(java.nio.ByteOrder.LITTLE_ENDIAN).asShortBuffer(); val step = RATE.toDouble() / rate
                for (k in 0 until info.size / 2 / ch) { var v = 0; for (c in 0 until ch) v += s.get(k * ch + c); sum += v / ch; cnt++; pos += step; while (pos >= 1) { pos -= 1; val x = if (cnt > 0) sum / cnt else 0; out.write(x and 255); out.write((x shr 8) and 255); if (pos < 1) { sum = 0; cnt = 0 } } }
                d.releaseOutputBuffer(o, false); if (info.flags and MediaCodec.BUFFER_FLAG_END_OF_STREAM != 0) break; if (out.size() > RATE * 2 * 620) break
            }
        } } finally { try { d.stop() } catch (e: Exception) { }; d.release(); ex.release() }
        return out.toByteArray()
    }
    companion object {
        private const val RATE = 16000
        private val GOOGLE = listOf("com.google.android.googlequicksearchbox", "com.google.android.tts", "com.google.android.as")
        /** Языки переводчика — для списка выбора. */
        val langs: List<String> by lazy { TranslateLanguage.getAllLanguages().toList() }
    }
}
