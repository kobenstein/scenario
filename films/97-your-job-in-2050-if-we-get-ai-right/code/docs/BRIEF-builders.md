# Film 97 · BRIEF for the three builders (B1 · B2 · B3)

**Owner's standing rule: all animation work runs on Opus 5.5 at max effort.** Your deadline comes from the coordinator. A clean, simple,
finished chunk beats an ambitious unfinished one: if time runs short, fewer moving parts, never fewer rows.

**First load the skills (binding):** `anthropic-skills:scenario-motion` (wins on conflicts), `anthropic-skills:world-class-motion-design`,
`anthropic-skills:fluid-motion-design`, `anthropic-skills:motion-director-gates`, and `dataviz` for every number graphic. Then read, in order:
1. `docs/MOTION.md` (leitbild THE TIMESHEET 2050, the four lines, the HUD clock, palette, carriers, chapter plan, gates),
2. your rows in `docs/shots.md` (binding: one row = one sentence = one picture; column "zeigt wörtlich" is what is on screen; §4 = do not repeat),
3. `scenes/c01.mjs` (the quality bar and the code pattern; render it once: `node render.mjs --snap 7,30,45,55 --dir /tmp/claude-0/f97/bN/c01`),
4. `lib/f97_kit.mjs` + `lib/base_kit.mjs` (read the header comment of every function you use) and the gallery `/tmp/claude-0/f97/kit.jpg`
   (`node tools/kit97.mjs` makes it),
5. REGELN `/home/user/scenario/regeln/REGELN.md` §13 + §14, style `/home/user/scenario/stil/STIL-editorial-nacht.md`,
   `/mnt/project-files/scenario/film-97-job-2050/abgrenzung.md` §7 (no doors, ladders, alarm clock, granddaughter, robot roof, water fetching,
   Kellogg, Ford),
6. script `../skript/vo-v6.txt` + `../skript/text-v6.md` (German stage notes) and the facts `../skript/faktenzettel.md`,
   `/mnt/project-files/scenario/film-97-job-2050/faktencheck-2026-12-13.md` and **`faktencheck-2026-12-15.md` (newest, wins)**. They are the
   source of every number, name, date and quote on screen: **use only the checked wording, invent nothing.** Known on-screen consequences of
   the 15.12 check: M.03 says HE BUILDS THE ROBOTS (not "sells"), P.03 OR OWNERS GIVE UP PROFIT, OR PRICES RISE, P.06 A PUBLIC SHARE OF
   WHAT A.I. EARNS · VOTERS MUST AGREE. The VO may be re-recorded with these words: anchor on words that exist in both versions.
   Where shots.md and a faktencheck differ, the faktencheck wins; say so in your report.

Notes in German are fine, code comments in English.

## 1 · The split (real VO `audio/timing.json`, 640.35 s; `python3 tools/shots97.py` prints the chunk starts, `data/rows.json` has every row)
| builder | files you create | chunk · rows | film time | length |
|---|---|---|---|---|
| LEAD (done) | `scenes/c01.mjs` | c01 · H.01–T.14 (hook) | 0:00.0–0:58.8 | 59 s |
| **B1** | `c02.mjs` · `c03.mjs` · `c04.mjs` (+ `lib/f97_b1.mjs`) | c02 · M.01–S.07 (Musk, unnecessary ≠ optional, kernsatz, **leitbild 2**, the sheet into the HUD) · c03 · 1.01–1.14 + **C3** (chapter 1, **MR 1** inside, after 1.09) · c04 · 1.15–1.28 (Mexico, OpenAI, the deal, **line 1**, SUBSCRIBE 1) | 0:58.8–3:50.7 | 172 s |
| **B2** | `c05.mjs` · `c06.mjs` · `c07.mjs` (+ `lib/f97_b2.mjs`) | c05 · 2.01–2.18 (chapter 2, **line 2**, ends on **MR 2**) · c06 · 3.01–3.16 + **C1**, **C6** (chapter 3, starts on MR 2, Hymer, the port, **line 3**) · c07 · 4.01–4.12 (chapter 4, **line 4**, **leitbild 3**, ends on **MR 3**) | 3:50.7–7:18.4 | 208 s |
| **B3** | `c08.mjs` · `c09.mjs` · `c10.mjs` (+ `lib/f97_b3.mjs`) | c08 · D.01–P.07 + **C5** (starts on MR 3: Sandel, dignity, THE PRICE) · c09 · W.01–N.07 (the path 2027 → 2050, the next 12 months) · c10 · E.01–END (**leitbild 4**, kernsatz, SUBSCRIBE 2, Monday morning returns, end picture) | 7:18.4–10:40.4 | 202 s (the last 15 s are ONE calm end picture) |

