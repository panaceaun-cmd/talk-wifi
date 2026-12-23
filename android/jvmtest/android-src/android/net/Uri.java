package android.net;
public class Uri { public final String p; public Uri(String p) { this.p = p; } public String toString() { return p; } public static String decode(String s) { return java.net.URLDecoder.decode(s.replace("+", "%2B"), java.nio.charset.StandardCharsets.UTF_8); } public static Uri parse(String s) { return new Uri(s); } }
