# #82 AI Was Built on Your Work · Faktencheck vo-v4

Stand 15.12.2026 · geprüft: jede Tatsachenbehauptung, Zahl, jedes Datum, Zitat, jede Person und Firmenaussage in `vo-v4.txt` (inkl. der drei ERSATZ-Sätze für die Clips). vo-v4.txt wurde nicht verändert. Methode: Websuche (Stand 15.12.), direkt gelesen u. a. adn.com, fortune.com, anthropic.com, linkedin.com (Hilfe), developers.cloudflare.com, authorsguild.org, gvwire.com, sec.gov (Anthropic S-1 vom 26.10. und Prospekt 424B4 vom 18.11.2026) und die Stack-Exchange-API (Live-Zählung). Gesperrt bzw. 403: pcgamer.com (Text abgeschnitten), courthousenews.com, mercor.com, moneywise.com.

## Zusammenfassung

- **47 Aussagen geprüft: 37 grün, 7 gelb, 3 rot.**
- **Rot (3 Zeilen, 2 Sachverhalte):**
  1. Reddit „wants to pay people whose posts get quoted in A.I. answers“: nicht belegt. Berichtet ist (Bloomberg, Sept. 2025, seitdem nur Wiederholungen), dass **Reddit selbst** von Google und OpenAI dynamisch bezahlt werden will, je nachdem, wie oft seine Inhalte in KI-Antworten zitiert werden. Von einer Zahlung an Nutzer steht dort nichts; der 10-Q Q2/2026 nennt keine Weitergabe an Nutzer. Damit fällt auch die Überleitung „One company is reportedly working on a way to pay some of them too.“
  2. Anthropic „Its shareholders still have to approve it.“: überholt. Laut S-1 (26.10.2026) und Prospekt (18.11.2026) hat Anthropic die 5 % (846.840.960 Class-N-Aktien) **bereits übertragen** („we contributed“); die Aktien gelten als ausgegeben.
- **Gelb (7):** Buchautoren „$3,000 a book“ (Summe geht an Autor UND Verlag), „the courts haven't ruled yet“ (andere Gerichte haben zu Fair Use schon geurteilt; im NYT-Fall nicht), Stack Overflow „a few thousand“ (Nov. 2026 nur noch 734), Mercor (nur Firmenangabe, schwankt 90–142 $), Anthropic „has pledged“ (ist schon übertragen), „heading toward giant stock market debuts“ (Anthropic ist seit 19.11. an der Börse), Südkorea („government is discussing“ zu fest).
- **Stand Stein-Urteil (NYT v. OpenAI/Microsoft):** kein Urteil. Kreuzanträge auf Summary Judgment (Fair Use) seit 4.9.2026 eingereicht, Erwiderungen Okt./Nov., Richter Sidney H. Stein (SDNY) entscheidet noch; kein Verhandlungstermin. GV Wire 8.12.2026: „A ruling is unlikely before the end of the year.“ Keine spätere Meldung gefunden (Suche 15.12.).
- **Stand Anthropic-Abstimmung:** Eine gemeldete Abstimmung oder ein Abstimmungsergebnis fand ich nicht. Aber: Ankündigung 18.10. „Subject to stockholder approval“; schon das S-1 vom 26.10. schreibt „we contributed 846,840,960 shares … (the Initial Public Benefit Issuance)“, der Prospekt vom 18.11. führt die Aktien als „issued“. Die Übertragung ist also vollzogen; die nötige Zustimmung muss vor dem 26.10. erfolgt sein (vermutlich schriftlich durch die kontrollierenden Aktionäre; nicht ausdrücklich belegt). Fonds = Anthropic Public Benefit Fund, LLC, „our wholly owned subsidiary“; Manager Dario Amodei, Daniela Amodei, Jack Clark, Neil Shah; bis zu einer eigenen Governance entscheidet Anthropics Board über Ausschüttungen. Anthropic notiert seit 19.11.2026 an der Nasdaq (ANT).

## Tabelle

Ampel: grün = belegt · gelb = im Kern richtig, aber ungenau/überholt, Ersatzsatz unten · rot = falsch oder unbelegt, Ersatzsatz unten.

