# Film 116 · AI Robots Just Had Their ChatGPT Moment · Bewegungsplan

Bildliste mit allen 287 Sätzen: [`shots.md`](shots.md), erzeugt aus [`pictures.tsv`](pictures.tsv). Hier steht, was die Bilder zusammenhält.

## Leitgedanke
*The mind arrived first. The hands are next.* Der Körper war nie das Problem, der Kopf war es. Jetzt bekommen Roboter ihren Kopf, und eine einzige Zahl zeigt, wie schnell: die längste Aufgabe, die einer allein schafft.

## Welt
Deine Küche und ein gedeckter Tisch. Alltagsdinge sind riesig, du bist klein. Alles, was der Film erklärt, passiert mit Dingen, die in jeder Küche liegen: Schublade, Pfanne, Teller, Ei, Tasse, Toast, Socke. Kein Labor-Cockpit, keine Schaltkreise, keine Datenströme.

## Leitbild: der riesige Roboter an deinem Herd
Thumbnail A. Im Profil, Blick nach rechts zum Herd, schwerer creme-goldener Körper, dunkle Gelenke, dunkle Schürze, runde Ohrscheibe, goldenes Auge, Pfanne. Das Licht kommt nur von der Flamme. Du winzig in Gelb links zu seinen Füßen. **Die Ohrscheibe ist sein Kopf (the mind): Sie leuchtet Cyan, sobald er denkt. Die Hände bleiben dunkel bis fast zum Schluss.**

Er kommt an vier Stellen vor, jedes Mal weiter erzählt:

| Stelle | Zeile | Zustand |
|---|---|---|
| Hook | H.01, H.02 | erstes Bild: Flamme springt an, das Auge geht auf. Ohrscheibe und Hände dunkel |
| | H.25 | nur Kopf und Arm: ein schwaches Cyan läuft von der Scheibe bis in die Finger |
| | H.28 | sein Kopf ganz nah (Thumbnail C), die Ohrscheibe zündet, der Blick fällt als Strahl auf dich |
| Der Trick | 3.28 | dieselbe Haltung in der Fabrik: Blech statt Pfanne, Schweißfunken statt Flamme |
| Das erste Gespräch | 5.12 | er dreht den Kopf zu deinem Tisch, der Umriss der Sprechblase liegt um ihn |
| Schluss | 10.22 | er geht durch die fremde Wohnung und gießt den Kaffee ein |
| | 10.30, 10.31 | Auge und Scheibe strahlen, dann läuft das Cyan die Arme hinunter, beide Hände werden hell und öffnen sich |

In 1.01 fahren wir nur durch die Ohrscheibe, der Roboter selbst ist dort nicht zu sehen.

Abstand zum Riesenroboter aus #126: Dort ist er eine Lichtform draußen vor der Haustür mit Bernstein im Brustkorb. Hier ist er ein schwerer Körper, immer in der Küche oder bei der Arbeit, ohne Licht in der Brust, und seine Hände fächern sich nie auf.

## Zweites Hauptbild: der Tisch, der länger wird
Ein gedeckter Tisch ist die Zeit, die ein Roboter allein durchhält. **Ein Teller sind acht Sekunden.** 1 Teller = 8 s, 5 Teller = 40 s, 51 Teller = knapp 7 Minuten. Die Zahl der Teller stimmt in jedem Bild. Die Platzkarte am letzten Teller trägt die Zahl.

| Zeile | Zustand |
|---|---|
| H.29, H.30 | ein Platz im Lichtkegel, leere Karte “? MIN”, dahinter leeres Tuch ins Dunkel |
| 1.04 bis 1.07 | so wird gemessen, dann 1 Teller, 5 Teller, und der Tisch schießt aus der Küchentür |
| 1.09 bis 1.12, 1.16, 1.17 | Entscheidungen an jedem Platz, neun Ausziehplatten, der Tisch läuft an EXPECTED vorbei, winzig im Saal |
| 1.19 | daneben klappt der Tisch der Chatbots auf, Blätter statt Teller, Karte CHATGPT · 2022 |
| 1.20 | nur noch die Tasse und der Arm, der sie nicht erreicht |
| 4.16 bis 4.22 | beide Tische Kante an Kante, ein Streifen Mondlicht quer über 36 SEC und 40 SEC |
| 4.24 bis 4.26 | von oben: alle Hände bekommen einen Teller |
| 6.05, 6.29, 6.30 | Toast statt Essen; das Tuch als Zeitachse mit dem Rand NEVER |
| 7.05 bis 7.07 | unter jedem Teller steckt eine Feder, die Roboterhand drückt sie der Reihe nach zurück |
| 10.04, 10.11 bis 10.20 | die eine Zahl; der Tisch bis zum Horizont; deine Dose daran gemessen |
| 10.32 bis Endbild | der Tisch steht im Morgenlicht quer durch die Straße, alle setzen sich |

## Feste Zeichen
Gezeichnet in `lib/`, Einstieg `lib/signs.mjs`, alle Zustände mit ihrem Aufruf auf dem Musterblatt [`signs.jpg`](signs.jpg) (`node lib/sheet.mjs` schreibt es neu). Vier Zeichen zeichnet die Station, die sie zuerst braucht, und legt sie so ab, dass die spätere sie benutzen kann.

