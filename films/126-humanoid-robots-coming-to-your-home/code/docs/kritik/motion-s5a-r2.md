# Motion-Kritik · Film 126

## Teil 5a, Runde 2

Geprüft: 876,90 bis 960,34 (14:36,9 bis 16:00,3), Zeilen 5.01 bis 5.29, dazu die Nähte zu 4b (Clip) und 5b (5.30). Grundlage: `vorschau5/s5a.mp4` in allen 2503 Bildern, 47 Einzelbilder in 1080p, jeder Übergang Bild für Bild, ohne Ton. Alle Zeiten sind Filmsekunden.
Bearbeitet und benotet von `claude-opus-5-6`, an diesem Teil vorher nichts gebaut. Reihenfolge: eigene Motive, dann Referenzbilder, dann alle Noten, erst danach der Bericht aus Runde 1, die Vermutungsliste und das Ausbessern.

Werkzeuge vorher: `pruefen.mjs` 9 Stücke, kein Fund, kein Bild zu kurz, am schnellsten 886 bis 896 (3,7 s je Bild, 2,9 s ohne Übergang) und 931 bis 941 (4,0 und 2,8 s) · `pruefen.py` 2 Sprünge (877,20 alte Blende, 897,93 harmlos), 1 harter Schnitt (884,07, die schnelle Fahrt ins Zelt, kein Schnitt), Bewegung 0,86 (p90 5,36), Stillstand 1,68 %, Helligkeit 97,7 · `blitz.py` 153, `zurueck.py` 34, `plopp.py` 17 Stellen, die auffälligen alle angesehen, harmlos.
Werkzeuge nachher (`nachher.mp4`): `pruefen.mjs` 9 Stücke und beide Nähte, kein Fund, Tempo gleich · `pruefen.py` 2 Sprünge (897,93 wie vorher, 913,00: der Klingelring verlässt links unten das Bild, harmlos), derselbe „harte Schnitt“, Bewegung 0,86 (p90 5,36), Stillstand 1,52 %, Helligkeit 97,4 · `blitz.py` 153, `zurueck.py` 35, `plopp.py` 17. Was neu war, habe ich Bild für Bild angesehen, harmlos.
Hinweis: Die Stange, die bei 881,97 in einem einzigen Bild dastand, hat kein Werkzeug gemeldet. So etwas findet man nur mit dem Auge.

| | Note |
|---|---|
| Bild zeigt den Satz | 8,5 |
| Stil: Licht, Schatten, Form, Maßstab, Tiefe | 8 |
| Eigene Motive (gegen `films/MOTIVE.md`, vor den Referenzbildern benotet) | 8,5 |
| Bewegung und Kamera | 8 |
| Übergänge | 7,5 |
| Abwechslung | 8,5 |
| **Gesamt** | **7,5** |

Die Noten gelten für die Vorschau **vor** dem Ausbessern, mit der neuen Blende am Anfang. Die 7,5 kommt von sechs offenen Muss-Punkten, nicht von den Ideen.
Meine Einschätzung **danach:** 8,5 · 8 · 8,5 · 8,5 · 8,5 · 8,5 · **gesamt 8. Kein Muss offen, der Teil ist aus meiner Sicht frei.**

**Zwei Sätze:** Den Teil tragen der Wendepunkt in 5.09 (die Jalousie geht auf, das Zimmer ist golden, in der Brusttür geht Licht an), die Türen durch die Zeit, das IN, das in die Lücke fällt, und die Kette vor dem Spalt. Von der 8 hielten ihn Fehler ab, die man im Fernsehsessel sieht: eine Stange, die aus dem Nichts dasteht, ein oben abgeschnittener Kreis, ein nackter Unterarm am Wintermantel, Halme ohne Halt und drei Schilder, die wie eine Zusage klingen; schwächer gezeichnet als die Referenz sind SAME PERSON (5.19) und der Anfang des Grats (5.12).

**Die Wende bis 5.09 fühlt man.** Die neue Blende ist sauber und schön: Der Clip schrumpft in den Lichtpunkt, aus dem Lichtpunkt schält sich der Riese.

