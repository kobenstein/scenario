# Schlusskritik K4 · 12:33,4 bis 17:41 (4.48 bis 5.61 und Endbild)

Modell: claude-opus-5-6. Grundlage: `master.mp4` in 1080p, 67 dichte Bögen (jedes vierte Bild), 149 Einzelbilder in voller Größe, 30 Übergänge Bild für Bild, alle 64 Geräusche meines Stücks am Bild gemessen, alle Werkzeugfunde als Ausschnitt angesehen.
Vorbemerkung: Die alten Gesamtnoten habe ich beim Lesen von `STAND.md` gesehen, bevor meine standen (s4b 8, s5a 8, s5b 8). Die Berichte in `docs/kritik` und `motion-kritik.md` blieben zu, bis meine Noten geschrieben waren.

**Urteil: frei, alle drei Teile, sobald `aenderungen.diff` eingebaut ist.** Ohne den Einbau bleiben zwei Muss-Punkte (4.51, 5.31).

## Noten
| | s4b vorher | nachher | s5a vorher | nachher | s5b + Endbild vorher | nachher |
|---|---|---|---|---|---|---|
| Bild zeigt den Satz | 9 | 9 | 9 | 9 | 8,5 | 9 |
| Stil | 8,5 | 8,5 | 8,5 | 8,5 | 8,5 | 8,5 |
| Eigene Motive (vor den Referenzbildern benotet) | 8,5 | 8,5 | 9 | 9 | 9 | 9 |
| Bewegung und Kamera | 8 | 8 | 8,5 | 8,5 | 7,5 | 8,5 |
| Übergänge | 8,5 | 8,5 | 9 | 9 | 9 | 9 |
| Abwechslung | 8,5 | 8,5 | 8,5 | 8,5 | 8 | 8 |
| **Gesamt** | **8,5** | **8,5** | **8,5** | **8,5** | **8** | **8,5** |

