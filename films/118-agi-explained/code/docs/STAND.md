# #118 · Stand (26.12.2026, 17:50 Wien)

**Alles gebaut und benotet, alle Stationen sind frei zum Render. Es fehlen Modell-Nachweis, Endrender und Upload.** Jakob am 24.12. um 22:26 Wien: „ok passt kannst so weitermachen und die ersten 5 filme komplett machen wenn das script überall top is“, um 22:27: „für die brauchst meine freigabe
nicht also bau sie durch“ und „top quality“. Also: durchbauen bis zum eingeplanten Upload, ohne Abnahme, nächster freier 17:00-Termin (frisch per API prüfen, Ziel Sonntag 27.12., Montag 28.12. gehört #111, nicht direkt neben #110).
Der fertige Film kommt trotzdem in den Feedbackraum, der Termin wird gemeldet. Lieber einen Tag später als schwächer. Tempo (Jakob, 22:27 und 22:29): „vielleicht minimal zu schnell“, „sonst top, nicht zu viel verändern“.
Für die Schritte im Studio braucht die Sitzung am MacBook eine Antwort von Jakob in diesem Thread: genau eine Karte, spätestens beim Upload (Skill `good-takeoff-upload` §3). Master-Sicherung über das MacBook nach Drive ist erlaubt.
Wochenlimit: 95 % um 17:05 Wien (Jakob), keine weitere Benotung mehr. Ab 97 % keine neuen Agenten, sichern, Übergabe nach `docs/zweites-konto.md`, Koordinator Bescheid geben.

| Teil | Zeit im Film | Stand |
|---|---|---|
| Skript, Stimme, 5 Clips, Zeitachse | 16:57,8 | fertig (8,5 / 8,6 / 8,6), nach Pegel und Transkript geprüft, nicht gehört. Satz 2.25 bei 4:57,6 am 26.12. ersetzt, siehe unten |
| Hook `s0.mjs` | 0:00 bis 0:42,9 | **8,3 · frei zum Render** (Runde 3) |
| Station 1 | 0:42,9 bis 3:14,2 | **8,6 · frei zum Render** (Runde 3) |
| Station 2 | 3:14,2 bis 5:39,3 | **8,4 · frei zum Render** |
| Station 3 | 5:39,3 bis 8:45,2 | **8,4 · frei zum Render** (Runde 3) |
| Station 4 | 8:45,2 bis 11:05,7 | **8,1 · frei zum Render** |
| Station 5 | 11:05,7 bis 13:52,4 | **8,5 · frei zum Render** (Runde 3) |
| Station 6 | 13:52,4 bis 16:57,8 | **8,0 · frei zum Render** |
| Musik, 123 Geräusche per Code, Mischung | 16:57,8 | fertig, −14,0 LUFS, Spitze −1,1 dBTP (AAC), gemessen, nicht gehört. `code/audio/mix_film.py`, `code/audio/sfx/README.md` |
| Untertitel | | fertig: `python3 code/audio/subs.py ORDNER` schreibt `subtitles.ass`, `subtitles.srt` und `words.json` (Wortzeiten samt Clips). Gesprochenes Wort goldgelb (REGELN §14.4): `bausatz/master.py … --worte ORDNER/words.json` |
| Beschreibung, Kapitel, Tags, Thumbnails, Faktenstand | | fertig (`verpackung/`), am Erscheinungstag drei Ranglisten noch einmal ansehen (`faktenstand.md`) |
| Render, Endprüfung, Upload | | offen |

## Satz 2.25 (4:57,6), am 26.12. ersetzt
„Our line had held for nine months.“ war falsch: GPT-6 Astra hatte schon am 3.9.2026 62,7 Punkte unter gleichen Regeln für alle und 99,9 mit dem Werkzeug des Herstellers (https://arcprize.org/blog/astra). Neu: **„From half a point, in nine months.“** (0,51 im März, drei über 80 im Dezember).
Neu gesprochen mit derselben Stimme (ElevenLabs v4, stability 0.5, similarity 0.75, seed 4308), eingesetzt in `vo_master.wav` und `vo_only.wav` zwischen 297,19 und 300,15 s, sonst ist jedes Sample gleich. Sieben Wörter in `timing.json`, die Zeitachse blieb. Alte Tonfassung: `/home/user/f118/vo/alt-2.25/` und `stimme/` im Projektordner.

## Wie gut der Sprechertext belegt ist
Die Modell-Sperre prüft seit dem 24.12. auch den Text. Die Stimme ist vom 23.12., also älter. Nachträglich geprüft (26.12.): 84 % des Textes nachweislich Opus 5.6 max, 16 % nicht (erlaubt sind 15 %): 8 % standen schon in früheren Entwürfen oder sind feste Kanal-Sätze, 5 % sind eigene kleine Änderungen vom 23.12. 21:59 Wien (Opus 5.6, die Denkstufe stand damals nicht im Protokoll), 2 % ohne Fundstelle. Der neu gesprochene Satz ist belegt. Nicht neu vertont, das gehört in die Endmeldung.

## Dritter Kritiker (26.12., Opus 5.6 max, Wiederholung des Durchgangs vom 23.12., der auf Fable 5.2 lief)
7,5 Spannung · 7 Staunen · 6,5 Neuheit (vorher 8,5 / 8,6 / 8,6). Fünf Durchgänge sind verbraucht, Stimme und Bild stehen. Größte Schwäche: „Decide what matters“ (8:09) bekommt im Film keinen eigenen Beleg, er steht jetzt in der Beschreibung. Bericht: `skript/kritik.md`.

## So geht es weiter
1. **Modell-Nachweis:** Protokollseiten bis zur neuesten holen (Weg: Notiz `modell-sperre`), dann `python3 tools/modell_sperre.py --film films/118-agi-explained --schritt render --einstieg code/film.mjs`, Ergebnis `modell-nachweis.json` einchecken.
2. **Nahtprobe:** `python3 tools/nahtprobe.py films/118-agi-explained/code` zeichnet jede Naht des geteilten Endrenders von beiden Seiten. Nach Änderungen an Szenen mit `--von` und `--bis` wiederholen. Stand 26.12.: nur bei 124,5 s bleibt ein
   Unterschied, mitten in einer schnellen Fahrt und mit bloßem Auge nicht zu sehen.
3. Endrender auf GitHub (`render-job.json`, `--blur`), holen, mit der Vorschau vergleichen, `bausatz/master.py film.mp4 mix.m4a ORDNER/subtitles.ass master.mp4 --worte ORDNER/words.json`, drei Standbilder mit Untertiteln ansehen, beide Bilder an jedem Werbeschnitt.
4. Feedbackraum, Thumbnails nach Drive, privater Upload mit Termin, Karte für die Studio-Schritte, Master-Sicherung, `films/filme.json`, `kanalanalyse/familien.json`, Belegung löschen.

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
- **Kein Zwischenspeicher, der erst nach ein paar Aufrufen greift oder sich merkt, wie das erste Bild aussah.** Im geteilten Endrender beginnt jeder Teil leer, dann springt das Korn an der Naht (Station 1: 13 Stellen, `speckS`; Hand in 4.30: Licht nach dem ersten Drehwinkel).
- **Nie `after()` in `before()` aufrufen** (und umgekehrt): Beide malen auf dieselbe Seite, der Übergang 5.23 → 5.24 war dadurch kaputt. Das andere Bild vorher auf eine eigene Seite malen.
- Wechsel innerhalb eines Shots sieht `pruefen.mjs` nicht, dafür gibt es `pops.py` (Sprünge aus der Vorschau).
- **`pruefen.mjs` in Stücken zu 20 s laufen lassen**, drei nebeneinander. Drei ganze Stationen gleichzeitig sprengen 15 GB Speicher.
- Musik und Bild wechseln an einem Schnitt zusammen: 5.02 beginnt darum mit `pre` genau auf `T.MR(4)`, nicht erst mit dem ersten Wort.
- Der Projektordner hängt MP3- und MP4-Dateien Metadaten an. Vergleichen mit `ffmpeg -i datei -c copy -f md5 -`.
- Vor dem Upload frisch prüfen: OpenAI hat AGI nicht erklärt, Punktestände (Q6, Q7, Q14, Q20, Q36, Q37, Q39), Titel in den Bauchbinden.
