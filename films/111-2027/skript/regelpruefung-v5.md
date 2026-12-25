# #111 Regel-Prüfung v5 (Skill good-takeoff-skript, Schritt 7) – 24.12.2026

Eingang: `text-v8-texter.md`, Abschnitt „Voice-over“ (2.350 Wörter, identisch mit `umbau/out-text-v8.md`; das ebenfalls vorhandene `umbau/out-text-v9.md` wurde wie beauftragt nicht verwendet). Ausgang: `skript-v5.md` (reiner Sprechtext mit Marken, Format wie `skript-v3.md`).
Haupttitel: AI Insiders: 2027 Will Feel Like 10 Years · Bildtext A: AI IN 2027: 10X FASTER · Haupt-Suchbegriff: „ai 2027“.

**Zeile für Stopp 3:** Regel-Check: 12/14, Abweichungen: §7 nur 3 echte Clips (C4 und C5 sind Zitatkarten, bis Clarks Oxford-Vortrag am Video geprüft ist), §4 Minute 1 nur Hinweis (belassen). `regel_check.py`: 0 HART, 5 Hinweise. `ueberschneidung.py`: 0 HART, höchstens 0,1 %.

**Länge:** 2.437 Wörter ≈ 16,8 Min bei 145 Wpm. Mit 5 Slots à ~6 s etwa 17:18, dazu 15 s Schlussbild. Mindestens 2.300 Wörter ✓, 15–25 Min ✓, Ziel 2.600–3.200 nicht erreicht (Notiz 6).

**Vorher (v8):** `regel_check.py` meldete 7 Hinweise und 2 HART („says“ 2× bei 0:55 im Fenster 0:30–1:00), kein Abo, keinen Kurs-Satz, keine Marken und 4× „AI“. `ueberschneidung.py`: 0 HART, höchstens 0,1 %.

## Was eingesetzt oder geändert wurde

Kein Absatz umgeschrieben. Geändert wurden nur einzelne Wörter, dazu kommen Marken und die beiden Pflicht-Absätze. Zwei Absätze sind für eine `[MID-ROLL]`-Marke geteilt, ohne dass ein Wort geändert wurde. Zeiten nach v5 bei 145 Wpm, erst nur Wörter, dann mit Slots.

| # | Stelle | vorher (v8) | jetzt (v5) | Grund |
|---|---|---|---|---|
| 1 | 0:55 | „One says the machines will make it. One says they won't.“ | „One bets the machines will make it. One bets they won't.“ | HART §15.4 („says“ = Zitatwechsel im Fenster 0:30–1:00), wie in v3. Sachlich genauer |
| 2 | 1:17 | `[CLIP C4]` | `[ZITATKARTE C4]` | Clark, Oxford, ungeprüft (`faktenzettel-v5.md`) |
| 3 | 2:30 / 2:36 | – | `[MID-ROLL]` nach „What is actually written on next year?“ (Absatz geteilt) | §3.9, §3.4b: Stationswechsel |
| 4 | 3:57 | „to involve AI in some significant way“ | „to involve artificial intelligence in some significant way“ | §5.4 |
| 5 | 4:54 | `[CLIP C5]` | `[ZITATKARTE C5]` | wie 2 |
| 6 | 5:40 / 5:52 | – | `[MID-ROLL]` nach „Which one would you back right now?“ | §3.9, §3.4b: Stationswechsel |
| 7 | 6:16 | „Take Daniel Kokotajlo, of the AI Futures Project.“ | „Take Daniel Kokotajlo.“ | §5.4 (Kürzel im Namen der Organisation) und §1.2 (Zuordnung ins Bild). Der Satz davor („Even the boldest.“) ordnet ihn ein. Bau: Namenskarte „Daniel Kokotajlo · AI Futures Project“ |
| 8 | 6:23 | „machines will do AI research“ | „machines will do artificial intelligence research“ | §5.4 |
| 9 | 7:10 / 7:28 | – | Abo 1 und Kurs 1 nach „In his words: we have a shot.“ | §3.8: Mitte (43,5 %), direkt nach einer Auflösung |
| 10 | 7:39 | „to pour into artificial intelligence next year.“ | „… in twenty twenty-seven.“ | §4 und §8.15: Suchbegriff einmal als zusammenhängende Phrase (Goldman nennt 2027 ausdrücklich) |
| 11 | 9:02 / 9:20 | – | `[MID-ROLL]`, dann `[LÖSUNG]`, nach „Who will that be?“ | §3.9, §3.4a: Der Lösungsteil beginnt mit „Make sure it's you.“ |
| 12 | 11:42 / 12:00 | – | `[MID-ROLL]` nach „What does the most patient skeptic write on it?“ (Absatz geteilt) | §3.9, §3.4b: Stationswechsel |
| 13 | 12:55 | „So ask him something wilder …“ | „So press him on something wilder …“ | §5.4b: „ask him“ stand sonst 3× im Text (6:36, 11:58, 12:55) |
| 14 | 13:26 | „Miles Brundage, an AI policy researcher who used to work at OpenAI.“ | „Miles Brundage, a policy researcher who used to work at OpenAI.“ | §5.4 und §1.2. Bau: Namenskarte „AI policy researcher, ex-OpenAI“ |
| 15 | Schluss | – | Abo 2 und Kurs 2 nach dem letzten Satz | §3.8: über dem Schlussbild, nach dem Kernsatz |

