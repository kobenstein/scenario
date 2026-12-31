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

## Station 1, Runde 2
Geprüft: nur die geänderten Stellen, frisch gerendert (0:55.7 bis 3:03.3). Noten standen fest, bevor Runde 1 gelesen wurde.

| | Note |
|---|---|
| Bild zeigt den Satz | 8 |
| Stil | 8 |
| Eigene Motive | 8,5 |
| Bewegung und Kamera | 7,5 |
| Übergänge | 7,5 |
| Abwechslung | 8 |
| **Gesamt** | **8** |

### Die fünf schwächsten Szenen
1. **1.05 · 0:56.4:** Die Wandschrift liegt kurz über der Straße.
2. **1.11 · 1:32:** Die Schilder sind klein.
3. **1.13 · 1:37:** Die Dinge wirken noch etwas lustig für das Thema.
4. **2:20.1:** Der Kristall beginnt als leere weiße Platte.
5. **2:59.7:** GEMINI ist kurz am linken Rand angeschnitten.

### Muss
Keines. Alle acht Muss-Punkte aus Runde 1 sind im Bild bestätigt.

### Kann (offen)
Die fünf Punkte oben.

### Bleibt so
Alles, was in Runde 1 dort steht.

**Danach:** nichts geändert. Die 8 gilt für die geprüften Stellen.

## Station 2, Runde 2
Geprüft: nur die geänderten Stellen, frisch gerendert (3:12.8 bis 5:17.5).

| | Note |
|---|---|
| Bild zeigt den Satz | 8 |
| Stil | 8 |
| Eigene Motive | 8 |
| Bewegung und Kamera | 8 |
| Übergänge | 7,5 |
| Abwechslung | 8 |
| **Gesamt** | **8** |

### Die fünf schwächsten Szenen
1. **5:03.9:** Die Karteikarte schiebt sich kurz halb durchsichtig über das Boot.
2. **3:35.2:** Ein Arm ist einen Moment halb durchsichtig.
3. **4:38.5:** Ein Schatten ist durchsichtig.
4. **3:40.0:** MORE THAN 10× ist weg, bevor der Balken kippt.
5. **5:16.4 bis 5:16.8:** Der Schatten liest sich kurz wie ein Liegender, danach zwei bis drei Bilder fast leeres Pflaster.

### Muss
Keines. Die alten Muss-Punkte sind im Bild bestätigt.

### Kann (offen)
Die fünf Punkte oben.

### Bleibt so
Alles, was in Runde 1 dort steht.

**Danach:** nichts geändert.

## Station 3, Runde 1
Geprüft: Vorschau 5:20.2 bis 7:13.9, erst ohne Ton, dann gegen MOTIVE.md, dann gegen die Referenzbilder.

| | Note |
|---|---|
| Bild zeigt den Satz | 8 |
| Stil | 7 |
| Eigene Motive | 8 |
| Bewegung und Kamera | 7 |
| Übergänge | 6,5 |
| Abwechslung | 7 |
| **Gesamt** | **7** |

### Die fünf schwächsten Szenen
1. **3.09 → 3.10 · 5:55.7:** Das ganze Bild wird pflaumenfarben, der junge Mann wird papierdünn gestaucht.
2. **3.05 → 3.06 · 5:38.1:** Die fünf stehen ohne Köpfe im Kreis.
3. **3.24 · 6:41:** Rote und grüne Mäntel.
4. **3.27 · 6:59:** CRIME WENT UP steht nur eine halbe Sekunde.
5. **3.28 · 7:05:** WAIT A MOMENT liegt über den Beinen, die Kreide schwebt neben der Hand.

### Muss
| | Stelle | Status |
|---|---|---|
| 1 | 3.05 → 3.06: Leute ohne Köpfe (5:37.7 bis 5:39.0) | behoben: erst der Kreis, dann stehen die fünf auf, du gehst von rechts hinein |
| 2 | 3.08 → 3.09: der Mann ist doppelt (5:50.8 bis 5:51.9) | behoben |
| 3 | 3.09 → 3.10: einfarbiges Bild, gestauchter Mann (5:55.2 bis 5:56.4) | behoben: neue Verwandlung um eine Hausecke |
| 4 | 3.03 → 3.04: Marmor füllt das Bild, Text zu kurz (5:31.6 bis 5:32.8) | behoben: die Stufe zieht durch, darüber alt, darunter neu |
| 5 | 3.24: rote und grüne Mäntel (6:41 bis 6:46), dazu die Gießende (5:32 bis 5:38) | behoben: Pflaume und Schiefer |
| 6 | 3.06: deine Hand auf ihrer Brust (5:39 bis 5:41) | behoben: du bleibst davor stehen, offene Hand |
| 7 | 3.08 HELP verdeckt, Schilder überlappen (5:45 bis 5:51); 3.10 Daumen auf HELP, langer Arm der Nachbarin (5:56 bis 6:02) | behoben: die drei gehen weiter auseinander, die Hände halten die Mappe außen, die Nachbarin hebt die offene Hand |
| 8 | 3.27: Satz zu kurz lesbar (6:58 bis 7:00.8) | behoben: Text früher, Verwandlung später, jetzt rund 1,3 s |
| 9 | 3.28 → 3.29: Kreide schwebt (7:05.8 bis 7:07) | behoben: sie hängt an der Fingerspitze |
| 10 | 3.28 WAIT A MOMENT über den Beinen, KI-Namen blass (7:01 bis 7:13.9) | behoben: Text in den Himmel, dunkle Namensschilder. Rostroter Ärmel vorn ist jetzt indigo |
| 11 | 3.03: <1% zu blass, harte Kante am Schattenkeil (5:27 bis 5:32) | behoben |
| 12 | 3.09: der Schatten bei BE SHOT kippt mit erhobenen Armen (5:53 bis 5:55.5) | behoben: er steht und verblasst |
| 13 | 3.17 → 3.18: der Clip mit einem echten Menschen wird zusammengedrückt (6:17.7 bis 6:18.9) | behoben: das Bild geht aus, erst dann fällt der Rahmen |
| 14 | Station zu hell und zu ruhig (Prüfer: 104 und 0,48) | behoben, soweit messbar: eigene Messung vorher 106, jetzt etwa 91. Mehr Fahrt, wanderndes Licht |

