package android.util;
public class Base64 { public static final int NO_WRAP = 2, URL_SAFE = 8;
  public static String encodeToString(byte[] b, int f) { return ((f & 8) != 0 ? java.util.Base64.getUrlEncoder() : java.util.Base64.getEncoder()).encodeToString(b); }
  public static String encodeToString(byte[] b, int o, int l, int f) { return encodeToString(java.util.Arrays.copyOfRange(b, o, o + l), f); }
  public static byte[] decode(String s, int f) { return ((f & 8) != 0 ? java.util.Base64.getUrlDecoder() : java.util.Base64.getDecoder()).decode(s.replaceAll("\\s", "")); } }
