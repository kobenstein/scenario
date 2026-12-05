# Film 88 · "When AI Breaks Encryption, No One's Safe" · MOTION (concept, binding)

Skills (loaded by the lead and by every builder, first thing): `scenario-motion` (channel style, wins on conflicts), `world-class-motion-design`,
`fluid-motion-design`, `motion-director-gates`, `dataviz` for number graphics. Style: `stil/STIL-editorial-nacht.md`. Build rules: REGELN §13 + §14.
Script: `film-88-rsa/skript/text-v5.md` + `vo-v5.txt` (final). Timing: `audio/timing.json` (real ElevenLabs VO, 674.7 s; the audio agent owns `audio/`).
Shot list: `docs/shots.md` (172 rows, **explainer share 82.8 %** on the real VO; E 471 s · M 174 s · S 7 s · C 22 s).

## 1 · Intent
One message: **the old locks have not been broken, but the people who know most are changing every lock now, and the race is who finishes first.**
Audience: curious non-experts. Mood: calm, exact, a little uncanny. 16:9, 1080p30, ~11:14. A motion-design film, not an animated illustration:
every sentence gets its own composed picture that shows literally what is said (§13.1).

## 2 · Motion DNA (cell: CALM × SHARP, "premium tech / editorial")
- Tempo: long slow pushes (2-4 s), a new picture every sentence (2-5 s), few hard accents (a shackle springing, a stamp landing): ≤ 2 per 30 s.
- Easing: expo-out for arrivals (`rise`, `expoOut`), quart in-out for camera / carriers (`quartIO`), `back` (overshoot-settle) ONLY for metal: shackles, stamps, seals.
- Base unit .45 s (type rise, small parts) · .9-1.1 s (carriers) · stagger .06-.13 s, front → back or reading order.
- Physics: metal is heavy (anticipation pull, short hard stop, small settle) · paper is light (rises, settles with a slight tilt) · light breathes.
- Shape language: flat editorial shapes with grain gradients, no outlines, no 3D look. One hero light per picture.
- Type: Instrument Serif (headlines, numbers, quotes, mixed case) + Inter 600 caps (labels, sources). Words rise from an invisible baseline ON the spoken word. Never a full sentence except original quotes.
- Camera: one slow move per picture + the film-wide float (`cameraFloat`), nothing ever stands still. Carriers = push into / pull out of / open from an object of the previous picture.
- Signature move: **the shackle** (springs open = broken, is exchanged = the lock change, is pulled and holds = "for today, yes").

## 3 · Colour code (never violate)
| meaning | colour | kit |
|---|---|---|
| the OLD locks (RSA, elliptic curves), what we rely on today | brass gold | `OLD`, `padlock({kind:'old'})` |
| the NEW locks (lattices, post-quantum) | pale steel with lattice dots | `NEW`, `padlock({kind:'new', mark:'dots'})` |
| the MACHINE (any AI: Claude, Devin, agents) | cyan disc with rings, never a robot | `CYAN`, `machine()` |
| broken · fake · secret seal · rumor | ONE crimson accent | `CRIM` |
| you | the yellow raincoat, tiny | `du()` |
| evidence (statements, papers) | cream paper, indigo ink, gold marker | `doc()`, `PAPER` |
| world | night blue, one pool of light | `ground()` |

