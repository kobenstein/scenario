# Film 99 · BRIEF for the three builders (B1 · B2 · B3)

You build chunks of the film "Your Retirement in 2050 If We Get AI Right" (The Good Takeoff, release Sun 20.12.2026 17:00 Vienna) in the
code of `/home/user/scenario/films/99-your-retirement-in-2050/code/`. Read FIRST, in this order (binding):
1. Skills `anthropic-skills:scenario-motion` (wins on conflicts), `world-class-motion-design`, `fluid-motion-design`, `motion-director-gates`,
   `dataviz` (every number graphic). REGELN `/home/user/scenario/regeln/REGELN.md` §13 + §14.
2. `docs/MOTION.md` (leitbild, the four motifs, colour code, seams, gates) — **one image field per chapter, story not list.**
3. `docs/shots.md` — your rows (one row = one sentence = one picture; "zeigt wörtlich" is what the picture shows; "Träger → nächstes" is
   your carrier). Deviate only for a reason you name in the report.
4. `scenes/c01.mjs` (the quality bar: camera keys, word-timed type, carriers) and the kit gallery `/tmp/claude-0/f99/kit.jpg`.
5. Facts: `../skript/faktencheck.md`, `/mnt/project-files/scenario/film-99-retirement-2050/ampelseite.md` + `faktenzettel.md` (network
   mount: read those files by path, never search the folder). **Only the corrected wording on screen; invent no number, name or date.**

**Deadline: each builder finishes ALL its chunks render-checked within ~3 hours of starting** (build c0N → stills → fix → window render →
checks → next chunk). Report then, even if one picture is weaker than you want — say which.

## 1 · The split (real VO `audio/timing.json`, 676.9 s, 4 PLACEHOLDER clip slots of 9.0 s)
| chunk | builder | first row | start | length | mid-roll / clip inside | content (see shots.md §2) |
|---|---|---|---|---|---|---|
| c01 | LEAD (done) | H.01 | 0:00.0 | 58 s | – | the hook: walk, house, envelope, city, paper, ratio, vault → the slice |
| c02 | **B1** | 1.01 | 0:58.4 | 56 s | – | TODAY: inside the slice, GPIF (Toyota? No: Nvidia), CalPERS, index funds ≈ 15 %, Norway 1.08 → 1.28 %, $3.9 → 61.8 bn, old-age savings own A.I., your children |
| c03 | **B1** | 1.15 | 1:54.2 | 89 s | clip **C3** (after 1.22) · **MR1** after 1.26 | owning ≠ being paid: 91 %, trust fund ≈ 2032, −a fifth, 80+ vs babies, Carstensen, THE KNOT; 2.01–2.07 the envelope opens |
| c04 | **B1** | 2.08 | 3:22.8 | 56 s | – | fantasy? the pieces: PIECE 1 New Zealand / Mexico, PIECE 2 Bolivia's gas share, runs out with it (hollow wedge) |
| c05 | **B2** | 2.25 | 4:18.7 | 81 s | **MR2** after 2.38 · clip **C2** (after 3.02) | PIECE 3 something that grows, the pieces together, THE PENSION OF A GOOD 2050; the bath; Japan's care home, Wright, MACHINES LIFT · PEOPLE GIVE TIME (leitbild 3.08) |
| c06 | **B2** | 3.09 | 5:39.9 | 70 s | clip **C1** (after 3.18) | subscribe 1 in the park, the armchair, loneliness, who gives the time, aides, Ai-jen Poo, Baumol, the one thing it can't give |
| c07 | **B2** | 3.24 | 6:50.3 | 63 s | – | Vietnam's clubs, volunteers; who pays: the owners' slice, machines pay in like workers, the bill comes twice, NO FREE SWITCH |
| c08 | **B3** | 4.11 | 7:53.4 | 54 s | **MR3** after 4.12 | the bubble objection, 31 % in seven giants, Nvidia −44 %, spread / lock / basic pension underneath, WORTH PUSHING FOR |
| c09 | **B3** | 5.01 | 8:47.2 | 92 s | clip **C4** (after 5.08) | how soon: one possible path 2030 / 2035 / 2040 (SCENARIO), machines pay in, Scott; TODAY: fund votes, Bolivia's rule, time bank St. Gallen, give time now |
| c10 | **B3** | 6.01 | 10:19.2 | 58 s | END 661.9–676.9 | back to Tuesday 2050 (same house, same moves as H.02–H.10), the walk (leitbild), birds, KERNSATZ, subscribe 2, course line, 15 s end picture |
Per builder: B1 0:58.4–4:18.7 (3:20) · B2 4:18.7–7:53.4 (3:35) · B3 7:53.4–11:16.9 (3:24). Each owns one mid-roll.
**The real clips will arrive (branch f99-clips) and shift every row behind a slot by a few seconds:** anchor EVERYTHING on row ids and
spoken phrases (`R['1.15']`, `Tm.G('phrase', 0, after)`), never on seconds. Re-run `python3 tools/shots99.py` after a timing change.

