#!/usr/bin/env python3
"""Film 115 'Model 7 Just Made AI Discovery Exponential' · shot list, REGELN §13 (one picture per sentence, explainer share 60-70 %).
One row per VO sentence (clips and the end screen are rows too). Writes data/rows.json (read by film.mjs) and docs/shots.md (numbers on
the current timing file). The picture column ("zeigt wörtlich") and the type of each row come from data/beats.json, which
tools/beats115.mjs writes from the scenes themselves (scenes/c01 … c07: the shot that covers the row, its stage and the labels that
appear on that row), so the table can never drift from the film. Re-run after every timing change or row edit:
    python3 tools/shots115.py            # rows.json (+ shots.md if beats.json exists)
    node tools/beats115.mjs && python3 tools/shots115.py   # full table
Timing (first that exists): argv · $TIMING · code/audio/timing.json (the audio agent, real VO) · data/provisional_timing.json.
Types: E = EXPL (explainer graphic) · M = MIX (graphic on a scene object) · W = WELT (the leitbild: the gold curve over the night city,
thumbnail A; weight 0) · S = SZENE (place, human moment; weight 0) · C = CLIP. Weights (§13.2): E 1 · M .5 · W 0 · S 0 · C 0. Target 60-70 %.
Row format: id | phrase (first words of the sentence; searched sequentially after the previous row) | type (only clip rows) | flag
Flags: A = leitbild anchor · * = wow · MR = mid-roll: HARD picture cut right after this row · opt = row may be missing in the VO
(clip variant C1 … vs. ERSATZ variant C1e …: the audio agent keeps ONE of them; film.mjs drops shots whose row is not in the timing).
The lead-in sentence before each clip/quote ('A biologist at Anthropic …') is spoken in BOTH variants, so it is an ordinary row."""
import json, os, sys, re
HERE = os.path.dirname(os.path.abspath(__file__)); CODE = os.path.dirname(HERE)
def ok(f):
    try: return any(w['w'].lower().startswith('conjecture') for w in json.load(open(f))['words'])
    except Exception: return False
