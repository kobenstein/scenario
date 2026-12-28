# Lehren aus Film #111

Übernommen aus dem Baubrief von #111 (gekürzt um Verweise auf dessen Code). Zeilennummern in Klammern meinen #111.

**Menschen**
- Schläuche als Arme, Kissen als Oberarme, Kartoffeln als Hände. Wer groß im Bild steht, bekommt `fullArm`: zwei Stücke, Ellbogen, Hand aus `hands.mjs`, die das Ding wirklich hält. Bei Händen am Ding zuerst den Berührungspunkt festlegen und die Hand von dort aus rechnen (`aim(punkt, 'grip', …)`).
- Gesichter bleiben frei und ganz: kein Arm, kein Griff, kein Bildrand darüber.
- Eine Geste muss ohne Ton zu lesen sein. Ein Schulterzucken sind beide Schultern, beide offenen Hände und der Kopf. Lachen ist der Kopf im Nacken und die Hand auf dem Bauch.
- Ursache und Wirkung im selben Augenblick: Der Stich leuchtet auf der Berührung, die Hand zuckt zwei Bilder später zurück.
- Wer weit weg sitzt oder steht, wird als Ganzes dunkler, nie nur der Körper ohne die Hände.
- Mehrere Leute staffelst du in die Tiefe: einer riesig und angeschnitten, die anderen dahinter immer kleiner, sie verdecken einander. Gleich groß nebeneinander sind es Papierpuppen (4.33).
- Ein echter Mensch, von dem der Satz spricht, steht mit dem Rücken zu uns oder ist fern. Von vorn ohne Gesicht ist er eine Schaufensterpuppe (2.11, 2.14).
- Hände, um die es geht, sind das Hellste im Bild und liegen auf dunklem Grund (4.22).

**Licht**
- Milchig heißt: helle Flächen ohne tiefe Schatten. Tageslicht wird schnell so. Dunkle, farbige Wände und Böden, ein klares Licht, dunkler Vordergrund. Ziel im Mittel 79 bis 90, einzelne helle Bilder dürfen darüber liegen.
- Dunkel auf dunkel ist genauso schlimm: Jedes Bild braucht ein klares Licht, das zeigt, wohin man schaut.
- Steht das Licht hinter etwas, liegt alles, was zu uns zeigt, im Schatten, auch Bettkanten und Gesichter. Der Lichtfleck eines Fensters liegt nie auf der Wand, in der das Fenster ist.
- Ein Schatten hat die Form des Dings, das ihn wirft. Vor und hinter ihm scheint die Sonne, sonst sieht man ihn nicht. Schneide ihn aus dem Licht heraus, statt Dunkel darüberzumalen.
- Wolken und Laub bekommen Körper durch viele Lappen mit gemeinsamem Licht, nicht durch Umrisslinien. Flächen mit glatter Kante sehen gerechnet aus.
- Flackert eine Lampe, flackert nur sie und ihr Schein, nicht der Hintergrund.

**Bewegung**
- Direkt nach der Werbung und direkt davor darf nichts stehen bleiben. Dort schalten Leute weg.
- Eins nach dem anderen. Vier Dinge gleichzeitig sind Lärm, und nichts fliegt durch eine Schrift.
- Viele kleine helle Formen, die sich einzeln drehen, flimmern (`BLITZ`). Lieber wenige große in gemeinsamer Richtung, im Schatten dunkler.
- Ein Bild, das länger als 6 s steht, braucht eine Entwicklung, die man sieht, nicht nur eine Drift.

