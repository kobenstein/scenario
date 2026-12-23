# #110 The 30 Biggest AI Breakthroughs of 2026 – Regel-Check v3 (23.12.2026, Regel-Prüfer)

Regel-Check: 34/36 · Abweichungen: §7 Clips (1 statt 5–10) · §2.5c Diagnose-Stationen (Hook und Nr. 1, Nr. 10, Nr. 21)

Skill good-takeoff-skript, Schritt 7. Eingabe: `/home/user/b110/vo-v7.txt` (Texter-Fassung nach Kritik-Runde 5: Bindung 8, Staunen 8, Neuheit 9). Ausgabe: `skript-v3.md` (Skript mit Marken), `vo-v3.txt` (reiner Sprechtext, nur `[CLIP C3]` markiert). Der Kernsatz steht wörtlich und nur einmal im Text (20:36). Kein Absatz umgeschrieben. Fakten unverändert.

## 1. tools/regel_check.py

| Lauf | Wörter | Ergebnis |
|---|---|---|
| vorher: `vo-v7.txt` | 2.987 (≈ 20,6 min) | 7 Hinweise, 0 HART: CLIPS 1 · ABO 0× · KURS 0× · LÖSUNG fehlt · MID-ROLL 0 statt 5 · KÜRZEL 2× „AI“ · WIEDERHOLUNG 3× „hundred and sixty seven …“ |
| nachher: Prüfkopie aus `skript-v3.md` | 3.108 (≈ 21,4 min) | **3 Hinweise, 0 HART:** 2× ICH-SATZ „I will share my knowledge soon.“ (Pflicht-Kurssatz, bewusste Ausnahme laut §3.8) · CLIPS 1 (Regel 5–10). ABO, KURS, Abo bei 40–60 %, LÖSUNG, MID-ROLL (6 von 6), KÜRZEL und WIEDERHOLUNG bestanden. |
| nachher: `vo-v3.txt` | 3.108 | 5 Hinweise, 0 HART. Zusätzlich gemeldet: LÖSUNG fehlt, MID-ROLL 0. Das ist so gewollt, weil die Marken im Sprechtext entfernt sind. |

Kritiker-Frage 0:30–1:00 (erstes echtes Ergebnis vor 0:45): **ja**, bei 0:31 („In pictures doctors had called normal, it found cancer. Many months early.“).

Aufruf Prüfkopie: `grep -v -E '^(#|>|---)' skript-v3.md > /tmp/pruefkopie.txt && python3 tools/regel_check.py /tmp/pruefkopie.txt`

## 2. tools/ueberschneidung.py

`python3 tools/ueberschneidung.py films/110-ai-breakthroughs-2026/skript/vo-v3.txt` (Standard-Satz: Maßstab-Skripte und die letzten 5 Filme), Exit 0:

| Vergleich | Anteil gemeinsamer 5-Wort-Folgen | gleicher Satzanfang | Urteil |
|---|---|---|---|
| #22 vo-v5 (Maßstab) | 0,0 % | nein | ok |
| #20 vo-v4 (Maßstab) | 0,0 % (eine Folge: „for a hundred and sixty“) | nein | ok |
| #25 vo-v4 (Maßstab) | 0,0 % | nein | ok |
| #101 vo-v2 | 0,0 % | nein | ok |
| #102 vo-v3 | 0,0 % | nein | ok |
| #103 vo-v2 | 0,0 % | nein | ok |
| #105 vo-v3 | 0,0 % | nein | ok |
| #115 vo-v4 | 0,0 % | nein | ok |

**Kein HART.** Keine Umformulierung wegen Überschneidung nötig gewesen. Die Abo-Sätze wurden schon im Entwurf so gebaut, dass sie keine Folge mit den letzten 5 Filmen teilen (§16.4). Ein früher Entwurf von Abo 2 („That is what this channel stands for“) teilte eine Folge mit #20 und wurde umformuliert.

