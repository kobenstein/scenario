# Film 123 · Stand bei der Pause (24.12.2026, 11:46 Wien)

Jakob, 24.12.: Zuerst wird die neue Opus-5.6-Pipeline am Film #113 getestet, danach geht es hier weiter. Aller Animationscode soll mit Opus 5.6 und Denkstufe max geschrieben sein, auch Übernommenes aus früheren Filmen.

| Teil | Zeilen | Stand | Note der Motion-Kritik |
|---|---|---|---|
| Hook (H.01–H.17) | 17 | fertig, drei Runden | 8,5 (Entwurf, kein Muss-Punkt offen) |
| 1 | 20 | gebaut | 7,5 (Entwurf, 6 Muss-Punkte offen) |
| 2 | 30 | gebaut | 7,5 (Muss-Liste offen, darunter Flackern bei 4:10–4:12) |
| 3 | 30 | gebaut | 7,5 (Muss-Liste offen, darunter die Rechnung in 3.07 und „MORE THAN −90%“ in 3.22) |
| 4, 5 | 45 | alle Zeilen angelegt, letzter Durchgang abgebrochen | keine Kritik |
| 6, 7 | 39 | alle Zeilen angelegt, Endrender abgebrochen | keine Kritik |
| 8, 9, 10 | 92 | nicht begonnen (nur die Clips C6 und C3) | – |

Befunde: `docs/motion-kritik.md`.

## Womit der Code geschrieben wurde
- **Opus 5.6, effort max als Parameter im Agenten-Aufruf:** `lib/f123_kit.mjs`, alle `lib/s*_parts.mjs`, alle `scenes/s*.mjs`, `tools/disc.mjs`, dazu alle Kritiken.
- **Hauptsitzung, Opus 5.6, aber nicht max:** `film.mjs` (Zeitleiste, Kamera-Atem, Übergangslogik), `scenes/clips123.mjs` (Clip-Rahmen, Namenszeilen), nach den Notizen auch der Bildplan (`docs/pictures.tsv`, `docs/MOTION.md`).
- **Aus früheren Filmen übernommen:** `engine.mjs` (unverändert, dieselbe Datei wie in #74 und #115), `render.mjs`, `lib/timing.mjs` (gekürzt), `tools/calm.py`, `smooth.py`, `sheet.py`, `shards.sh`, `textcheck.mjs`. Aufs Bild wirken davon nur Korn, Vignette, Himmel und Textfunktion aus `engine.mjs`.
- Fremder Code: nur die Zeichenbibliothek `@napi-rs/canvas` (npm).

## Weiter geht es mit
1. Grundgerüst (`engine.mjs`-Bildanteile, `film.mjs`, `scenes/clips123.mjs`) mit max neu schreiben, danach alle Szenen auf Sprünge prüfen.
2. Muss-Listen Teil 1 bis 3, dann Teil 4 bis 7 zu Ende bauen und kritisieren, dann Teil 8 bis 10.
3. Vorher prüfen, was die neue Pipeline aus #113 am Bildplan und am Bauablauf ändert.
