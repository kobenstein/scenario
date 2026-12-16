// Film 82 · the persistent layer over all shots: the SOURCE TAG top left (what kind of source, whose, when; never a sentence).
//   TAGS: [row id where the tag changes, text, colour key]; '' = no tag from that row on. Rows that are missing in the timing (opt rows) are
//   skipped. Colour keys: gold (dated fact / place) · cream (neutral) · steel (statistics, institutions, outside evaluators) · cyan (the lab's
//   own documents) · scen (a scenario / an estimate).
// The tag hides while an interview clip owns the frame (its own ORIGINAL FOOTAGE tag sits there).
import { P, rgba, span, rise, T, INK, CYAN, STEEL, GOLD } from '../lib/f82_kit.mjs';
import { clipCover } from './clips82.mjs';
export const TAGS = [
  ['H.12', 'PLATFORM LICENSING · E.G. REDDIT ~$140M (2025)', 'steel'],
  ['H.13', 'ANTHROPIC SETTLEMENT · APPROVED JUL 2026 · AP', 'gold'],
  ['H.14', '', ''],
  ['1.02', 'META · PUBLIC FACEBOOK AND INSTAGRAM POSTS', 'steel'],
  ['1.03', 'LINKEDIN · SINCE 3 NOV 2025 · ON BY DEFAULT', 'steel'],
  ['1.04', 'MICROSOFT INTERNAL PAPER (2023) · MADE PUBLIC 17 SEP 2026', 'cyan'],
  ['1.08', 'MICROSOFT SPOKESPERSON · 18 SEP 2026', 'steel'],
  ['1.10', '', ''],
  ['K2e', 'OPENAI · MICROSOFT · THEIR LEGAL DEFENCE', 'steel'],
  ['1.13', '', ''],
  ['2.02', 'AP · 22 JUL 2026 · ~482,000 BOOKS', 'gold'],
  ['2.04', 'REDDIT · ~$140M FROM LICENSING (2025)', 'steel'],
  ['2.05', 'CLOUDFLARE · PAY PER CRAWL · CLOSED BETA, AUG 2026', 'steel'],
  ['2.07', '', ''],
  ['K1e', 'MATTHEW PRINCE · CLOUDFLARE · 2025', 'gold'],
  ['2.15', '', ''],
  ['2.16', 'REPORTED · BLOOMBERG · SEP 2025', 'steel'],
  ['2.17', '', ''],
  ['3.01', 'REPORTED · BLOOMBERG · SEP 2025 · REDDIT ASKS TO BE PAID MORE', 'steel'],
  ['3.06', '', ''],
  ['4.01', 'MICROSOFT INTERNAL FILES · MADE PUBLIC SEP 2026', 'cyan'],
  ['4.03', 'STACK OVERFLOW · API COUNT · PEAK 2014 → NOV 2026', 'steel'],
  ['4.05', '', ''],
  ['4.06', 'WIKIMEDIA FOUNDATION · OCT 2025 · HUMAN PAGE VIEWS ~8 % DOWN', 'steel'],
  ['K3e', 'WIKIMEDIA FOUNDATION · OCT 2025', 'gold'],
  ['4.08', '', ''],
  ["4.10", "KING'S COLLEGE LONDON · PHYSICAL REVIEW LETTERS · MAY 2026", 'steel'],
  ['4.15', '', ''],
  ['4.16', 'MERCOR · COMPANY FIGURE · ~$100 PER HOUR', 'steel'],
  ['4.18', '', ''],
  ['5.01', 'ALASKA PERMANENT FUND', 'gold'],
  ['5.08', 'ALASKA PERMANENT FUND DIVIDEND · 2026: $1,000 + $200 ENERGY RELIEF', 'gold'],
  ['5.11', '', ''],
  ['6.04', 'OPENAI · POLICY PAPER · APR 2026', 'steel'],
  ['6.07', 'ANTHROPIC · SEC FILING 26 OCT 2026 · SHARES TRANSFERRED', 'steel'],
  ['6.10', 'ANTHROPIC ON NASDAQ SINCE 19 NOV 2026', 'steel'],
  ['6.13', '', ''],
  ['6.14', 'WHITE HOUSE · JUN 2026 · DETAILS OPEN', 'steel'],
  ['6.15', 'SEN. SANDERS · AI SOVEREIGN WEALTH FUND ACT · JUN 2026', 'steel'],
  ['6.17', 'SOUTH KOREA · PRESIDENTIAL POLICY CHIEF · MAY 2026', 'steel'],
  ['6.18', '', ''],
  ['7.02', 'ANTHROPIC · OCT 2026 · THE FUND IS AN LLC OWNED BY ANTHROPIC', 'steel'],
  ['7.04', '', ''],
  ['8.03', 'LINKEDIN · SETTINGS · DATA PRIVACY', 'steel'],
  ['8.05', '', ''],
  ['8.06', 'GRAPHITE · VIA AXIOS · 15 MAY 2026', 'steel'],
  ['8.08', '', ''],
  ['9.01', 'SCENARIO · A FEW YEARS FROM NOW', 'scen'],
  ['9.06', '', ''],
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
