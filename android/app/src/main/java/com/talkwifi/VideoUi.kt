package com.talkwifi

import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.gestures.*
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.material3.Text
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.layout.onSizeChanged
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.IntSize
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.compose.ui.viewinterop.AndroidView
import org.webrtc.*
import kotlin.math.abs
import kotlin.math.max
import kotlin.math.min
import kotlin.math.roundToInt

/** Увеличение: точка окна u (от -0,5 до 0,5) показывает точку картинки u / s + o. s = 1 — окно заполнено, k — картинка видна целиком. */
class Zoom {
    var fw by mutableIntStateOf(0); var fh by mutableIntStateOf(0)          // размер кадра с учётом поворота
    var box by mutableStateOf(IntSize.Zero)
    var s by mutableFloatStateOf(0f)                                        // 0 — подобрать самим
    var ox by mutableFloatStateOf(0f); var oy by mutableFloatStateOf(0f)
    private val ok get() = fw > 0 && fh > 0 && box.width > 0 && box.height > 0
    private val fa get() = fw.toFloat() / fh; private val va get() = box.width.toFloat() / box.height
    val cx get() = if (ok) min(1f, va / fa) else 1f; val cy get() = if (ok) min(1f, fa / va) else 1f
    val fit get() = min(cx, cy)
    /** Чужой экран виден целиком; лицо заполняет окно; когда окон несколько — почти всё окно, но не срезая больше половины картинки. */
    fun auto(scr: Boolean, many: Boolean) = if (scr) fit else if (!many || fit >= 0.5625f) 1f else fit / 0.5625f
    fun limX(z: Float) = max(0f, 0.5f / cx - 0.5f / z); fun limY(z: Float) = max(0f, 0.5f / cy - 0.5f / z)
    fun change(now: Float, k: Float, at: Offset, pan: Offset) {
        val z = (now * k).coerceIn(fit, max(8f, fit * 8)); val ux = at.x / box.width - 0.5f; val uy = at.y / box.height - 0.5f
        val x = ox + ux / now - ux / z - pan.x / box.width / z; val y = oy + uy / now - uy / z - pan.y / box.height / z
        s = z; ox = x.coerceIn(-limX(z), limX(z)); oy = y.coerceIn(-limY(z), limY(z))
    }
    fun reset() { s = 0f; ox = 0f; oy = 0f }
}
/** Кадры идут не всегда (неподвижный экран), а увеличивать нужно сразу: держим копию последнего кадра и рисуем её заново. */
private class KeepSink(private val view: SurfaceViewRenderer, private val scr: () -> Boolean) : VideoSink {
    private var keep: VideoFrame? = null; private var at = 0L; private var copied = 0L
    override fun onFrame(f: VideoFrame) {
        val t = System.currentTimeMillis()
        synchronized(this) {
            val slow = t - at > 120; at = t
            if (slow || (scr() && t - copied > 100)) { copied = t; try { f.buffer.toI420()?.let { b -> keep?.release(); keep = VideoFrame(b, f.rotation, f.timestampNs) } } catch (e: Exception) { } }
            else if (!scr()) { keep?.release(); keep = null }
        }
        view.onFrame(f)
    }
    fun poke() { synchronized(this) { if (System.currentTimeMillis() - at > 60) keep?.let { view.onFrame(it) } } }
    fun close() { synchronized(this) { keep?.release(); keep = null } }
}

