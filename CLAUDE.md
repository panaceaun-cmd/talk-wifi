# Памятка для Claude (работа с этим репозиторием)

Проект: **Talk Wi-Fi** — мессенджер для Android и Windows: рядом без интернета, далеко через интернет (чат, звонки, видео, рация, шифрование). Владелец говорит по-русски: отвечай по-русски, давай пошаговые инструкции с готовыми командами и ссылками.

Репозиторий: https://github.com/panaceaun-cmd/talk-wifi (публичный, `main`). Прежний адрес до 22.12.2026: `pugachej2-png/talk-wifi` (больше не используется).

## Структура
- `android/` — Android (Kotlin, Jetpack Compose). Связь: Google Nearby и общая Wi-Fi сеть (`LanLink.kt`), ядро в `Net.kt`, `Core.kt`, `Mesh.kt`, шифрование `Secure.kt`, `Sealed.kt`.
- `windows/` — Windows (Electron). Ядро в `src/` (`net.js`, `lan.js`, `secure.js`, `mesh.js`, `sealed.js`, `files.js`, `controller.js`), окно в `renderer/` (`app.js` — экраны, `calls.js` — звонки, `voice.js` — голос через сеть). Файлы повторяют логику одноимённых `.kt`: исправляя ошибку в одном приложении, проверь второе.
- `android/jvmtest/` — стенд: настоящее ядро Android на Java + Windows-ядро по сети.
- `docs/PROTOCOL.md` — общий протокол Android ↔ Windows. **Меняешь протокол — меняй обе стороны и этот файл.**
- `.github/workflows/build.yml` — сборка обоих приложений и автоматический релиз при push в `main`.

## Как внести изменение
1. Правь файлы, коммить от имени «Claude», `git push origin main`.
2. Перед пушем в `windows/` выполни `cd windows && npm install && npm test` (проверки шифрования, подключения, чата, обновления, экранов). Для совместимости с Android: `npm run test:interop` (нужна Java).
3. Окна Windows: `xvfb-run -a npm run test:e2e`. Ядро Android: `bash android/jvmtest/build.sh && node android/jvmtest/bridge.js` ; виртуальный Wi-Fi с изоляцией клиентов: `pip install pyroute2 && node android/jvmtest/lab.js` (нужен root) (проверяет типы и работу всего, кроме экранов, Nearby, WebRTC). Полный APK в сессии собрать нельзя (нет SDK), поэтому после пуша смотри сборку: `gh run list --limit 3`, затем `gh run view <id> --log-failed`. Ошибку компиляции исправь и запушь снова.
4. Релиз создаётся сам, только если зелёные **обе** сборки (job `release` ждёт `android` и `windows`). Проверка: `gh api repos/{owner}/{repo}/releases/latest`.
5. В приложениях кнопка **«Обновить приложение»** (вкладка «Ещё») скачивает последний релиз с GitHub и ставит его. Не ломай её: `android/.../Updater.kt`, `windows/src/updater.js`, настройки `publish` в `build.yml`.

## Проверка интернет-режима
- `node windows/test/wan_test.js` — ядро Windows через свой узел `test/broker.js` (обрывы, докачка); `npm run test:e2e:wan` — настоящие окна; `android/jvmtest/inet.js` — ядро Android ↔ Windows. `REAL=1` — настоящие узлы (из песочницы недоступны, идут в `device-test`).
- `[inet]` в сообщении коммита ветки `device-test` — только проверка через настоящий интернет (`.github/device/inet.js`: шторка, вызов, видео, файлы с выключением сети).
- Обновление на Android: `Fetch.kt` (куски, докачка, неизменившиеся части APK — из установленного приложения), проверка `node android/jvmtest/fetch.js старый.apk новый.apk`. В выпусках только ARM и сжатые библиотеки; R8 только выбрасывает лишнее (без переименования).
- Поиск рядом, одинаковые ники, профиль: `node android/jvmtest/find.js` (LC_ALL=C.UTF-8).
- Прямой канал на стенде имитируют `windows/test/fakepipe.js` и `android/jvmtest/stubs/Webrtc.kt`. Без интернета: `node android/jvmtest/lab.js isolated` (нужны root, pyroute2).
- Номера телефонов и мост «рядом ↔ интернет»: `windows/test/phone_test.js` и `node android/jvmtest/number.js` (после `build.sh`, `LC_ALL=C.UTF-8`). Новые виды пакетов соседей — сверять с уже занятыми (`gm` — группа).
- История: у каждого чата свой зашифрованный файл (`windows/src/store.js`, `Store.kt`), проверки `windows/test/history_test.js`, `android/jvmtest/history.js`. Файлы не сжимать и не переименовывать. Снимки экрана возможны только в сборке `-PallowShots=1`.
- Звонки и файлы привязаны к адресу человека, а не к соединению: путь (рядом → цепочка → интернет) меняется на ходу.

