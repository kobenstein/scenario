# Schlusskritik K2 · 4:34,5 bis 8:05,2 (s2a, s2b · 2.01 bis 2.69)

Fertig, 1.1.2027. Grundlage: master.mp4 in 1080p mit Untertiteln, rund 190 Einzelbilder in voller Größe, jeder Übergang Bild für Bild. Modell: claude-opus-5-6.

**Ergebnis: beide Teile sind frei, kein offener Muss-Punkt.**

## Noten

| Teil | Bild zeigt den Satz | Stil | Eigene Motive | Bewegung und Kamera | Übergänge | Abwechslung | Gesamt |
|---|---|---|---|---|---|---|---|
| s2a vorher | 8,5 | 8,5 | 9 | 7,5 | 8,5 | 8 | **8** |
| s2a nachher | 8,5 | 8,5 | 9 | 8,5 | 8,5 | 8 | **8,5** |
| s2b vorher | 9 | 9 | 9 | 8,5 | 9 | 9 | **8,5** |
| s2b nachher | 9 | 9 | 9 | 9 | 9 | 9 | **8,5** |

Die Noten „vorher“ standen fest, bevor ich alte Berichte geöffnet habe (Runde 2: beide 7,5). s2b bleibt bei 8,5, obwohl die Einzelnoten bei 9 liegen: sieben Geräusche liegen dort neben dem Bild, 2.65 bis 2.68 läuft sehr schnell durch vier neue Orte, dazu die offenen Kleinigkeiten unten.

## Gesamteindruck
Das Stück erzählt durchgehend in eigenen, witzigen Bildern, die aus dem jeweiligen Satz kommen, und jedes Bild entsteht sichtbar aus dem vorigen; am stärksten sind der Tausch der Hände (2.23 bis 2.27), die Ankunft an der Tür (2.46 bis 2.49), der falsch gebaute Butler mit 2027 (2.57 bis 2.60) und das letzte Bild vor der Werbung (2.69). Schwach waren handwerkliche Reste, die man erst in 1080p sieht (schwebender Armreif, schwebendes Tablett, zwei zu kurz stehende Schilder); sie sind behoben, offen sind zehn Geräusche neben dem Bild und die schwachen Untertitel auf hellem Tuch.

## Die fünf schwächsten Stellen
1. 2.20/2.21 (354,9 bis 357,1): Armreif dreht sich zwei Sekunden auf der Stelle und schwebt dabei über dem Tisch. **Behoben.**
2. 2.44 (413,4): PEOPLE INCLUDED, die Pointe, steht nur 0,5 s. **Behoben.**
3. 2.58/2.59 (452,9 bis 454,1): Tablett rollt 50 Punkte über seinem Schatten. **Behoben.**
4. 2.37 (396,0): LG: HARDER TO KNOCK OVER steht nur 0,63 s. **Behoben.**
5. 2.03, 2.11, 2.15/2.16: helle Untertitel auf hellem Tuch, der Umriss trägt zu wenig. **Offen, betrifft den ganzen Film** (Vorschlag unten).

## Muss
Alle erledigt, offen keiner.

| Zeile | Anders (Filmsekunden) | Was | Datei |
|---|---|---|---|
| 2.20/2.21 | 354,50 bis 357,10 | Armreif landet wie bisher bei 354,92, rollt hochkant aus, kippt ab 355,45 wie eine Münze und liegt ab 356,35 flach auf dem Tisch, mit Schatten | lib/s2a_parts.mjs |
| 2.37 | 395,30 bis 395,97 | Schrift kommt mit dem Stoß und steht voll 395,63 bis 396,60 = 1,0 s. Der Stoß bleibt bei 395,24 | scenes/s2b.mjs |
| 2.44 | 412,90 bis 414,92 | PEOPLE INCLUDED klappt früher auf und kippt später: frei und gerade 413,17 bis 413,97 = 0,8 s. Das Ende des Übergangs bleibt | scenes/s2b.mjs |
| 2.58/2.59 | 452,80 bis 454,30 | Tablett rollt auf dem Boden statt darüber. Geräusche 452,98 und 453,94 und die Endlage bleiben | lib/s2b_parts.mjs, scenes/s2b.mjs |

## Kann, erledigt

| Zeile | Anders (Filmsekunden) | Was | Datei |
|---|---|---|---|
| 2.03 | 282,00 bis 282,43 | Faltlinien zeichnen sich Strich nach Strich statt als auseinandergezogenes Muster | lib/s2a_parts.mjs |
| 2.09 | 303,47 bis 306,23 | Ring aus Mangoscheiben endet bei y 928 statt 955, frei von den Untertiteln | lib/s2a_parts.mjs |
| 2.25 | 365,80 bis 366,93 | Rauchfäden rund statt eckig | lib/s2a_parts.mjs |
| 2.33 | 385,63 bis 386,63 | Tablett mit Haube hellt über rund zehn Bilder auf statt in einem Bild von Schwarz auf Metall zu springen | lib/s2b_parts.mjs |
| 2.38 | 396,80 bis 400,93 | Vordach ohne Treppen an Buchstaben und Leisten | lib/s2b_parts.mjs |
| 2.39/2.40 | 400,73 bis 405,07 | fünf Teppichhalme waren oben gerade abgeschnitten, jetzt mit runder Spitze | lib/s2b_parts.mjs |
| 2.46 bis 2.49 | 419,00 bis 430,00 | gelbes Quadrat neben dem linken Oberschenkel (fernes Fenster) entfernt, nur 10 x 14 Punkte | lib/s2b_parts.mjs |
| 2.52 | 434,40 bis 436,97 | Klammer umschließt den ganzen Unterarm, der Schatten endet hinter der Stange | lib/s2b_parts.mjs |
| 2.54 | 440,03 bis 441,23 | PEOPLE NOT INCLUDED klappt 0,13 s früher auf, steht 440,27 bis 441,13 = 0,86 s (vorher 0,73) | scenes/s2b.mjs |
| 2.61/2.62 | 458,93 bis 461,80 | Spitze der Lampenhalterung stand wie ein Hörnchen auf dem rechten Roboterkopf | lib/home_door.mjs (neue Option), lib/s2b_parts.mjs |
| 2.64 | 466,30 bis 469,27 | Bettdecke ohne helle Strichlinie am Saum, Streifen laufen bis an die Kante | lib/s2b_parts.mjs |

**Gemeinsame Datei:** nur `lib/home_door.mjs`. `frontDoor({ bracket })`, Standard `true` = wie bisher, `false` = nur das Licht der Außenlampe. Benutzt allein in 2.61/2.62.

**Wie geprüft:** jede Stelle in 1080p mit `--blur` gerendert und Bild für Bild angesehen, samt den Bildern davor und danach. `pruefen.mjs` über alle Strecken: in Ordnung. Dazu alter und neuer Code Punkt für Punkt verglichen: 2125 Bilder von 274,5 bis 486,9 s (alle 0,1 s) und Stichproben in Hook, 1a, 1b, 4b, 5a und 5b (alle 0,3 bis 2 s): außerhalb von `strecken.txt` ist nichts anders. Erstes und letztes Bild jeder Strecke sind gleich dem alten Film; die drei Strecken 395 bis 397, 396 bis 402 und 400 bis 406 überlappen sich und gelten dafür zusammen als 395 bis 406.

