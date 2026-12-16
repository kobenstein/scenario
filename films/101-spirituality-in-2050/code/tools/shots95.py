#!/usr/bin/env python3
"""Film 95 'The Road to the Good 2050, Year by Year' · shot list, REGELN §13 (one picture per sentence, explainer share 60-70 %).
One row per sentence (clips and the end screen are rows too). Writes docs/shots.md with the numbers computed on the timing file and
data/rows.json (read by film.mjs). Re-run after every timing change or row edit:  python3 tools/shots95.py [timing.json]
Timing (first that exists): argv · $TIMING · code/audio/timing.json (the audio agent, real VO) · <ROOT>audio/timing.json ·
data/provisional_timing.json (tools/provisional_timing.py from vo-vN.txt).
Types: E = EXPL (pure explainer graphic: number, quote, post, mechanism, comparison) · M = MIX (graphic / type ON a scene object: the road map with its
milestones and levers, the kitchen table, the law book) · W = WELT (the leitbild: THE ROAD to the golden sunrise, thumbnail A; weight 0) ·
S = SZENE (a place, a human moment; weight 0) · C = CLIP. Weights (§13.2): E 1 · M .5 · W 0 · S 0 · C 0. Target 60-70 %.
Row format: id | phrase (first words of the sentence; found sequentially after the previous row) | type | shows literally | new motif (y / n = beat)
| carrier → next (an element of THIS picture that turns into a form of the next, §13.5a) | flag (A = leitbild anchor, * = wow of the chunk,
MR = mid-roll point: HARD picture cut right after this row, K = SWITCH CARD 'SWITCH n OF 8 · … · DECIDE BY yyyy').
Quote rows K4 / K1 / K5 / K2: the narrator reads the interview quote; the timing file marks them as 'quotes' spans {id, start, end}."""
import json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__)); CODE = os.path.dirname(HERE)
ROOT = os.environ.get('F95ROOT', os.path.join(CODE, '..', 'skript')).rstrip('/') + '/'
def ok(f):
    try: return any('twenty' in w['w'].lower() for w in json.load(open(f))['words'])
    except Exception: return False
