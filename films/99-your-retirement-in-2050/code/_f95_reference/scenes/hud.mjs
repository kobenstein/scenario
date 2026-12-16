// Film 95 · the persistent layer over all shots: (1) the TAG top left (where / when / what kind of source), (2) THE YEAR COUNTER top right
// (the film's clock: it only ever runs FORWARD, 2026 → 2050, then shows TODAY under 2050).
//   TAGS:    [row id where the tag changes, text, colour key]; '' = no tag from that row on. A date, a place or the kind of source, never a
//            sentence. Evidence from today is always a TAG with its date (INDIA · 31 DEC 2025), never the counter. Colour keys: gold (dated
//            fact / place), cream (neutral), steel (statistics / institutions), cyan (AI companies), scen (a scenario year: SCENARIO · 2028).
//            Builders ADD lines for their rows, in film order, under their comment.
//   COUNTER: [row id, year, show 0|1, today 0|1]. OWNED BY THE LEAD (complete for the whole film): a year change rolls the digits year by
//            year (.42 s per year) starting at the row's start; show / hide rises and sinks.
import { P, rgba, span, rise, T, INK, CYAN, STEEL, GOLD, clamp, yearCounter } from '../lib/f95_kit.mjs';
import { clipCover } from './clips95.mjs';
export const TAGS = [
  ['H.01', '', ''],
  ['H.03', 'A PREVIEW · 2050, IF WE GET A.I. RIGHT', 'gold'],
  ['H.09', '', ''],
  ['H.14', '"DECIDE BY" DATES · A MAP, NOT A FORECAST', 'cream'],
  ['H.16', '', ''],
  // B1 (c02-c04): add your tags below, in film order (e.g. ['1.07', 'CHATGPT · ADS TEST SINCE 9 FEB 2026', 'cyan'])
  ['1.01', '', ''],
  ['1.07', 'CHATGPT · OPENAI ANNOUNCEMENT · 9 FEB 2026', 'cyan'],
  ['1.08', '', ''],
  ['1.12', 'AUSTRALIA · LAW IN FORCE SINCE 10 DEC 2025', 'gold'],
  ['1.13', '', ''],
  ['2.03', 'U.S. LABOR MARKET · LATE 2026', 'steel'],
  ['2.09', '', ''],
  ['2.27', 'INDIA · 31 DEC 2025', 'gold'],
  ['2.30', 'KARNATAKA, INDIA · 2025–2026', 'gold'],
  ['2.31', 'INDIA · 30 OCT 2026', 'gold'],
  ['2.32', 'KARNATAKA · 2026 · CASE PENDING', 'gold'],
  ['2.34', '', ''],
  // B2 (c05-c07)
  ['2.35', '', ''],
  ['3.01', 'SCENARIO · 2028', 'scen'],
  ['3.06', 'SCENARIO · 2029', 'scen'],
  ['3.15', 'SCENARIO · 2030', 'scen'],
  ['4.01', '', ''],
  ['4.07', 'BADEN-WÜRTTEMBERG, GERMANY', 'gold'],
  ['4.09', '', ''],
  ['5.01', 'SCENARIO · 2031', 'scen'],
  ['5.04', '', ''],
  ['5.15', 'WORLD BANK · 2026', 'steel'],
  ['5.16', 'OECD · PRELIMINARY FIGURES FOR 2025', 'steel'],
  ['5.17', '', ''],
  ['5.19', 'POORE & NEMECEK · SCIENCE 2018', 'steel'],
  ['5.20', '', ''],
  // B3 (c08-c10)
  ['6.01', 'SCENARIO · 2036 · THE ROAD NEXT TO OURS · WITHOUT SWITCH 2', 'steel'],
  ['6.05', 'EVIDENCE · WESTERN EUROPE, 1999–2015', 'steel'],
  ['6.06', '', ''],
  ['6.08', 'SCENARIO · 2036 · THE ROAD NEXT TO OURS', 'steel'],
  ['7.01', '', ''],
  ['7.02', 'SCENARIO · 2038 · OUR ROAD', 'scen'],
  ['7.04', 'SCENARIO · 2040', 'scen'],
  ['7.07', 'SCENARIO · 2045', 'scen'],
  ['7.09', 'SCENARIO · 2050 · IF WE GET A.I. RIGHT', 'scen'],
  ['7.20', '', ''],
];
export const COUNTER = [
  ['H.01', 2026, 0, 0],
  ['H.02', 2026, 1, 0],
  ['1.01', 2027, 1, 0],
  ['3.01', 2028, 1, 0],
  ['3.06', 2029, 1, 0],
  ['3.15', 2030, 1, 0],
  ['5.01', 2031, 1, 0],
  ['5.07', 2032, 1, 0],
  ['5.11', 2035, 1, 0],
  ['6.01', 2036, 1, 0],
  ['7.02', 2038, 1, 0],
  ['7.04', 2040, 1, 0],
  ['7.07', 2045, 1, 0],
  ['7.09', 2050, 1, 0],
  ['7.35', 2050, 1, 1],
];
const COL = { gold: P.halo0, cream: P.cream, steel: STEEL.lit, cyan: CYAN.body, sub: INK.sub, scen: GOLD.lit };
const sorted = (list, R) => list.filter(([id]) => R[id] != null).map((r) => [r[0] === 'H.01' ? 0 : R[r[0]], ...r.slice(1)]).sort((a, b) => a[0] - b[0]);
export const STEP = .42;   // seconds per rolled year
// yearAt(t, R): the counter's value at t (float; the fraction is the roll), its show and today values. Scenes may read it (e.g. a road map
// that walks you to the current year: roadMap({ now: yearAt(t, s.R).year })).
export function yearAt(t, R) {
  const cl = sorted(COUNTER, R); let j = -1; for (let k = 0; k < cl.length; k++) if (t >= cl[k][0] - .05) j = k;
  if (j < 0) return { year: 2026, show: 0, today: 0 };
  const cur = cl[j], prev = j > 0 ? cl[j - 1] : cur, n = cur[1] - prev[1], since = t - cur[0];
  const year = n > 0 ? prev[1] + clamp(since / STEP, 0, n) : cur[1];
  const u = span(t, cur[0] - .2, cur[0] + .45);
  return { year, show: prev[2] + (cur[2] - prev[2]) * u, today: prev[3] + (cur[3] - prev[3]) * u };
}
export function drawHud(ctx, t, Tm, R) {
  const hide = clipCover(t, Tm); if (hide >= 1) return;   // an interview clip owns the frame (its own ORIGINAL FOOTAGE tag sits top left)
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
  // (2) the year counter
  const y = yearAt(t, R); if (y.show <= 0) return;
  yearCounter(ctx, t, { year: y.year, u: clamp(y.show), today: y.today });
}
