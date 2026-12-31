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
| 1.01 | 1.02 | Die Betonwand kippt nach hinten um und liegt als nasse Fahrbahn da, die vier Worte vergehen im Asphalt |
| 1.02 | 1.03 | Ein Leinentuch rollt sich über die Kreuzung aus und ist der Stadtplan, die vorderste Drohne klappt zum Zirkel zusammen |
| 1.03 | 1.05 | Der letzte Zirkelkreis öffnet sich, darin steht Claudes Scheibe (einzige Kreisöffnung aus einer gezeichneten Fläche in Station 1). 1.04 ist ein Beat auf demselben Plan |
| 1.05 | 1.06 | Schwenk an den Fäden hinauf: am Bildrand liegen alle 40 Fäden an derselben Stelle, oben hält sie eine Hand |
| 1.06 | 1.07 | Kamera weicht zurück: die Häuserschlucht war nur der Blick durch eine Scheibe in deinem Fenster |
| 1.07 | 1.08 | Der Hauch auf dem Glas zerfällt vom Stirnabdruck aus in lauter Kamerabilder. 1.09 ist ein Zoom auf die Bilder mit Leuten |
| 1.08 | 1.10 | Alle Bilder fallen wie nasses Laub, dahinter steht der Tag, eins bleibt am Mast kleben |
| 1.10 | 1.11 | Der Mast fährt als Wischkante durchs Bild und ist der vorderste Kameramast der Allee |
| 1.11 | 1.12 | Durch das runde Glas der vordersten Drohne in den Clip (eigenes `out`) |
| 1.12 | 1.13 | Der Clip wird die Titelseite eines Prospekts, die blättert auf (`fromClip`) |
| 1.13 | 1.14 | Der Prospekt schält sich von rechts unten als Rolle ab, darunter das Autoheck im kalten Morgen |
| 1.14 | 1.15 | Der eine Strich, der X von Y trennt, fällt um und ist die Mittellinie, von ihr aus geht die Straße auf. 1.16 ist ein Schwenk zur Böschung |
| 1.15 | 1.17 | Der helle Fleck im Scheinwerferlicht ist die Heckscheibe, von innen gesehen |
| 1.17 | 1.18 | Das Blaulicht am Himmel des Autos wird der Bildschirm |
| 1.18 | 1.20 | MATCH verliert die Farbe, die Tafel zieht sich zusammen und ist der Körper der Kristallkamera. 1.19: der Polizist dreht sich um und bist du |
| 1.20 | 1.22 | Der Abdruck im Samt ist das Fenster ins Parkhaus. 1.21 ist ein Beat |
| 1.22 | 1.23 | Die vier Decks klappen zu den Zeilen der Studien auf |
| 1.23 | 1.24 | Die waagrechte Linie bleibt liegen und wird die Abspielleiste |
| 1.24 | 1.25 | Der leere Rahmen, in dem der Kopf war, streckt sich zur Leiter des Hochsitzes |
| 1.25 | 1.26 | Der Hochsitz schrumpft zum Streichholz, dahinter geht die Scheibe auf |
| 1.26 | 1.27 | Auf einer der Kameras sitzt ein Schild, es ist das Namensschild am Mantel. 1.28: der Mantel bleibt, der Kopf wechselt |
| 1.28 | 1.29 | Das goldene Tuch zieht zu und klappt auf seine Rückseite um |
| 1.29 | 1.30 | Das Tuch schrumpft zur Matte unter dem Werkzeug |
| 1.30 | 1.31 | Der leere Umriss der Kamera wird schwarz und ist ein Loch in die Nacht |
| 1.31 | 2.01 | Naht: harter Schnitt. Auto, Mitte x 1240, Boden y 702, 620 breit, `auto()` aus `lib/s2_teile.mjs`, dieselbe Laterne wie in 2.01 |
| 2.01 | 2.02 | Schwenk an derselben Wand entlang: die Schatten gehen mit, setzen sich und sind Leute auf der Bank |
| 2.02 | 2.03 | Das Suchlicht rutscht hinunter und ist das Röntgenlicht, das über die parkenden Autos streicht |
| 2.03 | 2.04 | Ein Loch im Auto kommt näher und ist der Ösenring des Werkstattzettels |
| 2.04 | 2.05 | Der Zettel rollt als Fabriktor hoch, die Kamera fährt hindurch. 2.06 ist ein Beat am selben Band |
| 2.05 | 2.07 | Eine Münze rollt bildgroß vorbei, hinter ihr liegt dasselbe Band von oben |
| 2.07 | 2.08 | Die hinausgeworfene Kamera fällt weiter und landet als Pappe im Stadtmodell |
| 2.08 | 2.09 | Das bemalte Auto kommt so nah, bis sein Lack das Bild füllt, darin liegt die aufgeschnittene Lenksäule |
| 2.09 | 2.10 | Die Säule klappt am Schnitt auseinander, das leere Fach richtet sich auf und ist der Bildschirm mit dem Abspieldreieck |
| 2.10 | 2.11 | Der hohe Balken fällt auf uns zu und liegt als trockene Parklücke im Asphalt. 2.12: das Fach darin wächst zum Rahmen |
| 2.11 | 2.13 | `openInto`: der Clip geht im Rahmen des leeren Fachs auf |
| 2.13 | 2.14 | `closeInto`: der Clip schließt sich in das leere Fach im großen Schloss |
| 2.14 | 2.15 | Die Hebebühne sinkt durch den Boden, ihre Platte ist das Förderband |
| 2.15 | 2.16 | Der Chip fliegt vom Band in die Kiste, die Kamera schwenkt durch den Pfeiler mit |
| 2.16 | 2.17 | Der Schaukasten mit der dunklen Gasse wächst, bis man in ihr steht |
| 2.17 | 2.18 | Eine Münze kratzt die Gasse Strich für Strich weg, darunter liegt der Plan von New York |
| 2.18 | 2.19 | Hinein in einen hellen Hof: sein Licht ist die helle Straße, der dunkle Punkt darin wird der Dieb |
| 2.19 | 2.20 | Die Kamera steigt, beide Straßen sind nur eines von hundert Feldern. 2.21 ist ein Beat |
| 2.20 | 2.22 | Das Raster kippt nach hinten und ist der Teppich unter seinen Füßen. 2.23 ist ein Rückzug entlang des Kabels, 2.24 ein Beat |
| 2.22 | 2.25 | Das Sparbuch rollt sich zur Regentonne |
| 2.25 | 2.26 | Der Tropfen am Hahn fällt in die Schlucht und zieht sich zum Steg |
| 2.26 | 2.27 | Ein Torblatt fällt vor das ganze Bild und geht als Schleuse auf. 2.28 ist ein Beat |
| 2.27 | 2.29 | Das Schild 24 HOURS bläst sich auf und ist sein Ballon. 2.30 ist ein Beat |
| 2.29 | 2.31 | Die Sonne kommt am selben Horizont wieder herauf, ein Lichtspalt klappt den Morgen auf. 2.32 ist ein Beat |
| 2.31 | 2.33 | Die Linien des Kielwassers glätten sich zu den leeren Zeilen der Karteikarte |
| 2.33 | 2.34 | Die Karte schrumpft und liegt auf dem Stapel in deinem Arm |
| 2.34 | 2.35 | Eine Schattenkante steigt schräg ins Bild, die Kamera fährt von dieser Kante zurück, bis man den Umriss sieht. 2.36 ist ein Beat |
| 2.35 | 2.37 | Hinein in dieselbe Schattenkante, dann zieht der Schatten als Band nach links oben über das Bild: vor ihm noch die Straße, hinter ihm schon die Marmorstufen |
| 3.02 | 3.03 | Die Kamera fährt in den letzten hellen Platz hinein, die Schattenflecken werden zu Leuten auf dem Platz von oben |
| 3.03 | 3.04 | Die Kamera sinkt an der Stirn einer riesigen Marmorstufe vorbei: darüber noch der Platz, darunter schon die Straße. 3.05 ist ein Beat |
| 3.05 | 3.06 | Die erste Sprechblase schwebt herüber, legt sich flach und ist der Kreidekreis. Die fünf stehen erst auf, wenn der Kreis liegt |
| 3.06 | 3.07 | Die Kreidelinie läuft aus dem Ring heraus und ist die Bordsteinkante, das Plan-Blatt schiebt sich darüber |
| 3.07 | 3.08 | Die Kamera zieht von den Schuhen zurück, dieselben drei gehen weiter |
| 3.08 | 3.09 | Die Kamera geht an ihn heran, sein Schatten teilt sich in zwei |
| 3.09 | 3.10 | Die Kamera geht um eine nahe Hausecke hinter ihn, dort stehen Umrisse wie an der Wand und werden die drei Leute. 3.11 bis 3.13 sind Beats |
| 3.13 | 3.14 | Aus dem Licht der Mappe hebt sich ein goldener Ring, er ist die offene Schelle. 3.15 ist ein Beat |
| 3.15 | 3.16 | Der Ring schließt sich und weitet sich zum goldenen Rahmen, darin schwenkt es zum Rednerpult |
| 3.16 | 3.17 | Der Rahmen öffnet sich, bis der Clip das Bild füllt |
| 3.17 | 3.18 | Der Rahmen legt sich um den Clip, das Bild geht aus, der Rahmen fällt flach zu Boden und ist die goldene Schnur. 3.19: die Schnur wird fest und ist die Schwelle |
| 3.19 | 3.20 | Hinter der Schwelle klappt die Straße hoch. 3.21 ist ein Beat |
| 3.21 | 3.22 | Der Bildschirm dreht sich um, auf seiner Rückseite liegt der Raum von oben. 3.23 ist ein Beat |
| 3.23 | 3.24 | Deine Sprechblase geht auf und gibt die Marmorstufen frei. 3.25: Rückzug, bis die Stufen Balken sind |
| 3.25 | 3.26 | Hinein in den letzten Balken, darin liegt die Flutlinie |
| 3.26 | 3.27 | Kamerafahrt am trockenen Strand entlang |
| 3.27 | 3.28 | Hinein in das Telefon |
| 3.28 | 3.29 | Die offene Hand nimmt eine Kreide, hinter ihr schieben sich die Tafeln hoch. 3.30 ist ein Beat |
| 4.01 | 4.02 | Der Kreidestaub löst sich von der Tafel, jedes Korn ist ein Blatt Papier und legt sich auf den Berg |
| 4.02 | 4.03 | Die Kamera steigt auf die Schnittkante des abgetragenen Bergs, von dieser Linie aus geht der Himmel als Band auf, dann steigen die Leute auf die Kante |
| 4.03 | 4.04 | Das goldene Tuch der Kamera weht als breite Bahn durchs Bild: links noch der Himmel, rechts schon die Werkstatt. 4.05 ist ein Beat |
| 4.04 | 4.06 | Kein Verwandeln, ein Weg: die Kamera geht auf deine Bank zu, du drehst dich zum Licht. 4.07 ist ein Beat |
| 4.06 | 4.08 | Der Stift in deiner Hand rollt nach vorn, stellt sich auf und bohrt sich in die Werkbank. 4.09 und 4.10 sind Schwenks an derselben Werkbank |
| 4.10 | 4.11 | Der Zettel bleibt an seiner Nadel, die alte Wand wird um ihn herum kleiner und verschwindet hinter ihm. 4.12 ist ein Beat |
| 4.12 | 4.13 | Die drei Tafeln schieben sich übereinander, das E fällt dir aus der Hand, du drehst dich um und bleibst da. 4.14 ist ein Beat |
| 4.14 | 4.15 | Hinein in die eine Zeile, auf der noch Staub liegt: von ihr aus geht das neue Bild als Band auf, du bleibst unter uns zurück. 4.16 und 4.17 sind Beats |
| 4.17 | 4.18 | Zwei Kreidebalken richten sich auf und sind die Pfosten der Haustür |
| 4.18 | 4.19 | Hinein in die Sprechblase bis zum Wort home., dann geht die Kamera um das Wort herum: von hinten ist es Kulisse |
| 4.19 | 4.20 | Der Lichtstreifen zwischen den Buchstabenschatten öffnet sich als Karte, das Gold zieht sich ins Haus zurück |
| 4.20 | 4.21 | Die Kante, an der DANGER endet, kippt in die Waagrechte und ist der Bordstein |
| 4.21 | 4.22 | Der Bordstein steigt durchs Bild, darunter liegt die Festung, die zehn langen Schatten sind ihre Zaunpfähle. 4.23 ist ein Zoom auf den Mann mit dem Schlüssel |
| 4.23 | 4.24 | Rund um seinen Schlüssel geht das Schloss im Schnitt auf, der Schlüssel wird riesig und fährt hinein. 4.25 ist ein Beat |
| 4.25 | 4.26 | Einer der Riegel wird die Vorhangstange, der Vorhang zieht auf |
| 4.26 | 4.27 | Eine Schneewehe steigt durchs Bild, der weiße Fleck wird das Kuvert auf der Schwelle |
| 4.27 | 4.28 | Der Schnee ist Kreidestaub, die Tafel fährt von oben herunter. 4.29 ist ein Beat |
| 4.28 | 4.30 | Das Echo des Satzes zieht sich in senkrechte Striche, von der Türmitte aus geht die Wand nach beiden Seiten auf |
| 4.30 | 5.01 | Naht, harter Schnitt: `klinke(ctx, 1170, 470, 640, { nach: 'links', tuch: 1 })` mittig auf der Klinke, Tür `haustuer` X 420, Y 2670, h 5000, die Tuchschnur läuft zum Haken am Rahmen bei etwa (1680, 550) |
| 5.01 | 5.02 | Der Lichtspalt neben der Klinke geht auf, das Türblatt schwingt weg, das Tuch löst sich und ist das Fähnchen über dem Parkplatz |
| 5.02 | 5.03 | Die Kamera senkt sich durch den Asphalt auf eine Flurwand, das Fähnchen reißt los und legt sich dem falschen Schatten um die Schultern |
| 5.03 | 5.04 | Die Fußleiste steigt und ist die Hallenkante, die Hallenwand senkt sich als Kulisse davor herab, der Umhang streckt sich zum Läufer vor den dreien. 5.05 ist ein Beat (drei Hauben, sechs Kerzen) |
| 5.04 | 5.06 | Zoom auf die vorderste Haube, die Tischkante steigt als Kante durchs Bild, dann hebt sich die Haube. 5.07 ist eine Fahrt an der Tafel entlang |
| 5.06 | 5.08 | Das Haus auf dem Teller bleibt stehen, Front klappt zu, Dach landet, die Glasglocke senkt sich. 5.09, 5.10 sind Beats |
| 5.08 | 5.11 | Das Bild ist nur ein Plakat und reißt in fünf Bahnen ab, darunter liegt die alte Straße mit „Deploy total public surveillance“. Die Gemini-Scheibe bleibt |
| 5.11 | 5.12 | Geminis Scheibe ist die Iris des rechten Auges, die zwei anderen kommen daneben herunter, dieselbe Straße. 5.13: vier Mauern fallen dazwischen, 5.14: Zoom in Geminis Raum |
| 5.12 | 5.15 | Die Kamera fährt zurück, Geminis Raum ist ein Zimmer im Haus voller Zimmer |
| 5.15 | 5.16 | Die Kamera sinkt am Haus entlang auf blanken Boden, das Kabelbund windet sich und ist im Spiegelbild die Krone |
| 5.16 | 5.17 | Die Wasserlinie steigt aus dem Bild, das Spiegelbild richtet sich auf und sitzt im Sessel |
| 5.17 | 5.18 | Der Sessel dreht sich um, die Hauswand mit Pfosten wischt von rechts nach links durch und ist die Kante zwischen heute und später. 5.19 ist ein Beat |
| 5.18 | 5.20 | Die Schrift streicht sich durch, der letzte Strich richtet sich auf, wischt die Stube weg und bleibt als Spiegelrahmen stehen |
| 5.20 | 5.21 | Der goldene Rahmen bleibt, im Glas wird es Holz: der Spiegel ist die geschlossene Tür. Die Flurwand schiebt sich vom Rahmen aus nach beiden Seiten vor. 5.22 ist ein Rückzug, 5.23 ein Beat (deine Hand) |
| 5.21 | 5.24 | Der Lichtstreifen unter der Tür öffnet sich nach oben und unten, dahinter liegt das Haus im Schnitt. 5.25: Fahrt eine Tür weiter |
| 5.24 | 5.26 | Aus der Rosette der hohen Klinke wächst das Glas, der Hebel geht in Claudes Logo auf |
| 5.26 | 5.27 | Ein Strahl des Logos wird immer länger, teilt das Lid von oben bis unten und ist der Türspalt. 5.28 ist ein Beat |
| 5.27 | 5.29 | Durch den Spalt hinaus zur Sprechblase |
| 5.29 | 5.30 | Zoom auf eine dunkle Tür der Reihe, dieselbe Tür. Die Hauswand wird von ihr aus breiter und schiebt die Nachbarn hinaus. 5.31 ist ein Beat |
| 5.30 | 5.32 | Der Kassenzettel wird das Wäschezeichen im goldenen Tuch |
| 5.32 | 5.33 | Das Tuch schlägt sich ein und ist Einwickelpapier auf dem Tresen. 5.34: Die Kamera senkt sich 720 px bis zu den Stiefeln |
| 5.33 | 5.35 | Die Kante unten am Tresen ist der Bordstein und steigt aus dem Bild, darunter liegt die Straße bei Nacht |
| 5.35 | 6.01 | Naht, harter Schnitt: Tuch `ausgebreitet` 430 x 268, Mitte (960, 520) |
| 6.01 | 6.03 | Ein Ende des Knotens hängt als Lesebändchen herunter, die Kamera fährt an ihm entlang ins Buch. 6.02 ist ein Beat |
| 6.03 | 6.04 | Eine Buchseite stellt sich auf, dreht sich bis zur Kante und ist die Tür im Hausschnitt. 6.05, 6.06 sind Beats (der Kratzer legt Ocker frei) |
| 6.04 | 6.07 | Werbepause, harter Schnitt: Ocker unter dem Kratzer, Licht im Archiv |
| 6.07 | 6.08 | Die Kamera steigt auf, die zehn Mappen auf dem Boden richten sich ins Raster aus. 6.09 ist ein Beat (neun YES) |
| 6.08 | 6.10 | Eine Mappe klappt auf, dahinter liegt die Haustür. 6.11 ist ein Beat (Schnee, sechs Spuren hin und zurück) |
| 6.10 | 6.12 | Die Kamera fährt vom Schneefeld weg, bis es die Fläche der USA ist. Darüber schwebt ein Teller mit dem Modell einer Stadt: kein Lichtpunkt auf der Karte, denn der wäre eine Ortsangabe |
| 6.12 | 6.13 | Zoom in die leuchtende Stadt, ihre Dächer sind Pappdeckel |
| 6.13 | 6.14 | Die Stadt zieht sich in den Drahtkorb des Mikrofons zusammen |
| 6.14 | 6.15 | Das Mikrofon schwingt groß an der Kamera vorbei. 6.16 ist ein Beat |
| 6.15 | 6.17 | Die Zeilen des Zitats werden Kreidestriche und richten sich zu zwei Blöcken auf. 6.18 ist ein Beat (Hand auf der Kreide) |
| 6.17 | 6.19 | Erst verschwindet das Wort RAPE, dann wächst der leere Block und ist das Rolltor, erst danach steht DETROIT darauf. Die zwei Wörter dürfen nie zugleich zu sehen sein |
| 6.19 | 6.20 | Das Tor fährt hoch, die Kamera hindurch in die Halle, ein Regalfach rahmt sie ein |
| 6.20 | 6.21 | Ein Regalpfosten wischt vorbei, eine Schachtel ganz nah. 6.22: Rückzug, die Schachteln glimmen als Laternen |
| 6.21 | 6.23 | Durch die mittlere Laterne, die Person darin dreht sich und geht los (vier Rahmen). Sie bleibt immer von Kopf bis Fuß in der Öffnung |
| 6.23 | 6.24 | Durch das Regalfach, den vierten Rahmen, in den Gang |
| 6.24 | 6.25 | Die Karteikarte mit dem einen Strich wächst und wird das Clipbild (`openInto`) |
| 6.25 | 6.26 | Der Clip schließt sich ins Etikett der Schachtel auf Kym Worthys Schulter |
| 6.26 | 6.27 | Die Karte schiebt sich als Blatt von unten herauf, die Schachtel fällt darauf und ist der Punkt, von dem alle Fäden ausgehen. 6.28: Riegel, Fahrt zurück in ein Regal |
| 6.27 | 6.29 | Ein Regalpfosten wischt vorbei, die Fächer sind leer, dahinter liegt die Straße. 6.30: Fahrt durch das leere Fach |
| 6.29 | 6.31 | Durch den Vorhangspalt mit dem Cyan-Punkt in den Suchbildschirm |
| 6.31 | 6.32 | Das Suchfeld zieht sich zum Faden an der Stoßstange zusammen |
| 6.32 | 6.33 | Aus dem Auto wächst sein Schild als Suchfeld, die Streifen stapeln sich |
| 6.33 | 6.34 | Ein Streifen wird groß und ist das Formular REASON |
| 6.34 | 6.35 | Das Formular teilt sich in zwei Karteikarten, die Fotos rollen von oben darüber, dazwischen steht die Astra-Scheibe. Deine Hände schieben die Karten nur noch vor. 6.36, 6.37 sind Beats |
| 6.35 | 6.38 | Die Karten rücken klein nach rechts, die Scheibe dreht sich um und trägt den Satz. 6.39, 6.40 sind Beats (die Planken tauschen) |
| 6.38 | 6.41 | Nach der Werbepause stellen sich die zwei Planken auf und sind die Türpfosten |
| 6.41 | 7.01 | Naht, harter Schnitt: Türrahmen x 760 bis 1160 |
| 7.02 | 7.03 | Die Kreidestriche am Türrahmen lösen sich und sind Strichliste und Lampen der Wache |
| 7.03 | 7.04 | Eine Deckenlampe wird das Fenster mit dem Blaulicht. 7.05 ist ein Beat |
| 7.05 | 7.06 | Die Tapete reißt von oben nach unten, dahinter liegt der nächste Raum |
| 7.06 | 7.07 | Der linke Schatten bleibt stehen, um ihn wächst die Flurwand |
| 7.07 | 7.08 | Der Lichtfleck der Lampe wird das Formular |
| 7.08 | 7.09 | Das Blatt kippt zur Fahrbahn, die zehn leeren Zeilen sind der Mittelstreifen |
| 7.09 | 7.10 | Der Rückspiegel senkt sich, darin steht das Haus, Fahrt hinein |
| 7.10 | 7.11 | Das eine helle Fenster wird die Milchglasscheibe der Bürotür. 7.12 ist ein Beat |
| 7.12 | 7.13 | Die Bürotür geht auf |
| 7.13 | 7.14 | Die Kamera folgt zwei Telefonschnüren nach unten, sie sind Dachlinie und Kellertreppe. 7.15, 7.16 sind Beats im selben Haus im Schnitt |
| 7.16 | 7.17 | Durch die Kellertür |
| 7.17 | 7.18 | Die rechte Tür wird das Klemmbrett |
| 7.18 | 7.19 | Ein Tropfen fällt vom Brett auf die Schulter des Polizisten. 7.20 ist ein Beat |
| 7.20 | 7.21 | Das Oberlicht wächst, seine elf Scheiben sind die elf Fragen. 7.22 bis 7.24 sind Beats |
| 7.24 | 7.25 | Das Klemmbrett liegt auf der Schreibplatte im Schulungsraum. 7.26: dieselbe Leinwand trägt die Schallwelle |
| 7.26 | 7.27 | Die Leinwand schließt sich zur Karte |
| 7.27 | 7.28 | Rücklichter rückwärts, die Karte wird das Telefon über der Schwelle. 7.29 ist ein Beat |
| 7.29 | 7.30 | Das Licht des Telefons wird eine Linie, das Bild geht an ihr auf, zehn Türen |
| 7.30 | 7.31 | Hinein in das dritte leuchtende Oberlicht |
| 7.31 | 7.32 | Die Kamera sinkt auf Kinderhöhe, das Kind bleibt stehen |
| 7.32 | 7.33 | Die leere Sprechblase wird der erste Kreideumriss. 7.34, 7.35 sind Beats |
| 7.35 | 7.36 | Das Papier gleitet weg, die Striche sind Lichter am Hang |
| 7.36 | 7.37 | Hinein ins Licht der Laterne, sie ist die kleine Klinke |
| 7.37 | 7.38 | Durch die offene kleine Tür. 7.39 ist ein Beat |
| 7.39 | 7.40 | Fahrt an der Bretterwand entlang, ein Pfosten verdeckt die Naht |
| 7.40 | 8.01 | Naht, harter Schnitt: Lichtkante auf dem Gehweg y = 700 ist der Horizont |
| 8.02 | 8.03 | Der nahe Ring wächst und ist der Lichtkreis auf dem Vorhang. 8.04 bis 8.06 spielen dahinter auf derselben Bühne |
| 8.06 | 8.07 | Hinein in den Badespiegel, die Ziffern gehen aus, an ihrer Stelle hängen fünf Tagesblätter |
| 8.07 | 8.08 | Die Kamera steigt über ihn, die Kringel der Telefonschnur strecken sich und sind vier Wege |
| 8.08 | 8.09 | Die Kamera sinkt vor die Tür, die vier Wege legen sich in die Perspektive |
| 8.09 | 8.10 | Der Hebel der Klinke wird lang und ist der Faden der Perlen. 8.11 ist ein Beat |
| 8.11 | 8.12 | Die Perlen fallen vom Faden und landen als Schachteln in der Halle. 8.13 ist ein Beat |
| 8.13 | 8.14 | Hinein in das offene Tor, das Stein für Stein zugemauert wird und das Suchfeld ist. 8.15 ist ein Beat |
| 8.15 | 8.16 | Das leere Blatt kommt näher, darauf steht die Front des Gerichts |
| 8.16 | 8.17 | Die Säulen rücken auseinander, dahinter ist längst Tag |
| 8.17 | 8.18 | Die Kamera hebt sich, die elf Streifen des Zebrastreifens richten sich auf und sind die Säulen der Kuppel |
| 8.18 | S.01 | Naht, harter Schnitt: Der Werkstattzettel an der Schnur, Mitte (960, 430), ist das Pappschild |
| S.01 | S.02 | Das Schild fällt, die Kamera fällt mit, unten liegt der Berg |
| S.02 | S.03 | Die Kamera steigt über die Schnittkante, dahinter liegt das Tal. S.04 ist ein Beat |
| S.04 | S.05 | Durch die helle Tür hindurch, sie steht jetzt oben an der Treppe. S.06 ist ein Beat |
| S.06 | S.07 | Hinauf und durch die Tür auf die Straße vom Anfang |
| S.07 | S.08 | Das Tuchende fegt durchs Bild und gibt die Gabelung frei. S.09 ist ein Beat |
| S.09 | S.10 | Das lose Seil fällt, die Kamera fällt mit, unten liegt es als Telefonkabel |
| S.10 | S.11 | Alles Leuchten zieht sich in das Telefon in deinen Händen zusammen |
| S.11 | S.12 | Die Blase steigt auf und ist der Mond. S.13 ist ein Beat |
| S.13 | S.14 | Eine der Straßen führt zu einem hellen Fenster. S.15 ist ein Beat |
| S.15 | S.16 | Die Baumkronen wachsen vor das Fenster und geben die Straße frei |
| S.16 | S.17 | Die Kamera zieht weiter, die Blase zieht mit zum nächsten Haus |
| S.17 | S.18 | Hinein in das Oberlicht, es spiegelt sich auf deinem Schirm. S.19 ist ein Beat |
| S.19 | S.20 | Der goldene Knopf unter deinem Finger ist ein Punkt von vielen |
| S.20 | S.21 | Ein Ring aus der Stadt wird groß und rollt auf die Straße, die von unten kommt. S.22 ist ein Beat |
| S.22 | S.23 | Der Ring ist der Rand einer Filmrolle. S.24, S.25 sind Beats |
| S.25 | Endbild | Kamera und Blase fahren in den Schnürboden, die gemalte Straße auf der Leinwand geht auf und ist echt |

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
