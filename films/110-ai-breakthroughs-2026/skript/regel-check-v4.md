# #110 The 30 Biggest AI Breakthroughs of 2026 – Regel-Check v4 (24.12.2026, Regel-Prüfer)

Regel-Check: 58/62 · Abweichungen: §2.5c Diagnose-Stationen (Hook, Nr. 24, 11, 10, 1) · §3.9 Abstand der Werbepausen (2:29 und 2:14 statt mindestens 2:30) · §4 Hauptfrage erst bei 0:51 · §5.1 Zahlendichte (etwa 3 statt 1 pro Minute)

Skill good-takeoff-skript, Schritt 7, Modell claude-opus-5-6. Eingabe: `v4-durchgaenge/vo-v11a.txt` (Zuschauer-Kritik 4: Bindung 8,3 · Staunen 8,8 · Neuheit 9, danach Kritik und Faktencheck eingearbeitet). Ausgabe: `skript-v4.md` (Skript mit Marken), `vo-v4.txt` (reiner Sprechtext, nur die sieben `[CLIP Cn]`-Zeilen). Kein Wort des Films ist geändert. Eingesetzt sind nur zwei Abo-Aufrufe, zweimal der Kurs-Satz und die Marken.

Alle Zeiten: 2,42 Wörter pro Sekunde, 0,45 s je Absatz, Clips mit 1,2 s Luft.

## 1. tools/regel_check.py

| Lauf | Wörter | Ergebnis |
|---|---|---|
| vorher: `vo-v11a.txt` | 3.148 (≈ 21,7 min) | 5 Hinweise, 0 HART: ABO 0× · KURS 0× · LÖSUNG fehlt · MID-ROLL 0 statt 6 · MINUTE 1 „4 Zahl-Wörter“ |
| nachher: Prüfkopie aus `skript-v4.md` | 3.257 (≈ 22,5 min) | **3 Hinweise, 0 HART:** 2× ICH-SATZ „I will share my knowledge soon.“ (Pflicht-Kurssatz, bewusste Ausnahme laut §3.8) · MINUTE 1 „4 Zahl-Wörter“. Echte Zahl ist dort nur „thirty“ aus dem Titel. Die anderen drei sind „one of the year's“, „files like this one“ und „for one“. |
| nachher: `vo-v4.txt` | 3.257 | 5 Hinweise, 0 HART. Zusätzlich gemeldet: LÖSUNG fehlt, MID-ROLL 0. Das ist so gewollt, weil die Marken im Sprechtext entfernt sind. |

