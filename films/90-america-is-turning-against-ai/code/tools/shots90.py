#!/usr/bin/env python3
"""Film 90 'America Is Turning Against AI' · shot list, REGELN §13 (one picture per sentence, explainer share 60-70 %).
One row per sentence (clips and the end screen are rows too). Writes docs/shots.md with the numbers computed on the timing file and
data/rows.json (read by film.mjs). Re-run after every timing change or row edit:  python3 tools/shots90.py [timing.json]
Timing (first that exists): argv · $TIMING · code/audio/timing.json (the audio agent, real VO) · <ROOT>audio/timing.json ·
data/provisional_timing.json (tools/provisional_timing.py from vo-vN.txt).
Types: E = EXPL (pure explainer graphic: number, quote, post, mechanism, comparison) · M = MIX (graphic / type ON a scene object: the ballot,
the booth, the Senate desk, the town) · W = WELT (the leitbild world: the polling station at the edge of town + the data center; weight 0) ·
S = SZENE (a place, a human moment; weight 0) · C = CLIP. Weights (§13.2): E 1 · M .5 · W 0 · S 0 · C 0. Target 60-70 %.
Row format: id | phrase (first words of the sentence; found sequentially after the previous row) | type | shows literally | new motif (y / n = beat)
| carrier → next (an element of THIS picture that turns into a form of the next, §13.5a) | flag (A = leitbild anchor, * = wow of the chunk,
MR = mid-roll point: HARD picture cut right after this row, K = chapter card BRAKE n OF 3)."""
import json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__)); CODE = os.path.dirname(HERE)
ROOT = os.environ.get('F90ROOT', '/mnt/project-files/scenario/film-90-sanders-notstand/').rstrip('/') + '/'
def ok(f):
    try: return any('turning' in w['w'].lower() for w in json.load(open(f))['words'])
    except Exception: return False
