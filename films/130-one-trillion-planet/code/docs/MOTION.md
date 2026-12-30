# Film #130 · I Gave 3 AIs $1 Trillion a Year to Fix the Planet · Bewegungsplan

Skript `vo-v11`, freigegeben von Lino am 30.12.2026. Bildliste: [`shots.md`](shots.md), erzeugt aus [`pictures.tsv`](pictures.tsv). Hier steht, was die Bilder zusammenhält.

## Leitgedanke
*We know where the tap is.* Der Plan ist einfach. Ob wir den Hahn ganz zudrehen, liegt an uns.

## Leitbild
Die Wanne: eine riesige weiße Wanne auf Löwenfüßen steht wie ein Gebirge in der Nacht, darüber ein Messinghahn so groß wie ein Kran, du winzig am Rand. Die Wanne ist die Luft, das Wasser das CO2. Jedes Mal weiter erzählt:

| Satz | Zustand |
|---|---|
| „Think of a bathtub.“ | erstes Mal ganz, der Hahn läuft voll, das Wasser dunkel |
| „A half-closed tap still fills the bath.“ | Rand und Fliesen: es steigt weiter |
| „the water stops rising“ | Querschnitt: Linie steht still |
| „the water keeps rising“ (Akt 2) | noch zwei Fliesenreihen verschwinden |
| „The tub is still full“ (Akt 6) | Schlammränder, Teelöffel, trockener Rand über dem Wasser |
| „With half the plan“ (Akt 7) | halber Strahl, die Fliesen sind die Zeitachse |
| „We know where the tap is.“ bis Endbild | Morgenlicht, dein Haus winzig am Rand, viele Leute auf der Leiter zum Handrad |

## Zweites Hauptbild
Der goldene Topf: ein Suppentopf mit zwei Henkeln, das Geld. Haushoch bei „an extra trillion dollars“ → ein Viertel und die Hälfte werden herausgeschöpft → er klingt hohl, zwei gestrichelte Töpfe fehlen (es braucht drei) → der zweite füllt sich aus den Kellern → der dritte bleibt fast leer → am Schluss steht derselbe Topf klein auf einem gemeinsamen Tisch (Kühlschränke, Ozon) und leuchtet allein in der Kathedrale: „It took a pot.“ Er ist breit, niedrig, mit zwei Henkeln und Deckel, nie ein Krug.

## Bewegung
| | |
|---|---|
| Tempo | ruhig, von der Stimme geführt; ein Bild pro Motiv, im Mittel gut 5 s; Zeilen mit Marke B sind Beats im laufenden Bild; Sätze über 5 s haben zwei bis drei Beats auf ihr Wort |
| Kurven | Kamera `q4`, Landungen `xo`, Überschwingen nur bei Dingen, die einrasten (Handrad, Magnet, Schalter) |
| Physik | Wasser ist dunkel, schwer und langsam; Gold fließt zäh wie Honig; Stoff atmet; Papier fällt weich; Rauch und Methan sind Schleier, die sich legen |
| Schrift | Zitate Wort für Wort im Takt der Stimme, der Name von Anfang an darunter |
| Übergänge | ein Ding aus Bild A wird zur Form in Bild B; harte Schnitte nur an den fünf Werbepausen und bei echten Clips |
| Kamera | atmet immer, keine Reißschwenks, Endbild 15 s fast still |

## Farben
Nachtblau und Indigo = Welt und Wasser · Amber und Gold = Hitze am Menschen, Licht, Geld · Cyan = nur die drei Maschinen · Creme = Papier, Emaille, Schrift. Kein Rot, auch Hitze ist Amber bis Weißgold. Grün nur gedämpft (Blätter), nie als Leitfarbe.

