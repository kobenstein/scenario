# Film 110 · Code

**Stand 25.12.2026, 14:25 UTC: angehalten.** Jakob, 13:10 UTC: „ok ja dann mach den 30er film erst wenn die anderen fertig sind dann schau ich nochmal aufs guthaben“ (`cmsg_019cyeQ9qTJHa2ogj9Xf24zoHG5fphpf1rW2CgeNHb7ocV`). Gemeint sind #123, #118 und #111. **Nicht von selbst weiterbauen:** Der Koordinator meldet sich, wenn Jakob das Guthaben angesehen hat.

Gebaut wurde von 11:11 bis 14:18 UTC, beide Agenten sind mitten in der Arbeit angehalten worden:

| Teil | da | fehlt |
|---|---|---|
| Gemeinsame Dinge | `look`, `line`, `scan`, `coal`, `files`, `star`, `clinic`, `parking`, `path`, `phone` in `lib/` | `sheets/dinge.mjs` und `docs/dinge.jpg`, der Riss in `path.mjs` soll noch feiner werden |
| Hook | H.01 bis H.11 mit ihren Übergängen, 0:00 bis 0:57 (`scenes/hook.mjs`, `lib/hook_*.mjs`) | H.12, H.13, der Übergang aus H.11 heraus, Geräusch-Liste |
| Teil 3 | 3.01 bis 3.30 mit ihren Übergängen, 11:58 bis 14:17, Bühne für Clip C5 (`scenes/s3.mjs`, `lib/s3_*.mjs`) | 3.31 bis 3.46, Zahlen als `numbers`, Geräusch-Liste |

Das sind 41 von 287 Zeilen. Zuletzt in Arbeit war das Bild 3.30 (`lib/s3_studies.mjs`), dort als Erstes nachsehen. Beide Teile sind noch **nicht** mit `pruefen.mjs` und `pruefen.py` geprüft, kein Kritiker hat sie gesehen, die Modell-Sperre ist nicht gelaufen. Die Arbeitsnotizen der beiden Agenten mit Zeiten, Regieplan und Lehren zur Leinwand liegen in `docs/bau-notizen/`, Übersichtsbögen vom angehaltenen Stand und kleine Helfer-Skripte im Projektordner des Films unter `bau-stand-2026-12-25/`.

| Teil | Stand |
|---|---|
| Text V4 (`../skript/skript-v4.md`) | fertig, Zuschauer-Kritik 8,3 / 8,8 / 9, Regel-Check 58 von 62, Faktencheck eingearbeitet |
| Ton (`audio/`, eigene README) | Stimme, Clips, Musik und Untertitel fertig, 21:15,8. Sechs Geräusche stammen noch aus der Bibliothek und werden durch Geräusche aus Code ersetzt |
| Bildliste (`docs/pictures.tsv`, daraus `docs/shots.md` und `data/rows.json`) | fertig: 287 Zeilen, 69 % erklären etwas, gegen `films/MOTIVE.md` geprüft und dort eingetragen |
| `docs/MOTION.md` | fertig: Leitbild, Zeichen, Personen, Farben, Werbepausen, Genauigkeit, Übergangskarte |
| `docs/BAUBRIEF.md`, `docs/KRITIKBRIEF.md` | fertig: Auftrag für den Hook und neun Teile, gemeinsame Dinge, Tempo · Auftrag für die Kritiker |
| `film.mjs`, `lib/look.mjs`, `lib/line.mjs` | fertig: Zeitleiste, alle Leute und Farben, die Cyan-Zeile |
| Clip-Bilder (`audio/clip_frames.sh`, `audio/clip_stage.mjs`) | geschnitten, liegen nur auf dem Rechner. C1, C5 und C8 kommen in die Bühne ihres Teils |
| Szenen | siehe `docs/motion-kritik.md`, dort steht je Teil Runde und Note |

Die Noten gelten für die Textfassung v10a. Den letzten Schliff danach (v11a) und die Abo-Blöcke hat kein Kritiker mehr gelesen.

## So geht es weiter
**Zuerst, sobald das Zeichen kommt:**
- `get_session` (Opus 5.6, max), dann `origin/main` holen: Seit PR 166 stecken die Lehren aus #113 im Bausatz. Zeichen, die unsere Schriften nicht haben, brechen jetzt ab, `pruefen.mjs` misst das Tempo, `pruefen.py --ausschnitte` zeigt jeden Sprung als Streifen, schnelle Stellen kommen in `fast`, Endrender auf 20 GitHub-Rechnern und Master sind fertige Befehle (`bausatz/README.md`, „Endrender und Master“). Die Sperre prüft jetzt den ganzen Ordner `scenes/`, die Kommentarzeile mit dem Import in `film.mjs` darf raus. Danach BAUBRIEF und KRITIKBRIEF an den neuen Stand anpassen.
- Beide Teile einmal ganz rendern, dann zwei neue Agenten mit dem Rest: Hook (H.12, H.13, `sheets/dinge.mjs`) und Teil 3 (3.31 bis 3.46). Sie lesen zuerst `docs/bau-notizen/` und schreiben am vorhandenen Code weiter.
- Vor dem Endrender prüfen, ob C1, C5 und C8 mit Anfang und Ende in `audio/timing.json` stehen.
- Verbrauch der ersten Runde nachmessen (`list_events`, `kinds: ["result"]`, Feld `modelUsage`) und dem Koordinator sagen, was der Rest noch braucht.

