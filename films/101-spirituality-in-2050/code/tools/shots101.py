#!/usr/bin/env python3
"""Film 101 'Spirituality in 2050 If We Get AI Right' · shot list, REGELN §13 (one picture per sentence, explainer share 60-70 %).
One row per sentence (clips, spoken quote cards and the end screen are rows too). Writes docs/shots.md with the numbers computed on the timing
file and data/rows.json (read by film.mjs). Re-run after every timing change or row edit:  python3 tools/shots101.py [timing.json]
Timing: argv · $TIMING · code/audio/timing.json (the audio agent, real VO).
Types: E = EXPL (pure explainer graphic: number, quote, mechanism, comparison, card) · M = MIX (graphic / type ON a scene object: the Sunday table,
the family disc, the candle + chip, the library) · W = WELT (the leitbild: the hill under the stars with the golden question, thumbnail A, and the
candle beside the chip, thumbnail B; weight 0) · S = SZENE (a place, a human moment; weight 0) · C = CLIP. Weights (§13.2): E 1 · M .5 · W 0 · S 0 · C 0.
Row format: id | phrase (first words of the sentence; found sequentially after the previous row) | type | shows literally | new motif (y / n = beat)
| carrier → next (an element of THIS picture that turns into a form of the next, §13.5a) | flag (A = leitbild anchor, * = wow of the chunk,
MR = mid-roll point: HARD picture cut right after this row, K = chapter card 'WAY n OF 4').
Rows named Q1 Q2 Q4 Q5 Q6 Q8 are the SPOKEN quotes: they anchor on the timing file's quote span {id, start, end}. Q3 (Altman) and Q7 (Dalai Lama)
are picture-only cards (not spoken): they live INSIDE rows 5.09/5.10 and 8.12 (see there), they have no row of their own."""
import json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__)); CODE = os.path.dirname(HERE)
def ok(f):
    try: return any('twenty' in w['w'].lower() for w in json.load(open(f))['words'])
    except Exception: return False
