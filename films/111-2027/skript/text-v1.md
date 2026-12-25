# #111 „AI Insiders: 2027 Will Feel Like 10 Years“ – Skript v1

Texter-Fassung vom 17.12.2026 · Grundlage: `geruest.md`, `faktenzettel.md`, `regeln/REGELN.md` (Stand 17.12.2026) · Sprechfassung mit gleichem Wortlaut: `vo-v1.txt` · Hook-Varianten: `hooks-v1.md`

## Überblick

| Was | Wert |
|---|---|
| Hook | Variante A „Two calendars“: 146 Wörter, Hauptfrage endet bei Wort 78 (~0:32), erstes Ergebnis bei Wort 103 (~0:43) |
| Kernsatz | „The machines may move ten years. The world will move one. That gap is yours.“ (Empfehlung des Gerüsts mit „may“; Jakobs Fassung mit „will“ ist ein Ein-Wort-Tausch) |
| Sprechtext | 2.868 Wörter Erzählerstimme (inkl. vier gesprochener Zitatkarten) |
| Zählung `regel_check.py` | 3.005 Wörter ≈ 20,7 Min (zählt 100 Wörter Clip-Wortlaut und die Etiketten „Clip, Name:“ / „Quote card, Name:“ mit) |
| Laufzeit geschätzt | 20:27 (Sprechtext ÷ 145 W/Min + 40 s Clips), mit 15 s Schlussbild 20:42 |
| Aufbau | 3 Jahreszeiten + Lösungsteil als 4. Station, ein Bildfeld (Kalender 2027 mit Doppel-Uhr, Motor an jedem Wechsel hörbar) |
| `[MID-ROLL]` | 5 Marken bei 5:16, 8:50, 12:00, 15:24, 18:30 |
| `[LÖSUNG]` | nach Wort 1.769 der Zählung = 59 % (12:00); danach 41 % der Wörter |
| Abo-Aufruf 1 + Kurs-Satz | „subscribe“ bei 55 % (Regel 40–60 %), direkt nach „That is the gap.“ |
| Abo-Aufruf 2 + Kurs-Satz | über dem Schlussbild, direkt nach dem Kernsatz |
| Clips | 6 (C1–C6), zusammen ~40 s ≈ 3 % der Laufzeit; C7 weggelassen |
| Regel-Check | 0 HART; 4 Hinweise (Titeljahr in Minute 1, Zahl-Wörter in Minute 1 = Jahr + Paar zehn/eins, zweimal der feste Kurs-Satz als Ich-Satz) |

Lesehilfe: `[CLIP Cn]` = Clip-Platz, die Zeile „Clip, Name: …“ darunter ist Originalton. Zeilen „Quote card, Name: …“ liest die Erzählerstimme zur Karte. `[MID-ROLL]` steht hinter dem Frage-Satz, `[LÖSUNG]` vor der ersten Zeile des Lösungsteils, `[pause]` ist Stille. Kommentare `<!-- … -->` werden nicht gesprochen; Kennungen wie B4 oder S5 verweisen auf den Faktenzettel.

## Wörter pro Station

| Block | Szene | Sprechtext | Clip-Wortlaut | Zählung regel_check | kumuliert | Filmzeit | Budget Gerüst |
|---|---|---:|---:|---:|---:|---|---:|
| **Hook** | | **146** |  | **146** | **146 (5 %)** | **0:00–1:00** | **145** |
| **Aufbau** | | **130** |  | **130** | **276 (9 %)** | **1:00–1:54** | **165** |
| **Station 1 · Winter** | | **456** | **31** | **504** | **780 (26 %)** | **1:54–5:16** | **460** |
| | 1a „The work week“ | 208 | 11 | 229 | 505 | 1:54–3:25 | |
| | 1b „Why your office isn't empty“ | 188 | 20 | 215 | 720 | 3:25–4:51 | |
| | Abschluss, Motor, Haken 1 | 60 |  | 60 | 780 | 4:51–5:16 | |
| **Station 2 · Frühling** | | **499** | **20** | **522** | **1302 (43 %)** | **5:16–8:50** | **460** |
| | 2a „Five weeks“ | 217 | 20 | 240 | 1020 | 5:16–6:54 | |
| | 2b „Is that the ten-year year?“ | 216 |  | 216 | 1236 | 6:54–8:23 | |
| | Abschluss, Motor, Haken 2 | 66 |  | 66 | 1302 | 8:23–8:50 | |
| **Station 3 · Sommer/Herbst** | | **430** | **31** | **467** | **1769 (59 %)** | **8:50–12:00** | **470** |
| | 3a „Concrete“ | 201 | 16 | 220 | 1522 | 8:50–10:20 | |
| | 3b „The paycheck“ | 80 | 15 | 98 | 1620 | 10:20–10:59 | |
| | Abo-Aufruf 1 + Kurs-Satz | 53 |  | 53 | 1673 | 10:59–11:21 | |
| | 3c „The catch“ | 59 |  | 59 | 1732 | 11:21–11:45 | |
| | Abschluss, Motor, Haken 3 | 37 |  | 37 | 1769 | 11:45–12:00 | |
| **Station 4 · Lösungsteil** | | **1207** | **18** | **1236** | **3005 (100 %)** | **12:00–20:27** | **1100** |
| | L0 Wende | 104 |  | 104 | 1873 | 12:00–12:43 | |
| | L1 Januar: drei Züge | 270 |  | 270 | 2143 | 12:43–14:35 | |
| | L2 Februar, Termin 1, Haken 4 | 119 |  | 119 | 2262 | 14:35–15:24 | |
| | L3 Genf, Termin 2 | 210 | 18 | 239 | 2501 | 15:24–16:58 | |
| | L4 Juli, Termin 3, Haken 5 | 222 |  | 222 | 2723 | 16:58–18:30 | |
| | L5 Brüssel, Termin 4 | 115 |  | 115 | 2838 | 18:30–19:18 | |
| | L6 31. Dezember, Termin 5, Kernsatz | 103 |  | 103 | 2941 | 19:18–20:00 | |
| | Abo-Aufruf 2 + Kurs-Satz | 50 |  | 50 | 2991 | 20:00–20:21 | |
| | Schlusszeile | 14 |  | 14 | 3005 | 20:21–20:27 | |
| **Summe** | | **2868** | **100** | **3005** | | **20:27** | **2800** |