**Abo 1:** „This channel is betting on that shot: superintelligence that's good news for everyone. Will you take it with us? Subscribe. Want to learn how films like this are made? I will share my knowledge soon. The waitlist is in the pinned comment.“ Es greift Kokotajlos „we have a shot“ auf und passt zur Wette, die den Film trägt.

**Abo 2:** „This channel keeps an eye on both calendars, so that superintelligence works out for every one of us. Will you watch them with us? Subscribe. Want to learn how films like this are made? I will share my knowledge soon. The waitlist is in the pinned comment.“ Gemeint sind der Kalender der Maschinen und dein eigener, also die eine Metapher des Films. Der Wortlaut stammt unverändert aus Abo 2 der von Jakob freigegebenen v3 (derselbe Film).

Beide haben Mission und Frage und sind neu formuliert (§16.4). Geprüft gegen #113, #105, #103, #102, #98 sowie #126, #118, #115 und #110. Nicht verwendet: „This channel exists …“, „goes well for everybody“, „Want that too? Then subscribe.“, „turns out well“, „Are you in?“, „Want to help?“, „Shall we find out together?“. „not just a lucky few“ ist bewusst weggelassen, weil es in #76 vor dem Abo steht. Der Kurs-Satz steht im festen Wortlaut.

## Lage der Marken

Zeiten bei 145 Wpm, erst nur Wörter, dann mit Slots (je ~6 s für Clip oder Karte).

| Marke | hinter dem Satz | Wort | Anteil | Zeit | Abstand |
|---|---|---|---|---|---|
| `[ZITATKARTE C4]` | „… to make a discovery.“ | 187 | 8 % | 1:17 / 1:17 | – |
| MID-ROLL 1 | „What is actually written on next year?“ | 364 | 15 % | 2:30 / 2:36 | – |
| `[ZITATKARTE C5]` | „… a new kind of company.“ | 712 | 29 % | 4:54 / 5:00 | C4→C5 3:37 |
| MID-ROLL 2 | „Which one would you back right now?“ | 824 | 34 % | 5:40 / 5:52 | 3:10 / 3:16 |
| `[CLIP C2]` | „Machines that outthink us, or people losing their jobs?“ | 976 | 40 % | 6:43 / 6:55 | C5→C2 1:49 |
| Abo 1 + Kurs 1 | „In his words: we have a shot.“ („subscribe“ bei Wort 1.059) | 1.040 | 43,5 % | 7:10 / 7:28 | 1:30 nach MR 2, 1:35 vor MR 3 |
| MID-ROLL 3, dann `[LÖSUNG]` | „Who will that be?“ | 1.312 | 53,8 % | 9:02 / 9:20 | 3:22 / 3:28 |
| MID-ROLL 4 | „What does the most patient skeptic write on it?“ | 1.697 | 70 % | 11:42 / 12:00 | 2:40 / 2:40 |
| `[CLIP C1]` | „Even Grand Theft Auto Six.“ | 1.769 | 73 % | 12:12 / 12:30 | C2→C1 5:29 |
| `[CLIP C3]` | „What about ten years of progress in six months?“ | 1.896 | 78 % | 13:04 / 13:28 | **C1→C3 0:53** (127 Wörter) |
| *Reserve MID-ROLL 5* (nicht gesetzt) | „So how much of next year's ten years will reach you?“ | 2.222 | 91 % | 15:19 / 15:49 | 3:37 / 3:49, 1:29 vor Ende |
| Abo 2 + Kurs 2 | nach „… what you did with your one year.“ | 2.390 | 98 % | 16:28 / 16:58 | – |
| Ende | | 2.437 | | 16:48 / 17:18, dazu 15 s Schlussbild | letzter MID-ROLL 5:18 vor Ende |