Chunk starts (row times): c02 0:58.8 · c03 1:52.2 · c04 2:50.4 · c05 3:50.7 · c06 4:59.7 · c07 6:29.5 · c08 7:19.6 · c09 8:28.7 · c10 9:36.5
(always take `python3 tools/shots97.py`, never these numbers). **Mid-rolls** (a HARD picture cut right after the question) = `Tm.MR(1..3)`
(today ≈ 147.7 · 298.6 · 438.4 s, never hard-code): the shot after the cut starts exactly there, its row ≈ 1.5 s later; MR 2 and MR 3 are
also chunk borders (c05|c06 inside B2, c07|c08 = B2|B3). **Interview clips** (real footage, full frame) = `Tm.clip(id)` → `{start, end}`:
C3 Schor ≈ 163.5–169.8 · C1 Acemoglu ≈ 313.1–321.1 · C6 Crabtree-Ireland ≈ 372.8–378.1 · C5 Sandel ≈ 452.0–461.0 (placeholder lengths
until the real cuts land; then `audio/rerun.sh` moves every time after a clip: anchor on rows and phrases only). Channel calls: 1.26–1.28
and E.06–E.08; course line E.09–E.11; end screen = row END = `Tm.duration - 15` (≈ 625.35–640.35).

You own ONLY your files. Never edit `lib/f97_kit.mjs`, `lib/base_kit.mjs`, `lib/kit.mjs`, `lib/f10_editorial.mjs`, `film.mjs`, `engine.mjs`,
`render.mjs`, `scenes/c01.mjs`, `scenes/clips97.mjs`, `audio/` (the audio agent's), `tools/`, `data/`, `docs/`. The one shared file you may
APPEND to: `scenes/hud.mjs` → `TAGS` (your lines, in film order, under your comment). **`SHOW` / `FILL` / `CUR` / `BOX` (the timesheet
clock) belong to the lead and are complete for the whole film** (ask, don't edit). Missing kit part → build it in your own `lib/f97_bN.mjs`
on top of the kit and list it in your report. Row wording wrong for a picture? Keep the row, build the closest honest picture, say so.

## 2 · Code pattern (see c01)
```js
import * as K from '../lib/f97_kit.mjs';
import { clipShot, openFn, cont } from './clips97.mjs';
const { W, H, P, rgba, span, lerp, clamp, smooth, sineIO, expoOut, expoIn, quartIO, rise, caps, big, T, GOLD, SHEET, KG, CH, CYAN, NIGHT, INK } = K;
export default async function c03(Tm, R) {
  const S1 = { id: '1.01',                       // the row this shot starts on (film.mjs anchors it on the VO)
    pre: .3,                                      // optional: start this many seconds BEFORE the row's first word
    out: { k: 'fn', lead: .5, dur: 1.2, fn: K.morphFn(srcRect, dstRect) },   // carrier into the NEXT shot (portal | pull | iris | slide | fn | cut)
    draw(ctx, t, s) { /* pure function of t. s.a / s.b shot window · s.r('1.02') row start · s.w('fifth day') phrase start (searched from
                         s.a - 1.5; 2nd arg nth; throws if missing) · s.we(…) phrase end · s.T timing (s.T.MR(1), s.T.clip('C3')) · s.R rows */ } };
  // a mid-roll hard cut: the shot BEFORE it ends with out: { k: 'cut' }, the shot AFTER it starts exactly on the cut
  const S9 = { id: '1.10', pre: R['1.10'] - Tm.MR(1), draw(ctx, t, s) { … } };
  // an interview clip: the shot before opens it out of a 16:9 rect [x, y, w] of its own picture; the clip pulls back into a 16:9 rect of
  // the next row's picture. The HUD hides during the clip by itself; the clip draws its ORIGINAL FOOTAGE tag + lower third.
  const S8 = { id: '1.14', out: { k: 'fn', lead: .45, dur: .9, fn: openFn([660, 300, 600]) }, draw(ctx, t, s) { … } };
  const C3 = clipShot(Tm, R, 'C3', '1.15', { into: [700, 380, 520] });
  return [S1, …, S8, C3];   // order does not matter, film.mjs sorts by start
}
```
Register nothing: `film.mjs` loads `scenes/c01.mjs … c10.mjs` if they exist; `node render.mjs` builds with any subset present.
- **Anchor on row ids and phrases, never on seconds.** Every onset sits on its word: `span(t, s.w('fifth day') - .1, s.w('fifth day') + .35)`.
  The last word of a phrase matches as a prefix ("no" also matches "nothing"): use two or three words. Numbers and years are spoken as
  words: `s.w('forty-eight')`, `s.w('twenty thirty')`. A shot continued after a clip: `cont(shot, '3.03', R, Tm)` keeps its phrase lookups.
- **The last shot of your chunk** has `s.b` = the next shot's start only once the next chunk exists; while it is missing `s.b` is the film
  end. Never bound a move by `s.b`: use the next row (`s.r('2.01')`). (c01 S5 had a push that never happened because of this.)
- **One picture per sentence; a zoom is not a new picture** (§13.1a). A shot may span several rows when ONE object changes (c01 S4: the day
  bars T.03–T.06); a new shot when the place or graphic changes, and then the boundary has a carrier out of the old picture (§13.5a, column
  "Träger → nächstes"). **Never invent a recurring object**; nothing flies around as a carrier; no crossfades.
- **Nothing appears from nowhere.** Every object has an origin on screen (c01: YOUR HOURS first dropped in from nothing → smooth.py POP;
  now your hand in the yellow sleeve brings it). Type rises through a mask (`big`, `caps` with u), objects slide, unroll, are carried.
- Camera: `K.view(ctx, cam, depth, fn)` (parallax planes, cam `{x, y, z, fx, fy}`) or a plain `ctx.translate/scale` push. **Never
  `ctx.setTransform` / `resetTransform`**; no `Math.random` / `Date.now` (seeded `prng`, `K.hash01`); no canvas, pattern or image created per
  frame. Everything drifts a little, always (the global `cameraFloat` does part of it); long holds get a slow push of 3–5 %.
- Zones: subtitles are burned in: nothing important below y 860 (sources at y 838). HUD tag top left: keep x < 1160, y < 100 free. The
  timesheet clock top right: keep x > 1660, y < 170 free while it shows (`sheetAt(t, R).show` from `scenes/hud.mjs`).
- Type: `K.big` (serif, mixed case, gold weight `.9` only for the ONE key word), `K.caps` (labels), `T` (plain), `K.source` (source line, for
  every number), `K.plate` (rebuilt documents), `K.question` (the film's spoken questions, one warm word), `K.lowerThird` (people named by the
  VO, role exactly as in the faktencheck), base `nameCard`. Measure labels against their objects (`K.capsW`): c01's YOUR HOURS overflowed
  its block at first.
- Colour code (MOTION.md §4): **only you wear yellow** (Kanalgold `KG`) · gold = time, hours, the timesheet, the one key word · the four
  lines in their chapter tints `CH[n].col` (1 gold, 2 apricot, 3 ice blue, 4 cream) · machines cyan (`K.machine`: a calm disc, never a robot,
  never an eye) · statistics pale steel / cream · everything else night blue. **No red, no pink, no logos, no flags, no faces, no doors, no
  ladders or stairs, no clock faces, no humanoid robots in front** (robot arms only as distant silhouettes in hall windows).
- **Bild-Check §13.14 on every still:** figures upright, no overlapping paths or labels, palette strict.

## 3 · Kit API (`lib/f97_kit.mjs`; gallery `/tmp/claude-0/f97/kit.jpg`)
- **Palette:** `KG` (Kanalgold #F2B632) `GOLD` `SHEET` `SUN` `WIN` `STEEL` `NIGHT` `SKY` `HILL` `CITY` `CH[1..4]` (`col, deep, name, title,
  sub, short, sign`) (+ base `P` `CYAN` `INK` `PAPER`) · `PRINT97` (finish) · `SEAM` (shared seam rects, §4) · easing `trapEase(a)` (carriers),
  base `span lerp clamp smooth sineIO quartIO expoOut expoIn rise drift` · `hash01(a, b)` (a seeded coin) · `lerpPt lerpRect bump`.
- **The timesheet (leitbild object):** `sheetGeom(x, y, w)` → `{x0, y0, w, h, notch, header, lines[4], cells[4], texts[4], box}` (aim carriers
  at a line or the box without drawing) · `timesheet(ctx, t, {x, y, w, lit, ink, glow, header, lines:[{fill, title, sub, col}], q4, hi, box:{text,
  u, pale, a, glow}, ghost, rot, a})` · `chapterSign(ctx, n, x, y, s, u, t)` (1 week tiles · 2 span · 3 disc in a signed frame · 4 floor) ·
  `chapterCard(ctx, t, n, {u, text, sign, fill, ground, strip})` (band at `CARD.band`) · HUD: `HUD`, `hudGeom()`, `hudLineRect(n)`, `hudSheet`
  (drawn by `scenes/hud.mjs`; `sheetAt(t, R)` tells you its state).
- **The leitbild world (thumbnail A):** `sheetWorld(ctx, t, {cam, lit, sheet:{…timesheet options}, dawn, home, you, halls, stars})` → `{sheet,
  homeRect, cam}`, layout `WORLD`, `HOMEB`. Only at S.02–S.05 (B1), 4.11 (B2), E.01–E.03 + END (B3).
- **Places:** `street2050(ctx, t, {cam, dawn, shopLamp, terminal:{text, u, card}, termScale, gy})` → `{gy, shopX, terminal, bench}`, `STREET`
  (the hook's street + open workshop; D.05/D.06 and E.14 may reuse it from another angle/time of day) · `cardTerminal` · `tableTop(ctx, t,
  {light, cup})` (the hook's table from above; E.12–E.13 return to it) · `workplace(ctx, kind 'bench'|'till'|'desk', x, y, w, h, t, {u, label})`
  → screen point · `negotiationTable(ctx, t, {cx, cy, w, depth, n, u, lamp})` → `{top, at(px, py)}` (3.07, N.03 may reuse it, other light).
- **People and machines:** `you(ctx, x, y, h, o)` (yellow raincoat, in your fifties) · `walkPhase(dist, h)` · `others(ctx, t, x, y, n, h, o)` ·
  `seatedBack(ctx, x, y, s, t)` · base `person`, `du` · `sleeveHand(ctx, x, y, ang, L, t, {pose 'hold'|'open'|'point'|'guide', curl, spread,
  flip, light})` → fingertip (YOUR hand: 3.06, E.03, N.01; see c01 S5 `trip`/`carryHand` for a hand that carries an object onto a table) ·
  `machine(ctx, x, y, r, t, {think})` (the cyan disc) · `robotArm(ctx, x, y, s, t)` (distant silhouette only).
- **Objects:** `receipt(ctx, t, {x, y, w, rot, u, stamp, checks, empty, tip, hang, q})` (M.08 empty, 4.05 hang, 4.06 tip, E.13, E.15 q) ·
  `hourBlock(ctx, x, y, w, h, {label, glow})` · `hourBar(ctx, t, {x, y, unit, hours, h, u, range, label, value, glowFrom})` ·
  `bracket(ctx, x0, x1, y, u, label)` · `noCard(ctx, t, {x, y, w, h, u, glow, open})` · `seal(ctx, kind 'round'|'square'|'law', x, y, r, u, t,
  {label})` (1.21, 3.15, the deal seals).
- **Numbers (dataviz: one hue, zero line, direct labels, source):** `bigNum` · `rollNum(ctx, from, to, x, y, size, u, {fmt, suffix})` ·
  `unitGrid(ctx, t, {x, y, n, cols, s, gap, k, col, u})` (1.04: 1 in 100) · `hbars(ctx, t, {x, y, max, L, rows:[{label, v, text, u, mute}]})`
  (2.06/2.07) · `stepBars(ctx, t, {x, y, w, gap, unit, vals, labels, u, hi})` (1.15 Mexico, a FALLING bar chart, not a ladder) ·
  `gauge(ctx, x, y, r, t, {label, line, v, u})` (1.12/1.13) · `plate(ctx, x, y, w, h, t, u, {head, title, lines})` (1.17, 3.07–3.09) ·
  `question(ctx, s, x, y, size, u, {warm, w})` · `lowerThird(ctx, name, role, u, {x, y, size})`.
- **Maps (no globe, no flags):** `worldMap97(ctx, t, {x, y, w, lon0, u, hi:{MEX: col}, dim, pins:[{lon, lat, label, col, u, align}]})` →
  `{pt(lon, lat)}` (S.06, 1.11) · `countryShape(ctx, 'BEL', x, y, w, h, {col, u})` (1.03, 1.07, 1.15, 2.10) · `ISO` keys · `mapPt`.
- **Carriers** (`out: { k: 'fn', lead, dur, fn }`, both shots live): `morphFn(src, dst, {pushA, radius, fade})` (B grows out of an object of
  A) · `shrinkFn(src, dst, {fadeFrom, fadeTo, radius})` (A shrinks into an object of B) · `revealFn(rect, {pushA, radius, edge, fade})` (an
  object of A opens B) · `lineOutFn(n)` (line n of the HUD clock → the chapter card band) · `lineInFn(n, sheetLineRect)` (the band back into
  line n of a sheet in B) · `panFn({dir, vertical, carrier})` · clips: `openFn([x, y, w])`, `clipShot(Tm, R, id, nextId, {into})`, `cont`.
  Base carriers via `out.k`: `portal` `{win, ease, zlin, dimA, dimFrom, dimCol, fadeTo, radius}` (into a window/field: `dimA` sinks the
  surroundings into night blue, `zlin` evens out big zooms) · `pull` `{win, ease, fadeFrom, fadeTo, radius}` · `iris` `{c: [x, y, r0]}` ·
  `slide`. Rects may be functions `(t, s) => rect` computed from shot A at that frame; fn carriers get `(ctx, u, dA, dB, t, hA, hB)`.

## 4 · Seams
| seam | at | what both sides do | owner |
|---|---|---|---|
| c01 → c02 | M.01 | c01's last shot (T.14) pushes (portal, lead 1.1, dur 2.4, the room sinks into night blue) into the empty NO field (`C01_NO(t, s)` in `./c01.mjs`). **c02's first shot `{ id: 'M.01' }` (no pre) draws the ELON MUSK name card on night blue, full frame** (`K.ground` + the name in serif + caps US-SAUDI INVESTMENT FORUM · NOV 2025). It is seen inside the field from M.01 − 1.1 s, fills the frame at ≈ M.01 + .75 s, the portal ends at M.01 + 1.3 s: draw it for t < s.a too and keep it calm (drift only) until M.01 + 1.3. | B1 (lead side done) |
| S.07 → 1.01 | c02 → c03 | S.07: the sheet shrinks into the HUD corner, landing on `K.hudGeom()` exactly when the clock appears (`SHOW` = S.07 + 1.6 s ± .25); then line 1 pulls out of the clock into the chapter card: S.07's out `{ k: 'fn', lead: .5, dur: 1.3, fn: K.lineOutFn(1) }`, 1.01 draws `K.chapterCard(ctx, t, 1, …)`. | B1 |
| **MR 1** | after 1.09, `Tm.MR(1)` | 1.09's shot ends `out: { k: 'cut' }` on the pile of unused hour blocks; 1.10 `{ pre: R['1.10'] - Tm.MR(1) }` opens on ONE week bar at the same place and size (form rhyme). | B1 |
| c04 → c05 (B1 → B2) | 2.01 | c04's last shot (1.28, the subscribe beat: the HUD clock glows) has `out: { k: 'fn', lead: .5, dur: 1.3, fn: K.lineOutFn(2) }`; c05's first shot `{ id: '2.01' }` draws `K.chapterCard(ctx, t, 2, …)` full frame (its band at `K.CARD.band`, where lineOutFn lands it). | B1 writes the out, B2 the card |
| **MR 2** (c05 → c06) | after 2.18, `Tm.MR(2)` | 2.18 ends `out: { k: 'cut' }` on the machine disc nudging a block on the ledge; 3.01 `{ pre: R['3.01'] - Tm.MR(2) }` opens on chapter card 3 whose sign (the disc inside a signed frame) has the disc at the same centre and radius. | B2 |
| **MR 3** (c07 → c08, B2 → B3) | after 4.12, `Tm.MR(3)` | 4.12's last frame: the HOURS box with YOUR CHOICE? fills exactly **`K.SEAM.mr3`** `[570, 410, 780, 182]`, `out: { k: 'cut' }`. c08's first shot `{ id: 'D.01', pre: R['D.01'] - Tm.MR(3) }` opens with Sandel's name plate (same shape, same rect, cream on night blue) which then glides to the lower-third place while EARN A LIVING rises beside it. | B2 + B3 |
| clips | C3, C1, C6, C5 | the shot before opens the clip out of the 16:9 frame named in shots.md (`openFn`); `clipShot(…, {into})` pulls back into a 16:9 rect of the next row's picture (C3 → 1.15 is c03 → c04, both B1). | builder of the chunk |
| the end | END | c10 holds the end picture (the timesheet sun over the night town, you walking on the walkway; left and right thirds free for the end cards) until `s.T.duration`; nothing new starts after E.16. | B3 |
| inside a builder | – | your own carriers (column "Träger → nächstes"): every boundary has one (§13.5a). | each builder |

## 5 · Checks per chunk, before you report (MOTION.md §11)
```bash
cd /home/user/scenario/films/97-your-job-in-2050-if-we-get-ai-right/code
node render.mjs --snap <t1>,<t2>,… --dir /tmp/claude-0/f97/bN/snap --scale .3 && python3 tools/sheet.py /tmp/claude-0/f97/bN/snap /tmp/claude-0/f97/bN/sheet.jpg 6   # every .5 s + every boundary in .1 s steps; LOOK at it
WORK=/tmp/claude-0/f97/bN/sh SHARD=450 JOBS=1 tools/shards.sh /tmp/claude-0/f97/bN/c02.mp4 <start> <end>   # 4 cores shared by three builders: JOBS=1, long renders in the background
python3 tools/calm.py /tmp/claude-0/f97/bN/c02.mp4 --sub 170 --scale 1280:720 ; python3 tools/mafd_sec.py /tmp/claude-0/f97/bN/c02.mp4 <start>
python3 tools/smooth.py /tmp/claude-0/f97/bN/c02.mp4 <start>        # 0 flagged is the goal (c01: 0 flagged, max 11.6)
ffmpeg -v info -i /tmp/claude-0/f97/bN/c02.mp4 -vf freezedetect=n=-60dB:d=0.3 -f null - 2>&1 | grep -c freeze_start   # 0
node tools/seam.mjs --at <t of every shot boundary> --half 1 --dir /tmp/claude-0/f97/bN/seam                      # no BLACK / FROZEN / POP / FAST
```
c01 for comparison (0–60.5 s): 0 cuts · calm mafd median .51, static 19 % (the grain refreshes every 3rd frame: read `mafd_sec.py`; holds
.08–.4 per second, carriers 1–4) · smooth.py 0 flagged · freezedetect 0 · seam.mjs no flags at all five boundaries.
Lessons from c01 (watch for the same class of bug):
- a big zoom (portal > 4×) lurches: `trapEase`, ≥ 1.9 s, `zlin` .3–.6, `dimA` .75–.9; check with `seam.mjs --from A --to B` (Δ ≤ 12);
- in a pull, the objects of the next shot must sit exactly where the pulled picture lands them: compute both sides from the same constants
  (c01 S4 → S5: `S4merged`, `DEAL`, `KD`);
- a full-frame background inside a carrier covers the other shot: clip each side of your own `fn` carriers to its frame;
- a long hold of flat graphics reads as a slide: give it a slow push (c01 S4 `zA`) or a secondary action, not a new motion for its own sake;
- every number stays ≥ 1.5 s; a big timesheet in the picture must agree with the clock (`sheetAt`: same lines filled).

Renders never into the repo, nothing > 1 MB in git, nothing into /mnt/project-files. Branch `claude/project-thread-mpp635`: commit ONLY your
files (`git add <paths>`, never `-A`: the audio agent and the other builders commit in the same tree); push only when the coordinator says so.

**Acceptance question per chunk (answer it in your report, yes/no + one line):**
- c02: *Do M.04–M.08 make "unnecessary is not optional" readable without words (OPTIONAL splits, the disc fills one card and not the other,
  you say NO and stay standing), is the Musk wording exact (ORIGINAL quote, US-Saudi Investment Forum 19 Nov 2025, HE BUILDS THE ROBOTS),
  and is S.02 a true leitbild visit (the four tiles become the four lines, the sheet grows into the sun)?*
- c03: *Are Belgium (< 1 in 100, Acerta, 31 Mar 2025), "a link, not proof" and the Danish study exact, does MR 1 land on the block pile →
  week bar rhyme, and does C3 open out of the 16:9 frame?*
- c04: *Is Mexico a falling bar chart (never a ladder), is the OpenAI proposal quoted exactly (with "intentionally early and exploratory"),
  and is 1.22 (line 1 fills, 40 → 32) the chunk's wow?*
- c05: *Do 32 % / 49 % (OECD 2023), Singapore (50 %, capped, 24 months, 40+) and ~72,700 openings (BLS projection) match the faktencheck,
  does line 2 fill on its word, is no figure falling in 2.17, and does MR 2 land on the disc rhyme?*
- c06: *Do the Hymer lines and the quote (translated, name and role exact) and the port (no fully automated terminals until 2030, +62 % by
  the union's count) match, and do both clips open and close on objects?*
- c07: *Is 4.11 the film's biggest moment (all four lines lit, YOUR CHOICE pale = a scenario), does only the receipt fall (never you), is the
  floor a principle without amounts, and is the last frame before MR 3 exactly on `SEAM.mr3`?*
- c08: *Does Sandel's plate come out of the MR 3 rhyme, is the 2050 workshop street not #74's village, and are all seven price items in the
  15.12 wording?*
- c09: *Is fact (solid) vs scenario (dashed) unmistakable on the path, does the box glow full on W.05 together with the clock, and are the
  four next steps calm, concrete pictures (no ballot box)?*
- c10: *Is E.03 (your hand writes YOUR CHOICE, colleagues beside you) the warm wow, does Monday morning return with c01's own table, receipt
  and street, and is the end picture 15 s clean with the thirds free?*

Report back: chunks built, contact sheet paths, calm / mafd_sec / smooth / freeze / seam numbers, the acceptance answers, kit wishes, rows
whose picture deviates and why.

## 6 · Notes per builder
- **B1 (c02–c04):** M.01 is the seam above (start inside the NO field). M.02 two plain symbols (a chip, a robot-arm silhouette: products, no
  logos), the ORIGINAL quote "work will be optional" writes itself, a span IN 10–20 YEARS. M.03 a maker's tag: HE BUILDS THE ROBOTS. M.04
  OPTIONAL splits into two cards → M.05 the left card opens on a hall where machine discs run the line alone (UNNECESSARY) → M.06 the right
  card OPTIONAL, the disc cannot fill it → M.07 the right card opens on a 2050 street at dusk: you say NO and stay standing (firm paving,
  nothing gives way) → M.08 the hook's receipt (`receipt({empty: 1})`) without a stamp → **M.09 the kernsatz in big serif, "SAY NO" gold,
  then .5 s of quiet (wow of c02)**. S.01 four flat tiles (not stairs) → **S.02 leitbild 2** (`sheetWorld`, the tiles become the four lines)
  → S.03–S.05 close on the sheet (`timesheet`: four grey lines NO ___, the box HOURS ___, a pale YOUR CHOICE ghost that fades) → S.06 lines
  1–3 land as pins on `worldMap97` (MEXICO · SINGAPORE · GERMANY + U.S. EAST COAST) → S.07 line 4 grey with ?, the sheet shrinks into the
  clock (seam). c03: 1.01 chapter card 1 (`lineOutFn(1)`), 1.02 the five day tiles, 1.03 Belgium (`countryShape('BEL')` + an office, the
  request card 4 DAYS?), 1.04 `unitGrid` 1 of 100, 1.05 five 8-h bars squeeze into four 10-h bars (`hourBar`), 1.06 the +1.5 H from the hook
  returns, 1.07 Denmark + study card, 1.08 blocks bounce off HOURS and PAY, 1.09 the pile + the question → MR 1 → 1.10 the week bar cut ON
  PURPOSE, 1.11 six countries on the map, 1.12/1.13 two `gauge`s, 1.14 `lowerThird` JULIET SCHOR + the 16:9 frame → C3. c04: 1.15
  `stepBars` 48 → 40 (Mexico outline), 1.16 CONSTITUTION · ARTICLE 123, 1.17–1.20 the OpenAI `plate` (marked line, two arrows, stamp SELLS
  A.I. is correct here: OpenAI sells A.I.; IN WRITING), 1.21 the deal at a long table with a `seal`, **1.22–1.24 the timesheet out of the
  clock, line 1 fills gold, 40 rolls to 32 (wow of c03/c04)**, 1.25 you at your bench, MON–THU tiles in a closed frame, 1.26–1.28 SUBSCRIBE 1
  (the night town, the mission line, a subscribe light without logo) → seam to B2.
- **B2 (c05–c07):** 2.01 chapter card 2 (apricot, the span). 2.02–2.04 you at 52 at a desk at night (the raincoat over the chair), the disc
  does your main task on the screen, three bills stay the same size. 2.05 the line to RETIREMENT. 2.06/2.07 `hbars` 32 % vs 49 % (OECD
  2023, source). 2.08/2.09 the twelve empty pay months (a strip, not a calendar with a clock). 2.10–2.12 Singapore as flat shapes (no
  landmark logos), the seal, the half pay slip, CAPPED · 24 MONTHS. 2.13 SWITCH TO WHAT? 2.14 the electrician + `rollNum` ~72,700. 2.15 the
  mechanism (a span between two piers: PAID WHILE YOU RETRAIN · BY LAW). **2.16 line 2 fills apricot (wow of c05)**. 2.17 a plain net under a
  ledge, you already in it (no falling figure). 2.18 → MR 2. c06: 3.01 chapter card 3 + BUILD A.I. / BUY A.I. blocks, 3.02 Acemoglu
  `lowerThird` + the tool pointing away → C1 → 3.03 NOT MALICE, 3.04 the scale INCENTIVES, 3.05 the tool between TOWARD / INSTEAD OF THE
  WORKER, 3.06 your hand (`sleeveHand`) sets it toward the worker. 3.07–3.10 HYMER (type only): the hall with camper vans, the agreement
  `plate`, two lines light, the quote card (translated). 3.11–3.13 the port at dusk (cranes as flat shapes, small dockworkers), the crane
  sign, the pay bar +62 %. 3.14 Crabtree-Ireland → C6 → 3.15 the agreement frame (the disc enters only through it). **3.16 line 3 fills ice
  blue (wow of c06)**. c07: 4.01–4.04 the sheet with three lines, short names, BETTER WORK, the empty box. 4.05/4.06 the receipt on a
  string from the wage slip; you step away, the receipt tips and falls (never you). 4.07 chapter card 4 (cream, the floor) + the floor
  slides under you. 4.08 the arrow A.I. GAINS → the floor (principle, HOW TO PAY FOR IT → NEXT FILM). 4.09 you on the floor say NO.
  4.10 line 4 fills cream. **4.11 leitbild 3 (`sheetWorld`, all four lines lit, YOUR CHOICE pale, the town's windows light up): the film's
  biggest moment**. 4.12 CHOICE gets its ? and the box lands on `SEAM.mr3` → MR 3.
- **B3 (c08–c10):** D.01 Sandel's plate out of `SEAM.mr3`, then the `lowerThird` + EARN A LIVING. D.02 the three words (CONTRIBUTE, BE
  RECOGNIZED gold). D.03 the 16:9 frame with 2020 → C5 → D.04 HE'S RIGHT. D.05/D.06 a bright 2050 workshop street at dusk (reuse
  `street2050`/the open workshops from another angle; not #74's village): CHOSEN · VALUED · A SAY → DIGNITY; the street rolls up into the
  price receipt. P.01–P.07 THE PRICE: one long receipt, one item per sentence (15.12 wording), item 7 opens into you speaking up in a
  meeting and at a training bench. c09: W.01–W.04 THE PATH: one time line, 2027–2030 solid (FACT), dashed after 2030 (SCENARIO · ONE
  POSSIBLE PATH), nodes 2035 / 2040 / 2050. W.05 the 2050 node opens into the box: YOUR CHOICE full (the clock's BOX goes full here too).
  W.06 a long street at dawn full of small people going to work. N.01–N.07 NEXT 12 MONTHS, four calm cards with a picture each: the
  notebook (your hand writes the saved hours), the agreement sheet + shield, the training bench before 55, the town-hall meeting with the
  plan card HOURS · RETRAINING · FLOOR (no ballot). c10: **E.01–E.03 leitbild 4: a pen above the empty box, the disc stops short (NOT A
  MACHINE), your hand writes YOUR CHOICE, colleagues beside you (wow)**. E.04/E.05 the kernsatz returns, the four lines light one by one.
  E.06–E.11 SUBSCRIBE 2, the making desk with the timesheet sketches, PINNED COMMENT (quiet, no logo, no button). E.12–E.15 Monday morning
  returns: the town at dawn, the lit window, c01's table (`tableTop`, `receipt` PAID), you walk to the workshop (`street2050`), the PAID
  stamp lifts and becomes WHERE DOES THE MONEY COME FROM?. E.16 NEXT FILM: YOUR MONEY IN 2050. END 15 s: the timesheet sun over the night
  town, you walking on the walkway, the thirds free.
