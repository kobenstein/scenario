# Film 100 · BRIEF for the two builders (B1 · B2)

You build animated chunks of film #100 "The Day Poverty Ends, in 2050" (The Good Takeoff, 1920×1080, 30 fps, Canvas 2D, every frame a pure
function of t). The LEAD built the hook `scenes/c01.mjs` (the quality bar), the HUD `scenes/hud.mjs`, the clip shots `scenes/clips100.mjs`
and the kit `lib/f100_kit.mjs`. **Read first, in this order (binding):** `regeln/skills/scenario-motion/SKILL.md` (wins on conflict),
`world-class-motion-design`, `fluid-motion-design`, `motion-director-gates` (all SKILL.md), REGELN §13 + §14.3/§14.5,
`stil/STIL-editorial-nacht.md`, then `docs/MOTION.md` and `docs/shots.md` (your rows: column "zeigt wörtlich" is the picture, column
"carrier → next" the transition). Numbers on screen: only the corrected wording of `/mnt/project-files/scenario/film-100-armut-endet/ampelseite.md`
and `faktencheck.md`; the shots.md row text already carries it – copy it, don't paraphrase.

Look at the hook before you start: `node render.mjs --snap 0,4,7,11,15,20,24,29,32,37,44,50,53 --dir /tmp/claude-0/f100/bN/hook` and the kit
gallery `node tools/kit100.mjs` → `/tmp/claude-0/f100/kit/` + `python3 tools/sheet.py /tmp/claude-0/f100/kit /tmp/claude-0/f100/kit.jpg 3`.

