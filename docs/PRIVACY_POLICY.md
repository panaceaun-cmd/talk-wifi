# Политика конфиденциальности Talk Wi-Fi / Privacy Policy

Последнее обновление / Last updated: ____ (впишите дату / insert date)

## Русский
Talk Wi-Fi — мессенджер: рядом работает без интернета, а когда собеседник далеко — через интернет (это можно выключить).

**Мы не собираем ваши данные.** В приложении нет аналитики и рекламы. Мы не можем прочитать ваши сообщения, файлы, контакты и ник и не получаем местоположение; что видит сервер при связи через интернет, описано ниже.

**Что происходит на вашем телефоне:**
- Сообщения, файлы, голос и видео передаются напрямую между телефонами и шифруются; что может идти через сервер, описано ниже.
- История чатов и групп хранится только на вашем телефоне в зашифрованном виде. Удалить её можно кнопкой «Очистить историю».
- Ник и список доверенных устройств хранятся на вашем телефоне и удаляются вместе с приложением.
- Принятые файлы сохраняются в папку «Загрузки/TalkWifi».

**Контакты, фото и журнал звонков:** контакты (имя, ключ, фото), журнал звонков и переписка хранятся только на вашем телефоне в зашифрованном виде. Вы можете изменить или удалить контакт и очистить журнал в любой момент. Кнопка «Удалить у обоих» отправляет собеседнику запрос удалить переписку и журнал звонков с вами; приложение собеседника выполняет его автоматически, но мы не можем гарантировать удаление, если приложение изменено, или если собеседник уже сделал копию данных другим способом.

**Работа как ретранслятор:** по умолчанию ваш телефон в фоне передаёт чужие зашифрованные пакеты другим пользователям приложения, чтобы звонки и сообщения доходили на большее расстояние. Содержимое пакетов ваш телефон прочитать не может. Ретранслятор видит служебные данные: адреса отправителя и получателя (хэш ключа, не имя), размер и время пакета. Ретрансляцию можно отключить в разделе «Ещё».

**Сообщения для тех, кого нет в сети:** такое сообщение шифруется на вашем телефоне для получателя и хранится в зашифрованном виде на вашем телефоне до 7 дней, пока получатель не подтвердит получение. В это время зашифрованный «конверт» могут временно (до 24 часов, в памяти) носить с собой другие телефоны-ретрансляторы, чтобы передать его получателю при встрече. Они не могут его прочитать, но видят адреса отправителя и получателя, размер и время.

**Группы:** при создании группы участникам отправляются открытые ключи остальных участников. Участники группы, которых нет в ваших контактах, могут только писать в группу и участвовать в групповых звонках.

**Версия для Windows и сеть Wi-Fi:** для связи с компьютерами и между телефонами в одной сети приложение использует локальную сеть (UDP-маячки и TCP-соединения между устройствами). Поэтому Android-версия запрашивает системное разрешение INTERNET. В интернет приложение выходит в двух случаях: для связи через интернет (см. ниже) и по нажатию «Обновить приложение» — тогда оно запрашивает у GitHub последний релиз и скачивает файл обновления; GitHub видит ваш IP-адрес, как при любом скачивании. Никакие данные о вас, переписке и контактах не передаются. Компьютер с Windows-версией тоже работает как ретранслятор и может носить чужие запечатанные сообщения; это отключается в разделе «Ещё». В Windows-версии данные (контакты, фото, группы, переписка, журнал звонков, ключи) хранятся в зашифрованном виде средствами Windows (DPAPI) в папке профиля пользователя.