1. Vor dem ersten Bild `export CLIP_FRAMES=/tmp/f110/v4/clipframes DISABLE_SYSTEM_FONTS_LOAD=1`. Fehlen die Clip-Bilder: `ton-v4.tar` aus dem Projektordner nach `/tmp/f110/v4` auspacken, dann `bash audio/clip_frames.sh /tmp/f110/v4/clipsrc /tmp/f110/v4/clipframes`.
2. Runden, immer zwei Teile zugleich, nie Nachbarn: Hook und 3 · 1a und 2a · 1b und 4a · 2c und 4b · 2b und 5. Nach der ersten Runde läuft die Kritik allein, ihre Lehren kommen in den BAUBRIEF. Danach darf die Kritik einer Runde neben dem Bau der nächsten laufen. Jeder Aufruf mit `model: "opus"` und `effort: "max"`.
3. Nach jedem Teil: `pruefen.mjs`, `pruefen.py`, `python3 tools/modell_sperre.py --film films/110-ai-breakthroughs-2026 --schritt render --einstieg code/film.mjs`, Motion-Kritik nach `docs/KRITIKBRIEF.md`: Runde 1 benotet und baut selbst um, Runde 2 benotet mit frischem Kontext (frei ab 8 ohne offenes Muss, höchstens drei Runden). Vor jeder Kritik den Stand einchecken.
4. Geräusche aus Code nach den Listen der Bau-Agenten, Ton neu mischen auf −14 LUFS.
5. Modell-Sperre, Render, Untertitel einbrennen, Endkontrolle, Upload, nächster freier Termin um 17:00, Film in den Feedbackraum. Master nach 6A und über das MacBook nach Drive (Jakob 24.12.: „ja sicher“).

## Was wann kommt

**Plätze, Zeile und Zeit:** 30 1.01 1:06 · 29 1.06 1:28 · 28 1.15 2:05 · 27 1.20 2:29 · 26 1.25 2:47 · 25 1.29 3:10 · 24 1.35 3:31 · 23 1.39 3:52 · 22 1.42 4:12 · 21 1.47 4:32 · 20 2.01 5:38 · 19 2.08 6:10 · 18 2.15 6:42 · 17 2.21 7:06 · 16 2.31 7:46 · 15 2.35 8:02 · 14 2.39 8:17 · 13 2.45 8:47 · 12 2.57 9:45 · 11 2.63 10:10 · 10 3.01 11:58 · 9 3.06 12:20 · 8 3.13 12:56 · 7 3.17 13:15 · 6 3.26 13:50 · 5 3.30 14:12 · 4 3.35 14:36 · 3 4.01 15:26 · 2 4.07 15:56 · 1 4.25 17:25

**Werbepausen (harter Schnitt) nach:** 1.26 · 1.63 · 2.30 · 2.56 · A.10 · 3.46

**Geräusche, die ein Bild treffen muss:** Mappe fällt zu 30,2 s (H.05) · Spielstein 184,2 s (1.27) · acht Zellen 309,2 s (1.55) · Sturm 781,2 s (3.13) · Schriftrolle 944,1 s (4.04) · Beweis 989,8 s (4.13) · dünne Linie um die Stelle 1052,1 s (4.27) · „It's early“ 1242,3 s (S.15)

**Clips:**
| Clip | Zeile | Zeit | Bild |
|---|---|---|---|
| C1 Beguš | 1.10 | 1:46 | Kachel nur 305×172 px: nicht aufziehen, als kleine gerahmte Karte auf gezeichnetem Grund |
| C4 Mawakana | 2.42 | 8:30 | ganzes Bild |
| C2 Brownstein | 2.70 | 10:41 | Ausschnitt [1030, 556, 718, 404] |
| C5 Buzzard | 3.23 | 13:36 | hochkante Kachel 588×804 als Karte |
| C6 Mary | 3.42 | 15:05 | ganzes Bild, das Datum steht im Quellenkasten (`audio/clips_cfg.json`) |
| C7 Bridson | 4.21 | 17:00 | nur Ton: Zitatkarte „ORIGINAL AUDIO · NUMBERPHILE · NOV 2026“, er ist nie im Bild. Nicht in `clips` von film.mjs eintragen |
| C8 Goenka | 4.44 | 18:42 | hochkante Kachel 800×956 als Karte |

**Hinweise zum Bild**
- Der Scan trägt die Marke „illustration“. Die Stelle ist ab H.01 schon im Scan, die dünne Linie erscheint erst bei „Do you see the spot inside the thin line?“ (4.27).
- Jede Platz-Zahl steht am Anfang ihres Platzes im Bild, auch wo der Text sie später nennt (12 und 11).
- Pausen mit Absicht: 2,4 s nach „inside the thin line?“, 2,4 s Stille nach „stop talking for a moment.“ (S.08), 1,5 s nach „very quiet.“ (S.13).

## Vor dem Upload neu prüfen
- Platz 13/12: „So far, nobody has that chip.“ (Zulassung in den USA stand am 22.12. noch aus)
- Platz 2: Preis noch nicht ausgezahlt, Stand der Erklärungen und des zweiten Beweises
- Platz 1: Studie NCT07324096, noch ohne Ergebnisse · Platz 21: Geburt des Kindes unbestätigt · Platz 14: Fahrtenzahl · Platz 6: Fristen der Web-Zertifikate
- `regeln/sponsoren-aktiv.md`
- Termin: nächster freier Platz um 17:00, nicht neben #118 und nicht direkt nach #115, vorher mit dem Koordinator abstimmen

## Alte Fassung V3
Der frühere Code (Opus 5.5) wird nicht weiterverwendet. Er liegt im Commit `c254ed857d0804d327b394dcbf4a41680251005d` und als `alt-v3/code-v3-alt.tar.gz` im Projektordner des Films.
