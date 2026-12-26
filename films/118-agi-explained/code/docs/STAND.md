# #118 · Stand (26.12.2026, 09:15 Wien)

**Es wird gebaut.** Jakob am 24.12. um 22:26 Wien: „ok passt kannst so weitermachen und die ersten 5 filme komplett machen wenn das script überall top is“, um 22:27: „für die brauchst meine freigabe
nicht also bau sie durch“ und „top quality“. Also: durchbauen bis zum eingeplanten Upload, ohne Abnahme, nächster freier 17:00-Termin (frisch per API prüfen, Ziel Sonntag 27.12., nicht direkt neben #110). Für die Schritte im Studio braucht die
Sitzung am MacBook eine Antwort von Jakob in diesem Thread: genau eine Karte, spätestens beim Upload (Skill `good-takeoff-upload` §3).
Der fertige Film kommt trotzdem in den Feedbackraum, der Termin wird gemeldet. Lieber einen Tag später als schwächer.
Tempo (22:27 und 22:29): „vielleicht minimal zu schnell“, „sonst war die Animation top, also auch nicht zu viel verändern“. Nur wirklich hektische Stellen beruhigen.
Höchstens zwei Agenten gleichzeitig. Das Wochenlimit steht seit 26.12. auf Warnung (72 % um 00:27 Wien, Reset 30.12. 01:00), Reihenfolge des Koordinators: #123, dann #118, dann #111. Geht es aus: sofort melden, was gesichert ist und was fehlt. Geräusche per Code, kein Mirelo. Master-Sicherung über das MacBook nach Drive ist erlaubt (22:30).

| Teil | Zeit im Film | Stand |
|---|---|---|
| Skript, Stimme, 5 Clips, Zeitachse | 16:57,8 | fertig (8,5 / 8,6 / 8,6), nach Pegel und Transkript geprüft, nicht gehört |
| Gemeinsamer Bausatz statt eigener Engine | | fertig, alte Engine und Übergänge gelöscht |
| Film-Kit `lib/f118_kit*` | | fertig, Licht und Korn aus dem Bausatz |
| Hook `s0.mjs` | 0:00 bis 0:42,9 | im neuen Stil, Vorschau gezeigt, noch zu verfeinern |
| Station 1 | 0:42,9 bis 3:14,2 | **fertig gebaut (25.12.)**, `pruefen.mjs` ohne Fund, Kritik offen. Etwas hell (96,4), 1.38 bis 1.40 recht viel Bewegung (2,9) |
| Station 2 | 3:14,2 bis 5:39,3 | **fertig gebaut (26.12.)**, 19 Bilder neu komponiert, alter Block gelöscht. Wechsel liegen innerhalb der Shots, `pruefen.mjs` sieht sie nicht (dafür `pops.py`). Kritik offen |
| Station 3 | 5:39,3 bis 8:45,2 | **fertig gebaut (25.12.)**, alle 47 Zeilen neu, ein Fund: 7:29,44, Ende von 3.18 → 3.26, sechs Felder. Kritik offen |
| Station 4 | 8:45,2 bis 11:05,7 | **neu gebaut (25.12.), alle 38 Zeilen**, `pruefen.mjs` ohne Fund, Kritik offen. Zum Verfeinern: 4.10/4.11 Schrift läuft aus dem Bild, 4.12 und 4.19 fast still, 4.30/4.31 unten fast schwarz, 4.34 erfundene Punktzahl entfernen |
| Station 5 | 11:05,7 bis 13:52,4 | **neu gebaut (25.12.), alle 46 Zeilen**, `pruefen.mjs` ohne Fund, Kritik offen. Zum Verfeinern: 5.43/5.44 ITS · YOURS liest sich wie ein Schreibfehler, 5.14 besser MISSED: NOT MORE, Schrift auf den Stufen in 5.06 und 5.14, kurze Bilder 5.26, 5.32, 5.37 |
| Station 6 | 13:52,4 bis 16:57,8 | **fertig gebaut (26.12.)**, alle 52 Zeilen, `pruefen.mjs` ohne Fund, Kritik offen. Freie Flächen für den Endscreen: `ENDSCREEN` oben in `lib/f118_s6.mjs` |
| Musik, Geräusche, Mischung, Untertitel, Render, Upload | | offen |

Die ersten drei Bau-Agenten wurden am 24.12. um 18:03 Wien vom Wochenlimit abgebrochen, mitten in der Verbesserung. `origin/main` ist seit 22:35 Wien im Branch (neue Schrift, neues Korn), alle Bögen von
Hook und Station 1 bis 3 laufen damit ohne Fehler.

Alle Pläne: `MOTION.md` (Bilder, Licht, Übergänge, Fakten), `BAUBRIEF.md`, `KRITIKBRIEF.md`, `pictures.tsv` → `shots.md`. Kritiken: `motion-kritik.md`. Verbrauch: `../verbrauch.md`.
Bögen aller Zeilen, die Pläne der Agenten und ihre Teil-Dateien: `/mnt/project-files/scenario/film-118-agi-explained/stand-2026-12-24/`.

## So geht es weiter
Immer zwei Agenten nebeneinander, nie an Nachbarstationen, `model: "opus"`, `effort: "max"`:
1. **Runde A (fertig, 25.12.):** Station 1 fertig gebaut + Station 4 gebaut.
2. **Runde B (fertig, 25.12.):** Station 3 fertig gebaut + Station 5 gebaut.
3. **Runde C (fertig, 26.12.):** Station 2 fertig gebaut + Station 6 gebaut.
4. **Kritikrunden (seit 26.12., 05:15 Wien):** je Station ein Agent mit frischem Kopf, der zuerst benotet und danach selbst ausbessert. Auftrag `auftraege/kritik-bau.md`, bekannte Funde `auftraege/bekannt-sN.md` im Projektordner, Bögen von `werkzeug/material.py`. Paare: 6 + 1, dann 2 + 4, dann 3 + 5. Frei ab 8 in „Eigene Motive“ und „Stil“ ohne offenen Muss-Punkt, sonst benotet ein neuer Kritiker. Danach `tools/modell_sperre.py`.
5. Hook verfeinern (mehr Bewegung, etwas heller). Musik, Geräusche per Code, Mischung, Render in 1080p, Untertitel, Endprüfung, Feedbackraum, Upload, Master-Sicherung.

## Kritikrunden, Stand
| Station | Runde 1 (Noten vor dem Ausbessern) | behoben | offen für Runde 2 |
|---|---|---|---|
| 1 | 7,5 (Satz 8 · Stil 8,5 · Motive 8,5 · Bewegung 7 · Übergänge 7,5 · Abwechslung 8) | alle 11 Muss | Helligkeit 95,7; Clipnamen 1.11, 1.15 erst nach 0,4 s lesbar (`bausatz/clips.mjs`, Zeile 56) |
| 2 | 7,7 (8,3 · 8,0 · 9,0 · 7,5 · 7,3 · 8,5) | alle Muss | kein Muss |
| 3 | läuft seit 26.12., 09:15 | | |
| 4 | 7,5 (7,5 · 7,5 · 8,5 · 7,5 · 8,5 · 7,5) | alle Muss | kein Muss |
| 5 | läuft seit 26.12., 09:15 | | |
| 6 | 7,6 (8,3 · 8,2 · 9,0 · 7,5 · 7,9 · 8,6) | alle 11 Muss | 6.25 SUBSCRIBE steht nur 0,7 s; 6.16 „CHECKED IT?“ knapp am Zettelrand |

Danach: Vorschau des ganzen Films neu rendern (`/tmp/f118/ganz/render.sh`), Bögen mit `material.py`, neue Kritiker mit frischem Kopf benoten je mehrere Stationen (Runde 2, frei ab 8 ohne Muss).

## Offene Funde aus `pruefen.mjs`, 25.12., 19:20 Wien, mit dem neuen Bausatz (PR 166)
Station 1, 4 und 5 ohne Fund. Station 3: KANTE 7:29,44, Ende von 3.18 → 3.26, sechs Felder springen, bis 22 von 255, um x 1130, y 615. Station 2 und 6 ohne Fund (26.12.), der Hook ist mit dem neuen Bausatz noch nicht geprüft.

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
