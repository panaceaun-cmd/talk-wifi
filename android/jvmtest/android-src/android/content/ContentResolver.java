package android.content;
import java.io.*; import java.lang.reflect.Proxy;
public class ContentResolver {
  public void takePersistableUriPermission(android.net.Uri u, int f) {}
  public InputStream openInputStream(android.net.Uri u) throws FileNotFoundException { return new FileInputStream(u.p); }
  public android.content.res.AssetFileDescriptor openTypedAssetFileDescriptor(android.net.Uri u, String t, android.os.Bundle o) throws FileNotFoundException { return null; }
  public OutputStream openOutputStream(android.net.Uri u) { return null; } public android.net.Uri insert(android.net.Uri u, ContentValues v) { return null; } public int update(android.net.Uri u, ContentValues v, String a, String[] b) { return 0; } public int delete(android.net.Uri u, String a, String[] b) { return 0; }
  public android.database.Cursor query(android.net.Uri u, String[] a, String b, String[] c, String d) {
    File f = new File(u.p);
    return (android.database.Cursor) Proxy.newProxyInstance(getClass().getClassLoader(), new Class[]{android.database.Cursor.class}, (p, m, x) -> switch (m.getName()) {
      case "moveToFirst" -> true; case "getColumnIndex" -> x[0].equals("_display_name") ? 0 : x[0].equals("_size") ? 1 : 2; case "getString" -> f.getName(); case "getLong" -> x[0].equals(2) ? f.lastModified() : f.length(); default -> null; });
  }
}
