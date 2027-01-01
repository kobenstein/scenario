# Motion-Kritik · Film 126 · Teil 2a, Runde 2

Geprüft: 4:34,54 bis 6:17,75 (Filmsekunden 274,54 bis 377,75), Zeilen 2.01 bis 2.28. Vom echten Clip C7 (308,51 bis 323,05) nur Einstieg, Ausstieg und Beschriftung. Grundlage: Vorschau 960×540 ohne Ton, jede Zeile in voller Größe, jeder Übergang Bild für Bild, dazu beide Nähte (1b → 2a, 2a → 2b).

Werkzeuge vorher: `pruefen.mjs` über den ganzen Teil „Alles in Ordnung“, fünfmal KURZ (2.04, 2.08, 2.22, 2.24, 2.25) · `pruefen.py` 9 Sprünge, 3 harte Schnitte, Bewegung 0,76 (p90 4,17), Stillstand 2,07 %, Helligkeit 99,9 · `blitz.py` 196, `zurueck.py` 88, `plopp.py` 18, `plopp3.py` 105.

Werkzeuge nachher: `pruefen.mjs` über alle geänderten Stellen und beide Nähte „Alles in Ordnung“, dieselben fünf KURZ · `pruefen.py` auf der abgegebenen Datei 11 Sprünge, 3 harte Schnitte (Rückkehr aus der Werbepause und zwei im echten Clip), Bewegung 0,75 (p90 4,10), Stillstand 2,03 %, Helligkeit 99,95 · `blitz.py` 187, `zurueck.py` 72, `plopp.py` 15, `plopp3.py` 100 (die letzten beiden auf der Fassung davor, seitdem ist nur 363,2 bis 367 neu). Alle Sprünge und alle neu dazugekommenen Funde angesehen, keiner ist ein Fehler: Gecko, Hand auf dem Tisch, Ventilatorflügel, Blume, zwei Sender-Untertitel, vier Klapse.

Bearbeitet und benotet von `claude-opus-5-6`.

| | Note (Vorschau, gilt) | meine Einschätzung nach dem Ausbessern |
|---|---|---|
| Bild zeigt den Satz | 8,5 | 8,5 |
| Stil: Licht, Schatten, Form, Maßstab, Tiefe | 7,5 | 8 |
| Eigene Motive (gegen `films/MOTIVE.md`, vor den Referenzbildern benotet) | 9 | 9 |
| Bewegung und Kamera | 7,5 | 8 |
| Übergänge | 7,5 | 8,5 |
| Abwechslung | 9 | 9 |
| **Gesamt** | **7,5** | **8** |

Die linke Spalte stand fest, bevor ich den Bericht der Vorrunde und die Vermutungen geöffnet habe (31.12., 20:10 UTC). Die rechte Spalte ist mein Urteil über meine eigene Arbeit. **Danach frei: Gesamt 8, kein Muss-Punkt offen.**

**Zwei Sätze:** Der Teil trägt sich ohne Ton, am stärksten von 2.13 bis 2.17 (Mutter klopft, Roboter klopft, Regler auf OFF, vier fremde Fenster klopfen auch) und in 2.26 bis 2.28. Von der 8 hielten ihn Hände und Arme ab, die nicht am Körper saßen (2.03, 2.04, 2.23), eine Geste, die niemand lesen konnte (2.27), und drei Übergänge mit zwei Bildern übereinander; schwächer gezeichnet als die Referenz war nur die Lehrerin in 2.03.

Warum die Noten so sind:
- **Bild zeigt den Satz:** 26 von 27 Zeilen versteht man ohne Ton. Nur 2.27 nicht, dort lief alles zu schnell durcheinander.
- **Stil:** Licht, Korn, Stoff, Tiefe und Maßstab auf Höhe der Referenz. Der Abzug kam vom Körperbau.
- **Bewegung und Kamera:** Die Kamera fährt fast immer mit einem Grund. Abzug für 2.27 und die drei Tapeten in 2,9 s (2.02).
- **Übergänge:** Die Ideen gehören zum Besten des Films. Vier hatten ein Doppelbild oder eine Schere.
- **Abwechslung:** Ort, Blick, Maßstab und Licht wechseln fast mit jedem Satz.

