#!/usr/bin/env python3
"""Film 100 'The Day Poverty Ends, in 2050' · shot list, REGELN §13 (one picture per sentence, explainer share 60-70 %). Port of tools/shots95.py.
One row per sentence (clips and the end screen are rows too). Writes docs/shots.md with the numbers computed on the timing file and
data/rows.json (read by film.mjs). Re-run after every timing change or row edit:  python3 tools/shots100.py [timing.json]
Timing (first that exists): argv · $TIMING · code/audio/timing.json (the audio agent, real VO) · data/provisional_timing.json (tools/provisional_timing.py).
Types: E = EXPL (pure explainer graphic: number, quote, map, mechanism, comparison, question card) · M = MIX (graphic / type ON a scene object: the
counter on a screen, the plan on the floor plank, a tag on a phone) · W = WELT (the leitbild: THE ZERO RING over the village street at dawn, thumbnail A;
weight 0) · S = SZENE (a place, a human moment; weight 0) · C = CLIP (interview clip or its quote-card fallback; weight 0). Weights (§13.2): E 1 · M .5 · W 0 · S 0 · C 0.
Row format: id | phrase (first words of the sentence; found sequentially after the previous row) | type | shows literally | new motif (y / n = beat)
| carrier → next (an element of THIS picture that turns into a form of the next, §13.5a) | flags (A = leitbild anchor, * = wow of the chunk,
MR = mid-roll point: HARD picture cut right after this row, K = chapter card 'n OF 5 · NAME' (§13.12), SC = SCENARIO tag, TD = TODAY tag).
Clip rows C1..C4 have no phrase: they anchor on the clip slots of the timing file (kind 'clip'); the clip lead-in row before each is the name card."""
import json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__)); CODE = os.path.dirname(HERE)
def ok(f):
    try: return any('twenty' in w['w'].lower() for w in json.load(open(f))['words'])
    except Exception: return False
