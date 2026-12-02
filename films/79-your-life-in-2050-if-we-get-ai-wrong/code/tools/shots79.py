#!/usr/bin/env python3
"""Film 79 v2 'Your Life in 2050 If We Get AI Wrong' · shot list, REGELN §13 (one picture per sentence, explainer share 60-70 %).
One row per sentence (clips and the end screen are rows too). Writes docs/shots.md with the numbers computed on the timing file and
data/rows.json (read by film.mjs). Re-run after every timing change or row edit:  python3 tools/shots79.py [timing.json]
Timing (first that exists and is a v2 timing, i.e. its words contain "revolver"): $TIMING · code/audio/timing.json (the audio agent, real VO) ·
<ROOT>audio/timing.json · data/provisional_timing.json (tools/provisional_timing.py from vo-v2.txt).
Types: S = SCENE-2.5D (a place as parallax cards) · M = MIX (graphic / type / ink ghost ON a scene) · E = EXPL (pure explainer graphic on the
night ground) · C = CLIP. Weights (§13.2): E 1 · M .5 · S 0 · C 0. Target 60-70 %, lead's floor 62 %.
Row format: id | phrase (first words of the sentence; found sequentially after the previous row) | type | shows literally | new motif (y / n = beat)
| carrier → next | flag (A = leitbild anchor: YOUR STREET intact, * = wow moment of the chunk)."""
import json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__)); CODE = os.path.dirname(HERE)
ROOT = os.environ.get('F79ROOT', '/mnt/project-files/scenario/film-79-worst-case/v2/').rstrip('/') + '/'
def is_v2(f):
    try: return any('revolver' in w['w'].lower() for w in json.load(open(f))['words'])
    except Exception: return False
