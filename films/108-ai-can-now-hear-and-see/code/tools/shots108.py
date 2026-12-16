#!/usr/bin/env python3
"""Film 108 · rows (one row = one sentence = one picture) → data/rows.json + docs/shots.md.
   python3 tools/shots108.py [timing.json]   (default: audio/timing.json, else /tmp/claude-0/f108/audio/out/timing.json)
Each row anchors on a PHRASE (the first words of its sentence), never on seconds; film.mjs resolves the phrases in film order.
Rows flagged 'opt' may be missing (ersatz lines vs. real clips K1–K4): film.mjs drops them and the shots that start on them.
Type weights for the explainer share (REGELN §13.2): E 1 · M .5 · W/S/C 0."""
import json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__)); CODE = os.path.dirname(HERE)
TF = sys.argv[1] if len(sys.argv) > 1 else next(f for f in [os.path.join(CODE, 'audio/timing.json'), '/tmp/claude-0/f108/audio/out/timing.json'] if os.path.exists(f))
# id, phrase (first words of the sentence), type, shows (what the viewer sees, literally), flag ('A' anchor/leitbild, 'opt', '*' wow, 'P' post)
ROWS = [
 ('H.01', 'A.I. can now hear', 'W', 'THE LEITBILD (thumbnails A/C): night; a giant pen of gold light writes behind a long low wall (the page is hidden), gold sound rings rise over the wall; high left Astra\'s cyan eye opens; you tiny in the yellow coat', 'A'),
 ('H.02', 'A hand writes on', 'M', 'a desk at night, an amber hand writes with a pen; the sheet lies below the desk edge in the dark', ''),
 ('H.03', 'The camera never sees', 'E', 'a phone viewfinder frames only the hand; the page stays outside the frame: NOT IN THE PICTURE', ''),
 ('H.04', 'Only the hand, and', 'E', 'labels inside the frame: THE HAND · TOP OF THE PEN', ''),
 ('H.05', 'The A.I. hears the', 'E', 'the scratch of the pen rises as rings into the frame and becomes a cyan waveform: SCRATCH', ''),
 ('H.06', 'It watches the hand', 'E', 'cyan tracking dots follow the hand: MOTION', ''),
 ('H.07', 'Then it writes back:', 'E', 'Astra\'s answer types itself in cyan: Hello World; beside it the real post of @hqmank (Kai, 13 DEC 2026) slides in, his line marked', 'P'),
 ('H.08', 'Capital H.', 'E', 'the capital H gets a ring; on the post "Hello World" is marked', ''),
 ('H.09', 'Capital W.', 'E', 'the capital W gets a ring', ''),
 ('H.10', "You couldn't read that.", 'E', 'what the camera saw (hand only): YOU · ? (amber)', ''),
 ('H.11', 'It did.', 'E', 'A.I. · Hello World (cyan) lands beside it', ''),
 ('H.12', 'So what else can', 'W', 'the leitbild again, wider: the eye listens, the question in serif', 'A'),
 ('H.13', "This trick didn't come", 'E', 'a time line: LAUNCH 11 DEC 2026 (the makers\' launch, no handwriting in it)', ''),
 ('H.14', 'A user found it,', 'E', 'the line runs 9 hours to a dot: FIRST KNOWN POST: @techguyver · 9 H AFTER LAUNCH (no post text)', 'P'),
 ('H.15', 'Others repeated it.', 'E', 'two branches: REPEATED BY @hqmank · @_wangbooth', ''),
 ('H.16', 'It worked for them', 'E', 'cyan checks on both branches', ''),
 ('H.17', 'The machine came first.', 'S', 'the cyan eye arrives first over an empty paper scroll: WHAT IT CAN DO', ''),
 ('H.18', 'The list of what', 'S', 'tiny amber people write the first lines into the scroll, the list grows', ''),
 ('H.19', 'Within days, people got', 'E', 'flash: the real post @TrungTPhan (typing, keyboard out of frame), list line HEARS WHAT YOU TYPE', 'P'),
 ('H.20', 'To label Jimi Hendrix\'s', 'E', 'flash: the real post @gakonst (Hendrix annotated), list line LABELS A GUITAR, NOTE BY NOTE', 'P'),
 ('H.21', 'And to teach smart', 'E', 'flash: the real post @redp314, only "They don\'t even have a camera!" (the how stays open), list line GLASSES WITHOUT A CAMERA SEE HANDS', 'P'),
 ('1.01', "It's called G.P.T.", 'E', 'name card GPT-6.3 Astra · OPENAI, THE COMPANY BEHIND CHATGPT; the launch post of @OpenAI (11 DEC 2026), "can perceive motion and sound directly" marked', 'P'),
 ('1.02', 'Until now, when its', 'E', 'BEFORE: a recording is cut into a TRANSCRIPT and SINGLE FRAMES with gaps before it reaches the machine', ''),
 ('1.03', 'Astra takes in sound', 'E', 'NOW: sound and motion flow in unbroken, straight into the eye: SOUND + MOTION · DIRECTLY', ''),
 ('1.04', 'OpenAI, on launch day:', 'M', 'a 16:9 frame: OPENAI · LAUNCH VIDEO · 11 DEC 2026', ''),
 ('K1', None, 'C', 'CLIP K1 OpenAI launch video (full frame; placeholder plate while the footage is missing)', 'opt'),
 ('K1e', 'Astra can understand how', 'E', 'ERSATZ K1: three tracks SPEECH · SOUND · MOTION on one time line lock together: TOGETHER, OVER TIME', 'opt'),
 ('2.01', 'Say your car makes', 'S', 'chapter IT HEARS · thumbnail B: a car with the bonnet open on a night road, gold sound rings, you beside it', 'A'),
 ('2.02', 'Can Astra hear what\'s', 'S', 'the cyan eye opens over the road, the rings flow up into it', ''),
 ('2.03', 'A user on X', 'E', 'the real post of @atareh (13 DEC 2026, first line left out), AUDIO ONLY: a waveform, no picture', 'P'),
 ('2.04', 'According to the post,', 'E', 'a drive shaft in cyan wireframe, the outer joint glows: WORN OUTER CV JOINT · ACCORDING TO THE POST; marked in the post', ''),
 ('2.05', 'The head of a', 'E', 'GIOVANNI EGER · CAR-REPAIR SHOP, BRAZIL: three needs SEE THE CAR · TEST IT · READ ITS COMPUTER', ''),
 ('2.06', 'Call it a first', 'E', 'stamp A FIRST CLUE', ''),
 ('2.07', 'But a sound can', 'M', 'a single sound line runs through the night', ''),
 ('2.08', 'It can carry a', 'M', 'inside the wave four hidden dots glow: a secret', ''),
 ('2.09', 'Tech writer Trung Phan', 'E', 'the real post of @TrungTPhan (13 DEC 2026); a viewfinder frames hands, the keyboard below the frame', 'P'),
 ('2.10', 'Astra works out the', 'E', 'click marks rise from the keys and turn into cyan letters', ''),
 ('2.11', 'Then it comes to', 'E', 'the answer reaches •••••••• and stops: NOT SAID; marked in the post', ''),
 ('2.12', 'A good sign.', 'E', 'stamp A GOOD SIGN', ''),
 ('2.13', 'Not a guarantee.', 'E', 'second stamp NOT A GUARANTEE (amber)', ''),
 ('2.14', 'For now, mute your', 'M', 'a video call window, an amber hand mutes the mic: MUTE BEFORE YOU TYPE A PASSWORD', ''),
 ('2.15', 'The clicks can give', 'M', 'the key clicks stop at the muted mic', ''),
 ('2.16', 'It can also hear', 'S', 'a guitar of gold light, its sound hole sends rings', ''),
 ('2.17', 'Georgios Konstantopoulos has played', 'E', 'name card GEORGIOS KONSTANTOPOULOS, counter 22 YEARS ON GUITAR; his real post @gakonst (11 DEC 2026)', 'P'),
 ('2.18', 'One Jimi Hendrix song', 'E', 'LITTLE WING · JIMI HENDRIX: COUNTLESS HOURS (an hour tally)', ''),
 ('2.19', 'He gave Astra a', 'E', 'a live recording (waveform) flows into the eye: LIVE · ROYAL ALBERT HALL 1969', ''),
 ('2.20', 'It labeled the guitar,', 'E', 'a six-line tab, cyan note marks appear one by one: NOTE BY NOTE; marked in the post', ''),
 ('2.21', 'The song you never', 'S', 'you in the yellow coat with a guitar under a lamp, a phone glows cyan beside you', ''),
 ('3.01', 'What happens when it', 'W', 'chapter IT SEES: the eye opens wide', 'A'),
 ('3.02', 'Creator Audrey filmed her', 'M', 'a golfer (amber silhouette) swings, a phone films it; the swing arc traced', ''),
 ('3.03', "The first answer didn't", 'E', 'ANSWER 1: a grey bubble of general tips, it dims', ''),
 ('3.04', 'So she asked it', 'E', 'her prompt THINK LIKE A GOLF COACH', ''),
 ('K2', None, 'C', 'CLIP K2 Audrey (full frame; placeholder plate while the footage is missing)', 'opt'),
 ('K2e', 'The second answer picked', 'E', 'ERSATZ K2: the swing freezes, a cyan ring on the knee: ANSWER 2 · HER KNEE', 'opt'),
 ('3.05', 'Sometimes it sees more', 'W', 'a construction site at night from a drone, cranes, small workers in amber', ''),
 ('3.06', 'Business professor Ethan Mollick', 'E', 'the real post of @emollick (Wharton, 14 DEC 2026)', 'P'),
 ('3.07', 'To his surprise, it', 'M', 'cyan inset zooms pop open on spots of the site', ''),
 ('3.08', 'His verdict:', 'E', '"The visual understanding was impressively high." marked in his post', ''),
 ('3.09', 'This channel exists for', 'S', 'the leitbild at dusk: SO THAT SUPERINTELLIGENCE GOES WELL FOR EVERYBODY', ''),
 ('3.10', 'Want that too?', 'S', 'a gold ring forms', ''),
 ('3.11', 'Then subscribe.', 'S', 'SUBSCRIBE', ''),
 ('4.01', 'Seeing is one thing.', 'E', 'chapter IT BUILDS: the eye\'s rings become a blueprint grid', 'A'),
 ('4.02', 'Can it build, too?', 'E', 'the grid draws a house outline', ''),
 ('4.03', 'A.I. investor Justine Moore', 'E', 'the real post of @venturetwins (12 DEC 2026): a listing link becomes a walk-through (dotted path through a floor plan, sound on)', 'P'),
 ('4.04', 'She had tried that', 'E', 'a row of earlier models, each crossed', ''),
 ('4.05', 'Hours after this one', 'E', 'the last chip 6.3 lights: 9 H AFTER LAUNCH; "the only one to nail it" marked', ''),
 ('4.06', 'Streamer Max Blade had', 'M', 'a screen: a cyan wireframe fidget spinner turns: MAX BLADE · STREAMER', ''),
 ('4.07', 'Then the design left', 'M', 'the spinner lifts out of the screen into the room', ''),
 ('K3', None, 'C', 'CLIP K3 Max Blade (full frame; placeholder plate while the footage is missing)', 'opt'),
 ('K3e', 'He ran its design', 'M', 'ERSATZ K3: a 3D printer prints the spinner layer by layer (amber filament)', 'opt'),
 ('K3f', 'Twice.', 'M', 'ERSATZ K3: a second spinner: ×2', 'opt'),
 ('5.01', 'Can it find a', 'W', 'chapter IT DOESN\'T STOP: a dark sea, a ship\'s silhouette goes down: LOST TWICE?', 'A'),
 ('5.02', 'Developer Rohan Philip picked', 'E', 'a sea chart south of Ireland: SS VEDAMORE · SUNK 7 FEB 1917; the real post of @byrohanphilip (12 DEC 2026)', 'P'),
 ('5.03', 'Decades later, salvage crews', 'M', 'a salvage boat over the mark, crates rise: COPPER', ''),
 ('5.04', 'Then the wreck was', 'E', 'the mark fades: 1985: A SEARCH TEAM FAILED TO RELOCATE THE WRECK (his README)', ''),
 ('5.05', "Astra rebuilt Earth's magnetic", 'E', 'cyan field lines over the chart, the old position slides to an unidentified wreck: 18.44 KM → 1.26 KM', ''),
 ('5.06', 'It took about an', 'E', '~2.5 HOURS OF USAGE marked in the post', ''),
 ('5.07', 'He calls it the', 'E', 'README card: "leading surveyed candidate"', ''),
 ('5.08', 'Proof still needs a', 'E', 'README: "requires an identifying feature or a salvage record"', ''),
 ('5.09', 'So it may have', 'E', 'MAY HAVE FOUND (never "found")', ''),
 ('5.10', 'Then Vlad Marian gave', 'M', 'two steel arms with cyan joints and a memory card around a cube; the real post of @itsvladmarian (developer, 13 DEC 2026)', 'P'),
 ('5.11', 'Its first turn of', 'E', 'the first turn: 83 MIN', ''),
 ('5.12', 'It remembered what worked,', 'E', 'the cube solves face by face: ~25 HOURS', ''),
 ('5.13', 'Someone who knows how', 'E', 'an amber bar MINUTES beside the long cyan bar', ''),
 ('5.14', 'But he says it', 'E', 'NO ROBOT TRAINING · HE SAYS; second card $597 IN API CALLS', ''),
 ('6.01', 'So does it really', 'W', 'chapter BETTER THAN US?: a balance, the cyan eye on one side, you on the other', 'A'),
 ('6.02', 'At a few narrow', 'E', 'the scale tips on a narrow pan: NARROW TRICKS · IN PEOPLE\'S TESTS', ''),
 ('6.03', 'It read handwriting it', 'E', 'two tiles: HIDDEN HANDWRITING ✓ · HIDDEN KEYBOARD ✓', ''),
 ('6.04', "Most of us can't", 'E', 'US: ✗ ✗ (amber)', ''),
 ('6.05', 'Though so far, the', 'E', 'SO FAR: SHORT WORDS ONLY (Hello World, small)', ''),
 ('6.06', "And OpenAI's own help", 'E', 'the help page (cream paper): "can miss brief events, fast motion, or small text", each marked on its word', ''),
 ('6.07', 'It can even be', 'M', 'a match diagram that looks perfect: player dots, clean arrows', ''),
 ('6.08', 'Someone whose profile points', 'E', 'the real post of @TheMoustafa_ (11 DEC 2026), line OPENAI EMPLOYEE (PER HIS PROFILE)', 'P'),
 ('6.09', 'A viewer replied:', 'E', 'the real reply of @mathburritos, "incredibly convincing" marked', 'P'),
 ('6.10', 'The viewer pointed to', 'E', 'two arrows turn amber and dashed: NEVER HAPPENED', ''),
 ('6.11', 'The team at Every', 'M', 'EVERY · VIBE CHECK: tests on real work', ''),
 ('6.12', 'Their verdict:', 'M', 'the verdict card opens', ''),
 ('K4', None, 'C', 'CLIP K4 Every (full frame; placeholder plate while the footage is missing)', 'opt'),
 ('K4e', 'Astra is good.', 'E', 'ERSATZ K4: the article title "GPT-6.3 Astra is good." ✓', 'opt'),
 ('K4f', "That's still not enough.", 'E', 'ERSATZ K4: "That\'s still not enough."', 'opt'),
 ('K4g', 'They generally had to', 'E', 'ERSATZ K4: a person beside the machine tells it what to try next: NEXT → (their quote)', 'opt'),
 ('6.13', 'So yes: in some', 'E', 'two circles of light overlap: cyan IT · amber US', ''),
 ('6.14', 'In others, it still', 'E', 'the amber circle: STILL NEEDS US', ''),
 ('6.15', 'It catches what we', 'E', 'CATCHES WHAT WE MISS · MISSES WHAT WE\'D CATCH', ''),
 ('7.01', 'Back to our first', 'W', 'chapter WHAT WILL YOU FIND?: the leitbild, the question', 'A'),
 ('7.02', 'OpenAI itself asks: what', 'E', 'OpenAI\'s video description (cream paper): "What will you build now that your projects can see and hear?"', ''),
 ('7.03', 'People are already answering.', 'E', 'the real post of @redp314 in full (13 DEC 2026)', 'P'),
 ('7.04', 'Like those smart glasses', 'M', 'a pair of glasses, NO CAMERA', ''),
 ('7.05', 'Developer Paolo Rosson turned', 'M', 'two built-in buzzers and a microphone light up on the frame: = SONAR', ''),
 ('7.06', 'Now the glasses pick', 'M', 'echo rings leave the glasses, bounce off a hand and come back: LIKE A BAT', ''),
 ('7.07', 'No new hardware.', 'E', 'NO NEW HARDWARE', ''),
 ('7.08', 'Just code.', 'E', 'JUST CODE (cyan code lines)', ''),
 ('7.09', "That's the new era.", 'M', 'THE WOW: a vast night ocean; the uses of this film are small lit islands', '*'),
 ('7.10', 'Every new model opens', 'M', 'month marks along the top; with each new model a beam sweeps and new islands rise', ''),
 ('7.11', 'Many are still waiting', 'M', 'pull back: the ocean is huge and mostly dark: EVERY TRADE · EVERY HOBBY', '*'),
 ('7.12', 'And finding one can', 'M', 'you in a small boat with an amber lantern head for a dark spot: AN AFTERNOON', ''),
 ('7.13', 'Start with your own', 'M', 'your phone in your hand, screen on', ''),
 ('7.14', 'The noise in your', 'M', 'screen: the car with sound rings', ''),
 ('7.15', "The swing you can't", 'M', 'screen: the golf swing arc', ''),
 ('7.16', 'The song you never', 'M', 'screen: the guitar', ''),
 ('7.17', 'Film it.', 'M', 'REC; VIDEO UPLOAD: CHATGPT PLUS AND UP', ''),
 ('7.18', 'Ask what it notices.', 'M', 'the prompt WHAT DO YOU NOTICE?', ''),
 ('7.19', 'Then check with someone', 'M', 'an amber person who knows checks it ✓', ''),
 ('7.20', 'The machine came first.', 'S', 'the scroll WHAT IT CAN DO returns, now long and full', 'A'),
 ('7.21', 'The list of what', 'S', 'more lines keep appearing', ''),
 ('7.22', 'The next line could', 'S', 'an empty line at the bottom; you in the yellow coat hold the pen', ''),
 ('7.23', 'This channel exists so', 'S', 'the leitbild at dusk: SO THAT SUPERINTELLIGENCE GOES WELL FOR EVERYBODY', ''),
 ('7.24', 'Want that too?', 'S', 'a gold ring forms', ''),
 ('7.25', 'Then subscribe.', 'S', 'SUBSCRIBE', ''),
 ('7.26', 'Want to learn how', 'E', 'a quiet card HOW FILMS LIKE THIS ARE MADE', ''),
 ('7.27', 'I will share my', 'E', 'SOON', ''),
 ('7.28', 'The waitlist is in', 'E', 'The waitlist · IN THE PINNED COMMENT', ''),
 ('7.29', 'Hello World.', 'W', 'the leitbild finale: the gold pen writes behind the wall, the eye writes back Hello World in cyan in the sky', 'A'),
 ('7.30', 'The first words programmers', 'M', 'a tiny program line: print("Hello World") under it', ''),
 ('7.31', 'Now a computer heard', 'W', 'the rings reach the eye, the hand and the eye in one picture', 'A'),
 ('END', None, 'W', 'the quiet end picture (15 s): the leitbild at rest, room for the end screen', 'A'),
]
WEIGHT = {'E': 1, 'M': .5, 'W': 0, 'S': 0, 'C': 0}
norm = lambda s: re.sub(r'[^a-z0-9]', '', s.lower())