### Motiv-Abgleich
Alle Bilder eigen, kein Treffer in `films/MOTIVE.md`. Nah dran, aber kein Muss:

| Zeile | Bild | in der Nähe von | warum kein Treffer |
|---|---|---|---|
| 5.17, 5.19 | petrolgrüne Haustür mit Sprechanlage | #120, grüne Tür mit Messing-Briefschlitz, runde Anlage mit Cyan-Löchern | hier von außen, eckig, warmes Licht, eine von fünf Türen. Näher als nötig, siehe Kann |
| 5.26 | Finger zählen Sekunden | #120, Mädchen zählt vor der Anlage | hier zählt der Roboter selbst, vor der Tür in seiner Brust |
| 5.29 | Türspalt | #123, goldener Lichtspalt | kalt, Kette, Regen, abgeschalteter Riese |
| 5.12 | Berg als große Aufgabe | Gebirge in #117, #120, #131 | der Grat wächst aus deiner Bettdecke, mit DISHES, LAUNDRY, BATHROOM darauf |

### Die fünf schwächsten Szenen
So stand es in der Vorschau. Alle fünf sind in der Kopie ausgebessert, im selben Bildgedanken.

**1. 5.19 SAME PERSON · 929,0 bis 931,5**
Was stört: Das Kernbild steht 1,5 s, und der Mann im Winterparka hat einen nackten Unterarm: eine glatte Platte, unten gerade abgeschnitten, der Ärmel hört am Ellbogen auf. Am anderen Arm hängt eine Kugel statt einer Hand.
Stattdessen: Der Ärmel geht bis ans Handgelenk, der Oberarm sitzt an der Schulter, am hängenden Arm ist eine richtige Hand.
Code: `lib/s5a_parts.mjs:1459`

**2. 5.12 Der Grat · 905,2 bis 907,8**
Was stört: Helle Halme mit runden Enden schweben über dem dunklen Vordergrund, das sieht nach Fehler aus. Die Berge dahinter sind lauter gleiche Dreiecke, der Hang ein hartes Muster.
Stattdessen: Das Gras wächst dunkel aus dem Boden, nur die Spitzen fangen Licht. Ferne mit breiten und schmalen Gipfeln und langen Schultern, weiche Falten im Hang.
Code: `lib/ridge.mjs:86`, `:99`, `:239`

**3. 5.28 Die drei Schilder · 950,6 bis 955,1**
Was stört: Ohne Ton liest man „IF IT BREAKS: THE COMPANY PAYS“ als Zusage einer Firma. Genau das soll das Bild nicht.
Stattdessen: Über den Schildern steht „A GOOD ANSWER“, so wie vorher „10 SECONDS“ dunkelblau auf seiner Brust. Jetzt sind sie das Beispiel einer guten Antwort. In 5.29, wenn er sie nicht geben kann, gehen Überschrift und Schilder aus.
Code: `lib/s5a_parts.mjs:2117`, `:2150`, `scenes/s5a.mjs:99`

**4. 5.20 → 5.21 Der Spion · 935,83 bis 935,97**
Was stört: Der Kreis, aus dem deine Tür aufgeht, ist oben flach abgeschnitten, darüber schaut die Landschaft durch.
Stattdessen: Die Tür ist jetzt 110 px über ihren Rand hinaus gemalt, der Kreis bleibt rund, bis er das Bild verlässt.
Code: `lib/s5a_parts.mjs:1663`, `:1692`, `scenes/s5a.mjs:162`, `lib/s3_parts.mjs:2354`, `:2373`

**5. 5.25 → 5.26 Zu ihm hoch · 946,20 bis 947,05**
Was stört: Zwei Bilder schieben sich senkrecht übereinander, mit einer geraden dunklen Naht quer durch das Bild.
Stattdessen (Vorschlag aus Runde 1, jetzt gebaut): Eine einzige Kamerafahrt an seinem Körper hoch, von den Ringelsocken bis zur Brust. Er dreht sich dabei zu uns, die blaue Tür kommt von oben ins Bild, er hebt die Hände, die Motte fliegt voraus und landet auf seinem Finger. Die Füße stehen vorher 0,8 s ruhig, das Warten bleibt also.
Code: `lib/s5a_parts.mjs:2004`, `:2102`, `scenes/s5a.mjs:174`

