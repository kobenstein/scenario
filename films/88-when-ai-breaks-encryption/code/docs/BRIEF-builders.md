# Film 88 · BRIEF for the three builders (B1 · B2 · B3)

**First load the skills (binding):** `anthropic-skills:scenario-motion` (wins on conflicts), `anthropic-skills:world-class-motion-design`,
`anthropic-skills:fluid-motion-design`, `anthropic-skills:motion-director-gates`, and `dataviz` for number graphics. Then read, in this order:
`docs/MOTION.md` (concept, DNA, colour code, gates) · your rows in `docs/shots.md` (binding: one row = one sentence = one picture, column
"shows literally") · `scenes/c01.mjs` (the quality bar and the code pattern) · `lib/f88_kit.mjs` (the kit; read its header rules) ·
REGELN `/mnt/project-files/scenario/schreibraum/REGELN.md` §13 + §14 · the script `film-88-rsa/skript/text-v5.md` (its [BILD] notes and the
Faktenzettel `film-88-rsa/faktenzettel-v1.md` are the source for every number, name, date and quote on screen: **invent nothing**).
Deadline: the master must exist Fr 4.12. 07:00 UTC. A clean, clear, well-paced chunk beats an ambitious unfinished one.

## 1 · The split (real VO, `audio/timing.json`, 674.7 s)
| builder | chunks (files you create) | rows | film time | length |
|---|---|---|---|---|
| LEAD (done) | `scenes/c01.mjs` | H.01-H.21 | 0:00-1:23 | 83 s |
| **B1** | `c02.mjs` · `c03.mjs` · `c04.mjs` (+ `lib/f88_b1.mjs`) | 1.01-1.18 · 2.01-2.15 (C1) · 3.01-3.11 + C2 | 1:23-4:28 | ~185 s |
| **B2** | `c05.mjs` · `c06.mjs` · `c07.mjs` (+ `lib/f88_b2.mjs`) | 3.12-3.24 · 3.25-3.43 · 4.01-4.10 + M.01-M.03 | 4:28-7:22 | ~174 s |
| **B3** | `c08.mjs` · `c09.mjs` · `c10.mjs` (+ `lib/f88_b3.mjs`) | 5.01-5.15 · 6.01-6.21 (C4) · 6.22-6.35 + E.01-E.03 + END | 7:22-11:14 | ~232 s (the last ~45 s are ONE slow end picture) |
Exact starts: `python3 tools/shots88.py` prints them; `data/rows.json` has every row time.
You own ONLY your files. Never edit `lib/f88_kit.mjs`, `film.mjs`, `engine.mjs`, `scenes/c01.mjs`, `scenes/clips.mjs`, `audio/`, `tools/shots88.py`.
The one shared file you may APPEND to: `scenes/hud.mjs` → `TAGS` (your tag lines, in film order, under your comment). Missing kit part → build it
in your own `lib/f88_bN.mjs` on top of the kit and say so in your report. Row wording wrong for a picture? Keep the row, say so in the report.

## 2 · Code pattern (see c01)
```js
import * as K from '../lib/f88_kit.mjs';
export default async function c02(Tm, R) {
  const S1 = { id: '1.01',                       // the row this shot starts on (film.mjs anchors it on the VO)
    pre: .35,                                     // optional: start this many seconds BEFORE the row's first word
    out: { k: 'iris', lead: .5, dur: 1.05, c: (t, s) => [x, y, r0] },   // the carrier into the NEXT shot (portal | pull | iris | slide | fn | cut)
    draw(ctx, t, s) { /* pure function of t. s.a/s.b shot window · s.r('1.03') row start · s.w('secrets') phrase start (searched from the
                         shot start; nth arg for the 2nd hit) · s.we(…) phrase end · s.T.clip('C1') → {start,end} · s.R all rows */ } };
  return [S1, …];
}
```
- **Anchor on row ids and phrases, never on seconds.** Every onset sits on its word: `K.span(t, s.w('word') - .1, s.w('word') + .35)`.
- A shot spans several rows when the picture is one object that changes (c01 S2: the phone through H.02-H.09). A new shot when the place /
  graphic changes; then give the boundary a carrier out of the old picture (§13.5a) and note it in your file header like c01 does.
- Never `ctx.setTransform` / `resetTransform`; no `Math.random` / `Date.now`; no canvas, pattern or image created per frame.
- Subtitle band: nothing important below y 860. Tag line top left (y 44-88) belongs to the HUD: keep x < 960, y < 100 free.
- Type: `K.big` (serif, mixed case, rises on the word; gold = `warm .9` for the ONE key word), `K.caps` (labels), `K.T` (plain), `K.wordsIn`,
  `K.quoteCard` (original wording, word by word), `K.nameCard` (every person named), `K.source` (source line bottom left, y 838).
- Colour code (MOTION §3) is binding: old = brass, new = steel + dots, machine = cyan disc, crimson = broken/fake/secret/rumor only.

