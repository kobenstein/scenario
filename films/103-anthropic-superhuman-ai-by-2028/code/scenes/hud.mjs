// Film 103 · the persistent layer over all shots: the SOURCE TAG top left (what kind of source, whose, when; never a sentence).
//   TAGS: [row id where the tag changes, text, colour key]; '' = no tag from that row on. Rows that are missing in the timing (opt rows) are
//   skipped. Colour keys: gold (dated fact / place) · cream (neutral) · steel (statistics, institutions, outside evaluators) · cyan (the lab's
//   own documents) · scen (a scenario / an estimate).
// The tag hides while an interview clip owns the frame (its own ORIGINAL FOOTAGE tag sits there).
import { P, rgba, span, rise, T, INK, CYAN, STEEL, GOLD } from '../lib/f103_kit.mjs';
import { clipCover } from './clips103.mjs';
export const TAGS = [
  ['H.01', 'ANTHROPIC · RISK UPDATE · 10 DEC 2026', 'cyan'],
  ['H.02', 'SCENARIO · END OF 2028', 'scen'],
  ['H.03', 'THE LAB\'S ESTIMATE · "BETTER THAN EVEN"', 'cyan'],
  ['H.05', '', ''],
  ['H.06', 'ANTHROPIC RISK UPDATE · DEC 2026', 'cyan'],
  ['H.11', '', ''],
  ['H.12', 'ANTHROPIC · RISK UPDATE · 10 DEC 2026', 'cyan'],
  ['1.01', 'PUBLIC: DWARKESH PATEL, 2 DEC 2026 · LAB: 10 DEC 2026', 'gold'],
  ['1.03', 'ANTHROPIC RISK UPDATE · DEC 2026', 'cyan'],
  ['K1i', '', ''],
  ['K1e', 'ANTHROPIC RISK UPDATE · DEC 2026', 'cyan'],
  ['1.09', 'ANTHROPIC RISK UPDATE · DEC 2026', 'cyan'],
  ['1.11', 'ANTHROPIC · CAPABILITY INDEX · DEC 2026', 'cyan'],
  ['1.14', 'ANTHROPIC · RESPONSIBLE SCALING POLICY', 'cyan'],
  ['1.18', 'ECONOMISTS WITH ANTHROPIC · WORKING PAPER 2026-04', 'steel'],
  ['1.23', 'THIS CHANNEL · 18 NOV 2026', 'gold'],
  ['1.25', 'THE LAB\'S ESTIMATE · DEC 2026', 'cyan'],
  ['1.26', '', ''],
  ['1.28', 'S-1 PROSPECTUS · FILED 10 NOV 2026', 'steel'],
  ['1.29', 'ANTHROPIC RISK UPDATE · DEC 2026', 'cyan'],
  ['1.31', 'METR · 5 NOV 2026 · VIA PRESS REPORTS', 'steel'],
  ['1.32', 'ECONOMISTS WITH ANTHROPIC · BACKUP SCENARIO', 'steel'],
  ['1.33', '', ''],
  ['2.02', 'ANTHROPIC · RISK REPORT · DEC 2026', 'cyan'],
  ['2.06', 'ANTHROPIC RISK REPORT · SECTION 5.2.3', 'cyan'],
  ['2.17', '', ''],
  ['2.19', 'ANTHROPIC RISK REPORT · SECTION 5.6', 'cyan'],
  ['2.24', 'ANTHROPIC RISK REPORT · DEC 2026', 'cyan'],
  ['2.34', 'ZVI MOWSHOWITZ · 13 DEC 2026', 'steel'],
  ['2.35', '', ''],
  ['3.02', 'ECONOMISTS WITH ANTHROPIC · WORKING PAPER 2026-04', 'steel'],
  ['3.06', '', ''],
  ['3.09', 'ECONOMISTS WITH ANTHROPIC · WORKING PAPER 2026-04', 'steel'],
  ['3.11', '', ''],
  ['3.12', 'ANTHROPIC RISK UPDATE · DEC 2026', 'cyan'],
  ['3.13', '', ''],
  ['K2e', 'TIME · INTERVIEW · DEC 2026', 'gold'],
  ['3.14', '', ''],
  ['3.16', 'ANTHROPIC RISK UPDATE · DEC 2026', 'cyan'],
  ['3.17', '', ''],
  ['3.22', 'DARIO AMODEI · ESSAY · 30 NOV 2026', 'gold'],
  ['3.24', 'ANTHROPIC RISK UPDATE · DEC 2026', 'cyan'],
  ['3.25', 'ECONOMISTS WITH ANTHROPIC · WORKING PAPER 2026-04', 'steel'],
  ['3.26', '', ''],
  ['3.27', 'MICROSOFT · 8 DEC 2026', 'steel'],
  ['3.28', '', ''],
  ['3.30', 'ANTHROPIC · 10 DEC 2026', 'cyan'],
  ['3.31', '', ''],
  ['K3e', 'DWARKESH PATEL · ESSAY · 2 DEC 2026', 'gold'],
  ['3.33', '', ''],
  ['3.37', 'DARIO AMODEI · ESSAY · 30 NOV 2026', 'gold'],
  ['3.38', '', ''],
  ['4.04', 'ECONOMISTS WITH ANTHROPIC · WORKING PAPER 2026-04', 'steel'],
  ['4.05', '', ''],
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
