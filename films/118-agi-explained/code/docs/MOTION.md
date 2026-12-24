# Film 118 · AGI, Explained in 20 Minutes · Bewegungsplan

Stand 24.12.2026. Gezeichnet wird mit dem gemeinsamen Bausatz (`bausatz/`, Stil von #123) und den Bauteilen dieses Films (`lib/f118_kit.mjs`).
Bildliste: `docs/shots.md`, erzeugt mit `python3 tools/shots118.py .` aus `audio/timing.json` und `docs/pictures.tsv`. Die Zeiten enthalten die echten Interviewclips.
Regeln für Bau-Agenten: `docs/BAUBRIEF.md`. Für den Kritiker: `docs/KRITIKBRIEF.md`.

## Leitgedanke

*AGI kommt nicht an einem Tag, es kommt Haken für Haken.* Früh abgehakt wird, was sich billig prüfen lässt. Ganz unten bleibt ein Kasten leer: entscheiden, was zählt.
Der Schluss dreht das Bild um: Das Blatt stand die ganze Zeit zwischen dir und deiner Tochter.

## Leitbild (Thumbnail A), nur an vier Stellen

Riesiges goldenes Blatt mit Kästchen, wie ein Monolith vor nachtblauem Sternenhimmel, davor winzig du im gelben Mantel. Jedes Mal weiter erzählt:
1. **H.01, H.12, H.13:** erstes Bild, These, der letzte leere Kasten.
2. **1.07:** Titelmoment, der erste Tintentropfen wird der erste Haken.
3. **2.26, 2.27:** Blick über seine Oberkante hinunter auf dich, dann wächst dein Schatten davor.
4. **6.07 und 6.20 bis 6.22, dann 6.47 bis 6.49:** halb voll, darüber hinaus (Superintelligenz), Auflösung.

Dazwischen ist das Blatt nur echtes Papier auf einem Tisch oder Land, durch das man geht.

## Zweites Hauptbild: die neunte Zeile

Ganz unten auf deinem Blatt, hastig dazugeschrieben, mitten im Strich abgerissen. Sie zählt die Geschichte mit:
1.04 (die Tinte reißt ab) → 1.33 (der Stummel steht noch da) → 3.38, 3.39 (DECIDE WHAT MATTERS, der Kasten bleibt leer und leuchtet) → 3.42 (von der Seite ist sie der Horizont
deines Lebens) → 6.47 bis 6.49 (der letzte leere Kasten, dahinter deine Tochter). Dazwischen steht dort nie ein anderer Text.

## Bewegung

| | |
|---|---|
| Tempo | ruhig, von der Stimme geführt; ein Bild pro Satz, in Sätzen über 5 s zwei bis drei Beats auf ihr Wort |
| Kurven | Kamera `q4`, Landungen `xo`, Überschwingen nur bei Dingen, die einrasten (Haken, Latte, Klotz, Schild) |
| Physik | Papier ist leicht und fällt in Bögen, Tinte ist zäh und zieht nach, Stoff hat Gewicht und Falten, Münzen klimpern, das Cyan-Licht ist masselos und ohne Verzögerung |
| Haken | immer dieselbe Geste: ein Zug in etwa 0,45 s, kurzer Druck am Knick, schneller Auslauf (`K.check`). Er ist der Taktgeber des Films |
| Übergänge | ein Ding aus Bild A wird zur Form in Bild B; harte Schnitte nur an den Werbepausen und bei echten Clips |
| Kamera | atmet immer, keine Reißschwenks, Endbild 15 s fast still. Lange Fahrten verbinden mehrere Sätze am selben Ort |

## Licht und Farbwelt je Station

Nachtblau und Indigo = Welt · Amber und Gold = Mensch, Zahl, Haken · Cyan = Maschine, nur Scheibe, Ring, Linie, Lichtfleck · Creme = Papier und Schrift. Kein Rot. Gelb nur „du“.

| Abschnitt | Das eine Licht | Farbwelt | Wow-Moment |
|---|---|---|---|
| Hook, 0:01 bis 0:42 | Küchenlampe, Blatt | Nachtblau und Gold | H.08 bis H.11: Die Fremde wählt die falsche Leitung |
| 1 Was ist AGI? 0:43 bis 3:16 | Papier, das leuchtet, dann Mittag (1.29), dann tiefe Sonne (1.35, 1.39) | Dämmerblau und Papiergold | **1.32:** GENERAL füllt sich und wird riesig |
| 2 Etwas Neues 3:16 bis 5:41 | Klotz, Anzeigetafel, Kerze, Stern: immer nur eine Quelle in tiefer Nacht | tiefe Nacht, Cyan, Bernstein | **2.22:** ein neuer Stern über der schlafenden Stadt |
| 3 Was leicht zu prüfen ist 5:41 bis 8:47 | **eine tiefe Morgensonne von links**, lange Schatten nach rechts, vorn dunkle angeschnittene Dinge | Lavendel, Pfirsich, Gold; abends (3.40, 3.45) Kerzenwarm | **3.27:** die Lichtkante wandert den Hang hinunter |
| 4 Arbeit 8:47 bis 11:06 | Glasfront am Montagmorgen, am Ende das Nachtlicht im Krankenhaus | kühles Blau mit warmen Kanten, dann Nacht | **4.34 bis 4.38:** Bootsspur wird Lichtring im Flur |
| 5 Wer prüft? 11:06 bis 13:54 | Morgendämmerung durch hohe Klinikfenster, Leuchtkasten | Rosé, Flieder, helles Papier | **5.24, 5.25:** der Scan wird hell, nur ein Ring bleibt |
| 6 Was bleibt 13:54 bis 16:41 | Sterne, Nachtlicht, am Ende Morgensonne durchs Papier | Nacht, dann der wärmste Morgen des Films | **6.49:** hinter dem Blatt steht deine Tochter |

**Mäntel, eine Farbe je Person für den ganzen Film:** du gelb (`K.du`, `SKIN.you`) · deine Tochter korallenfarbene Jacke, lila Schulranzen, Pferdeschwanz (`kid3` in `lib/f118_s3.mjs`) ·
die Fremde aus dem Hook nachtblau mit Pferdeschwanz · Thomas Bloom brauner Tweed · Kristina Lång weißer Kittel, dunkle Haare · alle anderen Indigo, Pflaume, Schiefer.

## Bau-Stationen

| Datei | Zeilen | Zeit | Stand |
|---|---|---|---|
| `s0.mjs` Hook | H.01 bis H.14 | 0:01 bis 0:42,9 | neu im Bausatz, wird noch verfeinert |
| `s1.mjs` | 1.01 bis 1.41 | 0:42,9 bis 3:14,6 | Umbau nach neuer Bildliste |
| `s2.mjs` | 2.01 bis 2.38 | 3:14,6 bis 5:40,0 | Umbau nach neuer Bildliste |
| `s3.mjs` | 3.01 bis 3.47 | 5:40,0 bis 8:45,7 | Umbau nach neuer Bildliste |
| `s4.mjs` | 4.01 bis 4.38 | 8:45,7 bis 11:05,7 | offen |
| `s5.mjs` | 5.01 bis 5.46 | 11:05,7 bis 13:52,7 | offen |
| `s6.mjs` | 6.01 bis 6.52 | 13:52,7 bis 16:57,8 | offen |

### Was bei Station 1 bis 3 bleibt und was neu wird

Bewertet am 24.12. neben den Referenzbildern. **Drei Fehler, die sich durchzogen:** ein kleines Ding in der Mitte eines leeren Verlaufs · Listen, die aussehen wie Folien statt wie Papier an
einem Ort · in Station 3 überall gleich helles Pastell ohne Lichtquelle.

| | bleibt, nur Kanten und Licht prüfen | gleiche Idee, neu komponiert (Licht, Maßstab, Perspektive) | ganz neues Bild |
|---|---|---|---|
| **1** | 1.31, 1.32, Clips 1.11 und 1.15 | 1.01, 1.08, 1.09, 1.10, 1.12, 1.13, 1.14, 1.16, 1.17, 1.21, 1.27, 1.28, 1.29, 1.33, 1.37, 1.39, 1.40 | 1.02 bis 1.07, 1.18, 1.19, 1.20, 1.22 bis 1.26, 1.30, 1.34, 1.35, 1.36, 1.38, 1.41 |
| **2** | 2.02, 2.03, 2.04, 2.12, 2.13, 2.15, 2.19, 2.27, 2.35, 2.36, 2.37, Clip 2.11 | 2.01, 2.05, 2.10, 2.18, 2.22, 2.23, 2.24, 2.28 bis 2.34, 2.38 | 2.06, 2.07, 2.08, 2.09, 2.14, 2.16, 2.17, 2.20, 2.21, 2.25, 2.26 |
| **3** | 3.03, 3.04, 3.40, Clip 3.10 | 3.01, 3.02, 3.08, 3.09, 3.18, 3.30, 3.31, 3.32, 3.34, 3.35, 3.38, 3.39, 3.42 | 3.05, 3.06, 3.07, 3.11 bis 3.17, 3.19 bis 3.29, 3.33, 3.36, 3.37, 3.41, 3.43 bis 3.47 |

## Übergangskarte

Dasselbe Ding trägt nie zweimal. Fehlende Grenzen entwirft der Bau-Agent und trägt sie hier ein.

| von | nach | was sich verwandelt |
|---|---|---|
| H.14 | 1.01 | leuchtende Fensterfläche → leeres Blatt (600 × 800, Mitte 960/520), es kippt nach hinten und liegt auf dem Tisch |
| 1.04 | 1.05 | Tintentropfen → Gewitterwolke |
| 1.06 | 1.07 | letzter Wolkenrand → ein Tropfen → erster Haken |
| 1.07 | 1.08 | goldenes Blatt → Regenmesser, die Oberkante fährt aus dem Bild |
| 1.09 | 1.10 | Blatt kippt nach hinten → Land aus Zeilen |
| 1.12 | 1.13 | Rippe im Stiefelabdruck → Kamm der Landschaft |
| 1.13 | 1.14 | Buchstabe I → Pfosten der Hochsprunganlage |
| 1.17 | 1.18 | Latte → Horizont → Umriss deines Kopfes |
| 1.21 | 1.22 | der Riese richtet sich auf → du am Tisch |
| 1.22 | 1.23 | Kegel der Küchenlampe → Scheinwerfer |
| 1.24 | 1.25 | Schatten bleibt an der Wand, die Kamera fährt weiter zu deinem Turm |
| 1.26 | 1.27 | die Wand mit dem Schatten → der Bühnenvorhang |
| 1.28 | 1.29 | Glocke → Haube über dem Sandwich |
| 1.29 | 1.30 | Streifen der Tischdecke → Zeilen bis zum Horizont |
| 1.32 | 1.33 | Wort GENERAL → Kopf deines Blatts |
| 1.33 | 1.34 | Zeile MENTAL MATH stellt sich auf → Turm |
| 1.34 | 1.35 | Taschenrechner von vorn → von oben, darunter das Land |
| 1.35 | 1.36 | letztes Licht am Rand des Landes → Mond im Kinderzimmerfenster |
| 1.36 | 1.36 b | Mond → Teller |
| 1.36 | 1.37 | Tintenkringel um die 20 → Lampe von oben |
| 1.37 | 1.38 | die gelbe Figur am Tisch steht auf und geht, der Raum rollt weg |
| 1.39 | 1.40 | die zusammengelaufenen Schatten → Boden der Bücherschlucht |
| 1.40 | 1.41 | dein Buch → weiße Landschaft |
| 1.41 | 2.01 | Werbepause 1, weiße Leere → weiße Leere mit Fugen |
| 2.04 | 2.05 | Spielfeld → Modell auf dem Tisch |
| 2.05 | 2.06 | Raster der Kacheln → Glühbirnen der Anzeigetafel |
| 2.08 | 2.09 | Sitzreihen → Beete |
| 2.09 | 2.10 | Drahtgeflecht → Netz an der Wand |
| 2.11 | 2.12 | Netz → Bettdecke |
| 2.13 | 2.14 | Mond im Fenster → Stern am oberen Ende der Schnur |
| 2.14 | 2.15 | Schnur mit Perlen → gestrichelte Linie unter der Feder |
| 2.15 | 2.16 | die Kamera steigt aus dem Kerzenlicht an der Linie hoch |
| 2.17 | 2.18 | Preisschild dreht sich → leeres Papier |
| 2.18 | 2.19 | Zeilen, die durchs Papier scheinen → Wand |
| 2.21 | 2.22 | letzte goldene Zeile → Stern |
| 2.22 | 2.23 | Lichtkreis des Sterns → Knopf im Spiel |
| 2.24 | 2.25 | drei Türme → Zaunpfosten |
| 2.25 | 2.26 | Pflanze drüben → Spielfigur, oder ein besserer eigener Weg |
| 2.27 | 2.28 | Vorderseite → Kante → Rückseite desselben Blatts |
| 2.34 | 2.35 | die eine bernsteinfarbene Frage → Fragezeichen jenseits der Schlucht |
| 2.36 | 2.37 | Leiter über der Schlucht → Leiter an der Tafel |
| 2.38 | 3.01 | Werbepause 2, Tafel bei Nacht → derselbe Ort am Morgen |
| 3.02 | 3.03 | der rollende Stift → bleibt am Umschlag liegen |
| 3.03 | 3.04 | Siegel → Sonne |
| 3.06 | 3.07 | Laken → langer Dielenboden von oben |
| 3.07 | 3.08 | letztes Knäuel → dein Blatt |
| 3.12 | 3.13 | hängende Krone → aufgebäumtes Laken |
| 3.13 | 3.15 | eine einzige Fahrt vom Bett bis zum Fuß des Deckenturms |
| 3.15 | 3.16 | dünnes Tuch ALGEBRA → gerahmte Urkunde ALGEBRA |
| 3.17 | 3.18 | Sonnenstreifen auf dem Zimmerboden → Weg in der Wiese |
| 3.18 | 3.19 | der leere Weg der Scheibe → Allee |
| 3.21 | 3.22 | Haken → Münze |
| 3.22 | 3.23 | Münze rollt an den runden Tisch |
| 3.25 | 3.26 | Münzhaufen von der Seite → Hang vor Sonnenaufgang |
| 3.29 | 3.30 | leere Marke → Zifferblatt |
| 3.37 | 3.38 | Lichtstrich am Boden → neunte Zeile |
| 3.39 | 3.40 | leerer Kasten → Fenster zum Esszimmer |
| 3.41 | 3.42 | Falzlinie des Briefs → Tintenlinie als Horizont |
| 3.42 | 3.43 | Tintenlinie → erste Lichtzeile an der Küchenwand |
| 3.44 | 3.45 | derselbe Ort, Morgen → Abend |
| 3.45 | 3.46 | der eine Fleck Fensterlicht → eine endlose Reihe |
| 3.46 | 3.47 | ein Fleck Fensterlicht → das Fenster deines Hauses, vom Auto aus |
| 4.09 | 4.10 | die Lichtkante vom Hang aus 3.27 → liegt über deiner Aufgabenliste |
| 4.18 | 4.19 | Stift → Autoschlüssel, gleiche Handhaltung |
| 4.34 | 4.38 | Kreis der Bootsspur → Lichtring am Boden |
| 5.25 | 5.26 | Ring auf dem Scan → Weg zur Tür der Ärztin |
| 6.31 | 6.33 | leuchtende Fragezeichen → Himmel → Blatt |
| 6.40 | 6.41 | Stern → Licht in der offenen Haustür |
| 6.48 | 6.49 | durchscheinendes Blatt → Tochter im Gegenlicht |

## Werbepausen (harter Schnitt genau an der Marke, mit Formreim)

1. 3:14,2 nach 1.41: weiße Leere der Buchseite → weiße Leere, die Fugen bekommt.
2. 5:39,5 nach 2.38: Bloom vor der Tafel bei Nacht → derselbe Platz am Morgen.
3. 8:45,4 nach 3.47: Autofenster mit deinem Haus → Glasfront des Büros.
4. etwa 11:10 nach 5.01: zwei gleiche Urkunden → Namenskarte im Morgenlicht (nur harter Schnitt, keine Werbung).
5. 13:52,4 nach 5.46 → 6.01.

Clipbilder: Bei 1.11 wechselt das Original von der Nahaufnahme in die Totale, bei 3.10 zwischen Nah und Zweier. Logos der Quelle stehen oben rechts, die Bauchbinde kommt unten links.

## Fäden

- **Haken:** heißt immer „Die Maschine kann es auch“, nie „erledigt“ und nie für etwas, das du gerade tust. Was einmal abgehakt ist, bleibt abgehakt.
  Die Zeilen deines Blatts: SMALL TALK, MENTAL MATH, TRANSLATE, A NEW GAME, WRITE A LETTER, COMFORT A CHILD, PLAN A TRIP, FOLD A TOWEL. Haken ab Station 1: SMALL TALK, MENTAL MATH,
  TRANSLATE, WRITE A LETTER, PLAN A TRIP. Ab 2.26 auch A NEW GAME. COMFORT A CHILD und FOLD A TOWEL bleiben leer.
- **Umschlag HIS REASON** (3.03, 6.17, 6.19, 6.29): hält die offene Frage, warum Thomas Bloom die Haken löscht.
- **Schlüssel und 8:47** (H.14 nur angeschnitten, 3.30 bis 3.37, 3.47, 4.19, 6.41 bis 6.52): nie vor 3.32 als Szene mit der Tochter auflösen.
- **Der Flur** (H.14, 3.30 bis 3.37, 3.44 bis 3.46, 6.18, 6.41, 6.46, 6.50 bis 6.52): immer derselbe Ort. Fenster links in Perspektive mit orangen Hügeln, weiße Wanduhr, schräger Fleck
  Fensterlicht auf der Wand, rechts die Hakenleiste, Lavendel-Wände.
- **Ihr Schatten erzählt** (3.33, 3.46, 6.50).
- **Lichtkante** vom Hang (3.27) über der Aufgabenliste (4.10).
- **Riemann-Stern** (2.14, 2.22, 3.28, 6.39, 6.40). **Kreis des Boots** (4.34, 4.38, 5.37, 6.06).
- **Schatten, den die Scheibe wirft:** der Teenager in 1.24, 1.26 und 1.27. Sonst nirgends.

## Genauigkeit

Quelle für alles: `/home/user/f118/v3/quellen-v3.md` (Nummern Q…). Im Bild steht nichts, was nicht im Satz oder dort steht. Echte Personen nur als Namenskarte und Figur ohne Gesicht.

| Zeile | Das Bild darf nicht behaupten |
|---|---|
| 1.12 | 20 JULY 1969 ist das Datum der Landung, mehr steht dort nicht |
| 1.24 | die Maschine sei ein Teenager. Sie spielt eine Rolle: AI PLAYING A PERSONA |
| 1.33 bis 1.35, 3.17 | dass kein Roboter ein Handtuch falten kann. Es klappt nur nicht zuverlässig |
| 2.07, 2.24 | andere Zahlen als 0.5 und „über 80“ |
| 2.14 | die Maschine allein. Mensch **und** Maschine gemeinsam, computergeprüft, noch nicht in einem Fachjournal |
| 2.20 | mehr als MORE THAN HALF A YEAR (17 Millionen Sekunden sind 197 Tage) |
| 2.33, 2.37 | dass am 6. Oktober schon 25 Zeichen standen. Das Datum springt sichtbar zurück, gelöscht wird die ganze Tafel, keine Zahl daneben |
| 2.35, 2.36 | mehr als „half beim ersten Schritt“ (2020, mit Olof Sisask), dann bewies eine Maschine das Ganze |
| 2.37, 3.03 | ein „wegen“. Er kündigte es am selben Tag an, sein Grund kommt erst in 6.31 |
| 3.07 | mehr als „fast jeder zweite Versuch“, nach eigener Zählung der Hersteller: 56 % klappten ganz, 44 % nicht |
| 3.09 | Koray Kavukcuoglu ist Senior Vice President von Google DeepMind (leitet es seit August 2026) und Chief AI Architect von Google. Namenskarte: SENIOR VICE PRESIDENT, GOOGLE DEEPMIND |
| 3.25 | eine Zahl für den Preis eines Roboterversuchs |
| 3.26, 3.27 | eine genaue Kurve oder eine Zeitachse. METR misst: Aufgaben mit teurer Note gelingen Maschinen etwas schlechter, mit breiter Streuung |
| 4.32 bis 4.35 | mehr als ein Versuch von 2016 |

## Nicht wiederholen

Vergeben ist alles in `films/MOTIVE.md`. Unsere neuen Bilder liegen an manchen Stellen knapp neben denen anderer Filme, dort zählt der Unterschied:

| Zeile | knapp daneben | darum bei uns |
|---|---|---|
| 1.01 bis 1.04 | #123 6.05 bis 6.15, Blatt auf dem Küchentisch im Morgengrau von der Seite | Nacht, flacher Blick, das Blatt als Hügel |
| 1.10, 1.13, 1.18 | #113 H.20, 3.01, Fahne am Strand | Land aus Papierzeilen, zwei Fahnen auf deinem Kopf |
| 1.18 bis 1.21 | #113 Riese aus Gesetzbüchern | dein Kopf von hinten als Berg, niemand steht auf |
| 1.24, 1.27 | #126 1.07, Schattenspiel der Greifhand an der Fliesenwand | der Schatten eines Menschen, den eine Scheibe wirft |
| 1.25 | #110 21.13, Papierturm | Turm aus Ausweis, Babyfoto, Röntgenbild, du auf der Leiter |
| 1.30 | #113 Backblech und Torten, #123 Bahnen | Tischdecke, die zum Land wird |
| 1.35 | #113 MONDAY/TUESDAY-Kalender, #103 Jahrestreppe | Sonnenuhr von oben, keine Wochenkachel, keine Stufen |
| 2.09, 2.25 | #113 Strand mit Welle | Garten mit Drahtzaun und Monatspfosten |
| 2.16 | #123 abgerollter Vertrag, #113 Hängebrücke | senkrechter Blick hinunter an einer Linie aus Punkten |
| 3.04, 3.08 | #126 Handtuch und die Geste der Hände | Tuch als Landschaft, dann als Blatt |
| 3.05, 3.06 | #126 Wohnung und Roboter | nur Greifhand und Lichtfleck, Kamera am Boden, unter dem Laken, im Korb |
| 3.11, 3.12 | #113 Wachstumsstriche am Türrahmen | zwei Bäume, einer wächst kopfüber |
| 3.14 | #126 viele Hände in derselben Geste | Decken aus allen Zeiten, keine Hände |
| 3.18 | #113 2.98, Familie in einer Furche | Gegenlicht, du riesig vorn, der leere Weg daneben |
| 3.22 bis 3.25 | #113 3.31, Münzen rollen eine Kurve hinab | runder Tisch von oben, die Runden zählen sich in Münzen |
| 3.37, 3.38 | #123 Türspalt mit Licht als großes Bild | ein Strich Licht auf dem Boden, nur Detail |
| 3.46 | #126 Wand voller Türen, #123 Fensterblock | Fensterlicht auf einer Innenwand, darin Schatten |
| 3.47 | #110 16.x fahrendes Auto bei Nacht, #113 S.07 Rückspiegel | stehendes Auto am Morgen, kein Spiegel |

Von uns selbst schon gezeigt und erschienen: #77 Klapptafel der Erfindungen und Ring, #95 bis #102 Leben im Jahr 2050, #103, #105, #115 siehe Motivliste.

**Abgenutzte Dinge:** leerer Stuhl nur im Hook · Uhr nur im Flur · Münzen nur in 1.19 und 3.22 bis 3.29 · Lupe, Preisschild, Laterne, Kalenderblatt, Sanduhr, Haus im Schnitt nirgends ·
Fenster einer Stadt nur in 2.22, und dort gehen sie gerade **nicht** an.
