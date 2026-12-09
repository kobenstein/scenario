# Tiefenanalyse 9.12.2026 · Synthese: Was Ausreißer von Flops trennt

Stand 9.12.2026 · 49 Filme mit Kennzahlen (#72 und #90 sind 0–1 Tag alt und fehlen) · Codierung aller Filme: `merkmale-codierung.csv`

**Wie gerechnet wurde.** Reichweite = engaged views der ersten 7 Tage (`eng_7t`). Für sechs Filme ab 3.12. (#79, #75, #88, #73, #70, #77) ist das der bisherige Stand, also eine Untergrenze (in Tabellen mit * markiert). Vergleiche sind Mediane „Filme mit Merkmal gegen Rest“, dazu ein Rangtest (p). Weil der Kanal ab 6.11. deutlich größer wurde, steht fast überall auch der Vergleich „nur Filme ab 6.11.“ (33 Filme). Alles nachgerechnet aus `master.csv`, `api_pro_film.json`, `tc.txt`, den Skripten und den Thumbnails; die Teilberichte habe ich geprüft, nicht übernommen.

**Wie sicher das ist.** 49 Filme, davon 14 mit mindestens 10.000 engaged views in 7 Tagen. Ich habe rund 35 Merkmale geprüft; bei so vielen Versuchen sind ein bis zwei „auffällige“ Ergebnisse reiner Zufall. Die Merkmale habe ich von Hand codiert und kannte dabei die Ergebnisse. Thumbnail, Titel und Thema hängen bei uns fest zusammen (die 2050-Filme haben Jahr im Bild, Jahr im Titel und das stärkste Thema zugleich). Wo ein Test & Compare im selben Film das Merkmal isoliert, steht das dabei; das ist der sauberste Beleg, den wir haben.

---

## 1. Verpackung, Inhalt, Ausspielung: was erklärt die Reichweite?

| Größe | Zusammenhang mit Reichweite (Rang-Korrelation, 43 Filme mit vollen 7 Tagen) |
|---|---|
| Impressionen | 0,99 |
| Klickrate (Lifetime) | **0,86** |
| Anteil Startseite | 0,70 |
| Anteil TV | 0,50 |
| Halt bei 0:30 | 0,45 (verschwindet fast, wenn man die Klickrate herausrechnet) |
| Ø gesehen (avp) | **0,02** |
| Halt bei 1:00 | 0,11 |

- **Die Klickrate allein erklärt 72 % der Unterschiede** in der Reichweite (logarithmisch gerechnet). Nimmt man die Bindung dazu, werden es 73 %. Bindung trennt Treffer und Flops bei uns nicht.
- **Klickraten-Stufen:**

| Klickrate | Filme | Reichweite Median | kleinster – größter | davon ≥ 10.000 |
|---|---:|---:|---|---:|
| unter 4 % | 14 | 983 | 368 – 2.115 | 0 |
| 4 – 5 % | 9 | 2.953 | 324 – 9.695 | 0 |
| 5 – 6 % | 14 | 4.668 | 1.877 – 23.253 | 5 |
| 6 – 7 % | 6 | 10.122 | 6.138 – 127.468 | 3 |
| ab 7 % | 6 | 20.615 | 10.901 – 66.344 | 6 |

  Unter 5 % hat kein einziger Film 10.000 erreicht. Ab 7 % alle. Zwischen 5 und 7 % entscheidet etwas anderes (siehe zweite Welle).
- **Drei Gruppen im Vergleich (Median):**

| | Flop (< 1.500), 15 Filme | Mitte, 20 Filme | Treffer (≥ 10.000), 14 Filme |
|---|---:|---:|---:|
| Klickrate | 3,6 % | 5,3 % | 6,8 % |
| Ø gesehen | 37,2 % | 38,1 % | 38,5 % |
| Halt 0:30 / 1:00 | 67,4 / 55,8 | 72,3 / 57,6 | 71,6 / 59,4 |
| Impressionen | 13.800 | 50.600 | 277.900 |
| Startseite | 72 % | 84 % | 92 % |
| Tag 3–7 ÷ Tag 1 | 0,2 | 0,4 | 2,8 |

- **Inhalt (Bindung) ist besser geworden, die Reichweite ist nicht mitgekommen.** Halt bei 1:00: 53,7 % (19.10.–5.11.) → 58,1 % (6.–30.11.) → 64,2 % (Dezember). Verlust zwischen 0:30 und 1:00: 14,5 → 11,6 → 9,4 Punkte. Ø gesehen: 36,5 → 37,6 → 42,0 %. Im selben Zeitraum blieb der Median der Reichweite bei rund 5.000–6.000.
- **Ausspielung (zweite Welle):** 32 Filme ab 29.10. mit vollen 7 Tagen. 12 hatten eine zweite Welle (Tag 3–7 ÷ Tag 1 ≥ 1), 20 nicht. Unterschied: Klickrate 5,7 gegen 4,5 %; Ø gesehen gleich (37,4 gegen 37,1 %). Personen-Titel: 1 von 12 Wellen-Filmen, 5 von 20 ohne Welle. Jahr/Datum im Thumbnail: 5 von 12 gegen 2 von 20.
- **Einschränkung:** Die Lifetime-Klickrate ist kein reines Verpackungsmaß. YouTube zeigt einen Film mehr Leuten, wenn er gut ankommt, und die Klickrate wird an genau diesen Leuten gemessen. Ursache und Wirkung laufen in beide Richtungen. Sechs alte Filme (#6, #7, #9, #11, #14–#17) bekamen ihr heutiges Thumbnail zudem erst durch einen späten Test; ihre ersten 7 Tage liefen teils mit einem anderen Bild.

**Kurz:** Flops scheitern an der Verpackung und am Thema (niemand klickt), nicht am Film. Treffer brauchen zusätzlich die zweite Welle bei Fremden, und die hängt an der Breite des Themas, nicht an der Bindung.

---

## 2. Merkmal-Liste

Lesehilfe: „18.612 gegen 2.400 (9/40)“ = Median der Reichweite mit Merkmal gegen ohne, in Klammern die Fallzahlen. „T&C“ = Vergleich der Varianten innerhalb desselben Films (38 Tests, Anteil Wiedergabezeit; bei drei Varianten wäre Gleichstand 33,3 %).

### 2.1 Thumbnail

| Merkmal | Definition (so codiert) | Effekt | Gegenbeispiele | Stärke |
|---|---|---|---|---|
| **B1 Zeitanker** | Im Bild ist eine Jahreszahl, ein Datum/Wochentag oder eine Frist in Jahren lesbar (2050, 2037, 2027, FRIDAY, 5 YEARS, Jahreszahlen der Zeitleiste). | Reichweite 18.612 gegen 2.400 (9/40, p < 0,001); ab 6.11. 18.612 gegen 3.666. Klickrate 6,9 gegen 4,8 %. Zweite Welle 2,8 gegen 0,3. **T&C:** Variante mit Jahr liegt in 6 von 6 Tests vorn, im Mittel +9,5 Punkte, stellt 5 von 6 Siegern. | #54 CANCER'S DEADLINE: 2036 (2.241), #49 5 YEARS … (5.295) | **belegt** |
| **B2 Ankunft** | Bildtext sagt, dass das große Ereignis jetzt da ist oder beginnt: ARRIVING, JUST ARRIVED, HAS STARTED, HAS BEGUN, IS DUE, STOPS HERE. | 10.122 gegen 2.421 (6/43, p = 0,01). Klickrate 6,8 gegen 4,8 %. Schwächster Film 6.138. T&C: +5,8 Punkte, Sieger in 6 von 7 Tests. | Keiner unter 6.000, aber #8 und #67 ohne zweite Welle | wahrscheinlich |
| **B3 Höchstens 3 Wörter** | Bildtext hat 1–3 Wörter (Zahl = 1 Wort). | Zwischen Filmen schwach: 3.505 gegen 2.953 (20/29, p = 0,11), Klickrate 5,5 gegen 4,8 %. **T&C klar:** in 16 von 20 Tests liegt die Kurz-Variante vorn, +6,0 Punkte, p = 0,001, 13 Sieger. | #24, #78, #68 (längere Variante vorn) | **belegt** (im Test), Größe klein |
| **B4 Bewohnte Szene** | Hauptmotiv zeigt mindestens zwei Menschen oder einen bewohnten Ort (Straße, Stadt mit Details), kein Einzelobjekt. | 20.614 gegen 2.421 (6/43, p = 0,003). Klickrate 7,1 gegen 5,0 %. | #68 Läufer (3.104), #55 Warteschlange (Klickrate 4,8 %). Im T&C #74 verlor „YOUR STREET IN 2050“ (auch Szene). Fast deckungsgleich mit den Szenario-Themen. | Vermutung |
| **B5 Verneinung/Abwertung** | Bildtext enthält NOT, N'T, NOTHING oder sagt, dass etwas schlechter wird (DUMBER, HITTING A WALL). | 1.056 gegen 4.180 (7/42, p = 0,002). Klickrate 3,6 gegen 5,4 %. Kein Film über 2.200. T&C: −7,5 Punkte, hinten in 6 von 9 Tests. | #13 AI WON'T STOP. gewann seinen Test (38,0) | wahrscheinlich |
| **B6 Detail statt Folge** (nur T&C) | Bildtext nennt den Mechanismus oder ein Detail statt der Folge für den Zuschauer (AI PROOF: 250,000 PAGES, AI IS BUILDING AI, BRAIN CELLS PLAYED DOOM, PRICES VANISH. LAND STAYS., AI TURNS ELEPHANTS INTO MAMMOTHS). | T&C: −6,8 Punkte, hinten in 7 von 8 Tests, nie Sieger. | Liste nachträglich gebildet | Vermutung |

**Verworfen:**
- **Helligkeit/warmes Licht.** Gemessen an allen 49 Bildern (Anteil heller Gold-Pixel): Zusammenhang mit Reichweite −0,01, mit Klickrate +0,01. Die Beobachtung „Treffer sind heller“ stimmt nicht; #79 und #1 sind unter den dunkelsten.
- **Frage im Bildtext.** Live nur 3 Filme. Im T&C im Mittel −6,9 Punkte, aber das kommt fast ganz aus einem Test (#14); Median −1,0, in 3 von 6 Tests vorn. Kein Nachweis.
- **Du/Wir im Bildtext.** Zwischen Filmen sieht es schlecht aus (1.243 gegen 4.004, 7/42). Im T&C aber kein Effekt (−0,2 Punkte, 8 von 14 vorn). Der Abstand kommt also vom Thema dieser Filme, nicht vom Wort.
- **Irgendeine Ziffer.** Schwächer als der Zeitanker (T&C +3,6, 8 von 12). Es ist das Jahr, nicht die Zahl an sich.
- **Person im Bild.** 3 Filme, kein Unterschied in Reichweite (3.687 gegen 3.214).

### 2.2 Titel

| Merkmal | Definition | Effekt | Gegenbeispiele | Stärke |
|---|---|---|---|---|
| **T1 Zeitangabe** | Titel enthält Jahr, Datum oder Frist (2050, 2037, by 2027, Next Year, 5 Years, This Friday, 10-Year). | 17.233 gegen 2.421 (8/41, p = 0,005); ab 6.11. 17.233 gegen 4.041 (p = 0,04). Klickrate 6,2 gegen 4,8 %. | #68 by 2027 (3.104), #54 (2.241), #49 (5.295): 3 von 8 unter 6.000 | wahrscheinlich |
| **T2 Personenname** | Titel nennt eine Person oder ihr Amt als Sprecher (Elon, Sam Altman, Bill Gates, Pope, Ilya, Harari, Meta's AI Chief). | Reichweite im Median nicht schlechter (8.124 gegen 3.028, 7/42). Aber: Tag 1 hoch, dann Schluss. Tag 3–7 ÷ Tag 1 = 0,23 gegen 0,99 (ab 6.11., p = 0,02). Bester Personen-Film 12.397; unter den 7 Filmen über 18.000 ist keiner. | #66 Altman mit Welle (2,5) | wahrscheinlich: fester Boden, niedrige Decke |
| **T3 KI als Handelnde** | Titel beginnt mit AI / Superintelligence / AGI als Subjekt und einem Vorgang („AI Is Speeding Up Science“). | 2.165 gegen 3.687 (14/35, p = 0,22). | #25 (28.421), #31 (18.612), #3, #18 | Vermutung, eher schwach |
| **T4 Folge statt Detail** (nur T&C) | Titel sagt das große Ergebnis in einfachen Wörtern statt Detail, Metapher oder Eigenname. | Von 17 Tests mit Titelwechsel zeigen 7 das Muster klar (#75, #79, #71, #67, #55, #31, #59), 1 zeigt das Gegenteil, der Rest keinen klaren Unterschied. Beispiele: „Superhuman AI Is Coming Next Year“ 42,8 gegen „AI Is Now Building the Next AI“ 26,4; „Meta's AI Chief Says …“ 45,4 gegen „AI Wrote a Proof No Human Can Read …“ 24,2; „2050 If We Get AI Wrong“ 43,8 gegen „Russian Roulette“ 27,3. | #78: Variante mit Namen „Ilya Sutskever Says …“ führt (38,8). Von Hand beurteilt. | Vermutung bis wahrscheinlich |

Zusatz: Tests, die auch den Titel wechseln, haben fast doppelt so große Abstände wie reine Bild-Tests (Spannweite im Median 12,6 gegen 6,9 Punkte). Der Titel bewegt also mehr als eine Bild-Variante desselben Motivs.

**Verworfen:**
- **Du/Your im Titel:** 4.668 gegen 2.953 (8/41, p = 0,5); ab 6.11. 5.295 gegen 6.083. Kein Effekt.
- **Titellänge:** Zusammenhang 0,00 (alle Titel liegen zwischen 18 und 54 Zeichen).
- **Verneinung im Titel:** 2.115 gegen 3.666, ab 6.11. umgekehrt. Kein Effekt; „Won't Grow Old“ und „Won't Die“ sind Treffer. Anders als im Bildtext.

### 2.3 Thema

| Merkmal | Definition | Effekt | Gegenbeispiele | Stärke |
|---|---|---|---|---|
| **Th1 Gesamtbild/Zeitplan** | Der Film beantwortet „Wann kommt Superintelligenz?“ oder „Wie sieht die Welt danach aus?“ als Ganzes (Ankunft, Singularität, Leben im Jahr X, mögliche Enden), nicht einen Teilaspekt. | 12.397 gegen 2.114 (13/36, p < 0,001); ab 6.11. 17.233 gegen 3.646 (p = 0,004). Klickrate 6,7 gegen 4,5 %. Schwächster Film 2.953* (#77, erst 2 Tage). | #49 (5.295), #77*, #8 und #1 ohne Welle | **belegt** |
| **Th2 Einzel-Technik** | Thema ist eine einzelne Technik oder ein Forschungsfeld (Roboter, Biocomputer, Mammut, Tiersprache, Physik-Grenzen, KI-Firmen, Regelwerk). | 919 gegen 4.668 (9/40, p = 0,004). Klickrate 3,6 gegen 5,5 %. Bester Film 4.320. | keiner über 4.400 | **belegt** (negativ) |
| **Th3 Bereich** | Genau ein Bereich je Film (siehe Tabelle unten). | Gesamtbild 12.397 · Leben/Gesundheit 14.593 (nur 3 Filme) · Arbeit/Geld 3.682 (von 324 bis 28.421) · Macht/Politik 2.115 (bester 9.695) · Technik 1.242 · Psyche/Betrug 699 (bester 1.056) | Arbeit/Geld streut am stärksten: #25 Treffer, #2/#9/#19 Flops | wahrscheinlich |
| **Th4 Tonfall** | Hoffnung/Lösung (H), Warnung (W), Neutral/Nachricht (N), nach `kommentare-und-mission.md`. | Ab 6.11.: H 4.808 (14), N 8.910 (12), W 2.112 (7). Klickrate 5,5 / 5,4 / 4,2 %. Nicht gesichert (p ≈ 0,2). Direktes Paar: 2050 Right 127.468, 2050 Wrong 15.854*. | Größter Warnfilm #25 (28.421) | Hoffnung ist kein Nachteil: wahrscheinlich. Mehr nicht. |
| **Th5 Wiederholung** | Dieselbe Themenfamilie lief in den 21 Tagen davor schon (z. B. #79 nach #74, #66 nach #27, #41 nach #25, #49 nach #23/#31). | Start nicht schlechter (Tag 1 Median 8.517 gegen 5.976 normal). Aber Tag 3–7 ÷ Tag 1 = 0,28 gegen 0,91 (6/20, p = 0,12), und 6 von 7 blieben unter ihrem Vorgänger. | #66 mit Welle; Vorgänger waren Treffer, Rückfall ist teils normal | Vermutung |

| Bereich | Filme | Reichweite Median | kleinster – größter | Klickrate | Abos je 1.000 |
|---|---:|---:|---|---:|---:|
| Gesamtbild/Zeitplan | 13 | 12.397 | 2.953 – 127.468 | 6,7 % | 3,3 |
| Leben/Gesundheit | 3 | 14.593 | 2.241 – 48.088 | 5,6 % | 3,5 |
| Arbeit/Geld | 12 | 3.682 | 324 – 28.421 | 5,4 % | 5,3 |
| Macht/Politik/Firmen | 11 | 2.115 | 375 – 9.695 | 4,2 % | 2,7 |
| Technik/Wissenschaft | 7 | 1.242 | 479 – 4.320 | 4,4 % | 3,7 |
| Psyche/Betrug | 3 | 699 | 368 – 1.056 | 3,1 % | 0,9 |

**Verworfen:**
- **„Persönlicher Einsatz“ allein** (Kern betrifft Körper, Arbeit, Geld, Kinder, Alltag des Zuschauers): 4.668 gegen 2.953 (20/29, p = 0,48). In der Gruppe liegen sechs Flops (#2, #11, #15, #19, #65, #88). Der Du-Bezug trägt nur zusammen mit Zeitanker oder Gesamtbild.
- **Kombination, die trägt:** Gesamtbild **und** Zeitangabe (Bild oder Titel): Median 21.994 (6 Filme). Gesamtbild ohne Zeit: 7.846 (7). Zeit ohne Gesamtbild: 8.849 (4). Keins von beiden: 1.983 (32).

### 2.4 Skript

Wichtig: Skript-Merkmale hängen mit der Bindung zusammen, nicht mit der Reichweite. Die Bindung ist seit Oktober gestiegen, also steckt in jedem Vergleich auch „alt gegen neu“.

| Merkmal | Definition | Effekt | Gegenbeispiele | Stärke |
|---|---|---|---|---|
| **S1 Du-Szene in den ersten 30 s** | In den ersten rund 75 Wörtern steht der Zuschauer selbst an einem Ort oder tut etwas („You wake up“, „Your phone buzzes“, „Think of something you did at work last week“). Bloßes „you“ ohne Szene zählt nicht. | Halt 0:30: 72,6 gegen 69,7 % (21/28, p = 0,01); ab 6.11. 73,0 gegen 70,2 % (p = 0,05). Halt 1:00: 59,5 gegen 55,6 %. | #6 (62,3), #65 (65,9) trotz Szene; #22 ohne Szene Treffer | wahrscheinlich |
| **S2 Nach dem Hook im Bild bleiben** | Zwischen 0:30 und 1:00 (Wörter 75–165) bleibt der Text in der Szene, beim angekündigten Fall oder startet die angekündigte Liste. Gegenteil: Rückblick, Vorstellung der Quelle, Statistik, Erklärung. | Verlust 0:30→1:00: 10,0 gegen 13,0 Punkte (14/35, p = 0,004). Halt 1:00: 63,2 gegen 55,5 %. Ab 6.11. kleiner: 10,6 gegen 11,6 (p = 0,18). | #55 verliert 18 Punkte trotz Bild; #67 nur 7,8 trotz Quellen-Vorstellung. Von Hand und im Nachhinein codiert. | wahrscheinlich |
| **S3 Abo-Aufruf in der Mitte** | „subscribe“ zwischen 25 und 80 % des Textes. | Eigene Messung an allen 36 Filmen mit Aufruf: In den rund 30 s um den Aufruf fällt die Kurve in **33 von 36** Filmen stärker als davor und danach, im Median +1,0 Punkt (p < 0,001). Größte Knicke: #74 +4,7, #18 +2,7, #23 +2,3. | #25, #28, #70 ohne Knick. Aufruf fällt oft mit Kapitelwechsel zusammen. | **belegt** (Knick), Größe klein: etwa 3 von 100, die noch zusehen |
| **S4 Inhaltsangabe im Hook** | „In the next ten minutes …“, „Let me show you …“ in den ersten 60 s. | Verlust 0:30→1:00: 16,4 gegen 11,6 Punkte (7/42, p = 0,17). Alle 7 Fälle liegen vor dem 30.10. | #7 ohne Schaden | Vermutung, bereits abgestellt |
| **S5 Zitat/Clip vor 0:30** | Zitatkarte oder O-Ton in den ersten rund 75 Wörtern. | Halt 0:30: 66,6 gegen 71,2 % (5/44, p = 0,05). Alle 5 Fälle früh; damaliger Normalwert 68,7. | #8 (71,9) | Vermutung |
| **S6 Beginn des Lösungsteils** (nur 16 Filme, aus `bindung-skript.md`) | Zeitpunkt des ersten Satzes, der zeigt, wie es gut ausgehen kann. | Starke Filme: Beginn im Mittel bei 8:01 (77 % der Laufzeit), dort noch 30 % der Zuschauer. Je später, desto weniger sehen ihn; die Kurve ist dort flach, der Teil selbst vertreibt niemanden. | #22: Beginn 4:18, trotzdem nur 27 % (großer Verlust in Minute 1) | wahrscheinlich |

**Verworfen:**
- **Liste/Countdown als Rückgrat:** Halt bei 75 % der Laufzeit 30,2 gegen 30,2 % (10/39). Kein Unterschied. Im Einzelfall (#25, #71) ziehen neue Plätze kurz an, nach Platz 1 fällt die Kurve.
- **Filmlänge:** fast alle 10–11 Minuten, kein Zusammenhang.
- **Erster Satz = Titel:** seit Film 18 fast immer erfüllt, unterscheidet nicht mehr.
- **Zahlen-Dichte, Rückblenden, kurze O-Töne im Mittelteil:** laut `bindung-skript.md` kein Effekt; nicht erneut geprüft.

### 2.5 Codierung aller Filme (Auszug; vollständig in `merkmale-codierung.csv`)

x = Merkmal trifft zu. Sortiert nach Reichweite. * = noch keine vollen 7 Tage.

| Nr | Titel | Reichw. | CTR | B1 Zeit | B2 Ankunft | B3 ≤3 W. | B4 Szene | B5 Vern. | T1 Zeit | T2 Person | T3 KI-Subj. | Th1 Gesamt | Th2 Technik | Bereich | Typ | S1 Du-Szene | S2 im Bild | S3 Liste | S4 Abo Mitte |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 74 | Your Life in 2050 If We Get AI Rig | 127.468 | 6,9 | x | · | x | x | · | x | · | · | x | · | Gesamtbild/Zeitplan | H | x | x | · | x |
| 22 | The Singularity Was Predicted for  | 66.344 | 8,8 | x | x | · | · | · | x | · | · | x | · | Gesamtbild/Zeitplan | N | · | · | · | · |
| 20 | The First Generation That Won't Gr | 48.088 | 7,4 | x | x | x | x | · | · | · | · | · | · | Leben/Gesundheit | H | x | · | · | x |
| 25 | AI Is Taking Jobs in This Order | 28.421 | 6,3 | · | · | x | · | · | · | · | x | · | · | Arbeit/Geld | W | x | · | x | x |
| 23 | A Day in 2037 With Superintelligen | 25.375 | 7,3 | x | · | x | x | · | x | · | · | x | · | Gesamtbild/Zeitplan | H | x | x | · | x |
| 71 | MIT's 12 Possible Endings for AI | 23.253 | 5,2 | · | · | · | · | · | · | · | · | x | · | Gesamtbild/Zeitplan | N | x | x | x | x |
| 31 | Superhuman AI Is Coming Next Year | 18.612 | 5,5 | x | · | x | · | · | x | · | x | x | · | Gesamtbild/Zeitplan | N | · | x | x | x |
| 79 | Your Life in 2050 If We Get AI Wro | 15.854* | 7,2 | x | · | x | x | · | x | · | · | x | · | Gesamtbild/Zeitplan | W | x | x | · | x |
| 73 | The First Generation That Won't Di | 14.593* | 5,6 | x | · | · | · | · | · | · | · | · | · | Leben/Gesundheit | H | x | · | · | x |
| 67 | Meta's AI Chief Says Superintellig | 12.397 | 6,8 | · | x | x | · | · | · | x | · | x | · | Gesamtbild/Zeitplan | N | · | · | x | x |
| 27 | Why Elon Says Saving Money Is Poin | 11.415 | 7,2 | · | · | x | · | · | · | x | · | · | · | Arbeit/Geld | H | x | · | · | x |
| 66 | Sam Altman Says Everything Will Ge | 11.170 | 5,3 | · | · | · | · | · | · | x | · | · | · | Arbeit/Geld | H | · | · | · | x |
| 3 | AI Progress Is Going Vertical | 10.901 | 7,5 | · | · | · | · | · | · | · | x | x | · | Gesamtbild/Zeitplan | N | · | · | · | · |
| 18 | AI Will End Capitalism | 10.072 | 5,9 | · | · | · | · | · | · | · | x | · | · | Arbeit/Geld | N | · | · | · | x |
| 55 | The AI You're Not Allowed to Use | 9.695 | 4,8 | · | · | · | x | · | · | · | · | · | · | Macht/Politik | N | x | x | · | x |
| 41 | Bill Gates Changed His Mind About  | 8.124 | 5,8 | · | · | · | · | · | · | x | · | · | · | Arbeit/Geld | N | · | · | · | x |
| 75 | Our Minds Aren't Ready for Superin | 7.846* | 6,1 | · | x | · | · | · | · | · | · | x | · | Gesamtbild/Zeitplan | W | x | · | · | x |
| 1 | The Arrival of Superintelligence | 6.721 | 6,7 | · | x | · | · | · | · | · | · | x | · | Gesamtbild/Zeitplan | N | · | · | · | · |
| 8 | How to Survive the Singularity | 6.138 | 6,2 | · | x | · | · | · | · | · | · | x | · | Gesamtbild/Zeitplan | H | · | · | · | · |
| 49 | You Have 5 Years to Get Ready for  | 5.295 | 5,6 | x | · | · | · | · | x | · | · | x | · | Gesamtbild/Zeitplan | H | · | x | · | x |
| 24 | AI Is Starting to Understand Anima | 4.320 | 4,6 | · | · | x | · | · | · | · | x | · | x | Technik/Wissenschaft | H | · | · | · | x |
| 76 | What Your Kid Should Learn Instead | 4.041 | 5,2 | · | · | · | · | · | · | · | · | · | · | Arbeit/Geld | H | x | · | · | x |
| 78 | What Did Ilya See? | 3.687 | 5,5 | · | · | x | · | · | · | x | · | · | · | Macht/Politik | N | · | x | · | x |
| 28 | They're Using AI to Save the World | 3.646 | 4,4 | · | · | · | · | · | · | · | · | · | x | Technik/Wissenschaft | H | · | x | · | x |
| 5 | You Don't Have to Work Anymore | 3.323 | 5,6 | · | · | x | · | · | · | · | · | · | · | Arbeit/Geld | H | x | · | · | · |
| 68 | The AI Race Will Be Decided by 202 | 3.104 | 4,2 | · | · | x | x | · | x | · | · | · | · | Macht/Politik | N | · | · | x | x |
| 77 | AGI: The Final Human Invention | 2.953* | 4,8 | · | · | · | · | · | · | · | x | x | · | Gesamtbild/Zeitplan | N | x | · | · | x |
| 59 | A Superintelligence Lab Goes Publi | 2.421 | 4,8 | · | · | x | · | · | · | · | · | · | · | Macht/Politik | N | x | · | · | x |
| 69 | Europe Can Win the AI Race | 2.378 | 5,4 | · | · | x | · | · | · | · | · | · | · | Macht/Politik | H | · | · | · | x |
| 54 | AI Just Gave Disease a 10-Year Dea | 2.241 | 5,6 | x | · | x | · | · | x | · | x | · | · | Leben/Gesundheit | H | x | · | · | x |
| 13 | The AI Bubble Could Pop. Superinte | 2.115 | 3,9 | · | · | x | · | x | · | · | · | · | · | Macht/Politik | N | · | · | · | x |
| 70 | Harari's Biggest Fear About AI Isn | 2.112* | 4,2 | · | · | · | · | · | · | x | · | · | · | Macht/Politik | W | x | · | · | x |
| 10 | Superintelligence Is Getting a Bod | 2.089 | 5,0 | · | · | · | · | · | · | · | x | · | x | Technik/Wissenschaft | N | · | · | · | · |
| 4 | 1,000,000 Geniuses are joining the | 1.877 | 5,4 | · | · | x | · | · | · | · | · | · | · | Arbeit/Geld | H | · | · | · | · |
| 14 | A Few People Control Superintellig | 1.445 | 3,7 | · | · | · | · | · | · | · | · | · | · | Macht/Politik | W | · | · | · | x |
| 63 | The Pope Says AI Won't Save You | 1.309 | 3,7 | · | · | · | · | x | · | x | · | · | · | Macht/Politik | W | · | · | · | x |
| 15 | AI Isn't Giving Us Free Time | 1.243 | 3,6 | · | · | · | · | x | · | · | x | · | · | Arbeit/Geld | W | · | · | · | x |
| 21 | The Rise of Biocomputers | 1.242 | 3,6 | · | · | · | · | · | · | · | · | · | x | Technik/Wissenschaft | N | · | · | · | x |
| 6 | We're Falling for AI That Feels No | 1.056 | 3,1 | · | · | x | · | x | · | · | · | · | · | Psyche/Betrug | W | x | · | · | · |
| 88 | The NSA and 8 Tech Giants Just Sou | 1.046* | 3,6 | · | · | · | · | · | · | · | · | · | · | Macht/Politik | W | x | · | · | x |
| 29 | AI Is Bringing Back the Mammoth | 919 | 3,3 | · | · | · | · | · | · | · | x | · | x | Technik/Wissenschaft | H | x | · | · | x |
| 11 | AI Is Making Us Dumber. It Doesn't | 699 | 3,6 | · | · | x | · | · | · | · | x | · | · | Psyche/Betrug | W | · | · | · | · |
| 16 | AI Is Speeding Up Science | 691 | 4,9 | · | · | · | · | · | · | · | x | · | x | Technik/Wissenschaft | H | · | x | · | x |
| 19 | How to Survive the AI Crash | 625 | 3,6 | · | · | x | · | · | · | · | · | · | · | Arbeit/Geld | H | · | x | x | x |
| 9 | One Person With AI Now Does the Wo | 533 | 3,6 | · | · | · | · | · | · | · | · | · | x | Arbeit/Geld | H | · | · | x | · |
| 7 | AI Is About to Hit the Limits of P | 479 | 3,4 | · | · | · | · | · | · | · | x | · | x | Technik/Wissenschaft | N | · | x | · | · |
| 17 | The Rules Written for an AI's Mind | 375 | 2,2 | · | · | · | · | · | · | · | · | · | x | Macht/Politik | N | · | x | x | · |
| 65 | AI Can Now Call You in Your Mom's  | 368 | 2,1 | · | · | · | · | x | · | · | x | · | · | Psyche/Betrug | W | x | x | x | x |
| 2 | The Plan to Give Everyone a Share  | 324 | 4,1 | · | · | · | · | · | · | · | · | · | · | Arbeit/Geld | H | x | · | x | · |
---

## 3. Alte Hypothesen H1–H8 gegen die neuen Daten

| Nr | Hypothese | Urteil | Begründung |
|---|---|---|---|
| H1 | Persönliche Zukunftsthemen holen mehr Abos als System-Themen | **widerlegt** | Abos je 1.000 Aufrufe: persönlich 3,6 gegen 3,4 (20/29); ab 6.11. 3,5 gegen 3,1. Kein Abstand. Die Abo-Rate sinkt im ganzen Kanal (5,5 → 3,3 → 2,7), vermutlich weil Aufrufe seit Mitte November großzügiger gezählt werden. |
| H2 | 3-Wort-Feststellung schlägt Frage und Konjunktiv | **zur Hälfte bestätigt** | „Höchstens 3 Wörter“ gewinnt im T&C in 16 von 20 Tests (+6 Punkte). „Frage verliert“ ist nicht belegt (3 von 6 Tests vorn). |
| H3 | Wiederholung binnen 2–3 Wochen bremst | **in der alten Form widerlegt, neu offen** | Messgröße war Tag 1: Wiederholer starten nicht schlechter (8.517 gegen 5.976). Sie bekommen aber seltener eine zweite Welle (0,28 gegen 0,91, 6 Fälle). |
| H4 | Die zweite halbe Minute ist das größte Leck | **bestätigt, und es wird kleiner** | Verlust 0:30→1:00 von 14,5 auf 9,4 Punkte gesunken, Halt 1:00 von 54 auf 64 %. Ziel ≥ 60 % erreichen 7 der 8 Dezember-Filme. Die Reichweite hat das nicht bewegt. |
| H5 | Der Schluss-Abo-Aufruf löst den Abgang aus | **eher widerlegt** | Abfall in den letzten Prozent vor dem Ende: 2,8 Punkte mit Schluss-Aufruf (37 Filme), 2,2 ohne (12 Filme), p = 0,09. Der Großteil ist normales Abschalten. Belegt ist dagegen der Knick beim Aufruf in der **Mitte** (S3). |
| H6 | Älteres TV-Publikum bevorzugt ruhigere Filme | **offen** | TV-Anteil stabil bei rund 30 % (Treffer 37 %, Flops 25 %). TV-Anteil hängt mit Reichweite zusammen (0,50), nicht mit Bindung (0,19). „Ruhiger“ wurde nie getestet. |
| H7 | Technikthemen ziehen nur mit Du-Bezug | **erster Teil bestätigt, zweiter widerlegt** | Einzel-Technik: 9 Filme, keiner über 4.400. Der Du-Bezug rettet sie aber nicht: #29 Mammut (Du-Szene, 919), #88 Verschlüsselung („your bank“, 1.046*), #54 Krankheit (2.241). |
| H8 | Zeitraum-Szenarien ziehen | **bestätigt** | #23 (25.375), #74 (127.468), #79 (15.854*): 3 von 3 über 15.000. #49 „5 Years“ ist ein Ratgeber, kein Szenario, und blieb bei 5.295. |

---

## 4. Höchstens drei Änderungen für die nächsten Filme

**Änderung 1 · Verpackungs-Regel: Zeit, kurz, keine Verneinung.**
Jedes Thumbnail bekommt höchstens 3 Wörter und entweder eine Jahreszahl/ein Datum oder eine Ankunfts-Feststellung. Keine Verneinung, kein Detail, das Vorwissen braucht. Der Titel nennt die große Folge, nicht den Mechanismus. Im Test & Compare drei wirklich verschiedene Motive, eines davon ohne Zeitanker als Gegenprobe.
- Messgröße: Klickrate nach 48 Stunden (Studio) und Anteil der Filme mit ≥ 10.000 engaged views in 7 Tagen. Ausgangswert ab 6.11.: Klickrate im Median 5,4 % (Lifetime), 11 von 26 Filmen ≥ 10.000.
- Abbruch: nach 8 Filmen, wenn die Klickrate im Median nicht über 5,8 % liegt oder weniger als 4 von 8 die 10.000 erreichen. Dann war der Zeitanker ein Themen-Effekt und kein Bild-Effekt.

**Änderung 2 · Themen-Mix pro Woche festlegen.**
Von 7 Filmen mindestens 4 aus „Gesamtbild/Zeitplan“ oder „Leben/Gesundheit“, jeweils mit einem Datum und einer Folge für den Zuschauer. Höchstens 1 Personen-Titel (als sicherer Tag-1-Film, nicht als Treffer-Versuch). Kein Einzel-Technik-Film und kein Psyche/Betrug-Film ohne Zeitanker. Dieselbe Themenfamilie frühestens nach 3 Wochen wieder.
- Messgröße: Median engaged views in 7 Tagen je Woche (Ausgangswert 5.300) und Anteil der Filme mit zweiter Welle, also Tag 3–7 ÷ Tag 1 ≥ 1 (Ausgangswert 12 von 32).
- Abbruch: nach 14 Filmen, wenn die Gesamtbild-Filme im Median unter 8.000 bleiben (bisher 12.400). Das hieße, das Publikum ist mit dieser Familie gesättigt.

**Änderung 3 · Abo-Aufruf aus der Mitte nehmen und die Lösung früher anfangen lassen (im Wechsel testen).**
Zehn Filme, im Wechsel: jeder zweite ohne Abo-Aufruf in der Mitte (nur am Schluss). In allen zehn steht der erste Lösungs-Satz spätestens bei 60 % der Laufzeit statt bei 77 %, als Teil der Geschichte und nicht als Ratgeber-Liste am Ende.
- Messgröße: Halt bei 75 % der Laufzeit (Ausgangswert 30 %, Dezember 34 %) und Abos je 1.000 Aufrufe (Dezember 2,7).
- Abbruch: nach 10 Filmen. Aufruf bleibt draußen, wenn die Filme ohne ihn bei 75 % mindestens 1 Punkt besser halten und die Abo-Rate nicht unter 2,2 fällt; sonst kommt er zurück. Der frühe Lösungsteil wird zurückgenommen, wenn der Halt bei 75 % unter 30 % fällt.

Bewusst **nicht** vorgeschlagen: weitere Arbeit am Einstieg. Der Halt bei 1:00 ist um 10 Punkte gestiegen, ohne dass sich die Reichweite bewegt hat. Der Hebel liegt vor dem Klick.

---

## 5. Missions-Befund

Zwei Drittel der Zuschauer sehen den Lösungsteil nie: Er beginnt bei den starken Filmen im Mittel bei 8:01 von gut 10 Minuten, dort sind noch 25–37 % da, und der Halt bei drei Vierteln der Laufzeit steht seit Oktober bei rund 30 % (Dezember 34 %). Trotzdem erfüllen die Treffer die Mission in Köpfen gerechnet weit besser: Bei #74 sahen grob 47.000 Menschen das letzte Viertel, bei den acht schwachen Filmen je 100–400. In den Kommentaren überwiegt Hoffnung die Angst (13 gegen 9 %), aber ein Drittel widerspricht (34 %, mit der Hälfte aller Likes), und zwar meist mit „die Mächtigen teilen nicht“ und „der Mensch ist nicht so“, nicht mit „KI ist gefährlich“. Lösungsfilme lösen mehr Widerspruch aus als Warnfilme (43 gegen 18 %), aber nicht mehr Hoffnung, und nur rund 3 % der Kommentare fragen, was man tun kann. Der Lösungsteil erreicht also zu wenige, kommt zu spät und beantwortet den häufigsten Einwand (wer sorgt dafür, dass geteilt wird?) noch nicht sichtbar genug. Kommentierende sind dabei nicht das Publikum: Wer widerspricht, schreibt eher.

---

## 6. Was diese Analyse nicht kann

- **Kleine Zahl, viele Versuche.** 14 Treffer, davon 5 sehr große. Nimmt man #74 heraus, bleiben alle Reihenfolgen gleich, aber die Abstände schrumpfen.
- **Verwobene Merkmale.** B1, B4, T1 und Th1 treffen bei den größten Filmen gleichzeitig zu. Getrennt belegt ist per T&C nur: Jahr im Bild, Kürze, Verneinung, Folge statt Detail.
- **Alt gegen neu.** Kanalgröße, Skript-Regeln und Zählweise (Mitschauer am TV seit etwa 16.11.) haben sich geändert. Deshalb der Zweitvergleich ab 6.11.
- **Lifetime-Klickrate** ist teils Folge der Ausspielung. Die 48-Stunden-Klickrate je Film wäre sauberer; sie liegt nicht für alle Filme vor.
- **Dezember-Filme** haben keine vollen 7 Tage, #77 und #70 nur 2–3.
- **Handcodierung** durch eine Stelle, in Kenntnis der Ergebnisse. Die Definitionen oben sind so geschrieben, dass eine zweite Person sie nachcodieren kann; das sollte einmal geschehen.
- **Zeitstempel für S3** sind aus der Wortposition geschätzt (± etwa 10 s), nicht gemessen.
