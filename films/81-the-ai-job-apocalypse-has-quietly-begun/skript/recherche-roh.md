# Recherche roh · #81 „The AI Job Apocalypse Has Quietly Begun“

Stand: Donnerstag, 26.11.2026. Rohmaterial zu `faktenzettel.md` und `clips.json`: wie gesucht wurde, was die YouTube-Schnittstelle zu den Kandidaten liefert, was ungenutzt blieb. Für den Faktencheck am iMac und die nächste Runde, nicht für den Text.

## 1 · Wege und Grenzen

- **Web:** 78 Suchanfragen, ausgewertet wurden nur Suchauszüge. Originalseiten nicht geöffnet: Der einzige Abruf (digitaleconomy.stanford.edu) scheiterte an der Namensauflösung, Nachrichten- und Datenseiten waren auch per curl nicht erreichbar. Nicht umgangen.
- **YouTube:** Datenschnittstelle über den Proxy (`search`, `videos`, ohne key-Parameter), 31 Suchbegriffe, dazu gezielte Abrufe per Video-ID; gut 160 Videos gesichtet. Gelesen: Titel, Kanal, Datum, Länge, `licensedContent`, Untertitel-Flag (`caption`), Lizenz, Aufrufe, Beschreibung mit Kapiteln. Keine Untertitel, kein Ton. Die Tabellen unten sind am 26.11.2026 neu abgerufen.
- **Frühere Filme:** clips.json und Skripte gezielt nach Namen, Video-IDs, Zahlen und Kernsätzen durchsucht; Ergebnis im Faktenzettel unter „Schon in früheren Filmen“.
- **Untertitel-Flag:** „nein“ heißt nur, dass keine hochgeladenen Untertitel da sind. Automatische Untertitel kann es trotzdem geben: am iMac prüfen.

## 2 · Suchprotokoll Web (Anfragen im Wortlaut, nach Station)

### Hook und Station 1 · Junge, Arbeitslosenquote, Einstellungen · 17 Anfragen
- `"Canaries in the Coal Mine" Brynjolfsson update 2026 young workers AI-exposed employment`
- `22-25 year olds AI-exposed jobs employment -3.7% 36th consecutive month`
- `Invezz November 2026 young workers AI-exposed jobs 36 months decline Challenger 121,401`
- `"Canaries Dashboard" Stanford Digital Economy Lab monthly update young workers October 2026`
- `4cornerresources "35 months" young workers AI-exposed jobs source data year-over-year contraction`
- `adpresearch.com Canaries Dashboard employment AI-exposed occupations early-career shrank percent 2026`
- `ADP Research canaries dashboard September 2026 22 to 25 high exposure 3.7 percent`
- `BLS employment situation unemployment rate October 2026 released November 2026`
- `New York Fed labor market for recent college graduates unemployment rate 2026 update underemployment`
- `Challenger Gray October 2026 report hiring plans lowest since year to date 2026`
- `BLS October 2026 unemployment rate 16 to 24 youth teen unemployment long-term unemployed share 27 weeks`
- `Jack Dorsey Block February 2026 layoffs 4,000 AI quote "smaller" teams intelligence tools`
- `New York Fed college labor market Q3 2026 recent graduates 5.2% all workers young workers unemployment rate comparison`
- `"20 to 24" unemployment rate October 2026 BLS young adults jobless rate`
- `Invezz November 12 2026 young workers AI-exposed jobs 3.7% 36th month`
- `BLS October 2026 employment situation new entrants reentrants unemployed table A-11`
- `Canaries in the Coal Mine Brynjolfsson Chandar Chen tacit knowledge codified knowledge young workers automate augment`
→ Ergebnis: F1–F9, Abschnitt 0 Punkt 1–3 und 5. Invezz und 4 Corner Resources sind Zweitquellen; Primärquelle ist ADP Research mit Stanford DEL.

