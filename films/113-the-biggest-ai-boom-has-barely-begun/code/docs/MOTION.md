# Film 113 · The Biggest AI Boom Has Barely Begun · MOTION plan (Gate 2)

Gate-2 plan (motion-director-gates) for the code animation, written before any scene exists (23.12.2026, motion director). Script: `skript/vo-v3.txt` (v4 `skript/vo-v4.txt` checked: same rows)
(approved; v4 with small fact fixes will follow, same structure: when it lands, re-run `tools/est_timing113.py` or take the real timing, then
`tools/shots113.py`, and check the HUD tags and the on-screen numbers against v4). Skeleton: `skript/v3/fundament-geruest.md`.

Skills (load first, every builder, first line of every brief): `scenario-motion` (channel style, wins on conflict) · `world-class-motion-design` ·
`fluid-motion-design` · `motion-director-gates` · `dataviz` for every number graphic. Rules: REGELN §13 (picture shows what the sentence says),
§13.14 palette, §13.15 pop check, §16.16 critique round before render. Style: `stil/STIL-editorial-nacht.md`.

Engine = film #105's (= #102's): Canvas 2D (@napi-rs/canvas), every frame a pure function of `t`, one master timeline of shots (`film.mjs`),
carriers between shots (`portal` · `pull` · `iris` · `slide` · `fn`), the camera breath `cameraFloat`, print finish PRINT95 (vignette + grain).
No #105 scene was carried over. Files:

