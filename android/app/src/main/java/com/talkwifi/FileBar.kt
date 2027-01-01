package com.talkwifi

import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.material3.LinearProgressIndicator
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp

/** «45,2 МБ» — с десятыми, чтобы было видно, что передача идёт. */
fun mb(n: Long, t: Map<String, String>): String { val g = if (n >= 1L shl 30) 2 else if (n >= 1L shl 20) 1 else 0; val v = n / Math.pow(1024.0, g + 1.0)
    return String.format(if (t["f_u"]!![0] == 'K') java.util.Locale.ENGLISH else java.util.Locale("ru"), "%.${g}f", v) + " " + t["f_u"]!!.split(",")[g] }
private fun left(s: Long, t: Map<String, String>) = if (s >= 3600) "${s / 3600} ${t["f_h"]} ${s % 3600 / 60} ${t["f_m"]}" else if (s >= 60) "${s / 60} ${t["f_m"]} ${s % 60} ${t["f_s"]}" else "$s ${t["f_s"]}"
/** Ход передачи словами: мегабайты, проценты, скорость и сколько осталось. */
fun xferText(x: Xfer, pct: Int, st: String, t: Map<String, String>): String = if (st == "ask") mb(x.size, t) + " · ⏳ " + t["f_ask"] else mb(x.pos, t) + " " + t["f_of"] + " " + mb(x.size, t) + " · $pct%" +
    (if (st != "go") " · ⏸ " + t["f_$st"] else if (x.bps > 0) " · " + mb(x.bps, t) + "/" + t["f_s"] + " · " + t["f_left"] + " " + left((x.size - x.pos + x.bps - 1) / x.bps, t) else " · " + t["f_start"])

/** tick меняется с каждым куском: без него Compose решит, что рисовать нечего. who — имя собеседника: показывается вне переписки; нажатие открывает её. */
@Composable
fun FileBar(x: Xfer, fs: Files, t: Map<String, String>, @Suppress("UNUSED_PARAMETER") tick: Int, who: String?, open: () -> Unit = {}) {
    Row(Modifier.fillMaxWidth().then(if (who != null) Modifier.clickable { open() } else Modifier).padding(vertical = 4.dp), verticalAlignment = Alignment.CenterVertically) {
        Column(Modifier.weight(1f).padding(end = 8.dp)) {
            Text((if (x.mine) "📤 " + t["f_out"] else "📥 " + t["f_in"]) + (if (who != null) " " + t[if (x.mine) "f_to" else "f_from"] + " " + who else "") + ": " + x.name, fontWeight = FontWeight.Bold, maxLines = 1, overflow = TextOverflow.Ellipsis, style = MaterialTheme.typography.bodyMedium)
            LinearProgressIndicator(progress = { fs.pct(x) / 100f }, modifier = Modifier.fillMaxWidth().padding(vertical = 5.dp).height(8.dp), color = Color(0xFF2E9E4F))
            Text(xferText(x, fs.pct(x), fs.st(x), t), style = MaterialTheme.typography.bodySmall)
        }
        GButton({ fs.cancel(x) }, kind = GKind.Light, contentPadding = PaddingValues(8.dp, 2.dp)) { Text("✖", color = Color(0xFFD32F2F)) }
    }
}
