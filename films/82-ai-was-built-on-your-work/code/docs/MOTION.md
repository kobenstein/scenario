# Film 82 · "AI Was Built on Your Work" · Motion plan (picture)

Engine and look: film #95 via #103 (Canvas 2D, editorial grain, `PRINT95`), kit `lib/f82_kit.mjs` on `lib/f95_kit.mjs`. Rows: `docs/shots.md`
(one row = one sentence = one picture, written by `tools/shots82.py`). Explainer share on the real VO: **68.7 %** (target 60–70 %).

## Durchgangsidee: THE GLOBE OF OUR WORDS

A glowing gold globe made of tiny tiles. Every tile is one contribution: an answer typed late at night, a review, a post, a photo with its
caption. The machine eats it: a bite on its right flank, square crumbs stream into the round port of a dark hull (cyan rim, never a face).
The globe is the carrier of the whole film. It opens the film as the leitbild of thumbnail A (H.01: frame 0 carries the thumbnail type
AI ATE OUR INTERNET, it turns into BUILT ON YOUR WORK on "built"), comes back in every act (H.06 world, H.23 core, 1.10 theft or learning,
3.10 the second problem, 4.21 everyone forever, 5.18 you set a tile, 5.24 subscribe 1, 7.04 one country, 7.12 the objection, 8.05 under your
own name, 9.01 the dawn) and closes it:

**THE WOW (9.06–9.07, "It was built from all of us. So a piece of it should belong to all of us.")**: the stream reverses and the bite heals
(built from all of us). The globe shows its 12 orange segments, then opens like a flower **in 3D** (`bloomGlobe`): every meridian unbends
around its south end, the tiles ride on the petals' outer skin, the view tilts down, and the petals settle as the flat ring of equal
shares. On "belong" ONE slice lights, the one that points at you; on "to all of us" its thread runs down to you on the rooftop and threads
from all other slices reach the windows of the city. The ring keeps turning, calm, through subscribe 2 and the end screen.

Second carrier: the ring of shares itself. It is seeded early (H.22 A SHARE FOR EVERYONE, H.24 one slice lights) and grows through the
argument (5.19 THE PLAN, 6.07 ANTHROPIC 5 %, 6.13 LEFT/RIGHT, 6.15 half a ring for SANDERS, 7.06 THE SAME SHARE), so that in the wow the
viewer recognises it coming out of the globe. Frame: you in the yellow coat on a rooftop, the night city, the machine at the right edge.

## Motion DNA

Calm × soft (editorial). Long sine/quart in-out moves, a camera float over everything (`cameraFloat`) plus a slow push per shot (2–6 %), one
or two moving elements at a time, words rise from a baseline on their spoken word (±0.1 s). Accents are stamps, a check folding, a bar that
drops. The only large scale move is the wow. Nothing stands still: tiles shimmer, the ring turns, threads breathe, the crumb stream runs.

Carrier speed (film.mjs `soft()`): every portal / pull / iris / fn carrier runs at least 1.8 s with sineIO (`CAM_MIN`); a shorter `dur`
in a scene is widened symmetrically, so the middle of the move stays where it was timed to the voice. The pans (`panFn`), reveals and
clip openings ease with sineIO too, the deepest push (7.12 → 7.17, 18x into the port) takes 2.4 s, and the camera moves inside shots
(H.06 pull-back, the truck along the strip of deals in 2.01) are sineIO. smooth.py still flags the middle of the deep pushes (a 10–18x
fly-through cannot stay under 12 per frame); those are the designed carriers, nothing else may lurch or pop.

