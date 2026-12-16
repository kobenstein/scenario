# #82 „AI Was Built on Your Work“ – Faktenzettel (Recherche 15.12.2026)

Einzige Faktenquelle für Texter und Kritiker. Jede Zeile mit Quelle + Datum. Sicherheit: F = Fakt, S = Schätzung, P = Prognose.

## A. Was in der KI steckt (Du-Bezug)
- A1 (F) Die Klage NYT gegen Microsoft/OpenAI läuft seit Ende 2023 vor Richter Sidney H. Stein (New York, Southern District); elf weitere Verlage haben sich angeschlossen. Vorwurf: Millionen Artikel ohne Erlaubnis und ohne Bezahlung kopiert. – GV Wire 18.9.2026
- A2 (F) Am Do 17.9.2026 wurden interne Akten öffentlich. Brent Hecht, Microsofts „director of applied science“, schrieb in einem internen Papier 2023, das Training sei womöglich „the largest theft of labor in human history“ und „an astonishing theft of unprecedented proportions“. Mitarbeiter fürchteten einen „doom loop“, der die Qualität der Modelle selbst bedroht. – ADN/AP 18.9.2026, GV Wire 18.9.2026
- A3 (F) Microsoft (Sprecher Alex Haurek): Die Aussagen „reflect one employee's individual perspective, are not a legal analysis, and do not represent the company's views.“ OpenAI und Microsoft berufen sich auf Fair Use (Ergebnis verwandelt, kein Ersatz für das Original). – ADN 18.9.2026, GV Wire 18.9.2026
- A4 (F) Weitere Zitate aus den Akten: OpenAI-Ingenieur (Feb. 2023): „no matter how prominently we show the links, users won't click.“ Nick Turley (Leiter ChatGPT, Juni 2023): KI sei eine „existential threat“ für Verlage; (Feb. 2024) die Produkte „will get more and more substitutive as they get better.“ Satya Nadella (Aussage): Chatbots liefern „information right there … versus needing to go to the underlying source.“ – GV Wire 18.9.2026, ADN 18.9.2026
- A5 (F) Stand Urteil: Summary-Judgment-Anträge liegen bei Richter Stein, kein Urteil, kein Prozesstermin (Stand 14.12.2026). – lawfold.com „Updated December 2026“, aivortex.io 29.10.2026
- A6 (F) LinkedIn nutzt seit 3.11.2025 Profile, Beiträge, Lebensläufe und öffentliche Aktivität fürs KI-Training, standardmäßig an (auch EU); Abschalten gilt nur für die Zukunft. Meta nutzt öffentliche Facebook-/Instagram-Beiträge. – TechRadar/Digit 2025, Fortune 23.9.2024 (Stand 2025, nichts Neueres gefunden)
- A7 (F) Erster Preis für menschliche Arbeit: Anthropic zahlt 1,5 Mrd. $ an Buchautoren, rund 3.000 $ pro Buch, ~482.000 Bücher, Vergleich gerichtlich genehmigt Juli 2026; laut Quelle der einzige KI-Urheberrechtsvergleich mit Geld bisher. – AP 22.7.2026, fbfk.law 14.12.2026
- A8 (F) Klagewelle Dezember: Sammelklage gegen Snowflake (10.12., Raubkopien-Bücher), Skyhorse Publishing gegen xAI/Grok (11.12.). – openclassactions.com, fbfk.law Roundup 14.12.2026

