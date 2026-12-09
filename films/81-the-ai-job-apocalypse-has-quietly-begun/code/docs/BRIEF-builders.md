# Film 81 · BRIEF for the three builders (B1 · B2 · B3)

**First load the skills (binding):** `anthropic-skills:scenario-motion` (wins on conflicts), `anthropic-skills:world-class-motion-design`,
`anthropic-skills:fluid-motion-design`, `anthropic-skills:motion-director-gates`, and `dataviz` for every number graphic. Then read, in this order:
1. `docs/MOTION.md` (leitbild, DNA, colour code, door system, carrier map, gates, do-not-repeat list),
2. your rows in `docs/shots.md` (binding: one row = one sentence = one picture; column "zeigt wörtlich" is what is on screen),
3. `scenes/c01.mjs` (the quality bar and the code pattern),
4. `lib/f81_kit.mjs` + `lib/base_kit.mjs` (the kit; read the header comment of every function you use),
5. REGELN `/mnt/project-files/scenario/schreibraum/REGELN.md` §13 + §14,
6. in `/mnt/project-files/scenario/film-81-job-apocalypse/`: `vo-v3.txt` (the script), `geruest-v1.md`, `faktenzettel.md`,
   `faktencheck-2026-12-08.md`, `clips-81.md`. They are the source of every number, name, date and quote on screen: **invent nothing**.
   Documents and posts are rebuilt with the exact wording (no screenshots, no logos).

Release Thu 17.12.2026 17:00 Vienna. A clean, clear, well-paced chunk beats an ambitious unfinished one.

## 1 · The split (real VO `audio/timing.json`, 618.2 s; `python3 tools/shots81.py` prints the starts, `data/rows.json` has every row time)
| builder | files you create | chunk · rows | film time | length |
|---|---|---|---|---|
| LEAD (done) | `scenes/c01.mjs` | c01 · H.01–H.20 | 0:00.0–1:04.6 | 64 s |
| **B1** | `c02.mjs` · `c03.mjs` · `c04.mjs` (+ `lib/f81_b1.mjs`) | c02 · 1.01–1.13 + C1 · c03 · 1.14–2.10 (**MR 1** inside, after 1.21) · c04 · 2.11–2.29 + C2 (ends on **MR 2**) | 1:04.6–4:04.0 | 181 s |
| **B2** | `c05.mjs` · `c06.mjs` · `c07.mjs` (+ `lib/f81_b2.mjs`) | c05 · 3.01–3.14 · c06 · 3.15–3.36 (ends on **MR 3**) · c07 · 4.01–4.21 | 4:04.0–7:14.9 | 189 s |
| **B3** | `c08.mjs` · `c09.mjs` · `c10.mjs` (+ `lib/f81_b3.mjs`) | c08 · 5.01–5.18 + C5 · c09 · 5.19–E.07 · c10 · E.08–E.16 + END | 7:14.9–10:18.2 | 184 s (the last 15 s are ONE calm end picture) |

Chunk starts (row times): c02 1:04.6 · c03 1:53.5 · c04 2:46.8 · c05 4:05.5 · c06 4:52.4 · c07 6:03.9 · c08 7:14.9 · c09 8:40.0 · c10 9:37.4
(they move if the audio agent re-times: always take `python3 tools/shots81.py`). Mid-rolls (hard picture cut right after the question):
**MR 1 138.43 s · MR 2 244.00 s · MR 3 362.42 s** = `Tm.MR(1..3)` (from `audio/timing.json`, never hard-code). Clip slots: C1 100.90–112.83,
C2 199.63–211.56, C5 485.80–496.97 (`s.T.clip('C1')`). End screen 603.22–618.22.

Borders: B1 | B2 = **MR 2** (hard cut with a rhyme). B2 | B3 = **5.01**, NOT a mid-roll (chosen for balance: a mid-roll border would give
B2 119 s and B3 261 s). That seam is a carrier, not a cut: B2's last picture (4.21, the glass door opens a hand's width, gold light spills on
the street) hands its light to B3's A NEW DOOR chapter card (§4).