CANDS = [a for a in sys.argv[1:2]] + [os.environ.get('TIMING', ''), CODE + '/audio/timing.json', CODE + '/data/provisional_timing.json']
TF = next(f for f in CANDS if f and os.path.exists(f) and ok(f))
R = r"""
H.01|This is the day poverty ends|W|THE LEITBILD = thumbnail A: a West African village street at dawn, low houses with lit windows, palms, hills; over the hills an enormous golden RING OF LIGHT (the zero of the counter); people at the end of the street with raised arms; small in the foreground, seen from behind: you in the yellow raincoat. Frame 0 shows the thumbnail type 2050 / POVERTY ENDS (2050 gold) big on the left, it sinks as the spoken title rises|y|the ring|A
H.02|Twenty fifty, if we|W|beat: the ring breathes, the people's arms rise; card SCENARIO · 2050 – IF WE GET AI RIGHT under the title|n|the ring's rim: it turns, digits appear on it and it folds into the last digit of a counter|A
H.03|On every screen on|M|the ring folds into the last "0" of a long digit row; the camera pulls back: four screens in four places, the SAME number rolling down on each: a stadium screen, a kitchen TV, a phone in a bus in Lomé, a market-square screen|y|the market screen|
H.04|It counts every person|E|THE COUNTER as a graphic: big serif digits rolling down + label PEOPLE IN EXTREME POVERTY; under it a field of tiny figure dots, one dot goes dark with every tick|y|the digits|
H.05|You count down with|S|the market square at night: a crowd under the big screen, you (yellow coat) among them seen from behind; the last digits roll 3 – 2 – 1, hands start to rise|y|the last digit on the screen|
H.06|Then the number stops|M|beat: close on the screen: every digit has landed on 0; everything holds still for a breath (only the grain and a slow push live)|n|the last 0 grows|
H.07|Zero|M|the last 0 lifts off the screen, grows and becomes THE RING of light over the square; the crowd's hands go up (no music break)|n|the ring's lower arc flattens into a line|*
H.08|For the first time in|E|the ring's lower arc flattens into a long line of human history (SCHEMATIC, no numbers): a band ALMOST NOTHING that ran under the line for all of history empties at its end; gold point FIRST TIME|y|the gold point|
H.09|So what has to happen|E|the question in serif: SO WHAT HAS TO HAPPEN, STARTING NOW, FOR YOU TO SEE THIS DAY? ("you" warm); the gold point waits at the right end|y|the gold point|
H.10|Because right now, this|M|HARD ACCENT: tag TODAY · 2026; the counter snaps from 0 back up to 811,000,000 and its digits run UP; the gold point 2050 slides away to the right, out of reach|y|the counter digits|TD
H.11|At today's slow growth|E|a short line 2026 → 2030 (no past year in minute 1): the counter's value bends UP by the end of the decade; MORE THAN TODAY; source SOURCE: WORLD BANK, POVERTY, PROSPERITY AND PLANET REPORT 2026|y|the end point of the line becomes a coin|
H.12|And yet, ending it|E|THE PRICE TAG: one gold dollar coin = every $1 the world earns; a sliver of less than half a cent lights up and lifts out; card LESS THAN ½ CENT OF EVERY $1 THE WORLD EARNS · small OUR ESTIMATE AT THE $3 LINE, BASED ON SAHOO, BLUMENSTOCK ET AL. 2026|y|the sliver|
H.13|Ending poverty is affordable|E|KERNSATZ in big serif: AFFORDABLE. (the sliver becomes its full stop)|n|the full stop|
H.14|It just isn't automatic|E|NOT AUTOMATIC. completes the card (AFFORDABLE. NOT AUTOMATIC.); the line under it becomes the HUD counter's rule|n|the counter moves to the HUD|
2.01|Today, that counter would|E|the counter lands big on 811,000,000 and then settles top right as the HUD counter (TODAY · 2026); small WORLD BANK 2026|y|the counter's last digit|TD
2.02|One person in ten|E|a row of ten upright figure glyphs, one of them lit gold: 1 IN 10|y|the lit figure|
2.03|Each of them lives on|M|the lit figure's hand opens: three coins seen from above on a woven cloth: $3 A DAY|y|the three coins|
2.04|Not three dollars in|M|beat: a cheap-price sign slides in beside the coins and is struck through: NOT "CHEAP-COUNTRY" DOLLARS|n|the coins|
2.05|What three dollars buy|M|the same three coins now lie at YOUR place (a yellow sleeve beside them): card $3 A DAY = WHAT $3 BOUGHT IN THE U.S. IN 2021 (WORLD BANK, 2021 PRICES)|n|the coins split|
2.06|For food, water, soap|E|the three coins split into five small icons, one per word: bread · water drop · soap · bus ticket · exercise book; each takes a share of the coins|y|the icons|
2.07|For everything|M|beat: the five icons squeeze back into the three coins; the coins are gone; IT DOES NOT REACH|n|one coin of light|
2.08|Now picture money arriving|S|a Kenyan village lane at dusk (shop, tailor's awning, a field edge; NOT the thumbnail street): one coin of light arrives in a woman's phone at a doorway|y|the coin|
2.09|When cash reached poor|M|the coin travels as a gold path through the village: shop → tailor → farmer → back to the shop, each stop lights; tag KENYA|y|the gold loop|*
2.10|The whole village economy|E|the loop multiplies: $1 SENT → ≈ $2.50 OF LOCAL ACTIVITY (EGGER ET AL., ECONOMETRICA 2022) as a bar that grows from 1 to 2.5|y|the bar|
2.11|So if cash works, and|E|the question: WHY HASN'T IT BEEN SENT? ("sent" warm); the coin hangs over an empty space|y|the empty space becomes a map|
3.01|Because first, you have|M|CHAPTER CARD 1 OF 5 · FIND (cyan, sign: a scan ring); the chapter strip appears top left under the tag|y|the scan ring|K
3.02|One country has already|E|outline map of West Africa (no flags), the narrow strip of TOGO lights up under the scan ring; label TOGO · WEST AFRICA|y|Togo's outline|
3.03|When the pandemic hit|M|tag TOGO · 2020; an empty register (a ruled book, every line blank) opens out of Togo's outline: NO LIST OF THE POOREST|y|the blank lines|TD
3.04|So Togo built a cash|E|ten day tiles fill one by one: NOVISSI · BUILT IN 10 DAYS (IMF F&D 2022)|y|the tenth tile|
3.05|Money went straight to|S|the tiles become phones across Togo's outline; a coin of light drops into each phone|y|one phone|
3.06|Then its government and|E|from above: a satellite strip of roofs (tin = steel, thatch = gold); cyan dots of phone traces rise from the roofs; both merge into a poverty map of cells; SATELLITES + PHONE DATA → MACHINE LEARNING (AIKEN, BLUMENSTOCK ET AL., NATURE 2022)|y|the poverty map|*
3.07|In one round, the machine|E|a cyan scan line selects the poorest cells; coins drop only into those: ONE ROUND: 140,000 PEOPLE CHOSEN BY THE MACHINE ALONE (GIVEDIRECTLY, 2020)|y|the selected cell|
3.08|Togo's digital minister led|E|name card CINA LAWSON · LED TOGO'S DIGITAL CASH PROGRAM; a 16:9 frame opens beside it (the clip)|y|the 16:9 frame (openFn)|
C1||C|CLIP C1 Cina Lawson (ORIGINAL FOOTAGE · lower third CINA LAWSON / LED TOGO'S DIGITAL CASH PROGRAM); fallback QUOTE CARD: "I think it's really important for African countries to have their local teams of data scientists." · WEF, 23 JAN 2025|y|pull into the payment counter|
3.09|In all, the system paid|E|a payment counter rolls to >920,000 PEOPLE PAID IN ALL (CEGA 2021)|y|the counter plate|
3.10|It wasn't flawless|M|beat: a hairline crack runs through the plate|n|the crack|
3.11|It still left out poor|E|three bars MISSED POOR PEOPLE (SCHEMATIC, no numbers): PICKING POOR REGIONS (longest) · THE MACHINE · A FULL REGISTRY (shortest); MISSED FEWER POOR PEOPLE THAN GEOGRAPHIC TARGETING, MORE THAN A FULL REGISTRY WOULD (NATURE 2022)|y|the machine's bar|
3.12|If you had no phone|S|a figure without a phone stands dark at a doorway, the coins pass over it: NO PHONE, NO MONEY|y|the phones of the neighbours|
3.13|To find the poor, the|M|a phone's record strip (call and top-up lines, no names) unrolls into the cyan machine disc|y|the strip|
3.14|Who should hold data like|E|the question WHO SHOULD HOLD DATA LIKE THAT? ("hold" warm); the strip hangs between a lock and an open hand|y|the lock|
3.15|In this twenty fifty, the|S|SCENARIO · 2050: a village assembly under a lamp raises hands on the data rules; beside it a small server house in Lomé with a lock: OUR DATA, OUR RULES|y|the server screen|SC
3.16|The same kind of A.I.|M|the server's screen shows the live counter; dots across a map are counted one by one|y|the counter on the screen|
3.17|That's the number you|W|leitbild visit 2: the ring over the village street at dawn; the counter falls inside the ring (a call-back to the hook)|n|the ring's gold rim becomes a stream of money|A
3.18|But finding someone isn't|E|tag TODAY · 2026; a found dot (cyan) beside an empty coin socket: FOUND ≠ PAID|y|the empty socket|TD
3.19|And today, one stream|E|money flows as lines into poorer countries: a thin line ALL FOREIGN AID, next to it a much thicker line with no label|y|the thick line|
3.20|So who does|E|beat: the thick line's empty label slot pulses: ? (then HARD CUT)|n|the thick line at y 560|MR
4.01|Family|M|CHAPTER CARD 2 OF 5 · PAY (gold, sign: a coin); the thick line (same place, rhyme) gets its label FAMILY and ends in a phone in a village: MONEY RECEIVED|y|the phone|K
4.02|Migrants send home four|E|two bars: MIGRANTS SEND HOME ≈ 4× ALL FOREIGN AID ($704 BN vs. $174 BN, 2025 · WORLD BANK WDI; OECD)|y|the big bar becomes a coin|
4.03|But on a typical transfer|E|one dollar coin on its way: a slice of 6.36 ¢ breaks off into a FEES box: FEES: 6.36% ON A $200 TRANSFER · GLOBAL GOAL: UNDER 3% (IFAD, SENDING MONEY HOME 2026; DATA Q3 2025)|y|the coin|
4.04|Paying by phone could|M|the coin slides into a phone, the fee slice shrinks|y|the phone|
4.05|And it didn't take off|E|a world outline (no flags): a dim point labelled SILICON VALLEY|y|the world outline|
4.06|It took off in Kenya|E|three points light on the same outline: M-PESA · KENYA | UPI · INDIA | PIX · BRAZIL (type only, no logos)|y|the Kenya point|
4.07|In this twenty fifty, sending|M|SCENARIO · 2050: a phone sends a text bubble and a money bubble side by side, both with the same tiny price tag|y|the money bubble|SC
4.08|So here's the plan: find|E|THE PLAN builds word by word: FIND → PAY → FLOOR; under FLOOR a plank of light under a row of figures, a ladder stands on it|y|the plan|*
4.09|The finding works|E|beat: FIND gets a gold tick|n|the tick|
4.10|The paying works|E|beat: PAY gets a gold tick; FLOOR stays dashed (open)|n|the figures on the plank|
4.11|This channel exists for|S|SUBSCRIBE 1: a long row of people in warm light on the plank, the one-in-ten figure among them|y|the row|
4.12|Want that too|S|beat|n||
4.13|Then subscribe|S|beat: a quiet subscribe light (no logo)|n|the dashed floor|
5.01|So who pays for the|M|CHAPTER CARD 3 OF 5 · FLOOR (cream-gold, sign: a plank); the dashed floor plank with a blank price tag|y|the price tag|K
5.02|Economists have done the|E|a field of 100 figures, the poorest below a line get coins; only 1 stays lit: TARGETED CASH → EXTREME POVERTY DOWN TO ≈ 1 IN 100 (SAHOO, BLUMENSTOCK ET AL. 2026)|y|the one lit figure|
5.03|One of the economists behind|E|name card JOSHUA BLUMENSTOCK · UC BERKELEY · CO-AUTHOR OF THE COST STUDY; a 16:9 frame opens|y|the 16:9 frame (openFn)|
C2||C|CLIP C2 Joshua Blumenstock, REAL VOICE, audio only (The Borgen Project Podcast, 21 Dec 2025): SPEAKER SHOT: the 16:9 frame of 5.03 folds flat into a gold voice line that his real voice writes from left to right (loudness envelope of the cut, a voice light at the write head), the name card of 5.03 stays (JOSHUA BLUMENSTOCK · UC BERKELEY · CO-AUTHOR OF THE COST STUDY), tag AUDIO: THE BORGEN PROJECT PODCAST · 21 DEC 2025; subtitles "It's not prohibitively expensive to address, but it's something that's (like) very politically and institutionally difficult."|y|pull into the price block|
5.04|The study's number is for|E|a block $304 BN A YEAR AT THE OLD $2.15 LINE (SAHOO ET AL. 2026)|y|the block|
5.05|Scaled up to today's line|E|the block grows +64 % → ≈ $500 BN A YEAR AT TODAY'S $3 LINE · OUR ESTIMATE (+64% AS IN THE STUDY'S 34 COUNTRIES)|n|the block|
5.06|That sounds huge|M|beat: the block towers over a tiny you (yellow coat)|n|the block shrinks|
5.07|It's still less than half|E|the block shrinks into a huge field of the world economy (1,000 cells); its share: ≈ 0.46% OF WORLD GDP; the hook's coin sliver returns|y|the field|
5.08|And yet, rich countries just|E|aid as a steel bar that drops: AID 2025: −23% · BIGGEST DROP EVER RECORDED (OECD, PRELIMINARY, APR 2026) (amber edge, no red)|y|the bar|
5.09|This year, aid is set|E|beat: a second, dashed drop: 2026: ANOTHER −7% EXPECTED (OECD, JUNE 2026)|n|the dashed drop|
5.10|The rich countries' own club|E|quote type OECD: "THESE CUTS REFLECT POLICY CHOICES" (JUNE 2026); "choices" warm|y|the bar|
5.11|In this future, the cuts|M|SCENARIO · 2030: the bar stops falling and holds; a 2030 marker|y|the 2030 marker|SC
5.12|The counter stops rising|M|the HUD counter comes down into the picture big, its last digits stop ticking up|y|the counter|
5.13|Once the floor is paid|M|the floor plank locks under the counter; the digits tumble down fast|n|the digits|
5.14|By the mid-thirties, it's|E|SCENARIO · 2035: the counter lands on ≈ 405,000,000; a bar halves: HALVED|y|the half bar|SC *
6.01|But most of the poverty|E|CHAPTER CARD 4 OF 5 · LADDER (steel-gold, sign: three rungs); a long falling line with a tiny cash coin beside it: NOT CASH|y|the falling line|K
6.02|So what did end it|E|the question WHAT DID END IT? + COULD A.I. TAKE THAT AWAY? (cyan for A.I.)|y|the question|
6.03|Growth|M|GROWTH in big serif; three rungs of light rise out of the line|y|the rungs|
6.04|In your lifetime, more than|E|two bars 1990: 2.3 BN → 2026: 811 M (WORLD BANK); an outline map highlights East and South Asia|y|the map|
6.05|The World Bank credits broad|E|the World Bank line as type: "LARGELY DRIVEN BY ROBUST, BROAD-BASED ECONOMIC GROWTH IN EAST ASIA AND SOUTH ASIA"; small factory and office icons on the map|y|the jobs icons become rungs|
6.06|That's the strongest objection|M|the plan FIND → PAY → FLOOR returns; an OBJECTION tag lands on FLOOR|n|the plank|
6.07|Cash can stop people from|E|THE FLOOR: a small figure falls and the plank catches it: CASH = A FLOOR|y|the plank|
6.08|Growth is the ladder that|E|THE LADDER rises from the plank; a whole country outline climbs its rungs: GROWTH = A LADDER|y|the bottom rung|*
6.09|And A.I. could saw off|E|a cyan line cuts through the bottom rung|y|the cut|
6.10|India's former central bank|E|name card RAGHURAM RAJAN · FORMER GOVERNOR, RESERVE BANK OF INDIA; the India outline, the rungs labelled SERVICES|y|the rungs|
6.11|He also sees what's coming|E|beat: the services rungs flicker cyan; a 16:9 frame opens|n|the 16:9 frame (openFn)|
C3||C|CLIP C3 Raghuram Rajan (ORIGINAL FOOTAGE · lower third); fallback QUOTE CARD: "AI is coming for service jobs across the world, which means all of us have to adapt." · VOXDEV, 10 MAR 2026|y|pull into the ladder|
6.12|He isn't against A.I|M|beat: the Rajan card returns small: NOT AGAINST A.I.|n|the ladder|
6.13|But the lowest rung, routine|E|the bottom rung labelled ROUTINE WORK FOR RICH COUNTRIES dissolves into cyan; quote RAJAN & LAMBA: "CODING SWEATSHOPS DON'T STAND A CHANCE AGAINST AI"|y|the gap|
6.14|So if A.I. takes the|E|the ladder without its bottom rung; a figure on the plank reaches up into the gap: HOW DOES ANYONE CLIMB OUT? (then HARD CUT)|y|the plank at y 760|MR
7.01|Not with a floor alone|E|the plank alone (same place, rhyme), a figure on it: NOT WITH A FLOOR ALONE|y|the plank|
7.02|The critics are right: a|E|beat: FLOOR ≠ LADDER|n|the ladder|
7.03|But growth alone won't get|E|a ladder alone, too short to reach a 2050 line high above|y|the 2050 line|
7.04|Even if growth doubled for|E|WORLD BANK BEST CASE: GROWTH 2× THE LAST 25 YEARS → ONLY CLOSE TO THE 3% GOAL BY 2050 (PPP REPORT 2026): a line falls towards a 3 % goal line and only nears it at 2050|y|the goal line|
7.05|And the floor feeds the|E|plank and ladder together: coins from the plank climb the rungs (the Kenya loop returns: ×2.5)|y|the rungs|*
7.06|In this twenty fifty, the|S|SCENARIO · 2050: an engineering room in Nairobi / Lagos at night, screens, upright engineers; the ladder's rungs become the screens' rows|y|the screens|SC
7.07|Local engineers train A.I.|M|a cyan machine disc on the screens listens; labels SWAHILI · YORUBA|n|the disc|
7.08|Farmers and shopkeepers ask|S|a farmer in a field at dawn sends a voice note (gold waveform) to the cyan disc; a shopkeeper under an awning|y|the waveform|
7.09|Today, that's a hope|E|tag TODAY · 2026: KENYA, 640 SMALL BUSINESSES, A.I. MENTOR: NO GAIN ON AVERAGE (OTIS ET AL., MANAGEMENT SCIENCE 2026) as a flat bar at zero · FARMER TRIAL IN 600 KENYAN VILLAGES: RESULTS DUE 2027 (IFPRI)|y|the zero line becomes the plank|TD
8.01|So who pays where countries|E|the plank with its blank price tag returns: THE FLOOR · WHO PAYS? (the chapter strip lights FLOOR again)|y|the price tag|
8.02|The poorest countries would need|E|a country's economy as a block, a sixth cut out: THE POOREST COUNTRIES WOULD NEED ≈ 16% OF THEIR OWN GDP (SAHOO ET AL. 2026)|y|the sixth|
8.03|They can't pay for this|M|beat: the sixth is too heavy, the block tips|n|the sixth slides away|
8.04|That's what makes it a|M|the sixth slides onto a long table of rich-country silhouettes: A DECISION|y|the table|
8.05|Then there's interest|E|a coin stream flows OUT of a poor country's block to a lender: INTEREST|y|the stream|
8.06|Developing countries pay about|E|two rate lines (RICH-COUNTRY RATES low, DEVELOPING COUNTRIES high); the gap fills: EXTRA INTEREST ≈ $500 BN A YEAR (UNCTAD, A WORLD OF DEBT 2026; COMPARISON: OUR CALCULATION)|y|the gap block|
8.07|That's roughly the price of|E|the $500 BN interest block slides next to the $500 BN floor block: SAME SIZE|y|the two blocks|*
8.08|Every year|E|beat: the pair repeats along a strip of years|n|the strip|
8.09|Barbados's prime minister has|E|name card MIA MOTTLEY · PRIME MINISTER OF BARBADOS; Barbados outline; a 16:9 frame opens|y|the 16:9 frame (openFn)|
C4||C|CLIP C4 Mia Mottley (ORIGINAL FOOTAGE · lower third); fallback QUOTE CARD: "Our mission first and foremost is to stop poor people from being poor and to remove injustice wherever it exists to create opportunities for people." · EU DEBATES, 24 SEP 2026|y|pull into the interest stream|
8.10|In this twenty fifty, poor|M|SCENARIO · 2050: the interest stream turns round and flows into the floor plank: FAIR RATES|y|the plank|SC
8.11|The floor can even help|E|a forest canopy grid (Indonesia outline): villages with cash lose fewer trees: INDONESIA: ≈ 30% LESS FOREST LOSS IN VILLAGES WITH CASH TRANSFERS (FERRARO & SIMORANGKIR 2020)|y|the canopy|
8.12|In Mexico, the opposite happened|E|beside it the Mexico grid loses more: MEXICO: THE OPPOSITE (ALIX-GARCIA ET AL. 2013)|n|the canopy|
8.13|So in this future, forests|M|SCENARIO · 2050: a forest edge with its own ring of protection light, separate from the plank: FORESTS GET THEIR OWN PROTECTION|y|the forest's ring becomes the world map|SC
9.01|By twenty forty, the counter|E|CHAPTER CARD 5 OF 5 · PEACE (white-gold, sign: two open hands); SCENARIO · 2040: the counter at ≈ 1 IN 100; a world map of few remaining dots|y|the dots|K SC
9.02|Who's left|M|beat: the remaining dots pulse|n|the dots|
9.03|Almost all of them live|E|the dots cluster in shaded zones (war / no working state; no flags, no borders drawn hot)|y|the shaded zones|
9.04|Today's trend already points|M|tag TODAY · 2026: the same map today, the dots drift towards the zones|n|the dots|TD
9.05|By the end of this decade|E|100 cells, 87 lit: BY 2030: 87% OF THE EXTREME POOR IN SUB-SAHARAN AFRICA OR FRAGILE/CONFLICT STATES (WORLD BANK 2026)|y|the cells|
9.06|Where states are weakest, lists|M|three icons: a broken state pillar · the empty register (from Togo) · a phone with no signal|y|the no-signal phone|
9.07|So how does a counter|E|the counter stuck on its last digits, flickering: HOW DOES IT REACH ZERO IN A WAR ZONE? (then HARD CUT)|y|the counter's frame|MR
9.08|Not with a machine|M|the cyan machine disc in the counter's place (rhyme), it dims: NOT WITH A MACHINE|y|the disc|
9.09|A.I. can't end a war|M|beat: the disc goes dark|n|the dark disc becomes a lamp|
9.10|That part is people, and|S|under one lamp two groups of upright people meet at a table, one hand reaches across: PEOPLE · PEACE|y|the lamp's pool of light|*
9.11|But where peace holds, the|M|the pool of light spreads; into it come the tools: the scan ring, a phone, a coin|y|the scan ring becomes a forecast|
9.12|In Nigeria, an A.I. flood|E|a river level chart: a cyan forecast line runs ahead of the river, gold payment dots land 2+ weeks before the peak: NIGERIA (KOGI) 2024 · A.I. FLOOD FORECAST + CASH · 3,250 OF ≈ 4,650 PAID 2+ WEEKS BEFORE THE PEAK (GIVEDIRECTLY, SELF-REPORTED)|y|the dots|TD
9.13|It was a small test, and|E|beat: the unpaid dots stay grey: CRITICS REPORT EXCLUSIONS (THE NEW HUMANITARIAN 2026)|n|the dots|
9.14|But most were|E|beat: the 3,250 dots glow|n|the dots rise into the ring|
10.01|So what has to happen for|W|leitbild visit 3 (the pointe): the ring over the village street, you look up; the hook's question returns|n|the ring's rim splits into five arcs|A
10.02|A machine that finds|E|THE BIG ANSWER: the ring as five arcs, each lights with its chapter sign: FIND (cyan scan ring)|y|arc 2|
10.03|A phone that pays|E|beat: PAY (coin)|n|arc 3|
10.04|A floor, at half a cent|E|beat: FLOOR · ½¢ PER $ (plank)|n|arc 4|
10.05|A ladder people build themselves|E|beat: LADDER (rungs)|n|arc 5|
10.06|And peace where there is|E|beat: PEACE (open hands); the five arcs close into the ring|n|the ring|*
10.07|The tools are the easy|E|FIND and PAY dim: THE EASY PART|y|the bright arcs|
10.08|The hard part is what|E|FLOOR, LADDER, PEACE glow: THE HARD PART: US|n|the word US|
10.09|Voters, to keep paying when|M|a voter (upright silhouette) at a budget sheet, the aid line on it held up: VOTERS|y|the sheet|
10.10|Rich countries, to lend at|M|a finance ministry table, a rate tag slides down: FAIR RATES|y|the tag|
10.11|Poor countries, to build systems|S|programmers in Lomé at screens, the map of Togo with every dot lit|y|the dots|
10.12|And all of us, to see|M|a label COST over a row of people flips to THE ONES BUILDING THE WAY OUT; the people lay the floor plank|y|the plank|
10.13|The first steps fit into|E|12 month tiles in a strip (no clock face): THE NEXT 12 MONTHS|y|the first tile|
10.14|Next year's budgets decide whether|E|tile: NEXT YEAR'S BUDGETS; the aid bar with the dashed −7 % ghost|y|the bar|
10.15|Tell your representatives it's a|M|you (yellow) send a short message: IT'S A CHOICE; the HUD counter ticks up in a ghost if the cut comes|y|the message|
10.16|If you send money home|E|two coins: FULLY DIGITAL ≈ 4.6% FEES vs. 7.3% (IFAD 2026); more reaches the family|y|the coins|
10.17|And when your country talks|E|the interest stream turns into floor planks: BACK FAIR RATES · 3.7 BN PEOPLE: MORE FOR INTEREST THAN FOR EDUCATION OR HEALTH (UNCTAD)|y|the plank glows into dawn|
11.01|Back to that day in|W|leitbild visit 4: the village street at dawn under the ring (wider and warmer than the hook)|n|the ring|A
11.02|The counter reads zero|W|beat: inside the ring the counter lands on 0|n|a TV frame|A
11.03|On the news, people are|S|a news frame: streets of Lomé and Lagos at dawn, people dancing (silhouettes, upright), place labels LOMÉ · LAGOS|y|the people|
11.04|Not because a gift arrived|M|a gift box sinks from the sky and dims: NOT A GIFT|y|the box opens to the people|
11.05|Because they built this|S|the builders walk into the light: Togo's data team, the Kenyan villagers, the Nigerian field workers (silhouettes)|y|the light|*
11.06|Ending poverty was affordable long|E|the KERNSATZ again: AFFORDABLE.|y|the full stop|
11.07|It was never automatic|E|NEVER AUTOMATIC.|n|the row|
11.08|This channel exists so that|S|SUBSCRIBE 2: a row of people at dawn, the last one on the counter lit|y|the row|
11.09|Want that too|S|beat|n||
11.10|Then subscribe|S|beat: subscribe light (no logo)|n|the desk|
11.11|Want to learn how films|M|a desk with sketches of this film's ring and counter (the making)|y|the sketch|
11.12|I will share my knowledge|M|beat|n||
11.13|The waitlist is in the|M|beat: PINNED COMMENT label|n|a window|
11.14|In Lomé, the team that|S|the control room in Lomé before dawn: the team at the big screen showing 0; one hand switches it off|y|the dark screen|
11.15|There's nothing left to count|S|the screen goes dark; through the window the morning comes up over the roofs|n|the window|
END||S|~15 s calm end picture: the window of the Lomé room, the sun's ring rising over the roofs, the dark screen below; left and right thirds free for the end cards|y||
"""
ROWS = []
for line in R.strip().splitlines():
    f = line.split('|'); f += [''] * (7 - len(f))
    ROWS.append((f[0], f[1] or None, f[2], f[3], f[4], f[5], f[6]))
