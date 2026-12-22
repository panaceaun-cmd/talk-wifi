# Talk Wi-Fi: создаёт ключ подписи Android и помогает завести 4 секрета на GitHub.
# Запуск:  powershell -ExecutionPolicy Bypass -File .\create-signing-key.ps1
$ErrorActionPreference = 'Stop'
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
$repo = 'panaceaun-cmd/talk-wifi'
$secretsUrl = "https://github.com/$repo/settings/secrets/actions/new"

# 1. Ищем keytool (он входит в Java)
$keytool = $null
$cmd = Get-Command keytool -ErrorAction SilentlyContinue
if ($cmd) { $keytool = $cmd.Source }
if (-not $keytool) {
    $candidates = @(
        "$env:ProgramFiles\Android\Android Studio\jbr\bin\keytool.exe",
        "${env:ProgramFiles(x86)}\Android\Android Studio\jbr\bin\keytool.exe"
    )
    $candidates += @(Get-ChildItem "$env:ProgramFiles\Eclipse Adoptium\*\bin\keytool.exe" -ErrorAction SilentlyContinue | Select-Object -ExpandProperty FullName)
    $candidates += @(Get-ChildItem "$env:ProgramFiles\Java\*\bin\keytool.exe" -ErrorAction SilentlyContinue | Select-Object -ExpandProperty FullName)
    $keytool = $candidates | Where-Object { $_ -and (Test-Path $_) } | Select-Object -First 1
}
if (-not $keytool) {
    Write-Host 'Java не найдена. Сейчас откроется страница загрузки: скачайте и установите Temurin 17 (файл .msi), затем запустите этот файл снова.' -ForegroundColor Yellow
    Start-Process 'https://adoptium.net/temurin/releases/?version=17&os=windows'
    Read-Host 'Нажмите Enter для выхода'
    exit 1
}

# 2. Ключ хранится в «Документы\TalkWifi-key»
$dir = Join-Path ([Environment]::GetFolderPath('MyDocuments')) 'TalkWifi-key'
New-Item -ItemType Directory -Force -Path $dir | Out-Null
$jks = Join-Path $dir 'talkwifi.jks'

function Read-PlainPassword($prompt) {
    $s = Read-Host $prompt -AsSecureString
    $b = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($s)
    try { return [Runtime.InteropServices.Marshal]::PtrToStringAuto($b) } finally { [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($b) }
}

if (Test-Path $jks) {
    Write-Host "Ключ уже создан раньше: $jks" -ForegroundColor Yellow
    Write-Host 'Он будет использован снова. Введите тот же пароль, который задавали при создании.'
    $pw = Read-PlainPassword 'Пароль ключа'
} else {
    do {
        $pw = Read-PlainPassword 'Придумайте пароль ключа (не короче 8 символов) и запомните его'
        $pw2 = Read-PlainPassword 'Повторите пароль'
        if ($pw.Length -lt 8 -or $pw -ne $pw2) { Write-Host 'Пароли не совпадают или короче 8 символов. Попробуйте ещё раз.' -ForegroundColor Red; $pw = $null }
    } until ($pw)
    $env:TW_PW = $pw
    & $keytool -genkeypair -keystore $jks -alias talkwifi -keyalg RSA -keysize 4096 -validity 36500 -storepass:env TW_PW -keypass:env TW_PW -dname 'CN=Talk Wi-Fi, O=Panacea Universal'
    if ($LASTEXITCODE -ne 0 -or -not (Test-Path $jks)) { throw 'Не удалось создать ключ.' }
    Write-Host "Ключ создан: $jks" -ForegroundColor Green
}

# 3. Четыре секрета: каждый раз значение уже лежит в буфере обмена — останется вставить (Ctrl+V)
$b64 = [Convert]::ToBase64String([IO.File]::ReadAllBytes($jks))
$secrets = @(
    @{ Name = 'ANDROID_KEYSTORE_B64';      Value = $b64 },
    @{ Name = 'ANDROID_KEYSTORE_PASSWORD'; Value = $pw },
    @{ Name = 'ANDROID_KEY_ALIAS';         Value = 'talkwifi' },
    @{ Name = 'ANDROID_KEY_PASSWORD';      Value = $pw }
)
Start-Process $secretsUrl
$i = 0
foreach ($s in $secrets) {
    $i++
    Set-Clipboard -Value $s.Value
    Write-Host ''
    Write-Host "Секрет $i из 4" -ForegroundColor Cyan
    Write-Host "  1) В браузере, в поле Name, впишите:  $($s.Name)"
    Write-Host '  2) В поле Secret нажмите Ctrl+V (значение уже скопировано)'
    Write-Host '  3) Нажмите зелёную кнопку Add secret'
    if ($i -lt 4) {
        Write-Host '  4) Откроется список секретов: нажмите New repository secret'
        Write-Host '     (или откройте ' $secretsUrl ')'
    }
    Read-Host 'Когда секрет добавлен, вернитесь сюда и нажмите Enter'
}
Set-Clipboard -Value ' '
Remove-Item Env:TW_PW -ErrorAction SilentlyContinue
Write-Host ''
Write-Host 'Готово: все 4 секрета добавлены.' -ForegroundColor Green
Write-Host "ВАЖНО: сохраните копию папки $dir и пароль в надёжном месте. Потеряете ключ — обновлять приложение можно будет только переустановкой. Никому не отправляйте файл .jks." -ForegroundColor Yellow
Read-Host 'Нажмите Enter для выхода'
