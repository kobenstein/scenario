#!/usr/bin/env python3
"""Film 111 'AI Insiders: 2027 Will Feel Like 10 Years' · shot list, REGELN §13 (one picture per sentence, explainer share 60-70 %).
One row per sentence of the audio agent's row list (timing.json "lines": H.01 … S.25, the clip slots C1-C5 and END).
Writes docs/shots.md (times of the current timing file) and data/rows.json (read by film.mjs and the placeholder animatic).
Re-run after every timing change (real clips!):   python3 tools/shots111.py [timing.json]
Timing (first that exists): argv · $TIMING · code/audio/timing.json · /tmp/claude-0/f111/audio/out/timing.json.
Types: E = EXPL (explainer graphic: number, chart, diagram, card, quote, name card) · M = MIX (graphic on a scene object: drawing on the
calendar page, label in a room, UI on a screen; the channel calls) · S = SZENE (place, human moment, the calendar anchors as places) ·
C = CLIP (original footage / the Clark original-audio card). Weights (§13.2): E 1 · M .5 · S/C 0. Target 60-70 %.
Motif: N = new motif · W = the motif of the row before transforms into NEW information (a new picture, not a zoom) · R = return of an
earlier motif with new information (anchor or callback).
Row format: id | type | shows literally (what the viewer sees; CAPS = text in the picture) | motif | transition (element of A -> form in B)
| moves (max 2 at once) | flag
Flags: A = calendar anchor (4 places: hook H.07-H.10/H.26 · turn 1.05/1.15 · punch line 5.51/5.57-5.58 · close S.07-S.09/S.19/END) ·
* = wow of the act · MR = mid-roll: HARD picture cut right after this row (studio time of timing.json midrolls) ·
CUT = a deliberate hard cut INTO this row (cut on action / shape rhyme; max ~1/min outside the mid-rolls)."""
import json, os, sys
HERE = os.path.dirname(os.path.abspath(__file__)); CODE = os.path.dirname(HERE)
CANDS = sys.argv[1:2] + [os.environ.get('TIMING', ''), CODE + '/audio/timing.json', '/tmp/claude-0/f111/audio/out/timing.json']
TF = next((f for f in CANDS if f and os.path.exists(f)), None)
# package of each row (docs/BAUPAKETE.md): P1 = H.01-2.42 (+C4, C5) · P2 = 3.01-4.45 (+C2) · P3 = 5.01-END (+C1, C3)
PKG = lambda i: 1 if i[0] in 'H12' or i in ('C4', 'C5') else 2 if i[0] in '34' or i == 'C2' else 3
FILE = {'H': 'p1_hook', '1': 'p1_k1', '2': 'p1_k2', '3a': 'p2_k3', '3b': 'p2_k3b', '4': 'p2_k4', '5a': 'p3_k5', '5b': 'p3_k5b', 'S': 'p3_s'}
def scene_file(i):
    if i == 'C4': return FILE['H']
    if i == 'C5': return FILE['2']
    if i == 'C2': return FILE['3a']
    if i in ('C1', 'C3'): return FILE['5a']
    if i == 'END': return FILE['S']
    s, n = i.split('.'); n = int(n)
    if s == '3': return FILE['3a'] if n <= 33 else FILE['3b']
    if s == '5': return FILE['5a'] if n <= 28 else FILE['5b']
    return FILE[s]
