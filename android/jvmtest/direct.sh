#!/usr/bin/env bash
# «Без роутера»: порядок поиска и раздачи (Direct.kt) на выдуманном радио и сборка DirectWifi.kt с настоящим Android SDK. Сначала build.sh.
set -e; HERE="$(cd "$(dirname "$0")" && pwd)"; K="$HERE/../app/src/main/java/com/talkwifi"; W="${TW_JVM:-$HOME/.cache/talkwifi-jvm}"; T=$(mktemp -d)
cat > $T/s.kt <<'K'
package androidx.core.content
object ContextCompat { const val RECEIVER_EXPORTED = 2; fun checkSelfPermission(c: android.content.Context, p: String) = 0; fun registerReceiver(c: android.content.Context, r: android.content.BroadcastReceiver, f: android.content.IntentFilter, n: Int): android.content.Intent? = null }
K
"$W/kotlinc/bin/kotlinc" -nowarn -cp "$W/ap/android-37/android.jar" "$K/Direct.kt" "$K/DirectWifi.kt" $T/s.kt "$HERE/DirectTest.kt" -d $T/out 2>&1 | grep -v "^Picked\|^warning" || true
java -cp "$T/out:$W/kotlinc/lib/kotlin-stdlib.jar" com.talkwifi.DirectTestKt 2>&1 | grep -v ^Picked
