#!/usr/bin/env python3
"""Film 82 'AI Was Built on Your Work' · shot list, REGELN §13 (one picture per sentence, explainer share 60-70 %).
One row per sentence (clips and the end screen are rows too). Writes docs/shots.md (numbers on the current timing file) and data/rows.json
(read by film.mjs). Re-run after every timing change or row edit:  python3 tools/shots82.py [timing.json]
Timing (first that exists): argv · $TIMING · /tmp/claude-0/f82/audio/out/timing.json (the audio agent, real VO) · code/audio/timing.json ·
data/provisional_timing.json.
Types: E = EXPL (explainer graphic) · M = MIX (explainer graphic in a real place / on a scene object) · W = WELT (the leitbild: THE GLOBE OF OUR
WORDS being eaten by the machine, thumbnail A; weight 0) · S = SZENE (place, human moment; weight 0) · C = CLIP.
Weights (§13.2): E 1 · M .5 · W 0 · S 0 · C 0. Target 60-70 %.
Row format: id | phrase (first words of the sentence; searched sequentially after the previous row) | type | shows literally | flag
Flags: A = leitbild anchor · * = wow · MR = mid-roll: HARD picture cut right after this row · opt = row may be missing in the VO
(clip variant vs. ERSATZ variant: the audio agent keeps ONE of them; film.mjs drops shots whose row is not in the timing)."""
import json, os, sys, re
HERE = os.path.dirname(os.path.abspath(__file__)); CODE = os.path.dirname(HERE)
def ok(f):
    try: return any(w['w'].lower().startswith('alaska') for w in json.load(open(f))['words'])
    except Exception: return False
