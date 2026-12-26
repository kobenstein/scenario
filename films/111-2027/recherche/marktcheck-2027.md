# Marktcheck: „2027 will be wild – where we are heading with AI"

Stand: 17.12.2026, Aufrufzahlen vom 17.12.2026 (YouTube Data API v3). Gehört zu `recherche-2027.md` und `clips-kandidaten.md`.

## Urteil in Kürze

1. **Das Thema „2027" ist heiß und belegt, aber voll.**
   - In den letzten ~45 Tagen habe ich 91 passende Videos geprüft, 59 davon haben „2027" im Titel. 34 dieser 59 sind TREFFER, der Median-Multiplikator liegt bei ×5,3.
   - Große Kanäle haben ihren Ausblick schon gemacht: TheAIGRID (3 Videos über 440.000 Aufrufe), Nate B Jones, The Verge, Fireship, AI Revolution, DOAC.
   - Zum Jahreswechsel kommt mehr. **Wir brauchen eine eigene Form, nicht noch eine Prognosen-Liste.**
2. **Was trägt:**
   - **Struktur mit persönlichem Versprechen.**
     - „The Singularity, Year by Year: What Happens to You": 1,07 Mio., ×279, Kanal mit nur 10.400 Abos, also so groß wie wir
     - „Anthropic Revealed Which Jobs AI Will Replace First In 2027": 759.000
     - „7 AI Predictions for 2027 — I'm Betting on All of Them": 626.000
     - „The First Jobs AI Will Replace, Year By Year": 431.000
     - Titel mit Year by Year / Month by Month / Day 1: 6 von 7 sind TREFFER, Median ×11,9.
   - **Insider- und Institutionen-Autorität statt Personennamen.**
     - Titel mit „Insiders", „Revealed" oder „Expect": 6 von 9 TREFFER, Median ×69.
     - Beispiele: „What AI Insiders Actually Expect In 2027" (534.000), „Anthropic Revealed…", „Cambridge Professor…" (×160).
     - Das bestätigt das Titel-Learning vom 1.12. (Autorität vor Personennamen, aus dem Kanal-Memory).
   - **„Normal"-Rahmen.** Beide Videos sind TREFFER mit Median ×213:
     - „Why AI Leaders Think 2026 Is the Last Normal Year": 394.000, ×124
     - „The Year AI Stops Feeling Normal: 2027": 186.000, ×301, Kanal mit 841 Abos
     - Das passt genau zu Clarks Satz „2027 wird sich anfühlen wie zehnmal 2026".
   - **„Next year" mit Bezug auf Arbeit oder Überleben.**
     - Nate B Jones, „How To Survive The Next Year Of AI At Work": 220.000, ×5,2
     - Unser eigenes „Superhuman AI Is Coming Next Year": 59.000, ×4,6 zum eigenen Median
3. **Was nicht trägt:**
   - **„Will be wild":** Für KI gibt es keinen Beleg. Die Suche „2027 will be wild" liefert fast nur Autos, Mode, Trailer und Pokémon. Einzige KI-Ausnahme ist Fireship mit „The wild world of tech in 2027..." (3,0 Mio., aber nur ×1,6 bei 4,4 Mio. Abos, also Markeneffekt). Saison-Vorbild: Wes Roth „AI in 2026 is going to be wild" (25.1.2026) mit 28.645 Aufrufen, **×0,2**. Als Arbeitstitel ok, **als Endtitel nicht empfohlen**.
   - **WARN- und Doom-Titel (meist mit 2027):** Median ×1,6 (n = 14), viele zwischen ×0,6 und ×1,3, z. B. Library Of Wealth ×0,6, Ai Reality ×0,9, Post Disclosure World ×0,9, SaleDaddy1 ×1,3, AI Revolution ×1,8. Der Markt ist übersättigt.
   - **Wettrennen und Geopolitik:** Unser „The AI Race Will Be Decided by 2027" kam auf 8.412 Aufrufe (×0,65).
   - **Scenario-Marke „AI 2027":** Läuft auf kleinen Kanälen weiter (Doodle Brain ×310, ClawStrike ×138, Abundant Future ×22). Das haben wir aber mit dem Film vom 18.11. schon abgedeckt.
4. **Eigener Kanal:**
   - Median der letzten 30 Langvideos: **12.890**.
   - Unser größter Treffer ist hoffnungsvoll und persönlich: „Your Life in 2050 If We Get AI Right" mit 446.789 (×34,7).
   - Vergleichbare Formen: „A Day in 2037 With Superintelligence" 105.654 (×8,2), „AI Is Taking Jobs in This Order" 95.176 (×7,4), „Superhuman AI Is Coming Next Year" 59.233 (×4,6).
   - Daraus folgt: persönlich, strukturiert und hoffnungsvoll schlägt Warnung bei uns klar.
5. **Lücke:** Fast alle 2027-Videos sind Listen von Prognosen oder Warnungen. Kaum eins geht **Lebensbereich für Lebensbereich** durch (Job, Geld, Gesundheit, Zuhause, Strom, Regeln) und sagt **ehrlich, wo die Skeptiker recht haben könnten**. Ein hoffnungsvoll-ehrlicher, persönlicher Fahrplan für 2027 mit Insider-Autorität ist frei.

**Warum das viral geht:** Zum Jahreswechsel will jeder wissen, was das neue Jahr ihm persönlich bringt. 2027 ist genau das Jahr, auf das die KI-Insider seit Monaten zeigen. Ein Fahrplan durch die eigenen Lebensbereiche („What happens to you in 2027") mit Autorität („AI insiders expect…") trifft diese Neugier, ohne in den übersättigten Warn-Ton zu fallen.

**Titelrichtung (nur Vorschläge, Entscheidung im Titel-Schritt):**
- „What Happens to You in 2027, According to AI Insiders"
- „2027 Will Feel Like 10 Years of AI"
- „The Year AI Stops Feeling Normal" (ähnlich zu THE NEXT SHORE, also abwandeln)
- „2027, Month by Month"
- Wenn „wild" bleiben soll, dann mit persönlichem Anker, z. B. „2027 Will Be Wild. Here's What It Means for You". Das ist nicht belegt.

## Methode

