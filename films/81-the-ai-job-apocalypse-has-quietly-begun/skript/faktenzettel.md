# Faktenzettel · #81 „The AI Job Apocalypse Has Quietly Begun“

Stand: Donnerstag, 26.11.2026, Vormittag. Für den Texter. Stationen wie in `geruest-v1.md` (Hook, Station 1–5, Schluss). O-Töne in `clips.json`. Suchprotokoll, YouTube-Daten und ungenutzte Quellen in `recherche-roh.md`. Marktdaten in `stopp1-thema-titel-2026-11-26.md` und `stopp2-leitgedanke-2026-11-26.md`.

**Ampel:** **gruen** = Primärquelle (Auszug der Originalseite) oder mehrere unabhängige Berichte mit gleichem Inhalt, kann so in den Text · **gelb** = belegt, aber Original nicht gelesen (nur Zweitquellen = „unbestätigt“), Eigenangabe mit Interesse oder Wortlaut je Bericht leicht anders: vorsichtig formulieren, im Faktencheck am Original prüfen · **rot** = dünn oder widersprüchlich, oder Person mit Personen-Check rot: weglassen oder nur mit Jakobs Okay.
**Quellenlage:** Keine Originalseite geöffnet. Nachrichten- und Datenseiten sind in dieser Cloud-Sitzung gesperrt (WebFetch ohne Namensauflösung, curl ohne Verbindung: bls.gov, adpresearch.com, digitaleconomy.stanford.edu, challengergray.com, axios.com, fortune.com, newyorkfed.org, budgetlab.yale.edu, reveliolabs.com, goldmansachs.com); ich habe das nicht umgangen. Inhalte stammen aus Suchauszügen (26.11.2026). Wo die Suche die Seite der Quelle selbst zeigte, steht „Auszug Primärseite“. YouTube: nur die Datenschnittstelle (Titel, Länge, Kapitel, Lizenz, licensedContent, Beschreibung), keine Untertitel und kein Ton. **Kein Clip-Wortlaut und keine Zeitmarke ist am Video geprüft.**
**Frische:** Der Film kommt frühestens Do 17.12.2026 (§2.5d). Bis dahin erscheinen neue Werte: BLS-Arbeitsmarktbericht November am **Fr 4.12.2026**, JOLTS Oktober und Challenger November Anfang Dezember, ADP-Canaries-Dashboard für November vermutlich Mitte Dezember. F1–F4 und F18 vor dem Release neu prüfen.
**Ton:** Ruhige Detektivarbeit, Staunen über den Mechanismus, Hoffnung am Ende. Keine Bösewicht-Konzerne (§1.7): Firmen folgen Anreizen; ihre Sätze klingen kühl, beschreiben aber ein System. Kein Doom (§1.3). Chefs und Labore mit ihrem Interesse ankündigen (§1.9a): ServiceNow und Workday verkaufen KI-Agenten an andere Firmen, AWS verkauft KI-Rechenleistung, IBM verkauft KI-Beratung, Amodei baut die Technik, vor der er warnt. Interessenkonflikt: Claude ist von Anthropic. Anthropic-Quellen (Amodei, McCrory, Anthropic-Interviews) nur, wo nötig, nüchtern und nie stärker als die anderen; im Film kein Hinweis darauf (§1.10). Keine Ich-Sätze (§1.6). Daten und Quellen ins Bild, nicht in den Satz (§1.2). Jensen Huang nicht zitieren, auch nicht im Bild (§2.5f). Politik nur mit Amt, nie mit Partei.

---

## 0 · Bitte zuerst lesen: Korrekturen am Gerüst