### Kann (offen)
Dunkle Ovale bei 5:25.4 lesen sich als Flecken · Pfeil in 3.24 ist entbehrlich · fünf von zehn Westen ist eher die Hälfte als fast die Hälfte · <1% liegt schräg und bleibt das leiseste Wort im Bild · KI-Tücher in 3.29 klein.

### Bleibt so
Wolke über dem Viertel · Platz OAKLAND · Straße mit Sofa und Blasen · Plan-Blatt und echte Schuhe · Handschellen · offener Ring · Schnur und Schwelle · Raum von oben · Marmorstufen als Balken · Küstenlinie · Telefon-Welle · eingefrorene Faust · drei Schiefertafeln.

**Danach:** kein Muss offen. Ehrlich geschätzt 7,5 bis 8. Es bleibt viel Orange am Stück. Die Verwandlungen brauchen in 1080p 260 bis 310 ms je Bild, `pruefen.mjs` ist nach den Änderungen nicht gelaufen. Die Note muss jemand anderer geben.

## Station 4, Runde 1
Geprüft: Vorschau 7:13.9 bis 9:07, erst ohne Ton, dann gegen MOTIVE.md, dann gegen die Referenzbilder.

| | Note |
|---|---|
| Bild zeigt den Satz | 8,5 |
| Stil | 8 |
| Eigene Motive | 8 |
| Bewegung und Kamera | 7 |
| Übergänge | 6 |
| Abwechslung | 8 |
| **Gesamt** | **7** |

### Die fünf schwächsten Szenen
1. **4.10 → 4.11 und 4.12 → 4.13 · 7:43.8, 7:49.6:** Du bist durchsichtig, riesig und doppelt.
2. **4.03 → 4.04 · 7:26.6:** Doppelbild, dann ist alles goldener Stoff.
3. **4.27 · 8:32:** Fremde Hand in orangem Ärmel.
4. **4.28, 4.29 · 8:36:** Eine Tafel mit Text, die fast steht.
5. **4.09 · 7:39:** Der Knoten liest sich als gelbe Klumpen.

### Muss
| | Stelle | Status |
|---|---|---|
| 1 | 4.02 → 4.03: Doppelbild (7:21.6 bis 7:22.8) | behoben: der Himmel geht als Band an der Schnittkante auf |
| 2 | 4.03 → 4.04: Doppelbild und einfarbiges Tuch (7:25.8 bis 7:27.1) | behoben: das Tuch weht als Bahn durchs Bild |
| 3 | 4.10 → 4.11: Doppelbild, durchsichtiges Du (7:43.3 bis 7:44.5) | behoben |
| 4 | 4.12 → 4.13: durchsichtiges Du (7:49.1 bis 7:50.3) | behoben: du drehst dich um und bleibst da. In 4.13 kommst du deshalb nicht mehr von links herein |
| 5 | 4.14 → 4.15: Doppelbild (7:56.6 bis 7:57.7) | behoben |
| 6 | 4.21 → 4.22: zehn Frauen scheinen durch (8:15.1 bis 8:16.3) | behoben: der Bordstein ist die Kante |
| 7 | 4.23 → 4.24: Schloss über Haus (8:22.3 bis 8:23.3) | behoben: rund um den Schlüssel |
| 8 | 4.26 → 4.27: Straße über Türen (8:30.3 bis 8:31.4) | behoben: Schneewehe |
| 9 | 4.29 → 4.30: Überblendung samt Figur (8:41.7 bis 8:42.8) | behoben |
| 10 | 4.27: oranger Ärmel (8:31 bis 8:35.5) | behoben: schiefergrau |
| 11 | 4.23: der Mann mit dem Schlüssel hatte per Zufall dunkle Haut (8:19 bis 8:25) | behoben: hell, unauffällig |
| 12 | 4.18 steht zu kurz (8:03.2 bis 8:06) | behoben: die Fahrt beginnt 0,3 s später |
| 13 | 4.30: die Klinke mit Knoten kann aus der Nähe anatomisch wirken (8:45 bis 8:47) | behoben in `klinke()` in `lib/f131_teile.mjs`, nur innen: Türschild mit Schlüsselloch, eckiger Griff mit abgewinkeltem Ende. Maße und Aufruf gleich, die Naht zu 5.01 passt. Gilt für alle Türen im Film |
| 14 | Etwas zu hell und zu ruhig (Prüfer: 94 und 0,71) | behoben, soweit messbar: eigene Messung jetzt etwa 83, größere Fahrten, wanderndes Licht |