## Kann, offen (klein, gelassen)
- 2.04 (286,5 und 287,1): „90“ wird zweimal für 0,1 s von Flügeln verdeckt, steht sonst 286,0 bis 287,6.
- 2.09 (305,9 bis 306,2): beim Wegwischen fliegen einzelne Scheiben durch die Untertitel.
- 2.14 auf 2.15 (337,0): der Stapel steht 4 bis 6 Bilder frei vor den Schränken.
- 2.17 auf 2.18 (346,03 bis 346,17): acht Mehrfachbilder in der Bewegungsunschärfe.
- 2.24 (363,87 bis 364,13): die linke Flamme zeigt im Flug drei Spitzen.
- 2.26, 2.48/2.49, 2.65: Feder, herabgefallene Leitung (y 1000) und Bürstenstiel kreuzen kurz die Untertitel.
- 2.43 (409,1): die Hand des linken Roboters steht zwei Bilder lang allein in der oberen linken Ecke.
- 2.58 (1393,388): eine Fingerspitze ragt 4 Punkte über den Tablettrand.
- 2.61/2.62: einzelne weiße Striche der gestrichelten Figur an Haar und Kinn der Begleiterin.
- 2.64 (468,133): ein Bild mit zwei halb durchsichtigen Hunden.
- 2.68: die Katze von oben erkennt man erst auf den zweiten Blick.

## Untertitel auf hellem Grund (ganzer Film, nicht meine Datei)
In meinem Stück 281,4 bis 285,6 · 287,4 · 290 · 323,4 bis 325,6 · 337,6 bis 342,0. Im übrigen Film rund 20 Stellen, zum Beispiel 166,7 · 224 · 498 · 513 · 611,7 · 619,8 · 633,7 · 657 bis 670 · 713 · 759 · 1005. Der dunkle Umriss ist nur zu 50 % deckend und wird auf Creme grau.
**Vorschlag:** in `film/code/audio/subs.py`, Zeile 229, `&H80000000` durch `&H30000000` ersetzen (81 % deckend). `bausatz/wortgold.py` übernimmt den Wert von selbst, keine Szene muss neu gerendert werden, nur neu eingebrannt. REGELN §14.4 legt Größe, Strichstärke und Gold fest, nicht die Deckkraft des Umrisses. Belege: `bilder/untertitel.jpg` (mein Stück), `bilder/untertitel-film.jpg` (zwölf Stellen im ganzen Film): auf hell klar besser, auf dunkel kaum ein Unterschied.

## Geräusche mit Abweichung (ab 0,08 s)
Die Bilder sind nicht verschoben. Der neue Anker ist der alte plus die Abweichung, in `film/code/audio/sfx/s2a.json` und `s2b.json`.

| Zeile | Geräusch | jetzt | richtig | Anker jetzt | Anker neu | Was man sieht |
|---|---|---|---|---|---|---|
| 2.05 | Roboter heben die Tücher | 290,04 | 288,80 | `2.05 $ -0.04` | `2.05 $ -1.28` | Arme heben sich 288,75 bis 289,55, danach steht alles |
| 2.08/2.09 | Mangoscheiben als Münzkette | 302,95 | 303,43 | `2.08 $ 0.00` | `2.08 $ 0.48` | Kette läuft 303,45 bis 305,2 |
| 2.22 | Streichholzschachtel geht auf | 357,01 | 357,62 | `2.22 -0.36` | `2.22 0.25` | Lade sichtbar ab 357,67, größter Zug 357,8 bis 357,95 |
| 2.35/2.36 | Bühnenvorhang | 391,35 | 391,52 | `2.35 $ -0.02` | `2.35 $ 0.15` | Vorhang wischt 391,57 bis 392,03 durchs Bild |
| 2.42/2.43 | Schaum steigt | 407,48 | 407,70 | `2.42 $ -0.04` | `2.42 $ 0.18` | Schaum steigt ab 407,73, deckt die Mannschaft ab 407,97 |
| 2.47 | Neo dreht den Kopf | 424,82 | 423,88 | `2.47 $ 0.05` | `2.47 $ -0.89` | Kopf dreht sich 423,83 bis 424,33, bei 424,82 ruht er |
| 2.63 | nächste Tapetenrolle | 464,69 | 464,33 | `2.63 $ -0.02` | `2.63 $ -0.38` | Rolle läuft 464,33 bis 464,80 |
| 2.66 | Münzfernrohr dreht sich | 475,80 | 473,60 | `2.66 $ -0.02` | `2.66 $ -2.22` | das vordere dreht sich 473,57 bis 474,03, bei 475,80 fährt nur die Kamera |
| 2.67 | Münze fällt, Klappe geht auf | 478,09 | 477,88 | `2.67 $ 0.00` | `2.67 $ -0.21` | Münze ist 477,88 weg, Strahlen ab 477,90 |
| 2.68 | Tür schwingt nach außen | 481,17 | 480,62 | `2.68 $ 0.00` | `2.68 $ -0.55` | Tür schwingt 480,60 bis 481,20 |

An allen neuen Zeiten ist in der Tabelle kein anderes Geräusch. Die Lautheit gegen die Stimme habe ich dort nicht gemessen.
Hinweis ohne Abweichung: 383,91 (Kiste) ist ein Knarren und passt zum Kippen der Front; ihr Aufschlag bei 384,40 hat kein eigenes Geräusch.
**Alle übrigen passen:** 277,56 · 280,84 · 285,22 · 296,52/297,67 · 306,54 · 324,48 · 327,55 · 329,13 · 332,02 · 339,33 · 341,50 · 349,66 · 353,10 · 354,79 · 354,93 · 360,61 · 362,85 · 373,79 · 376,82 · 378,87 · 385,65 · 394,28 · 395,24 · 401,72 · 415,96/416,13 · 418,22 · 428,86 · 436,95 · 452,98 · 453,94 · 468,08.

