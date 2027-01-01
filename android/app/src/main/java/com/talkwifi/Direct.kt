package com.talkwifi

/**
 * «Без роутера»: телефоны сами создают сеть Wi-Fi (Wi-Fi Direct), и к ней подключаются остальные телефоны и ноутбуки. Bluetooth и интернет не нужны.
 * Имя и пароль сети одинаковы у всех и описаны в docs/PROTOCOL.md: сеть заменяет собой роутер в общественном месте, а не тайну. Кто есть кто, по-прежнему проверяют ключи, всё содержимое зашифровано.
 * Порядок: сначала ищем чужую сеть, не нашли — создаём свою на случайное время; никто не пришёл — снова ищем. Поэтому двое, включившие программу одновременно, всё равно встретятся.
 * Здесь только решения; само радио — в DirectWifi.kt (так порядок можно проверить без телефона).
 */
class Direct(private val radio: Radio, private val env: Env) {
    companion object { const val NAME = "DIRECT-TW-TalkWiFi"; const val PASS = "talkwifi-direct-1"; const val PRE = "192.168.49."; const val JOIN = 8000L }
    /** Сеть Wi-Fi Direct, в которой телефон сейчас: ours — наша, owner — её создали мы, n — сколько устройств пришло к нам. */
    class Group(val ours: Boolean, val owner: Boolean, val n: Int)
    interface Radio {
        fun look(cb: (Group?) -> Unit)
        /** Просьба принята или нет; вышло ли — видно по look. */
        fun join(cb: (Boolean) -> Unit)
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
    }
    /** off — не нужна; find — ищем чужую; host — раздаём сами; in — вошли; other — телефон занят другой сетью Wi-Fi Direct (телевизор, принтер). */
    var mode = "off"; private set
    var members = 0; private set
    private var till = 0L; private var goneAt = 0L; private var alone = 0L; private var rivalAt = 0L; private var split = 0L; private var born = 0L; private var asked = 0L; private var turns = 0; private var quick = false
    private fun set(m: String, n: Int = 0) { val x = m != mode || n != members; mode = m; members = n; if (x) env.changed(m) }
    /** Начать заново прямо сейчас (кнопка «Обновить связь»). */
    fun kick() { if (mode == "find") till = 0L; turns = 0; tick() }
    fun stop() { if (mode == "host" || mode == "in" || mode == "find") radio.leave { }; set("off"); till = 0L }

    fun tick() {
        val t = env.now(); if (env.gone()) { if (goneAt == 0L) goneAt = t } else goneAt = 0L
        if (asked > 0L && t - asked < 8000) return; asked = t      // ответа радио ещё нет
        radio.look { g -> asked = 0L; step(g) }
    }
    private fun step(g: Group?) {
        val t = env.now(); val links = env.links()
        if (g != null && !g.ours) { set("other"); till = 0L; return }
        val have = g != null
        if (goneAt > 0L && t - goneAt > 6000 && !(have && links > 0 && env.busy())) { if (have || mode == "find") radio.leave { }; set("off"); till = 0L; return }
        if (g != null) {
            if (g.owner) {
                if (mode != "host") { born = t; alone = t; till = t + if (quick) (if (env.role() == 1) 20000L else 9000L) + env.rnd(5000) else if (turns < 40) 7000L + env.rnd(5000) else 30000L + env.rnd(30000); quick = false }
                set("host", g.n); if (g.n > 0 || links > 0) { alone = t; turns = 0 }; if (links > 0) env.met(1)
                if (env.busy() && (g.n > 0 || links > 0)) return
                if (!env.want() && links == 0 && g.n == 0 && t - alone > 60000) { radio.leave { }; set("off"); return }
                if (g.n == 0 && links == 0) { if (t > till) { turns++; if (lot()) till = t + 7000L + env.rnd(5000) else again(t) }; return }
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
        if (mode != "find") { if (env.role() == 2 || env.role() == 0 && !lot()) search(t) else { quick = true; set("find"); serve(t) }; return }      // кто-то ищет, кто-то сразу раздаёт: двое, начавшие вместе, встречаются быстрее
        if (t < till) return
        if (till == 0L) { search(t); return }
        if (!lot()) { again(t); return }
        // чужой сети нет: создаём свою
        serve(t)
    }
    /** Жребий «раздавать»: очередь не годится — двое могли бы долго меняться ролями в такт. Кто раньше раздавал, чаще раздаёт и теперь. */
    private fun lot() = when (env.role()) { 1 -> env.rnd(4) != 0; 2 -> env.rnd(4) == 0; else -> env.rnd(2) == 0 }
    private fun serve(t: Long) { till = t + 8000; radio.leave { radio.host { ok -> if (!ok) till = env.now() + 2000 + env.rnd(3000) } } }
    private fun search(t: Long) { set("find"); till = t + JOIN; radio.join { ok -> if (!ok) till = env.now() + 2500 } }
    /** Выйти и искать заново: просить о подключении можно, только когда прежняя сеть закрыта, иначе Android откажет. */
    private fun again(t: Long) { set("find"); till = t + JOIN; radio.leave { if (mode == "find") search(env.now()) } }
}
