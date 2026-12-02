# Film 79 v2 · Brief for the builders B1 / B2 / B3 (as of 2026-12-02)

**Status:** rows FINAL on vo-v2 (+ the t03 edit), **real VO timing** `audio/timing.json` (654.2 s, built by the audio agent; film.mjs picks
it automatically). 201 rows, one per sentence, film explainer share **71.8 %** (floor 62 %). c01 (hook, H.01–R.07) is built by the
Bau-Lead and is the quality bar. Release Wed 9 Dec: each builder delivers a checked chunk render + hand-off.

**First, before any code:** load the skills with the Skill tool, in this order: `anthropic-skills:scenario-motion` (wins on conflict),
`anthropic-skills:world-class-motion-design`, `anthropic-skills:fluid-motion-design`, `anthropic-skills:motion-director-gates`
(and `dataviz` for every number graphic). No ad skills. Then read, in this order: `docs/MOTION.md` (binding), `docs/shots.md` (your rows,
types, carriers, §4 do-not-repeat), `scenes/c01.mjs` (how a shot, a camera, an ink ghost, a strike, a carrier and the cylinder are built),
`scenes/hud.mjs`, the kit (`lib/f79_cyl.mjs`, `lib/f79_street50.mjs`, `lib/f79_x2.mjs`, `lib/f79_kit.mjs`), the kit gallery
(`node tools/kit79v2.mjs` → `/tmp/claude-0/f79v2/kit/`, sheets sheetA/B/C.jpg) and the c01 render `/tmp/claude-0/f79v2/c01/c01.mp4`
(+ contact.jpg). `ref79v1/` = v1 scenes and docs: reference only, never the same picture.

## 1 · Split (contiguous blocks; times on the real VO)

| builder | chunk | first row | from | length | share | content |
|---|---|---|---|---|---|---|
| LEAD (done) | c01 | H.01 | 0:00 | 0:44.6 | 49 % | hook: the empty street 2050, the clock in the road, the plan, the bet, clock → cylinder, one bullet, the spin |
| **B1** | c02 | R.08 | 0:44.6 | 1:15.9 | 90 % | 1 IN 6 = 16.7 %, the p(doom) board (exact wording), the table + ASKED?, the survey (AVERAGE 18 % · MEDIAN 10 % · NO TIMEFRAME), Russell + **C1**, the bet, "First, look at the odds", one chance in six → the street, four ways, the ladder, chapter spin WAY 1 |
| **B1** | c03 | L.01 | 2:00.5 | 1:22.7 | 80 % | WAY 1 street `machine` (wow L.01), the cheating agents (test board, logs, outside platform, ~1 week), no evil robot, Christiano + **C2**, AN ACCIDENT, the barrier, the 400+ letter, letter ≠ law |
| **B1** | c04 | V.01 | 3:23.2 | 1:12.3 | 74 % | chapter spin WAY 2, one person + a very good tutor, the 94 % virologist test, the system-card wording, safeguards on, WAY 2 street `overgrown` (wow V.08 the swing), disputed, filters, each lab decides, MANDATORY?, **subscribe 1** (anchor S.01) |
| **B2** | c05 | K.01 | 4:35.4 | 0:43.8 | 84 % | chapter spin WAY 3, race lanes, the UN quote, slow = lose, skipped checks, wired into weapons (abstract), launch-on-glitch, WAY 3 street `dark` (wow K.08), the table, the Washington–Beijing talks, nothing signed |
| **B2** | c06 | D.01 | 5:19.2 | 1:12.1 | 60 % | chapter spin WAY 4, WAY 4 street `fading`, the need mechanism (work → employer, taxes → government), Duvenaud + **C4**, people fade one by one (wow D.11), land/water/power, the wording card, #74 quote (D.16), A SHARE AND A SAY, leverage while it lasts |
| **B2** | c07 | P.01 | 6:31.3 | 1:05.7 | 84 % | four ways · one bullet, the players' end of the table, Musk board row + **C6**, his own life / not only his, Amodei wording, the pause argument, the balance (COST: BILLIONS), FEAR / CALM not on trust, MARKETING? |
| **B3** | c08 | G.01 | 7:37.0 | 0:54.5 | 86 % | Hinton + **C3**, 10–20 % band, gut feeling, MEASURED: NO, no date, the stage frame, LeCun, the critic, the soft number, the airplane test (you at the gate) |
| **B3** | c09 | O.01 | 8:31.6 | 0:57.6 | 87 % | five chambers light amber, through a chamber: the street with you (anchor O.03), 82/18, the trigger switch OFF · NOT YET, ASKED? fills, the 77 % waffle, six weeks, EU fines, binding?, **the gun is on the table** (wow O.15, `revolverTop`) |
| **B3** | c10 | T.01 | 9:29.2 | 1:25.0 | 33 % | 2050 → 2026, your window, the street alive (anchor T.03), the clock ticking, reverse morph clock → cylinder, you are at the table, work · vote · voice, letter → law, it stays on the table, the other 2050 (#74 quote, warm), **subscribe 2**, pinned comment, #74 teaser, **end screen 15 s** (639.2–654.2) |

B1 0:44.6–4:35.4 (3:51), B2 4:35.4–7:37.0 (3:02), B3 7:37.0–10:54.2 (3:17 incl. the end screen). Keep each chunk at or above its share;
after any row change run `python3 tools/shots79.py` (it rewrites docs/shots.md and data/rows.json; never edit those by hand).

## 2 · Rows
Rows are fixed. A second picture inside a sentence = a new row on a phrase INSIDE it (`P.11b|we would slow down|E|…`); phrases must be
unique after the previous row (sequential search). Only the Bau-Lead merges row changes outside your block. Clip rows: id = clip id, no phrase.

## 3 · Your scene file `scenes/cNN.mjs`
`export default function cNN(T, R) { … return [shots…] }`, exactly like `scenes/c01.mjs`:
- a shot = `{ id: '<first row>', draw(ctx, t, s), out: { k: 'portal'|'iris'|'sweep'|'fn'|'cut', …, lead, dur } }`; `s.a/s.b` shot start/end,
  `s.r('ROW')` row time, `s.w('word')` the word's time after `s.a - 1.5` (**in a long shot fence it**: `s.T.G('word', 0, s.r('ROW') - .2)`; c01 had
  three false hits on an earlier "life"/"car" before fencing).