### Kann (offen)
Knoten in 4.09 · gebückte Figur in 4.12 · Zettel steht vor dem Wort (7:42) · Pixelstufen an den Buchstaben (8:06) · Tafel 4.28 bleibt ruhig · Zaunpfähle fliegen in 4.21 → 4.22 kurz wirr durcheinander.

### Bleibt so
Fingerschrift im Staub · Papierberg · LESS CRIME auf der Schnittkante · Straße im Schuhkarton · ND CRIME · Balkentafel · Blase und Tür in 4.18 · home. als Kulisse · DANGER endet an der Tür · zehn Frauen · Haus als Festung · Schloss mit zwölf Riegeln · Kuverts im Schnee · Tür mit Tuch.

**Danach:** kein Muss offen. Station 5 sollte ihre Stellen mit der Klinke (5.01 und 5.25) kurz ansehen. Ehrlich geschätzt knapp 8. Teuerste Stelle ist 7:26 mit rund 520 ms je Bild in 1080p, 4.02 → 4.03 und 4.10 → 4.11 brauchen rund 375 ms. `pruefen.mjs` ist nach den Änderungen nicht gelaufen. Die Note muss jemand anderer geben.

## Station 3, Runde 2
Geprüft: frischer Bogen der ganzen Station und die sechs geänderten Stellen, erst ohne Ton, dann gegen MOTIVE.md, dann gegen die Referenzbilder. Die Noten standen, bevor Runde 1 gelesen wurde.

| | Note |
|---|---|
| Bild zeigt den Satz | 8,5 |
| Stil | 8 |
| Eigene Motive | 8,5 |
| Bewegung und Kamera | 8 |
| Übergänge | 8 |
| Abwechslung | 7,5 |
| **Gesamt** | **8** |

### Muss
Keines gefunden. Die 14 Punkte aus Runde 1 sind an den angesehenen Stellen erledigt.

### Kann (offen)
Viel Orange am Stück, das ist die schwächste Eigenschaft der Station · die Verwandlungen kosten 260 bis 310 ms je Bild in 1080p.

### Bleibt so
Alles aus Runde 1, dazu die Hausecke in 3.09 → 3.10 und der Kreis, aus dem die fünf aufstehen.

**Danach:** nichts geändert. Gemessen mit `pruefen.py` über Station 3 und 4 zusammen: Bewegung 0,71 (Soll 0,8 bis 1,8), Helligkeit 90, zwei harte Schnitte. Es bleibt bei 8.

## Station 4, Runde 2
Geprüft: frischer Bogen und die fünf geänderten Stellen, gleiche Reihenfolge.

| | Note |
|---|---|
| Bild zeigt den Satz | 8,5 |
| Stil | 8 |
| Eigene Motive | 8,5 |
| Bewegung und Kamera | 8 |
| Übergänge | 7,5 |
| Abwechslung | 8 |
| **Gesamt** | **8** |

### Muss
Keines gefunden. Die gemeldeten Sprünge 7:22.5, 7:57.4 und 8:23.2 sind Kanten, die schnell durchs Bild ziehen.

### Kann (offen)
7:50.4 kurz doppelter Staub und Kreidezeilen beim Tafelwechsel · 8:05.5 die Blase ist beim Hineinfahren halb durchsichtig · Zaunpfähle im Schnee kurz wirr · 7:26 mit rund 520 ms je Bild die teuerste Stelle.

### Bleibt so
Alles aus Runde 1, dazu Himmelsband (7:22), Tuchbahn (7:26), Bordstein (8:15) und Schneewehe (8:31).

**Danach:** nichts geändert. Es bleibt bei 8.

## Station 5, Runde 1
Geprüft: Vorschau 8:47 bis 10:34, erst ohne Ton, dann gegen MOTIVE.md, dann gegen die Referenzbilder.

| | Note |
|---|---|
| Bild zeigt den Satz | 8,5 |
| Stil | 8 |
| Eigene Motive | 8,5 |
| Bewegung und Kamera | 7,5 |
| Übergänge | 7 |
| Abwechslung | 8 |
| **Gesamt** | **7,5** |

### Die fünf schwächsten Szenen
1. **5.04 → 5.06 · 9:01.3:** Zwei Bilder liegen durchsichtig übereinander.
2. **5.17 → 5.18 · 9:38.1:** Durchsichtige Leute, das Claude-Zeichen liegt über der Astra-Stube.
3. **5.25 · 10:03.6:** Ein Bett im dunklen Kinderzimmer, bei diesem Thema falsch.
4. **5.30, 5.31 · 10:17:** Leere Wand mit Text.
5. **5.35 · 10:31:** Gelbes Tuch vor gelbem Mantel.

