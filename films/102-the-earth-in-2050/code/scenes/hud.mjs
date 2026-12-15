// Film 102 · the persistent layer over all shots: the SOURCE TAG top left (what kind of source, whose, when; never a sentence).
//   TAGS: [row id where the tag changes, text, colour key]; '' = no tag from that row on. Rows missing in the timing are skipped.
//   Colour keys: gold (a person / a dated report) · steel (statistics, institutions) · cream (neutral).
// The tag shows only where a number or a quote is on screen; it hides while an interview clip with footage owns the frame.
import { P, rgba, span, rise, T, INK, CYAN, STEEL, GOLD } from '../lib/f102_kit.mjs';
import { clipCover } from './clips102.mjs';
export const TAGS = [
  ['H.13', 'GALLUP · MAY 2026', 'steel'],
  ['H.14', '', ''],
  ['H.16', 'EMBER · GLOBAL ELECTRICITY REVIEW · APR 2026', 'steel'],
  ['H.17', 'IEA · KEY QUESTIONS ON ENERGY AND AI · 2026', 'steel'],
  ['H.18', '', ''],
  ['1.05', 'FORTUNE · MAR 2026', 'gold'],
  ['1.07', '', ''],
  ['1.11', 'IEA · ENERGY AND AI · 2025', 'steel'],
  ['1.12', 'IEA · DATA-CENTRE ELECTRICITY BY SOURCE · 2024', 'steel'],
  ['1.13', 'IEA · POWERING AI · 2026', 'steel'],
  ['1.14', '', ''],
  ['1.17', 'GOOGLE · ENVIRONMENTAL REPORT 2026', 'steel'],
  ['1.20', '', ''],
  ['2.02', 'IEA · KEY QUESTIONS ON ENERGY AND AI · 2026', 'steel'],
  ['2.03', '', ''],
  ['2.04', 'UNIVERSITY OF CHICAGO · SEP 2025', 'steel'],
  ['2.05', '', ''],
  ['2.07', 'FERVO · CAPE STATION · GOOGLE · 2026', 'gold'],
  ['2.08', '', ''],
  ['2.09', 'MICHAEL LIEBREICH · BLOOMBERGNEF · DEC 2024', 'gold'],
  ['2.10', '', ''],
  ['2.11', 'IEA · APR 2026', 'steel'],
  ['2.12', '', ''],
  ['3.02', 'INPE · PRODES · 2026 ESTIMATE', 'steel'],
  ['3.04', '', ''],
  ['4.02', 'IEA · 2026', 'steel'],
  ['4.03', '', ''],
  ['4.09', 'CRU IRELAND · DEC 2025', 'steel'],
  ['4.10', 'IEA · POWERING AI · 2026', 'steel'],
  ['4.11', '', ''],
  ['4.12', 'EUROPEAN COMMISSION · EU ETS · 2026', 'steel'],
  ['4.13', '', ''],
  ['5.02', 'EUROPEAN COMMISSION · PROPOSAL · JUL 2026', 'steel'],
  ['5.03', '', ''],
  ['5.06', 'ALEX EPSTEIN · SUBSTACK · JUL 2026', 'gold'],
  ['5.08', '', ''],
  ['5.13', 'YE · TOL · WANG · ARXIV · AUG 2026 · NOT PEER-REVIEWED', 'steel'],
  ['5.16', '', ''],
  ['5.18', 'IMF · FOSSIL FUEL SUBSIDIES · 2025 UPDATE', 'steel'],
  ['5.20', '', ''],
  ['6.02', 'REUTERS · OCT 2025', 'gold'],
  ['6.04', 'REUTERS · OCT 2025 · ALL OF PAKISTAN', 'steel'],
  ['6.05', '', ''],
  ['6.07', 'REUTERS · OCT 2025', 'steel'],
  ['6.09', '', ''],
  ['7.02', 'IUCN RED LIST · OCT 2025', 'steel'],
  ['7.04', '', ''],
  ['7.09', 'EUROPEAN COMMISSION · SEP 2026', 'steel'],
  ['7.10', '', ''],
  ['7.14', 'UNEP · EMISSIONS GAP REPORT 2026 · PATHWAY', 'steel'],
  ['7.19', '', ''],
  ['7.25', 'HANNAH RITCHIE · MAY 2025', 'gold'],
  ['C2', '', ''],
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