## Bleibt so
2.03 Blaupause aus Falten · 2.06 auf 2.07 Blume wird Mango · 2.13 bis 2.17 · 2.19 Armreif rutscht auf den linken Roboterarm (351,8 bis 352,2, liest sich sofort als ihrer) · 2.23 auf 2.24 Flammen werden Brillengläser · 2.25 auf 2.26 Haut wechselt von den Fingerspitzen her · 2.28 Katze im Sucher · Naht s2a auf s2b (Katze springt aus dem Sucher, er wird Badezimmer) · 2.35 LG · LAS VEGAS als Glühlampen (voll 390,67 bis 391,67 = 1,0 s) · 2.36 Roboter löst sich aus dem Plakat · 2.40 Socke · 2.42 Papierkette mit geraden Falzkanten · 2.43 Einladung · 2.45 zwei Bäder, Badtür wird Haustür · 2.46 bis 2.48 Thumbnail C (Riese von hinten links, heller Türspalt, gelbe Jacke, WELCOME, ROOMMATE: sofort wiedererkannt) · 2.50/2.51 Straße von oben · 2.54 Tür in der Brust (440,40 bis 440,60, sitzt sauber, niemand drin) · 2.55 · 2.57 · 2.57 auf 2.58 Lichtkegel (kein Plopp) · 2.60 Thumbnail B (steht 455,45 bis 457,2 = 1,75 s, sofort wiedererkannt) · 2.61/2.62 alle Roboter des Kapitels von hinten · 2.62 auf 2.63 · 2.64 Hund mit Socke · 2.65 loser Bürstenkopf (Absicht, er springt von Bad zu Bad weniger) · 2.65 auf 2.66 · 2.66 · 2.68 Tür von oben · 2.69 und die Naht zur Werbepause (485,200/485,233).

## Werkzeugfunde
**pruefen.txt, 18 Sprünge, alle harmlos:**
281,80 Arm bewegt sich zügig · 286,93 Flügel schlagen vor den Videos · 313,70 und 315,90 eingebrannte Untertitel im Originalclip · 339,93, 341,53, 342,10 und 345,30 der Tuchstapel gibt unter dem Klaps nach · 346,10 Drehung um den Fensterpfosten · 384,40 Kistenfront schlägt auf · 386,50 Gussrahmen zeichnet sich · 401,07 Wischer · 435,10 Rahmen zeichnet sich · 437,03 Licht geht aus · 443,80 und 444,23 Zähler springt · 450,77 Lichtkegel kommt an · 457,80 Flug durch die Brust des Roboters.
**pruefen.txt, 4 harte Schnitte, alle so gewollt:** 274,57 und 485,23 Werbepausen · 309,10 und 317,53 Schnitte im Originalclip C7.
**blitz.txt, 432 Zeilen in meinem Stück = 165 Bewegungen.** 58 laufen über drei und mehr Bilder (ein Ding bewegt sich schnell, Zeitspannen unten mit Strich), 107 einzelne Stellen habe ich als Vorher, Genau, Nachher angesehen.
- **Echt, behoben:** 385,80 (2.33, Tablett mit Haube springt von Schwarz auf Metall).
- **Echt, harmlos, gelassen:** 409,10 und 409,33 (2.43, Arm beim Hereintreten).
- **Alle übrigen harmlos** (schnell bewegte Dinge oder mitten im Übergang), nach Zeilen:
  - 2.02 279,33
  - 2.03 281,07 · 281,10 · 283,00 · 284,27 · 284,37 · 284,43 · 284,50
  - 2.05 288,10 bis 288,23
  - 2.06 290,77 · 291,17
  - 2.07 301,10 · 301,23 · 301,30
  - 2.09 305,73 bis 305,90 · 305,93 bis 306,00 · 306,03 · 306,10 bis 306,20 · 306,50 · 306,53 bis 306,90 · 306,93 · 306,97 bis 307,10 · 307,33 · 307,53
  - 2.11 324,13 · 324,47 bis 324,60
  - 2.12 327,97 bis 328,10 · 328,70 · 328,77 · 328,80
  - 2.14 334,03 · 334,40 · 334,43 · 335,83
  - 2.16 342,20
  - 2.17 342,37 · 343,37 bis 343,60 · 343,63 bis 343,70 · 343,77 bis 343,90 · 344,07 · 344,13 · 344,23 · 344,30 · 344,40 bis 344,97 · 344,60 · 345,00 · 345,87
  - 2.19 350,70 bis 350,83 · 351,80 bis 351,90 · 353,03 bis 353,17
  - 2.20 354,30 · 354,33 bis 354,40 · 354,43 · 354,47 bis 354,53 · 354,57 · 354,77 bis 355,03 · 355,17
  - 2.21 355,53 · 356,23
  - 2.22 358,87 bis 359,10
  - 2.23 360,27 bis 360,33 · 361,30 · 361,63 · 361,67 · 361,90 · 362,50
  - 2.24 364,87
  - 2.26 369,90
  - 2.27 373,90
  - 2.28 374,73 · 375,27 bis 375,50
  - 2.29 378,27 bis 378,33
  - 2.30 379,50 bis 379,63 · 379,67 bis 379,80 · 380,97 bis 381,13
  - 2.31 381,33 bis 381,43 · 382,77 · 384,23 · 384,27
  - 2.32 384,33 · 384,37
  - 2.33 385,83
  - 2.34 386,67 · 386,83 bis 386,93 · 387,03 bis 387,37 · 387,07
  - 2.35 388,07 · 388,13 · 388,43 · 388,57 bis 388,67
  - 2.37 395,10 bis 395,20
  - 2.38 396,87 · 397,07 · 397,20 bis 397,30 · 397,37 bis 397,43 · 400,60 · 400,70
  - 2.40 402,13 · 402,20 bis 402,50 · 403,50 · 403,83
  - 2.43 409,40 bis 409,60
  - 2.45 415,97 · 418,23 bis 418,30 · 418,33 bis 418,43
  - 2.49 427,47
  - 2.51 432,93 bis 433,17 · 433,13 · 433,23 bis 433,33 · 433,27 · 433,43 · 434,53 · 434,60 · 434,77 · 434,80 · 434,83
  - 2.52 434,90
  - 2.53 436,80 bis 436,87
  - 2.54 441,20 · 441,33
  - 2.55 442,97 · 443,40 · 445,10 bis 445,27 · 445,30 · 445,77 · 445,80 bis 445,93 · 445,97 bis 446,07 · 446,47 bis 446,57 · 446,60 bis 446,70 · 447,23 bis 447,43
  - 2.58 450,27 · 452,27 · 452,60 · 453,07 · 453,17 bis 453,30
  - 2.61 457,60 · 457,67 · 457,80
  - 2.63 461,40
  - 2.64 466,13 bis 466,33 · 467,37 bis 467,43 · 467,73 · 468,80
  - 2.65 469,37 bis 469,50 · 470,17 bis 470,23 · 470,27 · 470,60 · 470,63 bis 470,70 · 470,73 · 471,67 bis 471,77
  - 2.66 475,70 · 476,00 bis 476,23
  - 2.67 476,27 bis 476,37 · 477,90 · 478,00
  - 2.68 478,57 bis 478,63 · 478,80 · 478,97 · 480,63 bis 480,93 · 481,63 bis 481,83
  - 2.69 481,93 bis 482,17 · 482,27

## Abgabe
`aenderungen.diff` (vier Textdateien, auf frischer Kopie mit `patch -p1` ausprobiert, passt auch auf den heutigen Stand des Originals) · `strecken.txt` (15 Strecken) · 15 Bilder `<zeile>-vergleich.jpg`.

---
# Anhang: Arbeitsnotizen (laufend geschrieben, oben steht das Ergebnis)

