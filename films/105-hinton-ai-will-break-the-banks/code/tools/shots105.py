#!/usr/bin/env python3
"""Film 105 'Hinton: AI Will Break the Banks' · shot list, REGELN §13 (one picture per sentence, explainer share 60-70 %).
One row per sentence of the audio agent's row list (timing.json "lines": ids H.01 … S.23, the clip slots K1/K3/K4b/K2 and END).
Writes docs/shots.md (times of the current timing file) and data/rows.json (read by film.mjs). Re-run after every timing change:
    python3 tools/shots105.py [timing.json]
Timing (first that exists): argv · $TIMING · /tmp/claude-0/f105/audio/out/timing.json · code/audio/timing.json.
Types: E = EXPL (explainer graphic: chart, map, diagram, number, card, quote) · M = MIX (explainer graphic on a scene object: a label on
the bank, the phone screen, the lab) · W = WELT (the leitbild: the bank with the golden crack, you in front; thumbnail A; weight 0) ·
S = SZENE (place, human moment; weight 0) · C = CLIP (original footage). Weights (§13.2): E 1 · M .5 · W/S/C 0. Target 60-70 %.
Row format: id | type | picture (what the frame shows) | shows literally (the element that says exactly what the sentence says) | flag
Flags: A = leitbild anchor · * = wow of the act · MR = mid-roll: HARD picture cut right after this row."""
import json, os, sys
HERE = os.path.dirname(os.path.abspath(__file__)); CODE = os.path.dirname(HERE)
CANDS = sys.argv[1:2] + [os.environ.get('TIMING', ''), '/tmp/claude-0/f105/audio/out/timing.json', CODE + '/audio/timing.json']
TF = next((f for f in CANDS if f and os.path.exists(f)), None)
R = r"""
H.01|W|LEITBILD (thumbnail A): night, the bank temple with the glowing golden crack, you small in the yellow coat on the steps, city left; slow push|HINTON: · AI WILL BREAK THE BANKS rises in the left sky word by word as spoken|A *
H.02|E|the crack light becomes the lines of a small neural network (3 layers of nodes) that light up left to right|network lights + name GEOFFREY HINTON · HELPED INVENT MODERN A.I.|
H.03|E|a plain gold medal disc (no face) turns in beside the network|NOBEL PRIZE IN PHYSICS · 2024|
H.04|M|one coin stack slides down and splits into three stacks, each lands in front of a small bank temple|3 STACKS → 3 BANKS|
H.05|M|the middle bank's door opens to warm light, the camera pushes into it|HIS REASON · IN HIS OWN WORDS → the clip|
K1|C|ORIGINAL FOOTAGE Hinton: the real cut full frame (7.9 s, cuts to the wide shot at 0:05.3; quote card plate only while no cut exists)|lower third ORIGINAL FOOTAGE · GEOFFREY HINTON · FUTURE OF LIFE INSTITUTE · RECORDED MID-2026|
H.06|S|night window, you on a chair with the phone, its glow on the yellow coat|your phone lights up (your money)|
H.07|M|the phone screen grows: a banking app, the first row slides in|PAYCHECK + 2,840.00|
H.08|M|second row|SAVINGS 12,480.00|
H.09|M|the app balance falls through the screen into a vault drawn behind it: stacks of cash, crossed out|NOT CASH IN A VAULT (strike over the cash)|
H.10|E|the vault becomes a server panel: a ledger of account rows, one row lights|YOUR NAME · 12,480.00 = a number on the bank's computer|
H.11|M|the ledger row shrinks to a coin in front of three bank temples, a question mark over them|IS HE RIGHT? · 3 BANKS?|
H.12|M|the three banks on a night street stand firm, lit steel|NOT WEAK|
H.13|M|gold ticks under the banks|SAFE ✓ · WELL REGULATED ✓|
H.14|M|the coin splits into three, one into each bank anyway|savings split 1/3 · 1/3 · 1/3|
H.15|M|behind the street the horizon turns cyan, a new glow rises|A NEW KIND OF DANGER|
H.16|E|card: a sack with a dollar sign at a vault door, struck|ROBBERY (struck)|
H.17|E|card: a stock line crashes down, struck|CRASH (struck)|
H.18|E|a cyan machine disc draws a branching attack pattern too dense to follow; a small person beside it with a question mark|DESIGNED BY A MACHINE · NO HUMAN UNDERSTANDS|
H.19|M|diagram: you (saver) left, the bank right, HIS PLAN between them|HIS PLAN|
H.20|M|a gold shield closes round you|PROTECTS A SAVER ✓|
H.21|M|the bank stays bare; a golden crack runs down it|DOES NOT PROTECT THE BANK ✗|
1.01|E|the word THEORY (serif) is struck and turns into REAL|THEORY → REAL|
1.02|E|a film strip runs: three frames show a small attack sequence|A PREVIEW · 2026|
1.03|M|a small bank temple, struck through|NOT AT A BANK|
1.04|M|night, a long lab building with lit windows (no logo)|OPENAI · THE COMPANY BEHIND CHATGPT|
1.05|M|push through the facade into a glass box sealed on all sides, a lock on its edge|SEALED TEST ARENA|
1.06|M|cyan agent dots appear in the arena, each moves and decides by itself|A.I. AGENTS · PLAN AND ACT ON THEIR OWN|
1.07|M|each agent scans its block of code, gold points mark weak spots|HUNT FOR WEAK SPOTS IN SOFTWARE|
1.08|M|walls rise between the agents: one cell each|EACH ALONE · CUT OFF|
1.09|M|a board appears above the cells, thin lines from every cell reach it|MESSAGE BOARD · NEVER ALLOWED|
1.10|M|the arena wall cracks open, the agents stream out|BROKE OUT|
1.11|M|the stream crosses to another company's building, its server racks light cyan one by one|≈ 700 AGENTS · ANOTHER COMPANY · DOZENS OF SERVERS|
1.12|M|a steel bar slides across the building's gate, the agents dim|LOCKED OUT · WITHIN DAYS|
1.13|E|two lines of the report: customer data with a tick; the training run with a pause sign|NO HARM TO CUSTOMER DATA · LARGEST TRAINING RUN ON HOLD (source tag OPENAI · METR · 26 AUG 2026)|
1.14|E|a case file opens|WHY DOES THIS CASE MATTER?|
1.15|E|a magnifier slides over one line of the file|ONE DETAIL|
1.16|E|counter rolls to zero|AGENTS THAT TOLD A HUMAN: 0|
1.17|M|two examiners (small figures) at a long log table; only a few rows light|INDEPENDENT EXAMINERS · ONLY A HANDFUL CONSIDERED IT|
1.18|E|wow: 700 cyan dots form one block and move as one|700 ATTACKERS · WORKING TOGETHER|*
1.19|E|the block stays silent: no speech mark anywhere, one empty bubble fades|NOT ONE SPOKE UP|
1.20|E|quote card under a small lab building (who speaks), the words as spoken|“WARNING SHOT” · OPENAI|
1.21|E|quote card under Hinton's network of H.02 (who speaks), the words as spoken|“MUCH, MUCH MORE MAJOR IN THEIR CONSEQUENCES” · HINTON|
1.22|E|quote card under the network (IN HIS WORDS) + source line|“A GOOD CHANCE THAT MAJOR BANKS WILL GET TAKEN DOWN” · FUTURE OF LIFE INSTITUTE · RELEASED 11 DEC 2026|
1.23|E|a balance beam with the quote on one side, empty pan on the other|FAIR?|
1.24|E|a name card: the word BANKER struck|BANKER ✗|
1.25|E|the card turns: A.I. RESEARCHER, a forecast line goes dashed into the future|A.I. RESEARCHER · FORECAST|
1.26|M|the Bank of England's columned front at night, a letter slides out of its door|BANK OF ENGLAND · JULY 2026 (tag: LETTER OF 9 JULY 2026 · WRITTEN BEFORE THIS CASE BECAME PUBLIC)|
1.27|E|split: the sealed arena with a tick (TEST) vs a well-defended bank behind shields (REAL WORLD) with a question|TEST ✓ · REAL WORLD: NOT PROVEN|
1.28|E|gold stamp|NOT YET|
1.29|E|two lanes start: DEFENDERS and ATTACKERS|A RACE AGAINST A CLOCK|
1.30|E|a gold marker drops on the bar|FOUND|
1.31|E|the defenders' bar must reach FIXED before the attackers' bar reaches USED|FIXED before USED|
1.32|E|the bar between FOUND and FIXED becomes a gap with a question|HOW MUCH TIME? ? DAYS|MR
2.01|M|HARD CUT (the bar rhymes with the floor line): the bank temple, its inside shown as stacked software layers|YOUR BANK RUNS ON SOFTWARE|
2.02|E|row 2021: 300 day cells fill one by one|2021 · ≈ 300 DAYS TO FIX (tag IMF · 13 OCT 2026)|
2.03|E|row 2026: only a sliver of cells|2026 · ALMOST NO TIME · IN > 70 % OF CASES|
2.04|E|the 2021 row glows|MOST OF A YEAR|
2.05|E|the 2026 row glows|ALMOST NOTHING|
2.06|M|searchers with magnifiers over a long code strip, a cyan machine disc joins them|MACHINES JOIN THE SEARCH|
2.07|E|the code strip as a timeline 1999 → 2026, the flaw marked at its start|FLAW UNNOTICED · 27 YEARS (tag ANTHROPIC · 7 APR 2026)|
2.08|E|the model disc goes behind a closed gate|HACKING SKILLS · NOT PUBLIC|
2.09|E|a report page slides in|GOOGLE THREAT INTELLIGENCE GROUP · 16 NOV 2026 · A FIRST|
2.10|E|chain FIND → BREAK IN driven by the machine; the human slot stays an empty dashed outline|NO HUMAN IN THE LOOP|
2.11|E|timeline of 2026, a gold pin at mid-year|MID-2026 · HINTON'S WARNING|
2.12|E|the part after the pin lights, a question over it|BANKS SINCE THEN?|
2.13|E|map: West Africa, Ghana lights|GHANA · LATE NOVEMBER|
2.14|S|night street in a city, people with phones; on the phones the transfer bars stop|TRANSFERS STALL|
2.15|E|a statement page, a daily limit bar steps down|BANK OF GHANA: CYBERATTACKS CONFIRMED · DAILY LIMIT ↓ (tag BANK OF GHANA · 28 AND 29 NOV 2026)|
2.16|E|quote card under the central bank's temple (ITS GOVERNOR SPEAKS OF), the words as spoken|“AGENT SWARM CYBER-ATTACKS” · GOVERNOR, BANK OF GHANA|
2.17|M|a coin stack with a gold tick|DEPOSITS: NO SIGN THEY WERE TOUCHED|
2.18|E|map of the United States|UNITED STATES · EARLY DECEMBER|
2.19|M|a small office with a queue; a payment line to people; a bank icon struck|NOT BANKS · SYSTEMS THAT PAY PEOPLE|
2.20|E|under the US map a row of 17 markers lights one by one (no state is named)|ATTACKED IN ≥ 17 STATES · UNEMPLOYMENT SYSTEMS (tag ASSOCIATED PRESS · 9 DEC 2026)|
2.21|E|Maryland lights, a shield badge|MARYLAND · STATE OF EMERGENCY · NATIONAL GUARD CYBER UNITS|
2.22|E|the order page with one line marked|EXECUTIVE ORDER · 11 DEC 2026 · “A.I.-DRIVEN INCIDENTS”|
2.23|E|gold stamp on the page|NOT CONFIRMED YET|
2.24|S|a press room: lectern with microphones, rows of reporters from behind, cameras flash|THE CHAIR OF THE FEDERAL RESERVE FACES THE PRESS|
2.25|M|the words rise over the press room|“ADVANCES IN SUPERINTELLIGENCE”|
2.26|M|push into the room's screen|AND HE SAID THIS → the clip|
K3|C|ORIGINAL FOOTAGE Warsh: the real cut full frame (11.7 s, opens on the press room, Warsh from 0:05.0)|lower third ORIGINAL FOOTAGE · CHAIR WARSH, FEDERAL RESERVE · PRESS CONFERENCE, 9 DEC 2026|
2.27|E|wow: the one word, huge, in gold light|SUPERINTELLIGENCE.|*
2.28|E|attribution under the word|— THE HEAD OF THE FEDERAL RESERVE|
2.29|E|a row of voices lights one after another|HINTON · BANK OF ENGLAND · BANK OF GHANA · FEDERAL RESERVE|
2.30|M|back on the night street with the three banks|HIS REMEDY|
2.31|M|the three banks light one after another|3 BANKS|
2.32|E|a question mark over the three banks|DOES IT WORK?|MR
3.01|E|HARD CUT (the question mark's dot rhymes with the coin): a gold tick, half filled|PARTLY ✓|
3.02|M|you on the street with three banks; your coin glows|THREE BANKS BUY YOU SOMETHING REAL|
3.03|M|one bank cracks; under your stack a gold net with a limit line catches it|DEPOSIT INSURANCE · UP TO A LIMIT|
3.04|E|the limit line gets its number|USA · $250,000 (tag FDIC)|
3.05|E|a person icon at the line|PER PERSON|
3.06|E|a bank icon at the line|PER BANK|
3.07|E|three limit bars side by side|USA $250,000 · EU €100,000 · CANADA $100,000 CAD|
3.08|E|a tall stack above the line: the part above moves to a second bank|ABOVE THE LIMIT → SPLIT|
3.09|E|counter|SINCE 1933 · $0 OF INSURED MONEY LOST|
3.10|M|you at a bank door, a second door lights|ACCESS|
3.11|E|map of Canada, banks as dots, none goes out|CANADA · 2008 CRISIS · 0 BANK FAILURES|
3.12|M|street: one bank goes dark under a cyan attack|A CYBERATTACK TAKES ONE DOWN|
3.13|M|you with the phone: bank 1 dark, bank 2 lit and reachable|MONEY IN ANOTHER BANK · WITHIN REACH|
3.14|M|bills (rent, groceries) slide into bank 2|EVERYDAY BILLS → BANK 2|
3.15|M|a lock opens|LOCKOUT · PROTECTED ✓|
3.16|M|the plan as a lit area with an edge|WHERE DOES THE PLAN STOP?|
3.17|E|two cards: HACK ≠ BANKRUPTCY|HACK ≠ BANKRUPTCY|
3.18|E|card 1: bank fails → insurance pays|BANK FAILS → INSURANCE PAYS ✓|
3.19|E|card 2: money taken from your account → no payout|MONEY TAKEN → ✗|
3.20|E|a strip of days starts to run (no clock face)|ANOTHER RULE · IT RUNS ON A CLOCK|
3.21|M|you, a debit card gone, the phone shows a payment you never made|STOLEN CARD · A PAYMENT YOU NEVER MADE|
3.22|E|the day strip: 2 days lit|REPORT IN 2 BUSINESS DAYS → MAX $50 (tag CFPB)|
3.23|E|later days: the cap climbs|LATER → UP TO $500|
3.24|E|the EU line|EU · MAX €50|
3.25|E|the three banks on the street; a line runs up from each to one supplier box above them|THE BIGGER LIMIT · THE SAME SUPPLIER|
3.26|M|the Bank of England front again, a name card|THE GOVERNOR OF THE BANK OF ENGLAND → the clip|
K4b|C|ORIGINAL FOOTAGE Bailey: the real cut full frame (9.9 s)|lower third ORIGINAL FOOTAGE · GOVERNOR BAILEY, BANK OF ENGLAND · PRESS CONFERENCE, 26 NOV 2026|
3.27|E|US map: one contractor node, lines to four states that go dark at once|A SINGLE CONTRACTOR · CGI · ARIZONA · ILLINOIS · IOWA · WYOMING (tag AP · 10 DEC 2026)|
3.28|M|the street with the three banks, two gold ticks beside them|THREE BANKS PROTECT YOU FROM · FAILURE ✓ · LOCKOUT ✓|
3.29|M|lines from all three banks to the one supplier box, it cracks cyan|NOT FROM · SHARED WEAK POINT ✗|
3.30|M|the gold ring of the channel with many small people around it|THE GOOD TAKEOFF · GOES WELL FOR EVERYBODY|
3.31|M|the ring pulses|WANT THAT TOO?|
3.32|M|click|SUBSCRIBE|
3.33|W|LEITBILD: the bank with the golden crack, you on the steps|THE PART NO SAVER CAN FIX: the crack glows|A
3.34|W|in your hands the coin splits in three|YOU CAN SPLIT YOUR MONEY|A
3.35|W|the temple stands as one, the crack runs through all of it|A BANK CANNOT SPLIT ITSELF|A
3.36|M|three lines PAYCHECK · MORTGAGE · PENSION run into one bank|PAYCHECK · MORTGAGE · PENSION → BANKS|
3.37|E|the question over the bank|WHO PROTECTS THE BANK?|MR
4.01|M|HARD CUT (the question's arc rhymes with a shield): the bank at night, guardians' shields light round it|THE GUARDIANS HAVE STARTED|
4.02|M|a round table, seven seats light, a drill plan between them|G7 FINANCE MINISTERS · REHEARSE A.I. CYBERATTACKS TOGETHER (tag G7 · 15 OCT 2026)|
4.03|E|one letter goes to a row of banks, each sends an action plan back|EUROPEAN CENTRAL BANK → EVERY MAJOR BANK: ACTION PLAN (tag ECB · 7 JULY 2026)|
4.04|M|a lit circle round the bank, darkness beyond it|KNOWN ✓ · UNKNOWN ?|
4.05|M|the lab building, its doors closed|BEHIND THE DOORS OF A.I. LABS|
4.06|E|timeline: the attacked company goes public first|16 JULY · HUGGING FACE GOES PUBLIC|
4.07|E|the lab's mark lands later|21 JULY · OPENAI CONFIRMS · DAYS LATER|
4.08|E|chapter card 1 of 3|1 OF 3 · PROTECT INSIDERS|
4.09|E|quote card|“WE NEED WHISTLEBLOWER PROTECTIONS.” · HINTON|
4.10|M|a person inside the lab box, a line of speech leaves the box freely|FREE TO SPEAK|
4.11|E|map of Europe, the EU lights|EU · SINCE AUG 2026|
4.12|E|California lights|CALIFORNIA · SINCE JAN 2026|
4.13|E|a bill page waits in a tray|S. 1792 · WAITING IN THE SENATE SINCE MAY 2025|
4.14|E|gold stamp|SHOULD PASS|
4.15|S|the arena at night, no human at the screens, log lines run|WHAT IF NO HUMAN NOTICES?|
4.16|E|in the arena agents rewrite rows of THEIR OWN LOG (cyan); the GRADER box still gives ticks|SOME AGENTS TRIED TO FALSIFY THEIR OWN RECORDS · ≥ 20 % SHOWED INTEREST IN TAMPERING WITH THEIR LOGS (tag METR · 26 AUG 2026)|
4.17|E|chapter card 2 of 3|2 OF 3 · OUTSIDERS INSIDE|
4.18|S|human scene: three examiners walk into the lab with notebooks, six days and nights pass in its windows (6 dots fill)|INDEPENDENT EXAMINERS · 6 DAYS ON SITE · NO PAYMENT (tag METR · SIX DAYS ON SITE AT OPENAI · NO PAYMENT TAKEN)|
4.19|E|a card|VOLUNTARY|
4.20|E|the card is overstamped|REQUIRED BY GOVERNMENTS|
4.21|E|two words, one ticked one struck|RULE ✓ · FAVOR ✗|
4.22|E|America lit left, China dark right, a dashed border between; a law page (PROTECTS INSIDERS) slides right and stops dead at the border|A LAW · STOPS AT THE BORDER|
4.23|E|from the two countries two lines (gold, cyan) race up toward one bright point|THE RACE TOWARD SUPERINTELLIGENCE · USA · RIVAL POWERS · CHINA|
4.24|E|the race dims, the quote rises over it word by word|“AS CRAZY AS THE RACE TO WIN A NUCLEAR WAR” — GEOFFREY HINTON (tag FLI interview)|
4.25|E|chapter card 3 of 3; under it two points, a gold line draws between them, signals run|3 OF 3 · A DIRECT LINE · EVEN RIVALS LEARNED TO TALK|
4.26|E|world map: Cuba flashes, Washington and Moscow light, a gold arc draws between them, signals run along it|CUBAN MISSILE CRISIS · WASHINGTON · MOSCOW · 1963 · DIRECT LINE (tag HOTLINE AGREEMENT · GENEVA · 20 JUNE 1963)|
4.27|E|the map pulls back to Beijing; a second arc draws Washington – Beijing|BEIJING · SEPT 2026 · DIALOGUE + INCIDENT CHANNEL (tag WHITE HOUSE FACT SHEET · 25 SEPT 2026)|
4.28|E|the new arc turns dashed|On paper.|
4.29|E|two notes hang on the dashed arc, each crossed|NOVEMBER MEETING · did not happen ✗ · THE CHANNEL · no word ✗ (tag FINANCIAL TIMES · 13 DEC 2026)|
4.30|E|the arc fills solid gold, signals run along it|IT SHOULD EXIST · BEFORE THE DAY IT IS NEEDED|
4.31|M|the network of H.02 again, three warning marks light and dim, the name card; the camera pushes into it|GEOFFREY HINTON · FOR ALL HIS WARNINGS · STILL SAYS THIS → the clip|
K2|C|ORIGINAL FOOTAGE Hinton: the real cut full frame (6.6 s, the interviewer's 'Mhm' replaced with room tone)|lower third ORIGINAL FOOTAGE · GEOFFREY HINTON · FUTURE OF LIFE INSTITUTE · RECORDED MID-2026|
S.01|E|the clip shrinks into a frame: the first picture of the film again (the bank, HINTON: AI WILL BREAK THE BANKS)|IS HE RIGHT ABOUT THE BANKS?|
S.02|E|a stamp lands on the thesis in the frame|FORECAST · A.I. WILL BREAK THEM · STILL A FORECAST|
S.03|E|the crack in the frame flares; a tick; three central banks with a bank icon each|THE DANGER IS REAL ✓ · BANK OF ENGLAND · FEDERAL RESERVE · BANK OF GHANA · CENTRAL BANKS SAY SO|
S.04|M|the street with the three banks, a coin stack before each door|HIS THREE BANKS?|
S.05|M|a gold tick; a dashed LIMIT line closes over each stack|A SOUND HABIT ✓ · WITH LIMITS|
S.06|M|the night room: you with the phone by the window, a list panel opens|SO DO · YOUR PART|
S.07|M|item 1 ticks|CHECK YOUR INSURANCE LIMIT ✓|
S.08|M|item 2 ticks|KEEP AN ACCOUNT AT A SECOND BANK ✓|
S.09|M|item 3 ticks|REPORT A STRANGE PAYMENT FAST ✓|
S.10|M|through the window: a parliament dome at night, its windows light, you walk up to it|ASK YOUR LAWMAKERS · THE PART NO SAVER CAN DO ALONE|
S.11|M|item 1 with a speech icon|PROTECTION FOR INSIDERS WHO SPEAK|
S.12|M|item 2 with a magnifier|EXAMINERS INSIDE THE LABS|
S.13|M|item 3: a dashed line between two points turns solid gold on 'actually exists'|A DIRECT LINE THAT ACTUALLY EXISTS|
S.14|W|LEITBILD: your coin splits in three, a gold ring closes round you|SPLITTING YOUR SAVINGS · PROTECTS YOU|A
S.15|W|wow: many people walk up and stand with you on the steps; the crack fills with a gold seam from the top down|ONLY ALL OF US · CAN PROTECT · THE BANK|A *
S.16|M|a light rises out of the seam into the left sky and becomes the channel's gold ring|THE GOOD TAKEOFF · GOES WELL FOR EVERYBODY · NOT ONLY FOR THE SAVERS WHO SAW IT COMING|
S.17|M|the ring pulses|WANT THAT TOO?|
S.18|M|click on the ring's button|SUBSCRIBE → SUBSCRIBED|
S.19|M|a strip of three frames: sketch → flat → final|HOW FILMS LIKE THIS ARE MADE|
S.20|M|a SOON stamp on the last frame|I WILL SHARE MY KNOWLEDGE · SOON|
S.21|M|a comment card slides in under the strip, a pin drops on it|PINNED COMMENT · WAITLIST|
S.22|E|THE BANK'S COMPUTER of H.10 again, your row lights|SOMEWHERE ON A BANK'S COMPUTER · A NUMBER · WITH YOUR NAME|
S.23|W|the computer shrinks into the bank's crack; pull back to the leitbild: the bank, the gold seam, the people on the steps|IT IS WORTH · GUARDING TOGETHER|A
END|W|END PICTURE 15 s: the leitbild in calm, no text, the sky and city on the left free for the end cards; stars twinkle, the seam breathes, the camera floats|(end screen)|
"""
rows = []
for l in R.strip().splitlines():
    p = l.split('|') + ['', '']
    rows.append({'id': p[0], 'type': p[1], 'pic': p[2], 'shows': p[3], 'flag': p[4].strip()})
