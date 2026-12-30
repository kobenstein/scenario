# Motion-Kritik · Film 130

<!-- Schreibt der Motion-Kritiker, ein eigener Agent mit frischem Kontext. Ablauf und Maßstab: bausatz/PRUEFPUNKTE.md. Je Station und Runde ein Abschnitt. -->

## Hook, Runde 1

Geprüft: 0:00 bis 1:06, Zeilen H.01 bis H.15 und der Übergang zu 1.01 (der Umschlag-Platzhalter selbst nicht). Grundlage: Vorschau vom 30.12., 12:56, Bogen alle 0,5 s, 13 Übergänge Bild für Bild, 31 Standbilder.
Benotet ist der Stand des Bau-Agenten, vor meinen Ausbesserungen.
Werkzeuge: `pruefen.mjs` in Stücken gelaufen (am ganzen Hook brach es wegen Speichermangel ab): keine KANTE, kein LEER, keine SCHRIFT, KURZ bei H.03 (1,5 s) · `pruefen.py`: keine Sprünge, keine Blitze, 0 harte Schnitte, Bewegung 0,46 (Ziel 0,8 bis 1,8), p90 3,58 (Ziel 4 bis 8), Stillstand 4,0 % (Ziel höchstens 2,7), Helligkeit 74 (Ziel 79 bis 90).

| | Note |
|---|---|
| Bild zeigt den Satz | 7 |
| Stil: Licht, Schatten, Form, Maßstab, Tiefe | 7,5 |
| Eigene Motive | 6 |
| Bewegung und Kamera | 6,5 |
| Übergänge | 6,5 |
| Abwechslung | 7,5 |
| **Gesamt** | **6** |

Zimmer, Fries, Brandring, Topf und Hähne tragen den Hook und sind sendefähig gezeichnet. Von der 8 trennen ihn zwei Bilder, die Stammzuschauer gerade erst gesehen haben (H.04, H.07), und zu wenig Bewegung am Anfang und am Tisch. Schwächer als die Referenz sind H.04 (Körper) und H.07 (blau auf blau, ohne Lichtquelle).

### Motiv-Abgleich
Beide Vergleichsbilder habe ich gerendert und daneben gelegt.

| Zeile | Bild | steht schon bei | Muss: neu als |
|---|---|---|---|
| H.04 | Bett genau von oben, dunkelblaues Schlafzimmer bei Nacht, jemand liegt darin | #111 H.01, erstes Bild des Films vom 28.12. | Kopf ganz nah von der Seite, siehe 1 |
| H.07 | dunkelblaue Weltkarte aus Punkten, kleine gelbe Figur daran, bernsteinfarbene Glutpunkte | #123 H.02 (0:08 bis 0:10), 26.12. | gesticktes Tuch, Kamera dicht über Afrika, siehe 2 |

