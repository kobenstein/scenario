# Motion-Kritik · Film 126

## Teil 3, Runde 1

Geprüft: 8:05,2 bis 10:11,6 (Filmsekunde 485,23 bis 611,58), Zeilen 3.01 bis 3.48. Grundlage: Vorschau `/tmp/claude-0/f126/s3/vorschau.mp4`, Bogen, Streifen aller Übergänge Bild für Bild, Einzelbilder in 1080p, ohne Ton.
Werkzeuge (Originalstand): `pruefen.mjs` in 15 Stücken überall „Alles in Ordnung“, Hinweise: 3.39 steht nur 1,1 s, 3.43 nur 0,7 s, wenig Bewegung bei 566 bis 575 s und 584 bis 593 s · `pruefen.py` keine Sprünge, keine Blitze, harte Schnitte 0, Bewegung Median 0,88 (Soll 0,8 bis 1,8), p90 6,48, Stillstand 1,2 %, Helligkeit 93 · `blitz.py` 284, `plopp.py` 16, `zurueck.py` 58 Stellen: alle durchziehende Dinge bis auf den Ruck der Tafel bei 495,33.
Werkzeuge nach dem Ausbessern: `pruefen.mjs` über den ganzen Teil „Alles in Ordnung“ in allen 15 Stücken, kurz stehen 3.39 (1,4 s), 3.40 (1,4 s) und 3.43 (0,8 s) · `pruefen.py` keine Sprünge, keine Blitze, harte Schnitte 0, Bewegung Median 0,93, p90 6,42, Stillstand 1,1 %, Helligkeit 93 (Soll 79 bis 90, der Teil beginnt in der Sonne und hat die goldene Türenwand) · `blitz.py` 310, `plopp.py` 10, `zurueck.py` 64 Stellen, die neuen alle angesehen: fallende Lampen, Rolltisch, Stange, Schirmgriffe, kein Flackern.
Bearbeitet und benotet von `claude-opus-5-6`.
Die Noten gelten für die Fassung, die mir vorlag. Was danach ausgebessert ist, steht unten; neu benoten muss es die nächste Runde.

| | Note |
|---|---|
| Bild zeigt den Satz | 7,5 |
| Stil: Licht, Schatten, Form, Maßstab, Tiefe (neben den Referenzbildern, ohne Blick auf das Motiv) | 8 |
| Eigene Motive (gegen `films/MOTIVE.md`, vor den Referenzbildern benotet) | 8,5 |
| Bewegung und Kamera | 7,5 |
| Übergänge | 7 |
| Abwechslung | 9 |
| **Gesamt** | **7,5** |

Den Teil tragen Dinge, die einen Satz lang wirklich etwas tun und dann zum nächsten Ding werden (Reklametafel, Brusttür, Handtuchrolle, Türenwand, Tresorrad, Holzfiguren, Hände voller Fremder), und kein anderer Bau hätte sie genauso. Unter der 8 halten ihn sechs Zeilen, die ohne Ton etwas anderes sagen als der Satz (3.08, 3.36, 3.37, 3.39, 3.41, 3.47), und vier Übergänge, bei denen ein Kasten im Bild steht statt eines Weges; schwächer gezeichnet als die Referenz ist das flache, frontale Zimmer in 3.23 und jede Stelle, an der ein Oval liegt, wo das Licht einen Schatten werfen müsste.

### Motiv-Abgleich
Kein Treffer. Beinahe, mit Grund, warum es durchgeht:

| Zeile | Bild | steht schon bei | Muss: neu als |
|---|---|---|---|
| 3.12, 3.13 | Türspalt mit goldenem Licht | #123, dort groß | nichts: hier tragen Kette und Klinke, der Spalt ist jetzt noch schmaler |
| 3.19 | Kulisse von hinten | #131 Home als Kulisse mit Latten, #118 Filmstudio | nichts: es ist die Türenwand von eben, wir fahren um ihre Kante |
| 3.40 | dieselbe Zimmerdecke, die Lampe wechselt | #130 Fenster, um das herum ein Zimmer altert | nichts: Blick vom Kissen, nur ein Ding wechselt |
| 3.39 | Schatten kommt über die Decke | #118 Monsterschatten an der Wand | nichts: er fällt auf uns, nicht an die Wand |
| 3.10 | Stoffrolle | #123 abgerollter Vertrag | nichts: Handtuchspender, Stoff, Zug der Hand |

