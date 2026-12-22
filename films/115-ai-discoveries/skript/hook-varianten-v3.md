# #115 AI Discoveries · Hook-Varianten v3 (Model 7)

Stand 18.12.2026 · Texter · Auftrag Jakob 18.12.: Der Hook läuft über Anthropics internes Modell „Model 7“ · Grundlage: REGELN §1, §4 und §5, hook-bauplan.md, skript-v2.md, hook-varianten.md (Stand v2), faktenzettel-v1.md, Anthropic-Paper vom 17.12.2026

**Empfohlen: Variante A.** Sie steht wortgleich in `skript-v3.md` und `vo-v3.txt`. Begründung am Ende.

Alle drei Varianten machen Model 7 in den ersten acht Sekunden zum Aufhänger (A bei 0:07, B bei 0:01, C bei 0:00), gesprochen „Model Seven“ wie in #103, im Bild „MODEL 7“. Der Leitgedanke bleibt: Die Tür ist offen. Model 7 ist der Grund, warum sie gerade jetzt aufgeht: Die Maschine hilft, mehr zu finden, als ein Labor prüfen kann, also steht eine erste Liste offen im Netz, auch für dich. Alle drei nennen die Firma in Minute 1 nicht („Its maker“), stellen genau eine Frage (dieselbe wie in v2, sie endet bei 0:31) und sind von der Frage an Wortlaut v2: der Produktmanager, der mögliche Planet bei 0:43, die Wendung, der Anklang des Kernsatzes. Direkt danach folgt in jeder Variante derselbe Motor-Satz („But between a question and a discovery stands a door with four locks.“). Sie unterscheiden sich im ersten Zug: A beginnt beim Titelversprechen, B beim Zuschauer vor der verschlossenen Maschine, C bei der Zahl.

„100x stronger“ kommt in keiner Variante vor, weil es nirgends im Paper steht (Abschnitt „Zu Jakobs Satz“ unten).

`tools/regel_check.py` auf jede Variante einzeln: 0 HART, kein Fund aus Bann-Liste, Fahrplan-Sätzen, Jahreszahlen, Zahl-Wörtern, Fragezeichen oder dem Fenster 0:30–1:00. Die sechs Hinweise je Variante betreffen nur, was ein 60-Sekunden-Ausschnitt nicht haben kann (Clips, Länge, Abo, Kurs-Satz, LÖSUNG, MID-ROLL).

| | A · Titel zuerst, Model 7 als Grund (empfohlen) | B · Du und die verschlossene Maschine zuerst | C · Die Zahl zuerst |
|---|---|---|---|
| Wörter | 140 (0:58) | 148 (1:01) | 147 (1:01) |
| Erste Worte | Titel B, 0:00–0:02 | „You cannot use Model Seven.“ | „Model Seven is about fifty times better …“ |
| „Model Seven“ fällt | 0:07 | 0:01 und 0:09 | 0:00 |
| Maschine erklärt, bevor der Name fällt | ja („an artificial intelligence you cannot even use“) | nein, im zweiten Satz | nein, im dritten Satz |
| Erstes „you/your“ | 0:05 | 0:00 | 0:09 |
| Suchbegriff („artificial intelligence“ … „discoveries“) | 0:05 und 0:16 | 0:04 und 0:15 | 0:12 und 0:19 |
| DNA-Nachricht (warum jetzt) | 0:10–0:16 | 0:09–0:16 | 0:14–0:22 |
| Zahl in Minute 1 | „tens of thousands“ | „tens of thousands“ | „about fifty times“ (Vergleichszahl) |
| Die eine Frage | 0:27–0:31 „So can you really make a discovery from your living room?“ (endet nach 76 Wörtern) | dieselbe, 0:27–0:31 | dieselbe, 0:26–0:31 (75 Wörter) |
| Erstes echtes Ergebnis („A possible planet“) | 0:43 | 0:43 | 0:43 |
| Harte Wendung („… set it aside. He did not.“) | 0:47–0:52 | 0:47–0:52 | 0:46–0:52 |
| Worte von Titel B | 0:00 | 0:53–0:55, als „maybe“ | 0:53–0:55, als „maybe“ |
| Erster Gewinn (Kernsatz klingt an) | 0:52–0:58 | 0:55–1:01 | 0:55–1:01 |
| Reibung mit §4 | „Its maker keeps it in-house“ ist ein Firmen-Fakt vor der Frage (ohne Namen, 5 Wörter) | erste Worte sind nicht die Titelworte; unbekannter Name im ersten Satz | Statistik in Sekunde 2; Maschine statt Zuschauer als Hauptfigur (§1.5) |

