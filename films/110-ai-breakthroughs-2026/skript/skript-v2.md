<!--
ÄNDERUNGEN v2 (17.12.2026) gegenüber skript-v1.md. Grundlage: kritik-v1.md (Note 6,5) und die acht Entscheidungen des Produzenten.
Maße: 3.144 gesprochene Wörter (v1: 3.013) = 21:40 Ton bei 145 Wörtern pro Minute. Mit sechs Clips (72 s) und elf Pausen etwa 23:00, dazu 15 s Endkarte. Zeiten in den Stations-Kommentaren sind geschätzte Filmzeiten.
1. Sechs Werbe-Marken statt fünf, etwa bei 5:47 · 8:27 · 11:18 · 14:10 · 17:24 · 20:08 (Abstände 2:40 / 2:50 / 2:52 / 3:14 / 2:43, danach 2:51 bis zum Ende des Tons). Endspiel neu: Marke 5 fragt "Which of them actually happened?", der Block danach antwortet sofort ("None of them."). Marke 6 steht vor "Number one."
2. Liste: Baidu/Dubai ist in Platz 17 aufgegangen (fahrerlos als normaler Dienst in zwei Ländern: Amerika und China, Dubai als Ausfuhr). Platz 29 neu = E13, Gemini-Reaktion, Stempel CLAIMED, gesprochen mit dem Satz, wer behauptet. Sonst keine Nummer geändert.
3. Station 1 ist eine Kette: jeder Platz endet mit einer Wendung in den nächsten, vier Brücken sind offene Fragen. Der Stempel wird ab Platz 30 gesprochen (confirmed bei etwa 1:14, claimed bei 29, peer review bei 28).
4. Zweifel gebündelt: Kein Platz endet mehr auf einem Dämpfer. 13 Plätze haben keinen gesprochenen Vorbehalt mehr (28, 27, 26, 25, 23, 22, 17, 15, 14, 12, 6, 5, 4), ihre Vorbehalte stehen im Bild. Gesprochen bleibt ein Vorbehalt nur als ein Satz mit sofortiger Wendung: wo der Stempel selbst die Geschichte ist (29, 16, 13, 11, 10, 9, 1), wo die Faktenzettel es ausdrücklich verlangen (19, 8, 2) und wo er die Wendung trägt (30, 24, 21, 20, 18, 7, 3). Der eine große Zweifel-Moment je Station: Tao bei 24, die Biologen bei 16, Mary und Mayo bei 9 und 8, Zeitpunkt und fehlender Leser bei 1. Bei 20, 17 und 2 steht das Feste zuletzt.
5. Platz 1 neu gebaut: ein Satz, was die Vermutung ist ("hidden pattern" ist die Formulierung des Produzenten, gestützt auf "underpins how we count primes" im Faktenzettel), Fachbegriff nur als Bildzeile, Clay-Satz "a moment of enormous historic significance", Zweifel am Zeitpunkt in zwei Sätzen plus Urteil. Wunder etwa 150 Wörter, Zweifel etwa 65. Der Stempel im Bild deckt nur, was der Faktenzettel als maschinengeprüft belegt.
6. Alle Formulierungen aus Abschnitt 6 der Kritik korrigiert (Hook, 30, 28, 25, 18, 17, 15, 13, 10, 8, 7, 6, 4, Heimroboter, 3). Zusätzlich: Platz 10 "an assistant like it is on your phone", Platz 15 "Then a children's hospital" statt "This year" (belegt ist das Jahr der Veröffentlichung), Platz 6 "the journal Annals of Mathematics". Nicht benutzt, weil ohne Quelle im Faktenzettel: "worth a million dollars" bei Platz 1, Gowers als Fields-Preisträger, "leading journal".
7. Gestrichen nach §5.5a: Füllsatz im Hook, Baidu als eigener Platz, Zielmarke bei 17, Zahlenkette bei 16, Angebots-Streit bei 11, Fields-Satz bei 7, Namenszusatz bei 8, zwei Sätze im Block "nicht passiert", zwei von acht "Who checked it?". Dafür neu: Riemann-Erklärung, Hände-Bild bei 28, Golden Gate verständlich, Halbsatz zu Erdős, schärferer Weg nach vorn, Sutherland-Urteil und Clay-Satz bei 1, Brückenfrage vor Platz 4 (seine Titelzeile steht dafür im Bild).
8. Gesprochene Mengen von etwa 72 auf etwa 53 gesenkt (rund 2,3 pro Minute; ohne Titelworte und Zähl-Wörter wie "two stamps" oder "three questions" etwa 45, rund 2 pro Minute). Monats-Satzanfänge von etwa 10 auf 5. Elf offene Fragen in den ersten elf Minuten, größter Abstand 1:24. Regie-Tags: 11 pause, 8 curious, 3 warm, 2 thoughtful, keiner in Minute 1, keiner leise. Für die Sprachausgabe entschärft: kein mehrdeutiges "read" oder "live" mehr ("is checked by", "re-examine", "in real time").
9. Sechs Clips wie in v1 (C2, C6, C8, C4, C3, C7), zusammen etwa 72 s, rund 5 Prozent. C2 auf höchstens 15 s. C6, C8 und C7 haben in clips.json keinen Wortlaut und tragen deshalb die Zeile mit Ersatzkarte; die Karten für C6 und C8 sind geändert, damit sie den Ton nicht wiederholen.
10. regel_check.py auf der Kopie ohne Kommentare (/tmp/f110/skript-v2-ohne-kommentare.md): Exit 1, 4 Hinweise, 0 HART. Zwei Hinweise sind Titelworte in Minute 1, zwei sind der erlaubte Kurs-Satz. Kein Hinweis zu den Werbe-Marken: bei 3.144 Wörtern, also über 21 Minuten Ton (ab 3.046 Wörtern), erwartet das Werkzeug selbst sechs, darunter würde es fünf verlangen. Die sechs sind Absicht.
-->

