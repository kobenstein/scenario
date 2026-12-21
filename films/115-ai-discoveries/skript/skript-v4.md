# #115 Skript v3: AI Discoveries (18.12.2026)

[NOTIZ: Fassung v3, 18.12.2026. Auftrag Jakob 18.12.: Der Hook läuft über Anthropics internes Modell „Model 7“, und die Kurve aus Anthropics Paper (wie stark die Funde mit jedem Modell steigen) wird eine Szene im Film. Grundlage ist skript-v2.md; dessen Kopfnotiz hält die Änderungen v1 → v2 fest. Leitgedanke (die Tür ist offen), Kernsatz, Motor „vier Schlösser“, Bildfeld, die fünf Mid-Roll-Fragen, die Marke LÖSUNG, alle sechs Clips und beide Abo-Aufrufe mit Kurs-Satz sind unverändert. Geändert sind nur die fünf Stellen unten; alles andere ist Wortlaut v2.
LÄNGE: 3.001 gesprochene Wörter (Clip-Wortlaut nicht mitgezählt) = 20,7 Min bei 145 W/Min (v2: 2.917 = 20,1 Min); mit 6 Clips (~52 s) rund 21:34, plus 15 s Schlussbild. Hook 140 · S1 582 · S2 531 · S3 549 · S4 1.199.
MARKEN: 5 MID-ROLL bei ~4:59 / 8:56 / 12:54 / 15:35 / 18:50 (Abstände 3:58, 3:57, 2:42, 3:14; letzte 2:44 vor Ende), jede hinter demselben Frage-Satz wie in v2. LÖSUNG bei 60 % (v2: 59 %); die drei Forderungen beginnen bei ~16:10 (75 % der Zeit, v2: 74 %). Abo + Kurs-Satz bei 54 % und nach dem Kernsatz. 6 Clips an denselben Stellen, zusammen 52 s = 4,0 %.
REGEL-CHECK (tools/regel_check.py auf vo-v3.txt): 2 Hinweise, 0 HART. Beide Hinweise sind der Pflicht-Kurs-Satz „I will share my knowledge soon.“ (erlaubte Ausnahme §1.6 und §3.8, das Prüfskript nimmt ihn nicht aus). tools/clip_check.py ist wie bei v2 nicht gelaufen (keine clips.json für #115); der Clip-Satz ist unverändert.
ÄNDERUNGEN GEGEN v2:
1. HOOK neu (Variante A aus hook-varianten-v3.md, 140 Wörter wie v2). Die ersten Worte bleiben die Titelworte „Anyone can be a scientist now“. Ab Sekunde 3 ist Model 7 der Aufhänger: eine Maschine, die der Zuschauer nicht nutzen kann, als jüngster Grund dafür, dass die Liste offen ist. Erstes „you“ bei 0:05, der Name „Model Seven“ bei 0:07, die Firma bleibt in Minute 1 ungenannt („Its maker“). Gestrichen: „No degree. No lab of your own. No permission.“ und „a free evening“. Von der Frage an ist der Hook Wortlaut v2; die Frage endet bei 0:31, „A possible planet“ fällt bei 0:43, beides wie in v2.
2. NEUE SZENE in Station 2 (88 Wörter, ~6:44–7:21) mit der Kurve aus dem Paper (Fig. 4g): hinter „… no outsider has reviewed the selection.“ und vor dem Absatz zum Essay „Conjecture Machines“, also zwischen Clip C3 und Clip C11. Sie beantwortet „Why so many, and why now?“, löst „the machine you cannot use“ aus dem Hook auf, trägt die eine Zahl („about fifty times“) und endet auf der Einordnung „It counts leads. Not discoveries.“ Der Satz „This channel has covered it before.“ ist der bewusste kurze Rückgriff auf #103 (§2.5) und lässt sich ohne Folgen streichen.
3. ANSCHLUSS Station 2, erster Absatz: „Anthropic, the company at the center of this story“ → „Anthropic, the company behind Model Seven“. Der Hook nennt die Firma nicht; hier wird „Its maker“ aufgelöst.
4. ANSCHLUSS Station 3, Haken: „The models the company keeps in-house are not on offer.“ → „In-house models like Model Seven are not on offer.“ Das löst „you cannot even use“ aus dem Hook hörbar ein und ist ein Wort kürzer, der Abstand Mid-Roll 2 zu 3 wächst also nicht (3:57).
5. BILD: Das erste Bild ist auf das echte Thumbnail-Motiv A gesetzt (Figur vor der goldenen DNA-Helix, verpackung/titel.md; v2 beschrieb noch den Archivgang ohne Helix). Neuer fester Gegenstand im Gang ist der verschlossene Glasschrank „MODEL 7“ (Hook, neue Szene, Haken in Station 3). Die Kurve ist eine Erklärgrafik nach §13 (dataviz-Skill), Quelle im Bild.
EHRLICHKEIT (§1, §1.9a): „100x stronger“ steht nirgends im Paper und nicht im Film. Belegt und verwendet: "top-rated leads per token rose roughly exponentially with model capability, increasing about 50-fold across six models" (Fig. 4g) als „For the same work, it finds about fifty times as many top-rated leads as the weakest“, und "~75% of curated conjectures were first found after the switch to Model 7" als „Most of the catalog was found after that switch“. Die Kurve ist eine Messung der Firma an sechs eigenen Modellen; die Szene sagt deshalb „The company's own chart“ und „It counts leads. Not discoveries.“ „It helped read“ statt „read“, weil die Suche laut Paper mit Model 4, Model 7 und weiteren Claude-Modellen lief.
Zitatkarten (KARTE) liest der Sprecher wie in v2.
OFFEN: Clip-Marken, Faktencheck-Liste und offene Punkte stehen im Anhang am Dateiende. Die drei wichtigsten: Mit Clips ist v3 länger als 21 Minuten (sechste Mid-Roll-Marke nach §3.9, Punkt e3); Faktenzettel-Korrektur 16 führt Model 7 noch als Tabu (Punkt b); Forderung 3 in Station 4 gegen den Stopp von Model 7 aus #103 (Punkt e9).]

## HOOK (0:00–1:00)

[BILD: Erstes Bild = Thumbnail-Motiv A (verpackung/titel.md): die Figur in der gelben Regenjacke klein vor der riesigen goldenen DNA-Helix, großer Text „MODEL 7: 200 SECRETS“ (je nach Titelwahl). Die Helix steht im nächtlichen Archivgang, hinten die hohe Tür mit vier Schlössern. Sofort Bewegung und Musik, kein Schwarzbild.]

In a matter of weeks, an artificial intelligence found about two hundred possible secrets of life. Hidden in DNA. Things no scientist had spotted. Its name is Model Seven. And you cannot even use it. Its maker keeps it in-house.

And the number is not the scary part. The curve is. Each new model finds more than the one before. Not a little more. The line bends upward, steeper with every step. Across six models, about fifty times as many top finds. At the very top of that curve: Model Seven.

[BILD: Aus dem Licht im Glasschrank steigt eine goldene Kurve, erst flach, dann steil nach oben; sechs Punkte darauf, der oberste leuchtet: „MODEL 7“. Die Figur legt den Kopf in den Nacken.]

[BILD: Die Figur dreht sich um. Hinter ihr im Gang steht ein verschlossener Glasschrank, darin ein einzelnes helles Licht. Die Figur legt die Hand an das Glas, sie kommt nicht hinein. Bei „Model Seven“ leuchtet das Schild am Schrank auf: „MODEL 7“, darunter klein „internal · not released“. Kein Roboter, kein Firmenlogo: Die Maschine ist nur das Licht hinter Glas, im Mittelpunkt bleibt die Figur davor (§1.5).]

Anyone can be a scientist now, and this is why. Machines like it are reading the DNA of life. Out came tens of thousands of possible discoveries. Far more than any single lab can test. So a first list went online. Open to everyone. Including you. Just bring a laptop and a question.

[BILD: Aus dem Glasschrank laufen Lichtfäden in die Regale „public DNA archives“. Die Regale links und rechts füllen sich mit zehntausenden leuchtenden Kästchen, Einblendung „possible discoveries · untested“. Sie quellen aus den Regalen, zu viele für den einen Labortisch im Gang. Ein Schild klappt um: „OPEN TO EVERYONE“, Licht fällt auf die Figur. Sie klappt ihren Laptop auf, auf dem Bildschirm blinkt ein leeres Suchfeld.]

So can you really make a discovery from your living room?

[BILD: Die Figur auf dem Sofa, Laptop auf den Knien, im Bildschirm spiegelt sich der Archivgang. Text: „A DISCOVERY FROM YOUR LIVING ROOM?“]

A product manager in Spain has already tried. Astronomy is his hobby. With a machine's help, he searched free NASA data, star by star. A single signal stood out. A possible planet, a little larger than Earth.

[BILD: Zoom in ein Kästchen: Sternenfeld, ein Punkt blinkt regelmäßig, ein kleiner Planet zieht vor seinem Stern vorbei. Einblendung „Planet candidate · not confirmed“.]

The professionals' software had seen it, and set it aside. He did not.

[BILD: Papierkorb-Symbol der Profi-Software mit Stempel „SET ASIDE“. Eine Hand nimmt das Signal wieder heraus und hält es ins Licht.]

Maybe the next discovery doesn't need a lab coat. Maybe it needs a question.

[BILD: Zurück im Gang. Die Figur klappt den Laptop zu und sieht zur Tür.]

## STATION 1 · LOCK 1 OF 4 · The Title

[BILD: Die Tür groß. Vier Schlösser leuchten nacheinander auf: TITLE · TIME · TOOLS · LAB. Oben rechts erscheint die feste Anzeige „LOCK 1 OF 4“, sie bleibt bis zum Lösungsteil stehen und zählt mit.]

But between a question and a discovery stands a door with four locks. A title. Time. Tools. A laboratory. Right now, all four are being picked. And the last one is the hardest.

The first lock. The title.

[BILD: Schloss 1 in Nahaufnahme, eingraviert ein Doktorhut. Die Figur steht davor, ohne Hut.]

Would anyone take you seriously without a doctorate? Stay with that product manager. His name is Pavel Rabtsevich.

[BILD: Kästchen „TESS · public archive“ öffnet sich: 126.000 Lichtpunkte als Raster, kleine Agenten-Lichter laufen die Reihen ab, schreiben Code-Zeilen, haken sich gegenseitig ab. Einblendung „Scientific American, 14 Oct 2026“.]

He pointed several machines at the public archive of a NASA space telescope. More than a hundred and twenty-six thousand stars. The machines wrote the code, ran it, and checked each other's work. They came back with a candidate. A world whose year would last about three days.

[BILD: Der Kandidat als Lichtkurve mit kleiner Delle, daneben der alte Stempel der Profi-Software „SET ASIDE“. Die Figur hält inne, statt zu jubeln.]

Then Rabtsevich did the thing that separates a scientist from a lucky guesser. He doubted his own result.

[KARTE: Pavel Rabtsevich, öffentliche Notiz, 7 Oct 2026 – "not statistically validated and not confirmed as a planet" · darunter zweite Zeile: "Models agreeing with each other isn't evidence"]

He published it with a plain label: "not statistically validated and not confirmed as a planet." And he gave himself a rule. "Models agreeing with each other isn't evidence."

[BILD: Das Teleskop dreht sich im Kästchen zurück zum selben Stern; Kalenderblatt „autumn 2026“, das Ergebnisfeld bleibt leer: „RESULT: PENDING“. Zitatkarte klein: Greg Laughlin, Yale – "a great example of human-AI teamwork".]

This autumn, the telescope was scheduled to look at that star again. The answer is not in yet. But an astronomer at Yale already calls the work a great example of teamwork between human and machine.

And if the planet turns out to be real, whose discovery is it?

[MID-ROLL]

He has a clear answer.

[KARTE C8: Pavel Rabtsevich, Scientific American, 14 Oct 2026 – "the research itself was mine: the question, the plan, the rules, the computing, the decisions on every candidate and what to publish."]

"The research itself was mine: the question, the plan, the rules, the computing, the decisions on every candidate and what to publish."

The machines did the searching. The question was his. It could have been yours.

[BILD: Zurück im Gang. Die Figur sieht kurz auf ihren eigenen Laptop, dann geht sie ein Regal weiter. Nächstes Kästchen: Kugeln, die sich zu einer geraden Reihe ordnen, einer Wurst.]

A possible planet can wait for a telescope. Mathematics is harsher. There, a claim is proven, or it is nothing. And it has a puzzle from nineteen seventy-five with a wonderful name. The sausage conjecture. It asks how to pack balls as tightly as possible. In higher dimensions, the claim goes, nothing beats a straight row. A sausage. Part of it had been proven. The rest stayed open.

[BILD: Ein Papierstapel wächst auf 116 Seiten, ein zweites Programm setzt Zeile für Zeile grüne Haken. Am Rand ein leerer Stuhl mit Schild „HUMAN REVIEWER“. Einblendung „arXiv, 7 Dec 2026“.]

This year, a man named Rory Stolzenberg pointed a machine at it. He says of himself that he is not a mathematician. Over a few months, under his direction, the machine wrote a proof. A hundred and sixteen pages. Then a second program checked every logical step, and it passed.

But read his own fine print. He has not verified the mathematics. And no human mathematician has checked the written argument.

[KARTE: Thomas Bloom, erdosproblems.com, in Quanta Magazine, 3 Aug 2026, über lange maschinengeschriebene Arbeiten – "But no human has read it, and no human is going to read it."]

That is the new trouble. Thomas Bloom, who runs a website of famous open math problems, warned this summer about long machine-written papers. "But no human has read it, and no human is going to read it."

[BILD: Regalwand mit nummerierten Mathe-Kästchen, eines nach dem anderen springt von „OPEN“ auf „SOLVED“. Die Hände, die sie öffnen, tragen Rucksäcke und Kaffeebecher, keine Talare. Einblendung „Quanta Magazine, 3 Aug 2026“.]

And still the lock keeps giving way. Those famous problems are falling this year, and Quanta Magazine reports what surprised Bloom. Most of the new results had come from hobbyists and undergraduates, using models that anyone can use.

[BILD: Ein Kästchen mit Dschungel-Höhenkarte, darin die Umrisse einer Maya-Anlage. Daneben liegt bereits ein älteres, verstaubtes Kästchen mit demselben Umriss, Etikett „published 2025“. Einblendung „Scientific American, 19 Nov 2026“.]

So why keep any lock at all? Because of what happened in November. An artificial intelligence researcher set dozens of machines loose on NASA laser scans. He announced a new Maya site. The ancient site was real. It just wasn't new. It had been published the year before. The reply from the field was short.

[KARTE: Sarah Parcak, Scientific American, 19 Nov 2026 – "This is why peer review exists"]

"This is why peer review exists."

[BILD: Schloss 1 springt auf. Drei kleine Zeichen leuchten daneben: Fragezeichen, offenes Datenregal, ein zweites Augenpaar. Anzeige: „LOCK 1 OF 4 · OPEN“.]

So is the first lock open? Yes. But look at what the careful ones have in common. A question of their own. Data that anyone can get. And a check from outside. Do those three things, and you are doing science. No title required.

[BILD: Die Figur geht weiter. Hinter ihr strömen plötzlich tausende kleine Lichter in den Gang, vorbei an ihr, auf die Tür zu. Schnitt direkt nach der Frage.]

One lock open. But one person with one question is a trickle. What happens when thousands of machines go searching at once?

[MID-ROLL]

## STATION 2 · LOCK 2 OF 4 · Time

[BILD: Anzeige springt auf „LOCK 2 OF 4“. Schloss 2 in Nahaufnahme, eingraviert eine Sanduhr, der Sand rieselt sehr langsam.]

The second lock. Time.

Discovery was slow. How slow? A biologist at Anthropic, the company behind Model Seven, names the old price of a single answer.

[CLIP C1: Peter Yoon, biologist at Anthropic – "It could take an entire PhD. So five years or six years of time to be able to figure out just one gene."]

[BILD: Ein einzelnes Gen als leuchtender Abschnitt auf einem langen DNA-Band, daneben ein Doktorhut. Gleichung im Bild: „1 GENE = 1 PhD“.]

One gene. One doctorate. That was the exchange rate.

[BILD: Tausende Agenten-Lichter verteilen sich auf die Regale mit dem Etikett „public DNA archives“. Auf dem Auftragszettel leuchtet eine Zeile: "anything that looks novel, unusual, or unprecedented". Einblendung „Anthropic, 17 Dec 2026“.]

This autumn, his company set out to break that rate. It sent teams of thousands of its Claude agents into public DNA archives. An agent is a copy of the model that works on its own. Their brief: find "anything that looks novel, unusual, or unprecedented."

[BILD: Ein Agent sitzt vor einer Wand aus rohen DNA-Buchstaben, Einblendung „up to 64,000 letters at a time“. Einzelne Buchstaben verbinden sich mit Linien zu Sternbildern.]

One of their methods is called genome gazing. No specialist software. The machine reads raw DNA, long stretches at a time, and looks for patterns. The team compares it to recognizing constellations in the stars.

[BILD: Trichter im Gang: oben 2,3 Millionen Lichtpunkte, in der Mitte zehntausende, unten fallen Kästchen in ein neues Regal mit dem Schild „CLAUDE CONJECTURES“. Die Zahl 270 steht nur klein am Regal, gesprochen wird sie erst am Ende der Station.]

In under three months, the machines raised more than two million leads. Tens of thousands looked strong enough to pass to a human. A first selection now stands in a public catalog. Its name is Claude Conjectures. A conjecture is a careful guess that still has to be tested.

How much is that? By the company's own account, its biologists would be "lucky to come up with a handful of comparably strong ideas in a year." Now the head of that team describes his mornings.

[CLIP C3: Eric Kauderer-Abrams, head of biology at Anthropic – "now we wake up every morning to a new feed with hundreds of findings."]

[BILD: Morgenlicht im Gang, ein Postkorb an Schloss 2 läuft über mit neuen Kästchen. Die Sanduhr im Schloss läuft plötzlich leer. Vor dem Korb ein einziger Tisch mit 17 kleinen Menschen, Einblendung „17 researchers · 690 top leads“.]

Hundreds. Before breakfast. And seventeen researchers to sift the best of them. Those are the company's own numbers, and no outsider has reviewed the selection.

[BILD: NEUE SZENE v3, die Kurve aus dem Paper. Die Kamera folgt dem überlaufenden Postkorb zurück durch den Gang bis zum verschlossenen Glasschrank aus dem Hook, Schild „MODEL 7 · internal“. Am Regal „CLAUDE CONJECTURES“ läuft ein Zeitstrahl über elf Wochen: Woche 1 bis 7 „MODEL 4“, das Regal füllt sich langsam; ab Woche 8 „MODEL 7“, die Agenten-Lichter wechseln auf Kanalgold, das Regal füllt sich schnell, am Ende steht der größere Teil der Kästchen im Model-7-Abschnitt (kein Zahlenwert im Bild). Bei „This channel has covered it before“ lehnt klein am Schrank das Titelbild von #103 „Anthropic: Superhuman AI by 2028“. Einblendung „Anthropic, paper, 17 Dec 2026“.]

Why so many, and why now? Partway through the search, the company switched its agents to the machine you cannot use. Model Seven. This channel has covered it before. Of the two hundred and seventy entries in the catalog, about two hundred came in the four weeks after that switch.

[BILD: ERKLÄRGRAFIK (dataviz-Skill, §13): die Kurve aus dem Paper, Fig. 4g, im Kanalstil nachgebaut. Zuerst ein bis zwei Sekunden die Originalabbildung im Rahmen „ORIGINAL · Anthropic paper, Fig. 4g“ als Beleg, dann baut sich dieselbe Kurve neu auf. Waagrecht „model capability“ (weaker → stronger), senkrecht „top-rated leads per billion tokens“. Sechs Punkte erscheinen nacheinander von links nach rechts, beschriftet Opus 5 · Mythos 5.1 · Opus 5.5 · Mythos 5.2 · Model 4 · Model 7. Die ersten vier liegen flach am Boden, Model 4 hebt ab, Model 7 steht ganz oben rechts in Kanalgold; die Linie biegt sich steil nach oben und endet bei Model 7. Bei „fifty times“ eine Klammer vom untersten zum obersten Punkt: „≈ 50×“. Keine Einzelwerte an den Punkten (das Paper nennt keine), Lage der Punkte nach der Originalabbildung. Die Figur steht klein am Fuß der Kurve und sieht hinauf. Quellenzeile im Bild: „Anthropic, 'Scaling agentic discovery reveals anomalous biological phenomena', 17 Dec 2026, Fig. 4g · 24-hour runs, no human input · the company's own measurement“.]

Remember the curve from the start? Here it is. The company's own chart lines up its recent models, weakest to strongest. With each stronger model, the line climbs faster. Not straight. Exponential. At the top: Model Seven. For the same work, it finds about fifty times as many top-rated leads as the weakest. And a single machine working alone would need about two months to match what a hundred of them do in one day.

[BILD: Die Achsenbeschriftung wird groß: „LEADS“, daneben durchgestrichen „DISCOVERIES“. Die sechs Punkte zerfallen in Kästchen mit dem Stempel „UNTESTED“ und fallen in die Schlange vor dem einen Labortisch. Kleingedrucktes unter der Achse, erst nach Faktencheck: „rated by Model 7 itself“.]

But read the label. It counts leads. Not discoveries.

[KARTE: Essay „Conjecture Machines“, AI Policy Perspectives, 15 Jul 2026 – "Refutations remain physical and institutional — and so, costly and slow." · zweite Karte: Anthropic, Paper, 17 Dec 2026 – "our experimental validation lags substantially behind"]

An essay this summer gave such systems a name: conjecture machines. They make ideas abundant and cheap. But to knock an idea down, you still need something physical. A bench. Trained hands. In the essay's words, that part stays "costly and slow." The team's own paper says it plainly: "our experimental validation lags substantially behind."

[BILD: Zwei Waagschalen: links ein Berg leuchtender Ideen, federleicht; rechts ein einzelnes Reagenzglas, schwer wie Gold. Text: „IDEAS: CHEAP · CHECKING: NOT“.]

Ideas just got cheap. Checking them did not.

[BILD: Im Nachbarregal dieselbe Waage noch einmal, diesmal mit Papierstapeln voller Formeln statt Kästchen. Einblendung „mathematics · October 2026“. Daraus öffnet sich der Clip-Rahmen.]

And biology is not alone. This October, another artificial intelligence company released hundreds of machine-written proofs in mathematics. The mathematician Terence Tao was among those reading them. That same month, he named what is happening.

[CLIP C11: Terence Tao, mathematician – "we are transitioning from an era of proof scarcity to proof abundance."]

[BILD: Clip im Rahmen mit „ORIGINAL FOOTAGE · Terence Tao, mathematician · Numberphile, Oct 2026“. Danach schwingt die Regaltür „CLAUDE CONJECTURES“ nach außen auf, zum Zuschauer hin. Ein Geldstapel mit Schild „UP TO $100 MILLION · FOR TESTING LABS“.]

From scarcity to abundance. He is talking about mathematics. But it is the same shift, and it explains the company's move. It cannot test its own pile. So it put the catalog online. And it offered up to a hundred million dollars to laboratories willing to test the entries.

[BILD: Schloss 2 springt auf. Anzeige: „LOCK 2 OF 4 · OPEN“. Die Sanduhr liegt leer am Boden, daneben staut sich eine Schlange von Kästchen vor einem einzigen Labortisch.]

So the second lock is open. The waiting has not vanished. It has moved, from the idea to the test.

[BILD: Die Figur steht an einer Startlinie im Gang. Die Linie rutscht nach vorn, bis direkt vor das Regal „CLAUDE CONJECTURES · 270“.]

And for you, the starting line has moved. A strong lead used to be rare, even for professionals. Now two hundred and seventy of them sit in a public list.

Two locks open. And some of what is in that catalog sounds impossible. So what did the machines actually find?

[MID-ROLL]

## STATION 3 · LOCK 3 OF 4 · The Tool

[BILD: Anzeige springt auf „LOCK 3 OF 4“. Schloss 3, eingraviert ein Mikroskop. Die Figur klappt den Laptop auf: zwei Fenster, „CATALOG“ und „15 BILLION PROTEINS · FREE ACCOUNT“.]

The third lock. The tool.

Knowing where to look, and owning the instruments to look there. For most people, this lock never moved. Until now. The catalog is free to read. Beside it sits a searchable library of fifteen billion proteins. A free account is enough.

[BILD: Die Figur steht vor dem Regal „CLAUDE CONJECTURES“, in der Hand eine einzige Laborschale, in die genau ein Kästchen passt. Text: „PICK ONE“.]

So open the catalog. And as the entries go by, pick one. Because no laboratory can test them all.

[BILD: Kästchen 1: eine Kühlschranktür, daran zwei kleine Zettel mit je fünf Buchstaben, die auf dieselbe Stelle eines DNA-Bands zeigen; eine Schere schneidet genau dort. Stempel: „FIRST LAB TEST · NOT IN HUMAN CELLS“.]

Start with a kitchen word. Fridge. It is the name of a new family of molecular scissors, hidden in viruses that attack bacteria. They aim a bit like CRISPR, the famous gene-editing tool. The machine predicted how they aim. The very first experiment worked. It has not been shown in human cells.

[BILD: Kästchen 2: ein Schlüssel, der fünfzig Jahre an einem Haken hängt, Staub; dann passt er in ein Schloss aus Kollagenfasern.]

Next, an enzyme from the bacterium E. coli. For more than fifty years, its real job stayed a mystery. The machine guessed: it breaks down a piece of collagen. A first lab test backs it.

[BILD: Kästchen 3: ein Korallenpolyp, der eine winzige Schere hält, daneben ein Fragezeichen. Kästchen 4: ein Band schneidet sein Mittelstück heraus und knotet die Enden zusammen, daneben Seeschnecke und Schlangenstern.]

Corals carry DNA scissors that look borrowed from bacteria. What for is still unknown.

And in animals from sea slugs to brittle stars, a protein that cuts a piece out of itself and stitches the ends back together. Never described in animals before.

[BILD: Die vier Kästchen tragen einen kleinen Laborstempel. Dahinter öffnet sich die lange Regalwand mit 266 ungestempelten Kästchen, die dunkler und fremder leuchten.]

Those four have a first lab test behind them. And here is the twist. Three of the four came from older, weaker models. The six boldest ideas in the paper all came from Model Seven. None of them has been tested yet. The lab is falling behind the machine. And those four are the tame ones. The rest is untested. And stranger.

[BILD: Code-Wörter aus drei Buchstaben laufen als Band vorbei; in einem Virus werden die Wörter fünf, acht, sechzehn Buchstaben lang. Einblendung „conjecture · untested“.]

Life reads its code in words of three letters. In some viruses, the machine suspects words of five, eight, even sixteen letters.

[BILD: Ein Hai gleitet durch das Regal, an seiner Schnauze leuchten erst wenige, dann hunderte Punkte auf. Einblendung „being tested: University of Chicago“.]

Sharks have only a few dozen known smell genes. The machine suspects hundreds, maybe thousands more. A lab at the University of Chicago is testing that one.

[BILD: Eine menschliche Zelle, darin zerschnittene Botschaften als Papierstreifen, die sich wieder zusammenkleben. Groß der Stempel „AN IDEA · UNTESTED“.]

And one idea comes close to your own body. After a virus attack, our cells may glue broken messages back together. Even more speculatively, that might help explain why infections sometimes trigger autoimmune disease. An idea. Untested.

[BILD: Die Figur mit der einen Laborschale vor der Regalwand, ein Kästchen leuchtet in der Schale. Dann fährt die Kamera zurück: Alle Regale tragen dasselbe alte Schild „PUBLIC ARCHIVE“, ihre Türen standen die ganze Zeit offen.]

So which one did you pick? Hold on to it. And none of this was locked away. The data was public all along.

[BILD: Die Figur im Gang, klein vor der Tür. Ruhiges Bild für den Abo-Aufruf, Abo-Knopf dezent unten.]

A door that opens for all of us. That is why this channel exists: so that the arrival of superintelligence goes well for everybody, not only for those who own the machines. Want that too? Then subscribe. Want to learn how films like this are made? I will share my knowledge soon. The waitlist is in the pinned comment.

[BILD: Die Regalwand „PUBLIC ARCHIVE“ in voller Länge, Einblendung „601 billion DNA letters“, davor winzig ein Mensch mit Lupe. Dann läuft ein Agenten-Licht zielstrebig durch den Gang, bleibt stehen, biegt in einen Seitengang ab. Am Regal: ein Faultier-Kästchen, daneben leuchtet ein Nilpferd-Kästchen auf.]

Public data. So why did no human see these things first? No person could read six hundred billion letters. And there is a second, odder reason. The machines wander.

One agent set out to disprove a claim about sloths. On the way, it stumbled on strange antibodies in hippos.

It had happened before, on an earlier search. That detour led to the team's first find. Its head tells it like this.

[CLIP C2: Eric Kauderer-Abrams, head of biology at Anthropic – "it was told to do X, and in the process of doing X, it noticed Y and decided, 'Screw it, I'm just going to go check this out because it looks interesting.'"]

[BILD: Das Protokoll des Agenten als Papierstreifen, ein Wort leuchtet: "spectacular". Dann zwei Würfelbecher: aus dem alten fällt selten ein Treffer, aus dem neuen fast immer. Einblendung „Anthropic podcast, 11 Dec 2026“.]

Call it curiosity, but carefully. The team says that first find came "in part by serendipity." Luck. When they repeated the search, older models found it maybe five percent of the time. Newer ones: ninety-five. Luck had become routine.

[BILD: Schloss 3 springt auf, aber eine dünne Kette bleibt hängen. Anzeige: „LOCK 3 OF 4 · OPEN*“. Im Regal die zwei frei zugänglichen Kästchen vom Anfang der Station: „CATALOG“ und „15 BILLION PROTEINS · FREE ACCOUNT“. Dahinter der verschlossene Glasschrank aus dem Hook: „MODEL 7 · INTERNAL MODELS“.]

So the third lock gives way. Public data, free tools. With one catch. In-house models like Model Seven are not on offer. Very few outside scientists have access.

[BILD: Die vier gestempelten Kästchen drehen sich um: auf der Rückseite überall derselbe Stempel „TESTED IN-HOUSE“. Schnitt direkt nach der Frage.]

Three locks open. But notice where each of those four lab tests was run. Inside the company that made the claims. So can any of this be trusted?

[MID-ROLL]

## STATION 4 · LOCK 4 OF 4 · The Laboratory · LÖSUNGSTEIL

[LÖSUNG]

[BILD: Anzeige springt auf „LOCK 4 OF 4“. Schloss 4, eingraviert ein Reagenzglas. Es ist das größte der vier und das einzige, das noch fest sitzt. Hinter der Tür Licht.]

The fourth lock. The laboratory.

[BILD: Im Schloss drei Zuhaltungen, die nacheinander aufleuchten: „TEST“ · „REPEAT, INDEPENDENT“ · „PUBLISH, EVEN IF IT FAILS“. Sie bleiben als kleine Prüfleiste unter der Anzeige stehen.]

This lock is different. It is the one you cannot open from your living room. It turns a guess into knowledge. And how it opens is well known. Somebody tests the guess. Somebody with nothing to gain repeats the test. And the result goes public, even when it fails. Hold the catalog against that. The head of the team is blunt about where it stands.

[CLIP C4: Eric Kauderer-Abrams, head of biology at Anthropic – "they're not scientific discoveries. They're not definitively proven yet. We still need to go in the lab and evaluate these things, and they don't deserve to be called discoveries till we get there."]

[BILD: Das Regal „CLAUDE CONJECTURES“ als Zählbild: 266 Kästchen grau „UNTESTED“, 4 mit Stempel „FIRST LAB TEST · IN-HOUSE“. Ein leeres Feld: „INDEPENDENT REPEAT: NONE REPORTED“. In der Prüfleiste leuchtet nur „TEST“ schwach, viermal.]

The honest count. Two hundred and sixty-six entries: untested. Four: backed by a first lab test, each one in the company's own lab. No independent repeat has been reported. And every author of the paper works for the company, and may hold a stake in it.

[KARTE: Anthropic, 17 Dec 2026 – "Some will undoubtedly prove false; others may already be known to scientists."]

The company itself says some entries "will undoubtedly prove false; others may already be known to scientists."

[BILD: Zwei Uhren am Labortisch: eine Stoppuhr „EXPERIMENT: HOURS“, ein Kalender „WHOLE TEST: WEEKS“. Die Schlange der Kästchen vor dem Tisch reicht bis in den Gang.]

And the lab is slow. The key experiment on those new scissors took hours. The whole test took weeks. The lab sets the pace.

[KARTE: Seth Shipman, Gladstone Institutes, WIRED, 17 Dec 2026 – "implicit support for that narrative of Claude as the driver of biological discovery"]

Then there is the question of who gains. A scientist at the Gladstone Institutes points out that every lab that tests an entry lends "implicit support for that narrative of Claude as the driver of biological discovery."

[KARTE C5: Dario Amodei, CEO Anthropic, CBS, 13 Dec 2026 – "There is a flurry of things coming just from looking through the genome." · daneben Börsenglocke, Einblendung „IPO · CBS: the biggest stock market debut in Wall Street history“ · CNN, 8 Oct 2026 – "craft a more positive narrative"]

That word, narrative, matters. Days before the catalog appeared, Anthropic's chief executive, Dario Amodei, went on American television with this line. "There is a flurry of things coming just from looking through the genome." His company had the biggest stock market debut in Wall Street history. Finds like these, CNN wrote in October, help tech bosses "craft a more positive narrative."

[BILD: Das Kleingedruckte am Geldstapel wird lesbar, Zeile für Zeile als Anhänger an der Tür: „INSTITUTIONS ONLY“ · „PAID CLAUDE PLAN · YEAR 1 FREE“ · „PROVISIONAL PATENTS: 2 OF 4“ · „OWN DRUG PROGRAMS SINCE OCT“. Einblendung „conjectures.claude.com, grants FAQ“.]

So read the terms. The money goes to institutions, not to individuals. To receive it, a lab needs a paid Claude plan. The first year is free. Funded labs keep their results. But the company has already filed provisional patents on two of its own four findings. And since October, it has run drug programs of its own.

[BILD: Drei Tafeln nebeneinander im Gang: „LEADS: WORTH TESTING“ · „PROOF: MISSING“ · „INVITATION: GENEROUS + GOOD BUSINESS“.]

So here is what the evidence says. The leads are worth testing. The proof is still missing. And the invitation is generous and good business at the same time.

[BILD: Der einzige Labortisch hinter Schloss 4, davor die lange Schlange. An der Tischkante ein Firmenschild. Schnitt direkt nach der Frage.]

Which leaves the question behind the fourth lock. If checking is the new bottleneck, who gets to do the checking?

[MID-ROLL]

[BILD: Das Reagenzglas aus der Waage, jetzt golden. Im vierten Schloss steckt ein einziger Schlüssel, eine Hand mit Firmenmanschette hält ihn. Die Figur hält ihre eine Laborschale mit dem gewählten Kästchen hoch, sie steht ganz hinten in der Schlange. Die Anzeige bleibt auf „LOCK 4 OF 4“, darunter erscheinen drei leere Felder: was noch fehlt.]

Checking is the new gold. Four entries have a first test. Tens of thousands of leads are waiting. And for now, one company draws the map and pays for the digging. That is no villain's plot. It is what happens when one firm owns both the machine and the budget. And the entry you picked? Whether it ever reaches a bench depends, for now, mostly on that one company's money. So what would it take to open the last lock for everybody? Three things.

[BILD: Feld 1 „INDEPENDENT MONEY“: Neben dem einen Labortisch entstehen weitere, mit Schildern von Universitäten und Stiftungen. Einblendung: Paper-Zitat "testing at a larger scale is needed to learn how often conjectures hold". Dann im Mathe-Regal ein Schreibtisch mit einem Stapel von rund dreihundert Arbeiten, zehn davon aufgeschlagen und abgehakt, Einblendung „about 10 of 300 read“. Daraus öffnet sich der Clip-Rahmen.]

First, testing money that does not come from the company that made the claims. Public money. Foundation money. The company's own paper admits that "testing at a larger scale is needed to learn how often conjectures hold." Mathematics has the same problem. Remember the mathematician Terence Tao? Of some three hundred machine-written papers, he had looked at about ten. Here is how he describes the rest.

[CLIP C12: Terence Tao, mathematician – "we have this pile of stuff to go through which we didn't ask for but we have it anyway and there will be some good stuff in there and some rubbish but we don't know what the percentages are yet."]

[BILD: Clip im Rahmen mit „ORIGINAL FOOTAGE · Terence Tao, mathematician · Numberphile, Oct 2026“. Danach zwei Stapel nebeneinander: links Formeln, ein Programm setzt Haken; rechts Kästchen aus dem Katalog, davor ein einzelner Labortisch und eine Münze. Neben dem einen Labortisch entsteht ein zweiter mit dem Schild „Google.org fund, 17 Dec 2026“.]

Good work and rubbish, in unknown shares. A mathematician can at least let a computer check each step. A biologist needs a laboratory, and money. And that money has begun to move. On the very day the catalog appeared, Google's charity arm opened its own fund for lab tests. Another tech giant, yes. But a second purse. The objection is fair: the company already pays, so why not let it? Because whoever pays decides what gets tested.

[BILD: Feld 2 „OPEN RESULTS“: Aus den Laboren kommen Kästchen zurück ins Regal, auch solche mit rotem Stempel „DID NOT HOLD“; sie stehen sichtbar neben den Treffern. Zitatkarte: Sarah Parcak, Scientific American, 19 Nov 2026 – "We need other people to tell us we're wrong". Dann ein Patentstempel, der über einem Kästchen aus dem „PUBLIC ARCHIVE“ schwebt, mit Fragezeichen.]

Second, every result in the open. Failures included. Today the company only asks its funded labs to publish what they find, including results that came to nothing. It should be a condition. The scientist who answered the Maya claim gave the reason in one line. "We need other people to tell us we're wrong." And what a machine pulls out of public data: should that become private property? That question needs a public answer before the patents pile up.

[BILD: Feld 3 „OPEN ACCESS“: Das Tor im Gang trägt ein Firmenschild und ein Drehkreuz. Einblendung „per conjecture: $120,000 cash + $100,000 Claude credits“. Zitatkarte C9: Seth Shipman, Gladstone Institutes, WIRED, 17 Dec 2026 – "I would rather see researchers using Claude themselves … rather than accepting a pre-defined conjecture from Anthropic."]

Third, access without a leash. Almost half of each grant is not cash. It is a voucher, to be spent on the company's own machines. A free year and a free protein library are a good gate. But the gate belongs to one company. The scientist at the Gladstone Institutes would rather see researchers using the tool themselves than accepting a ready-made guess from the company. So the grant should not hang on a paid plan. And outside scientists should get the models the company keeps in-house.

[KARTE: Eric Kauderer-Abrams, Fortune, 17 Dec 2026 – "We think that credit belongs to whoever pursues this and turns one of these into something"]

To be fair, the team's head says the credit "belongs to whoever pursues this and turns one of these into something." Hold the company to that sentence.

[BILD: Die drei Felder sind beschriftet, aber noch gestrichelt: gefordert, nicht erfüllt. Die Figur steht davor, Laptop unter dem Arm. Schnitt direkt nach der Frage.]

That is the work for governments, foundations and the company itself. But what can one person with a laptop do tonight?

[MID-ROLL]

[BILD: Der Gang füllt sich mit vielen kleinen Figuren in Alltagskleidung, die Kästchen tragen. Ein Regal voller Kometen: fast alle Kästchen tragen das Schild „FOUND BY VOLUNTEERS“. Einblendungen „NASA, 28 Oct 2026: 5,204 comets and counting“ · „Zooniverse, 29 Jun 2026“.]

More than you might think. You would be joining a long line. Most of the comets we know were found by volunteers. On a single platform, called Zooniverse, more than three million people have already done science in their spare time.

[BILD: Das Sofa aus dem Hook. Der Laptop der Figur als kleines Labor: drei Fenster öffnen sich nacheinander: „CATALOG · 270 ENTRIES · FEEDBACK FORM“, „PROTEIN LIBRARY · FREE ACCOUNT“, „REPORT HERE: Minor Planet Center · open math problems“. Bildtext kurz: „YOUR LAPTOP IS A LAB“.]

So, tonight, from your living room. For the first three locks, your laptop is the lab. Open the catalog. Anyone is welcome to work on any entry, with or without a grant. Search the protein library with a free account. If something catches your eye, the catalog has a feedback form. Or pick a field with public data and a place to report. The Minor Planet Center takes reports of new objects in the sky. The list of open math problems takes a proof that a program has checked. Hundreds were still open this summer.

[BILD: Die Figur tippt eine einzige Zeile. Über dem Laptop erscheint ein großes Fragezeichen aus Licht.]

Then bring the one thing no catalog can hand you. A question of your own.

[BILD: Vier kleine Prüfzeichen erscheinen nacheinander neben dem Fragezeichen: Bücherregal „already known?“, zwei Roboter mit durchgestrichenem Gleichheitszeichen, ein zweites Augenpaar, ein offener Ordner „rerun“.]

And when you think you have found something, work like the product manager in Spain. Call it a candidate. Never count agreeing machines as proof. Publish it so that anyone can run it again. Then add the lesson of the Maya site. Search what is already known, and ask someone from outside. Each rule protects you from the same person. Yourself.

[BILD: Die Tür in voller Größe. Drei Schlösser offen, im vierten steckt der Schlüssel, halb gedreht; die Hand mit Firmenmanschette hält ihn noch, daneben die drei gestrichelten Felder aus dem Lösungsteil. Anzeige: „LOCK 4 OF 4 · HALF TURNED“. Oben klein die Titelzeile als Frage: „ANYONE CAN BE A SCIENTIST NOW?“]

So can anyone be a scientist now? To ask, to search, to doubt your own result: yes. Three locks are open. The fourth is half turned. A guess becomes a discovery only when someone tests it. And whoever pays for the test holds the key. For this catalog, that is still mostly one company. Whether that key gets shared is being decided now. By who else pays. And by whether the results stay public.

[BILD: Die Maschinenlichter bringen Kästchen zu tausenden. Die Figur hält nur das eine Fragezeichen aus Licht. Es ist heller als alles andere im Gang.]

[KARTE C10: Gustavo Sudre, King's College London, CNN, 8 Oct 2026 – "the questions worth asking in science don't stay hidden in databases waiting to be found. They come from us — from what we care about, what worries us."]

The machines can deliver guesses by the thousand. A researcher at King's College London named what they cannot deliver. "The questions worth asking in science don't stay hidden in databases waiting to be found. They come from us, from what we care about, what worries us."

And Model Seven is not the last model. Each new one has found more than the one before. The next is already coming.

The next discovery won't need a lab coat. It will need a question.

[BILD: Schlussbild, 15 s, Platz für Endscreen: Die Tür steht so weit offen wie noch nie, der Gang wird hell, die Figur drückt sie ein Stück weiter auf und geht hindurch. Musik läuft weiter. Abo-Knopf dezent.]

This channel exists so that the arrival of superintelligence goes well for everybody. Want that too? Then subscribe. Want to learn how films like this are made? I will share my knowledge soon. The waitlist is in the pinned comment.

The door has never stood this far open. It's your turn.

[NOTIZ ANHANG für Lead und Faktencheck.
a) CLIPS, Marken im Quellvideo geschätzt, am Video prüfen: C1 POD11 ~11:00 (7 s) · C2 POD11 ~26:00 (10 s) · C3 POD17 ~1:00–1:20 (5 s) · C4 POD17 ~3:20–3:40 (12 s) · C11 Numberphile ~0:16–0:22 (6 s) · C12 Numberphile ~19:10–19:22 (12 s). Im Film bei ~5:10 (C1), 6:29 (C3), 8:01 (C11), 12:04 (C2), 13:23 (C4), 16:38 (C12); Abstände 72 / 87 / 237 / 68 / 183 s (v2: 72 / 51 / 237 / 69 / 183; die neue Szene liegt zwischen C3 und C11). Zusammen 52 s = 4,0 %, je Quelle 2 Clips und höchstens 18 s. Numberphile ist ein unabhängiger Kanal, Ampel gelb: kurz halten, einordnen (steht jeweils davor und danach). C11 liegt in den ersten Sekunden des Videos: auf Musik prüfen; liegt Musik darunter, nur Zitatkarte oder denselben Satz im Hauptteil suchen. Jeder Clip endet auf einem ganzen Satz.
b) FAKTENZETTEL: Korrektur 13 („Tao-Clips unbelegt, nicht verwenden“) widerspricht dem Nachtrag (C11 und C12 per Transkript bestätigt). Bitte im Faktenzettel bereinigen, sonst stolpert der Faktencheck. NEU v3: Korrektur 16 führt „#103 Model 7“ als Tabu; Jakobs Auftrag vom 18.12. hebt das für diesen Film auf. Bitte als Nachtrag in den Faktenzettel schreiben, zusammen mit den Model-7-Belegen aus c).
c) FAKTENCHECK, NEU IN v3 (Model 7). Quelle für alles: Anthropic-Paper „Scaling agentic discovery reveals anomalous biological phenomena“ (17 Dec 2026, im Auftrag „Claude Conjectures“ genannt), gedruckte Seiten 5 und 11, Abbildungen 2 (S. 6) und 4 (S. 12), Methoden S. 29, 31 und 36. Die wörtlichen Stellen nennt der Auftrag vom 18.12. als geprüft; ich habe sie im PDF nachgelesen. Eigene Ableitungen daraus: „The latest reason is an artificial intelligence you cannot even use“ (Zuspitzung: Model 7 ist der Grund für Menge und Zeitpunkt der Liste, nicht dafür, dass Laien forschen dürfen; Belege "after the switch to Model 7, leads accumulated faster and were twice as likely to be rated 3 or higher" und "~75% of curated conjectures were first found after the switch to Model 7"; „cannot use“: internes, nicht veröffentlichtes Modell, vgl. #103 und den WIRED-Satz zum Zugang) · „Its maker keeps it in-house“ · „It helped read the DNA of life“ („helped“: "primarily with two internal models, Model 4 from week 1 and Model 7 from week 8, alongside other Claude models") · „Out came tens of thousands of possible discoveries“ (wie v2 "tens of thousands of candidate discoveries"; Ergebnis der ganzen Suche, nicht von Model 7 allein) · „Just bring a laptop and a question“ (Zuspitzung wie v2 „Just a laptop, a free evening, and a question of your own“) · „Partway through the search, the company switched its agents to“ ("primarily with Model 4 for seven weeks, and then continued them with Model 7 for an additional four weeks"; "the switch to Model 7") · „Most of the catalog was found after that switch“ ("~75% …"; die „curated conjectures“ sind die 270 Einträge: "Tests were built for the 270 curated conjectures") · „its recent models, weakest to strongest“ (sechs Modelle nach Fähigkeits-Index: Opus 5, Mythos 5.1, Opus 5.5, Mythos 5.2, Model 4, Model 7; „recent“ nach dem Abstract "across recent model generations") · „With each stronger model, the line climbs faster“ ("rose roughly exponentially with model capability") · „At the top: Model Seven“ ("With 30 agents, Model 7 produced the most leads, and its margin was even larger for top-rated leads … it led in all three datasets and at every team size") · „For the same work, it finds about fifty times as many top-rated leads as the weakest“ ("top-rated leads per token … increasing about 50-fold across six models"; „for the same work“ steht für „per token“, „the weakest“ ist Opus 5 am unteren Ende der Kurve; gemessen in 24-Stunden-Läufen ohne Menschen, die Kurve gilt für Teams aus 30 Agenten) · „It counts leads. Not discoveries.“ (Achse "top-rated leads per billion tokens"; deckt sich mit Clip C4) · „the company behind Model Seven“ und „In-house models like Model Seven are not on offer“ (zwei interne Modelle laut Paper; der Zugang steht wie in v2 im WIRED-Satz hinter „Very few outside scientists have access“) · „This channel has covered it before“ (#103, live 14.12.). NUR IM BILD, vor dem Bau prüfen: Zeitstrahl Woche 1–7 „MODEL 4“, ab Woche 8 „MODEL 7“ (Fig. 2i und Methoden) · Lage der sechs Punkte nach Fig. 4g, ohne Einzelwerte · Kleingedrucktes „rated by Model 7 itself“ ("All grading was performed by Model 7", Methoden S. 36; steht nicht in der Liste geprüfter Fakten des Auftrags).
AUS v2 ÜBERNOMMEN, eigene Ableitungen: „So a first list went online“ (270 von Zehntausenden) · „He did not.“ · „This October, another artificial intelligence company released hundreds of machine-written proofs“ (Nachtrag: OpenAI, Anfang Oktober, hunderte Mathe-Beweise; Firmenname bewusst nicht gesprochen; „machine-written“ prüfen) · „was among those reading them“ und „Of some three hundred machine-written papers, he had looked at about ten“ (Tao ~17:46) · „That same month“ (Video Oktober 2026) · „it is the same shift“ und „It cannot test its own pile“ (Urteil des Films; Belege "far more than one group can pursue", "lags substantially behind") · „A strong lead used to be rare, even for professionals“ (aus "lucky to come up with a handful … in a year") · „two hundred and seventy of them“ (266 Vermutungen + 4 Befunde) · „That detour led to the team's first find“ (Paper "One agent went beyond the initial request"; POD11 zum ersten Fund) · „It is the one you cannot open from your living room“ · der Maßstab „tests / nothing to gain repeats / goes public, even when it fails“ (Haltung des Films, deckt sich mit Forderung 1 und 2) · „Mathematics has the same problem“, „Good work and rubbish, in unknown shares“ und „A mathematician can at least let a computer check each step. A biologist needs a laboratory, and money.“ (Einordnung des Films, nicht Taos Worte) · „And that money has begun to move“ (Google-Fonds) · „depends, for now, mostly on that one company's money“ (Urteil; der Google-Fonds folgt gleich danach) · „a voucher“ für "$100,000 in Claude credits" · „the catalog has a feedback form“ · „named what they cannot deliver“ (Sudre sprach am 8.10. über den ersten Fund, nicht über den Katalog; die Karte trägt das Datum). In v3 entfallen: „No degree. No lab of your own. No permission.“ und „a free evening“.
d) FAKTENCHECK, aus v1 übernommen: „Models agreeing …“ als Rabtsevichs Regel · „an astronomer at Yale“ (Laughlin) · Bloom „runs a website of famous open math problems“ · „Part of it had been proven. The rest stayed open.“ (aus „neu für 5 bis 39“) · „Over a few months“ (Juli bis Oktober) · Parcak als „the field“ · „published the year before“ · „This autumn“ (TESS-Termin UNSICHER, nur mit „The answer is not in yet“) · „seventeen researchers to sift the best of them“ · „six hundred billion letters“ (601 Mrd.) · „Days before the catalog“ (13.12. zu 17.12.) · „Almost half of each grant is not cash“ (100 von 220 Tsd. $) · „Google's charity arm“ (Google.org) · Shipman als „The scientist at the Gladstone Institutes would rather see …“ (C9 sinngemäß) · „For this catalog, that is still mostly one company“ (Urteil des Films). Entfallen gegenüber v1: „these machines“ für NASA „SI“, van Doorn, Kundaje, Umfrage 37 %.
e) OFFENE PUNKTE:
1. Personen-Check §2.5f für Terence Tao (neu im Film) vor der Hörfassung.
2. Tao sagt im selben Video bei ~14:20 auch "these AIs are depleting our pool of questions and not replenishing them". Der Faktenzettel führt das als Gegenposition zum Kernsatz; im Film kommt es nicht vor. Kontext am Video lesen. Meint er, dass den Menschen die Fragen ausgehen, gehört ein ehrlicher Halbsatz vor das Sudre-Zitat.
3. Laufzeit und sechste Mid-Roll-Marke: mit Clips 21:34, mit Schlussbild ~21:49 (v2: 20:59 und 21:14). §3.9 verlangt über 21 Minuten sechs Marken; das Prüfskript rechnet nur die Sprechwörter (20,7 Min, also fünf, kein Befund). Mit der neuen Szene liegt der Film jetzt auch ohne Schlussbild über 21 Minuten. Es entscheidet die echte Zeitachse der Hörfassung. Wird die sechste Marke fällig, passt sie hinter „And if the planet turns out to be real, whose discovery is it?“ (~2:21; erste Marke frühestens 2:00, Abstand zur nächsten 2:38). Reserve zum Kürzen ohne Verlust, zusammen 43 Wörter = 18 s (reicht nicht, um unter 21:00 zu kommen): „That is no villain's plot. It is what happens when one firm owns both the machine and the budget.“ (19 Wörter), „An agent is a copy of the model that works on its own.“ (12), „Hundreds were still open this summer.“ (6), neu „This channel has covered it before.“ (6).
4. Abstände nahe an der Grenze von 4:00: Mid-Roll 1 zu 2 = 3:58 (v2: 3:22, neu durch die Szene), Mid-Roll 2 zu 3 = 3:57 (wie v2). Läuft die Hörfassung länger: in Station 2 „This channel has covered it before.“ oder „An agent is a copy of the model that works on its own.“ streichen, in Station 3 wie in v2 „They are the tame ones.“ oder „Public data, free tools.“
5. Verpackung: Der Hook ist weiter auf Titel B und die drei Du-Bildtexte gebaut (Titel B bei 0:00, DNA-Nachricht für Titel A bei 0:10–0:16, „make a discovery“ für Titel C in der Frage ab 0:27). Kein Titel und kein Bildtext nennt Model 7; der Name fällt bei 0:07 als Grund hinter dem Titelversprechen. Soll Model 7 auch in Titel oder Bild, ist das eine neue Titel-Runde. Die Varianten B (Du und die verschlossene Maschine zuerst) und C (die Zahl zuerst) stehen in hook-varianten-v3.md.
6. „its Claude agents“ wie v1: sachliche Zuordnung, keine Offenlegung nach §1.10; bei Bedenken „its“ streichen.
7. Aussprache für die Sprachausgabe prüfen: Rabtsevich, Stolzenberg, E. coli, Zooniverse, Tao, Conjectures. Neu: „Model Seven“ ausgeschrieben wie in #103, im Bild „MODEL 7“.
8. Gestrichen und für Beschreibung oder Faktencheck weiter belegt: Boden-Bakterien-Fund (Staunen-Fakt 8), Kundaje, "may overlap with what you propose", Umfrage 37 %, van Doorn, NASA-Satz. Der Zwergplanet bleibt wie in v1 draußen (#110).
9. Forderung 3 gegen #103: Station 4 fordert „outside scientists should get the models the company keeps in-house“. Mit Model 7 im Hook und im Haken von Station 3 heißt das hörbar: auch Model 7. #103 hat erzählt, dass der Sicherheitsbeauftragte der Firma die Ausweitung von Model 7 gestoppt hat. Der Satz ist Wortlaut v2 geblieben; will der Lead die Spannung auflösen, reicht ein Halbsatz wie „…, once they are safe to share.“ (gegen #103 prüfen).
10. Rabtsevich im Hook: „With a machine's help“ ist Wortlaut v2 und meint seine eigenen Werkzeuge, nicht Model 7. Welche Modelle er nutzte, steht nicht auf dem Faktenzettel, deshalb kein Zusatz. Im Bild keine Verbindung vom Glasschrank zu seinem Laptop zeigen.
11. Wer die Spuren bewertet hat: Laut Methoden-Teil bewertete Model 7 alle Spuren selbst, auch die eigenen (blind gegenüber dem Modell, das die Spur notiert hat; Stichproben wurden von anderen Claude-Modellen nachbewertet). Im Skript steht das nur als Kleingedrucktes im Bild. Nach Faktencheck wäre hinter „Not discoveries.“ ein Satz möglich: „And the grades came from Model Seven itself.“ (8 Wörter).
12. Originalabbildung: Die Szene zeigt Fig. 4g ein bis zwei Sekunden im Original, dann den Nachbau im Kanalstil. Ob das Original gezeigt werden darf, klärt der Lead; sonst nur der Nachbau mit Quellenzeile.
13. „Most“: Das Paper nennt "~75%" wörtlich (S. 5). Gesprochen ist nach Vorgabe nur „Most of the catalog“; „About three quarters“ wäre gedeckt, brächte aber ein zweites Zahlwort neben „fifty“.
14. Belegt und nicht verwendet (eine Zahl je Szene, §5.1): "top-rated leads rose about tenfold per billion output tokens after the switch to Model 7" (Fig. 2e) und "a single agent would need an estimated two months to match 24 hours of 100 agents" (Fig. 4h). Zur Vorsicht bei der Zehnfach-Zahl: Die beiden Zeiträume unterschieden sich laut Methoden auch in Daten, Prompts und Agentenzahl.]
