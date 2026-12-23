package com.talkwifi

import android.content.Context
import android.security.keystore.KeyGenParameterSpec
import android.security.keystore.KeyProperties
import org.json.JSONObject
import java.io.File
import java.security.KeyStore
import javax.crypto.Cipher
import javax.crypto.KeyGenerator
import javax.crypto.SecretKey
import javax.crypto.spec.GCMParameterSpec

/** Все данные на телефоне (история, контакты, журнал звонков, фото) шифруются AES-256-GCM; ключ лежит в Android Keystore и не покидает телефон. */
class Store(private val ctx: Context) {
    private val alias = "tw_hist"

    private fun key(): SecretKey {
        val ks = KeyStore.getInstance("AndroidKeyStore").apply { load(null) }
        (ks.getKey(alias, null) as? SecretKey)?.let { return it }
        val g = KeyGenerator.getInstance(KeyProperties.KEY_ALGORITHM_AES, "AndroidKeyStore")
        g.init(KeyGenParameterSpec.Builder(alias, KeyProperties.PURPOSE_ENCRYPT or KeyProperties.PURPOSE_DECRYPT)
            .setBlockModes(KeyProperties.BLOCK_MODE_GCM).setEncryptionPaddings(KeyProperties.ENCRYPTION_PADDING_NONE).setKeySize(256).build())
        return g.generateKey()
    }
    /** Сначала во временный файл, потом подмена: если телефон выключится посреди записи, старые данные целы. */
    @Synchronized fun writeBlob(name: String, data: ByteArray): Boolean = try {
        val c = Cipher.getInstance("AES/GCM/NoPadding").apply { init(Cipher.ENCRYPT_MODE, key()) }
        val f = File(ctx.filesDir, name); val tmp = File(ctx.filesDir, "$name.tmp"); tmp.writeBytes(c.iv + c.doFinal(data)); tmp.renameTo(f)
    } catch (e: Exception) { false }
    fun readBlob(name: String): ByteArray? = try {
        val d = File(ctx.filesDir, name).readBytes()
        Cipher.getInstance("AES/GCM/NoPadding").apply { init(Cipher.DECRYPT_MODE, key(), GCMParameterSpec(128, d.copyOfRange(0, 12))) }.doFinal(d, 12, d.size - 12)
    } catch (e: Exception) { null }
    fun deleteBlob(name: String) { try { File(ctx.filesDir, name).delete() } catch (e: Exception) { } }

    fun load(): JSONObject? = readBlob("history.bin")?.let { try { JSONObject(String(it)) } catch (e: Exception) { null } }
    // ---- переписка: у каждого чата свой файл, чтобы длинная история не переписывалась целиком ----
    private fun chatName(k: String) = "chat_" + java.security.MessageDigest.getInstance("SHA-256").digest(k.toByteArray()).take(12).joinToString("") { "%02x".format(it) } + ".bin"
    fun saveChat(k: String, m: org.json.JSONArray): Boolean = if (m.length() == 0) { deleteBlob(chatName(k)); true } else writeBlob(chatName(k), JSONObject().put("k", k).put("m", m).toString().toByteArray())
    fun loadChats(): List<JSONObject> = (ctx.filesDir.listFiles() ?: emptyArray()).filter { it.name.startsWith("chat_") && it.name.endsWith(".bin") }.mapNotNull { f -> readBlob(f.name)?.let { try { JSONObject(String(it)) } catch (e: Exception) { null } } }
    fun save(o: JSONObject) = writeBlob("history.bin", o.toString().toByteArray())
}
