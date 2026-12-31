# Motion-Kritik · Film 126

## 1a (1.01 bis 1.34), Runde 2

Kritiker: Opus 5.6 (`claude-opus-5-6`), frischer Kontext, an diesem Teil nichts gebaut.
Geprüft: 1:01.6 bis 2:31.08, Zeilen 1.01 bis 1.34. Grundlage: Vorschau `vorschau4/s1a.mp4` (960×540, ohne Ton), der ganze Bogen, alle Übergänge Bild für Bild, dazu Standbilder in 1080p.
Werkzeuge vorher: `pruefen.mjs` 2 Funde (SCHRIFT 1:12.00, HOME und ROBOT am Bildrand abgeschnitten), Tempo 3,2 bis 7,0 s je Bild · `pruefen.py` 13 SPRUNG (alle angesehen, alle harmlos), 0 Blitze, 0 harte Schnitte, Bewegung 0,93, Stillstand 1,83 %.

| | Note vor dem Ausbessern | Einschätzung danach |
|---|---|---|
| Bild zeigt den Satz | 8,5 | 8,5 |
| Stil: Licht, Schatten, Form, Maßstab, Tiefe | 8 | 8,5 |
| Eigene Motive | 9 | 9 |
| Bewegung und Kamera | 8 | 8,5 |
| Übergänge | 8 | 8,5 |
| Abwechslung | 8,5 | 8,5 |
| **Gesamt** | **7,5** | **8** |

Es tragen die Bilder mit einer eigenen Idee und klarem Maßstab: HUMAN INSIDE, das Wärmebild, der Blick aus der Schüssel, “fond gratitude” im blanken Stein, die fünf im Lichtkegel, die Riesensocken und die Papierkette. Von der 8 hielten drei sichtbare Fehler ab (gekappte Schrift, Waschbecken so hoch wie der Roboter, ein durchscheinender Mensch); schwächer gezeichnet als die Referenz waren 1.17/1.18 (kein gerichtetes Licht), 1.04 (Scheinwerfer als grauer Rauschkeil) und 1.27 (große leere Flächen).

**Frei: ja.** Kein Muss offen, kein Fund der Werkzeuge offen. Die Noten danach sind meine eigene Einschätzung, von außen hat die neue Fassung noch niemand gesehen.

**Versteht man ohne Ton, dass im Roboter ein Mensch steckt?** Ja, nach vier Sekunden (1.02: Tür in der Brust, HUMAN INSIDE, ein Mensch im Gold), und es kommt fünfmal wieder (1.19, 1.22, 1.23, 1.33, 1.34).
**Versteht man ohne Ton, dass es Geld kostet, ihn zu bekommen?** In der alten Fassung nein. Auch der Sprecher sagt es in 1.01 bis 1.34 nicht: Der erste Preis für den Roboter fällt erst in 2.43 (6:47.9, “up to fifty dollars an hour each”), das erste Geld überhaupt in 2.09 (5:03.5, ein Stundenlohn fürs Filmen). Ich habe die kleinste ehrliche Andeutung eingebaut: Unter HOME ROBOT gehen in 1.04 vier Lampen in Form eines Dollarzeichens an, wie die Preisklasse in einem Reiseführer. Keine Zahl, kein Preisschild. Vier Zeichen lesen sich als „teuer“: Das passt zum Kaufpreis in 2.46 (zwanzigtausend Dollar), nicht zum Putzdienst, der laut 2.45 etwa so viel kostet wie zwei Menschen ohne Roboter. Weil das Schild ein Gerät zum Kaufen zeigt, würde ich sie lassen. Wem das zu viel ist: in `scenes/s1a.mjs:79` das Stück `price: …` löschen, der Rest bleibt gleich.
**Verspricht jedes Bild etwas Neues?** Ja. Sechzehn Orte in 89 Sekunden, fünf verschiedene Kameras im selben Bad.

### Motiv-Abgleich
Alle Bilder eigen. Nächste Nachbarn: #117 (blaue Riesenfigur mit goldenem Knopf in der Brust; bei uns eine Tür mit Leiter und Mensch) und #123 (hohe goldene Tür in blauer Wand; unsere ist klein und sitzt in einer Brust). Abgenutzte Dinge: keines.

### Die fünf schwächsten Szenen
Zeitangaben und Fehler aus der alten Fassung, Codezeilen aus der neuen.

