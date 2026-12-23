#!/usr/bin/env bash
# Ключ подписи Android. Нужен один секрет ANDROID_SIGN_PASSWORD (длинный случайный пароль, создаёт create-signing-key.ps1).
# Первый раз ключ создаётся здесь и сохраняется в репозиторий ЗАШИФРОВАННЫМ (android/signing/release.jks.enc); дальше используется всегда он.
# Старый способ (4 секрета ANDROID_KEYSTORE_*) тоже работает и имеет приоритет.
set -euo pipefail
ENC=android/signing/release.jks.enc; JKS="$RUNNER_TEMP/release.jks"
out() { { echo "KEYSTORE_FILE=$JKS"; echo "KEYSTORE_PASSWORD=$1"; echo "KEY_ALIAS=$2"; echo "KEY_PASSWORD=$3"; } >> "$GITHUB_ENV"; }
if [ -n "${S_B64:-}" ]; then echo "$S_B64" | base64 -d > "$JKS"; out "$S_STORE" "$S_ALIAS" "$S_KEY"; echo "Подпись: ключ из секретов ANDROID_KEYSTORE_*"; exit 0; fi
export PW; PW="$(printf %s "${S_PASSWORD:-}" | tr -d '[:space:]')"
main() { [ "${GITHUB_REF:-}" = refs/heads/main ] && [ "${GITHUB_EVENT_NAME:-}" != pull_request ]; }
if [ -z "$PW" ]; then
  if [ -f "$ENC" ] && main; then echo "::error::Секрет ANDROID_SIGN_PASSWORD пропал. Без него обновления на телефоны не встанут, поэтому релиз не выпускается."; exit 1; fi
  echo "::warning::Секрет ANDROID_SIGN_PASSWORD не задан — APK подписан временным ключом, кнопка обновления на Android работать не будет."; exit 0
fi
[ ${#PW} -ge 20 ] || { echo "::error::ANDROID_SIGN_PASSWORD короче 20 символов: создайте его скриптом create-signing-key.ps1."; exit 1; }
CR=(-aes-256-cbc -pbkdf2 -iter 600000 -md sha256 -pass env:PW)
if [ -f "$ENC" ]; then
  openssl enc -d "${CR[@]}" -in "$ENC" -out "$JKS" 2>/dev/null && keytool -list -keystore "$JKS" -storepass:env PW >/dev/null 2>&1 || { echo "::error::Пароль в ANDROID_SIGN_PASSWORD не подходит к ключу. Верните прежний (файл Документы\\TalkWifi-key\\password.txt)."; exit 1; }
elif main; then
  keytool -genkeypair -keystore "$JKS" -storetype PKCS12 -alias talkwifi -keyalg RSA -keysize 4096 -validity 36500 -storepass:env PW -keypass:env PW -dname 'CN=Talk Wi-Fi, O=Panacea Universal' 2>/dev/null
  mkdir -p android/signing; openssl enc "${CR[@]}" -in "$JKS" -out "$ENC"
  git config user.name 'github-actions[bot]'; git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
  git add "$ENC"; git commit -qm "Ключ подписи Android (зашифрован)"; git push origin HEAD:main      # не сохранился ключ — не выпускаем релиз
else echo "::warning::Ключ ещё не создан: он появится при первой сборке ветки main."; exit 0; fi
out "$PW" talkwifi "$PW"; echo "Подпись: постоянный ключ"