| Zeichen | bedeutet | so sieht es aus | Aufruf |
|---|---|---|---|
| **Popcorn-Pfanne** | nichts, nichts, dann überall | schwarze Pfanne im Schnitt, Glasdeckel mit Knauf, goldene Maiskörner, Popcorn als cremeweiße Wolken mit goldener Schale | `skillet` `panCut` `popped` `popStorm` |
| **Brotdose** | deine Arbeit | gelb, zwei Schnallen, Griff. Ab 7.04 springt beim Öffnen eine goldene Feder heraus | `lunchbox` `lunchboxTop` |
| **goldene Feder** | die Überraschung | dicke Spiralfeder, schwingt zweimal nach | `coil` `coilOut` |
| **Schublade, die klemmt** | alles Ungewohnte | hat links am Griff eine Macke. Von vorn fertig, von oben zeichnet sie der Hook, im Schnitt Station 10 | `drawer`, `lib/hook.mjs`, `lib/s10.mjs` |
| **“Never.” und die Tasse** | Wozniaks Wette | Serifenwort auf der Tischplatte, dicke cremefarbene Tasse | `cup` `cupTop`, Wort und Platte in `lib/hook.mjs` |
| **Tagesteller mit EVENING** | deine Abende | runder Teller mit 24 Strichen, ein goldenes Tortenstück | `dayPlate` `eveningSlice` |
| **Fernbedienung, Batterien** | jemand steuert | schmal, dunkel, zwei Hebel, offenes Fach. Batterien drin = ferngesteuert | `remote` `battery` |
| **Apfelschale in einem Band** | ohne Schnitt gefilmt | goldene Schale, Zeitcode darauf | zeichnet der Hook in `lib/hook.mjs` |
| **goldene Bewegungsspur** | was nur Körper wissen | weicher Lichtbogen, der als Schleife stehen bleibt. Immer Gold, nur bei Menschen | `trail` |
| **Cyan-Scheibe** | der gemeinsame Kopf | die Ohrscheibe allein, ein Ring um eine dunkle Mitte | `mindDisc` |
| **Tomatenuhr** | gemessene Zeit | goldgelbe Tomate mit Strichen, dreht sich ruckend | `tomato` |
| **alter Fernseher** | Lernen durch Zusehen | dicker Kasten, gewölbter Schirm, zwei Knöpfe | `tv` |
| **Walze der Spieluhr** | Wiederholung | dunkle Messingwalze, helle Stifte | zeichnet Station 3 in `lib/s3.mjs`, 8.05 braucht sie wieder |
| **Pfeffermühle** | so entstehen diese Filme | mahlt feines Korn auf eine flache Form, das Korn macht Licht und Schatten | zeichnet Station 4 in `lib/s4.mjs`, 10.35 und 10.36 brauchen sie wieder |

Dazu Roboter (`giant` `openHand` `head` `robotS` `robotF` `robotT`), Hände (`handS` `handT`), der Tisch (`tableOn` `cloth` `places` `place` `cardAt` `page`), die Schrift mit ≈ und π (`label`) und die Stoffe (`matter` `part`), aus denen alles gebaut ist. Neue Dinge entstehen aus denselben Stoffen, dann passen sie dazu.

## Personen
Jede Person behält Mantel, Haut und Haare im ganzen Film. Fest in `lib/signs.mjs` als `CAST`.

| Wer | Mantel |
|---|---|
| du | Gelb, dunkler Bob |
| Rodney Brooks | Orange, kurzes graues Haar. Kommt oft wieder, nie lächerlich |
| Sergey Levine | Pflaume, kurzes dunkles Haar |
| Deepak Pathak | Schiefer, kurzes schwarzes Haar |
| Carolina Parada | Indigo, langes dunkles Haar als Dutt |
| Steve Wozniak | Mitternachtsblau, Locken |
| die Frau der Nachtschicht | heller Flieder, Dutt |
| der Mann an der Werkbank | dunkles Petrolblau |
| alle anderen | eigene dunkle Töne, nie Gelb oder Orange |

## Bewegung
| | |
|---|---|
| Tempo | von der Stimme geführt: ein Bild pro Satz, Sätze über 5 s haben zwei bis drei Beats auf ihr Wort (die Wörter stehen in „…“ in der Bildliste) |
| Riesenroboter | tonnenschwer. Erst der Rumpf, dann der Oberarm, zuletzt die Hand, jede Bewegung setzt mit einem kleinen Nachgeben auf. Der Kopf braucht über eine Sekunde für eine Drehung. Nie ruckeln, nie zucken |
| kleine Roboter | genau und ein wenig steif: fahren gerade, stoppen exakt, danach schwingt nur der Oberkörper kurz nach |
| Menschen | weich, der Kopf führt, Schultern und Hände folgen versetzt |
| Teller | landen mit einem kurzen, gedämpften Taumeln, einer nach dem anderen. Wer zählt, hört sie |
| Popcorn | zwei Bilder Ruhe, ein Bild Zündung, drei Bilder Ausbruch, dann schwebt es |
| Federn | schnell heraus, zweimal nachschwingen |
| Stoff und Papier | fallen weich, die Falten kommen später an als der Rand |
| Kurven | Kamera `q4`, Landungen `xo`, Überschwingen nur bei Dingen, die einrasten |
| Bewegungsreim | **zögern und greifen.** Jede Roboterhand, die etwas Neues sieht, bleibt einen Atemzug in der Luft stehen. Am Anfang bleibt sie stehen (H.26), in der Mitte greift sie nach dem Zögern (3.31), am Ende zögert sie nicht mehr (10.22) |
| Schrift | Zitate Wort für Wort im Takt der Stimme, der Name von Anfang an darunter |
| Übergänge | ein Ding aus Bild A wird zur Form in Bild B (Karte unten). Harte Schnitte nur an den fünf Werbepausen und in die echten Clips |
| Kamera | atmet immer, keine Reißschwenks, Endbild 15 s fast still |

## Farben
Nachtblau und Indigo = Welt · Gold und Amber = Mensch, Flamme, Essen · Cyan = der Kopf der Maschine · Creme = Roboterkörper, Teller, Papier, Schrift. Kein Rot.

