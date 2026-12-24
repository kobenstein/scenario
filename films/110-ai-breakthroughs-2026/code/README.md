# Film 110 · Code

**Stand 24.12.2026: angehalten.** Jakob nimmt zuerst #113 und #123 ab, die ersten beiden Filme der neuen Pipeline. Danach geht es hier mit dem Bild weiter, auf Zeichen des Koordinators.

| Teil | Stand |
|---|---|
| Text V4 (`../skript/skript-v4.md`) | fertig, Zuschauer-Kritik 8,3 / 8,8 / 9, Regel-Check 58 von 62, Faktencheck eingearbeitet |
| Ton (`audio/`, eigene README) | fertig, 21:15,8 |
| Bildliste (`docs/pictures.tsv`) | angelegt: 287 Zeilen, nur die Clip-Zeilen sind ausgefüllt |
| MOTION.md, BAUBRIEF.md, Szenen | noch nicht begonnen |

Die Noten gelten für die Fassung v10a. Den letzten Schliff danach (v11a) und die Abo-Blöcke hat kein Kritiker mehr gelesen.

## So geht es weiter
1. `docs/pictures.tsv` ausfüllen (Typ, Bild, Marke), Erklär-Anteil 60–70 %, mit `python3 ../../../bausatz/shotliste.py` prüfen. Vorbild: `films/126-humanoid-robots-coming-to-your-home/code/docs/`.
2. `docs/MOTION.md` und `docs/BAUBRIEF.md` nach `template/film/code/docs/`. Alle Motive gegen `films/MOTIVE.md` prüfen, die eigenen dort eintragen.
3. Clip-Bilder: 30 fps, 1920×1080, nach `CLIP_FRAMES/<id>/f%05d.jpg`. Das Skript dafür fehlt noch.
4. Hook zuerst, dann die Stationen, höchstens zwei Bau-Agenten zugleich, nie zwei Nachbarn. Nach jeder Station: Prüfskripte, Modell-Sperre, Motion-Kritik (frei ab 8 ohne offenes Muss).
5. `tools/modell_sperre.py --schritt render`, Render, Untertitel einbrennen, Endkontrolle, Master nach Drive und 6A.

**Stationen (Entwurf):** Hook H.01–H.13 (13 Zeilen) · 1.01–1.34 (34) · 1.35–2.30 (59, eventuell teilen) · 2.31–2.79 (49) · A.01–3.34 (44) · 3.35–4.24 (36) · 4.25–E.06 (52)

## Was wann kommt

**Plätze, Zeile und Zeit:** 30 1.01 1:06 · 29 1.06 1:28 · 28 1.15 2:05 · 27 1.20 2:29 · 26 1.25 2:47 · 25 1.29 3:10 · 24 1.35 3:31 · 23 1.39 3:52 · 22 1.42 4:12 · 21 1.47 4:32 · 20 2.01 5:38 · 19 2.08 6:10 · 18 2.15 6:42 · 17 2.21 7:06 · 16 2.31 7:46 · 15 2.35 8:02 · 14 2.39 8:17 · 13 2.45 8:47 · 12 2.57 9:45 · 11 2.63 10:10 · 10 3.01 11:58 · 9 3.06 12:20 · 8 3.13 12:56 · 7 3.17 13:15 · 6 3.26 13:50 · 5 3.30 14:12 · 4 3.35 14:36 · 3 4.01 15:26 · 2 4.07 15:56 · 1 4.25 17:25

**Werbepausen (harter Schnitt) nach:** 1.26 · 1.63 · 2.30 · 2.56 · A.10 · 3.46

**Geräusche, die ein Bild treffen muss:** Stempel 30,2 s (H.05) · Spielstein 184,2 s (1.27) · acht Zellen 309,2 s (1.55) · Sturm 781,2 s (3.13) · Schriftrolle 944,1 s (4.04) · Beweis 989,8 s (4.13) · dünne Linie um die Stelle 1052,1 s (4.27) · „It's early“ 1242,3 s (S.15)

**Clips:**
| Clip | Zeile | Zeit | Bild |
|---|---|---|---|
| C1 Beguš | 1.10 | 1:46 | Kachel nur 305×172 px: nicht aufziehen, als kleine gerahmte Karte auf gezeichnetem Grund |
| C4 Mawakana | 2.42 | 8:30 | ganzes Bild |
| C2 Brownstein | 2.70 | 10:41 | Ausschnitt [1030, 556, 718, 404] |
| C5 Buzzard | 3.23 | 13:36 | hochkante Kachel als Karte |
| C6 Mary | 3.42 | 15:05 | ganzes Bild, Datum 14.9.2026 zeigen |
| C7 Bridson | 4.21 | 17:00 | nur Ton: Zitatkarte „ORIGINAL AUDIO · NUMBERPHILE · NOV 2026“, er ist nie im Bild. Nicht in `clips` von film.mjs eintragen |
| C8 Goenka | 4.44 | 18:42 | hochkante Kachel als Karte |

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