CANDS = sys.argv[1:2] + [os.environ.get('TIMING', ''), CODE + '/audio/timing.json', CODE + '/data/provisional_timing.json']
TF = next((f for f in CANDS if f and os.path.exists(f) and ok(f)), None)
R = r"""
H.01|In a matter of||A
H.02|Hidden in DNA.||
H.03|Things no scientist had||
H.04|Its name is Model||
H.05|And you cannot even||
H.06|Its maker keeps it||
H.07|And the number is||
H.08|The curve is.||
H.09|Each new model finds||
H.10|Not a little more.||
H.11|The line bends upward,||
H.12|Across six models, about||*
H.13|At the very top||
H.14|Anyone can be a||
H.15|Machines like it are||
H.16|Out came tens of||
H.17|Far more than any||
H.18|So a first list||
H.19|Open to everyone.||
H.20|Including you. Just||
H.21|Just bring a laptop||
H.22|So can you really||
H.23|A product manager in||
H.24|Astronomy is his hobby.||
H.25|With a machine's help,||
H.26|A single signal stood||
H.27|A possible planet, a||
H.28|The professionals' software had||
H.29|He did not.||
H.30|Maybe the next discovery||
H.31|Maybe it needs a||
H.32|But between a question||
H.33|A title. Time.||
H.34|Time. Tools.||
H.35|Tools. A laboratory.||
H.36|A laboratory. Right||
H.37|Right now, all four||
H.38|And the last one||
1.01|The first lock.||
1.02|The title. Would||
1.03|Would anyone take you||
1.04|Stay with that product||
1.05|His name is Pavel||
1.06|He pointed several machines||
1.07|More than a hundred||
1.08|The machines wrote the||
1.09|They came back with||
1.10|A world whose year||
1.11|Then Rabtsevich did the||
1.12|He doubted his own||
1.13|He published it with||
1.14|And he gave himself||
1.15|"Models agreeing with each||
1.16|This autumn, the telescope||
1.17|The answer is not||
1.18|But an astronomer at||
1.19|And if the planet||MR
1.20|He has a clear||
1.21|"The research itself was||
1.22|The machines did the||
1.23|The question was his.||
1.24|It could have been||
1.25|A possible planet can||
1.26|Mathematics is harsher.||
1.27|There, a claim is||
1.28|And it has a||
1.29|The sausage conjecture.||
1.30|It asks how to||
1.31|In higher dimensions, the||
1.32|A sausage. Part||
1.33|Part of it had||
1.34|The rest stayed open.||
1.35|This year, a man||
1.36|He says of himself||
1.37|Over a few months,||
1.38|A hundred and sixteen||
1.39|Then a second program||
1.40|But read his own||
1.41|He has not verified||
1.42|And no human mathematician||
1.43|That is the new||
1.44|Thomas Bloom, who runs||
1.45|"But no human has||
1.46|And still the lock||
1.47|Those famous problems are||
1.48|Most of the new||
1.49|So why keep any||
1.50|Because of what happened||
1.51|An artificial intelligence researcher||
1.52|He announced a new||
1.53|The ancient site was||
1.54|It just wasn't new.||
1.55|It had been published||
1.56|The reply from the||
1.57|"This is why peer||
1.58|So is the first||
1.59|Yes. But look||
1.60|But look at what||
1.61|A question of their||
1.62|Data that anyone can||
1.63|And a check from||
1.64|Do those three things,||
1.65|No title required.||
1.66|One lock open.||
1.67|But one person with||
1.68|What happens when thousands||MR
2.01|The second lock.||
2.02|Time. Discovery was||
2.03|Discovery was slow.||
2.04|How slow? A||
2.05|A biologist at Anthropic,||
C1||C|opt
C1e|"It could take an|E|opt
2.08|One gene. One doctorate.||
2.09|One doctorate. That||
2.10|That was the exchange||
2.11|This autumn, his company||
2.12|It sent teams of||
2.13|An agent is a||
2.14|Their brief: find "anything||
2.15|One of their methods||
2.16|No specialist software.||
2.17|The machine reads raw||
2.18|The team compares it||
2.19|In under three months,||
2.20|Tens of thousands looked||
2.21|A first selection now||
2.22|Its name is Claude||
2.23|A conjecture is a||
2.24|How much is that?||
2.25|By the company's own||
2.26|Now the head of||
C3||C|opt
C3e|"now we wake up|E|opt
2.28|Hundreds. Before breakfast.||
2.29|Before breakfast. And||
2.30|And seventeen researchers to||
2.31|Those are the company's||
2.32|Why so many, and||
2.33|Partway through the search,||
2.34|Model Seven. This||
2.35|This channel has covered||
2.36|Of the two hundred||
2.37|Remember the curve from||A
2.38|Here it is.||
2.39|The company's own chart||
2.40|With each stronger model,||
2.41|Not straight. Exponential.||
2.42|Exponential. At the||
2.43|At the top: Model||
2.44|For the same work,||*
2.45|And a single machine||
2.46|But read the label.||
2.47|It counts leads.||
2.48|Not discoveries. An||
2.49|An essay this summer||
2.50|They make ideas abundant||
2.51|But to knock an||
2.52|A bench. Trained||
2.53|Trained hands. In||
2.54|In the essay's words,||
2.55|The team's own paper||
2.56|Ideas just got cheap.||
2.57|Checking them did not.||
2.58|And biology is not||
2.59|This October, another artificial||
2.60|The mathematician Terence Tao||
2.61|That same month, he||
C11||C|opt
C11e|"we are transitioning from|E|opt
2.63|From scarcity to abundance.||
2.64|He is talking about||
2.65|But it is the||
2.66|It cannot test its||
2.67|So it put the||
2.68|And it offered up||
2.69|So the second lock||
2.70|The waiting has not||
2.71|It has moved, from||
2.72|And for you, the||
2.73|A strong lead used||
2.74|Now two hundred and||
2.75|Two locks open.||
2.76|And some of what||
2.77|So what did the||MR
3.01|The third lock.||
3.02|The tool. Knowing||
3.03|Knowing where to look,||
3.04|For most people, this||
3.05|Until now. The||
3.06|The catalog is free||
3.07|Beside it sits a||
3.08|A free account is||
3.09|So open the catalog.||
3.10|And as the entries||
3.11|Because no laboratory can||
3.12|Start with a kitchen||
3.13|Fridge. It is||
3.14|It is the name||
3.15|They aim a bit||
3.16|The machine predicted how||
3.17|The very first experiment||
3.18|It has not been||
3.19|Next, an enzyme from||
3.20|For more than fifty||
3.21|The machine guessed: it||
3.22|A first lab test||
3.23|Corals carry DNA scissors||
3.24|What for is still||
3.25|And in animals from||
3.26|Never described in animals||
3.27|Those four have a||
3.28|And here is the||
3.29|Three of the four||*
3.30|The six boldest ideas||
3.31|None of them has||
3.32|The lab is falling||
3.33|And those four are||
3.34|The rest is untested.||
3.35|And stranger. Life||
3.36|Life reads its code||
3.37|In some viruses, the||
3.38|Sharks have only a||
3.39|The machine suspects hundreds,||
3.40|A lab at the||
3.41|And one idea comes||
3.42|After a virus attack,||
3.43|Even more speculatively, that||
3.44|An idea. Untested.||
3.45|Untested. So which||
3.46|So which one did||
3.47|Hold on to it.||
3.48|And none of this||
3.49|The data was public||
3.50|A door that opens||
3.51|That is why this||
3.52|Want that too?||
3.53|Then subscribe. Want||
3.54|Want to learn how||
3.55|I will share my||
3.56|The waitlist is in||
3.57|Public data. So||
3.58|So why did no||
3.59|No person could read||
3.60|And there is a||
3.61|The machines wander.||
3.62|One agent set out||
3.63|On the way, it||
3.64|It had happened before,||
3.65|That detour led to||
3.66|Its head tells it||
C2||C|opt
C2e|"it was told to|E|opt
3.68|Call it curiosity, but||
3.69|The team says that||
3.70|Luck. When they||
3.71|When they repeated the||
3.72|Newer ones: ninety-five.||
3.73|Luck had become routine.||
3.74|So the third lock||
3.75|Public data, free tools.||
3.76|With one catch.||
3.77|In-house models like Model||
3.78|Very few outside scientists||
3.79|Three locks open.||
3.80|But notice where each||
3.81|Inside the company that||
3.82|So can any of||MR
4.01|The fourth lock.||
4.02|The laboratory. This||
4.03|This lock is different.||
4.04|It is the one||
4.05|It turns a guess||
4.06|And how it opens||
4.07|Somebody tests the guess.||
4.08|Somebody with nothing to||
4.09|And the result goes||
4.10|Hold the catalog against||
4.11|The head of the||
C4||C|opt
C4e|"they're not scientific discoveries.|E|opt
4.15|The honest count.||
4.16|Two hundred and sixty-six||
4.17|Four: backed by a||
4.18|No independent repeat has||
4.19|And every author of||
4.20|The company itself says||
4.21|And the lab is||
4.22|The key experiment on||
4.23|The whole test took||
4.24|The lab sets the||
4.25|Then there is the||
4.26|A scientist at the||
4.27|That word, narrative, matters.||
4.28|Days before the catalog||
4.29|"There is a flurry||
4.30|His company had the||
4.31|Finds like these, CNN||
4.32|So read the terms.||
4.33|The money goes to||
4.34|To receive it, a||
4.35|The first year is||
4.36|Funded labs keep their||
4.37|But the company has||
4.38|And since October, it||
4.39|So here is what||
4.40|The leads are worth||
4.41|The proof is still||
4.42|And the invitation is||
4.43|Which leaves the question||
4.44|If checking is the||MR
5.01|Checking is the new gold.||
5.02|Four entries have a||
5.03|Tens of thousands of||
5.04|And for now, one||
5.05|That is no villain's||
5.06|It is what happens||
5.07|And the entry you||
5.08|Whether it ever reaches||
5.09|So what would it||
5.10|Three things. First,||
5.11|First, testing money that||
5.12|Public money. Foundation||
5.13|Foundation money. The||
5.14|The company's own paper||
5.15|Mathematics has the same||
5.16|Remember the mathematician Terence||
5.17|Of some three hundred||
5.18|Here is how he||
C12||C|opt
C12e|"we have this pile|E|opt
5.20|Good work and rubbish,||
5.21|A mathematician can at||
5.22|A biologist needs a||
5.23|And that money has||
5.24|On the very day||
5.25|Another tech giant, yes.||
5.26|But a second purse.||
5.27|The objection is fair:||
5.28|Because whoever pays decides||
5.29|Second, every result in||
5.30|Failures included. Today||
5.31|Today the company only||
5.32|It should be a||
5.33|The scientist who answered||
5.34|"We need other people||
5.35|And what a machine||
5.36|That question needs a||
5.37|Third, access without a||
5.38|Almost half of each||
5.39|It is a voucher,||
5.40|A free year and||
5.41|But the gate belongs||
5.42|The scientist at the||
5.43|So the grant should||
5.44|And outside scientists should||
5.45|To be fair, the||
5.46|Hold the company to||
5.47|That is the work||
5.48|But what can one||MR
6.01|More than you might||
6.02|You would be joining||
6.03|Most of the comets||
6.04|On a single platform,||
6.05|So, tonight, from your||
6.06|For the first three||
6.07|Open the catalog.||
6.08|Anyone is welcome to||
6.09|Search the protein library||
6.10|If something catches your||
6.11|Or pick a field||
6.12|The Minor Planet Center||
6.13|The list of open||
6.14|Hundreds were still open||
6.15|Then bring the one||
6.16|A question of your||
6.17|And when you think||
6.18|Call it a candidate.||
6.19|Never count agreeing machines||
6.20|Publish it so that||
6.21|Then add the lesson||
6.22|Search what is already||
6.23|Each rule protects you||
6.24|Yourself. So can||
6.25|So can anyone be||
6.26|To ask, to search,||
6.27|Three locks are open.||
6.28|The fourth is half||
6.29|A guess becomes a||
6.30|And whoever pays for||
6.31|For this catalog, that||
6.32|Whether that key gets||
6.33|By who else pays.||
6.34|And by whether the||
6.35|The machines can deliver||
6.36|A researcher at King's||
6.37|"The questions worth asking||
6.38|They come from us,||
6.39|And Model Seven is||A
6.40|Each new one has||
6.41|The next is already||
6.42|The next discovery won't||
6.43|It will need a||
6.44|This channel exists so||
6.45|Want that too?||
6.46|Then subscribe. Want||
6.47|Want to learn how||
6.48|I will share my||
6.49|The waitlist is in||
6.50|The door has never||A
6.51|It's your turn.||
END||S|
"""
rows = []
for l in R.strip().splitlines():
    p = l.split('|') + ['', '']
    rows.append({'id': p[0], 'phrase': p[1], 'type': p[2], 'flag': p[3].strip()})
