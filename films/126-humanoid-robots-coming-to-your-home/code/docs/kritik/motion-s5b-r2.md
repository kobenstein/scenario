# Motion-Kritik · Film 126

## Teil 5b mit Endbild, Runde 2

Geprüft: 960,34 bis 1061,01 (16:00,3 bis 17:41,0), Zeilen 5.30 bis 5.61 und das Endbild, dazu die Naht von 5.29 zu 5.30. Grundlage: `vorschau5/s5b.mp4`, der ganze Teil in Bildern alle 0,5 s, 38 Einzelbilder in 1080p, jeder Übergang Bild für Bild, ohne Ton. Alle Zeiten sind Filmsekunden.
Bearbeitet und benotet von `claude-opus-5-6`, an diesem Teil vorher nichts gebaut.

**Ein Fehler in der Reihenfolge:** Ich habe die Referenzbilder geöffnet, bevor die Note „Eigene Motive“ notiert war, verlangt war es umgekehrt. Die Note habe ich danach allein gegen `films/MOTIVE.md` vergeben. Der Bericht aus Runde 1, `motion-kritik.md` und die Vermutungsliste blieben zu, bis alle sieben Noten standen.

Werkzeuge vorher:
- `pruefen.mjs` in 14 Stücken: kein Fund, kein Bild zu kurz. Am schnellsten ist 1014 bis 1020 (3,2 s je Bild, 2,2 s ohne Übergang), dann 982 bis 988 und 1008 bis 1014 (je 3,8 s).
- `pruefen.py`: 4 Sprünge, alle harmlos (1004,41 der erste Klaps, 1007,11 ein Geländerstab, 1016,04 der Faden, 1022,07 der Rand seiner Brust), 0 harte Schnitte, Bewegung 0,68 (p90 5,63), Stillstand 16,0 %, Helligkeit 97,9. Ohne das Endbild, das stehen soll: 1,04 (p90 6,09), Stillstand 0,35 %, Helligkeit 100,8.
- `blitz.py` 154, `zurueck.py` 37, `plopp.py` 2 Stellen, die auffälligen angesehen, kein Fehler.

Werkzeuge nachher:
- `pruefen.mjs` über jede geänderte Strecke und die Naht 959 bis 962: kein Fund mehr. Unterwegs fand es zwei Kanten, die ich selbst eingebaut hatte (998,53 und 959,94). Beide sind behoben und nachgeprüft.
- `pruefen.py`: 2 Sprünge (1004,40 und 1007,10, wie vorher), 0 harte Schnitte, Bewegung 0,69 (p90 5,29), Stillstand 15,8 %, Helligkeit 98,2. Ohne Endbild: 1,03 (p90 5,89), Stillstand 1,55 %, Helligkeit 101,2. Der Stillstand sind einzelne verstreute Bilder, die erst beim erneuten Komprimieren der Vorschau gleich wurden.
- `blitz.py` 150, `zurueck.py` 38, `plopp.py` 2 (das Namensschild rüttelt bei 978,53, der erste Klaps bei 1004,40, beide wie vorher). Neu in den geänderten Strecken sind nur das fallende Schild (974,57 bis 974,64) und ein fahrendes Auto (984,24 und 984,41).

| | Note (Vorschau, vor dem Ausbessern) | meine Einschätzung danach |
|---|---|---|
| Bild zeigt den Satz | 8 | 8,5 |
| Stil: Licht, Schatten, Form, Maßstab, Tiefe | 8 | 8 |
| Eigene Motive (gegen `films/MOTIVE.md`) | 8 | 8,5 |
| Bewegung und Kamera | 7,5 | 8 |
| Übergänge | 7,5 | 8 |
| Abwechslung | 8,5 | 8,5 |
| **Gesamt** | **7,5** | **8** |