CANDS = [a for a in sys.argv[1:2]] + [os.environ.get('TIMING', ''), CODE + '/audio/timing.json']
TF = next(f for f in CANDS if f and os.path.exists(f) and ok(f))
R = r"""
H.01|This is spirituality|W|THE LEITBILD = thumbnail A: a dark hill in the foreground, two small figures in yellow raincoats sit on it seen from behind (you, the grandparent, hood up; your granddaughter, hood down, long hair), below them a night town with warm windows and a river line of lights, a deep night-blue sky with stars; a big glowing golden speech bubble with a serif "?" hangs in the sky (the hero light). Frame 0 = the thumbnail: PURPOSE IN 2050 big (bold, "IN 2050" gold); it sinks into the hill while SPIRITUALITY IN 2050 rises word by word on the spoken words|y|the golden "?" bubble|A *
H.02|If we get|W|beat: IF WE GET A.I. RIGHT settles under the title (cream serif, "RIGHT" gold); the camera starts to sink from the sky toward the town (the bubble rises out of frame top)|n|the town's lights|A
H.03|Superintelligence came|S|the town of 2050 at first light: night blue lifting to gold at the horizon; high above, a large calm cyan disc with slow rings hangs like a second moon (THE MACHINE, never a robot); small cyan points glide through the streets|y|the cyan points|
H.04|The machines do|S|closer, the streets at dawn: small cyan disc-head helpers carry crates, tend a field, sweep a square; no people at work|y|the helpers go still|
H.05|What you have now|M|the helpers finish and fade; the sun clears the hills; the big serif word TIME settles over the town; the HUD clock appears top right: 2050 · SUNDAY|y|one warm window|
H.06|Sunday morning|S|push through one warm window into THE SUNDAY TABLE (morning light): you in the yellow raincoat at the head, your granddaughter (yellow coat, hair) beside you, two indigo adults, bread, a teapot, a jug of flowers; on the shelf a small calm cyan disc on a stand (the family A.I.)|y|the table|*
H.07|The whole day|S|beat: the camera glides slowly along the table; through the window an open day (sun, hills, a path); the light moves; tag THE WHOLE DAY IS YOURS (small, cream)|n|the girl's hand|
H.08|Your granddaughter puts|S|closer on the girl: her hand sets the spoon down (accent on the spoon SFX ±2 frames); a small clink ring spreads from the bowl|y|the clink ring becomes the bubble|
H.09|Why are we here|M|the golden bubble rises from the girl and opens: "Why are we here?" (serif, cream on gold glow); the table dims around it, the bubble is the hero light|y|the bubble|*
H.10|You open your mouth|S|you half-turn toward her; a small breath line leaves you and stops short of the bubble|y|the breath line|
H.11|All your life|M|around you the urgent things of a life rise as flat cut-outs and drift away behind you: a briefcase, an alarm bell, a phone, a calendar page, a bill; tag ALWAYS MORE URGENT|y|the shelf|
H.12|And the family's|S|the cyan disc on the shelf wakes: its rings turn slowly toward the bubble, thin listening arcs|y|the disc's arcs|
H.13|She is about to|M|the bubble hangs between two sides: you (warm, left) and the disc (cyan, right); a thin answer line starts to grow from both|y|the warm side|
H.14|From you|S|beat: the warm side brightens: FROM YOU (cream serif)|n|the cyan side|
H.15|Or from the machine|S|beat: the cyan side brightens: OR FROM THE MACHINE; the disc grows to fill the right half|n|the disc grows|
H.16|It has read every|E|the disc big in the centre; scriptures stream into it from the left: a scroll, a codex, a palm-leaf bundle, a folding book (no symbols of one faith): EVERY SCRIPTURE|y|the stream|
H.17|Every philosopher|E|beat: a second stream of small bust silhouettes (plain profiles, no faces) and essay pages: EVERY PHILOSOPHER|n|the stream|
H.18|Every prayer ever|E|beat: thousands of tiny handwritten lines and folded paper slips: EVERY PRAYER EVER WRITTEN DOWN; the disc fills and glows|n|the full disc|
H.19|It could answer her|E|a one-second arc closes around the disc: 1 SECOND; a cyan answer bubble starts to form toward the girl|y|the answer bubble|
H.20|Gently|M|beat: the answer bubble softens, rounder, warm-edged: GENTLY|n|the bubble|
H.21|Confidently|M|beat: the answer bubble firms, a full stop lands in it: CONFIDENTLY|n|the bubble flies|
H.22|And she might never|S|the answer bubble reaches the girl; she turns toward the disc, away from you; you dim at the end of the table, the gap between you widens|y|the gap|
H.23|But this is the future|M|the picture rewinds a notch: the answer bubble draws back into the disc; type THE FUTURE THAT WENT RIGHT (gold)|y|the disc|
H.24|It lays out what|E|the disc opens a fan of cards like a library spread on the table: CHRISTIAN · JEWISH · MUSLIM · HINDU · BUDDHIST · UBUNTU · SECULAR (the film's own traditions), each a small open book; tag IN EVERY TRADITION ON EARTH|y|the fan|
H.25|It gives no answer|E|beat: the centre card stays blank, a dashed empty frame: NO ANSWER OF ITS OWN|n|the fan folds|
H.26|Then it turns to you|S|the fan folds into the disc; the disc's rings turn from the girl to you|y|the golden bubble|
H.27|The machine hands|S|THE KEY IMAGE: the golden "?" bubble floats out of the disc into your open yellow hands and glows warm; the girl watches you|y|the bubble in your hands (portal into today)|*
2.01|That Sunday is far|M|the bubble in your hands recedes into the distance; the warm morning drains into today's night blue; the HUD clock swaps to TODAY (no backward roll)|y|the bubble becomes a small glow|
2.02|The question is not|M|the same golden "?" now small on a phone screen at night, today, in a dark room: THE QUESTION IS NOT [far off]|n|the phone screen|
2.03|It is already being|E|the phone becomes a rebuilt chat window (no logo): the question typed into it; beside it a small stage with a maker silhouette at a microphone: TO MACHINES · AND TO THEIR MAKERS|y|the chat window becomes a video player|
2.04|In South Korea|E|a rebuilt video player (no logo, no thumbnail face): an A.I. voice wave reading from two open books BIBLE · BUDDHIST SUTRAS; title WHAT COMES AFTER DEATH?; a small map dot SOUTH KOREA · SMALL CHANNEL|y|the view counter|
2.05|The answer matters|E|the view counter rolls to 900,215 VIEWS · 5 DAYS; beside it the channel's size, ABOUT 10,000 SUBSCRIBERS, as a tiny bar under a huge one|y|the counter digits|*
2.06|And in December|E|name card ELON MUSK · FOUNDER OF XAI · TABLET MAGAZINE INTERVIEW · DEC 2026; the question MEANING AND PURPOSE? over it; the card frame opens into the clip|y|the card frame (portal into C1)|
C1||C|CLIP C1 full frame (Musk, Tablet Magazine): ORIGINAL FOOTAGE tag + lower third from 3.2 s|y|the clip's last frame|
2.07|Careful|E|after the clip: a gold rule draws, CAREFUL (serif, big)|y|the rule|
2.08|Musk has A.I.|E|a small cyan disc on a stall; a megaphone in front of it throws a huge disc shadow on the wall: A.I. TO SELL · EVERY REASON TO MAKE IT SOUND ENORMOUS|y|the shadow shrinks|
2.09|But notice what|E|his answer as type: "I GUESS WE'LL FIND OUT." and below it a dashed empty slot with I KNOW crossed out thinly: NOT CLAIMED: TO KNOW|y|the dashed slot|
3.01|And once the machines|E|the single golden "?" multiplies over a grid of small people, every one lights up gold: EVERYONE|y|the grid|*
3.02|But free time alone|E|a block of free hours (an empty day band) beside the "?": FREE TIME IS NO ANSWER|y|the day band|
3.03|In the United States|E|the leisure band 5.2 HOURS A DAY; half of it (2.6 h) fills with TV-glow blue: HALF → TELEVISION (U.S., 2025)|y|the band|
3.04|Personal prayer and|E|beat: a magnifier finds a sliver at the band's end: 2.4 MINUTES A DAY · PRAYER AND SCRIPTURE (2023)|n|the band becomes a century|
3.05|The economist John|E|name card JOHN MAYNARD KEYNES · ECONOMIST · 1930; a typed essay page|y|the essay page|
3.06|Within a hundred years|E|a hundred-year line 1930 → 2030; a heavy load (THE STRUGGLE TO MAKE A LIVING) rides along it and is set down near 2030: MIGHT BE OVER|y|the line|
Q1||E|QUOTE CARD Q1 (read by the narrator): "for the first time since his creation man will be faced with his real, his permanent problem" · JOHN MAYNARD KEYNES, 1930; the words rise on the spoken words; under it how to live wisely and well (small)|y|the line's end|
3.08|His hundred years|E|the line's end 2030 glows; the HUD clock ticks once: 2030 · KEYNES|y|the 2030 mark|*
3.09|The head of Google's|E|name card DEMIS HASSABIS · CEO, GOOGLE DEEPMIND · ALSO HAS A.I. TO SELL; a small coin (THE ECONOMY) beside a much bigger "?"; the card frame opens into the clip|y|the card frame (portal into C2)|
C2||C|CLIP C2 full frame (Hassabis, Davos): ORIGINAL FOOTAGE tag + lower third|y|the clip's last frame|
3.10|So the time is coming|E|a parcel of free hours slides in like a delivery: THE TIME IS COMING|y|the parcel|
3.11|The meaning is not|E|the parcel opens: empty inside, a packing slip MEANING · NOT INCLUDED|n|the empty parcel|*
3.12|And something new|E|a cyan glow slides into the empty parcel and fills the gap: SOMETHING NEW OFFERS TO FILL IT|y|the cyan glow becomes a confessional's light|
4.01|Lucerne, Switzerland|S|Lucerne at evening, flat: a chapel by the lake, mountains behind, warm windows; tag LUCERNE, SWITZERLAND|y|the chapel door|
4.02|A chapel put|S|inside: a wooden confessional booth, a cyan screen glow behind the lattice, a visitor sits upright on the bench; tag AN A.I. SPEAKING AS JESUS · 2024|y|the visitor|*
4.03|Six in ten|E|ten small visitors in a row, six turn gold: 6 IN 10 · SPIRITUALLY STIMULATING|y|the row|
Q2||E|QUOTE CARD Q2: "People are matter-of-factly saying that they are looking to build a machine God." · RAYAN KRISHNAN, VALS AI · THE NEW YORK TIMES, MAY 26, 2026|y|the card's frame becomes the question bubble|
4.05|So should a machine|E|the golden question bubble big in the centre (960,470): SHOULD A MACHINE ANSWER THIS QUESTION AT ALL?|y|HARD CUT on the bubble shape|MR
5.01|The case for yes|E|the same bubble size and place, now a cream YES bubble on the left pan of a simple balance: THE CASE FOR YES|y|the balance|
5.02|Picture someone alone|S|a small room at night, one person alone at a desk, the phone glow on the face area (no face), the typed line "Has God given up on me?"|y|the window|*
5.03|No congregation|S|beat: through the window an empty chapel silhouette, dark: NO CONGREGATION|n|the phone|
5.04|No friend to call|S|beat: the phone's contact list scrolls and stops on nothing: NO FRIEND TO CALL|n|the phone|
5.05|The machine answers|M|the cyan disc answers from the phone in greetings of many languages (HELLO · HOLA · SALAAM · NAMASTE · ANNYEONG · SAWUBONA), soft cyan|y|the warm room|
5.06|For some, that is|S|the person's shoulders lower; the room warms a little: REAL COMFORT|n|the balance|
5.07|The case for no|E|the balance again: the right pan gets the NO bubble: THE CASE FOR NO|y|the right pan|
5.08|Nearly three in four|E|four small people, three light up: 73 % OF U.S. ADULTS · NO ROLE IN ADVISING ON FAITH|y|the people|
5.09|Reporters have documented|E|two rebuilt article slips (ROLLING STONE · THE NEW YORK TIMES, no logos), a small figure on a downward spiral; from 220 s the picture-only QUOTE CARD Q3 slides in: SAM ALTMAN, CEO OF OPENAI, ON X, OCT. 3, 2026 with "…a real safety issue." marked gold|y|the Altman card|
5.10|The Oxford mathematician|E|the Altman card moves aside (stays readable to 226.8 s); name card JOHN LENNOX · OXFORD MATHEMATICIAN · A CHRISTIAN; the card frame opens into the clip|y|the card frame (portal into C3)|
C3||C|CLIP C3 full frame (Lennox): ORIGINAL FOOTAGE tag + lower third|y|the clip's last frame|
5.11|For him, bowing|E|the cyan disc on a high pedestal under a spotlight, a little crowd's shadows long on the floor (nobody bows): IDOLATRY|y|the pedestal|
5.12|Believer or not|E|a tall answer wall of type; one small figure in front of it, a tiny "but…" bubble that cannot get through: HARD TO CONTRADICT|y|the wall|
5.13|So: a machine that helps|E|the balance resolves: left, warm shelves of open books, a disc that points INTO the books: HELPS YOU UNDERSTAND WHAT HUMANS HAVE BELIEVED · YES|y|the shelves|
5.14|A machine that tells|E|right: the pedestal with one cold beam that stamps an answer: TELLS YOU WHAT TO BELIEVE · NO|n|the two halves|
5.15|A library, not an oracle|M|THE LIBRARY wins the frame: warm shelves, a reading table, a round warm lamp at (520,300); the oracle pedestal folds away: A LIBRARY, NOT AN ORACLE|y|the round lamp becomes the candle flame|*
6.01|That is the good twenty|W|THE LEITBILD B (thumbnail B): a tall gold candle (left, flame at the lamp's place), a calm cyan chip standing on the right (a square die with short pins, not a slab), a tiny yellow figure between them, a town silhouette under a night sky: THE GOOD 2050|y|the chip|A *
6.02|A.I. takes our work|M|beat: small work cut-outs (a crate, a form, a wrench) slide into the chip: A.I. TAKES OUR WORK|n|the figure|A
6.03|It does not take|M|beat: the golden "?" stays in the figure's hands in the candle light: IT DOES NOT TAKE OUR QUESTION|n|the "?"|A
6.04|It gives us the time|M|the chip releases a warm ribbon of hours that curls round the figure: IT GIVES US THE TIME|n|the ribbon|A
6.05|What happens in that|M|three words appear along the ribbon in the candle light: TO BELIEVE · TO DOUBT · TO SEARCH; STAYS OURS|n|the ribbon frames a card|A
6.06|This channel exists|E|the channel card on the ribbon: THE GOOD TAKEOFF · SO THAT SUPERINTELLIGENCE GOES WELL FOR EVERYBODY|y|the card|
6.07|Want that too|E|beat: WANT THAT TOO?|n|the button|
6.08|Then subscribe|E|beat: a SUBSCRIBE button presses in (gold)|n|the card folds|
6.09|But that Sunday|M|the Sunday table as a dashed blueprint outline, unbuilt, chairs only drawn: DOESN'T BUILD ITSELF|y|the outline|
6.10|We would have to protect|E|the golden "?" in the centre; four lanterns rise around it on one ground line (y 760), each in its chapter colour (cyan · gold · star-white · violet): FOUR THINGS TO PROTECT|y|the lanterns|*
6.11|Each has a price|E|under each lantern a small counterweight lowers on a thread: EACH HAS A PRICE|n|lantern 1 becomes the WAY 1 sign|
7.01|First: no machine|E|CHAPTER CARD: WAY 1 OF 4 · NO MACHINE PLAYS ORACLE (cyan; sign: a disc whose pedestal is struck through; the four lantern pips, one lit)|y|the card|K
7.02|California now makes|E|California outline (no flag), a chat bubble with a warm arrow from the bot to a human helper figure: REFERS PEOPLE IN CRISIS TO HELP|y|the arrow|
7.03|Europe bans|E|Europe outline (no flag), a law page: BANS A.I. THAT MANIPULATES · OR EXPLOITS VULNERABILITY|y|the law page|
7.04|Yet its list|E|the page's list: AGE ✓ · DISABILITY ✓ · SOCIAL OR ECONOMIC SITUATION ✓ · a dashed empty fourth line: SPIRITUAL CRISIS · NOT LISTED|n|the dashed line|*
7.05|The limit: no state|E|a state building (columns) lifts a big stamp over the golden "?"; the stamp stops in mid-air: NO STATE RULES ON ANSWERS ABOUT GOD|y|the stamp|
7.06|So law can only|E|the stamp becomes a low fence drawn around the machine's actions (the disc, its arrows), not around the "?": LAW COVERS BEHAVIOR|n|the fenced disc|
7.07|A machine says|E|the disc with a cream label that slides out: "I AM A MACHINE."|y|the label|
7.08|And when that person|S|the night room from 5.02: the person types; the disc's warm arrow points out of the screen to a human silhouette with a phone: A HUMAN|y|the person's hands|
7.09|The rest is yours|M|the golden "?" in your (yellow) hands: THE REST IS YOURS|y|the "?"|
7.10|To keep your own|E|an answer card arrives; two question stamps land beside it: WHO IS TELLING YOU THIS? · HOW WOULD THEY KNOW?|y|the stamps|
7.11|But rules only forbid|E|a fence of small NO signs around an empty field: RULES ONLY FORBID|y|the empty field|
7.12|Who decides what|E|the golden bubble big at (960,430): WHO DECIDES WHAT A MACHINE SHOULD SAY WHEN YOUR GRANDDAUGHTER ASKS ABOUT GOD?|y|HARD CUT on the round shape|MR
8.01|Today, the companies|S|a boardroom seen from the side, a long table, closed doors, a round cyan lamp above at (960,430), indigo figures in suits (no logos): TODAY · THE COMPANIES THAT BUILD IT DECIDE|y|the table|
8.02|So second: the traditions|E|CHAPTER CARD: WAY 2 OF 4 · A SEAT AT THE TABLE (gold; sign: a round table seen from above with chairs; pips, two lit)|y|the round table|K
8.03|In public|M|beat: the walls around the round table fold down, a public square around it: IN PUBLIC|n|the table|
8.04|One big A.I. lab|M|dozens of small figures arrive round the table, many kinds of dress shapes (no symbols): DOZENS OF RELIGIOUS SCHOLARS · MANY FAITHS|y|the circle|
8.05|The catch: at first|M|a curtain draws round the circle: CONFIDENTIAL (cream stamp)|n|the curtain|
8.06|A lab can collect|E|a shelf of small gold blessing medals like trophies, a polishing cloth: BLESSINGS LIKE TROPHIES|y|the shelf|
8.07|And people of no|M|one more chair slides to the table: PEOPLE OF NO RELIGION · A SEAT TOO|y|the chair|
8.08|The test: is the table|E|a two-line test card: IS THE TABLE PUBLIC? · DOES THE LAB SHOW WHAT CHANGED? (two empty check boxes)|y|the boxes|
8.09|And the traditions|E|four empty quote cards slide onto the table in a row: THE TRADITIONS SPEAK FOR THEMSELVES|y|card 1|
8.10|An Islamic scholar|E|card 1 fills: name card DR. MOHAMMED GAMAL ABDELNOUR · ISLAMIC SCHOLAR · OXFORD|n|card 1|
Q4||E|QUOTE CARD Q4: "Muslims can encounter AI not with fear, but with discernment and moral clarity." (the spoken part rises gold)|y|card 2|
Q5||E|QUOTE CARD Q5: "what it is that distinguishes us, makes us unique, and where we should invest ourselves" · SWAMI SARVAPRIYANANDA, OCT. 2026|y|card 3|
Q6||E|QUOTE CARD Q6: "intelligence should never be confused with wisdom" · THABISO BOB MBUYISA AND NOZIBUSISO INNOCENTIA BHENGU, MAIL & GUARDIAN, SEPT. 16, 2026, ON UBUNTU|y|card 4|
8.12|But a careful machine|E|card 4 is the picture-only QUOTE CARD Q7 (THE DALAI LAMA, MIND & LIFE DIALOGUE, OCT. 2025: "If we can hold these kind of dialogues every now and then it will be really wonderful.", on screen 388.6-392.6 s); the four cards then fold into one half of a round shape (the Sunday as a circle): one half lit, the other empty: ONLY HALF|y|the empty half|
8.13|The other half|E|beat: the empty half fills with a warm band of time (no clock face): TIME|n|the half circle|
8.14|Who protects that|E|the band of time with nobody guarding it: WHO PROTECTS THAT?|y|the band → WAY 3 sign|
9.01|Third: time that|E|CHAPTER CARD: WAY 3 OF 4 · TIME THAT HAS TO PRODUCE NOTHING (star-white; sign: a crescent with three stars; pips, three lit)|y|the card|K
Q8||E|QUOTE CARD Q8: "the Sabbaths are our great cathedrals" · ABRAHAM JOSHUA HESCHEL, 1951; behind it a cathedral outline built of stacked bands of hours: BUILT OF TIME, NOT STONE|y|the cathedral of time|*
9.03|Nearly every tradition|E|rows of seven-day weeks in different tints, in each row one day glows: NEARLY EVERY TRADITION GUARDS TIME LIKE THAT|y|the glowing days become stars|
9.04|But the oldest place|S|the night sky over a town; the town's glow rises and the stars fade one by one: THE NIGHT SKY|y|the sky|*
9.05|At today's pace|E|a star counter: 250 VISIBLE STARS at birth → ABOUT 100 AT 18, as a small child figure grows from 0 to 18 under the sky|y|the counter|*
9.06|We are losing|S|the first people on a dark hill under a full sky (silhouettes, fire-lit), a faint golden "?" in the stars, then the sky thins|y|the hill|
9.07|And still, people|S|dawn, many small figures carry stones and earth up a field|y|the field|
9.08|In Bhutan, thousands|M|the field fills with 108 white stupas in one day (a sun arc crosses the sky fast); a house silhouette beside one stupa for scale (about 15 m): 108 SHRINES · ONE DAY|y|the stupas|*
9.09|Officials called it|E|QUOTE CARD (officials, no name): "a physical form of prayer made permanent in stone and earth."|y|the card|
9.10|The honest footnote|E|a footnote slip unfolds under the stupas: PLANNED "MINDFULNESS CITY" · BITCOIN MINING · FOREIGN INVESTORS (small icons)|y|the slip|
9.11|Stillness can be sold|E|beat: a stupa silhouette inside a shop window frame: STILLNESS CAN BE SOLD|n|the shop window|
9.12|Guarding time that|E|a gold band of time (y 600, x 300-1620) with two small guards at its ends: TIME THAT EARNS NOTHING · THE HARD PART|y|the gold band becomes the world strip|
10.01|Bhutan is a long way|E|the gold band becomes a world strip: BHUTAN · · · CALIFORNIA, the distance drawn as a long dotted arc|y|the strip|
10.02|So fourth: no single|E|CHAPTER CARD: WAY 4 OF 4 · NO SINGLE ANSWER FOR THE WHOLE PLANET (violet; sign: several small bubbles of different sizes; pips, four lit)|y|the bubbles|K
10.03|When researchers compared|E|22 country dots on a vertical ladder (schematic, no invented values); the rich ones lit steel do not sit at the top: 22 COUNTRIES · THE RICH ONES DID NOT WIN|y|the ladder|
10.04|Indonesia came first|E|beat: the top dot: INDONESIA · FIRST (8.47)|n|the bottom|
10.05|Japan last|E|beat: the bottom dot: JAPAN · LAST (5.93)|n|the ladder|
10.06|So why should one|E|one office block (SILICON VALLEY) prints one answer card and pastes it over a whole globe: THE DEFAULT ANSWER FOR EVERYONE?|y|the block|
10.07|The catch: a government|E|a state building with its own disc; the disc's light becomes a cone over small people (no eye): CONTROL|y|the cone|
10.08|So neither company|E|the office block and the state building step back from the golden "?": NEITHER OWNS THE BIG ANSWERS|n|the "?"|
10.09|That means good A.I.|E|a row of many small discs, each with a language name (ENGLISH · BAHASA · HINDI · ISIZULU · KOREAN · SPANISH …); a yellow hand picks one: YOU PICK|y|the row|
10.10|And if all four hold|E|the four lanterns on one ground line (y 760), all four lit: WHO LOSES?|y|HARD CUT on the ground line y 760|MR
11.01|Every business that|E|on the same ground line: an attention machine (a feed with a coin slot) beside one silent hour: AN HOUR OF SILENCE EARNS IT NOTHING|y|the machine|
11.02|And you pay too|E|two paths side by side: a short smooth slide (BEING ANSWERED) and a winding path up (SEARCHING): YOU PAY TOO|y|the paths|
11.03|The good Sunday costs|M|the Sunday table on a scale against a soft cushion: COSTS COMFORT|y|the cushion|
11.04|The strongest objection|E|the word SPIRITUAL in a box, an objection card leans on it: THE STRONGEST OBJECTION · NONE OF THIS NEEDS THE WORD|y|the box|
11.05|Meaning comes from|M|two warm pictures in the box: people you love at a table, hands at work (bread, wood): MEANING|y|the hands|
11.06|Agreed|E|beat: a gold check: AGREED|n|the word|
11.07|Spirituality, here|E|SPIRITUALITY ≠ A RELIGION (type, calm)|y|the word|
11.08|It means the open|E|beat: the word opens into the golden "?": THE OPEN QUESTION|n|the "?"|
11.09|For many believers|M|a closed old book with a gold ribbon: ANSWERED LONG AGO|y|the book|
11.10|For them, the good|M|the book opens on a table, a candle beside it, a warm band of hours across: MORE TIME FOR WHAT THEY HOLD SACRED|n|the candle|
11.11|And this is no|E|a rising revival arrow that stops and lies down flat: NO RELIGIOUS REVIVAL|y|the arrow|
11.12|In France, adult|E|two bars: ADULT BAPTISMS AT EASTER 4,124 (2016) → 13,234 (2026); beside them a small bar MASS AT LEAST ONCE A MONTH · ABOUT 5.5 % OF ADULTS|y|the bars|*
11.13|The question is getting|E|the golden "?" with sound rings growing: GETTING LOUDER|n|the rings become the clock's ticks|
12.01|Now run the clock|E|a forward timeline 2026 → 2050 with three stops; the HUD clock starts to roll forward: SCENARIO|y|the timeline|
12.02|Twenty thirty: Keynes|E|the 2030 stop lights: KEYNES'S DEADLINE (the 1930 → 2030 line from 3.06 echoes)|y|the stop|
12.03|In this scenario|E|a row of discs, each with an I AM A MACHINE label; a crisis protocol disc on a ceiling like a smoke alarm: AS STANDARD AS SMOKE ALARMS|y|the row|
12.04|Twenty thirty-five|E|beat: the 2035 stop lights|n|the stop|
12.05|Every big lab has|M|the round table in public (from 8.03), believers and non-believers mixed: PUBLIC COUNCIL · NO SECRECY|y|the table|
12.06|Twenty forty|E|beat: the 2040 stop lights|n|the stop|
12.07|Every city has places|M|a city with quiet places (a garden, a dark-sky park, a small hall of silence) and discs labelled in many languages|y|the city|
13.01|None of that is|E|TODAY · THE NEXT 12 MONTHS: a blank calendar page|y|the calendar|
13.02|This is: July first|E|beat: the page turns to JULY 1, 2027, circled gold|n|the circle|*
13.03|The first reports|E|a report sheet: SB 243 · FIRST ANNUAL REPORTS · REFERRALS TO HELP (bars still empty, no invented number) · THE STATE POSTS THE DATA ONLINE|y|the sheet|
13.04|Three steps need no law|E|three stepping stones: 3 STEPS · NO LAW NEEDED|y|stone 1|
13.05|A fifteen-minute walk|M|on stone 1: you walk under a big sky, looking up: 15 MINUTES A WEEK · STUDY: MORE JOY, LESS DISTRESS|y|stone 2|
13.06|One day a week|E|stone 2: a week of seven screens, one dark: ONE DAY A WEEK WITHOUT A SCREEN|y|stone 3|
13.07|And when the big|S|stone 3: the golden "?" passes from one pair of hands to another person, the disc nearby, quiet: TAKE IT TO A PERSON|y|the two people|
13.08|A person can say|S|two people side by side, a small shared bubble: "I DON'T KNOW EITHER."|y|the round bubble (iris into 2050)|
14.01|Twenty fifty|S|the HUD clock rolls to 2050 · SUNDAY; the Sunday table again, morning, the same places as H.06|y|the table|
14.02|Sunday again|S|beat: the light on the table moves; the girl looks at you|n|the bubble|
14.03|The question is back|S|the golden "?" rests in your hands; your granddaughter waits beside you|n|the table|
14.04|You don't answer|S|the breakfast clears, the light runs across the room into evening|n|the window turns to night|
14.05|That night, you take|S|night: you and the girl climb a hill path, two small yellow coats|y|the town below|
14.06|The town has dimmed|S|from the hilltop: the town below dims window by window, street by street|y|the sky|
14.07|The stars are back|W|THE STARS RETURN: the sky fills (the star counter's 100 → full sky), the Milky Way rises; thumbnail A without the type|y|the sky|A *
14.08|Maybe you give her|S|close on the two from behind: a small warm light between you (your faith's answer)|y|the warm light|A
14.09|Maybe your doubt|S|beat: the light softens and flickers|n|the light|A
14.10|Maybe you just ask|S|you turn to her; a small golden bubble: "What do you think?"|n|the bubble|A
14.11|A.I. can take our work|M|THE KERNSATZ over the sky: A.I. CAN TAKE OUR WORK.|y|the type|A
14.12|It must not take|M|IT MUST NOT TAKE OUR QUESTION. ("QUESTION" gold; the shimmer lands on it)|n|the type|A *
14.13|That one was always|M|beat: THAT ONE WAS ALWAYS YOURS.|n|the type folds|A
14.14|This channel exists|E|the channel card over the sky (small): THE GOOD TAKEOFF · SO THAT SUPERINTELLIGENCE GOES WELL FOR ALL OF US|y|the card|A
14.15|Want that too|E|beat: WANT THAT TOO?|n|the button|A
14.16|Then subscribe|E|beat: SUBSCRIBE (gold)|n|the card|A
14.17|Want to learn how|E|the course card: HOW FILMS LIKE THIS ARE MADE|y|the card|A
14.18|I will share|E|beat: SOON|n|the pin|A
14.19|The waitlist is|E|beat: WAITLIST · PINNED COMMENT (a pin)|n|the hill|A
14.20|On the hill, your|S|the hill again (thumbnail A without type): the girl looks up for a long time|y|the girl|A
14.21|Then she takes|S|a small golden bubble starts to form above her, empty, growing warm: SHE BEGINS TO ANSWER|n|the end picture|A *
END||S|~15 s calm end picture: the hill under the full stars, the two yellow coats small at the lower centre, the town dimmed, her small golden bubble glowing; left and right thirds free for the end cards|n||A
"""
ROWS = []
for line in R.strip().splitlines():
    f = line.split('|'); f += [''] * (7 - len(f))
    ROWS.append((f[0], f[1] or None, f[2], f[3], f[4], f[5], f[6]))