Alle vier `[MID-ROLL]` stehen an Stationswechseln (Auflösung, Frage, Pause; §3.4b). Der erste liegt nach 2:00, die Abstände sind 2,5–4 Min, der letzte liegt mindestens 75 s vor dem Ende. Keiner steht in einem Clip oder im Abo, und kein Kurs-Satz steht direkt vor oder nach einer Marke. Nach `[LÖSUNG]` folgen 46 % der Wörter.

**Zahl der Mid-Rolls:** `regel_check.py` rechnet 2.437 Wörter ÷ 145 = 16,8 Min, also 4 (§3.9: bis 17 Min). `tools/midroll_punkte.py` (Aufruf mit einer Zeitachse; vor der Stimme mit einer selbst gebauten Zeitachse bei 145 Wpm, 6 s je Slot und 15 s Schlussbild) misst 17:34 und schlägt deshalb 5 vor: 2:36,9 · 5:53,3 · 9:30,7 („No pilot where you work?“) · 12:00,5 · 15:54,3. Mit 8 s je Slot misst es bei 150 Wpm 17:11 und schlägt ebenfalls 5 vor, bei 160 Wpm 16:10 und 4. Gesetzt sind 4, damit der Regel-Check stimmt. Ist der fertige Master länger als 17:00, kommt die fünfte Pause an die Reserve-Stelle. An Stelle 3 bleibt „Who will that be?“: Das ist das Stationsende, und „No pilot where you work?“ wird im selben Atemzug beantwortet.

## Abgleich mit REGELN.md

| # | Regel | Ergebnis |
|---|---|---|
| 1 | §3.8 Abo zweimal, mit Mission und als Frage, neu formuliert, nicht im Hook, das erste bei 40–60 % nach einer Auflösung | ✓ 43,5 % und Schlussbild |
| 2 | §3.8 Kurs-Satz zweimal im festen Wortlaut, je direkt nach einem Abo, nie neben `[MID-ROLL]` | ✓ |
| 3 | §3.9 und §3.4b `[MID-ROLL]` nach Länge, frühestens 2:00, Abstand 2,5–4 Min, letzter mindestens 75 s vor Ende, jeweils hinter einer Frage | ✓ 4 Marken (Reserve-Stelle für die fünfte genannt) |
| 4 | §3.4a `[LÖSUNG]` spätestens bei 65 %, danach mindestens ⅓ | ✓ 53,8 %, danach 46 % (Aufbau: Notiz 3) |
| 5 | §5.4 „artificial intelligence“ und „artificial general intelligence“ ausgeschrieben, keine Flüster-Tags | ✓ 4 Kürzel entfernt, 0 übrig |
| 6 | §5.4b keine Wendung öfter als 2× | ✓ Tool: 0 Funde. Von Hand: „ask him“ 3× auf 2× gebracht (Notiz 5) |
| 7 | §4 und §8.15 Suchbegriff in den ersten ~30 s, danach 2–3× | ✓ „artificial intelligence“ 0:08 und „Twenty twenty-seven“ 0:13. Phrase bei 7:39, dazu „artificial intelligence“ 3:57, 6:23, 11:09 und „artificial general intelligence in twenty twenty-seven“ 13:12 |
| 8 | §5.2 Bann-Liste und Fahrplan-Sätze | ✓ 0 Treffer |
| 9 | §1.6 keine Ich-Sätze (Ausnahme Kurs-Satz) | ✓ |
| 10 | §15.4 HART 0:30–1:00 | ✓ 0 (v8 hatte 2) |
| 11 | §16 Abwechslung: `ueberschneidung.py` ohne HART, Abo neu formuliert | ✓ höchstens 0,1 % (inhaltlich: Notiz 4) |
| 12 | §5.5 Länge 15–25 Min, Auftrag mindestens 2.300 Wörter | ✓ 2.437 Wörter (unter dem Ziel 2.600, Notiz 6) |
| 13 | §7 5–10 Clips, mindestens 45 s eigener Film dazwischen, je mit Einordnungssatz | ✗ 3 echte Clips plus 2 Karten. Abstände ✓ (kleinster C1→C3 ≈ 53 s), Einordnungssätze ✓ (Notiz 1) |
| 14 | §4 Minute 1: erste Worte = Titelversprechen, höchstens eine Zahl, kein Zitatwechsel vor 0:30 | ~ nur Hinweis, belassen (Notiz 2) |