### Muss
Alle erledigt.

| | Zeile · Sekunde | Was war, was ist | Behoben in |
|---|---|---|---|
| M1 | 5.04 · 881,97 | Mitten in „It took a robot“ stand die Stange mit dem Bildschirm in einem einzigen Bild fertig neben dem Bett. Jetzt steht sie von Anfang an dunkel rechts neben der Lampe, ihr Bildschirm geht an, sie rollt an ihm vorbei, nimmt an seiner Hand den Faden auf und fährt ins Zelt. Nebenbei ist die rechte Bildhälfte in 5.03 nicht mehr leer. | `lib/s5a_parts.mjs:208`, `:214`, `scenes/s5a.mjs:24` |
| M2 | 5.20 → 5.21 · 935,83 bis 935,97 | Kreis oben abgeschnitten, siehe Platz 4 | siehe Platz 4 |
| M3 | 5.19 · 929,0 bis 931,5 | nackter Unterarm, siehe Platz 1 | siehe Platz 1 |
| M4 | 5.12 · 905,2 bis 907,8 | Halme ohne Halt, siehe Platz 2. Die ruhigere Ferne gilt bis zum Ende von 5.13 (913,0) | siehe Platz 2 |
| M5 | 5.28 · 950,6 bis 955,1 | Schilder lasen sich als Zusage, siehe Platz 3 | siehe Platz 3 |
| M6 | 5.11 · 902,2 bis 904,9 | Unter dem leeren Handschuh lagen zwei harte Schatten wie Treppenstufen. Jetzt ist es ein weicher, in der ganzen Szene ab 897,8. | `lib/s5a_parts.mjs:815` |

### Kann
Erledigt:
- **K1 · 5.06 · 886,2 bis 886,7:** Die Hand lag flach auf dem Bild, und der Rahmen rutschte neben ihr weg. Jetzt greift sie um die Ecke, Daumen vorn, Finger hinten, und nimmt ihn mit (`lib/s5a_parts.mjs:441`).
- **K2 · 5.25 → 5.26:** die Kamerafahrt, siehe Platz 5.
- **K3 · 5.12 · 908,37 und 908,60:** BATHROOM und LAUNDRY blieben beim Umklappen ein Bild lang als dünne Linie quer liegen (`lib/s5a_parts.mjs:937`).
- **K5 · 5.17 · 922,0 bis 923,2:** Die Fackel an der Burg schwebte vor der Mauer. Jetzt steckt sie in einem eisernen Halter (`lib/s5a_parts.mjs:1287`).
- **K6 · 5.19 → 5.20 · 931,73 bis 931,87:** In seiner Brusttür standen kurz zwei Figuren nebeneinander, der Mann im Mantel und der Mensch aus Licht. Jetzt landet der eine genau auf dem Platz des anderen (`lib/s5a_parts.mjs:1548`, `:1630`).
- **K9 · 5.26 · 947,1 bis 949,2:** „10 SECONDS“ sitzt jetzt fest auf seiner Brust, mittig über der Tür, und fährt mit der Kamera mit. Vorher stand die Schrift still, während die Brust näher kam (`lib/s5a_parts.mjs:2090`, `:2148`).
- **K7 · 5.03, 5.04 · 880,2 bis 883,9:** Unter den Stofftieren lagen Ovale. Jetzt fallen ihre Schatten von der Lampe weg, und sobald das Zelt leuchtet, von dort (`lib/s5a_parts.mjs:167`).

