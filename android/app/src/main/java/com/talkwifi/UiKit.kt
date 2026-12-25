package com.talkwifi

import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.*
import androidx.compose.runtime.Composable
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.runtime.derivedStateOf
import androidx.compose.runtime.getValue
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.alpha
import androidx.compose.ui.draw.clip
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Shadow
import androidx.compose.ui.graphics.lerp
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.unit.Dp
import androidx.compose.foundation.selection.selectable
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp

/* Единый яркий стиль приложения: глянцевые кнопки с цветной рамкой, закладки, красный баннер с золотым заголовком, голубой фон. */

/** Тема оформления. Картинки-кнопки и шапка у всех одинаковые, меняются фон, карточки, сообщения и обычные кнопки. */
class Pal(val dark: Boolean, val bg: List<Color>, val text: Color, val sub: Color, val card: Color, val line: Color, val win: Color, val inn: Color, val mine: Color, val day: Color, val l1: Color, val l2: Color, val link: Color)
private fun light(a: Long, b: Long, c: Long, sub: Long, line: Long, mine: Long, day: Long, l2: Long, link: Long) = Pal(false, listOf(Color(a), Color(b), Color(c)), Color(0xFF111111), Color(sub), Color.White.copy(alpha = 0.9f), Color(line), Color.White, Color.White, Color(mine), Color(day), Color.White, Color(l2), Color(link))
val PALS = linkedMapOf(
    "sky" to light(0xFFBDE5F8, 0xFFE9F7FF, 0xFFBFE8F7, 0xFF444444, 0xFF86BFEA, 0xFFCFE8FF, 0xFFDCEBF5, 0xFFD4E9FA, 0xFF1654C0),
    "dark" to Pal(true, listOf(Color(0xFF17212B), Color(0xFF1B2733), Color(0xFF17212B)), Color(0xFFEEF4F9), Color(0xFFC0D0DD), Color(0xF2263442), Color(0xFF3D566B), Color(0xFF22303D), Color(0xFF2A3A49), Color(0xFF2B5278), Color(0xFF2C3F50), Color(0xFF3A4F62), Color(0xFF2B3D4D), Color(0xFF7DB8FF)),
    "night" to Pal(true, listOf(Color.Black, Color.Black, Color.Black), Color(0xFFE6E6E6), Color(0xFFB8B8B8), Color(0xFF141414), Color(0xFF3A3A3A), Color(0xFF161616), Color(0xFF1F1F1F), Color(0xFF1D3A57), Color(0xFF222222), Color(0xFF2E2E2E), Color(0xFF1F1F1F), Color(0xFF7DB8FF)),
    "warm" to light(0xFFFFE0B8, 0xFFFFF5E6, 0xFFFFD3B0, 0xFF5D4633, 0xFFE0A565, 0xFFFFE2BD, 0xFFF8E3C8, 0xFFFBE3C3, 0xFFA24B00),
    "green" to light(0xFFC4EBC4, 0xFFEFFBE9, 0xFFBFE6C6, 0xFF3A4D3A, 0xFF79B97F, 0xFFD3F2CD, 0xFFDCEFD9, 0xFFD6EFD2, 0xFF14713A),
    "pink" to light(0xFFFFD3E3, 0xFFFFF2F7, 0xFFF8CFE8, 0xFF5A3A4A, 0xFFE592B7, 0xFFFFDCEA, 0xFFFBE0EA, 0xFFFBDCE8, 0xFFA81C5F))
/** «auto»: с 20:00 до 7:00 тёмная, днём «Небо». */
val pal: Pal get() { val x = Core.theme; Core.tick; val h = java.util.Calendar.getInstance().get(java.util.Calendar.HOUR_OF_DAY); return PALS[if (x == "auto") (if (h >= 20 || h < 7) "dark" else "sky") else x] ?: PALS["sky"]!! }

