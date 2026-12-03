// Film 88 · the TAG top left (persistent layer over all shots): what kind of picture this is. SCENARIO (the hook's "that day" is not real),
// LAST WEEKEND · 29 NOV 2026, OFFICIAL · 2 DEC 2026 … Builders ADD lines for their rows here (id of the row where the tag changes, text,
// colour key); '' = no tag from that row on. Keep it short: date or kind of source, never a sentence.
import { W, H, P, rgba, span, rise, T, CRIM, INK, capsW } from '../lib/f88_kit.mjs';
export const TAGS = [
  ['H.01', 'SCENARIO · IF THE LOCK BREAKS', 'crim'],
  ['H.10', 'LAST WEEKEND · 29 NOV 2026', 'cream'],
  ['H.11', 'OFFICIAL · 2 DEC 2026', 'gold'],
  ['H.13', 'TODAY · AS OF 4 DEC 2026', 'gold'],
  ['H.16', 'JOINT STATEMENT · 2 DEC 2026', 'gold'],
  ['H.18', '', ''],
  // B1 (c02-c04), B2 (c05-c07), B3 (c08-c10): add your tags below, in film order
  // B1 (c02-c04)
  ['1.04', 'SCENARIO · IF THE LOCK BREAKS', 'crim'],
  ['1.07', '', ''],
  ['2.01', 'THE PUBLIC RECORD · FEB 2020', 'gold'],
  ['2.02', 'THE PUBLIC RECORD · SEPT 2026', 'gold'],
  ['2.08', '', ''],
  ['2.15', 'OFFICIAL · 2 DEC 2026', 'gold'],
  ['3.01', '', ''],
  ['3.05', 'REPORTED · 28 JULY 2026', 'gold'],
  ['3.07', 'LAST WEEKEND · 29 NOV 2026', 'cream'],
  ['3.11', '', ''],
  // B2 (c05-c07)
  ['3.12', '', ''],
  ['3.13', 'MONDAY · 30 NOV 2026', 'gold'],
  ['3.16', 'HOW IT WORKS · MONDAY’S ATTACK', 'cream'],
  ['3.19', 'THE TWENTY-ONE · STATEMENT NO. 1 · 30 NOV 2026', 'gold'],
  ['3.23', '', ''],
  ['3.25', 'OFFICIAL · 2 DEC 2026', 'gold'],
  ['3.26', 'UNITED KINGDOM · 3 DEC 2026', 'gold'],
  ['3.30', 'WHAT IS KNOWN · AS OF 4 DEC 2026', 'gold'],
  ['3.37', 'REPORTED · THIS WEEK', 'cream'],
  ['3.43', '', ''],
  ['4.07', 'AUTUMN 2026', 'gold'],
  ['4.08', 'iOS 26 · macOS 26', 'gold'],
  ['4.09', '', ''],
  // B3 (c08-c10)
  ['5.01', '', ''],
  ['5.02', 'THIS WEEK · 2–3 DEC 2026', 'gold'],
  ['5.05', '', ''],
  ['5.06', 'HOW IT WORKS · HARVEST NOW, DECRYPT LATER', 'cream'],
  ['5.10', '', ''],
  ['5.12', 'JOINT STATEMENT · 2 DEC 2026', 'gold'],
  ['5.13', '', ''],
  ['6.02', 'ONE OF THE TWENTY-ONE · 29 NOV 2026', 'gold'],
  ['6.04', '', ''],
  ['6.12', 'THE TWENTY-ONE · STATEMENT NO. 1 · 30 NOV 2026', 'gold'],
  ['6.17', '', ''],
  ['6.22', 'WHAT YOU CAN DO', 'gold'],
  ['6.27', 'TODAY · AS OF 4 DEC 2026', 'gold'],
  ['6.31', 'SCENARIO · IF THE LOCK BREAKS', 'crim'],
  ['6.32', '', ''],
];
const COL = { crim: CRIM.hot, cream: P.cream, gold: P.halo0, sub: INK.sub };
export function drawHud(ctx, t, Tm, R) {
  const list = TAGS.filter(([id]) => R[id] != null).map(([id, s, c]) => [id === 'H.01' ? 0 : R[id], s, c]).sort((a, b) => a[0] - b[0]);
  let i = -1; for (let k = 0; k < list.length; k++) if (t >= list[k][0] - .12) i = k; if (i < 0) return;
  const [t0, s, c] = list[i], u = span(t, t0 - .12, t0 + .33), prev = i > 0 ? list[i - 1] : null;
  ctx.save(); ctx.beginPath(); ctx.rect(60, 44, 900, 44); ctx.clip();
  const one = (txt, col, k, dy) => { if (!txt || k <= 0) return; ctx.save(); ctx.globalAlpha = k; ctx.fillStyle = COL[col] || P.cream; ctx.fillRect(84, 54 + dy, 6, 24); T(ctx, txt, 104, 75 + dy, { size: 22, weight: 600, col: COL[col] || P.cream, spacing: .16 }); ctx.restore(); };
  if (prev && u < 1) one(prev[1], prev[2], 1 - u, -44 * rise(u));     // the old tag rolls up and out
  one(s, c, i === 0 ? span(t, .15, .6) : u, 44 * (1 - rise(i === 0 ? 1 : u)));
  ctx.restore();
}