Sprechtext = was die Erzählerstimme liest. Zählung regel_check = Sprechtext + Clip-Wortlaut + Etiketten der Clip- und Kartenzeilen. Filmzeit = Sprechtext bei 145 W/Min plus die Clips davor.

## Marken und Abstände

| Marke | nach Wort (Zählung) | Anteil | Filmzeit | Hinweis |
|---|---:|---:|---|---|
| `[CLIP C1]` | 436 | 15 % | 2:59 | Ege Erdil bei Dwarkesh Patel, ~5 s, am Transkript geprüft |
| `[CLIP C2]` | 653 | 22 % | 4:25 | Alex Imas, Google DeepMind, ~8 s, nur automatisches Transkript, am Video prüfen (K2) |
| `[MID-ROLL]` 1 | 780 | 26 % | 5:16 | am Ende von Station 1 (Regel: frühestens 2:00) |
| `[CLIP C3]` | 820 | 27 % | 5:32 | Neil Lawrence, Cambridge, ~8 s, Wortlaut laut Beschreibung, Zeitmarke suchen (K3) |
| `[MID-ROLL]` 2 | 1302 | 43 % | 8:50 | Abstand zur vorigen 3:34 |
| `[CLIP C4]` | 1396 | 46 % | 9:29 | Ege Erdil bei Dwarkesh Patel, ~6 s, am Transkript geprüft |
| `[CLIP C5]` | 1569 | 52 % | 10:39 | Daniel Kokotajlo bei Lex Fridman, ~6 s, am Transkript geprüft |
| `[MID-ROLL]` 3 | 1769 | 59 % | 12:00 | Abstand zur vorigen 3:10 |
| `[LÖSUNG]` | 1769 | 59 % | 12:00 | Regel: spätestens 65 %, danach mindestens ein Drittel der Wörter |
| `[MID-ROLL]` 4 | 2262 | 75 % | 15:24 | Abstand zur vorigen 3:24 |
| `[CLIP C6]` | 2297 | 76 % | 15:39 | Sam Altman bei a16z, ~7 s, nur automatisches Transkript, am Video prüfen (K4) |
| `[MID-ROLL]` 5 | 2723 | 91 % | 18:30 | Abstand zur vorigen 3:06; danach noch 117 s Sprechtext, plus 15 s Schlussbild |

Zwischen zwei Clips liegen mindestens 60 s eigener Film (am engsten C2→C3; Regel: 45 s). C1 und C4 stammen aus demselben Video, zusammen ~11 s (Regel: höchstens 2 Clips und 20 s je Quelle).

## Abweichungen vom Gerüst (mit Grund)

- **Sprache:** „artificial intelligence“ überall ausgeschrieben (REGELN §5.4 vom 16.12.), nicht „A.I.“ wie im Stil-Vorbild #98.
- **Szene 3a umgestellt:** Rechenzentrum → Roboter mit C4 → Taxi → Geld und zwei Phasen (im Gerüst steht das Geld vor den Robotern). Grund: REGELN §7, mindestens 45 s zwischen C4 und C5; der Mechanismus führt so direkt in die Gehaltsfrage.
- **Haken 1 und 2 umformuliert:** Haken 1 sachlich genauer (die Maschine arbeitet nicht „einen Monat lang“, sie übernimmt Arbeit, für die ein Mensch einen Monat braucht). Haken 2 von 27 auf 24 Wörter (§11, nie über ~25) und „the bank that forecasts jobs“ statt „counts jobs“ (Goldman prognostiziert).
- **C7 weggelassen** (Kavukcuoglu, Wortlaut nicht gesichert, F6/K5): 6 Clips statt 7.
- **Gianotti nur als Einblendung,** nicht gesprochen: Ohne gesicherten Hintergrund (K6) wäre es ein Name ohne Funktion (REGELN §1.5, §5.1). Der Satz zum Wiedereinsetzen steht im Kommentar bei L3.
- **Schlusszeile nach dem zweiten Kurs-Satz** (14 Wörter, ein Bild): REGELN §3.8 verlangt als letzten Satz Pointe oder Bild, das Vorbild #98 endet genauso. Ohne Verlust streichbar, dann endet der Sprechtext auf dem Kurs-Satz wie im Gerüst.
- **Wette:** „his opponent pays ten times as much“ statt „zehn zu eins“, damit die Richtung der Quote stimmt (S5: Marcus setzt 2.000, sein Gegner 20.000 Dollar). Der Gegner wird nicht genannt.
- **L5 Brüssel:** ein Satz für Zuschauer außerhalb der EU („if you live somewhere else, watch it anyway“), als offene Frage ohne Behauptung über andere Länder; dazu „The aim: …“ als Schutz-Satz (REGELN §6.5).
- **L4:** „Lawmakers can require it. Labs can open the door.“ ergänzt (REGELN §11, wer handeln kann).
- **1b und 2a:** Imas und Lawrence führt der Sprecher über ihre Funktion ein, die Namen stehen im Bild („ORIGINAL FOOTAGE“ + Name). Weniger Namen fürs Ohr.
- **Budgets:** Aufbau 130 statt 165 Wörter, Station 2 499 statt 460, Lösungsteil 1.207 statt 1.100. Gesamt 2.868 Wörter Sprechtext, im Korridor des Gerüsts (2.700–3.000).
- **Nicht verwendet (im Gerüst optional):** B8 (billiger als Fachleute), E10 (Börsengang OpenAI), F8 (USA und China), Clarks Risiko-Halbsatz (A7). B12 und der a16z-Satz (E9) nur als Einblendung.
- **`[CLIP Cn]` steht auch in `vo-v1.txt`** (eigene Zeile über jeder Clip-Zeile), weil `regel_check.py` die Clips an dieser Marke zählt. Vor der Sprachausgabe alle Marken in eckigen Klammern außer `[pause]` entfernen.

