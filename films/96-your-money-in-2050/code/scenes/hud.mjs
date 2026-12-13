// Film 96 · the TAG top left (persistent layer over all shots): WHEN and WHERE FROM (date, source, place, scenario) of the picture, so every
// number carries its date twice (tag + source line). Builders ADD lines for their rows here (id of the row where the tag changes, text,
// colour key); '' = no tag from that row on (during a clip slot the tag steps aside by itself; set the tag of the row AFTER the clip again). Keep it short: date or kind of source,
// never a sentence. Colours: gold = official data / documents, cream = a place or a time (TODAY, MARICÁ, BRAZIL), sub = scenario / how it
// works (SCENARIO · 2050, ILLUSTRATION).
import { W, H, P, rgba, span, rise, T, CRIM, INK, capsW } from '../lib/f96_kit.mjs';
export const TAGS = [
  ['H.01', 'SCENARIO · 2050 · IF WE GET A.I. RIGHT', 'sub'],
  ['H.03', 'SCENARIO · MARCH 2050', 'sub'],
  ['H.11', 'TODAY', 'cream'],
  ['H.12', 'RAND · 31 AUG 2026', 'gold'],
  ['H.14', 'TODAY', 'cream'],
  ['H.15', 'U.S. LAW · 2025', 'gold'],
  ['H.17', '', ''],
  ['H.18', 'SCENARIO · 2050', 'sub'],
  // B1 (c02-c04): add your tags below, in film order (e.g. ['A.01', 'SCENARIO · THE GOOD VERSION', 'sub'], ['A.02', 'TODAY', 'cream'], ['C4b', '', ''])
  ['A.01', 'SCENARIO · THE GOOD VERSION', 'sub'],
  ['A.02', 'TODAY', 'cream'],
  ['A.03', 'RAND · 31 AUG 2026', 'gold'],
  ['A.04', 'RAND SIMULATION · 25 AUG 2026', 'gold'],
  ['A.05', 'CRS · 18 NOV 2026', 'gold'],
  ['A.06', 'SCENARIO · 2050', 'sub'],
  ['B.03', 'TODAY · USA', 'cream'],
  ['B.04', 'WHITE HOUSE · 1 DEC 2026', 'gold'],
  ['B.05', 'U.S. LAW · 2025', 'gold'],
  ['B.06', 'ILLUSTRATION · 5 % A YEAR AFTER INFLATION', 'sub'],
  ['B.09', 'SCENARIO · 2050', 'sub'],
  ['B.12', 'ILLUSTRATION · +0.5 POINT A YEAR', 'sub'],
  ['C.01', 'MARICÁ, BRAZIL · TODAY', 'cream'],
  ['C.03', 'PREFEITURA DE MARICÁ · NOV 2026', 'gold'],
  ['C.07', 'SCENARIO · 2050', 'sub'],
  ['C.08', 'YOUR SHARE · WHAT COULD FILL IT?', 'sub'],
  ['C.11', 'INTEL · AUG 2025', 'gold'],
  ['C.12', 'TAX BREAKS · 2025-2026', 'gold'],
  ['C.13', 'HOW IT COULD WORK', 'sub'],
  ['C.16', 'FORTUNE · 29 MAR 2026', 'gold'],
  ['C.20', 'HOW IT COULD WORK', 'sub'],
  ['C.22', 'BRIDGEWATER · 4 AUG 2026', 'gold'],
  // B2 (c05-c07)
  ['D.01', 'THE OBJECTION', 'cream'],
  ['D.02', 'X POST · 5 JUN 2026', 'gold'],
  ['D.03', 'U.S. SENATE · S. 4825 · 18 JUN 2026', 'gold'],
  ['C4a', '', ''],
  ['D.05', 'HOW A SHARE COULD WORK', 'sub'],
  ['D.14', 'SCENARIO · 2050', 'sub'],
  ['E.03', 'FRANCE · FACK, 2006', 'gold'],
  ['E.04', 'SCENARIO · 2050', 'sub'],
  ['E.06', 'KENYA · EGGER ET AL., NOV 2022', 'gold'],
  ['E.09', 'HOW RENT CAN STAY SMALL', 'sub'],
  ['E.11', 'DENMARK · DANMARKS STATISTIK, DEC 2025', 'gold'],
  ['E.13', 'SWITZERLAND · EGK / BAFU, 2026', 'gold'],
  ['E.16', 'SCENARIO · 2050', 'sub'],
  ['F.03', 'TODAY', 'cream'],
  ['F.04', 'ALASKA · SEP 2026', 'gold'],
  ['F.05', 'NORWAY · FINANS NORGE, 7 OCT 2026', 'gold'],
  ['C2b', '', ''],
  ['F.08', 'SCENARIO · 2050', 'sub'],
  // B3 (c08-c10)
  ['F.10', 'TAX FOUNDATION · FORTUNE · 5 JUN 2026', 'gold'],
  ['F.11', 'SCENARIO · IF WE GET A.I. RIGHT', 'sub'],
  ['F.16', 'SCENARIO · MARCH 2050', 'sub'],
  ['G.01', 'SCENARIO · IF WE NEVER DECIDE', 'sub'],
  ['G.05', 'SCENARIO · THE GOOD VERSION', 'sub'],
  ['G.10', 'TODAY', 'cream'],
  ['G.12', 'LATER', 'cream'],
  ['G.13', 'NORWAY · NBIM · 10 JUN 2026', 'gold'],
  ['C2c', '', ''],
  ['G.14', 'THREE ASKS', 'sub'],
  ['T.01', 'THE NEXT 12 MONTHS', 'cream'],
  ['T.03', 'CNBC · 1 DEC 2026', 'gold'],
  ['T.05', 'YOUR AREA · TODAY', 'cream'],
  ['T.08', 'U.S. CONGRESS · 2026', 'gold'],
  ['T.10', 'SCENARIO · 2050', 'sub'],
  ['T.13', 'THE GOOD TAKEOFF', 'cream'],
  ['T.19', 'SCENARIO · MARCH 2050', 'sub'],
];
const COL = { crim: CRIM.hot, cream: P.cream, gold: P.halo0, sub: INK.sub };
export function drawHud(ctx, t, Tm, R) {
  const list = TAGS.filter(([id]) => R[id] != null).map(([id, s, c]) => [id === 'H.01' ? 0 : R[id], s, c]).sort((a, b) => a[0] - b[0]);
  let i = -1; for (let k = 0; k < list.length; k++) if (t >= list[k][0] - .12) i = k; if (i < 0) return;
  const [t0, s, c] = list[i], u = span(t, t0 - .12, t0 + .33), prev = i > 0 ? list[i - 1] : null;
  // during a clip slot the tag steps aside automatically (the clip's name sits top left), fading out/in over .3 s
  let off = 0; for (const c of Object.values(Tm.clips || {})) off = Math.max(off, span(t, c.start - .5, c.start - .2) * (1 - span(t, c.end + .1, c.end + .4)));
  if (off >= 1) return;
  ctx.save(); ctx.globalAlpha *= 1 - off; ctx.beginPath(); ctx.rect(60, 44, 900, 44); ctx.clip();
  const one = (txt, col, k, dy) => { if (!txt || k <= 0) return; ctx.save(); ctx.globalAlpha = k; ctx.fillStyle = COL[col] || P.cream; ctx.fillRect(84, 54 + dy, 6, 24); T(ctx, txt, 104, 75 + dy, { size: 22, weight: 600, col: COL[col] || P.cream, spacing: .16 }); ctx.restore(); };
  if (prev && u < 1) one(prev[1], prev[2], 1 - u, -44 * rise(u));     // the old tag rolls up and out
  one(s, c, i === 0 ? span(t, .15, .6) : u, 44 * (1 - rise(i === 0 ? 1 : u)));
  ctx.restore();
}
