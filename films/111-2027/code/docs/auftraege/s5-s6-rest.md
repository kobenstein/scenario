# Auftrag: Station 5 und Schluss zu Ende bauen · Film #111

Zwei Bau-Agenten haben fast alles gebaut und wurden am 26.12. mitten in der Arbeit unterbrochen. Du übernimmst eine der beiden Stationen und bringst sie fertig, so als hättest du sie selbst angefangen. Es bleibt eine Hand: gleicher Stil, gleiche Bauteile, gleiche Entscheidungen.

## So steigst du ein
1. `docs/auftraege/bau-station.md` (gilt vollständig weiter) und dein persönlicher Auftrag `docs/auftraege/s5-bau.md` oder `s6-bau.md`.
2. Die Notizen deines Vorgängers: `/tmp/claude-0/s5/notizen.md` oder `/tmp/claude-0/s6/notizen.md`. Dort stehen jede Entscheidung, die Bildpläne und was offen ist. Führe diese Datei weiter, nach jedem Schritt. Auch du kannst jederzeit unterbrochen werden, darum oft sichern.
3. `docs/BAUBRIEF.md` vollständig, die Referenzbilder und die Bögen der fertigen Teile, wie es in `bau-station.md` steht. Die Vorschau von Station 2 ist jetzt `/tmp/claude-0/vorschau/s2-aktuell.mp4`.
4. Was schon steht, als Zuschauer ansehen: `/tmp/claude-0/s5/stand/voll.mp4` (beginnt bei 770,34 s) oder `/tmp/claude-0/s6/stand/voll.mp4` (beginnt bei 914,71 s) und die Bögen daneben, ein Bild alle anderthalb Sekunden. Diese Vorschau rendert noch, während du liest. **Zeichne nichts, bevor im selben Ordner die Datei `fertig` liegt**, sonst wird der Speicher knapp.
5. Die letzten Dateien deines Vorgängers lesen (`scenes/sN.mjs` und die Teile, an die du anschließt).

## Station 5: was offen ist
- **5.32 bis 5.35** (`lib/s5_nextdoor.mjs`, `lib/s5_newbuilding.mjs`) stehen in erster Fassung. Fertig machen. NEXT DOOR (um 899,3 s) ist oben angeschnitten und muss ganz im Bild stehen, lang genug zum Lesen. Bei „It's a tower.“ (906,1 s) löst sich das Leitbild des ganzen Films auf: Die Kanzel braucht genau dort Größe und Gewicht, sie soll nicht nur klein obenauf sitzen.
- **5.36 und 5.37** (`lib/s5_field.mjs`) fehlen. Der Plan steht in den Notizen, das Ende muss auf den Millimeter zum Schluss passen: Strahl aus (960, 90), dort rund 110 px breit, Lichtfleck um (960, 800) mit den Halbachsen 430 × 120, du in der Mitte. Es ist der letzte Eindruck vor der Werbung und die Frage an den Zuschauer: „But what if something's been waiting for you, too?“ Bis zum Schnitt bewegt sich etwas.
- Übergänge 5.35 → 5.36 → 5.37 nach `docs/MOTION.md`.
- `pruefen.mjs` fehlt für 798 bis 843 und 888 bis 915.

## Schluss: was offen ist
- **S.34 → S.35** (`sunIsLamp`), **S.35 bis S.38** und der **Abspann** bis 1.055,67 s (`lib/s6_landing.mjs`). Der Entwurf steht in den Notizen. Das ist das Bild, mit dem der Film im Kopf bleibt: Er beginnt mit deinem Bett von oben und endet damit, dass die neun Jahre landen. Zeit und Sorgfalt dorthin.
- Der Schulweg (S.33, S.34) steht: Prüfe, ob in den letzten zwei Sekunden vor S.35 noch etwas geschieht, das man gern ansieht.
- S.16 steht ohne Übergang nur 0,3 s: `keyIsSwitch` kürzer, `outOfTheWindow` später anfangen lassen (Werte in den Notizen).
- Freie Flächen für die Endkarten, wie im persönlichen Auftrag. Prüfe sie mit einem Bogen von 1.040 bis 1.055 s, auf dem du die Kartenflächen einzeichnest.

## Danach die ganze Station
Alles aus `bau-station.md`, Punkte 3 bis 5: `pruefen.mjs` in Stücken, Vorschau ganz, `pruefen.py`, jeder Übergang und jede schnelle Stelle in Streifen, Zittern und Ein-Bild-Fehler suchen, dann als Zuschauer durchgehen. **Die fünf schwächsten Bilder der ganzen Station neu komponieren**, auch wenn sie dein Vorgänger gebaut hat. Du hast den frischen Blick, nutze ihn, und scheue dich nicht, etwas neu zu zeichnen. Ziel ist 8,5 im ersten Anlauf.

Dann `docs/geraeusche-sN.md`, aufgebaut wie `docs/geraeusche-s4.md`: jede hörbare Bewegung mit der Sekunde, wo es im Bild passiert (links, Mitte, rechts), Raum, Material und wie laut. Die Tonarten der Musik: Station 5 F-Dur, Schluss As-Dur, c-Moll und f-Moll.

## Abgabe
Wie in `bau-station.md`. Zusätzlich im Bericht: **jeder Text, der im Bild steht, mit seiner Sekunde** (für die Prüfung der Fakten, zählt nicht zu den 60 Zeilen) und Bilder, die in voller Größe länger als 6 s zum Zeichnen brauchen.
