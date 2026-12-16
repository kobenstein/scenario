// Film 105 · the persistent layer over all shots: the SOURCE TAG top left (whose source, when; from the [ON SCREEN] notes of skript-v3.md).
//   TAGS: [row id where the tag changes, text, colour key]; '' = no tag from that row on. Long tags shrink to fit 1060 px (never below 15 px).
//   Colour keys: gold (a person / a quote) · steel (an institution, a report, statistics). The tag hides while clip footage owns the frame.
import * as K from '../lib/f105_kit.mjs';
import { P, rgba, span, rise, T, STEEL, capsW } from '../lib/f105_kit.mjs';
import { clipCover } from './clips105.mjs';
export const TAGS = [
  ['1.13', 'SOURCES · OPENAI INCIDENT REPORT · METR INDEPENDENT INVESTIGATION · BOTH 26 AUG 2026', 'steel'],
  ['1.14', '', ''],
  ['1.16', 'METR · INDEPENDENT INVESTIGATION · 26 AUG 2026', 'steel'],
  ['1.20', 'OPENAI · INCIDENT REPORT · 26 AUG 2026', 'gold'],
  ['1.21', 'GEOFFREY HINTON · FUTURE OF LIFE INSTITUTE INTERVIEW · RECORDED MID-2026, RELEASED 11 DEC 2026', 'gold'],
  ['1.23', '', ''],
  ['1.26', 'BANK OF ENGLAND · LETTER OF 9 JULY 2026 · WRITTEN BEFORE THIS CASE BECAME PUBLIC', 'steel'],
  ['1.29', '', ''],
  ['2.02', 'IMF · 13 OCT 2026', 'steel'],
  ['2.06', '', ''],
  ['2.07', 'ANTHROPIC · 7 APRIL 2026', 'steel'],
  ['2.09', 'GOOGLE THREAT INTELLIGENCE GROUP · 16 NOV 2026', 'steel'],
  ['2.11', '', ''],
  ['2.15', 'BANK OF GHANA · 28 AND 29 NOV 2026', 'steel'],
  ['2.16', "BANK OF GHANA · GOVERNOR'S SPEECH · 28 NOV 2026", 'gold'],
  ['2.17', 'BANK OF GHANA · 28 AND 29 NOV 2026', 'steel'],
  ['2.18', '', ''],
  ['2.20', 'ASSOCIATED PRESS · 9 DEC 2026', 'steel'],
  ['2.21', '', ''],
  ['2.22', 'MARYLAND EXECUTIVE ORDER · 11 DEC 2026', 'steel'],
  ['2.24', '', ''],
  ['2.25', 'FEDERAL RESERVE · PRESS CONFERENCE · 9 DEC 2026', 'gold'],
  ['K3', '', ''],
  ['3.04', 'FDIC · $250,000 PER DEPOSITOR, PER INSURED BANK', 'steel'],
  ['3.07', 'FDIC · EU DEPOSIT GUARANTEE SCHEMES · CDIC: $100,000 CAD PER CATEGORY AND MEMBER BANK', 'steel'],
  ['3.08', '', ''],
  ['3.09', 'FDIC · SINCE 1933', 'steel'],
  ['3.10', '', ''],
  ['3.22', 'CFPB · DEBIT CARD LOST OR STOLEN', 'steel'],
  ['3.24', 'EU PAYMENT SERVICES RULES · AT MOST €50', 'steel'],
  ['3.25', '', ''],
  ['3.27', 'ASSOCIATED PRESS · 10 DEC 2026', 'steel'],
  ['3.28', '', ''],
  ['4.02', 'G7 FINANCE MINISTERS · 15 OCT 2026', 'steel'],
  ['4.03', 'EUROPEAN CENTRAL BANK · LETTER TO ALL SIGNIFICANT BANKS · 7 JULY 2026', 'steel'],
  ['4.04', '', ''],
  ['4.06', 'HUGGING FACE · 16 JULY 2026 · OPENAI · 21 JULY 2026', 'steel'],
  ['4.08', '', ''],
  ['4.09', 'GEOFFREY HINTON · FUTURE OF LIFE INSTITUTE INTERVIEW · 2026', 'gold'],
  ['4.10', '', ''],
  ['4.11', 'EU WHISTLEBLOWER DIRECTIVE · COVERS AI ACT REPORTS SINCE 2 AUG 2026', 'steel'],
  ['4.12', 'CALIFORNIA SB 53 · SINCE 1 JAN 2026', 'steel'],
  ['4.13', 'US SENATE BILL S. 1792 · INTRODUCED MAY 2025', 'steel'],
  ['4.15', '', ''],
  ['4.16', 'METR · 26 AUG 2026', 'steel'],
  ['4.17', '', ''],
  ['4.18', 'METR · SIX DAYS ON SITE AT OPENAI · NO PAYMENT TAKEN', 'steel'],
  ['4.19', '', ''],
  ['4.24', 'GEOFFREY HINTON · FUTURE OF LIFE INSTITUTE INTERVIEW · 2026', 'gold'],
  ['4.25', '', ''],
  ['4.26', 'HOTLINE AGREEMENT · GENEVA · 20 JUNE 1963', 'steel'],
  ['4.27', 'WHITE HOUSE FACT SHEET · 25 SEPT 2026', 'steel'],
  ['4.28', '', ''],
  ['4.29', 'FINANCIAL TIMES · 13 DEC 2026', 'steel'],
  ['4.30', '', ''],
];
const COL = { gold: P.halo0, cream: P.cream, steel: STEEL.lit };
const sorted = (list, R) => list.filter(([id]) => R[id] != null).map((r) => [R[r[0]], ...r.slice(1)]).sort((a, b) => a[0] - b[0]);
export function drawHud(ctx, t, Tm, R) {
  const hide = clipCover(t, Tm); if (hide >= 1) return;
  ctx.save(); ctx.globalAlpha *= 1 - hide;
  const list = sorted(TAGS, R);
  let i = -1; for (let k = 0; k < list.length; k++) if (t >= list[k][0] - .12) i = k;
  if (i >= 0) {
    const [t0, s, c] = list[i], u = span(t, t0 - .12, t0 + .33), prev = i > 0 ? list[i - 1] : null;
    ctx.save(); ctx.beginPath(); ctx.rect(60, 44, 1240, 46); ctx.clip();
    const one = (txt, col, k, dy) => { if (!txt || k <= 0) return; const size = Math.max(15, Math.min(19, 19 * 1060 / capsW(txt, 19, .16))), bw = Math.min(1240, capsW(txt, size, .16) + 110); ctx.save(); ctx.globalAlpha *= k * .92;
      ctx.fillStyle = K.lin(ctx, 60, 0, 60 + bw, 0, [[0, rgba('#050820', .6)], [.8, rgba('#050820', .45)], [1, rgba('#050820', 0)]]); ctx.fillRect(60, 50 + dy, bw, 34); ctx.fillStyle = COL[col] || P.cream; ctx.fillRect(84, 58 + dy, 5, 18); T(ctx, txt, 102, 74 + dy, { size, weight: 600, col: COL[col] || P.cream, spacing: .16 }); ctx.restore(); };
    if (prev && u < 1 && prev[1] !== s) one(prev[1], prev[2], 1 - u, -44 * rise(u));
    one(s, c, prev && prev[1] === s ? 1 : u, prev && prev[1] === s ? 0 : 44 * (1 - rise(u)));
    ctx.restore();
  }
  ctx.restore();
}
