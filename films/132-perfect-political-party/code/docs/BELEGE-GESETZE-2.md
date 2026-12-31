# Faktencheck: Die Belege hinter den 25 Gesetzen, Film #132

30.12.2026. Geprüft sind die Antworten „Runde 2 neu“ in [claude.md](gespraeche-2/claude.md), [astra.md](gespraeche-2/astra.md) und [gemini.md](gespraeche-2/gemini.md), dazu die geänderten Fassungen aus Teil (b) von „Runde 3 neu“. Die Zahlen zu den Problemen selbst stehen in [BELEGE-PROBLEME-2.md](BELEGE-PROBLEME-2.md).

## Kurz gesagt

- **87 Aussagen geprüft:** 77 in Abschnitt 1 und 10 Kostenzahlen in Abschnitt 3. stimmt: 56, ungenau: 19, falsch: 6, nicht prüfbar: 6.
- **Keine Quelle ist erfunden.** Alle Studien gibt es, ich konnte sie öffnen oder im Suchindex finden. Die Fehler entstehen beim Lesen und Weglassen.
- **Fertige Sätze für den Stimmzettel** stehen in Abschnitt 2.

**Falsch, so nicht drucken:**

1. **Gemini 4**, “upgraded over 50,000 houses”: Das Programm hat rund **8.700** Häuser bezahlt (Nr. 57).
2. **Gemini 1**, Schweden “without abrupt cuts”: Die Bremse hat die Renten **gekürzt**, um rund 7 % in zwei Jahren (Nr. 45).
3. **Gemini 5**, “about $9 per megawatt-hour”: Das gilt je zusätzliche Gigawattstunde Wind. Die Leitungen selbst brachten rund **1 Dollar** (Nr. 62).
4. **Claude 5**, “A version for everyone is untested”: Kanada hat eine breitere Fassung mit Los getestet. Sie half kaum (Nr. 12).
5. **Claude 3**, “Using transport money as pressure is untested”: Beim Trinkalter hat genau das gewirkt. Neu ist es nur beim Wohnungsbau (Nr. 9).
6. **Claude 9**, “roughly $140 billion” im Jahr: Amtlich sind es rund **$189 Milliarden** (K3).

**Zahl richtig, Bild schief:**

- **Gemini 6:** Die Schweiz mit 9,3 % Jugendarbeitslosigkeit klingt gut. Die USA hatten zur selben Zeit 10,5 %, ganz ohne dieses System (Nr. 71).
- **Claude 2:** Der Rückgang der Todesfälle in Massachusetts kann laut einer Nachrechnung Zufall sein. Es gibt einen besseren Beleg (Nr. 6).
- **Claude 7:** Neben die 5 bis 21 % gehören die 4 bis 15 %, auf die die Autoren selbst nach unten korrigieren (Nr. 18).
- **Claude 11:** Die 12 Dollar stimmen für die Studie. Das Haushaltsamt rechnet mit höchstens 6,40 (Nr. 28).
- **Claude 9:** Zwei Drittel der Lücke schließt das nur, wenn die Abgabe keine höhere Rente bringt. Dieser Satz fehlt in der neuen Fassung (Nr. 23).
- **Claude 6:** Die Wahlbeteiligung in Neuseeland fiel vor allem wegen älterer Trends (Nr. 16).
- **Astra 6:** Überholt. Der neuere Bericht findet kleine, aber sichere Gewinne. Geminis “test gains vanished” in Runde 3 ist falsch (Nr. 40).
- **Gemini 1:** Statt 28 % weniger Rente besser “by roughly a quarter” (Nr. 44).
- **Gemini 3:** Gleiche Preise gibt es bei Medicare zum Teil schon. Die erste Fassung sparte kaum etwas, weil sie voller Ausnahmen war (Nr. 54 und 55).
- **Gemini 5:** Die Leitungen in Texas hat Texas selbst beschlossen, nicht der Bund. Für Genehmigungen durch den Bund beweisen sie nichts (Nr. 67).

**Nicht prüfbar, weglassen:** Gemini 2 mit 127.000 Genehmigungen und 18 % mehr Wohnungen (Nr. 50).

**Zwei neue Bundesgesetze, die keine der drei KIs erwähnt:**

- **3. Dezember 2026, trifft Gemini 5:** Rechenzentren müssen ihre Netzkosten schon selbst tragen, und der Bund darf große Leitungen schon genehmigen. **Zwei der drei Teile dieses Gesetzes gibt es also bereits.** Neu wäre nur die Pflicht, eigenen Strom mitzubringen (Nr. 66 und 67). Vor der Abstimmung den Gesetzestext anpassen.
- **Juli 2026, trifft alle drei Wohngesetze:** Städte, die zu wenig bauen, verlieren ab 2029 ein Zehntel eines Fördertopfs (Nr. 9).

**Urteile:** **stimmt**, **ungenau** (Zahl richtig oder fast richtig, aber etwas Wichtiges fehlt oder ist schief), **falsch**, **nicht prüfbar** (auch wenn die KI gar keinen Beleg nennt).

**Gesperrte Seiten:** cbo.gov, ssa.gov, dol.gov, oecd.org, transportation.gov und einige Fachverlage lassen automatische Abfragen nicht zu. Diese Zahlen kommen aus dem Suchindex dieser Seiten und sind, wo es ging, bei einer zweiten Stelle gegengeprüft, meist bei der CRFB (Committee for a Responsible Federal Budget). Wer eine davon im Film spricht, sollte die Seite einmal im Browser öffnen.

**Schreibweise:** Zahlen mit Dollarzeichen und in englischen Zitaten sind englisch geschrieben ($1,890), alle anderen deutsch (1.890).

## 1. Die Aussagen, einzeln geprüft

### Claude: The Proof Party

#### Gesetz 1: Cap hospital prices