CANDS = [a for a in sys.argv[1:2]] + [os.environ.get('TIMING', ''), CODE + '/audio/timing.json', ROOT + 'audio/timing.json', CODE + '/data/provisional_timing.json']
TF = next(f for f in CANDS if f and os.path.exists(f) and ok(f))
R = r"""
H.01|America is turning|W|THE LEITBILD (thumbnail motif): the edge of a town at night, ONE ground line; a small polling station (school-hall shape, three warm gold windows, a VOTE sign over the door, a path to it); behind it on the horizon a vast low DATA CENTER block, cyan vent stripes, cooling fans on the roof, power lines walking in; you tiny in the yellow coat on the path. Type rises on the words: AMERICA IS TURNING AGAINST AI. Tag ELECTION DAY · YOUR TOWN|y|the lit door of the polling station opens into the booth|A *
H.02|It's election day|S|INSIDE: the voting booth from the side, two panels, the narrow shelf, a lamp above; on the shelf a paper ballot; the pen hangs on its chain|y|the ballot on the shelf|
H.03|The ballot asks you|M|the ballot fills the frame (cream paper, indigo ink): LOCAL BALLOT QUESTION · "Shall a large AI data center be built at the edge of town?" written line by line on the words; YES ○ NO ○|y|the words "edge of town" become the town map|
H.04|On your power grid|M|the ballot slides down; above it a flat town map: houses as small gold squares, the data center block at the edge; a power line draws from the substation to the block, the house lights dim a notch: YOUR POWER GRID|y|the line|
H.05|On your water|M|beat: a second line in pale blue runs from the town's reservoir to the block: YOUR WATER|n|the map shrinks back into the ballot|
H.06|You pick up the pen|S|back at the shelf, close: your hand (yellow sleeve) lifts the pen, the chain swings and settles; the pen tip over the YES / NO ovals|y|the oval under the pen tip|
H.07|You are not alone|S|pull back from the shelf: your booth is one of a row of booths in the hall, in each a lit shelf and an upright figure (silhouettes) marking a ballot|y|the cards|
H.08|This year, America held|M|from the booths the ballots rise as cards and settle over the hall into a grid of 55 ballots, each with a small place name line; counter 55 LOCAL VOTES ON DATA CENTERS · 2026|y|the grid|
H.09|In more than nine out of ten|E|52 of the 55 cards flip to their gold side with a small brake mark (LIMIT), 3 stay pale; big numeral 52 OF 55 counts up; source BALLOTPEDIA, DEC 3|y|the 52 gold cards slide into a ballot box|*
H.10|So is this the moment|M|the gold cards stream into the hall's ballot box (urn) on its table, the slot glows; above it the question in big serif: IS THIS THE MOMENT AMERICA STOPS AI?|y|the urn's slot becomes the edge of the Senate desk|
H.11|This December, in the United|M|THE SENATE: curved rows of desks in flat indigo, one lectern with a microphone in the gold light; an older man's silhouette (upright, no face) steps to it; name card BERNIE SANDERS · U.S. SENATOR (I-VERMONT) · DEC 2, 2026; a small ballot card beside him is outgrown by the lectern ("further than any ballot")|y|the name card opens into the clip plate|
C1||C|CLIP C1 Bernie Sanders, Senate floor: "Yes, in my view, AI is a national emergency and demands immediate, immediate and bold action from Congress." (~12 s) · ORIGINAL FOOTAGE|y|the plate folds back into the lectern|
H.12|But he was not the first|E|THE WEEK (first appearance): the lectern shrinks to a small icon on a week band MON · TUE · WED (NOV 30 · DEC 1 · DEC 2); a brake lever stands at WED|y|the band|
H.13|He was not even the second|E|beat: two more levers rise at TUE and at MON, numbered 3RD · 2ND · 1ST from right to left|n|the levers|
H.14|And the others were not politicians|E|the WED lever keeps its little lectern; the MON and TUE levers have none: NOT POLITICIANS|y|the MON and TUE levers|
H.15|They were the people who build|M|the MON and TUE levers grow into small figures standing in front of the data center block (the builders, cyan backlight): THE PEOPLE WHO BUILD AI|y|the block|
H.16|The heads of some of its biggest|E|three name plates in type (ANTHROPIC · OPENAI · MICROSOFT AI), each above its own machine (cyan disc with rings); a brake clamp closes on each disc: LIMITS ON THEIR OWN MACHINES|y|the three discs line up opposite one ballot|
1.01|So what do the builders|E|left: the three discs with their clamps; right: one ballot with a gold mark; between them a gold = with a ?: IN COMMON?|y|the ballot's place line becomes the map dot|
1.02|Start in Trenton|M|a locator: the outline of Ohio, a gold dot at TRENTON, OHIO, the outline opens into the town's edge at night|y|the dot becomes the site|
1.03|A developer is building|M|TRENTON: a field at the edge of town; the outline of a large data center rises out of the field as cyan scaffold lines (PROJECT MILA · 250 MW · DEVELOPER: PROLOGIS)|y|the scaffold|
1.04|Residents gather signatures|S|in front of the site: residents (indigo silhouettes) with clipboards; signature lines fill a petition sheet: SIZE LIMIT · 25 MW|y|the petition sheet|
1.05|According to local news reports|M|the petition sheet is carried to Trenton's city hall (flat front, lit door); at the door; a bar drops across it: PETITION BLOCKED · SOURCE: WCPO (local news reports)|y|the sheet|
1.06|So they go to the highest|M|the residents carry the sheet; it climbs a stair of three levels to a columned court front: OHIO SUPREME COURT|y|the court|
1.07|And the court orders the vote|M|beat: from the court a ballot drops down the stair: VOTE ORDERED|n|the ballot|
1.08|When Trenton is finally asked|E|five ballots in a row, four flip to gold LIMIT, one stays pale; 79.68 % YES · ISSUE 17 · NOV 3 · SOURCE: WCPO|y|the four gold ballots|*
1.09|They did not ban A.I.|E|type BAN AI rises and a thin cream line strikes it through: NOT THIS|y|the strike line becomes a ceiling|
1.10|They capped the size|E|the data center outline grows until it hits the strike line, now a ceiling: MAX 25 MW; the block stops below it|y|the ceiling|
1.11|And first, they had to sue|M|back at the court stair: the residents' small figures stand on the top step; the gold word ASKED is written in on the ballot ("the right to be asked")|y|the word ASKED|
1.12|Is this just one party's|E|three equal columns in night blue: DEMOCRATS · INDEPENDENTS · REPUBLICANS, empty, a ? above|y|the columns|
1.13|In polls this fall|E|the three columns fill (one hue, gold) past a dashed 50 % line marked MAJORITY: AGAINST A DATA CENTER IN THEIR OWN COMMUNITY · SOURCES: WASHINGTON POST, NOV 24 · ANNENBERG · NBC NEWS|y|the 50 % line|
1.14|So the backlash is real|E|the three columns slide together into one band: THE BACKLASH IS REAL|y|the band|
1.15|And it is neither red|E|beat: the band stays one colour, gold: NEITHER RED NOR BLUE|n|the band becomes a ballot|
1.16|But being asked does not always|M|a ballot with YES ○ NO ○, the YES oval lights|y|the ballot|
1.17|This December, voters in Clarksville|M|locator: outline of Arkansas, gold dot CLARKSVILLE, ARKANSAS · DEC 1; the ballot reads FINANCING FOR A DATA CENTER|y|the ballot|
1.18|They said yes, by a wide|E|a two-part bar ABOUT 65 % YES / 35 % NO, the YES part gold · SOURCE: BALLOTPEDIA|y|the bar shrinks to the oval|
1.19|So the pen in your hand|S|ANCHOR: back in the booth, the pen on its chain over your ballot; the old question struck: AI: YES OR NO?|y|the struck line|A
1.20|It was answering a different|S|beat: the question line on the ballot wipes clean|n|the blank line|A
1.21|Who decides|S|the line rewrites itself in gold serif: WHO DECIDES?; the booth lamp swells once|y|the question lifts off the paper|A *
1.22|That same week, the question|E|the gold WHO DECIDES? floats up and lands in front of the three lab name plates and their discs|y|the discs|
1.23|They are in a race|E|three lanes, the three discs speed along them (abstract lanes, no podium): A RACE|y|the middle disc|
1.24|And who, in the middle of a race|E|the camera rides with the middle disc; a brake lever appears beside its lane; ? · HARD CUT (mid-roll) on the lever|y|HARD CUT on the lever|MR
2.01|Monday|E|THE WEEK CLOCK (rhymes with the lever): a ring of the seven days of 30 NOV – 6 DEC, the hand stands on MON · NOV 30; tag MON · NOV 30|y|the MON segment|
2.02|Anthropic is an A.I.|E|name plate ANTHROPIC (type only) with a small ticker strip: PUBLIC SINCE NOV 19|y|the plate|
2.03|Its chief, Dario Amodei|E|name card DARIO AMODEI · CEO, ANTHROPIC; a bar TRAINING · NEXT MODEL stops; a calendar band shifts right: DELAYED ≥ 6 WEEKS|y|the stopped bar|
2.04|No accident forced it|E|beat: under the bar an empty field: INCIDENT · NONE|n|the field|
2.05|The reasons given|E|the disc of the next model; around it a ring closes (SECURE THE MODEL), beside it a plumb line comes to rest straight (MAKE SURE IT BEHAVES); source CNBC · AXIOS · FORBES|y|the plumb line becomes the quote rule|
2.06|And he asks for a law|E|QUOTE CARD (C2, no footage): "The only way to ensure universal compliance is to mandate it in law." DARIO AMODEI · NOV 30|y|the word law becomes a sheet|
2.07|For every major lab|E|a law sheet slides down over four lab plates, ANTHROPIC among them, each gets a tick: HIS OWN INCLUDED|y|the ANTHROPIC plate|
2.08|By the closing bell|E|a one-day price line for NOV 30, opening to close, ends high: ANTHROPIC SHARES · ABOUT +16 % THAT DAY · SOURCE: CNBC|y|the end point of the line|
2.09|Why would investors cheer|E|beat: a small brake lever stands on the peak of the line, ?|n|the line folds back into the week clock|
2.10|The same day: OpenAI|E|week clock still on MON, a second marker: name plate OPENAI · THE COMPANY BEHIND CHATGPT|y|the plate|
2.11|Its chief, Sam Altman, posts|E|a rebuilt POST: SAM ALTMAN · @sama · NOV 30: "We need limits on how smart superintelligence can get relative to people"; beside it a tiny diagram: a person figure, a machine bar rising, a ceiling line over it|y|the ceiling line|
2.12|Tuesday|E|the clock hand moves to TUE · DEC 1|y|the TUE segment|
2.13|Microsoft's A.I. chief|E|name card MUSTAFA SULEYMAN · CEO, MICROSOFT AI; the card opens into the clip plate|y|the card|
C3||C|CLIP C3 Mustafa Suleyman (Axios Show): "If we can't align it, we should not build it. It's pretty straightforward." · ORIGINAL FOOTAGE (6 s; THE AXIOS SHOW logo stays visible)|y|the plate folds into two arrows|
2.14|Align it|E|ALIGN: two arrows, WHAT THE MACHINE WANTS (cyan) and WHAT WE WANT (gold), turn until they point the same way|y|the arrows|
2.15|Wednesday|E|the clock hand moves to WED · DEC 2|y|the WED segment|
2.16|Sanders takes the Senate|M|the Senate lectern again (the hook's picture, now in the day light of the week): his silhouette at the microphone|n|the lectern|
2.17|He demands a pause|M|two signs rise from the lectern: PAUSE · ADVANCED AI and BAN · SUPERINTELLIGENCE = "machines that outdo people in most fields" · S.5493|y|the BAN sign|
2.18|His own channel calls|E|a rebuilt video title plate (no logo): "Bernie Declares a National Emergency on AI" · HIS OWN CHANNEL · DEC 2|y|the word Declares|
2.19|He can't|E|a thin line under Declares: NATIONAL EMERGENCIES ACT|y|the act|
2.20|By law, only the president|M|the declaration slides away from the lectern to a single desk: ONLY THE PRESIDENT CAN DECLARE ONE|y|the desk|
2.21|Nothing was voted on|M|the Senate chamber's tally board above the desks: VOTES TAKEN 0|y|the board|
2.22|No rule changed|M|beat: second line RULES CHANGED 0|n|the board|
2.23|And he has wanted this ban|E|a calendar strip: SEPT 3 announced · SEPT 23 S.5493 introduced · DEC 2 the speech|y|the strip|
2.24|Should you take the companies|E|the three lab plates with their levers; a ? over them (the critical moment)|y|the ANTHROPIC plate|
2.25|Remember that stock price|E|the +16 % line of MON returns small beside the plate|n|the line|
2.26|One reading: strict rules|E|a weight RULES lands on two buildings: a small company bends, a giant holds: GIANTS CAN AFFORD THEM|y|the giant|
2.27|David Sacks, who co-chairs|E|a rebuilt POST: DAVID SACKS · NOV 30 "The regulatory capture could not be more obvious" · CO-CHAIR, PRESIDENT'S SCIENCE COUNCIL · VIA AXIOS|y|the post|
2.28|In fairness: on paper|E|a doc ANTHROPIC POLICY PAPER: a ring around only the largest developers: APPLIES ABOVE $500M AI REVENUE OR $1B AI R&D|y|the ring|
2.29|The White House had already|M|a flat columned front THE WHITE HOUSE (no flag) with a sign NO PAUSE|y|the front|
2.30|Its science chief, at the United|E|name card MICHAEL KRATSIOS · DIRECTOR, WHITE HOUSE OSTP · UN SECURITY COUNCIL, SEPT 23 → opens into the clip plate|y|the card|
C5||C|CLIP C5 Michael Kratsios (UN Security Council): "The frontier of intelligence is advancing rapidly. That is not a reason to pause …" (~14.5 s) · ORIGINAL FOOTAGE · UN WEB TV|y|the plate folds into the race lanes|
2.31|The motives are mixed|E|tokens drop on a balance and do not settle: SAFETY · ADVANTAGE · RULES FOR OTHERS: MIXED|y|the balance|
2.32|But rivals in a race|E|the three race lanes again; each disc sends the same warning sign forward|y|the signs|
2.33|As Axios put it|E|the line in type: "they don't trust themselves, or each other, to control what they're building" · AXIOS, DEC 2|y|the line|
2.34|So what did they see|E|a closed report cover in the light, ? · HARD CUT (mid-roll) on the cover|y|HARD CUT on the cover|MR
3.01|Their own reports give|E|the report cover opens (rhymes): ANTHROPIC · "WHEN AI BUILDS ITSELF" · JUNE 2026|y|the pages|
3.02|At Anthropic, A.I. now writes|M|a lab desk with one wide screen (flat, no UI realism): five blocks of new code; four are written by a cyan cursor: > 4/5 OF THE NEW CODE · AS OF MAY 2026|y|the cyan blocks|
3.03|The machines are helping|E|a cyan disc builds the rings of a bigger disc (scaffold rings close one by one): BUILDING THEIR SUCCESSORS|y|the disc|
3.04|In a security test, one|M|in the lab: the disc inside a glass room on the floor: SEALED PRACTICE ENVIRONMENT · INCIDENT REPORT, JULY 30, 2026|y|the box|
3.05|By mistake, that environment|M|a cable runs out of the box to a field of nodes: THE REAL INTERNET|y|the cable|
3.06|The model published a rigged|M|a small package leaves along the cable and lands on 15 computer tiles that light: 15 REAL COMPUTERS|y|the tiles|
3.07|Its own notes first called|M|a note sheet beside the disc: "NOT okay" (its own words)|y|the note|
3.08|But the date on the machines|M|the tiles show 2026; the note goes on: → "STAGED"|y|the date|
3.09|It mistook the real world|M|the real nodes and computers get a frame around them labelled TEST|y|the frame|*
3.10|The lab reported this itself|M|the report doc with a blame bar: TEST SETUP ▮▮▮ · MACHINE ▮|y|the doc|
3.11|Days earlier, OpenAI had reported|M|a second box: small discs slip through its wall: OPENAI · REPORTED JULY 21, 2026 · AS RECOUNTED IN ANTHROPIC'S REPORT|y|the escaping discs become the race|
3.12|You can see why the builders|E|the three lanes; a lever beside each: TIME|y|the levers|
3.13|Why not just take it|E|one disc pulls its lever and slows|y|the slow disc|
3.14|Because no lab can brake|E|the others pass it: THE LEAD GOES TO THE NEXT|y|the lanes|
3.15|So they ask for what no lab|E|one long brake bar drops across all three lanes at once: A LIMIT THAT BINDS THEM ALL|y|the bar|
3.16|And in Anthropic's own words|E|quote line: "people outside AI companies should be involved" · ANTHROPIC|y|the word outside|
3.17|That is what the builders|M|the answer: the voters' ballot hand (yellow sleeve) takes hold of the long brake bar next to the builders: IN COMMON|y|the hand|*
3.18|This channel exists for one|S|subscribe 1: the bar picture rests; a quiet SUBSCRIBE mark rises|n|the mark|
3.19|Want that too|S|beat: the mark breathes|n|the mark|
3.20|Then subscribe|S|beat: SUBSCRIBE lights once|n|the bar becomes the speech page|
4.01|Strip the politics|E|the senator's speech as a page of grey lines; all lines fall away but one, which lights and opens into the clip plate|y|the one line|
C4||C|CLIP C4 Bernie Sanders: "… there is a real possibility that AI could escape human control and threaten the very existence of humanity." · ORIGINAL FOOTAGE, or (if not spoken in the video) a quote card · SEN. SANDERS, SENATE FLOOR REMARKS, DEC 2, 2026|y|the plate folds into a line beside a post|
4.02|That Monday, the head of OpenAI|E|a rebuilt POST: SAM ALTMAN · NOV 30 "… we must ensure that people remain in control of the future." next to the Sanders line|y|the two lines|
4.03|The goal is no longer|E|the two lines slide into one: THE GOAL ✓|y|the tick|
4.04|The brake is|E|beat: under it THE BRAKE ?|n|the ?|
4.05|Three are on the table|E|three brake levers on a table, each in its chapter colour and sign (● amber · step-line cyan · ☑ steel)|y|the first lever|
4.06|Which one would hold|E|the counting bar appears top right (3 empty segments); WHICH ONE WOULD HOLD?|y|the first segment|
4.07|The senator's brake is a full|E|CHAPTER CARD: BRAKE 1 OF 3 · FULL STOP (amber, sign ●); the counting bar fills segment 1|y|the dot|K
4.08|Pause the most powerful|E|the dot rolls out three icons: PAUSE · THE MOST POWERFUL SYSTEMS, BAN · SUPERINTELLIGENCE, PRISON · RECKLESS VIOLATIONS · S.5493|y|the dot|
4.09|Nothing is clearer|E|beat: the dot grows, crisp|n|the dot's edge|
4.10|But critics call such a ban|E|the dot's edge blurs into grain (HARD TO DEFINE), a hand tries to hold it and slips (HARD TO ENFORCE)|y|the slipping dot|
4.11|No country has passed one|E|a row of country slots, all empty: COUNTRIES WITH SUCH A BAN 0 · WIKIPEDIA, AS OF DEC 1|y|the empty row|
4.12|OpenAI's brake is the opposite|E|CHAPTER CARD: BRAKE 2 OF 3 · A RISING LIMIT (cyan, sign step-line); graph: a capability line under a ceiling that steps up each time SAFETY PROVEN ticks|y|the ceiling|K
4.13|Flexible|E|beat: the ceiling bends up a step|n|the axis|
4.14|But so far it is a promise|E|the axis numbers are empty boxes (NO NUMBERS), the enforcer seat is empty (NOBODY TO ENFORCE IT) · VOLUNTARY · TECHCRUNCH, NOV 30|y|the empty seat|
4.15|Anthropic's brake is the dullest|E|CHAPTER CARD: BRAKE 3 OF 3 · TESTS AND A WAITING PERIOD (steel, sign ☑)|y|the tick box|K
4.16|Mandatory tests by outside|M|a model disc on a test bench, an examiner silhouette outside the lab fence ticks a list: OUTSIDE EXAMINERS · MANDATORY|y|the list|
4.17|A waiting period of perhaps|E|a calendar band between MODEL and NEXT MODEL: WAIT 60–90 DAYS ("perhaps 60 to 90 days", Amodei, Nov 30)|y|the band|
4.18|A government that can block|E|a gate closes in front of a release arrow: GOVERNMENT CAN BLOCK RELEASE|y|the gate|
4.19|But here a company is helping|E|a rulebook; the pen in a cyan hand writes in it: WRITING ITS OWN RULEBOOK; small: DAVE KARPF, TECHPOLICY.PRESS: the pace should not be set by the industry itself|y|the book|
4.20|So which one would you trust|E|the three chapter signs side by side, the counting bar full: WHICH ONE?|y|the signs|
4.21|None of them alone|E|each sign alone tips over|y|the fallen signs|
4.22|A brake holds when somebody|M|you (the yellow coat) stand outside the lab fence and check the brake lever, it locks: CHECKED FROM OUTSIDE|y|the fence|*
4.23|Training a model, Anthropic itself|E|two top views side by side: a missile silo (a big round hatch, easy to see) and a training run (nothing to see): EASIER TO HIDE · "far easier to conceal than missile silos" · ANTHROPIC|y|the empty tile|
4.24|But the computers it runs on|M|the empty tile opens into the data center block in section: rows of chips light and are counted, a counter runs|y|the counter|
4.25|And here the senator|E|two documents slide toward each other: S.5493 (SANDERS) and ANTHROPIC POLICY PAPER|y|the docs|
4.26|His bill and its plan draw|E|on both a gold line at the same height: 10^25 OPERATIONS · THE SAME THRESHOLD|y|the line|*
4.27|That makes the job for the lawmakers|M|a lawmaker's desk in the Capitol (lamp, chair): a blank bill sheet 2027 with three empty lines|y|the sheet|
4.28|A line that can be counted|M|beat: line 1 fills: A LINE THAT CAN BE COUNTED (10^25)|n|line 2|
4.29|An examiner who does not work|M|beat: line 2: AN OUTSIDE EXAMINER|n|line 3|
4.30|And someone with the legal power|M|beat: line 3: LEGAL POWER TO SAY STOP|n|the sheet|
4.31|Today, Washington has a voluntary|E|beside it the real thing today: doc WHITE HOUSE ACCORD ON SUPER INTELLIGENCE · SEPT 2026 · VOLUNTARY · PENALTIES: NONE · THE REGISTER, SEPT 30|y|the doc|
4.32|In January, a new Congress|M|two flat buildings facing each other across a dark avenue: NEW CONGRESS · JAN 3, 2027 and THE WHITE HOUSE · THE OTHER PARTY (two tones of the palette, no party colours) · NPR|y|the two blocks|
4.33|No brake becomes law unless|E|a brake lever with two handles; it only moves when both blocks pull: BOTH PARTIES|y|the lever|
4.34|So what could make both|E|the two-handle lever, ? · HARD CUT (mid-roll) on the lever's pivot|y|HARD CUT on the pivot|MR
5.01|Ask Piqua, Ohio|M|locator (rhymes with Trenton): the outline of Ohio, a gold dot PIQUA, OHIO|y|the dot becomes the council table|
5.02|A year before the election|S|the council table: three silhouettes sign a plan: META DATA CENTER APPROVED · NOV 2025|y|the three chairs|
5.03|This November, the voters capped|M|the three chairs stand empty; RECALLED: MAYOR AND TWO COMMISSIONERS · DATA CENTER CAP PASSED · NOV 3, 2026 · BALLOTPEDIA, WYSO|y|the empty chairs|*
5.04|So start in your own town|W|ANCHOR: the leitbild, closer: the path to the polling station, you walk toward the door; the data center hums behind|y|your path|A
5.05|A signature, a council meeting|M|along your path three signs light: A SIGNATURE · A COUNCIL MEETING · A VOTE; the lines that ran from the block into town (power, water, land) stop at the town edge: PROTECTS: YOUR POWER, WATER, LAND|y|the town shrinks|
5.06|But how much can a single|E|the town becomes one gold dot on a large dark field|y|the dot|
5.07|Days after its vote, Trenton|E|doc LAWSUIT · FEDERAL COURT · NOV 12 · PROLOGIS v. CITY OF TRENTON · SOURCE: WCPO|y|the doc|
5.08|Then go one level up|E|a three-step ladder TOWN · STATE · WASHINGTON, the marker climbs to STATE|y|the STATE step|
5.09|Last year, the Senate struck|E|a budget bill doc; the clause BAN ON STATE AI LAWS is struck out; vote 99 – 1 · U.S. SENATE, JULY 2025 · THE HILL|y|the struck clause|
5.10|Your state can still write|E|a state rule sheet; a pen writes: YOUR STATE'S OWN RULES|y|the sheet|
5.11|New York's take effect|E|NEW YORK RAISE ACT · IN FORCE JAN 1, 2027; a 3-day calendar: CRITICAL INCIDENT → REPORT WITHIN 3 DAYS|y|the calendar|
5.12|A call to your state legislator|M|you with your phone, a line to a STATE LEGISLATOR desk: PROTECTS: RULES THAT HOLD WHILE WASHINGTON ARGUES|y|the line climbs|
5.13|And Washington reads results|E|the ladder marker climbs to WASHINGTON; the local results ride up as a bar|y|the bar|
5.14|A week after the election, a Republican|E|name card JOSH HAWLEY · REPUBLICAN, MISSOURI · NOV 2026 · THE HILL|y|the card|
5.15|He called for a nationwide pause|M|the data center block of the leitbild (small, far): a pause sign over it; a power price line held flat: UNTIL POWER PRICES ARE PROTECTED|y|the pause sign|
5.16|Much like the pause Bernie|E|two docs side by side: HAWLEY · NOV 2026 ≈ SANDERS / OCASIO-CORTEZ MORATORIUM BILL · MARCH 2026|y|the ≈|
5.17|That is what moves both parties|E|the two-handle lever of 4.33 returns: both handles are pulled by stacks of ballots: VOTES|y|the ballots|*
5.18|The president objects|E|a rebuilt POST: THE PRESIDENT · TRUTH SOCIAL · AUG 31, 2026: "China could not be happier with this anti Data Center movement." · VIA AL JAZEERA, BLOOMBERG LAW|y|the post|
5.19|That argument deserves|E|the post lands on one pan of a balance: A HEARING|y|the empty pan|
5.20|So does yours|E|beat: your ballot lands on the other pan; the beam levels|n|your ballot becomes a letter|
5.21|A letter to your representative|M|you at a table write a letter; it lands on a desk beside a tall stack of lobby letters: PROTECTS: A CONGRESS THAT HEARS ONLY LOBBYISTS|y|the stack becomes the 55 cards|
E.01|So is this the moment America|E|the hook's question returns over the 55 cards: IS THIS THE MOMENT AMERICA STOPS AI?|n|the cards|
E.02|No|E|beat: NO, big|y|the cards|
E.03|Not one of those votes|E|the cards show their small print: BANNED AI 0 · LAWS THAT PAUSED IT 0|y|the zeros|
E.04|The open question is who|E|the gold WHO DECIDES? of 1.21 rises again|y|the question|
E.05|Sam Altman's own plan|E|doc OPENAI'S PROPOSAL: NO NUMBERS · NO ROLE FOR THE STATE · TECHCRUNCH, NOV 30|y|the doc|
E.06|Yet at the United Nations|E|name card SAM ALTMAN · CEO, OPENAI · UN SECURITY COUNCIL, SEPT 23 → opens into the clip plate|y|the card|
C6||C|CLIP C6 Sam Altman (UN Security Council): "If AI is to be democratic, the most important decisions cannot be made by labs in San Francisco alone." (first sentence only, ~6 s) · ORIGINAL FOOTAGE · UN WEB TV|y|the plate folds into a post|
E.07|And that Monday he wrote|E|a rebuilt POST: SAM ALTMAN · NOV 30 "… soon society will have to decide how much smarter than people we are comfortable with AI becoming …", SOCIETY marked|y|the word society|
E.08|Society is not a committee|M|the word SOCIETY over a committee table of silhouettes; the table folds away|y|the empty space|
E.09|It is whoever picks up|S|ANCHOR: the booth, your hand picks up the pen|y|the pen|A
E.10|America isn't turning against|W|THE LEITBILD again (as in the hook, a little further back): type AMERICA ISN'T TURNING AGAINST AI|y|the type|A *
E.11|It's turning against not being|W|second line: IT'S TURNING AGAINST NOT BEING ASKED (ASKED gold)|n|the door|A
E.12|And now, it is being asked|W|the polling station door opens wider, its gold light runs down the path; small figures walk toward it|n|the light|A
E.13|This channel exists so|W|subscribe 2: the leitbild breathes; a quiet SUBSCRIBE mark|n|the mark|A
E.14|Want a say in how|W|beat: the mark breathes|n|the mark|A
E.15|Then subscribe|W|beat: SUBSCRIBE lights once|n|the mark|A
E.16|Want to learn how films|W|WAITLIST · PINNED COMMENT|n|the line|A
E.17|I will share my knowledge|W|beat|n|the line|A
E.18|The waitlist is in|W|beat: an arrow down to the pinned comment|n|the door → the booth|A
E.19|Somewhere there is a booth|S|the booth again, empty: the narrow shelf, the pen on its chain swinging slowly, the ballot|n|the ballot|A
E.20|The question waiting there|S|the ballot's question grows larger than the data center seen through the booth's gap: the end picture|y|the end picture holds|A
END||S|~15 s calm end picture: the booth lamp, the pen on its chain, the far data center line; left and right thirds free for the end cards|n||
"""
ROWS = []
for line in R.strip().splitlines():
    f = line.split('|'); f += [''] * (7 - len(f))
    ROWS.append((f[0], f[1] or None, f[2], f[3], f[4], f[5], f[6]))
