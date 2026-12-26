# Film 123 · AI Insiders Are Quitting to Warn You · Bewegungsplan

Plan nach scenario-motion §9 und REGELN §13. Bildliste: `docs/shots.md`, erzeugt von `tools/shots123.py` aus `audio/timing.json` und
`docs/pictures.tsv`. Die Zeiten enthalten die echten Clips. Nach jeder Änderung am Ton das Skript neu laufen lassen. Engine und
Render-Werkzeuge kommen aus #115 (`engine.mjs`, `film.mjs`, `render.mjs`, `lib/kit.mjs`, `lib/f10_editorial.mjs` als Zeichenwerkzeug), Szenen, Motive und Bausätze nicht.

## Leitgedanke

*Eine Warnung wiegt so viel, wie sie den Warner kostet.* Vier Leute zahlen (Geld, Gehalt, Schweigen brechen, jedes Wort wiegen) und wollen alle dasselbe: Zeit.
Die Uhr des Films ist ein Blatt Papier: Solange die Maschine ihre Gedanken aufschreibt, können wir mitlesen.

## Leitbild (Thumbnail A), 5 kurze Anker

Hohe goldene Tür in nachtblauer Wand, dahinter die Ringscheibe der Maschine, Figur im gelben Mantel mit Karton.
1. **H.01 / H.08:** die Tür, der Spalt. 2. **4.11:** Coxon geht, von innen gesehen. 3. **5.01 → 7.01:** andere folgen, einer geht hinein (Wende).
4. **10.01 und 10.11:** Morgenlicht, die Frau geht ohne Karton nach Hause, die Tür bleibt offen.

## Zweites Hauptbild: die Gedankenseite (Papieruhr)