Offen, nur Vorschlag, hält die Freigabe nicht auf:
- **K4 · 5.17, 5.19 · 920,2 bis 921,3 und 926,2 bis 931,4:** Haustür und Sprechanlage liegen nah an #120. So rückt es weiter weg: Türblatt cremeweiß statt Petrol, senkrechte Fugen und Messingstange bleiben, der Rahmen um das Glas in 5.19 ebenfalls cremeweiß. Statt des Kastens mit Schlitzen ein einzelner großer Klingelknopf aus Messing, warm beleuchtet, mit leerem Namensschild darunter. Blau geht nicht (deine eigene Tür), Gelb auch nicht (gehört dir). Kein neues Bild, nur Farben und der Kasten in `FRONTS[0]` (`lib/s5a_parts.mjs:1241`). Ich habe es gelassen, weil die Türen in Runde 1 unter „Bleibt so“ stehen.
- **5.17 · 921,56:** Der zweite Klopfer kommt 0,3 s nach „years“. Der gleichmäßige Takt der fünf Türen ist mehr wert, so lassen.
- **5.04 → 5.05 · 884,0 bis 884,3:** Das Korn wird in der schnellen Fahrt sechs Bilder lang gröber. Im Lauf sieht man es nicht.

Ein ganz neues Bild braucht dieser Teil nicht.

### Vermutungsliste
- **5.14 bis 5.16, schnellste Strecke:** Bleibt lesbar, jedes Bild hat nur einen Gedanken, die Werkzeuge melden kein zu kurzes Bild.
- **5.24, liest man I und N?** Ja, sofort. Das Bild, in dem das N zur Motte wird, ist eines der schönsten im Teil.
- **5.12, liest man den Witz?** Ja. Drei kleine Hügel mit Hausarbeit, dahinter wächst der Berg BEING THERE.
- **5.25 → 5.26:** gebaut, siehe Platz 5.

### Bleibt so
- Die neue Blende aus dem Clip. 5.01/5.02: das Licht schält einen Riesen aus dem Dunkel, sein Gehäuse fällt ab.
- 5.03/5.04: Henrys Zimmer in einer Fahrt, das Zelt mit dem Faden. 5.05: die Treppe steil von unten.
- 5.07: die Antwort aus der Wand. 5.08: die Decke. 5.09: Jalousie, goldenes Zimmer, Gruß mit der Bürste.
- 5.10/5.11: die zwei Hände auf der gestreiften Decke. 5.13: der Riese trägt die kleine Figur den Berg hinauf.
- 5.14: der Klingelring wird die Matte. 5.15: Ringelsocken von oben. 5.16: die Kippfahrt um die Hauskante.
- 5.17/5.18: fünf Türen hintereinander und zurück durch alle. 5.20: das Tal, der Mensch gleitet am Faden davon.
- 5.21/5.22: die Lücke und das IN. 5.23: das I wird dein Finger, Hund und Nachbarin auf der Veranda. 5.24: zwei Buchstaben wie Wechselgeld, das N wird eine Motte.
- 5.26: die zehn Finger. 5.27: das Schild SAM klappt auf. 5.28 → 5.29: alles geht aus, Regen, die Kette fängt.

### Selbst ausgebessert
Diff: `/tmp/claude-0/f126/kritik/s5a-r2/aenderungen.diff`, 4 Dateien. Ein Probelauf von `patch -p1` im Ordner `code/` ging glatt durch. Der Stand im Repo war am Ende noch derselbe wie mein Ausgangsstand.

| Datei | Was sich ändert |
|---|---|
| `scenes/s5a.mjs` | Zeiten für Stange, Figur, Überschrift, die neue Fahrt 5.25 → 5.26 |
| `lib/s5a_parts.mjs` | alles aus Muss und Kann. Neu: `upToHim()` statt `mothLeads()`, `hisHands()`, `aGoodAnswer()` |
| `lib/s3_parts.mjs` (gemeinsam) | `into()` hat die neue Option `spare` (so viele px gilt das neue Bild über seinen Rand hinaus). Standard 0 = wie bisher |
| `lib/ridge.mjs` (gemeinsam, auch Station 1) | neue Option `calm`, nur `HOME()` setzt sie, und das benutzt nur 5.12/5.13. Ohne sie wie bisher |

