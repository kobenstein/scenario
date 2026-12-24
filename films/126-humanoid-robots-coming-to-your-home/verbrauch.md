# Film 126 · Verbrauch je Schritt

Pflicht seit 24.12.2026 (REGELN, PR #145). Modell und Denkstufe der drei Bau-Durchgänge am 24.12. im Sitzungsprotokoll nachgesehen
(Parameter des Agenten-Aufrufs und Modell der Antworten). Was davor nicht mitgeschrieben wurde, steht als „nicht erfasst“.

| Schritt | Agent | Modell | Denkstufe | Tokens |
|---|---|---|---|---|
| Hook, Fassung 1, mit Filmkit | Bau-Agent | Opus 5.6 | max | nicht erfasst |
| Hook, Kritik Runde 1 | Kritiker | Opus 5.6 | nicht nachgesehen | nicht erfasst |
| Hook, Fassung 2 | Bau-Agent | Opus 5.6 | max | 246.965 |
| Hook, Kritik Runde 2 | Kritiker | Opus 5.6 | max | 299.009 |
| Hook, Fassung 3 | Bau-Agent | Opus 5.6 | max | nicht erfasst (kurz vor dem Schlussbericht gestoppt, Film gerendert) |
| Bewegungsplan, Bildliste, Clip-Schnitt | Hauptsitzung | Opus 5.6 | medium | nicht erfasst |

Hauptsitzung seit 24.12., etwa 11:47 Wien auf Denkstufe max.

## Übernommener Code

Bild, Licht, Figuren, Räume und Szenen sind für diesen Film neu geschrieben. Zeilenvergleich mit allen früheren Filmen im Repo: gleich sind
nur Importe und Einzeiler wie `clamp` und `lerp`. Übernommen sind die Prüf- und Hilfswerkzeuge, die kein Bild zeichnen: `calm.py`, `smooth.py`,
`sheet.py`, `balance_check.mjs` (gleich), `seam.mjs`, `textcheck.mjs`, `shards.sh`, `shots126.py` (angepasst) und die Ton-Skripte.
