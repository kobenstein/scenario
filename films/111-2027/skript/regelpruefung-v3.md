# #111 Regel-Prüfung v3 (Skill good-takeoff-skript, Schritt 7) – 23.12.2026

Eingang: `/home/user/f111/regel/skript-v4.txt` (Texter, nach Kritik) · Ausgang: `skript-v3.md` (reiner Sprechtext mit Marken).
Haupttitel: AI Insiders: 2027 Will Feel Like 10 Years · Haupt-Suchbegriff: „ai 2027“ (`analyse/suche/nischen-rangliste-2026-12-17.md` Platz 5, `vidiq-volumen-2026-12-17.md` Zeile 22).

**Zeile für Stopp 3:** Regel-Check: 10/13, Abweichungen: §3.4a Lösungsteil bei 67 % (Regel ≤ 65 %), §7 Clip-Abstand C5→C2 ≈ 17 s (Regel ≥ 45 s), §4 Minute 1 nur Hinweis (belassen). `regel_check.py`: 0 HART, 5 Hinweise. `ueberschneidung.py`: 0 HART, höchstens 0,1 %.

## Was eingesetzt oder geändert wurde

Kein Absatz umgeschrieben. Geändert sind nur die folgenden Stellen:

| Stelle | vorher | jetzt | Grund |
|---|---|---|---|
| Hook 0:08 | „building today's AI.“ | „building today's artificial intelligence.“ | §5.4; damit fallen beide Teile des Suchbegriffs in die ersten 15 s (0:08 und „Twenty twenty-seven“ 0:13) |
| Hook 0:47 | „One man says they'll do it. The other says they won't.“ | „One man bets they'll do it. The other bets they won't.“ | HART 0:30–1:00 (Muster Zitatwechsel „says“, §15.4); sachlich genauer (Brundage setzt auf die Maschinen, Marcus dagegen) |
| 4:35, 4:53, 11:16, 16:09 | „AI“ | „artificial intelligence“ | §5.4, vier weitere Stellen; jetzt 0 Kürzel im Sprechtext |
| 5:37 | If a machine can do my job … same year. | dasselbe in Anführungszeichen | ausgesprochene Angst, kein Ich-Satz des Erzählers (§1.6); gesprochener Text unverändert |
| 5 Stellen | – | `[MID-ROLL]` als eigener Absatz | §3.9 (5 Marken bei 19 Min), §3.4b; Lage unten |
| 49 % | – | Abo 1 + Kurs 1 nach „You could be sitting in it.“ | §3.8: Mitte, direkt nach einer Auflösung, mit Mission, als Frage |
| 67 % | – | `[LÖSUNG]` vor „Neither man put a dollar on your job, though.“ | §3.4a: erste Zeile des Lösungsteils (Lage siehe Notiz 1) |
| Schluss | – | Abo 2 + Kurs 2 nach dem letzten Satz | §3.8: über dem Schlussbild nach dem Kernsatz |

**Abo 1:** „Should superintelligence be good news for everyone, and not just for a lucky few? If you think so, this channel is made for you. Subscribe. Want to learn how films like this are made? I will share my knowledge soon. The waitlist is in the pinned comment.“

**Abo 2:** „This channel keeps an eye on both calendars, so that superintelligence works out for every one of us. Will you watch them with us? Subscribe. Want to learn how films like this are made? I will share my knowledge soon. The waitlist is in the pinned comment.“