1. **Hook-Zahl: Die Primärquelle ist ADP Research mit dem Stanford Digital Economy Lab (Canaries Dashboard), nicht Invezz.** −3,7 % und „36. Monat“ gelten für September 2026 (Bericht 21.10.). Neuester Stand (18.11.2026): **Oktober −4,2 %, seit Oktober 2023 jeder Monat unter dem Vorjahresmonat**, also 37 Monate. Die Zahl vergleicht mit dem Vorjahr: „Beschäftigung sinkt seit drei Jahren jeden Monat“ (Gerüst) stimmt so nicht. Richtig: „jeden Monat weniger als ein Jahr zuvor“ (F1).
2. **Arbeitslosenquote: 4,1 % (Oktober 2026, BLS 6.11.), nicht 4,2 % (Juni, Fortune 24.7.).** Seit März zwischen 4,1 und 4,3 % (F2).
3. **„Die eine Erkenntnis“ ist so falsch:** „Die Arbeitslosenzahl misst, wer rausfliegt, nicht, wer nie reinkommt.“ Wer zum ersten Mal sucht, zählt als arbeitslos (BLS „new entrants“: 778.000 im Oktober 2026, dazu 2,3 Mio. Wiedereinsteiger). Richtig ist: **Die Quote zählt Menschen, nicht Türen.** Eine Stelle, die nie ausgeschrieben wird, taucht als Entlassung nirgends auf; sie zeigt sich höchstens als niedrige Einstellungsrate (JOLTS September: 3,4 % gegenüber 3,9 % im Schnitt 2019), während Entlassungen niedrig bleiben (1,0 %). Station 2 „taucht in keiner Statistik auf“ entsprechend zu „doesn't show up as a layoff“ abschwächen (F3, F11).
4. **Der Kernsatz steht fast wörtlich in #25 (13.11.):** „Most of them aren't being fired. Something quieter is happening. They're just not being hired.“ Dazu #25: „It's your kids who are finding the first door closed.“ #79 (6.12., also vor #81): „Nobody fired him. The orders just stopped coming.“ und „the first rung of the ladder was going missing“. → Kernsatz schärfen (Vorschläge in F35, Entscheidung Jakob). Leiter und Sprosse meiden (#79, #31). Das Tür-Motiv trägt auch #72 Bunker (7.12., Station 5 THE DOOR, „who opens the door?“) zehn Tage vor #81: mit Jakob klären (§9.4). Marktcheck: Kleine Kanäle nutzen den Satz schon („Nobody Got Fired. Entry-Level Hiring Fell Anyway.“, 08.09.2026; „AI Isn't Firing People. It's Just Not Hiring Them.“, 31.07.2026, beide unter 100 Aufrufe). Auch die C-Idee gibt es schon klein: „Companies Are Paying For AI By Not Hiring You“ (Kanal Human Capital, 10.11.2026, 160 Aufrufe; mit Metas 6.000 offenen Stellen und „why no layoff tracker counts it“). Der Gedanke ist also nicht neu, nur noch nicht groß erzählt.
5. **„Nobody gets fired“ nicht absolut sagen.** 2026 nannten US-Firmen bis Oktober bei 121.401 angekündigten Streichungen KI als Grund (Challenger); Block strich im Februar rund 40 % der Belegschaft. Ehrlich: Kündigungen wegen KI gibt es, sie sind die laute, kleinere Seite. Im Oktober nannten Firmen KI nur noch bei 1.265 Streichungen (Tiefstwert 2026), die Wirtschaftslage hat KI als häufigsten Grund überholt (F4, F15). Die 121.401 waren schon in #25 und #79, Block schon in #9 → beides nur kurz.
6. **60 Minutes Australia (11.10.2026) handelt nicht davon, dass KI Mittelalte verdrängt,** sondern von KI-Filtern im Bewerbungsverfahren, die Bewerber ab 40 aussortieren (Knock-out-Fragen, Workday-Klage). „1,36 Mio.“ sind Aufrufe. TV-Sender → nur Zitatkarte oder VO mit Quelle im Bild (F20).
7. **Einzelgeschichte für Station 3: Derek Mobley (Mobley v. Workday) ist schon in #70 Harari (30.11.):** „One point one billion job applications, rejected through its system. The people suing are applicants over forty.“ → Die 1,1 Mrd. nicht wiederholen. Mobley höchstens als bewusster kurzer Rückgriff mit dem neuen Detail (Bewerbung um 0:55 Uhr, Absage um 1:50 Uhr). Eine andere Einzelgeschichte mit Namen (Job wegen KI weg, mit 45+ kein Wiedereinstieg) fand ich in seriösen Quellen nicht. Vorschlag: Station 3 ohne Namen, über Goldman und die Langzeitarbeitslosen, die Szene mit „du“ (F17–F20). Workday ist auch die Firma von Bhusri (Zitat „headcount flat“, C4b): Workday nicht in Station 2 und 3 zugleich, sonst entsteht ein Bösewicht (§1.7).
8. **Clip C1 nicht Brynjolfsson:** schon Clip in #25 (K1), #49 (C5) und #79 (C2/C4); sein #79-Satz („weren't being hired as much“) ist fast der Leitgedanke von #81, und #79 kommt vorher. → Mitautor Bharat Chandar als C1 (clips.json). Die „19 %-Lücke“ war schon in #25 und #41 → hier die Monatszahl des Dashboards (F1) und der Mechanismus (F5).
9. **Gegenposition: Yale Budget Lab war schon in #41 (26.11.)** („probably not, or not yet, the reason“). → Neue Stimmen: Martha Gimbel (CNN 24.06.2026, Zitatkarte), Oxford Economics, Revelio, Challenger Oktober. McCrory (Anthropic) nur nüchtern und mit Interesse, nie als stärkste Stimme (§1.10) (F22).
10. **Meta: Beleg ist das Memo von Personalchefin Janelle Gale vom 23.4.2026** (CNBC, NPR), nicht eWeek/IBTimes. ~8.000 Stellen (~10 %) **plus ~6.000 offene Stellen, die nicht mehr besetzt werden**. Begründung: „offset the other investments we're making“ (F12). Stand April 2026: vor Release auf neue Runden prüfen.
11. **CEO-Zitate „Personal bleibt flach“:** Von Amazon (Jassy) gibt es 2026 nichts Neues, für Shopify und Salesforce fand ich keine Aussage von 2026. Belegt mit Datum und Wortlaut sind Workday (Bhusri, 24.11.2026), ServiceNow (McDermott, 22.4.2026), Uber (Khosrowshahi, Mai und August 2026: „We are going to meter headcount increases“), Bank of America (Moynihan, Jan. 2026) und das Meta-Memo (F12, F13). Alle Wortlaute stammen aus Abschriften oder Berichten (gelb). Stärker als jedes Zitat ist die Umfrage der New York Fed (Sept. 2026): 4 % der Dienstleister mit KI haben wegen KI entlassen, 15 % stellen weniger ein (F13a).
12. **Goldman: Notiz vom 29.10.2026 (Ökonom Pierfrancesco Mei), Berichte Fortune 30.10. und Axios 3.11.** Neu und passend zur Zielgruppe: ab 35 etwa fünf Wochen länger auf Jobsuche, unter 35 etwa drei (F17). Die Notiz selbst ist nicht öffentlich. Ältere Zahlen aus #49 („34 weeks“, „a quarter of pay“) nicht wiederholen.
13. **Amodei: „half of all entry-level white-collar jobs … 10–20 % … in the next one to five years“ gibt Axios wieder, es ist kein wörtliches Zitat,** und #25 brachte es schon als Zitatkarte. Ein Video des Axios-Gesprächs fand ich nicht. → Direkter Axios-Satz („Most of them are unaware …“) als Karte oder Davos 2026 (WEF, Lizenz CC BY) mit neuem Satz (clips.json C4, Stelle offen). Der Rechenweg hält: Mai 2025 plus fünf Jahre = Mai 2030 (F24).
14. **Station 5:** IBM „verdreifacht“, nennt aber keine Basis; als „Einstieg“ zählt IBM auch Wiedereinsteiger und Quereinsteiger, das passt zu Tür 3. Einwand: IBM strich Ende 2025 mehrere Tausend Stellen (F28). Amazon: 11.000 Praktikanten und Absolventen 2026, aber seit Oktober 2025 rund 30.000 Bürostellen gestrichen (F29). Für Rekordzahlen bei Lehrstellen fand ich keinen Beleg (F32). KI-Tutor-Studien sind ausgereizt (#11, #66, #74, #76); für die Arbeit gibt es nur NBER (Okt. 2026, Bildungslücke) und die Kundendienst-Studie (Stand 2023) (F31).
15. **Die C-Idee aus Stopp 2 ist direkt belegt:** Meta strich, um „the other investments“ auszugleichen; Workday will „reinvest that into AI automation“; Uber erhöhte das KI-Budget und senkte den Personalzuwachs. „They're paying for AI with jobs that never get posted“ trägt als Deutung im VO, nicht als Zitat (F14).

---

## Hook (0:00–1:00)

**F1 · Die Zahl: drei Jahre lang jeden Monat weniger Junge** · gruen (Auszug Primärseite ADP; Stand Oktober 2026)
ADP Research und Stanford Digital Economy Lab, „Canaries Dashboard“, monatlich aus ADP-Lohnabrechnungen (feste Stichprobe von Firmen, die ADP nutzen). 22- bis 25-Jährige in den am stärksten KI-ausgesetzten Berufen (z. B. Softwareentwicklung, Kundendienst): **Oktober 2026 −4,2 % gegenüber Oktober 2025**; seit Oktober 2023 liegt jeder Monat unter dem Vorjahresmonat (37 Monate, „three-year contraction that began in October 2023“). September −3,7 % (36. Monat), August −4,4 %. 26- bis 30-Jährige −3,4 % (rückläufig seit Januar 2025). Alle stark exponierten Berufe −0,8 %, am wenigsten exponierte +0,3 %.
Quellen: [ADP Research 18.11.2026](https://www.adpresearch.com/research/canaries-dashboard-employment-in-ai-exposed-occupations-shrank) · [ADP Research 21.10.2026](https://www.adpresearch.com/research/canaries-dashboard-employment-in-ai-exposed-occupations-shrank-in-september) · [ADP August](https://www.adpresearch.com/research/canaries-dashboard-employment-in-ai-exposed-occupations-slowed-in-august) · [Stanford DEL, Canaries Dashboard](https://digitaleconomy.stanford.edu/project/indicators/canaries-dashboard/) · [Stanford News, Okt. 2026](https://news.stanford.edu/stories/2026/10/ai-labor-market-economic-trends-data)
Sag: „For three years now, every single month, fewer young people have been working in the jobs most exposed to A.I. than the year before.“ Dann: „This fall: four percent fewer than a year ago.“
Achtung: Vorjahresvergleich, nicht „sinkt jeden Monat“. Stichprobe von ADP-Kunden, nicht die ganze USA (im Bild: „ADP payroll data“). Novemberwert vor dem Release prüfen. Die 19-%-Lücke nicht (schon #25, #41).

**F2 · Die Arbeitslosigkeit ist ruhig** · gruen (BLS-Bericht, Kernzahlen in mehreren Auszügen gleich; Stand Oktober 2026)
Oktober 2026: 4,1 % (7,1 Mio. Arbeitslose), seit März zwischen 4,1 und 4,3 %, +165.000 Stellen, breitere Quote U-6 7,9 %. 20- bis 24-Jährige: 7,5 % (Sept. 8,0 %, Aug. 7,1 %). Junge Hochschulabsolventen (22–27): 5,2 % im 3. Quartal 2026, der niedrigste Wert seit über einem Jahr (NY Fed), aber 42,5 % arbeiten in Jobs, für die man keinen Abschluss braucht. Nächster BLS-Bericht: Fr 4.12.2026.
Quellen: [BLS Employment Situation Oktober 2026 (06.11.2026)](https://www.bls.gov/news.release/archives/empsit_11062026.htm) · [DOL-PDF](https://www.dol.gov/newsroom/economicdata/empsit_11062026.pdf) · [FRED LNS14000036 (20–24)](https://fred.stlouisfed.org/series/LNS14000036) · [NY Fed College Labor Market (Update 02.11.2026)](https://www.newyorkfed.org/research/college-labor-market) · [Finger Lakes 1 10.11.2026](https://www.fingerlakes1.com/2026/11/10/college-graduate-unemployment-eases-but-many-still-work-in-jobs-that-dont-require-degrees/)
Sag: „And yet unemployment is low. Only about four in every hundred workers are out of a job. It's been there all year.“
Achtung: Die Absolventen-Quote ist zuletzt gesunken: nicht behaupten, sie steige gerade. Der Punkt ist die Unterbeschäftigung (42,5 %), und Junge (20–24) liegen fast doppelt so hoch wie der Schnitt. Novemberzahl am 4.12. nachtragen.

**F3 · Kaum Kündigungen, wenig Einstellungen** · gelb (JOLTS nur über Zweitquellen, bls.gov gesperrt; Stand September 2026)
JOLTS September 2026 (erschienen 3.11.2026): Einstellungen 5,4 Mio. = 3,4 % der Beschäftigten (Schnitt 2019: 3,87 %); Entlassungen 1,6 Mio. = 1,0 %; 7,5 Mio. offene Stellen. Challenger: im Oktober 43.994 angekündigte Streichungen, der niedrigste Oktober seit drei Jahren (−71 % zum Vorjahr); Januar bis Oktober 617.189 (−44 %, niedrigster Stand seit 2022).
Quellen: [KPMG, JOLTS September 2026](https://kpmg.com/us/en/articles/2026/september-2026-jolts-national.html) · [Verified Investing](https://verifiedinvesting.com/blogs/us-economic-metrics/jolts-september-2026) · [JOLT Journal](https://www.joltjournal.com/finance/jolts-report-september-2026/) · [Challenger-Bericht Oktober 2026 (PDF, 05.11.2026)](https://www.challengergray.com/wp-content/uploads/2026/11/Challenger-Report-October-2026.pdf) · [Challenger-Blog](https://www.challengergray.com/blog/october-layoffs-at-three-year-low-seasonal-hiring-plans-up-26/)
Sag: „Layoffs are at a three-year low. But hiring has slowed too, well below where it was before the pandemic. Hardly anyone is pushed out. Fewer people are let in.“
Achtung: Mit 2019 vergleichen, nicht mit dem Sonderboom 2021/22. Die 7,5 Mio. offenen Stellen nicht nennen, sie verwirren das Bild. JOLTS Oktober Anfang Dezember neu prüfen.

**F4 · Die laute Seite wird leiser** · gruen (Challenger-Bericht, Zahlen in mehreren Auszügen gleich; Stand Oktober 2026)
Im Oktober 2026 nannten Firmen KI nur bei 1.265 angekündigten Streichungen, der Tiefstwert 2026. „Market/economic conditions“ (130.531 im Jahr) hat KI (121.401, ~20 % aller Streichungen) als häufigsten Grund 2026 überholt. Zum Vergleich: 2025 gesamt 54.836 mit KI als Grund, seit 2023 193.226.
Quellen: [Challenger-PDF](https://www.challengergray.com/wp-content/uploads/2026/11/Challenger-Report-October-2026.pdf) · [aichanging.work](https://aichanging.work/en/blog/challenger-october-2026-economy-overtakes-ai-job-cuts) · [Sander Bosman](https://sanderbosmanai.substack.com/p/challenger-ai-cited-for-1265-us-job) · [Seeking Alpha](https://seekingalpha.com/news/4665460-october-job-cut-announcements-rise-2-mm-but-fall-71-yy-challenger-job-cuts-report)
Sag: „The headlines about A.I. layoffs are getting quieter. Last month, companies blamed A.I. for barely more than a thousand job cuts in the whole country.“
Achtung: Angekündigte Streichungen, keine tatsächlichen; „KI als Grund“ ist Eigenangabe der Firmen. 121.401 schon in #25 und #79 → höchstens ein Nebensatz. „Last month“ passt nur, wenn der Novemberbericht ähnlich ausfällt; sonst „In October“ oder Bildtext.

---

## Station 1 · THE WAY IN (1:00–2:45)

**F5 · Der Mechanismus: weniger eingestellt, nicht mehr entlassen** · gruen (Auszüge von Paper und Lab-Seite, mehrere Berichte; Stand August 2026, Daten bis Juni 2026)
Stanford DEL, Brynjolfsson, Chandar, Chen, „Canaries in the Coal Mine?“, Fassung 12.8.2026: Der Rückgang wirkt „primarily through reduced hiring of young workers rather than increased separations“. Keine breite Verdrängung in der Gesamtwirtschaft. Der Rückgang sitzt in Berufen, in denen KI Aufgaben automatisiert; wo KI ergänzt, ist die Beschäftigung flach oder steigt, vor allem bei Erfahrenen. Erfahrene in denselben Berufen zeigen keine vergleichbare Lücke. In den zwei am stärksten exponierten Gruppen fiel die Beschäftigung der 22- bis 25-Jährigen seit Ende 2022 um rund 11 %. Die Autoren nennen das frühe, beschreibende Indikatoren, keinen Kausalbeweis; manche Trends waren schon vor ChatGPT sichtbar.
Quellen: [Stanford DEL 12.08.2026](https://digitaleconomy.stanford.edu/news/canariesaug26/) · [Paper, Fassung Aug. 2026 (PDF)](https://digitaleconomy.stanford.edu/app/uploads/2026/08/Canaries_August2026.pdf) · [Stanford HAI](https://hai.stanford.edu/news/tracking-ais-real-time-footprint-on-the-labor-market)
Sag: „The drop doesn't come from people being let go. It comes from people never being taken on.“
Achtung: Nicht „They're just not being hired“ (#25). „Beschreibend, nicht bewiesen“ in einem Halbsatz mitgeben (§3.5). Die 19 % nicht.

**F6 · Was ein Einstiegsjob ist** · gelb (Paper-Auszug; Erklärung der Autoren)
Der Rückgang trifft Berufe, die stark auf „codified knowledge“ bauen: formales, standardisiertes Wissen aus Studium, Lehrbuch und Handbuch. Genau das bringen Anfänger mit, und genau das kann KI. Was man erst über Jahre lernt, bleibt. Die Beispiele der Autoren sind Softwareentwicklung und Kundendienst („like coding and call center work“, Revelio Labs 23.11.2026).
Quellen: Paper (F5) · [Revelio Labs, YouTube FNoVS9e4GYk (Beschreibung)](https://www.youtube.com/watch?v=FNoVS9e4GYk)
Sag: „What a beginner brings to the job is what's in the textbook. And the textbook is exactly what A.I. has read.“
Achtung: Das Gegenstück „tacit knowledge“ fand ich in den Auszügen nicht → „experience“ sagen. Berufe nicht ranken (Abgrenzung #25).

**F7 · Staunen: Die Erfahrenen halten, aber die Grenze wandert nach oben** · gelb (Stand Oktober 2026)
Paper: Erfahrene ohne Lücke (F5). ADP-Chefökonomin Nela Richardson (Reuters „Econ World“ 7.10.2026; Schwab „On Investing“ 9.10.2026) laut Videobeschreibungen: KI verändert eher Aufgaben als ganze Jobs, Junge spüren es zuerst, Erfahrung erweist sich als wertvoller, als viele Ökonomen dachten. Neu im Dashboard: Auch die 26- bis 30-Jährigen liegen jetzt im Minus (Oktober −3,4 %, rückläufig seit Januar 2025).
Quellen: [Reuters, YouTube eM3lZt3UOcw](https://www.youtube.com/watch?v=eM3lZt3UOcw) · [Charles Schwab, YouTube Te5F1eL5q2A](https://www.youtube.com/watch?v=Te5F1eL5q2A) · [ADP 18.11.2026](https://www.adpresearch.com/research/canaries-dashboard-employment-in-ai-exposed-occupations-shrank)
Sag: „The machine didn't come for the senior engineer. It came for the person who would have become one. And now the line is moving up: workers under thirty are losing ground too.“
Achtung: „Erfahrene in denselben Jobs stabil“ hat #25 schon wörtlich („People with experience, in the very same jobs, are doing fine.“) → nur kurz, neu ist die wandernde Grenze. Richardson-Wortlaut offen.

**F8 · Die Wendung: Wer heute nicht einsteigt, fehlt morgen oben** · gelb (Aussage einer Personalchefin mit Interesse; Stand Februar 2026)
IBM-Personalchefin Nickle LaMoreaux (Charter-Gipfel „Leading with AI“, New York, 10.2.2026): Wer Einstiegsstellen streicht, spart kurzfristig, aber in drei bis fünf Jahren fehlen die mittleren Führungskräfte. Wortlaut je Bericht anders, z. B. „If we don't continue to invest in entry-level hires, what happens in 3–5 years?“ (IBM Think); Allwork: Kürzungen „could hollow out future leadership“.
Quellen: [Axios 13.02.2026](https://www.axios.com/2026/02/13/ai-ibm-tech-jobs) · [Fortune 13.02.2026](https://fortune.com/2026/02/13/tech-giant-ibm-tripling-gen-z-entry-level-hiring-according-to-chro-rewriting-jobs-ai-era/) · [IBM Think](https://www.ibm.com/think/news/entry-level-roles-get-reset-ai) · [Allwork 02/2026](https://allwork.space/2026/02/ibm-to-triple-entry-level-hiring-warns-ai-driven-hiring-cuts-could-hollow-out-future-leadership)
Sag: „Every expert was a beginner once. A company that stops hiring beginners today runs out of experts in ten years.“
Achtung: Hier als Gedanke ohne Namen. IBM kommt in Station 5 (F28), sonst zweimal.

**F9 · Nicht nur in Amerika (optional)** · gelb (nur Auszug; Stand März 2026, erschienen Okt. 2026)
Banque de France (Billet 463, Oktober 2026): In Frankreich lagen unbefristete Einstellungen im am stärksten KI-exponierten Fünftel der Berufe im März 2026 rund 28 % unter November 2022, im am wenigsten exponierten rund 8 %. In Norwegen fand eine Studie (Hernæs/Kostøl 2026) keinen relativen Rückgang.
Quellen: [Banque de France, Billet 463 (PDF)](https://www.banque-france.fr/system/files/2026-10/Billet_463_EN.pdf)
Sag: „In France, permanent hiring into the most exposed jobs is down by more than a quarter since 2022.“
Achtung: Gilt für alle Altersgruppen, nicht nur Junge. Norwegen ehrlich mitnennen oder ganz weglassen.

---

## Station 2 · THE OPEN ROLE (2:45–4:30)

**F10 · Warum die Gesamtzahl so ruhig bleibt** · gelb (Fed-Analyse; Stand Januar/März 2026)
Dallas Fed (Januar 2026, Systembericht März 2026): Der Effekt auf die Gesamtarbeitslosigkeit ist klein, weil 20- bis 24-Jährige nur rund 9 % der Erwerbspersonen sind. Dazu: Wer einen Job hat, behält ihn meist (Entlassungsrate 1,0 %, F3).
Quellen: [Dallas Fed 2026/0106](https://www.dallasfed.org/research/economics/2026/0106) · [Fed-System März 2026](https://www.frbsf.org/research-and-insights/publications/system-research-dallas-fed/2026/03/young-workers-employment-drops-occupations-high-ai-exposure/)
Sag: „Young workers are less than a tenth of the workforce. Their door can close, and the national number barely moves.“
Achtung: Die 9 % gelten für 20–24, die Canaries-Gruppe ist 22–25.

**F11 · Die Stelle, die nie ausgeschrieben wird** · gelb (Logik der Statistik; BLS-Zahlen über Auszüge)
Eine gestrichene offene Stelle ist keine Entlassung: Sie steht bei keiner Entlassungszählung (Challenger zählt angekündigte Streichungen), sie fällt aus JOLTS (offene Stellen), ohne dass jemand arbeitslos wird. Sichtbar wird sie nur als niedrigere Einstellungsrate (F3). Wer sucht, zählt als arbeitslos, auch beim ersten Mal: im Oktober 2026 778.000 „new entrants“ (nie gearbeitet), 2,3 Mio. Wiedereinsteiger.
Quellen: [BLS Oktober 2026](https://www.bls.gov/news.release/archives/empsit_11062026.htm) · [BLS-Tabelle A-11](https://www.bls.gov/news.release/empsit.t11.htm)
Sag: „A layoff makes the news. A job that never gets posted makes nothing. There's no one to count.“
Achtung: Nicht „in keiner Statistik“ (0.3).

**F12 · Meta: 8.000 Stellen und 6.000 Türen** · gruen (mehrere unabhängige Berichte mit gleichem Wortlaut; Stand April 2026)
Memo von Personalchefin Janelle Gale, 23.4.2026: rund 8.000 Stellen (~10 %) ab 20.5.2026, dazu werden rund 6.000 offene Stellen geschlossen (NPR: „not hire for 6,000 open roles that it had intended to fill“). Begründung: „run the company more efficiently and to allow us to offset the other investments we're making“; „This is not an easy tradeoff“. Der größte Abbau seit 2023. Gleichzeitig plant Meta 2026 Investitionen von 115–135 Mrd. $ (Angaben schwanken).
Quellen: [CNBC 23.04.2026](https://www.cnbc.com/2026/04/23/meta-will-cut-10percent-of-workforce-as-it-pushes-more-into-ai.html) · [NPR 23.04.2026](https://www.npr.org/2026/04/23/nx-s1-5797855/meta-layoffs-10-percent-staff) · [OPB 23.04.2026](https://www.opb.org/article/2026/04/23/meta-will-lay-off-10percent-of-its-staff/) · [Las Vegas Sun 25.04.2026](https://lasvegassun.com/news/2026/apr/25/why-meta-is-laying-off-10-of-its-workforce/)
Sag: „When Meta cut eight thousand jobs this spring, it also closed six thousand jobs that had no one in them yet. Jobs that were waiting for someone. That someone will never know.“
Achtung: Die 8.000 sind echte Kündigungen; die Station tragen die 6.000. Investitionen nur ungefähr („more than a hundred billion dollars“). Gale nannte es „not an easy tradeoff“: kein Bösewicht (§1.7). Meta ist schon in #67/#78 Thema, aber nicht mit diesen Zahlen.

**F13 · Die Chefs sagen es offen** · gelb (Wortlaute aus Abschriften von Telefonkonferenzen; Stand Januar bis November 2026)
- Aneel Bhusri, Workday-Chef, Quartalskonferenz 24.11.2026: „I don't think we need necessarily more heads.“ … „stay flat with headcount like we do and reinvest that into AI automation.“ (Zuordnung zum Sprecher über die Investing.com-Abschrift; Workday ~20.900 Beschäftigte)
- Bill McDermott, ServiceNow-Chef, Quartalskonferenz 22.4.2026: „As you have attrition in the company, you don't have to backfill it.“ Belegschaft Anfang 2027 etwa wie Anfang 2026; später einige hundert Stellen gestrichen.
- Brian Moynihan, Bank of America, Quartalskonferenz Mitte Januar 2026: „We can just make decisions not to hire and let the headcount drift down.“
- Dara Khosrowshahi, Uber-Chef, Mai 2026 (Quartalskonferenz 6.5. und Podcast „Invest Like the Best“): „We are going to meter headcount increases.“ Das KI-Budget sei schnell verbraucht gewesen („We blew through our AI budget in a quarter, for the whole year essentially“, laut Benzinga; andere Berichte: in vier Monaten). Quartalskonferenz 5.8.2026: „The investments we're making in AI, they should result in productivity gains, and that should allow us to be moderating some of the headcount additions.“ Uber verkleinerte im Quartal zudem einige Bereiche um 10–20 %, den Kundendienst um 10 %.
- Umfrage (Fortune 18.3.2026): 66 % der CEOs wollen Einstellungen 2026 einfrieren oder kürzen.
Quellen: [Investing.com, Workday-Abschrift](https://www.investing.com/news/transcripts/earnings-call-transcript-workday-tops-q3-2026-estimates-but-shares-fall-93CH-5049275) · [Motley Fool, Workday-Abschrift 24.11.2026](https://www.fool.com/earnings/call-transcripts/2026/11/24/workday-wday-q3-2027-earnings-call-transcript/) · [Uber, Abschrift Q2 2026 (05.08.2026, PDF)](https://s23.q4cdn.com/407969754/files/doc_events/2026/Aug/05/Uber-Q2-26-Earnings-Call-Transcript.pdf) · [Motley Fool, Uber Q1 2026 (06.05.2026)](https://www.fool.com/earnings/call-transcripts/2026/05/06/uber-uber-q1-2026-earnings-call-transcript/) · [Let's Data Science (Uber)](https://letsdatascience.com/news/uber-slows-hiring-as-it-invests-in-ai-c51e4fca) · [People Matters (ServiceNow)](https://www.peoplematters.in/news/strategic-hr/servicenow-cuts-several-hundred-roles-as-ceo-targets-flat-headcount-in-2026-51104) · [Digital Today (ServiceNow)](https://www.digitaltoday.co.kr/en/view/50409/servicenow-ceo-says-ai-lets-firm-avoid-hiring-to-replace-natural-attrition) · [Axios Charlotte 16.01.2026](https://www.axios.com/local/charlotte/2026/01/16/bank-america-wells-fargo-ai-job-cuts) · [Fortune 18.03.2026](https://fortune.com/2026/03/18/corporate-america-ai-hiring-freeze-workforce-architecture/)
Sag: „The people who run these companies say it out loud. One bank chief: 'We can just make decisions not to hire and let the headcount drift down.'“ (Zitatkarte)
Achtung: Interesse nennen (§1.9a): Workday und ServiceNow verkaufen KI-Agenten; ihr eigenes flaches Personal ist auch Werbung. Bhusri-Zuordnung in der Abschrift am iMac prüfen (kann auch der Finanzchef sein). Uber-Wortlaute meist aus Zweitquellen; mit dem Budget war laut Berichten auch eines für ein bestimmtes KI-Programmierwerkzeug gemeint → nur „meter headcount increases“ nehmen, keine Werkzeugnamen (§1.10). Moynihan sagt Ähnliches schon seit 2022 (Fortune 2022/2023), und im Februar 2026 nannte er Ängste vor einem KI-„bloodbath“ übertrieben (Fortune) → ehrlich als Haltung eines Bankchefs, nicht als KI-Beweis. Workday nicht zugleich in Station 3 (0.7).

**F13a · Die Fed fragt nach: viermal mehr „weniger eingestellt“ als „entlassen“** · gruen (Auszug Primärseite Liberty Street Economics und mehrere Berichte; Stand Sept. 2026, regional)
Umfrage der New York Fed unter Firmen in New York und New Jersey (Liberty Street Economics, September 2026, „Businesses Are Using AI to Transform Work, Not Cut Jobs“): 61 % der Dienstleister und 51 % der Industriebetriebe nutzen KI. Von den Dienstleistern mit KI haben **4 % in den letzten sechs Monaten wegen KI entlassen** (Vorjahr 1 %), **15 % stellen wegen KI weniger ein** (Vorjahr 12 %), 13 % stellten mehr ein, um KI nutzen zu können. Kein Industriebetrieb meldete KI-Entlassungen. Bestehende Beschäftigte würden viel eher umgeschult als ersetzt.
Quellen: [Liberty Street Economics, Sept. 2026](https://libertystreeteconomics.newyorkfed.org/2026/09/businesses-are-using-ai-to-transform-work-not-cut-jobs/) · [Yahoo/Fortune: „much more likely to get retrained than fired“](https://www.yahoo.com/news/articles/much-more-likely-retrained-fired-152806375.html) · [AOL: „AI is causing a drop in hiring but few layoffs“](https://www.aol.com/ai-causing-drop-hiring-few-161955229.html)
Sag: „When the Federal Reserve asked companies directly, for every firm that let people go because of A.I., almost four had simply hired fewer.“
Achtung: Regional (NY/NJ), nur Firmen, die KI nutzen. Die 13 % „mehr eingestellt“ sind die ehrliche Gegenseite und passen zu Station 5. Damit ist die Notiz in F22 („4 % … widersprüchlich“) geklärt.

**F14 · Die C-Idee: KI wird mit Stellen bezahlt, die nie ausgeschrieben werden** · gelb (Deutung, gestützt auf F12 und F13)
Meta kürzte, um „the other investments“ auszugleichen; Workday will das Geld „into AI automation“ stecken. Uber-Finanzchef Balaji Krishnamurthy (Mai 2026, laut Berichten): Man habe den Nutzen der KI-Werkzeuge unterschätzt, die KI-Investitionen erhöht („re-upped our investment here“) und den Zuwachs beim Personal gesenkt. Revelio Labs: Firmen, die KI als Grund für Kürzungen nannten, bauten KI-Stellen in zwei Jahren um 11 % auf und strichen über 3 % der übrigen Stellen; bei fast der Hälfte sieht es eher nach Kostensenkung oder Korrektur nach zu vielen Einstellungen aus (Datum des Beitrags offen).
Quellen: F12, F13 · [Revelio Labs Blog](https://www.reveliolabs.com/blog/workforce-data-in-the-news)
Sag: „They aren't replacing people with A.I. yet. They're paying for A.I. with jobs that never get posted.“
Achtung: Deutung, kein Zitat. Nicht in Konzernkritik oder Blase kippen (#13, #19, §1.7): Anreiz und System, keine Gier.

**F15 · Ehrlich: Manche kündigen doch** · gelb (Wortlaut je Bericht leicht anders; Stand Februar 2026)
Block (Jack Dorsey), 26.2.2026: von rund 10.000 auf unter 6.000 Beschäftigte (~40 %); „a significantly smaller team using the tools can do more and do it better“, „intelligence tools have changed what it means to build and run a company“. Die Firma sei laut Dorsey nicht in Not.
Quellen: [Axios 26.02.2026](https://www.axios.com/2026/02/26/block-layoffs-ebay-dorsey-amazon-facebook) · [American Banker](https://www.americanbanker.com/payments/news/block-replacing-40-of-its-staff-with-ai) · [eWeek](https://eweek.com/news/block-layoffs-ai-driven-pivot-jack-dorsey)
Sag: „Some companies do fire. One payments company cut almost half its staff this year and pointed to A.I. But for most companies, the cut is quieter. They just stop filling seats.“
Achtung: Block war schon in #9 (4.000 Stellen, Zitatkarte Dorsey/Botha) → kurz, ohne neue Karte. Personen-Check Dorsey: keine aktuellen Schlagzeilen, alte Vorwürfe 2023/24 (Short-Seller, Behördenprüfung).

**F16 · Interviews in 58 Firmen (lieber weglassen)** · gelb (Eigenstudie eines KI-Herstellers, nicht repräsentativ, §1.10; Stand 23.11.2026)
Anthropic „Working with AI“ (23.11.2026, Mitautor Peter McCrory): 66 Interviews in 58 US-Firmen (Anthropic-Kunden). Zwei Drittel stellen wegen KI weniger ein, ein Drittel davon über nicht nachbesetzte Abgänge; nur 2 Firmen mit echtem Jobverlust durch KI, 10 stellen wegen KI mehr ein, 9 kürzten externe oder ausgelagerte Kräfte.
Quellen: [Mad Robot 25.11.2026 (Zweitquelle)](https://madrobot.blog/2026/11/25/anthropic-working-with-ai-hiring-less-offshore/) · Primärseite bei anthropic.com nicht gefunden
Achtung: F12 und F13 tragen die Station ohne diese Studie. Wenn doch: nur als „interviews at dozens of companies“, Original am iMac öffnen.

---

## Station 3 · THE WAY BACK (4:30–6:15)

**F17 · Goldman: Wer wegen KI geht, bleibt länger draußen** · gelb (Notiz nicht öffentlich, Inhalt in mehreren Berichten gleich; Stand Oktober 2026, Daten 2016–2025)
Goldman-Ökonom Pierfrancesco Mei, Notiz vom 29.10.2026: über 15.000 Entlassene der Jahre 2016–2025. Als „likely AI-displaced“ gelten die obersten 30 % eines Werts aus KI-Exposition des Berufs, KI-Nutzung der Branche und Wegfall der Stelle. Sie brauchten rund einen Monat länger bis zum neuen Job und waren nach einem Jahr mit rund 10 Prozentpunkten höherer Wahrscheinlichkeit noch arbeitslos. Ab 35: rund fünf Wochen länger, unter 35: rund drei. Jüngere, Akademiker und Städter hatten über zehn Jahre etwa halb so große Einkommensverluste wie die übrigen.
Quellen: [Fortune 30.10.2026](https://fortune.com/2026/10/30/goldman-sachs-ai-layoffs-displaced-workers-older-workers-past-tech-disruptions/) · [Axios 03.11.2026](https://www.axios.com/2026/11/03/ai-employment-technology-goldman-sachs) · [Allwork 10/2026](https://allwork.space/2026/10/goldman-sachs-research-finds-a-troubling-40-year-pattern-emerging-in-ai-era-layoffs/)
Sag: „Lose a job that A.I. can do after thirty-five, and the search takes about five weeks longer. A year later, you're noticeably more likely to still be looking.“
Achtung: „likely AI-displaced“ ist eine Schätzung, keine bestätigte KI-Ursache → „jobs A.I. can do“, nicht „lost to A.I.“. Daten bis 2025 → „in recent years“. „Ten percentage points“ ist für TV sperrig; im Bild zeigen.

**F18 · Das Warten wird länger** · gelb (BLS über Zweitquellen; Stand Oktober 2026)
Oktober 2026: rund 2,0 Mio. Langzeitarbeitslose (27 Wochen und mehr) = 27,6 % aller Arbeitslosen, laut CNBC der höchste Anteil seit Ende 2021. Durchschnittliche Suchdauer 27,1 Wochen (SHRM: höchster Wert seit September 2021). Cory Stahle (Ökonom, Indeed Hiring Lab): „More than a quarter of unemployed workers were searching for six months or longer in October, a share rarely seen outside the aftermath of a recession.“ Grund laut Zweitquelle: sinkende Chancen, eine Stelle zu finden, nicht mehr Entlassungen. AARP: 32 % der arbeitslosen Menschen ab 55 sind langzeitarbeitslos, bei 16–54 sind es 28,1 % (Monat am Original prüfen).
Quellen: [CNBC 06.11.2026](https://www.cnbc.com/2026/11/06/long-term-unemployment-october-jobs-report.html) · [SHRM 11/2026](https://www.shrm.org/topics-tools/news/talent-acquisition/bls-hr-jobs-unemployment-nov-2026) · [BLS Oktober 2026](https://www.bls.gov/news.release/archives/empsit_11062026.htm) · Allwork.Space 06.11.2026 (Stahle-Zitat; Link am iMac suchen) · [AARP Employment Data Digest](https://www.aarp.org/pri/topics/work-finances-retirement/employers-workforce/employment-data-digest/)
Sag: „More than a quarter of everyone out of work has been looking for six months or longer. Outside of a recession, that almost never happens.“
Achtung: Langzeitarbeitslosigkeit hat viele Gründe, nicht nur KI. „Höchster seit 2021“ nur bei CNBC. Stahle-Zitat nur über eine Quelle. Novemberzahl am 4.12. prüfen.

**F19 · Ältere in KI-nahen Jobs rutschen eher raus** · gelb (Kurzstudie; Stand Juni 2026)
Center for Retirement Research am Boston College, Brief IB 26-13 (Juni 2026, Geoffrey Sanzenbacher): Seit ChatGPT wechseln Ältere in stärker KI-exponierten Jobs etwas häufiger in die Arbeitslosigkeit.
Quellen: [CRR IB 26-13 (PDF)](https://crr.bc.edu/wp-content/uploads/2026/06/IB_26-13.pdf) · [CRR](https://crr.bc.edu/are-the-careers-of-older-workers-being-cut-short-by-ai/) · [CNBC 13.07.2026](https://www.cnbc.com/2026/07/13/ai-older-workers-careers.html)
Sag: „And older workers in these jobs are a little more likely than before to end up out of work.“
Achtung: „somewhat“ ernst nehmen: kleiner Effekt.

**F20 · Die Tür ist jetzt oft eine Maschine** · gelb (TV-Reportage und Gerichtsakten; Stand Oktober/November 2026)
60 Minutes Australia, „Computer Says No“ (11.10.2026, Reporterin Dimity Clancey): Software sortiert Bewerbungen vor (Schlüsselwörter, Knock-out-Fragen), oft bevor ein Mensch sie sieht. Karriereberaterin Leah Lambart berichtet von einer angeblichen Anweisung, niemanden über 40 in die engere Wahl zu nehmen (laut Zusammenfassung; Wortlaut am iMac aus den Untertiteln).
Mobley v. Workday (Bundesgericht Nordkalifornien): Derek Mobley bewarb sich laut Klage um 0:55 Uhr nachts als „Customer Services Specialist“ und hatte um 1:50 Uhr die Absage, weniger als eine Stunde später; nach eigener Angabe über 100 Absagen. Februar 2026: Das Gericht genehmigte die Benachrichtigung aller Bewerber ab 40 seit 24.9.2020. 10.11.2026: Workday beantragt, die Sammelklage (über 15.000 Bewerber) aufzulösen. Ein Urteil über die Haftung gibt es nicht. Workday bestreitet: Die Entscheidung treffe der Arbeitgeber.
Quellen: [YouTube DA_IhG1ZFl4](https://www.youtube.com/watch?v=DA_IhG1ZFl4) (TV, nur Karte) · [Forbes 29.05.2026](https://www.forbes.com/sites/sheilacallaham/2026/05/29/a-federal-judge-a-1967-law-and-a-billion-rejected-job-applications/) · [AI Governance for HR, Nov. 2026](https://www.aigovernanceforhr.com/p/the-mobley-v-workday-case-didnt-end) · [Gerichtsakte (Wisconsin Legislative Council)](https://docs.legis.wisconsin.gov/misc/lc/study/2024/2701/050_october_15_2024_meeting_10_00_a_m_ballrooms_b_and_c_memorial_student_center_upper_level_university_of_wisconsin_stout_302_10th_avenue_east_menomonie_wi/9_materials_distributed_by_sarah_alt/mobley_v_workday_inc)
Sag: „One man applied for a job at five to one in the morning. Before two, the answer was in his inbox. No.“
Achtung: Schon in #70 (30.11.): 1,1 Mrd. Absagen, „applicants over forty“ → nur als bewusster Rückgriff, die Uhrzeit ist neu. Behauptungen der Klage, kein Urteil; Workday bestreitet (immer mitsagen). „No human was awake“ (Titel eines Kommentarkanals) ist nicht belegt → nicht sagen. Wenn Workday in Station 2 vorkommt (Bhusri), hier nur „a big hiring-software company“.

**F21 · Manche rufen zurück** · gelb (Zweitquellen, Berater-Umfragen; Stand Juli bis Oktober 2026)
Ford holte laut CNBC (1.7.2026) rund 350 erfahrene Ingenieure zurück (Zusammenhang mit KI offen). Careerminds: ein Drittel der Firmen mit KI-Abbau stellte 25–50 % wieder ein; Visier: 5,3 % wieder eingestellt; Forrester: 55 % bereuen KI-Entlassungen. AP (29.10.2026): Ratgeber, was man bedenken sollte, wenn die Firma nach KI-Kürzungen zurückruft.
Quellen: [American Bazaar 01.07.2026](https://americanbazaaronline.com/2026/07/01/companies-reverse-ai-driven-layoffs-as-human-workers-return-483875/) · [CNBC Make It 30.10.2026](https://www.cnbc.com/make-it/2026/10/30/ai-rebounding-employees.html) · [US News/AP 29.10.2026](https://www.usnews.com/news/business/articles/2026-10-29/what-to-consider-if-a-company-that-made-ai-related-job-cuts-wants-you-back) · [AI Weekly (Careerminds)](https://aiweekly.co/alerts/careerminds-third-of-ai-layoffs-reversed-as-boomerang-spreads)
Sag (eher Station 5): „And some companies that let people go for A.I. are already calling them back.“
Achtung: Umfragen von Beratern mit Interesse, nicht am Original geprüft. Ford-Zahl ohne KI-Bezug nicht als KI-Beleg.

**F22 · Ehrlicher Moment: Ist KI nur die Ausrede?** · gelb (mehrere Stimmen, Stand Januar bis November 2026)
- Martha Gimbel, Yale Budget Lab, bei CNN (24.6.2026): „You know, there's evidence, for instance, from the Economic Innovation Group that the labor market is bad for young workers, for both those with a college degree and without, which suggests that whatever's going on is not AI. I think what makes it particularly hard is, frankly, economists don't have a good explanation for what's happening with young workers right now.“ (Wortlaut aus der Beschreibung des offiziellen CNN-Videos)
- Oxford Economics (Januar 2026, Zweitquelle): KI als Grund „conveys a more positive message to investors“ als schwache Nachfrage oder zu viele Einstellungen.
- Revelio Labs: fast die Hälfte der KI-begründeten Kürzungen sieht nach Kostensenkung aus (F14). Challenger Oktober: Die Wirtschaftslage hat KI als häufigsten Grund überholt (F4).
- Peter McCrory, Ökonomie-Chef bei Anthropic (Fortune 24.7.2026): bisher kein relativer Anstieg der Arbeitslosigkeit in exponierten Berufen (§1.10).
- Die Stanford-Autoren selbst: beschreibend, kein Kausalbeweis (F5). NY Fed (Sept. 2026): Beschäftigte werden viel eher umgeschult als ersetzt; 13 % der Firmen mit KI stellten sogar mehr ein (F13a).
Quellen: [CNN Quest Means Business, YouTube r6E9pI-ftfk (Beschreibung)](https://www.youtube.com/watch?v=r6E9pI-ftfk) · [Fortune 24.07.2026](https://fortune.com/2026/07/24/anthropic-peter-mccrory-dario-amodei-why-hasnt-it-killed-jobs/) · [angld.ai (Oxford Economics)](https://angld.ai/blog/ai-washing-how-to-read-the-2026-layoffs-companies-blame-on-ai) · [Revelio Labs Blog](https://www.reveliolabs.com/blog/workforce-data-in-the-news)
Sag: „Some economists say A.I. is mostly an excuse. One of them puts it bluntly: 'economists don't have a good explanation for what's happening with young workers right now.' Here's what the evidence does say: the big number is calm. The doors are not.“
Achtung: Gimbel = CNN → Zitatkarte, Kürzung nur mit „…“ und ohne Sinnänderung (sie meint: vermutlich nicht KI). Yale-Satz aus #41 nicht wiederholen. Urteil ohne Ich-Satz (§1.6). Altmans „AI washing“-Satz lieber nicht (Personen-Check gelb).

**F23 · Auflösung der Klickfrage** · gelb (Zusammenfassung aus F1–F20)
Ja, an den Türen: Junge kommen schwerer rein (F1, F5). Offene Stellen werden geschlossen statt besetzt, und die Chefs sagen das offen (F12, F13). Wer rausfliegt, kommt langsamer zurück (F17, F18). Die Gesamtquote bleibt ruhig (F2, F10).
Sag: „So yes. It has begun. Not at the desks. At the doors.“ Dann der Kernsatz (F35).
Achtung: „Apocalypse“ nur im Titel und im ersten Satz; das Urteil maßvoll (§1.3).

---

## Station 4 · 2030 (6:15–7:45)

**F24 · Amodeis Warnung, Wortlaut** · gelb (Axios-Text über Auszüge, Kernsatz ist Wiedergabe; Stand Mai 2025)
Axios, „Behind the Curtain: A white-collar bloodbath“ (28.5.2025), Wiedergabe von Axios: „AI could wipe out half of all entry-level white-collar jobs — and spike unemployment to 10-20% in the next one to five years, Amodei told us“. Direkte Zitate im selben Text: „Most of them are unaware that this is about to happen. It sounds crazy, and people just don't believe it.“ und „We, as the producers of this technology, have a duty and an obligation to be honest about what is coming. I don't think this is on people's radar.“ Das Fenster: Mai 2025 plus fünf Jahre = spätestens Mai 2030.
Davos (WEF „The Day After AGI“, 20.1.2026, Lizenz CC BY), laut Drittbericht: „The signature of this technology is it's going to take us to a world where we have very high GDP growth and potentially also very high unemployment and inequality.“ Ob der Satz in diesem Panel fiel, ist offen (clips.json C4).
Quellen: [Axios 28.05.2025](https://www.axios.com/2025/05/28/ai-jobs-white-collar-unemployment-anthropic) · [Fortune 28.05.2025](https://fortune.com/2025/05/28/anthropic-ceo-warning-ai-job-loss/) · [YouTube NnVW9epLlTM](https://www.youtube.com/watch?v=NnVW9epLlTM)
Sag: „Last year, the head of one of the biggest A.I. labs put a clock on this. Half of all entry-level office jobs, he warned, could disappear within five years. Five years runs out in 2030.“
Achtung: Die Axios-Wiedergabe war in #25 schon Karte → hier nur als Datum-Anker, ohne Anführungszeichen. Interesse (§1.9a): Er verkauft die Technik, vor der er warnt; Kritiker werfen ihm Angst-Rhetorik vor (Sacks, LeCun, Baker; Aug./Sept. 2026). §1.10. Garman widerspricht ihm direkt (F29): gutes Paar mit Station 5. Andere Amodei-Sätze von 2026 (Fox: „serious employment crisis“) haben kein gesichertes Datum und sind TV → nicht.

**F25 · Die größere Welle kommt mit dem nächsten Abschwung** · gelb (Prognose; Stand Oktober 2026)
Goldman Sachs (Fortune 22.10.2026): KI könnte rund 1 von 11 Beschäftigten (~9 %) verdrängen, vor allem in Rezessionen, wenn Firmen ohnehin umbauen. Laut Zweitquellen zum Goldman-Ausblick 2027 ist die KI-Entlassungswelle „postponed, not cancelled“.
Quellen: [Fortune 22.10.2026](https://fortune.com/2026/10/22/goldman-sachs-forecast-how-many-jobs-lost-to-ai-9-percent/) · [Startup Fortune](https://startupfortune.com/goldman-sachs-says-the-ai-layoff-wave-is-postponed-not-cancelled-as-apollo-slows-hiring/) · [CASRAI](https://casrai.org/news/goldman-sachs-2027-outlook-ai-layoff-wave-delayed-2026)
Sag: „Economists at one big bank expect the bigger change to come in the next downturn. In good times, doors close quietly. In hard times, companies rebuild without them.“
Achtung: Prognose ohne Datum; kein Doom (§1.3), die Wirksamkeit folgt im selben Akt (F27). „postponed, not cancelled“ nur aus Zweitquellen.

**F26 · Eine Firma ohne Anfänger (Szene 2030)** · gelb (Warnungen mit Interesse; Stand März bis Oktober 2026)
McDermott (CNBC „Squawk on the Street“, 13.3.2026): Die Arbeitslosigkeit junger Absolventen „could easily go into the mid-30s in the next couple of years“. Bhusri (Fortune „Titans and Disruptors“, 14.10.2026): „absolutely“ besorgt über KI-Verdrängung innerhalb von fünf Jahren. LaMoreaux: Ohne Einstiegsstellen fehlt in drei bis fünf Jahren die mittlere Ebene (F8).
Quellen: [CNBC 13.03.2026](https://www.cnbc.com/2026/03/13/software-ai-agents-college-graduate-unemployment.html) · [TechRadar](https://techradar.com/pro/so-much-of-the-work-is-going-to-be-done-by-agents-servicenow-ceo-says-graduate-unemployment-could-reach-30-percent-because-of-ai-agents) · [Fortune 15.10.2026](https://fortune.com/2026/10/15/fortune-500-titans-and-disruptors-of-industry-workday-ceo-aneel-bhusri-ai-future-of-work/) · [YouTube NzvrTjiagDs (Fortune-Kurzclip)](https://www.youtube.com/watch?v=NzvrTjiagDs)
Sag (Szene, als „SCENARIO · 2030“ markiert): „A company full of experts and no beginners. A twenty-four-year-old with a degree and no first job. It all works fine. Until the experts retire.“
Achtung: „mid-30s“ ist die Warnung eines Verkäufers von KI-Agenten in einer TV-Sendung (§1.9a, CNBC = nur Karte) → lieber weglassen. Szene kurz, ein Ort (Gerüst).

**F27 · Die Wendung: Türen sind Entscheidungen** · gelb (Synthese aus F22 und F28–F30)
Die Fachleute wissen nicht genau, wie viel davon KI ist (F22). Und mehrere große Firmen entscheiden gerade anders (F28–F30). Was eine Firma tut, ist eine Entscheidung, kein Gesetz.
Sag: „But a door isn't a law of nature. Someone decides to keep it shut. Someone can decide to open it.“

---

## Station 5 · THE NEW DOOR (7:45–9:15)

**F28 · IBM verdreifacht die Einstiegsstellen** · gelb (mehrere Berichte mit gleicher Kernaussage, keine Zahl; Stand Februar 2026)
Nickle LaMoreaux, Personalchefin von IBM, Charter „Leading with AI Summit“, New York, 10.2.2026: IBM verdreifacht 2026 die Einstiegsstellen in den USA, in vielen Abteilungen. Die Stellen wurden neu geschrieben: weniger Routine, mehr Kundenkontakt, Urteil, Prüfen und Steuern der KI. „And yes, it's for all these jobs that we're being told AI can do.“ Als „entry-level“ zählt IBM auch Wiedereinsteiger und Quereinsteiger (IBM-Sprecher zu Axios). Eine absolute Zahl nennt IBM nicht. Ihre eigene Personalabteilung senkte mit KI die Betriebskosten um 40 %.
Einwand: IBM strich im November 2025 mehrere Tausend Stellen („a low single-digit percentage“ von rund 270.000). Für „workforce rebalancing“ buchte IBM Januar bis September 2026 439 Mio. $ (Vorjahr 377 Mio. $, laut einem Tracker; keine Kopfzahl). Und IBM-Chef Arvind Krishna schätzte im NDTV-Interview (17.11.2026), KI-Agenten könnten in fünf Jahren die Hälfte der heutigen Büroarbeit übernehmen und zugleich neue Rollen schaffen (laut Videobeschreibung; ein anderer Bericht nennt „1 von 10 Beschäftigten“; Zahl widersprüchlich, TV-Sender).
Quellen: [Axios 13.02.2026](https://www.axios.com/2026/02/13/ai-ibm-tech-jobs) · [Fortune 13.02.2026](https://fortune.com/2026/02/13/tech-giant-ibm-tripling-gen-z-entry-level-hiring-according-to-chro-rewriting-jobs-ai-era/) · [Tom's Hardware](https://www.tomshardware.com/tech-industry/artificial-intelligence/ibm-triples-entry-level-hires-for-2026-despite-ai-adoption-bucking-industry-trends-chief-hr-officer-says-that-ai-can-do-most-entry-level-jobs-but-work-still-requires-a-human-touch) · [IBM Think](https://www.ibm.com/think/news/entry-level-roles-get-reset-ai) · [The Register 04.11.2025](https://www.theregister.com/2025/11/04/ibm_cutting_several_thousand_jobs/) · [Careery (Tracker)](https://careery.pro/blog/layoffs/ibm-layoffs)
Sag: „One of the oldest tech companies on earth is tripling the number of beginners it hires. Into the very jobs everyone says A.I. can do. And 'beginner' there includes people coming back to work.“ Einwand: „It also let thousands go last year. But it decided the door matters.“
Achtung: „triple“ ohne Basis → nie eine Zahl dazudichten. Der Wiedereinsteiger-Satz verbindet Tür 3 und Tür 4. Interesse: IBM verkauft KI-Beratung (§1.9a). Krishnas Satz ist gerade erst gefallen: ehrlich mitdenken (IBM stellt Anfänger ein, weil sich die Arbeit verändert, nicht weil sie bleibt), aber keine Zahl daraus.

**F29 · Amazon: 11.000 junge Leute** · gelb (Stand Juni 2026)
Matt Garman, Chef von Amazon Web Services, im Platformer-Podcast (23.6.2026) und bei Fortune (24.6.2026): Amazon holt 2026 rund 11.000 Praktikanten und Absolventen. „If you believe that half of jobs get wiped out, the whole economy collapses on itself.“ Schon im August 2025 nannte er die Idee, Junioren durch KI zu ersetzen, „one of the dumbest things I've ever heard“.
Einwand: Amazon strich seit Oktober 2025 rund 30.000 Bürostellen; Firmenchef Andy Jassy schrieb im Juni 2025, KI werde „reduce our total corporate workforce“. Die Platformer-Beschreibung nennt den Widerspruch selbst.
Quellen: [Fortune 24.06.2026](https://fortune.com/2026/06/24/amazon-web-services-ceo-matt-garman-bullish-on-entry-level-gen-z-talent-hiring-thousands-interns-graduates/) · [Platformer](https://platformer.news/matt-garman-aws-ceo-interview-ai-jobs) · [YouTube 0ii_Fl9R6bw](https://www.youtube.com/watch?v=0ii_Fl9R6bw) · [Fortune 16.12.2025](https://fortune.com/2025/12/16/aws-ceo-matt-garman-ai-displacing-junior-employees-dumbest-idea-amazon-layoffs/)
Sag (Einordnung vor dem Clip C5): „Amazon cut thousands of office jobs. And yet its cloud chief is hiring eleven thousand young people this year. He has an answer for the warning you just heard.“
Achtung: Interesse: AWS verkauft KI-Rechenleistung; Amazon investiert in Anthropic und OpenAI (§1.10). Den Gegenpunkt (30.000) immer mitsagen.

**F30 · Weitere Firmen** · gelb (Eigenangaben, teils Stand 2025)
Cloudflare: Ziel von 1.111 Praktikanten für 2026; Praktikanten wegen KI abzubauen sei „a misreading of the moment“ (Pressemitteilung 22.9.2025; ob erreicht, offen). Shopify: Praktikantenprogramm von rund 100 auf über 1.000 im Jahr (VP Engineering Farhan Thawar, Zweitquelle). Cognizant: Nachwuchs in den USA vervierfacht (rund 2.000; Zweitquelle ohne Datum).
Quellen: [BusinessWire 22.09.2025](https://www.businesswire.com/news/home/20250922281560/en/Cloudflare-Aims-to-Hire-1111-Interns-in-2026-to-Help-Train-the-Next-Generation-of-Technology-Leaders) · [CoderPad (Shopify)](https://coderpad.io/blog/hiring-developers/in-the-ai-era-shopify-is-investing-in-junior-engineers-not-cutting-them/)
Sag: „One internet company set a goal of eleven hundred interns. Cutting young hires because of A.I., it said, is 'a misreading of the moment.'“
Achtung: Cloudflare-Ziel stammt von 2025 → „set a goal“, nicht „hired“. Cognizant weglassen (keine datierte Quelle).

**F31 · Mit Assistent schneller gut, aber nicht ohne Lernen** · gelb (Studie, Stand Oktober 2026; Kundendienst-Studie Stand 2023)
NBER Working Paper 34851 (Cruces, Meijide, Galiani, Gálvez, Lombardi; überarbeitet Oktober 2026): Zufallsversuch mit 1.174 Erwachsenen (25–45 Jahre), eine Geschäftsaufgabe mit oder ohne KI-Assistent. Die Leistungslücke zwischen höher und weniger Gebildeten schrumpfte mit KI von 0,548 auf 0,139 Standardabweichungen, also um rund drei Viertel. In einer Folgeaufgabe ohne KI kam die Lücke zurück. Kundendienst-Studie (Brynjolfsson, Li, Raymond; Stand 2023): Neulinge mit KI 30–34 % produktiver.
Quellen: [NBER w34851, Überarbeitung (PDF)](https://www.nber.org/system/files/working_papers/w34851/revisions/w34851.rev1.pdf) · [NBER w34851 (PDF)](https://www.nber.org/system/files/working_papers/w34851/w34851.pdf)
Sag: „With an A.I. assistant, people without a degree closed most of the gap to people with one. Take the assistant away, and the gap came back. A.I. can lift a beginner. It can't do the learning for them.“
Achtung: Ehrlich doppelt: hilft, ersetzt das Lernen nicht. KI-Tutor ist ausgereizt (#11, #66, #74, #76) → als „working with an assistant“ erzählen. Kundendienst-Studie nur mit „Stand 2023“ oder weglassen.

**F32 · Lehre neu gedacht** · rot (dünn; Stand April 2026)
US-Arbeitsministerium (April 2026): Initiative für KI-Fähigkeiten in staatlich anerkannten Lehrprogrammen (Zweitquelle; Summe „243 Mio. $“ ungeprüft). Accenture: Lehrlinge rund 20 % der Einsteiger in Nordamerika (Jahr der Zahl offen). Aktuelle Rekordzahlen fand ich nicht.
Quellen: [metaintro (Zweitquelle)](https://www.metaintro.com/blog/dol-ai-apprenticeship-initiative-243-million-reskilling-career-path-2026) · [thewodm](https://thewodm.com/navigating-the-ai-ready-workforce-registered-apprenticeships-2026)
Achtung: Keine Zahl in den Text. Höchstens als Richtung („apprenticeships are coming back“) oder weglassen. Politik nur mit Amt.

**F33 · Menschen gehen neue Wege (optional)** · gelb (Reportagen; Stand September bis November 2026)
Washington Post/AP (30.9./1.10.2026), „Fearing AI, workers go back to school, seeking jobs that still need a human touch“: u. a. Keon Davis (Universität Wisconsin–Madison; ChatGPT kam in seinem dritten Studienjahr). Philadelphia Inquirer (7.11.2026): Bürokräfte wechseln in Lehramt, Pflege und Handwerk, mit Nachteilen.
Quellen: [Washington Post 30.09.2026](https://www.washingtonpost.com/education/2026/09/30/fearing-ai-workers-go-back-school-seeking-jobs-that-still-need-human-touch/) · [ADN/AP 01.10.2026](https://www.adn.com/nation-world/2026/10/01/fearing-ai-workers-go-back-to-school-seeking-jobs-that-still-need-a-human-touch/) · [Inquirer 07.11.2026](https://www.inquirer.com/business/ai-jobs-layoffs-workers-change-careers-teachers-trade-20261107.html)
Achtung: Nähe zu #25 (welche Jobs bleiben) → nur ein Satz. Pflege nicht als Roboter-Aufgabe (§1.9).

**F34 · Ein Gitter statt einer Leiter** · gelb (Interview; Stand April 2026)
Bharat Chandar (Stanford DEL, heute Forschungsleiter für KI-Ökonomie): KI als Lernwerkzeug könne die Karriereleiter in ein „career lattice“ verwandeln (EO-Video 16.4.2026, Kapitel 06:34 „From Career Ladder to Career Lattice“; Wortlaut offen).
Quellen: [YouTube FX0De_ccROU](https://www.youtube.com/watch?v=FX0De_ccROU)
Achtung: Leiter ist das Bild von #79 und #31 → nur, wenn ein Clip es trägt. Gleiche Quelle wie C1: zusammen höchstens 2 Clips und 20 s.

#64 in einem Satz (Gerüst): „And if the work itself shrinks, there's a bigger question: who pays the bills. That's its own film.“ Kein Fakt nötig; keine Zahl aus dem Grundeinkommensfilm.

---

## Schluss (9:15–10:00)

**F35 · Kernsatz und neues Schild** · (kein Fakt, Vorschläge für Jakob)
- Gerüst: „Nobody gets fired. They just stop hiring.“ → zu nah an #25 („They're just not being hired.“)
- Vorschlag 1: „The unemployment rate counts people. It doesn't count doors.“ (sachlich richtig, siehe 0.3)
- Vorschlag 2: „Nobody gets fired. The door just never opens.“
- Ende (Gerüst, hält): „So the question of this decade isn't who keeps their job. It's who keeps the door open.“
Achtung: Kein Clip im Schluss. Das neue Schild an der Glastür ohne echte Marke (z. B. „NOW HIRING · NO EXPERIENCE NEEDED“). Abo-Aufruf 2 nach dem Kernsatz.

---

## Gegenpositionen (für §3.5, je ein Satz)

| Aussage im Film | Einwand | Quelle | Umgang |
|---|---|---|---|
| Junge verlieren wegen KI den Einstieg | Auch Junge ohne Abschluss und in wenig exponierten Jobs haben es schwer; die Autoren sagen selbst „beschreibend, nicht kausal“, manche Trends begannen vor ChatGPT | Gimbel (CNN 24.6.2026), Paper Aug. 2026 | „A.I. is one reason. Maybe not the only one.“ |
| Firmen stellen wegen KI nicht ein | KI klingt für Investoren besser als schwache Nachfrage; fast die Hälfte der KI-begründeten Kürzungen sieht nach Kostensenkung aus | Oxford Economics (Jan. 2026), Revelio | Chefs mit Interesse ankündigen |
| Es hat schon begonnen | Gesamtarbeitslosigkeit ruhig (4,1 %), Entlassungen auf Dreijahrestief, kein relativer Anstieg in exponierten Berufen | BLS, Challenger, McCrory/Fortune 24.7.2026 | Genau das ist „quietly“ |
| Wer rausfliegt, kommt schwer zurück | Langzeitarbeitslosigkeit hat viele Gründe; „likely AI-displaced“ ist geschätzt | Goldman, BLS | „jobs A.I. can do“, nicht „lost to A.I.“ |
| Das Fenster schließt 2030 | Garman: dann „the whole economy collapses on itself“; Moynihan nannte Bloodbath-Ängste übertrieben (Fortune, Feb. 2026); Amodei hat Eigeninteresse, Kritik an „fear rhetoric“ | Fortune 24.6.2026, Fortune Feb. 2026 | Warnung, keine Prognose |
| Firmen stellen wegen KI nicht ein | Die meisten schulen eher um, als zu ersetzen; 13 % stellen sogar mehr ein | NY Fed (Sept. 2026) | als Hoffnungssignal in Station 5 nutzen |
| Manche Firmen öffnen die Tür | IBM ohne Zahl, IBM und Amazon bauen zugleich ab; IBM-Chef erwartet, dass Agenten viel Büroarbeit übernehmen (NDTV 17.11.2026); Cloudflare-Ziel stammt von 2025 | Axios, Fortune, The Register, NDTV | Einwand in einem Satz |
| KI macht Anfänger schneller gut | Ohne KI kehrt die Lücke zurück | NBER w34851 | „It can't do the learning for them.“ |

## Staunen-Fakten (Auswahl)

1. Seit drei Jahren liegt jeder einzelne Monat unter dem Vorjahr, 37 Mal in Folge (F1).
1a. Auf jede Firma, die wegen KI entlässt, kommen fast vier, die einfach weniger einstellen (NY Fed, F13a).
2. Meta schloss 6.000 Stellen, in denen noch niemand saß (F12).
3. Entlassungen auf Dreijahrestief, KI-begründete Kürzungen auf Jahrestief, und trotzdem verlieren die Jungen weiter (F1, F4).
4. Mehr als ein Viertel aller Arbeitslosen sucht seit über sechs Monaten, „rarely seen outside the aftermath of a recession“ (F18).
5. IBM verdreifacht die Anfänger, genau in den Jobs, „that we're being told AI can do“ (F28).
6. Mit Assistent schließt sich drei Viertel der Bildungslücke, ohne Assistent ist sie wieder da (F31).
7. Bewerbung um 0:55 Uhr, Absage vor 2 Uhr (F20; Rückgriff auf #70).

## Personen-Check (§2.5f), Stand 26.11.2026

| Person | Rolle im Film | Ampel | Befund |
|---|---|---|---|
| Bharat Chandar | C1, Stanford DEL | gruen | keine Schlagzeilen; Forschungsleiter KI-Ökonomie, Mitautor der Canaries-Studie |
| Bill McDermott | C2, ServiceNow-Chef | gruen (Interesse) | kein Skandal gefunden; Aktie 2026 stark gefallen (−39 % bis Mai); verkauft KI-Agenten |
| Aneel Bhusri | C4b/Karte, Workday-Chef | gelb | kein Skandal; Workday ist Beklagte in Mobley v. Workday (Altersdiskriminierung) und schon in #70 → nicht mit Station 3 kombinieren |
| Matt Garman | C5, AWS-Chef | gelb | kein Skandal; Amazon strich ~30.000 Bürostellen; Amazon investiert in Anthropic und OpenAI (§1.10) |
| Nickle LaMoreaux | C5b/Karte, IBM | gruen | keine Schlagzeilen; IBM-Abbau Nov. 2025 als Einwand |
| Dario Amodei | C4/Karte, Anthropic | gelb | Pentagon-Streit (Feb. 2026), Angriffe wegen „doomerism“ (Sept. 2026), Börsengang-Widersprüche (Axios 18.11.2026); §1.10; Jakob informieren |
| Brian Moynihan | Karte, Bank of America | gruen | keine aktuellen Schlagzeilen gefunden |
| Jack Dorsey | VO, Block | gruen | keine aktuellen Schlagzeilen; alte Vorwürfe 2023/24 |
| Nela Richardson | C3 optional, ADP | gruen | nicht gezielt geprüft, nichts aufgefallen |
| Martha Gimbel | Karte, Yale Budget Lab | gruen | nicht gezielt geprüft, nichts aufgefallen |
| Peter McCrory | VO, Anthropic | gelb | kein Skandal; Interessenkonflikt §1.10 |
| Derek Mobley | VO, Kläger | gruen | Privatperson in öffentlichem Verfahren; nur Angaben aus den Akten, keine Wertung |
| Sam Altman | (nicht verwenden) | gelb | siehe Bunker-Zettel; „AI washing“-Satz lieber nicht |
| Jensen Huang | — | rot | nicht zitieren, auch nicht im Bild |

## Schon in früheren Filmen (nicht wiederholen, höchstens bewusst kurz)

- #25 Jobs in This Order (13.11.): „They're just not being hired“, „first door closed“, „People with experience, in the very same jobs, are doing fine“, 19-%-Lücke, Challenger 121.401, Amodei-Axios-Karte, Brynjolfsson-Clip.
- #41 Gates (26.11.): 19-%-Lücke, „payroll data“, Yale „probably not, or not yet, the reason“.
- #49 Five Years (24.11.): „34 weeks“, „a quarter of pay“, Brynjolfsson-Clip.
- #70 Harari (30.11.): Workday-Klage, 1,1 Mrd. Absagen, „applicants over forty“.
- #72 Bunker (7.12.): Tür-Motiv, Station THE DOOR.
- #79 Worst Case (6.12.): „Nobody fired him“, „first rung of the ladder“, Brynjolfsson-Clips, Revelio −35 % Einstiegs-Ausschreibungen, Challenger.
- #9 One Person: Block-Abbau (4.000), Zitatkarte Dorsey/Botha.
- #31: Leiter-Bild. #11, #66, #74, #76: KI-Tutor.
- #54: WEF-Davos-Video NnVW9epLlTM mit anderem Amodei-Satz (Krebs heilen); #74: dasselbe Video mit Hassabis. Den Satz „very high unemployment“ hat kein Film benutzt.

## Nicht verifiziert

- Anthropic „Working with AI“ (23.11.2026): Primärseite nicht gefunden (F16).
- Stahle-Zitat nur über Allwork.Space (F18).
- Revelio 11 %/3 %: Datum des Beitrags offen (F14).
- Bhusri als Sprecher der Workday-Sätze (F13); Moynihan-Datum (F13).
- Amodeis Davos-Satz: ob im Panel „The Day After AGI“ gesagt (F24).
- Lambart-Wortlaut (F20); „1,1 Mrd.“ gegenüber „billions“ (Forbes) – ohnehin nicht nutzen.
- Ford 350: Zusammenhang mit KI (F21). DOL 243 Mio. $, Accenture 20 %, Cognizant (F30, F32).
- AARP-Werte: Monat (F18).
- Uber-Wortlaute (meist Zweitquellen, F13); Krishna-Zahl bei NDTV („half of white-collar work“ gegenüber „1 in 10 workers“, F28).

## Am iMac öffnen

1. ADP-Canaries Oktober (18.11.) und, sobald erschienen, November; Stanford-Paper Aug. 2026 (S. mit „reduced hiring“ und „codified knowledge“).
2. BLS Oktober (6.11.) und November (4.12.); JOLTS Oktober; Challenger November.
3. Fortune 30.10. und Axios 3.11. (Goldman); CNBC 6.11. (Langzeitarbeitslose); Allwork 6.11. (Stahle).
4. CNBC und NPR 23.4. (Meta-Memo); Investing.com/Motley Fool (Workday 24.11.); ServiceNow-Abschrift 22.4.; Axios Charlotte 16.1. (Moynihan); Uber-Abschriften 6.5. und 5.8.; Liberty Street Economics Sept. 2026 (NY Fed).
5. Axios 28.5.2025 (Amodei); WEF-Video NnVW9epLlTM (Satz suchen).
6. Axios und Fortune 13.2. (IBM); Fortune 24.6. (Garman); NBER w34851.
7. 60 Minutes Australia DA_IhG1ZFl4: Untertitel für Lambart (nur als Karte).