- camera in a street: `camK(t, [[time, cam3({…}) | aim(Z, u, v, zoom, sx, sy), ease]], drift)`; times from rows/words only. Explainers: draw
  with `K.scr` (it respects carriers); zoom/pan a whole graphic with `K.zoomed({k, e, f}, fn)` (composes with a running iris/portal).
- streets: `street50(ctx, t, cam, look(v, hour), { v, gone, swing, alert, fade(i), people, walk, clock, hl(i), near, focus, … })`, returns
  `{ yours, across, mid, clock, swing }` for carriers. Ink ghosts / strikes / wipes: copy `wipeClip`, `wipeBar`, `strike` from c01 (or import them
  once someone exports them to the kit).
- the cylinder: `Y.cylinder(ctx, t, x, y, r, { rot, spd, loaded, hidden, lit[6], mark[6], tilt, glow })`, chapter spin `Y.spin(t, t0, { from, turns })`,
  positions `Y.chamberAt(…)` (iris through a chamber), `Y.clockToCyl` (T.08 reverse: run u 1 → 0), `Y.revolverTop` (O.15, end screen only).
- the HUD (`scenes/hud.mjs`) already holds YEAR / PLACE / SUB / WAYS_AT / SHOW for the whole film; append `HIDE` ranges for big titles over the stamp.
- new kit pieces go into the shared libs only as **new exported functions** (no changes to existing signatures); name them in your hand-off.

## 3a · 2050 look (binding, MOTION §3a) and the street50 API (changed 2.12., backward compatible)
Every 2050 street (all variants except `today`) is now automatically: dark empty windows with blinds (`darkHouse`), colder materials (`look`),
and graded (desaturated + cold) behind the focus plane (`GRADE[v]`). New options: `o.grade` ({desat, cold, tint} or `null` to switch off),
`o.post` ([[Z, fn(ctx, t)], …] machine light drawn AFTER the grade = full crimson; mind occlusion, draw only light that nothing near covers),
`o.mast` (the far crimson mast; default on in `empty`), `o.ajar` (house indices with the door ajar; default [6, 2] in `empty`), `o.decay`
(false = no cracks/leaf drifts in `empty`). New exports: `GRADE`, `darkHouse`, `mastBand`. Nothing removed or renamed. Consequences:
crimson drawn on the cards (machine: tower/fence/grid; dark: alert screens) is desaturated by .35 → if it must glow, put its light into `o.post`;
anything that must stay warm (the clock, you) belongs on FOCUS 1700 or later. No lit window in 2050, no broken or boarded windows, no ruins.

