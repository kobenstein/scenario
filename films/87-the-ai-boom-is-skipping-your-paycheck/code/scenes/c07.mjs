// Film 87 · c07 YOUR PAY STUB AT SK HYNIX → THE WAY IN (D.06–E.09, builder B2). docs/shots.md rows D.06–E.09, docs/MOTION.md.
// S15 'D.06' (out of the ten-year band of c06: PORTAL) the payroll: your line YOU in gold · D.07 payday: your stub slides out of your line
//     · D.08 GROSS PAY, TAXES marked as spoken · D.09 the line PROFIT BONUS writes itself in · D.10 (wow) the rough calculation, line by
//     line: 10 % × Q3 OPERATING PROFIT ₩83.33 TRN ÷ 34,549 EMPLOYEES ≈ ₩241 M = MORE THAN $150,000, BEFORE TAXES; the number flies into
//     the stub's bonus line                                                          carrier: SLIDE (a light edge wipes the vote in) →
// S16 'D.11' Samsung: 100 workers, 74 light up: 73.7 % YES                           carrier: PULL (the vote shrinks into the gift box) →
// S17 'D.12' the gift box, the bow falls away: NOT CHARITY · D.13 the box opens flat into the contract, the clause writes itself; the K
//     beside it: when the upper arm rises, a thread lifts the lower arm                 carrier: IRIS out of the fork of that K →
// S18 'D.14' the boom as a bright centre (SK HYNIX · SAMSUNG), rings outwards · D.15 the camera drifts out to the dim outer ring: your
//     company, a small office, you                                                    carrier: PORTAL into your office's window →
// S19 'D.16' the 54 % dot grid of A.03, small · D.17 it gathers into ONE cyan disc, the frame splits: the same disc in both halves
//     · D.18 left: gold flows from the disc to pay · right: from pay into the disc      carrier: PORTAL into the left stub →
// S20 'E.01' the contract as a lit floor: the people on its payroll inside the light, young people outside its edge
//     carrier: PORTAL into the young people →
// S21 'E.02' the young person at the closed door (A.29) · E.03 the second door opens: warm light, a stub DAY 1
//     carrier: PORTAL through the open door →
// S22 'E.04' the workshop: apprentice and master at the bench, GERMANY, PAID APPRENTICESHIP · E.05 YOUTH UNEMPLOYMENT GERMANY 7.6 % · EU 15.9 %
//     carrier: SLIDE →
// S23 'E.06' USA, a pin: YEAR UP (NOW YEAR UP UNITED) · E.07 two earnings lines, the gap in year 7: +$8,251 A YEAR (STAND 2022)
//     carrier: LINE OPEN (the time axis becomes the ground of the doors) →
// S24 'E.08' four doors lit equally: COLLEGE · APPRENTICESHIP · TRADE · YEAR UP: FIRST-CLASS WAYS IN   carrier: PORTAL into the college door →
// S25 'E.09' the degree (the cost as one line on it) in front of the dark office; the degree leaves the frame, the picture ends on
//     exactly seamE10(ctx, t, 1) (lib/f87_seams.mjs) at E.10 − .35 s: c08 starts there.
import * as K from '../lib/f87_kit.mjs';
import { seamE10 } from '../lib/f87_seams.mjs';
import { glowLine, cutPts, resample, dot, miniStub, kScene, lineOpen, flow, giftBox, rings, diploma } from '../lib/f87_b2.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, smooth, sineIO, quartIO, expoOut, back, bump, big, caps, GOLD, BLUE, STEM, INK, PAPER, LOSS, CYAN, KV } = K;
const fmt = (v) => Math.round(v).toLocaleString('en-US');

