#!/usr/bin/env python3
"""Film 99 'Your Retirement in 2050 If We Get AI Right' · shot list, REGELN §13 (one picture per sentence, explainer share 60-70 %).
One row per sentence (clips and the end screen are rows too). Writes docs/shots.md with the numbers computed on the timing file and
data/rows.json (read by film.mjs). Re-run after every timing change or row edit:  python3 tools/shots99.py [timing.json]
Timing (first that exists): argv · $TIMING · code/audio/timing.json (the audio agent, real VO; placeholder clip slots until branch f99-clips).
Types: E = EXPL (pure explainer graphic: number, ranking, mechanism, comparison, name card, question) · M = MIX (graphic / type ON a scene object:
the envelope on the table, the hour ring round two people, the vault) · W = WELT (the leitbild: THE TUESDAY WALK under the golden sun, thumbnail A;
weight 0) · S = SZENE (a place, a human moment: the stairwell house, the bathroom, the care home, the club room; weight 0) · C = CLIP.
Weights (§13.2): E 1 · M .5 · W 0 · S 0 · C 0. Target 60-70 %.
Row format: id | phrase (first words of the sentence; found sequentially after the previous row) | type | shows literally | new motif (y / n = beat)
| carrier → next (an element of THIS picture that turns into a form of the next, §13.5a) | flag (A = leitbild visit, * = wow of the chunk,
MR = mid-roll point: HARD picture cut right after this row, P = PIECE card 'PIECE n OF 3').
Clip rows C3 / C2 / C1 / C4: full-frame ORIGINAL FOOTAGE (scenes/clips99.mjs); the timing file marks them as clip slots {id, start, end}."""
import json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__)); CODE = os.path.dirname(HERE)
ROOT = os.environ.get('F99ROOT', os.path.join(CODE, '..', 'skript')).rstrip('/') + '/'
def ok(f):
    try: return any(w['w'].lower().startswith('tuesday') for w in json.load(open(f))['words'])
    except Exception: return False