Zu den Wünschen des Auftraggebers: mehr Licht ist da (Helligkeit 100, Film #123 hatte 79 bis 90). „Minimal zu schnell“ traf noch auf 2.27 zu, dort steht jetzt eine Geste statt drei. Die Bewegung liegt mit 0,75 knapp unter dem Ziel 0,8.

Würde und Fakten: Kein Wort im Bild ist geändert, keine Aussage kam dazu. Die Frauen arbeiten aufrecht, ruhig und mit Können, nichts zeigt sie arm oder klein. 2.18 sagt weiter nur „vielleicht“ (der Roboter steht nur in der Spiegelung, nicht im Zimmer), 2.23 weiter „ONE PERSON, ONE LAB TEST“. Unter C7 stehen keine eigenen Untertitel.

### Motiv-Abgleich
Alle Bilder eigen, kein Treffer in `films/MOTIVE.md`. Am nächsten: Handtuch als Landschaft (#118), Ringe (#111), Kerzenuhr und Handrücken (#117), Apfelschale mit Zeitcode (#116). Keines ist dasselbe Bild.

### Die fünf schwächsten Szenen
Stand vor dem Ausbessern. Alle fünf sind im selben Bildgedanken behoben, keine braucht ein neues Bild.

**1. 2.03 Die Arme der Lehrerin · 281,5 bis 285,8**
Was stört: Ihr Arm im Bild links ist 450 px lang, Kopf und Rumpf zusammen nur 480 px. Der Unterarm ist dünn wie ein Stock, die Hand knickt im rechten Winkel weg, der andere Ärmel ist ein Stummel. Es ist die erste große Figur des Teils, und sie steht für eine echte Frau.
Stattdessen: Arme mit festen Knochenlängen, die an ihren Schultern sitzen. Sie geht mit dem Tuch mit, wenn sie faltet.
Code: `lib/s2a_parts.mjs:185` bis `:270`

**2. 2.27 Drei Gesten in 0,8 Sekunden · 372,97 bis 373,81**
Was stört: Winken, Zeigen, Schnipsen. Die Finger springen in einem Bild um, der Daumen verschwindet, seine Glöckchen liegen als Haufen auf dem Handteller. Beide Hände zeigen nie dasselbe, dabei heißt der Satz „They can copy what your hand does“.
Stattdessen: Winken, dann auf „does“ ein einziger Zeigefinger. Er steht, bis der Roboter ihn nachgemacht hat.
Code: `scenes/s2a.mjs:97` bis `:125`, `lib/s2a_parts.mjs:1988`

**3. 2.23 Gebrochene Handgelenke · 359,9 bis 363,9**
Was stört: Bei beiden Händen läuft das Handgelenk nach links unten, der Ärmel sitzt daneben und läuft nach rechts. Das ist die Szene, die etwas beweisen soll.
Stattdessen: Der Arm dreht sich mit, wenn die Hand das Holz aufrichtet.
Code: `lib/s2a_parts.mjs:1805`

**4. 2.04 Arm auf dem Ärmel, Schere beim Einstieg · 285,8 bis 287,8**
Was stört: Von oben liegen ihre Unterarme wie Stäbe auf den Ärmeln. Beim Einstieg läuft ein Übergangsflügel gegen die Drehrichtung des Ventilators, vier Bilder lang kreuzen sich zwei Flügel wie eine Schere.
Stattdessen: Der Ärmel liegt über dem Arm. Der erste Flügel des Ventilators selbst wischt das Bild.
Code: `lib/s2a_parts.mjs:274`, `scenes/s2a.mjs:250`

**5. Doppelbilder an zwei wichtigen Übergängen · 290,41 bis 290,67 und 342,94 bis 343,11**
Was stört: 2.05 → 2.06: Ein blasses, halb durchsichtiges Rechteck legt sich acht Bilder lang über die Hände der Roboter. 2.16 → 2.17: PICK UP, OFF und die Punkte des Reglers stehen sechs Bilder lang über der Hauswand.
Stattdessen: Zwei Arme ziehen ihr Tuch auf, bis es die Tapetenwand ist. Und: erst gehen die Wörter vom Regler, dann wird es Hauswand, dann geht nebenan das Licht an.
Code: `scenes/s2a.mjs:307` und `:444`

### Muss
Alles erledigt und Bild für Bild angesehen. Zeilennummern gelten für meine Kopie, Ordner `films/126/code/`.

| Zeile · Zeit | Was war | Was ist | Behoben in |
|---|---|---|---|
| 2.03 · 281,5 bis 285,8 | Arme zu lang, Stock und Stummel | Zwei Arme mit festen Längen, sie beugt sich mit dem Tuch. Ihre Hände warten, bis es liegt, und legen sich dann darauf | `lib/s2a_parts.mjs:185`, `:212`, `:239`, `scenes/s2a.mjs:218`, `:248` |
| 2.03 → 2.04 · 285,2 bis 286,2 | Zwei Flügel kreuzen sich | Der Ventilator selbst wischt | `scenes/s2a.mjs:250`, `lib/s2a_parts.mjs:291` |
| 2.04 · 285,9 bis 287,8 | Unterarm liegt auf dem Ärmel | Arm kommt aus dem Ärmel | `lib/s2a_parts.mjs:274` |
| 2.05 → 2.06 · 290,3 bis 291,4 | Blasses Rechteck über den Händen | Zwei Arme ziehen ihr Tuch auf, es wird die Wand. Die vordere Reihe senkt ihre Tücher, die Helme kommen von unten | `scenes/s2a.mjs:307`, `lib/s2a_parts.mjs:374`, `:399`, `:463`, `:486` |
| 2.14 → 2.15 · 336,8 bis 336,95 | Ein Tuch löst sich vier Bilder lang in einen Stapel auf | Das nahe Tuch legt sich von links nach rechts darüber, wie eine Falte mehr | `lib/s2a_parts.mjs:1183` |
| 2.16 → 2.17 · 342,3 bis 343,2 | Schrift des Reglers über der Hauswand | Wörter gehen (342,28 bis 342,60), leere Wand kommt (bis 342,93), dann das Fenster nebenan (bis 343,20) | `scenes/s2a.mjs:442`, `:444`, `:70`, `lib/s2a_parts.mjs:1127` |
| 2.23 · 359,9 bis 363,9 | Handgelenke gebrochen | Arm dreht sich mit | `lib/s2a_parts.mjs:1805` |
| 2.27 · 372,9 bis 374,3 | Drei Gesten, springende Finger, Haufen aus Glöckchen | Eine Geste, er macht sie 0,42 s später nach. Jedes Glöckchen bleibt auf seinem Knochen, verdeckte verschwinden | `scenes/s2a.mjs:97`, `:99`, `:109`, `lib/s2a_parts.mjs:1988`, `:2017` |
| 2.27 → 2.28 · 374,1 bis 375,1 | Finger verformen sich sechs Bilder lang zu einem Wulst | Die Hand öffnet sich und sinkt aufs Fell | `scenes/s2a.mjs:636` |

Beim Ausbessern neu gefunden, war schon in der Vorschau so:

| Zeile · Zeit | Was war | Was ist | Behoben in |
|---|---|---|---|
| 2.23 · 361,40 und 362,60 | Das Streichholz rutscht mit einem Satz von 62 px aus der tauben Hand und springt später in einem Bild 96 px hoch in die Finger | Es fällt dort, wo die Finger es hielten. Die Hand tastet, findet es, schließt sich und hebt es auf | `lib/s2a_parts.mjs:1709`, `:1732` |
| 2.23 → 2.24 · 363,73 bis 363,87 | Beim Einblenden schimmern die Gelenke der Hand durcheinander | Brille und Hand blenden als ein Bild ein | `scenes/s2a.mjs:574` |

### Kann
Erledigt:
- 2.02 · 278 bis 280,6: Die Leiter hatte ein Oval als Schatten. Jetzt fällt er vom Fenster weg zu uns, wie beim Bett (`lib/flat.mjs:312`).
- 2.07 · 298,6 bis 301,7: Das Bild im Visier war links und rechts gerade abgeschnitten, das Schild treppig. Jetzt runde Ecken und glatte Kanten (`lib/s2a_parts.mjs:605`, `:607`).
- 2.08 → 2.09 · 303,5 bis 304,0: Auf dem ersten Platz lag schon eine Scheibe, bevor die fliegende landete (`lib/s2a_parts.mjs:663`, `scenes/s2a.mjs:383`).
- 2.24, 2.25 · 363,3 bis 367: Der blaue Punkt am Fuß der Flammen sah in dieser Größe wie eine Kugel aus. Jetzt läuft der Fuß körnig ins Blaue (`lib/s2a_parts.mjs:1888`).
- 2.25 · 365,5 bis 367: Rauchfäden waren eckig wie geknickter Draht (`lib/s2a_parts.mjs:1845`).
- 2.28 · 374,9 bis 377,7: Das Stativ warf ein Oval, jetzt einen schrägen Schatten vom Licht weg (`lib/s2a_parts.mjs:2178`).

Offen, nach Nutzen geordnet. Nichts davon hält den Teil auf:
- **2.19 bis 2.21, der Armreif.** Sie trägt ihn links, an der Hand, die die Frucht hält (2.07, 2.18). Beim Roboter kommt er auf die rechte Hand, die mit dem Messer. „Her own hands“ wäre genauer, wenn es dieselbe Hand wäre. So ginge es, ohne neues Bild:
  1. `ownHands()` (`lib/s2a_parts.mjs:1533`): Der Ring rutscht im selben Moment und mit derselben Kurve wie jetzt (`slide`), aber am linken Arm herunter. Handgelenk über `handAt(left.x, left.y, 600, left.options).wrist`, Richtung zum Ellbogen `[-900, 640]`, Endlage 58 px vom Handgelenk. `ringOnArm(…, false)` vor der linken Hand zeichnen, `ringOnArm(…, true)` danach.
  2. `escape()` (`:1587`): Er fällt nicht bei x 1700, y 330, sondern an seinem Platz am linken Arm (etwa x 150, y 500), landet auf y 880 und rollt hinter der sitzenden Frau vorbei der Mango nach. Ab 355,4 muss er wieder dort sein, wo er jetzt ist: links von der greifenden Hand auf y 880, bei 355,8 auf x 160 und bei 356,4 auf x 270, langsam ausrollend. Den Rest von 2.21 rührt das nicht an.
  3. Der winzige Reif an der sitzenden Frau bleibt. Geräusch `2.20 $ 0.26` (354,93, „her bracelet rolls away“) danach gegenhören.
  Nicht selbst gemacht: Es choreografiert 2.20 neu, und 2.20 steht unter „Bleibt so“.
- 2.02 · 277,6 bis 280,5: Drei Tapeten in 2,9 s, jede nur 0,36 bis 0,5 s frei. Zwei wären ruhiger, der Satz ist aber kurz.
- 2.23: An den kleinen Flammen bleibt der blaue Punkt. Er kommt aus der gemeinsamen `flame()` in `lib/hands_props.mjs`, in dieser Größe stört er kaum.
- 2.15, 2.16 · 339,94 und 341,54: Das Tuch gibt beim Klaps in einem einzigen Bild nach. Der Rhythmus stimmt, zwei Bilder wären weicher.
- 2.12 → 2.13 · 329,17 bis 329,24: Ihre Hände gehen in vier Bildern hinter den Papierhut.
- 2.18 und 2.22: zweimal Fenster, die bei Nacht leuchten.
- C7: Beim Aufgehen (308,07 bis 308,13) und beim Schließen scheint der Clip zwei bis drei Bilder über dem anderen Bild. Das machen `openInto` und `closeInto` im Bausatz bei jedem Clip.
- Kurz ohne Übergang: 2.04 1,3 s, 2.08 1,3 s, 2.22 1,5 s, 2.24 0,7 s, 2.25 1,3 s. Das liegt am Sprechtempo. Alle fünf liest man sofort.

### Bleibt so
- 2.01 leeres Zimmer, Schatten des Ventilators, Gecko · 2.02 Tapetenrolle · 2.03 Handtuch als technische Zeichnung · 2.04 jeder Flügel ein Verschluss, 90 VIDEOS A DAY.
- **2.05, das Leitbild:** Lehrerin im Licht, vor ihr der Saal voller Roboterhände. 2.06 vier Helme vor drei Tapeten, die Hand auf der Blume.
- 2.07 Fenster im Sucher und im Visier · 2.08 offene Hand als Frage · 2.09 sechzig Scheiben, wischende Hand, Kreide.
- 2.11 das Tuch wird jünger · 2.12 leere Anleitung wird Papierhut · 2.13 goldenes Fenster, zwei Klapse, Kind · 2.14 dieselbe Hand aus Schale · 2.15 Rhythmus der Klapse · 2.16 Regler auf OFF, die Hand klopft trotzdem · 2.17 vier Fenster.
- 2.18 Roboter nur in der Spiegelung · 2.19 sie klein mit leeren Händen vor seinen riesigen · 2.20 alles rutscht ihm weg · 2.21 Lichtstreifen auf leerer Hand · 2.22 Schachtel groß wie ein Haus.
- 2.24 Brille · 2.25 Finger gehen aus wie Kerzen · 2.26 Hand voller Glöckchen gegen fünf · 2.27 er macht nach, einen Moment später · 2.28 Katze, warme Ringe, grauer Sucher.
- Übergänge 280,56 (Bahn wird Handtuch), 294,50 (Blume wird Mango), 329,13 (Papierhut), 333,10 (Haut wird Schale), 349,60 (Spiegelbild tritt heraus).

Vier dieser Einfälle habe ich berührt, aber nur in der Ausführung: Ventilatorflügel als Verschluss, Tuch wird Tapetenwand, Regler wird rundes Fenster, seine Hand macht nach. Der Einfall ist jeweils derselbe.

### Selbst ausgebessert
`aenderungen.diff`, drei Textdateien: `lib/s2a_parts.mjs`, `lib/flat.mjs`, `scenes/s2a.mjs`. Einspielen im Film-Ordner `code/` mit `patch -p1 < aenderungen.diff`. Trocken gegen das Original geprüft, es passt ohne Konflikt, und kein anderer Kritiker ändert diese drei Dateien.

`nachher.mp4` ist der ganze Teil (3097 Bilder, 960×540). Ungeänderte Stücke stammen aus der Vorschau, an keiner Stückgrenze springt etwas.

Nach dem Einbau Bild für Bild ansehen: 281,5 bis 286,3 · 290,3 bis 291,5 · 336,6 bis 337,3 · 342,2 bis 343,3 · 360,6 bis 364,3 · 372,2 bis 375,2.

### Satz für Satz
| Zeile | Satz | was das Bild ohne Ton sagt | Urteil |
|---|---|---|---|
| 2.01 | In India, there's an apartment where nobody lives. | Fertig eingerichtete Wohnung, Sonne auf dem Boden, Kamera auf einem Stativ, leerer Bilderrahmen, nur ein Gecko. | trifft, stark |
| 2.02 | Every so often, somebody changes the wallpaper. | Eine riesige Rolle fährt durchs Bild, dahinter eine neue Tapete, jemand auf der Leiter klebt sie. Dreimal. | trifft, etwas hastig |
| 2.03 | A woman with an engineering degree folds a towel there, and then she folds it again. | Ein Handtuch als Konstruktionszeichnung mit 60, 60 und 90 Grad. Sie faltet, klappt auf, faltet wieder, eine Kamera sieht zu. | trifft. Arme waren falsch, ausgebessert |
| 2.04 | About ninety videos a day. | Von oben durch den Ventilator, mit jedem Flügel mehr Tücher, 90 VIDEOS A DAY. | trifft, ausgebessert |
| 2.05 | She's a teacher, and her students are robots. | Sie steht im Licht auf einem Podest und hebt das Tuch, Reihen von Roboterarmen heben es mit. | trifft, stärkstes Bild |
| 2.06 | The new wallpaper is for them, so they learn that not every home looks the same. | Vier Roboterköpfe von hinten vor drei Tapeten, eine nach der anderen geht an, eine Roboterhand fühlt die Blume. | trifft. Einstieg ausgebessert |
| 2.07 | Another woman, in the city of Chennai, films herself slicing mangoes, so that a robot can learn it by watching. | Zwei Hände schneiden eine Mango, Schild CHENNAI, INDIA. Die Kamera geht zurück, dasselbe Bild liegt in einem Visier. | trifft |
| 2.08 | Why would anybody do that? | Ihre Hand geht auf, das Licht zieht auf eine Scheibe. | trifft |
| 2.09 | It pays about two and a half dollars an hour, and one of these teachers has done the math. | Sechzig Scheiben sind eine Stunde um die Zahl $2.50. Eine Hand wischt sie weg und schreibt 1 HOUR = 250 RUPEES. | trifft |
| 2.10 | [Clip C7] | Echte Aufnahmen, mit eingebranntem Untertitel des Senders. | Einstieg und Ausstieg lesen gut, je zwei bis drei Bilder scheinen durch (Kann) |
| 2.11 | It sounds strange, until you remember how you learned to fold a towel. | Ein Badetuch wird bei jeder Falte jünger, am Ende ist es ein Kinderhandtuch mit Ohren. | trifft |
| 2.12 | Nobody gave you a manual. | Faltblatt HOW TO FOLD A TOWEL mit sechs leeren Feldern. Es wird ein Papierhut. | trifft, Witz sitzt |
| 2.13 | You stood next to somebody, and you watched their hands. | Goldenes Fenster, eine große Hand faltet und klopft zweimal, ein Kind mit Papierhut schaut zu. | trifft, stark |
| 2.14 | Not many years from now, a robot is folding a towel in your bathroom. | Dieselbe Hand ist jetzt aus Schale, das Kind ist groß, es ist ein Bad. | trifft, Herz des Teils |
| 2.15 | When it's done, it gives the towel a little pat. | Roboterhand groß auf dem Stapel, zwei Klapse, am Arm ein Drehknopf. | trifft. Einstieg ausgebessert |
| 2.16 | Nobody programmed that pat. | Der Knopf springt auf OFF, die Hand klopft trotzdem. | trifft, stark |
| 2.17 | Somewhere in the world, somebody folds towels like that. | Vier fremde Fenster, in jedem derselbe Klaps. | trifft. Einstieg ausgebessert |
| 2.18 | The woman with the mangoes says she may get a robot herself one day. | Sie steht mit ihrer Mango am Abendfenster, in der Scheibe neben ihr ein Roboter. | trifft, ruhig |
| 2.19 | If all this works, she could be watching her own hands. | Riesige Roboterhände schneiden ihre Mango und tragen ihren Armreif, sie sitzt davor. | trifft, Reif am anderen Arm |
| 2.20 | If it works. | Alles rutscht ihm aus den Händen. | trifft |
| 2.21 | Watching may not be enough. | Er greift nach der Mango, sie rollt weg. Auf der leeren Hand liegt nur ein Streifen Licht. | trifft |
| 2.22 | Take something as small as lighting a match. | Eine Streichholzschachtel, groß wie ein Haus, eine Hand zieht ein Holz heraus. | trifft |
| 2.23 | Numb somebody's fingertips, and it takes them four times as long. | Oben brennen vier Hölzer, unten verliert eine taube Hand ihres und tastet danach. 4× AS LONG. | trifft. Hände ausgebessert |
| 2.24 | The eyes are fine. | Durch die Lesebrille sind zwei Flammen gestochen scharf, alles andere ist unscharf. | trifft |
| 2.25 | The touch is gone. | Fünf leuchtende Fingerkuppen gehen aus wie Kerzen, Rauch steigt auf. | trifft |
| 2.26 | Your hand is packed with thousands of sensors for touch, and no robot hand comes close. | Eine Feder streicht über eine Hand voller Glöckchen, alle läuten. Die Roboterhand hat fünf. | trifft, stark |
| 2.27 | They can copy what your hand does. | Du winkst und hebst einen Finger, er hebt ihn auch, nur deine Hand läutet. | vorher unlesbar, ausgebessert, trifft |
| 2.28 | What your hand feels, no camera can film. | Deine Hand liegt auf einer schlafenden Katze, warme Ringe. Im Sucher ist sie grau, ohne Ringe. | trifft, stark |

### Vermutungen aus `s2a-r2-verdacht.md` (erst nach allen Noten geöffnet)
| Vermutung | vorher selbst bemerkt | Ergebnis |
|---|---|---|
| Kurz geblieben: 2.04, 2.08, 2.22, 2.24, 2.25 | ja (Werkzeug) | stimmt, liegt am Sprechtempo, alle sofort lesbar |
| Angehende Fenster bei Nacht zweimal (2.18, 2.22) | nein | stimmt, fällt beim Ansehen nicht auf, Kann |
| Schatten der Hand über dem Tuch (2.13, 2.14) ist neu | nach den Noten geprüft | in Ordnung, wächst weich mit dem Weg der Hand |
| `typeGlides: true` | nach den Noten geprüft | in Ordnung, keine Schrift zittert |

## Neue Zeitpunkte für den Ton
Die Geräuschliste `audio/sfx/s2a.json` ist unberührt. **Kein Eintrag muss verschoben werden.**

| Zeile | Was man sieht | alt | neu | Eintrag in der Liste |
|---|---|---|---|---|
| 2.03 | Ihre Hände legen sich auf das Tuch | lagen ab 281,48 schon da | 281,60 bis 281,88 | keiner |
| 2.23 | Die taube Hand bekommt ihr Streichholz zu fassen | 362,60 | 362,40 | keiner. Es fällt weiter ab 361,40 und liegt bei 361,74 |
| 2.27 | Dein Zeigefinger geht hoch | 372,97 | 373,33 bis 373,61 | keiner |
| 2.27 | Seine Hand macht ihn nach | 373,21 bis 373,41 | 373,75 bis 374,03 | `2.27 $ -0.04` (373,79) passt jetzt genau |
| 2.27 | Fingerschnipsen, erst du, dann er | 373,4 bis 373,8 | gibt es nicht mehr | keiner |
| 2.27 | Deine Glöckchen läuten | 372,24 · 372,90 · 373,56 · 374,22 | 372,24 · 372,86 · 373,48 · 374,12 | keiner |
| 2.28 | Deine Hand liegt auf dem Fell | 374,8 | 374,93 | keiner. Das Schnurren (376,82) bleibt |

Ein Hinweis, nicht von mir verursacht: Das erste Streichholz klingt zu früh. Der Eintrag `2.23 0.48` reibt ab 360,38 und flammt bei 360,57 auf, im Bild reibt es ab 360,64 und brennt ab 360,80. Mit `2.23 0.71` läge beides aufeinander. Das zweite (`2.23 $ -0.42`) passt. Bitte prüfen, ob die 0,2 s Absicht waren.

## Für die Hauptsitzung
- **Gemeinsame Dateien:** keine der im Auftrag genannten angefasst. `lib/flat.mjs` lesen auch die Bauteile von 2b, geändert ist dort nur `paperer()`, das nur 2.02 benutzt. Was andere Teile aus `lib/s2a_parts.mjs` holen (`FINDER`, `CHILD_TOWEL`, `childHood`, `childCurtain`, `closeTowel`, `counter`, `dust`, `FOLD_AT`, `goldenWindow`), ist vorher und nachher pixelgleich.
- **Nähte:** davor werden zwei Handflächen im Licht zu zwei Sonnenflecken an derselben Stelle, danach springt die Katze aus dem Sucher. Beide gut, beide unverändert.
- **Bildzeit:** Das Visier in 2.07 (298,6 bis 301,7) rechnet in 1080p rund 0,3 s je Bild länger. Die anderen acht gemessenen Stellen sind praktisch gleich schnell.
- **Nicht gemacht:** kein Durchlauf des ganzen Teils in 1080p, nur Standbilder. Beim Ton habe ich nur Zeiten verglichen, nichts gehört.
