package com.talkwifi

import android.app.Activity
import android.content.pm.ActivityInfo
import android.content.res.Configuration
import android.os.Build
import android.os.Handler
import android.os.Looper

/**
 * Окно Android «Показать экран?» на телефоне, лежащем боком, не помещается по высоте: кнопка согласия уходит за край.
 * Само окно менять нельзя, поэтому на время вопроса экран ставится стоя, а после ответа возвращается как был.
 */
object Upright {
    private val main = Handler(Looper.getMainLooper())
    private fun side(a: Activity) = a.resources.configuration.orientation == Configuration.ORIENTATION_LANDSCAPE
    private fun whenSide(a: Activity, land: Boolean, left: Int, f: () -> Unit) { if (left <= 0 || side(a) == land) main.postDelayed({ if (!a.isDestroyed) f() }, 120) else main.postDelayed({ whenSide(a, land, left - 1, f) }, 60) }
    private var turned = false; private var was = ActivityInfo.SCREEN_ORIENTATION_UNSPECIFIED
    fun ask(a: Activity, f: () -> Unit) {
        turned = false
        if (!side(a) || a.resources.configuration.smallestScreenWidthDp >= 600 || Build.VERSION.SDK_INT == 26) { f(); return }      // на планшете места хватает; Android 8.0 не даёт прозрачному окну поворот
        try { was = a.requestedOrientation; a.requestedOrientation = ActivityInfo.SCREEN_ORIENTATION_PORTRAIT; turned = true } catch (e: Exception) { f(); return }
        whenSide(a, false, 20, f)
    }
    /** Ответ получен: возвращаем поворот и только потом продолжаем, чтобы запись сразу пошла в нужном положении. */
    fun done(a: Activity, f: () -> Unit) { if (!turned) { f(); return }; turned = false; try { a.requestedOrientation = was } catch (e: Exception) { }; whenSide(a, true, 25, f) }
}
