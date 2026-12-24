## Independent motion critic (Opus) · c12–c16 · 24.12.2026

Own dense contact sheets (0.5 s step over 612–1044.5 s, plus dense sheets of every weak spot and of all 24 seams, 30 fps), probe frames of
the carriers, `tools/seam.mjs` on every seam of c12–c16, `smooth.py` / `calm.py` on a 960×540 preview of 612–1044.5 s (4 parts).
B3's self-critique grades were not taken over. Revised spots: `/mnt/project-files/scenario/film-117-aging/bild/kritik-c12-c16.jpg`.
Kit change (additive): `K.sayAll(ctx, t, list, gap)` sorts a shot's echoes by `a` and clamps each `b` to the next `a − gap`; all
consecutive `K.say` runs in c12–c16 now use it, so two echoes never stand on top of each other.

| chunk | before | after | what was wrong → what changed |
|---|---|---|---|
| c12 | 7 | 8 | 5.05 many small beats: printout rows 42 px / labels 17 → bigger, stop labels 28, 2026 stamp 54, people 236, EARLY READINGS ruler 400 px with captions, jar 200, bike kid 330. The truck to the tall body showed an empty frame → the body arrives earlier and the child stays over the truck; the hand slid under "Then something" → it leaves before that echo. Nine scans: cards 260×146 (were tiny), camera to z 2.5, labels 15–26, 1-YEAR strip; the scene caption NO COMPARISON GROUP sat on the strip and doubled the echo → removed. The first winter echo peeked past the pull lens → rises once the window is open. |
| c13 | 7 | 8 | muscle zoom too fast → camE keys slower (tMus+.25 · max(t22+2.4, tRem−1.2)); 5.24 mirror list small → camF z 1.28, the list stays large; WHICH \| WHEN empty → words 132 px, 2×2 icons (eyes/skin/thymus/muscle) under WHICH, a dashed time line with ticks and a gold "?" under WHEN, calendar sheet NOT TODAY 34, RENTOSERTIB 26; dust stays alive to the end. Rest: the winter → muscle portal is a fine-stripe texture (smooth LURCH 687.5–688.7), one move. |
| c14 | 6.5 | 8 | age axis 20 s too empty → ticks 30/labels 26, you at AGE 50 · TODAY, future-you at the band of 60 (gold rim) and of 73, bands 48 px, texts under the axis (A REALISTIC RANGE / NOT A PROMISE · ≈ 10 YEARS · IF THE TRIALS HOLD, FURTHER OUT / LATE 60s – 70s 30–34), eye/lung icons 80, REVERSE AGING 34; pipeline lane 84, bars 60, labels 26–28, walker 150; office: big empty wall → framed body chart, certificate, plant; printout rows 44, LIVER +9 YEARS 36. MR5 → c15 popped (Δ 6.6) → background, point and halo matched, echo leaves before the cut (re-check max Δ 2.93, no POP). |
| c15 | 6 | 8 | empty frames / small proof cards → K1 crowd 196–238, critic 262 with a camera push (z 1.6) and crowd dimming, THE SCIENCE ✓ / SELLING IT BEFORE IT WORKS ✗ at 38 px with icons 64 (now gone before the kits fly in – they overlapped), kits 236, ORDER ONLINE 34; K2 ruler 1000 px, dots 16, 6.16 tags stacked (46 px steps, no crowding), envelope chain nodes 78 px; K3 crack: each half now clips only its own part (the glass showed twice), runners, FALSE DREAM leaves before the glass rises; K4 verdict rings 96, compass 266, proof cards 310×430, BAR 22 px, −10 at 90 px. |
| c16 | 7.5 | 8.5 | morning shot almost only sky → one continuous camera (tilt up from the hands, then pan to the reading) over a skyline (26 buildings, no gaps), tilt/pan carriers instead of dissolves; PAST 40 box and bars bigger. Portal card → Simon's page did not land → the window grows to full frame, then the page eases exactly onto its rest place (land from s.a+.7), first echo s.a+1.8. Simon (S.14): name 100 px, LIFE UNLIMITED 50, YOUTUBE CHANNEL 28, the line "sorts what works from what only sounds good", held calm until "begin there" (S.15). Reflection read as light only → a cool backlit glass, the figure drawn in the glass (du, alpha .88, rim → gold). **S.29 "you turn half towards us"** vs. the back-figure plate: solved without a new plate – camera eases in (+0.07 z) toward you and a warm light cone falls from the hand down toward the viewer, a glow on the figure and a pool on the ground; nobody turns. SUBSCRIBE 400×90 / 32 px, course lines 26 px. End frame 15 s, left sky empty for the 2 end-screen elements. |

