# Film 116 · AI Robots Just Had Their ChatGPT Moment · Bewegungsplan v1

Plan nach scenario-motion §9, motion-director-gates (Gate 2), REGELN §13–§14. Bildliste mit einem Bild pro Satz: `docs/shots.md`,
erzeugt von `tools/shots116.py` aus `docs/pictures.tsv` und `audio/timing.json`. Erklärgrafik **63,9 %** (Ziel 60–70 %).
Zeiten im Plan = heutiger Ton (Ersatz-Modus, C8 echt). Der Film liest jede Zeile über ihre **Anker-Phrase** (erste Wörter des Satzes)
bzw. Clip-Zeilen über den Slot aus `timing.json`, nie über Sekunden. Nach `audio/rerun.sh` mit echten Clips reicht ein neuer Render.

## Werkzeug (Abweichung vom Auftrag, begründet)

Der Auftrag nennt „Hyperframes + three.js, tools/render-fast.mjs“. Alle neueren Filme (#113, #115, #118, #123, #126) bauen in
**Canvas 2D mit `@napi-rs/canvas`** (engine.mjs + film.mjs + render.mjs, Pixel direkt in ffmpeg, parallel über Shards). #123 BAUBRIEF:
„Statt Hyperframes/three.js bauen wir in Canvas 2D, Stil und Regeln bleiben gleich.“ #116 folgt dieser gelebten Praxis: Engine- und
Render-Werkzeuge nach dem Muster von #118 (erlaubt, §9.2), Szenen, Motive und Kit neu für diesen Film. Kein 3D, kein Ray-Caster.

## Gelesene Skills

scenario-motion (Repo-Fassung mit §9), world-class-motion-design, fluid-motion-design, motion-director-gates (Repo-Fassung mit Gate 8b),
REGELN §13–§14, hook-bauplan, STIL-editorial-nacht, dataviz (für die Heldengrafik).

## Motiv-Abgleich mit den Parallelfilmen (Pflicht) · Nicht wiederholen

| Film | zentrale Motive dort | #116 macht es anders |
|---|---|---|
| #113 (Hafen) | Hafen und offenes Meer mit Goldscheibe, Ruderboot, goldener Pfad, STORY-Heft mit Streichungen, 5-Segment-Balken, Schuhkarton, Dienstags-Kachelwoche, Seekarte, Straße mit Bäckerei/Lieferwagen, Jahreslinie mit ?-Kasten, **zwei Geschwindigkeitslinien** (cyan Wochen vs. amber Vertrauen), Weltpunktkarte, Schlagzeilenwand, 45-Ziffer | kein Wasser, kein Boot, keine Karte, keine Kachelwoche (unsere Woche ist ein Arbeitsplatten-Band), keine Schlagzeilenwand. Die zwei Uhren sind keine abstrakten Linien, sondern **zwei Arbeitsplatten** (Schreibtisch und Küchenarbeitsplatte) mit Lichtleiste auf einer linearen Zeitachse (semantischer Zoom) |
| #118 (Checkliste) | goldenes Kästchenblatt als Monolith, Tintenhaken, **Stoppuhr** 5:00→0:00, zwei Drähte, Sprechblasen, vier Stühle, Hochsprunglatte, Abreißkalender, Maßband VOLL, Fahne, Fußabdruck, Dominos, Streudiagramm, Lichtring im Klinikflur, Schlüssel 8:47, Kreise ohne Zeiger | keine Uhrkreise, keine Stoppuhr, keine Haken, keine Sprechblasen (der erste Chat zeigt Textzeilen auf einem Bildschirm), kein Kalender (Monate als Lineal unter der Lichtleiste), keine Latte (die „höhere Messlatte“ = zwei Pegelstriche an einer Wand), keine Dominos |
| #123 (Insider) | hohe goldene Tür mit Ringscheibe, Karton, Papierstreifen aus Schlitz, Affe an der Leine, Testhalle mit Scheiben, **Planschubladen** → Endschienen, Goldkrug, Endlosläufer-Vertrag, Bremsseil, Güterzug, **Sanduhr**, Uhr aus Licht, Rennbahn, Waage, Zirkel, Parkbank, Weltpunktkarte | keine Tür, keine Sanduhr, keine Waage, kein Zug, keine Weltkarte (die Korrektur läuft über eine Reihe Lagerhallen-Dächer an einer Straße). Die **Küchenschublade** verlangt das Skript wörtlich; sie ist ein einzelnes klemmendes Alltagsding mit Handgriff-Trick, kein Archiv- oder Auswahlmöbel |
| #126 (Heimroboter, gleiches Thema) | 3D-schattierter weißer Humanoid mit **zwei runden Augen** im Bad, Puppenhaus-Querschnitte, Finger auf Knopf SATURDAY, Tür mit Lichtspalt, Blaupausen-Roboter, runder Spiegel, Stadtnacht mit Lichtbogen (Fernsteuerung), **VR-Brille + Handschuhe**, Zahnbürste, Roboter mit Tür in der Brust | flacher 2D-Grain-Roboter (creme/gold, Schürzenplatte, **ein** rundes Cyan-Licht), Küche statt Bad, Grundrisse von oben statt Puppenhaus-Schnitt, Fernsteuerung als **Leader-Arm** (kleiner Nachbau-Arm, den ein Mensch führt) und als Blick **hinter die Bühnenwand**, kein Lichtbogen, keine VR-Brille, keine Tür |

Eigene Verbote zusätzlich: Gehirn-Bilder (der Kopf der KI ist die Cyan-Scheibe), Platinen, Matrix-Code, Logos (BMW/Tesla/Roomba nur als
Wort in Einblendungen, Roboter generisch), Gesichter, Rot, Uhrziffernblätter, Leitern/Treppen, Weltkarte, Münzen, Preisschilder.

**Gate 9, ehrliche Ähnlichkeit:** Roboter + gelber Mantel teilen alle Kanalfilme (Kanal-DNA). Gegen #126 (gleiches Thema) schätze ich
15 % Bildähnlichkeit (Küche/Wohnung, Humanoid); gegen #113/#118/#123 unter 10 % (Arbeitsplatten-Achse mit semantischem Zoom als Diagrammtyp ist neu; Fassaden-Graph,
Arbeitsplatten-Uhren, Leader-Arm, Bühnenwand, Bibliothek der Bewegung kamen dort nicht vor).