Kein Treffer: Handspiegel (#118 6.24 hält ihn in der Hand, hier hängt er vor der Sonne), Vorhang, Brandring, Topf, Hähne, Hund.

### Die fünf schwächsten Szenen
**1. H.04 Schlafzimmer · 0:13 bis 0:17**
Was stört: Motivtreffer. Dazu falsche Anatomie: Der Hals liegt wie ein Daumen auf dem Hemd, die Hose hat die Farbe des Lakens, dadurch wirkt der Körper in der Mitte durchtrennt.
Stattdessen: Blick von der Bettkante, auf Höhe der Matratze. Links groß im Profil der liegende Kopf auf dem Kissen (etwa die halbe Bildhöhe, ohne Gesichtszüge), das nasse Tuch über Stirn und Augen, die Hand hält es fest. Hals und Schulter gehen rechts unter dem Hemd aus dem Bild, keine Beine. Dahinter unscharf der geschlossene Vorhang mit dem Spalt, davor ein kleiner Tischventilator, der den Kopf hin und her dreht. Das Mondlicht aus dem Spalt läuft über Kissen und Laken nach vorn. Beats: „curtains closed“ der Ventilator dreht zum Kopf, eine Haarsträhne bewegt sich · „night“ ein Tropfen läuft vom Tuch aufs Kissen · „won't cool down“ der Lichtstreif wird von Blauweiß zu Bernstein.
Anschlüsse: H.03 → H.04 behält den aufklappenden Schatten, der Kopf liegt dort, wo der Hundekopf lag. H.05 reißt aus dem Lichtstreif auf dem Laken auf; die Trockenerde muss am Ende bildfüllend und unverändert sein, damit H.05 → H.06 stimmt.
Code: `scenes/hook.mjs` `bettBild` (Zeile 63), `lib/hook_teile.mjs` `bettVonOben`, `streifKanten`, `ausbreitung`.

**2. H.07 Karte · 0:26 bis 0:32**
Was stört: Motivtreffer. 5 s fast ohne Bewegung (0,45 bis 0,6). Keine Lichtquelle. Die Karte vom Pol aus ist für die meisten nicht erkennbar (Südamerika liegt als Dreieck links, Australien oben rechts). Deine Beine sind dunkelblau auf dunkelblau, die Füße stehen auf der Tischwand statt auf einem Boden.
Stattdessen: Die Karte ist gestickt. Länder als Flächen aus kurzen Fadenstichen in hellem Leinen auf nachtblauem Tuch, mit sichtbarem Gewebe und umsticktem Küstenrand, keine Punkte. Die Kamera beginnt dicht und flach über Nordafrika, Europa und Mittelmeer oben im Bild, so erkennt man den Ort sofort. Nur zwei Stellen glimmen (Mali, Sudan): Der Faden ist angesengt, ein dünner Rauchfaden steigt auf, ihr Licht fällt als Bernstein auf die Stiche ringsum und ist das einzige warme Licht. „very few“ der erste Punkt, 0,3 s später der zweite · „places“ die Kamera gleitet langsam von Mali nach Sudan · „dangerously hot“ das Etikett. Auf „On today's path“ zieht die Kamera hoch und zurück, bis der ganze runde Tisch da ist, und dabei läuft der Brand los.
Du kommst erst hier von links an den Tisch, mit einem hellen Bodenfleck unter den Füßen, damit beide Beine lesbar sind.
Anschlüsse: Die Sonne aus H.06 wird der Glutpunkt im Sudan, die Leute werden Stiche statt Punkte. Ab „end of the century“ steht die Lage wie bisher, H.08 und H.09 bleiben.
Code: `scenes/hook.mjs` `lage`/`tischLage` (91), `tischBild` (116), `du` (167), Übergang in H.06 (442); `lib/hook_teile.mjs` `decke` (954), `lichter`, `landpunkte`.

**3. H.01 Zimmer · 0:00 bis 0:02,5**
Was stört: Das erste Bild ist schön, aber 2,5 s lang fast ein Standbild (0,29 bis 0,39). Hier entscheidet sich, wer bleibt. Man sieht jemanden friedlich schlafen, keine Hitze.
Stattdessen, im selben Bild: „Last summer“ ein Luftzug hebt die rechte Stoffbahn, der Spalt wird breiter, der Lichtstreif wandert dabei vom Knie zur Hüfte (0,3 bis 1,4 s). „heat“ die Person schiebt das weiße Laken von der Hüfte zu den Füßen. „killed“ alles kommt zur Ruhe, der Arm sinkt über die Bettkante und bleibt still. Kein Schock, keine weitere Geste.
Code: `scenes/hook.mjs` `zimmerBild` (Parameter `spalt`), `lib/hook_teile.mjs` `zimmer` (94).

**4. H.09 drei Rivalen · 0:38 bis 0:40**
Was stört: Von „built“ bis „Claude“ hängen drei fast dunkle Scheiben 2,5 s in Blau auf Blau.
Stattdessen: Auf „compete“ schlagen beim Zusammenstoß helle Cyan-Funken aus den beiden Berührungsstellen, das Licht läuft kurz über die Ränder und über das Tuch, danach dunkeln sie wieder ab und warten auf ihren Namen. Grundlicht der Scheiben von 0,16 auf 0,3.
Code: `scenes/hook.mjs` `rivalen` (Stoß, `on`), `rivalenBild`.

**5. H.10 Papierwellen · 0:47,5 bis 0:51**
Was stört: Die drei Wellen lesen sich als Zacken oder Berge, „on paper“ kommt nicht an. Haus und Bäume stehen davor im Weg.
Stattdessen: Der vordere rechte Rand des Bogens rollt sich auf „on paper“ einmal hoch, man sieht seine dünne Kante und die helle Rückseite, und legt sich wieder. Dann zeichnet sich auf der freien Fläche der Erdkreis mit Haus und Bäumen. Für H.11 kommen die Schirme aus drei Faltlinien im Papier, die erst auf „First“ erscheinen.
Code: `scenes/hook.mjs` `topfBild` (Aufruf `papierwelle`), `lib/hook_teile.mjs` `papierboden` (1160), `papierwelle` (1173).

### Muss
Offen, für den Bau-Agenten:
1. H.04 neu zeichnen (Szene 1).
2. H.07 neu zeichnen, mit Rückzug der Kamera in H.08 (Szene 2). Damit sind auch Beine und Boden erledigt.
3. H.01: Bewegung in den ersten 2,5 s (Szene 3).
4. H.09: Lichtstoß auf „compete“ (Szene 4).
5. H.10: Papier als Papier lesbar (Szene 5).

Erledigt (siehe unten): H.01 sagte ohne Ton nicht, dass es um Tote geht · „CLIMATE CHANGE“ stand nur 0,3 s ganz da · mauve Fläche bei 10,4 s · Scheiben neben ihren Ringen bei 37,4 s · doppelter Topf bei 45,5 s · „$1“ dunkel auf dunkel · du schiebst die Luft, Oval als Schatten · eckiger Rahmen um den Leuchtkreis bei 59,1 s · durchsichtiger Mensch bei 65,1 s.

### Kann
- H.12: Die gezackten Sonnenstrahlen wirken wie ein Kinderbuch. Ein Kranz aus Korn im Licht reicht. Kontinente der Erde klarer (Afrika und Europa).
- H.12: Zwischen 53,5 und 54,0 s ist das All leer. Der Griff könnte schon von oben hereinragen.
- H.13: Namen der drei auf Ocker dunkler, GEMINI ist am schwächsten.
- H.11: rechtes Bildviertel ist leer, die Kamera 60 px weiter nach links stellen.
- H.01: Der Lichtstreif auf der Vorderseite der Matratze kann von hinten nicht dorthin fallen. Schmaler und dunkler wäre glaubhafter.
- H.15: Der Schatten unter dir ist noch ein Oval.
- H.14: Der neunte Hahn wechselt bei 61,33 s in einer kleinen Farbstufe (`SPRUNG`, mit bloßem Auge nicht zu sehen).

### Bleibt so
H.01 Licht, Vorhang und Zahl im Stoff · H.02 Falten, die von links nach rechts heiß werden · H.03 Hund im Schatten der Laterne · H.05 Trockenerde und das Kippen in den Acker · H.06 ganzer Fries, Tempo und Reihenfolge · H.08 Brandring mit „2 billion“ · Bau und Namen der drei Scheiben · H.10 Topf mit eingeprägter Summe, du winzig daneben · H.11 drei Nischen · H.12 Handspiegel und Schatten auf der Erde · H.13 drei Pläne übereinander · H.14 zehn Hähne (nachgezählt: genau zehn), Schrift in der Perspektive der Wand · H.15 Hand am Rad.

### Selbst ausgebessert
Nach den Noten, nur in `scenes/hook.mjs`. Diff: `/tmp/f130-kritik-hook/hook-runde1.diff`. Alle Stellen sind Bild für Bild angesehen, `pruefen.mjs` meldet dort keinen Fehler, `pruefen.py` nur die harmlose Farbstufe bei 61,33 s.
- H.01: Zeile heißt jetzt HEAT KILLED AN ESTIMATED · 50,000 · PEOPLE IN EUROPE'S CITIES, Lücke hinter PEOPLE weg.
- H.02 → H.03: „CLIMATE CHANGE“ ist früher fertig und steht rund 0,8 s, der Stoff bleibt Stoff, bis die Bahn klein ist. H.03 → H.04 beginnt 0,12 s später, damit der Hund Zeit behält.
- H.09: Die Scheibe füllt ihren Ring, während er sich aufrichtet.
- H.09 → H.10: Die Decke rundet sich zur echten Topfform, kein zweiter Umriss.
- H.10: „$1“ lesbar, Hände am Blech, langer Schatten in Lichtrichtung.
- H.13 → H.14: Kreis immer deckend, die Wand kommt im ganzen Bild, kein Rahmen.
- H.15 → 1.01: Das Dunkel schließt sich um den wandernden Tropfen, niemand wird durchsichtig. Das ist die einzige Kreisblende im Hook, keine zweite bauen. Tropfen, Umschlag und Hintergrund enden wie in der Nahttabelle.

### Satz für Satz
| Zeile | Satz (Anfang) | was das Bild ohne Ton sagt | Urteil |
|---|---|---|---|
| H.01 | Last summer, heat killed … | jemand schläft, 50.000 Menschen in Europas Städten, wovon? | Text fehlte, behoben |
| H.02 | For most of them … | hinter dem Vorhang wird es glühend, Klimawandel | gut |
| H.03 | Heat doesn't look like … | friedliche Straße, Hund sucht den einzigen Schatten | sehr gut |
| H.04 | It looks like a bedroom … | jemand liegt wach mit Tuch, Licht wird warm | verständlich, Motiv und Körper falsch |
| H.05 | And heat is only the start. | Dürre breitet sich aus | gut |
| H.06 | With it come failing harvests … | Ernte knickt, Brunnen leer, Häuser im Wasser, Menschen gehen | sehr gut |
| H.07 | Today, very few people … | eine Karte mit zwei hellen Punkten, wo? | schwach |
| H.08 | On today's path … | Brand rund um die Welt, 2 Milliarden | sehr gut |
| H.09 | So I took three rivals … | drei verschiedene Maschinen mit Namen | gut, vor den Namen zu dunkel |
| H.10 | I gave them an extra trillion … | winziger Mensch, riesiger Topf, eine Billion im Jahr | gut, Papier unklar |
| H.11 | First, each planned alone. | jede in ihrer Nische mit eigenem Plan | gut |
| H.12 | You might expect … | Handspiegel vor der Sonne, Erde im Schatten | gut |
| H.13 | But all three came back … | drei Pläne decken sich fast | gut |
| H.14 | And still, Claude gives … | zehn Hähne, einer leuchtet, höchstens 1 von 10 | sehr gut |
| H.15 | Why, if they all agree? | du am letzten Rad, nichts fällt | gut |


## Hook, Runde 2

Geprüft am 30.12.: 0:00 bis 1:06, H.01 bis H.15 und der Übergang zu 1.01. Gründlich: H.01, H.04, H.07, H.09, H.10 mit ihren Übergängen, 13 Streifen Bild für Bild, dazu Standbilder in 1080p. Der Rest nur auf neue Fehler.
Werkzeuge: `pruefen.mjs` in fünf Stücken: keine KANTE, kein LEER, keine SCHRIFT, kein KURZ (am Stück bricht es wegen Speichermangel ab) · `pruefen.py`: keine Sprünge, keine Blitze, 0 harte Schnitte, Bewegung 0,83 (Ziel 0,8 bis 1,8), p90 4,92, Stillstand 0,8 %, Helligkeit 79.

| | Stand des Bau-Agenten | nach meiner Ausbesserung |
|---|---|---|
| Bild zeigt den Satz | 8 | 8,5 |
| Stil: Licht, Schatten, Form, Maßstab, Tiefe | 8 | 8,5 |
| Eigene Motive | 9 | 9 |
| Bewegung und Kamera | 8 | 8 |
| Übergänge | 7,5 | 8 |
| Abwechslung | 8,5 | 8,5 |
| **Gesamt** | **7,5** | **8** |

**Nach der Ausbesserung mindestens 8, kein offener Muss-Punkt: Der Hook ist frei.** Die rechte Spalte habe ich selbst vergeben, also auf die eigenen Änderungen. Das Aussehen der drei KIs ist ein Platzhalter und nicht benotet.

### Die zwei Sonderprüfungen
- **H.04, Körper:** Arm, Ellbogen, Schulter, Ärmel, Hals und Kinn stimmen in Länge und Ansatz. Kopf, Kissen und nasses Tuch versteht man sofort. Gestört haben die Haarspitzen über der Stirn (sahen aus wie Krallen einer zweiten Hand) und das fehlende Ohr (der Kopf war nur eine schwarze Fläche). Beides behoben.
- **H.07, Flimmern:** kein Flimmern in 1080p. Der Schwenk läuft mit höchstens 6 px je Bild, und die Stiche mit ihren Farbstufen wandern fest mit dem Stoff mit, kein Moiré, kein Springen. Bildversatz über die ganze Szene gemessen und vier Bilder nacheinander vergrößert angesehen (gerendertes Video, nicht in Echtzeit abgespielt).

### Die fünf schwächsten Szenen
1. **H.04** · 0:13 bis 0:17: Haarspitzen und Ohr, behoben.
2. **H.06 → H.07** · 0:26,1 bis 0:26,3: Die Sonne sprang vor die Leute, dadurch wurden drei von ihnen durchsichtig. Behoben.
3. **H.01** · ab 0:02: Zwischen Hüfte und Füßen liegen Bein, zusammengeschobenes Laken und Fuß eng beieinander, die Beine sind auf dem Handy nicht ganz klar. Kann-Punkt.
4. **H.11** · 0:52: Das rechte Bildviertel ist leer. Kann-Punkt.
5. **H.13** · 0:57 bis 0:58: Die drei Namen auf Ocker sind schwach, vor allem GEMINI. Kann-Punkt.

### Muss
Offen: keiner. Die fünf Muss-Punkte aus Runde 1 (H.01, H.04, H.07, H.09, H.10) sind erfüllt.

### Kann
- H.01: Unterschenkel 30 bis 40 px länger zwischen Laken und Fuß zeigen (`schlaefer` in `lib/hook_teile.mjs`).
- H.11: Kamera etwa 60 px weiter nach links.
- H.13: Namen dunkler (`boegen` in `lib/hook_teile.mjs`).
- H.12: gezackte Sonnenstrahlen wirken kindlich, ein Kranz aus Korn reicht.
- H.04: Zwischen Hals und Laken liegt bei x 1040 bis 1140, y 855 bis 880 ein kleiner heller Fleck, wo der Lichtstreif auf zwei Flächen trifft. Nur in 1080p zu sehen.

### Bleibt so
H.01 Luftzug, Laken, sinkender Arm · H.04 Licht von Blauweiß zu Bernstein, Tropfen, Ventilator · H.05 Riss aus dem Lichtstreif · H.06 ganzer Fries · H.07 gestickte Karte mit angesengten Stellen und Etikett · H.07 → H.08 Brand und Rückzug in einem Zug · H.09 Ringe steigen auf, Funken auf „compete“ · H.10 Tisch wird Topf, Papierecke rollt sich hoch, Erdkreis mit Haus · H.12 Handspiegel · H.14 zehn Hähne (nachgezählt) · H.15 → 1.01 Tropfen wird Siegel (einzige Kreisblende im Hook).

### Selbst ausgebessert
Nach den Noten. Alle Stellen angesehen, `pruefen.mjs` (0:12 bis 0:20, 0:24 bis 0:29) und `pruefen.py` auf den neu gerenderten Stücken ohne Fund.
- `lib/hook_teile.mjs`, `wachlieger`: Ohr am Haaransatz. Der Schopf fällt weich nach hinten, der Luftzug hebt nur die Spitzen.
- `scenes/hook.mjs`, Übergang H.06 → H.07: Solange die Leute da sind, steht die Sonne hinter ihnen, niemand wird durchsichtig.

## Station E, Runde 1

Geprüft: 11:09 bis 13:42, Zeilen 4.24 bis 4.50 und 5.01 bis 5.20 (5.18 ist der Clip C6 und nur ein Platzhalter, nicht bewertet). Grundlage: Vorschau in halber Größe ohne Ton, Bogen alle 0,5 s, Streifen der Übergänge, Standbilder.
Werkzeuge, Stand vor der Ausbesserung: `pruefen.mjs` 1 Fund (KANTE 11:22,9: Schere springt auf den Papierbogen), 23 Bilder, keines zu kurz · `pruefen.py` 12 Sprünge (6 davon echt), 0 Blitze, 1 harter Schnitt (Werbepause 4, gewollt), Bewegung Median 1,31 und p90 4,56, Stillstand 5,0 % (mit dem Platzhalter des Clips), Helligkeit 117.

Die Noten standen fest, bevor etwas geändert wurde. Die zweite Spalte vergibt derselbe Kritiker nach seiner eigenen Ausbesserung, sie ist also nicht unabhängig.

| | Note | nach der Ausbesserung |
|---|---|---|
| Bild zeigt den Satz | 8 | 8,5 |
| Stil: Licht, Schatten, Form, Maßstab, Tiefe | 8,5 | 8,5 |
| Eigene Motive | 9 | 9 |
| Bewegung und Kamera | 7 | 8 |
| Übergänge | 7 | 7,5 |
| Abwechslung | 8 | 8 |
| **Gesamt** | **7,5** | **8** |

**Nach der Ausbesserung Gesamt 8, kein Muss-Punkt offen.** Es trägt: Dächermeer, Stirnlampen, Stadt auf einem Bein, Overall am Tor. Unter der 8 hielten die Station falsche Körper und Dinge in der Nahansicht (Händedruck, Helm ohne Hand, Drehen in drei Stufen), Alpen statt Appalachen und der Schornstein, der bei „shut down“ weiterrauchte.

### Motiv-Abgleich
Alle Bilder eigen. Nahe dran, aber kein Treffer: #126 hat eine Wand aus Waschtrommeln, hier blickt man aus einer Trommel heraus, und der Satz nennt die Maschine.

### Die fünf schwächsten Szenen
**1. 5.05 Händedruck · 12:46,5**
Was stört: Die dunklen Finger liegen wie Würste um das Handgelenk, es wirkt wie Händchenhalten. Der Stoffaufnäher erklärt nicht, warum dort eine Halle steht.
Stattdessen: Zwei aus dem Werk stellen sich vor, auf dem Namensschild steht statt des Namens die Halle: HELLO, I AM · BLAST FURNACE / TIN MILL. **Umgesetzt.**
Code: `lib/s5a_teile.mjs`, `vorstellung`

**2. 5.16, 5.17 Appalachen · 13:17,4**
Was stört: Spitze Zacken mit weißen Kanten, das sind die Alpen.
Stattdessen: lange, niedrige Rücken aus gefaltetem Papier, dicht hintereinander. **Umgesetzt.**
Code: `lib/s5a_teile.mjs`, `kamm`

**3. 5.09, 5.10 Dot setzt sich · 13:00,6**
Was stört: Der Arm verschwindet in einem Bild vom Schlüssel, danach fliegt der Helm ohne Hand vom Kopf in den Schoß.
Stattdessen: Die Hand lässt den Schlüssel los, beide Hände nehmen den Helm ab und legen ihn in den Schoß. **Umgesetzt.**
Code: `lib/s5a_teile.mjs`, `montagehalle` (`armBild`)

**4. 4.41, 4.42 Wäschekorb · 11:58,5**
Was stört: Seite, vorn, andere Seite in drei Stufen.
Stattdessen: kein Drehen. Er geht mit dem vollen Korb unter der leeren Spinne nach links weg, die Lampe bleibt für den Übergang frei. **Umgesetzt.**
Code: `scenes/s4b.mjs`, `hof`

**5. 5.20 Zitat an der Wand · 13:36,5**
Was stört: Der Schornstein raucht bis zum Ende weiter, der Satz verlangt das Gegenteil.
Stattdessen: Bei „shut down“ kommt nichts mehr nach, der letzte Rauch löst sich ab und zieht weg, danach gehen bei „the town“ die Laternen an. **Umgesetzt.**
Code: `lib/s5a_teile.mjs`, `zitatwand` (`still`)

### Muss
Keiner offen. Behoben wurden außer den fünf Szenen oben:
- 4.25 → 4.26: Die neue Heftseite ging vor den Köpfen auf und schnitt sie ab. Sie öffnet sich jetzt in der freien Zeile darüber.
- 4.25: Der lila Heftrand verschwand in einem Bild, jetzt blendet er aus. LESSONS und die erste Zeile sind größer.
- 4.28 → 4.29: Die Schere sprang am Ende auf den Papierbogen (KANTE).
- 4.39: Die Linie zu SOUTH-EAST QUEENSLAND lief an der Küste von New South Wales entlang, das Schild stand auf Höhe von Sydney. Jetzt führt sie vom Punkt über die offene See. Die Gebiete stimmen: Südaustralien 129 bis 141° Ost ab 26° Süd, New South Wales ab 29° Süd, Victoria und Tasmanien bleiben dunkel.
- 4.43: CLAUDE und GEMINI lagen auf den Dächern der Nachbarn, jetzt stehen sie frei im Himmel.
- 5.04: Das Spielfeld lag in einer anderen Flucht als die Straße daneben.
- 5.11, 5.12: Der Mittelstreifen lief durch ABOUT 500 und BATTERY FACTORY. Fenster gingen in einem einzelnen Bild aus, ein Haus verschwand in einem Bild.

### Kann
- 18 der 22 Übergänge sind dieselbe Bauart (`portal`: ein Rechteck wächst oder schrumpft). Die Dinge darin sind verschieden, die Bewegung ist gleich. 5.03 → 5.04 ist jetzt eine Fahrt an einem Stahlpfeiler vorbei. Als Nächstes lohnen 5.06 → 5.07 (die Grundplatte bleibt liegen, das Werk sinkt weg, der Morgen kommt) und 4.42 → 4.43 (die Lampe steigt als Sonne auf).
- 5.19: Die Reklametafel bleibt nach dem Clip fünf Sekunden leer. Ein gemaltes MAIN STREET würde sie füllen.
- 4.43: Von 12:03 bis 12:06 geschieht nur wenig, bis das Dach aufklappt. Die Sonne könnte den goldenen Bogen sichtbar entlangwandern.
- 4.26: „ask the people on the night shift“ läuft rechts aus dem Bild. Als Randnotiz in Ordnung, kürzer wäre sauberer.
- 4.33: Der Stuhl ist nur an Sitz, Lehne und einem Bein zu erkennen.
- Helligkeit: rund 117 im Mittel, für den hellen Mittag des Films in Ordnung. Nicht abdunkeln.

### Bleibt so
Dächermeer mit Goldstraßen · Blick aus der Trommel, Sprüharm, Steckerleiste · FREE 12 TO 3 mit der Uhr auf 0.00 · Overall am Tor mit MY JOB · Rückzug über die Kleinstadt und der harte Schnitt auf dieselbe Tallinie · drei Schatten am Ofen (drei Generationen, davor Dot als vierter, das stimmt mit dem Faktencheck) · 12,000 JOBS gegen ABOUT 500 · Stadt auf einem Bein · Zollstock an der Hauptstraße.

### Selbst ausgebessert
Direkt in `scenes/s4b.mjs`, `scenes/s5a.mjs`, `lib/s4b_teile.mjs`, `lib/s5a_teile.mjs`. Geändert und in Bewegung angesehen: 11:12 bis 11:23, 11:53 bis 12:04, 12:42 bis 12:47, 12:59 bis 13:03, 13:07 bis 13:08, 13:15 bis 13:24, 13:37 bis 13:42. `pruefen.mjs` danach: keine Kante mehr, nur die Meldung zum fehlenden Clip. `pruefen.py` auf den geänderten Stücken: ein harmloser Rest (13:07,6, drei Felder am Haus, das für die neue Halle weicht) und der Platzhalter des Clips. Die ganze Station wurde danach nicht noch einmal am Stück gerendert.

### Satz für Satz
| Zeile | was das Bild ohne Ton sagt | Urteil |
|---|---|---|
| 4.24, 4.25 | Jemand schreibt eine Lehre, viele schreiben mit | trifft |
| 4.26 bis 4.28 | Eine freie Zeile, du füllst sie, SUBSCRIBE | trifft |
| 4.29 bis 4.31 | Die Wanne als Modell, angeleuchtet; WAITLIST | trifft |
| 4.32 bis 4.34 | Wäsche liegt da, jemand wartet auf 12:00, dann kostet Strom nichts | trifft genau |
| 4.35 | Dächer machen Gold, es fließt durch die Straßen | trifft genau |
| 4.36 bis 4.38 | waschen, spülen, laden | trifft genau |
| 4.39 | Drei Gegenden Australiens, auch für Mieter | trifft |
| 4.40 bis 4.42 | Die Hemden sind trocken, jemand trägt sie weg | trifft |
| 4.43, 4.44 | Dach, Nachbarn, Speicher im Keller, Licht in der Nacht | trifft genau |
| 4.45 bis 4.47 | Drüben brennt Licht, hier hängt MY JOB am Tor | trifft genau |
| 4.48 bis 4.50 | Drei Felder für einen, dahinter eine ganze Stadt | trifft genau |
| 5.01 bis 5.03 | Weirton, drei Generationen am Ofen, Dot Gilliam | trifft genau |
| 5.04, 5.05 | Der Schein des Werks überall; die Halle als Name | trifft, 5.05 erst nach dem Umbau |
| 5.06, 5.07 | Das Werk geht aus, auf der Platte wächst BATTERIES | trifft genau |
| 5.08 bis 5.10 | Dot zieht die erste Schraube fest und setzt sich | trifft |
| 5.11 bis 5.14 | 12,000, dann ABOUT 500, der Rest bleibt dunkel | trifft genau |
| 5.15 | Eine Stadt wackelt auf einer Fabrik | trifft genau |
| 5.16, 5.17 | Leerer Kohlezug, jemand zieht weg, Fenster gehen aus | trifft, Berge erst nach dem Umbau |
| 5.19 | Astra misst die Straße statt der Erde | trifft |
| 5.20 | Der Schornstein geht aus, die Stadt bleibt hell | trifft, erst nach dem Umbau |