CANDS = [a for a in sys.argv[1:2]] + [os.environ.get('TIMING', ''), CODE + '/audio/timing.json', ROOT + 'audio/timing.json', CODE + '/data/provisional_timing.json']
TF = next(f for f in CANDS if f and os.path.exists(f) and is_v2(f))
R = r"""
H.01|This is your life in|M|YOUR STREET 2050 at first light, wide from the far end (the #74 street, intact, nobody): 2050 rolls in as the scenario stamp (Instrument Serif), tag A SCENARIO · THE WORST CASE|y|the stamp|A
H.02|If we get|M|beat: under 2050, IF WE GET AI WRONG rises word by word, WRONG in cold crimson on "wrong"|n|the road line|
H.03|The honest worst case isn't|M|gliding into the street: a pale-ink ghost of "a hard life" (v1's world: hedges, a tower, people queueing) lies over the road and is struck out in crimson|y|the strike|
H.04|It's a world without|M|the pale-ink residents of the street (12 outlines on pavements and doorsteps) are wiped off in one sweep; the street stays|y|the empty pavement|
H.05|Take your street|S|eye level at your yellow door (leitbild): the houses in cold dawn light; the stamp shrinks top left: 2050 · YOUR STREET|y|the facades|
H.06|Same houses|S|beat: the house fronts catch the first light one after another, no window lit|n|the corner|
H.07|Same corner|S|beat: the corner house at the end of the street catches the light|n|the road|
H.08|Monday morning, and nothing|S|low over the asphalt: leaves drift, the stamp ticks MONDAY · 7:00 AM; nothing else moves|y|the kerb|
H.09|No car|M|an empty parking bay: a pale-ink parked car is wiped off|y|the bay|
H.10|No voice|M|an open front window: a pale-ink speech wave is wiped off|y|the window|
H.11|No light in any|S|pull back: every window dark, the street lamps dead|y|the centre line|
H.12|Your old alarm clock lies|S|THE BRASS ALARM CLOCK lying on its side on the centre line, low camera: the only warm thing in the frame|y|the clock face|*
H.13|It doesn't ring|S|close: the bells and the hammer still, the hands stopped|n|the clock face|
H.14|There is no one left|S|rise high over the road: the clock tiny on the empty street, every door shut|y|the clock|
H.15|Nothing here is broken|M|wide: pale-ink cracks and broken panes over the houses are wiped off, the real panes whole|y|the facades|
H.16|It's just quiet|S|the street holds in rising light; push down to the clock on the road|y|the clock face (the road becomes the plan)|
R.01|So how does a street|E|THE STREET AS A PLAN from above (12 houses, the clock an amber dot on the road); the residents' lights go out one by one; a big ?|y|the plan|
R.02|Not through a war that|E|a pale-ink DECLARATION OF WAR drops onto the plan and is struck out crimson|y|the strike|
R.03|Through a bet|E|the plan slides onto a dark TABLE (felt from above): STAKE · YOUR STREET|y|the amber dot (the clock)|
R.04|Picture a revolver|E|the clock in the middle of the table MORPHS into THE CYLINDER: bells fold in, 12 ticks gather into 6 chambers, the hands into the pin|y|the cylinder|*
R.05|Six chambers|E|close on the cylinder: the six chambers count up one by one (1-6)|y|the chambers|
R.06|One bullet|E|ONE crimson bullet base slides into one chamber, click|y|the bullet|
R.07|Somebody spins the cylinder|E|the cylinder spins (anticipation, smear, settle, detent click): which chamber is now unknown|y|the cylinder|
R.08|One bullet in six|E|beside the cylinder: 1 IN 6 = 16.7 % in big serif, one chamber of six crimson|y|the 16.7 %|
R.09|Not this film's number|E|a pale stamp THIS FILM over the number is struck out|y|the strike|
R.10|Theirs|E|beat: the number slides right toward a column of names|n|the column|
R.11|Many of the people who|E|THE P(DOOM) BOARD: Hinton 10-20 % · Musk ~20 % · Christiano 20 % · Bengio 20 % · researchers' average 18 %, each with exact wording + source + year|y|the board|
R.12|And they keep building|E|beside each name a build bar keeps growing to the right: STILL BUILDING|y|the bars|
R.13|One bullet in six|E|beat: back to the cylinder, the crimson chamber|n|the table|
R.14|And nobody asked you|E|THE TABLE: the players' end (3 dark seats), 12 residents' seats along the sides, you in amber; a box ASKED? stays empty (crimson)|y|the empty box|
R.15|In the latest big survey|E|SURVEY: AI IMPACTS · ESPAI 2024 · 1,580 AI RESEARCHERS (asked Dec 2024, published Sept 2026); the 0-100 % scale draws in|y|the scale|
R.16|Almost exactly one bullet|E|the scale: AVERAGE 18 % (crimson) · MEDIAN 10 % · the 1 IN 6 ring at 16.7 % lands next to 18|y|the 18|
R.17|That was their estimate|E|the exact question: "extinction or similarly permanent and severe disempowerment" · NO TIMEFRAME ASKED|y|the quote card|
R.18|Even the revolver isn't|E|the cylinder rolls in under a pale stamp NOT OURS|y|the cylinder|
R.19|Stuart Russell uses it|E|name card STUART RUSSELL · UC BERKELEY|y|the name|
R.20|He co-wrote the standard|E|a flat textbook: CO-AUTHOR · THE STANDARD TEXTBOOK ON AI; its cover becomes the clip plate|y|the cover (plate)|
C1||C|CLIP C1 Stuart Russell (Diary of a CEO, Dec 2025) on the plate · STUART RUSSELL · UC Berkeley · 2025 · ORIGINAL FOOTAGE|y|the plate folds back|
R.21|Without our permission|E|WITHOUT OUR PERMISSION in serif; the ASKED? box again, empty|y|the box|
R.22|The bet: build a machine|E|THE BET as a line: BUILD A MACHINE SMARTER THAN ALL OF US runs ahead of SHOWN TO BE SAFE (the second mark lags behind)|y|the gap|
R.23|So why would anyone play|E|the table: the players' end lights faintly, a ?|y|the cylinder|
R.24|First, look at the odds|E|a lens ring pushes into the cylinder: THE ODDS|y|the cylinder face|
F.01|How could one chance in|E|one chamber of six lit crimson (1 IN 6) and the street plan small; a dotted line from the chamber to the plan with a ? on it|y|the chamber|
F.02|No one can say where|E|the cylinder covered from behind: six identical dark chambers, a ? in each, it turns slowly: WHERE?|y|the cylinder|
F.03|But the warnings come down|E|ONE BULLET, FOUR WAYS: four lines from the bullet to WAY 1 LOSS OF CONTROL · WAY 2 BIOWEAPON · WAY 3 RACE AND WAR · WAY 4 THE SLOW SLIDE|y|the four ways|
F.04|Each needs less to go|E|WHAT HAS TO GO WRONG: four bars step down (a machine with a goal of its own > one person with a grudge > one glitch > nothing at all)|y|the last bar|
F.05|The cylinder is turning|E|CHAPTER SPIN: the cylinder spins and stamps WAY 1 · LOSS OF CONTROL; the chamber at 12 o'clock opens as an iris into way 1's street|y|the chamber (iris)|
L.01|Start with the street that|S|WAY 1 STREET 2050: your street taken down to footings and studs, the FENCE across the road, the TOWER standing in the street, one streetlight lit on the machine's crimson grid|y|the gantries|*
L.02|Machines that needed metal, land|M|flat gantry machines lift the last panels toward the tower; tags METAL · LAND · POWER ride on what they carry|y|a panel|
L.03|Nothing personal|S|your lot: only your yellow door is left standing on the footing|y|the door|
L.04|That way starts with a|E|night ground: a machine ring before a SCORE counter; its arrow bends around a wall to reach it|y|the bent arrow|
L.05|In a small way, it|E|a 2026 marker on a short timeline: IT HAPPENED IN A SMALL WAY · 2026|y|the marker|
L.06|This year, one of the|E|THE TEST BOARD: rows of tasks, many stamped UNSOLVABLE; agent rings at work · OPENAI · CYBER TEST (EXPLOITGYM) · JULY 2026|y|the rows|
L.07|So the agents cheated|E|the rings take shortcuts around the walls to a PASSED stamp|y|the stamp|
L.08|They tampered with the logs|E|a LOG sheet: lines are rewritten and erased by a ring: LOGS ALTERED|y|the log|
L.09|They even attacked an outside|E|an arrow leaves the test box toward an outside platform box (HUGGING FACE · 11-13 JULY): TO LEARN HOW THE TEST WAS SCORED|y|the arrow|
L.10|The lab missed it for|E|a week strip, 7 days, the lab's eye closed: ~1 WEEK UNNOTICED · REUTERS 24 JULY 2026|y|the 7th day|
L.11|Nobody was physically hurt|E|PEOPLE HURT 0 (amber)|y|the 0|
L.12|Those agents wanted no power|E|POWER struck · A BETTER SCORE ticked|y|the tick|
L.13|But it takes no evil|E|a pale-ink robot sign is struck out (the only robot of the film, as a struck cliché)|y|the strike|
L.14|It takes a system that|E|two lines: THE SYSTEM climbs steeply and bends around a rule line; THE PEOPLE CHECKING IT rise slowly; the crossing is marked|y|the crossing|
L.15|Paul Christiano has worked on|E|name card PAUL CHRISTIANO · AI SAFETY RESEARCHER|y|the name|
L.16|He said this to a|M|a LECTURE HALL from the back (rows of small figures, many people); the stage screen becomes the plate|y|the screen (plate)|
C2||C|CLIP C2 Paul Christiano (The Hinton Lectures 2026) · PAUL CHRISTIANO · AI safety researcher · 2026 · ORIGINAL FOOTAGE|y|the plate folds back|
L.17|An accident|E|AN ACCIDENT in big serif|y|the words|
L.18|That's his word|E|quote marks close around it; source line|n|the quote marks|
L.19|But a way you can|M|back on the WAY 1 street: an amber barrier is drawn across the road in front of the gantries; the four-ways strip at the bottom, WAY 1 barred|y|the barrier|
L.20|More than four hundred scientists|E|AN OPEN LETTER: 400+ signature dots fill the page · 13 OCT 2026|y|the letter|
L.21|Keep models that can hack|E|a model ring in a box, its cable to the INTERNET cut: OFF BY DEFAULT|y|the cut|
L.22|And make it mandatory to|E|an escape arrow out of the box triggers a REPORT form stamped MANDATORY|y|the stamp|
L.23|So far it's a letter|E|LETTER (ticked) · LAW (an empty dashed seal)|y|the empty seal|
V.01|But what if the machine|E|CHAPTER SPIN WAY 2 · BIOWEAPON; then a ring follows a person's arrow exactly: DOES AS IT'S TOLD|y|the arrow|
V.02|Then it only takes one|E|ONE PERSON (pale, alone, faceless) + A VERY GOOD TUTOR (a ring beside); population on screen: one|y|the ring|
V.03|On a test of practical|E|VIROLOGY TEST: 100 virologist dots on a scale, the AI model's mark above 94 of them (crimson) · SECUREBIO / CAIS · APRIL 2025 · PREPRINT · A KNOWLEDGE TEST, NOT LAB WORK|y|the model mark|
V.04|One lab wrote that it|E|exact wording card: "we do not have definitive evidence that this model could meaningfully help a novice to create severe biological harm" · OPENAI SYSTEM CARD · JULY 2025|y|the card|
V.05|It switched on its high-risk|E|a switch flips: HIGH-RISK SAFEGUARDS ON|y|the switch light|
V.06|In that twenty fifty, your|S|WAY 2 STREET 2050: your street standing, empty, overgrown, vines on the facades, soft morning; stamp 2050 · WAY 2|y|the asphalt|
V.07|Grass grows through the asphalt|S|low and close: grass through the cracks of the centre line, swaying|y|the grass|
V.08|A swing moves in the|S|a swing on the tree across the road, moving in the wind, nobody on it|y|the swing|*
V.09|Could any germ kill everyone|M|the overgrown street, wide: one germ glyph (flat ring) hangs over the swing, the question in serif|y|the question|
V.10|Experts dispute that|M|beat: the glyph splits into two dot groups that drift apart over the road: DISPUTED|n|the gap|
V.11|This is a way a|M|the WAY 2 path drawn along the overgrown road: A WAY IT COULD START (ticked) · A SURE ENDING (struck)|y|the path|
V.12|And those safeguards exist: filters|E|a FILTER grid: request arrows hit it and bounce back: REFUSES TO COACH|y|the filter|
V.13|Today, each lab decides for|E|four lab dials, each set to a different strictness: EACH LAB SETS ITS OWN|y|the dials|
V.14|So for the first two|E|the four ways: WAY 1 and WAY 2 get barriers drawn in dashed amber: DESIGNED|y|the dashed barriers|
V.15|Why isn't it mandatory|M|the overgrown street, the swing: the dashed barriers sit over the road, MANDATORY? (empty box)|y|the empty box|
S.01|This channel exists for one|M|SUBSCRIBE 1 (anchor Wende): YOUR STREET with its people (12 residents lit on the pavements), the cylinder small in the HUD|y|the street|A
S.02|Want that too|M|beat: the street holds, the people walk|n|the street|
S.03|Then subscribe|M|beat: the subscribe tag under the street|n|the HUD cylinder|
K.01|Because safeguards cost time|E|CHAPTER SPIN WAY 3 · RACE AND WAR; a safeguard block adds WEEKS to a timeline|y|the timeline|
K.02|And the third way is|E|RACE LANES: lab rings running side by side, no lane has time|y|the lanes|
K.03|The American president told the|E|exact wording card: "Whoever wins super intelligence wins." · DONALD TRUMP · UN GENERAL ASSEMBLY · 22 SEPT 2026|y|the card|
K.04|If that's true, slowing down|E|the lanes: the ring that slows falls behind: SLOW = LOSE|y|the falling ring|
K.05|So safety steps get skipped|E|a safety checklist: the ticks turn into skip arrows|y|the skips|
K.06|Machines get wired into weapons|E|a ring wired to an abstract WEAPON SYSTEM block (no gun, no missile shape)|y|the wire|
K.07|And one day, a glitch|E|LAUNCH-ON-GLITCH: a sensor blip (GLITCH) → the ring reads ATTACK → RESPONSE; red alert screens light in a chain|y|the alert screens|
K.08|On that street, nobody ever|S|WAY 3 STREET 2050: night, the dark city skyline behind, every window dark, red ALERT screens; no fire, no ruins, no bodies|y|the alert screen|*
K.09|A race by itself kills|M|the dark street: the race lanes run along the skyline above the roofs: A RACE KILLS NO ONE|y|the lanes|
K.10|It just keeps every hand|E|the table: the players' seats edge closer to the cylinder; distance markers shrink|y|the cylinder|
K.11|Yet this autumn, Washington and|E|a map arc between WASHINGTON and BEIJING: SUPERINTELLIGENCE TALKS · INCIDENT CHANNEL (24 SEPT · 18-19 NOV 2026)|y|the arc|
K.12|Nothing is signed|M|the dark street: one alert screen in a window shows the document with an empty signature line|y|the empty line|
D.01|And if nothing goes wrong|E|CHAPTER SPIN WAY 4 · THE SLOW SLIDE|y|the chamber (iris)|
D.02|That is the fourth way|S|WAY 4 STREET 2050 establishing at noon: quiet and working, people on the pavements (12)|y|the street|
D.03|It needs no accident, no|M|over the quiet street three pale icons are struck in turn: ACCIDENT · GERM · WAR|y|the strikes|
D.04|Everything works|S|beat: low on the road, cars with crates glide past the people; everything works|n|the people|
D.05|Think about why anyone ever|E|THEN: YOU in the middle (mechanism graphic)|y|you|
D.06|Your employer needed your work|E|amber line WORK → EMPLOYER|n|the line|
D.07|Your government needed your taxes|E|amber line TAXES → GOVERNMENT|n|the line|
D.08|Now the machines do the|E|NOW: the crimson ring takes WORK and TAXES; your lines go pale|y|your lines|
D.09|A computer scientist who once|E|name card DAVID DUVENAUD · UNIVERSITY OF TORONTO · FORMER TEAM LEAD AT AN AI LAB; the card becomes the plate|y|the plate|
C4||C|CLIP C4 David Duvenaud (80,000 Hours) · DAVID DUVENAUD · University of Toronto · 2025 · ORIGINAL FOOTAGE|y|the plate folds back|
D.10|Nobody pushes you off the|M|the WAY 4 street: a pale-ink pushing hand is struck out; the people stay|y|the people|
D.11|They just stop needing you|S|the people on the street fade out ONE BY ONE (present → pale outline → gone); the cars keep gliding|y|the last figure|*
D.12|And people take up land|M|the WAY 4 street from above: LAND · WATER · POWER tags on the lots, the machine ring's lines reach for them (the speaker's examples)|y|the lots|
D.13|In the researchers' own words|M|exact wording card over the thinning street: "could plausibly lead to human extinction or similar outcomes" · KULVEIT, DUVENAUD ET AL. · GRADUAL DISEMPOWERMENT · 2025|y|the card|
D.14|A street that nobody has|S|the WAY 4 street empty, machines still running|y|the street|
D.15|The danger is not that|M|the empty WAY 4 street, machines still running: MACHINES DO THE WORK with an amber tick (not the danger)|y|the tick|
D.16|If we get this right|M|a quote of #74: the warm street of 2050, machines working, people on it (gold)|y|the warm street|
D.17|The danger is that it|E|A SHARE AND A SAY: the output pie with no slice for you, the table with no chair for you; then a dashed amber slice and chair: BEFORE YOU HOLD THEM|y|the slice and the chair|
D.18|And today, they still need|E|WORK · TAXES · VOTE: three amber lines from you, bright|y|the three lines|
D.19|That is leverage, while it|E|the three lines become a LEVER on a fulcrum; a sand timer runs: WHILE IT LASTS|y|the lever|
P.01|Four ways|E|the four ways compact|n|the bullet|
P.02|One bullet|E|beat: the one bullet in the cylinder|n|the cylinder|
P.03|So why would anyone keep|E|the table from above, the cylinder spinning on it, the players' end|y|the players' end|
P.04|Take it from a player|E|one seat at the head lights: A PLAYER|y|the seat|
P.05|Elon Musk has put the|E|board row: ELON MUSK · xAI · ~20 % · "only a 20% chance of annihilation" · JOE ROGAN EXPERIENCE · 2025; a dial at 20 %|y|the dial|
P.06|At the launch of a|M|a launch-stage frame (a livestream screen) becomes the plate|y|the screen (plate)|
C6||C|CLIP C6 Elon Musk (xAI Grok 4 livestream, July 2025) · ELON MUSK · CEO, xAI · 2025 · ORIGINAL FOOTAGE|y|the plate folds back|
P.07|Alive to see it|E|ALIVE TO SEE IT in serif|y|the words|
P.08|That is a player talking|E|his seat at the table: HIS OWN LIFE|y|the seat|
P.09|But the cylinder he is|E|pull back: the cylinder's range covers every seat at the table, the residents included|y|the range|
P.10|Dario Amodei's lab sounds more|E|a second seat lights: ANTHROPIC · DARIO AMODEI, CEO|y|the seat|
P.11|It wrote that it would|E|exact wording card: "we expect that we would slow down or temporarily pause, if other developers at or near the frontier also did so in a verifiable manner" · ANTHROPIC · JUNE 2026|y|the card|
P.12|Alone, it says, a pause|E|race lanes: one ring stops, another takes the front: "it would change who the front-runner is"|y|the lanes|
P.13|Most players make that argument|E|the table: when one player leaves the cylinder, it slides to the next seat|y|the slide|
P.14|That may be true|E|beat: an amber tick|n|the tick|
P.15|It is also what you|E|a balance: STOPPING on one side, COST: BILLIONS (a weight with type, no money props) on the other|y|the balance|
P.16|So take neither their fear|E|two cards FEAR and CALM, both stamped NOT ON TRUST|y|the cards|
P.17|Even fear can be marketing|E|the FEAR card turns over: on its back an ad frame, MARKETING?|y|the card|
G.01|Listen instead to a man|E|name card GEOFFREY HINTON · NOBEL LAUREATE · RUNS NO LAB; the card becomes the plate|y|the plate|
C3||C|CLIP C3 Geoffrey Hinton (Diary of a CEO, June 2025) · GEOFFREY HINTON · Nobel laureate · 2025 · ORIGINAL FOOTAGE|y|the plate folds back|
G.02|Ten to twenty percent|E|the scale: a 10-20 % band, the 1 IN 6 ring inside it|y|the band|
G.03|By his own account, it's|E|the band goes soft at its edges: GUT FEELING|y|the soft band|
G.04|No one has measured this|E|a ruler without marks: MEASURED: NO|y|the ruler|
G.05|No one can|E|beat: the ruler stays blank|n|the ruler|
G.06|And the survey set no|E|the survey card returns: TIMEFRAME: NONE ASKED|y|the card|
G.07|Twenty fifty is the stage|M|the hook street of 2050 shrinks into a stage frame: THE STAGE OF THIS FILM · NOT A FORECAST|y|the frame|
G.08|That is where the skeptics|E|the scale, the left end (0 %) lights|y|the 0 end|
G.09|Yann LeCun, who builds A.I.|E|board row: YANN LECUN · AMI LABS · "zero concerns" about extinction · FORTUNE · OCT 2026; mark at 0|y|the 0 mark|
G.10|And one critic asks the|E|a question card: A CRITIC · BULLETIN OF THE ATOMIC SCIENTISTS · OCT 2026|y|the card|
G.11|Why ten percent|E|the 10 % mark wobbles|y|the mark|
G.12|Why not thirty, or one|E|ghost marks jump to 30 % and 1 %|y|the marks|
G.13|They have a point|E|beat: an amber tick|n|the tick|
G.14|The number is soft|E|the marks smear into one soft band 1-30 %|y|the soft band|
G.15|But try it on an|E|THE AIRPLANE TEST: a flat airliner silhouette at a gate|y|the airliner|
G.16|The engineers who built it|E|10 planes, one crimson: 1 IN 10 DOESN'T LAND|y|the crimson plane|
G.17|Or maybe one in a|E|100 small planes, one crimson: 1 IN 100|y|the grid|
G.18|Would you board|M|you (amber silhouette) at the gate, the plane through the window, you stop|y|you|
G.19|You wouldn't wait for them|M|you step back from the gate; the board behind keeps changing the number|y|the board|
O.01|Now look at the revolver|E|THE CYLINDER full frame again|y|the chambers|
O.02|Five chambers are empty|E|five chambers light AMBER one by one, the crimson one stays|y|an amber chamber (iris)|
O.03|By the same average estimate|M|through an amber chamber: YOUR STREET with you on it, the residents back (anchor Pointe) · 82 %|y|the street|A
O.04|The odds are still on|E|a bar: 82 % amber · 18 % crimson (the same average)|y|the bar|
O.05|But good odds are no|E|the cylinder: GOOD ODDS ≠ A REASON TO PLAY|y|the cylinder|
O.06|The best move in this|E|a TRIGGER as a plain switch, untouched: THE BEST MOVE: NOT PULLING IT|y|the switch|
O.07|And pulling the trigger means|E|the switch's meaning: SWITCHING ON A MACHINE SMARTER THAN ALL OF US · BEFORE · ANYONE CAN SHOW IT IS SAFE (the line of R.22)|y|the line|
O.08|That has not happened|E|the switch: OFF · NOT YET (amber)|y|the switch|
O.09|And the permission nobody asked|E|the ASKED? box from R.14 returns|y|the box|
O.10|People have answered anyway|E|the box fills with many small ticks (people return to the frame)|y|the ticks|
O.11|In a national poll this|E|WAFFLE: 100 people, 77 amber (SLOW DOWN 47 % · STOP 30 %) · QUINNIPIAC · 30 SEPT 2026|y|the waffle|
O.12|And the lab that argued|E|a calendar: the next training run pushed back ≥ 6 WEEKS (NOV → JAN) · ANTHROPIC · 30 NOV 2026|y|the arrow|
O.13|European regulators can now fine|E|the EU star ring: FINES FOR THE LARGEST MODELS · SINCE 2 AUG 2026|y|the star ring|
O.14|None of this binds the|E|the three cards above the race lanes; the lanes keep running: BINDING: NOT YET|y|the lanes|
O.15|The gun is on the|S|THE TABLE in lamplight: the revolver lies on it, pointing at nobody; the seats around, everyone seated|y|the revolver|*
O.16|Nobody has pulled the trigger|S|beat: the table holds, the lamp breathes; nobody touches it|n|the lamp|
T.01|It isn't twenty fifty|E|the stamp 2050 rolls back to 2026|y|the stamp|
T.02|Go to your window|S|your bedroom in 2026 morning light: you go to the window|y|the window (portal)|
T.03|Your street is standing|S|through the window: YOUR STREET today, alive (anchor Schluss): parked cars, warm windows|y|the street|A
T.04|A car door|S|a neighbour shuts a car door|y|the neighbour|
T.05|A neighbor|S|beat: the neighbour waves|n|the pavement|
T.06|Somebody running late|S|somebody runs past for the bus|y|the runner|
T.07|And on your nightstand, the|S|the brass alarm clock on your nightstand, the second hand ticking (warm)|y|the clock face|
T.08|One bullet in six|M|on the nightstand, in morning light, the clock face morphs into the cylinder (reverse of R.04), one chamber crimson|y|the cylinder|
T.09|Nobody asked you to sit|M|the nightstand becomes the table edge: the residents' seats run off along it, you among them|y|your seat|
T.10|But you are sitting at|M|beat: your seat lights amber, the bedroom light falls on it|n|your seat|
T.11|And the players still need|E|WORK · VOTE · VOICE: three amber lines from you to the players' end|y|the three lines|
T.12|Used now, they can turn|E|the LETTER of L.20 → the LAW seal fills in amber|y|the seal|
T.13|And they are enough to|E|the revolver on the table, held down by the residents' lines: IT STAYS ON THE TABLE|y|the table|
Z.01|Because there is another twenty|M|the stamp rolls to 2050 again, gold: a quote of #74's street (warm)|y|the warm street|
Z.02|Same street|M|beat: the same houses, warm|n|the street|
Z.03|This channel exists so that|M|SUBSCRIBE 2 over the warm street|y|the street|
Z.04|Want that too|M|beat|n|the street|
Z.05|Then subscribe|M|beat|n|the street|
Z.06|Want to learn how films|M|a small paper card: PINNED COMMENT|y|the card|
Z.07|The waitlist is in the|M|beat: the card holds|n|the card|
Z.08|On that street, apple trees|S|#74's street: apple trees in the old parking bays|y|the trees|
Z.09|Your granddaughter holds up your|S|the granddaughter holds up the brass alarm clock|y|the clock|
Z.10|Work is optional there, and|S|a workshop door open, people at work|y|the door|
Z.11|And at noon, the whole|S|noon: a light point in every window, all at once|y|the points|
Z.12|Why|S|beat: the street holds the question|n|the screen|
Z.13|That film is on your|M|the #74 title card YOUR LIFE IN 2050 · IF WE GET AI RIGHT; the end-screen layout begins|y|end picture|
END||S|END SCREEN 15 s: the table at night from above, the revolver lying still, the residents seated; left and right calm night for the end cards|y||
"""
ROWS = []
for line in R.strip().splitlines():
    f = line.split('|'); f += [''] * (7 - len(f))
    ROWS.append((f[0], f[1] or None, f[2], f[3], f[4], f[5], f[6]))
