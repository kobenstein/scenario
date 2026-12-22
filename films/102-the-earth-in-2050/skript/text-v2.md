# #102 „The Earth in 2050 If We Get AI Right“ · Text v2 (Kritiker und Überarbeiter, 12.12.2026)

**Grundlage:** `kritik-v1.md` (Note v1: 7 von 10), alle Muss-Punkte 1–5 eingearbeitet; Muss 6 (Überschneidung mit #95) liegt bei Jakob. Gutes aus v1 bleibt wörtlich: 1.390 von 1.497 Wörtern (93 %) sind unverändert, der Hook ganz.

**Stand:** 1.497 Sprecher-Wörter (ohne Marken) ≈ 10:19 reine Sprechzeit bei 145 Wörtern/Min; mit drei Clips (~21 s) und drei Pausen ~10:43, dazu 15 s Endbild. Reiner Sprechtext: `vo-v2.txt` (wortgleich mit Abschnitt 4). **Alle Zeiten unten sind reine Sprechzeit**, Filmzeit in Klammern, wo sie zählt.

**Geschätzte Note v2: 8 von 10.**

**Regel-Check: 47/50, Abweichungen: §2.5/§2.5g (Überschneidung mit #95: Regel, Subventionen, Amazonas; Ember-Satz aus #7; Widerstand und China-Einwand aus #90; Entscheidung Jakob), §3.5 knapp (Regel-Strecke 4:18–5:48 ohne Menschen-Szene, jetzt 1:30 statt 1:45 und zwei Wege statt drei), §5.1 knapp (~17 Zahl-Stellen ≈ 1,6 pro Minute statt ~1; Cluster 1:33–2:38 von sieben auf fünf harte Zahlen entschärft, jede verbleibende trägt die Waage).** Behoben gegenüber v1: §2.5f (Schmidt), §6.1 (Titelversprechen), §6.6 (Staunen-Probe). Nicht geprüft wie in v1: §9, §2.1, §2.5d, §2.6.

**Skript-Prüfung** `python3 tools/regel_check.py vo-v2.txt`: 1.497 Wörter ≈ 10,3 Min, **0 HART, 1 Hinweis** („ICH-SATZ? I will share my knowledge soon.“, der feste Kurs-Satz, bekannter Fehltreffer). Die Kritiker-Frage des Skripts („Titelversprechen bis 0:45 hörbar eingelöst?“): ja, 0:04–0:20 (deine Straße 2050) und 0:33 (das erste echte Ergebnis, AKW-Vergleich).

---

## 1. Änderungsliste gegenüber v1

| Muss | Stelle (v1) | v1 | v2 | Wörter |
|---|---|---|---|---|
| 1 Titelversprechen, Staunen, Natur | Schluss 9:13 | „Twenty fifty. Now you know what that long, quiet building stands on.“ | Nach „Twenty fifty.“ eine Vision am Stück (23 s), die den Hook erntet: „You step outside again. Clean air. A full river. In the Amazon, the old scars have turned green. Under Punjab, the groundwater is coming back. And the buildings that answer a whole planet's questions run on sun, on wind, on the heat of the Earth itself. People want one in their town.“ Danach wörtlich v1 ab „Now you know …“ Der letzte Satz ersetzt das in der Kritik vorgeschlagene „Towns ask for them now.“: Er spiegelt „people … out of their towns“ aus dem Hook genauer und vermeidet das Doppel „now. Now you know“. | +52 |
| 2 Schmidt raus (§2.5f), Epstein als feste Gegenstimme | Akt 5, 5:56–6:35 | „Alex Epstein … argues the right policies let data centers make electricity ‚cheaper, not more expensive.‘ Eric Schmidt, who once ran Google, goes further.“ + Zitatkarte Schmidt + „‚We're not going to hit the climate goals anyway,‘ he said. ‚I'd rather bet on A.I. solving the problem than constraining it.‘“ + „And the bet comes from a man whose own industry would be constrained.“ | „Alex Epstein, the author of Fossil Future, makes that case.“ + Zitatkarte Epstein (beide Zitate, Substack 16.7.2026) + „‚Energy is existential for A.I.,‘ he says. The right policies, he argues, can let data centers make electricity ‚cheaper, not more expensive.‘ Some in tech go further: the climate goals are lost anyway, so bet on A.I. instead of limits.“ Schmidts Argument bleibt ohne Person; der Satz über sein Eigeninteresse entfällt. „can let“ statt „let“ (Original: „can actually allow“). | −13 |
| 3 Gegenstimme ehrlich beantworten | Akt 5, 6:26 | „Cheaper, faster: both describe a speed, not a direction.“ | „Cheaper and faster may both come true. Neither one is a direction. And a limit works whether the bet pays off or not.“ (gibt zu, dass beides eintreten kann; Echo auf „awake is not a direction“) | +4 |
| 4a Fakt | Akt 6, 7:24 | „so nothing tells a pump to stop“ | „so farmers pump more often“ (Rohrecherche, Reuters) | −2 |
| 4b Fakt | Akt 3, 3:17 | „since nineteen eighty-eight“ | „ever recorded“ (tiefster Wert seit Messbeginn) | −1 |
| 4c Fakt | Akt 7, 7:52 | „‚least concern,‘ the safest category there is“ | „‚least concern.‘“ | −5 |
| 4d Fakt | Akt 2, 2:21 | „still about three percent“ | „only about three percent“ | 0 |
| 4e Fakt | Akt 1, 1:21 | „She isn't against data centers.“ | „… as such.“ | +2 |
| 5 Zahlen | Akt 1, 1:33 | „More than half of what they draw comes from coal and gas.“ | „Most of their power still comes from coal and gas.“ | −2 |
| 5 Zahlen | Akt 2, 2:30 | „thirty-eight million farmers“ | „tens of millions of farmers“ (38 Mio. ins Bild) | +2 |
| 5 Zahlen | Akt 4, 4:57 | „…, within six years.“ | gestrichen (Frist ins Bild) | −3 |
| 5 Politik-Liste | Akt 4, 5:43 | Dritter Weg: „A third group wouldn't pick at all: … So did Canada.“ | gestrichen (CO2-Deckel steht zwei Sätze davor, Rückgabe an alle ist laut §2.5 ausgereizt; zwei Wege bilden die Spannung zwischen den Lagern klarer ab) | −34 |
| | | **v1 1.497 Wörter** | **v2 1.497 Wörter** | ±0 |

**Abweichung vom Gerüst:** Der dritte Weg (CO2-Preis mit Rückgabe) entfällt, Österreich und Kanada fallen mit weg. Der Preis bleibt vollständig (EU streckt den Deckel, Rechenzentren werden teurer, Leitungen und Fläche „near you“, Tempo).

**Unverändert wörtlich:** Hook (Variante A), Waage, Louisiana, Brockovich, Effizienz-Paradox, Monsun, Geothermie, Liebreich, „awake is not a direction“, Amazonas-Wende, Kernsatz, Abo 1, „Not with a blanket freeze“, die Regel in drei Teilen, der Tausch, Irland (ohne Frist), der Deckel, die zwei Wege, „Nobody in those rooms is a villain“, Tol, „Yes, the rule costs“, die 8 Cent, Punjab, „Abundant energy is not abundant nature“, Schildkröte, Etappen, „We're not on track“, die zwei Fragen, Ritchie, „Put the pressure where the permits are signed“, der Schluss ab „Now you know“, Abo 2, Kurs-Satz, letztes Bild.

**Kann-Punkte aus der Kritik, bewusst nicht umgesetzt** (Wortbudget steht bei 1.497): Nordstern ausgeschrieben (Kann 2), Waage bei den Subventionen (Kann 3), Händler-Zitat aus Punjab (Kann 6), Waterford 5 (Kann 8). Für den Bau gelten Kann 4, 5, 7 und 10 (siehe Abschnitt 2, „Hinweise für den Bau“).

---

## 2. Selbstprüfung

### Kennzahlen (Textsuche in `vo-v2.txt`)

| Prüfung | v1 | v2 | Soll |
|---|---|---|---|
| Sprecher-Wörter | 1.497 | **1.497** | 1.350–1.500 ✓ |
| Sprechzeit / Film mit Clips und Pausen | 10:19 / ~10:43 | 10:19 / ~10:43 (+15 s Endbild) | 8–11 Min ✓ |
| „subscribe“ | 2 | **2**: 4:08 (Film ~4:23) direkt nach der Auflösung (Amazonas, Kernsatz); 9:57 (Film ~10:21) über dem Schluss nach dem Kernsatz; beide mit Mission und als Frage („Want that too? Then subscribe.“) | 2 ✓ |
| Kurs-Satz | wörtlich | **wörtlich**, 1× „pinned comment“, direkt nach dem 2. „subscribe“, „I will share my knowledge soon.“ davor | ✓ |
| `[MID-ROLL]` | 3 | **3**: nach „…what decides which way it tips by twenty fifty?“ 3:15 (Film ~3:28) · „…why isn't it happening?“ 5:48 (Film ~6:03) · „…can it still come back?“ 7:52 (Film ~8:07). Abstände 2:35 und 2:04; letzter ~2:36 vor Ende des Sprechtexts; keiner in Clip oder Abo-Aufruf; jeweils echte offene Frage, Antwort erst danach | erster ≥ 2:00, letzter ≥ 75 s vor Ende ✓ |
| Clips | 3 | **3**: C3 Brockovich 1:33, C1 Liebreich 2:55, C2 Ritchie 9:10; ~21 s ≈ 3,3 %; Abstände ≥ 82 s | 3–6, ≤ 8 %, ≥ 45 s ✓ |
| Zitatkarten | 1 (Schmidt) | **1 (Epstein)**, 6:09 | ✓ §2.5f |
| `[pause]` | 3 | **3** (nach der Amazonas-Zahl, nach dem Kernsatz, nach den Netzen) | ✓ |
| „AI“ ohne Punkte im Sprechtext | 0 | **0** (nur geschrieben in Marken und auf der Zitatkarte) | ✓ §5.4 |
| Ziffern im Sprechtext | 0 | **0** | ✓ |
| Ich-Sätze | nur Kurs-Satz | **nur Kurs-Satz** (die übrigen Treffer der Suche sind „A.I.“) | ✓ §1.6 |
| Bann-Liste | 0 | **0** („Nobody in those rooms is a villain“ ist kein Bann-Muster) | ✓ §5.2 |
| Satzlänge | Mittel ~8, längster 25 | Mittel ~8, längster 25 (Regel-Satz, wörtlich v1) | nie über ~25 ✓ |
| Zahl-Stellen | ~20 (≈ 1,9/Min) | **~17 (≈ 1,6/Min)** | ~1/Min: knapp ✗, erklärt |
| Minute 1 | 0 HART | **unverändert** (Hook wörtlich), 0 HART | ✓ |

### Titelversprechen und 2050-Zielbild (§6.1, §6.6)

- **Wie viel 2050?** v1 ~21 s konkrete 2050-Bilder, v2 ~45 s: 0:04–0:20 (deine Straße), 4:33–4:52 (die Regel als „the building from twenty fifty“), 9:13–9:36 (die Vision am Stück) und 10:14 (die Schildkröte).
- **Natur sichtbar, nicht nur Energie:** Luft und Fluss (Hook und Vision), der Amazonas mit grünen Narben, das Grundwasser unter Punjab, die Schildkröte. Die Vision zeigt die Erde, nicht nur das Gebäude.
- **Staunen:** „the buildings that answer a whole planet's questions run on sun, on wind, on the heat of the Earth itself“, dazu die Umkehr der Hook-Szene („Today, people fight to keep that same building out of their towns.“ → „People want one in their town.“).
- **Jedes Bild verankert, kein neuer Fakt:** Amazonas (INPE-Tiefstwert, „A decision did“), Punjab (Forschende füllen das Grundwasser auf), Sonne, Wind und Erdwärme (die Regel, die Geothermie mit Google), die Städte (die Regel macht das Gebäude zum Nachbarn, der Strom mitbringt, kein Wasser nimmt und heizt). Gekennzeichnet als Szenario: Titel, „If we get A.I. right“, Einblendung „SCENARIO · 2050“.
- **§3.6 Zeitwechsel:** ein Wechsel mit hörbarer Brücke („Twenty fifty.“), die Vision am Stück. Sie landet an einem Ort (deine Straße, wie im Hook); Amazonas und Punjab sind je ein Satz Rückblick auf Orte, die der Film schon gezeigt hat, kein neuer Ort; sie schließt in „their town“. Bewusst so, weil der Titel „the Earth“ verspricht.
- **Staunen-Probe v2:** Minute 1 (guter Nachbar, AKW) · Akt 1 (zehn Gaskraftwerke, Paradox) · Akt 2 (Monsun-SMS) · Akt 3 (Amazonas) · Akt 4 (schwach, aber 15 s kürzer) · Akt 5 (8 Cent) · Akt 6 (Kühe gegen Solarmodule) · Akt 7 (Schildkröte) · Schluss (die Erde 2050). **Bestanden (knapp).**

### Payoff-Check (§6) v2

- **Nach dem Film weiß ich, dass …** die neun Punkte aus `kritik-v1.md` Abschnitt 6 gelten weiter (AKW-Vergleich; Effizienz-Paradox; Japan und drei Prozent; Amazonas mit denselben Satelliten; die Regel und Irlands 80 Prozent; 725 Milliarden und 8 Cent; Punjab; Schildkröte; die zwei Fragen für meine Gemeinde). Neu dazu: … das stärkste Argument des Pro-Lagers (billiger, schneller, das Rennen mit China) nicht falsch ist, aber keine Richtung vorgibt. **Bestanden** (zehn Punkte, drei im letzten Drittel).
- **Kenner-Test:** unverändert bestanden; neu für Kenner ist zusätzlich Epstein mit „energy is existential for A.I.“ und Tols „complementary“ als Antwort darauf.
- **Zweifel und Rat:** „So the scale swings back. But not level.“, „We're not on track.“; „That protects your bill, your air and your river.“ **Bestanden.**
- **Fremden-Test:** Ein-Satz-Test („Ein KI-Rechenzentrum ist den Amerikanern unwillkommener als ein Atomkraftwerk; der Film zeigt, wie genau dieses Gebäude bis 2050 zum guten Nachbarn wird und was dafür heute passieren muss.“) bestanden · Selbstbild-Test („Ich falle weder auf KI-Panik noch auf KI-Hype herein.“) bestanden, für beide Lager · Gefühls-Test: Hoffnung mit Wirksamkeit und jetzt auch Staunen über die Erde 2050. **Bestanden.**

### Pflichtteile der Reihe (Jakob)

| Pflicht | v2 |
|---|---|
| Nordstern | „so that superintelligence goes well for everybody, and for the planet we share“, „on a living Earth“, die Vision, die Schildkröte |
| Nie „die Maschine rettet uns“ | „No machine did that.“, „A machine isn't on a side.“, der Kernsatz, „A limit works whether the bet pays off or not.“; die Wette auf KI wird ausgesprochen und beantwortet |
| KI hilft uns, über uns hinauszuwachsen; ehrlich, was es verlangt | Verstärker-Gedanke, Monsun, Geothermie, die Gebäude, die „a whole planet's questions“ beantworten; „Getting on track asks something of you“: Leitung und Windrad zulassen, zwei Fragen stellen, Druck dort, wo genehmigt wird |
| Beide Lager in stärkster Fassung, inkl. Rechenzentrums-Fußabdruck | Japan, Kohle und Gas, Wasser, Louisiana, Googles Plus von mehr als einem Drittel · Effizienz „is real“, drei Prozent, Monsun, Geothermie, Liebreich, Epstein mit beiden Zitaten |
| Lösung klar benannt und beworben | eine Regel (Anschluss nur mit eigenem sauberem Strom, Stunde für Stunde; keine Verdunstungskühlung bei Wasserknappheit; Abwärme für die Stadt), der Tausch, Irland, der Deckel |
| Süden-Szene mit Menschen, die selbst handeln | Punjab: Karamat Ali verkauft Kühe für Solarmodule, Forschende vor Ort füllen das Grundwasser auf |
| Eine Zeile Natur | Schildkröte; dazu die Vision |
| Preis | Rechenzentren werden teurer, alle zahlen mit; Leitungen und Fläche „near you“; Tempo; Gegenrechnung Subventionen |
| Feste Gegenstimme ehrlich beantwortet | Alex Epstein, Autor von „Fossil Future“ (beide Zitate, Zitatkarte); Antwort: „Cheaper and faster may both come true. Neither one is a direction.“, die Wette, Tol |
| Etappen 2030/2035/2040 | vorhanden, 8:23–8:34 |
| Nächste 12 Monate | 2027: EU-Label A bis G, erste Städte schreiben die Regel, die zwei Fragen |

### [gelb]-Fakten und neue Sätze

- Gelb, alle zugeschrieben oder vorsichtig: Louisiana („Fortune reports“), Geothermie („its builder says“), Effizienz („Google says“, „the company's own report admits“), Amazonas-Viertel („About“), Tol („not yet peer-reviewed“). Schmidt [gelb ⚠] ist raus.
- Epstein, beide Zitate [grün]: „There are AI policies that can actually allow data centers to make electricity cheaper, not more expensive.“ (Faktenzettel) und „… energy is existential for AI.“ (Faktenzettel, Einwand China; Wortlaut in der Rohrecherche am Substack geprüft ✓). Gesagt beim Roundtable im House Oversight Committee (14.7.2026), veröffentlicht auf seinem Substack (16.7.2026), darum „he says“. Immer mit „the author of Fossil Future“ (Verwechslung mit Jeffrey Epstein vermeiden, Personen-Check).
- „Some in tech go further: the climate goals are lost anyway, so bet on A.I. instead of limits.“: Schmidts Argument (SCSP 2024) ohne Person und ohne Anführungszeichen, als Haltung eines Lagers.
- Die Vision ist Szenario; kein neuer Fakt.

### Hinweise für den Bau

- „SCENARIO · 2050“ bei 0:00 und 9:13 einblenden (§3.6).
- Ins Bild statt in den Satz: „38 million farmers“ (2:30), Irlands Frist von sechs Jahren (4:57), „lowest since records began (1988)“ zum Amazonas (3:17), Datum zur Gallup-Umfrage (0:33, März 2026), „Jan. 2025“ zum Liebreich-Clip (2:55).
- Quellen in den Bildern: „energy agency“ (4:18) und „Brazil's space research institute“ (3:17) dürfen ins Bild; die gelben Zuschreibungen bleiben im Satz.
- Zitatkarte Epstein ohne Gesicht oder mit freiem Foto; als echter Clip nur mit geprüftem Wortlaut (Roundtable 14.7.2026 oder C6 Stossel), dann schlägt der Clip die Karte (§7).
- An jeder `[MID-ROLL]`-Stelle direkt nach der Frage ein Bildschnitt (§12).
- Das 2050-Gebäude bei 0:08, 4:52 und 9:13 als dasselbe Motiv; die zwei Wege mit Kapitelkarten trennen.

---

## 3. Offene Punkte für Jakob und den Faktencheck

1. **Überschneidung mit #95 „Road to Good 2050“** (gleiche Reihe, heute geschrieben): Genehmigungsregel für Rechenzentren, die Subventionen (über 700 Mrd. $), der Amazonas-Rekord und „show up at your council“ stehen dort auch. Empfehlung: #102 behält sie (der Film hängt daran), #95 ersetzt seine Sätze. Entscheidung Jakob.
2. **#7 und #90:** der Ember-Satz (Erneuerbare überholen Kohle) war schon in #7, Widerstand und China-Einwand in #90. Bleibt als bewusster kurzer Rückgriff, wenn Jakob zustimmt.
3. **Clips:** C2 (Ritchie) und C3 (Brockovich) Wortlaut und Zeit ungeprüft, C1 (Liebreich) Zeitmarke offen. Am iMac per Untertitel prüfen; fallen C2 und C3 aus, Ersatz C5 Birol oder C4 Luccioni, sonst fehlen Pflicht-Clips (§7).
4. **Louisiana:** Über sieben der zehn Gaskraftwerke wird am 16.12.2026 abgestimmt. Den Satz „the plan includes ten new gas power plants“ nach dem Votum prüfen.
5. **„Twenty twenty-seven, the next twelve months“** setzt eine Veröffentlichung um den Jahreswechsel voraus.
6. **Faktencheck** (nicht wörtlich im Faktenzettel, vertretbar): „Each is built to burn for decades“, „data centers drew more power than ever“, „The fast, cheap way“ und „costly and late“, „so farmers pump more often“ (Rohrecherche, Reuters), „For a farmer, that can decide the year“ (Deutung).
7. Der Film bleibt ein Weg-Film mit Zielbild am Anfang und am Ende, kein Rundgang durch 2050 wie #74.

---

## 4. Skript (vollständig, wortgleich mit `vo-v2.txt`)

Zwischenüberschriften und Zeiten sind nur Orientierung und werden nicht gesprochen.

### Hook · 0:00–1:02

This is the Earth in twenty fifty. If we get A.I. right.

You step outside. Clean air. A full river. And that long, quiet building by the highway is an A.I. data center. It never took a drop from your river. In winter, its waste heat warms your home.

Today, people fight to keep that same building out of their towns. Some are sure A.I. will heal this planet. Others are just as sure it is eating it.

So who is right?

In America, a new A.I. data center down the road is now less welcome than a nuclear power plant.

And yet each camp holds a fact it loves. Both come from the same year. Renewables made more of the world's electricity than coal, for the first time in a century. And data centers drew more power than ever.

Both are true. So something else decides which Earth you get.

### Akt 1 · Die Waage, Gewicht 1: frisst · 1:02–2:21

Picture an old balance scale. One pan holds everything A.I. takes from the Earth. The other, everything it gives back.

Start in Louisiana. For a single data center there, Fortune reports, the plan includes ten new gas power plants. Each is built to burn for decades.

The campaigner Erin Brockovich hears from towns like that. She isn't against data centers as such. She's against secret deals, signed before the neighbors can ask a question.

[CLIP C3: Erin Brockovich, F0rQlYyjx3o, 10:04, "WORTLAUT UNGEPRÜFT (Faktenzettel: Geheim-Deals, Bürger wehren sich)"]

Now multiply that town. By twenty thirty, data centers are on course to use as much electricity as all of Japan does today. Most of their power still comes from coal and gas. And about a third of A.I.'s computing capacity stands where water is already scarce.

Put that on the scale. It drops.

The industry's answer is efficiency, and it's real. Google says a question to its A.I. became thirty-three times more efficient in a single year. Yet in one year, Google's total electricity use rose by more than a third. The build-out, the company's own report admits, is growing faster than the grid gets clean.

So efficiency alone won't lift that pan. Is that the verdict?

### Akt 2 · Gewicht 2: hilft · 2:21–3:15

Not yet. All of Japan is only about three percent of the world's electricity. And the other pan isn't empty.

In India, tens of millions of farmers got an A.I. monsoon forecast by text message. For a farmer, that can decide the year.

And A.I. money now pays for clean power around the clock. A new geothermal plant has begun delivering, its builder says, with Google as its customer.

The energy analyst Michael Liebreich watched a whole industry wake up.

[CLIP C1: Michael Liebreich, OwZ2iNh133A, 00:00–02:04 oder ab 19:30 (Zeitmarke ungeprüft), "This year will go down in history as the year the energy sector woke up to AI."]

But awake is not a direction. On the broad savings A.I. could bring, the International Energy Agency sees "no momentum."

So the scale swings back. But not level. Today, the first pan is still heavier.

If both weights are real, what decides which way it tips by twenty fifty? [MID-ROLL]

### Akt 3 · Die Wende: Amazonas, Leitgedanke, Abo 1 · 3:15–4:18

The answer comes from a rainforest.

The latest count from Brazil's space research institute shows the smallest loss of Amazon forest ever recorded. About a quarter of what it was five years before.

[pause]

What changed? Not the technology. The same satellites had watched the forest fall for years. Seeing it saved nothing. A decision did: a government chose to act on what the satellites saw.

That's what both camps miss. They argue about which side the machine is on. A machine isn't on a side. It speeds up whatever we point it at. Point A.I. at more gas, and we get there sooner. Point it at a living planet, and we get there sooner, too.

A.I. won't decide what happens to the Earth. It will decide how fast.

[pause]

This channel exists for one reason: so that superintelligence goes well for everybody, and for the planet we share. Want that too? Then subscribe.

### Akt 4 · Die Regel und zwei Wege · 4:18–5:48

So the direction has to be set first, before the speed arrives. Not with a blanket freeze: that only shifts the building elsewhere, the energy agency warns. With one rule any city, state or country can write.

A new data center gets its grid connection only if it brings new clean power of its own, for the very hours its machines run. Where water is scarce, no cooling by evaporation. And its waste heat warms the town. That's the building from twenty fifty.

In return, whoever brings clean power moves to the front of the line.

Ireland already requires new data centers to cover at least eighty percent of their demand with new Irish renewables. No country demands the hourly match yet.

And for everything else that burns, the same idea, one size larger: a cap on carbon. Europe's has roughly halved the emissions it covers.

A limit says how much, not how. Here, honest people disagree.

The fast, cheap way is sun, wind and batteries, plus data centers that ease off at peak hours. But it needs power lines and land, some of it near you.

Others want power that doesn't depend on the weather: nuclear plants and geothermal heat. Steady, but costly and late.

So if the rule is this clear, why isn't it happening? [MID-ROLL]

### Akt 5 · Der Preis und die Gegenstimme · 5:48–7:13

Because right now, limits are being loosened. Even the European Commission wants its carbon cap to reach zero later than planned.

Nobody in those rooms is a villain. Every limit costs speed, and no country wants to lose the race with China. Alex Epstein, the author of Fossil Future, makes that case.

[ZITATKARTE: Alex Epstein, Autor von „Fossil Future“, Substack 16.7.2026 (Roundtable House Oversight Committee, 14.7.2026): "… energy is existential for AI." · "There are AI policies that can actually allow data centers to make electricity cheaper, not more expensive."]

"Energy is existential for A.I.," he says. The right policies, he argues, can let data centers make electricity "cheaper, not more expensive." Some in tech go further: the climate goals are lost anyway, so bet on A.I. instead of limits.

Cheaper and faster may both come true. Neither one is a direction. And a limit works whether the bet pays off or not.

Take an economist known for doubting climate alarm, Richard Tol. A recent study he co-wrote, not yet peer-reviewed, finds: "A.I. development is net polluting." It calls climate policy "complementary to A.I. development." A partner, not a brake.

Yes, the rule costs. Data centers get more expensive, so everyone who uses A.I. pays a share.

But we already pay for the other direction: governments spend seven hundred twenty-five billion dollars a year making fossil fuels cheaper. Of every dollar, eight cents reach the poorest fifth.

And some people aren't waiting for governments.

### Akt 6 · Punjab: Fülle von unten und ihre Grenze · 7:13–7:52

Punjab, Pakistan. Karamat Ali grows rice near Muridke. To power the pump at his well, he sold a dozen cows and buffaloes, and bought solar panels.

Around four hundred thousand well pumps there now run on sunlight. That is abundance, built from below. But sunlight sends no bill, so farmers pump more often. Under Punjab, the groundwater is sinking. Researchers there now steer water back into the ground.

Abundant energy is not abundant nature. The living world needs limits of its own.

And after all we've taken from it, can it still come back? [MID-ROLL]

### Akt 7 · Erholung, Etappen, was es von dir verlangt · 7:52–9:13

Ask the green sea turtle. It was listed as endangered. Today it's listed as "least concern."

No machine did that. People guarded the nesting beaches. Fishing crews changed their nets.

[pause]

That quiet building takes the same thing: decisions, with dates on them.

Twenty twenty-seven, the next twelve months. Europe starts grading data centers from A to G, like refrigerators. And in the good version, the first cities write the rule: no clean power, no connection.

Twenty thirty. Every new data center brings its own clean power.

Twenty thirty-five. The world's emissions have nearly halved.

Twenty forty. More than two thirds are gone.

We're not on track. Today's policies lead toward almost three degrees of warming. Getting on track asks something of you.

Say yes to the power line and the wind turbine you'd rather not see. When a data center comes to your town, ask two questions: where does its power come from, hour by hour? And how does it cool? That protects your bill, your air and your river.

It doesn't ask for guilt. Your own chatbot question is not the problem, says the data scientist Hannah Ritchie.

[CLIP C2: Hannah Ritchie, GkAtcFOudDE, 01:56, "WORTLAUT UNGEPRÜFT (Faktenzettel: Einzelnutzung klein, Problem ist das lokale Netz)"]

Put the pressure where the permits are signed.

### Schluss · Die Erde 2050, Ernte, Abo 2, Kurs · 9:13–10:19

Twenty fifty. You step outside again. Clean air. A full river. In the Amazon, the old scars have turned green. Under Punjab, the groundwater is coming back. And the buildings that answer a whole planet's questions run on sun, on wind, on the heat of the Earth itself. People want one in their town.

Now you know what that long, quiet building stands on. A question, asked at a town meeting. A rule, written before the machines arrived. A power line somebody said yes to.

A.I. won't decide what happens to the Earth. It will decide how fast. The direction is ours. Set it first.

This channel exists so that superintelligence goes well for everybody, on a living Earth. Want that too? Then subscribe.

Want to learn how films like this are made? I will share my knowledge soon. The waitlist is in the pinned comment.

And on a beach somebody guarded, a green turtle comes ashore to nest.
