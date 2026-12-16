#!/usr/bin/env python3
"""Film 102 'The Earth in 2050 If We Get AI Right' · shot list, REGELN §13 (one picture per sentence, explainer share 60-70 %).
One row per sentence (the clip slots and the end screen are rows too). Writes docs/shots.md (numbers on the current timing file) and
data/rows.json (read by film.mjs). Re-run after every timing change or row edit:  python3 tools/shots102.py [timing.json]
Timing (first that exists): argv · $TIMING · code/audio/timing.json (the audio agent, real VO) · data/provisional_timing.json.
Types: E = EXPL (explainer graphic: chart, map, diagram, number, card) · M = MIX (graphic on a scene object) · W = WELT (the leitbild:
the huge glowing Earth, you on the hill, thumbnail A; weight 0) · S = SZENE (place, human moment; weight 0) · C = CLIP.
Weights (§13.2): E 1 · M .5 · W 0 · S 0 · C 0. Target 60-70 %.
Row format: id | phrase (first words of the sentence; searched sequentially after the previous row) | type | shows literally | flag
Flags: A = leitbild anchor · * = wow of the act · MR = mid-roll: HARD picture cut right after this row · opt = row may be missing.
Clip rows C3 / C2 have no phrase: they sit on the slot of the timing file (today ERSATZ = quote card plate, later the footage)."""
import json, os, sys, re
HERE = os.path.dirname(os.path.abspath(__file__)); CODE = os.path.dirname(HERE)
def ok(f):
    try: return any('twenty' in w['w'].lower() for w in json.load(open(f))['words'])
    except Exception: return False
