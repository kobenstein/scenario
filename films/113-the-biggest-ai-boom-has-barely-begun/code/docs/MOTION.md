# Film 113 · Regie: Bildwelt, Lexikon, Farben, Grenzen

**Der Film in einem Satz:** Der KI-Boom hat kaum begonnen, weil vier von fünf noch nicht da sind. Vorsprünge halten nur noch Wochen, Vertrauen hält. Wer beides verbindet, dem kann man es nicht an einem Tag nehmen.
Machart: Film 123 („Insider“), Jakobs bester Stil (24.12.2026). Motive: alle eigen, keines aus Film 123.

## Lexikon (ein Ding bedeutet im ganzen Film dasselbe, sieht immer gleich aus und kommt aus `lib/props.mjs`)
| Bedeutung | Ding | Aussehen |
|---|---|---|
| Modell | **Stein** (`stone`) | geschliffener cyan Edelstein in dunkler Fassung, jede Generation größer und mit mehr Facetten, leuchtet von innen |
| Gelegenheit | **Riss** (`slit`) | waagrechter Riss in dunklem Papier, die beiden Bögen gehen auseinander, dahinter hängen wärmere Bögen, goldenes Licht kommt als Band von unten. Länge = Dauer. Nie eine Mandel, nie hochkant: das liest man als Auge |
| deine Arbeit | **Schuhschachtel** (`shoebox`) | Karton mit Deckel und zwölf Monatsfächern, weiße Quittungen |
| ein neuer Dienstag | **Kalenderblatt** (`leaf`) | Abreißblock, MONDAY in Creme, TUESDAY in Gold |
| eine Arbeitswoche | **Wochenbrot** (`loaf`) | Brot aus fünf Scheiben MON bis FRI |
| Geld für Software und Dienste | **Backblech** (`rolls`) | ein Brötchen links, sechs rechts |
| die falsche Geschichte | **Märchenseite** (`storyPage`) | Buchseite mit dem Satz unten, Wörter werden golden durchgestrichen |
| der Vorsprung | **Eis am Stiel** (`lolly`) | „HEAD START“, warmes Eis am Holzstiel, schmilzt: 2.119 von Hand zu Hand, 3.29 groß in der Sonne, S.27 nur noch Stiel und Pfütze |
| zwei Tempi | **Uhr** (`twoClock`) | ein rasender cyan Zeiger, ein kaum bewegter bernsteinfarbener |
| vier von fünf | **Planet als Eisberg** | ein Fünftel hell über Wasser, vier Fünftel dunkel darunter |
| was an einem Tag weg ist | **cyan Welle** | steigt hoch, hält, bricht erst in S.32 |

**Märchenseite, roter Faden (Wortlaut immer genau so):** „A couple of years ago, in San Francisco, there was one moment. A few young programmers were standing in the right place, and they took all of it. The end.“
Gestrichen wird: 1.11 „in San Francisco“ · 2.70 „one moment“ · 3.35 „all of it“ · 3.53 „young“ · S.38 „The end.“ Was gestrichen ist, bleibt auf jeder späteren Seite gestrichen (`storyPage(…, { struck: [...] })`). In H.34 fahren Striche probeweise durch fast alle Wörter, danach ist die Seite wieder sauber.

**Hafen = Leitbild, nur fünfmal:** H.01 · 1.14 bis 1.19 (offenes Meer) · 2.120 · S.39 bis S.42 und Endbild. Sonst nirgends Hafen, Boot oder Meer, außer die Zeile sagt es.

## Menschen (Silhouetten mit Haltung und Volumen, kein Gesicht; Aussehen in `lib/props.mjs`, `WHO`)
**Du** = gelbe Regenjacke, dunkle Haare, immer und nur du (auch drinnen, auch als Buchhalterin oder Buchhalter). Niemand sonst trägt Gelb. Die fünf Bekannten: Bäckerin (cremefarbene Schürze, petrol Kittel, Dutt), Installateur (blaue Latzhose, cremefarbenes Hemd, Kappe), Großmutter (fliederfarbener Mantel, weißer Dutt), Dachdecker (orangebraune Latzhose, moosgrünes Hemd, blaue Mütze), Studentin (grüner Hoodie, cremefarbene Kopfhörer).
Die jungen Programmierer und die Leute aus den Labs: violette Kapuzenpullis. Fremde: Indigo, Schiefer, Pflaume. „You“ im Text heißt: du bist im Bild. Pronomen für dich im Code und in Notizen: neutral.

