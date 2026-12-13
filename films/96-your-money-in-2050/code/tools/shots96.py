#!/usr/bin/env python3
"""Film 96 'Your Money in 2050 If We Get AI Right' · shot list, REGELN §13 (one picture per sentence, explainer share 60-70 %+).
One row per sentence (clips and the end screen are rows too). Writes docs/shots.md with the numbers computed on the timing file and
data/rows.json (read by film.mjs and the stubs). Re-run after every timing change or row edit:  python3 tools/shots96.py [timing.json]
Timing (first that exists): argv · $TIMING · code/audio/timing.json (the audio agent, real VO) · <ROOT>audio/timing.json.
Types: S = SCENE (a place, a feeling) · M = MIX (graphic / type ON a scene object: the statement over the plain, the stub on the table)
· E = EXPL (pure explainer graphic on the night ground) · C = CLIP. Weights (§13.2): E 1 · M .5 · S 0 · C 0. Target 60-70 %+.
Row format: id | phrase (first words of the sentence; found sequentially after the previous row) | type | shows literally | new motif (y / n = beat)
| carrier → next (an element of THIS picture that turns into a form of the next, §13.5a) | flag (A = leitbild anchor: THE GLOWING STATEMENT
over the night plain + you, * = wow of the chunk, MR = mid-roll point: hard picture cut right after this row, SUB = subscribe call).
On-screen numbers: every number carries its source and date in the picture; values from skript/faktencheck.md §1 + ampelseite.md (12.12.).
The 2050 statement itself is a SCENARIO: its bars carry no invented amounts (bars only, no figures)."""
import json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__)); CODE = os.path.dirname(HERE)
ROOT = os.environ.get('F96ROOT', '/mnt/project-files/scenario/film-96-money-2050/').rstrip('/') + '/'
def ok(f):
    try: return any('payday' in w['w'].lower() for w in json.load(open(f))['words'])
    except Exception: return False
