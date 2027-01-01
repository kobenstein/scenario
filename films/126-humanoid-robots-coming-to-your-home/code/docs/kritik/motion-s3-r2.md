# Motion-Kritik · Film 126

## Teil 3, Runde 2

Geprüft: 8:05,2 bis 10:11,6 (Filmsekunde 485,23 bis 611,58), Zeilen 3.01 bis 3.48. Grundlage: Vorschau `/tmp/claude-0/f126/vorschau5/s3.mp4`, Bogen, alle Übergänge Bild für Bild, Einzelbilder in 1080p, ohne Ton.
Werkzeuge (Fassung, die mir vorlag): `pruefen.mjs` in 20 Stücken überall „Alles in Ordnung“, KURZ: 3.39 und 3.40 je 1,4 s, 3.43 0,8 s · `pruefen.py` keine Sprünge, keine Blitze, harte Schnitte 0, Bewegung Median 0,92 (Soll 0,8 bis 1,8), p90 6,41, Stillstand 1,2 %, Helligkeit 93 · `blitz.py` 304 Stellen, davon eine echt (546,60) · `plopp.py` 11, `zurueck.py` 61 Stellen, alle gewollt oder durchziehend.
Bearbeitet und benotet von `claude-opus-5-6`.
Die Noten standen am 31.12. um 23:22 Uhr UTC fest, bevor ich den Bericht der Runde 1, `motion-kritik.md` und die Vermutungsliste geöffnet habe. Sie gelten für die Fassung, die mir vorlag.

| | Note | meine Einschätzung nach dem Ausbessern |
|---|---|---|
| Bild zeigt den Satz | 8,5 | 8,5 |
| Stil: Licht, Schatten, Form, Maßstab, Tiefe (neben den Referenzbildern, ohne Blick auf das Motiv) | 8,5 | 8,5 |
| Eigene Motive (gegen `films/MOTIVE.md`, vor den Referenzbildern benotet) | 9 | 9 |
| Bewegung und Kamera | 8 | 8,5 |
| Übergänge | 7 | 8 (mit dem Zusatz 8,5) |
| Abwechslung | 8,5 | 8,5 |
| **Gesamt** | **7,5** | **8 (mit dem Zusatz 8,5)** |

Den Teil tragen Bilder, die auch ohne Ton sofort sitzen (Tafelläufer, Türenwand, 7.000 Sauger, Tresorrad, Holzfiguren, Hände voller Fremder, der Sturz in den Türspion), und die in Runde 1 neu gebauten Zeilen sagen jetzt, was der Satz sagt. Unter der 8 hielten ihn fünf Wege zwischen zwei Bildern, auf denen für eine halbe Sekunde zwei Räume übereinander lagen oder etwas herunterfiel, das nicht fallen soll; schwächer gezeichnet als die Referenz ist nur die leere Zimmerdecke in 3.40.

**Zwei Fassungen.** Vier Muss-Punkte liegen in Bildern, die Runde 1 unter „Bleibt so“ gestellt hat. Sie sind in der Hauptfassung unberührt, die Lösung liegt getrennt daneben:
- **Hauptfassung** `aenderungen.diff`: alles, was ich ohne Rückfrage ändern darf. Zu sehen in `nachher.mp4`.
- **Zusatz** `vorschlag-bleibt-so.diff`: die vier Muss-Punkte in gesperrten Bildern und die fehlende Hand in 3.14, fertig und geprüft, kommt auf die Hauptfassung obendrauf. Zu sehen in `nachher-mit-vorschlag.mp4` und im Vergleich `vergleich-zusatz.jpg`.

**Frei?** Nur mit Hauptfassung: nein, vier Muss-Punkte bleiben offen (M3, M4, M7, M8). Mit dem Zusatz: ja, kein Muss offen, Gesamt über 8. Ein ganz neues Bild braucht der Teil nicht.

