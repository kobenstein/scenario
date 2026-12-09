// Film 90 · c07 NONE ALONE (rows 4.20–4.34, B2). Ends on the mid-roll-3 cut: the two-handle lever, its pivot a gold dot at (960, 520).
// S13 '4.20' the three chapter signs side by side, the counting bar full: WHICH ONE? · 4.21 each sign alone tips over (NONE OF THEM ALONE)
//     carrier: the fallen signs slide into three marks on the base plate of one lever (cut, pixel-matched) →
// S14 '4.22'* the lever rises from that plate at the lab fence; you walk up from outside, check it, it locks: CHECKED FROM OUTSIDE
//     carrier: PULL (the lab scene shrinks into the empty right tile) →
// S15 '4.23' two top views: a missile silo (easy to see) and a training run (nothing to see): EASIER TO HIDE + Anthropic's words ·
//     4.24 the empty tile opens into a data center in section: the chips light one by one and are counted
//     carrier: IRIS from the hall's centre →
// S16 '4.25' S.5493 and the Anthropic paper slide toward each other · 4.26* one gold line on a log axis: 10^25 OPERATIONS · THE SAME THRESHOLD
//     carrier: IRIS from the gold point where the line meets the axis →
// S17 '4.27' a lawmaker's desk (lamp, chair, the dome in the window): a blank bill sheet 2027 · 4.28–4.30 its three lines fill ·
//     4.31 beside it the voluntary accord (PENALTIES: NONE)    carrier: the two papers shrink into the two doors (cut, pixel-matched) →
// S18 '4.32' NEW CONGRESS and THE WHITE HOUSE facing each other · 4.33 the two-handle lever moves only when both pull: BOTH PARTIES ·
//     4.34 the lever, ? (HARD CUT mid-roll 3 on the pivot, c08 starts with Piqua's gold dot at the same place)
import * as K from '../lib/f90_kit.mjs';
import * as B from '../lib/f90_b2.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, back, bump, big, caps, capsW, measure, T, GOLD, STEEL, CYAN, NIGHT, INK, PAPER, AMBER, BRAKES, drift, halo } = K;
const { say, gnd, bar, barFn } = B;
const PIVOT = [960, 520];
const PLATE = { x: 1180, y: 740, w: 170 }, MARK = (i) => [PLATE.x - 48 + i * 48, PLATE.y + 13];
function plate(ctx, t, a = 1) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = K.lin(ctx, 0, PLATE.y, 0, PLATE.y + 28, [[0, STEEL.shade], [1, NIGHT.a]]); ctx.beginPath(); ctx.roundRect(PLATE.x - PLATE.w / 2, PLATE.y, PLATE.w, 28, 6); ctx.fill();
  ctx.restore();
}
// the doors of the two buildings of S18 (front() geometry: w 560 at x 520 'capitol' and x 1400 'white', ground 700)
const FR = { y: 700, w: 560, L: 520, R: 1400 };
const doorRect = (x, kind) => { const h = FR.w * (kind === 'capitol' ? .42 : .5), cw = FR.w * .38, dw = cw * .16, dh = h * .36; return [x - dw / 2, FR.y - dh, dw, dh]; };
const DOOR_COL = mixHex(NIGHT.a, GOLD.lit, .6);

// S14's world (data center, ground, fence), also faded in under the end of S13 so the cut lands on the same picture
const CAM14 = { z: 1.22, fx: PLATE.x, fy: PLATE.y, x: 0, y: 0 }, YOU0 = 1690;
function bg14(ctx, t, cam, a, a14) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a;
  K.view(ctx, cam, .55, () => K.dataCenter(ctx, 80, 700 + 40 * (1 - a), 1000, 230, t, { glow: 1 }));
  K.view(ctx, cam, 1, () => { ctx.fillStyle = K.lin(ctx, 0, 740, 0, 1100, [[0, NIGHT.a], [1, P.night0]]); ctx.fillRect(-400, 752, W + 800, 500);
    B.fence(ctx, -120, 1080, 760, 150, t, span(t, a14 - .7, a14 + 1.0)); });
  ctx.restore();
}