Am nächsten an Bekanntem liegen 3.31 (Wüstenstraße in der Abendsonne) und 3.27 (Faust vor der Tür). Beide rettet, was darin geschieht.

### Die fünf schwächsten Szenen
**1. 3.36 Henry im Bett, der Riese am Fußende · 575,2 bis 577,5**
Was stört: Er ragt nur bis zur Hüfte hinter dem Deckenberg hervor und streckt die Arme vor. So sitzt er aufrecht im Bett, statt über dem zu ragen, der darunter liegt.
Stattdessen (erledigt): Das Fußteil des Betts steht zwischen ihm und uns, er ist 1,3-mal so groß, beugt sich vor und schwankt. Auf „underneath“ spiegelt sein Visier das Bett mit Henry darin.
Code: `lib/s3_parts.mjs` `atTheFoot`, `overUs`, `usInTheVisor`, `footBoard` · `scenes/s3.mjs` `overTheBed`

**2. 3.41 Alles rückt zur Seite, nur das Bett nicht · 592,5 bis 594,2**
Was stört: Tisch, Hocker und Hausschuhe sind weg, bevor die Kamera steht (593,1). Übrig bleibt ein leeres Zimmer, „step aside“ sieht niemand.
Stattdessen (erledigt): Die Dinge rutschen auf „step“ und „aside“ nacheinander weg, wenn das Bild steht, danach 0,8 s nur noch das Bett.
Code: `scenes/s3.mjs` `atHisBed` · `lib/s3_parts.mjs` `besideHim`, `clutter`

**3. 3.39 Der Schatten auf der Decke · 588,3 bis 589,7**
Was stört: Kopf, Rumpf und Hände sind drei getrennte Flecken. Der Rumpf füllt genau den Knieberg: ein Sombrero, kein Sturz.
Stattdessen (erledigt): ein zusammenhängender Körper, die Arme nach vorn geworfen, der Kopf an unserem Kinn. Er fällt schneller werdend und steht auf „patient“.
Code: `lib/s3_parts.mjs` `fallenShape`, `fallsOnUs`

**4. 3.47 Er fällt auf dich · 605,2 bis 607,9**
Was stört: Arme in der Luft lesen sich als Jubel (606,0). Am Ende ist das Visier ein lachender Mund über einem runden Bauch, ein Frosch (607,6).
Stattdessen (erledigt): Er verliert das Gleichgewicht, rudert, greift nach vorn; im Visier wachsen dein Haus und du, das gespiegelte Fenster wird der Türspion.
Code: `lib/s3_parts.mjs` `nightGiant`, `youUnderHim`, `blackIsTheDoor` · `scenes/s3.mjs` `byNight`

**5. 3.08 Schick ihn weg · 505,4 bis 507,2**
Was stört: Der Arm geht im Schatten unter, die gelbe Jacke am Haken sieht aus wie ein zweiter Mensch. Man sieht ihn dastehen, nicht fortgeschickt werden.
Stattdessen (erledigt): Dein ausgestreckter Arm zeigt zur offenen Tür hinaus auf die Straße, auf „away“ dreht er sich, Jacke, Haken und Schirmständer fehlen in dieser Ansicht.
Code: `lib/s3_parts.mjs` `showsHimOut`, `sendAway` · `scenes/s3.mjs` `sentAway` · `lib/home_hall.mjs` (neue Optionen `rail`, `stand`)

