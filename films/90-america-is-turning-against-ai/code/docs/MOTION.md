# Film 90 · "America Is Turning Against AI" · MOTION (concept, binding)

**Skills (loaded by the lead and by every builder, first thing):** `anthropic-skills:scenario-motion` (channel style, wins on conflicts),
`anthropic-skills:world-class-motion-design`, `anthropic-skills:fluid-motion-design`, `anthropic-skills:motion-director-gates`, `dataviz` for
number graphics. No ad skills. Style: `stil/STIL-editorial-nacht.md`. Build rules: REGELN §13 + §14 (§13.5a: the carrier comes out of the
picture before and turns into a form of the next; never an invented recurring dot / spark / plane).
Script: `film-90-sanders-notstand/skript-v3.md` + `vo-v3.txt` (after the fact check of 8.12.; ON SCREEN notes of v3 are binding).
Timing: `audio/timing.json` (real VO, the audio agent) else `data/provisional_timing.json` (≈ 2.45 words/s, 690 s incl. 15 s end).
Shot list: `docs/shots.md` (175 rows; **explainer share 67.5 %** on the provisional timing; recompute with `python3 tools/shots90.py` when the voice lands).

## 1 · Intent
One message: **America isn't turning against AI. It's turning against not being asked.** Audience: curious non-experts, both parties.
Mood: calm, civic, exact; warm where people act, cool where machines grow. 16:9, 1080p30, ~11:30. A motion-design film, not an animated
illustration: every sentence gets its own composed picture that shows literally what is said (§13.1). Neutral: no party colours, no heroes,
no villains; every quote with name, date, source.

