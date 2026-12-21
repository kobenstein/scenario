# Film 115 · Motion plan (picture)

Engine and look: film #103 (#95): Canvas 2D, editorial grain, kit `lib/f115_kit.mjs` (on `f103_kit` → `f95_kit` → `base_kit` → `f10_editorial`).
Rows: `docs/shots.md` (one row = one sentence = one picture; `tools/shots115.py`, picture column read out of the scenes by `tools/beats115.mjs`).
147 shots in `scenes/c01.mjs … c07.mjs`, clip slots in `scenes/clips115.mjs`, HUD (source tag top left, lock HUD top right) in `scenes/hud.mjs`.

**Explainer share on the real VO: 77.3 %** (target 60–70 %, REGELN §13.2): over target. The film is mostly numbers, quotes, catalog
entries and mechanisms (§13.3 puts all of them in Erklärgrafik). Next rebuild, if wanted: lists and quote cards as MIX on the laptop screen in
the room (as 6.05 / 6.15 already are): 4.32, 4.39, 5.43, 1.20, 3.36–3.41, 6.25, 6.30, and the quote cards 4.26, 4.29, 4.31, 5.14, 5.33, 5.45, 6.36.

**Through-lines:**
- The leitbild (thumbnail A): the gold exponential curve over the night city, six model dots, MODEL 7 at the top, you tiny on a roof (yellow
  coat). As an anchor only: hook (H.01, H.14), the turn "Remember the curve?" (2.37 → the paper's chart 2.38, ~50×), 3.51, the close (6.39).
  The chart (H.07, 2.38, 2.46) is the same picture as data: six bars Opus 5 · Mythos 5.1 · Opus 5.5 · Mythos 5.2 · Model 4 · Model 7.
- The four locks: one door with four padlocks (1 TITLE · 2 TIME · 3 TOOLS · 4 LAB) opens lock by lock at the section starts (H.32, 1.58,
  2.01, 2.69, 3.01, 3.48, 3.74, 4.01, 4.43, 5.09, 6.27); the lock HUD top right (LOCK n OF 4) keeps the count (hidden over the city shots).
  The close: the door stands open (6.50), you walk into the light; END = the open door, calm, no text.

**Colour code:** gold = numbers, the curve, catalog entries · cyan = machines and agents (disc heads, rings, never a face) · amber = people,
questions, failures (no red) · cream = paper · yellow coat = you only.

**Chunks and carriers** (every boundary has a carrier: portal / pull / iris / slide / fn; hard cuts only after the six mid-roll questions):
| chunk | rows | shots |
|---|---|---|
| c01 | H.01–H.38 | city curve ~200 → DNA → Model 7 in the glass case → chart (the curve, ~50×) → title over the city → archive → amateurs → your room → sky/candidate → question → door, four locks |
| c02 | 1.03–1.68 | lock 1 TITLE: doctorate? → Pavel Rabtsevich (agents, 126,000+ stars, the candidate, 1 year ≈ 3 days, his doubt, his rule) → **MR1 cut** → "the research was mine" → 1975 sausage conjecture → 116-page proof → Bloom → the Maya site → lock 1 opens → three habits → **MR2 cut** |
| c03 | 2.01–2.77 | lock 2 TIME: one gene = a PhD (C1) → agents → 2,000,000+ leads → the catalog (270, ~200 after the switch) → a handful a year → mornings (C3) → the chart again (Model 7 at the top) → 1 machine ≈ 2 months vs 100 in a day → proof abundance (C11) → lock 2 opens → **MR3 cut** |
| c04 | 3.01–3.82 | lock 3 TOOLS: data and tools → catalog entries, the first lab tests → the machines wander (C2) → luck becomes routine → lock 3 opens → glass case: very few outside scientists → four lab tests, inside the company → **MR4 cut** |
| c05 | 4.01–4.44 | lock 4 LAB: different lock → test · repeat · publish → C4 → the honest count (266 untested, 4 tested) → the lab sets the pace → who gains (Shipman, Amodei, the stock debut, CNN) → read the terms → what the evidence says → **MR5 cut** |
| c06 | 5.01–5.48 | checking is the new gold → who draws the map → three things: 1 independent testing money (Tao's pile, C12) · 2 publish failures · 3 tools that belong to more than one company → what should change → **MR6 cut** |
| c07 | 6.01–END | the long line of volunteers → tonight from your living room (laptop screen lists) → a question of your own → guess → test → discovery → who holds the key → Sudre → the city curve (the close, subscribe) → pinned comment → the open door, END |

**Mid-rolls:** the question shot (`questionShot`, scenes/common.mjs) ends with `out: CUT`; the next shot starts on the cut (`pre: mrPre(id, i)`).
**End screen:** the last 15 s (timing `end_screen`) = the open door, slow light, no type, nothing in the end-screen areas.
**Subtitles:** not in the picture (the final mux burns them in); the bottom 18 % (y > 880) carries no type.

**Clip variants:** the audio agent keeps one variant per slot (C1 C3 C11 C2 C4 C12). ERSATZ (today): rows C1e … = quote cards (speaker, role,
source, the verified quote word by word while the narrator reads it). CLIP: `kind: "clip"` in the timing → the lead-in name card and a full-frame
clip shot (frames from `$F115CLIPS/<id>/` or `/tmp/f115/clipframes/<id>/`, tag ORIGINAL FOOTAGE · SOURCE, lower third NAME · ROLE); without
frames a quote plate stands in. Everything after a slot moves with the timing.

**Timing:** all anchors are row ids and phrases (`s.r`, `s.w`, element `at`), never seconds; a phrase the VO spells differently falls back
inside its shot with a warning (`[film] phrase not found`).

**Nicht wiederholen (found in review):**
- An element's `u` is 0 → 1 over `d` seconds (default .55): a slow build inside an FN needs `{ d: … }`, never `clamp(u * .4)` (it stops at 40 %).
- Text that replaces text at the same place: the new one waits for the old one's fade (`at: [row, .45]`), no crossfade of two lines.
- Numbers appear as said: no count-up through values the VO never says.
- People are amber icons, never a cyan disc; machines are discs, never a face.
- `grid` colours go through `colFn`; `pages` takes n 0..1; grid x/y are the top-left corner.
- The lock HUD stays off over the city shots (the curve runs through the top right).
- The figure (`you`, du/figure) ignores `o.a`: fade it through `globalAlpha` (`youA` in the kit), else it pops on and off.
- Door close-ups: `LOCKCAM` (z ≤ 1.5) keeps all four lock labels between y ~140 and 860, clear of the HUD and the subtitle band.
- A camera push toward a point high in the frame drops the lower lines into the subtitle band (1.37, 1.51, 2.32 were there): run
  `tools/textcheck.mjs` over the film after any camera or layout change, it maps every text box through the camera.
- Random positions per step: `prng(k)` with consecutive seeds gives nearly the same first value (the sky scan reticles stood still in
  one column at the left edge). Use `hash01(n)` from the kit.
- No year or number the VO does not say: "published the year before" stays words, not 2025.
