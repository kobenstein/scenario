#!/usr/bin/env python3
"""Film 87 'Why AI Is Creating a K-Shaped Society' · shot list, REGELN §13 (one picture per sentence, explainer share 60-70 %+).
One row per sentence (clips and the end screen are rows too). Writes docs/shots.md with the numbers computed on the timing file and
data/rows.json (read by film.mjs and the stubs). Re-run after every timing change or row edit:  python3 tools/shots87.py [timing.json]
Timing (first that exists): argv · $TIMING · code/audio/timing.json (the audio agent, real VO) · <ROOT>audio/timing.json.
Types: S = SCENE (a place, a feeling) · M = MIX (graphic / type ON a scene object: the K of light, the pay stub on the table, the street)
· E = EXPL (pure explainer graphic on the night ground) · C = CLIP. Weights (§13.2): E 1 · M .5 · S 0 · C 0. Target 60-70 %+.
Row format: id | phrase (first words of the sentence; found sequentially after the previous row) | type | shows literally | new motif (y / n = beat)
| carrier → next (an element of THIS picture that turns into a form of the next, §13.5a) | flag (A = leitbild anchor: THE K OF LIGHT + you,
* = wow of the chunk, MR = mid-roll point: hard picture cut right after this row, SUB = subscribe call).
On-screen numbers: every number carries its source and "as of" (Stand) in the picture; values from skript/ampelseite.md (Zweitprüfung 8.12.).
OPEN = must be checked before upload (ampelseite "Offen vor dem Upload")."""
import json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__)); CODE = os.path.dirname(HERE)
ROOT = os.environ.get('F87ROOT', '/mnt/project-files/scenario/film-87-k-shaped/').rstrip('/') + '/'
def ok(f):
    try: return any('k-shaped' in w['w'].lower() for w in json.load(open(f))['words'])
    except Exception: return False