## Leitgedanke

*Der Kopf kam zuerst. Die Hände sind als Nächstes.* Chatbots haben ihren Kopf vor ein paar Jahren bekommen, Roboter bekommen ihn jetzt.
Messbar an einer Zahl: der längsten Hausarbeit, die ein Roboter allein und an einem fremden Ort schafft. Gefühlsträger ist deine Hand
am klemmenden Schubfach: Der kleine Lupfer, der Extra-Ruck gehört noch dir.

## Durchgehender Faden (öffnet und schließt)

**Die klemmende Küchenschublade und der Handgriff-Trick.** H.03 der Roboter reißt sie auf (Ruck, Klemmen, Aufspringen) · 1.13 Cameo
(Wäsche in die Schublade) · 1.20 Werbepause 1: der Griff weicht zurück, ein Gang aus Jahren · 10.26–10.31 deine amberfarbene Hand:
Lupfer, Ruck, die Lade läuft; der Greifer wartet im Schatten und streckt sich am Ende zum Griff (Schlussbild vor dem Kanal-Aufruf).

## Leitbild (Thumbnail A), nur 4 Anker

Großer creme-goldener Roboter mit Schürzenplatte und einem runden Cyan-Licht kocht am Herd, Dampf; du winzig im gelben Mantel
schaust hinauf; warme Pendelleuchte = das eine Heldenlicht; Nachtfenster. Im Code gezeichnet (kein textfreies Plate vorhanden).
1. **H.01** erstes Bild (Bild 0 ist sofort das Thumbnail-Motiv). 2. **5.12** „that first chat, for bodies“ (Laptop-Glühen daneben).
3. **10.22** „Some year, a robot will … make that cup of coffee“. 4. **Endbild** (Küchenfenster von außen, ruhig, 15 s).
Dazwischen erscheint der Roboter klein in Grafiken oder in fremden Küchen, nie als Leitbild-Wiederholung.

## Heldengrafik: die zwei Uhren = zwei Arbeitsplatten mit Lichtleiste

Keine Zifferblätter. Eine **Arbeitsplatte im Seitenriss** ist die Zeitachse: unter der Kante eine Lichtleiste, Skala **linear in
Sekunden mit semantischem Zoom**: der sichtbare Ausschnitt (0–60 s, 0–8 min, 0–1 h) fährt mit der Kamera, die Teilstriche wechseln ihre
Schrittweite (10 SEC, 1 MIN, 5 MIN, 10 MIN …) und die Etiketten behalten immer ihre Größe. So bleibt „zehnmal länger" auch optisch
zehnmal länger (eine Log-Skala würde den Sprung kleinrechnen; Korrektur nach der Kit-Probe). Die Leiste leuchtet bis zum Wert; der Wert sitzt als Punkt mit Etikett darüber.
Uhr 1 (Roboter) = Küchenarbeitsplatte (Herd, Spüle am linken Ende). Uhr 2 (Chatbots) = Schreibtisch (Bildschirm, Tastatur links).

| Wert | Etikett im Bild | Quelle (Einblendung) |
|---|---|---|
| π0.5, Apr 2025: ≈ 8 s | 2025 · ≈ 8 SEC | PHYSICAL INTELLIGENCE · π1 BLOG "PHYSICAL TASK HORIZON" · 2026 |
| π0.7, Apr 2026: 39 s | APR 2026 · ≈ 40 SEC | dto. |
| π1, Dez 2026: knapp 7 min (≈ 413 s) | π1 · DEC 2026 · ≈ 7 MIN | dto. |
| 39 s → 413 s = 10,6× in 8 Monaten | ×10 · 8 MONTHS | dto. |
| GPT-3.5 zum ChatGPT-Start 30.11.2022: ≈ 36 s (50 %) | CHATGPT LAUNCH · 30 NOV 2022 · ≈ 36 SEC | METR · TIME HORIZONS · 2025 |

