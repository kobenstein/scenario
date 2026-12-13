# Film 96 · BRIEF for the three builders (B1 · B2 · B3)

**First load the skills (binding):** `anthropic-skills:scenario-motion` (wins on conflicts), `anthropic-skills:world-class-motion-design`,
`anthropic-skills:fluid-motion-design`, `anthropic-skills:motion-director-gates`, and `dataviz` for number graphics. Then read, in this order:
`docs/MOTION.md` (concept, DNA, colour code, the statement grammar, gates) · your rows in `docs/shots.md` (binding: one row = one sentence =
one picture, column "shows literally") · `scenes/c01.mjs` (the quality bar and the code pattern) · `lib/f96_kit.mjs` (the statement + the
leitbild; read its header) and `lib/f87_kit.mjs` (the base kit) · REGELN `/home/user/scenario/regeln/REGELN.md` §13 + §14 ·
`../skript/vo-v3.txt` (the spoken text, authoritative) · `/mnt/project-files/scenario/film-96-money-2050/faktencheck.md` (§1 = REQUIRED
on-screen wording) + `ampelseite.md` + `faktenzettel.md` (the source for every number, name, date and quote on screen: **invent nothing**).
Leitbild: thumbnail A `/mnt/project-files/scenario/thumbnails/film-96/f96-a-payday-1280.jpg` — look at it.
Code root: `/home/user/scenario/films/96-your-money-in-2050/code/` (node_modules installed). Release Mon 14.12.2026 17:00 Vienna, the film
renders TONIGHT: a clean, clear, well-paced chunk beats an ambitious unfinished one.

## 1 · The split (real VO, `audio/timing.json`, 660.47 s incl. the 15 s end screen)
| builder | chunk file | rows | film time (chunk start incl. pre → next chunk) | length |
|---|---|---|---|---|
| LEAD (done) | `scenes/c01.mjs` | H.01-H.19 (hook) | 0:00.0-0:56.4 | 56 s |
| **B1** | `c02.mjs` | A.01-A.08 (line 1 WAGE) | 56.42-94.07 | 38 s |
| **B1** | `c03.mjs` | B.01-B.14 + clip C4b (line 2 YOUR ACCOUNT) · **MR1 after B.14** | 94.07-164.28 | 70 s |
| **B1** | `c04.mjs` | C.01-C.23 (line 3 YOUR SHARE) | 164.28-259.18 | 95 s |
| **B2** | `c05.mjs` | D.01-D.14 + clip C4a (the objection, four tests) · **MR2 after D.14** | 259.18-322.87 | 64 s |
| **B2** | `c06.mjs` | E.01-E.18 (line 4 − RENT) | 322.87-398.79 | 76 s |
| **B2** | `c07.mjs` | S.01-S.03 (subscribe 1) + F.01-F.08 + clip C2b (THE TOTAL) | 398.79-460.76 | 62 s |
| **B3** | `c08.mjs` | F.09-F.17 (the cost, 2030 → 2050) · **MR3 after F.17** | 460.76-507.05 | 46 s |
| **B3** | `c09.mjs` | G.01-G.18 + clip C2c (if we never decide; YES; three asks) | 507.05-570.94 | 64 s |
| **B3** | `c10.mjs` | T.01-T.21 + END (three chances, subscribe 2 + course sentence, payday 2050, end screen) | 570.94-660.47 | 90 s |
Per builder: B1 203 s · B2 202 s · B3 200 s. Exact row times: `data/rows.json` (field `t`) and `docs/shots.md`; `python3 tools/shots96.py`
regenerates both (LEAD only). Clip slots (fixed by the audio): **C4b** Tyler Cowen 139.24-153.24 · **C4a** David Sacks 278.84-289.84 ·
**C2b** Jens Stoltenberg 441.35-454.35 · **C2c** Stoltenberg 552.26-557.76. Channel calls: S.01-S.03 (399.14-409.85) and T.13-T.18
(618.34-634.12, includes the fixed course sentence "I will share my knowledge soon. The waitlist is in the pinned comment.").
Until you replace them, `scenes/c02.mjs` … `c10.mjs` are **stubs** (`lib/f87_stub.mjs`: one card per row with its "shows literally"
text, seams already wired), so the whole film always renders. Replace the stub file of your chunk completely; do not import
`f87_stub.mjs` in a built chunk.
You own ONLY your files. Never edit `lib/f96_kit.mjs`, `lib/f87_kit.mjs`, `lib/f87_base.mjs`, `lib/f87_seams.mjs`, `film.mjs`, `engine.mjs`,
`render.mjs`, `scenes/c01.mjs`, `scenes/clips.mjs`, `data/`, `audio/`, `tools/`. The one shared file you may APPEND to: `scenes/hud.mjs` →
`TAGS` (your tag lines under your builder comment; during a clip slot the tag steps aside by itself, so set the tag again on the row after the clip). Missing kit part → build it in your own
`lib/f96_bN.mjs` (N = 1/2/3) on top of the kit and say so in the report. Row wording wrong for a picture? Keep the row, say so in the report.

