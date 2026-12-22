package android.os;
public class Looper { static final Looper M = new Looper(); static volatile Thread t; public static Looper getMainLooper() { return M; } public static Looper myLooper() { return Thread.currentThread() == t ? M : null; } }
