#!/usr/bin/env python3
"""Film 97 'Your Job in 2050 If We Get AI Right' · shot list, REGELN §13 (one picture per sentence, explainer share 60-70 %).
One row per sentence (clips and the end screen are rows too). Writes docs/shots.md with the numbers computed on the timing file and
data/rows.json (read by film.mjs). Re-run after every timing change or row edit:  python3 tools/shots97.py [timing.json]
Timing (first valid one): argv · $TIMING · code/audio/timing.json (the audio agent, real VO) · <ROOT>audio/timing.json ·
data/provisional_timing.json (tools/provisional_timing.py from vo-v6.txt). Valid = a #97 VO (it contains the word "timesheet"; the #95 file
that was copied into code/audio/ with the code base is rejected).
Types: E = EXPL (pure explainer graphic: number, chart, mechanism, document, chapter card, type) · M = MIX (graphic / type ON a scene object: the
rent receipt on the table, the timesheet close up, the lower thirds, subscribe pictures) · W = WELT (the leitbild: THE TIMESHEET 2050 as the golden
sun over the night town, thumbnail A; weight 0) · S = SZENE (a place, a human moment; weight 0) · C = CLIP (real footage). Weights (§13.2):
E 1 · M .5 · W 0 · S 0 · C 0. Target 60-70 %.
Row format: id | phrase (first words of the sentence; found sequentially after the previous row) | type | shows literally | new motif (y / n = beat)
| carrier → next (an element of THIS picture that turns into a form of the next, §13.5a) | flag (A = leitbild anchor, * = wow of the chunk,
MR = mid-roll point: HARD picture cut right after this row, K = CHAPTER CARD 'NO n OF 4 · …', L = a LINE of the timesheet fills).
Clip rows C3 / C1 / C6 / C5: real interview footage, full frame (scenes/clips97.mjs), anchored on the clip slots of the timing file."""
import json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__)); CODE = os.path.dirname(HERE)
ROOT = os.environ.get('F97ROOT', os.path.join(CODE, '..', 'skript')).rstrip('/') + '/'
def ok(f):
    try: return any('timesheet' in w['w'].lower() for w in json.load(open(f))['words'])
    except Exception: return False
