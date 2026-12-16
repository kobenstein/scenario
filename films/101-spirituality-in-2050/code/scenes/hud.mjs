// Film 101 · the persistent layer over all shots: (1) the TAG top left (where / when / what kind of source), (2) THE CLOCK top right (the
// film's calendar mark: 2050 · SUNDAY → TODAY → 2030 · KEYNES → TODAY (with the WAY n OF 4 pips during the four ways) → SCENARIO 2030 / 2035 /
// 2040 (rolls forward) → TODAY · THE NEXT 12 MONTHS → 2050 · SUNDAY). docs/MOTION.md §3.
//   TAGS:  [row id where the tag changes, text, colour key]; '' = no tag from that row on. A date, a place or the kind of source, never a
//          sentence. Evidence from today is a TAG with its date / place (SOUTH KOREA · DEC. 2026). Colour keys: gold (dated fact / place), cream
//          (neutral), steel (statistics / institutions), cyan (A.I. companies), scen (a scenario: SCENARIO · THE GOOD 2050).
//          Builders ADD lines for their rows, in film order, under their comment.
//   CLOCK: [row id, label, sub, show 0|1, way 0..4]. OWNED BY THE LEAD. label = a year ('2050') or a word ('TODAY'); from one year to a later
//          year the digits ROLL (forward only); any other change swaps (the old label sinks, the new rises). way > 0 shows the four pips.
import { P, rgba, span, rise, T, INK, CYAN, STEEL, GOLD, clamp, lerp, expoOut, quartIO, measure, glowText, wayPips, WAYC, mixHex } from '../lib/f101_kit.mjs';
import { clipCover } from './clips101.mjs';
export const TAGS = [
  ['H.01', '', ''],
  ['H.03', 'SCENARIO · THE GOOD 2050', 'scen'],
  ['2.01', '', ''],
  // B1 (c02-c04): add your tags below, in film order (e.g. ['2.04', 'SOUTH KOREA · DEC. 2026', 'gold'])
  ['2.04', 'SOUTH KOREA · DEC. 2026', 'gold'],
  ['2.06', '', ''],
  ['3.03', 'UNITED STATES · TIME USE SURVEY', 'steel'],
  ['3.05', 'JOHN MAYNARD KEYNES · 1930', 'gold'],
  ['3.09', 'DAVOS · JAN. 2026', 'gold'],
  ['3.10', '', ''],
  ['4.01', 'LUCERNE, SWITZERLAND · 2024', 'gold'],
  ['Q2', '', ''],
  ['5.08', 'PEW RESEARCH CENTER · SEPT. 2025', 'steel'],
  ['5.09', 'CASE REPORTS · 2025', 'gold'],
  ['5.10', '', ''],
  ['7.02', 'CALIFORNIA · SB 243 · SINCE JAN. 2026', 'gold'],
  ['7.03', 'EUROPEAN UNION · AI ACT, ARTICLE 5', 'gold'],
  ['7.05', '', ''],
  ['8.04', 'THE NEW YORK TIMES · SEPT. 29, 2026', 'gold'],
  ['8.06', '', ''],
  ['8.10', 'OXFORD · 2025', 'gold'],
  ['Q5', '', ''],
  ['9.04', 'SCIENCE · JAN. 2023', 'steel'],
  ['9.07', '', ''],
  ['9.08', 'GELEPHU, BHUTAN · NOV. 1, 2026', 'gold'],
  ['9.11', '', ''],
  // B2 (c05-c07)
  // B3 (c08-c09)
  ['10.03', 'GLOBAL FLOURISHING STUDY · APRIL 2025', 'steel'],
  ['10.06', '', ''],
  ['11.12', 'FRANCE · EASTER 2026', 'gold'],
  ['11.13', '', ''],
  ['13.03', 'CALIFORNIA · SB 243', 'gold'],
  ['13.04', '', ''],
  ['13.05', 'AWE WALKS · EMOTION, 2020', 'steel'],
  ['13.06', '', ''],
  // LEAD (c10)
  ['14.01', 'SCENARIO · THE GOOD 2050', 'scen'],
  ['14.05', '', ''],
];
export const CLOCK = [
  ['H.01', '2050', 'SUNDAY', 0, 0],
  ['H.05', '2050', 'SUNDAY', 1, 0],
  ['2.01', 'TODAY', '', 1, 0],
  ['3.08', '2030', 'KEYNES', 1, 0],
  ['3.09', 'TODAY', '', 1, 0],
  ['6.01', '2050', '', 1, 0],
  ['6.06', 'TODAY', '', 1, 0],
  ['7.01', 'TODAY', 'WAY 1 OF 4', 1, 1],
  ['8.02', 'TODAY', 'WAY 2 OF 4', 1, 2],
  ['9.01', 'TODAY', 'WAY 3 OF 4', 1, 3],
  ['10.02', 'TODAY', 'WAY 4 OF 4', 1, 4],
  ['11.01', 'TODAY', '', 1, 0],
  ['12.01', '2026', 'SCENARIO', 1, 0],
  ['12.02', '2030', 'SCENARIO', 1, 0],
  ['12.04', '2035', 'SCENARIO', 1, 0],
  ['12.06', '2040', 'SCENARIO', 1, 0],
  ['13.01', 'TODAY', 'THE NEXT 12 MONTHS', 1, 0],
  ['14.01', '2050', 'SUNDAY', 1, 0],
  ['14.05', '2050', 'SUNDAY', 0, 0],
];
const COL = { gold: P.halo0, cream: P.cream, steel: STEEL.lit, cyan: CYAN.body, sub: INK.sub, scen: GOLD.lit };
const sorted = (list, R) => list.filter(([id]) => R[id] != null).map((r) => [r[0] === 'H.01' ? 0 : R[r[0]], ...r.slice(1)]).sort((a, b) => a[0] - b[0]);
const isYear = (s) => /^\d{4}$/.test(s);
// clockAt(t, R): the clock's state at t: { label, sub, show, way, prev, u (0..1 of the change), roll (a float year while rolling, else null) }
export function clockAt(t, R) {
  const cl = sorted(CLOCK, R); let j = -1; for (let k = 0; k < cl.length; k++) if (t >= cl[k][0] - .1) j = k;
  if (j < 0) return { label: '', sub: '', show: 0, way: 0, u: 1 };
  const cur = cl[j], prev = j > 0 ? cl[j - 1] : cur, since = t - (cur[0] - .1);
  let roll = null; if (isYear(cur[1]) && isYear(prev[1]) && +cur[1] > +prev[1]) { const n = +cur[1] - +prev[1], d = Math.min(1.4, .25 + n * .12); roll = lerp(+prev[1], +cur[1], quartIO(clamp(since / d))); }
  const u = span(since, 0, .45), show = prev[3] + (cur[3] - prev[3]) * span(since, 0, .5);
  return { label: cur[1], sub: cur[2], show, way: cur[4], prev, u, roll, wayPrev: prev[4] };
}
export function drawHud(ctx, t, Tm, R) {
  const hide = clipCover(t, Tm); if (hide >= 1) return;   // an interview clip owns the frame (its own ORIGINAL FOOTAGE tag)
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
  // (2) the clock: a calendar mark top right (right-aligned at x 1836)
  const k = clockAt(t, R); if (k.show <= 0) return;
  const X = 1836, Y = 98, size = 58;
  ctx.save(); ctx.globalAlpha *= clamp(k.show);
  ctx.fillStyle = rgba(GOLD.lit, .9); ctx.fillRect(X + 14, Y - 50, 4, 92);
  const main = (s, a, dy) => { if (!s || a <= 0) return; const gold = isYear(s) && +s >= 2050; glowText(ctx, s, X, Y + dy, { size, serif: true, col: gold ? GOLD.lit : P.cream, align: 'right', a, glow: gold }); };
  ctx.save(); ctx.beginPath(); ctx.rect(1440, Y - size, 420, size * 1.25); ctx.clip();
  if (k.roll != null) {   // the digits roll forward: the last digits slide up
    const y0 = Math.floor(k.roll), fr = k.roll - y0;
    main(String(y0), 1 - fr, -size * 1.1 * fr); if (fr > .001) main(String(y0 + 1), fr, size * 1.1 * (1 - fr));
  } else {
    const pl = k.prev ? k.prev[1] : '';
    if (pl !== k.label && k.u < 1) main(pl, 1 - k.u, -size * 1.1 * rise(k.u));
    main(k.label, pl !== k.label ? k.u : 1, pl !== k.label ? size * 1.1 * (1 - rise(k.u)) : 0);
  }
  ctx.restore();
  const ps = k.prev ? k.prev[2] : '', su = ps !== k.sub ? k.u : 1;
  if (ps !== k.sub && k.u < 1 && ps) T(ctx, ps, X, Y + 30, { size: 17, weight: 600, col: INK.sub, align: 'right', spacing: .2, a: 1 - k.u });
  if (k.sub) T(ctx, k.sub, X, Y + 30, { size: 17, weight: 600, col: k.way ? mixHex(WAYC[k.way], P.cream, .2) : INK.sub, align: 'right', spacing: .2, a: su });
  if (k.way > 0) wayPips(ctx, X - 70, Y + 62, k.way, t, { size: 11, gap: 30, u: 1 });
  ctx.restore();
}