**Связь через интернет (включена по умолчанию; выключается в разделе «Ещё»):** зашифрованные пакеты между вашими контактами передаёт сервер Talk Wi-Fi (talk-wifi.panacea-universal.workers.dev, размещён в Cloudflare) и запасные общедоступные узлы других компаний: HiveMQ (broker.hivemq.com) и EMQX (broker.emqx.io). Сервер Talk Wi-Fi хранит случайный номер установки и номера её ящиков (до 30 дней после последнего входа), зашифрованные сообщения до получения, но не дольше 7 дней; журнал запросов в программе сервера выключен. Соединение с ними защищено TLS, а содержимое дополнительно закрыто сквозным шифрованием: текст, ники и адреса узлы прочитать не могут. Они видят ваш IP-адрес, случайные на вид номера ящиков, размер и время пакетов и могут временно хранить зашифрованное сообщение, пока получателя нет в сети. Через сервер и узлы проходят сообщения, координаты и сигналы для знакомства устройств. Звук, видео и файлы идут напрямую между устройствами; при этом собеседник (только человек из ваших контактов) узнаёт ваш IP-адрес, а чтобы узнать внешний адрес устройства, программа обращается к узлам STUN компаний Cloudflare и Google. Если сети не пускают напрямую, голос разговора идёт через сервер Talk Wi-Fi, а если он не отвечает — через запасной узел; голос зашифрован для собеседника: услышать его ни сервер, ни узел не могут, и он не хранится. Это включено с самого начала и выключается: «Ещё» → «Голос через сервер, если напрямую нельзя». Видео через сервер не идёт никогда, а файл подождёт прямой связи.

**Запрос в контакты:** тот, у кого есть ваш ID, может прислать вам запрос. Без вашего согласия он не сможет писать и звонить.

**Фото и файлы** отправляются без изменений, вместе со всеми данными внутри файла. Если камера телефона записывает в снимок место съёмки, получатель его увидит. Снимок, сделанный из переписки, хранится во внутренней памяти приложения и удаляется вместе с перепиской.

**Местоположение:** определяется, только когда вы сами выбираете «Моё местоположение», и отправляется после подтверждения зашифрованным сообщением выбранному чату. Мы его не получаем и в фоне не отслеживаем. Кнопка «Открыть в Google Картах» передаёт координаты Google.

**Номер телефона (по желанию):** вы можете вписать свой номер, чтобы вас находили по нему. Номер хранится на вашем телефоне и сообщается вашим контактам и тем, кого вы сами ищете по номеру. На сервер он не отправляется: из номера вычисляется код «ящика», по которому нельзя прочитать номер напрямую, но тот, кто переберёт все возможные номера, теоретически может его подобрать. СМС-проверки номера нет. Телефонная книга не загружается: приложение получает только один номер, который вы выбрали сами.

**Голосовые сообщения** передаются напрямую между устройствами или по цепочке устройств рядом, через сервер не идут. Хранятся во внутренней папке приложения и удаляются вместе с перепиской.

**Перевод через Google (выключен, пока вы не разрешите):** чтобы перевести голосовое, запись передаётся службе распознавания речи Google на телефоне, и та может отправить её на серверы Google. Текст переводит библиотека Google ML Kit прямо на телефоне, для этого она скачивает словари; по описанию Google, ML Kit может отправлять Google технические сведения о своей работе. Если вы разрешили перевод, собеседник с компьютером может попросить ваш телефон перевести вашу с ним переписку. Кнопка «Открыть в Google Переводчике» в Windows-версии передаёт текст сообщения сайту Google. Обработка описана в политике Google: https://policies.google.com/privacy

**«Прочитано» и «печатает…»** видят только ваши собеседники; это выключается в разделе «Ещё».

**Блокировка:** PIN хранится только в виде необратимого кода в зашифрованном файле. Отпечаток проверяет сам Android, приложение его не получает.

**Показ экрана** включаете только вы. Вместе с картинкой передаётся звук других программ; его можно выключить.

**Управление устройством (выключено, пока вы сами не откроете доступ):** во время разговора вы можете разрешить человеку из контактов управлять вашим устройством: придумываете пароль и срок. Запросить такой доступ у вас никто не может. Пока вами управляют, на экране видно, кто это, и есть кнопка «Отключить»; отозвать доступ можно в любой момент в разделе «Ещё». Картинка экрана, касания и клавиши идут напрямую между устройствами, мы их не получаем. На Android для этого служит служба специальных возможностей, которую включаете только вы: она выполняет касания собеседника, вставляет его текст в выбранное поле, не собирает и никуда не передаёт содержимое экрана и выключается, когда доступа ни у кого нет.