CANDS = [a for a in sys.argv[1:2]] + [os.environ.get('TIMING', ''), CODE + '/audio/timing.json', ROOT + 'audio/timing.json', CODE + '/data/provisional_timing.json']
TF = next(f for f in CANDS if f and os.path.exists(f) and ok(f))
R = r"""
H.01|This is the road|W|THE LEITBILD = thumbnail A: night blue going to gold at the horizon; ONE road rises from the bottom of the frame over gentle hills to a golden sunrise; at its start, tiny, you in the yellow raincoat, seen from behind. Frame 0 shows AI: 2026 → 2050 big (thumbnail type), it sinks as THE ROAD TO THE GOOD 2050 rises word by word ("good" gold)|y|the road's milestones|A *
H.02|Year by year|M|milestone posts light up along the road, receding into the distance: 2026 at your feet … 2030 · 2035 · 2040 · 2045 · 2050 at the sun; the YEAR COUNTER appears top right on 2026 (it only ever runs forward)|n|the camera flies along the road toward the sun|
H.03|At the end of that road|S|the camera glides along the road to its end: a residential street in evening light, warm windows, small people in front of the houses; card 2050 · IF WE GET A.I. RIGHT (the counter stays on 2026: this is a preview)|y|one front door|
H.04|Yours|S|beat: one front door lights up, a small yellow-coat figure at it: YOURS|n|the sky over the street|
H.05|Superintelligence has arrived|S|over the street a large calm cyan disc with rings (the machine, no robot) hangs low like a second moon; small cyan disc-head machines carry crates and tend fields in the background; the people in front stand upright in warm light|y|the street's warm light|
H.06|Freer|M|kinetic type over the street: FREER (serif, cream)|n|the next word|
H.07|Not poorer|M|beat: NOT POORER stacks under it|n|the next word|
H.08|Not pushed aside|M|beat: NOT PUSHED ASIDE completes the three lines|n|the type|
H.09|Nothing guarantees that street|M|the street drains into a dashed pencil outline, only its contour remains: NO GUARANTEE|y|the dashed road line|
H.10|Between here and there|M|THE ROAD MAP (side view): the road from 2026 to 2050 as one long line with year milestones; eight switch levers stand along it and light one after another 1 … 8; each carries a price tag that is small early and big late; card 8 SWITCHES · CHEAP EARLY · EXPENSIVE LATE|y|the year milestones|*
H.11|So in which year|E|the question in serif: SO IN WHICH YEAR IS YOUR 2050 DECIDED?; under it a year plate 20__ whose last two digits roll and do not land (the HUD counter stays on 2026)|y|the rolling plate becomes the 2050 milestone|
H.12|Not in twenty fifty|M|the road map in full: the 2050 milestone dims, crossed by a thin line: NOT 2050|y|the 2040s stretch|
H.13|Not in the forties|M|beat: the stretch 2040–2049 dims: NOT THE FORTIES|n|the levers|
H.14|The switches come up|M|all eight levers slide together into the first third, between 2027 and 2035; a bracket 2027–2035 · card "DECIDE BY" DATES · A MAP, NOT A FORECAST|n|lever 1|
H.15|The first, in twenty|M|lever 1 at the 2027 milestone glows; label FIRST: 2027|n|lever 1 close|
H.16|And no machine can throw|S|close on lever 1: a disc-head machine (cyan ring, no face, no robot body) reaches with a beam of cyan light, the beam passes through the handle, the lever does not move: NO MACHINE|y|the lever handle|
H.17|A city council can|S|a council table of upright indigo silhouettes, one hand goes up, a small lever on the table moves a notch: A CITY COUNCIL|y|the hand|
H.18|A parliament can|S|a parliament hemicycle of small figures (no flags), many hands; the lever moves: A PARLIAMENT|y|the lever|
H.19|You can|S|THE KITCHEN TABLE in the evening, one lamp: you (yellow coat) sit at it, a tablet glows cyan, beside the tablet a small switch lever on the table: YOU|y|push into the tablet screen|
1.01|It's the assistant|M|SWITCH CARD beside the lever on the kitchen table: SWITCH 1 OF 8 · AN A.I. THAT WORKS FOR YOU · FIRST STEP 2027 · DECIDE BY 2029; the counter turns to 2027|y|the tablet|K
1.02|The A.I. your family|S|the same table, wider: a child asks the tablet (a homework sheet), a mother her phone, an older man talks to a speaker; three small bubbles HOMEWORK · ADVICE · COMPANY float into one cyan disc|y|the cyan disc|
1.03|The switch is one|E|the lever with a question tag: WHO DOES IT WORK FOR?; two short arrows from the disc: YOU · SOMEONE ELSE|y|the tag|
1.04|Daron Acemoglu, Nobel economist|E|name card DARON ACEMOGLU · MIT · NOBEL PRIZE IN ECONOMICS 2024; small tag NOTHING TO SELL HERE|y|the name card turns into the quote card|
K4||E|QUOTE CARD K4 (read by the narrator, no face, no logo): "There isn't a single direction of AI. We have to shape that direction." · DARON ACEMOGLU · INTERVIEW, SEPT 2026|y|the word "direction" becomes two blueprint arrows|
1.05|So it can be built|E|two blueprints of the same assistant side by side; left: it helps, then a line leads out through an open door: HELPS, THEN LETS YOU GO|y|the right blueprint|
1.06|Or to live off|E|right blueprint: a thread pulls from the person to the screen, an hours dial keeps winding: LIVES OFF YOUR HOURS|n|the screen|
1.07|In twenty twenty-six, ChatGPT|E|a rebuilt chat window (no logo): between two messages an AD slot slides in; card CHATGPT · ADS TEST SINCE 9 FEB 2026 · STARTED IN THE U.S., FREE AND GO TIERS|y|the ad slot|
1.08|Social media made that|E|a phone with a feed that scrolls down without end, an ad tile every few posts: SOCIAL MEDIA|y|the feed|
1.09|We still live with|E|beat: the feed keeps scrolling; small evening hours drain into it|n|the lever|
1.10|Who throws it|E|the lever big, question WHO THROWS IT?|y|the lever|
1.11|You, tonight, in the|M|a settings panel on your tablet (generic, no logo): ASSISTANT SETTINGS, toggles; your (yellow) hand flips one: TONIGHT|y|the panel's frame becomes a coastline|
1.12|Or one country, alone|E|outline of Australia (no flag), a tag MINIMUM AGE 16 FOR SOCIAL MEDIA · SINCE 10 DEC 2025|y|the tag becomes a rule card|
1.13|The rule: no ads|E|rule card: a conversation of bubbles, the ad slot crossed out: NO ADS IN A CONVERSATION WHERE PEOPLE OPEN UP|y|the card|
1.14|And the user sets|E|a goal dial in your hand: THE USER SETS THE GOAL|n|the dial|
1.15|Not the company|E|beat: a company block (steel) beside the dial dims: NOT THE COMPANY|n|the next block|
1.16|Not the state|E|beat: a state building (columns) dims: NOT THE STATE|n|the lever|
1.17|It costs taxpayers almost|E|PRICE TAG 1 swings on lever 1; first line TAXPAYERS: ALMOST NOTHING|y|the tag|
1.18|It costs business models|E|second line PAID BY AD-FUNDED BUSINESS MODELS, an hourglass of screen time|n|the tag|
1.19|And if free turns|E|third line RISK: THE POOREST, IF FREE BECOMES PAID; a FREE label flips to PAID|n|pull back along the road|
1.20|Every switch has a|M|the road map: the camera pulls back, a price tag hangs at every one of the eight levers|y|the eight tags|
1.21|Together they make one|E|the eight tags fly together into one receipt: YOUR BILL (its lines still empty)|y|the receipt|
1.22|Part of it is|E|beat: one line of the bill marked with your small yellow figure: PART OF IT IS YOURS|n|the receipt becomes a letter on the table|
1.23|But an honest assistant|S|the kitchen table: the tablet glows, beside it an envelope RENT (no amount)|y|your desk lamp|
1.24|What catches you on|S|you (yellow coat) at a work desk, its lamp dims, the floor under the desk falls away into dark: nothing below (last picture before MR 1)|y|HARD CUT on the dark gap below you: it becomes the empty space of the SWITCH 2 card|MR
2.01|Still twenty twenty-seven|E|SWITCH CARD: SWITCH 2 OF 8 · A NET THAT SWITCHES ITSELF ON · FIRST STEP 2027 · DECIDE BY 2029; counter stays 2027|y|the card's table line|K
2.02|A bigger table: your|M|the kitchen table grows into a long table with an open law book: LABOR LAW|y|the book's page|
2.03|For now, the job|E|big 4.0 % U.S. UNEMPLOYMENT · NOV 2026 with a calm flat line; small: YALE BUDGET LAB, 1 DEC 2026: NO CLEAR A.I. FOOTPRINT YET|y|the flat line|
2.04|But the firms now|E|a 100-cell block, 28 cells lit gold: A.I. CITED FOR 28 % OF ANNOUNCED JOB CUTS · NOV 2026 · CHALLENGER, GRAY & CHRISTMAS (announcements, not layoffs)|y|the cells|
2.05|They make consumer goods|E|beat: cells turn into firm icons: a consumer goods box|n|the icons|
2.06|They sell insurance|E|beat: an insurance icon (an umbrella over a house) joins: "…NOT JUST TECHNOLOGY COMPANIES"|n|the icons|
2.07|The first sign is|S|one office door in a dark wall, a young applicant (indigo) before it, the door stays shut; beside it a gauge UNEMPLOYMENT stays calm|y|the door|
2.08|Fewer first jobs in|E|two bars (one hue): COMPARISON PATH vs AGES 22–25, MOST EXPOSED JOBS ≈ 19 % BELOW · STANFORD DIGITAL ECONOMY LAB, AUG 2026 · DESCRIPTIVE, NOT CAUSAL|y|the gap|
2.09|A net that watches|E|a net hangs under ONE gauge UNEMPLOYMENT; the young figure slips past beside it, unseen|y|the net|
2.10|So the second switch|M|lever 2 is thrown; the net spans out by itself|y|the net's frame|
2.11|Three gauges go into|E|three gauges on the law book's page (gold lines, no red): FIRST JOBS · WAGES IN EXPOSED FIELDS · LABOR SHARE OF INCOME; small: U.S. LABOR SHARE: LOWEST SINCE 1947|y|gauge 1|
2.12|When one crosses its|E|one needle crosses its line, no alarm: the net unfolds automatically: HELP STARTS BY ITSELF|n|the net|
2.13|Alex Imas studies this|E|name card ALEX IMAS · DIRECTOR OF AGI ECONOMICS, GOOGLE DEEPMIND; tag HIS EMPLOYER BUILDS THESE MACHINES|y|the name card turns into the quote card|
K1||E|QUOTE CARD K1: "And the issue is that we need to start thinking about those now, not later, when, you know, we're caught in a scenario where lots of disruption is happening and we don't have the infrastructure to implement this." · ALEX IMAS · PODCAST, DEC 2026 ("now, not later" warm)|y|the word "infrastructure"|
2.14|Infrastructure|E|beat: INFRASTRUCTURE lifts out of the quote and becomes the net's anchor posts|n|the posts|
2.15|You can't weave a|M|figures stand on a ledge; below them the net is woven strand by strand before anyone falls|y|the net|
2.16|It's the heaviest price|E|PRICE TAG 2, the biggest tag on the road: AN INCOME WHILE PEOPLE RETRAIN|y|the tag|
2.17|Taxes on what machines|E|a short time strip 2027 → 2030–2035: NEW TAX BASE: 2030–2035 AT THE EARLIEST · ESTIMATE|y|the strip|
2.18|Until then, budgets and|E|two coin flows into the net: BUDGETS · CONTRIBUTIONS|n|a coin|
2.19|Yours|E|beat: one coin comes from your small yellow figure: YOURS|n|the net|
2.20|So why build it|E|question WHY BUILD IT BEFORE THE DAMAGE SHOWS?|y|the question|
2.21|Some economists expect a|E|two schematic curves (no numbers): THE LABS PROMISE (steep) vs SOME ECONOMISTS (slower); card COUNTER-VOICE · SCHEMATIC|y|the slow curve|
2.22|Then the triggers stay|E|the three gauges stay under their lines, the net lies folded; tag ALMOST NOTHING|n|the folded net|
2.23|If the wave comes|E|a wave rises; the net is already there and catches|n|the net|
2.24|Insurance, not a forecast|E|stamp INSURANCE, NOT A FORECAST|n|the stamp|
2.25|And who builds such|E|question WHO BUILDS SUCH A NET?|y|the question|
2.26|Not always a parliament|E|beat: a parliament icon fades; behind it the night of a city starts to glow|n|the city lights|
2.27|India, New Year's Eve|S|night in an Indian city: hundreds of delivery riders on two-wheelers, phones on the handlebars glowing; TAG INDIA · 31 DEC 2025 (past)|y|the phones|
2.28|Delivery riders across the|S|the phones go dark one after another; card UNIONS: OVER 200,000 TOOK PART · PLATFORMS: RECORD ORDERS (corrected wording, faktencheck)|n|the dark phones|
2.29|Among their demands: social|E|a list of four demands, one lights: SOCIAL SECURITY|y|the list|
2.30|In Karnataka, a state|E|a board table: riders in delivery jackets next to people in shirts; a law sheet KARNATAKA · STATE LAW 2025; on a phone a payout, a small levy splits off: 1 % PER PAYOUT, MAX ₹0.50 PER TWO-WHEELER DELIVERY · BOARD WITH RIDER SEATS SINCE 27 JAN 2026|y|the board table|
2.31|Since October, a national|E|a bigger table: NATIONAL SOCIAL SECURITY BOARD FOR GIG AND PLATFORM WORKERS · NOTIFIED 30 OCT 2026: union seats next to platform seats|n|the law sheet|
2.32|The big delivery apps|E|the law sheet at a court building (columns): PLATFORMS CHALLENGE IT IN COURT|y|the levy line|
2.33|Whether money reaches riders|E|the levy coin line stops before the rider: STILL OPEN|n|the rider|
2.34|But they organized, while|S|the riders together, phones back on, a band of gold light along the street|n|the band of light|
2.35|You know the objection|E|type, cream, in quotation marks: "THE POWERFUL NEVER SHARE." (the objection)|y|the type|
2.36|Sharing happened where sharing|E|the MERKSATZ card: SHARING HAPPENED WHERE SHARING WAS NECESSARY.|n|the card|
2.37|Our job: rules that|E|second line: OUR JOB: RULES THAT KEEP IT NECESSARY.|n|the card's rule becomes the road|
2.38|This channel exists for|S|SUBSCRIBE 1: the road at dusk with many small figures walking it together (everybody, not a few)|y|the road|
2.39|Want that too|S|beat: the walkers look ahead|n|the light|
2.40|Then subscribe|S|beat: a subscribe light (no logo) glows by the road|n|the road map|
3.01|Twenty twenty-eight|M|the road map: the counter rolls to 2028; card SCENARIO · 2028|y|the 2028 milestone|
3.02|In this telling, the|E|a schematic curve A.I. SHARES crashes; office towers behind go dark: IN THIS TELLING|y|the curve|
3.03|Funds built on A.I.|E|a fund jar of A.I. shares shrinks|n|the jar|
3.04|The kitchen-table rule and|M|beside the dark towers two lights stay: the kitchen table (rule 1) and the net (rule 2): STILL STAND|y|the two lights|
3.05|Neither needs A.I. profits|M|beat: NEITHER NEEDS A.I. PROFITS|n|the road map|
3.06|Twenty twenty-nine|M|the road map: counter 2029; card SCENARIO · 2029|y|the gauges|
3.07|Share prices fell; the|E|two schematic lines: SHARE PRICES down, WHAT MACHINES CAN DO up|y|the rising line|
3.08|Now they do much|E|the FIRST JOBS gauge: the needle drops below its line|y|the needle|
3.09|Nothing dramatic happens|E|beat: no alarm, the gauge stays quiet|n|the net|
3.10|The net switches on|M|the net unfolds by itself|n|a desk|
3.11|Maybe it's your desk|S|you (yellow coat) clear a desk, then sit at a learning table; on a phone an incoming line INCOME WHILE RETRAINING (no amount)|y|the learning table|
3.12|Is that transition brutal|E|question IS THAT TRANSITION BRUTAL?|y|the question|
3.13|In places, yes|E|a map of places, a few spots dark: IN PLACES, YES|n|the map|
3.14|How brutal depends on|E|two nets: EARLY (wide, catches many) vs LATE (catches few) · SCHEMATIC|y|the road map|
3.15|Twenty thirty|M|the road map: counter 2030; three levers at the 2030 milestone light: 2030 · DECIDE BY · SWITCHES 3, 4, 5|y|the milestone|
3.16|Not a prophecy|M|beat: NOT A PROPHECY|n|type|
3.17|A deadline|M|beat: A DEADLINE stamps on the milestone|n|the horizon|
3.18|A share of what|S|a data center on the horizon (flat block, cyan); small coin lights run along the ground toward the houses|y|the coin lights|
3.19|But one switch must|M|lever 3 stands between the data center and the houses|n|the coins|
3.20|Otherwise, who ends up|M|just before the front doors the coin lights seep into the ground (last picture before MR 2)|y|HARD CUT on the ground line: it becomes the ground of the house cross-section|MR
4.01|Whoever owns the ground|E|SWITCH CARD: SWITCH 3 OF 8 · LAND BEFORE DIVIDEND · FIRST STEP 2027 · DECIDE BY 2030; a cross-section: small house on top, a big block of ground under it carrying the big price tag|y|the ground block|K
4.02|A.I. can make many|E|goods icons around the house, their price tags shrink|n|the tags|
4.03|It can't make land|E|beat: the ground block stays, its tag does not shrink|n|the ground|
4.04|Pay every household a|E|a monthly coin arrives at a household and flows on into a RENT block; card RISING LAND PRICES EXPLAIN ABOUT 80 % OF THE HOUSE PRICE BOOM SINCE WORLD WAR II · 14 ADVANCED ECONOMIES · KNOLL, SCHULARICK, STEGER, AER 2017|y|the rent block|
4.05|So: land before dividend|E|type LAND BEFORE DIVIDEND|n|the cross-section|
4.06|Tax the land, not|E|the cross-section again: a tax mark lands on the ground, the house stays untouched|n|the outline|
4.07|One German state already|E|outline of Baden-Württemberg (no flag): LAND VALUE TAX SINCE 1 JAN 2025 · FEDERAL FISCAL COURT: CONSTITUTIONAL (2026)|y|the outline|
4.08|Its price: owners of|E|PRICE TAG 3 · REVENUE, NOT SPENDING, on an empty lot: PAID BY OWNERS OF EXPENSIVE, IDLE LAND|y|the lot|
4.09|So does a widow|S|an older woman (silhouette) before her paid-off house; a tax letter slides into a drawer DUE AT SALE|y|the houses|
4.10|Homeowners vote: this switch|E|a row of houses, a vote tick rises from each: CAN COST AN ELECTION|n|the town|
4.11|First step: one council|M|council hands go up; on a town map the town's parcels colour: LEASE, NEVER SELL|y|the map|
4.12|Then write the share|E|SWITCH CARD: SWITCH 4 OF 8 · A SHARE FOR ALL · PRINCIPLE BY 2030 · BUILD-UP 2035–2040; a grant contract for a data center, two stamps land: STAKE · VOTE|y|the contract|K
4.13|It pays only what's|E|a payout meter: PAYS WHAT'S THERE, NEVER WHAT WAS PROMISED|n|the data center|
4.14|But a stake means|E|SWITCH CARD: SWITCH 5 OF 8 · SHARED, VERIFIABLE CONTROL · DECIDE BY 2030 · FIRST STEP: NEW YORK'S RAISE ACT, SIGNED DEC 2025; the data center as a closed dark block, ONE hand over it|y|the block|K
4.15|So someone independent must|M|a window is set into the block; an inspector (silhouette) looks inside, cyan light falls out|n|the window|
4.16|Its price: speed|E|PRICE TAG 5: SPEED; a speed dial eases back a notch|n|the road map|
5.01|Twenty thirty-one|M|the road map: counter 2031; card SCENARIO · 2031|y|the data center|
5.02|The first stake pays|M|a first coin rolls from the data center into a mailbox|n|the coin|
5.03|But is money the|E|a balance: coins on one side, a heart and a leaf on the other|y|the balance|
5.04|Mustafa Suleyman, Microsoft's A.I.|E|name card MUSTAFA SULEYMAN · CEO, MICROSOFT AI; tag PLENTY TO SELL|y|the name card turns into the quote card|
K5||E|QUOTE CARD K5: "the test of technology is, does it in aggregate improve human well-being and reduce suffering, and can we measure that?" · MUSTAFA SULEYMAN · PODCAST, 2026 ("reduce suffering" warm)|y|"measure"|
5.05|Hold him to it|E|beat: CAN WE MEASURE THAT? stays lit|n|a grid|
5.06|Measuring gets cheap; acting|M|a satellite view of a forest, a cyan grid lies over it (measuring); then boots on the ground at the forest edge (acting, human)|y|the forest edge|
5.07|Twenty thirty-two|E|counter 2032; SWITCH CARD: SWITCH 6 OF 8 · GUARDRAILS FOR NATURE BEFORE ABUNDANCE · DECIDE BY 2032|y|a leaf|K
5.08|The hardest deadline: nature|E|beat: THE HARDEST DEADLINE|n|the ground|
5.09|A gas plant approved|E|a gas plant grows beside a data center; a second time strip runs out to the 2060s: POWER PLANTS RUN 30–40 YEARS|y|the strip|
5.10|So the guardrails come|E|rule card: NO NEW DATA CENTER WITHOUT NEW CLEAN POWER; a solar field docks onto the block|y|the road map|
5.11|Twenty thirty-five|E|counter runs 2033 · 2034 · 2035; SWITCH CARD: SWITCH 7 OF 8 · A FLOOR WORLDWIDE · DECIDE BY 2030 · GOAL: EXTREME POVERTY ENDED BY 2035|y|the globe|K
5.12|On this road, extreme|E|a flat world map: far from the machine lights, village lights come on|y|the lights|
5.13|Everywhere|E|beat: the lights reach the last corners|n|the map|
5.14|That switch asks who|E|the map: data centers glow in the north, many small upright figures far from them: WHO ELSE COUNTS|n|the figures|
5.15|Since nineteen ninety, extreme|E|two bars (one hue): PEOPLE BELOW $3 A DAY · 1990: 2.3 BILLION · 2026: 811 MILLION · WORLD BANK|y|the bars|
5.16|First step: rich countries|E|a bar AID FROM RICH COUNTRIES shrinks and stops: 2025: −23 % IN REAL TERMS · OECD, PRELIMINARY|y|the bar|
5.17|People there aren't waiting|S|villagers put a solar panel on a roof, upright, at work|y|a phone light|
5.18|Remember the riders|S|beat: a rider's phone light from 2.27 on a road|n|the plate|
5.19|And the animals on|E|SWITCH CARD: SWITCH 8 OF 8 · THE PROTEIN TRANSITION · DECIDE BY 2035; a plate, behind it two bars ANIMAL PRODUCTS: 83 % OF FARMLAND · 18 % OF CALORIES · POORE & NEMECEK, 2018|y|the lever|K
5.20|That switch is stuck|E|lever 8 is stuck; three small steps: FAIR APPROVAL FOR NEW PROTEINS · HELP FOR FARMERS · NO BANS EITHER WAY|n|the road map|
6.01|Twenty thirty-six, on the|W|THE LEITBILD, cold: beside our road a second road in colder steel light; counter 2036; card SCENARIO · 2036 · THE ROAD NEXT TO OURS · WITHOUT SWITCH 2|y|lever 2 on the cold road|A
6.02|Same machines, but the|M|on the cold road lever 2 stands untouched|n|a door|
6.03|A whole generation of|S|one closed door, a long queue of young upright silhouettes|y|the queue|
6.04|What follows|E|beat: WHAT FOLLOWS?|n|a map|
6.05|Western Europe has seen|E|outline map of 13 Western European countries (no flags), 1999–2015: regions with more factory robots shaded steel; arrow MORE VOTES FOR THE RADICAL RIGHT · ANELLI, COLANTONE, STANIG · PNAS, 2021 (no red)|y|the map|
6.06|Nandan Nilekani built India's|E|name card NANDAN NILEKANI · BUILT INDIA'S DIGITAL IDENTITY SYSTEM|y|the card|
6.07|Asked about one lab's|E|a small tag: ASKED ABOUT ONE LAB AND THE U.S. MILITARY · HE ANSWERED MORE BROADLY|n|the card turns into the quote card|
K2||E|QUOTE CARD K2: "we have to bring AI to a place where it's benefiting people. And if you don't do that, sooner or later there'll be a backlash" · NANDAN NILEKANI · INTERVIEW, 2026|y|"backlash"|
6.08|That's what expensive late|E|on the cold road a late lever's price tag grows big: EXPENSIVE LATE|y|the tag|
6.09|Not too late|E|beat: NOT TOO LATE|n|the levers|
6.10|But every later switch|M|later levers on the cold road surrounded by a dense crowd of silhouettes, hot amber edges (no red)|y|the crowd|
6.11|Whether a net alone|E|card AN OPEN QUESTION|n|the card|
6.12|So who throws them|E|question WHO THROWS THEM IN TIME?|y|the question|
6.13|And what's on your|E|the receipt from 1.21 rolls in, its lines still blank (last picture before MR 3)|n|HARD CUT on the receipt's top edge: it becomes the horizon of our warm road|MR
7.01|Back on our road|M|the road map, warm again: our road, the sun a little higher, the counter ready to run on|y|the milestone|
7.02|Twenty thirty-eight|M|counter 2038; card SCENARIO · 2038 · OUR ROAD|n|a valley|
7.03|The last villages get|S|a far valley at dusk, the last village lights come on|y|the lights|
7.04|Twenty forty|M|counter 2040; card SCENARIO · 2040|n|the net|
7.05|The net is folded|S|the net is rolled up like a tent after summer|y|the rolled net|
7.06|A share for everyone|M|in its place a steady stream of small coin lights runs to every house|n|a road sign|
7.07|Twenty forty-five|M|counter 2045; card SCENARIO · 2045|n|the sign|
7.08|The land rule that|S|among ordinary road signs a sign LAND VALUE TAX, nobody looks up|y|the road|
7.09|Twenty fifty|W|counter lands on 2050; the road reaches the sunrise; card SCENARIO · 2050 · IF WE GET A.I. RIGHT|y|a window|A *
7.10|A weeknight, the same|S|THE KITCHEN TABLE again, the same as H.19, now warm and lighter; you at it|y|the tablet|
7.11|Your assistant knows more|S|the tablet: shelves of a library stream into the cyan disc; it asks back: WHAT DO YOU WANT?|y|the screen|
7.12|It has never tried|S|beat: the chat with no ad slot anywhere|n|the phone|
7.13|This morning your share|M|the phone: an incoming line SHARE, beside it RENT, which stays smaller|y|the lamp|
7.14|The lamp runs on|S|the lamp over the table; its cable runs out to a wind turbine on the hill|y|the lamp|
7.15|And in a village|S|a village far away: a girl (indigo silhouette, no face) does homework under an electric lamp, an emptied plate beside her book|y|her tablet|
7.16|Her assistant works for|S|on her tablet the same small lever and the cyan disc|n|the street|
7.17|Freer|M|the 2050 street (hook echo): FREER|y|the type|
7.18|Not poorer|M|beat: NOT POORER|n|type|
7.19|Not pushed aside|M|beat: NOT PUSHED ASIDE|n|the road|
7.20|Who threw the switches|M|the road map, look back from 2050 over the whole road (the counter stays on 2050): all eight levers thrown|y|lever 1|
7.21|No machine|M|beat: the cyan disc by the road, its beam idle: NO MACHINE|n|lever 1|
7.22|A parent threw the|M|at lever 1 a parent silhouette: A PARENT|n|lever 2|
7.23|A parliament, the second|M|at lever 2: A PARLIAMENT|n|lever 3|
7.24|A council, the third|M|at lever 3: A COUNCIL|n|levers 4-8|
7.25|The rest took countries|M|levers 4–8: COUNTRIES · ALLIANCES (outlines, no flags)|n|the tags|
7.26|And your bill|E|the price tags fly together, the receipt rolls out: YOUR BILL|y|line 1|
7.27|Some screen time|E|bill line 1: SCREEN TIME|n|line 2|
7.28|Higher contributions, for a|E|bill line 2: CONTRIBUTIONS · FOR A WHILE|n|line 3|
7.29|Maybe a year of|E|bill line 3: A YEAR OF STARTING OVER|n|line 4|
7.30|Part of a land|E|bill line 4: A LAND GAIN|n|line 5|
7.31|A different plate|E|bill line 5: A DIFFERENT PLATE|n|line 6|
7.32|And taxes for people|E|bill line 6: TAXES FOR STRANGERS|n|the total|
7.33|None of it was|E|the total line: NOT FREE|n|the total|
7.34|All of it was|E|schematic: the bill now (short) next to the bill of waiting (long): CHEAPER THAN WAITING|y|the counter|
7.35|The cheapest year is|M|counter stays 2050, small TODAY appears under it; the kitchen table of today|y|card 1|
7.36|Tonight, open your assistant's|E|card 1 · TONIGHT: THE SETTINGS|y|card 2|
7.37|When land or a|E|card 2 · AT YOUR COUNCIL: WHAT DOES THE TOWN KEEP?|n|card 3|
7.38|And ask whoever represents|E|card 3 · ASK: WHERE ARE THE TRIGGERS?|n|the road|
7.39|The earlier we decide|W|the road from above at evening; the KERNSATZ card: THE EARLIER WE DECIDE, THE CHEAPER IT GETS.|y|the road|A
7.40|This channel exists so|S|SUBSCRIBE 2: the street at dusk, small people, a living Earth around (trees, fields)|y|the street|
7.41|Want that too|S|beat|n||
7.42|Then subscribe|S|beat: subscribe light (no logo)|n||
7.43|Want to learn how|S|a desk with sketches of this film's road and levers (the making)|y|the sketch|
7.44|I will share my|S|beat|n||
7.45|The waitlist is in|S|beat: PINNED COMMENT label|n|the kitchen table|
7.46|Eight switches|S|the kitchen table of today: the small lever beside the tablet glows|y|the lever|
7.47|No machine can throw|S|beat: the machine's beam rests; the lever waits|n||
7.48|The first is on|S|beat: your (yellow) hand near the lever|n||
7.49|Tonight|S|beat: the lamp; the lever clicks|n|the end picture|
END||S|~15 s calm end picture: the road at evening from above, all eight levers standing, the first (by the lit kitchen window) glowing; counter shows TODAY → 2050; left and right thirds free for the end cards|n||
"""
ROWS = []
for line in R.strip().splitlines():
    f = line.split('|'); f += [''] * (7 - len(f))
    ROWS.append((f[0], f[1] or None, f[2], f[3], f[4], f[5], f[6]))