CHUNKS = [('c01', 'H.01', 'LEAD', 'HOOK: the hill under the stars with the golden question (thumbnail A), the town of 2050, the Sunday table, the spoon, "Why are we here?", you stop, the urgent things, the family disc listens, from you or from the machine, it has read everything, the gentle confident answer, she turns away, the future that went right: the library fan, no answer of its own, it turns to you, it HANDS THE QUESTION BACK'),
          ('c02', '2.01', 'B1', 'TODAY: the bubble recedes, the phone at night, machines and makers, South Korea (900,215 views), Musk card + CLIP C1, careful, A.I. to sell, not claimed: to know'),
          ('c03', '3.01', 'B1', 'THE CLOCK: the question reaches everyone, free time is no answer, ATUS TV half / 2.4 min, Keynes card + 1930-2030 line + QUOTE Q1, 2030 KEYNES tick, Hassabis card + CLIP C2, the time is coming, meaning not included, something new'),
          ('c04', '4.01', 'B1', 'THE MACHINE: Lucerne chapel, the A.I. confessional, 6 in 10, QUOTE Q2 Krishnan, should a machine answer? (MR 1) · THE TENSION: the case for yes (the night person, no congregation, no friend, any language, comfort), the case for no (73 %, delusions + Altman picture card Q3), Lennox card + CLIP C3, idolatry, hard to contradict, the balance, A LIBRARY NOT AN ORACLE'),
          ('c05', '6.01', 'B2', 'THE SOLUTION: candle + chip (thumbnail B), takes our work / not our question / gives us the time, believe-doubt-search, SUBSCRIBE 1, the unbuilt Sunday, FOUR LANTERNS, each has a price · WAY 1 no machine plays oracle: California, Europe Art. 5 and the gap, no state rules on God, law covers behavior, "I am a machine", points to a human, the rest is yours, who is telling you this?, rules only forbid, who decides? (MR 2)'),
          ('c06', '8.01', 'B2', 'WAY 2 a seat at the table: the boardroom, the public round table, dozens of scholars, confidential, blessings like trophies, a seat for no religion, the test, four voices (Q4 Abdelnour, Q5 Sarvapriyananda, Q6 Ubuntu, Q7 Dalai Lama picture card), only half, the other half is time, who protects that?'),
          ('c07', '9.01', 'B2', 'WAY 3 time that produces nothing: Heschel QUOTE Q8 + the cathedral of time, the guarded day, the night sky fades, 250 → 100 stars, the first askers, people build, Bhutan 108 stupas in a day, the officials\' quote, the honest footnote, stillness can be sold, the hard part'),
          ('c08', '10.01', 'B3', 'WAY 4 no single answer: Bhutan ↔ California, the 22-country ladder (Indonesia first, Japan last), one company writes the default?, a government controls, neither owns the answers, good A.I. in every language, who loses? (MR 3) · THE PRICE AND THE OBJECTIONS: attention business, being answered vs searching, costs comfort, the strongest objection, agreed, the open question, believers, no revival, France'),
          ('c09', '12.01', 'B3', 'THE STAGES (scenario): run the clock, 2030 Keynes deadline (smoke alarms), 2035 public councils, 2040 places of silence and every language · TODAY: July 1 2027 (SB 243 reports), three steps without law (awe walk, a screen-free day, take it to a person), "I don\'t know either"'),
          ('c10', '14.01', 'LEAD', 'THE RETURN: 2050 Sunday again, the question back with you, not at breakfast, up the hill, the town dims, THE STARS ARE BACK, faith / doubt / "What do you think?", the KERNSATZ, subscribe 2, course line, she looks up, she begins to answer, the end picture (15 s)')]
