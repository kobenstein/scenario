// Film 90 · the TAG top left (persistent layer over all shots): where / when / what kind of source. ELECTION DAY · YOUR TOWN, U.S. SENATE ·
// DEC 2, 2026, MON · NOV 30 … Builders ADD lines for their rows here (id of the row where the tag changes, text, colour key); '' = no tag
// from that row on. Keep it short: a date, a place or the kind of source, never a sentence. Colour keys: gold (dated fact / place),
// cream (neutral), steel (institution), cyan (labs / machines), amber · cyan · steel also mark the three brakes in Act 3a.
import { P, rgba, span, rise, T, INK, CYAN, STEEL, AMBER, GOLD } from '../lib/f90_kit.mjs';
export const TAGS = [
  ['H.01', 'ELECTION DAY · YOUR TOWN', 'gold'],
  ['H.07', '', ''],
  ['H.08', 'LOCAL VOTES ON DATA CENTERS · 2026', 'gold'],
  ['H.10', '', ''],
  ['H.11', 'U.S. SENATE · DEC 2, 2026', 'steel'],
  ['H.12', 'THAT WEEK · NOV 30 – DEC 2', 'gold'],
  ['1.01', '', ''],
  // B1 (c02-c04): add your tags below, in film order
  ['1.02', 'TRENTON, OHIO', 'gold'],
  ['1.12', 'POLLS · FALL 2026', 'gold'],
  ['1.16', '', ''],
  ['1.17', 'CLARKSVILLE, ARKANSAS · DEC 1', 'gold'],
  ['1.19', 'ELECTION DAY · YOUR TOWN', 'gold'],
  ['1.22', 'THAT SAME WEEK', 'gold'],
  ['2.01', 'MON · NOV 30', 'gold'],
  ['2.12', 'TUE · DEC 1', 'gold'],
  ['2.15', 'WED · DEC 2', 'gold'],
  ['2.16', 'U.S. SENATE · DEC 2, 2026', 'steel'],
  ['2.24', 'A SECOND LOOK', 'cream'],
  ['2.29', 'THE WHITE HOUSE', 'steel'],
  ['2.31', '', ''],
  ['2.33', 'AXIOS · DEC 2, 2026', 'gold'],
  ['2.34', '', ''],
  // B2 (c05-c07)
  ['3.01', 'ANTHROPIC · JUNE 4, 2026', 'cyan'],
  ['3.04', 'INCIDENT REPORT · JULY 30, 2026', 'cyan'],
  ['3.11', 'OPENAI · REPORTED JULY 21, 2026', 'cyan'],
  ['3.12', '', ''],
  ['4.01', 'U.S. SENATE · DEC 2, 2026', 'steel'],
  ['4.02', 'X · NOV 30, 2026', 'cream'],
  ['4.05', '', ''],
  ['4.07', 'BRAKE 1 · S.5493', 'amber'],
  ['4.12', 'BRAKE 2 · OPENAI', 'cyan'],
  ['4.15', 'BRAKE 3 · ANTHROPIC', 'steel'],
  ['4.19', 'TECHPOLICY.PRESS · SEPT 17, 2026', 'cream'],
  ['4.20', '', ''],
  ['4.23', 'ANTHROPIC · JUNE 4, 2026', 'cyan'],
  ['4.25', '', ''],
  ['4.27', 'CONGRESS · 2027', 'steel'],
  ['4.31', 'WHITE HOUSE · SEPT 2026', 'steel'],
  ['4.32', 'NEW CONGRESS · JAN 3, 2027', 'steel'],
  ['4.34', '', ''],
  // B3 (c08-c10)
  ['5.01', 'PIQUA, OHIO', 'gold'],
  ['5.04', 'YOUR TOWN', 'gold'],
  ['5.06', '', ''],
  ['5.07', 'TRENTON, OHIO · NOV 12, 2026', 'gold'],
  ['5.08', '', ''],
  ['5.09', 'U.S. SENATE · JULY 2025', 'steel'],
  ['5.10', 'YOUR STATE', 'gold'],
  ['5.11', 'NEW YORK · FROM JAN 1, 2027', 'steel'],
  ['5.12', 'YOUR STATE', 'gold'],
  ['5.13', 'WASHINGTON', 'steel'],
  ['5.14', 'U.S. SENATE · NOV 2026', 'steel'],
  ['5.17', '', ''],
  ['5.18', 'TRUTH SOCIAL · AUG 31, 2026', 'cream'],
  ['5.19', '', ''],
  ['5.21', 'YOUR REPRESENTATIVE', 'gold'],
  ['E.01', '', ''],
  ['E.05', 'OPENAI · NOV 30, 2026', 'cyan'],
  ['E.06', 'UN SECURITY COUNCIL · SEPT 2026', 'steel'],
  ['E.07', 'X · NOV 30, 2026', 'cream'],
  ['E.08', '', ''],
];
const COL = { gold: P.halo0, cream: P.cream, steel: STEEL.lit, cyan: CYAN.body, amber: AMBER.base, sub: INK.sub };
export function drawHud(ctx, t, Tm, R) {
  const list = TAGS.filter(([id]) => R[id] != null).map(([id, s, c]) => [id === 'H.01' ? 0 : R[id], s, c]).sort((a, b) => a[0] - b[0]);
  const inClip = Object.values(Tm.clips || {}).some((c) => t > c.start - .5 && t < c.end + .5);   // the clip plate's name line owns the top during a clip
  if (inClip) return;
  let i = -1; for (let k = 0; k < list.length; k++) if (t >= list[k][0] - .12) i = k; if (i < 0) return;
  const [t0, s, c] = list[i], u = span(t, t0 - .12, t0 + .33), prev = i > 0 ? list[i - 1] : null;
  ctx.save(); ctx.beginPath(); ctx.rect(60, 44, 900, 44); ctx.clip();
  const one = (txt, col, k, dy) => { if (!txt || k <= 0) return; ctx.save(); ctx.globalAlpha = k; ctx.fillStyle = COL[col] || P.cream; ctx.fillRect(84, 54 + dy, 6, 24); T(ctx, txt, 104, 75 + dy, { size: 22, weight: 600, col: COL[col] || P.cream, spacing: .16 }); ctx.restore(); };
  if (prev && u < 1) one(prev[1], prev[2], 1 - u, -44 * rise(u));
  one(s, c, i === 0 ? span(t, .15, .6) : u, 44 * (1 - rise(i === 0 ? 1 : u)));
  ctx.restore();
}
