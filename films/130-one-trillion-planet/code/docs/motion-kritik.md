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
