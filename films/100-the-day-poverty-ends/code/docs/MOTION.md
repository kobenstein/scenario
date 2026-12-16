# Film 100 · "The Day Poverty Ends, in 2050" · MOTION plan (short, binding)

Skills (in this order, the first wins on conflict): `anthropic-skills:scenario-motion` · `world-class-motion-design` · `fluid-motion-design` ·
`motion-director-gates` · `dataviz` for every number. REGELN §13 + §14.3 / §14.5 · `stil/STIL-editorial-nacht.md`.
Shot list: `docs/shots.md` (from `tools/shots100.py`; one row = one sentence = one picture). Builders: `docs/BRIEF-builders.md`.

## 1 · Intent
A countdown that the whole world watches, and then the honest turn: today the counter is going the wrong way, the price is small, and five
concrete ways bring it to zero (FIND · PAY · FLOOR · LADDER · PEACE). Feeling at the end: *this is affordable, it is not automatic, and the
people who live it build it.* Explainer share on the real VO: **68.1 %** (§13.8, target 60–70 %; EXPL 374 s · MIX 140 s · SZENE 87 s ·
CLIP 35 s · WELT 16 s).

## 2 · Leitbild = THE ZERO RING over the village street (thumbnail A)
A West African village street at dawn: low houses with warm windows, palms, hills; over the hills an enormous golden RING OF LIGHT – the zero
of the counter; people at the end of the street with raised arms; small in the foreground, from behind: you in the yellow raincoat.
`K.village(ctx, t, { dawn, ring, crowd, lift, you, counter, ringSx })`, layout `K.VIL`. **Anchor only, 4 visits:**
1. **H.01–H.02** – the first picture of the film, frame 0 = the thumbnail (type 2050 / POVERTY ENDS). The ring narrows into a serif zero:
   it IS the last digit of the counter (pull into the market screen).
2. **3.17** – the turn of chapter 1: the counter falls inside the ring (call-back), its rim becomes a stream of money.
3. **10.01** – the pointe: the hook's question returns, the ring's rim splits into the five chapter arcs (THE BIG ANSWER).
4. **11.01–11.02** – the close: wider and warmer than the hook; inside the ring the counter lands on 0.

Between visits the ring never appears whole. Its descendants carry the film: **the counter** (digits, odometer), **the gold rule** under it,
**the coin and its sliver** (the price), **the plank of light** (the FLOOR) and the flat **ladder** standing on it, the **chapter signs**.

## 3 · The film's clock = THE WORLD COUNTER (people in extreme poverty)
Picture: `K.bigCounter` (serif digits on a gold rule) · HUD top right: `K.hudCounter`, values in `scenes/hud.mjs → COUNTER` (LEAD-owned,
complete). It shows **today's value (TODAY · 2026, 811,000,000)** or **a scenario year's value (SCENARIO · 2030 / 2035 / 2040 / 2050)**,
never a past year. A value change rolls the odometer (0.8 s). The HUD counter hides whenever the picture shows the counter big (2.01, 3.17,
5.12, 10.01, 11.01) and under every clip. Evidence from today is a TAG top left with a date (TOGO · 2020), not the counter.
Hook: the countdown runs 811,000,000 → 3 · 2 · 1 → 0 on every screen (scenario), then **H.10 snaps it back up** to TODAY's 811,000,000.

## 4 · Palette (never violate)
Night blue / indigo = the world · **gold** = the ring, the zero, money that arrives, the good direction, the ONE key word · **only you wear
yellow** (the raincoat) · **cyan** = AI, satellites, machine (a calm disc `K.machine`, never a robot, never an eye with a pupil) ·
**pale steel** = institutions, statistics, the world economy, TODAY · **amber edges** = danger (debt, cuts, flood, war) – **never red** ·
cream = type. Chapters: 1 FIND cyan · 2 PAY gold · 3 FLOOR cream-gold `#f3e2b8` · 4 LADDER steel `#c9d6ea` · 5 PEACE white-gold `#fff3dc`
(`K.CHAPTERS`). No logos (M-PESA / UPI / PIX / World Bank only as type), no flags (country = outline or name), no faces (upright
silhouettes), no AI images in the film (everything from code, §14.3). 1920×1080, 30 fps (§14.5).

## 5 · Motion DNA
- Flat editorial grain, 2.5D parallax (`K.view`, 3–5 planes), everything drifts a little, always (+ `cameraFloat` over the whole picture).
- **The counter is the beat**: digits roll like a mechanical odometer (`K.digits`), never jump-cut. Down = toward zero, gold; up = amber-free
  steel snap (H.10, the one hard accent of the hook).