CANDS = [a for a in sys.argv[1:2]] + [os.environ.get('TIMING', ''), CODE + '/audio/timing.json', ROOT + 'audio/timing.json']
TF = next(f for f in CANDS if f and os.path.exists(f) and ok(f))
R = r"""
H.01|A.I. is creating|M|THE K OF LIGHT (anchor = thumbnail A): a night-blue plain to the horizon, a giant K of light lies on it in perspective: stem (pale gold) from the bottom left to the horizon, upper arm gold to the far right, lower arm cold blue towards the bottom right; you tiny in the yellow raincoat at the knick. Type on the words: A K-SHAPED SOCIETY (K-SHAPED gold)|y|the K stands up off the ground|A
H.02|Picture the letter|E|the K rises off the ground and stands upright, facing us: a clean letter K of light on the night ground|y|the fork point|
H.03|From a single point|E|the arms fold back into ONE glowing point on the stem, then split apart from it (one up, one down)|y|the two arms|
H.04|The upper arm climbs|E|the upper arm climbs and turns gold; small indigo silhouettes stand on it; label THE UPPER ARM · LIVE OFF WHAT THEY OWN|y|the upper arm|
H.05|Stocks, companies, machines|E|three icons land along the upper arm on their words: a stock card with a rising line · a company building · a machine (cyan disc)|y|the machine disc|
H.06|When A.I. wins|E|the machine disc pulses (A.I.), the upper arm surges higher; type WHEN A.I. WINS, THEY WIN|n (beat)|the upper arm|
H.07|The lower arm slides|E|the lower arm slides down, cold blue; small pay stubs along it; label THE LOWER ARM · LIVE ON A PAYCHECK|y|the lower arm|
H.08|Most likely, you|M|you (yellow raincoat) stand on the lower arm, small; the light finds you|y|you|
H.09|There have always been|E|beat: the K steps back; two separate parallel lines far apart, RICH above, POOR below, both rising the same way|y|the two lines|
H.10|A K is something else|E|the two lines grow out of ONE stem and fork, one up, one down: SAME ECONOMY · SAME TIME · TWO DIRECTIONS (word by word)|y|the K lies down again|
H.11|So why is A.I.|M|the K lies back on the ground (thumbnail view), you at the knick look along the arms; type WHY IS A.I. SPLITTING US? · CAN IT STILL BE STOPPED?|y|the glow at the fork opens (iris)|A
H.12|This past summer|E|tag THIS PAST SUMMER · Q3 2026: the economy as a line that climbs steeply; read-out GDP +4.3 % · ANNUALIZED · BEA, 2ND ESTIMATE, 25 NOV 2026|y|the read-out box opens into the next picture (portal)|
H.13|Then payday comes|S|THE PAY STUB: your kitchen table at night under one lamp, an envelope, the pay stub slides out (the film's recurring real object)|y|the stub|
H.14|You check the number|M|push in on NET PAY; the number gets a gold marker|n (beat)|the number|
H.15|A raise|M|beat: the number ticks up; a small gold + appears|n (beat)|the +|
H.16|A small one|M|beat: the + shrinks; +1.5 %|n (beat)|the 1.5 % becomes the PAY bar|
H.17|For the typical full-time|E|two bars grow out of the stub: PAY +1.5 % · PRICES +3.5 % (prices more than twice as fast); MEDIAN WEEKLY EARNINGS, FULL-TIME · CPI-U · Q3 2026 VS A YEAR EARLIER · BLS, 21 OCT 2026|y|the stub shrinks to the end of the lower arm (pull)|
H.18|But in recent months|E|the upright K again, the stub hangs at the end of the lower arm; the arm trembles; tag RECENT MONTHS|y|the lower arm|
H.19|It bent upward|E|the end of the lower arm bends upward and warms from blue towards gold|y|the bent arm|*
H.20|In March, the gap|E|the stem becomes the y-axis, the arms become two data lines: TAKE-HOME PAY GROWTH BY INCOME THIRD · MARCH: TOP THIRD 5.6 % · BOTTOM THIRD ~1 %; bracket WIDEST GAP · DATA SINCE 2015 · BANK OF AMERICA INSTITUTE|y|the two lines|
H.21|By November, it had flipped|E|the lines run on through JULY · OCT · NOV (dots = reported months) and cross: NOVEMBER: BOTTOM 4.8 % · TOP 3.4 %|y|the crossing|
H.22|Something bent the K|M|the chart folds back into the upright K with its bent lower arm; a ? glows under the bend|y|the ?|
H.23|Find out what|M|you step under the lower arm and look up; a ghost arm shows a second bend; type BEND IT AGAIN|y|the lower arm (c02 starts on this K)|
A.01|But to bend it|E|the same K: two threads of light pull the arms apart (one up, one down); type WHAT PULLS IT APART?|y|the lower thread|
A.02|Start with your raise|M|the lower thread runs into your pay stub: the line RAISE lights up|y|the RAISE line|
A.03|In one survey|E|100 dots = business leaders; 54 light up: 54 % · CUT OR WILL CUT PAY TO FUND A.I. · SURVEY OF 866 LEADERS · RESUMEBUILDER, MARCH 2026|y|the lit dots|
A.04|Where that happens|M|on the pay stub the RAISE line lifts off as a strip of gold|y|the gold strip|
A.05|It's spent on A.I.|M|the strip flies into a machine (cyan disc in a flat server cabinet); the machine turns out more boxes per tick of the same clock; SAME HOURS · MORE OUTPUT|y|the clock|*
A.06|Over the summer, American|E|bar OUTPUT grows tall: +3.7 % · Q3 2026, ANNUALIZED · BLS, PRELIM. 5 NOV 2026 (OPEN: set the BLS revision of 8 DEC before upload, ampelseite no. 8)|y|the output bar|
A.07|The hours people worked|E|beside it the bar HOURS hardly moves: +0.1 %; a clock icon|y|the two bars|
A.08|The official numbers|E|a dashed slice of the output bar with ? · A.I. SHARE: NOT MEASURED (BLS, BEA)|y|the ?|
A.09|But it is exactly|E|beat: the machine disc beside the bars: MORE OUTPUT · SAME HOURS|n (beat)|the disc|
A.10|And growth that needs|E|the mechanism: a stream of gold (growth) flows past your pay stub without touching it; the stub stays flat|y|the stream|*
A.11|At the New York Fed|E|name card RACHEL SCHUH · ECONOMIST · FEDERAL RESERVE BANK OF NEW YORK; the stream's end opens into the clip plate|y|the plate|
C1||C|CLIP C1 Rachel Schuh · ORIGINAL FOOTAGE (NEW YORK FED · "THE POST-COVID DECLINE IN THE LABOR SHARE" · 3 SEP 2026)|y|the plate folds back into the stream|
A.12|So where does it go|E|the gold stream runs on and forks; ? at the fork|y|the stream|
A.13|Into more machines|M|the stream feeds a chip, a server rack, then a data center that grows at the horizon; read-out INFORMATION-PROCESSING EQUIPMENT +42 % · Q3 2026, ANNUALIZED · BEA / EY, 25 NOV 2026|y|the data center|
A.14|And to whoever owns|M|the data center stands on the upper arm of the K; owners (indigo silhouettes) on top; label THE UPPER ARM|y|the upper arm|
A.15|But one chipmaker|E|a sealed contract glides in, name hidden: ONE CHIPMAKER · IN WRITING (teaser for D.02)|y|the seal|
A.16|Do those data centers|S|night desert, one data center with a few cars in the lot; ?|y|the data center|
A.17|Near Reno, Nevada|E|USA map → Nevada lights, pin RENO; a filing to the state: NEVADA GOED · VANTAGE NV11 · 2024|y|the pin|
A.18|Construction jobs|E|hard hats fill the ground; counter 4,242 · CONSTRUCTION JOBS SUPPORTED · STAND 2024|y|the crowd|
A.19|Permanent jobs|E|the crowd leaves; 73 stay: 73 PERMANENT · OVER 10 YEARS, INCL. INDIRECT · STAND 2024|y|the 73|*
A.20|The boom does send|S|your street at night (ONE continuous ground, §13.11), a power line leads from the distant data center to your house; an envelope drops into your mailbox: THE BILL|y|the power line|
A.21|On America's largest|E|map: the PJM grid region glows (13 STATES + DC · AMERICA'S LARGEST GRID); power plants on STANDBY, the bill line CAPACITY|y|the bill line|
A.22|The grid's independent|E|the capacity cost as a block $63.6 BN · data centers 46 % ($29.4 BN) · LAST FOUR AUCTIONS · MONITORING ANALYTICS (PJM MARKET MONITOR) VIA UTILITY DIVE, JULY 2026|y|the block|
A.23|But state after state|E|a rule document stamps onto the bill; tally 27 STATES WITH LARGE-LOAD TARIFFS · EEI, NOV 2026 (no invented state map: a tally, not coloured states)|y|the document|
A.24|And the people just|S|a young person (indigo, backpack) at the far end of the lower arm, in front of a door|y|the door|
A.25|Your kids, your grandkids|S|beat: two more young silhouettes join; you stand behind them|n (beat)|the door|
A.26|Mary Daly runs|E|name card MARY C. DALY · PRESIDENT, FEDERAL RESERVE BANK OF SAN FRANCISCO|y|the name card|
A.27|Here is what she sees|E|a company building, its lit window opens into the clip plate|y|the plate|
C3||C|CLIP C3 Mary C. Daly · ORIGINAL FOOTAGE (SIEPR · STANFORD · 12 NOV 2026)|y|the plate folds back into the window|
A.28|No villain in that|M|the company door: a plain ON HOLD sign, no villain (no crimson, nobody evil)|y|the door|
A.29|But the cost of waiting|M|the young person waits outside the closed door; a calendar flips; the waiting line grows|y|the line|
A.30|Starting out was already|E|10 graduates (caps); 4 step into a box: MORE THAN 4 IN 10 (42 %) WORK IN JOBS THAT DON'T NEED A DEGREE · NEW YORK FED, Q2 2026|y|the box|
A.31|Still, there is more|E|a second door appears beside the first, warm light|y|the second door|
A.32|One pays from day one|E|on the second door a pay stub: DAY 1 (pays off in E.03)|n (beat)|the stub|
A.33|So that is the pull|E|THE K: four threads pull the lower arm down, each lands on its words with an icon: A RAISE SPENT ON MACHINES · GROWTH WITHOUT NEW HOURS · A BILL THAT GROWS · A FIRST JOB THAT WAITS|y|the lower arm|*
A.34|Not on a chart|E|beat: the chart frame falls away|n (beat)|the arms|
A.35|In your life|M|the K lies down: the lower arm becomes your street (dim windows), the upper arm runs to the bright hill of data centers|y|the street|
A.36|That is what makes|M|pull back: the whole society on the K, houses lit gold along the upper arm, dim along the lower; type A K-SHAPED SOCIETY|y|the K|A
A.37|Is that society here|M|you at the knick; ?|y|you|
A.38|Not yet|M|beat: the lower arm flickers; NOT YET|n (beat)|the lower arm|
A.39|In twenty twenty-six|E|stamp 2026; the lower arm bends upward (as in H.19)|y|the bend|
A.40|What could have done|E|a ? glows at the bend|n (beat)|HARD CUT (mid-roll) on the ?|MR
B.01|March|E|hard cut: a calendar leaf MARCH 2026 where the ? was|y|the leaf|
B.02|One of America's biggest|E|a bank building; paychecks land in its accounts as small lights; BANK OF AMERICA INSTITUTE · ANONYMIZED DEPOSITS|y|the lights|
B.03|At the top, take-home|E|two bars: TOP THIRD +5.6 % · BOTTOM THIRD ~+1 % (more than five times); BANK OF AMERICA INSTITUTE · MARCH 2026|y|the bars|
B.04|A second team|E|spending: top vs middle vs bottom form the same K (SPENDING GROWTH SINCE 2023) · NEW YORK FED, LIBERTY STREET, 1 MAY 2026; the K opens into the clip plate|y|the plate|
C2||C|CLIP C2 Raji Chakrabarti · ORIGINAL FOOTAGE (NEW YORK FED · "A K-SHAPED PATTERN IN CONSUMER SPENDING" · STAND SPRING 2026)|y|the plate folds back into the chart|
B.05|Then summer comes|E|the BofA lines (from H.21): in JULY the bottom line crosses the top: BOTTOM 5.2 % · TOP 4.2 % · BANK OF AMERICA INSTITUTE, 5 AUG 2026|y|the crossing|
B.06|October: spending|E|spending bars: LOWER INCOMES +5.9 % · ALL HOUSEHOLDS +5.8 % · OCTOBER · BANK OF AMERICA CONSUMER CHECKPOINT, 12 NOV 2026|y|the bars|
B.07|A second big bank|E|document plate PNC · NOV 2026: "K-shaped pattern has reversed in 2026" (marked gold as spoken)|y|the marked line|
B.08|So what was pushing|E|the K with the bent lower arm; two empty slots under the bend, ?|y|the slots|
B.09|Part of it is dull|E|first slot fills: a tax form, TAXES|y|the tax form|
B.10|Under a recent law|M|the pay stub: TAX WITHHELD shrinks, take-home grows; NEW WITHHOLDING TABLES 2026 · LAW OF 4 JULY 2025|y|the take-home line|
B.11|That lifts take-home|E|take-home pay steps up ONCE (a single step)|y|the step|
B.12|After about a year|E|growth rate: a spike that fades after 12 months, the level stays; + ABOUT 1 YEAR|y|the fade|
B.13|And part of it is people|E|second slot fills: people|y|the people|
B.14|At the bottom, workers|E|the row of workers thins out, HELP WANTED signs multiply; "some genuine tightening at the bottom end" · BOFA, AUG 2026|y|the gaps|
B.15|And people who switch|E|a figure walks from one door to another: SWITCHERS +4.7 % · STAYERS +3.4 % · ATLANTA FED WAGE GROWTH TRACKER, SEPT 2026|y|the switcher|
B.16|Now notice what is not|E|the list TAXES · SCARCE WORKERS · SWITCHERS; the slot A.I. PROFITS stays empty (the machine disc remains up on the upper arm)|y|the empty slot|
B.17|So the K bent where|E|the K, the bend at the bottom glows|y|the bend|
B.18|And spending followed|E|a spending line follows the bend|n (beat)|the line|
B.19|The K follows the paycheck|M|the pay stub at the end of the lower arm lifts, the arm follows it; type THE K FOLLOWS THE PAYCHECK|y|the K lies down (anchor)|A *
S.01|This channel exists for one|M|the K on the ground: light runs from the upper arm into the lower one; quiet mark THE GOOD TAKEOFF|y|the K|SUB
S.02|Want that too|M|beat|n (beat)|the K|
S.03|Then subscribe|M|beat: SUBSCRIBE lights once (no QR)|n (beat)|the K stands up|
C.01|Is the K gone|E|the upright K with its bent arm; ?|y|the upper arm|
C.02|No|E|beat: the upper arm is still far above|n (beat)|the arms|
C.03|Measured another way|E|hourly wages: TOP QUARTER 3.8 % · BOTTOM QUARTER 3.4 % · 12-MONTH AVG., SEPT 2026 · ATLANTA FED WAGE GROWTH TRACKER|y|the bars|
C.04|In November, in the middle|E|jobs: one bar below zero −6,000 · NOVEMBER 2026, PRELIMINARY · BLS, 4 DEC 2026 (the one LOSS accent)|y|the bar|
C.05|And a bend made|E|the thinned row of workers (B.14) fills up again; the bend relaxes (ghost)|y|the row|
C.06|In what people own|E|wealth: TOP 1 % HOLD 32.5 % OF ALL WEALTH · RECORD · FED DISTRIBUTIONAL ACCOUNTS, Q2 2026|y|the tower|
C.07|And the New York Fed team|E|a scale: WEALTH + PRICES heavy, PAY light · NEW YORK FED, LIBERTY STREET, MAY 2026|y|the scale|
C.08|Call it a first bend|E|the bend with a label FIRST BEND · NOT A REPAIR|y|the bend|
C.09|But it shows where|M|the K on the ground: the bend glows like a hinge; WHERE THE K GIVES|y|the hinge|*
C.10|The upper arm rides|M|the upper arm: stocks, companies, machines ride on it|y|the upper arm|
C.11|The lower arm lives|M|the lower arm: pay stubs along it, you|y|the lower arm|
C.12|So can the A.I. boom|E|the gold of the upper arm pours towards one pay stub; ?|n (beat)|HARD CUT (mid-roll) on the ?|MR
D.01|In South Korea|E|hard cut: map of SOUTH KOREA|y|the map|
D.02|This is the chipmaker|E|the sealed contract of A.15 returns, the seal breaks: SK HYNIX (type, no logo); a chip fab|y|the contract|
D.03|Ten percent of the company's|E|the operating profit as a block, a 10 % slice slides to the workers: 10 % OF OPERATING PROFIT · CONTRACT SEPT 2025, RENEWED 16 SEPT 2026|y|the slice|
D.04|No cap|E|beat: a ceiling line above the slice dissolves: NO CAP|n (beat)|the line|
D.05|Locked in for a decade|E|beat: a ten-year band with 10 ticks seals: 10 YEARS|n (beat)|the band becomes the payroll|
D.06|Put yourself on that payroll|M|a payroll list; your line YOU in gold|y|your line|
D.07|Payday|M|beat: your pay stub slides out|n (beat)|the stub|
D.08|The pay stub you know|E|pay stub lines GROSS PAY, TAXES marked as spoken|y|the lines|
D.09|And one more line|E|a new line writes itself in: PROFIT BONUS (gold)|y|the bonus line|
D.10|A rough calculation|E|the calculation: 10 % × Q3 OPERATING PROFIT ₩83.33 TRN ÷ 34,549 EMPLOYEES ≈ ₩241 M = MORE THAN $150,000 · BEFORE TAXES · ROUGH ESTIMATE, Q3 2026|y|the sum|*
D.11|At Samsung, chip workers|E|a vote: 73.7 % YES · SAMSUNG CHIP WORKERS, 27 MAY 2026|y|the vote|
D.12|That is not charity|E|the bow on a gift box falls away: NOT CHARITY|y|the box|
D.13|It is pay, written|M|the contract clause writes itself; the K: when the upper arm rises, a thread lifts the lower arm with it|y|the thread|
D.14|The limit: those companies|E|the boom as a bright centre with the chipmakers in it (SK HYNIX · SAMSUNG); rings outward|y|the rings|
D.15|Yours probably doesn't|E|your company, a small office far out in the dim ring|y|your office|
D.16|But remember the companies|E|the 54 % dot grid of A.03 returns small|y|the grid|
D.17|Same technology|E|split picture: the same cyan disc in both halves|n (beat)|the disc|
D.18|Opposite direction|E|left half: gold flows from the disc to pay; right half: from pay into the disc|y|the halves|
E.01|But a contract only helps|E|the contract; outside its edge young people stand without it|y|the edge|
E.02|What about those trying|S|the young person at the closed door (A.29)|y|the door|
E.03|Here is the way in|S|the second door (A.31) opens: a workshop in warm light, pay stub DAY 1|y|the workshop|
E.04|In Germany, young people|M|map of GERMANY; inside the workshop an apprentice at the bench with a master; PAID APPRENTICESHIP · PAY FROM DAY ONE|y|the bench|
E.05|Youth unemployment there|E|bars GERMANY 7.6 % · EU 15.9 % · YOUTH UNEMPLOYMENT, OCT 2026 · EUROSTAT, 2 DEC 2026|y|the bars|
E.06|America has a job-training|E|USA map, pin; YEAR UP (NOW YEAR UP UNITED)|y|the pin|
E.07|Years later, its participants|E|two earnings lines over 7 years, the gap: +$8,251 A YEAR IN YEAR 7 · OPRE / ABT, 2022 · STAND 2022|y|the gap|
E.08|So for your kids|E|three doors APPRENTICESHIP · TRADE · YEAR UP beside the college door, all lit equally: FIRST-CLASS WAYS IN|y|the doors|
E.09|It protects them|E|a degree with a price tag and a dark empty office behind it|y|the dark office|
E.10|And if the job you|S|your workplace at night: the light in your window goes out|y|the window|
E.11|The danger is what follows|S|beat: you walk out through the gate|n (beat)|the gate|
E.12|The next job pays less|E|a new offer with lower pay; months flip; you wait|y|the months|
E.13|Wage insurance is built|E|a policy document WAGE INSURANCE|y|the policy|
E.14|Take the lower-paid job|E|bars OLD PAY vs NEW PAY, the gap; half of the gap fills gold up to a CAP line; a 2-YEAR band · RTAA: 50 % OF THE GAP · CAP $10,000 · UP TO 2 YEARS|y|the bars|*
E.15|It helps keep one layoff|E|earnings after a layoff: without insurance the line stays low (dashed), with it it climbs back sooner|y|the line|
E.16|Economist Ben Hyman|E|name card BEN HYMAN · ECONOMIST · STUDY NBER W32464 (2024)|y|the card|
E.17|Here he is, at a Stanford|E|a forum stage card SIEPR ECONOMIC POLICY FORUM · STANFORD · 12 NOV 2026, opens into the clip plate|y|the plate|
C5||C|CLIP C5 Ben Hyman (OPEN: speaker may be Ioana Marinescu, ampelseite no. 51) · ORIGINAL FOOTAGE (SIEPR · STANFORD · 12 NOV 2026)|y|the plate folds back into the stage|
E.18|In his study, people|E|two result cards tick: BACK TO WORK FASTER · PAID FOR ITSELF · NBER W32464|y|the cards|
E.19|America ran it for some|E|timeline RTAA (WORKERS 50+) … 1 JULY 2022: NO NEW CASES, the door closes|y|the door|
E.20|A contract|E|three cards line up on the lower arm: CONTRACT|y|card 1|
E.21|A first job|E|beat: FIRST JOB|n (beat)|card 2|
E.22|An insurance policy|E|beat: INSURANCE|n (beat)|card 3|
E.23|All three pay only|E|each card hangs on a thin thread from a pay stub; tag ALL THREE NEED A JOB|y|the threads|
E.24|They can slow the K|E|the lower arm keeps sliding, the cards brake it a little: SLOWER, NOT STOPPED (the slide continues)|y|the arm|
E.25|So what would stop it|M|you under the lower arm look up; ? (gold)|y|HARD CUT (mid-roll) on the ? → the round machine disc|MR
F.01|Remember what A.I. promises|E|the machine (cyan disc) in the same place and size as the ?; boxes pour out: GROWTH · NO EXTRA HOURS|y|the disc|
F.02|It can skip the paycheck|E|the gold stream flows past your pay stub without touching it (A.10 motif)|y|the stream|
F.03|It goes first to the owners|E|the stream climbs the upper arm to the owners (gold silhouettes)|y|the upper arm|
F.04|The top ten percent|E|ownership bars: STOCKS & FUNDS OUTSIDE RETIREMENT ACCOUNTS · TOP 10 %: 88 % (counter) · FED DISTRIBUTIONAL FINANCIAL ACCOUNTS, Q2 2026|y|the bars|*
F.05|The bottom half|E|beat: BOTTOM 50 %: 0.6 % (a hairline sliver, rose accent)|n (beat)|the sliver|
F.06|So if A.I. does more|E|the K again; the machine does more work on the upper arm; tag ONE THING STOPS THE K|y|the K|
F.07|everyone has to be an owner|E|the owners' gold spreads: tiny figures along BOTH arms each get a gold share token: EVERYONE AN OWNER|y|the tokens|
F.08|With a share that pays|E|one share token turns into a small cheque: PAYS · JOB OR NOT|n (beat)|the token|
F.09|A share like that already|E|the token becomes a pin on a map ALASKA (outline, snow-white)|y|the map|
F.10|Put yourself in Alaska|S|a snowy street in Alaska at dusk, houses with mailboxes; you in the yellow raincoat at your door; tag OCTOBER|y|your mailbox|
F.11|A payment arrives|M|an envelope in your mailbox; counter 45TH YEAR IN A ROW; $1,200 (counter) · ALASKA DEPT. OF REVENUE, SEP 2026|y|the envelope|*
F.12|Not for a job|M|every house on the street gets the SAME envelope at once: NOT FOR A JOB · FOR LIVING THERE|y|the envelopes|
F.13|It is a dividend|E|diagram: OIL MONEY → FUND (a vault) → SHARES → DIVIDEND → every resident (equal dots)|y|the vault|
F.14|Before the big money|E|1976 · VOTE: YES 75,588 · NO 38,518 (≈ 2 : 1) bars; the vault door locks: FOR GOOD (AT LEAST 25 % OF OIL ROYALTIES) · ALASKA CONSTITUTION ART. IX §15|y|the vault|
F.15|Norway built one too|E|map NORWAY; the vault becomes a globe of thousands of tiny company dots (≈ 7,100 COMPANIES · ≈ 1.5 % EACH) · NBIM|y|the dots|
F.16|worth about four hundred|E|counter $406,000 PER NORWEGIAN · NBIM Q3 2026 · SSB|y|the counter|*
F.17|It sends no checks|E|a crossed-out cheque; the national budget as a circle, a quarter fills gold: ≈ 1/4 OF THE BUDGET · NORWEGIAN MINISTRY OF FINANCE|y|the quarter|
F.18|But that is oil|E|an oil derrick (Alaska/Norway) beside the machine disc; ? between them|y|the derrick|
F.19|It can|E|beat: the derrick morphs into the machine disc; tag IT CAN|n (beat)|the disc|
F.20|First: whenever public money|E|STEP 1 card: PUBLIC MONEY IN → SHARES BACK; a coin flows into an A.I. building, a share card flows back|y|step 1|
F.21|That has begun|E|INTEL: $8.9 BN CHIP GRANTS → 433 M SHARES (≈ 10 %) · AUG 2025|y|the shares|
F.22|Within a year|E|counter $8.9 BN → ≈ $36 BN · BLOOMBERG, APR 2026 (wow)|y|the counter|*
F.23|Second: those shares go|E|STEP 2 card: ONE FUND · EVERY CITIZEN THE SAME SHARE (dot grid of equal slices)|y|step 2|
F.24|Third: the payout is locked|E|STEP 3 card: THE PAYOUT LOCKED IN LAW|y|step 3|
F.25|One veto once cut|E|Alaska's dividend bar ≈ $2,000 cut in half by a red VETO stamp → ≈ $1,000 · 2016|y|the stamp|
F.26|Those two steps are still|E|the three step cards: 1 lit (BEGUN), 2 and 3 dashed outlines: STILL MISSING|y|the cards|
F.27|Who pays|E|? over two sides: the A.I. companies (buildings) and the public (houses)|y|the ?|
F.28|The companies, in shares|E|a share card goes from a company to the public fund: IN SHARES, NOT CASH|y|the share|
F.29|The public already pays|E|from the houses to the data centers: your power bill + TAX BREAKS FOR DATA CENTERS · ≈ 3 DOZEN STATES · GOOD JOBS FIRST|y|the bill|
F.30|Any investor would get|E|split: an investor puts money in → gets a SHARE; the public puts money in → gets a BILL|y|share vs bill|*
F.31|Far-fetched|E|beat: the word FAR-FETCHED? on the night ground|n (beat)|the word|
F.32|In one week last June|E|a calendar week JUNE 2026; three plain name cards slide in on their words: THE U.S. PRESIDENT · A SENATOR · THE HEAD OF OPENAI (no faces) · AP, 6 JUN 2026|y|the cards|
F.33|They disagree on how|E|the three cards tilt apart; tag TALK IS NOT A DECISION; the cards fade, the K of light lies on the ground again|y|the K|
G.01|So what is the catch|M|ANCHOR: the K of light on the ground, you at the knick; tag THE CATCH?|y|the K|A
G.02|Will people stop working|E|question card WILL PEOPLE STOP WORKING?; Alaska: employment line flat: NO DROP · JONES & MARINESCU 2022|y|the line|
G.03|In a trial with far|E|OPENRESEARCH TRIAL · $1,000 A MONTH · 3 YEARS: work hours −1 to 2 PER WEEK (a small step down) · NBER W32719|y|the step|
G.04|Will the government run|E|question card; Intel: NO BOARD SEAT; Norway: MAX 10 % OF VOTES (a capped bar)|y|the cap|
G.05|And yes, stakes can fall|E|a share line dips (honest risk): STAKES CAN FALL|n (beat)|the line|
G.06|Will it be enough|E|question card WILL IT BE ENOUGH TO LIVE ON? → NO; a floor plank under the lower arm: A FLOOR, NOT A WAGE|y|the floor|
G.07|To stop the K|E|the floor rises with the machine's growth (cyan pulse lifts it)|y|the floor|
G.08|The contract, the first job|E|the three cards of E.20 return on the floor: STILL NEEDED|n (beat)|the cards|
G.09|The biggest catch|E|beat: an empty decision box: THE DECISION IS MISSING|y|the box|
G.10|None of this needs|E|NO NEW TECHNOLOGY crossed check; LAWMAKERS + VOTERS (a ballot)|y|the ballot|
G.11|Alaska decided early|E|timeline: ALASKA 1976 (early, small) · SOCIAL SECURITY 14 AUG 1935 · GREAT DEPRESSION (late, after a crisis)|y|the timeline|
G.12|Early is cheaper|E|a cost line rising over time; a NOW marker at its low start: EARLY IS NOW|n (beat)|the marker|
G.13|Ask your lawmakers one|M|you hold a card with ONE QUESTION; it opens: WHEN THE PUBLIC PAYS IN, WHAT DOES IT GET BACK?|y|the card|
G.14|a bill, or a share|M|two answers: A BILL · A SHARE (gold)|n (beat)|the share|
G.15|Until voters ask|M|the bill stays on top; your card waits|n (beat)|the bill|
G.16|So can the K still|M|ANCHOR: the K on the ground, you at the knick: YES|y|the K|A
G.17|Just not through the paycheck|E|the K upright; the pay stub at the lower arm's end lifts it only a little|y|the stub|
G.18|The K follows the paycheck|E|type THE K FOLLOWS THE PAYCHECK|n (beat)|the stub|
G.19|But when machines do|E|the machine works on the upper arm; a share token lands on the lower arm, the arm lifts and warms to gold: IT FOLLOWS WHAT YOU OWN|y|the arm|*
T.01|This channel exists so|M|both arms lit gold; quiet mark THE GOOD TAKEOFF|y|the K|SUB
T.02|Want a future where|M|light runs from the upper into the lower arm, share tokens along it light up|n (beat)|the K|
T.03|Then subscribe|M|beat: SUBSCRIBE lights once|n (beat)|the K|
T.04|Want to learn how|M|beat: LEARN HOW THESE FILMS ARE MADE|n (beat)|the K|
T.05|I will share|M|beat|n (beat)|the K|
T.06|The waitlist is in|M|beat: WAITLIST · PINNED COMMENT|n (beat)|the K|
T.07|Picture the letter K|M|the upright K of light alone, lower arm blue|y|the K|
T.08|Give the lower arm|M|a share token travels from the machine to the lower arm; the lower arm rises and warms|y|the token|
T.09|Then when A.I. wins|M|ANCHOR: the K lies down, both arms gold, you at the knick: YOU WIN TOO|y|the K|A
END||M|~15 s calm end picture: the K at dawn on the left, right half free for the end cards|n||
"""
ROWS = []
for line in R.strip().splitlines():
    f = line.split('|'); f += [''] * (7 - len(f))
    ROWS.append((f[0], f[1] or None, f[2], f[3], f[4], f[5], f[6]))
