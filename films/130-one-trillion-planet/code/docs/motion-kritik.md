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

## Station F, Runde 1

Geprüft: 13:41 bis 16:43, Zeilen 5.21 bis 5.38 und der ganze Akt 6, dazu die Naht 5.20 → 5.21. Die Scheiben der drei KIs sind Platzhalter und nur nach Ort und Lesbarkeit bewertet. Grundlage: Vorschau in halber Größe ohne Ton, Bögen, Streifen der Übergänge, Standbilder in 1080p.
Werkzeuge, Stand vor der Ausbesserung: `pruefen.mjs` in sechs Stücken (am Stück reicht der Speicher nicht): 27 Übergänge ohne Kante, Schrift lesbar, nichts zu kurz · `pruefen.py` 6 Sprünge (alle harmlos: fallende Blase, Bus, Wolke, Dunst, Fenster), 0 Blitze, 1 harter Schnitt (Werbepause 5, gewollt), Bewegung Median 0,95 und p90 4,55, Stillstand 1,4 %, Helligkeit 89.

Die Noten standen fest, bevor etwas geändert wurde. Die zweite Spalte vergibt derselbe Kritiker nach seiner eigenen Ausbesserung, sie ist also nicht unabhängig.

| | Note | nach der Ausbesserung |
|---|---|---|
| Bild zeigt den Satz | 7,5 | 8,5 |
| Stil: Licht, Schatten, Form, Maßstab, Tiefe | 8 | 8,5 |
| Eigene Motive | 8,5 | 8,5 |
| Bewegung und Kamera | 7,5 | 8 |
| Übergänge | 7 | 7,5 |
| Abwechslung | 8 | 8 |
| **Gesamt** | **7,5** | **8** |

**Nach der Ausbesserung Gesamt 8, kein Muss-Punkt offen.** Es trägt: ein Draht mit zwei Enden, die Kisten mit dem Zitat, das Aquarellbuch, das Bett in zwei Welten, die zwei Brunnen. China wirkt nirgends wie ein Gegner, die zweite Welt nirgends wie ein Paradies. Unter der 8 hielten die Station Bilder, die das Gegenteil ihres Satzes sagten (volles Feld, sinkendes Wasser), und Körper in der Nahansicht (Kopf, Hälse, Hände am Löffel, Mantel).

### Motiv-Abgleich
Kein Treffer. Nahe dran: #131 hat eine warme Sprechblase als Licht (hier eine ganze Tribüne), #126 klopft durch eine Tapete (hier liegt die Hand still darauf), ein früherer Film hat ein Leuchtturmlicht über Menschen (hier trifft es Frachtkisten).

### Die fünf schwächsten Szenen
**1. 6.20 Das Feld · 15:52**
Was stört: Es sieht nach reicher Ernte aus, der Satz sagt „have suffered here as well“.
Stattdessen: kahle, rissige Flecken und geknickte Halme, etwa die Hälfte steht noch. **Umgesetzt.**
Code: `lib/s6_teile.mjs`, `feldmitluecken`

**2. 6.18, 6.19 Fächer · 15:47**
Was stört: Der Kopf ist am Bildrand angeschnitten, der Hals ein dunkler Block, der Fächer ein Fleck. Die Person auf dem Foto trägt Orange, das gehört nur Dot Gilliam.
Stattdessen: Kopf und Kissen ganz im Bild, richtiger Hals mit Ohr, Fächer mit Zweig, Petrol auf dem Foto. **Umgesetzt.**
Code: `lib/s6_teile.mjs`, `faecherbild`; `scenes/s6.mjs`, `faecherCam`

**3. 6.30, 6.31 Teelöffel und Wasserlinie · 16:25**
Was stört: Niemand hält den Löffel wirklich. Die Schlammränder über dem Wasser sagen „es ist gesunken“, und nichts sagt „es steigt nicht mehr“.
Stattdessen: Beide Hände greifen denselben Stiel und bleiben bei der Übergabe im Bild, die Ränder laufen nach rechts aus, am sauberen Email steht STOPPED RISING. **Umgesetzt.**
Code: `lib/s6_teile.mjs`, `wannenrand`, `greift`

**4. 6.36 Der Mantel · 16:37**
Was stört: Ein Umhang fällt über den Mantel, statt dass sie ihn auszieht.
Stattdessen: Der Mantel, den sie trägt, geht auf und hebt sich ab, darunter steht sie im Hemd. **Umgesetzt.**
Code: `lib/s6_teile.mjs`, `hahnUndMantel`, `MU.an`

**5. 6.11 Vorhang · 15:18**
Was stört: 4,5 Sekunden Stoff nach der Werbepause, nichts sagt, dass wir am Ende des Jahrhunderts sind.
Stattdessen: NEAR THE END / OF THE CENTURY, Wort für Wort zum Sprecher, links im warmen und rechts im kühlen Stoff. **Umgesetzt.**
Code: `scenes/s6.mjs`

### Muss
Keiner offen. Behoben wurden außer den fünf Szenen oben:
- 5.20 → 5.21: Dazwischen lag ein fast schwarzes Bild. Jetzt sinkt die Mauer weg, die Lampe bleibt stehen, die Tribüne ist schon dahinter.
- 5.22: Ohne Ton fragte nichts nach China. Jetzt steht CHINA? in der Blase über der Skeptikerfigur.
- 5.32: gerade statt runder Anführungszeichen, Schrift ging in den Rillen der Kisten unter.
- 5.37, 5.38: Die Hand griff in den Karton mit dem Schornstein. Das wäre eine Antwort, der Satz sagt, dass sie niemand kennt. Jetzt schwebt sie dazwischen.
- 6.01 bis 6.04: flache beige Flecken auf den Ärmeln, Kopf oben angeschnitten, beim Öffnen der Arme sprang die Hand in einem Bild um.
- 6.24: dunkle Blöcke statt Hälsen.

### Kann
- Rund 13 der 29 Übergänge sind derselbe Schwenk (`schwenk`). Als Erstes lohnt 6.20 → 6.21, dort stehen nur ruhige Bilder nebeneinander.
- 5.21: Bei 13:41,4 berührt das Schild GPT ASTRA aus Station E noch kurz den linken Bildrand.
- 6.15: Unter der Glasglocke liegt ein Maiskolben, in `shots.md` steht ein Brot. Der Satz trifft trotzdem, der Eintrag sollte angepasst werden.
- 5.37: Der Schatten des Kartons deckt eine Ecke der Karte CHINA ab, sie bleibt lesbar.
- 6.36: Das Schlussbild steht fast still, Stillstand dort 5,9 %. Zum Satz passt das, mehr Ruhe verträgt es nicht.
- `MOTION.md`, Zeile 5.20 → 5.21, beschreibt noch die alte Naht.

### Bleibt so
Kreuzung im Regen · Linie als Reifenspur, die zur Stromleitung wird · ein Draht, zwei Enden · Kisten mit dem Zitat · Hafentor · Aquarellbuch · Bett in zwei Welten · volles und stilles Nachbarhaus · zwei Brunnen von oben · Hahn mit dem Tropfen, der nicht fällt.

### Selbst ausgebessert
Direkt in `scenes/s5b.mjs`, `scenes/s6.mjs`, `lib/s5b_teile.mjs`, `lib/s6_teile.mjs`. Diff: `/tmp/f130-kritik-F/station-f-runde1.diff`. Neben den Punkten oben: Der Zug hat hinten auch eine Nase, auf der Doppelseite wachsen Solarplatten und Bäume nacheinander, über die Zimmerdecke wandert Scheinwerferlicht, die milde Haut ist wärmer. Geänderte Stellen neu gerendert und angesehen. `pruefen.mjs` danach über die ganze Station in sechs Stücken ohne Fund. `pruefen.py` auf den neuen Stücken: keine Blitze, vier harmlose Sprünge (13:44,8 Blase, 15:12,0 Ende des Umblätterns, 15:55,5 Dunst, 16:03,5 Tapetenrolle). Die ganze Station ist seither nicht noch einmal am Stück gerendert.