**Zwei Sätze:** Das Stück trägt den Film: Aus dem Menschen, der sich versteckt, wird in fünf Minuten der Mensch, auf den man wartet, und das versteht man auch ohne Ton (Licht in Henrys Brust, Schattenhand hinter der Tapete, IN als Riegel, Glasriese voller Menschen, Schild ab und Tür dahinter, „It's me.“). Was störte, waren keine Ideen, sondern Hände: Die Faust klopfte neben den Zeh, Kette und Klinke gingen von allein auf, und die Mutter hielt ihr Handtuch ohne Hand, alles in den zwei Szenen, auf die der Film zuläuft. Das ist behoben.

**Leitfrage des Auftrags** (Haken wird Geschenk, allein aus den Bildern?): Ja, kommt an. Die Kette trägt es: 882 Henrys Lampe · 889 jemand hinter der Wand · 933 der Mensch läuft als Licht den Faden entlang · 1004 die zwei Klapse · 1020 hinter dem Produktschild ist eine Tür · 1029 sie steht darin.

**Motiv-Abgleich:** Alle Bilder eigen. Nachbarschaften geprüft und verworfen: Lichtkreis auf Dielen (#120, dort ohne Tür und Gast) · Fäden über der Stadt (#131, dort viele Kameras in einer Hand) · Blick vom Teppich (#111, dort Bettkante, hier Kuscheltiere) · Lampe und SUBSCRIBE (#123, dort wird die Lampe zum Knopf, hier die Klingel zur Lampe) · Hausschnitt (abgenutzt, kommt hier genau einmal, 5.16, und ist nur ein Türschnitt).

## Die fünf schwächsten Stellen
1. **5.31, 968,1 bis 969,0.** Du klopfst dreimal, aber die Faust blieb 75 bis 90 px vor dem Zeh in der Luft stehen, während die Welle im Strumpf lief. Der ganze Satz („Ask anyway.“) ist dieses eine Klopfen. **Behoben.**
2. **5.52/5.53, 1025,2 bis 1025,8.** Kette gleitet und fällt, Klinke drückt sich, beides ohne Hand: Die linke Hand hing, die rechte blieb am Spion. Direkt vor dem Höhepunkt. **Behoben.**
3. **5.53, 1027,5 bis 1030,9.** Die Mutter: Ihr Arm endete am gefalteten Handtuch, keine Hand hielt es. **Behoben.**
4. **5.08, 893,5 bis 894,1.** Du lagst auf dem Bett ohne Schatten, das las sich als Schweben. **Behoben.**
5. **4.74/4.75, 848,3 bis 850,2.** Das Mädchen wechselt Profil, Frontal, Profil je in einem Einzelbild. Bei Tempo eine schnelle Drehung, in Zeitlupe zwei Schlüsselposen ohne Zwischenbild. Stand in den alten Berichten unter „Bleibt so“. **Offen, lassen.**

## Muss
1. **5.31** Faust berührt den Zeh nicht. **Erledigt** (967,40 bis 969,27, `lib/s5b_parts.mjs` `youKnock`, `scenes/s5b.mjs` `whoRunsIt`).
2. **4.51** Schild ASAKUSA, TOKYO: In keiner Quelle des Filmordners belegt. `recherche.md` F75 (CNN) und `faktencheck.md` sagen nur „old Tokyo“, die Stimme sagt „the old part of town“. Aya Kaji ist ein echter Mensch, der Ort ihres Ausflugs darf nicht erfunden sein. **Erledigt:** Das Schild heißt jetzt OLD TOKYO (764,47 bis 767,00, `lib/s4b_parts.mjs` `underLantern`). Wer den CNN-Artikel öffnen kann und dort Asakusa findet, nimmt die eine Zeile zurück. Die Bildlisten (`docs/shots.md`, `data/rows.json`, `docs/MOTION.md`, `audio/sfx/s4b.json` im Beschreibungstext) nennen noch Asakusa, das sieht im Film niemand.

## Kann, erledigt
| Zeile | sichtbar | Was | Datei |
|---|---|---|---|
| 5.52/5.53 | 1024,57 bis 1026,37 | Deine linke Hand geht zur Kette, nimmt sie ab, drückt die Klinke, fällt zurück. Kette, Klinke und Tür laufen auf die Hundertstel wie vorher. | `lib/s5b_parts.mjs` `armAtLock`, `itsMe` (neue Option `lock`, Standard = altes Bild), `scenes/s5b.mjs` `voiceAtTheDoor` |
| 5.53/5.54 | 1027,40 bis 1031,50 | Die Mutter trägt das Handtuch sichtbar auf der linken Hand. Tuch und die zwei Klapse unverändert. | `lib/s5b_parts.mjs` `mother` |
| 5.08 | 893,47 bis 894,50 | Dein Schlagschatten liegt auf der Decke und kommt dir bei der Landung entgegen. Echte Silhouette, kein Oval. | `lib/s5a_parts.mjs` `fromYourBed` |
| 5.17 | 920,53 bis 925,07 | Die Klangringe an den fünf Türen begannen bis 150 px neben den Knöcheln. Jetzt gehen sie von der Berührstelle aus und laufen unter der Faust hervor. Klopfzeiten unverändert. | `lib/s5a_parts.mjs` `knocks` |
| 5.26 | 946,87 bis 948,50 | „10 SECONDS“ stand nur rund 0,6 s. Jetzt 0,87 s (948,20 bis 949,07). Kein Geräusch hängt am Zähler. | `scenes/s5a.mjs` `answer` |
| 5.44 | 998,77 bis 999,17 | HOW ARE YOU? fuhr durch die Untertitelzeile („In there, she could stand“). Jetzt ist es vorher weg, voll lesbar 997,85 bis 998,73. | `scenes/s5b.mjs` `shutDoor` |
| 4.48 | 752,70 bis 756,10 | Die Treppenlinie des Abrisses war vom ersten Bild an als Haarlinie zu sehen, der oberste Bogen beider Musterreihen ragte aus dem Petrolfeld. Beides weg. | `lib/s4b_parts.mjs` `ticketShape`, `ticketArt`, `cornerArt` |
| 5.31 | 968,3 bis 969,2 | WHO'S IN THERE? stand 12 px neben dem Bein, IN THERE? war rund 0,65 s lesbar. Jetzt mehr Luft und rund 0,73 s. Länger geht es nicht, danach fährt die Kamera weiter. | `scenes/s5b.mjs` `whoRunsIt` |

**Keine gemeinsame Datei in `bausatz/` angefasst. Kein hörbares Ereignis verschoben.**

## Kann, offen (lassen)
- **4.74/4.75** (848,27 bis 848,50 und 849,97 bis 850,20): Drehung des Mädchens in Einzelbildern, siehe oben. Dieselbe Drehung in klein bei 841,07 (4.72), dort fällt sie nicht auf.
- **Haarlinien im Sprenkel**, 1 px, nur im Standbild zu finden: 784 (x 1531, y 538 bis 640, Ärmel des Bären) · 824,8 (x 1540 bis 1562, y 120 bis 148) · 840,5 (x 1127, y 102 bis 240, und y 1041) · 857 (x 649, y 388 bis 598) · 911,6 (x 800 bis 1040, y 790 bis 860) · 1021,8 (x 780 bis 800, y 240 bis 820) · Endbild (x 1560, y 130 bis 240). Vermutlich eine gemeinsame Ursache im Sprenkel, nach dem Film in `bausatz/look.mjs` suchen, nicht jetzt.
- **5.30** (961 bis 967): Brille und leere Handschuhe am Faden lesen sich auf den ersten Blick wie ein Gesicht mit Bart, die hellen Fingerkuppen wie Krallen. Der Satz trägt es.
- **4.55** (777,6 bis 780,2): MY OWN HOME erscheint blass als Salz und wird erst bei „home“ zur Gravur. Gewollt, lassen.
- **824,8** Schatten in zwei Richtungen (Riese nach links, Kleiner nach rechts), der Lichtfleck liegt dazwischen.
- **865,5 bis 866,7** Arme lang und schlauchig, Hände klein (Ich-Sicht des Mädchens).
- **969 bis 971** Unterarme der vordersten Reihe setzen mit harter Kante am Ärmel an.
- **1001,6** blaue Streifen knicken in der Falte spitz ab (x 960, y 740).
- **1026,2 bis 1026,9** zwei Fingerstücke des Riesen am linken Türrand ohne Arm dahinter (x 646 bis 668, y 590 bis 690). Liest sich als Hand hinter dem Rahmen.
- **943,9** In der Großaufnahme hältst du I und N, im unscharfen Hintergrund stehst du noch einmal.
- **978,17 und 996,80** Bewegungsunschärfe endet in einem Bild, obwohl das Ding noch fährt.
- **Für den nächsten Film:** SAM heißt dreimal jemand (4.70, 5.27, 5.38), und sehr oft steht die Brust des Riesen frontal im Bild (835, 948 bis 955, 972 bis 975, 978 bis 981, 1020, 1027 bis 1030). Einzeln stark, zusammen das Einzige, was sich wiederholt.

## Bleibt so
752,7 bis 753,9 Clip wird Karte · 829 HELLO · 861 It was him · 876,9 bis 884,6 (Licht in der Brust, Zerfall, Höhle, Treppenhaus) · 887 bis 889 Schattenhand · 903,6 leere Hand · 909 bis 912 BEING THERE · 922 bis 927 Türen durch die Zeit · 933 Mensch als Licht · 938 IN · 956 bis 960 Kette · 967 Turm aus Blau · 976 Glasriese · 979 SOME ASSEMBLY REQUIRED · 986 bis 990 FREE · 992 bis 996 Spion und Berge · 1005,4 bis 1007 Handtuch wird Treppe · 1011,3 bis 1012,6 Regal wird Girlande · 1019 bis 1021 Schild ab · 1028 bis 1029 „It's me.“ · 1034,6 bis 1036,9 alle Türen · 1038,6 zwei Finger auf der Klingel · 1042,6 die Zeichnung im Bild · 1044,9 bis 1046,1 Lampe wird Flur.
**Endbild:** x 90 bis 700 / y 140 bis 483, x 90 bis 700 / y 520 bis 863 und rund um (900, 640) nur Bretterwand, ruhig und leer, nichts Wichtiges darunter.
**Echte Menschen:** Aya Kaji, Chifuyu und Henry Evans würdig gezeigt, Zitate und Rollen wie belegt, bis auf das Schild in 4.51 nichts Erfundenes.

## Geräusche mit Abweichung (nichts verschoben, bitte im Ton richten)
| jetzt | richtig | Was | Abstand |
|---|---|---|---|
| 755,37 | **755,13** | Ecke der Karte reißt ab | 0,24 s zu spät |
| 772,09 | **772,55** | Bambusrollo, 13 Schläge über rund 0,8 s | 0,46 s zu früh |
| 829,33 | **829,63** | Lichtkreis fällt auf die Dielen | 0,30 s zu früh |
| 842,39 | **840,80** (drei Schritte 840,80 / 840,93 / 841,05) | Mädchen läuft ins Zimmer: Sie kommt 840,70 hinter dem Türrahmen hervor, ihre Füße sieht man bis 841,05, danach verdeckt sie der Ball | 1,6 s zu spät |
| 850,09 | **850,33** | Tuch fällt über uns | 0,24 s zu früh |
| 860,20 | **860,30** | sie fängt den Ball | 0,10 s zu früh |
| 914,00 (zweiter Fuß + 0,17) | **913,90** (zweiter Fuß + 0,14) | zwei Füße auf der Matte | 0,10 s zu spät |
| 956,37 | **956,53** | die Kette fängt die Tür | 0,16 s zu früh |
| 983,65 | **983,80** | die Ampel geht aus | 0,15 s zu früh |
| 1032,14 | **1032,30** | Welle der Klingeln | 0,16 s zu früh |
| fehlt | **1012,46** bis 1013,35 | Papiertröte rollt zum ersten Mal aus, stumm. Nur die zweite (1014,47) klingt. | |

In `audio/sfx/` wären das diese Werte für `on` (nur ausgerechnet, nicht ausprobiert, ich habe nichts daran geändert):
| Datei | Geräusch | jetzt | richtig |
|---|---|---|---|
| s4b | 755,37 | `4.48 $ -0.02` | `4.48 $ -0.26` |
| s4b | 772,09 | `4.52 $ 0.06`, `hits.dur` 0.62 | `4.52 $ 0.52`, `hits.dur` 0.8 |
| s4b | 829,33 | `4.68 $ 0.12` | `4.68 $ 0.42` |
| s4b | 842,39 | `4.72 $ 0.02` | `4.72 $ -1.57` |
| s4b | 850,09 | `4.75 $ 0.12` | `4.75 $ 0.36` |
| s4b | 860,20 | `4.78 $ 0.36` | `4.78 $ 0.46` |
| s5a | 914,00 | `5.15 0.18`, `hits` 0 / 0.17 | `5.15 0.08`, `hits` 0 / 0.14 |
| s5a | 956,37 | `5.29 can't -0.12` | `5.29 can't 0.04` |
| s5b | 983,65 | `5.38 $ 0.17` | `5.38 $ 0.32` |
| s5b | 1032,14 | `5.54 $ 0.16` | `5.54 $ 0.32` |
| s5b | fehlt | (nur `5.48 on 0.16`) | dazu `5.48 on -1.85`, `dur` 0.9 |

Alle übrigen 54 passen. 888,98 (Antwort aus der Wand, zwei Schläge): Beim zweiten schwillt nur das Licht an, das genügt.

## Werkzeugfunde, Urteil
| Fund | Urteil |
|---|---|
| Sprung 13:02,63 | harmlos: Schraube wird Rad, schnelle Drehung am Rand |
| Sprung 13:31,00 | harmlos: Bewegung im Clip C8 |
| Sprung 14:03,03 | harmlos: Ball dicht vor der Kamera |
| Sprung 14:57,93 | harmlos: Bett wird Nachthemd, Hand greift |
| Sprung 16:44,40 | harmlos: der Handtuchstapel gibt im Bild der Berührung nach, gewollt |
| Sprung 16:47,10 | harmlos: die Treppe wird scharf |
| Sprung 16:56,03 | harmlos: Fahrt zum Krankenhaus |
| Harter Schnitt 13:07,40 | gewollt: Werbepause |
| Harter Schnitt 13:31,40 | harmlos: Schnitt im Clip C8 |
| Harte Schnitte 14:31,13 und 14:34,33 | harmlos: Schnitte im Clip C1 |
| Harter Schnitt 14:44,00 | kein Schnitt: schnellste Stelle der Fahrt durch den Vorhang |
| `blitz.txt`, 441 Einzelbilder in 87 Gruppen | alle 87 angesehen, alle harmlos: kleine Dinge in schneller Bewegung (Karte, Falter, Licht über dem Regal, Ball, Ärmel, Jalousie, Klangringe, Rückfahrt durch die Türen) |

## Wörter im Bild
Alle Wörter meines Stücks geprüft: Schreibweise richtig, scharf, nichts angeschnitten. Standzeit überall mindestens 0,85 s, nur IN THERE? am Zeh 0,73 s (die Frage steht vorher und nachher mehrmals groß im Film). Keines stößt im Stand an die Untertitel. Zahlen, Namen und Orte stimmen mit `faktencheck.md` überein.

## Wie die Änderungen geprüft sind
- Jede geänderte Strecke mit Bewegungsunschärfe in 1080p gerendert und Bild für Bild angesehen (`neu/v/`), Vergleichsbilder `<zeile>-vergleich.jpg` (4.48, 4.51, 5.08, 5.17, 5.26, 5.31, 5.31-woerter, 5.44, 5.52, 5.53).
- Nähte gegen `film.mp4` gemessen: Vor dem ersten und nach dem letzten genannten Bild ist alles gleich (größter Unterschied 3 bis 4 von 255, das ist Kompression).
- Ganzes Stück 753,4 bis 1061 mit altem und neuem Code gerendert, fünf Bilder je Sekunde: außerhalb der Strecken byteweise gleich.
- `pruefen.mjs` über alle Strecken: in Ordnung. Einzige Meldung „WHO'S THERE? am Bildrand“ bei 925,50, steht genauso im Original (Schilder kommen bei der Rückfahrt von oben herein). `pruefen.py` und `blitz.py`: nichts Neues.
- `aenderungen.diff` auf frischer Kopie mit `patch -p1` eingespielt: sauber, gleiche Dateien, gleiches Bild.