| # | Satz (vo-v4) | Ampel | Quelle (URL, Datum) | Anmerkung |
|---|---|---|---|---|
| 1 | „It's all in there. … Nobody asked you. Nobody paid you.“ | grün | LinkedIn-Hilfe https://www.linkedin.com/help/linkedin/answer/a5538339 (abgerufen 15.12.2026); Reddit 10-Q Q2/2026 via https://cryptobriefing.com/reddit-data-licensing-revenue-openai-google/ (2026) | Training mit Nutzerinhalten ohne Einzelfreigabe/Bezahlung; Lizenzgeld geht an Plattformen, nicht an Nutzer |
| 2 | „Big platforms that sell access to their users' posts.“ | grün | Reddit S-1 2024: Lizenzverträge 203 Mio. $; „other revenue“ 2025 140 Mio. $ (https://cryptobriefing.com/reddit-data-licensing-revenue-openai-google/, 2026) | – |
| 3 | „Book authors, about three thousand dollars a book.“ | gelb | Authors Guild, aktualisiert 10.12.2026: https://authorsguild.org/advocacy/artificial-intelligence/what-authors-need-to-know-about-the-anthropic-settlement/ | ~3.000 $ pro Werk gehen an Rechteinhaber; bei Verlagsbüchern Standard 50/50 Autor/Verlag. Zahlungen laufen (70 %-Raten Nov./Dez. 2026) |
| 4 | „There are billions of people like you, and no record of whose words are whose.“ | grün | Eigene Ableitung (Faktenzettel D7); keine Tatsachenzahl | Wertung, als Argument gekennzeichnet |
| 5 | „inside the companies … some people saw it clearly. Now some of those same companies are putting that share on the table.“ | grün | s. #8, #36, #37 | Hecht (Microsoft); OpenAI/Anthropic legen Vorschläge vor |
| 6 | „Meta uses your public posts to train its A.I.“ (Facebook/Instagram) | grün | Meta: https://about.fb.com/news/2025/04/making-ai-work-harder-for-europeans/ (14.4.2025, Update 27.3.2026) | Öffentliche Inhalte Erwachsener; in der EU Widerspruch möglich |
| 7 | „LinkedIn does the same with your profile and your posts, switched on by default.“ | grün | LinkedIn-Hilfe (s. #1): Profile Data, Member Content; Malwarebytes https://www.malwarebytes.com/blog/news/2025/09/linkedin-will-use-your-data-to-train-its-ai-unless-you-opt-out-now (Sept. 2025); TechRadar https://www.techradar.com/pro/linkedin-set-to-expand-ai-training-on-user-profiles-heres-how-to-stop-it-using-your-personal-data (2025) | Seit 3.11.2025 auch EU/UK/CH, Standard an |
| 8 | „One of Microsoft's own scientists wrote it down, in an internal paper that a court case brought into the open in September.“ | grün | ADN/AP 18.9.2026: https://www.adn.com/nation-world/2026/09/18/microsoft-exec-called-ai-the-largest-theft-of-labor-in-history-court-records-show/ ; windowsforum (Entsiegelung 17.9.2026 auf Anordnung Stein) https://windowsforum.com/news/microsoft-copilot-doom-loop-memos-and-nyt-ai-copyright-case-what-the-unsealed-filings-show.446240/ | Brent Hecht, „director of applied science“, Memo Jan. 2023 |
| 9 | „He called the training possibly ‚the largest theft of labor in human history.‘“ | grün | ADN 18.9.2026 (s. #8); IBTimes UK 22.9.2026 („perhaps“): https://www.ibtimes.co.uk/microsoft-openai-ai-training-creators-copyright-case-1821309 | Wortlaut in Anführungszeichen exakt; „possibly“ steht korrekt außerhalb des Zitats |
| 10 | Microsoft: „one employee's individual perspective, are not a legal analysis, and do not represent the company's views.“ | grün | ADN 18.9.2026 (s. #8) | Wortlaut exakt (Microsoft-Sprecher) |
| 11 | „Sam Altman runs OpenAI, one of the companies being sued.“ | grün | GV Wire 8.12.2026: https://gvwire.com/2026/12/08/the-new-york-times-sues-spacexs-ai-unit-for-copyright-infringement | – |
| 12 | ERSATZ K2: „His company's case, like Microsoft's, is fair use: the result transforms the original instead of replacing it.“ | grün | GV Wire 18.9.2026 / ADN 18.9.2026 (Faktenzettel A3); aivortex 29.10.2026 https://www.aivortex.io/legal/ai-case-law/nyt-v-openai/ | Sinngemäß, kein Zitat; gilt nur, falls der Altman-Clip fehlt |
| 13 | „And the courts haven't ruled yet.“ | gelb | GV Wire 8.12.2026 (s. #11); aivortex 29.10.2026 | Im NYT-Fall kein Urteil. Aber andere Gerichte haben schon zu Fair Use beim Training entschieden (Bartz v. Anthropic, Kadrey v. Meta, Juni 2025) → Plural „the courts“ falsch verallgemeinert |
| 14 | „A court has approved Anthropic's deal with book authors: about three thousand dollars per book.“ | grün | Authors Guild Final Approval 20.7.2026: https://authorsguild.org/news/court-grants-final-approval-anthropic-copyright-settlement/ ; Authors Alliance 21.7.2026 https://www.authorsalliance.org/2026/07/21/bartz-v-anthropic-settlement-receives-final-approval/ | 1,5 Mrd. $, Richterin Martínez-Olguín (Nachfolge Alsup); Berufungen gemeldet, Zahlungen laufen trotzdem |
| 15 | „Reddit earns from licensing deals with Google and OpenAI.“ | grün | cryptobriefing 2026 (s. #2); Search Engine Land https://searchengineland.com/reddit-google-deepen-ai-partnership-report-462136 | Verträge laufen laut Berichten 1. Hj. 2027 aus |
| 16 | „Cloudflare now blocks A.I. crawlers by default.“ | grün | The Register 1.7.2025: https://www.theregister.com/2025/07/01/cloudflare_creates_ai_crawler_toll/ ; PC Gamer 2025 | Standard für neue Domains; Betreiber können es abschalten |
| 17 | „It's testing a way to charge them for every page they take.“ | grün | Cloudflare Docs (dateModified 28.7.2026): https://developers.cloudflare.com/ai-crawl-control/features/pay-per-crawl/what-is-pay-per-crawl/ „currently in closed beta“ | – |
| 18 | „Cloudflare's chief, Matthew Prince, has a business interest here.“ | grün | Fortune 19.9.2025 (s. #19) | CEO und Mitgründer |
| 19 | ERSATZ K1: „The web has never been free. Someone has always paid for it.“ | grün | Fortune 19.9.2025: https://fortune.com/2025/09/19/cloudflare-matthew-prince-black-mirror-outcome-ai-controls-media/ | Wortlaut exakt, zwei aufeinanderfolgende Sätze, Brainstorm Tech |
| 20 | „One company is reportedly working on a way to pay some of them too.“ | rot | Stan Ventures https://www.stanventures.com/news/reddit-wants-more-from-its-ai-deals-with-google-and-openai-4426/ ; WebProNews https://www.webpronews.com/reddit-negotiates-dynamic-ai-data-deals-with-google-openai (beide nach Bloomberg, Sept. 2025) | Kein Bericht über Zahlungen an Nutzer gefunden |
| 21 | „That company is Reddit. It reportedly wants to pay people whose posts get quoted in A.I. answers. Only a proposal.“ | rot | wie #20; Reddit 10-Q Q2/2026 (keine Nutzerbeteiligung), via https://cryptobriefing.com/reddit-data-licensing-revenue-openai-google/ | Bericht verdreht: Reddit will SELBST nach Zitierhäufigkeit bezahlt werden. Quelle im Faktenzettel C3 (tikr/Stocktwits) nicht haltbar |
| 22 | „staff warned of a ‚doom loop,‘ a threat to the quality of the machines themselves.“ | grün | windowsforum (s. #8): Hecht-Präsentation Jan. 2024, „doom loop“ that would „hurt the performance of our models and the entire web at the same time“ | – |
| 23 | „Stack Overflow, the biggest help site for programmers“ | grün | DevClass 5.1.2026: https://devclass.com/2026/01/05/dramatic-drop-in-stack-overflow-questions-as-devs-look-elsewhere-for-help/4079575 | – |
| 24 | „new questions fell from about two hundred thousand a month at its peak to a few thousand.“ | gelb | Stack-Exchange-API, abgerufen 15.12.2026: März 2014 = 207.169, Dez. 2025 = 4.102, Nov. 2026 = 734 (https://api.stackexchange.com/2.3/questions?site=stackoverflow&filter=total mit fromdate/todate); Techzine Jan. 2026 (3.862 für Dez. 2025) https://www.techzine.eu/news/devops/137686/stack-overflow-in-freefall-78-percent-drop-in-number-of-questions | Spitze stimmt. Heute unter tausend, nicht „a few thousand“ (API zählt nicht gelöschte Fragen, für beide Enden gleich) |
| 25 | „Many people now ask the machine instead.“ | grün | DevClass 5.1.2026; Techzine Jan. 2026 | Ursache umstritten (Rückgang begann vor ChatGPT), „many“ ist vorsichtig genug |
| 26 | „on Wikipedia, fewer humans visit than before.“ | grün | Wikimedia (Miller), Okt. 2025, via TechCrunch 18.10.2025: https://techcrunch.com/2025/10/18/wikipedia-says-traffic-is-falling-due-to-ai-search-summaries-and-social-video/ | Rund 8 % weniger menschliche Seitenaufrufe; keine neuere Wikimedia-Zahl gefunden |
| 27 | „Marshall Miller at the Wikimedia Foundation“ | grün | wie #26 | Senior Director of Product |
| 28 | ERSATZ K3: „these declines reflect the impact of generative A.I. and social media.“ | grün | Engadget 2025: https://www.engadget.com/ai/wikimedia-says-ai-bots-and-summaries-are-hurting-wikipedias-traffic-134331033.html | Original: „We believe that these declines reflect the impact of generative AI and social media on how people seek information.“ Gekürzt, sinnwahrend |
| 29 | „Feed a machine only its own words, and over a few generations it turns to nonsense.“ | grün | Shumailov et al., Nature, Juli 2024: https://www.nature.com/articles/s41586-024-07566-y | – |
| 30 | „Researchers in London found the cure: a single data point from outside that loop … was enough to stop the slide.“ | grün | EurekAlert/KCL: https://www.eurekalert.org/news-releases/1127473 (Mai 2026); Live Science 2026 https://www.livescience.com/technology/artificial-intelligence/how-can-we-prevent-ai-models-from-cannibalizing-themselves-when-human-generated-data-runs-out-scientists-say-theyve-found-the-answer | Physical Review Letters, Mai 2026, Leitung Yasser Roudi (KCL), mit NTNU und ICTP |
| 31 | „Those were simple models“ | grün | wie #30 | Exponentialfamilien, nicht LLMs |
| 32 | „One firm, Mercor, pays experts around a hundred dollars an hour on average“ | gelb | Mercor-Expertenseite laut Archiv-Schnappschüssen Okt./Nov. 2026 zwischen 90 und 142 $/h, via https://aiworkcentral.com/guides/mercor-pay-rates ; Faktenzettel B9 (Benzinga Nov. 2025) | Nur Firmenangabe, schwankt, Original (mercor.com) gesperrt → als Firmenaussage kennzeichnen |
| 33 | „Alaska decided that this oil belongs to everyone who lives there.“ | grün | Alaska-Verfassung Art. VIII; Alaska Beacon 30.9.2026 https://alaskabeacon.com/2026/09/30/permanent-fund-dividends-will-be-distributed-to-alaskans-starting-this-week/ | – |
| 34 | „the oil money feeds a fund. And every year, every resident gets a dividend … The same amount for each person.“ | grün | wie #33 | Genau: jeder berechtigte Einwohner (Mindestwohndauer); für einen Erklärsatz ok |
| 35 | „This year, twelve hundred dollars.“ | grün | Alaska's News Source 30.9.2026: https://www.alaskasnewssource.com/2026/09/30/permanent-fund-dividends-will-be-distributed-alaskans-starting-this-week/ | 1.000 $ Dividende + 200 $ Energiebonus, ab 1.10.2026 |
| 36 | „OpenAI has sketched a ‚Public Wealth Fund‘ … paying returns directly to people. How it would work, and who would benefit, is still open.“ | grün | AP 20.10.2026: https://www.wsls.com/business/2026/10/20/ahead-of-massive-ipos-ai-companies-are-sketching-plans-to-share-their-wealth/ ; officechai 2026 https://officechai.com/ai/openai-proposes-automatic-stake-for-all-us-citizens-in-ai-based-public-wealth-fund | Policy-Papier April 2026 |
| 37 | „Anthropic has pledged five percent of its shares to a new public benefit fund, and possibly more if the company's value keeps climbing.“ | gelb | Anthropic 18.10.2026: https://www.anthropic.com/news/public-benefit-fund ; S-1 26.10.2026: https://www.sec.gov/Archives/edgar/data/0002130357/000162828026067168/anthropicpbc-sx1.htm ; Prospekt 18.11.2026: https://www.sec.gov/Archives/edgar/data/0002130357/000162828026074944/anthropicpbc-424b4.htm | Nicht mehr nur Zusage: 846.840.960 Aktien „contributed“. „Possibly more“ stimmt: Board kann je +50 % Kurs bis 2 % nachlegen |
| 38 | „Its shareholders still have to approve it.“ | rot | wie #37 | Überholt: Übertragung laut SEC-Unterlagen vollzogen (S-1 26.10., Prospekt 18.11.). Kein Abstimmungsergebnis veröffentlicht gefunden |
| 39 | „These companies are heading toward giant stock market debuts, and a generous promise looks good before one.“ | gelb | Anthropic IPO: https://www.anthropic.com/news/ipo-close (20.11.2026, Handel seit 19.11., Nasdaq „ANT“); OpenAI vertraulicher S-1 8.6.2026, kein Termin: https://www.investmentnews.com/equities/openai-files-ipo-registration-but-dont-expect-market-debut-to-be-imminent/266930 | Anthropic ist schon an der Börse; die Fonds-Ankündigung kam einen Monat davor |
| 40 | „President Trump has floated a public stake in the leading A.I. companies, paid to households as a dividend, with the details still open.“ | grün | SiliconANGLE 5.6.2026: https://siliconangle.com/2026/06/05/us-government-take-stakes-major-ai-companies/ ; Reuters-Explainer 22.6.2026 https://www.thestar.com.my/tech/tech-news/2026/06/22/explainer-three-ways-trump-could-get-a-stake-in-ai-firms-for-the-us | Dividende an Haushalte laut NOTUS-Bericht; keine Einigung seither gefunden |
| 41 | „Bernie Sanders has proposed a public fund holding half of them“ | grün | Sanders-Büro 18.6.2026: https://www.sanders.senate.gov/?p=102111 ; Fox Business 2026 https://foxbusiness.com/politics/sanders-unveils-plan-take-50-stake-ai-companies-government-wealth-fund | American AI Sovereign Wealth Fund Act, 50 % |
| 42 | „an earlier film here covered that plan“ | grün | films/02-a-share-of-ai-for-everyone (film-05-vo-v3.txt, „Bernie Sanders has a bill.“), veröffentlicht 20.10.2026 laut films/filme.json | – |
| 43 | „South Korea's government is discussing an ‚A.I. national dividend.‘“ | gelb | Korea Times 12.5.2026: https://www.koreatimes.co.kr/amp/southkorea/politics/20260512/top-presidential-aide-floats-ai-national-dividends ; Bloomberg 13.5.2026 https://www.bloomberg.com/news/articles/2026-05-13/korea-president-clarifies-policy-chief-s-citizen-dividend-post | Begriff stammt von Politikchef Kim Yong-beom (Facebook-Post, vom Präsidialamt zunächst als Privatmeinung bezeichnet); Präsident Lee: Prüfung eines Plans aus Steuer-Mehreinnahmen. Dez. 2026: Lee spricht von „data dividend“ (Edaily 1.12., eine Quelle). „Government is discussing“ zu fest |
| 44 | „Anthropic's new fund is a company that Anthropic itself owns.“ | grün | Prospekt 18.11.2026 (s. #37): „Anthropic Public Benefit Fund, LLC …, our wholly owned subsidiary“ | Bis zu eigener Governance entscheidet Anthropics Board über Ausschüttungen |
| 45 | „Nobody has signed anything that pays you.“ | grün | #36–#43 | Keine der Initiativen zahlt bisher an Bürger aus |
| 46 | „On LinkedIn, you can switch off A.I. training. It protects what you post from now on, not what's already been taken.“ | grün | LinkedIn-Hilfe (s. #1): Opt-out „does not affect training that has already taken place“ | Einstellung „Data for Generative AI Improvement“ |
| 47 | „About half of the new articles online are already written by machines, yet most of what people actually find is still written by humans.“ | grün | Axios 15.5.2026 (Faktenzettel B5); The Star 19.5.2026: https://www.thestar.com.my/tech/tech-news/2026/05/19/ai-generated-writing-was-taking-over-the-internet-but-then-something-unexpected-happened ; TechRadar https://www.techradar.com/ai-platforms-assistants/the-internet-is-now-mostly-written-by-machines-study-finds | Graphite: englischsprachige Artikel aus Common Crawl; 86 % in Google-Ergebnissen, 82 % in ChatGPT-Zitaten menschlich (separate Graphite-Auswertung) |

## Ersatzsätze (Englisch, fertig zum Einsetzen)

**#3 gelb**
- alt: „Book authors, about three thousand dollars a book.“
- neu: **„Book authors and their publishers, about three thousand dollars a book.“**

**#13 gelb**
- alt: „And the courts haven't ruled yet.“
- neu: **„And in this case, the court hasn't ruled yet.“**

**#20 rot** (Überleitung vor dem MID-ROLL)
- alt: „One company is reportedly working on a way to pay some of them too. Would it ever reach you? [MID-ROLL]“
- neu: **„One company wants to be paid more for exactly their words. Would any of that money ever reach you? [MID-ROLL]“**

**#21 rot**
- alt: „That company is Reddit. It reportedly wants to pay people whose posts get quoted in A.I. answers. Only a proposal. And it would reach the few quoted often, not the millions whose words taught the machine how we talk.“
- neu: **„That company is Reddit. It reportedly wants A.I. companies to pay it more whenever its posts get quoted in A.I. answers. But that money would go to Reddit, not to the millions whose words taught the machine how we talk.“**

**#24 gelb**
- alt: „… new questions fell from about two hundred thousand a month at its peak to a few thousand.“
- neu: **„… new questions fell from about two hundred thousand a month at its peak to fewer than a thousand.“**

**#32 gelb**
- alt: „One firm, Mercor, pays experts around a hundred dollars an hour on average to feed the machines fresh human work.“
- neu: **„One firm, Mercor, says it pays experts around a hundred dollars an hour on average to feed the machines fresh human work.“**

**#37 gelb**
- alt: „Anthropic has pledged five percent of its shares to a new public benefit fund, and possibly more if the company's value keeps climbing.“
- neu: **„Anthropic has put five percent of its shares into a new public benefit fund, and possibly more if its share price keeps climbing.“**

**#38 rot**
- alt: „Its shareholders still have to approve it.“
- neu: **„Those shares are already in the fund.“** (oder ersatzlos streichen)

**#39 gelb**
- alt: „These companies are heading toward giant stock market debuts, and a generous promise looks good before one.“
- neu: **„Anthropic announced it one month before its giant stock market debut, OpenAI is preparing its own, and a generous promise looks good before one.“**

**#43 gelb**
- alt: „South Korea's government is discussing an ‚A.I. national dividend.‘“
- neu: **„In South Korea, the president's top policy adviser has floated an ‚A.I. national dividend.‘“**

## Hinweise für den Faktenzettel

- C3 (Reddit „Beitragende nach Zitierhäufigkeit bezahlen“) ist falsch übernommen: Gemeint ist Reddits eigene Vergütung durch Google/OpenAI. Korrigieren.
- D1 (Anthropic „Zustimmung ausstehend“) ist seit dem S-1 vom 26.10.2026 überholt; außerdem Börsengang 19.11.2026 nachtragen.
- B1 (Stack Overflow) um die API-Werte ergänzen: Nov. 2026 = 734 Fragen.
