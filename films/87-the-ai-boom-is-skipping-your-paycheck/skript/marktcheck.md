# Marktcheck · #87 K-shaped economy (KI)

Stand: 28.11.2026. Aufrufzahlen abgerufen am 28.11.2026 gegen 22:15 UTC.
Quelle: YouTube Data API v3 über den Proxy, ohne key-Parameter. Verbrauch: rund 1.100 Einheiten, weniger als die erlaubten 3.000 (Details in Abschnitt 1).

## Kurzfazit

- **„K-shaped“ im Titel zieht kaum.**
  - Im Fenster ab 29.10.2026 hat kein englisches Video mit dem Begriff im Titel mehr als 68.618 Aufrufe (SoFi „The Important Part“, 0,42× Median). Das indische The Wire erreicht 91.807.
  - Im Median kommen die 11 Videos mit „K-shaped“ im Titel auf 3.346 Aufrufe und 0,92× ihres Kanal-Medians.
  - Die 29 Videos ohne den Begriff kommen auf 41.580 Aufrufe und 1,31×.
  - Einzige große Ausnahme ist CFR mit 536.838 Aufrufen (April 2026, 281×). Vermutlich steckt dahinter bezahlte Reichweite.
- **Was trägt:**
  - Geständnis und Diagnose: „I was wrong. The economy is broken.“ (704.772, 11,1× Short-Median)
  - Arbeit und KI: „The Last 5 Years of Labor“ (288.491, 5,1×)
  - Mittelschicht-Verlust: „Why Two Incomes Made the Middle Class POORER“ (594.958, 9,8×, April)
  - Paradox-Frage: „If Everyone Is Struggling... Why Are Stocks at Record Highs?“ (190.565, Juli)
  - Lösung: „How to actually solve the affordability crisis“ (244.099)
- **Die Nachfrage ist da.** In vier Wochen gab es 10 Videos mit mindestens 100.000 Aufrufen zum Auseinanderdriften der Wirtschaft. Kaum eines verbindet jedoch Vermögens-K, KI und konkrete Lösung. Das ist die Lücke für #87.
- **Highlights bei kleinen und mittleren Kanälen:**
  - David Shapiro (194 Tsd. Abos): drei Videos mit 95.000 bis 288.000 Aufrufen
  - Money & Macro (682 Tsd.): 244.099
  - Prof G Markets (151 Tsd.): 119.664
  - Austin Williams (170 Tsd.): 9,8× im April
- **Lehre für den Ton:** „Taking on the rich“ und „taxing the rich“ liegen unter dem Kanal-Median (0,45× bzw. 0,29×) und widersprechen ohnehin unserer Tonregel.

## 1 · Methode und Abweichungen

**Plan laut Auftrag:** 15–20 Abfragen über search.list mit `order=viewCount`, `publishedAfter=2026-10-29T00:00:00Z`, `relevanceLanguage=en` und `type=video`. Danach videos.list und channels.list.

**Was tatsächlich lief:**

- **Vier Suchen kamen durch:** „K-shaped economy“, „K-shaped economy AI“, „K shaped recovery 2026“ (nur 8 Treffer) und „AI rich get richer“ (vor allem Kurzdramen, kaum brauchbar).
- **Danach griff das Tageslimit.** Ab der fünften Suche kam HTTP 429 mit der Meldung „Quota exceeded for quota metric 'Search Queries' and limit 'Search Queries per day'“. Das ist ein eigenes Tageslimit des Projekts für Suchanfragen, nicht das Kontingent von 10.000 Einheiten.
- **Gescheitert sind sechs Begriffe:** „two economies“, „economy splitting“, „AI wealth gap“, „AI middle class“, „top 10% spending“ und „AI inequality“. Ein erneuter Versuch um 22:17 UTC scheiterte ebenfalls.
- **Ersatzweg:**
  - Ich habe die Uploads von 76 Kanälen über playlistItems durchsucht. Die Kanäle stammen aus den Bereichen Finanzen und Ökonomie, KI und Tech, Nachrichten und Medien sowie Podcasts. Beispiele: Graham Stephan, Minority Mindset, Money & Macro, Economics Explained, Humphrey Yang, Garys Economics, The Compound, Prof G Markets, David Shapiro, All-In, Diary of a CEO, Vox, WSJ, The Economist, CNBC, Bloomberg TV, Bloomberg Podcasts, PBS NewsHour, IMF, Brookings, Federal Reserve, Kitco, Codie Sanchez und Austin Williams.
  - Dazu kamen Kanäle aus den vier Suchen und aus der Websuche.
  - Die Titel habe ich nach Stichwörtern gefiltert: k-shaped, two economies, middle class, inequality, rich, wealth, top 1%, labor, affordability, economy broken, underclass, gap.
  - Für ältere Ausreißer habe ich bis zwölf Monate zurück nach K-Titeln gesucht.