WGT = {'E': 1.0, 'M': .5, 'W': 0.0, 'S': 0.0, 'C': 0.0}
NAME = {'S': 'SZENE', 'M': 'MIX', 'E': 'EXPL', 'W': 'WELT', 'C': 'CLIP'}
ABBR = re.compile(r'^(A\.I\.|U\.S\.)$')
def norm(s): return re.sub(r'[^a-z0-9]', '', s.lower())
def times(tf):
    TM = json.load(open(tf)); ws = TM['words']; clips = {c['id']: c for c in TM.get('clips', []) + [q for q in TM.get('quotes', []) if q.get('spoken', True)]}
    out, after = [], -1
    for r in ROWS:
        rid, ph = r[0], r[1]
        if rid in clips: out.append(clips[rid]['start']); after = clips[rid]['end']; continue
        if rid == 'END': out.append(TM['duration'] - 15.0); continue
        if ph is None: raise SystemExit(f'clip / quote slot {rid} missing in the timing file')
        q = [norm(x) for x in ph.split()]; hit = None
        for i in range(len(ws) - len(q) + 1):
            if ws[i]['s'] < after - 1e-3: continue
            if all((norm(ws[i + j]['w']) == p) if j < len(q) - 1 else norm(ws[i + j]['w']).startswith(p) for j, p in enumerate(q)): hit = ws[i]['s']; break
        if hit is None: raise SystemExit(f'phrase not found: {rid} "{ph}" after {after:.1f}')
        out.append(hit); after = hit
    return out, TM