Aufbau über den Film: H.29 leere Achse → 1.04 die Regel (Tabletts, Halbstrich) → 1.05–1.11 drei Roboterwerte (Wow S1: die Leiste rast
aus dem Bild, die Kamera zieht nach) → 1.17–1.19 Spülmaschine, Teaser der zweiten Platte → **4.14–4.22 beide Platten** übereinander,
40 s rastet genau unter 36 s ein, senkrechte Linie THE DAY CHATGPT ARRIVED (Wow S3) → 7.05–7.07 Überraschungsfunken entlang der Leiste →
10.04, 10.11–10.20 „watch one number“, deine eigene Problem-Spanne auf derselben Achse. Diagramm-Regeln (dataviz): eine Achse, direkte
Etiketten statt Legende, Cyan = Maschine, Amber = du, Creme = Achse/Schrift, keine Gitterlinien außer den fünf Marken.

## Bewegungs-DNA

| | |
|---|---|
| Tempo | ein Bild pro Satz; lange Sätze bekommen 2–3 Beats auf ihre Wörter (H.03 yank / pans / cooks; 2.05; 4.03; 6.11; 9.14) |
| Easing | Kamera quart in-out, Landungen expo-out, Überschwingen nur bei Ruck (Schublade), Stempel (NEVER.) und Einrasten (40 s unter 36 s) |
| Physik | Metall des Roboters schwer und gedämpft (Gelenke federn kurz nach), Hände weich und schnell, Licht (Cyan) gewichtslos, Papier mit Falz |
| Signatur-Geste | die Lichtleiste: läuft immer von links an, Kopf hell, Schweif ruhig, Ankunft mit kleinem Puls. Sie ist der Taktgeber |
| Übergänge | ein anderes Element aus Bild A wird jedes Mal zur Form in Bild B (Übergangskarte unten). Harte Schnitte nur an den 5 Werbepausen und bei Clips |
| Kamera | globaler Atem hört nie auf (cameraFloat), pro Satz eine Bewegung (heran, Atemhalt, Rückzug); maximal zwei Dinge bewegen sich deutlich gleichzeitig |
| Druckbild | Editorial-Grain (Korn ≤ Alpha .06-Äquivalent, Vignette), flache Formen, harte Schattenkante, ein Heldenlicht pro Bild |
| Schrift | Instrument Serif für Zahlen/Titel (≥ 64 px), Inter Caps .32em für Etiketten (≥ 28 px) und Quellen (≥ 22 px); nichts unter y 860 |

## Farben, Licht, Figuren

Nacht #080b27/#0b0f2a → Violett #3b2f6e (Welt) · Amber #ffb35c/Gold (Mensch, deine Hand, Lampenlicht, Überraschungsfunken) · Cyan
#8fe6ff (Maschine: Scheibe = „mind“, Lichtleiste, Robo-Auge, Gelenkringe) · Creme #f3efe2 (Roboterkörper, Achse, Schrift) · gelber
Mantel #f2b632 nur für „du“ (gesichtslos, Kapuze). Andere Menschen schlichte Silhouetten ohne Gelb. Kein Rot. Station 4 wird gegen Ende
morgendlich (Lagerhallen bei Dämmerung), das Ende kehrt in die warme Küchennacht zurück.

## Stationen (4 Bau-Abschnitte) und der eine Wow je Station

| Station | Levels | Zeit (heute) | Sets | Wow |
|---|---|---|---|---|
| S1 | Hook + 1 | 0–193 s | Küche, Schublade, Plan, Fassaden-Graph, Kaffee-Test, Leader-Arm, Scheiben, Achse | 1.07: die Lichtleiste rast auf 7 min, die Kamera zieht nach |
| S2 | 2 + 3 | 193–402 s | Körper, Bibliothek der Bewegung, Fabrik, Bühne/Bühnenwand, Brooks-Bank, BMW | 3.10: die Kamera fährt hinter die Bühnenwand, die Bediener erscheinen |
| S3 | 4 + 5 + 6 | 402–679 s | Hinweiskarten, Auslieferung, Schwungrad, ein Kopf viele Körper, **zwei Platten**, Ring, erster Chat, Fälle der Skeptiker | 4.21: 40 s rastet unter 36 s ein, THE DAY CHATGPT ARRIVED |
| S4 | 7–10 + Ende | 679–1050 s | Vertrauen, Funken, drei Arbeitsorte, Woche, zwei Köche, Rangfolge, Lehre, SCENARIO-Lagerhalle, Prüffragen, Schublade | 9.14: die Korrektur läuft als Puls von Dach zu Dach |

## Beat-Sheets (Bildfluss je Level; alle 286 Zeilen mit „zeigt wörtlich“ in shots.md)

