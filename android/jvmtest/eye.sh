#!/usr/bin/env bash
# Проверка EyeTurn (поворот по картинке камеры) на компьютере: bash android/jvmtest/eye.sh (компилятор ставит build.sh)
set -e; H="$(cd "$(dirname "$0")" && pwd)"; W="${TW_JVM:-$HOME/.cache/talkwifi-jvm}"; "$W/kotlinc/bin/kotlinc" "$H/EyeTest.kt" "$H/../app/src/main/java/com/talkwifi/EyeTurn.kt" -include-runtime -d "$W/eye.jar" 2>/dev/null; java -Dfile.encoding=UTF-8 -Dstdout.encoding=UTF-8 -cp "$W/eye.jar" com.talkwifi.EyeTestKt
