# Regel-Prüfung #126 „Humanoid Robots Coming to Your Home in 2027“

Skill `good-takeoff-skript`, Schritt 7 · 23.12.2026 · geprüft `vo-v3.txt`, geschrieben `vo-v4.txt`

**Regel-Check: 30/32**, kein HART-Fund. 3.042 Wörter ≈ 20:59 (gerechnet mit 145 W/min; echte Stimme und echte Clip-Längen können abweichen).

## Offen (2, beide bewusst so gelassen: „Bindung geht vor“, §4)

1. **Hauptfrage kommt spät (§4: bis ~30–35 s, ~80 Wörter).** „So when a robot comes through your door, who are you really letting in?“ läuft von 0:58 bis 1:04 (142 Wörter davor). Der Hook trägt bis dahin über „warum ist er eingefroren?“ und „It just lost its human“. Vorziehen hieße den Hook umbauen, und die ersten fünf Sätze sind laut Kritik unantastbar.
2. **Eine Wendung 3× (§5.4b: höchstens 2×).** „The robot pokes it back on“ ist der Dreier-Gag mit dem Klobürstenkopf, innerhalb von rund 15 s in einer Szene. Die Kritik sagt: nicht anfassen.

## Eingesetzt und geändert (v3 → v4, sonst ist jedes Wort gleich)

| Zeit | Lage | Was | Stelle |
|---|---|---|---|
| 2:57 | 14,0 % | Neue Frage „How come you didn't know?“ + `[MID-ROLL]` 1 | nach „It came with a crew.“ Antwort nach der Werbung: „You scrolled to the bottom and tapped Agree.“ |
| 3:09 | 15,1 % | „the person inside was the secret“ → „**a** secret“ | Bann-Liste („the secret“) |
| 3:12 | 15,3 % | „The cleaning robots in San Francisco“ → „The **humanoid** robots …“ | Suchbegriff, 2. Nennung |
| 5:30 | 26,2 % | `[MID-ROLL]` 2 | nach „So whose hands are they?“ (Frage war da) |
| 6:34 | 31,4 % | „A few years from now, …“ → „**Not many** years from now, …“ | HART behoben: gleicher Satzanfang wie #123 |
| 7:01 | 33,5 % | „Nobody knows yet whether watching is enough.“ → „**Watching may not be enough.**“ | Bann-Liste („nobody … knows“) |
| 9:21 | 44,5 % | Neue Frage „What leaves with the robot?“ + `[MID-ROLL]` 3 | nach „… swings both ways.“ Antwort danach: „a piece of your home may go with it“ |
| 10:01–10:20 | 48,6 % | **Abo-Aufruf 1 + Kurs-Text** | nach „Then open the door. Or don't.“ |
| 12:19 | 58,7 % | `[MID-ROLL]` 4 + `[LÖSUNG]` | nach „Why on earth would you open the door?“, vor „Ask Brenda Marquis“ |
| 15:50 | 75,5 % | `[MID-ROLL]` 5, Absatz dort geteilt | nach „… and not just a clever toy?“ |
| 20:41–20:59 | 98,6–100 % | `[pause]` + **Abo-Aufruf 2 + Kurs-Text** | nach der letzten Zeile „It's me.“, über dem Schlussbild |

**Abo 1:** „Humanoid robots ring one doorbell at a time. Superintelligence will ring them all. This channel wants that to be a good day behind every door. Are you in? Subscribe.“ (enthält die 3. Nennung des Suchbegriffs)

**Abo 2:** „This channel has a question, too. How does superintelligence turn out well for everybody? Shall we find out together? Subscribe.“

**Kurs-Text, beide Male wortgleich:** „Want to learn how films like this are made? I will share my knowledge soon. The waitlist is in the pinned comment.“

Alle 8 `[CLIP Cn]`- und `CLIP:`-Zeilen sowie der ganze CES-Block sind unverändert.

**Warum Abo 1 genau hier:** Dort ist die Frage aus Mid-Roll 3 beantwortet und der Rat gegeben, danach holen die Staubsauger-Zeile und der Mann mit dem PlayStation-Controller die Zuschauer zurück. Verworfen: nach dem CES-Block (30 s vor Mid-Roll 3), nach dem Europa-Absatz (zerschneidet „But no law …“), nach „The legs can wait.“ (17 s vor Mid-Roll 4), nach „somebody gets to go out“ (66,8 %, zu spät).