### Erster Durchgang wie ein Zuschauer (nur Bögen)
- 282 bis 285,5 (2.03), 324 (2.11), 337,5 bis 341 (2.15, 2.16): Untertitel stehen auf cremeweißem Tuch, in Ruhe zu prüfen.
- 387,0 (2.34): die Hand liegt unter dem Gussrahmen auf dem Boden, Teil 4 im Rahmen leer.
- 397,5 und 400,5 (2.38): Steckbuchstaben laufen mit Mehrfachbild ein.
- 408,0 (2.42): Mannschaft im Schaum kaum zu erkennen?
- 459 bis 460,5 (2.61, 2.62): wer ist wer in der dunklen Reihe?

### Arbeitsnotizen Einzelprüfung (laufend)
Gesehen in voller Größe bis 308,6: 274,533 · 274,567 · 276 · 279 · 280,6 · 282 · 285 · 287,4 · 290 · 292 · 294,4 · 298,5 · 300 · 303 · 305 · 305,8 · 308,3 (17 Bilder), dazu Streifen Bild für Bild.
- Schnitt Pause 2 (274,533 Hände / 274,567 Zimmer): gut, Sonnenflecken liegen, wo die Hände lagen.
- 2.01, 2.02: Licht einheitlich, Rollen gut. Geräusch 277,56 passt (Rolle sichtbar ab 277,65 bis 277,70).
- 2.03: Blaupause/Falten sehr gut (Bleibt so). Aber: cremefarbenes Tuch bis y 1022, untere blaue Maßlinie (y 983) läuft durch die Untertitel, Untertitel auf Creme schwach. Bei 282,0 winzige orange Strichreste am Anfang der gestrichelten Linien (463,810 / 963,810 / 959,1018). Geräusche 280,84 und 285,22 passen.
- 2.04: „90“ kurz von Flügeln verdeckt (286,5 bis 286,6 und 287,1 bis 287,2), steht sonst 286,0 bis 287,6.
- 2.05: Geräusch 290,04 (Spitze 290,28) passt nicht: Arme und Tücher heben sich 288,75 bis 289,55, ab 289,6 steht alles.
- 2.06 → 2.07 Blume wird Mango: gut. 2.07 Messerschläge 296,52/297,67 passen.
- 2.08 gut. 2.09: Geräusch „string of coins“ 302,95 setzt 0,25 bis 0,5 s vor dem Bild ein (Kette läuft 303,45 bis 305,2), nachmessen.
- 2.09: unterste Mangoscheiben bis y 955 stoßen an die Untertitel (Oberkante 940). „AN HOUR“ steht 305,17 bis 305,95 = 0,8 s. Kreide 306,54 passt (Hand setzt bei 306,58 an).
- Clip C7 öffnet 308,07 bis 308,57 aus einer Karte: gut.
- C7 (308,57 bis 322,5): nur die eingebrannten Untertitel, keine von uns; Quellenschild und Namensschild lesbar. Schließen 322,2 bis 322,8 in die Karte: gut.
- 2.11: Untertitel auf weißem Tuch 323,4 bis 325,6 schwach (grauer Umriss). Falten 324,48 passt. 2.12 Anleitung klappt 327,59 auf, passt. 2.13 Papierhut 329,13 passt.
- 2.13/2.14: Klapse 332,02 passen (Hand unten 332,07 bis 332,13 und 332,60 bis 332,67). Roboterhand-Wechsel gut. Küche → Bad sauber.
- 2.14 → 2.15 (336,8 bis 337,2): das gefaltete Tuch wird per Wischer von links zum Stapel, Küche löst sich in die goldene Wand auf; bei 337,0 schwebt der Stapel vor den Schränken (4 bis 6 Bilder, in Bewegung): Kann.
- 2.15: Klapse 339,33 passen (unten 339,40 und 340,00), 2.16 bei OFF 341,50 passt (unten 341,60). Drehknopf lesbar: PICK UP · FOLD · FOLD · OFF. Untertitel auf weißem Stapel schwach (337,6 bis 342,0).
- 2.17: vier Fenster sehr gut, jede Hand hat fünf Finger, eine Lichtrichtung. 2.17 → 2.18 Drehung um den Mittelpfosten: gut; im Blur acht scharfe Mehrfachbilder (346,03 bis 346,17, 4 Bilder).
- 2.18: Spiegelbild, Silhouette und Armreif links gut. Roboter tritt 349,77 bis 350,0 aus dem Fenster, rechte Kante in 4 Bildern senkrecht abgeschnitten (Blende wächst mit): harmlos. Geräusch 349,66 passt (Bewegung ab 349,70).
- 2.18 → 2.19 Flug ins Visier: gut.
- 2.19 (neu): Armreif rutscht 351,8 bis 352,2 von links auf das linke Roboter-Handgelenk, sitzt sauber um den Arm (vorn/hinten richtig), liest sich als ihrer: gut. Scheiben fallen auf den Teller, Geräusch 353,10 passt (Scheibe liegt 353,17 bis 353,20).
- 2.20 (neu): Hände öffnen sich, Mango, Messer und Armreif fallen; Mango auf dem Tisch 354,80 bis 354,83, Geräusch 354,79 passt. Armreif 354,93 passt.
- **2.20/2.21 (neu) Fehler: der Armreif kommt nie zur Ruhe.** Er dreht sich ab 355,4 zwei Sekunden auf der Stelle, liegt 356,23 bis 356,50 flach und schwebt dabei 20 bis 40 px über dem Tisch, richtet sich wieder auf und dreht weiter bis in die Blende (357,1). Schwebendes Ding: beheben (ausrollen und liegen bleiben).
- 2.21: Hand greift an der rollenden Mango vorbei, öffnet sich leer, Lichtstreifen in der Handfläche: gut und neu. 2.21 → 2.22 Streifen wird Reibfläche: gut.
- 2.22 gut, sitzt; Geräusch 357,01 (357,04/357,15): zu dieser Zeit ist noch der leuchtende Streifen im Dunkeln (357,10 bis 357,17), die Schachtel wird erst 357,65 bis 358,33 aufgeschoben (Lade sichtbar ab 357,67, größter Zug 357,8 bis 357,95, zweiter 358,23 bis 358,33). **Abweichung rund 0,6 s, richtige Zeit 357,62 (Spitze 357,76).**
- 2.23: zwei Zeilen gut lesbar, 4× AS LONG 362,2 bis 363,45, ONE PERSON, ONE LAB TEST voll 362,6 bis 363,4 = 0,8 s. Erstes Streichholz zündet 360,77 bis 360,80, Geräusch 360,61/360,79 passt. Taube Finger zünden 363,0 bis 363,07, Geräusch 362,85/363,03 passt. Untertitel stehen auf der unteren Hand (nötig, Kann).
- 2.23 → 2.24 Flammen werden Brillengläser: sehr gut. Linke Flamme flackert im Flug so schnell, dass drei Spitzen übereinander liegen (363,87 bis 364,13): Kann.
- 2.25: Fingerkuppen gehen aus, gut. Rauchfäden sind in 1080p eckige Linienzüge mit Knicken (366,0 bis 366,7, kleiner Finger ein Z): Kann, leicht zu runden.
- 2.26: Sensoren wie Messingnieten, Feder, YOUR HAND: THOUSANDS OF SENSORS 368,5 bis 369,75 lesbar: gut. Feder taucht 368,9 bis 369,4 hinter die Untertitel (Kann, kurz, weiße Feder hinter weißer Schrift).
- 2.27: Roboterhand zeigt nach ab 373,80, steht 374,0; Geräusch 373,79 passt. 2.27 → 2.28 Hand wird streichelnde Hand: gut.
- 2.28: Katze, Kamera filmt nur Grau: sehr gut. Schnurren 376,82 passt zu den Ringen.
- Naht s2a → s2b (377,4 bis 378,35): Katze springt aus dem Sucherbild, Sucher wird Badezimmer: sehr gut (Bleibt so). Kein Ruck zwischen 377,733 und 377,767.
- 2.29/2.30: Badezimmer, Licht vom Fenster, gut. Roboterhand nimmt die Bürste: gut.
- 2.30 → 2.31 Bürste fliegt hoch, Stiel wird Brecheisen: gut. 2.31 Kiste 2027 gut. Kistenfront kippt 383,97 bis 384,40, **schlägt 384,37 bis 384,40 auf; Geräusch 383,91 hat die Spitze 384,10 und ist bei 384,29 vorbei** (prüfen, was es ist).
- 2.32 Butler als Silhouette, gut. 2.33 zerfällt ab 385,45, Teile schlagen 385,77 bis 385,93 auf, Geräusch 385,65 (385,73/385,97) passt.
- 2.34 Gussrahmen SOME ASSEMBLY REQUIRED voll 386,87 bis 388,05 = 1,2 s, Teile lesbar 1 LEGS · 2 ARM · 3 CLEANING · 4 HAND: gut. Die Hand kommt als letztes (387,1 bis 387,5).
- 2.34 → 2.35: Fahrt in Fach 1, Beine bleiben stehen, Bühne dahinter: gut. 2.35 (neu): LG · LAS VEGAS als Glühlampen, geht Buchstabe für Buchstabe mit der Stimme an, voll 390,67 bis 391,67 = 1,0 s, gut lesbar, hinter den Beinen frei: sehr gut (Bleibt so). Schatten und Lichtkegel laufen mit.
- 2.35 → 2.36 Vorhang wischt 391,567 bis 392,033 durchs Bild (Mitte 391,80); **Geräusch 391,35 (Einsatz 391,42, Spitze 391,53, Ende 391,83) ist rund 0,15 bis 0,2 s zu früh.** Übergang selbst gut: Beine gehen mit dem Vorhang ab.
- 2.36: Plakat A YEAR AGO: WHEELS 391,97 bis 394,2 gut lesbar; Roboter löst sich als Figur aus dem Plakat, Silhouette bleibt: sehr gut. Rollgeräusch 394,28 passt (Bewegung 394,1 bis 394,7).
- **2.37: LG: HARDER TO KNOCK OVER steht voll nur 395,97 bis 396,6 = 0,63 s** (Einblenden ab 395,66, Schwenk ab 396,6). Regel 0,8 s verletzt. Früher einblenden (ab „over“, 395,3). Kandidat zum Beheben.
- 2.38: Vordach LEGS / ANNOUNCED IN DECEMBER / IN YOUR HOME: (leer) gut lesbar, inhaltlich richtig, witzig. Buchstaben- und Leistenkanten in 1080p stufig (prüfen).
- 2.38 im Zoom: Vordach wird in Streifen gezeichnet, alle waagrechten Buchstaben- und Leistenkanten sind Treppen (1 px hoch, 6 bis 8 px breit, ohne Glättung), 397,3 bis 400,4. Kandidat Kann (feinere Streifen).
- 2.38 → 2.39: Fahrt in die Beine, Kante des Vordachs wischt hoch, Laden dahinter: schnell (400,67 bis 401,07 abstrakt), sitzt aber auf dem Satz. Ok.
- 2.37: Schulter trifft 395,20 bis 395,27, Geräusch 395,24 passt.
- 2.39/2.40: FOR SALE 401,1 bis 401,95 lesbar; Zange, Arm auf den Sauger, Socke (zieht sich lang): sehr gut, witzig. Sauger fährt 401,6 bis 402,1 ein, Geräusch 401,72 passt. Einzelne Teppichhalme haben oben gerade abgeschnittene Spitzen (x 700, 900, 1090, 1880 bei y 822): klein, Kann.
- 2.40 → 2.41: Kalifornien-Schwamm wischt durchs Bild, Hand mit fünf Fingern: gut. Im Wischen Poren als Streifenmuster (Mehrfachbild, 404,8 bis 405,2): harmlos.
- 2.42: Papierpuppen-Kette mit Lenkrad, Wagen, Brille, Telefon, Socke (die Mannschaft aus dem Film), erkennbar: gut. Äußere Arme und Eimer gerade abgeschnitten (x 616, 1296): Papierkante, so gemeint.
- 2.42 → 2.43 Schaumwand: gut. **Geräusch 407,48 (407,51/407,73/407,93) ist rund 0,2 s zu früh: der Schaum steigt erst ab 407,73, deckt die Mannschaft 407,97 bis 408,03, ist bei 408,37 oben hinaus. Richtige Zeit 407,70.**
- 2.42: bei den beiden großen Papierpuppen sind äußerer Arm und Eimer senkrecht abgeschnitten (x 616 und 1296, der Eimer verliert seine schräge Seite): Kann.
- 2.43: Einladung, zwei Roboter mit Eimern, UP TO $50 / HOUR steht 411,5 bis 414,2: sehr gut, Gegenlicht einheitlich. Schrift By invitation only gut.
- **2.44: PEOPLE INCLUDED steht voll und gerade nur 413,40 bis 413,87 = 0,5 s** (Aufklappen 413,17 bis 413,40, kippt ab 413,90). Regel 0,8 s verletzt, der Text ist die Pointe (Gegenstück PEOPLE NOT INCLUDED in 2.55). Kein Geräusch daran. Beheben: früher aufklappen, später kippen.
- 2.44 → 2.45: Schild kippt, wird Türpfosten, zwei Bilder ziehen auseinander: neu und gut.
- 2.45: zwei Bäder nebeneinander, Handschuhe hängen am Wannenrand, sie sind fertig und gehen: sehr gut. TWO ROBOTS / TWO PEOPLE / ABOUT THE SAME PRICE lesbar.
- 2.45: Schild schlägt 415,967 auf, Nachschlag 416,13; Geräusch 415,96 und 416,13 passen genau. Badtür fällt 418,23 bis 418,60 zu, Geräusch 418,22 (418,28/418,55) passt. Tür wird Haustür, Kamera fährt zurück: sehr gut (Bleibt so).
- 2.46 bis 2.48 gegen Thumbnail C: gleiche Anordnung (Riese von hinten links, zwei braune Koffer, heller Türspalt, kleine gelbe Jacke, Sternenhimmel, Lichtbahn mit langen Schatten nach vorn links), WELCOME, ROOMMATE nimmt das Wort des Thumbnails auf: wird sofort wiedererkannt (Bleibt so).
- 2.46 bis 2.49: **winziges gelbes Quadrat (5 × 14 px) ragt neben dem linken Oberschenkel heraus (755,670)**: ein Fenster der fernen Häuser, fast ganz vom Bein verdeckt. Wirkt wie ein Aufkleber am Bein. Leicht zu entfernen.
- 2.47: **Kopf dreht sich 423,83 bis 424,33 (schnellster Teil 423,93 bis 424,17) und zurück 425,50 bis 426,0. Geräusch 424,82 (424,85/424,94/425,43) fällt in die Ruhe dazwischen: 0,9 s zu spät. Richtige Zeit 423,88.**
- 2.48/2.49: Leitung mit Lichtpunkt zu TURING, fällt ab; NOBODY STEERING / SAYS THE COMPANY zusammen, voll 428,03 bis 429,45 = 1,4 s: gut. Herabgefallene Leitung (y 1000) läuft in die Untertitel (Kann, klein).
- 2.49: wird gestrichelt 429,10 bis 429,27, Geräusch 428,86 (Spitze 429,06, Ende 429,33) passt.
- 2.49 → 2.50: Boden klappt hoch zur Draufsicht: gut.
- 2.50/2.51: Straße von oben, Roboter werfen menschenförmige Schatten, Familien umarmen sie, danach nur gestrichelte: sehr gut, neuer Blickwinkel (Bleibt so). FIRST ONES: FRIENDS AND FAMILY + SAYS THE COMPANY 430,1 bis 432,6 = 2,5 s lesbar.
- 2.51 → 2.52: gestrichelter Mensch wird Fenster zur Hand, Strich wird Rahmen: gut, schnell, aber klar. 2.52: 4 HAND · CHINA (Fach 4 aus dem Gussrahmen kehrt groß wieder), steht 435,1 bis 436,9 = 1,8 s. Hand mit fünf Fingern, Schatten eine Richtung. Kleinigkeit: untere Ecke des Unterarms ragt 10 bis 15 px unter der Klammer hervor, Schatten endet hart mitten auf der Schiene (x 307): Kann, kaum zu sehen.
- 2.53 → 2.54 (neu): Hand fliegt an ihren Arm, Saal geht auf: gut. Tür in der Brust sitzt sauber (Rahmen, Scharniere, Klinke), geht 440,40 bis 440,60 auf, niemand drin, türkises Licht, Kamera fliegt hinein, Hand liegt im nächsten Bild: sehr gut, verbindet Thumbnail A (Bleibt so).
- 2.53: Licht geht 437,00 bis 437,20 aus, Schalter klickt 436,95: passt (0,05 s).
- 2.54: PEOPLE NOT INCLUDED voll 440,40 bis 441,13 = 0,73 s (die Stimme sagt dieselben Worte, Untertitel auch): knapp unter 0,8 s, mit 0,1 s früherem Aufklappen behoben. Kann.
- 2.55: Zähler 0 → 13,000+ (voll 444,2 bis 447,6), ORDERS AT LAUNCH · SAYS ITS MAKER, Lichterkette der Bestellungen; Bürste, Schwamm und Socke rutschen von der Hand: sehr gut. 2.56 deine Hand kommt, warmes Licht: gut.
- 2.57: deine Hand drückt zu, ihre bewegt sich nicht: sehr gut, still und klar (Bleibt so). 2.57 → 2.58 (neu): Hand geht weg, Tablett liegt in ihrer Hand, Dunkel, Lichtkegel kommt von oben, Hand sitzt am Butler: gut, kein Plopp (Tablett blendet 450,23 bis 450,30 unter der weggehenden Hand ein).
- 2.58: falsch zusammengebauter Butler (Schwamm als Rumpf, Arm an der Hüfte, Plastikhand hält das Tablett) fällt um: gut und witzig, Lichtkegel/Lichtkreis einheitlich. Tablett rollt 452,87 bis 453,55, Geräusch 452,98 passt. Kleinigkeiten: eine Fingerspitze ragt 4 px über den Tablettrand (1393,388).
- 2.59: 2027 + THE YEAR OF THE DOORBELL steht ab 453,8 bis weit in 2.60; erste Welle 453,967, Klingel 453,94 passt. 
- **2.58 → 2.59 (453,2 bis 454,1): das Tablett schwebt beim Rollen 30 bis 50 px über seinem Schatten** (Unterkante 890, Schatten 942): es schrumpft um die Mitte, statt auf dem Boden zu bleiben. Schwebendes Ding, im Code nachsehen, leicht zu beheben.
- 2.60 gegen Thumbnail B: gelbe Tür, Roboter mit leuchtenden Augen winkt, kleine gelbe Jacke davor, langer Schatten, 2027 groß rechts: wird sofort wiedererkannt, steht 455,45 bis 457,2 = 1,75 s ruhig (Bleibt so).
- 2.60 → 2.61: Fahrt durch die Brust des Roboters, Rückseite der Reihe: gut. 2.61/2.62: alle Roboter des Kapitels von hinten (LG-Beine, Arm auf Sauger, zwei mit Eimern, Begleiterin, gestrichelter) schauen in deine Tür; in voller Größe klar zu lesen (im Bogen wirkte es dunkel): sehr gut (Bleibt so). Kleinigkeiten: dunkle Spitze am rechten Roboterkopf (1325,175) und einzelne weiße Striche der gestrichelten Figur neben dem Gesicht der Begleiterin (1507,815): Kann, im Zoom prüfen.
- 2.61/2.62 im Zoom: dunkle Spitze am rechten Roboterkopf = Oberteil der Wandlampe hinter dem Kopf (wirkt wie ein Horn); weiße Strichreste der gestrichelten Figur direkt am Haar und Kinn der Begleiterin: beides Kann, klein.
- 2.62 → 2.63 Rolle fällt in den Türrahmen, Tapete, Schichten aller früheren Muster im Anschnitt: sehr gut (Bleibt so).
- 2.63: **Geräusch 464,69 (Einsatz 464,75, Spitze 464,84, Ende 465,11): die nächste Rolle läuft aber schon 464,33 bis 464,80 ins Bild und steht 464,83 bis 464,95. Rund 0,35 s zu spät, richtige Zeit 464,33.**
- 2.64: Hund mit Socke die Treppe hoch, Schaumpfoten, Sprung ins Bett, Kissen hüpfen: sehr gut (Bleibt so). Kleinigkeiten: feine helle Linie am unteren Saum der Decke, Stufe am rechten Ende des obersten Streifens (1387,570): im Zoom prüfen.
- 2.64: Hund landet 468,10 bis 468,13 im Bett, Geräusch 468,08 passt. Bei 468,133 genau ein Bild mit zwei halb durchsichtigen Hunden (Haltung springt von liegend auf sitzend im Bewegungsblur): Kann, 1 Bild.
- **2.64: feine helle, gestrichelte Linie (1 px) am ganzen unteren Saum der Bettdecke** (cremefarbener Grund schaut unter dem Grün heraus), 467,3 bis 469,0: Kann, leicht zu beheben. Oberster grüner Streifen endet rechts 6 px vor der Kante (Stufe): gleiche Ursache.
- 2.65: Visier, vier verschiedene Bäder, gut. **Bei 470,3 hängt der Bürstenkopf ohne Stiel in der Luft, der Stiel taucht erst unter dem Waschbecken wieder auf**: Bild für Bild prüfen.
- 2.65 Nachtrag: Der lose Bürstenkopf ist Absicht (er springt im ersten Bad hoch vom Stiel, im dritten nur wenig, im letzten sitzt er fest: „a little better“). Kein Fehler, gehört zum Witz (Bleibt so). Stiel läuft 471 bis 472,6 durch die Untertitel (Kann, kurz).
- 2.65 → 2.66: Visier schrumpft zum erleuchteten Fenster deines Hauses: sehr gut (Bleibt so). 2.66: Münzfernrohre drehen sich eines nach dem anderen zu deinem Haus, Lichtkegel: sehr gut, neues Bild.
- **2.66: Geräusch 475,80 (475,83/475,92/476,16) „telescope swings round“: die Fernrohre drehen sich 473,53 bis 474,70 (das große vordere 473,57 bis 474,03). Bei 475,80 fährt nur die Kamera ins Okular. Richtige Zeit 473,60.**
- 2.67: Blick durchs Okular in dein Wohnzimmer, Katze, du gehst vorbei, 1 COIN: sehr gut. **Geräusch 478,09: die Münze ist 477,88 weg, die Strahlen („klack“) beginnen 477,900. 0,2 s zu spät, richtige Zeit 477,88.**
- 2.67 → 2.68: durch das Okular in die Draufsicht auf deine Tür: gut. 2.68: Draufsicht, Morgenlicht, goldener Viertelkreis nach innen, dann nach außen: sehr gut, neuer Blickwinkel, lesbar. 2.68 → 2.69: Boden klappt auf, er steht in der Tür: gut.
- **2.68: Geräusch 481,17 (481,25/481,41/481,77) „door swings the other way“: die Tür schwingt 480,60 bis 481,20 nach außen (am schnellsten 480,83 bis 481,03) und steht 481,23 bis 481,53. 0,55 s zu spät, richtige Zeit 480,62.** Der erste Schwung (479,83 bis 480,43) hat kein Geräusch, der Rückschwung 481,55 bis 482,3 auch nicht.
- 2.69: er geht hinaus, dein Zuhause im Rücken, deine Tapeten auf seinen Armen und Beinen, gestreifte Socken: stärkstes Bild des Teils, letztes Bild vor der Werbepause steht 483,1 bis 485,2 (Bleibt so). Naht 485,200 / 485,233: Türfeld und Tafel genau im selben Feld: sehr gut. Bei 485,233 stehen die Untertitel noch fast unsichtbar eingeblendet: harmlos.
- 2.29: Schrubben 378,87 passt (Züge 378,83 bis 379,13 und 379,17 bis 379,37).