Seams (all 24 of c12–c16, `tools/seam.mjs --half .6`): no BLACK. POP at 815.90 (MR5) fixed (now max Δ 2.93). FAST only on the carriers
themselves (627.1, 667.6, 683.37, 687.0, 701.4, 858.2, 873.9, 964.9, 987.57 – each one move; 683.37 re-checked after the echo change).
FROZEN only in holds between grain refreshes (740.37–740.53, 815.4–815.97; same precedent as c01–c11). 919.30 crack checked by eye: no double glass.
MR4 612.41 and the C6 edges 725.75 / 739.53 have no flags.

smooth.py on the 960×540 preview (612–721 / 721–830 / 830–938 / 938–1044.5): no frozen runs; one POP 888.5 (Δ 2.4, small); LURCH only on
carriers: 627.3, 667.7–668.0, 683.4–683.8 (pull), 687.5–688.7 (portal into the muscle stripes), 858.2–858.8 / 873.9–874.5 (C14 in/out),
965.2 (card → page), 976.2–976.4, 987.8–988.3. The three last fixes (650 hand/child, 680–684 caption/echo, 845 panel/kits) came after the
preview: re-rendered 645–656 / 678–687 / 842–850 → 0 flags / LURCH only on the 683.4 pull / 0 flags.
calm (`--scale 1280:720`): 612–721 s 0 cuts, mafd median **0.56** (p90 2.35) · 721–830 s 0 cuts, 0.29 · 830–938 s 0 cuts, 0.25 · 938–1044.5 s
0 cuts, 0.34. Hard cuts 0/min. The first part is above Grow Forever (0.43): hot spots are the 5.05 camera truck + rise (642–652, 0.93–1.0),
the push into the nine scans and the pull into winter (677–687, 1.25–1.37) and the muscle portal's stripe texture (687–692, 2.97) – all
single camera moves on carriers, no extra elements. Compare again on the 720p/1080p render.

Motion-Kritik ✓ (unabhängig, Note 8) c12 · Motion-Kritik ✓ (unabhängig, Note 8) c13 · Motion-Kritik ✓ (unabhängig, Note 8) c14 ·
Motion-Kritik ✓ (unabhängig, Note 8) c15 · Motion-Kritik ✓ (unabhängig, Note 8.5) c16.
C14 source label unified: lower third (`scenes/clips117.mjs`) and HUD tag both say MATT KAEBERLEIN · OPTISPAN PODCAST · 11 MARCH 2025
(= clips-kandidaten.json "Optispan, 11.3.2025"); docs/pictures.tsv and docs/shots.md follow.
Still open (not motion code): the real C14 cut is 24.0 s, the timing still has the 15–16 s placeholder (rows after 6.06 shift, c15 must be
looked at again then); `audio/clips_cfg.json` still says lower_third "OPTISPAN · MARCH 2025" (sound agent's file; overridden by `o.lower`, but it
should match); C6 (audio-only) timing.


## Independent motion critic (Opus) · c01–c11 · 24.12.2026

Own contact sheets (0.5 s step over 0–612 s, plus dense sheets of every weak spot and of all 42 seams, 30 fps), probe clips of the carriers,
a text-overlap scan (bounding boxes of every echo per frame: CROP off-frame, OVER two texts on top of each other) and `tools/seam.mjs` on
every seam of c01–c11. Self-critique grades were not taken over. Revised spots: `/mnt/project-files/scenario/film-117-aging/bild/kritik-c01-c11.jpg`.