## 2 · Code pattern (see c01)
```js
import * as K from '../lib/f96_kit.mjs';                 // = the #87 kit + statement, stmtGeom, linesAt, payPlain, stmtBack, stmtHome …
import { seamD01, LINES_D01 } from '../lib/f87_seams.mjs';
export default async function c05(Tm, R) {
  const S1 = { id: 'D.01',                       // the row this shot starts on (film.mjs anchors it on the VO)
    pre: .35,                                     // optional: start this many seconds BEFORE the row's first word
    out: { k: 'portal', lead: .45, dur: 1.1, win: [x, y, w, h] },   // the carrier into the NEXT shot (portal | pull | iris | slide | fn | cut)
    draw(ctx, t, s) { /* pure function of t. s.a/s.b shot window · s.r('D.04') row start · s.w('board') phrase start (searched from the
                         shot start −1.5 s; nth arg for the 2nd hit; prefix match on the last word: 'pay' also finds 'payday') · s.we(…)
                         phrase end · s.T.clip('C4a') → {start,end} · s.T.duration · s.R all rows */ } };
  return [S1, …];
}
```
- **Anchor on row ids and phrases, never on seconds.** Every onset sits on its word: `K.span(t, s.w('word') - .1, s.w('word') + .35)`.
- A shot spans several rows when the picture is one object that changes (c01 S1: the statement through H.01-H.10). A new shot when the
  place / graphic changes; give the boundary a carrier out of the old picture (§13.5a: the carrier comes from the previous picture and
  transforms; never an invented recurring object) and note it in your file header like c01 does.
- The statement is the spine: a chapter's explainer graphics come OUT of a statement row (pull/portal with `win = stmtGeom(K.STMT).rows.X`)
  and go back INTO it (c01 S3 → S4 is the model: the child-account card pulls into the YOUR ACCOUNT row).
- Never `ctx.setTransform` / `resetTransform`; no `Math.random` / `Date.now` (use `K.prng(seed)`); no canvas, pattern or image created per frame.
- Subtitle band: nothing important below y 860. HUD tag top left (y 44-88): keep x < 960, y < 100 free.
- Type: `K.big` (serif, rises on the word; gold = `warm .9` for the ONE key word), `K.caps` (labels), `K.T` (plain), `K.wordsIn`,
  `K.quoteCard` (original wording, word by word), `K.nameCard` (every person named), `K.source(ctx, 'SOURCE · DATE', u)` (y 838).
- Every number on screen: source + date as in shots.md and faktencheck §1. The 2050 statement shows **bars only, never amounts**.
- Colour code (MOTION §3): wage blue → gold (`warm`), account pale gold, share gold, − RENT = the ONE rose accent, total bright gold,
  ENOUGH TO LIVE WELL gold line, machine = cyan disc (`K.machine`), paper cream, you = yellow raincoat (`K.du`), others indigo (`K.person`).
  No robots, brains, faces, logos, AI images, coin piles.

