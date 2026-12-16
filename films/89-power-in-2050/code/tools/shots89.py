#!/usr/bin/env python3
"""Film 89 'Power in 2050 If We Get AI Right' · shot list, REGELN §13 (one picture per sentence, explainer share 60-70 %).
One row per sentence (the clip slots and the end screen are rows too). Writes docs/shots.md (numbers on the current timing file) and
data/rows.json (read by film.mjs). Re-run after every timing change or row edit:  python3 tools/shots89.py [timing.json]
Timing (first that exists): argv · $TIMING · code/audio/timing.json (the audio agent, real VO) · data/provisional_timing.json.
Types: E = EXPL (explainer graphic: chart, map, diagram, number, card) · M = MIX (graphic on a scene object: the tower, the ropes, the
papers) · W = WELT (the leitbild: the good city 2050 under the golden orb, thumbnail A; weight 0) · S = SZENE (place, human moment; weight 0) · C = CLIP.
Weights (§13.2): E 1 · M .5 · W 0 · S 0 · C 0. Target 60-70 %.
Row format: id | phrase (first words of the sentence; searched sequentially after the previous row) | type | shows literally | flag
Flags: A = leitbild anchor · * = wow of the act · MR = mid-roll: HARD picture cut right after this row · opt = row may be missing.
Clip rows K1 / K4 / K6 / K5 have no phrase: they sit on the slot of the timing file (ERSATZ = quote card plate, later the footage)."""
import json, os, sys, re
HERE = os.path.dirname(os.path.abspath(__file__)); CODE = os.path.dirname(HERE)
def ok(f):
    try: return any('twenty' in w['w'].lower() for w in json.load(open(f))['words'])
    except Exception: return False