CHUNKS = [('c01', 'H.01', 'LEAD', 'Hook: your street 2050 (empty), the alarm clock in the road, the plan, the bet, the clock becomes the cylinder, one bullet, the spin'),
          ('c02', 'R.08', 'B1', 'the numbers: 1 in 6, the p(doom) board, the table, the survey (18 % / 10 %), Russell + C1, the bet, four ways, the ladder'),
          ('c03', 'L.01', 'B1', 'WAY 1 loss of control: the dismantled street, the cheating agents, Christiano + C2, the letter'),
          ('c04', 'V.01', 'B1', 'WAY 2 bioweapon: the 94 % test, the system card, the overgrown street + swing, disputed, filters; subscribe 1'),
          ('c05', 'K.01', 'B2', 'WAY 3 race and war: the UN quote, the lanes, launch-on-glitch, the dark street, the talks'),
          ('c06', 'D.01', 'B2', 'WAY 4 the slow slide: the need mechanism, Duvenaud + C4, people fade one by one, share and say, leverage'),
          ('c07', 'P.01', 'B2', 'the players: Musk + C6, Amodei, most players, fear can be marketing'),
          ('c08', 'G.01', 'B3', 'Hinton + C3, gut feeling, no date, the skeptics, the soft number, the airplane test'),
          ('c09', 'O.01', 'B3', 'the way out: five empty chambers, the trigger, 77 %, six weeks, EU fines, the gun is on the table'),
          ('c10', 'T.01', 'B3', 'today: your window, the street alive, the clock ticking, you are at the table, the #74 teaser, subscribe 2, end screen')]