## Offen vor Hörfassung und Bau

- **Clip-Wortlaut am Video prüfen:** C2 (Imas, K2), C3 (Lawrence, Zeitmarke und Satzgrenzen, K3), C6 (Altman, K4). Die Einleitungssätze davor hängen am Wortlaut. Sekunden für C1, C4, C5 (K12).
- **Clark (K1):** Gesprochen wird nur das gesicherte Fragment „feel like ten times this year“. Für die Karte im Hook gilt dasselbe, solange der ganze Satz nicht am Sky-Video bestätigt ist.
- **Am Veröffentlichungstag prüfen:** München (K7), Februar-Termine der Quartalsberichte (K8), Brüssel 2.12.2027 (K11), Sponsoren (K13).
- **Einblendungen:** Gianotti (Schreibweise, Funktion, K6), Originaltext der Wett-Aufgabe 4 (K9), wer der Wettgegner ist (Miles Brundage ist auf dem Faktenzettel nicht beschrieben), Erdils Funktion (L).
- **Endscreen (REGELN §15.5):** Welcher Film der stärkste Halter der Familie „Dein Alltag in der Zukunft“ ist, lag dem Texter nicht vor. Die Schlusszeile zeigt deshalb auf keinen Film.
- **Wortgrenze:** Ab 3.046 Wörtern (Zählung `regel_check.py`) verlangt das Werkzeug 6 statt 5 Mid-Rolls. Stand jetzt 3.005, also wenig Luft für Einschübe.

## Skript

<!-- ########## Hook · „Two calendars“ (Variante A) · 146 Wörter Sprechtext (Budget Gerüst 145) · 0:00–1:00 ########## -->
<!-- Satz 1 = Titelversprechen mit Titelworten. Bild: Thumbnail-Motiv (Kalender 2027 rast durch) + These groß „10 YEARS IN ONE“. -->
<!-- 3–12 s nur im Bild, NICHT gesprochen: Zitatkarte mit den zwei gesicherten Fragmenten (A2) „feel like 10 times this year“ · „Get some sleep over Christmas.“ · Jack Clark, co-founder, Anthropic · Sky News, 15 Dec 2026. Ganzer Satz erst nach Prüfung am Video (I1/K1). -->
<!-- Hauptfrage endet bei Wort 78 (~0:32). Erstes Ergebnis (B3, „the trend points to“ = verlängerte Linie) bei Wort 103 (~0:43). „most likely“ wegen E2 (Basisprognose, kein Versprechen). Kein [pause] am Hook-Ende. -->

Artificial intelligence insiders say twenty twenty-seven will feel like ten years.

Ten years of change, packed into one. Their advice: get some sleep first.

Picture your calendar for that year. Same job. Same bills. Same Monday mornings. Now hang a second calendar beside it. It belongs to the machines. Same months. But on theirs, that same year counts as ten.

So what happens to you in a year when the machines get ten years, and you get one?

By summer, the trend points to this. A project that keeps a professional busy for more than a month. Handed to a machine. Finished alone.

And in December, you most likely still have the same job.

Both are true. In the same year.

Between the machines' ten years and your one, a gap opens. And that gap may be the most valuable thing you own in twenty twenty-seven.

<!-- ########## Aufbau · Wer sagt das, und stimmt die Zehn? · Motor startet · 130 Wörter Sprechtext (Budget Gerüst 165) · 1:00–1:54 ########## -->
<!-- A1, A2 (nur das gesicherte Fragment in Anführungszeichen), A7 (Interesse: baut und verkauft; persönliche Prognose), A8/I2 (Lesart „ten years“ offengelegt: „Call it ten years in one.“), B1, B2, G1 (eigene Rechnung „Do the math“, kein METR-Zitat), G4 (Uhr-Regel). -->
<!-- Karte: Clark-Fragment + „PERSONAL FORECAST“. Im Bild: METR-Grafik (Figure 10). Kein Modellname, kein Rückblick. -->
<!-- Titel-Einlösung: Person bei ~1:02, Zahl („three and a half months“) bei Wort ~215 (~1:29). -->
<!-- Motor: Doppel-Uhr erscheint, Dauer-Label „IF THE INSIDERS ARE RIGHT“. Start hörbar: „January.“ -->

That opening sentence has an author: Jack Clark. He co-founded a lab that builds and sells these machines. His exact words: "feel like ten times this year." Call it ten years in one.

One man's forecast, with something to sell. So don't believe it. Measure it.

One nonprofit does. It measures the longest task a machine can finish alone. That length doubles about every three and a half months. Do the math for one year: roughly ten times.

So the ten is more than a feeling. On this one yardstick, it is what the trend shows.

Now let two clocks run. Your calendar, month by month. And the machines' clock, if the insiders are right. One rule: every time your calendar turns a page, their clock jumps ten months.

January.

<!-- ########## STATION 1 · Winter (Januar–März) · „Your desk“ · 456 Wörter Sprechtext (Budget Gerüst 460) · 1:54–5:16 ########## -->

