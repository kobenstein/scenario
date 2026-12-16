// Film 98 · the persistent layer over all shots: (1) the TAG top left (where / when / what kind of source), (2) THE MINI ARRIVALS BOARD top
// right (the film's clock: from row 2.13, after the big board of 2.10-2.12 has flown up there; it counts the three steps and, at 5.19, hands
// over to the big board that flips to ON TIME).
//   TAGS:  [row id where the tag changes, text, colour key]; '' = no tag from that row on. A date, a place or the kind of source, never a
//          sentence. Evidence is always a TAG with its date. Colour keys: gold (dated fact / place), cream (neutral), steel (statistics /
//          institutions), cyan (AI companies), scen (a scenario: SCENARIO · 2050). The LEAD pre-filled the whole film from faktencheck.md;
//          builders may EDIT the lines in their own section (film order, corrected wording only) and nothing else.
//   BOARD: [row id, show 0|1, step 0..3, onTime 0|1]. OWNED BY THE LEAD. show rises / sinks; a step change ticks the pip; onTime flips the
//          flaps. Builders keep x > 1500, y < 170 free while show = 1 (see docs/BRIEF-builders.md).
import { P, rgba, span, rise, T, INK, CYAN, STEEL, GOLD, clamp, caps, flapText, expoOut, mixHex } from '../lib/f98_kit.mjs';
import { clipCover } from './clips98.mjs';
export const TAGS = [
  ['H.01', '', ''],
  ['H.02', 'A PREVIEW · 2050, IF WE GET A.I. RIGHT', 'scen'],
  ['H.08', '', ''],
  ['1.01', 'NEW MEDICINES · HEALTH AFFAIRS 2024', 'steel'],
  ['1.05', '', ''],
  ['1.11', 'ISOMORPHIC LABS · LONDON', 'cyan'],
  // B1 (c02-c04)
  ['1.13', '', ''],
  ['1.15', 'ISOMORPHIC LABS · $5 BN ROUND · 17 NOV 2026', 'cyan'],
  ['1.17', 'A.I.-DISCOVERED MEDICINES · CHECKED 13 DEC 2026', 'steel'],
  ['1.19', 'PSORIASIS · U.S. DECISION EXPECTED EARLY 2027', 'steel'],
  ['1.21', '', ''],
  ['1.22', 'DELPHI-2M · NATURE · SEPT 2025', 'steel'],
  ['1.25', '', ''],
  ['2.02', 'HIV · 2001', 'gold'],
  ['2.03', 'CIPLA · 7 FEB 2001', 'gold'],
  ['2.05', 'WHO AFRICA REGION · END OF 2003', 'steel'],
  ['2.07', '', ''],
  ['3.12', 'MEDICARE · FROM 1 JAN 2027', 'steel'],
  ['3.13', '', ''],
  ['3.15', 'INDIA · PATENT EXPIRED 20 MAR 2026', 'gold'],
  ['3.17', '', ''],
  ['3.18', 'BANGALORE · NARAYANA HEALTH', 'gold'],
  ['3.20', '', ''],
  // B2 (c05-c07)
  ['3.32', 'CBS 60 MINUTES · APR 2025', 'cyan'],
  ['3.33', '', ''],
  ['3.35', 'ENGLAND · ANTIBIOTICS · SINCE JULY 2022', 'gold'],
  ['3.39', '', ''],
  ['4.01', 'SCENARIO · 2050', 'scen'],
  ['4.02', 'SCENARIO · 2050 · KISUMU, KENYA', 'scen'],
  ['4.10', '', ''],
  ['4.12', 'KENYA · COMMUNITY HEALTH PROMOTERS · SINCE 2023', 'gold'],
  ['4.16', '', ''],
  ['4.19', 'UNICEF · 2024', 'steel'],
  ['4.21', '', ''],
  ['4.25', 'ENGLAND · ONS 2022–2024', 'steel'],
  ['4.28', '', ''],
  ['4.32', 'LANCET COUNTDOWN', 'steel'],
  ['4.33', '', ''],
  // B3 (c08-c10)
  ['5.01', 'WHO PANDEMIC AGREEMENT · ADOPTED 20 MAY 2025', 'steel'],
  ['5.06', '', ''],
  ['5.09', '"MACHINES OF LOVING GRACE" · OCT 2024', 'cyan'],
  ['5.12', '', ''],
  ['5.14', 'GOALS, NOT FORECASTS', 'scen'],
  ['5.19', '', ''],
  ['6.14', 'SCENARIO · 2050', 'scen'],   // B3: appears as the big 2050 (rolled in on 'twenty fifty') flies into it
  ['6.16', '', ''],
];
export const BOARD = [
  ['H.01', 0, 0, 0],
  ['2.13', 1, 0, 0],
  ['3.01', 1, 1, 0],
  ['3.41', 0, 1, 0],   // channel call: the corner stays clean
  ['3.44', 1, 1, 0],
  ['4.01', 0, 1, 0],   // 2050 Kisumu (a scenario, not today's board)
  ['4.12', 1, 1, 0],
  ['4.16', 1, 2, 0],
  ['5.07', 1, 3, 0],
  ['5.19', 0, 3, 1],   // the big board takes over and flips to ON TIME (B3); the mini board does not come back
];
const COL = { gold: P.halo0, cream: P.cream, steel: STEEL.lit, cyan: CYAN.body, sub: INK.sub, scen: GOLD.lit };
const sorted = (list, R) => list.filter(([id]) => R[id] != null).map((r) => [r[0] === 'H.01' ? 0 : R[r[0]], ...r.slice(1)]).sort((a, b) => a[0] - b[0]);
// boardAt(t, R): the mini board's state at t: { show 0..1, step (float: the fraction is the pip tick), onTime 0..1 }. Scenes may read it
// (B1 at 2.13 aims the big board's flight at BOARD_RECT; B3 at 5.19 grows it back out of BOARD_RECT).
export const BOARD_RECT = [1528, 44, 332, 112];
export function boardAt(t, R) {
  const cl = sorted(BOARD, R); let j = -1; for (let k = 0; k < cl.length; k++) if (t >= cl[k][0] - .05) j = k;
  if (j < 0) return { show: 0, step: 0, onTime: 0 };
  const cur = cl[j], prev = j > 0 ? cl[j - 1] : cur, u = span(t, cur[0] - .1, cur[0] + .5);
  return { show: prev[1] + (cur[1] - prev[1]) * u, step: prev[2] + (cur[2] - prev[2]) * span(t, cur[0], cur[0] + .35), onTime: prev[3] + (cur[3] - prev[3]) * span(t, cur[0], cur[0] + 1.2) };
}
export function miniBoard(ctx, t, b) {
  const u = clamp(b.show); if (u <= 0) return; const [x, y, w, h] = BOARD_RECT, e = expoOut(u);
  ctx.save(); ctx.globalAlpha *= clamp(u * 2); ctx.translate(x + w, y); ctx.scale(.85 + .15 * e, .85 + .15 * e); ctx.translate(-(x + w), -y);
  ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.roundRect(x + 5, y + 7, w, h, 8); ctx.fill();
  ctx.fillStyle = '#121a4a'; ctx.beginPath(); ctx.roundRect(x, y, w, h, 8); ctx.fill();
  ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, w, h, 8); ctx.clip(); ctx.fillStyle = GOLD.base; ctx.fillRect(x, y, w, 30); ctx.restore();
  T(ctx, 'ARRIVALS', x + 14, y + 21, { size: 15, weight: 700, col: '#1b1a3a', spacing: .2 });
  // step pips (the three steps): done = filled, the newest ticks in with a small overshoot
  for (let i = 0; i < 3; i++) {
    const k = clamp(b.step - i), cx = x + w - 66 + i * 22, cy = y + 15, r = 6 * (1 + .35 * Math.sin(Math.PI * k) * (k < 1 ? 1 : 0));
    ctx.strokeStyle = '#1b1a3a'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, cy, 6, 0, 7); ctx.stroke();
    if (k > 0) { ctx.fillStyle = '#1b1a3a'; ctx.beginPath(); ctx.arc(cx, cy, r * Math.min(1, k * 1.4), 0, 7); ctx.fill(); }
  }
  caps(ctx, 'POOREST COUNTRIES', x + 14, y + 54, 1, { size: 13, col: STEEL.lit, spacing: .18 });
  const on = b.onTime;
  flapText(ctx, x + 14, y + 64, 26, '8 YEARS LATE', on > 0 ? 'ON TIME' : '8 YEARS LATE', on, { cells: 12, cellCol: '#0b1236', warm: on > .5 ? [...Array(12).keys()] : [], col: STEEL.core, seed: 5 });
  // a breathing status light (never a clock): steel while late, gold when on time
  const lc = mixHex(STEEL.base, GOLD.lit, on); ctx.fillStyle = rgba(lc, .55 + .35 * Math.sin(t * 2.1)); ctx.beginPath(); ctx.arc(x + w - 20, y + 54, 4, 0, 7); ctx.fill();
  ctx.restore();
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
  // (2) the mini arrivals board
  miniBoard(ctx, t, boardAt(t, R));
}
