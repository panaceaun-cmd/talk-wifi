package android.content;
import java.util.*;
class Prefs implements SharedPreferences, SharedPreferences.Editor {
  final Map<String, Object> m = new java.util.concurrent.ConcurrentHashMap<>();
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
  public boolean commit() { return true; } public void apply() {}
}