def sentence_end(ws, s0):
    j = next(k for k, w in enumerate(ws) if abs(w['s'] - s0) < 2e-3); words = []
    while j < len(ws):
        words.append(ws[j]['w'])
        if re.search(r'[.?!]["”]?$', ws[j]['w']) and not (ABBR.match(ws[j]['w']) and j + 1 < len(ws) and ws[j + 1]['w'][:1].islower()): break
        j += 1
    return ' '.join(words), ws[j]['e'] if j < len(ws) else ws[-1]['e']
def main():
    st, TM = times(TF); dur = TM['duration']; ws = TM['words']
    a = [0.0] + [max(0, s - .35) for s in st[1:]]; b = a[1:] + [dur]
    L = [y - x for x, y in zip(a, b)]; span_s = sum(L)
    sec = {k: 0.0 for k in WGT}
    for r, l in zip(ROWS, L): sec[r[2]] += l
    share = sum(WGT[k] * v for k, v in sec.items()) / span_s * 100
    new = sum(1 for r in ROWS if r[4] == 'y'); anchors = [r[0] for r in ROWS if 'A' in r[6].split()]; wows = [r[0] for r in ROWS if '*' in r[6].split()]
    mrs = [r[0] for r in ROWS if 'MR' in r[6].split()]; ks = [r[0] for r in ROWS if 'K' in r[6].split()]
    ft = lambda x: f'{int(x // 60)}:{x % 60:04.1f}'
    starts = set(round(x, 3) for x in st); miss = []; prev_end = True
    qspans = [(c['start'] - .01, c['end'] + .01) for c in TM.get('quotes', []) if c.get('spoken', True)]
    for k, w in enumerate(ws):
        if prev_end and round(w['s'], 3) not in starts and not any(a0 <= w['s'] <= b0 for a0, b0 in qspans): miss.append((w['s'], w['w']))
        prev_end = bool(re.search(r'[.?!]["”]?$', w['w'])) and not (ABBR.match(w['w']) and k + 1 < len(ws) and (ws[k + 1]['w'][:1].islower() or ws[k + 1]['w'][:2] in ('"n',)))
    visits, prev = [], False
    for r in ROWS:
        isA = 'A' in r[6].split()
        if isA and not prev: visits.append(r[0])
        prev = isA
    src = os.path.relpath(TF, CODE) if TF.startswith(CODE) else TF
    o = ['# Film 101 · "Spirituality in 2050 If We Get AI Right" · shot list (binding, one row per sentence)', '',
         f'Generated by `tools/shots101.py` from `{src}` (real VO), duration {dur:.1f} s. Edit the rows in the script, never this file. **Code anchors on row ids and phrases, never on seconds.**', '',
         '## 1 · Numbers (REGELN §13.2, computed before animating)', '',
         f'- **Explainer share (weighted EXPL 1 · MIX .5 · WELT 0 · SZENE 0 · CLIP 0): {share:.1f} %** over {ft(span_s)} (target 60-70 %; the Sunday table, the night room, Lucerne, Bhutan and the hill carry feeling, the graphics carry understanding).',
         '- Seconds by type: ' + ' · '.join(f'{NAME[k]} {v:.0f} s ({v / span_s * 100:.0f} %)' for k, v in sorted(sec.items(), key=lambda kv: -kv[1])),
         f'- Rows: {len(ROWS)} · new motifs: {new} · leitbild visits (the hill under the stars with the golden question = thumbnail A; the candle beside the chip = thumbnail B; the Sunday table): {len(visits)} ({", ".join(visits)}; rows {", ".join(anchors)}) · wow moments (*): {len(wows)} ({", ".join(wows)}) · chapter cards (K): {", ".join(ks)}.',
         f'- Hard cuts planned: {len(mrs)}, exactly at the three mid-roll points (right after {", ".join(mrs)}: the question ends, the picture cuts on a rhyming shape). Every other boundary has a carrier out of the previous picture (§13.5a).',
         ('- **Sentences without a row (script changed, add rows!):** ' + ', '.join(f'{ft(s)} "{w}…"' for s, w in miss)) if miss else '- Every sentence start has a row.', '',
         '## 2 · Chunks (builders: docs/BRIEF-builders.md)', '', '| chunk | builder | from | start | length | explainer share | contents |', '|---|---|---|---|---|---|---|']
    idx = {r[0]: i for i, r in enumerate(ROWS)}; per = {}; perA = {}
    for k, (c, first, who, txt) in enumerate(CHUNKS):
        i0 = idx[first]; i1 = idx[CHUNKS[k + 1][1]] if k + 1 < len(CHUNKS) else len(ROWS)
        ln = sum(L[i0:i1]); sh = sum(WGT[ROWS[i][2]] * L[i] for i in range(i0, i1)) / ln * 100; per[who] = per.get(who, 0) + ln; perA.setdefault(who, a[i0])
        o.append(f'| {c} | {who} | {first} | {ft(a[i0])} | {ft(ln)} | {sh:.0f} % | {txt} |'); print(f'{c} {who:4} {ft(a[i0])} len {ft(ln)} share {sh:.0f} %')
    o += ['', 'Per builder: ' + ' · '.join(f'{k} ({ft(v)})' for k, v in per.items())]
    print('per builder', {k: round(v) for k, v in per.items()})
    o += ['', '## 3 · Shots', '', '| ID | Zeit | len | Satz | zeigt wörtlich | Typ | Motiv neu? | Träger → nächstes | flag |', '|---|---|---|---|---|---|---|---|---|']
    qs = {q['id']: q for q in TM.get('quotes', [])}
    for i, r in enumerate(ROWS):
        if r[1] is None:
            sent = '[end screen]' if r[0] == 'END' else ('[' + r[0] + ']' if r[0].startswith('C') else sentence_end(ws, st[i])[0] if any(abs(w['s'] - st[i]) < 2e-3 for w in ws) else '[' + r[0] + ']')
        else: sent = sentence_end(ws, st[i])[0]
        o.append(f'| {r[0]} | {ft(st[i])} | {L[i]:.1f} | {sent} | {r[3]} | {NAME[r[2]]} | {"yes" if r[4] == "y" else "no (beat)"} | {r[5]} | {r[6]} |')
    o += ['', '## 4 · Do not repeat (worlds of earlier films)', '',
          '- **#95 The Road to the Good 2050 (the road to the sunrise, the eight railway-switch levers, the switch cards, the price tags, the YEAR COUNTER strip 2026 → 2050, the kitchen table at night with the tablet):** our clock is a small calendar tag (2050 · SUNDAY / TODAY / 2030 …), never a year strip; our "price" is a small counterweight under a lantern, never a price tag; our table is a SUNDAY BREAKFAST in morning light, never the evening kitchen table with a lever.',
          '- **#79 Your Life in 2050 (the night street walked through, the tower that never goes dark, the ladder, the bench):** the town of 2050 is seen from above or from the hill, never walked through at night; no tower, no ladder.',
          '- **#74 Your Life in 2050 If We Get AI Right (village scenes of the South):** Bhutan is one field of stupas, no village market, no well.',
          '- **#63 The Pope Says AI Won\'t Save You / #70 Harari:** no Vatican, no pope, no cathedral interior as a key image (Heschel\'s "cathedral" is built of BANDS OF TIME, an outline), no EU Art. 50 sheet as evidence (only the behaviour "a machine says it is a machine"), no Harari.',
          '- **#15 AI Isn\'t Giving Us Free Time:** Keynes only with the 1930 → 2030 line and the "permanent problem" quote, never the 15-hour week.',
          '- **Channel key images:** no clock face (time = bands of hours, the calendar tag), no giant hand, no eye as the main object. The chip of thumbnail B is a square die with short pins standing like a tablet, never a black monolith slab and never a circuit board.',
          '- **Channel bans:** robots (the machine is the cyan disc with rings), brains, matrix code, circuit boards, real logos (names in type only), screenshots (chat window, video player, articles, the post card are rebuilt), faces (silhouettes, upright, nobody kneels or bows), red, flags (country outlines and type), religious symbols of one faith as a key image (traditions are named in type, the candle stands for all of them), AI images in the film.']
    os.makedirs(os.path.join(CODE, 'docs'), exist_ok=True); os.makedirs(os.path.join(CODE, 'data'), exist_ok=True)
    open(os.path.join(CODE, 'docs', 'shots.md'), 'w').write('\n'.join(o) + '\n')
    print(f'{len(ROWS)} rows · explainer share {share:.1f} % over {span_s:.0f} s · ' + ' '.join(f'{k} {v:.0f}s' for k, v in sec.items()) + f' · new {new} · visits {visits} · timing {TF}')
    if miss: print('SENTENCES WITHOUT A ROW:', [(ft(s), w) for s, w in miss])
    tm = {r[0]: st[i] for i, r in enumerate(ROWS)}
    json.dump([{'id': r[0], 'phrase': r[1], 'type': r[2], 't': tm.get(r[0])} for r in ROWS], open(os.path.join(CODE, 'data', 'rows.json'), 'w'))
if __name__ == '__main__': main()
