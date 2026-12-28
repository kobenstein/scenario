# Schlussnote Hook · H.01 bis H.13 · 0:00 bis 1:06

Benotet am 27.12. an `/tmp/f110/bau/hook/vorschau.mp4` (15:26 Uhr, nach der letzten Änderung am Code), allen Bögen, allen Übergangsstreifen und Einzelbildern. Umgebaut wurde nichts.

**Vorbehalt: Die Note ist nicht unabhängig.** Die Reihenfolge aus dem Auftrag ist verletzt. `hook-1.md` wurde aus Versehen gleich im ersten Befehl mit geöffnet, also vor den Noten. Alte Noten, Muss-Punkte und Umbauliste waren damit bekannt. Wer eine unvoreingenommene Note braucht, lässt noch einmal jemanden mit frischem Kontext benoten.

## Noten
| | Note | warum |
|---|---|---|
| Bild zeigt den Satz | **8** | Zwölf von dreizehn Sätzen versteht man ohne Ton. In H.07 sieht das Hinschauen aus wie ein militärischer Gruß |
| Stil | **8** | Licht, Korn und Maßstab halten neben der Referenz, H.04, H.10 und H.13 ganz vorn. H.07 fällt ab: Schlauchärmel, glatte Mäntel |
| Eigene Motive | **8,5** | NORMAL auf dem Parkplatz, der Berg als Schriftrolle, Primzahl-Schafe und das Aktenfeld gibt es nur hier |
| Bewegung und Kamera | **7,5** | Große Fahrten mit Gewicht, aber die ersten zwei Sekunden sind sehr ruhig, und in H.07 klappt ein Arm in einem Bild um |
| Übergänge | **8,5** | Fast jeder verwandelt ein Ding: Blatt wird Asphalt, O wird Oval, Scheit wird Berg, Zaun wird Weg |
| Abwechslung | **8** | Draufsicht, Zimmer, Vulkan, Wiese, Boden. Nur 26 bis 46 s bleibt lange in derselben blauen Nacht |
| **Gesamt** | **8** | Als Ganzes sendefähig. Frei erst, wenn die drei Muss-Punkte erledigt sind |

## Die ersten acht Sekunden
- **Hält es jemanden fest, der nebenbei schaut?** Ja, aber über das Bild, nicht über die Bewegung. Titel, Stern und Scan sind ab dem ersten Bild da. Bis 2,0 s geht nur die Kamera langsam näher (0,56 und 0,62 mittlere Bildänderung in Sekunde 0 und 1), erst dann flammen die Lichter auf.
- **Dreißig Dinge?** Ja, sofort, durch die goldene 30.
- **In der Mitte fehlt eins?** Sicher erst ab etwa 6,5 s, durch die Schrift. Das Gold, das von 4,2 bis 5,5 s am Oval abprallt, liest sich eher als Funkeln. Bis dahin wirkt der Scan wie das Wappen im Stern.

## Muss
1. **H.07, 38,8 bis 40,6 s (und H.08 bis 41,4 s):** Beide stehen mit flacher Hand an der Stirn nebeneinander und salutieren. Gemeint ist Hinschauen. Vorschlag: keine Hand an der Stirn. Er beugt sich vor, bis das Gesicht nah am Oval ist, den Kopf schräg, auf „just like you“ kommst du genauso heran. `lib/hook_behind.mjs`, `theTwo`, Angabe `peer`.
2. **H.07, 39,73 bis 39,77 s:** Dein Unterarm klappt innerhalb von zwei Bildern von unten nach oben. In einem Bild davon fehlt die Hand, der Arm ist ein Stumpf mit dunkler Binde. Beim Arzt bei 38,5 s klappt der Arm genauso, dort ist noch ein Stück Hand zu sehen. Entfällt mit Punkt 1, sonst den Unterarm über mindestens 6 Bilder führen.
3. **H.01, 6,6 bis 7,3 s:** YOU CAN'T SEE THIS ONE YET steht nur rund 0,65 s ganz und ruhig da, bevor der Flug losgeht (Regel: 0,8 s). Gerade diese Schrift erklärt das Fehlen. Flug etwa 0,2 s später beginnen.