You own ONLY your files. Never edit `lib/f81_kit.mjs`, `lib/base_kit.mjs`, `lib/kit.mjs`, `film.mjs`, `engine.mjs`, `render.mjs`, `scenes/c01.mjs`,
`scenes/clips.mjs`, `audio/` (the audio agent's), `tools/shots81.py`, `data/`. The one shared file you may APPEND to: `scenes/hud.mjs` → `TAGS` and
`COUNTER` (your lines, in film order, under your comment). Missing kit part → build it in your own `lib/f81_bN.mjs` on top of the kit and say so
in your report. Row wording wrong for a picture? Keep the row, build the closest honest picture, say so in the report.

## 2 · Code pattern (see c01)
```js
import * as K from '../lib/f81_kit.mjs';
const { span, lerp, clamp, sineIO, expoOut, quartIO, caps, big, P, GOLD, STEEL, AMBER, CYAN, NIGHT, INK } = K;
export default async function c03(Tm, R) {
  const S1 = { id: '1.14',                        // the row this shot starts on (film.mjs anchors it on the VO)
    pre: .3,                                       // optional: start this many seconds BEFORE the row's first word
    out: { k: 'iris', lead: .5, dur: 1.1, c: (t, s) => [x, y, r0] },   // carrier into the NEXT shot (portal | pull | iris | slide | fn | cut)
    draw(ctx, t, s) { /* pure function of t. s.a/s.b shot window · s.r('1.15') row start · s.w('beginner') phrase start (searched from
                         the shot start; 2nd arg nth) · s.we(…) phrase end · s.T.clip('C1') → {start,end} · s.T.MR(1) mid-roll time */ } };
  // a mid-roll hard cut: the shot AFTER the question starts exactly on the mid-roll time
  const S9 = { id: '2.01', pre: R['2.01'] - Tm.MR(1), draw(ctx, t, s) { … } };   // and the shot before it has out: { k: 'cut' }
  return [S1, …, S9];
}
```
- **Anchor on row ids and phrases, never on seconds.** Every onset sits on its word: `span(t, s.w('word') - .1, s.w('word') + .35)`.
  Careful: the last word of a phrase matches as a prefix ("no" also matches "nothing"): use two or three words (`s.w('even a no')`).
- **The last shot of your chunk** has `s.b` = the next shot's start only once the next chunk exists; while it is missing `s.b` is the film end.
  Use the next row's time (`s.r('3.01')`) for end-of-shot timing, never `s.b` (c01 S8 does this).
- **One picture per sentence; a zoom is not a new picture.** A shot may span several rows when ONE object changes (c01: the band H.02–H.04);
  a new shot when the place or graphic changes, and then the boundary has a carrier out of the old picture (§13.5a, column "Träger → nächstes").
  **Never invent a recurring object**: the carrier always comes from the picture before and turns into the next.
- Camera: `K.view(ctx, cam, depth, fn)` (parallax planes; cam `{x, y, z, fx, fy}`). **Never `ctx.setTransform` / `resetTransform`**; no
  `Math.random` / `Date.now`; no canvas, pattern or image created per frame. Everything drifts a little, always (no frozen frames).
- Subtitle band: nothing important below y 860. HUD tag top left: keep x < 960, y < 100 free. Door counter top right: keep x > 1380, y < 150 free.
- Type: `K.big` (serif, mixed case, gold weight `.9` only for the ONE key word), `K.caps` (labels), `K.T` (plain), `K.source`/`src` (source
  line bottom left), `K.plate` (rebuilt documents), base `quoteCard`, `nameCard` (every person named on screen).
- Colour code (MOTION.md §4): **only you wear yellow** · door 1 gold · door 2 pale steel · door 3 amber · A NEW DOOR white-gold · machines/AI
  cyan · everything else night blue. **No red, no logos, no flags, no faces.**
- **Bild-Check §13.14 on every still:** figures upright, no overlapping paths or labels, palette strict.

## 3 · Kit API (`lib/f81_kit.mjs`; gallery `node tools/kit81.mjs /tmp/claude-0/f81/kit` + `python3 tools/sheet.py /tmp/claude-0/f81/kit /tmp/claude-0/f81/kit.jpg 3`)
- **Doors:** `DOORS[i]` `{n,name,col,core,deep,sign}` (0 THE WAY IN · 1 THE JOB OPENING · 2 THE WAY BACK · 3 A NEW DOOR) ·
  `doorSign(ctx,i,x,y,s,u)` · `doorLeaf(ctx,x,y,w,h,t,{col,lit,open,heavy,spill,inside,handle})` → `{rect,glass}` (y = ground, bottom left x) ·
  `street(ctx,t,{cam,lit[],open[],heavy[],shut[],names[],nums,you:{x,h,walk,dir,look,pose,a}})` → `{doors (screen rects of the glass), gy}`, `STREET`
  `{gy 800, xs [420,960,1500], w 250, h 420}` · `doorIcon(ctx,x,y,h,i,st,t)` · `chapterCard(ctx,t,i,u,{x,y,out,name})` (DOOR n OF 3 / A NEW DOOR).
- **The leitbild:** `glassDoor(ctx,t,{cam,open,sign,signTurn,machine,inside,you:{x,y,h,pose,look,walk,dir,a,folder,armR,lean},guest,stars})` →
  `{door,sign,handle,you}`, `GD` `{x 1250, w 500, top 70, gy 842, wall 1040}`. Anchors 3.28–3.31 (B2), 4.18–4.21 (B2), E.09–END (B3): always this call.
- **People and places:** `you(ctx,x,y,h,o)` (yellow coat; o: pose 'stand'|'walk', walk phase, dir, look, lean, armR, back) · `others` ·
  base `person(ctx,x,y,h,{pose,walk,dir,look,long,armR,light})` · `seatedMachine(ctx,x,y,h,t,{a,desk,typing})` ·
  `desk(ctx,x,y,w,t,{who:'person'|'you',whoH,dir,lamp,screen,screenFn,empty,look})` → `{lamp,screen,top}` ·
  `office(ctx,t,{cam,floors,per,lit,door,queue,empty(f,k),who(f,k)})` → `{door,floorY,desks}`, `OFFICE` · `appCard(ctx,x,y,s,t,{rot,a,label,ghost})` ·
  `tvPlate(ctx,x,y,w,h,t,fn,{bar,dim})` · `factoryGate`.
- **Numbers (dataviz):** `bigNum` · `unitGrid(ctx,t,{x,y,n,cols,s,gap,k,col,u,dim})` (grids of 100) · `hbars(ctx,t,{x,y,max,L,rows:[{label,v,text,u,mute}],gap,th,col,dir})`
  (one hue, from a zero line, direct labels) · `monthTiles(ctx,t,{x,y,n:37,tw,th,gap,fill,minus,from,years})` (3.32 returns it) ·
  `band(ctx,x0,x1,y,t,{u,col,w,wave,waveH})` (the calm line) · `countGate(ctx,t,{x,y,pass,door,label})` (3.33, E.02; tally strokes, no number) ·
  `plate(ctx,x,y,w,h,t,u,{head,title,lines,titleSize})` (rebuilt papers, memos, survey sheets).
- **Camera and carriers:** `view` · `viewPt` · `viewRect` (screen rect of a world rect, for portal windows) · `revealFn(rect,{radius,pushA,edge})` ·
  `panFn({dir,carrier})` · base `portal pull iris slide` (via `out`). Easing `expoOut sineIO quartIO bump span lerp clamp drift rise`.
- **Clips:** `import { clipPlate, CLIP_RECT } from './clips.mjs'` → `clipPlate(ctx, t, s.T, 'C1', fromRect, m)`; open the plate from the object
  named in the row before (`m = span(t, s.r('C1') - .6, s.r('C1'))`), fold it back after the slot into the object of the next row. Nothing else
  moves during a clip; the counter hides itself. C1 Bharat Chandar (Economist, Stanford Digital Economy Lab; EO, April 2026), C2 Bill McDermott
  (Chairman and CEO, ServiceNow; No Priors, April 2026), C5 Matt Garman (CEO, Amazon Web Services; Platformer, June 2026); data in `data/clips.json`.
  The real C1/C2/C5.mp4 arrive later (frames into `$F81CLIPS`, default `/tmp/claude-0/f81/clips/`); until then the slot shows a placeholder.

## 4 · Seams
| seam | at | what both sides do | owner |
|---|---|---|---|
| c01 → c02 | 1.01 | c01's last shot pushes (portal, 1.3 s) into door 1's glass of the street (`S8.d1`, at rest ≈ `C01_DOOR1` from `./c01.mjs`). c02's first shot `{ id: '1.01' }` (no pre) is the DOOR 1 OF 3 chapter card on a gold field: its first frames must read as "inside the lit gold glass" (gold glow centred, `K.chapterCard(ctx,t,0,u)`). Counter hidden (COUNTER row 1.01 show 0). | B1 |
| **MR 1** c03 | after 1.21, `Tm.MR(1)` | 1.21's shot ends `out: { k: 'cut' }` on the 4.0 % numeral and its flat calm line (`K.band`) at y = Y; 2.01 `{ pre: R['2.01'] - Tm.MR(1) }` opens on the DOOR 2 card whose top edge sits on the same y (rhyme: the line becomes the card edge). | B1 |
| **MR 2** c04 → c05 | after 2.29, `Tm.MR(2)` | c04 ends `out: { k: 'cut' }` on your desk lamp, close, flickering once; **the lamp head centred at (960, 470)**. c05 `{ id: '3.01', pre: R['3.01'] - Tm.MR(2) }` opens on the DOOR 3 card with its amber light at (960, 470). | B2 (B1 must put the lamp there) |
| **MR 3** c06 → c07 | after 3.36, `Tm.MR(3)` | c06 ends `out: { k: 'cut' }` on the street, all dark (`K.street` with `shut: [1,1,1]`), WHAT IF THEY STAY SHUT?; c07 `{ id: '4.01', pre: R['4.01'] - Tm.MR(3) }` opens on the subscribe light opening at the place of the middle door (`STREET.xs[1]`, same cam). | B2 |
| c07 → c08 (B2 → B3) | 5.01 | c07's last shot (4.21: `K.glassDoor` with `open ≈ .12`, gold spill on the street) has `out: { k: 'fn', fn: K.revealFn(rect) }` where rect = the door's spill / glass rect (`r.door`); c08's first shot is the A NEW DOOR chapter card (`K.chapterCard(ctx,t,3,u)`, white-gold), whose field is the same gold light. | B2 writes the `out`, B3 the card |
| inside a builder | – | your own carriers (column "Träger → nächstes"). | each builder |
| the end | END 603.22 | c10 holds the end picture (the open glass door, light on the street, you beside it holding it; left and right thirds free for the end cards) until `s.T.duration`; nothing new starts after E.16. | B3 |

## 5 · Checks per chunk, before you report (MOTION.md gates)
```bash
cd /home/user/scenario/films/81-the-ai-job-apocalypse-has-quietly-begun/code
node render.mjs --snap <t1>,<t2>,… --dir /tmp/claude-0/f81/bN/snap && python3 tools/sheet.py /tmp/claude-0/f81/bN/snap /tmp/claude-0/f81/bN/sheet.jpg 6   # every 0.33-0.5 s + every boundary; LOOK at it
WORK=/tmp/claude-0/f81/bN/sh SHARD=500 JOBS=2 tools/shards.sh /tmp/claude-0/f81/bN/c02.mp4 <start> <end>   # 4 cores are SHARED: JOBS=2 at most, long renders in the background
python3 tools/calm.py /tmp/claude-0/f81/bN/c02.mp4 --sub 170 ; python3 tools/smooth.py /tmp/claude-0/f81/bN/c02.mp4 <start>
ffmpeg -v info -i /tmp/claude-0/f81/bN/c02.mp4 -vf freezedetect=n=-60dB:d=0.3 -f null - 2>&1 | grep freeze
node tools/seam.mjs --at <t of every shot boundary> --dir /tmp/claude-0/f81/bN/seam
```
Lessons from c01 (fixed in the kit; watch for the same class of bug in your own code):
- a full-frame `K.ground` inside a carrier covers the other shot: `panFn` now clips each side to its frame; do the same in your own `fn` carriers;
- `pull` / `portal` into a tall window (a door) used to jump: fixed in `base_kit` (contain); check the first and last frame of every carrier;
- text that appears and leaves within < 1 s (c01 had the 1.0 % for 0.4 s): hold every number at least ~1.5 s.

Renders never into the repo, nothing > 1 MB in git, nothing into /mnt/project-files. Commit only your files (`git add <paths>`, never `-A`: the
audio agent commits `audio/` in the same tree) to `claude/project-thread-dw0t34`; `git pull --no-edit` before every commit; on a rejected push
`git fetch && git merge`, never force.

**Acceptance question per chunk (answer it in your report, yes/no + one line):**
- c02 (why beginners first): *Does the viewer see in pictures that AI does exactly the beginner's tasks (code, support, drafts, the textbook), and is the Stanford paper shown as "early, not proof"?*
- c03 (the pyramid, the bars, door 1 shuts): *Is −4.2 % vs −3.4 % read correctly (one hue, zero line, source), and does the TODAY → TOMORROW line say "fewer experts later"? Does MR 1 land on the calm line?*
- c04 (the job opening): *Does the silence read (no layoff, a posting that never gets posted), are 8,000 cut vs 6,000 never filled exact, and does door 2 close without a sound?*
- c05 (the way back): *Can the viewer follow you from losing the job to the empty phone lines, and are the Goldman numbers (+10 pp, +3/+5 weeks) and 28.0 % vs 24.4 % honest?*
- c06 (the machine at the slot → the kernsatz): *Is the Workday claim clearly a CLAIM (no ruling), are "other reasons" given fair weight, and is the kernsatz (3.33/3.34) the film's wow moment?*
- c07 (subscribe, 2030, the sign is lifted): *Is the 2030 part a scenario, not a forecast (Axios paraphrase, no quotation marks), and does the leitbild turn read without words?*
- c08 (A NEW DOOR, IBM, Amazon): *Do IBM's × 3 and Amazon's cuts and hiring stand side by side fairly (counterweights shown), and does C5 sit against the 50 % grid?*
- c09 (the experiment → you hold the door): *Is 0.55 → 0.14 σ understood (and that much of the gap came back), and does "more say than you think" become a picture of you holding the door?*
- c10 (the close): *Does the kernsatz return calmly, and is the open glass door with 15 s of clean end picture the last image?*

Report back: chunks built, contact sheet paths, calm/smooth/freeze numbers, the acceptance answers, kit wishes, rows whose picture deviates and why.

## 6 · Notes per builder
- **B1 (c02–c04):** 1.01 chapter card (seam above). 1.02/1.14 the staffing pyramid of small upright silhouettes (not a ladder, not stairs).
  1.04–1.06 one screen that turns from code to support chat to a draft (one object changing = one shot). 1.08 the machine disc takes the shelf
  (wow of c02). 1.09 the paper title plate (`K.plate`, exact title "Canaries in the Coal Mine?", authors, AUG 2026). 1.10–1.11 a company box with
  IN/OUT arrows; 1.12 the tag NOT CAUSAL PROOF. C1 opens from the paper plate. 1.16/1.17 `K.hbars` (−4.2 %, −3.4 %, FALLING SINCE JAN 2025;
  source ADP Research / Stanford). 1.19 TODAY → TOMORROW as a flat timeline (no clock face). 1.20 `K.street` door 1 slams (counter 'closing').
  1.21 the 4.0 % with the calm line → MR 1. c03 continues: 2.01 DOOR 2 card, 2.03–2.05 `K.unitGrid` 100 figures, 9 gold (Dallas Fed, JAN 2026),
  2.07 a news strip without logo, 2.08 the posting card that never fills, 2.09 LAYOFFS 0, 2.10 `K.hbars` 3.4 % vs 3.76 % (BLS JOLTS).
  c04: 2.11 the Meta memo plate (exact names and date), 8,000 vs 6,000 empty desks (2.12, wow of c04), 2.16/2.17 the exact memo lines,
  2.18 McDermott name card, 2.19 the podcast plate (type only) → C2, 2.22 the NY Fed sheet, 2.23 `K.hbars` 4 % vs 15 %, 2.24 the 100 firms,
  2.26 cards flow into the cyan block, 2.27 door 2 closes silently, 2.28/2.29 you at your desk, the lamp flickers → MR 2 (lamp at 960, 470).
- **B2 (c05–c07):** 3.01 DOOR 3 card from the lamp. 3.03–3.05 you in the team, the org chart re-sorts around a cyan disc, your box drops out.
  3.06–3.09 you walk at night, the profile card, three call lines, nothing comes back. 3.10–3.14 Goldman note plate, two groups, week bars,
  `K.unitGrid` 28 of 100 amber (28.0 %, NOV 2026) beside 24.4 % (NOV 2025). 3.15–3.18 the card through the slot, the cyan scan, the time
  strip 12:55 AM → 1:50 AM (a CLAIM in Mobley v. Workday, no ruling; no clock face), the company's denial card. 3.19/3.20 door 3 heavy.
  3.21–3.25 the fair counterweights (EPI degree/no degree, Oxford Economics, Gimbel as a paraphrase without quotation marks). 3.26/3.27 the
  calm line breaks into three door icons. 3.28–3.31 **anchor** (`K.glassDoor`). 3.32 the month tiles return. 3.33/3.34 **kernsatz = the wow
  moment of the film** (`K.countGate`, "doors" gold). 3.36 the dark street → MR 3. c07: 4.01–4.04 subscribe 1 (quiet, no button, no QR),
  4.05–4.08 Amodei name card (AS REPORTED BY AXIOS, MAY 28, 2025), 50 of 100 desks dark (paraphrase, no quotation marks), the countdown bar to
  2030 (no clock face), 4.10 Goldman's next-downturn line, 4.11/4.12 good times / hard times street, 4.13 the SCENARIO · 2030 stamp (scenario-motion
  §2.3), 4.14–4.17 the graduate, the office of experts, the lamps go out, 4.18–4.21 **anchor**: the sign is turned, lifted, the door opens a crack.
