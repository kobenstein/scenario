# Film 79 v2 · "Your Life in 2050 If We Get AI Wrong" · motion bible · as of 2026-12-02

Release Wed 9 Dec. v1 (the comfortable dystopia, "not needed") is replaced: v2 shows the **honest worst case = a world without us**,
framed as **Russian roulette: one bullet, six chambers** (≈ 17 %, right at the researchers' 18 % average). Four ways the one bullet could
hit (loss of control · bioweapon · race and war · the slow slide), who holds the revolver, the way out ("The gun is on the table. Nobody
has pulled the trigger yet."), end on today's living street + the teaser of #74. Script: `/mnt/project-files/scenario/film-79-worst-case/v2/vo-v2.txt`
(+ the t03 edit: "First, look at the odds." / "How could one chance in six…"). Real VO: `audio/timing.json` (654.2 s).
Skills for everyone who animates: scenario-motion (wins on conflict) · world-class-motion-design · fluid-motion-design · motion-director-gates · dataviz.
v1 docs and scenes: `ref79v1/` (reference only, do not run, do not repeat its pictures).

## 1 · Intent and the one line
*A cold, quiet film that makes one number felt: one in six. Scenes carry the feeling (the empty street), graphics carry the understanding
(every number, every quote, every source on screen). Never violence: the revolver is a diagram.* Mood: hushed · exact · unafraid.

## 2 · The through-line: THE REVOLVER CYLINDER (`lib/f79_cyl.mjs`)
- Born in the hook out of **your old brass alarm clock lying in the road** (`clockToCyl`, R.04): bells fold in, ticks gather into six
  chambers, the hands shrink into the pin. It dies back into the clock on your nightstand (T.08, the reverse morph). Clock = cylinder = time.
- **Six chambers, ONE bullet** (seen from behind: dark case, cold-crimson primer = the only crimson accent). Five empty chambers light **amber**
  in the way out (O.02: the likelier ending, a street with you on it).
- **Film clock and chapter marker:** it spins between sections (`spin()`: anticipation back-turn, fast start with smear, long settle onto a
  60° detent with click overshoot, idle drift, never fully still). Chapter spins F.05 · V.01 · K.01 · D.01 also turn the small HUD cylinder.
  It does **not** advance one chamber per way (text-v2: it spins through).
- **Never violence:** no hand on it, no barrel pointed at anyone or at the camera, no blood, no muzzle flash, no shot sound. The whole
  revolver appears ONCE, lying on the table, pointing sideways at nobody (`revolverTop`, O.15 + end screen). The trigger is a plain switch (O.06).

## 3 · The anchor: YOUR STREET (the #74 street, `lib/f79_street50.mjs`), 4 anchors only (REGELN §13.2a)
H.01 hook (2050, empty) · S.01 subscribe 1 (the street with its people) · O.03 the likelier ending through an amber chamber · T.03 today, alive.
Every other street shot is a **way-street** with its own composition (never the hook framing):
| variant | way | picture | never |
|---|---|---|---|
| `empty` | hook | intact, nobody, no car, no voice, no light; dark empty windows, blinds half down, your door and one more ajar, a few cracks with grass, leaf drifts at the kerb; a far machine mast with a crimson band on the horizon; the brass clock on the centre line (stopped at 7:00) = the only warm object | broken or boarded windows (the script: "Nothing here is broken") |
| `machine` | 1 loss of control | houses taken down to footings and studs by flat gantry machines, the fence and the tower moved into the street, ONE streetlight lit on the machine's grid (crimson cable); your yellow door the last thing standing | robots, bodies, fire |
| `overgrown` | 2 bioweapon | everything standing and empty, grass through the asphalt, vines, a swing moving in the wind | germ close-ups, hazmat, sick people |
| `dark` | 3 race and war | night, a dark city skyline, every window dark, red ALERT screens, the launch-on-glitch diagram | explosions, ruins, missiles, mushroom clouds |
| `fading` | 4 slow slide | noon, everything works (cars with crates), the 12 residents fade out ONE BY ONE (present → pale outline → nothing) | "no job" imagery: the point is **no share and no say** (D.17) |
| `today` | end | 2026 morning, parked cars, warm windows, people, a little warmer (solution part) | – |
### 3a · 2050 LOOK RULES (binding for every 2050 street; coordinator review 2.12.: v1 "doesn't look like a worst case")
1. **No lit window, ever** (2050): every window dark, empty glass, no reflection, a cold rim; some blinds left half down (`darkHouse`, automatic in `street50`).
2. **Cold and desaturated night:** `look(v)` drains materials toward cold grey, and the **GRADE** (`GRADE[v]`, a saturation + cold-multiply pass at Z 2100,
   behind FOCUS 1700) desaturates every card behind the focus plane: empty .62/.42 (strongest) · overgrown .45 · fading .5 · machine/dark .35. `today` = none.
3. **Crimson only from machine sources** (the far mast, the tower, the grid lamp and its cable, alert screens). Machine light that must stay fully
   saturated goes into `o.post` (drawn after the grade) or is the mast (`o.mast`). Nothing human is crimson.
4. **First decay, never destruction:** cracks with grass, leaf drifts, a door ajar (`o.ajar`), dead lamps, grass at the kerb. No broken glass, no boarded
   windows, no ruins, no bodies (non-violent; the hook's own line is "Nothing here is broken").
5. **The warm object is alone:** in the hook only the brass alarm clock is warm (leaves and your door are drained by the grade). Way streets: the
   amber of you/your seat only where the shot list puts you.
6. **Emptiness and stillness:** few, slow camera moves; a beat is delivered by light, a ghost or a wipe, not by re-framing (c01 street: 1 pull for two sentences).

**People curve:** crowds and lit seats early → one person → empty seats → fading; the residents' row (`X.residents`) and the table seats
(`X.table`) turn into pale outlines section by section; everyone returns at O.03 and T.03.

## 4 · Motion DNA (calm × precise, editorial night)
| dial | choice |
|---|---|
| Energy | calm: glides 2–4 s, breathing holds; accents ≤ 2 per 30 s (a strike, the clock push, the bullet click, a chapter spin); ≥ 0.8 s hold after each |
| Easing | camera `sineIO`, transitions/whips `quartIO`, entrances `expoOut`/`rise`, exits `expoIn`; linear only for rotation, drift, conveyor things |
| Space | street = 2.5D cards (sky 40000 · 16000 · 7000 · 4200 · 2600 · FOCUS 1700 · fore 1150), `camK` drift + `cameraFloat`; explainers on the night ground (`K.dusk`) or on the table felt, zoom/pan via `K.zoomed` (composes with carriers) |
| Light | ONE hero light per picture: the brass clock (hook), the bullet primer (cylinder), a lamp pool on the table, an alert screen (way 3), your amber seat |
| Colour | night ground `#060a24`–`#121a4c` · **crimson** `CARM` (`#e0284f`, hot `#ff4d6d`) = risk / machine / the bullet · **amber** `#ffb35c` = you, the human, the empty chambers · pale ink `#b8c4f0` = what is NOT (ghosts, wiped off) · cream `#f3efe2` type |
| Type | Instrument Serif for years, numbers, big words; Inter 600 caps ≥ 22 px for labels and sources; kinetic on the spoken word (±2 frames) |
| Ink ghost (MIX) | pale-ink line drawing of what is not / no longer (v1's hard life, the residents, a car, a voice, cracks, a war declaration); struck in crimson and/or wiped off by a moving pale edge (`wipeClip` + `wipeBar` in `scenes/c01.mjs`) |
| Finish | `PRINT79` grain 12, floor 3, vignette .5; grain never over type |

## 5 · Number graphics (dataviz, validated 2.12. on surface `#0b1238`, `lib/f79_x2.mjs`)
- Series colours: **RISK crimson `#e0284f`** vs **YOU amber `#ffb35c`**: CVD ΔE 23.2, passes normal and all CVD checks. Context neutral
  `#6a74a8` is not a series (always direct-labelled; it fails the categorical band check by design). Text never wears a series colour.
- One axis, thin marks, rounded 4 px ends, direct labels, every number with its **source line** (`X.src`, bottom left above y 880).
- Pieces: `plan` (your street from above = the stake) · `table` (players' end, 12 residents' seats, you, the ASKED? box) · `scale100`
  (0–100 % with marks, stacked labels) · `board` (the p(doom) board: name · number · exact wording · source · year) · `fourWays` ·
  `ladder` (each needs less to go wrong) · `waffle` (77 % poll) · `residents` · `quote` (exact wording card) · `nameCard`.
- Required explainers (all in docs/shots.md): p(doom) board with names + exact wording (R.11) · survey **AVERAGE 18 % · MEDIAN 10 % ·
  NO TIMEFRAME ASKED** (R.15–R.17, text-v2) · the 94 % virologist test (V.03) · system-card wording (V.04) · UN quote (K.03) · Duvenaud
  et al. wording (D.13) · Anthropic wording (P.11) · LeCun "zero concerns" (G.09) · the critic (G.10) · the airplane test (G.15–G.19) ·
  82/18 (O.04) · 77 % Quinnipiac (O.11) · six weeks (O.12) · EU fines (O.13). Years on evidence = the real year (2025/2026), never 2050.

## 6 · Light rules
1. The crimson never goes out and never flickers out; it breathes. 2. In 2050 no human light anywhere (no lamp, no window) until O.03.
3. The bullet primer is never brighter than your amber seat in a frame where you are the subject. 4. Every threatening picture has a
counterpart in its section (a barrier drawn across a way, a filter, a letter, the talks, the five amber chambers).

## 7 · Carriers (no crossfades, no fades, no hard cuts; REGELN ≤ ~1 per minute, we plan 0)
iris (a round thing: the clock face, a chamber, the primer, a window light) · portal (a window, a door, a screen, a stage frame) ·
morph (clock ↔ cylinder) · graphic out of the scene (the road line becomes a scale, the table becomes the board) · lens sweep · the
cylinder spin itself (chapter seams). The HUD stays across every seam. Carriers per row: docs/shots.md column "carrier → next".

## 8 · HUD (`scenes/hud.mjs`, persistent, top left)
Scenario stamp `2050 · YOUR STREET` (year Instrument Serif 46 px, place Inter caps): handed over pixel-identically by c01's big 2050 (H.03);
sub-line `MONDAY · 7:00 AM` from H.08. Hidden R.01–F.05 (the big cylinder is on screen), shown F.05–P.01 with the small HUD cylinder +
`WAY n · NAME` (spins on each chapter row), hidden P.01–T.01, back at T.01 rolling 2050 → **2026** (`TODAY · YOUR STREET`) and at Z.01
→ 2050 (`THE OTHER 2050 · FILM #74`). Always hidden over clips and the end screen. Lines exit by sinking into their mask. Builders append to
`HIDE` (a big title over the stamp) and never draw a second stamp.

## 9 · Clips (ORIGINAL FOOTAGE, `scenes/clips.mjs`, `audio/clips.json`)
C1 Stuart Russell (UC Berkeley · 2025 · The Diary of a CEO) after R.20 · C2 Paul Christiano (AI safety researcher · 2026 · The Hinton
Lectures) after L.16 · C4 David Duvenaud (University of Toronto · 2025 · 80,000 Hours) after D.09 · C6 Elon Musk (CEO, xAI · 2025 · Grok 4
launch livestream) after P.06 · C3 Geoffrey Hinton (Nobel laureate in physics · 2025 · The Diary of a CEO) after G.01.
Plate `CLIP_RECT` (320,132,1280×720), grows out of an object of the scene (a name card, a lecture-hall screen, a livestream frame) and
returns into it; lower third **NAME · ROLE · YEAR · ORIGINAL FOOTAGE (SOURCE)**; quotes only as heard (clips.json). Frames:
`$F79CLIPS/<id>/f00001.jpg …` (default `/tmp/claude-0/f79v2/clips/`); until the iMac cuts land, a placeholder plate with the transcript.

## 10 · Frame safety
Nothing important below y 880 (subtitles) · text ≥ 22 px, readable ≥ 1 s · numbers exactly as in recherche-roh.md / text-v2.md (⚑ items
re-checked at the iMac before master) · one hero per frame, ≤ 2 movements at once · **end screen** (END, last 15 s, 639.2–654.2):
the table at night from above, the revolver lying still, centre only (x 760–1160); left and right thirds calm night, no type, no HUD.

## 11 · Do not repeat
docs/shots.md §4 (v1 of #79 included: the kitchen, the hallway counter NOT NEEDED, the BALANCE 0 car, the bench, the grandson, the
timeline with the ring). #74 only as a quote (D.16, Z.01–Z.13).

## 12 · Gates per chunk (motion-director-gates)
Snapshots every ~0.5 s + every seam (`node render.mjs --snap … --dir /tmp/claude-0/f79v2/<chunk>/snap --scale .3`), contact sheet against
the gates AND the script (does every picture show the sentence?), then `SECS=cNN node --expose-gc render.mjs --out /tmp/claude-0/f79v2/<chunk>/cNN.mp4 --from A --to B`,
`python3 tools/calm.py <mp4> --scale 1280:720` (cuts 0; mafd median target ≤ .43, explainers usually .2–.4), `python3 tools/smooth.py <mp4>` (0 flags),
`ffmpeg -i <mp4> -vf freezedetect=n=0.001:d=0.5 -f null -` (0 freezes). Renders only to `/tmp/claude-0/f79v2/`, never into the repo.
**c01 reference (2.12., 2nd pass with the 2050 look, real VO timing, 0–45.5 s, 1080p):** 0 cuts · mafd median **0.47** at 720p (title 0.09 ·
staccato street H.05–H.11 0.67 · wow push/rise 0.74 · plan → table → cylinder 0.33) · smooth 0 flags · 0 freezes · the clock is out of frame until the
H.12 push (checked by projecting it over time). The street beats are 1.0–1.2 s sentences: H.06+H.07 share one slow pull, the beats are light/ghosts/wipes.
