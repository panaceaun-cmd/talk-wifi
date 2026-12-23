; Talk Wi-Fi: установка без вопросов поверх работающей программы.
!macro customCheckAppRunning
  ; Программа по «крестику» прячется к часам, поэтому закрываем её сами. Без ключа /T: иначе закрылся бы и установщик, запущенный кнопкой обновления.
  nsExec::Exec 'taskkill /F /IM "Talk Wi-Fi.exe"'
  Pop $0
  Sleep 1200
!macroend
!macro customInstall
  ; Версии до 0.15.5 могли стоять «для всех пользователей»: убираем вторую копию (Windows один раз спросит разрешение). Переписка хранится отдельно и остаётся.
  ${If} ${FileExists} "$PROGRAMFILES64\Talk Wi-Fi\Uninstall Talk Wi-Fi.exe"
    ExecShellWait "runas" "$PROGRAMFILES64\Talk Wi-Fi\Uninstall Talk Wi-Fi.exe" "/S /allusers"
    Sleep 3000
  ${EndIf}
!macroend
