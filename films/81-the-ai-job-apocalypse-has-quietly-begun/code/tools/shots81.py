#!/usr/bin/env python3
"""Film 81 'The AI Job Apocalypse Has Quietly Begun' · shot list, REGELN §13 (one picture per sentence, explainer share 60-70 %).
One row per sentence (clips and the end screen are rows too). Writes docs/shots.md with the numbers computed on the timing file and
data/rows.json (read by film.mjs). Re-run after every timing change or row edit:  python3 tools/shots81.py [timing.json]
Timing (first that exists): argv · $TIMING · code/audio/timing.json (the audio agent, real VO) · <ROOT>audio/timing.json ·
data/provisional_timing.json (tools/provisional_timing.py from vo-vN.txt).
Types: E = EXPL (pure explainer graphic: number, quote, post, mechanism, comparison) · M = MIX (graphic / type ON a scene object: the ballot,
the street of three doors, the office building, a desk) · W = WELT (the leitbild: the glass door at night, thumbnail A; weight 0) ·
S = SZENE (a place, a human moment; weight 0) · C = CLIP. Weights (§13.2): E 1 · M .5 · W 0 · S 0 · C 0. Target 60-70 %.
Row format: id | phrase (first words of the sentence; found sequentially after the previous row) | type | shows literally | new motif (y / n = beat)
| carrier → next (an element of THIS picture that turns into a form of the next, §13.5a) | flag (A = leitbild anchor, * = wow of the chunk,
MR = mid-roll point: HARD picture cut right after this row, K = chapter card DOOR n OF 3 / A NEW DOOR)."""
import json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__)); CODE = os.path.dirname(HERE)
ROOT = os.environ.get('F81ROOT', '/mnt/project-files/scenario/film-81-job-apocalypse/').rstrip('/') + '/'
def ok(f):
    try: return any('apocalypse' in w['w'].lower() for w in json.load(open(f))['words'])
    except Exception: return False