Gegenprobe für die gemeinsamen Dateien: vier Einzelbilder aus Station 1 (236,5 bis 241,4) und sechs aus Station 3 (506,5 bis 510,0), alt und neu gerendert, sind Byte für Byte gleich.
Nach dem Einbau Bild für Bild ansehen: 880,0 bis 883,9 · 886,1 bis 886,7 · 897,8 bis 913,0 · 921,9 bis 923,2 · 925,6 bis 926,1 · 928,4 bis 931,9 · 935,8 bis 936,1 · 946,0 bis 949,2 · 950,6 bis 955,6.
`nachher.mp4` ist ganz neu gerendert, nicht aus alten Stücken geklebt. Der Vergleich Bild für Bild mit der Vorschau zeigt: Nur diese Strecken sind anders, dazu der Anfang mit der neuen Blende (bis 877,8) und die letzten zehn Bilder, in denen jetzt der Übergang zu 5.30 beginnt.

### Neue Zeitpunkte für den Ton
Die Geräuschliste `audio/sfx/s5a.json` gibt es noch nicht, angefasst habe ich nichts. Alles, was hier nicht steht, passiert zur selben Zeit wie in der Vorschau, auch alle Klopfer, Türen, das fallende IN und die Kette. Die Liste aus Runde 1 gilt dafür weiter.

| Zeile | Was man sieht | Vorschau | jetzt |
|---|---|---|---|
| 5.01 | Der Clip schrumpft in den Lichtpunkt (die Vorschau hatte noch die alte Blende) | 876,90 bis 877,80 | schrumpft 876,90 bis 877,43, ab 877,83 steht nur noch das Licht |
| 5.04 | Der Bildschirm an der Stange geht an | nicht zu sehen | 881,15 bis 881,48 |
| 5.04 | Die Stange rollt | 881,95 bis 882,92 | 881,35 bis 882,94, am schnellsten um 882,15 |
| 5.04 | Der leuchtende Faden spannt sich von seiner Hand | ab 881,97 | ab 882,10 |
| 5.25 | Die Motte verlässt die Lampe, die Kamera fährt los | 946,20 | 945,97 |
| 5.26 | Die Kamera ist oben, an seiner Brust | 947,05 | 946,89 |
| 5.26 | Seine zwei Hände kommen von unten ins Bild | kamen mit dem Bild, 946,20 bis 947,05 | 946,70 bis 946,89 |
| 5.26 | Die Motte landet auf seinem Finger | 946,89 | 946,89, unverändert |
| 5.28 | „A GOOD ANSWER“ erscheint (braucht keinen eigenen Ton) | gab es nicht | 950,50 bis 950,84 |
| 5.29 → 5.30 | Die Kette hängt sich aus (war in der Vorschau nicht zu sehen, weil sie ohne 5b gerendert war; im Code nichts geändert) | fehlte | ab 960,00 |

### Satz für Satz
Urteil über die Vorschau, in Klammern, was sich geändert hat.