### Satz für Satz
| Zeile | was das Bild ohne Ton sagt | Urteil |
|---|---|---|
| 5.21, 5.22 | Alle reden, eine steht auf und fragt CHINA? | trifft, 5.22 erst nach dem Umbau |
| 5.23, 5.24 | Stoßzeit im Regen, Grün, die Autos rollen ohne Auspuff an | trifft genau |
| 5.25 | Ein Zug über der Zapfsäule, der Zeiger sinkt | trifft |
| 5.26 | Die Linie steigt jahrelang und läuft dann flach | trifft genau |
| 5.27, 5.28 | Der Leitung nach bis zum frischen Schornstein, daneben wachsen mehr | trifft genau |
| 5.29 | Auto und Schornstein am selben Draht | trifft genau |
| 5.30 | Ein Teller trägt fast ein Drittel des Kuchens | trifft genau |
| 5.31, 5.32 | CLAUDE leuchtet am Kai, das Zitat steht auf den Kisten | trifft genau |
| 5.33, 5.34 | Ein Anhänger, dann ein Tor, das nur für manche aufgeht | trifft |
| 5.35, 5.36 | Kein Geschenk, darunter ein Auftragsbuch | trifft genau |
| 5.37, 5.38 | Auftragsbuch oder Schornstein, die Hand bleibt in der Luft | trifft genau, erst nach dem Umbau |
| 6.01 bis 6.04 | Verschränkte Arme gehen auf, die leere Hand | trifft genau |
| 6.05 | Ein einziger Tropfen | trifft |
| 6.06 bis 6.08 | Zwei Seiten, bis 2050 dasselbe Bild, derselbe Sturm | trifft genau |
| 6.09 | Du hast alles getan, der Himmel bleibt ein Himmel | trifft |
| 6.10, 6.11 | Zwei Farben laufen auseinander, NEAR THE END OF THE CENTURY | trifft, 6.11 erst nach dem Umbau |
| 6.12, 6.13 | Ein Bett in zwei Welten, zwei alte Menschen, Kinderbilder am Pfosten | trifft genau |
| 6.14, 6.15 | Verbrannter Garten, Essen als Schmuckstück | trifft |
| 6.16, 6.17 | Volles Nachbarhaus, trockener Brunnen | trifft genau |
| 6.18, 6.19 | Auch hier heiß, NOW steht über THEN | trifft, erst nach dem Umbau sauber |
| 6.20 | Ein lückiges Feld, das noch steht | trifft, erst nach dem Umbau |
| 6.21 bis 6.23 | Stilles Haus, leere Schwelle, der Brunnen mit Wasser | trifft genau |
| 6.24 | Eine Wand zwischen zwei Betten | trifft genau |
| 6.25 | Das Laken fliegt, die Decke, ein Topf Gold verdampft | trifft genau |
| 6.26, 6.27 | Die Hand an der Tapete, nebenan ist es nur still | trifft |
| 6.28, 6.29 | Volle Wanne, Schlammränder, umgekippte Zäune | trifft |
| 6.30, 6.31 | Ein Löffel geht von Hand zu Hand, STOPPED RISING | trifft genau, erst nach dem Umbau |
| 6.32, 6.33 | Der Finger am trockenen Rand, ein alter Sommer treibt weg | trifft |
| 6.34, 6.35 | Der Hahn ist zu, sie sieht dich an | trifft genau |
| 6.36 | Sie zieht den Mantel aus und hält ihn dir hin, MY VERDICT ist leer | trifft genau, erst nach dem Umbau |

## Station B, Runde 1

Geprüft: 3:10 bis 5:22, Zeilen 1.39 bis 1.80 samt den Nähten zu A und C (1.73 ist der echte Clip, nicht bewertet). Grundlage: Vorschau vom 30.12., Bogen alle 0,5 s, alle Übergänge Bild für Bild, Standbilder, ohne Ton.
Benotet ist zuerst der Stand vor meinen Ausbesserungen, daneben der Stand danach. Beide Noten sind von mir, die zweite benotet also eigene Arbeit.

Werkzeuge vorher: `pruefen.mjs` 1 KANTE (Ende 1.46 → 1.47) · `pruefen.py` 4 Sprünge (3 zu sehen: Arm des Käufers, Vertrag, Torstab), Bewegung 0,91, p90 3,98, Stillstand 8,0 %, Helligkeit 89.
Werkzeuge nachher: `pruefen.mjs` in drei Stücken (am ganzen Stück bricht es wegen Speichermangel ab): keine KANTE, kein LEER, keine SCHRIFT, nur die fehlenden Bilder von Clip C3 · `pruefen.py`: keine Sprünge, 1 geplanter harter Schnitt (4:22), Bewegung 0,89 (ohne Clip rund 1,0), p90 3,97 (ohne Clip rund 4,5), Stillstand 7,7 % (ohne Clip rund 1,6 %), Helligkeit 90 (ohne Clip 95, etwas über dem Ziel wegen des warmen Lichts).

| | vorher | nachher |
|---|---|---|
| Bild zeigt den Satz | 7,5 | 8,5 |
| Stil: Licht, Schatten, Form, Maßstab, Tiefe | 6,5 | 8,5 |
| Eigene Motive | 8,5 | 8,5 |
| Bewegung und Kamera | 7,5 | 8 |
| Übergänge | 7,5 | 8 |
| Abwechslung | 7 | 8 |
| **Gesamt** | **6,5** | **8** |

**Die Gesamtnote nach der Ausbesserung ist 8, die Station ist sendefähig. Es braucht keine weitere Baurunde.**

### Motiv-Abgleich
Kein Treffer. Verwandt, aber anderes Bild und andere Aussage: #129 zeigt eine Badewanne im Schnitt mit zu großem Abfluss (hier läuft gleich viel zu wie ab, und die Wanne ist das Leitbild), #117 einen Handrücken als Hügelland (hier eine aufrechte Hand mit vier Zeichen aus Tinte).

### Die fünf schwächsten Szenen (Stand vorher, alle fünf behoben)
**1. 1.39, 1.40 Erster Blick auf die Wanne · 3:11 bis 3:14**
Was stört: zu nah und angeschnitten, der Maßstab kommt nicht an, beim Aufstieg liegen zwei Bilder übereinander.
Jetzt: CLAUDE bleibt am selben Fleck stehen, das Ufer unter ihm wird der hintere Wannenrand, die Kamera fährt zurück, bis bei 3:13 die ganze Wanne frei steht. Darunter ein Dorf mit Kirchturm und warmem Licht, ein Vogelschwarm. Die Schrift folgt der Wölbung der Wanne.
Code: `scenes/s1b.mjs` `wanneCam`, `lib/wanne.mjs` `wanne`, `aufWanne`.

**2. 1.55, 1.56 Zitat an der Ziegelwand · 4:00 bis 4:09**
Was stört: blass, am linken Rand angeschnitten, niemand malt.
Jetzt: dunklere Wand, helle Schrift mit Rand, GPT ASTRA steht auf einer Hängebühne, spricht den ersten Satz und malt den zweiten mit der langen Stange. Der Pinsel fährt ohne Sprung von Zeile zu Zeile.
Code: `lib/s1b_teile.mjs` `ziegel`, `brandmauer`.

**3. 1.47 bis 1.50 Gold, Terrassen, Garage, Straße · 3:29 bis 3:47**
Was stört: fast alles blau in blau, kein zweites Licht.
Jetzt: Das Gold leuchtet selbst, über den Terrassen steht die Abendsonne, in Garage und Keller brennt eine Lampe, auf der Straße stehen Lichtkegel.
Code: `lib/s1b_teile.mjs` `ABEND`, `LAMPE`, `FRUEH`, `nachtplatte`.

**4. 1.58 bis 1.60 Hände am Rad und Pausenraum · 4:11 bis 4:19**
Was stört: graue Hände, danach eine frontale Reihe gleicher Leute.
Jetzt: Hände in Hautfarbe. Zwei reden, zwei sitzen mit der Thermoskanne auf der Bank, einer kommt herein, du stehst davor.
Code: `haendeAmRad`, `pausenraum`.

