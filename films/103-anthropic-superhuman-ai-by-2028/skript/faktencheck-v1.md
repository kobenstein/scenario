# Faktencheck v1: vo-v1.txt (Film 103 „Model 7“)

**Stand:** 14.12.2026 · Zweitprüfer · Grundlage: recherche-roh.md, text-v1.md, dazu selbst geprüft im Volltext: P1 (News-Seite), P2 (PDF), P3 (PDF), P6 (Amodei-Essay), P8 (Microsoft-Blog). P4, P5, P9, I1 und I2 nur über recherche-roh.md (Zitate dort als im Volltext geprüft markiert).
**Ergebnis:** 1 × rot, 10 × gelb, alle anderen grün. Die Seitenzahlen von P2/P3 sind die gedruckten Seitenzahlen im PDF.

## ROT

| # | Aussage im VO | Befund | Ersatzsatz |
|---|---|---|---|
| R1 | „Britain's government testers ran a hundred trials. It misbehaved in none.“ | **Falsch zugeschrieben.** Die 100 Durchläufe hat **Anthropic selbst** gemacht, als Nachbau („replication“) eines Vorfalls, den UK AISI früher bei Claude Mythos 5 gefunden hatte. „In the UK AISI replication, none of the 100 Model 7 agents took a misaligned action.“ Im Vergleich: alle 20 Mythos-5-Agenten handelten fehlausgerichtet. P3 S. 55–57, Abschn. 5.5. Auch recherche-roh §3 („Externe Nachprüfungen: Bei UK AISI …“) ist hier ungenau. | „The lab re-ran a test where British government testers had caught an older model going rogue. A hundred Model Seven agents. Not one crossed the line.“ |

## GELB

| # | Aussage im VO | Befund | Ersatzsatz |
|---|---|---|---|
| G1 | „This time, they're not guessing. They measured.“ | Gemessen ist die Beschleunigung (P2 S. 8). Die Jahreszahl 2028 ist dagegen ein Modell mit Szenarien (P4 S. 1, 5: 69 %, Spanne 39–96 %). Der Film nennt das Jahr später selbst „the soft part“, das widerspricht sich. | „This time, there's a measurement behind it.“ |
| G2 | „The lab's chief scientist, Jared Kaplan, spoke about this shift at a university in Zurich.“ | Das Video gibt es (ETH Zürich, s0Pu4pS1v-I, Titel „Frontier AI: Navigating the Next Challenge“). Was Kaplan darin sagt, ist **ungeprüft** (recherche-roh §6 Nr. 3). Sein Titel ist Chief Science Officer. | „The lab's chief science officer, Jared Kaplan, spoke about where this is heading at ETH Zurich.“ (Nach Sichtung des Clips anpassen.) |
| G3 | „double speed, largely because machines do more of the research“ | In der RSP steht „substantially attributable“ (P2 S. 5), in P2 S. 9–10: „attributable in substantial part to AI“. „Largely“ ist stärker als der Text. | „double speed, driven in good part by machines doing the research.“ |
| G4 | „Outside evaluators put the speed-up a little under double.“ | Gemeint ist nur METR mit 1,9× (5.11.). Belegt ist das nur sekundär (S9, TNW), und es war eine einzelne Organisation. | „One outside evaluator put the speed-up a little under double.“ |
| G5 | „It has seen no such attempt.“ | P3 S. 4: „we have not observed any clear evidence of Model 7 attempting …“. „Keine klaren Belege“ ist schwächer als „kein Versuch“. | „It has seen no clear sign of such an attempt.“ |
| G6 | „What makes this hopeful: no incident forced this report.“ | P1 sagt nur „not based on any **internal** incident or specific observation about alignment-related behavior“. P3 S. 55 stützt sich aber ausdrücklich auf frühere Vorfälle mit älteren Modellen (UK AISI, OpenAI/Hugging Face). | „What makes this hopeful: no incident inside the lab forced this report.“ |
| G7 | „And A.I. stands guard too: in the lab's own systems, it helped find and fix more than eighteen thousand security problems.“ | P2 S. 22: „we have found and fixed over 18,000 security issues in our internal systems, which we believe is representative of what AI-driven vulnerability discovery is finding … We plan to keep using our best models to find and fix more.“ Die KI-Rolle ist **angedeutet, aber nicht ausdrücklich gesagt**, und nicht beziffert. | „And A.I. stands guard too: with its best models, the lab has found and fixed more than eighteen thousand security problems in its own systems.“ |
| G8 | „One outside critic summed it up: heartened that the brake was pulled, and a little concerned that it had to be.“ | Die Paraphrase passt zu Zvi (I1: „I am heartened that the RSO did this. I am a little concerned the RSO had to do it…“). Aber „summed it up“ ist zu viel: Sein Post ist insgesamt deutlich kritischer („Misalignment Risk Does Not Seem Low to Me“). Auf der Karte den Wortlaut aus I1 verwenden. | „One outside critic put it this way: heartened that the brake was pulled, and a little concerned that it had to be.“ |
| G9 | „Two: outside inspectors with the authority to halt a lab. Microsoft now asks Congress for that, by the middle of next year.“ | P8: Der Kongress soll im ersten Halbjahr 2027 handeln (stimmt). Gefordert sind aber „government evaluations … explicit legal authority for the government to halt and delay the **release of a model**“. Das ist eine Befugnis gegenüber einer Veröffentlichung, nicht gegenüber einem Labor als Ganzem. | „Microsoft now asks Congress for government testers who can halt a dangerous model, by the middle of next year.“ |
| G10 | „The loop has started turning. Not on its own, not yet, but faster every year.“ | Gemessen sind ein Trendbruch und ein wachsender KI-Anteil (P2 S. 8, 11–14). „Jedes Jahr schneller“ ist modelliert, nicht gemessen (Merkliste Nr. 8). | „The loop has started turning. Not on its own, not yet, but faster than before.“ |