Zusätzlich zur Information gegen alle Filme mit Sprechtext geprüft (`ueberschneidung.py vo-v3.txt films/*/skript/vo-v*.txt`, nicht Pflicht): überall unter 1 %. Zwei Treffer am Rand:
- #67 (vo-v2) brachte dieselbe Riemann-Meldung mit derselben Wendung „the most famous unsolved problem in mathematics“ (3 Folgen). Einen gleichen Satzanfang gibt es nur mit dem abgebrochenen Entwurf `vo-v2-opus-abgebrochen.txt`. Nicht geändert: Nr. 2 trägt den Bogen bis zum Schluss, und in einem Jahresrückblick ist der Rückgriff vertretbar.
- Einzelne Allerwelts-Folgen mit #07, #20, #28, #55 und #88.

Ein Abo-1-Entwurf traf #23 („so that superintelligence turns out well for everyone“) und #76 („a lucky few. This channel“). Er wurde vor dem Einsetzen umformuliert.

## 3. Eingesetzte Sätze (Pflichtteile)

| Stelle | Zeit · Anteil | Wortlaut (eingefügt) | Regel |
|---|---|---|---|
| Abo 1 + Kurs, direkt nach der Auflösung von Nr. 11 („In four days, they found how it breaks.“), vor dem Zwischenhalt | 11:13–11:38 · „subscribe“ bei 53,5 % | „Twenty down, ten to go. Each of these breakthroughs could help every family, or just a handful of people. This channel is here so that superintelligence ends up being good for everyone. Are you with us? Then subscribe. Want to learn how films like this are made? I will share my knowledge soon. The waitlist is in the pinned comment.“ (60 Wörter) | §3.8 Abo mit Mission und Frage, Kurs-Satz zusätzlich in der Mitte, §3.2a Abo bei 40–60 % |
| Abo 2 + Kurs, über dem Schlussbild, nach dem Kernsatz (20:36) und der Schlusspointe „It'll be early.“ | 21:02–21:26 · „Subscribe“ bei 99,3 % | „Breakthroughs like that should reach everyone, not just those who can pay the most. That's the future this channel stands for: a superintelligence that works for all of us. Will you help make it happen? Subscribe. Want to learn how films like this are made? I will share my knowledge soon. The waitlist is in the pinned comment.“ (58 Wörter) | §3.8 zweiter Abo-Aufruf mit Mission und Frage, Kurs-Satz am Schluss |

## 4. Geänderte Sätze (minimal, Fakten unverändert)

| Zeile vo-v3 · Zeit | vorher (v7) | nachher (v3) | Grund |
|---|---|---|---|
| 117 · 4:23 | „And that's why serious AI keeps turning up free …“ | „And that's why serious artificial intelligence keeps turning up free …“ | §5.4 Kürzel ausschreiben |
| 185 · 7:29 | „Seventeen. A puzzle about dots on a page.“ | „Seventeen. A puzzle for pencil and paper.“ | Der Satz stand wortgleich im Hook von #77 („To a puzzle about dots on a page.“), §2.5g/§16.4 |
| 207 · 8:30 | „… released a huge AI model that anyone can download …“ | „… released a huge artificial intelligence model that anyone can download …“ | §5.4 Kürzel ausschreiben |
| 449 · 19:19 | „After a hundred and sixty-seven years, a machine has checked the proof.“ | „After more than a century and a half, a machine has checked the proof.“ | §5.4b: „hundred and sixty-seven“ stand 3×. Jetzt 2×: im Anreißer am Ende des Zwischenhalts (12:22) und bei Nr. 2 (18:23). Die Zahl bleibt richtig (167 Jahre sind mehr als anderthalb Jahrhunderte). |

## 5. Marken in skript-v3.md

