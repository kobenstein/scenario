# Motion-Kritik · Film 131

<!-- Schreibt der Motion-Kritiker, ein eigener Agent mit frischem Kontext. Ablauf und Maßstab: bausatz/PRUEFPUNKTE.md. Je Station und Runde ein Abschnitt. -->

## Hook, Runde 1

Geprüft: 0:00 bis 0:54, Zeilen H.01 bis H.18. Grundlage: Vorschau in halber Größe, zwei Bögen, Streifen der Übergänge.
Werkzeuge vor den Ausbesserungen: `pruefen.mjs` 1 KANTE (0:35.34, H.11 → H.14), KURZ H.14 (1,5 s), Tempo 6,0 s ohne Übergang (H.18 zählt dabei bis 1.12) · `pruefen.py` 7 Sprünge (alle angesehen, schnelle Bewegung), 0 Blitze, 0 harte Schnitte, Bewegung 0,66, Stillstand 2,1 %, Helligkeit 78,6.

**Die Noten gelten für den Stand vor den Ausbesserungen.**

| | Note |
|---|---|
| Bild zeigt den Satz | 7,5 |
| Stil: Licht, Schatten, Form, Maßstab, Tiefe (neben den Referenzbildern, ohne Blick auf das Motiv) | 7,5 |
| Eigene Motive (gegen `films/MOTIVE.md`, vor den Referenzbildern benotet) | 8,5 |
| Bewegung und Kamera | 7,5 |
| Übergänge | 6,5 |
| Abwechslung | 8 |
| **Gesamt** | **7** |

Der Hook hat ein starkes Leitbild (Kamera mit goldenem Tuch, passt zum Thumbnail), eigene Bilder und drei sofort erkennbare KIs. Von der 8 halten ihn die Übergänge ab (Doppelbilder, durchscheinende Tücher, schwebende Scheiben), dazu die Liste in H.07, die niemand als Liste liest, und H.02, wo Kopf und Hand nicht zu einer Person gehören.

### Motiv-Abgleich
Alle Bilder eigen.

### Die fünf schwächsten Szenen
**1. H.07 Die Liste · 0:19.1 bis 0:22.7**
Was stört: Das Papier ist ein abgeschnittenes Rechteck am linken Rand, die Zeilen sind einzelne Striche. Der Laster verdeckt ab 20,5 fast 2 s lang alles und steht. „Four words“ hat kein Bild.
Stattdessen: Der Streifen rollt frei als Fahrbahn aus, mit Aufzählungspunkten und Wörtern. Bei „on it were four words“ gehen vier leere Felder in Wortbreite an, erst dann fährt der Laster darüber. Wo er wegfährt, stehen die Worte.
Code: `scenes/hook.mjs` h07, `lib/hook_teile.mjs` listenband

**2. H.02 Über deine Schulter · 0:02.3 bis 0:05.3**
Was stört: Kleiner Kopf neben riesiger Hand, der Arm wirkt wie von einer zweiten Person. Eine braune Stange an der Wand ohne Sinn. Beim Übergang liegt die Straße halb durchsichtig über den Fingern.
Stattdessen: Kopf und Schulter groß und rechts angeschnitten, die Schulter liegt vor dem Ellbogen. Wandtäfelung im Licht der Blase. Die Straße steckt im Bildschirm, hinter den Fingern.
Code: `scenes/hook.mjs` h02, nachH02

**3. H.10 Karte und Dach · 0:27.3 bis 0:30.4**
Was stört: Schwarze Dreiecke an den Blöcken (abgewandte Seiten liegen über der Vorderseite). Die Spur hängt anfangs nicht am Punkt. Beim Hineinfahren steht HOME doppelt, danach zwei Bilder mit grobem Korn übereinander.
Stattdessen: Seiten, Front, Dach in dieser Reihenfolge. Die Spur erst zeigen, wenn der Punkt auf ihr läuft. Schneller hinein, der Asphalt deckt, dann stehen Haus und Leute da.
Code: `scenes/hook.mjs` h10, nachH11

**4. H.15 → H.16 Das Tuch wird Leinwand · 0:42.0 bis 0:43.0**
Was stört: Zwei Tücher übereinander, beide halb durchsichtig, Zipfel scheinen durch, die Leiter ist unten hart abgeschnitten.
Stattdessen: Ein Tuch, das sich im Flug zum Rechteck strafft. Erst bei gleichem Umriss kommt die Leinwand darüber.
Code: `scenes/hook.mjs` nachH16, `lib/hook_teile.mjs` fetzen