CHUNKS = [('c01', 'H.01', 'LEAD', 'HOOK: the road to the sunrise (thumbnail A), year by year, the street at the end (2050 preview), freer / not poorer / not pushed aside, no guarantee, THE ROAD MAP with 8 switches (cheap early, expensive late), in which year?, not 2050, not the forties, 2027-2035, no machine can throw one, council / parliament / you, the kitchen table'),
          ('c02', '1.01', 'B1', 'SWITCH 1 (2027): the switch card at the kitchen table, homework / advice / company, who it works for, Acemoglu + quote card K4, two blueprints, ChatGPT ads test, the endless feed, who throws it (settings, Australia 16), the rule, the user sets the goal'),
          ('c03', '1.17', 'B1', 'PRICE TAG 1, every switch has a price tag, one bill, part of it is yours, the rent, what catches you? (MR 1) · SWITCH 2 (still 2027): the law book, 4.0 %, 28 % of announced cuts, the shut door, 19 % below, the net that watches only unemployment, three gauges as triggers'),
          ('c04', '2.13', 'B1', 'Imas + quote card K1, infrastructure, weaving the net, PRICE TAG 2, tax base 2030-2035, budgets and contributions, why build it first, the counter-voice, insurance not a forecast, who builds such a net? INDIA: the riders\' strike, social security, Karnataka board + levy, the national board, the court case, they organized'),
          ('c05', '2.35', 'B2', 'the objection and the MERKSATZ, SUBSCRIBE 1; 2028 the bubble bursts (scenario), the two lights stay, 2029 first jobs below the line, the net switches on, your desk, brutal? in places, early vs late net'),
          ('c06', '3.15', 'B2', '2030 a deadline, the share comes into view, the coins seep away (MR 2) · SWITCH 3 land before dividend (80 %, Baden-Württemberg, PRICE TAG 3, the widow, an election, lease never sell), SWITCH 4 a share for all (stake + vote), SWITCH 5 shared control (the window, PRICE TAG 5: speed)'),
          ('c07', '5.01', 'B2', '2031 the first stake pays out, is money the test?, Suleyman + quote card K5, measuring cheap / acting human, SWITCH 6 nature (2032, gas plants into the 2060s), SWITCH 7 a floor worldwide (2035, 2.3 bn → 811 m, aid −23 %), SWITCH 8 the protein transition (83 % / 18 %)'),
          ('c08', '6.01', 'B3', '2036 THE ROAD NEXT TO OURS (without switch 2): the shut door, Western Europe (PNAS 2021), Nilekani + quote card K2, expensive late, an angry country, open question, who throws them? your bill? (MR 3) · back on our road: 2038 villages, 2040 the net folded, 2045 the land rule ordinary'),
          ('c09', '7.09', 'B3', '2050: ARRIVAL (leitbild), the kitchen table, the assistant that asks back, the share and the rent, clean lamp, the girl in the village, freer / not poorer, who threw the switches (parent, parliament, council, countries), YOUR BILL (six lines), cheaper than waiting'),
          ('c10', '7.35', 'B3', 'TODAY: three next steps (settings, council, triggers), the KERNSATZ on the road, subscribe 2, waitlist, the lever on the kitchen table, the end picture (15 s)')]
