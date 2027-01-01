package com.talkwifi

/**
 * «Без роутера»: телефоны сами создают сеть Wi-Fi (Wi-Fi Direct), и к ней подключаются остальные телефоны и ноутбуки. Bluetooth и интернет не нужны.
 * Имя и пароль сети одинаковы у всех и описаны в docs/PROTOCOL.md: сеть заменяет собой роутер в общественном месте, а не тайну. Кто есть кто, по-прежнему проверяют ключи, всё содержимое зашифровано.
 * Порядок: сначала ищем чужую сеть, не нашли — создаём свою на случайное время; никто не пришёл — снова ищем. Поэтому двое, включившие программу одновременно, всё равно встретятся.
 * Здесь только решения; само радио — в DirectWifi.kt (так порядок можно проверить без телефона).
 */
class Direct(private val radio: Radio, private val env: Env) {
    companion object { const val NAME = "DIRECT-TW-TalkWiFi"; const val PASS = "talkwifi-direct-1"; const val PRE = "192.168.49."; /** Канал у всех один и тот же (6-й): подключающийся слушает только его и находит сеть сразу, а не после обхода всех каналов. */ const val FREQ = 2437; const val AGAIN = 2000L }
    /** Сеть Wi-Fi Direct, в которой телефон сейчас: ours — наша, owner — её создали мы, n — сколько устройств пришло к нам. */
    class Group(val ours: Boolean, val owner: Boolean, val n: Int)
    interface Radio {
        fun look(cb: (Group?) -> Unit)
        /** Просьба принята или нет; вышло ли — видно по look. */
        /** wide — искать по всему диапазону 2,4 ГГц: так раздают версии до 0.15.76 и телефоны, не сумевшие занять наш канал. */
        fun join(wide: Boolean, cb: (Boolean) -> Unit)
        fun host(cb: (Boolean) -> Unit)
        fun leave(cb: () -> Unit)
        /** Видна ли рядом ещё одна наша сеть (кроме своей). */
        fun rival(): Boolean
    }
    interface Env {
        fun now(): Long
        fun rnd(n: Int): Int
        /** Нужна ли сейчас своя сеть: Wi-Fi включён, роутера нет, программа открыта. */
        fun want(): Boolean
        /** Роутер есть (или функция выключена): уходим из своей сети. */
        fun gone(): Boolean
        /** Сколько собеседников связано с нами через эту сеть. */
        fun links(): Int
        /** Идёт разговор или игра: сеть не трогаем. */
        fun busy(): Boolean
        fun changed(m: String)
        /** Кем телефон был в прошлой удачной встрече: 1 — раздавал, 2 — подключался, 0 — неизвестно. Так знакомые устройства встречаются за несколько секунд. */
        fun role(): Int = 0
        fun met(role: Int) {}
        /** Телефон мощный: при первой встрече он раздаёт, а слабый подключается — ждать жребия не нужно. */
        fun strong(): Boolean = false
    }
    /** off — не нужна; find — ищем чужую; host — раздаём сами; in — вошли; other — телефон занят другой сетью Wi-Fi Direct (телевизор, принтер). */
    var mode = "off"; private set
    var members = 0; private set
    private var till = 0L; private var goneAt = 0L; private var alone = 0L; private var rivalAt = 0L; private var split = 0L; private var born = 0L; private var asked = 0L; private var turns = 0; private var quick = false; private var end = 0L; private var serving = false; private var stuck = false; private var ext = 0; private var tries = 0; private var fails = 0; private var first = true
    private fun set(m: String, n: Int = 0) { val x = m != mode || n != members; mode = m; members = n; if (x) env.changed(m) }
    /** Начать заново прямо сейчас (кнопка «Обновить связь»). */
    fun kick() { if (mode == "find") { till = 0L; if (!serving) end = 0L }; turns = 0; tick() }
    fun stop() { if (mode == "host" || mode == "in" || mode == "find") radio.leave { }; set("off"); till = 0L }