## 2 · The leitbild (anchor only, 4 visits: hook H.01-H.06 · the turn 1.19-1.21 · your town 5.04 · the close E.09-E.20 + end screen)
**THE POLLING PLACE AT THE EDGE OF TOWN.** One night ground line. A small polling station (school-hall shape, three warm gold windows, a
VOTE sign over the door, a path of light to it); behind it on the horizon a vast, LOW, WIDE data center block with cyan vent stripes and roof
fans; power lines walk from it into the town. You, tiny in the yellow coat, on the path. Inside: **THE BOOTH** (two side panels, a narrow
shelf, a lamp, the ballot, **the pen on a chain**). The script plants the pen ("You pick up the pen" → "the pen in your hand" → "whoever
picks up the pen" → "a booth, a narrow shelf, and a pen on a chain"): the booth is the leitbild's inside and the film's last picture.
Kit `town()`, `booth()`, `ballot()`. Never a ride through this world: it opens and closes acts, everything else is graphic.

## 3 · Motion DNA (cell: CALM × SHARP, "editorial / civic")
- Tempo: one new picture per sentence (2-5 s), slow pushes in between; hard accents only for a card flipping, a lever pulled, a stamp/bar
  landing: ≤ 2 per 30 s, then ≥ .8 s calm.
- Easing: `expoOut` / `rise` for arrivals, `quartIO` for camera and carriers, `sineIO` for drifts, `back` (overshoot-settle) ONLY for the
  brake levers and ballot cards (paper and metal that land).
- Base unit .45 s (type rise, small parts) · .9-1.1 s (carriers) · stagger .05-.12 s, reading order or outward from the impulse.
- Physics: paper is light (rises, settles with a tilt) · levers and the urn are heavy (anticipation, short hard stop) · light breathes.
- Shape language: flat editorial shapes with grain gradients, no outlines, no 3D look. One hero light per picture.
- Type: Instrument Serif (headlines, numbers, quotes) + Inter 600 caps (labels, sources). Words rise ON the spoken word. Never a full sentence
  of narration on screen; quotes and posts in their original wording.
- Camera: one slow move per picture + the film-wide float (`cameraFloat`), nothing ever stands still.
- Signature move: **the lever** (a hand brake handle; pulled = someone reaches for the brake; two handles = both parties).

## 4 · Palette and colour code (channel palette, strict; §13.14)
| meaning | colour | kit |
|---|---|---|
| people, voters, the vote, the pen, "asked" | gold / amber light (`P.halo0`, `P.core0`, `GOLD`) | ballot gold side, windows, `pen` |
| you | the yellow coat `#f2b632`, tiny | `du()` |
| machines, labs' AI, the data center | cyan (`CYAN`: `#8fe6ff`, core `#e8fbff`, deep `#0a6f8c`) | `dataCenter()`, `machine()` |
| institutions (Senate, courts, White House, Congress) | night blue + pale steel `#a9c8ea` | `lectern()`, `front()` |
| evidence (documents, posts, quotes) | cream paper, indigo ink, gold marker / night-blue post cards | `doc()`, `post()`, `quote()` |
| world | night indigo `#080b27 → #0c1f5c`, one pool of light | `ground()` |
| **BRAKE 1 OF 3 · FULL STOP** (Sanders) | amber `#ffb35c`, sign ● (a full stop) | `BRAKES[0]` |
| **BRAKE 2 OF 3 · A RISING LIMIT** (OpenAI) | cyan `#8fe6ff`, sign ⌐ step line | `BRAKES[1]` |
| **BRAKE 3 OF 3 · TESTS AND A WAITING PERIOD** (Anthropic) | pale steel `#a9c8ea`, sign ☑ tick box | `BRAKES[2]` |
No red, no party blue, no crimson object, no flag. Parties are labels. "Not okay" and warnings are cream type, not red.

## 5 · Motifs (few, strong, each SHOWS the script)
1. **The polling place + the booth + the pen** (leitbild, §2).
2. **Ballot cards** (`ballot()`, `card55()`): the 55 votes, 52 gold (LIMIT); Trenton's five; Clarksville's yes; they return in the close.
3. **The urn** (`urn()`): where the hook's question lands; its slot rhymes into the Senate desk edge.
4. **The Senate lectern** (`lectern()`): Sanders as an upright editorial silhouette (no face, no caricature), microphone, curved desks.
5. **The week clock** (`weekClock()`): a ring of seven day segments 30 NOV – 6 DEC; the hand walks MON → TUE → WED; a small lever on each
   day someone reached for the brake. The film's "clock in the middle" (Act 2).
6. **Levers and bars** (`lever()`, `brakeBar()`): one hand brake handle per actor; one long bar across three race lanes ("a limit that binds
   them all"); the two-handle lever (both parties).
7. **Evidence plates**: rebuilt posts (`post()`: name, handle, date, exact text; no logos, no screenshot look), quote cards (`quote()`:
   original wording, name, date, source), documents (`doc()`), name cards (`nameCard()`), video title plate (`titlePlate()`).
8. **Chapter cards** (`chapterCard()`, `chapterBar()`): BRAKE n OF 3 + name, its colour and sign; the counting bar top right stays during Act 3a.
9. **The lab** (B2 builds it in its lib): the sealed glass room, the cable to the real internet, the 15 tiles, the TEST frame.

## 6 · Energy arc
Hook (dense: 16 pictures in 64 s; the first wow H.09 52 OF 55) → Act 1 Trenton (a story, steady; wow 1.08 four of five) → the turn in the
booth (WHO DECIDES?, quiet) → Act 2 the week (the clock ticks, faster; Sanders; the critical moment calmer, darker) → what they saw (tension;
**the film's one big wow: 3.09 the real world in a TEST frame**) → 3.17 IN COMMON (warm) → Act 3 the three brakes (chapter cards, clear,
rhythmic) → 4.26 the same line 10^25 → your part (warmer, more gold) → the close: the kernsatz over the leitbild, the booth, 15 s calm.
One wow per chunk is marked * in shots.md.

## 7 · Transition map at every section boundary (§13.5a: an element of A becomes a form of B; the full per-row list is the column "Träger" in shots.md)
| boundary | element of A | becomes in B | technique |
|---|---|---|---|
| H.01 → H.02 (leitbild → booth) | the polling station's lit door | the booth's lamp-lit opening | `portal` into the door |
| H.06 → H.07 (booth → hall of booths) | your booth's shelf | one shelf in a row of booths | `pull` back |
| H.10 → H.11 (urn → Senate) | the urn's glowing slot | the edge of the Senate lectern (same line, same height) | `fn` morph |
| H.11 / C1 (Senate → clip) | the name card | the clip plate | `clipPlate` from the card rect |
| H.16 → 1.01 (hook → Act 1) | the three cyan discs | the left column of IN COMMON? | slide in place |
| 1.01 → 1.02 | the ballot's place line | the gold locator dot on Ohio | `iris` from the dot |
| 1.18 → 1.19 (Clarksville → booth anchor) | the YES oval of the bar | the oval under your pen | `iris` |
| 1.21 → 1.22 | the gold WHO DECIDES? | lifts off the paper, lands before the lab plates | `pull` |
| **1.24 ‖ 2.01 MID-ROLL 1** | the lever beside the lane | the hand of the week clock (same angle, same place) | **HARD CUT** (rhyme) |
| 2.09 → 2.10 | the price line | folds back into the week clock's MON segment | `fn` |
| 2.13 → C3 → 2.14 | name card → plate | the plate folds into two arrows | `clipPlate` |
| 2.23 → 2.24 (Sanders → critical moment) | the calendar strip | the row of lab plates | slide |
| **2.34 ‖ 3.01 MID-ROLL 2** | the closed report cover | the same cover opening (same place, same size) | **HARD CUT** (rhyme) |
| 3.11 → 3.12 | the escaping small discs | the discs in the three race lanes | match move |
| 3.20 → 4.01 (Act 2 → Act 3) | the long brake bar | the one glowing line of the speech page | `fn` morph |
| 4.06 → 4.07 / 4.11 → 4.12 / 4.14 → 4.15 | the counting bar's next segment | grows into the chapter card | `portal` into the segment |
| **4.34 ‖ 5.01 MID-ROLL 3** | the two-handle lever's round pivot | the gold locator dot of Piqua (same place, same size) | **HARD CUT** (rhyme) |
| 5.03 → 5.04 (Piqua → your town anchor) | the empty council chairs | the polling station's lit door far away | `pull` |
| 5.21 → E.01 (Act 3 → close) | the stack of lobby letters | the 55 ballot cards | morph |
| E.08 → E.09 → E.10 | the empty committee space → the booth → the pen | the leitbild (pull out of the booth through the door) | `pull` |
Chunk seams (B1|B2 at 3.01, B2|B3 at 5.01) are the mid-roll cuts: no shared frame needed, only the rhyme. c01|c02 seam: see the brief.
**Hard cuts: exactly three, at the mid-roll points** (REGELN §3.9: the studio needs them for the ad break).

## 8 · Onset order (attention script), example H.01
tag ELECTION DAY · YOUR TOWN (.15 s) → the data center's vents breathe (already moving) → the windows of the polling station warm up →
AMERICA IS TURNING (on "turning") → AGAINST AI (on "artificial") → you take a step → the door light grows → portal into the booth.
Rule for every picture: at most one onset at a time; type lands ON its word (± 2 frames), the object it names moves 40-120 ms before.

## 9 · Kit (`lib/f90_kit.mjs`, lead; builders import, never edit)
`ground` · `town` (leitbild: `{cam, door, youX, dcGlow, lights, figures}`) · `dataCenter` · `booth` (`{pen, ballot, lamp}`) · `ballot`
(paper, question lines, YES/NO ovals) · `card55` (ballot card, pale/gold) · `urn` · `lectern` (Senate) · `senator` (upright silhouette) ·
`weekClock` (`{day, hand, levers}`) · `lever` (hand brake handle, `pull`) · `brakeBar` · `BRAKES` + `chapterCard` + `chapterBar` · `post` ·
`quote` · `nameCard` · `titlePlate` · `locator` (state outline + dot: OH, AR, MO, NY) · `front` (flat institution front: court, White House,
Capitol) · `pen` · figures `du`, `person` (upright) · type `big caps T wordsIn wrap source mark` · carriers `portal pull iris slide`.
Gallery: `node tools/kit90.mjs` → `/tmp/claude-0/f90/kit/` + `python3 tools/sheet.py /tmp/claude-0/f90/kit kit.jpg 4`.

## 10 · Nicht wiederholen (worlds of earlier films)
- **#88 When AI Breaks Encryption:** the HALL OF LOCKS (rows of hanging padlocks, the big lock, you), the phone with the bank page, the
  ladder of key sizes, the lattice, the globe of locks, folders, the two dials. → no padlock anywhere in #90.
- **#79 Your Life in 2050 (worst case):** the night street of 2050 walked through, the TOWER THAT NEVER GOES DARK behind a fence, the revolver
  cylinder born from a brass alarm clock, the NOT NEEDED counter, the bench. → our data center is low and wide on the horizon, no tower, no
  fence; the week clock is a ring of days, not an alarm clock.
- **#72 Why AI Billionaires Are Building Bunkers:** the VALLEY of lantern people with the round hatch in the slope, the ground line with
  cut-away bunker sections, the suspect list, the Earth at night. → no hatch (the silo of 4.23 is a flat top-view tile), no globe.
- Also: #83/#84 brake thumbnails (no car pedal, no car), #68 race map/podium, #63 scale object, #67 headline sky. Details: shots.md §4.

## 11 · Gates (lead and every builder, per chunk, before reporting)
1. Stills every ~2 s + every transition as a contact sheet (`node render.mjs --snap … --dir D && python3 tools/sheet.py D sheet.jpg 4`):
   does each picture show the sentence spoken at that time (shots.md)? Poster test. §13.14: figures upright, no overlapping ways/roads,
   palette strict.
2. Render the chunk (`tools/shards.sh`), then `python3 tools/calm.py`, `python3 tools/smooth.py`, ffmpeg `freezedetect=n=-60dB:d=0.3`
   (no freeze > .3 s, still stretches < 5 %, none > 2 s).
3. `node tools/seam.mjs --at <every shot boundary>`: no POP / BLACK / FROZEN flags (the three mid-roll cuts are expected POPs).
4. Subtitle band y > 860 free of type and key objects; no text visible < 1 s; ≤ 2 hard accents per 30 s; 1-2 things moving at once.
5. Abnahmefrage pro Abschnitt (§13.1b): would it stand as its own motion-design piece?
