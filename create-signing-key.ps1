# Talk Wi-Fi: создаёт пароль подписи Android и помогает добавить его на GitHub. Java не нужна: сам ключ создаст GitHub.
# Запуск:  powershell -ExecutionPolicy Bypass -File .\create-signing-key.ps1
$ErrorActionPreference = 'Stop'
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
$dir = Join-Path ([Environment]::GetFolderPath('MyDocuments')) 'TalkWifi-key'
$file = Join-Path $dir 'password.txt'
New-Item -ItemType Directory -Force -Path $dir | Out-Null
if (Test-Path $file) {
    $pw = (Get-Content $file -Raw).Trim()
    Write-Host 'Пароль уже создан раньше, используем его.' -ForegroundColor Yellow
} else {
    $b = New-Object byte[] 32
    [System.Security.Cryptography.RandomNumberGenerator]::Create().GetBytes($b)
    $pw = -join ($b | ForEach-Object { $_.ToString('x2') })
    Set-Content -Path $file -Value $pw -Encoding ASCII
}
Set-Clipboard -Value $pw
Write-Host ''
Write-Host 'Сейчас откроется страница GitHub (войдите как panaceaun-cmd). Сделайте там 3 действия:' -ForegroundColor Cyan
Write-Host '  1) В поле Name впишите:   ANDROID_SIGN_PASSWORD'
Write-Host '  2) В поле Secret нажмите Ctrl+V (пароль уже скопирован)'
Write-Host '  3) Нажмите зелёную кнопку Add secret'
Start-Process 'https://github.com/panaceaun-cmd/talk-wifi/settings/secrets/actions/new'
Read-Host 'Когда секрет добавлен, вернитесь сюда и нажмите Enter'
Set-Clipboard -Value ' '
Write-Host ''
Write-Host 'Готово. Напишите Claude: ключ готов' -ForegroundColor Green
Write-Host "Сохраните копию файла $file (например, на флешку). Никому его не отправляйте. Потеряете - обновлять телефоны кнопкой станет нельзя." -ForegroundColor Yellow
Read-Host 'Нажмите Enter для выхода'
