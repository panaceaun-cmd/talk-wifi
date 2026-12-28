@echo off
rem Собирает помощника компилятором, который есть в каждой Windows. Готовый файл в репозиторий не кладём.
cd /d "%~dp0"
"%WINDIR%\Microsoft.NET\Framework64\v4.0.30319\csc.exe" /nologo /codepage:65001 /optimize+ /target:winexe /platform:anycpu /win32manifest:app.manifest /win32icon:..\build\icon.ico /out:TalkControl.exe /r:System.Windows.Forms.dll /r:System.Drawing.dll /r:System.Core.dll TalkControl.cs