CHUNKS = [('c01', 'H.01', 'LEAD', 'Hook: the K of light (thumbnail), the letter, owners vs paychecks, you, rich/poor vs K, the question; payday + the stub, pay vs prices; the bend; March → November'),
          ('c02', 'A.01', 'B1', 'what pulls it apart: your raise, 54 % trim pay for A.I., output vs hours, growth without hours, Schuh + C1'),
          ('c03', 'A.12', 'B1', 'where it goes: machines, owners, the sealed contract, Reno 4,242 vs 73, the bill, PJM 46 %, the rules'),
          ('c04', 'A.24', 'B1', 'the first job: kids, Daly + C3, 4 in 10, the second door, THE PULL (4 threads), in your life, NOT YET, the bend ? MR1 · March, BofA ×5, NY Fed + C2'),
          ('c05', 'B.05', 'B2', 'the turn: July crossing, October spending, PNC "reversed", taxes, scarcer workers, switchers, not A.I. profits, THE K FOLLOWS THE PAYCHECK'),
          ('c06', 'S.01', 'B2', 'subscribe 1, is the K gone? hourly wages, −6,000 jobs, wealth 32.5 %, first bend, where the K gives, the question MR2 · South Korea, SK Hynix 10 %'),
          ('c07', 'D.06', 'B2', 'your pay stub at SK Hynix ($150,000+), Samsung, the contract, the limit, opposite direction, the way in: Germany, Year Up, for your kids'),
          ('c08', 'E.10', 'B3', 'if your job disappears: wage insurance, Hyman + C5, three levers all need a job, slow not stop MR3'),
          ('c09', 'F.01', 'N1', 'the solution: A.I. skips the paycheck, owners 88 % vs 0.6 %, everyone an owner, Alaska dividend, the 1976 lock'),
          ('c10', 'F.15', 'N2', 'Norway fund, oil vs A.I., three steps (Intel $8.9 bn → $36 bn, one fund, locked payout, the veto), who pays, share vs bill, the June week'),
          ('c11', 'G.01', 'N3', 'the catch (work, government, enough?), the missing decision, ask your lawmakers, it follows what you own, subscribe 2, waitlist, you win too, end screen')]