CHUNKS = [('c01', 'H.01', 'LEAD', 'HOOK: the ring over the village street (thumbnail A), the same number on every screen, the counter, New Year countdown, ZERO (wow), first time in history, the question, TODAY: the counter jumps back up, more by 2030, the price tag ½ ¢, AFFORDABLE. NOT AUTOMATIC.'),
          ('c02', '2.01', 'B1', '811 M · 1 in 10 · $3 a day (coins, five icons) · Kenya: money arriving, the village loop, ×2.5 · why hasn\'t it been sent?'),
          ('c03', '3.01', 'B1', '1 OF 5 FIND: Togo map, empty register, 10 days, phones, satellites + phone data → map, 140,000, Lawson + CLIP C1, >920,000, missed fewer (schematic), no phone no money, phone records, who holds data? 2050 assembly + server, leitbild visit 2, found ≠ paid, the thick line (MR 1)'),
          ('c04', '4.01', 'B1', '2 OF 5 PAY: FAMILY (after MR 1), 4× aid, fees 6.36 %, phone, not Silicon Valley, Kenya/India/Brazil, 2050 text = money, THE PLAN find → pay → floor, subscribe 1'),
          ('c05', '5.01', 'B1', '3 OF 5 FLOOR: who pays, 1 in 100, Blumenstock + CLIP C2, $304 bn → ≈ $500 bn, 0.46 % of world GDP, aid −23 % / −7 %, policy choice, 2030 stops, 2035 halved'),
          ('c06', '6.01', 'B1', '4 OF 5 LADDER: not cash, growth, 2.3 bn → 811 m, World Bank quote, floor vs ladder, the saw, Rajan + CLIP C3, the bottom rung (MR 2)'),
          ('c07', '7.01', 'B2', 'not with a floor alone (after MR 2), growth alone too slow (World Bank best case), the floor feeds the climb, 2050 engineers + farmer voice note, today: no gain on average'),
          ('c08', '8.01', 'B2', 'the floor · who pays: 16 % of GDP, a decision, interest ≈ $500 bn = the floor every year, Mottley + CLIP C4, 2050 fair rates, forests (Indonesia / Mexico / own protection)'),
          ('c09', '9.01', 'B2', '5 OF 5 PEACE: 2040 ≈ 1 in 100, who\'s left, 87 %, weak states (MR 3), not with a machine, people and peace (wow), the Nigeria flood forecast'),
          ('c10', '10.01', 'B2', 'leitbild visit 3 + THE BIG ANSWER (five arcs close the ring), easy / hard part, voters, rich countries, poor countries, all of us, the next 12 months (budgets, representatives, digital remittances, fair rates)'),
          ('c11', '11.01', 'B2', 'leitbild visit 4: the counter reads zero, Lomé and Lagos dance, not a gift, they built this, KERNSATZ, subscribe 2, waitlist, the team switches the counter off, END 15 s')]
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
def is_end(ws, k):
    w = ws[k]['w']
    if re.search(r'[.?!]["”]?$', w) and not (ABBR.match(w) and k + 1 < len(ws) and ws[k + 1]['w'][:1].islower()): return True
    return k + 1 < len(ws) and ws[k + 1]['s'] - ws[k]['e'] > 2.0   # a clip slot follows (the lead-in ends on a colon)