| Zeile | Satz | was das Bild ohne Ton sagt | Urteil |
|---|---|---|---|
| 5.01 | Him. | Aus dem Licht kommt ein Riese, das Licht sitzt in seiner Brust. | trifft |
| 5.02 | Not the robot. | Sein Gehäuse fällt Stück für Stück ab, das Licht bleibt. | trifft stark |
| 5.03 | He had been there the whole time. | Das Licht ist eine Lampe an Henrys Bett, daneben das Zelt des Mädchens. | trifft (rechts war es leer, jetzt wartet dort die Stange) |
| 5.04 | It took a robot to let him in. | Eine Stange mit seinem Gesicht rollt ins Zelt, der Faden führt zu seiner Hand, innen wird es hell. | trifft stark (Stange erschien aus dem Nichts) |
| 5.05 | Maybe there's someone like that in your family. | Treppe mit Familienbildern, eins hängt im Schatten. | stark |
| 5.06 | Still there, and out of reach. | Du nimmst das dunkle Bild ab, dahinter glimmt Licht durch die Tapete. | trifft (Griff war schwach) |
| 5.07 | Somebody's in there. | Du klopfst, und von hinten klopft eine Schattenhand zurück. | sehr stark |
| 5.08 | When the robot froze, that was the thought that made you wish you'd made the bed. | Er erstarrt in der Tür, du wirfst dich mit der Decke auf das ungemachte Bett. | trifft, komisch |
| 5.09 | And it turns out to be the best thing about these machines. | Die Jalousie geht auf, das Zimmer ist golden, in ihm geht Licht an, er grüßt. | gelungene Wende |
| 5.10 | Give it a few years, and that hand from China may even squeeze back, all by itself. | Du drückst, sie drückt zurück und wird dabei zu Glas: niemand mehr drin. | ausgezeichnet |
| 5.11 | But then nobody is holding your hand. | Der leere Handschuh sinkt zusammen, deine Hand hält nichts. | ausgezeichnet (harte Schatten sind weg) |
| 5.12 | There's no bigger job in a home than being there for someone, and no machine can do it for you. | Kleine Hügel DISHES, LAUNDRY, BATHROOM, dahinter der Berg BEING THERE mit zweien auf dem Gipfel. | trifft (Anfang war schwach) |
| 5.13 | It can only carry the one who does. | Der Riese trägt eine kleine leuchtende Figur den Hang hinauf. | stark |
| 5.14 | Your doorbell rings. | Das Gipfellicht wird ein goldener Ring, der über deine Matte läuft. | trifft |
| 5.15 | There it is again on your mat, socks on, ready to work. | Ringelsocken genau von oben, Eimer, Bürste, die Zehen wackeln. | stark, witzig |
| 5.16 | But this time, you stay right where you are. | Haus im Schnitt: du drinnen, er draußen, du bleibst stehen. | sehr klar |
| 5.17 | For thousands of years, people have called the same two words through a closed door. | Fäuste klopfen an immer ältere Türen, bis zum Fell vor der Höhle. | Höhepunkt (Fackel hat jetzt einen Halter) |
| 5.18 | Who's there? | Zurück durch alle Türen, auf jeder steht WHO'S THERE? | Höhepunkt |
| 5.19 | That was enough, because whoever knocked was whoever stood there. | Die Tür wird klar wie Glas, dahinter steht genau der, der klopft: SAME PERSON. | trifft (Unterarm war falsch) |
| 5.20 | Now the body can be on your mat, and the person somewhere else entirely. | Der Riese bleibt auf der Matte, der kleine Mensch gleitet am Faden über das Tal davon. | sehr stark |
| 5.21 | So you need one more word. | WHO'S und THERE? rücken auseinander, dazwischen klafft eine Lücke. | trifft (Kreis war abgeschnitten) |
| 5.22 | Who's in there? | IN fällt in die Lücke und leuchtet. | stark |
| 5.23 | It feels a little silly, saying that to a machine on your own doorstep. | Du sprichst mit erhobenem Finger zum Riesen, Hund und Nachbarin legen den Kopf schief. | witzig |
| 5.24 | That's all it costs you. | Zwei Buchstaben wie Kleingeld auf deiner Hand. | stark |
| 5.25 | And then you wait. | Deine Hausschuhe, seine Socken, die Zehen wackeln, eine Motte an der Lampe. | trifft |
| 5.26 | A good answer takes ten seconds. | Seine Finger zählen bis zehn, auf der Brust zählt die Zahl mit. | trifft (Weg dorthin ist jetzt eine Fahrt) |
| 5.27 | Somebody tells you their name. | Der letzte Finger zeigt auf die kleine Tür, darüber klappt SAM auf. | trifft |
| 5.28 | They're steering, nobody else is watching, and if they break something, the company pays. | Die Tür geht auf, Sam winkt, daneben drei Antworten. | halb, klang wie eine Zusage (jetzt steht A GOOD ANSWER darüber: trifft) |
| 5.29 | But a robot that can't tell you who's inside doesn't come inside. | Alles geht aus, Regen, die Kette bleibt vor, er steht dunkel im Spalt. | stark |
