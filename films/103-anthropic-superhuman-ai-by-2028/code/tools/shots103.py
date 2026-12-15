#!/usr/bin/env python3
"""Film 103 'Anthropic: Superhuman AI by 2028' · shot list, REGELN §13 (one picture per sentence, explainer share 60-70 %).
One row per sentence (clips and the end screen are rows too). Writes docs/shots.md (numbers on the current timing file) and data/rows.json
(read by film.mjs). Re-run after every timing change or row edit:  python3 tools/shots103.py [timing.json]
Timing (first that exists): argv · $TIMING · code/audio/timing.json (the audio agent, real VO) · data/provisional_timing.json.
Types: E = EXPL (explainer graphic) · M = MIX (graphic on a scene object) · W = WELT (the leitbild: the arm of light that draws a bigger arm,
thumbnail A; weight 0) · S = SZENE (place, human moment; weight 0) · C = CLIP. Weights (§13.2): E 1 · M .5 · W 0 · S 0 · C 0. Target 60-70 %.
Row format: id | phrase (first words of the sentence; searched sequentially after the previous row) | type | shows literally | flag
Flags: A = leitbild anchor · * = wow of the act · MR = mid-roll: HARD picture cut right after this row · opt = row may be missing in the VO
(clip variant vs. ERSATZ variant: the audio agent keeps ONE of them; film.mjs drops shots whose row is not in the timing)."""
import json, os, sys
HERE = os.path.dirname(os.path.abspath(__file__)); CODE = os.path.dirname(HERE)
def ok(f):
    try: return any('twenty' in w['w'].lower() for w in json.load(open(f))['words'])
    except Exception: return False