CANDS = [a for a in sys.argv[1:2]] + [os.environ.get('TIMING', ''), CODE + '/audio/timing.json', ROOT + 'audio/timing.json', CODE + '/data/provisional_timing.json']
TF = next(f for f in CANDS if f and os.path.exists(f) and ok(f))
R = r"""
H.01|The A.I. job apocalypse|W|THE LEITBILD = thumbnail A: night; on the right a tall glass office door, its inside lit gold; behind the glass a seated machine silhouette at a desk (body in the chair, its head a smooth disc with a cyan ring), a laptop; outside on the dark ground, tiny, you in the yellow coat holding a folder, looking up at the door. Frame 0 shows NOBODY IS HIRING big on the left (thumbnail type), it sinks away as the title rises word by word: THE AI JOB APOCALYPSE / HAS QUIETLY BEGUN ("quietly" gold). A small rebuilt paper sign on the glass: NOT HIRING|y|the dark street in front of the door widens into the empty calm line of the next chart|A *
H.02|There's no wave of mass|E|a calm line along the ground: LAYOFF RATE 1.0 % (a month, OCT 2026); above it a dashed outline of a big wave that never comes and flattens into the line · SOURCE: BLS JOLTS, DEC 1, 2026|y|the flat line becomes the bottom edge of an evening-news screen|
H.03|No factory gates closing|M|a flat TV screen (night blue plate, no channel, no logo): EVENING NEWS; inside a factory gate silhouette, the two gate wings start to swing shut and stop half-way, the screen dims: no crowd, no story|y|the dimmed screen shrinks into the number plate|
H.04|Unemployment is low|E|big numeral 4.0 % UNEMPLOYMENT · NOV 2026 · SOURCE: BLS, DEC 4, 2026; a thin band 4.0–4.3 % (MAR–NOV 2026) lies calm under it; on "you probably still have your job": beside the number your tiny desk under its lamp, you (yellow coat) at it|y|your desk lamp; the camera pans past your desk to the next room|
H.05|But maybe your son|S|a small room at night: a young person (indigo silhouette, NOT yellow) at a kitchen table under one lamp, a graduation cap on the shelf behind ("done everything right"); application cards leave the table one after another, flying right into the dark: APPLICATION · APPLICATION · APPLICATION|y|the flight path of the cards|
H.06|And nothing comes back|S|beat: the return path stays empty; the tray on the table marked REPLIES stays empty, the lamp hums|n|the empty tray|
H.07|Not even a no|S|beat: far in the dark a faint reply card outline (NO) starts to form and dissolves before it arrives; NO REPLY in small caps|n|the cards in the dark gather|
H.08|So if hardly anyone|E|the sent cards swirl together into a large question mark in light; type IF HARDLY ANYONE IS LOSING THEIR JOB … then WHERE ARE THE JOBS GOING? (serif)|y|the swirl|
H.08b|where are the jobs|E|beat: the question completes, "going" warms to gold, the swirl slows|n|the dot|
H.09|Here's the first clue|E|beat: the dot lands on a thin baseline and rings once: CLUE 1|n|the baseline|
H.10|Take the jobs most exposed|E|on the baseline two job plates rise, each a flat desk icon with its label: SOFTWARE DEVELOPMENT · CUSTOMER SERVICE; a cyan rim lights round both: MOST EXPOSED TO AI · (examples of the Stanford authors)|y|the plates fold into the first month tile|
H.11|For three years now|E|a calendar strip of 37 month tiles OCT 2023 … OCT 2026 fills left to right; every tile turns to a gold minus (each month below the year before), a count 1 → 37 runs; the last tile opens: −4.2 % · AGES 22–25 · OCT 2026 vs OCT 2025 · SOURCE: ADP RESEARCH / STANFORD DIGITAL ECONOMY LAB, ADP PAYROLL DATA, NOV 18, 2026 (no invented values for the other months: tiles show the sign, not a height)|y|the strip slides up and becomes the floor line of an office|*
H.12|The jobs aren't vanishing|M|a flat cut-away office building at night: upper floors with lit desks, every desk still taken by an upright silhouette; label AT THE DESKS: nobody leaves|y|the camera sinks down the façade to the ground floor|
H.13|They're vanishing at the door|M|the ground floor: the glass entrance door, closed; outside a row of small figures waiting, nobody goes in; label AT THE DOOR (gold)|y|the door|
H.14|And the unemployment rate|E|a counting gate: little figures pass a counter that ticks (UNEMPLOYMENT RATE · COUNTS PEOPLE); a door outline glides past the counter, the counter does not tick: DOORS: NOT COUNTED|y|the uncounted door outline becomes a real door|
H.15|It's not only the young|S|at a closed office door: a line of silhouettes knocking, young ones and an older person in a long coat|y|the door|
H.16|Lose your job mid-career|S|you (yellow coat) step to the door and push; the door is heavy: its frame thickens, it barely gives|y|the door frame becomes the first door of three|
H.17|To find the missing jobs|M|THE STREET OF THREE DOORS (the film's clock): one long ground line, three tall doors spaced along it, numbered 1 · 2 · 3; the door counter appears top right (three small door icons)|y|door 1|
H.18|The way in|M|door 1 lights gold, its sign (an arrow stepping in) and its name: THE WAY IN|n|door 2|
H.19|The job opening|M|door 2 lights pale steel, its sign (an empty dashed frame) and its name: THE JOB OPENING|n|door 3|
H.20|And the way back|M|door 3 lights amber, its sign (a return arrow) and its name: THE WAY BACK; the camera starts to move to door 1|n|push into door 1|
1.01|The way in first|E|CHAPTER CARD: DOOR 1 OF 3 · THE WAY IN (gold, arrow sign); counter top right: door 1 marked|y|the card's frame becomes the outline of a staffing pyramid|K
1.02|Why would A.I. hit beginners|E|a staffing pyramid of small upright silhouettes (few seniors on top, many beginners at the base); a thin cyan line sweeps in at the base: WHY BEGINNERS FIRST?|y|one beginner of the base|
1.03|Think about a first job|S|one beginner's first desk: a new badge FIRST DAY on the desk, a small screen, a lamp; the beginner (indigo silhouette) sits down|y|the screen|
1.04|You write the simple code|M|close on the screen: simple code lines write themselves|y|the screen turns into a chat window|
1.05|You answer the standard customer|M|the screen becomes a support chat: three standard questions (WHERE IS MY ORDER? · HOW DO I RESET MY PASSWORD? · CAN I CHANGE MY PLAN?) answered one by one|n|the page|
1.06|You draft, you summarize|M|a long page drafts itself, then folds down into three short lines|n|the three lines become a book's page|
1.07|What a beginner brings|E|a textbook opens; its lines stream into the beginner's silhouette: WHAT A BEGINNER BRINGS = THE TEXTBOOK|y|the stream of lines|
1.08|And the textbook is exactly|E|the same lines turn away and stream into a cyan machine disc, which takes the whole shelf of books: AI HAS READ IT|y|the disc's ring becomes the paper's title rule|*
1.09|Researchers at Stanford|E|a rebuilt paper title plate: "Canaries in the Coal Mine?" · STANFORD DIGITAL ECONOMY LAB · BRYNJOLFSSON, CHANDAR, CHEN · AUG 2026|y|the plate's two columns|
1.10|Mostly, it wasn't people being let go|E|a company box with two flows: OUT (people let go) a thin arrow that stays thin|y|the box|
1.11|It was fewer young people being let in|E|beat: the IN arrow (young people hired) narrows to a trickle; quote line from the paper: "primarily through reduced hiring of young workers rather than increased separations"|n|the narrow IN arrow|
1.12|They call it an early signal|E|a small tag hangs on the plate: "early, descriptive indicators" · NOT CAUSAL PROOF|y|the tag becomes the name card|
1.13|One of them explains|M|name card BHARAT CHANDAR · ECONOMIST, STANFORD DIGITAL ECONOMY LAB|y|the name card opens into the clip plate|
C1||C|CLIP C1 Bharat Chandar (EO, 2026): "We're seeing that the jobs that are more exposed to AI, the young workers in those jobs are seeing 16% slower employment growth. A lot of people just starting off in their careers, and they're finding it a hard time in doing that." (11.9 s) · ORIGINAL FOOTAGE|y|the plate folds back into the staffing pyramid|
1.14|The machine didn't come for the senior|E|the pyramid again: the senior on top stays lit, a cyan line passes him by: SENIOR ENGINEER · SAFE|y|a dotted career path from the base to the top|
1.15|It came for the person who would have|E|the beginner at the base whose dotted path leads to the top fades out; the dotted path breaks at its start|y|the empty base|
1.16|It's not stopping with the youngest|E|two horizontal bars (one hue, gold, from a zero line to the left): AGES 22–25 −4.2 %; AGES 26–30 grows in next to it · OCT 2026 vs a year before · SOURCE: ADP RESEARCH|y|the second bar|
1.17|People in their late twenties|E|beat: the 26–30 bar lands at −3.4 %, label FALLING SINCE JAN 2025|n|the bars become two figures|
1.18|Every expert was a beginner once|E|one small beginner silhouette walks a short arc and grows into an expert silhouette|y|the arc becomes a timeline|
1.19|A company that stops hiring|E|a timeline TODAY → TOMORROW: at TODAY the IN gate closes; at TOMORROW the expert row has gaps: FEWER EXPERTS|y|the closed gate becomes door 1|
1.20|So door one is closing|M|the street of three doors: door 1 swings shut (heavy, short hard stop); the counter top right marks door 1 CLOSING|y|the calm unemployment line behind the doors|
1.21|Then why does the unemployment|E|the 4.0 % numeral and its calm flat line, big: SO WHY SO CALM? (last picture before MR 1)|y|HARD CUT on the flat line: it continues as the top edge of the DOOR 2 card|MR
2.01|Door two|E|CHAPTER CARD: DOOR 2 OF 3 (pale steel, empty dashed frame)|y|the card name|K
2.02|The job opening|E|beat: the name writes in: THE JOB OPENING; counter: door 2 marked|n|the dashed frame becomes the workforce grid|
2.03|Part of the answer is simple|E|a grid of 100 small upright figures = THE WORKFORCE|y|the grid|
2.04|Young workers are only a small slice|E|9 of the 100 figures light gold: AGES 20–24 ≈ 9 % OF THE WORKFORCE · SOURCE: DALLAS FED, JAN 2026|n|the 9 figures|
2.05|Their door can close|E|a small door closes in front of the 9; beside the grid the big 4.0 % numeral moves by a hair only: BARELY MOVES|y|the numeral becomes a headline bar|
2.06|The other part is harder|E|beat: the lights in the grid dim, the frame goes quiet|n|the dark|
2.07|A layoff makes the news|M|a rebuilt news strip (no logo): JOB CUTS AT … with a bright flash; figures carry boxes out|y|the news strip|
2.08|A job that never gets posted|E|a job posting card in outline (JOB OPENING · ENTRY LEVEL), it never fills in, it fades in silence; the frame stays silent|y|the card outline|
2.09|No one was let go|E|a layoff counter: LAYOFFS 0, it does not move|y|the counter|
2.10|It only shows up as slower hiring|E|two bars (one hue): HIRING RATE OCT 2026 3.4 % · AVERAGE 2015–2019 3.76 % · SOURCE: BLS JOLTS|y|the lower bar becomes the edge of a memo|
2.11|This spring, Meta cut about eight|E|a rebuilt memo (META · MEMO FROM JANELLE GALE, HEAD OF PEOPLE · APRIL 23, 2026) beside a field of small figures: ABOUT 8,000 JOBS CUT|y|the field|
2.12|In the same memo, it scrapped six|E|next to the 8,000 a second field of empty desks with chairs, nobody in them: 6,000 OPEN ROLES · NEVER FILLED|y|one empty desk|*
2.13|Jobs that were waiting|M|one empty desk with its lamp on, the chair pulled out, waiting|y|the desk lamp|
2.14|That someone will never know|S|far away a young figure (no yellow) walks past the dark building at night, not looking up|y|the building's window|
2.15|Why|E|beat: WHY? in serif over the memo|n|the memo|
2.16|To "offset the other|E|the memo line lights: "offset the other investments we're making"; the empty desks drain as light into a cyan block (AI)|y|the memo|
2.17|The memo called it|E|the memo line: "This is not an easy tradeoff."|n|the memo turns to a name card|
2.18|The head of ServiceNow|E|name card BILL McDERMOTT · CHAIRMAN AND CEO, SERVICENOW (SELLS AI AGENTS); a person leaves through a door, the desk stays empty: NO BACKFILL|y|the empty desk|
2.19|On a podcast, he described|M|a podcast plate (two microphones, NO PRIORS · APRIL 2026 in type only)|y|the plate opens into the clip|
C2||C|CLIP C2 Bill McDermott (No Priors, 2026): "90% of our customer service cases now are managed by agents. … And, you know, that that means like only 10% are actually involving people." (11.9 s) · ORIGINAL FOOTAGE|y|the plate folds back into the building|
2.20|He calls that good news|E|small type on the dark: HIS VIEW: GOOD NEWS|y|the building|
2.21|For the people already inside|M|the office building cut-away: inside lit and warm with people at desks; outside dark: INSIDE|y|the building becomes a survey sheet|
2.22|Then the New York Fed surveyed|E|a rebuilt survey sheet: FEDERAL RESERVE BANK OF NEW YORK · SERVICE FIRMS IN NY AND NJ · SEPT 2026|y|the sheet|
2.23|For every firm that had let people|E|two bars (one hue) of service firms using AI: LAID OFF BECAUSE OF AI 4 % · HIRED FEWER BECAUSE OF AI 15 %; 1 firm figure vs almost 4|y|the 15 % bar|*
2.24|Most companies aren't replacing|E|a field of 100 firm icons, only 4 marked: NOT REPLACING|y|the field|
2.25|Not yet|E|beat: NOT YET in small caps|n|the field|
2.26|But some of the biggest|E|unposted job cards fold into gold light and flow into a cyan AI block: PAID FOR WITH JOBS THAT NEVER GET POSTED|y|the block|
2.27|The second door closes|M|the street of three doors: door 2 closes, slowly, without a sound (no hard stop); counter: door 2 CLOSED|y|your window in the building|
2.28|So if you already have a job|S|you (yellow coat) at your desk in a lit office: SAFE?|y|your desk lamp|
2.29|Only as long as you keep it|S|close: your desk lamp flickers once (last picture before MR 2)|y|HARD CUT on the lamp: it becomes the DOOR 3 card's light (same place)|MR
3.01|Door three|E|CHAPTER CARD: DOOR 3 OF 3 (amber, return arrow)|y|the card name|K
3.02|The way back|E|beat: THE WAY BACK writes in; counter: door 3 marked|n|the arrow becomes your desk|
3.03|Say it's you|S|you (yellow coat) at a desk in a team of upright silhouettes|y|your desk|
3.04|Mid-career, good at what you do|S|beat: your desk lit, a few things you built (plates, a chart) glow: MID-CAREER|n|the team|
3.05|Then the company reorganizes|M|the team as an org chart: the boxes re-sort around a cyan disc (AI); your box goes dark and drops out: YOUR JOB IS GONE|y|your dropped box|
3.06|You've done this before|S|you outside the office, walking calmly at night, folder under the arm|y|the folder|
3.07|Update your profile|M|a profile card updates line by line (no platform logo): EXPERIENCE · SKILLS · OPEN TO WORK|y|the card|
3.08|Make some calls|M|three call lines go out from you into the dark|n|the lines|
3.09|And then the silence starts|S|nothing comes back; the night deepens, the lights in far windows go out one by one|y|a far window|
3.10|Economists at Goldman Sachs|E|a rebuilt research note plate: GOLDMAN SACHS · NOTE, OCT 29, 2026 · 15,000+ LAID-OFF WORKERS · 2016–2025|y|the plate|
3.11|People who lost jobs that A.I. can do|E|two groups of laid-off workers; one year later, the group whose jobs AI can do has more still looking: +10 PERCENTAGE POINTS STILL LOOKING AFTER A YEAR · SOURCE: GOLDMAN SACHS VIA AXIOS, NOV 3|y|the gap|
3.12|Over thirty-five, they searched|E|two horizontal week bars: UNDER 35 ≈ +3 WEEKS · 35 AND OVER ≈ +5 WEEKS (longer search than others laid off)|y|the longer bar|
3.13|Across the country, for many reasons|E|a grid of 100 figures, 28 lit amber: 28.0 % OF THE UNEMPLOYED · LOOKING 6 MONTHS OR LONGER · NOV 2026 · SOURCE: BLS|y|the lit block|
3.14|That's a level rarely seen|E|beside it a year earlier: 24.4 % (NOV 2025); label RARELY SEEN OUTSIDE A RECESSION (Indeed Hiring Lab)|n|the grid becomes a pile of applications|
3.15|And often, the first to read|M|an application card slides through a slot in a door; behind it no person|y|the slot|
3.16|It's software|E|beat: a cyan disc scans the card with thin lines|n|the card|
3.17|In one lawsuit, an older applicant|E|a time strip: 12:55 AM APPLIED → 1:50 AM REJECTED · LESS THAN AN HOUR · CLAIM IN A LAWSUIT (MOBLEY v. WORKDAY), NO RULING (no clock face)|y|the strip|
3.18|The software company says|E|a second card opposite: THE SOFTWARE COMPANY: EMPLOYERS MAKE THE DECISIONS (it denies the claim)|y|the two cards close like a door|
3.19|So the third door still opens|M|the street of three doors: door 3 opens a crack|y|door 3|
3.20|But it's heavier than it used|M|you push door 3: it moves slowly, heavy; counter: door 3 HEAVY|n|the door edge|
3.21|Not every economist thinks|E|a split: AI? on one side, OTHER REASONS on the other, a thin line between|y|the split|
3.22|Young people without degrees|E|two groups of young silhouettes side by side, WITH A DEGREE and WITHOUT ONE, both in the same shadow: BOTH STRUGGLING · POINTS TO MORE THAN AI · SOURCE: EPI, CLASS OF 2026 (no invented values)|y|the two groups|
3.23|And blaming A.I. can sound better|E|two statement cards to investors: "BECAUSE OF AI" lit, "BUSINESS IS SLOW" dim · SOURCE: OXFORD ECONOMICS, JAN 2026|y|the cards|
3.24|One labor economist admits|E|name card MARTHA GIMBEL · YALE BUDGET LAB · CNN, JUNE 2026; under it the paraphrase in type (no quotation marks until verified): ECONOMISTS DON'T YET HAVE A GOOD EXPLANATION|y|the card|
3.25|Fair enough|E|beat: the card settles|n|the dark|
3.26|But the evidence does say this|E|the 4.0 % numeral with its flat calm line: THE BIG NUMBER IS CALM|y|the line|
3.27|The doors are not|E|the line breaks into three door icons: 1 CLOSING · 2 CLOSED · 3 HEAVY|y|the three doors become the glass door|*
3.28|So has the A.I. job apocalypse|W|ANCHOR: the glass door at night from the hook (machine at the desk, you outside): HAS IT BEGUN?|y|the door|A
3.29|Not the kind with mass firings|W|beat: the street in front of the door stays empty: NO MASS FIRINGS|n|the door|A
3.30|But at the doors, yes|W|beat: the door's light swells: AT THE DOORS: YES|n|the door|A
3.31|Quietly|W|beat: the camera pulls back slowly, silence|n|the door|A
3.32|Month after month|E|the calendar strip of 37 month tiles returns and keeps adding|y|the strip folds into the kernsatz|
3.33|The unemployment rate counts people|E|KERNSATZ part 1 in big serif: THE UNEMPLOYMENT RATE COUNTS PEOPLE, figures tick past|y|the line|
3.34|It doesn't count doors|E|KERNSATZ part 2: IT DOESN'T COUNT DOORS ("doors" gold); a door outline passes uncounted|n|the door outline|*
3.35|Which leaves a harder question|E|beat: the type clears, one door outline stays|n|the door outline|
3.36|What happens if those doors|E|the three doors on the street, all dark: WHAT IF THEY STAY SHUT? (last picture before MR 3)|y|HARD CUT on the dark middle door: it becomes the channel's light opening (same place)|MR
4.01|This channel exists for one reason|S|SUBSCRIBE 1: night, a wide light opening, small figures walk toward it, you among them|y|the figures|
4.02|Including everyone still knocking|S|beat: at the edge a figure still knocking at a closed door turns toward the light|n|the light|
4.03|Want that too|S|beat: the light warms|n|the light|
4.04|Then subscribe|S|SUBSCRIBE in small caps under the light, quiet, no button|n|the light becomes the timeline's start point|
4.05|You've probably heard one answer|E|a thin timeline starts as a point: ONE ANSWER|y|the point|
4.06|Last year, the head of one|E|name card DARIO AMODEI · CEO, ANTHROPIC · AS REPORTED BY AXIOS, MAY 28, 2025; the timeline starts at MAY 2025 (a countdown bar, no clock face)|y|the bar|
4.07|Half of all entry-level office jobs|E|a grid of 100 entry-level desks, 50 go dark: HALF OF ENTRY-LEVEL OFFICE JOBS · WITHIN FIVE YEARS (Axios's paraphrase, no quotation marks)|y|the bar|
4.08|That clock runs out|E|the countdown bar runs out at 2030: the year rolls in big: 2030|y|the year|*
4.09|He builds the very technology|E|two cards: HE BUILDS IT · CRITICS: SPREADING FEAR|y|the cards|
4.10|Goldman's economists expect|E|a calm line, then a dip labelled NEXT DOWNTURN where a bigger wave of cuts rises · SOURCE: GOLDMAN SACHS, OCT 2026|y|the dip|
4.11|In good times, doors close quietly|M|a single door closes softly in a calm street: GOOD TIMES|y|the door|
4.12|In hard times, companies rebuild|M|the same street in storm light: a building is rebuilt with fewer doors: HARD TIMES|n|the building|
4.13|Twenty thirty, if nothing changes|S|SCENARIO 2030: the year stamp rolls in and settles top left: SCENARIO · 2030|y|the stamp|
4.14|A graduate with a degree|S|a graduate (cap and gown, indigo, no yellow) in front of a closed office door, degree in hand: NO FIRST JOB|y|the door|
4.15|A company full of experts|S|inside: an office of grey-haired expert silhouettes, the beginners' desks empty|y|the empty desks|
4.16|For a while, it works fine|S|beat: the office hums, lights steady|n|the experts|
4.17|Until the experts retire|S|one by one the experts stand and leave; their lamps go out; no one follows|y|the last lamp|*
4.18|But no door closes by itself|W|ANCHOR: the glass door at night again|y|the door|A
4.19|Someone decides to keep it shut|W|beat: inside, an upright silhouette turns the NOT HIRING sign to face out|n|the sign|A
4.20|And someone can decide to open it|W|beat: the sign is lifted off|n|the door|A
4.21|Some already have|W|beat: the door opens a hand's width, gold light spills onto the street|n|the light becomes the new chapter|A
5.01|IBM, one of the oldest|E|CHAPTER CARD: A NEW DOOR (warm gold); IBM in type · 1 beginner icon becomes 3: × 3 ENTRY-LEVEL HIRING IN THE U.S. · 2026 · SOURCE: AXIOS / FORTUNE, FEB 13, 2026 (no base number)|y|the three icons|K
5.02|Its head of people says|E|quote card: "And yes, it's for all these jobs that we're being told AI can do." NICKLE LaMOREAUX · CHIEF HR OFFICER, IBM · FEB 10, 2026|y|the card|
5.03|The jobs were rewritten|E|a job description sheet: lines strike through and rewrite: ENTRY-LEVEL ROLE · REWRITTEN|y|the sheet|
5.04|Less routine|E|beat: ROUTINE shrinks|n|the sheet|
5.05|More time with customers|E|three new lines grow: CUSTOMERS · JUDGMENT · CHECKING THE MACHINE'S WORK|n|the sheet|
5.06|And at IBM, "beginner"|E|the word BEGINNER opens into three: GRADUATES · PEOPLE COMING BACK · CAREER CHANGERS (IBM spokesperson)|y|PEOPLE COMING BACK|
5.07|That's the third door|M|the street of three doors: door 3 swings open from the inside, light spills out; counter: door 3 OPEN FROM INSIDE|y|the light|*
5.08|IBM also let thousands go|E|counterweight cards: CUT SEVERAL THOUSAND JOBS · NOV 2025 · SELLS AI CONSULTING|y|the cards|
5.09|But it decided the way in|M|beat: door 1 on the street lights again|n|door 1|
5.10|Amazon has cut tens of thousands|E|AMAZON in type · ≈ 30,000 OFFICE JOBS CUT SINCE OCT 2025 (a field of small figures)|y|the field|
5.11|Its cloud business sells|E|beside it a cyan bank of compute blocks: AWS SELLS AI COMPUTING POWER|y|the blocks|
5.12|And its boss has an answer|M|name card MATT GARMAN · CEO, AMAZON WEB SERVICES; the 50 % desk grid from 4.07 glimmers behind|y|the name card opens into the clip|
C5||C|CLIP C5 Matt Garman (Platformer interview, June 2026): "If you believe that half of jobs get wiped out, like the whole economy collapses on itself and everything goes away, and then you're not going to have AI, and then you have to go back to those other jobs at some point. Like that just like the math doesn't work out." (11.2 s) · ORIGINAL FOOTAGE|y|the plate folds back into a field|
5.13|This year, Amazon is still|E|a field of small figures walks in through a door: ≈ 11,000 INTERNS AND GRADUATES · 2026 PLAN · SOURCE: FORTUNE, JUNE 24, 2026|y|the field|
5.14|These are a few big names|E|three name plates IBM · AMAZON in type, small: A FEW NAMES · NOT YET A TURNING POINT|y|the plates|
5.15|But it's not only them|E|beat: more firm icons appear behind|n|the icons|
5.16|Remember that Federal Reserve|E|the NY Fed survey sheet returns|y|the sheet|
5.17|Almost as many service firms|E|the two bars of 2.23 return and a third grows: HIRED MORE BECAUSE OF AI 13 % · HIRED FEWER 15 %|y|the 13 % bar|
5.18|Door two can open, too|M|the street: door 2 opens; counter: door 2 CAN OPEN|n|door 2|
5.19|And A.I. can help people catch up|E|two runners' lines on a track (flat): one behind|y|the gap|
5.20|In one experiment, people without|E|gap bracket between WITH A DEGREE and WITHOUT: 0.55 → 0.14 (standard deviations) WITH AN AI ASSISTANT · RANDOMIZED EXPERIMENT · 1,174 ADULTS, ARGENTINA · NBER, OCT 2026|y|the bracket|
5.21|Take the assistant away|E|beat: assistant off, the bracket widens again: MUCH OF THE GAP CAME BACK|n|the bracket|
5.22|A.I. can lift a beginner|E|a cyan disc lifts a small beginner figure a step|y|the figure|
5.23|It can't do the learning|E|beat: the disc can't fill the figure: LEARNING|n|the figure|
5.24|That still takes people|S|a mentor (indigo) beside a beginner at one desk under one lamp|y|the lamp|
5.25|Whether these doors open|E|three icons in a row: COMPANIES · GOVERNMENTS · YOU (you in the yellow coat)|y|YOU|
5.26|If you're inside|S|you (yellow coat) inside the lit office: MORE SAY THAN YOU THINK|y|the door|
5.27|Every team that keeps training|S|you hold the glass door open from inside; a young figure steps in|y|the open door|*
5.28|It keeps your company|S|beat: behind you the team's lit desks|n|the team|
5.29|And it's how your kids get in|S|beat: the young figure inside, the door still held|n|the door|
E.01|So next time the jobs report|E|a rebuilt jobs report plate: UNEMPLOYMENT RATE: LOW|y|the plate|
E.02|The unemployment rate counts people|E|KERNSATZ in big serif, figures tick past the counter|y|the counter|
E.03|It doesn't count doors|E|IT DOESN'T COUNT DOORS ("doors" gold)|n|the door outline|
E.04|Doors get counted somewhere else|M|the street of doors, a soft light runs along it: COUNTED SOMEWHERE ELSE|y|door 1|
E.05|In a first job|M|door 1 open: a young figure steps in: A FIRST JOB|n|door 3|
E.06|In a callback after a layoff|M|door 3 open: a phone line returns to a figure: A CALLBACK|n|door 2|
E.07|In an application that finally|M|door 2: an application card comes back answered: AN ANSWER|n|the street|
E.08|The question of this decade|E|type: NOT WHO KEEPS THEIR JOB|y|the type|
E.09|It's who keeps the door open|W|ANCHOR: the glass door from the hook, now open, gold light on the street; you hold it: WHO KEEPS THE DOOR OPEN ("open" gold)|y|the light|A *
E.10|This channel exists for one reason|W|SUBSCRIBE 2 over the open door, quiet|n|the door|A
E.11|For your generation, and for your kids|W|beat: a young figure walks in past you|n|the door|A
E.12|Want that too|W|beat|n|the door|A
E.13|Then subscribe|W|SUBSCRIBE in small caps|n|the door|A
E.14|Want to learn how films|W|WAITLIST · PINNED COMMENT in small caps|n|the door|A
E.15|I will share my knowledge|W|beat|n|the door|A
E.16|The waitlist is in the pinned|W|beat|n|the door|A
END||S|~15 s calm end picture: the open glass door, the light on the street, you beside it; left and right thirds free for the end cards|n||
"""
ROWS = []
for line in R.strip().splitlines():
    f = line.split('|'); f += [''] * (7 - len(f))
    ROWS.append((f[0], f[1] or None, f[2], f[3], f[4], f[5], f[6]))