### Motiv-Abgleich
Kein Treffer, alle Bilder eigen. Beinahe und warum es durchgeht: das Haus in seiner Brust (3.04 bis 3.07) ist das feste Zeichen dieses Films, der Zettel mit Nadel (3.21) die Handschrift des Kanals, die Faust vor der Tür (3.27) rettet, dass sie ins Leere klopft.

### Die fünf schwächsten Szenen
Zeilennummern gelten nach dem Einspielen: bei „erledigt“ für die Hauptfassung, bei „Zusatz“ mit beiden Diffs.

**1. 3.40 Seit mehr als zwanzig Jahren · 590,3 bis 592,1**
Was stört: Die Lampen fallen nacheinander quer durchs Bild nach unten (Kugel 590,4, Papier 590,9, Strahler 591,4), jede hängt nur rund 0,15 s, dazwischen ist die Decke leer. Ohne Ton heißt das: Etwas stürzt auf ihn herab. Nicht: Jahre vergehen.
Stattdessen (fertig im Zusatz): Nichts fällt. Die Lampe dreht sich einmal um ihr Kabel und ist von hinten die nächste, am selben Haken, im selben Schein: Kugel, Papierballon, Strahler, Scheibe.
Code: `lib/henry.mjs:332` `henryCeiling({ swap: 'turn' })` · `lib/s3_parts.mjs:1957` `sameCeiling` · `scenes/s3.mjs:289`

**2. 3.22 → 3.23 Vom Mondlicht in sein Zimmer · 538,5 bis 539,1**
Was stört: Auf dem Deckel des Saugers geht ein ovales Loch auf, darin eine halbe Ente und ein angeschnittener Teppich; am Ende liegt ein Oval mit Controller quer über dem Sofa.
Stattdessen (fertig im Zusatz): Der Sauger bleibt die ganze Zeit stehen, wo er ist. Der Mond geht aus, im Dunkeln fährt die Kamera zurück, eine Lampe geht an, es ist ein fremdes Zimmer, und die Ente landet auf dem Deckel.
Code: `lib/s3_parts.mjs:2597` `sameVacuum` · `scenes/s3.mjs:226`

**3. 3.29 → 3.30 Von der Tür zum Tresor · 557,06 bis 557,90**
Was stört: Die Sterne kommen aus der Faust statt aus dem Lichtrand. Dann wächst das Tresorrad halb durchsichtig über Hand und Tür, die Schrift angeschnitten, zwei Bilder übereinander.
Stattdessen (erledigt): Der Lichtrand um die zugefallene Tür zerspringt in zwölf Stücke, jedes wird ein Stern und fliegt an seinen Platz. Von rechts schiebt sich eine Stahltür davor und steht, wenn der letzte Stern sitzt.
Code: `lib/s3_parts.mjs:2628` `starsBurst`, `:2623` `RIM`, `:1347` `oneDoor({ rim })` · `scenes/s3.mjs:235`

**4. 3.21 → 3.22 Von der Werkstatt unter das Sofa · 535,2 bis 536,4**
Was stört: Der Lichtkeil passt nicht zur Lampe, steht 0,4 s allein im Schwarzen und liegt dann über dem Sofa: ein Doppelbild.
Stattdessen (erledigt): Die Werkstatt geht aus, nur das Licht unter genau dieser Lampe bleibt. Es wird kalt, wandert über den Boden, bekommt das Fensterkreuz und ist der Mondstreifen, während das Sofa darum herum auftaucht.
Code: `lib/s3_parts.mjs:2554` `lampToMoon`, `:971` `lightOnTheFloor`, `:984` `quietVacuum` · `scenes/s3.mjs:213`

**5. 3.33 → 3.34 In die Luft · 568,43 bis 569,1**
Was stört: 0,3 s lang nur eine leere Kachel, dann kommt von oben der nächste Fußboden vor der alten Wand herunter.
Stattdessen (erledigt): Die Kamera fährt den Füßen nach die Wand hinauf, am Fenstersims vorbei, und hält mit dir in der Luft. Erst dann weicht sie zurück, bis der Boden unter dir liegt.
Code: `lib/s3_parts.mjs:2477` `upAfterYou` · `scenes/s3.mjs:263`