CANDS = sys.argv[1:2] + [os.environ.get('TIMING', ''), CODE + '/audio/timing.json', CODE + '/data/provisional_timing.json']
TF = next((f for f in CANDS if f and os.path.exists(f) and ok(f)), None)
R = r"""
H.01|This is the Earth|W|THE LEITBILD (thumbnail A): night indigo, a huge glowing Earth (the Americas, gold rim on the lit limb) rises behind a dark hill; tiny on the hilltop: you in the yellow raincoat, looking up. The year 2050 sets in serif beside the Earth|A *
H.02|If we get A.I|W|a thin cyan ring (the machine) draws itself round the Earth like an orbit and keeps turning|A
H.03|You step outside|S|push down into THE VALLEY 2050 at dawn: your porch door opens, you step out (small, from behind)|
H.04|Clean air|S|the grey haze over the valley lifts; far ridges sharpen, wind turbines turn on them|
H.05|A full river|S|the river below fills with light, bank to bank|
H.06|And that long, quiet building|M|the camera follows the highway to a long low building: roof of solar panels, cyan light slits; a pinned label A.I. DATA CENTER|
H.07|It never took a drop|M|inside the roof a closed cyan cooling loop circles; the river flows past untouched: CLOSED LOOP · NO RIVER WATER|
H.08|In winter, its waste heat|M|snow falls; an amber heat line runs from the building under the road to the houses, your window glows: WASTE HEAT → HOMES|
H.09|Today, people fight|S|the same frame, a light line sweeps across: TODAY. The building turns cold steel, a gas stack smokes, a fence; a crowd with crossed-out building signs stands in front|
H.10|Some are sure A.I|M|THE TWO CAMPS: the Earth between two small crowds; the left half of the Earth greens and glows: HEALS IT|
H.11|Others are just as sure|M|the right half: a cyan bite eats into the Earth, it greys: EATING IT|
H.12|So who is right|M|both camps face each other across the Earth; the terminator line between the halves wavers like a question|
H.13|In America, a new A.I|E|US map; two bars OPPOSE A DATA CENTER NEARBY 71 % · OPPOSE A NUCLEAR PLANT 53 %; source GALLUP · MAY 2026|
H.14|And yet each camp holds|M|each camp lifts one face-down card|
H.15|Both come from the same year|E|the year 2025 stamps between the two cards|
H.16|Renewables made more|E|left card turns: line chart of world electricity, RENEWABLES 33.8 % crosses COAL 33.0 %: FIRST TIME IN 100 YEARS; source EMBER · APR 2026|
H.17|And data centers drew more|E|right card turns: bars of data-centre electricity 415 TWh (2024) → 485 TWh (2025): RECORD; source IEA|
H.18|Both are true|M|both cards get a gold tick: TRUE · TRUE|
H.19|So something else decides|W|pull back to the hill: two possible Earths hang in the sky, a living green one and a hazy grey one; you between them|A
1.01|Picture an old balance scale|M|THE CLOCK OF THE FILM: an old brass apothecary scale rises out of the dark, huge; you small at its foot|A
1.02|One pan holds everything|M|the left pan sinks into view: TAKES (steel)|
1.03|The other, everything it gives back|M|the right pan: GIVES BACK (gold)|
1.04|Start in Louisiana|E|US map, Louisiana lights up: LOUISIANA|
1.05|For a single data center there|E|one data-centre block on Louisiana; ten gas plants pop up round it, counted 1 → 10: 10 NEW GAS PLANTS · FOR ONE DATA CENTER; source FORTUNE · MAR 2026|
1.06|Each is built to burn|E|a year strip 2026 → 2056 burns along beside them: BUILT TO RUN ~30 YEARS|
1.07|The campaigner Erin Brockovich|M|small towns round the plants send letters that fly to a name card ERIN BROCKOVICH · ENVIRONMENTAL CAMPAIGNER|
1.08|She isn't against data centers|E|the data-centre block gets a gold tick: NOT AGAINST DATA CENTERS|
1.09|She's against secret deals|E|a contract slides behind a closed door, a stamp SIGNED lands; the neighbours' question marks arrive too late: SIGNED BEFORE ANYONE ASKED|
C3||C|CLIP C3 Brockovich: with footage full frame + lower third; today (ERSATZ) the quote card plate: name card + her verbatim words line by line|
1.10|Now multiply that town|E|the Louisiana dot multiplies over a world map: hundreds of data-centre dots|
1.11|By twenty thirty, data centers|E|a bar DATA CENTRES 2030 ≈ 950 TWh grows to the size of a block shaped like JAPAN: AS MUCH AS ALL OF JAPAN TODAY; source IEA|
1.12|Most of their power still comes|E|a stacked bar of data-centre power: COAL 30 % · GAS 26 % · RENEWABLES 27 % · NUCLEAR 15 %; source IEA (2024)|
1.13|And about a third of A.I.'s computing|E|world map of compute dots; dry regions shaded amber-ash; 34 % of the dots sit in them: 34 % IN HIGH WATER STRESS; source IEA · SEP 2026|
1.14|Put that on the scale|M|the three weights (gas plants, the Japan block, the dry drop) fly into the TAKES pan|
1.15|It drops|M|the TAKES pan drops hard: the one heavy hit (squash, dust, shake)|*
1.16|The industry's answer is efficiency|E|a chip with a gold efficiency gauge: EFFICIENCY · REAL|
1.17|Google says a question to its A.I|E|the energy of one question as a bar that shrinks to a 33rd in a year: ÷33 PER PROMPT · 12 MONTHS; source GOOGLE|
1.18|Yet in one year, Google's total|E|Google's total electricity bar grows: +37 % IN 2025|
1.19|The build-out, the company's own report admits|E|two lines: BUILD-OUT climbs steeper than GRID GETS CLEAN; the report's words "accelerating faster than the grid is decarbonizing"; source GOOGLE ENVIRONMENTAL REPORT 2026|
1.20|So efficiency alone won't lift|M|the small gold efficiency weight drops into GIVES BACK: the pan barely moves|
1.21|Is that the verdict|M|a stamp VERDICT? hovers over the tipped scale and does not land|
2.01|Not yet|M|the stamp is pulled away|
2.02|All of Japan is only|E|a bar of the world's electricity, 100 %: the Japan slice ≈ 3 %|
2.03|And the other pan isn't empty|M|the camera swings to the GIVES BACK pan: gold light inside it|
2.04|In India, tens of millions|E|India map; text messages fly out to farmer dots: 38 MILLION FARMERS · A.I. MONSOON FORECAST BY SMS; source UCHICAGO 2025|
2.05|For a farmer, that can decide|M|a field under the monsoon sky: the message glows on a phone, the seed goes in as the first rain falls: THE YEAR|
2.06|And A.I. money now pays|E|gold coins flow from a data centre to clean plants; a 24-hour strip fills: CLEAN POWER AROUND THE CLOCK|
2.07|A new geothermal plant has begun|E|cross-section: a well drills into hot rock, steam turns a turbine: FIRST POWER SEPT 2026 · GOOGLE: 396 MW FROM 2028|
2.08|The energy analyst Michael Liebreich|E|name card MICHAEL LIEBREICH · ENERGY ANALYST, FOUNDER BLOOMBERGNEF; an industry skyline whose windows light up|
2.09|This year, he wrote|E|quote card Z1: "This year will go down in history as the year the energy sector woke up to AI." · MICHAEL LIEBREICH · BLOOMBERGNEF · DEC 2024|
2.10|But awake is not a direction|M|the skyline awake; a gold needle above it spins and does not settle: NO DIRECTION|
2.11|On the broad savings A.I|E|a dashed bar A.I. SAVINGS (potential) and a sliver POLICIES: "STILL LACKING"; source IEA · APR 2026|
2.12|So the scale swings back|M|the SMS phone, the geothermal well and the lit skyline fly into GIVES BACK: the beam swings back|
2.13|But not level|M|it stops short of level: the gap marked|
2.14|Today, the first pan is still heavier|M|label TODAY on the beam; TAKES still lower|
2.15|If both weights are real|M|both pans glow; the beam trembles; at its tip the year 2050|MR
3.01|The answer comes from a rainforest|S|HARD CUT (shape rhyme: the beam's diagonal becomes the Amazon river's diagonal): the forest from above at dawn, river, mist|
3.02|The latest count from Brazil's space|E|a satellite passes; yearly forest loss bars 2021 13,038 km² … 2025 5,731 … 2026 3,335 km²: LOWEST SINCE RECORDS BEGAN (1988); source INPE · 2026 ESTIMATE|
3.03|About a quarter of what it was|E|the 2021 bar and the 2026 bar side by side: ≈ ONE QUARTER|
3.04|What changed|M|the forest map 2021 beside 2026, a gap between them|
3.05|Not the technology|M|the satellite: SAME SATELLITES|
3.06|The same satellites had watched|M|years run 2004 … 2019: the satellite's scan lights clearings that keep spreading|
3.07|Seeing it saved nothing|M|the clearings keep growing under the scan: SEEN · STILL LOST|
3.08|A decision did|E|a gold decree with a seal lands on the map: the clearings stop, then green over: DECISION|
3.09|That's what both camps miss|M|back to the scale: the two camps tiny at the two pans|
3.10|They argue about which side|M|the cyan machine disc is pulled from pan to pan|
3.11|A machine isn't on a side|M|the disc lifts off the pans and rises to the pivot|
3.12|It speeds up whatever|E|THE TURN: the pans fall away, the beam becomes a gold needle (DIRECTION), the disc becomes a spinning cyan ring (SPEED)|*
3.13|Point A.I. at more gas|E|the needle swings to a hazy grey Earth with gas stacks; the ring spins and the haze spreads faster: SOONER|
3.14|Point it at a living planet|E|the needle swings to the green Earth; the ring spins, the Earth greens faster: SOONER, TOO|
3.15|A.I. won't decide what happens|W|KERNSATZ: the leitbild, the huge Earth; the cyan ring round it; you on the hill|A *
3.16|It will decide how fast|W|the ring speeds up: HOW FAST|A
3.17|This channel exists for one reason|M|subscribe 1: the Earth's gold rim draws into a ring; THE GOOD TAKEOFF|
3.18|Want that too|M|beat: the ring pulses toward you|
3.19|Then subscribe|M|the ring clicks: SUBSCRIBE|
4.01|So the direction has to be set first|E|the gold needle is set first, only then the cyan ring starts: 1 DIRECTION · 2 SPEED|
4.02|Not with a blanket freeze|E|an ice block freezes a data centre on a map; the building pops up across the border: FREEZE → BUILT ELSEWHERE; source IEA|
4.03|With one rule any city|E|one rule sheet with a gold seal; three stamps: CITY · STATE · COUNTRY|
4.04|A new data center gets its grid connection|E|THE RULE: a grid gate opens only when the building brings its own clean-power block; a 24-hour strip fills hour by hour: NEW CLEAN POWER · FOR THE HOURS IT RUNS|
4.05|Where water is scarce|E|a dry map patch; an evaporation cooling tower is struck through, the closed loop stays: NO EVAPORATIVE COOLING|
4.06|And its waste heat warms the town|M|an amber heat line runs to the houses: WASTE HEAT → TOWN|
4.07|That's the building from twenty fifty|M|the three rule parts snap onto the building of the valley 2050: THE BUILDING FROM 2050|A
4.08|In return, whoever brings clean power|E|THE LINE: data-centre blocks queue at the grid gate; one with its clean-power block moves to the front|
4.09|Ireland already requires|E|Ireland map; a gauge to 80 %: AT LEAST 80 % NEW IRISH RENEWABLES; source CRU · DEC 2025|
4.10|No country demands the hourly match|E|the 24-hour strip with only some hours matched; a world map without a single lit country: HOURLY MATCH · NO COUNTRY YET|
4.11|And for everything else that burns|E|stacks, exhausts and furnaces under one lid: A CAP ON CARBON|
4.12|Europe's has roughly halved|E|line of EU ETS emissions from 2005 to today, ≈ −50 %; source EU|
4.13|A limit says how much, not how|E|the cap line (HOW MUCH) above two different tokens below it (HOW)|
4.14|Here, honest people disagree|E|the two tokens turn into two chapter cards|
4.15|The fast, cheap way is sun|E|CHAPTER CARD WAY 1 OF 2 (sun sign, gold): sun, wind, batteries; a data-centre load curve dips at the evening peak: EASE OFF AT PEAK|
4.16|But it needs power lines and land|M|a power line strides across land past a small house: LINES + LAND · NEAR YOU|
4.17|Others want power that doesn't|E|CHAPTER CARD WAY 2 OF 2 (steady sign, violet): a nuclear plant and a geothermal well|
4.18|Steady, but costly and late|E|a flat steady output line; cost bar high; a date arrow far right: STEADY · COSTLY · LATE|
4.19|So if the rule is this clear|E|the rule sheet in full light, its signature line empty|MR
5.01|Because right now, limits are being loosened|E|HARD CUT (shape rhyme: the sheet's top edge becomes the cap's lid line): the lid's screws turn loose: LIMITS LOOSENED|
5.02|Even the European Commission|E|the EU cap line falls to zero; the zero point slides later on the year axis: ZERO LATER THAN PLANNED; source EUROPEAN COMMISSION · JUL 2026|
5.03|Nobody in those rooms|S|a meeting room from above: tiny people round a long table, no villain|
5.04|Every limit costs speed|E|a speed gauge: a limit notch holds the needle back; beside it the CHINA bar grows: THE RACE|
5.05|Alex Epstein, the author|E|name card ALEX EPSTEIN · AUTHOR, FOSSIL FUTURE|
5.06|Energy is existential|E|quote card Z2: "… energy is existential for AI." · ALEX EPSTEIN · SUBSTACK · JUL 2026|
5.07|The right policies, he argues|E|quote card: "There are AI policies that can actually allow data centers to make electricity cheaper, not more expensive."|
5.08|Some in tech go further|E|a bet mat with two fields A.I. and LIMITS: the cyan chip slides onto A.I.: GOALS LOST ANYWAY?|
5.09|Cheaper and faster may both|E|two dials both tick: CHEAPER · FASTER|
5.10|Neither one is a direction|E|the gold needle above them, unpointed: NOT A DIRECTION|
5.11|And a limit works whether|E|two small outcomes, BET PAYS OFF · BET FAILS: the cap line holds in both|
5.12|Take an economist known|E|name card RICHARD TOL · ECONOMIST|
5.13|A recent study he co-wrote|E|the paper: TOL · YE · WANG · ARXIV AUG 2026 · NOT PEER-REVIEWED; marked: "AI development is net polluting"|
5.14|It calls climate policy|E|the next marked line "complementary to AI development"; two pieces A.I. + CLIMATE POLICY click together|
5.15|A partner, not a brake|E|the joined pieces: PARTNER; a brake icon slides away|
5.16|Yes, the rule costs|E|a coin stack grows beside the data-centre block: COSTS MORE|
5.17|Data centers get more expensive|E|the stack splits into many small shares that fly to many users: EVERY A.I. USER PAYS A SHARE|
5.18|But we already pay for the other|E|a big coin stream pours into a fuel nozzle: $725 BN A YEAR · FOSSIL FUEL SUBSIDIES; source IMF (2024)|
5.19|Of every dollar, eight cents|E|one dollar of 100 cents: 8 lit go to the poorest fifth, 92 to the rest: 8¢ OF EVERY $|
5.20|And some people aren't waiting|S|a field path at dawn: a man carries a solar panel toward his well|
6.01|Punjab, Pakistan|M|from the dawn path down onto the map: Pakistan, Punjab lit, the pin MURIDKE drops onto the fields|
6.02|Karamat Ali grows rice|S|rice paddies, a well with a pump house; name card KARAMAT ALI · RICE FARMER|
6.03|To power the pump at his well|M|twelve cows and buffaloes walk off; solar panels slide in by the pump: 12 ANIMALS → SOLAR PANELS|
6.04|Around four hundred thousand|E|Pakistan fills with small solar dots: ≈ 400,000 PUMPS ON SOLAR; source REUTERS 2025|
6.05|That is abundance, built from below|M|the dots rise from the ground as columns of light: BUILT FROM BELOW|
6.06|But sunlight sends no bill|E|the pump meter spins free under the sun, the strokes quicken: NO BILL → MORE PUMPING|
6.07|Under Punjab, the groundwater|E|cross-section under the fields: the water table sinks; the critical area grows: +25 % (2020–24)|
6.08|Researchers there now steer|E|recharge wells: water arrows run back down, the table lifts a little: RECHARGE|
6.09|Abundant energy is not abundant|E|two bars: ENERGY full · NATURE low|
6.10|The living world needs limits|E|a lid of light settles over the water layer: LIMITS FOR NATURE|
6.11|And after all we've taken|M|the Earth with the taken parts in ash; a gold ring round the living land|MR
7.01|Ask the green sea turtle|S|HARD CUT (shape rhyme: the ring becomes the turtle's round shell): a night beach, a green sea turtle crawls up the sand|
7.02|It was listed as endangered|E|a status scale EX · EW · CR · EN · VU · NT · LC, the marker on EN: ENDANGERED|
7.03|Today it's listed as|E|the marker slides to LC: LEAST CONCERN; source IUCN · OCT 2025|
7.04|No machine did that|M|the cyan machine disc dims and drifts out|
7.05|People guarded the nesting beaches|S|people with lanterns guard the nests along the beach|
7.06|Fishing crews changed their nets|M|a net with an escape hatch: the turtle slips out: NEW NETS|
7.07|That quiet building takes|M|the building of 2050 stands on a strip of decision sheets with dates|
7.08|Twenty twenty-seven, the next|E|THE DATES: the year rolls to 2027 on a year strip|
7.09|Europe starts grading|E|an energy label A–G slides in beside a data-centre block: EU RATING FROM 2027|
7.10|And in the good version|E|city pins light with the rule sheet: NO CLEAN POWER → NO CONNECTION|
7.11|Twenty thirty|M|the valley: the year rolls to 2030 on the strip, the building of 2050 stands half-built|
7.12|Every new data center brings|M|in the valley each new data-centre block arrives with its own solar and wind block|
7.13|Twenty thirty-five|M|the valley: 2035, more turbines on the ridge|
7.14|The world's emissions have nearly|E|an emissions bar against 2025 falls: −45 %; source UNEP PATHWAY|
7.15|Twenty forty|M|the valley: 2040, the river fuller|
7.16|More than two thirds are gone|E|the bar falls further: −69 %|
7.17|We're not on track|E|the pathway line and the current-policy line part ways|
7.18|Today's policies lead toward|E|a thermometer rises to ≈ 2.8 °C: CURRENT POLICIES; source UNEP · OCT 2026|
7.19|Getting on track asks|M|you in the yellow coat step forward onto the year strip: YOU|
7.20|Say yes to the power line|M|a power line and a wind turbine rise behind your house; a gold tick: YES|
7.21|When a data center comes to your town|M|a town meeting hall; you stand, a card lifts: 2 QUESTIONS · 1 POWER, HOUR BY HOUR?|
7.22|And how does it cool|M|card 2: COOLING? with a water drop|
7.23|That protects your bill|M|three icons light: BILL · AIR · RIVER|
7.24|It doesn't ask for guilt|M|on the hall's screen the word GUILT rises and is struck through|
7.25|Your own chatbot question|E|the bubble shrinks to a dot: NOT THE PROBLEM; name card HANNAH RITCHIE · DATA SCIENTIST, OUR WORLD IN DATA|
C2||C|CLIP C2 Ritchie: with footage full frame + lower third; today (ERSATZ) the quote card plate: name card + her verbatim words|
7.26|Put the pressure where the permits|M|the hall again: the audience's gold arrows press on the PERMIT on the council table, it is signed and sealed; PERMITS on the dimmed screen|
S.01|Twenty fifty. You step|W|RETURN: out of the gold seal the Earth 2050 fills the frame, 2050 in serif|A
S.02|You step outside again|S|iris from the dawn point into the valley 2050: the porch door opens, you step out again|
S.03|Clean air|S|the camera looks up: clear dawn sky, a flock of birds, the turbines turn|
S.04|A full river|S|down to the full river: a gold glint runs along it|
S.05|In the Amazon, the old scars|M|the Amazon from above (the glint runs on along its river): the old clearings are ringed (THE OLD SCARS) and green over|
S.06|Under Punjab, the groundwater|E|the cross-section under Punjab: recharge pits, solar tube wells, the water table rises back: GROUNDWATER ↑|
S.07|And the buildings that answer|M|the cross-section trucks to the long quiet building: a planet's questions fly in; a gold beam from the sun onto its solar roof, the turbine's line, a well down to the hot rock: SUN · WIND · HEAT OF THE EARTH|
S.08|People want one in their town|S|the town on the same cross-section: the people hold lit signs with the building and a gold tick|
S.09|Now you know what that long|E|x-ray of the building: the scan line uncovers three foundation stones under it|
S.10|A question, asked at a town|M|stone 1 lights: a question bubble · A QUESTION|
S.11|A rule, written before|M|stone 2 lights: the rule sheet with its seal · A RULE|
S.12|A power line somebody said yes|M|stone 3 lights: the pylon, a gold tick · A YES|
S.13|A.I. won't decide what happens|W|KERNSATZ: the leitbild, the Earth, the cyan ring|A *
S.14|It will decide how fast|W|the ring runs: HOW FAST|A
S.15|The direction is ours|W|you raise the gold needle on the hill, it points at the living Earth|A
S.16|Set it first|W|the needle clicks into place, only then the ring runs|A
S.17|This channel exists so that|M|the camera pulls back, the Earth's rim lifts off as the gold ring of the channel: THE GOOD TAKEOFF · SUBSCRIBE|
S.18|Want that too|M|the gold ring pulses|
S.19|Then subscribe|M|click: SUBSCRIBED, the ring answers|
S.20|Want to learn how films|M|a quiet strip of three frames: sketch → flat → final: HOW FILMS LIKE THIS ARE MADE|
S.21|I will share my knowledge|M|SOON under the strip|
S.22|The waitlist is in|M|a pin drops onto the strip: WAITLIST · PINNED COMMENT|
S.23|And on a beach somebody guarded|S|END PICTURE: the camera sinks, the Earth rises over a night sea; a guard with a lantern on the dune, stakes on the sand, a green turtle comes ashore and digs|
END||S|end picture 15 s (the left 60 % calm for the end cards; surf, lantern, stars and the digging turtle keep moving)|
"""
rows = []
for l in R.strip().splitlines():
    p = l.split('|') + ['']
    rows.append({'id': p[0], 'phrase': p[1], 'type': p[2], 'shows': p[3], 'flag': p[4].strip()})