CHUNKS = [('c01', 'H.01', 'LEAD', 'Hook: the glass door (thumbnail A), no wave, no factory gates, 4.0 %, your kid\'s applications, WHERE ARE THE JOBS GOING?, 37 months below the year before, at the desks / at the door, the counter that doesn\'t count doors, heavier doors, THE STREET OF THREE DOORS'),
          ('c02', '1.01', 'B1', 'DOOR 1 THE WAY IN: chapter card, the staffing pyramid, a first job (code, chat, draft), the textbook AI has read, Canaries paper, let go vs let in, early signal, Chandar + C1'),
          ('c03', '1.14', 'B1', 'the senior stays / the beginner fades, 22-25 and 26-30, every expert was a beginner, TODAY → TOMORROW, door 1 closing, SO WHY SO CALM? (MR 1) · DOOR 2: chapter card, 9 % of the workforce, the news vs the silent posting, hiring rate 3.4 %'),
          ('c04', '2.11', 'B1', 'the Meta memo: 8,000 cut + 6,000 open roles, the empty desk, offset / not an easy tradeoff, McDermott + C2, inside, the NY Fed survey 4 % vs 15 %, paid for with jobs never posted, door 2 closed, your desk lamp (MR 2)'),
          ('c05', '3.01', 'B2', 'DOOR 3 THE WAY BACK: chapter card, you mid-career, the reorg around AI, profile, calls, silence, Goldman +10 points, 3 vs 5 weeks, 28.0 % long-term'),
          ('c06', '3.15', 'B2', 'the software reads first, 12:55 → 1:50 AM (lawsuit), the company denies, door 3 heavy, the honest doubt, the big number is calm / the doors are not, ANCHOR the glass door: at the doors, yes, quietly; 37 months; the KERNSATZ; what if they stay shut? (MR 3)'),
          ('c07', '4.01', 'B2', 'subscribe 1, Amodei\'s five years → 2030, critics, Goldman: the next downturn, good / hard times, SCENARIO 2030 (graduate, experts, retire), ANCHOR the glass door: someone decides, some already have'),
          ('c08', '5.01', 'B3', 'A NEW DOOR: IBM × 3 + LaMoreaux, rewritten jobs, door 3 opens from inside, the counterweight, Amazon 30,000 / AWS, Garman + C5, 11,000, a few names, the Fed survey 13 %, door 2 can open'),
          ('c09', '5.19', 'B3', 'the NBER experiment (the gap and its return), learning takes people, who decides, you hold the door, the close: the jobs report, the kernsatz, doors counted somewhere else'),
          ('c10', 'E.08', 'B3', 'the question of this decade, ANCHOR the open glass door: WHO KEEPS THE DOOR OPEN, subscribe 2, waitlist, the end picture (15 s)')]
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
    o = ['# Film 81 · "The AI Job Apocalypse Has Quietly Begun" · shot list (binding, one row per sentence)', '',
         f'Generated by `tools/shots81.py` from `{src}`{" (PROVISIONAL timing from " + TM.get("source", "?") + " at ≈ 2.45 words/s, re-run when audio/timing.json lands)" if prov else " (real VO)"}, duration {dur:.1f} s. Edit the rows in the script, never this file. **Code anchors on row ids and phrases, never on seconds.**', '',
         '## 1 · Numbers (REGELN §13.2, computed before animating)', '',
         f'- **Explainer share (weighted EXPL 1 · MIX .5 · WELT 0 · SZENE 0 · CLIP 0): {share:.1f} %** over {ft(span_s)} (target 60-70 %; the glass door, the kitchen table and the 2030 office carry feeling, the graphics carry understanding).',
         '- Seconds by type: ' + ' · '.join(f'{NAME[k]} {v:.0f} s ({v / span_s * 100:.0f} %)' for k, v in sorted(sec.items(), key=lambda kv: -kv[1])),
         f'- Rows: {len(ROWS)} · new motifs: {new} · leitbild visits (the glass door at night, thumbnail A): {len(visits)} ({", ".join(visits)}; rows {", ".join(anchors)}) · wow moments (*): {len(wows)} ({", ".join(wows)}) · chapter cards (K): {", ".join(ks)}.',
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
          '- **#90 America Is Turning Against AI (the polling station at the edge of town, the flat data center on the horizon, the booth with the pen on a chain, ballots / 55 cards, the urn, the week clock, brake levers, the Senate lectern):** none of it. Our machine is a seated silhouette with a ring-disc head behind glass, never a data center block; our counter is three door icons, never a ring of days.',
          '- **#88 (the hall of locks, padlocks, the ladder of key sizes, the phone with the bank page, the globe of locks):** no padlock, no lock on any door: our doors close by swinging shut, a sign, a slot, never a lock.',
          '- **#79 Your Life in 2050 (the night street walked through, the TOWER THAT NEVER GOES DARK, the NOT NEEDED counter, the bench, the revolver cylinder from an alarm clock, "the first rung of the ladder"):** no street walk, no tower, no counter of people "not needed". **No ladder and no rungs anywhere** (also #31): careers are a staffing pyramid or a dotted arc, never a ladder.',
          '- **#72 Why AI Billionaires Are Building Bunkers (the valley with lanterns, the ROUND HATCH in the slope, station 5 THE DOOR "who opens the door?"):** our doors are tall rectangular glass office doors on one ground line, never a round hatch, never in a slope; no bunker sections.',
          '- **#25 Jobs in This Order / #41 / #49 (the 19 % gap, job rankings, the Brynjolfsson clips, Amodei\'s Axios line as a quote card):** no ranking of jobs, no 19 % number; Amodei only as a dated countdown bar (paraphrase, no quotation marks).',
          '- **#70 (Mobley v. Workday: 1.1 billion rejected applications):** not that number; only the new detail 12:55 AM → 1:50 AM, as a claim in a lawsuit.',
          '- **Channel key images:** no clock face as a key image (time = a strip, tiles or a countdown bar), no monolith, no giant hand, no eye as the main object; no ladder; no robot-hand catching the cap (thumbnail B stays a thumbnail).',
          '- **Channel bans:** robots with faces, brains, matrix code, circuit boards, real logos (company names in type only), screenshots (memo, survey, posts rebuilt with name, date, exact wording), faces (silhouettes, upright), red, party colours, AI images in the film.']
    open(os.path.join(CODE, 'docs', 'shots.md'), 'w').write('\n'.join(o) + '\n')
    print(f'{len(ROWS)} rows · explainer share {share:.1f} % over {span_s:.0f} s · ' + ' '.join(f'{k} {v:.0f}s' for k, v in sec.items()) + f' · new {new} · visits {visits} · timing {TF}')
    if miss: print('SENTENCES WITHOUT A ROW:', [(ft(s), w) for s, w in miss])
    tm = {r[0]: st[i] for i, r in enumerate(ROWS)}
    json.dump([{'id': r[0], 'phrase': r[1], 'type': r[2], 't': tm.get(r[0])} for r in ROWS], open(os.path.join(CODE, 'data', 'rows.json'), 'w'))
if __name__ == '__main__': main()