[NOTIZ: Film 110 · Skript v2 · 17.12.2026 · Texter. Grundlage: REGELN.md, geruest-v2.md, kritik-v1.md, faktenzettel-v1.md (Korrekturen zuerst), ersatz-kandidaten-v1.md (E1 bis E13), clips.json. Gesprochen wird nur, was nicht in eckigen Klammern und nicht in einem Kommentar steht. BILD = Einblendung, Stempel, Zähler, Quellenzeile. CLIP = Original-Ton aus clips.json. Kurze Klammern wie pause, curious, thoughtful, warm sind Regie für die Stimme, immer volle Sprechstimme, nie leise. Zahlen stehen so da, wie sie gesprochen werden. Vor der Sprachausgabe die Marken für Werbepause und Lösungsteil entfernen. Aussprache vor der Stimme prüfen: Erdős, Alpöge, Koblischke, Lång, Malmö, Lean, METR, OpenAI, Navier–Stokes, Herculaneum, Vesuvius, Buzzard, Gowers, Dominica, leukaemia, Riemann, papyrologists, Sutherland, Bridson, Hibbert, Buckmaster, CRISPR, AlphaGenome, Gemini. Nur im Bild, nie im Ton: Dirichlet, Mathlib, Molecule.one.]

<!-- Hook · etwa 0:00 bis 1:01 -->

[BILD: Thumbnail motif: night sky over a city, one small figure looking up. Big text as on the thumbnail. Counter top right: No. 30. Readable with the sound off.]

These are the thirty biggest breakthroughs of artificial intelligence in twenty twenty-six.

[BILD: A chat window glowing in a dark living room. Three typed lines: recipe, email, second opinion.]

All year, you talked to it. A recipe. An email. A second opinion. And it talked back.