**5. 1.46 → 1.47 Das Rad kippt · 3:28**
Was stört: KANTE und kurz zwei Räder.
Jetzt: Das neue Rad liegt auf dem alten, bis das alte Bild weg ist, dann erst richtet es sich auf.
Code: `radkippt`.

### Muss
Nichts offen.

Behoben, außer den fünf Szenen oben:
- Alle Scheiben sind Figuren. 1.39 und 1.40 CLAUDE am Wasser und auf dem Rand, 1.45 CLAUDE vor den Fliesen (das Wasser steigt an ihm hoch), 1.52 alle drei vor ihren Schirmen, sie reichen die Pläne weiter, 1.54 und 1.57 ASTRA am Werk und am Tor, 1.62 bis 1.64 CLAUDE hinter dem Tisch mit der Lampe. Wer zitiert wird, redet, die anderen sehen hin.
- 1.61: Der Käufer stellt den Koffer ab, bevor er das Schild hängt, sein Arm springt nicht mehr.
- 1.63, 1.64: Vertrag und Torstäbe wachsen, statt aufzuspringen.

### Kann
- 1.46 → 1.47: Etwa sechs Bilder lang überblendet der Rest der Leitung. Fällt im Lauf kaum auf. Sauberer wäre, Rohr und Figur nach unten wegzufahren. `radkippt`.
- 1.57: Rinne, Topf, Werk, Tor und Figur sind viel für 1,2 s. Wenn es beim Hören zu voll wirkt, die Rauchwolke weglassen. `rinnenbild`.
- 1.52: Das linke Blatt ist am Ende am Rand angeschnitten, ohne Folgen für den Sinn.
- `docs/MOTION.md`, Zeilen 1.38 → 1.39 und 1.39 → 1.40 beschreiben noch die Scheibe: jetzt steht CLAUDE als Figur bei (960, 706), 330 px hoch, und das Ufer wird der hintere Wannenrand.
- In 1080p braucht die Wanne unter voller Last rund 260 ms je Bild, knapp über dem Ziel von 250.

### Bleibt so
Die Fahrt in den Hahn (1.41), das Zitat an den Fliesen mit steigendem Wasser (1.45), der Schwenk durch das Loch im Plan (1.52 → 1.53), SOLD am Tor (1.61), die drei Felder am Boden (1.62 bis 1.64), Tropfen mit Kuh und Betonmischer (1.65), der Schnitt durch die Wanne (1.69, 1.70), die Hand mit den vier Zeichen (1.74 bis 1.79) und beide Nähte: zu A steht CLAUDE ohne Ruck am See, zu C lösen sich die Zeichen als Karten.

## Station D, Runde 1

Geprüft: 7:56 bis 11:10, Zeilen 3.01 bis 3.38 und 4.01 bis 4.23, dazu die Naht 4.23 → 4.24. 3.22 und 3.38 sind echte Clips und hier nur Platzhalter, nicht bewertet. Vorher habe ich die Scheiben der drei KIs durch die Figuren mit Logo-Kopf ersetzt, auch in Station E (4.24, 4.25, 4.43, 5.19, 5.20). Grundlage: Vorschau in halber Größe ohne Ton, Bögen, Streifen der Übergänge, Standbilder.
Werkzeuge, Stand vor der Ausbesserung, mit Figuren: `pruefen.mjs` in Stücken: vier Kanten (Anfang und Ende von 3.03 → 3.08 und von 3.28 → 3.29), Schrift lesbar, nichts zu kurz · `pruefen.py` 23 Sprünge, davon zwei echt (8:12,4 die Lampe fällt ruckartig, 10:56 die Leute am Tor tauschen die Reihenfolge), 0 Blitze, 1 harter Schnitt (Werbepause 3, gewollt), Bewegung Median 0,84 und p90 4,53, Stillstand 11,3 % (fast nur die zwei Platzhalter), Helligkeit 98.

Die Noten standen fest, bevor etwas geändert wurde (die Figuren waren da schon drin). Die zweite Spalte vergibt derselbe Kritiker nach seiner eigenen Ausbesserung, sie ist also nicht unabhängig.

| | Note | nach der Ausbesserung |
|---|---|---|
| Bild zeigt den Satz | 8 | 8,5 |
| Stil: Licht, Schatten, Form, Maßstab, Tiefe | 7,5 | 8 |
| Eigene Motive | 8,5 | 8,5 |
| Bewegung und Kamera | 7,5 | 8 |
| Übergänge | 7,5 | 8 |
| Abwechslung | 8,5 | 8,5 |
| **Gesamt** | **7** | **8** |

**Nach der Ausbesserung ist die Gesamtnote mindestens 8, kein Muss-Punkt offen.** Es trägt: das Treppenhaus als Atmosphäre, der Fingerabdruck, die Rechnung unter der Tür, die Nischen, die zu Briefkästen werden, der Blick aus dem Handschuhfach. Unter der 8 hielten die Station Hände in der Nahansicht und Übergänge, in denen dieselbe Figur zweimal im Bild stand.

### Motiv-Abgleich
Kein Treffer. Nahe dran: #126 plant in 2.38 ein Kinovordach mit Steckbuchstaben, hier steht es in 3.29/3.30. #126 ist noch nicht gebaut und sollte ausweichen. In `MOTIVE.md` stehen bei #130 noch „drei Cyan-Scheiben“.

### Die fünf schwächsten Szenen
**1. 3.37 Der Zeigefinger · 9:51**
Was stört: Der riesige Finger ist ein Schlauch ohne Gelenke, man liest ihn nicht als Hand.
Stattdessen: eine richtige zeigende Hand mit Daumen und eingerollten Fingern, hell gegen den dunklen Raum. **Umgesetzt.**
Code: `lib/s3_teile.mjs`, `riesenfinger`

**2. 4.07, 4.08 Die Schere · 10:18**
Was stört: Der Arm kommt aus dem Nichts, die Hand hält die Schere nicht. Ein grauer Balken Kleingedrucktes läuft quer durchs Gras auf dem Brief.
Stattdessen: Die Hand kommt von unten, fasst die Schere am Gelenk, dreht mit und nimmt sie nach rechts aus dem Bild. Das Kleingedruckte läuft auf die Bodenlinie der Halme. **Umgesetzt.**
Code: `lib/brief.mjs`; `scenes/s4a.mjs`

**3. 3.03 → 3.08 Aus dem Zimmer auf die Leiter · 8:12**
Was stört: Die drei KIs stehen im Übergang doppelt im Bild, die Lampe springt beim Loslassen, und die Skeptikerfigur steigt die Leiter mit hängenden Armen hinauf.
Stattdessen: Die drei kommen erst nach dem Übergang von links nach, die Lampe fällt aus der Hand, beide Arme greifen abwechselnd die Leiter. **Umgesetzt.**
Code: `scenes/s3.mjs`, `mitgehen`, `dachP`; `lib/s3_teile.mjs`, `kletterarme`, `dach`

**4. 4.23 → 4.24 Der Preisblock · 11:06**
Was stört: Der Block bleibt mitten am Hang stehen, und beim Wechsel zum Heft sind die drei KIs doppelt da.
Stattdessen: Sie schieben ihn über den Grat und verschwinden dahinter, erst dann kommt das Heft. **Umgesetzt.**
Code: `lib/s4a_teile.mjs`, `GRAT`, `ueberGrat`, `steilOrt`; `scenes/s4a.mjs`, `wegeP`

**5. 3.01, 3.02 Das Kostüm · 8:00**
Was stört: PLAYED BY US allein sagt ohne Ton nicht, wer gespielt wird.
Stattdessen: THE SKEPTIC, darunter PLAYED BY US. **Umgesetzt.**
Code: `lib/s3_teile.mjs`

