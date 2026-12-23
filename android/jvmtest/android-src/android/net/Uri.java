package android.net;
public class Uri { public final String p; public Uri(String p) { this.p = p; } public String toString() { return p; } public static Uri parse(String s) { return new Uri(s); } }
