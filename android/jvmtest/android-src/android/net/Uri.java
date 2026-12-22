package android.net;
public class Uri { public final String p; public Uri(String p) { this.p = p; } public static Uri parse(String s) { return new Uri(s); } }