R = r"""
H.01|S|Snowy night, a row of roofs in cross-section; your window warm: you (small, yellow raincoat) beside a paper wall calendar 2027; behind the roofs a cyan disc with ten thin rings hangs low and pulses (thumbnail motif). On "sleep" your lamp dims to a sleepy glow, the disc stays awake|N|film start: opens on the window light out of the night (no black frame)|cam slow push to the window · snow falls; lamp dims|A
H.02|M|The disc's glow frames a small man's silhouette (no face) and a name card JACK CLARK · CO-FOUNDER, ANTHROPIC; three small company blocks underneath, the middle one lit: ONE OF THE COMPANIES BUILDING A.I.|N|outer ring of the disc -> the gold rule of the name card|cam drift right · card rises; rings pulse inward|
H.03|M|A rounded screen frame (no logo) slides out of the card: NEWS · CLARK small on screen; a second panel unfolds beside it, three short lines write: AND THEN HE EXPLAINED|W|name card plate -> the screen frame|frame slides · lines write|
H.04|E|Year roll (channel stamp): 2026 rolls to 2027 in big Instrument Serif; behind the 7 ten thin cyan year sheets fan out: FEELS LIKE 10 × THIS YEAR|N|the screen frame shrinks into the last digit of 2026, which rolls|digit roll (back ease) · sheets fan out|
H.05|E|WOW: the ten sheets (tiny caps 2027 … 2036) slam together into ONE pad labelled 2027, squash on impact, gold flash: TEN YEARS · ONE YEAR|W|fanned sheets -> one pad|anticipation pull, heavy compress · micro shake|*
H.06|E|The pad stretches into a timeline with a small gold star at each end: CHRISTMAS 2026 -> CHRISTMAS 2027, the pad sits between them|W|pad edges -> the two end ticks|line draws left -> right · stars twinkle|
H.07|S|ANCHOR: your paper wall calendar 2027 on a nail by the window (warm lamp, spiral, cream pages), you small beside it; the pages riffle once: every page blank|R|the right star of the timeline -> the nail the calendar hangs on|cam dolly in · pages riffle (paper curl)|A
H.08|M|Close on the January page: in the empty day grid a pencil drawing appears: a desk with a laptop; label YOUR JOB|W|the riffle settles -> the grid of the page|pencil lines draw · lamp breathes|A
H.09|M|The desk drawing redraws itself into a paycheck card on the same page: YOUR PAYCHECK|W|desk outline -> paycheck rectangle|morph|A
H.10|M|The paycheck redraws into a round table seen from above, four plates and hands (no faces), lamp light on the page: THE PEOPLE AROUND YOUR KITCHEN TABLE|W|paycheck rectangle -> table circle|morph · lamp breathes|A
H.11|M|Your window from outside at night: on the horizon the disc with its ten light pages (10 YEARS OF PROGRESS); a cyan stream runs from them toward your window and thins to a trickle; a pencil "?" on the glass: HOW MUCH REACHES YOU?|N|the lamp cone over the page turns cyan and becomes the stream|stream flows · ? writes|
H.12|E|The thin stream curls up and inflates into a speech bubble with EXAGGERATION? in serif italic|W|stream line -> bubble outline|inflate (squash) · drift|
H.13|M|THE BET: two plain silhouettes (indigo, no faces) at the two ends of a long table, a banknote stack between them; a paper tag swings down: NEW YEAR'S EVE 2027 · MIDNIGHT|N|the bubble pops into the banknote stack|figures slide in from the sides · tag swings (pendulum)|
H.14|E|From the tag's string a wire with ten unlit bulbs unrolls across the top (the list); the first paper tag turns: a gold laurel wreath (never a medal), WORK WORTHY OF A NOBEL PRIZE|N|the tag's string -> the bulb wire|wire unrolls left -> right · tag flips|
H.15|M|Left man: a cyan arrow rises to the Nobel bulb: WILL MAKE IT|W|the bulb's glass glints -> the arrow tip|arrow draws|
H.16|M|Right man: a blue-grey arrow, bent down and crossed: WON'T|W|mirror of the cyan arrow|arrow draws|
H.17|M|Under each man a gold stake bar: the WILL side grows ten times taller than the WON'T side: RISKING 10 × AS MUCH|W|the arrows drop into the bar bases|bars grow (left later and longer)|
H.18|E|Clark's silhouette from H.02 slides back in; beside him a soft cloud (A FEELING) sharpens into a ruled list|R|the tall stake bar shrinks into the first list line|blur sharpens · list lines draw|
H.19|E|The list lines get gold month tags: APRIL · NOVEMBER: HE NAMES THE MONTHS|W|list lines -> tags slide out of them|tags stagger in|
H.20|E|SOMEDAY in faded serif, struck by a gold line|W|a tag flips over into the word|strike draws|
H.21|E|APRIL slams in big (Instrument Serif), the struck word is knocked out of frame|W|the strike line -> the baseline APRIL lands on|hard accent (back ease) · settle|
H.22|M|Under APRIL three small figures and the cyan disc walk into a circle; a spark lights in the middle: A TEAM OF PEOPLE + A MACHINE -> A DISCOVERY|W|the crossbar of the A -> the circle|figures walk in · spark|
C4|C|ORIGINAL AUDIO CARD Jack Clark (the source is a lecture with a slide only, so a designed card, not the slide): night card, a live cyan waveform on the clip's word times, the quote line by line as spoken; lower third ORIGINAL FOOTAGE · JACK CLARK · INSTITUTE FOR ETHICS IN AI, OXFORD · MAY 2026|N|the spark of the discovery -> the centre of the waveform|waveform lives · words rise|
H.23|E|A generic chat bubble with a sparkle, struck: NOT A SMARTER CHATBOT|N|the waveform flattens into the bubble outline|strike draws|
H.24|E|The bubble's outline splits into two gold laurel branches that close into a wreath: A DISCOVERY · THE KIND THAT WINS A NOBEL PRIZE|W|bubble outline -> two laurel branches|branches grow and close · glint|
H.25|E|The wreath drops onto one small page labelled 2027; the hook's pieces (ten pages, the bet, APRIL) fly onto the same page and crowd it: ALL OF THAT · IN ONE YEAR?|W|wreath -> lands on the page|pieces fly in (stagger)|
H.26|S|ANCHOR: your wall calendar again, January still blank, a pencil "?" on it: NOT ON YOUR CALENDAR|R|the crowded page -> your calendar page (push out of it)|cam pull back · page sways|A
1.01|E|A long row of pages (one per year) receding into the dark, every page the same width; caps FOR THOUSANDS OF YEARS · 1 YEAR = 1 YEAR|N|your calendar page -> the nearest page of the row|cam dolly back along the row|
1.02|M|Two silhouettes in front of the row, a farmer (hoe) and a king (crown, no face), turn their pages in sync: SAME SPEED|W|the row's front pages -> the pages in their hands|synced page turn|
1.03|M|You (yellow raincoat) at the end of the row, turning your page at the same speed; tiny year labels 1990 … 2026 run under the row: EVERY YEAR OF YOUR LIFE|W|the king's page -> your page|page turn · labels run|
1.04|M|The cyan disc rises at the far end; its page does not turn with the rest, it flickers: THE MACHINES DON'T|W|your page edge rolls into the disc's rim|disc rises|
1.05|M|TURN ANCHOR: above the disc the machines' calendar builds up, a pad of thin cyan light sheets: A CALENDAR OF THEIR OWN|N|the disc's rings stack into sheets|sheets build up · rings pulse|A
1.06|E|PROGRAMMING CONTEST: five puzzle cards deal out; a bar of 90 day ticks draws under them: PEOPLE · 3 MONTHS|N|the light sheets turn cream and become the puzzle cards|cards deal · bar draws|
1.07|S|A desk at night: lamp, a coffee cup whose steam dies, crumpled paper, a person (indigo) working; in the window the moon arcs over again and again|N|the 90-day bar -> the edge of the desk|moon arcs · steam fades|
1.08|E|Back on the bar: under the 90 day ticks a cyan sliver of two days: MACHINES · SAME PUZZLES · ONE WEEKEND|W|the desk lamp's glow -> the cyan sliver|sliver snaps in|
1.09|E|An old scoreboard of ruled name lines; a cyan line slides in among them: THE OLD SCOREBOARDS|W|the sliver -> a scoreboard line|line slides in|
1.10|E|Every scoreboard line stands up as a tiny figure: a row of 100 people, a small gold season bar above each: 100 PEOPLE · A SEASON EACH|W|ruled lines -> figures|figures stand up (stagger)|
1.11|E|A cyan marker slides along the row and stops past figure 97; 97 dim behind it, 3 ahead; counter 97|W|the cyan scoreboard line -> the marker|marker slides · counter|
1.12|E|The two-day sliver and the 90-day bar trade places, the sliver on top: A WEEKEND BEAT A SEASON (glass hum)|R|the marker -> the sliver|flip · glow|
1.13|E|HOUR TILES: one cream tile = 1 HOUR OF A PERSON'S WORK; the disc carries a small stack alone; axis BIGGEST JOB A MACHINE FINISHES ALONE|N|the 90-day bar breaks into tiles|tiles stack|
1.14|E|Each year the stack grows ten times: the camera pulls back, last year's stack becomes one tile of the new one: × 10 EVERY YEAR|W|stack -> becomes a tile|cam log pull-back · tiles stack|
1.15|E|TURN ANCHOR · WOW: two calendars side by side: the cyan light pad flips 10 pages (counter 1 … 10) in the time your paper calendar turns 1: THEIR CALENDAR 10 · YOURS 1|R|the ×10 stack -> the ten light sheets|10 fast flips vs 1 slow turn|A *
1.16|M|Your next page curls up and shows its empty face, a pencil "?" on it: WHAT IS WRITTEN ON NEXT YEAR?|W|the turned page -> close on it|cam push|MR
2.01|E|A dark storm cloud over a tiny town dissolves under a gold line: NOT WHAT MOST PEOPLE FEAR|N|HARD CUT (MR1): the page edge rhymes with the gold line|cloud dissolves · line draws|
2.02|E|The month strip draws at the top: 2027 · J F M A M J J A S O N D; a paper page flips forward under it (pages sound): ONE PAGE AT A TIME|N|the gold line -> the strip's rule|strip draws · page flips|
2.03|E|M lights gold on the strip; MARCH rises in serif|W|the flipped page -> the M tab|tab lights · word rises|
2.04|E|A capsule (cream and gold halves) drops onto a plate; FDA DECISION · NEW PSORIASIS PILL; a small skin patch icon: THE SKIN DISEASE|N|the M tab drops and becomes the capsule|capsule drops and settles|
2.05|E|The capsule opens into its molecule, balls and sticks drawn by cyan lines from the disc: DESIGNED WITH COMPUTERS|W|capsule halves -> molecule nodes|molecule assembles|
2.06|E|The molecule closes back into the pill; a rival pill slides in opposite, two bars underneath: NEW vs RIVAL · HEAD TO HEAD|W|molecule -> pill|rival slides · bars grow|
2.07|E|The NEW bar overtakes; a gold tick: IT WON|W|the bars -> the tick|tick snaps|
2.08|S|A summer street under a high sun; one person (indigo, not yellow) in long sleeves among people in t-shirts|N|the gold tick -> the sun|cam truck right · heat shimmer|
2.09|M|Close on the long sleeve; a headline card NEW PILL APPROVED drifts past and fades: NOT A HEADLINE|W|the sun -> the headline card|card drifts and fades|
2.10|S|The sleeve slides up to a short sleeve; the person lifts the head to the sun|W|the card -> the sleeve hem|sleeve shortens · head lifts|
2.11|E|Strip: A lights; the laurel wreath rolls like a ring onto the APRIL tab: CLARK'S DISCOVERY · IF HE'S RIGHT|R|the sun disc -> the wreath ring|wreath rolls in|
2.12|E|The wreath rolls off the strip to the right, past DEC: THE PRIZE · LATER|W|wreath keeps rolling|roll on an arc|
2.13|E|Strip: J lights; a day box 28 pops out; a vaccine vial rises: JUNE 28 · FDA · SKIN-CANCER VACCINE|N|the rolling wreath -> the vial's ring cap|vial rises · box pops|
2.14|M|One patient silhouette; a small tumour sample (a cluster of shapes); its pattern flows into the vial: FOR THAT PATIENT ALONE|W|the vial -> its label line|pattern flows into the vial|
2.15|E|The vial clones into a row of six, each with a different pattern: NO TWO THE SAME|W|vial -> cloned|clones stagger|
2.16|E|Risk bars (cancer back or death): WITHOUT 100 -> WITH THE VACCINE 60, a gold −40 %: ABOUT 40 % LESS LIKELY|N|the row of vials -> the bars|bar shrinks to 60|
2.17|S|A waiting room: a row of chairs, one person sitting, a door with a strip of light, a number display above it (no clock)|N|the 60 bar -> the door's light strip|cam slow push · light breathes|
2.18|E|A tumour pattern; the disc scans it and rings five targets in gold: A.I. PICKS THE TARGETS · SAYS ITS MAKER|W|the door's light strip -> the scan line|scan sweeps · targets ring|
2.19|M|Jared Kaplan's silhouette (no face) under a lab lamp, name card JARED KAPLAN · CO-FOUNDER, ANTHROPIC; ten discovery cards for 2027 deal out around him (leaf, cell, crystal, star, wave …)|N|the target rings -> card corners|cards deal · card rises|
2.20|E|Nine of the ten cards get a cyan corner mark; counter 9 / 10: ALMOST ALL|W|corners light|marks stagger|
2.21|E|All ten cards slide into one stack on a tab 2027: IN A SINGLE YEAR|W|cards -> stack|cards slide|
2.22|E|A news strip SCIENTISTS FIND … scrolls; between its words a small cyan disc glyph lights: LISTEN FOR THE MACHINE|N|the card stack -> the strip|strip scrolls|
2.23|M|The strip opens into its photo: two small people at a lab bench beside the disc: STILL PEOPLE IN IT|W|the glyph -> the photo frame|figures come in|
2.24|E|Hour tiles again: a stack with a dashed top: HOW BIG A JOB · ALONE · BY SUMMER?|R|the photo frame -> an hour tile|stack grows|
2.25|E|Strip: J (July) lights|W|top tile -> tab|tab lights|
2.26|E|The stack grows on along the tenfold pace to ≈ 5 WEEKS OF A PERSON'S WORK (200 tiles)|W|the July tab -> the top tile|stack grows|
2.27|E|The 5-week stack turns into a dashed outline: NOBODY HAS PROMISED THIS|W|solid -> dashed|outline dashes|
2.28|E|A dashed pace line runs from the measured years up to the July stack: WHERE THE PACE LEADS|W|outline -> line|line draws|
2.29|M|An office at night, windows lit late, two people at a desk; a project folder with its own name tag: PROJECT · 5 WEEKS · LATE NIGHTS|N|the dashed stack -> the folder|cam push · window lights flicker|
2.30|M|WOW: the whole night office shrinks onto ONE cyan light page labelled JULY in the machines' calendar: ONE PAGE IN JULY|W|folder -> shrinks onto the page|scale collapse · page glows|*
2.31|E|Strip: a gold pencil circle around JUL: THE PAGE TO CIRCLE|W|the page -> the strip tab|circle draws|
2.32|E|The strip cursor runs on to N: CLARK'S LIST -> NOVEMBER|W|circle -> slides along the strip|slide|
2.33|M|A cutaway office building, empty, a cyan glow inside: A NEW KIND OF COMPANY|N|the N tab -> the building's roofline|building draws|
C5|C|ORIGINAL AUDIO CARD Jack Clark II (same design as C4, second quote); lower third ORIGINAL FOOTAGE · JACK CLARK · INSTITUTE FOR ETHICS IN AI, OXFORD · MAY 2026|R|the building's windows -> the waveform|waveform lives · words rise|
2.34|M|Cutaway: customers (small figures) walk in, a REVENUE line rises, the payroll list stays empty: NOBODY ON THE PAYROLL|W|waveform -> revenue line|line rises · list empty|
2.35|M|Inside only the disc; lines run from it to many small shapes outside (shops, homes, a truck): DOING BUSINESS WITH THE WORLD|W|revenue line -> network lines|lines draw|
2.36|M|Three small cards pop from the disc: EMAIL ✓ REPLIED · DEAL ✓ CLOSED · BILL ✓ PAID|W|a network line -> the first card|cards stagger|
2.37|M|Your table on a December evening: a gift parcel; a thank-you note unfolds, typed by a blinking cyan cursor: THANK YOU! · NO ONE THERE|N|the PAID card -> the note card|note unfolds · cursor blinks|
2.38|E|An org chart of small figures in boxes: EVERY COMPANY · NEEDED PEOPLE|N|the note card -> the top box|chart builds top-down|
2.39|E|The chart's figures dim one by one, the disc sits in the top box: UNSETTLING · IF YOU WORK FOR ONE|W|boxes dim|dim stagger|
2.40|M|You (yellow raincoat) at a small shop front of your own, the disc beside you as your staff: IF YOU WANTED TO START ONE|W|the top box -> your shop sign|sign lights up|
2.41|E|The bulb wire and the two stakes again, the tag NEW YEAR'S EVE 2027: ONE OF THEM WILL HAVE LOST|R|the shop sign's light -> the bulbs|bulbs sway|
2.42|M|The two silhouettes left and right, a gold "?" between them: WHICH ONE · RIGHT NOW?|W|the stakes -> the two figures|? pulses|MR
3.01|E|The forecast cards of chapter 2 lie in a row: MAR · APR · JUN 28 · JUL · NOV: WEIGH THE PAGES|R|HARD CUT (MR2): the "?" rhymes with the row's centre card|cards slide into a row|
3.02|E|The cards get thickness: some solid paper, some thin: SOME FIRMER THAN OTHERS|W|cards thicken or thin|thickness grows|
3.03|E|MAR and JUN 28 get a pin: DATE SET|W|pins drop|pins drop|
3.04|E|JUL turns into a dashed outline: ONLY WHERE THE PACE LEADS|W|solid -> dashed|dash|
3.05|E|APR and NOV get a cyan tag: THE BUILDERS' OWN FORECAST|W|tags slide out|tags slide|
3.06|E|Those two cards glow warm: HOPEFUL|W|tags -> glow|glow|
3.07|E|A sixth card slides in, dark, no glow: YOUR PAGE|W|the row makes room|card slides|
3.08|S|Night: you on the edge of a bed in the dark, phone in hand, its glow on the raincoat|N|CUT on the dark card: its rectangle rhymes with the phone|cam slow push · glow flickers|CUT
3.09|M|The phone's glow writes your math in the air as spoken: MACHINE CAN DO MY JOB -> END OF NEXT YEAR -> I LOSE IT · SAME YEAR|W|phone screen -> floating chain|words as spoken|
3.10|E|The chain's arrows glow: LOGICAL|W|arrows glow|glow|
3.11|E|A forecast line slides under the chain; the SAME YEAR link cracks: THE FORECASTS SAY OTHERWISE|W|the line -> the crack|crack|
3.12|E|A small row of forecast bars; the tallest lights: EVEN THE BOLDEST|W|the crack -> the tallest bar|bar lights|
3.13|E|Name card DANIEL KOKOTAJLO · AI FUTURES PROJECT|N|the tallest bar -> the card's gold rule|card rises|
3.14|E|Probability bar 0-100 %, the fill stops just past 50 %: A.I. RESEARCH · FULLY BY MACHINES · 2027 · SLIGHTLY MORE LIKELY THAN NOT|W|the gold rule -> the bar|fill|
3.15|E|The disc draws a second disc out of lines: MACHINES BUILD THE MACHINES|N|the bar fill -> the new disc|disc assembles|
3.16|E|The light pad above them flips by itself, faster and faster: THE CALENDAR TURNS ITS OWN PAGES|R|the new disc's rings -> sheets|self-flip accelerates|
3.17|M|Back to your phone at night, the chain hanging in the air: ASK HIM|R|the flipping sheets -> the phone's glow|cam push|
3.18|E|Two cards and two slots 1ST · 2ND: WHICH COMES FIRST?|N|the phone -> two cards|cards slide|
3.19|E|Card A: SMARTER MACHINES (the disc above small figures) · card B: JOBS LOST (an empty desk)|W|cards turn face up|cards flip|
C2|C|ORIGINAL FOOTAGE Daniel Kokotajlo full frame (video; quote plate while no cut exists); lower third ORIGINAL FOOTAGE · DANIEL KOKOTAJLO · LEX FRIDMAN PODCAST · DEC 2026|N|portal: push into card A -> the clip|clip runs|
3.20|E|Card SMARTER MACHINES drops into slot 1ST: FIRST · SMARTER THAN US|W|pull: the clip shrinks into slot 1|slot snaps|
3.21|E|Card JOBS LOST drops into slot 2ND: ONLY THEN · JOBS|W|slot 2 opens|slot snaps|
3.22|E|The reverse order as a ghost, struck: NOT THE OTHER WAY AROUND|W|ghost copy|strike|
3.23|E|A tag YOUR JOB · SAFE? hangs from slot 2|N|slot 2 -> the tag|tag swings|
3.24|E|FOREVER struck: NOT FOREVER|W|tag -> word|strike|
3.25|E|A row of pages on his fast timeline: A.I. RESEARCH turns first … YOUR JOB much further back: NOT THE FIRST PAGE TO TURN|W|the tag -> the last page of the row|pages turn in order|
3.26|M|A human hand on the light pad slows its flipping; the flip counter drops: PEOPLE COULD SLOW IT DOWN|R|the page row -> the pad|flip slows|
3.27|E|Quote card WE HAVE A SHOT. · DANIEL KOKOTAJLO|W|the hand -> the quote's gold mark|words rise|
3.28|M|The channel's gold ring rises: SUPERINTELLIGENCE · GOOD NEWS FOR EVERYONE|N|the full stop of the quote -> the ring|ring draws|
3.29|M|The ring pulses: WILL YOU TAKE IT WITH US?|W|ring pulse|pulse|
3.30|M|A SUBSCRIBE button under the ring: click -> SUBSCRIBED|W|ring -> button|click|
3.31|M|Three small frames slide out of the button: a calendar page as sketch -> flat -> finished grain: HOW FILMS LIKE THIS ARE MADE|N|button -> first frame|frames slide|
3.32|M|A SOON tag on the last frame|W|tag drops|tag|
3.33|M|A comment card slides under the frames, a pin drops on it: WAITLIST · PINNED COMMENT|W|frames -> card|pin drops|
3.34|M|Your phone chain from 3.09 again; a gold coin stack slides under it: THE MONEY SEEMS TO BACK IT|R|the comment card -> the phone|coins slide|
3.35|E|The coin stack shoots up into a huge gold bar, counter rolls to ≈ $2 TRILLION INTO A.I. · 2027; source GOLDMAN SACHS|N|coins -> bar|counter roll · bar grows|
3.36|E|The bar stands heavy; a small feather HUNCH drifts down, struck: NOT A HUNCH|W|bar -> feather|feather falls · strike|
3.37|E|Beside the giant bar a tiny bar: EFFECT ON JOBS · 2027|N|the struck feather -> the tiny bar|tiny bar grows|
3.38|E|Bars for 2028 and 2029 grow taller: THE BIGGER CHANGES · THE TWO YEARS AFTER|W|bars grow|bars grow (stagger)|
3.39|S|Next December's holiday party: the same silhouettes around the same long table under warm lamps, nearly every seat the same, one new guest: NEARLY THE SAME GUEST LIST|N|the 2027 bar -> the list's ruled lines|list writes|
3.40|E|The giant money bar and the tiny jobs bar side by side, a "?" between: BOTH TRUE?|R|the list -> the two bars|? pulses|
3.41|E|CAN in huge Instrument Serif between quote marks: ONE SMALL WORD|N|the "?" -> the C|word rises|
3.42|E|Ten output tiles under CAN flip: five gold ticks, five blue-grey crosses: ≈ 50 % · RIGHT ABOUT HALF THE TIME|W|the word's baseline -> the tile row|tiles flip (stagger)|
3.43|E|The 50 % glows cyan: ASTONISHING · FOR A MACHINE|W|glow|glow|
3.44|E|A label FINISHED WORK over the tiles, struck|W|label -> strike|strike|
3.45|E|A stack of paychecks fans out, every second one with a scrambled amount: RIGHT HALF THE TIME?|N|the tiles -> paychecks|stack fans|
3.46|S|A meeting room, people seated, the big screen lights cyan: THE DEMO|N|a paycheck -> the screen rectangle|cam push · screen glows|
3.47|S|The room's small sound marks fade out: silence; the screen brighter|W|sound marks vanish|marks fade · screen breathes|
3.48|M|One figure stands; a bubble: WHEN IT'S WRONG · WHO GETS THE BLAME?|W|the screen glow -> the bubble|stand · bubble|
3.49|S|Small speech marks rise from every seat: THE ROOM GOT LOUD|W|bubble -> many marks|marks pop (stagger)|
3.50|E|The meeting room shrinks into one window of a big dark office block seen from the front (elevation, many dark windows): WHAT COMPANIES DO|N|the room -> one window of the block (pull back)|pull back|
3.51|E|At the far end of one floor a small window lights: PILOT · A FEW PEOPLE · CHECKED TWICE (double ticks)|W|a window lights|window lights · ticks|
3.52|E|WOW: the ten cyan light pages pile up on that small window's ledge outside, stacked like snow, waiting: WHERE A DECADE GOES TO WAIT|R|the lit window -> the pile on its ledge|pages queue|*
3.53|E|A wait bar runs from the ledge, its end open and dashed: HOW LONG? NO ONE CAN SAY|W|the pile -> the bar|bar draws, end dashes|
3.54|E|A marker on the bar: 2 YEARS?|W|marker slides|marker|
3.55|E|The marker slides back: 1?|W|marker slides|marker|
3.56|M|A sheet from the machine slides out with one wrong cell; a human hand catches it: SOMEONE CATCHES THE ERRORS|N|the bar -> the sheet|sheet slides · catch|
3.57|M|Inside the small pilot room: the chair, empty, a "?": WHO WILL THAT BE?|W|the hand -> the chair|? pulses|MR
4.01|M|You (yellow raincoat) sit down in that chair; the room warms: MAKE SURE IT'S YOU|R|HARD CUT (MR3): the empty chair rhymes|sit|
4.02|M|The office block from the front: your small figure walks along the floor into the lit pilot window: GET INTO THE PILOT|W|the room -> the block (pull back)|walk|
4.03|E|A RESULT report at the end of a long dashed waiting line, struck: DON'T WAIT FOR IT|N|the block's floor line -> the waiting line|line draws · strike|
4.04|M|At the pilot room's door you raise a hand: ASK TO BE IN IT|W|line -> the door|hand rises|
4.05|E|Another office block, every window dark, no lit pilot window: NO PILOT?|N|the door -> the block|block draws|
4.06|M|Your own desk lights, a small cyan disc on it: RUN YOUR OWN|W|the empty frame -> your desk|desk lights|
4.07|M|You slide a thick real work folder to the disc; a toy block is pushed aside, struck; the disc hands back a sheet: A REAL PIECE OF YOUR JOB · CHECK WHAT COMES BACK|W|desk -> folder|slide · sheet returns|
4.08|E|The returned sheet: gold highlights (SHINES) and one hollow, wobbling line (BLUFFS)|W|sheet enlarges|highlights · wobble|
4.09|E|The month strip returns, N lights: YOUR PAGE · NEXT NOVEMBER|R|the sheet -> the N tab|tab lights|
4.10|E|Your office block from the front: a long dark floor, a small room at its far end lights; behind it, office blocks with no people glow cyan: THE ROOM AT THE END OF THE HALL|N|the N tab -> the lit window|block draws · window lights|
4.11|M|Inside: three people, one screen; a job card WEEKS OF WORK|W|the window -> inside (portal)|push in|
4.12|E|Two bars: WEEKS (long) vs 2 DAYS (short cyan): BACK IN TWO DAYS|W|the job card -> the bars|bars draw|
4.13|M|On the room's screen the returned report: most sections get gold ticks: MOSTLY GOOD|W|bars -> report|ticks stagger|
4.14|M|On the screen one section sparkles: STARTLING|W|a section lights|sparkle|
4.15|E|A line of customers over four years dips every spring, the dips ring gold: CUSTOMERS WHO LEAVE EVERY SPRING · AND WHY|N|the sparkling section -> the line|line draws · rings|
4.16|M|WOW: the screen fans out ten cyan pages, the three people small in front: TEN YEARS · ON ONE SCREEN|R|the line -> the pages|pages fan out|*
4.17|M|The others reach for a SEND arrow|W|the pages -> the arrow|reach|
4.18|E|CAN = ≈ 50 % (small, from 3.42): YOU REMEMBER|R|the arrow -> the word|word rises|
4.19|M|On the screen table rows scroll under your finger; one number deep in the middle gets a gold ring: LOOKS FINE · ISN'T|N|the word -> the table|scroll · ring|
4.20|M|The number on the screen rolls to the right value: 1 MINUTE|W|number rolls|roll|
4.21|E|A ghost path: the report flies to a customer silhouette who finds the error, then rewinds: A CUSTOMER WOULD HAVE FOUND IT|W|the table -> the report|fly · rewind|
4.22|M|The night city in cross-section: small windows in many buildings light gold, one checker in each: NOT THE ONLY ONE CHECKING|W|your room -> many rooms|pull back · rooms light (stagger)|
4.23|E|A law document with a round seal: EU A.I. ACT · CHECKING BECOMES THE LAW IN EUROPE|N|a lit room -> the seal|document rises · seal|
4.24|E|Strip: D lights; 2 DEC|W|the seal -> the D tab|tab lights|
4.25|E|Three cards JOB APPLICATION · LOAN · EXAM, a disc sorting each, a small person watching over each: A PERSON WATCHING|W|the document -> three cards|cards deal · figures appear|
4.26|E|An arrow from the left edge into the Europe frame: AMERICAN COMPANIES INCLUDED (no flags)|W|frame -> arrow|arrow draws|
4.27|E|The disc sorts cards into two piles: THE MACHINE STILL SORTS|W|cards fly into piles|sort|
4.28|E|A hand stops one card in mid air: A PERSON CAN STEP IN|W|a card -> the hand|stop|
4.29|S|Three small people stand under three cards that hang turning slowly in the dark, their faces hidden: the decisions they wait on|N|the stopped card -> three hanging cards|cards turn slowly · cam drift|
4.30|E|The first card turns its face: a work badge: A JOB|N|card 1 turns|icon draws|
4.31|E|The second card turns: a house: A HOME|W|card 2 turns|turn|
4.32|E|The third card turns: a school building: A PLACE AT A SCHOOL|W|card 3 turns|turn|
4.33|M|Clark's silhouette and name card from H.02, the tag SLEEP: THE MAN WHO TOLD YOU TO SLEEP|R|the school roof -> the card's rule|card rises|
4.34|M|Clark's hand builds the disc; a human hand rests on its rim: BUILDS THE MACHINES · WANTS PEOPLE IN CONTROL|W|card -> the disc|disc builds|
4.35|M|A silhouette at a lectern in a dark lecture hall (no face), name card GARY MARCUS · PROFESSOR EMERITUS, NYU · THE LOUDEST SKEPTIC|N|the disc -> the card's rule|card rises|
4.36|E|A medicine bottle under a round inspection seal; the cyan disc slides under the same seal: A WATCHDOG FOR A.I. · LIKE FOR MEDICINES|W|card -> bottle|seal lands|
4.37|E|The bulb wire, Marcus at the WON'T end: THE MAN BETTING AGAINST|R|the seal -> a bulb|bulbs sway|
4.38|E|Two name pins on a long timeline: CLARK's pin at 2027, MARCUS's pin far to the right beyond the strip: DISAGREE ABOUT THE SPEED|W|the wire -> the timeline|pins drop|
4.39|E|Both pins drop a line to one small person standing under the timeline: AGREE · PEOPLE IN CHARGE|W|pin lines -> the person|lines drop|
4.40|E|A report sheet with an empty signature line: WHAT CHECKING MEANS|N|the person -> the line|sheet rises|
4.41|M|Your hand signs under the result in gold ink: PEOPLE · SIGNING THEIR NAME|W|the line -> the pen|signature writes|
4.42|E|The disc carries the 5-week stack of hour tiles (from 2.26): CAN CARRY 5 WEEKS OF WORK|R|the signature -> the stack's base|stack rises|
4.43|E|A weight BLAME drops, falls through the disc and lands on the signature line: CAN'T CARRY THE BLAME|W|the stack -> the weight|fall · land|
4.44|M|Behind the signed report the light pad keeps flipping: DOESN'T STOP FOR SIGNATURES|R|the report -> the pad|pad flips|
4.45|M|The pad's next sheet faces us, a pen hovering over it: WHAT DOES THE MOST PATIENT SKEPTIC WRITE?|W|sheet turns to us|pen hovers|MR
5.01|E|Marcus's name card slides away, struck: NOT MARCUS|R|HARD CUT (MR4): the pen rhymes with the strike line|card slides · strike|
5.02|E|Name card EGE ERDIL · RESEARCHER, GOOGLE DEEPMIND · A QUIETER ONE|N|the strike line -> the card's rule|card rises|
5.03|E|Timeline 2027 -> 2040, a marker at 2040: ALL OUR WORK · ONLY AROUND 2040|W|card rule -> timeline|line draws · marker|
5.04|M|Your age line under it: you (yellow raincoat) at 50 TODAY -> RETIREMENT around 2043; 2040 lands before it|W|the timeline -> your line|line draws|
5.05|E|A row of forecaster markers along the line, Erdil's at the far, slow end: THE CAUTIOUS ONE|W|markers slide in|markers|
5.06|E|The line zooms back to the end of 2027: END OF NEXT YEAR|W|zoom along the line|zoom|
5.07|M|A game screen frame with an unknown city map; the disc's explorer line enters it: ANY NEW VIDEO GAME · ALL THE WAY THROUGH|N|the 2027 tick -> the screen frame|frame grows · line enters|
5.08|E|Text on the map's city (no logo): EVEN GTA VI|W|map -> label|label rises|
C1|C|ORIGINAL FOOTAGE Ege Erdil full frame (video with Dwarkesh's question); lower third ORIGINAL FOOTAGE · EGE ERDIL · DWARKESH PODCAST · NOV 2026 (QUESTION: DWARKESH PATEL)|N|portal: push into the game screen -> the clip|clip runs|
5.09|S|Christmas morning: a living room, a tree with warm lights, wrapped boxes|N|CUT on action: the clip ends, the room opens on the same frame position|cam drift · lights twinkle|CUT
5.10|S|A kid (small, indigo, no face) tears the wrapping off a game box|W|a box -> the kid|tear|
5.11|S|The kid with a controller, small "?" marks: AN HOUR OF FUMBLING|W|box -> controller|? marks|
5.12|S|The TV glow: the map makes sense, the window outside turns from day to dark: THE EVENING DISAPPEARS|W|controller -> TV glow|window darkens|
5.13|M|The TV map becomes the game map, the cyan explorer line on it: A WORLD IT HAS NEVER SEEN|R|TV frame -> map frame|line explores|
5.14|E|Pins pop on the map: TRAFFIC · SHOPS · STRANGERS · A STORY|W|the line -> the pins|pins pop (stagger)|
5.15|E|The line learns the streets, rule glyphs light, it reaches the end: a gold ring: FINISHES|W|pins -> the line's end|line runs · ring|
5.16|E|A manual booklet closes, struck: NO MANUAL|W|ring -> booklet|close · strike|
5.17|E|The game map morphs into a map of your world: home, office: YOUR WORLD, TOO|W|game streets -> your streets|morph|
5.18|E|A tax form with many fields; cyan fills them: THE TAX FORM YOU DREAD|N|your home -> the form|fields fill|
5.19|M|On an office monitor a clunky software window with many tiny buttons; the disc clicks through it: THE SOFTWARE YOUR OFFICE AVOIDS|W|form -> window|clicks|
5.20|S|You lean back in your chair, the form done, a gold tick: TO LOOK FORWARD TO|W|window -> tick|lean back|
5.21|E|A card 10 YEARS IN 1 · CLARK|R|the tick -> the card|card rises|
5.22|E|The card's 1 YEAR halves: 10 YEARS IN 6 MONTHS?|W|the year bar halves|halve|
C3|C|ORIGINAL FOOTAGE Ege Erdil full frame (video); lower third ORIGINAL FOOTAGE · EGE ERDIL · DWARKESH PODCAST · NOV 2026|R|portal: push into the half -> the clip|clip runs|
5.23|E|A probability bar 0-100 % with a band at 10-20 %: NOT A YES|W|pull: the clip shrinks into the band|band glows|
5.24|E|RULE OUT struck: WON'T RULE IT OUT|W|band -> word|strike|
5.25|E|Marcus's name card returns: GARY MARCUS WILL|R|strike -> card rule|card rises|
5.26|E|A bold caps block VERDICT lands under his name: BLUNT|W|card -> block|block lands|
5.27|E|Quote card WE WILL NOT GET AGI IN 2027 · GARY MARCUS|W|block -> quote|words rise|
5.28|E|A row of human skill icons across the board; the disc's light covers only some: NOT WHAT WE CAN · ACROSS THE BOARD|N|quote baseline -> the row|cover sweeps|
5.29|M|The bet table from H.13; the other side gets a name card MILES BRUNDAGE · POLICY RESEARCHER · FORMERLY OPENAI|R|the icon row -> the table edge|card rises|
5.30|M|Brundage's arrow rises to the bulb wire: BET THEY GET THERE · BY THE DEADLINE|W|card -> arrow|arrow draws|
5.31|E|The bulb wire, all ten tags visible: TEN TASKS|R|arrow -> wire|tags turn|
5.32|E|Bulb 1's tag: a controller: A NEW VIDEO GAME · WITHIN HOURS|W|tag zooms|tag flips|
5.33|E|Bulb 1 flickers cyan, a small ERDIL tag clips on: HIS PREDICTION FITS|W|bulb flickers|flicker|
5.34|E|Counter 1 OF 10 under the cautious one's tag|W|tag -> counter|counter|
5.35|E|The camera trucks to the far end: three bigger bulbs: THREE OF THE HARDEST|W|truck along the wire|truck|
5.36|E|Bulb 8's tag: the laurel wreath: THE NOBEL|R|bulb -> wreath|tag flips|
5.37|E|Bulbs 9 and 10, tags turned away: THE OTHER TWO?|W|tags hang|sway|
5.38|E|Bulb 9's tag: a folded newspaper: PULITZER|W|tag flips|flip|
5.39|E|Bulb 10's tag: a film reel: OSCAR|W|tag flips|flip|
5.40|S|You reading in a pool of lamp light, the book's pages glow: THE LAST BOOK|N|the reel's light -> the reading lamp|page turns · lamp breathes|
5.41|S|A cinema screen, rows of silhouettes in its light: THE LAST FILM|N|the book's glow -> the screen|screen flickers|
5.42|E|A gold bar line at the height of the book and the screen: THAT'S THE BAR|W|screen edge -> the bar line|line draws|
5.43|E|WOW: the bulbs light one by one, eight cyan, counter 8 / 10 · BY NEW YEAR'S EVE|R|the bar line -> the wire|bulbs light (stagger)|*
5.44|E|Two bulbs stay dark: MISS ONLY TWO|W|two bulbs dim|dim|
5.45|E|The three hardest pulse: AT LEAST ONE OF THESE|W|pulse|pulse|
5.46|E|The stakes: MARCUS · $2,000 TO CHARITY · IF THEY MAKE IT|R|wire -> stake bars|bar grows|
5.47|E|BRUNDAGE · $20,000 · IF THEY FALL SHORT, ten times taller|W|bar grows|bar grows|
5.48|E|The $20,000 bar beside the three hardest bulbs: STILL BET THAT MUCH|W|the bar slides beside the bulbs|slide|
5.49|E|Marcus's card centred, two equal frames: A FAIR HEARING|R|bar -> frame|frames draw|
5.50|E|A stack of faded cards, each reads "NEXT YEAR", falling like old leaves: HEARD BEFORE|N|frame -> cards|cards fall|
5.51|S|PUNCH LINE ANCHOR: your wall calendar 2027, the pages riffle: all still blank: NOT ONE PAGE HAS COME TRUE YET|R|a falling card -> a calendar page|riffle · lamp breathes|A
5.52|E|A coin flips and lands; the Pulitzer bulb stays dark: NO PULITZER ON A COIN TOSS|N|a page -> the coin|flip · land|
5.53|E|A forecast card with no date floats, untouchable: WITHOUT A DATE · CAN'T LOSE|N|coin -> card|float|
5.54|E|A pin 31 DEC 2027 stabs into the card: THIS ONE CAN|W|card -> pin|pin stabs|
5.55|E|Eight bulbs light; the light pad flips its ten pages: NO SALES PITCH|R|pin -> wire|bulbs light · pad flips|
5.56|E|The bulbs stay dark; the pad's flipping slows: SLOWER THAN ITS BUILDERS SAY|W|light drains|flip slows|
5.57|S|PUNCH LINE ANCHOR: your calendar flips to its last page, DECEMBER: YOUR FINAL GUESS|R|the slowing pad -> your paper calendar|page flips|A
5.58|M|A pencil writes your guess on the last page (pencil sound): two boxes 8+ and FEWER, one gets your mark|W|page -> pencil|pencil writes|A
5.59|E|The bulb wire alone: ONLY SCORES THE MACHINES|R|the pencil mark -> a bulb|bulbs sway|
5.60|S|The kitchen table from H.10, now real: hands, plates, the lamp above: YOUR KITCHEN TABLE|R|the bulbs' warm glow -> the lamp|cam drift · lamp breathes|
S.01|M|Callback H.11: your window at night, the disc with its ten light pages on the horizon, the cyan stream flowing toward you: HOW MUCH REACHES YOU?|R|the lamp -> the stream|stream flows|
S.02|E|Your paycheck card, a thin cyan sliver on it: VERY LITTLE|R|stream -> paycheck|sliver|
S.03|E|NOT YET (small caps under the sliver)|W|sliver pulses|word rises|
S.04|M|You reach into the stream and take pages as far as you reach; a gold fill rises: WHAT YOU KNOW · AS MUCH AS YOU CHOOSE|W|the paycheck -> your hands|reach · fill|
S.05|M|The checking room from 4.10: you at the screen, ten pages up close: YOU SEE THEM UP CLOSE|R|your hands -> the screen|push in|
S.06|S|Outside the room: a crowd of small silhouettes in front of a news ticker, waiting|N|the screen -> the ticker|ticker scrolls|
S.07|S|CLOSING ANCHOR: the light pad turns ten pages: THE MACHINES · 10 YEARS|R|ticker -> pad|10 flips|A
S.08|S|Your paper calendar beside it turns one page: THE WORLD · 1|W|pad -> paper|1 turn|A
S.09|S|WOW: the gap between the 10-page stack and the 1-page stack fills with gold, you step into it: YOUR HEAD START|W|the two stacks -> the gold gap|gap fills · you step in|A *
S.10|S|The night of H.01: your window, snow, the lamp|R|the gold gap -> your window|cam drift|
S.11|M|A sign shape WARNING hangs in the dark sky|W|window light -> the sign|sign swings|
S.12|S|The sign turns slowly to its warm side|W|sign turns|turn|
S.13|S|The cyan disc on the horizon, its pages flicking, awake|R|sign -> disc|disc pulses|
S.14|M|The cyan pages flow toward your window through three gates: PILOT · REGULATOR · MEETING; each gate slows them|R|disc -> pages|pages flow|
S.15|M|The MEETING gate glows gold: BE GRATEFUL FOR THOSE MEETINGS|W|gate glows|glow|
S.16|S|Your window's lamp goes out calmly: THE REASON YOU CAN SLEEP|W|the gold gate -> your window|lamp dims|
S.17|M|A meeting table with one empty chair, a gold tag YOU on it: SAVING YOU A SEAT|N|window -> table|tag drops|
S.18|M|New Year's Eve 2027: a room full of silhouettes at a big window, the bulb wire above, numbers count 10 -> 2 in serif: THE BET RUNS OUT|N|the chair -> the room|count|
S.19|S|At "one" the 1 turns into your calendar 2027, every page written: YOUR ONE YEAR|R|the 1 -> the calendar|pages riffle|A
S.20|M|Both calendars side by side, the channel's gold ring between them: KEEPS AN EYE ON BOTH CALENDARS|R|the calendar -> two calendars|ring draws|
S.21|M|The ring pulses: WILL YOU WATCH THEM WITH US?|W|pulse|pulse|
S.22|M|SUBSCRIBE click -> SUBSCRIBED|W|ring -> button|click|
S.23|M|Three small frames: a calendar page as sketch -> flat -> finished: HOW FILMS LIKE THIS ARE MADE|R|button -> frames|frames slide|
S.24|M|A SOON tag on the last frame|W|tag|tag|
S.25|M|The comment card with the pin: WAITLIST · PINNED COMMENT|W|frames -> card|pin drops|
END|S|END PICTURE 15 s: your window at the first light of 1 January (warm dawn), the 2027 calendar on the wall with its last page written, snow, the cyan disc small and calm far away; left and right thirds free for the end screen cards; no text|R|the comment card -> the calendar on the wall (pull back)|cam floats · snow · dawn grows|A
"""
TYPE_N = {'E': 'EXPL', 'M': 'MIX', 'S': 'SZENE', 'C': 'CLIP'}
MOT_N = {'N': 'neu', 'W': 'Wandel', 'R': 'Rückkehr'}
rows = []
for l in R.strip().splitlines():
    p = l.split('|') + ['', '']
    assert p[1] in TYPE_N and p[3] in MOT_N, l[:60]
    rows.append({'id': p[0], 'type': p[1], 'shows': p[2], 'motif': p[3], 'trans': p[4], 'moves': p[5], 'flag': p[6].strip()})
