# Film 87 · BRIEF for the three builders (B1 · B2 · B3)

**First load the skills (binding):** `anthropic-skills:scenario-motion` (wins on conflicts), `anthropic-skills:world-class-motion-design`,
`anthropic-skills:fluid-motion-design`, `anthropic-skills:motion-director-gates`, and `dataviz` for number graphics. Then read, in this order:
`docs/MOTION.md` (concept, DNA, colour code, the K grammar, gates) · your rows in `docs/shots.md` (binding: one row = one sentence = one
picture, column "shows literally") · `scenes/c01.mjs` (the quality bar and the code pattern) · `lib/f87_kit.mjs` (the kit; read its header
rules) · REGELN `/home/user/scenario/regeln/REGELN.md` §13 + §14 · `../skript/vo-v4.txt` (the spoken text) · `../skript/ampelseite.md` +
`../skript/faktenzettel.md` (the source for every number, name, date and quote on screen: **invent nothing**; a row marked OPEN stays as
it is until the lead changes it). Release Do 10.12.2026 17:00 Wien: a clean, clear, well-paced chunk beats an ambitious unfinished one.

## 1 · The split (real VO, `audio/timing.json`, 680.3 s incl. the 15 s end screen)
| builder | chunks (files you replace) | rows | film time | length |
|---|---|---|---|---|
| LEAD (done) | `scenes/c01.mjs` | H.01-H.23 | 0:00-1:14.7 | 75 s |
| **B1** | `c02.mjs` · `c03.mjs` · `c04.mjs` (+ `lib/f87_b1.mjs`) | A.01-A.11 + C1 · A.12-A.23 · A.24-A.40 (MR1) B.01-B.04 + C3, C2 | 1:14.7-4:30.5 | 196 s |
| **B2** | `c05.mjs` · `c06.mjs` · `c07.mjs` (+ `lib/f87_b2.mjs`) | B.05-B.19 · S.01-S.03 C.01-C.12 (MR2) D.01-D.05 · D.06-D.18 E.01-E.09 | 4:30.5-7:54.7 | 204 s |
| **B3** | `c08.mjs` · `c09.mjs` · `c10.mjs` (+ `lib/f87_b3.mjs`) | E.10-E.24 + C5 (MR3 at the end) · F.01-F.16 · G.01-G.10 T.01-T.09 END | 7:54.7-11:20.3 | 206 s |
Exact row times: `data/rows.json` (field `t`) and the shots table in `docs/shots.md`; `python3 tools/shots87.py` regenerates both after a
timing change (LEAD only). Clip slots (fixed by the audio): C1 2:00 9 s · C3 3:08 10 s · C2 4:20 10 s · C5 8:26 8 s.
Until you replace them, `scenes/c02.mjs` … `c10.mjs` are **stubs** (`lib/f87_stub.mjs`: one shot per row showing its "shows literally"
text), so the whole film always renders. Replace the stub file of your chunk completely; do not import `f87_stub.mjs` in a built chunk.
You own ONLY your files. Never edit `lib/f87_kit.mjs`, `lib/f87_base.mjs`, `lib/f87_seams.mjs`, `film.mjs`, `engine.mjs`, `render.mjs`,
`scenes/c01.mjs`, `scenes/clips.mjs`, `data/`, `audio/`, `tools/`. The one shared file you may APPEND to: `scenes/hud.mjs` → `TAGS` (your
tag lines, in film order, under your builder comment). Missing kit part → build it in your own `lib/f87_bN.mjs` on top of the kit and say so
in your report. Row wording wrong for a picture? Keep the row, say so in the report.

