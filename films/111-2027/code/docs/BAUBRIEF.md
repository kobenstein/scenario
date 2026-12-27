# Film 111 · Brief für jeden Bau-Agenten

Aufruf jedes Agenten mit den Parametern `model: "opus"` und `effort: "max"`. Höchstens zwei Agenten gleichzeitig, nie an Nachbarstationen.

## Zuerst laden und lesen
1. Skills, volle Texte aus dem Repo (`regeln/skills/<Name>/SKILL.md`): `scenario-motion` (Kanalstil, gilt bei Widerspruch), `motion-director-gates`, `fluid-motion-design`, `world-class-motion-design`. Für Zahlen-Grafiken dazu der Skill `dataviz`.
2. `bausatz/README.md`, `bausatz/PRUEFPUNKTE.md` und `bausatz/beispiel/scenes/licht.mjs`. **Die Bilder in `bausatz/referenz/` wirklich ansehen:** So soll dein Teil gemacht sein, bei Licht, Schatten, Formen, Maßstab und Bewegung. Was darauf zu sehen ist, gehört Film #123 und kommt bei dir nicht vor.
3. `films/MOTIVE.md`: welche Bilder schon anderen Filmen gehören. Der Kritiker gibt dafür eine eigene Note.
4. [MOTION.md](MOTION.md), dein Teil von [shots.md](shots.md), REGELN §13.
5. **`scenes/hook.mjs` und die gemeinsamen Teile in `lib/`:** Der Hook zeigt, wie dieser Film gezeichnet wird. Sieh dir seine Bilder und die der fertigen Stationen an (Vorschau und Bogen nennt dir der Auftrag). Dein Teil soll daneben aussehen wie aus derselben Hand und kein Bild davon wiederholen.
6. [motion-kritik.md](motion-kritik.md): alle Muss-Punkte an Hook und Stationen. Jeder davon ist ein Fehler, der dir auch passieren kann.

## Dein Teil

| Station | Zeilen | Zeit | Datei, eigene Bauteile | Farbwelt |
|---|---|---|---|---|
| 1 | 1.01 bis 1.40 | 1:01 bis 3:42 | `scenes/s1.mjs`, `lib/s1_teile.mjs` | violette Nacht mit Bernsteinlampe → graublauer Montag → Julihimmel → Abend |
| 2 | 2.01 bis 2.43 | 3:42 bis 6:24 | `scenes/s2.mjs`, `lib/s2_teile.mjs` | milchiges Lavendel und Creme mit Cyan-Licht → Augustabend → grauer Regen |
| 3 | 3.01 bis 3.53 | 6:24 bis 9:42 | `scenes/s3.mjs`, `lib/s3_teile.mjs` | Weißgold in Indigo → Morgen in Pfirsich und Lavendel → Büronacht |
| 4 | 4.01 bis 4.51 | 9:42 bis 12:52 | `scenes/s4.mjs`, `lib/s4_teile.mjs` | Dämmerungsgarten → Tokio bei Nacht → Regen, Ernte → Flughafenlicht |
| 5 | 5.01 bis 5.37 | 12:52 bis 15:16 | `scenes/s5.mjs`, `lib/s5_teile.mjs` | Klinik bei Nacht mit warmem Fenster → Sonnenaufgang |
| Schluss | S.01 bis S.38 | 15:16 bis 17:36 | `scenes/s6.mjs`, `lib/s6_teile.mjs` | Morgendämmerung im Tower → Silvester → Spielküche → ruhige Landebahn |

Wow-Momente stehen in [MOTION.md](MOTION.md) unter „Bau-Stationen“. Sie bekommen den größten Maßstab, das meiste Licht und Zeit.
Übergabe am Anfang und am Ende: Übergangskarte in MOTION.md. Der Übergang aus deinem letzten Bild in die nächste Station ist ein harter Schnitt in die Werbepause (nur H.17 → 1.01 nicht, der ist fertig). **Deine erste Zeile bekommt `pre: 1.4`:** So wechselt das Bild genau an der Werbemarke, 1,4 s vor dem ersten Wort. Diese Zeit gehört dem neuen Bild, dort lebt es schon, und die Musik setzt mit ihm neu ein.