- **Hook (0,7–106 s)** · Leitbild → Arbeitsplatte → Schublade (Ruck) → Küchenplan von oben (kennt jeden Schrank) → sieben Lampenpfützen
  entlang der Kante, die Hausarbeit frisst sie, der Roboter gibt sie zurück → Küche auf Stelzen aus deinen Werkzeugen → drei Arbeitsorte → Hände gegen
  Greifer → Fassaden-Graph „nothing, nothing, everywhere“ → 2007, die Tasse (Wozniak) → Grundriss mit Weg zur Tasse → NEVER. → fremde
  Küche, Rezeptkarte, seltsame Zutaten → leerer Leader-Arm → ungeschnittene Zeitleiste → Teller → **C1** → Tasse → Roboterauge sieht
  Menschen Kaffee machen → Sichtlinien zerfallen → Vormachen/Nachmachen → BODY/MIND kippt → Körper kann es → Scheibe führt die Finger →
  fremder Raum, die Fäden erschlaffen → zwei Scheiben 2022/2026 → leere Achse → dein Werkzeugkasten auf der Achse.
  Neues Bild alle 2–3 s in Minute 1 (Hook-Bauplan), keine ruhige Einstellung vor 60 s.
- **L1 (108–193 s)** · π1-Scheibe in der Brust → Leader-Arm, Uhr läuft → Bediener tritt weg → Tabletts mit Halbstrich → 8 s / 40 s /
  7 min (Wow) → eine Bewegung / Kette kleiner Entscheidungen → ×10 → Monatslineal → erwartete vs. echte Linie (Levine) → Einkauf,
  Wäsche → Übungsraum → nie in diesem Haus → Orange fällt → 7 min wirkt klein → Spülmaschine → zweite Platte als Teaser → Griff weicht
  zurück (Werbepause 1).
- **L2 (195–271 s)** · Körper kann es ungefragt: Gleichgewicht, nasses Glas, reißende Tüte → Kleinkind, Löffel-Bögen als Datenplot →
  leerer Hochstuhl → Bücherturm vs. nichts → Bibliothek → 100.000 Jahre vs. Ackerbau 11.700 Jahre → Bibliothek der Bewegung ist leer,
  nur Bewegungsspuren (Socke, Tomate, Glas) → Pathak → **C3** → leeres Notizbuch → Fäden im Körper → jede Küche ein erster Tag.
- **L3 (273–402 s)** · Fabrikarm wiederholt → Auto eine Handbreit verschoben, schweißt Luft → Videos → Naht am Rahmen → Party-Bühne
  (Tesla-Einblendung) → **hinter die Wand (Wow)** → BODY / MIND · BORROWED → Brooks' Bank → Fernsteuerung im Wohnzimmer → **C13** →
  2036-Wette (Hände) → Spielzeug → deine Hände sicher? → Stempelkarte IN → BMW: Schichten, 90.000+ Teile → kein Fest, kein Publikum →
  gleiche Tage als Kartenstapel → Beispiele → viele Küchen-Grundrisse → Fassaden-Graph mit Punkt (Werbepause 2).
- **L4 (404–519 s)** · zwei Hinweiskarten → Auslieferung alle ≈ 10 min, > 5× → Körper ohne Kopf → Erfahrung steigt auf → Schwungrad →
  ein Kopf, viele Körper (Levine, Pathak) → Schleifen drehen → **zwei Platten (Wow)** → Ring der Superintelligenz, Hände am Horizont,
  Kanal-Aufruf → Zeichentisch (Kurs-Aufruf).
- **L5 (520–567 s)** · dein erster Chat am Küchentisch (lachen, mulmig, erfundene Zeile, Knoten) → Fassade: Mails, Code, Hausaufgaben →
  Leitbild 2 → Labor-Fassade → Kurve wird Arbeitsplatte → schlechter Satz vs. Teller zerbricht → drei Steine im Weg (Werbepause 3).
- **L6 (569–678 s)** · Hype-Scheinwerfer → drei Karten RELIABILITY / SPEED / WEIGHT, je mit Unterbildern (einmal im Video vs. jeden
  Tag mit Kind und Hund, Testbecher kippen, zwei Pegel, Toast; Socke 4–10× langsamer, Montagmorgen; Kippen, 3-m-Kreis im kleinen
  Grundriss) → Regal mit Karton → **C5** → Teller als TEST → Schwierigkeitsreihe → Kochen kommt zuletzt → Couch ohne Roboter →
  2036 → zwei Pfeile, gleiche Richtung → NEVER bricht.
- **L7 LÖSUNG (680–728 s)** · TIMING vs. DIRECTION → drei Arbeitsorte → Funken pro Arbeitstag → Funken entlang der Lichtleiste →
  Kaffeetheke, Baustelle, Werkstatt (je ein Funke) → deine Woche als Band, Wiederholung glimmt cyan, Funken amber (Werbepause 4).