/** Видео собеседника: щипок двумя пальцами приближает и отдаляет, один палец двигает, двойное касание — ближе и обратно. busy — идёт жест, панель не показывать. */
@Composable
fun RemoteVideo(track: VideoTrack, scr: Boolean, many: Boolean, hud: Boolean, top: Dp, busy: () -> Unit) {
    val ctx = LocalContext.current; val z = remember(track, scr) { Zoom() }; val isScr by rememberUpdatedState(scr); val gest by rememberUpdatedState(busy)
    val old = remember { arrayOfNulls<Zoom>(1) }; old[0]?.let { if (it !== z && z.fw == 0) { z.fw = it.fw; z.fh = it.fh; z.box = it.box } }; old[0] = z      // камеру сменили на экран: размеры окна уже известны
    val drawer = remember { ColorDrawer() }
    val view = remember {
        SurfaceViewRenderer(ctx).apply {
            init(Rtc.egl.eglBaseContext, object : RendererCommon.RendererEvents {
                override fun onFirstFrameRendered() {}
                override fun onFrameResolutionChanged(w: Int, h: Int, r: Int) { post { old[0]?.let { if (r % 180 == 0) { it.fw = w; it.fh = h } else { it.fw = h; it.fh = w }; if (it.fw != it.fh) Core.vtall = it.fh > it.fw } } }
            }, EglBase.CONFIG_PLAIN, drawer); setMirror(false); setEnableHardwareScaler(false); setScalingType(RendererCommon.ScalingType.SCALE_ASPECT_FILL)
        }
    }
    val sink = remember { KeepSink(view) { isScr } }
    DisposableEffect(track) { try { track.addSink(sink) } catch (e: Exception) { }; onDispose { try { track.removeSink(sink) } catch (e: Exception) { } } }
    DisposableEffect(Unit) { onDispose { sink.close(); view.release() } }
    val s = if (z.s > 0f) z.s.coerceAtLeast(z.fit) else z.auto(scr, many)
    val ox = z.ox.coerceIn(-z.limX(s), z.limX(s)); val oy = z.oy.coerceIn(-z.limY(s), z.limY(s)); val hx = 0.5f / z.cx; val hy = 0.5f / z.cy
    LaunchedEffect(s, ox, oy, hx, hy, scr) { drawer.plain = scr; drawer.setView(s, ox, -oy, hx, hy); sink.poke() }
    Box(Modifier.fillMaxSize().onSizeChanged { z.box = it }) {
        AndroidView({ view }, Modifier.fillMaxSize())
        Box(Modifier.fillMaxSize().pointerInput(z, many) {
            var tapAt = 0L; var tapPos = Offset.Zero
            awaitEachGesture {
                val d = awaitFirstDown(requireUnconsumed = false); var moved = false; var sum = Offset.Zero
                while (true) {
                    val e = awaitPointerEvent(); val n = e.changes.count { it.pressed }; if (n == 0) break
                    val pan = e.calculatePan(); sum += pan; val now = if (z.s > 0f) z.s else z.auto(isScr, many)
                    val can = z.limX(now) > 0.001f || z.limY(now) > 0.001f
                    if (n >= 2 || moved || (can && sum.getDistance() > viewConfiguration.touchSlop)) {
                        if (!moved) { moved = true; gest() }
                        val c = e.calculateCentroid(); if (c != Offset.Unspecified && z.box.width > 0) z.change(now, if (n >= 2) e.calculateZoom() else 1f, c, pan)
                        e.changes.forEach { it.consume() }
                    }
                }
                if (moved || sum.getDistance() > viewConfiguration.touchSlop) tapAt = 0
                else {
                    val t = d.uptimeMillis
                    if (t - tapAt < 350 && (d.position - tapPos).getDistance() < 80 * density) {                  // двойное касание
                        tapAt = 0; val a = z.auto(isScr, many); if (z.s > 0f && abs(z.s - a) > 0.01f) z.reset() else z.change(a, 2.5f, d.position, Offset.Zero)
                    } else { tapAt = t; tapPos = d.position }
                }
            }
        })
        Core.rcOn()?.let { x -> if (scr && !many && !RcView.zoom) RcTouch(x.d == "ph", !RcView.bar) { p -> if (z.box.width == 0 || z.fw == 0) null else Offset(((p.x / z.box.width - 0.5f) / s + ox) * z.cx + 0.5f, ((p.y / z.box.height - 0.5f) / s + oy) * z.cy + 0.5f).takeIf { it.x in 0f..1f && it.y in 0f..1f } } }
        if (hud && z.s > 0f && z.fit > 0f) Text("🔍 ${(s / z.fit * 100).roundToInt()}% ✖", Modifier.align(Alignment.TopStart).padding(start = 10.dp, top = top + 8.dp).clip(CircleShape).background(Color(0xCC14304A)).clickable { z.reset() }.padding(horizontal = 12.dp, vertical = 6.dp), color = Color.White, fontSize = 14.sp)
    }
}