| Station | Farbwelt |
|---|---|
| Hook | Mitternachtsblau, die Flamme ist die einzige Lampe |
| 1 Pi one, seven minutes | Abenddämmerung in Violett und Orange, ab 1.17 dunkler Saal |
| 2 No library for hands | Tageslicht in Creme und Flieder; ab 2.13 dunkel, nur die goldenen Spuren leuchten |
| 3 The trick | Fabrik in Ultramarin mit Funken, Party in Violett, kalter blauer Morgen bei BMW |
| 4 Two clues | tiefe Nacht, Mondlicht auf zwei Tischen |
| 5 The first chat | dunkle Küche im Cyan-Schein, am Schluss kaltes Laborlicht |
| 6 The skeptics | heller, klarer Tag: Flieder, Himmelblau, Creme |
| 7 Trust both | helles Papier, Creme, viel Luft. Das ruhigste Licht des Films |
| 8 Same job, different fate | goldener Nachmittag, Aprikose und Pflaume |
| 9 Some night in the 2030s | Schneenacht, schmale Bodenlichter |
| 10 One number | Abend, Nacht in der Küche, dann Morgendämmerung |

## Bau-Stationen
Nachbarn werden nie gleichzeitig gebaut, damit die Übergabe schon steht. Höchstens zwei Agenten zugleich, dazu nach jeder Station ein eigener Kritiker.

| Reihe | Station | Zeilen | Zeit | Dateien | Wow-Momente |
|---|---|---|---|---|---|
| 0 | Zeichen und echte Clips | alle | | `lib/signs.mjs`, `docs/signs.jpg`, `lib/footage.mjs` | |
| 1 | Hook | H.01 bis H.30 | 0:00 bis 1:47 | `scenes/hook.mjs` | H.01, H.08, H.09, H.28 |
| 2 | Die Zahl und die Bibliothek | 1.01 bis 2.21 | 1:47 bis 4:32 | `scenes/s1.mjs`, `scenes/s2.mjs` | 1.07, 1.19, 2.09, 2.11, 2.20 |
| 2 | Zwei Spuren und der erste Chat | 4.01 bis 5.17 | 6:44 bis 9:28 | `scenes/s4.mjs`, `scenes/s5.mjs` | 4.03, 4.11, 4.21, 4.23, 5.12, 5.16 |
| 3 | Der Trick | 3.01 bis 3.35 | 4:33 bis 6:42 | `scenes/s3.mjs` | 3.10, 3.14, 3.24, 3.28 |
| 3 | Skeptiker und der Test | 6.01 bis 7.14 | 9:30 bis 12:09 | `scenes/s6.mjs`, `scenes/s7.mjs` | 6.01, 6.03, 6.17, 6.25, 7.01, 7.14 |
| 4 | Gleicher Job, anderes Schicksal | 8.01 bis 8.33 | 12:10 bis 14:12 | `scenes/s8.mjs` | 8.09, 8.12, 8.22, 8.29, 8.33 |
| 4 | Eine Zahl und der Schluss | 10.01 bis Endbild | 15:17 bis 17:30 | `scenes/s10.mjs` | 10.13, 10.19, 10.25, 10.31, 10.32 |
| 5 | Die Nachtschicht | 9.01 bis 9.21 | 14:13 bis 15:14 | `scenes/s9.mjs` | 9.03, 9.12, 9.14, 9.19 |

**Grenzen zwischen zwei Stationen** stehen in `lib/joins.mjs`: Der letzte Shot einer Station bekommt `out: joins['H.30']`. Den Übergang schreibt, wer als Zweiter baut. Ohne Werbepause dazwischen: H.30 → 1.01, 2.21 → 3.01, 4.29 → 5.01, 6.30 → 7.01, 8.33 → 9.01.

## Werbepausen
Harter Schnitt genau an der Marke, mit Formreim an derselben Stelle im Bild:

| Pause | nach | davor | danach |
|---|---|---|---|
| 1 · 3:13,5 | 1.20 | der Roboterarm streckt sich von (640, 860) schräg hinauf, Hand bei (1085, 468), eine Handbreit davor die Tasse bei (1225, 392). Er kommt nicht hin | 2.01: dein Arm auf derselben Linie, deine Hand an derselben Stelle (1085, 468), sie hält die Schlaufe, ohne dass du hinsiehst |
| 2 · 6:42,7 | 3.35 | am goldenen Fragezeichen hängen links dein Abendstück (700, 600) und rechts deine Dose (1220, 600), je rund 300 breit | 4.01: an denselben Stellen zwei aufgesprungene Körner im Mondlicht, gleich groß |
| 3 · 9:28,4 | 5.17 | drei dunkle Türsteher auf einer Linie, Fuß bei y = 760: Toaster x = 620, Socke x = 960, Eisenfuß x = 1300 | 6.01: auf derselben Linie zwei zusammengefallene Soufflés (620, 960) und das warme Ofenfenster (1300) |
| 4 · 12:09,1 | 7.14 | zwei Dosen vorn: die ruhige bei (640, 620), die zitternde bei (1280, 620), je 340 breit | 8.01: dieselben zwei Dosen, jetzt unter zwei Kochmützen |
| 5 · 15:16,3 | 9.21 | du von hinten am Fenster, x = 760, Füße y = 800, 460 hoch; rechts der runde Pfannendeckel bei (1330, 560) | 10.01: Gegenschuss, du von vorn an derselben Stelle, gleich groß; rechts vorn ein runder Teller, wo der Deckel war |