## Gemeinsame Teile in `lib/`
Diese Dinge kommen in mehreren Stationen vor und müssen überall gleich aussehen. Nimm sie von dort, zeichne sie nicht neu und ändere sie nicht. Fehlt eine Ansicht, ergänze sie in deiner eigenen Datei und melde es.
Über jeder Funktion steht, was ihre Werte bedeuten. Vor dem ersten Einsatz lesen: `grep -B4 "^export" lib/plane.mjs`.

| Datei | was sie zeichnet | Funktionen |
|---|---|---|
| `lib/ring.mjs` | Jahresring wie ein Tor (Gold = unseres, Cyan = Maschinenjahr) · flacher Ring am Himmel, kreisendes Licht, Warteschleife aus neun Ringen. `holding` zeichnet nur Ringe und Lichter, Flugzeuge kommen danach mit `plane` dazu | `yearRing yearsInside yearLine ringLight hoop sector` · `skyRing circling flightAngle holding underTheStack levelAt LEVELS` |
| `lib/plane.mjs` | Flugzeug aus Körpern, von jeder Seite: vorn, unten, oben, schräg. Zwölf runde Fenster, `who` = wer dahinter sitzt, `lit`, `bright`. Fliegt die Kamera daran vorbei, blendet `passed` aus, was hinter dir liegt | `plane windowAt windowAhead wingFromInside skin` |
| `lib/cabin.mjs` | dasselbe Flugzeug von oben mit offenem Dach, leere Sitze, Ampulle | `cabin cabinAtAnAngle PASSENGER` |
| `lib/runway.mjs` | Landebahn 27, jede Lampe einzeln (`left(i)`, `right(i)`), `number: null` ohne 27 | `runway lampPlace CYAN GOLD` |
| `lib/boards.mjs` | leuchtende Schilder neben der Bahn, zwei Zeilen | `board` |
| `lib/tower.mjs` | Tower, von fern bis dicht vor der Kanzel, Worte auf dem Glas (`stroke` = leerer Strich, `there` = Wort) | `tower CAB` |
| `lib/switch.mjs` | Tafel mit Kupferhebel, YES und NO, Schild dazwischen (`dateText`), `angle` −1 NO … 0 offen … 1 YES, Stufen davor (`steps`), Schatten der Tafel (`thrown`) | `lever leverAt gripAt standing cable` |
| `lib/office.mjs` | Büro in Tokio bei Nacht mit zwanzig Maschinen, Beschwerdekasten, Zettel im Raum | `office complaintBox beam note DESKS machineAt` |
| `lib/machine.mjs` | die Cyan-Scheibe: haushoch, auf dem Tisch oder als Triebwerk | `turbine turbineInto spin` |
| `lib/people.mjs` | alle Mäntel dieses Films, die Erstklässlerin mit Ranzen und Zöpfen, Büste im Auto, du mit Becher | `CAST childF childHead bust mug` |
| `lib/bed.mjs`, `lib/home.mjs` | dein Bett genau von oben im Lichtkreis der Lampe · dein kleines Haus, ferne Häuser in vier Formen | `bedAbove roomAbove rimOfLight darkLamp POOL` · `smallHouse farHouse PANE` |
| `lib/city.mjs`, `lib/sky.mjs` | deine Stadt bei Nacht aus der Luft · Abendhimmel mit Sternen für jede Kamera, Wolkenmeer | `city` · `dusk cloudSea` |
| `lib/trees.mjs`, `lib/winter.mjs` | kahler Baum, Krone mit Laub oder Blüten, Tannen (auch von unten), Hügel, segelnde Blätter · Schnee, Kranz, Schleife, Geschenkanhänger | `bareTree crown firTree firFromBelow hills sailing` · `snow wreath wreathPicture bow giftTag KNOT` |
| `lib/signs.mjs` | Ziffernrolle wie ein Kilometerzähler, Maßlinie | `rolling measure` |
| `lib/solid.mjs`, `lib/front.mjs`, `lib/tilt.mjs` | Kasten aus Flächen vor jeder Kamera, Schrift auf einer seiner Flächen · runde Scheibe schräg im Raum · Boden, der unter der Kamera wegkippt | `box onFace` · `frontAt` · `tiltedGround` |
| `lib/eye.mjs` | Kamera, die überallhin schaut, auch senkrecht nach oben oder unten; Umriss und Lage fester Dinge | `eye lookAt inside place outline together facing outOfPicture` |
| `lib/passage.mjs` | für Übergänge: weiche Fahrt ohne Ruck am Anfang und am Ende, gleichmäßiger Zoom von Kreis zu Kreis, Zeiten des nächsten Bildes | `smooth zoomBetween through timesOf` |
| `lib/sheet.mjs` | halbdurchsichtige Lagen, die sich überlappen, ohne sichtbare Kanten auf einem eigenen Blatt | `onSheet tint` |
| `lib/mill.mjs` | Mühle aus 1.01: Rad mit Wasser und Scheibe darin, Mehl, Säcke. Teuer, rund 190 ms je Bild | `mill millView sack flourStream ringOnScreen onTheWater` |
| `lib/clarks_house.mjs` | Clarks Haus bei Nacht mit dem runden flackernden Fenster (1.32), auch der Blick hinein | `clarksHouse candlelight roundWindow houseAt flicker` |
| `lib/needed.mjs` | Wand aus Scheiben, flach oder vor jeder Kamera, mit dem Umriss eines Menschen als hellem Loch · goldenes Schild NEEDED FOR: (`text: 'SAYING YES'`). `personF` mit `STANDS.you` passt genau ins Loch | `discWall wallBefore personHole outlineAt neededSign STANDS` |
| `lib/pinned_note.mjs` | Zettel mit Nadel WAITLIST · PINNED COMMENT (3.18) | `pinnedNote needle` |

