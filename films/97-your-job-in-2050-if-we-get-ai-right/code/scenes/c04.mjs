// Film 97 · c04 (B1) · 1.15–1.28: Mexico's law, OpenAI's proposal, the deal, LINE 1 (wow), Thursday evening, SUBSCRIBE 1. Six shots:
// S1 '1.15' (the C3 clip pulls back into the map card) MEXICO in a card; five bars fall 48 → 40 (2026–2030): 48 on "forty-eight", 40 on
//    "forty", the three steps on "step by step"; FULL PAY · 1.16 a document rises under the bars, they stand on its edge: CONSTITUTION ·
//    ARTICLE 123                                                   (the camera tilts down the page to the next document: tiltFn) →
// S2 '1.17' the OpenAI paper (rebuilt, no logo): its sentence, "32-hour/four-day workweek pilots with no loss in pay" marked gold; small:
//    "These ideas are intentionally early and exploratory" · 1.18 the paper's own words underlined: IF OUTPUT HOLDS → A PERMANENT SHORTER
//    WEEK · → OR EXTRA PAID TIME OFF · 1.19 a cyan stamp SELLS A.I. · 1.20 the marked words glow: IN WRITING
//                                                                  (pull: the paper shrinks into the contract on the table) →
// S3 '1.21' a long table, two sides; the gold seal DEAL lands on the contract: A LAW OR A CONTRACT (both sides sign); the hours fly
//    through the seal and come out as a four-day week MON–THU: FULL PAY          (morph: the big sheet grows out of the HUD clock) →
// S4 '1.22' THE TIMESHEET (paper, no sun): line 1 fills gold (in step with the clock's FILL) · 1.23 WOW: close on line 1, a big 40 rolls
//    to 32 and drops into the line · 1.24 the camera pulls back: line 1 gold, three grey lines, the empty HOURS box: STEP 1 · NOT THE GOAL
//                                                                                    (portal into the empty HOURS box) →
// S5 '1.25' Thursday evening: you at your bench; above you the four-day week MON–THU in a closed frame (no NO box): STILL A WEEK YOU
//    CAN'T SAY NO TO                                                                     (iris out of the bench lamp) →
// S6 '1.26' the night town under the halls (no sun: the leitbild is kept for S.02–S.05, 4.11, E.01–END), lit windows, people walking
//    home: SO THAT SUPERINTELLIGENCE GOES WELL FOR EVERYBODY · 1.27 the beat · 1.28 SUBSCRIBE (a soft light, no logo), the clock glows
//                                                                          carrier: line 2 of the clock → card 2 (c05)
import * as K from '../lib/f97_kit.mjs';
import * as B from '../lib/f97_b1.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, smooth, sineIO, quartIO, expoOut, expoIn, drift, caps, T, halo, GOLD, STEEL, SHEET, KG, CH,
  CYAN, NIGHT, INK, PAPER, WORLD, WIN } = K;
const { zoomAt, zr, pulse, GW, dayTile, irisFn, MEX_INTO } = B;
const C1 = CH[1];