### Muss
Alle zehn sind erledigt, keiner braucht ein neues Bild.
1. 3.36, 575,2 bis 577,5: siehe oben. **Erledigt.**
2. 3.41, 592,5 bis 594,2: siehe oben. **Erledigt.**
3. 3.39, 588,3 bis 589,7: siehe oben. **Erledigt.**
4. 3.47, 605,2 bis 607,9: siehe oben. **Erledigt.**
5. 3.08, 505,4 bis 507,2: siehe oben. **Erledigt.**
6. 3.37, 578,3 bis 581: Die Figur auf Rädern rollt vorher gar nicht, also friert auf „freezes“ nichts ein. Jetzt rollt sie mit drehenden Rädern hin und her und steht auf „freezes“ schlagartig, wenn der Daumen drückt. **Erledigt.**
7. 3.07 → 3.08, 505,1 bis 506,2: Das Pillenbild schwebte als breiter Kasten vor seiner Brust. Jetzt fährt die Kamera wirklich rückwärts aus der Brust hinaus, dann fällt das Türchen zu. **Erledigt.**
8. 3.33 → 3.34, 568,6 bis 569,3: zwei gelbe Mäntel zugleich im Bild. Jetzt fliegt dein ganzer Körper nach oben hinaus, die Kamera schaut ihm nach. **Erledigt.**
9. 3.36 → 3.37, 577,5 bis 578,3: hochkantes Rechteck als Fenster. Jetzt sinkt das Bett weg und er schrumpft im Stehen zur Holzfigur auf dem Sockel. **Erledigt.**
10. 3.42 → 3.43, 596,2 bis 596,9: verschachtelte Rechtecke auf der Tür. Jetzt eine Fahrt durch das Zimmer bis zum Schirmständer. **Erledigt.**

### Kann
Erledigt:
- 3.01, 3.02: Die Passantinnen werfen denselben Schatten wie er, im November einen dunklen Spiegel.
- 3.03, 495,33 und 495,50: Die Tafel rastet ohne den Ruck von 1 bis 2 px ein.
- 3.04: lange Schatten der Häuser auf uns zu statt Ovale. 3.05: Das Fenster am Treppenabsatz ist als Fenster lesbar. 3.06: Der Schatten des Hundes fällt von der Lampe weg.
- 3.12, 3.13: Spalt schmaler, die Kante des Türblatts warm statt grau.
- 3.17: Du trittst hinter dem Türpfosten hervor, statt in einem Bild dazustehen.
- 3.19 bis 3.21: Sitz und Kreuz des Klappstuhls liegen hinter seinen Schienbeinen, davor lief ein blauer Balken quer über die Beine; Schatten vom Licht weg.
- 3.21 → 3.22: Im Lichtkeil steht während des Wechsels nur Licht, kein halber Zettel.
- 3.23: Lichtkreis der Lampe auf Wand und Boden, Dielen, Schrank mit Türen und Schatten, die Lichter im Fenster sitzen in Häusern.
- 3.24 → 3.25: Die Lampen gehen als runde Pfützen auf statt mit Zackenkante. 3.25: Der Mann im Schneidersitz hat Füße und eigene Arme.
- 3.25 → 3.26: kein Sprung mehr von stehenden Leuten auf Ellipsen; von oben haben sie Schultern, Arme, Kopf.
- 3.29 → 3.30: Öffnung als Rosette wie der Rand des Schlosses statt als Zwölfeck, die alte Tür sinkt dabei ins Dunkel. 3.30 → 3.31: der Stern öffnet sich genau dort, wo er sitzt.
- 3.32: ein Hals aus Wasser, der dünn wird und reißt, statt eines blauen Rohrs.
- 3.41, 3.42: Henrys Schlafanzug reicht bis unter die Decke (vorher ein weißer Keil unter dem Ellbogen), Bett und Möbel werfen Schatten von der Lampe weg.
- 3.43: steht einen Hauch länger (0,8 statt 0,7 s), und die Beine laufen in den nächsten Satz weiter; der Schirmständer wirft einen Schatten von der Lampe weg. 3.43 → 3.44: keine waagrechte Kante mehr quer durchs Bild.
- 3.44, 3.47: Mondschatten von ihm und dir über den Rasen. 3.45 → 3.47: Hände nicht mehr doppelt.
- 3.48: Der Lichtstrahl aus dem Spion läuft weich aus.