**1. 1.04/1.05 Die Vorführung · 1:10.0 bis 1:13.6**
Was stört: Bei der Fahrt auf das Schild bleibt von HOME ROBOT links nur ME / BOT stehen (1:12.4 bis 1:13.6). Der Scheinwerfer ist ein grauer Rauschkeil, ein Seil hängt frei in der Luft.
Stattdessen: Die Buchstaben sind gelesen und werden vor der Fahrt in den Schnürboden gezogen; der Kegel ist Licht auf dem Vorhang, oben gold, nach unten blau. **Erledigt.**
Code: `lib/s1a_parts.mjs:532` und `:547`, `scenes/s1a.mjs:73`

**2. 1.13/1.14 Der Kopf fällt zum dritten Mal · 1:35.7 bis 1:39.2**
Was stört: Das Waschbecken hinten ist so hoch wie der Roboter, damit schrumpft er zum Kind.
Stattdessen: Es reicht ihm bis zum Ellbogen und steht am rechten Rand, damit der weiße Stiel davor frei liegt. **Erledigt.**
Code: `lib/s1a_parts.mjs:1056`

**3. 1.22 → 1.23 Der Kegel geht aus · 2:03.63 bis 2:03.83**
Was stört: Die Person in der Mitte wird durchsichtig, ihre Glieder scheinen übereinander.
Stattdessen: Sie wird als Ganzes dunkel und bleibt als Umriss stehen. **Erledigt.**
Code: `lib/s1a_parts.mjs:1659`

**4. 1.08 → 1.09 und 1.10 → 1.11 Zwei Übergänge im Bad · 1:23.87 und 1:30.5**
Was stört: Im breiten gelben Schleier steht der Roboter fünf Bilder lang als Gespenst. Die Kreisblende rutscht neben den Bürstenkopf, aus dem sie kommen soll.
Stattdessen: ein schmales, dichtes Lichtband, der Roboter bleibt fest bis zur Kante; der Kreis geht genau auf dem schief sitzenden Kopf auf. **Erledigt.**
Code: `lib/s1a_parts.mjs:2396`, `scenes/s1a.mjs:407` und `:414`

**5. 1.27 Somebody washes the socks · 2:12.9 bis 2:14.7**
Was stört: Unter dem Wagen liegen große leere blaue Bänder, am unteren Rand steht eine weiße Linie, und der Satz sagt „somebody“, aber man sieht niemanden.
Stattdessen: Linie weg, Seifenblasen steigen aus der Trommel (**erledigt**). Der Mensch fehlt weiter, siehe „Kann, offen“.
Code: `lib/s1a_parts.mjs:1809`, `:1949`, `scenes/s1a.mjs:352`

### Muss
- [x] 1.05: HOME ROBOT am linken Rand gekappt (Fund von `pruefen.mjs`).
- [x] 1.13/1.14: Maßstab des Waschbeckens.
- [x] 1.22 → 1.23: durchscheinender Mensch.

### Kann
Erledigt:
- 1.05 → 1.06: Die drei Balken standen neun Bilder lang still wie eine Flagge. Jetzt gehen sie nacheinander auf und zu.
- 1.09: Der nackte Stiel sprang bei 1:27.90 in einem einzigen Bild um rund 50 px. Jetzt hebt er sich weich. `pruefen.mjs` und `pruefen.py` melden so etwas nicht, `einmal.py` schon.
- 1.17/1.18: Vier Fensterscheiben Licht auf der Wand neben der Maschine. In 1.19 löscht das warme Licht sie Kachel für Kachel.
- 1.21: Das Mosaik saß links nur 35 px vom Rand, jetzt 60.
- 1.26 → 1.27: TEXTS sinkt weg, bevor die Kamera es anschneidet.
- 1.32: Zwei kleine Schritte zur Seite, du schaust zu ihm hoch, Staub im Tageslicht. Vorher rund 1,6 s fast ohne Bewegung.
- 1.04: die vier Dollar-Lampen (siehe oben).

