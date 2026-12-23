package com.talkwifi

import android.util.Base64
import org.json.JSONObject
import java.security.SecureRandom
import java.util.concurrent.ConcurrentHashMap
import javax.crypto.Cipher
import javax.crypto.Mac
import javax.crypto.spec.GCMParameterSpec
import javax.crypto.spec.SecretKeySpec

/**
 * Номер телефона как способ найти человека. Сам номер никуда не публикуется: из него медленно вычисляются «ящик» и ключ к нему,
 * поэтому написать в ящик и прочитать письмо может только тот, кто знает номер. Соответствует phone.js в Windows.
 */
object Phone {
    private val TWO = "20 27 30 31 32 33 34 36 39 40 41 43 44 45 46 47 48 49 51 52 53 54 55 56 57 58 60 61 62 63 64 65 66 81 82 84 86 90 91 92 93 94 95 98".split(" ").toSet()
    private fun cc(e: String) = if (e[1] == '1' || e[1] == '7') e.substring(1, 2) else if (e.substring(1, 3) in TWO) e.substring(1, 3) else e.substring(1, 4)
    /** «612 34 56 78» → «+34612345678» (код страны берётся из своего номера). "" — непонятный номер. */
    fun norm(raw: String, own: String = ""): String {
        var s = raw.replace(Regex("[\\s().\\-\\u00a0\\u2010-\\u2015/]"), ""); if (s.startsWith("00")) s = "+" + s.drop(2)
        if (!s.startsWith("+")) {
            if (own.isEmpty() || !Regex("[0-9]{6,13}").matches(s)) return ""
            val c = cc(own); if (c == "7" && s.length == 11 && s[0] == '8') s = s.drop(1) else if (c != "39") s = s.trimStart('0')
            s = "+$c$s"
        }
        return if (Regex("\\+[1-9][0-9]{7,14}").matches(s)) s else ""
    }
    class Box(val topic: String, val key: SecretKeySpec)
    private val cache = ConcurrentHashMap<String, Box>()
    fun ready(ph: String): Box? = cache[ph]
    /** PBKDF2-HMAC-SHA256, 60 000 повторов: долго, поэтому не в главном потоке. Своя запись — на Android 7 готовой нет. */
    fun box(ph: String): Box = cache.getOrPut(ph) {
        val mac = Mac.getInstance("HmacSHA256").apply { init(SecretKeySpec(ph.toByteArray(), "HmacSHA256")) }
        var out = ByteArray(0)
        for (i in 1..2) {
            var u = mac.doFinal("tw-num|v1".toByteArray() + byteArrayOf(0, 0, 0, i.toByte())); val t = u.copyOf()
            repeat(59999) { u = mac.doFinal(u); for (k in t.indices) t[k] = (t[k].toInt() xor u[k].toInt()).toByte() }
            out += t
        }
        Box("tw1/n/" + out.copyOf(20).joinToString("") { "%02x".format(it) }, SecretKeySpec(out.copyOfRange(20, 52), "AES"))
    }
    private fun signed(to: String, j: JSONObject) = listOf("tw-num", to, j.optString("k"), j.optString("e"), j.optString("n"), j.optString("ph")).joinToString("|").toByteArray()
    /** Письмо владельцу номера to: моя подписанная карточка. */
    fun seal(to: String, card: JSONObject): ByteArray {
        val iv = ByteArray(12).also { SecureRandom().nextBytes(it) }; val j = JSONObject(card.toString())
        j.put("sig", Base64.encodeToString(Ident.sign(signed(to, card)), Base64.NO_WRAP))
        return iv + Cipher.getInstance("AES/GCM/NoPadding").apply { init(Cipher.ENCRYPT_MODE, box(to).key, GCMParameterSpec(128, iv)) }.doFinal(j.toString().toByteArray())
    }
    fun open(me: String, b: ByteArray): JSONObject? = try {
        val j = JSONObject(String(Cipher.getInstance("AES/GCM/NoPadding").apply { init(Cipher.DECRYPT_MODE, box(me).key, GCMParameterSpec(128, b, 0, 12)) }.doFinal(b, 12, b.size - 12)))
        if (Ident.verify(Base64.decode(j.getString("k"), Base64.NO_WRAP), signed(me, j), Base64.decode(j.getString("sig"), Base64.NO_WRAP))) j else null
    } catch (e: Exception) { null }
}
