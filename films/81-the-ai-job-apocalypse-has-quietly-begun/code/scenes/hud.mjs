// Film 81 · the persistent layer over all shots: (1) the TAG top left (where / when / what kind of source), (2) THE DOOR COUNTER top right
// (the film's clock: three small doors and their state). Builders ADD lines for their rows here, in film order, under their comment:
//   TAGS:    [row id where the tag changes, text, colour key]; '' = no tag from that row on. A date, a place or the kind of source, never a
//            sentence. Colour keys: gold (dated fact / place), cream (neutral), steel (statistics / institutions), cyan (AI companies),
//            amber (door 3), door1 / door2 / door3 (the chapter's colour).
//   COUNTER: [row id, show 0|1, cur (door in focus 0..2, -1 none), [state of door 1, 2, 3]] with a state = '' (neutral) | 'closing' | 'closed' |
//            'heavy' | 'open' | 'opening'. The counter hides by itself during clips; it is hidden (show 0) on the leitbild anchors, the
//            chapter cards (the card IS the door then), subscribe and the end.
import { P, rgba, span, rise, T, INK, CYAN, STEEL, AMBER, GOLD, DOORS, doorCounter, clamp } from '../lib/f81_kit.mjs';
export const TAGS = [
  ['H.01', '', ''],
  ['H.02', 'U.S. JOB MARKET · FALL 2026', 'steel'],
  ['H.05', '', ''],
  ['H.10', 'ADP PAYROLL DATA · AGES 22–25', 'steel'],
  ['H.12', '', ''],
  ['H.17', 'THREE DOORS', 'gold'],
  ['1.01', '', ''],
  // B1 (c02-c04): add your tags below, in film order
  ['1.02', 'DOOR 1 · THE WAY IN', 'door1'],
  ['1.09', 'STANFORD DIGITAL ECONOMY LAB · AUG 2026', 'steel'],
  ['1.14', 'DOOR 1 · THE WAY IN', 'door1'],
  ['1.16', 'ADP PAYROLL DATA · OCT 2026', 'steel'],
  ['1.18', 'DOOR 1 · THE WAY IN', 'door1'],
  ['1.21', 'U.S. JOB MARKET · NOV 2026', 'steel'],
  ['2.01', '', ''],
  ['2.03', 'DOOR 2 · THE JOB OPENING', 'door2'],
  ['2.10', 'BLS JOLTS · OCT 2026', 'steel'],
  ['2.11', 'META · APRIL 23, 2026', 'gold'],
  ['2.13', 'DOOR 2 · THE JOB OPENING', 'door2'],
  ['2.15', 'META · APRIL 23, 2026', 'gold'],
  ['2.18', 'SERVICENOW · APRIL 2026', 'cyan'],
  ['2.20', 'DOOR 2 · THE JOB OPENING', 'door2'],
  ['2.22', 'NEW YORK FED · SEPT 2026', 'steel'],
  ['2.27', 'DOOR 2 · THE JOB OPENING', 'door2'],
  ['2.28', '', ''],
  // B2 (c05-c07)
  ['3.01', '', ''],
  ['3.03', 'THE WAY BACK · AN EXAMPLE', 'door3'],
  ['3.10', 'GOLDMAN SACHS NOTE · OCT 29, 2026', 'steel'],
  ['3.13', 'BLS · NOV 2026', 'steel'],
  ['3.15', 'HIRING SOFTWARE', 'cyan'],
  ['3.17', 'A LAWSUIT · CLAIM, NO RULING', 'gold'],
  ['3.19', 'THREE DOORS', 'gold'],
  ['3.21', 'THE COUNTER-ARGUMENTS', 'cream'],
  ['3.26', 'U.S. JOB MARKET · NOV 2026', 'steel'],
  ['3.28', '', ''],
  ['3.32', 'ADP PAYROLL DATA · AGES 22–25', 'steel'],
  ['3.33', '', ''],
  ['3.36', 'THREE DOORS', 'gold'],
  ['4.01', '', ''],
  ['4.05', 'AXIOS · MAY 28, 2025', 'gold'],
  ['4.09', '', ''],
  ['4.10', 'GOLDMAN SACHS · OCT 2026', 'steel'],
  ['4.11', '', ''],
  // B3 (c08-c10)
  ['5.01', '', ''],
  ['5.02', 'IBM · FEB 2026', 'gold'],
  ['5.07', '', ''],
  ['5.10', 'AMAZON · AWS', 'cyan'],
  ['5.13', 'AMAZON · 2026 PLAN', 'gold'],
  ['5.14', '', ''],
  ['5.16', 'NEW YORK FED · SEPT 2026', 'steel'],
  ['5.18', '', ''],
  ['5.19', 'NBER EXPERIMENT · ARGENTINA', 'steel'],
  ['5.22', '', ''],
  ['E.04', 'THREE DOORS', 'gold'],
  ['E.08', '', ''],
];
export const COUNTER = [
  ['H.01', 0, -1, ['', '', '']],
  ['H.17', 1, -1, ['', '', '']],
  ['H.18', 1, 0, ['', '', '']],
  ['H.19', 1, 1, ['', '', '']],
  ['H.20', 1, 2, ['', '', '']],
  ['1.01', 0, 0, ['', '', '']],
  ['1.02', 1, 0, ['', '', '']],
  // B1: 1.20 door 1 'closing' … 2.01 card (show 0) … 2.03 show 1, cur 1 … 2.27 door 2 'closed'
  ['1.20', 1, 0, ['closing', '', '']],
  ['2.01', 0, 1, ['closing', '', '']],
  ['2.03', 1, 1, ['closing', '', '']],
  ['2.27', 1, 1, ['closing', 'closed', '']],
  // B2: 3.01 card (show 0) … 3.03 show 1, cur 2 … 3.20 door 3 'heavy' … 3.28 anchor (show 0) … 3.33 show 1 … 4.01 show 0 (subscribe, 2030, anchor)
  ['3.01', 0, 2, ['closing', 'closed', '']],
  ['3.03', 1, 2, ['closing', 'closed', '']],
  ['3.20', 1, 2, ['closing', 'closed', 'heavy']],
  ['3.28', 0, -1, ['closing', 'closed', 'heavy']],
  ['3.33', 1, -1, ['closing', 'closed', 'heavy']],
  ['4.01', 0, -1, ['closing', 'closed', 'heavy']],
  // B3: 5.01 card (show 0) … 5.03 show 1 … 5.07 door 3 'open' … 5.18 door 2 'opening' … E.04 show 1 … E.08 show 0
  ['5.01', 0, -1, ['closed', 'closed', 'heavy']],
  ['5.03', 1, 2, ['closed', 'closed', 'heavy']],
  ['5.07', 1, 2, ['closed', 'closed', 'open']],
  ['5.09', 1, 0, ['opening', 'closed', 'open']],
  ['5.10', 1, -1, ['opening', 'closed', 'open']],
  ['5.18', 1, 1, ['opening', 'opening', 'open']],
  ['5.19', 1, -1, ['opening', 'opening', 'open']],
  ['5.26', 0, -1, ['opening', 'opening', 'open']],
  ['E.04', 1, -1, ['opening', 'opening', 'open']],
  ['E.05', 1, 0, ['open', 'opening', 'open']],
  ['E.06', 1, 2, ['open', 'opening', 'open']],
  ['E.07', 1, 1, ['open', 'open', 'open']],
  ['E.08', 0, -1, ['open', 'open', 'open']],
];
const LABEL = { '': '', closing: 'CLOSING', closed: 'CLOSED', heavy: 'HEAVY', open: 'OPEN', opening: 'CAN OPEN' };
const ST = { '': {}, closing: { shut: .6, lit: .5 }, closed: { shut: 1, lit: .3 }, heavy: { heavy: 1, lit: .7 }, open: { open: 1, lit: 1 }, opening: { open: .45, lit: .9 } };
const COL = { gold: P.halo0, cream: P.cream, steel: STEEL.lit, cyan: CYAN.body, amber: AMBER.base, sub: INK.sub, door1: DOORS[0].col, door2: DOORS[1].col, door3: DOORS[2].col };
const sorted = (list, R) => list.filter(([id]) => R[id] != null).map((r) => [r[0] === 'H.01' ? 0 : R[r[0]], ...r.slice(1)]).sort((a, b) => a[0] - b[0]);
export function drawHud(ctx, t, Tm, R) {
  const inClip = Object.values(Tm.clips || {}).some((c) => t > c.start - .5 && t < c.end + .5);   // the clip plate's name line owns the top during a clip
  if (inClip) return;
  // (1) the tag
  const list = sorted(TAGS, R);
  let i = -1; for (let k = 0; k < list.length; k++) if (t >= list[k][0] - .12) i = k;
  if (i >= 0) {
    const [t0, s, c] = list[i], u = span(t, t0 - .12, t0 + .33), prev = i > 0 ? list[i - 1] : null;
    ctx.save(); ctx.beginPath(); ctx.rect(60, 44, 900, 44); ctx.clip();
    const one = (txt, col, k, dy) => { if (!txt || k <= 0) return; ctx.save(); ctx.globalAlpha = k; ctx.fillStyle = COL[col] || P.cream; ctx.fillRect(84, 54 + dy, 6, 24); T(ctx, txt, 104, 75 + dy, { size: 22, weight: 600, col: COL[col] || P.cream, spacing: .16 }); ctx.restore(); };
    if (prev && u < 1) one(prev[1], prev[2], 1 - u, -44 * rise(u));
    one(s, c, u, 44 * (1 - rise(u)));
    ctx.restore();
  }
  // (2) the door counter: state changes ease in over .5 s; show / hide rises and sinks
  const cl = sorted(COUNTER, R); let j = -1; for (let k = 0; k < cl.length; k++) if (t >= cl[k][0] - .2) j = k; if (j < 0) return;
  const cur = cl[j], prevC = j > 0 ? cl[j - 1] : cur, u = span(t, cur[0] - .2, cur[0] + .45);
  const show = prevC[1] + (cur[1] - prevC[1]) * u; if (show <= 0) return;
  const st = [0, 1, 2].map((d) => { const A = ST[prevC[3][d]] || {}, Bq = ST[cur[3][d]] || {}, m = (k, def) => (A[k] ?? def) + ((Bq[k] ?? def) - (A[k] ?? def)) * u;
    return { lit: m('lit', d === cur[2] ? 1 : .35), open: m('open', 0), shut: m('shut', 0), heavy: m('heavy', 0), label: LABEL[(u > .5 ? cur : prevC)[3][d]] }; });
  doorCounter(ctx, t, { st, cur: cur[2], u: clamp(show) });
}