WGT = {'E': 1.0, 'M': .5, 'W': 0.0, 'S': 0.0, 'C': 0.0}
NAME = {'S': 'SZENE', 'M': 'MIX', 'E': 'EXPL', 'W': 'WELT', 'C': 'CLIP'}
ABBR = re.compile(r'^(A\.I\.|U\.S\.)$')
def norm(s): return re.sub(r'[^a-z0-9]', '', s.lower())
def times(tf):
    TM = json.load(open(tf)); ws = TM['words']; clips = {c['id']: c for c in TM.get('clips', []) + TM.get('quotes', [])}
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
def sentence_end(ws, s0):
    j = next(k for k, w in enumerate(ws) if abs(w['s'] - s0) < 1e-6); words = []
    while j < len(ws):
        words.append(ws[j]['w'])
        if re.search(r'[.?!]["”]?$', ws[j]['w']) and not (ABBR.match(ws[j]['w']) and j + 1 < len(ws) and ws[j + 1]['w'][:1].islower()): break
        j += 1
    return ' '.join(words), ws[j]['e'] if j < len(ws) else ws[-1]['e']
def main():
    st, TM = times(TF); dur = TM['duration']; prov = TM.get('provisional', False); ws = TM['words']
    a = [0.0] + [max(0, s - .35) for s in st[1:]]; b = a[1:] + [dur]
    L = [y - x for x, y in zip(a, b)]; span_s = sum(L)
    sec = {k: 0.0 for k in WGT}
    for r, l in zip(ROWS, L): sec[r[2]] += l
    share = sum(WGT[k] * v for k, v in sec.items()) / span_s * 100
    new = sum(1 for r in ROWS if r[4] == 'y'); anchors = [r[0] for r in ROWS if 'A' in r[6].split()]; wows = [r[0] for r in ROWS if '*' in r[6].split()]
    mrs = [r[0] for r in ROWS if 'MR' in r[6].split()]; ks = [r[0] for r in ROWS if 'K' in r[6].split()]
    ft = lambda x: f'{int(x // 60)}:{x % 60:04.1f}'
    starts = set(round(x, 3) for x in st); miss = []; prev_end = True
    qspans = [(c['start'] - .01, c['end'] + .01) for c in TM.get('quotes', [])]
    for k, w in enumerate(ws):
        if prev_end and round(w['s'], 3) not in starts and not any(a0 <= w['s'] <= b0 for a0, b0 in qspans): miss.append((w['s'], w['w']))
        prev_end = bool(re.search(r'[.?!]["”]?$', w['w'])) and not (ABBR.match(w['w']) and k + 1 < len(ws) and ws[k + 1]['w'][:1].islower())
    # anchor blocks (consecutive A rows = one anchor visit)
    visits, prev = [], False
    for r in ROWS:
        isA = 'A' in r[6].split()
        if isA and not prev: visits.append(r[0])
        prev = isA
    src = os.path.relpath(TF, CODE) if TF.startswith(CODE) else TF
    o = ['# Film 95 · "The Road to the Good 2050, Year by Year" · shot list (binding, one row per sentence)', '',
         f'Generated by `tools/shots95.py` from `{src}`{" (PROVISIONAL timing from " + TM.get("source", "?") + " at ≈ 2.45 words/s, re-run when audio/timing.json lands)" if prov else " (real VO)"}, duration {dur:.1f} s. Edit the rows in the script, never this file. **Code anchors on row ids and phrases, never on seconds.**', '',
         '## 1 · Numbers (REGELN §13.2, computed before animating)', '',
         f'- **Explainer share (weighted EXPL 1 · MIX .5 · WELT 0 · SZENE 0 · CLIP 0): {share:.1f} %** over {ft(span_s)} (target 60-70 %; the road, the kitchen table, the riders and the 2050 arrival carry feeling, the graphics carry understanding).',
         '- Seconds by type: ' + ' · '.join(f'{NAME[k]} {v:.0f} s ({v / span_s * 100:.0f} %)' for k, v in sorted(sec.items(), key=lambda kv: -kv[1])),
         f'- Rows: {len(ROWS)} · new motifs: {new} · leitbild visits (THE ROAD to the sunrise, thumbnail A): {len(visits)} ({", ".join(visits)}; rows {", ".join(anchors)}) · wow moments (*): {len(wows)} ({", ".join(wows)}) · switch cards (K): {", ".join(ks)}.',
         f'- Hard cuts planned: {len(mrs)}, exactly at the three mid-roll points (right after {", ".join(mrs)}: the question ends, the picture cuts on a rhyming shape). Every other boundary has a carrier out of the previous picture (§13.5a).',
         ('- **Sentences without a row (script changed, add rows!):** ' + ', '.join(f'{ft(s)} "{w}…"' for s, w in miss)) if miss else '- Every sentence start has a row.', '',
         '## 2 · Chunks (builders: docs/BRIEF-builders.md)', '', '| chunk | builder | from | start | length | explainer share | contents |', '|---|---|---|---|---|---|---|']
    idx = {r[0]: i for i, r in enumerate(ROWS)}; per = {}; perA = {}
    for k, (c, first, who, txt) in enumerate(CHUNKS):
        i0 = idx[first]; i1 = idx[CHUNKS[k + 1][1]] if k + 1 < len(CHUNKS) else len(ROWS)
        ln = sum(L[i0:i1]); sh = sum(WGT[ROWS[i][2]] * L[i] for i in range(i0, i1)) / ln * 100; per[who] = per.get(who, 0) + ln; perA.setdefault(who, a[i0])
        o.append(f'| {c} | {who} | {first} | {ft(a[i0])} | {ft(ln)} | {sh:.0f} % | {txt} |'); print(f'{c} {who:4} {ft(a[i0])} len {ft(ln)} share {sh:.0f} %')
    o += ['', 'Per builder: ' + ' · '.join(f'{k} {ft(perA[k])}–{ft(perA[k] + v)} ({ft(v)})' for k, v in per.items())]
    print('per builder', {k: round(v) for k, v in per.items()})
    o += ['', '## 3 · Shots', '', '| ID | Zeit | len | Satz | zeigt wörtlich | Typ | Motiv neu? | Träger → nächstes | flag |', '|---|---|---|---|---|---|---|---|---|']
    for i, r in enumerate(ROWS):
        sent = ('[' + r[0] + ']' if r[0] != 'END' else '[end screen]') if r[1] is None else sentence_end(ws, st[i])[0]
        o.append(f'| {r[0]} | {ft(st[i])} | {L[i]:.1f} | {sent} | {r[3]} | {NAME[r[2]]} | {"yes" if r[4] == "y" else "no (beat)"} | {r[5]} | {r[6]} |')
    o += ['', '## 4 · Do not repeat (worlds of earlier films)', '',
          '- **#81 (the glass door at night, the street of three doors, the door counter, the counting gate, the staffing pyramid):** our clock is a YEAR COUNTER and the ROAD with milestones; the one shut door in 2.07 / 6.03 is a single small inset (a call-back), never a street of doors, never a counter of doors.',
          '- **#79 Your Life in 2050 (the night street walked through, the tower that never goes dark, the ladder, the bench):** no street walk at night, no tower, no ladder or rungs anywhere. Our 2050 street is seen only at its two visits (H.03, 7.09 ff.), warm evening, from slightly above.',
          '- **#74 Your Life in 2050 If We Get AI Right (the village scenes of the South):** the village girl in 7.15 is one quiet picture under one lamp, no repeat of #74 village motifs (no well, no market).',
          '- **#89 / #96 / #97 / #102 (sister films: power and sharing, the dividend, starting over at fifty, the IMF sum):** none of their key images; RAISE Act only as type on the switch 5 card; no IMF number.',
          '- **#90 (polling booth, ballots, brake levers, lanes):** our levers are RAILWAY-SWITCH levers beside one road (a lever post with a handle and a ground plate), never brake levers in a cab; no ballot box (4.10 shows ticks rising from houses).',
          '- **Channel key images:** no clock face as a key image (time = the year counter and the road), no monolith, no giant hand, no eye as the main object.',
          '- **Channel bans:** robots (the script asks for "a robot\'s hand" in H.16: we use the disc-head machine and a cyan beam), brains, matrix code, circuit boards, real logos (names in type only), screenshots (chat window, memo, law sheet rebuilt), faces (silhouettes, upright), red, flags (the script asks for flags in 7.25: we use country outlines and type), party colours, AI images in the film.']
    open(os.path.join(CODE, 'docs', 'shots.md'), 'w').write('\n'.join(o) + '\n')
    print(f'{len(ROWS)} rows · explainer share {share:.1f} % over {span_s:.0f} s · ' + ' '.join(f'{k} {v:.0f}s' for k, v in sec.items()) + f' · new {new} · visits {visits} · timing {TF}')
    if miss: print('SENTENCES WITHOUT A ROW:', [(ft(s), w) for s, w in miss])
    tm = {r[0]: st[i] for i, r in enumerate(ROWS)}
    json.dump([{'id': r[0], 'phrase': r[1], 'type': r[2], 't': tm.get(r[0])} for r in ROWS], open(os.path.join(CODE, 'data', 'rows.json'), 'w'))
if __name__ == '__main__': main()
