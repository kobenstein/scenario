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