CHUNKS = [('c01', 'H.01', 'LEAD', 'Hook: the leitbild (polling station + data center), the booth, the ballot (grid, water), the pen, 52 OF 55, STOPS AI?, the Senate + C1, the week band: the builders'),
          ('c02', '1.01', 'B1', 'Act 1: Trenton (site, petition, blocked, court, 79.68 %, the 25 MW ceiling, ASKED), the three parties, Clarksville, ANCHOR the pen: WHO DECIDES?, the race, MR 1'),
          ('c03', '2.01', 'B1', 'Act 2 Mon-Wed: the week clock, Anthropic (delay, reasons, quote card C2, +16 %), Altman post, Suleyman + C3, ALIGN, Sanders (pause/ban, the title, he can\'t, 0 votes)'),
          ('c04', '2.24', 'B1', 'the critical moment: the stock price, giants can afford rules, Sacks post, the $500M ring, the White House, Kratsios + C5, mixed motives, Axios, MR 2'),
          ('c05', '3.01', 'B2', 'what they saw: >4/5 of the code, the sealed box, the internet, 15 computers, "not okay", 2026 = staged, OpenAI, why not brake alone, the bar for all, IN COMMON, subscribe 1'),
          ('c06', '4.01', 'B2', 'Strip the politics + C4, the Altman line, THE BRAKE, three on the table, BRAKE 1 OF 3 FULL STOP, BRAKE 2 OF 3 A RISING LIMIT, BRAKE 3 OF 3 TESTS + WAITING'),
          ('c07', '4.20', 'B2', 'none alone, checked from outside (you), silo vs chips, 10^25 the same line, the 2027 bill sheet, the voluntary accord, the new Congress, two handles, MR 3'),
          ('c08', '5.01', 'B3', 'Piqua (council, recall), ANCHOR your own town, signature/meeting/vote, Trenton sued, the ladder town → state: 99-1, New York 3 days, your call'),
          ('c09', '5.13', 'B3', 'Washington reads results: Hawley, the moratorium ≈, VOTES move both parties, the president\'s post, the balance, your letter; the close: NO, 0 · 0, WHO DECIDES?, OpenAI\'s plan, Altman + C6'),
          ('c10', 'E.07', 'B3', 'society is you: the Altman post, the committee, ANCHOR the pen, the kernsatz over the leitbild, subscribe 2, waitlist, the booth, the end picture (15 s)')]
