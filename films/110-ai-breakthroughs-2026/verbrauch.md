# Film 110 · Verbrauch und Modell-Nachweis (REGELN §10)

Stand 24.12.2026, 11:00 UTC. Geprüft in den Verbrauchsdaten und Protokollen der Sitzung.

**Befund: Bis 24.12. 10:46 UTC lief in diesem Film kein Schritt auf Opus 5.6.** Die Hauptsitzung stand auf Opus 5.5, und Agenten mit `model: "opus"` erben die Version der Hauptsitzung.

Summe der ganzen Sitzung vom 17.12. bis 24.12. 09:25 UTC (Ausgabe-Tokens):

| Modell | Ausgabe-Tokens |
|---|---|
| claude-opus-5-5 | 6.069.338 |
| claude-fable-5-2 | 1.011.219 |
| claude-haiku-5-5 | 566.083 |
| claude-opus-5 | 86.303 |
| claude-opus-5-6 | 0 |

| Schritt | Agent | Modell | Denkstufe | Tokens |
|---|---|---|---|---|
| Skript V3–V7, Hook, Kritiker, Regel-Prüfer, Faktencheck (23.12.) | je ein Agent, `model: "opus"` | nicht Opus 5.6 (Sitzungssumme), nach Einstellung Opus 5.5 | nicht einzeln belegt | nicht erfasst |
| Ton-Skripte, Clip-Auswahl (23./24.12.) | Ton-Agent, Clip-Agent | wie oben | nicht einzeln belegt | nicht erfasst |
| Bewegungsplan, Kit, Hook, Szenen 30–1, Schluss (24.12.) | Motion Director, Builder A/B/C | wie oben | nicht einzeln belegt | nicht erfasst |
| Feinschliff + Render (24.12., bis 06:46) | Motion Director | claude-opus-5-5 (Protokoll) | nicht einzeln belegt | nicht erfasst |
| Clips einbauen + Neu-Render (24.12., 09:26–10:46, gestoppt) | ein Agent | claude-opus-5-5 (Protokoll) | max (Parameter im Protokoll) | nicht erfasst |
| Hauptsitzung umgestellt (24.12., 10:46) | – | claude-opus-5-6 (Sitzungsdaten) | max | – |
| Modell-Test nach der Umstellung | ein Agent, `model: "opus"`, `effort: "max"` | claude-opus-5-6 | max | 86.694 |

**Folge:** Das Bild wird komplett neu gebaut (code/README.md, „Status“). Skript und Kritik der Fassung V3 erfüllen die Modell-Regel ebenfalls nicht. Seit 24.12., 12:09 UTC wird der Sprechtext deshalb komplett neu geschrieben (V4), die Stimme danach neu aufgenommen.

## Neues Skript V4 (ab 24.12., 12:13 UTC)

Jeder Agent läuft mit `model: "opus"` und `effort: "max"`, die Hauptsitzung steht auf claude-opus-5-6 mit max. Jeder Agent hat seine Modell-ID selbst genannt; den maschinellen Nachweis liefert `modell-nachweis.json` (Modell-Sperre).

| Schritt | Agent | Modell | Denkstufe | Tokens |
|---|---|---|---|---|
| Kritik an V3 | Zuschauer-Kritiker #110 (Opus 5.6 max) | claude-opus-5-6 | max | 221.570 |
| Faktenzettel und Belege V4 | Faktenschreiber #110 V4 | claude-opus-5-6 | max | 208.880 |
| Sprechtext neu (v8) | Texter #110 V4 (frischer Text) | claude-opus-5-6 | max | 312.235 |
| Hook-Varianten | Hook-Schreiber #110 V4 | claude-opus-5-6 | max | 202.353 |
| Kritik Runde 1 | Zuschauer-Kritiker #110 V8 Runde 1 | claude-opus-5-6 | max | 233.654 |
| Überarbeitung v9 | Texter #110 V9 (Kritik einarbeiten) | claude-opus-5-6 | max | 298.506 |
| Kritik Runde 2 | Zuschauer-Kritiker #110 V9 Runde 2 | claude-opus-5-6 | max | 207.427 |
| Überarbeitung v10 | Texter #110 V10 (Kritik 3 einarbeiten) | claude-opus-5-6 | max | 381.609 |
| Kritik Runde 3 (v10a, alle Noten über 8) | Zuschauer-Kritiker #110 V10 Runde 3 | claude-opus-5-6 | max | 227.706 |
| Faktencheck v10a | Faktencheck #110 V10 | claude-opus-5-6 | max | 297.235 |
| Letzter Schliff v11 | Texter #110 V11 (letzter Schliff) | claude-opus-5-6 | max | 324.882 |
| Pflichtteile und Regel-Check | Regel-Prüfer #110 V4 | claude-opus-5-6 | max | 156.309 |
| Protokollseiten für die Modell-Sperre | Protokollseiten für Modell-Sperre #110 | claude-opus-5-6 | max | 158.691 |

