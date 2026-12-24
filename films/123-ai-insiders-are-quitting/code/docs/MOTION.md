# Film 123 · AI Insiders Are Quitting to Warn You · Bewegungsplan

Plan nach scenario-motion §9 und REGELN §13. Bildliste: `docs/shots.md`, erzeugt von `tools/shots123.py` aus `audio/timing.json` und
`docs/pictures.tsv`. Die Zeiten enthalten die echten Clips. Nach jeder Änderung am Ton das Skript neu laufen lassen. Engine und
Render-Werkzeuge kommen aus #115 (`engine.mjs`, `film.mjs`, `render.mjs`, `lib/kit.mjs`, `lib/f10_editorial.mjs` als Zeichenwerkzeug), Szenen, Motive und Bausätze nicht.

## Leitgedanke

*Eine Warnung wiegt so viel, wie sie den Warner kostet.* Vier Leute zahlen (Geld, Gehalt, Schweigen brechen, jedes Wort wiegen) und wollen alle dasselbe: Zeit.
Die Uhr des Films ist ein Blatt Papier: Solange die Maschine ihre Gedanken aufschreibt, können wir mitlesen.

## Leitbild (Thumbnail A), 5 kurze Anker

Hohe goldene Tür in nachtblauer Wand, dahinter die Ringscheibe der Maschine, Figur im gelben Mantel mit Karton.
1. **H.01 / H.08:** die Tür, der Spalt. 2. **4.11:** Coxon geht, von innen gesehen. 3. **5.01 → 7.01:** andere folgen, einer geht hinein (Wende).
4. **10.01 und 10.11:** Morgenlicht, die Frau geht ohne Karton nach Hause, die Tür bleibt offen.

## Zweites Hauptbild: die Gedankenseite (Papieruhr)