## Werkzeuge

| | v3 | v4 |
|---|---|---|
| `regel_check.py` | 8 Hinweise, 0 HART | 6 Hinweise, 0 HART |
| `ueberschneidung.py`, Standardvergleich (8 Filme) | alle 0,0 % | alle 0,0 % |
| `ueberschneidung.py`, `letzte5` (#110, #111, #116, #117, #118, #123) | **HART:** gleicher Satzanfang wie #123 | kein HART, alle 0,0 % (gemeinsam nur „a robot on two legs“ mit #110) |

Die 6 Hinweise in v4: Jahreszahl und Zahl-Wörter in Minute 1 (Fehlalarm: „twenty twenty-seven“ ist das Titeljahr, dazu „one of them“, „one arm“), 2× „I will share my knowledge soon.“ (erlaubte Ausnahme §1.6), 2× der Dreier-Gag (offen, Punkt 2).

## Regeltabelle

| # | Regel | Ergebnis |
|---|---|---|
| 1 | §5.5 Länge 15–25 min | ✓ 20:59 |
| 2 | §15.4 kein HART zwischen 0:30 und 1:00 | ✓ erster Clip 1:07 |
| 3 | §6.1 Titel eingelöst (0:45 hörbar, 1:30 konkret) | ✓ Roboter putzen schon Wohnungen 0:04, „2027“ 0:55 |
| 4 | §4 höchstens eine offene Frage in Minute 1 | ✓ |
| 5 | §4 kein Rückblick, höchstens eine Zahl in Minute 1 | ✓ nur 2027 |
| 6 | §4 Hauptfrage bis ~35 s | ✗ 0:58 |
| 7 | §4 Suchbegriff in den ersten 30 s | ✓ „Humanoid robots“ 0:04 |
| 8 | §4 danach 2–3× | ✓ 3:12 und 10:01; „home robot“ 3× |
| 9 | §1.4 keine Geschichte in den ersten 2 min | ✓ Moskau ab 3:00 |
| 10 | §3.8 zwei Abo-Aufrufe mit Mission, als Frage | ✓ |
| 11 | §16.4 neu formuliert | ✓ keine Formel aus früheren Filmen (Textsuche) |
| 12 | §3.8 Abo 1 bei 40–60 %, nach Auflösung | ✓ 48,6 % |
| 13 | §3.8 Abo 2 über dem Schlussbild nach dem Kernsatz | ✓ |
| 14 | §3.8 Kurs-Text 2×, wortgleich, direkt nach dem Abo | ✓ |
| 15 | §3.8 Kurs-Text nie neben `[MID-ROLL]` | ✓ 51 s nach Nr. 3, 2 min vor Nr. 4 |
| 16 | §3.9 fünf Marken (17–21 min) | ✓ |
| 17 | §3.9 Lage und Abstand | ✓ ab 2:57; 2:33 / 3:51 / 2:58 / 3:32; letzte 4:51 vor „It's me.“ |
| 18 | §3.9 nach offener Frage; nicht in Clip, Abo, CES | ✓ |
| 19 | §3.4a `[LÖSUNG]` bis 65 %, danach ≥ ⅓ | ✓ 58,7 %, danach 41 % |
| 20 | §3.4b Station endet mit Auflösung, dann Frage | ✓ |
| 21 | §3.2/3.3e höchstens 3–4 Stationen, ein Motor | ✓ 3 Stationen; Rätsel „wer ist da drin?“: Steuer → Hände → Augen → jemand, den du kennst |
| 22 | §3.10/6.5 Weg nach vorn, Rat sagt, wovor er schützt | ✓ „Who's in there?“: wer lenkt, wer sieht zu, wer zahlt |
| 23 | §1.9 Pflege und Nähe nicht als Roboter-Aufgabe verklärt | ✓ „no machine can do it for you. It can only carry the one who does.“ |
| 24 | §5.2 Bann-Liste | ✓ 2 Stellen bereinigt |
| 25 | §5.4 kein AI/AGI/ASI, keine Flüster-Tags | ✓ |
| 26 | §5.4b keine Wendung öfter als 2× | ✗ Dreier-Gag |
| 27 | §1.6 keine Ich-Sätze | ✓ nur der feste Kurs-Satz |
| 28 | §11 Sätze bis ~25 Wörter | ✓ keiner länger, Schnitt knapp 9 |
| 29 | §7 Clips 5–10, ≤ 8 %, ≥ 45 s dazwischen | ✓ 8 Clips, ~6,3 % (nach Wörtern), mindestens 61 s |
| 30 | §16 Überschneidung unter 1 %, kein gleicher Satzanfang | ✓ |
| 31 | §16.4 Abwechslung | ✓ siehe unten |
| 32 | §3.8 Ende nicht angekündigt, letzte Zeile = Pointe | ✓ „It's me.“ |

**Abwechslung:** geprüft gegen #110, #111, #116, #117, #118, #123, gestrichen: „A few years from now“ (#123). Motivsuche über die Sprechtexte von 68 früheren Filmen: Personen und Szenen neu. Bleibt, weil anders erzählt: Rodney Brooks (#116, hier nur Treppen-Clip), Handtuch falten (#118), Neo mit Fernsteuerung (#10, dort ein Absatz), Badezimmer im Hook (#117). Henrys Enkelin ist echt, nicht die Figur aus den 2050-Filmen.

## Notizen an den Texter

- **Zwei Fragen sind neu**, weil v3 dort keine echte offene Frage hatte: „How come you didn't know?“ und „What leaves with the robot?“ (je 5 Wörter). Eigene, bessere Zeilen gern an derselben Stelle.
- **Dreier-Gag:** Soll das Werkzeug sauber sein, genügt beim dritten Mal „Back on it goes.“ Nicht empfohlen.
- **„The stairs. The dog. The pills on the counter.“** könnte als Stakkato-Kette auffallen (Feedback-Log 23.12., #118). Nicht geändert, mit Kommas ginge es auch.
- **Längste Strecken ohne ausgesprochene Frage:** 2:57–5:30 und 16:30–18:34. Beide tragen über Wendungen und die Enkelin-Szene, kein Eingriff.

## Für den Film-Thread

- **CES-Block:** jetzt 195 Wörter. Bis etwa 198 bleibt es bei 5 Mid-Rolls, darüber verlangt das Werkzeug eine 6. (Grenze 3.045 Wörter gesamt). Nach dem Austausch beide Werkzeuge neu laufen lassen.
- **Fertiger Film über 21 min** (Stimme, Pausen, 15 s Schlussbild): `midroll_punkte.py` schlägt dann 6 Stellen vor. Empfehlung: bei den 5 Marken aus dem Skript bleiben, die letzten 5 Minuten sind das Finale. Das Werkzeug kennt den CES-Block nicht und kann dort Fragen vorschlagen; Abo- und Kurs-Zeiten als `channel_calls` in `timing.json` eintragen, sonst zählt auch „Are you in?“ als Kandidat.
- **Engster Abstand** ist Mid-Roll 1 → 2 mit 2:33. Spricht die Stimme schneller als etwa 148 W/min, liegt er knapp unter 2:30.
- **Vor der Sprachausgabe** alle Marken in eckigen Klammern außer `[pause]` entfernen. Die `CLIP:`-Zeilen sind Originalton, nicht Erzähler.
- **Bild:** Schlussbild beginnt nach „It's me.“ mit der Pause, Abo 2 läuft darüber. Nach dem Kurs-Text in der Mitte kurz atmen, dann zurück ins Wohnzimmer („Well, at least …“). Hook-Besuch, Handtuch-Szene und Schluss als „SCENARIO“ kennzeichnen (§3.6). Motor als feste Anzeige zeigen (§3.2).
- **Nicht geprüft:** echte Clip-Längen und Rechte (`tools/clip_check.py` braucht `clips.json`), Faktencheck.
- **Kritik-Noten:** Im Ordner liegt nur Runde 1 zu v2 (8,6 / 9,0 / 8,4). v3 und v4 haben dort keine eigene Runde.
- **Sendeplatz:** #116 und #126 sind beide Roboterfilme. Geplant sind 7 Tage Abstand (Projekt-Erinnerung), REGELN §2.5d nennt 3 Wochen für denselben Kern.
