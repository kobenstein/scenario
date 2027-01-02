# Tonspuren auf Deutsch und Spanisch

Testlauf für Jakob (26.12.2026: Deutsch und Spanisch, an einem neuen Film ab Veröffentlichung). Gleiche Stimme wie im englischen Film, Musik und Geräusche aus dem englischen Mix, das Bild mit den englischen Untertiteln bleibt unverändert.

| Datei | Inhalt |
|---|---|
| `de.tsv`, `es.tsv` | der gesprochene Text, ein Satz je Zeile, erste Spalte ist die Bildnummer |
| `patches.tsv` | neu gesprochene Stellen (falsch betonte Wörter, zu lange Sätze) |
| `clips.tsv` | Übersetzung der Interviewclips mit Stimme und Einsatzzeit |
| `../verpackung/untertitel-de.srt`, `-es.srt` | fertige Untertitel für YouTube |

Ablauf, `W` ist ein Arbeitsordner außerhalb des Repos:

1. `takes.py W` teilt den Text in Aufnahmen für die Stimme. Die Aufnahmen kommen als `W/<sprache>/vo-*.mp3` zurück.
2. `hear.py W <sprache>` hört sie ab und schreibt die Zeit jedes Wortes.
3. `place.py W <sprache>` legt jeden Satz an den Anfang seines Bildes, kürzt Pausen und strafft höchstens leicht.
4. `clips.py W <sprache> <englische Stimme>` legt die zweite Stimme über die Interviewclips (Original leise darunter). Nach jedem `place.py` noch einmal.
5. `DUB=W/<sprache>/timing.json python3 ../code/audio/mix.py W/<sprache>/wav <musik> <ausgabe>` mischt mit Musik und Geräuschen, `check.py` misst nach.
6. `subs.py W <sprache> <datei.srt>` schreibt die Untertitel.

## Ergebnis vom 2.1.2027

| | Deutsch | Spanisch |
|---|---|---|
| Länge | 1061,01 s (Film: 1061,0 s) | 1061,01 s |
| Lautheit, Spitze | −14,0 LUFS, −1,2 dBTP | −14,0 LUFS, −1,2 dBTP |
| Sätze höchstens eine Viertelsekunde neben dem Bild | 97 % | 95 % |
| schnellster Satz | 1,10-fach | 1,13-fach |
| Untertitel | 352 | 345 |

Gemessen und per Spracherkennung abgehört, nicht mit eigenen Ohren. Je Sprache melden vier von 218 Geräuschen eine Abweichung (sie liegen jetzt unter einem Satz und treten zurück), das ist so gelassen.
Kosten: rund 2,92 $ für beide Sprachen zusammen, samt Proben und Korrekturen. Tonspuren und Aufnahmen liegen im Projektordner unter `film-126-home-robots/dub/`.

## Lehren

- Namen und Fremdwörter vor der Aufnahme lautnah schreiben (`SPOKEN` in `takes.py`): „Humanoïde“, „Madschong“.
- Die Spracherkennung erfindet am Ende einer Aufnahme gern Wörter oder lässt welche weg. Nur das Ende noch einmal abhören lassen (`hear.py W de t08:49.2`).
- Deutsche Sätze eng am englischen Zeitmaß schreiben. Was schneller als 1,15-fach werden müsste, lieber kürzen und neu sprechen.
- Interviewclips brauchen eine zweite Stimme, sonst versteht man den Satz danach nicht („Turing ist nicht der Roboter“).