### Muss
Keiner offen. Behoben wurden außer den fünf Szenen oben:
- 3.18, 3.19: „Du“ schwebte neben dem Abdruck in der Luft, jetzt stehst du mit Schatten auf der Erde.
- 3.21: SUN und VOLCANOES lagen auf dem Wort MEASURED, jetzt stehen sie unter ihrem Blatt.
- 3.27: Das Mikrofon verdeckte das R von RENT. 3.27 → 3.28: Das Glas war im Übergang zweimal da.
- 3.28 → 3.29: Die Münzen sprangen am Anfang des Übergangs.
- 3.30: „fails.“ stand doppelt über „Guilt“.
- 3.31 bis 3.33: Die Schnur der Wolke begann neben der Hand.
- 4.15 bis 4.17: Der ausgestreckte Arm der Skeptikerfigur war schwarz, jetzt pflaume.
- 4.19: Die Leute am Tor tauschten in einem einzigen Bild die Reihenfolge.

### Kann
- 3.03 → 3.08: An beiden Enden bleibt ein kleiner Versatz an der Skeptikerfigur (Anfang 13 Felder bis 14 von 255, Ende 12 Felder bis 22). `pruefen.mjs` meldet ihn weiter als Kante, im laufenden Bild ist er kaum zu sehen.
- Mehrere Figuren haben einen ovalen Fleck unter den Füßen statt eines gerichteten Schattens (3.02, 3.26, 3.31 bis 3.33, 3.36, 3.37, 4.21).
- 3.11 bis 3.17: viel leerer Boden, das Schild WARMER steht knapp am linken Rand.
- 3.12 und 4.21: deutlich mehr Korn als in den Nachbarbildern.
- 3.20: „Du“ verdeckst kurz CLIMATE in der Zeile unter dem Namen.
- 3.29: Das Kinoschild ist rund zwei Sekunden leer, bevor „Guilt“ einrastet.
- 3.35: Die Arme, die den Zettel zurückziehen, wirken wie Stummel.
- 4.15 bis 4.17: Die Haltung im Profil bleibt etwas steif, geändert ist nur die Farbe des Arms.
- `shots.md` und `MOTION.md` beschreiben noch Scheiben statt Figuren, das alte Schild und die alten Übergänge 3.03 → 3.08 und 4.23 → 4.24.

### Bleibt so
Fest mit einer, die nicht zieht · ein gemeinsamer Schatten der drei · Treppenhaus als Atmosphäre · Fingerabdruck und Daumen · Rechnung unter der Tür · Wolke an der Schnur · hundert Menschen von oben und der Topf · Nischen, die Briefkästen werden · Handschuhfach und der Blick daraus · zwei Hänge mit 60 Häusern · Tor, das nie zu war · zwei Wege.

### Selbst ausgebessert
Direkt in `scenes/s3.mjs`, `scenes/s4a.mjs`, `lib/s3_teile.mjs`, `lib/s4a_teile.mjs`, `lib/brief.mjs`, für die Figuren auch in `scenes/s4b.mjs`, `scenes/s5a.mjs`, `lib/s4b_teile.mjs`, `lib/s5a_teile.mjs`. Diff: `/tmp/f130-kritik-D/station-d-runde1.diff`. Name und Lage von `nahtCD` sind unverändert.
Die ganze Station und die geänderten Stellen aus Station E sind danach in Stücken neu gerendert und angesehen, einzelne Stellen später noch einmal. Die beiden echten Sprünge sind weg. `pruefen.mjs` meldet noch die Kante oben unter „Kann“ und bei 9:22,7 das Lauflicht am Kinoschild (2 Felder bis 8 von 255), dazu fehlende Bilder der echten Clips C4, C5 und C6, weil dort Platzhalter liegen.
Zahlen gegen `skript/faktencheck-v10.md`: 3.34/3.35 (37 und 4 von 100) und 4.13/4.14 (erst 2 von 60 und 1 von 60 Lichtern, dann 51 und 53, nach fünf Jahren noch 48) stimmen.

### Satz für Satz
| Zeile | was das Bild ohne Ton sagt | Urteil |
|---|---|---|
| 3.01 | Alle feiern, eine steht mit verschränkten Armen abseits | trifft genau |
| 3.02 | Du schlüpfst in den Mantel, THE SKEPTIC, PLAYED BY US | trifft genau, erst mit dem neuen Schild |
| 3.03, 3.04 | Eine Lampe im Gesicht, drei KIs nicken im Takt | trifft genau |
| 3.05 bis 3.07 | Ein gemeinsamer Schatten, ein gemeinsames Buch | trifft genau |
| 3.08 | Sie dreht den dreien den Rücken zu und steigt ins Freie | trifft, erst nach dem Umbau sauber |
| 3.09 | Links die Sonne, rechts dein Rauch, sie dazwischen | trifft genau |
| 3.10 | Eine Lampe über dem Haus wärmt jeden Stock | trifft genau |
| 3.11, 3.12 | Du gehst hinauf, ein Ballon steigt, dann ein Satellit | trifft |
| 3.13, 3.14 | Oben Reif, unten welkt die Pflanze | trifft genau |
| 3.15 bis 3.17 | Lampe aus, das Muster bleibt, eine Glasdecke staut die Wärme | trifft |
| 3.18, 3.19 | Die Spuren werden ein Fingerabdruck, dein Daumen passt | trifft genau |
| 3.20, 3.21 | Regale voller Messrollen, zwei fremde Abdrücke passen nicht | trifft |
| 3.23 | Dein Daumen ist rußig | trifft genau |
| 3.24, 3.25 | Eine endlose Rechnung schiebt sich zum fast leeren Mietglas | trifft genau |
| 3.26, 3.27 | Der Zeigefinger am Pult versinkt, Astra gibt das Wort weiter | trifft |
| 3.28 | Das Zitat auf der Mietquittung im Glas | trifft genau |
| 3.29, 3.30 | Gemini steckt zwei Wörter ans Kinoschild | trifft genau |
| 3.31 bis 3.33 | Eine Regenwolke an der Schnur, im Laden, am Flughafen, sie rührt sich nicht | trifft |
| 3.34, 3.35 | Viele Hände gehen hoch, im Topf liegt fast nichts | trifft genau |
| 3.36, 3.37 | Zwei Stühle im Gespräch, ein riesiger Finger, der Stuhl dreht sich weg | trifft, 3.37 erst nach dem Umbau |
| 4.01 | Unzählige leere Nischen, ein einziger Heiliger | trifft genau |
| 4.02 | Aus Nischen werden Briefkästen, die Post kommt von allein | trifft |
| 4.03 bis 4.06 | Ein gewöhnlicher Brief, auf dem Gras wächst, etwas teurer | trifft genau |
| 4.07, 4.08 | NO THANKS zum Abtrennen, die Schere wird weggelegt | trifft, erst nach dem Umbau |
| 4.09 bis 4.11 | Handschuhfach zu, Licht wandert, draußen ist Frühling | trifft genau |
| 4.12 bis 4.14 | Zwei Hänge, erst drei Lichter, dann fast alle, auch nach fünf Wintern | trifft genau |
| 4.15 bis 4.17 | Sie prüft den Brief am Kühlschranklicht, darin schläfst du | trifft genau |
| 4.18 bis 4.20 | Das Schloss hängt lose, wer will, geht durch | trifft genau |
| 4.21, 4.22 | Die Rechnung wird eine Stufe, du stolperst darüber | trifft genau |
| 4.23 | Die drei schieben PRICE vom bequemen Weg über den steilen Grat | trifft genau, erst nach dem Umbau |

## Figuren in Hook und 5.31 bis 5.33

Geändert am 30.12.: H.09, H.10, H.11, H.13, H.14 (`scenes/hook.mjs`, neu `lib/hook_figuren.mjs`, kleine Zusätze in `lib/hook_teile.mjs`) und 5.31 bis 5.33 (`scenes/s5b.mjs`, `lib/s5b_teile.mjs`). Texte, Timing und Satzbilder sind geblieben. Vorher und nachher verglichen als Streifen und als Standbilder in 1080p. Die Noten habe ich selbst auf die eigene Arbeit vergeben, ein fremder Blick steht noch aus.