Zum Vergleich v2: erste Worte Titel B, erstes „your“ bei 0:05, Frage bis 0:31, „A possible planet“ bei 0:43, Model 7 gar nicht.

## Variante A · Titel zuerst, Model 7 als Grund (140 Wörter) · EMPFOHLEN, steht in v3

Anyone can be a scientist now. The latest reason is an artificial intelligence you cannot even use. Model Seven. Its maker keeps it in-house.

It helped read the DNA of life. Out came tens of thousands of possible discoveries. Far more than any single lab can test. So a first list went online. Open to everyone. Including you. Just bring a laptop and a question.

So can you really make a discovery from your living room?

A product manager in Spain has already tried. Astronomy is his hobby. With a machine's help, he searched free NASA data, star by star. A single signal stood out. A possible planet, a little larger than Earth.

The professionals' software had seen it, and set it aside. He did not.

Maybe the next discovery doesn't need a lab coat. Maybe it needs a question.

**Selbstkritik:** Die ersten Worte sind die von Titel B und vom Bildtext A, und der zweite Satz macht aus Model 7 ein Rätsel statt einer Kennzahl: Wie macht mich eine Maschine zum Forscher, die ich nicht einmal nutzen kann? Die Maschine ist erklärt, bevor ihr Name fällt, der Zuschauer steht ab Sekunde 5 im Satz, und die Stärke zeigt sich als Folge (zehntausende mögliche Entdeckungen, mehr als ein Labor prüfen kann). Von der Frage an ist alles Wortlaut v2 mit denselben Zeiten. Schwächen: Der Name fällt im Hook nur einmal, und wie stark Model 7 ist, steht nicht als Zahl da; wer Jakobs Satz „x-mal stärker“ im ersten Atemzug erwartet, bekommt ihn erst in Station 2 mit der Kurve. „The latest reason“ ist zugespitzt: Model 7 erklärt Menge und Zeitpunkt der Liste, nicht, dass Laien forschen dürfen. „Its maker keeps it in-house“ ist ein Firmen-Fakt vor der Frage; §4 will dort keine Firma, der Satz nennt aber keinen Namen und trägt das Rätsel. „It helped read“ ist ehrlich (mehrere Modelle lasen mit), aber weicher als „just read“ in v2. „Just bring a laptop and a question“ bleibt wie in v2 nur ehrlich, weil Station 4 es am vierten Schloss begrenzt. Der Planet kommt weiter bei 0:43, zwei Sekunden vor der Marke 0:45.

**Option, nicht eingebaut:** Soll die Stärke schon im Hook anklingen, ohne Zahl, ginge bei gleicher Wortzahl „Model Seven. Its maker's strongest, kept in-house.“ statt „Model Seven. Its maker keeps it in-house.“ Der Superlativ steht in #103 („the strongest A.I. the lab has“), aber nicht in der Liste geprüfter Fakten für #115; das Paper zeigt Model 7 nur als stärkstes der sechs verglichenen Modelle. Erst nach Faktencheck.

## Variante B · Du und die verschlossene Maschine zuerst (148 Wörter)

You cannot use Model Seven. Its maker keeps this artificial intelligence in-house. And still, it may have just made you a scientist.

Model Seven helped read the DNA of life. Out came tens of thousands of possible discoveries. Far more than any single lab can test. So a first list went online. Open to everyone. No degree needed. Just bring a laptop and a question.

So can you really make a discovery from your living room?