## 2 · Code pattern (see c01)
```js
import * as K from '../lib/f87_kit.mjs';
export default async function c03(Tm, R) {
  const S1 = { id: 'A.12',                       // the row this shot starts on (film.mjs anchors it on the VO)
    pre: .35,                                     // optional: start this many seconds BEFORE the row's first word
    out: { k: 'portal', lead: .45, dur: 1.1, win: [x, y, w, h] },   // the carrier into the NEXT shot (portal | pull | iris | slide | fn | cut)
    draw(ctx, t, s) { /* pure function of t. s.a/s.b shot window · s.r('A.14') row start · s.w('machines') phrase start (searched from the
                         shot start; nth arg for the 2nd hit; prefix match on the last word: 'pay' also finds 'payday') · s.we(…) phrase end
                         · s.T.clip('C3') → {start,end} · s.R all rows */ } };
  return [S1, …];
}
```
- **Anchor on row ids and phrases, never on seconds.** Every onset sits on its word: `K.span(t, s.w('word') - .1, s.w('word') + .35)`.
- A shot spans several rows when the picture is one object that changes (c01 S1: the K through H.01-H.11). A new shot when the place / graphic
  changes; then give the boundary a carrier out of the old picture (§13.5a) and note it in your file header like c01 does.
- Never `ctx.setTransform` / `resetTransform`; no `Math.random` / `Date.now` (use `K.prng(seed)`); no canvas, pattern or image created per frame.
- Subtitle band: nothing important below y 860. HUD tag top left (y 44-88): keep x < 960, y < 100 free.
- Type: `K.big` (serif, rises on the word; gold = `warm .9` for the ONE key word), `K.caps` (labels), `K.T` (plain), `K.wordsIn`,
  `K.quoteCard` (original wording, word by word), `K.nameCard` (every person named), `K.source(ctx, 'SOURCE · DATE · STAND …', u)` (y 838).
- Every number on screen: source + date / "Stand" as in shots.md. On-screen numbers follow `../skript/ampelseite.md`.
- Colour code (MOTION §3) is binding: upper arm / owners = GOLD, lower arm / paychecks = BLUE (warms with `armCol(warm)` as it bends up),
  machine = CYAN, paper = cream, loss = ONE rose accent, you = yellow raincoat.