## 3 · Kit API
Gallery of the base kit: `node tools/kit87.mjs` → `/tmp/claude-0/f96/kit/`, sheet `python3 tools/sheet.py /tmp/claude-0/f96/kit /tmp/claude-0/f96/kit.jpg 2`.
**The statement (`lib/f96_kit.mjs`):** `LINES` (wage account share rent total) · `LABEL` · `LINECOL[k](warm)` → {lit, base, deep} · `ENOUGH_AT` (.84) ·
`statement(ctx, t, { x, y, w = 760, rot, u, a, head, sub, glow, curl, sx (−1..1: flip on its vertical axis), lines: { k: { show, lab, bar, warm,
hi, ghost, ghostLab, ghostA, blank, edge, a } }, enough, enoughLab, labels, ink })` → `{ x, y, w, h, rows: { k: { x, y, w, h, bx, by, bw, bh } },
enoughX, track }` · `stmtGeom({ x, y, w })` (same rects without drawing) · `linesAt(stage, { warm, bar: { k: f } })` stage `blank|wage|account|
share|rent|total` → a fresh `lines` object (mutate the line of your sentence) · `STMT` {x 1180, y 460, w 760} (home: right half; your graphics
live left, x 110-760) · `stmtBack(ctx, t, o)` (the plain sunk low, no slip: the backdrop) · `stmtHome(ctx, t, { lines, enough, glow, x, y, w … })`
(halo + statement at STMT).
**The leitbild:** `payPlain(ctx, t, { cam: { z, x, y, cx, cy }, slip: { x, y, w }, stmt: { …statement opts }, lines, glow, curl, enough, hold,
sink, slipOff, you, machines, seed })` → `{ slip, toScreen }`. `SLIP` {x 820, y 410, w 620} = the thumbnail position (behind the ridges);
`hold: 1` lifts the slip over the hills so its lines can be read (anchors C.07, F.01, G.04, T.19); `SINK` = how far the landscape sinks when
the slip rises (c01 S1 shows the rise: `sink: SINK * up`).
**Paper and places (`lib/f87_kit.mjs`):** `paper(ctx, t, { x, y, w, rot, u, head, title, sub, rows: [[label, value, hi, a]], total, perf, ink })`
→ row rects · `payStub(…)` · `envelope(ctx, x, y, w, { open, rot, a, window })` · `contract(ctx, t, { x, y, w, h, u, title, head, clauses,
marks, seal, sealBreak, sign, name, hide })` · `dataCenter(ctx, t, x, y, w, { lit, build, fans, halo, seed })` · `powerLine(…)` ·
`street(ctx, t, { y, x0, n, seed, lit(i, t), you, lamps, sky })` → `{ houses, y }` · `building(ctx, t, x, y, w, h, { kind: 'office'|'factory'|
'bank'|'workshop', lit(k, t), sign, door, warm, seed })` → `{ win }` · `door(ctx, t, x, y, h, { open, sign, cool })`.
**Numbers:** `lineChart(ctx, t, { x, y, w, h, dom, rng, axis, grid, unit, xTicks, series: [{ pts, col, w, u, dots, label, labelU, dash }] })` →
`{ X, Y }` · `bars(ctx, t, { x, y, w, h, gap, max, rows: [{ label, v, text, col, u }] })` · `dotGrid(ctx, t, { x, y, cols, rows, gap, r, n, u,
litU, on, off, kind })` (T.03: 10 × 10) · `counter(ctx, t, { x, y, size, from, to, u, dec, prefix, suffix, align, warm })` (B.06, C.17, E.14) ·
`tally(ctx, t, { x, y, n, u, h, col })`. One axis only; label directly; recessive grid.
**Maps:** `GEO` (usa, nevada, ohio, korea, germany — Brazil / Kenya / Norway / Switzerland / Denmark / France are NOT in GEO: draw a simple
silhouette or a pin-on-coast picture in your `lib/f96_bN.mjs`, or use a place picture instead) · `geoProj` · `mapShape(ctx, t, name, x, y, w, o)`
· `pin(ctx, t, x, y, u, label, o)`.
**Small parts:** `thread(ctx, x0, y0, x1, y1, u, { col, w, tension, t })` · `subscribe(ctx, t, x, y, u, { pulse, sub })` (the quiet mark for
S.01 / T.13, no QR) · `icon87(ctx, kind, x, y, s, t, o)` kinds stock company machine chip server hardhat house tax cap clock box person.
**From the base:** `ground` · `doc` · `postCard` · `stamp` · `nameCard` · `quoteCard` · `source` · `mark` · `machine(ctx, x, y, r, t, { think })` ·
`lightCone` · `halo` · `stars` · figures `du(ctx, x, y, h, { pose, look, view })` (you) and `person(…)` · easing `rise expoOut expoIn quartIO
sineIO smooth back bump span lerp clamp drift prng` · carriers `portal pull iris slide` (used via `out`).
**Clips:** `import { clipPlate, CLIP_RECT } from './clips.mjs'` → `clipPlate(ctx, t, s.T, 'C4b', fromRect, m)`; the clip id is a row
(`{ id: 'C4b', draw … }`), or keep the slot inside the shot before it and open the plate with `m = K.span(t, s.r('C4b') - .6, s.r('C4b'))`.
`fromRect` = the rect of the object that becomes the plate (name card, growth line, fund disc). The slot shows real footage once
`$F96CLIPS/<id>/f#####.jpg` exist (default `/tmp/claude-0/f96/clipframes/`), until then a PLACEHOLDER plate with the name; the lower third
(NAME · ROLE · ORIGINAL FOOTAGE (SOURCE · DATE)) comes from `data/clips.json` automatically (C4a role line and C4b "Jan 2025" / "Economist,
George Mason University" are already set as faktencheck §1 requires). Never type the speaker's role yourself. After the clip the plate
folds back (`m` → 0 over .6 s) into the object it came from. Nothing else moves during a clip.

## 4 · Seams (exact draw calls; both sides draw the SAME frame at the boundary, so the boundary is a `cut` nobody can see)
All seam pictures live in `lib/f87_seams.mjs` (LEAD); import them from there. The stubs already use them.
| seam | at | last frame of the earlier chunk = first frame of the later chunk | owner of the transition |
|---|---|---|---|
| c01 → c02 | A.01 − .35 s (56.42) | `seamA01(ctx, t)` = `stmtBack` + `stmtHome({ lines: LINES_A01, enough: 1 })`: the frontal statement, only WAGE written (blue, warm .2, bar .34), gold ENOUGH line. c01 ends on it (`out: cut`, verified with seam.mjs). c02's first shot: `id: 'A.01', pre: .35`, starts on exactly this call, then the WAGE bar warms toward gold (THE GOOD VERSION). | B1 |
| inside B1 / B2 / B3 | | free, always with a carrier (§13.5a). | each builder |
| c04 → c05 (B1 → B2) | D.01 − .35 s (259.18) | `seamD01(ctx, t)`: statement with WAGE, ACCOUNT, SHARE written (`LINES_D01`: share bar .42, hi .6, edge .6), total bar 0, ENOUGH line. c04's last shot ends on exactly this call with `out: { k: 'cut' }`; c05 `id: 'D.01', pre: .35` starts on it (then the shadow of a government building falls across it). | B1 ends · B2 starts |
| c07 → c08 (B2 → B3) | F.09 − .35 s (460.76) | `seamF09(ctx, t)`: all five lines written (`LINES_F09`: share bar .1, share hi .5, total ≈ .52, i.e. short of ENOUGH at .84). c07 (after the C2b plate folded back) ends on it (`out: cut`); c08 `id: 'F.09', pre: .35` starts on it (two weights hang from the share line: ? COST). | B2 ends · B3 starts |
| mid-roll hard cuts | after B.14 · D.14 · F.17 | HARD CUT, `out: { k: 'cut' }` on the question's shot; the next picture starts on a shape that RHYMES in place and size with the ? of the question: **MR1** (B1, c03 → c04): the gold ? at the end of the gap → C.01 the light of the offshore oil platform on the Maricá horizon, same spot · **MR2** (B2, c05 → c06): the ? at the end of the full share bar → E.01 the MINUS sign of − RENT on the statement, same spot (the one rose accent) · **MR3** (B3, c08 → c09): the ? beside the statement → G.01 the darker statement whose SHARE line stays a blank dashed track, same spot. The audio has a ~1.8 s silence right after the question: hold the ? alive (breathing), cut on the first word of the next row. | each builder |
| the end | END (645.47-660.47) | c10 holds ONE calm end picture until `s.T.duration`: the statement over the night plain on the LEFT half (`payPlain` with `cam.x` shifting the slip left, all lines written, total over ENOUGH, you on the hill, toward dawn), RIGHT half (x > 960) free for the end cards. Nothing new starts in the END row; slow drift only. | B3 |
Anchors (leitbild = `payPlain` + you, the slip's lines readable with `hold`): **C.07** (B1) · **F.01**, S.01 (B2) · **F.16, G.04, T.13, T.19,
END** (B3). Take position and look from c01 S1 (H.01); do not import private parts of c01.

## 5 · Per chunk, before you report (MOTION §9)
```bash
cd /home/user/scenario/films/96-your-money-in-2050/code
node render.mjs --snap 57,60,63 --dir /tmp/claude-0/f96/bN/snap && python3 tools/sheet.py /tmp/claude-0/f96/bN/snap /tmp/claude-0/f96/bN/sheet.jpg 4   # LOOK at it (≥ 1 snap per row + every boundary)
WORK=/tmp/claude-0/f96/bN/sh SHARD=600 JOBS=1 tools/shards.sh /tmp/claude-0/f96/bN/c02.mp4 56.42 94.07   # 4 cores SHARED by 3 builders → JOBS=1, always
python3 tools/calm.py /tmp/claude-0/f96/bN/c02.mp4 --sub 170 ; python3 tools/smooth.py /tmp/claude-0/f96/bN/c02.mp4 56.42
ffmpeg -v info -i /tmp/claude-0/f96/bN/c02.mp4 -vf freezedetect=n=-60dB:d=0.3 -f null - 2>&1 | grep freeze
node tools/seam.mjs --at <t of every shot boundary> --dir /tmp/claude-0/f96/bN/seam
```
Shot boundaries of your chunk: `node --input-type=module -e "const {build}=await import('./film.mjs');for(const s of (await build()).list)console.log(s.chunk,s.id,s.a.toFixed(2))"`.
Snap half scale is fast (~0.1 s/frame); a full chunk render is ~.15-.25 s/frame per process. Snap first, render the mp4 once at the end.
Renders and stills ONLY under `/tmp/claude-0/f96/bN/` (never into the repo); nothing > 1 MB in git; `node_modules` is not committed.
Commit only your files on the current branch (`git fetch && git merge` on conflict, never force; do not push unless told).
Report back: chunks built, contact sheet paths, calm / smooth / freeze / seam results, kit wishes, rows whose picture deviates from shots.md and why.

## 6 · Notes per builder
**B1 (c02-c04, 56.4-259.2 s · WAGE, YOUR ACCOUNT, YOUR SHARE).** c02 starts on `seamA01`. A.01 THE GOOD VERSION: the WAGE bar warms blue →
gold. The stub of today (c01 S2) is your reference for the 2/3 TAXES ON WORK block (RAND PE-A4392-3, 31 AUG 2026). **Wow A.04**: worker
silhouettes under the 2/3 block, cyan discs replace them one by one, the block cracks, stamp HIGHLY VULNERABLE · RAND SIMULATION, 25 AUG 2026.
On-screen exactly: "No broad A.I. effect on jobs so far (CRS, Nov 2026)". c03: "~70 million accounts (White House, 1 Dec 2026; ~72 million per
CNBC, 11 Dec)". **Wow B.06**: the growth curve $1,000 at birth → ~$23,840 at 65 with counter and the assumption line (5 % A YEAR AFTER INFLATION ·
NO FURTHER DEPOSITS · IN TODAY'S MONEY). C4b plate opens from the growth line. **Wow B.13**: two lines spread over 40 years, ≈ +22 % (1.005^40).
B.14 ends on the gold ? → MR1 → C.01 Maricá at dusk, the platform light where the ? was (tag MARICÁ, BRAZIL · TODAY). Maricá: say/show NO
residents count (faktencheck §1 #7: "tens of thousands", no number on screen); "a city". C.07 = anchor, YOUR SHARE lights gold. Public money:
"Virginia ~$1.9 bn" (faktencheck), **wow C.13** gift ribbon → share cards GIFT → OWNERSHIP; **wow C.17** counter ≈ $240,000 ON AVERAGE PER WORKER
· SALE CLOSED JULY 2026 · FORTUNE (CoolIT); token tax: "35 % token tax: ~$150 bn 2027, up to ~$600 bn by 2030 (Bridgewater estimate)".
c04's last shot ends exactly on `seamD01` (`out: cut`).
**B2 (c05-c07, 259.2-460.8 s · the objection, − RENT, THE TOTAL).** c05 starts on `seamD01`. Sacks: the name card / quote card in his
original wording, then the C4a plate opens from it (role line comes from clips.json; in your own type he is "a tech adviser to President
Trump", never "former A.I. adviser"). Four tests light one by one; **wow D.11** test 4 AN INDEPENDENT BOARD, NOT MINISTERS, all four glow gold.
D.14 ends on the ? at the end of the full share bar → MR2 → E.01 the − sign writes − RENT (the ONE rose accent of the film; keep rose
nowhere else). Kenya: "shops and workshops sold more" (not farms); **wow E.07** the price line barely moves +0.1 % while SHOPS · WORKSHOPS bars
grow (Egger et al., Econometrica, Nov 2022). Wages AND land moved (faktencheck §1 #1). **Wow E.14** counter "CHF 61.80 per person 2026, CHF 57
in 2027 (CO₂ + VOC levies; EGK/BAFU)". c07: S.01-S.03 subscribe 1 on the anchor (`subscribe()`, no QR). F.01 anchor: TOTAL writes itself.
Norway: "a simple rule: over time, spend no more than the expected return" (not "strict"). C2b plate opens from the fund disc, folds back;
c07 ends exactly on `seamF09` (`out: cut`).
**B3 (c08-c10, 460.8-660.5 s · cost, 2030 → 2050, never decide, three chances, the end).** c08 starts on `seamF09`. Timeline 2030 → 2050 out of
the statement; **wow F.16** anchor: 2050, the statement in your hand, glowing, the town below (du holding the slip, light on the raincoat).
F.17 ends on the ? → MR3 → G.01 the darker statement, SHARE line a blank dashed track. G.04 anchor ?; **wow G.05** the total bar crosses the
gold line: YES. "Ask later … might have to be taken" (not "would"). C2c plate folds back into three cards (the three asks). c10: T.01 three
cards NEXT 12 MONTHS; **wow T.03** dot grid 10 × 10, 9 of 10 dim: $250 PER CHILD · 25 MILLION CHILDREN · OVER 90 % UNCLAIMED · CNBC, 1 DEC 2026
("Michael and Susan Dell"). T.13-T.18 subscribe 2 + course sentence on the anchor (quiet, no QR, the waitlist is in the pinned comment: no
URL on screen). **T.19-T.21 is the film's peak: wow T.20** the total clears ENOUGH TO LIVE WELL (the biggest light of the film, palette toward
dawn); T.21 each label briefly shows the question it began as and settles back. END: the calm end picture (§4), left half, right half free.