| chunk | before | after | what was wrong → what changed |
|---|---|---|---|
| c01 | 8.5 | 8.5 | strong (frame 0 = plate, the press, the iris). The iris at 8.4–8.65 is fast but reads as one move (seam FAST, no jump). Unchanged. |
| c02 | 7.5 | 8.5 | mirror glass empty during the note push → `mirrorIn()`: glass, lamp pool, dawn shaft, her reflection (fades at t9). Echo overlap 27.2 s ("What the mirror" over "Everything they knew") → b clamped. |
| c03 | 7.5 | 8.5 | "?" small and astride the gold frame → QF [870, 528, 182]; crossfade into c04 (a Blende!) → fn carrier: push into the "?" and a growing circle opens c04. |
| c04 | 7.5 | 8 | fog pane was a hard sliding slab → 150 soft clouds fill behind a moving front; LABWIN fitted. Rest: top of the street frames still a little empty. |
| c05 | 7 | 8 | echo overlaps 176.5 / 179.5 ("Now flip it" / "Organs" / "Less than half") → clamped; lab window of 2.21 small → WIN [830, 248, 740, 416], round window/iris carrier to (722, 450, 50). Rest: 2.19–2.20 still fairly full. |
| c06 | 7 | 8 | the iris from c05 opened onto a near-black frame (199.0) → the window's amber light carries in as a warm disc + fundus that hands over to the real fundus; echo overlap 200.5 → clamped; optician ghost at 7 % under the C7 plate → night overlay; GAP ruler: 6-year gap was 55 px → ruler 40–80, numbers 28, GAP + 6 at 32. |
| c07 | 7.5 | 8 | "Worn out / stays worn out" slid off the left edge in the camera truck (x0 ≈ −59) → drawn in screen space; S14 zoom: neighbouring rooms' bright fans crowded the text → vignette around the central room, text side darker. Rest: 3.08 holds one fan for 18 s (alive, but long). |
| c08 | 7 | 8 | echo overlaps 321.5 ("In mice"/"Marks scrambled"), 363.8 ("Both directions"/"their own drift"), 378 (Simon card/"Did it feel?") → clamped / card leaves earlier; notebook empty ~5 s → "Self-test log · week 1" writes itself while Simon is introduced. Rest: S26 bottom row (icons + BEFORE/AFTER) small; C4 has an internal cut 0.33 s after the portal (343.37, mice B-roll → Sinclair; seam POP Δ116) – fix in the clip in-point, not in code. |
| c09 | 7 | 8 | Kyoto dark, figure small, figure popped in → more moonlight, figure 172 (fades in), CLINIC/LAB 20; S40 (23 s) small and empty, the tuning hand ran through "Tuned by hand" → panel .7 at y 500, timeline 2006 at x 880 (right of the text column; the hand now stays out of the text), dots/flasks/years larger, 2025 label dropped (collided with 2026), first echo earlier (2 s empty start). C3 still the 16 s placeholder. |
| c10 | 7.5 | 8 | S18 at 4.23: five groups at once → printout, machines and molecule step back to ~35 % when THOUSANDS arrives; THOUSANDS / FIRST GUESS / ONE YEAR 20–22 px. |
| c11 | 7.5 | 8 | CTA beat "Subscribe" is 0.55 s of voice (1.4 s echo) → the pressed SUBSCRIBED button stays small above the sketchbook through 4.28–4.29 (CTA reads ~6 s). Rest: pinned-comment line 26 px. |

Seams (all 42 of c01–c11, `tools/seam.mjs --half .6`): no BLACK. Flags left on purpose: 268.70 (2.36 → 3.01, MR2 match cut bar → bolt, after a 0.6 s hold),
478.50 (3.53 → 4.01, MR3 match), 343.37 (inside the C4 footage, see c08). FROZEN pairs of 2 frames at 109.7 / 254.9 / 471.9 are hold ends, not freezes.

