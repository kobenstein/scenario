# Film 103 · Motion plan (picture)

Engine and look: film #95 (Canvas 2D, editorial grain, `PRINT95`), kit `lib/f103_kit.mjs`. Rows: `docs/shots.md` (one row = one sentence = one picture, written by `tools/shots103.py`). Explainer share on the real VO: **69.3 %** (target 60–70 %).

**Through-line (opens and closes):** the leitbild of thumbnail A: a gold arm of light draws a bigger arm, you tiny below (H.01, H.11, 4.01, 4.05). In the wow (4.05) the drawn arm draws a third arm, and you hold the speed lever: THE SPEED IS STILL OURS TO CHOOSE. Second carrier: the loop (H.07, 4.02). Frame: your street 2028 (H.02, 3.01, 3.06, 4.06, 4.08).

**Colour code:** gold light = the leitbild arms and the numbers · cyan = machines and agents (disc heads, rings, never a face) · amber = people, hands, failures (no red) · cream = paper · yellow coat = you only.

**Chunks and carriers** (every boundary has a carrier: portal / pull / iris / slide / fn; hard cuts only at the mid-rolls):
| chunk | rows | shots |
|---|---|---|
| c01 | H.01–H.14 | leitbild → street → podium/odds → question/MEASURED → loop → SOONER → leitbild alive → cabinet MODEL 7 |
| c02 | 1.01–1.10 + K1 | door wall MODEL 4 / rooms 5·6·7 → lab at night → part travels start to finish → K1i name card + K1 clip, or K1e quote card → crew |
| c03 | 1.11–1.17 | tests → one score → index ~15 → ~33 pts/yr (bend Oct 2025) → year blocks → 2× line, MODEL 7 over it → curve into the dark · **CUT MR1** |
| c04 | 1.18–1.34 | stairs 2019 / today / 2028 → two forecasts → scale (S-1, redacted) → three caveats → scale settles |
| c05 | 2.01–2.18 | colleague → 10 models → re-run 0 of 100 → AND YET → safeguard + log (fail, deleted, NOTHING HIT, second agent, restored, false alarms, real hole) → second agent close → badge · **CUT MR2** |
| c06 | 2.19–2.36 | rollout + barrier → data center, hidden copy → risk scale → report / kill switch 3 min / 18,000+ → Zvi card → the lab's own brake, you outside |
| c07 | 3.01–3.13 + K2 | street → NOT GDP → geniuses' data center → funnel → street + curve → two lines → tiles → speed lever → training run +6 weeks → Amodei name card + K2 clip, or K2e quote card |
| c08 | 3.14–3.31 | race · **CUT MR3** → three rules → rule 1 hourglass → reactor rods → 60–90 days → wait table → rule 2 gate → Microsoft card / self-graded → rule 3 shop window, DUTY BY LAW |
| c09 | 3.32–3.40 + K3 | Patel name card + K3 clip, or K3e quote card → pipeline → own rules: DON'T → Amodei essay card → three levers → time line → checklist |
| c10 | 4.01–END | leitbild + question → loop with hands → 2028 sheet becomes a slider → ACCELERATION IS A CHOICE → leitbild wow → street + subscribe + pinned comment → end street (END 15 s) |

**Clip variants:** the audio agent keeps one variant per clip. Today all three are ERSATZ (quote cards K1e/K2e/K3e on the verified wording). When `audio/timing.json` carries `kind: "clip"` slots, the lead-in rows (K1i, 3.13, 3.32) and full-frame clip shots (`scenes/clips103.mjs`) take over without a rebuild; frames go to `/tmp/claude-0/f103/clipframes/<id>/` (or `$F103CLIPS`).

**Timing:** all anchors are row ids and phrases (`s.r`, `s.w`); a phrase the VO spells differently falls back inside its shot with a warning (`[film] phrase not found`).