CANDS = [a for a in sys.argv[1:2]] + [os.environ.get('TIMING', ''), CODE + '/audio/timing.json', ROOT + 'audio/timing.json']
TF = next(f for f in CANDS if f and os.path.exists(f) and ok(f))
R = r"""
H.01|Your money in twenty|M|ANCHOR (thumbnail A): the night plain, soft hills, a town with lit windows; a giant glowing pay slip rises like a moon behind the hills, its top edge curled; small cyan discs (machines) work the far fields; you (yellow raincoat, seen from behind) on the near hill. Type 2050 PAYDAY (2050 gold) on "statement"; tag SCENARIO · 2050 · IF WE GET A.I. RIGHT|y|the slip's head band|A
H.02|Payday|M|push towards the slip; its head band reads PAYDAY · MARCH 2050|n (beat)|the slip (portal into it)|
H.03|You open it|E|the statement, frontal and flat: cream paper, head PAYDAY · MARCH 2050, the curl unrolls|y|the blank lines|
H.04|A handful of lines|E|five blank line slots shimmer in one after another (label dashes + empty bar tracks); a gold vertical line on the right edge of the bar field: ENOUGH TO LIVE WELL|n (beat)|line 1|
H.05|The first is your wage|E|line 1 writes WAGE; its bar (blue) grows from the left|y|the wage bar|
H.06|It's smaller than today's|E|a dashed ghost bar TODAY sits longer above it; the 2050 wage bar settles shorter|n (beat)|the ghost mark|
H.07|You worked fewer hours|E|under the wage line a strip of five work-day blocks; two of them go dim: FEWER HOURS|n (beat)|the dim blocks|
H.08|Machines did the rest|E|small cyan discs (machines) glide into the two dim blocks and light them cyan|y|the cyan discs|
H.09|And yet the total|E|the TOTAL line at the bottom: its gold bar runs past the TODAY ghost mark (bigger than your paycheck today)|y|the total bar|*
H.10|So if machines do most|E|the cyan discs multiply over the work strip; the empty middle lines glow; type WHO PAYS YOU?|n (beat)|the statement flips over|
H.11|Today, your paycheck|E|tag TODAY: the statement flips like a sheet of paper; its back is today's PAY STUB; from the gross line three threads run out to three small blocks: SOCIAL SECURITY · MEDICARE · THE GOVERNMENT|y|the threads|
H.12|Most of what the|E|U.S. federal revenue as one long bar beside the stub; the part that comes from work (about two thirds) fills blue: TAXES ON WORK ≈ 2/3 · RAND, 31 AUG 2026|y|the revenue bar|
H.13|Shrink the wage|E|the stub's wage row shrinks; the threads thin and the safety-net blocks they feed shrink with them: THE MONEY FOR THE SAFETY NET|n (beat)|the threads|
H.14|But a new line already pays|E|a new gold-edged line slides into the stub between the rows|y|the new line (portal into it)|
H.15|In America, a newborn|E|inside the new line: a cradle silhouette (indigo) and a small card CHILD ACCOUNT · U.S. STOCK INDEX FUND ("TRUMP ACCOUNT" small); a slice of a rising market line drops into the card; PAID BY THE GOVERNMENT · U.S. LAW, 2025|y|the slice|
H.16|The slice is small|E|the slice beside the gold line ENOUGH TO LIVE WELL: tiny|n (beat)|the slice|
H.17|The big money would have|E|a large cyan disc (the machines) rises behind; a gold stream runs from it towards the card and stops short: THE BIG MONEY?|y|the card shrinks into line 2 of the 2050 statement (pull)|
H.18|A.I. can fill in the numbers|E|the 2050 statement again: the cyan disc passes over it and fills the bars with light, line by line, by itself; the labels stay blank|y|the bars|
H.19|But we have to write|E|a gold pen-stroke of light writes the first label: WAGE; type WE WRITE THE LINES (WRITE gold)|y|the statement (c02 starts on it)|
A.01|In the good version, your|E|tag THE GOOD VERSION: the statement (seam); the WAGE line lights, its bar warms from blue to gold; beside it a four-block week (FEWER HOURS) and two silhouettes: you helping a person (WORK THAT NEEDS A PERSON)|y|the wage row|
A.02|But look at your pay stub|M|TODAY: your pay stub on the kitchen table under one lamp; its deduction rows light one by one on their words: FEDERAL INCOME TAX · SOCIAL SECURITY · MEDICARE|y|the deduction rows|
A.03|Taxes on work bring|E|the three rows lift off and stack into the bar of U.S. federal revenue: ≈ 2/3 = TAXES ON WORK · RAND, 31 AUG 2026|y|the 2/3 block|
A.04|In simulations, that money|E|under the 2/3 block a row of worker silhouettes; cyan discs replace them one by one and the block cracks: stamp "HIGHLY VULNERABLE" · RAND SIMULATION, 25 AUG 2026|y|the stamp|*
A.05|So far, most evidence|E|a jobs line runs on calm and flat: NO BROAD A.I. EFFECT ON JOBS SO FAR · CONGRESSIONAL RESEARCH SERVICE, 18 NOV 2026|y|the flat line|
A.06|That leaves time to build|E|the flat line becomes a ruler; new statement lines are drawn above it, not tied to the wage row: LINES THAT DON'T DEPEND ON WORK|y|the new lines|
A.07|Could they ever add up|E|the new lines stack up towards the gold line ENOUGH TO LIVE WELL; a gap stays; ? in the gap|y|the gap|
A.08|The next one on your|E|the 2050 statement: the second line slot glows|n (beat)|line 2|
B.01|Your account|E|line 2 writes YOUR ACCOUNT|y|the account bar|
B.02|Money that has grown|E|the account bar grows year by year; behind it hundreds of tiny company blocks fill a field (SPREAD ACROSS HUNDREDS OF COMPANIES)|y|the company blocks|
B.03|Today, that line has begun|E|tag TODAY · USA: the blocks gather into one child-account card (CHILD ACCOUNT · "TRUMP ACCOUNT")|y|the card|
B.04|By the government's count|E|a field of dots fills: ~70 MILLION ACCOUNTS FOR CHILDREN · WHITE HOUSE, 1 DEC 2026 (~72 MILLION PER CNBC, 11 DEC)|y|the dot field|
B.05|American babies born now|E|one dot becomes a card: $1,000 TO START · U.S. CITIZENS WITH A SOCIAL SECURITY NUMBER · BORN 2025-2028 · MUST BE CLAIMED (a CLAIM box)|y|the $1,000|
B.06|Left alone, that thousand|E|a growth curve from $1,000 at birth to ~$23,840 at 65 (counter): ASSUMES 5 % A YEAR AFTER INFLATION · NO FURTHER DEPOSITS · IN TODAY'S MONEY|y|the curve|*
B.07|Real, but small|E|the ~$23,840 bar next to the gold line ENOUGH TO LIVE WELL: small|n (beat)|the small bar|
B.08|And if you're already grown|E|you (raincoat) stand beside the curve; its start (BORN 2025-2028) lies far behind you|y|you|
B.09|So you need a line that|E|line 3 of the statement glows gold: A SHARE OF WHAT THE MACHINES EARN; a cyan disc beside it|y|the disc|
B.10|Will they earn that much|E|the cyan disc with a short growth line; ?|n (beat)|the growth line|
B.11|The economist Tyler Cowen|E|name card TYLER COWEN · ECONOMIST, GEORGE MASON UNIVERSITY; IMPRESSIVE · THE MONEY COMES SLOWLY (word by word); the card opens into the clip plate|y|the plate|
C4b||C|CLIP C4b Tyler Cowen · ORIGINAL FOOTAGE (DWARKESH PODCAST · JAN 2025)|y|the plate folds back into the growth line|
B.12|Half a point sounds|E|two lines: +0.5 PERCENTAGE POINT A YEAR barely above the flat one|y|the two lines|
B.13|Over decades, it's enormous|E|the two lines run over 40 years and spread apart: ≈ +22 % AFTER 40 YEARS (1.005^40)|y|the gap|*
B.14|So who would pay you|E|the gap between the lines glows gold; a ? at its end|n (beat)|HARD CUT (mid-roll) on the ? → the light of the oil platform|MR
C.01|A city in Brazil|M|hard cut: tag MARICÁ, BRAZIL · TODAY: a coastal city at dusk, the light of an offshore oil platform on the horizon (where the ? was)|y|the platform light|
C.02|In Maricá, people shop|S|a market stall; a shopper pays with a phone showing MUMBUCA; the currency works only inside the city outline|y|the phone|
C.03|Tens of thousands of lower-income|E|a month strip; each month mumbuca tokens drop into lit homes: TENS OF THOUSANDS OF LOWER-INCOME RESIDENTS · PAID FROM OIL ROYALTIES · PREFEITURA DE MARICÁ, NOV 2026|y|the tokens|
C.04|The town did this itself|E|the city hall stamps the programme itself: A CITY PROGRAMME|n (beat)|the stamp|
C.05|It isn't for everyone|E|the list of recipients; some rows are struck through: NOT FOR EVERYONE · THE LIST HAS BEEN CUT|y|the list|
C.06|But it pays, every month|E|the next month's tokens drop: EVERY MONTH|n (beat)|the token|
C.07|Your statement has a line|M|ANCHOR: the glowing statement over the night plain, you on the hill; line 3 YOUR SHARE lights gold|y|the share line|A
C.08|But A.I. has no oil well|E|the oil derrick of Maricá beside the cyan disc; under the disc: no well|y|the empty ground|
C.09|So what could fill it|E|the empty share bar; a chapter bar appears and counts: 1 PUBLIC MONEY · 2 WORKERS · 3 EVERYONE|y|the chapter bar|
C.10|Start with public money|E|chapter card WAY 1 OF 3 · PUBLIC MONEY|y|the card|
C.11|When the public pays in|E|a coin of public money flows into an A.I. building, a share card flows back: AS WASHINGTON DID WITH INTEL · AUG 2025|y|the share card|
C.12|Georgia, Virginia and Texas|E|three bars: GEORGIA ~$1.2 BN · VIRGINIA ~$1.9 BN · TEXAS ~$1.3 BN A YEAR, sum ≈ $4 BN A YEAR IN TAX BREAKS FOR DATA CENTERS · GOOD JOBS FIRST, OCT 2026 · VIRGINIA REPORT, 2 JAN 2026 · TEXAS TRIBUNE, APR 2026|y|the sum|
C.13|A share for every public|E|the $4 BN gift (ribbon) turns into a stack of share cards for the public: GIFT → OWNERSHIP|y|the stack|*
C.14|But it only grows as fast|E|the stack grows only as the public-money tap drips: LIMIT · GROWS WITH PUBLIC MONEY ONLY|n (beat)|the tap|
C.15|So add the people who build it|E|chapter card WAY 2 OF 3 · WORKERS|y|the card|
C.16|At one maker of cooling|M|a factory floor at night, cooling units, cyan glow of a rack at the back; rows of worker silhouettes, each gets a small gold share token: AROUND 600 MOSTLY FRONTLINE WORKERS HELD A STAKE · FORTUNE, 29 MAR 2026|y|the tokens|
C.17|When the company was sold|E|counter ≈ $240,000 ON AVERAGE PER WORKER · SALE CLOSED JULY 2026 · FORTUNE|y|the counter|*
C.18|One called it|E|quote plate "LIFE-CHANGING" · A WORKER, IN FORTUNE, 29 MAR 2026|n (beat)|the quote|
C.19|But that reaches only|E|the tokens stay inside the factory fence; the town beyond stays dark: ONLY THAT PAYROLL|n (beat)|the fence|
C.20|To reach everyone, the share|E|chapter card WAY 3 OF 3 · EVERYONE|y|the card|
C.21|Take a tax on tokens|E|A.I. work as a stream of small tokens out of the cyan disc; a tax gate skims a slice: TOKEN = THE UNIT A.I. SELLS ITS WORK IN|y|the gate|
C.22|Bridgewater, an investment firm|E|bars: 2027 ~$150 BN · 2030 UP TO ~$600 BN · 35 % TOKEN TAX · BRIDGEWATER ESTIMATE, 4 AUG 2026|y|the bars|
C.23|It proposes using that money|E|the money buys share cards in A.I. companies, one per citizen (equal dots); quote "on an equal footing to every investor" · BRIDGEWATER, 4 AUG 2026|y|the share line of the statement (seam)|
D.01|But doesn't that hand|E|(seam) the statement with the gold share line; the shadow of a government building falls across it; ?|y|the shadow|
D.02|David Sacks, a tech adviser|E|name card DAVID SACKS · CO-CHAIR, PRESIDENT'S COUNCIL OF ADVISORS ON SCIENCE AND TECHNOLOGY · FORMER WHITE HOUSE A.I. & CRYPTO CZAR; quote plate "accelerate the corporate-government fusion we're already sliding toward" · X POST, 5 JUN 2026|y|the quote|
D.03|He rejects Bernie Sanders'|E|a bill plate S. 4825 (SANDERS): HALF OF THE BIGGEST A.I. COMPANIES TO THE PUBLIC; Sacks' card tilts away: REJECTS|y|the bill plate|
D.04|Not the goal, though|E|the name card opens into the clip plate|n (beat)|the plate|
C4a||C|CLIP C4a David Sacks · ORIGINAL FOOTAGE (ALL-IN PODCAST · 13 JUN 2026)|y|the plate folds back into the name card|
D.05|Fair worry|E|the share line; the government shadow lifts|n (beat)|the share card|
D.06|So the share shouldn't sit|E|the share card slides out of the government building|y|the card|
D.07|It should sit with you|E|the card lands in your hand (raincoat); four empty test boxes: FOUR TESTS|y|the boxes|
D.08|The same rights as any|E|test 1 lights: SAME RIGHTS AS ANY SHAREHOLDER|n (beat)|test 2|
D.09|A payout written into law|E|test 2 lights: PAYOUT WRITTEN INTO LAW|n (beat)|test 3|
D.10|Paid automatically|E|test 3 lights: PAID AUTOMATICALLY|n (beat)|test 4|
D.11|And run by an independent|E|test 4 lights: AN INDEPENDENT BOARD, NOT MINISTERS; all four glow gold|n (beat)|the four boxes|*
D.12|Voluntary gifts are a start|E|gift boxes reach a few dots; a rule (one long line of law) reaches every dot: ONLY A RULE REACHES EVERYONE|y|the line of law|
D.13|And a share is a return|E|a loop: public money in → share back: A RETURN ON WHAT THE PUBLIC PUTS IN|n (beat)|the loop|
D.14|So what could swallow|E|the full share bar on the statement; a ? at its end|n (beat)|HARD CUT (mid-roll) on the ? → the minus sign|MR
E.01|The next line on your statement|E|hard cut: the statement, line 4 writes itself with a MINUS sign: − RENT (the one rose accent)|y|the minus bar|
E.02|It decides what every other|E|the rent bar grows and draws a little from every other bar: EXTRA MONEY TENDS TO FLOW TO WHAT CAN'T BE MADE MORE OF|y|the flows|
E.03|One French study found|E|one euro of housing aid splits: 78 CENTS END UP IN HIGHER RENT · FACK, LABOUR ECONOMICS, 2006|y|the split euro|
E.04|So does every extra dollar|E|a dollar hovers over the rent line; ?|n (beat)|the dollar|
E.05|It doesn't have to|E|the dollar turns away from the rent line|n (beat)|the dollar|
E.06|In Kenya, a charity handed|M|tag KENYA: villages from above, cash drops in: CASH WORTH MORE THAN 15 % OF THE LOCAL ECONOMY · EGGER ET AL., ECONOMETRICA, 2022|y|the villages|
E.07|Prices rose a tenth|E|a price line barely moves: +0.1 %; bars SHOPS · WORKSHOPS grow: THEY SOLD MORE|y|the bars|*
E.08|The prices that seemed to move|E|two labels lift slightly: WAGES · LAND|n (beat)|LAND|
E.09|You can build more homes|E|homes stack up, the ground under them stays the same size: MORE HOMES · NOT MORE GROUND|y|the ground|
E.10|So two fixes come first|E|two cards: 1 LET PEOPLE BUILD · 2 TAX THE LAND'S VALUE, NOT THE BUILDING (the ground under the house glows, the house stays dim)|y|card 2|
E.11|Denmark taxes land|E|tag DENMARK: a land-tax card GRUNDSKYLD|y|the card|
E.12|Homeowners there pay most|E|a split bar: HOMEOWNERS 59.9 % · DANMARKS STATISTIK, DEC 2025; THAT'S THE PRICE|n (beat)|the bar|
E.13|Switzerland does it with the air|E|tag SWITZERLAND: fees on CO₂ AND VOC (SOLVENTS) flow into a pool, then back out, the same to every resident (a baby, a grandmother)|y|the pool|
E.14|About sixty francs a year|E|counter CHF 61.80 PER PERSON (2026) · CHF 57 (2027) · CO₂ + VOC LEVIES · EGK / BAFU|y|the counter|*
E.15|Use little, and you come out|E|two households: the one that burns little gets back more than it paid: +|n (beat)|the plus|
E.16|Price what's scarce|E|the statement: the rent line with a price tag of light on the ground|n (beat)|the rent line|
E.17|Give it back to everyone|E|the rent line's money flows back out as equal dots|n (beat)|the dots|
E.18|Then the minus line stays|E|the minus bar shrinks, the share bar stays full: YOUR SHARE STAYS YOURS|y|the statement over the plain|
S.01|This channel exists for one|M|the anchor (statement over the plain, you on the hill), quiet mark THE GOOD TAKEOFF|y|the statement|SUB
S.02|Want that too|M|beat|n (beat)|the statement|
S.03|Then subscribe|M|beat: SUBSCRIBE lights once (no QR)|n (beat)|the TOTAL line|
F.01|Which leaves the total|M|ANCHOR: the statement over the plain; the TOTAL line writes itself|y|the total bar|A
F.02|Does it reach the line|E|the total bar runs towards the gold line ENOUGH TO LIVE WELL|n (beat)|the total bar|
F.03|Today's examples say|E|it stops short: NOT YET|n (beat)|the gap|
F.04|Alaska's yearly oil check|E|a check from ALASKA'S OIL FUND rises in the gap and falls far short of the gold line: WELCOME, NOT A LIVING|y|the check|
F.05|Norway's newest budget|E|tag NORWAY: the oil fund as a large disc of light; a slice ≈ $11,000 PER RESIDENT flows to the STATE BUDGET, not to people · BUDGET 2027 · FINANS NORGE, 7 OCT 2026|y|the slice|
F.06|And only after decades|E|decades of saving fill the disc (1996 → today); a rule card: OVER TIME, SPEND NO MORE THAN THE EXPECTED RETURN|y|the rule card|
F.07|The finance minister remembers|E|name card JENS STOLTENBERG · NORWAY'S FINANCE MINISTER; the card opens into the clip plate|y|the plate|
C2b||C|CLIP C2b Jens Stoltenberg · ORIGINAL FOOTAGE (NBIM · IN GOOD COMPANY · 10 JUN 2026)|y|the plate folds back into the fund disc|
F.08|So an A.I. share starts|E|the share bar on the statement, small: FOR YEARS, A TOP-UP, NOT A LIVING|y|the statement (seam)|
F.09|And what does it cost|E|(seam) the statement; two weights hang from the share line: ? COST|y|the weights|
F.10|Investors give up a slice|E|a company pie gives a slice to the public; the cyan disc gets a small weight (A BIT MORE EXPENSIVE); TAX FOUNDATION: WOULD SLOW ADOPTION · FORTUNE, 5 JUN 2026|y|the pie|
F.11|In return, everybody owns|E|equal dots, each holding a piece of what A.I. builds|n (beat)|the dots|
F.12|In the good version, it goes|E|tag SCENARIO · IF WE GET A.I. RIGHT: a timeline 2030 · 2035 · 2040 · 2050 runs across the statement|y|the timeline|
F.13|Twenty thirty|E|2030: a public dollar goes into A.I., a share comes back|n (beat)|2035|
F.14|Twenty thirty-five|E|2035: an INDEPENDENT FUND pours into every child account and a first small payout to every adult; the share bar grows|n (beat)|2040|
F.15|Twenty forty|E|2040: the token tax keeps adding shares; the share bar grows with the cyan disc|n (beat)|2050|
F.16|Twenty fifty: the statement|M|ANCHOR: 2050: the statement in your hand, glowing, the town below|y|the statement|A *
F.17|And if we never decide|E|the statement; ?|n (beat)|HARD CUT (mid-roll) on the ? → the blank share line|MR
G.01|Then the share line stays|E|hard cut: the statement, darker; the SHARE line stays blank (dashed)|y|the blank line|
G.02|Rent eats into a shrinking|E|the rose rent bar eats into the shrinking wage bar|n (beat)|the wage bar|
G.03|And the gains go to whoever|E|gold streams flow past you up to a few owners on a hill of cyan machines|y|the hill|
G.04|So does the total reach|M|ANCHOR: the statement over the plain; ?|y|the total bar|A
G.05|In the good version, yes|E|the total bar crosses the gold line: YES|n (beat)|the total bar|*
G.06|Not from one giant check|E|one giant check, crossed out|y|the check|
G.07|From four lines working together|E|four lines light up in turn: A SMALLER WAGE · AN ACCOUNT THAT GREW · A SHARE THAT GROWS WITH THE MACHINES · RENT THAT CAN'T SWALLOW IT|y|the four lines|
G.08|And which line has to be|E|the four lines; ?|n (beat)|the share line|
G.09|The share|E|the share line lifts out of the statement, gold|n (beat)|the share line|
G.10|Today, the public still pays|E|tax breaks and grants flow from the public to A.I. buildings|y|the flows|
G.11|Ask now, and it's a trade|E|a two-way exchange: money in ⇄ share back: A TRADE, NOT A TAKING|y|the exchange|
G.12|Ask later, and the same share|E|later: only one arrow, the share pried out: MIGHT HAVE TO BE TAKEN|n (beat)|the arrow|
G.13|Norway's finance minister says|E|name card JENS STOLTENBERG · NORWAY'S FINANCE MINISTER; A CHOICE; the card opens into the clip plate|y|the plate|
C2c||C|CLIP C2c Jens Stoltenberg · ORIGINAL FOOTAGE (NBIM · IN GOOD COMPANY · 10 JUN 2026)|y|the plate folds back into three cards|
G.14|That asks something of us|E|three empty cards|y|card 1|
G.15|Decide while the sums|E|card 1: DECIDE WHILE THE SUMS LOOK SMALL|n (beat)|card 2|
G.16|Share with people who never|E|card 2: SHARE WITH PEOPLE WHO NEVER TOUCHED A.I.|n (beat)|card 3|
G.17|And leave the fund alone|E|card 3: LEAVE THE FUND ALONE IN HARD YEARS|n (beat)|the cards|
G.18|No rule writes itself|E|a blank rule sheet; a line of light waits to be written: NO RULE WRITES ITSELF|y|the sheet|
T.01|Three chances in the next|E|NEXT 12 MONTHS: three cards|y|card 1|
T.02|If there's an American child|E|card 1: a child account with a CLAIM box: CHECK FOR AN UNCLAIMED ACCOUNT|y|the account|
T.03|Michael and Susan Dell|E|dot grid 10 × 10 = their gifts, 9 of 10 dim: $250 PER CHILD · 25 MILLION CHILDREN · OVER 90 % UNCLAIMED · CNBC, 1 DEC 2026|y|the dim dots|*
T.04|That's free money in a|E|one dim dot lights gold: FREE MONEY IN A CHILD'S NAME|n (beat)|card 2|
T.05|When a data center asks|M|card 2: a hearing room, a data center model on the table; you raise your hand: ASK FOR A STAKE IN RETURN|y|the room|
T.06|A full room is hard|M|the room fills with silhouettes|n (beat)|card 3|
T.07|And ask your representatives|E|card 3: ASK YOUR REPRESENTATIVES WHICH PLANS THEY BACK|y|the card|
T.08|Bills for a public A.I. fund|E|two bill plates: S. 4825 · AMERICAN A.I. SOVEREIGN WEALTH FUND ACT · 18 JUN 2026 and H.R. 10044 · AI TAX AND WORK PROTECTION ACT · 6 AUG 2026 · INTRODUCED|y|the plates|
T.09|That's how a plan becomes|E|a bill plate folds into a line on the statement|n (beat)|the statement|
T.10|A.I. will fill in the numbers|E|the statement: the cyan disc fills the bars|n (beat)|the bars|
T.11|We write the lines|E|the labels write themselves in gold light|n (beat)|the labels|
T.12|And the first ones are already|E|the first labels (ACCOUNT, the bills) are already written|n (beat)|the statement over the plain|
T.13|This channel exists so that|M|the anchor, quiet mark THE GOOD TAKEOFF|y|the statement|SUB
T.14|Want that too|M|beat|n (beat)|the statement|
T.15|Then subscribe|M|beat: SUBSCRIBE lights once|n (beat)|the statement|
T.16|Want to learn how films|M|beat: LEARN HOW THESE FILMS ARE MADE|n (beat)|the statement|
T.17|I will share my knowledge|M|beat|n (beat)|the statement|
T.18|The waitlist is in|M|beat: WAITLIST · PINNED COMMENT|n (beat)|the statement|
T.19|Payday, twenty fifty|M|ANCHOR: the 2050 statement over the plain, all lines written|y|the total bar|A
T.20|The total clears the line|M|the total bar crosses the gold line ENOUGH TO LIVE WELL|n (beat)|the labels|*
T.21|And every line above it|M|each label briefly shows the question it began as (?) and settles back into its label|n (beat)|the end picture|
END||M|~15 s calm end picture: the statement over the plain on the left half, you on the hill, right half free for the end cards|n||
"""
ROWS = []
for line in R.strip().splitlines():
    f = line.split('|'); f += [''] * (7 - len(f))
    ROWS.append((f[0], f[1] or None, f[2], f[3], f[4], f[5], f[6]))