smooth.py / calm.py on a 960×540 preview of 0–612.4 s (4 parts, rendered before the last c05 fix): no frozen runs; POPs only at 268.7 and 478.5
(the MR2/MR3 match cuts, on purpose), 364.3 / 453.2 / 109.9 (Δ 3.6–4.3, small) and 132.3 / 133.2 – the printout fed one row in one frame, **fixed**
(rows now slide out; seam re-check max Δ 3.3). LURCH runs sit on the carriers (portals, page turns, 8.5 iris) and in the C4 footage (343.37, Δ 114).
calm (`--scale 1280:720`): 0–153 s 0 cuts, mafd median 0.50 · 153–306 s 1 cut (0.39/min), 0.48 · 306–459 s 1 cut, 0.36 · 459–612 s 0 cuts, 0.43.
Cuts far below Grow Forever (0.9/min); mafd median of the first two parts a little above 0.43 (a 540p preview upscaled – compare again on the
720p/1080p render).

Motion-Kritik ✓ (unabhängig, Note 8.5) c01 · Motion-Kritik ✓ (unabhängig, Note 8.5) c02 · Motion-Kritik ✓ (unabhängig, Note 8.5) c03 ·
Motion-Kritik ✓ (unabhängig, Note 8) c04 · Motion-Kritik ✓ (unabhängig, Note 8) c05 · Motion-Kritik ✓ (unabhängig, Note 8) c06 ·
Motion-Kritik ✓ (unabhängig, Note 8) c07 · Motion-Kritik ✓ (unabhängig, Note 8) c08 · Motion-Kritik ✓ (unabhängig, Note 8) c09 ·
Motion-Kritik ✓ (unabhängig, Note 8) c10 · Motion-Kritik ✓ (unabhängig, Note 8) c11.
Still open (not motion code): the real C3 cut (29.1 s instead of the 16 s placeholder) and the real C7 timing; C4 in-point (internal cut at 343.37).
c09 and c06 must be looked at again once C3/C7 are in.


## B3 · c12–c16 (5.01–S.33 + end screen, C6 + C14) · 24.12.2026

**This is a self-critique, not an independent one.** B3 had no sub-agent tool either, so no Opus critic was available. B3 graded its own work strictly against REGELN §9 / §13, MOTION.md (anchor S.25–S.33 + 15-s end screen) and the motion-director-gates. An independent critic (≥ 8/10, max. 3 rounds) is still needed before the render.

Checks run:
- Stills per chunk: /tmp/claude-0/f117/b3/c12…c16c. Key-frame sheet: /mnt/project-files/scenario/film-117-aging/bild/b3-kontakt.jpg.
- `tools/seam.mjs` on all 24 seams of c12–c16 (incl. MR4 612.41, MR5 815.89, C6 edges 725.7 / 739.5, C14 in/out 858.4 / 873.7). Found and fixed:
  - 687.3 winter → muscle portal: the stripes popped → portal 1.6 s. POP flags remain from the fine stripe texture; it reads as one move.
  - 709.3 fog sweep: a white band crossed in 0.3 s (L 67 → 97 → 53) → sineIO over 1.7 s, band 820 px at half the opacity. No flags now.
  - 715.4 WHICH | WHEN started static → the camera drifts back 1.17 → 1 and the stars and dust stay on.
  - 739.5 C6 end: the flat voice line held still → one gold glint runs along it, gone before the match cut at 740.54.
  - 858.4 envelope → C14: the cream envelope flooded the frame (L 39 → 117 → 26) → night veil over A during the dive. Only FAST is left.
  - 919.3 verdict opened on an empty night → the divider drops in at once and two dashed rings wait for ✓ / ✗.
  - 1001.5 book → leitbild pull: L 55 → 200 in 0.3 s → veil that lifts with the pull, target r 80, 1.9 s. No flags now.