### Muss
| | Stelle | Status |
|---|---|---|
| 1 | Naht 4.30 → 5.01: Tuch anders gebunden, die Umschläge wirken wie Finger (8:47) | behoben: Klinke und Tuch liegen deckungsgleich, du ziehst das Tuch auf, dann liest man die vier Wörter |
| 2 | 5.03 → 5.04: Scheiben scheinen durch (8:56.2) | behoben: die Hallenwand senkt sich als Kulisse |
| 3 | 5.04 → 5.06: Doppelbild (9:01.3 bis 9:01.7) | behoben: die Tischkante steigt durchs Bild |
| 4 | 5.17 → 5.18: durchsichtige Leute (9:38.1 bis 9:38.8) | behoben: Hauswand mit Pfosten wischt durch |
| 5 | 5.20 → 5.21: Rahmen springt (9:48.6), Überblendung mit NO. | behoben: die Flurwand schiebt sich vom Rahmen aus vor |
| 6 | 5.25: Bett im dunklen Kinderzimmer (10:03.6) | behoben: Hocker mit Ball und Klötzen, derselbe wie in 5.27 |
| 7 | 5.29 → 5.30: Tür über Tür mit Text (10:16.8) | behoben |
| 8 | 5.32 → 5.33: durchsichtiges Etikett und Laden (10:24.2) | behoben |
| 9 | 5.15, 5.18, 5.19: grüner Ärmel, Manteltöne bekannter Figuren | behoben: Pflaume, Leute aus `crowd()` |
| 10 | 5.35: gelb auf gelb (10:31 bis 10:34) | behoben: die vier Wörter auf dem Tuch, dunkler Rand, Mantel dunkler |
| 11 | Zu ruhig (Prüfer 0,56) | teilweise: größere Fahrten in 5.15, 5.17, 5.30, jetzt 0,67. Soll wäre 0,8, die stillen Zeilen 5.21 bis 5.23 und 5.34 ziehen den Wert gewollt herunter |

### Kann (offen)
Winziger Mantelruck beim Aufstehen (9:41.0) · die Klinke in 5.28 drückt sich selbst, das Kind wird bewusst nicht gezeigt · die Schnur zum Haken aus 4.30 fehlt nach dem Schnitt · das Haus im Schnitt kommt mehrfach vor (5.07, 5.15, 5.24, 6.04) · Bildränder bei 10:16.6 kurz gestreckt · 5.30, 5.31 bleiben die leersten Bilder.

### Bleibt so
Fähnchen im Asphalt · Umhang aus dem Tuch · Austern, Telefone, Puppenhaus · Plakat · drei Lider mit NO. · Krone im Spiegel · Sessel-Stuben · Stille vor der Tür · Haus im Schnitt · die kleine leuchtende Klinke (groß angesehen: eindeutig eine Türklinke mit Schild) · Tuch als Einwickelpapier.

**Danach:** kein Muss offen bis auf den Messwert in Punkt 11. Ehrlich geschätzt knapp 8. Teuer: 9:01.5 mit rund 530 ms und 9:38.5 mit rund 430 ms je Bild in 1080p. `pruefen.mjs` ist nicht gelaufen. Die Note muss jemand anderer geben.

## Station 6, Runde 1
Geprüft: Vorschau 10:34 bis 13:14, erst ohne Ton, dann gegen MOTIVE.md, dann gegen die Referenzbilder.

| | Note |
|---|---|
| Bild zeigt den Satz | 8 |
| Stil | 8 |
| Eigene Motive | 8 |
| Bewegung und Kamera | 7,5 |
| Übergänge | 6,5 |
| Abwechslung | 8 |
| **Gesamt** | **7** |

### Die fünf schwächsten Szenen
1. **6.18 → 6.19 · 11:27.2:** RAPE steht über DETROIT.
2. **6.24 · 11:46:** Die Karte liest sich als Buchstabe i, keine Hand hält sie.
3. **6.26 → 6.27 · 12:08.6:** Die Leute stehen durchsichtig auf der Landkarte.
4. **6.35 · 12:50:** Die Karten liegen schon da und werden dann noch einmal hingelegt.
5. **6.38 · 13:00:** Eine große Scheibe ohne ChatGPT-Zeichen.

### Muss
| | Stelle | Status |
|---|---|---|
| 1 | 6.18 → 6.19: zwei Wörter übereinander ergeben eine neue Aussage (11:26.8 bis 11:27.7) | behoben: RAPE ist weg, bevor DETROIT erscheint |
| 2 | 6.22 → 6.23: die Öffnung schneidet ihr den Kopf ab (11:39.9 bis 11:41) | behoben: sie bleibt von Kopf bis Fuß in der Öffnung |
| 3 | 6.26 → 6.27: durchsichtige Leute (12:08.1 bis 12:09.1) | behoben: die Karte schiebt sich als Blatt von unten herauf |
| 4 | 6.34 → 6.35: Karten springen zurück (12:49.6 bis 12:52) | behoben: sie bleiben liegen, deine Hände schieben sie vor |
| 5 | 6.35 bis 6.38: Karte THEY WATCHED behauptet mehr als der Satz | behoben: ACCUSED |
| 6 | 6.38 bis 6.40: Scheibe ohne Zeichen (12:59.8 bis 13:08) | behoben: Zeichen, ASTRA, CHATGPT über dem Zitat |
| 7 | 6.24: Karte wirkt wie ein i, schwebt (11:46 bis 11:48.5) | behoben: zwei Löcher in den Ecken, schräger Strich, eine Hand hält sie |
| 8 | 6.26: Blätter verdecken KYM WORTHY (12:05 bis 12:08) | behoben: der Zettel liegt vor allen Blättern |
| 9 | 6.11 → 6.12: Splitter an den Großen Seen, und ONE CITY leuchtet bei Chicago (11:06.8 bis 11:10.4) | behoben: Kamerafahrt statt Verformung. Die Stadt ist ein Modell auf einem schwebenden Teller, kein Ort auf der Karte |
| 10 | 6.41: doppeltes Oval im Schatten (13:08 bis 13:13.6) | behoben: weicher Schatten |
| 11 | 6.15, 6.16: der Mappenfächer schwebt und liegt auf der Claude-Scheibe (11:16 bis 11:22) | behoben: er steht in deinen Händen |

