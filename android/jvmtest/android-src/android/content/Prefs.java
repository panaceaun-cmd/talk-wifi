package android.content;
import java.util.*;
class Prefs implements SharedPreferences, SharedPreferences.Editor {
  final Map<String, Object> m = new java.util.concurrent.ConcurrentHashMap<>();
  private final java.io.File f;
  /** Хранится на диске, как на телефоне: переживает перезапуск. */
  Prefs(java.io.File f) { this.f = f; try (java.io.FileInputStream i = new java.io.FileInputStream(f)) { Properties p = new Properties(); p.load(i); for (String k : p.stringPropertyNames()) { String v = p.getProperty(k); m.put(k, v.charAt(0) == 'b' ? (Object) Boolean.valueOf(v.substring(1)) : v.substring(1)); } } catch (Exception e) { } }
  private synchronized void save() { try (java.io.FileOutputStream o = new java.io.FileOutputStream(f)) { Properties p = new Properties(); for (Map.Entry<String, Object> e : m.entrySet()) p.setProperty(e.getKey(), (e.getValue() instanceof Boolean ? "b" : "s") + e.getValue()); p.store(o, null); } catch (Exception e) { } }
  public Map<String, ?> getAll() { return new HashMap<>(m); }
  public String getString(String k, String d) { return m.containsKey(k) ? (String) m.get(k) : d; }
  public Set<String> getStringSet(String k, Set<String> d) { return d; }
  public int getInt(String k, int d) { return d; } public long getLong(String k, long d) { return d; } public float getFloat(String k, float d) { return d; }
  public boolean getBoolean(String k, boolean d) { return m.containsKey(k) ? (Boolean) m.get(k) : d; }
  public boolean contains(String k) { return m.containsKey(k); }
  public Editor edit() { return this; }
  public void registerOnSharedPreferenceChangeListener(OnSharedPreferenceChangeListener l) {} public void unregisterOnSharedPreferenceChangeListener(OnSharedPreferenceChangeListener l) {}
  public Editor putString(String k, String v) { m.put(k, v); return this; } public Editor putStringSet(String k, Set<String> v) { return this; }
  public Editor putInt(String k, int v) { return this; } public Editor putLong(String k, long v) { return this; } public Editor putFloat(String k, float v) { return this; }
  public Editor putBoolean(String k, boolean v) { m.put(k, v); return this; } public Editor remove(String k) { m.remove(k); return this; } public Editor clear() { m.clear(); return this; }
  public boolean commit() { save(); return true; } public void apply() { save(); }
}