// ================================================================ S1 1.15–1.16: Mexico, the falling bars, the constitution under them
const MXA = [MEX_INTO[0], MEX_INTO[1], MEX_INTO[2], MEX_INTO[2] * 9 / 16];   // the map card where the clip lands (centred)
const MXB = [110, 290, 560, 315];                                              // … and where it rests beside the bars
const BAR = { x: 900, y: 660, w: 120, gap: 36, unit: 9, vals: [48, 46, 44, 42, 40], years: ['2026', '2027', '2028', '2029', '2030'] };
const barX = (i) => BAR.x + i * (BAR.w + BAR.gap);
const CON = { x: 840, w: 860, h: 140 };   // the constitution page: its top edge is the bars' base line
function camS1(t, s) { return 1 + .03 * sineIO(span(t, s.a, s.r('1.17'))); }
function drawS1(ctx, t, s) {
  const tWhole = s.w('whole country'), t48 = s.w('forty-eight'), t40 = s.w('to forty') + .07, tStep = s.w('step by'), tWo = s.w('without cutting');
  const t16 = s.r('1.16'), z = camS1(t, s);
  K.ground(ctx, t, { glow: [1100, 470, 1100, .38], stars: 30, seed: 41 });
  ctx.save(); zoomAt(ctx, z, 1000, 520);
  // the map card: the clip lands in it centred; it glides left to make room for the bars just before "forty-eight"
  const g = quartIO(span(t, t48 - .85, t48 + .25)), [mx, my, mw, mh] = MXA.map((v, i) => lerp(v, MXB[i], g));
  ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.roundRect(mx + 10, my + 14, mw, mh, 10); ctx.fill();
  ctx.fillStyle = K.lin(ctx, 0, my, 0, my + mh, [[0, '#121c52'], [1, '#0b1240']]); ctx.beginPath(); ctx.roundRect(mx, my, mw, mh, 10); ctx.fill();
  ctx.strokeStyle = rgba(P.cream, .5); ctx.lineWidth = 2; ctx.stroke();
  // the country: dim at first, lit west → east on "whole country" (a light front runs across it)
  const cr = [mx + 30, my + 24, mw - 60, mh - 48], sw = sineIO(span(t, tWhole - .15, tWhole + .95));
  K.countryShape(ctx, 'MEX', ...cr, { col: mixHex(GOLD.lit, STEEL.shade, .5), a: .55 });
  if (sw > 0) {
    ctx.save(); ctx.beginPath(); ctx.rect(cr[0] - 4, cr[1] - 4, (cr[2] + 8) * sw, cr[3] + 8); ctx.clip(); K.countryShape(ctx, 'MEX', ...cr, { col: GOLD.lit }); ctx.restore();
    if (sw < 1) { const fx = cr[0] + cr[2] * sw; ctx.save(); ctx.globalCompositeOperation = 'lighter';
      ctx.fillStyle = K.lin(ctx, fx - 40, 0, fx + 6, 0, [[0, rgba(GOLD.core, 0)], [.85, rgba(GOLD.core, .28 * (1 - sw))], [1, rgba(GOLD.core, 0)]]); ctx.fillRect(fx - 40, cr[1], 46, cr[3]); ctx.restore(); }
  }
  caps(ctx, 'MEXICO', mx + mw / 2, my + mh + 52, span(t, s.a - .1, s.a + .4), { size: 30, col: P.cream, align: 'center', spacing: .26 });
  caps(ctx, 'THE WHOLE COUNTRY', mx + mw / 2, my + mh + 88, span(t, tWhole - .1, tWhole + .35), { size: 20, col: INK.sub, align: 'center', spacing: .2 });
  // 1.16: the page rises under the bars; their base line becomes its top edge
  const pu = 1 - (1 - span(t, t16 - .45, t16 + .6)) ** 3, py = lerp(1140, BAR.y, pu);   // cubic out (expoOut started at 139 px a frame)
  if (pu > 0) {
    ctx.fillStyle = rgba(P.night0, .45); ctx.beginPath(); ctx.roundRect(CON.x + 10, py + 14, CON.w, CON.h, 8); ctx.fill();
    ctx.fillStyle = K.lin(ctx, CON.x, py, CON.x + CON.w, py + CON.h, [[0, PAPER.lit], [.7, PAPER.body], [1, PAPER.edge]]); ctx.beginPath(); ctx.roundRect(CON.x, py, CON.w, CON.h, 8); ctx.fill();
    caps(ctx, 'CONSTITUTION · ARTICLE 123', CON.x + CON.w / 2, py + 86, span(t, t16, t16 + .45), { size: 30, col: PAPER.ink, align: 'center', spacing: .2 });
    caps(ctx, 'MEXICO · DIARIO OFICIAL · 3 MAR 2026', CON.x + CON.w / 2, py + 120, span(t, t16 + .2, t16 + .6), { size: 17, col: PAPER.ink2, align: 'center', spacing: .18 });
  }
  // the five bars: 48 on "forty-eight", 40 on "forty", the steps between on "step by step" (a falling bar chart, zero-based, no rungs)
  const us = [span(t, t48 - .15, t48 + .5), 0, 0, 0, span(t, t40 - .15, t40 + .5)]; for (let i = 1; i <= 3; i++) us[i] = span(t, tStep - .12 + (i - 1) * .24, tStep + .45 + (i - 1) * .24);
  BAR.vals.forEach((v, i) => {
    if (us[i] <= 0) return;
    const sb = { x: barX(i), y: BAR.y, w: BAR.w, gap: BAR.gap, unit: BAR.unit, vals: [v], u: us[i], hi: -1, col: GOLD.lit };
    K.stepBars(ctx, t, sb);
    if (i === 4) { const hk = smooth(span(t, t40 + .5, t40 + 1)); if (hk > 0) K.stepBars(ctx, t, { ...sb, hi: 0, a: hk }); }   // 40 lights up (a fade, not a switch)
    caps(ctx, BAR.years[i], barX(i) + BAR.w / 2, BAR.y + 36, span(us[i], .3, 1), { size: 20, col: mixHex(INK.sub, PAPER.ink2, pu), align: 'center', spacing: .1 });
  });
  caps(ctx, 'HOURS A WEEK', barX(0) - 24, BAR.y - 48 * BAR.unit + 12, span(t, t48 + .1, t48 + .5), { size: 18, col: INK.sub, align: 'right', spacing: .16 });
  ctx.restore();
  caps(ctx, 'FULL PAY', 1272, 150, span(t, tWo - .1, tWo + .35), { size: 44, col: GW, align: 'center', spacing: .26 });
  K.source(ctx, 'SOURCE: DOF · 3 MAR 2026 · CONSTITUTION ART. 123 · TRANSITORY ARTS. 3–4 (NO PAY CUT)', span(t, t48, t48 + .5));
}

