# #118 · Stand (26.12.2026, 16:00 Wien)

**Alles gebaut, die letzte Benotung und der Endrender stehen aus.** Jakob am 24.12. um 22:26 Wien: „ok passt kannst so weitermachen und die ersten 5 filme komplett machen wenn das script überall top is“, um 22:27: „für die brauchst meine freigabe
nicht also bau sie durch“ und „top quality“. Also: durchbauen bis zum eingeplanten Upload, ohne Abnahme, nächster freier 17:00-Termin (frisch per API prüfen, Ziel Sonntag 27.12., Montag 28.12. gehört #111, nicht direkt neben #110).
Der fertige Film kommt trotzdem in den Feedbackraum, der Termin wird gemeldet. Lieber einen Tag später als schwächer. Tempo (Jakob, 22:27 und 22:29): „vielleicht minimal zu schnell“, „sonst top, nicht zu viel verändern“.
Für die Schritte im Studio braucht die Sitzung am MacBook eine Antwort von Jakob in diesem Thread: genau eine Karte, spätestens beim Upload (Skill `good-takeoff-upload` §3). Master-Sicherung über das MacBook nach Drive ist erlaubt.
Wochenlimit: 93 % um 14:48 Wien. Ab 97 % keine neuen Agenten, sichern, Übergabe nach `docs/zweites-konto.md`, Koordinator Bescheid geben.

| Teil | Zeit im Film | Stand |
|---|---|---|
| Skript, Stimme, 5 Clips, Zeitachse | 16:57,8 | fertig (8,5 / 8,6 / 8,6), nach Pegel und Transkript geprüft, nicht gehört |
| Hook `s0.mjs` | 0:00 bis 0:42,9 | Runde 2: 7,9, alle Muss behoben, letzte Benotung offen |
| Station 1 | 0:42,9 bis 3:14,2 | Runde 2: 7,9, alle Muss behoben, letzte Benotung offen |
| Station 2 | 3:14,2 bis 5:39,3 | **8,4 · frei zum Render** |
| Station 3 | 5:39,3 bis 8:45,2 | Runde 2: 7,9, alle Muss behoben, letzte Benotung offen |
| Station 4 | 8:45,2 bis 11:05,7 | **8,1 · frei zum Render** |
| Station 5 | 11:05,7 bis 13:52,4 | Runde 2: 7,5, alle Muss behoben, letzte Benotung offen |
| Station 6 | 13:52,4 bis 16:57,8 | **8,0 · frei zum Render** |
| Musik, 123 Geräusche per Code, Mischung | 16:57,8 | fertig, −14,0 LUFS, Spitze −1,1 dBTP (AAC), gemessen, nicht gehört. `code/audio/mix_film.py`, `code/audio/sfx/README.md` |
| Untertitel | | fertig: `python3 code/audio/subs.py ORDNER` schreibt `subtitles.ass`, `subtitles.srt` und `words.json` (Wortzeiten samt Clips). Gesprochenes Wort goldgelb (REGELN §14.4): `bausatz/master.py … --worte ORDNER/words.json` |
| Beschreibung, Kapitel, Tags, Thumbnails | | in Arbeit (`verpackung/`) |
| Render, Endprüfung, Upload | | offen |

## So geht es weiter
1. **Dritte und letzte Benotung** für Hook, Station 1, 3 und 5 durch einen neuen Kritiker (`model: "opus"`, `effort: "max"`): Auftrag `auftraege/kritik-runde3.md` im Projektordner, Bögen aus der frischen Vorschau.
   Frei ab 8 ohne offenen Muss-Punkt. Findet sich noch ein Muss, behebt der Kritiker es selbst, danach geht der Film in den Render.
2. `python3 tools/modell_sperre.py --film films/118-agi-explained --schritt render --einstieg code/film.mjs`, Ergebnis `modell-nachweis.json` einchecken.
3. **Korn-Test vor dem Endrender** (Lehre aus #123, `films/123-…/code/docs/LEHREN.md`): An den Nähten der 20 Rechner darf das Korn nicht springen.
4. Endrender auf GitHub (`render-job.json`, `--blur`), holen, mit der Vorschau vergleichen, `bausatz/master.py film.mp4 mix.m4a ORDNER/subtitles.ass master.mp4 --worte ORDNER/words.json`, drei Standbilder mit Untertiteln ansehen, beide Bilder an jedem Werbeschnitt.
5. Feedbackraum, Thumbnails nach Drive, privater Upload mit Termin, Karte für die Studio-Schritte, Master-Sicherung, `films/filme.json`, `kanalanalyse/familien.json`, Belegung löschen.

## Werbeschnitte (von Hand im Studio)
3:14:18 · 5:39:29 · 8:45:22 · 13:52:22 (min:s:Bild). Bei 11:10 nur harter Schnitt ohne Werbung. Es zählt das erste Bild nach dem Schnitt (Zeit × 30, aufgerundet), im fertigen Master nachsehen.

## Endscreen
Letztes Wort 16:41,8, Endbild bis 16:57,8. Links Video x 56, y 664, 640 × 360 · rechts Playlist x 1224, y 664, 640 × 360 · Abonnieren als Kreis um 960/868, Radius 110.

## Herkunft des Codes
Alles unter `scenes/`, `lib/` und `audio/sfx/` stammt von Opus 5.6 mit Denkstufe max (`../verbrauch.md`). Den Beweis liefert die Modell-Sperre vor dem Endrender.

## Wenn der Container neu ist
Clipbilder: `tools/clipframes.sh /mnt/project-files/scenario/film-118-agi-explained/clips /tmp/f118/clipframes`. Stimme: `stimme/vo_master.flac` und `stimme/vo_only.flac`, Musik: `musik/`, Mischung: `ton/` im Projektordner.
Quellen: `quellen-v3.md` im Projektordner. `npm ci` in `bausatz/`.

## Lehren
- **Nie `after()` in `before()` aufrufen** (und umgekehrt): Beide malen auf dieselbe Seite, der Übergang 5.23 → 5.24 war dadurch kaputt. Das andere Bild vorher auf eine eigene Seite malen.
- Wechsel innerhalb eines Shots sieht `pruefen.mjs` nicht, dafür gibt es `pops.py` (Sprünge aus der Vorschau).
- **`pruefen.mjs` in Stücken zu 20 s laufen lassen**, drei nebeneinander. Drei ganze Stationen gleichzeitig sprengen 15 GB Speicher.
- Musik und Bild wechseln an einem Schnitt zusammen: 5.02 beginnt darum mit `pre` genau auf `T.MR(4)`, nicht erst mit dem ersten Wort.
- Der Projektordner hängt MP3- und MP4-Dateien Metadaten an. Vergleichen mit `ffmpeg -i datei -c copy -f md5 -`.
- Vor dem Upload frisch prüfen: OpenAI hat AGI nicht erklärt, Punktestände (Q6, Q7, Q14, Q20, Q36, Q37, Q39), Titel in den Bauchbinden.
