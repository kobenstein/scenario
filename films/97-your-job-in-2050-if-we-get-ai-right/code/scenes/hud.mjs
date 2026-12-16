// Film 97 · the persistent layer over all shots: (1) the TAG top left (where / when / what kind of source), (2) THE TIMESHEET CLOCK top right
// (a mini timesheet: its four lines fill as the film wins them; it is the film's clock, docs/MOTION.md §5).
//   TAGS:   [row id where the tag changes, text, colour key]; '' = no tag from that row on. A date, a place or the kind of source, never a
//           sentence. Evidence from today always carries its date (BELGIUM · ACERTA · 31 MAR 2025). Colour keys: gold (dated fact / place),
//           cream (neutral), steel (statistics / institutions), cyan (A.I. companies), scen (a scenario: SCENARIO · 2050).
//           Builders ADD lines for their rows, in film order, under their comment. Nothing else in this file is theirs.
//   SHEET:  OWNED BY THE LEAD (complete for the whole film). SHOW = [row, show 0|1, offset s]: rises / sinks over .5 s from row start + offset.
//           FILL = the row where line n is won (the big sheet in the picture fills; the clock follows). CUR = the chapter being told (its line
//           pulses). BOX = [row, 0 | 1 (pale YOUR CHOICE: a scenario) | 2 (full), offset]. The clock hides during the interview clips.
import { P, rgba, span, rise, T, INK, CYAN, STEEL, GOLD, clamp, hudSheet } from '../lib/f97_kit.mjs';
import { clipCover } from './clips97.mjs';
export const TAGS = [
  ['H.01', '', ''],
  ['H.02', 'SCENARIO · 2050 · MONDAY MORNING', 'scen'],
  ['T.01', 'TODAY · 2026', 'cream'],
  ['T.12', '', ''],
  // B1 (c02-c04): add your tags below, in film order (e.g. ['1.03', 'BELGIUM · LAW SINCE NOV 2022', 'gold'])
  ['M.01', 'WASHINGTON · 19 NOV 2025', 'gold'],
  ['M.04', '', ''],
  ['M.07', 'SCENARIO · 2050', 'scen'],
  ['M.08', '', ''],
  ['S.02', 'SCENARIO · 2050 · YOUR TIMESHEET', 'scen'],
  ['S.06', 'TODAY · 2026', 'cream'],
  ['1.01', '', ''],
  ['1.03', 'BELGIUM · LAW SINCE NOV 2022', 'gold'],
  ['1.04', 'BELGIUM · ACERTA · 31 MAR 2025', 'steel'],
  ['1.06', 'ACTIVTRAK · APR–SEP 2026', 'steel'],
  ['1.07', 'DENMARK · HUMLUM & VESTERGAARD · 2025/26', 'steel'],
  ['1.10', '', ''],
  ['1.11', 'NATURE HUMAN BEHAVIOUR · JUL 2025', 'steel'],
  ['C3', '', ''],
  ['1.15', 'MEXICO · CONSTITUTION · 3 MAR 2026', 'gold'],
  ['1.17', 'OPENAI · PROPOSAL · APR 2026', 'cyan'],
  ['1.21', '', ''],
  ['1.22', 'SCENARIO · 2050 · YOUR TIMESHEET', 'scen'],
  ['1.25', 'SCENARIO · 2050 · THURSDAY EVENING', 'scen'],
  ['1.26', '', ''],
  // B2 (c05-c07)
  ['2.01', '', ''],
  ['2.02', 'SCENARIO · ON THE WAY TO 2050', 'scen'],
  ['2.06', 'EUROPE · OECD · DATA 2023', 'steel'],
  ['2.08', '', ''],
  ['2.10', 'SINGAPORE · SKILLSFUTURE · SINCE MAR 2025', 'gold'],
  ['2.14', 'UNITED STATES · BLS PROJECTION 2025–35', 'steel'],
  ['2.15', 'SCENARIO · 2050', 'scen'],
  ['2.16', '', ''],
  ['3.07', 'GERMANY · HYMER · MITBESTIMMUNG 05/2025', 'gold'],
  ['3.11', 'U.S. EAST COAST · ILA CONTRACT · FEB 2025', 'gold'],
  ['3.14', '', ''],
  ['3.15', 'SCENARIO · 2050', 'scen'],
  ['3.16', '', ''],
  ['4.05', 'TODAY · 2026', 'cream'],
  ['4.07', '', ''],
  ['4.08', 'SCENARIO · 2050', 'scen'],
  ['4.10', '', ''],
  ['4.11', 'SCENARIO · 2050 · YOUR TIMESHEET', 'scen'],
  ['4.12', '', ''],
  // B3 (c08-c10)
  ['D.01', '', ''],
  ['D.05', 'SCENARIO · 2050', 'scen'],
  ['P.01', 'TODAY · 2026', 'cream'],
  ['W.01', 'MEXICO · CONSTITUTION · 3 MAR 2026', 'gold'],
  ['W.02', 'SCENARIO · ONE POSSIBLE PATH', 'scen'],
  ['W.06', 'SCENARIO · 2050', 'scen'],
  ['N.01', 'TODAY · 2026', 'cream'],
  ['N.03', 'GERMANY · HYMER · A.I. AGREEMENT 2025', 'gold'],
  ['N.05', 'TODAY · 2026', 'cream'],
  ['E.01', 'SCENARIO · 2050', 'scen'],
  ['E.04', '', ''],
  ['E.12', 'SCENARIO · 2050 · MONDAY MORNING', 'scen'],
  ['E.16', '', ''],
];
export const SHOW = [
  ['H.01', 0, 0],
  ['S.07', 1, 1.6],   // the big sheet shrinks into the corner during S.07 (B1 times the shrink to land here)
  ['1.22', 0, -.25], ['1.24', 1, .6],    // line-fill shots show the big sheet: the clock steps aside
  ['2.16', 0, -.25], ['2.17', 1, .4],
  ['3.16', 0, -.25], ['4.05', 1, .4],    // 4.01-4.04 still on the big sheet
  ['4.10', 0, -.25], ['D.04', 1, .3],    // line 4, leitbild 3, the question, Sandel (C5 hides it anyway)
  ['W.05', 0, -.25], ['N.01', 1, .3],    // the box glows full in the picture
  ['E.01', 0, -.25],                     // leitbild 4 to the end
];
export const FILL = ['1.22', '2.16', '3.16', '4.10'];
export const CUR = [['H.01', 0], ['1.01', 1], ['2.01', 2], ['3.01', 3], ['4.07', 4], ['D.01', 0]];
export const BOX = [['H.01', 0, 0], ['4.11', 1, 1.5], ['W.05', 2, .8]];
const COL = { gold: P.halo0, cream: P.cream, steel: STEEL.lit, cyan: CYAN.body, sub: INK.sub, scen: GOLD.lit };
const at = (id, R) => (id === 'H.01' ? 0 : R[id]);
const sorted = (list, R) => list.filter(([id]) => R[id] != null || id === 'H.01').map((r) => [at(r[0], R), ...r.slice(1)]).sort((a, b) => a[0] - b[0]);
// sheetAt(t, R): the clock's state at t { show, fill [4], cur, box }. Scenes may read it (a big sheet in the picture that must match the clock).
export function sheetAt(t, R) {
  let show = 0; for (const [t0, v, off] of sorted(SHOW, R)) { const k = span(t, t0 + off - .25, t0 + off + .25); show = show + (v - show) * k; }
  const fill = FILL.map((id) => (R[id] == null ? 0 : span(t, R[id] + .3, R[id] + 1.5)));
  let cur = 0; for (const [t0, n] of sorted(CUR, R)) if (t >= t0 - .1) cur = n;
  let box = 0; for (const [t0, v, off] of sorted(BOX, R)) { const k = span(t, t0 + off, t0 + off + .9); box = box + (v - box) * k; }
  return { show, fill, cur, box };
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
  // (2) the timesheet clock
  const st = sheetAt(t, R); if (st.show <= 0.001) return;
  hudSheet(ctx, t, { show: clamp(st.show), fill: st.fill, cur: st.cur, box: st.box });
}
