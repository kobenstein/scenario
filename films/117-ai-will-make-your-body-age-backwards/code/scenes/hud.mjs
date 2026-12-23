// Film 117 · the persistent layer over all shots: the SOURCE TAG top left (whose study, when; from skript/faktencheck.md). Taken over from
// film 105's hud.
//   TAGS: [row id where the tag changes, text, colour key]; '' = no tag from that row on. Long tags shrink to fit 1060 px (never below 15 px).
//   Colour keys: gold (a person / a quote) · steel (a study, an institution). The tag hides while clip footage owns the frame.
//   Builders: correct the row of a tag when your shot needs the top-left corner free (move it one row) – but every number on screen keeps
//   its source on screen while it stands.
import * as K from '../lib/f117_kit.mjs';
import { P, rgba, span, rise, T, STEEL, capsW } from '../lib/f117_kit.mjs';
import { clipCover } from './clips117.mjs';
export const TAGS = [
  ['H.13', 'GILL ET AL. · ELIFE 2022 · SKIN CELLS, 13 DAYS OF PARTIAL REPROGRAMMING · IN A DISH', 'steel'],
  ['H.17', '', ''],
  ['1.06', 'BELSKY ET AL. · PNAS 2015 · DUNEDIN STUDY · 1,037 PEOPLE BORN 1972/73', 'steel'],
  ['1.14', '', ''],
  ['2.04', 'OH ET AL. · NATURE 2023 · ORGAN AGES FROM BLOOD PROTEINS', 'steel'],
  ['2.12', '', ''],
  ['2.15', 'OH ET AL. · NATURE 2023 · ABOUT 1 IN 5 HAS ONE STRONGLY AGED ORGAN', 'steel'],
  ['2.17', '', ''],
  ['2.22', 'OH ET AL. · NATURE MEDICINE 2025 · YOUNG BRAIN + IMMUNE SYSTEM: RISK OF DEATH LESS THAN HALF', 'steel'],
  ['2.25', '', ''],
  ['2.30', 'ZHU ET AL. · BRITISH JOURNAL OF OPHTHALMOLOGY 2022 · RETINAL AGE GAP', 'steel'],
  ['2.32', '', ''],
  ['3.17', 'YANG ET AL. · CELL 2023 · HARVARD MEDICAL SCHOOL · MICE', 'steel'],
  ['3.25', '', ''],
  ['3.35', 'TAKAHASHI & YAMANAKA · CELL 2006 · FOUR FACTORS', 'steel'],
  ['3.37', '', ''],
  ['3.46', 'OPENAI & RETRO BIOSCIENCES · 22 AUG 2025 · IN CELLS IN THE LAB', 'steel'],
  ['3.49', '', ''],
  ['4.04', 'REN ET AL. · NATURE BIOTECHNOLOGY 2024 · TNIK TARGET, ~18 MONTHS TO CANDIDATE', 'steel'],
  ['4.08', 'NATURE MEDICINE 2025 · RENTOSERTIB · PHASE 2A, LUNG FIBROSIS (IPF)', 'steel'],
  ['4.11', 'ZHAVORONKOV ET AL. · NATURE BIOTECHNOLOGY · 7 SEPT 2026 · 4 AGING CLOCKS · ~10 PEOPLE PER ARM', 'steel'],
  ['4.14', '', ''],
  ['5.05', 'LIFE BIOSCIENCES · ER-100 · FIRST PATIENTS DOSED · 8 OCT 2026', 'steel'],
  ['5.06', '', ''],
  ['5.15', 'FAHY ET AL. · AGING CELL 2019 · TRIIM · 9 MEN, 51–65', 'steel'],
  ['5.19', '', ''],
  ['6.06', 'MATT KAEBERLEIN · OPTISPAN PODCAST · 11 MARCH 2025', 'gold'],
  ['6.17', '', ''],
];
const COL = { gold: P.halo0, cream: P.cream, steel: STEEL.lit };
const sorted = (list, R) => list.filter(([id]) => R[id] != null).map((r) => [R[r[0]], ...r.slice(1)]).sort((a, b) => a[0] - b[0]);
export function drawHud(ctx, t, Tm, R) {
  const hide = clipCover(t, Tm); if (hide >= 1) return;
  ctx.save(); ctx.globalAlpha *= 1 - hide;
  const list = sorted(TAGS, R);
  let i = -1; for (let k = 0; k < list.length; k++) if (t >= list[k][0] - .12) i = k;
  if (i >= 0) {
    const [t0, s, c] = list[i], u = span(t, t0 - .12, t0 + .33), prev = i > 0 ? list[i - 1] : null;
    ctx.save(); ctx.beginPath(); ctx.rect(60, 44, 1240, 46); ctx.clip();
    const one = (txt, col, k, dy) => { if (!txt || k <= 0) return; const size = Math.max(15, Math.min(19, 19 * 1060 / capsW(txt, 19, .16))), bw = Math.min(1240, capsW(txt, size, .16) + 110); ctx.save(); ctx.globalAlpha *= k * .92;
      ctx.fillStyle = K.lin(ctx, 60, 0, 60 + bw, 0, [[0, rgba('#050820', .6)], [.8, rgba('#050820', .45)], [1, rgba('#050820', 0)]]); ctx.fillRect(60, 50 + dy, bw, 34); ctx.fillStyle = COL[col] || P.cream; ctx.fillRect(84, 58 + dy, 5, 18); T(ctx, txt, 102, 74 + dy, { size, weight: 600, col: COL[col] || P.cream, spacing: .16 }); ctx.restore(); };
    if (prev && u < 1 && prev[1] !== s) one(prev[1], prev[2], 1 - u, -44 * rise(u));
    one(s, c, prev && prev[1] === s ? 1 : u, prev && prev[1] === s ? 0 : 44 * (1 - rise(u)));
    ctx.restore();
  }
  ctx.restore();
}
