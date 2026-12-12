# #96 „Your Money in 2050 If We Get AI Right" · Faktencheck der Hörfassung v2

Stand: Sa 12.12.2026 (abends UTC) · Erscheinung geplant: Di 15.12.2026 · Geprüft: `vo-v2-hoerfassung.txt` Satz für Satz (Zahlen, Namen, Daten, Zitate, Zuschreibungen, „first/only/most"-Wörter, Zeitwörter bezogen auf den 15.12., Kausalsätze, Szenario-Sätze), dazu die BILD-Zeilen aus `skript-v2.md` und alle Clips aus `clips.json`. Der Faktenzettel diente nur als Linkliste; jede Aussage wurde heute neu an Quellen geprüft.

**Zugriff heute.** Geöffnet: rand.org (über Abruf-Tool), CRS-Bericht als PDF-Spiegel (everycrsreport.com), govinfo.gov (Gesetzestexte), law.cornell.edu, home.treasury.gov, cnbc.com, fortune.com, texastribune.org, bridgewater.com, anthropic.com, bafu.admin.ch, egk.ch (PDF), dst.dk, par.nsf.gov (Kenia-Studie als PDF), rga.lis.virginia.gov (PDF), goodjobsfirst.org (PDF), maricainfo.com, marica.rj.gov.br, fundosoberano.marica.rj.gov.br, finansnorge.no, en.wikipedia.org, dwarkesh.com (offizielles Transkript), podscripts.co (Maschinentranskripte mit Audio-Zeitmarken), api.fxtwitter.com (Originaltext des X-Posts), Norges-Bank-API (Wechselkurs), SSB-API (Einwohner). Gesperrt: youtube.com (Captcha-Weiterleitung, daher keine Video-Zeitmarken und keine eingebrannten Untertitel prüfbar), regjeringen.no (403), thehill.com (403), benzinga.com (403), Intel-Newsroom (404). Ersatz jeweils vermerkt.

**Legende Zugriff:** O = Original geöffnet (Seite, PDF, Gesetzestext, API) · M = Maschinentranskript mit Audio-Zeitmarken · Z = Zweitquelle (Bericht über das Original) · S = nur Suchauszug.

## Zusammenfassung

- **89 Aussagen geprüft: 79 ok · 9 zu stark · 1 falsch · 0 unbelegt.**
- **Rot (falsch):** Kenia, „The one price that seemed to move was land." In der Studie stiegen auch die Löhne, und zwar deutlicher belegt als der Bodenpreis (Boden +9 bis 14 %, nicht signifikant). Die Aussage ist die Brücke ins Bodenkapitel, aber nicht die Kernthese des Films; eine Zeile tauschen genügt (Nr. 1 unten).
- **Pflicht-Änderungen (7):** Kenia Boden (falsch), Kenia „shops and farms", Schweiz „about sixty francs" (enthält VOC-Abgabe), Norwegen „strict rule", Sacks „former A.I. adviser" (ist weiter Trumps PCAST-Co-Vorsitzender), CRS „no A.I. effect", Maricá „more than seventy thousand" (nach Kürzung im Nov. 2026 nicht mehr belegbar).
- **Empfohlen (3 leicht zu stark + 3 Feinschliffe):** Sicherheitsnetz-Kausalsatz, „extra money flows", „would have to be taken"; dazu „nearly seventy million" → „about", Dell-Paar, „town" → „city".
- **Neu seit dem Faktenzettel (relevant für Text oder Beschreibung):** Trump Accounts jetzt rund 72 Mio. (CNBC 11.12., Zahl von Brad Gerstner), rund 4 Mio. Konten in zehn Tagen beansprucht → Dell-Quote „over 90 %" am Upload-Tag neu prüfen · Anthropic-Mitgründer Tom Brown verschenkt am 11.12. persönliche Anthropic-Aktien an fast 20 Mio. Kinder über Trump Accounts (Anthropic-Börsengang im November) → Offenlegung, weil der Film zum Abholen der Konten aufruft · Sacks wirft Anthropic-Chef Amodei am 12.12. „regulatory capture" vor (All-In Folge 300) → Offenlegung · Schweizer CO₂-Abgabe: heute gehen 55 % zurück, nicht „rund zwei Drittel" · Virginia: der Bericht vom 2.1.2026 nennt 1,9 Mrd. $ (Staat + Kommunen), nicht 1,6.
- **Clips:** Alle vier Wortlaute stimmen (C4b mit offiziellem Transkript, C4a/C2b/C2c mit Maschinentranskript). Zeitmarken in `clips.json` passen nur teilweise: C2c-Out zu spät (enthält 3 s des Folgesatzes), C2b-In zu spät (schneidet „it was" ab), C4a-Out vermutlich 3 s zu früh. Video-Zeitmarken sind aus der Cloud nicht prüfbar.
- **Abgleich mit `zweitpruefung.md` (16:42):** zwei Widersprüche geklärt, Details im vorletzten Abschnitt „Abgleich". RAND „highly vulnerable" steht wörtlich auf der RAND-Berichtsseite (bleibt ok). Der Cowen-Clip ist nicht montiert: die vier Sätze stehen im offiziellen Transkript direkt hintereinander. Der dort vorgeschlagene Kenia-Ersatz („The only price that hinted at a rise was land.") wäre weiter falsch, weil auch die Löhne stiegen.
- **Personen (Stand 12.12.):** kein aktueller Skandal bei Cowen, Sacks, Stoltenberg oder Dell. Offenlegungspflichtig: Cowen sitzt im Economic Advisory Council von Anthropic; Sacks steht in einem offenen Streit mit Anthropic und hält über Craft Ventures Hunderte KI-Beteiligungen.

---

## (1) Muss geändert werden

| # | Prio | Original (vo-v2-hoerfassung) | Ersatz (exakt) | Grund | Quelle |
|---|---|---|---|---|---|
| 1 | **Pflicht · falsch** | The one price that seemed to move was land. | The prices that seemed to move were wages and land. | Studie: „We find some evidence of higher wages"; bei Nicht-Empfängern +0,19 USD PPP je Stunde auf 0,70 Basis, signifikant auf 10-%-Niveau; „strongly suggestive of positive local wage effects". Boden: „positive and economically meaningful (at 9–14%), but not significant", Pachtpreise ohne Effekt. „The one price" ist damit falsch. | Egger, Haushofer, Miguel, Niehaus, Walker, Econometrica 90(6), Nov. 2022, S. 2627 f., https://par.nsf.gov/servlets/purl/10445626 (O) |
| 2 | **Pflicht · zu stark** | Prices rose a tenth of a percent: shops and farms simply made more. | Prices rose a tenth of a percent: shops and workshops simply sold more. | 0,1 % stimmt („Average price inflation is 0.1%"). Aber: „Revenue gains are concentrated in the retail and manufacturing sectors"; für Höfe ist kein Mehr-Output belegt. Mechanismus laut Studie: Verkäufe stiegen ohne Investitionen, vermutlich freie Kapazität („slack"). | dto., S. 2605–2607 und 2623 (O) |
| 3 | **Pflicht · zu stark (zusammengelegt)** | Switzerland does it with the air: a fee on carbon, mostly paid back, the same amount to every resident, baby or grandmother. About sixty francs a year. | Switzerland does it with the air: fees on carbon and solvents, mostly paid back, the same amount to every resident, baby or grandmother. About sixty francs a year. | Die 61,80 Fr. (2026) und 57 Fr. (2027) stammen „von der CO₂- und der VOC-Abgabe" (VOC = Lösungsmittel). Nur CO₂ wären grob 50 Fr. (Schätzung; VOC-Anteil früherer Jahre 80 bis 115 Mio. Fr., nur Suchauszug). „mostly paid back" hält: 55 % der CO₂-Einnahmen gehen an Bevölkerung und Wirtschaft, die VOC-Abgabe ganz. | EGK-Merkblatt 2026, https://www.egk.ch/egk/downloads/ipr/merkblatt_umweltabgaben_2026_de.pdf (O) · BAFU 19.10.2026, https://www.bafu.admin.ch/de/co2abgabe2027 (O) · BAFU, https://www.bafu.admin.ch/de/co2-abgabe-private (O) |
| 4 | **Pflicht · zu stark** | And only after decades of saving, under a strict rule: spend no more than the expected return. | And only after decades of saving, under a simple rule: over time, spend no more than the expected return. | Die Handlungsregel gilt „über die Zeit" und erlaubt bewusst Abweichungen; 2020 lag die Entnahme bei 4,2 % des Fonds (Regierung: im Einklang mit der Regel). „strict" stimmt nicht. | Finans Norge 7.10.2026, https://www.finansnorge.no/artikler/2026/10/oljepengebruk-som-forventet/ (O) · 2020: https://www.tu.no/artikler/regjeringen-bryter-handlingsregelen-vil-bruke-nesten-420-oljemilliarder-i-ar/491964 (S) |
| 5 | **Pflicht · zu stark (Zeitwort)** | But doesn't that hand A.I. to the government? David Sacks, Trump's former A.I. adviser, warned that nationalizing A.I. would "accelerate the corporate-government fusion we're already sliding toward." | But doesn't that hand A.I. to the government? David Sacks, a tech adviser to President Trump, warned that nationalizing A.I. would "accelerate the corporate-government fusion we're already sliding toward." | „former" führt in die Irre: KI- und Krypto-Beauftragter nur bis 26.3.2026, aber seit 23.1.2025 bis heute Co-Vorsitzender des Präsidentenrats für Wissenschaft und Technologie (PCAST); auch zur Zeit des Zitats (5.6.2026). Kürzere Alternative: „Trump's former A.I. czar". Zitat selbst wörtlich korrekt. | Wikipedia, https://en.wikipedia.org/wiki/David_Sacks (O) · https://www.crowdfundinsider.com/2026/03/269428-david-sacks-transitions-from-white-house-crypto-and-ai-czar-to-co-chair-of-presidents-science-and-technology-council/ (S) · X-Post: https://x.com/DavidSacks/status/2062945826935284011 (O über fxtwitter) |
| 6 | **Pflicht · zu stark** | So far, most evidence shows no A.I. effect on jobs. | So far, most evidence shows no broad A.I. effect on jobs. | CRS: „Most evidence, thus far, does not indicate an impact of AI on labor markets" – im selben Absatz aber: niedrigere Beschäftigung junger Leute in KI-nahen Berufen, „Employment has taken an especially large dip for early-career software developers." „shows no effect" ist stärker als „does not indicate". Bildtext mitändern. | CRS R49520, Jane G. Gravelle, 18.11.2026, S. 4, https://www.everycrsreport.com/files/2026-11-18_R49520_89f5bd00177f068d1c0bfa42cffcb1cfe4d0f36c.pdf (O, Spiegel; Original congress.gov/crs-product/R49520) |
| 7 | **Pflicht · zu stark (veraltet)** | More than seventy thousand lower-income residents get a sum of it every month, paid from oil royalties. | Tens of thousands of lower-income residents get a sum of it every month, paid from oil royalties. | Sept. 2026: „pouco mais de 70 mil" (Bürgermeister Quaquá: „Tinha 90, hoje tem 70"). Am 12.11.2026 strich die Stadt weitere „cerca de 3 mil famílias" (bei rund 2,3 Empfängern je Familie mehrere Tausend Personen). Eine neue Gesamtzahl ist nicht veröffentlicht; „more than seventy thousand" ist für den 15.12. nicht mehr belegbar. | Maricá Info 8.9.2026, https://maricainfo.com/noticias-de-marica/quaqua-diz-ter-cortado-20-mil-beneficios-da-mumbuca-apos-pente-fino/ (O) · Prefeitura de Maricá 12.11.2026, https://www.marica.rj.gov.br/noticia/prefeitura-de-marica-orienta-familias-apos-revisao-da-renda-basica-de-cidadania (O) |
| 8 | empfohlen · leicht zu stark (Kausalität) | Shrink the wage, and the safety net shrinks too. | Shrink the wage, and the money for the safety net shrinks too. | Lohnabgaben finanzieren Social Security und Medicare; die Leistungen sinken nicht automatisch mit dem Lohn, sondern erst, wenn die Treuhandfonds leer sind. | RAND PE-A4392-3, 31.8.2026 (O); CRS R49520 (O) |
| 9 | empfohlen · leicht zu stark (Tendenz als Gesetz) | The next line on your statement has a minus sign: rent. It decides what every other line is worth, because extra money flows to whatever can't be made more of. | The next line on your statement has a minus sign: rent. It decides what every other line is worth, because extra money tends to flow to whatever can't be made more of. | Bodenrente ist eine Tendenz, kein Gesetz; der Film zeigt mit Kenia selbst, dass zusätzliches Geld nicht automatisch in Preise fließt. | Fack 2006 (O); Egger et al. 2022 (O) |
| 10 | empfohlen · leicht zu stark (Meinung als Gewissheit) | Ask later, and the same share would have to be taken. | Ask later, and the same share might have to be taken. | Später ginge auch ein Kauf zum Marktpreis (Bridgewater: Kauf mit Token-Steuer oder Steuergutschriften). „would have to" ist eine Prognose. | Bridgewater 4.8.2026 (O) |

**Feinschliff, kein Fehler (freiwillig):**

- „By the government's count, nearly seventy million accounts have already been set up for American children." → „By the government's count, about seventy million accounts have already been set up for American children." Weißes Haus 1.12.: „Nearly 70 million accounts now exist"; CNBC 11.12.: „Roughly 72 million" (laut Brad Gerstner, nicht Regierung). „about" hält bei beiden Zahlen.
- „Michael Dell put billions into children's accounts, and more than nine in ten of his gifts still wait to be claimed." → „Michael and Susan Dell put billions into children's accounts, and more than nine in ten of their gifts still wait to be claimed." (Die Spende ist vom Ehepaar.)
- „A town in Brazil found the money in oil." → „A city in Brazil found the money in oil." (Maricá hat rund 197.000 Einwohner.)
- „Left alone, that thousand could grow to about twenty-four thousand by retirement." → „Left alone, that thousand could grow to about twenty-four thousand in today's money by retirement." Die Zahl ist inflationsbereinigt (5 % real über 65 Jahre); im Bild steht das, im Ton nicht. Wer nur hört, vergleicht sonst mit Bessents nominalen „über 600.000 $". (Hinweis aus `zweitpruefung.md`, von mir nachgerechnet.)

**Im Bild und in `clips.json` mitändern:**

- Zeile 1, Bildtext „No A.I. effect on jobs so far" → „No broad A.I. effect on jobs so far (CRS, Nov. 2026)".
- Zeile 2, „~70 million accounts created · White House pool report / CNBC, 1 Dec 2026" → „~70 million accounts (White House, 1 Dec 2026; ~72 million per CNBC, 11 Dec)".
- Weg 1, „Virginia ~$1.6 bn … (Virginia Tax Commissioner Jan. 2026)": Der Bericht vom 2.1.2026 nennt 1,9 Mrd. $ für FY2025 (Staat + Kommunen, von den Betreibern selbst gemeldet). Entweder „Virginia ~$1.9 bn" (Summe dann ~4,4 Mrd. $, Sprechtext „about four billion" bleibt ok) oder für 1,6 Mrd. $ den Staatsanteil mit eigener Quelle nennen.
- Bridgewater: Bedingung einblenden: „35 % token tax: ~$150 bn in 2027, up to ~$600 bn by 2030 (Bridgewater estimate)".
- Schweiz: „CHF 61.80 per person 2026, CHF 57 in 2027 (CO₂ + VOC levies; EGK/BAFU)".
- Clip C4a Rollenzeile „Former White House A.I. adviser" → „Co-chair, President's Council of Advisors on Science and Technology · former White House A.I. & crypto czar".
- Clip C4b: Datum einblenden („Jan 2025"), Rolle „Economist, George Mason University".
- Clip-Zeitmarken nach Abschnitt (4) korrigieren (C2c Out ≈ 08:17, C2b In ≈ 08:25, C4a Out ≈ 39:50; alles Audio-Zeit, im Video ±10 s prüfen).

---

## (2) Für die Beschreibung

### Offenlegung (Pflicht)

Textvorschlag (Englisch, für die Beschreibung):

> Disclosure: This film was researched and written with the help of Claude, an AI model made by Anthropic. Economist Tyler Cowen, quoted in this film, is a member of Anthropic's Economic Advisory Council. The All-In episode (June 13, 2026) and David Sacks' X post (June 5, 2026) quoted here also discuss Anthropic; Sacks is a public critic of Anthropic. On Dec 11, 2026, Anthropic co-founder Tom Brown announced a gift of personal Anthropic shares to children's Trump Accounts; our advice to check for unclaimed accounts is independent of that gift. The milestones for 2030 to 2050 are a scenario, not a forecast.

Begründung:
- **Cowen:** Gründungsmitglied des Anthropic Economic Advisory Council (angekündigt 28.4.2025, steht dort an erster Stelle), https://www.anthropic.com/news/introducing-the-anthropic-economic-advisory-council (O).
- **All-In-Folge:** Titel „Anthropic's Fable Backlash, Nationalizing AI, …"; direkt nach dem Clip spricht Sacks über Amodei („Dario just did an interview where he doubled down", Audio 39:57). Der zitierte X-Post nennt Anthropic und „Dario and Sam" ausdrücklich (O über fxtwitter).
- **Sacks aktuell:** Am 12.12.2026 in All-In Folge 300: „Dario has achieved regulatory capture of Washington" (am selben Tag TIME-Person des Jahres Amodei), https://wisevoter.com/world/us/2026/12/12/sacks-accuses-amodei-regulatory-capture (Z).
- **Tom Brown:** „a gift of our personal Anthropic shares to nearly 20 million American children … Every child born in 2022-2026 will be receiving a gift share through their Trump Accounts", CNBC 11.12.2026, https://www.cnbc.com/2026/12/11/anthropic-trump-accounts.html (O) · Fortune 11.12.2026 (je Kind eine Aktie), https://fortune.com/2026/12/11/dad-little-money-savings-anthropic-cofounder-tom-brown-stock-20-million-kids/ (O) · Brown auf X, https://x.com/NotTomBrown/status/2131402783832056235 (S).
- Optional als Kontext: Sacks und Craft Ventures halten laut New York Times (30.11.2025) Hunderte KI-nahe Beteiligungen, NPR 12.12.2025, https://www.npr.org/2025/12/12/nx-s1-5631823/david-sacks-ai-advisor-investment-conflicts (S). Passt zu seiner Rolle als Gegenstimme zu Staatsanteilen.

### ORIGINAL FOOTAGE (Credits)

- Tyler Cowen on the Dwarkesh Podcast, „Tyler Cowen — The #1 bottleneck to AI progress is humans" (Jan 9, 2025): https://www.youtube.com/watch?v=GT_sXIUJPUo
- David Sacks on the All-In Podcast, „Anthropic's Fable Backlash, Nationalizing AI, Inflation Heats Up & California's Broken Elections" (June 13, 2026): https://www.youtube.com/watch?v=gH4FTjDm9FQ
- Jens Stoltenberg on „In Good Company" by Norges Bank Investment Management, „Jens Stoltenberg: How Norway Built the World's Largest Fund" (June 10, 2026): https://www.youtube.com/watch?v=pwkIyWbE140

### Quellen nach Kapiteln

**Hook und Lohn**
- RAND, Price & Wenger, PE-A4392-3, 31.8.2026 („About two-thirds of federal revenue comes from labor"): https://www.rand.org/pubs/perspectives/PEA4392-3.html
- RAND, Price & Suresh, „Federal Revenue When AI Replaces Labor", RR-A4980-1, 25.8.2026 („highly vulnerable" steht in der Kurzbeschreibung auf dieser Seite, nicht im PDF-Text): https://www.rand.org/pubs/research_reports/RRA4980-1.html
- Congressional Research Service, Gravelle, „Taxing AI: Alternative Approaches", R49520, 18.11.2026: https://www.congress.gov/crs-product/R49520

**Dein Konto**
- 26 U.S.C. § 6434 (1.000 $ für Kinder mit US-Staatsbürgerschaft, geboren 2025 bis 2028, mit Sozialversicherungsnummer): https://www.law.cornell.edu/uscode/text/26/6434
- 26 U.S.C. § 530A (Anlage nur in US-Aktienindexfonds): https://www.law.cornell.edu/uscode/text/26/530A
- U.S. Treasury, 1.10.2026 (automatische Anlage; „must also have their Trump Account claimed to receive the one-time $1,000 seed"): https://home.treasury.gov/news/press-releases/sb0642
- CNBC, 1.12.2026 (Dell: „Over 90% … remain unclaimed"): https://www.cnbc.com/2026/12/01/trump-accounts-unclaimed-donations.html
- CNBC, 11.12.2026 (rund 72 Mio. Konten): https://www.cnbc.com/2026/12/11/anthropic-trump-accounts.html
- Rechnung: 1.000 $ × 1,05^65 ≈ 23.840 $ (Annahme 5 % pro Jahr nach Inflation, keine weiteren Einzahlungen)

**Dein Anteil**
- Maricá: Maricá Info 11.5.2026, https://maricainfo.com/2026/05/11/marica-faz-recadastramento-do-mumbuca-para-mais-de-70-mil-beneficiarios-saiba-mais.html · Prefeitura 12.11.2026, https://www.marica.rj.gov.br/noticia/prefeitura-de-marica-orienta-familias-apos-revisao-da-renda-basica-de-cidadania · Fonds, https://fundosoberano.marica.rj.gov.br/
- Intel-Beteiligung, 22.8.2025: https://www.engadget.com/big-tech/the-us-government-is-taking-a-10-percent-stake-in-intel-205047622.html
- Georgia: Good Jobs First, Okt. 2026: https://goodjobsfirst.org/wp-content/uploads/2026/10/Georgias-Data-Center-Boom-Hidden-School-Costs.pdf
- Virginia: Biennial Data Center Retail Sales and Use Tax Exemption Report, 2.1.2026: https://rga.lis.virginia.gov/Published/2026/RD40
- Texas: Texas Tribune, 8.4.2026: https://www.texastribune.org/2026/04/08/texas-data-centers-sales-tax-break-billion-dollars/
- CoolIT: Fortune, 29.3.2026: https://fortune.com/2026/03/29/kkr-coolit-checks-employee-ownership-payout-private-equity/
- Bridgewater, 4.8.2026: https://www.bridgewater.com/research-and-insights/our-thoughts-on-what-is-likely-the-most-important-policy-decision-of-our-lifetime
- David Sacks auf X, 5.6.2026: https://x.com/DavidSacks/status/2062945826935284011
- S. 4825, American A.I. Sovereign Wealth Fund Act, 18.6.2026: https://www.govinfo.gov/content/pkg/BILLS-119s4825is/html/BILLS-119s4825is.htm

**Minus: Miete und Boden**
- Fack, Labour Economics 13(6), 2006: https://ideas.repec.org/a/eee/labeco/v13y2006i6p747-771.html
- Egger et al., Econometrica 90(6), 2022: https://par.nsf.gov/servlets/purl/10445626
- Danmarks Statistik, 2.12.2025: https://www.dst.dk/nyt/50054
- Schweiz: BAFU 19.10.2026, https://www.bafu.admin.ch/de/co2abgabe2027 · EGK-Merkblatt 2026, https://www.egk.ch/egk/downloads/ipr/merkblatt_umweltabgaben_2026_de.pdf

**Summe**
- Alaska 2026: Alaska Beacon, 30.9.2026, https://alaskabeacon.com/2026/09/30/permanent-fund-dividends-will-be-distributed-to-alaskans-starting-this-week/
- Norwegen, Haushalt 2027: Finans Norge, 7.10.2026, https://www.finansnorge.no/artikler/2026/10/oljepengebruk-som-forventet/ (Umrechnung: 608 Mrd. NOK ÷ 5,64 Mio. Einwohner ÷ 9,91 NOK/$ am 11.12.2026 ≈ 10.900 $)
- Tax Foundation (Bunn, Muresianu), Fortune, 5.6.2026: https://fortune.com/2026/06/05/sam-altman-vinod-khosla-ai-tax-wrong-tax-foundation/

**Entscheiden**
- H.R. 10044, AI Tax and Work Protection Act, 6.8.2026: https://www.govinfo.gov/content/pkg/BILLS-119hr10044ih/html/BILLS-119hr10044ih.htm
- S. 4825 (s. o.)

---

## (3) Vollständige Aussagentabelle

| # | Aussage (vo-v2-hoerfassung) | Status | Befund | Quelle (Datum) | Zugriff |
|---|---|---|---|---|---|
| K1 | „Your money in twenty fifty, if we get A.I. right, arrives on a statement like this." | ok | Szenario-Rahmen, hörbar markiert | – | – |
| K2 | Lohn kleiner, weniger Stunden, „Machines did the rest." | ok | Szenario 2050 | – | – |
| K3 | „the total at the bottom is bigger than your paycheck today" | ok | Szenario 2050 | – | – |
| K4 | „Most of what the U.S. government collects comes from taxing work." | ok | RAND: „About two-thirds of federal revenue comes from labor" | RAND PE-A4392-3, 31.8.2026 | O |
| K5 | „Shrink the wage, and the safety net shrinks too." | zu stark | Finanzierung schrumpft, Leistungen nur indirekt (Treuhandfonds) → Nr. 8 | RAND; CRS R49520 | O |
| K6 | „a newborn can now get a slice of the stock market, paid for by the government" | ok | 1.000 $ vom Finanzministerium, Anlage in US-Indexfonds; Start 4.7.2026; „can" deckt Bedingungen ab | § 6434, § 530A; Treasury 1.10.2026 | O |
| K7 | „The slice is small." | ok | 1.000 $ | dto. | O |
| K8 | „The big money would have to come from the machines themselves." | ok | These des Films | – | – |
| K9 | „In the good version, your wage is still there …" | ok | Szenario, markiert | – | – |
| K10 | Lohnzettel: „income tax, Social Security, Medicare" | ok | Einkommensteuer-Abzug und FICA (Social Security, Medicare) | CRS R49520; RAND | O |
| K11 | „Taxes on work bring in about two-thirds of what the U.S. government collects." | ok | wörtlich gedeckt („about two-thirds") | RAND PE-A4392-3, 31.8.2026 | O |
| K12 | „In simulations, that money is "highly vulnerable" to A.I. that replaces workers." | ok | „Simulation results indicate that federal revenue is highly vulnerable to labor-displacing AI." Der Satz steht in der Kurzbeschreibung auf der RAND-Seite des Berichts (zweimal geprüft: Abruf-Tool und Exaktsuche des ganzen Satzes, Treffer rand.org). Im PDF-Text steht laut `zweitpruefung.md` nur „directly vulnerable" (Tab. 3); in der Beschreibung daher die HTML-Seite verlinken, nicht das PDF. | RAND RR-A4980-1, 25.8.2026, https://www.rand.org/pubs/research_reports/RRA4980-1.html | O (Seite) + S |
| K13 | „So far, most evidence shows no A.I. effect on jobs." | zu stark | CRS: „does not indicate an impact", plus Ausnahmen (junge Beschäftigte, Einsteiger in der Softwareentwicklung) → Nr. 6 | CRS R49520, 18.11.2026, S. 4 | O |
| K14 | „That leaves time to build lines that don't depend on work." | ok | Schlussfolgerung | – | – |
| K15 | „The next one on your statement already exists." | ok | Trump Accounts existieren | Treasury 1.10.2026 | O |
| K16 | „Money that has grown in your name for years, spread across hundreds of companies." | ok | Szenario; Gesetz schreibt US-Aktienindexfonds vor (S&P 500 = 500 Firmen) | § 530A | O |
| K17 | „Today, that line has begun in America." | ok | Start 4.7.2026 | Pool-Bericht 1.12.2026; Treasury | O |
| K18 | „By the government's count, nearly seventy million accounts have already been set up for American children." | ok | Weißes Haus 1.12.: „Nearly 70 million accounts now exist — more than 60 million created through automatic enrollment"; CNBC 11.12.: „Roughly 72 million" (Gerstner) → Feinschliff „about" | https://forth.news/lists/whpool/ChbL44mTnHbE4kHvTYZ6f (1.12.); CNBC 11.12.2026 | O (Spiegel des Pool-Berichts) |
| K19 | „American babies born now get a thousand dollars to start, if their parents claim it." | ok | geboren nach 31.12.2024 und vor 1.1.2029, US-Staatsbürger, Sozialversicherungsnummer; Treasury: Konto muss beansprucht werden | § 6434; Treasury 1.10.2026 | O |
| K20 | „Left alone, that thousand could grow to about twenty-four thousand by retirement." | ok | 1,05^65 × 1.000 $ ≈ 23.840 $; Annahme steht im Bild; nach 18 gelten IRA-Regeln | eigene Rechnung | – |
| K21 | „if you're already grown, you missed the start" | ok | Konten nur für unter 18, Startgeld nur Jahrgänge 2025 bis 2028 | § 530A, § 6434 | O |
| K22 | „Tyler Cowen expects A.I. to be impressive, and the money to come slowly" | ok | Clip Jan. 2025; Haltung unverändert (rund 0,5 Prozentpunkte, langsame Verbreitung, Rückblick Okt. 2026). Offenlegung Anthropic-Beirat → Beschreibung | dwarkesh.com; marginalrevolution.com 29.10.2026 | O |
| K23 | CLIP C4b Cowen | ok | wortgleich mit offiziellem Transkript, siehe (4) | https://www.dwarkesh.com/p/tyler-cowen-4 | O |
| K24 | „Half a point sounds like nothing. Over decades, it's enormous." | ok | Cowens eigene Einordnung; 1,005^40 ≈ +22 % | dto. | O |
| K25 | „A town in Brazil found the money in oil." | ok | Maricá lebt von Öl-Förderabgaben; rund 197.000 Einwohner → „city" genauer (Feinschliff) | Americas Quarterly | S |
| K26 | „people shop with a currency that works nowhere else: the mumbuca" | ok | Mumbuca nur in Maricá ausgebbar | Maricá Info 11.5.2026; JFI-Evaluation | O |
| K27 | „More than seventy thousand lower-income residents get a sum of it every month" | zu stark | Sept. 2026 „pouco mais de 70 mil", danach Nov. 2026 rund 3.000 Familien gestrichen; keine neue Gesamtzahl → Nr. 7. R$ 230 im Monat, Familieneinkommen bis 3 Mindestlöhne ✓ | Maricá Info 8.9. und 12.11.2026; Prefeitura 12.11.2026 | O |
| K28 | „paid from oil royalties" | ok | Programm aus dem Stadthaushalt, der zu rund 72 % aus Öl-Abgaben besteht (vereinfacht korrekt) | https://americasquarterly.org/article/brazils-hidden-basic-income-experiment/ | S |
| K29 | „The town did this itself." | ok | städtisches Programm | Prefeitura | O |
| K30 | „It isn't for everyone" | ok | CadÚnico, Wohnsitz, Einkommen bis 3 Mindestlöhne | Maricá Info 11.5.2026 | O |
| K31 | „the list has been cut before" | ok | 2025 rund 15.000; Sept. 2026 „Eu cortei 20.000 bolsas"; Nov. 2026 rund 3.000 Familien | Maricá Info 8.9.2026; Prefeitura 12.11.2026 | O |
| K32 | „But it pays, every month." | ok | monatlich 230 Mumbucas | Maricá Info 12.11.2026 | O |
| K33 | „When the public pays in, it should get shares back, as Washington did with Intel." | ok | Aug. 2025: 8,9 Mrd. $ (CHIPS-Zuschüsse + Secure Enclave) → 9,9 % an Intel | Engadget 22.8.2025 (zitiert Intel-Mitteilung) | Z |
| K34 | „Georgia, Virginia and Texas alone already give up about four billion dollars a year in tax breaks for data centers." | ok | Georgia FY2026 1,2 Mrd. $ (Staat 625 + Kommunen 530 Mio.); Virginia FY2025 1,9 Mrd. $ gesamt (1,6 Mrd. $ Staatsanteil laut Berichten); Texas 2026 „at least $1.3 billion" → 4,1 bis 4,4 Mrd. $. Bildzeile Virginia korrigieren | GJF Okt. 2026; Virginia-Bericht 2.1.2026; Texas Tribune 8.4.2026 | O |
| K35 | „it only grows as fast as public money flows in" | ok | Logik | – | – |
| K36 | „one maker of cooling systems for A.I. data centers" | ok | CoolIT, Flüssigkühlung, „went all in on outfitting … AI data centers" | Fortune 29.3.2026 | O |
| K37 | „hundreds of workers, mostly on the factory floor, held a stake" | ok | „around 600 mainly frontline workers" mit Beteiligungsprogramm | dto. | O |
| K38 | „When the company was sold, they received about two hundred forty thousand dollars on average." | ok | „Workers on average received roughly $240,000." Verkauf an Ecolab für 4,75 Mrd. $, Abschluss 2.7.2026 | Fortune 29.3.2026 (O); Ecolab 10-Q (S) | O/S |
| K39 | „One called it "life-changing."" | ok | Ibrahim Ibitoye: „… it's life-changing" | Fortune 29.3.2026 | O |
| K40 | „tokens, the units A.I. sells its work in" | ok | Abrechnung je Token; CRS: „tokens measure the inputs and outputs of AI" | CRS R49520 | O |
| K41 | „Bridgewater … estimates it could raise hundreds of billions a year within a few years." | ok | „a 35% token tax could raise roughly $150 billion in 2027 and could scale to $600 billion by 2030"; Bedingung 35 % ins Bild | Bridgewater 4.8.2026 | O |
| K42 | „It proposes using that money to buy stakes in A.I. companies for every citizen, "on an equal footing to every investor."" | ok | Empfehlung Nr. 2 („Citizens should have equity …"), finanziert aus „either token tax revenue or tax credits"; Zitat wörtlich (Satz geht weiter: „who owns stock in the companies") | dto. | O |
| K43 | „David Sacks, Trump's former A.I. adviser" | zu stark | Beauftragter bis 26.3.2026, aber weiter PCAST-Co-Vorsitzender → Nr. 5 | Wikipedia; Berichte März 2026 | O/S |
| K44 | Sacks: „accelerate the corporate-government fusion we're already sliding toward" | ok | X-Post 5.6.2026, 17:13 UTC: „Nationalization of AI will accelerate the corporate-government fusion we're already sliding toward." | https://x.com/DavidSacks/status/2062945826935284011 | O (fxtwitter) |
| K45 | „He rejects Bernie Sanders' plan to give the public half of the biggest A.I. companies." | ok | All-In 13.6.: „I'm not in favor of Bernie's proposal because it's a straight-up confiscation of property"; S. 4825: Steuer in Aktien bis 50 % bei Firmen über 200 Mio. $ KI-Umsatz | podscripts (M); govinfo (O) | M/O |
| K46 | „Not the goal, though:" + CLIP C4a | ok | wortgleich mit Maschinentranskript, siehe (4) | podscripts | M |
| K47 | Vier Tests (gleiche Rechte, Auszahlung per Gesetz, automatisch, unabhängiger Vorstand) | ok | Vorschlag des Films, als solcher erkennbar | – | – |
| K48 | „Voluntary gifts are a start, but only a rule reaches everyone." | ok | Meinung; passt zu Dell- und Brown-Spenden (freiwillig, nur bestimmte Jahrgänge) | CNBC 11.12.2026 | O |
| K49 | „because extra money flows to whatever can't be made more of" | zu stark | Tendenz als Gesetz → Nr. 9 | Fack 2006; Egger 2022 | O |
| K50 | „One French study found that most of each extra euro of housing aid ended up in higher rents." | ok | „one additional euro of housing benefit leads to an increase of 78 cents in the rent paid by new benefit claimants" (Stand 2006, neue Bezieher) | Fack, Labour Economics 2006 | O |
| K51 | „In Kenya, a charity handed out cash worth more than fifteen percent of the local economy." | ok | „The implied fiscal shock was over 15 percent of local GDP"; GiveDirectly, rund 1.000 $ an über 10.500 Haushalte (2014 bis 2017) | Egger et al. 2022 | O |
| K52 | „Prices rose a tenth of a percent" | ok | „Average price inflation is 0.1%" | dto. | O |
| K53 | „shops and farms simply made more" | zu stark | Zuwächse in Handel und Herstellung, nicht bei Höfen belegt → Nr. 2 | dto., S. 2623 | O |
| K54 | „The one price that seemed to move was land." | **falsch** | Löhne stiegen ebenfalls (deutlicher belegt), Boden nicht signifikant → Nr. 1 | dto., S. 2627 f. | O |
| K55 | „You can build more homes, but not more ground where people want to live." | ok | allgemein; Studie: „land … in relatively fixed supply" | dto. | O |
| K56 | „Denmark taxes land." | ok | grundskyld, 23,7 Mrd. Kronen 2025 | Danmarks Statistik 2.12.2025 | O |
| K57 | „Homeowners there pay most of it" | ok | „Heraf betalte boligejerne 14,2 mia. kr. … svarende til 59,9 pct." (Mietshäuser, Landwirtschaft, Gewerbe getrennt: 40,1 %) | dto. | O |
| K58 | „a fee on carbon, mostly paid back" | ok | 55 % der CO₂-Einnahmen an Bevölkerung und Wirtschaft, 45 % Gebäudeprogramm u. a.; gilt für Brennstoffe, nicht Treibstoffe | BAFU | O |
| K59 | „the same amount to every resident, baby or grandmother" | ok | über die Krankenkassenprämie an alle Grundversicherten mit Wohnsitz in der Schweiz | EGK-Merkblatt 2026 | O |
| K60 | „About sixty francs a year." | zu stark | Betrag enthält VOC-Abgabe → Nr. 3 | EGK 2026; BAFU 19.10.2026 | O |
| K61 | „Use little, and you come out ahead." | ok | Lenkungsabgabe mit Pro-Kopf-Rückgabe; EGK: „Wer umweltfreundlich handelt, wird entlastet" | EGK 2026 | O |
| K62 | „Today's examples say: not yet." | ok | Wertung, gestützt durch Alaska/Norwegen | – | – |
| K63 | „Alaska's yearly oil check is welcome, but it's not a living." | ok | 2026: 1.000 $ Dividende + 200 $ Energiezuschlag = 1.200 $ | Alaska Beacon 30.9.2026; ADN 19.9.2026 | S |
| K64 | „Norway's newest budget takes about eleven thousand dollars per resident from its oil fund: for the state, not for people." | ok | Haushalt 2027: 608 Mrd. NOK (2,7 % des Fonds) ÷ 5,64 Mio. ÷ 9,91 NOK/$ ≈ 10.900 $. Hinweis: das ist die übliche strukturelle Größe; die tatsächliche Überweisung liegt bei rund 562 Mrd. NOK ≈ 10.000 $ (nur Suchauszug). Budgeteinigung Anfang Dez. ohne mehr Ölgeld (S) | Finans Norge 7.10.2026 (O); Norges Bank 11.12.2026 (O); SSB 01222 (O) | O/S |
| K65 | „only after decades of saving" | ok | Fonds seit 1990, erste Einzahlung 1996; NBIM: „30th anniversary" | NBIM-Videobeschreibung | Z |
| K66 | „under a strict rule: spend no more than the expected return" | zu stark | Regel gilt über die Zeit, Abweichungen erlaubt (2020: 4,2 %) → Nr. 4 | Finans Norge; tu.no | O/S |
| K67 | „The finance minister remembers how unpopular that was" | ok | Stoltenberg Finanzminister seit 4.2.2025, im Dez. 2026 weiter im Amt (Haushaltsdebatte 7.12.); im Clip: „I remember that well, because that was 10 years I was the prime minister" | snl.no, regjeringen.no (S); podscripts (M) | S/M |
| K68 | CLIP C2b Stoltenberg | ok | wortgleich mit Maschinentranskript; Hinweis: bis 2017 lag der Satz bei 4 %, nicht 3 % | podscripts | M |
| K69 | „So an A.I. share starts small: for years, a top-up, not a living." | ok | Folgerung aus Norwegen/Alaska | – | – |
| K70 | „Investors give up a slice of the companies, and A.I. gets a bit more expensive" | ok | Folgen der beschriebenen Modelle (Verwässerung bei Anteilen gegen öffentliches Geld, Token-Steuer verteuert Nutzung) | Bridgewater; S. 4825 | O |
| K71 | „one tax think tank warns that would slow its adoption" | ok | Tax Foundation: „Specific taxes on tokens or compute would simply be counterproductive, penalizing the adoption of new technology." | Fortune 5.6.2026 (Bunn, Muresianu) | O |
| K72 | „In return, everybody owns part of what A.I. builds." | ok | Szenario | – | – |
| K73 | Etappen 2030, 2035, 2040, 2050 | ok | als „In the good version" markiert; in der Beschreibung als Szenario kennzeichnen | – | – |
| K74 | „Then the share line stays blank. Rent eats into a shrinking wage. And the gains go to whoever owns the machines." | ok | Gegenszenario, als Frage eingeleitet | – | – |
| K75 | „In the good version, yes. … From four lines working together" | ok | Szenario | – | – |
| K76 | „Today, the public still pays in, with tax breaks and grants." | ok | Steuernachlässe für Rechenzentren (K34), CHIPS-Zuschüsse (K33) | s. dort | O |
| K77 | „Ask later, and the same share would have to be taken." | zu stark | Prognose als Gewissheit → Nr. 10 | Bridgewater | O |
| K78 | „Norway's finance minister says their fund was a choice:" + CLIP C2c | ok | wortgleich mit Maschinentranskript | podscripts | M |
| K79 | „Decide while the sums still look small. … leave the fund alone in hard years." | ok | Wertung | – | – |
| K80 | „Three chances in the next twelve months." | ok | keine Frist für Dell-Geld gefunden; Gesetzentwürfe verfallen am 3.1.2027 mit dem 119. Kongress (Satz sagt nur „introduced") | Suchergebnisse | S |
| K81 | „check for an unclaimed account" | ok | Konten automatisch angelegt, Abholen per App nötig | Treasury 1.10.2026; CNBC 1.12.2026 | O |
| K82 | „Michael Dell put billions into children's accounts" | ok | „Michael and Susan Dell have already deposited $250 each for 25 million children — $6.25 billion in total"; Dell: „accounts Susan and I funded" → Feinschliff Ehepaar | Pool-Bericht 1.12.2026; CNBC 1.12.2026 | O |
| K83 | „more than nine in ten of his gifts still wait to be claimed" | ok | Dell: „Over 90% of the 25 million investment accounts Susan and I funded remain unclaimed" (1.12.); Fortune 11.12. wiederholt „over 90%". 4 Mio. Konten in zehn Tagen beansprucht → am 15.12. prüfen | CNBC 1.12. und 11.12.2026; Fortune 11.12.2026 | O |
| K84 | „That's free money in a child's name." | ok | Geld liegt laut Pool-Bericht schon auf den Konten | Pool-Bericht 1.12.2026 | O |
| K85 | „When a data center asks your area for a tax break, go to the hearing and ask for a stake in return." | ok | Rat; örtliche Grundsteuer-Nachlässe werden in Sitzungen beschlossen (z. B. Texas, über 1 Mrd. $) | Texas Tribune 17.11.2026 | S |
| K86 | „Bills for a public A.I. fund, and for a token tax that would pay for human jobs, have already been introduced." | ok | S. 4825 (Sanders, 18.6.2026) und H.R. 10044 (Casar, 6.8.2026; Geld für „jobs for which the primary duties are to be carried out by a natural person", keine Aktien) | govinfo | O |
| K87 | „And the first ones are already being written." | ok | Konten, Gesetzentwürfe | s. o. | O |
| K88 | Abo-Aufrufe, Kanalzweck, Kurs-Satz | ok | keine Tatsachenbehauptung; Kurs-Satz im festen Wortlaut | – | – |
| K89 | „Payday, twenty fifty. The total clears the line. …" | ok | Szenario | – | – |

Zählung: 89 Zeilen · ok 79 · zu stark 9 (K5, K13, K27, K43, K49, K53, K60, K66, K77) · falsch 1 (K54) · unbelegt 0.

---

## (4) Clip-Check

YouTube ist aus der Cloud gesperrt (Weiterleitung auf Google-Captcha). Geprüft wurde deshalb gegen Transkripte: offizielles Transkript bei Dwarkesh, sonst Maschinentranskripte von podscripts.co mit Zeitmarken der **Podcast-Audiofassung**. Die YouTube-Fassung kann um einige Sekunden verschoben sein; In/Out am Video ±10 s prüfen. Eingebrannte Untertitel und Musik unter den Clips sind ungeprüft.

| Clip | CLIP-Text im Film | Abgleich | Zeitmarken `clips.json` → Befund | Status | To-do |
|---|---|---|---|---|---|
| **C4b** Tyler Cowen · Dwarkesh Podcast, 9.1.2025 · https://www.youtube.com/watch?v=GT_sXIUJPUo | „They'll be smart and they'll be conscientious, that I strongly believe. I think they will boost the rate of economic growth by something like half a percentage point a year. Over 30-40 years, that's an enormous difference. It will transform the entire world." | **wortgleich** mit dem offiziellen Transkript (Sprecherwechsel 00:06:54). Davor fragt Patel nach KIs („The AIs will be even more conscientious"); danach folgt „But in any given year, we won't so much notice it." Die Einordnung „the money to come slowly" ist damit gedeckt. | 00:06:54 bis ca. 00:07:08: Beginn = Transkript-Zeit; Ende im Video setzen, vor „But in any given year". | ok (Wortlaut O) | Datum „Jan 2025" einblenden; Offenlegung Anthropic-Beirat in der Beschreibung |
| **C4a** David Sacks · All-In Podcast, 13.6.2026 · https://www.youtube.com/watch?v=gH4FTjDm9FQ | „However, I do have sympathy for where it's coming from, and I understand and could support some sort of more voluntary means of allowing the public to participate in this." | **wortgleich** mit Maschinentranskript. Audio: 39:39,3 „However, I do have sympathy …" bis 39:50,1 „… participate in this." Davor (39:31 bis 39:39): „Well, I'm not in favor of Bernie's proposal because it's a straight-up confiscation of property … You just can't do that." Danach (39:50): „Wow. Here's the reason why. You've got all these AI CEOs … Dario just did an interview where he doubled down." | 00:39:37 bis 00:39:47 → laut Audio 39:39 bis 39:50. Mit 39:47 fehlt vermutlich „… participate in this." | ok (Wortlaut M) | Out ≈ 39:50 (Audio) setzen und im Video prüfen; nichts nach „participate in this" nehmen (Anthropic/Amodei); Rollenzeile ändern (s. o.) |
| **C2b** Jens Stoltenberg · NBIM „In Good Company", 10.6.2026 · https://www.youtube.com/watch?v=pwkIyWbE140 | „it was extremely controversial that we didn't spend more because then 3% of a small fund was not a big amount of money. Now 3% of big fund is a big amount of money" | **wortgleich** mit Maschinentranskript. Audio: 08:21,0 „But in the beginning, and I remember that well, because that was 10 years I was the prime minister," · 08:25,4 „it was extremely controversial …" · 08:34,8 „Now 3% of big fund is a big amount of money and therefore it's more accepted today than some years ago." Der Clip endet mitten im Satz (vor „and therefore …"); Sinn bleibt erhalten. Sachlich: bis 2017 galt 4 %, nicht 3 %; Stoltenberg spricht vereinfacht. | 00:08:27 bis 00:08:38 → laut Audio beginnt der Satz bei 08:25,4; mit 08:27 fehlt „it was extremely …". | ok (Wortlaut M) | In ≈ 08:25, Out ≈ 08:38/39 (vor „and therefore"), oder den ganzen Satz bis ≈ 08:41 nehmen (+2,5 s, Grenze 20 s je Quelle beachten) |
| **C2c** Jens Stoltenberg · dto. | „This is not luck. This is political decisions that enable the fund to become so big." | **wortgleich** mit Maschinentranskript. Audio: 08:11,6 bis 08:16,9; ab 08:16,9 folgt „Now everyone supports this golden rule that we only spend the financial return." | 00:08:12 bis 00:08:20 → Out zu spät: enthält rund 3 s des Folgesatzes, der nicht im CLIP-Text steht. | ok (Wortlaut M), Zeitmarke falsch | Out ≈ 08:17 (Audio); Clip dann ≈ 5,3 s (über der 4-s-Grenze); Gesamtlänge sinkt von 43 s auf ≈ 40 s |

**Nicht im Film, aber in `clips.json`:** C1 Hinton (nicht genutzt), C2a, C3, C3b, C4a-alt, C4c. Für C4a-alt gilt: Wortlaut stimmt mit dem Maschinentranskript (Audio 39:31,1 bis 39:39,3).

### Personen-Check (Stand 12.12.2026)

| Person | Rolle im Film | Aktueller Stand | Folge |
|---|---|---|---|
| Tyler Cowen | Clip C4b, Gegenstimme | Kein Skandal. Debatten: KI-gestützter „Audit" der Forschung von Saez/Zucman (Ende Okt. 2026; Zucman: „a grotesque use of artificial intelligence"), Streit mit KI-Sicherheitsforschern über Fachbegutachtung (11./12.12.2026, nur Aggregatoren). Interessenkonflikt: Mitglied im Economic Advisory Council von Anthropic (seit 28.4.2025). | Offenlegung in der Beschreibung (Pflicht). Clip unberührt. |
| David Sacks | Zitat (X-Post) und Clip C4a | Kein neuer Skandal. Laufende Kritik an Interessenkonflikten (NYT 30.11.2025, NPR 12.12.2025: Hunderte KI-Beteiligungen über Craft Ventures, Ethik-Ausnahmen). Rolle: KI-/Krypto-Beauftragter bis 26.3.2026, weiter PCAST-Co-Vorsitzender. 12.12.2026: wirft Amodei „regulatory capture" vor (All-In Folge 300). | Rollenzeile und Sprechtext korrigieren (Nr. 5); Offenlegung Anthropic-Bezug. Optional Hinweis auf KI-Beteiligungen in der Beschreibung. |
| Jens Stoltenberg | Clips C2b, C2c | Kein persönlicher Skandal. Politischer Streit über die Ethik-Regeln des Ölfonds (Etikkrådet ausgesetzt, Gjedrem-Ausschuss, Aussage zu Atomwaffen-Firmen; Kritik von SV, Rødt, Venstre, LO, Amnesty). In den Epstein-Akten nicht genannt (NRK, Feb. 2026). Finanzminister im Dez. 2026 weiter im Amt. | Keine Änderung; die Clips betreffen die Ausgaberegel, nicht die Ethik. |
| Michael Dell | genannt (Spende) | Kein Skandal im Dezember. Mai 2026: Ethik-Fragen zu einem 9,7-Mrd.-$-Auftrag des Pentagon an Dell nach Trumps „go out and buy a Dell" (betrifft die Firma, Suchauszug). | Keine Änderung. |
| Bernie Sanders | genannt (Gesetz) | Nicht geprüft über den Gesetzestext hinaus (kein Zitat von ihm im Film). | – |
| Ibrahim Ibitoye | „One called it life-changing" (ohne Namen) | Privatperson, Zitat aus Fortune. | – |

---

## Abgleich mit `zweitpruefung.md` (unabhängige Zweitprüfung, 12.12.2026, 16:42)

Die Zweitprüfung kam nach meinem Faktencheck in den Ordner. Ich habe sie gelesen, nicht verändert, und die Widersprüche heute nachgeprüft.

| Punkt | Zweitprüfung | Ergebnis meiner Nachprüfung | Folge |
|---|---|---|---|
| RAND „highly vulnerable" | gelb: kommt weder im PDF noch im Research Brief RBA4392-3 vor; schlägt „directly vulnerable" vor | Der Satz „Simulation results indicate that federal revenue is highly vulnerable to labor-displacing AI." steht auf der RAND-Berichtsseite (Kurzbeschreibung). Geprüft mit Abruf-Tool und mit einer Exaktsuche des ganzen Satzes; beide Male rand.org als Treffer. Dass er im PDF-Text fehlt, ist damit vereinbar. | Bleibt ok. In der Beschreibung die HTML-Seite verlinken. Wer nur das PDF zitieren will, nimmt den Ersatz der Zweitprüfung: „In RAND's scenarios, that money is "directly vulnerable" to A.I. that replaces workers." |
| Cowen-Clip C4b | „montiert", ein paar Sätze zwischen den drei Teilen | Offizielles Transkript (dwarkesh.com) heute erneut geprüft: Cowens Redebeitrag beginnt bei 00:06:54 mit „They'll be smart …", die vier Sätze folgen direkt aufeinander, danach „But in any given year, we won't so much notice it." Der nächste Beitrag von Patel beginnt bei 00:07:27. | Nicht montiert. Keine Änderung, kein Hinweis nötig. |
| Kenia Boden | gelb: Boden nicht signifikant; Ersatz „The only price that hinted at a rise was land." | Die Zweitprüfung prüft nur den Boden. In derselben Studie steigen auch die Löhne (Nicht-Empfänger +0,19 USD PPP je Stunde auf 0,70 Basis, signifikant auf 10-%-Niveau). Ihr Ersatz bliebe falsch („the only price"). | Mein Ersatz Nr. 1 gilt: „The prices that seemed to move were wages and land." |
| Kenia „shops and farms" | nicht beanstandet | Umsatzplus laut Studie im Handel und im verarbeitenden Gewerbe, nicht bei Höfen. | Mein Ersatz Nr. 2 gilt. |
| 24.000 $ | gelb: Annahme nicht hörbar | Rechnung stimmt (1,05^65 ≈ 23,84); die Annahme steht im Bild. | Freiwillig „in today's money" (Feinschliff oben). |
| Sacks „former A.I. adviser" | gelb, Ersatz „Trump's former A.I. czar" | gleicher Befund (PCAST-Co-Vorsitz läuft weiter) | Mein Ersatz Nr. 5 oder dieser; beide halten. |
| Maricá, Schweiz, Norwegen, CRS | grün bzw. nicht geprüft | Kürzung um weitere rund 3.000 Familien am 12.11.2026; Schweizer Betrag enthält die VOC-Abgabe; Ausgaberegel ist nicht „strict"; CRS schränkt selbst ein (junge Beschäftigte) | Meine Pflicht-Änderungen Nr. 3, 4, 6, 7 gelten. |
| Rechenzentren „about four billion" | grün, eher zu niedrig | gleicher Befund (4,1 bis 4,4 Mrd. $) | Keine Änderung; BILD-Zahl Virginia auf 1,9 Mrd. $ (Staat + Kommunen) oder „~$1.6 bn state only" präzisieren. |

---

## Am Upload-Tag (Di 15.12.) neu prüfen

1. Dell-Quote „over 90 % unclaimed" (CNBC/Dell auf X): bei rund 4 Mio. neuen Abholungen in zehn Tagen kann sie unter 90 % fallen. Fällt sie, Satz ändern in „and most of his gifts still wait to be claimed."
2. Zahl der Trump Accounts (heute rund 72 Mio. laut CNBC 11.12.).
3. Maricá: neue Gesamtzahl der Empfänger veröffentlicht?
4. Norwegen: beschlossener Haushalt 2027 (Ölgeld unverändert rund 608 Mrd. NOK?).
5. Clip-Zeitmarken am Video, eingebrannte Untertitel, Musik unter den Clips, Studio-Urheberrechtsprüfung (Content ID).
6. Neue Meldungen zu Cowen, Sacks, Stoltenberg seit dem 12.12.