## Farben und Licht (pro Bild genau EINE Lichtquelle, Schatten sind Korn)
Cyan gehört nur der Maschine. Gold und Bernstein: Menschen, Wärme, Geld, Gelegenheit. Creme: Papier, Schrift. Kein Rot, keine Logos, keine Porträts.
| Teil | Farbweg |
|---|---|
| Hook | Nachtblau und Gold, dazwischen Morgenlicht auf der Mole, Meerestiefe, Strand in Violett und Gold |
| 1 Ort | Taghelles Deck (Creme, Petrol, Himmelblau) → Abendstraße in Violett und Orange → Bäckerei bei Nacht in Bernstein → Meer → Schnee in Flieder |
| 2 Tempo | Winterblaues Büro → oranger Morgen → violetter Stein (Gericht) → Frühling in Grün und Rosa → Sommer hell → Abend |
| 3 Langsame Dinge | Cyan gegen Bernstein, Regen in Petrol, Frühling im Geröll, Werkstattlicht, Höhle in Bernstein, steigendes dunkles Wasser, Büroabend |
| Schluss | Morgendämmerung → heller Vormittag in der Straße → goldener Hafen |
Der Film darf hell sein: mindestens jedes vierte Bild spielt am Tag oder auf hellem Papier. Nie mehr als drei Nachtbilder hintereinander.

## Grenzen zwischen den Bauabschnitten (beide Seiten halten sich genau daran; die Form steht am Ende von A und am Anfang von B an derselben Stelle)
| Grenze | Ende von A | Anfang von B | Träger (in A als `out`) |
|---|---|---|---|
| H.35 → 1.01 | Riss durch die Märchenseite, dahinter goldenes Hafenlicht | dieselbe Seite heil in derselben Lage, Lampenlicht sucht „in San Francisco“ | der Riss schließt sich wie ein Reißverschluss, das Licht wird zum Lampenkegel |
| 1.46 → 2.01 | dunkles Schneefeld, nur der Kopf des Mikrofons ragt noch heraus | Schleifbank im Dunkeln | harter Schnitt (Werbepause) |
| 2.51 → 2.52 | Riss im Stapel dunkelblauer Aktenmappen, eine Hand greift ins Licht | Kalenderblatt FEB 3, 2026 segelt an einer Wand aus Gesetzbänden herunter | harter Schnitt (Werbepause) |
| 2.79 → C1 → 2.80 | Leinwand im Hörsaal, Lage selbst wählen, `openInto([x, y, w])` aus `scenes/clip.mjs` | Clip schrumpft auf das Kalenderblatt, `setClipOut([x, y, w])` | in `scenes/clip.mjs` fertig |
| 2.86 → 2.87 | cyan Lichtkreis (Mitte 960/470, Radius 300) | der Kreis ist die Tinte im Glas von oben, die Feder taucht hinein | der Kreis bleibt stehen, die Umgebung wechselt unter ihm |
| 2.109 | Rollo fast unten, Streifen Licht | Winterstraße | harter Schnitt (Werbepause), gehört ganz zu s2c |
| 2.128 → 3.01 | Reißnagel im Kommentarzettel | Fahnenstange FIRST in der Sandbank | der Nagel wird zur Fahnenstange (Mitte x 960, Fuß y 700) |
| 3.43 → 3.44 | nur deine Hängebrücke hängt noch über der Schlucht | Dachdecker auf dem First | harter Schnitt (Werbepause) |
| 3.92 → S.01 | warme Linien laufen auf dich zu, Hand in Hand | Fassade der Apotheke in der Dämmerung | die Linien werden Efeuranken an der Fassade |
| S.04 → S.05 | vier goldene Kalenderblätter wie Karten auf dem Tisch, von oben | Tischtelefon | harter Schnitt (Werbepause), gehört ganz zu sS |
Harte Schnitte gibt es nur an den fünf Werbepausen. Alle anderen Übergänge sind gestaltete Verwandlungen.