A product manager in Spain has already tried. Astronomy is his hobby. With a machine's help, he searched free NASA data, star by star. A single signal stood out. A possible planet, a little larger than Earth.

The professionals' software had seen it, and set it aside. He did not.

So maybe anyone can be a scientist now. Maybe the next discovery doesn't need a lab coat. Maybe it needs a question.

**Selbstkritik:** Model 7 und „you“ stehen in der ersten Sekunde, und der Widerspruch ist am härtesten gebaut: Du kommst nicht heran, und trotzdem betrifft es dich. Das Muster hat auf dem Kanal schon getragen (#55 „The AI You're Not Allowed to Use“). Die Worte des Bildtexts A („you … a scientist“) fallen bei 0:07. Schwächen: Die ersten Worte sind nicht die Titelworte (§4, 0–3 s), und kein freigegebener Titel nennt Model 7; ein Fremder hört zuerst einen Namen, den er nicht kennt, und eine Absage. „It may have just made you a scientist“ ist ein Versprechen mit eingebauter Einschränkung, also genau der vage Satz, den §4 in Minute 1 nicht will. Titel B kommt erst bei 0:53 und nur als „maybe“. Mit 148 Wörtern läuft der Hook bis 1:01; der erste Gewinn endet hinter der Minutenmarke.

## Variante C · Die Zahl zuerst (147 Wörter)

Model Seven is about fifty times better at finding the best leads in biology than a model a few generations older. And you cannot use it. Its maker keeps this artificial intelligence in-house.

But it helped read the DNA of life. Out came far more possible discoveries than any single lab can test. So a first list went online. Open to everyone. Including you.

So can you really make a discovery from your living room?

A product manager in Spain has already tried. Astronomy is his hobby. With a machine's help, he searched free NASA data, star by star. A single signal stood out. A possible planet, a little larger than Earth.

The professionals' software had seen it, and set it aside. He did not.

So maybe anyone can be a scientist now. Maybe the next discovery doesn't need a lab coat. Maybe it needs a question.

**Selbstkritik:** Das ist Jakobs Satz in der ehrlichen Form: die Stärke als Zahl im ersten Atemzug, belegt mit „about 50-fold across six models“. Die Nachricht steht vorn (Regel vom 23.11.: bei Nachrichten mit der Nachricht einsteigen). Schwächen: Eine Statistik in Sekunde 2 und eine Zahl zum Vergleichen stehen gegen §4 („keine Statistik“, „keine Zahl zum Rechnen“ in Minute 1). Damit der Satz stimmt, braucht er den Zusatz „than a model a few generations older“ und das Fachwort „leads“; er wird 21 Wörter lang und sagt trotzdem nicht alles (gleiche Rechenarbeit, Bewertung durch die Firma, sechs eigene Modelle). Die Maschine ist neun Sekunden lang die Hauptfigur, der Zuschauer kommt bei 0:09 und nur als Ausgeschlossener vor (§1.5: Hauptperson ist „du“). „tens of thousands“ fehlt, damit es bei einer Zahl bleibt; das schwächt Titel A („Thousands of Secrets“). Titel B erst bei 0:53. Und die Kurve in Station 2 wäre dann der Beleg für eine Zahl, die schon gefallen ist, statt die Überraschung der Szene.

## Wahl: Variante A

- **Die ersten Worte lösen den Klick ein (§4, 0–3 s).** Kein freigegebener Titel und kein Bildtext nennt Model 7. Wer klickt, hat „Anyone Can Be a Scientist Now“ oder „YOU'RE A SCIENTIST NOW“ gelesen. A sagt genau das zuerst und bringt Model 7 drei Sekunden später als Grund. B und C beginnen mit einem Namen, den ein Fremder nicht kennt.
- **Model 7 ist ein Rätsel statt einer Kennzahl.** „The latest reason is an artificial intelligence you cannot even use“ öffnet eine Frage, die man nicht errät. Die erste Antwort kommt bei 0:20 (die Liste ist offen), und der Film löst sie zweimal ein: in Station 2 mit der Kurve aus dem Paper („At the top: Model Seven“), in Station 3 als Haken („In-house models like Model Seven are not on offer“).
- **Die Stärke steht als Folge da, nicht als Statistik.** „Out came tens of thousands of possible discoveries. Far more than any single lab can test.“ zeigt, was die Maschine kann, in der Welt des Zuschauers. Die Zahl „about fifty times“ braucht einen Vergleich und eine Einordnung; beides trägt die Kurve in Station 2 besser als ein Satz in Sekunde 2. §4 will im Hook auch keine Kurve und keine Metapher, die nur mit Bild funktioniert.
- **Der Zuschauer bleibt die Hauptperson (§1.5).** „you“ bei 0:05, „Including you“ bei 0:23, dann die Frage. Die Maschine ist im Bild nur ein Licht hinter Glas, vor dem die Figur steht.
- **Der geprüfte Unterbau bleibt.** Von der Frage an ist alles Wortlaut v2, mit denselben Zeiten (Frage 0:31, Planet 0:43, Wendung 0:47–0:52). Was die Kritik an v1 gebracht hat, geht nicht verloren.
- **Gegentest nach 60 Sekunden (§4):** Ein Fremder weiß, worum es geht (eine Maschine, die er nicht nutzen kann, hat geholfen, in DNA zehntausende mögliche Entdeckungen zu finden; eine erste Liste ist offen; der Film prüft, ob man von zu Hause wirklich forschen kann), warum es echt ist (ein Produktmanager, freie NASA-Daten, ein möglicher Planet) und welche Frage offen ist. Bei 0:45 hat er einen stärkeren Grund zu bleiben als bei 0:30: Die Profi-Software hatte das Signal gesehen und weggelegt.

**Wann ich wechseln würde:** Will Jakob die Stärke als Zahl im ersten Satz, ist C die ehrliche Form davon; den Preis nennt die Selbstkritik. Bekommt der Film in einer neuen Titel-Runde einen Titel oder Bildtext mit Model 7, passt B besser, weil dann seine ersten Worte die Titelworte sind.

## Was sich im Skript ändert, wenn B oder C gewählt wird

- **B:** Der Rest von skript-v3.md passt ohne Änderung. „the machine you cannot use“ in Station 2 greift dann den ersten Hook-Satz auf. Das Schlussurteil („So can anyone be a scientist now?“) antwortet auf den letzten Hook-Satz statt auf den ersten.
- **C:** Die Szene mit der Kurve wird vom Aha zum Beleg. Ihr vierter Satz bekommt einen Rückgriff, zum Beispiel: „This is where the fifty comes from. For the same work, it finds about fifty times as many top-rated leads as the weakest.“ Das sind sieben Wörter mehr; damit der Abstand zwischen Mid-Roll 1 und 2 unter 4:00 bleibt, fällt dann „This channel has covered it before.“ weg. „Tens of thousands“ fällt zum ersten Mal in Station 2 („Tens of thousands looked strong enough to pass to a human“), das trägt.

## Zu Jakobs Satz „Model 7 is 100x stronger“

- Im Paper steht kein „100x“ über Model 7. Belegt sind zwei Zahlen: "top-rated leads per token rose roughly exponentially with model capability, increasing about 50-fold across six models" (Vergleichsläufe über 24 Stunden ohne Menschen, sechs eigene Modelle von Opus 5 bis Model 7, Fig. 4g) und "top-rated leads rose about tenfold per billion output tokens after the switch to Model 7" (die echte Suche: 7 Wochen Model 4, dann 4 Wochen Model 7, Fig. 2e).
- Die 100 kommt im Paper als Teamgröße vor ("a single agent would need an estimated two months to match 24 hours of 100 agents", Fig. 4h). Ein Satz wie „ein Model-7-Agent ersetzt 100 ältere“ ließe sich nur aus der Grafik ablesen und wird nicht behauptet.
- Eigene Lektüre des PDFs, nicht aus dem Auftrag: Die einzige Hundertfach-Angabe im Text betrifft die Rechenzeit eines Programms, das die Agenten gebaut haben ("several hundred-fold less computing time", Methoden), nicht die Stärke von Model 7.
- Ehrliche starke Formen, alle gedeckt: „about fifty times as many top-rated leads for the same work“ (steht im Film, Station 2), „about fifty times better at finding the best leads“ (Variante C), „ten times more top finds for the same work“ (Reserve, nicht verwendet).

## Faktengrundlage der Hooks

Quelle für Model 7: Anthropic-Paper „Scaling agentic discovery reveals anomalous biological phenomena“ (17 Dec 2026, im Auftrag „Claude Conjectures“ genannt). Die wörtlichen Stellen nennt der Auftrag vom 18.12. als geprüft; ich habe sie im PDF nachgelesen (gedruckte Seiten 5 und 11, Abbildungen 2 und 4 auf den Seiten 6 und 12).

- „an artificial intelligence you cannot even use“, „You cannot use Model Seven“, „Its maker keeps it in-house“: Model 7 ist ein internes, nicht veröffentlichtes Modell von Anthropic (Auftrag; Paper: "two internal Claude models, Model 4 and Model 7"; #103 sagt dasselbe). Kein Satz darüber, ob es je erscheint.
- „The latest reason …“ (A) und „it may have just made you a scientist“ (B): Zuspitzung des Leitgedankens, für den Faktencheck markiert. Gedeckt ist: Nach dem Wechsel auf Model 7 kamen die Spuren schneller ("after the switch to Model 7, leads accumulated faster and were twice as likely to be rated 3 or higher"), und der größte Teil des Katalogs entstand danach ("~75% of curated conjectures were first found after the switch to Model 7"). Model 7 erklärt Menge und Zeitpunkt der Liste; dass Laien forschen dürfen, belegen der offene Katalog und Station 1.
- „It helped read the DNA of life“ (A), „Model Seven helped read …“ (B), „it helped read …“ (C): „helped“, weil die Suche mit mehreren Modellen lief ("primarily with two internal models, Model 4 from week 1 and Model 7 from week 8, alongside other Claude models"). Nie „Model Seven read“ oder „Model Seven found“ ohne „helped“.
- „Out came tens of thousands of possible discoveries“: "tens of thousands of candidate discoveries" [AN, BESTÄTIGT, wie v2]. Nie ohne „possible“ (Faktenzettel, Korrektur 5). Das ist das Ergebnis der ganzen Suche, nicht von Model 7 allein; deshalb „Out came“ und nicht „It found“.
- „Far more than any single lab can test“ und „So a first list went online. Open to everyone.“: wie v2 ("far more than one group can pursue … We have therefore released our conjectures"; "Anyone is welcome to work on any conjecture, with or without a grant").
- „Just bring a laptop and a question“ (A, B) und „No degree needed“ (B): Zuspitzung wie in v2 („Just a laptop, a free evening, and a question of your own“, „No degree“). Der Einstieg ist frei; das vierte Schloss begrenzt es in Station 4.
- Nur C: „about fifty times better at finding the best leads in biology than a model a few generations older“: "increasing about 50-fold across six models" (Fig. 4g), im Abstract "efficiency rising about 50-fold across recent model generations". „in biology“ steht für die drei biologischen Datensätze der Vergleichsläufe, „a model a few generations older“ für Opus 5, das schwächste der sechs. Gemeint sind die am höchsten bewerteten Spuren je Rechenarbeit, gemessen von der Firma an eigenen Modellen.
- Der Produktmanager, „a little larger than Earth“ und „He did not.“: unverändert, Belege in hook-varianten.md (Stand v2).

## Marktcheck zum Muster „eine Maschine, die du nicht nutzen kannst“

#55 „The AI You're Not Allowed to Use“ stand Ende November bei 24.039 Aufrufen, #16 „AI Is Speeding Up Science“ (kein „du“, kein Verbot) bei 1.632 (analyse/berichte/warum-keine-100k-2026-11-29/data.json). Das ist ein Hinweis, kein Beweis: zwei Filme aus verschiedenen Wochen. Es spricht dafür, Model 7 im Hook als verschlossene Maschine zu erzählen und nicht als Rekordmeldung.
