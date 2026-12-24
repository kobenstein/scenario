# #118 · Stand (24.12.2026, 16:00 Wien)

**In Arbeit.** Jakob am 24.12.: „mach einfach alles“, der fertige Film kommt in den nächsten freien 17:00-Termin (frisch per API prüfen, nicht vor dem 28.12.). Hook im neuen Stil: „cool, auch cool wenn du noch verfeinerst“.

| Teil | Zeit im Film | Stand |
|---|---|---|
| Skript, Stimme, 5 Clips, Zeitachse | 16:57,8 | fertig (8,5 / 8,6 / 8,6), nach Pegel und Transkript geprüft, nicht gehört |
| Gemeinsamer Bausatz statt eigener Engine | | fertig, alte Engine und Übergänge gelöscht |
| Film-Kit `lib/f118_kit*` | | fertig, Licht und Korn aus dem Bausatz |
| Hook `s0.mjs` | 0:00 bis 0:42,9 | im neuen Stil, Vorschau gezeigt, wird verfeinert (mehr Bewegung, etwas heller) |
| Station 1, 2, 3 | 0:42,9 bis 8:45,7 | Umbau nach neuer Bildliste, je ein Bau-Agent |
| Station 4, 5, 6 | 8:45,7 bis 16:57,8 | Bildliste wird überarbeitet, dann bauen (`s4.mjs` ist nur ein Anfang) |
| Musik, Geräusche, Mischung, Untertitel, Render, Upload | | offen. Der Endrender in 1080p ist gesperrt, bis der Pipeline-Thread Köpfe, Hände und Schrift im Bausatz neu gezeichnet hat |

Alle Pläne: `MOTION.md` (Bilder, Licht, Übergänge, Fakten), `BAUBRIEF.md`, `KRITIKBRIEF.md`, `pictures.tsv` → `shots.md`. Kritiken: `motion-kritik.md`. Verbrauch: `../verbrauch.md`.

## Herkunft des Codes
Alles unter `scenes/` und `lib/` stammt von Opus 5.6 mit Denkstufe max. Eine Ausnahme ist nicht belegt: 26 Zeilen Nachkorrektur in `s0.mjs` (Commit `5c40f6a`), sie werden beim Verfeinern des Hooks
neu geschrieben. Vor dem Endrender läuft `python3 tools/modell_sperre.py --film films/118-agi-explained --schritt render --einstieg code/film.mjs`.

## Übergaben und Lehren
- Station 1 endet auf weißer Leere, 2.01 startet `R['2.01'] − T.MR(1)` (rund 1,46 s) früher. Mid-Rolls: 3:14:18, 5:39:29, 8:45:22, 13:52:22. Bei etwa 11:10 nur harter Schnitt.
- Nach Änderungen an `pictures.tsv`: `python3 tools/shots118.py .`
- `render.mjs --jobs` bricht ab, wenn in `film.mjs` Szenen stehen, die es noch nicht gibt: `CHUNKS=s0,s1,…` setzen.
- Der Projektordner hängt MP4-Dateien 5.875 Byte an. Vergleichen mit `ffmpeg -i datei -c copy -f md5 -`.
- Vor dem Upload frisch prüfen: OpenAI hat AGI nicht erklärt, Punktestände (Q6, Q7, Q14, Q20, Q36, Q37, Q39), Titel in den Bauchbinden.