### Werkzeugfunde (pruefen.txt), Stand der Durchsicht
281,80 · 286,93 · 313,70 · 315,90 · 339,93 · 341,53 · 342,10 · 345,30 · 346,10 · 384,40 · 386,50 · 401,07 · 435,10 · 437,03 · 443,80 · 444,23 · 450,77 · 457,80; harte Schnitte 274,57 · 309,10 · 317,53 · 485,23
- 286,93 Flügel/Videos, 313,70 und 315,90 eingebrannte Untertitel im Clip, 346,10 Drehung um den Pfosten, 384,40 Kistenfront schlägt auf, 386,50 Gussrahmen zeichnet sich, 401,07 Wischer, 435,10 Rahmen zeichnet sich, 437,03 Licht aus, 443,80/444,23 Zähler, 450,77 Lichtkegel kommt an, 457,80 Flug durch die Brust: harmlos.
- Harte Schnitte 274,57 und 485,23 = Werbepausen, 309,10 und 317,53 = Schnitte im Originalclip: so gewollt.
- Noch ansehen: 281,80 (Arm), 339,93 · 341,53 · 342,10 · 345,30 (Tuch wechselt beim Klaps in einem Bild von glatt creme zu gekörnt violett).
- 281,80 Arm bewegt sich zügig: harmlos. 339,93 · 341,53 · 342,10 · 345,30: der Tuchstapel gibt unter dem Klaps nach und bekommt dabei Schatten, federt in 6 Bildern zurück: so gewollt, macht den Aufschlag spürbar. Damit sind alle 18 Sprünge und 4 harten Schnitte meines Stücks harmlos.