**Übergänge**
- Zwei Räume nie durcheinander blenden, auch nicht vier Bilder lang. Entweder läuft das Licht vom gemeinsamen Ding aus (runde Maske), oder der alte Raum verschwindet erst ganz im Nebel.
- **Nie: ein Ding bleibt, alles andere fällt in Schwarz.** Das kostete Station 2 die Note (6 für Übergänge). Die alte Welt bleibt stehen, bis die neue da ist: Die neue wächst als Scheibe aus dem gemeinsamen Ding, oder sie wechselt hinter etwas, das das Bild kurz ganz schließt (Gras), oder das Ding trägt die neue Welt herein. Nirgends ein einfarbiges Bild.
- Arme, Kameras und Schrift nie mit einer Bedingung ein- oder ausschalten. Sie kommen von außerhalb des Bildes. Drei Sprünge kamen daher, kein Werkzeug hat sie gemeldet.
- Jedes Licht eines Übergangs ist vor dessen letztem Bild aus. Was sich öffnet, öffnet sich über den Bildrand hinaus und lässt keinen Keil vom alten Bild stehen.
- Leuchtet am Ende des alten Bilds etwas Neues, benutzt der Übergang dieselbe Funktion dafür, sonst springt es (`KANTE`).

**Dinge**
- Das, worauf es im Satz ankommt, ist das Größte im Bild. Sechs kleine Dinge nebeneinander sind keins (2.37).
- Keine abgenutzten Zeichen, die der Satz nicht nennt: Lupe, Stempel, leerer Stuhl, aufgeschnittenes Haus. Die Liste steht in `films/MOTIVE.md` unter „Abgenutzt“.
- Wer spricht oder fragt, von dem kommt auch das Blatt mit der Frage (4.11).
- Zählt der Satz etwas, stehen genau so viele im Bild (2.23: neun Tage, neun Lampen).

**Schrift und Zahlen**
- Schrift erscheint erst mit ihrem Wort. Vorher ist sie gar nicht da, auch nicht als Schatten oder Gravur. Sie kommt in mindestens vier Bildern.
- Buchstaben so setzen, dass man Wörter liest. Zu weit gesperrt zerfallen sie. Keine Linie, Fuge oder Kante läuft durch sie hindurch.
- Vergleiche sind wirkliche Dinge in zwei Reihen (Karten gegen Bolzen, Banner gegen Banner). Leuchtende Balken, die im Nichts schweben, sind eine Benutzeroberfläche.

**Code**
- `at()` startet hart. Bei großen hellen Flächen `s2` nehmen oder über fünf Bilder anschwellen lassen.
- `smooth(a, b, t)` nur mit a kleiner als b, sonst ist es schon vorher fertig. Haltepunkte einer Fahrt müssen zeitlich aufsteigen.
- In Schleifen mit `prng` zieht jedes Ding alle seine Zufallszahlen vor dem ersten `continue`, sonst springen die folgenden.
- Farben immer sechsstellig: aus `'#fff'` macht `rgba()` ein Blau.
- Eigene Mess-Skripte zeichnen höchstens 20 s Film je Programm, sonst läuft der Speicher voll.