export default async function c07(Tm, R) {
  B.setR(R);
  // ================================================================ S13 the three signs, tipping
  const SX = [560, 960, 1360], SY = 470, SS = 170;
  const S13 = { id: '4.20', out: { k: 'cut' },
    draw(ctx, t, s) {
      const a = s.a, tWh = s.w('which'), r21 = s.r('4.21'), tAl = s.w('alone'), tEnd = s.b, end = quartIO(span(t, tEnd - .75, tEnd - .05));
      gnd(ctx, t, { glow: [lerp(960, 700, end), lerp(450, 560, end), lerp(1050, 1100, end), .45] });
      bg14(ctx, t, CAM14, end, tEnd);
      K.view(ctx, CAM14, 1, () => { plate(ctx, t, end); if (end > 0) { ctx.save(); ctx.globalAlpha *= end; K.you(ctx, YOU0, 762, 150, { dir: -1, look: .1 }); ctx.restore(); } });
      SX.forEach((x, i) => {
        const u = i === 2 ? 1 : span(t, a - .2 + i * .15, a + .5 + i * .15), tip = K.back(span(t, r21 + .1 + i * .2, r21 + .75 + i * .2)), dir = i === 0 ? -1 : 1;
        const base = [x + dir * SS * .5, SY + SS * .5 + 30];
        // pedestal
        ctx.save(); ctx.globalAlpha *= u * (1 - end); ctx.fillStyle = mixHex(NIGHT.edge, STEEL.shade, .3); ctx.fillRect(x - 110, SY + SS * .5 + 30, 220, 18); ctx.restore();
        caps(ctx, BRAKES[i].caps, x, SY + SS * .5 + 90, u * (1 - span(t, r21 + .3, r21 + .8)), { size: 18, align: 'center', col: BRAKES[i].C.lit });
        const to = K.viewPt(CAM14, 1, ...MARK(i)), cx = lerp(x, to[0], end), cy = lerp(SY, to[1], end), sz = lerp(SS, 18 * CAM14.z, end), ang = dir * Math.PI / 2 * tip * (1 - end);
        ctx.save(); ctx.translate(lerp(base[0], cx, end), lerp(base[1], cy, end)); ctx.rotate(ang); ctx.translate(lerp(x - base[0], 0, end), lerp(SY - base[1], 0, end));
        K.brakeSign(ctx, i, 0, 0, sz, u); ctx.restore();
      });
      say(ctx, t, [['Which', tWh], ['one?', s.w('one would'), .9]], 960, 190, 96, { align: 'center', out: 1 - span(t, r21 - .3, r21) });
      caps(ctx, 'NONE OF THEM ALONE', 960, 210, span(t, tAl - .3, tAl + .2) * (1 - end), { size: 30, align: 'center', col: P.cream, spacing: .24 });
      bar(ctx, t);
    } };

  // ================================================================ S14 checked from outside (the wow of c07)
  const S14 = { id: '4.22', out: { k: 'pull', lead: .35, dur: 1.15, win: [1080, 240, 540, 304] },
    draw(ctx, t, s) {
      const a = s.a, tOu = s.w('outside the'), tCh = s.w('check it'), tEnd = s.b;
      const z = lerp(1.22, 1, sineIO(span(t, a + .2, a + 2.8))), cam = { z, fx: PLATE.x, fy: PLATE.y, x: drift(t, 4, 2) * span(t, a, a + 1), y: 0 };
      gnd(ctx, t, { glow: [700, 560, 1100, .45] });
      bg14(ctx, t, cam, 1, a);
      K.view(ctx, cam, .55, () => caps(ctx, 'THE LAB', 580, 420, span(t, a + .6, a + 1.2), { size: 22, align: 'center', col: CYAN.body }));
      K.view(ctx, cam, 1, () => {
        plate(ctx, t, 1);
        for (let i = 0; i < 3; i++) K.brakeSign(ctx, i, ...MARK(i), 18, 1);
        const lu = span(t, a + .05, a + .9), lock = K.back(span(t, tCh - .1, tCh + .35));
        if (lu > 0) { K.lever(ctx, PLATE.x, PLATE.y - 4, 210 * expoOut(lu), t, { col: GOLD, pull: lerp(.15, .5, lock) + .02 * Math.sin(t * 1.3), a: clamp(lu * 3) });
          if (lock > 0) { ctx.strokeStyle = GOLD.core; ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(PLATE.x, PLATE.y - 4, lerp(70, 30, Math.min(1, lock)), 0, 7); ctx.stroke(); K.halo(ctx, PLATE.x, PLATE.y - 60, 320, .45 * bump(t, tCh, 1.2) + .12 * lock, P.halo0, GOLD.core); } }
        // you walk up from outside and stop at the lever
        const wk = span(t, a + .4, tCh - .4), ux = lerp(YOU0, 1300, sineIO(wk));
        K.you(ctx, ux, 762, 150, wk > 0 && wk < 1 ? { pose: 'walk', walk: t * 4.4, dir: -1 } : { dir: -1, look: .1 });
        caps(ctx, 'OUTSIDE THE LABS', 1420, 812, span(t, tOu - .2, tOu + .3), { size: 20, align: 'center', col: GOLD.lit });
      });
      const cu = span(t, tCh - .15, tCh + .35);
      if (cu > 0) big(ctx, [['Checked from ', 0], ['outside', .9]], 960 - measure('Checked from outside', 96, true) / 2, 210, 96, cu);
      bar(ctx, t);
      void tEnd;
    } };

  // ================================================================ S15 silo vs training run → the chips can be counted
  const TL = [300, 240, 540, 304], TR = [1080, 240, 540, 304];
  function tile(ctx, r, a = 1) { ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = K.lin(ctx, 0, r[1], 0, r[1] + r[3], [[0, NIGHT.c], [1, NIGHT.b]]); ctx.beginPath(); ctx.roundRect(...r, 8); ctx.fill(); ctx.strokeStyle = rgba(STEEL.base, .45); ctx.lineWidth = 2; ctx.stroke(); ctx.restore(); }
  const S15 = { id: '4.23', out: { k: 'iris', lead: .4, dur: 1.1, c: [960, 470, 24] },
    draw(ctx, t, s) {
      const a = s.a, tTr = s.w('Training'), tEa = s.w('easier'), tMs = s.w('missile'), r24 = s.r('4.24'), tCo = s.w('computers'), tCn = s.w('counted');
      gnd(ctx, t);
      const op = quartIO(span(t, r24 - .2, r24 + .9));
      // the silo (left): fenced compound, a road, a round pad (flat top view, no hatch)
      const la = 1 - span(op, 0, .6), lx = -700 * op;
      if (la > 0) { ctx.save(); ctx.globalAlpha *= la; ctx.translate(lx, 0); tile(ctx, TL);
        const cx = TL[0] + TL[2] / 2, cy = TL[1] + TL[3] / 2 - 10, su = span(t, a - .2, a + .6);
        ctx.strokeStyle = rgba(STEEL.lit, .7 * su); ctx.lineWidth = 2; ctx.setLineDash([8, 6]); ctx.strokeRect(cx - 130, cy - 110, 260, 220); ctx.setLineDash([]);
        ctx.fillStyle = rgba(STEEL.shade, .8 * su); ctx.fillRect(cx - 12, cy + 110, 24, TL[1] + TL[3] - cy - 110);
        ctx.fillStyle = rgba(STEEL.base, .85 * su); ctx.beginPath(); ctx.arc(cx, cy, 78, 0, 7); ctx.fill(); ctx.fillStyle = rgba(STEEL.lit, .9 * su); ctx.beginPath(); ctx.arc(cx, cy, 34, 0, 7); ctx.fill();
        ctx.fillStyle = rgba(STEEL.shade, su); ctx.fillRect(cx + 86, cy - 90, 34, 26); ctx.fillRect(cx - 118, cy + 60, 30, 34);
        K.halo(ctx, cx, cy, 150, .12 * su, P.halo0, STEEL.core);
        caps(ctx, 'A MISSILE SILO', cx, TL[1] + TL[3] + 40, span(t, tMs - .2, tMs + .3), { size: 22, align: 'center', col: P.cream }); caps(ctx, 'EASY TO SEE', cx, TL[1] + TL[3] + 70, span(t, tMs + .1, tMs + .5), { size: 16, align: 'center', col: STEEL.lit });
        ctx.restore(); }
      // the training run (right): nothing to see → opens into the hall of chips
      const rr = [lerp(TR[0], 200, op), lerp(TR[1], 150, op), lerp(TR[2], 1520, op), lerp(TR[3], 600, op)];
      tile(ctx, rr);
      caps(ctx, 'TRAINING A MODEL', TR[0] + TR[2] / 2, TR[1] + TR[3] + 40, span(t, tTr - .2, tTr + .3) * (1 - span(op, 0, .25)), { size: 22, align: 'center', col: P.cream });
      caps(ctx, 'NOTHING TO SEE', TR[0] + TR[2] / 2, TR[1] + TR[3] + 70, span(t, tTr + .2, tTr + .6) * (1 - span(op, 0, .25)), { size: 16, align: 'center', col: CYAN.body });
      const ea = span(t, tEa - .2, tEa + .3) * (1 - span(t, r24 - .4, r24));
      caps(ctx, 'EASIER TO HIDE', 960, 160, ea, { size: 30, align: 'center', col: GOLD.lit, spacing: .24 });
      if (ea > 0) { T(ctx, '“Training runs are far easier to conceal than missile silos.”', 960, 690, { size: 38, serif: true, col: P.cream, align: 'center', a: ea * span(t, tMs - .4, tMs + .2) }); caps(ctx, 'ANTHROPIC', 960, 730, ea * span(t, tMs, tMs + .4), { size: 18, align: 'center', col: INK.sub }); }
      // 4.24: chips in section, lit and counted one by one
      if (op > 0) {
        const cols = 16, rows = 5, x0 = rr[0] + 110, y0 = rr[1] + 120, dx = (rr[2] - 220) / (cols - 1), dy = (rr[3] - 230) / (rows - 1), lit0 = r24 + .5, lit1 = tCn + .3;
        ctx.save(); ctx.globalAlpha *= span(op, .5, 1);
        for (let r = 0; r < rows; r++) { ctx.fillStyle = rgba(STEEL.shade, .35); ctx.fillRect(x0 - 50, y0 + r * dy + 30, rr[2] - 120, 6); }
        let n = 0;
        for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const k = (r * cols + c) / (rows * cols), on = span(t, lerp(lit0, lit1, k), lerp(lit0, lit1, k) + .15); if (on >= 1) n++; B.chip(ctx, x0 + c * dx, y0 + r * dy, 32, on, t); }
        // the tally: one tick per counted chip
        const ty = rr[1] + rr[3] - 50; ctx.fillStyle = GOLD.lit; for (let i = 0; i < n; i++) ctx.fillRect(x0 - 40 + i * ((rr[2] - 140) / (rows * cols)), ty, 3, i % 10 === 9 ? 22 : 14);
        caps(ctx, 'A DATA CENTER, IN SECTION', rr[0] + 30, rr[1] + 46, span(op, .6, 1), { size: 16, col: CYAN.body });
        ctx.restore();
        caps(ctx, 'THE COMPUTERS CAN BE COUNTED', 960, 118, span(t, tCo - .1, tCo + .4), { size: 26, align: 'center', col: GOLD.lit, spacing: .2 });
      }
      K.source(ctx, 'SOURCE: ANTHROPIC, "WHEN AI BUILDS ITSELF", JUNE 4, 2026', span(t, tMs, tMs + .5) * (1 - span(t, s.b - .8, s.b - .4)));
    } };

  // ================================================================ S16 the same line: 10^25
  const DL = { x: 200, y: 170, w: 560, h: 600 }, DR = { x: 1160, y: 170, w: 560, h: 600 }, AX = { x: 960, y0: 760, y1: 200 };
  const yOf = (e) => lerp(AX.y0, AX.y1, (e - 21) / 6);
  const S16 = { id: '4.25', out: { k: 'iris', lead: .4, dur: 1.1, c: [AX.x, yOf(25), 16] },
    draw(ctx, t, s) {
      const a = s.a, tMe = s.w('met'), r26 = s.r('4.26'), tLn = s.w('line at'), tEx = s.w('exactly'), tCp = s.w('computing');
      gnd(ctx, t);
      const sl = quartIO(span(t, a - .3, tMe + .2)), ly = yOf(25), lu = span(t, tLn - .2, tLn + .8);
      const docOne = (D, dx, head, i) => {
        const x = D.x + dx * (1 - sl);
        K.doc(ctx, t, { x, y: D.y, w: D.w, h: D.h, u: span(t, a - .3 + i * .15, a + .5 + i * .15), head, lines: [null, null, null, null, null, null, null, null, null], seed: 3 + i });
        if (lu > 0) { ctx.save(); ctx.globalAlpha *= lu; ctx.fillStyle = rgba(PAPER.mark, .6); ctx.fillRect(x + 30, ly - 34, D.w - 60, 50);
          T(ctx, 'TRAINING ABOVE', x + 48, ly + 2, { size: 20, weight: 600, col: PAPER.ink, spacing: .12 }); const w0 = capsW('TRAINING ABOVE', 20, .12) + 14;
          const pw = B.pow10(ctx, 25, x + 48 + w0, ly + 6, 36, { col: PAPER.ink }); T(ctx, 'OPERATIONS', x + 62 + w0 + pw, ly + 2, { size: 20, weight: 600, col: PAPER.ink, spacing: .12 }); ctx.restore(); }
      };
      docOne(DL, -260, 'SENATE BILL S.5493 · SANDERS', 0); docOne(DR, 260, 'ANTHROPIC · POLICY PAPER · 2026', 1);
      const yo = B.logAxis(ctx, AX.x, AX.y0, AX.y1, 21, 27, span(t, r26 - .6, r26 + .6), { label: 'TRAINING OPERATIONS (LOG)' }); void yo;
      if (lu > 0) { ctx.save(); ctx.globalAlpha *= clamp(lu * 3); K.halo(ctx, AX.x, ly, 520, .25 * lu, P.halo0, GOLD.core); ctx.fillStyle = GOLD.core;
        const x0 = DL.x + 10, x1 = DR.x + DR.w - 10, xm = AX.x; ctx.fillRect(lerp(xm, x0, sineIO(lu)), ly - 3, (lerp(xm, x1, sineIO(lu)) - lerp(xm, x0, sineIO(lu))), 6);
        ctx.beginPath(); ctx.arc(AX.x, ly, 12, 0, 7); ctx.fill(); ctx.restore(); }
      caps(ctx, 'THE SAME THRESHOLD', 960, 122, span(t, tEx - .2, tEx + .3), { size: 30, align: 'center', col: GOLD.lit, spacing: .24 });
      caps(ctx, 'ALREADY MET', 960, 122, span(t, tMe - .3, tMe + .2) * (1 - span(t, tEx - .5, tEx - .2)), { size: 30, align: 'center', col: P.cream, spacing: .24 });
      K.source(ctx, 'SOURCES: S.5493 SECTION-BY-SECTION, SANDERS OFFICE · ANTHROPIC POLICY PAPER, 2026', span(t, tCp - .5, tCp));
    } };

  // ================================================================ S17 the lawmaker's desk: the 2027 bill · the accord of today
  const SH = { x: 640, y: 170, w: 640, h: 470 };
  const S17 = { id: '4.27', out: { k: 'cut' },
    draw(ctx, t, s) {
      const a = s.a, r28 = s.r('4.28'), r29 = s.r('4.29'), r30 = s.r('4.30'), r31 = s.r('4.31'), tVo = s.w('voluntary'), tPe = s.w('penalties'), tEnd = s.b;
      const end = quartIO(span(t, tEnd - 1.0, tEnd - .05)), drop = end * end * 900;
      gnd(ctx, t);
      // the room: a window with the dome, the lamp, the chair, the desk (they sink away at the seam)
      ctx.save(); ctx.translate(0, drop);
      const wn = [1300, 150, 420, 300]; ctx.fillStyle = K.lin(ctx, 0, wn[1], 0, wn[1] + wn[3], [[0, NIGHT.d], [1, NIGHT.b]]); ctx.fillRect(...wn);
      ctx.save(); ctx.beginPath(); ctx.rect(...wn); ctx.clip(); K.front(ctx, 1510, 470, 300, 'capitol', t, { lit: .5 }); ctx.restore();
      ctx.strokeStyle = STEEL.shade; ctx.lineWidth = 10; ctx.strokeRect(...wn); ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(wn[0] + wn[2] / 2, wn[1]); ctx.lineTo(wn[0] + wn[2] / 2, wn[1] + wn[3]); ctx.stroke();
      K.lightCone(ctx, 480, 700, 300, .9); ctx.fillStyle = NIGHT.edge; ctx.beginPath(); ctx.moveTo(420, 520); ctx.lineTo(540, 520); ctx.lineTo(510, 480); ctx.lineTo(450, 480); ctx.closePath(); ctx.fill(); ctx.fillRect(476, 520, 8, 180);
      ctx.fillStyle = mixHex(NIGHT.c, STEEL.shade, .2); ctx.beginPath(); ctx.roundRect(1440, 480, 160, 240, 22); ctx.fill();   // the chair's back
      ctx.fillStyle = K.lin(ctx, 0, 700, 0, 790, [[0, mixHex(NIGHT.edge, GOLD.shade, .3)], [1, NIGHT.a]]); ctx.fillRect(200, 700, 1520, 90); ctx.fillStyle = rgba(GOLD.lit, .35); ctx.fillRect(200, 699, 1520, 3);
      caps(ctx, 'A LAWMAKER’S DESK · 2027', 1510, 488, span(t, a, a + .6), { size: 16, align: 'center', col: INK.sub });
      ctx.restore();
      // the bill sheet (moves left for the accord; at the seam it becomes the Congress door)
      const side = quartIO(span(t, r31 - .2, r31 + .8)), dL = doorRect(FR.L, 'capitol'), dR = doorRect(FR.R, 'white');
      const sheetRect = [lerp(SH.x, 220, side), SH.y, SH.w * lerp(1, .8, side), SH.h * lerp(1, .8, side)];
      const toDoor = (r, d) => [lerp(r[0], d[0], end), lerp(r[1], d[1], end), lerp(r[2], d[2], end), lerp(r[3], d[3], end)];
      const sr = toDoor(sheetRect, dL), k = sr[2] / SH.w, ca = 1 - span(end, 0, .35);
      ctx.save(); ctx.translate(sr[0], sr[1]); ctx.scale(k, sr[3] / SH.h);
      K.paperCard(ctx, 0, 0, SH.w, SH.h, t, (c, w) => {
        c.save(); c.globalAlpha *= ca;
        T(c, 'U.S. CONGRESS · A BILL · 2027', 44, 58, { size: 17, weight: 600, col: PAPER.ink2, spacing: .16 }); c.fillStyle = rgba(PAPER.ink, .45); c.fillRect(44, 74, w - 88, 2);
        const lines = [['A line that can be counted', r28, true], ['An outside examiner', r29], ['Legal power to say stop', r30]];
        lines.forEach(([txt, tt, pw], i) => { const y = 170 + i * 110, u = span(t, tt - .1, tt + .9);
          T(c, String(i + 1), 44, y, { size: 40, serif: true, col: PAPER.ink2 }); c.strokeStyle = rgba(PAPER.ink2, .45); c.lineWidth = 2; c.setLineDash([8, 7]); c.beginPath(); c.moveTo(84, y + 12); c.lineTo(w - 44, y + 12); c.stroke(); c.setLineDash([]);
          if (u > 0) { const tw = measure(txt, 40, true) + (pw ? 110 : 0); c.save(); c.beginPath(); c.rect(80, y - 50, 10 + tw * sineIO(u), 70); c.clip(); T(c, txt, 90, y, { size: 40, serif: true, col: PAPER.ink }); if (pw) B.pow10(c, 25, 100 + measure(txt, 40, true), y, 40, { col: GOLD.shade }); c.restore(); } });
        c.restore(); }, { u: span(t, a - .3, a + .6) });
      ctx.restore();
      // the accord (4.31)
      const au = span(t, r31 + .1, r31 + .9);
      if (au > 0) {
        const D = { x: 1060, y: 160, w: 600, h: 500 }, ar = toDoor([D.x, D.y, D.w, D.h], dR);
        ctx.save(); ctx.translate(ar[0], ar[1]); ctx.scale(ar[2] / D.w, ar[3] / D.h);
        K.doc(ctx, t, { x: 0, y: 0, w: D.w, h: D.h, u: au, head: 'WHITE HOUSE · SEPT 2026', title: 'Accord on Super Intelligence', lines: ['Signed by the companies', null, null], a: 1 - 0 * end });
        ctx.save(); ctx.globalAlpha *= ca;
        const st = (txt, x, y, u) => { if (u <= 0) return; const w = capsW(txt, 24, .2) + 40; ctx.save(); ctx.globalAlpha *= rise(u); ctx.strokeStyle = PAPER.ink; ctx.lineWidth = 3; ctx.beginPath(); ctx.roundRect(x, y - 36, w, 52, 6); ctx.stroke(); T(ctx, txt, x + 20, y, { size: 24, weight: 600, col: PAPER.ink, spacing: .2 }); ctx.restore(); };
        st('VOLUNTARY', 44, 380, span(t, tVo - .2, tVo + .3)); st('PENALTIES: NONE', 44, 450, span(t, tPe - .2, tPe + .3));
        ctx.restore(); ctx.restore();
        K.source(ctx, 'SOURCE: THE REGISTER, SEPT 30, 2026', au * ca);
      }
      // seam: the doors' gold covers the two papers
      if (end > .55) { ctx.save(); ctx.globalAlpha *= span(end, .55, 1); ctx.fillStyle = DOOR_COL; ctx.fillRect(...dL); ctx.fillRect(...dR); ctx.restore(); }
    } };

  // ================================================================ S18 two buildings, one lever with two handles
  const S18 = { id: '4.32', out: { k: 'cut' },
    draw(ctx, t, s) {
      const a = s.a, tCg = s.w('Congress'), tWh = s.w('White House'), r33 = s.r('4.33'), tBr = s.w('brake becomes'), tLa = s.w('law'), tBo = s.w('both parties'), tPa = s.w('parties want'), r34 = s.r('4.34');
      gnd(ctx, t);
      const back34 = sineIO(span(t, r34 - .2, r34 + 1.2)), bA = 1 - .55 * back34;
      // the avenue between them
      ctx.fillStyle = rgba(P.night0, .45); ctx.beginPath(); ctx.moveTo(0, 700); ctx.lineTo(W, 700); ctx.lineTo(W, 790); ctx.lineTo(0, 790); ctx.closePath(); ctx.fill();
      // the buildings grow up from their doors (clip from the ground up)
      [[FR.L, 'capitol', 0], [FR.R, 'white', .15]].forEach(([x, kind, dl]) => {
        const g = expoOut(span(t, a - .05 + dl, a + 1.1 + dl)), d = doorRect(x, kind);
        ctx.save(); ctx.globalAlpha *= bA; ctx.fillStyle = DOOR_COL; ctx.fillRect(...d);
        ctx.beginPath(); ctx.rect(x - FR.w, FR.y - 520 * g - 2, FR.w * 2, 520 * g + 2); ctx.clip();
        if (kind === 'white') K.halo(ctx, x, FR.y - 150, 420, .14, STEEL.base, STEEL.core);
        K.front(ctx, x, FR.y, FR.w, kind, t, { lit: .6 }); ctx.restore();
      });
      caps(ctx, 'NEW CONGRESS · JAN 3, 2027', FR.L, 750, span(t, tCg - .2, tCg + .3) * bA, { size: 20, align: 'center', col: GOLD.lit });
      caps(ctx, 'THE WHITE HOUSE · THE OTHER PARTY', FR.R, 750, span(t, tWh - .2, tWh + .3) * bA, { size: 20, align: 'center', col: STEEL.lit });
      K.source(ctx, 'SOURCE: NPR, NOV 3, 2026', span(t, tCg, tCg + .5) * (1 - back34));
      // the two-handle lever: one handle alone does not move it; both together do
      const lu = span(t, r33 - .3, r33 + .5);
      if (lu > 0) {
        const s0 = 190 * expoOut(lu), tryL = .1 * bump(t, tBr + .3, .6), tryR = .1 * bump(t, tLa - .1, .6), both = back(span(t, tBo - .1, tBo + .5));
        const pl = tryL + both * .9, pr = tryR + both * .9;
        const grip = (pull, dir) => { const ang = -Math.PI / 2 + dir * lerp(-.55, .62, pull); return [PIVOT[0] + Math.cos(ang) * s0, PIVOT[1] + Math.sin(ang) * s0]; };
        const tA = (1 - back34) * clamp(lu * 2);
        if (tA > 0) { ctx.save(); ctx.globalAlpha *= tA; ctx.strokeStyle = rgba(GOLD.lit, .5); ctx.lineWidth = 2.5;
          const g1 = grip(pl, 1), g2 = grip(pr, -1), tauL = .2 + .8 * span(t, r33 + .1, r33 + .5);
          ctx.beginPath(); ctx.moveTo(FR.L + 180, 560); ctx.lineTo(lerp(FR.L + 180, g1[0], tauL), lerp(560, g1[1], tauL)); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(FR.R - 180, 560); ctx.lineTo(lerp(FR.R - 180, g2[0], tauL), lerp(560, g2[1], tauL)); ctx.stroke(); ctx.restore(); }
        if (both > 0) K.halo(ctx, PIVOT[0], PIVOT[1] - 90, 360, .35 * bump(t, tBo + .2, 1.3), P.halo0, GOLD.core);
        K.lever(ctx, PIVOT[0], PIVOT[1], s0, t, { two: true, pull: pl, pull2: pr, col: GOLD, a: clamp(lu * 3) });
        ctx.fillStyle = GOLD.core; ctx.beginPath(); ctx.arc(PIVOT[0], PIVOT[1], 11, 0, 7); ctx.fill();   // the pivot (rhymes with Piqua's dot in c08)
        caps(ctx, 'BOTH PARTIES', 960, 640, span(t, tPa - .3, tPa + .2) * (1 - span(t, r34 + .3, r34 + .8)), { size: 28, align: 'center', col: GOLD.core, spacing: .24 });
      }
      const qu = span(t, r34 + .2, r34 + .8);
      if (qu > 0) big(ctx, [['?', .9]], 1130, 470, 170, qu);
    } };
  return [S13, S14, S15, S16, S17, S18];
}
const rise = K.rise;