- **API:** YouTube Data API v3 über den Proxy. Er funktioniert nur ohne `key`-Parameter; mit `key=x` kommt 400 API_KEY_INVALID.
  - 13 Suchen plus 3 Kanal-Suchen für die Clips (search.list, je 100 Einheiten)
  - videos.list, channels.list und playlistItems.list für Details und Mediane
  - Verbrauch etwa 2.000 von 10.000 Tageseinheiten
- **Suchen** (alle `type=video`, `relevanceLanguage=en`, 50 Treffer):

| Nr. | Suchbegriff | Zeitraum | Sortierung |
|---|---|---|---|
| s1 | 2027 AI predictions | ab 2.11.2026 | Aufrufe |
| s2 | AI in 2027 | ab 2.11.2026 | Aufrufe |
| s3 | 2027 will be wild | ab 2.11.2026 | Aufrufe |
| s4 | what happens in 2027 AI | ab 2.11.2026 | Aufrufe |
| s5 | AI next year | ab 2.11.2026 | Aufrufe |
| s6 | 2027 superintelligence | ab 2.11.2026 | Aufrufe |
| s7 | the year AI changes everything | ab 2.11.2026 | Aufrufe |
| s8 | 2027 AI | 12 Monate (ab 17.12.2025) | Aufrufe |
| s9 | AI predictions 2026 | 15.11.2025–15.2.2026 (Saison-Vorbild) | Aufrufe |
| s10 | AI in 2026 | 15.11.2025–15.2.2026 | Aufrufe (fast nur Rauschen) |
| s11 | AI predictions 2027 | ab 2.11.2026 | Relevanz |
| s12 | AI is going to be wild | 12 Monate | Aufrufe |
| s13 | your life in 2027 AI | 12 Monate | Aufrufe |

- **Auswahl:** Aus rund 437 Treffern habe ich 110 Videos von 81 Kanälen von Hand ausgewählt, die zum Thema passen (2027, nächstes Jahr, Prognosen, Ausblick), dazu starke Vergleichsvideos. Das ist keine Zufallsstichprobe, die Gruppen-Mediane sind also nur Hinweise.
- **Kanal-Median:** Grundlage sind die letzten bis zu 30 Langvideos des Kanals (> 180 s). Nicht mitgezählt werden das Video selbst, Uploads unter 7 Tagen und Livestreams. Durchsucht wurden bis zu 150 Uploads.
  - **Änderung zum Marktcheck vom 28.11.:** Damals waren nur Shorts bis 75 s ausgeschlossen, jetzt alles bis 180 s.
  - Bei CNN, Sky News und HDRealities gibt es kein n, weil die letzten 150 Uploads zu neu oder zu kurz sind. Bei großen Kanälen spielt das keine Rolle, sie können ohnehin kein TREFFER sein.
- **TREFFER:** Kanal unter 500.000 Abos UND (mindestens 100.000 Aufrufe ODER mindestens das Dreifache des Kanal-Medians).
- **Vorsicht beim Lesen:**
  - Kleine n (< 10) blähen die Multiplikatoren auf. Beispiel Rich Logic mit Median 251 (n = 15) und daher ×3.023.
  - Der Kanal „ TheAIGRID" (411 Abos, mit Leerzeichen am Anfang) kopiert Titel von TheAIGRID.
  - AI Revolution (16.12.) und Sky News (15.12.) sind erst 1–2 Tage alt und wachsen noch.

## Tabellen

### Tabelle A – TREFFER der letzten ~45 Tage (englisch), nach Aufrufen (46 Videos)

