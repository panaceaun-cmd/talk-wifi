package com.talkwifi

import android.accessibilityservice.AccessibilityService
import android.accessibilityservice.GestureDescription
import android.annotation.SuppressLint
import android.content.Context
import android.graphics.Color
import android.graphics.Path
import android.graphics.PixelFormat
import android.graphics.drawable.GradientDrawable
import android.hardware.display.DisplayManager
import android.os.Build
import android.os.Bundle
import android.os.Handler
import android.os.Looper
import android.util.DisplayMetrics
import android.view.Display
import android.view.Gravity
import android.view.MotionEvent
import android.view.View
import android.view.WindowManager
import android.view.accessibility.AccessibilityEvent
import android.view.accessibility.AccessibilityNodeInfo
import android.widget.Button
import android.widget.LinearLayout
import android.widget.TextView
import org.json.JSONArray
import org.webrtc.EglBase
import org.webrtc.RendererCommon
import org.webrtc.SurfaceViewRenderer
import org.webrtc.VideoTrack

/**
 * «Управление этим телефоном»: касается экрана за собеседника, которому хозяин сам открыл доступ. Включает её только хозяин в настройках Android.
 * Работает, только пока идёт управление (Remote.ses); содержимое экрана не читает и никуда не передаёт. Когда доступов не осталось — выключает себя.
 */
class ControlService : AccessibilityService(), Hands {
    private val main = Handler(Looper.getMainLooper())
    override fun onServiceConnected() { Core.rc.hands = this; Core.rc.handsOn = true }
    override fun onAccessibilityEvent(e: AccessibilityEvent?) {}
    override fun onInterrupt() {}
    override fun onDestroy() { hide(); if (Core.rc.hands === this) { Core.rc.stop(false); Core.rc.hands = null; Core.rc.handsOn = false }; super.onDestroy() }
    override fun off() { hide(); try { disableSelf() } catch (e: Exception) { }; Core.rc.hands = null; Core.rc.handsOn = false }
    override fun begin(addr: String) { q.clear(); busy = false; show(addr) }
    override fun end() { q.clear(); hide() }

    // ---- касания ----
    private val q = ArrayDeque<GestureDescription>(); private var busy = false
    private fun size(): Pair<Int, Int> { val m = DisplayMetrics(); @Suppress("DEPRECATION") getSystemService(DisplayManager::class.java).getDisplay(Display.DEFAULT_DISPLAY).getRealMetrics(m); return m.widthPixels to m.heightPixels }
    override fun input(l: JSONArray) { for (i in 0 until l.length()) try { one(l.getJSONArray(i)) } catch (e: Exception) { } }
    private fun one(e: JSONArray) {
        val (w, h) = size(); fun f(x: Double) = if (x.isNaN()) 0f else x.coerceIn(0.0, 1.0).toFloat()
        when (e.getString(0)) {
            "p" -> { val p = e.getJSONArray(1); if (p.length() == 0 || p.length() > 500) return; val path = Path(); var t = 1L
                for (i in 0 until p.length()) { val a = p.getJSONArray(i); val x = f(a.getDouble(0)) * (w - 1); val y = f(a.getDouble(1)) * (h - 1); if (i == 0) path.moveTo(x, y) else path.lineTo(x, y); t = a.optLong(2, 1) }
                stroke(path, t.coerceIn(1, 20000)) }
            "w" -> { val d = (e.getDouble(1) / 600 * h / 2).coerceIn(-h * 0.4, h * 0.4).toFloat(); val x = f(e.optDouble(2, 0.5)) * (w - 1); val y = f(e.optDouble(3, 0.5)) * (h - 1); if (kotlin.math.abs(d) > 8) stroke(Path().apply { moveTo(x, (y - d / 2).coerceIn(h * 0.08f, h * 0.92f)); lineTo(x, (y + d / 2).coerceIn(h * 0.08f, h * 0.92f)) }, 180) }
            "t" -> text(e.getString(1).take(2000))
            "a" -> when (e.getString(1)) { "back" -> performGlobalAction(GLOBAL_ACTION_BACK); "home" -> performGlobalAction(GLOBAL_ACTION_HOME); "recent" -> performGlobalAction(GLOBAL_ACTION_RECENTS); "shade" -> performGlobalAction(GLOBAL_ACTION_NOTIFICATIONS); "del" -> text(null); "enter" -> enter() }
        }
    }
    /** Новое касание прервало бы предыдущее, поэтому они идут по очереди. */
    private fun stroke(p: Path, ms: Long) { if (q.size < 40) q.add(GestureDescription.Builder().addStroke(GestureDescription.StrokeDescription(p, 0, ms)).build()); next() }
    private fun next() {
        if (busy || Core.rc.ses == null) return; val g = q.removeFirstOrNull() ?: return; busy = true; val cb = object : GestureResultCallback() { override fun onCompleted(d: GestureDescription?) { busy = false; next() }; override fun onCancelled(d: GestureDescription?) { busy = false; next() } }
        if (!dispatchGesture(g, cb, main)) { busy = false; next() }
    }