Offen, alles klein, kein neues Bild nötig:
- 3.35, 571,7 bis 574,9: Die linke Hälfte des Bads ist sehr dunkel. Gewollt ist der wachsende Schatten; ein Hauch mehr Fensterlicht auf den Kacheln hinter seinem Kopf täte trotzdem gut (`heHangs`).
- 3.16, 524,4 bis 524,8: Der Riese löst sich halb durchsichtig im Licht seiner Tür auf. Er ist da klein, es geht durch.
- 3.02, 493,4: Die Frau mit dem Sonnenhut geht noch im Novemberregen aus dem Bild. Man kann es als Witz lesen.
- Rechenzeit: Gut die Hälfte der gemessenen Bilder braucht mehr als 250 ms, vorher wie nachher (138 Proben, im Mittel 319 ms vorher, 329 ms jetzt). Spitzen: 501,5 s 0,76 s · 505,4 bis 505,7 s 0,9 bis 1,15 s (vorher 0,7) · 560,5 s 1,3 s (wie vorher). Bei 518 bis 530 s hält ein Lauf bis 3,6 GB. Beim Render in kurzen Stücken bleiben.

### Bleibt so
3.01 bis 3.03 Tafelläufer · 3.04 bis 3.07 Fahrt durch die Brusttür · 3.09 Spur aus Sofortbildern · 3.10, 3.11 Handtuchrolle · 3.13 → 3.14 durch das blaue Holz · 3.14 bis 3.18 Türenwand mit Klingelschild SUBSCRIBE · 3.18 → 3.19 um die Kante der Wand · 3.20, 3.21 · 3.22 → 3.23 · 3.24 Feld aus Lichtpunkten · 3.25 Menschen aus Licht · 3.26 Flickendecke · 3.27 bis 3.29 Faust, offene Tür, Bö · 3.30 Tresorrad · 3.31 Linie und Schloss · 3.33, 3.34, 3.34 → 3.35 · 3.37, 3.38 Holzfiguren und Zitat · 3.40 Lampenwechsel · 3.42 Stange auf Rädern · 3.43 Beine im Schirmständer · 3.44 bis 3.46 · 3.47 → 3.48 in den Türspion · 3.48.

**Der Abo-Aufruf (518 bis 535 s)** passt: Er ist dieselbe Wand, dieselben Klingeln, dieselbe Tür wie der Satz davor, das Schild wächst aus der Klingel, und der Finger drückt, was wir seit fünf Sekunden klingeln sehen. Kein Knopf, kein Logo, keine Werbung.
**Werbepausen:** Beide Schnitte sind hart. 485,23: aus der hellen Tür am Ende von Teil 2 wird im selben Feld die Tafel. 611,58: Alles ist fast schwarz, der Spion steht bei (1180, 430), dort geht das warme Fenster von 4.01 auf.

### Selbst ausgebessert
`$K/aenderungen.diff` ändert `scenes/s3.mjs`, `lib/s3_parts.mjs` und zwei gemeinsame Dateien, beide nur mit neuen Optionen, deren Standard das alte Bild gibt:
- `lib/henry.mjs`: `henryPillow({ cast })` und ein größeres Abdunkel-Rechteck (nur Teil 3 ruft es auf) · `henryRoom({ neat })`: schmaler Saum statt weißem Keil unter dem Ellbogen, Bettschatten statt Oval. 4b ruft `neat: true` schon auf (`henryDay`), das greift erst mit diesem Diff; angesehen in 4.72, 4.73, 4.78, 4.79: Keil und Oval sind dort weg. 5a kann es auch setzen (5.01 bis 5.04).
- `lib/home_hall.mjs`: `hall({ rail, stand, edge })`.
`lib/s3_parts.mjs` wird auch von 5a und 5b benutzt (`gaze`, `into`, `SHAPES`, `rain`, `youInside`). Davon ist nur `youInside` geändert, mit zwei neuen Angaben hinten.