Eine hohe, hängende, unregelmäßige Papierbahn mit laufender Cyan-Handschrift. Sie hängt aus einem Schlitz unter dem Auge der Maschine und rollt sich
bis auf den Boden ab; Cyan-Licht von oben, warmes Lampenlicht von unten. In H.17 stehen drei Lesende von hinten davor, die mittlere hält die Lampe.
Sie ist **kein** goldenes Kästchen-Blatt (#118) und kein Monolith: schmal, weich fallend, leicht gebogen, ohne Kästchen, mit fließender Schrift.
Lesbar ist die Großfassung `BIG` (x-Höhe 34, Zeilenabstand 100, 26 Zeilen ohne Wiederholung, eigene Zeilen höchstens 26 x-Höhen breit); in der Totale
sind das etwa 20 px x-Höhe, in der Nahsicht 60 px.
Zustände: voll (H.17) → stockt (1.01) → blasser (2.30) → zwölf Kerben am Rand (3.14) → kürzer (5.03) → fast leer (8.06) → 12 gegen 10 Jahre (9.17)
→ Zeilen kehren zurück (9.36) → voll, mehr als zwölf Kerben (10.02). Zwischen diesen Stellen kommt sie nicht vor.

## Bewegungs-DNA

| | |
|---|---|
| Tempo | ruhig, von der Stimme geführt; ein Bild pro Satz, in Sätzen über 5 s 2–3 Beats auf ihr Wort |
| Easing | Kamera quart in-out, Landungen expo-out, Überschwingen nur bei Schlössern, Hebeln, Signalen |
| Physik | Papier fällt weich und schwingt nach; Gold ist schwer; Cyan ist leicht und verzögerungsfrei; Seile straffen sich vor jeder Bewegung |
| Schrift | Zitate bauen sich im Takt der Stimme Wort für Wort, immer mit Namen darunter |
| Übergänge | ein Element aus Bild A wird zur Form in Bild B; harte Schnitte nur an den fünf Werbepausen und bei echten Clips |
| Kamera | globaler Atem hört nie auf, keine Reißschwenks, Endbild 15 s fast still |
| Druckbild | Editorial-Grain, Stipple, Vignette; keine Glanzflächen |

## Farben

Nachtblau und Indigo (Welt) · Amber und Gold (Mensch, Geld, Preis der Warnung) · Cyan (Maschine: Scheibe, Ringe, Handschrift; nie Gesicht, Gehirn,
Roboterkopf) · Creme (Papier, Schrift). Station 9 Prärie-Dämmerung, Station 10 Morgen. Kein Rot.
**Mäntel (eine Farbe = eine Person):**
- **Gelb** (`LOOK.coat`, `#eba524`): nur Jacob Coxon, auch als Figur des Leitbilds (H.01–H.10, 4.x, an allen Stellen, an denen er gemeint ist).
- **Orange** (`LOOK.you`, `#e4702f`): nur „du“, die Zuschauerin, der Zuschauer (H.11 letztes Bild, H.12–H.16, 3.16, 3.27, 4.02 und jede weitere Zeile mit „you“).
  Der Affe übernimmt in H.14 genau diesen Mantel (`monkey(…, { coat: 1, wear: LOOK.you })`, das ist die Voreinstellung) und trägt ihn in H.15, H.16 und 3.16.
  Wo `docs/shots.md` bei „du“ noch „gelber Mantel“ sagt (3.27, 4.02), gilt Orange.
- Alle anderen (Kollegen, Lesende, Kokotajlo, Chefin, Passanten) tragen Blau, Violett oder Petrol (`LOOK.indigo`, `plum`, `slate` und eigene), nie Gelb oder Orange.
Instrument Serif für Zahlen, Zitate, Titel, Inter für Beschriftung. Untere 18 % bleiben für Untertitel frei.
Hook bis Teil 5, Fußschatten: Ist der Grund dort hell (Papier, Licht am Boden, Handschrift), fällt der untere Bildrand von y 770 bis 925 weich in Schatten (`footed` in `lib/sH_parts.mjs`, `#2b2f78`, multipliziert). Er hängt nur an der Filmsekunde und liegt auch über den Übergängen, die Fenster stehen in `FOOT`. Wer eine Szene heller macht oder verschiebt, prüft ihr Fenster mit den echten Untertiteln.

## Bau-Stationen (vier Agenten)

| Agent | Abschnitte | Zeit | Wow-Moment |
|---|---|---|---|
| Hook + 1 | H, 1 | 0:00–2:48 | H.17: aus der Leine des Affen wird die Gedankenseite |
| 2 + 3 | 2, 3 | 2:48–6:44 | 2.19: eine Scheibe verweigert sich, der Strom teilt sich; 3.24: das Flugzeug schummelt |
| 4 + 5 + 6 + 7 | 4–7 | 6:44–12:58 | 4.16: leere Planschubladen; 6.20: Maschinen bauen Maschinen; 7.01: einer geht hinein |
| 8 + 9 + 10 | 8–10 | 12:58–19:37 | 8.24: ein Bremsseil für alle; 9.11: 50 Wagen stehen; 10.11: Heimweg ohne Karton |

Die beiden großen Blöcke werden im Bau in je zwei Durchgänge geteilt (4+5 / 6+7 und 8 / 9+10), damit kein Agent mehr als ~55 Zeilen auf einmal baut.

## Übergangskarte (tragende Verwandlungen)

| von | nach | was sich verwandelt |
|---|---|---|
| H.01 | H.02 | Schatten der Figur und Lichtkeil → Namenslinie (Kamera geht hoch und herum); die Wand fliegt als festes, noch beleuchtetes Stück nach oben hinaus, dahinter liegt die Karte schon bereit |
| H.02 | H.03 | ein Sturzflug ohne Schnitt: sein Karton auf der Karte wächst zum Haus ANTHROPIC, der Schlitz des Kartons wird der Eingang; die Warnwelle legt den Boden des nächsten Bildes frei |
| H.03 | H.04 | die zwei gleichen Fenster drehen sich auseinander: CLAUDE auf die Kante → Bildschirm der Chefin (sein cyanes Zimmer faltet sich als festes Stück zum Lichtschein dieses Bildschirms), CHATGPT → Bürofenster zur Stadt |
| H.04 | H.05 | erst leuchtet die Kante des Bildschirms auf, dann schwenkt er zu uns und bleibt mit seinem Rand im Bild stehen, dahinter liegen Fenster und Schreibtisch unscharf; danach wächst die Sprechblase aus ihrer eigenen Spitze in sein Licht; Coxon von der Seite ist mit dem Raum weg, bevor er vorn von hinten hereinkommt |
| H.05 | H.06 | Chat-Cursor → Kante des Glaskrugs, Antwort zerfällt in Goldplatten |
| H.06 | H.07 | das Schloss ist in H.06 an die Kette gefallen und zugeschnappt; aus dem Fuß des Krugs läuft eine Goldlinie über den Tisch → Zeitschiene, zwei leere Monatsscheiben klappen aus ihr hoch, das Licht vom Krug scheint durch sie hindurch |
| H.07 | H.08 | Schlüsselloch → Türspalt |
| H.08 | H.09 | eine Welt: der Weg läuft vom Spalt weiter in den Park, das Haus schrumpft in die Skyline (sein Spalt leuchtet weiter), Laterne und Bank kommen ihm entgegen |
| H.09 | H.10 | derselbe Laternenkegel wird breiter und fest → Lichtfläche des Zitats; die Kamera steigt aus dem Park in ihn hinein, links und rechts steht die Stadt auf |
| H.10 | H.11 | Laterne zieht die Wörter ein → Scharnier des Zirkels, Kegelkanten → Schenkel; der Kegel öffnet sich wie ein Fächer → Zeichenbrett, auf ihm schneiden sich zwei Kreidebögen genau im Scharnier |
| H.11 | H.12 | Lineal biegt sich zur Rennbahn, Zirkel faltet sich zu „du“ im orangen Mantel, die Kamera kommt auf Augenhöhe herunter |
| H.12 | H.13 | Bahn kippt auf die Kante und löst sich unter dem Goldbalken auf → Waagbalken, vier Scheiben → Naben |
| H.13 | H.14 | Waage dreht sich, die Namen bleiben stehen; die Waage bremst, dein Mantel behält den Schwung und landet auf dem Affen |
| H.14 | H.15 | Fensterlicht an der Wand öffnet sich → Abendhimmel; Ringscheibe → Riesenschuh (Umriss `SHOE_OUT`), das Leder schließt sich vom Rand her über ihr Licht, übrig bleibt der Glanz auf dem Schuh; Schnur der Schale, die der Affe schon hält → Leine |
| H.15 | H.16 | zweites Bein geht vorbei, Leine strafft sich → Schreiblinie |
| H.16 | H.17 | geschriebene Lichtzeile → erste Tintenzeile: eine Papierrolle läuft aus der Maschine herunter über sie hinweg, dahinter steht dieselbe Zeile auf Papier |
| H.17 | 1.01 | Kamera fährt über die Köpfe der Lesenden in die Bahn, bis sie das Bild füllt (siehe unten) |
| 1.01 | 1.02 | die Gedankenseite wird zur Rückwand des Hauses aus Code; ihre Linie läuft aus dem Kringel unter dem Wort hindurch zur Schwelle und zeichnet die Hintertür |
| 1.02 | 1.03 | Hintertür → Durchstreichung: zwei Striche über die Tür; die Ziegelreihen drehen sich von oben nach unten um ihre eigene Mittellinie, auf ihrer Rückseite steht die Journalseite; der zweite Strich wird die Linie unter dem Titel |
| 1.03 | 1.04 | die Seite wendet sich, und der Lichtstift zieht seine Linien schon auf das neue Blatt, während die Kamera noch hinunterfährt; A B C prägen sich ein und werden glattgewischt |
| 1.04 | 1.05 | der Punkt des Zitats rollt als Scheibe aus der Seite in die Nachtstraße, die Schreiblinie wird das Kabel der Leuchtschrift |
| 1.05 | 1.06 | die Kamera läuft mit der Scheibe an „du“ vorbei zur hängenden Gedankenbahn |
| 1.06 | 1.07 | Papierbahn → Telefonbildschirm: die Bahn schrumpft ins Gerät, die Scheibe springt in die Kopfleiste |
| 1.07 | 1.08 | Flug ins Glas: Papier wird Nacht, die Zeilen legen sich zum Feld, eine leuchtet |
| 1.08 | 1.09 | Rückzug: das Feld ist eine Bettdecke, die Hügel sind Kissen, du sitzt auf der Kante |
| 1.09 | 1.10 | die getippten Worte fliegen ins Telefon zurück; Fahrt darauf zu, von der Seite klappt es auf: vorn die Antwort, dahinter eine verhängte Seite |
| 1.10 | 1.11 | das Tuch fällt mit eigenem Gewicht, eine Ecke zuerst; die Seite dreht sich zu uns, wird breit und flach → Papierstreifen, ihre Zeilen laufen oben und unten hinaus; an der Wand geht die Lampe an, die Scheibe rollt herein und schreibt |
| 1.11 | 1.12 | Seitfahrt durch die Zwischenwand ins nächste Zimmer |
| 1.12 | 1.13 | die leere Gedankenwolke wächst, bis nur noch sie da ist; erst dann übernehmen die Wolken in ihr, sie ziehen auseinander: ein Wolkenmeer, darüber die Maschine, aus der die Papierbahn auf uns zu rollt |
| 1.13 | 1.14 | die Bahn hebt sich und hängt als Banner, die Wolkenbänke sinken weg, weitere Bahnen fallen daneben; die Kamera geht ruhig mit und kommt erst nach „researchers“ in der Mitte an (höchstens drei Bahnen je Sekunde über derselben Stelle) |
| 1.14 | 1.15 | eine Lichtlinie läuft von Maschine zu Maschine und weckt sie; die Banner drehen sich wie Lamellen auf die Kante → Wände eines Grundrisses, jede Zimmerspalte zeigt sich erst hinter ihrem Banner; daraus kippt das Hochhaus, es steht mitten in einer Stadt bei Nacht |
| 1.15 | 1.16 | Sturz in den einen Raum; die anderen Scheiben sinken weg, das A hebt die eine hoch |
| 1.16 | 1.17 | Agent → Punkt der Zahl 1,200: sie springt vom T, das Wort fällt aus dem Bild, sie landet in der Menge |
| 1.17 | 1.18 | die Lichter der Zahl schließen sich, die Kamera sinkt in die Menge, unter jeder Scheibe wächst eine Schulbank |
| 1.18 | 1.19 | das Lineal läuft aus dem Bild, das Licht bleibt nur auf einem Tisch, alle anderen Reihen gehen in den Schatten; Sturz auf dieses eine Blatt |
| 1.19 | 1.20 | die Kamera sinkt durch die Oberkanten der Trennwände in den einen leeren Platz (deinen), die Jacke über der Lehne geht dabei von der Draufsicht in die Vorderansicht über; harter Schnitt in die Werbepause bei 166,49 s |
| 2.01 | 2.02 | erhobene Hand → Spickzettel: sie schließt sich, lässt los, er flattert in die Halle der Maschinen hinunter, die Kamera sinkt mit |
| 2.02 | 2.03 | eine Welt: dieselben Bänke von oben, die Trennwände werden zu Glas |
| 2.03 | 2.04 | Sturz auf einen der Agenten; er dreht sich zu uns, aus ihm schießt sein Zettel ins Bild |
| 2.04 | 2.05 | das Ausrufezeichen auf dem Zettel → Scheinwerfer: der Punkt wird die Lampe, der Strich der Kegel (mit runden Enden); die Halle steht zuerst im Kegel, dann öffnet er sich wie ein Fächer über das ganze Bild (nie schwarz) |
| 2.05 | 2.06 | der Scheinwerfer richtet sich auf, Fäden laufen aus seinem Licht zu den Fenstern: Wäscheleinen voller Zettel |
| 2.06 | 2.07 | Mond über den Dächern → Ringscheibe; der Zettel löst sich von der Leine davor, die Gasse mit ihren Leinen bleibt dunkel dahinter stehen |
| 2.07 | 2.08 | eine einzige gleichmäßige Fahrt von fast einer Sekunde in das beleuchtete Papier |
| 2.08 | 2.09 | die Schattenscheibe rollt weiter und zieht den Ergebnisstrich |
| 2.09 | 2.10 | das helle Blatt geht zu: Wand und Tür kommen von oben, der Boden mit dir von unten, was vom Licht bleibt, ist der Ergebnisstrich → Licht unter der Tür |
| 2.10 | 2.11 | das Türblatt dreht sich im erleuchteten Flur um seine eigene Mitte und hat eine Dicke, also ist es auch auf der Kante zu sehen; seine Rückseite ist die Tafel |
| 2.11 | 2.12 | Fahrt auf die Kreide-Eins, sie zieht sich nach unten aus → Pfosten des Briefkastens; hinter ihr steigen Abend und Straße auf, Holz wächst an der Kreide hoch |
| 2.12 | 2.13 | die Kamera folgt dem Zettel zum Briefkasten |
| 2.13 | 2.14 | Rückzug, um den Kasten fallen die Schlösser ein |
| 2.14 | 2.15 | Zifferblatt des Schlosses → runder Hörsaal genau von oben: aus der Skala werden Bankringe und Gänge, aus der Nabe die Lampe |
| 2.15 | 2.16 | Zettelstrom der Klasse → fliegt in die Fenster der Fassade |
| 2.16 | 2.17 | die Fassade klappt auf wie ein Puppenhaus |
| 2.17 | 2.18 | die runde Skala ist der Rahmen der Öffnung: sie springt auf und rollt sich zum Lineal ab, auf ihrer Innenseite liegt schon die Klasse |
| 2.18 | 2.19 | Lineal hoch, Pulte in den Boden, alle landen auf dem Boden, und hinter jedem rollen die vielen hervor → Strom; sein Bett öffnet sich aus einer Linie, die Kamera steigt |
| 2.19 | 2.20 | derselbe Strom, die Kamera öffnet auf das Tal |
| 2.20 | 2.21 | mit dem Strom in den Torbogen, der Blick dreht nach innen (eine Menge, keine Doppelbelichtung); die Gitter fallen hinter dem Schild HUGGING FACE |
| 2.21 | 2.22 | die erste Morgenkante läuft über das Gitter, die Stäbe bleiben stehen, wir sind draußen |
| 2.22 | 2.23 | das leere Absenderfeld hebt sich von der Bekanntmachung ab, seine Linie wird von Tinte zu Licht → fehlendes Haus in der Reihe der Türme: der Umriss schwebt am Nachbarturm vorbei und setzt sich in die Lücke; das Wort OWNER bleibt auf dem Papier und geht mit ihm unter |
| 2.23 | 2.24 | derselbe Platz, die Kamera steigt, die Schatten werden zur Sonnenuhr und zählen die Tage; es bleibt dabei hell, Nacht wird es nur einmal, nach dem fünften Tag (fünf Nächte in 1,4 s flackern über dem Grenzwert) |
| 2.24 | 2.25 | ein Turm tritt vor, die Kamera fällt an seinen Fuß |
| 2.25 | 2.26 | eine Scheibe, zwei Räume: das Band wird langsamer, Fahrt auf die Scheibe im zweiten Schaufenster, das Fenster öffnet sich zu den Seiten, dahinter liegt dieselbe Scheibe in ihrer Wiege auf der Werkbank |
| 2.26 | 2.27 | die Kamera kommt auf Tischhöhe, die letzte 2 steht auf, die Heftlinie wird die Linie der Zeit |
| 2.27 | 2.28 | die Linie der Zeit läuft als Schiene der Schlösserwand weiter; die Wand kommt dunkel herein und geht erst an, wenn die Scheibe steht |
| 2.28 | 2.29 | die Wand fällt flach und wird Boden, aus jedem Schloss kommt ein Zettel |
| 2.29 | 2.30 | am Netz der Fäden entlang zur hängenden Seite (eine Welt) |
| 2.30 | 3.01 | Fahrt am Leser vorbei in das leere Papier, bis es das Bild füllt; 3.01 ist dasselbe Papier im selben Lampenlicht |
| 3.01 | 3.02 | die Kamera weicht zurück: das Papier ist das Blatt an deiner Wand |
| 3.02 | 3.03 | erst gehen die Zahlen, dann reißt das leere Blatt in fünf Streifen; die Maschinen kommen auf der Schiene herunter, nehmen je einen und schreiben; du und der Bleistift gehen mit deiner Wand nach unten |
| 3.03 | 3.04 | die kürzer werdenden Enden der Streifen → Treppe |
| 3.04 | 3.05 | das Fragezeichen des Sprungs → Hals der Leselampe, die Maschine schlüpft in den Schirm, Regale rollen zu |
| 3.05 | 3.06 | die Kamera steigt über ihn: die Halle sinkt in die Dämmerung, die laufende Bahn gleitet hinter ihm herauf und schließt sich zum ersten Jahresring, die Lampe schrumpft in ihre eigene Draufsicht |
| 3.06 | 3.07 | der innerste Ring ist die Fassung der Lupe: die äußeren Ringe gehen auf wie eine Blende, dahinter liegt die Werkbank, der Streifen schießt darunter hinein, aus Papier wird Metall; Ärmel und Griff laufen vom Bildrand herein |
| 3.07 | 3.08 | durch die Lupe: ihr Rand geht über das Bild hinaus auf, der Ring in der Mitte bleibt und wächst, das Fragezeichen rollt weiter zur ersten Zahl |
| 3.08 | 3.09 | die zwei Ringe landen als erste und dritte Anzeige, das helle Labor geht auf |
| 3.09 | 3.10 | derselbe Raum, die Sonne geht, die Kamera weicht zurück, er tritt ein |
| 3.10 | 3.11 | die Kamera geht um ihn herum: das Labor gleitet weg, er dreht sich, zwei Anzeigen → seine Brillengläser, sein Arm kommt mit der Drehung hoch |
| 3.11 | 3.12 | ins rechte Glas: die vergrößerte 7 bleibt stehen und wird weiß, das Papier um sie → Nabe des Rades; der Rand geht über das Bild hinaus auf, wir stehen im Schnee |
| 3.12 | 3.13 | die Kamera fährt in das Rad: der Winter wird dunkel und bleibt mit Hügel, Tannen, Schnee und der kleinen Figur hinter dem Rad stehen, die 10 sinkt in die Nabe, an ihrer Stelle kommt das Denken hoch |
| 3.13 | 3.14 | sie rückt an den Rand der leeren Seite; die Gondel kommt an ihren Seilen von oben, während die letzte Lampe ausgeht, dann läuft die Schrift ein |
| 3.14 | 3.15 | dieselbe Seite, die Gondel fährt unter die 12. Kerbe; er steckt die Schere weg und nimmt die Laterne vom Geländer |
| 3.15 | 3.16 | letzte Punktreihe → Leine, das Papier wird Dunst; die Stiefel kommen in gleichmäßiger Fahrt von rechts, die Punkte laufen hinter ihnen hindurch und schließen sich am Seilende, bevor der Affe zu sehen ist |
| 3.16 | 3.17 | die Beine des Riesen bleiben stehen → zwei Türme, der Dunst wird Nacht |
| 3.17 | 3.18 | Fahrt in sein Fenster → Rahmen des Interviews (`openInto`) |
| 3.18 | 3.19 | das Interview schrumpft zum kleinen Bild auf der Papierbahn (`setClipOut`) |
| 3.19 | 3.20 | der ganze Platz war der Blick in ein Fenster: der Rahmen schrumpft auf die Fassade; die drei Monate erzählt ein einziger ruhiger Lichtlauf |
| 3.20 | 3.21 | das Licht der offenen Tür an der Wand → Licht auf dem Schreibtisch, durch das Fenster hinein |
| 3.21 | 3.22 | Bleistift stellt sich auf → Säule aus Münzen |
| 3.22 | 3.23 | die im Turm gefundene Scheibe rollt heraus auf die Schiene; ein Mast fährt durchs Bild und trennt Nacht und Abend |
| 3.23 | 3.24 | auf den zwei Schienen fahren die Hallentore zu, die Schrift bleibt draußen, das Flugzeug rollt herein, er geht weiter |
| 3.24 | 3.25 | das Tor geht auf, das Flugzeug rollt hinaus, die Kamera geht mit und um sein Heck herum: die Seitenansicht wird schmal, die Rückenansicht geht auf |
| 3.25 | 3.26 | Schritt zurück durch das Fenster des Flugsteigs, der Tresen mit dem Drucker kommt hoch |
| 3.26 | 3.27 | die Bordkarte kommt auf uns zu, füllt das Bild und sinkt in der Hand des Piloten wieder |
| 3.27 | 3.28 | eine Welt: die Kamera rückt durch den Gang vor |
| 3.28 | 3.29 | beide schauen zum Fenster, wir fliegen hindurch: das goldene Oval darin → die Münze |
| 3.29 | 3.30 | die Dächer schließen sich über uns, die Münze sinkt mit in den dunklen Raum, kippt flach, ein Kabel fängt sie: Lampe über einem Schreibtisch; harter Schnitt in die Werbepause bei 402,41 s |
| 4.01 | 4.02 | eine Fahrt durch einen Raum: das Büro von schräg oben, die Kamera schwenkt hinter Coxon herum, sinkt und fährt rückwärts durch die Glasfront hinaus; draußen stehen die anderen und du |
| 4.02 | 4.03 | du hebst dein Telefon, sein Bildschirm öffnet sich zum Clip C4 (`openInto`) |
| 4.03 | 4.04 | der Clip schrumpft in das Trittfeld eines riesigen Bremspedals voller Spinnweben, darauf steht BRAKE (`setClipOut`) |
| 4.04 | 4.05 | Kokotajlo fährt im Aufzug durch den Boden, die Kamera mit: im Keller füttert der größte Goldkrug das andere Pedal |
| 4.05 | 4.06 | Seitfahrt durch die Kellerwand: das Gold läuft unter der Erde als Rohr weiter bis unter deine Veranda |
| 4.06 | 4.07 | eine Welt, die Kamera rückt an dich heran: du sitzt so still, dass Nest, Ranken und Schnecke an dir ansetzen |
| 4.07 | 4.08 | Schwenk zum Fuß des Stuhls: neben dem Goldgewicht an der Kette geht ein zweites an, ein Herz |
| 4.08 | 4.09 | die Kette fällt, die Kamera geht mit dem Herzen an der Hausecke vorbei durch die Nacht in die Halle; sie liegt in der Dämmerung, bis es in der Schale des Hebels landet und sie erhellt |
| 4.09 | 4.10 | eine Welt: der lange Hebel wippt, sein Balken wird hell und trägt das Zitat |
| 4.10 | 4.11 | Vierteldrehung nach links zur Ausgangswand: erst gehen der Abendstreifen neben der Halle und sein langer Schatten aus, dann geht die goldene Wand beim Drehen an, während der Saal hinter ihm verlischt; Coxon läuft dabei los (Seitenansicht → Rückenansicht) |
| 4.11 | 4.12 | die Kamera steigt über die goldene Wand, bis sie nur noch eine Linie im Grundriss ist; ihr Goldboden öffnet sich zu zwei dunklen Räumen |
| 4.12 | 4.14 | ein Grundriss, eine Fahrt: Raum BUILDING IT mit der Maschine, durch die Tür in Raum SAFETY; dort kippt die Draufsicht zur Seitenansicht vor den Planschrank |
| 4.14 | 4.15 | der Schrank wächst, bis seine Oberkante eine Straße ist; er springt hinauf, die Becher fallen |
| 4.15 | 4.16 | Rückzug: die Schubladen kommen als Treppe heraus, NO · GOOD · PLAN, dahinter das Meer der Schränke |
| 4.16 | 4.17 | das Schild THE PLAN bleibt stehen, alles andere wechselt: vier Goldkanten der Schubladen → vier Schwellen, er springt in die Schublade, sie ist ein Wagen |
| 4.17 | 4.18 | Umbau auf offener Bühne, nur das Schild THE PLAN bleibt: die Schlucht geht auseinander, das Gleis fällt weg, die Mitfahrer ducken sich, Schubladen kommen von unten, die zwei Lampen sinken und sind die Griffe; er steigt mit dem Karton auf die Kante |
| 4.18 | 4.19 | die vier Wände der Schublade, aus der wir hinaufschauen, sind die vier Goldleisten eines Rahmens; ein leeres Blatt legt sich über Raum und Krug, der Rahmen hängt an der Museumswand, darunter das einzige Schild |
| 4.19 | 4.20 | eine Welt, Seitfahrt zur Tür, über der EXIT angeht |
| 4.20 | 4.21 | durch diese Tür: der Rahmen rauscht vorbei, das Land dahinter bewegt sich kaum; dieselbe Tür steht noch einmal allein in der Ebene |
| 4.21 | 4.22 | die Kamera steigt, die Tür kippt um; ihr Rahmen liegt auf der Ebene und ist der Rand des Planblatts, es beginnt zu leuchten |
| 4.22 | 4.23 | senkrecht über das Blatt, die Nacht fällt auch auf das Papier: aus Hell wird Blaupause, die Linien bleiben, wo sie sind |
| 4.23 | 4.24 | das Blatt sinkt langsam mit allen Filmen weg, das zuletzt gefundene Stück bleibt in der Luft: sein Licht ist das Glas der Laterne, Kappen und Bügel wachsen heraus, deine Hand kommt |
| 4.24 | 4.25 | das Glas der Laterne wird breit → Knopf SUBSCRIBE |
| 4.25 | 4.26 | das ganze Bild war ein Ebenenstapel: es kippt weg, hängt auf einer dunklen Bühne und fächert sich auf |
| 4.26 | 4.27 | die Ebenen schließen sich zu einem flachen Blatt, es ist die erste Seite eines Buchs; darüber klappt der Deckel zu |
| 4.27 | 4.28 | das Buch wird Teil einer Pinnwand, die von unten kommt; der Zettel fährt daneben |
| 4.28 | 5.01 | die Kamera fährt, wohin der Pfeil zeigt, über den unteren Rand der Pinnwand: der Pfeil → Lichtteppich aus der Tür von oben, seine Spitze fällt zuerst |
| 5.01 | 5.02 | ein Kranschwenk über demselben Platz: von senkrecht oben auf Augenhöhe, die Leute kommen auf uns zu und gehen vorbei |
| 5.02 | 5.03 | auf dem Lichtteppich durch die Tür hinein; was dort leuchtet, ist die Papieruhr |
| 5.03 | 5.04 | die bernsteinfarbene 12 steigt zuerst, die Kamera hinterher: am Dachträger vorbei, die 12 drückt das Oberlicht auf, draußen liegt schon das Neonlicht der Straße auf dem Hallendach; über der Straße wird sie zum Warndreieck |
| 5.04 | 5.05 | eine Straße: auf „or“ reißt das Dreieck zum Stern der Grabbelkiste auf, dann hinunter ins Schaufenster |
| 5.05 | 5.06 | die Tafel SOLD kommt aus dem Fenster, dreht sich einmal und ist das Schild ANTHROPIC; die Kamera geht mit hinunter in den Park, das Schild findet nur noch einen gestrichelten Umriss, Coxon steht gerade auf |
| 5.06 | 5.07 | eine Welt, die Kamera geht dem echten Coxon nach: rechts ist schon Tag, links bleiben Krug und Umriss in der Nacht zurück; im Gehen spannt er den Schirm auf |
| 5.07 | 5.08 | er dreht den Schirm zu uns, bis der Stoff alles bedeckt; wo seine Speichen zusammenlaufen, reißt er auf, dahinter liegt der Flur, der Stoff läuft an dessen Wänden entlang an uns vorbei |
| 5.08 | 5.09 | der dunkle Bildschirm im Flur öffnet sich zum Clip C5 (`openInto`) |
| 5.09 | 5.10 | der Clip schrumpft in denselben Bildschirm; der Alarm ist aus, das Licht kommt jetzt aus dem offenen Schaltkasten |
| 5.10 | 5.11 | an der glühenden Leitung entlang durch die Wand hinaus: sie läuft als Freileitung über das Feld weiter |
| 5.11 | 5.15 | ein Feld, eine Kamera: Untertasse über den zwei Forschern → nah auf die Ausweise → ihr Koffer EVIDENCE, leer → aus ihm steigen die Zahlen als Ballons → die Nadel an einem davon |
| 5.15 | 5.16 | der helle Punkt der Nadelspitze bleibt in der Bildmitte, der Himmel zieht weg, vor der Wand ist er Kreide an einer Stange |
| 5.16 | 5.17 | eine Welt: die Kamera geht an die Scheibe heran; harter Schnitt in die Werbepause bei 594,55 s |
| 6.01 | 6.02 | das Papierband über der Tür rollt weiter und ist der endlose Vertrag auf der Wiese; eine Welt, die Kamera geht mit |
| 6.02 | 6.03 | die Kamera taucht aus dem großen FOR LIFE in die winzige Fußnote darunter |
| 6.03 | 6.04 | die zwei geschwärzten Zeilen bleiben stehen, die Kamera fährt zurück: sie hängen bei Nacht auf einer Plakatwand und werden mit leeren Bahnen überklebt |
| 6.04 | 6.05 | die mittlere leere Bahn schält sich mit ihrem Stück Bild von der Plakatwand und schwingt wie fallendes Papier: hinaus nach rechts, zurück nach links, hinunter in die Mitte. Auf dem Rückweg wischt sie die Nacht weg und den Morgen frei („Now“), dann liegt sie als gefaltetes Blatt auf dem Küchentisch und klappt auf „papers“ auf |
| 6.05 | 6.06 | das Blatt stellt sich als Papierbühne auf |
| 6.06 | 6.07 | eine Wolke nimmt die Morgensonne weg, mit dem Licht verschwindet der Schatten SOMEBODY ELSE |
| 6.07 | 6.08 | das Blatt fällt flach, die Sonne kommt zurück, die Kamera geht um den Tisch; er kommt von links ins Bild, die Hand voran |
| 6.08 | 6.09 | die Fensterscheibe hinter dem Geld öffnet sich zum ganzen Bild, die Pflanzen fahren auf dem Sims mit hinaus, die zwei Stapel bleiben stehen und sind Türme, in ihrer Lücke steht die Abendsonne |
| 6.09 | 6.10 | Geldtürme → Hochhäuser, der Fensterrahmen kommt von außen ins Bild, der Mond geht hinter der Stadt auf |
| 6.10 | 6.11 | Rückzug durchs Fenster: es ist das eine helle in einer dunklen Hausfront |
| 6.11 | 6.12 | das Zitat erlischt, die dunkle Hausfront wird glatter Lack, das helle Fenster bleibt als Lichtreflex und daneben geht das Glanzlicht auf; die Kamera geht zurück, bis der ganze Füller zu sehen ist |
| 6.12 | 6.13 | der Stift geht aus dem Bild, und das Fensterlicht, das bisher nur auf der Zeile lag, öffnet sich über das ganze Blatt: Es ist Tag. Die leere Unterschriftszeile bleibt stehen und ist die Linie unter NEWS, das Blatt schrumpft zur Zeitung in den Händen eines Lesers |
| 6.13 | 6.14 | die Zeitungen rollen sich zu Megafonen, die Kamera läuft dem Lärm nach bis zur Tür mit dem Band |
| 6.14 | 6.15 | das abgerissene Band 1 bis 6 kommt auf uns zu, füllt das Bild und liegt dann auf dem Küchentisch |
| 6.15 | 6.16 | der Dampf der Tasse schwillt zu Wolkenbänken: die vordere rollt nach links und nimmt die Küche mit, die anderen werden erst rot, dann nachtblau und bleiben als Nebelwand; davor steht er an der Kante, hinter ihm das Haus mit der offenen Tür („But“) |
| 6.16 | 6.17 | Brückenlinie → Schwanenhals des Mikrofons |
| 6.17 | 6.18 | das Mikrofon bleibt, um es herum geht das Licht im Senatssaal an |
| 6.18 | 6.19 | Senatswand fliegt als Kulisse hoch, Bankbogen → Ring der ersten Maschine |
| 6.20 | 6.21 | das Auge auf dem Bildschirm der Prüferin schließt sich, der Schirm wird dunkel, darin geht der Clip C10 an und öffnet sich |
| 6.21 | 6.22 | Clip schrumpft in einen der Prüfräume, von oben gesehen; sein Bild verblasst zu einem Prüfungsbogen, der auf „exam“ auf dem Tisch landet |
| 6.22 | 6.23 | der Hallenboden fällt weg; die Riesenscheibe dreht sich einmal um und bläht sich auf der anderen Seite zum Ballon mit zehn Bahnen auf, der über dem Nachtfeld aus Kapitel 5 leuchtet |
| 6.23 | 6.24 | der Ballon füllt das Bild, dahinter wechselt die Welt; seine zehn Bahnen legen sich als zehn Felder hin |
| 6.24 | 6.25 | die Kamera schwenkt zu denselben zehn Feldern daneben |
| 6.25 | 6.26 | die Kamera kippt auf Augenhöhe; die dunklen Bahnen, die nur das eilige Feld hat, heben sich ab und sind eine Wand: THE HURRY |
| 6.26 | 6.27 | je zwei Bretter der Wand drehen sich um eine Achse und sind Drehtüren, dahinter wachsen drei Firmentürme |
| 6.27 | 7.01 | durch die mittlere Drehtür, die Hand und die Scheibe bleiben; ein Flügel wischt vorbei, dahinter steht die goldene Tür |
| 7.01 | 7.02 | die goldene Scheibe bleibt dasselbe Ding: um sie herum wächst das Haus, Coxon tritt aus ihrem Licht in die Tür, dann öffnet sich der Abend vom Strich der Straße aus |
| 7.02 | 7.03 | durch die rechte Tür hinein, die goldene Scheibe schrumpft auf den Bildschirm an seinem alten Platz; dann rückwärts hinaus in blaue Dämmerung, nur die Tür leuchtet; auf „board“ geht das Licht an, und das Haus ist ein Modell auf dem Rad des Vorstands |
| 7.03 | 7.04 | das Rad dreht weiter, das Haus wird zum Karton, der Blick sinkt unter die Tischkante: Nanda trägt ihn im Arm, links und rechts die beiden anderen |
| 7.04 | 7.05 | die drei Kartons schrumpfen zu Päckchen auf der Schale der Goldwaage, dahinter schließt sich der Studiovorhang |
| 7.05 | 7.06 | das gezeichnete Bild auf dem Studiomonitor geht aus, der Clip C8 geht darin an und öffnet sich |
| 7.06 | 7.07 | Clip schrumpft in den Monitor des Stellwerks |
| 7.07 | 7.08 | der Raum fliegt an uns vorbei, zwei weitere Signale fallen und drehen dabei ihre Schrift nach vorn (DELAY 1, DELAY 2); das Abendbild geht zurück und hängt als Beweisstück im Gerichtssaal |
| 7.08 | 7.09 | ins Beweisstück hinein: die Stirnwand des Zuges klappt weg, dahinter ist der Maschinenraum, die Scheibe bleibt |
| 7.09 | 7.10 | ein Windstoß nimmt die leeren Seiten mit, jede dreht sich einmal um und ist ein Blatt Laub; sie decken den Maschinenraum zu, die Kamera steigt |
| 7.10 | 7.11 | die Kamera richtet sich auf, Hof und Haus kippen mit und verlöschen: die vier Spuren ziehen sich zu vier Seilen zusammen, das Türlicht löst sich vom Haus und schrumpft zum goldenen Ring |
| 7.11 | 7.12 | ein Tuch fällt über den Punkt. Endlage für 8.01: Tuch flieder #c9b8d8, Mitte x 960, Oberkante y ≈ 125, Saum y ≈ 915, Breite oben ≈ 450, unten ≈ 550, Lichtellipse darunter; Pendel schwingt mit 1,0 s Periode, Ausschlag 88 px bei y ≈ 645; Grund dunkles Petrol |
| 7.12 | 8.01 | Werbepause, harter Schnitt bei 777,44 s: dasselbe Tuch in derselben Lage; es fällt, und unter ihm steht statt des Punktes die Uhr aus Licht |
| 8.01 | 8.02 | die Uhr aus Licht zieht ihre Mitte ein und ist eine Sanduhr; der Boden sinkt, die zwei Simse mit Gehalt und Krug kommen hoch |
| 8.02 | 8.03 | Fahrt in den fallenden Sand: der goldene Faden wird breit wie eine Tür und ist die helle Tür, aus der er geht; die Körner fliegen als Schnee weiter, die Wand dahinter wächst langsamer (Parallaxe), so bleibt ihr Korn fein |
| 8.03 | 8.04 | die Kamera geht zur Uhr an der Hausecke, bis das Zifferblatt das Bild ist |
| 8.04 | 8.05 | das goldene Zifferblatt kippt nach hinten und ist die Oberfläche des Sandes; er läuft ab, bis nur die schmale Schicht bleibt, feine Staubringe am Glas zeigen, wo er einmal stand |
| 8.05 | 8.06 | die obere Glashälfte streckt sich gerade → hohe Papierbahn; der Sand läuft unten heraus und verteilt sich als Lichter über die Autobahn |
| 8.06 | 8.07 | das Blatt bleibt, wo es ist: die Straße kippt unter ihm weg und ist der Fußboden (ihr fernes Ende löst sich im Zimmerlicht auf, keine Kante), die Schrift verblasst zu dreißig leeren Tagen |
| 8.07 | 8.08 | die zehn Blätter bleiben in der Reihe, die Wand dahinter wechselt wie ein Prospekt, die Bodenlinie ist die Kante der Ablage; Blatt um Blatt fliegt hoch, klappt zu und ist ein Buch auf dem Stapel |
| 8.08 | 8.09 | die zwei Spiegel gehen auf, bis sie ein Fenster sind; zwei Bücher bleiben auf der Fensterbank, die anderen schließen sich zum Topf, aus zehn Jahren Arbeit wächst die Blüte |
| 8.09 | 8.10 | hinaus durch das Fenster: die Blütenblätter lösen sich, werden im Flug blass und lang, jedes ist ein Stück Leinwand an einem der ersten Flugapparate |
| 8.10 | 8.11 | der letzte Apparat hebt über unsere Köpfe ab, der Blick geht senkrecht nach unten: sein Schatten im Gras nimmt die Form eines Verkehrsflugzeugs an, Teil um Teil wird hineingelegt |
| 8.11 | 8.12 | die ausgelegten Teile schließen sich, das Flugzeug hebt vom Hallenboden ab, legt sich am Himmel auf die Seite, eines seiner Kabinenfenster geht vier Sitze breit auf |
| 8.12 | 8.13 | mit dem Kaffeetropfen hinunter: aus der Kabine, durch die Wolken, durch das Oberlicht der Halle; wo er auf das Papier trifft, geht die Arbeitslampe am Boden an, und die rissige Schraube steht als Riesenschatten an der Wand |
| 8.13 | 8.14 | selbe Halle, ein Bild: das Papier unter der Schraube wächst über den Boden und löscht die Teile, mit der Schraube vergeht ihr Schatten, nur Licht bleibt an der Wand; durch das Tor kommt das Leporello der zehn Jahre herein |
| 8.14 | 8.15 | die zehn Jahre werden durch das Tor hinausgezogen, alle Seiten hinterher, hinter ihnen gehen die zwei Flügel zu: der letzte Lichtspalt schrumpft zu einem leuchtenden Korn, und das hängt zwischen den Backen seiner Pinzette |
| 8.15 | 8.16 | das letzte Korn fällt nicht, es läuft innen am Glas herum und legt Ring um Ring die Scheibe frei, vorn golden, dahinter cyan; der Glasrand ist der Torbogen, die zwei Säulen sind die Torpfosten. Erst wenn das Tor steht, weicht die Kamera zurück: fünf Hallen im Schnee |
| 8.16 | 8.17 | eine Welt: die Kamera geht um das Ende der Reihe herum, die Scheiben rollen aus ihren Toren, jede in die Bahn, die ihr Licht gezeichnet hat; es wird Tag, und es ist ein Start |
| 8.17 | 8.18 | dasselbe Gitter von weiter oben: die Laufbahnen sind die Reihen der Prüfung, Platte um Platte wird der Hallenboden, die Läufer rollen in die Plätze, um jeden geht das Glas hoch |
| 8.18 | 8.21 | eine Halle, eine Kamera: der Zettel gleitet heran und sinkt wieder weg, dahinter sitzt der Mensch, der sich meldet |
| 8.21 | 8.22 | Fahrt zur erhobenen Hand; sie kommt herunter und hat einen Bleistift. Ihr Licht läuft über den Hallenboden, der Boden ist Papier, das Glas sinkt hinein, die Scheiben fallen flach |
| 8.22 | 8.23 | der Brief, breit wie ein Land, zieht sich zu einem langen Blatt zusammen und stellt sich auf; hinter seiner fernen Kante kommt die Kuppel hoch, unter deren Deckel er rutscht |
| 8.23 | 8.24 | die Hände lassen los, der Deckel fliegt weg, der Topf fährt hinunter wie eine Bühne: nur der Hebel bleibt, hinter ihm steht das erste der großen Räder, über die sein Seil läuft |
| 8.24 | 8.25 | rückwärts aus dem Tor der eigenen Industrie und über die Köpfe des Zuges; die sieben Räder kommen mit, jedes wird auf einem Stock aufgefangen |
| 8.25 | 8.26 | der Zug ist ein Video in deiner Hand: das Telefon schließt sich um die Straße und legt sich auf den Nachttisch; die Scheibe über ihrem Tor ist die Assistentin, ihre Schilder sind der Chat |
| 8.26 | 8.27 | die Lampe am Bett wird die Morgensonne, ihr Licht öffnet den Park; dein Telefon dreht sich quer und ist der Bildschirm der Kamera |
| 8.27 | 8.28 | der Bildschirm der Kamera, in dem er schon auf der Bank sitzt, öffnet sich zum Clip C6 (`openInto`) |
| 8.28 | 8.29 | der Clip schrumpft in dein quer gehaltenes Telefon (`setClipOut`), das Bremsseil löst sich davon |
| 8.29 | 8.30 | das Telefon sinkt, die Gartentür schiebt sich auf, wir gehen hindurch zu ihm auf die Schaukel |
| 8.30 | 8.31 | die Kamera läuft am alten Baum vorbei, hinter seinem Stamm beginnt der Laden; das Bremsseil, das hinter dem Stamm hervorkommt, zieht die Kurbel der Kasse. Der Laden liegt im Dunkeln, nur das Seil leuchtet; das Licht geht an, wenn wir ankommen |
| 8.31 | 8.32 | die Lade hört nicht auf herauszukommen: sie ist das Förderband. Die Kamera fährt auf ihrer Stirnseite in die Nacht hinaus, die Kasse bleibt am fernen Ende, wo die Maschine steht (die Regale gehen hinter ihr weg, bevor der Laden dunkel wird, kein Geisterrand) |
| 8.32 | 8.33 | eine Einstellung: die Kamera geht an der Schlange entlang, vom Fläschchen bis zu dir |
| 8.33 | 8.34 | die Kamera geht an der Schlange weiter, die Nacht wird heller; die hinteren Wartenden haben ein Seil aufgehoben und ziehen |
| 8.34 | 8.36 | eine Einstellung: die Kamera folgt dem Seil am Fläschchen vorbei bis zu ihm, dabei wird es Morgen |
| 8.36 | 8.37 | die Kamera tritt hinter ihn und schaut das Band entlang in die Sonne: das Förderband sinkt auf den Boden und ist ein Gleis, die Sonne an seinem Ende der Scheinwerfer einer Lokomotive |
| 8.37 | 9.01 | Werbepause, harter Schnitt bei 933,07 s, Formreim Schienen. Endlage: Gleis genau in der Mitte der Kamera, Fluchtpunkt x 900 / Horizont y 588, Augenhöhe 0,95 m, halbe Spur 0,75 m (`stage({ x: 0, h: .95, d: 2.4, yh: 588, cx: 900, f: 1700 })`), Masten bei X −3,4 |
| 9.01 | 9.02 | die Kamera geht in den Rücken des Farmers: die Nadelstreifen der Weste sind die Planken eines Güterwagens, die Rückennaht ist der Lichtspalt zwischen zwei Wagen, die Kamera sinkt an der Wand herab |
| 9.02 | 9.03 | gerade zurück aus der Lücke; der Farmer verschwindet hinter dem Wagen, der Zug fährt, wir laufen neben ihm |
| 9.03 | 9.04 | Fall auf den Zug, die Wagenwand füllt das Bild, in der Bewegung dieselbe Bretterwand, Schwenk in die Flucht des Zuges (Treffer-Schnitt bei 951,885 s, der einzige im Teil). Beim Aufziehen auf den ganzen Zug schmelzen die drei Feinheiten der Wagen ineinander, nichts schaltet um |
| 9.04 | 9.05 | das Maßband schnappt dem Zug hinterher, die Kamera steigt über beide Schienen und legt sich auf der anderen Seite ins Gleisbett; auf Schwellen und Schienen läuft das Licht der Lok voraus, dann überholt uns der Personenzug |
| 9.05 | 9.06 | der Luftschlauch strafft sich und ist die Kante des Viadukts, der als Wand von unten aufsteigt, kein zweiter Streifen Himmel |
| 9.06 | 9.07 | die Tafel TOO EXPENSIVE fällt mit in die Scheune und ist der Sargdeckel; der Schlauch ist vorher in sein Rohr zurückgeschlüpft |
| 9.07 | 9.08 | die Scheune schrumpft in die Heubodenluke, davor steht der Postwagen |
| 9.08 | 9.09 | ein Brief fliegt auf uns zu und füllt das Bild; der Strich, den die Feder zieht, zerfällt in Punkte und Striche, das Papier wird schmal und ist der Streifen des Telegrafen |
| 9.09 | 9.10 | der Streifen wird straff und ist die Schiene, das Büro reißt an ihm entlang auf wie Papier |
| 9.10 | 9.11 | dieselbe Einstellung, die Kamera steigt von der Kupplung über den ganzen Zug |
| 9.11 | 9.12 | Kran herunter zu dem Mann neben der Lok, ihr Lichtkegel geht uns im Dunkeln voraus |
| 9.12 | 9.13 | er reißt den Hut hoch und lässt ihn los: der Hut überschlägt sich im Abendhimmel (erst von der Seite, dann kippt er auf die Oberseite) und landet neben dem Setzkasten, der von unten kommt |
| 9.13 | 9.14 | ein blasser Druckbogen legt sich über die Lettern; die Kamera geht zurück, er liegt auf dem Schreibtisch des Präsidenten, erst auf dem ruhenden Blatt druckt sich 1893 ein |
| 9.14 | 9.15 | das Gesetzblatt richtet sich auf, der Zug kommt aus einem Tunnel in ihm, dahinter liegt die Prärie |
| 9.15 | 9.16 | dieselbe Fahrt |
| 9.16 | 9.17 | der Zug verläuft zu Streifen, sie sind die Maserung des Bretts am Zaun |
| 9.17 | 9.18 | die Filmseite reißt sich vom Nagel, füllt das Bild und fliegt über deinen Kopf in deine Hand |
| 9.18 | 9.19 | dieselbe Fahrt, der Schnellzug fährt ein |
| 9.19 | 9.20 | durch das Zugfenster auf den Platz |
| 9.20 | 9.21 | dieselbe Fahrt, Kran |
| 9.21 | 9.22 | das FOR-LIFE-Band reißt quer durch, das lose Ende rollt sich ein und schlägt hoch, die Kamera folgt ihm über das Dach in den Himmel; hängend ist es der Bremsbalken über den fünf Rädern; ihre Oberkanten kommen schon vor dem sinkenden Haus hoch, der Himmel steht nie leer. Die Zacken sind die Papierkante selbst |
| 9.22 | 9.23 | das Licht des mittleren Rads geht aus, die Kamera fährt hinein (Rad und Saal wechseln weich, solange beide Bilder gleich sind), das Rad legt sich hin: seine acht Ringe sind die Bankreihen des Saals, die Leute kommen dahinter hoch, der Tisch mit dem liegenden Gesetzblatt schiebt sich von unten herein |
| 9.23 | 9.24 | dieselbe Fahrt, du stehst am Pult |
| 9.24 | 9.25 | dein Sprechring legt sich hin und ist der Rand des runden Esstischs, du setzt dich |
| 9.25 | 9.27 | derselbe Abend, das Schattentheater läuft weiter (9.26 lachen und vorbeugen); die Unterarme liegen bis zum Tisch, jede Schattenfigur sinkt hinter ihre Leute, bevor die nächste aufsteht |
| 9.27 | 9.28 | eine Kamera: an deiner Schulter vorbei von der Wand hinunter auf den Tisch, die Freunde werden unscharf, das Goldglas am Rand ist so hoch wie das Bild, auf „million“ dreht sich sein Preisschild um |
| 9.28 | 9.29 | es wird Nacht um den Salzfaden, er ist der Lichtspalt zwischen zwei Türflügeln; die Flügel gehen auf, die Tür ist dabei nie leer |
| 9.29 | 9.31 | dieselbe Fahrt nach vorn; die aufgehende Scheibe schiebt IS IT TRUE? aus dem Bild (9.30) und dreht dir den Rücken zu; du trittst dabei klein hinter der mittleren Tür hervor; in 9.31 geht sie hinter dem Horizont unter, der Strom der vielen Scheiben kommt von vorn an der Kamera vorbei |
| 9.31 | 9.32 | die goldene Scheibe verliert ihre Ringe (Gold auf Gold) und ist die Sonne hinter dem Hügel, die übrigen drehen sich auf die Kante und sind weg |
| 9.32 | 9.35 | eine Fahrt den Hügel hinunter bis an den Karton; zu 9.35 erst seitlich am ersten Mann vorbei, dann an den zweiten heran |
| 9.35 | 9.36 | das goldene Band HEAR THEM OUT wächst, seine Lochkante bleibt im Bild, bis es der Kopf der Lampe ist: nie eine leere gelbe Fläche |
| 9.36 | 9.37 | die Kamera zieht sich durch das Fenster eines Hauses zurück, der Clip C3 wächst aus dem Fenster (`openInto`) |
| 9.37 | 9.38 | der Clip schließt sich in das Schild, das sie hochhält (`setClipOut`) |
| 9.38 | 9.41 | eine Fahrt über den Plan; beim Schwenk liegt Morgendunst über der fernen Hälfte, alles auf deinem Feld steht klar davor |
| 9.41 | 9.42 | der Lichtkreis der Lampe hebt sich als Knopf SUBSCRIBE aus dem Plan, richtet sich auf und ist das Schild über dem Papiertheater |
| 9.42 | 9.43 | das Schild bleibt am Rahmen hängen, der Deckel steigt aus dem Boden und schließt sich über der Bühne: das Papiertheater ist ein Heft |
| 9.43 | 9.44 | das Heft legt sich hin, darunter liegt der erste Kommentar |
| 9.44 | 10.01 | die Kamera taucht in den goldenen Nadelkopf, bis nur Gold da ist: er ist die goldene Kugel in der Halle, auf ihr glühen die Ringe der Scheibe auf, von ihr zurück durch die offene Tür |
| 10.01 | 10.03 | dieselbe Fahrt an der Seite entlang |
| 10.03 | 10.04 | gleich nach „right“ in die Zeile hinein, die übrigen Zeilen treten zurück, die Zeile in Amber bleibt stehen (Papier auf Papier), dann kommen die Risskanten von außen herein: die Seite ist das Blatt in ihrer Hand; der Stift auf dem Tisch kommt erst während der Rückfahrt (Blitzregel) |
| 10.04 | 10.05 | der Hebel zieht das Seil, die Kamera fliegt mit ihm durchs Fenster auf die Bahn |
| 10.05 | 10.06 | eine Fahrt: das Schild LAW löst sich, taumelt und liegt als Teller auf ihrem Tisch, die Kamera fährt dabei rückwärts durch ihre Haustür; draußen fallen die Seile, die Räder rollen aus |
| 10.06 | 10.07 | hinaus zum Zweig, an ihm vergeht ein Jahr, zurück durch dein Fenster; die Kamera fährt dicht an dir vorbei, du kommst vom linken Rand ins Bild |
| 10.07 | 10.08 | du drehst dich um, der Arm schwingt das Telefon seitlich hoch, aus seinem Bild wächst die Röntgenscheibe über deinen Rücken |
| 10.08 | 10.09 | die Scheibe ist das Bild im aufrechten Telefon, dahinter klappt die Gedankenseite auf (Zeichnung → offener Gedankentext) |
| 10.09 | 10.10 | das Tuch liegt als Haufen am Boden, Fahrt an das Ende der Zeile: Dort liegt ihr Daumen, auf „reason“ hebt er sich und lässt den Abdruck in Amber zurück; Nachbarzeilen und Risskante bleiben groß am Rand |
| 10.10 | 10.11 | der innerste Bogen des Fingerabdrucks ist die Tür, die anderen Linien verblassen: Flug hindurch, dann zurück in den Saal, sie steht offen |

### Nähte und Flackern (gilt für jeden Übergang, geprüft in Hook und Teil 1 bis 3)

- Bei u = 0 zeichnet ein Übergang dasselbe wie das alte Bild, bei u = 1 dasselbe wie das neue. Was dann noch bleibt (Korn, Kanten von 1 px, kleine Teile), nimmt `seamless(out, { a: .08, b: .12 })` aus dem Bausatz weg:
  Die ersten und letzten 2–4 Bilder gehen weich in die echten Bilder über. Kein Ersatz für eine Verwandlung.
- Ganze Flächen nicht hin und her schalten: höchstens 3 Helligkeitswechsel je Sekunde auf über 25 % des Bildes. Messen: `python3 tools/flash.py VIDEO FILMZEIT_DES_ERSTEN_BILDES`.
  Gefährlich sind mehrere Nächte hintereinander (2.24), viele helle Dinge, die schnell vorbeilaufen (Banner 1.14, Bankreihen 1.18, Fließband 2.25, Schlösserwand 2.28, Lampenraster 3.30): Fläche dunkel lassen, bis die Fahrt steht (1.18: nur ein Tisch bleibt hell), oder langsamer fahren (1.14).

### Übergabe H.17 → 1.01

Die Kamera ist beim Zeilenbeginn 1.01 (73,63 s) noch in Bewegung und kommt 0,5 s danach an. 1.01 zeichnet dieselbe Szene weiter, ohne Schnitt; geprüft:
`pg.draw(ctx, t)` ist ab 73,63 s Bildpunkt für Bildpunkt das Bild von H.17.

    import { page17, LEN17 } from '../lib/sH_parts.mjs';   // const pg = page17(T, R);   (nur T und R; der dritte Parameter gehört H.17)
    import { BIG, bigText, thoughtPage } from '../lib/f123_kit.mjs';
    pg.draw(ctx, t);                                       // Halle + Auge + Bahn, wie H.17 sie verlässt
    pg.hall(ctx, t); pg.eyeDraw(ctx, t);                   // oder in Ebenen …
    pg.page(ctx, t, { lines: (i) => …, bright: (i) => …, loop: { i: 8, u } })   // … mit jeder Option von thoughtPage: stockende Schrift über lines(i) 0..1, Leuchten über bright(i), Kringel hinter Zeile i über loop
    const Z = pg.cam(t);                                   // {s, x, y}: px je Einheit, Bildpunkt der oberen Mitte der Bahn; für eigene Kamerafahrten hier ansetzen

Endlage: s = 1,76, x = 960, Zeile 7 („no, that is not right yet“) steht fertig geschrieben auf Bildhöhe y ≈ 560, darunter ist die Bahn leer: Zeile 8 gehört 1.01
(y ≈ 735, Zeilenabstand 176 px). Danach steigt die Kamera 26 px in 3 s; braucht 1.01 mehr Zeilen, muss sie schneller steigen (y > 885 bleibt frei).
Schrift der Bahn: `BIG` (`xh` 34, `pitch` 100, `left` −436, Text über `bigText(i)`); eigene Zeilen über `text: (i) => …`.

### Teil 8: Abweichungen vom Bildplan (`docs/shots.md`), jeweils weil das Bild den Satz so auch ohne Ton zeigt

- **8.04** Die Zeile legt sich in die Zeit, die der Zeiger beim Zurückgehen freigibt; er läuft dem letzten Wort voraus. **8.05** ist dieselbe Uhr, gekippt.
- **8.02** Goldplatten und Krug zerfallen beim Kippen zu Sand, beide Strahlen fallen in dasselbe Glas. **8.07** Das Blatt geht wie eine Ziehharmonika auf: die Maschine zieht am Ende, jede Seite wächst aus der Kante der vorigen.
- **8.12** Flugzeug von außen, aufgeschnitten auf vier Sitze: „we“ trägt Orange. **8.13** heißt SOMETHING TO LOOK AT (Wortlaut des Satzes): Eine Arbeitslampe am Boden wirft die rissige Schraube so groß wie ein Flugzeug an die Hallenwand, sie hockt davor, Arme auf den Knien. Auf „blank page“ sind Schraube und Schatten weg, nur das Licht bleibt. **8.14** TIME TO LOOK steht als Licht am Hallentor, sie hält die Hände gegen die Seiten.
- **8.15** Die Sanduhr steht riesig vor der Stadt, der Mann auf der Leiter trägt Petrol. **8.16** Fünf Hallen ohne Namen, zwei stehen still, WEEKS, REASON UNKNOWN. **8.17** Die Läufer sind die Scheiben selbst.
- **8.19/8.20** Der Zettel trägt das ganze Zitat mit Absender ONE OF THE AGENTS. **8.21** Es meldet sich ein Mensch zwischen den Scheiben, deren Rand sich in seinem Licht golden färbt.
- **8.22** Kein Zähler: 1.386 Namen (63 × 22) stehen wirklich auf dem Papier, dahinter MORE THAN 1,300 als stehende Zahl, SINCE JULY. Auf „companies like these“ bekommt jeder Name ein kleines Scheiben-Siegel.
- **8.23** Erst Nadelstreifen (US-Regierung) und ein Ärmel der Unterzeichner, auf „together with other countries“ vier Ärmel aus anderen Stoffen. **8.24** Eine Person zieht den Hebel, beide Hände geschlossen um den Griff (`clasp8` rechnet die Arme vom Griff aus, was sich bewegt, ist der Körper): auf „brake“ an die Brust, dann ein Schritt zurück, auf „at once“ das ganze Gewicht über die Fersen; sieben Räder stehen gleichzeitig.
- **8.25** Auf den Rücken der Demonstrierenden das Scheiben-Zeichen ihrer eigenen Firmen; sieben Schilder sind die Räder aus 8.24. Die Bremsbacke sitzt seitlich am Rad (oben sah sie aus wie eine Augenbraue).
- **8.26** Deine Hand deckt den Schirm ganz zu, sein Licht kommt nur noch zwischen den Fingern heraus; das Bremsseil liegt schon um dein Telefon und zieht. **8.27** Bank von vorn, die Kamera geht um ihn herum: auf „left the million dollars“ kommt hinter seinem Karton der Goldkrug zum Vorschein, den er stehen ließ. Er wird gefilmt, der Clip beginnt im Bildschirm der Kamera, gleicher Ausschnitt. **8.29** Telefon quer in beiden Händen, die alte Frage MY BACK HURTS (1.09) rutscht samt Antwort hoch, darunter tippen die Daumen MY BACK AGAIN.
- **8.30** Er sitzt auf der Schaukel seiner Kindheit zwischen seinen Eltern, volles Zitat, auf „old“ wird das Laub golden. **8.31** Schild NOT FREE; die Summe bleibt auf Fragezeichen stehen, weil der Satz keine Zahl nennt.
- **8.32/8.33** Eine Einstellung bei Nacht: Maschine, Band, Bremshebel, lange Schlange; auf „yours“ dreht sich der Kopf im orangen Mantel zu uns. **8.34 bis 8.36** Eine Einstellung bis zum Sonnenaufgang: Tauziehen um dasselbe Fläschchen, ein einziges Seil (am Flaschenhals verknotet, um den Poller gelegt, in seinen Händen). Auf „says“ läuft das erste Licht als Keil über den Himmel, das Zitat steht dunkel auf hell, mindestens 7,7 : 1.
- **8.37** Eine Lokomotive auf „anyone“, sieben auf „whole industry“.

### Teil 9 und 10: Abweichungen vom Bildplan (`docs/shots.md`), jeweils weil das Bild den Satz so auch ohne Ton zeigt

- **9.03** Der Zug fährt über eine Holzbrücke, man sieht die Tiefe unter den Männern; auf „every“ zieht die Kamera auf, jeder Wagen hat seinen Mann am Rad. **9.04** Ein Maßband am letzten Wagen misst den Bremsweg. **9.05** Aus Radhöhe. **9.06** Unter dem Viadukt.
- **9.07** Sarg und Baumstamm mit 9¾ Ringen: ALMOST 10 YEARS. **9.08** Säcke mit U.S. MAIL, ein Brief fliegt auf uns zu. **9.09** RAILROAD MANAGERS als Tafel, der Streifen läuft davor.
- **9.10** Der Bremser auf dem Dach wird abgeworfen und landet im Heu, er steht wieder auf und winkt. **9.11** Freie Kamera in Metern, Schienen mit Schwellen in echter Perspektive; die Wagen bleiben auf einen Schlag stehen. BEFORE und LESS THAN A FIFTH als zwei Balken mit gleicher Nulllinie (830 m und 145 m, gezeichnet ohne Meterzahl). Das Bremslicht läuft in sechs Bildern von der Lok durch alle fünfzig Wagen nach hinten.
- **9.13** Setzkasten mit Messingschild. **9.14** Ein Präsident unterschreibt (kein Gesicht), Coffin steht klein am Zaun; der Bogen trägt LAW und 1893.
- **9.17** Das Brett hat für jedes Jahr dieselbe Länge (160 px, 9,72 Jahre). Darunter die Filmseite mit 12 Kerben: genau ein Jahr. **9.18** Du hältst die Seite im orangen Ärmel gegen den Himmel, auf „that time“ leuchten die zwölf Kerben nacheinander auf.
- **9.20/9.21** Ein Platz, eine Kamera: FOR LIFE wird Wort für Wort über dem Untertitelband frei, dann läuft das Papier ohne Ende weiter; Tage 1 bis 6, das Band reißt nach 6 DAYS. **9.22** Neun Menschen springen zusammen auf den Balken, auf „together“ stehen alle fünf Räder.
- **9.23** Unter LAW steht nichts, die Abgeordneten zucken mit den Schultern; dann springt das Blatt vom Tisch hoch und trägt NEVER HEARD OF IT groß in der Bildmitte. **9.24** Du stehst am Pult (orange).
- **9.25 bis 9.28** Salzfläschchen und Serviette stehen den ganzen Abend vorn auf dem Tisch; in 9.28 wird aus ihnen die Sanduhr und das erste Stück Plan. Die Öllampe ist das eine Licht des Abends. **9.26** Lachen mit Gesten: Er wirft den Kopf zurück, sie hält die Hand vor den Mund, einer klatscht, eine flache Hand schlägt zweimal auf den Tisch, dass die Gläser hüpfen, der Schattenmann verbeugt sich.
- **9.29 bis 9.32, 9.38** Schatten am Boden haben die Form der Leute (Beine, Mantel, Kopf), das Türlicht nimmt mit dem Abstand zur Tür ab. **9.29** Drei Türen stehen frei auf der Ebene, ihre Flügel gehen aus dem Lichtspalt auf, IS IT TRUE? steht am Himmel hinter ihnen. **9.30** Die Scheibe geht wie ein Mond auf und dreht dir den Rücken zu. **9.31** Der Strom der Scheiben teilt sich um die goldene.
- **9.32** N*: Sie kommen mit Kartons über einen Hügel, die Köpfe zuerst. Coxon gelb, Kokotajlo violett, die anderen in Tagesfarben ohne Namen. In den Kapiteln 8 und 9 trägt niemand Rosa oder einen Haarknoten: Das ist allein die Frau aus Kapitel 10 („You've never heard of her“). **9.34** Das Feld „cost“ bleibt leer.
- **9.36** Die drei Punkte der Seite werden wieder Zeilen, dann Hausfront im Morgenlicht mit einem 16:9-Fenster. **9.39** Drei Filmstreifen zeichnen den fehlenden Teil wie Stifte.
- **9.40 bis 9.44** Gegenstück zu 4.24 bis 4.28 mit eigenen Bildern: Lampe auf dem Plan, Lichtkreis = SUBSCRIBE, Papiertheater mit dem Güterzug, Heft SOON, erster Kommentar mit goldener Nadel.
- **10.01** Die Tür aus dem Hook von innen, offen, mit Sonne; die Frau in Rosa (`HER`) führt durch das Kapitel. Der Titel steht, bis „one of these“ kommt. **10.02** Keine Haken (gehören #118): Jede Hand malt einen Punkt in der Farbe ihres Ärmels hinter ihren Monat, am Ende steht eine bunte Spalte da, viele Menschen. **10.03** „better hide this step“ steht in Amber: genau die Zeile, die man sonst nicht gesehen hätte.
- **10.04** Anders als in `shots.md` liegt ein Stift bereit: Auf „nobody“ schiebt sie ihn aus dem Bild, auf „sign“ greift sie zum Hebel, so ist auch ohne Ton zu sehen, dass es nichts zu unterschreiben gibt. **10.05** Fünf Räder an fünf Seilen eines Schilds LAW, keine Firmennamen. **10.08** Röntgenscheibe mit sechs Beschriftungen. **10.09** Dieselbe Seite wie 1.10, das Tuch fällt herunter. **10.10** Die Seite bleibt eine Seite: Der Abdruck gehört zu ihrem Daumen, auf „woman“ öffnet sich darin die Tür.
- **10.11** Ihr Weg nach Hause durch die offene Tür. Ab 1162 s fast ruhig bis zum Filmende; x 110–720 und 1200–1810, y 260–610 bleiben leere Wand (Endkarten), die Tür steht samt Rahmen auf x 726 bis 1188.

### Teil 4 und 5: Abweichungen vom Bildplan (`docs/shots.md`)

Der Satz bleibt, das Motiv ist genauer, reicher oder wäre sonst schon verbraucht gewesen (Münzstapel, leerer Stuhl, Wochenleiste, Kittel am Haken, Lupe, Kompass).

- **4.01** Kein Aufriss, sondern ein ganzer Büroraum von schräg oben: 66 Plätze in sechs Reihen unter Lampen, jemand geht mit einem Becher durch die Reihen, der Karton steht schon auf einem Tisch. Bei ENDGAME und CRUNCH TIME gehen die Lampen aus, alle schauen hoch. CRUNCH und TIME hängen an ENDGAME und kommen unter seiner Grundlinie heraus (`sign3`, `under`), kein Wort fällt durch ein anderes.
- **4.02** Über jedem der Leute vor der Glasfront steht dieselbe Denkblase, ein brennendes Haus mit Fragezeichen; „du“ in Orange. **4.04/4.05** Pedalraum in Riesengröße: auf der Bremse steht niemand, Kokotajlo kommt unter seinem Namen herein und bleibt darunter stehen; auf dem anderen Pedal ein Schuh, darunter der Goldkrug statt Münzstapeln.
- **4.06** Steinblock MORTGAGE auf dem Dach zerspringt, MONTH 1 und MONTH 2 gehen als Monde hinter den Hügeln auf. **4.07** Veranda, an dir wachsen Nest, Ranken und Schnecke. **4.08** zwei Gewichte am Stuhl, Gold und Herz.
- **4.09** das Herz liegt auf dem Hebel. **4.15** sieben Becher M bis S auf der Schrankkante, ONE WEEK. **4.16** Schubladentreppe NO · GOOD · PLAN, dahinter gehen alle anderen Schränke mit auf.
- **4.17** die Schublade ist ein Wagen mit fünf Leuten, das Gleis bricht vor uns ab. **4.18** er steht mit dem Karton neben dem Goldkrug auf dem Schrank, sein Satz steht auf der Front der Schublade; wir sinken hinein und schauen zwischen vier kahlen Wänden zu ihm hinauf, er geht vom Krug weg.
- **4.19** Museumssaal bei Nacht: Dinge, die wir gesehen haben, auf kleinen Sockeln im Halbdunkel, nur der Rahmen THE PLAN ist leer. **4.20/4.21** die EXIT-Tür desselben Saals steht danach allein in der Ebene THE FUTURE.
- **4.26** hängende Ebenen SKY · HILLS · PEOPLE · LIGHT auf einer Bühne. **4.27** Buch mit SOON auf dem Deckel. **4.28** Zettel an der Pinnwand zwischen dunklen Kommentarzetteln.
- **5.02** ein Platz statt dreier Schnitte: die drei Namen an den Häusern, zehn Leute mit Kartons, 10 am Himmel, die Gründe auf dem Lichtteppich. **5.03** Nanda zählt mit der Taschenlampe: Zahlen, die der Strahl berührt hat, bleiben dunkel und klar. **5.05** Schaufenster mit Drehtafel statt Fünfziger-Plakat.
- **5.06** der andere Coxon, der noch dort wäre, ist nur ein gestrichelter Umriss mit dem Schild ANTHROPIC: zwei Monde ziehen darüber, das Schloss springt auf, das Gold fliegt hin und fällt durch ihn hindurch; der echte ist schon gegangen. **5.07** Schirm bei klarem Himmel statt Kompass, am hellen Tag.
- **5.08/5.10** Flur mit Alarmlicht FIRE, er fühlt die kühle Wand: aus seiner Hand läuft Reif über Wand, Boden und Decke, auf „fire“ ist der ganze Flur blau. Danach prüft jemand in Ruhe den Schaltkasten, drei Leute kommen hinter ihm aus der Tür und gehen zum EXIT, er bleibt stehen. **5.12** Ausweise SCIENTIST, er trägt denselben. **5.13** offener Koffer EVIDENCE mit leeren Mulden.
- **Clips 4.03, 5.09 (und 8.28)** Stanford hat oben links eigene Schrift, unser Etikett ORIGINAL FOOTAGE steht dort oben rechts (`label` in `scenes/clips123.mjs`). In 5.09 steht der Professor hochkant links, rechts groß sein Satz, Wort für Wort auf seiner Stimme (`said`).
- **5.14** die Zahlen sind Ballons aus dem leeren Koffer. **5.16** Kreide an einer langen Stange, die Wand sinkt in der Linie weg. Narayanan trägt Graphit (Export `NARA` in `lib/s5_parts.mjs`), Blau gehört Christiano.

### Teil 6 und 7: Abweichungen vom Bildplan (`docs/shots.md`)

Der Satz bleibt, das Motiv zeigt ihn ohne Ton genauer oder war im Film schon verbraucht (Kasten im Kasten, leerer Stuhl, Preisschild, Tacho, Schnee).

- **6.02** Drei Leute gehen auf dem Vertrag, und während er sich ausrollt, wird es Abend und ihr Haar weiß: FOR LIFE. **6.04** Plakatwand statt Kasten im Kasten: Die geschwärzten Zeilen werden leer überklebt, danach sieht niemand mehr, dass etwas fehlt. Die Kollegin trägt ihren Karton im einen Arm, die andere Hand redet und legt am Ende den Finger an die Lippen.
- **6.05 bis 6.08, 6.15** Morgenlicht von links durchs Fenster, nie Lampe. **6.06** SOMEBODY ELSE ist ein Schatten an der Wand, zu dem niemand gehört. **6.07** Die Sonne geht, das Zimmer wird kalt, ein Ärmel zieht die Reihe vom Tisch. **6.08** Dasselbe Blatt, die andere Seite des Tisches: Dort sitzt er.
- **6.09** Zwei Geldtürme gegen zwei Menschen; der zweite Turm bleibt unter der Linie $2,000,000, in der Lücke steht ALMOST. Die Abendsonne steht tief zwischen den Türmen; ihr Schatten kommt auf die beiden zu und liegt auf „two million“ über ihnen. Kokotajlos Frau trägt Moosgrün, Rosa bleibt für Kapitel 10. **6.11** Das Zitat ist eine Inschrift an der Hausfront (lesbar), klein ist das eine helle Fenster.
- **6.12** Eine Hand hält den Füller, die andere schraubt ihn zu; auf „sign“ sitzt die Kappe, danach steht nur noch die leere Zeile da. Es ist Abend im Zimmer, das Licht des Fensters liegt allein auf dieser Zeile. **6.13** Mundpropaganda: ein Platz voller Leute mit derselben Zeitung, aus den Seiten werden Megafone. **6.14** Auf dem Band stehen die Tage 1 bis 6, am sechsten reißt es (17. bis 23. Mai 2024).
- **6.15** Erst kommen die Dinge zurück, das Geld zuletzt: Er behielt es. Auf „keep“ liegen seine Hände offen auf dem Tisch, auf „money“ schließen sie sich um die Anteile und zwei Geldtürme und ziehen sie zu ihm heran. **6.16** Die Nacht vor dem Morgen: Licht kommt nur aus der offenen Tür hinter ihm. Die Brücke leuchtet Platte für Platte erst unter seinem Fuß auf, vor ihm steht der Nebel.
- **6.19/6.20** Salzsee in der Dämmerung statt Werkbank: Jede Maschine baut die nächste größere, die Prüferin mit dem Auge auf dem Bildschirm kommt nicht nach und steht am Ende winzig zwischen zweien.
- **6.22** Prüfräume bei Nacht, an jedem Tisch eine Lampe; auf „late“ gehen die Lampen aus. **6.23** Das Nachtfeld aus Kapitel 5: Der Ballon leuchtet wie eine Laterne, Kokotajlo hält die Schnur in der Faust und knotet mit der anderen Hand sein Schild an, „– – %“, weil der Satz die Zahl noch nicht nennt. 10 %, 50 % und 90 % stehen über dem Professor, die Untertasse aus 5.11 kommt auf „aliens“ dazu; auf „hate it“ sticht er mit der Nadel nach dem Ballon, und der zuckt weg.
- **6.24/6.25** Beide Male DANIEL KOKOTAJLO’S ESTIMATE, in 6.25 dazu SLOWLY, IN THE OPEN. In 6.24 sind sieben Felder und ein Teil des achten dunkel (more than 70 %), in 6.25 eines (about 10 %).
- **6.26** Wand statt Tacho: Was nur in der Eile dunkel wird, ist die Gefahr. **6.27** Drei Firmentürme mit den Namen aus 5.02 (nur Schrift), ihre Drehtüren drehen durch, die Hand bremst nichts; kein harter Schnitt, wir gehen hindurch in 7.01.
- **7.02** Eine Straße statt zweier Türen auf Weiß: Abend, eine Nacht zieht über ONE DAY hinweg, Morgen. Sein Name steht auf der Mauer, an der er vorbeigeht. **7.03** Modell auf einem Rad statt Organigramm: fünf Leute halten den Kranz, einer davon ist er.
- **7.04** Aufkleber auf den Kartons statt Preisschilder: AT LEAST $1,000,000, PAY CUT, OVER 90 %, ALMOST $2,000,000, je mit Namen. Nanda steht einen Schritt vor den beiden anderen. Mit jedem Aufkleber sackt ein Karton tiefer, Kokotajlos am tiefsten. Kokotajlo war bereit zu zahlen, er hat nicht verzichtet.
- **7.05** Auf der einen Schale die Päckchen der drei, auf der anderen seine Worte, bis sie gleich schwer sind. **7.07** Stellwerk: Er bekommt den leeren Stuhl in der Reihe, auf „stop“ fällt der Signalarm, und der Zug NEXT CHATGPT bremst mit Funken. Am Hebel sitzt der Vorsitzende: brauner Tweed, graues Haar, damit ihn niemand für Christiano (blau) hält.
- **7.08** NOBODY PUSHED BACK ist sinngemäß, daher ohne Anführungszeichen; am Pult steht COMMITTEE CHAIRMAN, IN COURT, und dort steht derselbe Mann in braunem Tweed. **7.09** Bremse am Rad der Maschine, daneben das Buch: zwei Einträge, unter WHEN und WHY nichts.
- **7.10** Laub statt Schnee oder Grundriss: drei Spuren vom Licht der Tür weg, eine zurück. **7.11** Vier Fäuste an vier Hebeln, jede zieht verschieden stark, alle Seile laufen in denselben Ring.
- **Teil 6 bis 10, Fußschatten** Wo der Grund hinter den Untertiteln hell ist, fällt der untere Bildrand in Schatten: dieselbe Farbe (#2b2f78, multipliziert) und Höhe (y 770 bis 925) wie `footed` in `lib/sH_parts.mjs` für Hook bis Teil 5. Die Stärke hängt nur an der Filmsekunde, die Fenster stehen in `lib/s6_parts.mjs` (`FOOT6`). Um die vier Clips ist er immer weg. Wer eine Szene heller macht, prüft ihr Fenster mit den echten Untertiteln.

## Werbepausen (harter Schnitt genau an der Marke, mit Formreim)

1. 2:46 nach 1.20: zurückgeschobener Stuhl → Klassenzimmer. 2. 6:42 nach 3.30: Lampenreihe → Lampen über dem Büro, von schräg oben.
3. 9:54 nach 5.17: beschlagene Scheibe → Türschild. 4. 12:57 nach 7.12: Tuch → fallendes Tuch. 5. 15:33 nach 8.37: Schienen → Prärie.

## Wiederkehrende Fäden

- **Karton** (H.01, H.04, H.06, 4.18, 8.27, 9.32): Preis des Gehens; am Ende fehlt er.
- **Goldkrug, AT LEAST $1,000,000** (H.06, 4.18, 8.02, 9.28). **Leeres Planrechteck** (4.19, 4.22, 5.03, 9.27, 9.38), füllt sich nie ganz.
- **Die Klasse** (1.18, 2.01–2.20, 6.22, 8.18–8.21, 9.31). **Rückenschmerz** (1.09, 8.29, 10.07). **Affe an der Leine** (H.13–H.16, 3.16).

## Genauigkeit (Bild darf nicht mehr behaupten als `faktencheck.md`)

- Kokotajlo: „were ready to give up“, nie „gave up“. Coxon: „at least a million“, Anteile lagen zwei Monate vor dem ersten Stichtag.
- 5.02: „over safety or over how they are run“, keine Namen. 8.16: Grund der Pausen unbekannt. 7.09: Wann und Warum offen.
- 1.08 nennt Google als Quelle. 6.24/6.25 sind Kokotajlos Schätzung (Name dazu). 9.02 „the story goes“: zurückhaltend, kein Blut.
- Firmennamen nur als Text, keine Logos. Keine Porträts, keine KI-Bilder. Altman und Huang kommen nicht vor.

## Nicht wiederholen

- #118 (gleichzeitig im Bau): goldenes Kästchen-Blatt vor Sternenhimmel, Liste mit Tintenhaken, zwei Leitungen, Hochsprunglatte, neuer Stern über der
  Stadt, Handtuch-Gebirge, Dominoreihe, Bootsspur, Lichtring im Krankenhausflur, Punkteschale, Fragezeichen-Himmel, Flur mit Schlüssel und Tochter.
- #103: Lichtarm, Ring als Schleife, Labortür-Wand, Jahrestreppe, Tempohebel, END OF 2028. #115: goldene Kurve über der Stadt, vier Schlösser,
  DNA-Helix, Glasvitrine, Laptop-Zimmer. #105: Banktempel, Straße der drei Banken, Kassenbuch, Schutzkuppel. #98: Mondkapsel, Ankunftstafel. #77: Klapptafel, Ring.
- 2.28 (Schlösser) und 6.26 (Tacho) müssen deshalb anders aussehen: viele kleine Schlösser verschiedener Bauart, Tacho nur als Halbkreis aus Feldern.