**Frei: ja, aus meiner Sicht,** sobald `aenderungen.diff` eingebaut ist: Gesamt 8, kein Muss offen. Die rechte Spalte ist mein Urteil über meine eigene Arbeit. Wer den Diff einbaut, sollte vor allem 5.53 und 5.39 → 5.40 selbst ansehen.

**Zwei Sätze:** Den Teil tragen die Verwandlungen (Namensschild wird Kennzeichen, Handtuch wird Treppenläufer, Regal wird Girlande, Fenster werden Klingelschilder, Klingelknopf wird Kuppel) und die Wand aus Türen, die golden aufgeht. Von der 8 hielten ihn vier Stellen am Gefühlshöhepunkt und davor ab: ein Handtuch, das mitten in der Geste gegen einen Stapel getauscht wird, zwei Übergänge, in denen das Bild kurz fast einfarbig ist, und eine Mutter, die bei „It's me.“ zu klein in der Ecke steht; schwächer gezeichnet als die Referenz sind der dunkle Flur in 5.52 und die Türmaserung in 5.42.

Warum die Noten so sind:
- **Bild zeigt den Satz:** Fast jede Zeile versteht man ohne Ton. Abzug für 5.53 (Mutter zu klein), 5.39 (die Hand ist erst 0,2 s oben, da geht die Kamera schon) und 5.30 (Brille und Handschuhe blau auf blau).
- **Stil:** Licht, Korn und Maßstab auf Höhe der Referenz. Abzug für den dunklen Flur (5.52), den eckigen Handschatten am Regal (5.47) und die Maserung, die nach Wasser aussieht (5.42).
- **Eigene Motive:** Jedes Bild gehört nur diesem Film. Abzug für das Preisschild SOLD in 5.34.
- **Bewegung und Kamera:** ruhig und mit Gewicht. Abzug für die späte Hand, für die Kamera, die in 5.53 zu früh stehen bleibt, und für SUBSCRIBE, das nur 1,1 s zu lesen war.
- **Übergänge:** sechs sehr gute, drei schwache (5.39 → 5.40, 5.44 → 5.45, 5.53 → 5.54), dazu der Tausch in 5.46.

### Motiv-Abgleich
Alle Bilder eigen, keins steht in einem anderen Film. Ein abgenutztes Ding war dabei:

| Zeile | Bild | steht schon bei | Muss: neu als |
|---|---|---|---|
| 5.34 | SOLD fällt als Preisschild an einer Schnur über den Schornstein | „Preisschild“ steht in `MOTIVE.md` unter „Abgenutzt“, und SAME PRICE in Station 2b ist im selben Film schon eins | Schild am Pfosten, das vor deinem Haus in den Boden gerammt wird (gebaut) |

Auf 6 gedeckelt habe ich die Note deshalb nicht: Das Bild selbst, dein Haus hinter Glas in seiner Brust mit KEEP, SELL und DELETE, gibt es nur hier.

### Die fünf schwächsten Szenen
So stand es in der Vorschau. Alle fünf sind in der Kopie ausgebessert, im selben Bildgedanken.

**1. 5.46 Das Handtuch · 1002,97 bis 1003,24**
Was stört: Deine Mutter faltet ein Handtuch mit Streifen links, und mitten in der Bewegung der Kamera liegt dort ein anderer Stapel mit Streifen rechts. Acht Bilder lang sieht man beide. Das ist die Geste, an der man sie später wiedererkennt.
Stattdessen: Ein einziges Tuch. Es liegt schon doppelt da, hat nach dem Falten vier Lagen und die Streifen rechts. Ein weicher Lichtrand von rechts macht daraus am selben Ort und in derselben Größe den Stapel aus 2.15.
Code: `lib/hands_cloth.mjs:87`, `lib/s5b_parts.mjs:1054`, `:1140`, `:1146`