### Muss
1. **M1** 3.24 → 3.25, 546,60: Für genau ein Bild verschwinden das Lichterfeld und die Zahl. Ursache: ein Farbverlauf ohne Länge füllt alles. **Erledigt**, `lib/s3_parts.mjs:2596` `lightsOpen`.
2. **M5** 3.29 → 3.30: siehe oben. **Erledigt.**
3. **M6** 3.21 → 3.22: siehe oben. **Erledigt.**
4. **M9** 3.01 bis 3.03, 486,9 bis 498,3: Beide Passantinnen gleiten mit eingefrorenen Beinen durchs Bild. Erst beim Ausbessern gesehen, nach den Noten. **Erledigt**, `lib/s3_parts.mjs:291` `passer`: gleicher Weg, gleiche Zeit, jetzt gehen sie. Die Szene steht unter „Bleibt so“; ich habe nur den Zeichenfehler behoben.
5. **M3** 3.38, 586,95 bis 587,46: Die Quelle HENRY EVANS · IEEE SPECTRUM ist nur 0,5 s frei zu lesen (Regel 0,8 s), vorher steht die Tafel leer. **Fertig im Zusatz:** Sie steht darauf, sobald die Tafel hochkommt (583,7), und ist 3,7 s frei. `scenes/s3.mjs:113`.
6. **M4** 3.26, 552,1 bis 553,1: COUNTRIES endet 35 px vor dem rechten Rand (Regel 54). **Fertig im Zusatz:** Block 26 px weiter links. `lib/s3_parts.mjs:1346`.
7. **M7** 3.22 → 3.23: siehe oben. **Fertig im Zusatz.**
8. **M8** 3.40: siehe oben. **Fertig im Zusatz.**

M2 (gelber Ärmel am Finger auf SUBSCRIBE, während du gelb in der Tür stehst, 527,9 bis 529,3) hatte ich als Muss notiert und nach dem Bericht der Runde 1 zu Kann gemacht: Der Finger gehört dem Zuschauer, Gelb heißt „du“.

### Kann
Erledigt (Hauptfassung):
- 3.16, 524,67 bis 525,33: Der Riese löst sich nicht mehr halb durchsichtig auf. Er bleibt fest, sein Licht kommt von hinten, er wird Licht und schmal wie die offene Tür (`ringerInLight`, `lib/s3_parts.mjs:785`).
- 3.19 bis 3.20, 529,23 bis 531,70: Seine Hand auf dem Bauch war nur ein Umriss, jetzt hat sie Licht und Schatten (`backstage`, `:943`).
- 3.35, 571,67 bis 575,03: etwas Morgenlicht auf den Kacheln hinter seinem Kopf. Am Ende geht das Licht wirklich aus, statt dass Nebel über dem Bild liegt (`heHangs`, `:1833`, im Übergang davor `outlineGrows`, `:2688`).
- 3.47, 607,20 bis 607,90: Der dunkle Halbmond unter dem Visier las sich als Grinsen. Weg (`nightGiant`, `:2302`, `lib/robot_parts.mjs:206`).

Fertig im Zusatz:
- 3.14, 518,90 bis 525,33: Sein rechter Unterarm endete als Stumpf, an der Klingel war keine Hand. Jetzt liegt der Finger auf dem Knopf, der Knopf ist zu sehen. Stand, Größe und Zeit unverändert (`ringer`, `lib/s3_parts.mjs:777`).
- 3.38: Die Tafel klebte am rechten Bildrand, jetzt 65 px Luft (`:2075`).

