# Film 98 · BRIEF for the three builders (B1 · B2 · B3)

**Release Wed 16 Dec 2026, 17:00 Vienna.** A clean, finished chunk beats an ambitious unfinished one. Short on time: fewer moving parts,
never fewer rows.

**First load the skills (binding):** `anthropic-skills:scenario-motion` (wins on conflicts), `anthropic-skills:world-class-motion-design`,
`anthropic-skills:fluid-motion-design`, `anthropic-skills:motion-director-gates`, and `dataviz` for every number graphic. Then read, in order:
1. `docs/MOTION.md` (leitbild THE CAPSULE MOON, the ARRIVALS BOARD as the film's clock, colour code, chapters, seams, gates),
2. your rows in `docs/shots.md` (binding: one row = one sentence = one picture; column "zeigt wörtlich" is what is on screen),
3. `scenes/c01.mjs` (the quality bar and the code pattern),
4. `lib/f98_kit.mjs` + `lib/base_kit.mjs` (read the header comment of every function you use) and the gallery `/tmp/claude-0/f98/kit.jpg`
   (`node tools/kit98.mjs && python3 tools/sheet.py /tmp/claude-0/f98/kit /tmp/claude-0/f98/kit.jpg 3`),
5. REGELN `/root/sc/regeln/REGELN.md` §13 + §14,
6. script `../skript/vo-v3.txt` and the facts `../skript/faktencheck.md`: the source of every number, name, date and quote on screen.
   **Use only the corrected wording, invent nothing.** Where shots.md and faktencheck.md differ, faktencheck.md wins; say so in your report.

## 1 · The split (real VO `audio/timing.json`, 672.0 s; `python3 tools/shots98.py` prints the starts, `data/rows.json` has every row)
| builder | your files | chunk · rows | film time (today) | length |
|---|---|---|---|---|
| LEAD (done) | `scenes/c01.mjs` | c01 · H.01–1.12 + clip C1 | 0:00.0–1:11.1 | 71 s |
| **B1** | `c02.mjs` `c03.mjs` `c04.mjs` (+ `lib/f98_b1.mjs`) | c02 · 1.13–1.26 (**MR 1** at its end) · c03 · 2.01–2.13 (HIV test, the ARRIVALS BOARD) · c04 · 3.01–3.30 (step 1 THE PRICE, + clip **C2** Shetty, **MR 2** at its end) | 1:11.1–4:31.4 | 200 s |
| **B2** | `c05.mjs` `c06.mjs` `c07.mjs` (+ `lib/f98_b2.mjs`) | c05 · 3.31–3.46 (half right, England's fee, subscribe 1) · c06 · 4.01–4.18 + **Q1** (Kisumu 2050, Akinyi, the real backpack, step 2) · c07 · 4.19–4.33 (children, England 20 years, planet; **MR 3** at its end) | 4:31.4–7:52.8 | 201 s |
| **B3** | `c08.mjs` `c09.mjs` `c10.mjs` (+ `lib/f98_b3.mjs`) | c08 · 5.01–5.12 + clip **C3** Tedros (WHO rule, step 3, the low bar) · c09 · 5.13–5.26 (goals 2030/35/40/50, board ON TIME, to-do list) · c10 · 6.01–END (fork, kernsatz on the board, subscribe 2, 2050 both towns, ZERO YEARS APART, end screen) | 7:52.8–11:12.0 | 199 s |

The times above are today's. **The clips C1–C3 are placeholder slots (7 / 9 / 8 s) and change length when the real clips arrive**, and every
time after a clip moves. So: anchor on row ids and phrases (`s.r`, `s.w`), the clip slot (`s.T.clip('C2')` → `{start, end}`), the quote
(`s.T.quote('Q1')`), the mid-rolls (`Tm.MR(1..3)`), the end screen (`s.T.duration - 15`). **Never write a second into a shot.**
Today: MR ≈ 120.97 · 270.24 · 471.62 s; C2 224.7–233.7; Q1 394.4–401.8; C3 502.3–510.3; end screen 657.0–672.0.

Your chunk files exist as PLACEHOLDERS (a living dark frame with the row id, written by the lead) so the film renders end to end.
**Replace them completely.** Keep the shape of the clip shots they contain (`clipShot(Tm, R, 'C2', '3.20', { into })` in c04,
`clipShot(Tm, R, 'C3', '5.05', { into })` in c08) and the mid-roll `pre` (c03 first shot `{ id: '2.01', pre: R['2.01'] - Tm.MR(1) }`,
c05 `{ id: '3.31', pre: R['3.31'] - Tm.MR(2) }`, c08 `{ id: '5.01', pre: R['5.01'] - Tm.MR(3) }`).

**You own ONLY your three chunk files and your own `lib/f98_bN.mjs`.** Never edit `lib/f98_kit.mjs`, `lib/base_kit.mjs`, `lib/kit.mjs`,
`lib/f10_editorial.mjs`, `film.mjs`, `engine.mjs`, `render.mjs`, `scenes/c01.mjs`, `scenes/clips98.mjs`, `tools/`, `data/`, `docs/`,
`audio/` (the audio agent's). The one shared file: `scenes/hud.mjs` → `TAGS`: the lead pre-filled every tag from faktencheck.md; you may
EDIT the lines in your own section (B1/B2/B3 comment) if your picture needs it, nothing else. `BOARD` (the mini arrivals board) belongs to
the lead. Missing kit part → build it in `lib/f98_bN.mjs` on top of the kit and name it in your report. **Do not commit or push**: the
coordinator commits. Renders only under `/tmp/claude-0/f98/bN/`, never into the repo, nothing into /mnt/project-files.

## 2 · Code pattern (see c01)
```js
import * as K from '../lib/f98_kit.mjs';
import { clipShot, openFn } from './clips98.mjs';
const { span, lerp, clamp, sineIO, expoOut, quartIO, caps, big, P, GOLD, CAPS, CYAN, STEEL, INK } = K;
export default async function c04(Tm, R) {
  const S1 = { id: '3.01',                        // the row this shot starts on (film.mjs anchors it on the VO)
    pre: .3,                                       // optional: start this many seconds BEFORE the row's first word
    out: { k: 'iris', lead: .5, dur: 1.1, c: (t, s) => [x, y, r0] },   // carrier into the NEXT shot (portal | pull | iris | slide | fn | cut)
    draw(ctx, t, s) { /* pure function of t. s.a / s.b shot window · s.r('3.02') row start · s.w('access price') phrase start (searched
                         from the shot start; 2nd arg nth) · s.we(…) phrase end · s.T.clip('C2') · s.T.quote('Q1') · s.R all rows */ } };
  const C2 = clipShot(Tm, R, 'C2', '3.20', { into: [x, y, w] });   // the clip pulls back into a 16:9 rect [x, y, w] of 3.20's first frame
  // the shot BEFORE a clip opens it out of a 16:9 frame of its own: out: { k: 'fn', lead: .5, dur: 1.05, fn: openFn([x, y, w]) }
  return [S1, …, C2, S20, …];
}
```
- Every onset sits on its word: `span(t, s.w('word') - .1, s.w('word') + .35)`. The last word of a phrase matches as a prefix: use two or
  three words. Numbers are spoken as words ("twenty thirty", "eight"): search the words, never "2030".
- **The last shot of your chunk**: `s.b` is the next shot's start; while a neighbour chunk is a placeholder this still works, but time your
  exits on the next row (`s.r('2.01')`) or the mid-roll (`s.T.MR(1)`), not on `s.b`.
- **One picture per sentence; a zoom is not a new picture.** A shot may span several rows when ONE object changes (c01 S6: the year strip
  1.01–1.05); a new place or graphic = a new shot, and the boundary has a carrier out of the old picture (column "Träger raus").
  **Never invent a recurring object**: the carrier comes from the picture before and turns into the next.
- Camera: `K.view(ctx, cam, depth, fn)` (parallax planes; cam `{x, y, z, fx, fy}`), `K.viewPt` for carrier windows. **Never
  `ctx.setTransform` / `resetTransform`**; no `Math.random` / `Date.now` (seeded `K.prng`); no canvas, pattern or image created per frame.
  Everything drifts a little, always (stillness = a bug).
- Subtitle band: nothing important below y 860. HUD tag top left: keep x < 1160, y < 100 free. Mini board top right (from 2.13 until 5.19,
  except 3.41–3.43 and 4.01–4.11): keep x > 1500, y < 170 free. `boardAt(t, s.R)` and `BOARD_RECT` (`scenes/hud.mjs`) tell you its state.
- Type: `K.big` (serif, mixed case, warm `.95` only for the ONE key word), `K.caps` (labels), `K.T` (plain), `K.nameCard` (every person
  named on screen; role exactly as in faktencheck), `K.stamp` (**always pass `col`**: its default is crimson, which this film never uses).
- Text ≤ 3 words where possible, every text ≥ 1 s readable, every number ≥ 1.5 s, source line small for every number.

## 3 · Kit API (`lib/f98_kit.mjs`; everything of `base_kit.mjs` is re-exported)
- **Palette:** `CAPS` (capsule gold) `GOLD` `AMBER` `STEEL` `NIGHT` `TIN` `COLD` `SUN` `VIOLET` (+ base `P` `CYAN` `INK` `PAPER`) · `PRINT98`.
- **Leitbild:** `capsuleTown(ctx,t,{cam,capsule:{x,y,L,ang,glow},lit,spread,style:'euro'|'kisumu',both,you:{x,y,h,box}|null,hill,bridge})`
  → `{capsule: screen point, you}` · `CT` (layout) · `town(ctx,t,{style,seed,base,x0,x1,lit,litFrom,scale})` · `capsule(ctx,x,y,L,ang,t,{glow,split,flat,a})`.
  Leitbild only at **4.01** (B2, `style:'kisumu'`) and **6.13–END** (B3, `both:true`).
- **The arrivals board:** `arrivalsBoard(ctx,t,{x,y,w,size,u,head,rows:[{where,from,status,f,whereF,warm,dim,in}],cols,bar})` → `{row(i)}`
  (status cells rect, for carriers) · `flapText(ctx,x,y,size,from,to,u,{cells,warm,col,cellCol,seed})`. B1 builds it at 2.10–2.13 and flies
  it into `BOARD_RECT` at 2.13; B3 grows it back out of `BOARD_RECT` at 5.19 and flaps 8 YEARS LATE → ON TIME (`from`/`status`/`f`).
- **Medicine:** `medicineBox(ctx,x,y,w,t,{open,rot,label,tag,glow})` → `{top, tag}` · `priceTag(ctx,x,y,w,t,{u,head,title,lines,mini,n,swing})`
  · `prescription(ctx,x,y,w,t,{u,cap,lines,rot})` · `molecule(ctx,x,y,r,t,{u,n,seed,col})` · `pharmacy(ctx,t,{cam,door,you})` · `counter(ctx,t,{cam,slide,hand,box})`.
- **Kisumu, Akinyi:** `akinyi(ctx,x,y,h,{pose,dir,pack})` · `backpack(ctx,x,y,h,t,{open,items,sketch})` · `kitScale` · `thermometer` · `muacTape`
  (the real kit: a scale, a thermometer, a MUAC arm tape; bands amber/gold/steel, no red/green) · `phoneTriage(ctx,t,{x,y,h,u,lines,ok,video,rot})`
  · `outline(ctx,'kenya'|'england'|'india',x,y,s,t,{u,fill,dots})` + `KISUMU` (dot coords).
- **Explainers:** `stepCard(ctx,t,{n,title,line,x,y,w,u,out})` + `STEPS` (3.01 · 4.16 · 5.07) · `healthyYears(ctx,t,{x,base,H,u,gap,fill})` (ONS 48.2 vs
  68.5) · `globe(ctx,x,y,r,t,{spin,ring})` · `ruleCard(ctx,t,{x,y,w,h,u,head,title,lines,bar,aim,split})` (WHA78.1 Art. 12: 20 % aim, ≥ half
  of it donated) · `goalRoad(ctx,t,{x0,x1,y,u,posts:[4],texts})` + `GOALS` · `todoList(ctx,t,{x,y,w,title,lines:[{text,u,tick,mine,dim}],u})`
  · `quoteCard98(ctx,t,s.T,'Q1',{u,out,x,y,w,size})` + `QUOTES` · from base/f95 heritage: `bigNum` `unitGrid` (4.19: one glyph = 100,000)
  `hbars` `cells` `timeStrip` `schematic` (always tagged SCHEMATIC) `band` `plate` `question` `gauge` `machine` `discHead` `you` `others` `desk`.
- **Clips:** `footageTag(ctx,src,u)` · `lowerThird(ctx,name,role,u)` (used by `scenes/clips98.mjs`; C2/C3 are drawn for you by `clipShot`).
- **Camera and carriers:** `view` · `viewPt` · `viewRect` · `revealFn(rect)` · `panFn({dir})` · base `portal pull iris slide` via `out`.

## 4 · Seams (both sides must match; positions in design px)
| seam | at | what both sides do | owner |
|---|---|---|---|
| c01 → c02 | C1 end → 1.13 | the clip C1 PULLS back into `C01_INTO` = **16:9 rect x 720, y 400, w 480** (`import { C01_INTO } from './c01.mjs'`). c02's first shot `{ id: '1.13' }` must show a 16:9 object exactly there in its first second (the card from 1.13: "the clip shrinks back into a card; MAYBE"). | B1 |
| **MR 1** c02 → c03 | `Tm.MR(1)` | 1.26 ends `out: { k: 'cut' }` on the bottleneck's **round mouth, centre (960, 470), r 90**; 2.01 `{ pre: R['2.01'] - Tm.MR(1) }` opens on the archive box's round lid at the same centre and radius. | B1 |
| c03 → HUD | 2.13 | the big board folds small and flies into `BOARD_RECT` [1528, 44, 332, 112] between `s.r('2.13')` and `s.r('2.13') + .5` (the HUD board rises there in the same 0.5 s; match its look: header ARRIVALS, POOREST COUNTRIES, 8 YEARS LATE). | B1 |
| C2 | 3.19 → C2 → 3.20 | the shot of 3.19 opens C2 out of a 16:9 frame (`openFn`); C2 pulls into a 16:9 rect of 3.20 (`clipShot(..., { into })`). | B1 |
| **MR 2** c04 → c05 (B1 → B2) | `Tm.MR(2)` | 3.30 ends `out: { k: 'cut' }` on the empty lab bench: **its edge is a full-width gold line at y 700**; 3.31 `{ pre: R['3.31'] - Tm.MR(2) }` opens with the base line of the 10-year strip at **y 700**, full width, same gold. | B1 + B2 |
| c05 → c06 | 3.46 → 4.01 | 3.46's far lit door opens (portal) on Kisumu: 4.01 starts INSIDE the door's light, `capsuleTown({style:'kisumu'})`. | B2 |
| Q1 | 4.18 → Q1 → 4.19 | the name card of 4.18 turns into the quote card (`quoteCard98`, words on their spoken times); the word "community" becomes the crowd of glyphs of 4.19. | B2 |
| **MR 3** c07 → c08 (B2 → B3) | `Tm.MR(3)` | 4.33 ends `out: { k: 'cut' }` on a turning globe **`K.globe(ctx, 960, 470, 230, t)`**; 5.01 `{ pre: R['5.01'] - Tm.MR(3) }` opens on the same globe at the same place and size, which then settles into the rule card's globe slot. | B2 + B3 |
| C3 | 5.04 → C3 → 5.05 | as C2. | B3 |
| 5.19 | board back | the 2050 post of the goal road becomes the big board; it grows from `BOARD_RECT`'s look (the mini board has just sunk away). | B3 |
| the end | END = `s.T.duration - 15` | c10 holds the end picture (`capsuleTown({both:true})`, calm, left and right thirds free for the end cards) to the last frame. Nothing new starts. | B3 |

## 5 · Checks per chunk, before you report (MOTION.md §8)
```bash
cd /root/sc/films/98-your-health-in-2050/code      # npm install once if node_modules is missing
node render.mjs --snap <t1>,<t2>,… --dir /tmp/claude-0/f98/bN/snap --scale .5 && python3 tools/sheet.py /tmp/claude-0/f98/bN/snap /tmp/claude-0/f98/bN/sheet.jpg 6   # every 0.5 s + every boundary; LOOK at it (Read tool)
WORK=/tmp/claude-0/f98/bN/sh SHARD=500 JOBS=2 tools/shards.sh /tmp/claude-0/f98/bN/c0X.mp4 <start> <end>   # cores are shared: JOBS=2 at most
python3 tools/calm.py /tmp/claude-0/f98/bN/c0X.mp4 --sub 170 ; python3 tools/smooth.py /tmp/claude-0/f98/bN/c0X.mp4 <start>
ffmpeg -v info -i /tmp/claude-0/f98/bN/c0X.mp4 -vf freezedetect=n=-60dB:d=0.3 -f null - 2>&1 | grep freeze      # must print nothing
node tools/seam.mjs --at <t of every shot boundary> --dir /tmp/claude-0/f98/bN/seam                             # no BLACK / FROZEN / unexplained POP
```
Lessons from c01:
- a portal shows shot B scaled into the window: if B should "land in" an object, start B zoomed into that object (`landIn` in c01) and ease
  out over ~1.5 s, so the window shows the same shape (capsule → capsule);
- fade type out ~0.4 s before your shot's carrier starts, or it flies through the portal;
- the old kit parts (`stamp`) default to crimson: always pass a colour; labels collide easily: test the widest frame;
- the global camera float already moves every frame, but your shot still needs its own slow push / truck (a moving hold).

**Acceptance question per chunk (answer yes/no + one line in your report):**
- c02: *Does the clip land in the 1.13 card, are $5 bn (17 Nov 2026), the tracker "zero" (checked 13 Dec 2026), the psoriasis decision
  (treatment, not cure) and Delphi-2M (UK Biobank, >1,000 diseases, research tool) exact, and does MR 1 cut on the round mouth?*
- c03: *Is the HIV test sourced (Cipla $350/yr to MSF, 7 Feb 2001; 1 in 40 in WHO Africa at end 2003; WHO's two reasons), and is the board's
  introduction the wow (flaps, no clock) and does it fly cleanly into the HUD at 2.13?*
- c04: *Is STEP 1 OF 3 a card, are Medicare Ozempic ($959 → $274 per 30 days from 1 Jan 2027), India (patent expired 20 Mar 2026; ₹1,290 ≈ $14
  per month vs ≈ $34 per day US list) and Shetty's bypass ("reportedly", JAHA 2024 US median) exact, does C2 open/close on 16:9 frames, MR 2 on y 700?*
- c05: *Do "half right", ten years and billions (CBS, Apr 2025) and England's antibiotic subscription (since July 2022) read without words?
  Is subscribe 1 calm and logo-free?*
- c06: *Is 4.01 the leitbild over Kisumu (wow), is Akinyi clearly FICTION and her backpack clearly REAL (≈100,000 CHPs, 100 households, scale,
  thermometer, MUAC tape; kits since 25 Sep 2023; stipend "reportedly"), STEP 2 OF 3 on time, and Q1 word-exact with the right attribution?*
- c07: *Are 4.9 million (UNICEF 2024, one glyph = 100,000) and England 48.2 vs 68.5 healthy years (ONS 2022–24, women) exact with zero line
  and source, the planet line (≈ 4–5 %, Lancet Countdown) calm, and does MR 3 land on the globe?*
- c08: *Is the WHO rule exact (WHA78.1 adopted 20 May 2025; aim 20 % of production, at least half donated, rest affordable; details by May
  2027), STEP 3 OF 3 a card, C3 framed, and the Amodei quote (Oct 2024) attributed as written?*
- c09: *Are the four goals word-exact on the goal road, is 5.19 ON TIME the wow of the solution part, and are the to-do lines the viewer's three?*
- c10: *Does the fork return once, the kernsatz flap onto the board, the end show the same box in both towns, ZERO YEARS APART, and a clean
  15 s end picture with the thirds free?*

Report back: chunks built, contact sheet paths, calm/smooth/freeze numbers, the acceptance answers, kit wishes, rows whose picture
deviates and why.