- Flags left on purpose:
  - The mid-roll cuts: POP at 612.41 and 815.89, with a short hold before and after MR5.
  - FROZEN on slow drifts in low-contrast frames (716.3, 740.0–740.5, 920.1–920.5). A direct render diff shows the frames move (Δ 3.2 over 0.6 s). The tool reads them as frozen between grain refreshes.
  - FAST on the carriers themselves (627, 668, 683, 702, 858, 874).
- `smooth.py` / `calm.py` were not run: there is no video render of 612–1044 s yet (run later by the independent critic, see the top section).

| Chunk | Self-score | Strong | Weakest / still open |
|---|---|---|---|
| c12 5.01–5.20 | 8 | MR4 rhyme: the mirror oval (1180/410, 236/300) becomes the body map, scan line. The queue eye → skin dish → jar NOT VANITY → hand cut DAY, healing → bike kid. Thymus. Nine scans, wow. Winter, portal into the arm. | 5.05 has many small beats in a row (5 objects in 25 s). The scan cards of 5.15 are small at 1080p. |
| c13 5.21–5.31 + C6 | 7.5 | Muscle world circle → log zoom out into the plane aisle, you lift the case (5.23 R lens ‹‹ REBUILDS). The fogged mirror writes the list. Stairs AGE 70 with the ghost LOOKED AFTER. **C6 audio only**: own voice plate, words at pace (no drug / one year of life in gold), lower third ALEX ZHAVORONKOV · INSILICO MEDICINE · ORIGINAL AUDIO · BIOCENTURY 2026, no video, no cut at the clip edges. | The muscle zoom-out is a fast texture move (seam POP). F (5.24) and H (5.28 WHICH \| WHEN) are sparse. The C6 cues are hard-coded seconds into the clip and must be measured again on the final cut. |
| c14 5.32–5.51 | 7.5 | Match cut on the voice line → age axis, REALISTIC RANGE vs. REVERSE AGING (dashed, FURTHER OUT). Pipeline tilt YEARS → MONTHS, door LATE 2030s, portal into the door window. Checkup printout, the liver 71 → 65 slides back (‹‹), NOT THE RICH, THE SICK. Everything shrinks to one point for MR5. | The axis frame is small and sparse for its 20 s. The office has a large empty wall. The 5.41–5.51 beats come fast. |
| c15 6.01–S.06 + C14 | 7.5 | MR5 point → ruler TRUSTWORTHY?, study 20 YEARS → 2 (wow), Kaeberlein steps out (name card AGING RESEARCHER · OPTISPAN). Five envelopes, same day, same body → portal into C14 (real footage, pull out, lower third ORIGINAL FOOTAGE · MATT KAEBERLEIN · CEO, OPTISPAN · OPTISPAN · 11 MAR 2025). Nine readings 18 YEARS · ALMOST TWENTY. The glass cracks, POISONED TRUST. Verdict ✓ / ✗, ruler → compass needle, three proof cards, the PROOF bar. | Several frames are small or sparse, and the proof cards are small. The 6.16 tags are crowded. The crack carrier shows the glass twice for a moment. C14 is a placeholder plate until clipframes exist (24.0 s real cut vs. 15 s slot). |
| c16 S.07–S.33 + END | 8 | Iris out of the PROOF light into the morning: your two hands with a small rewind button, the box PAST 40, two equal bars, an empty card "?" fills with plain numbers → portal into Simon's page (the c08 rhyme). Name card Simon / LIFE UNLIMITED in 40 px caps + YOUTUBE CHANNEL. WORKS ✓ / ONLY SOUNDS GOOD ✗, BEGIN THERE ring, page turn. Bathroom at dawn, AGE 60, the list of losses struck as the three notes peel (R), **wow S.21**: AGE rolls 60 → 30, the reflection straightens and warms, a gold ring runs out. Portal into the glass → the reading room: the leaves close, a new-life cell, open from page one, the cyan disc turns the ribbon back. Veiled pull into the hand on the button. Leitbild with the Kernsatz in the left sky ("place." in gold), people come into the light (EVERYONE), SUBSCRIBE, course line small. **End screen 1029.5–1044.5**: no text, the left sky (x 110–860, y 180–760) empty for the 2 elements; only the plate's breath, stars and people. | M1 is mostly sky with smallish objects (cuff, suitcase). The portal card → page does not land exactly on the page (the page sits to the right inside the window). The reflection in the mirror reads mostly as light, the figure is small. S.29 "you turn half towards us" is impossible with the painted plate (figure from behind): needs a plate variant. |

