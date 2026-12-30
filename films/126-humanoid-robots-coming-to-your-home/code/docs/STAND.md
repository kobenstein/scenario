# Film 126 · Stand zum Fortsetzen

**30. Dezember 2026, 14:27 Wien: Bau läuft wieder.** Startzeichen des Koordinators, #113 und #123 sind live. Konto A baut auf `claude/project-thread-2yv8ye`.

Lesen in dieser Reihenfolge: diese Seite, `BAUBRIEF.md`, `MOTION.md`, `shots.md`. Agenten immer mit `model: "opus"`: Animation mit `effort: "high"` (Jakob 30.12.), Skript und Kritik mit `effort: "max"`. Die Modell-Sperre gibt es nicht mehr (Lino 29.12.).

## Fertig
- Skript Fassung 6 (`skript/vo-v6.txt`), Faktencheck (`skript/faktencheck.md`, Zeilen 76 bis 101) und Zuschauer-Kritik (`skript/kritik-v6.md`: Bindung 8,7, Staunen 9,1, Neuheit 8,6).
- Bildliste mit 345 Zeilen und 223 Übergängen, Bewegungsplan, Baubrief, Motive in `films/MOTIVE.md` (alles auf main, PR 156).
- Stimme für alle Abschnitte außer c00, c01, t13 und t23. Dort liegen in `code/audio/timing.json` stumme Platzhalter.
- 8 Clips geschnitten und freigestellt, Thumbnails A, B und C, Titel.

## Offen, in dieser Reihenfolge

### 1. Skript Fassung 7
Ein Texter führt beide Berichte zusammen, höchstens eine Runde. Wo sie sich widersprechen, gilt der Faktencheck:

| Stelle | Kritik will | Faktencheck verlangt |
|---|---|---|
| Hand, Schluss | „It holds yours.“ behalten, stärkster Satz der Passage | **Rot.** Die Hand der verkauften Fassung bewegt sich nicht selbst. Man kann sie halten, sie hält nicht. |
| Hand, Anzahlungen | „more than thirteen thousand customers have put down a deposit“ | 13.361 **Bestellungen** am Starttag, nicht Kunden |
| Hand, KI | „runs on its own artificial intelligence, says the maker“ | „its own“ streichen, das Sprachmodell ist zugekauft |
| LG | „Then it announced the legs, without saying when, how much, or what for.“ | mit Datum: „in December“ |
| Neo | „You've met Neo, too. It's the robot Turing was steering.“ | „… arriving in a **customer's** home“ |

Dazu aus der Kritik: Putztruppe („you've met the crew“), Taucher (t16), Gesetz und Brooks straffen (t12, t13, ohne seinen Namen, er kommt in #116), Chifuyu beim Namen nennen (t19).
Zeile 201 („A robot can hold your hand all by itself“) hängt an der Hand und muss mitgeprüft werden.
Danach: `tools/regel_check.py`, `tools/ueberschneidung.py`, geänderte Abschnitte vertonen (mit `[American accent]`, REGELN §14.1), `tools/akzent_check.py`, Zeitachse neu bauen (`code/audio/`: `make_takes.py`, `make_segments.py`, `align_ps.py`, `build_vo.py`), `bausatz/shotliste.py`.

**Bilder, die sich dadurch ändern:** 2.46 CONFIRMED IN A CUSTOMER'S HOME · 2.47 die Hand dreht sich nur ins Licht, sie öffnet sich nicht selbst · 2.49 RUNS ON AI · 2.51 13,000+ ORDERS AT LAUNCH · 2.52 die weiche Hand bleibt offen liegen, nur deine Hand im gelben Ärmel greift zu.

### 2. Die festen Figuren
Am 24.12. um 18:02 Wien vom Wochenlimit mitten in der Arbeit unterbrochen. Alle Dateien in `code/lib/` laden ohne Fehler, sind aber nicht abgenommen. Testbilder und Prüfskripte: `/mnt/project-files/scenario/film-126-home-robots/figuren-zwischenstand/`.
Weiter geht es mit einem frischen Agenten je Satz, der auf diesen Dateien aufbaut und nichts neu anfängt.

| Satz | Steht | Fehlt |
|---|---|---|
| **A Maschinen** `lib/robot*.mjs` | Riese in jeder Drehung, Gang, Sitzen, Bücken, Griff, Rückseite, Blick von unten, Brusttür, Mensch am Steuer, Faden, Stange | `sheets/robot.mjs`, `docs/robot.jpg`. `robot_parts.mjs` wurde als Letztes geändert (Kante, an der ein Teil vor das andere tritt): Drehung als Streifen prüfen, die Fassung davor liegt bei den Prüfskripten |
| **B Hände** `lib/hands*.mjs`, `lib/things.mjs` | Mensch, Roboter, weiche Hand und Handschuh an einem Gerüst, 33 Haltungen, Loslassen, Klapsen, Drehen, über 20 Dinge. **Die menschliche Hand liegt seit 25.12. für alle Filme in `bausatz/hands*.mjs`** (Bogen `bausatz/beispiel/haende.jpg`), hier bleiben Roboter, Handschuh, weiche Hand und die Dinge | `sheets/hands.mjs` und `docs/hands.jpg` für Roboter, Handschuh und Dinge, Zeile 2.52 neu (siehe oben), die kleinen Sprünge beim Drehen von Faust und zeigender Hand (`bausatz/README.md`, Hände) |
| **C Zuhause** `lib/home_*.mjs` | Bad auf Augenhöhe, vom Boden und von oben, Haustür außen, innen und von oben, Klingel, Spion, Diele, Flur mit Kindertür, Treppe, Türenwand, Katze, Hund | `lib/home.mjs` als Einstieg, `sheets/home.mjs`, `docs/home.jpg`, **dein Haus von außen**, **das Sofa** |

### 3. Bauen
Hook allein und mit eigener Kritik bis 8, dann s1a, s1b, s2a · s2b, s3, s4a · s4b, s5a, s5b. Höchstens drei Agenten zugleich.

### 4. Fertigstellen
1080p auf den GitHub-Rechnern (`bausatz/README.md`, Endrender und Master), Musik, Geräusche per Code, Untertitel mit goldenem Wort (während C7 keine eigenen, dort sind welche eingebrannt), Vergleich mit den letzten zehn Filmen (REGELN §16.8), privat hochladen, Urheberrechts-Prüfung im Studio, nächster freier Termin um 17:00 Wien, frisch per API geholt. #116 lief am 30.12., eine Woche Abstand, außer ein Tag bliebe sonst leer.

## Kurz vor dem Release neu prüfen
Neo (Ausweichsatz: „And the first ones are only just arriving.“), Tau (nur auf Einladung, Preis), LG, Roborock-Staubsauger, UBTECH U1, ISO 13482. Kommt der Film nach dem 4. Januar, auch Samsung (4.1., 19:00 Las Vegas) und LG (5.1., 8:00). `lgnewsroom.com` nie verlinken.

## Wo was liegt
- Quellen der Bildliste (`p1.tsv` bis `p5.tsv`, `trans.tsv`, `merge.py`, `motion.py`): `/mnt/project-files/scenario/film-126-home-robots/plan/`. Ablauf: ändern, `merge.py`, `bausatz/shotliste.py`, `motion.py`.
- Clips und Stimme: `/mnt/project-files/scenario/film-126-home-robots/{clips,stimme}/`. Einzelbilder der Clips macht `code/audio/clip_frames.sh` neu.