Camera float and the motion measure: with the float of #95 / #103 the first master read calm.py mafd median 0.61 (720p, --sub 170;
target <= 0.43); the grain refresh on threes alone lifts a third of all frames above 0.43, so the rest of the frames must stay quiet. So the float now runs per shot
(`data/float82.json`, measured on the full picture): busy shots (globe, city, crowds) drift at half speed, sparse ones (quote cards, a
single tile, a phone on dark ground) keep the full speed, because at half speed they read as frozen (seam.mjs). The speed is blended over
±0.75 s and integrated, so the drift never jumps. The flows were calmed too: the tunnel inside the port (1.01), the money drops on the strip
(2.01) and the loop of 4.08 turn at about half their first speed.

## Colour code

| meaning | colour |
|---|---|
| human work: the globe, the tiles, the ring of shares, the dividend, money that reaches people | GOLD |
| the machine | dark hull, CYAN rim on the round port only; machine-made content (A.I. answers, generated articles) cyan |
| institutions, statistics, companies' instruments (bars, gates, settlements, courts) | STEEL |
| warnings, the catch, the hook, "only a few" | AMBER (no red) |
| evidence: memos, statements, quote cards | cream paper, ink serif |
| you | the yellow coat only |
| the scenario (section 9) | the night warms to dawn: violet sky, amber horizon |

Companies appear only as neutral name plates (no logos). Text in the picture: short UPPERCASE words; quote cards carry the exact wording.

## Chapters and carriers

Every boundary has a carrier (portal / pull / iris / slide / fn, or the same stage across a shot border = an invisible cut). Hard cuts only
at the three mid-rolls (202.19 · 320.65 · 479.96 s).

| chunk | rows | shots → carrier |
|---|---|---|
| c01 | H.01–H.10 | leitbild → PORTAL into your tile → desk at night → PORTAL into the screen → the cards → PULL into the globe → world: NOBODY ASKED · $0 · WHAT ARE YOU OWED? |
| c02 | H.11–H.26 | the paid few (same world, invisible cut) → IRIS out of your head → the empty check → REVEAL → BILLIONS, the check searches, folds into a slice, the ring → IRIS → the core (preview of the wow) → PAN → the machine's lit office → PORTAL into the port |
| c03 | 1.01–1.15 + K2 | inside the port (META, LINKEDIN) → PULL → one lit office, INTERNAL PAPER → memo quote (exact) → ONE EMPLOYEE → statement (exact) → PULL → THEFT? LEARNING? → Altman name card → K2 clip or FAIR USE (K2e) → reading → PULL → NO RULING YET → PAN |
| c04 | 2.01–2.17 + K1 | strip of deals (truck right) → PULL → who gets paid: PROOF / NO → IRIS → Prince name card → K1 clip or quote card K1e (exact) → PULL → the square: ONE COMPANY, the line stops short of you · **CUT MR1** |
| c05 | 3.01–3.11 | REDDIT's idea → PULL → the few / the millions → IRIS → the check you can't write → PULL into the 2 → A SECOND PROBLEM → PORTAL |
| c06 | 4.01–4.21 + K3 | DOOM LOOP → PULL → STACK OVERFLOW 200,000 → 3,862 → PORTAL → the reading hall (WIKIPEDIA) → Miller name card → K3 clip or quote card K3e (exact) → IRIS → the loop, GEN 5, ONE tile, 1 → IRIS → the lesson → PAN → the expert, MERCOR → PULL → ONCE vs FOREVER → PULL → EVERYONE FOREVER? · **CUT MR2** |
| c07 | 5.01–5.12 | ALASKA at dusk, the oil → PULL into the fund → equal drops, $1,200 → IRIS out of the house a drop lands at → the resident: CHARITY struck, OWNERS |
| c08 | 5.13–5.25 | split Alaska / A.I. → PORTAL → WE MADE IT (you set a tile) → IRIS → THE PLAN, PUBLIC SHARE → PULL → the square, the glass fund, SAME DIVIDEND → PULL → subscribe 1 on the rooftop → IRIS |
| c09 | 6.01–6.22 | the ring as a dream in the clouds → PULL → plans on the table → PORTAL → OPENAI fund, HOW? WHO? → IRIS → ANTHROPIC 5 %, PENDING → PULL onto the promise card → WHY NOW?, the card rides the stock line to the gate, shines → IRIS → LEFT/RIGHT, houses (TRUMP) → PAN → SANDERS, SOUTH KOREA, four arrows → PULL → PROMISE vs CONTRACT, A CATCH → PORTAL → A CENT? · **CUT MR3** |
| c10 | 7.01–7.18 | THE GAP (fund owned by the company) → PULL → ONE COUNTRY / EVERYWHERE → IRIS out of the patch → ONE gold tile grows and shows a 1 → IRIS → THE SAME SHARE (lawyers, platforms, Alaska, paid out, in the open) → PULL → OBJECTION, toll bar, SHARE ≠ PRICE → PORTAL → growth cut into slices: WHO OWNS A PIECE? → PULL |
| c11 | 8.01–END | WHAT CAN YOU DO? → PORTAL into the phone → SWITCH IT OFF, FROM NOW ON → PULL → UNDER YOUR OWN NAME, ~50 % / 86 % → IRIS → THE HUMAN SIGNAL → PULL → SAME SHARE FOR EVERY PERSON?, GENEROUS? ONLY A FEW → PAN → ASK THEM → IRIS → dawn (same stage to the end): A SMALL PAYMENT · NOT CHARITY · YOUR DIVIDEND → THE WOW → subscribe 2, PINNED COMMENT → END 15 s (the ring drifts to the left third, the right two thirds stay free for the end cards) |