- **L8 (730–852 s)** · zwei Köche, zwei Spalten → BMW klein → Roboterarm übernimmt den Grill → Rangfolge kippt → Bediener vs.
  Reinigungskraft → „Lern ein Handwerk“ (Eltern, Lehrer, du) → Balken hält → fehlender Keil SOFTWARE schiebt sich ein → der vererbte Werkzeugkasten bekommt
  ein neues Fach mit Nachbau-Arm → geh ans
  unordentliche Ende deines Bands → vormachen → Werkstatt: Rad wechseln vs. Klappern suchen → Jahre verschwimmen → **C8 (echt)** →
  flache Strecke als Falle → Pannen → du schaust weg → die Linie knickt hoch zur Hallen-Dachlinie.
- **L9 SCENARIO (853–916 s)** · SCENARIO · 2030s → Halle im Dämmerlicht, Roboter in Gängen, Geister der alten Arbeit → Frau am
  Bildschirm, früher selbst im Gang → Mann repariert Greifer, früher Stapler → 2:00 zerrissener Karton → sie führt einmal per Nachbau-Arm
  → **Puls von Dach zu Dach (Wow)** → kein Memo, keine Schulung → ein Kopf über allen Dächern → zwei Menschen in der Halle → du auf dem
  Hügel (Werbepause 5).
- **L10 (917–1050 s)** · Couch und Lichtleiste → Tanzvideos weg, Vorhang zeigt Bediener → eine Zahl → drei Prüffragen (eine Einstellung?
  fremder Ort? lenkt jemand?) → Minuten → Stunden = Schicht → deine Problem-Spanne → kurz vor Mittag / ganze Woche → Leitbild 3 Kaffee →
  NEVER bricht endgültig → **Schublade, deine Hand** → Scheibe → Greifer streckt sich → Fenster unter vielen Küchenfenstern → Endbild.

## Übergangskarte (tragende Verwandlungen; jedes Mal ein anderes Element)

| von → nach | Träger (Element aus A wird Form in B) |
|---|---|
| Küche → Schublade | die Roboterhand auf der Kante gleitet zum Griff, Kamera fährt in die Griffleiste |
| Schublade → Plan | die offene Lade kippt in die Draufsicht und wird das Rechteck im Grundriss |
| Plan → Abende | die Pendelleuchte im Grundriss (Kreis von oben) wird die erste der sieben Lampenpfützen |
| Abende → Stelzen | die sieben Lampenpfützen sammeln sich zur Lampe der kleinen Küche |
| Stelzen → Arbeitsorte | Helm, Becher, Schlüssel fliegen aus dem Stapel und öffnen je ein Panel |
| Arbeitsorte → Hände | die Hand im Werkstatt-Panel wächst zu deinen zwei Händen |
| Hände → Fassade | die Lücke zwischen Hand und Greifer wird die Grundlinie der Fassade |
| Fassade → 2007 | der Kniepunkt der Kurve wird der Spot auf der Tasse (Iris) |
| Grundriss → NEVER. | das Blatt des Grundrisses wird das Papier der Zitatkarte (Stempel) |
| NEVER. → fremde Küche | die Karte wird die Rezeptkarte, die über die fremde Arbeitsplatte rutscht |
| Rig → Zeitleiste | das schlaffe Kabel strafft sich zur ungeschnittenen Zeitleiste |
| Zeitleiste → Teller | die Leiste wird die Tischkante, auf der der Teller landet |
| Tasse → Roboterauge | der Tassenrand wird das runde Auge (Iris) |
| Vormachen → BODY/MIND | der Roboterarm zerfällt in Körper-Sockel und Scheibe |
| BODY/MIND → zwei Scheiben | die Scheibe teilt sich |
| zwei Scheiben → Achse | die Sockelkante des Roboters wird die Arbeitsplatten-Kante |
| Achse → π1 (Levelwechsel) | die Lichtleiste rollt sich zur Brustscheibe π1 ein |
| Rig → Tabletts | das gefaltete Handtuch wird das zweite Tablett |
| Tabletts → Achse | die Tablett-Reihe schiebt sich zur Kante zusammen |
| Achse → fremde Küche | die Leiste wird das Unterschranklicht der fremden Küche |
| Küche → Übungsraum | ein Regalbrett wischt quer (slide) und wird Laborregal |
| Übungsraum → Orange | Kamera fährt in die Küche des Grundrisses (portal) |
| Orange → Achse | die rollende Orange wird der Punkt auf der Achse |
| Achse → Griff | die Achse fluchtet zum Gang der Jahre, an dessen Ende der Griff |
| Körper → Kleinkind | die fallenden Einkäufe werden die Bauklötze |
| Hochstuhl → Bücher | der Kopf des Roboters wird die Scheibe über dem leeren Boden |
| Notizbuch → fremde Küche | die leere Seite wird die dunkle Schranktür |
| Küche → Fabrik (Levelwechsel) | die Arbeitsplatte wird das Förderband (slide) |
| Funken → Video | der Schweißfunke in der Luft wird das Play-Dreieck |
| Bühnen-Diagramm → Brooks | die Bühnenwand kippt zur Zeitachse der Werkbank |
| Greifer → Spielzeug | der fummelnde Greifer wird der Aufziehschlüssel |
| Spielzeug → Hände | der Aufziehschlüssel wird der Schraubenschlüssel |
| Hände → BMW | der Schlüssel schlägt den Stempel der Stempelkarte |
| Tagekarten → Beispiele | eine Karte im Stapel ist anders: der zerknüllte Karton |
| Grundrisse → Fassade | die blätternden Küchen-Grundrisse werden Fenster |
| Karte 1 → Auslieferung | die Karte klappt auf zum Fabrikausgang (portal) |
| Schwungrad → ein Kopf | die zentrale Scheibe bleibt, die Körper wechseln |
| Karte 2 → Platten | Karte 2 klappt auf zum Schreibtisch (portal) |
| Platten → Ring | die Plattenlinie wird der Horizont, der Ring steigt |
| Ring → Zeichentisch | der Ring wird ein Skizzenkreis auf Papier |
| Notiz → erster Chat (Levelwechsel) | die angepinnte Notiz wird der Laptop-Bildschirm |
| Chat → Fassade | dein Fenster ist eines von vielen (pull) |
| Fassade → Leitbild 2 | Kamera fährt in ein Fenster (portal) |
| Kurve → Arbeitsplatte | die Kurve biegt sich zur Kante |
| Scherben → Steine | drei Scherben werden drei Steine im Weg |
| Scheinwerfer → Karten | drei Lichtkegel landen als drei Karten |
| Karten → Regal | die drei Karten werden der Karton im Regal |
| Couch → 2036 | der Lampenschirm wird die Jahresmarke |
| NEVER-Scherben → Vertrauen | die Bruchstücke ordnen sich zur Zeitachse |
| Arbeitsorte → Funken | die drei Karten reihen sich zum Arbeitstag-Band |
| Werkstatt → Woche | der Zeitstreifen der Werkstatt wird das Wochenband |
| Köche → Rangfolge | die zwei Spalten werden die Rangsäule |
| Balken → Keil | der Dachbalken wird der fehlende Keil |
| Keil → Band | die volle Scheibe rollt aus zum Arbeitsband |
| Kurve → Lagerhalle | die hochgeknickte Linie wird die Dachlinie |
| Prüffragen → Achse | der Bildschirm-Rahmen wird die Lichtleiste |
| Achse → Leitbild 3 | die Leiste wird das Unterschranklicht der Kaffee-Küche |
| Tasse → Schublade | die Tasse wird zum Griff deiner Schublade (Kamera senkt sich) |
| Schublade → Fenster | Rückzug durchs Küchenfenster nach draußen |

