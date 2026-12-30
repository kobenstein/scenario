# Film 126 · Stand zum Fortsetzen

**30. Dezember 2026, 17:37 Wien: PAUSIERT**, bis #120 und #131 eingeplant sind. Jakob will wegen des Nutzungsbudgets zuerst zwei Filme fertig haben. Es läuft kein Agent. Der Koordinator gibt das Startzeichen. Termin bleibt vorerst **Di 5. Jänner 2027, 17:00 Wien**. Der Film gehört Konto A, Branch `claude/project-thread-2yv8ye`.

Lesen in dieser Reihenfolge: diese Seite, `BAUBRIEF.md`, `FIGUREN.md`, `MOTION.md`, `shots.md`. Agenten immer mit `model: "opus"`: Animation mit `effort: "high"`, Skript und Kritik mit `effort: "max"`. Im Bericht die Modell-ID nennen lassen.

## Fertig
- **Skript Fassung 8** (`skript/vo-v8.txt`), geprüft: `regel_check.py` 0 harte Treffer, 0 % gleiche Sätze mit #116. Faktencheck in `skript/faktencheck.md`. Die Küche, der Clip mit Rodney Brooks und der alte Schlussaufruf sind raus, weil sie in #116 vorkamen.
- **Thumbnails und Titel** (`verpackung/titel.md`), von Jakob am 30.12. freigegeben. A HUMAN INSIDE mit „Humanoid Robots Coming to Your Home in 2027“ kommt beim Upload.
- **Studio-Schritte** nach dem Upload: von Jakob am 30.12. per Karte freigegeben.
- **Feste Figuren, Räume, Hände** (`code/lib/`), Anleitung in `FIGUREN.md`, Musterbögen `robot.jpg`, `hands.jpg`, `home.jpg`.
- **Bildliste und Bewegungsplan** auf Fassung 7 des Skripts: 350 Zeilen, 189 gezeichnete Bilder, im Mittel 5,3 s, 196 Übergänge. Alle Motive, die in #116 oder anderen Filmen vorkommen, sind ersetzt.
- **Hook** (H.01 bis H.23, 0 bis 56,5 s): erste Fassung gebaut, 0 harte Schnitte, noch von keinem Kritiker gesehen.

## Achtung, Zwischenstand
`code/audio/segments.json` und `takes_raw.json` sind schon Fassung 8. `timing.json`, `slots.json` und `data/rows.json` sind noch die vorläufige Zeitachse von Fassung 7, dort sind c00, t12 und t13 stumme Platzhalter. Der Hook ändert sich dadurch nicht mehr, ab 1.13 verschieben sich die Zeiten.

## Weiter, in dieser Reihenfolge

### 1. Stimme und Zeitachse
- Neu sprechen: nur noch **c00** (die erste Aufnahme klingt britisch, `akzent_check.py` +1,01). Neuer seed, Tag `[American accent]` steht schon im Text. t12 und t13 sind „unklar“ (+0,28 und −0,20), Wortlaut sauber; nehmen oder einmal neu versuchen.
- Alle anderen Aufnahmen sind ausgewählt und liegen zusammen im Projektordner unter `stimme/v8-auswahl/`, mit Liste, woher jede kommt.
- Dann `align_ps.py` für c00, `build_vo.py`, `bausatz/shotliste.py`.

### 2. Bildliste auf Fassung 8
- `remap.py` überträgt den Plan auf die neue Nummerierung (Planquellen im Projektordner unter `plan/v7/`), danach `merge.py`, `bausatz/shotliste.py`, `motion.py`.
- 3.32 bis 3.36 neu schreiben, Vorschlag: „gravity“ der Tropfen vom ersten Bild fällt, wir fallen mit · „One wet tile“ er trifft die Kachel, die Ringe werden zum Glanz, deine Socke rutscht weg · „in the air“ du hängst waagrecht und still über der Kachel · „A robot on two legs“ dieselbe Haltung, jetzt der Riese, bildbreit, sein Schatten wächst über den Boden · „Henry Evans“ der Schatten läuft eine graublaue Decke hinauf, wir schauen vom Kissen aus.
- 2.37: Das Schild heißt jetzt **LG: HARDER TO KNOCK OVER**.
- `film.mjs`: Clip C10 streichen, C1 sitzt auf 4.82, alle Zeilen nach dem Umzug prüfen. `look.mjs`: Mantel für Georgenas Frau (4.39), Vorschlag dunkles Tannengrün.
- Zeilennummern von Station 3 in `BAUBRIEF.md`, `MOTION.md` und `FIGUREN.md` nachziehen, falls sie sich verschieben.

### 3. Hook prüfen
Neuer Kritiker (max), Ziel 8, höchstens drei Runden. Das ist mir selbst aufgefallen: Die orangen Tropfen auf dem Visier in H.01 lesen sich wie Flecken · der Riese von unten in H.09 und H.10 wirkt plump · Größenunterschied in H.20 · 20,9 bis 21,1 s sehr dunkel · H.10 deine winkende Hand sitzt knapp über dem Wannenrand · H.03 Eimer am Rand der Spiegelung angeschnitten · H.14 auf H.15 eine Kante unten bei 34,25 s · H.22 ab 54 s bewegen sich fast nur Lichter. Beide Hälften einmal zusammen rendern (`CHUNKS=hook,hook2`).

### 4. Stationen
Neun Teile, höchstens drei Bau-Agenten zugleich: s1a, s1b, s2a · s2b, s3, s4a · s4b, s5a, s5b. Jeder Teil mit eigener Kritik.
Schätzung nach dem Hook (23 Bilder, 535.000 Tokens, rund eine Stunde je Hälfte): 166 Bilder, etwa 4 Millionen Tokens für den Bau, 3 Millionen für die Kritik, zusammen 12 bis 14 Stunden bis zum fertigen Upload.

### 5. Fertigstellen
Musik, Geräusche per Code, Untertitel mit goldenem Wort (während C7 keine eigenen, dort sind welche eingebrannt), 1080p auf den GitHub-Rechnern (`bausatz/README.md`), Vergleich mit den letzten zehn Filmen (REGELN §16.8), privat hochladen, Urheberrechts-Prüfung, einplanen, Studio-Schritte, Master nach Drive, Archiv.

## Kurz vor dem Release neu prüfen
Neo (Auslieferung), Tau (Einladung, Preis), Roborock, UBTECH U1, ISO 13482, Samsung (Pressetermin 5.1., 4:00 Wien) und **LG: Pressetermin am 5.1. um 17:00 Wien, genau zur Sendezeit.** `lgnewsroom.com` nie verlinken.

## Wo was liegt
- Planquellen und Werkzeuge: `/mnt/project-files/scenario/film-126-home-robots/plan/` (`v7/`, `remap.py`, `merge.py`, `motion.py`, `motion-head.md`).
- Clips, Stimme, Vorschauen des Hooks: `/mnt/project-files/scenario/film-126-home-robots/{clips,stimme,bau}/`. Einzelbilder der Clips macht `code/audio/clip_frames.sh` neu.