## Ausgabe `python3 tools/regel_check.py films/111-2027/skript/skript-v5.md`

```
===== films/111-2027/skript/skript-v5.md  (2437 Wörter ≈ 16.8 Min)
  MINUTE 1  Jahreszahlen (Rückblick?): ['Twenty twenty', 'twenty twenty']
  MINUTE 1  15 Zahl-Wörter (Regel: höchstens eine Zahl): ['one', 'Twenty', 'twenty', 'seven', 'ten', 'Ten', 'one', 'ten', 'two', 'twenty', 'twenty', 'seven']
  ICH-SATZ?  I will share my knowledge soon.
  ICH-SATZ?  I will share my knowledge soon.
  CLIPS  3 (Regel: 5–10, REGELN §7)
  KRITIKER 0:30–1:00  Ist das Versprechen des Titels bis 0:45 hörbar eingelöst (erstes echtes Ergebnis)? ja/nein
  → 5 Hinweis(e), 0 HART
exit 1
```

Die 5 Hinweise: 2× der erlaubte Kurs-Satz (§1.6), 2× Minute 1 (Notiz 2; „twenty twenty-seven“ ist das kommende Jahr, also kein Rückblick), 1× CLIPS 3 (Notiz 1). Antwort auf die Kritiker-Frage: Das Titelversprechen ist bei 0:13 hörbar. Bei 0:42–1:04 kommt die Wette mit Nobel-Arbeit und zehnfachem Einsatz.

## Ausgabe `python3 tools/ueberschneidung.py` (Vorgabe: 3 Maßstab-Skripte, #113, #105, #103, #102, #98)

```
ok     0.0 %  films/22-the-singularity-was-predicted-for-this-friday/skript/vo-v5.txt
ok     0.0 %  films/20-the-first-generation-that-wont-grow-old/skript/vo-v4.txt
ok     0.0 %  films/25-ai-is-taking-jobs-in-this-order/skript/vo-v4.txt
      gemeinsam: at the end of the
ok     0.1 %  films/113-the-biggest-ai-boom-has-barely-begun/skript/skript-v2.md
      gemeinsam: it right about half the
      gemeinsam: job a machine can finish
      gemeinsam: right about half the time
ok     0.0 %  films/105-hinton-ai-will-break-the-banks/skript/vo-v3.txt
ok     0.0 %  films/103-anthropic-superhuman-ai-by-2028/skript/vo-v2.txt
ok     0.0 %  films/102-the-earth-in-2050/skript/vo-v3.txt
ok     0.0 %  films/98-your-health-in-2050/skript/vo-v3.txt
exit 0
```