## Eigene Motive
Maßgeblich ist `/home/user/scenario/films/MOTIVE.md`: Was dort bei einem anderen Film steht, ist vergeben. Der Bildplan ist am 24.12. komplett dagegen geprüft. Wer ein Bild ändert, prüft es selbst dagegen.
**Aus Film 123, hier verboten:** Goldene Tür, Ringscheibe, Punkte-Weltkarte, isometrisches Haus, zwei Sprechfenster, Krug mit Schloss, Parkbank mit Laterne und Zitat, Zirkel auf Lineal, Rennbahn mit Scheiben, Waage mit Affe, Riesenschuh mit Leine, Handschrift-Papierbahn, Hintertür-Bauplan, geprägte Buchstaben, Neongasse, Bettkante, Vorhang-Handy, Sofapaar, Datumsbanner, 3D-Wort AGENT, Prüfungssaal, Wäscheleine, KEEP-OUT-Tür, Briefkastenstraße, Klassentorte, Tresorrad, Gittertor, Pinnwand, Skyline mit Lücke, Sonnenuhr-Zebrastreifen, Mathearbeit, Schlosswand, Lupe, Zeiger mit „=“, Brille auf Test, Münzwand, Zug, Hangar, Bordkarte, Kabine, Schreibtische von oben, Sanduhr, Planschrank, Laterne als SUBSCRIBE-Knopf, Bild in Papierebenen.
**Abgenutzt, höchstens einmal im Film und nur, wenn der Satz es nennt.** Vergeben sind: der eine leere Stuhl (1.30, besetzt in S.20), die eine Nachtstadt mit Fenstern (2.47), das eine Haus im Schnitt (2.04). Kein weiterer leerer Stuhl, keine Lupe, kein Preisschild, kein Schlüssel, keine Laterne in der Hand, kein Stempel, keine Sanduhr, kein Münzstapel, kein weiteres Haus im Schnitt. Kalenderblatt und Uhr nur in der Form aus dem Lexikon.
**Kommt in unserem Film genau einmal vor (die Stationen entstehen gleichzeitig, also nicht anderswo benutzen, auch nicht als Nebensache):** Kerze 1.32 · Torte 1.24, wieder in S.19 · Teigglas als Balken 1.33/1.34, kleines Glas in der Hand 3.24 · Garderobenhaken 1.38 bis 1.41 · Regalgang 2.22/2.23 · Kranhaken 2.20 · Hängebrücke 2.29/2.30, wieder in 3.42/3.43 · der Stein hinter den Dächern 2.34 und 2.41 · Aktenmappen 2.51 · Setzkasten 2.64/2.67 · Sushi-Band 2.80 · Fließband 2.111 · Hörsaal 2.77/2.79, dieselbe Bühne von der Seite 3.71 · Säulen 2.02, wieder in 2.95 · Lagerfeuer 2.122 bis 2.126 · Rollo 2.109 · Knopfjacke 3.04 · Stadtplan 3.23/3.24 · Türglocke 3.08, wieder in 3.30 · Bergrutsch 3.11 · Kürbisfeld 3.54 bis 3.58 · Schnüre mit Dosen 3.60 und 3.64 · Wasser im Raum 3.65 bis 3.70 · Zirkuszelt 3.74 bis 3.77 · Briefschlitz 3.80 bis 3.82 · Eier S.24 · Schild, das sich umdreht S.25.

## Genauigkeit
Bilder behaupten nie mehr als der Text und `../skript/faktencheck.md`. Quellen stehen klein im Bild, wo die Shotliste sie nennt (Inter 500, 26 bis 28 px, y über 885). Der Name der Podcast-Firma (Huxe) erscheint nirgends. Firmennamen nur als Schrift, keine Logos. Zukunftsszenen (2.33 bis 2.50, 2.110 bis 2.115, S.02 bis S.34) tragen einmal klein „SCENARIO“ an ihrem Anfang.