### Werkzeugfunde (blitz.txt): 432 Zeilen in meinem Stück, zu 165 Bewegungen zusammengefasst
58 davon laufen über drei und mehr Bilder = ein Ding bewegt sich schnell (Hände, Scheiben, Mango, Bürste, Ketten, Schwamm, Socke): harmlos. 107 einzelne Stellen habe ich als Vorher/Genau/Nachher-Ausschnitt angesehen (e1 bis e4.jpg): harmlos bis auf zwei:
- **385,767 → 385,800 (2.33): Das Tablett mit Haube springt in einem Bild von schwarzer Silhouette auf helles Metall**, alle anderen Teile hellen über 10 Bilder auf. Echt, klein (Kann).
- **409,133 → 409,167 und 409,300 → 409,333 (2.43): Der freie Arm des linken Roboters verschwindet und springt beim Hereintreten in einem Bild rund 200 px neben den Körper** (Wechsel von Seiten- zu Vorderansicht). Echt, klein, mitten in schneller Bewegung (Kann).

### Noten, festgeschrieben VOR dem Öffnen der alten Berichte (Film, wie er jetzt ist)
Eigene Motive zuerst gegen films/MOTIVE.md geprüft (keine Überschneidung mit #120, #129, #130, #131 und den zehn zuletzt erschienenen Filmen), dann erst die 14 Referenzbilder geöffnet.

| Teil | Bild zeigt den Satz | Stil | Eigene Motive | Bewegung und Kamera | Übergänge | Abwechslung | Gesamt |
|---|---|---|---|---|---|---|---|
| s2a (2.01 bis 2.28) | 8,5 | 8,5 | 9 | 7,5 | 8,5 | 8 | **8** |
| s2b (2.29 bis 2.69) | 9 | 9 | 9 | 8,5 | 9 | 9 | **8,5** |

Gründe: s2a verliert bei „Bewegung“ durch den Armreif, der zwei Sekunden auf der Stelle kreiselt und dabei über dem Tisch schwebt (2.20, 2.21), und durch stille Arme in 2.05 ab 289,6. s2b verliert durch zwei zu kurz stehende Schilder (2.37, 2.44), das schwebende Tablett (2.58) und kleine Kantenfehler.

### ARBEITSSTAND AUSBESSERN (laufend, bei Neustart hier weiter)
- [erledigt, geprüft 1080p mit --blur] 2.20/2.21 Armreif: `lib/s2a_parts.mjs` bangleRolls, escape, LIES_AT, bangleTilt, looseBangle. Landet wie bisher 354,92, rollt hochkant hinter der Mango, kippt ab 355,45 wie eine Münze und liegt ab 356,35 flach auf dem Tisch (x 260, y 966) mit Schatten. Render: neu/221.mp4 (ab 353,6).
- [erledigt, geprüft] 2.25 Rauchfäden rund: `lib/s2a_parts.mjs` smoke(), mehr Stützpunkte ab 60 px Länge. Render neu/225.mp4 (ab 364,9).
- [erledigt, geprüft] 2.03 Faltlinien: `lib/s2a_parts.mjs` inkLine(), Strich für Strich statt auseinandergezogenem Muster (281,95 bis 282,55). Render neu/203.mp4 (ab 281,5).
- [erledigt, geprüft] 2.09 Ring aus Mangoscheiben: `lib/s2a_parts.mjs` RING y 504, ry 380 statt 520/396. Oben gleich, unten endet er bei y 928 statt 955 und berührt die Untertitel nicht mehr. Render neu/209.mp4 (ab 302,8).
- [erledigt, geprüft] 2.37 LG: HARDER TO KNOCK OVER: `scenes/s2b.mjs` poster(), Schrift kommt mit dem Stoß (ab 395,26) und steht voll 395,63 bis 396,60 = 1,0 s (vorher 0,63 s). Der Stoß bleibt bei 395,24. Render neu/237.mp4 (ab 394,4).
- [erledigt, geprüft] 2.38 Vordach: `lib/s2b_parts.mjs` marquee(), Tafel und Buchstaben erst flach auf einer Seite, dann in 600 statt 150 Streifen schräg gestellt: keine Treppen mehr. Render neu/238.mp4 (ab 396,2).
- [offen] als Nächstes: 2.44 PEOPLE INCLUDED früher auf, später kippen · 2.58/2.59 Tablett auf den Boden · 2.46 gelbes Quadrat · 2.54 früher · 2.64 Strichlinie/Streifen · 2.33 Tablett-Sprung · 2.43 Arm
- [erledigt, geprüft] 2.44 PEOPLE INCLUDED: `scenes/s2b.mjs` invited(), signSwing, out 2.43 (lead 0,2 dur 0,95 statt 0,3/1,05). Schild offen und gerade ab 413,17, kippt ab 413,97 = 0,8 s frei (vorher 0,5), lesbar ab 413,07. Ende des Übergangs bleibt 414,92. Render neu/244.mp4 (ab 412,2).
- [erledigt, geprüft] 2.58/2.59 Tablett: `scenes/s2b.mjs` (Übergang 2.58, Schatten y 956 → 884 statt → 938), `lib/s2b_parts.mjs` doorbell() (Schatten y 884 → 938 mit dem Umfallen). Tablett rollt jetzt auf dem Boden statt 50 px darüber. Geräusch 452,98 und Klingel 453,94 unberührt, Endlage gleich. Render neu/258.mp4 (ab 452,6), Beleg bilder/paar-258.jpg. Strecke 452 bis 455.
- [erledigt, geprüft] 2.33 Tablett mit Haube: `lib/s2b_parts.mjs` crateScene(), hellt jetzt wie die anderen Teile über rund 10 Bilder auf (385,65 bis 385,97) statt in einem Bild (385,800) von Schwarz auf Metall zu springen. Render neu/233.mp4 (ab 385,2). Strecke 385 bis 387.
- [erledigt, geprüft] 2.54 PEOPLE NOT INCLUDED: `scenes/s2b.mjs` company(), klappt 0,13 s früher auf (mit „not“ statt mit „included“), voll lesbar 440,27 bis 441,13 = 0,86 s (vorher 0,73). Kein Geräusch daran. Render neu/254.mp4 (ab 439,5). Strecke 439 bis 442.
- [erledigt, geprüft] 2.64 Bettdecke: `lib/s2b_parts.mjs` blanket(), keine helle Strichlinie mehr am Saum, Streifen laufen bis an die Kante. Render neu/264.mp4 (ab 466,4), Beleg bilder/paar-264.jpg. Strecke 465 bis 470.
- [erledigt, geprüft] 2.46 bis 2.49 gelbes Quadrat neben dem Oberschenkel: `lib/s2b_parts.mjs` aroundYou(), das eine ferne Fenster (Haus 11) entfällt. Vergleich neu gegen alt: nur diese 10 x 14 Punkte unterscheiden sich. Render neu/246a, 246b, 246c.mp4 (ab 418,2 / 424,0 / 428,9). Strecke 418 bis 430.
- [Beleg, nicht meine Datei] Untertitel auf hellem Tuch: bilder/untertitel.jpg zeigt jetzt (Umriss 50 % deckend, `OutlineColour &H80000000`) gegen Vorschlag (81 %, `&H30000000`; wortgold.py übernimmt den Wert aus dem Stil). Auf hellem Grund klar besser, auf dunklem Grund kaum ein Unterschied.
- [erledigt, geprüft] 2.39/2.40 Teppich: `lib/s2b_parts.mjs` pile() und overTheCarpet(), 40 Punkte Luft über der Halmreihe: fünf Halme der vordersten Reihe endeten bei y 822 wie abgesägt, jetzt haben sie ihre runde Spitze. Neu gegen alt: nur der Streifen y 812 bis 824 unterscheidet sich. Render neu/240.mp4 (ab 400,7). Strecke 400 bis 406.
- [erledigt, geprüft] 2.61/2.62 „Hörnchen“ am rechten Roboterkopf (459,0 bis 461,8): Spitze der Lampenhalterung, der Rest der Lampe ist ganz vom Kopf verdeckt. `lib/home_door.mjs` (GEMEINSAME DATEI) neue Option `bracket` (Standard true = wie bisher), `lib/s2b_parts.mjs` peeking() setzt `bracket: false`, das Licht an der Wand bleibt. Alt gegen neu Bild für Bild: höchstens 493 Punkte anders. In allen Teilen mit Haustür (Hook, 1a, 1b, 4b, 5a, 5b) kein Punkt anders. Render neu/261.mp4 (ab 457). Strecke 458 bis 463.
- [erledigt, geprüft] 2.52 Hand aus China (434,4 bis 436,97): `lib/s2b_parts.mjs` likeAJewel(): die Klammer umschließt jetzt den ganzen Unterarm (vorher ragte unten eine helle Ecke heraus), der Schatten endet hinter der Stange statt mit harter Kante mitten auf ihr. Render neu/252.mp4 (ab 432,8). Strecke 433 bis 438.