**2. 5.53 “It's me.” · 1027,4 bis 1030,3**
Was stört: Die Mutter ist rund 290 px hoch und steht links unten. Ein Drittel des Bildes ist leere braune Wand, und seine Augen sind heller als sie. Ohne Ton schaut man auf ihn.
Stattdessen: Die Kamera geht so nah, dass seine Augen oben aus dem Bild sind und die kleine Tür in die Mitte kommt. Sie ist jetzt rund 435 px hoch, man erkennt den blauen Ärmel und das Handtuch, und “It's me.” steht groß auf seiner Brust über ihrer Tür.
Code: `lib/s5b_parts.mjs:1751`, `:1760`, `:1853`, `:1895`, `scenes/s5b.mjs:154`

**3. 5.39 → 5.40 Von der Kreuzung aufs Sofa · 985,79 bis 986,99**
Was stört: Alles versinkt in Blau, vier Bilder lang sieht man fast nur den Eimer, danach kommt die Sofaszene als Geist. Denselben Kniff gibt es gleich danach noch einmal (5.40 → 5.41).
Stattdessen: Er bleibt fest im Bild. Hinter ihm zieht die Nacht von links nach rechts vorbei, er setzt sich auf das Sofa, der Eimer kommt auf seinen Schoß, das Schild STEERED BY SAM fällt ab, dreht sich um und ist der Zettel FREE.
Code: `lib/s5b_parts.mjs:800`, `:632`, `:775`, `scenes/s5b.mjs:204`

**4. 5.44 → 5.45 Vom Telefon in die Küche · 998,71 bis 999,1**
Was stört: Ein Lichttrapez mit harter Kante wird zu einer glatten Goldfläche, dann liegt ein grauer Schleier über der Küche.
Stattdessen: Der Bildschirm des Telefons wird das Fenster deiner Küche. Das Licht ihres Hauses in den Bergen wächst und ist das goldene Glas, die Arbeitsplatte kommt mit allen vier Händen von unten ins Bild.
Code: `lib/s5b_parts.mjs:1015`, `:1020`, `:1065`, `:1070`, `scenes/s5b.mjs:207`

**5. 5.53 → 5.54 Eine Tür von vielen · 1031,04 bis 1031,47**
Was stört: Der Türpfosten schneidet die Mutter in vier Bildern weg, danach füllen nur Schulter und Arm des Roboters die Tür. Man weiß kurz nicht, was man sieht.
Stattdessen: Die Mutter bleibt bis zum Schluss zu sehen. Seine kleine Tür wächst, bis sie deine Haustür ist, deine Mutter geht hinein, du kommst heraus.
Code: `lib/s5b_parts.mjs:1842`, `:1952`, `scenes/s5b.mjs:213`

### Muss
Alle erledigt. Zeilennummern: meine Kopie, Ordner `films/126/code/`.

| | Zeile · Sekunde | Was war, was ist | Behoben in |
|---|---|---|---|
| M1 | 5.46 · 1002,97 bis 1003,24 | Tuch gegen Stapel getauscht, siehe Platz 1 | siehe Platz 1 |
| M2 | 5.53 · 1027,4 bis 1030,3 | Mutter zu klein, siehe Platz 2 | siehe Platz 2 |
| M3 | 5.39 → 5.40 · 985,79 bis 986,99 | fast einfarbig blau, siehe Platz 3 | siehe Platz 3 |
| M4 | 5.44 → 5.45 · 998,71 bis 999,1 | Goldfläche und grauer Schleier, siehe Platz 4 | siehe Platz 4 |
| M5 | 5.39 · 985,18 bis 985,79 | Die Hand ging so spät hoch, dass man „du hältst alles an“ kaum sah. Du kommst jetzt 0,2 s früher, die Hand ist ab 985,36 oben und steht, bevor die Kamera geht. | `scenes/s5b.mjs:79` |
| M6 | 5.34 · 974,5 bis 975,9 | Preisschild SOLD. Jetzt wird ein Schild am Pfosten vor deinem Haus in den Boden gerammt, es wackelt nach, im Haus geht das Licht aus. | `lib/s5b_parts.mjs:324` |
| M7 | 5.29 → 5.30 · 960,10 bis 960,30 | Der Roboter im Türspalt blendete als Geist aus (aus der Vermutungsliste, nicht in den Noten). Jetzt tritt er mit dem Regen hinter das Türblatt. Liegt vor dem Anfang von `nachher.mp4` und ist nur mit `CHUNKS=s5a,s5b` zu sehen, Vergleich in `ansicht/naht-vorher-nachher.jpg`. | `lib/s5b_parts.mjs:732` |