<!-- ===== Station 1 · Winter (Januar–März) · „Your desk“ · Szene 1a „The work week“ · 208 Wörter Sprechtext + 11 Wörter Clip · 1:54–3:25 ===== -->
<!-- B4 (≈ eine Arbeitswoche, im Test, 50 %), B5 + G3 (rund eine Stunde, rund 20 Monate davor; einziger Satz Herkunft, liegt nach 2:00), S3 + G5 (Suleyman, Frist Sommer 2027, verkauft solche Systeme; Zeitrahmen in Fortunes Worten, I9), S2 (Median 2040), S1 (beliebiges Spiel bis Ende 2027). -->
<!-- Zitatkarte Suleyman (S3, über Fortune, FT-Original nicht gelesen). -->
<!-- Folgerung „any game → any program in your office“ ist unsere, deshalb „in principle“ (S1). -->

Start at a desk like yours.

Hand a machine a task that would keep a professional busy for a full work week. Today, the best one finishes it alone. In a test. About half the time. [pause]

Some twenty months earlier, the limit was about an hour.

And one insider has already named the finish line. Mustafa Suleyman runs artificial intelligence at Microsoft. His forecast:

Quote card, Mustafa Suleyman: "Human-level performance on most, if not all professional tasks."

He means work done sitting at a computer. And he set a deadline. It runs out in the summer of twenty twenty-seven. But he sells these systems. So ask a man who doubts.

Ege Erdil is a skeptic. His best guess for machines doing all the work: around twenty forty. Yet even he expects this by the end of twenty twenty-seven: a machine that downloads any computer game it has never seen. And plays it through, like a person. His host pushes him.

<!-- C1 · Erdil bei Dwarkesh Patel (TbKkN1cesTo, Kapitel ab 1:09:01), ~5 s, gelb. Wortlaut am Transkript geprüft: „Even GTA VI or something?“ – „End of 2027, probably yes.“ (im VO für die Sprachausgabe ausgeschrieben). C1 + C4 zusammen ≤ 20 s. Sekunde: K12. -->
[CLIP C1]
Clip, Dwarkesh Patel and Ege Erdil: "Even GTA Six or something?" "End of twenty twenty-seven, probably yes."

And a game is just a program nobody explained to the machine. Whatever finishes any game can, in principle, work any program in your office. No engineer has to connect it first.

So if a machine already finishes a week of desk work in a test, why is your office still full?

<!-- ===== Station 1 · Szene 1b „Why your office isn't empty“ (ehrlicher Moment des Akts) · 188 Wörter Sprechtext + 20 Wörter Clip · 3:25–4:51 ===== -->
<!-- S4 (Marcus, GITEX 7.12.2026, als Karte; Grund laut Bericht: „reliability“, „deep comprehension“), S5 (Wette: 8 von 10 Aufgaben, 2.000 gegen 20.000 Dollar, Stichtag Ende 2027; Aufgaben, nicht „AGI“; Brundage nicht genannt, nur „his opponent“), B10a/b (Warnung der Messleute). -->
<!-- S6 (Imas: erklärt, warum Gewinne Zeit brauchen, UND erwartet es diesmal schneller; Name nur im Bild), E2 (Goldman-Fragment, dazu Karte mit dem ganzen Satz). -->
<!-- „published one week apart“: Goldman 13.11.2026, METR 20.11.2026. Datum der Wette wird gepflanzt („Hold on to that date.“), Ernte in L6. -->

Gary Marcus, the insiders' loudest critic, has a blunt answer.

Quote card, Gary Marcus: "My number one prediction is we will not get artificial general intelligence in twenty twenty-seven."

His reason: the machines lack reliability and deep understanding. And he has a public bet running. Ten hard tasks. If machines manage eight of them by the last day of twenty twenty-seven, he pays. If not, his opponent pays ten times as much. Hold on to that date.

The nonprofit's own testers add a warning. Their tests could overestimate what machines do in real work. And where there is no quick right or wrong, machines still seem to judge worse than human experts.

Besides, passing a test is not the same as getting hired. An economist at Google DeepMind explains why the gains from new technology take time to spread. But this one, he expects, will take far less.

<!-- C2 · Alex Imas, Google DeepMind (XIuZWuY_MB0, Kapitel 00:35), ~8 s, grün. Wortlaut nur aus automatischem Transkript: vor dem Bau am Video prüfen (K2). Ersatz: „They're just plug and play. All of a sudden, you're connected almost overnight.“ Andere Stelle als der Imas-Clip in #95. -->
[CLIP C2]
Clip, Alex Imas: "Now, I think it'll be much faster than previous technologies because the way that it works is just extremely different."

Faster. And yet the economists at Goldman Sachs expect, for all of twenty twenty-seven, only "a small effect on the labor market."

Two findings, published one week apart. A machine finishes a week-long task alone. And the people who forecast jobs see almost nothing. [pause]

<!-- ===== Station 1 · Abschluss: kleine Auflösung · Motor · Haken 1 · 60 Wörter Sprechtext · 4:51–5:16 ===== -->
<!-- Motor hörbar: „End of March …“ (G4). Direkt nach der Frage Bildschnitt für die Werbe-Marke (§12). -->
<!-- Haken gegenüber dem Gerüst umformuliert: Die Maschine arbeitet nicht „einen Monat lang“, sie übernimmt Arbeit, für die ein Mensch einen Monat braucht. -->

For this winter, then, your desk stays yours. The machine can do the task. It cannot yet decide which task is worth doing.

End of March. Three months for you. Two and a half years for the machines.

But what happens when the machine no longer waits for the next task, and takes on a whole month of work alone?
[MID-ROLL]

<!-- ########## STATION 2 · Frühling (April–Juni) · „The month-long project“ · 499 Wörter Sprechtext (Budget Gerüst 460) · 5:16–8:50 ########## -->