/** Цвета кнопок: верх, низ, рамка, текст — как в «Súper Calendario Español». */
enum class GKind(val top: Color, val bottom: Color, val border: Color, val text: Color) {
    Green(Color(0xFF4BE04E), Color(0xFF0B8A1B), Color(0xFFF2B705), Color.White),      // главная (как «Напоминание в один клик»)
    Red(Color(0xFFFF5757), Color(0xFFB3121A), Color(0xFF7A0A10), Color.White),         // будильник
    Purple(Color(0xFFB878FF), Color(0xFF6A1FC4), Color(0xFF4A148C), Color.White),      // секундомер
    Navy(Color(0xFF3556B5), Color(0xFF0B1F63), Color(0xFF071445), Color.White),        // таймер
    Orange(Color(0xFFFFB347), Color(0xFFF07800), Color(0xFFB45300), Color(0xFF111111)), // калькулятор
    Light(Color.White, Color(0xFFD4E9FA), Color(0xFF86BFEA), Color(0xFF111111)),       // обычные кнопки
    Yellow(Color(0xFFFFEB6B), Color(0xFFFFC800), Color(0xFFE59A00), Color(0xFF111111)) // выбранная закладка
}

/** Глянцевая кнопка. Параметры совпадают с обычной Button, поэтому её можно ставить на то же место. */
@Composable
fun GButton(
    onClick: () -> Unit, modifier: Modifier = Modifier, enabled: Boolean = true, kind: GKind = GKind.Green,
    contentPadding: PaddingValues = PaddingValues(horizontal = 14.dp, vertical = 9.dp), content: @Composable RowScope.() -> Unit
) {
    val shape = RoundedCornerShape(14.dp)
    val soft = kind == GKind.Light; val p = pal; val top = if (soft) p.l1 else kind.top; val bottom = if (soft) p.l2 else kind.bottom; val ink = if (soft) p.text else kind.text; val edge = if (soft) p.line else kind.border
    val brush = Brush.verticalGradient(0f to if (soft && p.dark) top else lerp(top, Color.White, 0.3f), 0.48f to top, 0.52f to bottom, 1f to bottom)
    val st = if (ink == Color.White) TextStyle(fontWeight = FontWeight.Bold, color = ink, shadow = Shadow(Color(0x88000000), Offset(1f, 2f), 3f))
             else TextStyle(fontWeight = FontWeight.Bold, color = ink)
    Row(
        modifier.alpha(if (enabled) 1f else 0.45f).clip(shape).background(brush, shape).border(2.dp, edge, shape)
            .clickable(enabled = enabled, onClick = onClick).padding(contentPadding),
        horizontalArrangement = Arrangement.Center, verticalAlignment = Alignment.CenterVertically
    ) {
        CompositionLocalProvider(LocalContentColor provides ink, LocalTextStyle provides LocalTextStyle.current.merge(st)) { content() }
    }
}

/** Кнопка-картинка. */
@Composable
fun PicButton(res: Int, label: String, onClick: () -> Unit, modifier: Modifier = Modifier, height: Dp = 38.dp, enabled: Boolean = true) =
    Image(painterResource(res), label, modifier.height(height).alpha(if (enabled) 1f else 0.4f).clip(RoundedCornerShape(10.dp)).clickable(enabled = enabled, role = Role.Button, onClick = onClick), contentScale = ContentScale.FillHeight)

/** Закладка: выбранная — золотая, остальные — серебристые. */
@Composable
fun PicTab(res: Int, label: String, selected: Boolean, onClick: () -> Unit, modifier: Modifier = Modifier) =
    Image(painterResource(res), label, modifier.clip(RoundedCornerShape(12.dp)).selectable(selected, role = Role.Tab, onClick = onClick), contentScale = ContentScale.FillWidth)

/** Звонок, рация и видеозвонок. */
@Composable
fun CallPic(m: String, t: Map<String, String>, onClick: () -> Unit, height: Dp = 38.dp, enabled: Boolean = true) = when (m) {
    "w" -> PicButton(R.drawable.btn_mic, t["pmic"]!!, onClick, height = height, enabled = enabled)
    "v" -> PicButton(R.drawable.btn_cam, t["pcam"]!!, onClick, height = height, enabled = enabled)
    else -> PicButton(R.drawable.btn_call_s, t["pcall"]!!, onClick, height = height, enabled = enabled)
}
/** Картинка с надписью на языке программы. */
fun byLang(lang: String, ru: Int, en: Int) = if (lang == "ru") ru else en