## 3 · Kit API (`lib/f88_kit.mjs`; gallery: `node tools/kit88.mjs` → `/tmp/claude-0/f88/kit/`, sheet `python3 tools/sheet.py /tmp/claude-0/f88/kit kit.jpg 4`)
`ground(ctx,t,{glow:[x,y,r,a]})` · `padlock(ctx,x,y,w,t,{kind,open,swap,lit,glow,crack,mark:'RSA'|'EC'|'dots',pull,a})` → `{hole,top}` ·
`lockIcon` · `lockAlone(ctx,t,x,y,w,o)` · `hall(ctx,t,{cam:{x,z},open(i,r,c),swap(i,r,c),flash,bigOpen,bigSwap,bigLit,newBehind,plain,youA})` →
`{big,you,rows,floorY}` · `phone(ctx,t,{x,y,h,rot},screen(c,400,820))` + `uiBar`, `uiCheck` · `doc(ctx,t,{x,y,w,h,u,head,title,date,lines,marks,size})`
· `postCard` · `stamp(ctx,s,x,y,u,{col,size,rot,off})` · `nameCard` · `quoteCard` · `source` · `mark` · `machine(ctx,x,y,r,t,{think})` ·
`ladder(ctx,t,{x,y0,y1,lo,hi,marks,marker,wall})` → `Y(bits)` · `lattice(ctx,t,{x,y,w,h,u,path,pathU})` → `node(i,j)` ·
`globe(ctx,t,{x,y,r,swapped,icons})` · `dial(ctx,x,y,r,turns,{label,col,hand})` · `folder(ctx,t,x,y,{open,sealed,label,w})` · `lightCone` ·
figures `du(ctx,x,y,h,{pose,view,…})` (you) and `person(…)` (anyone else, indigo silhouette; the locksmith = a person with a tool bag) ·
easing `rise expoOut expoIn quartIO sineIO smooth back bump span lerp clamp drift` · carriers `portal pull iris slide` (used via `out`).
Clips: `import { clipPlate, CLIP_RECT } from './clips.mjs'` → `clipPlate(ctx, t, s.T, 'C1', fromRect, m)`; the row id of the slot is the clip id
(`{ id: 'C1', draw … }` or keep it inside the shot before it and open the plate with `m = K.span(t, s.r('C1') - .6, s.r('C1'))`). The slot shows
footage, a placeholder, or (mode 'card' in `data/clips.json`) a quote card: you do nothing different. After the clip the plate folds back
(`m` back to 0 over .6 s) into the object it came from. Nothing else moves during a clip.

## 4 · Seams (exact draw calls; both sides draw the SAME frame at the boundary, so order of merging does not matter)
| seam | at | last frame of the earlier chunk = first frame of the later chunk | owner of the transition |
|---|---|---|---|
| c01 → c02 | 1.01 − .35 s | `import { endLock, END_LOCK } from './c01.mjs'` → `endLock(ctx, t)` = `K.lockAlone(ctx, t, 960, 514, 460)`: ONE old lock on the night ground. c01 ends on exactly this (the hall has dissolved). c02's first shot: `id: '1.01', pre: .35`, starts with `endLock`, then the two chains grow out of the lock. c01's `out` is `cut` (pixel match). | B1 |
| c04 → c05 (B1 → B2) | 3.12 (after C2) | The C2 plate has folded back; what is left: `K.ground(ctx, t, { glow: [960, 470, 900, .5] })` and nothing else (the rumor cards have left with the plate). c04's last shot ends its `out` with `k: 'cut'` on that empty ground; c05 `id: '3.12', pre: .3` starts on the same call and lets the lamp cone come on: `K.lightCone(ctx, 960, 640, 360, a)`. | B2 |
| c07 → c08 (B2 → B3) | 5.01 | M.01-M.03 is the hall: `K.hall(ctx, t, { cam: { z: 0, x: K.drift(t, .03, 2) }, swap: (i, r) => (r < 2 ? 1 : null) })` with you (default) and the subscribe mark. c07 lets the mark sink before 5.01 − .4 and holds exactly this call; c08 `id: '5.01', pre: .35` starts with the same call and travels `cam.z` 0 → 2.2 along the rows to where the changed locks end (rows ≥ 2 are still brass: HALF DONE). `out` of c07: `cut` (pixel match). | B3 |
| mid-roll cuts | after 1.18 · 3.24 · 5.15 | HARD CUT inside B1 / B2 / B3 (c02→c03, c05→c06, c08→c09): the shot of the question gets `out: { k: 'cut' }`; the next shot starts on a shape that rhymes in place and size. The audio has a 1.7 s beat there. | each builder |
| the end | END | c10 holds the end picture (globe left of centre, right half free for end cards) until `s.T.duration`; nothing new starts after E.03. | B3 |
Shared callbacks for the anchors: the dial of the hook `import { hookDialAng } from './c01.mjs'` (6.30: `K.dial(…, hookDialAng(t, s))`), the hook's
phone pages are in c01 S2 (copy the screen code into your lib if 1.05/1.06/4.10/5.09 quote them small; do not import private parts of c01).