- **Shorts:** Ein Video gilt als Short, wenn es höchstens 180 Sekunden dauert und im Hochformat läuft (`part=player`, embedHeight größer als embedWidth).
- **× Median:**
  - Rechnung: Aufrufe geteilt durch den Median der letzten 30 Langform-Uploads des Kanals.
  - Shorts rechne ich getrennt gegen den Median der letzten 30 Shorts, gekennzeichnet mit „(S)“.
  - Grundlage ist der heutige Stand. Frische Videos sind darum leicht unterbewertet. Bei Kanälen mit sehr vielen Uploads pro Tag ist der Faktor überzeichnet (Fußnote a).
- **Verbrauch, geschätzt aus der Zahl der Aufrufe:** 4 Suchen × 100 = 400 Einheiten, dazu etwa 700 Listenabrufe zu je 1 Einheit, zusammen rund 1.100. Ob die fehlgeschlagenen Suchen mitzählen, ist unklar.
- **vidIQ:** 0 Credits (Erneuerung am 19.12.2026), nicht genutzt.

**Grenzen:**

- Die Stichprobe ist nicht vollständig. Was keiner der 76 Kanäle hochgeladen hat und was die vier Suchen nicht fanden, fehlt.
- Große Medienkanäle (CNBC, Bloomberg TV, PBS, 60 Minutes) sind nur über ihre letzten Uploads erfasst.
- `relevanceLanguage=en` ist nur eine Präferenz. Es kamen auch koreanische, thailändische und chinesische Treffer, siehe Abschnitt 5.

## 2 · Tabelle Hauptfenster (veröffentlicht ab 29.10.2026)

Zeichen in der Tabelle:

- **[Short]** markiert Shorts. Ihr Faktor ist gegen den Shorts-Median gerechnet und mit (S) gekennzeichnet.
- **(H)** markiert ein HIGHLIGHT: Kanal unter 1 Mio. Abos und mindestens 100.000 Aufrufe oder mindestens 3× Median.
- **(R)** markiert Videos, die das Thema nur am Rand berühren.

Die Fußnoten a) bis e) stehen unter der Tabelle.

