// Film 88 · the TAG top left (persistent layer over all shots): what kind of picture this is. SCENARIO (the hook's "that day" is not real),
// LAST WEEKEND · 29 NOV 2026, OFFICIAL · 2 DEC 2026 … Builders ADD lines for their rows here (id of the row where the tag changes, text,
// colour key); '' = no tag from that row on. Keep it short: date or kind of source, never a sentence.
import { W, H, P, rgba, span, rise, T, CRIM, INK, capsW } from '../lib/f88_kit.mjs';
export const TAGS = [
  ['H.01', 'SCENARIO · IF THE LOCK BREAKS', 'crim'],
  ['H.10', 'LAST WEEKEND · 29 NOV 2026', 'cream'],
  ['H.11', 'OFFICIAL · 2 DEC 2026', 'gold'],
  ['H.13', 'TODAY · AS OF 3 DEC 2026', 'gold'],
  ['H.16', 'JOINT STATEMENT · 2 DEC 2026', 'gold'],
  ['H.18', '', ''],
  // B1 (c02-c04), B2 (c05-c07), B3 (c08-c10): add your tags below, in film order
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
