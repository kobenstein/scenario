# Film 95 · BRIEF for the three builders (B1 · B2 · B3)

**HARD DEADLINE: the whole film is uploaded 13.12.2026 14:00 UTC.** Your chunk must be rendered, checked and committed by **~12:30 UTC**.
A clean, simple, finished chunk beats an ambitious unfinished one. If time runs short: fewer moving parts, never fewer rows.

**First load the skills (binding):** `anthropic-skills:scenario-motion` (wins on conflicts), `anthropic-skills:world-class-motion-design`,
`anthropic-skills:fluid-motion-design`, `anthropic-skills:motion-director-gates`, and `dataviz` for every number graphic. Then read, in order:
1. `docs/MOTION.md` (short: leitbild THE ROAD, year counter, switches, price tags → YOUR BILL, colour code, seams, gates),
2. your rows in `docs/shots.md` (binding: one row = one sentence = one picture; column "zeigt wörtlich" is what is on screen),
3. `scenes/c01.mjs` (the quality bar and the code pattern),
4. `lib/f95_kit.mjs` + `lib/base_kit.mjs` (the kit; read the header comment of every function you use),
5. REGELN `/home/user/scenario/regeln/REGELN.md` §13 + §14,
6. script `../skript/vo-v3.txt` + `../skript/text-v3.md` and the facts `/mnt/project-files/scenario/film-95-road-to-good-2050/faktenzettel.md`
   + `faktencheck.md`. They are the source of every number, name, date and quote on screen: **use only the corrected wording, invent nothing.**
   Where shots.md and faktencheck.md differ, faktencheck.md wins; say so in your report.

Notes in German are fine, code comments in English.

## 1 · The split (real VO `audio/timing.json`, 693.9 s; `python3 tools/shots95.py` prints the starts, `data/rows.json` has every row time)
| builder | files you create | chunk · rows | film time | length |
|---|---|---|---|---|
| LEAD (done) | `scenes/c01.mjs` | c01 · H.01–H.19 | 0:00.0–0:50.1 | 50 s |
| **B1** | `c02.mjs` · `c03.mjs` · `c04.mjs` (+ `lib/f95_b1.mjs`) | c02 · 1.01–1.16 (+ K4) · c03 · 1.17–2.12 (**MR 1** inside, after 1.24) · c04 · 2.13–2.34 (+ K1, India) | 0:50.1–4:29.4 | 219 s |
| **B2** | `c05.mjs` · `c06.mjs` · `c07.mjs` (+ `lib/f95_b2.mjs`) | c05 · 2.35–3.14 (subscribe 1, 2028, 2029) · c06 · 3.15–4.16 (**MR 2** inside, after 3.20; switches 3–5) · c07 · 5.01–5.20 (+ K5; switches 6–8) | 4:29.4–8:14.6 | 225 s |
| **B3** | `c08.mjs` · `c09.mjs` · `c10.mjs` (+ `lib/f95_b3.mjs`) | c08 · 6.01–7.08 (+ K2, **MR 3** inside, after 6.13) · c09 · 7.09–7.34 (2050, YOUR BILL) · c10 · 7.35–END | 8:14.6–11:33.9 | 199 s (the last 15 s are ONE calm end picture) |

Chunk starts (row times): c02 0:50.5 · c03 1:44.8 · c04 2:55.8 · c05 4:29.8 · c06 5:29.5 · c07 6:50.6 · c08 8:15.0 · c09 9:28.6 · c10 10:31.5
(always take `python3 tools/shots95.py`, never these numbers). Mid-rolls (HARD picture cut right after the question) = `Tm.MR(1..3)`
(from `audio/timing.json`, never hard-code; today ≈ 127.9 · 343.7 · 547.6 s). Quote spans (the narrator reads them; no clip, no face):
**K4 65.5–70.5 · K1 181.2–192.8 · K5 423.8–431.8 · K2 523.9–531.7** = `s.T.quote('K4')` → `{start, end}`. End screen 678.9–693.9.

Why not the mid-rolls as borders: they would give B1 79 s · B2 216 s · B3 350 s. So each builder owns ONE mid-roll inside its chunk, and
the two builder seams (2.35 and 6.01) are carriers, not cuts (§4).

