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
    val brush = Brush.verticalGradient(0f to lerp(kind.top, Color.White, 0.3f), 0.48f to kind.top, 0.52f to kind.bottom, 1f to kind.bottom)
    val st = if (kind.text == Color.White) TextStyle(fontWeight = FontWeight.Bold, color = kind.text, shadow = Shadow(Color(0x88000000), Offset(1f, 2f), 3f))
             else TextStyle(fontWeight = FontWeight.Bold, color = kind.text)
    Row(
        modifier.alpha(if (enabled) 1f else 0.45f).clip(shape).background(brush, shape).border(2.dp, kind.border, shape)
            .clickable(enabled = enabled, onClick = onClick).padding(contentPadding),
        horizontalArrangement = Arrangement.Center, verticalAlignment = Alignment.CenterVertically
    ) {
        CompositionLocalProvider(LocalContentColor provides kind.text, LocalTextStyle provides LocalTextStyle.current.merge(st)) { content() }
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
    .background(Color.White.copy(alpha = 0.9f), RoundedCornerShape(14.dp)).border(1.5.dp, Color(0xFF86BFEA), RoundedCornerShape(14.dp))
/** То же для высоких карточек: без обрезки содержимого по углам — так легче слабым видеочипам. */
fun Modifier.panel(): Modifier = this.padding(vertical = 3.dp)
    .background(Color.White.copy(alpha = 0.9f), RoundedCornerShape(14.dp)).border(1.5.dp, Color(0xFF86BFEA), RoundedCornerShape(14.dp))

/** Тема: голубой «морской» фон, чёрный читаемый текст, голубые акценты. */
@Composable
fun TalkTheme(content: @Composable () -> Unit) {
    MaterialTheme(colorScheme = lightColorScheme(
        primary = Color(0xFF1565C0), onPrimary = Color.White, primaryContainer = Color(0xFFCFE8FF), onPrimaryContainer = Color(0xFF0A1A2F),
        secondaryContainer = Color(0xFFCFE8FF), surfaceVariant = Color.White, onSurfaceVariant = Color(0xFF111111),
        onSurface = Color(0xFF111111), error = Color(0xFFD32F2F)
    )) {
        Box(Modifier.fillMaxSize().background(Brush.verticalGradient(listOf(Color(0xFFBDE5F8), Color(0xFFE9F7FF), Color(0xFFBFE8F7))))) {
            CompositionLocalProvider(LocalContentColor provides Color(0xFF111111)) { content() }
        }
    }
}