| Szene | Befund | vorher (nur Köpfe) | nachher |
|---|---|---|---|
| H.09 | Die drei kommen hinter dem Tisch hoch, jeder Kopf steigt in seinen Ring. Bei „compete“ zeigen sie aufeinander, Funken an den Fingern. Wer genannt wird, meldet sich, sein Schild klappt auf dem Tisch hoch, am Ende streiten sie weiter. Ab etwa 0:38 sind alle drei Logos zu erkennen | 7 | 8,5 |
| H.10 | Sie stehen mit Schatten auf dem Papier: Claude und GPT Astra zeigen auf den Topf, Gemini reißt die Arme hoch, später schauen sie auf das kleine Haus. Etwas klein, der Topf bleibt die Hauptsache | 7 | 8 |
| H.11 | Jede steht in ihrer Nische und zeichnet auf einem Bogen vor der Brust. Weißer Bogen auf GPT Astras weißem Mantel trennt sich schwächer als bei den anderen | 7,5 | 8 |
| H.13 | Sie bringen ihre Bögen von den Seiten und zeigen darauf. Rechts stehen zwei dicht beieinander, GPT Astra nah am Bildrand | 7,5 | 8 |
| H.14 | Claude geht aus H.13 mit zur Wand, zeigt auf den letzten Hahn und verdeckt keinen der zehn. Er ersetzt das Logo neben dem Namen und ist mit 344 px die kleinste Figur | 8 | 8 |
| 5.31 bis 5.33 | Claude steht statt des Leuchtturms auf der Mole und leuchtet mit einer Hafenlampe Zeile für Zeile an, der Arm folgt dem Kegel | 7,5 | 8,5 |

**Gesamt für die geänderten Szenen: 8.**

- **Übergänge:** H.08 → H.09, H.09 → H.10, H.10 → H.11 und H.13 → H.14 Bild für Bild angesehen. H.15 → 1.01 in zwölf Standbildern: Das Dunkel schließt sich auch über Claude, niemand wird durchsichtig. `pruefen.mjs`: kein Sprung an den Nähten, Schrift lesbar, nichts unter y = 885. `pruefen.py`: Hook ohne Sprünge und Blitze. Am Kai ein gemeldeter Sprung bei 14:24.27, der auch vorher schon gemeldet wurde: Er liegt in der vorbeiziehenden Wolkenbank, im Ausschnitt ist nichts zu sehen.
- **Bewegung (Median):** 0:35 bis 1:06 von 0,42 auf 0,54, Stillstand von 7,3 auf 5,5 %. Das bleibt unter dem Ziel von 0,8, ist aber nicht hektisch. Kai 0,68 → 0,69.
- **Rechenzeit in 1080p (Median, nebenan liefen andere Renderer, Last 4 bis 5 auf 4 Kernen):** H.09 231 ms, H.10 225 ms, H.13 170 ms, H.14 141 ms, Kai 123 ms. **Über 250 ms:** H.11 mit 257 ms (vorher 192) und der Übergang H.09 → H.10 mit 271 ms (vorher 234). Einzelne Bilder liegen höher, beim ersten Zeichnen großer Flächen auch vorher schon.
- **Noch offen:** `docs/MOTION.md` und `docs/shots.md` beschreiben an diesen Stellen noch Scheiben und Leuchtfeuer.

## Station A, Runde 1

Geprüft: 1:05 bis 3:12, Zeilen 1.01 bis 1.38, dazu die Nähte H.16 → 1.01 und 1.38 → 1.39. 1.13 ist ein echter Clip und hier nur Platzhalter, nicht bewertet. Grundlage: Vorschau in halber Größe ohne Ton, Bögen, Streifen der Übergänge, Standbilder.
Werkzeuge vorher: `pruefen.mjs` in Stücken: SCHRIFT 1.06 (HEAT WARNING 23 px), KANTE am Anfang von 1.11 → 1.12 und am Ende von 1.28 → 1.29 · `pruefen.py`: 18 Sprünge, alle angesehen, harmlos (Zähler, Kreiskanten, Decke), 0 harte Schnitte, ohne Clip Bewegung Median 0,82 und p90 4,95, Stillstand 0,9 %, Helligkeit 94,8.
Werkzeuge nachher: `pruefen.mjs` ohne Kante und ohne Schriftfund, KURZ bei 1.01, 1.27, 1.28, 1.29, 1.32, 1.37 (0,8 bis 1,5 s) · `pruefen.py`: 25 Sprünge, nur stichprobenweise angesehen, dort harmlos, 0 harte Schnitte, ohne Clip Median 0,81 und p90 5,04, Stillstand 0,8 %, Helligkeit 94,3 (Ziel 79 bis 90).

Die erste Spalte stand fest, bevor etwas geändert wurde. Die zweite vergibt derselbe Kritiker nach seiner eigenen Ausbesserung, sie ist also nicht unabhängig.

| | Note vorher | nach der Ausbesserung |
|---|---|---|
| Bild zeigt den Satz | 8 | 8,5 |
| Stil: Licht, Schatten, Form, Maßstab, Tiefe | 8 | 8 |
| Eigene Motive | 8,5 | 8,5 |
| Bewegung und Kamera | 7,5 | 8 |
| Übergänge | 6,5 | 8 |
| Abwechslung | 8 | 8 |
| **Gesamt** | **7** | **8** |

Es tragen der Gasschleier, die Steppdecke, der Fluss aus Laternen und die Schichten. Unter der 8 hielten die Station vor allem Übergänge mit Doppelbelichtung oder einfarbigem Bild.

### Motiv-Abgleich
Alle Bilder eigen.

### Die fünf schwächsten Szenen (Stand vorher, alle fünf behoben)
**1. 1.36 → 1.37 Rampe · 3:06**
Was stört: rund 10 Bilder Doppelbelichtung mit zwei Figuren, danach liegt die Stange mit METHANE vor dem Gesicht.
Stattdessen: Der Rauchboden kippt, die Kamera fährt an ihm entlang, er geht in die Bretter der Rampe über. Die Hände liegen am Hebel, das Gesicht ist frei.
Code: `lib/s1a_teile.mjs` `kippwisch`

**2. 1.38 CO2 und See · 3:09**
Was stört: Rampe und Rauch laufen über CLAUDE, der Satz zu CO2 ist nicht zu verstehen.
Stattdessen: Der CO2-Beat hat etwa 1 s für sich, erst danach steigt der See.
Code: `scenes/s1a.mjs` `ramBild`

**3. 1.19 → 1.20 Goldsonne · 2:15**
Was stört: etwa 0,4 s lang ein rein gelbes Bild.
Stattdessen: Die Sonne füllt nie das ganze Bild, an den Seiten sieht man erst die Kellen, dann das Fenster.
Code: `lib/s1a_teile.mjs` `goldsonne`

**4. 1.04 → 1.05 Dach · 1:20**
Was stört: CLAUDE und GPT ASTRA werden durchsichtig, die Riegelschrift läuft angeschnitten aus dem Bild.
Stattdessen: Das Haus wächst mit weichem Saum von innen nach außen, die Riegelschrift erlischt vorher.
Code: `lib/s1a_teile.mjs` `dachfahrt`; `scenes/s1a.mjs` `bauCam`

**5. 1.12 Bericht von 2009 · 1:45**
Was stört: Titel „HEAT IN THE CITY“ und Balkendiagramm sind erfunden und sehen wie eine echte Quelle aus.
Stattdessen: nur REPORT, 2009 und graue Zeilen, dazu eine gezeichnete Stadt unter der Sonne ohne Titel und Zahlen. Das Straßenschild dreht sich um, seine Rückseite ist der Bericht.
Code: `lib/s1a_teile.mjs` `schildfaellt`

### Muss
Keiner offen.