### Station 2 · offene Stellen, Chefs, Fed-Umfrage · 14 Anfragen
- `Meta layoffs 2026 8,000 jobs closed 6,000 open positions AI spending`
- `CEO 2026 "headcount" flat because of AI quote earnings call "we don't need to hire"`
- `Anthropic study 58 companies AI slows hiring two-thirds hiring freeze few layoffs 2026`
- `Meta memo April 2026 Janelle Gale "6,000" open roles "offset" investments wording layoffs`
- `Workday Q3 fiscal 2027 earnings call November 2026 headcount flat "reinvest" AI automation who said`
- `2026 CEO says workforce will stay flat or shrink because of AI Jassy Benioff Dimon Furner Walmart headcount quote`
- `ServiceNow Bill McDermott April 2026 headcount same start 2027 AI backfill attrition quote`
- `McDermott ServiceNow graduate unemployment could reach 30 percent AI agents No Priors podcast date`
- `Moynihan "let the headcount drift down" Bank of America AI date`
- `Andy Jassy 2026 AI corporate workforce fewer people statement shareholder letter headcount`
- `JOLTS September 2026 hires rate lowest since layoffs rate low "low hire, low fire" job openings`
- `Anthropic "Working with AI" interviews 58 companies hiring fewer attrition November 2026`
- `Uber Khosrowshahi "meter headcount" AI budget 2026 earnings call`
- `New York Fed Liberty Street 2026 survey firms AI laid off 4% hired fewer workers 15%`
→ Ergebnis: F10–F16 und F13a. Leer: Shopify und Salesforce ohne Aussage von 2026, Amazon (Jassy) 2026 nichts Neues; Anthropic-Studie ohne Primärseite (F16).

### Station 3 · Wiedereinstieg, Ältere, Einzelgeschichte · 18 Anfragen
- `Goldman Sachs workers displaced by AI unemployed longer one year Axios November 2026`
- `Goldman Sachs Pierfrancesco Mei AI displaced workers note October 2026 earnings losses re-employment Fortune`
- `2026 laid off mid-career worker replaced by AI applied hundreds of jobs still searching profile NPR OR "Washington Post" OR "New York Times" OR Guardian`
- `60 Minutes Australia middle aged job seekers AI unemployment crisis 2026 episode`
- `"lost my job to AI" 2026 named worker age 40s 50s copywriter OR translator OR recruiter story interview Guardian OR BBC OR NPR OR CNBC`
- `Derek Mobley Workday lawsuit status 2026 collective action age over 40 ruling`
- `2026 "replaced by AI" laid off "applied to" jobs months later still unemployed named 52-year-old OR 48-year-old OR 45-year-old worker article`
- `Washington Post 2026 AI layoffs workers over 40 struggle to find new jobs named profile long-term unemployed white-collar`
- `"Fearing AI, workers go back to school seeking jobs that still need a human touch" Washington Post September 2026`
- `New York Times 2026 laid off AI older job seekers "hundreds of applications" profile named tech worker 50s`
- `60 Minutes "Computer says no" October 2026 recruiter made redundant name Dimity Clancey AI job seekers over 40 story`
- `Business Insider 2026 essay "I was laid off" AI replaced my role over 40 "as told to" job search months`
- `Derek Mobley rejected "a.m." less than an hour after applying Workday 100 applications interview story`
- `CNBC October 30 2026 AI-driven layoffs boomerang employees "pulled the plug too quickly" named rehired worker`
- `CNBC November 6 2026 long-term unemployment October jobs report 27.6% highest since 2021 who is affected white-collar`
- `Boston College Center for Retirement Research June 2026 brief older workers AI exposure exit unemployment`
- `Indeed Hiring Lab October 2026 jobs report quote "More than a quarter of unemployed workers were searching for six months or longer"`
- `Cory Stahle Indeed "more than a quarter of unemployed" six months October 2026`
→ Ergebnis: F17–F23. Leer: keine Person mit Namen (Job wegen KI weg, ab 45, kein Wiedereinstieg) in seriösen Quellen. „Dimity Clancey“ in einer Anfrage ist die Reporterin von 60 Minutes Australia, keine Betroffene.