CHUNKS = [('c01', 'H.01', 'LEAD', 'Hook: the glowing 2050 statement over the plain (thumbnail A), payday, the lines, the smaller wage, machines did the rest, the bigger total, who pays you?; TODAY: the stub flips, taxes on work, the new line (child account), the big money, A.I. fills in the numbers, we write the lines'),
          ('c02', 'A.01', 'B1', 'line 1 WAGE: the good version, your pay stub today, 2/3 taxes on work, highly vulnerable, no broad effect yet, lines that do not depend on work'),
          ('c03', 'B.01', 'B1', 'line 2 YOUR ACCOUNT: hundreds of companies, ~70 million child accounts, $1,000 if claimed, ~$23,840 at 65, a share at any age, Cowen + C4b, half a point over decades · MR1'),
          ('c04', 'C.01', 'B1', 'line 3 YOUR SHARE: Maricá (mumbuca, oil royalties), anchor, three ways: public money (Intel, $4 bn tax breaks), workers (CoolIT $240,000), everyone (token tax, Bridgewater)'),
          ('c05', 'D.01', 'B2', 'the objection: Sacks quote, Sanders plan, C4a, four tests, a rule reaches everyone · MR2'),
          ('c06', 'E.01', 'B2', 'line 4 MINUS RENT: France 78 cents, Kenya +0.1 %, more homes not more ground, land tax, Denmark 59.9 %, Swiss CO₂ + VOC refund CHF 61.80'),
          ('c07', 'S.01', 'B2', 'subscribe 1; THE TOTAL: not yet, Alaska, Norway ≈ $11,000 per resident to the state, the rule, Stoltenberg C2b, starts small'),
          ('c08', 'F.09', 'B3', 'the cost (investors, Tax Foundation), the good version 2030 → 2050 (timeline), anchor the statement in your hand · MR3'),
          ('c09', 'G.01', 'B3', 'if we never decide (blank share line), YES from four lines, decide the share now, trade not taking, Stoltenberg C2c, three asks'),
          ('c10', 'T.01', 'B3', 'three chances (claim the account, Dell 90 % unclaimed, the hearing, two bills), we write the lines, subscribe 2, waitlist, payday 2050, end screen')]