### Kann
- 1.03: Die Leute stehen vor dem Riegel, das Stemmen ist kaum zu sehen.
- 1.18: Die Kelle bewegt sich ohne Hand.
- 1.21 → 1.22: Die Figuren sind etwa 5 Bilder lang überblendet.
- 1.24: Die Decke sieht aus der Nähe etwas nach Dachschindeln aus.
- 1.27 bis 1.29: drei sehr kurze Bilder hintereinander.
- 1.32 bis 1.35: 14 s dieselbe frontale Aufteilung, wenig Bewegung.
- Helligkeit etwas über dem Zielbereich.

### Bleibt so
Umschläge und drei KIs, Auftrag als Bauwerk, Haus mit Thermometer, Punkteweg wird Gehweg, Turnhalle, Fluss aus Laternen, schmelzende Schienen, Mauer am Fluss, Teppich über dem Kanalnetz, Goldrohr in den Topf, drei Kellen, Gasschleier, Decke mit Faden, Filmstreifen, Eisblöcke werden Gläser, Schichten.

### Selbst ausgebessert
Außer den fünf Szenen oben:
- 1.06: HEAT WARNING von 34 auf 64 px.
- 1.36: 1700s, 1800s, 1900s und 1950s sind weg, sie stehen weder im Skript noch im Faktencheck. Jetzt TODAY, 50, 100, 200 YEARS AGO als reine Zeitachse, dazu STAYS FOR CENTURIES (belegt). Die Figur steht links von der Schrift.
- 1.28 → 1.29: Kante weg, der Schwenk läuft weich aus, das Gas in den Rohren gleitet.
- 1.09: Pappbecher kleiner. 1.21: Sonne größer, Schrift frei von der Fenstersprosse. 1.22/1.23: Schleier wachsen als ganze Fahne. 1.31: Lücke in YEARS, NOT DECADES geschlossen. 1.35: Figur bleibt ganz im Bild.

Dateien: `scenes/s1a.mjs`, `lib/s1a_teile.mjs`. H.16 → 1.01 und 1.38 → 1.39 sind sauber. Die Tabelle Satz für Satz fehlt in diesem Abschnitt.

## Station C, Runde 1

Geprüft: 5:21 bis 7:58, Zeilen 2.01 bis 2.51 samt den Nähten 1.80 → 2.01 und 2.51 → 3.01. Grundlage: Vorschau in halber Größe ohne Ton, Bogen alle 0,5 s, Streifen aller Übergänge, 40 Standbilder. Nach dem Umbau ist die ganze Strecke neu gerechnet und noch einmal als Bogen angesehen, Bild für Bild nur die geänderten Übergänge. Alles in halber Größe, in 1080p nicht geprüft.
Die Noten der ersten Spalte standen fest, bevor etwas geändert wurde. Die zweite Spalte vergibt derselbe Kritiker nach seiner eigenen Ausbesserung, sie ist also nicht unabhängig.

Werkzeuge vorher: `pruefen.mjs` 3 KANTEN (1.80 → 2.01 Anfang und Ende, 2.51 → 3.01 Ende), SCHRIFT an 2.11, 2.39, 2.40, 2.44 · `pruefen.py` 8 Sprünge (1 echt: 7:56,8), 0 Blitze, 1 harter Schnitt (Werbepause 2, gewollt), Bewegung 0,81, p90 3,94, Stillstand 1,9 %, Helligkeit 90.
Werkzeuge nachher, in vier Stücken von 40 s: `pruefen.mjs` 1 KANTE (1.80 → 2.01, Anfang, liegt bei Station B), SCHRIFT nur noch an 2.39, 2.40 und 2.44, wo die Schrift aus dem Bild fährt, nachdem sie zu lesen war · `pruefen.py` 7 Sprünge, alle in Wischbewegungen, keiner echt, 0 Blitze, Bewegung 0,79 (knapp unter dem Ziel 0,8), p90 3,98, Stillstand 1,2 %, Helligkeit 90.

| | vorher | nachher |
|---|---|---|
| Bild zeigt den Satz | 7,5 | 8,5 |
| Stil: Licht, Schatten, Form, Maßstab, Tiefe | 7,5 | 8 |
| Eigene Motive | 8,5 | 8,5 |
| Bewegung und Kamera | 7,5 | 8 |
| Übergänge | 7 | 8 |
| Abwechslung | 8,5 | 8,5 |
| **Gesamt** | **7,5** | **8** |

Die Ideen trugen von Anfang an, gestört haben abgeschnittene Köpfe, zu lange Arme und Dinge, die man erst erraten musste. Nach dem Umbau ist die Station sendefähig, offen ist nur der Anfang der Naht 1.80 → 2.01 in der Datei von Station B.

### Motiv-Abgleich
Kein Treffer. Verwandt, aber anderer Ort und andere Aussage: #110 Zapfsäule ONE GOOD ANSWER und Briefkästen 1 IN 4, #129 Emailletopf THE POT und Insel aus Briefkästen, #117 und #131 Treppen.

### Die fünf schwächsten Szenen (Stand vorher, alle fünf behoben)
**1. 2.07 Die Vorstadt · 5:35 bis 5:38**
Was stört: In den hinteren Reihen liegen die Kellerlichter mitten auf den Dächern davor, „basements“ ist nicht zu lesen.
Jetzt: Der Blick ist steiler, in vier Reihen sieht man unter jedem Haus das Kellerfenster. Verdeckte Fenster bleiben aus, der Schein liegt nur noch auf Wand und Schnee.
Code: `lib/s2_teile.mjs` `VORSTADT`, `REIHE`, `freieFenster`, `vorstadtbild`.

**2. 2.42 Other people's money · 7:15 bis 7:21**
Was stört: Die Beutel sehen aus wie gestapelte Steine.
Jetzt: Zugebundene Säcke mit Schnur und $, sechs je Turm. Sie fallen zusammen, und die Mulden mit 2050 sinken mit.
Code: `beutel`, `beutelturm`.

**3. 2.25, 2.27 bis 2.31 Kreide · 6:35 bis 6:51**
Was stört: Die Arme werden doppelt so lang wie der Körper und liegen über dem Logo. Die Kreide hat aus der Nähe Striche wie eine Straßenmarkierung.
Jetzt: Gemini geht mit dem Kreis mit. An der langen Wand steckt die Kreide in einem Halter, der Arm behält seine Länge. Die Kreide hat Korn und einen rauen Rand, die Wand ist ruhig.
Code: `KREISORT`, `kreideausgabe`, `jahreswand` (`stab`), `kreidestrich`, `tafelwand`.

**4. 2.12, 2.13, 2.35 Abgeschnittene Köpfe · 5:52 und 6:58**
Was stört: Dein Kopf ist oben ab, dazu flache blassgelbe Ärmel.
Jetzt: Der Kopf bleibt im Bild, die Ärmel passen zum Mantel.
Code: `scenes/s2.mjs` `stufeCam`, `wettCam`, `lib/s2_teile.mjs` `mensch`.

**5. 2.32 Mehr als zehn Jahre später · 6:51 bis 6:54**
Was stört: Die Figuren sind winzig, oben und unten ist alles leer, die Wand zeigt ein gespiegeltes Streifenmuster.
Jetzt: Näher dran, nur Geminis 2050 und Claudes 2063, darüber eine Kreideklammer mit 13 YEARS LATER.
Code: `abseitsCam`, `jahreswand`.

### Muss
**Offen, in der Datei von Station B:** 1.80 → 2.01, 5:21,05. Karten und goldener Tropfen springen am Anfang der Naht auf. In `lib/s1b_teile.mjs`, `nahtBC`:
- `ctx.globalAlpha *= weg;` vor `plankarte` wird `ctx.globalAlpha *= weg * s2(lin(0, 0.16, u));`
- `tropfen(ctx, 1390, 560, 46, { schein: 1 });` wird `tropfen(ctx, 1390, 560, 46, { schein: 1, a: s2(lin(0, 0.3, u)) });`

In einer Kopie erprobt: `pruefen.mjs` meldet dann von 5:17 bis 5:27 nichts mehr. Hier nicht eingebaut, weil die Datei zu Station B gehört.