### Kann (offen)
Überblendungen 6.27 → 6.28 (12:16.6) und 6.31 → 6.32 (12:33.4) · Hand in 6.31 schlicht · 6.14 und 6.19 stehen kurz · grüne Mäntel unter den Leuten in 6.22 · Blöcke in 6.17 schlicht · Kante am Clipanfang 11:48.8 · Bewegung 0,67 statt 0,8.

### Bleibt so
Knoten am Objektiv · Leiter · Schraffur und Kratzer · Mappen mit YES · sechs Spuren vor der Tür · Pappdächer · Mikrofon · Rolltor · Halle mit Tauben · Schachteln als Laternen · vier Rahmen · Fäden über das Land · leere Fächer · Stadtplan · Streifenstapel · REASON zum Umklappen · Plankentausch · Frau in der Tür. Die Sprünge 12:30 bis 12:33 und 12:41 bis 12:44 sind gewolltes Tippen und Stapeln.

**Danach:** kein Muss offen. Ehrlich geschätzt 7,5 bis 8. Gemessen: Bewegung 0,67 (vorher 0,62), Helligkeit 83. Die geänderten Stellen brauchen in 1080p 75 bis 265 ms je Bild. `pruefen.mjs` ist nicht gelaufen. Die Note muss jemand anderer geben.

## Station 5, Runde 2
Geprüft: frische Vorschau der geänderten Stellen aus Runde 1, erst ohne Ton, dann gegen MOTIVE.md, dann gegen die Referenzbilder. Motivliste und Referenzbilder lagen in derselben Arbeitsrunde vor. Die Noten standen, bevor Runde 1 gelesen wurde.

| | Note |
|---|---|
| Bild zeigt den Satz | 8 |
| Stil | 8 |
| Eigene Motive | 8 |
| Bewegung und Kamera | 7,5 |
| Übergänge | 8 |
| Abwechslung | 8 |
| **Gesamt** | **8** |

### Schwächste Szene
**5.03 → 5.04 · 8:56.8:** „Du“ wird durchsichtig eingeblendet.

### Muss
| | Stelle | Status |
|---|---|---|
| 1 | 5.03 → 5.04: „du“ kurz durchsichtig (8:56.7) | behoben: du kommst als ganze Figur von links herein |

### Kann (offen)
Bewegung 0,67 statt 0,8, in dieser Runde nicht angefasst.

### Bleibt so
Alles aus Runde 1, dazu die gesenkte Hallenwand und die Hauswand als Wischblende.

**Danach:** kein Muss offen. Es bleibt bei 8. `pruefen.mjs` lief nur über 8:50 bis 9:02, ohne Befund.

## Station 6, Runde 2
Geprüft: frische Vorschau der geänderten Stellen aus Runde 1, gleiche Reihenfolge.

| | Note |
|---|---|
| Bild zeigt den Satz | 8 |
| Stil | 8 |
| Eigene Motive | 8 |
| Bewegung und Kamera | 7,5 |
| Übergänge | 8 |
| Abwechslung | 8 |
| **Gesamt** | **8** |

### Muss
Keines gefunden. Die elf Punkte aus Runde 1 sind an den angesehenen Stellen erledigt.

### Kann (offen)
Unverändert aus Runde 1.

### Bleibt so
Alles aus Runde 1.

**Danach:** nichts geändert, `pruefen.mjs` nicht gelaufen. Es bleibt bei 8.

## Station 7, Runde 1
Geprüft: Vorschau 13:13.6 bis 15:39.9, erst ohne Ton, dann gegen MOTIVE.md, dann gegen die Referenzbilder.

| | Note |
|---|---|
| Bild zeigt den Satz | 6,5 |
| Stil | 7,5 |
| Eigene Motive | 6 |
| Bewegung und Kamera | 6,5 |
| Übergänge | 7 |
| Abwechslung | 8 |
| **Gesamt** | **6** |

### Die fünf schwächsten Szenen
1. **7.04 bis 7.07 · 13:26.5:** Ein Kind auf dem Bett im dunklen Zimmer, daneben ein großer Schatten, danach zwei Riesenschatten.
2. **7.33 bis 7.35 · 15:09:** Leere Körperumrisse auf Packpapier erinnern an einen Tatort.
3. **7.36 · 15:23.4:** Laternen auf dem Hang wirken wie Grablichter und gleichen #117.
4. **7.15, 7.16 · 14:06.4:** Unter „KILLINGS AT HOME“ schieben Leute eine Truhe in den Keller.
5. **7.29 → 7.30 · 14:57.9:** Ein weißes Viereck liegt schief vor dem Telefon.

