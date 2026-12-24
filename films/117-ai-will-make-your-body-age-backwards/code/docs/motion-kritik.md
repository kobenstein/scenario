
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
