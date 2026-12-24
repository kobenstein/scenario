# #118 · Stand (24.12.2026, 19:00 Wien)

**Pause.** Jakob am 24.12. um 17:40 Wien: zuerst werden nur zwei Filme mit der neuen Pipeline fertig (#113 und #123), die nimmt Jakob ab, „dann gehts weiter“. Weiterbauen erst, wenn der Koordinator
das Startzeichen gibt. Davor am selben Tag: „mach einfach alles“, der fertige Film kommt in den nächsten freien 17:00-Termin (frisch per API prüfen, nicht vor dem 28.12.). Hook im neuen Stil:
„cool, auch cool wenn du noch verfeinerst“.

| Teil | Zeit im Film | Stand |
|---|---|---|
| Skript, Stimme, 5 Clips, Zeitachse | 16:57,8 | fertig (8,5 / 8,6 / 8,6), nach Pegel und Transkript geprüft, nicht gehört |
| Gemeinsamer Bausatz statt eigener Engine | | fertig, alte Engine und Übergänge gelöscht |
| Film-Kit `lib/f118_kit*` | | fertig, Licht und Korn aus dem Bausatz |
| Hook `s0.mjs` | 0:00 bis 0:42,9 | im neuen Stil, Vorschau gezeigt, noch zu verfeinern |
| Station 1 | 0:42,9 bis 3:14,2 | **erste neue Fassung, alle 41 Zeilen laufen.** 10 Funde offen, keine Kritik |
| Station 2 | 3:14,2 bis 5:39,3 | **erste neue Fassung, alle 38 Zeilen laufen.** `pruefen.mjs` ohne Fund, keine Kritik |
| Station 3 | 5:39,3 bis 8:45,2 | **erste neue Fassung, 43 von 47 Zeilen neu.** 3.01 bis 3.04 noch alt, 18 Funde offen, keine Kritik |
| Station 4, 5, 6 | 8:45,2 bis 16:57,8 | Bildliste noch nach altem Plan, `s4.mjs` ist nur ein Anfang (4.01, 4.03, 4.05, 4.09, 4.12) |
| Musik, Geräusche, Mischung, Untertitel, Render, Upload | | offen |

Die drei Bau-Agenten wurden um 18:03 Wien vom Wochenlimit abgebrochen, mitten in der Verbesserung. Ihre Abgabe fehlt, darum gibt es keine Selbstauskunft über Schwächen. Das Limit ist inzwischen
zurückgesetzt. Der Endrender in 1080p ist seit PR 153 frei.

Alle Pläne: `MOTION.md` (Bilder, Licht, Übergänge, Fakten), `BAUBRIEF.md`, `KRITIKBRIEF.md`, `pictures.tsv` → `shots.md`. Kritiken: `motion-kritik.md`. Verbrauch: `../verbrauch.md`.
Bögen aller Zeilen, die Pläne der Agenten und ihre Teil-Dateien: `/mnt/project-files/scenario/film-118-agi-explained/stand-2026-12-24/`.

## So geht es weiter
1. Sitzung prüfen (`get_session`: Opus 5.6, max). `origin/main` in den Branch holen: neue Schrift, neues Korn (rund 10 % mehr Rechenzeit), neue Skills. Danach alle Bögen einmal ansehen.
   In `BAUBRIEF.md` kann der Satz weg, dass three.js, Hyperframes und Fable überholt sind. Ein Agent bekommt höchstens 55 Zeilen (REGELN §14.7), das passt für jede Station.
2. Station 1 bis 3 fertig bauen, je ein Agent, `model: "opus"`, `effort: "max"`:
   - Station 3: 3.01 bis 3.04 im neuen Licht bauen, dann den Block `OLD` in `scenes/s3.mjs` (ab „the first version“) und die alten Funktionen am Anfang von `lib/f118_s3.mjs` löschen.
   - Station 2: den Abschnitt „OLD PARTS“ in `lib/f118_s2.mjs` löschen, soweit nichts mehr davon gebraucht wird.
   - Funde unten beheben, Vorschau rendern, `pruefen.py`, die fünf schwächsten Bilder neu bauen.
   - `pictures.tsv` mit dem abgleichen, was wirklich gebaut ist (weicht mindestens bei 1.05, 1.18 bis 1.21, 1.38 und 1.39 ab), dann `python3 tools/shots118.py .`
3. Je Station ein Kritiker mit frischem Kopf (`KRITIKBRIEF.md`), frei ab Note 8 in „Eigene Motive“ und „Stil“, höchstens drei Runden. Danach `tools/modell_sperre.py`.
4. Bildliste für Station 4 bis 6 neu planen (unten), dann bauen. Hook verfeinern. Ton, Render, Upload.

## Offene Funde aus `pruefen.mjs`, 24.12., 18:50 Wien
KANTE heißt: Beim Anfang oder Ende eines Übergangs springt das Bild. Die Zahl nennt die betroffenen Felder.

| Station | Fund |
|---|---|
| 1 | KANTE 1.15 → 1.16 Anfang (4) · 1.18 → 1.22 Anfang (44) und Ende (2) · 1.23 → 1.29 Anfang (35) · 1.29 → 1.31 Ende (62) · 1.31 → 1.33 Anfang (143) · 1.38 → 1.40 Anfang (1) |
| 1 | SCHRIFT 1.25: „Birth Certificate“ und „Diploma“ liegen in den Untertiteln · 1.34: „7,919 × 8,191“ ist mit 21 px zu klein |
| 2 | nichts |
| 3 | KANTE 3.01 → 3.04 Anfang (23) · **3.04 → 3.05 Anfang (1) und Ende (2304, das ganze Bild springt)** · 3.06 → 3.07 Anfang (299) · 3.07 → 3.08 Anfang (138) und Ende (3) · 3.11 → 3.13 Ende (43) |
| 3 | KANTE 3.13 → 3.16 Anfang (114) und Ende (18) · 3.16 → 3.18 Ende (133) · 3.29 → 3.30 Anfang (6) · 3.38 → 3.40 Anfang (20) · 3.40 → 3.42 Anfang (649) · 3.42 → 3.43 Ende (223) |
| 3 | KANTE 3.43 → 3.44 Anfang (217) und Ende (34) · 3.44 → 3.46 Ende (108) · 3.46 → 3.47 Anfang (203) |

Hook, gemessen am 24.12.: Bewegung im Mittel 0,69 (Ziel 0,8 bis 1,8), obere zehn Prozent 3,61 (Ziel 4 bis 8), Stillstand 7,4 % (Ziel unter 2,7 %), Helligkeit 73,8 (Ziel 79 bis 90).

## Stationen 4 bis 6: was in der Bildliste neu gedacht werden muss
- **Fäden, die bleiben:** 4.10 = die Lichtkante vom Hang aus 3.27 liegt über deiner Aufgabenliste · Umschlag HIS REASON (6.17, 6.19, 6.29) · Schlüssel und 8:47 · Riemann-Stern (6.39, 6.40) ·
  Kreis des Boots (4.34, 4.38, 5.37, 6.06) · der Flur (6.18, 6.41, 6.46, 6.50 bis 6.52) · 6.50 = ihr Schatten wie in 3.33.
- **Abgenutzt, ersetzen:** Lupe 4.09, 4.31 · Mittagsuhr und Uhrkreise 4.11, 4.12 · Fenster in der Stadt 4.21, 5.35, 6.23 · Haus im Schnitt 4.27 · Stempel 5.07, 6.30 · leere Stühle 5.11, 5.17, 5.34, 5.46,
  6.40 (leerer Stuhl nur im Hook) · Preisschild 5.31, 5.32 · Kalender 6.13, 6.43.
- **Doppelt mit anderen Filmen:** 5.33 (Rennstrecke, #113) und alles, was in `films/MOTIVE.md` unter „Doppelt geplant“ bei #118 noch offen steht.
- 6.43: die leeren Notenkreise unter den Lichtflecken aus 3.46 lösen sich auf.

## Herkunft des Codes
Alles unter `scenes/` und `lib/` stammt von Opus 5.6 mit Denkstufe max. Eine Ausnahme ist nicht belegt: 26 Zeilen Nachkorrektur in `s0.mjs` (Commit `5c40f6a`), sie werden beim Verfeinern des Hooks
neu geschrieben. Vor dem Endrender läuft `python3 tools/modell_sperre.py --film films/118-agi-explained --schritt render --einstieg code/film.mjs`.

## Wenn der Container neu ist
Clipbilder: `tools/clipframes.sh /mnt/project-files/scenario/film-118-agi-explained/clips /tmp/f118/clipframes`. Stimme: `stimme/vo_master.flac` und `stimme/vo_only.flac` im Projektordner, die einzelnen
Aufnahmen liegen daneben. Quellen: `quellen-v3.md` im Projektordner (in den Briefen steht noch `/home/user/f118/v3/quellen-v3.md`). `npm ci` in `bausatz/`.

## Übergaben und Lehren
- Station 1 endet auf weißer Leere, 2.01 startet `R['2.01'] − T.MR(1)` (rund 1,46 s) früher. Mid-Rolls: 3:14:18, 5:39:29, 8:45:22, 13:52:22. Bei etwa 11:10 nur harter Schnitt.
- Nach Änderungen an `pictures.tsv`: `python3 tools/shots118.py .`
- `render.mjs --jobs` und `pruefen.mjs`: `CHUNKS=s0,s1,…` setzen, solange in `film.mjs` Szenen stehen, die es noch nicht gibt.
- **`pruefen.mjs` in Stücken zu 20 s laufen lassen.** Drei ganze Stationen gleichzeitig haben den Speicher (15 GB) gesprengt; in Stücken, drei nebeneinander, dauert alles zusammen 4 Minuten.
- Der Projektordner hängt MP4-Dateien 5.875 Byte an. Vergleichen mit `ffmpeg -i datei -c copy -f md5 -`.
- Vor dem Upload frisch prüfen: OpenAI hat AGI nicht erklärt, Punktestände (Q6, Q7, Q14, Q20, Q36, Q37, Q39), Titel in den Bauchbinden.
