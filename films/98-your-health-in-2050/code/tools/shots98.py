#!/usr/bin/env python3
"""Film 98 'Your Health in 2050 If We Get AI Right' · shot list, REGELN §13 (one picture per sentence, explainer share 60-70 %).
One row per sentence (clips, the quote card Q1 and the end screen are rows too). Writes docs/shots.md with the numbers computed on the
timing file and data/rows.json (read by film.mjs). Re-run after every timing change (the real clips C1-C3 change the slot lengths!):
    python3 tools/shots98.py [timing.json]
Timing (first that exists): argv · $TIMING · code/audio/timing.json (the audio agent, real VO) · data/provisional_timing.json.
Types (§13.2 weights): E = ERKLÄR 1 (pure explainer graphic: number, chart, mechanism, quote card, name card, rule card) ·
  K = KARTE .5 (type / a graphic ON a scene object: the prescription, the phone triage screen, a stamp over a scene, the step cards) ·
  W = WELT 0 (the leitbild: the golden CAPSULE MOON over the night town, thumbnail A) · S = SZENE 0 (a place, a human moment) · C = CLIP 0.
Row format: id | phrase (first words of the sentence; searched sequentially after the previous row) | type | zeigt wörtlich (what is on
screen) | new motif (y / n = beat of the same picture) | carrier out (an element of THIS picture that turns into a form of the next one,
§13.5a; 'HARD CUT' = only at the mid-rolls, on a rhyming shape) | flag (A = leitbild anchor, * = wow of the chunk, MR = mid-roll: HARD cut
right after this row, B = the ARRIVALS BOARD is the hero of this row)."""
import json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__)); CODE = os.path.dirname(HERE)
def ok(f):
    try: return any('twenty' in w['w'].lower() for w in json.load(open(f))['words'])
    except Exception: return False