| file | what |
|---|---|
| `film.mjs` | master timeline; loads `scenes/p1a … p4b.mjs` + `scenes/clips113.mjs` (all optional); a holding shot on the leitbild while nothing exists |
| `lib/f113_kit.mjs` | the shared kit (today: palette, plate, `leitbild()`; the kit phase adds the blocks of § "The shared kit") |
| `lib/f113_p1.mjs … p4.mjs` | package-only parts (each package owns its file; the kit stays frozen while packages build) |
| `docs/rows/p1-p4.txt` | one line per sentence (seeded from this plan, refined by each package) → `tools/shots113.py` → `docs/shots.md` + `data/rows.json` |
| `audio/timing.est.json` | PROVISIONAL timing (`tools/est_timing113.py`, calibrated on #105's VO pace, 19:40 total); replaced by the audio agent's `audio/timing.json` |
| `scenes/hud.mjs` | the source tag top left (TAGS seeded from the fact sheets) · `scenes/clips113.mjs` the clip slot C1 |
| `tools/` | `plate113.py` (leitbild plate fallback), `est_timing113.py`, `shots113.py`, `sheet.py` (contact sheet), `calm.py`, `smooth.py`, `seam.mjs`, `shards.sh`, `final.sh`, `clipframes.py`, `subcheck.py` |

Stills: `node render.mjs --snap 0,2.5,5 --dir /tmp/claude-0/f113/snap --scale .5` · sheet: `python3 tools/sheet.py DIR OUT.jpg 3`.

## 1 · Leitgedanke and the through-lines

**Leitgedanke:** the boom is not one wave you caught or missed. Every new model opens new water, and every opening closes faster. What does not
wash away is the slow part: people who trust you. Kernsatz (spoken 2.106–2.107): *Every new model brings an opening. Every opening closes faster.*
Answer of the film (S.33): *Both speeds, in one person.*

### The leitbild = THE HARBOR AND THE OPEN SEA (thumbnail C, the upload thumbnail) · only 4 anchors

Plate = `f113-c-wideopen-2560.png` without its type (§ open items): night, a crowded harbor of dark boats left and right, the harbor mouth
open, a huge gold disc standing on the horizon, a gold path on the water, you (yellow coat) rowing out alone. Why C and not A: C is the upload
thumbnail (hook-bauplan: the first frame shows the thumbnail's motif), and its geometry carries the film: the full harbor = the one in five who
are already out there, the open sea = the four in five, the disc = the newest model, the gold path = an opening. Thumbnail A's composition
(tiny full harbor, vast empty sea, seen from above) is not used as a plate: it comes back as a **code graphic, the sea chart** (below), so the
film carries no second AI image (§13: no AI images except the leitbild plate). If Test & Compare crowns A, nothing changes in the plan.

| anchor | rows | what happens on the plate |
|---|---|---|
| 1 Hook | H.01 (frame 0) | frame 0 = the thumbnail without type, the title rises in the sky where the thumbnail type sat; the boat's wake opens |
| 2 The turn of station 1 | 1.18–1.19 | tight on the crowded boats ("you have been staring at the boats") → on "Look at the ocean" the camera pulls back and rises over the harbor mouth to the open sea: **wow of station 1** |
| 3 The Kernsatz | 2.106–2.107 | the disc pulses, the gold path widens (an opening); code boats slide in from both harbor walls and darken it; pulse two: it opens again and fills faster; pulse three: almost at once. Kernsatz in the sky: **wow of station 2** |
| 4 The close | S.38–S.39 + END | from the boat the camera pulls back and rises, the harbor falls behind, the gold path widens to the frame edges: THE BIGGEST BOOM / IS AHEAD OF YOU: **wow of the close**; after "Open it." the note's light becomes the disc, END = 15 s calm plate |

Overlays on the plate (all in `K.leitbild`, plate space 1920×1080, measured in `K.LEIT`): star twinkle, glints drifting down the gold path, the
disc's breath, the wake, `boats` (steel boat silhouettes cut to match the plate's boats, sliding into the path), `open` (path width), `rise`
(disc lifts), sky type. The camera is a zoom on the plate (`cam {z, fx, fy}`); z ≤ 1.35 (the plate is 1920 wide; the 2560 source allows
up to ~1.33 without softening: load `c-clean-2560.png` instead of the JPEG if a push needs more).

### Carrier objects across the stations (each comes back, each time doing something new)

These are *props of the story*, not an invented object that flies from shot to shot (§13.5a): each boundary still gets its own carrier from the
shot before.

1. **THE STORY** (cream booklet card, Instrument Serif lines): the false story in five lines, A COUPLE OF YEARS AGO · IN SAN FRANCISCO · ONE
   MOMENT · A FEW YOUNG PROGRAMMERS TOOK ALL OF IT · THE END. Written in the hook (H.24–H.28), threatened at H.34–H.35 ("almost every word of
   that story is wrong. Even the ending."), then struck **one line per station**, each strike in steel with a gold replacement written above:
   1.11 IN SAN FRANCISCO → ON YOUR STREET · 2.69–2.71 ONE MOMENT → A NEW ONE WITH EVERY MODEL · 3.34–3.35 TOOK ALL OF IT → (they fought over
   the one dollar) · 3.52–3.54 YOUNG → 45 · S.36–S.37 THE END. struck. This is the film's spine: the viewer always knows where we are.
2. **THE RATIO BAR** (five segments, one cyan, four dark with gold outline = the 4 in 5): H.07 onward; 1.36 (all that spending fits in the one
   cyan segment), 2.122 (all five light: for every one of us), S.38–S.41 (four in five still to come → all five warm).
3. **THE SHOEBOX** (cardboard, receipts, statements, invoices): the bookkeeper's job (2.10), the test box 2019 (2.22), the Tuesday (2.35),
   every trade's shoebox (2.64), cling to it / hand it over (3.80–3.83), the monthly report (3.86), the people with their own boxes (3.90),
   S.03. It is the one object the audience should remember.
4. **THE TUESDAY TILE** (a week strip MON–FRI, the TUE tile turns gold): born at 2.42, then the lawyers' Tuesday (2.51), Tuesdays keep coming
   (2.58), a Tuesday for every trade (2.67), the clip lands in one (C1 → 2.80), the monthly report's Tuesday (3.87), S.02. Never a clock.
5. **THE SEA CHART** (top-down code chart = thumbnail A as a diagram): open water (1.13), boats on your screen (1.15), not arrived yet (1.37),
   openings that fill (2.83, 2.94), the news comes when it is full (2.117), the whole sea ahead (2.120), no ground to build on (3.78).
6. **YOUR STREET** (one ground line, §13.11): the bakery, the plumber's van, the pharmacy with the small office above. 1.05–1.12, 1.39, 2.02,
   2.50, 3.07, S.21, S.29. The **office above the pharmacy** is the film's room (2.03, 2.17, 2.33, S.01).
7. **THE NOTE IN YOUR PHONE** (H.32 → S.47–S.50): the idea you never opened again opens the film's last line, "Open it."
8. **THE YEAR LINE with the ? box** (H.20: TODAY → A YEAR, a 1 DAY sweep): the Grundfrage as a picture; back at 3.03 and answered at S.32.
9. **TWO SPEEDS** (a cyan line in weeks, an amber line at the pace of trust): 3.22–3.30, resolved at S.33–S.34 where both lines meet in you.

## 2 · Motion DNA

| | |
|---|---|
| Energy / tempo | calm editorial (Calm × Sharp cell), VO-driven; one picture per sentence; hook: a new image every 2–3 s; stations: a new beat every 1.5–5 s, scenes breathe 3–7 s |
| Easing | quart in-out for camera moves, expo-out for landings, `back` overshoot only for stamps, ticks and the strikes on THE STORY |
| Speed contrast | long breathing pushes (2–6 s) against few hard accents (≤ 2 per 30 s): the lamp going out (H.18), the TUE tile turning gold (2.42), the block falling (2.53), the shutter (3.76), the stamp CHECKED (S.16) |
| Physics | heavy: the Spotify block, the value blocks, the ChatGPT ring, the six bars (slow start, dust, settle) · light: discs, ticks, headline strips, stars (quick, small overshoot) · water: boats glide, never jump |
| Shape language | flat editorial shapes with grain, a tiny figure against one big form (the disc, the six bars, the shelf of boxes); charts are lines and bars of light on night blue |
| Camera | 2.5D planes, the global breath never stops; push-ins and pull-backs; pans only to follow an object (the street truck, the time line); no whip pans |
| Transitions | `portal` (push into an object: a window, a phone screen, a cover), `pull` (shrink into an object of the next shot), `iris` (out of a round light: the coat, the disc, a pin), `slide` (only where a line runs across the boundary), `fn` for the morphs (dots → bar, bar → water, box → binder). Hard cuts ONLY at the 5 mid-rolls, each with a shape rhyme |
| Texture | PRINT95 (grain 12, floor 3, vignette .5); the plate is the only painted image, everything else flat vector + grain, grain cells ≤ 2 px |
| Signature move | **the tide**: gold water opens into a shape (an opening) and steel boats or dots stream in and fill it, faster each time (1.13, 2.01, 2.83, 2.94, 2.106, 2.117) |

Onset order in every shot (attention script): 1 the hero object moves on its key word (±0.1 s, `s.w('phrase')`), 2 its label rises 0.15–0.3 s
later, 3 the HUD source tag last, faint. Never two onsets on the same frame. Type baselines y ≤ 820 (the subtitle band y > 860 stays empty).
Text in the picture only for numbers, names, places, dates, sources and the few labels listed in the tables (1–4 words), never a spoken sentence.

## 3 · Palette (strict, REGELN §13.14)

Night indigo (the world) · **GOLD** = openings, the gold path, the free week, the six dollars, good facts, gold replacements on THE STORY ·
**CYAN** = models, labs, apps, plug-ins, the fast line (disc with rings, never a robot, brain or face) · **AMBER** = people, trust, warm windows,
the slow line · **the yellow coat = you only** (the baker, the plumber, the colleague are plain indigo-slate silhouettes) · **STEEL** = the
crowd's boats, closed openings, falling value blocks, strikes and ✗ (no red anywhere) · cream paper = THE STORY, receipts, pages, type ·
cardboard brown only for the shoebox (`K.BOX`). No logos (Spotify, ChatGPT, Anthropic, Thomson Reuters, OpenAI, Jasper, Legora, Anything,
OpenClaw = type only), no flags, no faces. Solution part (from S.05) may warm up: the bakery and the office light grow warmer, the sky keeps night.

## 4 · Structure and the four build packages

351 sentences (H 35 · station 1 46 · station 2 128 · station 3 92 · solution 50) + the clip slot C1 + END. By sentences the stations are
uneven (station 2 alone is longer than hook + station 1), so the four packages are cut by **sentence count and boundary type**, not 1:1 by
station: every package boundary sits on a hard mid-roll cut or on the clip, so no carrier has to be built across two agents.

| package | rows | stations | est. time (provisional timing) | shots | explainer share (est.) | starts on | ends on |
|---|---|---|---|---|---|---|---|
| **P1** | H.01–1.46 (81) | Hook + station 1 "The feeling lies" | 0:00–4:22 | 41 | 69.9 % | frame 0 = leitbild | MID-ROLL 1 hard cut |
| **P2** | 2.01–2.79 + C1 (80) | station 2a "Fast business: the opening" (the bookkeeper, the Tuesday, the lawyers, the pace, Altman) | 4:23–8:43 | 38 (+C1) | 65.8 % | the cut of MR1 | the clip C1 (P2 owns the portal into it and the clip shot) |
| **P3** | 2.80–3.43 (92) | station 2b "Every opening closes faster" + station 3a "Two speeds, six dollars" (+ channel call 1) | 8:43–13:55 | 42 | 71.5 % | the clip pulls into P3.01's TUE tile | MID-ROLL 4 hard cut |
| **P4** | 3.44–S.50 + END (100) | station 3b "What holds" + solution + close (+ channel call 2, END) | 13:56–19:40 | 43 | 65.0 % | the cut of MR4 | END |

Each package ≤ 43 shots (a shot = one composed motif with its own carrier in and out; inside a shot every sentence still adds its own literal
element, §13.1; a zoom alone never counts as a new picture). Section boundaries inside the packages: station 1 starts at 1.01 (P1.19),
station 3 at 3.01 (P3.25, the script's [LÖSUNG] marker), the solution at S.01 (P4.23). Mid-rolls: after 1.46 (P1|P2), 2.51 (inside P2),
2.109 (inside P3), 3.43 (P3|P4), S.04 (inside P4).

**Order of work:** 0 kit phase (shared kit + kit sheet, below) → P1 delivers the **20-second style test** first (H.01–H.08 at final quality,
`stil/STIL-editorial-nacht.md` rule, Gate 6 five-second test inside it) and waits for Jakob's OK → then P1–P4 build in parallel on the frozen
kit → per package: contact sheet + self-critique + fix round (REGELN §16.16) → lead review of the joins (C1, MR1, MR4) → `tools/shots113.py`
on the real timing (share inside 60–70 %), `calm.py`, `smooth.py`, `seam.mjs` → render.

## 5 · The hook, frame by frame (5-second test and the first 22 s)

Times = provisional timing (word starts); every accent is anchored on its word with `s.w()`, so the real VO moves it. VO starts at 0.6 s.
Hook rule: a new image every 2–3 s, no calm shot in the first minute.

| time | VO | the frame (literally) | motion and onsets |
|---|---|---|---|
| 0.00–0.60 | (none) | **frame 0 = thumbnail C without type**: crowded dark harbor left and right, the harbor mouth, the gold disc on the horizon (brightest thing), the gold path, you in the yellow coat rowing out (centre, 956/800) | already alive: glints drift down the path, the disc halo breathes, stars twinkle, camera push z 1.00 → 1.06 over 0–4.2 s (sine) + the global breath. Sky empty where the thumbnail type sat; music starts on frame 0, no fade-in |
| 0.87 | "The **biggest** …" | THE BIGGEST rises in the sky, centre, y≈250 (Instrument Serif 120 px, cream) | mask rise word by word on the spoken word, 0.35 s each, expo-out |
| 2.48 | "… **boom**" | A.I. BOOM completes line 1 (gold, 150 px); the disc's halo swells +8 % | the line dips 4 px (anticipation) and lands; the halo answers 60 ms later (cause → effect) |
| 3.05–3.44 | "has **barely begun**." | line 2 HAS BARELY BEGUN (gold caps, 54 px, spacing .2) rises under line 1 | staggered 70 ms per word; now the whole title reads for ≥ 1.4 s before it leaves |
| 3.44–4.20 | "… begun." | a glint wave runs from the horizon down the gold path to the boat; behind the boat the wake opens (two V lines of light, `wake` 0 → 1) | the boat is moving out: the 5-second promise (the boom, just beginning, you heading out) |
| **5-second test** | | at 3.8–5.0 s: title fully readable, the disc is the hero light, the coat reads at phone size, nothing frozen, the transition starts *from the coat* | render 0–5 s at final quality (Gate 6) before anything else |
| 4.20–4.90 | | the title lifts away upward (expo-in); iris out of the yellow coat (centre 956/800, flare = the coat's amber) | carrier = the coat; the eye is on it already |
| 4.59 | "Tomorrow you will see **five** people you know." | inside the iris: you again at the same screen point, now big (h≈260, back view) on a dark floor under a soft pool of light; at "five" (5.91) five plain silhouettes step into an arc in front of you (coat, bag, cap, apron, hoodie; never yellow), numerals 1–5 rise under them | stagger 70 ms left → right, each walks ~40 px and settles; numerals 0.2 s after their person |
| 7.69 | "**Count** the ones who **really use** A.I." | counter 0 OF 5 appears top right; at "really use" (≈8.6) person 3's phone lights cyan (2-frame flicker first), its numeral turns cyan, the counter rolls to 1 OF 5 | one onset at a time: counter, then the phone, then the digit |
| 11.22 | "An **unopened app** doesn't **count**." | person 1 lifts a phone (arm on an arc); one grey app tile glints, then a steel strike draws across it on "count" (≈12.3) | the counter twitches 3 px and stays 1 (no count) |
| 13.73 | "Now count the **whole world**." | pull back: the five figures shrink to five dots; they are one row of a grid that multiplies centre-out in rings and settles into the continents: **the world as a dot map** (flat, `data/land.json`), one dot in five cyan | quart in-out 1.2 s; rings 40 ms apart; the cyan ratio holds through the multiply (common fate) |
| 15.81 | "About **four in five** people of **working age** still don't use it." | **4 IN 5** rises big (gold, 190 px) over the Atlantic on "four" (16.16); OF WORKING AGE · DON'T USE A.I. YET under it on "working age" (17.6); the four-fifths dots take a faint gold rim (open water); HUD tag MICROSOFT · GLOBAL A.I. DIFFUSION · SEPT 2026 last | the camera drifts slowly east; number first, label 0.25 s later, source last |
| 20.29 | "**Four in five**." | the dots stream (arcs, 0.9 s) into **THE RATIO BAR**: five tall segments, segment 1 cyan, segments 2–5 dark with gold outline | common fate: all dots of one segment move as one group |
| 21.64 | "**Billions** of people." | the four dark segments' fill turns out to be thousands of tiny people dots; BILLIONS under them | a slow push into the four segments; the cyan one stays small |

Then (H.09–H.35, table below): the headlines rise only from the one cyan segment → STILL TO COME → you drop into one of the four → the wall of
winners → the podcast team on its time line (early, Spotify's block, +1 DAY, lamp out) → the year line with the ? box and the 1 DAY sweep →
45 → THE STORY is written and stamped THE END. → your note sinks in your phone → every line of THE STORY trembles, a strike hovers over THE END.

## 6 · Beat sheets (shots in script order)

Type: E explainer graphic · M graphic on a scene object · S scene · W leitbild · C clip (weights 1 · .5 · 0 · 0 · 0). "Sentences" quotes the
first words of each row; the full text is in `docs/shots.md`. "The frame shows" = what the viewer literally sees, sub-beats in sentence order,
separated by ·. The last column is the transition map: the element of this shot that becomes a form of the next one (§13.5a).

### Hook (P1 · H.01–H.35 · wow: P1.01, anchor 1)

| Shot | Rows | est. | Type | Sentences | The frame shows (literally) | Carrier into the next shot |
|---|---|---|---|---|---|---|
| P1.01 | H.01 | 0:00.6 | W | *H.01* The biggest artificial intelligence boom has barely begun. | LEITBILD ANCHOR 1 (frame 0 = thumbnail C without type): the full harbor left and right, the yellow coat in the rowboat on the gold path, the huge gold disc on the horizon. Title rises in the sky where the thumbnail type sat: THE BIGGEST A.I. BOOM (cream, word by word) / HAS BARELY BEGUN (gold); a wake opens behind the boat | iris out of the yellow coat (same screen point 956,800) |
| P1.02 | H.02 | 0:04.6 | M | *H.02* Tomorrow you will see five people you know. | you (yellow, back view, bottom centre, same point as the coat) on a dark floor; FIVE plain silhouettes step into an arc in front of you (stagger 70 ms), numerals 1–5 rise under them on "five" | the row holds; camera slides 1 person right |
| P1.03 | H.03–H.04 | 0:07.7 | M | *H.03* Count the ones who really use artificial intelligence. · *H.04* An unopened app doesn't count. | COUNT: person 3's phone lights cyan, its numeral turns cyan, counter 1 OF 5 builds top right · person 1 lifts a phone: one grey app tile flickers (anticipation) and is struck with a steel line, the counter twitches and stays 1 | pull back: the five become five dots of a grid |
| P1.04 | H.05 | 0:13.7 | E | *H.05* Now count the whole world. | the five dots are one row of a grid that multiplies centre-out (40 ms rings) into the WORLD AS A DOT MAP (flat, equirectangular, from data/land.json), one dot in five cyan | same map |
| P1.05 | H.06 | 0:15.8 | E | *H.06* About four in five people of working age still … | the dot map holds; on "four in five" 4 IN 5 rises big (Instrument Serif, gold), under it OF WORKING AGE · DON'T USE A.I. YET; the four-fifths dots get a faint gold rim; HUD MICROSOFT · GLOBAL A.I. DIFFUSION · SEPT 2026 | common fate: the dots flow into the bar |
| P1.06 | H.07–H.08 | 0:20.3 | E | *H.07* Four in five. · *H.08* Billions of people. | THE RATIO BAR (the film's 1-in-5 icon): the dots pour into five big segments, one cyan, four dark with gold outline · "Billions": the four dark segments fill with a dense texture of tiny people dots, BILLIONS | the cyan segment pushes up its headlines |
| P1.07 | H.09–H.10 | 0:23.2 | E | *H.09* Every headline about artificial intelligence so far came from … · *H.10* The other four are still to come. | headline strips (cream bars, bold blocks, no logos, no readable text) stack up out of the cyan segment into a tower · the tower lifts away; the four segments' gold outlines brighten: STILL TO COME | camera drops into segment 2 |
| P1.08 | H.11 | 0:31.2 | E | *H.11* Maybe you are one of the four. | you (yellow) drop into segment 2 of the bar (heavy landing, dust, the segment's outline flexes) | the headline tower returns as a wall |
| P1.09 | H.12–H.13 | 0:33.6 | S/M | *H.12* And still you feel late. · *H.13* As if the winners had already been picked. | you small at the foot of a wall built from those headline strips, now magazine covers with winner silhouettes · on "picked" gold ticks run across the covers one by one | portal into the one cover that peels off |
| P1.10 | H.14–H.15 | 0:39.0 | M/E | *H.14* But look at somebody who was fast. · *H.15* A small team launched podcasts made by artificial intelligence. | the cover peels off and opens into a small team at a desk with a microphone · a cyan disc (the model) speaks into the mic: sound bars → a podcast card A.I. PODCASTS; HUD TECHCRUNCH · 22 MAY 2026 | the desk edge becomes a time line |
| P1.11 | H.16–H.18 | 0:45.6 | E | *H.16* They were early. · *H.17* Almost a year later, Spotify launched its own. · *H.18* The team shut down the next day. | TIME LINE: the team's gold dot at JUNE 2025, alone (early) · the line runs ~11 months to MAY 2026, a heavy steel block SPOTIFY drops onto it (dust, the line shakes) · +1 DAY: the team's lamp goes out (3-frame accent), their card folds flat | camera pulls back along the line |
| P1.12 | H.19–H.22 | 0:53.2 | E | *H.19* So are you late? · *H.20* And if you start today, what will you have … · *H.21* One clue. · *H.22* Speed didn't save that team. | you stand on that line, small, the block behind you · TODAY under you, A YEAR ahead with a gold box ? on it; on "wiped out in a day" a dark sweep (1 DAY) runs along the line and wipes everything thin; the box waits · the ? box flips into a clue card: the podcast team's dark card with a speed streak, struck | the card turns over |
| P1.13 | H.23 | 1:04.5 | E | *H.23* The people who build the fastest-growing companies of all … | 45 rises huge (Instrument Serif, gold), a founder silhouette with a coat beside it, AVERAGE AGE · FOUNDERS OF THE FASTEST-GROWING COMPANIES; HUD AZOULAY ET AL. · 2020 | the 45 flips into the cover of a booklet |
| P1.14 | H.24–H.25 | 1:10.8 | E | *H.24* That is the opposite of the story you've been … · *H.25* It goes like this. | THE STORY: a cream booklet card (title THE STORY) turns to face you and opens | its first page |
| P1.15 | H.26–H.28 | 1:16.4 | E | *H.26* A couple of years ago, in San Francisco, there … · *H.27* A few young programmers were standing in the right … · *H.28* The end. | the story writes itself line by line, each with a vignette: A COUPLE OF YEARS AGO · IN SAN FRANCISCO (hills, bridge silhouette, one flash of light) · ONE MOMENT · A FEW YOUNG PROGRAMMERS (four hoodie silhouettes on a lit spot) TOOK ALL OF IT (the light drains into them) · THE END. stamped (back overshoot) | the card closes into your hands |
| P1.16 | H.29–H.31 | 1:27.8 | S/S/M | *H.29* That story is why you feel late. · *H.30* It may even have stopped you once. · *H.31* You had a thought, something at your work that … | night, you (yellow) under a street light holding the closed story card · you slide your phone back into your pocket, the card heavy in the other hand · a small amber thought shape rises from your head: a stack of work papers and a cyan disc beside it, joined by a dashed line (something a machine should do) | the thought drops into your phone |
| P1.17 | H.32–H.33 | 1:38.4 | M | *H.32* Maybe you typed it into your phone, a note … · *H.33* Somebody faster has surely done it by now. | THE NOTE: the thought lands in a notes app as one note (IDEA, grey text lines), then sinks under newer notes as the list scrolls · beside your buried note a second phone (someone else's, faster: speed streak) shows the same note marked done with a gold tick | iris out of the note's glow |
| P1.18 | H.34–H.35 | 1:46.4 | E | *H.34* Almost every word of that story is wrong. · *H.35* Even the ending. | THE STORY card big again: every line shivers loose, thin steel strike marks hover over the words · on "Even the ending" a strike hovers over THE END. | the line IN SAN FRANCISCO lifts off the card |

### Station 1 "The feeling lies" (P1 · 1.01–1.46 · wow: P1.28, anchor 2 · ends on MID-ROLL 1)

| Shot | Rows | est. | Type | Sentences | The frame shows (literally) | Carrier into the next shot |
|---|---|---|---|---|---|---|
| P1.19 | 1.01–1.03 | 1:51.2 | E | *1.01* Start with the place. · *1.02* San Francisco. · *1.03* The story puts all of it in one city. | the line IN SAN FRANCISCO lifts off the card and becomes the label of one pin on the world dot map; all the light pulls into that pin, the rest of the map goes dark | camera flies to the rich north |
| P1.20 | 1.04 | 1:57.2 | E | *1.04* But even in the wealthy countries, more than seven … | the dot map, the wealthy countries outlined: 3 in 10 dots cyan, 7 IN 10 STILL DON'T USE IT (numeral big); HUD MICROSOFT · SEPT 2026 · GLOBAL NORTH | one dot grows into a street lamp |
| P1.21 | 1.05–1.06 | 2:03.2 | S | *1.05* Closer. · *1.06* Your own street. | "Closer": the map dot grows (continuous zoom) into a street lamp: YOUR STREET at night, one ground line | camera trucks right |
| P1.22 | 1.07–1.09 | 2:05.5 | M | *1.07* The bakery. · *1.08* The plumber's van. · *1.09* The small accounting office above the pharmacy. | a truck along the street (one ground, §13.11): THE BAKERY (warm window, a cake on display) · THE PLUMBER'S VAN · THE PHARMACY with the small accounting office lit above it; each named object gets a small caps label as it is said | the three fronts shrink into icons |
| P1.23 | 1.10 | 2:11.3 | E | *1.10* Among the very smallest businesses in America, more than … | the three fronts become a row of four shop icons, three dark with gold rims, one cyan: MORE THAN 3 IN 4 · BUSINESSES OF 1–4 PEOPLE · U.S.; HUD U.S. CENSUS BUREAU · BTOS · OCT 2026 | slide: the story card comes in |
| P1.24 | 1.11 | 2:18.4 | E | *1.11* So much for San Francisco. | THE STORY card: IN SAN FRANCISCO struck (strike 1 of 5, steel), ON YOUR STREET written above it in gold italic | the gold words pour down into the street |
| P1.25 | 1.12 | 2:20.5 | M | *1.12* Most of this boom is still waiting, and some … | back on the street: the bakery, the van and the office window each get a soft gold edge (waiting) | the street's ground line tilts down into a sea chart |
| P1.26 | 1.13–1.14 | 2:26.2 | M | *1.13* A need that almost nobody serves yet is like … · *1.14* As far as you can see, only a few … | THE SEA CHART (top-down, the code version of thumbnail A): a tiny crowded harbor bottom left, a vast empty indigo sea; label A NEED NOBODY SERVES · OPEN WATER · on "only a few boats" five small steel boat marks with wakes, far apart | a phone frame closes around the chart |
| P1.27 | 1.15–1.17 | 2:33.7 | M | *1.15* Then why does it feel so crowded? · *1.16* Because your phone never shows you the water. · *1.17* Everything on your screen was posted by the few … | the phone screen crops the chart to the crowded harbor only · the screen turns into a feed: posts scroll past, each with a tiny boat avatar (all from the few already out there) | the feed stops on one boat; the phone tips down in your hands |
| P1.28 | 1.18–1.19 | 2:44.5 | W | *1.18* You have been staring at the boats. · *1.19* Look at the ocean. | LEITBILD ANCHOR 2 = WOW OF STATION 1: tight on the plate's crowded boats (left harbor), you were staring at them · on "Look at the ocean" the camera pulls back and rises across the harbor mouth to the open sea and the disc; the gold path flares wide | the disc becomes a round shop window |
| P1.29 | 1.20–1.22 | 2:49.1 | E/E/M | *1.20* But why is all that water still empty? · *1.21* Maybe for a good reason. · *1.22* Maybe the baker doesn't use artificial intelligence because a … | the sea chart, empty water, a gold ? over it · two answers fan out as cards: ALMOST NOBODY ARRIVED · NO NEED? · the bakery front as an icon, the baker silhouette inside; a cyan disc beside it with a dashed line and NO NEED? (the question) | portal through the bakery window |
| P1.30 | 1.23 | 2:59.9 | S | *1.23* Step into her shop after closing time. | inside the bakery after closing: chairs up, one lamp, the baker at the counter with her phone | her phone screen grows |
| P1.31 | 1.24–1.25 | 3:02.7 | M | *1.24* Every week, dozens of messages about birthday cakes. · *1.25* Dates, allergies, prices. | her phone: message bubbles stack fast (dozens), each with a cake icon · chips pop on them: SAT 14 · NO NUTS · $45 (dates, allergies, prices) | the phone sinks to the counter |
| P1.32 | 1.26 | 3:08.2 | S | *1.26* She answers them one by one, late at night. | she answers one by one; outside the shop window the moon crosses the glass (late at night) | her price list on the wall lights |
| P1.33 | 1.27–1.28 | 3:11.8 | M | *1.27* Artificial intelligence could draft every one of those replies … · *1.28* She would only have to read and press send. | her price list (cream card: CAKES and prices) is read by a cyan disc (scan line) → draft replies appear in every thread at once · her thumb on SEND, one draft goes out | the drafts fade back |
| P1.34 | 1.29–1.30 | 3:20.5 | S | *1.29* She doesn't know that. · *1.30* Nobody has shown her. | the drafts were only a possibility: she types alone again · seen from the street through the window, the pavement empty, nobody comes in | camera pulls back to the street → the ratio bar |
| P1.35 | 1.31–1.32 | 3:24.4 | E | *1.31* Then look at the few who have started. · *1.32* A job that cost a dollar to hand to … | the ratio bar again: camera into the one cyan segment (the few who started) · PRICE: one job, 2023 $1.00 (a tall bar) → TODAY < $0.10 (the bar drops to a tenth); HUD FORTUNE · JUNE 2026 | the axis carries on |
| P1.36 | 1.33–1.34 | 3:34.3 | E | *1.33* You would expect them to spend less on it. · *1.34* Since late twenty twenty-five, their spending has doubled. | a dotted EXPECTED line falls · the real SPENDING bar doubles upward from LATE 2025: 2× | the doubled bar splits into tiles |
| P1.37 | 1.35–1.36 | 3:41.2 | E | *1.35* The cheaper it gets, the more jobs they find … · *1.36* And that is only the one in five. | the bar breaks into many small job tiles that keep multiplying (cheaper → more jobs) · pull back: all of it fits inside the one cyan segment of the ratio bar; four segments still dark | the dark segments become water |
| P1.38 | 1.37–1.38 | 3:48.1 | M | *1.37* So the water is empty for one reason. · *1.38* Almost nobody has arrived yet. | the sea chart: the harbor mouth, the boats of the four dark segments still moored, the open water empty: NOT ARRIVED YET | the harbor dissolves into your street's windows |
| P1.39 | 1.39–1.40 | 3:53.5 | S/M | *1.39* You know the ones who haven't. · *1.40* Sooner or later, most of them will start. | your street: the bakery, the van, the office, the people you know in the windows · one after another the windows take a cyan spark (they start) | a small figure walks from door to door |
| P1.40 | 1.41–1.44 | 3:58.9 | E/M/E/E | *1.41* Somebody will be paid to show them how, or … · *1.42* Whether you run a small business or work in … · *1.43* You don't need to be an expert. · *1.44* Only one step ahead. | a helper silhouette goes door to door: SHOW HOW · DO IT FOR THEM, a payment slip to the helper · the helper turns yellow: you · two figures side by side on a line; you one step ahead (a gold tick of ONE STEP between your feet and theirs), no EXPERT badge needed | the ground line becomes the sea horizon |
| P1.41 | 1.45–1.46 | 4:13.6 | M/E | *1.45* It sounds like the easiest time there ever was … · *1.46* Then why did a team with almost a year's … | the sea chart: harbor gate wide open, your small boat heading out · the podcast team's year bar from P1.11 slides in: ~1 YEAR HEAD START, then 1 DAY wipes it (the bar vanishes) | HARD CUT · MID-ROLL 1 (the vanishing horizontal bar → the horizontal disc row of P2.01) |

### Station 2a "Fast business: the opening" (P2 · 2.01–2.79 + C1 · MID-ROLL 2 after P2.26)

| Shot | Rows | est. | Type | Sentences | The frame shows (literally) | Carrier into the next shot |
|---|---|---|---|---|---|---|
| P2.01 | 2.01–2.03 | 4:24.4 | E | *2.01* Because artificial intelligence itself keeps getting better, every few … · *2.02* Each jump hands somebody a head start. · *2.03* Each jump takes one away. | MODEL ROW: cyan discs arrive on a time axis every few weeks, each a little bigger and brighter · a jump: a gold pool (opening) opens on a strip of sea below, one boat reaches it first (gold flag) · next jump: the older pool goes steel, the flag greys | the axis becomes the cornice of the pharmacy |
| P2.02 | 2.04 | 4:34.3 | S | *2.04* To feel both, walk up the stairs to that … | the pharmacy front; the camera rises up the side stairwell (cutaway) to the small office door window above | through the office window |
| P2.03 | 2.05–2.06 | 4:39.0 | S | *2.05* Sit down at the desk. · *2.06* Today it is yours. | inside the office: the desk lamp clicks on (amber hero light), you sit down at the desk · a small nameplate on the desk: BOOKKEEPING | the window behind you shows the street |
| P2.04 | 2.07 | 4:42.5 | M | *2.07* You keep the books for the small businesses on … | through the window the street's shops; thin amber lines run from the bakery and the van into client folders on your shelf (their icons on the spines) | snow begins outside |
| P2.05 | 2.08–2.09 | 4:46.9 | M | *2.08* Every winter, the same job is waiting. · *2.09* One client's whole year. | winter: snow outside, the shelf · one folder slides out: the bakery icon, 2025 · ONE CLIENT'S WHOLE YEAR | the folder's lid lifts |
| P2.06 | 2.10 | 4:51.6 | M | *2.10* A shoebox of receipts, a stack of bank statements, … | THE SHOEBOX opens on the desk: receipts (curled cream slips), a stack of bank statements, invoices spill out, then sort into three columns and gold lines match each receipt to its statement row | the matched columns become the days of a week |
| P2.07 | 2.11 | 4:57.3 | M | *2.11* A messy client can eat most of your week. | WEEK STRIP MON–FRI under the desk: four of five days fill with the shoebox's brown (A MESSY CLIENT · MOST OF YOUR WEEK) | the laptop on the desk wakes |
| P2.08 | 2.12–2.13 | 5:00.7 | M | *2.12* Could artificial intelligence do that job? · *2.13* It depends on the model. | the laptop wakes with a cyan glow; a ? over the shoebox · IT DEPENDS ON THE MODEL | the screen peels into layers |
| P2.09 | 2.14–2.16 | 5:05.5 | E | *2.14* Under every artificial intelligence app, there is one. · *2.15* The model is the part that does the thinking. · *2.16* The app is only the screen you talk to … | APP AND MODEL: the app screen lifts off the laptop like a pane (APP · THE SCREEN), under it the cyan disc with thinking rings (MODEL · THE THINKING); the pane slides back over it | the disc slides up out of the laptop |
| P2.10 | 2.17–2.19 | 5:16.4 | E | *2.17* A handful of companies build these models. · *2.18* People call them the labs. · *2.19* The labs keep swapping in better ones. | THE LABS: five tall dark monoliths on a night horizon, each holds a disc; THE LABS · one swaps its disc: the old one slides out, a brighter one snaps in (anticipation, overshoot) | a disc drops back into your laptop |
| P2.11 | 2.20–2.21 | 5:24.6 | S | *2.20* You would love to hand that week over. · *2.21* So you keep a test. | you push the week strip toward the laptop with both hands (you would love to hand it over) · you stop and reach up to a high shelf | the shelf box comes down |
| P2.12 | 2.22–2.23 | 5:29.3 | M | *2.22* One old shoebox, from a year filed long ago. · *2.23* The names are taken out. | an old shoebox from the top shelf, dust in the lamp light, 2019 on its side · inside, the names on the receipts are blacked out | the box slides toward the screen |
| P2.13 | 2.24 | 5:34.6 | M | *2.24* Whenever a new model comes out, you give it … | THE TEST LOOP: each new disc arrives, the same shoebox slides into the screen, a result comes back (a loop of three releases) | the result becomes a bar |
| P2.14 | 2.25–2.26 | 5:38.7 | M | *2.25* On software jobs, the best of them can now finish one … · *2.26* Alone. | label ON SOFTWARE JOBS over a bar of one professional's FULL WEEK · 40 HOURS that fills with cyan by the model; HUD METR · SOFTWARE & RESEARCH TASKS · NOV 2026 · on "Alone" your hand lifts off the desk, the bar keeps filling by itself | the bar breaks into ten tries |
| P2.15 | 2.27 | 5:44.8 | M | *2.27* About every second time. | TEN TRIES: ten small shoeboxes in a row; five get gold ticks, five steel strikes (seeded order): ABOUT EVERY SECOND TIME | the row glows |
| P2.16 | 2.28–2.30 | 5:47.0 | M | *2.28* That is astonishing. · *2.29* And it is useless to you. · *2.30* A client's books can't be right every second time. | the row flares gold (astonishing) · then dims (useless to you) · the bakery's book opens: half its pages carry steel marks: CAN'T BE RIGHT EVERY SECOND TIME | the book closes on the desk |
| P2.17 | 2.31–2.32 | 5:54.2 | S/E | *2.31* You keep doing it yourself. · *2.32* That is where the real models stand today. | you, late, doing it yourself under the lamp · the model row from P2.01 above the desk with a TODAY marker on its last disc | the window behind turns to dawn |
| P2.18 | 2.33 | 5:59.7 | S | *2.33* Now a morning that hasn't happened yet. | the same office in pale dawn, steam from a cup; tag SCENARIO · A MORNING THAT HASN'T HAPPENED YET (HUD) | the laptop wakes |
| P2.19 | 2.34–2.36 | 6:02.5 | M | *2.34* A new model comes out. · *2.35* You give it the shoebox. · *2.36* It gets through. | on the screen a new, brighter disc arrives · the old shoebox slides in · a progress line runs to the end: IT GETS THROUGH | a printed ledger page slides out |
| P2.20 | 2.37–2.40 | 6:07.9 | M | *2.37* You check every line, the way you have for … · *2.38* Every number is right. · *2.39* You try a second old year. · *2.40* Right again. | the ledger page: your pencil runs row by row · gold ticks cascade down every row: EVERY NUMBER IS RIGHT · a second box, 2018: a second page, ticks again: RIGHT AGAIN | pull back to the window |
| P2.21 | 2.41–2.42 | 6:17.0 | S/E | *2.41* Nobody announces what just changed. · *2.42* But a job you couldn't trust to a machine … | the street outside quiet, no headline, nothing moves (nobody announces it) · the WEEK STRIP returns: MON steel ✗, TUE turns gold ✓ (the film's TUESDAY tile is born; accent) | the strip's days carry over |
| P2.22 | 2.43–2.44 | 6:24.8 | S/E | *2.43* Your first feeling may be a chill. · *2.44* A machine just did most of your week. | a cold cyan wash from the screen over you, you lean back (a chill) · the week strip: four days now cyan, done by the machine | the four days flip |
| P2.23 | 2.45–2.46 | 6:30.6 | M | *2.45* Look again. · *2.46* Most of your week just came free. | "Look again": the same four days flip from cyan to warm empty gold: FREE | camera rises out of the window to the town above |
| P2.24 | 2.47 | 6:34.3 | M | *2.47* And for a few weeks, you may be the … | THE TOWN from above (a simple top-down map of lit offices): only your window is gold, the other bookkeepers dark | your window's gold spreads |
| P2.25 | 2.48–2.49 | 6:39.7 | E | *2.48* That is an opening. · *2.49* Something that couldn't be done last week and can … | the gold spreads into a pool on the map: OPENING · the definition card builds: COULDN'T BE DONE LAST WEEK · CAN BE DONE NOW · NOBODY HAS NOTICED | the card folds into the office window |
| P2.26 | 2.50–2.51 | 6:48.2 | M | *2.50* Above the pharmacy, that Tuesday is still to come. · *2.51* For lawyers, one like it has already come. | the pharmacy front at night, the office window with a dim TUE tile above it (STILL TO COME) · camera pans to the next block: a law office tower, its TUE tile already gold | HARD CUT · MID-ROLL 2 (the gold TUE tile → the date tile of P2.27, same place) |
| P2.27 | 2.52–2.53 | 6:56.4 | E | *2.52* Early in twenty twenty-six. · *2.53* In a single day, Thomson Reuters, a giant in … | a date tile EARLY 2026 · a tower of five value blocks THOMSON REUTERS; on "in a single day" one block of five cracks and falls (heavy, dust): ALMOST A FIFTH · ONE DAY; HUD ITPRO · 5 FEB 2026 | the gap in the tower |
| P2.28 | 2.54–2.57 | 7:05.3 | E | *2.54* The trigger was a few plug-ins. · *2.55* Add-ons. · *2.56* One of the labs, Anthropic, had added them to … · *2.57* One was for legal work. | small cyan plug-in pieces (ADD-ONS) click into a disc ANTHROPIC · ASSISTANT · one piece lights: LEGAL | the LEGAL piece lands on a Tuesday tile |
| P2.29 | 2.58 | 7:15.0 | E | *2.58* And Tuesdays like that keep coming. | a long row of week strips: TUE tiles light gold one after another along the row | the tiles become release ticks |
| P2.30 | 2.59–2.60 | 7:17.6 | E | *2.59* Not long ago, a leading new model came out … · *2.60* Then the gap shrank to about eleven days. | RELEASES on a year strip: a tick about once a month (≈ 1 / MONTH) · the ticks squeeze together: ≈ EVERY 11 DAYS · 2026; HUD ARK INVEST · APRIL 2026 | one tick grows into a job box |
| P2.31 | 2.61–2.63 | 7:26.6 | E | *2.61* Think how long it took you, in your own … · *2.62* Years, probably. · *2.63* These models need about one season. | YOUR TRADE: a job box doubles (×2) above a bar that runs YEARS · beside it the model's doubling bar: ONE SEASON (a quarter of the year strip); HUD METR · NOV 2026 | the job box becomes a shoebox on a shelf |
| P2.32 | 2.64–2.67 | 7:37.2 | M | *2.64* Every trade has its shoebox. · *2.65* For a roofer, it is the quote. · *2.66* For a dentist, the billing. · *2.67* For each of them, a Tuesday is coming. | a shelf of shoeboxes, each with a trade icon · the roofer's box opens: a roof QUOTE · the dentist's: BILLING · over every box a dim TUE tile waits | camera drops to the dark aisle |
| P2.33 | 2.68 | 7:47.1 | M | *2.68* In most of those trades, nobody is looking. | the shelf aisle in the dark: nobody looking, one tiny yellow figure at the far end | slide: THE STORY card |
| P2.34 | 2.69–2.71 | 7:50.6 | E | *2.69* The story said there was one moment, a couple … · *2.70* There never was. · *2.71* There is a new one with every model. | THE STORY: ONE MOMENT struck (strike 2 of 5); A NEW ONE WITH EVERY MODEL written above in gold · the model row below the card: a small gold moment under every disc | a disc and a shoebox slide together |
| P2.35 | 2.72–2.73 | 7:59.4 | E | *2.72* Who sees it first? · *2.73* Whoever has the newest model in their hands that … | WHO SEES IT FIRST: the newest disc (THIS WEEK) and a real shoebox (YOUR DESK) slide together; where they touch, a gold spark (an opening) | the spark lights a phone screen |
| P2.36 | 2.74–2.76 | 8:07.6 | M | *2.74* If you have never used one, that step is … · *2.75* Open an app like ChatGPT. · *2.76* Give it a job you have been putting off, … | a phone in your hand, the step is small · an app like CHATGPT opens (name only, no logo) · a message bubble in plain words (grey text lines) with a photo of receipts attached | the app header becomes a name card |
| P2.37 | 2.77–2.79 | 8:19.9 | E | *2.77* Sam Altman runs OpenAI, the company behind ChatGPT. · *2.78* Every beginner is one more customer for him. · *2.79* Years into the boom, listen to what he says … | SAM ALTMAN · CEO, OPENAI (name card) with the app small beside it · a +1 CUSTOMER tick: one beginner icon joins a crowd · the phone screen grows toward the camera for the clip | portal into the phone screen → C1 |
| P2.C1 | C1 | 8:30.9 | C | clip slot C1 | ORIGINAL FOOTAGE Sam Altman, Stanford GSB, 21 Oct 2026 ("…this is a great time to go do the new thing.", in ~25:08 / out ~25:21): the real cut full frame, lower third ORIGINAL FOOTAGE · SAM ALTMAN · CEO, OPENAI · STANFORD GSB · 21 OCT 2026 (quote plate while no cut exists) | pull: the clip shrinks into the TUE tile of P3.01 |

### Station 2b "Every opening closes faster" (P3 · 2.80–2.128 · wow of station 2: P3.14, anchor 3 · MID-ROLL 3 after P3.15)

| Shot | Rows | est. | Type | Sentences | The frame shows (literally) | Carrier into the next shot |
|---|---|---|---|---|---|---|
| P3.01 | 2.80 | 8:43.5 | M | *2.80* A new Tuesday every few weeks, for anyone who … | a long row of week strips: a gold TUE every few weeks, a tiny yellow figure walks along looking | camera onto one lit tile |
| P3.02 | 2.81–2.82 | 8:47.5 | M | *2.81* That sounds too easy. · *2.82* And it is. | that lit tile holds (too easy) · on "And it is." it darkens to steel | the tile's light drips into water |
| P3.03 | 2.83–2.86 | 8:50.8 | M | *2.83* Because an opening doesn't stay open. · *2.84* Others find it too. · *2.85* That was always true. · *2.86* What is new is the speed. | the sea chart: a gold pool (an opening) · boats appear and stream in (others find it) · ALWAYS TRUE · then the stream speeds up, speed lines: THE SPEED IS NEW | one boat's wake becomes a written line |
| P3.04 | 2.87 | 8:59.4 | M | *2.87* One early Tuesday came when artificial intelligence learned to … | on a desk under a lamp, a cyan disc writes a paragraph onto a cream sheet (text bars line by line): 2021 · A DECENT PARAGRAPH | a box closes around the disc |
| P3.05 | 2.88–2.89 | 9:04.8 | E | *2.88* A start-up called Jasper took such a model and … · *2.89* You told it what you sell, and it wrote … | a simple product box wraps the disc: JASPER · in: YOUR PRODUCT → out: YOUR AD (two cards) | the ad card multiplies into customers |
| P3.06 | 2.90–2.91 | 9:13.9 | E | *2.90* Seventy thousand customers signed up. · *2.91* Investors valued the company at one and a half … | 70,000 CUSTOMERS (dots fill a field) · a valuation bar rises gold: $1.5 BILLION; HUD TECHCRUNCH · OCT 2022 | a huge cyan ring lands beside it |
| P3.07 | 2.92–2.93 | 9:20.9 | E | *2.92* Then ChatGPT arrived, and anyone could ask for that … · *2.93* Jasper cut its forecast and let people go. | CHATGPT · NOV 2022: a big ring lands (heavy), small ad cards spawn from it for anyone · Jasper's forecast bar is cut down, small silhouettes leave the box | the box sinks into the sea chart |
| P3.08 | 2.94–2.96 | 9:28.7 | M | *2.94* That is what it means when an opening closes. · *2.95* The head start is over. · *2.96* From then on, anyone can do it, or someone … | the sea chart: Jasper's pool fills: boats pour in (ANYONE CAN DO IT) and one huge ship docks over it (SOMEONE BIGGER OWNS IT) · HEAD START OVER | the water turns into field rows |
| P3.09 | 2.97–2.98 | 9:38.6 | S | *2.97* For most of history, being first was worth a … · *2.98* The first family on good land farmed it for … | a flat field in strips, a farmhouse, a family at its edge (first on good land) · generations: the children grow, the next family stands at the same edge, then the next (three passes of the same field) | the generations bar becomes the first of a stack |
| P3.10 | 2.99–2.100 | 9:46.2 | E | *2.99* Jasper had almost two years before a giant moved … · *2.100* The podcast team had almost one. | HEAD STARTS stacked under the generations bar: JASPER ≈ 2 YEARS · THE PODCAST TEAM ≈ 1 YEAR (each shorter) | a new short slot waits below |
| P3.11 | 2.101–2.102 | 9:52.6 | M | *2.101* Then came OpenClaw, a new artificial intelligence tool that … · *2.102* Nearly two hundred thousand other programmers marked it as … | one programmer silhouette at a laptop gives a tool away: OPENCLAW · FREE · stars rain into a pile: ≈ 200,000 PROGRAMMERS ★; HUD SIMON WILLISON · FEB 2026 | the programmer stands up |
| P3.12 | 2.103–2.104 | 10:03.1 | M | *2.103* About twelve weeks after its release, its creator joined … · *2.104* Hired, not beaten. | 12 WEEKS on a short strip; the programmer walks into a big cyan ring OPENAI · two words: HIRED ✓ · BEATEN (struck) | the 12 WEEKS bar drops into the stack |
| P3.13 | 2.105 | 10:09.0 | E | *2.105* But count the weeks. | the stack complete: GENERATIONS · ≈ 2 YEARS · ≈ 1 YEAR · 12 WEEKS, each bar shorter (count the weeks) | the shortest bar becomes the gold path on the sea |
| P3.14 | 2.106–2.107 | 10:11.0 | W | *2.106* Every new model brings an opening. · *2.107* Every opening closes faster. | LEITBILD ANCHOR 3 = WOW OF STATION 2 (the Kernsatz): the plate; the disc pulses and the gold path widens (an opening); boats slide in from both harbor walls and darken it; a second pulse opens it again, boats fill it faster; a third, almost at once. Type in the sky: EVERY NEW MODEL BRINGS AN OPENING. / EVERY OPENING CLOSES FASTER. | the camera finds a lit window on the right pier → the office |
| P3.15 | 2.108–2.109 | 10:15.9 | M | *2.108* The same will happen above the pharmacy. · *2.109* How long do you get? | the pharmacy front, the office window with its dim TUE tile; under it a short gold bar starts to shrink (HOW LONG?) | HARD CUT · MID-ROLL 3 (the lit window → the same window seen from above in P3.16) |
| P3.16 | 2.110–2.111 | 10:22.1 | M | *2.110* That first winter, you are the only bookkeeper in … · *2.111* But the model that got through your shoebox gets … | THE TOWN from above, in snow: only your window gold (first winter) · the same disc travels on to every office, the windows flip cyan one by one | one window → a café table |
| P3.17 | 2.112 | 10:31.0 | S | *2.112* One day in spring, a colleague from across town … | spring: two silhouettes at a café table under blossoms, one says it in passing (a small bubble with the disc icon) | the bubble's disc flies to the labs |
| P3.18 | 2.113–2.114 | 10:37.4 | E | *2.113* The labs are racing each other. · *2.114* Whatever sells, they soon build into their own products. | the five lab monoliths fire discs in quick alternation (racing) · the shoebox-sorting product is pulled into one lab's disc | the disc lands as a button |
| P3.19 | 2.115 | 10:43.6 | M | *2.115* By summer, the software simply does it. | summer light: the bookkeeping software window, one button DONE; the gold pool on the town map closes | pull back to you with your phone |
| P3.20 | 2.116 | 10:46.8 | S | *2.116* Now the feeling of being late makes sense. | you on the pier at dusk with your phone (the feeling of being late), boats in the harbor behind | your phone shows the sea chart |
| P3.21 | 2.117–2.119 | 10:49.9 | E | *2.117* You only ever hear about an opening once it … · *2.118* A company makes the news when the crowd has … · *2.119* By the time the story reaches your phone, the … | an opening fills; only when it is full does a headline strip rise out of it · the time line: QUIET MORNING (a dot, no news) → CROWD → NEWS · the headline flies into your phone; the HEAD START bar arrives empty | pull back: the whole sea |
| P3.22 | 2.120–2.121 | 11:04.6 | E | *2.120* You never missed the boom. · *2.121* You missed the openings that had already made the … | the whole sea chart: the few full pools with headlines behind you, ahead many dark, unlit pools still to come: YOU MISSED THE ONES IN THE NEWS · NOT THE BOOM | the four dark segments of the ratio bar rise from the water |
| P3.23 | 2.122–2.125 | 11:10.8 | M | *2.122* This channel is built on one hope: that superintelligence … · *2.123* For the baker, for you, not just for the … · *2.124* Do you share that hope? · *2.125* Then subscribe. | ON YOUR STREET AT NIGHT (scene object = the shop windows): CHANNEL CALL 1 (new wording): the ratio bar, all five segments light warm together (for every one of us) · three small icons: the baker, you, the labs · SUBSCRIBE card glows | the card turns |
| P3.24 | 2.126–2.128 | 11:23.5 | M | *2.126* Want to learn how films like this are made? · *2.127* I will share my knowledge soon. · *2.128* The waitlist is in the pinned comment. | ON YOUR OFFICE WINDOW: the course line: a small screen with a play triangle (how films are made) · a pinned comment card slides in: WAITLIST · PINNED COMMENT | slide: a FIRST flag |

### Station 3a "Two speeds, six dollars" (P3 · 3.01–3.43 · wow of station 3: P3.37 · ends on MID-ROLL 4)

| Shot | Rows | est. | Type | Sentences | The frame shows (literally) | Carrier into the next shot |
|---|---|---|---|---|---|---|
| P3.25 | 3.01–3.03 | 11:32.2 | E | *3.01* So being first alone can't be the plan. · *3.02* A year from now, everybody has the tool. · *3.03* What do you have then that they don't? | a gold FIRST flag alone on a pool, the pool floods · +1 YEAR: all five figures hold the cyan disc · the ? box from P1.12 returns: WHAT DO YOU HAVE THEN? | split: speed against the bakery |
| P3.26 | 3.04–3.05 | 11:41.3 | M | *3.04* But something here doesn't fit. · *3.05* Hold all that speed against the baker. | split frame: left, fast cyan streaks (all that speed) · right, the bakery window, calm and unchanged | the streaks carry an ad card |
| P3.27 | 3.06 | 11:46.3 | E | *3.06* The kind of model that wrote Jasper's ads could … | Jasper's ad card and her cake message side by side; the same disc writes both: 2022 · COULD HAVE, YEARS AGO | portal into the bakery window |
| P3.28 | 3.07–3.08 | 11:52.1 | S/M | *3.07* She still answers every one by hand. · *3.08* If everything here moves in months, why has nobody … | the baker at night, typing by hand (P1.32 again, colder) · outside, the fast streaks rush past the window and nobody stops: MONTHS | a law-office tile in the streaks |
| P3.29 | 3.09–3.11 | 11:59.5 | E | *3.09* The answer is in the lawyers' Tuesday. · *3.10* Thomson Reuters lost almost a fifth of its value, … · *3.11* That week, software stocks lost more than … | the TUE tile with the law-office icon · the Thomson Reuters tower minus a fifth, other towers beside it hit too · a long wall of blocks falls in sequence: −$800 BILLION · THAT WEEK; HUD ITPRO · 5 FEB 2026 | out of the rubble a gold bar rises |
| P3.30 | 3.12–3.14 | 12:13.4 | E | *3.12* That spring, with the crash still fresh, a young … · *3.13* It took about eighteen months to get there. · *3.14* It works for law firms too. | amid the fallen blocks one gold bar rises: LEGORA · $100 MILLION A YEAR · 18 MONTHS (a strip under it) · a line links it to the law-office icon (law firms too); HUD BESSEMER · APRIL 2026 | the two towers face each other |
| P3.31 | 3.15–3.17 | 12:27.0 | E | *3.15* One fell. · *3.16* One flew. · *3.17* What was different? | symmetric: the fallen tower (steel) and the risen bar (gold) · ONE FELL · ONE FLEW · a ? between | portal into the gold bar: a floor plan |
| P3.32 | 3.18–3.19 | 12:31.0 | E | *3.18* Legora comes with people. · *3.19* Its own people sit inside the law firm, down … | FLOOR PLAN of a law firm from above: a hall, offices; amber figures (LEGORA PEOPLE) sit in rooms down the hall from the lawyers (steel figures), lights on in their rooms (v4 dropped "and they stay": no passing-days device) | a cyan plug-in slides into the plan |
| P3.33 | 3.20–3.21 | 12:39.2 | E | *3.20* A plug-in can copy a feature overnight. · *3.21* It can't copy a person the client already trusts, … | a plug-in copies a feature tile overnight (the copy snaps out) · it tries to copy an amber person: the copy flickers and dissolves; the person stays, trusted | the two figures split into two lines |
| P3.34 | 3.22–3.24 | 12:47.1 | E | *3.22* So this boom runs at two speeds. · *3.23* What a model can do spreads in weeks. · *3.24* What people let into their shop spreads only as … | TWO SPEEDS on one time axis: a cyan line WHAT A MODEL CAN DO rushes across in WEEKS · an amber line WHAT PEOPLE LET IN creeps: AS FAST AS TRUST | the lines part to two sides of a glass pane |
| P3.35 | 3.25–3.26 | 12:56.8 | M | *3.25* The fast ones don't know the baker. · *3.26* And the baker doesn't trust the fast ones. | a glass pane: on one side the fast cyan figures, on the other the bakery; no line crosses the pane either way | the two lines take labels |
| P3.36 | 3.27–3.30 | 13:02.8 | E | *3.27* That is how both can be true. · *3.28* Gone in months, and barely begun. · *3.29* A head start lasts months. · *3.30* The baker has been waiting for years. | the two lines labelled GONE IN MONTHS (cyan, short) · BARELY BEGUN (amber, long) · bars: A HEAD START · MONTHS against THE BAKER WAITING · YEARS | the long bar stands up |
| P3.37 | 3.31–3.33 | 13:12.9 | E | *3.31* People are also where most of the money is. · *3.32* For every dollar companies spend on software, they spend … · *3.33* On people who get a job done. | WOW OF STATION 3: one cyan bar SOFTWARE $1 fills the frame as if it were everything · the camera pulls back hard: six gold bars SERVICES $6 tower beside it, you tiny at their foot · ON PEOPLE WHO GET A JOB DONE; HUD SEQUOIA · VIA FORTUNE · APRIL 2026 | slide: THE STORY |
| P3.38 | 3.34–3.35 | 13:24.0 | E | *3.34* And the young programmers who took all of it? · *3.35* They were fighting over the one dollar. | THE STORY: TOOK ALL OF IT struck (strike 3 of 5) · the four hoodie silhouettes crowd on top of the one-dollar bar | the six bars come back |
| P3.39 | 3.36–3.39 | 13:30.4 | M | *3.36* Now turn that toward yourself. · *3.37* If you have a trade, you already sell the … · *3.38* The roof that doesn't leak. · *3.39* The books that add up. | the six gold bars turn to you and become result cards: THE ROOF THAT DOESN'T LEAK (a dry roof) · THE BOOKS THAT ADD UP (a ticked ledger) | you step onto the bars |
| P3.40 | 3.40 | 13:40.3 | M | *3.40* You have been standing in the six dollars all … | you (yellow) standing on the gold $6 bars all along (the camera finds you there) | a row of desks slides under the bars |
| P3.41 | 3.41–3.42 | 13:44.0 | M | *3.41* If you work inside somebody else's company, you are … · *3.42* A result somebody can rely on. | an open-plan office: you at a desk, a gold RESULT tick passes from your desk to a manager silhouette | pull back: the bars in a sea of washing water |
| P3.42 | 3.43 | 13:51.7 | M | *3.43* Why does that part hold, when so little else … | the six bars stand while cyan shapes around them are washed away by the sea chart's water · WHY DOES THAT PART HOLD? | HARD CUT · MID-ROLL 4 (the bars' top edge → the roof ridge of P4.01) |

### Station 3b "What holds" (P4 · 3.44–3.92)

| Shot | Rows | est. | Type | Sentences | The frame shows (literally) | Carrier into the next shot |
|---|---|---|---|---|---|---|
| P4.01 | 3.44–3.45 | 13:56.9 | M | *3.44* Take the roofer. · *3.45* One day, a model writes his quote. | a house with a roof, the roofer silhouette on the ridge · a cyan disc writes his QUOTE (a sheet with line items) | the house doubles |
| P4.02 | 3.46 | 14:01.1 | E | *3.46* But on the day a roof is finished, a … | two identical houses side by side, symmetrical: DAY 1 · a good roof and a bad roof look the same | winters roll over the two houses |
| P4.03 | 3.47 | 14:06.6 | E | *3.47* The truth shows in the third winter. | WINTER 1 · 2 · 3 tiles roll; snow and rain; in the third winter the right roof drips inside (a drop into a bucket) | the drop falls onto a chart |
| P4.04 | 3.48 | 14:09.3 | E | *3.48* Work like that, where the proof comes late, is … | a chart: PROOF COMES FAST → LATE on the axis; the cyan bar of model strength sinks toward LATE: STILL WEAKEST HERE; HUD METR · NOV 2026 | back to the roof on day 1 |
| P4.05 | 3.49 | 14:14.9 | M | *3.49* Somebody has to know the roof is tight long … | day 1: the roofer's hand on the roof, a gold tick; rain comes much later, the roof holds | his hand → a tree stump with rings |
| P4.06 | 3.50–3.51 | 14:19.9 | E | *3.50* That takes experience. · *3.51* And nobody can release a new version of experience … | EXPERIENCE as tree rings growing slowly (amber) · beside it the 11-day release ticks race; a label EXPERIENCE v2 · EVERY 11 DAYS? is struck | slide: THE STORY |
| P4.07 | 3.52–3.54 | 14:26.5 | E | *3.52* The story you were told had a word for … · *3.53* Young. · *3.54* But the people behind the fastest-growing companies of all … | THE STORY: the word YOUNG lights · struck (strike 4 of 5), 45 written in gold; HUD AZOULAY ET AL. · 2020 | the 45 splits into two founders |
| P4.08 | 3.55–3.58 | 14:36.6 | E | *3.55* It goes further. · *3.56* Take a founder at thirty. · *3.57* Now take one at fifty. · *3.58* The older one is almost twice as likely to … | two founder silhouettes AT 30 and AT 50 · bars of the chance to build such a company: 1× · ALMOST 2× | the bars become tree rings again |
| P4.09 | 3.59–3.61 | 14:46.9 | E | *3.59* What age gives people is the slow things. · *3.60* People who pick up when they call. · *3.61* A feel for where their trade really hurts. | THE SLOW THINGS in the rings: a phone that rings and is picked up (PEOPLE WHO PICK UP) · a hand on the sore spot of a trade (WHERE IT HURTS) | the phone becomes yours |
| P4.10 | 3.62–3.64 | 14:55.6 | M | *3.62* You don't need to start a company to have … · *3.63* Count your own. · *3.64* Who picks up when you call? | your phone: your own contacts as small silhouettes; count them: three rings get picked up (gold) · WHO PICKS UP WHEN YOU CALL? | the contact list folds into a task grid |
| P4.11 | 3.65–3.67 | 15:03.3 | E | *3.65* But there is a fear under all of this, … · *3.66* The limit of what a model can do moves … · *3.67* What if one day it does your part too? | THE FEAR, a straight answer: a grid of task tiles (SHOEBOX · QUOTE · BILLING · CHECKING · JUDGING); a cyan frontier line advances one row per season · it stops right before CHECKING and JUDGING | the line moves on |
| P4.12 | 3.68–3.70 | 15:15.2 | E | *3.68* The checking. · *3.69* The judging. · *3.70* Some of it will. | CHECKING lights, JUDGING lights (your part) · "Some of it will": part of the CHECKING tile turns cyan | name card slides in |
| P4.13 | 3.71–3.72 | 15:19.6 | E | *3.71* Sam Altman, the same man who tells people to … · *3.72* Bet on the models staying weak, he told founders, … | SAM ALTMAN · 20VC · APRIL 2024 (name card, no clip) · a big cyan ring rolls over a small box marked BET: MODELS STAY WEAK | the flattened box becomes a launch dot |
| P4.14 | 3.73–3.75 | 15:30.8 | E | *3.73* It keeps coming true. · *3.74* Two weeks after its launch, a start-up called Anything … · *3.75* It sold a tool that writes software. | IT KEEPS COMING TRUE: ANYTHING launches · 2 WEEKS → $2 MILLION A YEAR (a bar shoots up) · its tool: WRITES SOFTWARE (code brackets icon) | the bar's top darkens |
| P4.15 | 3.76–3.77 | 15:41.7 | E | *3.76* In December of twenty twenty-six, it shut that tool down. · *3.77* The labs now sell such tools themselves. | DEC 2026: a shutter comes down over ANYTHING's app-builder window only (TOOL SHUT DOWN; the company sign stays lit, it goes "in a new direction") · the lab discs now carry the same code-brackets icon; HUD FORTUNE · 12 DEC 2026 | the shutter's line becomes a shoreline |
| P4.16 | 3.78–3.79 | 15:48.0 | M | *3.78* Whatever the next model does for free is no … · *3.79* So nobody can promise you how much of your … | a small house built on a gold pool of the sea chart sinks as the water rises (NO GROUND TO BUILD ON) · your week strip ahead fades into fog: HOW MUCH STAYS? HOW LONG? | the shoebox surfaces |
| P4.17 | 3.80–3.81 | 15:57.5 | E | *3.80* What you can choose is who hands it to … · *3.81* You, or somebody else. | the shoebox between two hands: yours (yellow sleeve) and a steel hand, both reaching; the cyan disc waits: YOU · OR SOMEBODY ELSE | you pull the box back |
| P4.18 | 3.82–3.83 | 16:03.4 | M | *3.82* Cling to the shoebox, and every new model is … · *3.83* Hand it over yourself, before anyone else in your … | you clutch the shoebox; every arriving disc above is a steel storm cloud · then you hand it over yourself: the week strip's days turn gold with you inside: YOURS | the box becomes a binder |
| P4.19 | 3.84–3.86 | 16:14.0 | S/S/M | *3.84* None of this needs clients of your own. · *3.85* Your desk may stand in somebody else's company. · *3.86* Then your shoebox is the monthly report nobody wants … | an open-plan office of somebody else's company, rows of desks, you at one · the shoebox morphs into a thick binder: MONTHLY REPORT | a TUE tile lights on your monitor |
| P4.20 | 3.87–3.88 | 16:24.3 | M | *3.87* One Tuesday, the newest model gets through it. · *3.88* You check every line. | TUE lights on your monitor; the report goes through · your pencil checks every line, gold ticks | you turn the monitor |
| P4.21 | 3.89 | 16:29.4 | S | *3.89* Then you turn your screen to the colleague at … | you turn your screen to the colleague at the next desk; she leans in, its light on both of you | a month passes over the desk |
| P4.22 | 3.90–3.92 | 16:35.2 | S/M/M | *3.90* A month later, people stop at your desk with … · *3.91* Nobody gave you a title for that. · *3.92* They come because they know you, and because you … | a month later: a short queue of silhouettes at your desk, each with a box · your nameplate stays blank (no title) · two small tags: THEY KNOW YOU · YOU LOOKED FIRST | camera out of the office window, up the street to the pharmacy |

### Solution and close (P4 · S.01–S.50 + END · MID-ROLL 5 after P4.23 · wow: P4.39, anchor 4)

| Shot | Rows | est. | Type | Sentences | The frame shows (literally) | Carrier into the next shot |
|---|---|---|---|---|---|---|
| P4.23 | S.01–S.04 | 16:46.8 | S/M/M/S | *S.01* Go back up the stairs, to the office above … · *S.02* It is that Tuesday. · *S.03* The new model just got through the shoebox. · *S.04* What do you do with it? | up the stairs into the office above the pharmacy · the TUE tile gold · the screen: the shoebox GOT THROUGH · you look at the phone on the desk | HARD CUT · MID-ROLL 5 (the phone on the desk → your hand lifting it, same place) |
| P4.24 | S.05–S.06 | 16:59.5 | S | *S.05* The simplest thing there is. · *S.06* You pick up the phone and call the baker. | your hand lifts the phone · split frame: your office window and her bakery window, joined by a warm amber line (the call) | her window → a year strip |
| P4.25 | S.07–S.09 | 17:05.1 | E | *S.07* Until now, you told her in April how last … · *S.08* There was never time for more. · *S.09* Now there is. | a year strip: one dot in APRIL (HOW LAST YEAR WENT) · NO TIME FOR MORE · on "Now there is" the strip fills with 52 weekly dots | one dot opens into a page |
| P4.26 | S.10–S.13 | 17:12.7 | E | *S.10* From now on, she gets one page a week. · *S.11* What came in. · *S.12* What went out. · *S.13* What is due. | THE WEEKLY PAGE: a cream page builds three rows on the three words: IN $2,140 · OUT $1,380 · DUE $260 | your pencil comes in |
| P4.27 | S.14–S.16 | 17:20.1 | E | *S.14* She asks only one thing. · *S.15* Will it be right? · *S.16* And you can say yes, because you check every … | WILL IT BE RIGHT? · your pencil runs the page, gold ticks, a stamp CHECKED (back overshoot) | the page slides into her shop |
| P4.28 | S.17–S.18 | 17:28.9 | M | *S.17* She doesn't have to understand any of it. · *S.18* She gets the result, from the person she has … | the page arrives on her counter; she just reads the result · the amber line from you to her runs back over the YEARS strip (trust) | her phone buzzes |
| P4.29 | S.19–S.20 | 17:37.6 | M | *S.19* And before you hang up, you tell her about … · *S.20* Now somebody has shown her. | her phone: the cake threads from P1.31, now with drafts; she presses send · NOW SOMEBODY HAS SHOWN HER | the line runs on to the van |
| P4.30 | S.21–S.22 | 17:44.4 | M | *S.21* Then you call the plumber. · *S.22* Then everyone else on your list. | your street: an amber call line from your window to the plumber's van, then to every window on your list (stagger) | the lines become money |
| P4.31 | S.23–S.24 | 17:49.3 | E | *S.23* Put that in money. · *S.24* Each of them pays you every month, where the … | PUT IT IN MONEY: per client, one yearly payment slip becomes 12 monthly slips along a year strip (EVERY MONTH · WAS ONCE A YEAR); no coins (#105) | the freed week makes room |
| P4.32 | S.25–S.26 | 17:55.6 | E | *S.25* The week the machine gave back makes room for … · *S.26* Those are the six dollars. | your freed week strip opens room: the clients you used to turn away step in · the six gold bars return: THE SIX DOLLARS | the town map rises |
| P4.33 | S.27–S.28 | 18:03.2 | M | *S.27* By summer, the head start is gone. · *S.28* Every bookkeeper offers a weekly page, and the software … | summer: the town map, every office window shows a weekly page · a big ONE CLICK button (the software does it): HEAD START GONE | the amber lines stay |
| P4.34 | S.29–S.31 | 18:11.2 | M | *S.29* And it barely matters. · *S.30* Your clients got it from you first. · *S.31* When the next model takes over another piece of … | it barely matters: your amber lines to your clients hold while a cyan wave passes over the town · the next TUE tile lights and travels along your lines to them | the lines gather into the ? box line |
| P4.35 | S.32 | 18:22.1 | E | *S.32* That is what you have a year from now … | the line from P1.12 again: TODAY → A YEAR; the box now holds both: THE NEWEST MODEL + PEOPLE WHO TRUST YOU; the 1 DAY sweep passes and the box stays | the two contents become two lines |
| P4.36 | S.33–S.34 | 18:27.3 | E | *S.33* Both speeds, in one person. · *S.34* Your hands on the newest model, and people who … | TWO SPEEDS again: the cyan line and the amber line bend and meet in you (yellow), a bloom where they cross: BOTH SPEEDS · ONE PERSON · ACROSS A COUNTER · ACROSS A DESK | you look at your phone |
| P4.37 | S.35 | 18:36.1 | M | *S.35* You probably know already who your first call would … | your phone: the contact list, one avatar glows warm (your first call, no name shown) | slide: THE STORY |
| P4.38 | S.36–S.37 | 18:40.2 | E | *S.36* And the last two words of that story? · *S.37* The end. | THE STORY: THE END. struck (strike 5 of 5); the whole card is struck now | iris out of the struck END → the four dark segments → the sea |
| P4.39 | S.38–S.39 | 18:44.1 | W | *S.38* With four in five people still to come, they … · *S.39* The biggest boom is ahead of you. | LEITBILD ANCHOR 4 = WOW OF THE CLOSE: the plate; from the boat the camera pulls back and rises, the harbor falls behind, the open sea and the disc grow; the gold path widens to the edges · type in the sky: THE BIGGEST BOOM / IS AHEAD OF YOU | the disc becomes the ratio bar's light |
| P4.40 | S.40–S.41 | 18:52.1 | M | *S.40* How this boom ends is still open. · *S.41* This channel works toward one ending: superintelligence that is … | OVER YOUR STREET, the bar hangs in the sky above the roofs: the ratio bar, its end open (HOW THIS BOOM ENDS IS STILL OPEN) · all five segments light warm together: GOOD FOR EVERYONE · THE FOUR IN FIVE INCLUDED | the bar turns into cards |
| P4.41 | S.42–S.46 | 19:01.6 | M | *S.42* Is that the ending you want too? · *S.43* Then subscribe. · *S.44* Want to learn how films like this are made? · *S.45* I will share my knowledge soon. · *S.46* The waitlist is in the pinned comment. | ON THE BAKERY WINDOW (warmer, Lösung palette): CHANNEL CALL 2 (new wording, not the same picture as P3.23): the SUBSCRIBE card · the course line: the small screen · WAITLIST · PINNED COMMENT | the pinned card becomes your phone's note |
| P4.42 | S.47–S.50 | 19:14.1 | M | *S.47* And that note in your phone. · *S.48* Maybe somebody has done it by now. · *S.49* Or maybe it was waiting for a model that … · *S.50* Open it. | THE NOTE from P1.17 on your phone · it greys (somebody did it?) · a new cyan disc arrives beside it and the note warms to gold (waiting for a model that didn't exist yet) · on "Open it." the note opens and its light floods the frame | the note's light becomes the disc on the horizon |
| P4.43 | END | 19:25.0 | W | end screen 15 s | END SCREEN 15 s: the plate, calm; the boat far out on the gold path, the harbor behind, no type, nothing in the end-screen areas | — |

## 7 · Transition map (summary; every single boundary is in the last column of § 6)

- **Carrier families used** (each boundary: an element of shot A becomes a form of shot B; never an invented object that travels, §13.5a):
  the coat → you (H.01 → H.02, iris) · dots → bar → water → windows (common-fate morphs, `fn`) · a line of THE STORY lifts off and becomes a map
  pin (1.01) · map dot → street lamp (1.05) · ground line → horizon → sea chart (1.13) · phone frame closes around the chart (1.15) · plate disc
  → round shop window (1.20) · shop window → portal (1.23) · cover → portal (H.14) · matched receipt columns → week days (2.11) · app pane
  peels off the laptop (2.14) · old disc slides out, new one snaps in (2.19) · TUE tile → date tile (MR2) · release tick → job box (2.61) →
  shoebox on a shelf (2.64) · phone screen → clip (C1) → TUE tile (2.80) · a boat's wake → a written line (2.87) · Jasper's box sinks into the
  sea chart (2.94) · water → field rows (2.97) · generations bar → the head-start stack (2.99) · shortest bar → the gold path of the plate
  (2.106) · lit window on the pier → the office (2.108) · window → same window from above (MR3) · the $1 bar stands up and the camera pulls
  back (3.31) · bars' top edge → roof ridge (MR4) · a hand on the roof → tree rings (3.50) · contact list → task grid (3.65) · shutter line →
  shoreline (3.78) · box → binder (3.86) · phone on the desk → your hand lifting it (MR5) · year strip dot opens into the weekly page (S.10) ·
  lines → money (S.23) · two contents of the ? box → two speed lines (S.33) · struck END → iris → the plate (S.38) · the note's light → the
  disc on the horizon (S.50 → END).
- **Package joins:** P1|P2 = MR1 hard cut: P1.41 ends on the year bar vanishing at y = 540; P2.01 opens on the model row's axis at y = 540
  (shape rhyme: one horizontal line, same height, same left-to-right direction). P2|P3 = the clip: P2.37 portals into the phone screen,
  the clip shot pulls back into the TUE tile of P3.01 (rect `[884, 452, 152, 86]`, P3 may move it and then sets it in `scenes/clips113.mjs`).
  P3|P4 = MR4 hard cut: the top edge of the six gold bars at y ≈ 300 → the roof ridge of P4.01 at y ≈ 300.
- **Overlap:** the next shot starts 0.3–0.5 s before the row (`pre`), carriers run 0.7–1.1 s (`lead`, `dur`). Never a crossfade, never a
  cut to black, never two transitions stacked.

## 8 · The one wow moment per section

| section | wow | why it is the biggest moment there | smaller accents (kept below it) |
|---|---|---|---|
| Hook | P1.01 H.01 (anchor 1): frame 0 = the thumbnail, the title rises, the boat moves out | the only painted image, the promise | 4 IN 5 rising (H.06) |
| Station 1 | **P1.28 1.18–1.19 (anchor 2) "Look at the ocean."**: from the crowded boats the camera pulls back and rises to the open sea | biggest scale jump of the act (cramped → endless), most light, the music opens | 3 IN 4 shops (1.10) |
| Station 2 | **P3.14 2.106–2.107 (anchor 3), the Kernsatz on the plate**: the path opens and fills, three times, faster each time | the film's thesis in its own picture; all three contrasts (tempo: three accelerating pulses; colour: gold path vs steel boats; scale: the tiny rowboat vs the harbor) | the TUE tile turning gold (2.42, P2.21) stays a single hard accent, no scale jump, no music peak |
| Station 3 | **P3.37 3.31–3.33**: the cyan $1 bar fills the frame as if it were everything, then the camera pulls back hard: six gold bars tower beside it, you tiny at their foot | Maßstab-Kontrast in a chart: what looked like the whole boom is the small one | ONE FELL · ONE FLEW (3.15–3.16) |
| Solution / close | **P4.39 S.38–S.39 (anchor 4)**: from the boat the camera rises, the harbor falls behind, the gold path widens to the frame edges: THE BIGGEST BOOM / IS AHEAD OF YOU | the leitbild's biggest view, the music's last peak | both speeds meet in you (S.33–S.34), the stamp CHECKED (S.16) |

## 9 · Mid-roll cuts (hard, only here; each with a shape rhyme)

| # | after | last frame of A | first frame of B |
|---|---|---|---|
| MR1 | 1.46 "…vanish in a single day?" (P1.41) | the podcast team's ~1 YEAR bar vanishes, a thin horizontal line at y 540 stays | P2.01: the model row's time axis at y 540, the first cyan disc arriving from the left |
| MR2 | 2.51 "For lawyers, one like it has already come." (P2.26) | the law tower's gold TUE tile, square, right of centre | P2.27: the date tile EARLY 2026, same size, same place |
| MR3 | 2.109 "How long do you get?" (P3.15) | the office window, a lit rectangle, the gold bar under it shrinking | P3.16: the same window seen from above in the snowy town, same screen position |
| MR4 | 3.43 "Why does that part hold…?" (P3.42) | the six gold bars standing in the washing water, top edge y ≈ 300 | P4.01: the roof ridge at y ≈ 300, the roofer on it |
| MR5 | S.04 "What do you do with it?" (P4.23) | the phone lying on the desk in the office | P4.24: your hand lifts the same phone at the same spot |

Shot `pre` for the first shot after a mid-roll = `R[id] - T.MR(i)`, so the cut sits exactly on the mid-roll time of the timing file (studio time
= question end + 0.3 s; 1.7 s of air after the question, the music changes there).

## 10 · Clip slot C1 (Sam Altman, real footage with lower third)

After 2.79 "…listen to what he says about timing." Source: Stanford GSB, 21 Oct 2026, `youtu.be/anAmTGcewX8`. Wording fixed in v4 / faktencheck: "My, like, chronic disappointment in MBA
students is that they always want to just, like, go do the thing that was cool, like, five years ago and not do the new thing. And I think
this is a great time to go do the new thing." In ~25:08, out ~25:21 (~13 s, segment marks ±2–3 s, set at the iMac); short version 25:17–25:21. In: P2.37 portals into the phone screen showing the
ChatGPT app (the name card SAM ALTMAN · CEO, OPENAI stood beside it a beat earlier, 2.77). The clip shot (`scenes/clips113.mjs`,
`clipShot`) shows the footage full frame with the lower third **ORIGINAL FOOTAGE · SAM ALTMAN · CEO, OPENAI · STANFORD GSB · 21 OCT 2026**
(name big, caps line under it, soft elliptical scrim, gold bar left), the HUD hides under the footage. Out: pull back into the TUE tile of P3.01.
Without a cut (today) a quote plate of the slot's length stands in. When the cut exists: `audio/clips_cfg.json` (speaker, role, transcript,
lower_third) + the timing file's slot (`file`, `file_in_s`, `file_out_s`, `placeholder: false`) → `python3 -I tools/clipframes.py` → frames
in `$F113CLIPS/C1/` (default `/tmp/claude-0/f113/clipframes/C1/`). Every row after C1 anchors on row ids, so the real length moves everything.
The second Altman mention (3.71–3.72, 20VC 2024) is a **name card, not a clip** (paraphrase in the VO).

## 11 · Nicht wiederholen (picture ideas of the five newest films)

| film | its picture ideas (from its `docs/MOTION.md`) |
|---|---|
| #115 AI Discoveries | the gold exponential curve over the night city with six model dots, MODEL 7 on top; the door with four padlocks + lock HUD (LOCK n OF 4); the glass case; the catalog of discoveries; lists on a laptop screen in a room; the line of volunteers; you on a roof |
| #105 Hinton: AI Will Break the Banks | the bank temple with the golden crack (kintsugi seam); the street of three banks; coins splitting into three stacks; the bank ledger / server panel; a neural network; the Nobel medal; the shield dome; chapter cards 1 OF 3 with a counting bar; the crash line chart; the debit card; the press room |
| #103 Anthropic: Superhuman AI by 2028 | gold robot arms of light drawing arms; the loop; the speed lever; the race track; podium and odds; the cabinet MODEL 7; stairs 2019 / today / 2028; hourglass; reactor rods; gate; shop window DUTY BY LAW |
| #102 The Earth in 2050 | the glowing Earth globe; the brass apothecary scale (TAKES · GIVES BACK); the gold needle and the spinning cyan ring; the valley 2050 with turbines, river and data centre; the turtle |
| #98 Your Health in 2050 | the capsule moon over a river town; the split-flap arrivals board; the medicine box; the price tag; the fork in the road |
| older bans repeated there | #95 road to a golden sunrise, switches/levers, year counter, kitchen table · #81 doors, glass-door rows · #79 night street, tower, ladder · #74 village motifs |

How #113 stays clear of them: no curve for progress (release **ticks** and **one season** bars instead) · no locks, doors or chapter cards
(THE STORY's five strikes carry the structure; the office is entered through a stairwell cutaway and a window, never a door) · money as bars
and payment slips, **no coins** · value as blocks that fall, **no crash line** · a **flat dot map**, no globe · labs as five monoliths that
pulse, **no race track, no podium**, no lever · no scale, needle, split-flap board, price tag, capsule · no ladder or stairs as a progress
metaphor (the stairwell is a real place) · our street is a low row of three shops on one ground, not a night street of towers or temples.
Always banned: robots, brains, matrix code, circuit boards, clock faces, logos, flags, faces, red.

## 12 · Explainer share (estimate, REGELN §13.2)

On the provisional timing (`tools/shots113.py` on `audio/timing.est.json`, weights E 1 · M .5 · W/S/C 0, per second): **68.0 %** (target 60–70 %)
· E 570 s · M 466 s · S 95 s · W 37 s · C 13 s (placeholder) · per package P1 69.9 % · P2 65.8 % · P3 71.5 % · P4 65.0 %. The real VO and the real
clip length (likely 15–25 s) will move it down by ~1 point; if it leaves the band on the real timing, the levers are named: P3 can turn P3.05,
P3.10, P3.13 (bars on a desk sheet) into M; P1 can turn P1.07 into M on the magazine wall. Re-run `tools/shots113.py` after the VO lands and
after every package's refinement of its rows file; the share goes into every progress report to Jakob (§13.8).

## 13 · The shared kit (`lib/f113_kit.mjs`) and what each package uses

Four agents build at the same time, so the look must come from ONE kit: same figure, same disc, same card, same street, same strike, same chart
style. **Kit phase first** (one agent, before the packages; ends with `tools/kitsheet113.mjs`, one sheet that renders every block below at
1920×1080 for review against `scenario-motion` and §13.14). Then the kit is **frozen**: packages put their own parts in `lib/f113_p1.mjs …
p4.mjs`; a package that needs a kit change asks the lead (one line), it never edits `f113_kit.mjs` itself. All blocks follow §13.15
(`ctx.globalAlpha *=` only, nothing switched on at full strength, every element has an origin) and take `(ctx, …, t, o)` with progress
values `u` 0..1 so packages drive them from word times.

| # | block (function) | what it draws, the look that must stay identical | P1 | P2 | P3 | P4 |
|---|---|---|---|---|---|---|
| A | `leitbild(ctx, t, o)` + `LEIT`, `loadPlate` | the plate under `cam {z, fx, fy}`; overlays `glint`, `breath`, `wake`, **`boats` (steel boat silhouettes cut to the plate's boats, sliding into the gold path, u 0..1, several waves)**, `open` (path width), `rise` (disc lift), `title` (sky type: words + word times) | ● | | ● | ● |
| B | `you(ctx, x, y, h, o)` · `folk(ctx, x, y, h, o)` | you = `du` with the yellow coat (poses: stand, sit at a desk, row, carry a box, hold a phone, turn a screen, hand over); folk = plain indigo-slate silhouettes with seeds (coat, bag, cap, baker's apron, plumber's overall, hoodie, suit), never yellow, never a face; both breathe | ● | ● | ● | ● |
| C | `title`, `bigNum`, `label`, `caps`, `tag`, **`strike(ctx, x, y, w, u)`**, **`goldWrite(ctx, s, x, y, u)`** | Instrument Serif for numbers and titles, Inter caps for labels; the strike is a steel line with `back` overshoot; gold italic replacement written by a mask from left to right | ● | ● | ● | ● |
| D | **`story(ctx, t, o)`** | THE STORY booklet card: fixed geometry and the five lines; `o.open`, `o.write[i]`, `o.vignette[i]`, `o.strike[i]`, `o.replace[i]` (gold text), `o.stamp` (THE END.); the same card in all four packages | ● | ● | ● | ● |
| E | **`ratioBar(ctx, x, y, w, h, t, o)`** | five segments, `o.cyan` index, gold outlines, `o.fill` (people-dot texture), `o.you` (you inside a segment), `o.warm` (all five warm), `o.from` points (dots flowing in) | ● | | ● | ● |
| F | **`seaChart(ctx, t, o)`** + `tide()` | top-down water (WATER palette), harbor bottom left with moored boats, `o.boats` [{x, y, dir, v}], `o.pools` [{x, y, r, open, fill}], `tide(pool, u, speed)` streams boats into a pool; `o.crop` (inside a phone) | ● | ● | ● | ● |
| G | **`street(ctx, t, o)`** · **`office(ctx, t, o)`** · `bakery(ctx, t, o)` · `openOffice(ctx, t, o)` | one ground line, three fronts at fixed x (bakery 520, van 960, pharmacy + office above 1420); window API (`light`, `goldEdge`, `cyanSpark`, `callLine`); the office above the pharmacy: desk, amber desk lamp (hero light), laptop (cyan), window to the street, shelf of client folders, `o.snow`, `o.dawn`, `o.summer`; the bakery inside after closing; somebody else's open-plan office | ● | ● | ● | ● |
| H | **`shoebox(ctx, x, y, s, t, o)`** · `ledgerPage(ctx, x, y, w, h, t, o)` | cardboard box (`K.BOX`), lid `o.open`, contents (curled receipts, statements, invoices), `o.spill`, `o.sort`, `o.match` (gold lines), `o.year`, `o.redact`; the ledger page with rows, a pencil, gold ticks cascading (`o.ticks`) | | ● | ● | ● |
| I | **`disc(ctx, x, y, r, t, o)`** · `modelRow` · `labs(ctx, t, o)` | the model = cyan disc with rings that pulse inward when it "thinks" (never robot, brain, face); the row of releases on a time axis; the labs = five dark monoliths on a horizon, each holding a disc, `o.swap`, `o.fire` | | ● | ● | ● |
| J | **`weekStrip(ctx, x, y, w, t, o)`** · `tueTile(ctx, x, y, s, u)` | MON–FRI tiles; per day `fill` (box brown = eaten, cyan = done by the machine, gold = free); the TUE tile turning gold with a 3-frame flash and `back` settle | | ● | ● | ● |
| K | `phoneUI(ctx, t, o)` on base `phone` | screens: `notes` (THE NOTE), `feed`, `chat` (bubbles, chips, drafts, SEND), `contacts` (silhouette avatars, rings), `app` (a named app, no logo) | ● | ● | ● | ● |
| L | chart set: `barH`, `timeBar`, `tickRow`, `valueTower`, `slips` | one chart style for every number (dataviz skill): bars of light on night blue, cream numbers, steel for loss, gold for gain, cyan for machines; `valueTower` = blocks that crack and fall (no line charts for crashes); `tickRow` = ten tries / release ticks | ● | ● | ● | ● |
| M | `yearLine(ctx, t, o)` | TODAY → A YEAR with the ? box (`o.box` contents) and the `1 DAY` sweep | ● | | ● | ● |
| N | `twoSpeeds(ctx, t, o)` | one time axis; the cyan line in weeks, the amber line as fast as trust; `o.meet` bends both into a point (you) | | | ● | ● |
| G2 | `town(ctx, t, o)` | the town from above (top-down map of lit office windows, yours fixed at one spot): `o.lit` per window (gold = only you, cyan = the model everywhere, weekly page icons), `o.snow`, `o.summer`, `o.pool` (an opening spreading from your window) | | ● | ● | ● |
| O | `flow(ctx, from, to, u, o)` | common-fate morph of point sets (dots → bar, bar → water, windows → icons) for `fn` transitions, arcs not straight lines, group stagger | ● | ● | ● | ● |

**Package-only parts** (each in its own `lib/f113_pN.mjs`): **P1** `dotWorld` (the flat dot map from `data/land.json`, rastered once and
cached; Global North outline), the five people and the count, the headline tower and the magazine wall, the podcast desk, the founder
silhouette for 45 · **P2** app/model peel, the test loop, ten tries, plug-ins, the shelf of trade shoeboxes · **P3** Jasper's box and ad cards, the farm
field, the OpenClaw desk and star pile, the café table, the law-firm floor plan, the glass pane, the six result cards · **P4** two houses and
three winters, tree rings, the task grid with the frontier line, the ANYTHING shutter, the weekly page (IN · OUT · DUE), the call lines, the
monthly slips.

**Known traps in the copied engine libs** (REGELN §13.15): `mapDraw` in `lib/f102_kit.mjs` is fixed here (multiplies the inherited alpha).
Absolute `globalAlpha` still sits in `lib/f10_editorial.mjs` (lines ~173–197 shadows, ~394 figure `o.alpha`, ~693), `lib/f16_kit.mjs` (~271,
~368), `lib/kit.mjs` (~158–170 clip frames), `lib/f103_kit.mjs` (~206, ~335): do not call those inside a fading layer, or wrap them (`f113_kit`
re-exports safe versions where a package needs them).

## 14 · Rules for the four build agents (read before the first line of code)

1. Load the four skills (+ `dataviz` for numbers); read this file, REGELN §13 and `stil/STIL-editorial-nacht.md`. Build agents run on the
   current project model, set explicitly in the agent call (REGELN §16.16).
2. One shot per row of § 6 (ids, rows, type, carrier); every sentence of the shot adds its own literal element on its word (`s.w('phrase')`).
   Refine your `docs/rows/pN.txt`: replace every TODO with what the frame shows literally for that sentence; keep the ids.
3. Shots anchor on row ids and phrases only, never on seconds; the provisional timing will be replaced by the real VO.
4. Nothing ever stands still (camera breath + one secondary motion per hold); max 1–2 elements in active motion at once; ≤ 2 hard accents per
   30 s, ≥ 0.8 s calm after each accent; onset order hero → label → source.
5. Every boundary uses the carrier of § 6; no crossfades, no cut to black, no popping element (`smooth.py` must stay clean outside planned cuts).
6. Hard cuts only at your mid-roll rows (`out: { k: 'cut' }`, next shot `pre: (R, T) => R[id] - T.MR(i)`).
7. Type: numbers, names, places, dates, sources, 1–4-word labels; on screen ≥ 1 s per 12–15 characters; y ≤ 820; HUD tags in `scenes/hud.mjs`
   (your rows only).
8. Review loop per package before the lead sees it: stills every 0.33 s + every transition (`render.mjs --snap`, `tools/sheet.py`), run the
   checklist of `motion-director-gates` Gate 7 and `world-class-motion-design` Part 7, fix the five weakest shots, then `seam.mjs` over every
   boundary and `calm.py` on a 720p render of the package (cuts/min ≤ 1, no still stretch > 2 s, still frames < 5 %). Report: contact sheet,
   share of your package, the open points.

## 14a · Kit frozen (23.12.2026, after the kit phase) · rules for the four builders

State: `lib/f113_kit.mjs` holds every block of § 13 (A plate + skyTitle · B you/folk/handPhone · C label/tag/strike/goldWrite/countLine ·
D THE STORY · E ratio bar · O flow · I disc/modelRow/labs · F sea chart · G street/office/bakery/openOffice · G2 town · H shoebox/ledger ·
J week strip/TUE tile · K phoneUI · L chart set · M year line · N two speeds · carriers `out.*` · PRINT113). The API overview stands at the
head of the file; `node tools/kitsheet113.mjs` renders every block (`/tmp/claude-0/f113/kitsheet/sheet.jpg`). The hook (P1.01–P1.07,
H.01–H.10) is built in `scenes/p1.mjs` + `lib/f113_p1.mjs` and is the reference for timing, density and carriers.

1. **Never edit `lib/f113_kit.mjs`, `film.mjs`, `engine.mjs`, `render.mjs`.** A missing part goes into your own `lib/f113_pN.mjs`
   (built from kit pieces). A real kit bug: report it to the lead with a snap; the lead changes the kit once for all four.
2. One file per package: `scenes/pN.mjs` default-exports `async (T, R) => [shots]`. Shot = `{ id: first row, name: 'P2.07', last?, pre?, draw(ctx, t, s), out }`.
   Rows nobody covers show a placeholder with the row id (`film.mjs`), so a half-built package still renders end to end.
3. Times only from the real VO: `s.w('phrase')`, `s.we()`, `s.r(id)`, `s.e(id)`, or `T.G(phrase, nth, T.row(id).start)`; never literal seconds.
4. Same scene across shots (as P1.02/P1.03, P1.04–P1.07): share one draw function and one camera function of t; the boundary is then an
   invisible `out.cut()`. Every other boundary uses the § 6 carrier (`out.iris / portal / pull / fn`), never a crossfade.
5. `ctx.globalAlpha *= a` only; nothing pops; text y ≤ 820, ≥ 1 s per 12–15 characters; no red, no logos, no faces; the yellow coat is you only.
6. Motion floor (measured on the hook): calm scenes need a continuous camera (no zero-speed keys in a hold: `pushCam` eases to zero at each
   key, so use one linear move per hold) plus one secondary motion (lamp sway, mist, glints). Check a 1080p render with
   `python3 tools/calm.py part.mp4 --scale 1280:720`: still frames < 5 %, none > 2 s, cuts/min ≤ 1 (mid-rolls only).
7. Clip slot C1 is owned by `scenes/clips113.mjs` (lower third SAM ALTMAN · CEO, OPENAI / ORIGINAL FOOTAGE · STANFORD GSB, OCT 2026; footage
   from `films/113-…/clips/C1.mp4` when present, else a dark placeholder card). P2 ends into it, P3 starts out of it.
8. The plate is read from `$F113_PLATE_SRC` (default `/home/user/thumbs113/plate-c-notext-2560.png`, never in the repo).
9. Build agents run on the project model set explicitly in the agent call (REGELN §16.16: Opus 5.6) and report contact sheet, package share
   and open points per § 14.8.

## 15 · Open items (not blocking the plan)

- **Plate without type.** The thumbnail has AI BOOM: WIDE OPEN baked in; no clean original exists. Preferred: one image edit of
  `f113-c-wideopen-2560.png` that only removes the title (the plate is the one allowed AI image). Fallback ready: `python3 -I tools/plate113.py`
  (code retouch of the sky, writes `/tmp/claude-0/f113/plate/c-1920.jpg`); it leaves a faint darker band just above the disc where the type's
  glow was, visible at z > 1.1 on the disc: fine for building, polish before the render.
- **VO v4** (`skript/vo-v4.txt` exists, 5 word fixes + C1 line; same sentence count, row ids unchanged, est. 19:40.3; rows P2.14, P2.28,
  P3.29, P3.32, P4.15, C1 already updated to v4). Re-run `tools/est_timing113.py` or wait for the real `audio/timing.json`; then `tools/shots113.py`; check every number
  and HUD tag against v4 (e.g. "almost a fifth" = −18 %, "eight hundred billion" = −830 bn, 7 in 10 Global North, 3 in 4 = 23.3 % users).
- **C1**: wording fixed; set in/out (~25:08 / ~25:21) at the iMac (YouTube is blocked in the cloud); the cut ends on a full sentence.
- **Section starts for the audio agent**: the row ids above assume these section starts: H "The biggest artificial" · 1 "Start with the place." ·
  2 "Because artificial intelligence itself" · 3 "So being first alone" · S "Go back up the stairs" (same list in `tools/est_timing113.py`).
