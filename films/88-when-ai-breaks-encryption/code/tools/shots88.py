#!/usr/bin/env python3
"""Film 88 'When AI Breaks Encryption, No One's Safe' · shot list, REGELN §13 (one picture per sentence, explainer share 60-70 %).
One row per sentence (clips and the end screen are rows too). Writes docs/shots.md with the numbers computed on the timing file and
data/rows.json (read by film.mjs). Re-run after every timing change or row edit:  python3 tools/shots88.py [timing.json]
Timing (first that exists): argv · $TIMING · code/audio/timing.json (the audio agent, real VO) · <ROOT>audio/timing.json ·
data/provisional_timing.json (tools/provisional_timing.py from vo-vN.txt).
Types: S = SCENE (a place, feeling) · M = MIX (graphic / type ON a scene object: the phone, the hall of locks) · E = EXPL (pure explainer
graphic on the night ground) · C = CLIP. Weights (§13.2): E 1 · M .5 · S 0 · C 0. Target 60-70 %+.
Row format: id | phrase (first words of the sentence; found sequentially after the previous row) | type | shows literally | new motif (y / n = beat)
| carrier → next (an element of THIS picture that turns into a form of the next, §13.5a) | flag (A = leitbild anchor: THE BIG LOCK + you, * = wow of the chunk, MR = mid-roll point: picture cut right after this row)."""
import json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__)); CODE = os.path.dirname(HERE)
ROOT = os.environ.get('F88ROOT', '/mnt/project-files/scenario/film-88-rsa/').rstrip('/') + '/'
def ok(f):
    try: return any('encryption' in w['w'].lower() for w in json.load(open(f))['words'])
    except Exception: return False