CANDS = [a for a in sys.argv[1:2]] + [os.environ.get('TIMING', ''), CODE + '/audio/timing.json', ROOT + 'audio/timing.json', CODE + '/data/provisional_timing.json']
TF = next(f for f in CANDS if f and os.path.exists(f) and ok(f))
R = r"""
H.01|Your job in twenty|W|THE LEITBILD = thumbnail A: starry night-blue sky; THE TIMESHEET 2050 as a huge golden sun (a rounded card with a half-round notch at the top, ruled lines, a narrow left column) over blue dome hills and an industrial skyline (chimneys, a water tower, two halls with warm windows and distant robot-arm silhouettes); a walkway leads to it and you, small, in the yellow raincoat, walk toward it, seen from behind. Frame 0 = the thumbnail type WORK / IN 2050 (gold); on "Your job" WORK sinks and YOUR JOB rises; on "if we get A.I. right" the caps IF WE GET A.I. RIGHT under the title (the title then leaves upward as the camera sinks)|y|the sun's light sinks into the dawn|A *
H.02|Monday morning|S|the camera sinks from the timesheet sun to your block of flats beside it: the sky warms at the horizon (dawn), one window lights up on "morning"; insert SCENARIO · 2050 · MONDAY MORNING|y|PORTAL into the lit window|
H.03|Your rent is paid|M|through the lit window: a table top from above in morning light, a cup, your TIME CARD (the timesheet, small) and the RENT receipt; on "paid" a gold stamp PAID lands on the receipt; on "whether you work or not" the two boxes under the stamp get their ticks: WORK ✓ · NO WORK ✓|y|your time card on the table|
H.04|You go in anyway|S|your hand (yellow sleeve) takes the time card off the table; the card opens the 2050 street (reveal): you walk left to right in the yellow raincoat, card in hand, trees and low workshops, the halls ahead in the morning light|y|the card in your hand|
H.05|Because this is work|S|the open workshop (no door): you slide the card into a flat card terminal (a slot and a strip of light, no clock face): the strip reads IN · BY CHOICE; the bench lamp comes on and the whole room turns gold, you step in to the bench; caps WORK YOU CHOSE|y|the street shrinks into the workbench panel of TODAY|
T.01|That choice is being|M|TODAY: the 2050 workshop shrinks into one of three workplaces of today side by side (a workbench, a shop till, an office desk), each with a screen or tool; out of each a gold hour block lifts off: SAVED HOURS; tag TODAY · 2026|y|the hour blocks|
T.02|So what would it take|E|the workplaces sink away; the hour blocks drift without a place to go; the question WORK YOU CHOOSE? rises in serif ("CHOOSE" gold)|y|the hour blocks|
T.03|So far, it's heading|E|the question sinks; the hour blocks drop back into one day bar, and the bar grows the wrong way: an arrow turns from SHORTER (left) to LONGER (right)|n|the day bar|
T.04|People who use A.I.|E|two day bars from one zero line: NO A.I. 7.6 H and A.I. USERS 8.4–9.1 H, the second grows past the first; source ACTIVTRAK · APR–SEP 2026 · CORRELATION|y|the gap between the bars|
T.05|Up to an hour and a|E|a bracket over the gap 7.6 → 9.1: UP TO +1.5 H, the extra stretch glows|n|the longer bar|
T.06|But how long you work|E|the bars merge into one hour bar; a machine disc (cyan) glides along above it and the bar's end does not follow the disc: NOT UP TO THE MACHINES|n|the disc clones into two|
T.07|Germans and Americans|E|the disc clones into two identical discs; under each a time card: GERMANY · UNITED STATES (outlines, no flags); caps SAME TECHNOLOGY|y|the two time cards|
T.08|Germans work far fewer|E|each card fills with its year: GERMANY 1,331 H · UNITED STATES 1,796 H per worker, the German bar a quarter shorter; source OECD 2024 · HOURS PER WORKER PER YEAR|n|the two discs|
T.09|Same machines|E|beat: the two discs pulse in unison: SAME MACHINES|n|the card feet|
T.10|Different deals|E|beat: each card gets its own seal at its foot, two different seals: DIFFERENT DEALS|n|the two cards|
T.11|So the future of your|E|the cards slide apart; between them a dashed FORECAST line climbs toward 2050 and is struck through: NOT A FORECAST|y|the cards slide together; the camera pulls back (PULL)|
T.12|It's a negotiation|S|the camera pulls back: the two cards lie in the middle of a real negotiating table seen from above at an angle, a lamp over it, people (indigo silhouettes) seated along both long sides, papers and cups; the two cards slide to the ends of the table: A NEGOTIATION|y|the table|
T.13|And what's on the table|M|your hand (yellow sleeve, as in H.04) comes up from your side of the table and sets one gold hour block down in the middle: YOUR HOURS (it lands on "your hours")|n|your hand|
T.14|It's whether you can|M|your hand comes back and sets an empty card with a gold frame beside the hour block: NO (it glows on "say no"); the camera pushes toward it, the word sinks out of the field|y|PORTAL into the NO field (seam into c02)|
M.01|Elon Musk has a simpler|E|inside the NO field: a name card ELON MUSK (type, no photo, no logo) on night blue; caps US-SAUDI INVESTMENT FORUM · NOV 2025|y|the name card|
M.02|His companies build A.I.|E|beside the name two plain symbols, a chip and a robot-arm silhouette (his products, no logos); the quote "work will be optional" writes itself (ORIGINAL wording), a span IN 10–20 YEARS|y|the two symbols|
M.03|A man|E|the two symbols slide onto a maker's tag hanging from the quote: HE BUILDS THE ROBOTS (faktencheck 15.12 #7: not "sells"; the VO may change to "A man building robots", so anchor on "every reason")|n|the word OPTIONAL|
M.04|And he's mixing up two|E|the word OPTIONAL splits into two cards side by side|y|the two cards|
M.05|Machines can make work|M|the left card opens on a hall where machine discs run the line alone, no people at the benches: UNNECESSARY|n|the right card|
M.06|They can't make it|E|right card: OPTIONAL; the disc reaches for it and cannot fill it|n|the right card|
M.07|Optional means you can|S|the right card opens into a 2050 street at dusk: you stand on firm paving at a workshop gate, raise a hand and say NO; you stay standing, nothing gives way: NO, AND NOT FALL|y|the paving line|
M.08|A robot that can do|E|the rent receipt from the hook slides in without a stamp, the PAID field empty; the machine disc beside it cannot fill it: DOESN'T PAY YOUR RENT|n|the empty field|
M.09|Work becomes a choice|E|KERNSATZ in big serif on night blue: WORK BECOMES A CHOICE THE DAY YOU CAN AFFORD TO SAY NO ("SAY NO" gold), then 0.5 s of quiet|y|the four words of the second line|*
S.01|That day comes in steps|E|four flat tiles in a row light up one after another, left to right: 1 · 2 · 3 · 4 STEPS (tiles, not stairs, not a ladder)|y|the four tiles|
S.02|Picture your timesheet|W|LEITBILD 2: the four tiles become the four lines of THE TIMESHEET 2050, which grows into the golden sun over the night town; header YOUR WEEK · 2050|n|the four lines|A
S.03|Four empty lines|M|close on the sheet: four grey empty lines, each starting NO ___|n|the bottom box|A
S.04|And at the bottom|M|the box at the bottom lights: HOURS: ___|n|the box|A
S.05|When can that box say|M|in the box the words YOUR CHOICE appear as a pale ghost and fade again (a question, not yet)|n|the lines|A
S.06|The first three already|E|lines 1–3 slide off the sheet onto a flat world map and land as pins: MEXICO (1) · SINGAPORE (2) · GERMANY and U.S. EAST COAST (3); the sheet waits at the side|y|the map pins|
S.07|The fourth is still|E|line 4 stays grey with a question mark: STILL BEING FOUGHT OVER; the sheet shrinks into the HUD corner (top right), where it stays as the film's clock|n|line 1 → the chapter card|
1.01|First no: no to the|E|CHAPTER CARD: line 1 pulls out of the HUD sheet and fills the frame: NO 1 OF 4 · NO TO THE FIFTH DAY (gold; sign: a week of five day tiles, the fifth lifts off); counting strip of four marks|y|the five day tiles|K
1.02|Does a shorter week|E|the five day tiles MON–FRI; the fifth wobbles but stays: BY ITSELF?|n|the tiles|
1.03|Belgium gave workers|M|BELGIUM: an office in Belgium (window, desk, a manager silhouette); a worker slides a request card 4 DAYS? across the desk; caps THE RIGHT TO ASK|y|the request card|
1.04|Fewer than one in a|E|a grid of 100 small figure glyphs, one lights: FEWER THAN 1 IN 100 TOOK IT; source ACERTA · DATA 31 MAR 2025|n|the lit glyph's week|
1.05|It meant the same hours|E|five day bars of 8 h squeeze into four longer bars of 10 h: SAME HOURS · 4 LONGER DAYS|n|the long bar|
1.06|That hour and a half|E|the +1.5 H stretch from the hook returns with a label TRACKING SOFTWARE · A LINK, NOT PROOF|n|the bar|
1.07|But a large Danish study|E|DENMARK (outline): a study card HUMLUM & VESTERGAARD · 2025/26 · SAME DIRECTION|y|the study card|
1.08|A.I. saved people time|E|saved time pours out of a screen as hour blocks and bounces off two papers, HOURS and PAY; both stay unchanged: NOTHING MEASURABLE|n|the bounced blocks|
1.09|So what does turn saved|E|the saved hour blocks pile up unused; the question SAVED TIME → FREE TIME? HARD CUT right after the question|n|(hard cut; form rhyme: the pile of blocks → one week bar)|MR
1.10|Cutting the hours on|E|one week bar; a clean gold cut takes a piece off its end: CUT ON PURPOSE|y|the cut bar|
1.11|In the biggest study yet|E|a world map: six countries light up (AU · CA · IE · NZ · UK · US): THE BIGGEST STUDY YET|y|the map|
1.12|Burnout fell|E|gauge BURNOUT: the needle falls|y|gauge 2|
1.13|Satisfaction rose|E|gauge SATISFACTION: the needle rises|n|the gauges|
1.14|Juliet Schor, who co-led|M|lower third JULIET SCHOR · BOSTON COLLEGE · CO-LED THE RESEARCH; the two gauges slide into a 16:9 frame that opens into the clip|y|the 16:9 frame|
C3||C|ORIGINAL FOOTAGE full frame: JULIET SCHOR · BOSTON COLLEGE (tag ORIGINAL FOOTAGE · NO SMALL ENDEAVOR · JUN 2025)|y|PULL into the Mexico chart|
1.15|Mexico is doing it for|E|MEXICO (outline): five bars stepping down 48 → 46 → 44 → 42 → 40 H over 2026–2030 (a falling bar chart, NOT a ladder): FULL PAY|y|the last bar, 40|
1.16|It's in the constitution|E|the bars rest on a document edge: CONSTITUTION · ARTICLE 123|n|the document|
1.17|Even OpenAI, the company|E|a rebuilt document (no logo): OPENAI · PROPOSAL; the line "32-hour/four-day workweek pilots with no loss in pay" is marked; small: "intentionally early and exploratory"|y|the marked line|
1.18|If output holds, the|E|two arrows from the marked line: OUTPUT HOLDS → A SHORTER WEEK · or → EXTRA PAID TIME OFF|n|the document|
1.19|A company selling A.I.|E|a stamp lands on the document: SELLS A.I.|n|the document|
1.20|But it's in writing|E|the marked line glows: IN WRITING|n|the marked line|
1.21|So it takes a deal|M|at a long table two sides sign a contract; the saved hour blocks pass through its seal DEAL · LAW OR CONTRACT and come out as a shorter week at FULL PAY|y|the seal|
1.22|First line on your|E|the timesheet (document size, no sun) comes out of the HUD; line 1 fills in gold: NO TO THE FIFTH DAY · 40 → 32 · FULL PAY|n|line 1|L *
1.23|Forty becomes thirty|E|in line 1 the 40 rolls down to 32|n|the sheet|
1.24|But that's the first step|E|the camera pulls back: line 1 gold, three grey lines and the empty HOURS box remain: STEP 1 · NOT THE GOAL|n|the empty box|
1.25|A shorter week is still|M|you at your bench on a Thursday evening, the four-day week (MON–THU tiles) above you in a closed frame without a NO box: STILL A WEEK YOU CAN'T SAY NO TO|n|the sheet|
1.26|This channel exists for|S|SUBSCRIBE 1: the night town under the halls, small lit windows, people walking home; the mission line in caps|y|the town|
1.27|Want that too|S|beat|n||
1.28|Then subscribe|S|beat: a subscribe light (no logo); the HUD sheet glows|n|line 2 of the HUD sheet → the chapter card|
2.01|The second no is harder|E|CHAPTER CARD: line 2 pulls out: NO 2 OF 4 · NO TO BEING DROPPED (apricot; sign: a span between two piers); counting strip|y|the span|K
2.02|Somewhere on the way to|S|you at 52 at a desk at night (the yellow raincoat over the chair), a small year path 2026 … 2050 with a mark YOU: 52 somewhere on it|y|your screen|
2.03|The work you were best|S|on your screen the machine disc does your main task on its own, you watch|n|the screen|
2.04|Your bills don't shrink|M|three bills on the desk stay the same size while the screen glows|y|the bills|
2.05|And retirement is still|E|a line from 52 runs far to the right to RETIREMENT: STILL YEARS AWAY|n|the line|
2.06|Today, in Europe, only|E|a bar AGE 55–65: 32 % GET TRAINING (one in three)|y|the bars|
2.07|Younger workers: about|E|a second bar AGE 25–54: 49 %; source OECD · NON-FORMAL TRAINING, 2023|n|the bars|
2.08|And a year of retraining|M|you at the kitchen table at night with a training brochure; above it a strip of twelve months, every pay slot empty: A YEAR WITHOUT PAY = A YEAR'S SALARY|y|the empty months|
2.09|So who pays for that year|E|the empty year strip with a question mark|n|the strip|
2.10|In Singapore, the government|M|SINGAPORE at night (the skyline as flat shapes, no landmarks as logos); a government seal slides under the empty strip|y|the pay slip|
2.11|If you're forty or older|E|a pay slip halves but keeps standing: AGE 40+ · FULL TIME · 50 % OF WHAT YOU EARNED|n|the half slip|
2.12|Up to a cap, for as|E|a cap line across the slip and a strip of 24 months: CAPPED · UP TO 24 MONTHS|n|the months|
2.13|And where would you switch|E|the question SWITCH TO WHAT?|n|the map|
2.14|America has to fill more|M|an electrician (indigo silhouette) at a switchboard in a new house, a cable reel; a counter: ~72,700 ELECTRICIAN OPENINGS A YEAR; source BLS PROJECTION 2025–35|y|the counter|
2.15|The second deal: lose your|E|the mechanism: JOB LOST AT 52 → a span → NEW JOB, under the span PAID WHILE YOU RETRAIN · BY LAW|n|the span|
2.16|Second line: no to being|E|the timesheet: line 2 fills in apricot: NO TO BEING DROPPED · PAID WHILE YOU RETRAIN|n|line 2|L *
2.17|But a safety net only|M|a plain safety net below a ledge; you stand in it, caught, the net sagging: ONLY AFTER YOU FALL (no falling figure)|y|the ledge|
2.18|Who decides whether A.I.|E|on the ledge a machine disc nudges a work block toward the edge: WHO DECIDES WHETHER A.I. PUSHES YOU OUT? HARD CUT right after the question|n|(hard cut; form rhyme: the disc → the disc in the chapter sign)|MR
3.01|Right now, mostly the|E|CHAPTER CARD: NO 3 OF 4 · NO TO A.I. USED AGAINST YOU (ice blue; sign: the machine disc inside a signed frame); then two company blocks BUILD A.I. · BUY A.I. hold the disc|y|the company blocks|K
3.02|Nobel economist Daron|M|lower third DARON ACEMOGLU · MIT · NOBEL PRIZE IN ECONOMICS 2024; a tool between the company blocks points away from the worker; the picture slides into a 16:9 frame|y|the 16:9 frame|
C1||C|ORIGINAL FOOTAGE full frame: DARON ACEMOGLU (tag ORIGINAL FOOTAGE · MIT STONE CENTER · JUN 2026)|y|PULL into the company blocks|
3.03|Not malice|E|the company blocks plain, without villain marks: NOT MALICE|n|a scale|
3.04|Incentives|E|a balance scale: INCENTIVES; the pan with the money sinks|y|the scale's pointer|
3.05|Which way A.I. goes|E|a tool (the disc on a handle) swings between TOWARD THE WORKER and INSTEAD OF THE WORKER: WHO HAS A SAY?|n|the handle|
3.06|And a say can be won|E|a hand in the yellow sleeve sets the handle toward the worker: A SAY CAN BE WON|n|the hall|
3.07|At Hymer, a German|S|HYMER (type only, no logo): a hall with camper vans on the line and small workers; a document slides in: A.I. AGREEMENT · WORKS COUNCIL + MANAGEMENT|y|the document|
3.08|No A.I. surveillance|E|the document, line 1 lights: NO A.I. SURVEILLANCE OF HOW PEOPLE BEHAVE OR PERFORM|n|line 2|
3.09|No A.I. in personnel|E|line 2 lights: NO A.I. IN PERSONNEL DECISIONS WITHOUT THE COUNCIL'S CONSENT OR AN ARBITRATION RULING|n|line 3|
3.10|As the head of Hymer's|E|a quote card: "YOU DON'T GET AN AGREEMENT LIKE THAT BY SMILING." · JANUSZ EICHENDORFF · CHAIR, GROUP WORKS COUNCIL, HYMER (translated)|n|the port|
3.11|On America's East Coast|S|a port at dusk: container cranes, a ship, small dockworkers; caps U.S. EAST COAST|y|the crane|
3.12|No fully automated|M|a sign on a crane: NO FULLY AUTOMATED TERMINALS · UNTIL 2030|n|the pay bar|
3.13|And, by their union's|M|over the dock a pay bar grows: +62 % OVER THE CONTRACT; caps BY THE UNION'S COUNT|n|the 16:9 frame|
3.14|Duncan Crabtree-Ireland|M|lower third DUNCAN CRABTREE-IRELAND · CHIEF NEGOTIATOR, SAG-AFTRA; a 16:9 frame opens|y|the 16:9 frame|
C6||C|ORIGINAL FOOTAGE full frame: DUNCAN CRABTREE-IRELAND (tag ORIGINAL FOOTAGE · SAG-AFTRA · AFL-CIO CONVENTION, JUN 2026)|y|PULL into the agreement frame|
3.15|The third deal: no A.I.|E|the mechanism: the machine disc enters a workplace only through a signed agreement frame: NO A.I. WITHOUT AN AGREEMENT|n|the frame|
3.16|Third line: no to A.I.|E|the timesheet: line 3 fills in ice blue: NO TO A.I. USED AGAINST YOU · NO A.I. WITHOUT AN AGREEMENT|n|line 3|L *
4.01|Three lines|E|the timesheet: three filled lines; the HOURS box still empty|n|the three lines|
4.02|Shorter weeks, softer falls|E|each line shows its short name: SHORTER WEEKS · SOFTER FALLS · A SAY OVER A.I.|n|the lines|
4.03|That makes work better|E|caps BETTER WORK beside the three lines|n|the box|
4.04|It doesn't make it a|E|the HOURS box stays empty: NOT A CHOICE YET|n|the rent receipt|
4.05|As long as your rent|M|the rent receipt hangs on one string from a wage slip (WAGE ALONE); you stand under it at a job you'd rather leave|y|the string|
4.06|It's a fall|M|you step away from the job: the string goes slack and the receipt tips over the edge: IT'S A FALL (the receipt falls, never the figure)|n|the empty ground|
4.07|So the fourth no needs|E|CHAPTER CARD: NO 4 OF 4 · NO TO A JOB YOU'D RATHER LEAVE (cream; sign: a floor plank); then a floor slides in under you: AN INCOME NOT TIED TO YOUR WAGE ALONE|y|the floor|K
4.08|Enough to live on, for|E|an arrow from A.I. GAINS flows into the floor: ENOUGH TO LIVE ON · FOR EVERYONE; small HOW TO PAY FOR IT → NEXT FILM (principle only, no numbers)|n|the floor|
4.09|With a floor under you|M|you stand on the floor and raise a hand: NO; the floor holds|n|the timesheet|
4.10|Fourth line: no to a job|E|line 4 fills in cream: NO TO A JOB YOU'D RATHER LEAVE|n|the box|L
4.11|And the box at the bottom|W|LEITBILD 3: the timesheet grows into the golden sun over the night town again, all four lines lit; the HOURS box writes YOUR CHOICE (pale: a scenario); the town's windows light up|n|the word CHOICE|A *
4.12|But some serious thinkers|E|the word CHOICE gets a question mark: WHAT GIVES A LIFE ITS WORTH? HARD CUT right after the question|n|(hard cut; form rhyme: the box → Sandel's name plate at the same place)|MR
D.01|Harvard philosopher Michael|M|lower third MICHAEL SANDEL · POLITICAL PHILOSOPHER, HARVARD; beside it the words EARN A LIVING|y|the words|
D.02|It's how we contribute|E|the words grow into three: EARN · CONTRIBUTE · BE RECOGNIZED (the last two gold)|n|the year|
D.03|Here he is, in twenty|M|a 16:9 frame with the year 2020 opens|n|the 16:9 frame|
C5||C|ORIGINAL FOOTAGE full frame: MICHAEL SANDEL (tag ORIGINAL FOOTAGE · LSE SCHOOL OF PUBLIC POLICY · SEP 2020)|y|PULL into the three words|
D.04|He's right|E|caps HE'S RIGHT under the three words|n|the 2050 card|
D.05|So the good twenty fifty|S|2050: a bright workshop street at dusk, people at work in open workshops (benches, a bakery, a repair shop); caps NOT A WORLD WITHOUT WORK|y|three workshops|
D.06|Dignity comes from work|M|three of the workshops light one after another with a word: CHOSEN (you at your bench) · VALUED (a customer takes a finished piece) · A SAY (a small meeting) → DIGNITY|y|the street rolls up into the price list|
P.01|None of this is free|E|THE PRICE: a list on a long receipt, one item per sentence: TRIALS SO FAR: VOLUNTEER COMPANIES ONLY|y|the list|
P.02|Thirty-two hours instead|E|item 2: 40 → 32 H = +25 % PER HOUR|n|the list|
P.03|Where A.I. can't deliver|E|item 3: OR OWNERS GIVE UP PROFIT, OR PRICES RISE (faktencheck 15.12 #2 wording)|n|the list|
P.04|Retraining pay costs|E|item 4: RETRAINING PAY: PUBLIC MONEY|n|the list|
P.05|A say slows A.I. down|E|item 5: A SAY: SLOWER A.I. IN PLACES|n|the list|
P.06|The floor needs|E|item 6: THE FLOOR: A PUBLIC SHARE OF WHAT A.I. EARNS · VOTERS MUST AGREE (principle only; faktencheck 15.12 #3 wording)|n|the list|
P.07|And it asks something of|M|item 7 opens into a picture: you raise a hand in a meeting among colleagues, then sit at a training bench: YOU: SPEAK UP · LEARN IN YOUR FIFTIES|n|the receipt rolls into a time line|
W.01|Mexico's week starts|E|THE PATH: a time line, 2027 → 2030 solid: MEXICO 48 → 40 H (FACT)|y|the time line|
W.02|One possible path from|E|after 2030 the line turns dashed: SCENARIO · ONE POSSIBLE PATH; 2035: 32 H IN LEADING INDUSTRIES · PAID RETRAINING FROM 50|n|the line|
W.03|By twenty forty, the|E|2040: THE SHORTER WEEK IS NORMAL · A.I. ONLY WITH AN AGREEMENT|n|the line|
W.04|By twenty fifty, a floor|E|2050: A FLOOR FOR EVERYONE|n|the 2050 node|
W.05|Then the box reads: your|M|the 2050 node opens into the HOURS box: YOUR CHOICE glows full|n|the box|
W.06|For everyone, not just|S|a long street at dawn full of small people going to work, many lit windows: FOR EVERYONE, NOT JUST THE RICH|y|a notebook|
N.01|In the next twelve months|M|NEXT 12 MONTHS · 1: you at your desk today, a notebook; your hand writes the hours A.I. saved: MON 1.5 H · WED 2 H …|y|the notebook|
N.02|Hours you can show are|E|the written hours stack into a block that slides onto a table: SHOW → NEGOTIATE|n|the table|
N.03|Ask for an A.I. agreement|M|2: you and two colleagues hand an agreement sheet like Hymer's across a desk: ASK FOR AN A.I. AGREEMENT|y|the sheet|
N.04|It protects you from|E|a shield over the sheet: NOT WATCHED · NOT DECIDED ABOUT WITHOUT YOUR SAY|n|the shield|
N.05|Learn your next skill|M|3: you at a training bench in an evening class; above, a path with a mark at 55, your dot well before it|y|the path|
N.06|It protects you from being|E|behind 55 the training line drops away; you are already past it: NOT DROPPED FROM TRAINING|n|the path|
N.07|And ask anyone who wants|M|4: a town-hall meeting, you stand and ask a candidate; a plan card with three empty fields HOURS · RETRAINING · FLOOR: ASK FOR THEIR PLAN (no ballot box)|y|the three fields → the timesheet box|
E.01|So who writes "your|M|LEITBILD 4: the timesheet sun over the night town, four lines lit, the HOURS box empty; a pen above it|n|the pen|A
E.02|Not a machine|M|the machine disc drifts toward the box and stops short: NOT A MACHINE|n|the box|A
E.03|You do, with the people|S|your hand in the yellow sleeve writes YOUR CHOICE into the box, colleagues (indigo silhouettes) beside you|y|the written words|A *
E.04|Work becomes a choice|E|the KERNSATZ returns as type (as M.09): WORK BECOMES A CHOICE THE DAY YOU CAN AFFORD TO SAY NO|n|"SAY NO"|
E.05|And every no you win|E|the four lines light one by one, each a no won together; the sheet comes closer: THAT DAY COMES CLOSER|n|the sheet|
E.06|This channel exists so|M|SUBSCRIBE 2: the town at dawn under the timesheet sun; the mission line in caps|n|the town|
E.07|Want a future where work|M|beat|n||
E.08|Then subscribe|M|beat: a subscribe light (no logo)|n||
E.09|Want to learn how films|M|a desk with the sketches of this film's timesheet (the making)|y|the sketch|
E.10|I will share my knowledge|M|beat|n||
E.11|The waitlist is in the|M|beat: PINNED COMMENT label|n|the window|
E.12|Monday morning, twenty|S|END PICTURE: the hook's Monday morning returns: the town at dawn, the lit window|n|the table|
E.13|Your rent is paid|S|the receipt PAID on the table|n|the card|
E.14|You go in anyway, because|S|you walk to the workshop again, card in hand|n|the receipt|
E.15|If your rent no longer|E|the PAID stamp lifts off the receipt and turns into a question: WHERE DOES THE MONEY COME FROM?|n|the question|
E.16|Next film: Your Money|M|card NEXT FILM: YOUR MONEY IN 2050|y|the town|
END||S|~15 s calm end picture: the timesheet sun over the night town, you walking on the walkway; left and right thirds free for the end cards|n||
"""
ROWS = []
for line in R.strip().splitlines():
    f = line.split('|'); f += [''] * (7 - len(f))
    ROWS.append((f[0], f[1] or None, f[2], f[3], f[4], f[5], f[6]))