## Werbepausen (harter Schnitt genau an `T.MR(i)`, mit Formreim)

| MR | Zeit heute | letztes Bild → erstes Bild |
|---|---|---|
| 1 | 193,47 | waagrechter Schubladengriff → waagrechter Tütenrand in deinen Händen |
| 2 | 402,03 | zwei hängende Gewichte → zwei Hinweiskarten auf dem Tisch |
| 3 | 567,77 | drei Steine → drei Scheinwerfer |
| 4 | 728,66 | Wochenband → Grillplatte der zwei Köche |
| 5 | 915,82 | Hügel-Horizont → Rückenlehne der Couch |

## Clips und Zitatkarten (ein Mechanismus für beide Zustände)

`scenes/clips116.mjs` liest `timing.json` (slots) und `audio/clips_cfg.json` / `clips.json`. Slot `kind: 'clip'` mit Datei →
Vollbild-Footage (Frames aus `clips/<id>.mp4`, in/out aus dem Slot), Bauchbinde oberhalb y 850 (Name · Rolle · Quelle · ORIGINAL FOOTAGE).
Slot `kind: 'ersatz'` → der Lead-Satz behält sein eigenes Bild, die Zitatkarte (Instrument Serif, Sprecher, Quelle) beginnt beim ersten
Zitatwort (`align[0]` aus clips_cfg). Heute echt: C8. C1, C3, C13, C5 zeigen bis zum Tausch die Zitatkarte. Ein- und Ausstieg der Clips
sind harte Schnitte (erlaubt).

## Quelleneinblendungen (faktencheck-v7 Liste e, alle 17)

