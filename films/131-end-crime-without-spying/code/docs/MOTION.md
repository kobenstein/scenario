# Film 131 · I Asked 3 AIs to End Crime Without Spying · Bewegungsplan

Stand 30.12.2026, auf der Zeitachse der echten Stimme (18:28 Minuten). Das Skript v10 ist freigegeben (Jakob, 30.12.: „wenn das feedback eingearbeitet ist kannst du ganzen kriminalfilm bauen bitte“).
Gezeichnet wird mit dem Bausatz (`bausatz/`, Stil von #123) und den gemeinsamen Dingen dieses Films (`lib/f131_teile.mjs`).
Bildliste: `docs/shots.md`, erzeugt mit `python3 ../../../bausatz/shotliste.py` aus `audio/timing.json` und `docs/pictures.tsv`. 305 Zeilen, davon fünf echte Clips.

## Leitgedanke
*Sicherheit kommt nicht vom Zusehen, sondern davon, dass jemand abhebt.* Die Kamera schaut und tut nichts. Die Nachricht sieht nichts und hilft.

## Leitbild (Thumbnail A), nur an vier Stellen
Eine Überwachungskamera, groß wie ein Schiff, mit goldenem Tuch um das Objektiv, über einer nächtlichen Wohnstraße. Darunter gehst du winzig im gelben Mantel nach Hause, und am Ende der Straße steht die warme Sprechblase.
1. **H.01:** Kamera riesig, Blase klein.
2. **H.18:** Die Kamera beugt sich über dich, du schaust hinauf.
3. **4.18:** dieselbe Straße, aber das Haus steht vorn, und sein Oberlicht ist dunkel. Wendepunkt.
4. **S.12:** Die Blase ist groß wie ein Mond, die Kamera ist klein geworden.

Thumbnail B (goldene Handschellen, ein Ring offen) ist **3.14**. Thumbnail C (geschlossenes Auge) ist **5.12**.

## Das goldene Tuch = die Regel
Es erzählt mit, was mit der Regel gerade geschieht. Nie nur Schmuck.
H.01 am Objektiv → H.08 rutscht ab, das Cyan-Auge geht auf → H.15, H.16 du bindest es fest, vier Stiche WATCHED · TRACKED · SCORED · LISTENED TO → 1.29 seine Rückseite → 3.18 zur Schnur gespannt, die Grenze vor der Treppe → 4.03 sitzt noch → **4.30, 5.01 hält die falsche Tür zu** → 5.04 du legst es vor die drei hin → 5.22 deckt den Mantel des Falschen → 5.32 dein Name im Saum → 6.01 du bindest es wieder um die Kamera → 8.02, S.03 überall → S.12.

## Weitere Fäden
- **Die Sprechblase:** H.01, H.02, H.09 (wird gelöscht) → 3.05 (alle haben dieselbe) → 4.18, 4.19 (home ist nur Fassade) → 5.28 (wird gehört) → 7.32, 7.34 (Kinder füllen sie) → S.11 bis S.17 → Endbild: Antwort „Home.“
- **Das halbrunde Oberlicht über der Tür** wirft einen Fächer aus Licht auf die Stufen. Hell heißt: hier ist es gut oder jemand hört zu. Dunkel in 4.18 und 4.30. In 7.21 werden seine elf Strahlen die elf Fragen. In 7.30 gehen vier von zehn an.
- **Die kleine Klinke:** 5.25 (zu hoch) → 5.27 (wächst unten ins Holz) → 5.29 → 7.37, 7.38 (aus echtem Holz) → 7.39.
- **Kleine Gummistiefel** stehen für das Kind: 5.21, 5.25, 5.34. Das Kind selbst sieht man erst, wenn ihm jemand hilft (7.17, 7.31, 7.32).
- **Sechsmal:** 6.10, 6.11 Stiefelspuren hin und zurück → 7.20 → 8.11 sieben Perlen → S.19 der siebte Anruf.
- **Schachteln:** 6.20 bis 6.28 → 8.12, 8.13 die Regale sind leer → S.05.
- **Werkstattzettel FIX IT OR PAY:** 2.04 → 8.18.

## Die drei KIs
Man erkennt sie sofort als Claude, ChatGPT und Gemini (Lino, 30.12.). Gezeichnet werden sie nur über `ki(ctx, name, x, y, r, …)` aus `lib/f131_teile.mjs`: eine Scheibe aus dunklem Glas mit Cyan-Rand, darauf das **Logo als dicke Plakette** aus dem gemeinsamen Satz (`aiLogo` in `bausatz/ai-figures.mjs`, derselbe für #129 bis #132). Beim ersten Auftritt je Station steht der Name dabei (CLAUDE · ASTRA mit CHATGPT darunter · GEMINI). **Unter jeder Scheibe bleibt so viel Platz frei, wie sie hoch ist**, falls Lino sich für die Figuren mit Logo als Kopf entscheidet, dann wird nur diese eine Funktion getauscht. In 5.27 wird aus einem Strahl von Claudes Logo der Türspalt. Ab H.16 tragen sie das goldene Tuch, wenn sie planen.

## Bewegung
| | |
|---|---|
| Tempo | ruhig, von der Stimme geführt; Sätze unter 2 s sind Beats im laufenden Bild, Sätze über 5 s haben zwei bis drei Beats auf ihr Wort; nach jeder Landung mindestens 0,8 s zum Lesen |
| Kurven | Kamera `q4`, Landungen `xo`, Überschwingen nur bei Dingen, die einrasten |
| Physik | Tuch weht und hat Gewicht, Papier federt, Türen sind schwer. Cyan-Licht gleitet ohne Anlauf und ohne Nachschwingen. **Was zusieht, gleitet. Was hilft, hat Hände und braucht einen Moment** |
| Stille | 4.16, 5.21 bis 5.23, 5.34 und 7.23 fast ohne Bewegung: nur Licht und Atem der Kamera |
| Schrift | auf Dingen (Wand, Straße, Tuch, Karte, Tafel). Unter y = 885 nichts |
| Übergänge | ein Ding aus Bild A wird zur Form in Bild B, 0,9 bis 1,5 s; harte Schnitte nur an den fünf Werbepausen und an Clips. Der Anfang steht in `docs/shots.md` hinter „⇐“ |

## Farben
Nachtblau = Welt · Gold = Menschen, Licht, Tuch, Blase · Cyan = Maschine und Kamera · Creme = Papier. Kein Rot. Gelb nur „du“, Orange nur die Person, die nach Hause geht (H.02, H.11, 1.08, S.16).

| Abschnitt | Das eine Licht | Farbwelt | Wow-Moment |
|---|---|---|---|
| Hook 0:00 | Straßenlampe und Sprechblase | Nachtblau, Bernstein, Cyan | **H.01** · **H.16** das Tuch |
| 1 Die vier Worte 0:53 | Cyan-Licht, dann kalter Morgen | Petrol, Stahl, nasser Asphalt | **1.06** Fäden in einer Hand · **1.26** Kameras drehen sich wie Sonnenblumen |
| 2 Fix it or pay 3:03 | Natriumlicht des Parkplatzes | Bernstein, Oliv, Violett | **2.10** Balken hoch wie ein Haus · **2.28** Schleuse |
| 3 Die Treppe in Baltimore 5:20 | tiefe Abendsonne auf Backstein | Terrakotta, Aprikose, Marmorweiß | **3.03** Platz · **3.14** Handschellen |
| 4 Drei Tafeln 7:13 | Lampe über der Tafel, ab 4.16 eine Stufe dunkler | Tafelgrün, Kreide, dann Nachtblau | **4.02** Berg · **4.18** das dunkle Oberlicht |
| 5 Das Nein 8:46 | Streifen unter einer Tür | Schwarzviolett, Gold | **5.12** drei Lider · **5.27** die kleine Klinke |
| 6 Sie wussten es 10:33 | Taschenlampe im Staub | Ocker, Schiefer | **6.20** Halle · **6.26** gegen den Sturm |
| 7 Die Tür von innen 13:13 | Scheinwerfer, dann Verandalicht im Regen | Türkis, Regenblau, warmes Holz | **7.09** Fahrt durch die Nacht · **7.28** das Telefon über der Schwelle |
| 8 Alle Anrufe zugleich 15:39 | Anbruch des Tages | Rosé, Gold, zartes Cyan | **8.01** · **8.12** |
| Schluss 16:42 | dieselbe Straße, dann ein warmer Abend | Nachtblau wird Aprikose | **S.12** Blase als Mond · **S.16** Heimweg ohne Angst |

**Mäntel, eine Farbe je Person** (`WHO`): du gelb, dunkles kurzes Haar · die Person auf dem Heimweg orange · der Junge aus Kapitel 7 dunkelblau, ohne Namen · Kym Worthy petrolfarbenes Kostüm, nur von hinten · die Frau an der Tür moosgrün · der junge Mann in Baltimore schiefergrau · die drei auf der Treppe: Mantel mit Marke, Strickmütze, Mappe · das Kind dunkles Violett · der Falsche hat keine Figur, nur Mantel, Ärmel oder Schatten. Alle anderen Indigo, Pflaume, Schiefer. Keine Porträts, keine Logos außer denen der drei KIs.

## Bau-Stationen
| Datei | Zeilen | Welle |
|---|---|---|
| `hook.mjs` | H.01 bis H.18 | 0, zuerst allein, erst nach Abnahme durch den Kritiker geht es weiter |
| `s1.mjs` | 1.01 bis 1.31 | 1 |
| `s2.mjs` | 2.01 bis 2.37 | 1 |
| `s3.mjs` | 3.01 bis 3.30 | 2 |
| `s4.mjs` | 4.01 bis 4.30 | 2 |
| `s5.mjs` | 5.01 bis 5.35 | 3 |
| `s6.mjs` | 6.01 bis 6.41 | 3 |
| `s7.mjs` | 7.01 bis 7.40 | 4 |
| `s8.mjs` | 8.01 bis S.25, Endbild | 4 |

## Nähte
| Grenze | letztes Bild | erstes Bild | Ding, das bleibt | Übergang |
|---|---|---|---|---|
| Hook → 1 | H.18 | 1.01 | Tuchende, quer von links oben nach rechts unten durch die Mitte | Station Hook: Das Tuch füllt am Ende das Bild. 1.01 beginnt mit dem Tuch und zieht es weg |
| 1 → 2 | 1.31 | 2.01 | dasselbe Auto von der Seite, Mitte (1240, 600), 620 breit | harter Schnitt |
| 2 → 3 | 2.37 | 3.01 | Reihe weißer Marmorstufen, Unterkante y = 800 | harter Schnitt |
| 3 → 4 | 3.30 | 4.01 | Unterkante der Tafel, y = 640 | harter Schnitt |
| 4 → 5 | 4.30 | 5.01 | Klinke mit Tuch, Mitte (960, 470) | harter Schnitt |
| 5 → 6 | 5.35 | 6.01 | das Tuch in deinen Händen, Mitte (960, 520) | harter Schnitt |
| 6 → 7 | 6.41 | 7.01 | Türrahmen, x 760 bis 1160, wird die dunkle Rückseite des Hauses | harter Schnitt |
| 7 → 8 | 7.40 | 8.01 | Lichtkante auf dem Gehweg, y = 700, wird der Horizont | harter Schnitt |
| 8 → S | 8.18 | S.01 | Werkstattzettel an der Schnur, Mitte (960, 430), wird das Pappschild | harter Schnitt nach der Werbepause |

## Übergangskarte
Hinter „⇐“ steht in jeder Bildzeile, aus welchem Ding des vorigen Bildes sie entsteht. Dasselbe Ding trägt nie zweimal. Ändert ein Bau-Agent einen Übergang, trägt er ihn hier ein.

| von | nach | was sich verwandelt |
|---|---|---|
| H.01 | H.02 | Die ganze Straße schrumpft in den Rahmen des Telefons, die Blase bleibt dieselbe Blase |
| H.02 | H.03 | Der Lichtteich der Laterne draußen richtet sich auf und ist der mittlere von drei Teichen genau von oben (die einzige Kreisöffnung des Hooks) |
| H.03 | H.04 | Die Straße mit dem Schatten rollt sich als Teppich auf, darunter liegt der dunkle Raum, die Rolle landet auf deiner Schulter |
| H.04 | H.05 | Die Rolle fällt, wird breit wie der Raum und rollt nach hinten aus: der Teppich ist der Boden, aus dem die Stadt aufsteht |
| H.05 | H.06 | Beat: das Schild END CRIME fällt an zwei Schnüren ins Bild |
| H.06 | H.07 | Die rechte Schnur des Schildes wird der Papierstreifen aus der Gemini-Scheibe, das Schild fällt aus dem Bild, die Kamera fährt nach rechts hinunter |
| H.07 | H.08 | Beat: das Tuch rutscht vom Objektiv, der Blick leuchtet Wort für Wort aus |
| H.08 | H.09 | Das fallende Tuch weht bildfüllend vorbei und gibt deinen Bildschirm frei |
| H.09 | H.10 | Der blinkende Schreibstrich wird rund und ist dein Punkt auf der Karte, die Tastenreihen werden Häuserblöcke |
| H.10 | H.11 | Der Punkt weitet sich zum Cyan-Kreis, die Karte kommt so nah, bis man auf der Straße steht |
| H.11 | H.13 | Beats: ein zweiter Kreis um dich, dann steigt die Kamera, die Spuren der beiden Kreise weben die Stadt zu |
| H.13 | H.14 | Das Gewebe bleibt Masche für Masche liegen und ist ein Vorhang, unter dessen Kante du stehst |
| H.14 | H.15 | Der aufgeribbelte Faden legt sich als Küstenlinie auf den Boden, die Kamera senkt sich mit |
| H.15 | H.16 | Das Tuch aus deiner Hand fliegt hinauf, strafft sich und ist die Leinwand vor dem riesigen Auge |
| H.16 | H.17 | Die Leinwand fällt nach vorn und liegt als Straße, die vier Nähte rücken auf die beiden Äste der Gabelung, das Auge weicht zurück an seinen Mast |
| H.17 | H.18 | Der Riss läuft bis in den Himmel, beide Hälften fahren auseinander, dahinter liegt die Straße vom Anfang |
| H.18 | 1.01 | Naht: das Tuch zieht quer von links oben nach rechts unten zu. `tuchBlende` steht bei t = 53,74 auf u = 1, 1.01 beginnt dort und lässt u auf 2 laufen |

## Genauigkeit
- **Nie zeigen:** Gewalt, Opfer, Kinder in Gefahr. Türen, Licht, Schatten, Telefon genügen. Keine Küchentische, Bäckereien, Kaffeetassen, Großmütter (Lino, 30.12.).
- 1.11: Die Firma wird im Film nicht genannt, nur LICENSE PLATE CAMERA CEO. 1.14: X und Y, SHERWOOD, ARKANSAS, FEBRUARY 2026. Kein lesbares echtes Kennzeichen, 1.16 ohne Waffe.
- 1.23: „no clear effect“ gilt für Gewalt, bei Parkhäusern helfen Kameras (1.22).
- 2.08: Den ganzen Plan hat noch niemand erprobt, UNTESTED. 2.09, 2.10: Marken ohne Logo, „some“. 2.15 ist eine Vermutung des Erzählers. 2.21: mindestens so oft besser wie schlechter.
- 3.03: weniger als 1 % der Einwohner, „most of the killings“. 3.25: „almost fifty years“, 3.26: LOOKS SET FOR, vor dem Upload neu prüfen. 3.27: fast die Hälfte.
- 4.01, 4.02, S.02: nur Schätzungen der drei KIs. 4.21: „about four in ten“ der ermordeten Frauen, durch Partner oder Ex. 4.27: 2024, nur etwa 1 von 4 angezeigt.
- 6.07 bis 6.13: eine einzige Stadt, Name nicht nennen. 9 von 10, im Schnitt sechsmal.
- 6.20: 2009, mehr als 11.000. 6.27: SUSPECTED bleibt stehen. 6.32, 6.33: ACCUSED bleibt stehen, der Chief wird nicht genannt.
- **7.01 bis 7.10: Die Familie bleibt anonym** (Jakob, 30.12.). Kein Name, kein Ort, kein Alter, kein Schläger, keine Verbindung nach Nashville. 7.11 beginnt eine neue Geschichte. Auch in Quellen und Beschreibung steht ihr Name nicht neben der Erzählung.
- 7.08: „charged with being drunk in public“. 7.14 bis 7.16: Alle Morde auf Rekord, die zu Hause etwa halbiert, kein Beweis für die Ursache. 7.30: eine Studie, „around forty percent“, Frauen durch Männer. 7.34, 7.35: etwa dreimal so viele erzählen es, nicht belegt, dass es aufhört.
- Alle Zitate Wort für Wort wie in `docs/shots.md`, mit Namen. 8.04 bis 8.06 ist eine von Astra erfundene Szene, SCENE BY ASTRA steht dabei.

## Nicht wiederholen
Ganze Liste am 30.12. gegen `films/MOTIVE.md` geprüft. Knapp daneben liegt:
- **Türen:** #126 hat eine tiefblaue mit Spion und die Wand aus Türen, #123 die goldene und den Türspalt als großes Bild, #120 Flaschengrün. Unsere sind schlichte helle Holztüren mit halbrundem Oberlicht. In 5.21 ist das Licht unter der Tür nur ein matter Streifen am Bildrand.
- **Drehender Chefsessel mit Maschine:** #111. Darum ein Hochsitz wie beim Bademeister (1.25).
- **Lostrommel:** #118. Darum ein Rubbellos (2.18). **Garderobe mit leeren Haken:** #113. Darum Schatten (4.21). **Badewanne mit Abfluss:** #129. Darum eine Regentonne (2.25). **Planet als Eisberg:** #113. Darum ein Berg aus Papier (4.02).
- **Aktenfeld und Archivwände:** #110, #118. Unsere Halle in Detroit sieht man aus dem Regal heraus, mit Tauben und kaputten Scheiben.
- **Flugzeuge** sind gesperrt. Drohnen kommen nur vor, wo der Satz sie nennt (1.02, 1.11, 3.28), klein und als Vierflügler.
- **Schlüssel** nur in 4.23, dort sagt ihn der Satz. **Stadt bei Nacht mit angehenden Fenstern** nie.