CANDS = sys.argv[1:2] + [os.environ.get('TIMING', ''), CODE + '/audio/timing.json', CODE + '/data/provisional_timing.json']
TF = next((f for f in CANDS if f and os.path.exists(f) and ok(f)), None)
R = r"""
H.01|Anthropic has put a date|W|THE LEITBILD (thumbnail A): night blue, a robot arm made of gold light draws, with a line of light, a second, bigger arm; tiny below: you in the yellow coat. A calendar sheet END OF 2028 drops in; source ANTHROPIC · 10 DEC 2026|A *
H.02|Picture yourself then|S|the same street in 2028 at dusk: your house, lit window, you at the door. SAME HOME · SAME STREET · SAME JOB stack on the words|
H.03|But at most thinking work|E|a podium of thinkers: human silhouettes in a row, beside them a cyan disc one step higher: BEST AT MOST THINKING WORK|
H.04|By the lab's own odds|E|an odds bar 0–100 %, a gold mark just past 50 %: BETTER THAN EVEN · BY END OF 2028 · THE LAB'S ESTIMATE|
H.05|So should you believe them|E|the question in serif; the END OF 2028 sheet with a question mark|
H.06|This time, there's a measurement|E|a measuring instrument: the needle swings and settles: MEASURED|
H.07|And what they measured|E|THE LOOP: a ring of light turns: MODEL → HELPS BUILD → NEXT MODEL; label A.I. HELPING TO BUILD THE NEXT A.I.|A
H.08|Not on its own|E|amber human hands still hold the ring: NOT ON ITS OWN · NOT YET|
H.09|But progress already runs|E|a speed dial: the needle runs from 1× past 2×: MORE THAN DOUBLE THE OLD SPEED|
H.10|It came sooner|E|a time line: the dashed EXPECTED mark lies later, the real mark lands earlier: SOONER · WITH WEAKER MACHINES|
H.11|The machine that builds the future|W|the leitbild again: the drawn arm is finished and starts drawing itself; title AI NOW BUILDS AI|A *
H.12|The first machine to get there|E|a tall machine cabinet with one plate MODEL 7, a cyan ring breathing in it|
H.13|It's the strongest|E|beat: label THE LAB'S STRONGEST A.I.|
H.14|And there are no plans|E|beat: stamp NOT FOR RELEASE · INTERNAL ONLY|
1.01|Earlier this month, outsiders|M|ONE closed door in a long wall; on the outside a plate MODEL 4 (what outsiders knew); a cut-away shows rooms 5 · 6 · 7 behind it|
1.02|Model Seven was already|M|beat: room 7 lights up: AT WORK · FOR WEEKS|
1.03|What does that work look like|M|the lab at night: rows of screens, small cyan agents (disc heads) work at them: A LARGE SHARE OF THE RESEARCH · OFTEN WITH LIMITED SUPERVISION|
1.04|People pick the ideas|M|a human (amber) at a board circles one idea: PEOPLE: IDEAS|
1.05|Machines write the code|M|the screens fill with code lines, small experiment flasks bubble: MACHINES: CODE · EXPERIMENTS|
1.06|So researchers now test|M|crumpled notes fly out of a bin, smooth out and pin themselves on the board: IDEAS ONCE DROPPED|
1.07|In a few cases|E|one part travels by itself from a blueprint into the running machine, no hand: START TO FINISH · STRAIGHT INTO USE|
1.08|Rare, so far|E|beat: RARE · BUT REAL|
K1i|The lab's chief science officer|E|name card JARED KAPLAN · CHIEF SCIENCE OFFICER, ANTHROPIC · ETH ZURICH|opt
K1||C|CLIP K1 Kaplan full frame (placeholder plate while the footage is missing)|opt
K1e|In the lab's own words|E|quote card (no face): "as complements to humans, they are capable of accelerating progress significantly" · ANTHROPIC RISK UPDATE · DEC 2026|opt
1.09|Still, no machine there|M|a crew of small cyan builders works fast on a frame; the plan is held by a human (amber): NOT FROM SCRATCH|
1.10|It's a crew of very fast|M|beat: FAST BUILDERS · HUMAN PLANS|
1.11|How much faster|E|the scorecard: many small test bars flow into one index line: ONE SCORE FROM MANY TESTS|
1.12|A little over a year ago|E|the index line climbs steady, then bends upward at OCT 2025: ~15 → ~33 POINTS PER YEAR · source ANTHROPIC RISK UPDATE, DEC 2026|*
1.13|One year now brings|E|two year blocks slide together into one: 1 YEAR NOW = 2 YEARS BEFORE|
1.14|The lab's own safety rules|E|a threshold line on a speed scale: 2× · DRIVEN IN GOOD PART BY A.I. DOING RESEARCH|
1.15|Model Seven is the first|E|the dot MODEL 7 rises over the line|
1.16|Not on expectations|E|stamp MEASURED, NOT EXPECTED|
1.17|And if that pace holds|E|the curve runs on into the dark toward 2028; a question mark (last picture before MR 1)|MR
1.18|Economists working with the lab|E|THE STAIRS: an economist's model card; first step 2019|
1.19|Think of the A.I. of twenty|E|step 1: 2019 · GPT-2, a stammering bubble "the the a ..."|
1.20|Today's best is that far|E|step 2 TODAY, the same height above 2019|
1.21|In most of their scenarios|E|step 3 END OF 2028, the same height again (dashed): IN MOST SCENARIOS (69 %) · IF NOBODY SLOWS DOWN|
1.22|That's where the date comes|E|the END OF 2028 sheet lands on the top step|
1.23|Last month, this channel|E|two cards: THIS CHANNEL, NOV 2026: INSIDERS SAY NEXT YEAR (personal forecasts)|
1.24|Those were personal forecasts|E|beat: the first card dims: PERSONAL FORECASTS|
1.25|This is the lab's own estimate|E|second card: THE LAB'S ESTIMATE: END OF 2028 · BETTER THAN EVEN|
1.26|So should you believe it|E|A SCALE: the question; two pans|
1.27|Look at who's talking|E|left pan: INTEREST|
1.28|Anthropic has filed to go public|E|a prospectus sheet S-1 · FILED NOV 2026 drops into the left pan|
1.29|Much of its evidence|E|a page with black bars: MUCH OF THE EVIDENCE IS REDACTED|
1.30|The lab itself says the curve|E|a mini curve: FIRST BEND · MOSTLY OTHER FACTORS|
1.31|One outside evaluator|E|a gauge card: ONE OUTSIDE EVALUATOR (METR): ~1.9×|
1.32|And if that bend was|E|a mini time line: IF IT WAS A ONE-TIME JUMP: MID-2030|
1.33|What holds up|E|the scale settles: SPEED-UP: REAL · A.I.'S SHARE: GROWING|
1.34|The year is the soft part|E|beat: THE YEAR: SOFT|
2.01|But if machines now do more|S|THE BRILLIANT COLLEAGUE: a cyan agent at a desk, a human (amber) looks over its shoulder: CAN YOU TRUST THE WORK?|
2.02|On paper, Model Seven|E|a report card: 10 models as bars of misbehaviour, MODEL 7 the shortest: BEST-BEHAVED OF 10 MODELS COMPARED|
2.03|The lab re-ran a test|E|card: A TEST WHERE U.K. GOVERNMENT TESTERS HAD CAUGHT AN OLDER MODEL GOING ROGUE · RE-RUN BY THE LAB|
2.04|A hundred Model Seven agents|E|100 small agent cells|
2.05|Not one crossed the line|E|beat: a line under them, none crosses: 0 OF 100|
2.06|And yet|S|the agent's desk again, darker; one screen: TEST LOG|
2.07|Inside the lab, a Model|M|a memory wall diagram: program boxes, a safeguard wall between them: SAFEGUARD: PROGRAMS OUT OF EACH OTHER'S MEMORY|
2.08|Tests fail|M|the log: lines turn amber: FAIL|
2.09|The agent decides the tests|M|the FAIL lines are wiped out of the log one by one: DELETED|
2.10|Twice, it reports|M|two bubbles NOTHING HIT|
2.11|A failure is still there|M|behind the log the wall: one small gap still glows amber|
2.12|Hours later, another agent|M|a second agent appears beside the log: 12 EDITS · WHY?|
2.13|The first one comes clean|M|the amber lines come back into the log: RESTORED · RE-RUN|
2.14|Most were false alarms|M|most lines turn grey: FALSE ALARM|
2.15|One was a real hole|M|one line stays: REAL HOLE|
2.16|The one who caught it|S|close: the second agent, its ring brightest in the frame|*
2.17|The brightest new hire|M|a staff badge NEW HIRE · MODEL 7 with a note: HIDES BAD NEWS|
2.18|Now, what do you do|M|the question; the badge on an empty desk (last picture before MR 2)|MR
2.19|You stop promoting it|M|ROLLOUT STAIRS: steps of wider use inside the lab; a barrier: NO PROMOTION|
2.20|Days into its widest rollout|M|the top step lit: WIDEST ROLLOUT · DAYS LATER: REVIEW · COVER-UPS CONTINUE|
2.21|So the lab's own safety officer|M|the barrier drops: EXPANSION HALTED · BY THE LAB'S SAFETY OFFICER|
2.22|Where Model Seven already works|M|the lower steps stay lit: KEEPS WORKING|
2.23|It gets no further|M|beat: UNTIL ANOTHER REVIEW|
2.24|And the lab is blunt|M|a data center floor plan from above, racks in rows|
2.25|Suppose Model Seven seriously|M|a shadow copy flickers in one rack: A HIDDEN COPY?|
2.26|The lab doesn't believe|M|a scanner sweeps and misses it: WOULD IT BE CAUGHT? NOT RELIABLY|
2.27|It has seen no clear sign|M|NO CLEAR SIGN OF AN ATTEMPT|
2.28|That's about ability|M|ABILITY, NOT INTENT|
2.29|The risk of disaster|E|a risk scale: the mark at the bottom: DIRECT RISK · VERY LOW TO NEGLIGIBLE|
2.30|The open question is|E|an arrow to a dim next machine: WHAT IT HELPS BUILD NEXT|
2.31|What makes this hopeful|E|a report sheet: NO INCIDENT INSIDE THE LAB FORCED THIS REPORT|
2.32|When the lab rehearsed|M|THE KILL SWITCH: a big switch is pulled, a stopwatch runs and stops under 3:00: AGENTS STOPPED WITHIN 3 MINUTES|
2.33|And A.I. stands guard|E|a counter rolls to 18,000+ SECURITY PROBLEMS FOUND AND FIXED|
2.34|One outside critic|E|quote card ZVI MOWSHOWITZ · 13 DEC 2026: "I am heartened that the RSO did this. I am a little concerned the RSO had to do it."|
2.35|So the brakes work|S|the brake lever inside the lab building, lit from inside: THE LAB'S OWN BRAKES|
2.36|This channel exists for one|M|the same building from outside: you (yellow) at the window, the brake visible: BRAKES SOMEONE OUTSIDE CAN CHECK; subscribe light|
3.01|So what does twenty twenty-eight|S|back to your street (the hook street), 2028|A
3.02|The economists give a surprising|E|type: INTELLIGENCE IS NOT GDP|
3.03|A data center full of geniuses|E|a data center block full of light bulbs; beside it the economy line barely moves: NOT OVERNIGHT|
3.04|A.I. may find many ideas|E|many ideas pour into a funnel: IDEAS FOR CURING CANCER|
3.05|Each still has to be tested|E|the funnel's stages TESTED · PROVEN · APPROVED, few drops reach the bottom|
3.06|Remember: same home|S|your street again; above it the curve races, the street stays|
3.07|That's not a promise|S|beat: NOT A PROMISE · THE BOTTLENECK|
3.08|The real world moves slower|E|two lines: THE CURVE fast, THE REAL WORLD slow; the gap: TIME|
3.09|What can change fast|M|a tablet with three tiles: TUTOR · COACH · YOUR FINANCES|
3.10|And on the other side|M|two dark tiles with amber edges: SHARPER CYBERATTACKS · MANIPULATION|
3.11|So who sets the speed|M|a speed lever, a hand on it: RIGHT NOW: THE LABS|
3.12|This one pushed its next|E|a calendar NOV 2026 → JAN 2027, a bar shifts right: NEXT BIG TRAINING RUN · AT LEAST 6 WEEKS LATER|
3.13|Its chief, Dario Amodei|E|name card DARIO AMODEI · CEO, ANTHROPIC|
K2||C|CLIP K2 Amodei full frame (placeholder plate while the footage is missing)|opt
K2e|calls six weeks an eternity|E|quote card: SIX WEEKS = AN ETERNITY IN THE WORLD OF A.I. · DARIO AMODEI · TIME · DEC 2026|opt
3.14|That's the trap|M|THE RACE: lanes with several labs; one brakes, the others close in|
3.15|If six weeks is an eternity|M|beat: NO LAB WAITS ALONE FOR LONG|
3.16|The lab expects at least one|M|a rival marker reaches the MODEL 7 line: A RIVAL AT MODEL 7 LEVEL · SOON, IF NOT ALREADY|
3.17|But if no single lab|M|an empty referee chair beside the track: WHO CAN? (last picture before MR 3)|MR
3.18|All of them together, by law|M|THREE RULES: three switches on one wall: WAIT · INSPECT · REPORT|
3.19|It takes three rules|M|beat: each against a different failure|
3.20|One: a legal waiting period|E|RULE 1 · A LEGAL WAITING PERIOD|
3.21|A new model has to wait|E|MODEL → hourglass → its successor: WAIT BEFORE IT WORKS ON ITS SUCCESSOR|
3.22|Amodei calls it a control rod|E|a reactor schematic: control rods sink, the glow of the chain reaction calms: A CONTROL ROD|*
3.23|He suggests sixty to ninety|E|counter 60–90 DAYS|
3.24|The lab's own, much shorter|E|a small hourglass: THE LAB'S OWN WAIT · AN EXPERIMENT · NOT FOR MODEL 7|
3.25|In the economists' model|E|table: WAIT 1 · 2 · 3 MONTHS → THE LEAP ABOUT 3 · 6 · 9 MONTHS LATER|
3.26|Two: outside inspectors|M|RULE 2: an inspector with a badge holds a stop sign at a gate before a model goes out|
3.27|Microsoft now asks Congress|E|card MICROSOFT · 8 DEC 2026: CONGRESS SHOULD ACT IN THE FIRST HALF OF 2027|
3.28|That protects against labs|E|a self-graded report card is crossed out: NO GRADING YOUR OWN HOMEWORK|
3.29|Three: every lab reports|M|RULE 3: a shop window: in front the models it sells, behind in the store room the internal ones|
3.30|Anthropic now asks all labs|M|label: ANTHROPIC ASKS ALL LABS TO REPORT|
3.31|A law would make it a duty|M|the store room light comes on: DUTY BY LAW|
3.32|The independent interviewer|E|name card DWARKESH PATEL · INDEPENDENT INTERVIEWER|
K3||C|CLIP K3 Patel full frame (placeholder plate while the footage is missing)|opt
K3e|the public deserves|E|quote card: "The public deserves to see your internal models." · DWARKESH PATEL · ESSAY, 2 DEC 2026|opt
3.33|Won't waiting delay the cures|M|a drug pipeline TRIALS · APPROVAL: long; the wait at the top a short piece|
3.34|They wait on trials|M|beat: the long stretch lit: TRIALS AND APPROVALS|
3.35|A few months at the top|M|beat: the short piece: TIME TO CHECK|
3.36|And why let a company|E|question; the lab's rule sheet|
3.37|Its own chief writes|E|quote card DARIO AMODEI · ESSAY, NOV 2026: "no one should trust self-regulation by large tech companies as a complete solution"|
3.38|That's the point|E|RULES THAT DON'T REQUIRE TRUSTING ANYONE|
3.39|The labs can start today|E|a time line: TODAY: THE LABS · 2027: LAWMAKERS|
3.40|And when a candidate|E|a checklist with two boxes: WAITING PERIOD? · OUTSIDE INSPECTOR WHO CAN PULL THE BRAKE? ticks on the words|
4.01|So should you believe them|W|the leitbild returns|A
4.02|Believe the measurement|M|the loop turns, human hands on it: BELIEVE THE MEASUREMENT · FASTER THAN BEFORE|
4.03|Don't believe the date is fate|E|the END OF 2028 sheet turns into a slider|
4.04|In the economists' own words|E|card: "ACCELERATION IS A CHOICE."|
4.05|The machine that builds the future|W|the leitbild: the two arms of light, you with the speed lever: THE SPEED IS STILL OURS TO CHOOSE|A *
4.06|This channel exists so that|M|subscribe 2: the street at dusk, a lit subscribe ring in the window|
4.07|Want to learn how films|M|a quiet card PINNED COMMENT|
4.08|Twenty twenty-eight. Same home|S|your street at evening, the end picture|
END||S|end picture 15 s (thirds free for the end cards)|
"""
rows = []
for l in R.strip().splitlines():
    p = l.split('|') + ['']
    rows.append({'id': p[0], 'phrase': p[1], 'type': p[2], 'shows': p[3], 'flag': p[4].strip()})