    fun tick() {
        val t = env.now(); if (env.gone()) { if (goneAt == 0L) goneAt = t } else goneAt = 0L
        if (asked > 0L && t - asked < 4000) return; asked = t      // ответа радио ещё нет
        radio.look { g -> asked = 0L; step(g) }
    }
    private fun step(g: Group?) {
        val t = env.now(); val links = env.links()
        if (g != null && !g.ours) { set("other"); till = 0L; return }
        val have = g != null
        if (goneAt > 0L && t - goneAt > 6000 && !(have && links > 0 && env.busy())) { if (have || mode == "find") radio.leave { }; set("off"); till = 0L; return }
        if (g != null) {
            if (g.owner) {
                if (mode != "host") { born = t; alone = t; till = t + if (quick) (if (env.role() == 1 || env.strong()) 20000L else 9000L) + env.rnd(4000) else if (turns < 40) 8000L + env.rnd(4000) else 30000L + env.rnd(30000); quick = false }
                set("host", g.n); if (g.n > 0 || links > 0) { alone = t; turns = 0 }; if (links > 0) env.met(1)
                if (env.busy() && (g.n > 0 || links > 0)) return
                if (!env.want() && links == 0 && g.n == 0 && t - alone > 60000) { radio.leave { }; set("off"); return }
                if (g.n == 0 && links == 0 && t - born > 3000 && radio.rival()) { /* рядом уже есть такая же пустая сеть: один из двух уступает сразу */ if (rivalAt == 0L) rivalAt = t + 500 + env.rnd(7000) else if (t > rivalAt) { rivalAt = 0L; again(t); return } }
                if (g.n == 0 && links == 0) { if (t > till) { turns++; if (lot()) till = t + 9000L + env.rnd(5000) else again(t) }; return }
                // рядом вторая такая же сеть: одна из двух должна уступить, иначе люди в разных сетях не увидят друг друга
                if (t - split > 120000 && t - born > 40000 && radio.rival()) { if (rivalAt == 0L) rivalAt = t + 4000 + env.rnd(26000) else if (t > rivalAt) { rivalAt = 0L; split = t; again(t) } } else rivalAt = 0L
            } else {
                if (mode != "in") { alone = t; turns = 0 }; set("in"); if (links > 0) { alone = t; env.met(2) }
                if (!env.busy() && links == 0 && t - alone > (if (env.want()) 90000 else 60000)) { if (env.want()) again(t) else { radio.leave { }; set("off") } }      // в сети, но программы ни у кого нет
            }
            return
        }
        if (!env.want()) { if (mode == "find") radio.leave { }; set("off"); till = 0L; return }
        if (mode == "host" || mode == "in") { search(t); return }       // сеть пропала: ищем заново
        if (mode != "find") { end = 0L; fails = 0; first = true; if (env.role() == 2 || env.role() == 0 && !env.strong()) search(t) else { quick = true; set("find"); serve(t) }; return }      // мощный сразу раздаёт, слабый ищет: двое, начавшие вместе, встречаются за несколько секунд
        if (t < till) return
        if (serving) { if (fails++ < 2) { serve(t); return }; serving = false; end = 0L; search(t); return }        // своя сеть не поднялась: пробуем ещё, потом ищем
        if (till == 0L || t < end) { search(t); return }
        if (stuck && ext < 2) { ext++; end = t + 3000; search(t); return }     // радио занято: возможно, как раз входит в найденную сеть — не сбиваем
        if (!lot()) { again(t); return }
        // чужой сети нет: создаём свою
        fails = 0
        serve(t)
    }
    /** Жребий «раздавать»: очередь не годится — двое могли бы долго меняться ролями в такт. */
    private fun lot() = env.rnd(3) != 0      // чаще раздаём: ноутбук сам раздавать не умеет
    private fun serve(t: Long) { serving = true; till = t + 6000; radio.leave { radio.host { ok -> if (!ok) till = env.now() + 1000 + env.rnd(1500) } } }
    /** Искать: просьбу повторяем каждые две секунды. Если Android ещё выполняет прошлую, он новую отклонит, и это не мешает. */
    private fun search(t: Long) { serving = false; set("find"); if (end <= t) { end = t + 6000 + env.rnd(5000) + (if (!first) 0 else if (env.role() == 2) 8000 else if (!env.strong()) 4000 else 0); ext = 0; first = false }; till = t + AGAIN; radio.join(tries++ % 4 == 3) { ok -> stuck = !ok } }
    /** Выйти и искать заново: просить о подключении можно, только когда прежняя сеть закрыта, иначе Android откажет. */
    private fun again(t: Long) { serving = false; end = 0L; set("find"); till = t + 4000; radio.leave { if (mode == "find") search(env.now()) } }
}