CANDS = [a for a in sys.argv[1:2]] + [os.environ.get('TIMING', ''), CODE + '/audio/timing.json', ROOT + 'audio/timing.json']
TF = next(f for f in CANDS if f and os.path.exists(f) and ok(f))
R = r"""
H.01|Your retirement in|W|THE LEITBILD = thumbnail A: night blue sky, a HUGE golden sun on the horizon; a park path runs toward us between round trees and low hills, a far city with warm windows; on the path, small, YOU (an older woman, white hair in a bun, yellow coat, a cane) arm in arm with THE CARER (indigo coat, dark hair in a bun, a bag), walking toward us; a step behind them a small disc-head machine (cyan ring) carries two grocery bags. Frame 0 reads like the thumbnail: RETIRED IN 2050 (big caps); it sinks as the spoken title rises word by word: Your retirement in 2050 (serif, "2050" gold) · IF WE GET A.I. RIGHT (caps)|y|the golden sun: the camera pushes into it, it becomes the round stairwell window of the house|A *
H.02|It's a Tuesday|S|THE STAIRWELL HOUSE (cutaway, morning): a three-storey city house opened like a doll's house; left the stairwell with a round window full of low gold sun, right your flat on the top floor (kitchen table, window, a coat hook); tag TUESDAY · 2050 · A SCENARIO|y|the camera glides to your flat|
H.03|You stopped working|S|in the flat: you (yellow cardigan-coat, white bun) at the window with a cup; on the hook by the door an old work bag hangs, dusty, unused|n|the camera tilts down the stairwell|
H.04|A machine carried your|S|the stairwell: the small disc-head machine climbs the stairs step by step with a box of groceries (bread, apples, a bottle), its cyan ring bobbing; it sets the box down at your door|y|the doorbell button beside your door|
H.05|Now the doorbell rings|S|close on your door: the bell button glows gold, two soft rings pulse out of it (accent on "rings", the chime); inside you turn your head|n|the machine at the door|
H.06|Not a robot|S|beat: the machine steps aside from the door and goes back down the stairs; small caps NOT A ROBOT|n|the door|
H.07|A person who comes|S|the door opens: THE CARER on the threshold (indigo coat, bag, upright), warm light from the stairwell behind her; under her a row of small gold Tuesday marks running back into the past: EVERY WEEK|y|the carer's bag|
H.08|She's paid well|M|a small pay slip slides out of her bag pocket and tilts toward us: CARE WORK · PAID WELL (no amount: scenario)|n|she sits down|
H.09|And she has time|M|she and you sit at the kitchen table; a thin gold ring draws itself slowly around the two of them (THE HOUR, motif 3): TIME FOR YOU|y|the table top|
H.10|Your pension came|M|on the table, between the cups: THE PENSION ENVELOPE (motif 1: cream paper, gold seal); a stamp lands on it: PAID IN FULL (the coin sound)|y|the envelope|
H.11|Like every month|E|the envelope multiplies backwards into a neat row of months JAN … DEC, each stamped PAID IN FULL|n|the row of envelopes becomes the city's windows|
H.12|In a world where|M|pull back out of the window: the city of 2050 in morning light, small disc-head machines at work everywhere (cranes, carts, rooftop fields), people walking; type WHO PAYS FOR YOUR OLD AGE? ("old age" warm)|y|the envelope in the window|
H.13|On paper, it|E|the envelope unfolds into a sheet of paper: a simple sum IN (paychecks) − OUT (pensions) whose total line stays empty: DOESN'T ADD UP|y|the IN line|
H.14|A machine earns no|E|the IN line becomes a row of workers, each with a pay slip that drops a coin into a PENSION box; among them a machine works too, it has no slip and its coin slot stays empty: NO PAYCHECK · NO CONTRIBUTIONS|y|the row of workers|
H.15|And by then, on|E|the ratio graphic: for every older person (one figure, left), the people of working age (20–64) stand on the right as whole and partial figures: CHINA 1.8 · GERMANY 1.7 · JAPAN 1.3 (one hue, direct labels); tag BY 2050 · UN PROJECTION; source UN WORLD POPULATION PROSPECTS 2024 · AGES 20–64 PER 65+|y|the working-age figures|
H.16|Fewer paychecks|E|beat: the pay slips over the working-age figures thin out|n|the older figures|
H.17|More pensions to|E|beat: envelopes stack up over the older figures; the balance tips|n|the stack of envelopes|
H.18|And yet the money|M|the stack of envelopes sinks into a vault door (THE PENSION FUND) which glows gold from inside|y|the vault door|
H.19|Because the fund that|E|the vault opens: inside, on a pedestal, a gold SLICE (motif 2) cut from a big cyan-rimmed disc = THE MACHINE ECONOMY (chips, data centers drawn as small cyan blocks on the disc); type YOUR PENSION FUND OWNS A PIECE OF THE MACHINES ("owns" gold)|y|push into the gold slice|*
1.01|That last part isn't|E|inside the slice: type THAT LAST PART · ISN'T FICTION|y|the HUD year|
1.02|It's already happening|E|the WHEN stamp (top right) rolls back from 2050 to TODAY; the slice stands on a real-looking ledger: TODAY|n|the ledger rows|
1.03|Take a guess|E|a ranked list of the biggest single stocks of JAPAN'S NATIONAL PENSION FUND (GPIF) with its top row covered by a gold "?" card; tag GPIF · ANNUAL REPORT FY2025 · AS OF 31 MAR 2026|y|the top row|
1.04|Toyota|E|beat: a TOYOTA bar slides toward the top row|n|the Toyota bar|
1.05|No|E|beat: it stops one place below; the top stays covered|n|the cover card|
1.06|The A.I. chipmaker|E|the cover flips: NVIDIA ¥3.62 TRILLION on top, APPLE ¥3.15 T, TOYOTA ¥2.42 T below (horizontal bars, one hue, zero line, direct labels); source GPIF ANNUAL REPORT FY2025, P. 104 · AS OF 31 MAR 2026|n|the Nvidia bar|
1.07|California's public workers'|E|outline of California (no flag); the CALPERS list slides up beside it (its top row covered)|y|the top row|
1.08|In its latest filing|E|the top row: NVIDIA $12.7 BN · APPLE $12.0 BN (two bars, one hue); source SEC 13F · AS OF 30 SEP 2026|n|the Nvidia bar becomes a disc|
1.09|The index funds in|E|many small retirement-account cards flow into two index-fund blocks; one card turns: YOURS?; the two blocks hold a wedge of the NVIDIA disc: ≈ 15 % (BLACKROCK 7.4 % · VANGUARD 7.3 %, type only, no logos); source NVIDIA PROXY STATEMENT · 12 MAY 2026|y|the Nvidia disc|
1.10|And Norway's pension|E|the NVIDIA disc again, a thin gold slice for NORWAY'S FUND: 1.08 % (END 2022) → 1.28 % (30 JUN 2026), barely wider; source NBIM HOLDINGS|y|the slice|
1.11|By this summer|E|the same thin slice; above it the dollar value counts up $3.9 BN → $61.8 BN (counter, 2 s); small: END 2022 → 30 JUN 2026|n|the slice|*
1.12|Quietly, the money|M|many small savings envelopes drift into one gold vault; inside the vault now: slices of the machine disc: OLD-AGE SAVINGS · OWNER OF A.I.|y|the vault|
1.13|Which means your|E|a balance: on the left a stack of pay slips fades away, on the right the retirement account rises: CAN GROW WHEN A.I. REPLACES PAYCHECKS|y|the fading pay slips|
1.14|Maybe the paychecks|S|one of the fading pay slips is in the hand of a young adult (indigo) standing beside you; you both look at it: YOUR OWN CHILDREN?|y|the slip|
1.15|But owning a piece|E|the slice (left) and the pension envelope (right) with a visible gap between them, nothing flows across: OWNING ≠ BEING PAID FROM IT|y|the envelope|
1.16|Your monthly check|E|the envelope's feed pipe runs down to a row of pay slips: YOUR MONTHLY CHECK RUNS ON PAYCHECKS|n|the pipe|
1.17|In America, nine out|E|ten coins drop into the SOCIAL SECURITY envelope, nine of them out of pay slips (gold), one from elsewhere (steel): 91 % FROM PAYROLL TAXES (2025); source SOCIAL SECURITY TRUSTEES REPORT, 9 JUN 2026|y|the trust fund|
1.18|On current projections|E|a tank gauge RETIREMENT TRUST FUND (OASI) drains along a time strip 2026 → 2032 and reaches empty: RUNS DRY ≈ 2032 · PROJECTION|y|the empty gauge|
1.19|Then checks shrink by|E|the check shrinks by a fifth: 100 % → 78 % PAYABLE (the cut fifth slides off in steel)|n|the small check|
1.20|And there are already|E|world total, two blocks of figures: PEOPLE 80+ 174 MILLION vs BABIES UNDER 1 130 MILLION (2026, one hue, direct labels); source UN WPP 2024, OWN CALCULATION|y|the 80+ block|
1.21|Laura Carstensen founded|E|name card LAURA CARSTENSEN · FOUNDING DIRECTOR, STANFORD CENTER ON LONGEVITY|y|the name card|
1.22|Her question|E|her question as type: HOW SHOULD LONGER LIVES CHANGE WORK AND RETIREMENT?; a 16:9 frame opens under it|n|the frame opens into the clip|
C3||C|CLIP C3 Laura Carstensen (ORIGINAL FOOTAGE, lower third, scenes/clips99.mjs)|y|the clip pulls back into the knot picture|
1.23|That's the knot|E|two lines from the left: OWNS THE MACHINES (gold, from the slice) and PAID FROM PAYCHECKS (cream, from the envelope) cross and tie into a knot in the middle|y|the knot|*
1.24|Your savings already|E|beat: the gold line lights back to the slice: YOUR SAVINGS · OWN A PIECE|n|the cream line|
1.25|But your public pension|E|beat: the cream line lights back to the envelope; the pay slips at its end flicker where machines stand beside them: YOUR PUBLIC PENSION · DEPENDS ON PAYCHECKS|n|the knot|
1.26|So what would it|E|the question over the knot: WHAT WOULD IT TAKE FOR THE MACHINES TO PAY INTO YOUR OLD AGE?; the envelope hangs in the knot's centre (960, 520)|n|HARD CUT on the envelope: same place, same size, it opens in 2.01|MR
2.01|Here's what it would|E|the envelope (same rect as before the cut) opens; three cards rise out of it, still blank|y|card 1|
2.02|Your retirement has to|E|card 1: NOT ONLY WAGES (the envelope gets a second feed beside the pay slips)|n|card 2|
2.03|Your pension has to|E|card 2: A FIXED, PROTECTED SHARE OF WHAT THE MACHINES PRODUCE (the gold slice with a lock)|n|card 3|
2.04|And care has to|E|card 3: CARE = WELL-PAID HUMAN TIME (the hour ring around two figures)|n|the three cards|
2.05|It's co-ownership|E|the three cards fold into one share certificate: A.I. ECONOMY · OWNER: EVERYONE · CO-OWNERSHIP|y|the certificate|
2.06|What your pension fund|E|the vault of H.19 again; three stamps land on its door one by one: FIXED · PROTECTED · FOR EVERYONE|y|the vault door|
2.07|And it means your|S|a young adult (indigo) carries a heavy bundle on the back (YOU, older, sits on it lightly as a small yellow figure); part of the weight slides over to a machine walking beside: NOT ALONE|y|the bundle|
2.08|Sounds like a fantasy|E|question type SOUNDS LIKE A FANTASY?; behind it an empty frame for three puzzle pieces|y|the empty frame|
2.09|Most of the pieces|E|a flat world (dots, no flags, no outlines of borders) where small gold lights come on in a few places: MOST OF THE PIECES ALREADY WORK|y|the lights|
2.10|The trick is fitting|E|three empty piece outlines in a row; the HUD shows PIECES ○ ○ ○|n|piece 1 outline|
2.11|In New Zealand, everyone|E|PIECE 1 OF 3 · A PENSION FOR EVERYONE (chapter card); the outline of New Zealand (no flag), a mailbox with the envelope: AT 65 · IF YOU LIVED THERE LONG ENOUGH; source WORK AND INCOME NZ|y|the envelope|P
2.12|No questions about|E|beat: two form boxes INCOME? ASSETS? are crossed out|n|the mailbox|
2.13|Mexico pays a pension|E|the outline of Mexico (no flag): every figure over 65 gets the envelope: EVERYONE 65+|y|the envelope|
2.14|It's in the constitution|E|a constitution sheet (rebuilt): ARTICLE 4 · PENSION FOR EVERYONE 65+ · SINCE DEC 2024; source DOF, 2 DEC 2024|n|the sheet|
2.15|So it doesn't matter|S|two figures side by side: one beside a machine that took their job, one helping a parent; both get the envelope|y|the envelopes|
2.16|But who pays for|E|question WHO PAYS FOR IT WHEN PAYCHECKS SHRINK?; piece 1 drops into its slot|n|piece 2 outline|
2.17|Bolivia found one|E|PIECE 2 OF 3 · A FIXED SHARE (chapter card); outline of Bolivia (no flag), a gas flame|y|the flame|P
2.18|It turned gas money|E|coins fall from the flame into envelopes: A FIXED SHARE OF GAS MONEY → A PENSION FOR EVERYONE 60+ (RENTA DIGNIDAD, LAW 3791, 2007)|n|the coins|
2.19|Within a few years|E|10 figures, 9 lit gold: 9 OF 10 OLDER BOLIVIANS · ≈ 1 % OF THE ECONOMY; source HELPAGE INTERNATIONAL · UN|y|the flame|
2.20|But the gas is|E|the flame shrinks: GAS EXPORT REVENUE −35 % (JAN–SEP 2025); source CORREO DEL SUR|n|the envelope|
2.21|And the latest pension|E|beat: on the envelope a tag 2026 RAISE ?|n|the tag|
2.22|Paid with foreign loans|E|a loan contract slides under the envelope: PAID WITH A FOREIGN LOAN · SENATE APPROVED 17 SEP 2026|n|the contract|
2.23|A fixed share works|E|piece 2 drops into its slot with a gold tick: A FIXED SHARE WORKS|n|the slice of the flame|
2.24|But a share of|E|the fixed slice of a shrinking flame shrinks with it until only its hollow wedge outline is left (centre 960, 500): RUNS OUT WITH IT|n|the hollow wedge (seam c04 → c05)|
2.25|What's missing is a|E|the hollow wedge fills from a big cyan-rimmed disc that grows behind it (the machine economy): PIECE 3 OF 3 · SOMETHING THAT GROWS (chapter card)|y|the growing disc|P
2.26|Public pension funds are|E|two vault doors (callback 1.06/1.08: GPIF, CALPERS) each take a slice of the disc: ALREADY BUYING IT|n|the slices|
2.27|Canadian teachers' and|E|a data center under construction (cyan blocks, cranes) and a lab building WITHOUT a name; coins from two pension vaults flow into both: CANADIAN PUBLIC PENSIONS · DATA CENTERS · AN A.I. LAB; source CP24, 3 JUL 2026 · GOODWIN, 5 SEP 2025|y|the data center blocks|
2.28|When the machines grow|E|the disc grows, the pension slice grows with it|n|the slice|
2.29|But nothing locks that|E|an open lock hangs beside the slice; nothing holds it|n|the slice|
2.30|A crash can shrink|E|the disc jolts and shrinks (steel, no red), the slice with it|n|the slice|
2.31|And it doesn't reach|E|light from the slice falls on only a few figures in a crowd below; most stay dark|n|piece 3 outline|
2.32|Put the pieces together|E|the three pieces fly together into one round seal|n|the seal|
2.33|A pension for everyone|E|the seal reads FOR EVERYONE + A FIXED SHARE + OF SOMETHING THAT GROWS, each part lighting on its word|n|the seal on the envelope|
2.34|That's the pension of|M|the seal presses onto the pension envelope: THE PENSION OF A GOOD 2050 ("good" gold)|n|the envelope becomes one half of a circle|*
2.35|And money is only|E|the envelope is one half of a circle (MONEY); the other half is empty|y|the empty half|
2.36|The other half arrives|S|a bathroom in 2050, morning light: a bathtub with a grab rail, you (yellow robe, white bun) sitting on its rim, unable to get up alone|y|the doorway|
2.37|Who helps you then|S|beat: the empty doorway; caps WHO HELPS YOU THEN?|n|the doorway|
2.38|A robot|S|a disc-head machine rolls into the doorway, cyan ring, a question mark; the tub's rounded rim lies at y 640|n|HARD CUT on the tub rim: it becomes the handrail of the care-home corridor at the same height|MR
3.01|Care homes in Japan|S|a care-home corridor in Japan (handrail at y 640, sliding doors): three care machines (disc heads on bases, cyan) stand in the corridor; tag JAPAN · A CARE HOME · 2016–2020|y|the three machines|
3.02|Anthropologist James Wright|E|name card JAMES WRIGHT · ANTHROPOLOGIST · AUTHOR OF "ROBOTS WON'T SAVE JAPAN"; a 16:9 frame opens|y|the frame opens into the clip|
C2||C|CLIP C2 James Wright (ORIGINAL FOOTAGE, lower third)|y|the clip pulls back into the corridor|
3.03|More work, not less|S|the corridor: a carer kneels to plug in a machine, another carries its cable; caps MORE WORK, NOT LESS|n|the machines|
3.04|When the trial ended|S|the three machines in crates; caps KEPT: NONE (no amount of time; the trial was six weeks)|n|the empty corridor|
3.05|But in other Japanese|E|another home, schematic: sensors on the ceiling and a lift aid do tasks; the row of staff figures gets longer: STAFF NUMBERS GREW; source LEE, IIZUKA & EGGLESTON · LABOUR ECONOMICS 2025|y|the lift aid|
3.06|The dividing line is|E|a vertical gold line splits the frame in two|y|the line|
3.07|Machines lift, carry|E|left half: a lift aid lifts, a disc-head machine carries a box, a third keeps a ledger (cyan): LIFT · CARRY · KEEP THE RECORDS|n|the right half|
3.08|People give time|W|the right half opens into THE LEITBILD: the carer arm in arm with you under the golden sun, the hour ring around them: PEOPLE GIVE TIME ("time" gold); the line dissolves into the path|y|the park|A *
3.09|This channel exists for|W|SUBSCRIBE 1: the leitbild park wide: many pairs walking under the sun, everybody, not a few|n|the walkers|A
3.10|Want that too|W|beat: the pairs walk on|n|the light|A
3.11|Then subscribe|W|beat: a subscribe light (no logo) glows by the path|n|one empty bench at the window|A
3.12|And in old age|S|an empty armchair at a window at dusk, one cup; nobody comes|y|the window|
3.13|Loneliness is linked to|E|a row of 100 small marks fills at an even pace: ≈ 100 DEATHS EVERY HOUR · LINKED TO LONELINESS; source WHO, 30 JUN 2025|y|the row of marks|
3.14|So who gives that|E|question WHO GIVES THAT TIME TODAY?; an empty hour ring|n|the ring|
3.15|America is projected to|E|hero number +847,300 HOME CARE AIDES · #1 OF ALL JOBS · PROJECTION 2025–2035; source BLS via O*NET|y|the number|
3.16|Median pay: under|E|a pay slip: MEDIAN PAY $35,800 A YEAR (2025); source O*NET / BLS|n|the pay slip|
3.17|Ai-jen Poo leads|E|name card AI-JEN POO · PRESIDENT, NATIONAL DOMESTIC WORKERS ALLIANCE|y|the name card|
3.18|She warned the|E|tag U.S. SENATE · SPECIAL COMMITTEE ON AGING · 12 DEC 2024 (only if C1 is the Senate clip; else the source of clips_cfg C1); a 16:9 frame opens|n|the frame opens into the clip|
C1||C|CLIP C1 Ai-jen Poo (ORIGINAL FOOTAGE, lower third)|y|the clip pulls back into the pay slip|
3.19|Can we afford to|E|question CAN WE AFFORD TO PAY THEM WELL? over the pay slip|n|the hour ring|
3.20|Care can't be sped|E|two lanes: a gadget runs faster and faster; beside it the hour ring closes at the same calm pace: AN HOUR OF COMPANY · STILL AN HOUR|y|the two lanes|
3.21|So it gets pricier|E|two schematic lines from one start: CARE (up) vs MOST OTHER THINGS (down); tag SCHEMATIC · BAUMOL EFFECT; source CELEBI ET AL., 2025|y|the care line|
3.22|That's why a share|E|the gold slice of the machine disc pours into the carer's pay slip: A SHARE · BELONGS IN CARE|y|the slice|
3.23|If A.I. makes almost|E|price tags of goods shrink; the hour ring stays and glows: THE ONE THING IT CAN'T GIVE US|n|the hour ring|*
3.24|Money isn't the only|E|the coin rolls out of frame; the hour ring stays|n|the ring becomes the lamp of a club room|
3.25|In Vietnam, neighbors run|S|a club room in Viet Nam at evening, one warm lamp: older people sitting together, one pours tea; tag VIET NAM; small: THOUSANDS OF CLUBS · OLDER PEOPLE LOOK AFTER EACH OTHER; source HELPAGE · WORLD BANK|y|a window of the room|
3.26|Nguyen Thi Tuyen was|S|a small house; one older woman (indigo, NOT yellow) alone at her table; name card NGUYEN THI TUYEN · 78 · LIVING ALONE WITH PARKINSON'S; source WORLD BANK, 2024|y|her door|
3.27|Volunteers from her club|S|volunteers come in: three small vignettes appear one by one: BATHING (a towel) · THE HOUSE (a broom) · HER MEDICINE (a pill box)|n|the three vignettes|
3.28|Her daughter called them|E|quote type "LIKE OUR FAMILY MEMBERS." · NGUYEN THI HIEN, HER DAUGHTER · WORLD BANK, 2024|y|the quote|
3.29|Vietnam now plans twelve|E|outline of Viet Nam (no flag), gold dots spread: +12,000 CLUBS BY 2035; source STATE PLAN 1 AUG 2025 · HELPAGE|y|the dots|
3.30|No machine can do|S|outside a lit door a disc-head machine waits with a box; the warmth is inside|n|the lit door|
3.31|It asks for our|M|the hour ring around a family table: OUR OWN TIME|y|the table|
3.32|From sons as much|S|a father and his adult son wash the dishes, the grandmother tells a story at the table|n|the plates become slices: the A.I. economy disc|
4.01|So who pays|E|the A.I. ECONOMY disc (cyan rim) cut into slices; question WHO PAYS?|y|the slices|
4.02|The owners of the|E|the slices labelled OWNERS light up|n|the slices|
4.03|Their slice of the|E|the owners' slices narrow; a fixed gold slice for PENSIONS is cut out between them|n|the owners' slices|
4.04|Is that socialism|E|question IS THAT SOCIALISM?|n|the company sign|
4.05|No company changes hands|E|a company building with its sign; the owners stay in front of it: NO COMPANY CHANGES HANDS|y|the payroll sheet|
4.06|Companies would pay in|E|a payroll sheet: PENSION CONTRIBUTION · WORKERS, then a second line types itself: PENSION CONTRIBUTION · MACHINES (gold)|y|the two lines|*
4.07|And there's a tension|E|two pipes leave the company: one to today's retirees (old pipe, full), one to the new share tank (empty)|y|the pipes|
4.08|For years, today's retirees|E|the old pipe keeps paying today's retirees while the new tank fills slowly: FOR YEARS|n|two meters|
4.09|In that window, the|E|two pay meters run at once: THE BILL COMES TWICE|n|the meters|
4.10|There is no free|E|stamp NO FREE SWITCH; the camera pulls back to the A.I. economy disc (centre 960, 500, r 260)|n|the A.I. economy disc (seam c07 → c08)|
4.11|Then there's the objection|E|the A.I. economy disc with the pension slice; a hairline shimmer runs round it|n|the shimmer|
4.12|Is tying your retirement|E|a soap bubble (thin cream outline) closes around the disc and the slice: A BET ON A BUBBLE?|n|HARD CUT on the circle: the index disc at the same place and size|MR
4.13|It's a fair worry|E|the disc of AMERICA'S MAIN STOCK INDEX (S&P 500) at the bubble's place: A FAIR WORRY|y|the index disc|
4.14|About a third of|E|seven blocks of the index disc light up gold: 31 % IN 7 TECH GIANTS (one highlight, rest steel); source SPY HOLDINGS, 10 DEC 2026|n|the seven blocks|
4.15|If they fall, your|E|the seven blocks drop, the savings envelope on top of the disc drops with them|n|the drop|
4.16|This fall, Nvidia alone|E|a price line NVIDIA: $228 (30 SEP 2026) → $128 (11 DEC 2026): −44 % IN TEN WEEKS (one line, two labelled points); source YAHOO FINANCE|y|the falling line|
4.17|So the answer isn't|E|the slice shrinks back from the seven blocks: NOT EVERYTHING ON A.I.|y|the slice|
4.18|Spread the share across|E|the slice splits into many thin slices spread around the whole A.I. economy disc: THE WHOLE A.I. ECONOMY · NOT SEVEN COMPANIES|n|the spread share|
4.19|Lock it in, so|E|a lock closes over the spread share: LOCKED · NO PANIC SALES|n|the disc|
4.20|And keep a basic|E|a stone pedestal BASIC PENSION slides under the envelope: DOESN'T DEPEND ON MARKETS|y|the pedestal|
4.21|Then you're covered either|E|a balance on the pedestal: PAYCHECKS left, A.I. SHARE right, the envelope in the middle|y|the balance|
4.22|If A.I. disappoints|E|the A.I. side sinks, the paychecks side holds the envelope: IF A.I. DISAPPOINTS|n|the balance|
4.23|If A.I. takes the|E|the paychecks side sinks, the share side carries it: IF A.I. TAKES THE PAYCHECKS|n|the balance|
4.24|That's the version worth|E|the whole build (pedestal + balance + locked spread share) stands still and glows: WORTH PUSHING FOR ("pushing" gold)|n|the pedestal line becomes a path|*
5.01|How soon could this|E|question HOW SOON COULD THIS START?|y|the question|
5.02|Sooner than you'd|E|beat: SOONER THAN YOU'D THINK|n|the path|
5.03|Here's one possible|E|a path from TODAY to 2050 with three stops 2030 · 2035 · 2040; card ONE POSSIBLE PATH · SCENARIO|y|the 2030 stop|
5.04|Around 2030, before|E|SCENARIO · 2030: a law sheet A.I. SHARE → PENSIONS; beside it the trust-fund gauge of 1.18 still above empty (2032)|y|the law sheet|
5.05|For the first time|E|a machine drops a coin into the PENSION box (harvest of H.14: the empty slot fills): MACHINES PAY IN|y|the coin|*
5.06|By 2035, that money|E|SCENARIO · 2035: the coin lands on a home care aide's pay slip: PAID LIKE A SKILLED PROFESSIONAL|y|the pay slip|
5.07|And because the job|S|SCENARIO · 2040: a care home in Japan: lift aids do the lifting, many young carers sit with residents: +570,000 CARE WORKERS NEEDED BY 2040 (need: MHLW, 12 JUL 2024)|y|the care home window|
5.08|Economist Andrew Scott, co-author|E|name card ANDREW J. SCOTT · ECONOMIST · CO-AUTHOR, "THE 100-YEAR LIFE"; a 16:9 frame opens|y|the frame opens into the clip|
C4||C|CLIP C4 Andrew J. Scott (ORIGINAL FOOTAGE, lower third)|y|the clip pulls back into the TODAY card|
5.09|None of this has|E|the WHEN stamp returns to TODAY; card NEXT 12 MONTHS|y|the card|
5.10|Within twelve months, any|E|a shareholder meeting from above: a pension fund's voting card rises: VOTES FOR THE PEOPLE IT PAYS|y|the voting card|
5.11|Ask yours how it|S|you today (yellow coat, upright) write to your fund: HOW DO YOU VOTE?|y|the letter|
5.12|Any government can write|E|a draft law A FIXED SHARE FOR PENSIONS beside Bolivia's gas law of 2007 as its template|y|the law sheets|
5.13|Any town can start|E|a notice board: TIME BANK · GIVE AN HOUR, GET AN HOUR|y|the hour|
5.14|In St Gallen|E|ST. GALLEN, SWITZERLAND: an hours account +1 HOUR with the city's stamp: VOLUNTEERS 50+ · THE CITY GUARANTEES THE HOURS; source ZEITVORSORGE ST. GALLEN|n|the stamp|
5.15|And any of us|S|a hand at a phone, the neighbour at a lit window across the court; two siblings each take a half of the hour ring|y|the lit window|
6.01|Back to that Tuesday|S|THE STAIRWELL HOUSE again (same layout as H.02), morning; the WHEN stamp rolls to 2050|y|the stairs|
6.02|The groceries came up|S|the machine climbs the stairs with the box (same move as H.04)|n|the table|
6.03|Your pension came in|M|the envelope on the table, its line now in two parts: PAYCHECKS + A.I. SHARE · YOURS|y|the bell|*
6.04|The doorbell rings|S|the bell glows, the door opens: the carer|n|the carer|
6.05|She has an hour|M|the hour ring draws round the two of you: AN HOUR|n|the ring becomes the sun|
6.06|You walk to the|W|THE LEITBILD: you and the carer arm in arm on the park path under the golden sun, the machine with the bags a step behind (the full thumbnail A)|y|the meadow|A *
6.07|There are more birds|W|a flock of birds rises from the meadow and crosses the sun|n|the sky|A
6.08|The machines will carry|W|KERNSATZ line 1 in the sky: The machines will carry the weight.|n|line 2|A
6.09|Only people can carry|W|line 2: Only people can carry the time. ("time" gold)|n|the walkers|A
6.10|This channel exists for|W|SUBSCRIBE 2 over the leitbild (quiet type)|n|the type|A
6.11|Want that too|W|beat|n|the light|A
6.12|Then subscribe|W|beat: a subscribe light (no logo)|n|the type|A
6.13|Want to learn how|W|quiet type: HOW FILMS LIKE THIS ARE MADE|n|the type|A
6.14|I will share my|W|beat|n|the type|A
6.15|The waitlist is in|W|PINNED COMMENT (quiet, no logo, no button)|n|the path|A
END||W|END PICTURE 15 s: the leitbild wide, the pair small on the path walking away into the sun, birds; left and right thirds calm and free for the end cards|n|-|A
"""
ROWS = []
for line in R.strip().splitlines():
    f = line.split('|'); f += [''] * (7 - len(f))
    ROWS.append((f[0], f[1] or None, f[2], f[3], f[4], f[5], f[6]))