**5. H.17 Rand der Gabelung · 0:46.6 bis 0:47.4 und 0:50.8 bis 0:51.6**
Was stört: Die Augenscheibe schwebt vor SAFE. Deine Beine scheinen beim Wechsel durch. Statt eines Schattens liegt ein Oval unter dir.
Stattdessen: Das Auge ist bei seinem Mast, bevor SAFE lesbar wird. Figuren nur als Ganzes ein- und ausblenden. Ein echter Schatten, weg von der hellen Seite.
Code: `scenes/hook.mjs` nachH17, du17, nachH18

### Muss
Alle im Diff behoben (siehe „Selbst ausgebessert“).
1. H.07: Liste lesbar, vier leere Felder, Laster erst zu „four words“.
2. H.08: Zitat gerade und lesbar statt gegenläufig verzerrt.
3. H.02: Größen von Kopf, Schulter und Hand, Täfelung statt Stange.
4. H.01 → H.02: Straße hinter den Fingern, kein Bild über dem anderen.
5. H.02 → H.03: keine waagrechten Kanten über und unter dem Lichtteich, kein milchiger Schein über den Schatten.
6. H.06: Ösen überdecken END CRIME nicht. Schnüre ohne lose Enden im Bild.
7. H.07: Der Kameramast braucht einen Fuß.
8. H.10: Zeichenfehler der Blöcke, Spur am Punkt.
9. H.10 → H.11: kein doppeltes HOME, keine Doppelbelichtung.
10. H.11, H.15, H.17: echte Schatten statt Ovale und Parallelogramme, die 6 bleibt frei.
11. H.13: Dächer von oben mit Licht, Schatten und Korn statt flacher Flächen.
12. H.15 → H.16: ein Tuch statt zwei.
13. H.16 → H.17 → H.18: Auge, Beine und Schatten beim Wechsel.
14. KANTE 0:35.34.
15. Renderzeit und Speicher: neue Mischfarben in `sh()` je Bild (H.09, H.10, Stadt), stehende Kulissen jedes Bild neu gemalt.

### Kann
- H.04: „du“ stand zu nah an CHATGPT. **Behoben** (44 px nach rechts).
- H.03, 0:08.6: Die Person in Türkis bekommt von oben einen hellen Fleck und wirkt kurz durchscheinend. Offen.
- H.15 → H.16, 0:42.3 bis 0:42.6: Zwischen Karte und Augenwand läuft für rund 10 Bilder eine sichtbare waagrechte Naht. Offen.
- H.13, 0:33.5: Das Korn der Dächer ist für etwa 5 Bilder gröber als der Rest. Offen.
- H.02: zwei kleine Zacken am Kragen, wo Schulter und Hals sich treffen. Offen.
- Bausatz: Der Haaransatz von „du“ ist im Profil flach und wirkt stirnkahl (`headF`). Offen, betrifft alle Filme.

### Bleibt so
H.01 als Leitbild · H.03 der Schatten dreht sich um · Rollen und Teppich zwischen H.03, H.04 und H.05 · H.04 drei Scheiben · Goldfluss H.05 · Löschtaste H.09 · Gewebe H.13 und Aufribbeln H.14 · gestickte Worte H.16 · Riss nach H.18 · H.18 · Tuch-Naht zu 1.01

### Selbst ausgebessert
Diff: `/tmp/f131/hookkritik/hook.diff` (`patch -p1` im Ordner `code/`), Stand in `code-kritik/`. Er ändert nur `scenes/hook.mjs` und `lib/hook_teile.mjs`, `lib/f131_teile.mjs` bleibt gleich. Neu in `hook_teile.mjs`, auch für die anderen Stationen brauchbar: `standbild`, `wurf`, `block13`.

| | vorher | nachher |
|---|---|---|
| `pruefen.mjs` | 1 KANTE, 1 KURZ, bei mir wegen Speicher abgebrochen | keine Funde, läuft durch (Spitze 6,3 GB) |
| Sprünge in `pruefen.py` (alle angesehen, Bewegung oder kurzes Überblenden) | 7 | 8 |
| harte Schnitte, Blitze | 0, 0 | 0, 0 |
| Bewegung Median / p90 | 0,66 / 4,47 | 0,66 / 4,60 |
| Stillstand / Helligkeit | 2,1 % / 78,6 | 2,2 % / 78,9 |
| ms je Bild in 1080p: Mittel / Median / p90 / höchstens (110 Proben) | 267 / 238 / 484 / 867 | 225 / 210 / 384 / 791 |
| Bilder über 250 ms | 46 von 110 | 30 von 110 |