## B. Der Doom Loop (die Quelle trocknet aus)
- B1 (F) Stack Overflow: ~200.000 neue Fragen pro Monat zum Höhepunkt 2014; Dezember 2025 nur noch 3.862 (−78 % zum Vorjahr). (S) Für Juli 2026 werden ~1.300 genannt (Quelle schwach). Ursache umstritten, Hauptgrund laut Berichten KI-Assistenten. – Techzine Jan. 2026, Futurism, DevClass. Im Film: „from about two hundred thousand questions a month to a few thousand“.
- B2 (F) Wikipedia: menschliche Seitenaufrufe rund 8 % unter Vorjahr; Wikimedia (Marshall Miller): „these declines reflect the impact of generative AI and social media“; Bots kosten mehr Serverlast, weniger Besucher = weniger Freiwillige und Spenden. – Wikimedia Okt. 2025 (Gizmodo, TechCrunch; Stand 2025)
- B3 (S) Crawl-zu-Besuch-Verhältnis (Cloudflare): Google ~5:1 bis 18:1, OpenAI ~250–1.500:1, Anthropic zwischen ~2.000 und ~60.000:1 je nach Monat und Quelle. Im Film nur gerundet: „for every visitor an A.I. sends back, its crawlers take thousands of pages“. – Cloudflare-Daten via ppc.land/seomator Okt. 2026, Axios-Event 2025
- B4 (F) Ahrefs Okt. 2026: KI-Assistenten schicken 0,46 % des Traffics, Suchmaschinen 27,55 %. – digitalapplied/nobori 2026 (Sekundär)
- B5 (F) Rund die Hälfte neuer englischer Online-Artikel ist vorwiegend KI-geschrieben (Graphite, 55.400 URLs aus Common Crawl, seit über einem Jahr stabil bei ~50 %). ABER: 86 % der Artikel in Google-Suche und 82 % in ChatGPT/Perplexity-Zitaten stammen von Menschen. – Axios 15.5.2026
- B6 (F) Model Collapse: Modelle, die auf KI-Text trainiert werden, verlieren die Ränder des Wissens; im Versuch wurde Text nach wenigen Generationen zu Unsinn. – Shumailov et al., Nature, Juli 2024 (Stand 2024)
- B7 (F) Gegenmittel: Schon ein einziger Datenpunkt von außerhalb der KI-Schleife verhindert den Kollaps in den getesteten Modellen (einfache statistische Modelle, Übertragung auf große Modelle noch offen). Roudi: „adding just one data point prevents them from generating gibberish.“ – King's College London, Physical Review Letters, 14.5.2026
- B8 (P) Öffentlicher menschlicher Text wird zwischen 2026 und 2032 aufgebraucht sein. – Epoch AI, ICML 2024 (Stand 2024)
- B9 (F) Firmen zahlen Menschen für neue Daten: Mercor zahlt laut CEO über 1,5 Mio. $ pro Tag an Menschen, die KI trainieren (Newsroom: 4 Mio. $/Tag), Stundensätze 50–140 $, Schnitt ~100 $; Ärzte 115–150 $/h. – Benzinga Nov. 2025, Mercor-Newsroom/Stellen 2026

## C. Lösungen (Wer zahlt die Quelle?)
- C1 (F) Cloudflare blockt KI-Crawler standardmäßig; „Pay per Crawl“ (HTTP 402) lässt Seiten Geld pro Abruf verlangen, Stand Aug. 2026 noch geschlossene Beta. Matthew Prince: „The web has never been free. Someone has always paid for it.“ – Press Gazette 17.8.2026, Fortune 2025
- C2 (F) Wikipedia verlangt von KI-Firmen, die bezahlte Schnittstelle Wikimedia Enterprise zu nutzen und Quellen zu nennen. – Wikimedia Okt. 2025
- C3 (F) Reddit verdient an Lizenzen mit Google und OpenAI (~140 Mio. $ 2025, Wells Fargo); in den Neuverhandlungen 2026 will Reddit laut Bericht ein Modell, das Beitragende nach Häufigkeit ihrer Zitate in KI-Antworten bezahlt (Vorschlag, nicht beschlossen). – tikr/Stocktwits 2026
- C4 (F) Südkorea, 1.12.2026: Präsident Lee Jae-myung im Kabinett: „How about providing a ‚data dividend‘ to citizens who generate data while using AI?“ Ministerium prüft Belohnung nach Art von Meilen. – Edaily 1.12.2026 (eine Quelle, KI-Übersetzung)
- C5 (F) „AI Dividend“-Vorschläge in den USA (Alex Bores, April 2026: Zahlungen an Bürger, finanziert über Token-Steuer und Firmenanteile). – Axios 20.4.2026. Achtung Abgrenzung: Film #2 „Share of AI“, #5, #93 UBI → nur kurzer Verweis, Kern hier = die Quelle bezahlen.
- C6 (F) Was jeder selbst tun kann: KI-Training in LinkedIn-Einstellungen abschalten (gilt nur künftig); Seiten mit Cloudflare können Crawler sperren oder bepreisen.

## Staunen-Fakten
- Die Maschine las mehr als jeder Mensch in tausenden Leben (allgemein, ohne Zahl).
- Ein einziger menschlicher Datenpunkt reicht, um eine Maschine vor Unsinn zu bewahren (B7).
- Die Hälfte des neuen Netzes schreibt schon die Maschine, aber was gefunden wird, schreiben zu 86 % Menschen (B5).

