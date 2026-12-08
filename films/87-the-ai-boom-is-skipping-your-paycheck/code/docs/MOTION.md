# Film 87 · "Why AI Is Creating a K-Shaped Society" · MOTION (concept, binding)

Skills (loaded by the lead and by every builder, first thing): `scenario-motion` (channel style, wins on conflicts), `world-class-motion-design`,
`fluid-motion-design`, `motion-director-gates`, `dataviz` for number graphics. Build rules: REGELN §13 + §14 (`/home/user/scenario/regeln/REGELN.md`).
Script: `../skript/vo-v4.txt` (authoritative VO text; context in `../skript/skript-v3.md`). Numbers, names, dates, sources:
`../skript/ampelseite.md` (status per claim) + `../skript/faktenzettel.md`. **Invent nothing on screen.** Timing: `audio/timing.json`
(real ElevenLabs VO, 680.3 s incl. the 15 s end screen; the audio agent owns `audio/`). Shot list: `docs/shots.md` (179 rows,
**explainer share 77.4 %**; E 440 s · M 173 s · S 28 s · C 40 s). Release Do 10.12.2026 17:00 Wien.

## 1 · Intent
One message: **A.I. pays the people who own things, not the people who work for a paycheck, so the economy splits like the letter K; the
lower arm has bent up before, and you can see what bends it (and push a little yourself).**
Audience: curious non-experts, many of them on the lower arm. Mood: calm, warm, clear, never doom. 16:9, 1080p30, 11:20.
A motion-design film, not an illustrated podcast: every sentence gets its own composed picture that shows literally what is said (§13.1).

## 2 · Motion DNA (cell: CALM × WARM, "editorial night")
- Tempo: long slow pushes (2-4 s), a new picture every sentence (2-5 s), few hard accents (a stamp, a seal, the bend snapping up): ≤ 2 per 30 s.
- Easing: `expoOut` / `rise` for arrivals, `quartIO` for camera and carriers, `back` (overshoot-settle) ONLY for the bend of the lower arm, stamps, seals.
- Base unit .45 s (type rise, small parts) · .9-1.2 s (carriers) · stagger .06-.13 s in reading order.
- Physics: light is weightless and breathes; paper is light (rises, settles with a slight tilt); the K's arms are heavy beams (a tremble before they move, a short settle after).
- Shape language: flat editorial shapes with grain gradients, no outlines, no 3D look. One hero light per picture (usually the fork of the K).
- Type: Instrument Serif (lines, numbers, mixed case; the one key word gold `warm .9`) + Inter 600 caps (labels, sources, "Stand"). Words rise ON the spoken word. Never a full sentence except original quotes.
- Camera: one slow move per picture + the film-wide float (`cameraFloat`): nothing ever stands still. Carriers = push into / pull out of / open from an object of the previous picture.
- **Signature move: THE BEND.** The lower arm trembles, then bends upward with `back` and warms from blue to gold (`kGeom({ bend })`, `kLetter({ warm })`).

## 3 · Colour code (never violate)
| meaning | colour | kit |
|---|---|---|
| world | night blue, one pool of light | `ground()`, `plain()` |
| UPPER ARM: owners, stocks, the boom, profits | GOLD light | `GOLD`, `kLetter` upper arm |
| LOWER ARM: paychecks, workers, "you" as an earner | cold BLUE light, warms towards gold when it bends up | `BLUE`, `armCol(warm)` |
| the stem: the shared past before the split | pale warm white | `STEM` |
| the MACHINE: any A.I., servers, data centres | CYAN disc / cyan windows, never a robot | `CYAN`, `machine()`, `dataCenter()` |
| paper: pay stub, power bill, contract, filings | cream paper, indigo ink, gold marker | `payStub`, `powerBill`, `contract`, `doc`, `PAPER` |
| loss: jobs lost, the bill amount | ONE rose accent, rare | `LOSS` |
| you | the yellow raincoat, small | `du()` |
| everyone else | indigo silhouettes | `person()` |

