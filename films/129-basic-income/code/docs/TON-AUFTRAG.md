# Auftrag Geräusche (Film #129)

Du machst die Geräusche (Foley) für einen Teil des Films. Zuerst lesen: `docs/ton.md` (Momente je Station; die Absätze „Nach Kritik“ gelten vor den älteren), `docs/shots.md` (was man sieht), `audio/timing.json` (Wortzeiten), `../../111-2027/code/audio/README.md` und als Vorbild `../../111-2027/code/docs/geraeusche-s1.md` und `../../111-2027/code/audio/sfx/s1.json`, dann `audio/sfx/render.py`, `synth.py`, `moments.py`.

**Abgabe je Teil:** `docs/geraeusche-<teil>.md` (Tabelle genau wie bei #111, `moments.py` liest sie) und `audio/sfx/<teil>.json`. Teile: hook = H.*, s1 = 1.*, s2 = 2.* … s7 = 7.*, s8 = S.* samt Endbild.

**Regeln**
- Jeden Moment an ein Wort hängen (`"on": "3.18 hour -.1"`), nie an eine feste Sekunde, denn die Zeiten können sich noch verschieben, wenn die Interviews kommen. Sekunden aus `docs/ton.md` rechnest du in Wort plus Versatz um.
- Echt und nah: Papier, Holz, Stoff, Metall, Wasser, Schritte. Maschinen als weicher tiefer Ton, nie Piepen wie im Computer (Ausnahme: Ausweisleser, ganz kurz). Übergänge sind ein einziger Luftzug in das neue Material, sparsam. Keine Schläge und Riser wie im Trailer. Stimmen (Kichern, Brüllen, Jubel, Gebrüll) nicht synthetisch nachmachen, das klingt falsch: stattdessen das, was daneben klingt, oder weglassen.
- Lieber weniger, aber gut: etwa jeder zweite bis dritte Satz hat einen Klang, wichtige Momente (Wow, Wendungen, komische Stellen) immer. Nichts unter den Interviewplätzen (3.21, 3.73, 3.93). Unter 3.02 bis 3.04 nur ganz leise Außenluft. Lücken, in denen es still ist, sind gewollt.
- Pegel wie bei #111 (db gegen die Stimme), ein leiser Raum je Ort darf länger liegen.
- Fehlt ein Instrument, baust du es in deinem Modul (`more_a.py` für hook bis s4, `more_b.py` für s5 bis s8), nichts in `synth.py`, `render.py` oder im Teil des anderen ändern.
- Prüfen: `python3 audio/sfx/all.py /tmp/w129 <teil>` und `python3 audio/sfx/moments.py /tmp/w129 <teil>`. Jeden Teil messen: keine Übersteuerung, kein Klang lauter als die Stimme, keine Knackser an Anfang und Ende, und ein Spektrogramm oder Pegelbild je Teil wirklich ansehen. Hören kannst du nicht, also schreib ehrlich, was ungeprüft bleibt.
- Nur einen Rechenprozess zugleich (nebenan laufen Bilder). Kein git, kein Internet, keine weiteren Agenten, keine fremden Prozesse beenden.