CANDS = [a for a in sys.argv[1:2]] + [os.environ.get('TIMING', ''), CODE + '/audio/timing.json', CODE + '/data/provisional_timing.json']
TF = next(f for f in CANDS if f and os.path.exists(f) and ok(f))
R = r"""
H.01|Your health in|W|THE LEITBILD = thumbnail A: night town by a river, warm windows, a huge glowing GOLDEN CAPSULE hangs over it like a moon; on the hill in front, tiny, you in the yellow raincoat holding a small lit box. Type rises word by word: YOUR HEALTH IN 2050 ("2050" gold) · IF WE GET A.I. RIGHT · on "pay": a price tag swings in on a string under the capsule: DOESN'T DEPEND ON WHAT YOU CAN PAY|y|one warm window of the town (portal) → the doctor's desk|A *
H.02|Your doctor prescribes|K|inside: a doctor's desk under a lamp, a prescription pad; the slip writes itself: Rx · A BRAND-NEW MEDICINE, a small gold capsule glyph prints at its foot|y|the capsule glyph on the slip (iris) → the molecule|
H.03|A.I. helped design|E|the capsule glyph opens into a molecule that assembles out of cyan nodes (A.I. = cyan); beside it a time bar YEARS (long, dim) is cut down to MONTHS (short, gold)|y|the MONTHS bar becomes the lit door of the pharmacy|
H.04|You pick it|S|evening street, low gold sun: a small pharmacy with a glowing cross sign (gold, never green or red); you (yellow coat) walk to its lit door|y|push through the lit door (portal)|
H.05|The pharmacist just|S|the pharmacy counter close: the pharmacist (indigo silhouette, no face) slides the medicine box across the counter into your yellow sleeve; no till, no card reader|y|the box in your hand; the camera follows you out|
H.06|And no bill|K|you walk home with the box; beside you a receipt slot stays empty: a dashed empty receipt outline · NO BILL|y|the empty receipt outline turns into the box's price tag|
H.07|Its price was|E|the medicine box with its price tag: a line runs back from YOUR HAND to DISCOVERED (cyan lab dot); the tag slides back along it and clips on at DISCOVERED: PRICE SETTLED THE DAY IT WAS DISCOVERED|y|the cyan DISCOVERED dot becomes the source of many capsules|
H.08|But if A.I.|E|a cyan source pours capsules faster and faster; they roll toward a fork: one path to YOU (yellow), one behind a gate ONLY THOSE WHO CAN PAY; the question in serif WILL THEY REACH YOU? ("you" warm)|y|the two paths straighten into the two lanes of a year strip|
1.01|Today, even rich|E|THE WAIT: a year strip 0 → 10 YEARS AFTER FIRST LAUNCH; lane 1 RICH COUNTRIES: a medicine box travels and lands at ≈ 3 YEARS (median 2.7) · source WOUTERS & KUHA · HEALTH AFFAIRS 2024 · ESSENTIAL MEDICINES 1982–2024|y|lane 2 under it|
1.02|The poorest wait|E|lane 2 POOREST COUNTRIES: its box travels on and on and lands at ≈ 8 YEARS (median 8.0)|n|the long lane|
1.03|Eight years|E|beat: the 8 years between launch and arrival light as one long gold bar; big 8 YEARS|n|the gap|
1.04|And that gap|E|the gap between both lanes, marked as a bracket: GAP · LARGELY UNCHANGED OVER TIME (no closing arrow)|n|the 8-year bar|
1.05|That wait isn't|K|stamp NOT A LAW OF NATURE on the 8-year bar|y|the bar's medicine box rises into the sky and becomes the capsule moon (pull)|
1.06|A cure is|W|LEITBILD 2: the capsule moon over the town, seen wider, it lights only the near bank; type A CURE IS A DISCOVERY.|y|the capsule's light|A *
1.07|A cure for|W|the capsule's light spreads over every roof and on across the river to the far bank; second line A CURE FOR EVERYONE IS A DECISION. ("decision" gold)|n|the light narrows into a lamp over a paper|A *
1.08|And for the cures|K|a contract sheet under that lamp: CURES FOUND WITH A.I. · ACCESS FOR EVERYONE: and an empty line; STILL OPEN|y|the empty line|
1.09|So we can|K|beat: the empty line warms gold: WE CAN STILL GET IT RIGHT|n|the gold line draws on into a lab bench edge|
1.10|The discovery part|K|a lab bench seen flat: cyan molecules assemble one after another on it: DISCOVERY · ALREADY UNDER WAY|y|the molecules|
1.11|Demis Hassabis runs|E|name card DEMIS HASSABIS · FOUNDER & CEO, ISOMORPHIC LABS · DESIGNS NEW MEDICINES WITH A.I.; the molecules orbit the card|y|a 16:9 frame in the card|
1.12|He thinks big|E|beat: the molecules multiply out to the frame edges: HE THINKS BIG; a 16:9 frame opens in the card|n|the frame opens full (clip)|
C1||C|CLIP C1 (full frame): Demis Hassabis, ORIGINAL FOOTAGE · CLEO ABRAM · APR 2026; lower third DEMIS HASSABIS · CEO, ISOMORPHIC LABS|y|the clip pulls back into the name card of 1.13|
1.13|Maybe|E|the clip shrinks back into a card; one word MAYBE.|n|the card turns over|
1.14|But consider who's|E|the card's back: WHO'S TALKING · ISOMORPHIC LABS · DESIGNS MEDICINES WITH A.I. · A COMPANY|y|the card's back fills with coins|
1.15|His company has|E|coins stack into one tall gold column: $5 BN FROM INVESTORS · SERIES C · 17 NOV 2026|y|the column tips over into a track|
1.16|Its medicines are|E|a track LAB → CLINICAL TRIALS → APPROVAL: the company's capsules stand before CLINICAL TRIALS: STILL ON THEIR WAY|y|the APPROVAL station at the track's end|
1.17|One online tracker|E|rebuilt tracker plate (no logo): MEDICINES DISCOVERED BY A.I. · APPROVED: the counter rolls|y|the counter|
1.18|So far zero|E|big 0 lands; small: ONLINE TRACKER · FDA OR EMA · CHECKED 13 DEC 2026|n|the 0 becomes the round seal of a candidate card|
1.19|A decision on|E|one candidate card: ZASOCITINIB · PSORIASIS, A SKIN DISEASE · FDA DECISION EXPECTED Q1 2027; tag DISPUTED: DISCOVERED BY A.I.?|y|the card's label|
1.20|A treatment not|E|beat: the label flips CURE → TREATMENT|n|the card shrinks into a dot on a life line|
1.21|Predicting illness is|E|a life line (one person's years) runs left→right; small risk markers appear ahead of the present dot: PREDICTING ILLNESS|y|the life line's dots|
1.22|Researchers trained an|E|a unit grid of figures (volunteers) flows into a cyan model disc: UK BIOBANK · 402,799 VOLUNTEERS · NATURE, SEPT 2025|y|the model disc|
1.23|It estimates a|E|out of the disc: one person's life line with a fan of thin risk bars: 1,000+ DISEASES · UP TO 20 YEARS AHEAD|n|the risk fan|
1.24|For now it's|K|stamp RESEARCH TOOL lands on the fan; tag RULES FOR PATIENTS: IN THEIR INFANCY|n|the fan folds into capsules|
1.25|So say the|K|capsules come off a cyan line faster and faster (schematic): THE CURES COME|y|the capsules run into a bottleneck|
1.26|What would still|E|the capsules jam at a narrow neck; the question WHAT WOULD STILL BE SLOW? (last picture before MR 1)|y|HARD CUT on the neck's round mouth: it becomes the round lid of the 2001 archive box|MR
2.01|The world has|E|an archive box (round lid) opens: THE TEST · RUN BEFORE|y|the box's file|
2.02|The test ran|E|a file card HIV · 2001 rises out of the box; a pill bottle of triple therapy beside it|y|the pill bottle|
2.03|An Indian drug|E|a price tag on the bottle: LESS THAN $1 A DAY ($350 PER PATIENT PER YEAR) · CIPLA → DOCTORS WITHOUT BORDERS · 7 FEB 2001|y|the tag|
2.04|Problem solved|E|a check mark starts to draw and stops halfway: PROBLEM SOLVED?|n|the check mark's stroke|
2.05|Years later only|E|40 small figures in a row (unit chart, one hue): 1 lit: 1 IN 40 WHO NEEDED IT GOT IT · WHO AFRICA REGION · END OF 2003|y|the 39 dim figures|
2.06|The World Health|E|rebuilt WHO resolution plate (AFR/RC54/R5, 2004): two lines marked: HIGH COST OF DRUGS · WEAK HEALTH SYSTEMS, TOO FEW TRAINED PEOPLE|y|the two marked lines lift off|
2.07|Price|E|beat: line 1 becomes a big word PRICE with a price tag|n|the next word|
2.08|And people|E|beat: line 2 becomes PEOPLE with one small figure|n|both words|
2.09|Both still hold|K|PRICE and PEOPLE hang like two weights on a shelf; a medicine box on it cannot move: STILL TODAY|n|the shelf's edge becomes the top edge of a board|
2.10|Picture an arrivals|E|THE ARRIVALS BOARD (split-flap, night blue, cream letters, a gold progress bar, no clock face): header ARRIVALS · NEW MEDICINES; rows flap into place|y|the board|B *
2.11|Next to the|E|row POOREST COUNTRIES · STATUS flaps: 8 YEARS LATE (gold)|n|the status cell|B
2.12|The goal for|E|a row under it flaps in: GOAL 2050 · ON TIME|n|the board|B
2.13|So what would|E|the question WHAT WOULD IT TAKE?; the board folds small and flies to the top right (it stays there as the film's clock)|n|the board's STEP cell|B
3.01|First, the price|K|STEP CARD: STEP 1 OF 3 · THE PRICE (the HUD board's STEP cell flips to 1)|y|the card's tag|
3.02|It takes one|E|THE RULE: a capsule is discovered (cyan flash) and in the same frame a price tag clips on: SET AN ACCESS PRICE AT THE MOMENT OF DISCOVERY|y|the tag|
3.03|If public money|E|two flows into the lab: PUBLIC MONEY (coins) and PUBLIC DATA (dots); a contract under the capsule: AGREED BEFORE IT IS EVER SOLD|y|the contract|
3.04|What it will|E|contract line 1 ticks: WHAT IT WILL COST|n|line 2|
3.05|And how soon|E|line 2 ticks: HOW SOON EVERYONE GETS IT|n|the contract|
3.06|Not charity|E|a collection tin slides in beside the contract and is crossed out: NOT CHARITY|n|the contract|
3.07|A deal|E|two signatures land on the contract, stamp A DEAL|n|the signature|
3.08|You helped pay|S|you (yellow coat) at a lit lab window at night: your coin goes in through the slot, the capsule found comes back out to your hand|y|your coin|
3.09|Naive|E|a big question mark NAIVE?|y|the question mark's dot|
3.10|Prices get decided|E|a row of medicine boxes on a time line, price tags stamped on them one by one: PRICES GET DECIDED|y|the time line|
3.11|Just late|E|beat: the stamps all sit far right on the line: LATE|n|the last stamped box|
3.12|America's Medicare has|E|two bars, one hue: OZEMPIC · LIST PRICE 2024 $959 vs MEDICARE NEGOTIATED $274 (PER 30 DAYS, FROM 1 JAN 2027) · CMS|y|the box under both bars|
3.13|Same medicine|E|beat: the same box under both bars: SAME MEDICINE|n|the bars|
3.14|A different decision|E|beat: a stamp A DIFFERENT DECISION on the short bar|n|the short bar becomes India's outline edge|
3.15|In India the|E|outline of India (no flag); a patent seal on a document cracks: SEMAGLUTIDE PATENT EXPIRED · 20 MAR 2026|y|the seal|
3.16|Now a month|E|two bars: ONE MONTH, CHEAPEST GENERIC IN INDIA ≈ $14 (₹1,290) vs ONE DAY AT THE U.S. LIST PRICE ≈ $34|y|the long bar|
3.17|And it isn't|E|beat: the medicine box steps aside, a heart icon steps in: NOT ONLY MEDICINES|n|the heart|
3.18|A heart bypass|E|two bars: HEART BYPASS · NARAYANA HEALTH, BANGALORE ≈ $2,000–2,700 (REPORTEDLY) vs U.S. MEDIAN ≈ $57,000 · JAHA 2024|y|the short bar|
3.19|He wants to|E|name card DEVI SHETTY · FOUNDER & CHAIRMAN, NARAYANA HEALTH; a 16:9 frame opens in it|y|the frame opens full (clip)|
C2||C|CLIP C2 (full frame): Devi Shetty, ORIGINAL FOOTAGE · MYGOV INDIA · SEPT 2025; lower third DEVI SHETTY · FOUNDER & CHAIRMAN, NARAYANA HEALTH|y|the clip pulls back into a stamp frame|
3.20|A promise not|K|the clip shrinks into a small frame; stamp A PROMISE, NOT YET A FACT|n|the stamp|
3.21|But each of|E|the three cases (MEDICARE · INDIA · BANGALORE) as three tags on one time line: each sits LATE or in ONE PLACE ONLY|y|the time line's start|
3.22|The rule decides|E|beat: the access price tag snaps to the very start of the line: AT THE START|n|the tag|
3.23|And A.I. models|E|health records (small cards) stream into a cyan model disc: A.I. LEARNS FROM ORDINARY PEOPLE'S HEALTH RECORDS|y|one record|
3.24|Maybe yours|K|beat: one record carries your small yellow mark: MAYBE YOURS|n|your record|
3.25|When the public|K|a price table: a chair marked PUBLIC slides in: A SAY IN THE PRICE|y|the table|
3.26|It isn't free|E|a two-sided ledger: IT ISN'T FREE|y|the ledger|
3.27|The public pays|E|left side: THE PUBLIC PAYS UP FRONT (coins)|n|the right side|
3.28|And the makers|E|right side: the highest possible price tag dims away: MAKERS GIVE UP THE HIGHEST PRICE|n|the ledger|
3.29|Drug makers object|E|objection card in quotation marks: "LOWER PRICES, FEWER NEW MEDICINES." · DRUG MAKERS|y|the card|
3.30|If nobody can|K|the question WHO TAKES THE RISK ON THE NEXT CURE? over an empty lab bench (last picture before MR 2)|y|HARD CUT on the bench line: it becomes the base line of the 10-year strip|MR
3.31|They're half right|E|the objection's arrow lights half gold: HALF RIGHT|y|the arrow|
3.32|Hassabis himself puts|E|a time strip 10 YEARS and a coin stack BILLIONS OF DOLLARS for ONE DRUG · HASSABIS, CBS 60 MINUTES, 2025|y|the coin stack|
3.33|So the reward|E|the reward coin stays on its pedestal: THE REWARD STAYS|n|the coin|
3.34|It can just|E|the coin takes another path (a curve around the price gate): PAID ANOTHER WAY|n|the path|
3.35|England has already|E|outline of England; a subscription card ANTIBIOTICS · A FIXED YEARLY FEE · SINCE 2022 · NHS ENGLAND|y|the card|
3.36|Makers are paid|E|two meters: PAID FOR BEING READY (full) · PAID PER BOX SOLD (zero)|n|the sold meter|
3.37|So nobody profits|E|beat: the sold meter stays flat: NO PROFIT FROM OVERUSE|n|the strip|
3.38|And if A.I.|E|schematic: the 10-year strip shrinks; a sky-high price tag shrinks with it · SCHEMATIC|y|the tag|
3.39|That's the first|K|the STEP 1 card returns, a gold tick: STEP 1 · THE PRICE|n|the tick|
3.40|Untested as one|E|the parts lie on a table (NEGOTIATED PRICE · FIXED FEE · AGREED QUOTA) and slide together into one card: UNTESTED AS ONE RULE · EVERY PART EXISTS|y|the assembled card becomes a lit window|
3.41|This channel exists|S|SUBSCRIBE 1: a night town from above, window after window lights up across all quarters (everybody, not only some)|y|the windows|
3.42|Want that too|S|beat: one window is yours (a small yellow figure in it)|n|the light|
3.43|Then subscribe|S|beat: a subscribe light (no logo) glows on the town's bridge|n|the town's pharmacy shelf|
3.44|But a fair|S|a small clinic at night far out of town: a medicine box arrives on its shelf (tag PRICE ✓), the room is empty, nobody to hand it on|y|the box|
3.45|A cure without|K|a press release sheet (rebuilt, no logo) with the capsule on it, nobody to carry it: JUST A PRESS RELEASE|y|the sheet's headline line|
3.46|So who carries|S|wide: the clinic's lit window, a long dark path over the hills to one far lit door; question WHO CARRIES IT TO THE DOOR?|y|the far door opens on Kisumu|
4.01|Twenty fifty|W|LEITBILD 3: the same golden capsule moon, now over Kisumu at night: Lake Victoria, low houses with tin roofs, warm windows; tag KISUMU, KENYA · 2050 · A SCENE (FICTION)|y|the moon|A *
4.02|Kisumu Kenya|W|beat: the camera descends toward one lit street; a tiny dot on a Kenya outline in the corner|n|one lit doorway|
4.03|A two-year-old is|S|inside: a mother holds a small boy, warm lamp; his fever as an amber glow around him (no red)|y|the boy|
4.04|Akinyi the health|S|Akinyi (indigo silhouette, headscarf, backpack, no face, NOT yellow) kneels beside him; name tag AKINYI · HEALTH WORKER|y|her phone|
4.05|Her phone helps|K|her phone screen (rebuilt, no logo): CHILD, 2 YEARS · FEVER · DANGER SIGNS: NONE · TREAT AT HOME, cyan check|y|the screen|
4.06|A doctor joins|K|a video tile opens on the phone: a doctor (silhouette) joins|n|the tile|
4.07|Akinyi explains it|S|Akinyi with the mother, speech bubbles in plain shapes; tag IN DHOLUO|n|the medicine box from her bag|
4.08|The antibiotic costs|K|a balance: the antibiotic box on one side, a loaf of bread on the other, level: ABOUT A LOAF OF BREAD|y|the scale|
4.09|And Akinyi is|K|a strip of 12 months, each gets a gold tick on the same day: PAID ON TIME, EVERY MONTH|y|the strip|
4.10|Akinyi is fiction|K|the scene drains into a pencil outline; type FICTION|y|her backpack stays solid|
4.11|Her backpack is|K|beat: only the backpack stays in full colour: NOT FICTION|n|the backpack|
4.12|Kenya already has|E|outline of Kenya, gold dots spread over it: ≈ 100,000 COMMUNITY HEALTH PROMOTERS · KITS HANDED OUT 25 SEP 2023|y|one dot|
4.13|Each looks after|E|one dot opens into 100 house icons; the backpack opens: A SCALE · A THERMOMETER · A TAPE FOR A CHILD'S ARM (MUAC) · each on its word|n|the tape|
4.14|Their stipend reportedly|E|12 month cells, some ticks missing: STIPEND · REPORTEDLY NOT ALWAYS ON TIME|n|the cells|
4.15|And plans to|K|a dashed plan sheet A.I. FOR HEALTH PROMOTERS: STILL MOSTLY PLANS|y|the sheet|
4.16|So the second|K|STEP CARD: STEP 2 OF 3 · PEOPLE; a small cyan disc steps back: NOT A MACHINE|y|the card|
4.17|It's people trained|K|three words light one by one: TRAINED · TRUSTED · PAID ON TIME|n|the words|
4.18|Rwanda's former health|E|name card AGNES BINAGWAHO · MINISTER OF HEALTH, RWANDA, 2011–2016|y|the name card turns into the quote card|
Q1||E|QUOTE CARD Q1 (read by the narrator, written quote, no face): "Community engagement is the cornerstone of meaningful progress in health equity and the strengthening of health systems." · AGNES BINAGWAHO · RCSI, NOV 2025 ("community engagement" warm)|y|the word "community" becomes a crowd of small figures|
4.19|In a single|E|unit chart: 4.9 MILLION CHILDREN DIED BEFORE TURNING FIVE · 2024 · UNICEF (one glyph = 100,000)|y|the glyphs|*
4.20|Most of those|E|most glyphs ring gold: PREVENTABLE WITH PROVEN, LOW-COST CARE|n|the glyphs|
4.21|Those children didn't|K|type NOT A DISCOVERY over the chart|n|the chart folds into a doorway|
4.22|They needed someone|S|a night doorway, a figure with a backpack knocks: SOMEONE AT THE DOOR|y|the door frame|
4.23|But even with|E|THE GAP: a board row PRICE ✓ · PEOPLE ✓ · ONE GAP: OPEN|y|the gap cell|
4.24|It runs straight|K|the gap cell stretches into a crack running through the skyline of a rich city|n|the crack|
4.25|In England a|E|outline of England; two bars (one hue): YEARS IN GOOD HEALTH, WOMEN · POOREST AREAS 48.2 vs RICHEST AREAS 68.5 · ONS 2022–2024|y|the gap between bars|*
4.26|Twenty years|E|beat: the gap bracket 20 YEARS|n|the bracket|
4.27|Same country|E|beat: both bars sit inside one outline: SAME COUNTRY|n|the bracket|
4.28|The goal for|E|a tall bar ENDLESS LIFE FOR A FEW dims away|n|the bracket|
4.29|It's those twenty|E|the 20-year bracket fills gold: THOSE TWENTY YEARS, FOR EVERYONE|n|the fill|
4.30|So the warnings|K|a town plan from above: warning dots (cyan) light in rich quarters, then travel to the poorer end too: THE WHOLE TOWN|y|one dot by a path|
4.31|And your part|S|you (yellow coat) on a morning path, a phone in your pocket glows cyan: YOUR RISK; you take the walk|y|the path's curve|
4.32|And every illness|E|a globe with one thin ring of gases: HEALTH CARE: 4–5 % OF THE WORLD'S GREENHOUSE GASES · LANCET COUNTDOWN|y|the globe|
4.33|So is anyone|E|the globe turns; question A RULE FOR THE WHOLE WORLD? (last picture before MR 3)|y|HARD CUT on the globe: it becomes the globe on the WHO rule card|MR
5.01|For pandemics a|E|THE RULE CARD with a globe: WHO PANDEMIC AGREEMENT · ADOPTED 20 MAY 2025|y|the card's bar|
5.02|In a pandemic|E|a production bar: 20 % lights: IN A PANDEMIC EMERGENCY · AIM: A FIFTH TO THE WHO|n|the 20 % segment|
5.03|At least half|E|the 20 % splits: AT LEAST 10 % DONATED · THE REST AT AFFORDABLE PRICES → COUNTRIES IN GREATEST NEED|n|the card|
5.04|The head of|E|name card TEDROS ADHANOM GHEBREYESUS · DIRECTOR-GENERAL, WHO · ON THE DAY IT PASSED; a 16:9 frame opens|y|the frame opens full (clip)|
C3||C|CLIP C3 (full frame): Tedros Adhanom Ghebreyesus, ORIGINAL FOOTAGE · WHO · 20 MAY 2025; lower third TEDROS ADHANOM GHEBREYESUS · DIRECTOR-GENERAL, WHO|y|the clip pulls back into a calendar cell|
5.05|The details should|E|a calendar strip to MAY 2027: PABS ANNEX · TO BE SETTLED|y|the date cell|
5.06|A target not|K|stamp A TARGET, NOT A PROMISE|n|the stamp|
5.07|That's the third|K|STEP CARD: STEP 3 OF 3 · A RULE FOR EVERYONE, AGREED BEFORE THE EMERGENCY|y|the card|
5.08|The same deal|K|the rule card slides over a row of new capsules from a cyan lab: THE SAME DEAL FOR CURES A.I. FINDS|n|the capsules|
5.09|One A.I. lab|E|an essay plate (rebuilt): MACHINES OF LOVING GRACE · DARIO AMODEI · OCT 2024; marked line "A TERRIBLE MORAL FAILURE"|y|the plate|
5.10|Yet he also|E|a time strip: POWERFUL A.I. → +5 … +10 YEARS: A GOOD SHARE OF THE HEALTH GAINS REACHES THE POOREST|y|the 5–10 span|
5.11|Roughly today's wait|E|the 5–10 span slides next to the board's 8 YEARS LATE: ROUGHLY TODAY'S WAIT|n|the span|
5.12|If that's the|E|a high-jump bar sits low: THE BAR IS TOO LOW|y|the bar|
5.13|So raise it|E|the bar rises to the top of its posts|n|the bar becomes the line of the goal road|
5.14|Goals not forecasts|K|card GOALS, NOT FORECASTS at the start of the goal road|y|the road|
5.15|By twenty thirty|E|THE GOAL ROAD (flat strip, four posts): post 2030 lights: AN ACCESS PRICE ON EVERY MEDICINE FOUND WITH PUBLIC HELP, THE FIRST A.I. MEDICINES INCLUDED|y|post 2030|
5.16|By twenty thirty-five|S|the 2035 post opens into a scene: a village clinic at dusk, a health worker's tablet glows cyan in her hands, the patient's language on it; post label 2035 · A.I. HELP IN EVERY VILLAGE CLINIC · LOCAL LANGUAGE · TRAINED AND PAID HANDS|n|next post|
5.17|By twenty forty|E|post 2040: NO ONE PUSHED INTO POVERTY BY THE PRICE OF A MEDICINE|n|next post|
5.18|By twenty fifty|E|post 2050: A NEW CURE REACHES KISUMU THE SAME YEAR AS OHIO (two dots, one line)|n|the 2050 post becomes the board|
5.19|The arrivals board|E|THE ARRIVALS BOARD big again: POOREST COUNTRIES · 8 YEARS LATE flaps letter by letter to ON TIME (the wow of the solution part)|n|the board|B *
5.20|That's a to-do|K|the board flips into a TO-DO LIST pinned on your kitchen wall (cream paper): the goal lines 2030 / 2035 / 2040 / 2050|y|the list|
5.21|Three lines on|K|three new empty lines with your yellow mark: YOURS · NEXT 12 MONTHS|n|line 1|
5.22|Before May ask|K|line 1 writes: BEFORE MAY: ASK YOUR REPRESENTATIVE ABOUT THAT CLAUSE|n|line 1|
5.23|A short email|K|beat: a small envelope icon: A SHORT EMAIL IS ENOUGH|n|line 2|
5.24|When someone asks|K|line 2: ASKED FOR YOUR HEALTH DATA? ASK WHAT THE PUBLIC GETS BACK|n|line 2|
5.25|Your data shouldn't|K|beat: a data card next to a price tag out of reach|n|line 3|
5.26|And book the|K|line 3: BOOK THE CHECK-UP YOU KEEP PUTTING OFF; three boxes tick|n|the list's paper edge|
6.01|So, will the|K|the hook's fork returns (the two paths), the question WILL THE CURES REACH YOU?|n|the gate|
6.02|That isn't up|K|the cyan source steps aside: NOT UP TO A.I.|n|the 8-year bar|
6.03|Science didn't set|K|the 8-YEAR bar of the wait: SCIENCE DIDN'T SET IT|n|the bar|
6.04|People did|K|beat: hands (indigo) at the bar's end: PEOPLE DID|n|the board|
6.05|A cure is|E|KERNSATZ on the ARRIVALS BOARD: the rows flap into letters A CURE IS A DISCOVERY.|y|the board|B
6.06|A cure for|E|second row flaps: A CURE FOR EVERYONE IS A DECISION. ("DECISION" gold)|n|the board's light becomes town windows|B
6.07|This channel exists|S|SUBSCRIBE 2: your town (left) and Kisumu (right) at night, windows light in both|y|the windows|
6.08|Want that too|S|beat: one window in each town glows brighter|n|the light|
6.09|Then subscribe|S|beat: a subscribe light (no logo) between the two towns|n|a desk lamp|
6.10|Want to learn|S|the making desk: a lamp, a sketchbook with these frames|y|the sketchbook|
6.11|I will share|S|beat: the pages turn|n|the pages|
6.12|The waitlist is|S|PINNED COMMENT tag (quiet, no logo, no button)|n|the lamp light becomes the capsule moon|
6.13|Twenty fifty|W|LEITBILD 4 = thumbnail B: the capsule moon shining equally on your town (left) and Kisumu (right)|y|the two lit counters|A *
6.14|You pick up|S|left: your hands (yellow sleeves) take the medicine box at your pharmacy counter|n|the box|
6.15|That same afternoon|S|right: Akinyi opens the same box for a child on her street; both boxes open in the same frame, mirrored|n|the two boxes|
6.16|Same medicine|K|beat: a gold line joins the two boxes: SAME MEDICINE|n|the line|
6.17|Zero years apart|K|the arrivals board's last row flaps: ZERO YEARS APART; the end picture begins (capsule moon, both towns)|n|the end picture|*
END||W|END PICTURE (15 s): the capsule moon over both towns, calm; left and right thirds free for the end cards; nothing new starts|n|–|
"""
ROWS = []
for line in R.strip().splitlines():
    f = line.split('|'); f += [''] * (7 - len(f))
    ROWS.append((f[0], f[1] or None, f[2], f[3], f[4], f[5], f[6]))