CANDS = [a for a in sys.argv[1:2]] + [os.environ.get('TIMING', ''), CODE + '/audio/timing.json', ROOT + 'audio/timing.json', CODE + '/data/provisional_timing.json']
TF = next(f for f in CANDS if f and os.path.exists(f) and ok(f))
R = r"""
H.01|When A.I. breaks|M|THE HALL OF LOCKS (anchor = thumbnail motif): a night-blue hall, rows of hanging padlocks, a vault-size lock at the back, you tiny in the yellow coat. On "breaks" every shackle springs open, front to back, the big one last. Type: EVERY LOCK OPENS. Tag from second 0: SCENARIO · IF THE LOCK BREAKS|y|the big lock's keyhole opens into the phone screen|A *
H.02|On that day|M|YOUR PHONE in your hand: the bank login page builds (bank name, two fields, LOG IN)|y|the phone stays|
H.03|The address is right|M|beat: the address bar lights up: https://www.yourbank.com|n|the address bar|
H.04|The padlock is there|M|beat: the small padlock icon in the address bar lights gold and pulses once|n|the padlock icon|
H.05|And the page is|M|the whole page tips backwards like a stage flat (hinge at the bottom); behind it: nothing, a cold empty screen; stamp FAKE in crimson|y|the empty screen|
H.06|Your phone installs|M|same phone: SYSTEM UPDATE, the progress bar runs through|y|the bar|
H.07|It passes every|M|beat: three check rows tick (SIGNATURE · SOURCE · INTEGRITY), a gold seal VERIFIED|n|the seal|
H.08|And it is malware|M|a dark shape slips out from under the seal down into the device; the seal turns crimson|y|the dark shape|
H.09|And your old messages|M|same phone: old message bubbles, each with a small lock; behind the phone a store of their COPIES (COPIED · YEARS AGO); the copies' locks fall off, the grey lines become readable text|y|a fallen copy becomes the first post card|
H.10|Last weekend|E|the tag flips hard SCENARIO → LAST WEEKEND · 29 NOV 2026: a wave of post cards sweeps across the big lock ("an AI lab broke RSA?"), a rubber stamp RUMOR lands on them|y|the top card becomes the document|
H.11|Then, this Wednesday|E|tag → OFFICIAL · 2 DEC 2026: the government statement as a DOCUMENT (WHITE HOUSE ONCD · NSA · CISA); RUMOR drops off, STATEMENT; the line "discoveries that impact the security of some cryptography currently in use" is marked gold as it is spoken|y|the marked line shrinks into the phone's balance line|
H.12|So is the lock|M|back on your phone: the banking app, your balance, the small lock next to it; the camera pushes in on the lock; type STILL SHUT?|y|the small lock grows into the big lock|
H.13|For today, yes|E|THE BIG LOCK close up, the shackle sits firm (a short pull, it holds); a dial hand starts to run on "For today"|y|the lock|
H.14|No key of the kind|E|read-out beside the lock: NO KEY PUBLICLY BROKEN · AS OF 3 DEC 2026|y|the read-out line|
H.15|And the same government|E|the quote in the original wording: "do not present an immediate and widespread threat" · ONCD · NSA · CISA|y|the quote's rule becomes the document edge|
H.16|But the same day|E|the two-sentence JOINT STATEMENT as a document; above it eight name plates in alphabetical order (AMAZON · ANTHROPIC · APPLE · CLOUDFLARE · GOOGLE · MICROSOFT · OPENAI · ORACLE), the four spoken ones light up on their word; marked: "accelerate the migration as soon as possible"; tag JOINT STATEMENT · 2 DEC 2026|y|the eight plates become eight locks of the first row|
H.17|No broken key|E|beat: the eight plates and the read-out NO KEY PUBLICLY BROKEN stand together for a moment|n|the eight plates become eight locks of the first row|
H.18|And still, Washington|M|the hall again: on the first row the shackles are exchanged (old brass out, new pale steel in), row after row; type CHANGE THE LOCKS|y|the row of locks|
H.19|And one discovery|M|between the locks a sealed folder lies in a cone of light: ONE DISCOVERY · STILL SECRET|y|the folder's seal|
H.20|So the real question|M|the camera travels along the row to the big lock at the back; the dial hand still runs; type WHAT DID THE MACHINES FIND?|y|the dial|
H.21|And whether the new|M|beat: second line IN TIME?; the big lock still old|n|the big lock shrinks to ONE old lock (c02)|
1.01|The old locks do two|E|ONE OLD LOCK in the centre; two chains hang from it, left and right; TWO JOBS, EVERY DAY|y|the chains|
1.02|They keep your secrets|E|left chain: a sealed envelope, SECRET|y|the lock|
1.03|And they prove|E|right chain: a bank sign with a gold tick (PROOF) next to an identical sign without one|y|the lock|
1.04|Break them, and both|M|the shackle springs open: both chains drop at once|y|the falling chains|
1.05|What was copied|M|left: the envelope opens, the letter is readable; the hook's message copies return small|y|the envelope|
1.06|And the fake bank page|M|right: the tick vanishes, real and fake sign are indistinguishable; the hook's page and update return small; tag SCENARIO|y|the two signs become two locks|
1.07|There are two kinds|E|TWO OLD LOCKS side by side, visibly different builds|y|the first lock|
1.08|The best known|E|RSA is embossed into the first lock's body; a grid of ten website tiles, six carry the old lock: MORE THAN HALF OF THE BIG WEBSITES (source line small: study, Aug 2026, ~60 % of certificates)|y|the grid tiles|
1.09|The second goes|E|the second lock: an elliptic curve is engraved on its body, ELLIPTIC CURVES|y|the two locks|
1.10|Both rest on|E|both locks turn transparent: inside each the same part, a one-way gate|y|the gate|
1.11|Take R.S.A.|E|beat: the RSA lock moves to the centre, its body opens into the number stage|n|the lock body|
1.12|Multiply two enormous|E|two very long digit ribbons (PRIME × PRIME) flow together like two colours into a third, giant number; arrow → EASY · AN INSTANT|y|the giant number|
1.13|Now go backwards|E|the arrow turns round: a search beam scans along the giant number for the two ribbons|y|the beam|
1.14|In practice, that way|E|the beam finds nothing, a gate drops: PRACTICALLY IMPOSSIBLE|y|the gate|
1.15|And yet, nobody|M|a proof sheet with an empty box where the last line should be: NEVER PROVEN|y|the sheet becomes the plinth|
1.16|Much of the internet's|M|the lights of a night city (the internet) rest on ONE narrow plinth: ASSUMED · NEVER PROVEN; you stand small beside it|y|the plinth|*
1.17|For anyone|M|beat: the plinth holds; slow push|n|the plinth stretches into the scale|
1.18|So how close|E|THE SCALE: the marker far down, the big lock high up, a gold ? between|y|HARD CUT (mid-roll) on the marker|MR
2.01|For six years|E|THE LADDER: the marker at 829 · RSA-250 · 829 BITS · FEB 2020; a calendar flips 2020 → 2026, the marker does not move|y|the marker|
2.02|Then, early this September|E|the marker jumps to 862: RSA-260 · 862 BITS · EARLY SEPT 2026 · ERIC LU (COGNITION) · SOFTWARE BUILT WITH AI AGENT DEVIN|y|the marker|
2.03|Within sixteen days|E|the marker jumps again to 896; a day counter stops at 16|y|the marker|
2.04|This time at|E|beat: label 19 SEPT 2026 · ANTHROPIC|n|the label|
2.05|Steve Weis worked|E|name card STEVE WEIS next to the machine disc CLAUDE (cyan rings)|y|the disc|
2.06|The machine rewrote|E|code lines rewrite themselves, line by line (CPU → GPU)|y|the code lines become rows of cards|
2.07|Then it ran on|M|a dark data hall: rows of graphics cards light up one after another (UP TO 2,048 IDLE GPUS · ~30 GPU-YEARS); then a shackle springs open|y|the open shackle|
2.08|Six years of nothing|E|two bars: one very long (6 YEARS)|y|the long bar|
2.09|Then sixteen days|E|beat: under it a tiny one (16 DAYS)|n|the tiny bar becomes the marker|
2.10|But this was no new|E|label on the marker: NO NEW MATH|y|the marker|
2.11|It was raw|E|COMPUTE + ENGINEERING: two signs add up at the marker|y|the marker|
2.12|And the climb|E|the camera rides up the scale: two short rungs at the bottom (829 → 896), above them a wall that gets steeper; 1024 · OUTDATED; 2048 · YOUR BANK'S LOCK · MORE THAN 1,100 BITS TO GO|y|the lock at 2048|*
2.13|The record-holder|E|the name plate STEVE WEIS · ANTHROPIC opens into the clip plate, the scale stays small|y|the plate|
C1||C|CLIP C1 Steve Weis (or quote card in the same slot): the record "does not impact the security of deployed RSA-2048 keys" · STEVE WEIS · ANTHROPIC · 2026 · ORIGINAL FOOTAGE|y|the plate folds back onto the scale|
2.14|His record does not|E|the big lock at 2048, untouched; the marker stays far below|y|the gap|A
2.15|So if force|M|the scale stays; in front of it the two documents of the hook (STATEMENT, JOINT STATEMENT) slide in; type WARNING ABOUT WHAT?|y|the wall|
3.01|Not about force|E|FORCE: a ram hits the wall and bounces off|y|the ram|
3.01b|Force was never|E|beat: the label FORCE dims, the ram sinks away|n|the wall|
3.02|The bet is that|E|beside the steep wall a thin, so far invisible side path is drawn in|y|the path|
3.03|And a shortcut|E|beat: label A SHORTCUT = AN IDEA|n|the path's foot|
3.04|This year, machines|M|the machine disc (cyan rings) lights at the foot of the path; its light runs a stretch up the path|y|the disc|
3.05|In July, Anthropic|E|ONE lock of a different build, clearly apart from the phone's locks: HAWK · NEW POST-QUANTUM SIGNATURE DESIGN · ANTHROPIC, 28 JULY 2026|y|the lock|
3.06|Its smallest version|E|a step counter falls from 2^64 to 2^38; price tag ~$100,000 COMPUTE|y|the counter|
3.07|So when the rumor|E|the rumor wave returns: post cards sweep in, "AN AI LAB PICKED THE OLD LOCK?"|y|one card|
3.08|Elon Musk|E|the card of ELON MUSK · RUNS A RIVAL AI COMPANY · 29 NOV 2026: "I've heard this from a few people."|y|the card|
3.09|No lab|E|under it an empty field: LAB · —|y|the field|
3.10|No proof|E|beat: a second empty field: PROOF · —|n|the field becomes the plate|
3.11|Days earlier|E|name plate SCOTT AARONSON · UNIVERSITY OF TEXAS AT AUSTIN · 26 NOV 2026 opens into the clip plate|y|the plate|
C2||C|CLIP C2 Scott Aaronson (or quote card): "A rumor is a rumor is a rumor." · ORIGINAL FOOTAGE|y|the plate dims into the lamp|
3.12|But something real|E|the rumor cards blow away; a lamp cone comes on|y|the cone|
3.13|On Monday|E|in the light: four booklets on a table; calendar leaf MONDAY · 30 NOV 2026|y|the booklets|
3.14|Anthropic published|E|the public repository as a plate: anthropics/formal-math · LATTICES · FOUR PAPERS|y|the plate|
3.15|According to the lab|E|marked: "discovered by an internal research Claude model"; beside it a proof runs line by line through a checker, every line gets a tick|y|the last tick|
3.16|It does not touch|E|the old lock steps back, untouched|y|the lock|
3.17|It goes after|E|THE LATTICE: a grid of points, the NEW lock grows out of it; a thin line looks for a way through the lattice|y|the line|*
3.18|So can it open|E|beat: the line reaches the new lock; a ?|n|the ?|
3.19|Twenty-one of the world's|E|the group's statement as a document (CIRG · STATEMENT NO. 1 · 30 NOV 2026), 21 signature marks; NOT EVEN CLOSE|y|the document|
3.20|It needs a large|E|a large quantum computer (the hanging chandelier of rings) stands in the way: NEEDS A LARGE QUANTUM COMPUTER|y|the rings|
3.21|And even then|E|the drawn way to the lock runs once across a galaxy; marked: "the scale of the new attack is galactic"|y|the spiral|
3.22|But they also|E|two curves over growing lock size: EXPECTED (steep), AGAINST THIS ATTACK (flat); small: "reasonable to expect that the attack will be improved in the near future"|y|the curves' sheet|
3.23|That is the discovery|E|TWO FOLDERS on a table. The left one open, four papers, stamp PUBLISHED · 30 NOV|y|the light cone|
3.24|It is not the only|E|the light cone wanders to the right folder: closed, sealed, stamp NOT PUBLISHED|y|HARD CUT (mid-roll) on the seal|MR
3.25|The American statement|E|the US statement again, "currently in use" marked; every place a name could stand is an empty box|y|the document|
3.26|But a day later|E|a second document slides over it: UK · NATIONAL CYBER SECURITY CENTRE · 3 DEC 2026|y|the header|
3.27|Its technology chief|E|quote card OLLIE WHITEHOUSE · CTO, UK NCSC: the words appear as spoken; NEW · VALID stay lit (source: The Record / The Register)|y|the card|
3.28|Not the published|E|small under the left folder: "not in the same ballpark"; an arrow to the right folder: LOCKS IN USE TODAY|y|the arrow|
3.29|And he added|E|big: "There is no immediate threat."|y|the line|
3.29b|Ordinary people|E|under it a small bank-account line with a calm lock: SHOULD NOT WORRY ABOUT THEIR BANK ACCOUNTS (reported)|y|the lock|
3.30|So there are two|E|the two folders side by side|y|the folders|
3.31|One is public|E|beat: left line PUBLIC · "galactic" · NEW LOCKS · ON PAPER|n|the folders|
3.32|One is secret|E|beat: right line SECRET · "valid" · LOCKS IN USE TODAY|n|the sealed folder opens into the list|
3.33|What it can do|E|a list, each line ends in an empty field: WHAT IT DOES · —|y|the list|
3.34|Whether it needs|E|beat: QUANTUM COMPUTER NEEDED · —|n|the list|
3.35|Which lab|E|beat: WHICH LAB · —|n|the list|
3.36|And nobody has shown|E|beat: BROKEN KEY SHOWN · NONE|n|the last field|
3.37|Matthew Prince|E|name card MATTHEW PRINCE · CEO, CLOUDFLARE · SIGNED THE JOINT STATEMENT; tag BRIEFED|y|the card|
3.38|Asked what is|E|quote card (reported, CNBC): "Assume anything that uses RSA or elliptic curve cryptography."|y|the two terms|
3.39|Both old locks|E|the two old locks of station 1 light up under the two terms|y|the locks|
3.40|A precaution|E|a balance: PRECAUTION heavy, PROOF empty|y|the balance beam|
3.41|And he added: "We're|E|quote card, the whole sentence in the original; "We're not doomed" gold|y|the card|
3.42|But: "This|E|beat: "this is no longer a drill" gold|n|the full stop becomes a light|
3.43|So how do you change|M|EARTH AT NIGHT, every light a small lock; type EVERY LOCK?|y|the globe|*
4.01|You start early|E|the night map: small locks change their shackle, one after another|y|the map|
4.02|This work began|E|beat: a calendar band under the map rolls back: YEARS AGO|n|the band|
4.03|Quietly|E|beat: the swaps go on without a sound mark, tag QUIETLY|n|the band|
4.04|The reason, back then|E|beside the scale a second shadow rises: QUANTUM COMPUTER (the chandelier of rings), EXPECTED ONE DAY|y|the shadow|
4.05|So new locks were|E|new locks grow on the lattice plinth: DIFFERENT MATHEMATICS|y|the new locks|
4.06|The same new locks|E|Monday's thin line stops in front of them: CANNOT OPEN|y|the line becomes a lane|
4.07|About seventy|E|a data stream of ten lanes, seven run through the new lock: ~70 % · BROWSER TRAFFIC TO CLOUDFLARE · AUTUMN 2026|y|one lane|*
4.08|On iPhones and Macs|E|a phone and a laptop with one switch: ON BY DEFAULT (iOS 26 · macOS 26)|y|the phone|
4.09|So you may already|S|your coat pocket: the phone glows inside it, you look down|y|the phone|
4.10|It arrived in|M|the phone: the seal VERIFIED of the hook returns, firm this time (TODAY: STILL VERIFIED); UPDATE AVAILABLE · INSTALL TONIGHT|y|the seal|
M.01|This channel exists for one|M|you under the hall of locks, the phone in your hand; a quiet subscribe mark (no QR)|y|the hall|
M.02|Want that too|M|beat: the mark breathes|n|the hall|
M.03|Then subscribe|M|beat: SUBSCRIBE lights once|n|the row of locks|
5.01|But the job is only|M|the row of changed locks ends half way; behind it many old ones: HALF DONE|y|the last changed lock|
5.01b|The new locks already|E|the two jobs of station 1 again: the envelope SECRET now hangs on a NEW lock|y|the chain|
5.01c|The proof that|E|the bank sign with the tick PROOF still hangs on the OLD lock: ALMOST EVERYWHERE|y|the old lock|
5.02|And this week|M|a calendar leaf DEC 2026 flips open|y|the leaf becomes the document|
5.03|The N.S.A. told|E|the NSA release as a document: "NSA Advises Immediate Transition to Post-Quantum Cryptography to Protect National Security Systems", IMMEDIATE marked|y|the document edge|
5.04|Cloudflare pulled|E|a timeline: CLOUDFLARE's finish flag moves 2029 → 2027|y|the flag|
5.05|But why the hurry|E|the old lock, shut; type WHY THE HURRY?|y|the lock|
5.06|Because someone can|E|sealed letters and message bubbles are copied; the copies go into a store|y|the store|
5.07|If an old lock|E|a calendar runs; years later a shackle springs open and all copies open at once|y|the copies|
5.08|Harvest now|E|type HARVEST NOW, DECRYPT LATER|y|the type|
5.09|That is how|M|the hook's picture of your old messages returns|y|a message's time stamp|
5.10|And because the clock|E|a calendar band; a clock rises on it|y|the clock|
5.11|The comfortable thought|E|the slow clock: QUANTUM COMPUTER · STILL FAR OFF|y|the clock|
5.12|This week's warning|E|the US statement's word "discoveries" marked: A SECOND SOURCE|y|the word|
5.13|A second clock|E|a second clock beside the first: A.I.|y|the clock|
5.14|And it may be|E|beat: its hand runs faster|n|the two clocks become two figures|*
5.15|And what do you do|E|two at one lock: the locksmith works calmly, the lock-picker (the machine disc with a pick) gets faster|y|HARD CUT (mid-roll) on the picker|MR
6.01|You hire|M|the lock-picker changes sides and stands next to the locksmith|y|the two|
6.02|That is the answer|E|name card VINOD VAIKUNTANATHAN · MIT · MEMBER OF THE REVIEW GROUP|y|the card|
6.03|He wrote|E|his post, 29 NOV 2026: "Cryptanalysis by AI models is a must."|y|the post|
6.04|In plain words|E|many small machine discs (AI AGENTS) turn on a row of NEW locks, our own, FIRST|y|the row|
6.05|Because the new locks|E|the new locks stand on a plinth too: A BET, TOO|y|one lock|
6.06|A lock is only|E|one lock, around it the marks of every mind that tried and failed|y|the marks|
6.07|Until now|E|a line: HUMAN →|y|the arrow|
6.08|Now there is|E|beat: → MACHINE; an attempt counter that never stops|n|the counter|
6.09|And a lock that survives|E|the surviving lock gets a gold seal: MORE TRUST THAN ANY LOCK BEFORE IT|y|the seal|*
6.10|And a lock that does|E|one lock in the row gets a crack|y|the crack opens into the plate|
C4||C|CLIP C4 Vinod Vaikuntanathan (or quote card): "Have Plan B and Plan C ready before Plan A breaks." · ORIGINAL FOOTAGE|y|the plate becomes the shelf|
6.11|Spare locks|E|behind lock A, B and C lie ready on a shelf; A breaks, B moves up|y|the shelf|
6.12|The twenty-one say|E|the group's statement as a document (CIRG · 30 NOV 2026)|y|the document|
6.14|Their first statement|E|line 1 lights: KEEP MIGRATING|y|the line|
6.15|Combine locks|E|line 2: COMBINE; on the shelf two different locks hang on the same bolt|y|the bolt|
6.16|And build systems|E|line 3: BE READY TO SWAP; a lock slides out, another in|y|the slot becomes the gate|
6.17|But it only works|E|a lab gate opens for a group of researchers|y|the gate|
6.18|Anthropic showed|E|a calendar: 16 NOV · SHARED WITH EXPERTS → 30 NOV · PUBLISHED|y|the calendar|
6.19|And the second discovery|E|the sealed folder again, a ?|y|the folder|
6.20|According to the N.S.A.|E|the folder travels from the lab to the government building: BROUGHT BY THE COMPANIES THEMSELVES|y|the folder|
6.21|Now the group asks|E|a check list for every lab: REPORT WHAT YOU TRIED · INCLUDING THE ATTACKS THAT FAILED|y|the list becomes the phone|
6.22|Your own part|S|your kitchen table at night, the phone on it, you|y|the phone|
6.23|When your phone|M|the phone: UPDATE AVAILABLE → INSTALL TONIGHT, yes; a new lock arrives in it|y|the phone|
6.24|Add a second step|M|a login with a second step (CODE · PASSKEY): a stolen password alone opens nothing|y|the phone|
6.25|And when a message|M|a text message shouts: "Your account is compromised. Move your money now."; STOP|y|the message|
6.26|Weeks like this|M|your thumb swipes it away; tag BAIT FOR FRAUD|y|the phone's small lock|
6.27|So is the lock|M|ANCHOR: the big lock of the hook, you in the yellow coat in front of it|y|the big lock|A
6.28|For today, yes|M|beat: the shackle holds|n|the big lock|
6.29|And it does not|M|behind the old lock the new one already stands in scaffolding, workers on it|y|the scaffold|
6.30|Only until|M|beat: the dial hand of the hook still runs|n|the dial|
6.31|When A.I. breaks|E|the title type of the first picture returns: EVERY LOCK OPENS|y|the type|
6.32|Unless it happens|E|machine discs test lock after lock; weak ones drop out of the row and are replaced, strong ones stay and glow; second line: IN THE OPEN. FIRST.|y|the row|*
6.33|Then the only locks|E|only glowing locks are left in the row|y|a glowing lock becomes a light on the globe|
6.34|Every lock on Earth|M|END PICTURE: Earth at night, everywhere small locks change their shackle; below it the scale and the calendar band|y|the globe|A
6.35|The only question|M|beat: type WHO FINISHES FIRST?|n|the globe|
E.01|This channel exists so|M|the end picture goes on; a quiet subscribe mark|n|the globe|
E.01b|Want that too|M|beat: the mark breathes|n|the globe|
E.01c|Then subscribe|M|beat: SUBSCRIBE lights once|n|the globe|
E.02|Want to learn|M|beat: WAITLIST · PINNED COMMENT|n|the globe|
E.03|The waitlist|M|beat: an arrow down to the pinned comment|n|the globe|
END||M|~15 s calm end picture with room for the end cards (right half free)|n||
"""
ROWS = []
for line in R.strip().splitlines():
    f = line.split('|'); f += [''] * (7 - len(f))
    ROWS.append((f[0], f[1] or None, f[2], f[3], f[4], f[5], f[6]))