<!-- ===== Station 2 · Frühling (April–Juni) · „The month-long project“ · Szene 2a „Five weeks“ · 217 Wörter Sprechtext + 20 Wörter Clip · 5:16–6:54 ===== -->
<!-- Neue Szene nach der Werbung, Motor hörbar: „April.“ S7 (Lawrence: Stand heute, keine 2027-Prognose; Name nur im Bild), B2, B3 + G2 (Juli 2027: 200 Stunden = fünf Arbeitswochen; „naive extrapolation“, 50 %, Test; zugleich Ende der Messlatte). -->
<!-- B6 (15 alte Wettbewerbe, 48 Stunden gegen rund drei Monate, 97 bis 413 Teilnehmer, 96.–98. Perzentil = G9; Median: rund 4 Menschen besser; Vergleich mit alten Ranglisten; beste Menschen meist vorn), B7 (Rokicki: Top 3 in 4 von 15; NICHT sagen, wer wen geschlagen hat). B8 (billiger als Fachleute) bewusst weggelassen. -->

April.

Take a project that costs a professional a full month. Plan it. Build it. Fix what breaks. Hand it in. Can a machine carry that alone?

First, a voice from outside the labs: a Cambridge professor of machine learning.

<!-- C3 · Neil Lawrence, University of Cambridge (mDoponmpoS4), ~8 s, grün. Wortlaut laut offizieller Beschreibung; Zeitmarke und Satzgrenzen am Video suchen (K3), Clip muss auf vollständigem Satz enden. -->
[CLIP C3]
Clip, Neil Lawrence: "Any abstract deductive thinking process that humans have engaged in in the past can now be done by a machine."

That is today. On the yardstick, today means one work week. Now extend the doubling, every three and a half months, stubbornly. In July, the line reaches five full work weeks. Again: in a test, half the time. And there, the testers' scale ends.

The testers also dug out old programming contests. Each had run about three months, with as many as four hundred people on the same puzzle. Then the machines got those puzzles. With forty-eight hours on the clock.

The strongest machines finished ahead of about ninety-seven out of every hundred people. [pause]

To be fair, nobody raced on the same day. The machines were scored against old rankings. And the very best human answers usually still won.

Who are the people at the top? One is Tomas Rokicki. He helped prove that any Rubik's Cube can be solved in twenty moves. He finished in the top three in four of these contests. And in a typical one, only about four people still beat the machine.

Four people. [pause] Is that the year that feels like ten?

<!-- ===== Station 2 · Szene 2b „Is that the ten-year year?“ (Klickfrage ehrlich beantwortet, §3.3c) · 216 Wörter Sprechtext · 6:54–8:23 ===== -->
<!-- B2 + B10c + G1 (zehnfach ist der Trend, keine klare Beschleunigung), D4 (Erdils Einwand, ein Satz), A5 (Clark, EIN Satz, Paraphrase ohne Anführungszeichen). -->
<!-- Chancen als drei Karten: D5 (Kokotajlo; „it“ = Automatisierung der KI-Forschung, deshalb „that handover“), D3 (Erdil, „10 years of progress in six months“, „10-20% likely“ in drei Jahren = höchstens eins zu fünf, G8), D1 (FRI: 12 % laut Trendmodell für doppeltes Tempo bis Ende 2027 = eins zu acht; 35,8 % stammen von vier KI-Modellen, im Bild so ausweisen, H10). -->

On the yardstick, ten times in a year is not the wild case. It is the normal year. The machines have held that pace, and the testers see no clear sign of it speeding up.

The skeptic objects: on messy work that needs a long memory, he does not see ten times a year.

The wild case is something else: the pace itself takes off, because machines start doing the research on machines. Jack Clark thinks that can begin in twenty twenty-seven.

How likely is it? Daniel Kokotajlo, the forecaster with the fastest clock of all, calls that handover "slightly more likely than not" for twenty twenty-seven. Just better than a coin flip.

Erdil, the skeptic, describes the wild case in words that sound like this film's title: "ten years of progress in six months." His odds: one in five at most, within three years.

A group of careful forecasters ran the trend through a model. The chance that the pace even doubles by the end of twenty twenty-seven: about one in eight. Then they asked four of the machines. Their answer: about one in three.

Each of them defines the wild year a little differently. But none says zero, and none says certain. Roughly, the odds lie between one in eight and a coin flip.

<!-- ===== Station 2 · Abschluss: kleine Auflösung · Motor · Haken 2 · 66 Wörter Sprechtext · 8:23–8:50 ===== -->
<!-- Klickfrage beantwortet: für die Maschinen auf der Messlatte ja, vielleicht schneller; für dein Leben noch nicht. Motor hörbar: „End of June …“ (G4). -->
<!-- Haken auf 24 Wörter gekürzt (Gerüst-Vorschlag hatte 27, §11: nie über ~25); „the bank that forecasts jobs“ statt „counts jobs“ (Goldman prognostiziert). -->

Will twenty twenty-seven feel like ten years? For the machines, on that yardstick, a normal year already does. And this one may run faster. For your life, not yet.

End of June. Half a year for you. Five years for the machines.

So if machines really finish month-long projects by summer, why does the bank that forecasts jobs expect almost nothing to happen to your paycheck?
[MID-ROLL]

<!-- ########## STATION 3 · Sommer und Herbst (Juli–Dezember) · „Your paycheck“ · 430 Wörter Sprechtext (Budget Gerüst 470) · 8:50–12:00 ########## -->

<!-- ===== Station 3 · Sommer und Herbst (Juli–Dezember) · „Your paycheck“ · Szene 3a „Concrete“ · 201 Wörter Sprechtext + 16 Wörter Clip · 8:50–10:20 ===== -->
<!-- Neue Szene nach der Werbung, Motor hörbar: „July.“ E4 + G7 (Memphis: LEISTUNG gegen San Diegos Durchschnittsverbrauch, rund fünffach in zwölf Monaten; Betreiber nicht nennen, nichts über Strompreise), E5 (Erdil, Erwartung eines Einzelnen), E6 (München: Plan, Stand August 2026, vor Release prüfen: K7), E1 (1,8 Billionen, einzige Dollarzahl im Film), E2 (zwei Phasen). -->
<!-- Reihenfolge gegenüber dem Gerüst umgestellt: Körper/C4 VOR Geld/Phasen, damit zwischen C4 und C5 mehr als 45 s liegen (§7) und der Mechanismus direkt in die Gehaltsfrage führt. E10 (Börsengang OpenAI) weggelassen. -->