**Arme, Schatten und Hilfen zum Mitbenutzen** (importieren, nicht ändern, nicht abschreiben):

| Datei | wofür | Funktionen |
|---|---|---|
| `lib/s3_teile.mjs` | **Arm aus zwei Stücken mit Ellbogen und echter Hand für jede große Figur**, Ellbogen eines hängenden Arms, Faust um einen Stiel, Griff an einem gebeugten Körper · einfacher Arm für kleinere Figuren · langer Schatten auf jedem Boden · winzige Leute, Schild auf Beinen, Bild in einer Form | `fullArm lowElbow gripAround bentPlace` · `armTo` · `longShadow` · `tiny sign clipped firm evenly` |
| `lib/s1_teile.mjs` | jemand von der Seite, dessen Hände an Orte im Bild gehen (auch Jack Clark mit Mütze und Schal) · was er trägt · Spielkarte, Blatt Papier, Schrift auf einem Kreis · ein Bild ohne Rand, das in ein anderes ausläuft | `reachS clarkS worn onBody` · `card leaf onCircle` · `island onPart between turned` |

Alle anderen Dateien `lib/hook_*.mjs`, `lib/s1_*.mjs` und `lib/s3_*.mjs` gehören nur ihrem Teil. Du darfst dort nachlesen, wie ein Bild gebaut ist (Licht als Front durchs Bild, farbiges Licht durch Stoff, Kamera genau von oben, ein Blatt, das sich faltet), aber keines davon noch einmal zeigen.

**Die Haltung des Wartens** (Kinn in der Hand, 4.14 und S.05) steht in `lib/waiting.mjs`, mit Angaben für Ort, Größe, Person und Sitz und einem Kommentar darüber.

**Aus Station 2 und 4 dazugekommen** (Aufruf und Maße stehen im Kommentar über jeder Funktion):
- Für 5.01 bis S.38 gedacht: `lib/ampoule.mjs` (die goldene Ampulle, `ampouleToBe` ist ihr leerer Umriss für 5.07, 5.08 und 5.10), `lib/closed_cross.mjs` (Landebahn mit dem Kreuz GESPERRT), `lib/two_rings.mjs` (zwei gleiche Ringe für S.11), `lib/waiting.mjs` (Haltung des Wartens für S.05).
- Zum Mitbenutzen: `s2_light` (die neue Welt wächst als Scheibe aus einem Licht) · `s2_cutout` (ganzes Bild in einem runden Umriss) · `s2_page` (Blatt in jeder Lage) · `s2_tape` (Papierband) · `s2_front` (Mensch, der sich wirklich umdreht) · `s2_whitecoat` · `s2_lying` und `s2_pebble` (Gras über uns, durch das Gras) · `s2_crowd` · `s2_rope` · `s2_socket` (Kette und Schild) · `s2_rain` · `longShadow` und `yourShadow` aus `s4_crossing`.

