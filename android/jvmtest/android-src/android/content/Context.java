package android.content;
import java.io.File; import java.util.*;
public class Context {
  public static final String WIFI_SERVICE = "wifi", CONNECTIVITY_SERVICE = "connectivity";
  public File dir = new File(System.getProperty("tw.dir"));
  private final Map<String, SharedPreferences> prefs = new HashMap<>();
  public Context getApplicationContext() { return this; }
  public Object getSystemService(String n) { return n.equals("wifi") ? new android.net.wifi.WifiManager() : null; }
  public final <T> T getSystemService(Class<T> c) { return null; }
  public synchronized SharedPreferences getSharedPreferences(String n, int m) { return prefs.computeIfAbsent(n, k -> new Prefs(new File(dir, "prefs_" + k + ".txt"))); }
  public File getFilesDir() { return dir; }
  public File getCacheDir() { return dir; }
  public File getExternalFilesDir(String t) { return dir; }
  public ContentResolver getContentResolver() { return new ContentResolver(); }
  public boolean stopService(Intent i) { return true; }
  public android.content.pm.PackageManager getPackageManager() { return null; } public void startActivity(Intent i) {}
  public String getPackageName() { return "com.talkwifi"; }
  public String getPackageCodePath() { return ""; }
}
