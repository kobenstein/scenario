# Hook, Runde 3: Bewegungsplan (0 bis 57,42 s)

Grundlage: Kritik Runde 2 (7,6/10, 3 MUSS + 9 SOLL). Zeiten in Filmsekunden, Wortzeiten aus audio/timing.json. Ergänzt docs/MOTION.md und docs/motion-hook-r2.md; was hier nicht steht, ist wie in Runde 2. Gesetze, Bewegungssprache und Wow-Moment sind unverändert, alles unter KEEP bleibt.

## Was anders ist

| Zeit | Vorher (Kritik) | Jetzt |
|---|---|---|
| 0,00 bis 5,0 | Titelzeilen zu eng, dritte Zeile am Spiegel | Größe 122 statt 130, mehr Zeilenabstand (17 statt 10 px Luft), 36 px Luft bis zum Spiegel |
| 11,45 bis 15,0 (MUSS 1) | Bild steht 3,5 s, Unterschied 4 bis 12 px auf dem Handy, Unordnung kommt nach der Schrift | Große Dinge: Wäschekorb mit Haufen, Kissen, Tablett, Stiefel, Schultasche. Kamera fährt 11,50 bis 12,98 heran, aufgeräumt ist es bei 12,9 („tidied"). Die Unordnung fällt 13,93 bis 14,40 mit FOR A ROBOT, steht 0,3 s, Fahrt 14,70 bis 15,43; das Bett zerwühlt sich auf „make" groß im Bild und steht bis 15,8 |
| 18,45 bis 19,1 und 40,55 bis 41,3 | nichts sagt „Kind" | Kinderzeichnung an der Zimmertür (Haus, Erwachsene in Gelb, Kind), in der Brille mit engerem Bild noch einmal |
| 25,5 bis 26,6 (MUSS 3) | Bürste wie eine verbogene Kelle, Hand dünn, beides am Rand | kurze Bürste mit der Breitseite nach vorn, geschlossene Faust, Arm frei vom Rand; die Finger der gelben Hand sind je ein glatter Körper |
| 26,9 bis 27,95 | Steckdose 67 px, Eimer am größten | Fahrt ans Fußende: Steckdose rund 260 px breit, nackte Ferse ohne Kabel daneben. Das Licht springt auf „But" von der Dose auf die Ferse |
| 31,1 bis 33,3 | zweimal dieselbe runde Öffnung, zwei Tempospitzen (109 und 120 px pro Bild), Faden zerfällt bei 31,97 in Linien | Zuhause bleibt rund; der fensterlose Block öffnet sich als zwei Wandplatten, die zurücktreten und auseinander gleiten. Beide Spitzen sind weg (67 und 88 px). Der Faden ist EINE Linie für Bad und Stadt, seine Spitze läuft ohne Halt weiter, er hat keinen Haken mehr (stärkster Knick 10 Grad, vorher 142) |
| 34,6 bis 35,9 | Unterstrich 40 px kürzer als das Wort | genau so lang wie OVERHEATED |
| 39,6 bis 40,4 | oranger Strich auf der Nasenspitze | beide Rücklichter wirken nicht mehr auf die Nasenspitze (Zonen im Licht) |
| 41,30 bis 42,1 | weiche runde Blende von der Brille zur Karte | die Karte steht zuerst im Glas, der Lichtspalt der Kinderzimmertür kippt wie ein Brett um und ist die Market Street, dann fliegt die Kamera ins Glas |
| 42,0 bis 45,3 (MUSS 2) | Küste liest sich als Kopf im Profil | keine Totale mehr: die Kamera bleibt nah am Punkt und schiebt langsam weiter, die Küste ist nur eine weiche Linie in der Ecke |
| 43,2 bis 45,55 | Karte rutscht vom Rand herein und hinaus | eine Linie läuft aus dem Punkt, wird die Oberkante, daran klappt ein Zettel in zwei Blättern auf; die große Zeile oben wird dabei dunkler. Zurück: Blätter klappen ein, Linie läuft in den Punkt, der Punkt ist schon der Klingelknopf |
| 47,7 bis 50,9 | Dunst ab der Hüfte, keine Füße; Figur wirkt wie ein Kind | Dunst viel schwächer, Beine und Füße als feste Silhouette bis zur Schwelle; Figur mit Erwachsenen-Proportionen (kleinerer Kopf, Mantel bis zum Knie, Gürtel) |
| 54,1 bis 57,42 | Balken sind bei 57,0 da, dann 0,4 s Ruhe; Linie läuft über Arme und Schuhe | Linie läuft hinter den Armen und endet am Türrahmen. Die Frage läuft bis 57,15 in die Tür, ein Schuh rückt, ab 57,23 kommt die erste Silbe einer Antwort aus der Tür zurück. Darauf der Schnitt; der Kopf unseres Roboters steht da, wo in C5 der Kopf des Bedieners ist |

## Träger der neuen Übergaben

| Zeit | Träger |
|---|---|
| 31,56 bis 32,0 | der Faden: gleiche Linie im Bad und in der Stadt (`lineC` in scenes/h2.mjs) |
| 32,3 bis 33,3 | die Spitze des Fadens berührt die Fuge zwischen zwei Platten, davon gehen sie auf |
| 41,3 bis 41,7 | der Lichtspalt wird die Straße |
| 43,2 | die Linie aus dem Punkt wird die Kante des Zettels |
| 45,55 | der Punkt ist der Klingelknopf (wie Runde 2) |
| 57,23 | die Antwort auf der Linie, Schnitt auf Bewegung |

## Neu im Baukasten

- `shortBrush(S, g, k, th)`: Bürste kurz, Breitseite. `hand`/`humanHand` mit `even: true`: gestreckte Finger als ein glatter Körper (`tube`), ohne Perlen an den Gelenken; mit `blend`.
- `you(..., { grown: true })`: erwachsene Proportionen mit Gürtel und Mantel bis zum Knie.
- `K.SLAB` und `city(S, { hole })`: Wandplatten des Blocks.
- `S.dir({ zone })` und `S.point({ zone })`: Licht wirkt nur in einem Weltkasten; damit lässt sich ein störender Lichtstrich an einer Stelle abschalten, ohne das Material zu ändern.
- `behindArms` in scenes/h5.mjs: schneidet aus dem Blatt einer 2D-Linie alles aus, was im Raum davor liegt (über `S.depthAt`).

## Fallen

- `putImageData` hängt in der napi-Leinwand an der aktuellen Transformation: vorher `setTransform(1,0,0,1,0,0)`, sonst sitzt die Maske in der halben Vorschau falsch.
- Eine Raumkurve, die man fast von hinten sieht, faltet sich im Bild zu einem Haken. Deshalb ist der Faden bis 32,0 ein gespannter Bogen und schwingt erst danach in seine Bahn.
- Zwei Beschreibungen derselben Linie in zwei Szenen laufen auseinander. Eine Funktion für beide, dann erst das Durchhängen (`HG`) auf Deckung stellen.
- Bewegungsunschärfe: helle dünne Linien brauchen Schritte unter 6 px. Die Mindestwerte stehen in data/blur/h.min.json, nach jeder Änderung von `lineC`, Kartenfalten oder Türzeiten neu setzen.

## Messwerte