CANDS = sys.argv[1:2] + [os.environ.get('TIMING', ''), '/tmp/claude-0/f82/audio/out/timing.json', CODE + '/audio/timing.json', CODE + '/data/provisional_timing.json']
TF = next((f for f in CANDS if f and os.path.exists(f) and ok(f)), None)
R = r"""
<<<<<<< HEAD
H.01|Artificial intelligence was built on your work|W|THE LEITBILD (thumbnail A): a glowing gold globe made of tiny tiles (every tile one contribution), eaten on its right side; square crumbs stream into the round intake of a dark machine hull at the right edge; tiny on a rooftop at left: you in the yellow coat, city lights below. Frame 0: AI ATE OUR INTERNET (OUR gold), on the line: BUILT ON YOUR WORK|A *
=======
H.01|A.I. was built on your work|W|THE LEITBILD (thumbnail A): a glowing gold globe made of tiny tiles (every tile one contribution), eaten on its right side; square crumbs stream into the round intake of a dark machine hull at the right edge; tiny on a rooftop at left: you in the yellow coat, city lights below. Frame 0: AI ATE OUR INTERNET (OUR gold), on the line: BUILT ON YOUR WORK|A *
>>>>>>> origin/main
H.02|The answer you typed|M|PORTAL into your tile: you at a desk late at night, lamp, the screen shows a forum thread: a stranger's question, your answer types itself: LATE AT NIGHT · FOR A STRANGER|
H.03|The review you wrote|E|out of the screen: your answer card; a REVIEW card (five marks, text bars) lands beside it|
H.04|The post you shared|E|a POST card joins the row|
H.05|The photo, with the caption|E|a PHOTO card (mountains at dusk) joins; its caption bar types itself|
H.06|It's all in there|M|the four cards shrink back into four tiles of the globe: the globe = billions of such tiles|
H.07|Inside a machine that has read|M|pull back: the machine's round intake swallows the stream of tiles; beside the stream one human reader with a book, tiny: MORE THAN ANY HUMAN|
H.08|Nobody asked you|M|you on the rooftop look up while YOUR tile (gold edge) is pulled into the stream: NOBODY ASKED|
H.09|Nobody paid you|M|the way back from the machine to you stays empty: a dashed line, $0|
H.10|So what are you owed|E|WHAT ARE YOU OWED? stands over the scene|
H.11|Some people are already getting paid|M|the machine hull over the night city; gold lines run OUT of it to a few receivers in the city|
H.12|Big platforms that sell access|M|a platform tower in the city (users' posts stacked in its windows) feeds the intake; gold flows back to it: PLATFORMS|
H.13|Book authors and their publishers|E|a book; $3,000 · PER BOOK|
H.14|But not you|M|you, tiny; the gold lines pass you by|
H.15|And not because someone forgot|E|the list PLATFORMS ✓ · AUTHORS ✓ · YOU: not forgotten, the line has no end point|
H.16|You can't be paid that way|E|a check: PAY TO is empty, AMOUNT empty: NO NAME · NO PROOF|
H.17|There are billions of people|M|zoom out over the night city: every lit window one person, billions of them: BILLIONS|
H.18|and no record of whose words|M|the threads from all the windows blend into one stream toward the machine, no names: NO RECORD|
H.19|So a check will never find you|M|a check floats over the city at night, searching, and cannot land|
H.20|But a different kind of payment|E|the check folds into a slice|
H.21|Not a check for a few|M|three windows get big checks, the rest of the city stays dark: A FEW|
H.22|A share for everyone|M|a ring of equal slices hangs over the city; a thread from it to every window: A SHARE FOR EVERYONE|
H.23|Because it was built from all of us|W|THE CORE (preview of the wow): the globe whole, its tiles are all of us|A
H.24|So a piece of it should belong|W|orange-segment lines run over the globe; ONE segment lights and its light runs down to you|A
H.25|And inside the companies that built it|M|the machine hull from outside, lit windows; in one window a person at a desk, a paper glows: SAW IT CLEARLY|
H.26|Now some of those same companies|M|a gold slice slides out of the hull onto a dark plane: neutral plates COMPANIES · ON THE TABLE|
1.01|Look at what's inside|M|PORTAL into the round intake: inside, layer upon layer of tiles (posts, answers, photos) feed the core|
1.02|If you post on Facebook or Instagram|E|post cards ride into the core: plate META · FACEBOOK · INSTAGRAM: PUBLIC POSTS|
1.03|LinkedIn does the same|E|a profile card + a switch AI TRAINING that stands ON: plate LINKEDIN: ON BY DEFAULT|
1.04|One of Microsoft's own scientists|M|inside the hull: one lit office, a person writes at a desk at night|
1.05|in an internal paper that a court case|E|the paper comes forward: INTERNAL PAPER · 2023; a stamp MADE PUBLIC · SEP 2026 (court case)|
1.06|He called the training possibly|E|quote card, exact words rise as spoken: "the largest theft of labor in human history" · MICROSOFT SCIENTIST · INTERNAL PAPER, 2023|
1.07|That's one employee|E|the quote shrinks onto one lit window among hundreds: ONE EMPLOYEE|
1.08|Microsoft says his words reflect|E|statement card (cream paper), exact words: "one employee's individual perspective, are not a legal analysis, and do not represent the company's views." · MICROSOFT · STATEMENT|
1.09|Fair enough|E|the statement card is set aside, filed|
1.10|Is that theft, or simply how learning works|E|the stream from globe to machine between two words: THEFT? · LEARNING?|
1.11|The builders say it's learning|E|LEARNING lights, THEFT dims; the machine reads page after page|
1.12|And one of them has a big stake|E|name card SAM ALTMAN · CEO, OPENAI; below: ONE OF THE COMPANIES BEING SUED|
K2||C|CLIP K2 Altman full frame (placeholder plate while the footage is missing)|opt
K2e|His company's case|E|card FAIR USE: an original page → a transformed page beside it (not a copy): TRANSFORMS · DOESN'T REPLACE · OPENAI · MICROSOFT|opt
1.13|It's a serious argument|E|the FAIR USE card stays, a weight settles on it: A SERIOUS ARGUMENT|
1.14|You learn by reading too|S|you read a book under a lamp, its light on your face side, pages turn|
1.15|And in this case, the court|E|a court plate with an empty verdict line: NO RULING YET|
2.01|But while the lawyers argue|E|gold drops start to flow out of the machine: MONEY MOVES|
2.02|A court has approved Anthropic's deal|E|SETTLEMENT paper, plate ANTHROPIC · BOOK AUTHORS, stamp APPROVED|
2.03|about three thousand dollars per book|E|a book: $3,000 · PER BOOK|
2.04|Reddit earns from licensing deals|E|plate REDDIT, two contract lines to plates GOOGLE · OPENAI, gold flows back: LICENSING|
2.05|And the internet company Cloudflare|E|web pages behind a gate (plate CLOUDFLARE); cyan crawlers stop at it: BLOCKED BY DEFAULT|
2.06|It's testing a way to charge them|E|a crawler passes, every page it takes drops gold: PAY PER CRAWL · TEST|
2.07|Now look at who gets paid|E|three receivers step forward in a row|
2.08|The author with a book on the shelf|M|an author by a shelf of books, a gold thread to her book|
2.09|The platform with a contract|E|the platform block with a signed contract|
2.10|The website with a lock on the door|E|a web page behind a door with a bolt|
2.11|Each of them can prove what's theirs|E|each gets a gold tag PROOF|
2.12|Each of them can say no|E|each closes its gate: NO|
2.13|Cloudflare's chief, Matthew Prince|E|name card MATTHEW PRINCE · CEO, CLOUDFLARE: BUSINESS INTEREST|
2.14|But his point is hard to argue with|E|the name card moves up, a quote mark opens|
K1||C|CLIP K1 Prince full frame (placeholder plate while the footage is missing)|opt
K1e|In his words|E|quote card, exact words: "The web has never been free. Someone has always paid for it." · MATTHEW PRINCE · CLOUDFLARE|opt
2.15|So what about the billions|M|the crowd of billions, nobody holds a tag: CAN'T PROVE A THING|
2.16|One company wants to be paid more|M|the crowd on a night square; a neutral plate ONE COMPANY; thin threads run from the heads to the company: PAID FOR THEIR WORDS|
2.17|Would any of that money|M|you in the crowd; the line stops short of you|MR
3.01|That company is Reddit|E|(hard cut) plate REDDIT over two dim feeds of posts scrolling up (the forum)|
3.02|It reportedly wants A.I. companies|E|an A.I. answer card (cyan) quotes two posts; gold drops fly to REDDIT: QUOTED IN A.I. ANSWERS|
3.03|But that money would go to Reddit|E|stamp TO REDDIT|
3.04|not to the millions whose words|M|the millions on the square stay dark, their words rise into the machine: THE MILLIONS|
3.06|Try to write their check|E|an empty check, a pen line: PAY TO|
3.07|Your forum answer has no contract|E|your answer card beside the check: NO CONTRACT|
3.08|Your review has no registration number|E|your review card: NO REGISTRATION|
3.09|And there's a second problem|E|2: A SECOND PROBLEM|
3.10|A one-time payment assumes|E|one payment drop; the machine: FINISHED WITH YOU?|
3.11|It isn't|E|the stream keeps pulling new tiles: STILL LEARNING|
4.01|In those same Microsoft files|E|the INTERNAL PAPER again: "DOOM LOOP"|
4.02|a threat to the quality|E|a loop around the machine; a quality bar sinks: QUALITY|
4.03|On Stack Overflow, the biggest help site|E|plate STACK OVERFLOW · HELP SITE FOR PROGRAMMERS; question cards|
4.04|new questions fell from about|E|chart: NEW QUESTIONS PER MONTH 200,000 (2014 PEAK) → 734 (NOV 2026)|
4.05|Many people now ask the machine|M|question cards turn away from the site and fly into the machine|
4.06|And on Wikipedia, fewer humans visit|M|a public reading hall at night (plate WIKIPEDIA): visitors walk in, fewer and fewer: FEWER HUMAN VISITS|
4.07|Marshall Miller at the Wikimedia|E|name card MARSHALL MILLER · WIKIMEDIA FOUNDATION|
K3||C|CLIP K3 Miller full frame (placeholder plate while the footage is missing)|opt
K3e|In the foundation's own words|E|quote card, exact words: "these declines reflect the impact of generative AI and social media" · WIKIMEDIA FOUNDATION|opt
4.08|Feed a machine only its own words|E|the machine's own output (cyan cards) loops back into its intake|
4.09|and over a few generations|E|GEN 1 → GEN 5: the text bars scramble into noise: NONSENSE|
4.10|Researchers in London found the cure|E|plate RESEARCHERS · LONDON|
4.11|a single data point from outside|E|ONE gold tile enters the loop from outside|
4.12|one piece of real human work|E|the bars straighten, the slide stops|
4.13|Just one|E|1|
4.14|Those were simple models|E|SIMPLE MODELS · THE LESSON|
4.15|The machine can't make that piece|E|the machine tries to press a gold tile: it comes out cyan|
4.16|And the companies already pay for it|M|an expert at a desk feeds gold sheets into the intake, gold drops back to her|
4.17|One firm, Mercor, says it pays|M|plate MERCOR · ITS OWN FIGURE: $100 · PER HOUR|
4.18|So the machine doesn't need you once|E|ONCE (a single tile) is struck through|
4.19|It needs you for as long as it runs|E|the stream runs on along a year line: AS LONG AS IT RUNS|
4.20|A single payment can't settle|E|one payment block against a debt bar that keeps growing|
4.21|So if you can't pay everyone once|M|you on the rooftop under the stream of tiles that never stops: EVERYONE · FOREVER?|MR
5.01|One place has already answered|S|(hard cut) a wide northern landscape at dusk: snow mountains, a pipeline line, a few lit houses|
5.02|Alaska|S|ALASKA over the landscape|A
5.03|Under Alaska's ground, there is oil|M|the camera sinks below the ground line: a dark-gold pocket of oil|
5.04|And Alaska decided that this oil belongs|M|from the oil, one thin line to every house: BELONGS TO EVERYONE|
5.05|So the oil money feeds a fund|M|the pipeline turns oil into gold that fills a fund (a glass reservoir): FUND|
5.06|And every year, every resident gets|M|a year ticks; from the fund one drop to every house: EVERY YEAR|
5.07|The same amount for each person|E|equal drops, equal bars: THE SAME FOR EACH|
5.08|This year, twelve hundred dollars|E|$1,200 · 2026|
5.09|Nobody has to prove they found|M|a resident in front of her house, no papers in hand|
5.10|Living there is enough|S|the lit house in the snow; the drop lands|
5.11|And nobody calls it charity|E|CHARITY struck through|
5.12|It's what owners get|E|OWNERS|
5.13|Now hold that next to A.I.|M|split: Alaska's snow and fund left, the night city with the machine right|
5.14|The raw material of these machines|M|left: the oil pocket; right: the raw material slot is not oil|
5.15|It's human writing|M|a writing card fills the slot: HUMAN WRITING|
5.16|Human answers|M|an answer card: HUMAN ANSWERS|
5.17|Human pictures|M|a photo card: HUMAN PICTURES|
5.18|And unlike oil, we made it ourselves|M|you set a tile into the globe with your own hands: WE MADE IT|
5.19|So here is what's needed, plainly|E|the plan opens: THE PLAN|
5.20|A public share of A.I.|E|the companies' shares as a ring of slices; ONE slice moves out: PUBLIC SHARE|
5.21|a slice of the A.I. companies' shares|M|a night square: the slice drops into a glass fund in the middle; around it the people whose work built it: HELD FOR THE PEOPLE|
5.22|And from it, the same dividend|M|equal drops to every figure: SAME DIVIDEND · EVERY PERSON|
5.23|for as long as the machines keep|M|a loop: tiles in, dividends out, round and round: AS LONG AS IT LEARNS|
5.24|This channel exists for one reason|S|subscribe 1: you on the rooftop at night, the globe on the horizon|
5.25|Want that too|S|the city lights warm a little: THE GOOD TAKEOFF|
6.01|It sounds like a dream|S|the share ring hangs in the clouds like a moon|
6.02|Yet this year, versions of it landed|E|plan cards land on a dark plane, one after another|
6.03|some from the very people building|E|the cards carry plates of A.I. companies|
6.04|OpenAI has sketched a|E|card OPENAI: "PUBLIC WEALTH FUND"|
6.05|a public fund with a stake in|E|a fund with a growth line, drops to people: RETURNS TO PEOPLE|
6.06|How it would work|E|HOW? · WHO? fields empty: STILL OPEN|
6.07|Anthropic has put five percent|E|card ANTHROPIC: a ring, 5 % gold: PUBLIC BENEFIT FUND|
6.08|and possibly more if its share price|E|a value line climbs, the slice grows a little: MORE IF SHARES CLIMB|
6.09|Those shares are already in the fund|E|stamp IN THE FUND|
6.10|And it's fair to ask why now|E|the promise card (the 5 % ring shrank onto it): WHY NOW? rises above it|
6.11|Anthropic announced it one month|E|a stock line runs to a gate, the card rides it: STOCK MARKET DEBUT · ONE MONTH BEFORE|
6.12|and a generous promise looks good|E|the promise card shines just before the gate|
6.13|And the idea isn't owned by one side|E|the ring idea moves between LEFT and RIGHT|
6.14|In the United States, President Trump|M|a street of houses at night, plate PRESIDENT TRUMP · USA: a stake line from the companies to every house: DIVIDEND TO HOUSEHOLDS|
6.15|Bernie Sanders has proposed|E|plate SEN. BERNIE SANDERS · USA: half a ring, 50 %|
6.16|and an earlier film here covered|E|a small film frame: EARLIER FILM|
6.17|In South Korea, the president's|E|plate SOUTH KOREA · POLICY CHIEF: "AI NATIONAL DIVIDEND"|
6.18|Left, right, East and West|E|four arrows LEFT · RIGHT · EAST · WEST converge on the ring|
6.19|But these are promises, not contracts|E|PROMISE vs CONTRACT: no signature|
6.20|Nobody has signed anything|E|the empty signature line|
6.21|And there's a catch in every one|E|a small amber hook on every card: A CATCH|
6.22|It decides whether you ever see|M|you; one gold drop hangs above you and does not fall|MR
7.01|The catch is the gap between a fund|M|(hard cut) the night square: the fund on one side, you on the other, the pipe between has a GAP|
7.02|Anthropic's new fund is a company|M|the fund sits inside a bigger block: ANTHROPIC OWNS IT|
7.03|A fund can hold shares for decades|M|years tick 2030 · 2040 · 2050 over the fund; the gap stays dry|
7.04|A national plan pays the citizens|W|THE GLOBE: one country's patch lights, while streams from tiles everywhere flow into the machine: ONE COUNTRY · EVERYWHERE|A
7.05|So a fair plan needs one condition|E|one gold tile (from the lit patch) grows and shows a 1: ONE CONDITION|
7.06|the same share for every person|M|the night square again: the ring of equal slices over it, one figure under each slice: THE SAME SHARE|
7.07|Not more for those with lawyers|M|one slice swells toward a figure with a briefcase, snaps back: NOT MORE FOR LAWYERS|
7.08|Not more for those with platforms|M|a slice swells toward a platform block, snaps back: NOT MORE FOR PLATFORMS|
7.09|Equal, like Alaska|M|EQUAL · LIKE ALASKA (the mountain line in the ring)|
7.10|Paid out, not just held|M|drops leave the ring to the people: PAID OUT|
7.11|Run in the open|M|the ring turns to glass, people watch it from all sides; company plates stay outside: IN THE OPEN|
7.12|The strongest objection|E|OBJECTION|
7.13|free learning is how A.I. got this good|M|over the night city the stream runs from the globe into the machine, free; the machine grows|
7.14|and a price could slow it down|M|a toll bar drops on the stream, it slows: A PRICE|
7.15|But a share is not a price|M|SHARE ≠ PRICE: the toll bar lifts|
7.16|Nobody pays per page|M|pages flow freely again: LEARNING STAYS FREE|
7.17|What gets split is growth|E|the machine's growth line runs on, dashed, into the future and is cut into slices|
7.18|The only question is who owns|E|the slices form a ring around the machine's earnings: WHO OWNS A PIECE?|
8.01|So what can you do now|S|you on the rooftop at night, phone in hand|
8.02|Check your settings|M|your phone close, in your hand on the rooftop: SETTINGS|
8.03|On LinkedIn, you can switch off|M|plate LINKEDIN: the switch AI TRAINING flips OFF|
8.04|It protects what you post from now on|M|a line NOW: tiles before it are already inside the machine, tiles after it stay with you: FROM NOW ON|
8.05|Keep sharing your own work|M|you post a card with your name bar; it joins the globe: UNDER YOUR OWN NAME|
8.06|About half of the new articles|E|bar NEW ARTICLES: ~50 % MACHINE-WRITTEN|
8.07|yet most of what people actually find|E|bar WHAT PEOPLE FIND: 86 % HUMAN|
8.08|Your work keeps that human signal alive|E|a gold signal line runs through grey noise|
8.09|and it's the reason a share for you|E|the signal ends in your slice, it lights|
8.10|And whenever a plan to share|M|you on the rooftop, a plan card arrives on your phone|
8.11|does every person get the same share|M|SAME SHARE FOR EVERY PERSON?|
8.12|It protects you from plans that sound|M|a big shiny plan, its drops reach only a few: GENEROUS? · ONLY A FEW|
8.13|Ask the people you vote for|S|you in a town hall, hand raised; people's backs, a lectern far ahead|
9.01|Now picture a morning|S|dawn over the city (warmer palette), you on the rooftop, the phone in your hand|
9.02|That answer you typed late at night|M|the machine on the horizon, calm; inside it your tile still glows|
9.03|And on your phone, a small payment|S|the camera leans to the phone in your hand: a gold drop arrives: A SMALL PAYMENT|
9.04|Not charity|S|NOT CHARITY|
9.05|Your dividend|S|YOUR DIVIDEND|
9.06|It was built from all of us|W|THE WOW: the stream reverses, the bite of the globe heals|A *
9.07|So a piece of it should belong|W|the globe's 12 segments open like a flower (3D) and settle as the flat ring of equal shares; on "belong" ONE lights (the slice that points at you), its thread runs down to you on the rooftop; the others to the lit windows|A *
9.08|That's why this channel exists|S|subscribe 2: the ring over the city at dawn: FOR EVERYBODY|
9.09|including the people who built it|S|windows of the city light gold, one after another: WHO BUILT IT|
9.10|Want to help make that happen|S|you look up at the ring: THE GOOD TAKEOFF|
9.11|Want to learn how films like this|S|a quiet card: PINNED COMMENT|
9.12|The waitlist is in the pinned|S|the card holds: WAITLIST · PINNED COMMENT|
END||S|end picture 15 s: the ring in the dawn sky drifts to the left third, you look up at it (the right two thirds free for the end cards)|
"""
rows = []
for l in R.strip().splitlines():
    p = l.split('|') + ['']
    rows.append({'id': p[0], 'phrase': p[1], 'type': p[2], 'shows': p[3], 'flag': p[4].strip()})