Kritiker-Frage 0:30–1:00 (erstes echtes Ergebnis vor 0:45): **ja**, bei 0:43 („and it saw what you still can't see“).

Aufruf Prüfkopie: `grep -v -E '^(#|>|---)' skript-v4.md > /tmp/pruefkopie.txt && python3 tools/regel_check.py /tmp/pruefkopie.txt`

## 2. tools/ueberschneidung.py

`vo-v4.txt` gegen die drei Maßstab-Skripte, die letzten fünf Filme sowie #118 und #126, Exit 0:

| Vergleich | Anteil gemeinsamer 5-Wort-Folgen | gleicher Satzanfang | Urteil |
|---|---|---|---|
| #22 vo-v5 (Maßstab) | 0,0 % | nein | ok |
| #20 vo-v4 (Maßstab) | 0,0 % (eine Folge: „for a hundred and sixty“) | nein | ok |
| #25 vo-v4 (Maßstab) | 0,0 % | nein | ok |
| #113 skript-v2 (keine vo-Datei vorhanden, Sprechtext ohne Bildangaben) | 0,0 % (eine Folge: „a year and a half“) | nein | ok |
| #89 vo-v6 | 0,0 % | nein | ok |
| #115 vo-v4 | 0,0 % | nein | ok |
| #98 vo-v3 | 0,0 % | nein | ok |
| #105 vo-v3 | 0,0 % | nein | ok |
| #118 vo-v3 | 0,0 % | nein | ok |
| #126 vo-v5 | 0,1 % („had been there the whole time“) | nein | ok |

**Kein HART.** Zusätzlich zur Information gegen alle 94 Sprechtexte der anderen Filme geprüft: höchstens 0,1 %, kein gleicher Satzanfang. #116 und #117 sind ebenfalls sauber.

Die eigene V3 vergleicht das Werkzeug nicht. Von Hand gemessen: 1,6 % gemeinsame 5-Wort-Folgen. Nach der Zählweise der Modell-Sperre stecken in 1,4 % der Textstücke V3-Reste, erlaubt sind 15 %. Wortgleiche Sätze sind nur der Kurs-Satz, der Kernsatz und „It holds.“ (Nr. 7, steht so in v11a).

## 3. Eingesetzte Sätze (Pflichtteile)

| Stelle | Zeit · Anteil | Wortlaut (eingefügt) | Regel |
|---|---|---|---|
| Abo 1 + Kurs, direkt nach der Auflösung von Nr. 11 („She hadn't done anything wrong.“), vor Brücke 2 | 12:49–13:16 · „Subscribe“ bei 55,4 % der Wörter | „A lot of people never get that call. They're the reason this channel follows breakthroughs in artificial intelligence, and the reason superintelligence has to work out for everybody. Should we tell you when the next call comes? Subscribe, and we will.“ (41 Wörter), dann „Want to learn how films like this are made? I will share my knowledge soon. The waitlist is in the pinned comment.“ (22 Wörter) | §3.8 Abo mit Mission und Frage, Kurs-Satz in der Mitte, §3.2a bei 40–60 %, §4 Suchbegriff |
| Abo 2 + Kurs, über dem Schlussbild, nach „She'll say it's early.“ | 23:34–23:54 · „subscribe“ bei 99,1 % der Wörter | „With superintelligence, it's still early, too. There's time to get it right for everybody. Would you subscribe, and stay with us until we do?“ (24 Wörter), dann derselbe Kurs-Satz (22 Wörter) | §3.8 zweiter Abo-Aufruf mit Mission und Frage, Kurs-Satz am Schluss |

Zusammen 109 Wörter, erlaubt sind 110.

- **Warum nach Kyra:** Der Anruf ist die Auflösung, und „that call“ erzählt die Szene weiter. Das Gerüst V4 sieht den Aufruf genau hier vor („Aufruf + Vorschau“). Die schwächste Strecke laut Kritik 4 (7:37 bis 11:00) liegt davor und bekommt keine zusätzliche Bremse.
- **Warum „early“:** Der zweite Aufruf nimmt das letzte Wort des Films auf und macht daraus die Mission.
- **Frisch formuliert:** Die letzten fünf Filme sagen alle „This channel exists … Want that too? Then subscribe.“ Davon kommt hier nichts vor. Mit V3 teilen die beiden Aufrufe keine einzige 4-Wort-Folge.

## 4. Änderungen am Film-Text

Kein Wort geändert, keine Fakten berührt. Nur an drei Stellen steht jetzt ein Absatzwechsel, damit die Stimme vor der Werbepause Luft holt:

| Stelle · Zeit | Absatzwechsel zwischen | Grund |
|---|---|---|
| Nr. 26 · 3:21 | „… and no one knew why.“ und „So two programs played each other on it …“ | Werbepause 1 |
| Nr. 16 · 8:48 | „Would you hold out your arm for number sixteen?“ und „SARS and COVID came from the same family …“ | Werbepause 3 |
| Nr. 12 · 11:02 | „Would you still let a machine into an operating room?“ und „For number twelve, Rhys Hibbert did.“ | Werbepause 4 |

## 5. Marken in skript-v4.md

| Marke | Zeit | Anteil der Laufzeit | steht hinter |
|---|---|---|---|
| [MID-ROLL] 1 | 3:21 | 14,0 % | „Somebody scratched lines into it in Roman times, and no one knew why.“ (offenes Rätsel) |
| [MID-ROLL] 2 | 6:19 | 26,5 % | „Could a machine make something new, too?“ (Frage, Ende der ersten Station) |
| [MID-ROLL] 3 | 8:48 | 36,8 % | „Would you hold out your arm for number sixteen?“ (Frage) |
| [MID-ROLL] 4 | 11:02 | 46,2 % | „Would you still let a machine into an operating room?“ (Frage) |
| ABO 1 + KURS | 12:49–13:16 | 53,7 % | Auflösung Nr. 11 |
| [MID-ROLL] 5 | 13:37 | 57,0 % | „How many answers are lying in files like that …?“ und die Vorschau auf das Buch, das Rätsel und den Scan (Frage mit Cliffhanger in die Top Ten) |
| [LÖSUNG] | 13:37 | 57,0 % (57,7 % der Wörter) | erste Zeile von Nr. 10, dem zweiten Paar Augen im Alltag. Danach folgen 42,3 % der Wörter, bis zur Frage an den eigenen Arzt. |
| [MID-ROLL] 6 | 17:35 | 73,6 % | „The last three were just as close.“ (Cliffhanger in die letzten drei) |
| Kernsatz | 22:58 | 96,1 % | wörtlich, einmal |
| SCHLUSSBILD · ABO 2 + KURS | 23:34–23:54 | 98,6 % | „She'll say it's early.“ Schlussbild mindestens 20 s halten |

**Abstände der Werbepausen:** 2:58 · 2:29 · 2:14 · 2:35 · 3:58. Von der letzten bis zum Schlussbild sind es 5:59, die letzten drei Plätze laufen also ohne Werbung.

**Clips:** C1 2:03 · C4 9:41 · C2 12:08 · C5 15:27 · C6 17:10 · C7 19:24 · C8 21:20.

**Nummern (Ansage):** 30 1:19 · 29 1:44 · 28 2:32 · 27 2:57 · 26 3:11 · 25 3:37 · 24 3:58 · 23 4:20 · 22 4:47 · 21 5:10 · 20 6:19 · 19 6:57 · 18 7:38 · 17 8:02 · 16 8:47 · 15 9:05 · 14 9:27 · 13 10:06 · 12 11:03 · 11 11:37 · 10 13:37 · 9 14:02 · 8 14:39 · 7 15:05 · 6 15:48 · 5 16:09 · 4 16:51 · 3 17:35 · 2 18:11 · 1 19:49. Alle dreißig, absteigend, ohne Lücke, jede genau einmal.

## 6. Regeltabelle

| # | Regel | Soll | Ist | |
|---|---|---|---|---|
| 1 | §3.8 Abo-Anzahl | „subscribe“ genau 2× | 2× (13:05 und 23:40) | ✓ |
| 2 | §3.8/§3.2a Lage Abo 1 | bei 40–60 %, direkt nach einer Auflösung | 55,4 % der Wörter (54,7 % der Zeit), nach der Auflösung von Nr. 11 | ✓ |
| 3 | §3.8 Lage Abo 2 | über dem Schlussbild, nach dem Kernsatz | ab 23:34, nach „She'll say it's early.“, Kernsatz bei 22:58 | ✓ |
| 4 | §3.8 Mission | in beiden Aufrufen | „superintelligence has to work out for everybody“ / „There's time to get it right for everybody“ | ✓ |
| 5 | §3.8 Frage | beide als Frage | „Should we tell you when the next call comes?“ / „Would you subscribe, and stay with us until we do?“ | ✓ |
| 6 | §3.8/§16.4 neu formuliert | nicht wie V3, nicht wie die letzten fünf Filme | 0 gemeinsame 5-Wort-Folgen mit den letzten fünf Filmen, 0 gemeinsame 4-Wort-Folgen mit V3 | ✓ |
| 7 | §3.8 nicht im Hook | kein Abo und kein Kurs-Satz in Minute 1 | erst ab 12:49 | ✓ |
| 8 | §3.8 Kurs-Satz, Wortlaut | genau der Pflichtwortlaut, 2× | 2× wortgleich, „pinned comment“ 2× | ✓ |
| 9 | §3.8 Kurs-Satz, Lage | direkt nach jedem Abo-Aufruf | 13:07 und 23:44 | ✓ |
| 10 | §3.8 Kurs-Satz und Werbung | nie direkt vor oder nach [MID-ROLL] | 2:04 nach Marke 4, danach 21 s Film (49 Wörter) bis Marke 5 | ✓ |
| 11 | Auftrag: Umfang | beide Blöcke höchstens 110 Wörter | 109 | ✓ |
| 12 | §3.9 Anzahl Werbepausen | über 21 Minuten: 6 | 6 | ✓ |
| 13 | §3.9 erste Werbepause | frühestens 2:00 | 3:21 | ✓ |
| 14 | §3.9 Abstand | 2,5–4 min | 2:58 · 2:29 · 2:14 · 2:35 · 3:58 | ✗ |
| 15 | §3.9 letzte Werbepause | mindestens 75 s vor dem Abspann | 5:59 davor | ✓ |
| 16 | §3.9/§3.4b Haken | echte offene Frage oder Cliffhanger, schon im Text | 4× Frage, 1× offenes Rätsel, 1× Cliffhanger, kein Satz dafür ergänzt | ✓ |
| 17 | §3.9 verbotene Stellen | nicht im Clip, nicht im Abo, nicht mitten in einer Aufzählung | keine. Am nächsten an einem Clip steht Marke 6, 20 s nach dem Ende von C6. | ✓ |
| 18 | §3.4a [LÖSUNG] | spätestens 65 %, lieber 55–65 % | 57,7 % der Wörter | ✓ |
| 19 | §3.4a Rest | mindestens ⅓ der Wörter danach | 42,3 % | ✓ |
| 20 | §5.5 Länge | 15–25 min (2.200–3.600 Wörter) | 3.257 Wörter, 23:54 mit Clips | ✓ |
| 21 | §5.4 Ausschreiben | kein AI, AGI, ASI im Sprechtext | 0 Kürzel, „artificial intelligence“ 4×, „superintelligence“ 2× | ✓ |
| 22 | §5.4 kein Flüstern | keine [softly]/[whispers]/[quietly]/[hushed] | 0 | ✓ |
| 23 | §5.4b Wiederholung | keine Wendung ab 4 Wörtern 3× | 0 | ✓ |
| 24 | §5.2 Bann-Liste | keine Formel | 0 Treffer. 15 Sätze mit „nobody“, „no one“, „anyone“ oder „ever“, keiner davon ist eine Bann-Formel. | ✓ |
| 25 | §1.6 Ich-Sätze | keine, außer dem Kurs-Satz | nur der Kurs-Satz. „Okay, I have a lot to say.“ ist Marys Zitat. | ✓ |
| 26 | §11 Satzlänge | nie über etwa 25 Wörter | Schnitt 11,6, längster Satz 25 | ✓ |
| 27 | §5.1 Zahlendichte | höchstens etwa 1 Zahl pro Minute | etwa 3 pro Minute, die Listen-Nummern nicht mitgezählt | ✗ |
| 28 | Auftrag: Zeitwörter | kein „this year“, „this December“, „this November“ | 0. Einzige Ausnahme ist der Kernsatz („This was the year …“). | ✓ |
| 29 | Auftrag: Nummern | alle 30 hörbar, absteigend, ohne Lücke | 30 von 30, je genau einmal | ✓ |
| 30 | §4 erste Worte | Titelversprechen mit Titelworten | „You're looking at one of the year's thirty biggest breakthroughs in artificial intelligence …“ | ✓ |
| 31 | §4/§8.15 Suchbegriff | in den ersten 30 s, laut Auftrag danach noch ein- bis zweimal | „breakthroughs in artificial intelligence“ bei 0:04 und 12:55 (Abo 1) | ✓ |
| 32 | §4 Szene | 3–30 s: eine Szene, in der du selbst steckst | das Papier in der Klinik, „normal“, der Anruf vom Parkplatz (0:14–0:31) | ✓ |
| 33 | §4 Hauptfrage | bis etwa 0:35 | 0:51 | ✗ |
| 34 | §4 Minute 1 | höchstens 1 Zahl und 1 Frage, keine vergangene Jahreszahl, keine Inhaltsangabe | „thirty“ (Titelzahl), 1 Frage, keine Jahreszahl | ✓ |
| 35 | §4 erstes Ergebnis | vor 0:45 | 0:43 | ✓ |
| 36 | §4 Fenster 0:30–1:00 | 0 HART | 0 HART | ✓ |
| 37 | §2.4 Kernsatz | wörtlich, klingt im Hook an, kehrt am Ende zurück | wörtlich 1× bei 22:58. Im Hook klingt er nur dem Thema nach an. | ✓ |
| 38 | §3.2 Motor | Zählung an jedem Wechsel hörbar | Countdown 30 bis 1, von 1:19 bis 19:49 | ✓ |
| 39 | §3.1 Fragen-Kette | Grundfrage im Hook, große Antwort im letzten Fünftel | Frage 0:51, Antwort ab 19:49 (83 %), die Frage kehrt bei 22:27 zurück | ✓ |
| 40 | §3.3e/§3.2a Gliederung | höchstens 3–4 große Stationen | 4 Gruppen (30–21, 20–11, 10–4, 3–1) mit kurzen Brücken | ✓ |
| 41 | §3.3a Liste als Geschichte | nicht aufzählen | Kritik 4: „keine Stakkato-Ketten, keine Zählstände. Es klingt erzählt.“ | ✓ |
| 42 | §3.10 Weg nach vorn | konkreter Schritt am Ende | Frage an den eigenen Arzt bei frischem Diabetes (vor 22:27) | ✓ |
| 43 | §3.8 Ende | nicht ankündigen, kein „Tell me in the comments“ | Pointe „She'll say it's early.“, dann Abo 2 und Kurs | ✓ |
| 44 | §2.5c Medizin | keine Diagnose-Stationen, außer der Film handelt von Medizin | Diagnosen im Hook und bei Nr. 24, 11, 10 und 1 | ✗ |
| 45 | §2.5/§2.5g Neue Aspekte | nichts aus früheren Filmen nacherzählen | Riemann kam schon in #67 vor und kommt in #118, hier neu erzählt. Sonst hört Kritik 4 nur drei leise Anklänge (#115, #98, #113), Neuheit 9. | ✓ |
| 46 | §1.2 kein Bericht-Ton | kein „On September …“, Quellen gehören ins Bild | keiner | ✓ |
| 47 | §1.3 Ton | keine Angst, kein Hype | keine Hype-Wörter, die dunkelste Stelle (Nr. 1) endet in „early“ | ✓ |
| 48 | §1.9a Firmen und Chefs | Aussagen prüfen, nicht übernehmen | zwei Schlagzeilen bleiben ausdrücklich draußen (10:33), Mawakana nennt im Clip die Zweifel der Leute | ✓ |
| 49 | §1.10 Offenlegung | nicht im Film, nur in der Beschreibung | Alpöges Arbeitgeber wird nicht genannt | ✓ |
| 50 | §6 Einlösung und Mitnehm-Fakten | Titel bis 1:30 eingelöst, ein Fakt pro Akt | Nr. 30 ab 1:21, Kritik 4 nennt vier Mitnehm-Fakten | ✓ |
| 51 | §6.5 Rat sagt, wovor er schützt | konkret | Update gegen gefälschte Bank-Seiten (Nr. 6), Diabetes als mögliches frühes Zeichen (Nr. 1) | ✓ |
| 52 | §7 Anzahl Clips | 5–10 | 7 | ✓ |
| 53 | §7 Länge der Clips | je 4–15 s, zusammen höchstens 8 % | 4,2–10,5 s, zusammen 49,8 s (3,5 %) | ✓ |
| 54 | §7 Quelle und Abstand | je Quelle höchstens 2 Clips, mindestens 45 s Film dazwischen | je eigene Quelle, kleinster Abstand 97 s | ✓ |
| 55 | §7 Einordnung | jeder Clip mit eigenem Satz davor, endet mit einem vollständigen Satz | 7 von 7 | ✓ |
| 56 | §2.5f Personen | niemand mit aktuellem Skandal | laut clips-v3.md keiner. Der Name hinter der ersten Schlagzeile fällt nicht. | ✓ |
| 57 | §16.4 Überschneidung | unter 1 %, kein gleicher Satzanfang (Maßstab, letzte fünf, #118, #126) | höchstens 0,1 %, kein gleicher Satzanfang | ✓ |
| 58 | §16.5 Abwechslungs-Zeile | in der Kritik vorhanden | kritik-4.md, Frage 7 (#113, #89, #115, #98, #105 und Maßstab-Skripte), „gestrichen: nichts“ | ✓ |
| 59 | Skill Schritt 6 | alle drei Noten über 8 | 8,3 · 8,8 · 9 | ✓ |
| 60 | Auftrag: kein V3-Satz | nur der Kurs-Satz darf gleich sein | eingesetzt ist kein V3-Satz. Aus v11a stammen der Kernsatz (Pflicht) und „It holds.“ | ✓ |
| 61 | Auftrag: gleiche Fassung | `vo-v4.txt` wortgleich mit `skript-v4.md` | zeichengleich, und ohne die Einschübe gleich mit vo-v11a | ✓ |
| 62 | Sponsoren (sponsoren-aktiv.md) | gebuchte Sponsoren einbauen | keine Buchungen (Stand 19.11.2026), also kein Sponsor-Satz | ✓ |

## 7. Wortzahl und Dauer

- Gesprochene Wörter: **3.257** (Zählung regel_check, Klammern entfernt). v11a hatte 3.148, also +109 durch die beiden Abo-Blöcke. `wc -w vo-v4.txt` zeigt 3.271, weil jede der sieben Clip-Zeilen als zwei Wörter zählt.
- Geschätzte Dauer: **23:54** mit Clips. Reine Sprechzeit bei 145 Wörtern pro Minute: 22:28. Das liegt im Rahmen von §5.5 (15–25 min). Das Ziel von 3.200 Wörtern ist um 57 überschritten, der Film ohne Abo-Blöcke liegt darunter.
- Der zweite Abo-Block (20 s) läuft über dem Schlussbild.

## 8. Offene Punkte

**Abweichungen (✗), nicht geändert, weil sie die Geschichte verbiegen würden**

1. **§2.5c Diagnose.** Der Scan ist die Rahmenhandlung vom ersten Satz bis „early“, und Kyra ist der Höhepunkt der Mitte. Ohne sie wäre es ein anderer Film. 14 der 30 Plätze haben mit Medizin zu tun. Jakob sollte das bei der Hörfassung ausdrücklich gesagt bekommen, er entscheidet.
2. **§3.9 Abstand der Werbepausen.** Zwischen den Fragen bei 6:19 und 11:02 liegen 4:43. Für eine Lücke ohne Werbung ist das zu lang (höchstens 4:00), für zwei volle Abstände zu kurz. Die Marken stehen deshalb dort, wo der Text wirklich fragt. `tools/midroll_punkte.py` lässt Abstände ab 2:00 zu, beide liegen darüber. Nach der Aufnahme an den echten Zeiten noch einmal messen.
3. **§4 Hauptfrage bei 0:51.** Der Hook steht fest. Die Lücke geht schon in Sekunde 0 auf („you can't see it yet“), und Kritik 4 hat die Frage „schon bei 0:32“ gespürt.
4. **§5.1 Zahlendichte.** Dreißig Plätze, fast jeder mit seiner geprüften Zahl. Viele davon sind Alltagswörter wie „two doctors“ oder „There were eight.“ Kritik 4 nennt Zahlen nirgends als Problem.

**Für die Hörfassung**

5. Kritik 4 hat v10a gelesen. v11a (neu vor allem Nr. 19, 18, 17, 13, 9) und die beiden Abo-Blöcke hat noch kein Zuschauer-Kritiker gesehen. Die Noten lagen schon über 8, der Thread entscheidet.
6. Zwischen 12:49 und 13:37 liegen Abo, Kurs-Satz, Brücke und Werbepause 5 eng beieinander. Beim Abhören darauf achten, ob es dort zieht.
7. Abo 2 meint mit „early“, dass noch Zeit ist. Klingt es beim Hören so, als wäre Superintelligenz eine Krankheit, passt stattdessen: „There's still time to get superintelligence right, for everybody. Would you subscribe, and stay with us until we do?“ (19 Wörter)
8. Der erste Satz und „Do you see the spot inside the thin line?“ brauchen das Bild. Jakob dazusagen, dass dort der Scan zu sehen ist.
9. Aussprache prüfen: Beguš, Alpöge, Lång, Goenka, Mawakana, MRSA.

**Vor Bau und Upload**

10. **Kurz vorher neu prüfen** (ampelseite-v4.md, Teil 4): „So far, nobody has that chip.“ (ein einziger Eingriff macht den Satz falsch) · „The prize hasn't been paid.“ und der Stand der Riemann-Erklärungen · Nr. 6 „now being swapped“ (ab Mitte März 2027 falsch) · Nr. 1 „There are no results yet.“
11. **Bild:** Den Scan bei 0:00 und 19:49 als Illustration kennzeichnen, die Umrandung genau auf „the spot inside the thin line“ setzen, C6 und C7 mit Datum einblenden. Ob in C6 schon Marys nachgebaute Stimme zu hören ist, muss jemand am Ton klären.
12. **Clip-Dateien:** `code/audio/clips.json` und `clips_cfg.json` stehen noch auf V3. Dort ist C4 14,9 s lang statt 6,9 s, und C3 ist noch dabei. Vor dem Bau nachziehen und `clip_check.py` laufen lassen.
13. **Reihenfolge der Filme (§16.1):** nicht direkt neben #115 („AI Discoveries“) oder #118 (auch Riemann) veröffentlichen.
14. **Beschreibung (§1.10):** Alpöge arbeitet bei Anthropic. Das gehört nur dorthin.
15. `films/MOTIVE.md` hat keinen Eintrag für #110. Vor dem Bau nachtragen (§16.6).
16. sponsoren-aktiv.md hat den Stand 19.11.2026. Vor Render und Upload neu lesen.
17. **Werbepausen im Studio von Hand übernehmen.** `tools/midroll_punkte.py` sucht nur Sätze mit Fragezeichen. An der geschätzten Zeitachse schlägt es bloß drei Stellen vor (6:56, 11:02, 13:26). Marke 1 und Marke 6 findet es gar nicht, weil dort ein offenes Rätsel und ein Cliffhanger ohne Fragezeichen stehen. Marke 5 setzt es einen Satz zu früh, vor die Vorschau. Es gelten die sechs Marken aus `skript-v4.md`: Satzende plus 0,3 s an der echten Zeitachse.
