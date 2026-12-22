package android.os;
import java.util.*; import java.util.concurrent.*;
public class Handler {
  static final ScheduledExecutorService X = Executors.newSingleThreadScheduledExecutor(r -> { Thread t = new Thread(r, "main-looper"); Looper.t = t; return t; });
  final Map<Runnable, ScheduledFuture<?>> m = new ConcurrentHashMap<>();
  public Handler(Looper l) {}
  public boolean post(Runnable r) { return postDelayed(r, 0); }
  public boolean postDelayed(Runnable r, long ms) { m.put(r, X.schedule(() -> { m.remove(r); try { r.run(); } catch (Throwable e) { System.err.println("CRASH " + e); e.printStackTrace(); } }, ms, TimeUnit.MILLISECONDS)); return true; }
  public void removeCallbacks(Runnable r) { ScheduledFuture<?> f = m.remove(r); if (f != null) f.cancel(false); }
}