| Titel | Kanal | Abos | Aufrufe | Datum | × Median | Link |
|---|---|---|---|---|---|---|
| Chamath: I was wrong. The economy is broken. [Short] | All-In Podcast | 1,18 Mio. | 704.772 | 08.11.2026 | 11,09× (S) | https://www.youtube.com/watch?v=PD-FlgD_ILw |
| It Started: The BIGGEST Wealth Transfer Of Our Lifetime Has Just Begun! (R) | Graham Stephan | 5,18 Mio. | 577.803 | 10.11.2026 | 1,16× | https://www.youtube.com/watch?v=8J_36MGSdVI |
| The Last 5 Years of Labor (H) | David Shapiro | 194 Tsd. | 288.491 | 29.10.2026 | 5,08× | https://www.youtube.com/watch?v=W6b7MHwUBHk |
| The Last Time The Fed Did This, Regular People Got Rich (It's Happening Again) (R) | Minority Mindset | 2,55 Mio. | 280.463 | 12.11.2026 | 1,31× | https://www.youtube.com/watch?v=iwkEc0k3hRk |
| How to actually solve the affordability crisis (H) | Money & Macro | 682 Tsd. | 244.099 | 19.11.2026 | 0,98× | https://www.youtube.com/watch?v=WTF-5kgcHC4 |
| It's Never Been Easier To Be In The Top 1% (Do This NOW) | Codie Sanchez | 2,28 Mio. | 201.224 | 01.11.2026 | 1,01× b) | https://www.youtube.com/watch?v=1hk_VMEeoPQ |
| Why Fixing America's Economy Means Taking On The Rich (H) | Prof G Markets | 151 Tsd. | 119.664 | 13.11.2026 | 0,45× | https://www.youtube.com/watch?v=a18Qg81Rr-g |
| No. Capitalism 2.0 Is Coming. (H) | David Shapiro | 194 Tsd. | 113.271 | 04.11.2026 | 2,00× | https://www.youtube.com/watch?v=EagFtaET0vE |
| Why a "stable" labor market feels so bad / Best of Luck with Kyla Scanlon | Vox | 12,70 Mio. | 100.134 | 17.11.2026 | 1,02× | https://www.youtube.com/watch?v=rY9s0tMzfM8 |
| Are the rich taxed too much? [Short] (R) | The Economist | 4,26 Mio. | 97.771 | 23.11.2026 | 0,75× (S) | https://www.youtube.com/watch?v=EzlqA8u7Xdc |
| ELI5: Post-Labor Economics | David Shapiro | 194 Tsd. | 95.452 | 03.11.2026 | 1,68× | https://www.youtube.com/watch?v=a65DF3N0EoU |
| Do This Today To Get Rich (While Most People Fall Behind) | Minority Mindset | 2,55 Mio. | 94.928 | 03.11.2026 | 0,45× | https://www.youtube.com/watch?v=EgHIGajmM18 |
| India's Middle Class Tightens Its Belt / K-Shaped Diwali 2026 / Cracknomics Ep 116 | The Wire | 6,02 Mio. | 91.807 | 07.11.2026 | 8,89× a) | https://www.youtube.com/watch?v=PjCL4t-3vbc |
| The K-Shaped Economy: Why the Gap Is Widening and What Comes Next | The Important Part (SoFi) | 398 Tsd. | 68.618 | 18.11.2026 | 0,42× | https://www.youtube.com/watch?v=ouqouJ6o9M4 |
| Does taxing the rich actually work? (R) | The Economist | 4,26 Mio. | 62.678 | 23.11.2026 | 0,29× | https://www.youtube.com/watch?v=TBMxRk4ateI |
| You Feel Poorer Because You Are, Measured in Gold (R) | Kitco NEWS | 791 Tsd. | 49.582 | 31.10.2026 | 0,32× | https://www.youtube.com/watch?v=62aQ4Jz1jVA |
| The K Shaped Economy Is Splitting America. Get on the Top Line Before It's Too Late. | Bob Sharpe | 234 Tsd. | 49.435 | 05.11.2026 | 1,22× | https://www.youtube.com/watch?v=81trS0iWl34 |
| How the Ultrarich Left Everyone Behind [Short] | The Wall Street Journal | 6,74 Mio. | 41.580 | 18.11.2026 | 1,18× (S) | https://www.youtube.com/watch?v=0AU70GVaTHs |
| How The Income Gap Reshapes The Way We Shop And Live (Vietnam) | Vietnam Innovators Digest | 99,8 Tsd. | 35.163 | 17.11.2026 | 0,87× | https://www.youtube.com/watch?v=ph9mn-KACMs |
| Data centers were one of the biggest losers of the 2026 election [Short] | Vox | 12,70 Mio. | 25.855 | 05.11.2026 | 2,09× (S) | https://www.youtube.com/watch?v=_D7cWaUoERw |
| What Defines AI's Winners, With Brian Rosso (H) | Big Technology | 11,9 Tsd. | 20.925 | 19.11.2026 | 28,26× e) | https://www.youtube.com/watch?v=GWoMi5h2O5o |
| How did boomers get so rich? [Short] (R) | Vox | 12,70 Mio. | 17.153 | 30.10.2026 | 1,39× (S) | https://www.youtube.com/watch?v=MOu6_QiktKA |
| What Happens When the Middle Class Is GONE? | Austin Williams | 170 Tsd. | 14.457 | 28.11.2026 | 0,24× d) | https://www.youtube.com/watch?v=mF4Of99Qafg |
| Who's Really Getting Rich From the AI Revolution? [Short] | The Compound | 253 Tsd. | 13.214 | 25.11.2026 | 1,66× (S) | https://www.youtube.com/watch?v=6L8PcYTGTDM |
| The Permanent Underclass Starts Here (And It's Terrifying) (H) | Jack Nyange | 716 | 10.931 | 07.11.2026 | 30,75× a) | https://www.youtube.com/watch?v=My5IthD8kZg |
| Isabella Weber's Vision for an Affordability Agenda / Odd Lots (H) | Bloomberg Podcasts | 630 Tsd. | 6.503 | 27.11.2026 | 4,64× a) | https://www.youtube.com/watch?v=MM4RqTr2pPg |
| Palantir CEO warns the AI boom could make the rich 20x richer [Short] | POLITICO | 253 Tsd. | 4.625 | 12.11.2026 | 0,93× (S) | https://www.youtube.com/watch?v=CwWzUEOoGKo |
| K Shaped Economy [Short] | Jack Boudreau | 9,8 Tsd. | 4.515 | 04.11.2026 | 0,92× (S) | https://www.youtube.com/watch?v=kBaiM70GMNo |
| The K-Shaped Economy: Main Street Is Sinking While the Wealthy Sail Ahead [Short] (H) | Ken McElroy | 528 Tsd. | 3.633 | 06.11.2026 | 3,05× (S) | https://www.youtube.com/watch?v=Oi63hNQRAw4 |
| The K-Shaped Economy Explained: Why Everyone Feels Broke | Simran Kaur | 21,7 Tsd. | 3.346 | 02.11.2026 | 2,03× | https://www.youtube.com/watch?v=1OSdD0CIQao |
| We Haven't Seen an Economy Like This in 80 Years / Stanley Druckenmiller | Compound & Chaos | 143 | 3.344 | 27.11.2026 | 2,87× b) | https://www.youtube.com/watch?v=cjzkv24cPbQ |
| The Dark Side of AI: Why the Gap Between Rich & Poor is Exploding! [Short] | NeurixAi | 71 | 2.664 | 01.11.2026 | 2,09× (S) | https://www.youtube.com/watch?v=OrjCDZksayk |
| The K Shaped Economy [Short] | Azul | 428 Tsd. | 2.525 | 16.11.2026 | 1,06× (S) | https://www.youtube.com/watch?v=9crQHoSb_lk |
| How Do I Explain the K-Shaped Economy? | Optimist Economy | 10,7 Tsd. | 1.812 | 20.11.2026 | 0,89× | https://www.youtube.com/watch?v=sRWJAdA3suA |
| Which Line of the K-Shaped Economy Are You On? [Short] | Itsfinancialeducation | 28,4 Tsd. | 1.639 | 21.11.2026 | 0,77× (S) c) | https://www.youtube.com/watch?v=3Nm7JgDktwY |
| Who Is Actually Driving The Economy Right Now? [Short] | National Review | 129 Tsd. | 1.584 | 03.11.2026 | 1,16× (S) | https://www.youtube.com/watch?v=dN3kqsEHiIU |
| K-Shaped Economy: The Foundation Is Cracking. January Reset Ahead | Sarah Westall | 124 Tsd. | 1.412 | 26.11.2026 | 0,35× | https://www.youtube.com/watch?v=LGlA0gqZOBc |
| AI is going to make the rich richer and the poor poorer. [Short] | Chris Vanto | 66 | 1.263 | 19.11.2026 | 1,37× (S) | https://www.youtube.com/watch?v=6pb9d0lZGEc |
| There Are 2 Economies in America… Which One Are You Living In? [Short] (H) | Paycheck & Progress | 216 | 1.016 | 10.11.2026 | 3,08× (S) | https://www.youtube.com/watch?v=YQY8GaDSL4s |
| "We have this two speed K shaped ECONOMY..." (Ausschnitt mit Lyn Alden) | WORTH LIVING WELL | 2,2 Tsd. | 60 | 28.11.2026 | 0,63× a) | https://www.youtube.com/watch?v=wwl0QfJW-_s |

