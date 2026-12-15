// Film 98 · c03 · B1 (rows 2.01 – 2.13). Every time comes from the words of audio/timing.json (s.w / s.r) or the mid-roll (Tm.MR(1)).
// E '2.01' THE TEST, ONE LONG TRUCK (the camera moves right through one archive story):
//    MR 1 opens on the round lid of an archive box (same centre and radius as the bottleneck's mouth); the box tilts into view, the lid lifts:
//    THE TEST · RUN BEFORE · 2.02 a file card HIV · 2001 rises out of it, a bottle of triple therapy hops out · 2.03 a price tag swings onto
//    the bottle: $350 PER PATIENT, PER YEAR · CIPLA, INDIA → DOCTORS WITHOUT BORDERS · LESS THAN $1 A DAY · 2.04 a gold check starts and
//    stops halfway: PROBLEM SOLVED? · 2.05 its stroke flattens into the base line of 40 figures, one lit: 1 IN 40 · 2.06 the 39 dim
//    figures fold up into the header of the WHO resolution (AFR/RC54/R5, 2004), its own words marked 1 and 2 · 2.07 line 1 lifts off: PRICE
//    · 2.08 line 2: PEOPLE · 2.09 both become iron weights on a shelf, tied to a medicine box that cannot move: STILL TODAY · the box drops
//    back behind the shelf and the shelf's gold edge rolls down into the ARRIVALS BOARD           (pixel-matched cut: both shots draw it)
// G '2.10' THE ARRIVALS BOARD (the wow: split-flaps, no clock): POOREST COUNTRIES · 2.11 status flaps 8 YEARS LATE (steel: "late" is
//    steel, MOTION.md) · 2.12 a row under it: GOAL 2050 · ON TIME (gold) · 2.13 the board folds small and flies into the HUD's corner
//    (BOARD_RECT, it becomes the mini board), the ON TIME row stays: SO WHAT WOULD IT TAKE?      carrier: IRIS out of the board's step pip →
import * as K from '../lib/f98_kit.mjs';
import * as B from '../lib/f98_b1.mjs';
import { BOARD_RECT, miniBoard } from './hud.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, expoIn, big, caps, GOLD, INK, STEEL, PAPER, NIGHT } = K;
const { ease, zoomAt, sayLine, arcPt } = B;

// ---------------------------------------------------------------- the board (shared by E's last second and G: the cut is pixel-matched)
const BD = { x: 260, y: 300, w: 1400, size: 48 }, HEADH = BD.size * 1.5, RH = BD.size * 1.18 + BD.size * .5, BH = HEADH + BD.size * 1.3 + 2 * RH + BD.size * .5;
const rowY = (i) => BD.y + HEADH + BD.size * .9 + BD.size * .45 + i * RH, STX = BD.x + BD.w - BD.size * .6 - 14 * (BD.size * .8);
const ground3 = (ctx, t) => K.ground(ctx, t, { glow: [960, 470, 1050, .42], stars: 40, seed: 61 });
// tm: the words the board reacts to; o { unroll 0..1, noRow1 (the GOAL row is drawn apart), fly 0..1 }
function board(ctx, t, tm, o = {}) {
  const ur = clamp(o.unroll ?? 1); if (ur <= 0) return;
  const rows = [
    { where: 'POOREST COUNTRIES', whereF: span(t, tm.arr + .2, tm.arr + 1.3), status: '8 YEARS LATE', f: span(t, tm.eight - .12, tm.eight + .8), in: 1 },
    { where: 'GOAL 2050', whereF: span(t, tm.goal - .1, tm.goal + .8), status: 'ON TIME', f: span(t, tm.on - .12, tm.on + .7), warm: true, in: o.noRow1 ? 0 : span(t, tm.goal - .3, tm.goal) },
  ];
  ctx.save(); ctx.beginPath(); ctx.rect(BD.x - 40, BD.y - 4, BD.w + 80, 4 + (BH + 40) * expoOut(ur)); ctx.clip();
  K.arrivalsBoard(ctx, t, { ...BD, u: 1, rows, bar: .08 + .14 * span(t, tm.arr, tm.arr + 6) });
  ctx.restore();
  // the status cells light as they flap: steel for LATE, gold for ON TIME
  const sg = Math.max(0, 1 - Math.abs(t - tm.eight - .45) / .9), gg = Math.max(0, 1 - Math.abs(t - tm.on - .45) / .9) * (o.noRow1 ? 0 : 1);
  if (sg > 0) K.halo(ctx, STX + 270, rowY(0) + 28, 420, .2 * sg, rgba(STEEL.lit, 1), STEEL.core);
  if (gg > 0) K.halo(ctx, STX + 270, rowY(1) + 28, 420, .26 * gg, rgba(GOLD.lit, 1), GOLD.core);
  // "next to the poorest countries": a gold marker slides in front of the row
  const pk = span(t, tm.poor - .15, tm.poor + .35) * (1 - (o.fly ?? 0));
  if (pk > 0) { const y = rowY(0) + BD.size * .59, dx = 30 * (1 - expoOut(pk)); ctx.fillStyle = rgba(GOLD.lit, .9 * pk); ctx.beginPath(); ctx.moveTo(BD.x - 18 - dx, y); ctx.lineTo(BD.x - 46 - dx, y - 16); ctx.lineTo(BD.x - 46 - dx, y + 16); ctx.closePath(); ctx.fill(); }
}
// the GOAL 2050 · ON TIME row on its own (2.13: it stays when the board flies)
function goalRow(ctx, t, tm, dy = 0) {
  ctx.save(); ctx.translate(0, dy);
  K.flapText(ctx, BD.x + BD.size * .6, rowY(1), BD.size, '', 'GOAL 2050', span(t, tm.goal - .1, tm.goal + .8), { cells: 9, seed: 12 });
  K.flapText(ctx, STX, rowY(1), BD.size, '', 'ON TIME', span(t, tm.on - .12, tm.on + .7), { cells: 14, seed: 38, warm: [...Array(14).keys()] });
  const gg = Math.max(0, 1 - Math.abs(t - tm.on - .45) / .9); if (gg > 0) K.halo(ctx, STX + 270, rowY(1) + 28, 420, .26 * gg, rgba(GOLD.lit, 1), GOLD.core);
  ctx.restore();
}