## 1 · The split (real VO `audio/timing.json`, 651.9 s; `python3 tools/shots100.py` prints the starts, `data/rows.json` has every row time)
| builder | chunk | sentence rows | start | length | contents |
|---|---|---|---|---|---|
| **B1** | c02 | **2.01 – 2.11** | 0:53.9 | 0:36.6 | 811 M on the gold rule · 1 in 10 · $3 a day (coins on a cloth, five goods) · Kenya lane, money arriving, the loop ×2.5 (wow 2.09) · WHY HASN'T IT BEEN SENT? |
| B1 | c03 | **3.01 – 3.20 + C1** | 1:30.5 | 1:27.4 | card 1 OF 5 FIND · Togo, empty register, 10 days · satellites + phone data → poverty map (wow 3.06) · Lawson name card + **CLIP C1** · >920,000 · leitbild visit 2 (**3.17**) · the thick line · **MR 1 cut after 3.20** |
| B1 | c04 | **4.01 – 4.13** | 2:57.8 | 0:49.6 | card 2 OF 5 PAY (FAMILY on the thick line) · 4× aid · fees 6.36 % · phones · THE PLAN find → pay → floor (wow 4.08) · subscribe beat 4.13 |
| B1 | c05 | **5.01 – 5.14 + C2** | 3:47.4 | 1:03.1 | card 3 OF 5 FLOOR · Blumenstock + **CLIP C2** · $304 bn → ≈ $500 bn · 0.46 % of world GDP (the hook's sliver returns) · aid −23 % / −7 % · 2030 holds · 2035 HALVED (wow 5.14) |
| B1 | c06 | **6.01 – 6.14 + C3** | 4:50.5 | 1:07.7 | card 4 OF 5 LADDER · NOT CASH · 2.3 bn → 811 m · the ladder on the plank (wow 6.08) · Rajan + **CLIP C3** · the bottom rung dissolves · **MR 2 cut after 6.14** |
| **B2** | c07 | **7.01 – 7.09** | 5:58.2 | 0:43.5 | not with a floor alone · growth too slow · coins climb the rungs (wow 7.05) · 2050 engineers + the farmer's voice note · TODAY: no gain on average / results due 2027 |
| B2 | c08 | **8.01 – 8.13 + C4** | 6:41.7 | 1:06.3 | FLOOR · WHO PAYS revisit · 16 % of GDP · extra interest ≈ $500 bn = the floor (wow 8.07) · Mottley + **CLIP C4** · fair rates 2050 · forests |
| B2 | c09 | **9.01 – 9.14** | 7:48.0 | 0:57.9 | card 5 OF 5 PEACE · 2040 ≈ 1 in 100 · 87 % · weak states · **MR 3 cut after 9.07** · not with a machine · PEOPLE · PEACE (wow 9.10) · Nigeria flood forecast 3,250 of ≈ 4,650 |
| B2 | c10 | **10.01 – 10.17** | 8:45.9 | 1:06.1 | leitbild visit 3 (**10.01**) + THE BIG ANSWER: five arcs close the ring (wow 10.06) · easy / hard part · voters, rich countries, poor countries · the next 12 months |
| B2 | c11 | **11.01 – END** | 9:51.9 | 0:59.9 | leitbild visit 4 (**11.01–11.02**, counter lands on 0) · Lomé and Lagos · not a gift, they built this (wow 11.05) · kernsatz · subscribe 2 · waitlist · the team switches the counter off · **END ≈ 15 s calm** |

B1 = 0:53.9 – 5:58.2 (5:04), B2 = 5:58.2 – 10:51.9 (4:54). The B1/B2 border is the MR 2 hard cut (6.14 → 7.01, plank at y 760).
Each builder works top to bottom; finish and check one chunk before the next. File names: `scenes/c02.mjs` … `c06.mjs` (B1), `c07.mjs` …
`c11.mjs` (B2); own helpers in `lib/f100_b1.mjs` / `lib/f100_b2.mjs`.

## 2 · Code pattern (see c01)
```js
import * as K from '../lib/f100_kit.mjs';
import { clipShot, openFn } from './clips100.mjs';
const { W, H, P, span, lerp, clamp, sineIO, expoOut, quartIO, rise, caps, big, GOLD, STEEL, CYAN, AMBER, NIGHT, INK } = K;
export default async function c03(Tm, R) {
  const S1 = { id: '3.01',                         // the row this shot starts on (film.mjs anchors it on the VO)
    pre: .3,                                        // optional: start this many seconds BEFORE the row's first word
    out: { k: 'iris', lead: .5, dur: 1.1, c: (t, s) => [x, y, r0] },   // carrier into the NEXT shot (portal | pull | iris | slide | fn | cut)
    draw(ctx, t, s) { /* pure function of t. s.a/s.b shot window · s.r('3.02') row start · s.w('the register') phrase start (searched from
                         the shot start - 1.5 s; 2nd arg nth) · s.we(…) phrase end · s.has('C1') · s.T.MR(1) mid-roll time · s.T.clip('C1') */ } };
  // a clip: the shot before opens it out of a 16:9 frame beside the name card, the clip pulls back into an object of the next picture
  const S5 = { id: '3.08', out: { k: 'fn', lead: .4, dur: .9, fn: openFn([1060, 300, 640]) }, draw(ctx, t, s) { /* name card + frame */ } };
  const C1 = clipShot(Tm, R, 'C1', '3.09', { into: [700, 380, 520] });   // returns null if the slot is missing → filter(Boolean)
  // a mid-roll hard cut: the shot AFTER the question starts exactly on the mid-roll time; the shot before has out: { k: 'cut' }
  const S9 = { id: '4.01', pre: R['4.01'] - Tm.MR(1), draw(ctx, t, s) { … } };
  return [S1, …, S5, C1, …, S9].filter(Boolean);
}
```
- Register nothing: `film.mjs` loads `scenes/c01.mjs … c11.mjs` if they exist; renders work with any subset.
- **Anchor on row ids and phrases, never on seconds.** Every onset sits on its word: `span(t, s.w('word') - .1, s.w('word') + .35)`. Use 2–3
  words (the last word matches as a prefix). Numbers and years are spoken as words: `s.w('eight hundred')`, `s.w('twenty forty')`.
  `s.w` searches from the shot start − 1.5 s: a word that also occurs in the sentence before needs a fence – `Tm.G('has to', 0, R['H.09'] - .3)`
  (c01 S5 had "has" from the previous sentence). A missing phrase warns once and falls back; fix every warning.
- **The last shot of your chunk** has `s.b` = film end while the next chunk is missing: time its ends on `s.r('<next row>')`, never on `s.b`.
- **One picture per sentence; a zoom is not a new picture.** A shot may span several rows when ONE object changes (c01 S5: history → question
  → TODAY → chart). A new place or graphic = a new shot, and the boundary has a carrier out of the old picture (§13.5a). **Never invent a
  recurring object.** At most the three mid-roll hard cuts.
- Camera: `K.view(ctx, cam, depth, fn)`, `cam {x, y, z, fx, fy}`. **Never `ctx.setTransform` / `resetTransform`**; no `Math.random` /
  `Date.now` (seeded `K.prng`); no canvas, pattern or image created per frame. Everything drifts a little, always.
- Zones: nothing important below **y 860** (subtitles). HUD tag + chapter strip top left: keep **x < 1160, y < 140** free. Counter top right:
  keep **x > 1500, y < 170** free (or hide the HUD counter in `hud.mjs` for a row that shows the counter big – ask the LEAD).
- `K.big` uses its own alpha: fade it by its `u` argument, not by `ctx.globalAlpha` (c01 S6 lesson).

## 3 · Kit API (`lib/f100_kit.mjs`, LEAD-owned; gallery `node tools/kit100.mjs`)
- **Counter:** `fmt(v)` · `digits(ctx, v, x, y, size, {align, glow, lead, warm})` odometer (fractional v rolls) · `rollTo(t, t0, a, b, dur)`
  · `bigCounter(ctx, t, {v, x, y, size, label, sub, u})` (digits on a gold rule; rule y = y + size·.22) · `hudCounter` (HUD only) ·
  `dotField(ctx, t, {x, y, cols, rows, s, k, u})` figure dots going dark.
- **Leitbild (only rows 3.17, 10.01–10.06, 11.01–11.03):** `village(ctx, t, {cam, dawn, ring, crowd, lift, you, counter, ringSx, ringA})`
  → `{ring: [x, y, R, r]}` (for iris / carriers) · `ring(ctx, x, y, R, r, t, {a, rays, sx, inner})` · `VIL` layout · parts `palm`, `house`,
  `jar`, `crowd(ctx, t, {x0, x1, y, h, n, lift})`.
- **Hook pieces:** `marketSquare`, `fourScreens`, `smallScreen`, `panel`, `MS`, `FS` (11.14's control-room screen may reuse `smallScreen`).
- **Money:** `coin(ctx, x, y, r, t, {label, sliver: {frac, lift, ang, glow}, tilt})` · `cloth` (the $3 coins lie on it, seen from above) ·
  `goods(ctx, 'food'|'water'|'soap'|'bus'|'school', x, y, s, u, {label})` · `miniPhone(ctx, x, y, h, t, {lit, text, coin, off})` ·
  `moneyPath(ctx, pts, u, t)` (the Kenya loop) · `streams(ctx, t, {x0, x1, y, lines: [{w, dy, label, u, mute}]})` (aid vs remittances).
- **FIND:** `worldMap(ctx, t, {box, bounds})` → projection `Pj(lon, lat)` · `outline(ctx, 'togo'|'nigeria'|'kenya'|'india'|'mexico'|'barbados'|
  'sumatra'…, Pj, {fill, stroke})` · `INDONESIA`, `WORLD` · `pin(ctx, x, y, t, {label, pulse, side})` · `register` (the empty book) ·
  `dayTiles` (10 days) · `roofs(ctx, t, {dots, cells, select})` satellite view → poverty map (returns the selected cells).
- **The plan:** `plank(ctx, x0, x1, y, t, {u, dashed, label})` THE FLOOR · `ladder(ctx, x, yb, yt, t, {labels, cut, gone})` → rung positions ·
  `planChain(ctx, t, {u, tick, dashed, stamp})` FIND → PAY → FLOOR.
- **Chapters:** `CHAPTERS` · `chapterCard(ctx, t, {n, u, out})` · `chapterSign(ctx, n, x, y, s, u, t)` (the strip is the HUD's).
- **Price & debt:** `block(ctx, x, y, w, h, t, {value, label, note, u})` · `worldField(ctx, t, {cols, rows, lit, label})` (1,000 cells; 0.46 % =
  `lit: 4.6`) · `dropBar` (aid −23 % / dashed −7 %, amber edge) · `rateGap` (RICH-COUNTRY RATES vs WHAT DEVELOPING COUNTRIES PAY).
- **Earth & flood:** `canopy(ctx, t, {lost, label})` · `riverChart(ctx, t, {u, f, pay, paid: .7, n})` (3,250 of ≈ 4,650 = .70) ·
  `people(ctx, t, {n, lit, you})` upright rows.
- **Base (re-exported):** `ground`, `view`, `big`, `caps`, `T`, `measure`, `wrap`, `plate`, `nameCard`, `stamp`, `uiCheck`, `machine` (calm
  cyan disc, no pupil), `halo`, `stars`, carriers `portal` / `pull` / `iris` / `slide`, `revealFn`, `panFn`, `timeStrip`, `schematic`, `hbars`,
  `unitGrid`, `band`, `question`, colours `GOLD`, `STEEL`, `AMBER`, `NIGHT`, `SUN`, `CYAN`, `INK`, `P`.
Kit wishes go into your report (the LEAD adds them); until then put helpers into `lib/f100_bN.mjs`. **Never edit** `lib/f100_kit.mjs`,
`base_kit.mjs`, `f10_editorial.mjs`, `c01.mjs`, `clips100.mjs`, `film.mjs`, `engine.mjs` or anything in `audio/` (the audio agent's).
`scenes/hud.mjs`: you only **add TAGS lines** under your builder comment (in film order); COUNTER and CHAPTER are the LEAD's.

## 4 · Seams (exact; the owner writes the `out` of the shot before AND makes the first frame of the next match)
| seam | at | what both sides do | owner |
|---|---|---|---|
| c01 → c02 | 2.01 | c01's last shot ends on NOT AUTOMATIC. over **a gold rule** `C01_RULE = {x: 960, y: 600, w: 760}` (import from `./c01.mjs`); its `out` (fn, 1.0 s) lifts the type away and fades your shot in. c02's first shot `{ id: '2.01' }` draws the same rule from frame one and lets the counter rise onto it: `K.bigCounter(ctx, t, { v: rollTo(…→ 811e6), x: 960, y: C01_RULE.y - 33, size: 150, sub: 'TODAY · 2026' })` + small WORLD BANK 2026. The HUD counter takes over at 2.02 by itself. | B1 |
| c02 → c03 | 3.01 | 2.11's coin hangs over an empty space; that space becomes the chapter card field (`K.chapterCard({n: 1})`). | B1 |
| **MR 1** c03 → c04 | after 3.20, `Tm.MR(1)` = 176.68 | 3.20 ends `out: { k: 'cut' }` on the thick unlabelled money line (`K.streams`) whose target y is **560**, label slot pulsing "?". 4.01 `{ pre: R['4.01'] - Tm.MR(1) }` opens on the chapter card 2 PAY and the same line at the same place, now labelled FAMILY, ending in a phone (MONEY RECEIVED). | B1 |
| c04 → c05 | 5.01 | 4.13's dashed floor plank (subscribe beat, no logo) becomes the plank sign of card 3 FLOOR; the plank gets a blank price tag. | B1 |
| c05 → c06 | 6.01 | 5.14's half bar (HALVED, the counter at ≈ 405,000,000 by the HUD) tilts into the long falling line of 6.01 (NOT CASH). | B1 |
| **MR 2** c06 → c07 (B1 → B2) | after 6.14, `Tm.MR(2)` = 357.04 | 6.14 ends `out: { k: 'cut' }`: the ladder without its bottom rung, a figure on **the plank at y 760, x 360–1560** (`K.plank(ctx, 360, 1560, 760, …)`) reaching into the gap. 7.01 `{ pre: R['7.01'] - Tm.MR(2) }` (B2) opens on the SAME plank (same x, y, thickness), the figure on it, NOT WITH A FLOOR ALONE. | B1 writes 6.14 + the cut, B2 7.01 |
| c07 → c08 | 8.01 | the zero line of 7.09's Kenya bar becomes the plank with its blank price tag (FLOOR · WHO PAYS? – the HUD strip shows 3 again). | B2 |
| c08 → c09 | 9.01 | 8.13's forest has its own ring of protection light (NOT gold-ring sized: ≤ 160 px, cyan-green rim); iris out of it into the world map of remaining dots + card 5 PEACE. | B2 |
| **MR 3** c09 | after 9.07, `Tm.MR(3)` = 500.62 | 9.07 ends `out: { k: 'cut' }` on the counter plate flickering on its last digits, **centre (960, 430)**; 9.08 `{ pre: R['9.08'] - Tm.MR(3) }` opens on the cyan disc (`K.machine`) at the same centre, dimming: NOT WITH A MACHINE. | B2 |
| c09 → c10 | 10.01 | 9.14's 3,250 lit gold dots rise and gather into the ring of the leitbild (visit 3). | B2 |
| c10 → c11 | 11.01 | 10.17's interest stream turned into planks glows into dawn: the leitbild street, wider and warmer (visit 4). | B2 |
| the end | END | c11 holds the end picture (the Lomé room window, the ring of the rising sun over the roofs, the dark screen below; left and right thirds free for the end cards) ≈ 15 s until `s.T.duration` (audio: end screen 636.9 – 651.9). Nothing new starts after the last VO word. | B2 |
| clips | C1 · C2 · C3 | B1: the name-card row before each clip (3.08 → C1 → 3.09, 5.03 → C2 → 5.04, 6.11 → C3 → 6.12) has a 16:9 frame → `openFn`; `clipShot(..., {into})` pulls back into the next row's object (shots.md carrier column: the payment counter, the price block, the ladder). | B1 |
| clip | C4 | B2: the same for Mottley (8.09 → C4 → 8.10, into the interest stream). | B2 |

The clips are silent placeholder slots in the timing (`placeholder: true`); real footage may never come. `clipFull` shows the quote card by
itself (`QUOTE_CARDS=1` forces it). Do not draw your own quote card for C1–C4.

## 5 · Checks per chunk, before you report (MOTION.md §8 gates)
```bash
cd /home/user/scenario/films/100-the-day-poverty-ends/code
node render.mjs --snap <t1>,<t2>,… --dir /tmp/claude-0/f100/bN/snap --scale 0.5 && python3 tools/sheet.py /tmp/claude-0/f100/bN/snap /tmp/claude-0/f100/bN/c0X-sheet.jpg 6   # every 0.5 s + every boundary; LOOK at it
WORK=/tmp/claude-0/f100/bN/sh SHARD=500 JOBS=2 tools/shards.sh /tmp/claude-0/f100/bN/c0X.mp4 <start> <end>   # cores are SHARED: JOBS=2 at most, long renders in the background
python3 tools/calm.py /tmp/claude-0/f100/bN/c0X.mp4 --sub 170 ; python3 tools/smooth.py /tmp/claude-0/f100/bN/c0X.mp4 <start>
ffmpeg -v info -i /tmp/claude-0/f100/bN/c0X.mp4 -vf freezedetect=n=-60dB:d=0.3 -f null - 2>&1 | grep freeze
node tools/seam.mjs --at <t of every shot boundary> --dir /tmp/claude-0/f100/bN/seam
```
Lessons from c01 (the same class of bug will bite you):
- a title still on screen while a portal / pull zooms through it: fade type before the carrier starts;
- a word found in the previous sentence (fence your phrase search);
- `big()` ignores `ctx.globalAlpha` → ghost type; fade via its `u`;
- arms passing through horizontal (T-pose) in stills: raise arms in ≤ 0.5 s;
- a tiny honest share (½ cent of $1 = 0.46 % of a coin) must stay honest: never widen it for visibility, add a glow and a label instead;
- every number ≥ 1.5 s on screen; the in-picture counter never disagrees with the HUD counter (`counterAt` in hud.mjs).

Renders and frames only under `/tmp/claude-0/f100/` (never in the repo, nothing > 1 MB in git, nothing into /mnt/project-files). Branch
`claude/project-thread-wjjqxv`: commit ONLY your files (`git add <paths>`, never `-A`: the audio agent, the LEAD and the other builder commit
in the same tree); don't push unless told; never force, never switch branches.

**Acceptance question per chunk (answer yes/no + one line in your report):**
- c02: *Does 2.01 land on c01's gold rule without a jump, are 811 m / 1 in 10 / $3 exact, and does the Kenya loop (×2.5, Egger et al. 2022) read without words?*
- c03: *Does "find the poorest" read as satellite roofs + phone traces → a map (no surveillance look: no eye, no red), are 140,000 / >920,000 / missed fewer (schematic) exact, is C1 a clean clip or quote card, is 3.17 the ring (visit 2), and does MR 1 land on the line at y 560?*
- c04: *Are 4× aid and 6.36 % ON A $200 TRANSFER · GLOBAL GOAL: UNDER 3 % (IFAD 2026; DATA Q3 2025) exact, and does THE PLAN find → pay → floor read in one look?*
- c05: *Do $304 bn → ≈ $500 bn (OUR ESTIMATE) and 0.46 % of world GDP use the corrected wording, is aid −23 % (preliminary) amber not red, and does 5.14 (2035 halved) feel like a win? Row 5.09 "This year, aid…" stays as spoken (Jakob decides the release-year wording).*
- c06: *Is the ladder a flat diagram on the plank (never in a street), 2.3 bn → 811 m exact, the bottom rung visibly gone, and does MR 2 land on the plank at y 760?*
- c07: *Does 7.01 pick up the plank exactly, and is the Kenya result honest (NO GAIN ON AVERAGE · RESULTS DUE 2027, IFPRI)?*
- c08: *Are 16 % of GDP and ≈ $500 bn extra interest (UNCTAD 2026; comparison: our calculation) exact, is SAME SIZE a true same-size pair, is C4 clean?*
- c09: *Is 2040 ≈ 1 IN 100 a SCENARIO, does MR 3 land on the counter plate's centre, and is the Nigeria forecast 3,250 OF ≈ 4,650 with exclusions named?*
- c10: *Is 10.01 the leitbild (visit 3) and do the five chapter arcs close the ring (wow), and are the four next steps calm cards?*
- c11: *Is 11.01 the warmest ring of the film with the counter landing on 0, are the builders silhouettes (no faces), and is the END ≈ 15 s calm with the thirds free?*

Report back: chunks built, contact-sheet paths, calm / smooth / freeze numbers, the acceptance answers, kit wishes, rows whose picture deviates and why.

## 6 · Notes per builder
- **B1:** 2.03–2.05 the $3 coins lie on `K.cloth` seen from above (never a table). 2.06 the five goods (`K.goods`). 2.08–2.10 one Kenyan lane
  at dusk (a shop, a tailor's awning), phones light up (`miniPhone({text: 'MONEY RECEIVED', coin})`), the loop `moneyPath` shop → tailor →
  farmer → shop. 3.03 TOGO · 2020: `register` opens out of Togo's outline: NO LIST OF THE POOREST. 3.06 the wow: `roofs` dots → cells →
  select. 3.15 2050 assembly + server house OUR DATA, OUR RULES. 3.17 is leitbild visit 2 (`K.village({counter: rollTo(…)})`, the HUD hides
  by itself). Optional Novissi audit line (Rechnungshof) is NOT in the script: don't add it (Jakob's decision). 5.07 the hook's coin sliver
  returns inside `worldField` (`lit: 4.6`). 5.12 the HUD counter comes down into the picture big (HUD hides from 5.12 to 5.14).
- **B2:** 7.08 the farmer's voice note = a gold waveform into the cyan disc. 8.06–8.08 `rateGap` → two `block`s SAME SIZE. 8.11–8.13 forests:
  `canopy` (Indonesia / Mexico outlines from `GEO`), the forest's own small protection ring is cyan-green, not the gold ring. 9.12–9.14
  `riverChart({paid: .7})` with the tag NIGERIA (KOGI) · 2024 (pre-filled; on-screen wording from ampelseite.md row "Nigeria"). 10.01–10.06 is ONE leitbild visit (ring allowed). 10.09 is a budget
  sheet, never a ballot box (#90). 11.14 the control room in Lomé before dawn: one hand switches the screen showing 0 off (upright silhouettes).
  END: `s.T.duration` − 15 s; the HUD hides from 11.14 on.