// ================================================================ S2 1.17–1.20: the OpenAI paper, the marked words, IF OUTPUT HOLDS, SELLS A.I., IN WRITING
const DOC = [250, 140, 900, 650], DPAD = 50, QS = 34, QLH = 50, QY0 = 432;
const QUOTE = 'Incentivize employers and unions to run time-bound 32-hour/four-day workweek pilots with no loss in pay that hold output and service levels constant, then convert reclaimed hours into a permanent shorter week, bankable paid time off, or both.';
const QW = QUOTE.split(' ');
const QBR = new Set([7, 15, 22, 27, 31]);   // set like a pull quote: a new line before these words, so every marked phrase ends on its own line
const PH = { mark: [7, 15], output: [16, 22], week: [28, 31], pto: [31, 35] };   // word index ranges [from, to) of the marked / underlined phrases
const QL = (() => {   // word layout: [x, y, w] per word (left-aligned; breaks at QBR, wrapped to the paper's text width if ever needed)
  const maxW = DOC[2] - DPAD * 2, out = []; let x = 0, y = 0; const sp = K.measure(' ', QS, true);
  QW.forEach((wd, i) => { const w = K.measure(wd, QS, true); if (x > 0 && (QBR.has(i) || x + w > maxW)) { x = 0; y += 1; } out.push([DOC[0] + DPAD + x, QY0 + y * QLH, w]); x += w + sp; });
  return out;
})();
const phraseRects = ([a, b]) => { const rs = []; for (let i = a; i < b; i++) { const [x, y, w] = QL[i]; const last = rs[rs.length - 1]; if (last && last[1] === y) last[2] = x + w - last[0]; else rs.push([x, y, w]); } return rs; };
// the camera: the paper centred first; just before "If output holds" it glides left to make room for the margin notes; a slow push all along
function camS2(t, s) { const p = sineIO(span(t, s.w('output holds') - 1.0, s.w('output holds') + .25)); return { dx: lerp(260, 0, p), z: 1 + .045 * sineIO(span(t, s.a, s.r('1.21'))), fx: 700, fy: 470 }; }
const camApply2 = (ctx, c) => { ctx.translate(c.dx, 0); zoomAt(ctx, c.z, c.fx, c.fy); };
const camPt2 = (c, x, y) => [c.dx + c.fx + (x - c.fx) * c.z, c.fy + (y - c.fy) * c.z];
const docS2 = (t, s) => { const c = camS2(t, s), [x, y] = camPt2(c, DOC[0], DOC[1]); return [x, y, DOC[2] * c.z, DOC[3] * c.z]; };
function drawS2(ctx, t, s) {
  const t32 = s.w('thirty-two-hour'), tFull = s.w('full pay'), tOut = s.w('output holds'), tPerm = s.w('permanent shorter'), tExtra = s.w('extra paid');
  const tSell = s.w('selling A.I.'), t20 = s.r('1.20'), tWrit = s.w('in writing'), c = camS2(t, s);
  K.ground(ctx, t, { glow: [960 - .6 * (260 - c.dx), 470, 1100, .36], stars: 20, seed: 43 });
  ctx.save(); camApply2(ctx, c);
  const [dx, dy, dw, dh] = DOC;
  ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.roundRect(dx + 12, dy + 18, dw, dh, 8); ctx.fill();
  ctx.fillStyle = K.lin(ctx, dx, dy, dx + dw, dy + dh, [[0, PAPER.lit], [.7, PAPER.body], [1, PAPER.edge]]); ctx.beginPath(); ctx.roundRect(dx, dy, dw, dh, 8); ctx.fill();
  T(ctx, 'OPENAI · PROPOSAL · APRIL 2026', dx + DPAD, dy + 62, { size: 18, weight: 600, col: PAPER.ink2, spacing: .16 });
  ctx.fillStyle = rgba(PAPER.ink, .55); ctx.fillRect(dx + DPAD, dy + 80, dw - DPAD * 2, 2);
  const ru = expoOut(span(t, s.w('OpenAI') - .05, s.w('OpenAI') + .7)); if (ru > 0) { ctx.fillStyle = rgba(mixHex(CYAN.body, CYAN.deep, .35), .9); ctx.fillRect(dx + DPAD, dy + 79, (dw - DPAD * 2) * ru, 4); }
  T(ctx, 'Industrial Policy for the Intelligence Age:', dx + DPAD, dy + 140, { size: 38, serif: true, col: PAPER.ink });
  T(ctx, 'Ideas to Keep People First', dx + DPAD, dy + 184, { size: 38, serif: true, col: PAPER.ink });
  T(ctx, 'EFFICIENCY DIVIDENDS', dx + DPAD, dy + 244, { size: 17, weight: 600, col: PAPER.ink2, spacing: .16 });
  // the mark: gold behind "32-hour/four-day workweek pilots with no loss in pay" (it sweeps in on "thirty-two-hour week at full pay")
  const mk = span(t, t32 - .1, tFull + .45), glow = pulse(t, tWrit + .1, 1.3) + .35 * span(t, t20, t20 + .5);
  const mr = phraseRects(PH.mark), tot = mr.reduce((a, r) => a + r[2], 0); let acc = 0;
  for (const [x, y, w] of mr) { const k = clamp((mk * tot - acc) / w); acc += w; if (k <= 0) continue;
    if (glow > 0) halo(ctx, x + w * k / 2, y - QS * .32, w * .7, .35 * glow, KG, GOLD.core);
    ctx.fillStyle = rgba(mixHex(KG, GOLD.lit, .35), .78); ctx.beginPath(); ctx.roundRect(x - 6, y - QS * .82, w * k + 12, QS * 1.08, 4); ctx.fill(); }
  QW.forEach((wd, i) => T(ctx, wd, QL[i][0], QL[i][1], { size: QS, serif: true, col: PAPER.ink }));
  // 1.18: the paper's own words underlined, each with its note in the margin (the notes go when the stamp lands)
  const UL = [[PH.output, tOut, 'IF OUTPUT HOLDS', P.cream], [PH.week, tPerm, '→ A PERMANENT SHORTER WEEK', GW], [PH.pto, tExtra, '→ OR EXTRA PAID TIME OFF', GW]];
  const ulOut = 1 - smooth(span(t, tSell - .3, tSell + .1));
  UL.forEach(([ph, t0, label, col]) => {
    const u = span(t, t0 - .1, t0 + .5); if (u <= 0) return; const rs = phraseRects(ph), last = rs[rs.length - 1];
    ctx.save(); ctx.globalAlpha *= ulOut; ctx.fillStyle = rgba(mixHex(GOLD.shade, KG, .5), .9); rs.forEach(([x, y, w]) => ctx.fillRect(x, y + 8, w * expoOut(u), 3));
    ctx.strokeStyle = rgba(GOLD.lit, .7 * span(u, .4, 1)); ctx.lineWidth = 2; ctx.setLineDash([5, 6]); ctx.beginPath(); ctx.moveTo(last[0] + last[2] + 12, last[1] - 10); ctx.lineTo(DOC[0] + DOC[2] + 24, last[1] - 10); ctx.stroke(); ctx.restore();
    caps(ctx, label, DOC[0] + DOC[2] + 40, last[1] - 3, span(u, .3, 1) * ulOut, { size: 21, col, spacing: .12 });
  });
  // small print at the foot of the paper (the paper's own caveat)
  T(ctx, '“These ideas are intentionally early and exploratory …”', dx + DPAD, dy + dh - 36, { size: 24, serif: true, col: PAPER.ink2, a: span(t, s.w('proposed') - .1, s.w('proposed') + .5) });
  // 1.19: the stamp; 1.20 IN WRITING beside the marked words
  K.stamp(ctx, 'SELLS A.I.', dx + dw - 170, dy + 76, span(t, tSell - .1, tSell + .3), { col: CYAN.body, size: 40, rot: -.12 });
  const m0 = mr[mr.length - 1];
  ctx.restore();
  const wp = camPt2(c, DOC[0] + DOC[2] + 40, m0[1] - 4);
  caps(ctx, 'IN WRITING', wp[0], wp[1], span(t, tWrit - .1, tWrit + .35), { size: 34, col: GW, spacing: .22 });
  K.source(ctx, 'SOURCE: OPENAI · INDUSTRIAL POLICY FOR THE INTELLIGENCE AGE: IDEAS TO KEEP PEOPLE FIRST · APR 2026', span(t, s.a + .3, s.a + .8));
}