Nach dem Einbau Bild für Bild ansehen: 2,2 bis 2,9 · 5,0 bis 5,7 · 18,9 bis 22,6 · 24,2 bis 25,5 · 29,9 bis 30,5 · 33,3 bis 33,7 · 42,2 bis 43,0 · 46,5 bis 47,4 · 50,8 bis 51,5.

**Danach noch offen:** kein Muss außer der Renderzeit in den Übergängen (2,5 · 19 bis 20 · 25 · 27,5 · 46,5 · 51 liegen bei 380 bis 790 ms, weil dort zwei ganze Bilder gemalt werden) und der Stadt in H.05 (340 bis 390 ms, die Kamera bewegt sich). Dazu die offenen Kann-Punkte. Eine neue Note gibt erst Runde 2, von jemandem, der den Diff nicht geschrieben hat.

### Satz für Satz
| Zeile | Satz | was das Bild ohne Ton sagt | Urteil |
|---|---|---|---|
| H.01 | Text me when you get home. | Eine riesige Kamera mit verbundenem Auge, darunter ein Mensch, eine Nachricht | stark |
| H.02 | You've sent that to someone, and you know why. | Jemand liest die Nachricht, draußen geht eine Person allein | gut, Figur falsch gebaut (behoben) |
| H.03 | About one in three Americans is afraid to walk alone near home at night. | Drei Menschen im Licht, bei einem dreht sich der Schatten um, 1 IN 3 | stark |
| H.04 | So I took that fear to three artificial intelligences, as powerful as they come. | Du trägst den Schatten zu Claude, ChatGPT und Gemini | stark |
| H.05 | I gave them a city, unlimited money and one job. | Eine Stadt steht auf, Gold fließt durch, ein Schild fällt herein | gut |
| H.06 | End crime. | Schild END CRIME | gut, Ösen im Wort (behoben) |
| H.07 | One of them came back with a list, and on it were four words. | Ein Stück Papier, ein Laster | schwach (behoben) |
| H.08 | “Deploy total public surveillance.” | Die Worte auf der Straße, die Kamera macht das Auge auf | Idee stark, Schrift verzerrt (behoben) |
| H.09 | It would make that message unnecessary. | Die Nachricht wird gelöscht | gut |
| H.10 | You'd know they were safe before they could type a word. | Ein Punkt läuft heim, ein Dach leuchtet, HOME | gut, Zeichenfehler (behoben) |
| H.11 | It would only have to follow them. | Ein Kreis folgt der Person in Orange | gut |
| H.12 | And you. | Ein zweiter Kreis um dich | gut |
| H.13 | Every night, for the rest of your life. | Spuren werden ein Gewebe, die Stadt verschwindet | stark, Dächer flach (behoben) |
| H.14 | So I asked again. | Du ziehst am Faden, das Gewebe ribbelt auf | stark |
| H.15 | This time they got all of America, ten years, and one rule. | Die USA als Boden, zehn Streifen, ein Tuch | gut, Schatten auf der 6 (behoben) |
| H.16 | Innocent people may not be watched, tracked, scored or listened to. | Du stickst vier Worte auf das Tuch vor dem Auge | stark |
| H.17 | If they fail, each of us has to choose, safe or free. | Zwei Wege, SAFE und FREE, der Boden reißt | gut |
| H.18 | Do I have to be watched to be safe? | Die Kamera beugt sich über dich, dazwischen nur das Tuch | stark |

## Hook, Runde 2

Geprüft: Bogen über 0:00 bis 0:54, dazu die neun geänderten Stellen aus Runde 1 in Einzelbildern. Der Prüfer kannte die Noten aus Runde 1 beim Benoten nicht.

| | Note |
|---|---|
| Bild zeigt den Satz | 8,5 |
| Stil | 8,5 |
| Eigene Motive | 9 |
| Bewegung und Kamera | 8 |
| Übergänge | 8 |
| Abwechslung | 8,5 |
| **Gesamt** | **8** |

**Muss:** keiner. Die neun Stellen sind in Ordnung, am Hook wurde in dieser Runde nichts geändert.