[BILD: Above the roof, three stars light up, one per sentence: a charred scroll · a phone showing a grandchild's name · a page of formulas.]

Meanwhile, a machine like it found the words inside a scroll that a volcano had burned shut. Another let a woman who had lost her voice talk to her grandchildren. And a third, with a mathematician, found a proof of the most famous unsolved problem in mathematics.

So how much of that is real?

[BILD: The page of formulas. A green tick runs down every line. Beside it, an empty reading chair.]

Take that proof. A computer has checked every line. No human has finished reading it.

[BILD: Loud headline cards crumble. One quiet star keeps burning over a hospital window.]

Some of the year's loudest claims did not hold up. Some of the quietest are already in hospitals, finding cancers that would have been missed.

[BILD: Three stamps land in rhythm: CONFIRMED · CLAIMED · DISPUTED.]

So every place on this list carries a stamp: confirmed, claimed, or disputed.

This was the year artificial intelligence stopped talking and started discovering.

<!-- Station 1 · Platz 30 bis 21 · etwa 1:01 bis 5:47 -->

Number thirty.

[BILD: No. 30 · star 1 lights · stamp CONFIRMED · caption: GFZ Helmholtz Centre for Geosciences, Nature Communications 2026 · pattern weeks to months before 3 of 5 past earthquakes, nothing before the other 2 · quote card Sadegh Karimpouli: "This does not mean we can predict earthquakes in a deterministic way."]

Earthquakes. Researchers stopped telling a machine what to look for, and let it sort the tremors itself. A pattern appeared, weeks to months before some big earthquakes. Before others: nothing. So the stamp says confirmed: as a pattern, not as a prediction. No alarm on your phone yet. But a first look at what a real warning could be.

[curious] That machine only listened. Could one invent an experiment?

Number twenty-nine.

[BILD: No. 29 · stamp CLAIMED · caption: Molecule.one with Google DeepMind · system "Gemini-Maria" · ChemRxiv preprint, 30 Nov 2026, by the companies involved, not peer-reviewed · first round: 384 experiments, failed · second round: 37 of 96 · final run: 6 of 7 · small print: the reaction removes a single nitrogen atom and joins two common building blocks, a motif found in many medicines]

One did, say the companies behind it. In three days, a system built on Google's Gemini proposed a new chemical reaction, and the plan to test it. Robots ran it. The first round failed, for a reason neither machine nor chemists had seen. A month later, it worked. But this stamp says claimed: the only evidence is those companies' own paper.

Number twenty-eight.

[BILD: No. 28 · stamp CONFIRMED · caption: Polish Academy of Sciences, Nature Communications, 13 Oct 2026 · 30 days · 3,000+ decisions · 4 new reactions · small print: people set the search space and confirmed the products]

The next one passed peer review. In Poland, artificial intelligence ran a robot laboratory for a month, making its own choices. Four of them produced reactions that were in no textbook. Many molecules come as a left hand and a right hand. One can be a medicine, the other a poison. These reactions pick the hand you want.

Number twenty-seven.

[BILD: No. 27 · stamp CONFIRMED · caption: Nature Communications, 3 Nov 2026 · 603 designed enzymes, 400+ break down PET · small print: lab bench, not a recycling plant]

From building molecules to taking one apart: the plastic bottle in your fridge. A machine designed enzymes to break that plastic down, and researchers built and tested every one. Most worked. One carried sixty-eight changes at once. Evolution never gets to try that. [pause]

[curious] So the machine can search and design. But can anyone see how it thinks?

Number twenty-six.

[BILD: No. 26 · stamp CONFIRMED (a field, not one result) · caption: mechanistic interpretability · MIT Technology Review, 10 Breakthrough Technologies 2026 · underlying results 2024 to 25 · small print: how far this can go is disputed among researchers]

A little. Researchers can now point at one spot inside a model and say: this is where it thinks of the Golden Gate Bridge. And they can turn it up. It is how anyone will ever check that the machine advising you is not quietly aiming at something else.

We learned to read the machine. And the machine learned to read us.

Number twenty-five.

[BILD: No. 25 · stamp CONFIRMED · caption: AlphaGenome, Google DeepMind, Nature, 28 Jan 2026 · 1,000,000 letters in, single-letter answers out · first previewed June 2025]

Most of your DNA is not genes but switches. A model called AlphaGenome takes in a million letters at once and predicts what one changed letter will do. From the letters alone, it retraced how a single mutation causes leukaemia.

[curious] But that is still reading. Can a machine find an answer that is written nowhere?

Number twenty-four.

[BILD: No. 24 · stamp CONFIRMED (checked problems only) · caption: erdosproblems.com · about 50 solved with machine help, count: Terence Tao · small print: not every claimed solution holds]

Mathematics is the cheapest place to test that. The mathematician Paul Erdős left behind more than a thousand puzzles, many posed once, in a single paragraph, and never followed up. With machine help, about fifty have now fallen. The count comes from another mathematician, Terence Tao. So does the fine print.

[CLIP C2: Terence Tao, mathematician, UCLA · Dwarkesh Patel podcast, 20 Mar 2026 · ORIGINAL FOOTAGE · 15 s at most (clips.json marks 18 s, so trim the head; if both sentences do not fit, end after "maybe 1% or 2%.") · "But whenever we do a systematic study, on any given problem an AI tool has a success rate of maybe 1% or 2%. It's just that they can buy scale, and you just pick the winners."]

So the wave is real, but what you see are the winners. And in medicine, has a machine's idea been tested in people yet?

Number twenty-three.

[BILD: No. 23 · stamp CONFIRMED (phase I, safety) · caption: Journal of Infection, June 2026 · dosed 2021 to 23, published 2026 · 39 adults · small print: whether it protects is unknown, phase II planned]

Yes. A vaccine, designed by computer to hit what a whole family of coronaviruses shares. Published this year: its first test in people. No needle. Safe at every dose. The goal: a vaccine that is ready before the next coronavirus arrives.

Number twenty-two.

[BILD: No. 22 · stamp CONFIRMED (trial running) · caption: rentosertib, Insilico Medicine, phase III, first patient 9 Sep 2026 · small print: "world first" is company wording, whether the drug works is unknown until the trial reports]

A drug went further. Software proposed both the molecule and its target. Now comes the real exam. A hospital in Beijing gives it to patients with a deadly scarring of the lungs, in the last trial stage before approval.

But one find needed no trial. It only had to be heard.

Number twenty-one.

[BILD: No. 21 · stamp CONFIRMED · caption: Proceedings of the Royal Society B, 15 Apr 2026 · 1,100+ codas, 15 whales off Dominica · small print: meaning unknown]

[warm] Off Dominica, researchers recorded the clicking calls of sperm whales. In them, a learning algorithm helped find sounds that behave like vowels, and blend as ours do. What they mean is still unknown. But whales and humans last shared an ancestor ninety million years ago. One lives in air, one in water. Both ended up with vowels. [pause]

[BILD: Ten stars now burn over the city. Thin lines begin to join them.]

This year, the machine listened where people never could: under the ground, inside a genome, out at sea.

And the next find looks like the ancestor of the tool that edits genes. It had been sitting inside viruses the whole time. So why had nobody seen it?

[MID-ROLL]

<!-- Station 2 · Platz 20 bis 11 · etwa 5:47 bis 11:18 -->

Number twenty.

[BILD: No. 20 · stamp CONFIRMED · caption: two papers in Science, 30 Sep 2026 · UC Berkeley, labs of Jennifer Doudna and Stephen Brohawn · 2.3 million protein structures searched by shape · small print: so far it silences genes, it does not edit them]

Because everyone was searching the wrong way. Biologists hunt for new tools by reading genetic code, letter by letter. A team in Berkeley let artificial intelligence compare shapes instead: millions of protein structures. A hidden family appeared, mostly inside viruses. It looks like an ancestor of CRISPR, the gene-editing tool. So far, it only switches genes off. But it is smaller, so it fits where CRISPR cannot.

Number nineteen.

[BILD: No. 19 · stamp CONFIRMED (one operation) · caption: National Hospital for Neurology and Neurosurgery, UCLH · operation May 2026, announced 25 Aug 2026 · 11 mm tumour · Rhys Hibbert, 48 · small print: the surgeons stayed in control throughout]

That eye for shapes also works in real time. An operating room in London. A tumour the size of a pea presses on the nerves that carry a man's sight. While the surgeons work, software marks, frame by frame, where those nerves are. Rhys Hibbert woke up and saw the room clearly. One patient is not proof. But it shows where a second pair of eyes that never blinks belongs.

Number eighteen.

[BILD: No. 18 · stamp CONFIRMED · caption: Science, 6 Aug 2026 · Stanford and Arc Institute · about 285 designs tested, 16 worked · preprint September 2025]

It did more than watch. It wrote. Some viruses attack only bacteria. Published this year: artificial intelligence wrote the complete genetic instructions for such viruses, from scratch. Most designs failed. But some worked, and together they overcame bacteria that had become resistant to the natural virus. Not a gene. A whole organism's instructions.

[curious] So what happens when the machine leaves the lab?

Number seventeen.

[BILD: No. 17 · headline: DRIVERLESS BECAME A NORMAL SERVICE IN TWO COUNTRIES · stamp CONFIRMED · caption: Waymo, 500,000 paid driverless rides a week in 10 US cities, Alphabet earnings release, SEC filing 29 Apr 2026 · May 2024: 50,000 · Baidu Apollo Go on Uber in Dubai from 20 Aug 2026, its first app-based service outside China · small print: Baidu's ride and distance counts are company figures]

It becomes ordinary. Two countries now run driverless rides as a normal service: America and China. China's cars have even gone abroad. In Dubai, you open the ride app you use at home, and a car with an empty driver's seat accepts the job. And in America, half a million times a week, a car pulls up with nobody in it, and a paying passenger gets in. That figure stands in a legal filing. Two years earlier, it was a tenth of that.

Number sixteen.

[BILD: No. 16 · two stamps: CONFIRMED (Co-Scientist, Google, Nature, 19 May 2026, tested in living cells, not in patients) · CLAIMED (Anthropic lab run: 950 agents, about 21 hours, 200,000+ candidate enzymes, not peer-reviewed, disputed by biologists) · quote card MIT Technology Review, 28 Sep 2026: "But a discovery it is not."]

In science, the driver's seat is harder to empty. Google built what it calls a co-scientist. It proposed existing drugs to try against a blood cancer. In living cells, some of them worked. That passed peer review. Then Anthropic let software agents search on their own for about a day, and compared what they found to CRISPR. Biologists pushed back: finding something odd, one wrote, is often the easy part. So this place carries two stamps: one confirmed, one only claimed.

[thoughtful] So how far can a machine get in science, without a human in the room?

[MID-ROLL]

Number fifteen.

[BILD: No. 15 · stamp CONFIRMED · caption: NEJM AI, 18 Jun 2026 · Boston Children's Hospital · 376 unsolved cases, 18 new diagnoses, each confirmed by clinicians · small print: 7 already known elsewhere, part-funded by OpenAI]

[warm] Kyra Benton began walking on her toes at nine. At thirteen, she needed a wheelchair and a ventilator. Nobody could tell her why. Then a children's hospital in Boston let artificial intelligence re-examine its unsolved cases. The model proposed. Doctors checked. Eighteen families got an answer. Kyra's came a week before her twenty-eighth birthday: one error in one gene, there the whole time. [pause]

Number fourteen.

[BILD: No. 14 · stamp CONFIRMED (mice) · caption: Molecular Systems Biology, 23 Apr 2026 · McMaster and Stanford · 46 billion searched, 79 made, 1 named synthecin · bacteria in the wound down about 124-fold · small print: how it works is unknown, no safety data]

The same division of labour, against a resistant germ. A model searched forty-six billion possible molecules. Chemists made seventy-nine of its designs. In mice, one of them cut the bacteria in an infected wound to a fraction.

So this year's honest answer: not far. Every find that held had a person at the end of it.

[curious] But what about a find that no outsider is allowed to check?

Number thirteen.

[BILD: No. 13 · two stamps: CONFIRMED (the announcement and the new deadlines) · CLAIMED (the find itself: nothing published, nothing independently checked) · caption: joint statement Anthropic and OpenAI, 5 Dec 2026 · Chrome, Cloudflare, Let's Encrypt: new dates in 2027 · Cloudflare moved its target from 2029 to 2027 · info card: film "The NSA and 8 Tech Giants Just Sounded the Alarm" · note for the build: do not rebuild the padlock picture of that film]

The padlock in your browser rests on mathematics that is decades old. In December, two rival labs signed one statement: their unreleased models had found weaknesses in that mathematics. No immediate threat, they say. What exactly, they will not say. What anyone can see: big parts of the web are changing those locks in twenty twenty-seven, years ahead of plan.

Number twelve.

[BILD: No. 12 · stamp CONFIRMED · caption: Google DeepMind, Nature, 6 Aug 2026, open weights · season check: Michael Lowry, WPLG, 10 Sep 2026 · quote card Dan Brown, National Hurricane Center: "The specialist becomes more important than ever."]

The next was checked in the open. A model from Google now sees a hurricane's path a full day further ahead than older models could, just as sharply. An independent meteorologist ran this season's numbers: it beat every public track forecast. That extra day is the difference between evacuating in daylight and at night.

[curious] And what happens when the checking turns into a fight?

Number eleven.

[BILD: No. 11 · stamp DISPUTED, the only one on the list · caption: Navier–Stokes existence and smoothness · OpenAI, 8 Sep 2026 · about 10,000 agents, 88 hours · Clay Mathematics Institute, 11 Sep 2026: "apparently been settled" · no prize awarded]

The one place stamped disputed. A million-dollar problem: the Navier–Stokes equations, for how water and air flow. OpenAI heard a rumour that two mathematicians were close, and set thousands of software agents on the problem. Eighty-eight hours later, it had an answer. [pause] Experts take the mathematics seriously. The fight is over credit: who was first, and whose names belong on the result. One of the two, Tristan Buckmaster, in his own words.

[CLIP C6 — wording to be picked in edit; fallback quote card: "This is a Deep Blue-Kasparov moment." · Tristan Buckmaster, mathematician, NYU · Numberphile, "The Buckmaster Interview (Navier-Stokes)", 29 Sep 2026 · ORIGINAL FOOTAGE · 8 to 12 s, one complete sentence · the fallback wording is from his signed statement and is labelled as such · if the sentence chosen in the edit carries his accusation about the two offers, add the reply of OpenAI's researcher in the voice-over and open the source of his apology first]

The prize is unpaid. And the other name in that rumour, Levent Alpöge, returns at the top of this list.

[BILD: Twenty stars. The lines between them now form half a figure.]

So machines now run experiments and write proofs.

Which raises the question that decides the top ten: when a machine finds something, who checks that it is true?

[MID-ROLL]

<!-- Station 3 · Platz 10 bis 4 · etwa 11:18 bis 17:24 -->

[LÖSUNG]

Start where the checking worked.

Number ten.

[BILD: No. 10 · two stamps: object CONFIRMED (Minor Planet Center, 2010 WD81, 10 Dec 2026, independent detection by a team at MIT) · "dwarf planet" CLAIMED (size from brightness only) · quote card, attributed to a second find the same month by three amateurs: Mario Jurić, Rubin Observatory: "Before, you needed to be a master coder to implement some of this stuff."]

A doctoral student in Toronto, Nolan Koblischke, typed one request into the assistant Claude. Find Planet Nine, or failing that, a new dwarf planet candidate. The machine picked the telescope images and wrote its own search program. In under five hours, it pointed at a faint dot beyond Neptune: a world about a third as wide as Pluto. [pause]

One typed sentence did what once took an institution. And an assistant like it is on your phone. Who checked it? A team at MIT found the same object, independently. So the object is confirmed. Its size is still an estimate.

So the first answer: a find becomes a discovery when someone independent finds it again.

[BILD: The half-finished constellation over the city. Channel mark. No QR code.]

Thirty discoveries, and every one of them still has to land in the right hands. That is what this channel is for: making sure superintelligence turns out well for all of us, not only for the labs that build it. Want to help? Subscribe.

Want to learn how films like this are made? I will share my knowledge soon. The waitlist is in the pinned comment.

Number nine.

[BILD: No. 9 · stamp CLAIMED · caption: Paradromics press releases, 17 Jun and 14 Sep 2026 · one participant · investigational device · small print: no published data on speed, errors or how long it lasts]

[warm] Mary is a nurse from Michigan. A nerve disease took her speech. In June, surgeons placed an implant in her brain. By September, she could choose words again, and a computer spoke them, in her own voice, rebuilt from an old home video. Her first sentence: "Okay, I have a lot to say." [pause] Then came a phone call with her grandchildren. The company filmed her story.

[CLIP C8 — wording to be picked in edit; fallback quote card: "The decoded output matched every intended word." · Mary, first participant, and the Paradromics clinical team · Paradromics official channel, "Mary's Journey with a Brain-Computer Interface", 16 Dec 2026 · ORIGINAL FOOTAGE, label on screen: company film about its own investigational device · 8 to 12 s, one complete sentence · if her synthesised voice is heard, label it as system output · the fallback card is the company's own report of the first sessions, label it as company statement]

Who checked it? Nobody yet. The stamp says claimed: the only source is the company behind the implant. A promise, then. But one with a face, and a phone call.

Number eight.

[BILD: No. 8 · stamp CONFIRMED (looking back at old scans, not yet forward) · caption: Mayo Clinic, journal Gut, 22 Apr 2026 · senior author Ajit Goenka · 46 of 63 flagged · median about 16 months early · two radiologists on the same scans: 38.9 % · false alarms: 81 of 430 · trial on new patients not yet reported]

The next has what Mary's story lacks: published figures. Pancreatic cancer is almost always found too late. So a Mayo Clinic team reopened old scans of people who later got that cancer. Scans that doctors had filed as normal. A model flagged most of them, about sixteen months before the diagnosis. The cancer was already in the picture. [pause]

The price: a false alarm for almost one in five healthy people. And the trial on new patients has not reported. But many people over forty have had such a scan, for something else. Those scans are still on a server.

The next two are proofs written by a machine, for problems that outlasted generations. So how do you trust a proof that no person wrote?

[MID-ROLL]

Number seven.

[BILD: No. 7 · stamp CONFIRMED · caption: Anthropic research page, 4 Sep 2026 · model: Claude · 11 days · 13 million lines of Lean · compiled and checked by Kevin Buzzard, Imperial College London]

Fermat's Last Theorem took humanity centuries to prove. For decades more, that proof was never written out in a language a computer can check, line by line. In London, Kevin Buzzard was leading a five-year project to do exactly that. Then Claude did it in eleven days, working largely alone. [pause] So Buzzard ran the check himself. It holds.

[CLIP C4: Kevin Buzzard, Imperial College London · aboutlogic #26, 2 Dec 2026, from 01:55 · ORIGINAL FOOTAGE · 15 s at most · "It saved me a job." · wording from the channel's chapter title, not transcript-verified: hear 01:50 to 02:20 and take the complete sentence]

His caveat: nothing in it is new mathematics. It is the old proof, copied out at inhuman speed. And a computer check tells you that something is true, not why.

[curious] So can a machine find something new?

Number six.

[BILD: No. 6 · stamp CONFIRMED · caption: OpenAI, 20 May 2026 · conjecture posed 1946 · checked and extended by nine mathematicians, arXiv 2605.20695 · quote card Timothy Gowers on the Annals of Mathematics · small print: how much people guided the model is documented only by the company, the gain is small and the wider problem is still open]

Yes. Put dots on a sheet of paper. How many pairs can sit exactly one unit apart? Paul Erdős, the man with all those puzzles, guessed that a tidy grid is essentially the best you can do. For eighty years, the experts shared that guess. Then a general-purpose model from OpenAI found arrangements that beat the grid.

Who checked it? Nine mathematicians. One of them, Timothy Gowers, says: had a person sent this to the journal Annals of Mathematics, he would have recommended it without hesitation. Another goes further: the machine had an original idea, and carried it through. That is the skill you want pointed at medicine.

Number five.

[BILD: No. 5 · stamp CONFIRMED (271 fixes, Mozilla's own figure) · caption: Firefox 150, 21 Apr 2026 · quote card Bobby Holley, CTO, Mozilla: "Defenders finally have a chance to win, decisively." · same post: no bug an elite human researcher could not have found · Project Glasswing, Anthropic, 7 Apr 2026, about 50 partners · small print: programme totals contested, 23,019 candidate findings, 97 patches delivered upstream · info card: film "The AI You're Not Allowed to Use"]

A Tuesday in April. The Firefox browser installs an update, like any other. This one closes two hundred and seventy-one security holes. One model found them all, in a single test. Its maker, Anthropic, will not release that model: the same skill would serve attackers. So defenders got it first, to search only their own code. The browser's own technology chief published that number, and wrote: defenders finally have a chance to win, decisively. Your part: install the update. Until you do, those holes stay open.

[curious] And who checks the lab behind that model?

Number four.

[BILD: No. 4 · headline: THE MACHINES THAT BUILD THE MACHINES · two stamps: audit CONFIRMED (METR, on site 12 Aug to 29 Oct 2026, published 5 Nov) · the lab's own statements CLAIMED · small print: about 1.9 times, could be 1.3 to 3 · the lab redacted a majority of the evidence METR found most informative · quote card from the METR report: "Now only bottlenecked on ideas & compute, no longer bottlenecked on code." · info card: film "Anthropic: Superhuman AI by 2028"]

For weeks, an independent institute called METR had its own people inside Anthropic. Their finding: on clearly defined tasks, the lab now improves its models about twice as fast. And most of that extra speed, by their estimate, comes from artificial intelligence itself. So next year's list may be longer. Then the lab raised its own risk rating, and postponed training its next big model by at least six weeks. A brake, and somebody used it.

[BILD: Twenty-seven stars. Three gaps left in the figure, one of them at the very top.]

So what counts most is who gets it first, and who checks it. By that test, some of the year's loudest headlines fall apart. A brain implant that restores sight. A robot butler for your home. The start of the era of artificial general intelligence. Which of them actually happened?

[MID-ROLL]

<!-- Station 4 · was nicht passiert ist, Platz 3 bis 1 · etwa 17:24 bis 22:01 -->

[BILD: Three headline cards, stamped one after the other: Blindsight, NOT DELIVERED · home robot, NOT DELIVERED · "AGI era", DISPUTED · small print: Neuralink updates page checked 17 Dec 2026 · home robot 1X NEO, no verified delivery to a paying customer's home as of late November, secondary sources only · ARC Prize: 62.7 % on its standard harness, 99.9 % only with the lab's own]

None of them. No human has received the implant that was meant to restore sight. The home robot promised for this year is not confirmed in a single paying customer's home. And the era of artificial general intelligence was declared by the lab that sells the model. The makers of the test it cited disagree.

So take three questions to every headline. Who checked it? Where is the paper? Has anyone outside repeated it?

Three places are left, and all three have to pass them. A scroll burned by a volcano. Something in your doctor's office. And the most famous unsolved problem in mathematics.

Number three.

[BILD: No. 3 · stamp CONFIRMED (as a reading) · small print: preprint, not yet peer-reviewed, only the lower part of each column survives · caption: Vesuvius Challenge, scroll PHerc. 1667, announced 25 Jun 2026 · burned AD 79 · text from the 2nd century BC · about 22 columns of Greek]

A papyrus scroll from Herculaneum, burned black when Vesuvius erupted. Every earlier attempt to read it destroyed part of it. So this time, nobody touched it. It was scanned, and a model learned to see ink almost identical to the charred papyrus. Then papyrologists could read what survives of it, from beginning to end. Column after column of Greek, a work on ethics, unread for almost two thousand years. [pause]

Who checked it? The papyrologists who keep the scroll. Where is the paper? Public, with all the data, though not yet peer-reviewed.

More than six hundred scrolls are still sealed. This is where the machine gave something back.

Number two.

[BILD: No. 2 · stamp CONFIRMED · caption: MASAI trial, The Lancet, 31 Jan 2026 · trial lead Kristina Lång, Lund University · 105,934 women randomised · cancers caught at screening: 80.5 % with, 73.8 % without · interval cancers 1.55 vs 1.76 per 1,000: not statistically significant]

A reading room in Malmö, Sweden. Every mammogram is checked by two radiologists, and there are too few radiologists. So Kristina Lång ran a trial with more than a hundred thousand women, sorted by chance. Half were screened as usual. Half with artificial intelligence reading along, and a human making every final call.

The headlines went to the cancers that show up between screenings.

[CLIP C3: Jessie Gommers, co-author of the trial · AP Archive, shotlist 4 Feb 2026, uploaded 9 Feb 2026 · ORIGINAL FOOTAGE, AP licence to be cleared, otherwise the same soundbite from the Lund University material · 12 s · "You want to have as few of those interval cancers because they are known to be more aggressive and lead to poorer patient outcomes."]

The trial did count fewer of them, but that gap could be chance. The authors say so themselves. What is solid is this. With the machine, screening caught about eighty percent of the cancers. Without it, seventy-four. With no extra false alarms.

So when the next screening invitation arrives, for you or for someone you love, ask whether artificial intelligence reads along. In several Swedish regions, it already does.

One place is left. The most famous unsolved problem in mathematics. Did a machine really solve it?

[MID-ROLL]

Number one.

[BILD: No. 1 · stamp CONFIRMED with an asterisk · the stamp covers exactly this: Lean accepts a proof of the Riemann Hypothesis as Mathlib defines it, resting only on Lean's three standard axioms, re-run on independent checking programs · asterisk text: no human has yet read and understood the argument, Clay's evaluation is open, still listed as an Active problem, no prize awarded · caption: Levent Alpöge, note of 20 Nov 2026 · 167 years open · Riemann's 200th birth year · 17 million lines of Lean, cut to about 76,000 · independent checks: Andrew Sutherland, MIT, and Michael Rubinstein, Waterloo · quote card Andrew Sutherland: "Honestly the chance that anything is fishy here is approximately zero." · separate caption line, outside the stamp: the note says the method extends to the Generalized Riemann Hypothesis for Dirichlet L-functions]

The Riemann hypothesis. [pause] It is the deepest unsolved question about the prime numbers. It describes a hidden pattern in them, and our whole way of counting primes rests on it. And for a hundred and sixty-seven years, nobody could prove it.

Then, this November, Levent Alpöge, the other name from number eleven, posted a short note. He had prepared for this problem since his student days. Working with Claude, he wrote, he believes he has found a proof. Near the finish line, he says, the machine outpaced him.

Who checked it? The proof is written in Lean, a language in which a computer verifies every step. Independent checkers, among them Andrew Sutherland at MIT, ran it again on other programs. It passes. [pause] The chance that anything is fishy, Sutherland says, is approximately zero. And the institute that will judge the proof calls the announcement a moment of enormous historic significance.

[thoughtful] The doubt is about timing. Alpöge works for Anthropic, the lab behind Claude, and his note appeared days after the company's stock market debut. But timing can only explain a suspicion. It cannot bend a proof checker.

What is missing is a reader. No human has yet understood the whole argument. And no prize has been paid. The president of that institute, Martin Bridson:

[CLIP C7 — wording to be picked in edit; fallback quote card: "the journey from this announcement to the required state of rigorous human understanding will undoubtedly be arduous." · Martin Bridson, President of the Clay Mathematics Institute · Numberphile, "What next for the Millennium Prizes?", 30 Nov 2026 · ORIGINAL FOOTAGE · 8 to 12 s, one complete sentence on what the institute still requires · the fallback wording is from Clay's written statement of 4 Dec 2026, label it as such]

In December, more such proofs followed, checked so far only by machines. So the stamp says confirmed, with an asterisk. The computer is convinced. The mathematicians are not finished.

<!-- Schluss · etwa 22:01 bis 23:00, danach 15 s Endkarte -->

[BILD: The last star lights. The constellation over the city is complete. In one window below, the chat window from the first minute still glows.]

This was the year artificial intelligence stopped talking and started discovering.

The checking and the sharing are still up to people. So here is what a good next year looks like. The second reader tested in every country's screening rooms, not only in Sweden's. The strongest tools in the hands of defenders first. And every claim open to someone who can check it. Health systems and labs decide the first two. The third starts with you, and three questions.

Some of these finds may save your life one day. Whether they reach you is still being decided. This channel is here so that superintelligence ends well for everybody, including the person still waiting for that second reader. Are you in? Then subscribe.

Want to learn how films like this are made? I will share my knowledge soon. The waitlist is in the pinned comment.

[BILD: End card, 15 s, music and sky keep moving. Next film: what to watch in 2027. Room for the end screen.]

Somewhere tonight, a machine may already be working on next year's number one. And a mathematician is still reading this year's.
