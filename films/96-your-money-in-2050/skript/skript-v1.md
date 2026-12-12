# #96 „Your Money in 2050 If We Get AI Right" · Skript v1

Stand 12.12.2026 · Texter · Grundlage: REGELN.md (Stand 7.12., inkl. §1.7a vom 9.12.), geruest-v1.md, faktenzettel.md (nur ✓ und ~, Teil (c) Korrekturen eingearbeitet), clips.json · Hook = Variante A aus `hook-varianten.md` · Bildtext „2050 PAYDAY".

- **Wortzahl:** 1.545 gesprochene Wörter (nur Erzähler; ohne Überschriften, BILD-Zeilen, Marken und CLIP-TEXT) ≈ 10:39 bei 145 Wörtern/Min, mit 4 Clips (43 s) ≈ 11:22, danach 15 s Schlussbild.
- **Kernsatz:** im Hook „A.I. can fill in the numbers. But we have to write the lines." → am Schluss „A.I. will fill in the numbers. We write the lines. And the first ones are being written this year."
- **Uhr:** der Auszug „PAYDAY · MARCH 2050". Zeilen werden nacheinander aufgedeckt: Wage → Your account → Your share → minus Rent → Total gegen die goldene Linie „ENOUGH TO LIVE WELL". Große Schleife (Reicht die Summe? Welche Zeile muss jetzt entschieden werden?) bleibt offen bis Wort 1.230 von 1.545 (≈ 80 %).
- **[MID-ROLL] (Textsuche = 3):**
  1. ~2:57 (nach Wort 396): „So where would a stream of that size come from?"
  2. ~5:38 (nach Wort 760): „So what could swallow your share before you ever spend it?"
  3. ~8:51 (nach Wort 1.199): „And if we never decide any of it, what does your statement say then?"
  Abstände 2:41 und 3:13; der letzte liegt ~2:30 vor dem Abspann; keiner in einem Clip oder Abo-Aufruf. Im Bau direkt nach jeder Frage ein Bildschnitt (§12).
- **Clips (4 · 43 s ≈ 6,3 % der Laufzeit):**

