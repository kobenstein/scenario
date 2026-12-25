# Clip-Kandidaten: „2027 will be wild – where we are heading with AI"

Stand: 17.12.2026.

**Wie geprüft wurde:**
- Wortlaute, soweit möglich, an offiziellen Transkripten geprüft (dwarkesh.com, lexfridman.com) oder an automatischen Podcast-Transkripten (a16z über podcasts.whipscribe.com, Google DeepMind über die Vorschau bei audioscrape).
- YouTube-Seiten selbst konnte ich nicht öffnen, YouTube zeigt eine Bot-Sperre (nicht umgangen). Auch die vidIQ-Transkripte gingen nicht, das Guthaben ist 0 bis 19.12.
- **Zeitmarken aus Podcast-Transkripten deshalb im Video kurz nachprüfen** (±1–2 Minuten). Kapitelzeiten stammen aus den Video-Beschreibungen (YouTube-API, 17.12.2026).

**Ampel (Kanal-Regel aus dem Memory):**
- grün = offizielle Lab-, Firmen- oder Uni-Kanäle
- gelb = Podcasts und Konferenzen
- rot = große TV-Sender, nur als Zitatkarte

**Regeln für den Einsatz:** Clips 4–15 s lang, zusammen höchstens 8–10 % der Laufzeit, höchstens 2 Clips bzw. 20 s pro Quelle. Alle Videos haben die Standard-YouTube-Lizenz (keine CC-Lizenz).

## Empfohlene Auswahl (4–5 Clips plus 1 Zitatkarte)