Behoben, außer den fünf Szenen oben:
- 2.05, 2.06: Die Trennlinien der Drittel laufen nicht mehr durch die Zeichen, nur Marken am Rand.
- 2.11 → 2.12: kein leeres cremefarbenes Bild mehr, das Blatt ist schmaler und bedruckt.
- 2.13 → 2.14: keine Doppelbelichtung mehr, das neue Bild geht genau auf den beiden Blättern auf.
- 2.17 → 2.18: Die Kellerdecke endet nicht mehr mit harter Kante im Himmel.
- 2.30: Das Baby hat ein lesbares Gesicht, Mütze und Ohr.
- 2.36: Die Jahreszahlen stehen auf Schildern am Fuß der Mulden, nicht mehr halb auf der Öffnung.
- 1.80 → 2.01, Ende: Der doppelte Schein des Tropfens klingt aus.
- 2.51 → 3.01: Die Frau steht am Ende genau da, wo 3.01 sie zeichnet (`nahtZuD`).

### Kann
- 13 YEARS LATER in 2.32 steht nicht im Skript, dort heißt es „more than ten years later“. Die Zahl folgt aus 2063 minus 2050. Wer es lieber beim Wortlaut lässt, tauscht nur den Text in `jahreswand`.
- 2.47, 2.49: Claude und Gemini stehen am Rand und sind zum Teil vom Deckel verdeckt. `werkzeugkasten`.
- 2.48: Der Rauch wirkt etwas fest, fast wie Felsen. `rauchbild`.
- 2.19, 2.20: Die obere Bildhälfte ist leer.
- 2.17 → 2.18: Etwa vier Bilder lang liegt links noch ein blasser Streifen der Höhle im Himmel. Fällt im Lauf kaum auf.
- 2.04, 2.23, 2.31, 2.39, 2.47 stehen ohne Übergang nur 0,8 bis 1,2 s, 2.23 und 2.39 bleiben dabei im selben Bild.
- Rechenzeit in halber Größe im Mittel 180 bis 250 ms je Bild. Die einzelnen Bilder um 310 ms sind nicht beschleunigt.
- `docs/MOTION.md` beschreibt bei 2.22 → 2.23 noch die Staubbank (jetzt fällt der letzte Tropfen), bei 2.27 bis 2.31 die Kreide in der Hand und bei 2.42 die Beutel als Stapel.

### Bleibt so
Der Riesentopf (2.04), die Flamme geht aus (2.08), die Treppe (2.09), die Münze im Schnitt (2.15), der Goldregen (2.16), die einsame Zapfsäule (2.18), der Topfgrund mit den drei Köpfen (2.21, 2.22), die Erde als Herdplatte (2.26), die Murmelbahn mit den Zitaten (2.38 bis 2.40), die dreizehn Sonnen (2.43, 2.44), wir im Spiegel (2.50), das Seil durch die Jahreszeiten (2.51) und die Übergänge mit Münze, Schlauch, Bettchen und Zug.

### Selbst ausgebessert
Außer den Muss-Punkten: 2.03 Klangringe nur noch auf dem Blech. 2.11 GAS blendet aus, bevor es am Rand hängt. 2.14 heller, die Hand ist besser zu sehen. 2.22 → 2.23 statt unscharfer Staubwolken fällt der letzte Tropfen, darin liegt schon der Hahn. 2.27 langsame Fahrt statt Stillstand. 2.33, 2.34 Namen hell auf dunklen Schildern und über der Untertitelzone. 2.47 bis 2.50 Hammer, Schraubendreher und Schlüssel im Deckel, ein Schloss statt der zwei gelben Lampen, der Kasten steht auf einer Werkbank.

Dateien: `scenes/s2.mjs`, `lib/s2_teile.mjs`. Nichts an anderen Stationen geändert.

### Satz für Satz, Stand nachher
| Zeile | Ohne Ton zu sehen | Trifft |
|---|---|---|
| 2.01, 2.02 | Kartenhaus aus den vier Zeichen, das Dach rutscht ab, drei KIs klopfen es ab | trifft genau |
| 2.03 | Claude klopft an den Topf, er ist fast leer | trifft genau |
| 2.04 | Schiff, Hochhaus, Schloss und Zug passen in den Topf | trifft genau |
| 2.05, 2.06 | Ein Topf füllt ein Drittel der Rinne, zwei fehlen | trifft genau |
| 2.07 | Unter jedem Haus geht ein Kellerlicht an | trifft genau, erst nach dem Umbau |
| 2.08 | Die Ofenflamme geht aus, der Raum wird kalt | trifft genau |
| 2.09 | Der Handwerker hält oben an der Treppe zwei Blätter hoch | trifft genau |
| 2.10, 2.11 | Der Ofen brennt am Gasrohr, die Pumpe dreht nur | trifft genau |
| 2.12, 2.13 | Du frierst über den beiden Blättern, der kleine Globus bleibt unbeachtet | trifft genau |
| 2.14 | Zwei Preise als Stufen, der Finger nimmt die niedrigere | trifft genau |
| 2.15 | Du liest, die Münze fällt durch den Spalt in den zweiten Topf | trifft genau |
| 2.16, 2.17 | Aus allen Kellern regnet Gold, der dritte Topf bleibt leer | trifft genau |
| 2.18 | Claude leuchtet eine Zapfsäule an | trifft genau |
| 2.19 | Gold läuft von den Ämtern in die Preistafel, Öl, Gas und Kohle werden billiger | trifft genau |
| 2.20 | Derselbe Schlauch füllt Briefkästen, danach steigt der Preis | trifft genau |
| 2.21, 2.22 | Auf dem Topfgrund tropft es, dann nichts mehr | trifft genau |
| 2.23, 2.24 | Das Rad dreht langsam, das Wasser steigt | trifft genau |
| 2.25 | Du verteilst Kreide an drei KIs | trifft genau |
| 2.26 | Die Erde glüht als Herdplatte | trifft genau |
| 2.27 bis 2.29 | Zweimal 2050, beide verbeugen sich im Lampenlicht | trifft genau |
| 2.30 | Aus dem Bettchen wird das erste eigene Zimmer | trifft genau |
| 2.31, 2.32 | Claude schreibt 2063, weit weg von 2050 | trifft genau |
| 2.33, 2.34 | Drei Rivalen im Ring, jeder unter seiner Zahl | trifft genau |
| 2.35 bis 2.40 | Astra und Gemini schicken ihre Murmeln zu Claudes 2063 | trifft genau |
| 2.41 | Drei Murmeln in einer Mulde, zwei leer | trifft genau |
| 2.42 | Die Geldsäcke unter 2050 fallen zusammen | trifft genau, erst nach dem Umbau |
| 2.43, 2.44 | Dreizehn Sonnen zwischen 2050 und 2063, das Feld verdorrt | trifft genau |
| 2.45 | THE PLAN kommt als Zug, aber LATE | trifft genau |
| 2.46 | Zehn Hähne, einer tropft noch | trifft genau |
| 2.47 | Das Werkzeug liegt da | trifft |
| 2.48 | Winzige Maschine vor einem Berg aus CO₂ | trifft, Rauch etwas fest |
| 2.49, 2.50 | Fast alle Fächer leuchten, im Spiegel stehen wir | trifft genau |
| 2.51 | Einer nach dem anderen lässt das Seil los, eine verschränkt die Arme | trifft genau |

## Station G, Runde 1