Eine hohe, hängende, unregelmäßige Papierbahn mit laufender Cyan-Handschrift. Sie hängt aus einem Schlitz unter dem Auge der Maschine und rollt sich
bis auf den Boden ab; Cyan-Licht von oben, warmes Lampenlicht von unten. In H.17 stehen drei Lesende von hinten davor, die mittlere hält die Lampe.
Sie ist **kein** goldenes Kästchen-Blatt (#118) und kein Monolith: schmal, weich fallend, leicht gebogen, ohne Kästchen, mit fließender Schrift.
Lesbar ist die Großfassung `BIG` (x-Höhe 34, Zeilenabstand 100, 26 Zeilen ohne Wiederholung, eigene Zeilen höchstens 26 x-Höhen breit); in der Totale
sind das etwa 20 px x-Höhe, in der Nahsicht 60 px.
Zustände: voll (H.17) → stockt (1.01) → blasser (2.30) → zwölf Kerben am Rand (3.14) → kürzer (5.03) → fast leer (8.06) → 12 gegen 10 Jahre (9.17)
→ Zeilen kehren zurück (9.36) → voll, mehr als zwölf Kerben (10.02). Zwischen diesen Stellen kommt sie nicht vor.

## Bewegungs-DNA

| | |
|---|---|
| Tempo | ruhig, von der Stimme geführt; ein Bild pro Satz, in Sätzen über 5 s 2–3 Beats auf ihr Wort |
| Easing | Kamera quart in-out, Landungen expo-out, Überschwingen nur bei Schlössern, Hebeln, Signalen |
| Physik | Papier fällt weich und schwingt nach; Gold ist schwer; Cyan ist leicht und verzögerungsfrei; Seile straffen sich vor jeder Bewegung |
| Schrift | Zitate bauen sich im Takt der Stimme Wort für Wort, immer mit Namen darunter |
| Übergänge | ein Element aus Bild A wird zur Form in Bild B; harte Schnitte nur an den fünf Werbepausen und bei echten Clips |
| Kamera | globaler Atem hört nie auf, keine Reißschwenks, Endbild 15 s fast still |
| Druckbild | Editorial-Grain, Stipple, Vignette; keine Glanzflächen |

## Farben

Nachtblau und Indigo (Welt) · Amber und Gold (Mensch, Geld, Preis der Warnung) · Cyan (Maschine: Scheibe, Ringe, Handschrift; nie Gesicht, Gehirn,
Roboterkopf) · Creme (Papier, Schrift). Station 9 Prärie-Dämmerung, Station 10 Morgen. Kein Rot.
**Mäntel (eine Farbe = eine Person):**
- **Gelb** (`LOOK.coat`, `#eba524`): nur Jacob Coxon, auch als Figur des Leitbilds (H.01–H.10, 4.x, an allen Stellen, an denen er gemeint ist).
- **Orange** (`LOOK.you`, `#e4702f`): nur „du“, die Zuschauerin, der Zuschauer (H.11 letztes Bild, H.12–H.16, 3.16, 3.27, 4.02 und jede weitere Zeile mit „you“).
  Der Affe übernimmt in H.14 genau diesen Mantel (`monkey(…, { coat: 1, wear: LOOK.you })`, das ist die Voreinstellung) und trägt ihn in H.15, H.16 und 3.16.
  Wo `docs/shots.md` bei „du“ noch „gelber Mantel“ sagt (3.27, 4.02), gilt Orange.
- Alle anderen (Kollegen, Lesende, Kokotajlo, Chefin, Passanten) tragen Blau, Violett oder Petrol (`LOOK.indigo`, `plum`, `slate` und eigene), nie Gelb oder Orange.
Instrument Serif für Zahlen, Zitate, Titel, Inter für Beschriftung. Untere 18 % bleiben für Untertitel frei.

## Bau-Stationen (vier Agenten)

| Agent | Abschnitte | Zeit | Wow-Moment |
|---|---|---|---|
| Hook + 1 | H, 1 | 0:00–2:48 | H.17: aus der Leine des Affen wird die Gedankenseite |
| 2 + 3 | 2, 3 | 2:48–6:44 | 2.19: eine Scheibe verweigert sich, der Strom teilt sich; 3.24: das Flugzeug schummelt |
| 4 + 5 + 6 + 7 | 4–7 | 6:44–12:58 | 4.16: leere Planschubladen; 6.20: Maschinen bauen Maschinen; 7.01: einer geht hinein |
| 8 + 9 + 10 | 8–10 | 12:58–19:37 | 8.24: ein Bremsseil für alle; 9.11: 50 Wagen stehen; 10.11: Heimweg ohne Karton |

Die beiden großen Blöcke werden im Bau in je zwei Durchgänge geteilt (4+5 / 6+7 und 8 / 9+10), damit kein Agent mehr als ~55 Zeilen auf einmal baut.

## Übergangskarte (tragende Verwandlungen)

| von | nach | was sich verwandelt |
|---|---|---|
| H.01 | H.02 | Schatten der Figur und Lichtkeil → Namenslinie (Kamera geht hoch und herum) |
| H.02 | H.03 | ein Sturzflug ohne Schnitt: sein Karton auf der Karte wächst zum Haus ANTHROPIC, der Schlitz des Kartons wird der Eingang; die Warnwelle legt den Boden des nächsten Bildes frei |
| H.03 | H.04 | die zwei gleichen Fenster drehen sich auseinander: CLAUDE auf die Kante → Bildschirm der Chefin, CHATGPT → Bürofenster zur Stadt |
| H.04 | H.05 | Schreibtischlicht → Sprechblase, Bildschirm schwenkt zu uns |
| H.05 | H.06 | Chat-Cursor → Kante des Glaskrugs, Antwort zerfällt in Goldplatten |
| H.06 | H.07 | aus dem Fuß des Krugs läuft eine Goldlinie über den Tisch → Zeitschiene, zwei leere Monatsrahmen klappen aus ihr hoch, am Ende steht das Schloss |
| H.07 | H.08 | Schlüsselloch → Türspalt |
| H.08 | H.09 | eine Welt: der Weg läuft vom Spalt weiter in den Park, das Haus schrumpft in die Skyline (sein Spalt leuchtet weiter), Laterne und Bank kommen ihm entgegen |
| H.09 | H.10 | derselbe Laternenkegel wird breiter und fest → Lichtfläche des Zitats, er bleibt unten auf der Bank sitzen |
| H.10 | H.11 | Laterne zieht die Wörter ein → Scharnier des Zirkels, Kegelkanten → Schenkel; der Kegel öffnet sich wie ein Fächer → Zeichenbrett |
| H.11 | H.12 | Lineal biegt sich zur Rennbahn, Zirkel faltet sich zu „du“ im orangen Mantel, die Kamera kommt auf Augenhöhe herunter |
| H.12 | H.13 | Bahn kippt auf die Kante → Waagbalken, vier Scheiben → Naben |
| H.13 | H.14 | Waage dreht sich, die Namen bleiben stehen; die Waage bremst, dein Mantel behält den Schwung und landet auf dem Affen |
| H.14 | H.15 | Fensterlicht an der Wand öffnet sich → Abendhimmel; Ringscheibe → Riesenschuh (Umriss `SHOE_OUT`), Schnur der Schale → Leine |
| H.15 | H.16 | zweites Bein geht vorbei, Leine strafft sich → Schreiblinie |
| H.16 | H.17 | geschriebene Lichtzeile → erste Tintenzeile: eine Papierrolle läuft aus der Maschine herunter über sie hinweg, dahinter steht dieselbe Zeile auf Papier |
| H.17 | 1.01 | Kamera fährt über die Köpfe der Lesenden in die Bahn, bis sie das Bild füllt (siehe unten) |
| 1.02 | 1.03 | Hintertür → Durchstreichung |
| 1.06 | 1.07 | Papierbahn → Telefonbildschirm |
| 1.12 | 1.13 | Gedankenwolke → Papierbahn |
| 1.16 | 1.17 | Agent → Punkt der Zahl 1,200 |
| 2.01 | 2.02 | erhobene Hand → Spickzettel |
| 2.09 | 2.10 | Ergebnisstrich → Licht unter der Tür |
| 2.15 | 2.16 | Diagrammstrom → Fassade |
| 2.22 | 2.23 | Bekanntmachung → leerer Absender-Umriss |
| 2.26 | 2.28 | Heftlinie → Skala → Wand aus Schlössern |
| 3.03 | 3.04 | kürzer werdende Streifen → Treppe |
| 3.08 | 3.12 | Zahnkranz wächst weiter |
| 3.15 | 3.16 | aufgelöste Zeile → Leine |
| 3.21 | 3.22 | Bleistift → Gehaltssäule |
| 3.29 | 3.30 | Münze → Lampe |
| 4.09 | 4.10 | langer Hebel wippt |
| 4.11 | 4.12 | Tür → Seite des Grundrisses |
| 4.16 | 4.17 | Schubladen → endende Gleise |
| 4.24 | 4.25 | Lampe → Knopf |
| 5.04 | 5.05 | Warnschild → Werbetafel |
| 5.08 | 5.10 | Hauswand → Leitungen darin (Clip dazwischen) |
| 5.14 | 5.15 | Zahl → Ballon |
| 6.01 | 6.02 | Papierband → endloser Vertrag |
| 6.02 | 6.03 | Vertragszeile → Fußnote |
| 6.12 | 6.13 | leere Unterschriftszeile → Zeitungszeilen |
| 6.17 | 6.18 | Mikrofon → Senatspult |
| 6.24 | 6.26 | Felder → Tacho |
| 6.26 | 6.27 | Tacho → Drehtür |
| 7.04 | 7.05 | Preisschild → Goldwaage |
| 7.11 | 8.01 | Punkt unter dem Tuch → Uhr aus Licht |
| 8.02 | 8.05 | Goldkrug → Sand der Sanduhr |
| 8.11 | 8.12 | ausgelegtes Flugzeug → Kabinenfenster |
| 8.17 | 8.18 | Laufbahnen → Bankraster |
| 8.21 | 8.22 | erhobene Hand → Unterschrift |
| 8.36 | 8.37 | Förderband → Schienen |
| 9.05 | 9.11 | Luftschlauch → 50 Wagen |
| 9.13 | 9.14 | Holzlettern → Gesetzblatt |
| 9.21 | 9.22 | gerissenes Band → Bremsseil |
| 9.24 | 9.25 | Sprechring → runder Esstisch |
| 9.35 | 9.36 | warmer Kartenrand → Pultlampe |
| 10.08 | 10.09 | Zeichnung → offener Gedankentext |
| 10.10 | 10.11 | Fingerabdruck-Licht → Licht in der offenen Tür |

### Übergabe H.17 → 1.01

Die Kamera ist beim Zeilenbeginn 1.01 (73,63 s) noch in Bewegung und kommt 0,5 s danach an. 1.01 zeichnet dieselbe Szene weiter, ohne Schnitt; geprüft:
`pg.draw(ctx, t)` ist ab 73,63 s Bildpunkt für Bildpunkt das Bild von H.17.

    import { page17, LEN17 } from '../lib/sH_parts.mjs';   // const pg = page17(T, R);   (nur T und R; der dritte Parameter gehört H.17)
    import { BIG, bigText, thoughtPage } from '../lib/f123_kit.mjs';
    pg.draw(ctx, t);                                       // Halle + Auge + Bahn, wie H.17 sie verlässt
    pg.hall(ctx, t); pg.eyeDraw(ctx, t);                   // oder in Ebenen …
    pg.page(ctx, t, { lines: (i) => …, bright: (i) => …, loop: { i: 8, u } })   // … mit jeder Option von thoughtPage: stockende Schrift über lines(i) 0..1, Leuchten über bright(i), Kringel hinter Zeile i über loop
    const Z = pg.cam(t);                                   // {s, x, y}: px je Einheit, Bildpunkt der oberen Mitte der Bahn; für eigene Kamerafahrten hier ansetzen

Endlage: s = 1,76, x = 960, Zeile 7 („no, that is not right yet“) steht fertig geschrieben auf Bildhöhe y ≈ 560, darunter ist die Bahn leer: Zeile 8 gehört 1.01
(y ≈ 735, Zeilenabstand 176 px). Danach steigt die Kamera 26 px in 3 s; braucht 1.01 mehr Zeilen, muss sie schneller steigen (y > 885 bleibt frei).
Schrift der Bahn: `BIG` (`xh` 34, `pitch` 100, `left` −436, Text über `bigText(i)`); eigene Zeilen über `text: (i) => …`.

## Werbepausen (harter Schnitt genau an der Marke, mit Formreim)

1. 2:46 nach 1.20: zurückgeschobener Stuhl → Klassenzimmer. 2. 6:42 nach 3.30: Lampenreihe → Büro im Aufriss.
3. 9:54 nach 5.17: beschlagene Scheibe → Türschild. 4. 12:57 nach 7.12: Tuch → fallendes Tuch. 5. 15:33 nach 8.37: Schienen → Prärie.

## Wiederkehrende Fäden

- **Karton** (H.01, H.04, H.06, 4.18, 8.27, 9.32): Preis des Gehens; am Ende fehlt er.
- **Goldkrug, AT LEAST $1,000,000** (H.06, 4.18, 8.02, 9.28). **Leeres Planrechteck** (4.19, 4.22, 5.03, 9.27, 9.38), füllt sich nie ganz.
- **Die Klasse** (1.18, 2.01–2.20, 6.22, 8.18–8.21, 9.31). **Rückenschmerz** (1.09, 8.29, 10.07). **Affe an der Leine** (H.13–H.16, 3.16).

## Genauigkeit (Bild darf nicht mehr behaupten als `faktencheck.md`)

- Kokotajlo: „were ready to give up“, nie „gave up“. Coxon: „at least a million“, Anteile lagen zwei Monate vor dem ersten Stichtag.
- 5.02: „over safety or over how they are run“, keine Namen. 8.16: Grund der Pausen unbekannt. 7.09: Wann und Warum offen.
- 1.08 nennt Google als Quelle. 6.24/6.25 sind Kokotajlos Schätzung (Name dazu). 9.02 „the story goes“: zurückhaltend, kein Blut.
- Firmennamen nur als Text, keine Logos. Keine Porträts, keine KI-Bilder. Altman und Huang kommen nicht vor.

## Nicht wiederholen

- #118 (gleichzeitig im Bau): goldenes Kästchen-Blatt vor Sternenhimmel, Liste mit Tintenhaken, zwei Leitungen, Hochsprunglatte, neuer Stern über der
  Stadt, Handtuch-Gebirge, Dominoreihe, Bootsspur, Lichtring im Krankenhausflur, Punkteschale, Fragezeichen-Himmel, Flur mit Schlüssel und Tochter.
- #103: Lichtarm, Ring als Schleife, Labortür-Wand, Jahrestreppe, Tempohebel, END OF 2028. #115: goldene Kurve über der Stadt, vier Schlösser,
  DNA-Helix, Glasvitrine, Laptop-Zimmer. #105: Banktempel, Straße der drei Banken, Kassenbuch, Schutzkuppel. #98: Mondkapsel, Ankunftstafel. #77: Klapptafel, Ring.
- 2.28 (Schlösser) und 6.26 (Tacho) müssen deshalb anders aussehen: viele kleine Schlösser verschiedener Bauart, Tacho nur als Halbkreis aus Feldern.