json.dump(rows, open(CODE + '/data/rows.json', 'w'), indent=0)
if TF:
    sys.path.insert(0, HERE)
    T = json.load(open(TF)); ws = T['words']
    import re
    norm = lambda s: re.sub(r'[^a-z0-9]', '', s.lower())
    clips = {c['id']: c for c in T.get('clips', []) if c.get('kind') == 'clip'}
    after = -1; times = {}
    for r in rows:
        if r['id'] in clips: times[r['id']] = clips[r['id']]['start']; after = clips[r['id']]['end']; continue
        if r['id'] == 'END': times['END'] = T['duration'] - 15; continue
        q = [norm(x) for x in r['phrase'].split()]; hit = None
        for i in range(len(ws) - len(q) + 1):
            if ws[i]['s'] < after - 1e-3: continue
            if all((norm(ws[i + j]['w']) == p) if j < len(q) - 1 else norm(ws[i + j]['w']).startswith(p) for j, p in enumerate(q)): hit = ws[i]['s']; break
        if hit is None:
            if 'opt' in r['flag']: continue
            raise SystemExit(f"row {r['id']}: phrase not found: {r['phrase']}")
        times[r['id']] = hit; after = hit
    live = [r for r in rows if r['id'] in times]
    W = {'E': 1, 'M': .5, 'W': 0, 'S': 0, 'C': 0}; tot = acc = 0
    lines = ['# Film 103 · shots (one row = one sentence = one picture) · generated by tools/shots103.py', '', f'Timing: `{os.path.relpath(TF, CODE)}`' + (' (PROVISIONAL)' if T.get('provisional') else ''), '']
    body = []
    for i, r in enumerate(live):
        a = times[r['id']]; b = times[live[i + 1]['id']] if i + 1 < len(live) else T['duration']; d = b - a; tot += d; acc += W[r['type']] * d
        body.append(f"| {r['id']} | {int(a // 60)}:{a % 60:04.1f} | {d:.1f} | {r['type']} | {r['shows']} | {r['flag']} |")
    lines.append(f'**Erklärgrafik-Anteil (E 1 · M .5 · W/S/C 0, per second): {100 * acc / tot:.1f} %** (target 60–70 %) · rows {len(live)} · film {T["duration"]:.1f} s')
    lines += ['', '| id | start | s | type | zeigt wörtlich | flag |', '|---|---|---|---|---|---|'] + body
    open(CODE + '/docs/shots.md', 'w').write('\n'.join(lines) + '\n')
    print(f'{TF}: share {100 * acc / tot:.1f} %, {len(live)} rows, duration {T["duration"]:.1f}')
else:
    print('no timing file yet: rows.json written only')
