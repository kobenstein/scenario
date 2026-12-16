// Film 100 · the persistent layer over all shots: (1) the TAG top left (where / when / what kind of source), (2) THE WORLD COUNTER top right
// (the film's clock: people in extreme poverty; it shows TODAY's value or a SCENARIO year's value, never a past year), (3) the CHAPTER STRIP
// under the tag (1 OF 5 · FIND …) from the first chapter card on.
//   TAGS:     [row id where the tag changes, text, colour key]; '' = no tag from that row on. A date, a place or the kind of source, never a
//             sentence. Colour keys: gold (dated fact / place), cream (neutral), steel (statistics / institutions), cyan (AI / satellites),
//             scen (a scenario year: SCENARIO · 2050), today (TODAY · 2026). Builders ADD lines for their rows, in film order, under their comment.
//   COUNTER:  [row id, value, label, show 0|1]. OWNED BY THE LEAD (complete for the whole film). A value change ROLLS the odometer for ROLL s
//             starting at the row's start; show / hide rises and sinks. A row whose picture shows the counter BIG hides the HUD counter (show 0).
//   CHAPTER:  [row id, n]: the strip's current chapter (0 = hidden). OWNED BY THE LEAD.
// The HUD hides during the hook (the hook draws its own counters), and under every clip shot (clipCover: footage or quote card).
import { P, rgba, span, rise, T, INK, CYAN, STEEL, GOLD, clamp, lerp, hudCounter, chapterStrip } from '../lib/f100_kit.mjs';
import { clipCover } from './clips100.mjs';
const M = 1e6;
export const TAGS = [
  ['H.01', '', ''],
  ['H.03', 'SCENARIO · 2050', 'scen'],
  ['H.10', 'TODAY · 2026', 'today'],
  ['H.12', 'THE PRICE · OUR ESTIMATE, 2026', 'steel'],
  ['H.13', '', ''],
  // B1 (c02-c06): add your tags below, in film order (e.g. ['3.03', 'TOGO · 2020', 'gold']). Pre-filled: the SC / TD rows of docs/shots.md.
  ['2.01', 'TODAY · 2026', 'today'],
  ['2.08', 'KENYA', 'gold'],
  ['2.11', '', ''],
  ['3.01', '', ''],
  ['3.03', 'TOGO · 2020', 'gold'],
  ['3.15', 'SCENARIO · 2050', 'scen'],
  ['3.18', 'TODAY · 2026', 'today'],
  ['4.01', '', ''],
  ['4.07', 'SCENARIO · 2050', 'scen'],
  ['4.08', '', ''],
  ['5.01', '', ''],
  ['5.11', 'SCENARIO · 2030', 'scen'],
  ['5.14', 'SCENARIO · MID-2030s', 'scen'],
  ['6.01', '', ''],
  // B2 (c07-c11)
  ['7.06', 'SCENARIO · 2050', 'scen'],
  ['7.09', 'TODAY · 2026', 'today'],
  ['8.01', '', ''],
  ['8.10', 'SCENARIO · 2050', 'scen'],
  ['8.11', '', ''],
  ['8.13', 'SCENARIO · 2050', 'scen'],
  ['9.01', 'SCENARIO · 2040', 'scen'],
  ['9.04', 'TODAY · 2026', 'today'],
  ['9.05', '', ''],
  ['9.12', 'NIGERIA (KOGI) · 2024', 'gold'],
  ['10.01', '', ''],
  ['11.01', '', ''],
];
export const COUNTER = [
  ['H.01', 0, '', 0],
  ['2.01', 811 * M, 'TODAY · 2026', 0],     // B1 draws the counter BIG in 2.01 and hands it to the HUD at 2.02
  ['2.02', 811 * M, 'TODAY · 2026', 1],
  ['3.15', 0, 'SCENARIO · 2050', 1],
  ['3.17', 0, 'SCENARIO · 2050', 0],         // the leitbild visit owns the zero (ring)
  ['3.18', 811 * M, 'TODAY · 2026', 1],
  ['3.20', 811 * M, 'TODAY · 2026', 1],
  ['4.07', 0, 'SCENARIO · 2050', 1],
  ['4.08', 811 * M, 'TODAY · 2026', 1],
  ['5.11', 811 * M, 'SCENARIO · 2030', 1],
  ['5.12', 811 * M, 'SCENARIO · 2030', 0],
  ['5.14', 405 * M, 'SCENARIO · 2035', 1],
  ['6.01', 811 * M, 'TODAY · 2026', 1],
  ['7.06', 0, 'SCENARIO · 2050', 1],
  ['7.09', 811 * M, 'TODAY · 2026', 1],
  ['8.10', 0, 'SCENARIO · 2050', 1],
  ['8.11', 811 * M, 'TODAY · 2026', 1],
  ['8.13', 0, 'SCENARIO · 2050', 1],
  ['9.01', 92 * M, 'SCENARIO · 2040 · ≈ 1 IN 100', 1],
  ['9.04', 811 * M, 'TODAY · 2026', 1],
  ['9.07', 811 * M, 'TODAY · 2026', 0],      // the picture shows the counter plate of the last millions (2040): the HUD sinks …
  ['9.08', 811 * M, 'TODAY · 2026', 1],      // … and comes back after the MR 3 cut
  ['10.01', 0, 'SCENARIO · 2050', 0],        // the leitbild owns the zero
  ['10.07', 811 * M, 'TODAY · 2026', 1],
  ['11.01', 0, 'SCENARIO · 2050', 0],
  ['11.03', 0, 'SCENARIO · 2050', 1],
  ['11.14', 0, 'SCENARIO · 2050', 0],
];
export const CHAPTER = [['H.01', 0], ['3.01', 1], ['4.01', 2], ['5.01', 3], ['6.01', 4], ['7.01', 4], ['8.01', 3], ['9.01', 5], ['10.01', 0]];
export const ROLL = .8;   // seconds a counter change takes
const COL = { gold: P.halo0, cream: P.cream, steel: STEEL.lit, cyan: CYAN.body, sub: INK.sub, scen: GOLD.lit, today: STEEL.core };
const sorted = (list, R) => list.filter(([id]) => R[id] != null).map((r) => [r[0] === 'H.01' ? 0 : R[r[0]], ...r.slice(1)]).sort((a, b) => a[0] - b[0]);
// counterAt(t, R): the HUD counter's value (float while it rolls), label and show (scenes may read it to hand a big counter over to the HUD)
export function counterAt(t, R) {
  const cl = sorted(COUNTER, R); let j = -1; for (let k = 0; k < cl.length; k++) if (t >= cl[k][0] - .05) j = k;
  if (j < 0) return { v: 0, label: '', show: 0 };
  const cur = cl[j], prev = j > 0 ? cl[j - 1] : cur, since = t - cur[0], e = 1 - (1 - clamp(since / ROLL)) ** 3;
  const u = span(t, cur[0] - .2, cur[0] + .45);
  return { v: lerp(prev[1], cur[1], e), label: since < ROLL * .5 && prev[3] ? prev[2] : cur[2], show: prev[3] + (cur[3] - prev[3]) * u, warm: cur[1] === 0 ? 1 : 0 };
}
export function chapterAt(t, R) {
  const cl = sorted(CHAPTER, R); let j = -1; for (let k = 0; k < cl.length; k++) if (t >= cl[k][0] - .05) j = k;
  if (j < 0) return { n: 0, show: 0 }; const cur = cl[j], prev = j > 0 ? cl[j - 1] : cur, u = span(t, cur[0], cur[0] + .6);
  if (cur[1] === 0) return { n: prev[1], show: prev[1] ? 1 - u : 0 };
  return { n: cur[1], show: prev[1] ? 1 : u };
}
export function drawHud(ctx, t, Tm, R) {
  const hide = clipCover(t, Tm); if (hide >= 1) return;   // a clip owns the frame (its own ORIGINAL FOOTAGE tag sits top left)
  ctx.save(); ctx.globalAlpha *= 1 - hide; drawHud0(ctx, t, Tm, R); ctx.restore();
}
function drawHud0(ctx, t, Tm, R) {
  // (1) the tag
  const list = sorted(TAGS, R);
  let i = -1; for (let k = 0; k < list.length; k++) if (t >= list[k][0] - .12) i = k;
  if (i >= 0) {
    const [t0, s, c] = list[i], u = span(t, t0 - .12, t0 + .33), prev = i > 0 ? list[i - 1] : null;
    ctx.save(); ctx.beginPath(); ctx.rect(60, 44, 1100, 44); ctx.clip();
    const one = (txt, col, k, dy) => { if (!txt || k <= 0) return; ctx.save(); ctx.globalAlpha *= k; ctx.fillStyle = COL[col] || P.cream; ctx.fillRect(84, 54 + dy, 6, 24); T(ctx, txt, 104, 75 + dy, { size: 22, weight: 600, col: COL[col] || P.cream, spacing: .16 }); ctx.restore(); };
    if (prev && u < 1) one(prev[1], prev[2], 1 - u, -44 * rise(u));
    one(s, c, u, 44 * (1 - rise(u)));
    ctx.restore();
  }
  // (2) the chapter strip (under the tag)
  const ch = chapterAt(t, R); if (ch.show > 0 && ch.n > 0) chapterStrip(ctx, t, { n: ch.n, u: clamp(ch.show), x: 84, y: 104 });
  // (3) the world counter
  const c = counterAt(t, R); if (c.show <= 0) return;
  hudCounter(ctx, t, { v: c.v, u: clamp(c.show), label: c.label, warm: c.warm, col: c.label.startsWith('TODAY') ? STEEL.lit : GOLD.lit });
}
