#!/usr/bin/env bash
# Постоянный ключ подписи Android — полностью автоматически, без секретов и действий владельца.
# Первая сборка main создаёт ключ и кладёт его в ЧЕРНОВИК релиза «signing-key»: черновики видны только тем, у кого есть право записи в репозиторий.
# Отпечаток ключа хранится в android/signing/fingerprint.txt: если черновик удалят, сборка остановится, а не выпустит несовместимую версию.
set -euo pipefail
TAG=signing-key; R="$GITHUB_REPOSITORY"; FP=android/signing/fingerprint.txt; JKS="$RUNNER_TEMP/release.p12"; PW=talkwifi
if [ "${GITHUB_REF:-}" != refs/heads/main ] || [ "${GITHUB_EVENT_NAME:-}" = pull_request ]; then echo "Проверочная сборка: временный ключ"; exit 0; fi
fp() { keytool -list -v -keystore "$JKS" -storepass $PW -alias talkwifi 2>/dev/null | grep -m1 'SHA256:' | tr -d ' \t' | cut -d: -f2-; }
ID=$(gh api "repos/$R/releases" --paginate --jq ".[] | select(.draft and .tag_name==\"$TAG\") | .assets[] | select(.name==\"release.p12\") | .id" | head -1)
if [ -n "$ID" ]; then
  gh api -H 'Accept: application/octet-stream' "repos/$R/releases/assets/$ID" > "$JKS"
elif [ -f "$FP" ]; then
  echo "::error::Черновик релиза «$TAG» с ключом подписи удалён. Без него обновления на телефоны не встанут, релиз не выпускается."; exit 1
else
  keytool -genkeypair -keystore "$JKS" -storetype PKCS12 -alias talkwifi -keyalg RSA -keysize 4096 -validity 36500 -storepass $PW -keypass $PW -dname 'CN=Talk Wi-Fi, O=Panacea Universal' 2>/dev/null
  gh release create "$TAG" "$JKS" -R "$R" --draft --title 'Ключ подписи Android — НЕ УДАЛЯТЬ и НЕ ПУБЛИКОВАТЬ' --notes 'Служебный черновик. Им подписываются все версии для Android; если его удалить, кнопка обновления на телефонах перестанет работать.' >/dev/null
  mkdir -p "$(dirname "$FP")"; fp > "$FP"; [ -s "$FP" ]
  git config user.name 'github-actions[bot]'; git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
  git add "$FP"; git commit -qm "Отпечаток ключа подписи Android"; git push -q origin HEAD:main
fi
[ "$(fp)" = "$(cat "$FP")" ] || { echo "::error::Ключ не совпадает с $FP"; exit 1; }
{ echo "KEYSTORE_FILE=$JKS"; echo "KEYSTORE_PASSWORD=$PW"; echo "KEY_ALIAS=talkwifi"; echo "KEY_PASSWORD=$PW"; } >> "$GITHUB_ENV"; echo "Подпись: постоянный ключ $(cut -c1-23 "$FP")…"