You own ONLY your files. Never edit `lib/f95_kit.mjs`, `lib/base_kit.mjs`, `lib/kit.mjs`, `film.mjs`, `engine.mjs`, `render.mjs`,
`scenes/c01.mjs`, `audio/` (the audio agent's), `tools/shots95.py`, `data/`. The one shared file you may APPEND to: `scenes/hud.mjs` → `TAGS`
(your lines, in film order, under your comment). **`COUNTER` belongs to the lead and is complete** (it runs forward only; ask, don't edit).
Missing kit part → build it in your own `lib/f95_bN.mjs` on top of the kit and say so in your report. Row wording wrong for a picture? Keep
the row, build the closest honest picture, say so in the report.

## 2 · Code pattern (see c01)
```js
import * as K from '../lib/f95_kit.mjs';
const { span, lerp, clamp, sineIO, expoOut, quartIO, rise, caps, big, P, GOLD, SUN, CYAN, NIGHT, INK } = K;
export default async function c03(Tm, R) {
  const S1 = { id: '1.17',                        // the row this shot starts on (film.mjs anchors it on the VO)
    pre: .3,                                       // optional: start this many seconds BEFORE the row's first word
    out: { k: 'iris', lead: .5, dur: 1.1, c: (t, s) => [x, y, r0] },   // carrier into the NEXT shot (portal | pull | iris | slide | fn | cut)
    draw(ctx, t, s) { /* pure function of t. s.a/s.b shot window · s.r('1.18') row start · s.w('screen time') phrase start (searched from
                         the shot start; 2nd arg nth) · s.we(…) phrase end · s.T.quote('K4') → {start,end} · s.T.MR(1) mid-roll time */ } };
  // a mid-roll hard cut: the shot AFTER the question starts exactly on the mid-roll time
  const S9 = { id: '2.01', pre: R['2.01'] - Tm.MR(1), draw(ctx, t, s) { … } };   // and the shot before it has out: { k: 'cut' }
  return [S1, …, S9];
}
```
Register nothing: `film.mjs` loads `scenes/c01.mjs … c10.mjs` if they exist. `node render.mjs` builds with any subset present.
- **Anchor on row ids and phrases, never on seconds.** Every onset sits on its word: `span(t, s.w('word') - .1, s.w('word') + .35)`.
  The last word of a phrase matches as a prefix ("no" also matches "nothing"): use two or three words. Years are spoken as words
  ("twenty thirty"), so search `s.w('twenty thirty')`, never "2030".
- **The last shot of your chunk** has `s.b` = the next shot's start only once the next chunk exists; while it is missing `s.b` is the film end.
  Use the next row's time (`s.r('2.35')`) for end-of-shot timing, never `s.b` (c01 S7's zoom `KZ` ends on `s.r('1.01')`).
- **One picture per sentence; a zoom is not a new picture.** A shot may span several rows when ONE object changes (c01: the road map H.10–H.15);
  a new shot when the place or graphic changes, and then the boundary has a carrier out of the old picture (§13.5a, column "Träger → nächstes").
  **Never invent a recurring object**: the carrier always comes from the picture before and turns into the next.
- Camera: `K.view(ctx, cam, depth, fn)` (parallax planes; cam `{x, y, z, fx, fy}`). **Never `ctx.setTransform` / `resetTransform`**; no
  `Math.random` / `Date.now` (seeded `prng` only); no canvas, pattern or image created per frame. Everything drifts a little, always.
- Subtitle band: nothing important below y 860. HUD tag top left: keep x < 1160, y < 100 free. Year counter top right: keep x > 1500, y < 170 free.
- Type: `K.big` (serif, mixed case, gold weight `.9` only for the ONE key word), `K.caps` (labels), `K.T` (plain), `K.source` (source
  line bottom left, for every number), `K.plate` (rebuilt documents / law sheets), `K.question` (the film's spoken questions, one warm word),
  base `nameCard` (every person named on screen; role exactly as in faktencheck).
- Colour code (MOTION.md §4): **only you wear yellow** · gold = the good direction, sun, price tags, the key word · machines/AI cyan
  (`K.machine` / `K.discHead`: a disc head with a cyan ring, never a robot, never an eye with a pupil) · cold steel = the road without
  switch 2 (6.01–6.13) · everything else night blue/indigo. **No red (use amber edges for heat), no logos, no flags, no faces.**
- **Bild-Check §13.14 on every still:** figures upright, no overlapping paths or labels, palette strict.

## 3 · Kit API (`lib/f95_kit.mjs`; gallery `node tools/kit95.mjs` → `/tmp/claude-0/f95/kit/` + contact sheet `/tmp/claude-0/f95/kit.jpg`)
- **Palette:** `GOLD` `SUN` `AMBER` `STEEL` `COLD` `VIOLET` `NIGHT` (+ base `P` `CYAN` `INK`) · `PRINT95` (finish).
- **The road (leitbild):** `ROAD` `{hor 468, sx 1010, near 1150, nx 860, w0 980}` · `uOfYear(yr)` · `roadAt(u)` ·
  `roadView(ctx,t,{cam,sun,cold,stars,you:{u,h,dx,dy},milestones,years,levers,throws,lit,travel})` → `{pt(u,side), uOf}` ·
  `milestone(ctx,x,y,h,label,u,o)`. Only at 6.01 (`cold: 1`), 7.09, 7.39/END (B3) and H.01 (lead).
- **The road map (explainer backbone):** `mapX(yr,x0,x1)` (schematic: 2026–36 gets 62 % of the width; say SCHEMATIC nowhere, it is a map) ·
  `roadMap(ctx,t,{x0,x1,y:640,u,ticks,sun,cold,levers,lit,throws,tags,tagScale,tagText,dim,bracket,now,you,leverY,labels})` →
  `{X(yr), grip(i)}`. `now` = the year the walker stands at (pass `yearAt(t, s.R).year` from `scenes/hud.mjs` so map and counter agree).
  `LEVER_YEARS[8]` (map positions of the 8 levers) · `SWITCHES[8]` `{n, name, line}` (exact card text).
- **Switches:** `lever(ctx,x,y,h,t,{throw,lit,n,cold,stuck,small})` → `{grip, pivot}` (throw 0→1 = the one hard accent; anticipate) ·
  `switchCard(ctx,t,{n,name,line,x,y,w,u,out})` (SWITCH n OF 8 + name + DECIDE BY line, from `SWITCHES`).
- **Price tags and the bill:** `priceTag(ctx,x,y,w,t,{u,n,title,lines,mini,swing,lineU})` (lines appear one by one with `lineU[i]`) ·
  `bill(ctx,x,y,w,t,{roll,lines:[{text,u}],total,mine})` (the receipt YOUR BILL; 1.21, 6.13, 7.26–7.33).
- **Year counter:** drawn by the HUD; `yearAt(t, R)` (in `scenes/hud.mjs`) gives `{year, show, today}`; `yearCounter(ctx,t,{year,u,today,x,y,cold})`
  only if you need a second, in-picture counter (rarely).
- **Places and people:** `kitchenTable(ctx,t,{cam,warm,you,people:['child','mother','elder'],tablet,tabletFn,lever,rent,lamp})` →
  `{tablet, lever, lamp, you}` (screen rects/points), `KT` (layout) · `council(ctx,t,{cam,n,who,hand,throw,label,text,map,parcels})` ·
  `parliament(ctx,t,{cam,hands,throw,label})` · `street2050(ctx,t,{cam,machine,helpers,people,yours,sketch})` → `{door, disc}`, `ST` ·
  `you(ctx,x,y,h,o)` (yellow coat) · `others(ctx,t,x,y,n,h,o)` · base `person` · `desk(ctx,x,y,w,t,o)` → `{lamp,screen,top}` ·
  `machine(ctx,x,y,r,t,o)` (the big disc) · `discHead(ctx,x,y,h,t,{beam:{to,u,through},carry,dir})` (small machine helper).
- **India:** `rider(ctx,x,y,h,t,{dir,phone,lit,a})` (two-wheeler, delivery box without logo, phone cyan; `phone: 0` = switched off) ·
  `riderStreet(ctx,t,{cam,off,band})` (the night street full of riders; `off` 0..1 phones go dark one after another; `band` the gold band of 2.34).
- **Quote cards:** `quoteCard95(ctx,t,s.T,'K4',{u,out,x,y,w,size,dim})` → rect. Speaker plate left (name, role, source from `QUOTES[id]`,
  checked against faktencheck), quote right, every word rises on its spoken word. `u` = plate in (open it from the object of the row before,
  e.g. `u = span(t, s.T.quote('K4').start - .7, s.T.quote('K4').start)`), `out` = fold away after `.end` into the next row's object.
  Nothing else moves during a quote except the slow drift. The source line on the card comes from `QUOTES` (more exact than shots.md).
- **Numbers (dataviz):** `bigNum` · `unitGrid(ctx,t,{x,y,n,cols,s,gap,k,col,u,dim})` (100-cell blocks: 2.04 28 %) · `cells` ·
  `hbars(ctx,t,{x,y,max,L,rows:[{label,v,text,u,mute}],gap,th,col,dir})` (one hue, zero line, direct labels: 2.08, 5.15, 5.16, 5.19) ·
  `gauge(ctx,x,y,r,t,{label,line,v,u})` (2.07, 2.09, 2.11, 3.08: needle and a gold line, no red) ·
  `net(ctx,x0,x1,y,t,{span,sag,h,col,catch,cx,fold})` (the safety net: spans, catches, folds like a tent in 7.05) ·
  `timeStrip(ctx,t,{x0,x1,y,y0,y1,every,hi:{a,b,u,label,col},now,u})` (2.17, 5.09) · `schematic(ctx,t,{x,y,w,h,lines:[{f,label,col,dash,u}],tag})`
  (curves without numbers, always tagged SCHEMATIC: 2.21, 3.02, 3.07, 3.14, 7.34) · `band(ctx,x0,x1,y,t,o)` (a calm line) ·
  `plate(ctx,x,y,w,h,t,u,{head,title,lines})` · `question(ctx,s,x,y,size,u,{warm,w})`.
- **Camera and carriers:** `view` · `viewPt` · `viewRect` (screen rect of a world rect, for portal windows) · `revealFn(rect,{radius,pushA,edge})` ·
  `panFn({dir,carrier})` · base `portal pull iris slide` (via `out`). Easing `expoOut sineIO quartIO bump span lerp clamp drift rise`.

## 4 · Seams
| seam | at | what both sides do | owner |
|---|---|---|---|
| c01 → c02 | 1.01 | c01's last shot pushes (portal, KZ zoom) into the tablet on the kitchen table (`C01_TABLET` from `./c01.mjs` = `KT.tablet` `[900,560,230,150]`). c02's first shot `{ id: '1.01' }` (no pre) starts INSIDE the tablet's cyan-lit screen: the kitchen table seen again, the SWITCH 1 card beside the lever (`K.switchCard(ctx,t,{n:1,…})`, `K.kitchenTable` lever lit). Counter rolls to 2027 on 1.01 by itself. | B1 |
| **MR 1** c03 | after 1.24, `Tm.MR(1)` | 1.24's shot ends `out: { k: 'cut' }` on you at the work desk, the floor falls away: **a dark gap, its top edge at y 700, centred x 960**. 2.01 `{ pre: R['2.01'] - Tm.MR(1) }` opens on the SWITCH 2 card whose empty card field sits exactly in that gap's place (rhyme). | B1 |
| c04 → c05 (B1 → B2) | 2.35 | c04's last shot (2.34: the riders together, phones back on, **the gold band of light along the street at y 640**, `K.riderStreet({band:1})`) has `out: { k: 'fn', … }` that narrows the scene to that band; c05's first shot `{ id: '2.35' }` starts with the same gold line at y 640, which becomes the rule under the type "THE POWERFUL NEVER SHARE." | B1 writes the `out`, B2 the type |
| **MR 2** c06 | after 3.20, `Tm.MR(2)` | 3.20's shot ends `out: { k: 'cut' }` on the coin lights seeping into **the ground line at y 760**; 4.01 `{ pre: R['4.01'] - Tm.MR(2) }` opens on the house cross-section whose ground top is at y 760 (+ the SWITCH 3 card). | B2 |
| c07 → c08 (B2 → B3) | 6.01 | c07's last shot (5.20: the road map, lever 8 stuck) ends with `out: { k: 'portal', … }` into the road map's **2036 tick** (`r.X(2036)`, the map's y); c08's first shot is the cold leitbild (`K.roadView({cold: 1})`), its horizon where the tick was. | B2 writes the `out`, B3 the leitbild |
| **MR 3** c08 | after 6.13, `Tm.MR(3)` | 6.13 ends `out: { k: 'cut' }` on the receipt (`K.bill`, lines blank) with **its top edge at y 468** (= `ROAD.hor`); 7.01 `{ pre: R['7.01'] - Tm.MR(3) }` opens on the warm road map whose horizon line is that edge. | B3 |
| inside a builder | – | your own carriers (column "Träger → nächstes"). | each builder |
| the end | END 678.9 | c10 holds the end picture (the road at evening from above, all eight levers standing, the first glowing by the lit kitchen window; left and right thirds free for the end cards) until `s.T.duration`; nothing new starts after 7.49. | B3 |

## 5 · Checks per chunk, before you report (MOTION.md gates)
```bash
cd /home/user/scenario/films/95-the-road-to-the-good-2050/code
node render.mjs --snap <t1>,<t2>,… --dir /tmp/claude-0/f95/bN/snap && python3 tools/sheet.py /tmp/claude-0/f95/bN/snap /tmp/claude-0/f95/bN/sheet.jpg 6   # every 0.5 s + every boundary; LOOK at it
WORK=/tmp/claude-0/f95/bN/sh SHARD=500 JOBS=2 tools/shards.sh /tmp/claude-0/f95/bN/c02.mp4 <start> <end>   # cores are SHARED: JOBS=2 at most, long renders in the background
python3 tools/calm.py /tmp/claude-0/f95/bN/c02.mp4 --sub 170 ; python3 tools/smooth.py /tmp/claude-0/f95/bN/c02.mp4 <start>
ffmpeg -v info -i /tmp/claude-0/f95/bN/c02.mp4 -vf freezedetect=n=-60dB:d=0.3 -f null - 2>&1 | grep freeze
node tools/seam.mjs --at <t of every shot boundary> --dir /tmp/claude-0/f95/bN/seam
```
Lessons from c01 (watch for the same class of bug):
- a full-frame background inside a carrier covers the other shot: clip each side of your own `fn` carriers to its frame (see `panFn`);
- check the first and last frame of every `portal` / `pull` (c01 had a title zooming through the portal: fade text before `s.b`);
- labels on the road map collide easily: alternate their y, keep mini tags small, test the widest frame;
- every number stays ≥ 1.5 s; never let a year counter in the picture disagree with the HUD counter (`yearAt`).

Renders never into the repo, nothing > 1 MB in git, nothing into /mnt/project-files. Branch `claude/project-thread-kwawz0`: commit ONLY your
files (`git add <paths>`, never `-A`: the audio agent and the other builders commit in the same tree); `git pull --no-edit` before every
commit; on a rejected push `git fetch && git merge`, never force.

**Acceptance question per chunk (answer it in your report, yes/no + one line):**
- c02 (switch 1): *Does the viewer see "who does the assistant work for?" as a lever, are the ChatGPT ads test (since 9 Feb 2026) and Australia's minimum age 16 (since 10 Dec 2025) exact, and is K4 a clean quote card?*
- c03 (price tags, the bill, switch 2): *Does "every switch has a price tag → one bill → part of it is yours" read without words? Are 4.0 %, 28 % (announcements, not layoffs) and ≈ 19 % below (descriptive, not causal) honest? Does MR 1 land on the gap?*
- c04 (Imas, the net, India): *Is the net clearly built BEFORE the fall (insurance, not a forecast), is Imas' employer named, and does the India part use the corrected wording (over 200,000, record orders, levy 1 %/₹0.50 max, challenged in court, STILL OPEN)?*
- c05 (merksatz, 2028, 2029): *Are 2028/2029 clearly SCENARIO cards, and does the net switch on by itself (no alarm)?*
- c06 (2030, switches 3–5): *Is 80 % of the house price boom (land) sourced, is the widow fair (due at sale), and do the three switch cards land on their words? Does MR 2 land on the ground line?*
- c07 (2031, K5, switches 6–8): *Are 2.3 bn → 811 m, aid −23 % (preliminary) and 83 % / 18 % exact (one hue, zero line, source), and is lever 8 visibly stuck?*
- c08 (2036 cold, K2, back on our road): *Does the cold road read as "the road next to ours" without fear for its own sake (no red, open question), and does MR 3 land on the receipt edge?*
- c09 (2050, YOUR BILL): *Is 7.09 the film's second wow (the counter lands, the road reaches the sun), and are the six bill lines exact and paced?*
- c10 (today, kernsatz, end): *Are the three next steps calm cards, is the kernsatz on the road, and is the end picture 15 s clean with the thirds free?*

Report back: chunks built, contact sheet paths, calm/smooth/freeze numbers, the acceptance answers, kit wishes, rows whose picture deviates and why.

## 6 · Notes per builder
- **B1 (c02–c04):** 1.01 switch card at the kitchen table (seam above). 1.02 the table wider: child / mother / older man (`people`), three
  bubbles. 1.03 the lever with WHO DOES IT WORK FOR? 1.04 Acemoglu name card + NOTHING TO SELL HERE → **K4** opens from the name card; "direction"
  becomes the two blueprint arrows (1.05/1.06, one picture changing). 1.07 rebuilt chat window (no logo), the ad slot slides in (exact tag text
  from faktencheck). 1.08/1.09 the endless feed. 1.10 lever big, WHO THROWS IT? 1.11 the settings panel, your yellow hand: TONIGHT. 1.12 outline
  of Australia, no flag. 1.13 the rule card. 1.14–1.16 the goal dial, company and state dim. c03: 1.17–1.19 PRICE TAG 1 (`K.priceTag`, lines one
  by one). 1.20 `K.roadMap` with all eight tags (re-use c01 S3's look). **1.21 the tags fly into the receipt `K.bill` (wow of c03)**. 1.22 your
  line. 1.23 the kitchen table with RENT. 1.24 → MR 1. 2.01 SWITCH 2. 2.02 the law book. 2.03 4.0 % (`bigNum` + calm `band`; Yale tag).
  2.04 `K.unitGrid` 28 of 100 gold (Challenger; "announcements, not layoffs"). 2.05/2.06 firm icons. 2.07 the shut office door (one door,
  not #81's street) + calm gauge. 2.08 `K.hbars` ≈ 19 % below. 2.09 the net under one gauge, the young figure slips past. 2.10 lever 2 thrown,
  the net spans. 2.11/2.12 three gauges on the law book, one needle crosses, the net unfolds. c04: 2.13 Imas name card + tag → **K1**;
  "infrastructure" becomes the net's anchor posts (2.14). 2.15 the net woven before anyone falls. 2.16 PRICE TAG 2 (the biggest). 2.17
  `K.timeStrip`. 2.18/2.19 two coin flows, one from you. 2.20 question. 2.21 `K.schematic` labs vs economists (COUNTER-VOICE · SCHEMATIC).
  2.22–2.24 the folded net, the wave, INSURANCE, NOT A FORECAST. 2.25/2.26 question → the parliament icon fades into a city night.
  **2.27–2.34 India (`K.riderStreet`, `K.rider`; TAG INDIA · 31 DEC 2025; the dark phones are the wow of c04)**, Karnataka board, national
  board (NOTIFIED 30 OCT 2026), the court, STILL OPEN, the gold band → seam to B2.
- **B2 (c05–c07):** 2.35 the objection on the gold line (seam). 2.36/2.37 the MERKSATZ card (two lines, the second warm). 2.38–2.40 SUBSCRIBE 1:
  many small walkers on a road at dusk (not the leitbild framing: from the side, low), a subscribe light without logo. 3.01 `K.roadMap`,
  counter 2028, SCENARIO · 2028 TAG (`scen`). 3.02/3.03 `K.schematic` crash + dark towers, the fund jar. 3.04/3.05 the two lights stay
  (kitchen table + net). 3.06–3.10 2029: schematic lines, the FIRST JOBS gauge drops, no alarm, the net unfolds. 3.11 you clear a desk, sit at
  a learning table. 3.12–3.14 question, IN PLACES, YES, early vs late net (SCHEMATIC). c06: **3.15–3.17 the 2030 milestone with three levers:
  A DEADLINE stamps (wow of c06)**. 3.18–3.20 data center (cyan block), coin lights → MR 2. 4.01 SWITCH 3 + cross-section. 4.02–4.04 goods tags
  shrink, the ground tag stays, the rent flow + 80 % card (exact source). 4.05–4.08 LAND BEFORE DIVIDEND, the tax mark, Baden-Württemberg outline
  (no flag), PRICE TAG 3. 4.09 the older woman, DUE AT SALE. 4.10 vote ticks. 4.11 `K.council` with parcels: LEASE, NEVER SELL. 4.12/4.13
  SWITCH 4 (stake + vote stamps, the payout meter). 4.14–4.16 SWITCH 5 (RAISE ACT line from `SWITCHES[4]`), the window into the block, the
  inspector, PRICE TAG 5: SPEED. c07: 5.01 counter 2031. 5.02 the first coin into a mailbox. 5.03 the balance. 5.04 Suleyman name card +
  PLENTY TO SELL → **K5**; 5.05 CAN WE MEASURE THAT? 5.06 forest grid → boots. 5.07–5.10 SWITCH 6 (2032), THE HARDEST DEADLINE, the gas plant
  `K.timeStrip` to the 2060s, the rule card + solar field. 5.11–5.18 SWITCH 7 (counter rolls 2033–2035 by itself), village lights on a flat map
  (no flags), `K.hbars` 2.3 bn → 811 m, aid −23 % (preliminary), villagers + solar panel, the rider's phone light. 5.19/5.20 SWITCH 8, the plate
  + bars 83 % / 18 %, **lever 8 stuck** (`lever({stuck:1})`), three small steps → seam to B3.
- **B3 (c08–c10):** 6.01 the cold leitbild (`roadView({cold:1})`, two roads; card SCENARIO · 2036 · THE ROAD NEXT TO OURS · WITHOUT SWITCH 2).
  6.02 lever 2 untouched. 6.03 one closed door, a long queue. 6.04/6.05 the outline map of 13 Western European countries (no flags, PNAS 2021,
  shaded steel, "more votes for the radical right" exactly as faktencheck). 6.06/6.07 Nilekani name card + the context tag → **K2**. 6.08–6.12
  EXPENSIVE LATE, NOT TOO LATE, the crowd with amber edges (no red), AN OPEN QUESTION, WHO THROWS THEM IN TIME? 6.13 → MR 3. 7.01–7.08 the warm
  road map, counter 2038 / 2040 / 2045 (rolls by itself): the valley lights, **the net folded like a tent** (`net({fold})`), the coin stream,
  the LAND VALUE TAX road sign nobody looks at. c09: **7.09 the leitbild arrival: counter lands on 2050, the road reaches the sun (wow of the
  film's last third)**. 7.10–7.14 `K.kitchenTable({warm:1})` (same layout as c01 S7, so it reads as the same table): the disc asks back, no ad
  slot, SHARE vs RENT, the lamp cable to the wind turbine. 7.15/7.16 the village girl under one lamp (indigo silhouette, no face; no #74 village
  motifs). 7.17–7.19 `K.street2050` echo FREER / NOT POORER / NOT PUSHED ASIDE. 7.20–7.25 the road map from 2050, all levers thrown, A PARENT /
  A PARLIAMENT / A COUNCIL / COUNTRIES · ALLIANCES (outlines). 7.26–7.33 **YOUR BILL** (`K.bill`, six lines + NOT FREE, each line on its word).
  7.34 `K.schematic` CHEAPER THAN WAITING. c10: 7.35 TODAY appears under 2050 (HUD does it), the kitchen table of today. 7.36–7.38 three calm
  step cards. 7.39 the leitbild from above at evening + the KERNSATZ card ("earlier" warm). 7.40–7.45 SUBSCRIBE 2, the making desk, PINNED
  COMMENT (quiet, no logo, no button). 7.46–7.49 the small lever beside the tablet, the beam rests, your hand, the click. END 15 s (seam table).