## Сообщения, перевод, темы, PIN, окошко, звук экрана, экран в видеоразговоре
- Windows: `renderer/msgs.js`, `controller.js`; Android: `ChatUi.kt`, `VoiceMsg.kt`, `GoogleTr.kt`, `ScreenSound.kt`, `Core.kt`. Протокол — раздел 8а. Проверки: `windows/test/chat_test.js`, `windows/test/e2e_msgs.js`, `android/jvmtest/chat.js`, эмулятор — `[msgs]` (`.github/device/msgs.js`).
- Перевод только средствами Google на телефоне (решение владельца), без ключей. Распознавание записи — Android 13+; компьютер и старый телефон просят телефон собеседника.
- Видеоразговор: экран не гаснет сам (`Core.screen`, Windows — `prevent-display-sleep`), гаснет только при накрытии датчика (просьба владельца 26.12.2026).
- PIN закрывает экран программы, но не шифрует данные дополнительно.

## Проверка на устройствах
Push в ветку `device-test` запускает `.github/workflows/device-test.yml`: настоящая Windows и Android-эмулятор (установка, фон, перезагрузка, кнопка обновления). Отчёт — ветка `device-results`. Если в сообщении коммита есть `[call]`, идёт только проверка разговора Android ↔ компьютер (`.github/device/call.js`). Версия, с которой обновляться, — в `.github/device/from.txt` (пусто — собрать 0.15.0 из текущего кода).

## Правила
- Не коммить ключи, пароли и файлы `*.jks`. Ключ Android создаёт и берёт `.github/signing.sh` из черновика релиза `signing-key` (не удаляй, не публикуй, не скачивай без нужды); отпечаток — `android/signing/fingerprint.txt`. Не меняй подпись: от неё зависят обновления.
- Репозиторий должен оставаться публичным, иначе кнопка обновления не получит релизы.
- Интернет: узлы MQTT (`wan.js`/`Wan.kt`: первый — свой сервер `talk-wifi.panacea-universal.workers.dev`, код в `server/`, Cloudflare Worker `talk-wifi`; HiveMQ и EMQX запасные), STUN Cloudflare и Google, обновление с GitHub. **TURN нет намеренно** (решение владельца 24.12.2026): звук, видео и файлы никогда не идут через сервер, `sendAudio` смотрит только на `near`; не вышло напрямую — `nd` и объяснение. По цепочке соседей — голос, чат, место; через интернет соседа (98) — чат, место и голос: сосед сам соединяется с собеседником напрямую (`tun.js`/`Tun.kt`, проверка `windows/test/e2e_tun.js`). Сервер при push НЕ обновляется: выкладывать через коннектор Cloudflare или `wrangler deploy`. Если меняешь сетевое поведение — обнови `docs/PRIVACY_POLICY.md`.
- Версия задаётся в CI (`0.15.<номер запуска>`), вручную её не правь.
- Все тексты интерфейса — на русском и английском (Android: словарь `S` в `MainActivity.kt`; Windows: `T` в `renderer/app.js`).
- Данные собеседников из сети выводи только как текст (не HTML).

## Что пока не сделано
Android: R8 выключен (включить после проверки на телефонах). На реальных устройствах ещё не проверены: Nearby, WebRTC на телефоне, фон, обновление кнопкой. Для Google Play: убрать кнопку обновления и `REQUEST_INSTALL_PACKAGES`, собрать `.aab`. Для Windows: сертификат подписи кода.

## Перед публикацией (Google Play и т. п.) — напомнить владельцу
Владелец 24.12.2026 просил: перед публикацией проработать безопасность. Не публиковать, пока не пройдено:
- Cloudflare: удалить ключ TURN и секреты `TURN_ID`/`TURN_KEY` у `talk-wifi` (не используются; удаление владелец отложил, спросить снова).
- Ключ подписи Android: где лежит, у кого доступ, резервная копия, Play App Signing.
- Доступ к GitHub и Cloudflare: двухфакторная защита, лишние разрешения и подключения.
- Независимая проверка шифрования, сверки кода, моста через соседа (`tun`), меток в маячках, лимитов сервера.
- Зависимости: известные уязвимости; подпись установщика Windows.
- Разрешения Android, политика конфиденциальности и форма «Безопасность данных» совпадают с тем, что делает программа.
