// Film 79 v2 · c09 THE WAY OUT (O.01–O.16, B3). Explainer share 87 % (rows fixed). Wow: O.15 "The gun is on the table."
// PLAN
//  Shot 'O.01' (O.01–O.02): the cylinder full frame on the night felt (it arrives through c08's iris out of the gate clock), a half-weight
//    spin on "revolver" (accent 1), five chambers light AMBER one by one on "Five chambers", the crimson one stays.
//    carrier → IRIS through an amber chamber.
//  Shot 'O.03' (O.03–O.04): through the chamber: YOUR STREET with you on it (anchor; the residents back, warm windows: the first human
//    light since the hook) · 82 % · then the whole street compresses into the amber part of a bar: 82 % amber · 18 % crimson.
//  Shot 'O.05' (O.05–O.14, one explainer camera): the bar bends into a ring (82/18) that closes around the cylinder (GOOD ODDS ≠ A REASON
//    TO PLAY) · a plain switch grows out of the cylinder's pin (THE BEST MOVE: NOT PULLING IT) · its meaning as R.22's line (SWITCHING ON ·
//    A MACHINE SMARTER THAN ALL OF US · BEFORE · ANYONE CAN SHOW IT IS SAFE) · OFF · NOT YET (amber) · the switch plate shrinks into the
//    ASKED? box over THE TABLE (from R.14) · the seats light, ticks fly into the box · the ticks pour into a 100-people waffle (77 %:
//    SLOW DOWN 47 % · STOP 30 %) · the columns fold into ten weeks, the training run moves ≥ 6 WEEKS · the weeks become the EU star ring
//    (FINES FOR THE LARGEST MODELS) · three small cards above the race lanes: BINDING: NOT YET.
//    carrier → MASK: the lanes squeeze into one line, an eyelid opens from it onto the revolver's barrel.
//  Shot 'O.15' (O.15–T.01): WOW: close on the revolver lying on the felt, pointing at nobody; a long pull-back (the biggest scale jump of
//    the chunk) to the whole table in warm lamplight, everyone seated. O.16 holds (the lamp breathes). T.01: the big stamp 2050 rises,
//    rolls back to 2026 and shrinks into the HUD (bigStamp, drawn in raw screen space by this shot AND c10's first shot, so the iris never
//    cuts it) · carrier → IRIS out of the lamp pool into your bedroom (c10).
//  Never violence: no hand, the revolver lies sideways at nobody; the trigger is a switch nobody touches.
import * as K from '../lib/f79_kit.mjs';
import * as Y from '../lib/f79_cyl.mjs';
import * as X from '../lib/f79_x2.mjs';
import { street50, look } from '../lib/f79_street50.mjs';
import { stampYear, rollYear, drawHud, HUDXY, YEAR_SIZE } from './hud.mjs';
import * as B from '../lib/f79v2_b3.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, expoOut, expoIn, quartIO, sineIO, CARM, AMBER } = K;
const { mt, T, xcam, xview, xpt, RISK, YOU, REST, SUB, PALE } = B;
const GLOW = [W * .42, H * .4];
function felt(ctx, t, warm = 0) {   // the night felt (explainer ground) + a cold lamp pool (warm = 0..1 turns it amber)
  K.dusk(ctx, t, { glow: GLOW });
  K.scr(ctx, (c) => { const br = 1 + .03 * Math.sin(t * 1.1); c.fillStyle = K.rad(c, W * .48, H * .44, 760 * br, [[0, rgba(mixHex('#9fb0f0', '#ffcf8a', warm), .1 + .06 * warm)], [1, rgba('#9fb0f0', 0)]]); c.fillRect(-W, -H, W * 3, H * 3); });
}
// ---------------------------------------------------------------- the big stamp (T.01): exported, c10's first shot draws it too
export function bigStamp(ctx, t, R, TT) {
  const t1 = R['T.01'], t2 = R['T.02']; if (t < t1 - .4 || t >= t2) return;
  const g = (w) => TT.G(w, 0, t1 - .2);
  const up = span(t, t1 - .35, t1 + .35), roll = span(t, g('isn\'t') - .05, g('fifty') + .35), sh = quartIO(span(t, t2 - 1.0, t2 - .06));
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.font = '170px "Instrument Serif", Inter'; const wb = ctx.measureText('2050').width;
  const size = lerp(170, YEAR_SIZE, sh), x = lerp(W / 2 - wb / 2, HUDXY[0], sh), y = lerp(380, HUDXY[1], sh);
  const sc = ctx.createRadialGradient(W / 2, 330, 0, W / 2, 330, 520); sc.addColorStop(0, rgba('#060a24', .5 * (1 - sh) * up)); sc.addColorStop(1, rgba('#060a24', 0)); ctx.fillStyle = sc; ctx.fillRect(W / 2 - 520, 330 - 520, 1040, 1040);
  ctx.save(); ctx.beginPath(); ctx.rect(x - 20, y - size * 1.02, wb * size / 170 + 60, size * 1.28); ctx.clip();
  const dy = (1 - expoOut(up)) * size * 1.1;
  if (roll <= 0) stampYear(ctx, '2050', x, y + dy, size); else rollYear(ctx, '2050', '2026', x, y + dy, size, roll);
  ctx.restore();
  // the HUD's own line rises in the last half second: at T.02 the HUD takes over with identical pixels
  const pu = span(t, t2 - .7, t2 - .05);
  if (pu > 0) drawHud(ctx, t, { a: pu, outU: 0, year: null, place: 'TODAY · YOUR STREET', placeU: pu, sub: null, way: -1 });
  ctx.restore();
}
export default function c09(TT, R) {
  const r = (id) => R[id];
  const g = (w, row, nth = 0) => TT.G(w, nth, r(row) - .2);
  // ================================================================ SHOT 1 · the cylinder, five chambers light amber
  const CYC = [960, 530], CYR = 300, IRISCH = 1;
  const rotO = (t) => {
    const a0 = r('O.01'), t0 = g('revolver', 'O.01') - .05, from = .035 * (t0 - .22 - a0);
    if (t < t0 - .22) return { a: .035 * (t - a0), v: .035 };
    const sp = Y.spin(t, t0, { from, turns: 1, dur: 1.5, ant: .22 }); return { a: sp.a, v: sp.v };
  };
  const camO = (t) => xcam(t, [[r('O.01') - 1.2, { x: 960, y: 530, z: 1 }], [r('O.02'), { x: 960, y: 530, z: 1.08 }], [r('O.03') + .5, { x: 1010, y: 470, z: 1.2 }]]);
  const litO = (t) => [0, 1, 2, 3, 4, 5].map((i) => (i === 0 ? 0 : span(t, g('Five', 'O.02') + (i - 1) * .16, g('Five', 'O.02') + (i - 1) * .16 + .45)));
  const O01 = {
    id: 'O.01',
    draw(ctx, t) {
      felt(ctx, t); const cm = camO(t), rot = rotO(t);
      xview(ctx, cm, (c) => {
        Y.cylinder(c, t, CYC[0], CYC[1], CYR, { rot: rot.a, spd: rot.v, loaded: 0, lit: litO(t), glow: .55 + .2 * Math.sin(t * 1.3) });
        mt(c, 'FIVE CHAMBERS EMPTY', 1330, 548, { size: 26, spacing: .2, in: span(t, g('empty', 'O.02') - .2, g('empty', 'O.02') + .3) });
      });
    },
    out: { k: 'fn', fn: B.irisSoft((t) => { const cm = camO(t), rot = rotO(t), [hx, hy, hr] = Y.chamberAt(CYC[0], CYC[1], CYR, rot.a, IRISCH), [x, y] = xpt(cm, hx, hy); return [x, y, hr * cm.z]; }, { pushA: .5, k0: .45, rim: '#ffe2a0' }), lead: .45, dur: 1.35 },
  };
  // ================================================================ SHOT 2 · your street with you on it → the 82/18 bar
  const L3 = look('today', 9.2);
  const camS = (t) => K.camK(t, [[r('O.03') - .6, K.cam3({ z: -150, y: -230, x: 90 })], [r('O.04') + .2, K.cam3({ z: -520, y: -330, x: -20 })]], .8);
  const street = (c, t) => street50(c, t, camS(t), L3, { v: 'today', people: 12, walk: true, youAt: [900 + 50 * span(t, r('O.03'), r('O.05')), 1010, 220], youWalk: K.walkPh(t, .4), youDir: 1, youLook: .2 });
  const BAR = { x: 260, y: 520, w: 1400, h: 64 }, A82 = BAR.w * .82;
  const comp = (t) => sineIO(span(t, r('O.04') - .55, r('O.04') + 1.3));   // slow enough for smooth.py (was a 1 s quart: LURCH)
  function barPic(ctx, t, bend = 0) {   // the bar (O.04) and its labels; bend 0 = straight
    const cu = comp(t), red = span(t, r('O.04') + .85, r('O.04') + 1.4);
    K.scr(ctx, (c) => {
      if (bend <= 0) {
        if (cu < 1) { const q = [lerp(0, BAR.x, cu), lerp(0, BAR.y, cu), lerp(W, A82 - 3, cu), lerp(H, BAR.h, cu)]; B.inset(c, q, (cc) => street(cc, t)); c.fillStyle = rgba(YOU, span(cu, .45, 1)); c.fillRect(...q); }
        else { c.fillStyle = YOU; c.beginPath(); c.roundRect(BAR.x, BAR.y, A82 - 3, BAR.h, [4, 0, 0, 4]); c.fill(); }
        if (red > 0) { c.fillStyle = RISK; c.beginPath(); c.roundRect(BAR.x + A82 + 3, BAR.y, (BAR.w - A82 - 3) * expoOut(red), BAR.h, [0, 4, 4, 0]); c.fill(); }
      }
    });
  }
  function barLabels(c, t, out) {
    const cu = comp(t), red = span(t, r('O.04') + .85, r('O.04') + 1.4);
    const lx = lerp(130, BAR.x, cu), ly = lerp(250, BAR.y - 30, cu), ls = lerp(130, 72, cu);
    mt(c, '82 %', lx, ly, { size: ls, serif: true, in: span(t, g('likelier', 'O.03') - .15, g('likelier', 'O.03') + .45), out });
    mt(c, 'THE LIKELIER ENDING: A STREET WITH YOU ON IT', 132, 306, { size: 24, spacing: .16, in: span(t, g('street', 'O.03') - .2, g('street', 'O.03') + .3), out: Math.max(out, span(t, r('O.04') - .4, r('O.04') - .05)) });
    mt(c, 'ON OUR SIDE', BAR.x + 190, BAR.y - 30, { size: 26, spacing: .2, in: span(t, g('side', 'O.04') - .3, g('side', 'O.04') + .2), out });
    mt(c, '18 %', BAR.x + BAR.w, BAR.y - 30, { size: 72, serif: true, align: 'right', in: span(red, .2, 1), out });
    mt(c, 'BY THE SAME AVERAGE ESTIMATE', BAR.x, BAR.y + BAR.h + 52, { size: 22, col: SUB, spacing: .18, in: span(t, r('O.04') + 1.2, r('O.04') + 1.7), out });
  }
  const O03 = {
    id: 'O.03',
    draw(ctx, t) {
      felt(ctx, t); barPic(ctx, t);
      if (comp(t) < .3) K.scrim(ctx, 60, 120, 900, 260, .5 * (1 - comp(t) * 3));
      K.scr(ctx, (c) => barLabels(c, t, 0));
      B.src(ctx, 'AI IMPACTS · ESPAI 2024 · AVERAGE ESTIMATE', span(t, r('O.04') + 1.3, r('O.04') + 1.8));
    },
    out: { k: 'cut' },
  };
  // ================================================================ SHOT 3 · ring → cylinder → switch → ASKED? → 77 % → six weeks → EU → not yet
  const tO5 = r('O.05'), tO6 = r('O.06'), tO7 = r('O.07'), tO8 = r('O.08'), tO9 = r('O.09'), tO10 = r('O.10'), tO11 = r('O.11'), tO12 = r('O.12'), tO13 = r('O.13'), tO14 = r('O.14'), tO15 = r('O.15');
  const camX = (t) => xcam(t, [
    [tO5 - .3, { x: 960, y: 540, z: 1 }], [tO5 + 1.6, { x: 900, y: 520, z: 1.04 }], [tO6 + .8, { x: 960, y: 530, z: 1.0 }],
    [tO7 + 1.5, { x: 1110, y: 520, z: .96 }], [tO8 + .5, { x: 900, y: 560, z: 1.04 }], [tO9 + .9, { x: 980, y: 470, z: 1.0 }],
    [tO10 + 1, { x: 1060, y: 420, z: 1.08 }], [tO11 + 1.0, { x: 980, y: 480, z: 1.0 }], [tO12 - .3, { x: 960, y: 470, z: 1.04 }],
    [tO12 + 1.2, { x: 960, y: 500, z: .98 }], [tO13 + 1, { x: 960, y: 500, z: 1.03 }], [tO14 + .8, { x: 960, y: 520, z: .98 }], [tO15 + .5, { x: 960, y: 560, z: 1.05 }],
  ]);
  const CYL2 = [620, 520];
  const cylPos = (t) => { const m = quartIO(span(t, tO6 - .2, tO6 + .8)); return [lerp(CYL2[0], 300, m), lerp(CYL2[1], 380, m), lerp(200, 110, m)]; };
  const SWC = [620, 560], BOX = [1224, 231, 40];
  const tbl = (t) => ({ felt: expoOut(span(t, tO9 - .4, tO9 + .7)), out: quartIO(span(t, tO11 - .1, tO11 + .9)) });
  const WAF = { x: 560, y: 236, cell: 52 }, wafXY = (i) => [WAF.x + (i % 10) * WAF.cell, WAF.y + Math.floor(i / 10) * WAF.cell];
  const WK = { x0: 300, y: 470, cw: 132 };
  const STAR = { x: 560, y: 520, r: 170 };
  const flyT = (i) => tO10 + .25 + (i % 12) * .09;   // the ticks fly from the seats into the box (O.10)
  function body(ctx, t) {
    felt(ctx, t, .0);
    const cm = camX(t);
    // the bar bending into a ring (screen space through the camera)
    const bend = quartIO(span(t, tO5 - .05, tO5 + 1.0)), [cx, cy, cr] = cylPos(t);
    xview(ctx, cm, (c) => {
      const swU = span(t, tO6 - .1, tO6 + .8), toBox = quartIO(span(t, tO9 - .35, tO9 + .75));
      const gone = span(t, tO9 - .4, tO9 + .1);   // the cylinder, ring and texts sink as the table arrives
      // ---- the ring (82/18) around the cylinder
      if (gone < 1) {
        const fit = quartIO(span(t, tO5 + .55, tO5 + 1.5)), R0 = BAR.w / (2 * Math.PI), Rt = cr * 1.16, k = lerp(1, Rt / R0, fit);
        const ccx = lerp(BAR.x + BAR.w / 2, cx, bend), ccy = lerp(BAR.y + BAR.h / 2, cy + R0 * k, bend);
        c.save(); c.globalAlpha *= 1 - expoIn(gone); c.translate(ccx, ccy); c.scale(k, k);
        B.bendBar(c, 0, 0, BAR.w, lerp(BAR.h, 14 / k, fit), bend, [[.82, YOU], [.18, RISK]]); c.restore();
        // the cylinder grows inside the ring
        const cu = span(t, tO5 + .5, tO5 + 1.4);
        if (cu > 0) { const rot = .03 * (t - tO5) + Math.PI / 3 * 0; c.save(); c.globalAlpha *= clamp(cu * 1.6) * (1 - expoIn(gone)); Y.cylinder(c, t, cx, cy, cr * lerp(.6, 1, expoOut(cu)), { rot, spd: .03, loaded: 0, lit: [0, 1, 1, 1, 1, 1], glow: .5 }); c.restore(); }
        const so = span(t, tO6 - .35, tO6 + .05);
        mt(c, 'GOOD ODDS', 1040, 470, { size: 84, serif: true, in: span(t, g('good', 'O.05') - .15, g('good', 'O.05') + .4), out: so });
        mt(c, '≠ A REASON TO PLAY', 1040, 566, { size: 84, serif: true, in: span(t, g('reason', 'O.05') - .2, g('reason', 'O.05') + .35), out: so });
      }
      // ---- the switch (O.06–O.08), then its plate shrinks into the ASKED? box (O.09)
      if (swU > 0 && toBox < 1) {
        const off = span(t, tO8 - .1, tO8 + .5);
        if (toBox <= 0) B.toggle(c, t, lerp(cx, SWC[0], expoOut(swU)), lerp(cy, SWC[1], expoOut(swU)), expoOut(swU), { offGlow: off * (.85 + .15 * Math.sin(t * 1.6)) });
        else { const w = lerp(B.SW.w, BOX[2], toBox), h = lerp(B.SW.h, BOX[2], toBox), x = lerp(SWC[0], BOX[0] + BOX[2] / 2, toBox), y = lerp(SWC[1], BOX[1] + BOX[2] / 2, toBox);
          c.save(); c.globalAlpha *= 1 - span(toBox, .85, 1); c.fillStyle = rgba('#1a2258', 1 - toBox); c.strokeStyle = mixHex(PALE, RISK, toBox); c.lineWidth = lerp(2.5, 3, toBox); c.beginPath(); c.roundRect(x - w / 2, y - h / 2, w, h, lerp(22, 2, toBox)); c.fill(); c.stroke(); c.restore(); }
      }
      const mo = span(t, tO9 - .45, tO9 - .05);
      mt(c, 'THE BEST MOVE:', 860, 430, { size: 26, spacing: .2, in: span(t, g('best', 'O.06') - .15, g('best', 'O.06') + .35), out: span(t, tO7 - .3, tO7 + .1) });
      mt(c, 'NOT PULLING IT', 860, 520, { size: 84, serif: true, in: span(t, g('not', 'O.06') - .15, g('not', 'O.06') + .4), out: span(t, tO7 - .25, tO7 + .15) });
      // O.07 the meaning (R.22's line): a machine ahead, the safety proof behind
      const dim = 1 - .55 * span(t, tO8 - .1, tO8 + .4);
      c.save(); c.globalAlpha *= dim;
      mt(c, 'PULLING THE TRIGGER =', 860, 300, { size: 26, spacing: .2, in: span(t, g('means', 'O.07') - .3, g('means', 'O.07') + .2), out: mo });
      mt(c, 'SWITCHING ON', 860, 388, { size: 76, serif: true, in: span(t, g('switching', 'O.07') - .15, g('switching', 'O.07') + .35), out: mo });
      const lU = span(t, g('machine', 'O.07') - .2, g('machine', 'O.07') + .6), aU = span(t, g('anyone', 'O.07') - .15, g('anyone', 'O.07') + .45);
      if (lU > 0 && mo < 1) { c.save(); c.globalAlpha *= 1 - expoIn(mo); c.strokeStyle = rgba(SUB, .6); c.lineWidth = 2; c.beginPath(); c.moveTo(860, 620); c.lineTo(lerp(860, 1760, expoOut(lU)), 620); c.stroke();
        c.fillStyle = RISK; c.beginPath(); c.arc(lerp(860, 1660, expoOut(lU)), 620, 12, 0, 7); c.fill();
        if (aU > 0) { c.fillStyle = YOU; c.beginPath(); c.arc(lerp(860, 1010, expoOut(aU)), 620, 12, 0, 7); c.fill(); }
        const bU = span(t, g('before', 'O.07') - .1, g('before', 'O.07') + .5); if (bU > 0) { c.strokeStyle = rgba(P.cream, .6); c.lineWidth = 2; K.strokeIn(c, [[1030, 650], [1030, 664], [1640, 664], [1640, 650]], expoOut(bU)); }
        c.restore(); }
      mt(c, 'A MACHINE SMARTER THAN ALL OF US', 1760, 584, { size: 24, align: 'right', spacing: .12, in: span(t, g('machine', 'O.07') - .1, g('machine', 'O.07') + .4), out: mo });
      mt(c, 'BEFORE', 1335, 706, { size: 26, align: 'center', spacing: .24, in: span(t, g('before', 'O.07') - .1, g('before', 'O.07') + .35), out: mo });
      mt(c, 'ANYONE CAN SHOW IT IS SAFE', 860, 760, { size: 24, spacing: .12, in: span(t, g('anyone', 'O.07') - .1, g('anyone', 'O.07') + .4), out: mo });
      c.restore();
      mt(c, 'OFF · NOT YET', SWC[0], 800, { size: 36, align: 'center', spacing: .2, in: span(t, g('not', 'O.08') - .15, g('not', 'O.08') + .35), out: mo });
      // ---- O.09–O.10 THE TABLE (from R.14): the ASKED? box, the seats light, ticks fly into it
      const tb = tbl(t);
      if (tb.felt > 0 && tb.out < 1) {
        const lit = (i) => span(t, tO10 + .1 + (i % 12) * .09, tO10 + .5 + (i % 12) * .09);
        c.save(); c.translate(0, tb.out * 520);
        K.zoomed({ k: 1, e: 0, f: tb.out * 520 }, () => X.table(c, t, { x: 960, y: 600, s: .82, felt: tb.felt, players: span(t, tO9 - .1, tO9 + .8), seats: span(t, tO9 - .2, tO9 + .7), you: 1, lit, asked: span(t, tO10 + 1.0, tO10 + 1.5), askedU: span(toBox, .8, 1), askedLab: '' }));   // X.table draws through K.scr: the drop must go through K.zoomed
        // ticks: from each seat to the box
        for (let i = 0; i < 12; i++) { const q = span(t, flyT(i), flyT(i) + .6); if (q <= 0 || q >= 1) continue;
          const side = i < 6 ? -1 : 1, k = i % 6, rx = 620, ry = 300, s0x = 960 + .82 * lerp(-rx * .62, rx * .78, k / 5), s0y = 600 + .82 * side * (ry + 34) * (1 - .12 * Math.pow((k - 2.5) / 2.5, 2));
          const e = sineIO(q), px = lerp(s0x, BOX[0] + 20, e), py = lerp(s0y, BOX[1] + 20, e) - Math.sin(Math.PI * e) * 120;
          c.strokeStyle = YOU; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.moveTo(px - 8, py); c.lineTo(px - 2, py + 6); c.lineTo(px + 9, py - 8); c.stroke(); }
        c.restore();
        mt(c, 'ASKED?', BOX[0] + 62, BOX[1] + 32, { size: 26, spacing: .12, in: span(toBox, .7, 1), out: span(t, tO10 + .5, tO10 + .9) });
        mt(c, 'ANSWERED ANYWAY', BOX[0] + 62, BOX[1] + 32, { size: 26, spacing: .12, in: span(t, g('answered', 'O.10') + .1, g('answered', 'O.10') + .6), out: span(t, tO11 - .2, tO11 + .2) });
      }
      // ---- O.11 the waffle (the ticks pour in): 100 people, 77 want it slowed or stopped
      const wU = span(t, tO11 - .2, tO11 + 1.2), wFold = quartIO(span(t, tO12 - .1, tO12 + 1.0));
      if (wU > 0 && wFold < 1) {
        const hotT = g('seventy-seven', 'O.11'), slow = g('slowed', 'O.11'), stop = g('stopped', 'O.11');
        for (let i = 0; i < 100; i++) {
          const a = span(wU, i * .005, i * .005 + .3); if (a <= 0) continue;
          const [gx, gy] = wafXY(i), col = i % 10, cellX = WK.x0 + col * WK.cw + WK.cw / 2, cellY = WK.y + 40;
          const fx = lerp(BOX[0] + 20, gx, expoOut(a)), fy = lerp(BOX[1] + 20, gy, expoOut(a));
          const x = lerp(fx, cellX, wFold), y = lerp(fy, cellY, wFold);
          const hu = span(t, hotT + (i / 77) * .9, hotT + (i / 77) * .9 + .3);
          let cc = REST; if (i < 77) cc = mixHex(REST, i < 47 ? YOU : mixHex(YOU, '#ffffff', .4), hu);
          c.save(); c.globalAlpha *= clamp(a * 2) * (1 - span(wFold, .6, 1)); c.fillStyle = cc; c.beginPath(); c.arc(x, y - 8, 9, 0, 7); c.fill(); c.beginPath(); c.roundRect(x - 13, y + 3, 26, 18, 8); c.fill(); c.restore();
        }
        const lo = span(t, tO12 - .35, tO12 + .05);
        mt(c, '77 %', 1110, 360, { size: 150, serif: true, in: span(t, hotT - .1, hotT + .5), out: lo });
        mt(c, 'WANTED POWERFUL AI', 1112, 420, { size: 24, spacing: .14, in: span(t, g('wanted', 'O.11') - .2, g('wanted', 'O.11') + .3), out: lo });
        mt(c, 'SLOWED DOWN OR STOPPED', 1112, 456, { size: 24, spacing: .14, in: span(t, slow - .2, slow + .3), out: lo });
        // legend (two series): swatch + direct label
        const leg = (yy, col2, lab, t0) => { const u = span(t, t0 - .1, t0 + .4); if (u <= 0 || lo >= 1) return; c.save(); c.globalAlpha *= clamp(u * 2) * (1 - lo); c.fillStyle = col2; c.beginPath(); c.roundRect(1112, yy - 20, 24, 24, 4); c.fill(); c.restore(); mt(c, lab, 1150, yy, { size: 26, in: u, out: lo }); };
        leg(560, YOU, 'SLOW DOWN 47 %', slow); leg(608, mixHex(YOU, '#ffffff', .4), 'STOP 30 %', stop);
        leg(656, REST, 'OTHER ANSWERS 23 %', stop + .3);
      }
      // ---- O.12 ten weeks: the training run moves ≥ 6 weeks
      const kU = span(t, tO12 + .3, tO12 + 1.3), kOut = quartIO(span(t, tO13 - .1, tO13 + .9));
      if (kU > 0 && kOut < 1) {
        const push = quartIO(span(t, g('pushed', 'O.12') - .1, g('pushed', 'O.12') + 1.1));
        c.save(); c.globalAlpha *= 1 - span(kOut, .3, .8);
        B.weeks(c, t, WK.x0, WK.y, WK.cw, 10, kU, { hiFrom: 1, hiTo: 1 + Math.round(6 * push) });
        const mx = lerp(WK.x0 + WK.cw / 2, WK.x0 + 6 * WK.cw + WK.cw / 2, push);
        K.ring(c, t, mx, WK.y + 40, 22, span(kU, .5, 1));
        if (push > 0) { c.strokeStyle = YOU; c.lineWidth = 4; c.lineCap = 'round'; K.strokeIn(c, [[WK.x0 + WK.cw / 2, WK.y - 40], [mx, WK.y - 40]], 1); if (push > .9) { c.beginPath(); c.moveTo(mx - 14, WK.y - 52); c.lineTo(mx, WK.y - 40); c.lineTo(mx - 14, WK.y - 28); c.stroke(); } }
        c.restore();
        const ko = span(t, tO13 - .3, tO13 + .05);
        mt(c, 'THE LAB THAT ARGUED AGAINST PAUSING ALONE', WK.x0, 250, { size: 26, spacing: .14, in: span(t, g('lab', 'O.12') - .1, g('lab', 'O.12') + .4), out: ko });
        mt(c, 'ANTHROPIC · ITS NEXT TRAINING RUN', WK.x0, 296, { size: 22, col: SUB, spacing: .16, in: span(t, g('training', 'O.12') - .3, g('training', 'O.12') + .2), out: ko });
        mt(c, '≥ 6 WEEKS LATER', lerp(WK.x0, 1000, 0) + 3.5 * WK.cw - 60, 400, { size: 64, serif: true, align: 'center', in: span(t, g('six', 'O.12') - .15, g('six', 'O.12') + .4), out: ko });
      }
      // ---- O.13 the EU star ring (out of the ten weeks)
      const sU = kOut, sOut = quartIO(span(t, tO14 - .15, tO14 + .8));
      if (sU > 0) {
        const dst = sOut > 0 ? [lerp(STAR.x, 1380, sOut), lerp(STAR.y, 140, sOut), lerp(STAR.r, 30, sOut)] : [STAR.x, STAR.y, STAR.r];
        for (let k = 0; k < 12; k++) { const ci = Math.floor(k * 10 / 12), sx0 = WK.x0 + ci * WK.cw + WK.cw / 2, sy0 = WK.y + 40, a = -Math.PI / 2 + k * Math.PI / 6 + .05 * Math.sin(t * .3);
          const x = lerp(sx0, dst[0] + Math.cos(a) * dst[2], sU), y = lerp(sy0, dst[1] + Math.sin(a) * dst[2], sU);
          c.save(); c.globalAlpha *= 1 - span(t, tO15 - .6, tO15 - .2); c.fillStyle = mixHex('#c9cdea', '#fff1cf', sU); B.star(c, x, y, lerp(10, 20, sU) * lerp(1, .45, sOut), t * .1); c.restore(); }
        const so = span(t, tO14 - .3, tO14 + .05);
        mt(c, 'EUROPEAN UNION', 860, 420, { size: 26, spacing: .2, in: span(t, g('European', 'O.13') + .15, g('European', 'O.13') + .6), out: so });
        mt(c, 'FINES FOR THE LARGEST MODELS', 860, 512, { size: 64, serif: true, in: span(t, g('fine', 'O.13') - .15, g('fine', 'O.13') + .4), out: so });
        mt(c, 'SINCE 2 AUG 2026', 860, 572, { size: 26, spacing: .2, in: span(t, g('largest', 'O.13') - .1, g('largest', 'O.13') + .4), out: so });
      }
      // ---- O.14 three cards above the race lanes: BINDING: NOT YET; the lanes squeeze into one line (carrier into O.15)
      const lnU = span(t, tO14 - .2, tO14 + .8), sq = quartIO(span(t, tO15 - .6, tO15 + .1));
      if (lnU > 0) {
        const cards = [['77 %', 'WANT IT SLOWED', 540], ['≥ 6 WEEKS', 'ONE RUN PUSHED BACK', 960], ['EU FINES', 'LARGEST MODELS', 1380]];
        cards.forEach(([a1, b1, x], i) => { const u = span(t, tO14 - .1 + i * .12, tO14 + .5 + i * .12); if (u <= 0) return; const e = expoOut(u);
          c.save(); c.globalAlpha *= clamp(u * 2) * (1 - span(sq, 0, .5)); c.translate(0, (1 - e) * 30); c.fillStyle = rgba('#02030f', .4); c.beginPath(); c.roundRect(x - 170 + 8, 190 + 10, 340, 130, 10); c.fill();
          c.fillStyle = '#141c50'; c.beginPath(); c.roundRect(x - 170, 190, 340, 130, 10); c.fill(); c.strokeStyle = rgba(P.cream, .3); c.lineWidth = 2; c.stroke();
          K.glowText(c, a1, x, 258, { size: 50, serif: true, align: 'center', col: P.cream, glow: false }); T(c, b1, x, 296, { size: 22, align: 'center', col: SUB, spacing: .14 }); c.restore(); });
        const ys = [560, 640, 720].map((y) => lerp(y, 640, sq));
        B.lanes(c, t, 200, 1720, ys, lnU);
        mt(c, 'BINDING: NOT YET', 960, 830, { size: 40, align: 'center', spacing: .2, in: span(t, g('binds', 'O.14') - .15, g('binds', 'O.14') + .35), out: span(t, tO15 - .5, tO15 - .1) });
      }
    });
    B.src(ctx, 'QUINNIPIAC POLL · US ADULTS · 30 SEPT 2026', span(t, tO11 + .6, tO11 + 1.1), span(t, tO12 - .2, tO12 + .2));
    B.src(ctx, 'ANTHROPIC · 30 NOV 2026', span(t, tO12 + 1.0, tO12 + 1.5), span(t, tO13 - .2, tO13 + .2));
    B.src(ctx, 'EU AI ACT · ENFORCEMENT FOR THE LARGEST MODELS SINCE 2 AUG 2026', span(t, tO13 + .8, tO13 + 1.3), span(t, tO14 - .2, tO14 + .2));
    // the bar labels sink as it bends
    K.scr(ctx, (c) => barLabels(c, t, span(t, tO5 - .2, tO5 + .3)));
  }
  const O05 = {
    id: 'O.05',
    draw(ctx, t) { if (t < r('O.05') + .02) { felt(ctx, t); barPic(ctx, t); K.scr(ctx, (c) => barLabels(c, t, 0)); return; } body(ctx, t); },
    out: { k: 'fn', lead: .25, dur: .95, fn: (ctx, u, dA, dB) => {   // the eyelid: B opens from the squeezed lane line (y 640 at camX)
      dA(ctx); const e = sineIO(u), yc = 640 * 1.05 - (H / 2) * .05 + 0, h = H * 1.6 * e;
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.beginPath(); ctx.rect(-10, yc - h / 2, W + 20, h); ctx.clip(); dB(ctx); ctx.restore();
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.strokeStyle = rgba('#ffe2a0', .6 * (1 - e)); ctx.lineWidth = 3; for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(0, yc + s * h / 2); ctx.lineTo(W, yc + s * h / 2); ctx.stroke(); } ctx.restore(); } },
  };
  // ================================================================ SHOT 4 · WOW: the gun is on the table (pull back), lamplight, everyone seated
  const camT = (t) => xcam(t, [
    [r('O.15') - .5, { x: 1000, y: 552, z: 2.9 }], [r('O.15') + .25, { x: 990, y: 552, z: 2.7 }],
    [r('O.15') + 2.4, { x: 960, y: 540, z: 1.0 }, 'q'], [r('O.16') + 2.5, { x: 960, y: 530, z: 1.06 }], [r('T.01') + .8, { x: 960, y: 530, z: 1.1 }], [r('T.02') + .5, { x: 960, y: 520, z: 1.35 }],
  ], .7);
  const LAMP = [960, 540];
  const O15 = {
    id: 'O.15',
    draw(ctx, t) {
      const warm = span(t, r('O.15') + .1, r('O.15') + 1.8);
      felt(ctx, t, warm * .6);
      const cm = camT(t);
      xview(ctx, cm, (c) => {
        X.table(c, t, { x: 960, y: 560, s: 1, felt: 1, players: 1, seats: 1, you: 1, lit: () => 1 });
        // the lamp pool (warm, the hero light) breathes
        const br = 1 + .035 * Math.sin(t * 1.1) + .012 * Math.sin(t * 2.9);
        c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = K.rad(c, LAMP[0], LAMP[1], 520 * br, [[0, rgba('#ffd9a0', .34 * (.35 + .65 * warm))], [.45, rgba(AMBER.body, .13 * (.35 + .65 * warm))], [1, rgba(AMBER.body, 0)]]); c.fillRect(LAMP[0] - 560, LAMP[1] - 560, 1120, 1120); c.restore();
        const settle = .004 * K.bump(t, TT.GE('yet', 0, r('O.16') - .2) + .15, .5);
        Y.revolverTop(c, t, 960, 556, .62, { ang: settle });
      });
      mt; // (type: none; the picture carries the sentence)
      bigStamp(ctx, t, R, TT);
    },
    out: { k: 'fn', fn: B.irisSoft((t) => { const cm = camT(t), [x, y] = xpt(cm, LAMP[0], LAMP[1]); return [x, y, 150 * cm.z]; }, { pushA: .3, k0: .6, rim: '#ffe2a0' }), lead: .55, dur: 1.4 },
  };
  return [O01, O03, O05, O15];
}