### Kann
Erledigt:
- **5.53 → 5.54:** siehe Platz 5.
- **5.58 · 1037,6 bis 1039,75:** SUBSCRIBE war 1,1 s zu lesen. Jetzt steht das Wort schon dunkel ins Messing graviert, wenn die Kamera ankommt, und der erste Lichtring aus dem Knopf zündet es an. Zu lesen sind es jetzt rund 2,1 s, der Druck und die Ringe sind unverändert (`lib/s5b_parts.mjs:2005`, `:2014`, `:2022`).
- **5.52 · 1022,65 bis 1026,15:** Der Flur war fast schwarz. Mit der Glocke wächst jetzt warmes Licht aus allen Ritzen deiner Tür, wie in 5.41: Da draußen ist jemand. Die mittlere Helligkeit steigt von 40 auf 54 (`lib/s5b_parts.mjs:924`, `:1861`, `scenes/s5b.mjs:151`).

Offen. Nichts davon braucht ein neues Bild, nichts hält die Freigabe auf. Das meiste steht in Runde 1 unter „Bleibt so“, darum habe ich es gelassen:
- **5.30 · 961 bis 966:** Brille und Handschuhe hängen blau vor blauen Beinen. Ein heller Rand vom Fenster her würde reichen.
- **5.40 · 987 bis 990, um 1112, 659:** zwei Schatten übereinander auf der Sofalehne, ein Rechteck und eine Ellipse.
- **5.41 · 990,4 bis 991,2:** Deine Tür mit dem Licht ringsum ist eins der schönsten Bilder und steht nur 0,5 bis 0,8 s. Der Satz lässt nicht mehr Zeit.
- **5.42 · 991,8 bis 993,4:** Die Maserung um den Spion wirkt wie Wasser, gerade Fasern wären besser.
- **5.43 · 994 bis 998:** Der Rauch beginnt rund 10 px über dem Schornstein.
- **5.45 · 1002,4 bis 1002,6:** Beim Loslassen sind die Finger 0,2 s halb durchsichtig. Das war schon so, 2.14 benutzt dieselbe Hand.
- **5.47 · 1010 bis 1011,5:** Der Schatten seiner linken Hand ist eckig, und der Unterarm läuft hinter der Wasserwaage etwas steif weiter.
- **5.48 · 1012,0 bis 1012,2:** Die Bücher sind auf dem Weg zu Wimpeln kurz blasse Rechtecke auf seiner Brust.
- **5.51 → 5.52 · 1022,24 bis 1022,37:** vier Bilder nur die Tür vor fast einfarbigem Dunkelblau, derselbe Kniff wie 5.40 → 5.41. Nach dem Umbau von 5.39 → 5.40 kommt er noch zweimal vor statt dreimal.
- **5.56 · um 1035,8:** Die Türblätter der Wand sind beim Öffnen kurz halb durchsichtig (`lib/doorwall.mjs`, gemeinsame Datei).

**Ein ganz neues Bild braucht dieser Teil nicht.**