**Kann (alle offen):**
- 0:30.2 bis 0:30.4: Für rund 6 Bilder liegt nur der Kreis auf fast leerem blauem Boden.
- 0:42.45: waagrechte Naht zwischen Karte und Augenwand.
- 0:46.6: Der Rand des ausblendenden Auges steht kurz als dunkles Rechteck da, die Tuchnaht ist doppelt.

## Station 1, Runde 1

Geprüft: 0:53.7 bis 3:03.3, Zeilen 1.01 bis 1.31, Vorschau, Bögen und Streifen der Übergänge. `pruefen.mjs` lief nicht (Speicher), die Funde des Bau-Agenten sind übernommen. **Die Noten gelten für den Stand vor den Ausbesserungen.**

| | Note |
|---|---|
| Bild zeigt den Satz | 8 |
| Stil | 8 |
| Eigene Motive | 8,5 |
| Bewegung und Kamera | 7,5 |
| Übergänge | 7 |
| Abwechslung | 8 |
| **Gesamt** | **7,5** |

### Die fünf schwächsten Szenen
1. **1.09 Bilder wegwischen · 1:24.2:** In einem Kamerabild liegt ein Mensch auf der Straße, das liest sich als Opfer. Beim Wechsel zu 1.10 wird deine Hand mit der Bilderwand zerschnitten, Finger fliegen durchs Bild.
2. **1.13 Werbeheft · 1:53.9:** Auge und Fackel haben lachende Münder, die Fackel auch Augen. Gesichter in Zeichnungen sind verboten.
3. **1.18 MATCH · 2:14.8:** Die Mütze sitzt wie ein Lampenschirm und verdeckt den Kopf. Davor ein harter Sprung mitten im Hineinfahren (2:15.10).
4. **1.18 → 1.20 · 2:19.7:** Der Umriss verdreht sich zu einer Fliege, du scheinst durch Kissen und NEVER WRONG.
5. **1.31 Augenbinden · 2:59:** Gemini ist hinter dem Tuch nicht zu erkennen.

### Muss
| | Stelle | Status |
|---|---|---|
| 1 | 1.09: keine liegende Person; die Hand bleibt ganz (1:24 bis 1:28.4) | behoben: jemand bückt sich nach gefallenen Orangen, die Hand sinkt als Ganzes weg |
| 2 | 1.13: Gesichter weg (1:53.9 bis 1:58.8) | behoben |
| 3 | 1.18: Mütze kleiner, Kopf sichtbar (2:14.8 bis 2:17.5) | behoben |
| 4 | 1.17 → 1.18: harter Sprung 2:15.10 | behoben: das Loch hing am kreisenden Blaulicht und sprang mit ihm zurück |
| 5 | 1.18 → 1.20: Umriss und durchscheinender „du“ (2:19.5 bis 2:20.7) | behoben: neue Hilfe `passend()` in `lib/s1_teile.mjs`, du gehst nach unten aus dem Bild |
| 6 | 1.06: Fäden laufen durch das Zitat (1:15 bis 1:18) | behoben |
| 7 | 1.01 → 1.02: du kippst mit der Wand um (0:55.7 bis 0:56.8) | behoben |
| 8 | 1.31: KIs beim Namen nennen (2:58.7 bis 3:03.3) | behoben |
| 9 | 1.11: Mast durch LICENSE PLATE CAMERA CEO (1:31 bis 1:38) | behoben: Schild dahinter |
| 10 | KANTE 1:39.20 und 2:32.20 (höchstens 9/255) | länger überblendet, nicht nachgemessen |

### Kann (offen)
Kristallfacetten decken den Körper nicht ganz (2:22) · Korn beim Hineinfahren grob (1:38.7) · Drohnen als Knäuel (1:01) · im Rückfenster kurz durchscheinende Figuren (2:11.5) · 1.27 → 1.29 klappt in sechs Bildern um, sehr schnell · Helligkeit 98,6 über dem Soll 79 bis 90.

### Bleibt so
Hand mit den Fäden · Wand aus Kamerabildern · X und Y haushoch, der Strich als Mittellinie · Parkhaus wird Studienzeilen · Hochsitz · Kameras als Sonnenblumen · Tuchrückseite · Werkbank mit Loch · Naht zu 2.01: das Auto steht auf beiden Seiten gleich.

**Danach:** kein Muss offen, bis auf die nicht nachgemessenen KANTEN. Ehrlich geschätzt eine knappe 8. Die Note muss jemand geben, der die Ausbesserungen nicht geschrieben hat.