| # | Einblendung | Zeile |
|---|---|---|
| 1 | STEVE WOZNIAK · APPLE CO-FOUNDER · 2007 (+ Zitatkarte nur seine Worte) | H.10–H.12, H.19 |
| 2 | PHYSICAL INTELLIGENCE · π1 FILM · 2026 · ORIGINAL FOOTAGE | C1 |
| 3 | PHYSICAL INTELLIGENCE · π1 BLOG "PHYSICAL TASK HORIZON" · 2026 | 1.05–1.11, 4.18–4.22 |
| 4 | SERGEY LEVINE · CO-FOUNDER, PHYSICAL INTELLIGENCE; PROFESSOR, UC BERKELEY · 2026 | 1.12, 4.09 |
| 5 | KEN GOLDBERG · ROBOTICIST, UC BERKELEY · 2025 | 2.11–2.12 |
| 6 | DEEPAK PATHAK · CO-FOUNDER & CEO, SKILD AI · 2026 · ORIGINAL FOOTAGE | 2.17 (Name), C3, 4.11 |
| 7 | TESLA "WE, ROBOT" EVENT · OCT 2024 · ROBOTS STEERED REMOTELY | 3.09–3.10 |
| 8 | RODNEY BROOKS · CO-FOUNDER, iROBOT; CO-FOUNDER & CTO, ROBUST.AI · 2026 · ORIGINAL FOOTAGE | 3.14, C13, 6.01 |
| 9 | RODNEY BROOKS · PREDICTIONS SCORECARD · 2026 | 3.19, 6.28 |
| 10 | FIGURE AI (COMPANY FIGURES) · BMW PLANT SPARTANBURG · 2025 | 3.23–3.24 |
| 11 | IDC (VIA ROBOTICS & AUTOMATION NEWS) · HUMANOID SHIPMENTS JAN–JUN 2026 | 4.03–4.04 |
| 12 | METR · TIME HORIZONS · 2025 (CHATGPT LAUNCH 30 NOV 2022) | 4.15–4.17 |
| 13 | BENJIE HOLSON · CREATOR OF THE "HUMANOID OLYMPICS", GENERAL ROBOTS · 2026 | 6.11–6.13 |
| 14 | RODNEY BROOKS · ESSAY "WHY TODAY'S HUMANOIDS WON'T LEARN DEXTERITY" · 2025 | 6.17–6.19 |
| 15 | CAROLINA PARADA · VP & HEAD OF ROBOTICS, GOOGLE DEEPMIND · 2026 · ORIGINAL FOOTAGE | 6.22, C5 |
| 16 | SERGEY LEVINE · CO-FOUNDER, PHYSICAL INTELLIGENCE · 2026 · ORIGINAL FOOTAGE | 8.27, C8 |
| 17 | SCENARIO · 2030s | 9.01–9.20 (ganzes Szenario) |

Genauigkeit: nie „ein Roboter“ bei BMW (mehrere Silhouetten), „stranger's house“ nie in Anführungszeichen, Stand-2025-Werte mit 2025.

## Erklärgrafik-Anteil (REGELN §13, gewichtet pro Sekunde, heutiger Ton)

E 535 s · M 264 s · S 170 s (inkl. Endbild) · W 46 s · C 35 s (mit C8 als echtem Clip) → **63,5 %**. Je Level: Hook 67 · L1 78 · L2 61 · L3 72 · L4 80 · L5 56 ·
L6 73 · L7 83 · L8 70 · L9 21 (Szenario-Welt) · L10 55. Szenen tragen Gefühl (Leitbild, Hände, Schublade, Szenario), Grafiken das Verständnis.

## Timing-Architektur (nach rerun.sh nur neu rendern)

- `data/rows.json` enthält nur Anker (erste fünf Wörter je Satz) und Clip-IDs. `film.mjs` sucht sie beim Start der Reihe nach in den
  Wörtern der aktuellen `timing.json` (Zaun = vorige Zeile), Clip-Zeilen kommen aus `slots`. Fehlt ein Anker (z. B. Zitatsätze im
  Clip-Modus), fällt die Zeile auf den Slot zurück und eine Warnung erscheint.
- Werbepausen über `T.MR(i)`, Endbild über `end_screen.start`, Beats innerhalb einer Zeile über `s.w('phrase')`. Keine Sekunde im Code.
- Ablauf nach neuen Clips: Clip-Dateien nach `film-116-roboter/clips/`, `in`/`out` in `clips_cfg.json` → `bash audio/rerun.sh` →
  `bash audio/deliver.sh` (neue timing.json, mix.m4a, subtitles.ass ins Projekt) → neue `timing.json` nach `code/audio/` →
  `bash tools/clipframes.sh` (Einzelbilder der echten Clips) → `JOBS=4 tools/master.sh /tmp/f116v/f116-v2.mp4` (rendert alle Shards mit
  eingebrannten Untertiteln, VBV 3,2 Mbit/s, muxt mix.m4a) → nach `render/` kopieren. Kein Code ändern, `shots116.py` nicht neu laufen lassen.

## Ton-Akzente und Ruhe

Schimmer am Hook-Ende (H.30 → 1.01), Glasklang „first day on the job“ (2.21), Hebel „One correction, everywhere“ (9.17), fünf weiche
Booms nach den Werbepausen-Fragen. Bildakzente sitzen auf diesen Tönen; nach jedem Akzent ≥ 0,8 s Ruhe; höchstens zwei harte
Akzente pro 30 s. Musikwechsel M1–M4 fallen auf Levelwechsel (sound_plan.json).

## Regeln, die aus der Plan-Kritik kommen (verbindlich für den Bau)

- **Eine Bodenlinie je Level:** in den Erklär-Levels steht alles auf derselben Arbeitsplattenkante (y ≈ 700). Die Kamera reist seitlich
  oder hebt sich von Grafik zu Grafik, statt Folien zu wechseln (REGELN §13 durchgehende Welt).