## 4 · Motifs (few, strong, each SHOWS the script)
1. **THE K OF LIGHT + you** (thumbnail A, the leitbild). On the ground (`KV.ground`: you stand at the knick) ONLY as anchor: H.01 · H.11 · A.36 ·
   B.19 · G.01 · G.08 · T.09. Upright (`KV.upright`) it is the GRAMMAR of the film: per sentence whatever explains best:
   - **fork**: the arms fold into one point and split (`kGeom({ split })`) = "the same economy, two directions";
   - **arms**: the upper arm climbs (`climb`), the lower slides (`slide`); things ride on them (icons, stubs, people, houses);
   - **stem as y-axis**: the arms become data lines (c01 S4: BofA by income third; B.05 crossing, B.03 bars);
   - **the bend**: the lower arm bends up (`bend`, `bendAt`) = whatever lifts paychecks (scarce workers, switchers, SK Hynix, wage insurance);
   - **threads**: `thread()` pulls on an arm = the forces of A.33 (four threads) and the lift of D.13;
   - **lying down**: the K becomes a place: the lower arm your street, the upper arm the hill of data centres (A.35).
2. **THE PAY STUB** (`payStub`): your number. Kitchen table under one lamp (H.13), hangs at the end of the lower arm, flies into the machine
   (A.05), stays flat while the gold flows past (A.10), on the SK Hynix payroll (D.06-D.10), read it (F.13-F.16), lift it (G.10).
3. **YOUR STREET AT NIGHT** (`street`, ONE continuous ground, §13.11): houses, the power line from the distant data centre, THE BILL in your
   mailbox (A.20, `powerBill`, `envelope`), the notice board (F.06). People walk, windows go on and off.
4. **DOORS AND BUILDINGS** (`building`, `door`): the factory / company that hires (the first job, the second door A.28-A.31), your office at
   night (E.10, seam picture), the bank sign only for wealth.
5. **THE MACHINE / DATA CENTRE** (`machine`, `dataCenter`, `powerLine`): chips, racks, the data centre at the horizon; cyan only.
6. **EVIDENCE**: every filing, statement and contract is rebuilt as a plate with the exact wording, marked in gold as it is spoken
   (`contract` with clauses + seal for SK Hynix D.07-D.13, `doc`, `quoteCard`, `nameCard`, `source`). No screenshots, no logos.
7. **MAPS** (`mapShape`, `pin`, `geoProj`): USA → Nevada → RENO (A.17), SOUTH KOREA (D.01), GERMANY (D.16), OHIO (F.02). No invented state
   maps: "27 states" is a `tally` (F.05), not a map.
8. **NUMBERS** (`lineChart`, `bars`, `dotGrid`, `counter`, `tally`): one hue per arm, direct labels, a source line with "Stand" on every number.

## 5 · Energy arc
Hook (dense: the K, owners vs paychecks, rich/poor vs K, payday, the bend, March vs November; 75 s) → A: what pulls it apart (explain,
steady; A.33 the four threads = the summary picture; A.36 anchor) → MR1 → B: the turn (the bend, warmer, faster; B.19 THE K FOLLOWS THE
PAYCHECK) → S.01 subscribe (quiet) → C: is the K gone? (calm, honest, C.09 where the K gives) → MR2 → D: South Korea (the one big wow: the
contract seal, more than $150,000 per worker) → E: the way in / wage insurance (warm) → MR3 → F: what you can move (practical, close: your
bill, your offer, your stub) → G: the two answers, A K-SHAPED SOCIETY, MOVE THE PAYCHECK (G.10: you lift the stub, the arm rises) →
T: subscribe 2, course, waitlist, the end K at dawn (15 s calm, right half free).
Wow moments are marked * in shots.md (11: H.19, A.05, A.10, A.19, A.33, B.19, C.09, D.10, E.14, F.03, G.10): at least one per chunk.