// ================================================================ S3 1.21: the deal at the table; saved hours through the seal → a four-day week
const TB = { cx: 960, cy: 560, w: 1300, depth: 260 };
const CT = [845, 478, 230, 230 * DOC[3] / DOC[2]];   // the contract on the table (the OpenAI paper lands on it: same aspect as the paper)
const SEAL = [CT[0] + CT[2] / 2, CT[1] + CT[3] / 2], DISC = [270, 520], ROW = { x: 1250, y: 215, w: 100, h: 84, gap: 16 };   // the row clears the far side (heads) and the HUD zone
// the camera: a slow push towards the contract while the deal is struck, holding through the hours and the week
function camS3(t, s) { return { z: 1 + .1 * sineIO(span(t, s.a + .6, s.w('a law') + .4)), fx: SEAL[0], fy: SEAL[1] - 40 }; }
const ctS3 = (t, s) => { const c = camS3(t, s); return zr(CT, c.z, c.fx, c.fy); };
function drawS3(ctx, t, s) {
  const tDeal = s.w('a deal'), tLaw = s.w('a law'), tSave = s.w('A.I. saves'), tWeek = s.w('shorter week'), tFull = s.w('full pay'), c = camS3(t, s);
  K.ground(ctx, t, { glow: [960, 420, 1000, .3], stars: 0 });
  ctx.save(); zoomAt(ctx, c.z, c.fx, c.fy);
  K.negotiationTable(ctx, t, { ...TB, n: 4, u: 1, lamp: 1 });
  // the contract
  ctx.fillStyle = rgba(P.night0, .45); ctx.beginPath(); ctx.roundRect(CT[0] + 8, CT[1] + 12, CT[2], CT[3], 6); ctx.fill();
  ctx.fillStyle = K.lin(ctx, CT[0], CT[1], CT[0] + CT[2], CT[1] + CT[3], [[0, PAPER.lit], [1, PAPER.body]]); ctx.beginPath(); ctx.roundRect(CT[0], CT[1], CT[2], CT[3], 6); ctx.fill();
  ctx.fillStyle = rgba(PAPER.ink2, .55); for (let k = 0; k < 6; k++) ctx.fillRect(CT[0] + 20, CT[1] + 24 + k * 18, CT[2] * (k === 5 ? .4 : .8), 3);
  ctx.strokeStyle = rgba(PAPER.ink, .6); ctx.lineWidth = 2; for (const sx of [CT[0] + 22, CT[0] + CT[2] - 96]) { ctx.beginPath(); ctx.moveTo(sx, CT[1] + CT[3] - 20); ctx.lineTo(sx + 74, CT[1] + CT[3] - 20); ctx.stroke(); }
  // the two sides sign on "contract": a signature runs along each line, the near side first, then the far side
  [[CT[0] + 22, s.w('contract') - .1], [CT[0] + CT[2] - 96, s.w('contract') + .2]].forEach(([sx, t0], k) => {
    const u = span(t, t0, t0 + .6); if (u <= 0) return; const n = 30, m = Math.max(2, Math.ceil(n * sineIO(u))), by = CT[1] + CT[3] - 25;
    ctx.save(); ctx.strokeStyle = rgba(PAPER.ink, .85); ctx.lineWidth = 2.2; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath();
    for (let i = 0; i < m; i++) { const q = i / (n - 1), x = sx + 4 + q * 64, y = by - 7 * Math.sin(q * 12 + k * 2) * (1 - .5 * q) - 3 * Math.sin(q * 25 + k); if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y); }
    ctx.stroke(); ctx.restore();
  });
  // the machine (the hours it saves come from here)
  K.machine(ctx, DISC[0], DISC[1], 42, t, { think: .4 + .4 * span(t, tSave - .5, tSave + .3) * (1 - span(t, tSave + 1.6, tSave + 2.2)) });
  // the seal lands on "a deal"
  const su = span(t, tDeal - .05, tDeal + .4);
  // the saved hours: eight blocks out of the machine, on an arc, into the seal (each leaves a short gold trail)
  for (let j = 0; j < 8; j++) {
    const t0 = tSave - .45 + j * .13, u = span(t, t0, t0 + .8); if (u <= 0 || u >= 1) continue;
    const at = (q) => { const e = quartIO(q); return [lerp(DISC[0] + 40, SEAL[0], e), lerp(DISC[1] - 10, SEAL[1], e) - 150 * Math.sin(Math.PI * e), lerp(1, .45, e)]; };
    const [x, y, sc] = at(u), a = 1 - smooth(span(u, .82, 1));
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = 'round';   // a short light trail behind the block
    for (let q = 0; q < 6; q++) { const p0 = at(Math.max(0, u - q * .025)), p1 = at(Math.max(0, u - (q + 1) * .025));
      ctx.strokeStyle = rgba(GOLD.lit, .3 * a * (1 - q / 6)); ctx.lineWidth = 10 * p0[2] * (1 - q / 8); ctx.beginPath(); ctx.moveTo(p0[0], p0[1]); ctx.lineTo(p1[0], p1[1]); ctx.stroke(); }
    ctx.restore();
    K.hourBlock(ctx, x - 28 * sc, y - 21 * sc, 56 * sc, 42 * sc, { glow: .5, a });
  }
  if (su > 0) { const fl = pulse(t, tSave + .5, 1.4); if (fl > 0) halo(ctx, SEAL[0], SEAL[1], 120, .55 * fl, GOLD.lit, GOLD.core);
    K.seal(ctx, 'round', SEAL[0], SEAL[1], 50, su, t, { label: 'DEAL' }); }
  // out of the seal: the four-day week MON–THU, up to its row; FULL PAY under it
  for (let i = 0; i < 4; i++) {
    const u = span(t, tWeek - .25 + i * .12, tWeek + .5 + i * .12); if (u <= 0) continue; const e = quartIO(u);
    const tx = ROW.x + i * (ROW.w + ROW.gap), w = lerp(24, ROW.w, e), h = lerp(20, ROW.h, e), x = lerp(SEAL[0], tx + ROW.w / 2, e), y = lerp(SEAL[1], ROW.y + ROW.h / 2, e) - 90 * Math.sin(Math.PI * e);
    dayTile(ctx, [x - w / 2, y - h / 2 + drift(t, 2, i) * e, w, h], { col: mixHex(C1.deep, C1.col, .6), label: ['MON', 'TUE', 'WED', 'THU'][i], lu: span(u, .6, 1), glow: .3 * e });
  }
  ctx.restore();
  caps(ctx, 'A LAW OR A CONTRACT', 520, 230, span(t, tLaw - .1, tLaw + .35), { size: 34, col: P.cream, align: 'center', spacing: .22 });
  const fp = zr([ROW.x + (4 * ROW.w + 3 * ROW.gap) / 2, ROW.y + ROW.h + 62, 1, 1], c.z, c.fx, c.fy);
  caps(ctx, 'FULL PAY', fp[0], fp[1], span(t, tFull - .1, tFull + .35), { size: 36, col: GW, align: 'center', spacing: .26 });
}