## 2 · Code pattern (copy from `scenes/c01.mjs`)
```js
// scenes/c02.mjs — header comment: one line per shot (id, what, carrier →), like c01
import * as K from '../lib/f99_kit.mjs';
import { clipShot, openFn, cont } from './clips99.mjs';          // only if your chunk has a clip
import * as B1 from '../lib/f99_b1.mjs';                          // your OWN helpers (create it; never edit f99_kit.mjs)
const { W, H, P, rgba, span, sineIO, quartIO, expoOut, big, caps, GOLD, CYAN, STEEL } = K;
export default async function c02(Tm, R) {
  const w = (ph, after = 0) => Tm.G(ph, 0, after);                // word START time (number); Tm.GE(...) = its end. Compute ONCE here, not per frame.
  const tGuess = w('Take a guess', R['1.03'] - 1);
  const S1 = { id: '1.01', out: { k: 'portal', lead: .6, dur: 1.5, ease: sineIO, win: (t, s) => [x, y, w, h] },   // carrier into the NEXT shot
    draw(ctx, t, s) { /* s.a / s.b shot window, s.r('1.02') row time, s.T timing; pure function of t */ } };
  const S2 = { id: '2.01', pre: R['2.01'] - Tm.MR(1), ... };      // the shot after a mid-roll starts AT the mid-roll (hard cut)
  return [S1, S2 /* … */];
}
```
- A shot = `{ id (its first row), pre?, out, draw }`; film.mjs sorts all shots of all chunks and runs the carrier `out` of each shot into the
  next (`portal | pull | iris | slide | fn | cut`; `win` / `c` may be functions of `(t, s)` so the carrier aims at a moving object).
  `cut` only at the three mid-rolls. A `fn` carrier: `K.circleMatch(fromCircle, toCircle)`, `K.tilt({carrier})`, `K.revealFn(rect)`,
  `K.panFn({dir, carrier})`, or your own `(ctx, u, dA, dB, t) => …` (clip each side to its frame if it draws a full background).
- Camera inside a shot: either `K.view(ctx, cam, depth, fn)` for parallax worlds (`park`, `city`) or a centring camera like c01's
  `camKeys([...])` + `camApply` (keys on spoken words, glides 1.2–2.0 s, can follow a moving object: `cx: (t) => obj(t).x`).
- Type on its word: `sayLine` (c01; copy it into your b-file) for said lines, `K.caps` for labels, `K.question` for questions, `K.bigNum`
  for numbers, `K.source(ctx, 'SOURCE …', u)` under every number. Text stays ≥ 1 s readable and y < 860.
