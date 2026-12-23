// Film 113 · the persistent layer over all shots: the SOURCE TAG top left (whose source, when; from the [ON SCREEN] notes of skript-v3.md).
//   TAGS: [row id where the tag changes, text, colour key]; '' = no tag from that row on. Long tags shrink to fit 1060 px (never below 15 px).
//   Colour keys: gold (a person / a quote) · steel (an institution, a report, statistics). The tag hides while clip footage owns the frame.
import * as K from '../lib/f113_kit.mjs';
import { P, rgba, span, rise, T, STEEL, capsW } from '../lib/f113_kit.mjs';
import { clipCover } from './clips113.mjs';
export const TAGS = [   // seeded from skript/faktenzettel.md + v3/staunen-faktenzettel.md; each package keeps its own rows current
  ['H.06', 'MICROSOFT · GLOBAL A.I. DIFFUSION · SEPT 2026', 'steel'], ['H.08', '', ''],
  ['H.15', 'TECHCRUNCH · 22 MAY 2026', 'steel'], ['H.19', '', ''],
  ['H.23', 'AZOULAY ET AL. · AGE AND HIGH-GROWTH ENTREPRENEURSHIP · 2020', 'steel'], ['H.24', '', ''],
  ['1.04', 'MICROSOFT · GLOBAL A.I. DIFFUSION · SEPT 2026 · GLOBAL NORTH', 'steel'], ['1.05', '', ''],
  ['1.10', 'U.S. CENSUS BUREAU · BUSINESS TRENDS AND OUTLOOK SURVEY · OCT 2026', 'steel'], ['1.11', '', ''],
  ['1.32', 'FORTUNE · 17 JUNE 2026 · TORSTEN SLOK, APOLLO', 'steel'], ['1.36', '', ''],
  ['2.25', 'METR · CAPABILITY UPDATE · 20 NOV 2026', 'steel'], ['2.28', '', ''],
  ['2.33', 'SCENARIO · A MORNING THAT HASN\'T HAPPENED YET', 'gold'], ['2.43', '', ''],
  ['2.53', 'ITPRO · 5 FEB 2026', 'steel'], ['2.58', '', ''],
  ['2.59', 'ARK INVEST VIA OFFICECHAI · 29 APRIL 2026', 'steel'], ['2.61', '', ''],
  ['2.63', 'METR · CAPABILITY UPDATE · 20 NOV 2026', 'steel'], ['2.64', '', ''],
  ['2.90', 'TECHCRUNCH · 18 OCT 2022 · MAGINATIVE · 29 SEPT 2023', 'steel'], ['2.94', '', ''],
  ['2.101', 'SIMON WILLISON · 15 FEB 2026', 'steel'], ['2.105', '', ''],
  ['3.10', 'ITPRO · 5 FEB 2026', 'steel'], ['3.15', '', ''],
  ['3.12', 'BESSEMER VENTURE PARTNERS · 1 APRIL 2026', 'steel'],
  ['3.32', 'SEQUOIA VIA FORTUNE · 21 APRIL 2026', 'steel'], ['3.34', '', ''],
  ['3.48', 'METR · CAPABILITY UPDATE · 20 NOV 2026', 'steel'], ['3.49', '', ''],
  ['3.54', 'AZOULAY ET AL. · 2020', 'steel'], ['3.59', '', ''],
  ['3.71', 'SAM ALTMAN · 20VC PODCAST · APRIL 2024', 'gold'], ['3.73', '', ''],
  ['3.74', 'TECHCRUNCH · 29 SEPT 2025 · FORTUNE · 12 DEC 2026', 'steel'], ['3.78', '', ''],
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