| Station | Farbwelt |
|---|---|
| Hook | heiße Nacht: Amber gegen tiefes Blauschwarz |
| 1 | kühle blaue Nacht, Emaille-Weiß, am Schluss erste Dämmerung |
| 2 | Januar: Schiefer und Violett, Kellerlicht |
| 3 | hoher klarer Himmel, Petrol bis Tinte |
| 4 | Lösung: das kleine Licht im Handschuhfach, dann heller Mittag in Creme und Sonnengold |
| 5 | Weirton in Kupferglut, dann Regenblau in China |
| 6 | geteiltes Bild: links Glut, rechts mildes Blau |
| 7 | Garage bei Nacht, Kühlschranklicht |
| Schluss | Nacht, dann Morgen |

**Mäntel, eine Farbe je Person für den ganzen Film:** Gelb = „du“, auch als Arbeiter am Kohlekraftwerk. Orange = Dot Gilliam (der Mann aus Weirton, ohne Gesicht). Pflaume = die Skeptikerfigur, seit „PLAYED BY US“ sichtbar ein Kostüm; am Schluss von Akt 6 hält sie dir den Mantel hin. Der Teenager im Schluss: helles Schlafshirt in Creme. Alle anderen dunkel (Indigo, Schiefer, Petrol).

**Die drei Maschinen**, immer Cyan-Scheiben, am Bau unterscheidbar und immer mit Namen: CLAUDE = ein dicker Ring. GEMINI = zwei verschränkte Ringe. GPT ASTRA = eine Scheibe mit einem Punkt auf einer Umlaufbahn. Ein gemeinsames Bauteil in `lib/zeichen.mjs`, keine Logos.

## Feste Zeichen, gemeinsame Bauteile
`lib/zeichen.mjs` (baut der Hook-Agent, alle anderen benutzen es): die drei Maschinen, der goldene Topf mit Füllstand, der Messinghahn mit Handrad, die Wand mit zehn Hähnen, der Vorhang. `lib/wanne.mjs` (baut der Agent von Station 1): die Wanne ganz, im Schnitt und der Fliesenrand. `lib/plan.mjs` (Station B): die vier Zeichen in Tinte auf dem Handrücken. `lib/brief.mjs` (Station D): Brief und Handschuhfach.

## Bau-Stationen
| Agent | Abschnitte | Datei | Wow-Moment |
|---|---|---|---|
| A0 | Hook | `scenes/hook.mjs` | „two billion“: die Glut läuft wie ein Brandloch um den Äquator |
| A | 1 bis „CO2 decides where it ends.“ | `scenes/s1a.mjs` | die Schleier aus Bohrloch, Rohr und Müllberg |
| B | 1 ab „Claude found a picture for it.“ | `scenes/s1b.mjs` | die Wanne |
| C | 2 | `scenes/s2.mjs` | der zweite Topf füllt sich aus tausend Kellern; dreizehn Sonnen |
| D | 3 und 4 bis „cheaper way, too.“ | `scenes/s3.mjs`, `scenes/s4a.mjs` | der Fingerabdruck |
| E | 4 ab „That lesson came from“ und 5 bis zum Zitat über die Stadt | `scenes/s4b.mjs`, `scenes/s5a.mjs` | zwölftausend Stirnlampen, dann fünfhundert |
| F | 5 ab „That leaves the question“ und 6 | `scenes/s5b.mjs`, `scenes/s6.mjs` | ein Bett in zwei Welten |
| G | 7 und Schluss | `scenes/s7.mjs`, `scenes/ss.mjs` | die Wanne im Morgenlicht |

Reihenfolge: Hook zuerst, vom Kritiker abgenommen. Danach je zwei gleichzeitig, nie Nachbarn: A + C, B + D, E + G, F.