## 4 · Seams between chunks (agree through the Bau-Lead)
| seam | carrier |
|---|---|
| c01 → c02 (R.08, 45.0 s) | **pixel-identical:** c01's last shot is `drawTableCyl(ctx, t, T, R)` (exported from `scenes/c01.mjs`: felt ground, lamp pool, the cylinder at `CYL01` = screen centre, r 280, loaded chamber 0, rotation `cylRot(t, R, T)` = spin + idle). B1's first shot calls `drawTableCyl` for its first frames, then moves the cylinder (wrap in `K.zoomed`) and builds 1 IN 6 beside it. c01 ends with `out: { k: 'cut' }` = an invisible switch onto the same picture. |
| c02 → c03 (L.01) | chapter spin F.05 (cylinder) → iris through a chamber into the WAY 1 street |
| c03 → c04 (V.01) | the four-ways strip / barrier → chapter spin WAY 2 |
| c04 → c05 (K.01) | subscribe street → the HUD cylinder grows into the chapter spin WAY 3 |
| c05 → c06 (D.01) | the table → chapter spin WAY 4 |
| c06 → c07 (P.01) | WAY 4 graphic → the four ways compact → the cylinder |
| c07 → c08 (G.01) | the FEAR card / ad frame → Hinton's name card (plate grows out of it) |
| c08 → c09 (O.01) | the airplane board → THE CYLINDER full frame |
| c09 → c10 (T.01) | the table in lamplight → the stamp rolls 2050 → 2026 (HUD) → your bedroom window |

## 5 · Rules that fail a chunk
- Every sentence its own picture (a move inside the same picture never counts); every frame alive (drift, idle spin, breathing light);
  no crossfades, no fades, no hard cuts; every seam has a carrier (MOTION §7). One wow per chunk at most (marked * in shots.md), ≤ 2 hard accents per 30 s.
- **Never violence** (MOTION §2): no gun pointed at people or camera, no hand on it, no blood, no explosions/ruins/bodies (way 3 is restrained).
- Way 4 shows **no share and no say**, not "no job" (D.15–D.17). The people curve (MOTION §3): fewer people section by section, all back at O.03/T.03.
- Numbers exactly as `/mnt/project-files/scenario/film-79-worst-case/v2/recherche-roh.md` + `text-v2.md`; exact wording cards verbatim; source line on
  every EXPL with a number (`X.src`); dataviz colours RISK `#e0284f` / YOU `#ffb35c` / context `#6a74a8` on `#0b1238`; text never in a series colour.
- Nothing important below y 880 (subtitles), text ≥ 22 px and ≥ 1 s readable, Instrument Serif + Inter only, no faces, no robots (except the one
  struck pale-ink sign L.13), no AI images, no primitive 3D, no game look; figures move naturally (breathe, look, walk).
- Clips (MOTION §9): plate `clipPlate` from `scenes/clips.mjs` grows out of an object of your scene and returns into it; lower third
  NAME · ROLE · YEAR · ORIGINAL FOOTAGE (SOURCE); frames from `$F79CLIPS` (placeholder plate until the iMac cut lands; do not wait for it).

## 6 · Gates (per chunk, in this order)
1. Plan block at the top of your scene file (beats, carriers, wow) → 2. snapshots every 0.5 s + every seam
   (`node render.mjs --snap 45,45.5,… --dir /tmp/claude-0/f79v2/<chunk>/snap --scale .3`) → contact sheet, check it against the gates AND the
   script line by line → 3. 5-s test of your first shot at full quality → 4. full chunk render
   `SECS=cNN node --expose-gc render.mjs --out /tmp/claude-0/f79v2/<chunk>/<chunk>.mp4 --from <a> --to <b>` (≈ 120 ms/frame at 1080p) →
   5. `python3 tools/calm.py <mp4> --scale 1280:720` (0 cuts, mafd median ≤ .43), `python3 tools/smooth.py <mp4>` (0 flags; a pan over > 1/3 of
   the frame in < 1.5 s always flags), `ffmpeg -i <mp4> -vf freezedetect=n=0.001:d=0.5 -f null -` (none).
- Renders ONLY under `/tmp/claude-0/f79v2/`, never into the repo. Do not touch `audio/` (the audio agent's). Commit only when the Bau-Lead asks.

## 7 · Hand-off (to the Bau-Lead)
Paths of the chunk render + contact sheet, measured calm/smooth/freeze numbers, explainer share of your chunk, new kit functions,
the carrier at each of your two seams, open points (facts you could not verify, rows you would change).

## 8 · c01 reference (2.12., real VO) and pitfalls
`/tmp/claude-0/f79v2/c01/c01.mp4` (0–45.5 s, 2nd pass with the 2050 look): 0 cuts · mafd median 0.47 (title 0.09, street 0.67, wow 0.74,
plan → cylinder 0.33: build at least this calm) · smooth 0 flags · 0 freezes. Pitfalls: `shadowBlur` at globalAlpha < ~.2 renders nearly opaque in
@napi-rs/canvas (use `K.carmGlow` / low-alpha gradient fills); a table/plan drawn at scale ~0 still draws its shadow (skip it below a threshold);
check that props you reveal later (the clock) are not in frame earlier (c01 tests the clock's projected position over time).