### Bleibt so
Aus Runde 1, nicht angefasst:
- 5.30, 5.31: der Riese neben deinem Haus, du winzig vor seiner Zehe.
- 5.40: der Riese auf dem Sofa, FREE, der Hund. 5.41 bis 5.43: Tür, Spion, die Umrisse, die Berge werden.
- 5.46 → 5.47: das Handtuch wird der Treppenläufer. 5.49: die Klingeltafel bis in den Himmel. 5.50, 5.51: das Schild, die kleine Tür, der Spalt Licht.
- 5.54 bis 5.57: die Wand aus Türen. Neu ist dort nur das gravierte Wort auf der Klingelplatte, ab etwa 1037,4. 5.60: das Blatt mit ihm und dir. Das Endbild.

Aus dieser Runde dazu:
- 5.35: alle Menschen in ihm. 5.37 → 5.38: das Namensschild wird sein Kennzeichen.
- 5.47 → 5.48: das Regal wird die Girlande. 5.48 → 5.49: durchs Fenster zum Krankenhaus, dessen Fenster Klingelschilder werden.
- 5.58 → 5.59: die Messingkuppel, in der dein Zeichenzimmer aufgeht.

**Endbild gemessen** (1080p, 1046,4 bis 1060,9): In beiden Kästen (x 90 bis 700, y 140 bis 483 und y 520 bis 863) und im Abo-Kreis um (900, 640) weicht kein Feld um mehr als 1,5 von 255 ab, das ist nur das Korn. Alles dort ist leer und steht still. Ich habe nichts daran geändert, drei Einzelbilder (1047, 1053 und 1060) sind alt und neu Byte für Byte gleich.

### Selbst ausgebessert
Diff: `/tmp/claude-0/f126/kritik/s5b-r2/aenderungen.diff`, 3 Dateien. Er geht mit `patch -p3` im Ordner `code/` glatt auf den Stand im Repo, der für diese Dateien noch derselbe ist wie mein Ausgangsstand. Auf einer Probekopie ging er auch zusammen mit den offenen Diffs von s2b, s3, s4b und s5a ohne Konflikt auf.

| Datei | Was sich ändert |
|---|---|
| `scenes/s5b.mjs` | Zeiten für dich und die Hand in 5.39, Licht im Flur, Kamera in 5.53, die Übergänge 5.39 → 5.40, 5.44 → 5.45 und 5.53 → 5.54 |
| `lib/s5b_parts.mjs` | alles aus Muss und Kann. Neu: `leftOutside()` statt `onlyHisBucket()`, `screenIsWindow()`, `sheAlone()`, `engraved()`. `chainToThread()` wird von `lib/joins.mjs` gerufen, der Aufruf bleibt gleich |
| `lib/hands_cloth.mjs` (gemeinsam) | `towelFold()` hat neue Optionen: `plies`, `thickness`, `gap`, `puff`, `stripes`. Ohne sie wie bisher |

Gegenprobe für die gemeinsame Datei: acht Einzelbilder aus Station 2 (333,5 bis 345,0) sind alt und neu Byte für Byte gleich. `earlyLight()` hat eine neue Farbwahl, 5.41 sieht ohne sie Byte für Byte gleich aus.
`nachher.mp4`: 648 Bilder sind neu gerendert (974,33 bis 975,80 · 983,80 bis 987,17 · 998,37 bis 1004,03 · 1022,60 bis 1031,77 · 1037,10 bis 1038,87), der Rest stammt bildgenau aus der alten Vorschau. 67 Einzelbilder außerhalb dieser Strecken sind im neuen Code unverändert.
Der Höhepunkt in voller Größe zum Ansehen: `ansicht/hoehepunkt-1080p.mp4` (1022,0 bis 1032,5).

Nach dem Einbau Bild für Bild ansehen: 959,9 bis 960,5 (mit `CHUNKS=s5a,s5b`) · 974,4 bis 975,8 · 983,6 bis 987,1 · 998,5 bis 999,7 · 1001,8 bis 1004,0 · 1022,6 bis 1031,8 · 1037,2 bis 1038,9.
Rechenzeit in 1080p, 1022 bis 1032,5 am Stück gemessen: 446 statt 397 ms je Bild, höchstens 3,8 statt 3,7 GB. Nur `pruefen.mjs` braucht dort kurze Stücke: 1025 bis 1032,5 in einem Lauf brach die Schleuse bei 5,2 GB ab, mit 2,5 s je Stück geht es.