## Station 2, Runde 1

Geprüft: 3:03.3 bis 5:19, Zeilen 2.01 bis 2.37, wie Station 1. **Die Noten gelten für den Stand vor den Ausbesserungen.**

| | Note |
|---|---|
| Bild zeigt den Satz | 8 |
| Stil | 8 |
| Eigene Motive | 8,5 |
| Bewegung und Kamera | 7,5 |
| Übergänge | 7 |
| Abwechslung | 8 |
| **Gesamt** | **7,5** |

### Die fünf schwächsten Szenen
1. **2.10 → 2.11 · 3:40.3:** Der fallende Balken füllt das ganze Bild mit einer Farbe. Davor haben alle Hände mit Telefon dieselbe dunkle Haut, und das Thema ist Diebstahl.
2. **2.27 → 2.29 · 4:54.5:** Der Ballon füllt das Bild violett.
3. **2.03 → 2.04 · 3:13.3:** Zwei schwarze Löcher versetzt übereinander.
4. **2.22 bis 2.32 Betrüger:** dunkle Haut und Locken, vom Zufall gewählt. Das ist ein Klischee.
5. **2.25 → 2.26 · 4:41.2:** Du rennst in der Luft, bevor der Steg da ist.

### Muss
| | Stelle | Status |
|---|---|---|
| 1 | 2.10 → 2.11: kein einfarbiges Bild (3:39.7 bis 3:40.9) | behoben: Straße und Autos bleiben an den Rändern, der Balken behält seine Stockwerke |
| 2 | 2.27 → 2.29: kein violettes Bild (4:54.0 bis 4:55.0) | behoben: Ballon höchstens 1200 px, mit Glanzlicht |
| 3 | 2.03 → 2.04: ein Loch (3:12.8 bis 3:13.8) | behoben: der Übergang rechnet das Pendeln des Zettels mit |
| 4 | 2.35 → 2.37: du und die Fassade scheinen durch das Pflaster (5:16.4 bis 5:17.5) | behoben: der Schatten zieht als Band über das Bild (`docs/MOTION.md` nachgezogen) |
| 5 | Hautfarbe des Betrügers (4:31 bis 5:03) und der Telefonhände (3:34 bis 3:40) | behoben: Betrüger hell mit grauem Haar, Hände gemischt |
| 6 | 2.25 → 2.26: Steg vor den Füßen (4:40.6 bis 4:41.7) | behoben |
| 7 | 2.31 → 2.33: leerer Streifen unten (5:03.6 bis 5:04.6) | behoben |
| 8 | 2.33 → 2.34: Rand des alten Bildes sichtbar (5:07.4 bis 5:08.3) | behoben |
| 9 | 2.27: CHATGPT stößt an deinen Kopf (4:45 bis 4:54) | behoben: Scheibe 92 px nach links |
| 10 | 2.29 → 2.31: Lichtstreifen steht in einem Bild fertig da (4:58.5) | behoben, erst bei der Nachkontrolle gefunden |

### Kann (offen)
Schattenleute stehen kurz vor den Sitzenden (3:07.8) · Fuchsschwanz schwer lesbar (3:17) · Schilder stehen leer, bevor das Wort kommt (3:16 bis 3:18, 4:03 bis 4:06) · Daumen liegen auf dem Abspieldreieck, die Hände hängen im leeren Verlauf (3:36) · Zeichen bei WORSE unklar (4:30) · Bleistift ragt über die Tischkante (3:28.4) · 4:54.4 zwei Bilder lang Überblendung mit Figuren · Helligkeit 91,8, knapp über dem Soll. Die KANTEN 3:50.09 (laufender Clip) und 3:40.86 (Regen) sind harmlos.

### Bleibt so
Parkplatz mit Schatten · Autoregal mit Löchern · Zettel als Rolltor · Stadtmodell aus Pappe · Diebe auf dem Balken · leere Parklücke im Regen · Schloss mit Chip · Rubbellos · hundert Felder werden Teppich · Schatten aus dem Hörer · Regentonne · Schleuse · Karteikarte · Waffe nur als Schatten · Marmorstufen.

**Danach:** kein Muss offen. Ehrlich geschätzt eine knappe 8, am schwächsten bleiben die Telefone in 2.10. Die Note muss jemand geben, der die Ausbesserungen nicht geschrieben hat. `pruefen.mjs` und die Renderzeit in 1080p sind für beide Stationen nach den Änderungen nicht gemessen.