### Muss
| | Stelle | Status |
|---|---|---|
| 1 | 7.04, 7.05: Bett, dunkles Zimmer, Schatten (13:26.5 bis 13:30) | behoben: Bord mit Papierbooten, eine geschlossene Tür. Das Blaulicht steht im Raum und geht, danach flackert das Licht unter der Tür weiter und die Boote zittern. Kein Kind im Bild |
| 2 | 7.06: Kind zwischen zwei Riesenschatten (13:30 bis 13:34) | behoben: heller Flur, am Haken links der Mantel des Mannes, rechts der Uniformmantel mit Mütze, beide leer. Der Junge steht vor der Haustür und schaut nach beiden Seiten |
| 3 | 7.07: der kleine Schatten las sich als Kind vor einem Riesen (13:34 bis 13:37) | behoben: dieselbe Wand weiter links, die Mutter richtet sich im Lampenlicht auf, ihr Schatten bleibt so groß wie sie |
| 4 | 7.15, 7.16: Truhe wirkt wie ein Sarg (14:06 bis 14:11) | behoben: die Treppe sinkt, wo Leute gehen, erst die Einheit, dann alle anderen. Keine Werte, nur Richtung |
| 5 | 7.29 → 7.30: weißes Viereck (14:57.8 bis 14:58.4) | behoben: der Bildschirm wird hell, das Bild dunkel, der Schirm klappt zur Lichtlinie zusammen |
| 6 | 7.33 bis 7.35: Umrisse (15:09 bis 15:23) | behoben: ausgemalte Kinder mit Haaren, Streifen, Punktekleid. Kinderhände malen mit dicken Stiften, dazu Sonne, Blumen, Schmetterling. Kein Umriss steht je allein leer da |
| 7 | 7.36: Grablichter, Doppelung mit #117 (15:23 bis 15:28.5) | behoben: sieben kleine Papierboote mit Licht auf einem dunklen See, neben jedes kommt ein großes Boot mit Laterne und einem Menschen |
| 8 | 7.08: zu hell (13:37 bis 13:41) | behoben: Blatt und Tisch eine Stufe dunkler |
| 9 | 7.32 → 7.33: die Krankenschwester ist schlagartig weg (15:09) | behoben: sie bleibt, bis das Papier sie zudeckt |
| 10 | Bewegung 0,55 | teilweise: Kamerafahrten verstärkt, jetzt 0,64 |
| 11 | Rechenzeit | teilweise: 14:52.6 höchstens noch rund 380 ms (vorher bis 1,1 s), 14:23.6 unverändert rund 335 ms, ruhige Bilder meist 60 bis 250 ms |

### Kann (offen)
7.27 → 7.28: um die Karte steht kurz ein dunkler Kasten (14:51.8) · STATE LINE kommt auch in #126 vor · 7.25 ähnelt dem Klassenzimmer aus #123.

### Bleibt so
Kreide am Bordstein · Krankenhausflur · Rückspiegel · Milchglas 1994 · Telefonsaal · Haus im Schnitt · zwei Tore · Klemmbrett im Regen · Oberlicht mit elf Scheiben · zehn Türen · leere Sprechblase · Tür aus echtem Holz · Bretterwand.

**Danach:** kein Muss offen bis auf die Messwerte in 10 und 11. Helligkeit rund 91, Soll bis 90. `pruefen.mjs` lief über die ganze Station. Die einzige Meldung, DOWN BY ABOUT HALF in den Untertiteln, ist behoben. Ehrlich geschätzt 7,5 bis 8. Die Note muss jemand anderer geben.

## Station 8 und Schluss, Runde 1
Geprüft: Vorschau 15:40 bis 18:28 und das Endbild mit Kachelflächen, gleiche Reihenfolge.

| | Note |
|---|---|
| Bild zeigt den Satz | 7 |
| Stil | 7,5 |
| Eigene Motive | 8 |
| Bewegung und Kamera | 6,5 |
| Übergänge | 6,5 |
| Abwechslung | 8 |
| **Gesamt** | **6,5** |

### Die fünf schwächsten Szenen
1. **S.03, S.04 · 16:50:** Leute gehen von uns weg ins Licht und werden zu Schemen, das liest sich als Verstorbene. Die zwei Säulen schweben.
2. **S.15 → S.16 · 17:38.6:** Laub deckt das Bild 0,3 s ganz zu.
3. **S.17 → S.18 · 17:50.2:** Zwei Fächer liegen schief übereinander.
4. **S.06 · 17:06:** Die Werkbank verdeckt „du“.
5. **S.04 → S.05 · 17:00.7:** Das Bild ist fast nur cremefarben.

