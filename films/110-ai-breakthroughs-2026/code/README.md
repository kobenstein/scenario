# Film 110 · Code

**Wo der Bau steht, was als Nächstes kommt und was noch schwach ist: [docs/STAND.md](docs/STAND.md).** Dort stehen auch die Befehle, mit denen der Film auf einem neuen Rechner eingerichtet wird.

| Datei | Inhalt |
|---|---|
| `../skript/skript-v4.md` | Text V4: Zuschauer-Kritik 8,3 / 8,8 / 9, Regel-Check 58 von 62, Faktencheck eingearbeitet |
| `audio/` (eigene README) | Stimme, Clips, Musik, Untertitel, 21:15,8 |
| `docs/pictures.tsv`, daraus `docs/shots.md` und `data/rows.json` | Bildliste: 287 Zeilen, 69 % erklären etwas, gegen `films/MOTIVE.md` geprüft und dort eingetragen |
| `docs/MOTION.md` | Bewegungsplan: Leitbild, Zeichen, Personen, Farben, Werbepausen, Genauigkeit, Übergangskarte |
| `docs/BAUBRIEF.md`, `docs/KRITIKBRIEF.md` | Auftrag für die Bau-Agenten (Hook und neun Teile) und für die Kritiker |
| `docs/bau-notizen/` | Arbeitsnotizen der ersten beiden Agenten: Zeiten, Kameras, Lehren zur Leinwand |
| `docs/motion-kritik.md` | je Teil Runde und Note |
| `film.mjs`, `lib/`, `scenes/` | Zeitleiste, gemeinsame Dinge, Szenen |
| `audio/clip_frames.sh`, `audio/clip_stage.mjs` | schneiden die Clip-Bilder und setzen C1, C5 und C8 in ihre Bühnen. Die Bilder liegen nur auf dem Rechner |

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
- Termin: nächster freier Platz um 17:00 Wien, frisch über die YouTube-API nachsehen. Nicht am Tag direkt neben #118 (beide erzählen von Riemann und der Lång-Studie) und nicht direkt nach #115

## Alte Fassung V3
Der frühere Code (Opus 5.5) wird nicht weiterverwendet. Er liegt im Commit `c254ed857d0804d327b394dcbf4a41680251005d` und als `alt-v3/code-v3-alt.tar.gz` im Projektordner des Films.