assert len({r['id'] for r in rows}) == len(rows), 'duplicate row id'
os.makedirs(CODE + '/data', exist_ok=True)
json.dump([{'id': r['id'], 'type': r['type'], 'flag': r['flag'], 'pkg': PKG(r['id']), 'file': scene_file(r['id']), 'shows': r['shows']} for r in rows],
          open(CODE + '/data/rows.json', 'w'), indent=0, ensure_ascii=False)
if not TF:
    print('no timing file yet: rows.json written only'); sys.exit(0)
T = json.load(open(TF)); times = {l['id']: l['start'] for l in T['lines']}; text = {l['id']: l.get('text', '') for l in T['lines']}
for s in T.get('slots') or []:
    times.setdefault(s['id'], s['start']); text[s['id']] = '[CLIP] ' + (s.get('wording') or '')
if 'END' not in times: times['END'] = T['end_screen']['start'] if T.get('end_screen') else T['duration'] - 15
text['END'] = text.get('END') or '(end screen, music fades)'
miss = [r['id'] for r in rows if r['id'] not in times]; extra = [k for k in times if k not in {r['id'] for r in rows}]
if miss or extra: raise SystemExit(f'rows not in the timing file: {miss} · timing rows without a shot row: {extra}')
live = sorted(rows, key=lambda r: times[r['id']])
Wt = {'E': 1, 'M': .5, 'S': 0, 'C': 0}; tot = acc = 0; per = {}; pk = {1: [0, 0, 1e9, 0], 2: [0, 0, 1e9, 0], 3: [0, 0, 1e9, 0]}
mr = {m['line']: m.get('studio_time') for m in T.get('midrolls') or []}
body = []; cuts = []
for i, r in enumerate(live):
    a = times[r['id']]; b = times[live[i + 1]['id']] if i + 1 < len(live) else T['duration']
    if i == 0: a = 0.0
    d = b - a; tot += d; acc += Wt[r['type']] * d; per[r['type']] = per.get(r['type'], 0) + d
    P = pk[PKG(r['id'])]; P[0] += 1; P[1] += d; P[2] = min(P[2], a); P[3] = max(P[3], b)
    if 'CUT' in r['flag'].split(): cuts.append(a)
    sent = text.get(r['id'], '').replace('|', '/')
    body.append(f"| {r['id']} | {int(a // 60)}:{a % 60:04.1f} | {d:.1f} | {sent} | {r['shows']} | {TYPE_N[r['type']]} | {MOT_N[r['motif']]} | {r['trans']} | {r['moves']} | {r['flag']} | {PKG(r['id'])} |")
