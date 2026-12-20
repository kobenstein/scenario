# Bindungskurven über den Skripten – 8 starke vs. 8 schwache Filme

Stand 2026-12-09 · Daten: `api_pro_film.json` (Retention, 100 Messpunkte je Film), `master.csv` · Rohzahlen: `bindung-skript.json`

## Auswahl und Methode

- **Stark (eng_7t, absteigend):** #74 (127.468), #22 (66.344), #20 (48.088), #25 (28.421), #23 (25.375), #71 (23.253), #31 (18.612), #79 (15.854).
- **Schwach (eng_7t, aufsteigend):** #2 (324), #65 (368), #17 (375), #7 (479), #9 (533), #19 (625), #16 (691), #11 (699).
- Ausgeschlossen: #72, #90 (Vorgabe) und #77 (2 Tage alt). #79 ist erst 6 Tage alt, sein eng_7t also noch nicht ganz vollständig – er liegt trotzdem klar in den Top 8.
- **Zeitachse:** Für alle 16 Filme gibt es Wort-Zeitstempel (`timing.json`, aus denen auch die SRT-Untertitel erzeugt werden). Acht liegen im Repo, acht im Projektordner (`film-…/audio/timing.json`). Deshalb war **keine Schätzung über die Wortposition nötig**: Alle Zeiten sind gemessen, nicht „ungefähr“. Die Länge stimmt bei 15 Filmen auf ±1 s mit dem Video überein. Ausnahme ist #7: Das Video ist 12 s länger als das Ton-Timing (vermutlich die Endkarte). Dort können die Zeiten bis zu 12 s danebenliegen.
- **Auflösung:** Ein Retention-Punkt entspricht 1 % der Laufzeit, also 5–7 s. Zitate stammen aus dem Satz, der im steilsten 1-%-Schritt läuft. Eine Abweichung um einen Satz ist möglich.
- **Abfall „über den normalen Schwund hinaus“:** Ich habe pro Film eine Potenzkurve an die Bindung von 0:30 bis zum Sprechende angepasst. Gemessen wird der Abfall in einem 5-%-Fenster minus dem Abfall, den die Kurve dort erwarten lässt (Spalte „über normal“). Abfälle nach 0:30 im Einstieg (#22, #2, #9, #11) bleiben drin, weil sie echt sind.
- **Muster-Zählung:** Für jedes Ereignis wird der Abfall in den 15 s danach gegen den Abfall davor und danach (lokale Basis) verglichen. „Auffällig“ heißt: oberhalb des 75. Perzentils aller 15-s-Fenster desselben Films. Per Zufall wären also 25 % der Ereignisse auffällig. Zur Gegenprobe habe ich alles auch mit der Potenzkurve als Basis gerechnet. Wo die Ergebnisse auseinandergehen, steht das dabei.
- **Wichtige Einschränkung:** Die schwachen Filme haben nur 900–2.200 Aufrufe. Ein Prozentpunkt sind dort etwa 10 Zuschauer, die Kurven sind entsprechend verrauscht. Die starken Filme laufen zu 81–95 % über die Startseite, die schwachen zu 55–87 %. Ihr Publikum ist also ein anderes. Der Unterschied nach eng_7t kommt vor allem von Klickrate und Ausspielung (CTR stark 5,2–8,8 %, schwach 2,1–4,9 %), nicht von der Bindung.

## Überblick

| Nr | Gruppe | Titel | 0:10 | 0:30 | 0:60 | Sprechende | Ende | Lösungsteil ab | Halt dort |
|---|---|---|---|---|---|---|---|---|---|
| 74 | stark | Your Life in 2050 If We Get AI Right | 91,2 % | 75,3 % | 66,6 % | 23,9 % (10:00) | 13,7 % | 9:28 | 29,1 % |
| 22 | stark | The Singularity Was Predicted for This Friday | 90,3 % | 71,5 % | 48,5 % | 16,1 % (7:58) | 10,0 % | 4:18 | 26,9 % |
| 20 | stark | The First Generation That Won't Grow Old | 91,7 % | 74,8 % | 55,1 % | 20,5 % (10:25) | 15,9 % | 8:16 | 25,3 % |
| 25 | stark | AI Is Taking Jobs in This Order | 90,7 % | 68,1 % | 52,3 % | 18,2 % (10:52) | 11,7 % | 9:07 | 29,8 % |
| 23 | stark | A Day in 2037 With Superintelligence | 92,7 % | 78,4 % | 66,5 % | 20,2 % (10:04) | 12,6 % | 6:17 | 33,1 % |
| 71 | stark | MIT's 12 Possible Endings for AI | 92,4 % | 75,0 % | 68,2 % | 24,9 % (11:28) | 14,2 % | 9:53 | 36,6 % |
| 31 | stark | Superhuman AI Is Coming Next Year | 91,5 % | 73,0 % | 61,8 % | 22,0 % (10:46) | 14,1 % | 8:20 | 27,9 % |
| 79 | stark | Your Life in 2050 If We Get AI Wrong | 92,4 % | 77,1 % | 68,4 % | 19,9 % (10:38) | 13,1 % | 8:32 | 34,4 % |
| 2 | schwach | The Plan to Give Everyone a Share of AI | 87,7 % | 70,2 % | 54,6 % | 32,6 % (8:43) | 27,8 % | 4:30 | 44,7 % |
| 65 | schwach | AI Can Now Call You in Your Mom's Voice | 92,4 % | 66,5 % | 56,0 % | 20,9 % (9:54) | 12,2 % | 8:10 | 26,6 % |
| 17 | schwach | The Rules Written for an AI's Mind | 92,5 % | 72,0 % | 63,8 % | 34,4 % (9:27) | 26,1 % | 7:48 | 36,6 % |
| 7 | schwach | AI Is About to Hit the Limits of Physics | 88,6 % | 69,4 % | 63,4 % | 25,6 % (11:40) | 13,1 % | 7:32 | 38,4 % |
| 9 | schwach | One Person With AI Now Does the Work of a Company | 91,4 % | 72,1 % | 54,3 % | 25,1 % (9:56) | 15,2 % | 5:58 | 35,8 % |
| 19 | schwach | How to Survive the AI Crash | 88,8 % | 68,6 % | 57,5 % | 23,3 % (10:08) | 16,0 % | 6:39 | 33,3 % |
| 16 | schwach | AI Is Speeding Up Science | 88,3 % | 74,7 % | 65,1 % | 31,9 % (8:28) | 19,5 % | 5:55 | 43,7 % |
| 11 | schwach | AI Is Making Us Dumber. It Doesn't Have to. | 90,7 % | 66,7 % | 43,7 % | 16,1 % (10:42) | 9,7 % | 7:37 | 21,1 % |

**Mittel stark:** 0:10 = 91,6 % · 0:30 = 74,2 % · 0:60 = 60,9 % · Lösungsteil ab Ø 8:01 mit Ø 30,4 % Halt (Ø 41 % derer, die bei 0:30 noch da waren)

**Mittel schwach:** 0:10 = 90,0 % · 0:30 = 70,0 % · 0:60 = 57,3 % · Lösungsteil ab Ø 6:46 mit Ø 35,0 % Halt (Ø 50 % derer, die bei 0:30 noch da waren)

(Die Werte von 0:10 bis 0:60 sind aus den API-Punkten interpoliert und weichen von `ret30`/`ret60` in `master.csv` um bis zu 1 pp ab.)

## Die 16 Filme im Einzelnen

### #74 Your Life in 2050 If We Get AI Right (stark, eng_7t 127.468, 10:20 min)

**Erste 30 s:** Du-Szene in der Zukunft: „This is your life in twenty fifty. If we get A.I. right.“ Enkelin mit altem Wecker.  
Halt: 0:10 **91,2 %** · 0:30 **75,3 %** · 0:60 **66,6 %**  
Versprechen (0:30): „what else about your life today will she refuse to believe?“  
Eingelöst (0:34): Sofort: „You open the front door“ – Straße ohne Autos, Apfelbäume

| Abfall | pp | über normal | steilster Schritt | Skriptstelle | Baustein | Vermutung |
|---|---|---|---|---|---|---|
| 9:30–10:01 | −5,6 | 5,0 | 9:55 (−3,6) | „Want superintelligence to go well for all of us? Then subscribe.“ | Abo-Aufruf Ende / Schluss | Kanal-Satz und Abo-Aufruf kündigen das Ende an; die Schlusspointe (Wecker klingelt) sehen viele nicht mehr. |
| 4:08–4:39 | −6,2 | 4,5 | 4:08 (−3,4) | „This channel exists for one reason: so that the arrival of superintelligence goes well…“ | Abo-Aufruf Mitte (4:06) | Erster Abo-Aufruf reißt mitten im Szenenfluss heraus; steilster Einzelschritt (3,4 pp) außerhalb des Endes. |
| 7:08–7:39 | −2,9 | 2,1 | 7:08 (−1,8) | „Last weekend, she was in orbit. Not as an astronaut.“ | Szenen-Höhepunkt, danach Experten-Zahl | Mondstadt/Orbit ist der fantastischste Moment; direkt danach ein Meta-Einschub („the same lab chief put a number…“). Wer den Höhepunkt gesehen hat, geht. |

**Anstiege:** 4:02 (+0,8 pp) „The first sign came in your day: parts of Australia already…“: Echter Gegenwartsbeleg in der Zukunftsszene; kleiner Anstieg (+0,8), direkt danach der Abo-Aufruf.

**Lösungsteil:** ab **9:28** („None of it was a gift from the machines …“), dort sehen noch **29,1 %** zu (39 % derer von 0:30). Der ganze Film ist das gute Szenario (ab 0:00); der Teil „wie es dazu kam“ (Labs, Regierungen, Wähler) beginnt erst 9:27.

### #22 The Singularity Was Predicted for This Friday (stark, eng_7t 66.344, 8:15 min)

**Erste 30 s:** Datums-Behauptung: „The singularity was predicted for this Friday.“ Formel aus Science 1960, „you were born ahead of schedule“.  
Halt: 0:10 **90,3 %** · 0:30 **71,5 %** · 0:60 **48,5 %**  
Versprechen (0:41): „So what bent the first line? Whatever it was, it can help steer the second one.“  
Eingelöst (1:55): Erste Antwort „more choices“

| Abfall | pp | über normal | steilster Schritt | Skriptstelle | Baustein | Vermutung |
|---|---|---|---|---|---|---|
| 0:40–1:04 | −21,6 | 7,8 | 0:45 (−11,6) | „Whatever it was, it can help steer the second one.“ | Übergang Hook → Erklärung | Hook endet, der Film erklärt Bevölkerungswachstum („a loop“) statt KI; 11,6 pp in einem Schritt – größter Einzelabfall aller 8 starken Filme. |
| 7:35–8:00 | −2,3 | 1,8 | 7:45 (−0,8) | „This Friday, the formula says infinity.“ | Abo-Aufruf Ende / Schluss | Abo-Aufruf bei 7:35, danach Schlussbild – normales Ende. |
| 5:12–5:37 | −2,0 | 1,2 | 5:12 (−0,8) | „The first line bent when more choices reached billions of families.“ | Abo-Aufruf Mitte (≈5:00) | Abfall direkt nach „If you want that too, subscribe.“ |

**Anstiege:** keine nennenswerten (unter +0,8 pp).

**Lösungsteil:** ab **4:18** („So the measuring has to grow …“), dort sehen noch **26,9 %** zu (38 % derer von 0:30). „See the road / Many hands / birthday rule“: messen, offen prüfen, viele Hände steuern.

### #20 The First Generation That Won't Grow Old (stark, eng_7t 48.088, 10:32 min)

**Erste 30 s:** Du-Behauptung: „You could be part of the first generation that won't grow old.“ Großeltern, erste Verjüngungs-Behandlung im Auge.  
Halt: 0:10 **91,7 %** · 0:30 **74,8 %** · 0:60 **55,1 %**  
Versprechen (0:30): „If this works, who gets there in time?“  
Eingelöst (0:38): „It's a race“ + Uhr (3 → 12 Monate pro Jahr)

| Abfall | pp | über normal | steilster Schritt | Skriptstelle | Baustein | Vermutung |
|---|---|---|---|---|---|---|
| 6:38–7:10 | −3,9 | 3,0 | 6:44 (−3,1) | „But nine in ten drugs that reach a first human trial still fail.“ | Relativierung / Gegenstimme | Das Versprechen wird gedämpft (Skeptiker, Fehlschlag-Quote); kurz davor ein Anstieg bei „KI entwirft Medikamente“. |
| 9:54–10:26 | −2,9 | 2,4 | 10:19 (−1,5) | „That is what this channel is for… Want that too? Then subscribe.“ | Abo-Aufruf Ende | Letzter Satz ist der Abo-Aufruf – natürliches Ende. |
| 5:35–6:07 | −3,2 | 2,1 | 5:48 (−1,2) | „The eye was the easy start… Next, the liver.“ | Abo-Aufruf Mitte (≈5:35) | Abfall direkt nach „Want that too? Then subscribe.“ |

**Anstiege:** 6:32 (+1,7 pp) „Artificial intelligence is coming at the illnesses too…“: KI (Titelthema des Kanals) kehrt nach langem Biologie-Teil zurück; Zitatkarte Q2. +1,7 pp, danach sofort der größte Abfall.

**Lösungsteil:** ab **8:16** („is a gene therapy …“), dort sehen noch **25,3 %** zu (34 % derer von 0:30). Preis-Teil „a price tag, four decisions“ (Insulin-Patent, Patentpools, Pauschalpreis).

### #25 AI Is Taking Jobs in This Order (stark, eng_7t 28.421, 11:02 min)

**Erste 30 s:** „There will be a last human job.“ + Du-Aufgabe („Think of something you did at work last week“), Dominosteine.  
Halt: 0:10 **90,7 %** · 0:30 **68,1 %** · 0:60 **52,3 %**  
Versprechen (0:19): „So which human job falls last? It's not the one you'd guess.“  
Eingelöst (1:17): Countdown startet „Number ten“ (1:17); Platz 1 bei 8:24

| Abfall | pp | über normal | steilster Schritt | Skriptstelle | Baustein | Vermutung |
|---|---|---|---|---|---|---|
| 9:16–9:49 | −4,5 | 4,0 | 9:29 (−1,1) | „It protects you from being the task that gets automated…“ | Lösungsteil-Liste nach aufgelöstem Countdown | Platz 1 ist verraten (8:24); die Fünf-Punkte-Liste danach hat keine offene Frage mehr. |
| 6:17–6:50 | −4,4 | 3,6 | 6:17 (−3,2) | „A.I. can already explain anything, at any hour, in any language.“ | Sprungziel nach Frage (Platz 5) | Unmittelbar davor +2,4 pp bei „what's left that they can't touch?“ – Zuspringer landen hier und gehen wieder. |
| 10:16–10:49 | −3,8 | 3,4 | 10:36 (−1,1) | „So the last human job isn't waiting at the end of the row.“ | Schluss (Gates-Clip, Jakob-O-Ton, Abo) | Normales Ende. |

**Anstiege:** 6:11 (+2,4 pp) „what's left that they can't touch? Number five.“: Frage + nächster Platz im Countdown (+2,4). · 8:23 (+1,8 pp) „So what's left when even the doing is gone?“: Frage direkt vor Platz 1 (+1,8). · 6:04 (+1,2 pp) „So far, the data shows fewer hires, not mass layoffs.“: Vor der Frage zu Platz 5 (+1,2). · 3:52 (+0,8 pp) „Surely the creative work is safe?“: Frage + Platz 7 (+0,8). · 1:13 (+0,8 pp) „And yet, he's still here. Ten kinds of work.“: Countdown-Ankündigung (+0,8).

**Lösungsteil:** ab **9:07** („So how do you stay on the right side …“), dort sehen noch **29,8 %** zu (44 % derer von 0:30). „Wie bleibst du auf der richtigen Seite“: Urteil, Anleiten, Vertrauen, Hände+Kopf, Lernen in Stufen.

### #23 A Day in 2037 With Superintelligence (stark, eng_7t 25.375, 10:20 min)

**Erste 30 s:** Du-Szene: „Your twenty thirty-seven has already started.“ 6:15 Uhr, Klinik meldet Fund im Scan – früh genug.  
Halt: 0:10 **92,7 %** · 0:30 **78,4 %** · 0:60 **66,5 %**  
Versprechen (0:27): „So why did it go well?“  
Eingelöst (5:22): Frage kehrt wörtlich beim Abendessen zurück (5:22), Antworten ab 6:17

| Abfall | pp | über normal | steilster Schritt | Skriptstelle | Baustein | Vermutung |
|---|---|---|---|---|---|---|
| 5:04–5:35 | −4,7 | 3,1 | 5:29 (−3,0) | „‚Why did it go well?‘ she reads. Then she looks up.“ | Wechsel Alltagsszenen → Erklär-Dialog | Kernfrage wird gestellt (+1,1 pp kurz davor), danach beginnt Erklärung – wer nur die Szenen wollte, geht. |
| 9:18–9:49 | −1,9 | 1,3 | 9:18 (−0,6) | „She fell asleep halfway through a question about what's inside a black hole.“ | Schluss (Tagesende) | Ende angekündigt durch Uhrzeit 22:30. |
| 7:33–8:04 | −2,2 | 1,3 | 7:45 (−0,6) | „So towns and countries bought it for everyone, the way they once built libraries.“ | Politik-Erklärung im Dialog | Erklärteil mit Finanzierung/Politik; kleiner Abfall. |

**Anstiege:** 5:22 (+1,1 pp) „One question, and her tutor wouldn't answer it.“: Rückkehr der Hook-Frage – vermutlich Zuspringer.

**Lösungsteil:** ab **6:17** („Because people got stubborn …“), dort sehen noch **33,1 %** zu (42 % derer von 0:30). Frage „Why did it go well?“ ab 5:06 (40 %), erste Antwort 6:17. Ganzer Film ist positives Szenario.

### #71 MIT's 12 Possible Endings for AI (stark, eng_7t 23.253, 11:47 min)

**Erste 30 s:** „Max Tegmark wrote down twelve endings for AI. You will wake up in one of them.“ Drei Kurz-Morgen.  
Halt: 0:10 **92,4 %** · 0:30 **75,0 %** · 0:60 **68,2 %**  
Versprechen (0:15): „So which ending are we heading for?“  
Eingelöst (0:53): Countdown beginnt „Start with the worst“ (0:53); Antwort 9:52

| Abfall | pp | über normal | steilster Schritt | Skriptstelle | Baustein | Vermutung |
|---|---|---|---|---|---|---|
| 10:50–11:26 | −4,6 | 4,0 | 11:19 (−1,5) | „It's being decided this year.“ | Schluss (Tegmark-Clip, Abo) | Normales Ende. |
| 9:54–10:29 | −4,3 | 3,6 | 10:01 (−1,4) | „After July's breakout, OpenAI's Sam Altman said:“ | Lösungsteil nach aufgelöstem Countdown + O-Ton | Platz 1 ist gezeigt (8:47); „Schalter“-Teil mit Altman-Clip hat keine offene Liste mehr. |
| 5:04–5:39 | −4,8 | 3,2 | 5:04 (−3,4) | „Tegmark's name for that: the Enslaved God.“ | Wechsel dunkle → helle Enden + Abo-Aufruf Mitte (5:37) | „That was the dark end of the list“ schließt eine Etappe; der Abo-Aufruf folgt 30 s später. |

**Anstiege:** 7:32 (+1,0 pp) „And that chip tracking from the surveillance ending?“: Rückverweis auf früheres Ende (+1,0). · 4:57 (+0,6 pp) „From here on, you live. The question is how.“: Etappenwechsel mit neuem Versprechen (+0,6).

**Lösungsteil:** ab **9:53** („No single one yet …“), dort sehen noch **36,6 %** zu (49 % derer von 0:30). „Schalter“: Tempo, Chips, gemeinsame Regeln, Besitz – plus Rat „Ask which ending it pushes us toward“. Bestes Ende bereits ab 8:47 (39 %).

### #31 Superhuman AI Is Coming Next Year (stark, eng_7t 18.612, 11:05 min)

**Erste 30 s:** Du-Behauptung: „You may be using one of the last A.I. models designed by human minds.“ 9 von 10 Code-Änderungen von KI.  
Halt: 0:10 **91,5 %** · 0:30 **73,0 %** · 0:60 **61,8 %**  
Versprechen (0:28): „how close is A.I. to building its successor with no one at the controls?“  
Eingelöst (0:30): Sofort Teilantwort („Close enough … 2027“), Leiter ab 0:58, Bilanz 10:01

| Abfall | pp | über normal | steilster Schritt | Skriptstelle | Baustein | Vermutung |
|---|---|---|---|---|---|---|
| 5:32–6:06 | −4,4 | 3,1 | 5:32 (−3,7) | „Tao Lin again, the Anthropic researcher, asked what people most need to understand:“ | Langer Interview-Clip (33 s) | Längster O-Ton der Stichprobe, Sprecher wenig bekannt; davor zwei kleine Anstiege. |
| 3:39–4:13 | −5,1 | 2,9 | 3:53 (−1,5) | „that decides one thing: how much time is left to agree on the rules.“ | Abo-Aufruf Mitte (3:36) + Messmethoden-Erklärung | Abo-Aufruf, dann Evaluatoren/Verdopplungszeiten. |
| 10:12–10:45 | −2,0 | 1,5 | 10:38 (−0,6) | „That's the last rung. And it's still ours.“ | Schluss/Abo | Normales Ende. |

**Anstiege:** 5:19 (+1,1 pp) „Their date marks one machine: a superhuman A.I. researcher.“: Titel-Versprechen wird konkret (+1,1, dann +0,9).

**Lösungsteil:** ab **8:20** („So who holds the last rung …“), dort sehen noch **27,9 %** zu (38 % derer von 0:30). Monitor, externe Prüfer, vorher vereinbarter Stopp, „who can call a stop?“ an Abgeordnete.

### #79 Your Life in 2050 If We Get AI Wrong (stark, eng_7t 15.854, 10:55 min)

**Erste 30 s:** Du-Szene: „This is your life in twenty fifty. If we get A.I. wrong.“ Leere Straße, Wecker auf der Fahrbahn.  
Halt: 0:10 **92,4 %** · 0:30 **77,1 %** · 0:60 **68,4 %**  
Versprechen (0:30): „So how does a street like yours end up empty?“  
Eingelöst (0:38): Sofort „Through a bet“ – Revolver, 1 von 6; vier Wege ab 2:01

| Abfall | pp | über normal | steilster Schritt | Skriptstelle | Baustein | Vermutung |
|---|---|---|---|---|---|---|
| 10:03–10:35 | −9,6 | 9,0 | 10:16 (−3,8) | „Want to learn how films like this are made? The waitlist is in the pinned…“ | Abo-Aufruf + Kurs-Warteliste + Teaser auf #74 | Block aus Abo (1,3 pp), Warteliste (1,9 pp) und Teaser (3,8 pp im Schritt danach) – größter Spät-Abfall aller starken Filme; vom Filmende nicht trennbar. |
| 6:40–7:12 | −4,8 | 3,7 | 6:40 (−3,9) | „Elon Musk has put the chance of annihilation at about twenty percent.“ | Kapitelwechsel zu Akteuren + O-Ton | Vom Szenario zu „wer hält den Revolver“; davor +1,3 pp bei einer Frage. |
| 9:30–10:03 | −2,4 | 1,8 | 9:43 (−0,6) | „One bullet in six. Nobody asked you to sit at the table.“ | Schluss: Rückkehr in die Gegenwart | Appell-Teil („your work, your vote, your voice“). |

**Anstiege:** 6:33 (+1,3 pp) „So why would anyone keep spinning the cylinder?“: Frage-Cliffhanger (+1,3), danach steilster Einzelschritt (3,9 pp).

**Lösungsteil:** ab **8:32** („Now look at the revolver again …“), dort sehen noch **34,4 %** zu (45 % derer von 0:30). „Five chambers are empty“, nicht abdrücken, 77 % für Verlangsamung, Gegenwart.

### #2 The Plan to Give Everyone a Share of AI (schwach, eng_7t 324, 8:50 min)

**Erste 30 s:** Du-Szene: „Your phone buzzes. Not a bill. Not a paycheck. A share.“ Anthropic-Zusage, Musk-Versprechen.  
Halt: 0:10 **87,7 %** · 0:30 **70,2 %** · 0:60 **54,6 %**  
Versprechen (0:28): „Let me show you how it could reach every person on Earth. With a plan…“  
Eingelöst (4:30): „So here's the plan.“ erst bei 4:30

| Abfall | pp | über normal | steilster Schritt | Skriptstelle | Baustein | Vermutung |
|---|---|---|---|---|---|---|
| 0:32–0:58 | −14,2 | 7,2 | 0:42 (−5,9) | „That slice can climb as its value climbs, if its board agrees.“ | Hook → Erklärung mit Einschränkungen | Konditionale Details („if its board agrees“, „promises, not contracts“) statt Plan; 5,9 pp in einem Schritt. |
| 8:18–8:45 | −4,4 | 4,0 | 8:39 (−2,2) | „We just have to agree, now, how to share what's coming.“ | Schluss | Normales Ende (kein Abo-Aufruf). |
| 4:30–4:57 | −3,9 | 3,2 | 4:30 (−2,2) | „So here's the plan. Plant a share for everyone, now…“ | Beginn Lösungsteil, Sprungziel | Davor +1,4 pp – Zuspringer landen beim Plan und gehen wieder. |

**Anstiege:** 4:25 (+1,4 pp) „Not each of us. All of us, together.“: Pointe vor dem Plan (+1,4). · 6:43 (+1,0 pp) „Only the people of one rich country? Step three: harvest.“: Frage + nächste Stufe (+1,0).

**Lösungsteil:** ab **4:30** („So here's the plan …“), dort sehen noch **44,7 %** zu (64 % derer von 0:30). Pflanzen – wachsen – ernten (Fonds, gleicher Anteil für alle).

### #65 AI Can Now Call You in Your Mom's Voice (schwach, eng_7t 368, 10:11 min)

**Erste 30 s:** Titel als erster Satz: „A.I. can now call you and sound exactly like your mom.“ 8 Mrd. Verluste, Du-Szene am Ende.  
Halt: 0:10 **92,4 %** · 0:30 **66,5 %** · 0:60 **56,0 %**  
Versprechen (0:21): „So what still protects your mother?“  
Eingelöst (0:59): „five steps … One, it cannot“ (0:55), Schritt 1 ab 0:59; Schritt 5 ab 6:39

| Abfall | pp | über normal | steilster Schritt | Skriptstelle | Baustein | Vermutung |
|---|---|---|---|---|---|---|
| 3:34–4:04 | −6,1 | 4,4 | 3:34 (−4,9) | „In Canada, a woman in her eighties saw her prime minister in a video…“ | Kapitelwechsel Schritt 3 (Fall-Beispiel) | Davor zweimal +1,0 pp („And they take a third step“) – Sprungziel; danach Fallgeschichte. |
| 7:44–8:15 | −3,2 | 2,5 | 7:44 (−2,2) | „That's a lobby speaking, so test it.“ | O-Ton Bankenverband + Bank-Details | Formular-/Bank-Bürokratie; davor +1,7 pp beim Clip. |
| 8:52–9:22 | −2,4 | 1,9 | 8:58 (−1,0) | „If that holds up, it is an early glimpse of superintelligence…“ | Exkurs Studie | Exkurs weg vom Mutter-Szenario. |

**Anstiege:** 7:38 (+1,7 pp) „The banks' own lobby group told the same Senate hearing…“: O-Ton-Ankündigung (+1,7). · 3:22 (+1,0 pp) „And still, the panicked call is not where the biggest losses are.“: Wendung + „third step“ (+1,0 zweimal). · 9:22 (+1,0 pp) „And then the same for yourself.“: Rückkehr zur Du-Schlussszene (+1,0).

**Lösungsteil:** ab **8:10** („Because a copy needs an original …“), dort sehen noch **26,6 %** zu (40 % derer von 0:30). Schutz-Schritte laufen ab 0:59 (56 %); Synthese „trust has to move … to what you have agreed“ ab 8:09.

### #17 The Rules Written for an AI's Mind (schwach, eng_7t 375, 9:43 min)

**Erste 30 s:** Thema statt Behauptung: „This is Claude's constitution … In ten minutes.“ „these pages aren't for you“.  
Halt: 0:10 **92,5 %** · 0:30 **72,0 %** · 0:60 **63,8 %**  
Versprechen (0:23): „Can you give a mind good values... with words?“  
Eingelöst (8:28): Antwort „Partly.“ erst bei 8:28; Beispiele ab 0:32

| Abfall | pp | über normal | steilster Schritt | Skriptstelle | Baustein | Vermutung |
|---|---|---|---|---|---|---|
| 5:15–5:44 | −3,4 | 2,3 | 5:15 (−2,1) | „What happens in a real test?“ | Kapitelwechsel (Dokument → Experiment) | Neues Kapitel L6 mit Versuchsaufbau. |
| 3:24–3:53 | −3,0 | 1,3 | 3:24 (−1,1) | „Grabbing power illegitimately used to need many hands.“ | Erklärung (historisches Prinzip) | Abstrakte Begründung. |
| 6:25–6:54 | −1,8 | 1,0 | 6:25 (−0,7) | „It forced a choice between failing and causing harm.“ | Relativierung | Einschränkungen der eigenen Tests. |

**Anstiege:** keine nennenswerten (unter +0,8 pp).

**Lösungsteil:** ab **7:48** („Could the rules be written differently …“), dort sehen noch **36,6 %** zu (51 % derer von 0:30). Andere Regelwerke, Bürgerbeteiligung, „Paper alone isn't enough“.

### #7 AI Is About to Hit the Limits of Physics (schwach, eng_7t 479, 12:09 min)

**Erste 30 s:** Abstrakte Frage: „Can superintelligence grow forever?“ – nur 28 gesprochene Wörter in 30 s (Tesla-Clip ab 0:16).  
Halt: 0:10 **88,6 %** · 0:30 **69,4 %** · 0:60 **63,4 %**  
Versprechen (0:41): „What can grow forever, and what can't?“ + „In the next ten minutes: …“  
Eingelöst (0:56): „First, the wall.“

| Abfall | pp | über normal | steilster Schritt | Skriptstelle | Baustein | Vermutung |
|---|---|---|---|---|---|---|
| 10:34–11:11 | −4,0 | 3,4 | 10:34 (−1,7) | „Picture it for yourself. A warm home. Food on the table.“ | Du-Szene im Lösungsteil, kurz vor Ende | Bild bleibt allgemein; Ende spürbar nah. |
| 5:35–6:12 | −4,0 | 2,7 | 5:35 (−3,8) | „Which leaves us with a puzzle.“ | Kapitelwechsel nach Sprungziel | Davor +4,0 pp bei „Tesla builds some of those batteries“ – größter Anstieg der Stichprobe; Zuspringer gehen danach. |
| 7:25–8:01 | −2,9 | 2,1 | 7:25 (−1,2) | „One planetary limit after another gives way.“ | Metaphern-Szenario (Ofen/Ring) | Abstraktes Gedankenspiel. |

**Anstiege:** 5:28 (+4,0 pp) „And Tesla builds some of those batteries. So the goal is right.“: Tesla/Musk-Bezug als Sprungziel (+4,0). · 3:02 (+1,2 pp) „But it shows something real. Our appetite has a ceiling.“: Kern-Erkenntnis (+1,2). · 6:41 (+1,0 pp) „thirty-two countries grew their economies and cut the emissions…“: Gute Nachricht mit Zahl (+1,0). · 7:10 (+1,0 pp) „So picture the same world in twenty sixty.“: Szenario-Ankündigung (+1,0).

**Lösungsteil:** ab **7:32** („In the second, abundance flows …“), dort sehen noch **38,4 %** zu (55 % derer von 0:30). „Ring“-Version 7:31, Antworten auf die vier Karten ab 7:57 (37 %).

### #9 One Person With AI Now Does the Work of a Company (schwach, eng_7t 533, 10:17 min)

**Erste 30 s:** Trend-Aussage ohne Du: „A.I.-native companies are rising.“ + Gliederung „Organ by organ“.  
Halt: 0:10 **91,4 %** · 0:30 **72,1 %** · 0:60 **54,3 %**  
Versprechen (0:17): „How is that even possible?“ + „the one question that decides who gets to have one“  
Eingelöst (0:34): „First, the memory.“; die Kernfrage erst 5:33

| Abfall | pp | über normal | steilster Schritt | Skriptstelle | Baustein | Vermutung |
|---|---|---|---|---|---|---|
| 5:52–6:23 | −5,1 | 4,2 | 5:52 (−3,0) | „I don't know which one we'll get. Nobody does.“ | Ich-Satz / offene Frage am Kapitelende | Davor +2,3 pp bei „which world would you build?“ – Sprungziel; danach Ich-Meinung. |
| 0:31–1:02 | −17,0 | 2,5 | 0:43 (−7,2) | „When someone leaves, a piece of the company leaves with them.“ | Hook → Erklärung | Gliederung abgearbeitet wie ein Vortrag; 7,2 pp in einem Schritt. |
| 2:59–3:30 | −3,9 | 1,9 | 3:24 (−1,1) | „In an A.I.-native company, that's where the people stand.“ | Metapher-Erklärung (Dirigent) | Erklärung ohne neue Spannung. |

**Anstiege:** 5:46 (+2,3 pp) „If you could decide, which world would you build?“: Du-Frage (+2,3).

**Lösungsteil:** ab **5:58** („So how do many people learn to conduct …“), dort sehen noch **35,8 %** zu (50 % derer von 0:30). Mentoren, billige Werkzeuge, geteilte Firmen-Gedächtnisse.

### #19 How to Survive the AI Crash (schwach, eng_7t 625, 10:18 min)

**Erste 30 s:** Titel als erster Satz: „Here's how to survive the artificial intelligence crash.“ 2 Billionen an einem Tag, „Five things“.  
Halt: 0:10 **88,8 %** · 0:30 **68,6 %** · 0:60 **57,5 %**  
Versprechen (0:22): „So which ones do you already have?“ (fünf Schutzmaßnahmen)  
Eingelöst (2:43): Erste Schutzmaßnahme 2:43, fünfte ≈8:10

| Abfall | pp | über normal | steilster Schritt | Skriptstelle | Baustein | Vermutung |
|---|---|---|---|---|---|---|
| 9:35–10:06 | −4,0 | 3,5 | 9:53 (−1,3) | „This channel will keep walking this road with you, one honest step at a time.“ | Schluss/Abo | Normales Ende. |
| 6:17–6:48 | −2,9 | 2,1 | 6:42 (−0,9) | „But the great crashes of the past left something behind: safety nets.“ | Abo-Aufruf Mitte (6:32) + Rückblende 1930er | Abo, dann Geschichtsteil. |
| 3:55–4:26 | −3,2 | 1,6 | 4:20 (−1,3) | „And if the fall keeps going, it reaches paychecks.“ | Erklärung + Dotcom-Rückblende | Erklärteil zwischen Schutzmaßnahmen. |

**Anstiege:** 5:58 (+1,1 pp) „Not in the boom. In the hangover.“: Pointe (+1,1).

**Lösungsteil:** ab **6:39** („But the great crashes of the past left something behind …“), dort sehen noch **33,3 %** zu (49 % derer von 0:30). Persönliche Schutzmaßnahmen ab 2:43 (46 %); gemeinsame Sicherheitsnetze ab 6:39.

### #16 AI Is Speeding Up Science (schwach, eng_7t 691, 8:45 min)

**Erste 30 s:** Großes Versprechen: „a hundred years of progress… in ten.“ „So we checked … Is it?“  
Halt: 0:10 **88,3 %** · 0:30 **74,7 %** · 0:60 **65,1 %**  
Versprechen (0:21): „Not whether it's done. Whether it's starting. Is it?“  
Eingelöst (0:24): Sofort Krebsimpfstoff (0:24); Bilanz 7:57

| Abfall | pp | über normal | steilster Schritt | Skriptstelle | Baustein | Vermutung |
|---|---|---|---|---|---|---|
| 8:03–8:29 | −4,4 | 3,8 | 8:24 (−1,5) | „We won't hear the century arrive. We'll notice what stopped.“ | Schluss/Abo | Normales Ende. |
| 5:31–5:57 | −4,2 | 3,3 | 5:31 (−3,4) | „Guinea worm already showed what reach looks like.“ | Rückgriff nach Kernsatz | Davor +2,7 pp bei „waiting for a cure the world already has“ – Sprungziel. |
| 2:22–2:48 | −4,9 | 2,4 | 2:43 (−1,3) | „Before it reaches a pharmacy, it has to pass tests in people.“ | Erklärung Studienphasen | Lehrbuch-Erklärung. |

**Anstiege:** 5:26 (+2,7 pp) „Most people with it are still waiting for a cure the world already has.“: Paradox-Satz (+2,7). · 5:20 (+0,9 pp) „only about one in five has been treated.“: (+0,9).

**Lösungsteil:** ab **5:55** („And reach is something people can build …“), dort sehen noch **43,7 %** zu (58 % derer von 0:30). HIV-Spritze, Lizenz+Preis vorab, „book the test“, Studien.

### #11 AI Is Making Us Dumber. It Doesn't Have to. (schwach, eng_7t 699, 11:04 min)

**Erste 30 s:** Titel-Behauptung + Experiment: „Superintelligence can make you smarter … Or it can think for you.“ Türkei-Studie.  
Halt: 0:10 **90,7 %** · 0:30 **66,7 %** · 0:60 **43,7 %**  
Versprechen (0:30): „What was the difference? Find it, and you'll know which of those students you're becoming.“  
Eingelöst (4:46): „And now you know the small difference“ erst 4:46

| Abfall | pp | über normal | steilster Schritt | Skriptstelle | Baustein | Vermutung |
|---|---|---|---|---|---|---|
| 0:33–1:06 | −22,9 | 7,8 | 0:40 (−9,1) | „In the next ten minutes: what it's already doing to us, and why…“ | Inhaltsangabe + Go-Rückblende | Ankündigung statt Inhalt, dann Rückblende; 9,1 pp in einem Schritt. |
| 9:38–10:11 | −2,4 | 2,0 | 9:51 (−0,6) | „That's a setting. And these companies can change it tomorrow.“ | Schluss-Ratschläge | Ende spürbar. |
| 4:26–4:59 | −3,0 | 1,8 | 4:46 (−0,9) | „One strong case, not the last word.“ | Relativierung | Eigene Belege werden abgeschwächt. |

**Anstiege:** 6:05 (+1,8 pp) „what happens when millions of people choose differently?“: Frage (+1,8).

**Lösungsteil:** ab **7:37** („Let's imagine twenty thirty-five …“), dort sehen noch **21,1 %** zu (32 % derer von 0:30). Zwei Versionen 2035, danach „So what can you do, starting tomorrow?“ (8:17, 20 %).

## Muster über alle 16 Filme

### A. Einstiege (0–60 s): stark vs. schwach

| Merkmal | stark (8) | schwach (8) |
|---|---|---|
| Halt 0:10 / 0:30 / 0:60 (Mittel) | 91,6 / 74,2 / 60,9 % | 90,0 / 70,0 / 57,3 % |
| Titelbehauptung ist der erste Satz | **8 von 8** | 4 von 8 (#65, #19, #16, #11) |
| Du-Szene in den ersten 30 s (Zuschauer steht in der Szene: „your street“, „your kitchen“, „you will wake up in one of them“, „think of something you did at work“) | **6 von 8** (#74, #79, #23, #20, #25, #71) | 2 von 8 (#2, #65) |
| Inhaltsangabe im Hook („In ten minutes“, „In the next ten minutes: …“, „Let me show you how“, „Organ by organ“) | **0 von 8** | **5 von 8** (#17, #7, #11, #2, #9) |
| Leitfrage gestellt (Versprechen) | 8 von 8, zwischen 0:15 und 0:41 | 8 von 8, zwischen 0:17 und 0:41 |

- Bei 0:30 liegen die starken Filme im Mittel 4 pp vorn, bei 0:60 knapp 4 pp. Die Streuung ist aber groß: #25 (stark) hat mit 68,1 % bei 0:30 weniger als sechs der schwachen Filme. Der Einstieg allein erklärt den Abstand bei eng_7t nicht. Der kommt vor allem aus Klickrate und Startseiten-Ausspielung.
- **Deutlichster Einstiegs-Effekt, unabhängig von der Gruppe:** Was nach dem Hook (0:30–0:60) kommt, entscheidet über den Verlust in dieser halben Minute.
  - Folgt eine **Erklärung oder Hintergrund**, gehen dort mehr als 15 pp verloren, und zwar in **6 von 6 Fällen**: #22 (Bevölkerungs-Schleife, −23 pp), #11 (Inhaltsangabe + Go-Rückblende, −23), #20 (Statistik „drei Monate pro Jahr“, −20), #9 („First, the memory“, −18), #25 (Kanal-Hintergrund Jakob + Zahl, −16), #2 (Bedingungen der Zusagen, −16).
  - Bleibt der Film **in der Szene oder bei einem konkreten Fall**, sind es höchstens 12 pp, in **10 von 10 Fällen**: #74, #79, #23, #71, #31, #7, #17, #16, #65, #19.
  - Die Einteilung habe ich nachträglich von Hand gemacht. Sie ist also eine Hypothese, kein Test. Die Trennung ist aber sauber, und je drei starke und drei schwache Filme liegen auf jeder Seite.
- Die Inhaltsangabe tritt nur bei schwachen Filmen auf. Ihre Wirkung ist gemischt: #11 −9,1 pp in einem Schritt direkt dahinter, #2 −5,9 pp, dagegen #7 sogar +0,9 pp. Als eigener Auslöser ist sie nicht belegt. Sie fällt aber zusammen mit einem Hook, der sich nicht als Szene, sondern als Thema vorstellt.

### B. Skript-Bausteine im Verlauf

| Baustein | in wie vielen Filmen | Ergebnis | Belastbarkeit |
|---|---|---|---|
| **Abo-Aufruf in der Mitte** („This channel exists … subscribe“) | 11 von 16 (alle 8 starken, #65, #19, #16) | In **8 von 11** Filmen ist der Abfall in den 15 s danach auffällig (Potenzkurve als Basis: 9 von 11). Im Mittel +0,85 pp mehr Abfall als normal in 15 s. Bei **6 Filmen** gehört er zu den 3 größten Abfällen (#74 mit 3,4 pp in einem Schritt, #22, #20, #71, #31, #19). Kein einziger Anstieg danach. | **Hoch** – das klarste Muster |
| **Schluss / Abo-Aufruf am Ende** | Einer der 3 größten Abfälle liegt in **12 von 16** Filmen im Schlussteil | Abfall 2–10 pp über normal. Abo-Aufruf und „Ende spürbar“ lassen sich nicht trennen. | Mittel (normales Abschalten vor dem Ende) |
| **Kurs-Satz / Warteliste** („Want to learn how films like this are made? The waitlist is in the pinned…“) | **1 von 16** (#79). Außerhalb der Stichprobe in #72, #81, #87, #88, #90 | #79: Abo −1,3 pp → Warteliste −1,9 pp → Teaser danach −3,8 pp in 6 s. Der Block von 10:04 bis 10:35 kostet 9,6 pp, der größte Spät-Abfall aller starken Filme. Bei #88 ist es der letzte Satz, ein Effekt lässt sich dort nicht abtrennen. | **Niedrig** (n = 1, liegt am Ende) |
| **Anstieg, direkt danach großer Abfall** (Sprungziel) | **10 von 16** (#20, #25, #23, #31, #79, #2, #65, #7, #9, #16) | Ein Anstieg von +1 bis +4 pp, 6–12 s später einer der 3 größten Abfälle. Wahrscheinlich springen Zuschauer per Fortschrittsbalken oder Kapitel an einen Kernsatz und gehen danach. Ein Teil der „Abfälle“ ist also Spiegelbild von Sprüngen, nicht Langeweile. | Mittel (Erklärung ist eine Vermutung) |
| **Frage-Satz / Cliffhanger-Frage** | 16 von 16, 171 Fragen nach 1:00 | Anstiege ≥ 0,8 pp genau auf einer Frage in **6 Filmen** (#25, #23, #79, #2, #9, #11). Über alle Fragen hinweg gibt es aber keinen Halte-Effekt: 30 % danach auffällig (Zufall 25 %), 11 % mit Anstieg. Die Frage zieht kurz an, hält aber nicht. | Mittel |
| **Kapitelwechsel** | 15 von 16 (114 Wechsel; #16 ohne Kapitelmarken) | 32 % auffällig (Potenzkurve: 34 %), Zufall wäre 25 %. Bei **9 Filmen** unter den 3 größten Abfällen (#22, #23, #71, #79, #2, #65, #17, #7, #9). | Schwach bis mittel |
| **Aufgelöster Countdown → Ratgeber-Liste** | 2 von 2 Countdown-Filmen (#25, #71) | Nach Platz 1 folgt ein Lösungs- oder Ratgeberteil, und dort liegt jeweils ein großer Abfall (#25 −4,5 pp, #71 −4,3 pp). Während des Countdowns gibt es Anstiege bei jedem neuen Platz (#25: 5 Anstiege). | Mittel (n = 2) |
| **Relativierung** („not the last word“, „promises, not contracts“, „nine in ten … fail“, „Anthropic's own tests“) | unter den Top-Abfällen in **4 Filmen** (#20, #2, #17, #11; davon 1 stark) | Plausibel: Das Versprechen wird zurückgenommen. | Schwach (nur von Hand gezählt) |
| **Interview-Clip / O-Ton** | 11 von 16 (39 Clips) | Im Schnitt **kein** Effekt: 23 % auffällig (Potenzkurve: 31 %), Zufall 25 %. Ausnahmen unter den Top-Abfällen: der 33-s-Clip in #31, Musk in #79, Altman in #71 (**3 Filme**). Lange oder schwach angekündigte Clips sind riskant, kurze neutral. | Mittel |
| **Rückblende** (Satzanfang mit Jahreszahl vor 2020, „Back then“, „Decades ago“) | 9 von 16 (18 Stellen) | **Kein** Effekt: 28 % auffällig (Potenzkurve: 22 %). Unter den Top-Abfällen nur zusammen mit anderen Bausteinen (#19 nach dem Abo-Aufruf, #11 nach der Inhaltsangabe). | Mittel (für „kein Effekt“) |
| **Zahlen-Dichte** | 16 von 16 | Je Film habe ich die Zahlen-Dichte in 20-s-Fenstern mit dem Abfall über normal korreliert: r zwischen −0,22 und +0,29, im Mittel ≈ 0. In **keinem** Film ein klarer Effekt. | Mittel |
| **Du-Szenen im Mittelteil** | 16 von 16 | Korrelation der Du-Dichte mit dem Abfall: −0,53 (#74, Du hält) bis +0,36 (#19). Kein einheitlicher Effekt. Als Top-Abfall nur in #7 („Picture it for yourself“ kurz vor Ende). Im **Hook** wirken Du-Szenen dagegen (siehe A). | Schwach |

### C. Lösungsteil

- Einen erkennbaren Teil, der zeigt, wie es gut ausgehen kann, haben alle 16 Filme. Bei #74 und #23 ist der ganze Film das gute Szenario. Dort zählt hier der Teil, der erklärt, wie es dazu kam.
- **Starke Filme:** Der Lösungsteil beginnt im Mittel bei **8:01** (≈ 77 % der Laufzeit). Dort sehen noch **30 %** zu (25–37 %), das sind 41 % derer, die bei 0:30 noch dabei waren.
- **Schwache Filme:** Beginn im Mittel bei **6:46** mit **35 %** Halt (21–45 %), also 50 % der 0:30-Zuschauer. Der höhere Wert liegt vor allem am kleinen, treueren Publikum.
- Anders gesagt: Etwa zwei Drittel aller Zuschauer sehen den Lösungsteil nie. Bei den erfolgreichsten Filmen erreicht er nur 25–37 % der Startenden.
- Der Lösungsteil selbst löst meist keinen Sonderabfall aus, die Kurve ist dort schon flach. Ausnahme: Er folgt auf einen gerade aufgelösten Countdown (#25, #71) oder beginnt mit einer Plan-Erklärung (#2, direkt nach einem Sprung-Anstieg).

### D. Was ich nicht sicher sagen kann

- **Kleine Stichprobe:** Die schwachen Kurven beruhen auf wenigen hundert Zuschauern. Einzelne Ausschläge von 1–2 pp können Rauschen sein.
- **Andere Publika:** Stark und schwach unterscheiden sich vor allem in Ausspielung und Klickrate. Ein Teil des Einstiegs-Unterschieds kann von einem anderen Publikum kommen (Startseite gegen Abonnenten und Vorschläge), nicht vom Skript.
- **Gleichzeitigkeit:** Ein Retention-Punkt umfasst 5–7 s. Wenn Abo-Aufruf, Kapitelwechsel und Clip zusammenfallen, lässt sich die Ursache nicht trennen.
- **Handarbeit:** Die Zuordnung der Bausteine zu Top-Abfällen („Relativierung“, „Erklärung“) habe ich von Hand gemacht. Abo-Aufruf, Kapitel, Clips, Fragen, Rückblenden und Zahlen sind automatisch gezählt.
- **Störfaktoren:** Ältere Filme (#2, #7, #9, #11, #17) haben keinen Abo-Aufruf in der Mitte. Format und Alter hängen also zusammen.
