// Film 87 · the TAG top left (persistent layer over all shots): WHEN and WHERE FROM (date, source, place) of the picture, so every number
// carries its "as of" twice (tag + source line). Builders ADD lines for their rows here (id of the row where the tag changes, text, colour key);
// '' = no tag from that row on. Keep it short: date or kind of source, never a sentence. Colours: gold = official data / documents,
// cream = a place or a time, sub = how it works (mechanism, no data).
import { W, H, P, rgba, span, rise, T, CRIM, INK, capsW } from '../lib/f87_kit.mjs';
export const TAGS = [
  ['H.01', '', ''],
  ['H.12', 'THIS PAST SUMMER · Q3 2026', 'gold'],
  ['H.13', '', ''],
  ['H.17', 'BLS · Q3 2026 VS. A YEAR EARLIER', 'gold'],
  ['H.18', 'RECENT MONTHS · 2026', 'cream'],
  ['H.20', 'BANK OF AMERICA INSTITUTE · MARCH 2026', 'gold'],
  ['H.21', 'BANK OF AMERICA INSTITUTE · NOVEMBER 2026', 'gold'],
  ['H.22', '', ''],
  // B1 (c02-c04): add your tags below, in film order
  ['A.01', '', ''],
  ['A.03', 'SURVEY · MARCH 2026', 'gold'],
  ['A.04', '', ''],
  ['A.06', 'BLS · Q3 2026', 'gold'],
  ['A.10', '', ''],
  ['A.11', 'NEW YORK FED', 'cream'],
  ['C1', '', ''],
  ['A.13', 'BEA · Q3 2026', 'gold'],
  ['A.15', '', ''],
  ['A.16', 'NEAR RENO, NEVADA', 'cream'],
  ['A.17', 'NEVADA GOED · 2024', 'gold'],
  ['A.20', 'YOUR STREET', 'cream'],
  ['A.21', 'PJM · AMERICA\'S LARGEST GRID', 'gold'],
  ['A.23', 'EEI · NOV 2026', 'gold'],
  ['A.24', '', ''],
  ['A.26', 'SAN FRANCISCO FED', 'cream'],
  ['C3', '', ''],
  ['A.30', 'NEW YORK FED · Q2 2026', 'gold'],
  ['A.31', '', ''],
  ['A.39', '2026', 'cream'],
  ['A.40', '', ''],
  ['B.02', 'BANK OF AMERICA INSTITUTE · MARCH 2026', 'gold'],
  ['B.04', 'NEW YORK FED · LIBERTY STREET · MAY 2026', 'gold'],
  ['C2', '', ''],
  // B2 (c05-c07)
  ['B.05', 'BANK OF AMERICA INSTITUTE · JULY 2026', 'gold'],
  ['B.06', 'BANK OF AMERICA · CONSUMER CHECKPOINT · OCT 2026', 'gold'],
  ['B.07', 'PNC · NOVEMBER 2026', 'gold'],
  ['B.08', '', ''],
  ['B.10', 'NEW WITHHOLDING TABLES · 2026', 'sub'],
  ['B.13', '', ''],
  ['B.14', 'BANK OF AMERICA INSTITUTE · AUG 2026', 'gold'],
  ['B.15', 'ATLANTA FED · SEPT 2026', 'gold'],
  ['B.16', '', ''],
  ['C.03', 'ATLANTA FED · SEPT 2026', 'gold'],
  ['C.04', 'BLS · NOVEMBER 2026 · PRELIMINARY', 'gold'],
  ['C.05', '', ''],
  ['C.06', 'FEDERAL RESERVE · Q2 2026', 'gold'],
  ['C.07', 'NEW YORK FED · MAY 2026', 'gold'],
  ['C.08', '', ''],
  ['D.01', 'SOUTH KOREA', 'cream'],
  ['D.03', 'SK HYNIX · WAGE AGREEMENT', 'gold'],
  ['D.06', 'SK HYNIX · Q3 2026', 'gold'],
  ['D.11', 'SAMSUNG · 27 MAY 2026', 'gold'],
  ['D.12', '', ''],
  ['D.16', 'RESUMEBUILDER · MARCH 2026', 'gold'],
  ['D.17', '', ''],
  ['E.04', 'GERMANY', 'cream'],
  ['E.05', 'EUROSTAT · OCTOBER 2026', 'gold'],
  ['E.06', 'USA', 'cream'],
  ['E.07', 'OPRE / ABT · STAND 2022', 'gold'],
  ['E.08', '', ''],
  // B3 (c08-c10)
  ['E.10', '', ''],
  ['E.13', 'RTAA · U.S. WAGE INSURANCE', 'gold'],
  ['E.15', 'HOW IT WORKS · ILLUSTRATION', 'sub'],
  ['E.16', 'NBER WORKING PAPER W32464 · 2024', 'gold'],
  ['E.17', 'SIEPR · STANFORD · 12 NOV 2026', 'cream'],
  ['C5', '', ''],
  ['E.18', 'NBER WORKING PAPER W32464 · 2024', 'gold'],
  ['E.19', 'CBO · FEB 2026', 'gold'],
  ['E.20', '', ''],
  ['F.02', 'OHIO · PUCO · JULY 2025', 'gold'],
  ['F.03', 'AEP OHIO · DATA CENTER FORECAST', 'gold'],
  ['F.04', '', ''],
  ['F.05', 'EEI · NOV 2026', 'gold'],
  ['F.06', 'YOUR STREET', 'cream'],
  ['F.08', '', ''],
  ['F.09', 'BANK OF AMERICA INSTITUTE · JUL–AUG 2026', 'gold'],
  ['F.10', '', ''],
  ['F.13', 'BLS · NOVEMBER 2026 · PRELIMINARY', 'gold'],
  ['F.14', 'YOUR PAY STUB · EXAMPLE', 'cream'],
  ['F.16', '', ''],
];
const COL = { crim: CRIM.hot, cream: P.cream, gold: P.halo0, sub: INK.sub };
export function drawHud(ctx, t, Tm, R) {
  const list = TAGS.filter(([id]) => R[id] != null).map(([id, s, c]) => [id === 'H.01' ? 0 : R[id], s, c]).sort((a, b) => a[0] - b[0]);
  let i = -1; for (let k = 0; k < list.length; k++) if (t >= list[k][0] - .12) i = k; if (i < 0) return;
  const [t0, s, c] = list[i], u = span(t, t0 - .12, t0 + .33), prev = i > 0 ? list[i - 1] : null;
  ctx.save(); ctx.beginPath(); ctx.rect(60, 44, 900, 44); ctx.clip();
  const one = (txt, col, k, dy) => { if (!txt || k <= 0) return; ctx.save(); ctx.globalAlpha = k; ctx.fillStyle = COL[col] || P.cream; ctx.fillRect(84, 54 + dy, 6, 24); T(ctx, txt, 104, 75 + dy, { size: 22, weight: 600, col: COL[col] || P.cream, spacing: .16 }); ctx.restore(); };
  if (prev && u < 1) one(prev[1], prev[2], 1 - u, -44 * rise(u));     // the old tag rolls up and out
  one(s, c, i === 0 ? span(t, .15, .6) : u, 44 * (1 - rise(i === 0 ? 1 : u)));
  ctx.restore();
}