## Nähte
| Grenze | letztes Bild | erstes Bild | Ding, das bleibt | Hintergrund | Übergang zeichnet |
|---|---|---|---|---|---|
| Hook → 1 | du vor der Wand mit zehn Hähnen, Hand am Rad des letzten, der goldene Tropfen hängt bei x 1390, y 560, 46 px hoch | drei Umschläge, der Tropfen ist das Siegel des mittleren (Mitte x 960, y 470) | goldener Tropfen, `P.gold` | dunkle Wand `#0b1030` | Hook-Agent (`out` von „Why, if they all agree?“), Ziel ist eine Zeichnung `umschlaege(ctx, t)` in `lib/naht.mjs`, die Agent A als erstes Bild übernimmt |
| A → B | Rampe von der Seite, unten CO2 als dunkler See am Ende der Rampe, Seekante y 700 quer durchs Bild | dieselbe dunkle Wasserfläche, Kante y 700, die Scheibe CLAUDE spiegelt sich bei x 960, y 800 | Wasserkante y 700, Farbe `#10204f` | Nacht `P.ink` | Agent B |
| B → C | die Wand mit zehn Hähnen, davor deine Hand mit den vier Zeichen, der goldene Tropfen bei x 1390, y 560 | Kartenhaus aus den vier Zeichen, eine goldene Lampe bei x 1390, y 560 | Goldlicht an dieser Stelle | `#0b1030` | Agent B mit eigener Zeichnung des Kartenhauses aus `lib/naht.mjs` (baut C) |
| C → D | Menge zieht am Seil, der letzte Mensch am rechten Rand verschränkt die Arme (x 1500, Kopf y 380, Fuß y 850, Mantel pflaume) | dieselbe Person an derselben Stelle auf einem Gartenfest | die Person | links dunkel, rechts Lampions | Agent D |
| D → E | zwei Wege, der Preis rollt hinüber; die Skeptikerfigur steht bei x 620, Fuß y 850 | sie sitzt am Tisch der drei Maschinen, Kopf x 620, y 430 | Skeptikerfigur | Creme bis Abendblau | Agent E |
| E → F | Main Street mit dem Zitat an der Ziegelwand, Laternen an, eine davon bei x 960, y 300, 60 px | Flutlicht über der Tribüne, x 960, y 300 | rundes Licht 60 px | `#14183f` | Agent F |
| F → G | die Skeptikerfigur hält dir den Mantel hin, darin der Zettel (Mitte x 960, y 520, 320 × 210) | die zwei Buchhälften stehen links und rechts, du in der Mitte mit dem Zettel | der Zettel | Tinte | Agent G |

Die Bilder an der Naht zeichnet der, der links genannt ist, genau nach dieser Tabelle; der andere darf sie importieren, nicht ändern.

## Übergangskarte
In `pictures.tsv` steht nach dem Zeichen ⇐ das Ding, das sich verwandelt. Fehlt es, entwirft es der Bau-Agent und trägt es hier ein. Dasselbe Ding trägt nie zweimal.