## Fäden
- **Hindernislauf durch die fremde Wohnung:** H.11 er hebt den Fuß nicht → 10.22 er geht hindurch. Gleiche Kulisse, gleiche Kamera.
- **Fernseher:** H.20 bis H.22 → 9.16 dunkel → 10.24 HOW ✓
- **“Never.”:** H.12 → 6.30 der Rand des Tuchs → 10.25 das N fällt in die Tasse
- **Batterien:** H.15 rollen heraus → 3.16 werden wieder eingelegt → 10.10 rollen heraus → 10.23 liegen am Rand
- **Apfelschale:** H.16 → 10.08 · **fremde Schublade:** H.26 → 3.30, 3.31 → 10.09
- **Schublade, die klemmt:** H.03 → 10.26 bis 10.29 deine eigene Hand
- **Abendstück:** H.05 → 3.35 → 6.27 im Kühlschrank
- **Tomatenuhr:** 1.02, 1.03 → 4.15 → 10.11, 10.12
- **Walze:** 3.01, 3.02 → 3.29 → 8.05
- **Schuhe unter dem Vorhang:** 3.07, 3.08 → 10.03
- **Ei AFTER 2036:** 3.19 → 6.28 heil im Eierbecher
- **drei Türsteher:** 5.17 → 6.02, 6.10, 6.16 → 6.20 liegen in einer Reihe
- **goldene Schraube:** 7.10, 7.11 → 8.25
- **Stickbild:** 8.12 bis 8.23, die Rückseite ist der Dschungel
- **Popcorn wird Schnee:** 8.33 → 9.20 läuft rückwärts
- **Pfeffermühle:** 4.27, 4.28 → 10.35, 10.36 · **Zettel mit Nadel:** 4.29 → 10.37

## Genauigkeit
Quelle: `/mnt/project-files/scenario/film-116-roboter/faktencheck-v7.md`. Kein Bild behauptet mehr als der Satz.
- **Wozniak:** Nur “Never.” steht in Anführungszeichen. „Stranger’s house“ nie als Zitat. Einblendung mit 2007.
- **Die fremde Küche (H.13 bis H.18):** ein echtes Zuhause, das der Roboter nie gesehen hatte. Nie behaupten, es sei das Haus einer zufälligen Familie. Geübt hatte er vorher ähnliche Aufgaben, neu waren Wohnung, Gegenstände und Rezept (1.14, 1.15).
- **Die Zahl:** April 2025 rund 8 s · April 2026 rund 40 s (39 s) · π1 knapp 7 min (6:53). Gemessen an der Länge, bei der er im Schnitt mindestens die Hälfte der Aufgabe schafft. ×10 in acht Monaten.
- **π1 scheitert an einem großen Teil der Testaufgaben** (6.06). Keine Zahl erfinden, nur A LARGE FRACTION.
- **100.000 Jahre** (2.11) sagt Ken Goldberg, 2025. Ackerbau rund 11.700 Jahre.
- **Tesla-Party** (3.09, 3.10): Getränke und Gespräche waren ferngesteuert. Das Laufen nicht, deshalb laufen die Roboter dort nicht.
- **Brooks:** Seine Wette ist eine datierte Vorhersage, kein Geld im Bild. Abstand 3 m gilt für gehende Roboter in Menschengröße. Er sagt nicht „nie“.
- **BMW** (3.22 bis 3.28, 8.04): immer mehrere Roboter, nie „ein Roboter“. Sechs Monate, Montag bis Freitag, 10-Stunden-Schichten, über 90.000 Teile, Bleche in eine Schweißvorrichtung legen. Der Hersteller sagt das.
- **Auslieferungen** (4.03, 4.04): rund 25.000 Stück im ersten Halbjahr 2026, einer alle ≈ 10 Minuten. Mehr als das Fünffache des Vorjahrs.
- **Zwei Uhren** (4.15 bis 4.22): verschiedene Arbeit, verschiedene Tests. Das steht im Bild (4.20). ChatGPT-Start: ≈ 36 s, METR.
- **Humanoid Olympics** (6.11): nur Kameras und Greifer mit zwei Fingern. Vier- bis zehnmal langsamer als ein Mensch. Keine fünf Ringe zeigen.
- **Kaffee in der fremden Wohnung** (10.22) ist Zukunft: SOME YEAR.
- **Station 9** ist ein Szenario: SCENARIO · 2030s im ersten Bild.
- Firmennamen nur als Text, keine Logos, keine Porträts. Echte Menschen erkennt man am Mantel und am Namen.

## Einblendungen mit Quelle, genau so
| Zeile | Text |
|---|---|
| H.10 | STEVE WOZNIAK · APPLE CO-FOUNDER · 2007 |
| H.18 (C1) | PHYSICAL INTELLIGENCE · π1 FILM · 2026 |
| 1.07 | PHYSICAL INTELLIGENCE · π1 BLOG, “PHYSICAL TASK HORIZON” · 2026 |
| 1.12 | SERGEY LEVINE · CO-FOUNDER, PHYSICAL INTELLIGENCE · PROFESSOR, UC BERKELEY · 2026 |
| 2.11 | KEN GOLDBERG · ROBOTICIST, UC BERKELEY · 2025 |
| 2.17, 2.18 (C3) | DEEPAK PATHAK · CO-FOUNDER & CEO, SKILD AI · 2026 |
| 3.09 | TESLA “WE, ROBOT” EVENT · OCT 2024 · ROBOTS STEERED REMOTELY |
| 3.14, 3.17 (C13) | RODNEY BROOKS · CO-FOUNDER, iROBOT · CO-FOUNDER & CTO, ROBUST.AI · 2026 |
| 3.19 | RODNEY BROOKS · PREDICTIONS SCORECARD · 2026 |
| 3.23 | FIGURE AI (COMPANY FIGURES) · BMW PLANT SPARTANBURG · 2025 |
| 4.03 | IDC (VIA ROBOTICS & AUTOMATION NEWS) · HUMANOID SHIPMENTS JAN–JUN 2026 |
| 4.17 | METR · TIME HORIZONS, GPT-3.5 ≈ 36 S AT 50 % · 2025 |
| 6.11 | BENJIE HOLSON · CREATOR OF THE “HUMANOID OLYMPICS”, GENERAL ROBOTS · 2026 |
| 6.18 | RODNEY BROOKS · ESSAY “WHY TODAY’S HUMANOIDS WON’T LEARN DEXTERITY” · 2025 |
| 6.22, 6.23 (C5) | CAROLINA PARADA · VP & HEAD OF ROBOTICS, GOOGLE DEEPMIND · 2026 |
| 8.27, 8.28 (C8) | SERGEY LEVINE · CO-FOUNDER, PHYSICAL INTELLIGENCE · 2026 |
| 9.01 | SCENARIO · 2030s |

