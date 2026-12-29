# #120 Regel-Check zu vo-v8.txt (29.12.2026)

> Geprüft wurde vo-v8. Danach kamen nur die 13 Korrekturen aus dem Faktencheck dazu (vo-v9): 0 HART, 2.474 Wörter, Suchbegriff jetzt 2×.

**Regel-Check: 22/26**, kein HART. Zeiten gerechnet mit 160 Wörtern pro Minute.

Der Modell-Nachweis entfällt (Lino 29.12.) und zählt nicht mit.

| Regel | Stand | Befund |
|---|---|---|
| §3.8 Genau zweimal „subscribe“ | erfüllt | 2 Treffer |
| §3.8 Erster Aufruf bei 40–60 %, direkt nach einer Auflösung | erfüllt | 45,7 %, nach Voyager und dem Oktober-Gedanken |
| §3.8 Zweiter Aufruf nach Kernsatz und Schlussbild | erfüllt | nach „Your mother says she liked the flowers.“ |
| §3.8, §16.4 Beide Aufrufe als Frage, mit Mission, neu formuliert | erfüllt | Bilder: Oktober-Termin, Blumen auf dem falschen Auto |
| §3.8 Kurs-Hinweis zweimal wörtlich, direkt nach dem Aufruf | erfüllt | 2 Treffer |
| §3.9 Vier [MID-ROLL], Lage und Abstand | erfüllt | 2:19 / 5:22 / 8:54 / 12:47; Abstände 3,1 / 3,5 / 3,9 Min; danach noch 2,6 Min |
| §3.9 Hinter offener Frage oder Cliffhanger, nicht neben Abo, Kurs oder Clip | erfüllt | alle vier sind Cliffhanger, keine wörtlichen Fragen |
| §3.4a [LÖSUNG] spätestens bei 65 % | erfüllt | 62,7 % |
| §4 Suchbegriff in den ersten 30 Sekunden und noch zweimal | erfüllt | 0:04, 2:03, 4:03 |
| §4 Fenster 0:30–1:00 ohne HART | erfüllt | 0 HART |
| §4 Minute 1: eine Zahl, eine Frage | erfüllt | nur „nine seconds“; die beiden „one“ sind keine Zahlenangaben |
| §4, §1.4 Kein Rückblick in Minute 1, keine Geschichte in den ersten 2 Minuten | **offen** | Mars-Absatz bei etwa 0:33 („there was once a machine“) |
| §5.1 Etwa eine Zahl pro Minute | **offen** | Voyager- und OpenAI-Teil liegen klar darüber |
| §5.2 Bann-Liste und Fahrplan-Sätze | erfüllt | kein Treffer |
| §5.4 „artificial intelligence“ ausgeschrieben, keine Kürzel | erfüllt | kein Treffer |
| §5.4b Keine Wendung ab vier Wörtern öfter als zweimal | **offen** | nur der Suchbegriff, 3× (von §4 verlangt) |
| §5.5 Umfang 2.400–2.700 Wörter | erfüllt | 2.468 Wörter, etwa 15,4 Min |
| §1.6 Keine Ich-Sätze des Erzählers | erfüllt | nur der erlaubte Kurs-Satz |
| §1.3 Keine Hype-Wörter, keine Angst ohne Antwort | erfüllt |  |
| §2.4 Kernsatz klingt im Hook an und kehrt zurück | erfüllt | „Perfect never needs a way back. Better does.“ |
| §1.7b, §3.10 Lösungen klar benannt, Schluss mit Weg nach vorn | erfüllt | Übung von außen, New York, „how do we get back?“, zweite Kopie |
| §3.3e Höchstens 3–4 Stationen | erfüllt |  |
| §7 Fünf bis zehn Clips | **offen** | 4 Clips, der fünfte wird noch gesucht |
| §7 Mindestens 45 s zwischen Clips, jeder eingeordnet | erfüllt | C3 bis C2 ist mit rund 45 s knapp |
| §16 Überschneidung mit Maßstab und letzten 5 Filmen | erfüllt | höchstens 0,1 %, kein gleicher Satzanfang |
| §16.5 Abwechslungs-Zeile des Kritikers | erfüllt | steht in kritik-r5.md |

## Notizen an den Texter

1. **Suchbegriff 3×:** §4 verlangt „the future of artificial intelligence“ mindestens dreimal, §5.4b erlaubt eine Wendung nur zweimal. Der Auftrag nennt ausdrücklich drei, darum bleibt der Hinweis stehen.
2. **Mars im Hook:** Der Absatz blickt formal zurück, trägt aber die Grundfrage. Nicht geändert, weil Bindung vorgeht (§4).
3. **Zahlen:** Wenn im OpenAI-Teil gekürzt werden soll, sind „eighteen more questions“ und „Four of them“ am ehesten entbehrlich.
4. **Lange Sätze:** Sieben Sätze haben 26 bis 29 Wörter (Skill: nie über 25), zum Beispiel „When you were little, you may have slept …“. In der Hörfassung darauf achten.
5. **Fünfter Clip:** Er braucht mindestens 45 s Abstand zu den anderen Clips und darf nicht an einer [MID-ROLL]-Marke, am Abo oder am Kurs-Hinweis liegen. Zwischen dem ersten Abo-Aufruf und C1 ist am meisten Platz.

## Ausgabe `tools/regel_check.py`

```
===== films/120-better-not-perfect/skript/vo-v8.txt  (2468 Wörter ≈ 15.4 Min)
  MINUTE 1  3 Zahl-Wörter (Regel: höchstens eine Zahl): ['one', 'nine', 'one']
  ICH-SATZ?  I will share my knowledge soon.
  ICH-SATZ?  I will share my knowledge soon.
  CLIPS  4 (Regel: 5–10, REGELN §7)
  WIEDERHOLUNG  3× „the future of artificial …“ (Regel: höchstens 2× pro Skript, REGELN §5.4b)
  KRITIKER 0:30–1:00  Ist das Versprechen des Titels bis 0:45 hörbar eingelöst (erstes echtes Ergebnis)? ja/nein
  → 5 Hinweis(e), 0 HART
```

## Ausgabe `tools/ueberschneidung.py`

```
ok     0.0 %  films/22-the-singularity-was-predicted-for-this-friday/skript/vo-v5.txt
ok     0.0 %  films/20-the-first-generation-that-wont-grow-old/skript/vo-v4.txt
ok     0.0 %  films/25-ai-is-taking-jobs-in-this-order/skript/vo-v4.txt
ok     0.0 %  films/115-ai-discoveries/skript/vo-v4.txt
ok     0.0 %  films/117-ai-will-make-your-body-age-backwards/skript/vo-v6-ton.txt
      gemeinsam: and the first thing it
ok     0.0 %  films/118-agi-explained/skript/vo-v3.txt
      gemeinsam: it you don't have to
ok     0.1 %  films/123-ai-insiders-are-quitting/skript/vo-v5.txt
      gemeinsam: a machine that's smarter than
      gemeinsam: what the machine is thinking
ok     0.0 %  films/126-humanoid-robots-coming-to-your-home/skript/vo-v6.txt
```
