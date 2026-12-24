'use strict';
// Брандмауэр Windows: без разрешения телефоны не могут подключиться к ноутбуку сами. Правило ставится один раз, по кнопке, с подтверждением Windows (UAC).
const { execFile } = require('child_process');
const NAME = 'Talk Wi-Fi (LAN)';
/** Сценарий: убрать запреты для этой программы (их создаёт окно Windows, если в нём нажали «Отмена») и разрешить входящие. */
const script = (exe) => { const p = "'" + String(exe).replace(/'/g, "''") + "'";
  return `Get-NetFirewallApplicationFilter -Program ${p} -ErrorAction SilentlyContinue | Get-NetFirewallRule | Where-Object { $_.Action -eq 'Block' -or $_.DisplayName -eq '${NAME}' } | Remove-NetFirewallRule; New-NetFirewallRule -DisplayName '${NAME}' -Direction Inbound -Program ${p} -Action Allow -Profile Any | Out-Null`; };
const enc = (s) => Buffer.from(s, 'utf16le').toString('base64');
const ps = (args) => new Promise((ok) => execFile('powershell.exe', ['-NoProfile', '-NonInteractive', '-ExecutionPolicy', 'Bypass', ...args], { windowsHide: true, timeout: 120000 }, (e, out) => ok({ err: e, out: String(out || '') })));
/** Есть ли разрешение и нет ли запрета. null — узнать не удалось. */
async function check(exe) {
  const p = "'" + String(exe).replace(/'/g, "''") + "'"; const r = await ps(['-EncodedCommand', enc(`$r = @(Get-NetFirewallApplicationFilter -Program ${p} -ErrorAction SilentlyContinue | Get-NetFirewallRule | Where-Object { $_.Enabled -eq 'True' -and $_.Direction -eq 'Inbound' }); $b = @($r | Where-Object { $_.Action -eq 'Block' }).Count; $a = @($r | Where-Object { $_.Action -eq 'Allow' }).Count; "FW $a $b"`)]);
  const m = /FW (\d+) (\d+)/.exec(r.out); return m ? +m[1] > 0 && +m[2] === 0 : null;
}
/** Поставить правило: Windows спросит подтверждение администратора. */
const allow = (exe) => ps(['-Command', `Start-Process powershell -Verb RunAs -WindowStyle Hidden -Wait -ArgumentList '-NoProfile -ExecutionPolicy Bypass -EncodedCommand ${enc(script(exe))}'`]);
module.exports = { check, allow, script, NAME };