Motion-Kritik ✓ (B3 self-critique, provisional) for c12, c13, c14, c15, c16 – the independent critic is now done (see the top section). Still missing: the real C14 cut (24.0 s, later rows shift), the C14 clip frames (tools/clipframes.py) (smooth/calm: done by the critic on the preview).

## B2 · c07–c11 (3.01–4.39) · 23./24.12.2026

**This is a self-critique, not an independent one.** The B2 container has no sub-agent tool, and `claude -p --model opus` fails with "Claude Code isn't signed in". So no Opus critic was available. B2 critiqued itself against REGELN §9 / §13 and the motion-director-gates. An independent Opus critic (≥ 8/10, max. 3 rounds) is still needed before the render.

Checks run:
- Contact sheets per chunk: /tmp/claude-0/f117/b2/c07a…c11c.
- Key-frame sheet: /mnt/project-files/scenario/film-117-aging/bild/b2-kontakt.jpg.
- `tools/seam.mjs` on all 27 carriers of c07–c11:
  - Two POPs found and fixed: the S40 triangle growth was 3 frames long and now runs ≥ 1.2 s; the S38→S40 cut now has its switch state matched and its echo gone before the cut.
  - One FROZEN found and fixed: the S53 start, where the switches now drift.
  - The pans/tilt drew B over A, because the grounds fill beyond the frame. Both are now clipped per side.
  - The remaining FAST flags are the carrier moves themselves (bell curves, one move each).
  - POP 343.37 is inside the C4 footage: a 0.36 s B-roll head (mouse), then the cut to the speaker. That belongs to the clip cut, not the scenes.

