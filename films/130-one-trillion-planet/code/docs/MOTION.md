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

**Die drei KIs** sind Männchen mit ihrem Logo als Kopf (Lino, 30.12.): Claude orange, Gemini blau, GPT ASTRA weiß mit dem ChatGPT-Knoten. `ki(…)` in `lib/zeichen.mjs` zeichnet die ganze Figur, `maschine(…)` nur den Kopf für kleine Plätze. Beide kommen aus `bausatz/ai-figures.mjs`. Sie reden, zeigen, streiten; Cyan bleibt das Licht der Maschinen in Technik und Plänen.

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
| 1.01 | 1.02 | die drei Umschläge fliegen aus den Händen: der linke wird der Riegel vor der Glut, der mittlere der Stein YOUR JOB:, der rechte klappt zum Dach auf |
| 1.02 | 1.04 | ein Bild: Riegel links, Dach rechts, die Kamera geht mit den Leuten nach links und mit CLAUDE und GPT ASTRA nach rechts |
| 1.04 | 1.05 | das Dach bleibt stehen und wächst, darunter wird das Bauwerk von innen nach außen zu deinem Haus |
| 1.05 | 1.06 | durchs Fenster auf deinen Nachttisch, das leuchtende Telefon wächst zum Bild |
| 1.07 | 1.08 | in die Karte auf dem Telefon hinein, sie klappt nach hinten auf den Gehweg, die Punkte des Wegs bleiben liegen |
| 1.09 | 1.10 | das Wasser im Pappbecher breitet sich aus und ist der nächtliche Fluss |
| 1.10 | 1.11 | am Ende des Stegs geht eine weiße Sonne auf, in ihrem Licht werden die Bohlen zu Schwellen |
| 1.11 | 1.12 | das Straßenschild fällt, dreht sich um, seine Rückseite ist der Bericht von 2009 |
| 1.12 | 1.13 | das Bild auf der aufgeschlagenen Seite wird der Clip C1 (`openInto`) |
| 1.13 | 1.14 | der Clip zieht sich auf die Bautafel über den Gärten zurück (`screen`), dort steht dann NEW WALL |
| 1.15 | 1.16 | von der Flussseite rollt eine Teppichrolle quer durchs Bild und legt den neuen Teppich aus |
| 1.16 | 1.17 | im selben Bild: die Ecke des Teppichs schlägt um, darunter liegt das Kanalnetz |
| 1.17 | 1.18 | im dicken Rohr läuft jetzt Gold, wir folgen ihm nach unten in den Topf |
| 1.18 | 1.19 | die Erde wölbt sich herauf und füllt das Bild, auf ihr stehen die drei mit ihren Kellen |
| 1.19 | 1.20 | das Gold in der Kelle von GPT ASTRA geht als Sonne auf und schrumpft zur kleinen Sonne im Fenster |
| 1.21 | 1.22 | durch das Fenster hinaus in die Nacht |
| 1.22 | 1.23 | im selben Land: die Kamera gleitet von den dreien zum Bohrloch, zum Rohr, zum Müllberg |
| 1.23 | 1.24 | die Schleier sinken als Stoff herunter, decken alles zu und heben den Saum: die Steppdecke |
| 1.26 | 1.27 | der aufgezogene Faden schießt über das Bild, wird breit und ist die Straße |
| 1.27 | 1.28 | das Band der Straße schwillt an und ist das Rohr dicht vor uns |
| 1.28 | 1.29 | Schwenk am Rohr entlang zum Müllberg |
| 1.30 | 1.31 | das Bild zieht sich zum Einzelbild auf einem Filmstreifen zusammen |
| 1.31 | 1.32 | zwei blaue Einzelbilder fallen aus dem Streifen und stehen als Eisblöcke da |
| 1.34 | 1.35 | im selben Bild: aus Eis wird Glas, darin Gas und Rauch |
| 1.35 | 1.36 | unter dem Glas geht es hinab in die Schichten, wo derselbe Rauch liegt |
| 1.36 | 1.37 | die oberste Schicht kippt, die Kamera fährt an ihr entlang, sie geht in die Bretter der Rampe über |
| 1.37 | 1.38 | im selben Bild: die Kamera läuft dem Wagen voraus ans Ende der Rampe, von unten steigt der See herauf |
| 1.38 | 1.39 | Naht A → B: die Wasserkante y 700 und das Spiegelbild von CLAUDE (960, 800) bleiben stehen (`see()` und `nahtAB` in `lib/s1b_teile.mjs`, zu benutzen von Station A) |
| 1.39 | 1.40 | hinter dem See hebt sich eine weiße Wand aus der Nacht, wir steigen: er war das Wasser in der Wanne |
| 1.41 | 1.42 | durch das Messing des Hahns ins aufgeschnittene Rohr |
| 1.42 | 1.43 | die Rohrwand zieht vorbei, das waagrechte Rohr läuft weiter bis zum Rad |
| 1.44 | 1.45 | mit dem Strahl hinunter an die Fliesen |
| 1.45 | 1.46 | am selben Strahl wieder hinauf zum Rad |
| 1.46 | 1.47 | das liegende Handrad kommt auf uns zu und richtet sich auf |
| 1.47 | 1.48 | eine Speiche des goldenen Rads schwingt einmal herum |
| 1.48 | 1.49 | der Strang vom Berg läuft als Kabel ins Haus |
| 1.49 | 1.50 | durch das Kellerfenster auf die Straße |
| 1.51 | 1.52 | Bahn um Bahn klappt der Wandschirm über die Straße |
| 1.52 | 1.53 | durch das Loch im Bogen von ASTRA |
| 1.54 | 1.55 | auf die Ziegelwand des Kesselhauses zu |
| 1.56 | 1.57 | Rauch des Kraftwerks zieht vor die Mauer |
| 1.57 | 1.58 | das Gold vor dem Tor läuft zur Lache auseinander, darin die Hände |
| 1.59 | 1.60 | die Kamera gleitet vom Rad weiter in den Raum |
| 1.60 | 1.61 | durch die Mauer nach draußen vor das Tor |
| 1.61 | 1.62 | **harter Schnitt, Werbepause 1**: Schild SOLD → das mittlere von drei Feldern |
| 1.64 | 1.65 | unter dem Hof hängt der Hahn |
| 1.65 | 1.66 | das Wasser steigt über den Schirm, du stehst darunter |
| 1.66 | 1.67 | die Kette entlang hinauf, bis oben Wurzeln ins Wasser hängen |
| 1.67 | 1.68 | ein Baumstamm zieht dicht vorbei |
| 1.68 | 1.69 | ein Fächerflügel schwingt einmal herum |
| 1.70 | 1.71 | die Wanne bekommt einen Papierrand, jemand hält das Blatt |
| 1.72 | 1.73 | der Lichtkreis im Saal wird der Rahmen des Clips |
| 1.73 | 1.74 | der Clip schrumpft zum Bildchen auf deinem Handrücken |
| 1.79 | 1.80 | die Hand bleibt stehen, hinter ihr öffnet sich die Wand mit den zehn Hähnen |
| 1.80 | 2.01 | Naht B → C: die vier Zeichen lösen sich von der Hand und werden Karten, das goldene Licht bei (1390, 560) bleibt (`nahtBC` in `lib/s1b_teile.mjs`) |
| 2.02 | 2.03 | aus dem goldenen Tropfen neben dem Kartenhaus läuft das Blech des riesigen Topfs |
| 2.03 | 2.04 | ein Schiff fällt dicht vor der Linse vorbei und landet im Topf hinter den Bergen |
| 2.04 | 2.05 | Gold läuft als Saum von oben über das Bild, es kommt aus dem gekippten Topf |
| 2.05 | 2.06 | im selben Bild: die Kamera geht zurück, zwei fehlende Töpfe stricheln sich neben den ersten |
| 2.06 | 2.07 | wir sinken durch eine Decke hinunter über die verschneite Vorstadt |
| 2.07 | 2.08 | durch dein helles Kellerfenster |
| 2.08 | 2.09 | die Kellertür schwingt einmal herum |
| 2.09 | 2.10 | das linke Angebotsblatt in der Hand des Handwerkers wächst auf uns zu |
| 2.10 | 2.11 | im selben Bild: weiter zum zweiten Blatt |
| 2.11 | 2.12 | ein Blatt Papier segelt vor der Linse vorbei |
| 2.12 | 2.13 | im selben Bild: näher an deine Hände |
| 2.13 | 2.14 | in die beiden Blätter hinein, ihre Preise sind Stufen |
| 2.14 | 2.15 | eine riesige Münze rollt durch, klein liegt sie dann unter deiner Hand |
| 2.15 | 2.16 | der gestrichelte Topf unter dem Boden bleibt stehen und wächst, die Erde wird zur Decke aus Kellern |
| 2.16 | 2.17 | im selben Bild: Fahrt zum dritten, leeren Topf |
| 2.17 | 2.18 | Schwenk nach rechts hinaus in die Prärie |
| 2.18 | 2.19 | ein Schlauch voll Gold schwingt quer durch das Bild |
| 2.19 | 2.20 | der Goldstrom schießt durch und füllt die Briefkästen |
| 2.20 | 2.21 | Sturz über den gestrichelten Rand auf den Grund des dritten Topfs |
| 2.22 | 2.23 | Staub aus dem leeren Topf zieht vor die Wand mit dem Hahn |
| 2.24 | 2.25 | das Wasser unter dem Hahn steigt über das Bild |
| 2.25 | 2.26 | der Kreidekreis an der Tafel fängt Feuer und ist der Herdring |
| 2.26 | 2.27 | **harter Schnitt, Werbepause 2**: der Herdring der Erde wird die letzte 0 in 2050 |
| 2.29 | 2.30 | das Licht am Boden unter der zweiten Zahl läuft auseinander, darin steht das Bettchen |
| 2.30 | 2.31 | Kacheln klappen um. Davor, im selben Satz: aus dem Bettchen wird das erste eigene Zimmer |
| 2.32 | 2.33 | drei Ringseile schnellen von unten hoch |
| 2.34 | 2.35 | Schwenk hinauf aus dem Ring zum Podest der Murmelbahn |
| 2.40 | 2.41 | die Mulde 2063, von der Seite gesehen, wird der volle Kreis von oben |
| 2.41 | 2.42 | Schwenk nach unten zum Turm aus Geldbeuteln |
| 2.42 | 2.43 | das Bild sackt in Bahnen weg wie die leeren Beutel |
| 2.44 | 2.45 | die letzte und größte Sonne wird die Lampe der Lok |
| 2.45 | 2.46 | der Zug rast durch das Bild, dahinter die zehn Hähne |
| 2.46 | 2.47 | der Deckel des Werkzeugkastens klappt vorbei |
| 2.47 | 2.48 | in das mittlere Fach hinein, zur kleinen Maschine vor dem Rauchberg |
| 2.48 | 2.49 | Tapetenbahnen |
| 2.49 | 2.50 | im selben Bild: hinauf in den Spiegel im Deckel |
| 2.50 | 2.51 | durch den Spiegel hindurch zu den Leuten am Seil |
| 2.51 | 3.01 | `nahtCD` aus `lib/s3_teile.mjs` (zu benutzen von Station C): die Person mit verschränkten Armen bleibt stehen, x 1500, Fuß y 850, 480 px, aus dem Dunkel links werden Rasen und Lampions |
| 3.01 | 3.02 | das Gartenfest zieht sich zu einer gemalten Pappe auf einer Bühne zusammen, die Lampions hängen weiter |
| 3.02 | 3.03 | die Pappen der Bühne fahren zu beiden Seiten weg, dahinter liegt das dunkle Verhörzimmer |
| 3.07 | 3.08 | sie lässt die Lampe fallen, wir gehen mit ihr nach rechts durch die Wand bis an die Leiter |
| 3.09 | 3.10 | die Sonne über dem Dach wird die Lampe über dem Treppenhaus, das Dach sinkt weg |
| 3.17 | 3.18 | die 26 Ballonspuren biegen sich zu den Linien des Fingerabdrucks |
| 3.19 | 3.20 | der riesige Abdruck schrumpft auf das eine Messblatt im Regal |
| 3.21 | 3.22 | `openInto`: das Prüfblatt im Archiv wird der Rahmen für Clip C4 |
| 3.22 | 3.23 | der Clip schließt sich in den Rahmen über der Rechnung |
| 3.24 | 3.25 | Schwenk nach unten, die Rechnung läuft durch und kommt unter der Zimmertür herein |
| 3.25 | 3.26 | harter Schnitt an der Werbemarke, Formreim: Papierfahne unter der Tür und Redemanuskript auf dem Pult |
| 3.27 | 3.28 | wir fahren in das Glas, das sie hochhält, es ist das Mietglas neben dem Zitat |
| 3.28 | 3.29 | die Münzen fliegen aus dem Glas und werden die Lampen am Kinoschild |
| 3.30 | 3.31 | die Kamera kippt vom Schild hinunter auf den Gehweg |
| 3.33 | 3.34 | der Boden klappt hoch, aus der Seitenansicht wird der Platz von oben |
| 3.35 | 3.36 | wir tauchen in die Öffnung des goldenen Topfs, auf seinem Grund liegt der Saal |
| 3.37 | 3.38 | `openInto`: die Leinwand im Saal wird Clip C5 |
| 3.38 | 4.01 | der Clip schließt sich in das helle Fenster am Ende der Kirche |
| 4.01 | 4.02 | die Nischen klappen reihenweise um und sind Briefkästen |
| 4.02 | 4.03 | wir fahren durch den Briefschlitz und liegen über der Fußmatte |
| 4.08 | 4.09 | das Armaturenbrett schiebt sich vor die Fußmatte |
| 4.10 | 4.11 | die Klappe des Handschuhfachs öffnet sich wie ein Augenlid, wir schauen von innen hinaus |
| 4.11 | 4.12 | ein Scheibenwischer wischt den Frühling weg, dahinter die zwei Häuschen |
| 4.12 | 4.13 | Schwenk nach oben in den Hang voller Häuser |
| 4.14 | 4.15 | eine Hand zieht das Nachtbild wie ein Foto zur Seite weg |
| 4.17 | 4.18 | das Blatt füllt das Bild und gibt beim Senken das Tor frei |
| 4.20 | 4.21 | eine helle Linie läuft über das Bild und macht eine Stufe, darunter liegt der Weg |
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
| 5.03 | 5.04 | Fahrt an einem Stahlpfeiler vorbei, dahinter die Straße mit dem Schaufenster |
| 5.04 | 5.05 | die Glut am Ende der Straße ist die Lichtscheibe hinter den beiden mit den Namensschildern |
| 5.05 | 5.06 | der Aufnäher BLAST FURNACE ist das Hallentor im Tal, kurz bevor es ausgeht |
| 5.06 | 5.07 | der Grundriss des dunklen Werks ist die Grundplatte der neuen Halle |
| 5.07 | 5.08 | durch das Tor der Batteriehalle hinein |
| 5.10 | 5.11 | die Lampe am abgelegten Helm ist eine von zwölftausend |
| 5.14 | 5.15 | die Batteriehalle ist das eine Bein unter der Stadt |
| 5.15 | 5.16 | ein Fenster der wackelnden Stadt ist ein Fenster in den Papierbergen |
| 5.17 | 5.18 | das letzte helle Fenster öffnet sich zum Clip C6 |
| 5.18 | 5.19 | der Clip schließt sich in die leere Reklametafel über der Main Street |
| 5.19 | 5.20 | die blanke Ziegelwand der Main Street ist die Wand mit dem Zitat |
| 5.20 | 5.21 | die mittlere Laterne (x 960, y 300, 60 px, Grund `#14183f`) bleibt als einziges Licht stehen und ist das Flutlicht der Tribüne (`nahtEF` in `lib/s5b_teile.mjs`, zu benutzen von 5.20) |
| 5.22 | 5.23 | eine Lache unter der Tribüne läuft über das Bild, in ihr liegt die nasse Kreuzung |
| 5.23 | 5.24 | ein Bus fährt dicht vor der Linse vorbei, dahinter stehen wir auf Radhöhe |
| 5.24 | 5.25 | das Rad des anfahrenden Autos ist das Zifferblatt der Zapfsäule |
| 5.25 | 5.26 | wir senken den Blick auf die nasse Straße, die Pfütze liegt schon auf der Fahrbahn mit der Linie |
| 5.26 | 5.27 | die flache Linie läuft über den Bordstein hinaus und ist der Draht der Stromleitung |
| 5.27 | 5.28 | im selben Bild: die Kamera weicht zurück, die Gerüste fallen, aus einem Schornstein werden viele, ein Bauzaun schiebt sich vor |
| 5.28 | 5.29 | am Draht entlang zurück bis zum Auto |
| 5.29 | 5.30 | mit dem Rauch nach oben, dort ist er die Wolke der Welt |
| 5.30 | 5.31 | eine Wolkenbank zieht vor der Linse vorbei, dahinter liegt der Hafen |
| 5.31 | 5.33 | im selben Bild: der Lichtkegel wandert Kiste um Kiste, dann fahren wir an den Anhänger heran |
| 5.33 | 5.34 | am Kai entlang bis ans Hafentor |
| 5.34 | 5.35 | ein Schlagbaum schwingt durchs Bild und legt die Theke frei |
| 5.35 | 5.38 | im selben Bild: das Geschenk rutscht weg, die Schleife fällt, darin war ein Auftragsbuch, die Kamera zeigt den Schornstein im Karton |
| 5.38 | 6.01 | durch die Hauswand nach draußen, dort lehnt die Skeptikerfigur |
| 6.04 | 6.05 | wir fahren auf die leere Hand zu, sie bleibt deckungsgleich und ist die große Hand im Regen |
| 6.05 | 6.06 | der Regentropfen in der Hand läuft als Wasserfarbe über das Papier |
| 6.08 | 6.09 | eine Buchseite wird umgeschlagen |
| 6.09 | 6.10 | im selben Bild: am Buchrücken laufen Bernstein und Blau auseinander |
| 6.10 | 6.11 | harter Schnitt an Werbepause 5: der helle Strich im Buchrücken (x 960) ist der Spalt im Vorhang, Bernstein links, Blau rechts |
| 6.11 | 6.12 | im selben Bild: zurück vom Spalt, bis das ganze geteilte Bett zu sehen ist |
| 6.13 | 6.14 | durch die linke Wand hinaus in die versengten Gärten |
| 6.14 | 6.15 | heißer Staub zieht vorbei |
| 6.15 | 6.16 | weiter nach links zum Nachbarhaus |
| 6.16 | 6.17 | von der Schwelle hinunter auf den Boden, dort liegt der trockene Brunnen |
| 6.17 | 6.18 | der trockene Brunnen, von oben, ist der runde Papierfächer |
| 6.19 | 6.20 | am Thermometer vorbei zum Fenster hinaus auf das Feld |
| 6.20 | 6.21 | Dunst zieht über das Feld, dahinter steht dasselbe Nachbarhaus, dunkel |
| 6.22 | 6.23 | vom leeren Eingang über das Dach zum anderen Brunnen |
| 6.23 | 6.24 | Tapetenbahnen rollen herab, links warm, rechts blau |
| 6.24 | 6.25 | das Laken fliegt über die Linse, dahinter ist die Zimmerdecke |
| 6.25 | 6.26 | der Blick sinkt von der Decke auf die Tapete |
| 6.27 | 6.28 | Wasser steigt durchs Bild und bleibt an der Emaille stehen |
| 6.28 | 6.33 | im selben Bild: an der Wasserlinie entlang, vom Treibgut zum Löffel zum trockenen Saum |
| 6.33 | 6.34 | hinauf zum Hahn |
| 6.35 | 6.36 | im selben Bild: die Kamera fährt in das Futter des Mantels, bis nur noch der Zettel auf Tinte steht (Mitte x 960, y 520, 320 × 210) |
| 6.36 | 7.01 | harte, unsichtbare Naht: derselbe Zettel MY VERDICT auf Tinte (Mitte x 960, y 520, 320 × 210), dann zieht die Kamera zurück und du hältst ihn zwischen den zwei Welten |
| 7.02 | 7.03 | CLAUDE trägt seine Antwort auf uns zu, das Blatt in seinen Händen wird die ganze Seite |
| 7.05 | 7.06 | das Papier mit HALF legt sich als Decke um die Erde, von oben wird Strick daraus |
| 7.07 | 7.08 | waagrechte Lamellen klappen um und sind das Garagentor |
| 7.09 | 7.10 | die gestrickte Decke wächst aus dem Haufen, füllt das Bild und wird weggezogen |
| 7.11 | 7.12 | ein goldener Zeiger läuft um die Nabe: aus dem Fahrrad wird das Handrad |
| 7.13 | 7.14 | die Fliesen fallen von der Wand, eine dreht sich und ist die Rückseite des Fotos |
| 7.17 | 7.18 | das Bild klappt in Feldern um, jedes Feld wird eine Schranktür mit Griff |
| 7.18 | 7.19 | durch die Rückwand des Kühlschranks auf seine Kühlschlange |
| 7.19 | 7.20 | im selben Bild erst vom Kühlschrank durch den Kamin zum Himmel, dann sinkt der Blick unter das Sprungtuch |
| 7.21 | 7.22 | das ganze Bild schrumpft in einen der acht Fernseher |
| 7.23 | 7.24 | die Röhre geht aus, ihr letzter heller Punkt fällt in den Topf |
| 7.24 | 7.25 | der Topfrand wächst zum Reif, durch ihn sieht man das Sprungtuch |
| 7.25 | 7.26 | der Boden biegt sich zum kleinen Planeten, in seiner Mitte wächst die Erde |
| 7.26 | 7.27 | hinunter in den Keller |
| 7.27 | 7.28 | eine Kühlschranktür schwenkt über das Bild |
| 7.28 | 7.29 | Milch steigt hoch und ist der Schnee der Antarktis |
| 7.29 | 7.30 | zur Seite, vom Eis an die Werkbänke |
| 7.30 | 7.31 | das helle Tor am Ende der Halle ist der Clip |
| 7.31 | 7.32 | der Clip schrumpft auf die Kühlschranktür |
| 7.32 | 7.33 | Flammen schlagen vor der Linse hoch |
| 7.33 | 7.34 | ein Schornstein zieht vorbei und ist ein Kirchenpfeiler |
| 7.35 | S.01 | der Lichtschacht über dem Topf wird schmal und ist der glühende Spalt im Vorhang aus dem ersten Bild |
| S.01 | S.03 | im selben Bild: Laken, Vorhang, Fenster, dann altert das Zimmer um das Kind herum |
| S.03 | S.04 | in der Fensteröffnung steigt eine glühende Linie, wer davorsteht, bleibt vor uns stehen |
| S.05 | S.06 | zur Seite, vor dasselbe Fenster von außen |
| S.06 | S.07 | im selben Bild: vom Fenster zurück, bis die ganze Wanne dasteht |
| S.07 | S.08 | auf das Handrad zu, von dort öffnet sich das nächste Bild, das Rad bleibt an seinem Platz |
| S.09 | S.10 | die Leiter aus Licht hinauf |
| S.12 | S.13 | das Handrad mit SUBSCRIBE kippt und ist das Rad am Papiermodell |
| S.15 | Endbild | Morgenlicht streicht über das Papiermodell, dahinter steht die echte Wanne |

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
Die drei KIs müssen als Claude, Gemini und ChatGPT erkennbar sein.