def sentence_end(ws, s0):
    j = next(k for k, w in enumerate(ws) if abs(w['s'] - s0) < 1e-6); words = []
    while j < len(ws):
        words.append(ws[j]['w'])
        if is_end(ws, j): break
        j += 1
    return ' '.join(words), ws[j]['e'] if j < len(ws) else ws[-1]['e']
def main():
    st, TM = times(TF); dur = TM['duration']; prov = TM.get('provisional', False); ws = TM['words']
    a = [0.0] + [max(0, s - .35) for s in st[1:]]; b = a[1:] + [dur]
    L = [y - x for x, y in zip(a, b)]; span_s = sum(L)
    sec = {k: 0.0 for k in WGT}
    for r, l in zip(ROWS, L): sec[r[2]] += l
    share = sum(WGT[k] * v for k, v in sec.items()) / span_s * 100
    new = sum(1 for r in ROWS if r[4] == 'y'); wows = [r[0] for r in ROWS if '*' in r[6].split()]
    mrs = [r[0] for r in ROWS if 'MR' in r[6].split()]; ks = [r[0] for r in ROWS if 'K' in r[6].split()]
    ft = lambda x: f'{int(x // 60)}:{x % 60:04.1f}'
    starts = set(round(x, 3) for x in st); miss = []; prev_end = True
    for k, w in enumerate(ws):
        if prev_end and round(w['s'], 3) not in starts: miss.append((w['s'], w['w']))
        prev_end = is_end(ws, k)
    visits, prev = [], False   # consecutive A rows = one anchor visit
    for r in ROWS:
        isA = 'A' in r[6].split()
        if isA and not prev: visits.append(r[0])
        prev = isA
    anchors = [r[0] for r in ROWS if 'A' in r[6].split()]
    src = os.path.relpath(TF, CODE) if TF.startswith(CODE) else TF
    o = ['# Film 100 · "The Day Poverty Ends, in 2050" · shot list (binding, one row per sentence)', '',
         f'Generated by `tools/shots100.py` from `{src}`{" (PROVISIONAL timing from " + TM.get("source", "?") + " at ≈ 2.44 words/s; re-run when audio/timing.json lands)" if prov else " (real VO)"}, duration {dur:.1f} s. Edit the rows in the script, never this file. **Code anchors on row ids and phrases, never on seconds.**', '',
         '## 1 · Numbers (REGELN §13.2, computed before animating)', '',
         f'- **Explainer share (weighted EXPL 1 · MIX .5 · WELT 0 · SZENE 0 · CLIP 0): {share:.1f} %** over {ft(span_s)} (target 60-70 %; the ring over the village, the market square, Kenya\'s lane, the 2050 rooms and the people carry feeling, the graphics carry understanding).',
         '- Seconds by type: ' + ' · '.join(f'{NAME[k]} {v:.0f} s ({v / span_s * 100:.0f} %)' for k, v in sorted(sec.items(), key=lambda kv: -kv[1])),
         f'- Rows: {len(ROWS)} · new motifs: {new} · leitbild visits (THE ZERO RING over the village street, thumbnail A): {len(visits)} ({", ".join(visits)}; rows {", ".join(anchors)}) · wow moments (*): {len(wows)} ({", ".join(wows)}) · chapter cards (K, §13.12): {", ".join(ks)}.',
         f'- Hard cuts planned: {len(mrs)}, exactly at the three mid-roll points (right after {", ".join(mrs)}: the question ends, the picture cuts on a rhyming shape) = {len(mrs) / (span_s / 60):.2f} per minute. Every other boundary has a carrier out of the previous picture (§13.5a).',
         ('- **Sentences without a row (script changed, add rows!):** ' + ', '.join(f'{ft(s)} "{w}…"' for s, w in miss)) if miss else '- Every sentence start has a row.', '',
         '## 2 · Chunks (builders: docs/BRIEF-builders.md)', '', '| chunk | builder | from | start | length | explainer share | contents |', '|---|---|---|---|---|---|---|']
    idx = {r[0]: i for i, r in enumerate(ROWS)}; per = {}; perA = {}
    for k, (c, first, who, txt) in enumerate(CHUNKS):
        i0 = idx[first]; i1 = idx[CHUNKS[k + 1][1]] if k + 1 < len(CHUNKS) else len(ROWS)
        ln = sum(L[i0:i1]); sh = sum(WGT[ROWS[i][2]] * L[i] for i in range(i0, i1)) / ln * 100; per[who] = per.get(who, 0) + ln; perA.setdefault(who, a[i0])
        o.append(f'| {c} | {who} | {first}–{ROWS[i1 - 1][0]} | {ft(a[i0])} | {ft(ln)} | {sh:.0f} % | {txt} |'); print(f'{c} {who:4} {first:6} {ft(a[i0])} len {ft(ln)} share {sh:.0f} %')
    o += ['', 'Per builder: ' + ' · '.join(f'{k} {ft(perA[k])}–{ft(perA[k] + v)} ({ft(v)})' for k, v in per.items())]
    print('per builder', {k: round(v) for k, v in per.items()})
    o += ['', '## 3 · Shots', '', '| ID | Zeit | len | Satz | zeigt wörtlich | Typ | Motiv neu? | Träger → nächstes | flag |', '|---|---|---|---|---|---|---|---|---|']
    for i, r in enumerate(ROWS):
        sent = ('[' + r[0] + ']' if r[0] != 'END' else '[end screen]') if r[1] is None else sentence_end(ws, st[i])[0]
        o.append(f'| {r[0]} | {ft(st[i])} | {L[i]:.1f} | {sent} | {r[3]} | {NAME[r[2]]} | {"yes" if r[4] == "y" else "no (beat)"} | {r[5]} | {r[6]} |')
    o += ['', '## 4 · Do not repeat (worlds and key images of earlier films, REGELN §9.4 / §13.7 / §14.3)', '',
          '- **#95 The Road to the Good 2050 (the road to the golden sunrise, the year counter, switch levers, price tags → YOUR BILL, the kitchen table seen from the side with a lamp, council / parliament):** our clock counts PEOPLE (not years), our leitbild is the RING over a village street (no road, no milestones, no levers); the $3 coins in 2.03–2.05 are seen from above on a cloth (never #95\'s kitchen-table set); "price tag" in H.12 is a coin sliver, never #95\'s hanging tag; no receipt / bill.',
          '- **#79 Your Life in 2050 If We Get AI Wrong (the night street walked through, the tower, the ladder in the street, the bench):** our LADDER is a flat explainer diagram standing on the FLOOR plank (chapter 4, rows 4.08 / 6.03–7.05 only, because the script says ladder and rung), never a ladder in a street or a world; no walk through a night street.',
          '- **#74 Your Life in 2050 If We Get AI Right (village scenes of the South: the well, the market, the solar village):** the village street is only the thumbnail leitbild (4 visits); Kenya 2.08 is one lane at dusk with a shop and a tailor\'s awning; no well, no solar panels on huts, no market stalls (the market SCREEN in H.05 is a square with one big screen).',
          '- **#81 (the glass door, the street of doors, the door counter):** no doors as motif; no counting gate. **#90:** no polling booth, no ballot box (10.09 is a budget sheet). **#103:** no arm of light, no loop. **#88 / #89 / #96 / #97 / #99 / #102:** no IMF sum, no dividend cheque, no Bolivia, no Kenya price finding (#96: only the multiplier is ours).',
          '- **Channel key images:** no clock face (time = the people counter and SCENARIO / TODAY tags), no monolith, no giant hand, no eye as the main object, no globe with flags; maps are outlines without flags or borders drawn hot.',
          '- **Channel bans:** robots, brains, matrix code, circuit boards, real logos (M-PESA / UPI / PIX / World Bank / OECD only as type), screenshots (rebuilt plates), faces (silhouettes, upright), red (aid cuts and conflict in amber edges / steel), party colours, AI images in the film (REGELN §14.3: everything from code).']
    open(os.path.join(CODE, 'docs', 'shots.md'), 'w').write('\n'.join(o) + '\n')
    print(f'{len(ROWS)} rows · explainer share {share:.1f} % over {span_s:.0f} s · ' + ' '.join(f'{k} {v:.0f}s' for k, v in sec.items()) + f' · new {new} · visits {visits} · timing {TF}')
    if miss: print('SENTENCES WITHOUT A ROW:', [(ft(s), w) for s, w in miss])
    tm = {r[0]: st[i] for i, r in enumerate(ROWS)}
    json.dump([{'id': r[0], 'phrase': r[1], 'type': r[2], 'flag': r[6], 't': tm.get(r[0])} for r in ROWS], open(os.path.join(CODE, 'data', 'rows.json'), 'w'))
if __name__ == '__main__': main()