## Maßstab
Ein echter Motion-Design-Film, keine animierte Illustration und keine Diashow. Jeder Satz hat sein eigenes, für diesen Film komponiertes Bild, das **wörtlich zeigt, was gesagt wird**.
Ein Fremder ohne Ton muss das Standbild verstehen.

- **Verboten:** Symbol mit Schlagwort in der Mitte, Text auf leerem Verlauf, immer gleiche Bildaufteilung, wiederkehrende fliegende Punkte, Gesichter, Rot, Logos, Porträts.
- **Gewollt:** große gestaltete Formen, ein Licht, das zur Geschichte gehört, echte Tiefe (3 bis 6 Ebenen), extreme Maßstäbe, Anschnitt, wechselnde Perspektiven (Schnitt, Draufsicht, ganz nah, Untersicht, über die Schulter), Material und Korn.
- **Tempo:** Im Mittel mindestens 4 s je Bild, jedes steht mindestens 1,5 s ohne Übergang. Übergänge dauern 0,9 bis 1,5 s, danach eine halbe Sekunde ohne neue Hauptbewegung und mindestens 0,8 s zum Lesen. Kurze Sätze sind Beats im laufenden Bild, kein neues Bild.

## Was bisher Noten gekostet hat
Der Hook bekam im zweiten Anlauf 8, im ersten bekamen Station 1 und 4 7,5, Station 3 7 und Station 2 6,5. An den Ideen lag es nie, immer an diesen Dingen. Prüfe jedes deiner Bilder dagegen, bevor du es zeigst.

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
- **Nie: ein Ding bleibt, alles andere fällt in Schwarz.** Das kostete Station 2 die Note (6 für Übergänge). Die alte Welt bleibt stehen, bis die neue da ist: Die neue wächst als Scheibe aus dem gemeinsamen Ding (`lib/s2_light.mjs`), oder sie wechselt hinter etwas, das das Bild kurz ganz schließt (Gras in `lib/s2_pebble.mjs`), oder das Ding trägt die neue Welt herein (Rollo in 4.21 → 4.22). Nirgends ein einfarbiges Bild.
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