CHUNKS = [('c01', 'H.01', 'LEAD', 'Hook: the hall of locks, your phone (bank, update, messages), the rumor, the statement, STILL SHUT?, the eight, CHANGE THE LOCKS'),
          ('c02', '1.01', 'B1', 'the old locks: two jobs, two kinds (RSA, elliptic curves), multiply / go backwards, the bet on one plinth, the scale + ?'),
          ('c03', '2.01', 'B1', 'the ladder: 829 → 862 → 896, six years / sixteen days, the wall up to 2048, Weis + C1, WARNING ABOUT WHAT?'),
          ('c04', '3.01', 'B1', 'the shortcut = an idea, HAWK (2^64 → 2^38), the rumor, Musk, Aaronson + C2'),
          ('c05', '3.12', 'B2', 'the four papers, the lattice and the new lock, the 21: "galactic", the two folders'),
          ('c06', '3.25', 'B2', 'the second discovery: US statement, Whitehouse (UK), public vs secret, the empty list, Prince, EVERY LOCK?'),
          ('c07', '4.01', 'B2', 'the lock change so far: the night map, the quantum shadow, new locks on the lattice, 70 %, on by default, your pocket; subscribe 1'),
          ('c08', '5.01', 'B3', 'why the hurry: NSA immediately, 2029 → 2027, harvest now decrypt later, the two clocks, locksmith vs lock-picker'),
          ('c09', '6.01', 'B3', 'hire the lock-picker: Vaikuntanathan, agents on our own locks, the seal, the crack + C4, spare locks, the 21: three lines, labs in the open'),
          ('c10', '6.22', 'B3', 'your part (update, second step, the bait), the big lock + the new one in scaffolding, IN THE OPEN. FIRST., the end picture, subscribe 2, end screen')]