| Titel | Kanal | Abos | Aufrufe | Datum | Median (n) | × | Treffer | Link |
|---|---|---:|---:|---|---:|---:|---|---|
| The Singularity, Year by Year: What Happens to You | Abundant Future | 10.400 | 1.066.313 | 08.12.2026 | 3.823 (23) | ×279 | **TREFFER** | [Link](https://www.youtube.com/watch?v=Q5JZng_nONs) |
| Dear OpenAI, Anthropic and Google Employees | AI In Context | 472.000 | 1.031.117 | 08.12.2026 | 3.876.156 (6) | ×0,3 | **TREFFER** | [Link](https://www.youtube.com/watch?v=NzBelP6Srgo) |
| OpenAI CEO on Where AI Takes Us Next | a16z | 327.000 | 953.076 | 06.12.2026 | 25.515 (30) | ×37 | **TREFFER** | [Link](https://www.youtube.com/watch?v=oXqDllZfe5g) |
| Anthropic Revealed Which Jobs AI Will Replace First In 2027 | Rich Logic | 2.840 | 758.828 | 25.11.2026 | 251 (15) | ×3023 | **TREFFER** | [Link](https://www.youtube.com/watch?v=_T7eJBMSXfE) |
| Yes, you should panic about AI | Rutger Bregman | 98.300 | 714.709 | 23.11.2026 | 134.593 (9) | ×5,3 | **TREFFER** | [Link](https://www.youtube.com/watch?v=VCg2RlsPxBU) |
| 7 AI Predictions for 2027 — I'm Betting on All of Them | The AGI Era | 2.310 | 626.238 | 14.11.2026 | 836 (7) | ×749 | **TREFFER** | [Link](https://www.youtube.com/watch?v=R9-vstbynO0) |
| What AI Insiders Actually Expect In 2027 | TheAIGRID | 428.000 | 534.115 | 29.11.2026 | 100.354 (30) | ×5,3 | **TREFFER** | [Link](https://www.youtube.com/watch?v=buOTDWCIoQg) |
| The Singularity Is Here. EVERYTHING Changes Now. | TheAIGRID | 428.000 | 449.510 | 09.12.2026 | 100.354 (30) | ×4,5 | **TREFFER** | [Link](https://www.youtube.com/watch?v=GfDAqrf31mg) |
| 10 Crazy AI Breakthroughs Coming in 2027 | TheAIGRID | 428.000 | 443.804 | 26.11.2026 | 100.354 (30) | ×4,4 | **TREFFER** | [Link](https://www.youtube.com/watch?v=-ART9tJ4GMY) |
| The First Jobs AI Will Replace, Year By Year (2026–2055) | Ai news guy | 1.140 | 430.581 | 03.12.2026 | 21.865 (2) | ×20 | **TREFFER** | [Link](https://www.youtube.com/watch?v=4OhdOP-i4Oo) |
| Why AI Leaders Think 2026 Is the Last Normal Year | Worth Knowing | 2.550 | 394.147 | 24.11.2026 | 3.169 (10) | ×124 | **TREFFER** | [Link](https://www.youtube.com/watch?v=T17Z9XnT7JY) |
| How Smart People Use AI in 2027 (9 Insane Use Cases) | Riley Brown | 327.000 | 381.156 | 02.12.2026 | 114.577 (30) | ×3,3 | **TREFFER** | [Link](https://www.youtube.com/watch?v=bkPkPmwCaU0) |
| What Happens After AI Takes Over (Day 1 to Year 1,000) | Future Business Tech | 169.000 | 373.741 | 21.11.2026 | 35.917 (30) | ×10 | **TREFFER** | [Link](https://www.youtube.com/watch?v=iS4mt6kJdN0) |
| AI Whistleblower: No One Is Ready For What's Coming! / Daniel Kokotajlo | The Roman Forum with Roman Yampolskiy | 239.000 | 335.923 | 24.11.2026 | 74.125 (11) | ×4,5 | **TREFFER** | [Link](https://www.youtube.com/watch?v=FE7Bu3rjYzU) |
| AI 2027: A Hyper-Realistic AI Takeover Scenario | HDRealities | 1.430 | 314.166 | 01.12.2026 | – | – | **TREFFER** | [Link](https://www.youtube.com/watch?v=-_PCIQHlkzU) |
| GPT-6 Is Already AGI. You Have Until 2027 / The Shoggoth Built Itself / Roman Yampolskiy Interview | The BlackVeil Files | 17.900 | 284.158 | 03.12.2026 | 22.681 (30) | ×13 | **TREFFER** | [Link](https://www.youtube.com/watch?v=3rom7wuyuTQ) |
| AI Genius Predicts the Exact Month Superintelligence Arrives | Joe Lonsdale | 98.600 | 259.482 | 20.11.2026 | 18.040 (30) | ×14 | **TREFFER** | [Link](https://www.youtube.com/watch?v=rOXnBQrxGqs) |
| 7 AI Predictions For 2027 (And Why You Can Stop Chasing Every Release) | AI News & Strategy Daily / Nate B Jones | 332.000 | 255.897 | 08.12.2026 | 41.958 (30) | ×6,1 | **TREFFER** | [Link](https://www.youtube.com/watch?v=CbH_hTv5xfc) |
| How To Survive The Next Year Of AI At Work. 10 Changes I'm Seeing Inside Companies. | AI News & Strategy Daily / Nate B Jones | 332.000 | 219.700 | 01.12.2026 | 41.958 (30) | ×5,2 | **TREFFER** | [Link](https://www.youtube.com/watch?v=GHqxg1NWgZE) |
| The Year AI Stops Feeling Normal: 2027 | THE NEXT SHORE | 841 | 185.692 | 28.11.2026 | 616 (8) | ×301 | **TREFFER** | [Link](https://www.youtube.com/watch?v=jmJaTZdeFFQ) |
| OpenAI Warns AI Could Take Over Within 12 Months | TheAIGRID | 428.000 | 165.379 | 22.11.2026 | 100.354 (30) | ×1,6 | **TREFFER** | [Link](https://www.youtube.com/watch?v=Dx_oAiLIK1E) |
| AI 2027’s Authors Say We’re Already 5 Months Ahead… | AI Copium | 38.700 | 154.435 | 11.11.2026 | 33.137 (30) | ×4,7 | **TREFFER** | [Link](https://www.youtube.com/watch?v=42fSmDTR03g) |
| No One's Ready For What's Coming in 2027 (AI Warning) | SaleDaddy1 | 257.000 | 151.225 | 08.12.2026 | 117.092 (30) | ×1,3 | **TREFFER** | [Link](https://www.youtube.com/watch?v=iq1HnEwNvyI) |
| AI Insiders Reveal What Happens In 2027 (It's Not Good) | Rich Logic | 2.840 | 149.577 | 04.12.2026 | 251 (15) | ×596 | **TREFFER** | [Link](https://www.youtube.com/watch?v=-0kYjB32xow) |
| AI's Takeoff Year / Live from Utrecht | Nina Schick | 5.620 | 132.750 | 13.11.2026 | 930 (14) | ×143 | **TREFFER** | [Link](https://www.youtube.com/watch?v=n8NgziKvHMc) |
| The Next 10 Years of AI, Year By Year | Future Business Tech | 169.000 | 120.950 | 05.12.2026 | 35.917 (30) | ×3,4 | **TREFFER** | [Link](https://www.youtube.com/watch?v=Pz7pl6d_1Do) |
| OpenAI's Own Board Member Thinks AI Could Take Over in a Year | Conceptual Umbrella | 647 | 116.770 | 22.11.2026 | 7.160 (4) | ×16 | **TREFFER** | [Link](https://www.youtube.com/watch?v=jLMzxRLPlZU) |
| The Next 10 Years of AI, Year By Year | TheAIGRID | 411 | 104.449 | 08.12.2026 | 275 (10) | ×380 | **TREFFER** | [Link](https://www.youtube.com/watch?v=8meyMLrW4Xc) |
| He was right about AI. His next predictions are wild. | Awesome | 142.000 | 103.661 | 05.11.2026 | 102.227 (30) | ×1,0 | **TREFFER** | [Link](https://www.youtube.com/watch?v=y57i-nSmB40) |
| AI 2027 Predicted This Year. We Checked Every Line | Doodle Brain | 320 | 102.756 | 25.11.2026 | 331 (30) | ×310 | **TREFFER** | [Link](https://www.youtube.com/watch?v=Go6wGrWHen0) |
| TOP 5 AI Breakthroughs Coming in 2027. They Will Change How We Live | Future Is NOW | 1.410 | 92.399 | 13.12.2026 | 14.148 (7) | ×6,5 | **TREFFER** | [Link](https://www.youtube.com/watch?v=3KicYMwwGjA) |
| AI 2027: Insiders Expect the Unthinkable | ClawStrike | 692 | 86.151 | 30.11.2026 | 625 (30) | ×138 | **TREFFER** | [Link](https://www.youtube.com/watch?v=2dFilM1RRAM) |
| AI 2027 Update: The Intelligence Explosion Is Now Expected Next Year | Abundant Future | 10.400 | 85.130 | 12.11.2026 | 3.823 (23) | ×22 | **TREFFER** | [Link](https://www.youtube.com/watch?v=kNtp2b5LNKE) |
| AI 2027, Month by Month: It's Now 5 Months Ahead | Abundant Future | 10.400 | 45.479 | 03.12.2026 | 3.823 (23) | ×12 | **TREFFER** | [Link](https://www.youtube.com/watch?v=vH2eMJEl8u4) |
| 7 Predictions for The Tech Job Market in 2027 | Chris Schwenk / Tech Jobber | 34.900 | 41.368 | 12.12.2026 | 6.957 (28) | ×5,9 | **TREFFER** | [Link](https://www.youtube.com/watch?v=4ALz8k8wbw8) |
| Our 15 AI Predictions for 2027 (Hold Us to Them) | Authority Hacker Podcast | 48.300 | 31.042 | 08.12.2026 | 5.915 (8) | ×5,2 | **TREFFER** | [Link](https://www.youtube.com/watch?v=XXtEBmfMAoA) |
| 7 Terrifying Things AI Will Do by 2027.... | Was Already Predicted | 190 | 20.095 | 30.11.2026 | 1.128 (16) | ×18 | **TREFFER** | [Link](https://www.youtube.com/watch?v=9dJdy5zc0Co) |
| 7 Terrifying Things AI Will Be Able to Do by 2027 | TechnoUpload | 1.430 | 18.525 | 10.11.2026 | 724 (30) | ×26 | **TREFFER** | [Link](https://www.youtube.com/watch?v=Xh7Uh7dX68U) |
| AI in 2027 - Ultimate 5 Predictions (with proof) | The AGI Era | 2.310 | 18.245 | 03.12.2026 | 836 (7) | ×22 | **TREFFER** | [Link](https://www.youtube.com/watch?v=GVcBecpAlOQ) |
| AI 2027 Authors Say We're Five Months Ahead of Their Scenario | The Artificial Intelligence Show Podcast | 36.600 | 17.467 | 23.11.2026 | 677 (30) | ×26 | **TREFFER** | [Link](https://www.youtube.com/watch?v=PgCOQjwGhwg) |
| AI in 2027 - Ultimate 5 Predictions (with proof) | TheAIGRID | 411 | 16.267 | 05.12.2026 | 275 (10) | ×59 | **TREFFER** | [Link](https://www.youtube.com/watch?v=9k6ErZWNQD4) |
| AI Predictions 2027 | Bernardo Precht | 1.450 | 14.852 | 08.12.2026 | 57 (6) | ×258 | **TREFFER** | [Link](https://www.youtube.com/watch?v=w1zwpttOdD0) |
| What AI Insiders Actually Expect In 2027 | DeepSignal Tech | 111 | 10.329 | 03.12.2026 | 149 (16) | ×69 | **TREFFER** | [Link](https://www.youtube.com/watch?v=HccNDKjf6K0) |
| 7 AI Predictions for 2027 — I'm Betting on All of Them | Was Already Predicted | 190 | 9.280 | 26.11.2026 | 1.128 (16) | ×8,2 | **TREFFER** | [Link](https://www.youtube.com/watch?v=mrt-He0HFWQ) |
| 5 Stages in 6 Years: What Unfolds After Superintelligence Arrives in 2027 | Shiva Ram | 21 | 7.478 | 07.12.2026 | 219 (16) | ×34 | **TREFFER** | [Link](https://www.youtube.com/watch?v=2XejhrcR57U) |
| AI 2027 Predicted the Next Two Years. Here's What Actually Came True. | HolyFuture | 15 | 2.979 | 03.11.2026 | 17 (4) | ×170 | **TREFFER** | [Link](https://www.youtube.com/watch?v=KxXyascdsio) |

### Tabelle B – Große Kanäle (≥ 500.000 Abos, kein TREFFER möglich), ≥ 50.000 Aufrufe (25 Videos)

| Titel | Kanal | Abos | Aufrufe | Datum | Median (n) | × | Treffer | Link |
|---|---|---:|---:|---|---:|---:|---|---|
| He Turned Down $200 Million To Warn You: They Hid The 60-Page AI Report! / Nate Soares | The Diary Of A CEO | 22.500.000 | 10.297.365 | 30.11.2026 | 6.310.029 (30) | ×1,6 |  | [Link](https://www.youtube.com/watch?v=RYn8d5hmKgw) |
| Billionaire's WARNING: The AI Bubble Is A Massive Lie! / Steve Eisman | The Diary Of A CEO | 22.500.000 | 6.584.651 | 23.11.2026 | 6.310.029 (30) | ×1,0 |  | [Link](https://www.youtube.com/watch?v=4Unch--PmW0) |
| Are You Ready For The AI Financial Meltdown Coming In 2027? | The Diary Of A CEO | 22.500.000 | 6.106.005 | 03.12.2026 | 6.445.402 (30) | ×0,9 |  | [Link](https://www.youtube.com/watch?v=H09zz0PMOIQ) |
| AI out of control? - Why Artificial Intelligence experts are sounding the alarm / DW Documentary | DW Documentary | 6.550.000 | 3.464.586 | 21.11.2026 | 143.450 (30) | ×24 |  | [Link](https://www.youtube.com/watch?v=2I4qMBiK6hg) |
| OpenAI insider: An AI accident is the most likely way people will die | CNN | 20.200.000 | 3.197.339 | 24.11.2026 | – | – |  | [Link](https://www.youtube.com/watch?v=qgL_IbP2qKg) |
| The wild world of tech in 2027... | Fireship | 4.360.000 | 3.023.362 | 27.11.2026 | 1.918.620 (30) | ×1,6 |  | [Link](https://www.youtube.com/watch?v=sPGzM3ktJVE) |
| Threat of Superintelligent AI and the Future of Human Civilization / Lex Fridman Podcast #506 | Lex Fridman | 5.080.000 | 1.265.029 | 01.12.2026 | 1.235.075 (30) | ×1,0 |  | [Link](https://www.youtube.com/watch?v=69lmLakvDdE) |
| Recursive self-improvement has started | Dwarkesh Patel | 1.490.000 | 1.101.167 | 13.11.2026 | 395.793 (18) | ×2,8 |  | [Link](https://www.youtube.com/watch?v=1NHPDzpfR6Y) |
| Anthropic investor expects human extinction 'in the next few years' | CNN | 20.200.000 | 1.088.701 | 07.12.2026 | – | – |  | [Link](https://www.youtube.com/watch?v=196oOAAfduM) |
| An honest conversation about what's happening in AI | Dwarkesh Patel | 1.490.000 | 997.768 | 27.11.2026 | 395.793 (18) | ×2,5 |  | [Link](https://www.youtube.com/watch?v=TbKkN1cesTo) |
| Future of AI: What happens in 2027 and 2028? / Daniel Kokotajlo and Lex Fridman | Lex Clips | 1.650.000 | 736.113 | 07.12.2026 | 28.014 (30) | ×26 |  | [Link](https://www.youtube.com/watch?v=_Hd7iIltxgI) |
| Not on the Agenda / In 2027, AI Shut Down the Entire Internet | CheezeFilm | 3.450.000 | 620.858 | 16.11.2026 | 1.243.501 (30) | ×0,5 |  | [Link](https://www.youtube.com/watch?v=u5VrfN--xDA) |
| When will AI replace all human work? Timeline predictions / Daniel Kokotajlo and Lex Fridman | Lex Clips | 1.650.000 | 617.222 | 02.12.2026 | 34.851 (30) | ×18 |  | [Link](https://www.youtube.com/watch?v=fVYfz92BHh4) |
| 'Get some sleep': Anthropic co-founder on what’s coming next in AI | Sky News | 9.420.000 | 514.522 | 15.12.2026 | – | – |  | [Link](https://www.youtube.com/watch?v=4JYEDaWYfY0) |
| 18 Minutes To Plan Your Entire 2027 | Sandeep Swadia | 1.790.000 | 511.605 | 03.12.2026 | 936.486 (30) | ×0,5 |  | [Link](https://www.youtube.com/watch?v=pHnTFbcfPTg) |
| The Next Chapter of AI: Professor Neil Lawrence on 2027 and Beyond | Cambridge University | 568.000 | 495.862 | 10.12.2026 | 3.106 (30) | ×160 |  | [Link](https://www.youtube.com/watch?v=mDoponmpoS4) |
| Ex-Anthropic worker warns of full AI RSI in 2027 if we don't slow down | CNN | 20.200.000 | 354.363 | 14.12.2026 | – | – |  | [Link](https://www.youtube.com/watch?v=H3OoUSSEFDs) |
| Analysts react to Anthropic CEO's stunning admission about AI models | CNN | 20.200.000 | 304.380 | 14.12.2026 | – | – |  | [Link](https://www.youtube.com/watch?v=5jdXarX2ClY) |
| 20 AI Predictions for 2027: The Changes Already Beginning | warikoo careers | 663.000 | 275.691 | 10.11.2026 | 88.282 (30) | ×3,1 |  | [Link](https://www.youtube.com/watch?v=nBVlvVoxb2E) |
| Our 2027 tech predictions | The Verge | 3.530.000 | 220.115 | 09.12.2026 | 48.010 (30) | ×4,6 |  | [Link](https://www.youtube.com/watch?v=vdXiYcbouT0) |
| They’re LYING About AI, 2027 Is When It All Breaks | Motivation2Study | 4.630.000 | 154.745 | 08.12.2026 | 26.562 (30) | ×5,8 |  | [Link](https://www.youtube.com/watch?v=A3qS0TyC8jk) |
| Everything AI Insiders Expect In 2027... It Will SHOCK The World | AI Revolution | 587.000 | 150.615 | 16.12.2026 | 82.717 (30) | ×1,8 |  | [Link](https://www.youtube.com/watch?v=pFzJwXIfMDI) |
| It’s Happening... SUPERHUMAN AI Is Almost Here! (Everything Changes) | AI Revolution | 587.000 | 99.284 | 12.11.2026 | 76.855 (30) | ×1,3 |  | [Link](https://www.youtube.com/watch?v=HPCayerH1Jw) |
| How We Would Lose Control of AI in the Next 11 Years | What If | 9.010.000 | 94.407 | 04.12.2026 | 300.990 (30) | ×0,3 |  | [Link](https://www.youtube.com/watch?v=Pf0puZvdFxM) |
| AI gadgets are coming, and other tech predictions for 2027 | The Verge | 3.530.000 | 63.480 | 07.12.2026 | 48.010 (30) | ×1,3 |  | [Link](https://www.youtube.com/watch?v=M9fdW0Egz4Q) |

### Tabelle C – Kleinere Kanäle ohne TREFFER (schwach gelaufen), aufsteigend nach × (14 Videos)

| Titel | Kanal | Abos | Aufrufe | Datum | Median (n) | × | Treffer | Link |
|---|---|---:|---:|---|---:|---:|---|---|
| Why AI is growing twice as fast as last year | Palisade Research | 60.200 | 14.695 | 15.12.2026 | 53.318 (19) | ×0,3 |  | [Link](https://www.youtube.com/watch?v=efIGVr3LOF0) |
| AI in 2027: Bold Predictions, Expert Advice | TechVoices | 271.000 | 10.579 | 14.12.2026 | 30.313 (30) | ×0,3 |  | [Link](https://www.youtube.com/watch?v=9l7PD-AhRn8) |
| AI Safety Expert WARNS: You Have No Idea What's Coming In 2027 | Library Of Wealth | 132.000 | 15.478 | 10.11.2026 | 24.794 (30) | ×0,6 |  | [Link](https://www.youtube.com/watch?v=F9t3HNqCsPk) |
| Top AI CEO Makes an INSANE 2027 Prediction | Post Disclosure World | 54.700 | 35.362 | 01.12.2026 | 41.516 (30) | ×0,9 |  | [Link](https://www.youtube.com/watch?v=Z_SK9pdYHS0) |
| Ex-OpenAI Researcher WARNS: "AI 2027 Is Already Ahead Of Schedule" | Behind The Model | 2.020 | 30.383 | 11.12.2026 | 33.169 (1) | ×0,9 |  | [Link](https://www.youtube.com/watch?v=tWksiJpyqss) |
| AI Researcher WARNS:  We are not Ready for Superintelligence in 2027 | Ai Reality | 19.500 | 6.996 | 02.12.2026 | 7.491 (30) | ×0,9 |  | [Link](https://www.youtube.com/watch?v=-znSJ1Vb1Aw) |
| Leopold Aschenbrenner's 2027 Predictions Miss How Companies Actually Change. | AI News & Strategy Daily / Nate B Jones | 332.000 | 52.095 | 06.12.2026 | 41.958 (30) | ×1,2 |  | [Link](https://www.youtube.com/watch?v=lPizO6OsJv0) |
| Our AI Predictions for 2027 (We Disagree on Google) | Ryan Doser | 44.400 | 4.273 | 16.12.2026 | 3.077 (30) | ×1,4 |  | [Link](https://www.youtube.com/watch?v=hnY0pr3bNkk) |
| If You're Worried About Layoffs in 2027, Watch This | A Life Engineered | 221.000 | 91.254 | 11.12.2026 | 49.490 (30) | ×1,8 |  | [Link](https://www.youtube.com/watch?v=7jKH8ROESz0) |
| We May Be Only Months Away From Superintelligence | AM I? | 23.300 | 54.647 | 19.11.2026 | 28.017 (26) | ×2,0 |  | [Link](https://www.youtube.com/watch?v=0zquU_lit5I) |
| AI 2027, Job by Job: When Work Becomes Optional | Abundant Future | 10.400 | 10.331 | 06.12.2026 | 3.823 (23) | ×2,7 |  | [Link](https://www.youtube.com/watch?v=79vAbFOIDlo) |
| AI Godfather WARNS: "Something Much Worse Is Coming In 2027..." | Neuraline | 55.100 | 84.038 | 26.11.2026 | 30.856 (30) | ×2,7 |  | [Link](https://www.youtube.com/watch?v=Vw4B2wv2Uak) |
| The Pentagon’s 2027 Singularity Timeline: "After This Point, Human Control Breaks" | Technomics | 27.300 | 24.353 | 14.11.2026 | 8.746 (30) | ×2,8 |  | [Link](https://www.youtube.com/watch?v=jsTF5D5bsjs) |
| One day, someone will ask what you did in 2027. | 80,000 Hours | 103.000 | 50.372 | 30.11.2026 | 17.343 (30) | ×2,9 |  | [Link](https://www.youtube.com/watch?v=ZSHa-EuNJao) |

### Tabelle D – Deutschsprachige Vergleichsvideos (5)

| Titel | Kanal | Abos | Aufrufe | Datum | Median (n) | × | Treffer | Link |
|---|---|---:|---:|---|---:|---:|---|---|
| Der Vater der KI: Was 2027 kommt, wird keiner glauben! DAS passiert nach AGI (Jürgen Schmidhuber) | Everlast AI | 427.000 | 435.766 | 19.11.2026 | 135.407 (30) | ×3,2 | **TREFFER** | [Link](https://www.youtube.com/watch?v=dvcxM2aHKGY) |
| Die meisten verstehen nicht, was 2027 passiert. | Manuel Haase | 96.300 | 353.915 | 08.12.2026 | 12.734 (30) | ×28 | **TREFFER** | [Link](https://www.youtube.com/watch?v=-sZbJD0RcxM) |
| Die Superintelligenz ist fast da. Was 2027 passiert | Notaus | 251 | 75.740 | 07.12.2026 | 453 (6) | ×167 | **TREFFER** | [Link](https://www.youtube.com/watch?v=9Eaw5H6rWys) |
| 7 KI-Vorhersagen für 2027, die bereits eintreffen | Grenzfall KI | 245 | 64.095 | 09.12.2026 | 655 (3) | ×98 | **TREFFER** | [Link](https://www.youtube.com/watch?v=jUmS2WKE1h0) |
| Warum KI-Forscher Angst vor 2027 haben | Deniz Inan | 4.790 | 7.730 | 12.12.2026 | 2.152 (30) | ×3,6 | **TREFFER** | [Link](https://www.youtube.com/watch?v=1s88HZpaPm0) |

### Tabelle E – Ältere Vergleichsvideos (letzte 12 Monate) und Saison-Vorbild Jahreswechsel 2025/26 (19)

| Titel | Kanal | Abos | Aufrufe | Datum | Median (n) | × | Treffer | Link |
|---|---|---:|---:|---|---:|---:|---|---|
| How AI Wipes Out Humanity: 2027 to 2041 | Orange Scarf | 26.100 | 1.745.965 | 20.10.2026 | 314.139 (4) | ×5,6 | **TREFFER** | [Link](https://www.youtube.com/watch?v=Xa69RBUJYxU) |
| “2027 Is Going To Be A Crazy Year” – Why Ex-Antrhopic Insider Tells All | Valuetainment | 7.160.000 | 1.150.490 | 06.10.2026 | 88.187 (30) | ×13 |  | [Link](https://www.youtube.com/watch?v=bUQC90D46ME) |
| AI Expert WARNS: "You're Not Ready For 2027" | The Diary Of A CEO Clips | 3.080.000 | 7.057.728 | 29.09.2026 | 424.874 (30) | ×17 |  | [Link](https://www.youtube.com/watch?v=m94OMx1eBy0) |
| Tech Insider WARNS: "You Are Not Prepared For 2027" | The Diary Of A CEO Clips | 3.080.000 | 2.813.609 | 28.08.2026 | 424.874 (30) | ×6,6 |  | [Link](https://www.youtube.com/watch?v=ldsnckv9m0c) |
| The Man Who Calls BS On AI: They’re LYING About AI, 2027 Is When It All Breaks! / Ed Zitron | The Diary Of A CEO | 22.500.000 | 10.821.380 | 27.08.2026 | 6.310.029 (30) | ×1,7 |  | [Link](https://www.youtube.com/watch?v=Lf5oqGOCRCM) |
| 4 wild AI predictions from a $39B tech founder | My First Million | 982.000 | 285.130 | 14.08.2026 | 82.471 (30) | ×3,5 |  | [Link](https://www.youtube.com/watch?v=3JNYPOS2o5Q) |
| AI Whistleblower WARNS: "You Have No Idea What's Coming In 2027" | AI Upload | 127.000 | 725.172 | 29.06.2026 | 73.415 (30) | ×9,9 | **TREFFER** | [Link](https://www.youtube.com/watch?v=CCX17EmjSLI) |
| A.I. Futurist: What Your Life Looks Like In 2028 | Mighty Pursuit | 160.000 | 238.491 | 26.05.2026 | 23.682 (30) | ×10 | **TREFFER** | [Link](https://www.youtube.com/watch?v=tBiO8A4tj9I) |
| AI Whistleblower WARNS: "You Have No Idea What's Coming In 2026" | AI Upload | 127.000 | 593.182 | 04.04.2026 | 73.415 (30) | ×8,1 | **TREFFER** | [Link](https://www.youtube.com/watch?v=SNyi4eNyPCc) |
| Ex-Google Exec: How to Position Yourself Now Before the Next AI Phase (2026–2027) / Mo Gawdat | Silicon Valley Girl | 1.630.000 | 1.622.713 | 31.03.2026 | 118.396 (30) | ×14 |  | [Link](https://www.youtube.com/watch?v=E0Q96IKXx6Q) |
| Top 15 New Discoveries MADE By AI (2026) | AI Uncovered | 245.000 | 342.522 | 04.02.2026 | 11.074 (30) | ×31 | **TREFFER** | [Link](https://www.youtube.com/watch?v=SCLHfhu5ZmM) |
| State of AI in 2026: LLMs, Coding, Scaling Laws, China, Agents, GPUs, AGI / Lex Fridman Podcast #490 | Lex Fridman | 5.080.000 | 956.694 | 31.01.2026 | 1.261.997 (30) | ×0,8 |  | [Link](https://www.youtube.com/watch?v=EV7WhVT270Q) |
| AI in 2026 is going to be wild | Wes Roth | 339.000 | 28.645 | 25.01.2026 | 165.437 (30) | ×0,2 |  | [Link](https://www.youtube.com/watch?v=-0i2ERMGoq4) |
| The unhinged world of tech in 2026... | Fireship | 4.360.000 | 1.523.924 | 14.01.2026 | 1.926.921 (30) | ×0,8 |  | [Link](https://www.youtube.com/watch?v=EKOU3JWDNLI) |
| Top 6 AI Trends That Will Define 2026 (backed by data) | Jeff Su | 1.980.000 | 439.123 | 06.01.2026 | 295.174 (30) | ×1,5 |  | [Link](https://www.youtube.com/watch?v=B23W1gRT9eY) |
| Kara Swisher & Scott Galloway’s 2026 Predictions on AI, Stocks, Trump, and… Lesbians? / Pivot | Pivot with Kara Swisher and Scott Galloway | 276.000 | 307.160 | 30.12.2025 | 247.328 (26) | ×1,2 | **TREFFER** | [Link](https://www.youtube.com/watch?v=98aQh7e6qh0) |
| AI Trends 2026: Quantum, Agentic AI & Smarter Automation | IBM Technology | 1.870.000 | 435.239 | 22.12.2025 | 32.100 (30) | ×14 |  | [Link](https://www.youtube.com/watch?v=zt0JA5rxdfM) |
| Ex-Google Insider WARNS: "You Are Not Prepared For 2027" | The Diary Of A CEO Clips | 3.080.000 | 5.707.982 | 03.12.2025 | 424.874 (30) | ×13 |  | [Link](https://www.youtube.com/watch?v=x4ZY25OU4Ys) |
| Future of Work 2026: The Only Jobs That Will Survive the AI Era | Silicon Valley Girl | 1.630.000 | 415.613 | 28.11.2025 | 118.396 (30) | ×3,5 |  | [Link](https://www.youtube.com/watch?v=l6d_0PB0Pbg) |

### Tabelle F – Eigener Kanal (UCozIWUuVxpyDVkNUXaOqPFg): letzte Langvideos, Median der letzten 30 Langvideos (≥ 7 Tage alt) = **12.890**

| Titel | Aufrufe | Datum | × eigener Median | Link |
|---|---:|---|---:|---|
| GPT-6.3's Crazy New Abilities | 33.006 | 16.12.2026 (erst 1 Tag) | ×2,6 | [Link](https://www.youtube.com/watch?v=HmoY_KIf9uM) |
| AI Was Built on Your Work | 2.093 | 16.12.2026 (erst 1 Tag) | ×0,2 | [Link](https://www.youtube.com/watch?v=WsMMqtMZo2I) |
| The Road to the Good 2050, Year by Year | 7.122 | 15.12.2026 (erst 2 Tage) | ×0,6 | [Link](https://www.youtube.com/watch?v=XF3MtVmnO0I) |
| Anthropic: Superhuman AI by 2028 | 12.189 | 14.12.2026 (erst 3 Tage) | ×0,9 | [Link](https://www.youtube.com/watch?v=7a2DgAPSPnA) |
| Your Money in 2050 If We Get AI Right | 3.701 | 13.12.2026 (erst 4 Tage) | ×0,3 | [Link](https://www.youtube.com/watch?v=_ZClCHKgW2w) |
| The AI Job Apocalypse Has Quietly Begun | 33.523 | 12.12.2026 (erst 5 Tage) | ×2,6 | [Link](https://www.youtube.com/watch?v=W25LqiguFLI) |
| Why AI Is Creating a K-Shaped Society | 11.769 | 10.12.2026 | ×0,9 | [Link](https://www.youtube.com/watch?v=yizBwtL5Mqc) |
| America Is Turning Against AI | 3.190 | 09.12.2026 | ×0,2 | [Link](https://www.youtube.com/watch?v=jN7tKkCQ5xQ) |
| Why AI Billionaires Are Building Bunkers | 33.847 | 08.12.2026 | ×2,6 | [Link](https://www.youtube.com/watch?v=LE7adXfKGu4) |
| AGI: The Final Human Invention | 11.845 | 07.12.2026 | ×0,9 | [Link](https://www.youtube.com/watch?v=9nPYHmqpFk8) |
| Harari's Biggest Fear About AI Isn't Robots | 6.864 | 06.12.2026 | ×0,5 | [Link](https://www.youtube.com/watch?v=pnOeoY6hag4) |
| The First Generation That Won't Die | 47.927 | 05.12.2026 | ×3,7 | [Link](https://www.youtube.com/watch?v=oQ2cZnK_H1c) |
| Our Minds Aren't Ready for Superintelligence | 19.664 | 04.12.2026 | ×1,5 | [Link](https://www.youtube.com/watch?v=CUleHDTSFMU) |
| The NSA and 8 Tech Giants Just Sounded the Alarm | 2.879 | 04.12.2026 | ×0,2 | [Link](https://www.youtube.com/watch?v=cBrGHzQEdNw) |
| Your Life in 2050 If We Get AI Wrong | 54.368 | 03.12.2026 | ×4,2 | [Link](https://www.youtube.com/watch?v=eUlKizERl6k) |
| What Your Kid Should Learn Instead | 21.312 | 02.12.2026 | ×1,7 | [Link](https://www.youtube.com/watch?v=gC7H84CzyNE) |
| MIT's 12 Possible Endings for AI | 73.302 | 01.12.2026 | ×5,7 | [Link](https://www.youtube.com/watch?v=9oR0hyWowPo) |
| Your Life in 2050 If We Get AI Right | 446.789 | 30.11.2026 | ×34,7 | [Link](https://www.youtube.com/watch?v=ALS2aYCl5uQ) |
| What Did Ilya See? | 8.623 | 29.11.2026 | ×0,7 | [Link](https://www.youtube.com/watch?v=a340xi3h04o) |
| The AI Race Will Be Decided by 2027 | 8.412 | 28.11.2026 | ×0,7 | [Link](https://www.youtube.com/watch?v=cFUJC__Wyqs) |
| The Pope Says AI Won't Save You | 3.543 | 27.11.2026 | ×0,3 | [Link](https://www.youtube.com/watch?v=aFcLFCuo4WA) |
| Bill Gates Changed His Mind About AI and Jobs | 20.770 | 26.11.2026 | ×1,6 | [Link](https://www.youtube.com/watch?v=GIa1407KO7c) |
| Europe Can Win the AI Race | 8.784 | 25.11.2026 | ×0,7 | [Link](https://www.youtube.com/watch?v=wkFG5z3R_YM) |
| You Have 5 Years to Get Ready for AI | 13.936 | 24.11.2026 | ×1,1 | [Link](https://www.youtube.com/watch?v=C331gMzZwrw) |
| Meta's AI Chief Says Superintelligence Is Arriving | 30.021 | 23.11.2026 | ×2,3 | [Link](https://www.youtube.com/watch?v=_OUo4xvQyMQ) |
| Sam Altman Says Everything Will Get Cheap | 34.872 | 22.11.2026 | ×2,7 | [Link](https://www.youtube.com/watch?v=FgI_80-ny8k) |
| AI Can Now Call You in Your Mom's Voice | 1.051 | 21.11.2026 | ×0,1 | [Link](https://www.youtube.com/watch?v=3LGRxckPbyY) |
| AI Is Bringing Back the Mammoth | 2.712 | 20.11.2026 | ×0,2 | [Link](https://www.youtube.com/watch?v=X_ZFORcbVgA) |
| The AI You're Not Allowed to Use | 24.598 | 19.11.2026 | ×1,9 | [Link](https://www.youtube.com/watch?v=-VWTQPoo8Y8) |
| Superhuman AI Is Coming Next Year | 59.233 | 18.11.2026 | ×4,6 | [Link](https://www.youtube.com/watch?v=IO6-9l56jSg) |
| A Superintelligence Lab Goes Public | 5.624 | 17.11.2026 | ×0,4 | [Link](https://www.youtube.com/watch?v=6eC7pLUo4eM) |
| AI Just Gave Disease a 10-Year Deadline | 5.486 | 16.11.2026 | ×0,4 | [Link](https://www.youtube.com/watch?v=Tzttxz97Lxc) |
| Why Elon Says Saving Money Is Pointless | 33.931 | 15.11.2026 | ×2,6 | [Link](https://www.youtube.com/watch?v=KTnlD992PaA) |
| They're Using AI to Save the World | 8.835 | 14.11.2026 | ×0,7 | [Link](https://www.youtube.com/watch?v=rG4SWSRea7I) |
| AI Is Taking Jobs in This Order | 95.176 | 13.11.2026 | ×7,4 | [Link](https://www.youtube.com/watch?v=zbcbdu2TGjo) |
| AI Is Starting to Understand Animals | 10.325 | 12.11.2026 | ×0,8 | [Link](https://www.youtube.com/watch?v=xSXiEu--jzg) |
| A Day in 2037 With Superintelligence | 105.654 | 11.11.2026 | ×8,2 | [Link](https://www.youtube.com/watch?v=jkDBk8QFcyY) |
| The Singularity Was Predicted for This Friday | 126.499 | 10.11.2026 | ×9,8 | [Link](https://www.youtube.com/watch?v=05AvM4DjAlg) |
| The Rise of Biocomputers | 2.722 | 09.11.2026 | ×0,2 | [Link](https://www.youtube.com/watch?v=gTWNBnMhpdc) |
| The First Generation That Won't Grow Old | 157.007 | 08.11.2026 | ×12,2 | [Link](https://www.youtube.com/watch?v=V_AtD5Z8vCc) |

## Saison-Vorbild Jahreswechsel 2025/26 (aus Tabelle E, kurz gedeutet)

- **Mit Daten oder Experten unterlegte Jahresausblicke liefen gut.** IBM Technology „AI Trends 2026" kam auf 435.239 Aufrufe (×13,6). Jeff Su „Top 6 AI Trends That Will Define 2026 (backed by data)" kam auf 439.123 (×1,5, aber bei 2 Mio. Abos). AI Uncovered „Top 15 New Discoveries MADE By AI (2026)" kam auf 342.522 (×30,9, TREFFER).
- **Der Stimmungstitel ohne Inhalt fiel durch:** Wes Roth „AI in 2026 is going to be wild" mit ×0,2.
- **Warn-Titel mit Jahreszahl liefen das ganze Jahr:** AI Upload „You Have No Idea What's Coming In 2026/2027" erreichte 593.000 bzw. 725.000 Aufrufe (×8–10). Der Markt dafür ist inzwischen voll (s. Tabelle C).
- **Persönliche Zukunftsform:** Mighty Pursuit „A.I. Futurist: What Your Life Looks Like In 2028" kam auf 238.491 Aufrufe (×10,1, TREFFER). Das ist die Form, die auch bei uns am besten läuft.

## Was das für den Film heißt

1. **Titel:** „2027" in den Titel, dazu ein persönliches Versprechen („to you", „your") und Autorität („AI insiders", Institution statt Personenname). „Will be wild" ist durch nichts gestützt.
2. **Form:** Ein strukturierter Fahrplan (Lebensbereich für Lebensbereich oder Monat für Monat) statt „7 predictions". Listen gibt es zu viele.
3. **Ton:** Hoffnungsvoll und ehrlich mit benannten Skeptikern. Damit heben wir uns vom Warn-Markt ab (Median ×1,6).
4. **Timing:** Die großen Ausblicke sind schon draußen (Ende Nov. bis Mitte Dez.). Ein Termin zwischen 27.12. und 2.1. trifft die „neues Jahr"-Neugier, steht aber in Konkurrenz zu weiteren Jahresvideos. Früher ist besser als später.