| Nr. | Aussage | Urteil | So ist es richtig, was fehlt | Quelle | Wortlaut der Quelle |
|---|---|---|---|---|---|
| 1 | Private insurers pay over 2.5 times Medicare prices | **ungenau** | Der Satz steht so in der Quelle, und RAND kommt für 2022 auf 254 %. Das Haushaltsamt kommt im November 2026 aber auf deutlich weniger: 182 % stationär, 240 % ambulant. Sicher ist: „about two to two and a half times“. | [Milbank](https://www.milbank.org/publications/how-payment-caps-can-reduce-hospital-prices-and-spending-lessons-from-the-oregon-state-employee-plan/), [RAND](https://www.eurekalert.org/news-releases/1044072), [CBO, Nov. 2026](https://www.cbo.gov/system/files/2026-11/62882-Price-Caps.pdf) | “Commercial prices are more than-two-and-a-half times higher than what Medicare pays” / CBO: “commercial prices were, on average, 240 percent … for hospital outpatient services and 182 percent of Medicare FFS’s prices for inpatient services” |
| 2 | Oregon capped prices for state workers and saved $107.5 million in 27 months | **stimmt** | Vergleich mit ähnlichen Kliniken und Versicherten, kein Zufallsversuch. Das sind 4 % der Ausgaben dieses Versicherungsplans. Der Deckel gilt nur für 24 von 62 Kliniken, kleine und ländliche sind ausgenommen. Gespart wurde vor allem ambulant, stationär war der Rückgang über die ganze Zeit nicht sicher nachweisbar. | [Brown University](https://sph.brown.edu/news/2025-12-02/hospital-price-caps), [Health Affairs 2024](https://pubmed.ncbi.nlm.nih.gov/38437600/) | “We estimated $107.5 million (or 4 percent of total plan spending) in savings to the state during the first twenty-seven months of the policy.” |
| 3 | Every hospital stayed in the network | **stimmt** | Gemeint sind die Kliniken in Oregon. | [Brown University](https://sph.brown.edu/news/2025-12-02/hospital-price-caps) | “all hospitals there remained in-network” |
| 4 | A cap for all private insurance is untested | **stimmt** | Ergebnisse gibt es noch nirgends. **Es fehlt:** Einige Staaten haben breitere Deckel schon beschlossen. Vermont soll bis 2027 einen haben, Delaware ab 2029 (Gesetz vom Juli 2026), und in Indiana sind die fünf größten Klinikketten ab 2029 gebunden. Also nicht sagen, es habe noch niemand beschlossen. | [Commonwealth Fund, 2026](https://www.commonwealthfund.org/blog/2026/affordability-concerns-are-driving-states-curb-hospital-prices), [Spotlight Delaware, Juli 2026](https://spotlightdelaware.org/2026/07/20/gov-meyer-signs-healthcare-bills-expanding-free-primary-care/) | “a cap on commercial hospital prices by 2027” / “those price caps will not go into effect until 2029” |

#### Gesetz 2: Insure everyone automatically

| Nr. | Aussage | Urteil | So ist es richtig, was fehlt | Quelle | Wortlaut der Quelle |
|---|---|---|---|---|---|
| 5 | 26.7 million people under 65 were uninsured in 2024 | **stimmt** | Neueste Zahl der KFF vom Juni 2026. Vorsicht: Das Zensusamt meldete im September 2026 auch 26,7 Millionen, meint aber alle Altersgruppen und das ganze Jahr 2025. Das sind zwei verschiedene Messungen. | [KFF](https://www.kff.org/uninsured/key-facts-about-the-uninsured-population/), [Zensusamt](https://www.census.gov/library/publications/2026/demo/p60-291.html) | “increased by more than 1.3 million to 26.7 million in 2024” / Zensusamt: “In 2025, 26.7 million people (7.9 percent) were uninsured for the entire year” |
| 6 | After Massachusetts covered nearly everyone, deaths among adults 20–64 fell 2.9% compared with similar counties. It was not a randomized trial | **ungenau** | Zahl und Einschränkung stimmen. **Es fehlt:** Eine Nachrechnung von 2016 findet, dass der Rückgang auch Zufall sein kann (nur als Kurzfassung gesehen). **Besserer Beleg:** Es gibt einen echten US-Zufallsversuch. Die Steuerbehörde schrieb 3,9 Millionen ausgeloste Steuerzahler an, die ohne Versicherung waren. Danach versicherten sich mehr, und im mittleren Alter starben weniger. | [Annals of Internal Medicine 2014](https://doi.org/10.7326/M13-2275), [Kaestner 2016](https://doi.org/10.1080/2330443X.2015.1102667), [NBER 26533](https://www.nber.org/papers/w26533) | “−2.9%; P = 0.003 … Nonrandomized design subject to unmeasured confounders” / Kaestner, im Titel: “No According to Randomization Inference” / NBER: “the first experimental evidence that health insurance reduces mortality” |

#### Gesetz 3: Legalize more homes

| Nr. | Aussage | Urteil | So ist es richtig, was fehlt | Quelle | Wortlaut der Quelle |
|---|---|---|---|---|---|
| 7 | Auckland allowed denser building on about three-quarters of its residential land | **stimmt** | Reform von 2016. | [Economic Inquiry 2026](https://doi.org/10.1111/ecin.70075) (Seite gesperrt, Kurzfassung über Crossref) | siehe Nr. 8 |
| 8 | Eight years later, rents were an estimated 23% lower than without the reform | **stimmt** | Es ist eine Modellrechnung: Auckland gegen ein errechnetes Auckland ohne Reform. Die Mieten sind nicht gegenüber früher gefallen. Eine Stadt, ein Land. **Umstritten:** Zwei Ökonomen bestritten 2023, dass die Reform überhaupt mehr Bau auslöste. Das Institut Motu widersprach ihnen 2024 (beides nur über den Suchindex gesehen). | [Economic Inquiry 2026](https://doi.org/10.1111/ecin.70075), [Murray und Helm 2023](https://apo.org.au/node/329356) | “Eight years after the reform, the synthetic control under our preferred empirical specification implies that rents decreased by 23% due to the reform.” |
| 9 | Using transport money as pressure is untested | **falsch** als allgemeiner Satz | Geld als Druckmittel gibt es längst. (1) Seit 1984 verlieren Staaten Straßengeld, wenn sie Alkohol unter 21 erlauben. Bis 1995 hatten alle mitgemacht. (2) 2022 gab das Verkehrsministerium Orten mit lockeren Bauregeln Extrapunkte bei Zuschüssen. (3) Ein Gesetz vom Juli 2026 kürzt Städten, die zu wenig bauen, ab 2029 einen anderen Topf um ein Zehntel. Richtig ist nur: **Ob weniger Verkehrsgeld Städte zum Bauen bringt, hat noch niemand gemessen** (ich habe jedenfalls nichts gefunden). Dazu kommt: Das Straßengeld des Bundes geht nach festen Formeln zuerst an die **Staaten**. Ein Abzug nur bei den Städten trifft also nur einen Teil davon. | [23 U.S.C. 158](https://www.law.cornell.edu/uscode/text/23/158), [23 U.S.C. 104](https://www.law.cornell.edu/uscode/text/23/104), [Wikipedia zum Trinkalter](https://en.wikipedia.org/wiki/National_Minimum_Drinking_Age_Act), [Weißes Haus 2022](https://bidenwhitehouse.archives.gov/briefing-room/statements-releases/2022/05/16/president-biden-announces-new-actions-to-ease-the-burden-of-housing-costs/), [Alaska Journal, Aug. 2026](https://www.adn.com/alaska-journal/news/2026/08/06/landmark-federal-housing-law-tries-new-ways-to-boost-local-housing/) | (1) “withhold 10 per centum” (seit 2012 “8 percent”) / (3) “recipients below the median generally will face a 10% reduction … These funding conditions don’t factor in until fiscal year 2029” |

#### Gesetz 4: Test powerful AI before release

| Nr. | Aussage | Urteil | So ist es richtig, was fehlt | Quelle | Wortlaut der Quelle |
|---|---|---|---|---|---|
| 10 | Evidence: none yet. I know of no country with a measured safety gain from such a rule | **stimmt** | Ich habe auch keinen gefunden. **Es fehlt:** Getestet wird vor dem Start schon heute, aber freiwillig. Ein Labor der US-Regierung (CAISI) prüft Modelle großer Firmen. Seit Juni 2026 sollen Firmen der Regierung neue Modelle bis zu 30 Tage vorher zeigen können. Eine Pflicht schließt dieselbe Anordnung aus. Im Dezember 2026 haben Abgeordnete beider Parteien den Entwurf für eine Pflicht vorgelegt (SAFE AI Act), beschlossen ist nichts. China verlangt für öffentliche Chatbots vorab eine Prüfung, dort geht es aber um Inhalte. | [Weißes Haus, 2.6.2026](https://www.whitehouse.gov/presidential-actions/2026/06/promoting-advanced-artificial-intelligence-innovation-and-security/), [CSO Online, Mai 2026](https://www.csoonline.com/article/4168135/us-government-agency-to-safety-test-frontier-ai-models-before-release-2.html), [Covington zum Entwurf, 29.12.2026](https://www.insideglobaltech.com/2026/12/29/bipartisan-house-lawmakers-release-discussion-draft-of-the-safe-ai-act/), [Chambers zu China](https://chambers.com/legal-trends/the-legal-requirements-of-generative-ai-in-china) | “Nothing in this section shall be construed to authorize the creation of a mandatory governmental licensing, preclearance, or permitting requirement” |

#### Gesetz 5: Insure wages

| Nr. | Aussage | Urteil | So ist es richtig, was fehlt | Quelle | Wortlaut der Quelle |
|---|---|---|---|---|---|
| 11 | A US program for older workers hurt by trade got people back to work sooner, raised long-run earnings and paid for itself | **stimmt** | Vergleich von Menschen knapp unter und über 50, kein Zufallsversuch. Der Vorsprung bei der Arbeit war nach etwa vier Jahren wieder weg, der höhere Verdienst über vier Jahre blieb (rund 18.000 Dollar mehr). **Es fehlt:** Das Programm ist 2022 ausgelaufen und nimmt seitdem niemanden mehr neu auf. | [NBER 32464](https://www.nber.org/papers/w32464), [Mitteilung eines US-Senators](https://www.fetterman.senate.gov/fetterman-colleagues-push-to-revive-successful-program-and-defend-american-workers-from-unfair-trade-policies/), [New York Fed](https://libertystreeteconomics.newyorkfed.org/2024/07/wage-insurance-a-potential-policy-for-displaced-workers) | “Wage insurance eligibility increases short-run employment probabilities and leads to higher long-run cumulative earnings … The program is self-financing even under conservative assumptions.” |
| 12 | A version for everyone is untested | **falsch** (richtig nur für die USA) | Kanada hat 1995/96 eine Fassung mit Los getestet, nicht nur bei Älteren: 8.144 Entlassene in fünf Städten, alle mindestens drei Jahre im Betrieb. Ersetzt wurden 75 % des Verlusts, bis zu zwei Jahre. Ergebnis: etwas mehr Vollzeitarbeit (plus 4,4 Punkte), aber nach 15 Monaten 4,6 % **weniger** Verdienst, und der Staat zahlte drauf. Richtig wäre: **„Untested in the US. A Canadian test of a broader version found only small effects.“** | [SRDC](https://www.srdc.org/uploads/Displaced_workers_HRSDC_Mar10.pdf) | “average earnings for program participants were 4.6 percent lower than those of the control group” / “the impact was rather small” |

#### Gesetz 6: Make House elections fairer

| Nr. | Aussage | Urteil | So ist es richtig, was fehlt | Quelle | Wortlaut der Quelle |
|---|---|---|---|---|---|
| 13 | Congress can do this by changing a 1967 law | **stimmt** | | [2 U.S.C. 2c](https://www.law.cornell.edu/uscode/text/2/2c) | “no district to elect more than one Representative” (Pub. L. 90–196, Dec. 14, 1967) |
| 14 | New Zealand 1993, old system: 35% of votes won 50 of 99 seats | **stimmt** | Genau 35,05 %. Amtliche Seite nicht lesbar, Zahl aus Wikipedia. | [Wikipedia](https://en.wikipedia.org/wiki/1993_New_Zealand_general_election) | Tabelle: National 35.05 %, 50 von 99 |
| 15 | 1996, first proportional election: 34% won 44 of 120 | **stimmt** | Genau 33,87 %. **Es fehlt:** Neuseeland wählt mit einem anderen System (Parteilisten plus Wahlkreise). Viel näher am Gesetz ist **Portland in Oregon**: Dort wählen seit 2024 vier Bezirke je drei Stadträte, und wer über 25 % der Stimmen kommt, ist gewählt. Für den US-Kongress gibt es nur Computerrechnungen. | [Wikipedia](https://en.wikipedia.org/wiki/1996_New_Zealand_general_election), [Stadt Portland](https://www.portland.gov/transition/news/2024/9/13/electing-12-new-city-councilors-overview-multi-winner-ranked-choice), [Garg u. a.](https://arxiv.org/abs/2107.07083) | Portland: “Any candidate receiving more than 25% of the votes will be elected to the city council” / Garg: “proportional outcomes in every state up to rounding” |
| 16 | But turnout later fell | **ungenau** | Sie fiel, aber laut derselben Studie liegt das überwiegend an älteren Trends, nicht an der Reform. | [Vowles, BJPS 2010](https://ideas.repec.org/a/cup/bjposi/v40y2010i04p875-895_99.html) | “Yet turnout has declined. Most of this turns out to be an effect of lag effects generated by longer-term trends of declining competition, and generational experiences.” |
| 17 | I found no proof of lasting trust | **stimmt** | Gefunden habe ich nur Hinweise auf eine bessere Stimmung kurz nach der Reform, keinen Beleg für dauerhaftes Vertrauen. | Suche | |

#### Gesetz 7: Charge polluters, pay people (neue Fassung aus Runde 3)

| Nr. | Aussage | Urteil | So ist es richtig, was fehlt | Quelle | Wortlaut der Quelle |
|---|---|---|---|---|---|
| 18 | Across carbon-pricing systems worldwide, significant cuts in emissions ranged from 5% to 21% | **ungenau** | Es sind 21 Systeme, bei 17 davon war ein Rückgang sicher messbar. Die Autoren korrigieren selbst nach unten, weil Studien ohne Ergebnis seltener veröffentlicht werden: 4 bis 15 %. Diese Zahl gehört dazu. | [Nature Communications 2024](https://doi.org/10.1038/s41467-024-48512-w) | “Statistically significant emissions reductions range between –5% to –21% across the schemes (–4% to –15% after correcting for publication bias)” |
| 19 | About $280 each per year (my estimate) | **stimmt** als eigene Schätzung | 96 bis 98 Milliarden Dollar geteilt durch 341,8 Millionen Einwohner (Juli 2025) sind 281 bis 287 Dollar. | [CBO 63008](https://www.cbo.gov/budget-options/63008), [Zensusamt über Washington Times](https://m.washingtontimes.com/news/2026/jan/27/us-population-growth-lags-amid-historic-decline-immigration/) | im Suchindex: 341.8 million |

#### Gesetz 8: Tutor every child who falls behind (neue Fassung aus Runde 3)

| Nr. | Aussage | Urteil | So ist es richtig, was fehlt | Quelle | Wortlaut der Quelle |
|---|---|---|---|---|---|
| 20 | Across 263 trials, tutoring raised test scores | **stimmt** | Alles Zufallsversuche. Claudes Link führt zu einer älteren Fassung mit anderer Zahl (282/265), richtig ist die Zeitschrift vom Juni 2026. | [Review of Educational Research 2026](https://doi.org/10.3102/00346543261446660) | “263 randomized controlled trials” |
| 21 | The gains in large programs were only about half as big | **stimmt** | 0,16 bis 0,22 statt 0,40 Standardabweichungen. **Es fehlt:** England hat es 2022/23 landesweit versucht. Grundschulkinder gewannen rund einen Monat Lernzeit oder weniger. Das war kein Zufallsversuch, und die Forscher halten den wahren Effekt für größer. | wie Nr. 20, [Britische Regierung 2024](https://assets.publishing.service.gov.uk/media/66f2e30d7da73f17177640e8/National_Tutoring_Programme_year_3_impact_evaluation_-_Sep_24.pdf) | “.16 to .22 standard deviations, relative to .40 standard deviations in our full sample” / England: “the effect sizes were small and equated to one months’ additional progress or less” |

#### Gesetz 9: Rescue Social Security (neue Fassung aus Runde 3)

| Nr. | Aussage | Urteil | So ist es richtig, was fehlt | Quelle | Wortlaut der Quelle |
|---|---|---|---|---|---|
| 22 | This year’s limit of $184,500 (nur in der ersten Fassung) | **ungenau**, bald überholt | Das gilt nur für 2026. Der Film kommt am 6. Januar 2027, dann sind es **$192,300**. | [IRS Topic 751](https://www.irs.gov/taxtopics/tc751) | “For earnings in 2027, this base limit is $192,300.” |
| 23 | This would close roughly two-thirds of the long-term gap. A projection, not a measured result | **stimmt**, mit Bedingung | CRFB kommt auf 65 % der Lücke über 75 Jahre. Das gilt nur, wenn die Betroffenen dafür **keine höhere Rente** bekommen, sonst sind es 46 %. In Claudes erster Fassung stand das (“It earns no extra pension”), in der neuen fehlt der Satz. Er gehört auf den Zettel. | [CRFB, Dez. 2026](https://www.crfb.org/budget-offsets-bank), [NewsNation](https://www.newsnationnow.com/business/your-money/tax-cap-save-social-security/amp/) | CRFB: 65 % / “and Provide Benefits on Taxed Earnings”: 46 % |
| 24 | Whenever reserves fall below one year of payouts, the largest pensions stop rising (neu in Runde 3) | **nicht prüfbar**, kein Beleg genannt | Einen Versuch damit habe ich nicht gefunden. Nach heutigem Recht wäre die Schwelle Anfang 2029 erreicht. Gemini benutzt in seinem Gesetz 1 dieselbe Schwelle. | [Social Security, Bericht 2026](https://www.ssa.gov/OACT/TR/2026/IV_B_LRest.html) (über den Suchindex) | “projected to fall below 100 percent by the beginning of 2029” |
| 25 | Medicare’s tax already has no wage limit | **stimmt** | | [IRS Topic 751](https://www.irs.gov/taxtopics/tc751) | “There’s no wage base limit for Medicare tax.” |

#### Gesetz 10: Tax untaxed gains at death

| Nr. | Aussage | Urteil | So ist es richtig, was fehlt | Quelle | Wortlaut der Quelle |
|---|---|---|---|---|---|
| 26 | Canada already does this | **stimmt** | Auch dort sind Ehepartner ausgenommen, und das eigene Wohnhaus ist in der Regel frei. **Es fehlt:** Die USA haben schon eine Erbschaftsteuer, aber erst ab 15 Millionen Dollar (2027: 15,48 Millionen). Das Gesetz käme dazu. | [Canada Revenue Agency](https://www.canada.ca/en/revenue-agency/services/tax/individuals/life-events/doing-taxes-someone-died/prepare-returns/report-income/capital-gains.html), [IRS](https://www.irs.gov/businesses/small-businesses-self-employed/whats-new-estate-and-gift-tax) | “they are considered to have sold all their property just prior to death” |
| 27 | I found no measured effect on inequality | **stimmt** | Auch ich habe keine Messung gefunden. | Suche | |

#### Gesetz 11: Check the biggest tax returns

| Nr. | Aussage | Urteil | So ist es richtig, was fehlt | Quelle | Wortlaut der Quelle |
|---|---|---|---|---|---|
| 28 | Each extra $1 spent on such audits brings in over $12 | **ungenau** | Zahl richtig (oberste 10 %, Daten 2010 bis 2014). Der größte Teil davon ist geschätzt aus dem späteren Verhalten der Geprüften. **Es fehlt:** Amtliche Schätzungen liegen viel niedriger. Das Haushaltsamt CBO rechnet mit 6,40 Dollar für die ersten zusätzlichen Dollar, danach fällt der Wert schnell. Im Januar 2026 hat es seine Erwartung noch einmal gesenkt, weil neue Prüfer nur langsam eingestellt und ausgebildet werden. | [QJE 2025](https://doi.org/10.1093/qje/qjae037), [CBO 60037](https://www.cbo.gov/publication/60037), [CBO 62053](https://www.cbo.gov/publication/62053) (CBO über den Suchindex) | “an additional $1 spent auditing taxpayers above the 90th income percentile yields more than $12 in revenue” / CBO: “in part because of delays by the IRS in hiring and training new auditors” |
| 29 | Mostly because people pay more honestly afterward | **stimmt** | | wie Nr. 28 | “individual deterrence effect produces at least three times more revenue than the initial audit” |

### Astra: The Open Ledger Party

#### Gesetz 1: The Public Money Act

| Nr. | Aussage | Urteil | So ist es richtig, was fehlt | Quelle | Wortlaut der Quelle |
|---|---|---|---|---|---|
| 30 | Brazil randomly audited municipalities receiving federal money. Previously audited ones later committed 8% fewer corrupt acts | **stimmt** | Ein echter Zufallsversuch: Die Städte wurden ausgelost. **Es fehlt:** Geprüft wurden dort Rathäuser, hier sollen es Empfänger von Bundesgeld sein. Und die Wirkung kam laut Studie vor allem aus der Angst vor Strafen. Das Gesetz sieht keine vor. | [NBER 22443](https://www.nber.org/papers/w22443), [JPE 2018](https://doi.org/10.1086/699209) | “being audited in the past reduces future corruption by 8 percent, while also increasing the likelihood of experiencing a subsequent legal action by 20 percent” |

#### Gesetz 2: The Neighborhood Health Act

| Nr. | Aussage | Urteil | So ist es richtig, was fehlt | Quelle | Wortlaut der Quelle |
|---|---|---|---|---|---|
| 31 | Los Angeles barbershops: after six months about 64% reached their blood-pressure target, against 12% | **stimmt** | Zufallsversuch, 319 schwarze Männer, 52 Friseurläden. Die Wirkung hielt auch nach zwölf Monaten (68 gegen 11 %). Gemessen wurde der Blutdruck, nicht die Zahl der Schlaganfälle. Die Vergleichsgruppe bekam im Laden nur Rat und den Hinweis, zum Arzt zu gehen. Eine Wiederholung mit Los habe ich nicht gefunden, nur einen kleinen Vorversuch in Nashville ohne Vergleichsgruppe. | [NEJM 2018](https://pubmed.ncbi.nlm.nih.gov/29527973/), [Circulation 2019](https://pubmed.ncbi.nlm.nih.gov/30592662/) | “less than 130/80 mm Hg was achieved among 63.6% … versus 11.7%” / nach einem Jahr: “68.0% of the intervention group versus 11.0% of the control group” |

#### Gesetz 3: The Family Housing Act (neue Fassung aus Runde 3)

| Nr. | Aussage | Urteil | So ist es richtig, was fehlt | Quelle | Wortlaut der Quelle |
|---|---|---|---|---|---|
| 32 | Randomized US study: 17% of families offered permanent housing help later experienced homelessness or severe instability, against 38% with ordinary help | **stimmt** | Gemessen drei Jahre später. Gezählt wurde: im letzten halben Jahr obdachlos oder bei anderen untergekommen, oder im letzten Jahr im Heim. **Es fehlt:** Alle Familien waren schon im Obdachlosenheim, das Gesetz hilft auch Familien, denen nur eine Räumung droht. Die Hilfe kostete rund 9 % mehr, und etwas weniger Eltern arbeiteten. | [HUD, Family Options Study](https://www.huduser.gov/portal/sites/default/files/pdf/family-options-study-full-report.pdf), Tabelle 3-5 | “At least 1 night homeless or doubled up (past 6 mo.) or in shelter in past 12 months”: 17.0 gegen 38.1, Unterschied –21.1*** |
| 33 | Give cities extra points for federal transport grants if they allow three homes per lot (neu in Runde 3) | **nicht prüfbar**, kein Beleg genannt, und nicht neu | Extrapunkte für lockere Bauregeln gab es schon: 2022 bei Zuschüssen des Verkehrsministeriums von fast 6 Milliarden Dollar. Kritiker sahen keinen Einfluss auf die Vergabe, eine Messung der Wirkung habe ich nicht gefunden. | [Weißes Haus 2022](https://bidenwhitehouse.archives.gov/briefing-room/statements-releases/2022/05/16/president-biden-announces-new-actions-to-ease-the-burden-of-housing-costs/), [Reason, Aug. 2022](https://reason.com/2022/08/23/joe-bidens-use-of-transportation-dollars-to-incentivize-zoning-reform-is-a-big-flop/) | “reward jurisdictions that have put in place land-use policies to promote density … with higher scores in the grant process” / “I didn't see any evidence that localities' zoning policies … were determining where these grants were going” |

#### Gesetz 4: The Carbon and Household Dividend Act (neue Fassung aus Runde 3)

| Nr. | Aussage | Urteil | So ist es richtig, was fehlt | Quelle | Wortlaut der Quelle |
|---|---|---|---|---|---|
| 34 | Sweden: transport emissions fell almost 11% relative to comparable countries, most of it due to the carbon tax | **stimmt** | Vergleich mit einem errechneten Schweden ohne Steuer. **Es fehlt:** Schwedens Steuer war viel höher. Sie begann 1991 bei rund 28 Dollar je Tonne und lag 2004 schon bei rund 95. Das Gesetz beginnt bei 25 Dollar und steigt nur um 5 % im Jahr über die Inflation. | [AEJ: Economic Policy 2019](https://www.aeaweb.org/articles?id=10.1257/pol.20170144), [Regierung Schwedens](https://www.regeringen.se/contentassets/18ed243e60ca4b7fa05b36804ec64beb/lessons-learned-from-25-years-of-carbon-taxation-in-sweden.pdf), [Tax Foundation](https://taxfoundation.org/research/all/eu/sweden-carbon-tax-revenue-greenhouse-gas-emissions/) | “declined almost 11 percent, with the largest share due to the carbon tax alone, relative to a synthetic control unit” / “from around SEK 300 ($32) in 2000 to around SEK 900 ($95) in 2004” |
| 35 | Revenue about $98 billion a year (CBO) | **stimmt** | 980,6 Milliarden in zehn Jahren (2027 bis 2036). Vorhersage. | [CBO 63008](https://www.cbo.gov/budget-options/63008) | im Suchindex: 980.6 billion, 2027–2036 |

#### Gesetz 5: The Equal Contribution Act

| Nr. | Aussage | Urteil | So ist es richtig, was fehlt | Quelle | Wortlaut der Quelle |
|---|---|---|---|---|---|
| 36 | CBO: the retirement fund would last until 2038 instead of 2032, without cutting benefits. A projection, not an observed result | **stimmt** | Sechs Jahre Aufschub, danach fehlt wieder Geld. Astra sagt das offen. | [CBO 62996](https://www.cbo.gov/budget-options/62996) | im Suchindex: Fonds leer 2038, sechs Jahre später als nach geltendem Recht |
| 37 | About $189 billion a year | **stimmt** | 1.893 Milliarden in zehn Jahren, ohne höhere Renten für die Betroffenen. | [CBO 62996](https://www.cbo.gov/budget-options/62996), [CRFB](https://www.crfb.org/budget-offsets-bank) | CRFB: 1.890 Milliarden |
| 38 | The United States has not tried this exact reform | **stimmt** | Bei der Medicare-Steuer gibt es keine Obergrenze, siehe Nr. 25. | [IRS Topic 751](https://www.irs.gov/taxtopics/tc751) | “There’s no wage base limit for Medicare tax.” |

#### Gesetz 6: The Mathematics Recovery Act

| Nr. | Aussage | Urteil | So ist es richtig, was fehlt | Quelle | Wortlaut der Quelle |
|---|---|---|---|---|---|
| 39 | A randomized Chicago experiment reduced mathematics course failures by 49% | **stimmt** | Jeden Schultag 45 bis 50 Minuten, zwei Schüler pro Tutor. Auch die Testergebnisse stiegen, in einem zweiten Versuch noch stärker. | [Education Lab, März 2024](https://educationlab.uchicago.edu/wp-content/uploads/sites/3/2024/03/UChicago-Education-Lab-PLI-Technical-Report-03.2024.pdf), [AER 2023](https://doi.org/10.1257/aer.20210434) | “two-on-one tutoring for 45-50 minutes a day in school every day increased math test scores by 0.16 SDs and reduced math-course failures by 49 percent” |
| 40 | A later expansion with fewer sessions found no statistically significant improvement in test scores | **ungenau**, überholt | So steht es im Bericht vom März 2024, aber nur für das erste Jahr, für zwei Schulbezirke und für Lesen und Mathe zusammen. In Mathe gewannen die Kinder, die wirklich hingingen, schon damals spürbar dazu. Der neuere Bericht vom Juni 2025, den Astra selbst verlinkt, findet bei 17.330 ausgelosten Schülern in acht Schulverwaltungen einen **kleinen, aber sicheren** Gewinn: ein bis zwei Monate Lernzeit bei viel weniger Unterricht. Er gilt als vorläufig. **In Runde 3 wurde der Fehler größer:** Geminis “where test gains vanished” ist **falsch**, Claudes “showed no clear gain” ist ungenau. | [Education Lab, März 2024](https://educationlab.uchicago.edu/wp-content/uploads/sites/3/2024/03/UChicago-Education-Lab-PLI-Technical-Report-03.2024.pdf), [Education Lab, Juni 2025](https://educationlab.uchicago.edu/wp-content/uploads/sites/3/2025/06/UChicago-Education-Lab-PLI-Interim-Report-06.2025.pdf) | 2024: “0.04 SD for the intent-to-treat estimates (p = 0.31)”, in Mathe “the effect of participating in tutoring (the LATE) is 0.27 SD (p=0.03)” / 2025: “statistically significant and ranges from 0.06-0.09 SD, or approximately 1-2 months of additional learning” |

#### Gesetz 7: The Clean Classroom Air Act

| Nr. | Aussage | Urteil | So ist es richtig, was fehlt | Quelle | Wortlaut der Quelle |
|---|---|---|---|---|---|
| 41 | Marche, Italy: classrooms with mechanical ventilation had at least 74% lower COVID-19 infection risk. An observational study | **stimmt** | **Es fehlt:** Nur 316 von 10.441 Klassenräumen hatten solche Anlagen, dort gab es nur 31 Ansteckungen. Die Schulen hatten sich selbst um das Geld beworben. Fünf Monate, nur COVID. Eine andere Technik, Luftfilter, senkte in einem US-Zufallsversuch die Virenmenge insgesamt nicht. | [Frontiers in Public Health 2022](https://www.frontiersin.org/journals/public-health/articles/10.3389/fpubh.2022.1087087/full), [Luftfilter-Versuch](https://www.eurekalert.org/news-releases/1101354) | “relative risk of infection of students decreased at least by 74%” / “did not reduce overall viral load in classrooms” |
| 42 | At least 10 liters of fresh air per second per student | **stimmt** als Schwelle aus der Studie | Ab dieser Menge waren es mindestens 80 % weniger. | wie Nr. 41 | “at least 80% for ventilation rates >10 L s−1 student−1” |

### Gemini: The Repair Party

#### Gesetz 1: Social Security Solvency and Balanced Budget Act

| Nr. | Aussage | Urteil | So ist es richtig, was fehlt | Quelle | Wortlaut der Quelle |
|---|---|---|---|---|---|
| 43 | Debt rises from 101% to 120% of GDP by 2036, Social Security reserves run dry in 2032 | **stimmt** | Vorhersage, wenn die Gesetze bleiben, wie sie sind. Genauer geprüft in [BELEGE-PROBLEME-2.md](BELEGE-PROBLEME-2.md), Zeilen 25 und 28. | [AP über PBS](https://www.pbs.org/newshour/politics/federal-deficits-and-debt-will-worsen-over-next-decade-congressional-budget-office-finds) | “debt held by the public is projected to rise from 101% of GDP to 120%” |
| 44 | … forcing an average 28% benefit cut | **ungenau** | Zwei Ämter, zwei Zahlen. Das Haushaltsamt nennt 7 % für 2032 und danach im Schnitt 28 %. Die Treuhänder nennen 22 %. Der neueste Bericht des Haushaltsamts (17.12.2026) sagt, das Geld reiche dann für rund drei Viertel. Sicher ist: „by roughly a quarter“. | [CBO, März 2026](https://www.cbo.gov/system/files/2026-03/62217-Social-Security.pdf), [CBO, 17.12.2026](https://www.cbo.gov/publication/62890) (beide über den Suchindex) | “sufficient to pay about three-quarters” |
| 45 | Sweden’s automatic rule slowed benefit increases after 2008 (smoothed over three years since 2017), keeping public pensions solvent without abrupt cuts | **falsch** | Die Bremse hat die Renten nicht nur langsamer steigen lassen, sie hat sie **gekürzt**: 2010 und 2011 zusammen um rund 7 %, 2014 noch einmal um 2,7 %. Steuersenkungen haben einen Teil ausgeglichen. Richtig ist: Das System selbst blieb im Gleichgewicht, und seit 2017 wird die Bremse gedämpft. Seitdem hat sie aber nicht mehr gegriffen, die Dämpfung ist also nicht erprobt. Geminis Quelle, die OECD, ist gesperrt, deshalb habe ich schwedische Stellen gelesen. | [Regierung Schwedens, Ds 2015:6](https://www.regeringen.se/contentassets/ad651c997ed945719051ec81d852fc43/en-jamnare-och-mer-aktuell-utveckling-av-inkomstpensionerna-ds-20156), [Settergren, Rentenbehörde, 2019](https://www.etk.fi/wp-content/uploads/2021/06/ole_settergren_pensionsmyndigheten_comments_on_automatic_balancing_mechanism_in_swedish_earnings_related_pension_system_2019.pdf), [AP7](https://www.ap7.se/tag/bromsen/) | “Den inkomstgrundade pensionen minskades två år i rad med sammanlagt sju procent” (zwei Jahre nacheinander gesenkt, zusammen sieben Prozent) / “the three times the balance mechanism caused negative indexation, 2010, 2011 and 2014” |
| 46 | Taxing all wages raises $1.83 trillion to $1.89 trillion over ten years | **stimmt** | Vorhersage für 2027 bis 2036. Die kleinere Zahl gilt, wenn die Betroffenen dafür mehr Rente bekommen. | [CBO 62996](https://www.cbo.gov/budget-options/62996), [CRFB](https://www.crfb.org/budget-offsets-bank) | im Suchindex: 1.827 und 1.893 Milliarden, CRFB gerundet 1.830 und 1.890 |
| 47 | A value-added tax with exemptions raises $550 billion per percentage point over ten years | **stimmt** | Vorhersage, Start frühestens 2028. **Es fehlt:** Ärmere Haushalte trifft so eine Steuer härter, weil sie einen größeren Teil ihres Einkommens ausgeben. Die Ausnahmen für Essen und Miete mildern das. | [CRFB](https://www.crfb.org/budget-offsets-bank), [CBO 63007](https://www.cbo.gov/budget-options/63007) | CBO in einer älteren Fassung, über den Suchindex: “would probably be regressive” |

#### Gesetz 2: Homes Near Jobs Act

| Nr. | Aussage | Urteil | So ist es richtig, was fehlt | Quelle | Wortlaut der Quelle |
|---|---|---|---|---|---|
| 48 | 43.5 million households (33%) spend over 30% of income on housing | **stimmt** | Zahl für 2024, Mieter und Eigentümer zusammen. | [Harvard JCHS](https://www.jchs.harvard.edu/blog/housing-unaffordability-soared-new-highs-2024) | “43.5 million households were cost burdened in 2024” |
| 49 | Auckland upzoned roughly three-quarters of its residential land in 2016, and rents were 23% lower in 2024 than without the reform | **stimmt** | Wie Nr. 7 und 8, mit denselben Grenzen: eine Stadt, eine Modellrechnung, öffentlich umstritten. Wie Nr. 9 gilt auch hier: Straßengeld an Bauregeln zu knüpfen, ist nicht erprobt. Gemini sagt das nicht dazu. | [Economic Inquiry 2026](https://doi.org/10.1111/ecin.70075) | wie Nr. 8 |
| 50 | The city issued about 127,000 new home permits over eight years and expanded its housing stock by 18% | **nicht prüfbar** | Der Volltext ist gesperrt, in der Kurzfassung stehen beide Zahlen nicht. Ein früheres Papier desselben Forschers nennt 112.300 Genehmigungen in sieben Jahren, davon rund 52.200 wegen der Reform. **Nicht drucken.** Achtung: Auch 127.000 wären **alle** Genehmigungen, nicht die zusätzlichen. | [Arbeitspapier 017](https://ideas.repec.org/p/cyc/wpaper/017.html) | “cumulative permits issued exceed those of the synthetic control by approximately 52,200, forty-six percent of the 112,300 permits issued over this period” |

#### Gesetz 3: Same Price for Same Care Act

| Nr. | Aussage | Urteil | So ist es richtig, was fehlt | Quelle | Wortlaut der Quelle |
|---|---|---|---|---|---|
| 51 | 44% of adults struggle to afford health care (KFF, October 2026) | **ungenau** | Die Zahl ist vom Mai 2025, nicht vom Oktober 2026. | [KFF](https://www.kff.org/health-costs/americans-challenges-with-health-care-costs/) | “very or somewhat difficult for them to afford their health care costs (44%) … (Source: KFF Health Tracking Poll: May 2025)” |
| 52 | Maryland’s hospital budgets slowed Medicare spending growth by 2.8% ($975 million) and hospital spending growth by 4.1% ($796 million) over 4.5 years | **stimmt** | Vergleich mit ähnlichen Gegenden, kein Zufallsversuch. **Es fehlt:** In den letzten beiden Jahren war der Rückgang nicht mehr sicher nachweisbar. Und Maryland legt seine Klinikpreise schon seit den 1970ern fest, andere Staaten nicht. | [RTI für CMS](https://www.cms.gov/priorities/innovation/files/md-allpayer-finalevalrpt.pdf) | “2.8 percent slower growth in total expenditures ($975 million in savings) … largely driven by 4.1 percent slower growth in total hospital expenditures ($796 million in savings)” |
| 53 | Commercial hospital spending growth slowed by 6.1%, though commercial total spending did not drop | **stimmt** | Gemini nennt die Einschränkung selbst. Sie gehört auf den Zettel: Für privat Versicherte wurde es insgesamt nicht billiger. | wie Nr. 52 | “growth in total expenditures did not slow among commercial plan members” |
| 54 | Same prices for the same treatment save Medicare $180 billion over ten years | **stimmt** | Vorhersage. CBO kommt auf 183 Milliarden. **Es fehlt:** Eine erste Fassung gilt seit 2017 und hat kaum etwas gespart. Fast alle Kliniken waren ausgenommen, nur 1,5 % der Ausgaben fielen darunter. Die Forscher raten deshalb zu weniger Ausnahmen, und genau das schlägt Gemini vor. | [CRFB](https://www.crfb.org/budget-offsets-bank), [CBO 62961](https://www.cbo.gov/budget-options/62961), [Health Affairs 2025](https://pmc.ncbi.nlm.nih.gov/articles/PMC13479737/) | CRFB: 180 Milliarden / Health Affairs: “The act did little to reduce Medicare spending” |
| 55 | What changes: Medicare would pay the same price for clinic visits and tests. Federal grants would help states set hospital budgets | **ungenau** | Beides gibt es zum Teil schon. Medicare zahlt für viele Außenstellen von Kliniken bereits gleiche Preise: Arztbesuche seit 2019, Verabreichung von Medikamenten seit 2026, einfache Bildaufnahmen ab 2027. Und ein Bundesversuch mit Klinikbudgets läuft in fünf Staaten bis Ende 2035. Richtig ist „would extend“, nicht „would start“. | [HFMA, Nov. 2026](https://www.hfma.org/payment-reimbursement-and-managed-care/2027-medicare-opps-final-rule-340b-payments/), [CMS, AHEAD](https://www.cms.gov/priorities/innovation/innovation-models/ahead) | “apply site-neutral payment to off-campus clinic visits (2019) and drug administration services (2026)” / “AHEAD includes 5 state participants … and will run through December 31, 2035” |

#### Gesetz 4: Storm-Proof Homes Act

| Nr. | Aussage | Urteil | So ist es richtig, was fehlt | Quelle | Wortlaut der Quelle |
|---|---|---|---|---|---|
| 56 | Average monthly premiums up 72% from 2019 to 2025, to $201 | **stimmt** | Nicht um die Inflation bereinigt. Unwetter sind nur eine Ursache. | [Harvard JCHS 2026](https://www.jchs.harvard.edu/sites/default/files/reports/files/Harvard_JCHS_The_State_of_the_Nations_Housing_2026.pdf) | “average monthly insurance premiums skyrocketed 72 percent to $201” |
| 57 | Alabama’s Strengthen Alabama Homes program upgraded over 50,000 houses | **falsch** | Das Programm hat rund **8.700** Häuser bezahlt (Stand November 2024). Die über 50.000 sind alle verstärkten Häuser im Staat, die meisten privat gebaut. Es steht so in Geminis eigener Quelle. | [Alabama Department of Insurance, 2025](https://aldoi.gov/pdf/news/performanceibhsfortifiedhomeconstructionhurricanesally.pdf) | “it has paid nearly $86 million to retrofit 8,700 houses to the Fortified Roof standard … the other 44,000 Fortified houses in Alabama” |
| 58 | In Hurricane Sally, a study of 40,195 policies found 55% to 74% fewer claims and 14% to 40% smaller losses for fortified homes | **stimmt** | **Es fehlt:** Ein einziger Sturm der Stärke 2, kein Zufallsversuch, und die Studie kommt von der Behörde, die das Programm leitet. In North Carolina waren es nach vier Stürmen nur rund 35 % weniger Schadensmeldungen. | wie Nr. 57, [Insurance Journal zu North Carolina](https://www.insurancejournal.com/news/southeast/2025/07/22/832742.htm) | “reduced loss frequency by 55% to 74%, loss severity by 14% to 40%” / North Carolina: “about 35% fewer claims after Hurricanes Matthew, Florence, Dorian, and Isaias” |
| 59 | Lower average premiums: $1,821 for fortified roofs and $1,282 for full gold standard, against $2,135 | **stimmt** | Einfache Durchschnitte im Jahr des Sturms (2020), keine Ersparnis für dasselbe Haus. Die Rabatte sind in Alabama Pflicht. | wie Nr. 57, Tabellen | “None $5,522 $2,135 … Roof 2,100 1,821 … Gold 1,259 1,282” |
| 60 | The law also pays for upgrades against wildfire and flood | **nicht prüfbar**, kein Beleg genannt | Für Waldbrand und Hochwasser nennt Gemini nichts. Die Zahlen aus Alabama gelten nur für Wind. | wie Nr. 57 | |

#### Gesetz 5: Build-Your-Own-Power and Grid Act

| Nr. | Aussage | Urteil | So ist es richtig, was fehlt | Quelle | Wortlaut der Quelle |
|---|---|---|---|---|---|
| 61 | Household electric rates are projected to rise 15% to 40% by 2030 | **ungenau** | Gerechnet für vier Stromversorger, nicht für das ganze Land. | [Pew Charitable Trusts](https://www.pew.org/en/research-and-analysis/articles/2025/09/12/with-us-electricity-demand-set-to-skyrocket-the-call-for-solutions-accelerates) | “ICF analyzed four utilities across the country” |
| 62 | Texas’s new power lines lowered peak wholesale markups by about $9 per megawatt-hour | **falsch** | Falsch gelesen. Die 9 Dollar gelten für jede **zusätzliche Gigawattstunde Wind**. Die Leitungen brachten zur Spitzenzeit aber nur rund 0,11 davon. Der Effekt der Leitungen selbst war also rund **1 Dollar**. Eine frühere Fassung der Studie nennt ihn direkt: 0,88 Dollar. | [Georgia Tech EPIcenter](https://epicenter.energy.gatech.edu/2025/07/08/effects-of-grid-expansion-on-market-power-in-the-fossil-fuel-industry/), [frühere Fassung, Dez. 2021](https://www.aeaweb.org/conference/2022/preliminary/paper/Hfe3Fes7) | “each extra GWh of wind lowered price-cost mark-ups, most sharply at the 4 PM peak hours (by about $9/MWh)” / 2021: “the drop in markups due to CREZ is strongest at 16:00, about $0.88/MWh” |
| 63 | … and cut excess generator charges by $215 million to $450 million yearly | **stimmt** | Eine Simulation, keine Messung. **Es fehlt:** Die Leitungen haben 6,8 Milliarden Dollar gekostet. | [Georgia Tech EPIcenter](https://epicenter.energy.gatech.edu/2025/07/08/effects-of-grid-expansion-on-market-power-in-the-fossil-fuel-industry/), [Kosten](https://haas.berkeley.edu/energy-institute/events/power-conference/2024-power-conference-doshi/) | “Counterfactual simulations show that these lower markups reduced excess generator rents by $215 million to $450 million per year” / “a $6.8 billion grid expansion project in Texas” |
| 64 | The Dallas Fed found rapid power expansion kept Texas price effects of data centers under $1 per megawatt-hour, versus over 10% in northern Virginia | **ungenau** | Die Zahlen stimmen, sind aber eine Modellrechnung. Dass der schnelle Ausbau der Grund ist, nennt die Studie nur „likely“, bewiesen hat sie es nicht. Und die 10 % gelten für die ganze Netzregion, zu der Nord-Virginia gehört. | [Dallas Fed 2606](https://www.dallasfed.org/~/media/documents/research/papers/2026/wp2606.pdf), S. 16 | “Data centers have added less than $1 to wholesale prices, likely driven by nation-leading supply build out” / “a $5 increase in competitive wholesale prices in SRVC, a greater than 10% increase” |
| 65 | Bring-your-own-power rules have not been tested at federal scale | **stimmt** | Ein Bundesgesetz vom Dezember 2026 überlässt das den Staaten (nächste Zeile). Ergebnisse gibt es noch nicht. In Ohio zahlen neue Rechenzentren seit Juli 2025 mindestens 85 % des Stroms, den sie bestellen. Danach schrumpften die Anfragen von über 30 auf 13 Gigawatt. Ob Haushalte dadurch weniger zahlen, ist nicht gemessen. | [Datacenter Dynamics](https://www.datacenterdynamics.com/en/news/aep-ohio-slashes-data-center-pipeline-by-more-than-half-report/) | “pay for a minimum of 85 percent of the energy they say they need each month, even if they use less” / “from more than 30GW of requests to 13GW” |
| 66 | What changes: New data centers would have to pay the full cost of their grid upgrades | **ungenau**, schon Gesetz | Das steht seit dem **3. Dezember 2026** in einem Bundesgesetz (H.R. 2347, Abschnitt 2107). Andere Kunden dürfen die Zusatzkosten neuer Rechenzentren nicht mehr tragen. Die Regeln für die großen Leitungen muss die Aufsicht bis März 2027 vorschlagen. Den zweiten Teil, eigenen Strom mitzubringen, **dürfen** die Staaten verlangen, Pflicht ist er nicht. Neu an Geminis Gesetz wäre also nur diese Pflicht. | [Gesetzestext](https://www.govinfo.gov/content/pkg/BILLS-119hr2347enr/xhtml/BILLS-119hr2347enr.html), [Weißes Haus, 3.12.2026](https://www.whitehouse.gov/briefings-statements/2026/12/congressional-bill-h-r-2347-signed-into-law/), [BakerHostetler](https://www.bakerlaw.com/insights/baaja-is-law-new-rules-for-federal-permits-the-power-grid-and-data-centers/) | “No portion of the retail incremental cost may be allocated to, or recovered in the rates of, any customer other than a computational load owner or a computational load operator.” |
| 67 | What changes: Federal regulators would gain authority to approve interstate high-voltage power lines within two years | **ungenau**, großteils schon Gesetz | Dasselbe Gesetz (Abschnitt 2101) gibt der Bundesaufsicht dieses Recht schon: ab 230 Kilovolt, wenn ein Staat ablehnt oder ein Jahr lang nicht entscheidet. Neu wäre nur, dass der Bund gleich und innerhalb von zwei Jahren entscheidet, ohne erst auf die Staaten zu warten. **Und der Beleg passt nicht:** Die Leitungen in Texas liegen ganz in Texas, der Staat Texas hat sie beschlossen, und die Bundesaufsicht war nicht zuständig. | wie die Zeile davor, [Reed Smith](https://www.reedsmith.com/articles/what-baaja-s-permitting-overhaul-changes-for-energy-developers/), [zu Texas, 2009](https://www.troutmanenergyreport.com/2009/11/ferc-disclaims-jurisdiction-over-transmission-lines-interconnecting-spp-to-ercot/) | “can permit interstate lines of 230 kV or more if a state lacks authority, fails to act within one year, or denies the line” / Texas: “will be located entirely within Texas” |

#### Gesetz 6: Paid Apprenticeship Act

| Nr. | Aussage | Urteil | So ist es richtig, was fehlt | Quelle | Wortlaut der Quelle |
|---|---|---|---|---|---|
| 68 | AI is squeezing early careers: jobs for ages 22–25 in AI-exposed fields fell 19% behind | **ungenau** | Die Zahl stimmt, die Ursache ist nicht bewiesen. Das schreiben die Forscher selbst. | [Stanford, August 2026](https://digitaleconomy.stanford.edu/app/uploads/2026/08/Canaries_August2026.pdf) | “We caution that this work does not estimate a causal impact of AI” |
| 69 | Registered apprenticeships raised employment by 7.8 to 8.8 percentage points and ninth-quarter earnings by $3,230 to $4,693 | **stimmt** | Vergleich mit ähnlichen Studierenden und Jobcenter-Kunden, kein Zufallsversuch. **Es fehlt:** Gemessen wurde die Ausbildung, nicht ein Steuerbonus. Ob ein Bonus zusätzliche Plätze schafft oder nur bezahlt, was es ohnehin gäbe, dafür habe ich nur eine Masterarbeit gefunden: Staaten mit so einem Bonus haben mehr Lehrlinge, die Ursache ist damit nicht bewiesen. | [US-Arbeitsministerium](https://www.dol.gov/resource-library/impact-registered-and-unregistered-apprenticeship-evidence-scaling-apprenticeship) (gesperrt, über den Suchindex), [Masterarbeit, Georgetown 2019](https://repository.digital.georgetown.edu/handle/10822/1055057) (über den Suchindex) | im Suchindex: 7,8 bis 8,8 Punkte, 3.230 bis 4.693 Dollar |
| 70 | In Switzerland two-thirds of young people enter vocational programs, over 90% of them in paid apprenticeships | **stimmt** | Zwei Drittel steht beim Bundesportal. Die rund 90 % kommen von der OECD (gesperrt, über den Suchindex). | [Schweizer Bundesportal](https://www.admin.ch/en/vocational-education-and-training-in-switzerland) | “Two-thirds of young people in Switzerland benefit from the solid foundation provided by vocational education and training.” |
| 71 | Swiss youth unemployment was 9.3% at the end of 2025, versus 11.2% across the OECD | **ungenau**, führt in die Irre | Die Zahlen stimmen. Der wichtigste Vergleich fehlt: In den **USA** waren es zur selben Zeit 10,5 %, also nur gut ein Punkt mehr, ganz ohne dieses System. Im Herbst 2026 lag die Schweiz mit 9,9 % sogar über den USA (9,3 % im November). Die Zahl beweist nichts über Lehrstellen. | [Schweizer Bundesportal](https://www.admin.ch/en/vocational-education-and-training-in-switzerland), [FRED, USA](https://fred.stlouisfed.org/series/LRUN24TTUSQ156S), [FRED, Schweiz](https://fred.stlouisfed.org/series/LRUN24TTCHQ156S), [FRED, USA im Monat](https://fred.stlouisfed.org/series/LNS14024887) | “relatively low youth unemployment rate of 9.3% at the end of 2025” / FRED: USA Q4 2025 10,5, Schweiz Q3 2026 9,9 |

#### Gesetz 7: Stock-Trading Ban and Random Audits (neue Fassung aus Runde 3, Bürgerrat gestrichen)

| Nr. | Aussage | Urteil | So ist es richtig, was fehlt | Quelle | Wortlaut der Quelle |
|---|---|---|---|---|---|
| 72 | Only 17% trust Washington to do what is right most of the time | **stimmt** | Umfrage vom September 2025. | [Pew](https://www.pewresearch.org/politics/2025/12/04/public-trust-in-government-1958-2025/) | “Just 17% of Americans now say they trust the government in Washington to do what is right” |
| 73 | Members of Congress may no longer trade individual stocks | **nicht prüfbar**, kein Beleg genannt | Eine gemessene Wirkung eines solchen Verbots habe ich nicht gefunden. Es gibt einen Versuch mit rund 500 Menschen: Wer von Börsengewinnen der Abgeordneten las, vertraute dem Kongress weniger. Das misst die Stimmung sofort danach, nicht ein Verbot. **Stand der Dinge:** Das Repräsentantenhaus hat im Juli und noch einmal am 9. Dezember 2026 (296 zu 126) ein Verbot beschlossen, einzelne Aktien zu **kaufen**. Im Senat ist eine ähnliche Vorlage am 16. Dezember gescheitert. Gemini geht weiter und verbietet jeden Handel. | [PNAS 2025](https://pmc.ncbi.nlm.nih.gov/articles/PMC12130894/), [NBC News, 16.12.2026](https://www.nbcnews.com/politics/congress/push-ban-lawmakers-president-buying-stocks-stalls-senate-rcna614958), [zum Juli](https://nunn.house.gov/2026/07/22/nunn-secures-house-passage-of-congressional-stock-trading-ban/) | “perceived Congress as significantly less trustworthy … more corrupt … and less legitimate” / NBC: “The Senate, however, failed to pass a similar bill Wednesday.” |
| 74 | Auditors randomly inspect 2,000 federal grants and contracts a year (von Astra übernommen) | **stimmt**, mit Grenzen | Der Beleg ist derselbe wie bei Astra, siehe Nr. 30: Brasilien, 8 % weniger Korruption, vor allem aus Angst vor Strafen. | [NBER 22443](https://www.nber.org/papers/w22443) | wie Nr. 30 |

Nur noch für Runde 2 wichtig, weil Gemini den Bürgerrat selbst gestrichen hat:

| Nr. | Aussage | Urteil | So ist es richtig, was fehlt | Quelle | Wortlaut der Quelle |
|---|---|---|---|---|---|
| 75 | Irish survey experiment: a citizens’ assembly raised perceived fairness by 0.7 points, nearly 1.0 when lawmakers followed it | **nicht prüfbar** | Die Richtung stimmt laut Kurzfassung, die beiden Zahlen stehen nur im gesperrten Volltext. | [Germann u. a.](https://doi.org/10.1177/00323217221137444) | “largely limited to situations in which their recommendations are honored” |
| 76 | Small skews in who takes part cut these gains in half or erase them | **stimmt** | Ein Online-Versuch mit erfundenem Fall. | [BJPS](https://doi.org/10.1017/s0007123424000322) | “cut roughly in half in the presence of minor deviations from representativeness, while larger biases can wipe them out entirely” |
| 77 | Belgium’s German-speaking community runs a permanent citizens’ council | **stimmt** | Seit dem Gesetz vom 25. Februar 2019 (über die Suche bestätigt). | [Parliamentary Affairs](https://academic.oup.com/pa/article-abstract/75/1/135/5901861) | |

## 2. Fassung für den Stimmzettel

Je Gesetz höchstens zwei Sätze und 45 Wörter, nachgezählt. Alles darin ist oben geprüft. Gesetze mit neuer Fassung aus Runde 3 sind mit * markiert.

### Claude: The Proof Party

| Nr. | Gesetz | Beleg auf dem Zettel | Wörter |
|---|---|---|---|
| 1 | Cap hospital prices | Oregon capped hospital prices at twice Medicare’s rate for state workers and saved about $107 million in 27 months, and every hospital stayed in the network. No state has results yet from a cap for all private insurance. | 38 |
| 2 | Insure everyone automatically | After Massachusetts covered nearly everyone, deaths among adults under 65 fell 2.9 percent compared with similar counties, but a re-check says that could be chance. A separate randomized US test did find that getting insured lowers deaths in middle age. | 40 |
| 3 | Legalize more homes | Auckland, New Zealand, allowed denser building on most residential land, and eight years later rents were an estimated 23 percent lower than without the change. That is a model for one city, and whether cutting transport money makes US cities follow is unknown. | 43 |
| 4 | Test powerful AI before release | Nobody has shown a measured safety gain from such a rule. Today, AI companies can let the US government test new models before release, but only if they want to. | 30 |
| 5 | Insure wages | In a US program for older workers who lost jobs to trade, this help got people back to work sooner, raised their earnings and paid for itself. A Canadian trial that was not limited to older workers found only small effects. | 41 |
| 6 | Make House elections fairer | Nobody has tried this for the US House, but Portland, Oregon, has elected its city council in a similar way since 2024. In New Zealand, a different proportional system made seats match votes far better, but voter turnout still fell. | 40 |
| 7* | Charge polluters, pay people | A review of 21 carbon pricing systems found clear emission cuts in at least 17 of them, between 5 and 21 percent. Corrected for studies that were never published, the range was 4 to 15 percent. | 36 |
| 8* | Tutor every child who falls behind | Across 263 randomized trials, tutoring raised test scores, but gains in large programs were only about half as big. When England tried it nationwide, primary pupils gained about one month of learning or less. | 34 |
| 9* | Rescue Social Security | Budget experts project that this closes about two thirds of Social Security’s long-term gap, but only if the extra tax earns no extra pension. The US has never tried it, so this is a forecast, not a result. | 38 |
| 10 | Tax untaxed gains at death | Canada already taxes these gains at death as if everything had been sold, except when a spouse inherits. No measured effect on inequality is known. | 25 |
| 11 | Check the biggest tax returns | A study of US tax records found that each extra dollar spent checking the top tenth of earners brought in more than 12 dollars, mostly because people paid more honestly afterward. Official forecasts expect about half of that or less. | 40 |

### Astra: The Open Ledger Party

| Nr. | Gesetz | Beleg auf dem Zettel | Wörter |
|---|---|---|---|
| 1 | The Public Money Act | Brazil chose towns by lottery for audits, and towns audited before later showed 8 percent less corruption, mostly because officials feared punishment. This law publishes names but adds no new punishment. | 31 |
| 2 | The Neighborhood Health Act | In a randomized Los Angeles trial, 64 percent of Black men treated by pharmacists in barbershops reached their blood-pressure target, against 12 percent in the comparison group. The effect held for a year, but it was one city and 319 men. | 41 |
| 3* | The Family Housing Act | In a randomized US trial, homeless families got the offer of a rent voucher, and three years later 17 percent had recently been homeless or doubled up, against 38 percent with the usual help. The bonus for cities has no measured results. | 42 |
| 4* | The Carbon and Household Dividend Act | After Sweden taxed carbon and fuel, transport emissions fell almost 11 percent compared with similar countries, mostly because of the carbon tax. Sweden’s tax later rose far above this law’s starting price of $25 a ton. | 36 |
| 5 | The Equal Contribution Act | Budget experts project that Social Security’s retirement fund would last until 2038 instead of 2032, without cutting benefits. The US has never tried it, and a gap would remain afterward. | 30 |
| 6 | The Mathematics Recovery Act | In a randomized Chicago trial, daily tutoring in pairs cut failed math courses by 49 percent. When eight school systems tried tutoring with far less time, students gained only about one to two months of learning. | 36 |
| 7 | The Clean Classroom Air Act | In one Italian region, students in classrooms with mechanical ventilation had at least 74 percent less COVID risk than students relying on windows. It was not a randomized trial, and only 316 of more than 10,000 classrooms had such equipment. | 40 |

### Gemini: The Repair Party

| Nr. | Gesetz | Beleg auf dem Zettel | Wörter |
|---|---|---|---|
| 1 | Social Security Solvency and Balanced Budget Act | Sweden’s similar automatic brake keeps its pension system in balance, but after the 2008 crisis it cut pensions by about 7 percent over two years. What the two taxes would raise is a forecast, and the US has no national sales tax today. | 43 |
| 2 | Homes Near Jobs Act | Auckland, New Zealand, allowed denser building on most residential land, and eight years later rents were an estimated 23 percent lower than without the change. That is a model for one city, and tying highway money to building rules has no measured results. | 43 |
| 3 | Same Price for Same Care Act | Paying hospitals and doctors the same is projected to save Medicare $180 billion in ten years, though an early version with many exceptions saved little. Under Maryland’s hospital budgets, Medicare spending grew 2.8 percent less, but total spending for privately insured people did not slow. | 45 |
| 4 | Storm-Proof Homes Act | In one Alabama hurricane, homes built to a stronger standard had 55 to 74 percent fewer insurance claims, and in North Carolina stronger roofs meant about 35 percent fewer after four hurricanes. Neither result says anything about wildfire or flood. | 40 |
| 5 | Build-Your-Own-Power and Grid Act | Much of this became federal law in December 2026, so no results exist. One model estimates that data centers raised wholesale power prices by less than $1 per megawatt-hour in Texas, which built plants fast, but by about $5 in the region around northern Virginia. | 45 |
| 6 | Paid Apprenticeship Act | People in registered US apprenticeships were about 8 percentage points more likely to have a job two years later than similar people, and earned more. It was not a randomized trial, and it did not test whether a tax credit creates extra places. | 43 |
| 7* | Stock-Trading Ban and Random Audits | Brazil chose towns by lottery for audits, and towns audited before later showed 8 percent less corruption. No measured result of a trading ban is known, but in one US experiment, reading about lawmakers’ stock profits lowered trust in Congress. | 40 |

**Das muss auch im Gesetzestext selbst stimmen:**

- **Gemini 5, am wichtigsten:** Die Teile zu den Netzkosten und zu den Leitungen streichen oder als “already law since December 2026” kennzeichnen. Neu ist nur die Pflicht, eigenen Strom oder Speicher mitzubringen.
- **Claude 9:** Den Satz “It earns no extra pension” wieder aufnehmen. Ohne ihn schließt das Gesetz nur 46 % der Lücke, nicht zwei Drittel.
- **Claude 9:** Falls die Obergrenze genannt wird, gilt ab Januar $192,300, nicht $184,500.
- **Gemini 3:** “would extend equal prices to all clinic visits and tests” statt “would pay the same price”. Einen Teil gibt es schon.
- **Gemini 4:** Keine Zahl zu „50,000 houses“.
- **Claude 3:** Straßengeld geht zuerst an die Staaten. Besser „states and cities“ statt nur „cities“.
- **Claude 3, Astra 3, Gemini 2:** Nicht sagen, der Staat knüpfe zum ersten Mal Geld ans Bauen. Das tut er seit dem Gesetz vom Juli 2026 schon, nur mit einem anderen Topf und erst ab 2029.

## 3. Kosten

Amtlich sind hier nur die **Einnahmen**, und auch das sind Vorhersagen. Fast alle **Ausgaben** haben die KIs selbst geschätzt. Verglichen ist mit den neuesten Zahlen: dem Haushaltsamt CBO (Dezember 2026, für 2027 bis 2036) und der CRFB (Stand 15. Dezember 2026). CBO habe ich über den Suchindex gelesen.

### Zahlen mit amtlichem Gegenstück

| Nr. | Wer | Zahl der KI | Urteil | Was amtlich gilt | Quelle |
|---|---|---|---|---|---|
| K1 | Claude 2 | 2,5 % Extrasteuer auf Einkommen über $100,000: rund $140 Milliarden im Jahr | **ungenau**, etwas zu niedrig | Er rechnet mit der alten Zahl ($560 Milliarden je Prozentpunkt in zehn Jahren). Neu sind es $600 Milliarden, also rund $150 Milliarden im Jahr. | [CRFB](https://www.crfb.org/budget-offsets-bank), [CBO 62985](https://www.cbo.gov/budget-options/62985): $1,191 Milliarden für 2 Punkte |
| K2 | Claude 7 | Kohlenstoff-Abgabe: rund $96 Milliarden im Jahr | **stimmt** ungefähr | $980 Milliarden in zehn Jahren, also rund $98 Milliarden im Jahr. Alles geht zurück an die Menschen. | [CBO 63008](https://www.cbo.gov/budget-options/63008), CRFB |
| K3 | Claude 9 | Rentenabgabe auf alle Löhne: „roughly $140 billion“ im Jahr | **falsch**, zu niedrig | Rund **$189 Milliarden** im Jahr. Astra und Gemini haben es richtig. | [CBO 62996](https://www.cbo.gov/budget-options/62996), CRFB: $1,890 Milliarden |
| K4 | Claude 10 | Steuer auf Gewinne beim Tod: $45 Milliarden im Jahr | **ungenau** | Seine Grundlage ($570 Milliarden in zehn Jahren) ist alt, neu sind es rund $760 Milliarden. Den Abzug für seine Freigrenze von $1 Million hat er selbst geschätzt. | [CBO 62994](https://www.cbo.gov/budget-options/62994), CRFB |
| K5 | Claude 11 | $5 Milliarden mehr für Prüfer bringen $30 Milliarden im Jahr | **ungenau**, sehr optimistisch | Die CRFB erwartet von $84 Milliarden mehr nur $150 Milliarden Ersparnis in zehn Jahren. Umgerechnet auf Claudes Plan kämen eher $14 bis $20 Milliarden im Jahr heraus (eigene, grobe Rechnung). Fair dazu: Die amtlichen Zahlen gelten für alle Prüfungen, nicht nur für die Reichsten. | [CRFB](https://www.crfb.org/budget-offsets-bank), [CBO 60037](https://www.cbo.gov/publication/60037) |
| K6 | Astra 4 | Kohlenstoff-Abgabe: $98 Milliarden im Jahr | **stimmt** | wie K2 | [CBO 63008](https://www.cbo.gov/budget-options/63008) |
| K7 | Astra 5 | Rentenabgabe: $189 Milliarden im Jahr | **stimmt** | wie K3 | [CBO 62996](https://www.cbo.gov/budget-options/62996) |
| K8 | Gemini 1 | Rentenabgabe: $1.83 bis $1.89 Billionen in zehn Jahren | **stimmt** | wie K3 | [CBO 62996](https://www.cbo.gov/budget-options/62996) |
| K9 | Gemini 1 | 3 % Mehrwertsteuer: $1.65 Billionen in zehn Jahren | **stimmt** als Hochrechnung | Dreimal $550 Milliarden. Sie kann laut CBO erst ab Januar 2028 kommen. | [CRFB](https://www.crfb.org/budget-offsets-bank), [CBO 63007](https://www.cbo.gov/budget-options/63007) |
| K10 | Gemini 3 | Gleiche Preise bei Medicare: $180 Milliarden in zehn Jahren | **stimmt** | CBO: $183 Milliarden | [CRFB](https://www.crfb.org/budget-offsets-bank), [CBO 62961](https://www.cbo.gov/budget-options/62961) |

### Nur von der KI geschätzt

Dafür gibt es keinen amtlichen Beleg. Im Film sollte „the AI’s own estimate“ dabeistehen.

- **Claude, je Jahr:** Krankenversicherung $170 Milliarden (laut Claude selbst „the shakiest number“), Nachhilfe $25, Lohnversicherung $10, Prüfer und KI-Labor $6. Zum Vergleich: Der Commonwealth Fund rechnete 2021 für eine ähnliche automatische Versicherung mit rund $140 Milliarden im Jahr (nur über die Suche gesehen).
- **Astra, je Jahr:** alle Budgets, also Prüfungen $1 Milliarde, Blutdruck $2, Mietgutscheine $12, Auszahlung an Haushalte $40, Nachhilfe $5, Schulluft $5. Astra sagt das offen.
- **Gemini, in zehn Jahren:** Häuser $75 Milliarden, Lehrstellen $50, Klinikbudgets $25, Wohnen und Stromnetz $0. Bei den Häusern rechnet Gemini mit $7,500 im Schnitt. Alabama zahlte im Schnitt rund $9,900 je Haus. Für zehn Millionen Häuser wären das rund $99 Milliarden (eigene Rechnung).

### Summen und Vergleich

- **Alle Summen sind richtig addiert:** Claude $211 gegen $215 Milliarden im Jahr, Astra $650, $2,870 und $2,220 Milliarden, Gemini $150 Milliarden sowie $3.66 bis $3.72 und $3.51 bis $3.57 Billionen.
- **Zwei Zeiträume, nicht mischen:** Claude rechnet pro Jahr, Astra und Gemini für zehn Jahre. In zehn Jahren wären es neue Ausgaben von rund **$2,110 Milliarden (Claude), $650 (Astra) und $150 (Gemini)**.
- **Claudes Vergleichstabelle in Runde 3 ist schief** (ungenau): Seine eigene Auszahlung aus der Kohlenstoff-Abgabe lässt er weg, die von Astra ($40 Milliarden im Jahr) zählt er mit. Gleich gerechnet, also bei beiden ohne Auszahlung, steht es **$211 zu $25 zu $15 Milliarden im Jahr**.
- **Was Claude nicht mitzählt:** Sein Preisdeckel für Kliniken würde dem Staat laut CRFB in zehn Jahren rund $500 Milliarden sparen.
