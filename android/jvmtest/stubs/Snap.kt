package androidx.compose.runtime.snapshots
class SnapshotStateList<T> : MutableList<T> by java.util.Collections.synchronizedList(ArrayList<T>())