**Für die Haupt-Session:** Drei Übergänge weichen jetzt vom Plan ab. In `docs/MOTION.md` müsste stehen:
- 5.39 → 5.40: Er bleibt stehen, die Nacht zieht hinter ihm vorbei, er setzt sich, sein Schild dreht sich im Fallen um und ist der Zettel FREE.
- 5.44 → 5.45: Der Bildschirm wird das Fenster deiner Küche, das Licht ihres Hauses das goldene Glas.
- 5.53 → 5.54: Seine kleine Tür wächst zu deiner Haustür, deine Mutter geht hinein, du kommst heraus.

Im Eintrag von #126 in `films/MOTIVE.md` fehlen: Schild SOLD am Pfosten hinter Glas in seiner Brust, Schild, das sich im Fallen umdreht und FREE ist, Telefonbildschirm als Küchenfenster, kleine Brusttür, die zur Haustür wächst.

### Vermutungsliste
| Vermutung | Antwort |
|---|---|
| 5.29 → 5.30, Geist im Türspalt | Bestätigt (960,10 bis 960,30), behoben, siehe M7 |
| 5.40, zwei Schatten auf der Lehne | Bestätigt, offen, weil das Bild unter „Bleibt so“ steht |
| 5.42, Maserung wie Wasser | Bestätigt, offen aus demselben Grund |
| 5.49, der Faden zieht sich in fünf Bildern zurück | Gesehen, stört nicht. Der Blick ist da schon beim hellen Fenster |
| 5.56, Türblätter halb durchsichtig | Bestätigt, offen, gemeinsame Datei und im Lauf kaum zu sehen |
| 5.53, trifft „It's me.“? Erkennt man die Mutter? | Die Idee traf schon, aber sie war zu klein. Jetzt ja: blauer Ärmel, Handtuch und die zwei Klapse sind groß genug |
| Endbild leer und still? | Ja, gemessen |

### Neue Zeitpunkte für den Ton
`film/code/audio/sfx/s5b.json` gibt es noch nicht, angefasst habe ich nichts. Was hier nicht steht, passiert zur selben Zeit wie in der Vorschau. Die Liste aus Runde 1 gilt dafür weiter.