**Technik**
- **So geht ein Übergang:** `out: { k: 'fn', lead: .5, dur: 1.3, fn(ctx, u, before, after, t, s) {…} }`. Ohne `k: 'fn'` wird er ohne Meldung zum harten Schnitt. Bei `u = 0` steht genau das alte Bild da, mit seiner Kamera, seinem Licht und seinen Spiegelungen, bei `u = 1` genau das neue. `s` gehört zum alten Bild, für Zeiten aus dem neuen `timesOf(s, '1.05', '1.06')` nehmen. Zeichnest du `before` oder `after` verkleinert, dann mit `scaled(…)`, sonst passt das Korn nicht.
- **Fahrt mit Umkehr:** Der Zoom kommt genau dort zur Ruhe, wo das Bild wechselt, nur die Drehung läuft weiter.
- **Was schneller oder langsamer wird, wird aufsummiert** (`spin(t, start, tempo, anlauf)`), nie `tempo(t) * t`: Das springt.
- **Nichts taucht in einem einzigen Bild auf oder verschwindet so.** `pruefen.py` findet jede solche Stelle in der Vorschau, `pruefen.mjs` nicht. Die häufigsten Ursachen im Hook: Ein Ding neben oder hinter der Linse wird weggelassen, sein Lichtschein füllte aber noch das halbe Bild (erst ausblenden, dann weglassen, siehe `lampRow` in `lib/runway.mjs`). Ein Licht springt an (mindestens 0,2 s). Eine Fahrt kommt einer Fläche zu nah (höchstens 12 % Vergrößerung je Bild, sonst zählt sie als harter Schnitt).
- **Schnelle Stellen melden:** Was in einem Bild besonders schnell ist, steht in seiner Zeile als `fast: (s) => [[s.w('falls'), s.w('falls') + .4]]`. Dort und in allen Übergängen rechnet der Endrender Bewegungsunschärfe.
- **Nach einem echten Clip** liegen 0,9 s bis zum nächsten Satz, so lange stünde das letzte Bild des Clips still. `pre: 0.76` an der Zeile danach behebt das. Der Clip schließt sich in das Rechteck `screen: [x, y, breite]` dieser Zeile. War der Rahmen vorher nicht eckig, bringt sie mit `fromClip: { k: 'fn', … }` ihren eigenen Weg heraus mit: So wie er aufging, geht er auch zu (Vorbild: `helmetOpens` und `helmetCloses` in `lib/s3_crew.mjs`). Eigene Öffnungen zwischen zwei Clipbildern enden lassen, sonst meldet `pruefen.mjs` eine falsche `KANTE`.
- **Bekannte Sprünge in den Figuren:** `personF` und `headF` von hinten wechseln die Wange, wenn sich der Kopf durch die Mitte dreht, außer `away` ist dort 1. Bei `plane` tauschen Lampen und Leitwerk in einem Bild die Seite, wenn `bank` genau 0 ist. Hände aus `hands.mjs`: Faust und Zeigehand springen leicht um `yaw` 230 und 249, der Griff um 71.
- **Viele kleine Formen** (Blüten, Blätter, Halme) in Portionen von einigen Hundert füllen, nie als einen einzigen Pfad (das Beet brauchte so 63 s, jetzt 9 s). Halb Durchsichtiges nie überlappen lassen, das gibt Streifen. Auf einer eigenen Leinwand nie erst zeichnen und dann `translate()`. Gemalte Grasbüschel scheren statt drehen, sonst sieht man Kacheln.
- **Fallen aus Station 2 und 4:** `prng` gibt für benachbarte Startwerte fast gleiche Zahlen, vorher mischen (`seedOf` in `s2_rain`). `destination-out` wirkt bei verschobenem Koordinatensystem erst ab dem Nullpunkt, vorher `setTransform` zurücksetzen. `form` ohne Umriss beschneidet auf den zuletzt gesetzten Pfad. `sh` lässt am Startpunkt eine Haarlinie. Der Schatten in `fullArm` springt, wenn der Ärmel genau quer zum Licht steht. `personF` mit `arms: 'reach'` beginnt mit gebeugtem Ellbogen und springt aus `'down'`. `plane` tauscht Ober- und Unterseite der Fläche, wenn man genau auf die Kante schaut, sein Fensterlicht springt von vorn (`lit: 0`) und geht bei 9,4 schlagartig aus. In `ring` kippt der Verlauf, wenn der halbe Ring hinter der Linse liegt. `switch` macht YES und NO nur in zehn Stufen heller.
- **Schatten unter Menschen** sind nie eine harte Ellipse: ein weicher `halo` in Dunkel bindet die Füße an den Boden, dazu der geworfene Schatten. Im Übergang zwischen zwei Bildern bringt nur eines den Schatten mit, sonst liegt er doppelt und springt.
- **Ein Sprung in einem einzelnen Bild** entgeht auch `pruefen.py`, wenn er klein ist. Station 4 fand so noch sechs: Vorschau Bild für Bild auf Spitzen gegen beide Nachbarbilder prüfen und jede ansehen.
- `hand()` und `handInHand()` mit Ärmel nie mit `pitch: 0`, sonst zittert die Manschette. 0,6 genügt.