export default async function c07(Tm, R) {
  // ================================================================ S15 the payroll · payday · the profit bonus · the calculation (wow)
  const PR = { x: 560, y: 150, w: 800, h: 660 }, YOU = 5, RH = 52;
  const S15 = { id: 'D.06', out: { k: 'slide', lead: .5, dur: 1.1, dir: -1 },
    draw(ctx, t, s) {
      const a = s.a, tYo = s.w('yourself'), tPa = s.w('payroll'), t7 = s.r('D.07'), tGr = s.w('gross'), tTx = s.w('taxes'), tBo = s.w('profit bonus'), tBn = s.w('bonus');
      const t10 = s.r('D.10'), tCa = s.w('calculation'), tSu = s.w('summer'), tQu = s.w('quarter'), tAl = s.w('alone'), tMo = s.w('more than'), tTh = s.w('thousand'), tBe = s.w('before'), tTa = s.we('taxes', 1);
      K.ground(ctx, t, { glow: [900, 480, 1000, .5] });
      // the payroll (leaves to the left when the calculation starts)
      const pv = quartIO(span(t, t10 - .4, t10 + .8)), out = span(t, t7 - .1, t7 + .6) * .5 + pv * .5;
      const z = 1 + .04 * sineIO(span(t, a, t7));
      if (pv < 1) {
        ctx.save(); ctx.globalAlpha *= 1 - pv; ctx.translate(-260 * pv - 120 * span(t, t7, t7 + .9), 0); ctx.translate(960, 480); ctx.scale(z, z); ctx.translate(-960, -480);
        K.doc(ctx, t, { x: PR.x, y: PR.y, w: PR.w, h: PR.h, u: 1, head: 'SK HYNIX · PAYROLL', title: null, lines: [] });
        const r = K.prng(9);
        for (let i = 0; i < 10; i++) {
          const y = PR.y + 120 + i * RH, you = i === YOU, hi = you ? span(t, tYo - .2, tPa + .2) : 0;
          if (hi > 0) { ctx.fillStyle = rgba(PAPER.mark, .8); ctx.fillRect(PR.x + 36, y - 30, (PR.w - 72) * sineIO(hi), 42); }
          K.T(ctx, you ? 'YOU' : `EMPLOYEE ${String(10000 + Math.floor(r() * 89999)).slice(0, 5)}`, PR.x + 50, y, { size: 20, weight: 600, col: PAPER.ink, spacing: .12 });
          ctx.fillStyle = rgba(PAPER.ink2, .3); ctx.fillRect(PR.x + PR.w - 280, y - 12, 220 * (.6 + r() * .4), 10);
        }
        ctx.restore();
      }
      // the stub: slides out of your line (D.07), then sits left for the calculation
      const su = expoOut(span(t, t7 - .15, t7 + .7)), sx = lerp(lerp(960, 1340, su), 500, pv), sy = lerp(lerp(PR.y + 120 + YOU * RH, 470, su), 470, pv), sw = lerp(lerp(300, 600, su), 560, pv);
      const bonusRow = span(t, tBo - .3, tBo + .3), lands = span(t, tTa + .25, tTa + 1.05), bonusVal = lands > .6 ? 'MORE THAN $150,000' : '';
      if (su > 0) {
        const r = K.payStub(ctx, t, { x: sx, y: sy, w: sw, u: 1, rot: -.02, sub: 'SK HYNIX · PAY PERIOD', a: clamp(su * 3),
          rows: [['GROSS PAY', '', span(t, tGr - .1, tGr + .4)], ['TAXES', '', span(t, tTx - .1, tTx + .4)], ['PROFIT BONUS', bonusVal, bonusRow * .0 + span(t, tBn - .1, tBn + .5), bonusRow]] });
        ctx.save(); ctx.translate(sx, sy); ctx.rotate(-.02); ctx.translate(-sx, -sy);
        [0, 1].forEach((i) => { const rc = r.rows[i]; if (rc) { ctx.fillStyle = rgba(PAPER.ink, .45); ctx.fillRect(rc.x + rc.w - 14 - sw * .26, rc.y + rc.h * .32, sw * .26 * (i ? .5 : 1), rc.h * .36); } });
        const rb = r.rows[2]; if (rb && lands > 0) K.halo(ctx, rb.x + rb.w - 100, rb.y + rb.h / 2, 220, .9 * bump(lands, .5, 1.5), GOLD.base, GOLD.core);
        ctx.restore();
      }
      // D.10 the calculation, line by line
      if (pv > 0) {
        const x0 = 900, L = (u, txt, y, o = {}) => { if (u <= 0) return; ctx.save(); ctx.globalAlpha *= clamp(u * 2); big(ctx, txt, x0, y, o.size ?? 50, u, { warm: o.warm ?? 0 }); ctx.restore(); };
        const l1 = span(t, tCa - .15, tCa + .4), l2 = span(t, tSu - .1, tSu + .4), l3 = span(t, tQu + .05, tQu + .5), l4 = span(t, tAl + .1, tAl + .55);
        caps(ctx, 'A ROUGH CALCULATION · ONE SUMMER QUARTER (Q3 2026)', x0, 190, span(t, tCa - .2, tCa + .3), { size: 20, col: GOLD.lit });
        L(l1, [['10 %', .9], ['  ×  operating profit', 0]], 262); caps(ctx, 'Q3 2026 · ₩83.33 TRILLION', x0 + 4, 296, l2, { size: 19 });
        L(l3, [['÷  34,549 ', 0], ['employees', 0]], 370);
        L(l4, [['≈  ₩241 million each', 0]], 452);
        ctx.fillStyle = rgba(P.cream, .5 * l4); ctx.fillRect(x0, 482, 760 * sineIO(l4), 2);
        const mu = span(t, tMo - .15, tMo + .3), fly = quartIO(lands);
        if (mu > 0 && fly < 1) {
          const v = lerp(0, 150000, expoOut(span(t, tMo, tTh + .4)));
          ctx.save(); ctx.globalAlpha *= 1 - span(fly, .7, 1);
          const fx = lerp(x0, sx - sw * .1, fly), fy = lerp(590, sy + sw * .26, fly), fs = lerp(86, 22, fly);
          caps(ctx, 'MORE THAN', fx + 4, fy - fs * 1.05, mu, { size: Math.max(14, fs * .26), col: GOLD.lit });
          big(ctx, [['$' + fmt(v), .95]], fx, fy, fs, mu);
          ctx.restore();
        }
        caps(ctx, 'PER WORKER · BEFORE TAXES · ROUGH ESTIMATE, Q3 2026', x0 + 4, 640, span(t, tBe - .15, tBe + .4) * (1 - span(fly, 0, .3)), { size: 20 });
        K.source(ctx, 'SK HYNIX Q3 2026 OPERATING PROFIT ₩83.33 TRN (28 OCT 2026) · 34,549 EMPLOYEES · 10 % ÷ HEADCOUNT · MORE THAN $150,000 AT ANY 2026 RATE · STAND 8 DEC 2026', span(t, tCa, tCa + .6));
      }
    } };

  // ================================================================ S16 Samsung: the vote
  const BOXF = [960 - 112, 590 - 63, 224, 126];   // the gift box's front in S17 (16:9: the pull carrier)
  const S16 = { id: 'D.11', pre: .1, out: { k: 'pull', lead: .7, dur: 1.4, win: BOXF, radius: 8 },
    draw(ctx, t, s) {
      const tSa = s.w('Samsung'), tCh = s.w('chip'), tVo = s.w('voted'), tSi = s.w('similar');
      K.ground(ctx, t, { glow: [960, 470, 1000, .45] });
      const lit = span(t, tVo - .1, tVo + 1.2);
      K.dotGrid(ctx, t, { x: 520, y: 360, cols: 25, rows: 4, gap: 36, r: 13, n: 74, u: span(t, s.a, s.a + .8), litU: lit, on: K.armCol(.7).lit, off: '#2b3878', kind: 'person' });
      K.counter(ctx, t, { x: 520, y: 300, from: 0, to: 73.7, dec: 1, suffix: ' %', size: 96, u: span(t, tVo - .1, tVo + 1.1), warm: .85 });
      caps(ctx, 'VOTED YES', 840, 300, span(t, tVo + .3, tVo + .8), { size: 22, col: GOLD.lit });
      caps(ctx, 'SAMSUNG · CHIP WORKERS', 520, 190, span(t, tSa - .1, tCh + .4), { size: 22, col: P.cream });
      caps(ctx, 'A SIMILAR PROFIT-SHARING DEAL', 520, 560, span(t, tSi - .1, tSi + .4), { size: 20 });
      K.source(ctx, 'SAMSUNG ELECTRONICS UNION VOTE · 27 MAY 2026 · 73.7 % OF 62,616 VOTES · QUARTZ, 27 MAY 2026', span(t, tVo, tVo + .5));
    } };

  // ================================================================ S17 not charity · pay written into a contract · the thread lifts the lower arm
  const VK = { ...KV.upright, x: -2.1, f: 950, hy: 480 };
  const S17 = { id: 'D.12', pre: .1, out: { k: 'iris', lead: .55, dur: 1.4, c: (t) => { const F = K.kProj(VK)(0, 0); return [F[0], F[1], 26]; } },
    draw(ctx, t, s) {
      const tCh = s.w('charity'), t13 = s.r('D.13'), tWr = s.w('written'), tCo = s.w('contract'), tWi = s.w('wins'), tWt = s.w('win too');
      K.ground(ctx, t, { glow: [900, 520, 1000, .45] });
      const op = quartIO(span(t, t13 - .1, t13 + 1)), bx = lerp(960, 560, op);
      giftBox(ctx, t, bx, 590 + op * 120, 200, { off: span(t, tCh - .25, tCh + .6), a: 1 - op });
      big(ctx, [['Not ', 0], ['charity.', .9]], W / 2, 220, 78, span(t, tCh - .1, tCh + .35) * (1 - span(t, t13, t13 + .5)), { align: 'center' });
      // the contract rises out of the opened box; its clause writes itself
      const cu = span(t, t13, t13 + .9);
      if (cu > 0) {
        const cl = [['Profit sharing:', tWr], ['10 % of operating profit', tCo], ['goes to the employees.', tCo + .5], ['No cap. Ten years.', tCo + 1]];
        const r = K.doc(ctx, t, { x: 190, y: 190, w: 720, h: 560, u: cu, head: 'SK HYNIX · WAGE AGREEMENT', title: 'Clause', size: 34, lines: cl.map(([l, tl]) => (t > tl ? l : null)), marks: [{ line: 1, from: 0, to: 1, u: span(t, tWi - .2, tWi + .5) }] });
        big(ctx, [['Pay, ', 0], ['written into a contract.', .9]], 190, 150, 48, span(t, tCo - .2, tCo + .3));
      }
      // the K: the upper arm rises with A.I., a thread lifts the lower arm with it
      const ku = span(t, tCo, tCo + .8); if (ku > 0) {
        const cl = back(span(t, tWi - .1, tWi + .8)), lift = back(span(t, tWt - .35, tWt + .7)), th = span(t, s.w('people') - .2, tWt);
        const k = K.kLetter(ctx, t, { view: VK, geom: { climb: .12 + .14 * cl, slide: .12, bend: .9 * lift }, warm: .75 * span(t, tWt - .3, tWt + .8), fork: .35, a: ku });
        const e = k.up(1); K.halo(ctx, e[0], e[1], 100, .5 * bump(t, tWi - .1, 1.2), GOLD.base, GOLD.core);
        if (th > 0) { const lo = k.low(1); K.thread(ctx, e[0], e[1], lo[0], lo[1], th, { col: GOLD.lit, w: 3, tension: 1 - lift, t }); }
        caps(ctx, 'THE COMPANY WINS WITH A.I.', e[0] + 30, e[1] + 6, span(t, tWi - .1, tWi + .4) * ku, { size: 19, col: GOLD.lit });
        const lo = k.low(1); caps(ctx, 'ITS PAYROLL WINS TOO', lo[0] + 36, lo[1] + 8, span(t, tWt - .1, tWt + .4), { size: 19, col: K.armCol(.8).lit });
      }
    } };

  // ================================================================ S18 the limit: the centre of the boom · your company far out
  const RC = [700, 470], OFF = [1560, 770];
  const S18 = { id: 'D.14', pre: .1, out: { k: 'portal', lead: .45, dur: 1.4, win: (t) => winOf(t), radius: 4 },
    draw(ctx, t, s) {
      const a = s.a, tLi = s.w('limit'), tCe = s.w('center'), t15 = s.r('D.15'), tYo = s.w('Yours');
      const cam = quartIO(span(t, t15 - .3, t15 + 1.2));
      K.ground(ctx, t, { glow: [RC[0], RC[1], 900, .35] });
      ctx.save(); camApply(ctx, cam);
      rings(ctx, t, RC[0], RC[1], 1050, { u: expoOut(span(t, a, a + 1.4)), n: 7 });
      caps(ctx, 'SK HYNIX', RC[0], RC[1] - 10, span(t, tCe - .3, tCe + .2), { size: 26, align: 'center', col: P.night0 });
      caps(ctx, 'SAMSUNG', RC[0], RC[1] + 28, span(t, tCe - .1, tCe + .4), { size: 26, align: 'center', col: P.night0 });
      caps(ctx, 'THE CENTRE OF THE BOOM', RC[0], RC[1] + 190, span(t, tCe, tCe + .5), { size: 22, align: 'center', col: GOLD.lit });
      // your company: a small, dim office far out in the outer ring, you beside it
      const ou = span(t, t15 - .5, tYo + .2);
      K.building(ctx, t, OFF[0] - 70, OFF[1], 140, 150, { kind: 'office', seed: 4, lit: (k) => (k === 3 ? .8 : .12), a: .5 + .5 * ou });
      ctx.save(); ctx.globalAlpha *= ou; K.du(ctx, OFF[0] + 110, OFF[1], 64, { pose: 'look', look: .3 }); ctx.restore();
      caps(ctx, 'YOUR COMPANY', OFF[0], OFF[1] + 38, span(t, tYo - .1, tYo + .4), { size: 18, align: 'center', col: P.cream });
      ctx.restore();
      big(ctx, [['The limit: ', 0], ['the centre.', .9]], 160, 220, 60, span(t, tLi - .1, tLi + .4) * (1 - span(t, t15 - .2, t15 + .3)));
      big(ctx, [['Yours probably ', 0], ['doesn’t.', .9]], 160, 220, 60, span(t, tYo - .1, tYo + .4));
    } };
  const camK = 1.9, camApply = (ctx, c) => { const z = lerp(1, camK, c), fx = lerp(960, OFF[0], c), fy = lerp(540, OFF[1] - 60, c); ctx.translate(960, 540); ctx.scale(z, z); ctx.translate(-fx, -fy); };
  function winOf() { // the lit window of your office, in screen space at the end of the camera move (cam = 1)
    const z = camK, wx = OFF[0] - 70 + 140 * .5, wy = OFF[1] - 150 * .6; return [960 + (wx - OFF[0]) * z - 56, 540 + (wy - (OFF[1] - 60)) * z - 31.5, 112, 63];
  }

  // ================================================================ S19 the same technology, opposite directions
  const LS = [470, 700], RS = [1450, 700], LD = [520, 420], RD = [1400, 420];
  const S19 = { id: 'D.16', pre: .1, out: { k: 'portal', lead: .45, dur: 1.4, win: [LS[0] - 88, LS[1] - 49.5, 176, 99], radius: 6 },
    draw(ctx, t, s) {
      const a = s.a, tTr = s.w('trimming'), tFu = s.w('fund'), t17 = s.r('D.17'), tTe = s.w('technology'), t18 = s.r('D.18'), tDi = s.w('direction');
      K.ground(ctx, t, { glow: [960, 480, 1000, .45] });
      const gather = quartIO(span(t, t17 - .5, t17 + .3)), split = quartIO(span(t, t17 + .3, t18 - .1));
      if (gather < 1) {
        ctx.save(); ctx.globalAlpha *= 1 - gather; ctx.translate(960, 440); ctx.scale(1 - .8 * gather, 1 - .8 * gather); ctx.translate(-960, -440);
        K.dotGrid(ctx, t, { x: 960 - 4.5 * 30, y: 440 - 4.5 * 30, cols: 10, rows: 10, gap: 30, r: 9, n: 54, u: span(t, a, a + .9), litU: span(t, tTr - .3, tFu + .4) });
        ctx.restore();
        caps(ctx, '54 % OF LEADERS · CUT OR WILL CUT PAY TO FUND A.I.', 960, 660, span(t, tTr - .1, tTr + .4) * (1 - gather), { size: 21, align: 'center', col: GOLD.lit });
        K.source(ctx, 'SURVEY OF 866 BUSINESS LEADERS · RESUMEBUILDER · MARCH 2026', span(t, tTr, tTr + .5) * (1 - gather));
      }
      if (gather > 0) {
        const dl = split; if (dl > 0) { ctx.fillStyle = rgba(P.cream, .25 * dl); ctx.fillRect(959, 540 - 420 * dl, 2, 840 * dl); }
        const lx = lerp(960, LD[0], split), rx = lerp(960, RD[0], split);
        K.machine(ctx, lx, lerp(440, LD[1], split), 34 + 6 * gather, t, { a: gather, think: .3 }); if (split > 0) K.machine(ctx, rx, lerp(440, RD[1], split), 40, t, { a: split, think: .3 });
        big(ctx, [['Same technology.', 0]], W / 2, 190, 64, span(t, tTe - .3, tTe + .2) * (1 - span(t, t18 - .2, t18 + .2)), { align: 'center' });
        const fu = span(t, t18 - .2, t18 + .6);
        if (fu > 0) {
          miniStub(ctx, t, LS[0], LS[1], { a: fu, s: .9, gold: 1, glow: .5 * fu }); miniStub(ctx, t + 1, RS[0], RS[1], { a: fu, s: .9 });
          flow(ctx, t, [LD[0], LD[1] + 40], [LS[0], LS[1] - 50], fu, { n: 22, arc: 60, spread: 26, speed: .6 });
          flow(ctx, t, [RS[0], RS[1] - 50], [RD[0], RD[1] + 40], fu, { n: 22, arc: 60, spread: 26, speed: .6, col: { lit: '#c6f1ff', base: CYAN.body } });
          caps(ctx, 'A.I. → PAY', LD[0] + 70, 580, fu, { size: 22, col: GOLD.lit }); caps(ctx, 'PAY → A.I.', RD[0] + 70, 580, fu, { size: 22, col: '#8fe6ff' });
          caps(ctx, 'SK HYNIX', LD[0], 320, fu, { size: 20, align: 'center' }); caps(ctx, 'COMPANIES TRIMMING PAY', RD[0], 320, fu, { size: 20, align: 'center' });
        }
        big(ctx, [['Opposite ', .9], ['direction.', 0]], W / 2, 190, 64, span(t, t18 - .1, tDi + .2), { align: 'center' });
      }
    } };

  // ================================================================ S20 the contract only helps people who already have the job
  const YG = [1150, 560, 420, 236];
  const S20 = { id: 'E.01', pre: .1, out: { k: 'portal', lead: .45, dur: 1.4, win: YG, radius: 6 },
    draw(ctx, t, s) {
      const a = s.a, tHe = s.w('helps'), tAl = s.w('already'), tJo = s.w('job'), tTr = s.w('trying');
      K.ground(ctx, t, { glow: [560, 600, 900, .4] });
      const GY = 790, edge = 980;
      // the contract stands behind its people; its light ends at an edge
      K.doc(ctx, t, { x: 230, y: 130, w: 560, h: 420, u: span(t, a - .2, a + .5), head: 'SK HYNIX · WAGE AGREEMENT', title: 'Clause', size: 26, lines: ['10 % of operating profit', 'goes to the employees.', null], rot: -.015 });
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = K.lin(ctx, 0, 0, edge, 0, [[0, rgba(GOLD.base, .14)], [.92, rgba(GOLD.base, .14)], [1, rgba(GOLD.base, 0)]]); ctx.beginPath(); ctx.moveTo(150, GY - 40); ctx.lineTo(edge, GY - 40); ctx.lineTo(edge + 60, H); ctx.lineTo(80, H); ctx.closePath(); ctx.fill(); ctx.restore();
      ctx.fillStyle = rgba(GOLD.lit, .5 + .2 * Math.sin(t * 2)); ctx.fillRect(edge, GY - 40, 2, H - GY + 40);
      [300, 420, 540, 660, 780].forEach((x, i) => K.person(ctx, x, GY + (i % 2) * 14, 150 + (i % 3) * 8, { pose: i === 2 ? 'look' : 'stand', look: .3, back: .5 }));
      caps(ctx, 'ALREADY HIRED', 540, GY + 64, span(t, tAl - .1, tAl + .4), { size: 20, align: 'center', col: GOLD.lit });
      const yu = span(t, tJo - .4, tJo + .3);
      [1230, 1350, 1470].forEach((x, i) => { ctx.save(); ctx.globalAlpha *= yu; K.person(ctx, x + (1 - expoOut(yu)) * 60, GY + 6, 128 + i * 6, { pose: 'stand', dir: -1, look: .2 }); ctx.restore(); });
      caps(ctx, 'NOT YET IN', 1350, GY + 64, span(t, tJo, tJo + .5), { size: 20, align: 'center' });
      big(ctx, [['Only for those who ', 0], ['have the job.', .9]], 1000, 250, 52, span(t, tHe - .1, tHe + .4));
    } };

  // ================================================================ S21 the closed door · the way in that pays from day one
  const GY = 770, DA = 700, DB = 1240, DH = 400;
  const S21 = { id: 'E.02', pre: .1, out: { k: 'portal', lead: .5, dur: 1.4, win: [DB - 96, GY - DH + 20, 192, 108], radius: 4 },
    draw(ctx, t, s) {
      const tTr = s.w('trying'), t3 = s.r('E.03'), tWa = s.w('way in'), tDa = s.w('day one');
      K.ground(ctx, t, { glow: [960, 560, 1000, .4] });
      ctx.fillStyle = K.lin(ctx, 0, GY, 0, H, [[0, '#1b2558'], [1, '#0b1130']]); ctx.fillRect(-W, GY, W * 3, H); ctx.fillStyle = rgba('#7f93d6', .3); ctx.fillRect(-W, GY - 1, W * 3, 2);
      K.door(ctx, t, DA, GY, DH, { open: 0, sign: 'NO OPENINGS' });
      const ou = span(t, t3 - .3, t3 + .4), op = span(t, tWa - .3, tDa + .2);
      K.door(ctx, t, DB, GY, DH, { open: op, a: ou });
      const turn = span(t, tWa - .2, tWa + .3);
      K.person(ctx, DA + 150, GY, 150, { pose: turn > .5 ? 'look' : 'stand', dir: turn > .5 ? 1 : -1, look: .2 + .3 * turn });
      caps(ctx, 'TRYING TO GET IN', DA + 150, GY + 46, span(t, tTr - .1, tTr + .4), { size: 20, align: 'center' });
      const st = span(t, tDa - .3, tDa + .4);
      if (st > 0) { miniStub(ctx, t, DB, GY - DH * .55, { a: st, s: .75, gold: 1, glow: .4 }); K.T(ctx, 'DAY 1', DB - 46, GY - DH * .55 + 4, { size: 20, weight: 700, col: PAPER.ink, spacing: .14, a: st }); }
      big(ctx, [['Pays from ', 0], ['day one.', .9]], 160, 240, 60, span(t, tDa - .3, tDa + .2));
    } };

  // ================================================================ S22 Germany: the paid apprenticeship · youth unemployment
  const S22 = { id: 'E.04', pre: .1, out: { k: 'slide', lead: .6, dur: 1.6, dir: -1 },
    draw(ctx, t, s) {
      const a = s.a, tGe = s.w('Germany'), tPa = s.w('paid apprentices'), tIn = s.w('inside'), t5 = s.r('E.05'), tHa = s.w('half'), tEU = s.w('European');
      const sh = quartIO(span(t, t5 - .3, t5 + 1));
      // the workshop (warm, one lamp) — shifts left and dims for the bars
      ctx.save(); ctx.translate(-420 * sh, 0);
      ctx.fillStyle = K.lin(ctx, 0, 0, 0, H, [[0, '#1a1430'], [.65, '#2a1d2c'], [1, '#120c1c']]); ctx.fillRect(-W, -H, W * 4, H * 3);
      K.lightCone(ctx, 900, 700, 560, .9 + .05 * Math.sin(t * 1.4)); K.halo(ctx, 900, 560, 620, .28, GOLD.base, P.core1);
      ctx.fillStyle = '#2b2238'; ctx.fillRect(560, 650, 700, 34); ctx.fillStyle = '#1b1526'; ctx.fillRect(590, 684, 26, 140); ctx.fillRect(1200, 684, 26, 140);
      ctx.fillStyle = mixHex(GOLD.base, '#2b2238', .2); ctx.fillRect(840, 622, 140, 28); K.halo(ctx, 910, 630, 90, .4 + .2 * Math.sin(t * 3.1), GOLD.base, GOLD.core);
      K.person(ctx, 770, 824, 230, { pose: 'point', dir: 1, light: 1, back: .4 }); K.person(ctx, 1060, 824, 200, { pose: 'reach', dir: -1, light: -1, back: .5 });
      caps(ctx, 'MASTER', 770, 868 - 30, span(t, tIn - .1, tIn + .4) * (1 - sh), { size: 18, align: 'center', col: P.cream }); caps(ctx, 'APPRENTICE', 1060, 868 - 30, span(t, tPa - .1, tPa + .4) * (1 - sh), { size: 18, align: 'center', col: GOLD.lit });
      ctx.restore();
      ctx.save(); ctx.globalAlpha *= 1 - sh;
      K.mapShape(ctx, t, 'germany', 1580, 300, 220, { u: span(t, tGe - .3, tGe + .9), glow: .6 }); caps(ctx, 'GERMANY', 1580, 470, span(t, tGe - .1, tGe + .4), { size: 22, align: 'center', col: P.cream });
      caps(ctx, 'PAID APPRENTICESHIP · PAY FROM DAY ONE', 160, 200, span(t, tPa - .1, tPa + .4), { size: 22, col: GOLD.lit });
      ctx.restore();
      // E.05 the bars
      if (sh > 0) {
        ctx.fillStyle = rgba(P.night0, .55 * sh); ctx.fillRect(840, 0, W, H);
        caps(ctx, 'YOUTH UNEMPLOYMENT · UNDER 25 · OCTOBER 2026', 980, 300, sh, { size: 20 });
        K.bars(ctx, t, { x: 980, y: 400, w: 680, max: 17, h: 54, gap: 90, valueSize: 56, rows: [
          { label: 'GERMANY', v: 7.6, text: '7.6 %', col: GOLD.base, u: span(t, t5 + .2, t5 + 1.1) },
          { label: 'EUROPEAN UNION', v: 15.9, text: '15.9 %', col: K.armCol(.15).lit, u: span(t, tEU - .3, tEU + .7) }] });
        big(ctx, [['About ', 0], ['half.', .9]], 980, 230, 64, span(t, tHa - .1, tHa + .35));
        K.source(ctx, 'EUROSTAT · 2 DEC 2026 · SEASONALLY ADJUSTED, OCTOBER 2026', sh);
      }
    } };

  // ================================================================ S23 Year Up: the pin · the gap in year 7
  const AX = 720;   // the chart's time axis (becomes the ground of the doors)
  const S23 = { id: 'E.06', pre: .1, out: { k: 'fn', fn: lineOpen(AX), lead: .5, dur: 1.2 },
    draw(ctx, t, s) {
      const a = s.a, tAm = s.w('America'), tYU = s.w('Year Up'), t7 = s.r('E.07'), tPa = s.w('participants'), tEi = s.w('eight thousand'), tYe = s.w('a year');
      K.ground(ctx, t, { glow: [960, 480, 1000, .45] });
      const mv = quartIO(span(t, t7 - .3, t7 + 1)), mx = lerp(960, 330, mv), my = lerp(470, 250, mv), mw = lerp(900, 300, mv);
      const pj = K.mapShape(ctx, t, 'usa', mx, my, mw, { u: span(t, a - .2, a + 1.2), a: 1 - .5 * mv, glow: .4 });
      const [px, py] = pj(-96, 39); K.pin(ctx, t, px, py, span(t, tYU - .3, tYU + .3) * (1 - mv), 'YEAR UP', {});
      caps(ctx, 'A JOB-TRAINING PROGRAM · (NOW YEAR UP UNITED)', 960, 800, span(t, tYU, tYU + .5) * (1 - mv), { size: 20, align: 'center', col: GOLD.lit });
      if (mv > 0) {
        const x0 = 680, x1 = 1600, yT = 260, X = (y) => lerp(x0, x1, y / 7), wu = sineIO(span(t, tPa - .3, tEi + .4));
        ctx.save(); ctx.globalAlpha *= mv;
        ctx.fillStyle = rgba(INK.sub, .5); ctx.fillRect(x0, AX, x1 - x0, 2);
        for (let y = 1; y <= 7; y++) caps(ctx, String(y), X(y), AX + 34, 1, { size: 18, align: 'center' }); caps(ctx, 'YEARS AFTER THE PROGRAM', x0, AX + 72, 1, { size: 18 });
        const ctrl = [], yu = []; for (let i = 0; i <= 28; i++) { const y = i / 4, f = y / 7; ctrl.push([X(y), lerp(600, 470, f)]); yu.push([X(y), lerp(600, 470, f) - 150 * smooth(clamp(y / 2.5)) * (1 - .05 * Math.sin(y))]); }
        glowLine(ctx, cutPts(ctrl, wu), K.armCol(.1).lit, 5); glowLine(ctx, cutPts(yu, wu), GOLD.base, 6);
        caps(ctx, 'WITH YEAR UP', X(7) + 20, yu.at(-1)[1] + 6, span(wu, .9, 1), { size: 18, col: GOLD.lit }); caps(ctx, 'WITHOUT', X(7) + 20, ctrl.at(-1)[1] + 6, span(wu, .9, 1), { size: 18, col: K.armCol(.1).lit });
        const gu = span(t, tEi - .2, tYe + .3); if (gu > 0) { ctx.strokeStyle = rgba(P.cream, .8 * gu); ctx.lineWidth = 2; ctx.setLineDash([6, 8]); ctx.beginPath(); ctx.moveTo(X(7) - 30, ctrl.at(-1)[1]); ctx.lineTo(X(7) - 30, lerp(ctrl.at(-1)[1], yu.at(-1)[1], expoOut(gu))); ctx.stroke(); ctx.setLineDash([]); }
        big(ctx, [['+$8,251', .9]], X(7) - 300, (ctrl.at(-1)[1] + yu.at(-1)[1]) / 2 + 22, 66, gu); caps(ctx, 'A YEAR, IN YEAR 7', X(7) - 296, (ctrl.at(-1)[1] + yu.at(-1)[1]) / 2 + 58, gu, { size: 18, col: GOLD.lit });
        caps(ctx, 'ANNUAL EARNINGS', x0, yT - 40, 1, { size: 20 });
        ctx.restore();
        K.source(ctx, 'OPRE / ABT ASSOCIATES · “BENEFITS THAT LAST” · 2022 · STAND 2022 · LINES SCHEMATIC, THE GAP IN YEAR 7 MEASURED', mv);
      }
    } };

  // ================================================================ S24 four doors, all first-class ways in
  const DX = [460, 820, 1180, 1540], DLAB = ['COLLEGE', 'APPRENTICESHIP', 'TRADE', 'YEAR UP'], DHH = 360;
  const S24 = { id: 'E.08', pre: .1, out: { k: 'portal', lead: .6, dur: 1.8, win: [DX[0] - 86, AX - DHH + 30, 172, 97], radius: 4 },
    draw(ctx, t, s) {
      const tKi = s.w('kids'), tAp = s.w('apprenticeship'), tTr = s.w('trade'), tYU = s.w('Year Up'), tFi = s.w('first-class');
      K.ground(ctx, t, { glow: [960, 560, 1000, .45] });
      ctx.fillStyle = K.lin(ctx, 0, AX, 0, H, [[0, '#1b2558'], [1, '#0b1130']]); ctx.fillRect(-W, AX, W * 3, H); ctx.fillStyle = rgba('#7f93d6', .3); ctx.fillRect(-W, AX - 1, W * 3, 2);
      const opens = [s.a + .2, tAp - .1, tTr - .1, tYU - .1], eq = span(t, tFi - .2, tFi + .5);
      DX.forEach((x, i) => { const o = span(t, opens[i] - .2, opens[i] + .5); K.door(ctx, t, x, AX, DHH, { open: lerp(.25, 1, o) * (i === 0 ? 1 : o) + .0, a: span(t, s.a + i * .08, s.a + .4 + i * .08) }); caps(ctx, DLAB[i], x, AX + 44, span(t, opens[i] - .1, opens[i] + .4), { size: 20, align: 'center', col: o > .5 ? GOLD.lit : P.cream }); if (eq > 0) K.halo(ctx, x, AX - DHH / 2, 200, .25 * eq, GOLD.base, GOLD.core); });
      const ku = span(t, tKi - .3, tKi + .4); ctx.save(); ctx.globalAlpha *= ku; K.person(ctx, 1000 + 20 * Math.sin(t * .4), AX + 150, 110, { pose: 'look', look: .25, back: .5 }); ctx.restore();
      big(ctx, [['First-class ', .9], ['ways in.', 0]], W / 2, 200, 70, span(t, tFi - .2, tFi + .3), { align: 'center' });
    } };

  // ================================================================ S25 the degree with no job behind it → seamE10 (the dark office, your one window lit)
  const tEnd = R['E.10'] - .35;
  const S25 = { id: 'E.09', pre: .1, out: { k: 'cut' },
    draw(ctx, t, s) {
      const tEx = s.w('expensive'), tDe = s.w('degree'), tNo = s.w('no job'), tBe = s.w('behind');
      seamE10(ctx, t, 1);
      const away = sineIO(span(t, tNo + .3, tEnd - .4)), dy = lerp(0, 760, away), dx = lerp(0, -140, away);
      diploma(ctx, t, 960 + dx, 470 + dy - 30 * sineIO(span(t, tNo - .2, tNo + .6)), 720, { u: span(t, s.a, s.a + .7), cost: span(t, tEx - .1, tDe + .4), rot: lerp(-.03, -.12, away), a: 1 - span(away, .85, 1) });
      caps(ctx, 'AN EXPENSIVE DEGREE', 160, 220, span(t, tEx - .1, tEx + .4) * (1 - span(t, tBe, tBe + .5)), { size: 22, col: P.cream });
      big(ctx, [['No job ', 0], ['behind it.', .9]], 160, 300, 60, span(t, tNo - .1, tNo + .35) * (1 - span(t, tEnd - 1, tEnd - .45)));
    } };
  return [S15, S16, S17, S18, S19, S20, S21, S22, S23, S24, S25];
}