| Zeile | Was man sieht | Vorschau | jetzt |
|---|---|---|---|
| 5.29 → 5.30 | Der Roboter verschwindet aus dem Türspalt | blendet aus, 960,10 bis 960,30 | tritt hinter das Türblatt, 959,98 bis 960,27. Die Kette ist unverändert |
| 5.34 | **SOLD** | Anhänger fällt 974,51 bis 974,83 | Schild fällt ab 974,51, **der Pfosten schlägt bei 974,66 auf**, wackelt bis 975,0 |
| 5.34 | Im Haus geht das Licht aus | 974,56 bis 974,86 | 974,66 bis 974,94 |
| 5.39 | Du gehst auf die Kreuzung | 983,81 bis 985,33 | 983,61 bis 985,08 |
| 5.39 | Du hebst die Hand | 985,18 bis 985,56 | 985,00 bis 985,36. Die Autos stehen wie bisher ab 985,48 |
| 5.39 → 5.40 | Der Mittag wird Nacht | versinkt in Blau, 985,9 bis 986,65 | die Nacht zieht von links nach rechts vorbei, 986,2 bis 986,88 |
| 5.39 → 5.40 | Das Schild STEERED BY SAM fällt | gab es nicht | löst sich 986,28, dreht sich 986,53, **liegt 986,83 als FREE auf seinem Knie** |
| 5.39 → 5.40 | Er setzt sich auf das Sofa | gab es nicht | 986,33 bis **986,93** |
| 5.39 → 5.40 | Der Eimer kommt auf seinen Schoß | gab es nicht | 986,35 bis **986,90** |
| 5.44 → 5.45 | Das goldene Licht kommt | flutet 998,58 bis 999,08 | wächst im Bildschirm 998,62 bis 999,26 |
| 5.44 → 5.45 | Die Küche ist da | 998,83 bis 999,33 | die Arbeitsplatte kommt von unten, sichtbar ab 999,03, steht 999,56 |
| 5.46 | Der Stapel baut sich Lage für Lage auf | 1002,95 bis 1003,20 | entfällt. Das Tuch landet wie bisher 1002,30, die Klapse 1004,37 und 1004,95 |
| 5.52 | Licht in den Ritzen der Tür (braucht keinen eigenen Ton) | gab es nicht | 1022,65 bis 1024,9. Die Glocke schlägt wie bisher 1022,65 und 1023,11 |
| 5.53 | Die Kamera kommt vor ihrer Tür an | 1027,97 | 1028,32. Die kleine Tür, die Worte und die Klapse (1029,12 und 1029,70) sind unverändert |
| 5.53 → 5.54 | Er tritt zur Seite | 1030,95 bis 1031,6 | entfällt |
| 5.53 → 5.54 | Seine kleine Tür wächst zu deiner Haustür | gab es nicht | 1030,98 bis 1031,38 |
| 5.53 → 5.54 | Deine Mutter geht hinein | gab es nicht | 1031,23 bis 1031,50. Du kommst wie bisher 1031,10 bis 1031,70 heraus |
| 5.58 | SUBSCRIBE leuchtet auf | 1038,47 bis 1038,61 | 1038,47 bis 1038,57. Der Druck ist wie bisher bei 1038,42 |

### Satz für Satz
Urteil über die Vorschau, in Klammern, was sich geändert hat.