Offen, alles klein, alles in gesperrten Bildern, kein neues Bild nötig:
- 3.16, 522,6 bis 526,6: Rechts vom Ende der Wand (x ab 1545) ist der Himmel leer, ein Fünftel des Bildes. Vorschlag: Die Sonne steht halb hinter dem Ende der Wand, Mitte (1545, 560), Scheibe 90 px, `#fff1c4` nach `#ffc45c`, Schein 500 px. Sie steigt auf „good day“ (525,1 bis 525,8) um 60 px. Am einfachsten als neue Option `sun` 0 bis 1 von `endlessWall`, gleich nach den beiden Himmeln (`lib/doorwall.mjs:163`), Standard 0, weil 5b die Wand auch benutzt.
- 3.18, 527,23 bis 527,46: Das Schild SUBSCRIBE ist in sieben Bildern da, 0,7 s vor dem Wort. Ruhiger: `grow` von 0,45 s auf 0,7 s strecken (`scenes/s3.mjs`, `theWall`, Aufruf von `subscribe`).
- 3.31: Das Brett der Tafel AMERICA beginnt 7 px vom linken Rand, 40 px nach rechts täten gut. Die Schrift liegt innerhalb der 54 px.
- 3.30, 3.31: EUROPE · LOCKED BY LAW und AMERICA · DEPENDS ON YOUR STATE stehen ganz da, bevor sie gesprochen sind.
- 3.13 → 3.14, 518,23 bis 518,30: drei Bilder fast reines Blau, mitten im Holz der Tür. Geht durch.
- 3.39 und 3.40 stehen 1,4 s, 3.43 nur 0,8 s. Das gibt der Ton vor.

Zur Vermutungsliste: 3.08, 3.36, 3.37, 3.39, 3.41 und 3.47 sagen jetzt ohne Ton, was der Satz sagt. Henrys Brille passt zu ihm, er wirkt ruhig und würdig, sein Körper bewegt sich nirgends. Die Handschatten kommen weich, die Brusttür (599,0) geht ohne hartes Einblenden auf. Die Frau mit dem Sonnenhut im Novemberregen (493,4) ist ein Witz und bleibt. Wenig Bewegung bei 566 bis 575 s und 584 bis 593 s ist gewollte Stille.

### Bleibt so
3.01 bis 3.08 · 3.10 bis 3.12 · 3.15 · 3.19 bis 3.21 · 3.23 bis 3.25 · 3.27 bis 3.29 · 3.30 → 3.31 → 3.32 · 3.34 bis 3.39 · 3.41 bis 3.48. Dazu alles, was Runde 1 dort nennt, bis auf die Punkte im Zusatz.
Die besten Wege: 3.47 → 3.48 (das gespiegelte Fenster wird der Türspion), 3.43 → 3.44, 3.31 → 3.32, 3.36 → 3.37, 3.03 → 3.04, 3.07 → 3.08.

**Abo-Aufruf (518 bis 535 s):** SUBSCRIBE und WAITLIST · PINNED COMMENT sind gut lesbar und bleiben Dinge dieser Welt. **Werbepausen:** Das erste Bild holt zurück (die Tafel steht, wo eben die helle Tür war), das letzte fragt (dunkler Spion, die Hand vor der Klinke). Beide Nähte sind unverändert.

### Selbst ausgebessert
In Bildern, die Runde 1 unter „Bleibt so“ führt, habe ich in der Hauptfassung nur zwei Zeichenfehler behoben, Ausschnitt und Zeit sind gleich: die Beine der Passantinnen (3.01 bis 3.03) und den fehlenden Schatten auf seinen Händen, den man auch in 3.20 sieht. Der Riese im Licht (3.16) und die dunkle Hälfte (3.35) standen dort als offene kleine Punkte.

Einspielen im Film-Ordner unter `code/`: `patch -p1 < aenderungen.diff`, dann, wenn gewollt, `patch -p1 < vorschlag-bleibt-so.diff`. Beides an einer frischen Kopie geprobt, passt ohne Verschiebung. `audio/sfx/s3.json` ist unberührt.

Gemeinsame Dateien:
- `lib/robot_parts.mjs`, `lib/robot_giant.mjs` (Hauptfassung): neue Option `throat` (0 bis 1, Standard 1) blendet den Halsschatten aus. Pixel für Pixel gleich mit den alten Aufrufen (11 Haltungen).
- `lib/henry.mjs` (nur Zusatz): `henryCeiling({ swap, turned })`, Standard wie bisher, Pixel für Pixel gleich (6 Probebilder).
- `gaze`, `into`, `SHAPES`, `rain`, `youInside` aus `lib/s3_parts.mjs`, die 5a und 5b benutzen, sind unverändert. `lib/doorwall.mjs` ist nicht angefasst.

