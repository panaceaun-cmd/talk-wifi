package androidx.compose.runtime
import kotlin.reflect.KProperty
interface State<T> { val value: T }
interface MutableState<T> : State<T> { override var value: T }
class Box<T>(@Volatile override var value: T) : MutableState<T>
class IntBox(@Volatile override var value: Int) : MutableState<Int>
class LongBox(@Volatile override var value: Long) : MutableState<Long>
fun <T> mutableStateOf(v: T): MutableState<T> = Box(v)
fun mutableIntStateOf(v: Int): MutableState<Int> = IntBox(v)
fun mutableLongStateOf(v: Long): MutableState<Long> = LongBox(v)
operator fun <T> State<T>.getValue(t: Any?, p: KProperty<*>): T = value
operator fun <T> MutableState<T>.setValue(t: Any?, p: KProperty<*>, v: T) { value = v }
fun <T> mutableStateListOf(): androidx.compose.runtime.snapshots.SnapshotStateList<T> = androidx.compose.runtime.snapshots.SnapshotStateList()
fun <K, V> mutableStateMapOf(): MutableMap<K, V> = java.util.concurrent.ConcurrentHashMap<K, V>()