Fußnoten:

- **a)** Der Median beruht auf sehr jungen Uploads, weil das jüngste der 30 Vergleichsvideos erst nach dem 14.11.2026 erschien oder der Kanal mehrmals täglich hochlädt. Die Vergleichsvideos hatten kaum Zeit, Aufrufe zu sammeln, deshalb ist der Faktor überzeichnet. Betroffen: The Wire, Bloomberg Podcasts, Jack Nyange, WORTH LIVING WELL, Scripps (Tabelle 4).
- **b)** Im Crawl fanden sich nur 17 Langform-Uploads, der Median ist also weniger belastbar.
- **c)** Der Kanal lädt fast nur Shorts hoch.
- **d)** Das Video erschien heute und ist nur Stunden alt, also nicht vergleichbar.
- **e)** Der Faktor ist auffällig hoch. Bezahlte oder externe Reichweite ist wahrscheinlich, als Signal nicht verwerten.

## 3 · HIGHLIGHTS (kleine und mittlere Kanäle)

1. **David Shapiro, „The Last 5 Years of Labor“** (194 Tsd. Abos, 288.491 Aufrufe, 5,08×, 29.10.2026)
   - Der stärkste echte Ausreißer im Fenster.
   - Er rahmt den Wandel als Arbeitswandel durch KI. Die Rahmung „post-labor“ liegt näher an #18 als an #87.
   - Lehre: „Labor“ plus Zeitspanne als Titel funktioniert beim KI-Publikum.