Nach dem Einbau Bild für Bild ansehen:
- Hauptfassung: 486,93 bis 498,27 · 524,67 bis 525,33 · 529,23 bis 531,70 · 535,20 bis 536,40 · 546,60 · 557,03 bis 558,23 · 568,40 bis 569,40 · 571,67 bis 575,03 · 607,20 bis 607,90
- Zusatz: 518,90 bis 525,33 · 538,10 bis 539,27 · 552,07 bis 553,27 · 583,47 bis 587,83 · 590,37 bis 592,10

Werkzeuge danach: `pruefen.mjs` über alle geänderten Stellen beider Fassungen „Alles in Ordnung“ (KURZ wie vorher) · `pruefen.py` harte Schnitte 0, Bewegung Median 0,90, p90 6,44, Stillstand 1,3 %, Helligkeit 93 · `plopp.py` 7 Stellen, alle alt und gewollt. Mit Zusatz: Median 0,89, p90 6,47, Stillstand 1,1 %, `plopp.py` eine Stelle mehr, die Lampe, die sich dreht (591,07). `blitz.py`, `zurueck.py`: alle neuen Stellen angesehen, es sind die Kante der Stahltür, die Fahrt nach oben, die fallende Ente.
**Zwei SPRUNG-Meldungen von `pruefen.py` sind neu und falscher Alarm:** 574,63 (x 595, y 895) und 574,93 (x 375, y 215). Dort deckt der steigende Deckenberg einen hellen Tropfen und den Bürstenstiel zu. Vorher lag Nebel darüber, deshalb fiel es dem Werkzeug nicht auf.

`nachher.mp4`: 3790 Bilder, davon 760 neu, der Rest aus der Vorschau. `nachher-mit-vorschlag.mp4`: 1242 neu. Bogen: `nachher-bogen15.jpg`. Alt gegen neu: `vergleich-haupt.jpg`, `vergleich-zusatz.jpg`.

### Neue Zeitpunkte für den Ton
Keines der 21 Geräusche in `s3.json` muss verschoben werden. Zeitlich unverändert sind: Klingel (519,46), alle Klingeln und Türen in 3.15 und 3.16, der Riese, der dort im Licht verschwindet (524,7 bis 525,3), Zuschlagen (556,42), Klopfen (556,67 und 556,99), Riegel (559,3), in der Hauptfassung alles ab 569,4.

| Zeile | Ereignis | alt | neu |
|---|---|---|---|
| 3.01, 3.02 | Schritte der Frau mit Sonnenhut, rund 2,4 je Sekunde | keine, sie glitt | 486,9 bis 494,0 |
| 3.03 | Schritte der Frau mit Schirm, rund 1,8 je Sekunde | keine, sie glitt | 493,2 bis 498,3 |
| 3.21 → 3.22 | Licht der Werkstatt ist aus | 535,60 | 535,57 |
| 3.21 → 3.22 | Zimmer mit Sofa zu sehen | 536,05 | 535,70 |
| 3.21 → 3.22 | Mondstreifen liegt an seinem Platz | 536,35 | 536,20 |
| 3.29 → 3.30 | Sterne lösen sich | 557,07 aus der Faust | 557,05 bis 557,10 aus dem Lichtrand |
| 3.29 → 3.30 | Faust sinkt | sie stand | 557,15 bis 557,80 |
| 3.29 → 3.30 | Stahltür schiebt sich davor und steht | Rad wuchs 557,50 bis 557,97 | Start 557,26, Anschlag 557,88 |
| 3.29 → 3.30 | Sterne leuchten einmal auf | nicht da | 557,88 bis 558,00 |
| 3.33 → 3.34 | Kamera fährt den Füßen nach | 568,54 | 568,37 |
| 3.33 → 3.34 | Du ganz im Bild, dann Stillstand | 569,20 und 569,44 | 568,80 und 569,34 |
| **nur mit Zusatz** | | | |
| 3.22 → 3.23 | Mond geht aus | nicht da | 538,10 bis 538,40 |
| 3.22 → 3.23 | Lampe geht an | nicht da | 538,55 bis 538,95 |
| 3.22 → 3.23 | Ente landet auf dem Deckel | nicht da | 539,03 |
| 3.38 | Quelle steht auf der Tafel | 586,50 | 583,70 |
| 3.40 | Lampen wechseln | fallen 590,40 · 590,93 · 591,36 | drehen sich 590,65 · 591,09 · 591,44 |