**Modell-Sperre, Schritt Stimme: FREI am 24.12., 16:09 UTC** (`modell-nachweis.json`).

## Stimme, Ton und Untertitel V4 (24.12., 16:09–16:50 UTC)

Alle Skripte in `code/audio/` hat die Hauptsitzung geschrieben (claude-opus-5-6, max), ohne weitere Agenten.

| Posten | Menge |
|---|---|
| ElevenLabs v4 über fal | 60 Aufnahmen, 17.774 Zeichen, dazu 2 Wiederholungen einer Aufnahme mit je 184 Zeichen (eine davon im Film) |
| Whisper und Scribe über fal | alle Aufnahmen einmal, die abweichende Stelle zusätzlich |
| Musik | keine neue: die elf Tracks der Fassung V3 |

**24.12., 16:40 UTC: angehalten**, bis Jakob #113 und #123 abgenommen hat. Für das Bild ist noch kein Agent gelaufen.

## Animation V4 (ab 25.12., 10:57 UTC)

| Schritt | Agent | Modell | Denkstufe | Zeit | Tokens |
|---|---|---|---|---|---|
| `film.mjs`, `look.mjs`, `line.mjs`, Clip-Bilder, Aufträge | Hauptsitzung | claude-opus-5-6 | max | 10:57 bis 11:11 UTC | nicht gemessen |
| Hook und gemeinsame Dinge | Animation #110 Hook + gemeinsame Dinge | claude-opus-5-6 | max | 11:11 bis 14:18 UTC, angehalten | 234 Antworten: 3,12 Mio. neu gelesen, 57,5 Mio. aus dem Zwischenspeicher |
| Teil 3 | Animation #110 Teil 3 (Plätze 10 bis 4) | claude-opus-5-6 | max | 11:11 bis 14:18 UTC, angehalten | 209 Antworten: 3,58 Mio. neu gelesen, 52,6 Mio. aus dem Zwischenspeicher |
| Protokollseiten für die Modell-Sperre (26.12.) | ein Agent | Aufruf mit `model: "opus"` | max | unter 5 Minuten | 171.681 |

**25.12., 14:25 UTC: angehalten** auf Jakobs Wunsch von 13:10 UTC, bis #123, #118 und #111 fertig sind.

Die Zahlen der beiden Bau-Agenten stammen aus dem Sitzungsprotokoll. Was sie geschrieben haben, zählt es nicht vollständig, darum fehlt es hier.

**Modell-Sperre, Schritt render: FREI am 26.12., 09:20 UTC** (`modell-nachweis.json`), für die 41 gebauten Bilder und den Bausatz. Danach nur gemessen und die Übergabe geschrieben (`code/docs/STAND.md`), kein Bau-Agent.

## Fertigbau in Konto B, Denkstufe high (ab 27.12., 12:33 Wien)

Vergleich: #111 brauchte in Konto B 47 bis 49 Prozentpunkte auf max, ab einem zu rund 70 % fertigen Film.