2. **David Shapiro, „No. Capitalism 2.0 Is Coming.“** (113.271, 2,00×) und **„ELI5: Post-Labor Economics“** (95.452, 1,68×). Der Kanal hat ein Stammpublikum für Ökonomie-Zukunft. Ebenfalls Thema von #18.
3. **Money & Macro, „How to actually solve the affordability crisis“** (682 Tsd., 244.099, 0,98×). Ein Lösungstitel funktioniert auf Kanal-Niveau. Das stützt den Lösungsteil von #87.
4. **Prof G Markets, „Why Fixing America's Economy Means Taking On The Rich“** (151 Tsd., 119.664, 0,45×). Über 100.000 Aufrufe, aber weit unter Median. Der Rahmen „gegen die Reichen“ zündet nicht und passt nicht zu uns.
5. **Ken McElroy, K-Short** (528 Tsd., 3.633, 3,05× (S)). Der K-Begriff funktioniert bei einem Immobilien-Publikum im Short-Format relativ gut, absolut aber klein.
6. **Paycheck & Progress, „There Are 2 Economies in America…“** (216 Abos, 1.016, 3,08× (S)). Ein Mikrokanal, nur schwaches Signal für die Rahmung „zwei Wirtschaften“.
7. **Jack Nyange, „The Permanent Underclass Starts Here“** (716 Abos, 10.931, 30,75×, Fußnote a). Ein Durchbruch eines Mikrokanals mit dem Thema von #86, bitte an #86 weitergeben.
8. **Big Technology, „What Defines AI's Winners“** (11,9 Tsd., 20.925, 28,26×). Nicht werten (Fußnote e).
9. **Bloomberg Podcasts / Odd Lots, Isabella Weber** (630 Tsd., 6.503, 4,64×). Artefakt (Fußnote a).

Signale großer Kanäle (keine Highlights im Sinne der Regel, aber wichtig):