- **B3 (c08–c10):** 5.01 A NEW DOOR card from the door's light; IBM × 3 (1 beginner icon → 3, AXIOS / FORTUNE FEB 13, 2026). 5.02 the LaMoreaux
  quote card (exact). 5.03–5.06 the job description rewrites. 5.07 door 3 opens from inside (wow of c08). 5.08 IBM's cuts (counterweight).
  5.10/5.11 Amazon ≈ 30,000 cut, AWS compute blocks (cyan). 5.12 Garman name card with the 50 % grid of 4.07 glimmering → C5. 5.13 ≈ 11,000
  interns and graduates (Fortune, June 24, 2026). 5.14–5.17 A FEW NAMES, the NY Fed bars return + 13 %. 5.18 door 2 CAN OPEN.
  c09: 5.19–5.21 the experiment (flat runner lines, 0.55 → 0.14 σ, MUCH OF THE GAP CAME BACK; NBER, 1,174 adults, Argentina). 5.22–5.24 the disc
  lifts a beginner, can't fill the figure, the mentor at one lamp. 5.25 COMPANIES · GOVERNMENTS · YOU. 5.26–5.29 you inside the lit office
  hold the glass door open, a young figure steps in. E.01–E.07 the report plate, the kernsatz with the counting gate, the street lights up:
  A FIRST JOB · A CALLBACK · AN ANSWER. c10: E.08 NOT WHO KEEPS THEIR JOB, E.09 **anchor** (`K.glassDoor` open, you hold it, "open" gold),
  E.10–E.16 subscribe 2 / WAITLIST · PINNED COMMENT quiet, END 15 s.