## Clip-Kandidaten (Zeitmarken offen, Hörfassung mit Ersatzsatz)
- K1 Matthew Prince (Cloudflare) zu „the web has never been free“ / AI-Firmen sollen zahlen (Fortune Brainstorm Tech o. ä., YouTube suchen)
- K2 Sam Altman zu Fair Use / Creator bezahlen (Interview 2024–2026, suchen)
- K3 Wikimedia (Miller) oder Stack-Overflow-CEO Prashanth Chandrasekar zu KI und Community
- MS NOW 21.9. (großer Sender → nur Zitatkarte)

## Personen-Check §2.5f
Hecht, Haurek, Prince, Roudi, Lee Jae-myung: keine aktuellen Skandale gefunden (kurz geprüft 15.12.). Altman: laufende Debatten, nur als Firmenstimme mit Interesse einordnen.

## D – Miteigentum (Recherche 15.12.2026, für Leitgedanke „Miteigentum für alle“, Jakob 15.12.)
- D1 Anthropic Public Benefit Fund (angekündigt ~18./19.10.2026): 5 % der Aktien in neuen Fonds (LLC, Anthropic gehört), Zustimmung der Aktionäre ausstehend; +2 % je 50 % Wertsteigerung über Basis, nach Ermessen des Boards; mit Gründer-Zusagen „rund 20 %“ für Gemeinwohl. Quellen: Forbes 19.10.2026 https://www.forbes.com/sites/siladityaray/2026/10/19/anthropic-pledges-5-of-its-shares-to-public-benefit-fund-heres-how-it-works/ ; ESG Today; Mixed News. Kein Abstimmungsergebnis gefunden (Stand 15.12.). ACHTUNG: Sponsor-/Eigeninteresse-Hinweis wie #5; Fonds ≠ Auszahlung an Bürger.
- D2 OpenAI „Public Wealth Fund“ (Policy-Papier April 2026): öffentlicher Fonds mit Anteil am KI-Wachstum, Erträge direkt an Menschen. AP 20.10.2026 „Ahead of massive IPOs, AI companies are sketching plans to share their wealth“ https://www.wsls.com/business/2026/10/20/ahead-of-massive-ipos-ai-companies-are-sketching-plans-to-share-their-wealth/ : offen, wie es funktioniert, wer begünstigt wird.
- D3 Trump Juni 2026: erwägt öffentlichen Anteil an führenden KI-Firmen, Erträge als Dividende an Haushalte; 10.6. erwartet freiwillige Zustimmung der Firmen; Details offen. https://siliconangle.com/2026/06/05/us-government-take-stakes-major-ai-companies/ , Reuters-Explainer 22.6. (thestar.com.my). Okt. 2026 „AI Dividend“ (CNBC 21.10., aus Stopp 1).
- D4 Sanders „American AI Sovereign Wealth Fund Act“ (Juni 2026): 50 % der Anteile großer KI-Firmen an öffentlichen Fonds, jährliche gleiche Dividende (#5 hatte ~2/3 Zustimmung in Umfragen, ~1.000 $/Jahr nach Sanders' Schätzung). https://www.nationofchange.org/2026/06/02/sanders-proposes-50-public-stake-in-leading-ai-companies/
- D5 Südkorea: Mai 2026 Politikchef Kim Yong-beom „AI national dividend“ aus KI-Mehrsteuern; Präsident Lee präzisiert: Mehr-Steuereinnahmen, nicht Firmengewinne (Korea Times 12.5.2026, Bloomberg 13.5.). Lee im Wahlkampf: 30 % öffentlicher Anteil an KI-Firma, an alle verteilt (Asiae 22.5.2025). (C4 Edaily 1.12. = jüngste Stufe, nur 1 Quelle.)
- D6 Vorbild Alaska Permanent Fund: 2026 1.200 $ pro Person (1.000 + 200 Energie), ausgezahlt ab 1.10.2026, >800 Mio $ gesamt. https://www.alaskasnewssource.com/2026/09/30/permanent-fund-dividends-will-be-distributed-alaskans-starting-this-week/ — Öl gehört allen → Dividende; Analogie: Daten/Arbeit aller.
- D7 Logik-Brücke (eigene Ableitung, kein Fakt): Anthropic zahlte ~3.000 $ pro Buch (A7) an Autoren mit Werk-Nachweis; Forenantwort, Bewertung, Kommentar von Milliarden Menschen lässt sich nicht einzeln lizenzieren → Anteil für alle statt Scheck für wenige.