July.

Out in the world, the machines' ten years don't land in your office first. They land on a construction site.

In Memphis stands a single data center. It can draw more electric power than the whole city of San Diego uses on average. In twelve months, it grew about fivefold. [pause]

Concrete is the fast part. Bodies are slower. Erdil, the skeptic, expects robots by the end of twenty twenty-seven that manage simple chores, like folding laundry, at about human speed. He compares them to today's software agents, the kind that operate a computer.

<!-- C4 · Erdil (zweiter Ausschnitt aus TbKkN1cesTo), Variante A, ~6 s, gelb, am Transkript geprüft. Sekunde: K12. -->
[CLIP C4]
Clip, Ege Erdil: "When you actually have these robots, it will feel like having computer use agents right now."

The hands trail the screen. And the street waits for permits. The European Union's first regular driverless taxi service is planned for Munich, by the end of twenty twenty-seven. At last report, the approvals were still pending.

And the money? About one point eight trillion dollars is forecast to flow into this technology in twenty twenty-seven, worldwide. The Goldman economists call it phase one: an investment boom with, in their words, "only limited productivity gains." Phase two comes later. Companies reorganize. And that is when jobs feel it.

Out here, the ten years arrive at the speed of concrete, permits and hands.

So what about your paycheck?

<!-- ===== Station 3 · Szene 3b „The paycheck“ (die Lücke bekommt ihren Namen) · 80 Wörter Sprechtext + 15 Wörter Clip · 10:20–10:59 ===== -->
<!-- E2 (Karte mit dem ganzen Goldman-Satz im Bild; gesprochen nur die Fragmente), E7 (Kokotajlo bei Lex Fridman, Umfeld geprüft: erst die eigene Forschung, dann der Rest). -->
<!-- Einblendung zur Auflösung (nicht gesprochen): „the mismatch between machines working at machine speed and society adapting at human speed“ · a16z, video description, 6 Dec 2026 (E9, kein Altman-Zitat). Optional als zweite Einblendung: METR, B12. -->

Here the bank gets specific. A small effect on jobs in twenty twenty-seven. And "more notable effects" in twenty twenty-eight and twenty twenty-nine.

Then ask the man with the fastest clock. Kokotajlo expects the labs to automate their own research first. Everyone else, he argues, comes later.

<!-- C5 · Daniel Kokotajlo bei Lex Fridman (69lmLakvDdE, 01:44:25), ~6 s, gelb, am Transkript geprüft. Einziger Kokotajlo-Clip (I15). -->
[CLIP C5]
Clip, Daniel Kokotajlo: "The thing is that the people will lose their jobs after the superintelligence, not before."

The careful bank and the fastest forecaster agree on the order.

If they are right, the ability arrives in twenty twenty-seven. The consequences follow one to two years later. [pause]

That is the gap.

<!-- ===== Abo-Aufruf 1 + Kurs-Satz (direkt nach der Auflösung, fester Wortlaut §3.8) · 53 Wörter Sprechtext · 10:59–11:21 ===== -->

This channel exists for one reason: so that the arrival of superintelligence goes well for everybody. A gap like this one is where that gets decided. Want that too? Then subscribe.

Want to learn how films like this are made? I will share my knowledge soon. The waitlist is in the pinned comment.

