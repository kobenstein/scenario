# Endprüfung · #87 The AI Boom Is Skipping Your Paycheck

Stand: 6.12.2026. Prüft die Zahlen aus recherche-roh.md (28.11.2026) gegen Primärquellen oder die beste Zweitquelle.

**Status:**
- **bestätigt**: Wert steht so in der Quelle.
- **präzisiert**: Wert stimmt, aber Messgröße oder Datum muss genauer benannt werden.
- **korrigiert**: neuer Wert.
- **nicht bestätigt**: heute nicht belegbar, nicht verwenden.
- **nicht prüfbar**: Primärquelle gesperrt, keine brauchbare Zweitquelle.
- **neu**: seit 28.11. hinzugekommen.

## Wege und Sperren

- **Gesperrte Primärseiten:** bea.gov und bls.gov geben ENOTFOUND zurück. Schon am 28.11. waren federalreserve.gov, newyorkfed.org und forbes.com gesperrt. Ich habe keine anderen Hosts versucht und die Sperre nicht umgangen. Geprüft habe ich deshalb über Suchauszüge der Primärseiten (BEA-PDF, BLS-Archivseiten, BofA Institute, PNC, Adobe, congress.gov) und, wo nötig, über die beste Zweitquelle.
  - **Bitte an die Hauptsitzung:** Für die Skriptabnahme bea.gov, bls.gov, federalreserve.gov, newyorkfed.org und eia.gov freigeben.
- **Doppelprüfung:** Am 6.12. wurde jede Kernzahl zweimal gesucht. Werte aus der ersten Runde, die ich in der zweiten nicht mehr fand, stehen unten unter „Nicht reproduziert“ und gehen nicht in den Faktenzettel.
- **YouTube:** Metadaten kommen aus der YouTube-Datenschnittstelle (6.12.). Transkripte bekam ich nicht: vidIQ hat 0 Credits bis 19.12.2026, und youtube.com selbst ist gesperrt (Bot-Prüfung). Siehe clips.json.

## Prüftabelle

