# Ton: Geräusche aus Code

## Was steht
| Datei | Was |
|---|---|
| `audio/sfx/synth.py` | Bausteine (Rauschband, Körner, Tropfen, angeschlagene Körper, Räume) und die Grundklänge, aus #113 |
| `audio/sfx/foley.py` | 60 Klänge aus den Teilen von #113, jeder nur einmal |
| `audio/sfx/kit.py` | 66 neue Klänge für #110 |
| `audio/sfx/kit_s2b.py` | sechs Klänge nur für 2b: Autotür, Zeitungshahn, Blitzlicht, Schnauben, Husten, Gummifuß |
| `audio/sfx/hook.json`, `s1a.json`, `s1b.json`, `s2a.json`, `s2b.json`, `s2c.json`, `s3.json`, `s4a.json`, `s4b.json`, `s5.json` | Listen: Zeit, Klang, Stärke, Seite, was man sieht |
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
- Alle neun Teile und der Hook haben eine Liste, kein Akzent klingt mehr. 1a, 2c, 4a und 5 sind am 28.12. am Bild abgeglichen (Vorschau 2c 08:29, 5 08:07).
- 2b ist an der neuen Vorschau (10:17) und am Bildcode geprüft, kein Zeitpunkt ist mehr offen. Baut dort noch jemand um, die Stellen aus dem übernächsten Punkt zuerst ansehen.
- **2.43, der Witz mit den Türen:** eine einzige Zeile `43-tueren`, sieben Mal dieselbe Aufnahme, alle 0,66667 s ab 517,38, nur Entfernung und Seite ändern sich (`near` 0 bis 1, `vary` 0). Gemessen: jeder Schlag auf 0,2 ms genau. `check.py` meldet dort „two contacts are the same“, das ist Absicht. Nie einen Schlag einzeln verschieben.
- 2b hängt an Zahlen im Bildcode: Tanzschritt alle 0,5 s ab 485,5 (`since` in `s2b_robot`, `BEAT` in `s2b_dancer`), im Laden ab 491,68 (`s2b_shop`), vier Topfdeckel (`LIFTS`), sieben Deckel (`lidTimes`, alle 0,27 s), fünf Blitze (`FLASHES`), Hähne alle 1,25 s (`crow`). Ändert sich dort etwas, die Zeile nachziehen.
- **Zwei Stillen in Teil 5** (1206,913 bis 1209,313 und 1232,393 bis 1233,893): Dort klingt nichts hinein, gemessen unter −140 dBFS. Wer davor etwas ändert: kein `room` am letzten Klang, kurze Klänge, Raumton vorher ausblenden. Danach neu messen.
- 1.27 (am Bild geprüft, letzter Stein 182,86): Die Klicks der Spielsteine sind aus `MOVES` und `pace` in `lib/s1a_board.mjs` gerechnet. Ändert sich dort etwas, neu rechnen.
- 4.15 und 4.16 (Klavier) sind nach der Reparatur geprüft: jeder Ton 0,05 s vor `from` in `lib/s4a_piano.mjs`, also in der Mitte des Tastendrucks.
- Kinderlachen auf dem Schulhof (4.07) und im Garten (3.16) sowie das Lachen beim Streichen (1.47) fehlen mit Absicht: gerechnete Stimmen klingen schnell unheimlich. In 1.47 ist es nur ein Schnaufen durch die Nase.

## Gemessen (28.12., 10:45, ganze Mischung)
**mix.wav −14,0 LUFS, True Peak −1,0 dBTP · mix.m4a −14,0 LUFS, −1,0 dBTP**, Umfang 3,5 LU. Unter den Interviews und in beiden Stillen von Teil 5 klingt kein Geräusch (unter −140 dBFS).

| Teil | Klänge | Stimme über allen Geräuschen, kleinster Satz | über dem lautesten einzelnen Klang | nicht zu hören |
|---|---|---|---|---|
| Hook | 86 | 15,5 dB | 9,8 dB | 0 |
| 1a | 149 | 16,5 | 11,1 | 0 |
| 1b | 111 | 16,7 | 11,6 | 0 |
| 2a | 137 | 17,1 | 11,3 | 0 |
| 2b | 156 | 16,8 | 10,8 | 0 |
| 2c | 142 | 16,3 | 11,6 | 0 |
| 3 | 175 | 16,4 | 11,2 | 0 |
| 4a | 129 | 17,3 | 11,4 | 0 |
| 4b | 119 | 16,4 | 11,0 | 0 |
| 5 | 107 | 16,5 | 11,6 | 0 |

Gehört hat die Mischung noch niemand, alles ist gemessen und am Bild verglichen.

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

Dazu seit 1b und 4b: Schlaf und Stimmen `snore heart whisper mumble` (Stimme im Telefon) `blare` (Trichterblüte ruft) `owl bird` · Faden, Farbe, Band: `thread roller brush pencil reel` · Räder, Motoren, Feuer: `tyre` (auf lino, wet, gravel, stone, boards) `train carhorn wiper burner` (Ballon) `vibrate` (Telefon auf Holz, hohl über der Kante, in der Hand) · `fill` (Glas läuft voll) `musicbox`

In `foley.py`: `room gem bronze frost globe drip breath snow roll rug dime bite slide snip buzz rings van flutter pulses ice fizz campfire crowd birds crickets stir pump pawl belt boulder tube lift rain gust leaves crack rockfall shatter loaf key string drag coin rush lamp copier idle rub drawer pin clasp flame sail receiver egg`. In `synth.py`: `air wind cloth paper tear plastic pen knock latch thud step creak lapping oar splash gurgle deep pour wave quench sand rumble engine horn press clockwork shutter coins glow`.