// ================================================================ S4 1.22–1.24: THE TIMESHEET out of the clock: line 1 fills, 40 → 32 (wow), step 1
const BIG = { x: 960, y: 505, w: 520 }, BG = K.sheetGeom(BIG.x, BIG.y, BIG.w), BGR = [BG.x0, BG.y0, BG.w, BG.h];
const L1 = BG.lines[0], L1C = [L1[0] + L1[2] / 2, L1[1] + L1[3] / 2];
function camS4(t, s) {   // still for the fill, a push onto line 1 for the roll (wow), back out for "first step" and a little past it
  const tF = s.w('Forty becomes'), t24 = s.r('1.24'), pin = sineIO(span(t, tF - .45, tF + .7)), pout = sineIO(span(t, t24 - .1, t24 + 1.3));
  const z = 1 + .45 * pin * (1 - pout) - .04 * pout + .01 * Math.sin(t * .5) * (1 - pin);
  return { z, fx: lerp(960, L1C[0], pin * (1 - pout)), fy: lerp(505, L1C[1], pin * (1 - pout)) };
}
const NUM = { x: 1390, y: 476, size: 230 };   // the big number (screen space, beside line 1 when the camera is close)
// where the "32" of line 1's sub ("40 → 32 HOURS · FULL PAY") sits on the sheet: the big number lands there
const SUB32 = [BG.texts[0][0] + BIG.w * .003 + K.measure('40 → ', BIG.w * .023) * 1.1, L1[1] + L1[3] * .8];
function drawS4(ctx, t, s) {
  const R1 = s.r('1.22'), tNo = s.w('no to'), tF = s.w('Forty becomes'), t32 = s.w('thirty-two'), t24 = s.r('1.24'), tStep = s.w('first step'), tGoal = s.w('not the'), c = camS4(t, s);
  K.ground(ctx, t, { glow: [960, 470, 1050, .4], col: mixHex(P.blue0, C1.col, .12), stars: 30, seed: 45 });
  const roll = span(t, t32 - .2, t32 + .5), v = Math.round(lerp(40, 32, quartIO(roll))), into = quartIO(span(t, t24 - .2, t24 + .7));
  const fill = span(t, R1 + .3, R1 + 1.5);   // = the clock's FILL for line 1 (scenes/hud.mjs)
  ctx.save(); zoomAt(ctx, c.z, c.fx, c.fy);
  K.timesheet(ctx, t, { ...BIG, lit: 0, ink: 1, header: 1, lines: [{ fill, sub: into > .62 ? C1.sub : '40 HOURS · FULL PAY' }],
    box: { glow: .35 * span(t, tGoal, tGoal + .5) + .15 * Math.sin(t * 2.2) * span(t, tGoal, tGoal + .5) } });
  if (span(t, tNo - .1, tNo + .3) > 0) halo(ctx, L1C[0], L1C[1], L1[2] * .7, .22 * pulse(t, tNo, 1.4), C1.col, GOLD.core);
  ctx.restore();
  // the wow: 40 rolls to 32 beside line 1, then drops into it
  const nu = span(t, tF - .1, tF + .3); if (nu > 0 && into < 1) {
    const l1 = zr([SUB32[0], SUB32[1], 10, 10], c.z, c.fx, c.fy), x = lerp(NUM.x, l1[0], into), y = lerp(NUM.y, l1[1], into), sz = lerp(NUM.size, 15 * c.z, into);
    const land = pulse(t, t32 + .45, .9); if (land > 0) halo(ctx, x + sz * .5, y - sz * .35, sz * 1.2, .55 * land, KG, GOLD.core);
    ctx.save(); ctx.globalAlpha *= clamp(nu * 2) * (1 - smooth(span(into, .7, 1)));
    T(ctx, String(v), x, y, { size: sz, serif: true, col: mixHex(P.cream, GW, quartIO(roll)), glow: true });
    caps(ctx, 'HOURS A WEEK · FULL PAY', x + 6, y + sz * .22, 1 - smooth(span(into, 0, .3)), { size: 24, col: P.cream, spacing: .2 });
    ctx.restore();
  }
  caps(ctx, 'STEP 1', 1430, 520, span(t, tStep - .1, tStep + .35), { size: 44, col: GW, spacing: .26 });
  caps(ctx, 'NOT THE GOAL', 1430, 574, span(t, tGoal - .1, tGoal + .35), { size: 30, col: P.cream, spacing: .24 });
}
const boxS4 = (t, s) => { const c = camS4(t, s), b = BG.box; return zr([b[0] + 8, b[1] + 8, b[2] - 16, b[3] - 16], c.z, c.fx, c.fy); };