### Muss
| | Stelle | Status |
|---|---|---|
| 1 | S.03, S.04 (16:50 bis 17:00) | behoben: die Leute queren das Tal oder kommen uns entgegen, die Mitte bleibt frei. Die Säulen sind Türpfosten mit Schwelle und Sturz NEARLY UNSOLVABLE (wörtlich aus dem Satz), dahinter geht die Sonne auf |
| 2 | S.04 → S.05 (17:00.3 bis 17:01.5) | behoben: Fahrt durch die Pfosten, zurück aus der offenen Tür über der Treppe |
| 3 | S.06 (17:06) | behoben: die Bank steht rechts |
| 4 | S.10: oranger Ärmel, Bild leer (17:19.7) | behoben: Ärmel pflaumenfarben, längere Kamerafahrt. Von oben bleibt es ein ruhiges Bild |
| 5 | S.15 → S.16 (17:38.3 bis 17:39.5) | behoben: in der Mitte bleibt immer ein Spalt offen |
| 6 | S.17 → S.18 (17:49.5 bis 17:50.6) | behoben: der Fächer liegt deckungsgleich auf Tür und Telefon |
| 7 | Vorhang, Kalender, Geldbeutel, Hobel und Türblatt wirkten rot (8.03, 8.04, 8.07, S.06, S.10) | behoben: Pflaume und Braun |
| 8 | Helligkeit 92 | behoben: 89. 8.13, 8.17, 8.18, S.03, S.04 und S.12 sind dunkler |
| 9 | Bewegung 0,47 | teilweise: Kamerafahrten verstärkt, jetzt 0,57 |
| 10 | Rechenzeit | teilweise: 15:55 210 ms, 16:52 rund 255 ms, 17:54 rund 265 ms, 16:37.6 rund 380 ms (Verwandlung) |

### Kann (offen)
Tauben in 8.13 wirken aus der Ferne wie Enten · 8.07 wirkt ein wenig gefesselt · Wege in 8.09 wie Ranken · Eimer FREE ist orange · S.11 → S.12 Text kurz halb verschwunden · S.21 → S.23 Filmrolle durchsichtig über der Blase · MAINE in 8.13 kurz von einer Taube verdeckt.

### Bleibt so
Lichter über dem ganzen Land · Astras Bühne · sieben Perlen · Schachteln Amerikas · zugemauertes Suchfeld · Gericht mit einem Hebel · Berg MORE THAN HALF · fehlende Stufe · zwei Eimer · Blase als Mond · Fenster über fünfzig Jahre · Heimweg ohne Angst · Endbild (Kachelflächen und Abo-Knopf frei).

**Danach:** kein Muss offen bis auf die Messwerte in 9 und 10. `pruefen.mjs` lief über 15:41 bis 18:23. Einzige Meldung war SUBSCRIBE mit 0 px im ersten Bild des Aufklappens, behoben. Ehrlich geschätzt 7,5 bis 8. Die Note muss jemand anderer geben.

## Station 7, Runde 2
Geprüft: ganzer Film in halber Größe, Bogen 13:13.6 bis 15:39.9 (alle 3 s), die geänderten Stellen alle 0,1 bis 0,6 s. Die Noten standen fest, bevor die Runde 1 gelesen wurde. Sie gelten für den Stand vor den Ausbesserungen unten.

| | Note |
|---|---|
| Bild zeigt den Satz | 8,5 |
| Stil | 8,5 |
| Eigene Motive | 8,5 |
| Bewegung und Kamera | 8 |
| Übergänge | 8 |
| Abwechslung | 8,5 |
| **Gesamt** | **8** |

Die umgebauten Stellen tragen: Papierboote und geschlossene Tür statt Kinderbett, zwei leere Mäntel statt Riesenschatten, die Mutter richtet sich im Lampenlicht auf, bunte Kreidekinder, Boote mit Laternen. Nichts davon ist bedrohlich oder unwürdig.

### Muss
| | Stelle | Status |
|---|---|---|
| 1 | 7.16 (14:09.3 bis 14:11.5): NO PROOF IT WAS THE UNIT ALONE viel kleiner als die Zahl daneben, mit Loch in der Mitte. Die Einschränkung muss so lesbar sein wie die Behauptung | behoben: 52 statt 38 px, eine durchgehende Zeile |
| 2 | 7.16 (14:09.0): drei Leute standen von einem Bild aufs andere auf der Treppe, der vierte war durchsichtig | behoben: die drei kommen von links die Treppe herunter, der vierte aus der Kellertür |
| 3 | 7.28, 7.29 (14:52.9 bis 14:58.0): ein Finger verdeckte das E von HELPLINE | behoben: Schrift kleiner und nach links gerückt, ganz frei |

### Kann (offen)
7.29 → 7.30 (14:58.2): rund 0,2 s fast dunkel, nur die Lichtlinie · 7.35: NOT PROVEN TO STOP IT dürfte größer sein (46 px, lesbar) · 7.31 und 7.37 stehen nur 1,4 s ohne Übergang.

### Bleibt so
Papierboote im Zimmer und auf dem See · zwei leere Mäntel · Haus im Schnitt mit sinkender Treppe · Oberlicht mit elf Scheiben · Telefon über der Schwelle · Kreidekinder.

**Danach:** kein Muss offen, Station 7 ist frei. `pruefen.mjs` und `pruefen.py` über die geänderten Stellen ohne Fund.

## Station 8 und Schluss, Runde 2
Geprüft: Bogen 15:40 bis 18:28 (alle 3,4 s), die geänderten Stellen alle 0,07 bis 0,6 s. Noten vor dem Lesen der Runde 1 und vor den Ausbesserungen.

