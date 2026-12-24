# Motion critique, hook, round 1: 7/10 (goal 8+). Times in film seconds. Proof images: this folder (dense/, full/, phone/). Script localpop.py finds local one-frame jumps.
## MUST FIX
1. 1.33 / 3.64 s: the freeze is on the wrong word. Scrub visibly until about 3.6 s, strokes about 1.5x larger, foam reacts; stop dead within 3 frames on "froze". Then only the bucket swings, a larger drop falls in the voice pause (4.3-5.0 s). Pull-back starts about 4.7 s. Code: FREEZE = 1.27, scenes/h.mjs line 12, plus drop and pull-back times.
2. 5.933 s: towel, rail, basin, taps, cup vanish in one frame in the brightest room until ~7.9 s. Cause: `lite: out > .9`, scenes/h.mjs line 51. Keep full detail until the camera has left.
3. 24.867 s: the robot's reflection pops into the mirror in one frame, its hand holds no brush. Cause: `t > s10 - .70`, scenes/h2.mjs line 33. Let it slide in from the mirror's left edge with the push (25.1-25.4 s), add the brush.
4. 54.133 s: warm light on arms, door line, sill and background switch off in one frame. Cause: hard hand-over draw -> draw22 at the end of scenes/h5.mjs. Fade them to zero over the 8-10 frames before.
5. 30.23-30.5 s: the light-out has no time to land. Hold the dark chest until about 31.0 s; thread and camera start on "Somewhere" (31.08). scenes/h2.mjs line 63 `t0 = hum + .34` -> about hum + 1.0, move the wall passage with it. Take the time from the nearly blank wall (32.3-32.7 s) and a shorter path, not from speed.
6. 42.45-45.15 s: the label "The freeze is real. The home is our scene." is builder wording at 33 px. One caps label of at least 44-48 px, e.g. "REAL FREEZE · DRAMATIZED HOME", alone from about 41.9 s before the card, well above the subtitle line. Source line at least 38 px, card held until about 45.4 s.
7. 45.27-45.70 s: a glowing ball flies about 1,000 px across the door to a bell that already glows (banned by REGELN 13.5a). Open the hallway with the bell at the map point's position, so the point becomes the bell, then pull back. Remove the flight in from(), scenes/h5.mjs.
8. (lead, REGELN §4) The first 3 seconds need the thesis as big text, 3-6 words, readable muted on a phone, there from frame 0: "A ROBOT IN YOUR BATHROOM", and on "froze" a second line "IT JUST FROZE". Integrate it as real typography in the free dark wall area (right/top), Instrument Serif, large; it must not cover robot or brush, and it leaves with the pull-back. No title card.
## SHOULD FIX (by gain)
1. 51.5-53.7 s: chest door is flat blue on blue; the best image (dark robot, light only under the door) lasts 0.3 s. Dim already at 51.7-52.1 s so the feet step into the only light. Feet shoe-shaped, ~1.5x larger.
2. 30.6-31.6, 33.0-33.75, 36.3-36.5, 37.5-38.2, 50.7-51.15 s: keep the lines, drop the glowing ball at their tip.
3. Camera speed peaks of 102-130 px/frame at 7.6-8.1, 15.9-16.7, 17.6-18.5, 19.7-20.3, 25.1-25.6, 26.5-27.0, 30.6-30.9, 31.4-33.2, 37.5-38.2 s. Aim for 60-70: frame the stations about 35 % wider, start 0.1-0.2 s earlier. At 25.1 s replace the whip with a push into the mirror already in frame.
4. Stepped ghost copies: 30.70-30.80, 26.87-26.97, 25.2-25.3, 31.1-31.3 s. More exposures (steps of at most 4-6 px) or a shorter shutter.
5. 5.5-21.5 s: starry night on a Saturday morning. Cold dawn sky without stars.
6. 1.5-29.7 s: the chest light glows steadily although the human is already gone. Weak irregular flicker from the freeze on.
7. 0-5 s: dark blue brush lost on dark wall. Window light behind brush and foam as at 23.5 s; show the wall socket from the start.
8. FOR A ROBOT stands only 0.55 s: flip at 13.8-14.05 s, push in from about 14.95 s. OVERHEATED: hold to about 35.9 s.
9. 34.6-35.5 s: overheating reads as a lamp. Heat shimmer and a wisp of steam, then the device goes dark. No red.
10. 20.1-21.3 s: show all four eyes open for 8-10 frames, then close them one by one.
11. 38.8-41.3 s: goggles look like a smartwatch. 15-20 % wider framing, nose cut-out, headband, no side knob.
12. 35.4-35.75 s: forearms start as a V from one point. Bring them in at shoulder width.
13. 45.5-50 s: the yellow figure reads as a doll or child. Add the haircut from thumbnail A; keep the scale.
14. FRIDAY barely visible (8.6 s); bell ring changes tone in one frame (8.467 s); fourth robot cut by the frame edge (6.2-7.6 s).
## KEEP
Robot design, matte grain, bucket follow-through; attic window becomes doorbell, press and ring on "rang", ring opens the house; FOR A HUMAN / FOR A ROBOT, bed unmaking on "make", light slit at the daughter's door; closing eyes, lash becoming the robot outline, blueprint; waving yellow sleeve in the mirror, search for a plug, cyan joints with OK; flicker and light-out exactly on "human", thread through the wall; four hands on threads; bed, pills, door in the goggles (best sequence); door slit becoming the map point, 2027 roll; robot in the doorway at 48.5 s; chest door with two feet; light gap becoming level line, then microphone.
