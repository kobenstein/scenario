# #118 · Stand (30.12.2026, 14:00 Wien): ONLINE, Titel-Test läuft bis etwa 13.1.2027

**Online seit Sonntag 27.12.2026, 17:00 Wien: Video `LgQyfYp7Mws`.** Um 17:20 geprüft: öffentlich, Beschreibung gleich mit der Vorlage, Untertitel da, keine Sperre. Master 16:57,8, 3.348.674.757 Bytes, sha256 `8c5e5f4a0158d14893a04d2723da90b8dd53eb9a498bb9357c41ff3558ad29a5`, −14,0 LUFS, Spitze −1,3 dBTP. Thumbnail zum Start A, seit 28.12. B (Testsieger), Playlist Singularity eingetragen. Die Untertitel-Datei nimmt YouTube mit unserem Zugang nicht an (403), sie gehört zu den Studio-Schritten.

**Offen:**
1. ~~Studio-Schritte am MacBook~~ **erledigt 26.12., 20:01 Wien**, nach dem Neuladen abgelesen: Werbung an („Für Anzeigen geeignet“, Eignung „Nichts davon“), vier feste Pausen 3:14:18 · 5:40:00 · 8:45:22 · 13:52:22 ohne Warnsymbol, Thumbnail-Test A/B/C angelegt (startet mit der Veröffentlichung), Endscreen ab 16:42:24, englische Untertitel veröffentlicht, bezahlte Werbung „Nein“, KI-Kennzeichnung Ja, kein Urheberrechtsanspruch.
2. ~~Master nach Drive~~ **erledigt 30.12., 13:47:** Ordner „#118 AGI Explained / 1 Film“, `f118-agi-explained-in-20-minutes-master.mp4`, in der Cloud genau 3.348.674.757 Bytes, Prüfsumme der Kopie am MacBook gleich.
3. ~~Ranglisten am Erscheinungstag ansehen~~ erledigt 27.12., 13:35: alle Zahlen unverändert (`../../verpackung/faktenstand.md`).
4. ~~Kurs-Kommentar~~ angepinnt, geprüft 28.12. 17:31 (`python3 tools/check_pins.py`: 69 von 69). 24-Stunden-Werte in `../../verpackung/youtube.md`: 5.607 Aufrufe, nichts zu tun. Am 30.12. im Studio abgelesen: Klickrate 4,9 % bei 37.541 Impressionen, Thumbnail-Test beendet, B „HOW CLOSE IS AGI?“ gewann mit 43,2 % und steht jetzt für alle. **Seit 13:49 läuft ein Titel-Test mit drei Titeln** (Jakob per Karte, 13:45). Offen: Ergebnis um den 13.1.2027 in Studio ablesen. Bis dahin Titel und Thumbnail nicht ändern.

Auftrag: Jakob am 24.12. um 22:26 und 22:27 Wien: „die ersten 5 filme komplett machen wenn das script überall top is“, „für die brauchst meine freigabe nicht also bau sie durch“, „top quality“.

**Bekannte Abweichung:** Zwischen den Clips C7 (Brockman) und C1 (Legg) liegen nur 12,8 Sekunden eigener Film, die Regel verlangt 45 (`tools/clip_check.py`: ROT). Die beiden Gründer geben dort bewusst entgegengesetzte Antworten auf dieselbe Frage. Clip-Anteil am Film: 3,9 Prozent.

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
| Render, Endprüfung, Upload | 16:57,8 | fertig am 26.12.: 21 Teile in 8 Minuten, 30.535 Bilder, gegen die benotete Vorschau verglichen (kein Unterschied, keine Blitze), 47 schnelle Stellen einzeln angesehen |

## Satz 2.25 (4:57,6), am 26.12. ersetzt
„Our line had held for nine months.“ war falsch: GPT-6 Astra hatte schon am 3.9.2026 62,7 Punkte unter gleichen Regeln für alle und 99,9 mit dem Werkzeug des Herstellers (https://arcprize.org/blog/astra). Neu: **„From half a point, in nine months.“** (0,51 im März, drei über 80 im Dezember).
Neu gesprochen mit derselben Stimme (ElevenLabs v4, stability 0.5, similarity 0.75, seed 4308), eingesetzt in `vo_master.wav` und `vo_only.wav` zwischen 297,19 und 300,15 s, sonst ist jedes Sample gleich. Sieben Wörter in `timing.json`, die Zeitachse blieb. Alte Tonfassung: `/home/user/f118/vo/alt-2.25/` und `stimme/` im Projektordner.

## Wie gut der Sprechertext belegt ist
Die Modell-Sperre prüft seit dem 24.12. auch den Text. Die Stimme ist vom 23.12., also älter. Nachträglich geprüft (26.12.): 84 % des Textes nachweislich Opus 5.6 max, 16 % nicht (erlaubt sind 15 %): 8 % standen schon in früheren Entwürfen oder sind feste Kanal-Sätze, 5 % sind eigene kleine Änderungen vom 23.12. 21:59 Wien (Opus 5.6, die Denkstufe stand damals nicht im Protokoll), 2 % ohne Fundstelle. Der neu gesprochene Satz ist belegt. Nicht neu vertont, das gehört in die Endmeldung.

## Dritter Kritiker (26.12., Opus 5.6 max, Wiederholung des Durchgangs vom 23.12., der auf Fable 5.2 lief)
7,5 Spannung · 7 Staunen · 6,5 Neuheit (vorher 8,5 / 8,6 / 8,6). Fünf Durchgänge sind verbraucht, Stimme und Bild stehen. Größte Schwäche: „Decide what matters“ (8:09) bekommt im Film keinen eigenen Beleg, er steht jetzt in der Beschreibung. Bericht: `skript/kritik.md`.

## Werbeschnitte (von Hand im Studio)
3:14:18 · 5:40:00 · 8:45:22 · 13:52:22 (min:s:Bild). Bei 11:10 nur harter Schnitt ohne Werbung. Es zählt das erste Bild nach dem Schnitt (Zeit × 30, aufgerundet), im fertigen Master nachsehen.

## Endscreen
Letztes Wort 16:41,8, Endbild bis 16:57,8. Links Video x 56, y 664, 640 × 360 · rechts Playlist x 1224, y 664, 640 × 360 · Abonnieren als Kreis um 960/868, Radius 110.
Im Studio sitzen alle drei Elemente rund 100 px höher als oben geplant, weil Studio den unteren Rand nicht zulässt (Videos bei etwa y 564 bis 924, Abo-Kreis rund 300 px). Im fertigen Bild nachgezeichnet: Der Kreis berührt nur die Schuhe, Gesichter und Hände bleiben frei.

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