// ================================================================ S5 1.25: Thursday evening at your bench; the four-day week in a closed frame
const FRM = [500, 150, 680, 196], LAMP = [1372, 352, 34], YB = { x: 1240, y: 812, h: 330 }, BENCH = { x0: 300, x1: 1640, top: 600 };
function camS5(t, s) { return 1 + .04 * sineIO(span(t, s.a, s.r('1.26'))); }
function drawS5(ctx, t, s) {
  const tStill = s.w('still a'), tSay = s.w("can't say"), z = camS5(t, s);
  K.ground(ctx, t, { glow: [LAMP[0], LAMP[1] + 200, 800, .3], col: '#3a2a52', stars: 0 });
  ctx.save(); zoomAt(ctx, z, 900, 420);
  ctx.fillStyle = K.lin(ctx, 0, 0, 0, H, [[0, '#12163e'], [.7, '#181c48'], [1, '#0d1036']]); ctx.fillRect(-200, -200, W + 400, H + 400);
  // the window (night outside)
  ctx.fillStyle = '#070b26'; ctx.fillRect(84, 176, 300, 330); ctx.fillStyle = K.lin(ctx, 0, 190, 0, 490, [[0, '#0b1446'], [1, '#22306e']]); ctx.fillRect(98, 190, 272, 302);
  for (let i = 0; i < 9; i++) { const sx = 110 + ((i * 97) % 250), sy = 210 + ((i * 53) % 120); ctx.fillStyle = rgba('#cfd8ff', .25 + .2 * Math.sin(t * .8 + i)); ctx.fillRect(sx, sy, 2, 2); }
  ctx.fillStyle = '#070b26'; ctx.fillRect(230, 190, 8, 302); ctx.fillRect(98, 330, 272, 8);
  // the closed frame on the wall: MON–THU, no NO box (THU lit: today)
  ctx.fillStyle = rgba(P.night0, .45); ctx.beginPath(); ctx.roundRect(FRM[0] + 10, FRM[1] + 14, FRM[2], FRM[3], 10); ctx.fill();
  ctx.fillStyle = '#0c1240'; ctx.beginPath(); ctx.roundRect(FRM[0], FRM[1], FRM[2], FRM[3], 10); ctx.fill();
  ctx.strokeStyle = mixHex(STEEL.shade, STEEL.deep, .35); ctx.lineWidth = 10; ctx.stroke(); ctx.strokeStyle = rgba(STEEL.lit, .25); ctx.lineWidth = 2; ctx.stroke();
  for (let i = 0; i < 4; i++) { const tw = 146, x = FRM[0] + 22 + i * (tw + 14); dayTile(ctx, [x, FRM[1] + 22, tw, FRM[3] - 44], { col: mixHex(C1.deep, C1.col, i === 3 ? .75 : .45), label: ['MON', 'TUE', 'WED', 'THU'][i], glow: i === 3 ? .4 + .2 * Math.sin(t * 1.3) : 0 }); }
  // the bench lamp (the iris leaves through it) and its pool of light
  ctx.strokeStyle = '#0a0e30'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(LAMP[0], -20); ctx.lineTo(LAMP[0], LAMP[1] - 30); ctx.stroke();
  ctx.fillStyle = '#1a1c44'; ctx.beginPath(); ctx.moveTo(LAMP[0] - 64, LAMP[1] + 6); ctx.lineTo(LAMP[0] - 26, LAMP[1] - 30); ctx.lineTo(LAMP[0] + 26, LAMP[1] - 30); ctx.lineTo(LAMP[0] + 64, LAMP[1] + 6); ctx.closePath(); ctx.fill();
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = K.lin(ctx, 0, LAMP[1], 0, BENCH.top + 40, [[0, rgba(WIN.lit, .2)], [1, rgba(WIN.lit, .05)]]);
  ctx.beginPath(); ctx.moveTo(LAMP[0] - 60, LAMP[1] + 6); ctx.lineTo(LAMP[0] + 60, LAMP[1] + 6); ctx.lineTo(LAMP[0] + 300, BENCH.top + 40); ctx.lineTo(LAMP[0] - 300, BENCH.top + 40); ctx.closePath(); ctx.fill(); ctx.restore();
  halo(ctx, LAMP[0], LAMP[1] + 8, 120, .6, WIN.lit, WIN.core); ctx.fillStyle = rgba(WIN.core, .95); ctx.beginPath(); ctx.ellipse(LAMP[0], LAMP[1] + 6, 58, 8, 0, 0, 7); ctx.fill();
  // the bench and its tools
  ctx.fillStyle = '#2b2440'; ctx.fillRect(BENCH.x0, BENCH.top, BENCH.x1 - BENCH.x0, 22); ctx.fillStyle = '#16142e'; ctx.fillRect(BENCH.x0 + 20, BENCH.top + 22, BENCH.x1 - BENCH.x0 - 40, 170);
  ctx.fillStyle = rgba(WIN.lit, .25); ctx.fillRect(LAMP[0] - 280, BENCH.top, 560, 3);
  ctx.fillStyle = '#4a3a2c'; ctx.fillRect(1010, BENCH.top - 26, 120, 26); ctx.fillStyle = '#6a5440'; ctx.fillRect(1020, BENCH.top - 36, 60, 10);
  // a bench vice (base, two jaws, the screw and its handle)
  ctx.fillStyle = '#2e3a66'; ctx.fillRect(1452, BENCH.top - 14, 96, 14); ctx.fillRect(1462, BENCH.top - 52, 30, 38); ctx.fillRect(1510, BENCH.top - 52, 30, 38);
  ctx.fillStyle = rgba(STEEL.lit, .35); ctx.fillRect(1462, BENCH.top - 52, 30, 3); ctx.fillRect(1510, BENCH.top - 52, 30, 3);
  ctx.strokeStyle = '#2e3a66'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(1540, BENCH.top - 32); ctx.lineTo(1590, BENCH.top - 32); ctx.stroke();
  ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(1590, BENCH.top - 54); ctx.lineTo(1590, BENCH.top - 10); ctx.stroke();
  // you: at the bench, hands on the work, Thursday evening
  K.you(ctx, YB.x, YB.y, YB.h, { dir: -1, armR: [.95 + .03 * Math.sin(t * 1.1), 1.45], armL: [.8, 1.3], look: -.2, lean: .05, back: .2 });
  ctx.restore();
  caps(ctx, "STILL A WEEK", 840, 420, span(t, tStill - .1, tStill + .35), { size: 34, col: P.cream, align: 'center', spacing: .24 });
  caps(ctx, "YOU CAN'T SAY NO TO", 840, 468, span(t, tSay - .25, tSay + .25), { size: 34, col: GW, align: 'center', spacing: .24 });
}
const lampS5 = (t, s) => { const z = camS5(t, s), p = [900 + (LAMP[0] - 900) * z, 420 + (LAMP[1] + 6 - 420) * z]; return [p[0], p[1], 60 * z]; };

