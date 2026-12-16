// Film 99 · the persistent layer over all shots (drawn by film.mjs after every frame):
//   (1) the TAG top left: where / when / what kind of source (a place, a date, an institution, SCENARIO), never a sentence.
//   (2) THE WHEN STAMP top right: the time a picture lives in. 2050 + SCENARIO (the Tuesday, the walk) or TODAY (the evidence). It only
//       changes at the four time jumps of the script (1.02 → TODAY, the possible path 5.04 / 5.06 / 5.07, back to TODAY at 5.09, 2050 at 6.01)
//       and rolls (the old value slides up and out, the new rises). No year counter: this film is not a road, it is two times.
//   (3) THE PIECES BAR (2.10–2.34 only): PIECES ○ ○ ○ under the stamp; a piece fills on its chapter card (2.11 / 2.17 / 2.25), the three
//       light together at 2.32 (put the pieces together) and the bar sinks after 2.34. (REGELN §13.12: multi-part chapters get a counter.)
//   The HUD hides while an interview clip owns the frame (clipCover) and over the end picture.
//   TAGS:  [row id where the tag changes, text, colour key]; '' = no tag from that row on. Colour keys: gold (a place / dated fact), cream
//          (neutral), steel (statistics / institutions), cyan (A.I. companies, chips), scen (a SCENARIO line). Builders ADD lines for their rows,
//          in film order, under their comment (sorted by time anyway). Evidence from today always carries its date or source year.
//   WHEN:  OWNED BY THE LEAD (complete for the whole film). [row id | 'MR1'..'MR3' (the hard cut of that mid-roll), text, sub, show 0|1,
//          'roll' (optional: a stamp that rises out of hiding rolls from the last text)]. The stamp must always tell the truth: 2050 + SCENARIO
//          only over 2050 pictures, TODAY over evidence, hidden where a picture has no single time. A hiding stamp keeps its old text (no roll).
import { P, rgba, span, rise, T, INK, CYAN, STEEL, GOLD, clamp, caps, whenStamp } from '../lib/f99_kit.mjs';
import { clipCover } from './clips99.mjs';
export const TAGS = [
  ['H.01', '', ''],
  ['H.02', 'A TUESDAY MORNING · A SCENARIO', 'scen'],
  ['H.12', '', ''],
  ['H.15', 'BY 2050 · UN PROJECTION', 'steel'],
  ['H.18', '', ''],
  // B1 (c02-c04): add your tags below, in film order (e.g. ['1.03', 'GPIF · ANNUAL REPORT FY2025 · AS OF 31 MAR 2026', 'steel'])
  ['1.03', 'GPIF · ANNUAL REPORT FY2025 · AS OF 31 MAR 2026', 'steel'],
  ['1.07', 'CALPERS · SEC 13F FILING · AS OF 30 SEP 2026', 'steel'],
  ['1.09', 'NVIDIA PROXY STATEMENT · 12 MAY 2026', 'steel'],
  ['1.10', 'NBIM HOLDINGS · END 2022 → 30 JUN 2026', 'steel'],
  ['1.12', '', ''],
  ['1.17', 'SOCIAL SECURITY TRUSTEES REPORT · 9 JUN 2026', 'steel'],
  ['1.20', 'WORLD · 2026 · UN WPP 2024', 'steel'],
  ['1.21', '', ''],
  ['2.11', 'NEW ZEALAND · WORK AND INCOME NZ', 'gold'],
  ['2.13', 'MEXICO · CONSTITUTION ART. 4 · DOF 2 DEC 2024', 'gold'],
  ['2.15', '', ''],
  ['2.17', 'BOLIVIA · RENTA DIGNIDAD · LAW 3791 (2007)', 'gold'],
  ['2.22', 'BOLIVIA · SENATE · 17 SEP 2026', 'gold'],
  ['2.24', '', ''],
  // B2 (c05-c07)
  ['2.26', 'GPIF · CALPERS · FILINGS 2026', 'steel'],
  ['2.27', 'CANADA · 2025–2026', 'gold'],
  ['2.28', '', ''],
  ['3.01', 'JAPAN · A CARE HOME · WRIGHT, 2023', 'gold'],
  ['3.05', 'JAPAN · OTHER CARE HOMES · STUDY 2025', 'steel'],
  ['3.06', '', ''],
  ['3.13', 'WORLD · WHO · 2025', 'steel'],
  ['3.14', '', ''],
  ['3.15', 'UNITED STATES · PROJECTION 2025–2035', 'steel'],
  ['3.17', '', ''],
  ['3.18', 'U.S. SENATE · SPECIAL COMMITTEE ON AGING · 12 DEC 2024', 'steel'],
  ['3.19', '', ''],
  ['3.21', 'SCHEMATIC · BAUMOL EFFECT', 'steel'],
  ['3.22', '', ''],
  ['3.25', 'VIET NAM', 'gold'],
  ['3.30', '', ''],
  // B3 (c08-c10)
  ['4.13', 'UNITED STATES · S&P 500 · 10 DEC 2026', 'steel'],
  ['4.16', 'NVIDIA · 30 SEP → 11 DEC 2026', 'cyan'],
  ['4.17', '', ''],
  ['5.04', 'ONE POSSIBLE PATH · A SCENARIO', 'scen'],
  ['5.08', '', ''],
  ['5.12', 'BOLIVIA · RENTA DIGNIDAD · LAW 3791 (2007)', 'gold'],
  ['5.13', '', ''],
  ['5.14', 'SWITZERLAND · ST. GALLEN · ZEITVORSORGE', 'gold'],
  ['5.15', '', ''],
  ['6.01', 'A TUESDAY MORNING · A SCENARIO', 'scen'],
  ['6.06', '', ''],
];
export const WHEN = [
  ['H.01', '2050', 'SCENARIO', 0],
  ['H.02', '2050', 'SCENARIO', 1],
  ['H.13', '2050', 'SCENARIO', 0],   // the arithmetic of today (H.13–1.01): no stamp
  ['1.02', 'TODAY', '', 1, 'roll'],  // rises and rolls 2050 → TODAY ("It's already happening, today")
  ['2.36', '2050', 'SCENARIO', 1],   // the bath is a 2050 scene (2.36–2.38)
  ['MR2', 'TODAY', '', 1],           // the hard cut of mid-roll 2 → Japan's care homes (evidence of today)
  ['3.08', '2050', 'SCENARIO', 1],   // PEOPLE GIVE TIME: the leitbild park (3.08–3.11, subscribe 1)
  ['3.12', 'TODAY', '', 1],          // the armchair, loneliness today
  ['5.04', '2030', 'SCENARIO', 1],
  ['5.06', '2035', 'SCENARIO', 1],
  ['5.07', '2040', 'SCENARIO', 1],
  ['5.08', '2040', 'SCENARIO', 0],   // Andrew Scott's name card (a person today): no stamp
  ['C4', 'TODAY', '', 1],            // after the clip the picture pulls back into the TODAY card: the stamp returns as TODAY (no 2040 over it)
  ['6.01', '2050', 'SCENARIO', 1],
  ['6.06', '2050', 'SCENARIO', 0],
];
// the pieces bar: [row, state] — state: show 0|1, filled count, all-lit 0|1
export const PIECES = [['2.10', 1, 0, 0], ['2.11', 1, 1, 0], ['2.17', 1, 2, 0], ['2.25', 1, 3, 0], ['2.32', 1, 3, 1], ['2.35', 0, 3, 1]];
const COL = { gold: P.halo0, cream: P.cream, steel: STEEL.lit, cyan: CYAN.body, sub: INK.sub, scen: GOLD.lit };
const MRK = /^MR([123])$/;
const when0 = (id, R, Tm) => (id === 'H.01' ? 0 : MRK.test(id) ? (Tm ? Tm.MR(+id[2]) : null) : R[id]);   // 'MRn': the mid-roll's hard cut (the roll is half done .5 s after it)
const sorted = (list, R, Tm) => list.map((r) => [when0(r[0], R, Tm), ...r.slice(1)]).filter((r) => r[0] != null).sort((a, b) => a[0] - b[0]);
const at = (list, t, lead = .12) => { let j = -1; for (let k = 0; k < list.length; k++) if (t >= list[k][0] - lead) j = k; return j; };
// whenAt(t, R): the stamp's text at t (scenes may read it, e.g. to colour a picture by its time)
export function whenAt(t, R, Tm) { const l = sorted(WHEN, R, Tm), j = at(l, t); return j < 0 ? { text: '2050', sub: 'SCENARIO', show: 0 } : { text: l[j][1], sub: l[j][2], show: l[j][3] }; }
export function drawHud(ctx, t, Tm, R) {
  const hide = Math.max(clipCover(t, Tm), span(t, R.END - .8, R.END + .2)); if (hide >= 1) return;   // a clip owns the frame; the end picture is free
  ctx.save(); ctx.globalAlpha *= 1 - hide; drawHud0(ctx, t, R, Tm); ctx.restore();
}
function drawHud0(ctx, t, R, Tm) {
  // (1) the tag
  const list = sorted(TAGS, R, Tm), i = at(list, t);
  if (i >= 0) {
    const [t0, s, c] = list[i], u = span(t, t0 - .12, t0 + .33), prev = i > 0 ? list[i - 1] : null;
    ctx.save(); ctx.beginPath(); ctx.rect(60, 44, 1100, 44); ctx.clip();
    const one = (txt, col, k, dy) => { if (!txt || k <= 0) return; ctx.save(); ctx.globalAlpha *= k; ctx.fillStyle = COL[col] || P.cream; ctx.fillRect(84, 54 + dy, 6, 24); T(ctx, txt, 104, 75 + dy, { size: 22, weight: 600, col: COL[col] || P.cream, spacing: .16 }); ctx.restore(); };
    if (prev && u < 1) one(prev[1], prev[2], 1 - u, -44 * rise(u));
    one(s, c, u, 44 * (1 - rise(u)));
    ctx.restore();
  }
  // (2) the WHEN stamp (rolls on a change of text while shown, rises / sinks on show; a hiding stamp keeps its text, a rising one rolls
  //     from the last text only where the row says 'roll')
  const wl = sorted(WHEN, R, Tm), j = at(wl, t, .1);
  if (j >= 0) {
    const cur = wl[j], prev = j > 0 ? wl[j - 1] : cur, show = prev[3] + (cur[3] - prev[3]) * span(t, cur[0] - .2, cur[0] + .45);
    const hiding = !cur[3], from = !hiding && prev[1] !== cur[1] && (prev[3] || cur[4] === 'roll') ? prev : null;
    const text = hiding ? prev[1] : cur[1], sub = hiding ? prev[2] : cur[2], u = from ? span(t, cur[0] - .1, cur[0] + 1.1) : 1;
    if (show > 0) { ctx.save(); ctx.globalAlpha *= clamp(show); ctx.translate(0, (1 - rise(clamp(show))) * -14); whenStamp(ctx, t, { text, sub, prev: from ? from[1] : null, prevSub: from ? from[2] : sub, u }); ctx.restore(); }
  }
  // (3) the pieces bar
  const pl = sorted(PIECES, R, Tm), k = at(pl, t, .1);
  if (k >= 0) {
    const cur = pl[k], prev = k > 0 ? pl[k - 1] : [0, 0, 0, 0], ks = span(t, cur[0] - .1, cur[0] + .5), show = prev[1] + (cur[1] - prev[1]) * ks; if (show <= 0) return;
    ctx.save(); ctx.globalAlpha *= clamp(show); const x1 = 1812, y = 166;
    caps(ctx, 'PIECES', x1 - 3 * 30 - 14, y + 7, 1, { size: 16, col: INK.sub, align: 'right', spacing: .3 });
    for (let n = 0; n < 3; n++) { const x = x1 - (2 - n) * 30 - 8, f = n < cur[2] ? (n < prev[2] ? 1 : ks) : 0, all = prev[3] + (cur[3] - prev[3]) * ks;
      ctx.strokeStyle = rgba(GOLD.lit, .8); ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y, 9, 0, 7); ctx.stroke();
      if (f > 0) { ctx.fillStyle = rgba(GOLD.lit, f); ctx.beginPath(); ctx.arc(x, y, 9 * rise(f), 0, 7); ctx.fill(); }
      if (all > 0) { ctx.fillStyle = rgba(GOLD.core, .5 * all * (.7 + .3 * Math.sin(t * 2.4 + n))); ctx.beginPath(); ctx.arc(x, y, 13, 0, 7); ctx.fill(); } }
    ctx.restore();
  }
}