| Chunk | Self-score | Strong | Weakest / still open |
|---|---|---|---|
| c07 3.01–3.16 | 8 | MR2 bar → rusted bolt (same 520×40 bar), tear, the same book in every cell, reading room (reference shot: clips/weights/ribbon, AGE 20→60), "only misfiled" reverse with ‹‹ | S14 zoomed cells are heavy; AGE stamp moved out of the echo column (fixed) |
| c08 3.17–3.32 | 7.5 | mice with books, rulers run back, pull into the lab window, portal into the window → C4 (snaps into the real frames), BEFORE/AFTER card → Simon's notebook | S26 has three moving groups (frames, ruler, habits); notebook ink writes slowly |
| c09 3.33–3.53 | 8 | hand in the reading room, pull into the Kyoto moon, the note as portal into C3 (lower third bottom left, Nobel logo bottom right free), switches on at "real", switches become the button's triangles → ANCHOR 2 >50× (bars to scale 14 px / 700 px), dish → body, tablet profile = MR3 bar | S34 Kyoto is dark and its figures small; S40 runs 24 s (many beats, panel enlarged); C3 is still a 15 s placeholder (real cut 29.1 s) |
| c10 4.01–4.23 | 7.5 | MR3 bar → window band, hall of machines (camKeys truck A → B), kept candidate → page, 18 months vs 2.5–4 years to scale, lung scar, four clocks into the band −2.71…−3.46 (faktencheck #37), pill → 11 organs, READS → DESIGNS → READS AGAIN (rectangular trace), tilt into c11 | S18 is busy by 4.23 (printout + loop + year bar + column); the data mountains are only paper rectangles |
| c11 4.24–4.39 | 7.5 | trace → patients light up, dawn and you, iris out of the sun → CTA, portal into the pinned comment → honest limit, pull into the mirror, mirror oval at MR4 | CTA beats are short (1.4 s per line); 4.34 reads over the dimmed card |

Motion-Kritik ✓ (B2 self-critique, provisional) for c07, c08, c09, c10, c11. **Not yet "free to render"**: the independent Opus critic is missing, and so is the real C3 cut.

## B1 · c01–c06 (H.01–2.40 + C7) · 23./24.12.2026

**This is a self-critique, not an independent one.** The B1 container has no sub-agent tool, so no Opus critic was available. B1 critiqued itself against REGELN §9 / §13, MOTION.md and the motion-director-gates. An independent Opus critic (≥ 8/10, max. 3 rounds) is still needed before the render.

Checks run:
- Contact sheets per chunk: /tmp/claude-0/f117/b1/c01…c06b.
- Key-frame sheet: /mnt/project-files/scenario/film-117-aging/bild/b1-kontakt.jpg.
- `tools/seam.mjs` on all 14 shot seams of c01–c06:
  - Two POPs found and fixed:
    - 1.06: your room is now carried into T2.
    - 1.15: the street row, window lights and sign are carried into T3.
  - Also fixed:
    - The paper of 2.06 now grows out of the empty slot.
    - The 2.14 flicker and its echo are carried across the seam.
    - The card and the night carry from 2.35 into 2.36.
  - FROZEN flags are left at MR1 (109.9), at 2.36 and at the MR2 bar. These are quiet holds between grain refreshes (Δ ≈ 0.12). Glints, dust and a bar sheen were added.
- `smooth.py` and `calm.py` were not run: the preview render was killed when the session restarted.

| Chunk | Self-score | Strong | Weakest / still open |
|---|---|---|---|
| c01 H.01–H.03 | 8 | Frame 0 = the Leitbild plate. Press with anticipation, light carpet, gold Age/backwards/Reverse. Iris out of the hand flash. | The text sits on the plate |
| c02 H.04–H.11 | 8 | Bathroom (tiles, lamp fall-off, visible reflection). Notes draw on. The mirror oval becomes the microscope lens. Skin cells with nucleus books, read → stopped. | The mirror glass is fairly empty |
| c03 H.12–H.18 | 8 | Lens → dish, the ruler 53 → 23 with a ghost (R). Zoom inside the constant lens. Book lines relight (R). Back to the mirror. A match dissolve on the gold "?" into c04. | The "?" is small and partly over the mirror frame |
| c04 1.01–1.16 | 7.5 | ONE street (camKeys): "?" → flask, your window (fogged ruler, grey ◀◀, scan, cake 60). The street with 1,000 lights, AGE 38 row, wow 28 / 61 + cake 38, fogged pane. Doctor window → the one cyan line at x 960 (MR1). If no MR is there, it dissolves. | Figures in the row are small. The fog pane is a bit flat. |
| c05 2.01–2.27 | 7.5 | Line → tube glass, push into the blood. Handwriting lanes feed into the printer (Selbstkritik ✓). 11 READINGS lower left (Selbstkritik ✓). Not by eye, hair-thin bars, WHY? box, grid of bodies. 1 in 5 on the same bench. Card flip, risk bars, SENTENCE struck out, address tag → pin into the body. Bench into the lab window. | P4/P5 are dense (2.19–2.20 card + icons + arrows). The 2.27 window is small. |
| c06 2.28–2.40 + C7 | 7.5 | Monitor = frame: the vessel tree grows. Photo, EYE AGE 66, GAP ruler. Pull back into the optician. Flash, slip EYE AGE 58. Name card, bubble pops. **C7 audio only**: own voice plate (words at pace, amber voice line, lower third ALEX ZHAVORONKOV · INSILICO MEDICINE · ORIGINAL AUDIO · BIOCENTURY 2026), no cut. NO NEEDLE. 60 → 11 numbers → rulers, AGING CLOCKS, birth certificate, marker → MR2 bar 520×40 at (960, 540). | The C7 word timing is spread by letters until the real 16 s cut sets the cues. The GAP ruler reads small. |

Motion-Kritik ✓ (B1 self-critique, provisional) for c01–c06. **Not yet "free to render"**: the independent Opus critic is missing, and so are smooth/calm on a video render and the real C7 timing.