## Quotes and clips

* Quote cards, exact wording: Microsoft internal paper (1.06) "the largest theft of labor in human history" · Microsoft statement (1.08)
  "one employee's individual perspective, are not a legal analysis, and do not represent the company's views." · Matthew Prince (K1e)
  "The web has never been free. Someone has always paid for it." · Wikimedia Foundation / Marshall Miller (K3e) "these declines reflect the
  impact of generative AI and social media".
* K2e (Altman, fair use) is a narrator paraphrase in vo-v4, so it is a picture (FAIR USE: an original page and a transformed one), not a
  quote card. The OpenAI engineer quote of the brief is not in vo-v4: no card.
* Clip variants: the audio agent keeps one variant per clip. Today all three are ERSATZ (rows K1e / K2e / K3e). When the timing file carries
  slots with `kind: "clip"`, the name card opens into a full-frame clip shot (`scenes/clips82.mjs`, `openFn`) without a code change; frames
  from `$F82CLIPS/<id>/f00001.jpg …` (default `/tmp/claude-0/f82/clipframes/`), a quote-card plate while they are missing.

## Timing

All anchors are row ids and phrases (`s.r`, `s.w`, `s.we`), never seconds. A phrase the VO spells differently falls back inside its shot
with one warning (`[film] phrase not found`). Mid-roll shots start on `T.MR(i)` (1-based).

## Not repeated (REGELN §9.4)

No padlocks (#88), no earth at night with a hatch (#72), no flag globe or kitchen table (#95), no section-cut street, cylinder, alarm clock
or tower (#79, #74), no glass doors or ladder (#81), no pay stubs, coin piles, price tags or receipts (#87), no scale (#63, #103), no polling
booth, ballot, levers or lanes (#90), no guilloche certificate, seal, seeds or long table (#2), no race map or podium
(#68), no skyline with a giant machine (#25, #41, #49). The channel bans robots, brains, matrix code, circuit boards, faces on machines and
logos. The website in 2.10 is a door with a sliding bolt, not a padlock; the machine is a hull with a round port, not a monolith.

## Gates used

Contact sheets of every chunk and of the whole film (`render.mjs --snap` + `tools/sheet.py`), `tools/balance_check.mjs` (all shots
balanced), `tools/calm.py`, `tools/smooth.py`, `tools/seam.mjs` on the full picture (numbers in the hand-over report).
