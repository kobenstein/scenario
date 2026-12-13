# Film 96 · "Your Money in 2050 If We Get AI Right" · MOTION (concept, DNA, grammar, gates)

Binding for LEAD and builders. Skills: `scenario-motion` (wins conflicts) · `world-class-motion-design` · `fluid-motion-design` ·
`motion-director-gates` · `dataviz`. Rules: REGELN §13 + §14. Leitbild: thumbnail A
`/mnt/project-files/scenario/thumbnails/film-96/f96-a-payday-1280.jpg` (2050 PAYDAY: a giant glowing pay slip like a moon over a night
plain, a tiny you in a yellow raincoat).

## 1 · Concept (one line)
The film IS one monthly statement, **PAYDAY · MARCH 2050**. Its five lines write themselves one by one as the script reaches them
(WAGE → YOUR ACCOUNT → YOUR SHARE → − RENT → TOTAL) and the total reaches toward a gold vertical **ENOUGH TO LIVE WELL**. Last line of
the film: "A.I. can fill in the numbers. But we have to write the lines." Through-line = the statement: it opens (rises like a moon,
H.01) and closes (END) the film, and every chapter returns to it.

## 2 · Motion DNA
| | |
|---|---|
| Energy | calm-sharp (premium fintech cell): long gliding pushes (2-4 s), few hard accents (≤ 2 per 30 s), one wow per scene |
| Easing | entrances `rise` / `expoOut`, moves `quartIO`, exits `expoIn`; overshoot ≈ 0 (money content: no toy bounce) |
| Physics | paper is light (lifts, curls, flips on a sine), light is heavy and slow (halos breathe, bars fill with a long tail) |
| Shape | flat editorial grain: cream paper, ink bars, flat silhouettes, discs; no outlines, no glossy 3D |
| Camera | locked 2D stage that drifts; depth via layered plain (sky, slip, ridges, town, river, near hill) and halos |
| Transitions | carriers from the old picture (§13.5a): portal (into a row / window), pull (object becomes a statement row), iris, slide, match cut; hard cuts only at the 3 mid-roll points |
| Type | Instrument Serif (`K.big`: 2050, the one key word), Inter caps (labels); text only for numbers, names, labels, sources |
| Texture | grain ≤ the kit default; never over type or the figure |
| Signature | a statement line writes itself (label clip-reveals left→right with a gold pen halo, then its bar grows from the left) |

## 3 · Colour code (never break)
| meaning | colour | kit |
|---|---|---|
| wage | blue, warming to gold when it is the good version | `LINECOL.wage`, `linesAt(..,{warm})`, `armCol(warm)` |
| your account / your share | gold | `LINECOL.account`, `LINECOL.share`, `GOLD` |
| machine / A.I. | cyan disc (never a robot, brain, face) | `K.machine(ctx,x,y,r,t)` |
| minus / loss | ONE rose accent (the − RENT line, a crack) | `LOSS`, `LINECOL.rent` |
| paper | cream | `paper()`, `statement()` |
| total | gold bar, gold vertical ENOUGH TO LIVE WELL | `LINECOL.total`, `ENOUGH_AT` |
| you | yellow raincoat silhouette | `K.du()` |
Night indigo plain everywhere; the solution part (from F.09, strongest at T.19-END) may warm toward dawn. #87's K of light is NOT used.

## 4 · Statement grammar (`lib/f96_kit.mjs`)
- `statement()` draws the paper: head band PAYDAY · MARCH 2050, sub YOUR MONTHLY STATEMENT, 5 rows (label + bar track), the gold
  ENOUGH line at `ENOUGH_AT` (.84) of the track. **Bars only, no amounts** on the statement (amounts are scenario, not facts). Real
  numbers live in the explainer graphics next to it, each with source + date.
- Row state per line: `show` (slot visible) · `lab` (label written 0..1) · `bar` (0..1 of the track) · `warm` (wage) · `hi` (gold
  highlight) · `ghost`/`ghostLab` (dashed comparison bar, e.g. TODAY) · `blank` (dashed empty slot pulse) · `edge` · `a`.
- `linesAt(stage, {warm, bar})` gives the canonical state after a chapter (`'wage' | 'account' | 'share' | 'rent' | 'total'`); total
  = wage + account + share − rent, computed only at stage `total`. Start every chapter from `linesAt` and animate only the line of
  the sentence.
- Home position `STMT` {x 1180, y 460, w 760} (right half). Explainer graphics + type live LEFT of it (x 110-760). `stmtGeom(STMT).rows.X`
  gives a row rect: use it as `win` for portal/pull carriers in and out of the statement.
- `payPlain()` = the leitbild (sky, glowing slip at `SLIP`, ridges, cyan machine discs, town, river, you). `stmtBack()` = the plain with
  the slip lifted off (sink `SINK`) as the backdrop of the frontal statement; `stmtHome()` = halo + statement at STMT.

## 5 · Anchors (leitbild, REGELN §13.4) and wow moments
Anchors (statement over the night plain + you): H.01 (c01) · C.07 (c04) · F.01 (c07) · F.16 (c08) · G.04 (c09) · T.19 + END (c10); plus the
subscribe marks S.01 / T.13 on the same picture. Use `payPlain(ctx,t,{slip/stmt …})`, never a new landscape.
Wow (*), one per scene: H.09 (c01 bigger total) · A.04 · B.06 · B.13 · C.13 · C.17 · D.11 · E.07 · E.14 · F.16 · G.05 · T.03 · T.20
(film peak: the total clears ENOUGH TO LIVE WELL). Exaggeration only there.

## 6 · Hard cuts (mid-roll; audio has ~1.8 s silence after the question)
After B.14 (? → oil-platform light at Maricá, C.01) · after D.14 (? → the minus sign of − RENT, E.01) · after F.17 (? → the blank dashed
share line, G.01). The new picture's first shape sits where the ? was, same size. Everywhere else: a carrier, no crossfades.

## 7 · Clips
C4b Cowen (139.24-153.24) · C4a Sacks (278.84-289.84) · C2b Stoltenberg (441.35-454.35) · C2c Stoltenberg (552.26-557.76). Plate opens out
of an object (name card, growth line, fund disc), lower third automatic from `data/clips.json`, plate folds back after. Nothing else moves.

## 8 · Layout
1920×1080, 30 fps. HUD tag top left (`scenes/hud.mjs`), keep x < 960, y < 100 free. Subtitle band y > 860: nothing important. Sources
with `K.source()` at y 838. Never more than 3 focal points; one onset at a time.

## 9 · Gates (per chunk, before report)
1. Contact sheet of every row (snap ≥ 1 per row + every boundary) and LOOK: every frame a poster, no slide, no empty frame.
2. `tools/seam.mjs` at every shot boundary: no flags (no dark dip, no jump); seams to other chunks pixel-equal.
3. `calm.py` (no jitter under subtitles), `smooth.py` (no stutter), freezedetect: no freeze ≥ .3 s (nothing ever stands still).
4. Every accent on its word (±2 frames), text legible ≥ 1 s at ≤ 15 chars/s.
5. Every number: source + date on screen, wording as `faktencheck.md` §1 / shots.md. Invent nothing.
6. Honest self-check vs thumbnail A and c01: name the biggest gap in the report.