W = {'E': 1.0, 'M': .5, 'S': 0.0, 'C': 0.0}
NAME = {'S': 'SCENE', 'M': 'MIX', 'E': 'EXPL', 'C': 'CLIP'}
ABBR = re.compile(r'^(A\.I\.)$')
def norm(s): return re.sub(r'[^a-z0-9]', '', s.lower())
def times(tf):
    TM = json.load(open(tf)); ws = TM['words']; clips = {c['id']: c for c in TM.get('clips', [])}
    out, after = [], -1
    for r in ROWS:
        rid, ph = r[0], r[1]
        if rid in clips: out.append(clips[rid]['start']); after = clips[rid]['end']; continue
        if rid == 'END': out.append(TM['duration'] - 15.0); continue
        if ph is None: raise SystemExit(f'clip slot {rid} missing in the timing file')
        q = [norm(x) for x in ph.split()]; hit = None
        for i in range(len(ws) - len(q) + 1):
            if ws[i]['s'] < after - 1e-3: continue
            if all((norm(ws[i + j]['w']) == p) if j < len(q) - 1 else norm(ws[i + j]['w']).startswith(p) for j, p in enumerate(q)): hit = ws[i]['s']; break
        if hit is None: raise SystemExit(f'phrase not found: {rid} "{ph}" after {after:.1f}')
        out.append(hit); after = hit
    return out, TM