**Игра «AR Дуэль»:** начинается, только если согласились оба. Игра показывает на вашем экране картинку с камеры и прямо на телефоне ищет в кадре людей, а на телефонах без гироскопа ещё и определяет по картинке, куда повернулся телефон; картинка не записывается и никому не передаётся. Сопернику уходят только события боя (выбранное оружие, выстрел, бросок гранаты, попадание, здоровье). Датчик наклона телефона нужен только самому телефону, чтобы рассчитать бросок. В режиме «Тренировка» телефон так же сам ищет людей в кадре, чтобы в них нельзя было стрелять: картинка не записывается и никуда не передаётся.

**Игра Game CS‑PANACEA:** данные боя (движение, выстрелы, рация) идут напрямую между устройствами или по цепочке устройств рядом. Если напрямую соединиться не удалось, программа спрашивает, можно ли играть через сервер Talk Wi‑Fi: только после вашего согласия через него идут зашифрованные данные боя и рация. Прочитать данные боя и услышать рацию сервер не может.

**Порт в роутере:** чтобы звонки и игра соединялись напрямую через интернет, программа может попросить ваш роутер (UPnP) временно открыть один порт. Он открывается на час, продлевается во время игры или разговора и закрывается после них. Если UPnP в роутере выключен, ничего не меняется.

**Интернет через соседа:** если у вас есть интернет, а у подключённого рядом устройства нет, ваш телефон передаёт его зашифрованные пакеты (это расходует ваш трафик и выключается настройкой «Работать как ретранслятор»). Содержимое ему недоступно. Для голоса ваше устройство само соединяется с собеседником этого человека напрямую, поэтому они узнают IP-адреса друг друга (вашего устройства и собеседника); услышать разговор ваше устройство не может.

**QR-код:** для добавления контакта приложение использует сканер QR-кодов Google Play services. Кадры обрабатываются на устройстве и не передаются нам; при первом использовании Google может один раз скачать модуль сканера через интернет.

**Показ экрана** начинается только после нажатия «Показать экран» во время разговора (на Android — ещё и после вопроса системы). Собеседники видят всё, что есть на экране, включая уведомления, пока вы не нажмёте «Не показывать экран» или не закончите разговор. Картинка идёт им напрямую, как видео камеры, и нигде не сохраняется.

**Связь без роутера (включена; выключается в разделе «Ещё»):** когда обычной сети Wi-Fi нет, телефон создаёт свою сеть Wi-Fi, а другие устройства с Talk Wi-Fi поблизости могут к ней подключиться. Интернет через неё не раздаётся. Участники видят ваш ник и местный адрес устройства; переписка, голос и файлы зашифрованы. Компьютер с Windows подключается к такой сети сам, только если его Wi-Fi свободен.

**Разрешения:** микрофон и камера — для звонков; вибрация — для игры; Bluetooth, Wi-Fi и «Устройства поблизости» — для поиска людей рядом; разрешение геолокации требуется системой Android и службой Google Nearby для поиска по Bluetooth и Wi-Fi, а также для отправки места, если вы сами выбрали «Моё местоположение»; уведомления — для сообщений и звонков; фоновая работа, автозапуск после включения телефона и отключение экономии батареи — чтобы принимать их при свёрнутом приложении и погашенном экране (можно выключить: «Ещё» → «Всегда на связи», «Выйти и остановить фон»). Windows-версия запускается вместе с Windows; это отключается в разделе «Ещё».

**Ник и аватарка:** картинку вы выбираете сами; ник и уменьшенная картинка в зашифрованном виде отправляются только вашим контактам. Картинку можно убрать в любой момент, у контактов она тоже исчезнет.

**Поиск рядом:** ваш ник и короткая метка устройства (8 знаков) видны другим устройствам поблизости, пока приложение работает. Подключение происходит только после подтверждения кода, с вашим контактом или с ранее запомненным вами устройством.

Контакты: ____ (e-mail разработчика)