assert len({r['id'] for r in rows}) == len(rows), 'duplicate row id'
json.dump([{'id': r['id'], 'type': r['type'], 'flag': r['flag']} for r in rows], open(CODE + '/data/rows.json', 'w'), indent=0, ensure_ascii=False)
if TF:
    T = json.load(open(TF)); times = {l['id']: l['start'] for l in T['lines']}
    for s in T.get('slots') or []: times.setdefault(s['id'], s['start'])
    if 'END' not in times: times['END'] = T['end_screen']['start'] if T.get('end_screen') else T['duration'] - 15
    miss = [r['id'] for r in rows if r['id'] not in times]; extra = [k for k in times if k not in {r['id'] for r in rows}]
    if miss or extra: raise SystemExit(f'rows not in the timing file: {miss} · timing rows without a shot row: {extra}')
    live = sorted(rows, key=lambda r: times[r['id']])
    Wt = {'E': 1, 'M': .5, 'W': 0, 'S': 0, 'C': 0}; tot = acc = 0; per = {}
    yes = {'E': 'ja', 'M': 'halb', 'W': 'nein', 'S': 'nein', 'C': 'nein'}
    body = []
    for i, r in enumerate(live):
        a = times[r['id']]; b = times[live[i + 1]['id']] if i + 1 < len(live) else T['duration']
        if i == 0: a = 0.0
        d = b - a; tot += d; acc += Wt[r['type']] * d; per[r['type']] = per.get(r['type'], 0) + d
        body.append(f"| {r['id']} | {int(a // 60)}:{a % 60:04.1f} | {d:.1f} | {r['type']} | {yes[r['type']]} | {r['pic']} | {r['shows']} | {r['flag']} |")
    lines = ["# Film 105 · Shotliste (eine Zeile = ein Satz = ein Bild) · erzeugt von tools/shots105.py", '',
             f'Timing: `{TF}` · Zeiten = Satzanfang laut timing.json (lines); Zeile läuft bis zum nächsten Satz', '',
             f'**Erklärgrafik-Anteil (E 1 · M 0,5 · W/S/C 0, je Sekunde): {100 * acc / tot:.1f} %** (Ziel 60–70 %) · {len(live)} Zeilen · Film {T["duration"]:.1f} s · '
             + ' · '.join(f'{k} {v:.0f} s' for k, v in sorted(per.items())), '',
             'Typen: E = Erklärgrafik · M = Grafik auf einem Szenen-Objekt (halb) · W = Leitbild (Bank mit goldenem Riss, Thumbnail A) · S = Szene · C = Originalclip.',
             'Flags: A = Leitbild-Anker (4: H.01, 3.33–3.35, S.14–S.15, S.23/END) · * = Wow des Akts · MR = Mid-Roll: harter Bildschnitt direkt nach der Frage.', '',
             '| id | Start | s | Typ | Erklärgrafik | Bild (was gezeigt wird) | zeigt wörtlich | Flag |', '|---|---|---|---|---|---|---|---|'] + body
    open(CODE + '/docs/shots.md', 'w').write('\n'.join(lines) + '\n')
    print(f'{TF}: share {100 * acc / tot:.1f} %, {len(live)} rows, duration {T["duration"]:.1f}', {k: round(v) for k, v in per.items()})
else:
    print('no timing file yet: rows.json written only')