| | Note |
|---|---|
| Bild zeigt den Satz | 8,5 |
| Stil | 8,5 |
| Eigene Motive | 8,5 |
| Bewegung und Kamera | 8 |
| Übergänge | 7,5 vor, 8 nach der Ausbesserung |
| Abwechslung | 8,5 |
| **Gesamt** | **8** |

### Muss
| | Stelle | Status |
|---|---|---|
| 1 | S.11 → S.12 (17:26.5 bis 17:27.7): Die wichtigste Nachricht des Films zerfiel. Zuerst blieben nur „me“ und „you“ stehen, dann verschwand „you“ und kam wieder. Grund: Im Übergang wurden die Wörter in einem früheren Satz gefunden | behoben: Dieselbe Blase steigt mit ganzem Text auf und wird zum Mond |

### Kann
S.15 → S.16 (17:38.7 bis 17:38.9): Die Person in Orange war kurz durchsichtig, darüber stand noch Text der Blase. Behoben: Die Kronen schließen sich für etwa 0,1 s ganz, erst dahinter wechselt das Bild. Bewusst kürzer als die 0,3 s aus Runde 1, oben bleibt ein Einschnitt.
Offen: 8.13 Tauben fliegen kurz vor TEXAS und MAINE · Eimer FREE ist orange (ein Ding, keine Person) · Rechenzeit einzelner Verwandlungen wie in Runde 1.

### Bleibt so
Lichter über dem ganzen Land · Astras Bühne · sieben Perlen · zugemauertes Suchfeld · Tal mit Türpfosten · fehlende Stufe · zwei Eimer · Blase als Mond · Heimweg ohne Angst · Endbild: rechts frei für die Kacheln, die Blase steht oben links, der Platz für den Abo-Knopf ist frei.

**Danach:** kein Muss offen, Station 8 und Schluss sind frei.

## Ganzer Film, Durchsicht
Geprüft: ganzer Film als Bogen alle 4 s, alle neun Nähte in Streifen, alle 137 SPRUNG-Meldungen als Streifen aus je vier Bildern, `pruefen.mjs` über den ganzen Film in Abschnitten von 20 s.

**Nähte:** Hook → 1 läuft durch das Tuch ohne Sprung. Die acht geplanten harten Schnitte sitzen auf ihrem Bild, das erste Bild steht jedes Mal fertig da. Dazu kommt der geplante Schnitt in der Werbepause bei 10:49.0. Der zehnte gemeldete Schnitt (8:06.0, die Kamera geht um das Wort home. herum) ist keiner.
**Messwerte:** keine Blitze, 0,5 harte Schnitte je Minute, Stillstand 1,5 %, Helligkeit 88 (Soll 79 bis 90). Bewegung im Median 0,62, Soll 0,8 bis 1,8: Der Film ist ruhiger als #123, das passt zum Thema und ist kein Muss.
**Sprünge:** 132 sind gewollte schnelle Bewegung, Zähler, Schreibstriche und Clips. Fünf gehörten zu echten Fehlern: 4:20.30, 4:20.40 und 4:20.47 (Muss 1), 14:09.03 (Station 7), 17:38.53 (Station 8, Kann). Die Meldungen um 4:20.3 und 17:38.5 bleiben nach der Ausbesserung zum Teil, jetzt nur noch wegen der schnellen Kanten.
**KANTE:** fünf Meldungen, alle harmlos. 3:50.1 und 11:48.8 sind Clips, die das Bild ganz füllen, 1:39.2, 2:32.2 und 3:40.9 liegen bei höchstens 9 von 255.

### Muss
| | Stelle | Status |
|---|---|---|
| 1 | 2.18 → 2.19 (4:20.2 bis 4:20.7): Der Dieb lief ganz nach rechts, war weg und stand links noch einmal da | behoben: eine Person, ein Weg |
| 2 | 3.10 bis 3.13 (5:56 bis 6:01): WE KNOW. IT HAS TO STOP. HERE IS HELP. lag in den Untertiteln | behoben: höher und etwas kleiner, unter der Kante der Stufe |
| 3 | 5.31 (10:18.7 bis 10:21): MY NO auf dem Kassenzettel lag in den Untertiteln | behoben: höher auf dem Zettel |

**Sonst nichts gefunden:** kein Text abgeschnitten außer bei Kamerafahrten, Claude, ChatGPT und Gemini überall erkennbar, kein Rot in den gezeichneten Bildern, gelber Mantel nur bei „du“, orange Mantel nur auf dem Heimweg, keine Löcher oder weißen Flächen. Die Waffe gibt es nur als Schatten (5:10 bis 5:16), kein Kind in Gefahr, keine Verletzten, die Familie bleibt ohne Namen, der Polizeichef aus Kansas ebenso. Die Kamerafirma wird nicht genannt. Der Name ihres Chefs steht im Bauchband des Clips (1:39 bis 1:53), wie im Plan.

**Geändert, im Vorab-Video noch alt:** 4:20.0 bis 4:23 · 5:55 bis 6:02 · 10:18.5 bis 10:21.5 · 14:09 bis 14:12 · 14:52 bis 14:58.4 · 17:26.4 bis 17:28.7 · 17:38.2 bis 17:39.5.

Motion-Kritik ✓ – frei zum Render