- **Clips:** the shot before the clip ends with `out: { k: 'fn', lead: .55, dur: .8, fn: openFn([x, y, w]) }` (a 16:9 frame of your
  picture: the name card / question frame), then `clipShot(Tm, R, 'C3', '1.23', { into: [x, y, w] })` (the clip pulls back into a 16:9
  rect of the next shot), then the next shot (or `cont(shotBefore, '1.23', R, Tm)` if the same picture goes on). Clip ids: C3 (B1, after 1.22),
  C2 (B2, after 3.02), C1 (B2, after 3.18), C4 (B3, after 5.08). The clip shot draws the footage / placeholder, ORIGINAL FOOTAGE tag and lower
  third from `audio/clips_cfg.json`; you draw nothing over it. **C1 risk:** 3.18 says "warned the U.S. Senate"; clips_cfg C1 is still the
  Aspen Institute video — your 3.18 tag must follow clips_cfg C1 `src` (shots.md says how), never invent the Senate date if the clip isn't it.
- HUD: add your tags to `TAGS` in `scenes/hud.mjs` under your comment (row id, text, colour key). Do NOT touch `WHEN` / `PIECES` (LEAD).
- RULES: pure function of t; seeded randomness only (`K.prng`); no canvas per frame; never `setTransform/resetTransform`; nothing ever frozen;
  subtitle band y > 860 free; HUD zones free (top left x < 1160, y < 100; top right x > 1500, y < 190).

## 3 · Kit API (`lib/f99_kit.mjs`; gallery `node tools/kit99.mjs` → `/tmp/claude-0/f99/kit/` + `/tmp/claude-0/f99/kit.jpg`)
- **People:** `elder(ctx,x,y,h,o)` you in 2050 (yellow, white bun, cane; all du() options: pose 'stand|hold|look|reach|point|walk|sit', walk
  phase, view 'back' (toward us), dir, look, cup) · `youNow` you today · `carer(ctx,x,y,h,t,o)` → hands + `bag` · `pair(ctx,x,y,h,t,{walk|still})`
  arm in arm toward us · `person` (indigo others) · `figGlyph(ctx,x,y,s,col,{frac,elder})`.
