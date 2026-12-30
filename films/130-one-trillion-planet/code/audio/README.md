# Ton von Film #130

**Ein Befehl:** `bash audio/rerun.sh <ordner mit C1.mp4 … C7.mp4>` (ohne Ordner: stille Plätze). Auf einer frischen Maschine holt `fetch_work.sh` vorher Stimme und Musik aus dem privaten Repo. Ergebnis in `/tmp/f130/audio/out`: `mix.wav`, `mix.m4a`, `subtitles.srt`, `untertitel.ass`, `timing.json`. Danach Bild neu bauen, weil sich mit echten Clips alle Zeiten verschieben.

Ablauf: `clips_wav.py` (Clipton schneiden) → `build_vo.py` (Zeitachse) → `clips_json.py` (Untertitel der Clips, am Ton ausgerichtet) → `mix.py` (Musik, Geräusche, Master) → `subs.py`.
Keine Datei enthält feste Filmsekunden, alles hängt an Satz-ids aus `timing.json`.

## Musik (`music/cues.json`)
Vorhandene Lyria-Stücke, dieselben Dateien wie bei #117, in anderer Reihenfolge und an anderen Stellen. Keine Chöre: M0 bis M4 ohne, bei M5 bis M7 wurde die Gesangsspur schon für #117 abgezogen.

| Kapitel | Stück |
|---|---|
| Hook | M4 |
| 1 Plan | M2 |
| 2 Angriff auf den Plan | M1 |
| 3 Skeptikerfigur | M6 |
| 4 Brief, Gratisstrom | M3 |
| 5 Weirton, China | M7 |
| 6 Zwei Welten | M0 |
| 7 Halb | M5 |
| Schluss, Endbild | M4, zweite Hälfte (kehrt zurück) |

Vor jeder Werbepause klingt die Musik nach dem letzten Wort aus, mit dem neuen Bild setzt sie neu ein.
**Stille:** unter Vivek Shandas (C1), beim Haus voller Leute und dem trockenen Brunnen (6.16, 6.17), bei „Is that enough?“ (6.35, 6.36), bei „If half happens, which I expect.“ „Half.“ (7.04, 7.05).
Pegel: 12 dB unter der Stimme, unter Sprache 7 dB tiefer, unter Clips noch 8. Schwillt ein Stück unter einem leisen Satz an, wird es genau dort abgesenkt (mindestens 13 dB Abstand).

## Geräusche (`sfx.py`, `sound_plan.json`)
Alle gerechnet, mit dem Baukasten aus Film #113 (`films/113-…/code/audio/sfx`, dieser Ordner muss da sein). Eine Zeile je Geräusch: Satz, Abstand, was man sieht, Instrument, Werte, Pegel. Jedes sitzt in der Lücke nach seinem Satz und endet 40 ms vor dem nächsten Wort. `pegel` hebt alle gemeinsam.

## Untertitel (`subs.py`)
Eine Zeile, höchstens 34 Zeichen, Zahlen als Ziffern (`NUM`), schwierige Umbrüche von Hand (`BREAKS`). Meldet das Skript „BREAKS key not used“, hat sich ein Satz geändert.
