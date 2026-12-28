# Ton: Geräusche aus Code

## Was steht
| Datei | Was |
|---|---|
| `audio/sfx/synth.py` | Bausteine (Rauschband, Körner, Tropfen, angeschlagene Körper, Räume) und die Grundklänge, aus #113 |
| `audio/sfx/foley.py` | 60 Klänge aus den Teilen von #113, jeder nur einmal |
| `audio/sfx/kit.py` | 46 neue Klänge für #110 |
| `audio/sfx/hook.json`, `s1a.json`, `s2a.json`, `s3.json`, `s4a.json` | Listen: Zeit, Klang, Stärke, Seite, was man sieht |
| `audio/sfx/accents.json` | Klang am Anfang nach jedem Werbeschnitt und sechs einzelne Momente. Jeder schweigt von selbst, sobald der Teil eine eigene Liste hat |
| `audio/sfx/render.py` | Liste → Spur. Oben im Text steht jedes Feld einer Zeile |
| `audio/sfx/bus.py` | legt die Spur unter die Stimme |
| `audio/sfx/check.py` | prüft jeden Klang und zeichnet Spektrogramme |

## Einen Teil anfügen
1. `audio/sfx/<teil>.json` anlegen: `part`, `from`, `to` (Filmsekunden, lückenlos an den Nachbarn), `seed` (eigene Zahl), `cues`. Mehr braucht es nicht, `mix.py` nimmt jede Liste im Ordner.
2. Je Zeile aus `docs/geraeusche/<teil>.md` eine oder mehrere Zeilen. `at` an ein Wort hängen, wenn das Bild am Wort hängt: `"crinkly@12.9"`, `"crinkly@12.9+0.05"`, vom Wortende `"file<@29.6+0.1"`. Sonst Sekunden.
3. Fehlt ein Klang: in `kit.py` schreiben, oder in `kit_<teil>.py`, wenn ihn nur dieser Teil braucht (geht vor).
4. **Zeiten am Bild prüfen, nicht nur an der Liste.** Bei den ersten drei Teilen lagen rund 40 von 389 Klängen 0,1 bis 1 s neben dem Bild. Streifen aus `vorschau.mp4` um den Moment ziehen, 8 Bilder je Sekunde reichen.
5. `check.py`, dann `mix.py $W --only-sounds`, dann `$W/sfx/report.json` lesen.

## Stärke
`db` = lauteste 100 ms gegen die Stimme: leise −14, mittel −10, kräftig −6, sehr kräftig −2, Raumton −18 bis −22 mit `"bed": true`. Unter Worten geht jeder Klang von selbst um 4 dB zurück, zwischen 1 und 5 kHz um weitere 3 dB. Nie näher als 12 dB an ein Wort (Hook 10), in Pausen nie lauter als 1 dB unter der Stimme. Unter den Interviews ist Stille, vor einem Werbeschnitt ist alles aus.

## Offen
- Es fehlen Listen für 1b, 2b, das Zwischenstück ab 11:17, 4b und den Schluss. Bis dahin klingen dort nur die Akzente.
- 1a und 4a sind nach den Vorschauen vom 27.12. (23:21 und 23:30) gesetzt. Beide Teile wurden danach weiter umgebaut (4a: 4.02, 4.05 bis 4.08, 4.12, 4.14, 4.20, 4.22, 4.23; 1a: Museum, Stein, Sofa). An der neuen Vorschau noch einmal vergleichen.
- Kinderlachen auf dem Schulhof (4.07) und im Garten (3.16) fehlt mit Absicht: gerechnete Stimmen klingen schnell unheimlich.

## Gemessen (28.12., fünf Teile und Akzente)
Ganze Mischung −14,1 LUFS, True Peak −1,2 dBTP (m4a). Abstand der Stimme zu den Geräuschen je gesprochenem Satzstück, kleinster Wert: Hook 15,5, 1a 16,5, 2a 17,1, 3 16,4, 4a 17,4 dB. Lautester einzelner Klang unter Worten: Hook 9,8, sonst 11,1 bis 11,4 dB. Die Musik allein ist an ihren lautesten Stellen schon näher (Hook 12,5, 4a 11,5 dB), die Geräusche nehmen dort höchstens 1,6 dB weg.

Meldet `mix.py` „not to be heard“, ist ein Klang der Liste in der Mischung stumm. `mix.py` nicht neben einem großen Bildrender starten: Der Speicher (16 GB) reicht sonst nicht.

## Drei Klänge, die wiederkommen
- `scan`: die Maschine liest, die türkise Zeile. Dünner heller Strich, der wandert.
- `warm`: Gold, etwas ist gefunden oder gerettet. Runder weicher Ton.
- `rim`: die offene Frage, die Aufnahme. Feuchter Finger auf Glas.

Mit diesen Klängen und `knock`/`glow` mit Noten immer in der Tonart der Musik bleiben (gemessen):

| Track | ab | Töne |
|---|---|---|
| M0 | 0:00 | D F G A C |
| M1 | 1:06 | E G A B D |
| M1b | 2:58 | G A# C D F |
| M2 | 5:38 | G# A# C D# F |
| M2b | 8:17 | C D E G A |
| M3 | 11:17 | E G A B D |
| M4 | 11:58 | A# C D F G |
| M4b | 13:49 | G A B D E |
| M5 | 15:26 | A B C# E F# |
| M5b | 17:25 | F G A C D |
| M6 | 19:14 | E G A B D |

## Neue Klänge in `kit.py`
`scan warm rim` · viele kleine Dinge: `shower` (Perlen, Würfel, Kapseln, je nach Material), `flood` (Flut aus Holzsteinen), `flap` (Fallblatt), `tick` · Faden: `unravel needles zipper tape peel chain` · Gummi und Körper: `stretch snap ball chew crunch gulp squelch pop palm` · Wasser: `slosh bubbles` · Maschinen: `printer ringback projector servo` · Schnee, Stein, Stoff: `ski sink knuckle shove grow sprout wool ember` · Tiere: `coda` (Klick des Pottwals), `vowel` (der Wal sagt a oder i), `squawk` (Papagei), `coo` (Taube) · Saite und Rille: `chime` (Windspiel), `vinyl`, `piano` · Schreiben, Fegen: `chalk pencils broom`

In `foley.py`: `room gem bronze frost globe drip breath snow roll rug dime bite slide snip buzz rings van flutter pulses ice fizz campfire crowd birds crickets stir pump pawl belt boulder tube lift rain gust leaves crack rockfall shatter loaf key string drag coin rush lamp copier idle rub drawer pin clasp flame sail receiver egg`. In `synth.py`: `air wind cloth paper tear plastic pen knock latch thud step creak lapping oar splash gurgle deep pour wave quench sand rumble engine horn press clockwork shutter coins glow`.