## English
Talk Wi-Fi is a messenger: nearby it works without internet, and when the other person is far away it uses the internet (this can be turned off).

**We do not collect your data.** The app has no analytics or ads. We cannot read your messages, files, contacts or nickname and never receive your location; what the server sees when you use the internet connection is described below.

- Messages, files, voice and video go directly between phones and are encrypted; what may pass through the server is described below.
- Chat and group history is stored only on your phone, encrypted. You can delete it with "Clear history".
- Your nickname and trusted-device list stay on your phone and are removed when you uninstall the app.
- Received files are saved to Downloads/TalkWifi.

**Contacts, photos and call log:** contacts (name, key, photo), the call log and chats are stored only on your phone, encrypted. You can edit or delete a contact and clear the log at any time. "Delete for both" sends the other person a request to delete the conversation and call log with you; their app does it automatically, but we cannot guarantee deletion if the app is modified or if they copied the data some other way.

**Working as a relay:** by default your phone forwards other users' encrypted packets in the background so calls and messages travel farther. Your phone cannot read their content. A relay can see routing data: sender and recipient addresses (a key hash, not a name), packet size and timing. You can turn relaying off under "More".

**Messages for people who are offline:** such a message is encrypted on your phone for the recipient and stored encrypted on your phone for up to 7 days until the recipient confirms receipt. Meanwhile other relaying phones may carry the encrypted "envelope" (up to 24 hours, in memory) to hand it over when they meet the recipient. They cannot read it, but they see sender and recipient addresses, size and time.

**Groups:** when a group is created, members receive the public keys of the other members. Group members who are not in your contacts can only post to the group and join group calls.

**Windows version and Wi-Fi networks:** to talk to computers, and between phones on the same network, the app uses the local network (UDP beacons and TCP connections between devices). The Android version therefore requests the INTERNET permission. The app goes to the internet for the internet connection described below and when you press "Update the app": it then asks GitHub for the latest release and downloads the update file; GitHub sees your IP address, as with any download. No data about you, your chats or contacts is sent. A computer running the Windows version also works as a relay and may carry other people's sealed messages; you can turn this off under "More". In the Windows version, data (contacts, photos, groups, chats, call log, keys) is stored encrypted with Windows (DPAPI) in the user profile folder.

**Internet connection (on by default; can be turned off under "More"):** encrypted packets between your contacts travel through the Talk Wi-Fi server (talk-wifi.panacea-universal.workers.dev, hosted on Cloudflare) and public backup nodes run by other companies: HiveMQ (broker.hivemq.com) and EMQX (broker.emqx.io). The Talk Wi-Fi server keeps a random installation number and its mailbox numbers (up to 30 days after the last connection), encrypted messages until received but no longer than 7 days; request logging is turned off in the server program. The connection to them uses TLS and the content is additionally end-to-end encrypted: they cannot read text, nicknames or addresses. They see your IP address, random-looking mailbox numbers, packet sizes and times, and may temporarily keep an encrypted message while the recipient is offline. Messages, coordinates and the signals that introduce devices to each other pass through the server and nodes. Audio, video and files go directly between devices; the other person (only someone in your contacts) then learns your IP address, and to find the device's external address the app contacts STUN nodes of Cloudflare and Google. If the networks do not allow a direct connection, the voice of the call goes through the Talk Wi-Fi server, or through a backup node if the server does not answer, encrypted for the other person: neither can hear it, and it is not stored. This is on from the start and can be turned off: "More" → "Voice through the server when direct is impossible". Video never goes through the server, and a file waits for a direct connection.

**Contact requests:** anyone who has your ID can send you a request. Without your consent they cannot write or call.

**Photos and files** are sent unchanged, including all data inside the file. If your camera records the location in a photo, the recipient can see it. A photo taken from a chat is kept in the app's internal storage and deleted together with the chat.

**Location:** it is determined only when you choose "My location" yourself and, after you confirm, is sent as an encrypted message to the chosen chat. We never receive it and never track it in the background. "Open in Google Maps" passes the coordinates to Google.