Nach dem Einbau Bild für Bild ansehen (gemessen, dort weicht die neue Fassung ab): 485,2 bis 503,8 s · 504,9 bis 510,9 · 514,5 bis 517,1 · 526,8 bis 527,1 · 529 bis 531,7 · 535,3 bis 536,3 · 538,8 bis 544 · 546,3 bis 553,9 · 557 bis 558 · 560,2 bis 561 · 563,1 bis 564,9 · 568,3 bis 569,3 · 574,6 bis 600,7 · 603,9 bis 610,8.

Geprüft: Der Diff passt ohne Verschiebung auf den Film-Ordner (16:07 Uhr UTC, die vier Dateien sind dort seit meiner Kopie unverändert). Pixel für Pixel gleich mit den alten Aufrufen: `henryRoom`, `henryPillow`, `henryCeiling`, `hall` (14 Probebilder), `youInside`, `gaze`, `into`, `rain` (12 Probebilder) und je drei Standbilder aus 5a und 5b mit und ohne Diff. Zusammen gesehen: `$K/nachher.mp4` und `$K/nachher-bogen15.jpg`; die unveränderten Stücke darin stammen aus der Vorschau.

### Satz für Satz
Urteil über die Fassung, die mir vorlag; „jetzt“ heißt: nach dem Ausbessern.

