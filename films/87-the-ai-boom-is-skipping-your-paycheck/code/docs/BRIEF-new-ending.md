# Film 87 · BRIEF for the NEW ENDING (9.12.2026): three builders N1 · N2 · N3

The film got a new, honest solution part (script `../skript/vo-v6.txt`, from line "A contract. A first job. An insurance policy. All three pay
only if you have a job."). Voice, timing, music and subtitles are DONE (`audio/timing.json`, 807.4 s). Everything before E.20 stays untouched.
E.20-E.25 (c08 S5) is done by the lead. You build the rest. **Release Do 10.12.2026 17:00 Wien; the master must render tonight.** A clean,
clear, calm, well-paced chunk beats an ambitious unfinished one. Hard time box: report back within ~2.5 hours, even if some shots are simpler.

**Read first (binding):** `docs/BRIEF-builders.md` (code pattern §2, kit API §3, seam rules §4, checks §5: it was written for the old
B1-B3, the rules all still apply) · `docs/MOTION.md` · your rows in `docs/shots.md` / `tools/shots87.py` (one row = one sentence = one
picture; "shows literally") · `scenes/c01.mjs` (quality bar) and the old `/tmp/claude-0/f87/old-scenes/c10.mjs` (how the old ending drew the
anchor K, the stub lift, subscribe, END) · `lib/f87_kit.mjs` · `lib/f87_b3.mjs` (helpers you may import: glowLine, curve, cam, camRect, miniStub,
card, hand, monthCells, board, dawn) · the facts: `/mnt/project-files/scenario/film-87-k-shaped/loesung/recherche-loesung-2026-12-09.md`
(every number, date and source on screen comes from there: **invent nothing**; when unsure, show less). Skills: `anthropic-skills:scenario-motion`
(wins on conflicts), `anthropic-skills:motion-director-gates`. Use the Skill tool to load them.

## Split (rows → chunk files; you own ONLY your chunk file + your own `lib/f87_nN.mjs` + appending your tags to `scenes/hud.mjs` TAGS under your comment)
| builder | file | rows | film time |
|---|---|---|---|
| N1 | `scenes/c09.mjs` (+ `lib/f87_n1.mjs`) | F.01-F.14 | 545.9-601.0 (MR3 hard cut at its start) |
| N2 | `scenes/c10.mjs` (+ `lib/f87_n2.mjs`) | F.15-F.33 | 601.0-686.7 |
| N3 | `scenes/c11.mjs` (+ `lib/f87_n3.mjs`) | G.01-G.19, T.01-T.09, END | 686.7-807.4 (end screen from 792.4) |
The current c09/c10/c11 are stubs (`lib/f87_stub.mjs`); replace your file completely. Never edit film.mjs, engine, render, kit, base, seams,
c01-c08, clips, data/, audio/, tools/.

## Seams (identical frame on both sides → invisible cut)
- **MR3 c08 → c09 (F.01):** HARD CUT after the gold "?" of E.25 at `QMARK = { x: 1440, y: 600, size: 230 }` (export of c08). c09 S1 `id: 'F.01'`
  (no pre) opens on the CYAN MACHINE DISC (`K.machine`) at exactly that place and size, then the picture develops (F.01-F.03: growth that
  needs no extra hours; the gold stream skips your pay stub; it climbs to the owners on the upper arm).
- **c09 → c10 (F.15 − .3 s):** `seamFund(ctx, t)` from `lib/f87_seams.mjs` (the night ground + one gold FUND coin at 960,470 r 92). c09's
  last shot (F.14, the Alaska vault locks in 1976 "for good") shrinks the vault into that coin and ENDS on exactly `seamFund` with
  `out: { k: 'cut' }`; c10's first shot is `{ id: 'F.15', pre: .3 }` and STARTS on exactly `seamFund`, then the coin becomes Norway's globe of dots.
- **c10 → c11 (G.01 − .35 s):** `seamG01(ctx, t)` (the anchor: the K of light lying on the night plain, `KV.ground`, you at the knick). c10's last
  shot (F.33 "They disagree on how. Talk is not a decision.") ENDS on exactly `seamG01` (`out: cut`); c11 `{ id: 'G.01', pre: .35 }` STARTS on it.
Inside your chunk: every shot boundary gets a carrier (portal | pull | iris | slide | fn), see BRIEF-builders §4 / c01.

## Content notes (numbers exactly like this; source + date small with `K.source` / the HUD tag)
- **N1:** F.04 TOP 10 %: ≈ 88 % · BOTTOM 50 %: 0.6 % of stocks & funds outside retirement accounts (Fed Distributional Financial Accounts, Q2 2026) — counters, the 0.6 % a hairline (wow).
  F.07 everyone an owner: tiny figures on BOTH arms get a gold share token. F.09-F.12 Alaska: map outline (draw a simple recognisable Alaska
  silhouette in your lib; label ALASKA), a snowy street at dusk, OCTOBER, your mailbox, $1,200 (= $1,000 dividend + $200 energy relief), 45TH YEAR
  IN A ROW, every neighbour the same envelope (Alaska Dept. of Revenue, Sep 2026). F.13 dividend diagram (oil money → fund → dividend → equal dots).
  F.14 1976 vote 75,588 YES vs 38,518 NO (≈ 2:1), at least 25 % of oil royalties locked into the Permanent Fund, the vault locks. No word "socialism", no villains.
- **N2:** F.15/F.16 Norway: ≈ 7,100 companies, ≈ 1.5 % each, ≈ $406,000 per Norwegian (NBIM Q3 2026, SSB). F.17 no checks; ≈ a quarter of the
  national budget (a circle, one quarter gold). F.18/F.19 oil derrick → machine disc: IT CAN. F.20-F.26 the THREE STEPS as three cards that
  stay on screen and fill: 1 PUBLIC MONEY IN → SHARES BACK (Intel: $8.9 BN chip grants → ≈ 10 % stake, Aug 2025; counter → ≈ $36 BN, Bloomberg
  Apr 2026, wow) · 2 ONE FUND, EVERY CITIZEN THE SAME SHARE · 3 THE PAYOUT LOCKED IN (Alaska 2016: one veto cut the dividend about in half,
  ≈ $2,000 → ≈ $1,000) · F.26 steps 2 + 3 dashed: STILL MISSING. F.27-F.30 who pays: the companies, in shares; the public already pays (your
  power bill + tax breaks for data centers in about three dozen states, Good Jobs First); F.30 the wow split: investor puts in → SHARE, public
  puts in → BILL. F.32 June 2026: three NAME-LESS cards THE PRESIDENT · A SENATOR · THE HEAD OF OPENAI (no faces, no names, no party colours),
  AP 6 Jun 2026; F.33 they tilt apart: TALK IS NOT A DECISION → end on seamG01.
- **N3:** G.01 anchor: THE CATCH? · G.02 Alaska: employment did not fall (Jones & Marinescu 2022) · G.03 OpenResearch trial: $1,000/month for 3
  years → about 1-2 hours less work per week (NBER w32719; a small honest step) · G.04 Intel: NO BOARD SEAT; Norway: MAX 10 % OF VOTES ·
  G.05 STAKES CAN FALL (a line dips) · G.06 NOT ENOUGH TO LIVE ON: A FLOOR, NOT A WAGE · G.07 the floor rises as A.I. grows · G.08 the three
  cards (CONTRACT · FIRST JOB · INSURANCE) STILL NEEDED · G.09 THE DECISION IS MISSING · G.10 no new technology; LAWMAKERS + VOTERS ·
  G.11 timeline ALASKA 1976 (early) vs SOCIAL SECURITY 1935 (Great Depression) · G.12 EARLY IS NOW · G.13-G.15 ask your lawmakers ONE QUESTION:
  WHEN THE PUBLIC PAYS IN, WHAT DOES IT GET BACK? A BILL · A SHARE (keep the question card readable ≥ 3 s) · G.16 anchor: YES · G.17-G.19 (the
  payoff, wow) the stub lifts the lower arm only a little; then a share token from the machine lands on the lower arm, it lifts and warms to gold:
  IT FOLLOWS WHAT YOU OWN · T.01-T.06 subscribe 2 + course exactly like the old c10 (quiet mark THE GOOD TAKEOFF; SUBSCRIBE; LEARN HOW THESE
  FILMS ARE MADE · SOON; WAITLIST · PINNED COMMENT) · T.07-T.09 the upright K, a share token goes to the lower arm, the K lies down, both arms
  gold, you at the knick: YOU WIN TOO · END (792.4 → 807.4): ONE calm picture, the K at dawn on the LEFT, right half free for end cards, nothing new.
Colour code: owners/shares/fund = GOLD, paychecks/lower arm = BLUE, machine = CYAN, paper = cream, ONE rose accent (the 0.6 %, the veto, the bill).
Calm: nothing important below y 860 (subtitles), HUD tag area top-left (x < 960, y < 100) free. No text walls: ≤ ~7 words per type line.

## Checks before you report (BRIEF-builders §5): stills contact sheet (LOOK at it), shards render of your range with JOBS=1 (3 builders share
4 cores), `tools/calm.py`, `tools/smooth.py`, freezedetect, `tools/seam.mjs` at your boundaries. Renders only under `/tmp/claude-0/f87/nN/`.
Do NOT commit or push; the lead commits. Report: what you built, sheet path, calm/smooth/freeze numbers, deviations from rows.