**Phone number (optional):** you may enter your number so people can find you by it. It is stored on your phone and shared with your contacts and with people you search for by number. It is not sent to the server: a mailbox code is derived from it; the number cannot be read from the code directly, but someone who tries all possible numbers could in theory guess it. There is no SMS verification. Your phone book is not uploaded: the app receives only the single number you pick.

**Device control (off until you open access yourself):** during a call you can let a person from your contacts control your device, with a password and a time limit you choose. Nobody can request this from you. While control is on, the screen shows who is in control and a Disconnect button; you can revoke access at any time under "More". The screen picture, taps and keys go directly between the devices and never reach us. On Android this uses an accessibility service that only you can turn on: it performs the other person's taps, inserts their text into the selected field, does not collect or send what is on the screen, and turns itself off when nobody has access.

**AR Duel game:** it starts only when both people agree. The game shows your camera picture on your own screen and looks for people in it on the phone itself (on phones without a gyroscope it also uses the picture to tell which way the phone turned); the picture is not recorded or sent to anyone. The opponent receives only game events (chosen weapons, shot, grenade throw, hit, health). The phone's tilt sensor is used only on the phone, to aim the throw.

**Game CS‑PANACEA:** battle data (movement, shots, radio) go directly between devices or through a chain of nearby devices. If a direct link cannot be made, the app asks whether it may play through the Talk Wi‑Fi server: only with your consent encrypted battle data and radio pass through it. The server cannot read the battle data or hear the radio.

**Router port:** to connect calls and the game directly over the internet, the app may ask your router (UPnP) to open one port for a while. It is opened for an hour, renewed during a game or a call and closed afterwards. If UPnP is off in the router, nothing changes.

**Internet via a neighbor:** if you have internet and a connected nearby device does not, your phone forwards its encrypted packets (this uses your data and can be turned off with "Work as a relay"). Your phone cannot read them. For voice, your device connects directly to the person your neighbor is talking to, so your device and that person learn each other's IP addresses; your device cannot hear the conversation.

**QR code:** to add a contact the app uses the Google Play services code scanner. Frames are processed on the device and are not sent to us; on first use Google may download the scanner module once over the internet.

**Link without a router (on; can be turned off under "More"):** when there is no regular Wi-Fi network, the phone creates its own one and other devices with Talk Wi-Fi nearby can join it. It does not share your internet connection. Participants see your nickname and the local address of your device; messages, voice and files are encrypted. A Windows computer joins such a network by itself only when its Wi-Fi is free.

**Permissions:** microphone and camera for calls; Bluetooth, Wi-Fi and Nearby devices to find people around you; location permission (required by Android and Google Nearby for Bluetooth/Wi-Fi scanning, and used to send your place only when you choose "My location"); notifications for messages and calls; background service, start after boot and battery-optimisation exemption to receive them while the app is minimised or the screen is off (can be turned off under "More"). The Windows version starts with Windows; this can be turned off under "More".

**Nickname and picture:** you choose the picture yourself; the nickname and a reduced picture are sent, encrypted, only to your contacts. You can remove the picture at any time and it disappears from your contacts' devices too.

**Nearby discovery:** your nickname and a short device tag (8 characters) are visible to nearby devices while the app is running. Connections are made only after code confirmation, with your contact or with a device you chose to remember.

Contact: ____ (developer e-mail)

**Voice messages** go directly between devices or along a chain of nearby devices, never through the server. They are stored in the app's private folder and removed with the chat.

**Translation with Google (off until you allow it):** to translate a voice message, the recording is handed to Google's speech recognition service on the phone, which may send it to Google's servers. Text is translated on the phone by Google ML Kit, which downloads dictionaries and, according to Google, may send Google technical data about its operation. If you allow translation, a person using a computer can ask your phone to translate your chat with them. "Open in Google Translate" in the Windows version passes the message text to Google's website. See https://policies.google.com/privacy

**"Read" and "typing…"** are visible only to the people you chat with and can be turned off under "More". **PIN** is stored only as an irreversible code in an encrypted file; fingerprints are checked by Android and never reach the app. **Screen sharing** is started only by you and includes the sound of other apps, which you can turn off.