    // ---- текст: вставляем в поле, где стоит курсор ----
    private var pwNode: AccessibilityNodeInfo? = null; private var pw = ""
    private fun field() = findFocus(AccessibilityNodeInfo.FOCUS_INPUT)?.takeIf { it.isEditable }
    private fun text(x: String?) {
        val n = field() ?: return; n.refresh(); var at: Int; val now: String
        if (n.isPassword) { if (n != pwNode) { pwNode = n; pw = "" }; now = if (x == null) pw.dropLast(1) else pw + x; pw = now; at = now.length }      // пароль система не показывает: помним набранное сами
        else {
            val was = if (Build.VERSION.SDK_INT >= 26 && n.isShowingHintText) "" else n.text?.toString() ?: ""; val b = n.textSelectionEnd.let { if (it in 0..was.length) it else was.length }; val a = n.textSelectionStart.let { if (it in 0..b) it else b }
            if (x == null) { if (was.isEmpty()) return; val s = if (a < b) a else if (a > 0) was.offsetByCodePoints(a, -1) else 0; now = was.substring(0, s) + was.substring(b); at = s } else { now = was.substring(0, a) + x + was.substring(b); at = a + x.length }
        }
        n.performAction(AccessibilityNodeInfo.ACTION_SET_TEXT, Bundle().apply { putCharSequence(AccessibilityNodeInfo.ACTION_ARGUMENT_SET_TEXT_CHARSEQUENCE, now) })
        n.performAction(AccessibilityNodeInfo.ACTION_SET_SELECTION, Bundle().apply { putInt(AccessibilityNodeInfo.ACTION_ARGUMENT_SELECTION_START_INT, at); putInt(AccessibilityNodeInfo.ACTION_ARGUMENT_SELECTION_END_INT, at) })
    }
    private fun enter() { val n = field() ?: return; if (n.isMultiLine) text("\n") else if (Build.VERSION.SDK_INT >= 30) n.performAction(AccessibilityNodeInfo.AccessibilityAction.ACTION_IME_ENTER.id) }

