# Описание для магазина (Google Play)

## Название / Title
Talk Wi-Fi

## Краткое описание (до 80 символов)
RU: Чат, звонки и файлы: рядом без интернета, далеко — через интернет
EN: Chat, calls, files: offline nearby, over the internet far away

## Полное описание
RU:
Talk Wi-Fi — мессенджер, который рядом работает даже без интернета и мобильной связи, а далеко — через интернет.

• Автоматически находит других пользователей поблизости
• Вызов по номеру телефона, если у собеседника тоже есть Talk Wi-Fi
• Отправка своего местоположения
• Личные и групповые чаты, голосовые сообщения, ответы, пересылка и поиск
• Перевод сообщений через Google (по вашему разрешению)
• Блокировка PIN-кодом и отпечатком, шесть тем оформления
• Голосовые и видеозвонки, групповые звонки
• Режим рации: держите кнопку и говорите
• Передача файлов напрямую
• Сквозное шифрование и проверка подлинности устройств
• Работает в фоне, уведомления о сообщениях и звонках
• Русский и английский языки
• Нет регистрации, нет сбора данных, сквозное шифрование

Для лучшего качества видео подключите телефоны к одной Wi-Fi сети или к точке доступа одного из них.

EN:
Talk Wi-Fi lets you chat with people nearby even without internet or mobile coverage, and over the internet when they are far away.

• Finds other users around you automatically
• Call by phone number when the other person has Talk Wi-Fi too
• Share your location
• Private and group chats, voice messages, replies, forwarding and search
• Message translation with Google (with your permission)
• PIN and fingerprint lock, six themes
• Voice and video calls, group calls
• Walkie-talkie mode: hold the button and talk
• Direct file transfer
• End-to-end encryption and device authentication
• Runs in the background with message and call notifications
• Russian and English
• No sign-up, no data collection, end-to-end encryption

For best video quality put phones on the same Wi-Fi network or on one phone's hotspot.

## Для Play Console (декларации)
- Сбор данных (Data safety): данные не собираются; всё передаётся только между устройствами пользователей. ИСКЛЮЧЕНИЕ: перевод голосовых передаёт запись Google (по разрешению пользователя), а библиотека ML Kit отправляет Google технические данные — перед публикацией заполнить форму по https://developers.google.com/ml-kit/android-data-disclosure.
- Игра «AR Дуэль» и «Прохождение»: условная стрельба по изображению собеседника, зомби, монстрам, животным-мутантам и солдатам с красными брызгами; «Тренировка» — то же поверх картинки с камеры (телевизор, улица), стрельба в людей наказывается; пугающие сцены (паук, темнота), мигание экрана с 5-го уровня (выключается в меню) — указать в анкете возрастного рейтинга.
- Служба специальных возможностей (`ControlService`, управление телефоном по разрешению хозяина): нужна отдельная декларация AccessibilityService API и видео; программа НЕ является средством для людей с ограниченными возможностями (`isAccessibilityTool` не ставить). Google может отказать: тогда выпускать в магазине версию без этой службы.
- Фоновая служба mediaProjection — показ экрана собеседнику.
- Фоновая служба — типы: connectedDevice (поиск и связь с устройствами рядом), microphone и camera (во время звонка). Нужно описание и короткое видео, как это работает.
- Разрешения: микрофон, камера, Bluetooth, Nearby Wi-Fi, уведомления, полноэкранные уведомления (входящий звонок), игнорирование оптимизации батареи.
- Прочитайте актуальные правила Google Play для чат-приложений и «анонимных» чатов: в приложении видны ники людей поблизости.
