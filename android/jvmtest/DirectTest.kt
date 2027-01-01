package com.talkwifi
import java.util.Random
/** Порядок «без роутера» на выдуманном радио: телефоны и ноутбук (только входит) встречаются в одной сети. Запуск: bash android/jvmtest/direct.sh */
class Air { val nets = ArrayList<Dev>(); var t = 1000000L; val later = ArrayList<Pair<Long, () -> Unit>>(); fun after(ms: Long, f: () -> Unit) { later.add(t + ms to f) }; fun run() { later.filter { it.first <= t }.also { later.removeAll(it) }.forEach { it.second() } } }
class Dev(val air: Air, val name: String, seed: Int, val hears: (Dev) -> Boolean = { true }, val canHost: Boolean = true) {
  val r = Random(seed.toLong() * 7919 + 13); var host: Dev? = null; val mem = HashSet<Dev>(); var on = true; var router = false; var busy = false; var app = true; var op = 0; var leaves = 0; var roleIs = 0; var shut = 0L; var work = false; var big = false
  fun quit() { op++; work = false; val h = host; host = null; if (h === this) { air.nets.remove(this); mem.toList().forEach { it.host = null }; mem.clear() } else h?.mem?.remove(this) }
  val radio = object : Direct.Radio {
    override fun look(cb: (Direct.Group?) -> Unit) { val h = host; cb(if (h == null) null else Direct.Group(true, h === this@Dev, mem.size)) }
    /* один проход — три короткие попытки на нашем канале (или дольше по всему диапазону); нашли — вход и адрес ещё 1,5–4 с; всё это время новая просьба получает отказ «занято» */
    override fun join(wide: Boolean, cb: (Boolean) -> Unit) { if (host != null || air.t < shut || work) { cb(false); return }; val k = ++op; work = true; cb(true); val look = (if (wide) 4000L else 600L) + r.nextInt(900); air.after(look) { val h = air.nets.firstOrNull { hears(it) }; if (k != op || host != null) return@after; if (h == null) { work = false; return@after }; air.after(1500L + r.nextInt(2500)) { if (k == op && host == null) { work = false; if (h in air.nets && r.nextInt(12) != 0) { host = h; h.mem.add(this@Dev) } } } } }
    override fun host(cb: (Boolean) -> Unit) { if (host != null || r.nextInt(8) == 0) { cb(false); return }; val k = ++op; cb(true); air.after(700L + r.nextInt(1500)) { if (k == op && host == null) { host = this@Dev; air.nets.add(this@Dev) } } }
    override fun leave(cb: () -> Unit) { if (host != null) { leaves++; shut = air.t + 300 }; quit(); air.after(300) { cb() } }
    override fun rival() = air.nets.any { it !== this@Dev && hears(it) }
  }
  val d = Direct(radio, object : Direct.Env { override fun now() = air.t; override fun rnd(n: Int) = r.nextInt(n); override fun gone() = router || !on; override fun want() = !gone() && app
    override fun links(): Int { val h = host ?: return 0; return (h.mem + h).count { it !== this@Dev && it.app } }; override fun busy() = busy; override fun changed(m: String) {}; override fun role() = roleIs; override fun met(role: Int) { roleIs = role }; override fun strong() = big })
  fun tick() { if (canHost) d.tick() else if (host == null && on && !router && air.t % 6000L < 500) radio.join(false) { } }
}
fun all(l: List<Dev>): Boolean { val h = l[0].host ?: return false; return l.all { it.host === h } }
fun go(air: Air, l: List<Dev>, sec: Int, off: Map<Dev, Int> = emptyMap(), stop: () -> Boolean): Int { for (i in 0 until sec * 2) { air.t += 500; air.run(); l.forEach { if (it.d.mode == "find" || (air.t / 500 + (off[it] ?: 0)) % 3 == 0L) it.tick() }; if (stop()) return i / 2 + 1 }; return -1 }
fun main() {
  fun stat(n: String, max: Int, f: (Int) -> Int) { val v = (1..2000).map(f); val bad = v.count { it < 0 }; val s = v.filter { it >= 0 }.sorted(); println("$n: обычно ${s[s.size / 2]} с, 95 % — ${s[s.size * 95 / 100]} с, дольше всего ${s.last()} с, не встретились $bad"); check(bad == 0 && s[s.size * 95 / 100] <= max) { n } }
  stat("мощный и слабый телефон, первая встреча", 25) { s -> val a = Air(); val l = listOf(Dev(a, "A", s).also { it.big = true }, Dev(a, "B", s + 5000)); go(a, l, 600, mapOf(l[1] to s % 3)) { all(l) } }
  stat("два одинаковых телефона включены одновременно", 80) { s -> val a = Air(); val l = listOf(Dev(a, "A", s), Dev(a, "B", s + 5000)); go(a, l, 600, mapOf(l[1] to s % 3)) { all(l) } }
  stat("два мощных телефона", 60) { s -> val a = Air(); val l = listOf(Dev(a, "A", s).also { it.big = true }, Dev(a, "B", s + 5000).also { it.big = true }); go(a, l, 600, mapOf(l[1] to s % 3)) { all(l) } }
  stat("те же два телефона во второй раз", 30) { s -> val a = Air(); val l = listOf(Dev(a, "A", s).also { it.roleIs = 1 }, Dev(a, "B", s + 5000).also { it.roleIs = 2 }); go(a, l, 600, mapOf(l[1] to s % 3)) { all(l) } }
  stat("оба в прошлый раз подключались", 100) { s -> val a = Air(); val l = listOf(Dev(a, "A", s).also { it.roleIs = 2 }, Dev(a, "B", s + 5000).also { it.roleIs = 2 }); go(a, l, 600, mapOf(l[1] to s % 3)) { all(l) } }
  stat("второй телефон пришёл позже", 95) { s -> val a = Air(); val x = Dev(a, "A", s); val y = Dev(a, "B", s + 5000); go(a, listOf(x), 20 + s % 60) { false }; go(a, listOf(x, y), 600) { all(listOf(x, y)) } }
  stat("два телефона и ноутбук", 160) { s -> val a = Air(); val l = listOf(Dev(a, "A", s), Dev(a, "B", s + 5000), Dev(a, "PC", s + 9000, canHost = false)); go(a, l, 900) { all(l) } }
  stat("телефон и ноутбук", 60) { s -> val a = Air(); val l = listOf(Dev(a, "A", s), Dev(a, "PC", s + 9000, canHost = false)); go(a, l, 600) { all(l) } }
  stat("шесть телефонов", 420) { s -> val a = Air(); val l = (0 until 6).map { Dev(a, "$it", s + it * 5000) }; go(a, l, 1800) { all(l) } }
  // сеть держится: никто не выходит, пока есть собеседники; хозяин ушёл — собрались снова
  for (s in 1..300) { val a = Air(); val l = (0 until 3).map { Dev(a, "$it", s + it * 5000) }; check(go(a, l, 1800) { all(l) } > 0); val n = l.sumOf { it.leaves }; go(a, l, 1800) { false }; check(all(l) && l.sumOf { it.leaves } == n) { "сеть распалась сама $s" }
    val h = l[0].host!!; h.on = false; h.quit(); val r = l - h; check(go(a, r, 900) { all(r) } > 0) { "без хозяина не собрались" }
    r.forEach { it.busy = true; it.router = true }; go(a, r, 60) { false }; check(all(r)) { "разговор прерван роутером" }; r.forEach { it.busy = false }; go(a, r, 30) { false }; check(r.all { it.host == null && it.d.mode == "off" }) { "роутер вернулся, а сеть осталась" } }
  println("БЕЗ РОУТЕРА, ПОРЯДОК: ВСЁ ПРОВЕРЕНО")
}