## Nicht wiederholen
Die ganze Bildliste ist gegen `films/MOTIVE.md` und die Listen der sieben anderen Filme geprüft (24.12.). Knapp daneben, aber anders:
- **Fernes Popcorn als Schnee:** #117 hat Schnee im Brustkorb, #113 Spuren im Schnee. Hier fällt er nachts auf ein Lagerhaus und kommt aus der Pfanne.
- **Kasse** (6.21): kein Fließband voller Dinge wie bei #113 und #123, sondern ein Kassenband im Supermarkt mit einem Warentrenner.
- **Sprechblase:** Hier ist sie ein Gast auf einem Küchenstuhl, nie eine Torte (#113) und nie ein Aquarium (#126).
- **Eisenfuß** (6.16): ein Roboterfuß aus Eisen im Schnitt über Dielen, kein Riesenschuh (#123).
- **Verboten**, weil vergeben: alles aus der Tabelle in `films/MOTIVE.md`.
- **Verboten** aus der alten Fassung dieses Films: Lichtstreifen unter der Arbeitsplatte, Fassade aus Fenstern als Diagramm, Sockel BODY und MIND, Laptop mit Scheibe, Rahmen eines Videoplayers, Aufziehspielzeug, Lichterkette, Funken als Überraschung, Kreis von oben als Abstand, Küche auf einem Stapel aus Arbeitsdingen.

## Übergangskarte
Beats im selben Bild stehen nicht hier. „⇒“ heißt: wird zu.

| von | nach | was sich verwandelt |
|---|---|---|
| H.02 | H.03 | die Kamera sinkt unter die Kante der Arbeitsplatte, die Kante ⇒ Oberkante der klemmenden Schublade |
| H.03 | H.04 | die gelandete Pfanne von oben ⇒ runder Deckel in einer der Schubladen |
| H.04 | H.05 | der runde Deckel ⇒ der Tagesteller mit 24 Strichen |
| H.05 | H.06 | das goldene Tortenstück ⇒ der Lichtkegel der Küchenlampe über deiner Dose |
| H.06 | H.07 | im Dunkeln bleibt der Türsturz stehen ⇒ der Stahlträger am Kran |
| H.07 | H.08 | der Arm der Hebebühne ⇒ die Kante des Knetbretts, die Roboterhand bleibt |
| H.08 | H.09 | die Kamera fährt in die Pfanne auf der Handfläche, sie öffnet sich im Schnitt |
| H.09 | H.10 | das cremeweiße Popcorn legt sich flach ⇒ Tischtuch, darauf die Karte ROBOT |
| H.10 | H.11 | die flach gedrückte Karte ⇒ die Türstufe der fremden Wohnung |
| H.11 | H.12 | Fahrt durch alle Schränke bis zur Tasse, sie dreht sich ⇒ Punkt hinter Never |
| H.12 | H.13 | der runde Tassenboden ⇒ das Rad der Sackkarre |
| H.13 | H.14 | die gezeichneten Zutaten rutschen von der Rezeptkarte ⇒ echte Zutaten auf dem Brett |
| H.14 | H.15 | die Lauchstange im Fragezeichen ⇒ die Fernbedienung, der Punkt ⇒ die rollende Batterie |
| H.15 | H.16 | das runde Ende der Batterie ⇒ der Apfel von oben |
| H.16 | H.17 | das Schalenband legt sich im Kreis ⇒ der Tellerrand |
| H.17 | H.18 | die runde Tellerfläche öffnet sich in den Clip |
| H.18 | H.19 | das Clipfenster schließt sich ⇒ die Öffnung der Tasse an der Wand |
| H.19 | H.20 | die goldenen Ringe durch den Putz ⇒ das Leuchten der gewölbten Bildröhre |
| H.22 | H.23 | der goldene Bogen läuft weiter ⇒ der Rahmen der Schautafel, die auf dem Kopf steht |
| H.25 | H.26 | das Cyan erreicht die Fingerspitze, sie zeigt ⇒ schon auf die Schubladen von oben |
| H.26 | H.27 | das letzte Cyan geht aus, an derselben Stelle zündet der Ring in der Sprechblase |
| H.28 | H.29 | der Strahl aus dem Auge ⇒ der Lichtkegel über dem einen Platz |
| H.30 | 1.01 | der Tellerrand im Dunkel ⇒ der Ring der Ohrscheibe, wir fahren hindurch |
| 1.01 | 1.02 | die Cyan-Linien der inneren Küche füllen sich mit Farbe ⇒ der Übungsraum |
| 1.04 | 1.05 | der kurze Tisch kippt aus der Aufsicht in die Seitenansicht |
| 1.07 | 1.08 | die Kamera bremst an einem Platz, die Speiseglocke dort ⇒ der Topfdeckel |
| 1.11 | 1.12 | das letzte Blatt fällt vom Apfelbaum ⇒ die gestrichelte Karte EXPECTED |
| 1.12 | 1.13 | der helle Saum des Tischtuchs ⇒ der Lichtspalt des Kühlschranks |
| 1.13 | 1.14 | das oberste gefaltete Handtuch von oben ⇒ die helle Übungsplatte |
| 1.16 | 1.17 | die Kamera steigt und steigt, derselbe Tisch wird winzig |
| 1.17 | 1.18 | die dunkle Rückwand des Saals klappt nach vorn ⇒ die Tür des Geschirrspülers |
| 1.18 | 1.19 | der Korb rollt aus, seine Teller werden flach ⇒ Papierblätter auf dem zweiten Tisch |
| 1.19 | 1.20 | das Tuch des Teller-Tischs wird gezogen, übrig bleibt die Tasse |
| 2.02 | 2.03 | die Schlaufe in deiner Hand ⇒ der Rand des nassen Glases |
| 2.03 | 2.04 | ein Tropfen läuft vom Glas ⇒ der feuchte Fleck auf der Papiertüte |
| 2.04 | 2.05 | die Zitrone in deiner Hand ⇒ der gelbe Ball oben auf dem Becherturm |
| 2.05 | 2.06 | die Kamera steigt über den obersten Becher ⇒ der Becher auf dem Hochstuhl von oben |
| 2.06 | 2.07 | der Löffel fliegt aus dem Bild und landet neben den Lauflernschuhen |
| 2.07 | 2.08 | die Kamera fährt am Roboterbein hinauf bis zum Tisch, an dem er sitzt |
| 2.08 | 2.09 | Sturz über den Tellerrand der Sprechblase, die Buchstabensuppe wird zum Meer |
| 2.10 | 2.11 | die letzte Rezeptkarte bleibt liegen ⇒ die Buchseite in deinen Händen |
| 2.12 | 2.13 | die Horizontlinie hebt sich ⇒ der Rand des Topfdeckels, den du stemmst |
| 2.13 | 2.14 | dein Lichtkegel erlischt bis auf einen Faden ⇒ die erste goldene Spur |
| 2.14 | 2.15 | die Schleife der Socke schließt sich ⇒ der Umriss der Tomate |
| 2.15 | 2.16 | die Tomate liegt auf dem Tisch, der Tisch kippt, das Glas daneben rutscht |
| 2.16 | 2.17 | die runde Glasöffnung von oben ⇒ die Öffnung des leeren Topfs |
| 2.17 | 2.18 | die runde Topföffnung öffnet sich in den Clip |
| 2.18 | 2.19 | das Clipfenster schließt sich ⇒ eine leere Buchseite |
| 2.19 | 2.20 | der Strich des Stifts verlässt das Blatt ⇒ die Spur im Umriss der Bäckerin |
| 2.20 | 2.21 | die vier Menschen kippen in die Aufsicht ⇒ vier Küchen, ihre Umrisse ⇒ Wände |
| 2.21 | 3.01 | die Ziffernrolle im Zähler DAY 1 ⇒ die Walze der Spieluhr |
| 3.02 | 3.03 | der angehobene Arm am Ende der Walze ⇒ der Schweißarm, die Stifte ⇒ Karosserien |
| 3.04 | 3.05 | der letzte Funke ⇒ das Telefon in einer Hand, die Hallentore ⇒ Aufzugtüren |
| 3.06 | 3.07 | das dritte Fenster ⇒ die Bühne mit Vorhang, der Kellner verbeugt sich |
| 3.08 | 3.09 | der Saum des Vorhangs ⇒ das Tuch der Bar bis zum Boden |
| 3.09 | 3.10 | die Kamera taucht unter dem Saum hindurch |
| 3.12 | 3.13 | Fahrt an der gießenden Hand den Arm hinauf bis zur Ohrscheibe |
| 3.13 | 3.14 | die warme Scheibe ⇒ der runde Rücken des ersten Roboters im Gänsemarsch |
| 3.15 | 3.16 | die Säule auf dem Rollwagen kippt in die Aufsicht ⇒ die Fernbedienung |
| 3.16 | 3.17 | das Lämpchen der Fernbedienung öffnet sich in den Clip |
| 3.17 | 3.18 | das Clipfenster schließt sich ⇒ der warme Lichtfleck um Brooks |
| 3.18 | 3.19 | die runden Köpfe um ihn von oben ⇒ die Mulden im Eierkarton |
| 3.19 | 3.20 | die Kamera weicht von der Hand mit dem zerdrückten Ei zurück, vor ihr schließt sich Plastik |
| 3.20 | 3.21 | die Verpackung kippt, die Plastikhaube ⇒ die Wasserfläche des Planschbeckens |
| 3.21 | 3.22 | der letzte Ring läuft bis zum Rand ⇒ der helle Horizont hinter dem Werkstor |
| 3.22 | 3.23 | die Lamellen des Tors ⇒ die Blechtafeln des Schichtplans |
| 3.27 | 3.28 | die Kamera weicht vom dritten Blech zurück, es liegt in der Riesenhand |
| 3.29 | 3.30 | das Blech in seiner Hand ⇒ die Front der fremden Schublade |
| 3.31 | 3.32 | in der geöffneten Schublade liegt die Pfanne mit Glasdeckel |
| 3.34 | 3.35 | der Zeiger der Skala biegt sich ⇒ der Haken des Fragezeichens |
| 4.02 | 4.03 | die Falten des Popcorns ⇒ die Dächer der Fabrik |
| 4.04 | 4.05 | das runde Zifferblatt der kleinen Uhr ⇒ das dunkle Loch, in das die Scheibe gehört |
| 4.05 | 4.06 | die eine glimmende Scheibe rastet ein, der Roboter bindet sich die Schürze um |
| 4.07 | 4.08 | die gewachsene Scheibe legt sich flach ⇒ die Platte des Drehtellers |
| 4.08 | 4.09 | die Scheibe hebt sich vom Drehteller und wandert zur ersten Fassung |
| 4.10 | 4.11 | die Scheibe des Humanoiden bleibt stehen, um sie schließt sich der Rahmen des Bilderbuchs |
| 4.11 | 4.12 | die Scheibe im Kopfstreifen ⇒ wieder die Platte des Drehtellers |
| 4.13 | 4.14 | die Sandringe von oben ⇒ die Falten des zweiten Popcorns, das aufgeht |
| 4.14 | 4.15 | eines der Blätter auf dem Tisch ⇒ das Blatt vor der Person am Rechner |
| 4.22 | 4.23 | am Ende des Tuchs steht im Dunkel die Trittleiter, die Kamera kippt nach oben |
| 4.23 | 4.24 | der große Cyan-Ring ⇒ der runde Tisch von oben, um den die Hände kommen |
| 4.26 | 4.27 | die Karte SUBSCRIBE dreht sich um, ihre Rückseite ist das graue Blatt mit dem flachen Roboter |
| 4.29 | 5.01 | der Nadelkopf ⇒ der Cyan-Ring der Sprechblase auf deinem Stuhl |
| 5.03 | 5.04 | die Kamera fährt in die Blase, in ihr steht das Podest |
| 5.05 | 5.06 | das Wollknäuel rollt gegen den alten grauen Rechner |
| 5.10 | 5.11 | das letzte Popcorn rollt über den Tisch ⇒ die schwarze Orakelkugel |
| 5.11 | 5.12 | die Cyan-Scheibe auf der Werkbank ⇒ die Ohrscheibe des Riesen |
| 5.12 | 5.13 | Fahrt in seine Pfanne, sie steht ⇒ klein unter einer Glasglocke |
| 5.13 | 5.14 | der Rand der Glasglocke streckt sich ⇒ die Metallkurve |
| 5.14 | 5.15 | unten läuft die Kurve flach aus ⇒ die Grundlinie der gedruckten Zeile |
| 5.15 | 5.16 | das O aus MOON, das aus der Zeile rutscht ⇒ der Teller in der Roboterhand |
| 5.16 | 5.17 | der Riss im Boden hebt sich ⇒ die Metallkurve links |
| 6.01 | 6.02 | der Block des Ofens bleibt stehen ⇒ der haushohe Toaster am Morgen |
| 6.02 | 6.03 | der Toast springt heraus und bleibt im Rahmen des Telefons hängen |
| 6.03 | 6.04 | die quadratischen Scheiben von oben ⇒ die Küchenfliesen |
| 6.04 | 6.05 | eine Fliesenreihe ⇒ die Reihe der Frühstücksteller |
| 6.06 | 6.07 | zwei Spalten des Toastfelds richten sich auf ⇒ die beiden Messlatten |
| 6.07 | 6.08 | die Marke in Kniehöhe ⇒ die Kante deines Frühstückstischs |
| 6.08 | 6.09 | die Tischkante ⇒ die Theke RETURNS |
| 6.09 | 6.10 | die leere Theke, über die jetzt die Socke kriecht |
| 6.10 | 6.11 | das Licht geht aus, ein Scheinwerfer fällt auf Tisch und Socke, ringsum Ränge |
| 6.12 | 6.13 | die Kamera kommt herunter, der Lichtkreis teilt den Tisch in zwei Hälften |
| 6.14 | 6.15 | der Vorhang schließt sich ⇒ die Haustür, die aufgeht |
| 6.15 | 6.16 | dein nackter Fuß setzt auf ⇒ im selben Tritt der Eisenfuß |
| 6.16 | 6.17 | die Kamera sinkt unter den Fuß, die Dielen öffnen sich im Schnitt |
| 6.17 | 6.18 | der Viertelkreis seines Sturzes streckt sich ⇒ die Stange von drei Metern |
| 6.19 | 6.20 | die Stange legt sich quer ⇒ die Kante der Werkbank |
| 6.20 | 6.21 | die Werkbank beginnt zu laufen ⇒ das Kassenband |
| 6.21 | 6.22 | das Band steht, die Kamera fährt an ihm entlang bis zu Parada mit dem Warentrenner |
| 6.22 | 6.23 | das Feld hinter dem Warentrenner öffnet sich in den Clip |
| 6.23 | 6.24 | das Clipfenster schließt sich ⇒ der Teller mit Anhänger |
| 6.24 | 6.25 | unter dem Teller steht schon der nächste, und der nächste ⇒ der Turm |
| 6.25 | 6.26 | der schwankende Rand des Turms legt sich hin ⇒ der Hügelkamm |
| 6.26 | 6.27 | die winzige goldene Pfanne ganz hinten ⇒ dein Abendstück |
| 6.27 | 6.28 | im Eierfach der Kühlschranktür steht das Ei AFTER 2036 ⇒ im Eierbecher |
| 6.28 | 6.29 | der Eierbecher steht auf dem Tuch, das zur Zeitachse wird |
| 6.30 | 7.01 | hinter der Kante ist nicht Leere, sondern Papier: das Tuch ⇒ die helle Seite, beide steigen aufs Tandem |
| 7.02 | 7.03 | die Straße streckt sich ⇒ das Regalbrett mit den Dosen |
| 7.03 | 7.04 | Fahrt auf die gelbe Dose |
| 7.04 | 7.05 | die goldene Feder rutscht unter einen Teller des langen Tischs |
| 7.07 | 7.08 | das Ende des Tischtuchs ⇒ der Papierstreifen des Bestellzettels |
| 7.08 | 7.09 | der Streifen fällt zu Boden ⇒ eine Kreidelinie des Grundrisses |
| 7.09 | 7.10 | die Kreidelinien beginnen zu laufen ⇒ die Straßenstriche |
| 7.11 | 7.12 | sieben Teile des Autos sinken herab ⇒ sieben Dosen in einer Reihe |
| 8.01 | 8.02 | der Deckel der stillen Dose von oben ⇒ die Grillplatte |
| 8.02 | 8.03 | das Raster der Burger ⇒ die Fächer der Marktkiste |
| 8.03 | 8.04 | der silberne Bauch des Fischs ⇒ das Blech in den Händen des Humanoiden |
| 8.05 | 8.06 | die Reihe der Stifte auf der Walze ⇒ die Reihe der Dosen im Regal |
| 8.06 | 8.07 | durch die Lücke im Regal sieht man den Koch nach der Schicht |
| 8.07 | 8.08 | der Dampf aus dem Eimer zieht ab, davor stehen fünf Dosen |
| 8.08 | 8.09 | die leeren Dosen ⇒ Nester, darin Hennen |
| 8.09 | 8.10 | zwei Nester bleiben nach dem Kippen übrig ⇒ die goldene und die verbeulte Dose |
| 8.10 | 8.11 | die beiden Dosen klappen auf ⇒ zwei Räume |
| 8.11 | 8.12 | der Hotelflur von oben, Zimmer an Zimmer ⇒ das Raster des Stickstoffs |
| 8.17 | 8.18 | der Faden senkt den Werkzeugkasten in den Zylinder |
| 8.18 | 8.19 | Sturz in den schwarzen Zylinder ⇒ der dunkle Stoff aus nächster Nähe |
| 8.21 | 8.22 | der Rahmen dreht sich um seine senkrechte Achse, wir sehen die Rückseite |
| 8.23 | 8.24 | die glatt gezogenen Fäden ⇒ die Streifen des Werkplans |
| 8.24 | 8.25 | die goldene Nadel ⇒ die goldene Schraube im Bodenblech |
| 8.25 | 8.26 | ein Rad rollt weg, legt sich hin ⇒ der Teller mit dem Glückskeks |
| 8.26 | 8.27 | der Teller ⇒ der Pfannendeckel, der leere Zettel verfliegt im Dampf |
| 8.27 | 8.28 | das runde Glas öffnet sich in den Clip |
| 8.28 | 8.29 | das Clipfenster drückt sich flach ⇒ der lange Boden, über den du gehst |
| 8.29 | 8.30 | der Boden ⇒ die Bühne |
| 8.30 | 8.31 | die runde Bühne von oben ⇒ der Glasdeckel mit Staub |
| 8.33 | 9.01 | das Popcorn wird kleiner und weißer ⇒ Schnee über dem Lagerhaus |
| 9.02 | 9.03 | die Bodenlichter der Gänge kippen in die Aufsicht ⇒ die Kettfäden des Webstuhls |
| 9.03 | 9.04 | ein Roboter hält neben dem Nagel mit der Sackkarre |
| 9.04 | 9.05 | der Bogen des Rückengurts ⇒ der erste Bogen um die Schulter |
| 9.05 | 9.06 | die letzten Bögen ⇒ die gewölbte Scheibe der Glaskabine |
| 9.07 | 9.08 | der glühende Weg führt zurück bis zum Tor, dort rollt der erste Roboter herein |
| 9.08 | 9.09 | das Handbuch in ihrer Hand ⇒ der Hallenplan auf ihrem Schirm |
| 9.09 | 9.10 | eine der goldenen Federn ⇒ die Feder im geöffneten Greifer |
| 9.11 | 9.12 | der reparierte Greifer geht auf und steht vor dem gerissenen Karton |
| 9.13 | 9.14 | die goldene Linie läuft weiter ⇒ der erste Streifen Morgenlicht durch alle Tore |
| 9.14 | 9.15 | das letzte, winzige Tor ⇒ die Kapsel der Rohrpost |
| 9.18 | 9.19 | der Cyan-Mond ⇒ die runde Lampe im Umkleideraum |
| 10.03 | 10.04 | der Vorhang fällt ganz ⇒ das Tischtuch |
| 10.04 | 10.05 | die Platzkarte ⇒ das Deckblatt des obersten Berichts |
| 10.06 | 10.07 | die Kamera fährt auf das Telefon in deiner Hand |
| 10.12 | 10.13 | die Tomatenuhr bleibt liegen, die Kamera steigt über sie hinweg, der Tisch schießt aus dem Haus |
| 10.14 | 10.15 | du klappst die Dose auf |
| 10.20 | 10.21 | die Karte an deiner Dose ⇒ die Karte in deiner Hand am Morgen |
| 10.21 | 10.22 | die Haustür geht auf, dahinter liegt die fremde Wohnung aus H.11 |
| 10.23 | 10.24 | die letzte Tasse ⇒ die Tasse vor dem Fernseher |
| 10.24 | 10.25 | der Schirm wird dunkel ⇒ die Tischplatte mit “Never.” |
| 10.25 | 10.26 | die Kamera sinkt unter die Tischkante ⇒ deine Schublade |
| 10.26 | 10.27 | das Holz öffnet sich im Schnitt |
| 10.29 | 10.30 | die goldene Spur in deiner Hand ⇒ das Glimmen im Auge des Riesen |
| 10.31 | 10.32 | das Licht aus den offenen Händen ⇒ die Sonne am Ende der Straße |