- **Hook-Regel:** jede Hook-Zeile über 3,5 s bekommt zwei Bildbeats auf ihre Wörter (H.01 Leitbild → Pfanne mit Dampf; H.08 Hände →
  „the way ChatGPT did“ die Lücke glimmt als künftige Grundlinie; H.13 hereingerollt → Rezeptkarte).
- **Einblendungen** oben links (x 96, y 96), Inter Caps 24 px, Creme 85 %, ruhig ein- und ausgeschoben (≥ 3 s stehen). Bauchbinden der
  Clips unten links, Unterkante über y 850. Nichts Lesbares unter y 860.
- **Gegenstände nur in Palette:** Tomate, Orange, Chili in warmen Amber-Tönen, Lauch/Glas in Creme oder Cyan-Grau, kein Rot.
- **Endbild-Freiflächen:** die letzten 15 s halten Mitte links und rechts ruhig und dunkel (Endscreen-Kacheln), Bewegung nur im Dampf,
  im Fenster und im Atem der Kamera.
- **Fenster sparsam:** Fenster tragen nur den Fassaden-Graph und die zwei Küchen-Rahmungen; die Abende sind Lampenpfützen, keine Fenster.

## Pflicht-Kritik am Plan (scenario-motion §9.5, Raster aus KRITIKBRIEF)

Ein Bau-Agent, keine getrennte Kritiker-Instanz (siehe Abweichungen); Kritik mit frischem Blick gegen Skills, REGELN §13 und Skript.
Volltext in `docs/motion-kritik.md`.

**Runde 1 · Note 7,6** (Bild = Satz 8 · Bewegung/Kamera 7 · Übergänge 8 · Abwechslung 7 · Handwerk/Lesbarkeit 8). Schwächste fünf:
H.05 (sieben Fenster zu nah an Fassade und Küchenfenstern → Lampenpfützen), 5.06 (alter Computer ohne Aussage → blinkender Cursor gegen
fließende Antwort), 8.21 („new ending“ als Balken-Endstück zu abstrakt → vererbter Werkzeugkasten bekommt ein Fach mit Nachbau-Arm),
8.29 („trap“ nicht lesbar → du gehst entspannt die flache Strecke, das Knie liegt halb verborgen vor dir), 3.14 (Jahrzehnt-Etiketten
ohne Beleg → generische Werkbank ohne Jahreszahlen). Pflicht: eine Bodenlinie je Level, Hook-Regel zwei Beats, Einblendungsorte,
Palette für Gegenstände, Endbild-Freiflächen.

**Runde 2 · Note 8,2** (8 · 8 · 8 · 8 · 9) nach den Korrekturen oben. Plan frei zum Bau.

## Abweichungen

- Canvas 2D statt Hyperframes/three.js (siehe Werkzeug).
- Modell: dieser Bau lief auf Opus 5.5; REGELN §13.16 nennt Opus 5.6 für Bau-Agenten.
- §9.3/9.5: ein einzelner Bau-Agent (dieser Lauf kann keine Unteragenten starten). Die Motion-Kritik je Station mache ich selbst mit
  frischem Blick auf Kontaktbögen; eine unabhängige Kritiker-Runde vor der Veröffentlichung wird empfohlen.


## Bau-Nachtrag (nach dem Bau, 24.12.2026)

- **Übergänge wie gebaut (108):** Portal 33 · Naht 19 · Zug zurück 16 · Iris 13 · eigene Träger (fn) 8 · Wischblende 4 (nur der Schwenk durch
  die Halle 9.02→9.12 und die Stempelkarte 3.22) · harter Schnitt 15 = 5 Werbepausen + Ein/Aus der 5 Clip-Plätze (0,86 je Minute).
  Neu im Bau: **Naht** (`seam`, lib/render_tools.mjs): eine waagrechte Linie aus A (Thekenkante, Bodenlinie, Zeitleiste) reißt auf, B liegt
  dahinter, seine eigene Linie sitzt am Ende an derselben Stelle. Die drei Karten-Rückkehren (6.10, 6.16, 6.20) sind **Zug zurück in die Karte**,
  die Gegenrichtung der Portale in die Karten.
- **Clip-Plätze:** echte Clips haben keinen Sprechersatz; `tools/shots116.py` legt für jeden Slot der Art `clip` eine eigene Zeile an (C8 lief
  vorher nicht). Nach dem Einsetzen weiterer echter Clips `shots116.py` **nicht** neu laufen lassen (es prüft Sätze = Zeilen); rows.json bleibt
  gültig, weil Zeilen über Anker und Clip-Zeilen über Slots aufgelöst werden.
- **Schriftgrößen:** alle Caps-Etiketten ≥ 26 px (31 Stellen angehoben), Quellen 22–24 px, Zahlen 64–130 px.
- **Stationskritik:** S1 8,1 · S2 8,0 · S3 8,1 · S4 8,0 (je Runde 2), Volltext in `docs/motion-kritik.md`.