## Die drei schwächsten Szenen
1. **H.07, 37,5 bis 40,8 s:** siehe Muss 1 und 2.
2. **H.01, 0 bis 6 s:** sehr schönes Plakat, wenig Geschehen. Besser: Die Lichter gehen schon ab 0,4 s der Reihe nach an, und in der Mitte flackert ein dreißigstes auf und geht aus. Dann sieht man das Fehlen vor der Schrift. `lib/hook_parts.mjs`, `lib/star.mjs`.
3. **H.05, 26,5 bis 29,3 s:** Du stehst neben Scan und Mappe, das Bild wartet, bis der Scan sinkt. Der große Einfall, das Feld, kommt erst ab 31 s.

## Kann
- H.01 → H.02, 7,9 bis 8,1 s: Der Rest des alten Bilds steht kurz als violette Säule hinter dem Scan.
- H.11 → H.12, 57,0 s: Die weiße 11 zieht vor der goldenen 3 vorbei, schon in der Verwandlung.
- H.12, 58,3 bis 59,8 s: sehr ruhig bis zum Schimmer.

## Bleibt so
H.02, H.03, H.04, H.06, H.09, H.10, H.11, H.13 und alle Übergänge außer dem Kann-Punkt oben.

## Werkzeug
`pruefen.py`: 0 harte Schnitte, Bewegung 0,69 (Ziel 0,8 bis 1,8), p90 5,72, Stillstand 1,21 %, Helligkeit 79,23. 13 `SPRUNG`-Meldungen, hier nicht einzeln als Ausschnitt nachgesehen. Das Umklappen in H.07 meldet das Werkzeug nicht. `pruefen.mjs` nicht noch einmal gelaufen.

---

## Abgleich mit Runde 1, nach den Noten geschrieben
| Muss aus Runde 1 | am Bild |
|---|---|
| 1 Kamera in H.01 | erledigt, aber sanft |
| 2 Fehlen ohne zweite Schrift | **halb:** Das Gold prallt ab, man liest es als Funkeln |
| 3 YOURS | erledigt, gut 1 s frei |
| 4 Arme der Ärztin | erledigt |
| 5 Archiv statt Schwarz | erledigt |
| 6 Boden nach dem Deckel | erledigt |
| 7 Haltung in H.07 | **halb:** Die Geste ist da, sie liest sich als Gruß und klappt um (Muss 1 und 2) |
| 8 A BOOK | erledigt, rund 1 s ruhig |
| 9 goldene Zahlen | erledigt, Rest nur im Übergang bei 57,0 s |
| 10 Stillstand | erledigt, 1,21 % |
| 11 Rechenzeit | hier nicht gemessen, laut Runde 1 nur zum Teil erledigt |

---

## Danach repariert (28.12.2026)

Vom Bauer geschrieben, nicht vom Kritiker. Die Noten oben gelten für den Stand davor.

| Punkt | Jetzt zu sehen |
|---|---|
| Muss 1, H.07 | Niemand hebt mehr die Hand. Er beugt sich ab 38,05 s aus der Hüfte vor, bis sein Gesicht groß vor dem Oval steht, den Kopf schräg. Du siehst erst zu ihm und beugst dich ab 39,4 s auf „just like you“ genauso vor. In H.08 richten sich beide wieder auf (`bowed` in `lib/hook_archive.mjs`, `theTwo` in `lib/hook_behind.mjs`). |
| Muss 2, H.07 | Entfällt: Die Arme hängen durchgehend. 38,0 bis 41,7 s Bild für Bild angesehen, nichts klappt um, die Naht zu H.08 bei 40,55 s springt nicht. |
| Muss 3, H.01 | YOU CAN'T SEE THIS ONE YET steht ab 6,7 s ganz da, der Flug beginnt bei 7,5 s (vorher 7,17). |
| Schwächste Szene 2, H.01 | Ab 0,56 s geht in der leeren Mitte ein dreißigstes Licht an, flackert und erlischt bei 1,42 s, der Stern wird dabei dunkel. Auf „thirty“ kommen die anderen Lichter der Reihe nach zurück, die Mitte bleibt leer. |

`roof()` zeichnet auch 4.30: drei Standbilder (17:42,1, 17:43,2, 17:44,0) sind vor und nach der Änderung bitgleich.

**Geprüft:** `pruefen.mjs` 0 bis 9 s und 36,5 bis 47,4 s ohne Fund. `pruefen.py` über den ganzen Hook: kein `BLITZ`, keine `SPRUNG`-Meldung in den geänderten Sekunden, 0 harte Schnitte, Bewegung 0,67, p90 5,69, Stillstand 1,11 %, Helligkeit 79,18.

**Offen:** H.05 (schwächste Szene 3) und die Kann-Punkte. Die Bewegung liegt weiter unter 0,8.