## 4 · Motifs (few, strong, each SHOWS the script)
1. **THE HALL OF LOCKS + the big lock + you** (leitbild, ONLY as anchor: H.01 hook · H.18-H.21 · 2.14 the big lock at 2048 untouched · M.01 · 5.01 half done · 6.27-6.30 pointe · the end). Kit `hall()`, `lockAlone()`.
2. **YOUR PHONE** (bank login, update, old messages; later: the pocket 4.09, the kitchen table 6.22): the UI is the explainer (MIX). Kit `phone()`.
3. **EVIDENCE PLATES**: every statement, post and paper is rebuilt as a plate with the exact wording, marked in gold as it is spoken. No screenshots, no logos. Kit `doc()`, `postCard()`, `quoteCard()`, `nameCard()`, `stamp()`.
4. **THE LADDER** of broken key sizes (829 → 862 → 896, the wall up to 2048): `ladder()`. Returns at 4.04 and small in the end picture.
5. **MULTIPLY / GO BACKWARDS** (two digit ribbons flow into one giant number; the search beam finds nothing): B1 builds it (c02).
6. **THE LATTICE + the new lock + the thin line** ("galactic"): `lattice()`; the quantum computer = a hanging chandelier of rings (B2 builds it, shadow first).
7. **THE TWO DISCOVERIES = TWO FOLDERS** (open / sealed): `folder()`, `lightCone()`. Teased in the hook (H.19).
8. **THE LOCK-CHANGE RACE**: the globe of lights (every light a lock, brass → steel) `globe()`, ten lanes (70 %), the calendar band, the two clocks `dial()` (QUANTUM slow · A.I. faster).
9. **LOCKSMITH + LOCK-PICKER**: a person silhouette and the machine disc with a pick; the picker changes sides; discs test the row of new locks, seals, the crack, the spare shelf (B3).

## 5 · Energy arc
Hook (dense, 5 pictures in 20 s, the three cases) → the real news (documents, calm) → station 1-2 (explain, steady) → station 3 (the two discoveries: tension, the sealed folder; the list of empty fields is the quietest picture) → **the one wow of the film: 3.43 → 4.01 EVERY LOCK? the globe, every light a lock** → station 4-5 (the race, two clocks, faster) → station 6 (turn: hire the lock-picker, warm up: more steel, more light) → pointe at the big lock → end globe, slow.
One wow per chunk is marked * in shots.md.

## 6 · Transition map (c01, the model for all chunks; §13.5a: the carrier is an element of the picture before, it turns into a form of the next)
| boundary | carrier (from A) | becomes (in B) | technique |
|---|---|---|---|
| H.01 → H.02 | the big lock's keyhole | the night around your phone | `iris` |
| H.09 → H.10 | the whole phone picture | the first post card of the rumor wave | `pull` |
| H.11 → H.12 | the marked line of the statement | the banking app | `portal` |
| H.12 → H.13 | the small lock beside your balance | the big lock, close | `iris` |
| H.17 → H.18 | the close lock | the big lock of the hall (camera pulls back) | `pull` (match on the lock) |
| H.21 → 1.01 | the hall dissolves around the big lock | ONE old lock on the night ground | match (`lockAlone`, identical frame) |
Inside a shot, pictures change by the object itself (the page tips back, the next page slides up; the read-out sinks, the quote rises in its place).
**Hard cuts: exactly three, at the mid-roll points** (after 1.18, 3.24, 5.15): the question ends, the next picture starts on a shape that rhymes (marker → marker, seal → document seal, picker → picker).
No invented recurring object (no flying dot, spark, plane). The machine disc appears only where the sentence is about a machine.

## 7 · Onset order (attention script), example H.01
tag SCENARIO (0.15 s) → front-row shackles on "breaks" → rows behind (+.13 s each) → the big shackle (anticipation pull, +.95 s) → light swells → EVERY · LOCK · OPENS on "no one is safe" → keyhole iris.
Rule for every picture: at most one onset at a time; type lands ON its word (± 2 frames), the object it names moves 40-120 ms before.

## 8 · Do not repeat
See shots.md §4. No street, no cylinder (#79/#74), no doomsday clock, no hackers in hoodies, no matrix rain, no circuit boards, no robots, no real logos, no AI images.

## 9 · Gates (lead and every builder, per chunk, before reporting)
1. Stills every ~2 s + every transition as a contact sheet (`node render.mjs --snap … --dir D && python3 tools/sheet.py D sheet.jpg 4`): does each picture show the sentence spoken at that time (shots.md)? Poster test.
2. Render the chunk (`tools/shards.sh`), then `python3 tools/calm.py`, `python3 tools/smooth.py`, ffmpeg `freezedetect=n=-60dB:d=0.3` (no freeze > 0.3 s, still stretches < 5 %).
3. `node tools/seam.mjs --at <every shot boundary>`: no POP / BLACK / FROZEN flags (the three mid-roll cuts are expected POPs).
4. Subtitle band y > 860 free of type and key objects; no text visible < 1 s; ≤ 2 hard accents per 30 s; 1-2 things moving at once.