| Zahl | alt (28.11.) | geprüft (6.12.) | Quelle + Datum | Status |
|---|---|---|---|---|
| BIP Q3 2026 | +4,3 % (2. Schätzung) | +4,3 % annualisiert, 0,9 Punkte über der Vorabschätzung (3,4 %). Q2 lag bei 2,2 %. Schnellstes Quartal seit drei Jahren. | [BEA-PDF gdp3q26-2nd](https://www.bea.gov/sites/default/files/2026-11/gdp3q26-2nd.pdf), 25.11.2026 (Suchauszug) | bestätigt. 3. Schätzung am 23.12. |
| IT-Investitionen | +42 % | Ausrüstung zur Informationsverarbeitung +42 % (annualisiert). Ausrüstung gesamt +21,8 %, stärkster Anstieg außerhalb der Pandemie seit 2011. IT-Ausrüstung und Software trugen ein Drittel des Q3-Wachstums (Rechnung FourWeekMBA). | [EY Q3-2nd](https://www.ey.com/en_us/insights/strategy/macroeconomics/us-gdp), Ende Nov. 2026; [FourWeekMBA](https://fourweekmba.com/ai-tech-equipment-and-software-drove-34-of-q3s-us-growth/) | präzisiert. „IT“ heißt Ausrüstung, nicht alle IT-Ausgaben. Die BEA kennt keine KI-Kategorie. |
| „Beitrag 0,95 Punkte, Rekord seit 1947“ | (Vorrunde, TheStreet) | nicht belegt | – | nicht bestätigt, streichen |
| Reallohn Oktober | real unverändert | Stundenlohn +0,4 % und Preise +0,4 % zum Vormonat, real also ±0. Eine Jahresrate fehlt (Shutdown). | [BLS TED](https://www.bls.gov/opub/ted/2026/real-average-hourly-earnings-for-all-employees-were-unchanged-in-october.htm), 17.11.2026 | bestätigt |
| Arbeitsmarktbericht November | – | Stellen −6.000 (erwartet ca. +90.000). Sept. und Okt. zusammen um −78.000 revidiert. Stundenlohn 38,10 $ (+0,2 % zum Vormonat, +3,0 % zum Vorjahr). Arbeitslosenquote 4,0 %, aber weil die Erwerbsbeteiligung auf 61,8 % sank. Der Lohn liegt den 6. Monat unter der PCE-Inflation. | BLS 4.12.2026 über [StockTitan](https://www.stocktitan.net/articles/november-2026-jobs-report), [Babypips](https://www.babypips.com/news/headline-us-jobs-report-november-2026-payrolls-fall-6000-fed) | neu |
| Typischer Wochenlohn Q3 | – | Median 1.232 $ (+1,5 % zum Vorjahr) bei Verbraucherpreisen +3,5 %. 122,2 Mio. Vollzeitbeschäftigte. Q2: 1.251 $. | [BLS wkyeng_10212026](https://www.bls.gov/news.release/archives/wkyeng_10212026.htm), 21.10.2026 | neu, bestätigt |
| Output vs. Stunden | +3,7 % / +0,1 % | Output +3,7 %, Stunden +0,1 %, Produktivität +3,6 %, Lohnstückkosten −0,7 % (Q3, annualisiert, vorläufig) | [BLS prod2](https://www.bls.gov/news.release/prod2.nr0.htm), 5.11.2026 | bestätigt. Revision am 8.12. Stand schon als Satz in #66, nur als Rückgriff nutzen. |
| BofA: Löhne unten (Okt.) | +4,7 % nach Steuern | Okt.: unten 4,7 %, Mitte 3,8 %, oben 3,4 %. Jobwachstum 1,2 %. | [BofA Employment Report Okt.](https://institute.bankofamerica.com/economic-insights/monthly-employment-report-october-2026.html), 5.11.2026 | bestätigt |
| BofA: Löhne unten (Nov.) | – | Nov.: unten 4,8 %, Mitte 3,8 %, oben 3,4 %. Jobwachstum 1,5 %, Zahlungen von Arbeitslosengeld −9 %. Wortlaut: „reversal in K-shaped wage dynamics that began over the summer is continuing“. | [BofA Employment Report Nov.](https://institute.bankofamerica.com/economic-insights/monthly-employment-report-november-2026.html), Dez. 2026 | neu |
| BofA: Ausgangslage März 2026 | – | Nettolöhne oben +5,6 %, Mitte +2 %, unten +1 %. Größte Lücke seit 2015. | [Bloomberg 9.4.2026](https://bloomberg.com/news/articles/2026-04-09/us-wage-growth-increasingly-k-shaped-with-largest-divide-since-2015) (BofA-Kontodaten, Suchauszug) | neu. Beste Vorher-Zahl für die Wende. |
| BofA: Ausgaben unten | +5,9 % (Okt.) | Untere Einkommen +5,9 % zum Vorjahr, alle Haushalte +5,8 % (Kartenausgaben) | [BofA Consumer Checkpoint Nov.](https://institute.bankofamerica.com/economic-insights/consumer-checkpoint-november-2026.html), 12.11.2026 | bestätigt |
| BofA: Vorbehalt | – | Ein Teil des Plus kann mechanisch sein, weil nach dem OBBBA weniger Steuer einbehalten wird. Auch der Arbeitsmarkt zählt: Wochenlohn-Bezieher wechseln öfter den Job. | [BofA Employment Report Aug.](https://institute.bankofamerica.com/economic-insights/monthly-employment-report-august-2026.html) | neu, gehört in die Einwände |
| PNC-Zitat | „that K-shaped pattern has reversed in 2026“ | Wortlaut bestätigt, weiter: „…with lower-income household spending growth improving considerably and closing the gap with upper-income households.“ Titel des Berichts: „Generational Divide“. | [PNC Consumer Health Check Nov.](https://www.pnc.com/en/about-pnc/media/economic-reports/consumer-health-check/consumer-health-check-2026-november.html), Nov. 2026 | bestätigt |
| NY Fed: junge Akademiker | 42,5 % unterbeschäftigt | 42,5 % (22–27 Jahre, Bachelor, Q3 2026). Arbeitslosigkeit 5,2 %. | [NY Fed College Labor Market](https://www.newyorkfed.org/research/college-labor-market) (gesperrt) über [Fingerlakes1](https://www.fingerlakes1.com/2026/11/10/college-graduate-unemployment-eases-but-many-still-work-in-jobs-that-dont-require-degrees/), 10.11.2026 | bestätigt. Überschneidung mit #81. |
| 1 Dauerjob je 13 Mio. $ | 1 je 13 Mio. $ | Virginia: 1 Dauerjob je 13 Mio. $ Investition (VEDP-Daten seit 1990). Außerhalb der Branche kostet ein Job ca. 137.000 $, also rund 100-mal weniger. | [Food & Water Watch „Artificial Jobs“](https://www.foodandwaterwatch.org/rb_2601_datacenterjobs), Jan. 2026 | bestätigt. Interessengruppe, als Schätzung kennzeichnen. Das Anthropic-Beispiel im Bericht NICHT verwenden (REGELN §1.10). |
| Nevada 4.242 / 73 | 4.242 Bau / 73 Dauer | „mehr als 4.000“ befristete Baujobs, 73 Dauerjobs über ein Jahrzehnt. Das ist eine Projektion aus Vantages GOED-Antrag vom März 2024. Die genaue Zahl 4.242 steht nur bei QZ. | [Gigafact 10.1.2026](https://gigafact.org/fact-briefs/do-data-centers-create-few-permanent-jobs/), [Nevada Independent](https://thenevadaindependent.com/article/do-data-centers-create-few-permanent-jobs/), [QZ 13.5.2026](https://qz.com/data-center-jobs-employment-investment-economic-development-051326) | präzisiert. Im Film „more than four thousand“. Gegenstimme: Ein Penn-Professor nennt 100–200 Beschäftigte je Rechenzentrum. |
| SK hynix 10 % | 10 % des Betriebsgewinns, 10 Jahre; ca. 700 Mio. Won je Kopf | Die 10-%-Regel ohne Deckel stammt aus dem Abschluss vom **Sept. 2025**. Der Vertrag 2026 (angenommen 16.9.2026 mit 57,08 %) bringt +6,3 % Grundlohn und den Bonus je zur Hälfte bar und in Aktien. Eine erste Fassung (60 % Aktien) war im August abgelehnt worden. Betriebsgewinn Q3 2026: 83,33 Bio. Won. **Eigene Rechnung:** 10 % = 8,3 Bio. Won ÷ ca. 35.000 Beschäftigte ≈ 230–240 Mio. Won ≈ 160.000 $ je Kopf aus einem Quartal (vor Steuern). Jahresprognosen: 600–670 Mio. Won je Kopf. | [JoongAng Daily, Sept. 2026](https://www.koreajoongangdaily.com/business/sk-hynix-union-approves-revised-wage-deal-with-higher-cash-profitsharing-bonus/12877665); [GuruFocus Q3](https://www.gurufocus.com/news/9150253/sk-hynix-inc-skhy-q3-2026-earnings-call-highlights-record-krw1046-trillion-revenue-and-80-operating-margin-as-hbm4-ramps), 28.10.2026; [Sedaily 23.4.2026](https://en.sedaily.com/finance/2026/04/23/sk-hynix-35000-employees-set-for-410000-bonus-windfall); [TrendForce 7.5.2026](https://www.trendforce.com/news/2026/05/07/news-sk-hynix-10-profit-sharing-system-turns-double-edged-on-record-earnings-krw-600m-payouts-signal-cost-pressure/) | korrigiert (Datum der Regel) und präzisiert (Rechnung statt 700 Mio.) |
| Samsung (zweites Beispiel) | – | 27.5.2026: 74 % von 62.616 Abstimmenden sagten Ja. Die Chipsparte erhält 10,5 % des Betriebsgewinns als Aktien plus 1,5 % bar, 10 Jahre lang, gebunden an Gewinnziele. Bloomberg schätzt im Schnitt 513 Mio. Won ≈ 340.000 $. In der Gewerkschaft für alle Sparten stimmten nur 21,1 % zu. | [Yahoo/Bloomberg](https://finance.yahoo.com/markets/stocks/articles/samsung-chip-workers-340-000-121637109.html), [QZ 27.5.2026](https://qz.com/samsung-electronics-union-bonus-pay-deal-strike-052726) | neu |
| S.5518 | Kelly, Piloten Lohnversicherung | Make AI Work for Americans Act. Eingebracht von Sen. Mark Kelly am 24.9.2026, im Finanzausschuss, 0 Mitunterzeichner. Zuschüsse an Staaten für Lohnversicherung (höchstens 2 Jahre) oder Kurzarbeit. | [congress.gov S.5518](https://www.congress.gov/bill/119th-congress/senate-bill/5518/text) | bestätigt |
| Lohnversicherung wirkt | Liberty Street 2024 | Anspruch auf RTAA (ab 50 Jahren, bis zur Hälfte der Lohnlücke, 2 Jahre) erhöht die Beschäftigung in den ersten zwei Jahren (laut Zusammenfassung um 8–17 Punkte) und die Langfrist-Einkommen. „self-financing even under conservative assumptions“. 76.500 Beschäftigte. RTAA nimmt seit 1.7.2022 keine neuen Fälle an (TAA-Auslaufklausel). | [NBER w32464](https://www.nber.org/papers/w32464), [NY Fed SR 1105](https://www.newyorkfed.org/research/staff_reports/sr1105), Mai 2024; [EurekAlert](https://www.eurekalert.org/news-releases/1045488) | bestätigt (Stand 2024) |
| Haushaltsstrom | +6,8 % auf 18,19 ct (Jan.–Aug.) | Jahresschnitt 2026 laut EIA ca. 18,2 ct/kWh, also rund +5 % zu 2025 (17,3 ct). April allein +7,3 % auf 18,83 ct. Die 6,8 % für Jan.–Aug. stehen nur bei ConsumerAffairs. | [Utility Dive (EIA)](https://www.utilitydive.com/news/data-centers-electricity-residential-rates-eia/820342/); [Newsweek (EIA, April)](https://www.newsweek.com/map-electricity-prices-each-state-trump-deadline-passes-12222810); [ConsumerAffairs](https://www.consumeraffairs.com/news/your-electric-bill-will-probably-go-up-in-2026-heres-why-122325.html) | präzisiert. Im Film „about five percent“ oder „up to seven percent“. Mit #66 abstimmen. |
| Großlast-Tarife | 23 Staaten | 23 Staaten genehmigt, 7 offen (EEI, 12.5.2026). SEPA zählt 36 Staaten mit genehmigten oder beantragten Regeln (März 2026). Beispiele: AEP Ohio zahlt mindestens 85 % der bestellten Leistung (ab 23.7.2025, über 25 MW). Danach sank die Prognose von 30 auf 13 GW (Stand 2025). Dominion GS-5 (Virginia) gilt ab 1.1.2027 für Anschlüsse ab 25 MW, mit 14 Jahren Mindestvertrag. | [EEI 12.5.2026](https://www.eei.org/News/news/All/electric-companies-stepping-up-to-protect-customers-amid-data-center-buildout); [SEPA](https://sepapower.org/knowledge/u-s-data-center-gold-rush-drives-surge-in-new-utility-tariffs/); [AEP Ohio](https://www.aepohio.com/company/about/rates/data-center-tariff); [Axios Columbus 11.8.2025](https://www.axios.com/local/columbus/2025/08/11/ohio-electricity-prices-data-center-rules); [Columbia Law Blog 2.6.2026](https://blogs.law.columbia.edu/climatechange/2026/06/02/data-center-regulation-what-local-governments-should-know-about-large-load-tariffs-and-clean-transition-tariffs/) | bestätigt (Stand Mai 2026). Im Film „more than twenty states“. Die 13 GW nur über eine Zweitquelle. |
| PJM-Kapazitätskosten | – | Rechenzentren verursachten 29,4 Mrd. $ = 46 % von 63,6 Mrd. $ in den letzten 4 Auktionen, zuletzt 6,3 von 16,4 Mrd. $ (38 %). Die Methodik ist noch nicht veröffentlicht. | Monitoring Analytics (Bowring) über [Utility Dive](https://www.utilitydive.com/news/data-center-pjm-wholesale-market/828917/), [mgrid 23.7.2026](https://mgrid.org/2026/07/23/data-centers-drove-6-3-billion-of-pjms-latest-capacity-auction-cost-market-monitor-says/) | neu |
| CEOWORLD | >50 % kürzen für KI | 54 % der Firmen kürzen Vergütung für KI oder planen es: Boni 61 %, Aktien 60 %, Erhöhungen 59 %, Zusatzleistungen 53 %, Grundgehalt 43 %. ResumeBuilder-Umfrage unter 866 Führungskräften. | [CEOWORLD 16.3.2026](https://ceoworld.biz/2026/03/16/report-bonuses-equity-raises-what-companies-are-willing-to-sacrifice-to-scale-ai/) | bestätigt. Methodik schwach, nur als Umfrage zitieren. |
| PwC KI-Aufschlag | 62 % | 62 % Lohnaufschlag für KI-Kompetenz (Vorjahr 56–57 %, je nach Fassung), aus über 1 Mrd. Stellenanzeigen in 27 Ländern. Die Spanne 16–118 % nicht bestätigt. | [PwC Global AI Jobs Barometer 2026](https://www.pwc.com/gx/en/issues/artificial-intelligence/job-barometer/2026/2026-global-ai-jobs-barometer-full-report.pdf) | bestätigt. Korrelation, kein Kausalbeleg. Zuteilung #86/#87 weiter offen. |
| Stanford „Canaries“ | −11 % / 19 % | 22–25-Jährige in den am stärksten exponierten Berufen ca. 19 % unter dem Vergleichspfad. −11 % (Nov. 2022 bis Juni 2026) gegenüber +10 % in wenig exponierten Berufen. Ursache: weniger Einstellungen, keine breite Verdrängung. | [Stanford DEL](https://digitaleconomy.stanford.edu/news/canariesaug26/), 12.8.2026 | bestätigt. Überschneidung mit #81. |
| Kartenzins | 22,36 % (Q3) | Q3-Wert nicht belegbar. Mai 2026: 22,15 % (Konten mit Zinsbelastung) | [FRED TERMCBCCINTNS](https://fred.stlouisfed.org/series/TERMCBCCINTNS) | nicht bestätigt. Im Film „about twenty-two percent“. |
| SHED 400 $ | 63 % | 63 % könnten 400 $ bar zahlen | [Fed SHED](https://www.federalreserve.gov/publications/files/2025-report-economic-well-being-us-households-202605.pdf), Mai 2026 | bestätigt |
| Year Up | +38 % / +8.251 $ im 5. Jahr / 1,66 $ | 7-Jahres-Studie: Im 6./7. Jahr ca. +1.900 $ je Quartal (+28 %), also rund +8.000 $ im Jahr. 2,46 $ Nutzen je Dollar (nach 5 Jahren 1,66 $). Netto ca. 34.000 $ je Teilnehmer. | [OPRE 2022-77 „Benefits that Last“](https://acf.gov/opre/report/benefits-last-long-term-impact-and-cost-benefit-findings-year-up) | korrigiert (Stand 2022) |
| UK Early Careers Jobs Alliance | 20 Mio. £, 400.000 | Start 8.6.2026, 20 Mio. £. TechFirst für 400.000 Schüler, KI-Bootcamps. Ko-Vorsitz Mike Clancy (Prospect) und Katie Gallagher. Erster Bericht für Herbst angekündigt, nicht gefunden. | [GOV.UK](https://www.gov.uk/government/news/entry-level-jobs-support-ai-bootcamps-and-tech-training-as-government-supports-young-people-into-the-jobs-of-the-future) | bestätigt (Vorname „Katie“ statt „Kate“) |
| Duales System | DE 7,5 % vs. EU 15,5 % | 7,5 % gegenüber EU 15,5 % (Sept. 2026). Azubis bekommen tariflich im Schnitt 1.209 €/Monat (2025, +6,7 %). | [Euronews 28.11.2026](https://www.euronews.com/2026/11/28/best-and-worst-places-in-europe-for-young-people-to-find-a-job); [BIBB](https://www.bibb.de/de/pressemitteilung_218108.php) | bestätigt |
| Atlanta Fed Quartile | unten 3,4 / oben 3,8 % | Sept. 2026 (12-Monats-Schnitt) wie angegeben | [CEIC](https://www.ceicdata.com/en/united-states/atlanta-fed-wage-growth-tracker-12month-moving-average/median-wage-growth-12mo-mov-avg-lower-half-of-wage-dist) | bestätigt (Vorrunde). Kein Oktoberwert (Shutdown-Lücke). |
| Jobwechsler vs. Bleiber | 5,0 / 3,6 % (Aug.) | Sicher belegt ist nur Feb. 2026 (12-Monats-Schnitt): Wechsler 4,4 %, Bleiber 3,9 %. Den Wert für Sept. (4,7/3,4) fand ich nur in der Vorrunde. | [FRED Wechsler](https://fred.stlouisfed.org/series/FRBATLWGT12MMUMHWGJSW), [FRED Bleiber](https://fred.stlouisfed.org/series/FRBATLWGT12MMUMHWGJST) | präzisiert. Im Film nur die Richtung nennen. |

## Neu seit 28.11. (für den Film relevant)

- **Arbeitsmarkt November (4.12.):**
  - −6.000 Stellen trotz BIP +4,3 %.
  - Die Arbeitslosenquote sank auf 4,0 %, weil weniger Menschen Arbeit suchen.
  - Der Lohn wächst langsamer als die Preise. Quellen: siehe Tabelle.
- **Die Wende hält:**
  - BofA November: unten 4,8 %, oben 3,4 %.
  - Ausgangslage im März 2026: unten 1 %, oben 5,6 %. Die Reihenfolge hat sich innerhalb von acht Monaten umgedreht.
- **KI-Entlassungen (Challenger, 3.12.):**
  - Im November nannten Firmen KI als Grund für 20.992 von 75.321 angekündigten Streichungen (28 %).
  - Seit Jahresbeginn sind es 142.393 (ca. 21 %, +160 % zum Vorjahr).
  - Insgesamt liegen die Ankündigungen 41 % unter dem Vorjahr. Höchstwert war der Mai (38.579), der Oktober lag bei 1.265.
  - Es zählen Ankündigungen, nicht vollzogene Entlassungen.
  - Quellen: [The Hill](https://thehill.com/business/6256191-november-layoffs-71-percent-increase-data-shows), [Time News](https://time.news/challenger-data-shows-ai-linked-job-cuts-more-than-double-in-2026/).
- **Black Friday bis Cyber Monday:**
  - Cyber Monday (30.11.) war mit 15,6 Mrd. $ (+9,5 %) ein Rekord, die Cyber Week brachte 48,6 Mrd. $ (+9,9 %).
  - Ratenkauf (BNPL): 1,1 Mrd. $, ebenfalls Rekord.
  - Hygieneartikel lagen 320 % über dem Tagesschnitt im Oktober. Der Stückanteil der teuersten Elektronik stieg um 67 %.
  - Fortune titelte: „Soap and $1,999 iPhones … shows America's K-shaped economy“.
  - Adobe misst nominal, also ohne Inflationsbereinigung.
  - Quellen: [Adobe 1.12.2026](https://news.adobe.com/news/2026/12/us-cyber-monday-hits-record), [Fortune 3.12.2026](https://fortune.com/2026/12/03/cyber-monday-k-shaped-economy-wealthy-americans-low-income-black-friday-holiday-shopping-us-economy/).
- **Fed:**
  - Im September stieg der Leitzins auf 3,75–4 %, im Oktober blieb er dort. Für die Sitzung am 8.–9.12. gilt eine weitere Erhöhung als möglich ([Portfolio Adviser](https://portfolio-adviser.com/warsh-sticks-to-the-script-as-fed-holds-rates-but-december-hike-highly-likely/)).
  - Williams (NY Fed) nannte im Juli die KI-Nachfrage als seinen größten Inflationstreiber ([Fortune 9.7.2026](https://fortune.com/2026/07/09/federal-reserve-john-williams-says-ai-is-now-his-main-inflation-concern/)).
- **Mindestlohn:**
  - Zum 1.1.2027 erhöhen mindestens 15–16 Staaten, Michigan um 1,27 $ auf 15 $.
  - Der Bundesmindestlohn liegt seit 2009 bei 7,25 $.
  - Zum 1.1.2026 waren es 19 Staaten mit 8,3 Mio. Beschäftigten (EPI).
  - Quelle: [IBTimes UK](https://www.ibtimes.co.uk/us-states-minimum-wage-increases-2027-1830704).
- **Steuerrückzahlungen 2026:** im Schnitt etwa 11 % höher als im Vorjahr. Stand 20.3.: 3.571 $, +350 $ bzw. +10,9 % ([CBS/IRS](https://www.cbsnews.com/news/irs-tax-refund-amounts-2026-increase)). Das gehört zum Mechanismus der Wende.
- **NY Fed, Mai 2026 (Gegenbefund):** Das Konsum-K seit 2023 trieben eher Vermögen und Preise als Löhne. Die Löhne entwickelten sich je Gruppe gemischt ([Axios 1.5.2026](https://axios.com/2026/05/01/us-economy-spending-growth-income); [Liberty Street 28.5.2026](https://libertystreeteconomics.newyorkfed.org/2026/05/the-regional-side-of-the-story-k-shaped-pattern-in-region-wider-gap-in-gas-spending/)).
- **Deming (SIEPR, 12.11.; Video seit 23.11.):**
  - Die Einstellung von Berufseinsteigern hat zuletzt wieder angezogen.
  - Ein Viertel der Arbeiter in Handwerk und Produktion nutzt KI.
  - Er sieht drei Szenarien; seine Antworten sind Lohnversicherung, eine Steuergutschrift für Einstiegsjobs und schnellere Verbreitung.
  - Quelle: [SIEPR-Video](https://www.youtube.com/watch?v=lxmhHdhwWQo), Beschreibung.

## Nicht reproduziert (Vorrunde 6.12., zweite Suche ohne Treffer): nicht in den Faktenzettel

- EEI: 25 Staaten mit Tarif plus 8 in Planung (Okt. 2026). Belegt sind nur 23 + 7 (Mai).
- Atlanta Fed: Jobwechsler 4,7 % / Bleiber 3,4 % (Sept. 2026).
- Williams-Rede „The economic mixdown“ (23.11.) mit „simply too high“.
- Börse 4.12.2026: S&P −1,47 %, Nasdaq −2,37 %.
- Eurostat Oktober: EU 15,9 % / Euroraum 15,7 % Jugendarbeitslosigkeit. Belegt ist der September mit EU 15,5 %.
- Steuerrückzahlung „3.276 $ (+11,5 %)“. Belegt ist die Tendenz von ca. +11 % (siehe oben).
- Warsh-Wortlaut 16.9.2026 („least well off … living off their paycheck“): Steht vermutlich im Fed-Transkript FOMCpresconf20260916.pdf, das gesperrt ist. Siehe clips.json C12.
- Powell 10.12.2025, „The top third accounts for way more than a third of the consumption“. Belegt sind nur „clearly a thing“ und „how sustainable it is, I don't know“ ([Fortune 11.12.2025](https://fortune.com/2025/12/11/fed-powell-fear-k-shaped-economy-sustainable)).
- Goldman „208.000 KI-Entlassungen vs. 319.000 Baujobs in Rechenzentren“ (IBTimes): widerspricht Fortune 1.6.2026 (136.000 vs. 212.000). Nicht verwenden.
- Conference Board (Geschenkbudgets) und Salesforce (49 %): heute nicht erneut geprüft.
- WSJ, Einwanderung als Lohntreiber: heute nicht erneut geprüft. Brookings (Edelberg): „The effects aren't there.“

## Für #87 nicht verwenden (Abgrenzung)

- Lohnquote 53 % und Top-1-%-Vermögen 32,5 % (gehören #86), IBM-Verdreifachung (#81), Grundeinkommen, Kinderdepots und Staatsfonds.
- Unternehmensgewinne Q3 (+206 Mrd. $; laut TheStreet Rekordanteil von 14,9 % am BIP): thematisch #86/#18.
- Satz „kein Naturgesetz“ (#18, #86).

## Termine bis zur Abnahme

- **8.12.:** BLS-Produktivität Q3 revidiert (Output/Stunden); neuer EIA-Ausblick (STEO).
- **8.–9.12.:** FOMC. Bei einer Zinserhöhung den Satz zum Kartenzins prüfen.
- **um den 10.12.:** Verbraucherpreise November (Termin prüfen), danach Atlanta-Fed-Tracker mit Novemberdaten. Außerdem BofA Consumer Checkpoint Dezember mit Novemberausgaben: Hält die Wende?
- **23.12.:** BIP Q3, dritte Schätzung, dazu PCE.
- **Anfang Jan.:** Challenger Dezember / Gesamtjahr 2026.