json.dump(rows, open(CODE + '/data/rows.json', 'w'), indent=0)
BEATS = {}
try: BEATS = json.load(open(CODE + '/data/beats.json'))
except Exception: pass
if TF:
    T = json.load(open(TF)); ws = T['words']
    norm = lambda s: re.sub(r'[^a-z0-9]', '', s.lower())
    clips = {c['id']: c for c in T.get('clips', []) if c.get('kind') == 'clip' and not c.get('under')}
    after = -1; times = {}
    for r in rows:
        if r['id'] in clips: times[r['id']] = clips[r['id']]['start']; after = clips[r['id']]['end']; continue
        if r['id'] == 'END': times['END'] = T['duration'] - 15; continue
        if not r['phrase']: continue
        q = [norm(x) for x in r['phrase'].split()]; hit = None
        for i in range(len(ws) - len(q) + 1):
            if ws[i]['s'] < after - 1e-3: continue
            if all((norm(ws[i + j]['w']) == p) if j < len(q) - 1 else norm(ws[i + j]['w']).startswith(p) for j, p in enumerate(q)): hit = ws[i]['s']; break
        if hit is None:
            if 'opt' in r['flag']: continue
            raise SystemExit(f"row {r['id']}: phrase not found: {r['phrase']}")
        times[r['id']] = hit; after = hit
    live = [r for r in rows if r['id'] in times]
    sent = {}
    for r in live:   # the sentence of each row (for the table)
        a = times[r['id']]; sent[r['id']] = ''
    Wt = {'E': 1, 'M': .5, 'W': 0, 'S': 0, 'C': 0}; tot = acc = 0
    lines = ['# Film 115 · shots (one row = one sentence = one picture) · generated by tools/shots115.py', '',
             f'Timing: `{os.path.relpath(TF, CODE)}`' + (' (PROVISIONAL)' if T.get('provisional') else '') + ' · picture column from `data/beats.json` (tools/beats115.mjs, read out of the scenes)', '']
    body = []; seen = {}
    for i, r in enumerate(live):
        a = times[r['id']]; b = times[live[i + 1]['id']] if i + 1 < len(live) else T['duration']; d = b - a
        bt = BEATS.get(r['id'], {}); ty = r['type'] or bt.get('type', '?'); tot += d; acc += Wt.get(ty, 0) * d
        shows = bt.get('shows', ''); stage = bt.get('shot', '')
        new = 'neu' if stage and stage not in seen else ('Beat' if stage else '')
        seen[stage] = 1
        body.append(f"| {r['id']} | {int(a // 60)}:{a % 60:04.1f} | {d:.1f} | {ty} | {stage} | {shows} | {new} | {r['flag']} |")
    lines.append(f'**Erklärgrafik-Anteil (E 1 · M .5 · W/S/C 0, per second): {100 * acc / tot:.1f} %** (target 60–70 %) · rows {len(live)} · film {T["duration"]:.1f} s')
    lines += ['', '| id | start | s | type | shot | zeigt wörtlich | Motiv neu? | flag |', '|---|---|---|---|---|---|---|---|'] + body
    open(CODE + '/docs/shots.md', 'w').write('\n'.join(lines) + '\n')
    print(f'{TF}: share {100 * acc / tot:.1f} %, {len(live)} rows, duration {T["duration"]:.1f}' + ('' if BEATS else ' (no beats.json yet: run node tools/beats115.mjs)'))
else:
    print('no timing file yet: rows.json written only')