## Technik
- Gezeichnet wird in Canvas 2D mit dem gemeinsamen Bausatz: `import { … } from '../../../../bausatz/index.mjs'`, Hände aus `'../../../../bausatz/hands.mjs'`. Keine eigene Engine, kein 3D, kein Code und kein Motiv aus früheren Filmen, auch nicht als Vorlage lesen. `@napi-rs/canvas` nicht selbst installieren.
- Nur deine Dateien ändern. Fehlt im Bausatz etwas, schreibst du es in `lib/sN_teile.mjs` und meldest es bei der Abgabe.
- Jedes Bild ist eine reine Funktion von `t`. Kein `Math.random`, kein `Date`. `ctx.globalAlpha` nur multiplizieren.
- Bilder hängen an Zeilen und gesprochenen Wörtern, nie an Sekunden. Zeilen mit Marke B sind Beats im laufenden Bild und brauchen kein neues. Zeilen vom Typ C sind echte Clips: Die zeigt `film.mjs`, du baust nur den Rahmen davor und danach (`openInto`, `closeInto`).
- Übergänge stehen in MOTION.md. Weichst du ab, trägst du dort die neue Verwandlung ein: welches Ding aus A wird welche Form in B.
- **So geht ein Übergang:** `out: { k: 'fn', lead: .5, dur: 1.3, fn(ctx, u, before, after, t, s) {…} }`. Ohne `k: 'fn'` wird er ohne Meldung zum harten Schnitt. Bei `u = 0` steht genau das alte Bild da, mit seiner Kamera, seinem Licht und seinen Spiegelungen, bei `u = 1` genau das neue. `s` gehört zum alten Bild, für Zeiten aus dem neuen `timesOf(s, '1.05', '1.06')` nehmen. Zeichnest du `before` oder `after` verkleinert, dann mit `scaled(…)`, sonst passt das Korn nicht.
- **Fahrt mit Umkehr:** Der Zoom kommt genau dort zur Ruhe, wo das Bild wechselt, nur die Drehung läuft weiter.
- **Was schneller oder langsamer wird, wird aufsummiert** (`spin(t, start, tempo, anlauf)`), nie `tempo(t) * t`: Das springt.
- **Nichts taucht in einem einzigen Bild auf oder verschwindet so.** `pruefen.py` findet jede solche Stelle in der Vorschau, `pruefen.mjs` nicht. Die häufigsten Ursachen im Hook: Ein Ding neben oder hinter der Linse wird weggelassen, sein Lichtschein füllte aber noch das halbe Bild (erst ausblenden, dann weglassen, siehe `lampRow` in `lib/runway.mjs`). Ein Licht springt an (mindestens 0,2 s). Eine Fahrt kommt einer Fläche zu nah (höchstens 12 % Vergrößerung je Bild, sonst zählt sie als harter Schnitt).
- **Schnelle Stellen melden:** Was in einem Bild besonders schnell ist, steht in seiner Zeile als `fast: (s) => [[s.w('falls'), s.w('falls') + .4]]`. Dort und in allen Übergängen rechnet der Endrender Bewegungsunschärfe.
- **Nach einem echten Clip** liegen 0,9 s bis zum nächsten Satz, so lange stünde das letzte Bild des Clips still. `pre: 0.76` an der Zeile danach behebt das. Der Clip schließt sich in das Rechteck `screen: [x, y, breite]` dieser Zeile. War der Rahmen vorher nicht eckig, bringt sie mit `fromClip: { k: 'fn', … }` ihren eigenen Weg heraus mit: So wie er aufging, geht er auch zu (Vorbild: `helmetOpens` und `helmetCloses` in `lib/s3_crew.mjs`). Eigene Öffnungen zwischen zwei Clipbildern enden lassen, sonst meldet `pruefen.mjs` eine falsche `KANTE`.
- **Schrift gleitet von selbst** mit den Dingen, auf denen sie steht (`typeGlides` in `film.mjs`). Dafür immer `type`, `words` oder `typed` aus dem Bausatz nehmen, nie `ctx.fillText`.
- **Schrift** kennt nur Zeichen, die in unseren Schriften stehen. Pfeil, Haken, ≈ und ≤ sind Formen, die du zeichnest, sonst bricht das Programm ab.
- **Bekannte Sprünge in den Figuren:** `personF` und `headF` von hinten wechseln die Wange, wenn sich der Kopf durch die Mitte dreht, außer `away` ist dort 1. Bei `plane` tauschen Lampen und Leitwerk in einem Bild die Seite, wenn `bank` genau 0 ist. Hände aus `hands.mjs`: Faust und Zeigehand springen leicht um `yaw` 230 und 249, der Griff um 71.
- **Zittern sieht kein Prüfer.** Zum Schluss über die Vorschau laufen lassen: `einzelbild.py`, `zittern.py` und `bereiche.py` aus `/tmp/claude-0/krit/s4/arbeit/test/` (Aufruf steht oben in jeder Datei). `hand()` und `handInHand()` mit Ärmel nie mit `pitch: 0`, auch nicht als Voreinstellung, die Manschette zittert sonst. 0,6 genügt. `fullArm` ist nicht betroffen.
- **Viele kleine Formen** (Blüten, Blätter, Halme) in Portionen von einigen Hundert füllen, nie als einen einzigen Pfad (das Beet brauchte so 63 s, jetzt 9 s). Halb Durchsichtiges nie überlappen lassen, das gibt Streifen. Auf einer eigenen Leinwand nie erst zeichnen und dann `translate()`. Gemalte Grasbüschel scheren statt drehen, sonst sieht man Kacheln.
- **Fallen aus Station 2 und 4:** `prng` gibt für benachbarte Startwerte fast gleiche Zahlen, vorher mischen (`seedOf` in `s2_rain`). `destination-out` wirkt bei verschobenem Koordinatensystem erst ab dem Nullpunkt, vorher `setTransform` zurücksetzen. `form` ohne Umriss beschneidet auf den zuletzt gesetzten Pfad. `sh` lässt am Startpunkt eine Haarlinie. Der Schatten in `fullArm` springt, wenn der Ärmel genau quer zum Licht steht. `personF` mit `arms: 'reach'` beginnt mit gebeugtem Ellbogen und springt aus `'down'`. `plane` tauscht Ober- und Unterseite der Fläche, wenn man genau auf die Kante schaut, sein Fensterlicht springt von vorn (`lit: 0`) und geht bei 9,4 schlagartig aus. In `ring` kippt der Verlauf, wenn der halbe Ring hinter der Linse liegt. `switch` macht YES und NO nur in zehn Stufen heller.
- **Schatten unter Menschen** sind nie eine harte Ellipse: ein weicher `halo` in Dunkel bindet die Füße an den Boden, dazu der geworfene Schatten. Im Übergang zwischen zwei Bildern bringt nur eines den Schatten mit, sonst liegt er doppelt und springt.
- **Ein Sprung in einem einzelnen Bild** entgeht auch `pruefen.py`, wenn er klein ist. Station 4 fand so noch sechs: Vorschau Bild für Bild auf Spitzen gegen beide Nachbarbilder prüfen und jede ansehen.
- **Was drei Bilder lang falsch ist, meldet kein Werkzeug.** Jede Fahrt und jeden Übergang deshalb Bild für Bild ansehen: `python3 ../../../bausatz/streifen.py vorschau.mp4 streifen.jpg --start 61 --from 72 --to 73.5`.
- **Ein Licht, eine Richtung:** Jeder Schatten im Bild fällt in dieselbe Richtung, auch der von Menschen. Lange, sichtbare Schatten gibt es nur, wenn das Licht hinter oder neben den Dingen steht. Ein Oval unter den Füßen ist kein Schatten. Werkzeug: `castShadow` aus `bausatz/shadow.mjs`.
- **Menschen sind nie durchsichtig** und liegen nie über einem zweiten Bild. Sie gehen aus dem Bild, oder die Kamera fährt an ihnen vorbei.
- **Ein Übergang ist ein Weg an einer festen Kante vorbei** (Ende einer Wand, Hausecke, Fensterrahmen, Heck eines Busses) oder ein Lichtwechsel, bei dem ein einziges Ding hell bleibt. Nie eine weiche Scheibe, die aufgeht: In Station 5 und im Schluss waren das 19 von 35 Übergängen, beide Male kostete es die 8.
- **Wird ein Ding ein anderes, dann nacheinander:** zuerst die Form, dann die Farbe, dann das Zeichen darauf.
- **Flimmert ein Muster in schneller Fahrt,** nur eine Insel aus Licht zeigen und den Weg halbieren.
- **„Ist nicht mehr im Bild“ immer ansehen.** An dieser Bedingung verschwanden zwei ganze Häuser von einem Bild aufs nächste. Ein Ding ist erst draußen, wenn auch sein Schein draußen ist.
- **Figuren:** Ein Kopf genau von vorn ohne Gesicht sieht wie eine Puppe aus, lieber Profil. Zwei Menschen in ähnlichen Farben gehen nie voreinander vorbei, sonst haben sie einen Körper und zwei Köpfe. Ein Ellbogen liegt nie höher als die Schulter, sonst liest man ihn als Knie.
- **Schnelles auch mit `render.mjs --blur` ansehen:** Stumpfe Enden, die pro Bild weit springen, stehen dort als Treppe. Spitz auslaufen lassen.
- **Hilfs-Leinwände aus `page()`** brauchen je Verwendung einen eigenen Schlüssel, denn gelesen werden sie erst, wenn das Bild fertig ist. `sh()` löscht unter `destination-out` nur einen Teil, dort einen Verlauf nehmen.
- **Arme** kommen aus der Schulter und enden in einer Hand, die das Ding wirklich hält. Zuerst rechnen, wo der Griff liegt, dann den Menschen so hinstellen, dass er ihn erreicht (groß im Bild: `fullArm`, klein und fern: `personF` mit `arms: 'hold'` oder `'reach'`, `raise`). Ein Schalter auf vollem YES hat den Griff in 3,4 m Höhe, von der Stufe aus reicht man bis 2,3 m: In 5.11 und 5.24 springt der Hebel das letzte Stück von selbst hinauf.
- **Jedes Wort im Bild** steht mindestens 0,8 s ganz da, bevor die Kamera losfährt oder etwas davorfliegt, auch Schrift auf bewegten Dingen. Nichts davon liegt unter `y = 885`.
- **Großes Licht auf vergrößertem Stoff:** `halo(…, { op: 'source-atop' })` in `withUnit(…)`. Eine `plate` nie strecken, sondern in der Größe anlegen, in der man sie sieht.
- **Schnell genug bleiben:** Was außerhalb des Bildes liegt, nicht zeichnen (`outOfPicture`). Große Flächen, die stillstehen, in `art(…)` oder `plate(…)`. In Nahaufnahmen direkt zeichnen, denn vergrößerte Zwischenbilder werden streifig. Keine neue Leinwand je Bild: eine behalten und mit `ctx.reset()` leeren (nicht mit `clearRect`), sonst räumt der Speicher mitten im Film auf.
- `T.G('Wort', n)` zählt die Treffer ab 0. Bei `--snap` ist `2.15` die Zeile 2.15; eine Sekunde schreibst du mit drei Stellen: `222.151`.
- Zitate wortgetreu wie in shots.md, mit Namen. Behauptet wird nicht mehr als in MOTION.md unter „Genauigkeit“ und in `skript/ampelseite-v7.md`.
- Unter 250 ms je Bild in 1080p.
- **Speicher:** Ein Programm, das Filmbilder zeichnet, braucht bis 3,5 GB in voller Größe und 1,9 GB in halber. Es arbeiten zwei Agenten auf dem Rechner, also bei dir nie mehr als zwei solche Programme gleichzeitig, `--jobs 2` zählt als zwei. Was länger als zwei Minuten dauert, in Stücken im Hintergrund. Beende nur Programme, die du selbst gestartet hast.
- **Code entsteht mit Write und Edit**, nicht mit Skripten, die Szenen erzeugen oder umschreiben. Lange reine Zahlenlisten kommen nach `data/`. Die Modell-Sperre prüft das: Jedes Stück Code muss einmal am Stück geschrieben worden sein. Darum Dateien mit Write anlegen und beim Edit die Zeile davor und danach mit in `new_string` nehmen, bei größeren Umbauten gleich die ganze Funktion. Nichts per `sed` oder Skript umbenennen.
- Nichts ins Netz schreiben, nichts einchecken, keine weiteren Agenten starten. Die Dateien `skript-v6.md`, `kritik-0-fassung-v6.md`, alte `vo-*` und `umbau/` nicht öffnen.