CHUNKS = [('c01', 'H.01', 'LEAD', 'HOOK: the Tuesday walk under the sun (thumbnail A), the stairwell house, groceries by machine, the doorbell, the carer (paid well, time for you), the pension in full, who pays?, doesn\'t add up, no paycheck no contributions, fewer than two (UN), the vault owns a piece of the machines'),
          ('c02', '1.01', 'B1', 'TODAY: not fiction; GPIF guess (Toyota? no, Nvidia), CalPERS, index funds ≈ 15 %, Norway\'s slice 1.08 → 1.28 %, $3.9 → 61.8 bn, old-age savings own A.I., can grow when A.I. replaces paychecks, your children'),
          ('c03', '1.15', 'B1', 'owning is not being paid: the check runs on paychecks (91 %), trust fund dry ≈ 2032, −a fifth, 80+ vs babies, Carstensen + CLIP C3, THE KNOT, what would it take? (MR 1) · the envelope opens: not only wages, a fixed protected share, care = well-paid time, co-ownership, fixed/protected/for everyone, not alone'),
          ('c04', '2.08', 'B1', 'fantasy? most pieces work somewhere; PIECE 1 a pension for everyone (New Zealand, Mexico, the constitution), who pays?; PIECE 2 a fixed share (Bolivia gas money, 9 of 10, ≈ 1 %, gas −35 %, foreign loan), runs out with it'),
          ('c05', '2.25', 'B2', 'PIECE 3 something that grows (pension funds buying, Canada data centers + a lab), grows/no lock/crash/not everyone; the pieces together: THE PENSION OF A GOOD 2050; the other half: the bath, a robot? (MR 2) · Japan care home + CLIP C2, more work, kept none, staff grew, the dividing line: machines lift, PEOPLE GIVE TIME (leitbild)'),
          ('c06', '3.09', 'B2', 'SUBSCRIBE 1 in the park; the armchair, loneliness 100/hour, who gives the time? +847,300 aides, $35,800, Ai-jen Poo + CLIP C1, can we afford it? an hour is an hour (Baumol), a share belongs in care, the one thing it can\'t give'),
          ('c07', '3.24', 'B2', 'money isn\'t the only answer: Vietnam clubs, Nguyen Thi Tuyen, volunteers, "like our family members", +12,000 clubs, no machine can, our time, sons and daughters · who pays: owners\' slice, socialism?, machines pay in like workers, the bill comes twice, no free switch'),
          ('c08', '4.11', 'B3', 'the objection: a bet on a bubble? (MR 3) · a fair worry: 31 % in seven giants, Nvidia −44 %, spread the share, lock it, a basic pension underneath, covered either way, worth pushing for'),
          ('c09', '5.01', 'B3', 'how soon? one possible path (SCENARIO): 2030 the law, machines pay in, 2035 aides paid like professionals, 2040 Japan finds its carers, Scott + CLIP C4 · TODAY, the next 12 months: fund votes, ask yours, Bolivia\'s rule, a time bank (St. Gallen), give time now'),
          ('c10', '6.01', 'B3', 'BACK TO TUESDAY 2050: the stairs, the envelope in two parts, the doorbell, an hour, THE WALK TO THE PARK (leitbild), birds, the KERNSATZ, subscribe 2, course line, the end picture (15 s)')]
