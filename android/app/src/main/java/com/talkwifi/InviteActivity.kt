package com.talkwifi

import android.content.Intent
import android.os.Build
import android.os.Bundle
import android.view.WindowManager
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.compose.animation.core.*
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.lifecycle.Lifecycle
import androidx.lifecycle.repeatOnLifecycle

/** Большое окно приглашения в игру: кто зовёт, на какой сервер, две крупные кнопки. Одно и то же внутри программы и поверх блокировки. */
@Composable
fun InviteCard(t: Map<String, String>, done: (Boolean) -> Unit) {
    val c = Core; val a = c.storm.inp ?: return; val sv = c.storm.about; val life = generateSequence(LocalContext.current) { (it as? android.content.ContextWrapper)?.baseContext }.firstNotNullOfOrNull { it as? ComponentActivity }?.lifecycle      // в окне-диалоге экран завёрнут в оболочку
    // спрятанный экран тоже перерисовывается: «увидели» — только когда окно действительно на экране, иначе уведомление убралось бы сразу
    LaunchedEffect(a, life) { if (life == null) c.storm.seen() else life.repeatOnLifecycle(Lifecycle.State.RESUMED) { c.storm.seen() } }
    val k by rememberInfiniteTransition(label = "inv").animateFloat(0.35f, 1f, infiniteRepeatable(tween(700), RepeatMode.Reverse), label = "inv")
    BoxWithConstraints(Modifier.fillMaxSize().safeDrawingPadding().padding(12.dp), contentAlignment = Alignment.Center) { val low = maxHeight < 470.dp      // телефон лежит боком: всё ниже, кнопки в ряд
        Column(Modifier.widthIn(max = if (low) 560.dp else 460.dp).fillMaxWidth().background(Color(0xFF16212C), RoundedCornerShape(24.dp)).border(4.dp, Color(0xFFFFB300).copy(alpha = k), RoundedCornerShape(24.dp)).verticalScroll(rememberScrollState()).padding(if (low) 14.dp else 20.dp), horizontalAlignment = Alignment.CenterHorizontally) {
            if (!low) { Text("🎮", fontSize = 48.sp); Spacer(Modifier.height(6.dp)) }
            Avatar(a, c.nameFor(a), if (low) 60.dp else 84.dp); Spacer(Modifier.height(6.dp))
            Text(c.nameFor(a), fontSize = if (low) 24.sp else 28.sp, lineHeight = 32.sp, fontWeight = FontWeight.Bold, color = Color.White, textAlign = TextAlign.Center)
            Text(t["stormAsk"]!!, Modifier.padding(top = 4.dp), fontSize = 18.sp, color = Color(0xFFDFE8EF), textAlign = TextAlign.Center)
            if (sv.isNotEmpty()) Text("«$sv»", fontSize = 15.sp, color = Color(0xFFFFD54A), textAlign = TextAlign.Center)
            Spacer(Modifier.height(if (low) 10.dp else 16.dp))
            val yes = @Composable { m: Modifier -> GButton({ done(true) }, m, kind = GKind.Green, contentPadding = PaddingValues(8.dp, 14.dp)) { Text(t["duGo"]!!, fontSize = if (low) 17.sp else 21.sp, maxLines = 1, fontWeight = FontWeight.Bold) } }
            val no = @Composable { m: Modifier -> GButton({ done(false) }, m, kind = GKind.Red, contentPadding = PaddingValues(8.dp, 14.dp)) { Text(t["duDecl"]!!, fontSize = if (low) 17.sp else 19.sp, maxLines = 1, fontWeight = FontWeight.Bold) } }
            if (low) Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(10.dp)) { yes(Modifier.weight(1.2f)); no(Modifier.weight(1f)) } else { yes(Modifier.fillMaxWidth()); Spacer(Modifier.height(10.dp)); no(Modifier.fillMaxWidth()) }
        }
    }
}

/** Приглашение, пришедшее при свёрнутой программе. Переписку и контакты не показывает; играть — после разблокировки телефона. */
class InviteActivity : ComponentActivity() {
    override fun onCreate(b: Bundle?) {
        super.onCreate(b)
        if (Build.VERSION.SDK_INT >= 27) { setShowWhenLocked(true); setTurnScreenOn(true) }
        else @Suppress("DEPRECATION") window.addFlags(WindowManager.LayoutParams.FLAG_SHOW_WHEN_LOCKED or WindowManager.LayoutParams.FLAG_TURN_SCREEN_ON)
        window.addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON); enableEdgeToEdge(); handle(intent)
        setContent { TalkTheme { val a = Core.storm.inp; LaunchedEffect(a) { if (a == null) finish() }
            Box(Modifier.fillMaxSize().background(Color(0xFF0B0E12))) { InviteCard(S[Core.lang]!!) { yes -> if (yes) go() else Core.storm.refuse() } } } }
    }
    override fun onNewIntent(i: Intent) { super.onNewIntent(i); setIntent(i); handle(i) }
    private fun handle(i: Intent?) { if (Core.storm.inp == null) finish() else if (i?.getBooleanExtra("yes", false) == true) go() }
    private fun go() {
        val km = getSystemService(android.app.KeyguardManager::class.java)
        if (Build.VERSION.SDK_INT >= 26 && km.isKeyguardLocked) { km.requestDismissKeyguard(this, object : android.app.KeyguardManager.KeyguardDismissCallback() { override fun onDismissSucceeded() { play() } }); return }
        play()
    }
    /** Программа под своим паролем: сначала пароль, окно приглашения ждёт там. */
    private fun play() {
        if (Core.locked) { startActivity(Intent(this, MainActivity::class.java).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)); finish(); return }
        Core.storm.accept()?.let { if (!Core.storm.start(this, it)) toast(this, "WebView") }; finish()
    }
}