assert len({r['id'] for r in rows}) == len(rows), 'duplicate row id'
json.dump(rows, open(CODE + '/data/rows.json', 'w'), indent=0, ensure_ascii=False)
if TF:
    T = json.load(open(TF)); ws = T['words']
    norm = lambda s: re.sub(r'[^a-z0-9]', '', s.lower())
    slots = {c['id']: c for c in (T.get('slots') or []) + [c for c in T.get('clips', []) if c.get('kind') in ('clip', 'ersatz')]}
    after = -1; times = {}
    for r in rows:
        if r['id'] in slots and not r['phrase']: times[r['id']] = slots[r['id']]['start']; after = slots[r['id']]['end']; continue
        if r['id'] == 'END': times['END'] = T['duration'] - 15; continue
        if not r['phrase']:
            if 'opt' in r['flag']: continue
            raise SystemExit(f"row {r['id']}: no slot in the timing file")
        q = [norm(x) for x in r['phrase'].split()]; hit = None
        for i in range(len(ws) - len(q) + 1):
            if ws[i]['s'] < after - 1e-3: continue
            if all((norm(ws[i + j]['w']) == p) if j < len(q) - 1 else norm(ws[i + j]['w']).startswith(p) for j, p in enumerate(q)): hit = ws[i]['s']; break
        if hit is None:
            if 'opt' in r['flag']: continue
            raise SystemExit(f"row {r['id']}: phrase not found: {r['phrase']}")
        times[r['id']] = hit; after = hit
    live = [r for r in rows if r['id'] in times]
    Wt = {'E': 1, 'M': .5, 'W': 0, 'S': 0, 'C': 0}; tot = acc = 0; per = {}
    lines = ["# Film 102 · shots (one row = one sentence = one picture) · generated by tools/shots102.py", '',
             f'Timing: `{os.path.relpath(TF, CODE)}`' + (' (PROVISIONAL)' if T.get('provisional') else ''), '']
    body = []
    for i, r in enumerate(live):
        a = times[r['id']]; b = times[live[i + 1]['id']] if i + 1 < len(live) else T['duration']; d = b - a; tot += d; acc += Wt[r['type']] * d
        per[r['type']] = per.get(r['type'], 0) + d
        body.append(f"| {r['id']} | {int(a // 60)}:{a % 60:04.1f} | {d:.1f} | {r['type']} | {r['shows']} | {r['flag']} |")
    lines.append(f'**Erklärgrafik-Anteil (E 1 · M .5 · W/S/C 0, per second): {100 * acc / tot:.1f} %** (target 60–70 %) · rows {len(live)} · film {T["duration"]:.1f} s · '
                 + ' · '.join(f'{k} {v:.0f} s' for k, v in sorted(per.items())))
    lines += ['', '| id | start | s | type | zeigt wörtlich | flag |', '|---|---|---|---|---|---|'] + body
    open(CODE + '/docs/shots.md', 'w').write('\n'.join(lines) + '\n')
    print(f'{TF}: share {100 * acc / tot:.1f} %, {len(live)} rows, duration {T["duration"]:.1f}', {k: round(v) for k, v in per.items()})
else:
    print('no timing file yet: rows.json written only')