## 3 · Kit API (`lib/f87_kit.mjs`; gallery: `node tools/kit87.mjs` → `/tmp/claude-0/f87/kit/`, sheet `python3 tools/sheet.py /tmp/claude-0/f87/kit /tmp/claude-0/f87/kit.jpg 2`)
**The K of light** (MOTION §4.1): `KG` (proportions) · views `KV.ground` (thumbnail: lies on the plain, you at the knick) and `KV.upright`
(letter / diagram); blend `kViewMix(a, b, u)`; `kProj(view)` → `(u, v) => [x, y, pxPerUnit, z]` ·
`kGeom({ split, up, low, climb, slide, bend, bendAt = .5, bendMax, stem })` · `kLetter(ctx, t, { view, geom, a, stemU, upU, lowU, warm, upA,
lowA, stemA, glow, fork, dust })` → `{ P, F (fork px), px, pw (px per world unit: you at the knick = du(ctx, F[0] + pw*.12, F[1], pw*.17)),
up(f), low(f), stem(f) (points along an arm, f 0..1), view }` · `plain(ctx, t, view, o)` (the night plain under the lying K).
**Paper and places:** `paper(ctx, t, { x, y, w, rot, u, head, title, sub, rows: [[label, value, hi, a]], total, perf, ink })` → row rects ·
`payStub(…)` (head PAY STUB) · `powerBill(…)` · `envelope(ctx, x, y, w, { open, rot, a, window })` · `contract(ctx, t, { x, y, w, h, u, title,
head, clauses, marks, seal, sealBreak, sign, name, hide })` · `dataCenter(ctx, t, x, y, w, { lit, build, fans, halo, seed })` ·
`powerLine(ctx, t, [[x, y, h], …], { flow, dir })` · `street(ctx, t, { y, x0, n, seed, lit(i, t), you, lamps, sky })` → `{ houses: [{ x, w, top,
door, mail }], y }` · `building(ctx, t, x, y, w, h, { kind: 'office'|'factory'|'bank'|'workshop', lit(k, t), sign, door, warm, seed })` →
`{ win }` · `door(ctx, t, x, y, h, { open, sign, cool })`.
**Numbers:** `lineChart(ctx, t, { x, y, w, h, dom, rng, axis, grid, unit, xTicks, series: [{ pts, col, w, u, dots, label, labelU, dash }] })` →
`{ X, Y }` · `bars(ctx, t, { x, y, w, h, gap, max, rows: [{ label, v, text, col, u }] })` · `dotGrid(ctx, t, { x, y, cols, rows, gap, r, n, u,
litU, on, off, kind })` · `counter(ctx, t, { x, y, size, from, to, u, dec, prefix, suffix, align, warm })` · `tally(ctx, t, { x, y, n, u, h, col })`.
**Maps:** `GEO` (usa, nevada, ohio, korea, germany) · `RENO` · `geoProj(name, x, y, w)` · `mapShape(ctx, t, name, x, y, w, { proj, ref, fill, edge,
u, glow })` → proj · `pin(ctx, t, x, y, u, label, o)`.
**Small parts:** `thread(ctx, x0, y0, x1, y1, u, { col, w, tension, t })` · `subscribe(ctx, t, x, y, u, { pulse, sub })` (the quiet mark for
S.01 / T.01, no QR) · `icon87(ctx, kind, x, y, s, t, o)` kinds stock company machine chip server hardhat house tax cap clock box person.
**From the base:** `ground` · `doc` · `postCard` · `stamp` · `nameCard` · `quoteCard` · `source` · `mark` · `machine(ctx, x, y, r, t, { think })` ·
`lightCone` · figures `du(ctx, x, y, h, { pose, look, … })` (you) and `person(…)` (anyone else) · easing `rise expoOut expoIn quartIO sineIO
smooth back bump span lerp clamp drift prng` · carriers `portal pull iris slide` (used via `out`).
**Clips:** `import { clipPlate, CLIP_RECT } from './clips.mjs'` → `clipPlate(ctx, t, s.T, 'C1', fromRect, m)`; the clip id is a row
(`{ id: 'C1', draw … }`), or keep the slot inside the shot before it and open the plate with `m = K.span(t, s.r('C1') - .6, s.r('C1'))`.
`fromRect` = the rect of the object that becomes the plate (a name card, the K's glow, a document). The slot shows the real footage once
`$F87CLIPS/<id>/f#####.jpg` exist, until then a PLACEHOLDER plate with the name; the lower third (NAME · ROLE · YEAR · ORIGINAL FOOTAGE
(SOURCE)) is automatic: you do nothing different. After the clip the plate folds back (`m` → 0 over .6 s) into the object it came from.
Nothing else moves during a clip. C5's speaker is OPEN (ampelseite no. 51): never type the name yourself, the plate takes it from `data/clips.json`.

## 4 · Seams (exact draw calls; both sides draw the SAME frame at the boundary, so the boundary is a `cut` nobody can see)
All seam pictures live in `lib/f87_seams.mjs` (LEAD); import them from there.
| seam | at | last frame of the earlier chunk = first frame of the later chunk | owner of the transition |
|---|---|---|---|
| c01 → c02 | A.01 − .35 s | `endK(ctx, t)`: night ground + the upright K (bend .75, warm .55) + the ghost of a second bend + you under the lower arm. c01's `out` is `cut`. c02's first shot: `id: 'A.01', pre: .35`, starts with `endK`, then two threads of light pull the arms apart (A.01). Use `K4` for the geometry / view if you animate from it. | B1 |
| c02 → c03 | after C1 (A.12) | inside B1: free, but with a carrier (§13.5a); the C1 plate folds back into the object it came from. | B1 |
| c04 → c05 (B1 → B2) | B.05 − .3 s | `seamB05(ctx, t)`: ground + the upright K, no bend, warm 0, no you (`KB05`). B.04's spending K opens into the C2 plate; after C2 the plate folds back into the K, c04's last shot ends on exactly `seamB05` with `out: { k: 'cut' }`; c05 `id: 'B.05', pre: .3` starts on it and grows the BofA lines out of the arm ends (the chart grammar of c01 S4: stem = axis, arm ends = March values). | B2 |
| c07 → c08 (B2 → B3) | E.10 − .35 s | `seamE10(ctx, t, 1)`: the dark office building at night, ONE window lit (`YOUR_WIN`). E.09's degree leaves the frame, c07 ends on exactly this call (`out: cut`); c08 `id: 'E.10', pre: .35` starts on it and lets the light go out on "disappears" (`seamE10(ctx, t, 1 - u)`). | B3 |
| mid-roll cuts | after A.40 · C.12 · E.24 | HARD CUT (c04 inside B1: A.40 → B.01 · c06 inside B2: C.12 → D.01 · the seam c08 → c09 of B3: E.24 → F.01): the shot of the question gets `out: { k: 'cut' }`; the next picture starts on a shape that rhymes in place and size (? → calendar leaf MARCH · ? → map of SOUTH KOREA · ? → your power bill). The audio has a ~1.9 s beat there. | each builder |
| the end | END (last 15 s) | c10 holds ONE calm end picture (the K at dawn on the left, right half free for the end cards) until `s.T.duration`; nothing new starts in the END row. | B3 |
Anchors (the K of light on the ground + you, `KV.ground`, exactly like c01 S1): A.36 (B1) · B.19 (B2) · G.01, G.08, T.09 (B3). Take the
view and geometry from c01 S1 (`KV.ground`, you at the knick via `pw`); do not import private parts of c01, only its exports.

## 5 · Per chunk, before you report (MOTION §9)
```bash
cd /home/user/scenario/films/87-the-ai-boom-is-skipping-your-paycheck/code     # npm install once if node_modules is missing
node render.mjs --snap 76,78,80 --dir /tmp/claude-0/f87/bN/snap && python3 tools/sheet.py /tmp/claude-0/f87/bN/snap /tmp/claude-0/f87/bN/sheet.jpg 4   # LOOK at it
WORK=/tmp/claude-0/f87/bN/sh SHARD=600 JOBS=1 tools/shards.sh /tmp/claude-0/f87/bN/c02.mp4 74.7 129.6   # ~.15-.25 s/frame per process; 4 cores SHARED by 3 builders → JOBS=1 (2 only when alone)
python3 tools/calm.py /tmp/claude-0/f87/bN/c02.mp4 --sub 170 ; python3 tools/smooth.py /tmp/claude-0/f87/bN/c02.mp4 74.7
ffmpeg -v info -i /tmp/claude-0/f87/bN/c02.mp4 -vf freezedetect=n=-60dB:d=0.3 -f null - 2>&1 | grep freeze
node tools/seam.mjs --at <t of every shot boundary> --dir /tmp/claude-0/f87/bN/seam
```
Shot boundaries of your chunk: `node --input-type=module -e "const {build}=await import('./film.mjs');for(const s of (await build()).list)console.log(s.chunk,s.id,s.a.toFixed(2))"`.
Renders and stills ONLY under `/tmp/claude-0/f87/` (never into the repo); nothing > 1 MB in git; `node_modules` is not committed.
Commit only your files on the current branch (`git fetch && git merge` on a rejected push, never force).
Report back: chunks built, the contact sheets' paths, calm / smooth / freeze numbers, kit wishes, rows whose picture deviates from shots.md and why.

## 6 · Notes per builder
- **B1 (c02-c04, the mechanism):** c02 opens on `endK`: two threads (`thread`) pull the arms apart (A.01). A.03 `dotGrid` 100 → 54 lit. A.05 the
  pay stub flies into the machine (cyan disc in a flat cabinet), more boxes per tick: SAME HOURS · MORE OUTPUT (wow). A.06 / A.07 output vs
  hours as two bars only (A.06 is OPEN: the BLS revision of 8 Dec may change the number; take the value from ampelseite no. 8 at build time).
  A.10 the gold stream flows past your stub without touching it (wow). C1 opens out of the Schuh name card. c03: chips → rack → data centre
  at the horizon (+42 %), the sealed contract with the owners, USA → Nevada → RENO (`mapShape`, `pin`), 4,242 construction jobs vs 73
  permanent (A.19 the crowd leaves, 73 stay: wow), the bill in your mailbox on your street (A.20, `street` + `powerBill`), PJM 46 %, the
  rules. c04: the first job (kids, Daly + C3, 4 in 10 `dotGrid`, the second door `door`), A.33 THE PULL = four threads pull the lower arm
  down, each lands with its words (the summary picture of the film, wow), A.35 the K lies down into your street, A.36 anchor A K-SHAPED
  SOCIETY, NOT YET, A.40 ? at the bend → HARD CUT → B.01 calendar leaf MARCH; B.03 BofA ×5 bars; B.04 the spending K opens into C2; end on `seamB05`.
- **B2 (c05-c07, the turn and South Korea):** c05 starts on `seamB05`: the BofA lines cross in JULY (B.05), October spending, PNC "reversed"
  (quote plate, exact wording), taxes, scarcer workers, switchers (people step from the lower arm through doors), NOT A.I. PROFITS; B.19 THE K
  FOLLOWS THE PAYCHECK = the stub at the arm's end lifts and the arm follows (anchor on the ground, wow). c06: S.01 subscribe mark (quiet,
  the K on the ground, light runs from the upper into the lower arm); is the K gone? hourly wages, −6,000 jobs (LOSS accent), wealth 32.5 %,
  C.09 the bend glows like a hinge: WHERE THE K GIVES (wow); C.12 gold pours towards one stub, ? → HARD CUT → D.01 map SOUTH KOREA;
  SK Hynix 10 %, D.05 a ten-year band seals: 10 YEARS (no lock!). c07: D.06 a payroll list, YOUR line gold; D.10 the calculation
  (10 % × ₩83.33 TRN ÷ 34,549 ≈ ₩241 M ≈ MORE THAN $150,000 BEFORE TAXES, wow: build it line by line); Samsung 73.7 %; the `contract` with
  clauses, the limit, opposite direction; the way in: GERMANY map, Year Up, for your kids; E.09 the degree (cost as a line on the diploma,
  no hanging price tag) with the dark office behind; end on `seamE10`.
