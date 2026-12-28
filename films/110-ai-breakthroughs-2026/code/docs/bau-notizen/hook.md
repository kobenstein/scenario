# Hook-Agent, Notizen
Shell: cd /home/user/scenario/films/110-ai-breakthroughs-2026/code && export CLIP_FRAMES=/tmp/f110/v4/clipframes DISABLE_SYSTEM_FONTS_LOAD=1 CHUNKS=hook
Reihenfolge: coal, scan → files, star, clinic, parking, path, sheets/dinge → scenes/hook.mjs + lib/hook_parts.mjs → Prüfen
## Zeiten
H.01 0–7.62 (can't see it 5.80) · H.02 7.62–12.06 (scan 8.48, belly 8.97, yours 9.86, same 11.03) · H.03 –19.82 (crinkly 12.95, read 15.26, face 16.23, normal 18.69)
H.04 –25.76 (call home 22.54, good news 24.27) · H.05 –30.68 (scan 25.98, normal 27.68, put away 29.08, file 29.61, SCHLAG 30.2) · H.06 –37.12 (machine 31.16, this one 33.40, saw 34.42, still can't see 35.13)
H.07 –40.96 (doctor 37.52, just like you 39.53) · H.08 –44.44 (what else 41.28, missed 43.03) · H.09 –46.24 (book 44.83) · H.10 –50.36 (volcano 46.29, words still inside 48.59)
H.11 –57.17 (hiding 53.63, counted past 54.85, all your life 55.68) · H.12 –61.29 (scan 58.43, then you'll see it 59.69) · H.13 –66.12 (feet 63.01, thirty 64.25)
## Stand
- [x] lib/scan.mjs (scan, sheet, ovalPts, spotPts, spotAt, RATIO, SPOT, SHEET) angesehen groß/klein/Nahaufnahme
- [x] lib/coal.mjs (lump, lumpFoot, lumpPts, crumbs, windings, greek, ALPHABET) angesehen
- Test: cd /tmp/f110/bau/hook/test && node run.mjs X.mjs X.jpg (default export (ctx)=>…)
- Gelernt: halo/orb mit Radius > 560 px werden grob → grain:0 oder plate
- [x] lib/star.mjs · hook_parts.mjs: roof() H.01 angesehen (t=0, 2.6, 7.1), gut
- H.02 Plan: BIG (690,482,1180) → PAIR [(478,396,744),(1442,396,744)], du (1480,985,h250)→(960,893,h188); Scheibe gleitet rechts aus dem Bauch, kippt auf
- H.03 Leuchtkasten = Bildausschnitt von H.02 geschrumpft
- [x] H.02 lookAtScan() in hook_parts (pull/out/rise/land/said), Scheibe noch größer+heller machen, Label im PAIR rechts neben Oval
- clinic Plan: Kamera H.03 stage({x:-.25,h:1.2,d:.45,yh:430,f:700}); Liege X -.2...5, Höhe .75, Z 0..1.95; du Z 1.6; Ärztin Z .55 x≈430; Leuchtkasten Rückwand Z 3.4 Mitte x≈1395,y≈335 ~528x200
- faceSheet: NORMAL aus waagerechten Strichen (Scanlines der Schrift) die vorher Zeilen sind

- 11:55 clinic.mjs fertig (Papiernetz, calm, fromCouch, windowOn); 150-215 ms. Weiter mit files.mjs

- 12:40 files.mjs fertig (field, folder, heaven, placeOf); 150-230 ms. Weiter: parking, path, dinge, dann hook

- 13:05 parking.mjs fertig (34 ms, sehr stark). Weiter: path, dinge, dann hook_parts H.04-H.13 + scenes/hook.mjs

## Regie H.03 bis H.13 (Plan, 13:30)
- T1 7.15-8.35: ein Zug, Kamera durch den Stern; Stern-Oval 238 -> 1180, Umgebung wechselt bei w 600-850. lookAtScan bekommt `enter`.
- T2 11.5-12.65: Paar schrumpft auf den Lichtkasten (Faktor 3.48 um Kasten), Bild H.02 als Standbild (art).
- H.03: rustle auf crinkly 12.95; Kamera schiebt 15.2-18.6 auf 1.38 um (420,150); settle 18.1-18.72.
- T3 19.27-20.4: Blatt loest sich, waechst auf w 2350 (deckt alles, dahinter Tausch), legt sich als w 1852 bei (960,693) auf den Platz; Abendlicht laeuft als Kornfront darueber, Papier -> Asphalt.
- H.04: walker x 640->1000, calling ab 22.45, Spruenge 23.1 klein, 24.2, 24.95.
- T4 25.26-26.4: O (562,693) hebt sich, wird Oval, Abend -> Nacht, Scan geht an ("screen").
- H.05: dieselbe Welt wie Feld: Mappe = Spalte 0 Reihe 0, k 1087, yh ~104. Mappe waechst auf "normal" aus dem Boden; Oval sinkt 29.08; Deckel zu 30.2; Feld waechst als Welle ab 30.6.
- H.06: Zeile ab 31.16 vom Horizont, steht 33.6 ueber der Mappe, zieht Blatt heraus, 34.42 Gold von vorn auf Mantel. Du stehst hinter dem Blatt, Gesicht zu uns.
- T6 36.6-37.7: Blatt dreht sich um, Rand wird Rahmen. H.07: gleiche Welt, Kamera hinter dem Blatt.
- H.08: Kamera zurueck und hoch, ihr klein mit Ruecken zum Feld, 30 Lichter. H.09: Flug ueber eure Koepfe zur vordersten Mappe, kippt, Klumpen rollt.
- H.10: Klumpenruecken = Berg. Schnitt mit windings. H.11 Schafe von rechts nach links ueber Zaun, Primzahlen bleiben oben hinter dir. Mond wird Oval, Latten werden Platten. H.13 = Kameratauchgang in derselben Szene.
- Fund: canvas-Bibliothek schneidet Text falsch ab, wenn destination-out unter ctx.scale steht (path.mjs carve).
- 14:10 T1 (Tueren schliessen hinter Oval) + H.02 fertig und angesehen, sehr gut. scenes/hook.mjs angelegt. Helfer: /tmp/f110/bau/hook/snap.sh "7.1:8.4:12" out.jpg cols scale
- Jetzt: exam() H.03 + toTheClinic() in hook_parts, dann T3 Blatt -> Strasse, dann eigene Dateien lib/hook_files.mjs (H.05-H.09), lib/hook_night.mjs (H.10-H.13)
- 14:40 T2, T3 (Blatt -> Strasse mit Sonnenfront), H.03, H.04 fertig, angesehen: hervorragend. parking: calling 0..1, leaps mit [zeit, staerke].
- Lehre: Zusammensetzen mit destination-out + sh() geht schief (falsches Rechteck) -> Maske mit sh auf leeres Blatt, dann source-in + drawImage.
- Jetzt: lib/hook_files.mjs (H.05-H.09)
- 15:10 Archiv-Welt H.05-H.09 (Skizze test/ride1.mjs, sieht stark aus). Kameras VIEW: folder{0,1.286,2,180} land{0,2.6,5.2,300} tabs{.3,1.12,1.9,330} window{.95,1.45,.6,461} over{.95,3.4,6.5,250} find{3.24,1.1,-1.86,60}, f 1400, field from:0. files.mjs hat jetzt `rise(column,row)`.
  Oval schwebt (960,282,w560), im Ordner w462. Blatt Mitte 1.16 m hoch bei z .05, dreht 34 Grad zu dir; du bei x .95 z 1.05; Kollege x .70, du 1.20 in H.07. Zielmappe Spalte 3 Reihe 8.
  Zeit: window 416 ms -> Hintergrund als soft-Standbild; tabs 251 -> nach Landung Standbild; find 300 -> Standbild + eine Mappe.
- 13:25 T4, H.05, H.06, T6, H.07, H.08, H.09 fertig und angesehen: hervorragend. Dateien: lib/hook_archive.mjs (Welt), hook_files.mjs (T4-H.06), hook_behind.mjs (T6-H.09). Messen: node --expose-gc /tmp/f110/bau/hook/test/ms.mjs 25.3:46:42
- Lehre: source-in nur ohne translate/scale (resetTransform davor), sonst falsches Rechteck. Wiederholt gezeichnete Hilfsleinwand vorher freeze(). Volle Bilder kosten 3 ms, sh ueber die ganze Flaeche 35-80 ms, Person gross 77 ms.
- Jetzt: lib/hook_night.mjs H.10-H.13, dann Sprung CRACK in path.mjs feiner.
- 13:45 (nach Kontext-Schnitt) PLAN H.10-H.13, drei Dateien: lib/hook_volcano.mjs (T9=>10, H.10), lib/hook_meadow.mjs (T10=>11, H.11), lib/hook_path.mjs (T11=>12, H.12, T12=>13, H.13).
  H.10: Krater (1120,322), Stadt links unten, Fenster gehen auf "black" aus, auf "words still inside" rutscht die Flanke ab -> Ringe in Bergform, goldene Buchstaben von aussen nach innen, Kamera 1.42. T9: Klumpen richtet sich auf (-88 Grad), Umriss even/morph -> Berg, Goldsaeule wird Glutsaeule, Schildchen faellt ab.
  H.11: Bett links, du nach rechts, Schafe von rechts nach links ueber Zaun UND Bett, Primzahlen bleiben hinter dir (2,3 silbern, gold auf "hiding"), Kamera zurueck auf "past", Ulam-Spirale aus goldenen Schafen als Himmel ("all your life"). Zaun = 30 Latten, die in T11 zu den 30 Platten werden. Glut des Kraters -> Mond -> Oval.
  H.12: Kamera etwa {h:2.2,d:7.5,yh:520,f:1500}, Oval (960,300,w1000). H.13: Kamera {h:.45,d:.6,yh:330,f:1300}, Stiefel von hinten im Gegenlicht des Planeten, Riss, dann Schicht um Schicht.
- 14:20 H.10 + T9=>10 fertig (lib/hook_volcano.mjs), angesehen: spektakulaer. Rest: Ringkante glatter (Ecken).
- PLAN H.11-H.13 = EINE 3-D-Welt, eine Kamerafahrt A -> B -> C12 -> C13 (lib/hook_meadow.mjs, lib/hook_path.mjs). Bett steht genau dort, wo Platte 30 liegt (x -1.1..1.05, z .35..1.3, Kopf links), Zaun = 29 Latten auf der z-Achse dahinter, laeuft auf den Mond zu (Mond = Fluchtpunkt der z-Achse). Kamera A: stage({x:.45,h:1.5,d:4.2,yh:470,f:1500,rot:-.38,pivot:[0,.9]}), B: {x:-2,h:2.6,d:12.5,yh:560,rot:-.38}, C12 {x:0,h:2.2,d:7.5,yh:520,rot:0}. Schafe springen entlang -x bei z=2.9 (rechts vorn -> links hinten). Kleine Wolken am Himmel sind von Anfang an dunkle Schafe mit Primzahlen (Ulam-Spirale), werden auf "all your life" golden. T10: jede Ascheflocke wird so ein Woelkchen. T11: Latten kippen + Bett wird Platte 30, du stehst auf, drehst dich weg, Muetze faellt ins Gras. Mond (Azimut z-Achse) wird Oval.

## Endstand H.01 bis H.13 (zweiter Agent)
- H.12, H.11 => H.12: lib/hook_path.mjs, Kamera {x:0,h:1.9,d:8.5,yh:590,f:1500}. H.13, H.12 => H.13: lib/hook_ground.mjs, Kamera am Fuß {x:0,h:.75,d:.9,yh:-30,f:1900}. Nebel: lib/hook_mist.mjs, `mist(ctx, x, y, t, { k, a, layers })`, in H.01, H.05, H.12.
- Letztes Bild H.13: flacher Schnitt durch die Erde, SEAM = { y: 560, half: 13, x: 960 }, daraus macht 1.01 seine Fuge.
- Riss in path.mjs feiner. Ringrand in hook_volcano.mjs: `rounded()` und Punkte im Abstand FINE = 4.
- files.mjs: die einfache ferne Reihe blendet über die fertige (k 112 bis 128), sonst springt sie im Flug. Klappe und Vorderseite blenden bei `open` .004 bis .06.
- Lehre: Ein Übergang beginnt mit genau dem letzten Bild (gleiche Funktion, gleicher Umriss, gleiche Zeichenreihenfolge der Wolken) und endet mit genau dem ersten. Jeder echte Sprung kam aus einer zweiten, vereinfachten Fassung desselben Dings.
- Lehre: Stillstand kommt nicht von fehlenden Bewegungen, sondern von zu leisen. Unter .15 Unterschied zählt ein Bild als still; Glitzern, Nebel, Staub im Lampenlicht und atmende Lichthöfe reichen, wenn sie groß genug sind.
- Speicher: Spitze 1,94 GB je Prozess. Der Zwischenspeicher des Bausatzes wirft die ältesten Blätter selbst weg, von Hand muss nichts frei werden.
- Helfer in /tmp/f110/bau/hook: snap.sh (Bilder), test/seam.mjs (Naht), test/calm.py (Stillstand), test/ms.mjs (Zeit), test/peak.py (Speicher).

## Umbau nach Kritik 1
- Neu: `closer`, `sparks` (hook_parts), `clipboard` (clinic), `farRows`, `moonFloor`, `moonShadow` (hook_files), `person({ bow, aside })` mit `bowed` (hook_archive: vorbeugen, bis das Gesicht nah ist), `walkingUp` (hook_path), `bold` (star).
- Lehre: Der Name eines gemerkten Bilds muss alles nennen, was sich ändern kann. „looks too“ ohne Arm und Licht brachte bei 44,0 s den gehobenen Arm zurück, und je nach Renderstück sah es anders aus.
- Lehre: Statt leerem Schwarz den Ort als dunkle Umrisse stehen lassen und nur das Licht wandern lassen.
- Lehre: Ein gehobener Arm deckt den Kragen zu. Kragen und Stethoskop danach noch einmal zeichnen, die Manschette weich einblenden.
- Lehre: Ein großer Zoom auf eine teure Zeichnung (H.13) fährt auf ein einmal gemaltes Bild in doppelter Dichte.