CHUNKS = [('c01', 'H.01', 'LEAD', 'HOOK: the capsule moon over your town (A), the prescription, months not years, the pharmacy, no bill, price settled at discovery, will cures reach you?, the wait (≈3 vs ≈8 years), not a law of nature, A CURE IS A DISCOVERY / A DECISION (A, wow), still open, discovery under way, Hassabis + CLIP C1'),
          ('c02', '1.13', 'B1', 'who\'s talking ($5 bn), on their way to the clinic, the tracker: zero, one candidate (a treatment), predicting illness (UK Biobank, 1,000+ diseases), research tool, the cures come, WHAT WOULD STILL BE SLOW? (MR 1 at the end)'),
          ('c03', '2.01', 'B1', 'THE OLD TEST: HIV 2001, less than $1 a day, 1 in 40, price and people, THE ARRIVALS BOARD (8 years late → goal: on time), what would it take?'),
          ('c04', '3.01', 'B1', 'STEP 1 THE PRICE: the rule (access price at discovery), public money + data, the deal, you helped pay, prices get decided late, Medicare $959 → $274, India generic, the Bangalore bypass, Shetty + CLIP C2, a promise, the rule decides at the start, your data, it isn\'t free, the objection, WHO TAKES THE RISK? (MR 2 at the end)'),
          ('c05', '3.31', 'B2', 'half right: 10 years + billions, the reward paid another way (England\'s antibiotics fee), A.I. shrinks the decade, step 1 done, every part exists, SUBSCRIBE 1, a cure without people is a press release, who carries it to the door?'),
          ('c06', '4.01', 'B2', 'STEP 2 PEOPLE: Kisumu 2050 (A, the capsule moon over Kisumu), the boy with fever, Akinyi, the phone, the doctor on video, Dholuo, a loaf of bread, paid on time; fiction vs the real backpack, 100,000 health promoters, scale / thermometer / MUAC tape, the stipend, mostly plans, step 2 card, Binagwaho + QUOTE CARD Q1'),
          ('c07', '4.19', 'B2', '4.9 million children, preventable, someone at the door, the gap through rich countries: ENGLAND 48.2 vs 68.5 healthy years, those 20 years for everyone, warnings for the whole town, your walk, 4-5 % of greenhouse gases, A RULE FOR THE WHOLE WORLD? (MR 3 at the end)'),
          ('c08', '5.01', 'B3', 'STEP 3 A RULE: the WHO pandemic agreement (20 %, 10 % donated), Tedros + CLIP C3, PABS by May 2027, a target not a promise, step 3 card, the same deal for A.I. cures, Amodei (moral failure, 5-10 years), roughly today\'s wait, the bar is too low'),
          ('c09', '5.13', 'B3', 'raise the bar, GOALS 2030 / 2035 / 2040 / 2050 on the goal road, THE BOARD FLIPS TO ON TIME (wow), the to-do list, your three lines'),
          ('c10', '6.01', 'B3', 'CLOSE: will the cures reach you?, people set the 8 years, the KERNSATZ on the arrivals board, SUBSCRIBE 2 (your town and Kisumu), the waitlist, LEITBILD 4 (thumbnail B): the same box opened in your town and in Kisumu, ZERO YEARS APART, the end picture (15 s)')]