def is_end(ws, j):
    return bool(re.search(r'[.?!]["”]?$', ws[j]['w'])) and not (ABBR.match(ws[j]['w']) and j + 1 < len(ws) and ws[j + 1]['w'][:1].islower())
def sentence_end(ws, s0):
    j = next(k for k, w in enumerate(ws) if abs(w['s'] - s0) < 1e-6); words = []
    while j < len(ws):
        words.append(ws[j]['w'])
        if is_end(ws, j): break
        j += 1
    return ' '.join(words), ws[j]['e'] if j < len(ws) else ws[-1]['e']
def main():
    st, TM = times(TF); dur = TM['duration']; ws = TM['words']
    a = [0.0] + [max(0, s - .35) for s in st[1:]]; b = a[1:] + [dur]
    L = [y - x for x, y in zip(a, b)]; span_s = sum(L)
    sec = {k: 0.0 for k in W}
    for r, l in zip(ROWS, L): sec[r[2]] += l
    share = sum(W[k] * v for k, v in sec.items()) / span_s * 100
    new = sum(1 for r in ROWS if r[4] == 'y'); fl = lambda f: [r[0] for r in ROWS if f in r[6].split()]
    anchors, wows, mrs, subs = fl('A'), fl('*'), fl('MR'), fl('SUB')
    ft = lambda x: f'{int(x // 60)}:{x % 60:04.1f}'
    starts = set(round(x, 3) for x in st); miss = []
    for j, w in enumerate(ws):
        if (j == 0 or is_end(ws, j - 1)) and round(w['s'], 3) not in starts: miss.append((w['s'], w['w']))
    o = ['# Film 87 · "Why AI Is Creating a K-Shaped Society" · shot list (binding, one row per sentence)', '',
         f'Generated by `tools/shots87.py` from `{os.path.relpath(TF, CODE) if TF.startswith(CODE) else TF}` (real ElevenLabs VO, clip slots as placeholders), duration {dur:.1f} s. Edit the rows in the script, never this file. **Code anchors on row ids and phrases, never on seconds.**', '',
         '## 1 · Numbers (REGELN §13.2, computed before animating)', '',
         f'- **Explainer share (weighted E 1 · M .5 · S 0 · C 0): {share:.1f} %** over {ft(span_s)} (target 60-70 %+; the K of light, the kitchen table, the street and the doors carry feeling, the graphics carry understanding).',
         '- Seconds by type: ' + ' · '.join(f'{NAME[k]} {v:.0f} s ({v / span_s * 100:.0f} %)' for k, v in sorted(sec.items(), key=lambda kv: -kv[1])),
         f'- Rows: {len(ROWS)} · new motifs: {new} · leitbild anchors (THE K OF LIGHT + you): {len(anchors)} ({", ".join(anchors)}) · wow moments (*): {len(wows)} ({", ".join(wows)}).',
         f'- Hard cuts planned: {len(mrs)}, exactly at the three mid-roll points (right after {", ".join(mrs)}: the question ends, the picture cuts on a rhyming shape; the audio has a ~1.9 s beat there). Every other boundary has a carrier out of the previous picture (§13.5a).',
         f'- Subscribe calls: {", ".join(subs)} (quiet mark, no QR). Course sentence T.04-T.06 (fixed wording). End screen: row END, the last 15 s, right half free.',
         ('- **Sentences without a row (script changed, add rows!):** ' + ', '.join(f'{ft(s)} "{w}…"' for s, w in miss)) if miss else '- Every sentence start has a row.', '',
         '## 2 · Chunks (builders: docs/BRIEF-builders.md)', '', '| chunk | builder | from | start | length | explainer share | contents |', '|---|---|---|---|---|---|---|']
    idx = {r[0]: i for i, r in enumerate(ROWS)}; per = {}
    for k, (c, first, who, txt) in enumerate(CHUNKS):
        i0 = idx[first]; i1 = idx[CHUNKS[k + 1][1]] if k + 1 < len(CHUNKS) else len(ROWS)
        ln = sum(L[i0:i1]); sh = sum(W[ROWS[i][2]] * L[i] for i in range(i0, i1)) / ln * 100; per[who] = per.get(who, 0) + ln
        o.append(f'| {c} | {who} | {first} | {ft(a[i0])} | {ft(ln)} | {sh:.0f} % | {txt} |'); print(f'{c} {who:4} {ft(a[i0])} ({a[i0]:.2f}) len {ft(ln)} share {sh:.0f} %')
    o += ['', 'Per builder: ' + ' · '.join(f'{k} {ft(v)}' for k, v in per.items())]
    print('per builder', {k: round(v) for k, v in per.items()})
    o += ['', '## 3 · Shots', '', '| ID | t | len | sentence | type | shows literally | motif new? | carrier → next | flag |', '|---|---|---|---|---|---|---|---|---|']
    for i, r in enumerate(ROWS):
        sent = ('[' + r[0] + ']' if r[0] != 'END' else '[end screen]') if r[1] is None else sentence_end(ws, st[i])[0]
        o.append(f'| {r[0]} | {ft(st[i])} | {L[i]:.1f} | {sent} | {NAME[r[2]]} | {r[3]} | {"yes" if r[4] == "y" else "no (beat)"} | {r[5]} | {r[6]} |')
    o += ['', '## 4 · Do not repeat (worlds of earlier films)', '',
          '- **#88 (hall of locks, padlocks, phone UI, globe of locks, ladder):** no padlocks, no hall, no globe. Locked in for a decade (D.05) is a ten-year band with a seal, not a lock.',
          '- **#79 / #74 (your street 2050, cylinder, alarm clock, NOT NEEDED counter, gold sun), #23 (street in section, kitchen light wall):** the street of A.20 / A.35 / F.06 is a plain night street on ONE continuous ground (§13.11), no section cut, no props in bright colours; the kitchen table is one lamp, one table, the stub.',
          '- **#86 (labor share), #66 (output vs hours without a number), #13 (Ohio), #81 (Daly, 42.5 %):** no labor-share curve as the hero picture; output vs hours only as the two bars of A.06/A.07; Ohio only as the map + meter of F.02.',
          '- **#63 (machine block, scale), #66/#27/#64 (price tags, receipts, coins as props), #71/#72/#77/#78 (clocks, bunkers, race lanes):** money appears as the pay stub and as bars with sources, never as coin piles; no countdowns.',
          '- **Thumbnails B and C (zipper through a street, data centre at the end of a gold band):** not in the film as such; the thumbnail A motif (the K of light) is the leitbild.',
          '- **Channel bans:** robots, brains, matrix rain, circuit boards, faces, real logos (names in type only), screenshots (documents rebuilt as plates with the exact wording), AI images. Any A.I. / machine = the cyan disc (in a flat cabinet or data centre).']
    open(os.path.join(CODE, 'docs', 'shots.md'), 'w').write('\n'.join(o) + '\n')
    print(f'{len(ROWS)} rows · explainer share {share:.1f} % over {span_s:.0f} s · S {sec["S"]:.0f}s M {sec["M"]:.0f}s E {sec["E"]:.0f}s C {sec["C"]:.0f}s · new {new} · anchors {anchors} · timing {TF}')
    if miss: print('SENTENCES WITHOUT A ROW:', miss)
    tm = {r[0]: st[i] for i, r in enumerate(ROWS)}
    json.dump([{'id': r[0], 'phrase': r[1], 'type': r[2], 't': tm.get(r[0]), 'shows': r[3]} for r in ROWS], open(os.path.join(CODE, 'data', 'rows.json'), 'w'), ensure_ascii=False)
if __name__ == '__main__': main()