## 5 · Per chunk, before you report (MOTION §9)
```bash
cd /home/user/scenario/films/88-when-ai-breaks-encryption/code
node render.mjs --snap 84,86,88 --dir /tmp/claude-0/f88/bN/snap && python3 tools/sheet.py /tmp/claude-0/f88/bN/snap /tmp/claude-0/f88/bN/sheet.jpg 4   # LOOK at it
WORK=/tmp/claude-0/f88/bN/sh SHARD=640 JOBS=2 tools/shards.sh /tmp/claude-0/f88/bN/c02.mp4 83.4 148   # ~0.33 s/frame per process; 4 cores are SHARED by 3 builders → JOBS=2 at most, run long renders in the background
python3 tools/calm.py /tmp/claude-0/f88/bN/c02.mp4 --sub 170 ; python3 tools/smooth.py /tmp/claude-0/f88/bN/c02.mp4 83.4
ffmpeg -v info -i /tmp/claude-0/f88/bN/c02.mp4 -vf freezedetect=n=-60dB:d=0.3 -f null - 2>&1 | grep freeze
node tools/seam.mjs --at <t of every shot boundary> --dir /tmp/claude-0/f88/bN/seam
```
While other chunks are missing the film simply keeps drawing the last built shot, so render only your own time range. Renders never into the
repo, nothing > 1 MB in git, nothing into /mnt/project-files except a line in `film-88-rsa/bau-status.md` per finished chunk.
Commit only your files to `claude/project-thread-ut76q5` (pull --rebase is not available: on a rejected push `git fetch && git merge`, never force).
Report back: chunks built, the contact sheets' paths, calm/smooth/freeze numbers, kit wishes, rows whose picture deviates from shots.md and why.

## 6 · Notes per builder
- **B1:** 1.12-1.14 (multiply / go backwards) is the film's key explanation: two digit ribbons (use long seeded digit strings, labelled PRIME × PRIME), the product, EASY; then the beam and PRACTICALLY IMPOSSIBLE. 1.16 the city on ONE plinth is your scene (wow). c03 is `K.ladder` throughout; the marker jumps with `back` + a small flash, the calendar leaf flips beside it; 2.12 the camera rides up the scale (the wow): scale the whole ladder, do not cut. 2.07 the data hall = flat cards lighting row by row, no rack realism. 3.06: 2^64 → 2^38 as a falling counter with the exponents in superscript. 3.08 Musk: `postCard` with the exact quote, RUNS A RIVAL AI COMPANY, 29 NOV 2026.
- **B2:** c05 is the heart: lattice (`K.lattice`), the new lock growing out of it, the thin cyan line; the quantum computer = a hanging chandelier of rings (build it in your lib, B3/c07 may reuse it via your export `quantum(ctx, x, y, s, t, o)`); "galactic": the path runs across a spiral of dots. c06: the two folders are the frame for everything (`K.folder`, `K.lightCone`), Whitehouse and Prince as `quoteCard` (no video exists), the list of four empty fields is the calmest picture of the film. 3.43/4.01 `K.globe` is THE wow of the film: start close (the full stop of the quote becomes one light), pull back until the globe fills the height, every light a lock (`icons: true`), type EVERY LOCK?. 4.07 ten lanes, seven through the new lock (dataviz: one hue, direct label ~70 %, source line). M.01-M.03: the hall (see seam c07 → c08), a quiet SUBSCRIBE mark, no QR.
- **B3:** c08: the two jobs of station 1 return (ask B1's export or draw envelope + bank sign yourself): SECRET now on a NEW lock, PROOF still on the OLD one. Harvest now, decrypt later re-uses the hook's copies idea (cards with small locks, the locks fall). Two clocks = `K.dial` twice on a calendar band, QUANTUM slow (gold), A.I. faster (cyan). Locksmith = `K.person` with a tool bag at a lock, lock-picker = `K.machine` with a thin pick; at 6.01 the picker crosses over (the hard cut sits just before). c09: many small `K.machine` discs on a row of NEW locks; seal (gold), crack (`crack`), the shelf A/B/C; the 21's three lines on `K.doc`. c10: kitchen table (one lamp `K.lightCone`, table edge, phone, you sitting: `du` pose 'sit'), the three tips on the phone UI; 6.27 the anchor `K.hall` with `newBehind` rising at 6.29 and `hookDialAng`; 6.31-6.33 the row test; the end `K.globe({ swapped })` creeping from .5 upward, ladder + calendar band small below, WHO FINISHES FIRST?, then subscribe mark, WAITLIST · PINNED COMMENT, 15 s calm.