W = {'E': 1.0, 'M': .5, 'S': 0.0, 'C': 0.0}
NAME = {'S': 'SCENE', 'M': 'MIX', 'E': 'EXPL', 'C': 'CLIP'}
ABBR = re.compile(r'^(A\.I\.|R\.S\.A\.:?|N\.S\.A\.|U\.S\.)$')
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
    sec = {k: 0.0 for k in W}
    for r, l in zip(ROWS, L): sec[r[2]] += l
    share = sum(W[k] * v for k, v in sec.items()) / span_s * 100
    new = sum(1 for r in ROWS if r[4] == 'y'); anchors = [r[0] for r in ROWS if 'A' in r[6].split()]; wows = [r[0] for r in ROWS if '*' in r[6].split()]; mrs = [r[0] for r in ROWS if 'MR' in r[6].split()]
    ft = lambda x: f'{int(x // 60)}:{x % 60:04.1f}'
    # sentences without a row (a script revision added one): warn
    starts = set(round(x, 3) for x in st); miss = []; prev_end = True
    for w in ws:
        if prev_end and round(w['s'], 3) not in starts: miss.append((w['s'], w['w']))
        prev_end = bool(re.search(r'[.?!]["”]?$', w['w'])) and not ABBR.match(w['w'])
    o = ['# Film 88 · "When AI Breaks Encryption, No One\'s Safe" · shot list (binding, one row per sentence)', '',
         f'Generated by `tools/shots88.py` from `{os.path.relpath(TF, CODE) if TF.startswith(CODE) else TF}`{" (PROVISIONAL timing from " + TM.get("source", "?") + ", re-run when audio/timing.json lands)" if prov else " (real VO)"}, duration {dur:.1f} s. Edit the rows in the script, never this file. **Code anchors on row ids and phrases, never on seconds.**', '',
         '## 1 · Numbers (REGELN §13.2, computed before animating)', '',
         f'- **Explainer share (weighted E 1 · M .5 · S 0 · C 0): {share:.1f} %** over {ft(span_s)} (target 60-70 %+; the hook, the plinth, the pocket, the kitchen table and the big lock carry feeling, the graphics carry understanding).',
         '- Seconds by type: ' + ' · '.join(f'{NAME[k]} {v:.0f} s ({v / span_s * 100:.0f} %)' for k, v in sorted(sec.items(), key=lambda kv: -kv[1])),
         f'- Rows: {len(ROWS)} · new motifs: {new} · leitbild anchors (THE BIG LOCK + you / the end globe): {len(anchors)} ({", ".join(anchors)}) · wow moments (*): {len(wows)} ({", ".join(wows)}).',
         f'- Hard cuts planned: {len(mrs)}, exactly at the three mid-roll points (right after {", ".join(mrs)}: the question ends, the picture cuts on a rhyming shape). Every other boundary has a carrier out of the previous picture (§13.5a); REGELN allows ≤ ~1 per minute.',
         ('- **Sentences without a row (script changed, add rows!):** ' + ', '.join(f'{ft(s)} "{w}…"' for s, w in miss)) if miss else '- Every sentence start has a row.', '',
         '## 2 · Chunks (builders: docs/BRIEF-builders.md)', '', '| chunk | builder | from | start | length | explainer share | contents |', '|---|---|---|---|---|---|---|']
    idx = {r[0]: i for i, r in enumerate(ROWS)}; per = {}
    for k, (c, first, who, txt) in enumerate(CHUNKS):
        i0 = idx[first]; i1 = idx[CHUNKS[k + 1][1]] if k + 1 < len(CHUNKS) else len(ROWS)
        ln = sum(L[i0:i1]); sh = sum(W[ROWS[i][2]] * L[i] for i in range(i0, i1)) / ln * 100; per[who] = per.get(who, 0) + ln
        o.append(f'| {c} | {who} | {first} | {ft(a[i0])} | {ft(ln)} | {sh:.0f} % | {txt} |'); print(f'{c} {who:4} {ft(a[i0])} len {ft(ln)} share {sh:.0f} %')
    o += ['', 'Per builder: ' + ' · '.join(f'{k} {ft(v)}' for k, v in per.items())]
    print('per builder', {k: round(v) for k, v in per.items()})
    o += ['', '## 3 · Shots', '', '| ID | t | len | sentence | type | shows literally | motif new? | carrier → next | flag |', '|---|---|---|---|---|---|---|---|---|']
    for i, r in enumerate(ROWS):
        sent = ('[' + r[0] + ']' if r[0] != 'END' else '[end screen]') if r[1] is None else sentence_end(ws, st[i])[0]
        o.append(f'| {r[0]} | {ft(st[i])} | {L[i]:.1f} | {sent} | {NAME[r[2]]} | {r[3]} | {"yes" if r[4] == "y" else "no (beat)"} | {r[5]} | {r[6]} |')
    o += ['', '## 4 · Do not repeat (worlds of earlier films)', '',
          '- **#79 / #74 (your street 2050, the cylinder / revolver, the alarm clock, the table, the NOT NEEDED counter, apple trees, the gold sun):** none of it. The M.01 subscribe picture is the hall of locks, not a street.',
          '- **#71 Tegmark, #72 bunkers, #77, #78, #68 (race lanes, podium, map of war), #83/#84:** no doomsday clocks, no bunkers. The two clocks of 5.10-5.14 are plain dials on a calendar band (QUANTUM · A.I.), no countdown to midnight.',
          '- **#63 (machine block, scale), #59 (crystal, bell, seal stamps as a world), #54 (the great hall with furniture), #67 (headline sky, chalkboard), #66/#27/#64 (price tags, receipts, coins as props), #23 (street in section, kitchen light wall):** the kitchen table of 6.22 is one lamp, one table, the phone; the hall of locks has no furniture, only locks and you.',
          '- **Channel bans:** robots, brains, matrix code rain, blue circuit boards, hooded hackers, skull icons, server-rack realism (2.07 is flat cards lighting up), real company logos (name plates in type only), screenshots (documents and posts are rebuilt as plates with the exact wording), faces. The machine is always the cyan disc with rings.']
    open(os.path.join(CODE, 'docs', 'shots.md'), 'w').write('\n'.join(o) + '\n')
    print(f'{len(ROWS)} rows · explainer share {share:.1f} % over {span_s:.0f} s · S {sec["S"]:.0f}s M {sec["M"]:.0f}s E {sec["E"]:.0f}s C {sec["C"]:.0f}s · new {new} · anchors {anchors} · timing {TF}')
    if miss: print('SENTENCES WITHOUT A ROW:', miss)
    tm = {r[0]: st[i] for i, r in enumerate(ROWS)}
    json.dump([{'id': r[0], 'phrase': r[1], 'type': r[2], 't': tm.get(r[0])} for r in ROWS], open(os.path.join(CODE, 'data', 'rows.json'), 'w'))
if __name__ == '__main__': main()