1. **#4 Imas** (grün): Hoffnung und Realismus beim Tempo der Verbreitung
2. **#6 Lawrence** (grün): Was Maschinen jetzt schon können
3. **#1 Kokotajlo** (gelb): „2027 … maybe 2028, maybe 2029", als ehrlicher Hook
4. **#2 Erdil** (gelb): der Skeptiker mit konkreter Alltagsprognose (GTA VI, Roboter)
5. optional **#3 Altman** (gelb, sparsam)
6. **Zitatkarte Clark** (#9): „10 times this year", der Satz für den Rahmen

## Liste (clips.json-Format)

```json
[
  {
    "nr": 1,
    "id": "dwarkesh-kokotajlo-coldopen",
    "url": "https://www.youtube.com/watch?v=TbKkN1cesTo",
    "timestamp": "0:00:00–0:04:31 (Cold Open; genaue Sekunde im Video suchen)",
    "speaker": "Daniel Kokotajlo, AI Futures Project (Hauptautor von 'AI 2027')",
    "quote": "It seems like it's going to happen in 2027. Maybe not, maybe 2028, maybe 2029.",
    "quote_status": "verifiziert am offiziellen Transkript https://www.dwarkesh.com/p/daniel-kokotajlo-ege-erdil (Abschnitt 0:00:00)",
    "date_published": "2026-11-27",
    "channel": "Dwarkesh Patel (1,49 Mio. Abos)",
    "ampel": "gelb (Podcast)",
    "einsatz": "Hook für Leitgedanke 2 ('das Jahr, in dem wir es herausfinden'), mit eingebauter Unsicherheit",
    "hinweis": "Zahlenfrei bis auf Jahreszahlen und damit nicht vom Update überholt. Unser Film vom 18.11. nutzte Kokotajlo schon, deshalb nur dieser eine Satz"
  },
  {
    "nr": 2,
    "id": "dwarkesh-erdil-2027",
    "url": "https://www.youtube.com/watch?v=TbKkN1cesTo&t=4141s",
    "timestamp": "Kapitel 1:09:01 'Predictions for 2027' (bis 1:23:38; Satz im Kapitel suchen)",
    "speaker": "Ege Erdil, Mechanize (Skeptiker)",
    "quote": "End of 2027, probably yes.",
    "quote_context": "Antwort auf die Frage, ob KI bis dahin ein beliebiges Spiel wie GTA VI selbst herunterladen und spielen kann. Alternative im selben Kapitel: 'by the end of next year, we'll probably have robots that can actually do some simple tasks at a reasonable latency'",
    "quote_status": "verifiziert am offiziellen Transkript (Abschnitt 1:09:01)",
    "date_published": "2026-11-27",
    "channel": "Dwarkesh Patel",
    "ampel": "gelb (Podcast)",
    "einsatz": "Bereich Alltag/Roboter. Gerade der Skeptiker macht eine verblüffende Alltagsprognose. Im selben Kapitel als Alternative Kokotajlo: 'they will have fully automated the AI research process sometime during the year 2027'",
    "hinweis": "Pro Quelle höchstens 2 Clips, also #1 und #2 zusammen höchstens 20 s"
  },
  {
    "nr": 3,
    "id": "a16z-altman-singularity",
    "url": "https://www.youtube.com/watch?v=oXqDllZfe5g&t=1922s",
    "timestamp": "Podcast ca. 34:38; im Video im Kapitel 32:02–39:33 'Agent swarms and AI's biggest users' suchen",
    "speaker": "Sam Altman, CEO OpenAI",
    "quote": "I think the SF crowd is right that we are on the eve of the singularity",
    "alternativen": [
      "ca. 34:07: 'is this like thousand years of science or a hundred years of science in a year.' (Kapitel 32:02)",
      "ca. 21:27: 'I think this is going to feel more like the Renaissance than the Industrial Revolution.' (Kapitel 20:04)",
      "ca. 8:54: 'we are going to need common limits about how fast and how far that is allowed to go.' (Kapitel 05:13 / 09:00)",
      "ca. 30:01: 'And now I don't feel like I can make a super confident prediction about 2029.' (Kapitel 30:20)"
    ],
    "quote_status": "automatisches Podcast-Transkript (whipscribe), Video-Zeitmarke ungeprüft",
    "date_published": "2026-12-06",
    "channel": "a16z (327.000 Abos; Video 953.000 Aufrufe, 37× Kanalmedian)",
    "ampel": "gelb (Podcast/Firmenkanal eines Investors)",
    "einsatz": "Bereich Wissenschaft oder Sicherheit (Limits)",
    "hinweis": "Altman sparsam einsetzen (Skandal-Check der Vorrecherche). Keine ausdrückliche 2027-Aussage"
  },
  {
    "nr": 4,
    "id": "deepmind-imas-faster",
    "url": "https://www.youtube.com/watch?v=XIuZWuY_MB0&t=35s",
    "timestamp": "Podcast ca. 3:01; im Video im Kapitel 00:35–04:04 'The rise of agentic AI and economic diffusion'",
    "speaker": "Alex Imas, Director of AGI Economics, Google DeepMind",
    "quote": "Now, I think it'll be much faster than previous technologies because the way that it works is just extremely different.",
    "alternativen": [
      "ca. 3:46: 'They're just plug and play. All of a sudden, you're connected almost overnight.'",
      "Kapitel 05:52 'Impact on entry-level jobs and labor markets' (Wortlaut nicht geprüft)"
    ],
    "quote_status": "automatisches Transkript (Vorschau bei audioscrape), Video-Zeitmarke ungeprüft",
    "date_published": "2026-12-03",
    "channel": "Google DeepMind (958.000 Abos; Video 528.000 Aufrufe)",
    "ampel": "grün (offizieller Lab-Kanal)",
    "einsatz": "Bereich Job/Wirtschaft, Leitgedanke 3 (Technik schnell, Verbreitung diesmal auch schneller)"
  },
  {
    "nr": 5,
    "id": "deepmind-kavukcuoglu-rsi",
    "url": "https://www.youtube.com/watch?v=FORdPIWOH5k&t=1480s",
    "timestamp": "Kapitel 24:40 'Recursive self improvement' (bis 30:50)",
    "speaker": "Koray Kavukcuoglu, SVP Google DeepMind und Chief AI Architect bei Google",
    "quote": "OFFEN. Laut Berichten sinngemäß: Google werde 'never give up human oversight'; von einem Knopfdruck, der automatisch das nächste Gemini baut, sei man weit entfernt",
    "quote_status": "NICHT verifiziert (nur Paraphrasen in Berichten, z. B. https://traictory.com/news/2026-12-01-kavukcuoglu-recursive-self-improvement-ft); Wortlaut im Video suchen",
    "date_published": "2026-11-19",
    "channel": "Google DeepMind (Video 2,69 Mio. Aufrufe)",
    "ampel": "grün (offizieller Lab-Kanal)",
    "einsatz": "Bereich Sicherheit (P17): KI hilft schon, das nächste Modell zu bauen, und Menschen sollen dabei die Kontrolle behalten"
  },
  {
    "nr": 6,
    "id": "cambridge-lawrence",
    "url": "https://www.youtube.com/watch?v=mDoponmpoS4",
    "timestamp": "OFFEN (Video 15:31 lang, keine Kapitel)",
    "speaker": "Prof. Neil Lawrence, Professor of Machine Learning, University of Cambridge",
    "quote": "any abstract deductive thinking process that humans have engaged in in the past can now be done by a machine",
    "quote_status": "Zitat steht in der offiziellen Video-Beschreibung [B]; Zeitmarke im Video suchen",
    "date_published": "2026-12-10",
    "channel": "Cambridge University (568.000 Abos; Video 496.000 Aufrufe, 160× Kanalmedian)",
    "ampel": "grün (Uni)",
    "einsatz": "Bereich Wissenschaft. Laut Beschreibung sagt er auch, KI sei nicht bewusst und Regierungen müssten mehr steuern. Das ist ausgewogen und passt zum hoffnungsvoll-ehrlichen Ton",
    "hinweis": "Titel 'on 2027 and Beyond'. Es ist eher ein Rückblick auf 2026, deshalb den Satz als Stand der Dinge einsetzen"
  },
  {
    "nr": 7,
    "id": "lex-kokotajlo-jobs",
    "url": "https://www.youtube.com/watch?v=69lmLakvDdE&t=6265s",
    "timestamp": "01:44:25 (laut offiziellem Transkript; Kapitel 1:38:17 'US-China AI race')",
    "speaker": "Daniel Kokotajlo",
    "quote": "The thing is that the people will lose their jobs after the superintelligence, not before.",
    "quote_status": "verifiziert am offiziellen Transkript https://lexfridman.com/daniel-kokotajlo-transcript",
    "date_published": "2026-12-01",
    "channel": "Lex Fridman (5,08 Mio. Abos). Ausschnitt auch bei Lex Clips, z. B. https://www.youtube.com/watch?v=fVYfz92BHh4 (Kapitel 'AI taking human jobs', 1:08:03 im ganzen Interview)",
    "ampel": "gelb (Podcast)",
    "einsatz": "Bereich Job: Der Schock kommt, wenn überhaupt, spät und plötzlich. Gegenstück zu Goldman (2027 wenig, 2028–29 mehr)",
    "hinweis": "Aufgenommen VOR dem Prognose-Update vom 10.11.2026. Zahlen aus diesem Interview ('November 2027', '50 % bis Ende 2028') NICHT verwenden. Dieser Satz ist zahlenfrei. Zweite Kokotajlo-Quelle neben #1, also nur eines von beiden nehmen"
  },
  {
    "nr": 8,
    "id": "nina-schick-normal",
    "url": "https://www.youtube.com/watch?v=n8NgziKvHMc",
    "timestamp": "00:00 (Kapitel 'Last year was the last normal year')",
    "speaker": "Nina Schick, Autorin und KI-Beraterin (Keynote 'AI's Takeoff Year', Utrecht)",
    "quote": "Last year was the last normal year.",
    "alternativen": [
      "aus der Beschreibung: 'I don't think it's hyperbole to argue that the next decade is going to be the most transformative decade in human history.'",
      "aus der Beschreibung: 'The biggest risk facing us is not a SuperIntelligence coming to kill and control us all. It is a world in which we do not have SuperIntelligence.'"
    ],
    "quote_status": "Kapiteltitel und Beschreibung [B]; Wortlaut im Video bestätigen",
    "date_published": "2026-11-13",
    "channel": "Nina Schick (5.600 Abos; Video 133.000 Aufrufe, 143× Kanalmedian)",
    "ampel": "gelb (Konferenz/eigener Kanal)",
    "einsatz": "Bindeglied zur erfolgreichen Titelform 'last normal year' (s. Marktcheck)",
    "hinweis": "'Last year' meint bei ihr 2025. Für unseren Film umdeuten nur mit Kennzeichnung. Sie wirbt stark für Souveränität/'Pax Silica', also politisch einordnen"
  },
  {
    "nr": 9,
    "id": "sky-clark-10x",
    "url": "https://www.youtube.com/watch?v=4JYEDaWYfY0",
    "timestamp": "OFFEN (Video 24:53, keine Kapitel)",
    "speaker": "Jack Clark, Mitgründer von Anthropic (Interview: Rowland Manthorpe)",
    "quote": "Next year, it's going to feel like 10 times this year. So, get some sleep over Christmas.",
    "quote_status": "Wortlaut in mehreren Presseberichten identisch (dealroom, Yahoo Tech, vanja.io); Zeitmarke nicht geprüft",
    "date_published": "2026-12-15",
    "channel": "Sky News (9,42 Mio. Abos; Video 515.000 Aufrufe)",
    "ampel": "ROT (großer TV-Sender): nur Zitatkarte mit Grafik und Quellenangabe 'Sky News, 15 Dec 2026', Clip nur mit Lizenz",
    "einsatz": "Rahmen und Hook (Leitgedanke 1). Zweiter Satz für Karte: 'We now have signs that AI is about to do to science and robotics what it has done within coding.'"
  }
]
```

## Zusätzliche Zitatkarten (kein Clip möglich oder nötig)

| Sprecher | Zitat | Quelle / Datum | Status | Ampel |
|---|---|---|---|---|
| Mustafa Suleyman (Microsoft AI) | „We've been boiling the frog" | NBC News, 14.12.2026, https://www.nbcnews.com/tech/tech-news/microsoft-ai-chief-suleyman-mustafa-ceo-rcna613903 | Überschrift [O] | rot (TV), Karte |
| Mustafa Suleyman | „automate most digital white-collar tasks by the end of 2027" | NBC News, 14.12.2026 | Fließtext über Zweitabdruck [S] | Karte |
| Gary Marcus (NYU, Skeptiker) | „my number one prediction is we will not get artificial general intelligence in 2027." | GITEX-Panel Dubai, Berichte vom 7./8.12.2026, https://tafs.uz/en/2026/12/08/nyu-professor-gary-marcus-ai-company-valuations-are-unsustainable-and-agi-will-not-arrive-by-2027 | [S] | Karte (Gegenstimme) |
| METR | „models reach a 50% time horizon equal to the longest score threshold on our task set (200 hours) in July 2027." | METR, 20.11.2026, https://metr.org/blog/2026-11-20-q4-2026-capability-update/ | [O] | Textkarte/Grafik |
| Forecasting Research Institute | „As of Nov 2026, AI acts as a highly capable research assistant, but humans still supply most of the research judgment." | FRI, 24.11.2026, https://forecastingresearch.org/research/recursive-self-improvement | [O] | Textkarte |
| Goldman Sachs Research | „…assumes a relatively limited impact on employment in 2027" | Macro Outlook 2027 (12.11.2026), Wortlaut über beinsure (7.12.2026) | [S] | Textkarte |

## Nicht empfohlen

- **CNN, Jacob Coxon** („…full AI RSI in 2027 if we don't slow down", 14.12.2026, https://www.youtube.com/watch?v=H3OoUSSEFDs): rot (TV), dazu sehr Doom-lastig.
- **CNN, Jaan Tallinn** (Aussterben „in the next few years", 7.12.2026): rot und Doom.
- **60 Minutes, Dario Amodei** (13.12.2026): rot (TV). Außerdem Kern unseres Anthropic-Films vom 14.12.
- **80,000 Hours, Luisa Rodriguez** („One day, someone will ask what you did in 2027.", 30.11.2026, https://www.youtube.com/watch?v=ZSHa-EuNJao): gelb, aber ein Aufruf zum Berufswechsel mit „point of no return in the next 12–18 months" (Beschreibung). Passt nicht zum Ton.
- **Lex Fridman, Abschnitt „Point of no return by 2028"** (2:15:16): enthält „literally dead by November 2028" (eingeschränkt mit „wouldn't say it's probable"). Doom und vor dem Update aufgenommen.
- **Jensen Huang**: MEIDEN (Kanal-Regel und Skandal).