## 6 · Transition map (c01, the model for all chunks; §13.5a: the carrier is an element of the picture before and becomes a form of the next)
| boundary | carrier (from A) | becomes (in B) | technique |
|---|---|---|---|
| H.01 → H.12 | the glow at the fork of the lying K | the night sky of the economy line | `iris` from the fork |
| H.12 → H.13 | the GDP read-out box | the kitchen table under the lamp | `portal` through the box |
| H.13-H.17 → H.18 | the whole table picture | the small stub hanging at the end of the lower arm | `pull` into the stub |
| H.23 → A.01 | the upright K + ghost bend + you | identical picture (`endK`) | match (`cut` on an identical frame) |
Inside a shot, pictures change by the object itself: the K stands up / lies down (camera), the arms fold and split, RICH / POOR lines morph
into the fork, the stem becomes the axis, the arm ends become chart points, the lines run on.
**Hard cuts: exactly three, at the mid-roll points** (after A.40, C.12, E.24; the audio has a ~1.9 s beat): the question ends on a ?, the next
picture starts on a shape that rhymes in place and size (? → calendar leaf MARCH · ? → map of SOUTH KOREA · ? → your power bill).
No invented recurring object (no flying dot, spark, plane). The machine disc appears only where the sentence is about a machine.

## 7 · Onset order (attention script), example H.01-H.03
K lies on the plain, you at the knick, light breathes (0 s) → A K-SHAPED SOCIETY rises on "K-shaped" → the camera tilts up, the K stands
(H.02) → the arms fold into one point on "same", split on "split" (H.03) → upper arm climbs, owners and icons ride up (H.04-H.06) …
Rule for every picture: at most one onset at a time; type lands ON its word (± 2 frames); the object it names moves 40-120 ms before.

## 8 · Do not repeat
See shots.md §4: no padlocks / hall / globe (#88), no section-cut street / cylinder / alarm clock / gold sun (#79, #74, #23), no labor-share
curve as hero (#86), no coin piles / price tags / receipts (money = the pay stub and bars with sources), no clocks or countdowns, no race
lanes. Channel bans: robots, brains, matrix rain, circuit boards, faces, real logos (names in type only), screenshots, AI images.
(E.09 "a degree with a price tag": draw the cost as a line on the diploma plate, no hanging tag.)

## 9 · Gates (lead and every builder, per chunk, before reporting)
1. Stills every ~2 s + every transition as a contact sheet (`node render.mjs --snap … --dir D && python3 tools/sheet.py D sheet.jpg 4`): does each
   picture show the sentence spoken at that time (shots.md "shows literally")? Poster test: every still is a composed picture.
2. Render the chunk (`tools/shards.sh`), then `python3 tools/calm.py`, `python3 tools/smooth.py`, ffmpeg `freezedetect=n=-60dB:d=0.3`
   (no freeze > 0.3 s, still stretches < 5 %).
3. `node tools/seam.mjs --at <every shot boundary>`: no POP / BLACK / FROZEN flags (the three mid-roll cuts are expected POPs).
4. Subtitle band y > 860 free of type and key objects; HUD tag area (x < 960, y < 100) free; no text visible < 1 s; ≤ 2 hard accents per
   30 s; 1-2 things moving at once; every number on screen has its source + Stand.

## 10 · Lead status (c01 = the quality bar)
c01 built and checked (stills `/tmp/claude-0/f87/c01.jpg`): S1 the K of light (thumbnail A → upright → fork / split → owners, icons,
WHEN A.I. WINS, THEY WIN → lower arm, stubs, you → RICH / POOR lines morph into the fork → lies down: the two questions) · S2 GDP +4.3 %
(BEA, 2nd estimate, 25 Nov 2026) · S3 payday: kitchen table, the stub, +1.5 % raise, PAY vs PRICES (BLS Q3 2026) · S4 the bend, March
widest gap (BofA Institute), November flipped, ? under the bend, BEND IT AGAIN. HUD tags in `scenes/hud.mjs`, clip plates in
`scenes/clips.mjs` (placeholders until the frames exist). c02-c10 are runnable stubs (`lib/f87_stub.mjs`) so the whole film renders.
Render cost: ~.15 s/frame (paper, charts) to ~.25 s/frame (the lying K with its blurred glow) at 1080p per process.