/** Шапка: на чёрном фоне слева торговая марка Panacea Universal, баннер — по центру места между ней и правым краем; ниже полоса с девизом и кнопкой языка. */
/** Открыта ли клавиатура на экране. */
@Composable
fun keyboardOpen(): Boolean {
    val ime = WindowInsets.ime; val d = androidx.compose.ui.platform.LocalDensity.current
    return remember(d) { derivedStateOf { ime.getBottom(d) > 0 } }.value
}
@Composable
fun Banner(lang: String, tagline: String, bar: @Composable () -> Unit = {}, talk: Boolean = false, onLang: () -> Unit) {
    val kb = keyboardOpen()                                    // открыта клавиатура: место нужнее полю и кнопкам
    Column(Modifier.fillMaxWidth().background(Color.Black)) {
        if (kb) Spacer(Modifier.height(8.dp)) else BoxWithConstraints(Modifier.fillMaxWidth().padding(8.dp)) { val logoW = minOf(maxWidth * 0.28f, 170.dp); Row(Modifier.fillMaxWidth(), verticalAlignment = Alignment.CenterVertically) {
            Image(painterResource(R.drawable.panacea_logo), "Panacea Universal", Modifier.width(logoW).aspectRatio(LOGO_RATIO))
            Spacer(Modifier.width(8.dp))
            Box(Modifier.weight(1f), contentAlignment = Alignment.Center) {
                Image(painterResource(R.drawable.talk_banner), "Talk Wi-Fi", Modifier.widthIn(max = 420.dp).fillMaxWidth().aspectRatio(3f).clip(RoundedCornerShape(10.dp)))
            }
        } }
        bar()
        if (!talk && !kb) Row(Modifier.fillMaxWidth().background(Brush.verticalGradient(listOf(Color(0xFFE8101C), Color(0xFFB00311)))).padding(horizontal = 10.dp, vertical = 4.dp), verticalAlignment = Alignment.CenterVertically) {
            Text(tagline, Modifier.weight(1f), color = Color.White, fontSize = 13.sp, fontWeight = FontWeight.Bold, maxLines = 2)
            Box(
                Modifier.size(40.dp).clip(CircleShape)
                    .background(Brush.verticalGradient(listOf(Color(0xFF5BA9FF), Color(0xFF1654C0))), CircleShape).border(2.dp, Color.White, CircleShape)
                    .clickable(onClick = onLang),
                contentAlignment = Alignment.Center
            ) { Text(if (lang == "ru") "EN" else "RU", color = Color.White, fontSize = 14.sp, fontWeight = FontWeight.Bold) }
        }
    }
}
private const val LOGO_RATIO = 1.8141f

/** Белая карточка с голубой рамкой для строк списков. */
fun Modifier.card(): Modifier = this.padding(vertical = 3.dp).clip(RoundedCornerShape(14.dp))
    .background(pal.card, RoundedCornerShape(14.dp)).border(1.5.dp, pal.line, RoundedCornerShape(14.dp))
/** То же для высоких карточек: без обрезки содержимого по углам — так легче слабым видеочипам. */
fun Modifier.panel(): Modifier = this.padding(vertical = 3.dp)
    .background(pal.card, RoundedCornerShape(14.dp)).border(1.5.dp, pal.line, RoundedCornerShape(14.dp))

/** Тема: голубой «морской» фон, чёрный читаемый текст, голубые акценты. */
@Composable
fun TalkTheme(content: @Composable () -> Unit) {
    val p = pal; val base = if (p.dark) darkColorScheme() else lightColorScheme()
    MaterialTheme(colorScheme = base.copy(
        primary = if (p.dark) p.link else Color(0xFF1565C0), onPrimary = if (p.dark) Color(0xFF0A1A2F) else Color.White, primaryContainer = p.mine, onPrimaryContainer = p.text,
        secondaryContainer = p.mine, onSecondaryContainer = p.text, surfaceVariant = p.inn, onSurfaceVariant = p.text, surface = p.win, background = p.bg[1], onBackground = p.text,
        surfaceContainer = p.win, surfaceContainerHigh = p.win, surfaceContainerHighest = if (p.dark) p.l1 else base.surfaceContainerHighest, surfaceContainerLow = p.win, onSurface = p.text, outline = p.line, error = if (p.dark) Color(0xFFFF8A8A) else Color(0xFFD32F2F)
    )) {
        Box(Modifier.fillMaxSize().background(Brush.verticalGradient(p.bg))) {
            CompositionLocalProvider(LocalContentColor provides p.text) { content() }
        }
    }
}