json.dump(rows, open(CODE + '/data/rows.json', 'w'), indent=0)
if TF:
    T = json.load(open(TF)); ws = T['words']
    norm = lambda s: re.sub(r'[^a-z0-9]', '', s.lower())
    clips = {c['id']: c for c in T.get('clips', []) + T.get('slots', []) if c.get('kind') == 'clip' and not c.get('under')}
    after = -1; times = {}
    for r in rows:
        if r['id'] in clips: times[r['id']] = clips[r['id']]['start']; after = clips[r['id']]['end']; continue
        if r['id'] == 'END': times['END'] = T['duration'] - 15; continue
        if not r['phrase']:
            if 'opt' in r['flag']: continue
            raise SystemExit(f"row {r['id']}: no clip slot")
        q = [norm(x) for x in r['phrase'].split()]; hit = None
        for i in range(len(ws) - len(q) + 1):
            if ws[i]['s'] < after - 1e-3: continue
            if all((norm(ws[i + j]['w']) == p) if j < len(q) - 1 else norm(ws[i + j]['w']).startswith(p) for j, p in enumerate(q)): hit = ws[i]['s']; break
        if hit is None:
            if 'opt' in r['flag']: continue
            raise SystemExit(f"row {r['id']}: phrase not found: {r['phrase']} after {after:.2f}")
        times[r['id']] = hit; after = hit
    live = [r for r in rows if r['id'] in times]
    Wt = {'E': 1, 'M': .5, 'W': 0, 'S': 0, 'C': 0}; tot = acc = 0; per = {}
    lines = ['# Film 82 · shots (one row = one sentence = one picture) · generated by tools/shots82.py', '',
             f'Timing: `{TF}`' + (' (PROVISIONAL)' if T.get('provisional') else ' (real VO)'), '']
    body = []
    for i, r in enumerate(live):
        a = 0.0 if r['id'] == 'H.01' else times[r['id']]; b = times[live[i + 1]['id']] if i + 1 < len(live) else T['duration']; d = b - a; tot += d; acc += Wt[r['type']] * d
        per[r['type']] = per.get(r['type'], 0) + d
        body.append(f"| {r['id']} | {int(a // 60)}:{a % 60:04.1f} | {d:.1f} | {r['type']} | {r['shows']} | {r['flag']} |")
    lines.append(f'**Erklärgrafik-Anteil (E 1 · M .5 · W/S/C 0, per second): {100 * acc / tot:.1f} %** (target 60–70 %) · rows {len(live)} · film {T["duration"]:.1f} s · '
                 + ' · '.join(f'{k} {v:.0f} s' for k, v in sorted(per.items())))
    lines += ['', '| id | start | s | type | zeigt wörtlich | flag |', '|---|---|---|---|---|---|'] + body
    open(CODE + '/docs/shots.md', 'w').write('\n'.join(lines) + '\n')
    print(f'{TF}: share {100 * acc / tot:.1f} %, {len(live)} rows, duration {T["duration"]:.1f}  ' + ' '.join(f'{k}={v:.0f}s' for k, v in sorted(per.items())))
else:
    print('no timing file yet: rows.json written only')