- **B3 (c08-c10, what you can do):** c08 starts on `seamE10` (the light goes out on "disappears"): the next offer pays less, months go by,
  wage insurance: E.14 OLD PAY vs NEW PAY, half the gap fills gold up to the CAP, 2-YEAR band (wow), E.15 the earnings line climbs back
  sooner; C5 (speaker OPEN, the plate handles the name); contract · first job · insurance in other hands; E.24 you at the K, ? → HARD CUT →
  F.01 your power bill. c09: Ohio map + reservation meter (≥ 85 %), F.03 forecast bar 30 GW → 13 GW (−57 %, wow), 27 states as a `tally`
  (no state map), F.06 your street + notice board PUBLIC COMMENT, the offer in hand, F.13-F.16 read your pay stub (`payStub` rows marked in
  gold), RAISE crossed out on a budget card. c10: G.01 anchor WHY?, the two answers, G.08 the anchor K wide: A K-SHAPED SOCIETY, G.10 you
  lift the stub, the lower arm rises and warms to gold (wow); T.01 both arms gold + quiet subscribe mark; T.04-T.06 course + WAITLIST ·
  PINNED COMMENT (beats, fixed wording); T.09 the number's line becomes the lower arm, the whole K; END the K at dawn, left, 15 s calm,
  right half free.
