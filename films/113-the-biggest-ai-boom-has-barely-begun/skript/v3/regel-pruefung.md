# #113 The Biggest AI Boom Has Barely Begun – Regel-Prüfung (Skill `good-takeoff-skript`, Schritt 7)

23.12.2026 · Eingang: `skript/v3/vo-r4.txt` (2.810 Wörter) · Ausgang: `skript/vo-v3.txt` (2.932 Wörter)
Grundlage: `regeln/REGELN.md` (Stand 21.12., inkl. 17.12.: 15–25 Min, Kurs-Satz auch in der Mitte, 4–6 Mid-Rolls), `tools/regel_check.py`, `tools/ueberschneidung.py`.

## Ergebnis

- **Länge:** 2.932 Wörter ≈ 20:13 bei 145 Wörtern/Min, mit Clip C1 (~10 s) ≈ 20:23, dazu Schlussbild → Film ≈ 20:50.
- **Mid-Rolls (5, Regel 17–21 Min):** ~4:36 · ~7:12 · ~10:42 · ~14:30 · ~17:47. Abstände 2:35 / 3:29 / 3:48 / 3:16, letzter 2:36 vor Ende des Sprechtexts. Geschätzt bei 145 Wörtern/Min (gemessen in #98/#103/#115: 142–149) plus 10 s Clip. `midroll_punkte.py` läuft erst, wenn es eine `code/audio/timing.json` gibt.
- **Regel-Check: 17/22.** Abweichungen: §7 Clips (1 statt 5–10), §4 Minute 1 (eine Statistik mehrfach, Frage erst bei ~0:52), §5.1 Zahlendichte in der Mitte, §4 Suchbegriff nur einmal wörtlich.
- **Werkzeuge:** `regel_check.py` 0 HART, 4 Hinweise (zwei davon sind der erlaubte Kurs-Satz). `ueberschneidung.py` 0 HART (Standardlauf und erweiterter Lauf).
- Die Geschichte ist nicht umgebaut. Die Wort-Differenz zu r4 enthält nur die Punkte unten.

## Eingesetzt

| Zeile | Zeit | Was |
|---|---|---|
| 49 | ~4:36 | `[MID-ROLL]` nach „Then why did a team with almost a year's head start vanish in a single day?“. Ende von Station 1, davor die kleine Auflösung (§3.4b). |
| 77 | ~7:12 | `[MID-ROLL]` nach „For lawyers, one like it has already come.“ (Cliffhanger, der Absatz ist dort geteilt). Danach kommt der echte Fall Thomson Reuters. |
| 95 | ~8:53 | `[CLIP C1: Sam Altman, CEO of OpenAI – "great time to go do the new thing" (…Wortlaut am Original prüfen…)]` im Format von #115 |
| 115 | ~10:42 | `[MID-ROLL]` nach „How long do you get?“. Davor steht der Kernsatz „Every new model brings an opening. Every opening closes faster.“ |
| 123 | ~11:48 | **Abo-Aufruf 1 + Kurs-Satz**, direkt nach der Antwort auf die Grundfrage („You never missed the boom. You missed the openings that had already made the news.“), bei 57,6 %: „This channel is built on one hope: that superintelligence works out for every one of us. For the baker, for you, not just for the labs. Do you share that hope? Then subscribe. Want to learn how films like this are made? I will share my knowledge soon. The waitlist is in the pinned comment.“ |
| 125 | ~11:58 | `[LÖSUNG]` vor „So being first alone can't be the plan.“ (58 %, danach 42 % der Wörter) |
| 153 | ~14:30 | `[MID-ROLL]` nach „Why does that part hold, when so little else does?“ (Absatz geteilt). Danach kommt die Dachdecker-Szene. |
| 183 | ~17:47 | `[MID-ROLL]` nach „What do you do with it?“ (Absatz geteilt). Danach „The simplest thing there is. You pick up the phone and call the baker.“ |
| 207 | ~20:02 | **Abo-Aufruf 2 + Kurs-Satz**, nach der Rückkehr des Titelsatzes („The biggest boom is ahead of you.“) und vor dem Schlussbild (Notiz, „Open it.“): „How this boom ends is still open. This channel works toward one ending: superintelligence that is good for everyone, the four in five included. Is that the ending you want too? Then subscribe. Want to learn how films like this are made? I will share my knowledge soon. The waitlist is in the pinned comment.“ |

**Geändert (nur Pflicht):**
- §5.4: 13× „AI“ → „artificial intelligence“. Fast immer ist das ein reiner Tausch. Zwei Stellen haben eine kleine Wortstellung bekommen: „Every headline about artificial intelligence so far …“ statt „Every artificial intelligence headline“ und „Because artificial intelligence itself …“ (ohne „the“). Die Titelzeile heißt jetzt „The biggest artificial intelligence boom has barely begun.“ wie in #82, #89 und #90.
- HART im Fenster 0:30–1:00 (Rückblende „years ago“): „As if the winners had been picked years ago.“ → „As if the winners had already been picked.“ Die Bedeutung bleibt gleich.

**Abo-Sätze:** Beide sind neu formuliert und in keinem Film des Kanals wortgleich (5-Wort-Folgen gegen alle Skripte geprüft, 0 Treffer). Meine erste Fassung des Schluss-Aufrufs („This channel is here so that …“) hatte denselben Satzanfang wie #110 und ist deshalb ersetzt. Der Kurs-Satz steht wie in #115 im selben Absatz direkt hinter „Then subscribe.“ und hat keine `[MID-ROLL]` direkt davor oder danach (66 s bzw. 2:33 Abstand).

## Prüfläufe

- `regel_check.py skript/vo-v3.txt`: **0 HART**, Hinweise: (1) MINUTE 1 mit 10 Zahl-Wörtern, (2)+(3) ICH-SATZ „I will share my knowledge soon.“ (erlaubte Ausnahme §1.6), (4) CLIPS 1. Keine Meldung zu ABO, KURS, MID-ROLL, LÖSUNG, Länge oder erstem AI. Exit 1, weil es nur Hinweise gibt.
- `ueberschneidung.py skript/vo-v3.txt` (Maßstab #22/#20/#25 + #115, #103, #102, #101, #98): alle 0,0 %, kein gleicher Satzanfang. Exit 0.
- **Erweitert:** Das Werkzeug nimmt nur Filme mit `vo-v*.txt`. Deshalb fehlen #110 und #105, obwohl sie nach Nummer zu den letzten 5 gehören. Ich habe beide (`skript-v2.md`) und zusätzlich #101/#98 von Hand dazugenommen: alle 0,0 %, kein gleicher Satzanfang, Exit 0. Restliche gemeinsame 5-Wort-Folgen gibt es nur in Allerweltsphrasen („what do you do with“, „openai the company behind chatgpt“).
- Bann-Liste §5.2 und Hype-Wörter per Textsuche: 0 Treffer. Längster Satz 22 Wörter. Keine Flüster-Tags. Kein „you guys“ oder „viewers“.

## Regel-Check (22 Punkte)

| # | Regel | | Befund |
|---|---|---|---|
| 1 | §15.4 kein HART 0:30–1:00 | ✓ | nach dem Fix „already“ |
| 2 | Skill 7 / §16 `ueberschneidung.py` ohne HART | ✓ | auch erweitert um #110/#105 |
| 3 | §5.5 Länge 15–25 Min | ✓ | ≈ 20:13 + Clip, im Ziel 2.600–3.200 Wörter |
| 4 | §3.8 zwei Abo-Aufrufe mit Mission, als Frage | ✓ | |
| 5 | §3.8/§16.4 Abo-Satz neu, nicht wie die letzten 5 | ✓ | |
| 6 | §3.8/§3.2a erster Aufruf bei 40–60 %, direkt nach einer Auflösung | ✓ | 57,6 % |
| 7 | §3.8 zweiter Aufruf nach Kernsatz/Titelrückkehr, über dem Schlussbild | ✓ | |
| 8 | §3.8 Kurs-Satz 2× im Wortlaut, je nach Abo, nicht im Hook, nicht an `[MID-ROLL]` | ✓ | |
| 9 | §3.9 Anzahl `[MID-ROLL]` | ✓ | 5 |
| 10 | §3.9/§3.4b Lage der Mid-Rolls | ✓ | ≥ 2:00, Abstände 2,5–4 Min, ≥ 75 s vor Ende, nicht in Clip oder Abo. Knapp ist nur MR2 (2:35) |
| 11 | §3.4a `[LÖSUNG]` ≤ 65 %, danach ≥ ⅓ | ✓ | 58 % / 42 % |
| 12 | §5.4 „artificial intelligence“ ausgeschrieben | ✓ | 0× AI/A.I. |
| 13 | §4/§8.15 Suchbegriff wörtlich in den ersten 30 s, dann 2–3× | ✗ | teilweise, siehe Notiz 4 |
| 14 | §5.2 Bann-Liste und Hype-Wörter | ✓ | |
| 15 | §1.6 keine Ich-Sätze (außer Kurs-Satz) | ✓ | |
| 16 | §4 Minute 1 höchstens eine Zahl | ✗ | Notiz 2 |
| 17 | §4 Hauptfrage bis ~0:35, nur eine | ✗ | Frage erst bei ~0:52, in zwei Teilen (Notiz 2) |
| 18 | §7 Clips 5–10 | ✗ | 1 (Notiz 1) |
| 19 | §5.1 etwa eine Zahl pro Minute | ✗ | Mitte 3–5/Min (Notiz 3) |
| 20 | §5.1 Sätze ≤ 25 Wörter | ✓ | max. 22 |
| 21 | §3.2 Motor bei 15–25 Min, hörbar weitergestellt | ✓ | Der Mythos-Satz wird Wort für Wort widerlegt (Bau-Hinweis 1) |
| 22 | §3.6 Szenario gekennzeichnet | ✓ | „Now a morning that hasn't happened yet.“, Einblendung im Bau |

## Notizen an den Texter (nicht selbst umgebaut, Bindung geht vor)

1. **Clips (§7, wichtigster offener Punkt):** Bei 20 Min verlangt §7 5–10 Clips. Im Text steht nur C1. Für jeden weiteren Clip braucht es einen Einordnungssatz, das ist Texter-Arbeit. Kandidaten aus dem Faktenzettel: Boris Cherny (YC, 17.2.2026, „build for the model six months from now“) bei „Who sees it first?“ (Z. 89); Altman 20VC 2024 („steamrolled“, älter, eher als Karte) bei Z. 169; Acemoğlu (gelb) beim Gegenpunkt Z. 167–171; Altman bei Matthew Berman (Jevons) bei Z. 41. Neu zu suchen wäre ein Legora-Gesicht für „Legora comes with people“ (Z. 137). Den Text an gute Clips anpassen ist erlaubt (§7).
2. **Minute 1 (§4):** Die eine Statistik (4 von 5) läuft als Zählspiel durch den Hook. Dazu kommt „Billions of people“. `regel_check` zählt das als 10 Zahl-Wörter. Die Hauptfrage („So are you late? And if you start today …“) fällt erst bei ~0:52 statt bis ~0:35 und hat zwei Fragezeichen. Ich habe nichts geändert, weil der Hook aus dem Hook-Schritt stammt und von der Kritik getragen wird. Wer streng sein will, streicht „Billions of people.“ und zieht „So are you late?“ früher.
3. **Zahlendichte (§5.1):** Zwischen 7:12 und 10:24 stehen etwa 12 Zahlen (Juristen, Takt, Jasper, OpenClaw), zwischen 12:20 und 13:30 etwa 5. Das ist über „~1 pro Minute“.
4. **Suchbegriff (§4/§8.15):** Für #113 ist kein Haupt-Suchbegriff dokumentiert; der Titel ist vom 17.12. Mein Vorschlag aus dem Titel: „AI boom“. Das Volumen fehlt in den Listen vom 17.12., ggf. per vidIQ prüfen. Gesprochen heißt es wegen §5.4 „artificial intelligence boom“, und zwar nur in Satz 1. „boom“ allein kommt 7× vor. In den Untertiteln/der SRT soll die erste Zeile „AI boom“ zeigen (§5.4 erlaubt das Kürzel dort). Ich habe nichts dazugeschrieben, weil das Stopfen wäre.
5. **Klang:** „Under every artificial intelligence app, there is one.“ (Z. 57) klingt durch das Ausschreiben schwer. Freiwillig ginge „Under every one of these apps, there is one.“
6. **Nähe zur Bann-Liste:** „before anyone around you has noticed“ (Z. 73) ist ein Verwandter von „nobody has noticed“. Wörtlich steht es nicht auf der Liste. Außerdem kommt „nobody“ 10× vor.
7. **21-Minuten-Grenze:** Der Film liegt bei ≈ 20:50. Wird der Master über 21:00 lang, verlangt `midroll_punkte.py` 6 Mid-Rolls. Mit den natürlichen Fragestellen passt aber keine sechste in die Abstände 2,5–4 Min. Dann besser 60–100 Wörter kürzen (Kandidaten nennt Kritik r3) als eine sechste Marke erzwingen. Abstand MR1→MR2 nach der echten Stimme prüfen: Bei ≥ 150 Wörtern/Min fällt er auf 2:30.

## Hinweise für Bau, Untertitel und Hörfassung

1. **Motor im Bild (§3.2):** Den Mythos-Satz (Z. 19) als feste Anzeige zeigen und Stück für Stück durchstreichen: „San Francisco“ (Z. 25–29), „one moment“ (Z. 87), „took all of it“ (Z. 147), „young“ (Z. 159–161), „The end“ (Z. 205).
2. Einblendung „SCENARIO“ bei Z. 65–71 („Now a morning that hasn't happened yet.“) und bei der Anruf-Szene ab Z. 179.
3. An jeder `[MID-ROLL]` direkt nach der Frage einen Bildschnitt setzen (§12). `[MID-ROLL]`, `[LÖSUNG]` und die Clip-Klammer vor der Sprachausgabe entfernen.
4. Azoulay et al. ist eine ältere Studie: im Bild „Stand 2020“ zeigen (§2.5b), bei Z. 15 und Z. 161.

## Offene Faktenrisiken (für den Faktencheck)

1. **METR auf Buchhaltung übertragen** (Z. 61, 65: „a job that takes a professional a full week … That is where the real models stand today“): Der 50-%-Horizont von ~40 h ist an Software- und Forschungsaufgaben gemessen, nicht an Buchhaltung. Das im Bild kennzeichnen oder im Text „a software job“ sagen.
2. **Thomson Reuters** (Z. 79): „The cause was a few plug-ins“ ist eine starke Kausalaussage; „The trigger was“ wäre sicherer. „a giant in software for law firms“ ist eine Vereinfachung, Thomson Reuters ist eher ein Rechts-Informationsdienst (Westlaw).
3. **Legora** (Z. 133, 137): Prüfen, ab wann die „eighteen months“ gezählt sind (Bessemer). „and they stay“ ist eine Ausschmückung, belegt ist nur „embedded legal engineers“.
4. **Modell-Takt** (Z. 81, 157): Die ARK-Daten reichen nur bis 28.4.2026 (11 Tage). Z. 157 („every eleven days“) klingt nach heute; prüfen, ob der Takt im Dezember noch stimmt.
5. **„a dollar … less than a dime“** (Z. 41): Die Quelle ist der Preis pro Token. Pro Aufgabe kann es mit Denkmodellen mehr Tokens brauchen. Epoch stützt die Aussage bei gleicher Leistung.
6. **Clip C1:** Wortlaut und Minute sind ungeprüft (Fast Company zitiert das Stück nur). Der Clip muss mit einem vollen Satz enden (§7).
7. Klein: „wealthy countries“ (Z. 25) steht für Microsofts „Global North“, Erwerbsalter. Census BTOS (Z. 27) misst KI-Nutzung in der Produktion der letzten zwei Wochen. §2.5f-Personencheck für Sam Altman vor dem Bau.

## Werkzeug-Hinweise

- `ueberschneidung.py` übersieht Filme ohne `vo-v*.txt` (#110, #105), obwohl sie zu den letzten 5 gehören. Hier habe ich sie von Hand ergänzt. Vorschlag: Im Werkzeug ersatzweise das neueste `skript-v*.md` nehmen.
- `midroll_punkte.py` braucht die `timing.json` des Masters. Die Zeiten oben sind Schätzungen; nach der Stimme damit gegenprüfen.