- **All-In, Chamath-Short:** 1,18 Mio. Abos, 704.772 Aufrufe, 11,09× (S). Das stärkste Einzelsignal im Fenster: ein Geständnis plus „economy is broken“.
- **The Wire, „K-Shaped Diwali“:** 91.807 Aufrufe. Der K-Begriff funktioniert in Indien. Der Faktor ist durch Fußnote a überzeichnet.
- **Vox, „Data centers were one of the biggest losers of the 2026 election“:** 2,09× (S). Strompreise und Rechenzentren interessieren ein breites Publikum, ein guter Baustein für Lösung 4.7.

## 4 · Ältere K-Ausreißer (bis 12 Monate)

Die fünf wichtigsten:

| Titel | Kanal | Abos | Aufrufe | Datum | × Median | Link |
|---|---|---|---|---|---|---|
| DEBATE: The Death Of The Middle Class! Only The Top 1% Will Survive! | The Diary Of A CEO | 22,20 Mio. | 1.882.559 | 08.06.2026 | 0,36× | https://www.youtube.com/watch?v=uLBsHXNEwAU |
| Has Inequality Ever Been Worse? | Economics Explained | 2,90 Mio. | 819.099 | 21.09.2026 | 1,24× | https://www.youtube.com/watch?v=G2b0JOgLpeg |
| Why Two Incomes Made the Middle Class POORER (H) | Austin Williams | 170 Tsd. | 594.958 | 10.04.2026 | 9,82× | https://www.youtube.com/watch?v=UA35gOqfK2M |
| K-Shaped Economies + Affordability Crisis + Trump vs. Mamdani Populism / The Spillover | Council on Foreign Relations | 362 Tsd. | 536.838 | 28.04.2026 | 280,99× e) | https://www.youtube.com/watch?v=FYujXyOLQ_Y |
| If Everyone Is Struggling... Why Are Stocks at Record Highs? | Humphrey Yang | 2,10 Mio. | 190.565 | 23.07.2026 | 0,69× | https://www.youtube.com/watch?v=fQUEYw8WcyA |

Weitere:

| Titel | Kanal | Abos | Aufrufe | Datum | × Median | Link |
|---|---|---|---|---|---|---|
| Why wealth inequality is making you exponentially poorer [Short] | Garys Economics | 1,67 Mio. | 158.460 | 17.07.2026 | 0,60× (S) | https://www.youtube.com/watch?v=V9CPPD7vuD4 |
| How The Middle Class Got So BROKE (H) | Austin Williams | 170 Tsd. | 150.987 | 05.12.2025 | 2,49× | https://www.youtube.com/watch?v=uGEzvSq8-IQ |
| Will A.I. Create a 'Permanent Underclass'? [Short] | The Ezra Klein Show | 611 Tsd. | 63.820 | 06.08.2026 | 1,15× (S) | https://www.youtube.com/watch?v=AzSThq_M6Ns |
| The K-Shaped Economy Is Testing Stocks Like Walmart and General Mills [Short] | The Wall Street Journal | 6,74 Mio. | 28.429 | 20.02.2026 | 0,81× (S) | https://www.youtube.com/watch?v=BD9JMOFWQIo |
| The Shocking Truth About K-Shaped Wealth Gaps and Market Risk | valuetrendcanada | 28,2 Tsd. | 15.453 | 26.11.2025 (knapp über 12 Monate) | 0,89× | https://www.youtube.com/watch?v=t9mXnB4Mn4E |
| The K-Shaped Economy Is Not as Bad as People Think [Short] | The Compound | 253 Tsd. | 3.797 | 26.07.2026 | 0,48× (S) | https://www.youtube.com/watch?v=3Rv4iK9w3Po |
| The K-Shaped Economy: What Happens If the Top Falls? | Scripps News | 694 Tsd. | 3.279 | 21.02.2026 | 1,24× a) | https://www.youtube.com/watch?v=5-pMpgRYsp8 |

Lesart:

- Die Riesenzahlen (DOAC, Economics Explained) kommen von Großkanälen auf oder unter ihrem Normalniveau.
- Echte Ausreißer nach Faktor sind Austin Williams mit zwei Mittelschicht-Titeln (9,82× und 2,49×) und, mit Vorbehalt, CFR.
- Humphrey Yang zeigt: Die K-Geschichte funktioniert auch ganz ohne das Wort „K“, als Paradox-Frage.

