# #118 · Stand beim Anhalten (24.12.2026, 11:45 Wien)

**Pausiert auf Jakobs Wunsch (24.12.):** Zuerst wird die neue Opus-5.6-Pipeline an #113 (Blue Ocean) getestet. Hier geht es erst weiter, wenn der Koordinator es sagt.
**Jakobs Regel (24.12.):** Alle Animationen und aller Animationscode kommen von Opus 5.6 mit Denkstufe max. Im Agenten-Aufruf immer `model: "opus"` und `effort: "max"` als Parameter setzen, Text im Brief zählt nicht. Übernommener Code aus früheren Filmen wird neu geschrieben. Technik ohne Einfluss aufs Bild darf bleiben (Lesart des Koordinators).

## Was fertig ist

| Teil | Zeit im Film | Stand | Note | Nächster Schritt |
|---|---|---|---|---|
| Skript, Stimme, 5 Clips, Zeitachse | 16:57,8 | fertig, nach Pegel und Transkript geprüft, nicht gehört | 8,5 / 8,6 / 8,6 | bleibt |
| Bausatz `lib/f118_kit*` | | fertig | | bleibt |
| Hook `s0.mjs` | 0:00 bis 0:42,9 | Runde 3 plus kleine Korrekturen | 8,2 | bleibt, die kleinen Korrekturen nachprüfen (siehe Herkunft) |
| Station 1 `s1.mjs` | 0:42,9 bis 3:14 | Runde 2 gebaut | 7,1 (Runde 1) | Kritik von Runde 2 fehlt |
| Station 2 `s2.mjs` | 3:14 bis 5:39 | Runde 2 halb fertig, vollständige Runde 1 in Commit `d38b011` | 7,3 (Runde 1) | Runde 2 zu Ende bauen, dann Kritik |
| Station 3 `s3.mjs` | 5:39 bis 8:45 | Runde 1 gebaut | 7,7 (Runde 1) | Runde 2 nach `motion-kritik.md` |
| Station 4 `s4.mjs`, `lib/f118_s4.mjs` | 8:45 bis 11:05 | nur angefangen | | neu beginnen oder fortsetzen |
| Station 5, Station 6 | 11:05 bis 13:52, 13:52 bis 16:57 | nicht begonnen | | bauen |
| Musik, Geräusche, Mischung, Untertitel, Render, Upload | | nicht begonnen | | nach der Animation |

Alle Kritiken mit den Reihenfolgen für die nächste Runde stehen in `motion-kritik.md`. Fertig ist eine Station ab Note 8, höchstens 3 Runden.

## Herkunft des Codes (im Protokoll geprüft)

| Code | Geschrieben von | Folge |
|---|---|---|
| Bausatz, Hook (Runde 1 bis 3), Stationen 1 bis 3, Anfang von Station 4, alle Kritiken | eigene Agenten, Opus 5.6, `effort: "max"` als Parameter gesetzt | darf bleiben |
| 26 Zeilen Nachkorrektur in `s0.mjs` (Commit `5c40f6a`) | nicht belegt | beim Fortsetzen von einem Agenten mit Opus 5.6 max prüfen und neu schreiben |
| `film.mjs`, `scenes/clips118.mjs` (Bauchbinden und Clip-Rahmen) | Hauptsitzung, Opus 5.6, aber Denkstufe unter max | neu schreiben |
| `lib/render_tools.mjs` (Korn, Vignette, die vier Kamera-Übergänge portal, pull, iris, slide) | gut zur Hälfte aus #98 übernommen, Rest Hauptsitzung | neu schreiben, prägt jeden Übergang |
| `engine.mjs` | unverändert aus #98 und #115 (dort Opus 5.5) | durch die neue gemeinsame Engine aus #113 ersetzen. Genutzt werden nur Filmschleife, Kameradrift, Leinwand, Farb- und Rechenhelfer; ihre Übergänge (`composite`) ruft dieser Film nicht auf |
| `render.mjs`, `lib/timing.mjs`, `tools/*`, `audio/*` | aus #95, #98 und #115 übernommen | reine Technik, darf bleiben |

## Weiter, sobald der Koordinator freigibt

1. Neue Engine und Regeln aus #113 lesen und prüfen, ob sich die Schnittstelle ändert (`W, H, rgba, clamp, prng, canvas, Film`).
2. Ein Agent (Opus 5.6 max) schreibt `render_tools.mjs`, `film.mjs`, `clips118.mjs` neu und prüft die Nachkorrektur im Hook. Danach Hook und Stationen 1 bis 3 einmal durchsehen, weil sich die Übergänge ändern.
3. Kritik Station 1 Runde 2 · Station 2 Runde 2 fertig bauen · Station 3 Runde 2 (zuerst das METR-Diagramm in 3.26 und 3.27, es zeigt etwas, das METR nicht gemessen hat).
4. Station 4, 5, 6 bauen, je mit eigener Kritik. Höchstens zwei Bau-Agenten gleichzeitig (4 Kerne).
5. Ton, Musik, Geräusche, Untertitel, Render, Endprüfung, Sicherung, Upload. Vorher frisch prüfen: nächster freier 17:00-Termin ab 28.12., Punktestände und AGI-Aussagen laut `quellen-v3.md`.

## Übergaben und Lehren für die nächsten Agenten

- Station 1 endet auf einer leeren Doppelseite, 2.01 startet `R['2.01'] − T.MR(1)` (rund 1,46 s) früher. Station 2 endet nachts mit Thomas Bloom an der Tafel. Station 3 endet mit dir von hinten auf der Schwelle der offenen blauen Tür, Morgenlicht.
- `createPattern(ImageData)` verliert Bildpunkte, wenn aufgeräumt wird: über eine Leinwand gehen. Unbekannte Schriftstärken werden stillschweigend ignoriert. `K.match` mit `fade` blitzt. Schlüssel für Platten müssen im ganzen Film eindeutig sein.
- `drawImage` von einer frisch bemalten Leinwand kopiert jedes Mal alles, `settle` in `lib/f118_s3.mjs` löst das.
- `textcheck.mjs` sieht Handschrift (`hw`), Figuren und Hände nicht. Untertitelband (y über 860) selbst prüfen.
- Nach Änderungen an `pictures.tsv`: `python3 tools/shots118.py .`
- Mid-Rolls: 3:14:18, 5:39:29, 8:45:22, 13:52:22. Bei etwa 11:10 nur harter Schnitt.

- Der Projektordner hängt MP4-Dateien beim Ablegen einen kleinen Metadaten-Block an (5.875 Byte). Die Prüfsumme weicht dann ab, obwohl Bild und Ton gleich sind. Vergleichen mit `ffmpeg -i datei -c copy -f md5 -`.

Vorschauen (halbe Größe, ohne Ton) und Bilderbögen: Projektordner `scenario/film-118-agi-explained/vorschau/`: `hook-r3.mp4`, `station1-r2.mp4`, `station2-r1.mp4`, `station3-r1.mp4`, `boegen/`.