    // ---- маленькое окно слева внизу: кто управляет, его видео, микрофон и «Отключить» ----
    private var box: LinearLayout? = null; private var vid: SurfaceViewRenderer? = null; private var track: VideoTrack? = null; private var mic: Button? = null
    private fun dp(x: Int) = (x * resources.displayMetrics.density).toInt()
    @SuppressLint("ClickableViewAccessibility")
    private fun show(addr: String) {
        hide(); val wm = getSystemService(Context.WINDOW_SERVICE) as WindowManager; val t = S[Core.lang]!!
        val lp = WindowManager.LayoutParams(dp(156), WindowManager.LayoutParams.WRAP_CONTENT, WindowManager.LayoutParams.TYPE_ACCESSIBILITY_OVERLAY, WindowManager.LayoutParams.FLAG_NOT_FOCUSABLE or WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON, PixelFormat.TRANSLUCENT).apply { gravity = Gravity.BOTTOM or Gravity.START; x = dp(8); y = dp(56) }
        fun btn(x: String, c: Int, f: () -> Unit) = Button(this).apply { text = x; setTextColor(Color.WHITE); textSize = 10f; maxLines = 1; isAllCaps = false; minHeight = 0; minimumHeight = 0; minWidth = 0; minimumWidth = 0; setPadding(dp(2), dp(8), dp(2), dp(8)); background = GradientDrawable().apply { setColor(c); cornerRadius = dp(8).toFloat() }; setOnClickListener { f() }; layoutParams = LinearLayout.LayoutParams(0, LinearLayout.LayoutParams.WRAP_CONTENT, 1f).apply { setMargins(dp(2), 0, dp(2), 0) } }
        val b = LinearLayout(this).apply { orientation = LinearLayout.VERTICAL; setPadding(dp(5), dp(5), dp(5), dp(6)); background = GradientDrawable().apply { setColor(0xF20B1B2B.toInt()); cornerRadius = dp(10).toFloat(); setStroke(dp(2), 0xFFB3261E.toInt()) } }
        vid = SurfaceViewRenderer(this).apply { init(Rtc.egl.eglBaseContext, null, EglBase.CONFIG_PLAIN, org.webrtc.GlRectDrawer()); setEnableHardwareScaler(true); setScalingType(RendererCommon.ScalingType.SCALE_ASPECT_FILL); visibility = View.GONE; layoutParams = LinearLayout.LayoutParams(LinearLayout.LayoutParams.MATCH_PARENT, dp(92)) }
        b.addView(vid); b.addView(TextView(this).apply { text = "🔴 " + Core.nameOf(addr) + " " + t["rcCtlNow"]; setTextColor(Color.WHITE); textSize = 11f; setPadding(dp(3), dp(4), dp(3), dp(5)) })
        mic = btn("", 0) { Core.toggleMute(); micLook() }; b.addView(LinearLayout(this).apply { addView(mic); addView(btn(t["rcOff"]!!, 0xFFD0021B.toInt()) { Core.rc.stop(true) }) })
        var sx = 0f; var sy = 0f; b.setOnTouchListener { _, e -> when (e.action) { MotionEvent.ACTION_DOWN -> { sx = e.rawX - lp.x; sy = e.rawY + lp.y }; MotionEvent.ACTION_MOVE -> { lp.x = (e.rawX - sx).toInt(); lp.y = (sy - e.rawY).toInt(); try { wm.updateViewLayout(b, lp) } catch (x: Exception) { } } }; true }
        try { wm.addView(b, lp); box = b } catch (e: Exception) { vid?.release(); vid = null; Core.rc.stop(false); return }; micLook()
        main.post(object : Runnable { override fun run() { if (box !== b) return; val x = Core.rcVideo(addr); if (x !== track) { try { track?.removeSink(vid) } catch (e: Exception) { }; track = x; vid?.visibility = if (x == null) View.GONE else View.VISIBLE; try { x?.addSink(vid) } catch (e: Exception) { } }; micLook(); main.postDelayed(this, 700) } })
    }
    private fun micLook() { val t = S[Core.lang]!!; mic?.apply { text = (if (Core.muted) "🔇 " else "🎤 ") + t["rcMic"]; (background as GradientDrawable).setColor(if (Core.muted) 0xFF5B6B7A.toInt() else 0xFF0B8A1B.toInt()) } }
    private fun hide() { val b = box ?: return; box = null; try { track?.removeSink(vid) } catch (e: Exception) { }; track = null; vid?.release(); vid = null; mic = null; try { (getSystemService(Context.WINDOW_SERVICE) as WindowManager).removeView(b) } catch (e: Exception) { } }
}