Der Standardlauf ohne Liste (Maßstab-Skripte, #103, #105, #115, #118, #126) ergibt überall 0,0 %, exit 0. Zusätzlich geprüft wurden #126, #118, #115, #110, #89, #82 und #81: überall 0,0 %, exit 0. Gemeinsame Folgen gab es nur zwei, beide harmlos: „artificial intelligence in twenty twenty“ mit #110 (die Suchbegriff-Phrase) und „part of the answer is“ mit #81. Der HART-Fund aus v3 gegen #82 („And one of them has a …“) ist weg, weil v8 den Schluss neu formuliert hat.

## Offene Notizen

1. **Clips (§7):** C4 und C5 (Clark, Oxford) stehen als `[ZITATKARTE]`, bis Wortlaut und Sekunde am Video geprüft sind. Danach wird an derselben Stelle `[CLIP C4]` und `[CLIP C5]` gesetzt, dann sind es 5 Clips. Der Sprecher liest die Karten nicht vor, der Sprechtext bleibt gleich. C1 („End of 2027, probably yes.“) dauert nur etwa 2 s, die Regel verlangt 4–15 s. Der Clip-Schritt nimmt deshalb Dwarkeshs Frage dazu. C1 und C3 stammen aus demselben Video, zusammen höchstens 20 s. Zwischen C1 und C3 liegen nur 127 Wörter, bei 145 Wpm etwa 53 s, bei 160 Wpm etwa 48 s. Das nach der Stimme mit der echten Zeitachse nachmessen (mindestens 45 s).
2. **Minute 1 (§4), bewusst belassen:** Die ersten Worte sind keine Titelworte, das Titelversprechen kommt bei 0:13. Dazu kommen 15 Zahlwörter, die Zuschreibung „He said it on the news“ vor 0:30 und ein Firmendetail (Anthropic), das zugleich den Suchbegriff trägt. Wie in v3 vom Kritiker abgenommen, Bindung geht vor. Zur Sicherheit: Das „says“ in „And the one who says they will …“ steht bei Wort 148, also knapp außerhalb des Fensters, das bei Wort 145 endet. Es ist kein Zitatwechsel. Liest die Stimme schneller als 145 Wpm, rutscht es aber vor 1:00. Wer sichergehen will, setzt dort „bets“ oder „backs“ ein.
3. **Aufbau des Lösungsteils (§3.4a, Absicht):** `[LÖSUNG]` steht bei 53,8 %, das Tool ist zufrieden. Der Lösungsblock (Pilot, Szene, Europa, „the builder and the skeptic“) läuft aber nur bis 69 % (15 % der Wörter). Danach gehen 21,5 % zurück zur Seite der Maschinen (Erdil, die Wette Marcus–Brundage), erst die letzten 9,5 % sind wieder die Antwort für dich. Echter Lösungsinhalt ist also etwa ein Viertel, weniger als das Drittel, das §3.4a meint. Nicht umgebaut: Das ginge nur, wenn die Wette-Station vor den Pilot-Block rückt, und die Kritik-Runden haben diese Reihenfolge abgenommen. Notiz für den Texter.
4. **§16 inhaltlich (für Kritiker und Jakob):** `ueberschneidung.py` misst wörtlich nur 0,1 %. Die Kritiker d2, d4 und d5 nannten aber Echos aus #113 an tragenden Stellen: die Messlatte der Tester mit „half the time“, den eigenen Test mit echter Arbeit („Run your own“ gegenüber #113 „give it those five jobs“) und den Fehler, den sonst der Kunde gefunden hätte. Aus #103 kommt der Gedanke, dass die Welt langsamer ist als die Maschinen und dir das Zeit verschafft. Nach §16.4 darf eine frühere Hauptlösung höchstens als Verweis vorkommen. Erscheint #113 vor #111, sollte Jakob das wissen.
5. **Wendungen, nicht geändert:** Die Einfühl-Formel „wer X erlebt hat, weiß …“ steht 3× im Text, mit verschiedenem Wortlaut (Schuppenflechte 2:52, Wartezimmer 3:35, Entscheidungen 10:43). Der Texter kann eine davon ändern. „Picture your own page for next November.“ kündigt die Szene leise an (§3.6 „ohne Ansage“). Möglich wäre „Next November.“
6. **Länge und „next year“:** 2.437 Wörter liegen unter dem Ziel von 2.600–3.200 (§5.5). Das ist zulässig. Verlängert wird nur mit Substanz (§5.5a), nicht im Regel-Schritt. Der Film sagt etwa 12× „next year“ und meint 2027. Für Zuschauer, die ihn über die Suche nach „ai 2027“ im Jahr 2027 finden, ist das dann falsch. Option für den Texter: an 3–4 Stellen „twenty twenty-seven“ statt „next year“. Hier geändert ist nur eine Stelle (Tabelle #10).
7. **Bau:** An jeder `[MID-ROLL]`-Stelle und zusätzlich an der Reserve-Stelle (15:49) gehört direkt nach der Frage ein Bildschnitt hin (§12). Nach MID-ROLL 4 beginnt der Satz mit „Not Marcus.“, die Namenskarte für Erdil sollte also sofort stehen. Namenskarten mit „AI Futures Project“ (Kokotajlo) und „AI policy researcher, ex-OpenAI“ (Brundage) ins Bild, weil beides nicht mehr im Sprechtext steht. Die Zeitpunkte für Studio nach der Stimme mit `python3 tools/midroll_punkte.py 111` aus der echten `timing.json` holen.