## 5 · International (Nebenbefund)

Die Suche „K-shaped economy“ brachte trotz `relevanceLanguage=en` mehrere asiatische Nachrichtenformate mit dem K-Begriff im Titel:

- KBS 경제한방, Korea, 22.11.2026, 15.454 Aufrufe: https://www.youtube.com/watch?v=oVp3GhjbsD0
- 강혜신의 오늘의 미국, Korea, 25.11.2026, 17.927 Aufrufe: https://www.youtube.com/watch?v=C5hm3iIasu8
- Suthichai Live, Thailand, 2.11.2026, 11.479 Aufrufe: https://www.youtube.com/watch?v=fuX5Ami96WM
- 財訊, Taiwan, 2.11.2026, 7.363 Aufrufe, mit Foxconn-Chef Young Liu: https://www.youtube.com/watch?v=JVMmdN8G0js

Der Begriff ist also global angekommen. Für ein englischsprachiges Publikum bleibt er trotzdem kein Klick-Magnet.

## 6 · Fazit Titelwörter

Kleine Stichprobe mit starken Kanal-Effekten, also als Tendenz lesen.

| Titelwort (alle Fenster) | n | Median Aufrufe | Median × | Spitze |
|---|---|---|---|---|
| „K-shaped“ / „K Shaped“ | 16 | 3.715 | 0,91× | 536.838 (CFR, vermutlich beworben) |
| „Middle Class“ | 5 | 150.987 | 2,49× | 1.882.559 (DOAC) |
| „labor“ / „economy is broken“ / „post-labor“ | 4 | 194.312 | 3,38× | 704.772 (Chamath) |
| „affordability“ | 3 | 244.099 | 4,64× (verzerrt durch CFR und Odd Lots) | 536.838 |
| „rich“ / „1%“ / „wealth“ | 17 | 62.678 | 1,01× | 1.882.559 |
| „gap“ / „inequality“ / „splitting“ / „2 economies“ | 8 | 42.299 | 1,05× | 819.099 |

**Was trägt:**

1. **Geständnis oder Systemdiagnose aus berufenem Mund:** „I was wrong. The economy is broken.“
2. **Paradox-Frage:** „If Everyone Is Struggling... Why Are Stocks at Record Highs?“, „Why a 'stable' labor market feels so bad“, „You Feel Poorer Because You Are“
3. **Verlust der Mittelschicht, mit Großbuchstaben als Betonung:** „POORER“, „BROKE“, „GONE?“, „Death Of The Middle Class“
4. **Arbeit und KI mit Zeitansage:** „The Last 5 Years of Labor“
5. **Lösung mit „actually“:** „How to actually solve the affordability crisis“

**Was nicht trägt:**

- „K-shaped“ als Hauptwort im Titel
- Steuer- und „gegen die Reichen“-Rahmung (Prof G 0,45×, Economist 0,29× bzw. 0,75× (S))
- Erklärformate („…Explained“, „How Do I Explain…“) bei kleinen Kanälen

**Empfehlung für #87** (Zuschauer 35–54, männlich, am TV; ungetestete Richtungen für die Titel-Werkstatt):

- Das „K“ ins Bild oder Thumbnail packen und im Video erklären, nicht in den Titel.
- Im Titel Paradox plus persönliche Betroffenheit plus Hoffnung, zum Beispiel:
  - „Record Stocks. Flat Paychecks. What's Really Happening to the Economy“
  - „The Economy Is Booming. Why Does It Feel Like a Recession?“ (in Anlehnung an das Geotab-Zitat)
  - „AI Is Splitting the Economy in Two. Here's How We Fix It“
- „Middle class“ ist der stärkste Einzelbegriff für ältere Zuschauer. Er sollte möglichst im Titel oder Untertitel auftauchen.
- Nicht verwenden: „Permanent Underclass“ (gehört zu #86) und „Post-Labor“ (gehört zu #18).