WGT = {'E': 1.0, 'K': .5, 'W': 0.0, 'S': 0.0, 'C': 0.0}
NAME = {'S': 'SZENE', 'K': 'KARTE', 'E': 'ERKLÄR', 'W': 'WELT', 'C': 'CLIP'}
ABBR = re.compile(r'^(A\.I\.|U\.S\.)$')
def norm(s): return re.sub(r'[^a-z0-9]', '', s.lower())
def times(tf):
    TM = json.load(open(tf)); ws = TM['words']; clips = {c['id']: c for c in TM.get('slots', []) + TM.get('quotes', [])}
    out, after = [], -1
    for r in ROWS:
        rid, ph = r[0], r[1]
        if rid in clips: out.append(clips[rid]['start']); after = clips[rid]['end']; continue
        if rid == 'END': out.append(TM['end_screen']['start'] if 'end_screen' in TM else TM['duration'] - 15.0); continue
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
    mrs = [r[0] for r in ROWS if 'MR' in r[6].split()]; boards = [r[0] for r in ROWS if 'B' in r[6].split()]
    ft = lambda x: f'{int(x // 60)}:{x % 60:04.1f}'
    starts = set(round(x, 3) for x in st); miss = []; prev_end = True
    qspans = [(c['start'] - .01, c['end'] + .01) for c in TM.get('quotes', [])]
    for k, w in enumerate(ws):
        if prev_end and round(w['s'], 3) not in starts and not any(a0 <= w['s'] <= b0 for a0, b0 in qspans): miss.append((w['s'], w['w']))
        prev_end = bool(re.search(r'[.?!]["”]?$', w['w'])) and not (ABBR.match(w['w']) and k + 1 < len(ws) and ws[k + 1]['w'][:1].islower())
    visits, prev = [], False
    for r in ROWS:
        isA = 'A' in r[6].split()
        if isA and not prev: visits.append(r[0])
        prev = isA
    idx = {r[0]: i for i, r in enumerate(ROWS)}; owner = {}
    for k, (c, first, who, txt) in enumerate(CHUNKS):
        i0 = idx[first]; i1 = idx[CHUNKS[k + 1][1]] if k + 1 < len(CHUNKS) else len(ROWS)
        for i in range(i0, i1): owner[i] = (c, who)
    src = os.path.relpath(TF, CODE) if TF.startswith(CODE) else TF
    o = ['# Film 98 · "Your Health in 2050 If We Get AI Right" · shot list (binding, one row per sentence)', '',
         f'Generated by `tools/shots98.py` from `{src}`{" (PROVISIONAL timing)" if prov else " (real VO; clips C1–C3 are placeholder slots until the real clips arrive: re-run then)"}, duration {dur:.1f} s. Edit the rows in the script, never this file. **Code anchors on row ids and phrases, never on seconds.**', '',
         '## 1 · Numbers (REGELN §13.2, computed before animating)', '',
         f'- **Explainer share (weighted ERKLÄR 1 · KARTE .5 · WELT 0 · SZENE 0 · CLIP 0): {share:.1f} %** over {ft(span_s)} (target 60–70 %; the capsule moon, the pharmacy, Kisumu and the two towns carry feeling, the graphics carry understanding).',
         '- Seconds by type: ' + ' · '.join(f'{NAME[k]} {v:.0f} s ({v / span_s * 100:.0f} %)' for k, v in sorted(sec.items(), key=lambda kv: -kv[1])),
         f'- Rows: {len(ROWS)} · new motifs: {new} · leitbild visits (the CAPSULE MOON, thumbnail A/B): {len(visits)} ({", ".join(visits)}; rows {", ".join(anchors)}) · wow moments (*): {", ".join(wows)} · the ARRIVALS BOARD as hero (B): {", ".join(boards)} (otherwise small in the HUD, top right, from 2.13 on).',
         f'- Hard cuts planned: {len(mrs)}, exactly at the three mid-roll points (right after {", ".join(mrs)}: the question ends, the picture cuts on a rhyming shape). Clips open out of a 16:9 frame and pull back into the next picture (no cut). Every other boundary has a carrier out of the previous picture (§13.5a).',
         ('- **Sentences without a row (script changed, add rows!):** ' + ', '.join(f'{ft(s)} "{w}…"' for s, w in miss)) if miss else '- Every sentence start has a row.', '',
         '## 2 · Chunks (builders: docs/BRIEF-builders.md)', '', '| chunk | builder | first row | start | end | length | explainer share | contents |', '|---|---|---|---|---|---|---|---|']
    per, perA = {}, {}
    for k, (c, first, who, txt) in enumerate(CHUNKS):
        i0 = idx[first]; i1 = idx[CHUNKS[k + 1][1]] if k + 1 < len(CHUNKS) else len(ROWS)
        ln = sum(L[i0:i1]); sh = sum(WGT[ROWS[i][2]] * L[i] for i in range(i0, i1)) / ln * 100; per[who] = per.get(who, 0) + ln; perA.setdefault(who, a[i0])
        o.append(f'| {c} | {who} | {first} | {ft(a[i0])} | {ft(a[i0] + ln)} | {ln:.0f} s | {sh:.0f} % | {txt} |'); print(f'{c} {who:4} {first:5} {ft(a[i0])}–{ft(a[i0] + ln)} len {ln:5.1f} share {sh:.0f} %')
    o += ['', 'Per builder: ' + ' · '.join(f'{k} {ft(perA[k])}–{ft(perA[k] + v)} ({v:.0f} s)' for k, v in per.items()), '',
          'Row start in code = the first word of the sentence (film.mjs `R[id]`); "Zeit" in the table is that time, "len" runs to the next row (with a 0.35 s lead).']
    print('per builder', {k: round(v) for k, v in per.items()})
    o += ['', '## 3 · Shots', '', '| ID | Zeit | len | Satz | zeigt wörtlich | Typ | Motiv neu? | Träger rein | Träger raus → nächstes | flag | chunk · builder |', '|---|---|---|---|---|---|---|---|---|---|---|']
    for i, r in enumerate(ROWS):
        sent = ('[' + r[0] + ']' if r[0] != 'END' else '[end screen]') if r[1] is None else sentence_end(ws, st[i])[0]
        cin = ROWS[i - 1][5] if i else '–'
        c, who = owner[i]
        o.append(f'| {r[0]} | {ft(st[i])} | {L[i]:.1f} | {sent} | {r[3]} | {NAME[r[2]]} | {"yes" if r[4] == "y" else "no (beat)"} | {cin} | {r[5]} | {r[6]} | {c} · {who} |')
    o += ['', '## 4 · Do not repeat (worlds of earlier films)', '',
          '- **#95 (the road to the sunrise, the year counter, railway-switch levers, price tags on a road map, the YOUR BILL receipt, the kitchen table):** no road as leitbild, no levers, no year counter (our clock is the ARRIVALS BOARD), no receipt-bill (the only receipt is the EMPTY outline of H.06); price tags here are small luggage tags on medicine boxes. The goal road in 5.14–5.18 is a flat strip with four posts, never a perspective road to a sun.',
          '- **#81 (glass door, the street of doors, the door counter):** the one doorway in 4.22 is a single door at night, never a row of doors or a counter.',
          '- **#79 / #74 Your Life in 2050 (night street walk, tower, ladder, bench; village well and market):** Kisumu is a lakeside city with tin roofs, not a village cliché: no well, no market, no huts; no ladder, no bench.',
          '- **#89 / #96 / #97 / #102 (power and sharing, the dividend, the IMF sum):** none of their key images; no dividend cheque, no IMF number.',
          '- **Channel key images:** no clock face (the board has a plain gold progress bar), no monolith, no giant hand, no eye as the main object, no hourglass.',
          '- **Channel bans:** robots, brains, DNA helix as decoration, matrix code, circuit boards, real logos (WHO, NHS, Isomorphic, Medicare, Novo: names in type only), screenshots (tracker, essay, WHO resolution, phone screens are rebuilt), faces (silhouettes, upright), RED (the pharmacy cross is gold; fever is amber), green-cross pharmacy signs, syringes as decoration, flags (country outlines and type), AI images in the film.']
    open(os.path.join(CODE, 'docs', 'shots.md'), 'w').write('\n'.join(o) + '\n')
    print(f'{len(ROWS)} rows · explainer share {share:.1f} % over {span_s:.0f} s · ' + ' '.join(f'{k} {v:.0f}s' for k, v in sec.items()) + f' · new {new} · visits {visits} · timing {TF}')
    if miss: print('SENTENCES WITHOUT A ROW:', [(ft(s), w) for s, w in miss])
    tm = {r[0]: st[i] for i, r in enumerate(ROWS)}
    json.dump([{'id': r[0], 'phrase': r[1], 'type': r[2], 't': tm.get(r[0]), 'chunk': owner[i][0], 'shows': r[3]} for i, r in enumerate(ROWS)], open(os.path.join(CODE, 'data', 'rows.json'), 'w'))
if __name__ == '__main__': main()
