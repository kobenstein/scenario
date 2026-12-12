<!-- v3 (12.12.): Faktencheck-Korrekturen 1–10 + Feinschliff aus faktencheck.md eingearbeitet, sonst unverändert -->
# #96 „Your Money in 2050 If We Get AI Right" · Skript v2

Stand 12.12.2026 · Kritiker, Überarbeitung von skript-v1 nach `kritik-v1.md` · Grundlage: REGELN.md (Stand 7.12., inkl. §1.7a vom 9.12.), geruest-v1.md, faktenzettel.md (nur ✓ und ~, Teil (c) Korrekturen eingearbeitet), clips.json · Hook = Variante A aus `hook-varianten.md`, gestrafft · Bildtext „2050 PAYDAY".

- **Wortzahl:** 1.533 gesprochene Wörter (nur Erzähler; ohne Überschriften, BILD-Zeilen, Marken und CLIP-TEXT) ≈ 10:57 bei 140 Wörtern/Min, mit 4 Clips (43 s) ≈ 11:40, danach 15 s Schlussbild (≈ 11:55). Beim gemessenen Tempo der Filmstimme (~151 Wörter/Min, #87 timing.json) ≈ 10:52 mit Clips.
- **Kernsatz:** im Hook „A.I. can fill in the numbers. But we have to write the lines." → am Schluss „A.I. will fill in the numbers. We write the lines. And the first ones are already being written."
- **Uhr:** der Auszug „PAYDAY · MARCH 2050". Zeilen werden nacheinander aufgedeckt: Wage → Your account → Your share → minus Rent → Total gegen die goldene Linie „ENOUGH TO LIVE WELL". Große Schleife („Could they ever add up to a good life?", ~1:35) bleibt offen bis „In the good version, yes." (Wort 1.213 von 1.533, ~9:14, ≈ 79 %); ihr zweiter Teil („Which line has to be decided now?") wird bei Wort 1.256 (~9:33, ≈ 82 %) beantwortet.
- **[MID-ROLL] (Textsuche = 3):**
  1. ~2:53 (nach Wort 373): „So who would pay you a share of that?"
  2. ~5:46 (nach Wort 753): „So what could swallow your share before you ever spend it?"
  3. ~9:02 (nach Wort 1.183): „And if we never decide any of it, what does your statement say then?"
  Abstände 2:53 und 3:16; der letzte liegt ~2:38 vor dem Ende des Sprechtexts; keiner in einem Clip oder Abo-Aufruf. Laufzeit unter 12 Minuten, daher 3 Haken. Im Bau direkt nach jeder Frage ein Bildschnitt (§12).
- **Clips (4 · 43 s ≈ 6,0 % der Laufzeit, `clip_check.py`: GRÜN):**

| Marke | Wer | Stelle | Dauer | Quelle (clips.json) |
|---|---|---|---|---|
| C4b | Tyler Cowen, Ökonom (feste Gegenstimme der Reihe) | Zeile 2 Konto, „das Geld kommt langsam" (~2:31) | 14 s | Dwarkesh Patel, 9.1.2025, 00:06:54–~00:07:08, offizielles Transkript (Stand 2025) |
| C4a | David Sacks, „Former White House A.I. adviser" | Zeile 3 Anteil, Gegenstimme „Staat bündelt Macht" (~5:04) | 10 s | All-In Podcast, 13.6.2026, ~00:39:37–00:39:47 |
| C2b | Jens Stoltenberg, „Norway's Finance Minister" | Summe, Geduld (~7:55) | 11 s | NBIM „In Good Company", 10.6.2026, ~00:08:27–00:08:38 |
| C2c | Jens Stoltenberg | Schluss, „eine Entscheidung" (~9:50) | 8 s | dto., ~00:08:12–00:08:20 |

  Je Quelle höchstens 2 Clips/20 s (Stoltenberg zusammen 19 s); Abstände zwischen den Clips 2:19 · 2:41 · 1:44. C4a, C2b, C2c stammen aus Maschinentranskripten, Wortlaut und Zeitmarken im Video ±10 s prüfen. Nicht genutzt: C1 Hinton (läuft in #89 als K4 mit derselben Pointe), C3 Miguel (kein Wortlaut), C3b Allardice (stärker als die Studie), C4a-alt (dieselbe Passage wie C4a), C4c und C2a (Grenze 20 s je Quelle).
- **Pflichtteile:** Abo-Aufruf 1 direkt nach der Auflösung der Mietzeile (~7:24), Abo-Aufruf 2 nach dem Kernsatz (~11:21), danach der Kurs-Satz wörtlich (~11:22–11:31), dann die Schlusszeile über dem Schlussbild · Süd-Szene Maricá (die Stadt handelt selbst) · Naturzeile Schweizer CO₂-Abgabe, pro Kopf zurück · Gegenstimmen Cowen (langsames Geld → „starts small") und Sacks (Staatsmacht → vier Tests), jeweils beantwortet; Tax Foundation als Preis · Preis: Anleger geben ein Stück ab, KI wird teurer, Hausbesitzer zahlen (Dänemark), Maricá hat die Liste gekürzt · drei Wege mit je einem Vorteil und einer Grenze (öffentliches Geld · Belegschaft · alle) · Etappen 2030 / 2035 / 2040, als „good version" markiert · nächste 12 Monate mit Zweck: Kinderkonto abholen, bei Steuernachlass einen Anteil verlangen, Abgeordnete nach den eingebrachten Gesetzen fragen · was es verlangt: früh entscheiden, teilen, den Fonds in harten Jahren in Ruhe lassen.
- **Prüfskript** (`tools/regel_check.py` auf `vo-v2.txt`): siehe unten „Prüfung". Minute 1: eine Zahl („twenty fifty"), eine Frage; die Hauptfrage endet bei Wort 67 (~0:29), der erste Gewinn beginnt bei Wort 95 (~0:40), das Kinderkonto bei Wort 101 (~0:43). Bann-Liste: 0 Treffer. Sätze über 25 Wörter: 0. „subscribe" 2×, „pinned comment" 1× (nach dem 2. „subscribe", direkt davor „I will share my knowledge soon.").
- **Abgrenzung:** #87 nur als Halbsatz-Rückgriff (Intel ohne Zahl, Alaska ohne Zahl, das K als Bildkarte); kein „a bill, or a share?", kein „not charity", keine Eigentumslücken-Zahl, nicht Norwegens 400.000 $, keine Trump/Sanders/Altman-Woche (Sanders' Plan nur als ein Satz Kontext für Sacks) · #95 eigene Worte für die Bodenzeile (kein „land before dividend", kein „tax the land, not the house"), Dänemark statt deutsches Bundesland · #74 kein Dividenden-Tag, kein Taiwan, kein Südkorea · #66 kein Altman · #89 Hinton-Clip nicht genutzt · #97 Cowen dort nur als Zitatkarte mit anderer Aussage · #99 kein Norwegen-NVIDIA · #100 kein Kenia-Multiplikator (dieselbe Studie, siehe Unsicher 5).

---


## 0 · HOOK · 0:00–1:02

BILD: Erstes Bild = Thumbnail-Motiv: ein großer Auszug „PAYDAY · MARCH 2050", Zeilen verdeckt, unten die goldene Linie „ENOUGH TO LIVE WELL", davor winzig die Figur in der gelben Regenjacke. Großer Text „2050 PAYDAY". Einblendung „SCENARIO · 2050 · IF WE GET A.I. RIGHT".

Your money in twenty fifty, if we get A.I. right, arrives on a statement like this.

Payday. You open it. A handful of lines.

The first is your wage. It's smaller than today's. You worked fewer hours this month. Machines did the rest.

And yet the total at the bottom is bigger than your paycheck today.

So if machines do most of the work, who pays you?

BILD: Hörbare Brücke ins Heute, Einblendung „TODAY": ein Lohnzettel von heute, von der Lohnzeile laufen Linien zu Rente, Medicare und Staat.

Today, your paycheck doesn't just pay you. Most of what the U.S. government collects comes from taxing work. Shrink the wage, and the money for the safety net shrinks too.

But a new line already pays. In America, a newborn can now get a slice of the stock market, paid for by the government.

BILD: Ein Baby-Fuß neben einem Kontoauszug „CHILD ACCOUNT · S&P 500 INDEX FUND" (offizieller Name „Trump Account" nur klein, Entscheidung im Bau); klein „U.S. law, 2025".

The slice is small. The big money would have to come from the machines themselves.

A.I. can fill in the numbers. But we have to write the lines.

## 1 · WAGE · Wer bezahlt dich? · 1:02–1:42

In the good version, your wage is still there: fewer hours, doing the work that needs a person.

BILD: Lohnzettel von heute, die Abzugszeilen leuchten nacheinander auf: „Federal income tax · Social Security · Medicare". Daneben „≈ 2/3 of U.S. federal revenue = taxes on work" (RAND, Aug. 2026), dann Stempel „HIGHLY VULNERABLE" (RAND simulation, Aug. 2026), dann „No A.I. effect on jobs so far" (Congressional Research Service, Nov. 2026).

But look at your pay stub today: income tax, Social Security, Medicare. Taxes on work bring in about two-thirds of what the U.S. government collects. In simulations, that money is "highly vulnerable" to A.I. that replaces workers.

So far, most evidence shows no broad A.I. effect on jobs. That leaves time to build lines that don't depend on work.

Could they ever add up to a good life? The next one on your statement already exists.

## 2 · YOUR ACCOUNT · Welche Zeile hängt nicht an Arbeit? · 1:42–2:53

Your account. Money that has grown in your name for years, spread across hundreds of companies.

Today, that line has begun in America. By the government's count, about seventy million accounts have already been set up for American children. American babies born now get a thousand dollars to start, if their parents claim it.

Left alone, that thousand could grow to about twenty-four thousand in today's money by retirement.

BILD: Rechnung als Einblendung „$1,000 → ~$23,840 at 65 · assumes 5 % a year after inflation, no further deposits"; klein darunter „U.S. citizens with a Social Security number · born 2025–2028 · must be claimed" und „~70 million accounts created · White House pool report / CNBC, 1 Dec 2026".

Real, but small. And if you're already grown, you missed the start. So you need a line that pays at any age: a share of what the machines earn.

Will they earn that much? The economist Tyler Cowen expects A.I. to be impressive, and the money to come slowly:

[CLIP C4b]
CLIP-TEXT: "They'll be smart and they'll be conscientious, that I strongly believe. I think they will boost the rate of economic growth by something like half a percentage point a year. Over 30-40 years, that's an enormous difference. It will transform the entire world."

Half a point sounds like nothing. Over decades, it's enormous.

So who would pay you a share of that? [MID-ROLL]

## 3 · YOUR SHARE · Wer würde dir einen Anteil zahlen? · 2:53–5:46

BILD: Einblendung „MARICÁ, BRAZIL · TODAY": Bezahlen mit der Mumbuca auf dem Handy, daneben ein Fonds-Zähler „R$ 2.1 bn".

A city in Brazil found the money in oil. In Maricá, people shop with a currency that works nowhere else: the mumbuca. Tens of thousands of lower-income residents get a sum of it every month, paid from oil royalties.

The town did this itself. It isn't for everyone, and the list has been cut before. But it pays, every month.

Your statement has a line like that: your share. But A.I. has no oil well. So what could fill it?

BILD: Drei Wege als Kapitelleiste, die mitzählt (§13.12): „1 PUBLIC MONEY · 2 WORKERS · 3 EVERYONE". Bei Weg 1 drei Staaten auf der Karte: „Georgia ~$1.2 bn · Virginia ~$1.6 bn · Texas ~$1.3 bn a year in data-center tax breaks" (Good Jobs First Okt. 2026 · Virginia Tax Commissioner Jan. 2026 · Texas Tribune Apr. 2026).

Start with public money. When the public pays in, it should get shares back, as Washington did with Intel. Georgia, Virginia and Texas alone already give up about four billion dollars a year in tax breaks for data centers. A share for every public dollar turns that gift into ownership. But it only grows as fast as public money flows in.

So add the people who build it. At one maker of cooling systems for A.I. data centers, hundreds of workers, mostly on the factory floor, held a stake. When the company was sold, they received about two hundred forty thousand dollars on average. One called it "life-changing." But that reaches only the people on that payroll.

To reach everyone, the share has to grow with A.I. itself. Take a tax on tokens, the units A.I. sells its work in. Bridgewater, an investment firm, estimates it could raise hundreds of billions a year within a few years. It proposes using that money to buy stakes in A.I. companies for every citizen, "on an equal footing to every investor."

But doesn't that hand A.I. to the government? David Sacks, a tech adviser to President Trump, warned that nationalizing A.I. would "accelerate the corporate-government fusion we're already sliding toward." He rejects Bernie Sanders' plan to give the public half of the biggest A.I. companies. Not the goal, though:

[CLIP C4a]
CLIP-TEXT: "However, I do have sympathy for where it's coming from, and I understand and could support some sort of more voluntary means of allowing the public to participate in this."

Fair worry. So the share shouldn't sit with the government. It should sit with you, and pass four tests. The same rights as any other shareholder. A payout written into law. Paid automatically. And run by an independent board, not by ministers.

Voluntary gifts are a start, but only a rule reaches everyone. And a share is a return on what the public puts in.

So what could swallow your share before you ever spend it? [MID-ROLL]

## 4 · MINUS RENT · Was schluckt den Anteil? · 5:46–7:24

The next line on your statement has a minus sign: rent. It decides what every other line is worth, because extra money tends to flow to whatever can't be made more of.

One French study found that most of each extra euro of housing aid ended up in higher rents.

So does every extra dollar end up in the rent? It doesn't have to. In Kenya, a charity handed out cash worth more than fifteen percent of the local economy. Prices rose a tenth of a percent: shops and workshops simply sold more. The prices that seemed to move were wages and land.

BILD: Quellen klein im Bild: „France: Fack 2006" · „Kenya: Egger et al., Econometrica 2022" · später „Denmark: Danmarks Statistik 2025" · „Switzerland: CHF 61.80 per person 2026, CHF 57 in 2027 (EGK/BAFU)".

You can build more homes, but not more ground where people want to live. So two fixes come first: let people build, and tax the value of the land, not the buildings on it. Denmark taxes land. Homeowners there pay most of it; that's the price.

Switzerland does it with the air: fees on carbon and solvents, mostly paid back, the same amount to every resident, baby or grandmother. About sixty francs a year. Use little, and you come out ahead.

Price what's scarce. Give it back to everyone. Then the minus line stays small, and your share stays yours.

This channel exists for one reason: so that the arrival of superintelligence goes well for everybody, not just for whoever owns the ground. Want that too? Then subscribe.

## 5 · TOTAL · Reicht es? · 7:24–9:02

Which leaves the total. Does it reach the line where you live well? Today's examples say: not yet.

Alaska's yearly oil check is welcome, but it's not a living.

Norway's newest budget takes about eleven thousand dollars per resident from its oil fund: for the state, not for people. And only after decades of saving, under a simple rule: over time, spend no more than the expected return. The finance minister remembers how unpopular that was:

[CLIP C2b]
CLIP-TEXT: "it was extremely controversial that we didn't spend more because then 3% of a small fund was not a big amount of money. Now 3% of big fund is a big amount of money"

So an A.I. share starts small: for years, a top-up, not a living. And what does it cost? Investors give up a slice of the companies, and A.I. gets a bit more expensive; one tax think tank warns that would slow its adoption. In return, everybody owns part of what A.I. builds.

BILD: Einblendung „SCENARIO · IF WE GET A.I. RIGHT"; eine Zeitleiste 2030 · 2035 · 2040 · 2050 läuft über den Auszug, die Summe steigt Richtung goldene Linie.

In the good version, it goes like this. Twenty thirty: every public dollar put into A.I. comes back as a share. Twenty thirty-five: an independent fund pays into every child's account, and a first small payout to every adult. Twenty forty: the token tax keeps adding shares, so your line grows as the machines do more. Twenty fifty: the statement in your hand.

And if we never decide any of it, what does your statement say then? [MID-ROLL]

## 6 · DECIDE · Welche Zeile jetzt? · 9:02–11:40 (+15 s Schlussbild)

BILD: Die Anteilszeile bleibt leer, die Mietzeile frisst in den Lohn; das K aus #87 klappt auf, dazu klein die Karte zum K-Film #87 (Gegenbild, §3.10).

Then the share line stays blank. Rent eats into a shrinking wage. And the gains go to whoever owns the machines.

So does the total reach a good life? In the good version, yes. Not from one giant check. From four lines working together: a smaller wage, an account that grew, a share that grows with the machines, and rent that can't swallow it.

And which line has to be decided now? The share. Today, the public still pays in, with tax breaks and grants. Ask now, and it's a trade, not a taking. Ask later, and the same share might have to be taken.

Norway's finance minister says their fund was a choice:

[CLIP C2c]
CLIP-TEXT: "This is not luck. This is political decisions that enable the fund to become so big."

That asks something of us. Decide while the sums still look small. Share with people who never touched A.I. And leave the fund alone in hard years. No rule writes itself.

BILD: „NEXT 12 MONTHS" mit drei Karten: „Claim the account" (Dell: $250 per child for 25 million children · over 90 % unclaimed · CNBC, 1 Dec 2026) · „Tax break? Ask for a stake" · „Ask your representatives" (S. 4825 · H.R. 10044).

Three chances in the next twelve months. If there's an American child in your family, check for an unclaimed account. Michael and Susan Dell put billions into children's accounts, and more than nine in ten of their gifts still wait to be claimed. That's free money in a child's name.

When a data center asks your area for a tax break, go to the hearing and ask for a stake in return. A full room is hard to ignore.

And ask your representatives which of these plans they back. Bills for a public A.I. fund, and for a token tax that would pay for human jobs, have already been introduced. That's how a plan becomes a line on your statement.

A.I. will fill in the numbers. We write the lines. And the first ones are already being written.

This channel exists so that the arrival of superintelligence goes well for everybody, with a share for every one of us. Want that too? Then subscribe.

Want to learn how films like this are made? I will share my knowledge soon. The waitlist is in the pinned comment.

BILD: Schlussbild: der Auszug 2050, alle Zeilen sichtbar, die Summe über der goldenen Linie; Musik und Bild laufen 15 s weiter für den Endscreen.

Payday, twenty fifty. The total clears the line. And every line above it began as a question somebody asked out loud.

## Belege (Faktenzettel-Nummern)

- **Hook:** Steuern auf Arbeit = größter Teil der Bundeseinnahmen (Nr. 6, RAND „about two-thirds"; Korrektur 1) · Kinderkonto mit Staatsgeld im Aktienindex (Nr. 17, 18; Korrektur 3).
- **Zeile 1:** Lohnzettel-Zeilen Einkommensteuer, Social Security, Medicare (Nr. 2, 3) · zwei Drittel (Nr. 6, RAND 31.8.2026) · „highly vulnerable" in Simulationen (Nr. 7, RAND 25.8.2026) · bisher kaum Belege für KI-Effekte am Arbeitsmarkt (Nr. 9, CRS 18.11.2026; Korrektur 23). Daten stehen im Bild.
- **Zeile 2:** fast 70 Mio. angelegte Konten (Nr. 12, ~; im Sprechtext als Zählung der Regierung, im Bild mit Quelle und Datum; Korrektur 4: angelegt ist nicht bespart) · 1.000 $ nur für US-Bürger mit Sozialversicherungsnummer, Jahrgänge 2025–2028, Konto muss beansprucht werden (Nr. 17; Korrektur 3) · ~23.840 $ mit 65 bei 5 % real (Nr. 21) · Cowen (Nr. 48, Clip C4b; Korrektur 11).
- **Zeile 3:** Maricá, über 70.000 Empfänger, bedarfsgeprüft, Öl-Abgaben, eigene Währung, Fonds R$ 2,1 Mrd. nur im Bild (Nr. 52, 54, 56; Korrektur 13) · „the list has been cut before" (Nr. 53: Nov. 2026 rund 3.000 Familien ✓, frühere 20.000 ~) · Intel (nur Rückgriff auf #87, ohne Zahl) · Rechenzentren: Georgia ~1,2 + Virginia ~1,6 + Texas ~1,3 Mrd. $ pro Jahr ≈ 4 Mrd. $ (Nr. 22 ✓, 24 ~, 26 ✓; enge Rechnung nach Korrektur 12, ohne Hochrechnung) · CoolIT, rund 600 meist Produktionsbeschäftigte, ~240.000 $ im Schnitt, „life-changing" (Nr. 50) · Bridgewater: Schätzung 150 Mrd. $ 2027, „could scale to $600 billion by 2030" → „hundreds of billions a year within a few years"; Anteile für alle Bürger, Zitat „on an equal footing to every investor" (Nr. 28, 29; Korrekturen 5, 8) · Sacks, Zitat aus dem X-Post vom 5.6.2026, Rolle nach Korrektur 10 (Nr. 44, 46; Clip C4a) · Sanders 50 % (Nr. 39, 41).
- **Zeile 4:** Frankreich 78 Cent je Euro, Stand 2006 (Nr. 58; Korrektur 14, „one French study", nicht „überall") · Kenia: über 15 % der lokalen Wirtschaft, Preise +0,1 %, Boden „seemed to move", Stand 2022 (Nr. 62, 63; Korrektur 15) · Dänemark grundskyld, Wohnhaus-Eigentümer tragen 59,9 %, Stand 2025 (Nr. 68; Korrektur 16) · Schweiz 61,80 Fr. pro Person 2026, 57 Fr. 2027 → „about sixty francs a year", rund zwei Drittel zurückverteilt → „mostly paid back" (Nr. 69–71; Korrektur 17).
- **Summe:** Alaska ohne Zahl (Nr. 81, ~; Korrektur 18) · Norwegen, Haushalt 2027: 2,7 % ≈ 11.300 $ je Einwohner, in den Staatshaushalt (Nr. 78; Korrektur 19) · „decades of saving" (Nr. 80: 30 Jahre) · Regel „erwartete Realrendite" (Nr. 79, ~; Wortlaut auch in Clip-Kandidat C2 Variante A) · Clip C2b · Tax Foundation „penalizing the adoption of new technology" (Nr. 42) · Etappen = Szenario, keine Fakten.
- **Schluss:** Gegenbild K (nur Bildkarte zu #87) · „tax breaks" (Nr. 22–26), „grants" = Rückgriff Intel/#87 · Clip C2c · Dell: 250 $ je Kind für 25 Mio. Kinder (Nr. 14, ~), über 90 % nicht abgeholt (Nr. 15, ✓ CNBC 1.12.2026, Datum im Bild) · S. 4825 (Staatsfonds) und H.R. 10044 (Token-Steuer für Menschen-Jobs) eingebracht (Nr. 35, 37, 39; Korrektur 5: H.R. 10044 kauft keine Aktien).

## Prüfung

- `python3 tools/regel_check.py vo-v2.txt` → „1533 Wörter ≈ 10.6 Min" · „ICH-SATZ? I will share my knowledge soon." · „KRITIKER 0:30–1:00 Ist das Versprechen des Titels bis 0:45 hörbar eingelöst (erstes echtes Ergebnis)?" · „→ 1 Hinweis(e), 0 HART" (Exit 1). Der einzige Hinweis ist der erlaubte Kurs-Satz. Kritiker-Frage: ja, das Kinderkonto ist ab ~0:43 zu hören (bei 145 Wörtern/Min ~0:41).
- `python3 tools/clip_check.py` (4 Clips, 715 s) → „4 Clips, 43.0 s von 715 s = 6.0 %", GRÜN.
- Textsuche: „subscribe" 2 · „pinned comment" 1 (nach dem 2. „subscribe", direkt davor „I will share my knowledge soon.") · „[MID-ROLL]" 3 · „[CLIP" 4 · Sätze über 25 Wörter 0 · Bann-Liste 0 · „this year", „next year", „this summer", „deadline", „too late" 0.
- Regel-Checkliste §1–§9 (`kritik-v1.md`, Abschnitt 2): v1 35/45 → v2 44/45. Abweichung: §3.6, ein hörbarer Zeitsprung 2050 → heute im Hook (aus Hook-Variante A, bewusst).

## Änderungen gegenüber v1 (Begründung in `kritik-v1.md`)

1. **Hook:** „a new kind of line has already started paying" → „But a new line already pays." Das Kinderkonto ist ab ~0:43 statt 0:45 zu hören. „shrinks with it" → „shrinks too".
2. **Zeile 1:** Lohnzettel statt Bundeshaushalt (persönlich vor systemisch, §3.3d); „one simulation this year found …" und „A report for Congress found …" raus, Quellen und Daten ins Bild (§1.2, §2.5b); neue offene Frage „Could they ever add up to a good life?" (~1:35, §3.3).
3. **Zeile 2:** „Since this summer, nearly seventy million children have accounts like that" (~, irreführend) → „By the government's count, about seventy million accounts have already been set up for American children."; Jahrgangs-Kette → „American babies born now"; „too late to start at birth … a second stream" → „you missed the start. So you need a line that pays at any age: a share of what the machines earn." (kein Sprung zwischen Zeile 2 und 3).
4. **Zeile 3:** Fonds-Satz zu Maricá ins Bild; „Three ideas could fill it." → Frage „So what could fill it?"; Aufzählung First/Second/Third → Kette (öffentliches Geld, *but* wächst nur mit dem Geld → *so* die Belegschaft, *but* nur die eigene → *to reach everyone* die Token-Steuer, *but* Staatsmacht?), Belegschaft vor Token-Steuer; „more than forty billion dollars over ten years" (Hochrechnung, ~) → „about four billion dollars a year"; „When it was sold this year" → „When the company was sold"; Bridgewater-Satz (35 Wörter) geteilt; vier Tests als vier kurze Sätze; „And it isn't charity." (#87) → „And a share is a return on what the public puts in."
5. **Zeile 4:** neue Frage „So does every extra dollar end up in the rent? It doesn't have to."; „before the first dividend … tax the land's value, not the house" (Anklang an #95) → „So two fixes come first: let people build, and tax the value of the land, not the buildings on it."; mehrdeutiger Dänemark-Satz „In return, …" gestrichen; „This year, sixty-one francs eighty" → „About sixty francs a year." (2026: 61,80 Fr., 2027: 57 Fr.).
6. **Zeile 5:** Alaska „about a thousand dollars" (2026 waren es 1.200 $) → ohne Zahl; Norwegen „Next year … thirty years" → „Norway's newest budget … decades of saving"; „And it has a price." → Frage „And what does it cost?".
7. **Zeile 6:** K-Halbsatz „from our earlier film" → Bildkarte (Gegenbild, §3.10); „because it has a deadline … the confiscation Sacks objects to" (ungehörte Zuschreibung, Nähe zu „Danach ist es zu spät") → „Today, the public still pays in … Ask now, and it's a trade, not a taking. Ask later, and the same share might have to be taken."; die Viererliste in einem Satz → drei kurze Sätze; jeder Rat sagt, wobei er hilft (§6.5); „ask: a bill, or a share?" (#87 wörtlich) → „ask for a stake in return"; „are already in Congress" → „have already been introduced" (der 119. Kongress endet am 3.1.2027); Kernsatz „being written this year" → „already being written".

## Unsicher (offen)

1. **Clips:** C4a, C2b, C2c stammen aus Maschinentranskripten (podscripts.co); Wortlaut und In/Out im Video ±10 s prüfen. C4b hat ein offizielles Transkript (Stand 2025).
2. **~-Werte:** 70 Mio. Konten (Pool-Bericht und CNBC-Suchauszug; vor der Hörfassung möglichst an einer Mitteilung von Weißem Haus oder Finanzministerium prüfen), Virginia 1,6 Mrd. $ (Suchauszug), Norwegens Ausgaberegel (regjeringen.no 403), Schweiz „mostly paid back" (zwei Drittel ~), Dell-Summe.
3. **Erscheinungsdatum:** „more than nine in ten … still wait to be claimed" ist Stand 1.12.2026 (Datum im Bild). Erscheint der Film deutlich später, die Quote neu prüfen. „Norway's newest budget" gilt bis zum Haushaltsentwurf im Oktober 2027.
4. **#95 erscheint vorher** und hat einen ähnlichen Rat („When land or a data center comes before your council, show up and ask what the town keeps") und „public money in a data center buys the public a stake". v2 bleibt beim Steuernachlass gegen Anteil, weil das die große Antwort dieses Films ist (Kernbotschaft der Bibel: Gegenleistung statt Geschenk), mit anderem Wortlaut und neuer Zahl. Ausweichsatz, falls Jakob den Rat tauschen will: „When your town votes on new homes, say yes: every home built keeps the rent line smaller."
5. **#100** (skript-v1) zeigt dieselbe Kenia-Studie mit „PRICES +0.1 %" im Bild. Der später erscheinende Film kürzt oder markiert den Rückgriff.
6. **§2.5f:** Sacks, Dell, Cowen und Stoltenberg vor der Hörfassung auf aktuelle Skandale prüfen. Die All-In-Folge dreht sich sonst um Anthropic → nur die Sanders-Passage; Offenlegung in der Beschreibung.
7. **Name „Trump Account":** steht nur klein im Bild (Hook, Zeile 2). Im Bau entscheiden, ob er im Sprechtext fällt (Wiedererkennung gegen Parteipolitik in Minute 1).
8. **Intel und „grants"** stehen nicht im Faktenzettel von #96: Rückgriff auf #87 (dort belegt), ohne Zahl.
