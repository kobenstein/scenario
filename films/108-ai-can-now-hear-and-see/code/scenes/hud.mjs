// Film 108 · the persistent layer over all shots: the SOURCE TAG top left (what kind of source, whose, when; never a sentence).
//   TAGS: [row id where the tag changes, text, colour key]; '' = no tag from that row on. Rows that are missing in the timing (opt rows) are
//   skipped. Colour keys: gold (posts and videos of people) · cyan (OpenAI's own words and pages) · steel (outside voices, press).
// The tag hides while an interview clip owns the frame (its own ORIGINAL FOOTAGE tag sits there).
import { P, rgba, span, rise, T, INK, CYAN, STEEL, GOLD } from '../lib/f108_kit.mjs';
import { clipCover } from './clips108.mjs';
export const TAGS = [
  ['H.01', '', ''],
  ['H.02', 'A TEST AS POSTED ON X · 12–13 DEC 2026', 'gold'],
  ['H.10', '', ''],
  ['H.13', 'POSTS ON X · 11–13 DEC 2026', 'gold'],
  ['H.17', '', ''],
  ['H.19', 'POSTS ON X · 11–13 DEC 2026', 'gold'],
  ['1.01', 'OPENAI · LAUNCH · 11 DEC 2026', 'cyan'],
  ['1.04', 'OPENAI · LAUNCH VIDEO · 11 DEC 2026', 'cyan'],
  ['2.01', '', ''],
  ['2.03', 'POST ON X · 13 DEC 2026 · NOT CHECKED BY A WORKSHOP', 'gold'],
  ['2.05', 'GIOVANNI EGER · MEGAP LUB, BRAZIL · YOUTUBE 13 DEC 2026', 'steel'],
  ['2.07', '', ''],
  ['2.09', 'POST ON X · 13 DEC 2026 · FILMED BY AN UNKNOWN USER', 'gold'],
  ['2.12', '', ''],
  ['2.17', 'POST ON X · 11 DEC 2026', 'gold'],
  ['2.21', '', ''],
  ['3.02', 'AUDREY (SOFTGIRLNOCODE) · YOUTUBE · 14 DEC 2026', 'gold'],
  ['3.05', 'POST ON X · 14 DEC 2026', 'gold'],
  ['3.09', '', ''],
  ['4.03', 'POST ON X · 12 DEC 2026', 'gold'],
  ['4.06', 'MAX BLADE · YOUTUBE STREAM · 12 DEC 2026', 'gold'],
  ['5.01', '', ''],
  ['5.02', 'POST ON X · 12 DEC 2026 · HIS README ON GITHUB', 'gold'],
  ['5.10', 'POSTS ON X · 12–13 DEC 2026', 'gold'],
  ['6.01', '', ''],
  ['6.06', 'OPENAI HELP CENTER · VIDEO UPLOADS · READ 15 DEC 2026', 'cyan'],
  ['6.07', '', ''],
  ['6.08', 'POSTS ON X · 11 DEC 2026', 'gold'],
  ['6.11', 'EVERY · VIBE CHECK · 11 DEC 2026', 'steel'],
  ['6.13', '', ''],
  ['7.02', 'OPENAI · YOUTUBE VIDEO DESCRIPTION · 11 DEC 2026', 'cyan'],
  ['7.03', 'POST ON X · 13 DEC 2026', 'gold'],
  ['7.09', '', ''],
  ['7.17', 'OPENAI HELP CENTER · READ 15 DEC 2026', 'cyan'],
  ['7.19', '', ''],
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