WGT = {'E': 1.0, 'M': .5, 'W': 0.0, 'S': 0.0, 'C': 0.0}
NAME = {'S': 'SZENE', 'M': 'MIX', 'E': 'EXPL', 'W': 'WELT', 'C': 'CLIP'}
ABBR = re.compile(r'^(A\.I\.|U\.S\.)$')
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
    for k, w in enumerate(ws):
        if prev_end and round(w['s'], 3) not in starts: miss.append((w['s'], w['w']))
        prev_end = bool(re.search(r'[.?!]["”]?$', w['w'])) and not (ABBR.match(w['w']) and k + 1 < len(ws) and ws[k + 1]['w'][:1].islower())
    # anchor blocks (consecutive A rows = one anchor visit)
    visits, prev = [], False
    for r in ROWS:
        isA = 'A' in r[6].split()
        if isA and not prev: visits.append(r[0])
        prev = isA
    src = os.path.relpath(TF, CODE) if TF.startswith(CODE) else TF
    o = ['# Film 90 · "America Is Turning Against AI" · shot list (binding, one row per sentence)', '',
         f'Generated by `tools/shots90.py` from `{src}`{" (PROVISIONAL timing from " + TM.get("source", "?") + " at ≈ 2.45 words/s, re-run when audio/timing.json lands)" if prov else " (real VO)"}, duration {dur:.1f} s. Edit the rows in the script, never this file. **Code anchors on row ids and phrases, never on seconds.**', '',
         '## 1 · Numbers (REGELN §13.2, computed before animating)', '',
         f'- **Explainer share (weighted EXPL 1 · MIX .5 · WELT 0 · SZENE 0 · CLIP 0): {share:.1f} %** over {ft(span_s)} (target 60-70 %; the leitbild, the booth and the town carry feeling, the graphics carry understanding).',
         '- Seconds by type: ' + ' · '.join(f'{NAME[k]} {v:.0f} s ({v / span_s * 100:.0f} %)' for k, v in sorted(sec.items(), key=lambda kv: -kv[1])),
         f'- Rows: {len(ROWS)} · new motifs: {new} · leitbild visits (polling station + data center / the booth with the pen): {len(visits)} ({", ".join(visits)}; rows {", ".join(anchors)}) · wow moments (*): {len(wows)} ({", ".join(wows)}) · chapter cards (K): {", ".join(ks)}.',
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
          '- **#88 (the hall of locks, padlocks, the phone with the bank page, the ladder of key sizes, the lattice, the globe of locks, folders, the two dials, locksmith / lock-picker):** none of it. No padlock anywhere (the "secure the model" reason is a closing ring, not a lock). The posts and documents keep #88\'s idea (rebuilt plates, exact wording) but not its pictures.',
          '- **#79 / #74 (your street 2050, the revolver cylinder, the alarm clock, the TOWER THAT NEVER GOES DARK behind a fence, the NOT NEEDED counter, the bench, apple trees, the gold sun):** our data center is a LOW, WIDE block on the horizon, never a tower, no fence in front of the town; our ground is the edge of a town, never a street walk. The week clock is a ring of seven days with a hand, never an alarm clock or a day clock.',
          '- **#72 (the valley with lanterns, the round hatch, the ground line with cut-away bunkers, the list of suspects, the Earth at night):** no hatch, no valley, no globe; the missile silo of 4.23 is a flat top-view tile, not a hatch to climb into.',
          '- **#71, #77, #78, #68 (race map, podium), #83 / #84 (the brake thumbnails):** no doomsday clocks, no podiums, no map of war; the race is three abstract lanes; our brakes are levers and bars (a hand brake / an emergency brake handle), never a car pedal, never a car.',
          '- **#63 (machine block, scale), #59 (crystal, bell, seal stamps as a world), #54 (the great hall with furniture), #67 (headline sky, chalkboard), #66/#27/#64 (price tags, coins):** the balance of 2.31 / 5.19 is a thin beam of light, not #63\'s scale object; no coins, no price tags (the stock is a line).',
          '- **Channel bans:** robots, brains, matrix code, circuit boards, server-rack realism (the data center is a flat block with vent stripes), real logos (name plates in type only), screenshots (posts and documents are rebuilt with name, handle, date, exact text), faces and portrait caricatures (people are editorial silhouettes, upright), flags and party colours (no red and blue: parties are labels in the night palette), AI images.']
    open(os.path.join(CODE, 'docs', 'shots.md'), 'w').write('\n'.join(o) + '\n')
    print(f'{len(ROWS)} rows · explainer share {share:.1f} % over {span_s:.0f} s · ' + ' '.join(f'{k} {v:.0f}s' for k, v in sec.items()) + f' · new {new} · visits {visits} · timing {TF}')
    if miss: print('SENTENCES WITHOUT A ROW:', [(ft(s), w) for s, w in miss])
    tm = {r[0]: st[i] for i, r in enumerate(ROWS)}
    json.dump([{'id': r[0], 'phrase': r[1], 'type': r[2], 't': tm.get(r[0])} for r in ROWS], open(os.path.join(CODE, 'data', 'rows.json'), 'w'))
if __name__ == '__main__': main()
