# sf5-overlay

Overlay-Szenen von **StayFocu5ed** im Dschungel-Look (Comic Neon · Brasil).

Die Seiten werden über GitHub Pages bereitgestellt und von kleinen StreamElements-Widgets geladen.
Die Widgets reichen Einstellungen und Events (Follower, Subs, Spenden, Chat …) per `postMessage` an die Seite weiter.

| Format | Seiten |
| --- | --- |
| 16:9 | `16x9/start.html`, `pause.html`, `ende.html`, `chatting.html`, `ingame.html`, `alerts.html` |
| 9:16 | `9x16/start.html`, `pause.html`, `ende.html`, `chatting.html`, `ingame.html`, `alerts.html` |

## Sounds

Im Ordner `sounds/` liegen die Alert-Sounds für die Sprechblase im Ingame-Overlay (selbst synthetisiert, frei nutzbar):
`follow`, `sub`, `resub`, `gift`, `tip`, `cheer`, `raid` (MP3, 48 kHz). In 16:9 sind sie an, in 9:16 aus (sonst doppelt im Dual Format).
Lautstärke, An/Aus und eigene Sounds lassen sich über die Felder des StreamElements-Widgets einstellen.

## Feiertags-Look

`holiday.js` legt in allen Szenen Feiertags-Motive dazu (Weihnachten, Silvester, Karneval, Ostern, Halloween):
Mützen für Waschbär und Pinguin, animierte Deko in Start/Pause/Ende und Deko auf Kamera-, Spiel- und Chat-Rahmen.
Gesteuert über das Widget-Feld `holiday` (`auto` = nach Datum, Standard; `off` = aus) oder zum Testen per URL `?look=xmas`.

Änderungen an den Seiten sind nach dem Hochladen spätestens nach etwa 10 Minuten live
(oder sofort, wenn die Browserquelle in OBS aktualisiert wird).