Offen, braucht ein neues Bild:
- **1.27, der Mensch an der Trommel.** Gleicher Blick wie jetzt, flach von der Seite auf das Hinterrad (Trommel im Bild bei x 1257, y 449, Ring rund 310 px Radius). Von rechts unten kommt groß eine einzelne Hand mit Unterarm ins Bild, die Hand etwa zwei Drittel so breit wie der Ring. Ärmel in hellem Blaugrau, wie die Papierfigur mit der Socke in 1.34, damit man sie dort wiedererkennt; nie gelb (das bist du), nie orange (die steuern), nie grün (die Helferin).
  - „somebody“ (2:12.6 bis 2:13.0): Die Hand kommt herein, zwischen Daumen und Zeigefinger hängt eine blau-weiß geringelte Socke. Die Trommel steht noch, ihre runde Glastür ist nach links aufgeklappt.
  - „washes“ (2:13.10): Sie wirft die Socke hinein und drückt die Glastür zu.
  - „socks“ (2:13.65): Die Trommel läuft an, die Hand liegt noch flach am Ring; ab hier die Seifenblasen.
  - Licht nur aus der Trommel: goldene Kante an Fingern und Ärmel, der Rest nachtblau. Riesig sind Trommel und Hand, LAUNDRY bleibt klein auf dem Wagen.
  - Bausteine: `hand` aus `lib/hands.mjs` (Griff wie in 1.26), `sock` aus `lib/things.mjs`. Der Weg in 1.28 (ab 2:14.7) bleibt, wie er ist: Die Hand muss vorher wieder draußen sein.

### Bleibt so
1.02/1.03 HUMAN INSIDE · 1.03 → 1.04 Fahrt in den Prospekt · 1.06 Wärmebild · 1.10 Stochern · 1.11 Blick aus der Schüssel · 1.13 Bürstenkopf am Boden · 1.16 Wischen und “fond gratitude” · 1.18/1.19 Schaumfigur wird Mensch · 1.20 HUMAN FOOTPRINTS: 0 · 1.21 Mosaik und Badegäste · 1.22 Lichtkegel · 1.24 Einrollen · 1.27 Rad wird Trommel · 1.28 Riesensocken · 1.29 Kranz · 1.30 vierzig Maschinen · 1.31 Lawine · 1.33/1.34 Papierkette

Sechs dieser Bilder habe ich am Rand berührt; Idee, Ausschnitt und Zeiten sind gleich: Startpunkt des Kreises vor 1.11 · Waschbecken hinter 1.13 · Fensterlicht an der Wand von 1.18 · Mosaik in 1.21 um zwei Steinchen nach rechts · die Person in 1.22, wenn der Kegel ausgeht · Blasen und Bordstein in 1.27 (Blasen aus: in `scenes/s1a.mjs:352` das Stück `suds: t - washes,` löschen).

### Selbst ausgebessert
Diff: `aenderungen.diff`, einspielen im Ordner `code` mit `patch -p1 < aenderungen.diff`. Um 20:38 UTC auf eine frische Kopie des Originals angewendet: ohne Konflikt. Geändert sind nur `lib/s1a_parts.mjs` und `scenes/s1a.mjs`, keine gemeinsame Datei. Was andere Teile aus `s1a_parts.mjs` holen (`foam`, `through`, `tipOver`, `garland`, `nameTag`, `step16`, `motes`, `humanInside`, `productSign`), ist unberührt.

| Zeile | Was | Datei |
|---|---|---|
| 1.04/1.05 | Buchstaben fahren hoch, Seile hinter H und E, Scheinwerfer als Licht, vier Dollar-Lampen | `lib/s1a_parts.mjs:532–571`, `scenes/s1a.mjs:73–85` |
| 1.05 → 1.06 | Balken nacheinander | `scenes/s1a.mjs:88` |
| 1.08 → 1.09 | Lichtband schmal und dicht | `lib/s1a_parts.mjs:2408` |
| 1.09 | Stiel hebt sich ohne Sprung | `scenes/s1a.mjs:159` |
| 1.10 → 1.11 | Kreis sitzt auf dem Bürstenkopf | `scenes/s1a.mjs:407`, `:414` |
| 1.13/1.14 | Waschbecken kleiner und am Rand, Toilette etwas kleiner | `lib/s1a_parts.mjs:1064` |
| 1.17/1.18 | Fensterlicht | `lib/s1a_parts.mjs:1309` |
| 1.21 | Rand des Mosaiks | `lib/s1a_parts.mjs:1505` |
| 1.22 → 1.23 | Mensch bleibt fest | `lib/s1a_parts.mjs:1665` |
| 1.26/1.27 | TEXTS sinkt, Bordstein tiefer, Seifenblasen | `lib/s1a_parts.mjs:1809`, `:1949`, `:1965`, `scenes/s1a.mjs:352` |
| 1.32 | Schritte, Blick nach oben, Staub | `lib/s1a_parts.mjs:2280`, `:2283` |