<!-- ===== Station 3 · Szene 3c „The catch“ (ehrlicher Moment des Akts) · 59 Wörter Sprechtext · 11:21–11:45 ===== -->
<!-- S6 (Rückgriff, ein Satz; „runs on computers that already sit on every desk“ ist unsere Begründung, kein Imas-Zitat), E8 (Briggs, ein Satz, bewusster Rückgriff auf #81; die 9 Prozent nicht), E7 („after“ liegt nicht weit hinter „before“). -->
<!-- „That gap has a catch.“ statt „But there is a catch.“: sonst klingt es nach einem Haken an der Warteliste. -->

That gap has a catch.

Remember the economist: he expects this technology to spread much faster than earlier ones. It runs on computers that already sit on every desk. A Goldman economist adds that job disruption "accelerates during cyclical slowdowns." In a bad year, it comes sooner. And in Kokotajlo's own picture, "after" does not come long after "before."

<!-- ===== Station 3 · Abschluss: kleine Auflösung · Motor · Haken 3 · 37 Wörter Sprechtext · 11:45–12:00 ===== -->
<!-- Motor hörbar: „December …“ (G4). Maschinen-Uhr steht bei 10. -->

The gap is real. It is not guaranteed. And it has an end.

December. One year for you. Ten for the machines.

So is that slow year your problem, or the most valuable thing you will own?
[MID-ROLL]

<!-- ########## STATION 4 · LÖSUNGSTEIL · „Your 2027“ · 1207 Wörter Sprechtext (Budget Gerüst 1100) · 12:00–20:27 ########## -->

<!-- ===== Station 4 · LÖSUNG · „Your 2027“ · L0 Wende (zweiter Durchlauf durch denselben Kalender) · 104 Wörter Sprechtext · 12:00–12:43 ===== -->
<!-- Hörbare Brücke; Ernte des zweiten Kalenders aus dem Hook. Maschinen-Uhr wird klein, Balken „THE GAP“, Zähler „YOUR DATES 0/5“. -->
<!-- Missverständnisse gebrochen: „mit der Maschine um die Wette laufen“ und „langsame Firmen, Behörden, Gesetze sind das Problem“. -->

[LÖSUNG]
It is the most valuable thing you will own. [pause]

Leave the machines' calendar where it hangs. Turn yours back to January. Same year. This time it's yours.

A slow year would only be your problem if you had to outrun the machines. You don't. You only have to get two things done before their work reaches your desk. Be ready. And have your say while the rules are still being written. For both, slow is good news. Slow employers, slow agencies, slow laws: this once, they are your cushion.

Your calendar gets five dates. But January comes first, and January is yours. Three moves.

<!-- ===== Station 4 · L1 Januar: deine drei Züge (persönlich zuerst, §3.3d; jeder Zug sagt, wovor er schützt, §6.5) · 270 Wörter Sprechtext · 12:43–14:35 ===== -->
<!-- Zug 1 Prüf-Rolle: B10b, D4 (fremde Änderungen prüfen), S8 (Schwarm ohne Aufsicht). Meint die Rolle, nicht das Werkzeug (Abgrenzung zu #49). -->
<!-- Zug 2 Reserve: E2 (2027 laut Basisprognose noch normaler Arbeitsmarkt), E8 (Abschwung). Keine Zahl, kein Produkt, keine Anlageberatung. -->
<!-- Zug 3 drei Fragen im Betrieb. Brücke (therefore) zu den Terminen. Wer handeln kann: du. -->

Picture a Monday in January. Your team gets its first software agent. Somebody has to check what it hands back. Raise your hand.

That is the first move: sit where the checking happens. Review the machine's work, and sign off on it. Because checking is where machines are weak today. Erdil, the skeptic, names a task they still fail at: reviewing someone else's changes without waving a mistake through. And his own swarm of agents, left unsupervised, soon gets nothing real done. Tasks may drift to the machine. Someone still has to answer for the result. This move protects you from a job made only of the tasks that leave first.

But a good seat does not help if a bad year comes first. So the second move: use the quiet year to build a reserve. If the bank is right, twenty twenty-seven is still a normal job market. You may not get a calmer year to set aside a few months of expenses. And to line up a second option: another employer, another skill. Watch one signal: the day your own employer stops hiring beginners. This move protects you from deciding in a hurry, in a downturn.

The third move costs nothing. Ask three questions at work, in writing, before the answers harden into habit. Who checks what the agent does? Who answers for it when it is wrong? And who gets the time it saves? This move protects you from rules written without you.

Now look up from your desk. The whole world faces those same three questions in twenty twenty-seven. And out there, they come with dates.

<!-- ===== Station 4 · L2 Februar · Termin 1 von 5: das Geld · Haken 4 · 119 Wörter Sprechtext · 14:35–15:24 ===== -->
<!-- F7 („by early February“, Muster der Vorjahre, Termine 2027 offen: K8), E1 (Zuwachs mit Höhepunkt im ersten Halbjahr 2027; Risiko: geringere Ausgaben), E3 (JPMorgan: danach Plateau, keine zweite Dollarzahl), E8. Wer handeln kann: Vorstände und Anleger. Keine Anlageberatung, keine Einzelaktie. -->

February. Date one of five.

By early February, as they do every winter, the biggest cloud companies lay out what they plan to spend. Those plans pay for the data centers the machines run on. Boards and investors hold this lever. You can only read it. One bank expects the surge to peak in the first half of the year. Another sees spending level off the year after.

If those plans collapse, the machines' clock slows. But a collapse also threatens a downturn, and a downturn closes your gap early.

In February, then, you learn whether the machines' clock keeps running.

And if it does, one question is left: who decides how fast that clock is allowed to run?
[MID-ROLL]

<!-- ===== Station 4 · L3 Juni · Termin 2 von 5: Genf, 21. und 22. Juni (wer das Tempo festlegt) · 210 Wörter Sprechtext + 18 Wörter Clip · 15:24–16:58 ===== -->
<!-- F1 (Palexpo, fünfter Gipfel). Gianotti nur als Einblendung („Swiss delegate: Fabiola Gianotti“, Funktion an der BAKOM-Seite prüfen, K6): gesprochen wäre es ein Name ohne Funktion, ihr Hintergrund ist nicht gesichert (§1.5). Zum Wiedereinsetzen nach Satz 1: „Switzerland has named a delegate for it: Fabiola Gianotti.“ · F3 (Altman, §1.9a: fordert Grenzen, während seine Firma im Rennen bleibt), F4 (Suleyman, Überschrift NBC, nur Karte; „pump the brakes“ NICHT verwenden), A6 (Clark, ohne Anführungszeichen), F5 (Marcus: Aufsicht wie für Medikamente). -->
<!-- Klar benannt (§1.7a): gemeinsame, überprüfbare Grenze für das Tempo. Ehrlicher Moment: ein Gipfel ist kein Vertrag. Wer handeln kann: Regierungen und Laborchefs. F10 (Kokotajlo, Karte). USA/China (F8) bewusst weggelassen. -->

June twenty-first. Date two. Geneva.

The exhibition halls of Palexpo host the fifth world summit on artificial intelligence.

Listen to who is asking for limits. The people running fastest. Sam Altman, the head of OpenAI:

<!-- C6 · Sam Altman bei a16z (oXqDllZfe5g, Kapitel 05:13/09:00), ~7 s, gelb, Altman sparsam. Wortlaut nur aus automatischem Transkript: am Video prüfen (K4). Fällt dort der „mismatch“-Satz wörtlich, ist er der bessere Clip. -->
[CLIP C6]
Clip, Sam Altman: "We are going to need common limits about how fast and how far that is allowed to go."

Microsoft's Mustafa Suleyman, the man with the summer deadline, is alarmed at the pace:

Quote card, Mustafa Suleyman: "We've been boiling the frog."

Jack Clark expects outside testing to become unavoidable. And Gary Marcus, their loudest critic, wants a watchdog like the one for medicines. They fight about the ten. On the need for limits, they agree.

Then why doesn't anyone just slow down? Because they are racing each other. Whoever slows down alone, loses. Altman asks for limits while his own company keeps running. That is why this takes one table with all of them at it.

What is needed is plain: a shared limit on the pace, one that outsiders can check. Not one more declaration.

And honestly: a summit is not a treaty. Nobody has to sign anything in Geneva. Governments and lab chiefs hold this lever. But the man with the fastest clock calls a slowdown "substantially possible."

Quote card, Daniel Kokotajlo: "We have a shot."

Whatever gets settled inside the gap becomes the normal case afterwards. But a limit only helps while someone can still read the clock.

<!-- ===== Station 4 · L4 Juli · Termin 3 von 5: die Linie (prüfen, solange Menschen es noch können) · Haken 5 · 222 Wörter Sprechtext · 16:58–18:30 ===== -->
<!-- B3 (Juli: fünf Arbeitswochen, verlängerte Linie), B9 (im Bild als Karte im Original: „… challenging and expensive to find human baseliners who outperform the models.“; gesprochen als Paraphrase ohne das Fachwort), B11 (wörtlich; Beschreibung eines Falls, keine Vorhersage), D2 + B10c (heute noch nicht), A6 (rund 100 Leute, laut Clark, Paraphrase), F9 (EU-Prüfkapazität, „expected to be operational by 2027“: ein Plan). -->
<!-- C7 (Kavukcuoglu) weggelassen: Wortlaut nicht gesichert (F6/K5). Klar benannt (§1.7a): Prüfen durch Außenstehende 2027 zur Pflicht machen und bezahlen. Wer handeln kann (§11): Gesetzgeber können es verlangen, Labore können die Prüfer hereinlassen. -->

July. Date three.

This is the month that stubborn line reaches five work weeks. Watch two things. Did the machines get there? And can the testers still tell?

Because the testers are running out of people. In many fields, they write, it is now hard and expensive to find humans who still outperform the models. Think of the four who still won.

And they describe a case they cannot rule out: progress so fast that "humans are no longer able to meaningfully understand, assess, and react." Not a forecast. The case to prevent.

For now, that case is not here. In the labs' own research, people still supply most of the judgment. But with every doubling, that gets harder to hold.

A start exists. Clark says his lab moved about a hundred technical people onto safety work. Voluntary, so reversible. And the European Union plans its own test capacity for these models, expected to run by twenty twenty-seven. A plan, not yet a test bench.

So say it plainly. Testing by outsiders has to become mandatory in twenty twenty-seven, and paid for. Lawmakers can require it. Labs can open the door.

Today, people can still check the machine. That is what the gap is for.

Limits for the labs are one thing. But what about the machine that reads your job application?
[MID-ROLL]

<!-- ===== Station 4 · L5 Dezember · Termin 4 von 5: Brüssel, 2. Dezember · 115 Wörter Sprechtext · 18:30–19:18 ===== -->
<!-- F2 (Pflichten vor dem Marktzugang; Beispiele der Kommission: Bewerbungen sortieren, Kreditwürdigkeit, Prüfungen; Risikoprüfung, Protokolle, menschliche Aufsicht; Beschwerde möglich; Termin einmal verschoben, G10). Nicht behauptet: dass jedes laufende System geprüft ist, nichts über andere Länder (nur offene Frage „copy. Or ignore.“). Vor Release prüfen: K11. Wer handeln kann: Behörden und Anbieter. -->

December second. Date four. Brussels.

From this day, the European Union puts strict duties on systems that help decide about people. Software that sorts job applications. That scores your credit. That grades exams. Before such a system can be sold there, its makers must assess the risks, keep records, and keep a human watching. The aim: no machine decides about a person unwatched. And an ordinary person can file a complaint.

It does not mean every system already running has been checked. And this date has been pushed back once already. So watch whether it holds.

And if you live somewhere else, watch it anyway. What becomes standard in Brussels, others can copy. Or ignore.

<!-- ===== Station 4 · L6 31. Dezember · Termin 5 von 5: die Wette, dann der Kernsatz · 103 Wörter Sprechtext · 19:18–20:00 ===== -->
<!-- S5 (Stichtag, nicht Urteil; Jury darf sich Monate nehmen; Aufgabe 4: neue Videospiele in Stunden lernen = Echo auf S1). Ernte „get some sleep“. Kernsatz mit „may“ (Empfehlung des Gerüsts; Jakobs Fassung mit „will“ als Alternative). -->

December thirty-first. Date five.

One question from the winter is still open: who is right, the insiders or the critic? Tonight the deadline of his bet runs out. Eight out of ten tasks. One of them should sound familiar: learning new video games within hours. From tonight, a jury can settle it. It may take them months.

You don't have to wait for the verdict. The machines' ten years are disputed. Your one year is not.

So take the insider's advice. Get some sleep. Then mark five dates. [pause]

The machines may move ten years. The world will move one. That gap is yours.

<!-- ===== Schlussbild · Abo-Aufruf 2 + Kurs-Satz (fester Wortlaut §3.8) · 50 Wörter Sprechtext · 20:00–20:21 ===== -->

This channel exists for one reason: so that the arrival of superintelligence goes well for everybody, on the machines' clock and on yours. Want that too? Then subscribe.

Want to learn how films like this are made? I will share my knowledge soon. The waitlist is in the pinned comment.

<!-- ===== Schlussbild · letzte Zeile (Bild statt Kurs-Satz als letzter Satz, §3.8; nach Vorbild #98; ohne Verlust streichbar) · 14 Wörter Sprechtext · 20:21–20:27 ===== -->
<!-- Danach 15 s Endcards, Musik und Bild laufen weiter. Zeiger auf den stärksten Halter der Familie „Dein Alltag in der Zukunft“ (§15.5) gehört in den Endscreen; welcher Film das ist, lag dem Texter nicht vor. -->

Their clock is already running. Yours turns one page at a time. Sleep well.
