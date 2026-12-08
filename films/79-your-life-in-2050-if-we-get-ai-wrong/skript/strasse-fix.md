# Film 79 v2 · street fix ("the street is fragmented") + the 2050 clock · 3.12.2026

## Root cause
The street is built from flat cards at different depths: far 7000, mid 4200, near 2600. Each card painted its **own** piece of road (`roadBand`: verge band, pavement, road, kerbs, dashes, each with its own haze gradient). A card is a vertical plane, so when the camera moves, each piece slides at its own parallax speed:
- the road broke into three offset pieces,
- seams opened between bands of different shade,
- the near patch ended mid-frame,
- trees, lamps and people slid over the ground,
- when the camera rose, a flat band of hill colour opened at the far end of the street.

The card depths and the design rows also don't describe one flat ground plane. So the pieces could never line up while the camera was moving.

## What changed
1. **New `lib/f79_ground.mjs`: one continuous ground, drawn once per frame in screen space.**
   - Every design row v has its own depth `zOf(v)`, and each card's base line lies exactly on the ground: far houses 600 ↔ 7000, mid 668 ↔ 4200, near 800 ↔ 2600, the clock and you at 1010 ↔ 1700.
   - Verge/front gardens, pavements, road, kerb lines, centre dashes and painted bays (or the #74 garden beds) are each one seamless polygon.
   - The haze is one continuous gradient, and dashes and kerbs taper in perspective.
   - From the home camera the picture is the old design pixel for pixel. Compositions, aims and `project()` on cards 2600/1700 are unchanged.
2. **`pinned()`: things that stand on the ground stay on it.**
   - Trees, lamps, residents, ghost people, cars/grass in bays, the machine tower/fence/grid lamp (way 1), the swing, pods and "you" keep their card (size, draw order, 2050 grade). Only their foot follows the ground, so nothing floats or slides any more.
   - The pinning eases out smoothly when the ground under an object passes the camera, so nothing pops.
3. **`farField()`:** below the hills the land runs on in the colour of the street's far end, so no flat band appears at the horizon when the camera rises.
4. **Applied to both street kits:**
   - `street50`: all 2050 variants plus `today`.
   - `f74q_street`: the warm #74 teaser/quote street.
   - Street-drawing helpers in `f79v2_b1` (machine lights, decay, swing seat) and `f79v2_b2.decay` are pinned through `out.pin`.
   - `c05` passes `pin` to the decay; `c06` pins its pods.
5. **The 2050 clock (coordinator):** in every 2050 street (not `today`) the clock is now graded as one object (`graded()`, `CLOCK_GRADE`: saturate .3, brightness .74, cold veil `#56608e` .26). It sits in the cold light with a faint dull brass tint and stays readable. The warm "today" nightstand clock is untouched.

Palette, grade, grain, lights off, cracks, open doors, shot timings and camera keys are all unchanged.

## Shots checked (every street shot in the film, found by probing `street50`/`street` calls over the whole timeline)
c01 hook 0–31 s · c03 way 1 120–132 / 184–189 · c04 way 2 230–249 / 261–276 (subscribe) · c05 way 3 297–306 / 316–320 · c06 way 4 321–332 / 354–360 / 369–380 (incl. the #74 sweep) · c08 inset 477–482 · c09 O.03 516–522 · c10 today 571–599 and the #74 teaser 599–641.

Evidence is in `strasse-fix/`. In every comparison image the top half is before and the bottom half is after:
- `shots/*.jpg`: 8 frames spread over each street shot.
- `moves/*.jpg`: 8 frames over 2 s for 23 camera moves.
- `stills/*_before.jpg|_after.jpg`: 10 full-res stills (t = 15, 17.3, 22.5, 125, 240, 300, 325, 575, 606, 628.8 s).
- `clock_2050_before-left_after-right.jpg`: the clock.

Result: the road, pavements and verge are one piece in every frame and every move, with no seams, no offset pieces and no popping. Houses, trees and people stand on the ground. No render errors.

## Known limits (not fixed, deliberately)
- The cards' depths don't form one flat plane, so the ground is very slightly warped. Under large sideways moves or a very low camera, the road reads as a gentle bend or rise; this is most visible in the c01 clock push (22–25 s) and the #74 pan at about 628 s. It stays rigid and continuous. Making it flat would mean re-placing the house cards and changing the shots' camera keys.
- **House rows:** gaps between the near, mid and far houses remain when the camera pans sideways (ground is now visible in them). Filling them would change the home compositions, because new houses would cover visible ones.

## Changed files (working tree, not committed)
`code/lib/f79_ground.mjs` (new) · `code/lib/f79_street50.mjs` · `code/lib/f74q_street.mjs` · `code/lib/f79v2_b1.mjs` · `code/lib/f79v2_b2.mjs` · `code/scenes/c05.mjs` (one line: decay `pin`) · `code/scenes/c06.mjs` (one line: pods pinned).
The other worker's edits in c02–c07 / hud / f79_ways are not mine.