Nach dem Einbau Bild für Bild ansehen: 1:11.5 bis 1:12.3 · 1:13.5 bis 1:14.7 · 1:23.6 bis 1:24.2 · 1:27.8 bis 1:28.4 · 1:30.3 bis 1:31.0 · 1:35.6 bis 1:39.3 · 1:51.5 bis 1:52.3 · 2:03.5 bis 2:04.0 · 2:11.7 bis 2:14.8 · 2:25.1 bis 2:26.2.

**Endkontrolle an der neuen Fassung**
- `pruefen.mjs` über den ganzen Teil in zwölf Stücken: kein Fund. Dazu beide Nähte (56 bis 64 s mit hook2, 149 bis 155 s mit s1b): kein Fund. Tempo-Hinweis bleibt bei 1.20/1.21 (im Mittel 3,2 s je Bild); beide Bilder sind lange genug zu lesen.
- `pruefen.py`: 0 harte Schnitte, 0 Blitze, 9 SPRUNG statt 13. Alle angesehen, alle standen schon in der alten Fassung, keiner ist ein Fehler: 1:05.10 Schrift schießt heraus · 1:09.03 und 1:09.30 Fahrt in den Prospekt · 1:32.47 und 1:39.63 Bürstenkopf an der Linse · 2:01.17 Wand teilt sich · 2:09.17 Rampe klappt · 2:15.07 Bein setzt auf · 2:18.40 Zahl springt von 19 auf 20.
- `blitz.py`, `zurueck.py`, `plopp.py` und die Suche nach einmaligen Sprüngen (`einmal.py`) liefen über die neue Fassung. Die neuen Stellen habe ich einzeln angesehen: schnelle Bewegungen, die so gemeint sind. Der eine echte Fund (1.09) ist behoben.
- `nachher.mp4` zeigt den Code des Diffs: 17 Stichproben aus allen Stücken neu gezeichnet und verglichen, jede passt auf das Bild genau.

| Wert | vorher | nachher | #123 |
|---|---|---|---|
| Bewegung (Median) | 0,93 | 0,95 | 0,8 bis 1,8 |
| Bewegung (p90) | 5,93 | 5,82 | 4 bis 8 |
| Stillstand | 1,83 % | 1,83 % | 0,3 bis 2,7 % |
| Helligkeit | 103,2 | 103,3 | 79 bis 90 |

Nicht geprüft: Die bewegte Fassung habe ich nur in 960×540 gesehen, in 1080p nur Standbilder, alles ohne Ton.

### Neue Zeitpunkte für den Ton
Keiner. Alles, was schon klopft, klickt, klingelt, fällt oder aufgeht, tut es in derselben Filmsekunde wie vorher (alle 19 Einträge in `audio/sfx/s1a.json` dagegen gelesen, die Datei ist unberührt).

Neu und bisher stumm, nur falls ihr es hören wollt:

| Filmsekunde | Was man sieht |
|---|---|
| 70,37 · 70,50 · 70,63 · 70,76 | vier Dollar-Lampen gehen nacheinander an |
| 71,6 bis 72,3 | die Leuchtbuchstaben werden an Seilen hochgezogen |
| ab 133,10 | Seifenblasen steigen aus der Trommel, eine alle 0,1 s |
| 145,1 bis 146,1 | du machst zwei kleine Schritte zur Seite |

### Satz für Satz
Stand: neue Fassung.