def main():
    T = json.load(open(TF)); ws = T['words']; dur = T['duration']
    clips = {c['id']: c for c in T.get('clips', []) if not c.get('under') and c.get('kind') not in ('card', 'quote', 'ersatz')}
    rows, after = [], -1
    for rid, ph, typ, shows, flag in ROWS:
        if rid == 'END': rows.append(dict(id=rid, phrase=None, type=typ, shows=shows, flag=flag, start=dur - 15)); continue
        if ph is None:
            c = clips.get(rid)
            if c: rows.append(dict(id=rid, phrase=None, type=typ, shows=shows, flag=flag, start=c['start'])); after = c['end']
            continue
        if re.match(r'^K\d[a-z]$', rid) and rid[:2] in clips: continue   # ersatz rows drop once the real clip is in
        q = [norm(x) for x in ph.split()]; hit = None
        for i in range(len(ws) - len(q) + 1):
            if ws[i]['s'] < after - 1e-3: continue
            if all((norm(ws[i + j]['w']) == p) if j < len(q) - 1 else norm(ws[i + j]['w']).startswith(p) for j, p in enumerate(q)): hit = ws[i]['s']; break
        if hit is None:
            if 'opt' in flag: continue
            raise SystemExit(f'row {rid}: phrase not found "{ph}" after {after:.2f}')
        rows.append(dict(id=rid, phrase=ph, type=typ, shows=shows, flag=flag, start=hit)); after = hit
    for i, r in enumerate(rows):
        r['dur'] = (rows[i + 1]['start'] if i + 1 < len(rows) else dur) - r['start']
    rows[0]['dur'] += rows[0]['start']; rows[0]['start'] = 0
    share = sum(WEIGHT[r['type']] * r['dur'] for r in rows) / dur * 100
    json.dump([dict(id=r[0], phrase=r[1], type=r[2], flag=r[4]) for r in ROWS], open(os.path.join(CODE, 'data/rows.json'), 'w'), indent=0)
    fmt = lambda s: f'{int(s // 60)}:{s % 60:04.1f}'
    out = [f'# Film 108 · shots (one row = one sentence = one picture) · generated by tools/shots108.py', '', f'Timing: `{os.path.relpath(TF, CODE) if TF.startswith(CODE) else TF}`', '',
           f'**Erklärgrafik-Anteil (E 1 · M .5 · W/S/C 0, per second): {share:.1f} %** (target 60–70 %) · rows {len(rows)} · film {dur:.1f} s', '',
           '| id | start | s | type | zeigt wörtlich | flag |', '|---|---|---|---|---|---|']
    for r in rows: out.append(f"| {r['id']} | {fmt(r['start'])} | {r['dur']:.1f} | {r['type']} | {r['shows']} | {r['flag']} |")
    open(os.path.join(CODE, 'docs/shots.md'), 'w').write('\n'.join(out) + '\n')
    print(f'rows {len(rows)} · explainer share {share:.1f} % · film {dur:.1f} s')

main()