WGT = {'E': 1.0, 'M': .5, 'W': 0.0, 'S': 0.0, 'C': 0.0}
NAME = {'S': 'SZENE', 'M': 'MIX', 'E': 'EXPL', 'W': 'WELT', 'C': 'CLIP'}
ABBR_NEVER = re.compile(r'^(U\.S\.|U\.N\.|St\.)$')            # never end a sentence ("U.S. Senate", "In St. Gallen")
ABBR = re.compile(r'^(A\.I\.)$')                               # ends one only before a capitalised word
def norm(s): return re.sub(r'[^a-z0-9]', '', s.lower())
def times(tf):
    TM = json.load(open(tf)); ws = TM['words']; clips = {c['id']: c for c in TM.get('clips', []) if c.get('kind', 'clip') == 'clip'}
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
    if not re.search(r'[.?!]["”]?$', w) or ABBR_NEVER.match(w): return False
    return not (ABBR.match(w) and k + 1 < len(ws) and ws[k + 1]['w'][:1].islower())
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
    new = sum(1 for r in ROWS if r[4] == 'y'); anchors = [r[0] for r in ROWS if 'A' in r[6].split()]; wows = [r[0] for r in ROWS if '*' in r[6].split()]
    mrs = [r[0] for r in ROWS if 'MR' in r[6].split()]; ks = [r[0] for r in ROWS if 'P' in r[6].split()]
    ft = lambda x: f'{int(x // 60)}:{x % 60:04.1f}'
    starts = set(round(x, 3) for x in st); miss = []; prev_end = True
    qspans = []
    for k, w in enumerate(ws):
        if prev_end and round(w['s'], 3) not in starts and not any(a0 <= w['s'] <= b0 for a0, b0 in qspans): miss.append((w['s'], w['w']))
        prev_end = is_end(ws, k)
    # anchor blocks (consecutive A rows = one anchor visit)
    visits, prev = [], False
    for r in ROWS:
        isA = 'A' in r[6].split()
        if isA and not prev: visits.append(r[0])
        prev = isA
    src = os.path.relpath(TF, CODE) if TF.startswith(CODE) else TF
    ph = sum(1 for c in TM.get('slots', []) if c.get('placeholder'))
    o = ['# Film 99 · "Your Retirement in 2050 If We Get AI Right" · shot list (binding, one row per sentence)', '',
         f'Generated by `tools/shots99.py` from `{src}` (real VO{f", {ph} PLACEHOLDER clip slots of 9.0 s: the real clips shift every row behind a slot" if ph else ""}), duration {dur:.1f} s. Edit the rows in the script, never this file. **Code anchors on row ids and phrases, never on seconds.**', '',
         '## 1 · Numbers (REGELN §13.2, computed before animating)', '',
         f'- **Explainer share (weighted EXPL 1 · MIX .5 · WELT 0 · SZENE 0 · CLIP 0): {share:.1f} %** over {ft(span_s)} (target 60-70 %; the Tuesday walk, the stairwell house, the bath, the care homes and the Vietnam club carry feeling, the graphics carry understanding).',
         '- Seconds by type: ' + ' · '.join(f'{NAME[k]} {v:.0f} s ({v / span_s * 100:.0f} %)' for k, v in sorted(sec.items(), key=lambda kv: -kv[1])),
         f'- Rows: {len(ROWS)} · new motifs: {new} · leitbild visits (THE TUESDAY WALK under the golden sun, thumbnail A): {len(visits)} ({", ".join(visits)}) · wow moments (*): {len(wows)} ({", ".join(wows)}) · PIECE cards (P): {", ".join(ks)}.',
         f'- Hard cuts planned: {len(mrs)}, exactly at the three mid-roll points (right after {", ".join(mrs)}: the question ends, the picture cuts on a rhyming shape, `T.MR(1..3)`). Every other boundary has a carrier out of the previous picture (§13.5a).',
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
          '- **#95 The Road to the Good 2050:** no road with milestones, no switch levers, no price tags / bill, no year counter running through the film, no kitchen table with a tablet. Our WHEN stamp only marks 2050 / TODAY / the three path years.',
          '- **#79 / #74 Your Life in 2050 (the night street walked through, the tower, the ladder, the bench, village motifs):** our 2050 is ONE house (cutaway) and ONE park path, morning and day; no street walk at night, no ladder or stairs as progress (the stairwell is a real stairwell the groceries go up), no bench as a key image.',
          '- **#102 Earth 2050:** no full river (script: birds instead of the river); **#15 / #13 / #22 (hourglasses, clocks):** time = THE HOUR RING (a gold ring that closes at a calm, even pace round two people), never an hourglass, never a clock face with hands or ticks.',
          '- **#02 / #96 / #87 (a share of AI for everyone, the dividend, the paycheck):** no dividend coin raining on a crowd, no giant hand giving a coin (thumbnail C stays a thumbnail); our share is the SLICE of the machine disc that sits in the pension vault.',
          '- **#81 (the glass door, the door street, the staffing pyramid):** the doors here are single doors (your flat, Tuyen\'s house), never a row; the population graphic is a ratio of figures, never a pyramid of staff.',
          '- **Channel bans:** robots with bodies or faces (every machine is a disc head with a cyan ring; thumbnail A\'s robot becomes the disc-head helper), care given by machines (REGELN §1.9: machines lift / carry / keep records, people give time), brains, circuit boards as a key image (the machine economy is a disc with small cyan blocks), real logos (Nvidia, GPIF, CalPERS, BlackRock: names in type only), screenshots (lists, law sheets, constitution rebuilt), faces, red (a crash is cold steel), flags (countries = outlines or type), AI images in the film.']
    open(os.path.join(CODE, 'docs', 'shots.md'), 'w').write('\n'.join(o) + '\n')
    print(f'{len(ROWS)} rows · explainer share {share:.1f} % over {span_s:.0f} s · ' + ' '.join(f'{k} {v:.0f}s' for k, v in sec.items()) + f' · new {new} · visits {visits} · timing {TF}')
    if miss: print('SENTENCES WITHOUT A ROW:', [(ft(s), w) for s, w in miss])
    tm = {r[0]: st[i] for i, r in enumerate(ROWS)}
    json.dump([{'id': r[0], 'phrase': r[1], 'type': r[2], 't': tm.get(r[0])} for r in ROWS], open(os.path.join(CODE, 'data', 'rows.json'), 'w'))
if __name__ == '__main__': main()
