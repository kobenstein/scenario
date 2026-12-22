// Film 115 · the persistent layer over all shots: the SOURCE TAG top left (what kind of source, whose, when; never a sentence) and the
// LOCK HUD top right (LOCK n OF 4: four small padlocks, the open ones gold; acts 1-4, and again from 6.27: LOCK 4 OF 4 · HALF TURNED).
//   TAGS: [row id where the tag changes, text, colour key]; '' = no tag from that row on. Rows that are missing in the timing (opt rows) are
//   skipped. Colour keys: gold (dated fact / place) · cream (neutral) · steel (statistics, institutions, outside evaluators) · cyan (the lab's
//   own documents) · scen (a scenario / an estimate).
// The tag hides while an interview clip owns the frame (its own ORIGINAL FOOTAGE tag sits there).
import { P, rgba, span, rise, clamp, T, caps, INK, CYAN, STEEL, GOLD, AMBER, padlock } from '../lib/f115_kit.mjs';
import { clipCover } from './clips115.mjs';
export const TAGS = [
  ['H.01', 'ANTHROPIC · CLAUDE CONJECTURES · 17 DEC 2026', 'cyan'],
  ['H.04', 'ANTHROPIC · MODEL 7 · NOT RELEASED', 'cyan'],
  ['H.07', 'ANTHROPIC PAPER · FIG. 4G · SIMPLIFIED', 'cyan'],
  ['H.14', '', ''],
  ['H.15', 'ANTHROPIC · 17 DEC 2026', 'cyan'],
  ['H.22', '', ''],
  ['H.23', 'SCIENTIFIC AMERICAN · 14 OCT 2026', 'gold'],
  ['H.30', '', ''],
  ['1.04', 'SCIENTIFIC AMERICAN · 14 OCT 2026', 'gold'],
  ['1.19', '', ''],
  ['1.20', 'SCIENTIFIC AMERICAN · 14 OCT 2026', 'gold'],
  ['1.25', '', ''],
  ['1.35', 'ARXIV · 7 DEC 2026', 'steel'],
  ['1.43', 'QUANTA MAGAZINE · 3 AUG 2026', 'gold'],
  ['1.49', '', ''],
  ['1.50', 'SCIENTIFIC AMERICAN · 19 NOV 2026', 'gold'],
  ['1.58', '', ''],
  ['2.05', 'ANTHROPIC PODCAST · 11 DEC 2026', 'cyan'],
  ['2.08', '', ''],
  ['2.11', 'ANTHROPIC · 17 DEC 2026', 'cyan'],
  ['2.26', 'ANTHROPIC PODCAST · 17 DEC 2026', 'cyan'],
  ['2.28', 'ANTHROPIC · THE COMPANY’S OWN NUMBERS', 'cyan'],
  ['2.32', '', ''],
  ['2.36', 'ANTHROPIC PAPER · 17 DEC 2026', 'cyan'],
  ['2.37', '', ''],
  ['2.38', 'ANTHROPIC PAPER · FIG. 4G · SIMPLIFIED', 'cyan'],
  ['2.49', 'AI POLICY PERSPECTIVES · 15 JUL 2026', 'steel'],
  ['2.55', 'ANTHROPIC PAPER · 17 DEC 2026', 'cyan'],
  ['2.56', '', ''],
  ['2.59', 'MATHEMATICS · OCTOBER 2026', 'gold'],
  ['2.61', 'NUMBERPHILE · OCT 2026', 'gold'],
  ['2.63', '', ''],
  ['2.68', 'ANTHROPIC · 17 DEC 2026', 'cyan'],
  ['2.69', '', ''],
  ['3.06', 'ANTHROPIC · 17 DEC 2026', 'cyan'],
  ['3.09', '', ''],
  ['3.12', 'ANTHROPIC PAPER · 17 DEC 2026 · UNTESTED UNLESS MARKED', 'cyan'],
  ['3.46', '', ''],
  ['3.57', 'ANTHROPIC PAPER · 17 DEC 2026', 'cyan'],
  ['3.66', 'ANTHROPIC PODCAST · 11 DEC 2026', 'cyan'],
  ['3.68', 'ANTHROPIC PAPER · 17 DEC 2026', 'cyan'],
  ['3.74', '', ''],
  ['4.11', 'ANTHROPIC PODCAST · 17 DEC 2026', 'cyan'],
  ['4.15', 'ANTHROPIC PAPER · 17 DEC 2026', 'cyan'],
  ['4.25', '', ''],
  ['4.26', 'WIRED · 17 DEC 2026', 'gold'],
  ['4.28', 'CBS · 13 DEC 2026', 'gold'],
  ['4.30', '', ''],
  ['4.31', 'CNN · 8 OCT 2026', 'gold'],
  ['4.32', 'ANTHROPIC · GRANT TERMS · 17 DEC 2026', 'cyan'],
  ['4.39', '', ''],
  ['5.14', 'ANTHROPIC PAPER · 17 DEC 2026', 'cyan'],
  ['5.15', '', ''],
  ['5.16', 'NUMBERPHILE · OCT 2026', 'gold'],
  ['5.21', '', ''],
  ['5.24', 'GOOGLE.ORG · 17 DEC 2026', 'steel'],
  ['5.27', '', ''],
  ['5.33', 'SCIENTIFIC AMERICAN · 19 NOV 2026', 'gold'],
  ['5.35', '', ''],
  ['5.42', 'WIRED · 17 DEC 2026', 'gold'],
  ['5.43', '', ''],
  ['5.45', 'FORTUNE · 17 DEC 2026', 'gold'],
  ['5.46', '', ''],
  ['6.03', 'NASA · 28 OCT 2026', 'steel'],
  ['6.04', 'ZOONIVERSE', 'steel'],
  ['6.05', '', ''],
  ['6.36', 'CNN · 8 OCT 2026', 'gold'],
  ['6.39', '', ''],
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
  lockHud(ctx, t, R);
  ctx.restore();
}
// the lock HUD: visible from 1.01 to the cut of mid-roll 5 (row 5.01) and from 6.27 to the end screen
function lockHud(ctx, t, R) {
  const g = (id) => R[id] ?? Infinity, f = (a, b) => clamp((t - a + .2) / .6) * (1 - clamp((t - b + .1) / .5));
  // hidden over the leitbild city shots (the curve runs up into the top-right corner)
  const city = [['2.37', '2.38'], ['3.51', '3.54'], ['6.39', '6.47']].reduce((m, [a, b]) => Math.max(m, clamp((t - g(a) + .1) / .5) * (1 - clamp((t - g(b) + .3) / .5))), 0);
  const k = Math.max(f(g('1.01'), g('5.01')), f(g('6.27'), g('END'))) * (1 - city); if (k <= 0) return;
  const n = t < g('2.01') ? 1 : t < g('3.01') ? 2 : t < g('4.01') ? 3 : 4, open = [g('1.59'), g('2.69'), g('3.74')].map((a) => clamp((t - a) / 1.2)), half = clamp((t - g('6.28')) / 1.2);
  ctx.save(); ctx.globalAlpha *= k * .95;
  for (let i = 0; i < 4; i++) padlock(ctx, 1548 + i * 40, 70, 26, t, { open: i < 3 ? open[i] : half * .45, glow: 0, a: i + 1 === n || (i < 3 && open[i] > .5) ? 1 : .45 });
  const txt = half > .5 ? 'LOCK 4 OF 4 · HALF TURNED' : `LOCK ${n} OF 4`;
  caps(ctx, txt, 1836, 120, 1, { size: 17, col: half > .5 ? AMBER.lit : GOLD.lit, align: 'right', spacing: .18 });
  ctx.restore();
}