Beide neu formuliert (§16.4). Bewusst vermieden: „This channel exists …“, „goes well for everybody“, „Want that too? Then subscribe.“ (wortgleich in #113, #105, #103, #102, #98, #115 und #89), „turns out well for all of us“ und „Are you in?“ (#110). Der Kurs-Satz steht im festen Wortlaut.

## Lage der Marken

Gerechnet mit 145 Wörtern pro Minute; „inkl. Clips“ nimmt etwa 6 s pro Clip an.

| Marke | hinter dem Satz | Wort | Anteil | Zeit (Wörter) | inkl. Clips | Abstand |
|---|---|---|---|---|---|---|
| MID-ROLL 1 | „The forecasters go further. Even the most patient one.“ | 387 | 14 % | 2:40 | ~2:46 | – |
| MID-ROLL 2 | „Somewhere between those two sentences, a decade goes missing.“ | 806 | 29 % | 5:33 | ~5:45 | 2:59 |
| MID-ROLL 3 | „Machines that outthink us, or people losing their jobs?“ (die Antwort ist Clip C5 nach der Pause) | 1.194 | 43 % | 8:14 | ~8:26 | 2:40 |
| Abo 1 + Kurs 1 | „That yes gets decided in a room. You could be sitting in it.“ | 1.360 | 49 % | 9:22 | ~9:46 | – |
| MID-ROLL 4 | „So pick your side.“ | 1.728 | 63 % | 11:55 | ~12:19 | 3:52 |
| [LÖSUNG] | vor „Neither man put a dollar on your job, though.“ | 1.841 | 67 % | 12:41 | ~13:05 | – |
| MID-ROLL 5 | „You won't be the only one checking, either.“ | 2.310 | 84 % | 15:55 | ~16:19 | 4:00 |
| Abo 2 + Kurs 2 | nach „You won't need a jury to know what you did with your one.“ | 2.740 | 99 % | 18:53 | ~19:23 | – |
| Ende | | 2.763 | | 19:03 | ~19:33, dazu 15 s Schlussbild | letzter MID-ROLL 3:13 vor Ende |

Kein `[MID-ROLL]` im Hook, in einem Clip oder im Abo-Aufruf. Kein Kurs-Satz direkt vor oder nach einer `[MID-ROLL]`-Stelle. Nach `[LÖSUNG]` folgen noch 33 % der Wörter (Regel: mindestens ⅓).

## Abgleich mit REGELN.md

| # | Regel | Ergebnis |
|---|---|---|
| 1 | §3.8 Abo zweimal, mit Mission, als Frage, neu formuliert, nicht im Hook, das erste bei 40–60 % nach einer Auflösung | ✓ 49 % und Schlussbild |
| 2 | §3.8 Kurs-Satz zweimal im festen Wortlaut, je direkt nach einem Abo, nie neben `[MID-ROLL]` | ✓ |
| 3 | §3.9 und §3.4b: 5 `[MID-ROLL]` bei 19 Min, frühestens 2:00, Abstand 2,5–4 min, letzter ≥ 75 s vor Ende, jeweils hinter einer Frage oder einem Cliffhanger | ✓ (Abstand 4→5 ≈ 4:00, Grenze) |
| 4 | §3.4a `[LÖSUNG]` spätestens bei 65 %, danach mindestens ⅓ | ✗ 67 % (⅓ danach ✓) → Notiz 1 |
| 5 | §5.4 „artificial intelligence“ ausgeschrieben, keine Flüster-Tags | ✓ 5× ersetzt, 0 Kürzel, keine Tags |
| 6 | §4 und §8.15 Suchbegriff in den ersten ~30 s, danach 2–3× | ✓ (Notiz 4) |
| 7 | §5.2 Bann-Liste und Fahrplan-Sätze | ✓ 0 Treffer („nobody“ 9×, nur in erlaubten Formen) |
| 8 | §1.6 keine Ich-Sätze (Ausnahme Kurs-Satz) | ✓ |
| 9 | §15.4 HART 0:30–1:00 | ✓ 0 (v4 hatte 2) |
| 10 | §16 Abwechslung: `ueberschneidung.py` ohne HART, Abo neu formuliert | ✓ höchstens 0,1 %, kein gleicher Satzanfang in der Vorgabe-Liste |
| 11 | §5.5 Länge 15–25 Min (Ziel 2.600–3.200 Wörter) | ✓ 2.763 Wörter ≈ 19,1 Min |
| 12 | §7 5–10 Clips, mindestens 45 s eigener Film zwischen zwei Clips | ✗ 5 Clips, aber C5→C2 ≈ 17 s → Notiz 2 |
| 13 | §4 Minute 1: erste Worte = Titelversprechen, höchstens eine Zahl, kein Zitat-Wechsel vor 0:30 | ~ Hinweis, belassen (Bindung geht vor) → Notiz 3 |

## Ausgabe `python3 tools/regel_check.py films/111-2027/skript/skript-v3.md`

```
===== films/111-2027/skript/skript-v3.md  (2763 Wörter ≈ 19.1 Min)
  MINUTE 1  Jahreszahlen (Rückblick?): ['Twenty twenty', 'twenty twenty', 'twenty twenty']
  MINUTE 1  17 Zahl-Wörter (Regel: höchstens eine Zahl): ['one', 'Twenty', 'twenty', 'seven', 'ten', 'Ten', 'one', 'twenty', 'twenty', 'seven', 'ten', 'Two']
  ICH-SATZ?  I will share my knowledge soon.
  ICH-SATZ?  I will share my knowledge soon.
  LÖSUNG  Lösungsteil beginnt bei 67% (Regel: spätestens 65 %, REGELN §3.4a)
  KRITIKER 0:30–1:00  Ist das Versprechen des Titels bis 0:45 hörbar eingelöst (erstes echtes Ergebnis)? ja/nein
  → 5 Hinweis(e), 0 HART
exit 1
```

Die 5 Hinweise: 2× der erlaubte Kurs-Satz (§1.6), 2× Minute 1 (Notiz 3; „Jahreszahlen“ ist das kommende Jahr 2027, also keine Rückblende), 1× LÖSUNG (Notiz 1). Vorher (v4): 8 Hinweise, 2 HART („says“ 2× im Fenster 0:30–1:00), kein Abo, kein Kurs, keine Marken, erstes „AI“ als Kürzel.

## Ausgabe `python3 tools/ueberschneidung.py` (Vorgabe: 3 Maßstab-Skripte und #113, #105, #103, #102, #98)

```
ok     0.0 %  films/22-the-singularity-was-predicted-for-this-friday/skript/vo-v5.txt
ok     0.0 %  films/20-the-first-generation-that-wont-grow-old/skript/vo-v4.txt
ok     0.1 %  films/25-ai-is-taking-jobs-in-this-order/skript/vo-v4.txt
      gemeinsam: a machine can now do
      gemeinsam: at the end of the
      gemeinsam: it goes wrong so the
      gemeinsam: when it goes wrong so
ok     0.0 %  films/113-the-biggest-ai-boom-has-barely-begun/skript/skript-v2.md
      gemeinsam: right about half the time
ok     0.0 %  films/105-hinton-ai-will-break-the-banks/skript/vo-v3.txt
      gemeinsam: with your name on it
ok     0.0 %  films/103-anthropic-superhuman-ai-by-2028/skript/vo-v2.txt
      gemeinsam: the end of twenty twenty
ok     0.0 %  films/102-the-earth-in-2050/skript/vo-v3.txt
      gemeinsam: a single data center there
ok     0.0 %  films/98-your-health-in-2050/skript/vo-v3.txt
exit 0
```

Zusätzlich geprüft, nicht Teil der Vorgabe (zuletzt erschienen oder produziert: #115, #89, #110, #82, #81):

```
ok     0.0 %  films/115-ai-discoveries/skript/vo-v4.txt
ok     0.1 %  films/89-power-in-2050/skript/vo-v6.txt
      gemeinsam: a machine that can do
      gemeinsam: machine that can do your
ok     0.0 %  films/110-ai-breakthroughs-2026/skript/skript-v2.md
HART   0.1 %  films/82-ai-was-built-on-your-work/skript/vo-v4.txt
      gleicher Satzanfang: and one of them has a
      gemeinsam: and one of them has
      gemeinsam: one of them has a
ok     0.0 %  films/81-the-ai-job-apocalypse-has-quietly-begun/skript/vo-v3.txt
exit 2
```

Der HART-Fund gegen #82 ist der allgemeine Satzanfang „And one of them has a …“ (#82: „… has a big stake in the answer“, #111: „… has a chair with your name on it“). Er liegt außerhalb der Vorgabe-Liste und ist keine erkennbare Wiederholung. Nicht geändert, der Texter kann ihn bei Bedarf variieren. Der Standardlauf ohne Vergleichsliste (#101, #102, #103, #105, #115) zeigt ebenfalls 0 HART.

## Offene Notizen an den Texter

1. **Lösungsteil bei 67 % statt ≤ 65 % (§3.4a).** Die echte erste Zeile des Lösungsteils ist „Neither man put a dollar on your job, though.“ Eine frühere Marke, etwa bei „So the day that matters most for you …“ (48 %), würde die ganze Wette-Station zum Lösungsteil zählen. Deshalb nicht gemacht. Ohne Umbau durch den Prüfer geht es nicht. Möglichkeiten für den Texter, eine reicht: (a) etwa 70 Wörter echte Lösungs-Substanz nach „You won't be the only one checking, either.“ ergänzen (erst nach MID-ROLL 5, sonst wird der Abstand 4→5 länger als 4 min), (b) die Wette-Station (Marcus bis „So pick your side.“) um etwa 130 Wörter straffen, (c) den Block „Neither man put a dollar … Ask to be in it.“ vor das Urteil „So pick your side.“ ziehen.
2. **Clip-Abstand (§7, `clip-schritt.md`):** Zwischen C5 (Kokotajlo) und C2 (Imas) liegen nur etwa 17 s eigener Film (Regel ≥ 45 s). Laut `faktenzettel-v3.md` sind C2, C3 und C6 „ungeprüft → Karte“. Werden alle drei Zitatkarten, bleiben nur 2 echte Clips (§7: 5–10). Das klärt der Clip-Schritt.
3. **Minute 1 (§4), bewusst belassen:** Die ersten Worte „Get some sleep over Christmas.“ sind keine Titelworte (das Titelversprechen kommt bei 0:13). Dazu mehrere Zahlwörter (ten 3×, twenty twenty-seven 3×, „Two men“) und eine Zuschreibung vor 0:30 („He said it on the news“). Der Hook ist vom Kritiker abgenommen, Bindung geht vor. Geändert wurde nur der HART-Fund „says“. Kritiker-Frage aus dem Tool: Das Titelversprechen ist bei 0:13 hörbar, das erste Ergebnis (Programmier-Wettbewerbe) kommt bei 1:07.
4. **Suchbegriff „ai 2027“:** Wegen §5.4 kann er nicht als „AI 2027“ gesprochen werden. Er fällt als „artificial intelligence“ (0:08) und „Twenty twenty-seven“ (0:13), als zusammenhängende Phrase bei 4:53 („what artificial intelligence will do to jobs in twenty twenty-seven“), dazu dreimal „artificial intelligence“ (4:35, 11:16, 16:09). Der verwandte Begriff „ai predictions 2027“ klingt mit „prediction“ (11:24) an. Ob in den ersten 30 s eine zusammenhängende Phrase gewünscht ist, entscheidet der Texter.
5. **§16 inhaltlich, für den Kritiker:** Die METR-Linie (Aufgabenlänge verdoppelt sich etwa alle dreieinhalb Monate) war ein zentraler Fakt in #113. Dort steht auch Erfahrung als Schutz („That's what twenty years in a trade buy you“), ähnlich wie hier „That takes a person who knows the job …“. „a single data center there“ steht ähnlich in #102 (Louisiana). Wichtig, falls #113 vor #111 erscheint.
6. **Bau:** MID-ROLL 4→5 liegt bei etwa 4:00, an der Obergrenze. Nach der Stimme mit `tools/midroll_punkte.py` gegenprüfen. Nach MID-ROLL 3 beginnt direkt Clip C5, deshalb muss die Namenskarte schon am Clip-Anfang stehen.

## v4 (nach Freigabe) – 23.12.2026

Eingang: `skript-v3.md`, von Jakob freigegeben („Happy with script“, Feedbackraum, 23.12.). Ausgang: `skript-v4.md`. Regel bei Freigabe: nur das Benannte ändern (Skill, „Überarbeitung nach Jakobs Feedback“). Bearbeitet sind genau Notiz 1 (Lösungsteil), Notiz 2 (Clip-Abstand C5→C2) und die Clip-Marken für die ungeprüften Clips. Nichts umformuliert und nichts ergänzt, nur gestrichen und Marken gesetzt: 8 Streichungen in der Wette-Station (7 ganze Sätze oder Absätze, 1 Nebensatz), eine versetzte Marke, drei umbenannte Marken.

**Zeile für Stopp 3 (v4):** Regel-Check: 11/13, offen: §7 nur 2 echte Clips, bis C2, C3 und C6 am Video geprüft sind (Clip-Schritt), §4 Minute 1 nur Hinweis (belassen). `regel_check.py`: 0 HART, 5 Hinweise. `ueberschneidung.py`: 0 HART, höchstens 0,2 %.

### Diff-Überblick

Zeit = Stelle in v3 bei 145 Wörtern pro Minute.

| # | Stelle | alt (v3) | neu (v4) | Grund |
|---|---|---|---|---|
| 1 | 1:25 | `[CLIP C3]` | `[ZITATKARTE C3]` | Punkt 3: Lawrence ungeprüft (Zitat nur aus der Videobeschreibung, Stelle im Video offen) |
| 2 | 8:30 → 9:07 | `[CLIP C2]` zwischen „… faster than any technology before it.“ und „They have a reason.“ | `[ZITATKARTE C2]` zwischen „… nobody wants to be the last company still running a pilot.“ und „That yes gets decided in a room.“ | Punkt 2: Abstand C5→C2 jetzt 129 Wörter ≈ 53 s statt 40 Wörter ≈ 17 s, ohne neuen Satz. Punkt 3: Imas ungeprüft |
| 3 | 9:53 | „Gary Marcus is a professor emeritus at New York University, and the skeptic in this story. Two Decembers ago, he made his doubt checkable.“ | „Gary Marcus is a professor emeritus at New York University, and the skeptic in this story.“ | Punkt 1, −8 Wörter; „set in advance, so nobody can move the goalposts later“ trägt das Nachprüfbare |
| 4 | 10:07 | „Watch a brand-new movie and actually understand it. Who lied to whom, and why the ending lands.“ | „Watch a brand-new movie and actually understand it.“ | Punkt 1, −9 |
| 5 | 10:14 | „Write a legal brief without inventing a single court case. The kind of document a lawyer bills you for by the hour.“ | „Write a legal brief without inventing a single court case.“ | Punkt 1, −12 |
| 6 | 11:02 | „Ten times as much, riding on the machines.“ | – | Punkt 1, −8; 2.000 gegen 20.000 steht im Satz davor |
| 7 | 11:14 | „Next to the money flowing into artificial intelligence, it's pocket change. But that money comes with no deadline. This bet has one.“ | – | Punkt 1, −22; „A prediction without a date can never lose. This one can.“ trägt den Gedanken allein |
| 8 | 11:33 | „Midnight is only the deadline, though. The verdict comes later, from a jury, and that may take months.“ | „Midnight is only the deadline, though. The verdict comes later, from a jury.“ | Punkt 1, −5; die Monate stehen im Schluss („A jury may need months …“) |
| 9 | 11:55 | „On one side, a line that grows tenfold a year. Contests where the machines already beat almost everyone. And the game task, the kid on Christmas morning. The patient forecaster already expects something very close to it before the deadline.“ | – | Punkt 1, −40; Rückblick auf Belege von kurz vorher (Kritik r3, Frage 5) |
| 10 | 12:11 | „On the other side, eight is a high bar. One of the eight has to come from the three hardest. And a jury of people has to be convinced.“ | – | Punkt 1, −29; wie 9 |
| 11 | 16:33 | `[CLIP C6]` | `[ZITATKARTE C6]` | Punkt 3: Altman ungeprüft (Podcast-Transkript, Video-Zeitmarke ca. 8:54 offen) |

Unverändert: C1 und C5 bleiben `[CLIP]`, alle Pflichtsätze, alle fünf `[MID-ROLL]` hinter denselben Sätzen, `[LÖSUNG]` vor demselben Satz („Neither man put a dollar on your job, though.“). Nach MID-ROLL 4 („So pick your side.“) folgt jetzt direkt „If the machines get their eight, Clark's ten was no sales pitch. …“.

### Wirkung

- **Länge:** 2.763 → 2.630 Wörter (−133) ≈ 18,1 Min bei 145 Wpm (17,5 Min bei 150 Wpm), mit 5 Slots à ~6 s etwa 18:38, dazu 15 s Schlussbild. §5.5 ✓.
- **`[LÖSUNG]`:** 66,6 % → **64,9 %** der Wörter (Maß von `regel_check.py`). Nach Zeit inklusive Slots 12:10 von 18:38 = 65,3 %, von 18:53 mit Schlussbild = 64,5 %. Danach folgen 35,1 % der Wörter (Regel: mindestens ⅓).
- **Clip-Abstände** (eigener Sprechtext zwischen zwei Slots, 145 Wpm): C3→C1 229 Wörter ≈ 1:34, C1→C5 758 ≈ 5:13, **C5→C2 129 ≈ 53 s** (bei 150 Wpm 52 s; vorher 17 s), C2→C6 946 ≈ 6:31. Alle ≥ 45 s, auch wenn C2, C3 und C6 wieder echte Clips werden. Echte Clips bis dahin nur C1 und C5.
- **MID-ROLL-Abstände:** 2:59 · 2:40 · 3:26 · 3:32 (vorher 3:52 und 4:00, damit liegt 4→5 nicht mehr an der Obergrenze), letzter 3:13 vor Ende. 5 Marken bei 18 Min ✓.
- **Abo 1 + Kurs 1** bei 52 % (vorher 49 %) ✓.
- **Suchbegriff:** Mit #7 entfällt ein „artificial intelligence“ (11:16). Es bleiben 0:08 mit „Twenty twenty-seven“ bei 0:13, die Phrase bei 4:53, dazu 4:35 und 15:14 ✓.

### Lage der Marken v4

145 Wpm, „inkl. Slots“ mit ~6 s je Clip oder Karte.

| Marke | Wort | Anteil | Zeit | inkl. Slots | Abstand |
|---|---|---|---|---|---|
| `[ZITATKARTE C3]` | 207 | 8 % | 1:25 | 1:25 | – |
| MID-ROLL 1 | 387 | 15 % | 2:40 | 2:46 | – |
| `[CLIP C1]` | 436 | 17 % | 3:00 | 3:06 | C3→C1 1:34 |
| MID-ROLL 2 | 806 | 31 % | 5:33 | 5:45 | 2:59 |
| MID-ROLL 3, danach `[CLIP C5]` | 1.194 | 45 % | 8:14 | 8:26 | 2:40 · C1→C5 5:13 |
| `[ZITATKARTE C2]` | 1.323 | 50 % | 9:07 | 9:25 | C5→C2 0:53 |
| Abo 1 + Kurs 1 | 1.360 | 52 % | 9:22 | 9:46 | – |
| MID-ROLL 4 | 1.664 | 63 % | 11:28 | 11:52 | 3:26 |
| `[LÖSUNG]` | 1.708 | 64,9 % | 11:46 | 12:10 | – |
| MID-ROLL 5 | 2.177 | 83 % | 15:00 | 15:24 | 3:32 |
| `[ZITATKARTE C6]` | 2.269 | 86 % | 15:38 | 16:02 | C2→C6 6:31 |
| Abo 2 + Kurs 2 | 2.607 | 99 % | 17:58 | 18:28 | – |
| Ende | 2.630 | | 18:08 | 18:38, dazu 15 s Schlussbild | letzter MID-ROLL 3:13 vor Ende |

### Bau-Hinweis Clips (Punkt 3)

- C2 (Imas), C3 (Lawrence) und C6 (Altman) sind am Video nicht geprüft (`faktenzettel-v3.md` §3: „ungeprüft → Karte“; C2 und C6 stammen aus automatischen Podcast-Transkripten, C3 aus der offiziellen Videobeschreibung). Im Skript stehen sie deshalb als `[ZITATKARTE C2]`, `[ZITATKARTE C3]` und `[ZITATKARTE C6]`, solange sie nicht am Video geprüft sind (Wortlaut, Sekunde, Kontext ±30 s nach `clip-schritt.md`). Danach an derselben Stelle wieder `[CLIP Cn]` setzen. C1 (Erdil, Sekunde noch offen) und C5 (Kokotajlo) bleiben `[CLIP]`.
- Die Karte zeigt den Wortlaut aus `faktenzettel-v3.md` §3 mit Name und Rolle. Der Sprecher liest sie nicht vor, der Sprechtext bleibt wie freigegeben. Würden die Karten vorgelesen (C2 und C3 vor `[LÖSUNG]`, C6 danach), läge `[LÖSUNG]` bei 65,0 % und müsste neu geprüft werden.
- C2 steht jetzt hinter „… still running a pilot.“, sein Einordnungssatz („Some researchers expect this wave to spread faster than any technology before it.“) also etwa 37 s davor. Name und Rolle (Alex Imas, Google DeepMind) deshalb gleich zu Beginn von Karte oder Clip einblenden.
- Bis zur Prüfung hat der Film nur 2 echte Clips (§7: 5–10). `regel_check.py` meldet das als „CLIPS 2“. Werden C2, C3 und C6 bestätigt, sind es wieder 5. Das klärt der Clip-Schritt. Laut Faktenzettel geprüft, aber nicht im Skript: C4 (Erdil, Roboter).

### Ausgabe `python3 tools/regel_check.py films/111-2027/skript/skript-v4.md`

```
===== films/111-2027/skript/skript-v4.md  (2630 Wörter ≈ 18.1 Min)
  MINUTE 1  Jahreszahlen (Rückblick?): ['Twenty twenty', 'twenty twenty', 'twenty twenty']
  MINUTE 1  17 Zahl-Wörter (Regel: höchstens eine Zahl): ['one', 'Twenty', 'twenty', 'seven', 'ten', 'Ten', 'one', 'twenty', 'twenty', 'seven', 'ten', 'Two']
  ICH-SATZ?  I will share my knowledge soon.
  ICH-SATZ?  I will share my knowledge soon.
  CLIPS  2 (Regel: 5–10, REGELN §7)
  KRITIKER 0:30–1:00  Ist das Versprechen des Titels bis 0:45 hörbar eingelöst (erstes echtes Ergebnis)? ja/nein
  → 5 Hinweis(e), 0 HART
exit 1
```

Die 5 Hinweise: 2× der erlaubte Kurs-Satz (§1.6), 2× Minute 1 (Notiz 3, belassen), 1× „CLIPS 2“ (neu, Folge von Punkt 3, Clip-Schritt). Der Hinweis LÖSUNG aus v3 ist weg. 0 HART.

### Ausgabe `python3 tools/ueberschneidung.py films/111-2027/skript/skript-v4.md` (Vorgabe: 3 Maßstab-Skripte und #113, #105, #103, #102, #98)

```
ok     0.0 %  films/22-the-singularity-was-predicted-for-this-friday/skript/vo-v5.txt
ok     0.0 %  films/20-the-first-generation-that-wont-grow-old/skript/vo-v4.txt
ok     0.2 %  films/25-ai-is-taking-jobs-in-this-order/skript/vo-v4.txt
      gemeinsam: a machine can now do
      gemeinsam: at the end of the
      gemeinsam: it goes wrong so the
      gemeinsam: when it goes wrong so
ok     0.0 %  films/113-the-biggest-ai-boom-has-barely-begun/skript/skript-v2.md
      gemeinsam: right about half the time
ok     0.0 %  films/105-hinton-ai-will-break-the-banks/skript/vo-v3.txt
      gemeinsam: with your name on it
ok     0.0 %  films/103-anthropic-superhuman-ai-by-2028/skript/vo-v2.txt
      gemeinsam: the end of twenty twenty
ok     0.0 %  films/102-the-earth-in-2050/skript/vo-v3.txt
      gemeinsam: a single data center there
ok     0.0 %  films/98-your-health-in-2050/skript/vo-v3.txt
exit 0
```

Zusätzlich wie in v3 (nicht Teil der Vorgabe: #115, #89, #110, #82, #81):

```
ok     0.0 %  films/115-ai-discoveries/skript/vo-v4.txt
ok     0.1 %  films/89-power-in-2050/skript/vo-v6.txt
      gemeinsam: a machine that can do
      gemeinsam: machine that can do your
ok     0.0 %  films/110-ai-breakthroughs-2026/skript/skript-v2.md
HART   0.1 %  films/82-ai-was-built-on-your-work/skript/vo-v4.txt
      gleicher Satzanfang: and one of them has a
      gemeinsam: and one of them has
      gemeinsam: one of them has a
ok     0.0 %  films/81-the-ai-job-apocalypse-has-quietly-begun/skript/vo-v3.txt
exit 2
```

Der HART-Fund gegen #82 ist derselbe wie in v3 (allgemeiner Satzanfang „And one of them has a …“, außerhalb der Vorgabe-Liste). Nicht geändert, weil die Stelle nicht benannt war.

Standardlauf ohne Vergleichsliste (Maßstab-Skripte und #101, #102, #103, #105, #115):

```
ok     0.0 %  films/22-the-singularity-was-predicted-for-this-friday/skript/vo-v5.txt
ok     0.0 %  films/20-the-first-generation-that-wont-grow-old/skript/vo-v4.txt
ok     0.2 %  films/25-ai-is-taking-jobs-in-this-order/skript/vo-v4.txt
      gemeinsam: a machine can now do
      gemeinsam: at the end of the
      gemeinsam: it goes wrong so the
      gemeinsam: when it goes wrong so
ok     0.0 %  films/101-spirituality-in-2050/skript/vo-v2.txt
ok     0.0 %  films/102-the-earth-in-2050/skript/vo-v3.txt
      gemeinsam: a single data center there
ok     0.0 %  films/103-anthropic-superhuman-ai-by-2028/skript/vo-v2.txt
      gemeinsam: the end of twenty twenty
ok     0.0 %  films/105-hinton-ai-will-break-the-banks/skript/vo-v3.txt
      gemeinsam: with your name on it
ok     0.0 %  films/115-ai-discoveries/skript/vo-v4.txt
exit 0
```

### Stand der offenen Notizen

1. Lösungsteil: erledigt (64,9 %).
2. Clip-Abstand: erledigt (C5→C2 ≈ 53 s). Die Clip-Zahl bleibt offen bis zur Prüfung von C2, C3 und C6 (Bau-Hinweis oben).
3. Minute 1: unverändert belassen.
4. Suchbegriff: ein „artificial intelligence“ weniger (11:16), sonst unverändert.
5. §16 inhaltlich: unverändert.
6. Bau: MID-ROLL 4→5 liegt jetzt bei etwa 3:32. Nach der Stimme trotzdem mit `tools/midroll_punkte.py` gegenprüfen. Die Namenskarte für C5 muss weiter am Clip-Anfang stehen.