### Gegenposition · 4 Anfragen
- `Fortune July 24 2026 Anthropic economist Peter McCrory AI jobs unemployment interview`
- `Revelio Labs 2026 AI layoffs excuse "AI washing" entry-level postings analysis Lisa Simon`
- `Yale Budget Lab AI labor market update November 2026 occupational mix no discernible disruption`
- `"AI washing" layoffs 2026 Oxford Economics New York Fed survey companies blame AI cuts study`
→ Ergebnis: F22 und Tabelle „Gegenpositionen“. Yale Budget Lab nur zum Abgleich (schon #41).

### Station 4 · Amodei und 2030 · 5 Anfragen
- `Amodei Axios May 28 2025 "white-collar bloodbath" exact quote "half of all entry-level white-collar jobs" "10-20%"`
- `Axios "Behind the Curtain" Amodei quotes "We, as the producers of this technology, have a duty and an obligation to be honest about what is coming" "Most of them are unaware"`
- `Amodei 2026 interview entry-level jobs prediction update "one to five years" still stands video`
- `City AM Amodei 80 per cent junior jobs law consulting finance five years date 2026`
- `Amodei May 2026 "serious employment crisis" entry-level jobs where said`
→ Ergebnis: F24–F27. Leer: Ein Video des Axios-Gesprächs (Mai 2025) fand ich nicht.

### Station 5 · Was die Tür öffnet · 7 Anfragen
- `IBM entry-level hiring 2026 triple AI Nickle LaMoreaux young workers more hires`
- `"LaMoreaux" IBM triple entry-level quote "the companies three to five years from now" Charter summit February 2026`
- `companies hiring more junior engineers because AI makes them productive faster 2026 Cloudflare interns 1,111 Shopify interns`
- `2026 study AI assistant new hires ramp up faster onboarding novices productivity field experiment`
- `2026 study generative AI narrows gap junior versus experienced workers novices learn faster randomized trial NBER`
- `apprenticeships 2026 AI entry-level new model companies "apprenticeship" white-collar tech record numbers`
- `Arvind Krishna NDTV November 2026 AI agents half of white-collar work five years`
→ Ergebnis: F28–F34. Leer: kein Beleg für Rekordzahlen bei Lehrstellen; zu KI-Hilfe im Job 2026 nur NBER w34851.

### Clip-Wortlaute über Abschriften und Berichte · 4 Anfragen
- `eomag Bharat Chandar interview transcript Stanford Digital Economy Lab "career lattice" hiring young workers quote`
- `McDermott No Priors April 2026 "attrition" "backfill" quote ServiceNow headcount Sarah Guo`
- `Matt Garman Platformer podcast June 2026 11,000 junior employees Amazon early career hiring quote "dumbest"`
- `eomag Bharat Chandar career ladder career lattice interview transcript`
→ Ergebnis: clips.json (C1, C2, C5), Wortlaute dort gelb.

### Personen-Check (§2.5f) · 9 Anfragen
- `Bill McDermott ServiceNow controversy November 2026`
- `Aneel Bhusri Workday CEO November 2026`
- `Matt Garman AWS CEO controversy 2026`
- `Nickle LaMoreaux IBM entry-level hiring triple 2026`
- `Bharat Chandar Stanford Digital Economy Lab canaries 2026 interview`
- `Dario Amodei controversy November 2026`
- `Nickle LaMoreaux IBM layoffs November 2026`
- `Jack Dorsey Block controversy October November 2026`
- `Brian Moynihan Bank of America news November 2026`
→ Ergebnis: Faktenzettel, Tabelle „Personen-Check“. Ohne eigene Suche: Khosrowshahi und Lambart (offen), Richardson und Gimbel („nicht gezielt geprüft“).

## 3 · Suchbegriffe YouTube

- `60 Minutes Australia middle aged job seekers AI`
- `McDermott ServiceNow No Priors headcount`
- `Bill McDermott podcast 2026 AI agents hiring attrition`
- `Aneel Bhusri 2026 interview AI headcount`
- `Matt Garman junior developers dumbest thing`
- `Bharat Chandar canaries young workers AI`
- `Nela Richardson ADP canaries dashboard young workers`
- `Fed chair press conference AI young college graduates hiring 2026`
- `Nickle LaMoreaux IBM entry level hiring`
- `Dario Amodei entry level jobs half white collar`
- `Dario Amodei Davos 2026 jobs`
- `Amodei unemployment warning interview 2026`
- `World Economic Forum The Day After AGI Hassabis Amodei`
- `Davos 2026 Amodei Hassabis panel World Economic Forum`
- `Goldman Sachs Exchanges AI jobs displaced workers 2026`
- `Derek Mobley Workday lawsuit interview`
- `laid off at 50 AI job search older workers 2026 interview`
- `Cory Stahle Indeed long-term unemployment 2026`
- `Stanford Digital Economy Lab AI economic indicators briefing`
- `Bharat Chandar canaries`
- `Stanford Digital Economy Lab canaries dashboard`
- `Economics of Work Erik Brynjolfsson Revelio`
- `Nela Richardson ADP young workers AI hiring`
- `Nickle LaMoreaux IBM entry level`
- `Peter McCrory Anthropic economist unemployment`
- `Martha Gimbel Budget Lab AI labor market`
- `Workday earnings call Q3 fiscal 2027`
- `ServiceNow McDermott backfill attrition headcount`
- `Arvind Krishna hire college graduates AI`
- `IBM entry level hiring LaMoreaux interview`
- `Arvind Krishna jobs AI interview 2026`

## 4 · YouTube-Kandidaten (Abruf 26.11.2026)

### 4a · Empfehlung und Alternativen (Details in clips.json)

| ID | Kanal | Upload | Länge | licensedContent | Untertitel (Flag) | Lizenz | Aufrufe | Rolle, Grund |
|---|---|---|---|---|---|---|---|---|
| [FX0De_ccROU](https://www.youtube.com/watch?v=FX0De_ccROU) | EO | 16.04.2026 | 15:42 | ja | ja | Standard | 160.637 | **C1** Chandar (Stanford DEL), Kapitel 01:05; Musik prüfen |
| [tNNFJa5pUEg](https://www.youtube.com/watch?v=tNNFJa5pUEg) | No Priors: AI, Machine Learning, Tech, & Startups | 17.04.2026 | 57:28 | nein | nein | Standard | 51.887 | **C2** McDermott (ServiceNow), vermutlich Kapitel 39:06 |
| [NnVW9epLlTM](https://www.youtube.com/watch?v=NnVW9epLlTM) | World Economic Forum | 20.01.2026 | 32:11 | nein | nein | CC BY | 78.254 | **C4** Amodei, Stelle offen; Video schon in #54 und #74 (andere Sätze) |
| [0ii_Fl9R6bw](https://www.youtube.com/watch?v=0ii_Fl9R6bw) | Casey Newton | 23.06.2026 | 1:02:12 | nein | nein | Standard | 18.706 | **C5** Garman (AWS), Kapitel 38:31 |
| [o_CkCKeK5Ao](https://www.youtube.com/watch?v=o_CkCKeK5Ao) | AAAS_org | 29.10.2026 | 18:32 | nein | nein | Standard | 70 | C1b Chandar-Vortrag, keine Kapitel, Stelle offen |
| [WJvNU10hefo](https://www.youtube.com/watch?v=WJvNU10hefo) | Stanford Digital Economy Lab | 23.07.2026 | 1:00:08 | nein | nein | Standard | 1.299 | C1c Webinar (Brynjolfsson, Richardson, Chandar u. a.), keine Kapitel |
| [Te5F1eL5q2A](https://www.youtube.com/watch?v=Te5F1eL5q2A) | Charles Schwab | 09.10.2026 | 45:03 | nein | ja | Standard | 6.438 | C3 optional, Richardson (ADP), letzter Teil der Folge |
| [MhZK1bOqkE4](https://www.youtube.com/watch?v=MhZK1bOqkE4) | Fortune Magazine | 14.10.2026 | 39:38 | nein | ja | Standard | 90.200 | C4b Bhusri (Workday), Kapitel 04:05 oder 18:08; Workday-Doppelrolle |
| [VQQSXRL_qdc](https://www.youtube.com/watch?v=VQQSXRL_qdc) | Charter | 11.02.2026 | 19:28 | nein | nein | Standard | 2.260 | C5b LaMoreaux (IBM), vermutlich hinteres Drittel |
| [eDctSfipdDE](https://www.youtube.com/watch?v=eDctSfipdDE) | Revelio Labs | 18.11.2026 | 52:47 | nein | nein | Standard | 357 | C5c Brynjolfsson, Kapitel 31:02; nur mit Jakobs Okay |

### 4b · Hilfsclips zum Wiederfinden der Stelle

| ID | Kanal | Upload | Länge | licensedContent | Untertitel (Flag) | Lizenz | Aufrufe | Rolle, Grund |
|---|---|---|---|---|---|---|---|---|
| [6qTr3KXZfis](https://www.youtube.com/watch?v=6qTr3KXZfis) | No Priors: AI, Machine Learning, Tech, & Startups | 18.04.2026 | 1:04 | nein | nein | Standard | 3.680 | Kurzclip zu C2, nur zum Wiederfinden; Titel übertreibt („Replaced 90% of Workforce“) |
| [NzvrTjiagDs](https://www.youtube.com/watch?v=NzvrTjiagDs) | Fortune Magazine | 14.10.2026 | 1:17 | ja | nein | Standard | 16.333 | Kurzclip zu C4b, nur zum Wiederfinden |

### 4c · Gesichtet, nicht genommen

| ID | Kanal | Upload | Länge | licensedContent | Untertitel (Flag) | Lizenz | Aufrufe | Rolle, Grund |
|---|---|---|---|---|---|---|---|---|
| [OWq3_G6LjEk](https://www.youtube.com/watch?v=OWq3_G6LjEk) | Revelio Labs | 20.11.2026 | 1:32 | nein | nein | Standard | 130 | Brynjolfsson: ein Finanzchef misst den KI-Erfolg nur am Stellenabbau (passt zu Station 2). Vermutlich Ausschnitt aus eDctSfipdDE, dann mit C5c ein Quellvideo (max. 2 Clips/20 s). Brynjolfsson schon #25, #49, #79 → nur mit Jakobs Okay |
| [FNoVS9e4GYk](https://www.youtube.com/watch?v=FNoVS9e4GYk) | Revelio Labs | 23.11.2026 | 1:59 | nein | nein | Standard | 63 | Brynjolfsson: 19-%-Lücke, laut Beschreibung „isn't coming from layoffs“ → 19 % schon in #25 und #41, nicht nehmen |
| [R9347HaSwVY](https://www.youtube.com/watch?v=R9347HaSwVY) | Revelio Labs | 24.11.2026 | 0:46 | nein | nein | Standard | 73 | Brynjolfsson: „flying blind“ (KI-Folgen schwer messbar); laut Beschreibung aus „The Economics of Work“ |
| [thusYwSU8A8](https://www.youtube.com/watch?v=thusYwSU8A8) | Revelio Labs | 25.11.2026 | 1:31 | nein | nein | Standard | 562 | Brynjolfsson: „Turing Trap“, Gewinn durch Neues statt Ersatz; Hoffnung, aber kein Tür-Thema |
| [y7ELbRd5c0o](https://www.youtube.com/watch?v=y7ELbRd5c0o) | World Governments Summit | 13.09.2026 | 6:16 | nein | nein | Standard | 1.292 | Krishna (IBM) beim World Governments Summit: Konferenz (gelb); Thema Produktivität und Bevölkerungsrückgang, nicht Einstieg; keine Kapitel; Aufnahmedatum aus der Beschreibung nicht ersichtlich |
| [nj0u8PGjZF4](https://www.youtube.com/watch?v=nj0u8PGjZF4) | Semafor | 16.04.2026 | 41:31 | nein | nein | Standard | 97.376 | Krishna bei Semafor („The CEO Signal“): Medienhaus (gelb); Beschreibung nennt Red Hat und Quantencomputer, keine Stelle zu Jobs, keine Kapitel |
| [eM3lZt3UOcw](https://www.youtube.com/watch?v=eM3lZt3UOcw) | Reuters | 07.10.2026 | 31:27 | ja | nein | Standard | 4.859 | Richardson (ADP) bei Reuters: Agentur (gelb), licensedContent → Content-ID-Risiko; laut Beschreibung „younger workers are feeling the impact first“. Ersatz für C3, keine Kapitel |
| [OIwmfv2x9us](https://www.youtube.com/watch?v=OIwmfv2x9us) | Reuters | 30.03.2026 | 0:58 | ja | nein | Standard | 5.702 | Powell (Fed) vor Harvard-Studierenden, Reuters (gelb, licensedContent): laut Beschreibung optimistisch für Absolventen trotz „very low job creation“. Stand März 2026; Amt zum Release prüfen |
| [WiQbQaFH3QM](https://www.youtube.com/watch?v=WiQbQaFH3QM) | ET Digital | 02.03.2026 | 33:30 | ja | nein | Standard | 2.424 | Krishna bei Economic Times (März 2026): Medienhaus, licensedContent |
| [Bfg7Wei3W7g](https://www.youtube.com/watch?v=Bfg7Wei3W7g) | ET Front Row | 18.11.2026 | 33:30 | nein | nein | Standard | 844 | gleicher Titel und gleiche Länge wie WiQbQaFH3QM, vermutlich Neu-Upload |
| [iZgdGg8-T0M](https://www.youtube.com/watch?v=iZgdGg8-T0M) | Decoder with Nilay Patel | 01.12.2025 | 1:01:19 | ja | nein | Standard | 18.561 | Krishna bei Decoder: Dezember 2025, zu alt (§2.5b) |
| [6Tuq-vGoUFY](https://www.youtube.com/watch?v=6Tuq-vGoUFY) | Workday | 14.10.2026 | 2:48:11 | nein | nein | Standard | 8.881 | Workday-Rising-Keynote (Firmenkanal): Workday-Doppelrolle (§1.7) → nicht |
| [g8h48wpUHcw](https://www.youtube.com/watch?v=g8h48wpUHcw) | World Economic Forum Video | 20.01.2026 | 0:14 | nein | ja | Standard | 48 | WEF-Nebenkanal, Amodei 14 s, Standardlizenz (nicht CC BY); Titel passt nicht zum Thema, nicht ausgewertet |
| [hoDYYCyxMuE](https://www.youtube.com/watch?v=hoDYYCyxMuE) | World Economic Forum | 21.01.2026 | 35:13 | nein | nein | CC BY | 178.631 | WEF, Jensen Huang → §2.5f, nicht |

### 4d · Nur Zitatkarte oder gar nicht (TV, große Medienhäuser, Neu-Uploads, §1.10)

| ID | Kanal | Upload | Länge | licensedContent | Untertitel (Flag) | Lizenz | Aufrufe | Rolle, Grund |
|---|---|---|---|---|---|---|---|---|
| [DA_IhG1ZFl4](https://www.youtube.com/watch?v=DA_IhG1ZFl4) | 60 Minutes Australia | 11.10.2026 | 25:42 | ja | ja | Standard | 1.363.075 | 60 Minutes Australia, Hauptbeitrag (Lambart-Untertitel am iMac) |
| [Dz0DK4mm6os](https://www.youtube.com/watch?v=Dz0DK4mm6os) | 60 Minutes Australia | 11.10.2026 | 1:44 | ja | nein | Standard | 14.443 | 60 Minutes Australia, Ausschnitt |
| [RvFqBNY10y0](https://www.youtube.com/watch?v=RvFqBNY10y0) | 60 Minutes Australia | 11.10.2026 | 14:08 | ja | nein | Standard | 33.773 | 60 Minutes Australia, Extra Minutes |
| [KBc_tanUo-0](https://www.youtube.com/watch?v=KBc_tanUo-0) | 60 Minutes Australia | 12.10.2026 | 1:56 | ja | nein | Standard | 22.530 | 60 Minutes Australia, Ausschnitt (Kläger) |
| [_gh-qFxl9I8](https://www.youtube.com/watch?v=_gh-qFxl9I8) | 60 Minutes Australia | 14.10.2026 | 1:44 | ja | nein | Standard | 9.156 | 60 Minutes Australia, Ausschnitt |
| [r6E9pI-ftfk](https://www.youtube.com/watch?v=r6E9pI-ftfk) | Quest Means Business | 25.06.2026 | 5:33 | nein | ja | Standard | 174 | CNN, Gimbel (Wortlaut der Karte aus der Beschreibung) |
| [hdytGbycFSU](https://www.youtube.com/watch?v=hdytGbycFSU) | The Budget Lab | 25.06.2026 | 5:00 | nein | ja | Standard | 113 | Budget Lab, Upload des CNN-Ausschnitts |
| [6ceWNov6Tno](https://www.youtube.com/watch?v=6ceWNov6Tno) | Bloomberg Podcasts | 07.07.2026 | 4:41 | ja | ja | Standard | 2.090 | Bloomberg, Gimbel |
| [iXUXAcgjFWc](https://www.youtube.com/watch?v=iXUXAcgjFWc) | NDTV | 17.11.2026 | 45:25 | ja | nein | Standard | 218.680 | NDTV, Krishna (Einwand F28) |
| [OEMSCZkaK60](https://www.youtube.com/watch?v=OEMSCZkaK60) | NDTV Profit | 18.11.2026 | 5:51 | ja | nein | Standard | 334.403 | NDTV Profit, Krishna; Titelzahl ungeprüft |
| [j4bARzQmqkU](https://www.youtube.com/watch?v=j4bARzQmqkU) | NDTV | 20.01.2026 | 32:03 | ja | nein | Standard | 244.198 | NDTV, Davos, Krishna |
| [bS2Jo8m9kz0](https://www.youtube.com/watch?v=bS2Jo8m9kz0) | CNN | 29.10.2025 | 1:31 | ja | nein | Standard | 48.365 | CNN, Krishna 2025 |
| [exV3avZIa9w](https://www.youtube.com/watch?v=exV3avZIa9w) | CNBC Television | 07.11.2025 | 1:07 | ja | nein | Standard | 13.135 | CNBC, Krishna 2025 |
| [_SGuiHDqLFk](https://www.youtube.com/watch?v=_SGuiHDqLFk) | FRANCE 24 English | 06.10.2026 | 6:21 | ja | nein | Standard | 7.051 | France 24, ADP-Daten |
| [3I-xv56cBUY](https://www.youtube.com/watch?v=3I-xv56cBUY) | Business Insider | 01.09.2026 | 16:39 | ja | ja | Standard | 4.081.441 | Business Insider, Doku |
| [Ln3PTyByci0](https://www.youtube.com/watch?v=Ln3PTyByci0) | 60 Minutes | 17.11.2025 | 0:46 | ja | nein | Standard | 111.294 | 60 Minutes (CBS), Amodei |
| [zju51INmW7U](https://www.youtube.com/watch?v=zju51INmW7U) | CNN | 30.05.2025 | 10:47 | ja | ja | Standard | 2.227.093 | CNN, Amodei 2025 |
| [AguYtsotGr8](https://www.youtube.com/watch?v=AguYtsotGr8) | CNN | 13.09.2026 | 1:58 | ja | nein | Standard | 45.695 | CNN, Amodei |
| [K7F6ohcBJus](https://www.youtube.com/watch?v=K7F6ohcBJus) | The Wall Street Journal | 20.01.2026 | 32:08 | ja | nein | Standard | 189.982 | WSJ, Amodei in Davos |
| [VTnGzWlV6X8](https://www.youtube.com/watch?v=VTnGzWlV6X8) | WSJ Events | 15.05.2026 | 31:44 | ja | nein | Standard | 187.046 | WSJ Events, Amodei |
| [x2VHFgyawPE](https://www.youtube.com/watch?v=x2VHFgyawPE) | Bloomberg Originals | 17.06.2026 | 1:10:05 | ja | ja | Standard | 1.005.898 | Bloomberg, Amodei |
| [eu3zL5CKvMA](https://www.youtube.com/watch?v=eu3zL5CKvMA) | Bloomberg Originals | 10.06.2026 | 1:50 | ja | nein | Standard | 85.026 | Bloomberg, Amodei |
| [02YLwsCKUww](https://www.youtube.com/watch?v=02YLwsCKUww) | DRM News | 20.01.2026 | 31:12 | ja | nein | Standard | 1.307.815 | Neu-Upload des WEF-Panels (DRM News) |
| [9Zz2KrBDXUo](https://www.youtube.com/watch?v=9Zz2KrBDXUo) | DWS News | 20.01.2026 | 31:05 | ja | nein | Standard | 189.348 | Neu-Upload des WEF-Panels (DWS News) |
| [BjT27aaM_FY](https://www.youtube.com/watch?v=BjT27aaM_FY) | Institute of Politics at Harvard Kennedy School | 23.09.2026 | 1:02:43 | nein | ja | Standard | 199.947 | Harvard IOP, McCrory (Anthropic, §1.10) |
| [8whrLENX1EM](https://www.youtube.com/watch?v=8whrLENX1EM) | MTS  | 22.08.2026 | 26:32 | nein | nein | Standard | 6.538 | MTS, McCrory (Anthropic, §1.10) |

### 4e · Marktcheck: kleine Kanäle mit demselben Gedanken (zu Abschnitt 0 Punkt 4)

Titel mit dem Gedanken „nicht gefeuert, nur nicht eingestellt“ oder „die Jungen kommen nicht rein“: höchstens 160 Aufrufe. Der Gedanke ist verbreitet, aber noch nicht groß erzählt. Zahlen in diesen Titeln (z. B. „−11%“) sind nicht geprüft, nicht übernehmen.

| ID | Kanal | Upload | Länge | Aufrufe | Titel |
|---|---|---|---|---|---|
| [RPy82w6WHKE](https://www.youtube.com/watch?v=RPy82w6WHKE) | Plaintensor | 08.09.2026 | 5:16 | 16 | Nobody Got Fired. Entry-Level Hiring Fell Anyway. |
| [gASiIvHmrI4](https://www.youtube.com/watch?v=gASiIvHmrI4) | AgenticLarper | 31.07.2026 | 9:51 | 3 | AI Isn't Firing People. It's Just Not Hiring Them. |
| [YMgwJruhE9g](https://www.youtube.com/watch?v=YMgwJruhE9g) | Human Capital | 10.11.2026 | 18:35 | 160 | Companies Are Paying For AI By Not Hiring You |
| [jEO20FVc1Cw](https://www.youtube.com/watch?v=jEO20FVc1Cw) | money4.0 | 22.10.2026 | 11:31 | 146 | AI Layoffs Fell to #5. The Real Crisis Is Hiring |
| [BlgHstXRWW8](https://www.youtube.com/watch?v=BlgHstXRWW8) | Why Cents | 21.10.2026 | 17:54 | 8 | Layoffs Are Near Record Lows. So Why Can't You Get Hired? |
| [wUqwyVhzlzA](https://www.youtube.com/watch?v=wUqwyVhzlzA) | The Asterisk | 19.11.2026 | 10:38 | 35 | Real Reason Why New Grads Can't Find Jobs When Unemployment Is Only 4% |
| [9WYmA0DvOsQ](https://www.youtube.com/watch?v=9WYmA0DvOsQ) | FractalState | 26.11.2026 | 8:16 | 1 | Young Workers in AI-Exposed Jobs: −11%. And It Wasn't From Layoffs. |
| [rJ-dYJ8ZDF8](https://www.youtube.com/watch?v=rJ-dYJ8ZDF8) | NookWire | 11.11.2026 | 4:17 | 4 | The real AI jobs warning is in who gets hired |
| [iBisJGhHZFs](https://www.youtube.com/watch?v=iBisJGhHZFs) | The Data Ahead | 12.09.2026 | 14:08 | 26 | Stanford opened the payroll records. The entry level was missing. |
| [kFxJvuLVItE](https://www.youtube.com/watch?v=kFxJvuLVItE) | PDOutlook | 15.08.2026 | 5:04 | 9 | What Survives AI #14: The ladder is being pulled up |
| [KIwuME1FKOI](https://www.youtube.com/watch?v=KIwuME1FKOI) | They Had a Plan | 10.11.2026 | 12:48 | 60 | Gen Z Applied to 200 Jobs. Nobody Trained Them. |
| [R4KRbM8s5cs](https://www.youtube.com/watch?v=R4KRbM8s5cs) | CoburnicusMind | 25.11.2026 | 20:50 | 133 | AI Taking Jobs: Why Young People Can't Get Hired |

Zum Vergleich für Station 3 (Ältere allgemein, Creator-Kommentar): [Bri6dTXbNv8](https://www.youtube.com/watch?v=Bri6dTXbNv8) Tater, 02.06.2026, 44.300 Aufrufe, „Why Older Workers are Getting CRUSHED in 2026“.

## 5 · Offen

Prüfliste im Faktenzettel („Nicht verifiziert“, „Am iMac öffnen“) und in clips.json („offen“). Vor dem Release (frühestens 17.12.) die Novemberzahlen nachziehen: BLS am 4.12., JOLTS und Challenger Anfang Dezember, ADP-Canaries vermutlich Mitte Dezember.