| Marke | Wer | Stelle | Dauer | Quelle (clips.json) |
|---|---|---|---|---|
| C4b | Tyler Cowen, Ökonom | Zeile 2 Konto, Gegenstimme „das Geld kommt langsam" (~2:31) | 14 s | Dwarkesh Patel, 9.1.2025, 00:06:54–~00:07:08, offizielles Transkript (Stand 2025) |
| C4a | David Sacks, „Former White House A.I. adviser" | Zeile 3 Anteil, Gegenstimme „Staat bündelt Macht" (~4:56) | 10 s | All-In Podcast, 13.6.2026, ~00:39:37–00:39:47 |
| C2b | Jens Stoltenberg, „Norway's Finance Minister" | Summe, Geduld (~7:46) | 11 s | NBIM „In Good Company", 10.6.2026, ~00:08:27–00:08:38 |
| C2c | Jens Stoltenberg | Schluss, „eine Entscheidung" (~9:44) | 8 s | dto., ~00:08:12–00:08:20 |

  Je Quelle höchstens 2 Clips/20 s (Stoltenberg zusammen 19 s); Abstände zwischen den Clips 2:11 · 2:40 · 1:47. C4a, C2b, C2c stammen aus Maschinentranskripten, Zeitmarken im Video ±10 s prüfen. Nicht genutzt: C1 Hinton (läuft in #89 als K4 mit derselben Pointe), C3 Miguel (kein Wortlaut), C3b Allardice (stärker als die Studie), C4a-alt (dieselbe Passage wie C4a), C4c und C2a (Grenze 20 s je Quelle).
- **Pflichtteile:** Abo-Aufruf 1 direkt nach der Auflösung der Mietzeile (~7:02), Abo-Aufruf 2 nach dem Kernsatz, danach der Kurs-Satz wörtlich, dann das Schlussbild · Süd-Szene Maricá (die Stadt handelt selbst) · Naturzeile Schweizer CO₂-Abgabe, pro Kopf zurück · Gegenstimmen Cowen und Sacks, jeweils beantwortet · Preis: Anleger geben ein Stück ab, KI wird teurer (Tax Foundation), Grund- und Hausbesitzer zahlen (Dänemark), Maricá hat die Liste gekürzt · Etappen 2030 / 2035 / 2040, als „good version" markiert · nächste 12 Monate: Kinderkonto prüfen, Rechenzentrums-Anhörung, Abgeordnete fragen · was es verlangt: früh entscheiden, teilen, klein anfangen, Finger weg vom Fonds, gemeinsam auftauchen.
- **Prüfskript** (`tools/regel_check.py` auf dem reinen Sprechtext): 0 HART; einziger Hinweis ist der erlaubte Kurs-Satz. Minute 1: eine Zahl („twenty fifty"), eine Frage; die Hauptfrage endet bei Wort 67 (~0:27), der erste Gewinn beginnt bei ~0:39. Bann-Liste: 0 Treffer. „subscribe" 2×, „pinned comment" 1× (nach dem 2. „subscribe", direkt davor „I will share my knowledge soon.").
- **Abgrenzung:** #87 nur als Halbsatz-Rückgriff (Intel, Alaska, das K, „a bill, or a share?"), keine Eigentumslücken-Zahl, nicht Norwegens 400.000 $ · #74 kein Dividenden-Tag, kein Taiwan, kein Südkorea · #66 kein Altman · #95 eigene Worte für die Bodenzeile, Dänemark statt deutsches Bundesland · #99 kein Norwegen-NVIDIA · #100 kein Kenia-Multiplikator · #89 Hinton-Clip nicht genutzt.

---

## 0 · HOOK · 0:00–1:02

BILD: Erstes Bild = Thumbnail-Motiv: ein großer Auszug „PAYDAY · MARCH 2050", Zeilen verdeckt, unten die goldene Linie „ENOUGH TO LIVE WELL", davor winzig die Figur in der gelben Regenjacke. Großer Text „2050 PAYDAY". Einblendung „SCENARIO · 2050 · IF WE GET A.I. RIGHT".

Your money in twenty fifty, if we get A.I. right, arrives on a statement like this.

Payday. You open it. A handful of lines.

The first is your wage. It's smaller than today's. You worked fewer hours this month. Machines did the rest.

And yet the total at the bottom is bigger than your paycheck today.

So if machines do most of the work, who pays you?

BILD: Hörbare Brücke ins Heute, Einblendung „TODAY": ein Lohnzettel von heute, von der Lohnzeile laufen Linien zu Rente, Medicare und Staat.

Today, your paycheck doesn't just pay you. Most of what the U.S. government collects comes from taxing work. Shrink the wage, and the safety net shrinks with it.

But a new kind of line has already started paying. In America, a newborn can now get a slice of the stock market, paid for by the government.

The slice is small. The big money would have to come from the machines themselves.

A.I. can fill in the numbers. But we have to write the lines.

## 1 · WAGE · Wer bezahlt dich? · 1:02–1:42

In the good version, your wage is still there: fewer hours, doing the work that needs a person.

But today, that wage also pays for the government. Taxes on work bring in about two-thirds of what the U.S. government collects. And one simulation this year found federal revenue "highly vulnerable" to A.I. that replaces workers.

To be fair, it isn't happening yet. A report for Congress found that most evidence so far shows no A.I. effect on jobs.

That leaves time to build lines that don't depend on work. The next one on your statement already exists.

## 2 · YOUR ACCOUNT · Welche Zeile hängt nicht an Arbeit? · 1:42–2:57

Your account. Money that has grown in your name for years, spread across hundreds of companies.

Today, that line has begun in America. Since this summer, nearly seventy million children have accounts like that. U.S. citizens born from twenty twenty-five through twenty twenty-eight get a thousand dollars to start, if their parents claim it.

Left alone, that thousand could grow to about twenty-four thousand by retirement.

BILD: Rechnung als Einblendung „$1,000 → ~$23,840 at 65 · assumes 5 % a year after inflation, no further deposits"; klein darunter „U.S. citizens with a Social Security number · born 2025–2028 · must be claimed".

Real, but small. And for anyone already grown, it's too late to start at birth.

So this line needs a second stream: a share of what the machines earn, every year.

Will they earn that much? The economist Tyler Cowen expects A.I. to be impressive, and the money to come slowly:

[CLIP C4b]
CLIP-TEXT: "They'll be smart and they'll be conscientious, that I strongly believe. I think they will boost the rate of economic growth by something like half a percentage point a year. Over 30-40 years, that's an enormous difference. It will transform the entire world."

Half a point sounds like nothing. Over decades, it's enormous. An account grows the same way, if something keeps flowing in.

So where would a stream of that size come from? [MID-ROLL]

## 3 · YOUR SHARE · Woher käme ein Strom dieser Größe? · 2:57–5:38

BILD: Einblendung „MARICÁ, BRAZIL · TODAY": Bezahlen mit der Mumbuca auf dem Handy, daneben ein Fonds-Zähler „R$ 2.1 bn".

A town in Brazil found its stream in oil. In Maricá, people shop with a currency that works nowhere else: the mumbuca. More than seventy thousand lower-income residents get a sum of it every month, paid from oil royalties. The town also keeps a fund of its own: more than two billion reais.

The town did this itself. It isn't for everyone, and the list has been cut before. But it pays, every month.

Your statement has a line like that: your share. But A.I. has no oil well. Three ideas could fill it.

First: when the public pays in, it gets shares back, as Washington did with Intel. At today's pace, Georgia, Virginia and Texas alone will give up more than forty billion dollars over ten years in tax breaks for data centers. A share for every public dollar turns that gift into ownership.

Second: a tax on tokens, the units A.I. sells its work in. Bridgewater, an investment firm, estimates it could raise hundreds of billions a year by twenty thirty, and proposes buying stakes in A.I. companies with it for every citizen, "on an equal footing to every investor."

Third: shares for the people who build it. At one maker of cooling systems for A.I. data centers, hundreds of workers, mostly on the factory floor, held a stake. When it was sold this year, they received about two hundred forty thousand dollars on average. One called it "life-changing."

Doesn't all this hand A.I. to the government? David Sacks, Trump's former A.I. adviser, warned that nationalizing A.I. would "accelerate the corporate-government fusion we're already sliding toward." He rejects Bernie Sanders' plan to give the public half of the biggest A.I. companies. Not the goal, though:

[CLIP C4a]
CLIP-TEXT: "However, I do have sympathy for where it's coming from, and I understand and could support some sort of more voluntary means of allowing the public to participate in this."

Fair worry. So the share shouldn't sit with the government. It should sit with you, and pass four tests: the same rights as any other shareholder, a payout written into law, paid automatically, and run by an independent board, not by ministers.

Voluntary gifts are a start, but only a rule reaches everyone. And it isn't charity. It's a return on what the public puts in.

So what could swallow your share before you ever spend it? [MID-ROLL]

## 4 · MINUS RENT · Was schluckt den Anteil? · 5:38–7:13

The next line on your statement has a minus sign: rent. It decides what every other line is worth, because extra money flows to whatever can't be made more of.

One French study found that most of each extra euro of housing aid ended up in higher rents.

It doesn't have to go that way. In Kenya, a charity handed out cash worth more than fifteen percent of the local economy. Prices rose a tenth of a percent: shops and farms simply made more. The one price that seemed to move was land.

BILD: Quellen klein im Bild: „France: Fack 2006" · „Kenya: Egger et al., Econometrica 2022" · später „Denmark: Danmarks Statistik 2025" · „Switzerland: EGK/BAFU 2026".

You can build more homes, but not more ground where people want to live. So before the first dividend, two fixes: let people build, and tax the land's value, not the house. Denmark taxes land. Homeowners there pay most of it; that's the price. In return, what everyone's money adds to land flows back to everyone.

Switzerland does it with the air: a fee on carbon, mostly paid back, the same amount to every resident, baby or grandmother. This year, sixty-one francs eighty. Use little, and you come out ahead.

Price what's scarce. Give it back to everyone. Then the minus line stays small, and your share stays yours.

This channel exists for one reason: so that the arrival of superintelligence goes well for everybody, not just for whoever owns the ground. Want that too? Then subscribe.

## 5 · TOTAL · Reicht es? · 7:13–8:51

Which leaves the total. Does it reach the line where you live well? Today's examples say: not yet.

Alaska's yearly check: about a thousand dollars. Welcome, not a living.

Norway's oil fund is the giant. Next year, it hands the state budget about eleven thousand dollars per resident: to the budget, not to people. And only after thirty years of saving, under a strict rule: spend no more than the expected return. Its finance minister remembers how unpopular that was:

[CLIP C2b]
CLIP-TEXT: "it was extremely controversial that we didn't spend more because then 3% of a small fund was not a big amount of money. Now 3% of big fund is a big amount of money"

So an A.I. share starts small: for years, a top-up, not a living. And it has a price. Investors give up a slice of the companies, and A.I. gets a bit more expensive; one tax think tank warns that would slow its adoption. In return, everybody owns part of what A.I. builds.

BILD: Einblendung „SCENARIO · IF WE GET A.I. RIGHT"; eine Zeitleiste 2030 · 2035 · 2040 · 2050 läuft über den Auszug, die Summe steigt Richtung goldene Linie.

In the good version, it goes like this. Twenty thirty: every public dollar put into A.I. comes back as a share. Twenty thirty-five: an independent fund pays into every child's account, and a first small payout to every adult. Twenty forty: the token tax keeps adding shares, so your line grows as the machines do more. Twenty fifty: the statement in your hand.

And if we never decide any of it, what does your statement say then? [MID-ROLL]

## 6 · DECIDE · Welche Zeile jetzt? · 8:51–11:22 (+15 s Schlussbild)

Then the share line stays blank, rent eats into a shrinking wage, and the gains go to whoever owns the machines: the K-shaped split from our earlier film, only wider.

So does the total reach a good life? In the good version, yes. Not from one giant check. From four lines working together: a smaller wage, an account that grew, a share that grows with the machines, and rent that can't swallow it.

And which line has to be decided now? The share, because it has a deadline. Once A.I.'s profits are paid out, a public share means taking something back: the confiscation Sacks objects to. Decide while public money still flows in, and it's a trade, not a taking.

Norway's finance minister says their fund was a choice:

[CLIP C2c]
CLIP-TEXT: "This is not luck. This is political decisions that enable the fund to become so big."

That asks something of us: decide while the sums look small, share with people who never touched A.I., keep our hands off the fund, and show up together. No rule writes itself.

Three chances in the next twelve months. If there's an American child in your family, check for an unclaimed account. Michael Dell put billions into children's accounts, and more than nine in ten of his gifts are still unclaimed.

When a data center comes to your area, go to the hearing and ask: a bill, or a share? A tax break should buy a stake, and a full room is hard to ignore.

And ask your representatives which of these plans they back. Bills for a public A.I. fund and a token tax are already in Congress.

A.I. will fill in the numbers. We write the lines. And the first ones are being written this year.

This channel exists so that the arrival of superintelligence goes well for everybody, with a share for every one of us. Want that too? Then subscribe.

Want to learn how films like this are made? I will share my knowledge soon. The waitlist is in the pinned comment.

BILD: Schlussbild: der Auszug 2050, alle Zeilen sichtbar, die Summe über der goldenen Linie; Musik und Bild laufen 15 s weiter für den Endscreen.

Payday, twenty fifty. The total clears the line. And every line above it began as a question somebody asked out loud.

---

## Belege (Faktenzettel-Nummern)

- **Hook:** Steuern auf Arbeit = größter Teil der Bundeseinnahmen (Nr. 6, RAND „about two-thirds"; Korrektur 1) · Kinderkonto mit Staatsgeld im Aktienindex (Nr. 17, 18; Korrektur 3).
- **Zeile 1:** zwei Drittel (Nr. 6) · „highly vulnerable" (Nr. 7) · bisher kaum Belege für KI-Effekte am Arbeitsmarkt (Nr. 9; Korrektur 23).
- **Zeile 2:** seit Juli fast 70 Mio. Konten (Nr. 11, 12, ~) · 1.000 $ nur für US-Bürger mit Sozialversicherungsnummer, Jahrgänge 2025–2028, Konto muss beansprucht werden (Nr. 17; Korrektur 3) · ~23.840 $ mit 65 bei 5 % real (Nr. 21) · Cowen (Nr. 48, Clip C4b; Korrektur 11).
- **Zeile 3:** Maricá, über 70.000 Empfänger, bedarfsgeprüft, Öl-Abgaben, eigene Währung, Fonds R$ 2,1 Mrd., Kürzungen (Nr. 52–54, 56; Korrektur 13) · Intel (nur Rückgriff auf #87) · Rechenzentren GA/VA/TX > 40 Mrd. $ in 10 Jahren beim heutigen Tempo (Nr. 22–27, ~; Korrektur 12) · Bridgewater: Schätzung „could scale to $600 billion by 2030", Aktien für alle Bürger, Zitat „on an equal footing to every investor" (Nr. 28, 29; Korrekturen 5, 8) · CoolIT, ~240.000 $ im Schnitt, „life-changing" (Nr. 50) · Sacks, Zitat aus dem X-Post vom 5.6.2026 (Nr. 44, 46; Korrektur 10; Clip C4a) · Sanders 50 % (Nr. 39, 41).
- **Zeile 4:** Frankreich 78 Cent je Euro, Stand 2006 (Nr. 58; Korrektur 14, nicht „überall") · Kenia: Preise +0,1 %, Boden „seemed to move", Stand 2022 (Nr. 62, 63; Korrektur 15) · Dänemark grundskyld, Wohnhaus-Eigentümer tragen 59,9 %, Stand 2025 (Nr. 68; Korrektur 16) · Schweiz 61,80 Fr. pro Person 2026, rund zwei Drittel zurückverteilt (Nr. 69, 71; Korrektur 17).
- **Summe:** Alaska rund 1.000 $ (Nr. 81, ~; Korrektur 18) · Norwegen 2027: 2,7 % ≈ 11.300 $ je Einwohner, in den Staatshaushalt (Nr. 78, 79; Korrektur 19) · 30 Jahre (Nr. 80) · Regel „erwartete Realrendite" (Nr. 79) · Clip C2b · Tax Foundation „penalizing the adoption of new technology" (Nr. 42) · Etappen = Szenario, keine Fakten.
- **Schluss:** das K (nur Rückgriff auf #87) · Sacks „arbitrary confiscations of wealth" (Nr. 44) · Clip C2c · Dell: Milliarden in Kinderkonten, über 90 % nicht abgeholt (Nr. 14, 15) · S. 4825 und H.R. 10044 liegen im Kongress (Nr. 35, 39). H.R. 10044 wird nur als „token tax"-Gesetz genannt, nicht als Aktienkauf (Korrektur 5).

## Unsicher (für den Kritiker)

1. Hook: Der Satz zum ersten Gewinn beginnt bei ~0:39, das Kinderkonto selbst ist erst ab ~0:44 zu hören. Wenn das zu spät ist, die Zeile „The slice is small …" kürzen oder die Wendung um einen Satz straffen.
2. Maricá: „The town did this itself" deutet das kommunale Programm. „The list has been cut before" stützt sich auf ~20.000 Gestrichene (Status ~).
3. „Denmark taxes land": Die grundskyld ist ✓. Dänemark erhebt daneben eine Steuer auf den Immobilienwert; der Satz behauptet nur, dass es eine Bodenwertsteuer gibt.
4. „the confiscation Sacks objects to" stützt sich auf seinen X-Post („no fan of … arbitrary confiscations of wealth"), nicht auf den Clip.
5. Rechenzentren „more than forty billion": Hochrechnung aus dem Faktenzettel (~), rechnerisch 41 Mrd. $. Knapp über der Grenze.
6. „trade, not a taking" klingt an den bestätigten Leitgedanken von Film 5 an. Das ist bewusst so (Kanalhaltung), aber kein neuer Gedanke für Stammzuschauer.
7. Der Hinton-Clip wurde bewusst weggelassen, weil #89 ihn mit derselben Pointe zeigt. Die Zeile 1 kommt deshalb ohne Clip aus; der erste Clip läuft erst bei ~2:31.