| Schritt | Agent | Modell | Denkstufe | Dauer | Tokens (Anzeige am Ende) |
|---|---|---|---|---|---|
| Regeln, Aufträge, Schrift mit š | Hauptsitzung | claude-opus-5-6 | high | 30 Min | |
| Teil 2a gebaut (30 Bilder) | Animation #110 Teil 2a (Plätze 20 bis 16) | claude-opus-5-6 | high | 2 Std. 51 | 230.209 |
| Hook fertig gebaut (H.12, H.13, alle Fundstellen, Bogen der gemeinsamen Dinge) | Animation #110 Hook fertig bauen | claude-opus-5-6 | high | 1 Std. 25 | 111.731 |
| Teil 2a benotet und umgebaut | Motion-Kritik #110 Teil 2a | claude-opus-5-6 | high | bis 16:44 | 208.112 |
| Hook benotet und umgebaut | Motion-Kritik #110 Hook | claude-opus-5-6 | high | bis 16:30 | 111.716 |
| Teil 2a, Schlussnote Runde 2 | Motion-Kritik #110 Teil 2a Runde 2 | claude-opus-5-6 | high | 4 Min | 274.052 |
| Teil 2a, vier Szenen neu | Animation #110 Teil 2a, vier Szenen neu | claude-opus-5-6 | high | 59 Min | 230.693 |
| Teil 3 repariert und fertig gebaut (16 neue Bilder) | Animation #110 Teil 3 fertig bauen | claude-opus-5-6 | high | 3 Std. 6, am 5-Stunden-Limit abgebrochen | 355.564 |
| Teil 2a, Schlussnote Runde 3 | Motion-Kritik #110 Teil 2a Runde 3 | claude-opus-5-6 | high | 3 Min | 226.690 |
| Teil 3 benotet und umgebaut | Motion-Kritik #110 Teil 3 Runde 1 | claude-opus-5-6 | high | 1 Std. 28 | 126.324 |
| Teil 1a gebaut (34 Bilder) | Animation #110 Teil 1a (Plätze 29 bis 25) | claude-opus-5-6 | high | 2 Std. 9 | 322.290 |
| Teil 4a gebaut (24 Bilder) | Animation #110 Teil 4a (Plätze 3 und 2) | claude-opus-5-6 | high | 2 Std. 26 | 85.986 |
| Hook, Schlussnote | Motion-Kritik #110 Hook Schlussnote | claude-opus-5-6 | high | 4 Min | 170.811 |
| Teil 3, Schlussnote | Motion-Kritik #110 Teil 3 Schlussnote | claude-opus-5-6 | high | 9 Min | 255.241 |
| Teil 1a benotet und umgebaut | Motion-Kritik #110 Teil 1a Runde 1 | claude-opus-5-6 | high | 1 Std. 22 | 343.708 |
| Teil 4a benotet und umgebaut | Motion-Kritik #110 Teil 4a Runde 1 | claude-opus-5-6 | high | 38 Min | 204.910 |
| Teil 1b gebaut (29 Bilder) | Animation #110 Teil 1b (Plätze 24 bis 21) | claude-opus-5-6 | high | 1 Std. 40 | 367.351 |
| Teil 4b gebaut (31 Bilder) | Animation #110 Teil 4b (Platz 1) | claude-opus-5-6 | high | 2 Std. 9 | 240.139 |
| Geräusche für fünf Teile | Geräusche #110 aus Code, erster Teil | claude-opus-5-6 | high | 1 Std. 1 | 310.918 |
| Sechs Reparaturen an Hook und Teil 3 | Animation #110 Hook und Teil 3, sechs Reparaturen | claude-opus-5-6 | high | 58 Min | 156.386 |
| Teil 1a, Schlussnote | Motion-Kritik #110 Teil 1a Schlussnote | claude-opus-5-6 | high | 4 Min | 274.903 |
| Teil 4a, Schlussnote | Motion-Kritik #110 Teil 4a Schlussnote | claude-opus-5-6 | high | 7 Min | 231.349 |
| Teil 1b benotet und umgebaut | Motion-Kritik #110 Teil 1b Runde 1 | claude-opus-5-6 | high | 1 Std. 6 | 317.480 |
| Teil 4b benotet und umgebaut | Motion-Kritik #110 Teil 4b Runde 1 | claude-opus-5-6 | high | 1 Std. 14 | 177.920 |
| Teil 2c gebaut (33 Bilder) | Animation #110 Teil 2c (Plätze 12 und 11) | claude-opus-5-6 | high | 2 Std. 18 | 172.619 |
| Teil 5 gebaut (21 Bilder und Schlussbild) | Animation #110 Teil 5 (Schluss) | claude-opus-5-6 | high | 1 Std. 29 | 298.914 |
| Protokollseiten für die Modell-Sperre | ein Agent, der nur Seiten holt | claude-opus-5-6 | low | 11 Min | 198.584 |
| Teil 2b gebaut (26 Bilder) | Animation #110 Teil 2b (Plätze 15 bis 13) | claude-opus-5-6 | high | 2 Std. 6 | 158.155 |
| Teil 2c benotet und umgebaut | Motion-Kritik #110 Teil 2c Runde 1 | claude-opus-5-6 | high | 1 Std. 4 | 299.910 |
| Teil 5 benotet und umgebaut | Motion-Kritik #110 Teil 5 Runde 1 | claude-opus-5-6 | high | 42 Min | 342.368 |
| Teil 1b, Schlussnote | Motion-Kritik #110 Teil 1b Schlussnote | claude-opus-5-6 | high | 5 Min | 253.725 |
| Teil 4b, Schlussnote | Motion-Kritik #110 Teil 4b Schlussnote | claude-opus-5-6 | high | 4 Min | 257.087 |
| Fünf Reparaturen an 1a und 4a | Animation #110 Teil 1a und 4a, fünf Reparaturen | claude-opus-5-6 | high | 8 Min | 377.715 |
| Geräusche für 1b, 2c, 4b, 5 | Geräusche #110 aus Code, zweiter Teil | claude-opus-5-6 | high | 15 Min | 380.472 |
| Protokollseiten, Lücken geschlossen | ein Agent, der nur Seiten holt | claude-opus-5-6 | low | 11 Min | 209.557 |
| Teil 2b benotet und umgebaut | Motion-Kritik #110 Teil 2b Runde 1 | claude-opus-5-6 | high | 1 Std. 16 | 129.437 |
| Teil 2c, Schlussnote | Motion-Kritik #110 Teil 2c Schlussnote | claude-opus-5-6 | high | 3 Min | 233.379 |
| Teil 5, Schlussnote | Motion-Kritik #110 Teil 5 Schlussnote | claude-opus-5-6 | high | 4 Min | 236.816 |
| Geräusche für 2b, Abgleich, Mischung | Geräusche #110 aus Code, dritter Teil | claude-opus-5-6 | high | 57 Min | 216.494 |
| Fakten vor dem Upload | Faktenprüfung #110 vor dem Upload | claude-opus-5-6 | high | 5 Min | 187.367 |
| Teil 2b, Schlussnote | Motion-Kritik #110 Teil 2b Schlussnote | claude-opus-5-6 | high | 4 Min | 278.573 |
| Sechs Reparaturen an 2c und 5 | Reparatur #110 Teil 2c und Schluss | claude-opus-5-6 | high | 36 Min | 377.640 |
| Verpackung | Verpackung #110 vorbereiten | claude-opus-5-6 | high | 6 Min | 330.683 |
| Ganzer Film am Stück | Durchgang ganzer Film #110, Kritik der Nähte | claude-opus-5-6 | high | 26 Min | 139.169 |
| Sechs Reparaturen an 2b | Reparatur #110 Teil 2b | claude-opus-5-6 | high | 31 Min | 308.096 |
| Sieben Einzelstellen in 1a, 1b, 2a, 2c, 3 | Reparatur #110 letzte Einzelstellen | claude-opus-5-6 | high | 25 Min | 281.130 |
| Protokollseiten, zwei Läufe | Agenten, die nur Seiten holen | claude-opus-5-6 | low | 26 Min | 291.500 |

| Zeitpunkt (Wien) | Wochenguthaben verbraucht | was dazwischen lief |
|---|---|---|
| 27.12., 12:33 | 57 % (Lino) | Start |
| 27.12., 15:33 | 61 % (Sitzungsprotokoll) | Regeln, Teil 2a, Hook. Darin steckt alles, was im Konto sonst noch lief |
| 27.12., 16:45 | 69 % (Sitzungsprotokoll) | beide Kritiken mit Umbau, dazu alles andere im Konto |
| 27.12., 19:44 | 86 % (Lino), 80 % (Sitzungsprotokoll) | 2a neu, Teil 3. Seit dem Nachmittag laufen auch Filme im Projekt designroom auf demselben Konto (Lino, 19:47) |
| 27.12., 19:57 | 81 % (Sitzungsprotokoll) | 5-Stunden-Limit erreicht, Pause bis 21:11 |
| 27.12., 21:11 | 0 % (Sitzungsprotokoll) | die Anzeige steht wieder auf null, ab hier neu zählen |