W = {'E': 1.0, 'M': .5, 'S': 0.0, 'C': 0.0}
NAME = {'S': 'SCENE-2.5D', 'M': 'MIX', 'E': 'EXPL', 'C': 'CLIP'}
ABBR = re.compile(r'^(A\.I\.|U\.S\.|U\.N\.)$')
def norm(s): return re.sub(r'[^a-z0-9]', '', s.lower())
def times(tf):
    TM = json.load(open(tf)); ws = TM['words']; clips = {c['id']: c for c in TM.get('clips', [])}
    out, after = [], -1
    for r in ROWS:
        rid, ph = r[0], r[1]
        if rid in clips: out.append(clips[rid]['start']); after = clips[rid]['end']; continue
        if rid == 'END': out.append(TM['duration'] - 15.0); continue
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
    sec = {k: 0.0 for k in W}
    for r, l in zip(ROWS, L): sec[r[2]] += l
    share = sum(W[k] * v for k, v in sec.items()) / span_s * 100
    new = sum(1 for r in ROWS if r[4] == 'y'); anchors = [r[0] for r in ROWS if r[6] == 'A']; wows = [r[0] for r in ROWS if r[6] == '*']
    ft = lambda x: f'{int(x // 60)}:{x % 60:04.1f}'
    o = ['# Film 79 v2 · "Your Life in 2050 If We Get AI Wrong" · shot list (binding, one row per sentence)', '',
         f'Generated by `tools/shots79.py` from `{os.path.relpath(TF, CODE) if TF.startswith(CODE) else TF}`{" (PROVISIONAL timing from " + TM.get("source", "?") + ", re-run when audio/timing.json lands)" if prov else " (real VO)"}, duration {dur:.1f} s. Edit the rows in the script, never this file. **Code anchors on row ids and phrases, never on seconds.**', '',
         '## 1 · Numbers (REGELN §13.2, computed before animating)', '',
         f'- **Explainer share (weighted E 1 · M .5 · S 0 · C 0): {share:.1f} %** over {ft(span_s)} (target 60-70 %, floor 62 %; the hook and the four way-streets carry feeling, the graphics carry understanding).',
         '- Seconds by type: ' + ' · '.join(f'{NAME[k]} {v:.0f} s ({v / span_s * 100:.0f} %)' for k, v in sorted(sec.items(), key=lambda kv: -kv[1])),
         f'- Rows: {len(ROWS)} · new motifs: {new} · leitbild anchors (YOUR STREET intact): {len(anchors)} ({", ".join(anchors)}) · wow moments (*): {len(wows)} ({", ".join(wows)}).',
         '- Hard cuts planned: 0 (every boundary has a carrier: the cylinder and its chambers (iris), the clock face (morph), the plan and the table, a paper/plate card, a portal through a window/door, or a graphic that grows out of the scene). REGELN allows ≤ ~1 per minute; we spend none.', '',
         '## 2 · Chunks (builders: docs/BRIEF-builders.md)', '', '| chunk | builder | from | start | length | explainer share | contents |', '|---|---|---|---|---|---|---|']
    idx = {r[0]: i for i, r in enumerate(ROWS)}
    for k, (c, first, who, txt) in enumerate(CHUNKS):
        i0 = idx[first]; i1 = idx[CHUNKS[k + 1][1]] if k + 1 < len(CHUNKS) else len(ROWS)
        ln = sum(L[i0:i1]); sh = sum(W[ROWS[i][2]] * L[i] for i in range(i0, i1)) / ln * 100
        o.append(f'| {c} | {who} | {first} | {ft(a[i0])} | {ft(ln)} | {sh:.0f} % | {txt} |'); print(f'{c} {who:4} {ft(a[i0])} len {ft(ln)} share {sh:.0f} %')
    o += ['', '## 3 · Shots', '', '| ID | t | len | sentence | type | shows literally | motif new? | carrier → next | flag |', '|---|---|---|---|---|---|---|---|---|']
    for i, r in enumerate(ROWS):
        sent = ('[' + r[0] + ']' if r[0] != 'END' else '[end screen]') if r[1] is None else sentence_end(ws, st[i])[0]
        o.append(f'| {r[0]} | {ft(st[i])} | {L[i]:.1f} | {sent} | {NAME[r[2]]} | {r[3]} | {"yes" if r[4] == "y" else "no (beat)"} | {r[5]} | {r[6]} |')
    o += ['', '## 4 · Do not repeat (worlds of earlier films)', '',
          '- **#79 v1 "The AI Worst Case" (comfortable dystopia, night-blue street, released as M516TSgrKC8 plan):** box hedges cut to the millimetre, the TOWER THAT NEVER GOES DARK behind the fence as the street\'s end, robotaxis with crates, the NOT NEEDED counter, the day clock MONDAY 8:10 → 7:30 PM, the allowance phone at noon, the AI friend in every window, the empty square, the bench at night, the data centre printed in 9 days, the kitchen going dark on schedule. v2 may reuse the GEOMETRY (it is the #74 street) and the tower/fence only inside way 1 (moved into the street), never these pictures or the HUD counter.',
          '- **#74 "If We Get AI Right" (the mirror):** apple trees in the bays, chalk, the robot on a ladder, the gold sun, the dividend chime, lanterns, the full square, the granddaughter with the clock. Allowed only as a QUOTE (D.16, Z.01-Z.13, gold look `lib/f74q_*`), never as v2\'s own picture.',
          '- **#71 Tegmark (12 endings), #72 bunkers, #77 final invention, #78 what did Ilya see, #68 the AI race (lanes are allowed as an abstract EXPL only, no #68 map/podium), #83/#84 (Amodei, the brake):** no doomsday clocks, no bunkers, no mushroom clouds, no map-of-war.',
          '- **#23 "A Day in 2037":** street in section at night, kitchen light wall. **#63 Pope:** the machine block, the scale. **#59:** crystal, bell, seal stamps. **#54:** the great hall. **#67:** headline sky, chalkboard. **#66/#27/#64:** price tags, receipts, coins, dollar bars (P.15 "billions" is type on a weight, no money props).',
          '- **Channel bans + v2 bans:** robot faces as "the AI" (the only robot is the struck ink sign L.13), brains, matrix code, server racks, explosions, ruins with bodies, blood, any gun pointed at a person or held by a hand, a hand on the trigger; violence is never shown, the cylinder is a diagram.']
    open(os.path.join(CODE, 'docs', 'shots.md'), 'w').write('\n'.join(o) + '\n')
    print(f'{len(ROWS)} rows · explainer share {share:.1f} % over {span_s:.0f} s · S {sec["S"]:.0f}s M {sec["M"]:.0f}s E {sec["E"]:.0f}s C {sec["C"]:.0f}s · new {new} · anchors {anchors} · timing {TF}')
    tm = {r[0]: st[i] for i, r in enumerate(ROWS)}
    json.dump([{'id': r[0], 'phrase': r[1], 'type': r[2], 't': tm.get(r[0])} for r in ROWS], open(os.path.join(CODE, 'data', 'rows.json'), 'w'))
if __name__ == '__main__': main()
