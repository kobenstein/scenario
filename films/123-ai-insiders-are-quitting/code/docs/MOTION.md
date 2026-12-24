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
| H.01 | H.02 | Schatten der Figur und Lichtkeil → Namenslinie (Kamera geht hoch und herum) |
| H.02 | H.03 | ein Sturzflug ohne Schnitt: sein Karton auf der Karte wächst zum Haus ANTHROPIC, der Schlitz des Kartons wird der Eingang; die Warnwelle legt den Boden des nächsten Bildes frei |
| H.03 | H.04 | die zwei gleichen Fenster drehen sich auseinander: CLAUDE auf die Kante → Bildschirm der Chefin, CHATGPT → Bürofenster zur Stadt |
| H.04 | H.05 | der Bildschirm schwenkt zuerst zu uns auf, danach wächst die Sprechblase aus ihrer eigenen Spitze in sein Licht |
| H.05 | H.06 | Chat-Cursor → Kante des Glaskrugs, Antwort zerfällt in Goldplatten |
| H.06 | H.07 | aus dem Fuß des Krugs läuft eine Goldlinie über den Tisch → Zeitschiene, zwei leere Monatsrahmen klappen aus ihr hoch, am Ende steht das Schloss |
| H.07 | H.08 | Schlüsselloch → Türspalt |
| H.08 | H.09 | eine Welt: der Weg läuft vom Spalt weiter in den Park, das Haus schrumpft in die Skyline (sein Spalt leuchtet weiter), Laterne und Bank kommen ihm entgegen |
| H.09 | H.10 | derselbe Laternenkegel wird breiter und fest → Lichtfläche des Zitats; die Kamera steigt aus dem Park in ihn hinein, links und rechts steht die Stadt auf |
| H.10 | H.11 | Laterne zieht die Wörter ein → Scharnier des Zirkels, Kegelkanten → Schenkel; der Kegel öffnet sich wie ein Fächer → Zeichenbrett |
| H.11 | H.12 | Lineal biegt sich zur Rennbahn, Zirkel faltet sich zu „du“ im orangen Mantel, die Kamera kommt auf Augenhöhe herunter |
| H.12 | H.13 | Bahn kippt auf die Kante und löst sich unter dem Goldbalken auf → Waagbalken, vier Scheiben → Naben |
| H.13 | H.14 | Waage dreht sich, die Namen bleiben stehen; die Waage bremst, dein Mantel behält den Schwung und landet auf dem Affen |
| H.14 | H.15 | Fensterlicht an der Wand öffnet sich → Abendhimmel; Ringscheibe → Riesenschuh (Umriss `SHOE_OUT`), Schnur der Schale → Leine |
| H.15 | H.16 | zweites Bein geht vorbei, Leine strafft sich → Schreiblinie |
| H.16 | H.17 | geschriebene Lichtzeile → erste Tintenzeile: eine Papierrolle läuft aus der Maschine herunter über sie hinweg, dahinter steht dieselbe Zeile auf Papier |
| H.17 | 1.01 | Kamera fährt über die Köpfe der Lesenden in die Bahn, bis sie das Bild füllt (siehe unten) |
| 1.01 | 1.02 | die Gedankenseite wird zur Rückwand des Hauses aus Code; ihre Kringellinie löst sich als Lichtpunkt und zeichnet die Hintertür |
| 1.02 | 1.03 | Hintertür → Durchstreichung: zwei Striche über die Tür, das Haus klappt zur Journalseite auf, der zweite Strich wird die Linie unter dem Titel |
| 1.03 | 1.04 | die Seite wendet sich, die Kamera fährt aufs leere Blatt; ein Lichtstift zieht die Linien, A B C prägen sich ein und werden glattgewischt |
| 1.04 | 1.05 | der Punkt des Zitats rollt als Scheibe aus der Seite in die Nachtstraße, die Schreiblinie wird das Kabel der Leuchtschrift |
| 1.05 | 1.06 | die Kamera läuft mit der Scheibe an „du“ vorbei zur hängenden Gedankenbahn |
| 1.06 | 1.07 | Papierbahn → Telefonbildschirm: die Bahn schrumpft ins Gerät, die Scheibe springt in die Kopfleiste |
| 1.07 | 1.08 | Flug ins Glas: Papier wird Nacht, die Zeilen legen sich zum Feld, eine leuchtet |
| 1.08 | 1.09 | Rückzug: das Feld ist eine Bettdecke, die Hügel sind Kissen, du sitzt auf der Kante |
| 1.09 | 1.10 | die getippten Worte fliegen ins Telefon zurück; Fahrt darauf zu, von der Seite klappt es auf: vorn die Antwort, dahinter eine verhängte Seite |
| 1.10 | 1.11 | das Tuch fällt, die Seite wächst zum Papierstreifen, die Scheibe rollt herein und schreibt |
| 1.11 | 1.12 | Seitfahrt durch die Zwischenwand ins nächste Zimmer |
| 1.12 | 1.13 | Gedankenwolke → Papierbahn: Fahrt in die leere Wolke, sie zieht auseinander, darin die Maschine, aus der die Bahn rollt |
| 1.13 | 1.14 | die Bahn hebt sich und hängt als Banner, weitere fallen daneben |
| 1.14 | 1.15 | die Banner drehen sich wie Lamellen auf die Kante → Wände eines Grundrisses, daraus kippt das Hochhaus |
| 1.15 | 1.16 | Sturz in den einen Raum; die anderen Scheiben sinken weg, das A hebt die eine hoch |
| 1.16 | 1.17 | Agent → Punkt der Zahl 1,200: sie springt vom T, das Wort fällt aus dem Bild, sie landet in der Menge |
| 1.17 | 1.18 | die Lichter der Zahl schließen sich, die Kamera sinkt in die Menge, unter jeder Scheibe wächst eine Schulbank |
| 1.18 | 1.19 | das Lineal läuft aus dem Bild, Sturz auf das mittlere Blatt |
| 1.19 | 1.20 | die Kamera kippt aus der Draufsicht in den einen leeren Platz (deinen); harter Schnitt in die Werbepause bei 166,49 s |
| 2.01 | 2.02 | erhobene Hand → Spickzettel: die Kamera steigt über die Bank und steht senkrecht über dem Blatt |
| 2.02 | 2.03 | eine Welt: dieselben Bänke von oben, die Trennwände werden zu Glas |
| 2.03 | 2.04 | Sturz auf einen der Agenten, aus ihm schießt sein Zettel ins Bild |
| 2.04 | 2.05 | das Ausrufezeichen auf dem Zettel → Scheinwerfer |
| 2.05 | 2.06 | der Scheinwerfer richtet sich auf, Fäden laufen aus seinem Licht zu den Fenstern: Wäscheleinen voller Zettel |
| 2.06 | 2.07 | Mond über den Dächern → Ringscheibe; der Zettel löst sich von der Leine davor |
| 2.07 | 2.08 | Fahrt in das beleuchtete Papier |
| 2.08 | 2.09 | die Schattenscheibe rollt weiter und zieht den Ergebnisstrich |
| 2.09 | 2.10 | Ergebnisstrich → Licht unter der Tür |
| 2.10 | 2.11 | das Türblatt dreht sich, seine Rückseite ist die Tafel |
| 2.11 | 2.12 | die Kreide-Eins → Pfosten des Briefkastens, vor der Tafel wachsen die Dächer |
| 2.12 | 2.13 | die Kamera folgt dem Zettel zum Briefkasten |
| 2.13 | 2.14 | Rückzug, um den Kasten fallen die Schlösser ein |
| 2.14 | 2.15 | Zifferblatt des Schlosses → Kreis der Klasse |
| 2.15 | 2.16 | Zettelstrom der Klasse → fliegt in die Fenster der Fassade |
| 2.16 | 2.17 | die Fassade klappt auf wie ein Puppenhaus |
| 2.17 | 2.18 | die runde Skala rollt sich zum Lineal ab |
| 2.18 | 2.19 | die Pulte sinken ein, die Klasse läuft in den Strom, die Kamera steigt |
| 2.19 | 2.20 | derselbe Strom, die Kamera öffnet auf das Tal |
| 2.20 | 2.21 | mit dem Strom in den Torbogen, der Blick dreht nach innen |
| 2.21 | 2.22 | die erste Morgenkante läuft über das Gitter, die Stäbe bleiben stehen, wir sind draußen |
| 2.22 | 2.23 | das leere Absenderfeld der Bekanntmachung wächst aus dem Papier → fehlendes Haus in der Reihe der Türme |
| 2.23 | 2.24 | derselbe Platz, die Kamera steigt, die Schatten werden zur Sonnenuhr und zählen die Tage |
| 2.24 | 2.25 | ein Turm tritt vor, die Kamera fällt an seinen Fuß |
| 2.25 | 2.26 | durch eine Schaufensterscheibe zu einer Maschine |
| 2.26 | 2.27 | die Kamera kommt auf Tischhöhe, die letzte 2 steht auf, die Heftlinie wird die Linie der Zeit |
| 2.27 | 2.28 | die Linie der Zeit läuft als Schiene der Schlösserwand weiter |
| 2.28 | 2.29 | die Wand fällt flach und wird Boden, aus jedem Schloss kommt ein Zettel |
| 2.29 | 2.30 | am Netz der Fäden entlang zur hängenden Seite (eine Welt) |
| 2.30 | 3.01 | Fahrt in das leere Papier, bis es das Bild füllt |
| 3.01 | 3.02 | die Kamera weicht zurück: das Papier ist das Blatt an deiner Wand |
| 3.02 | 3.03 | das Blatt reißt in fünf Streifen, die Maschinen ziehen sie auf der Schiene mit |
| 3.03 | 3.04 | die kürzer werdenden Enden der Streifen → Treppe |
| 3.04 | 3.05 | das Fragezeichen des Sprungs → Hals der Leselampe, die Maschine schlüpft in den Schirm, Regale rollen zu |
| 3.05 | 3.06 | die Kamera steigt über ihn, die laufende Bahn biegt sich zum ersten Jahresring |
| 3.06 | 3.07 | innerster Ring → Fassung der Lupe, der Streifen schießt hinein |
| 3.07 | 3.08 | durch das Glas hindurch, die Kammern bleiben |
| 3.08 | 3.09 | die zwei Ringe landen als erste und dritte Anzeige, das helle Labor geht auf |
| 3.09 | 3.10 | derselbe Raum, die Sonne geht, die Kamera weicht zurück, er tritt ein |
| 3.10 | 3.11 | die Kamera geht um ihn herum, zwei Anzeigen → seine Brillengläser |
| 3.11 | 3.12 | ins Glas: die vergrößerte 7 bleibt stehen, um sie klappen die Kammern auf |
| 3.12 | 3.13 | die Kamera fährt in die Nabe des Rades |
| 3.13 | 3.14 | sie rückt an den Rand der leeren Seite, die Schrift läuft ein |
| 3.14 | 3.15 | dieselbe Seite, die Gondel fährt unter die 12. Kerbe, Laterne statt Schere |
| 3.15 | 3.16 | letzte Punktreihe → Leine, das Papier wird Dunst |
| 3.16 | 3.17 | die Beine des Riesen bleiben stehen → zwei Türme, der Dunst wird Nacht |
| 3.17 | 3.18 | Fahrt in sein Fenster → Rahmen des Interviews (`openInto`) |
| 3.18 | 3.19 | das Interview schrumpft zum kleinen Bild auf der Papierbahn (`setClipOut`) |
| 3.19 | 3.20 | der ganze Platz war der Blick in ein Fenster: der Rahmen schrumpft auf die Fassade |
| 3.20 | 3.21 | das Licht der offenen Tür an der Wand → Licht auf dem Schreibtisch, durch das Fenster hinein |
| 3.21 | 3.22 | Bleistift stellt sich auf → Säule aus Münzen |
| 3.22 | 3.23 | die im Turm gefundene Scheibe rollt heraus auf die Schiene; ein Mast fährt durchs Bild und trennt Nacht und Abend |
| 3.23 | 3.24 | auf den zwei Schienen fahren die Hallentore zu, die Schrift bleibt draußen, das Flugzeug rollt herein, er geht weiter |
| 3.24 | 3.25 | das Tor geht auf, das Flugzeug rollt hinaus, die Kamera geht mit und um sein Heck herum: Seitenansicht → Rückenansicht |
| 3.25 | 3.26 | Schritt zurück durch das Fenster des Flugsteigs, der Tresen mit dem Drucker kommt hoch |
| 3.26 | 3.27 | die Bordkarte kommt auf uns zu, füllt das Bild und sinkt in der Hand des Piloten wieder |
| 3.27 | 3.28 | eine Welt: die Kamera rückt durch den Gang vor |
| 3.28 | 3.29 | beide schauen zum Fenster, wir fliegen hindurch: das goldene Oval darin → die Münze |
| 3.29 | 3.30 | die Dächer schließen sich über uns, die Münze kippt flach und hängt als Lampe über einem Schreibtisch; harter Schnitt in die Werbepause bei 402,41 s |
| 4.09 | 4.10 | langer Hebel wippt |
| 4.11 | 4.12 | Tür → Seite des Grundrisses |
| 4.16 | 4.17 | Schubladen → endende Gleise |
| 4.24 | 4.25 | Lampe → Knopf |
| 5.04 | 5.05 | Warnschild → Werbetafel |
| 5.08 | 5.10 | Hauswand → Leitungen darin (Clip dazwischen) |
| 5.14 | 5.15 | Zahl → Ballon |
| 6.01 | 6.02 | Papierband → endloser Vertrag |
| 6.02 | 6.03 | Vertragszeile → Fußnote |
| 6.03 | 6.04 | zwei Schwärzungsbalken → Deckelhälften des schwarzen Kastens |
| 6.04 | 6.05 | letzte Kastenwände fallen nach außen, das Blatt schlägt auf, Kamera kippt auf Sitzhöhe |
| 6.05 | 6.06 | das Blatt stellt sich als Papierbühne auf |
| 6.06 | 6.07 | Schwenk zur rechten Blatthälfte, das Licht wird kalt |
| 6.07 | 6.08 | Blatt fällt flach, Kamera um den Tisch, Abend |
| 6.08 | 6.09 | Lampenkegel → goldener Nachmittag, die Geldtürme bleiben stehen |
| 6.09 | 6.10 | Geldtürme → Hochhäuser, ein Fensterrahmen schließt sich davor |
| 6.10 | 6.11 | Rückzug durchs Fenster in die dunkle Fassade |
| 6.11 | 6.12 | dunkle Fassade → Lack des Füllers, das erleuchtete Fenster bleibt als Lichtreflex |
| 6.12 | 6.13 | leere Unterschriftszeile → Zeitungszeilen |
| 6.13 | 6.14 | Zeitungsspalten → Papier-Megafone |
| 6.14 | 6.15 | abgerissenes Band fällt auf uns zu und liegt dann auf dem Küchentisch |
| 6.15 | 6.16 | Tassendampf → Nebel |
| 6.16 | 6.17 | Brückenlinie → Schwanenhals des Mikrofons |
| 6.17 | 6.18 | Mikrofon → Senatspult |
| 6.18 | 6.19 | Senatswand fliegt als Kulisse hoch, Bankbogen → Ring der ersten Maschine |
| 6.20 | 6.21 | Bildschirm der Prüferin öffnet sich zum Clip C10 |
| 6.21 | 6.22 | Clip schrumpft zu einem Prüfraum, von oben gesehen |
| 6.22 | 6.23 | Riesenscheibe hebt ab → Ballon mit zehn Streifen |
| 6.23 | 6.24 | zehn Ballonbahnen → zehn Felder |
| 6.24 | 6.26 | Felder → Tacho |
| 6.26 | 6.27 | Tacho → Drehtür |
| 6.27 | 7.01 | Türflügel wischt vorbei, dahinter die goldene Tür |
| 7.01 | 7.02 | goldene Tür schrumpft in die Tür des linken Hauses |
| 7.02 | 7.03 | durch die rechte Tür in den Hausschnitt |
| 7.03 | 7.04 | Firmenblock zerfällt in drei Kartons |
| 7.04 | 7.05 | Preisschild → Goldwaage |
| 7.05 | 7.06 | Studiomonitor öffnet sich zum Clip C8 |
| 7.06 | 7.07 | Clip schrumpft in den Monitor des Stellwerks |
| 7.07 | 7.08 | selbe Szene: das Pult sinkt weg, ein zweites Signal steigt auf; danach waagerechter Signalarm → Wandlinie des Gerichtssaals |
| 7.08 | 7.09 | Gerichtszeichnung → Seite des Bremsbuchs |
| 7.09 | 7.10 | leere Buchseite → Schnee vor der Tür |
| 7.10 | 7.11 | vier Fußspuren → vier Bremsseile |
| 7.11 | 7.12 | ein Tuch fällt über den Punkt. Endlage für 8.01: Tuch flieder #c9b8d8, Mitte x 960, Oberkante y ≈ 125, Saum y ≈ 915, Breite oben ≈ 450, unten ≈ 550, Lichtellipse darunter; Pendel schwingt mit 1,0 s Periode, Ausschlag 88 px bei y ≈ 645; Grund dunkles Petrol |
| 7.11 | 8.01 | Punkt unter dem Tuch → Uhr aus Licht |
| 8.02 | 8.05 | Goldkrug → Sand der Sanduhr |
| 8.11 | 8.12 | ausgelegtes Flugzeug → Kabinenfenster |
| 8.17 | 8.18 | Laufbahnen → Bankraster |
| 8.21 | 8.22 | erhobene Hand → Unterschrift |
| 8.36 | 8.37 | Förderband → Schienen |
| 9.05 | 9.11 | Luftschlauch → 50 Wagen |
| 9.13 | 9.14 | Holzlettern → Gesetzblatt |
| 9.21 | 9.22 | gerissenes Band → Bremsseil |
| 9.24 | 9.25 | Sprechring → runder Esstisch |
| 9.35 | 9.36 | warmer Kartenrand → Pultlampe |
| 10.08 | 10.09 | Zeichnung → offener Gedankentext |
| 10.10 | 10.11 | Fingerabdruck-Licht → Licht in der offenen Tür |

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

## Werbepausen (harter Schnitt genau an der Marke, mit Formreim)

1. 2:46 nach 1.20: zurückgeschobener Stuhl → Klassenzimmer. 2. 6:42 nach 3.30: Lampenreihe → Büro im Aufriss.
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