| von | nach | was sich verwandelt |
|---|---|---|
| H.02 | H.03 | die zwei Stoffbahnen schrumpfen: die linke wird der einzige Schattenstreif, die rechte das dunkle Eckhaus, der Spalt wird der Tag |
| H.03 | H.04 | der Schattenstreif klappt auf und ist das dunkle Zimmer von der Bettkante aus: wo der Hund lag, liegt groß ein Kopf mit nassem Tuch |
| H.04 | H.05 | im selben Bild: der Lichtstreif auf dem Laken, inzwischen bernsteinfarben, reißt als Trockenerde auf und wächst nach allen Seiten |
| H.05 | H.06 | die Trockenerde kippt nach hinten und wird der Ackerboden |
| H.06 | H.07 | der Hügel wächst zum gestickten Kartentuch dicht vor uns, der Zug zerstreut sich zu seinen Stichen, die Sonne brennt sich als erste Glutstelle in den Sudan |
| H.07 | H.08 | im selben Bild: aus den Glutstellen Mali und Sudan läuft der Brand los, die Kamera zieht zurück, bis der ganze runde Tisch zu sehen ist, dann erst kommst du von links dazu |
| H.08 | H.09 | im selben Bild: der Brandrand hebt sich als drei Ringe ab, aus Glut wird Cyan, aus den Ringen werden die Scheiben |
| H.09 | H.10 | die Tischplatte wird die Öffnung des Topfs, die hängende Decke sein goldener Bauch |
| H.10 | H.11 | im selben Bild: drei Faltlinien laufen durch das Papier, daran stellen sich die Wandschirme auf |
| H.11 | H.12 | das ganze Bild faltet sich wie ein Wandschirm zur Seite, dahinter das All |
| H.12 | H.13 | Rahmen und Griff fallen, das Glas des Spiegels wird der Leuchtkreis |
| H.13 | H.14 | die Linien der Pläne werden die Rohre an der Wand, der Leuchtkreis schrumpft zum goldenen Tropfen |
| H.15 | 1.01 | der goldene Tropfen wandert von (1390, 560) nach (960, 470) und wird das Siegel des mittleren Umschlags |
| 4.23 | 4.24 | die Skeptikerfigur bleibt sitzen, Kopf bei x 620, y 430, aus Creme wird Abendblau (`nahtDE` in `lib/s4b_teile.mjs`, zu benutzen von Station D) |
| 4.25 | 4.26 | im großen Heft fahren wir in die freie Zeile hinein, sie wird die Zeile, in die du schreibst |
| 4.28 | 4.29 | die Heftseite sinkt als Bogen Papier auf die Dielen, der goldene Knopf richtet sich auf und wird die Papierwanne |
| 4.31 | 4.32 | der Zettel WAITLIST an der Wand ist das Fenster im Mittagszimmer |
| 4.33 | 4.34 | das Zifferblatt der Wanduhr ist die Anzeige des Stromzählers |
| 4.34 | 4.35 | die Anzeige des Zählers ist eine Solarplatte im Meer |
| 4.35 | 4.36 | die Sonne ist das Bullauge der Waschmaschine, von innen gesehen |
| 4.36 | 4.38 | im selben Bild: die Trommel wird der Geschirrspüler, sein Sprüharm fegt den Boden frei und wird die Steckerleiste |
| 4.38 | 4.39 | wir folgen dem Kabel der Leiste nach unten, es liegt als Küstenlinie um Australien weiter |
| 4.39 | 4.40 | der Schlüsselbund mit RENTED ist die Wäschespinne im Hof |
| 4.42 | 4.43 | die Glühbirne ist die Mittagssonne auf Claudes Bogen |
| 4.44 | 4.45 | das Wohnzimmerfenster schrumpft zum einzigen hellen Fenster am anderen Ufer |
| 4.47 | 4.48 | der Aufnäher MY JOB ist das erste Feld auf dem Werkshof |
| 4.50 | 5.01 | harter Schnitt an Werbepause 4: dieselbe Tallinie, statt der Kleinstadt steht das Stahlwerk darin |
| 5.01 | 5.02 | das glühende Hallentor ist der Ofen |
| 5.03 | 5.04 | der orange Mantel ist das Trikot im Schaufenster |
| 5.04 | 5.05 | die Glut am Ende der Straße ist die Lichtscheibe hinter dem Händedruck |
| 5.05 | 5.06 | der Aufnäher BLAST FURNACE ist das Hallentor im Tal, kurz bevor es ausgeht |
| 5.06 | 5.07 | der Grundriss des dunklen Werks ist die Grundplatte der neuen Halle |
| 5.07 | 5.08 | durch das Tor der Batteriehalle hinein |
| 5.10 | 5.11 | die Lampe am abgelegten Helm ist eine von zwölftausend |
| 5.14 | 5.15 | die Batteriehalle ist das eine Bein unter der Stadt |
| 5.15 | 5.16 | ein Fenster der wackelnden Stadt ist ein Fenster in den Papierbergen |
| 5.17 | 5.18 | das letzte helle Fenster öffnet sich zum Clip C6 |
| 5.18 | 5.19 | der Clip schließt sich in die leere Reklametafel über der Main Street |
| 5.19 | 5.20 | die blanke Ziegelwand der Main Street ist die Wand mit dem Zitat |
| 5.20 | 5.21 | die mittlere Laterne (x 960, y 300, 60 px, Grund `#14183f`) bleibt als einziges Licht stehen; `out` von 5.20 liefert Station F |