## Dazu aus der Kritik an #110 (Hook 7,5 und Teil 2a 7, 27.12.)
- **Vor dem Bauen je Szene eine Zeile:** Was ist vorn angeschnitten, wohin läuft der Boden, woher kommt das Licht, von wo schauen wir (mindestens jedes dritte Bild von oben, von unten oder über eine Schulter)? Sonst wird es eine gerade Wand mit Bodenstreifen, daran hat 2a den Stil verloren.
- Jede Szene hat ihren eigenen Ort und ihre eigene Farbe. Nie länger als 10 Sekunden dieselbe Wand, nicht den halben Teil in einer Farbe.
- Vergleiche („dreißigmal“, „hundertmal“) sind zwei Handelnde, nie zwei Dinge mit Schrift.
- Schlucken, Trinken, Anziehen, Halten: zuerst die Berührung festlegen und groß prüfen. Kein loser Ärmel, kein Armstumpf, kein Farbwechsel statt einer Handlung.
- Wer höher als etwa 700 px ist, hat sichtbare Arme mit einer Aufgabe. `arms: 'pocket'` sieht nah wie eine Glocke aus.
- Nie leeres Schwarz: Der Ort steht als dunkle Umrisse da, nur das Licht bewegt sich.
- Ein Schild steht nach dem Ausschwingen noch 0,8 s, bevor der Übergang beginnt. Schrift wird von keinem Finger verdeckt.
- Übergänge gehen durch ein Ding, das ohnehin im Bild ist, nicht jedes Mal als Fahrt an einer Wandkante vorbei.
- Der Name eines gemerkten Bilds (`art`, `still`) nennt alles, was sich ändern kann. Sonst kommt ein altes Bild zurück, und `pruefen.mjs` merkt es nicht.
- Großer Zoom auf eine teure Zeichnung: einmal in doppelter Dichte malen und das Bild fahren.
- Tag und Nacht im Zeitraffer blitzt schnell: Nächte blasser machen.
- **Aus der Schlussnote von 2a (7,5):** Eine Wand mit weichem Lichtfleck und Bodenlinie gilt nicht als Ort. Jedes Bild hat eine Lichtquelle, die einen sichtbaren Schatten wirft, und etwas Angeschnittenes vorn.
- Grundfarbe je Platz festlegen, höchstens zwei Plätze hintereinander im selben Ton.
- Trinken und Beißen: Kopf im Profil, Berührung zuerst als großes Standbild. Zwei lesbare Runden sind besser als drei schnelle.
- Vorbehalte (ONLY IN THE LAB) hell auf dunkel, mindestens 0,8 s frei, bei kurzen Sätzen ab dem ersten Wort.
- **Aus der Schlussnote 8 für 2a:** Trägt eine kleine Geste den Satz (ein Fuß hebt sich), bekommt genau sie das Licht. Was im Übergang neu entsteht, ist vom ersten Bild an ganz (Kanten, Striche, Schrift), nur kleiner. Wandernde Lichtflecken legen sich über Möbel, sie decken sie nicht zu.
- Gute Vorbilder im eigenen Film: 2.18 bis 2.20 (Abendsonne, Schatten an der Wand, Profil am Tisch) und 2.25 (Baugrube bei Nacht), Bögen `/tmp/f110/bau/s2a/boegen/bogen-07.jpg`, `bogen-08.jpg`, `bogen-10.jpg`.
- **Aus der Kritik an Teil 3 (7):** Direkt nach einem echten Clip nie dieselbe Person frontal zeichnen. In Gefühlsszenen tragen Rücken, Profil, Hände und Licht mehr als große Köpfe ohne Gesicht.
- Schrift auf Kleidung wirkt wie ein Aufdruck, Licht durch den Stoff nicht. Mehrere Rücken nebeneinander sehen aus wie Papierpuppen: schräg stellen, etwas tun lassen.
- Jeder Innenraum braucht eine Lichtquelle und eine dunkle Seite. `lib/s3_light.mjs` legt das um alle Szenen eines Teils.
- `arms: 'reach'` springt aus `'down'`: mit kleinem `raise` beginnen oder `my.armTo` nehmen. `kf` startet ohne eigene Kurve mit voller Geschwindigkeit, das sieht man als Ruck.
- Bei u = 1 ist ein Übergang genau das neue Bild. Hunderte kleine Formen in Häufchen zu 24 füllen (`inHeaps` in `lib/s1a_hall.mjs`), das ist dreimal so schnell. Schlüssel von `art`, `soft`, `memo` gelten für den ganzen Film: mit dem Teilnamen beginnen.
- **Aus den Kritiken an 1a (7) und 4a (7,5), Hook und Teil 3 (8):** Der weiche Rand eines Übergangs (0,13 s) macht aus Menschen Geister. Mit Menschen im Bild 0,04 bis 0,06 s und sie hereinkommen lassen. Fahrten durch eine Fläche über deren Kante oder einen Gegenstand lösen (`passHem` in `lib/s4a_yard.mjs`), nie über Durchsichtigkeit.
- Vor jedem Kopf und jeder Hand prüfen, was genau dahinter liegt. Das eine wichtige Wort bekommt den freiesten Platz. Flache Hand an der Stirn liest sich als Gruß.
- Bewegte Arme Bild für Bild ansehen: Ellbogen klappen in zwei Bildern um, kein Werkzeug meldet es. Nähte zwischen geschobenen Bildern ebenso: keine gerade Bildkante, kein schwarzer Streifen.
- Bei Verwandlungen zuerst das Material wechseln, dann die Form. Schein nie über Gesichter legen, nur an Kanten.
- Keine Reihe gleicher Rücken: staffeln, gehen lassen, etwas tun lassen. Auch ruhige Bilder brauchen Bewegung, die zur Geschichte gehört (Median 0,8). Das haben 1a, 1b und 4b verfehlt.
- Zu hell waren bisher fast alle Teile (Ziel 79 bis 90). Warme und helle Orte (Hängematte, Frühling, Papier) von Anfang an mit tiefer Sonne und dunkler Seite bauen, statt sie am Ende abzudunkeln.
- **Speicher:** Ein Blatt aus `sheet()`, das in vielen Stücken gemalt wird, braucht `freeze(sheet(…))`, sonst kostet ein einziges Bild bis 8 GB. Eine Hilfsfläche nie zweimal im selben Bild bemalen. `render.mjs --snap` nie ohne `--dir`.
- `fromClip` muss ein Objekt `{ k, lead, dur, fn }` sein, eine Funktion wird still übergangen und gibt einen harten Schnitt.
- **Aus den Kritiken an 1b (7) und 4b (7), Schlussnoten 1a und 4a (8):** Nennt der Satz eine Berührung, ist sie das größte Ding im Bild. Cyan wirkt nur auf dunklem Grund.
- Tageslicht wie Nacht behandeln: eine Sonne, dunkler Rand. Helle Schrift erst nach dem Licht (`lamp`) zeichnen.
- Darf ein bestimmtes Kind nicht gezeigt werden, dann gar keinen Säugling zeigen. Der Zuschauer unterscheidet nicht.
- Laubschatten nur dort, wo Licht hinfällt, und nicht in jeder Szene als Füllung. Ein Blatt Papier braucht sichtbare Ränder. Eine rufende Hand gehört vor den Mund.
- Denselben Übergangstrick sparsam setzen, nicht fünfmal in einer Minute. Bei Fahrten durch volle Szenen prüfen, wer hinter der Hauptfigur sitzt.
- Fährt die Kamera, benutzen die Übergänge dieselbe Kamera. Danach nachzählen, ob alles Gezählte noch im Bild ist.
- `still(n)` nie zweimal mit derselben Nummer in einem Bild. Farben, die in `sh()` oder `halo()` mit der Zeit laufen, bauen jedes Mal eine neue Textur: feste Farbe, laufende Deckkraft. `osc(t, ausschlag, phase, tempo)`: das zweite Argument ist der Ausschlag.