- **Machines:** `helper(ctx,x,y,h,t,{carry:'box'|'bags'|'crate'|'chip', step, dir, load, drop})` → `{box, head}` · `machine(ctx,x,y,r,t)` the
  disc · `discHead` (#95's slim machine figure) · `chip(ctx,x,y,s,t)` · `crate`, `bag`.
- **Places:** `park(ctx,t,{cam,pair,helper,birds,birdsU,sun,warm})` → `{sun}` (leitbild; `PARK`) · `house(ctx,t,{sun,door,bell,ring,cups,
  lamp,dust})` → `HS` (layout: `win`, `door`, `bell`, `landing`, `table`, `window`, `hook`, `stairAt(u)`) · `city(ctx,t,{cam,machines,people,
  yours})` → `{row, yours}` (`CITY`) · `birds(ctx,t,{n,x,y,u})` · `ground(ctx,t,{glow})` (night ground for explainers).
- **Motif 1:** `envelope(ctx,x,y,w,t,{open,label,stamp:{text,u},two,glow,rot})` · `paySlip(ctx,x,y,w,t,{text,ghost,fade})` ·
  `coin(ctx,x,y,r,{tilt,steel})` · `pensionBox(ctx,x,y,w,t,{label,fill})`.
- **Motif 2:** `econDisc(ctx,x,y,r,t,{u,cut:{a0,a1,lift,u},slices:[{a0,a1,col,u,lift}],spin})` → `{slice}` · `slice(ctx,x,y,r,a0,a1,t,{label})`
  · `vault(ctx,x,y,r,t,{open,glow,label,inside(ctx,x,y,r)})` · `lock(ctx,x,y,s,u,{closed})` · `bubble(ctx,x,y,r,t,{u,pop})` ·
  `balance(ctx,x,y,w,t,{tilt,left,right})`. Constants `ECON`, `SEAM_WEDGE`, `KNOT`, `RAIL_Y`.
- **Motif 3:** `hourRing(ctx,x,y,r,t,{u,label,w})`.
- **Numbers (dataviz: one hue, zero line, direct labels, source):** `ratioRow(ctx,t,{x,y,label,v,u,slips,bills,parts})` · `hbars` · `unitGrid`
  · `cells` · `bigNum` · `band` · `gauge` · `timeStrip` · `schematic` (SCHEMATIC tag) · `plate` / `doc` (rebuilt documents, exact wording) ·
  `nameCard` · `quoteCard` · `stamp` · `source`.
- **World (no flags, no borders):** `worldDots(ctx,t,{x,y,w,u,places:{NZ,MEXICO,BOLIVIA,JAPAN,VIETNAM,STGALLEN,CALIFORNIA,CANADA,NORWAY,USA,
  CHINA,GERMANY},hi})` → projection · `outline(ctx,key,x,y,w,h,t,{u,label,mark})` keys CALIFORNIA, MEXICO, BOLIVIA, NZ, VIETNAM, JAPAN,
  SWITZERLAND (`mark: [9.37, 47.42]` = St. Gallen).
- **Pieces, years, HUD parts:** `piece(ctx,x,y,s,t,{tabs,label,sub,hot,u})` · `scenCard(ctx,year,x,y,u,{line})` (2030/2035/2040 SCENARIO) ·
  `whenStamp` (HUD only).
- **Camera & carriers:** `view`, `viewPt`, `viewRect`, `zoomAt`, `portal`, `pull`, `iris`, `slide`, `circleMatch(from,to,{pushA,open})`,
  `tilt({dir,carrier})`, `revealFn(rect)`, `panFn({dir,carrier})`. Palette: `P, GOLD, SUN, AMBER, STEEL, COLD, NIGHT, VIOLET, CYAN, PAPER, INK,
  ROOM`; easing `sineIO, quartIO, expoOut, expoIn, back, smooth`; `span, clamp, lerp, drift, prng, rgba, mixHex, lin, rad, halo, stars`.
Wishes for the kit go into your report; you never edit `lib/f99_kit.mjs`, `lib/f10_editorial.mjs`, `film.mjs`, `audio/`.

## 4 · Seams (fixed; both sides must match to the pixel)
| seam | at | what both sides do | owner |
|---|---|---|---|
| c01 → c02 | 1.01 | c01 S6 portals into the lifted gold slice (`C01_SLICE` in c01: vault [640, 470, 205], cut a0 −1.25 … a1 −.3). c02's first shot `{ id: '1.01' }` (no pre) opens INSIDE the slice: a full gold field with a few cyan chips (`slice` colours), the type THAT LAST PART · ISN'T FICTION; 1.02 the camera pulls out until the slice stands on a ledger (TODAY, the HUD stamp rolls by itself) | B1 |
| **MR1** c03 | after 1.26, `Tm.MR(1)` | 1.26 ends `out: { k: 'cut' }` with the envelope (`envelope(ctx, K.KNOT.x, K.KNOT.y, 300, …)`) hanging in the knot; 2.01 `{ pre: R['2.01'] - Tm.MR(1) }` starts with the same envelope, same place, same width, that opens | B1 |
| c04 → c05 (B1 → B2) | 2.24 → 2.25 | B1: 2.24 ends with only the hollow wedge outline at `K.SEAM_WEDGE` (dashed gold, like `econDisc` cut) and `out: { k: 'cut' }` is NOT allowed: use `out: { k: 'fn', lead: .4, dur: 1.0, fn: (ctx,u,dA,dB)=>{ dA(ctx); ctx.save(); ctx.globalAlpha=K.sineIO(u); dB(ctx); ctx.restore(); } }` only if both frames show the identical wedge at u = 0 (they must). B2: 2.25 starts with that identical wedge, the disc grows behind it and fills it | B1 writes the out, B2 the first frame |
| **MR2** c05 | after 2.38, `Tm.MR(2)` | 2.38 `out: { k: 'cut' }` on the tub rim at y `K.RAIL_Y` (640); 3.01 `{ pre: R['3.01'] - Tm.MR(2) }` opens on the care-home handrail at y 640 | B2 |
| c07 → c08 (B2 → B3) | 4.10 → 4.11 | B2: 4.10 pulls back until the machine-economy disc with the pension slice sits at `K.ECON` (960, 500, r 260) and holds; B3: 4.11 starts on the same disc (`econDisc(ctx, 960, 500, 260, t, { slices: [...] })`, same slice angles — agree them in your reports: default slice a0 −π/2, a1 −π/2 + .9) | B2 out, B3 first frame |
| **MR3** c08 | after 4.12, `Tm.MR(3)` | 4.12 `out: { k: 'cut' }` on the bubble circle around the disc (r 300 at 960, 500); 4.13 `{ pre: R['4.13'] - Tm.MR(3) }` opens on the S&P 500 disc of the same size at the same place | B3 |
| c09 → c10 | 5.15 → 6.01 | the lit window across the court (round) → `K.circleMatch` into `HS.win` of the house (like c01 S1 → S2) | B3 |
| 6.01–6.05 | c10 | the SAME house and camera moves as c01 S2 (copy `camKeys`, `helperAt`, the layout `HS`): the viewer must recognise the Tuesday | B3 |
| 6.05 → 6.06 | c10 | the hour ring round the two of you becomes the sun of the park (`circleMatch(ring → PARK.sun)`) | B3 |
| END | 661.9–676.9 | the leitbild wide, the pair small walking away into the sun, birds; left and right thirds calm and free for the end cards; holds to `s.T.duration` | B3 |

## 5 · Checks per chunk, before you report (MOTION.md §8)
```bash
cd /home/user/scenario/films/99-your-retirement-in-2050/code      # npm install once if node_modules is missing
node render.mjs --snap <t1>,<t2>,… --dir /tmp/claude-0/f99/bN/snap && python3 tools/sheet.py /tmp/claude-0/f99/bN/snap /tmp/claude-0/f99/bN/sheet.jpg 6   # every 0.5 s + every boundary; LOOK at it
WORK=/tmp/claude-0/f99/bN/sh SHARD=450 JOBS=2 tools/shards.sh /tmp/claude-0/f99/bN/c02.mp4 <start> <end>     # cores are SHARED: JOBS=2 at most
python3 tools/calm.py /tmp/claude-0/f99/bN/c02.mp4 --sub 170 ; python3 tools/smooth.py /tmp/claude-0/f99/bN/c02.mp4 <start>
ffmpeg -hide_banner -i /tmp/claude-0/f99/bN/c02.mp4 -vf freezedetect=n=-60dB:d=0.3 -map 0:v -f null - 2>&1 | grep freeze_start   # must print nothing
node tools/seam.mjs --at <t of every shot boundary> --dir /tmp/claude-0/f99/bN/seam
```
Speed: c01 renders at ≈ 200–240 ms/frame; a 60 s chunk with JOBS=2 takes ≈ 4 min. Render stills first, video only when the stills are right.
Lessons from c01:
- `Tm.G()` returns a NUMBER (start time); `.s` on it gives undefined → NaN → a native crash ("Option::unwrap() on a None value"). If the
  renderer dies like that, look for NaN in a transform or arc radius.
- portal / pull zoom ratio ≤ ~6× (aim at a 300–450 px window, not a 60 px one) or smooth.py flags a LURCH for every frame of the carrier.
- a bright full-frame field (white paper, lit windows) zooming fast is the worst case; darken it or slow the move.
- labels over the sun / a lit window vanish: put type on dark ground or give it a soft night shade (c01 S1).
- check the first and last frame of every carrier (fade titles before `s.b`).

Renders only under `/tmp/claude-0/f99/`, never into the repo; no media > 1 MB in git; nothing into /mnt/project-files.
**Git:** commit only when the main session tells you to, and then ONLY your files (`git add scenes/c0N.mjs lib/f99_bN.mjs scenes/hud.mjs`,
never `-A`; the audio agent and the other builders work in the same tree); `git pull --no-edit` before a commit; never force-push.

**Acceptance question per chunk (answer yes/no + one line in your report):**
- c02: *Does the viewer feel "this is already real" (the slice → GPIF → CalPERS → index funds → Norway, one continuous field), are all numbers exact with source and date (¥3.62 T, $12.7 BN, ≈ 15 %, 1.08 → 1.28 %, $3.9 → 61.8 BN), and is 1.11 the chunk's wow?*
- c03: *Is OWNING ≠ BEING PAID one picture (slice and envelope with a gap), are 91 % / ≈ 2032 (projection) / a fifth / 174 M vs 130 M exact, does C3 open out of the question frame, does the knot (1.23) read without words, and does MR1 land on the envelope?*
- c04: *Do the pieces read as one puzzle (not a list), are NZ / Mexico / Bolivia outlines without flags, Bolivia's numbers exact (9 of 10, ≈ 1 %, gas −35 %, foreign loan), and does 2.24 end on the exact hollow wedge?*
- c05: *Does the seal (2.32–2.34) assemble the three pieces, is the bath scene dignified (no pity, no machine touching you), does MR2 land on the rail, and is 3.07/3.08 the clear dividing line MACHINES LIFT · PEOPLE GIVE TIME?*
- c06: *Is the care-worker part numbers-exact (+847,300, $35,800, loneliness figure as in faktencheck), does the C1 tag follow clips_cfg, and is the hour ring (3.21–3.23) the chunk's wow?*
- c07: *Is Vietnam warm and specific (named volunteer as in faktencheck), is "machines pay in like workers" (4.06) a clean payroll picture, and does 4.10 end on the disc at K.ECON?*
- c08: *Is the worry taken seriously (31 %, −44 % exact, steel not red), is the build (spread, lock, basic pension underneath) one object, and does MR3 land on the circle?*
- c09: *Are 2030 / 2035 / 2040 clearly SCENARIO (stamp + cards), does 5.05 harvest H.14 (the empty coin slot fills), are the TODAY steps calm, and does the time bank use the hour ring?*
- c10: *Does 6.01–6.05 repeat c01's house exactly, is 6.06 the film's emotional peak (the walk), is the kernsatz readable, and are the last 15 s calm with the thirds free?*

Report back: chunks built, contact sheet paths, calm / smooth / freeze numbers, the acceptance answers, kit wishes, rows whose picture deviates and why.

## 6 · Notes per builder
- **B1 (c02–c04).** Your field is THE SLICE on the machine-economy disc, then the envelope, then the knot, then the puzzle. c02 is TODAY:
  keep the slice on screen across 1.01–1.12 (GPIF list, CalPERS with California's outline, the Nvidia disc with the index funds' wedge and
  Norway's thin slice, the counter $3.9 → 61.8 BN as the wow) — one camera travelling over one disc, not six charts. 1.12 the savings
  envelopes drift into the vault (c01's vault). 1.13/1.14 the balance; your own children = an indigo young adult beside `youNow`. c03:
  1.15 slice left, envelope right, a visible gap (the central idea of the film: keep it simple and big). 1.16–1.20 the envelope's feed
  pipe to the pay slips, 91 %, the trust-fund gauge (`gauge` or a tank; PROJECTION), 100 → 78 %, the 80+ vs babies blocks (`unitGrid`).
  1.21/1.22 Carstensen name card + question frame → **C3** (openFn). 1.23 THE KNOT (wow): a gold line out of the slice, a cream line out of
  the envelope, tie in the middle. 1.26 → MR1. 2.01–2.07 three blank cards out of the envelope, then each word fills one (not a list: they
  stay attached to the envelope). c04: 2.08 the empty puzzle frame; 2.09 `worldDots` lights; 2.10 the HUD shows PIECES (LEAD), you show the
  three outlines; PIECE 1 New Zealand + Mexico (`outline`), PIECE 2 Bolivia's gas flame with its gold slice, the slice shrinks with the
  flame → the hollow wedge at `SEAM_WEDGE`.
- **B2 (c05–c07).** Field: the disc filling the wedge → the seal → the bath → the care home → the park → the armchair → the hour ring → the
  club room → the payroll sheet. 2.25 PIECE 3 grows from the disc; 2.26–2.31 Canada's funds buy data centers (cyan blocks on the disc; tag),
  grows / no lock / crash (steel jolt) / not everyone (light on a few figures). **2.32–2.34 the three pieces fly into one round seal that
  presses onto the envelope (wow).** 2.35 the envelope is half a circle, the other half empty. 2.36–2.38 the bath (you in a yellow robe on the
  rim, morning light, grab rail at y 640; dignified), the helper in the doorway with a question → MR2. 3.01–3.05 Japan's care-home corridor,
  Wright name card → **C2**, MORE WORK NOT LESS, KEPT: NONE, STAFF GREW (schematic, source). 3.06–3.08 the gold dividing line; left half
  machines lift / carry / keep records, right half opens into the leitbild (`park`): PEOPLE GIVE TIME (wow). 3.09 subscribe 1: many pairs in
  the park. c06: the armchair by the window (you alone, the hour ring empty), loneliness, WHO GIVES THE TIME?, the aides (+847,300, $35,800),
  Ai-jen Poo → **C1** (tag per clips_cfg), Baumol: AN HOUR IS AN HOUR (the ring), a share belongs in care, 3.23 price tags shrink while the
  ring stays and glows (wow). c07: 3.24 the ring becomes the lamp of a club room in Vietnam (`outline('VIETNAM')` once, then the room),
  volunteers, +12,000 clubs, then who pays: the owners' slice, socialism? (calm, no caricature), 4.06 the payroll sheet's second line
  PENSION CONTRIBUTION · MACHINES (wow), the bill comes twice (two meters), NO FREE SWITCH → pull back to the disc at `ECON`.
- **B3 (c08–c10).** Field: the disc and its bubble → the index disc → the pedestal build → the path to 2050 → the next 12 months → the house →
  the park. c08: 4.11 the disc (seam), 4.12 the bubble → MR3; 4.13 the S&P 500 disc (type only), 31 % in seven giants (wedge), Nvidia −44 %
  (a steel drop), spread the share (the slice splits into many thin ones), lock it (`lock`), a basic pension underneath (a pedestal), 4.24 the
  whole build glows: WORTH PUSHING FOR (wow) → the pedestal line becomes the path. c09: 5.01–5.03 the question, the path TODAY → 2030 → 2035
  → 2040 (`scenCard`, the HUD stamp rolls by itself), 5.04 the law sheet + the trust-fund gauge still above empty, **5.05 a machine drops a
  coin into the PENSION box (the harvest of H.14: same box, same empty slot now fills; wow)**, 5.06 the coin lands on an aide's pay slip,
  5.07 Japan 2040 (+570,000 needed, MHLW), Scott name card → **C4**, 5.09 TODAY + NEXT 12 MONTHS, 5.10–5.15 voting card, your letter
  (HOW DO YOU VOTE?), the draft law beside Bolivia's 2007 law, the time bank (`outline('SWITZERLAND', … {mark})`, the hour ring as +1 HOUR),
  the siblings share the ring, the lit window → seam. c10: 6.01–6.05 = c01 S2 again (house, helper with the box, the envelope now `two: 1`
  PAYCHECKS + A.I. SHARE · YOURS (wow), the bell, the carer, the ring) → 6.06 THE WALK (`park`, the film's emotional peak), 6.07 the birds
  rise across the sun (`birdsU` 0 → 1), 6.08/6.09 the KERNSATZ in the sky in two lines ("time" gold), 6.10–6.15 subscribe 2 and the course
  line as quiet type over the leitbild, END 15 s.