| Zeile | Satz | was das Bild ohne Ton sagt | Urteil |
|---|---|---|---|
| 3.01 | Last summer, the cleaning service in San Francisco had a policy that said it doesn't sell your data. | Ein Riese als Tafelläufer in einer sonnigen Straße: DOESN'T SELL YOUR DATA | stark, trägt auch die ersten Sekunden nach der Pause |
| 3.02 | By late November, that had turned around. | Regen, er dreht sich um | klar |
| 3.03 | Now the company "may also sell or license" it. | Hinten steht das Gegenteil, Wort für Wort | stark |
| 3.04 | The robot goes home, and a piece of your home may go with it. | Er geht heim, in seiner offenen Brust leuchtet ein Haus | stark |
| 3.05 | The stairs. | Deine Treppe, winzig | klar |
| 3.06 | The dog. | Der Hund wedelt | klar |
| 3.07 | The pills on the counter. | Die Pillendose ist das hellste Ding | klar |
| 3.08 | You can always send it away. | Riese in dunkler Diele, daneben eine gelbe Jacke | unklar; jetzt zeigt dein Arm ihm die Tür |
| 3.09 | But that only stops the next picture. | Ein Bild klemmt im Schlitz, draußen liegen die anderen | stark |
| 3.10 | What happens to the rest is in the part you scrolled past. | Eine Hand zieht endlosen Text aus dem Telefon wie ein Handtuch | stark |
| 3.11 | Next time, read that part first. | Sie hält an, ein Absatz wird warm | klar |
| 3.12 | Then open the door. | Kette ab, Klinke, Licht im Spalt | klar |
| 3.13 | Or don't. | Alles rückwärts, Kette wieder vor | klar, witzig |
| 3.14 | Humanoid robots ring one doorbell at a time. | Ein Riese an einer Klingel, sonst nur Türen | klar |
| 3.15 | Superintelligence will ring them all. | Alle Klingeln leuchten bis zum Horizont | stark |
| 3.16 | This channel wants that to be a good day behind every door. | Alle Türen gehen auf, alles wird golden | stark |
| 3.17 | Are you in? | Du winkst aus deiner Tür | klar; jetzt trittst du hervor |
| 3.18 | Subscribe. | Ein Finger drückt SUBSCRIBE | klar, keine Werbung |
| 3.19 | Want to learn how films like this are made? | Die Wand ist Kulisse, er sitzt im Klappstuhl, du mit dem Drehbuch davor | stark |
| 3.20 | I will share my knowledge soon. | Die Lampe schwenkt auf die Werkbank | klar |
| 3.21 | The waitlist is in the pinned comment. | WAITLIST · PINNED COMMENT wird angepinnt | klar |
| 3.22 | Well, at least there's nobody in the vacuum. | Ein Sauger gleitet still unter dem Sofa hervor | klar, lieb |
| 3.23 | One man hooked his up to a PlayStation controller, because he wanted to steer it himself. | Controller riesig vorn, der Sauger mit Ente gehorcht | klar, aber flach gezeichnet; jetzt mit Lampenlicht und Tiefe |
| 3.24 | And suddenly he could reach about seven thousand others. | Tausende Lichter drehen mit, ≈ 7,000 | stark |
| 3.25 | Strangers' vacuums, in strangers' homes, with the cameras and the microphones live. | Fremde aus Licht stehen in seinem Zimmer, LIVE über jedem | stark |
| 3.26 | In twenty-four countries. | 24 Böden von oben, 24 COUNTRIES | klar, Leute waren nur Ellipsen; jetzt Leute |
| 3.27 | He hadn't broken in. | Eine Faust vor einer heilen Tür | klar |
| 3.28 | The door was just open. | Sie klopft ins Leere | stark |
| 3.29 | It's been shut since. | Die Tür knallt zu | klar |
| 3.30 | In Europe, a device like that has to be locked by law. | Zwölf Sterne am Tresor rasten ein | stark |
| 3.31 | In America, that depends on your state. | Genau auf der STATE LINE springt das Schloss auf | stark |
| 3.32 | But no law can do anything about gravity. | Ein Tropfen wird schwer und fällt, wir mit | klar, das Rohr am Tropfen störte; jetzt Wasser |
| 3.33 | One wet tile, and your feet go out from under you. | Ein Fuß rutscht auf einer spiegelnden Kachel weg | stark |
| 3.34 | For half a second, you're in the air. | Alles steht, du waagrecht in der Luft | stark |
| 3.35 | A robot on two legs can have that half second, too. | Dieselbe Haltung, riesig | stark, etwas dunkel |
| 3.36 | And Henry Evans worries about who's underneath. | Ein Riese sitzt im Bett | falsch; jetzt ragt er über das Bett, Henry im Visier |
| 3.37 | Press the emergency stop on a robot with wheels, and it freezes. | Holzfigur, Daumen, STOP; sie stand schon vorher | halb; jetzt rollt sie und steht dann |
| 3.38 | Press it on one that walks, he says, and it "collapses on anything under it, including the patient." | Die mit den Beinen fällt in sich zusammen auf das Bettchen, Zitat daneben | stark |
| 3.39 | Henry would be that patient. | Ein Sombrero auf der Decke | unklar; jetzt fällt ein Körper auf uns |
| 3.40 | He's been paralyzed for more than twenty years. | Immer dieselbe Zimmerdecke, nur die Lampe wechselt | stark, eigen |
| 3.41 | He can't step aside. | Ein leeres Zimmer mit Bett | unklar; jetzt rutscht alles weg, nur er bleibt |
| 3.42 | The robot he uses at home has wheels. | Eine Stange auf Rädern reicht ein Glas | stark, lieb |
| 3.43 | The legs can wait. | Zwei Beine im Schirmständer | stark, aber kurz; jetzt werden die Beine zu denen des Riesen |
| 3.44 | So there may be a stranger at the controls. | Riese vor deinem Haus, in seiner Brust steuert jemand | stark |
| 3.45 | There are strangers in the hands. | Beide Hände füllen sich mit Menschen | stark |
| 3.46 | On a bad day, there's one behind the eyes. | Ein Umriss hinter dem Visier beugt sich vor | stark |
| 3.47 | And if the thing falls, it falls on you. | Er jubelt, dann ein lachender Frosch | falsch; jetzt kippt er, und im Visier wachsen dein Haus und du |
| 3.48 | Why on earth would you open the door? | Dunkle Diele, Kette, die Hand zögert vor der Klinke | stark |
