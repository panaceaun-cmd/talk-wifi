package com.talkwifi

import android.content.Intent
import android.os.Build
import android.os.Bundle
import android.view.WindowManager
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.compose.foundation.gestures.detectTapGestures
import androidx.compose.foundation.layout.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.unit.dp
import kotlinx.coroutines.delay

/**
 * Экран звонка поверх блокировки. Показывает только звонок (имя, «Принять/Отклонить», рация, «Завершить»),
 * переписка и контакты остаются закрытыми, пока телефон не разблокирован.
 */
class IncomingCallActivity : ComponentActivity() {
    override fun onCreate(b: Bundle?) {
        super.onCreate(b)
        if (Build.VERSION.SDK_INT >= 27) { setShowWhenLocked(true); setTurnScreenOn(true) }
        else @Suppress("DEPRECATION") window.addFlags(WindowManager.LayoutParams.FLAG_SHOW_WHEN_LOCKED or WindowManager.LayoutParams.FLAG_TURN_SCREEN_ON)
        window.addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON)
        enableEdgeToEdge()
        handle(intent)
        setContent { TalkTheme { CallScreen { finish() } } }
    }
    override fun onResume() { super.onResume(); TalkService.instance?.refresh() }          // экран открыт: службе можно включить микрофон
    override fun onNewIntent(i: Intent) { super.onNewIntent(i); setIntent(i); handle(i) }
    private fun handle(i: Intent?) { if (i?.getBooleanExtra("accept", false) == true && Core.ringFrom != null) Core.acceptRing() }
}

@Composable
fun CallScreen(onClose: () -> Unit) {
    val c = Core; val t = S[c.lang]!!; val ctx = LocalContext.current
    var secs by remember { mutableIntStateOf(0) }
    LaunchedEffect(c.state) { if (c.state == "talk") { secs = 0; while (true) { delay(1000); secs++ } } }
    LaunchedEffect(c.state, c.ringFrom) { if (c.state == "idle" && c.ringFrom == null) onClose() }
    // видео нужно полноценное приложение: откроется после разблокировки
    val video = c.state == "talk" && (c.localVideo != null || c.remoteVideos.isNotEmpty())
    LaunchedEffect(video) {
        if (video) {
            if (Build.VERSION.SDK_INT >= 26) (ctx as? android.app.Activity)?.let { a -> try { a.getSystemService(android.app.KeyguardManager::class.java).requestDismissKeyguard(a, null) } catch (e: Exception) { } }
            ctx.startActivity(Intent(ctx, MainActivity::class.java).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)); onClose() }
    }
    val rid = c.ringFrom ?: c.peer
    val gid = c.ringGid ?: c.gcall
    val name = if (gid != null) "👥 " + (c.groups[gid]?.let { c.gtitle(it) } ?: "") else rid?.let { c.titleFor(it) } ?: ""
    val ringLabel = when (c.ringMode) { "w" -> t["inw"]; "v" -> t["inv"]; else -> t["in"] } ?: ""
    val game = if (c.ringFrom != null && gid == null) c.duel.called else null
    val label = if (c.ringFrom != null) ringLabel else if (c.state == "talk") "%d:%02d".format(secs / 60, secs % 60) else (t["ring"] ?: "")
    Column(Modifier.fillMaxSize().safeDrawingPadding().padding(24.dp), horizontalAlignment = Alignment.CenterHorizontally, verticalArrangement = Arrangement.SpaceBetween) {
        Column(horizontalAlignment = Alignment.CenterHorizontally, modifier = Modifier.padding(top = 48.dp)) {
            Text(label, style = MaterialTheme.typography.titleMedium)
            if (game != null) Text(t[if (game.second == "coop") "ringCoop" else "ringDuel"]!!, Modifier.padding(top = 10.dp), textAlign = androidx.compose.ui.text.style.TextAlign.Center, fontWeight = androidx.compose.ui.text.font.FontWeight.Bold)
            Spacer(Modifier.height(24.dp))
            Avatar(rid?.let { c.addrOf(it) }, name, 120.dp)
            Spacer(Modifier.height(16.dp))
            Text(name, style = MaterialTheme.typography.headlineMedium)
        }
        if (c.state == "talk" && c.mode == "w") {
            Column(horizontalAlignment = Alignment.CenterHorizontally) {
                Text(t["wmode"]!!, style = MaterialTheme.typography.bodySmall)
                Surface(
                    Modifier.fillMaxWidth().height(110.dp).padding(vertical = 8.dp).pointerInput(Unit) {
                        detectTapGestures(onPress = { c.ptt(true); tryAwaitRelease(); c.ptt(false) })
                    },
                    shape = MaterialTheme.shapes.large, color = if (c.talking) MaterialTheme.colorScheme.error else MaterialTheme.colorScheme.primary
                ) { Box(contentAlignment = Alignment.Center) { Text(if (c.talking) t["speak"]!! else t["hold"]!!, color = MaterialTheme.colorScheme.onPrimary, style = MaterialTheme.typography.titleMedium) } }
            }
        }
        CallGame(t, onClose)
        if (c.state == "talk") CallButtons(t)
        Row(Modifier.fillMaxWidth().padding(bottom = 24.dp), horizontalArrangement = Arrangement.SpaceEvenly) {
            if (c.ringFrom != null) {
                GButton({ c.declineRing() }, kind = GKind.Red, contentPadding = PaddingValues(24.dp, 16.dp)) { Text("✖ " + t["no"]!!) }
                GButton({ c.acceptRing() }, kind = GKind.Green, contentPadding = PaddingValues(24.dp, 16.dp)) { Text(if (game != null) t["ringPlay"]!! else "📞 " + t["yes"]!!) }
            } else GButton({ c.endCall(true) }, kind = GKind.Red, contentPadding = PaddingValues(32.dp, 16.dp)) { Text(t["hang"]!!) }
        }
    }
}