W = {'E': 1.0, 'M': .5, 'S': 0.0, 'C': 0.0}
NAME = {'S': 'SCENE', 'M': 'MIX', 'E': 'EXPL', 'C': 'CLIP'}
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
def is_end(ws, j):
    return bool(re.search(r'[.?!]["”]?$', ws[j]['w'])) and not (ABBR.match(ws[j]['w']) and j + 1 < len(ws) and ws[j + 1]['w'][:1].islower())
def sentence_end(ws, s0):
    j = next(k for k, w in enumerate(ws) if abs(w['s'] - s0) < 1e-6); words = []
    while j < len(ws):
        words.append(ws[j]['w'])
        if is_end(ws, j): break
        j += 1
    return ' '.join(words), ws[j]['e'] if j < len(ws) else ws[-1]['e']
def main():
    st, TM = times(TF); dur = TM['duration']; ws = TM['words']
    a = [0.0] + [max(0, s - .35) for s in st[1:]]; b = a[1:] + [dur]
    L = [y - x for x, y in zip(a, b)]; span_s = sum(L)
    sec = {k: 0.0 for k in W}
    for r, l in zip(ROWS, L): sec[r[2]] += l
    share = sum(W[k] * v for k, v in sec.items()) / span_s * 100
    new = sum(1 for r in ROWS if r[4] == 'y'); fl = lambda f: [r[0] for r in ROWS if f in r[6].split()]
    anchors, wows, mrs, subs = fl('A'), fl('*'), fl('MR'), fl('SUB')
    ft = lambda x: f'{int(x // 60)}:{x % 60:04.1f}'
    starts = set(round(x, 3) for x in st); miss = []
    for j, w in enumerate(ws):
        if (j == 0 or is_end(ws, j - 1)) and round(w['s'], 3) not in starts: miss.append((w['s'], w['w']))
    o = ['# Film 96 · "Your Money in 2050 If We Get AI Right" · shot list (binding, one row per sentence)', '',
         f'Generated by `tools/shots96.py` from `{os.path.relpath(TF, CODE) if TF.startswith(CODE) else TF}` (real ElevenLabs VO, clip slots as placeholders), duration {dur:.1f} s. Edit the rows in the script, never this file. **Code anchors on row ids and phrases, never on seconds.**', '',
         '## 1 · Numbers (REGELN §13.2, computed before animating)', '',
         f'- **Explainer share (weighted E 1 · M .5 · S 0 · C 0): {share:.1f} %** over {ft(span_s)} (target 60-70 %+; the glowing statement over the plain, Maricá, the factory floor and the hearing carry feeling, the graphics carry understanding).',
         '- Seconds by type: ' + ' · '.join(f'{NAME[k]} {v:.0f} s ({v / span_s * 100:.0f} %)' for k, v in sorted(sec.items(), key=lambda kv: -kv[1])),
         f'- Rows: {len(ROWS)} · new motifs: {new} · leitbild anchors (THE GLOWING STATEMENT + you): {len(anchors)} ({", ".join(anchors)}) · wow moments (*): {len(wows)} ({", ".join(wows)}).',
         f'- Hard cuts planned: {len(mrs)}, exactly at the three mid-roll points (right after {", ".join(mrs)}: the question ends, the picture cuts on a rhyming shape; the audio has a ~1.8 s beat there). Every other boundary has a carrier out of the previous picture (§13.5a).',
         f'- Subscribe calls: {", ".join(subs)} (quiet mark, no QR). Course sentence T.16-T.18 (fixed wording). End screen: row END, the last 15 s, right half free.',
         ('- **Sentences without a row (script changed, add rows!):** ' + ', '.join(f'{ft(s)} "{w}…"' for s, w in miss)) if miss else '- Every sentence start has a row.', '',
         '## 2 · Chunks (builders: docs/BRIEF-builders.md)', '', '| chunk | builder | from | start | length | explainer share | contents |', '|---|---|---|---|---|---|---|']
    idx = {r[0]: i for i, r in enumerate(ROWS)}; per = {}
    for k, (c, first, who, txt) in enumerate(CHUNKS):
        i0 = idx[first]; i1 = idx[CHUNKS[k + 1][1]] if k + 1 < len(CHUNKS) else len(ROWS)
        ln = sum(L[i0:i1]); sh = sum(W[ROWS[i][2]] * L[i] for i in range(i0, i1)) / ln * 100; per[who] = per.get(who, 0) + ln
        o.append(f'| {c} | {who} | {first} | {ft(a[i0])} | {ft(ln)} | {sh:.0f} % | {txt} |'); print(f'{c} {who:4} {ft(a[i0])} ({a[i0]:.2f}) len {ft(ln)} share {sh:.0f} %')
    o += ['', 'Per builder: ' + ' · '.join(f'{k} {ft(v)}' for k, v in per.items())]
    print('per builder', {k: round(v) for k, v in per.items()})
    o += ['', '## 3 · Shots', '', '| ID | t | len | sentence | type | shows literally | motif new? | carrier → next | flag |', '|---|---|---|---|---|---|---|---|---|']
    for i, r in enumerate(ROWS):
        sent = ('[' + r[0] + ']' if r[0] != 'END' else '[end screen]') if r[1] is None else sentence_end(ws, st[i])[0]
        o.append(f'| {r[0]} | {ft(st[i])} | {L[i]:.1f} | {sent} | {NAME[r[2]]} | {r[3]} | {"yes" if r[4] == "y" else "no (beat)"} | {r[5]} | {r[6]} |')
    o += ['', '## 4 · Do not repeat (worlds of earlier films)', '',
          '- **#87 (the K of light, the K lying on the plain, threads pulling arms, the pay stub flying into a machine, Alaska vault, share vs bill split, 3 step cards):** the K does not appear (skript-v3 mentions a small K card for G.01 as a reference to #87: leave it out, the blank share line carries the counter-picture). Intel only as one share card without numbers beyond "AUG 2025"; Alaska without a number; no "a bill or a share", no "not charity".',
          '- **#95 (land before dividend, tax the land not the house, council meeting):** the land fix is two cards + the glowing ground under a dim house; the hearing (T.05) is a small room with a data center model, not a town hall in section.',
          '- **#88 (padlocks, hall of locks, globe), #79 / #74 (street 2050 cylinder, alarm clock, gold sun, dividend day), #23 (street in section):** no locks, no clocks or countdowns, no section cuts, no props in bright colours.',
          '- **#89 (Hinton clip), #97 (Cowen as a quote card), #99 (Norway / NVIDIA), #100 (Kenya multiplier):** Cowen only as clip C4b; Norway only as the fund disc + budget slice; Kenya only as prices +0.1 % and shops / workshops.',
          '- **#63 / #66 / #27 / #64 (machine blocks, price tags, receipts, coin piles):** money = the statement and its bars, cards and plates with sources; no coin piles, no hanging price tags.',
          '- **Thumbnail A details not taken over:** the small robots in the fields → cyan discs (machines); no robots anywhere. Thumbnails B / C are not in the film.',
          '- **Channel bans:** robots, brains, matrix rain, circuit boards, faces, real logos (names in type only), screenshots (documents rebuilt as plates with the exact wording), AI images. Any A.I. / machine = the cyan disc.']
    open(os.path.join(CODE, 'docs', 'shots.md'), 'w').write('\n'.join(o) + '\n')
    print(f'{len(ROWS)} rows · explainer share {share:.1f} % over {span_s:.0f} s · S {sec["S"]:.0f}s M {sec["M"]:.0f}s E {sec["E"]:.0f}s C {sec["C"]:.0f}s · new {new} · anchors {anchors} · timing {TF}')
    if miss: print('SENTENCES WITHOUT A ROW:', miss)
    tm = {r[0]: st[i] for i, r in enumerate(ROWS)}
    json.dump([{'id': r[0], 'phrase': r[1], 'type': r[2], 't': tm.get(r[0]), 'shows': r[3]} for r in ROWS], open(os.path.join(CODE, 'data', 'rows.json'), 'w'), ensure_ascii=False)
if __name__ == '__main__': main()