CHUNKS = [('c01', 'H.01', 'LEAD', 'HOOK: the timesheet sun (thumbnail A), Monday morning 2050, rent PAID, you go in anyway, the card terminal IN · BY CHOICE · TODAY: saved hour blocks, WORK YOU CHOOSE?, longer days (7.6 vs 8.4-9.1 h), not up to the machines, Germany vs U.S. (same machines, different deals), not a forecast, the negotiating table: YOUR HOURS + the NO field'),
          ('c02', 'M.01', 'B1', 'Musk: name card, "work will be optional", he sells the robots, OPTIONAL splits: UNNECESSARY vs OPTIONAL, you say NO and stand, the receipt without a stamp, KERNSATZ · four steps, THE TIMESHEET 2050 (leitbild 2), four empty lines, HOURS box, three lines exist on Earth (map), the fourth still fought over → HUD'),
          ('c03', '1.01', 'B1', 'NO 1 OF 4 chapter card, the fifth day tile, Belgium (< 1 in 100, same hours squeezed), tracking software, Danish study, saved time → free time? (MR 1 hard cut) · cut on purpose, six countries, burnout / satisfaction gauges, Schor lower third, CLIP C3'),
          ('c04', '1.15', 'B1', 'Mexico 48 → 40 (constitution), the OpenAI proposal (sells A.I., in writing), the deal mechanism, LINE 1 fills (40 → 32), first step not the goal, a week you can\'t say no to, SUBSCRIBE 1'),
          ('c05', '2.01', 'B2', 'NO 2 OF 4 chapter card, you at 52, the machine does your work, bills, retirement far, training 32 % vs 49 %, a year without pay, Singapore (50 %, capped, 24 months), electricians ~72,700 a year, the deal, LINE 2 fills, the safety net, who decides? (MR 2 hard cut)'),
          ('c06', '3.01', 'B2', 'NO 3 OF 4 chapter card, build / buy A.I., Acemoglu lower third, CLIP C1, not malice, incentives scale, the tool that points, a say can be won, Hymer agreement (2 lines + quote), East Coast port (no full automation until 2030, +62 %), Crabtree-Ireland lower third, CLIP C6, the agreement frame, LINE 3 fills'),
          ('c07', '4.01', 'B2', 'three lines, better work, not a choice yet, the receipt on the wage string, it\'s a fall, NO 4 OF 4 chapter card, the floor, A.I. gains → floor, NO on the floor, LINE 4 fills, LEITBILD 3: HOURS: YOUR CHOICE (wow), what gives a life its worth? (MR 3 hard cut)'),
          ('c08', 'D.01', 'B3', 'Sandel lower third, earn / contribute / be recognized, 2020, CLIP C5, he\'s right, not a world without work, CHOSEN · VALUED · A SAY · THE PRICE list (seven items)'),
          ('c09', 'W.01', 'B3', 'THE PATH 2027 → 2050 (fact solid, scenario dashed), the box reads YOUR CHOICE, for everyone · NEXT 12 MONTHS: notebook, agreement sheet + shield, the path before 55, the plan card HOURS · RETRAINING · FLOOR'),
          ('c10', 'E.01', 'B3', 'LEITBILD 4: who writes YOUR CHOICE? not a machine, you with colleagues (wow), KERNSATZ, every no brings it closer, SUBSCRIBE 2, waitlist, END PICTURE Monday morning returns, where does the money come from?, NEXT FILM card, end screen (15 s)')]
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
    mrs = [r[0] for r in ROWS if 'MR' in r[6].split()]; ks = [r[0] for r in ROWS if 'K' in r[6].split()]; ls = [r[0] for r in ROWS if 'L' in r[6].split()]
    ft = lambda x: f'{int(x // 60)}:{x % 60:04.1f}'
    starts = set(round(x, 3) for x in st); miss = []; prev_end = True
    for k, w in enumerate(ws):
        if prev_end and round(w['s'], 3) not in starts: miss.append((w['s'], w['w']))
        prev_end = bool(re.search(r'[.?!]["”]?$', w['w'])) and not (ABBR.match(w['w']) and k + 1 < len(ws) and ws[k + 1]['w'][:1].islower())
    visits, prev = [], False
    for r in ROWS:
        isA = 'A' in r[6].split()
        if isA and not prev: visits.append(r[0])
        prev = isA
    src = os.path.relpath(TF, CODE) if TF.startswith(CODE) else TF
    o = ['# Film 97 · "Your Job in 2050 If We Get AI Right" · shot list (binding, one row per sentence)', '',
         f'Generated by `tools/shots97.py` from `{src}`{" (PROVISIONAL timing from " + TM.get("source", "?") + " at ≈ 2.44 words/s, re-run when audio/timing.json lands)" if prov else " (real VO)"}, duration {dur:.1f} s. Edit the rows in the script, never this file. **Code anchors on row ids and phrases, never on seconds.**', '',
         '## 1 · Numbers (REGELN §13.2, computed before animating)', '',
         f'- **Explainer share (weighted EXPL 1 · MIX .5 · WELT 0 · SZENE 0 · CLIP 0): {share:.1f} %** over {ft(span_s)} (target 60-70 %; the timesheet sun, Monday morning, the desk at 52, the halls and the port carry feeling, the graphics carry understanding).',
         '- Seconds by type: ' + ' · '.join(f'{NAME[k]} {v:.0f} s ({v / span_s * 100:.0f} %)' for k, v in sorted(sec.items(), key=lambda kv: -kv[1])),
         f'- Rows: {len(ROWS)} · new motifs: {new} · leitbild visits (THE TIMESHEET 2050 as the golden sun, thumbnail A): {len(visits)} ({", ".join(visits)}; rows {", ".join(anchors)}) · wow moments (*): {len(wows)} ({", ".join(wows)}) · chapter cards (K): {", ".join(ks)} · lines filled (L): {", ".join(ls)}.',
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
    o += ['', '## 4 · Do not repeat (worlds of earlier films, abgrenzung.md §7 and the channel)', '',
          '- **#81 / #72 (doors):** no door anywhere: nobody walks through a door, no front door, no door counter. You leave home and arrive at work by a street walk and a card terminal; the picture goes in through a WINDOW (H.03, E.12).',
          '- **#79 / #31 (the ladder):** no ladder, no rungs, no stairs to climb. Mexico\'s 48 → 40 is a falling BAR chart (1.15); "steps" in S.01 are four flat tiles in a row.',
          '- **#74 Your Life in 2050 If We Get AI Right:** no alarm clock, no granddaughter, no robot roof, no boat-builder neighbour, no dividend day; its 2050 village look is not copied: our 2050 is the night town of halls under the timesheet sun.',
          '- **#15 AI Isn\'t Giving Us Free Time:** no water fetching, no Kellogg factory, no Ford assembly line; the words "time dividend" never appear on screen; no clock face (time = hour blocks and the timesheet).',
          '- **#95 The Road to the Good 2050 (the film before):** no road with milestones, no switch levers, no year counter, no price tags on levers, no kitchen-table lamp-and-tablet set, no woven net of gauges. Our clock is the TIMESHEET in the HUD corner; the hook\'s table is seen from ABOVE as a still life (receipt, cup, card); the safety net in 2.17 is a plain net under a ledge.',
          '- **#87 / #96 (sister films):** no UBI, Alaska, dividend or "citizen\'s account" graphics (the floor in 4.07-4.09 is a principle: a plank and an arrow from A.I. GAINS, no amounts); no wage-insurance, Year Up or apprenticeship pictures.',
          '- **#90 (ballots, polling booth):** N.07 is a candidate\'s PLAN card with three fields, never a ballot or a ballot box.',
          '- **Channel bans:** humanoid robots in the foreground (machines are cyan disc heads; robot arms only as distant silhouettes in the halls, as in the thumbnail), brains, matrix code, circuit boards, real logos (names in type only: OPENAI, HYMER, SAG-AFTRA), photos or faces of real people (name cards and lower thirds; faces only in the real clip footage), red, flags (country outlines and type), AI images in the film, falling figures (REGELN §13.14: figures upright; in 2.17 and 4.06 the receipt falls, not you).']
    open(os.path.join(CODE, 'docs', 'shots.md'), 'w').write('\n'.join(o) + '\n')
    print(f'{len(ROWS)} rows · explainer share {share:.1f} % over {span_s:.0f} s · ' + ' '.join(f'{k} {v:.0f}s' for k, v in sec.items()) + f' · new {new} · visits {visits} · timing {TF}')
    if miss: print('SENTENCES WITHOUT A ROW:', [(ft(s), w) for s, w in miss])
    tm = {r[0]: st[i] for i, r in enumerate(ROWS)}
    json.dump([{'id': r[0], 'phrase': r[1], 'type': r[2], 't': tm.get(r[0])} for r in ROWS], open(os.path.join(CODE, 'data', 'rows.json'), 'w'))
if __name__ == '__main__': main()
