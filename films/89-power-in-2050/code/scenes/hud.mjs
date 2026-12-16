// Film 89 · the persistent layer over all shots: the SOURCE TAG top left (what kind of source, whose, when; never a sentence).
//   TAGS: [row id where the tag changes, text, colour key]; '' = no tag from that row on. Rows missing in the timing are skipped.
//   Colour keys: gold (a person / a dated report) · steel (statistics, institutions) · cream (neutral).
// The tag shows only where a number or a quote is on screen; it hides while an interview clip with footage owns the frame.
import { P, rgba, span, rise, T, INK, CYAN, STEEL, GOLD } from '../lib/f89_kit.mjs';
import { clipCover } from './clips89.mjs';
export const TAGS = [
  ['1.04', 'RAND · NOV 2026', 'steel'],
  ['1.05', '', ''],
  ['1.20', 'FEDERAL RESERVE · SPEECH AT YALE · 12 NOV 2026', 'gold'],
  ['1.21', '', ''],
  ['1.26', 'ITIF · MAY 2026', 'steel'],
  ['1.27', '', ''],
  ['1.29', 'STEPHEN HOLMES · PROJECT SYNDICATE · AUG 2026', 'gold'],
  ['1.31', '', ''],
  ['2.02', 'OLD-AGE AND DISABILITY INSURANCE LAW · 1889', 'cream'],
  ['2.03', 'QUOTED BY A. J. P. TAYLOR · REPORTEDLY', 'gold'],
  ['2.04', '', ''],
  ['2.07', 'STINNES–LEGIEN AGREEMENT · 15 NOV 1918', 'cream'],
  ['2.08', '', ''],
  ['2.12', 'SOCIAL SECURITY ACT · 1935', 'cream'],
  ['3.01', '', ''],
  ['3.09', 'EPOCH AI · Q4 2025', 'steel'],
  ['3.10', 'LEADING THE FUTURE · SUPER PAC · 2026', 'steel'],
  ['3.11', '', ''],
  ['3.14', 'U.S. SENATE · 1 JUL 2025', 'steel'],
  ['3.15', '', ''],
  ['3.16', 'DATA CENTER WATCH · H1 2026', 'steel'],
  ['3.17', '', ''],
  ['3.18', 'WGA · SAG-AFTRA · NEWSGUILD · 2026', 'cream'],
  ['3.19', 'CWA · JUL 2026', 'steel'],
  ['3.20', '', ''],
  ['4.04', 'BLS · NOV 2026', 'steel'],
  ['4.05', '', ''],
  ['4.12', 'DARON ACEMOGLU · 60 MINUTES · OCT 2026', 'gold'],
  ['4.14', 'YALE BUDGET LAB · 2026', 'steel'],
  ['4.15', '', ''],
  ['4.17', 'RUHR COAL PHASE-OUT · 1958–2018', 'cream'],
  ['4.21', '', ''],
  ['4.22', 'EQUITABLE GROWTH · MAR 2026', 'steel'],
  ['4.24', '', ''],
  ['5.03', 'ANTHROPIC · 2026', 'steel'],
  ['5.04', 'OPENAI · APR 2026', 'steel'],
  ['5.05', 'CNBC · JUL 2026', 'steel'],
  ['5.06', '', ''],
  ['5.11', 'NPR · NOV 2026', 'steel'],
  ['5.12', 'REUTERS · 6 NOV 2026', 'steel'],
  ['5.16', '', ''],
  ['5.21', 'H.R. 10044 · RAND · IMF', 'steel'],
  ['5.22', '', ''],
  ['6.13', 'CHRISTOPHER BOEHM · 48 SOCIETIES', 'gold'],
  ['6.15', '', ''],
  ['S.15', 'CALIFORNIA SB 53 · NEW YORK RAISE ACT', 'cream'],
  ['S.16', '', ''],
];
const COL = { gold: P.halo0, cream: P.cream, steel: STEEL.lit, cyan: CYAN.body, sub: INK.sub, scen: GOLD.lit };
const sorted = (list, R) => list.filter(([id]) => R[id] != null).map((r) => [r[0] === 'H.01' ? 0 : R[r[0]], ...r.slice(1)]).sort((a, b) => a[0] - b[0]);
export function drawHud(ctx, t, Tm, R) {
  const hide = clipCover(t, Tm); if (hide >= 1) return;
  ctx.save(); ctx.globalAlpha *= 1 - hide;
  const list = sorted(TAGS, R);
  let i = -1; for (let k = 0; k < list.length; k++) if (t >= list[k][0] - .12) i = k;
  if (i >= 0) {
    const [t0, s, c] = list[i], u = span(t, t0 - .12, t0 + .33), prev = i > 0 ? list[i - 1] : null;
    ctx.save(); ctx.beginPath(); ctx.rect(60, 44, 1100, 44); ctx.clip();
    const one = (txt, col, k, dy) => { if (!txt || k <= 0) return; ctx.save(); ctx.globalAlpha *= k * .92; ctx.fillStyle = COL[col] || P.cream; ctx.fillRect(84, 56 + dy, 5, 20); T(ctx, txt, 102, 74 + dy, { size: 19, weight: 600, col: COL[col] || P.cream, spacing: .16 }); ctx.restore(); };
    if (prev && u < 1 && prev[1] !== s) one(prev[1], prev[2], 1 - u, -44 * rise(u));
    one(s, c, prev && prev[1] === s ? 1 : u, prev && prev[1] === s ? 0 : 44 * (1 - rise(u)));
    ctx.restore();
  }
  ctx.restore();
}