| Marke | Zeit | Anteil | steht hinter |
|---|---|---|---|
| [MID-ROLL] 1 | 3:07 | 14,5 % | „Twenty-six. The plastic bottle you threw away this morning.“ (Countdown-Anreißer) |
| [MID-ROLL] 2 | 6:03 | 28,2 % | „How many answers like hers are still sitting in a file?“ |
| [MID-ROLL] 3 | 9:24 | 43,9 % | „Would you want a machine writing to your child?“ |
| [ABO 1 + KURS] | 11:13 | 52,3 % | Auflösung Nr. 11 |
| [MID-ROLL] 4 | 12:34 | 58,6 % | „And one begins with that word from the clinic.“ (Cliffhanger in die Top Ten) |
| [LÖSUNG] | 12:34 | 58,6 % | erste Zeile der Top Ten („Ten. Too few doctors.“). Danach folgen 41 % der Wörter. |
| [CLIP C3] | 13:00 | 60,7 % | Einordnung „One of the researchers on the trial explains who still makes the call.“ Jessie Gommers (MASAI, Radboud UMC), AP Archive 9.2.2026. Wortlaut laut AP-Shotlist, am Ton zu prüfen. Zeitmarke und Lizenz offen. |
| [MID-ROLL] 5 | 15:22 | 71,7 % | „Six. The little padlock next to a web address.“ (Countdown-Anreißer) |
| [MID-ROLL] 6 | 18:49 | 87,8 % | „So did a man and a machine really crack it?“ |
| Kernsatz | 20:36 | 96,1 % | wörtlich, einmal |
| [SCHLUSSBILD] + [ABO 2 + KURS] | 21:02–21:26 | 98,1 % | Schlussbild mindestens so lang halten wie der Abo-Block (~24 s) |

Abstände zwischen den Mid-Rolls (Sprechzeit): 2:56 · 3:21 · 3:10 · 2:49 (mit Clip ≈ 2:57) · 3:26. Die letzte Mid-Roll liegt 2:13 vor dem Schlussbild. Der Kurs-Satz in der Mitte endet 56 s vor Mid-Roll 4 und beginnt 1:49 nach Mid-Roll 3.

## 6. Regeltabelle