Geprüft: 16:43 bis 19:28, Zeilen 7.01 bis 7.35, S.01 bis S.15 und das Endbild, dazu die Naht 6.36 → 7.01. Der Clip in 7.31 ist ein Platzhalter und nicht benotet. Grundlage: Vorschau in halber Größe ohne Ton, Bogen alle 0,5 s, alle 28 Übergänge als Streifen (jedes 3. Bild, S.06 Bild für Bild), Standbilder, zwei davon in 1080p.
Werkzeuge vorher: `pruefen.mjs` 5 KANTE, 2 SCHRIFT, 5 KURZ · `pruefen.py` 6 Sprünge, 0 Blitze, 0 harte Schnitte, Bewegung Median 0,80 und p90 4,15, Stillstand 5,4 %, Helligkeit 91.
Werkzeuge nachher: `pruefen.mjs` 4 KANTE, 0 SCHRIFT, 5 KURZ (Erklärung unten) · `pruefen.py` 3 Sprünge (alle harmlos: Kühlschranktür, Clip-Platzhalter, Blende um das Handrad), Bewegung 0,78 und 4,10, Stillstand 6,1 %, Helligkeit 92,7 (#123: 79 bis 90, der Morgen am Schluss ist hell).

Die Noten standen fest, bevor etwas geändert wurde. Die zweite Spalte vergibt derselbe Kritiker nach seiner eigenen Ausbesserung, sie ist also nicht unabhängig.

| | Note | nach der Ausbesserung |
|---|---|---|
| Bild zeigt den Satz | 8 | 8,5 |
| Stil: Licht, Schatten, Form, Maßstab, Tiefe | 7,5 | 8,5 |
| Eigene Motive | 8,5 | 8,5 |
| Bewegung und Kamera | 7,5 | 8 |
| Übergänge | 8,5 | 8,5 |
| Abwechslung | 8 | 8 |
| **Gesamt** | **7,5** | **8** |

**Nach der Ausbesserung Gesamt 8, kein Muss-Punkt offen.** Es trägt: die gestrickte Decke HALF über der Erde, das halbe Rad, das zum Handrad wird, die Menge mit dem Himmel als Sprungtuch, das Fenster, um das ein Zimmer altert, die Leiter zum Handrad.

### Motiv-Abgleich
Kein Treffer. Nahe dran: #126 hat eine endlose Wand aus Haustüren (hier Schranktüren mit Griffen, eine ist ein Kühlschrank), #120 ein Strickstück mit falscher Masche (hier eine Decke für die Erde), #129 einen Emailletopf THE POT (hier das feste goldene Zeichen dieses Films).

### Die fünf schwächsten Szenen
**1. S.10 bis S.12 Das Kind am Handrad · 18:59**
Was stört: Alle auf der Leiter halten die Hände neben die Ohren, keiner hält sich fest. Das Kind steht neben dem Rad, statt es zu drehen. Das ist der Moment, der um das Abo bittet.
Stattdessen: Jeder lehnt mit der Leiter und greift beide Holme. Das Kind ist größer, kommt auf „the window“ oben an, hat die rechte Hand am Radkranz, winkt mit der linken herunter und zieht das Rad auf „Subscribe“ mit. **Umgesetzt.**
Code: `lib/s7_teile.mjs`, `handrad`; `scenes/ss.mjs`, `rad`

**2. Endbild · 19:14 bis 19:28**
Was stört: Die Wanne füllt das ganze Bild, zwei Kacheln hätten keinen Platz. Die Leute auf der Leiter sind Staubkörner.
Stattdessen: Kamera weiter weg, ganze Wanne unten, oben freier Himmel für zwei Kacheln: links x 150 bis 690, rechts x 1230 bis 1770, je y 40 bis 344. Die Leute sind anderthalbmal so groß und stehen auf der Leiter. **Umgesetzt.**
Code: `scenes/ss.mjs`, `endCam`, `ALLE`

**3. 7.19 Das Loch im Himmel · 17:36**
Was stört: Der Strahl ist ein beiger Block mit gerader Oberkante, er liest sich wie eine offene Tür. Die Sonne ist nicht zu sehen, du schwebst über dem Dach.
Stattdessen: Die Sonne steht im Bild, ihr Lichtkegel geht durch das Loch bis aufs Dach, du stehst auf der Schräge. **Umgesetzt.**
Code: `lib/s7_teile.mjs`, `kuehlwelt`, `HIMMEL7`

**4. 7.24 Der gemeinsame Topf · 17:53**
Was stört: Die Kelle gießt neben den Topf auf den Boden, dahinter gehen ohne Grund Kühlschränke an.
Stattdessen: Was sie ausgießt, läuft als goldene Bahn an der Wand entlang, die Schränke gehen von dort nach außen an. **Umgesetzt.**
Code: `lib/s7_teile.mjs`, `topftisch`, `rinnt`

**5. S.06 Die Rückfahrt · 18:49**
Was stört: Gras wird zu dicken Balken, das Haus schwebt.
Stattdessen: keine Halme in der Nähe, das Haus steht auf einem Hügel. **Umgesetzt.**
Code: `lib/s7_teile.mjs`, `rueckfahrt`; `lib/wanne.mjs`, neue Angabe `gras` (ohne Angabe wie bisher)

### Muss
Alle erledigt. Außer den fünf Szenen:
- S.03 → S.04: Die Figur sprang im ersten Bild heller. Behoben, die KANTE ist weg.
- 7.17: Der halbe Hahn lag auf zwei Fotos. Er hängt jetzt dazwischen, das Wasser läuft erst, wenn er hängt.
- 7.14, 7.15: Mit 14 war die Person so groß wie mit 50. Jetzt ist sie kleiner.
- 7.21: CHINA und INDIA waren zu dunkel. Größer und heller.
- S.02: Beim Vorhang hielt sich das Kind die Ohren zu. Es greift jetzt über dem Kopf in die Bahnen.
- S.07: Der blasse Mond blieb in der Morgensonne stehen. Bei „tap“ ist es jetzt ganz Morgen.

### Bleibt von den Werkzeugen, angesehen und harmlos
- KANTE 7.18 → 7.19 (19 Felder) und 7.19 → 7.20 (2 Felder): das ziehende Gas. Die Bewegung davor und danach ist gleich groß. 7.32 → 7.33 und S.06 → S.08: je ein Feld am unteren Rand.
- KURZ 7.25, 7.26, 7.28, 7.32, 7.33: kurze Sätze, jedes Bild hat nur einen Gedanken. 7.32 hat durch einen kürzeren Übergang 0,1 s mehr.
- Stillstand: nur der Clip-Platzhalter und der dunkle Anfang der Naht mit dem Zettel.

### Kann
- 7.19 → 7.20 und 7.25 → 7.26 rechnen langsam (gut 1 s je Bild), im Bild sieht man davon nichts.
- 7.08: Der dunkle weiche Klotz unten rechts sagt nichts, er könnte weg.
- 7.35: Der Topf steht schon bei „saints“ da. Erst auf „pot“ wäre er stärker.
- Nach dem Einsetzen des echten Clips 7.30 → 7.31 → 7.32 noch einmal ansehen.

### Bleibt so
Decke und Knäuel · Rad mit Spinnennetz und der Zeiger zum Handrad · Fliesen als Zeitachse mit +10 und +20 YEARS · Fernsehladen HALF · Röhre, deren letzter Punkt in den Topf fällt · der Ring um die Erde · Milch wird Schnee · Kathedrale mit dem leuchtenden Topf · Vorhang, Fenster und das alternde Zimmer · die Leiter aus Licht · SUBSCRIBE, das zum Rad am Papiermodell wird.

## Clips eingesetzt · 31.12.
- Sechs echte Clips im Film angesehen (Einflug, Bild, Name, Ausflug), auch 7.30 → 7.31 → 7.32. Burned-in-Logos, Namensschilder und die rote Uhr sind weggeschnitten.
- Behoben: Vor dem ersten Wort stand das Clipbild bis zu 2,3 s still. Jetzt laufen 2,5 s der Quelle stumm davor (`lead` in `film.mjs`). Bei 7.30 → 7.31 fehlte das Bild im Übergang, weil der Bausatz erst 1,5 s vorher lud, jetzt 3 s.
- Endrender 2 verworfen: `data/rows.json` hatte noch die Zeiten ohne Clips, die Bilder kamen ab 1:54 um 0,35 bis 2,8 s zu früh (aufgefallen durch `pruefen.py`). `audio/rerun.sh` ruft jetzt `shotliste.py` selbst auf.
- Wortlaut aus dem fertigen Mix zurückgeschrieben: stimmt mit den Untertiteln überein.

**Motion-Kritik ✓ – frei zum Render**