Wer dort etwas hören will: ein dumpfer Anschlag bei 557,88, ein Gummiplopp bei 539,03.

### Satz für Satz
Urteil über die Fassung, die mir vorlag; „jetzt“ heißt: Hauptfassung, „Zusatz“ heißt: mit `vorschlag-bleibt-so.diff`.

| Zeile | Satz | was das Bild ohne Ton sagt | Urteil |
|---|---|---|---|
| 3.01 | Last summer, the cleaning service in San Francisco had a policy that said it doesn't sell your data. | Ein Riese als Tafelläufer in sonniger Straße: DOESN'T SELL YOUR DATA, AS REPORTED | stark; Passantin glitt, jetzt geht sie |
| 3.02 | By late November, that had turned around. | Es wird grau und nass, er dreht sich um | klar |
| 3.03 | Now the company "may also sell or license" it. | Hinten steht das Gegenteil, Wort für Wort, mit Datum | stark |
| 3.04 | The robot goes home, and a piece of your home may go with it. | Er steht im Abendrot zwischen kleinen Häusern, in seiner offenen Brust leuchtet ein Zuhause | stark |
| 3.05 | The stairs. | Eine Treppe, bildfüllend | klar |
| 3.06 | The dog. | Der Hund wedelt | klar |
| 3.07 | The pills on the counter. | Die Pillendose ist das hellste Ding | klar |
| 3.08 | You can always send it away. | Dein Arm zeigt ihm die Tür | klar |
| 3.09 | But that only stops the next picture. | Ein Bild klemmt im Schlitz, draußen liegt die ganze Spur | stark |
| 3.10 | What happens to the rest is in the part you scrolled past. | Eine Hand zieht endlosen Text aus dem Telefon wie ein Handtuch | stark |
| 3.11 | Next time, read that part first. | Sie hält an, ein Absatz wird warm | klar |
| 3.12 | Then open the door. | Kette ab, Klinke, Licht im Spalt | klar |
| 3.13 | Or don't. | Alles rückwärts, Kette wieder vor | klar, witzig |
| 3.14 | Humanoid robots ring one doorbell at a time. | Ein Riese an einer Klingel, sonst nur Türen | klar, aber ohne Hand; Zusatz: der Finger liegt auf dem Knopf |
| 3.15 | Superintelligence will ring them all. | Alle Klingeln leuchten bis zum Horizont | stark |
| 3.16 | This channel wants that to be a good day behind every door. | Alle Türen gehen auf, die Wand wird golden | stark, rechts leerer Himmel |
| 3.17 | Are you in? | Du trittst in deine Tür und winkst | klar |
| 3.18 | Subscribe. | Ein Finger drückt SUBSCRIBE | klar |
| 3.19 | Want to learn how films like this are made? | Die Wand ist Kulisse, er sitzt im Klappstuhl, du mit dem Drehbuch davor | stark |
| 3.20 | I will share my knowledge soon. | Die Lampe schwenkt auf die Werkbank mit Socken, Klingel und Modell | klar |
| 3.21 | The waitlist is in the pinned comment. | WAITLIST · PINNED COMMENT wird angepinnt | klar |
| 3.22 | Well, at least there's nobody in the vacuum. | Ein Sauger gleitet still unter dem Sofa hervor ins Mondlicht | stark; der Weg hinein war ein Doppelbild, jetzt sauber |
| 3.23 | One man hooked his up to a PlayStation controller, because he wanted to steer it himself. | Controller riesig vorn, der Sauger mit Ente gehorcht | stark, der Weg hinein ist ein Loch im Deckel; Zusatz: derselbe Sauger, anderes Zimmer |
| 3.24 | And suddenly he could reach about seven thousand others. | Tausende Lichter drehen mit, ≈ 7,000 | stark |
| 3.25 | Strangers' vacuums, in strangers' homes, with the cameras and the microphones live. | Fremde aus Licht stehen in seinem Zimmer, LIVE über jedem | stark; ein Aussetzer bei 546,60, jetzt weg |
| 3.26 | In twenty-four countries. | 24 Böden von oben, 24 COUNTRIES | klar, zu nah am Rand; Zusatz: mit Rand |
| 3.27 | He hadn't broken in. | Eine Faust vor einer heilen Tür | klar |
| 3.28 | The door was just open. | Sie klopft ins Leere, Blätter wehen | stark |
| 3.29 | It's been shut since. | Die Tür knallt zu, die Faust trifft Holz | klar |
| 3.30 | In Europe, a device like that has to be locked by law. | Zwölf Sterne am Tresor rasten ein | stark; der Weg hinein war wirr, jetzt zerspringt der Lichtrand in Sterne |
| 3.31 | In America, that depends on your state. | Genau auf der STATE LINE springt das Schloss auf | stark |
| 3.32 | But no law can do anything about gravity. | Ein Tropfen wird schwer und fällt, wir mit | stark |
| 3.33 | One wet tile, and your feet go out from under you. | Ein Fuß rutscht auf einer spiegelnden Kachel weg | stark |
| 3.34 | For half a second, you're in the air. | Alles steht, du waagrecht in der Luft | stark; der Weg dorthin war leer, jetzt fährt die Kamera mit |
| 3.35 | A robot on two legs can have that half second, too. | Dieselbe Haltung, riesig | stark; links jetzt etwas heller |
| 3.36 | And Henry Evans worries about who's underneath. | Vom Kissen aus: Er ragt über das Fußende, im Visier spiegelt sich das Bett | stark |
| 3.37 | Press the emergency stop on a robot with wheels, and it freezes. | Die Holzfigur rollt, ein Daumen drückt STOP, sie steht | klar |
| 3.38 | Press it on one that walks, he says, and it "collapses on anything under it, including the patient." | Die mit den Beinen fällt in sich zusammen auf das Bettchen, Zitat daneben | stark; die Quelle ist zu kurz zu lesen, Zusatz: von Anfang an |
| 3.39 | Henry would be that patient. | Sein Schatten stürzt über die Bettdecke auf uns zu | stark |
| 3.40 | He's been paralyzed for more than twenty years. | Lampen fallen von einer Zimmerdecke | falsch; Zusatz: dieselbe Decke, und die Lampe ist jedes Mal eine andere |
| 3.41 | He can't step aside. | Hocker, Tisch und Hausschuhe rutschen weg, er bleibt | klar, würdig |
| 3.42 | The robot he uses at home has wheels. | Eine Stange auf Rädern reicht ihm ein Glas | stark, lieb |
| 3.43 | The legs can wait. | Zwei Beine im Schirmständer | stark, kurz |
| 3.44 | So there may be a stranger at the controls. | Riese vor deinem Haus, in seiner Brust steuert jemand | stark |
| 3.45 | There are strangers in the hands. | Beide Hände füllen sich mit Menschen | stark |
| 3.46 | On a bad day, there's one behind the eyes. | Ein Umriss hinter dem Visier beugt sich vor | stark |
| 3.47 | And if the thing falls, it falls on you. | Er kippt, im Visier wachsen dein Haus und du | stark; der Halsschatten grinste, jetzt weg |
| 3.48 | Why on earth would you open the door? | Dunkle Diele, Kette, die Hand zögert vor der Klinke | stark |
