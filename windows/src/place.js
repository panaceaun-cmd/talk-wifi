'use strict';
// Местоположение — обычное сообщение со ссылкой на Google Карты: его поймёт и старая версия, и любая другая программа. Соответствует Place.kt.
const RE = /📍 https:\/\/www\.google\.com\/maps\/search\/\?api=1&query=(-?\d{1,2}\.\d{1,8}),(-?\d{1,3}\.\d{1,8})(?: ±(\d{1,6}))?/u;
const ok = (lat, lon) => Number.isFinite(lat) && Number.isFinite(lon) && Math.abs(lat) <= 90 && Math.abs(lon) <= 180;
const url = (lat, lon) => (ok(lat, lon) ? `https://www.google.com/maps/search/?api=1&query=${lat.toFixed(6)},${lon.toFixed(6)}` : '');
const text = (lat, lon, acc) => { const u = url(lat, lon); return u && '📍 ' + u + (acc > 0 ? ' ±' + Math.min(999999, Math.max(1, Math.round(acc))) : ''); };
const parse = (s) => { const m = RE.exec(String(s)); if (!m) return null; const lat = Number(m[1]), lon = Number(m[2]); return ok(lat, lon) ? { lat, lon, acc: Number(m[3]) || 0, raw: m[0] } : null; };
/** Для уведомлений и списка чатов: вместо длинной ссылки — слова. */
const short = (s, word) => { const p = parse(s); return p ? String(s).replace(p.raw, '📍 ' + word) : s; };
// Служба определения места Windows. $w.Position известно не сразу, ждём до 25 секунд.
const PS = `Add-Type -AssemblyName System.Device; $w = New-Object System.Device.Location.GeoCoordinateWatcher('High'); [void]$w.TryStart($false, [TimeSpan]::FromSeconds(5));
for ($i = 0; $i -lt 100 -and $w.Position.Location.IsUnknown -and $w.Permission -ne 'Denied'; $i++) { Start-Sleep -Milliseconds 250 }
$p = $w.Position.Location; $c = [Globalization.CultureInfo]::InvariantCulture
if ($w.Permission -eq 'Denied') { 'denied' } elseif ($p.IsUnknown) { 'unknown' } else { $p.Latitude.ToString($c) + ' ' + $p.Longitude.ToString($c) + ' ' + $p.HorizontalAccuracy.ToString($c) }`;
function locate() {
  return new Promise((r) => {
    if (process.platform !== 'win32') { r({ err: 'unknown' }); return; }
    require('child_process').execFile('powershell.exe', ['-NoProfile', '-NonInteractive', '-ExecutionPolicy', 'Bypass', '-Command', PS], { timeout: 45000, windowsHide: true }, (e, out) => {
      const s = String(out || '').trim(), [lat, lon, acc] = s.split(' ').map(Number); r(!e && ok(lat, lon) && s.includes(' ') ? { lat, lon, acc: acc > 0 ? acc : 0 } : { err: s === 'denied' ? 'denied' : 'unknown' });
    });
  });
}
module.exports = { url, text, parse, short, locate };