## Werbepausen
Harter Schnitt genau an der Marke, mit Formreim: 1. Werkstor mit Schild SOLD → drei Felder auf dem Werkshof · 2. Herdring der Erde → die 0 in 2050 · 3. lange Rechnung → Papierfahne am Rednerpult · 4. Kleinstadt im Tal → Tal von Weirton · 5. Buchrücken → Spalt im Vorhang.

## Fäden
- **Der Vorhang**: Hook (glühender Spalt) → Akt 6 (Ende des Jahrhunderts, anderer Stoff) → Schluss (der Teenager zieht ihn auf).
- **Zehn Hähne, ein goldener Tropfen** = eine Chance von zehn: Hook, Ende Akt 1, „Late is not the same as one in ten“.
- **Vier Zeichen in Tinte** auf deinem Handrücken (Dach, Schelle, Handrad, Tropfen mit Blatt) = der Plan. Als Kartenhaus kommen sie in Akt 2 wieder.
- **Der Brief**: Fußmatte → Handschuhfach bei den Strafzetteln → Frühling, immer noch darin → Skeptikerfigur.
- **Drei Felder** Vertrag, Helm, Tor: Akt 1 und Akt 4.
- **Das Fahrrad** in der Garage wird zum Handrad.

## Genauigkeit
Quelle: `skript/faktencheck-v10.md`. Das Bild behauptet nie mehr als der Satz.
- „fifty thousand“ ist eine Schätzung für Städte in Europa: ESTIMATE steht dabei.
- „six times fewer lives“ ist ein Vergleich von Ländern, kein Beweis für eine Ursache: ABOUT 6 TIMES FEWER DEATHS · UN.
- Methan verblasst nach ABOUT 12 YEARS. CO2 bleibt für Jahrhunderte.
- Einmal am Tag gratis Strom: 12 bis 15 Uhr, nur Teile Australiens.
- Das Bett in zwei Welten: Auch rechts ist es heiß. Nie als Paradies zeigen.
- China: CO2 MOSTLY FLAT, nicht gesunken. Kohlekraftwerke: MOST NEW ONES IN ABOUT TEN YEARS.
- Firmennamen nur als Text, keine Logos, keine Porträts. Dot Gilliam ist ein echter Mensch: nur von hinten oder als Schatten, nichts erfinden.

## Nicht wiederholen
Geprüft gegen `films/MOTIVE.md` am 30.12.2026. Knapp daneben liegen: #113 Backblech und Teig (hier ein Suppentopf), #123 Krug voll Gold (hier ein Topf mit zwei Henkeln), #113 Umkleidehaken (hier Stirnlampen von oben), #110 Zeichentisch (hier ein Papiermodell auf dem Küchenboden), #117 runde Fenster und Kerzen (hier keine). Keine Flugzeuge, auch nicht am Flughafen: dort nur das Gepäckband.

## Tabu im ganzen Film (Lino 30.12.2026)
Kein Küchentisch, Esstisch, Kaffee, Tee, Zettel am Kühlschrank, Großeltern, auch nicht im Bild. Ausnahme: der Kühlschrank in Akt 7, dort geht es wirklich um Kühlschränke.
Die drei KIs müssen als Claude, Gemini und ChatGPT erkennbar sein. Wie sie aussehen (gezeichnete Logos oder Figuren), entscheidet Lino nach der Probe aus #129. Bis dahin werden nur Szenen ohne die KIs gebaut.