## Ablauf
1. Drei Zeilen je Bild vorab: Wo ist das Licht, was ist riesig, was sieht man ohne Ton? Erst dann Code.
2. Bauen, dann Bogen ansehen: `node ../../../bausatz/render.mjs --snap 1.01,1.02,… --scale .4 --sheet /tmp/bogen.jpg`. Jeden Übergang als Streifen: `--snap 72.001,72.101,72.201,…`.
3. **Neben die Referenzbilder und neben den Hook legen** und nur Licht, Schatten, Form, Maßstab und Tiefe vergleichen. Die schwächsten Bilder neu komponieren, nicht nachbessern. Wieder ansehen.
4. `CHUNKS=s1 node --expose-gc ../../../bausatz/pruefen.mjs --from … --to …` in Stücken von höchstens 60 s, Vorschau rendern (`--scale .5 --jobs 2 --from … --to …`), dann `python3 ../../../bausatz/pruefen.py vorschau.mp4 --start … --ausschnitte /tmp/claude-0/sN/spruenge/` (legt die Bilder vor und nach jedem Sprung nebeneinander) und jeden Übergang mit `streifen.py`. Alle Funde beheben, `TEMPO` und `KURZ` ernst nehmen. Nach einer Korrektur nur das Stück neu rendern, das sich geändert hat.
5. Abgeben, wenn du jedes Standbild als Plakat aufhängen würdest.

**Abgabe** als letzte Nachricht und wortgleich als `/tmp/claude-0/sN/bericht.txt`: Dateien, Pfad von Bogen und Vorschau (ganze Station in halber Größe), Messwerte, bekannte Schwächen, was in `lib/` oder in den Bausatz gehört, neue starke Bilder für die Motivliste, Abweichungen von shots.md und MOTION.md (diese Dateien ändert die Hauptsitzung). Keine Selbstbenotung, das macht der Kritiker.
Dazu `docs/geraeusche-sN.md`: jeder Moment, den man hören würde, eine Zeile je Moment: Zeile und Wort, Versatz in Sekunden, was klingt (Material, schwer oder leicht), wo im Bild (links, Mitte, rechts, nah, fern), wie lange. Daraus entstehen die Geräusche.