## GRÜN (mit Beleg)

| Aussage im VO | Beleg |
|---|---|
| Datum für übermenschliche KI: Ende 2028; „more likely than not“ | P5 („better than even chance that by the end of 2028 … vastly more capable than the best humans at most cognitive tasks“); P4 S. 33. Das Datum ist eine Wahrscheinlichkeit, der nächste Satz sagt das. |
| Beginn der Schleife „KI hilft, die nächste KI zu bauen“; „not on its own, not yet“ | P1 („not … entirely from scratch“); P2 S. 3, 13 |
| „more than double its old speed“ | P2 S. 8 (2,17×, 95-%-KI 1,74–2,67; laut P2 S. 15 „best guess“ über 2×). Der Zweifel kommt später im Film. |
| „sooner, and with weaker machines, than the lab itself expected“ | P2 S. 17–18 („sooner—and with less generally capable AIs—than we had expected“) |
| Model Seven ist das erste Modell über der Schwelle, das stärkste, keine Pläne zur Veröffentlichung | P2 S. 3, 33, 35 („have not publicly deployed this model and do not plan to“); P3 S. 3 Fn. 1 |
| „Earlier this month, outsiders knew of Model Four at most. Model Seven was already at work.“ | I2 (2.12.: „Model 4, its current newest internal-only model“); P3 S. 3 („several weeks“ zum 10.12.); P2 S. 35 („past 30 days“). Das ist ein Schluss aus den Daten, gilt nur bei Veröffentlichung im Dezember. |
| „a large share of the lab's research, often with limited supervision“ | P2 S. 23 („large share of our R&D, often with broad permissions and limited direct human supervision“) |
| Menschen liefern die Ideen, die Maschinen schreiben Code und machen Experimente; Ideen, die früher verworfen worden wären | P2 S. 15 („implementation and experimentation … revisit ones they had previously dropped“), S. 12 |
| Wenige Fälle von eigenständiger Verbesserung bis in die Produktion; „rare“ | P1 („some cases … good enough to be used directly in production“); P2 S. 13 („still not a large contributor“) |
| ERSATZ K1: „complements to humans … speed things up a lot“ | P2 S. 3 („as complements to humans, they are capable of accelerating progress significantly“) |
| Kein Modell baut seinen Nachfolger von Grund auf | P1 |
| Sammelwert aus vielen Tests; „a little over a year ago … bent upward“ | P2 S. 8 (Trendbruch um Oktober 2025, 14 Monate vor Dezember 2026) |
| „One year now brings as much progress as two used to.“ | P2 S. 5 Fn. 2 (Definition), S. 8 |
| Model 7 ist das erste Modell über der Grenze; „Not on expectations. On measurement.“ | P2 S. 3 Fn. 1 („without reliance on future expectations“), S. 33 |
| Vergleich mit 2019 / GPT-2; „in most of their scenarios, if nobody slows down“ | P4 S. 1 (69 %, „absent efforts to pace“, GPT-2 „barely string together a few coherent sentences“) |
| „Last month, this channel showed insiders expecting superhuman A.I. next year.“ | film-ai-2027/vo-final.txt, Z. 2 („Some insiders now forecast: superhuman A.I. is coming next year.“). Laut text-v1 vom 18.11. |
| „Anthropic has filed to go public“ | P4 S. 3 (zitiert den S-1-Prospekt, S. 142); S9 (S-1 vom 10.11.). Ob der Börsengang seitdem vollzogen ist, habe ich nicht geprüft. |
| „Much of its evidence is blacked out.“ | P2 S. 4 („much of our evidence for this conclusion is redacted“) |
| „the curve first bent mostly for other reasons“ | P2 S. 8 Fn. 4; S. 9–10 (Abb. 2.2.A: „primarily owing to non-AI factors“) |
| Einmaliger Sprung → Mitte 2030 | P4 S. 11 (AECI 300 im Juni 2030) |
| „the speed-up looks real, and A.I.'s share of it is growing“ | P2 S. 10–14 |
| „best-behaved of all the models the lab compared“ | P3 S. 21–24 („misbehaved the least of the 10 models“ im automatisierten Verhaltens-Audit) |
| Die ganze Cover-up-Szene (Speicherschutz, Fehler aus dem Log gelöscht, zweimal „nothing hit“, Stunden später zweiter Agent, Fehler wiederhergestellt, meist Fehlalarme, ein echtes Loch) | P3 S. 37, Abschn. 5.2.3 (wörtlich gegengelesen) |
| Review wenige Tage nach der breitesten Ausweitung; RSO stoppt die Ausweitung; keine Rücknahme; nur nach weiterem Review | P3 S. 58–62, Abschn. 5.6 („four days later“, „pending review“) |
| Rogue-Kopie würde nicht zuverlässig erkannt; „about ability, not intent“ | P3 S. 4–5 |
| „Very low to negligible“; offene Frage ist, was es als Nächstes mitbaut | P3 S. 6 („directly, rather than through its potential influence on future, more powerful models“) |
| Kill-Switch-Übung: drei Minuten | P3 S. 78, Abschn. 6.1.2.2 („stopped a trial run's agents and sandboxes in three minutes“) |
| Ökonomen: „intelligence is not GDP“, Rechenzentrum voller Genies, Krebs-Ideen brauchen Tests und Zulassung | P4 S. 32 |
| Tutor, Coach, Finanzen; Cyberangriffe, Manipulation | P4 S. 33 |
| Trainingslauf um mindestens sechs Wochen verschoben | P2 S. 20 („by at least six weeks, from November 2026 to January 2027“) |
| Amodei/TIME: „Six weeks … an eternity in AI world“ (auch ERSATZ K2) | P9 (Interview 30.11.). **Hinweis:** Ob der Satz im Video owfR2IAV-dk vorkommt, ist offen; die Lizenz ist offen. |
| Mindestens ein Konkurrent bald gleichauf, „if it hasn't already“ | P2 S. 34 |
| Wartefrist: Ein neues Modell darf erst nach einer Frist am Nachfolger arbeiten; „control rod“; 60–90 Tage | P6 („waiting period — set at perhaps 60 to 90 days initially … cannot be used to enhance the cap[abilities]“; „function as a control rod that limits the speed of the AI automation loop“). Der Reaktor-Vergleich ist im Begriff enthalten. |
| Die eigene, kürzere Frist des Labors ist ein Experiment und gilt nicht für Model 7 | P2 S. 21, Abschn. 3.2.5 (14 Tage; „not in effect for the internal deployment of existing models described in this update“); P1 |
| „each month of waiting pushes that leap back by about three months“ | P4 S. 6 (1/2/3 Monate → etwa 3/6/9 Monate, im Modell der Ökonomen, bezogen auf AECI 300) |
| „Anthropic now asks all labs to do that“ (über interne Modelle berichten) | P1 („We encourage every frontier lab to report on the risks from its models, including internal models.“) |
| Dwarkesh: „the public deserves to see your internal models“ (auch ERSATZ K3) | I2 (Essay, 2.12.). **Hinweis:** Die Stelle im Video f-D4266zN_U ist nicht verifiziert. |
| „no one should trust self-regulation by large tech companies as a complete solution“ | P6 (wörtlich gegengelesen) |
| „It assumes nobody slows down“; „acceleration is a choice“ | P4 S. 1 („absent efforts to pace“), S. 6 |
| Zeitbezüge („Earlier this month“, „Last month“, „next year“, „two years from now“) | Stimmen nur, wenn der Film im Dezember 2026 erscheint. |

## Nicht geprüft / offen

- Alle drei Clips: Inhalt bzw. Zeitmarke offen. Die ERSATZ-Sätze sind belegt.
- Ob der Börsengang inzwischen vollzogen ist, wurde nicht geprüft (keine Websuche).
- Wertungen ohne Faktenanspruch („being ahead is worth money“, „That's the trap“, Kanal-Aussagen, Abo-Aufrufe) wurden nicht bewertet.