share = 100 * acc / tot; mins = T['duration'] / 60
nmr = len(T.get('midrolls') or [])
lines = ["# Film 111 · Shotliste (eine Zeile = ein Satz = ein Bild) · erzeugt von tools/shots111.py", '',
         f'Timing: `{os.path.relpath(TF, CODE) if TF.startswith(CODE) else TF}` (Platzhalter-Fassung: Clip-Slots mit geschätzter Länge; echte Clips verschieben alle späteren Zeiten, die Bild-Anker sind Zeilen-IDs) · Zeiten = Satzanfang laut timing.json (lines); eine Zeile läuft bis zum nächsten Satz.', '',
         f'**Erklärgrafik-Anteil (EXPL 1 · MIX 0,5 · SZENE/CLIP 0, je Sekunde, §13.2): {share:.1f} %** (Ziel 60–70 %) · {len(live)} Zeilen · Film {T["duration"]:.1f} s · '
         + ' · '.join(f'{TYPE_N[k]} {v:.0f} s' for k, v in sorted(per.items())), '',
         f'**Harte Schnitte:** {nmr} Mid-Roll-Schnitte (MR) + {len(cuts)} gestaltete Schnitte (CUT) = {(len(cuts)) / mins:.2f}/min außerhalb der Mid-Rolls (Grenze ~1/min). Alle anderen Grenzen: Träger-Verwandlung (Spalte Übergang).', '',
         '**Pakete:** ' + ' · '.join(f'P{k} {int(v[2] // 60)}:{v[2] % 60:04.1f}–{int(v[3] // 60)}:{v[3] % 60:04.1f} ({v[1]:.0f} s, {v[0]} Zeilen)' for k, v in pk.items()) + ' (Details: docs/BAUPAKETE.md)', '',
         'Typen: EXPL = Erklärgrafik · MIX = Grafik auf einem Szenen-Objekt (zählt halb) · SZENE = Ort, menschlicher Moment, Kalender-Anker als Ort · CLIP = Originalton (Video bzw. Clark-Audiokarte).',
         'Motiv: neu = neues Motiv · Wandel = das Motiv davor verwandelt sich in NEUE Information (eigenes Bild, kein Zoom) · Rückkehr = früheres Motiv mit neuer Information (Anker, Rückgriff).',
         'Flags: A = Kalender-Anker (Hook H.07–H.10/H.26 · Wende 1.05/1.15 · Pointe 5.51/5.57–5.58 · Schluss S.07–S.09/S.19/END) · * = Wow des Akts · MR = Mid-Roll: harter Bildschnitt direkt nach der Frage · CUT = gestalteter harter Schnitt in diese Zeile.', '',
         '| id | Zeit | s | Satz (timing.json) | zeigt wörtlich (CAPS = Text im Bild) | Typ | Motiv neu? | Übergang (Element aus A → Form in B) | Bewegungen | Flag | P |',
         '|---|---|---|---|---|---|---|---|---|---|---|'] + body
open(CODE + '/docs/shots.md', 'w').write('\n'.join(lines) + '\n')
print(f'{TF}: share {share:.1f} %, {len(live)} rows, duration {T["duration"]:.1f}', {TYPE_N[k]: round(v) for k, v in per.items()},
      f'cuts {len(cuts)} ({len(cuts) / mins:.2f}/min) + {nmr} MR', {f'P{k}': (v[0], round(v[1]), round(v[2], 1), round(v[3], 1)) for k, v in pk.items()})
