# Ton von Film 126

Geräusche, Musikmischung und Untertitel. Hier liegen nur Skripte und Listen. Alle Tondateien entstehen außerhalb des Repos, jedes Geräusch wird gerechnet.

## Der eine Aufruf

```bash
bash code/audio/alles.sh <stimme> <musik> <ausgabe>
```

`<stimme>` ist der Ordner mit `vo_only.wav` (Stimme allein) und `vo_master.wav`, `<musik>` der Ordner mit M0 bis M8. Dauer rund fünf Minuten, gerechnet wird in Blöcken von 30 Sekunden. In `<ausgabe>` liegen danach:

| Datei | Inhalt |
|---|---|
| `ton.m4a` | fertiger Ton für `bausatz/master.py`, −14 LUFS, höchstens −1 dBTP |
| `mix.wav` | derselbe Ton unkomprimiert |
| `subtitles.ass`, `subtitles.srt` | Untertitel, eine Zeile, höchstens 34 Zeichen |
| `tabelle.md` | jedes Geräusch mit Zeit, Bild und Abstand zu Stimme und Musik |

`check.py` läuft am Ende mit und bricht mit Code 1 ab, wenn eine Regel verletzt ist. Auf einem geteilten Rechner geht jeder Schritt durch eine Schleuse: `SLOT="bash /pfad/slot.sh" bash code/audio/alles.sh …`

Nach einer Änderung an einer Liste reicht: `python3 sfx/all.py <ausgabe> <teil>`, dann `python3 mix.py <stimme> <musik> <ausgabe> effects master`, dann `python3 check.py <ausgabe>`.

## Die Teile

| Datei | Aufgabe |
|---|---|
| `subs.py` | Untertitel. Umbrüche von Hand (`BREAKS`), Ziffern (`DIGITS`), Clips (`CLIPS`). Unter C7 keine eigenen. |
| `mix.py` | Welche Musik wo spielt (`PLAN`), wo sie schweigt (`HUSH`), welche Sätze zart sind (`TENDER`), Absenkung, Endpegel. |
| `check.py` | Misst jedes Geräusch und alle Regeln am fertigen Ton. |
| `sfx/<teil>.json` | Liste der Geräusche eines Teils. |
| `sfx/render.py`, `kit.py`, `synth.py`, `level.py` | Liste zu Tonspur, Instrumente, Bausteine, Zeiten und Pegel. |

## Bilder der echten Clips

Drei Schritte, in dieser Reihenfolge, alles außerhalb des Repos:

1. `cut_clips.py <roh> <isolierte Stimmen> <clips>` schneidet die Ausschnitte.
2. `clip_frames.sh <clips> <bilder>` macht daraus Einzelbilder, `clip_handles.py <roh> <bilder> <neuer Ordner>` hängt vorn und hinten Bilder aus der Quelle an. So bewegt sich der Clip schon, während er aufgeht, und bleibt nach dem letzten Wort nicht als Standbild stehen.
3. `CLIP_FRAMES=<neuer Ordner> node audio/frame_c3.mjs` zeichnet den Bildschirm um den kleinen Clip C3.

Danach `export CLIP_FRAMES=<neuer Ordner>`. Die erste Zahl in `HANDLES` steht in `film.mjs` als `lead` beim selben Clip.

## Eine Liste ändern

1. Zeiten nie in Sekunden, immer als Zeile und Abstand: `"4.57 $ 0.05"` nach dem letzten Wort, `"5.14 rings 0.1"` ab einem Wort, `"5.01 -.2"` vor der Zeile. Dann überlebt die Liste eine neue Sprachaufnahme.
2. `from` und `length` so wählen, dass nichts über den Schnitt der Werbepause reicht. Fehlt eine Liste, wird der Teil übersprungen und genannt.
3. `see` sagt, was man in diesem Moment sieht. Nach einem Umbau am Bild die Zeiten dagegen lesen: Alle zehn Listen sind am 1.1.2027 mit den Vorschauen der zweiten Kritikrunde verglichen. 1.27 (Socke, Glastür, Trommel) folgt schon dem neuen Bild.

## Zeichen des Films

Immer über `"use"`, dann klingen sie jedes Mal gleich (`SIGNS` in `render.py`):

- `bell`, die Türklingel: H.03, H.20, 2.59, 3.14, 5.14, 5.52, 5.58. In 5.55 läuft sie als Welle durch viele fremde Klingeln (`bells`).
- `pats`, zwei Klapse auf das Handtuch im Abstand von 0,58 s wie im Bild: 2.13, 2.15, 2.16, 5.46 und die der Mutter in 5.53. Liegt der erste Klaps auf einem Wort, nimmt `second` den zweiten so weit zurück, dass das Paar überall gleich klingt.
- `drop`, der Tropfen aus der ersten Minute: H.01, H.09, 3.33.

Dazu die Klopfer: 5.07 (du, dann die Antwort durch die Wand), fünf Türen in 5.17, 5.19 und 5.31.

## Pegel

- Musik 12 dB unter der Stimme, beim Sprechen weitere 7 dB, nie näher als 14 dB an einem Satz.
- `db` in einer Liste ist die lauteste Zehntelsekunde gegen die Stimme. Meist −8 bis −12.
- Unter einem Satz drückt `mix.py` jedes Geräusch auf mindestens 15 dB Abstand, unter zarten Sätzen auf 22 dB.

## Werbemarken

Vor dem Bildschnitt ist es wirklich still. `studio_time` in `timing.json` ist von Hand auf das erste Bild nach dem Schnitt gesetzt (2:31:03 · 4:34:17 · 8:05:07 · 10:11:18 · 13:07:12), denn die alte Rechnung aus `build_vo.py` (Ende der Frage + 0,3 s) fiel noch in die ausklingende Musik. Still ist es hier:

| vor | still von | bis |
|---|---|---|
| 1.35 | 150,80 | 151,07 |
| 2.01 | 274,25 | 274,53 |
| 3.01 | 484,92 | 485,22 |
| 4.01 | 611,28 | 611,57 |
| 4.57 | 787,08 | 787,39 |

## Mit Absicht still

H.01/H.02 und H.09/H.10 (nur der Tropfen) · 1.68 · 2.15 bis 2.17 (nur die Klapse) · 2.24/2.25 · 2.55 bis 2.57 · 3.34 · 3.38 bis 3.41 · 4.06 (die Klingel, die niemand drückt) · 4.16 · 4.28 bis 4.35 · 4.46. In 4b bis 5b schweigt die Musik bei 4.74/4.75, 4.78/4.79, 5.07, 5.11, 5.18, 5.22, 5.46 und 5.53. Dort höchstens das Zeichen, das im Bild zu sehen ist.