| # | Regel | Soll | Ist | |
|---|---|---|---|---|
| 1 | §3.8 Abo-Anzahl | „subscribe“ genau 2× | 2× (11:28, 21:16) | ✓ |
| 2 | §3.8/§3.2a Abo 1 | bei 40–60 %, direkt nach einer Auflösung | 53,5 %, nach der Auflösung von Nr. 11 | ✓ |
| 3 | §3.8 Abo 2 | über dem Schlussbild, nach dem Kernsatz | ab 21:02, nach dem Kernsatz (20:36) | ✓ |
| 4 | §3.8 Mission | beide Abos mit Mission | „superintelligence ends up being good for everyone“ / „a superintelligence that works for all of us“ | ✓ |
| 5 | §3.8 Frage | beide als Frage | „Are you with us?“ / „Will you help make it happen?“ | ✓ |
| 6 | §3.8/§16.4 neu formuliert | nicht wortgleich mit den letzten 5 Filmen | 0 gemeinsame 5-Wort-Folgen | ✓ |
| 7 | §3.8 nicht im Hook | kein Abo und kein Kurs-Satz in Minute 1 | erst ab 11:13 | ✓ |
| 8 | §3.8 Kurs-Satz Wortlaut | genau der Pflichtwortlaut, 2× | 2× wortgleich, „pinned comment“ 2× | ✓ |
| 9 | §3.8 Kurs-Satz Lage | direkt nach jedem Abo, „I will share my knowledge soon.“ davor | ja (regel_check KURS ohne Meldung) | ✓ |
| 10 | §3.8 Kurs-Satz und Mid-Roll | nie direkt vor oder nach [MID-ROLL] | 56 s bis zur nächsten Marke, 1:49 nach der vorigen | ✓ |
| 11 | §3.9 Anzahl Mid-Rolls | über 21 Minuten: 6 | 6 | ✓ |
| 12 | §3.9 erste Mid-Roll | frühestens 2:00 | 3:07 | ✓ |
| 13 | §3.9 Abstand | 2,5–4 min | 2:49–3:26 | ✓ |
| 14 | §3.9 letzte Mid-Roll | mindestens 75 s vor dem Abspann | 2:13 davor | ✓ |
| 15 | §3.9/§3.4b Haken | nach offener Frage oder Cliffhanger, nicht im Clip oder Abo | 4× Frage/Cliffhanger, 2× Countdown-Anreißer (siehe offene Punkte) | ✓ |
| 16 | §3.4a [LÖSUNG] | höchstens 65 %, lieber 55–65 % | 58,6 % | ✓ |
| 17 | §3.4a Rest | mindestens ⅓ der Wörter danach | 41 % | ✓ |
| 18 | §5.5 Länge | 15–25 min (2.200–3.600 Wörter) | 3.108 Wörter ≈ 21:26 | ✓ |
| 19 | §5.4 Kürzel | kein AI/AGI/ASI im Sprechtext | 0 (2× „AI“ aus v7 ausgeschrieben) | ✓ |
| 20 | §5.4 kein Flüstern | keine [softly]/[whispers]/[quietly]/[hushed] | 0 | ✓ |
| 21 | §5.4b Wiederholung | keine Wendung ab 4 Wörtern 3× | 0 (eine Stelle umformuliert) | ✓ |
| 22 | §5.2 Bann-Liste | keine Formel | 0 Treffer. Die „nobody“-Sätze sind wörtliche Aussagen, keine „nobody is talking about/knows“-Formel. | ✓ |
| 23 | §4 erste Worte | Titelversprechen mit Titelworten | „The thirty biggest breakthroughs of artificial intelligence this year start with one word.“ | ✓ |
| 24 | §4/§8.15 Suchbegriff | wörtlich in ~30 s, danach 2–3× | „breakthroughs“ und „artificial intelligence“ bei 0:00, „breakthroughs“ bei 11:13 und 21:02 | ✓ |
| 25 | §4 Minute 1 | höchstens 1 Zahl und 1 Frage, keine vergangene Jahreszahl, keine Inhaltsangabe | „thirty“ (Titelzahl), 1 Frage, keine Jahreszahl | ✓ |
| 26 | §4 erstes Ergebnis | vor 0:45 | 0:31 | ✓ |
| 27 | §2.4 Kernsatz | wörtlich, klingt im Hook an, kehrt am Ende zurück | wörtlich 1× bei 20:36. Im Hook klingt er nur dem Thema nach an. | ✓ |
| 28 | §3.2 Motor | Zählung an jedem Wechsel hörbar | Countdown 30→1, jede Nummer gesprochen („Number thirty. The ground.“ … „Number one.“) | ✓ |
| 29 | §3.3e/§3.2a Gliederung | höchstens 3–4 große Stationen | 4 Gruppen (30–21, 20–11, 10–4, 3–1) und ein kurzer Zwischenhalt (56 s) | ✓ |
| 30 | §7 Clips | 5–10 Clips | 1 (C3) | ✗ |
| 31 | §7 Einordnung | jeder Clip mit eigenem Satz | C3 mit Einordnungssatz | ✓ |
| 32 | §2.5c Medizin | keine Diagnose-Stationen, außer der Film handelt von Medizin | Diagnose trägt Hook und Nr. 1 (Bauchspeicheldrüse, 0:00 und 19:28) sowie Nr. 10 (Mammografie, 12:34) und Nr. 21 (seltene Krankheit, 5:21) | ✗ |
| 33 | §16 Überschneidung | unter 1 %, kein gleicher Satzanfang (Maßstab und letzte 5) | 0,0 %, kein gleicher Satzanfang | ✓ |
| 34 | §16.5 Abwechslungs-Zeile | in der Kritik vorhanden | kritik-r5.md Punkt 7 (#A–#E = #115, #105, #103, #102, #101), „gestrichen: nichts“ | ✓ |
| 35 | Sponsoren (sponsoren-aktiv.md) | gebuchte Sponsoren einbauen | keine Buchungen (Stand 19.11.2026), also kein Sponsor-Satz | ✓ |
| 36 | §3.8 Ende | nicht ankündigen, kein „Tell me in the comments“ | Schlusspointe „It'll be early.“, dann Abo 2 und Kurs | ✓ |

## 7. Wortzahl und Dauer

- Gesprochene Wörter: **3.108** (Zählung regel_check, Klammern entfernt). v7 hatte 2.987, also +121: Abo-Blöcke +118, Kürzel +2, Nr. 17 −1, Nr. 2 +2. `wc -w vo-v3.txt` zeigt 3.110, weil „[CLIP C3]“ als zwei Wörter zählt.
- Geschätzte Dauer: **≈ 21:26** Sprechzeit bei 145 Wörtern pro Minute, mit CLIP C3 (~8 s) **≈ 21:34**. Bei 150 Wörtern pro Minute ≈ 20:43. Abo 2 und der Kurs-Satz (~24 s) laufen über dem Schlussbild. Gesamtlänge also etwa 21:35–21:50, je nachdem, wie lange das Schlussbild nachläuft. Das liegt im Rahmen von §5.5 (15–25 min).

## 8. Offene Punkte

1. **§7 Clips: 1 statt 5–10.** Laut Auftrag war nur [CLIP C3] markiert. C4 (Buzzard, „It saved me a job.“, Nr. 7, Wortlaut geprüft) wäre sofort einsetzbar. C5, C6 und C8–C10 haben in clips.json keinen geprüften Wortlaut. C1 und C2 (Tao) schließt das Gerüst aus. Im Clip-Schritt (`clip-schritt.md`, `tools/clip_check.py`) nachziehen.
2. **§2.5c Diagnose.** kritik-v1 hielt Diagnose-Listenplätze für vertretbar, mit dem Zusatz „Jakob ausdrücklich sagen“. Jetzt tragen Diagnose-Szenen auch Hook und Schluss (Klinik-Klammer „normal“ → „early“). kritik-r5 nennt §2.5c nicht. Nicht umgebaut, weil das Klammer und Platz 1 ändern würde. Der Thread oder Jakob entscheidet.
3. **C3-Wortlaut am Ton prüfen** (bisher nur AP-Shotlist). Zeitmarke und Lizenz sind offen. Im Clip sagt die Sprecherin selbst „AI“; das ist Originalton und von §5.4 nicht betroffen.
4. **Suchbegriff:** Für #110 ist kein Haupt-Suchbegriff eingetragen. Angenommen ist „AI breakthroughs 2026“ (vidIQ-Liste 17.12.: „ai breakthrough“ 50.561, „ai breakthroughs“ 19.516 Suchen pro Monat). Im Sprechtext steht „breakthroughs“ mit „artificial intelligence“, weil „AI“ nach §5.4 ausgeschrieben wird. „2026“ fällt als „this year“, weil die Hook-Regel nur eine Zahl erlaubt. Der Thread soll den Begriff bestätigen.
5. **Hinweise ohne Regelverstoß, für den Texter:**
   - Mid-Roll 1 (3:07) und Mid-Roll 5 (15:22) hängen an Countdown-Anreißern statt an echten Fragen. Je ein kurzer Fragesatz würde sie stärken.
   - Die Hook-Frage kommt erst bei 0:36–0:43; die Regel nennt etwa 30–35 s.
   - 15 Sätze mit „nobody“ oder „no one“. Keiner davon ist eine Bann-Formel, aber das Mittel kehrt oft wieder; 2–3 davon könnte man variieren.
   - #67 brachte schon dieselbe Riemann-Meldung (siehe Abschnitt 2).
6. **§16.1 Themenfamilie:** #110 ist im Kern wie #115 „AI Discoveries“ (kritik-r5: „‚KI entdeckt‘ ist das Thema von #A“). Deshalb nicht direkt nach #115 veröffentlichen.
7. **Sponsoren:** sponsoren-aktiv.md hat den Stand 19.11.2026. Vor Render und Upload neu lesen.
