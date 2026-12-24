-keep class org.webrtc.** { *; }
-dontwarn org.webrtc.**
# Имена и строки не трогаем, выбрасываем только неиспользуемое.
-dontobfuscate
-keepattributes *Annotation*,Signature,InnerClasses,EnclosingMethod,SourceFile,LineNumberTable
-keep class com.talkwifi.** { *; }
# Google Nearby и сканер QR проверить на эмуляторе нельзя — оставляем целиком.
-keep class com.google.android.gms.nearby.** { *; }
-keep class com.google.android.gms.internal.nearby.** { *; }
-keep class com.google.mlkit.** { *; }
-dontwarn com.google.**
