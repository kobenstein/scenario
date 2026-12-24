# Umbau zu v7 (24.12.2026, alles Opus 5.6 mit Denkstufe max)

Neu geschrieben nach dem Skill `good-takeoff-skript`, weil v6 noch auf Opus 5.5 entstand.

| Runde | Text | Kritik | Bindung | Staunen | Neuheit |
|---|---|---|---|---|---|
| Ausgang | `../skript-v6.md` | `kritik/kritik-0-fassung-v6.md` | 6 | 6 | 5 |
| 1 | `texte/text-r1.md` | `kritik/kritik-1-text-r1.md` | 7,8 | 8,5 | 8,3 |
| 2 | `texte/text-r2.md` | `kritik/kritik-2-text-r2.md` | 8,3 | 8,7 | 8,3 |
| 3 | `texte/text-r3.md` = `../skript-v7-entwurf.md` | noch keine | | | |

- `recherche/`: drei neue Recherchen (Menschen und Medizin, Wette und Tempo, Firmen und Wunder) mit Quellen.
- `texter-brief/`: Gerüst, Faktenzettel und Aufträge je Runde. Gültig sind `geruest-v9.md` und `faktenzettel-v9.md`.
- `../ampelseite-v7.md`: Faktencheck von Runde 2 (99 Aussagen: 76 grün, 21 gelb, 2 rot). Alle Korrekturen stehen in Runde 3.

## So geht es weiter
1. **Regel-Prüfer** auf `skript-v7-entwurf.md`: Abo-Aufrufe mit Mission und Kurs-Satz (Mitte und Schluss), 5 `[MID-ROLL]` (17 bis 21 Minuten), `[LÖSUNG]` vor „There is an answer, but at first …“ (58 % des Textes), „in twenty twenty-seven“ von drei auf zwei, `regel_check.py`, `ueberschneidung.py`.
2. **Zweitprüfung der geänderten Sätze**, vor allem: „Eight of them expect that in a few years, machines will decide without a human yes“ (umgerechnet aus 42 % bis 2030), „Google has already ordered half the electricity“ (gemeint ist das erste Kraftwerk danach), „Outside Boston, they're building a fusion furnace“, „his body couldn't get rid of a poison it makes itself“, „a person with a name who's allowed to stop the machine“, „They'd practiced two years for this“, „the machines still got an extra year“.
3. **Schlusskritik** durch einen frischen Zuschauer-Kritiker auf den fertigen Text (Runde 3 von höchstens 5).
4. **Modell-Sperre** `python3 tools/modell_sperre.py --film films/111-2027 --schritt stimme --text skript/<Datei>.txt`, dann Stimme.
5. **Bild neu im Stil von #123** (`bausatz/`), Motive vorher in `films/MOTIVE.md` eintragen.

## Clips im neuen Text
C5 ist gestrichen (Musik unter der Stimme), der Sprecher sagt es selbst. Alle anderen liegen als Rohschnitt mit Rand vor, 1920 × 1080.

| Marke | Wer | Video | Stelle |
|---|---|---|---|
| C1 | Jack Clark, Oxford | 8zIcP5WlShw | 34:50–34:58, im Bild nur seine Folie |
| C2 | Dr. Jeffrey Weber, NYU Langone | 3xfZDKrZxPo | 2:30–2:38, genau nach „yes“ schneiden |
| C3 | Marty Makary, FDA | hPT6X4SKOjw | 5:56–6:03 |
| C4 | Mannschaft von Commonwealth Fusion Systems | ksSr4mREK6I | 1:59–2:05, vorher abhören, kein Name im Bild |
| C6 | Jack Clark, Oxford | 8zIcP5WlShw | 32:48–32:52, er steht am Pult |
| C7 | Kyle Muldoon, KJs Vater, CHOP | mUQWWLErLaY | 2:01–2:12 |
| C8 | Kyle Muldoon, KJs Vater, CHOP | mUQWWLErLaY | 3:45–3:55, davor Musik und Texttafeln |

## Kurz vor der Veröffentlichung nachsehen
FDA-Entscheidung zum Impfstoff, Delaware-Entwurf, Termin des Fusionsofens, neuere Messung von METR (Liste am Ende von `ampelseite-v7.md`).