- Numbers per dataviz: one hue per graphic, zero line, direct labels, source line bottom left (y ≤ 800), every number stands ≥ 1.5 s.
- Clips: full-frame shots `scenes/clips100.mjs` (ORIGINAL FOOTAGE · source tag, NAME · ROLE lower third); while no footage exists, the
  same slot shows a **quote card** (verified wording from vo-v3 / the audio agent's transcript, speaker + role lower third, QUOTE · source tag).
  A clip opens out of a 16:9 frame next to its name card (`openFn`) and pulls back into an object of the next picture (`clipShot … into`).
  **Audio-only clip** (C2 Blumenstock since 16.12.2026: his real voice from a podcast, no picture exists): the **speaker shot**. The 16:9
  frame of 5.03 folds flat into a gold line (`foldFn`, c05), his voice writes itself onto it from left to right while it is heard (loudness
  envelope of the cut, `audio/clips.json` "env"), a voice light at the write head swells with each syllable; the name card of 5.03 stays,
  tag AUDIO: THE BORGEN PROJECT PODCAST · 21 DEC 2025; out: the same pull into the price block.
- Chapter cards (§13.12) `K.chapterCard` at 3.01 / 4.01 / 5.01 / 6.01 / 9.01; the chapter strip under the tag counts along (HUD).
- One wow per chunk (`*` in shots.md): H.07 · 2.09 · 3.06 · 4.08 · 5.14 · 6.08 · 7.05 · 8.07 · 9.10 · 10.06 · 11.05.

## 6 · Carrier map (every chunk seam + the mid-roll cuts; inside a chunk: column "carrier → next" of shots.md)
| seam | row | carrier (from the picture before → the next) | type |
|---|---|---|---|
| leitbild → four screens | H.01 → H.03 | the ring narrows into the serif "0", a digit row slides in: the whole street shrinks into the market screen | pull |
| four screens → counter | H.03 → H.04 | push into the market screen's digits | portal |
| counter → market square | H.04 → H.05 | the graphic shrinks back into the big screen over the square | pull |
| ZERO → history | H.07 → H.08 | the ring's lower arc flattens into the line of human history | fn (morph) |
| history → TODAY | H.09 → H.10 | the hard accent inside one shot: the line drops away, 0 snaps up to 811,000,000 | in-shot |
| chart → price | H.11 → H.12 | the gold end point of the 2026→2030 line grows into the $1 coin | fn (match) |
| **c01 → c02** | H.14 → 2.01 | the gold rule under NOT AUTOMATIC. (`C01_RULE`) stays; the 2.01 counter rises onto it | fn (match) |
| c02 → c03 | 2.11 → 3.01 | the empty space under the hanging coin becomes the chapter card's field; the scan ring appears | fn |
| **MR 1** (cut) | 3.20 → 4.01 | the thick unlabelled money line at **y 560** → 4.01 the same line, same place, gets its label FAMILY | cut + rhyme |
| c04 → c05 | 4.13 → 5.01 | the dashed floor plank (subscribe beat) becomes the chapter card's plank sign | fn |
| c05 → c06 | 5.14 → 6.01 | the half bar (HALVED) tilts into the long falling line of 6.01 | fn |
| **MR 2** (cut) | 6.14 → 7.01 | the plank at **y 760** with the figure in the gap → 7.01 the plank alone, same place | cut + rhyme |
| c07 → c08 | 7.09 → 8.01 | the zero line of the Kenya bar becomes the plank with its blank price tag | fn |
| c08 → c09 | 8.13 → 9.01 | the forest's protection ring opens into the world map of the remaining dots | iris |
| **MR 3** (cut) | 9.07 → 9.08 | the counter's frame flickering on its last digits → the cyan disc in the counter's place (same centre) | cut + rhyme |
| c09 → c10 | 9.14 → 10.01 | the 3,250 lit dots rise into the ring (leitbild visit 3) | fn |
| c10 → c11 | 10.17 → 11.01 | the interest stream turned into planks glows into dawn: the leitbild street | fn |
| clips | C1–C4 | open from the 16:9 frame beside the name card (`openFn`), pull back into the next picture's object (`clipShot … into`) | open / pull |

Hard cuts: exactly the three mid-roll points (0.28 per minute, §13: ≤ ~1/min), each on a rhyming shape at the same position.

## 7 · Nicht wiederholen (REGELN §9.4 / §13.7; full list: docs/shots.md §4)
- **#95**: no road to a sunrise, no year counter, no levers, no hanging price tags / bill, no kitchen table from the side, no council or parliament.
- **#79**: no walk through a night street, no ladder IN a street (our ladder is a flat diagram on the floor plank, chapter 4 only).
- **#74**: no village well, no market stalls, no solar village (the village street exists only as the leitbild, 4 visits).
- **#81** no doors / door counter · **#90** no booth or ballot box · **#103** no arm of light, no loop · **#88/#89/#96/#97/#99/#102** no
  dividend cheque, no IMF sum, no Bolivia.
- Channel: no clock face, no monolith, no giant hand, no eye as main object, no globe with flags, no robots / brains / circuit boards /
  matrix code, no screenshots (rebuilt plates), no faces, no red.

## 8 · Gates (before every report)
Contact sheet every 0.5–0.9 s + every boundary, LOOKED at · `tools/calm.py`, `tools/smooth.py`, ffmpeg freezedetect, `tools/seam.mjs` ·
§13.14 picture check: figures upright, no overlapping labels or paths, palette strict, nothing important below y 860 (subtitles), HUD zones
free (tag top left x < 1160, y < 140 incl. the chapter strip; counter top right x > 1500, y < 170) · the picture shows what the sentence says
(§13.1) · numbers only in the corrected wording of `ampelseite.md` / `faktencheck.md` · no past year in minute 1 · END ≈ 15 s calm, thirds free.