export default async function c03(Tm, R) {
  const MR1 = Tm.MR(1), WX = 900;   // WX: where the truck ends (world x of the screen's left edge from 2.05 on)
  const BOX = { x: 700, y: 560, r: 150, h: 200 }, BOT = [1180, 730, 240], CHK = [1800, 560, 300];
  const camE = (t, s) => 300 * quartIO(span(t, s.r('2.03') - .3, s.r('2.03') + 1.0)) + (WX - 300) * sineIO(span(t, s.r('2.05') - .5, s.r('2.05') + 1.1));
  const tmBoard = (s) => ({ arr: s.w('arrivals board'), poor: s.w('poorest'), eight: s.w('eight years'), goal: s.w('goal'), on: s.w('on time') });
  // ================================================================ E the test (2.01 – 2.09)
  const E = { id: '2.01', pre: R['2.01'] - MR1, out: { k: 'cut' },
    draw(ctx, t, s) {
      const tT = s.w('test before'), tB4 = s.w('before'), t02 = s.r('2.02'), tHIV = s.w('HIV'), tInd = s.w('Indian'), tOff = s.w('offered'), tAid = s.w('aid group'), tLess = s.w('less than'), tDol = s.w('dollar');
      const t04 = s.r('2.04'), tSol = s.w('solved'), t05 = s.r('2.05'), tOnly = s.w('only one'), tOne = s.w('one in'), tFor = s.w('forty'), tNeed = s.w('needed it'), t06 = s.r('2.06'), tTwo = s.w('two main'), tCost = s.w('cost too'), tFew = s.w('too few');
      const t07 = s.r('2.07'), tPeo = s.w('people', 2), t09 = s.r('2.09'), tHold = s.w('hold'), tBack = s.w('back today'), tTod = s.w('today'), t10 = s.r('2.10');
      const cx = camE(t, s); ground3(ctx, t);
      ctx.save(); ctx.translate(-cx, 0);
      // --- 2.01 the archive box: from the round lid seen from straight above (the cut) to a box at an angle; the lid lifts
      // sine-out from the very first frame after the mid-roll (no dead frames after the ad): fast tilt off the matched circle, long settle
      const st = Math.sin(Math.PI / 2 * span(t, MR1, s.r('2.01') + .5)), boxOut = span(t, t05 - 1.0, t05 + .1);
      const bx = lerp(960, BOX.x, st), by = lerp(470, BOX.y, st), br = lerp(90 / 1.03, BOX.r, st), lid = span(t, tT - .1, tT + .8);
      if (boxOut < 1) { ctx.save(); ctx.translate(0, 700 * boxOut * boxOut); B.roundBox(ctx, bx, by, br, BOX.h, t, { tilt: lerp(1, .45, st), lid, label: 'ARCHIVE' }); ctx.restore(); }
      // the file card rises out of the opening (clipped at the opening's centre line: it comes out of the box)
      const cu = span(t, t02, t02 + .9), cy = lerp(BOX.y + 60, 300, expoOut(cu));
      if (cu > 0 && boxOut < 1) {
        ctx.save(); ctx.translate(0, 700 * boxOut * boxOut); ctx.beginPath(); ctx.rect(BOX.x - 220, -300, 440, BOX.y + 300); ctx.clip();
        B.paper(ctx, BOX.x - 130, cy - 85, 260, 170);
        K.T(ctx, 'HIV', BOX.x, cy + 18, { size: 76, serif: true, col: PAPER.ink, align: 'center', a: span(t, tHIV - .15, tHIV + .2) });
        K.T(ctx, '2001', BOX.x, cy + 60, { size: 22, weight: 700, col: PAPER.ink2, align: 'center', spacing: .3, a: span(t, tHIV, tHIV + .3) });
        ctx.restore();
      }
      // --- 2.02 the bottle of triple therapy hops out and lands; 2.03 the price tag
      const hop = span(t, tHIV + .25, tHIV + .95);
      if (hop > 0 && boxOut < 1) {
        const [hx, hy] = arcPt([BOX.x + 20, BOX.y - 40], [BOT[0], BOT[1]], 260, sineIO(hop)), land = span(t, tHIV + .95, tHIV + 1.3), sq = Math.sin(Math.PI * land) * .8;
        ctx.save(); ctx.translate(0, 700 * boxOut * boxOut);
        B.pillBottle(ctx, hx, hy, BOT[2], t, { rot: .9 * (1 - sineIO(hop)), sq, label: 'TRIPLE\nTHERAPY' });
        const tu = span(t, tOff - .2, tOff + .9);
        if (tu > 0) { ctx.strokeStyle = rgba(PAPER.edge, .9 * clamp(tu * 4)); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(BOT[0] + 50, BOT[1] - BOT[2] + 22); ctx.quadraticCurveTo(BOT[0] + 150, BOT[1] - BOT[2] - 14, BOT[0] + 250, BOT[1] - BOT[2] - 8); ctx.stroke();
          K.priceTag(ctx, BOT[0] + 250, BOT[1] - BOT[2] - 8, 300, t, { u: tu, head: 'OFFER · 7 FEB 2001', title: '$350', lines: ['PER PATIENT, PER YEAR'] }); }
        ctx.restore();
      }
      // --- 2.04 a gold check starts … and stops halfway; 2.05 its stroke flattens into a base line
      const ck = span(t, t04 - .1, t04 + .7), fl = ease(t, t05 - .3, t05 + .6), LN = [WX + 260, 640, WX + 1660];
      if (ck > 0) {
        const [x, y, sz] = CHK, p0 = [x - sz * .42, y], p1 = [x - sz * .12, y + sz * .3], p2 = [x + sz * .48, y - sz * .38], L1 = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]), L2 = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
        const d = .64 * expoOut(ck) * (L1 + L2) + 4 * Math.sin(t * 3) * span(t, t04 + .7, t04 + 1.2), pe = d <= L1 ? [lerp(p0[0], p1[0], d / L1), lerp(p0[1], p1[1], d / L1)] : [lerp(p1[0], p2[0], (d - L1) / L2), lerp(p1[1], p2[1], (d - L1) / L2)];
        const q0 = [lerp(p0[0], LN[0], fl), lerp(p0[1], LN[1], fl)], q1 = [lerp(d > L1 ? p1[0] : pe[0], (LN[0] + LN[2]) / 2, fl), lerp(d > L1 ? p1[1] : pe[1], LN[1], fl)], q2 = [lerp(pe[0], LN[2], fl), lerp(pe[1], LN[1], fl)];
        const lf = span(t, t06 - .2, t06 + .4); if (lf < 1) { ctx.save(); ctx.globalAlpha *= 1 - lf; ctx.translate(0, -120 * sineIO(lf)); ctx.strokeStyle = mixHex(GOLD.lit, INK.sub, fl * .4); ctx.lineWidth = lerp(sz * .1, 4, fl); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(...q0); ctx.lineTo(...q1); ctx.lineTo(...q2); ctx.stroke();
        if (fl < .3) K.halo(ctx, pe[0], pe[1], 60, .5 * (1 - fl * 3), rgba(GOLD.lit, 1), GOLD.core); ctx.restore(); }
      }
      // --- 2.05 forty figures on the line: one lit (1 in 40); 2.06 they fold up into the WHO plate's header
      const fold = span(t, t06 - .2, t06 + .7);
      if (t > tOnly - .2 && fold < 1) for (let i = 0; i < 40; i++) {
        const k = span(t, tOnly - .1 + i * .018, tOnly + .3 + i * .018); if (k <= 0) continue; const lit = i === 0 ? span(t, tOne - .05, tOne + .3) : 0, dim = i ? span(t, tFor - .1, tFor + .4) : 0;
        const x0 = LN[0] + 17.5 + i * 35, e = sineIO(span(fold, i / 40 * .4, i / 40 * .4 + .6)), x = lerp(x0, WX + 560 + i * 20, e), y = lerp(LN[1], 262, e), sz = lerp(60 * expoOut(k), 12, e);
        B.figureGlyph(ctx, x, y, sz, lit > 0 ? mixHex(P.cream, GOLD.lit, lit) : mixHex(P.cream, INK.sub, dim), (1 - .55 * dim) * (1 - span(e, .8, 1)));
        if (i === 0 && lit > 0) K.halo(ctx, x, y - sz * .45, 70, .5 * lit * (1 - e), rgba(GOLD.lit, 1), GOLD.core);
      }
      ctx.restore();
      // ---------- from here on the elements sit in screen space (the truck has ended at WX)
      ctx.save(); ctx.translate(WX - cx, 0);
      // 2.06 the WHO resolution, rebuilt (its own words), the two reasons marked 1 and 2
      const pu = span(t, t06 + .1, t06 + .8), dU = span(t, t07 - 1.0, t07 + .4), drop = dU * dU;   // falls away (accelerating, no whip at the end)
      const mk1 = span(t, tCost - .1, tCost + .5), mk2 = span(t, tFew - .1, tFew + .5), mk2b = span(t, tFew + .15, tFew + .65), mk2c = span(t, tFew + .3, tFew + .8);
      if (pu > 0 && drop < 1) {
        ctx.save(); ctx.translate(0, 900 * drop);
        const res = K.doc(ctx, t, { x: 440, y: 200, w: 1040, h: 560, u: pu, rot: -.008, head: 'WHO REGIONAL COMMITTEE FOR AFRICA · AFR/RC54/R5 · 2004', size: 46, seed: 4,
          lines: ['“… limited mainly due to', 'the high cost of drugs', 'and weak health systems', 'including inadequate', 'human resources …”'],
          marks: [{ line: 1, u: mk1 }, { line: 2, u: mk2 }, { line: 3, u: mk2b }, { line: 4, u: mk2c }] });
        [[1, mk1, '1'], [2, mk2, '2']].forEach(([ln, k, n]) => { const L = res.lines[ln]; if (!L || k <= 0) return; const e = expoOut(k); ctx.fillStyle = GOLD.base; ctx.beginPath(); ctx.arc(L.x - 64, L.y - 15, 22 * e, 0, 7); ctx.fill(); K.T(ctx, n, L.x - 64, L.y - 6, { size: 26, weight: 700, col: P.night0, align: 'center', a: e }); });
        ctx.restore();
      }
      caps(ctx, 'TWO MAIN REASONS', 960, 160, span(t, tTwo - .1, tTwo + .35) * (1 - span(t, t07 - .4, t07 - .1)), { size: 26, col: GOLD.lit, align: 'center', spacing: .28 });
      // 2.07 PRICE · 2.08 PEOPLE; 2.09 the words become iron weights under a shelf, tied to a medicine box
      const SH = BD.y, wIn = span(t, t09 - .1, t09 + .7), wE = expoOut(wIn), pr = span(t, t07 - .05, t07 + .35), pe = span(t, tPeo - .1, tPeo + .3), sink = span(t, t10 - .55, t10 - .1);
      const wa = 1 - span(wIn, .2, .6);
      if (pr > 0 && wa > 0) { const x = 640, y = lerp(560, 470, wE); ctx.save(); ctx.globalAlpha *= wa; big(ctx, [['Price', .95]], x, y, lerp(120, 60, wE), pr, { align: 'center' }); ctx.restore(); K.priceTag(ctx, x + 190, y - 150, 120, t, { u: span(t, t07 + .1, t07 + .7), mini: true, n: '$', a: wa }); }
      if (pe > 0 && wa > 0) { const x = 1280, y = lerp(560, 470, wE); ctx.save(); ctx.globalAlpha *= wa; big(ctx, [['People', .95]], x, y, lerp(120, 60, wE), pe, { align: 'center' }); ctx.restore(); B.figureGlyph(ctx, x + 230, y, 96 * expoOut(span(t, tPeo, tPeo + .5)), GOLD.lit, wa); }
      if (wIn > 0) {
        const shelf = span(t, t09 - .35, t09 + .3), sw = 1400 * expoOut(shelf);
        ctx.save(); ctx.globalAlpha *= 1 - span(t, t10 - .1, t10 + .5); ctx.fillStyle = K.lin(ctx, 0, SH - 26, 0, SH, [[0, NIGHT.c], [1, NIGHT.d]]); ctx.fillRect(960 - sw / 2, SH - 26, sw, 26); ctx.restore();
        ctx.fillStyle = GOLD.base; ctx.fillRect(960 - sw / 2, SH, sw, 6);
        // the box tugs right on "hold" and "back" and is pulled back by both cords
        const tug = 16 * (Math.max(0, Math.sin(Math.PI * span(t, tHold - .05, tHold + .5))) + Math.max(0, Math.sin(Math.PI * span(t, tBack - .05, tBack + .5)))) + 3 * Math.sin(t * 9) * span(t, tHold, tHold + 2) * (1 - sink);
        const bu = span(t, t09 + .15, t09 + .55), bxx = 960 + tug, byy = lerp(SH - 300, SH, expoIn(bu));
        if (bu > 0) {
          ctx.save(); ctx.beginPath(); ctx.rect(0, -400, W, SH + 400); ctx.clip(); ctx.translate(0, 260 * expoIn(sink));
          K.medicineBox(ctx, bxx, byy, 160, t, { label: 'NEW MEDICINE', a: clamp(bu * 4) });
          ctx.restore();
          const ca = clamp(bu * 2) * (1 - sink);
          if (ca > 0) { ctx.save(); ctx.globalAlpha *= ca; ctx.strokeStyle = rgba(STEEL.lit, .8); ctx.lineWidth = 3; for (const [wx, side] of [[640, -1], [1280, 1]]) { ctx.beginPath(); ctx.moveTo(bxx + side * 70, SH - 6); ctx.lineTo(wx, SH - 2); ctx.lineTo(wx, SH + 10); ctx.stroke(); } ctx.restore(); }
        }
        for (const [wx, word, ph] of [[640, 'PRICE', 0], [1280, 'PEOPLE', 1.3]]) {
          ctx.save(); ctx.globalAlpha *= clamp(wE * 2); ctx.translate(0, -60 * (1 - wE));
          B.weight(ctx, wx, SH + 6, lerp(120, 256, wE), word, t, { cord: lerp(60, 126, wE) + tug * .3, swing: .012 * (1 + ph) });
          ctx.restore();
        }
      }
      caps(ctx, 'STILL TODAY', 960, 720, span(t, tTod - .1, tTod + .3) * (1 - span(t, t10 - .05, t10 + .3)), { size: 34, col: GOLD.lit, align: 'center', spacing: .3 });
      ctx.restore();
      // the board rolls down from the shelf's gold edge (the same function as G draws: the cut to G is invisible)
      const ur = span(t, t10 - .1, t10 + .6);
      if (ur > 0) board(ctx, t, tmBoard(s), { unroll: ur });
      // type outside the world
      const oT = 1 - span(t, t02 - .4, t02 - .1);
      caps(ctx, 'THE TEST', 1260, 400, span(t, tT - .15, tT + .25) * oT, { size: 28, col: GOLD.lit, spacing: .3 });
      sayLine(ctx, t, [['run', s.w('run that')], ['before.', tB4]], 1256, 490, 92, { out: oT });
      const o3 = 1 - span(t, t04 - .4, t04 - .1);
      caps(ctx, 'CIPLA, INDIA', 960, 172, span(t, tInd - .1, tInd + .35) * o3, { size: 28, col: P.cream, align: 'center', spacing: .24 });
      caps(ctx, '→ DOCTORS WITHOUT BORDERS', 960, 214, span(t, tAid - .1, tAid + .35) * o3, { size: 24, col: INK.sub, align: 'center', spacing: .2 });
      big(ctx, [['Less than ', 0], ['$1', .95], [' a day', 0]], 960, 320, 84, span(t, tLess - .1, tDol + .2) * o3, { align: 'center' });
      sayLine(ctx, t, [['Problem', t04], ['solved?', tSol, .95]], 960, 250, 88, { align: 'center', out: 1 - span(t, t05 - .2, t05 + .1) });
      const o5 = 1 - span(t, t06 - .3, t06);
      big(ctx, [['1', .95], [' in 40', 0]], 960, 430, 130, span(t, tOne - .1, tOne + .35) * o5, { align: 'center' });
      caps(ctx, 'WHO NEEDED IT GOT IT', 960, 500, span(t, tNeed - .1, tNeed + .35) * o5, { size: 28, col: P.cream, align: 'center', spacing: .26 });
      K.source(ctx, 'WHO AFRICA REGION · END OF 2003 · AFR/RC54/R5 (2004)', span(t, tOne, tOne + .5) * (1 - span(t, t07 - .4, t07)));
    } };

  // ================================================================ G the arrivals board (2.10 – 2.13)
  const camG = (t, s) => 1 + .045 * span(t, s.a, s.w('eight years') - .3) + .09 * sineIO(span(t, s.w('eight years') - .6, s.r('2.13') - .9));
  const G = { id: '2.10', pre: -.7, out: { k: 'iris', lead: 0, dur: .95, c: [BOARD_RECT[0] + BOARD_RECT[2] - 66, BOARD_RECT[1] + 15, 8] },
    draw(ctx, t, s) {
      const tm = tmBoard(s), t13 = s.r('2.13'), f0 = t13 - .8, f1 = t13 - .05, fk = span(t, f0, f1), fe = quartIO(fk);
      ground3(ctx, t);
      const z = camG(t, s), zb = (c) => zoomAt(c, z, STX + 270, rowY(0) + 28);
      if (fk <= 0) { ctx.save(); zb(ctx); board(ctx, t, tm); ctx.restore(); }
      else if (t < t13 + .5) {
        // the big board (its GOAL row stays behind) shrinks and flies to the corner; a copy of the HUD's mini board takes over in the corner
        const hudSc = (tt) => .85 + .15 * expoOut(span(tt, t13 - .1, t13 + .5)), scEnd = hudSc(f1), sEnd = BOARD_RECT[2] * scEnd / BD.w;
        const C0 = [BD.x + BD.w, BD.y], C1 = [BOARD_RECT[0] + BOARD_RECT[2], BOARD_RECT[1]];
        if (fk < 1) {
          const sc = Math.exp(lerp(0, Math.log(sEnd), fe)), cx = lerp(C0[0], C1[0], fe), cy = lerp(C0[1], C1[1], fe) - 90 * Math.sin(Math.PI * fe), zz = lerp(z, 1, fe);
          ctx.save(); ctx.globalAlpha *= 1 - span(fk, .62, 1); zoomAt(ctx, zz, STX + 270, rowY(0) + 28); ctx.translate(cx, cy); ctx.scale(sc, sc); ctx.translate(-C0[0], -C0[1]); board(ctx, t, tm, { noRow1: true, fly: fe }); ctx.restore();
        }
        const ma = span(fk, .62, 1);
        if (ma > 0) { const sc = t < f1 ? scEnd : hudSc(t); ctx.save(); ctx.globalAlpha *= ma; ctx.translate(C1[0], C1[1]); ctx.scale(sc, sc); ctx.translate(-C1[0], -C1[1]); miniBoard(ctx, t, { show: 1, step: 0, onTime: 0 }); ctx.restore(); }
      }
      // the GOAL 2050 · ON TIME row stays (drawn apart from the flight on) and sinks a little under the question
      if (fk > 0) { ctx.save(); zb(ctx); goalRow(ctx, t, tm, 60 * sineIO(span(t, f0, t13 + .9))); ctx.restore(); }
      sayLine(ctx, t, [['So', t13], ['what', s.w('what would')], ['would', s.w('would it')], ['it', s.w('it take')], ['take?', s.w('take'), .95]], 960, 430, 84, { align: 'center' });
    } };
  return [E, G];
}