// ================================================================ S6 1.26–1.28: the night town, the mission, SUBSCRIBE (no logo), the clock glows
function camS6(t, s) { const u = sineIO(span(t, s.a, s.r('1.28') + 1.5)); return { x: 0, y: lerp(-30, 0, u), z: lerp(1.14, 1.0, u), fx: 960, fy: 640 }; }
function drawS6(ctx, t, s) {
  const tSo = s.w('so that'), tWant = s.r('1.27'), tSub = s.w('Then subscribe'), c = camS6(t, s);
  K.sheetWorld(ctx, t, { cam: c, lit: .3, dawn: 0, home: 1, halls: 1, stars: 1,
    sheet: { a: 0 },   // the town without its sun (no 5th leitbild visit)
    you: { x: 1180 - 22 * (t - s.a), h: 110, walk: 22 * (t - s.a), dir: -1, look: .1 } });
  // people walking home on the walkway (indigo), you among them
  K.view(ctx, c, 1, () => {
    [[640, 1, 0], [820, -1, 1.3], [1460, -1, 2.1], [1580, -1, .7]].forEach(([x0, d, ph]) => { const dist = 20 * (t - s.a); K.person(ctx, x0 + d * dist, WORLD.gy, 104 + ph * 4, { dir: d, walk: K.walkPhase(dist, 104) + ph, light: 1 }); });
  });
  caps(ctx, 'THIS CHANNEL EXISTS FOR ONE REASON', 960, 168, span(t, s.a + .25, s.a + .75) * (1 - .45 * span(t, tSo - .3, tSo + .3)), { size: 22, col: P.cream, align: 'center', spacing: .24 });
  caps(ctx, 'SO THAT SUPERINTELLIGENCE', 960, 236, span(t, tSo - .1, tSo + .4), { size: 40, col: GW, align: 'center', spacing: .2 });
  caps(ctx, 'GOES WELL FOR EVERYBODY', 960, 290, span(t, s.w('goes well') - .1, s.w('goes well') + .4), { size: 40, col: GW, align: 'center', spacing: .2 });
  // SUBSCRIBE: a soft light, no logo
  const su = span(t, tSub - .1, tSub + .4);
  if (su > 0) { const x = 960, y = 372, w = 300, h = 64, e = expoOut(su);
    halo(ctx, x, y, 240 * e, .35 * su + .1 * Math.sin(t * 3) * su, GOLD.lit, GOLD.core);
    ctx.save(); ctx.globalAlpha *= clamp(su * 2); ctx.fillStyle = rgba(mixHex(GOLD.lit, P.cream, .4), .92); ctx.beginPath(); ctx.roundRect(x - w * e / 2, y - h / 2, w * e, h, h / 2); ctx.fill(); ctx.restore();
    caps(ctx, 'SUBSCRIBE', x, y + 11, span(su, .4, 1), { size: 30, col: SHEET.ink, align: 'center', spacing: .3 }); }
  // the clock glows (drawn under the HUD)
  const hg = span(t, tWant - .2, tWant + .6) * (.7 + .3 * Math.sin(t * 2.4)) + .6 * pulse(t, tSub + .3, 1.2);
  if (hg > 0) halo(ctx, K.HUD.x, K.HUD.y, 150, .4 * hg, GOLD.lit, GOLD.core);
}

