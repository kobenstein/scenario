# #118 · Stand (24.12.2026, 23:05 Wien)

**Es wird gebaut.** Jakob am 24.12. um 22:26 Wien: „ok passt kannst so weitermachen und die ersten 5 filme komplett machen wenn das script überall top is“, um 22:27: „für die brauchst meine freigabe
nicht also bau sie durch“ und „top quality“. Also: durchbauen bis zum eingeplanten Upload, ohne Abnahme, nächster freier 17:00-Termin (frisch per API prüfen, nicht vor dem 28.12., nicht direkt neben #110).
Der fertige Film kommt trotzdem in den Feedbackraum, der Termin wird gemeldet. Lieber einen Tag später als schwächer.
Tempo (22:27 und 22:29): „vielleicht minimal zu schnell“, „sonst war die Animation top, also auch nicht zu viel verändern“. Nur wirklich hektische Stellen beruhigen.
Höchstens zwei Agenten gleichzeitig (Wochenlimit bis 30.12.). Geräusche per Code, kein Mirelo. Master-Sicherung über das MacBook nach Drive ist erlaubt (22:30).

| Teil | Zeit im Film | Stand |
|---|---|---|
| Skript, Stimme, 5 Clips, Zeitachse | 16:57,8 | fertig (8,5 / 8,6 / 8,6), nach Pegel und Transkript geprüft, nicht gehört |
| Gemeinsamer Bausatz statt eigener Engine | | fertig, alte Engine und Übergänge gelöscht |
| Film-Kit `lib/f118_kit*` | | fertig, Licht und Korn aus dem Bausatz |
| Hook `s0.mjs` | 0:00 bis 0:42,9 | im neuen Stil, Vorschau gezeigt, noch zu verfeinern |
| Station 1 | 0:42,9 bis 3:14,2 | **erste neue Fassung, alle 41 Zeilen laufen.** 10 Funde offen, keine Kritik |
| Station 2 | 3:14,2 bis 5:39,3 | **erste neue Fassung, alle 38 Zeilen laufen.** `pruefen.mjs` ohne Fund, keine Kritik |
| Station 3 | 5:39,3 bis 8:45,2 | **erste neue Fassung, 43 von 47 Zeilen neu.** 3.01 bis 3.04 noch alt, 18 Funde offen, keine Kritik |
| Station 4, 5, 6 | 8:45,2 bis 16:57,8 | **neue Bildliste steht** (24.12., 23 Uhr, 136 Zeilen, gegen die Listen von #110, #111, #113, #116, #117, #123, #126 geprüft). `s4.mjs` ist noch der alte Anfang und wird ersetzt |
| Musik, Geräusche, Mischung, Untertitel, Render, Upload | | offen |

Die ersten drei Bau-Agenten wurden am 24.12. um 18:03 Wien vom Wochenlimit abgebrochen, mitten in der Verbesserung. `origin/main` ist seit 22:35 Wien im Branch (neue Schrift, neues Korn), alle Bögen von
Hook und Station 1 bis 3 laufen damit ohne Fehler.

Alle Pläne: `MOTION.md` (Bilder, Licht, Übergänge, Fakten), `BAUBRIEF.md`, `KRITIKBRIEF.md`, `pictures.tsv` → `shots.md`. Kritiken: `motion-kritik.md`. Verbrauch: `../verbrauch.md`.
Bögen aller Zeilen, die Pläne der Agenten und ihre Teil-Dateien: `/mnt/project-files/scenario/film-118-agi-explained/stand-2026-12-24/`.

## So geht es weiter
Immer zwei Agenten nebeneinander, nie an Nachbarstationen, `model: "opus"`, `effort: "max"`:
1. **Runde A:** Station 1 fertig (10 Funde, Bildliste 1.05, 1.18 bis 1.21, 1.38, 1.39 abgleichen, Vorschau, `pruefen.py`, fünf schwächste Bilder neu) + Station 4 bauen.
2. **Runde B:** Station 3 fertig (3.01 bis 3.04 im neuen Licht, dann den Block `OLD` in `scenes/s3.mjs` und die alten Funktionen am Anfang von `lib/f118_s3.mjs` löschen, 18 Funde) + Station 5 bauen.
3. **Runde C:** Station 2 fertig (Abschnitt „OLD PARTS“ in `lib/f118_s2.mjs` löschen) + Station 6 bauen.
4. Je Station ein Kritiker mit frischem Kopf (`KRITIKBRIEF.md`), frei ab Note 8 in „Eigene Motive“ und „Stil“, höchstens drei Runden. Nach jeder Station `tools/modell_sperre.py`.
5. Hook verfeinern (mehr Bewegung, etwas heller). Musik, Geräusche per Code, Mischung, Render in 1080p, Untertitel, Endprüfung, Feedbackraum, Upload, Master-Sicherung.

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