| Zeile | Satz | was das Bild ohne Ton sagt | Urteil |
|---|---|---|---|
| 5.30 | One day, there may really be nobody at the controls, only an artificial intelligence that's smarter than anyone you know. | Brille und Handschuhe hängen leer am Faden, Cyan steigt in dem Riesen hoch, er wächst über die Hügel. | trifft, Handschuhe schwach zu sehen |
| 5.31 | Ask anyway. | Du klopfst winzig an seine Zehe: WHO'S IN THERE? | stark |
| 5.32 | Somebody taught it. | Hinter Glas in seiner Wade stehen Reihen von Menschen und falten Tücher. | trifft |
| 5.33 | Somebody owns it. | Ein Namensband PROPERTY OF ____ wird an die Socke genäht. | trifft, witzig |
| 5.34 | Somebody decides what happens to everything it sees in your home. | Dein Haus hinter Glas in seiner Brust, ein fremder Finger drückt SELL, das Licht geht aus. | trifft (Preisschild ist jetzt ein Schild am Pfosten) |
| 5.35 | There is always somebody in there. | Er wird zu Glas und ist voller Menschen. | stark |
| 5.36 | Any company can build that answer in. | Ein Bausatz mit fünf Teilen, das fünfte ist die Antwort: MY NAME IS. | trifft, etwas voll |
| 5.37 | One in Tokyo did it with a pair of eyes. | Zwei Augen gehen an, der kleine Roboter daneben blinzelt mit. | trifft |
| 5.38 | Any government can make it the law. | Er steht auf der Kreuzung mit einem Kennzeichen auf der Brust: STEERED BY SAM. | sehr klar, schöner Weg hinein |
| 5.39 | Until they do, it's up to you. | Die Ampel geht aus, du hebst die Hand, alles hält. | trifft, war zu kurz (Hand kommt früher) |
| 5.40 | A home robot that nobody lets into a home is worth nothing. | Er sitzt auf dem Sperrmüll-Sofa am Bordstein, Zettel FREE, ein Hund geht vorbei. | stark (Weg dorthin ist neu) |
| 5.41 | And it's your door. | Deine Tür von innen, Licht in allen Ritzen, deine Hand am Holz. | stark, kurz |
| 5.42 | So who would you open it for? | Durch den Spion gehen Menschen als Umrisse vorbei. | trifft |
| 5.43 | Your mother, maybe, who lives too far away to drop by. | Die Umrisse werden Berge, weit hinten ein kleines Haus mit Licht. | sehr stark |
| 5.44 | On the phone, she can ask how you are. | Das Telefon ist eine verschlossene Tür, durch fünf Löcher fällt Licht: HOW ARE YOU? | trifft |
| 5.45 | In there, she could stand next to you again and fold a towel. | Seine Hand faltet neben deiner ein Tuch, im Fenster seines Arms steckt ihr blauer Ärmel. | sehr starke Idee (Weg dorthin ist neu) |
| 5.46 | When she's done, she gives the towel a little pat. | Zwei Klapse auf das gefaltete Tuch. | trifft, das Tuch wurde getauscht (jetzt ein einziges) |
| 5.47 | Your father, who can't climb your stairs anymore, and who'd have plenty to say about that shelf you put up. | Er steigt auf dem Handtuch die Treppe herauf, der Vater in der Brust, dann hält er die Wasserwaage an dein schiefes Regal und schüttelt den Kopf. | trifft, witzig |
| 5.48 | The one you love, stuck in a hospital bed on your birthday. | Party mit Hut und Girlande, ein Faden führt aus dem Fenster zu einem hellen Zimmer im Krankenhaus. | trifft |
| 5.49 | At first, it'll mostly be strangers who ring. | Eine Klingeltafel bis in den Himmel, fremde Finger drücken, nur ein Name: ALEX. | sehr stark |
| 5.50 | So don't ask what it can do. | Du ziehst das Schild WASHES, FOLDS, SCRUBS von seiner Brust. | trifft |
| 5.51 | Ask who it lets in. | Darunter ist die kleine Tür, sie geht einen Spalt auf, Licht fällt heraus. | trifft |
| 5.52 | Because that bell will ring again, and you'll ask your question. | Die Glocke schlägt, du legst die Hand an die Tür: WHO'S IN THERE? | trifft, war dunkel (Licht rund um die Tür) |
| 5.53 | And a voice you've known all your life will say, "It's me." | Die Tür geht golden auf, er kniet sich hin, in seiner Brust steht deine Mutter: “It's me.” | starke Idee, war zu klein (jetzt groß in der Mitte) |
| 5.54 | This channel has a question, too. | Deine Tür ist eine von vielen. | trifft (Weg dorthin ist neu) |
| 5.55 | Who will superintelligence let in? | Eine Welle von Klingeln läuft über die ganze Wand. | stark |
| 5.56 | The answer should be everybody. | Alle Türen gehen auf, die Wand wird golden. | sehr stark |
| 5.57 | Shall we find out how? | Die Kamera geht zu deiner Klingel, sein Finger und deiner kommen. | trifft |
| 5.58 | Subscribe. | Beide drücken, SUBSCRIBE leuchtet auf dem Messing. | sehr klar, war kurz (jetzt 2,1 s zu lesen) |
| 5.59 | Want to learn how films like this are made? | Durch den Klingelknopf hindurch: du am Zeichentisch in seiner Brust. | sehr stark |
| 5.60 | I will share my knowledge soon. | Du hältst uns das Blatt hin, darauf der Riese, in dem du sitzt. | trifft |
| 5.61 | The waitlist is in the pinned comment. | An seine offene Brusttür wird ein Zettel gepinnt: WAITLIST, PINNED COMMENT. 1,7 s ruhig zu lesen. | trifft |
| Endbild | (Musik) | Deine Tür steht offen, innen Licht und die Treppe, neben der Matte deine Stiefel und seine Ringelsocken. | ruhig, schön |