| Zeile | Satz | was das Bild ohne Ton sagt | Urteil |
|---|---|---|---|
| 1.01 | Turing isn't the robot. | Das Schild HELLO, MY NAME IS TURING löst sich von der blauen Brust, darunter ist eine kleine Tür. | gut |
| 1.02 | Turing is the person steering it. | Die Tür springt auf, HUMAN INSIDE, Leiter und Lichtkegel, im Gold winkt ein Mensch mit Kopfhörer. | sehr stark |
| 1.03 | You'd probably never think to ask. | Du drehst ihm den Rücken zu und liest den Prospekt HOME ROBOT. | stark |
| 1.04 | You hear "home robot," and you picture a better dishwasher. | Eine Spülmaschine auf der Drehbühne poliert sich selbst und winkt; HOME ROBOT und vier Dollar-Lampen gehen an. | gut |
| 1.05 | You want to know what it can do. | Das Schild WASHES, FOLDS, SCRUBS; ein Balken wächst je Wort. | gut |
| 1.06 | But no dishwasher has ever made anyone feel what that customer in San Francisco felt. | Wärmebild von COLD bis WARM: Neben der glühenden Maschine bleibt der Mensch blau, neben dem Roboter glüht er auf. | sehr stark |
| 1.07 | On a later visit, a robot is cleaning the toilet. | A LATER VISIT; die Toilette groß wie ein Denkmal, der Roboter schrubbt gebückt. | gut |
| 1.08 | It's slow work. | Er schrubbt im selben Takt weiter, und die Sonne wandert durchs Bad. | gut |
| 1.09 | The robot takes a toilet brush, starts to scrub, and the head of the brush falls off. | Die Hand zieht die Bürste heraus, schrubbt, der Kopf fällt; ein Schaumstrich an der Wand. | gut |
| 1.10 | The robot pokes it back on. | Der nackte Stiel stochert daneben und trifft, der Kopf sitzt schief. | gut |
| 1.11 | It scrubs some more, and the head falls off again. | Blick aus der Schüssel ins Visier, der Kopf fällt in die Linse; zweiter Strich. | sehr stark |
| 1.12 | The robot pokes it back on. | Der Stiel kommt auf uns zu und trifft. | gut |
| 1.13 | The head falls off a third time. | Kamera auf den Fliesen, der Kopf rollt riesig nach vorn; dritter Strich. | stark |
| 1.14 | The robot pokes it back on. | Auf allen vieren schaut er dem Kopf nach und stochert ihn an. | gut |
| 1.15 | You'd expect some annoyance. | Eine zitternde Faust wringt das Tuch aus. | gut |
| 1.16 | But watching it wipe down the surfaces, what that customer felt was "fond gratitude." | Die Hand wischt den Stein blank, darin spiegelt sich die Person, die im Türrahmen lehnt und zusieht, der letzte Zug legt “fond gratitude” mit Quelle frei. | sehr stark |
| 1.17 | Nobody feels that for a dishwasher. | Du umarmst die Spülmaschine, sie meldet END. | gut, komisch |
| 1.18 | You feel it for someone who's trying. | Aus den drei Schaumstrichen wird eine Figur, die den riesigen Bürstenkopf bergauf schiebt. | sehr stark |
| 1.19 | And somebody was. | Die Wand wird Kachel für Kachel golden, aus dem Schaum wird ein Mensch. | sehr stark |
| 1.20 | Somebody had scrubbed that toilet without ever setting foot in the home. | Von oben: nur Sockenabdrücke, ein goldener Faden führt zur Tür, HUMAN FOOTPRINTS: 0. | sehr stark |
| 1.21 | Not long ago, that sentence would have made no sense. | Altes Schwimmbad, der Satz als Mosaik, zwei Badegäste rätseln davor. | stark |
| 1.22 | And that somebody doesn't work alone. | Einer im Lichtkegel, der Kegel geht auf, es sind fünf, jeder mit einem Faden. | sehr stark |
| 1.23 | When two of these robots come to clean, two people are steering. | Zwei von hinten halten je einen Faden zu einem Roboter; 2 ROBOTS, 2 PEOPLE STEERING. | klar |
| 1.24 | There's a driver. | Ein Lieferwagen wischt die Nacht weg, im Fenster geht Licht an: DRIVER. | sehr gut |
| 1.25 | There's a helper at the door. | Tür auf, Rampe herunter, die Helferin rollt ihre Kiste auf deine Matte: HELPER. | gut |
| 1.26 | Someone answers the texts. | Eine Hand mit Telefon im Heckfenster, drei Sprechblasen: TEXTS. | gut |
| 1.27 | And somebody washes the socks. | Das Hinterrad wird zur Waschtrommel voller Ringelsocken: LAUNDRY. | Idee stark, der Mensch fehlt |
| 1.28 | The robots wear socks. | Zwei riesige Beine in Ringelsocken setzen vor dem Glas auf. | sehr stark |
| 1.29 | So far, they make about twenty-five visits a week. | Ein Kranz aus Sockenpaaren zählt bis 25 VISITS A WEEK, darüber COMPANY FIGURE. | sehr stark |
| 1.30 | The company is aiming for a thousand. | Aus einer Maschine werden vierzig, jede mit ihrem Kranz: GOAL: 1,000 A WEEK. | sehr stark |
| 1.31 | That's a lot of socks. | Alle Luken gehen auf, eine Sockenlawine füllt das Bild. | sehr stark |
| 1.32 | You thought you were letting in a machine. | Dein Flur, er füllt die offene Tür, du machst ihm Platz und schaust hoch. | gut |
| 1.33 | It came with a crew. | Links und rechts klappt eine Papierkette aus Menschen aus ihm heraus. | sehr stark |
| 1.34 | How come you didn't know? | Die Wand geht weg, die ganze Mannschaft steht vor deinem Haus, du davor. | stark |