export default async function c04(Tm, R) {
  const S1 = { id: '1.15', out: { k: 'fn', lead: 1, dur: 2.5, fn: B.tiltFn({ dir: -1, dim: .35, seam: .5 }) }, draw: drawS1 };
  const S2 = { id: '1.17', pre: .15, out: { k: 'fn', lead: .5, dur: 1.5, fn: B.objFlyFn((t) => docS2(t, S2.h), (t) => ctS3(t, S3.h), { ease: sineIO, radius: 8, bgTo: .4, fadeFrom: .7, fadeTo: 1, arc: 60, rot: -.05 }) }, draw: drawS2 };
  const S3 = { id: '1.21', pre: .3, out: { k: 'fn', lead: .55, dur: 1.5, fn: K.morphFn(() => { const g = K.hudGeom(); return [g.x0, g.y0, g.w, g.h]; }, (t) => zr(BGR, camS4(t, S4.h).z, camS4(t, S4.h).fx, camS4(t, S4.h).fy), { ease: sineIO, pushA: .96, radius: 14, fade: .12 }) }, draw: drawS3 };
  const S4 = { id: '1.22', out: { k: 'portal', lead: .5, dur: 3, ease: K.trapEase(.3), zlin: .25, dimA: .85, dimFrom: .08, dimCol: NIGHT.a, fadeTo: .25, radius: 8, win: (t) => boxS4(t, S4.h) }, draw: drawS4 };
  const S5 = { id: '1.25', pre: .3, out: { k: 'fn', lead: .4, dur: 1.5, fn: irisFn((t) => lampS5(t, S5.h), { pushA: .4, ease: sineIO }) }, draw: drawS5 };
  const S6 = { id: '1.26', pre: .25, out: { k: 'fn', lead: .5, dur: 1.3, fn: K.lineOutFn(2) }, draw: drawS6 };
  return [S1, S2, S3, S4, S5, S6];
}