CANDS = sys.argv[1:2] + [os.environ.get('TIMING', ''), CODE + '/audio/timing.json', CODE + '/data/provisional_timing.json']
TF = next((f for f in CANDS if f and os.path.exists(f) and ok(f)), None)
R = r"""
H.01|Power in twenty fifty|W|THE LEITBILD (thumbnail A, frame 0): night indigo, the golden orb with two thin cyan orbit rings over the white domed city (domes, arches, cypresses, warm windows); a crowd seen from behind raises hands toward it, in the middle the child in the yellow coat; the title 2050: AI FOR ALL top centre as on the thumbnail, it sinks after the line|A
H.02|Artificial intelligence for all|W|the orb ignites: thin rays run down from it to every raised hand, nobody stays dark (FOR ALL)|
H.03|Picture the good ending|S|portal down a ray into the street between the domes: white houses, cypresses, warm windows, the orb low over the roofs|
H.04|Superintelligence arrives|M|the orb settles over the street like a second sun, its rings turn: SUPERINTELLIGENCE|
H.05|Machines do the work|M|small cyan machine discs glide along the street and work (a cart of crates, a garden, a crane on a roof); no person at work|
H.06|A share of what they earn|M|a gold thread runs from each machine into the orb and from the orb into every house; a coin of light drops into each window: YOUR SHARE · EVERY MONTH|
H.07|And on your street|S|your door opens: the yellow coat steps out on a quiet Monday morning, neighbours stroll, a bench, nobody hurries: MONDAY|
H.08|But those machines belong to somebody|M|the camera pulls back: the gold threads gather and run up into a tall golden TOWER behind the city (thumbnail C); small figures stand on its top: THE OWNERS|A
H.09|And that street only exists|M|a tall gate (thumbnail B) swings shut across the street; the orb's light reaches the street only through it: IF THEY SHARE|
H.10|You already know what you think|S|below the gate the crowd from behind; arms come down slowly|
H.11|The people in power would never|M|the tower top's figures turn away; the gate's bars throw long shadows over the crowd: NEVER|
H.12|So why would they share|M|a gold question mark of light hangs between the tower top and the crowd|
H.13|They never shared because they were kind|M|a tag KIND? hangs from the tower and is crossed out|
H.14|They shared because they needed us|M|THE CLOCK OF THE FILM: the question mark's tail drops as the first of three ropes from the tower top to the crowd; the crowd holds the tower upright|A
H.15|Our work|E|rope 1 lights gold, its tag rises: WORK|
H.16|Our taxes|E|rope 2: TAXES|
H.17|Our votes|E|rope 3: VOTE; the tower stands on the three ropes|
H.18|Now machines are learning to do the work|M|a cyan machine disc rolls in and clamps the WORK rope; the hands on it let go one by one|
H.19|For the first time, they may not need us|M|two more machine anchors slide under the other ropes; the tower would stand without the crowd: NOT NEEDED?|
H.20|That is the one big danger|M|the crowd sinks into shadow, the tower's light turns cold: THE ONE BIG DANGER|*
H.21|So your utopia has a deadline|M|a fuse lights at the WORK rope's foot and creeps up it: DEADLINE|
H.22|It has to be won while|M|the crowd takes hold of the ropes again; the fuse burns slowly|
H.23|And today, they still do|M|the three ropes tighten in the crowd's hands: TODAY · STILL NEEDED|
1.01|Take an ordinary Monday|S|today, dusk blue: a plain street of workshops and offices, people walk to work, you in the yellow coat among them|
1.02|You go to work|S|inside: you at your desk under a lamp, others at theirs|
1.03|Part of your paycheck goes|E|a paycheck slip slides out of your desk; before it reaches you, a slice flies off to a pale state building: THE GOVERNMENT|
1.04|In America, about two thirds|E|a ring of all federal revenue fills: TAXES ON WORK ≈ 2/3 (gold), the rest steel; source RAND · NOV 2026|
1.05|Your Monday pays for the state|M|the state building fills with gold light along a line from your desk: YOUR MONDAY → THE STATE|
1.06|And every few years|M|the state building's door opens; a ballot card floats down to you: YOUR VOTE|
1.07|Jan Kulveit|E|name card JAN KULVEIT · RESEARCHER · PRAGUE; a sentence line draws toward its end|
1.08|Listen to how his sentence ends|E|the end of the line glows: the last words come next|
K1||C|CLIP K1 Kulveit: footage full frame + lower third; ERSATZ = the quote card plate (name card + his verbatim words line by line)|
1.09|Because they need you|M|back to the tower and the three ropes: the crowd's hands hold them: NEED|
1.10|That isn't cynicism|E|a tag CYNICISM is crossed out|
1.11|It's how power works|E|the tower and ropes as a clean diagram: tension arrows on the ropes: HOW POWER WORKS|
1.12|A strike only bites|E|the WORK rope: the hands let go, the tower leans: A STRIKE|
1.13|A tax only flows|E|the TAXES rope: coins climb it to the tower top: A TAX|
1.14|A vote only counts|E|the VOTE rope: a ballot climbs it: A VOTE|
1.15|Three reasons the people at the top|M|the tower top leans toward the three ropes: 3 REASONS|
1.16|How many of them survive a machine|M|a huge cyan machine disc rises behind the crowd: ? OF 3|
1.17|Not all of the work is going|E|a grid of desks; some screens turn cyan, most stay warm: NOT ALL|
1.18|Not yet|E|NOT YET (the cyan spreads one desk further)|
1.19|But a governor of America's central bank|E|name card MICHAEL S. BARR · GOVERNOR · FEDERAL RESERVE|
1.20|Artificial intelligence may be replacing workers|E|quote card in his words "We are already seeing signs that AI may be a labor substitute in some sectors, especially for younger, less-experienced workers."; source SPEECH · YALE · 12 NOV 2026|
1.21|The first reason is starting to fray|M|the WORK rope frays: strands spring loose one after another, the tower sways|*
1.22|And when the work goes|M|the TAXES rope is tied to the WORK rope: it sags with it|
1.23|Your Monday stops paying|E|the gold line from your desk to the state building thins to a trickle|
1.24|Geoffrey Hinton, a Nobel laureate|E|name card GEOFFREY HINTON · NOBEL LAUREATE · PHYSICS 2024|
K4||C|CLIP K4 Hinton (ERSATZ: quote card plate)|
1.25|A forecast, not a fact|E|tag FORECAST ≠ FACT|
1.26|Some analysts doubt it|E|a few small steel figures with a counter-card: SOME ANALYSTS DOUBT IT; source ITIF · MAY 2026|
1.27|But if he is right|M|WORK and TAXES hang slack; only the VOTE rope holds the tower: ONE LEFT · YOUR VOTE|
1.28|The scholar Stephen Holmes asks|E|name card STEPHEN HOLMES · SCHOLAR · NYU|
1.29|The owners of the machines|E|quote card, line 1 word by word|
1.30|Will they be allowed|E|line 2; ALLOWED highlighted gold|
1.31|Allowed|M|the word ALLOWED lifts off the card and hangs before the tower|
1.32|As if anyone could tell them no|M|a tiny figure raises one hand before the huge tower: NO?|
1.33|And yet pensions exist|E|a sheet PENSION lands in the crowd's hands|
1.34|So does the eight-hour day|E|a second sheet EIGHT-HOUR DAY|
1.35|How did those ever get past|M|both sheets rise toward the tower top: ?|MR
2.01|They didn't|M|HARD CUT (rectangle rhyme): the 1880s sheet on a heavy desk: THEY DIDN'T|
2.02|In the eighteen eighties|E|1880s stamp; the German Empire outline (no flag); the chancellor's silhouette (Bismarck) signs: PENSION FOR WORKERS · 1889|
2.03|And he reportedly said why|E|quote card "far more easy to handle" REPORTEDLY · A. J. P. TAYLOR|
2.04|The eight-hour day|E|a 24-hour day bar; 8 h of it light up gold|
2.05|Nineteen eighteen|E|1918 stamp|
2.06|Soldiers are streaming home|M|soldier silhouettes stream home, the crowd fills the square, the industrialists' tower trembles|
2.07|So they sign|M|the pen signs: EIGHT-HOUR DAY · 15 NOV 1918|
2.08|In return, they keep their factories|M|the factory roofs stay lit: FACTORIES KEPT|
2.09|Two gifts, and neither was given|E|two sheets PENSION · EIGHT-HOUR DAY; a tag GIFT is crossed out on each: WON|
2.10|Each time, the people at the top|M|the tower and its ropes again: the top needed the many|
2.11|And what became law outlived the pressure|E|the crowd fades, the signed sheets stay lit: LAW OUTLIVES PRESSURE|
2.12|America's Social Security is still here|E|a plain card SOCIAL SECURITY · SINCE 1935 · STILL PAYING|
3.01|So your objection is half right|E|a half-filled gold tick: HALF RIGHT|
3.02|The people at the top almost never|E|VOLUNTEERED: a tally that stays almost empty|
3.03|They signed, because they needed us|M|a signature line fills, the ropes behind it|
3.04|Being needed was our leverage|M|the ropes run over a pulley: LEVERAGE|A
3.05|And machines that do the work cut|M|a cyan disc slides along the rope like a blade|
3.06|So is that leverage already gone|M|the rope hangs in question: GONE?|
3.07|It has been tested|E|a test strip 2025 → 2026: TESTED|
3.08|On one side, the owners|M|the tug of war: the tower on the left: THE OWNERS|
3.09|A handful of companies hold most|E|world A.I. compute as 100 blocks: 5 companies hold ≈ 71; source EPOCH AI · Q4 2025|
3.10|And a political network|E|coins from investors run through a net of lines into a ballot box: A POLITICAL NETWORK · $140M+ · MIDTERMS 2026|
3.11|On the other side, everybody else|M|the right side: the crowd on the rope: EVERYBODY ELSE|
3.12|Senators need voters|E|a senator's lectern lit by many small voters|
3.13|A bill in Congress would have frozen|E|a bill sheet: STATE A.I. LAWS FROZEN · 10 YEARS; the states map frosts over|
3.14|The Senate threw that part out|E|a vote board 99 – 1; the freeze clause is torn out of the bill (gavel); source SENATE · 1 JUL 2025|*
3.15|Data centers need towns|E|a long data center block beside a small town|
3.16|In the first half of this year|E|US map, pins pop; counter to $198 BILLION · BLOCKED OR DELAYED · H1 2026; source DATA CENTER WATCH|
3.17|Employers need workers|E|rows of desks with people|
3.18|Screenwriters, actors and journalists|E|three contract sheets SCREENWRITERS · ACTORS · JOURNALISTS, each gets an A.I. CLAUSE tick|
3.19|Hotline workers walked out|E|a headset on an empty chair, a 24 h ring closes: 24-HOUR STRIKE · WON; source CWA · JUL 2026|
3.20|The leverage isn't gone|M|the tug line pulls taut toward the crowd|
3.21|They still need you|M|STILL NEEDED|
3.22|And it works|M|a gold tick on the rope|
3.23|This channel exists for one reason|M|the good city glows behind; the channel ring draws round the orb|
3.24|Want that too|M|the subscribe button rises|
3.25|Then subscribe|M|the button is pressed, the ring closes|
4.01|The leverage holds|M|the WORK rope taut in the crowd's hands|
4.02|For now|M|one strand of it springs loose|
4.03|But the first warning is easy to miss|E|a small warning light blinks at the rope's foot|
4.04|The number everybody watches|E|a gauge UNEMPLOYMENT RATE 4.0 % (calm); a dark wedge in it: BLIND SPOT; source BLS · NOV 2026|
4.05|The Stanford economist|E|name card ERIK BRYNJOLFSSON · STANFORD ECONOMIST|
K6||C|CLIP K6 Brynjolfsson (ERSATZ: quote card plate)|
4.06|Not fired|E|a door: nobody is pushed out: NOT FIRED|
4.07|Just never hired|E|young figures wait at the door; it stays shut: NEVER HIRED|
4.08|You may not notice|S|you at your desk under the lamp, unbothered|
4.09|Your kids will|S|the child in the yellow coat at the shut door|
4.10|How long do we have|M|the fuse burns along the rope toward the hands: ?|MR
4.11|Maybe not long|M|HARD CUT (line rhyme): the fuse line becomes a timeline: MAYBE NOT LONG|
4.12|The Nobel economist Daron Acemoglu|E|name card DARON ACEMOGLU · NOBEL ECONOMIST; bar INDUSTRIAL REVOLUTION, FIRST PHASE: 80 YEARS; source 60 MINUTES · OCT 2026|
4.13|This one, he warns|E|a tiny bar under it: THIS ONE: 1–2 YEARS|*
4.14|Other economists see no clear break|E|a job-data line runs on without a break: NO CLEAR BREAK YET; source YALE BUDGET LAB|
4.15|The honest answer|E|a date card with an empty date: DEADLINE · NO DATE|
4.16|But how hard people land|M|two figures fall from the same height; two landings below (a bridge, bare ground)|
4.17|Germany's coal country, the Ruhr|E|map of Germany, the Ruhr lit; mine headframes go dark one by one: 1958 → 2018 · 60 YEARS|
4.18|Government, union and company|E|one table, three chairs: GOVERNMENT · UNION · COMPANY|
4.19|Public money carried miners|E|a bridge of coins carries the miners into RETIREMENT|
4.20|And the end came largely|E|NO FORCED LAYOFFS (largely) on the last headframe|
4.21|America ran the other experiment|E|US map; factory towns|
4.22|When cheap imports hit|E|containers hit the towns; a help net with big holes: ~130,000 HELPED A YEAR · UP TO 2 MILLION JOBS LOST; source EQUITABLE GROWTH|
4.23|Then it expired|E|EXPIRED · 2022 stamp on the net|
4.24|Two shocks|E|two shock arrows side by side|
4.25|Two landings|E|soft landing (bridge) vs hard landing|
4.26|The difference wasn't technology|E|TECHNOLOGY tag crossed out|
4.27|It was a deal|E|one sheet A DEAL: TIME · A SEAT AT THE TABLE · MONEY AS A BRIDGE, signed|*
4.28|Time is the part artificial intelligence may not give us|M|the TIME line on the sheet burns short|
4.29|That means this deal has to be signed|E|a line SIGN → SHOCK: the signature sits before the shock, not after|
5.01|So who is sitting at that table right now|M|a round table seen from above with empty chairs, a lamp|A
5.02|The companies arrived first, with plans|M|two chairs taken by cyan machine discs, each puts down a plan|
5.03|One big lab has proposed a safety net|E|steps: UNEMPLOYMENT ~5 % · ~10 % · UNPRECEDENTED; help switches on step by step; source ANTHROPIC · 2026|
5.04|Another has suggested trials|E|a work week bar 40 h → 32 h · NO LOSS IN PAY · TRIALS; source OPENAI · APR 2026|
5.05|Both labs also lobby the lawmakers|E|lines from both discs to a legislature building: LOBBYING · RECORD Q2 2026; source CNBC|
5.06|Not villainy|E|VILLAINY crossed out|
5.07|Incentives|E|INCENTIVES: arrows bend toward the discs|
5.08|And a plan is not a signature|E|the plan sheet with an empty signature line|
5.09|None of this is law|E|NOT LAW|
5.10|Law starts with a vote|E|a ballot drops into a box|
5.11|In November, voters changed the majority|E|two chambers HOUSE · SENATE: the majority dots flip; NOV 2026; source NPR / AP|
5.12|Leaders of the incoming majority|E|three cards rise from the chambers|
5.13|Independent tests of the most powerful|E|card 1: INDEPENDENT TESTS|
5.14|Liability when they do harm|E|card 2: LIABILITY|
5.15|And rules for who pays|E|card 3: WHO PAYS THE POWER BILL; source REUTERS · 6 NOV 2026|
5.16|That is what telling them no looks like|M|the three cards stand before the tower: NO|
5.17|And a veto can stop all three|E|a VETO stamp hovers over all three|
5.18|And one page is still blank|E|a blank sheet: TAXES|*
5.19|Today the state lives on your paycheck|E|paycheck → state building, gold flow|
5.20|If the work moves to machines|E|the flow's source moves from paychecks to the machine discs: FROM WHAT MACHINES EARN|
5.21|So far, that exists only in proposals|E|the sheet gets a stamp PROPOSAL; source H.R. 10044 · RAND · IMF|
5.22|And the moment to demand it is now|M|the ropes still in the crowd's hands: NOW|
5.23|Erik Brynjolfsson again|E|name card ERIK BRYNJOLFSSON|
K5||C|CLIP K5 Brynjolfsson (ERSATZ: quote card plate)|
5.24|Not automatically|E|the sheet does not sign itself: NOT AUTOMATIC|
5.25|It never did|M|the 1889 and 1918 sheets flash past: signed under pressure|
6.01|But maybe your doubt goes deeper|S|the crowd from behind, close, quiet|
6.02|Maybe it isn't about the people in power|M|the tower fades into the night|
6.03|It's about us|S|the crowd alone|
6.04|People want to stand above other people|M|figures climb on each other's shoulders: a pyramid of people|
6.05|Somebody always ends up on top|M|one figure stands on top|
6.06|So doesn't the good ending die|M|the top figure's long shadow falls over the good city: ?|MR
6.07|Part of that is true|E|HARD CUT (step rhyme): a stepped podium of ranks: TRUE (in part)|
6.08|People everywhere hunger for status|E|people climb the steps: STATUS|
6.09|Ranks aren't going away|E|the steps stay|
6.10|But before farming|E|a campfire circle of equals under the stars: BEFORE FARMING|
6.11|Not because nobody wanted to rule|M|one figure stands up taller than the rest|
6.12|Because the group wouldn't allow it|M|the circle turns toward him|
6.13|The anthropologist Christopher Boehm|E|name card CHRISTOPHER BOEHM · ANTHROPOLOGIST; 48 SOCIETIES as small marks|
6.14|When somebody played the big man|E|three beats: MOCKED · IGNORED · PUNISHED, the big man shrinks each time|*
6.15|Wanting to be on top is human|M|the big figure grows again|
6.16|So is cutting the top down to size|M|the circle cuts him down to everyone's height|
6.17|So the good future doesn't need|E|the ranks podium returns: A WORLD WITHOUT RANKS crossed out|
6.18|It needs two things|E|2 THINGS|
6.19|A floor nobody falls through|E|a gold floor under the lowest step: A FLOOR|
6.20|And power you can vote out|E|the top step stands on a lever with a ballot: VOTE OUT|
S.01|Go back to that street|W|the good street of 2050 returns under the orb|A
S.02|Twenty fifty, the good version|W|2050 sets in serif|
S.03|The quiet Monday|S|you on your doorstep, the child, neighbours|
S.04|Now you can see what it stands on|W|the camera sinks below the street: the street rests on huge sheets of paper|*
S.05|Not generosity|E|GENEROSITY crossed out|
S.06|Paper|E|PAPER|
S.07|A deal, signed while work was still needed|E|sheet 1 A DEAL, the signature draws|
S.08|A tax, rewritten|E|sheet 2 A TAX|
S.09|A law, passed while votes|E|sheet 3 A LAW, the stamp lands|
S.10|And the people in power|M|the tower top's figures|
S.11|They didn't let it happen|M|LET IT HAPPEN crossed out|
S.12|They signed|M|their pen signs|
S.13|Today, only the first pages exist|E|a stack of mostly blank pages, the first ones written|
S.14|A few contracts|E|contract pages|
S.15|A few state laws|E|state law pages (CALIFORNIA SB 53 · NEW YORK RAISE ACT)|
S.16|The rest is up to lawmakers|E|blank pages with three names: LAWMAKERS · COMPANIES · YOU|
S.17|The next time somebody promises|M|a promise bubble: EVERYONE RICH|
S.18|Is it in writing|E|the stamp IS IT IN WRITING? lands on the bubble|
S.19|They never shared because they were kind|M|the ropes in the crowd's hands, the tower|
S.20|They shared because they needed us|M|the ropes tighten|
S.21|And right now, they still do|M|STILL NEEDED|
S.22|This channel exists so that|M|the good city; the channel ring draws round the orb|
S.23|Want that too|M|the subscribe button rises|
S.24|Then subscribe|M|the button is pressed|
S.25|Want to learn how films like this are made|E|a film strip of this film's own frames: HOW THIS FILM IS MADE|
S.26|I will share my knowledge soon|E|SOON|
S.27|The waitlist is in the pinned comment|E|a pin: WAITLIST · PINNED COMMENT|
S.28|On that street, your granddaughter|S|the open gate (thumbnail B): an old figure and the granddaughter in the yellow coat walk toward the golden tree|
S.29|Tell her the truth|S|she looks up at him|
S.30|Nobody did|S|the gate stands open by itself, nobody at it|
S.31|We were needed|S|far behind: the crowd that held the ropes|
S.32|And we got it in writing|W|the light of the street shows the paper beneath it; pull back to the leitbild|
END||S|end picture 15 s: the good city under the orb (the left 60 % calm for the end cards; rings turn, windows breathe, the gate stands open)|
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
    lines = ["# Film 89 · shots (one row = one sentence = one picture) · generated by tools/shots89.py", '',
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
