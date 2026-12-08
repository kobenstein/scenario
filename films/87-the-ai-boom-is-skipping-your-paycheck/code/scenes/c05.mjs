// Film 87 · c05 THE TURN (B.05–B.19, builder B2). docs/shots.md rows B.05–B.19, docs/MOTION.md, docs/BRIEF-builders.md.
// S1 'B.05' (pre .3) starts on seamB05 (the upright K, no bend): the K steps left, the BofA lines grow out of its arm ends (chart grammar of
//    c01 S4) and cross in JULY: BOTTOM 5.2 % · TOP 4.2 % · then the July point of the bottom line travels down and becomes the origin of
//    the October spending bars (B.06): LOWER INCOMES +5.9 % · ALL HOUSEHOLDS +5.8 %          carrier: PORTAL into the LOWER INCOMES bar →
// S2 'B.07' the PNC plate: "…that K-shaped pattern has reversed in 2026." marked gold as spoken
//    carrier: PULL (the whole plate shrinks into the bend of the lower arm of S3) →
// S3 'B.08' the bent K, two empty slots under the bend, ? · B.09 the first slot fills: TAXES       carrier: PORTAL into the TAXES slot →
// S4 'B.10' the pay stub: TAX WITHHELD shrinks, TAKE-HOME grows · B.11 take-home steps up ONCE · B.12 the extra growth fades after ABOUT
//    1 YEAR, the level stays                                                                   carrier: PULL back into the TAXES slot →
// S5 'B.13' the slots again: the second slot fills with people                                carrier: PORTAL into the PEOPLE slot →
// S6 'B.14' a row of workers on one ground: gaps open, HELP WANTED signs rise (BofA quote) · B.15 the camera trucks right along the same
//    ground: one worker walks from one door to the next: SWITCHERS +4.7 % · STAYERS +3.4 %   carrier: PULL back into the SWITCHERS slot →
// S7 'B.16' the list TAXES · SCARCE WORKERS · SWITCHERS · the slot A.I. PROFITS stays empty (the machine disc stays up on the upper arm)
//    · B.17 the bend glows: AT THE BOTTOM · B.18 a spending line follows the bend · B.19 (wow) the stub at the end of the lower arm lifts,
//    the arm follows it: THE K FOLLOWS THE PAYCHECK; the K starts to lie down .9 s before S.01 (anchor: you at the knick)
//    → c06 S.01 draws the same anchorK(lieAt(t)) (lib/f87_b2.mjs): out: cut on an identical frame, the lie-down runs across it.
import * as K from '../lib/f87_kit.mjs';
import { seamB05, KB05 } from '../lib/f87_seams.mjs';
import { glowLine, cutPts, resample, dot, slot, slotRect, slotWin, workersRow, helpSign, miniStub, kScene, anchorK, ANCHOR, VS, wordsIO, lieAt } from '../lib/f87_b2.mjs';
const { W, H, P, rgba, clamp, lerp, span, smooth, sineIO, quartIO, expoOut, back, bump, big, caps, GOLD, BLUE, STEM, INK, PAPER, KV } = K;

// the bend region of the slot K (S3/S5/S7 view): the S2 plate is pulled into it
const BENDK = { climb: .12, slide: .12, bend: .55 };
const bendRect = (() => { const k = K.kProj(VS), g = K.kGeom(BENDK), p = g.lower[Math.round(g.lower.length * .86)]; const [x, y] = k(p[0], p[1]); return [x - 88, y - 49.5, 176, 99]; })();

// the K with the slots under the bend (S3, S5, S7). o { slots: [{ a, fill, kind, label, labelU, pulse }], q (the ? 0..1), bend, warm, V, extra(k) }
function slotsK(ctx, t, o) {
  kScene(ctx, t, o.V || VS, { glowX: 760 });
  const k = K.kLetter(ctx, t, { view: o.V || VS, geom: { climb: .12, slide: .12, bend: o.bend ?? .55 }, warm: o.warm ?? .4, fork: .3 });
  (o.slots || []).forEach((s, i) => s && slot(ctx, t, i, s));
  if ((o.q ?? 0) > 0) { K.halo(ctx, 1560, 640, 150, .35 * o.q, GOLD.base, GOLD.core); big(ctx, [['?', .9]], 1560, 760, 190, o.q, { align: 'center' }); }
  return k;
}

export default async function c05(Tm, R) {
  // ================================================================ S1 July crossing → October spending bars
  const BAR = [640, 500, 900 * 5.9 / 7, 56];
  const S1 = { id: 'B.05', pre: .3, out: { k: 'portal', lead: .6, dur: 1.8, win: [BAR[0] - 40, BAR[1] - 52, BAR[2] + 200, BAR[3] + 104], radius: 10 },
    draw(ctx, t, s) {
      const a = s.a, tSu = s.w('summer'), tPu = s.w('pulls'), tAh = s.w('ahead'), tOc = s.r('B.06'), tBo = s.w('bottom', 1), tAv = s.w('average');
      const ch = quartIO(span(t, a + .15, a + 1.4));                                       // chart phase (0 at the seam: exactly seamB05)
      const V = { ...KB05.view, x: lerp(KB05.view.x, 1.45, ch), f: lerp(KB05.view.f, 1180, ch), hy: lerp(520, 470, ch) };
      const off = quartIO(span(t, tOc - .25, tOc + .8));                                   // October: the chart leaves, the bars come
      if (ch <= 0) { seamB05(ctx, t); return; }
      K.ground(ctx, t, { glow: [lerp(960, 820, ch), 520, 950, .45] });
      const k = K.kLetter(ctx, t, { view: V, geom: KB05.geom, warm: 0, fork: .35, a: 1 - off });
      const up = k.up(1), lo = k.low(1), xM = up[0], X = (m) => xM + (m - 3) * (1480 - xM) / 4, Y = (v) => lo[1] + (v - 1) * (up[1] - lo[1]) / 4.6;
      const top = resample([[X(3), Y(5.6)], [X(7), Y(4.2)]], 30), bot = resample([[X(3), Y(1.0)], [X(7), Y(5.2)]], 30);
      const lu = sineIO(span(t, tSu - .1, tAh + .2)), ca = span(ch, .4, 1) * (1 - off);
      glowLine(ctx, cutPts(top, lu), GOLD.base, 6, ca); glowLine(ctx, cutPts(bot, lu), K.armCol(.25 + .45 * lu).lit, 6, ca);
      dot(ctx, X(3), Y(5.6), 9, GOLD.lit, ca); dot(ctx, X(3), Y(1), 9, K.armCol(.2).lit, ca);
      const ju = span(lu, .94, 1); dot(ctx, X(7), Y(4.2), 10 * expoOut(ju), GOLD.lit, ca);
      // the crossing (computed): a small flare when the bottom line passes the top one
      const cr = (5.6 - 1.0) / ((5.6 - 1.0) + (5.2 - 4.2)), xc = lerp(X(3), X(7), cr), yc = lerp(Y(5.6), Y(4.2), cr);
      if (lu > cr) K.halo(ctx, xc, yc, 110, .55 * bump(lu, cr - .02, .25) * ca, P.halo0, P.core0);
      caps(ctx, 'TAKE-HOME PAY GROWTH, YEAR OVER YEAR, BY INCOME THIRD', 160, 150, span(ch, .5, 1) * (1 - off), { size: 20 });
      caps(ctx, 'MAR', X(3), Y(1) + 66, ca, { size: 18, align: 'center' }); caps(ctx, 'JUL', X(7), Y(1) + 66, ju * ca, { size: 18, align: 'center' });
      const pu = span(t, tPu - .15, tPu + .35) * (1 - off), au = span(t, tAh - .05, tAh + .4) * (1 - off);
      big(ctx, [['5.2 %', .6]], X(7) + 30, Y(5.2) + 6, 56, pu); caps(ctx, 'BOTTOM THIRD', X(7) + 34, Y(5.2) + 40, pu, { size: 18, col: K.armCol(.6).lit });
      big(ctx, '4.2 %', X(7) + 30, Y(4.2) + 40, 44, au, { col: GOLD.lit }); caps(ctx, 'TOP THIRD', X(7) + 34, Y(4.2) + 70, au, { size: 18, col: GOLD.lit });
      big(ctx, [['July: the bottom ', 0], ['pulls ahead.', .9]], 1000, 190, 58, span(t, tPu - .1, tPu + .4) * (1 - off));
      K.source(ctx, 'BANK OF AMERICA INSTITUTE · EMPLOYMENT REPORT JULY 2026 · 5 AUG 2026', span(ch, .5, 1) * (1 - off));
      // the July point of the bottom line travels to the origin of the spending bars and grows them (B.06)
      const mv = quartIO(span(t, tOc - .3, tOc + .7)), jx = lerp(X(7), BAR[0], mv), jy = lerp(Y(5.2), BAR[1] + BAR[3] / 2, mv);
      dot(ctx, jx, jy, 10 * expoOut(ju) * (1 - span(t, tOc + .7, tOc + 1)), K.armCol(.6).lit); if (mv > 0 && mv < 1) K.halo(ctx, jx, jy, 70, .6 * bump(mv, 0, 1), BLUE.lit, P.core0);
      if (off > 0) {
        ctx.save(); ctx.translate(0, (1 - off) * 12);
        caps(ctx, 'SPENDING GROWTH · OCTOBER 2026 · VS. A YEAR EARLIER', BAR[0], 380, span(t, tOc + .1, tOc + .7), { size: 20 });
        K.bars(ctx, t, { x: BAR[0], y: BAR[1], w: 900, max: 7, h: BAR[3], gap: 96, valueSize: 56, rows: [
          { label: 'LOWER INCOMES', v: 5.9, text: '+5.9 %', col: K.armCol(.55).lit, u: span(t, tOc + .5, tBo + .9) },
          { label: 'ALL HOUSEHOLDS', v: 5.8, text: '+5.8 %', col: STEM.base, u: span(t, tAv - .9, tAv + .3) }] });
        big(ctx, [['As fast as the ', 0], ['average.', .9]], BAR[0], 300, 60, span(t, s.w('fast') - .1, s.w('fast') + .4));
        K.source(ctx, 'BANK OF AMERICA INSTITUTE · CONSUMER CHECKPOINT · 12 NOV 2026', span(t, tOc + .2, tOc + .8));
        ctx.restore();
      }
    } };

  // ================================================================ S2 PNC: "the K-shaped pattern has reversed"
  const S2 = { id: 'B.07', pre: .25, out: { k: 'pull', lead: .8, dur: 1.6, win: bendRect, radius: 10 },
    draw(ctx, t, s) {
      const tK = s.w('K-shaped'), tRv = s.we('reversed'), tS = s.w('second');
      K.ground(ctx, t, { glow: [960, 470, 1000, .5] });
      const z = 1 + .05 * sineIO(span(t, s.a, s.b)), cx = 960, cy = 520;
      ctx.save(); ctx.translate(cx, cy); ctx.scale(z, z); ctx.translate(-cx, -cy);
      const line = '“…that K-shaped pattern has reversed in 2026.”';
      K.doc(ctx, t, { x: 390, y: 190, w: 1140, h: 560, u: 1, rot: -.012, head: 'PNC · CONSUMER HEALTH CHECK · NOVEMBER 2026', title: 'Consumer Health Check', size: 50, pad: 70,
        lines: [null, line, null], marks: [{ line: 1, from: 0, to: 1, u: span(t, tK - .2, tRv + .2) }] });
      ctx.restore();
      caps(ctx, 'A SECOND BIG BANK · IN WRITING', 390, 160, span(t, tS - .1, tS + .5), { size: 20, col: GOLD.lit });
      K.source(ctx, 'PNC · CONSUMER HEALTH CHECK · NOVEMBER 2026 · ORIGINAL WORDING', span(t, s.a, s.a + .6));
    } };

  // ================================================================ S3 what pushed from below? the slots · TAXES
  const S3 = { id: 'B.08', out: { k: 'portal', lead: .45, dur: 1.4, win: slotRect(0), radius: 14 },
    draw(ctx, t, s) {
      const tPu = s.w('pushing'), tBe = s.w('below'), tPa = s.w('Part'), tTx = s.w('taxes');
      slotsK(ctx, t, { q: span(t, tBe - .1, tBe + .4) * (1 - span(t, tTx - .3, tTx + .2)),
        slots: [{ a: span(t, tPu - .2, tPu + .4), fill: span(t, tTx - .2, tTx + .4), kind: 'tax', label: 'TAXES', pulse: bump(t, tPa, 1) },
                { a: span(t, tPu, tPu + .6) }] });
      big(ctx, [['What pushed from ', 0], ['below?', .9]], 1060, 330, 64, span(t, tPu - .1, tPu + .4) * (1 - span(t, tPa - .2, tPa + .3)));
      big(ctx, [['Part of it: ', 0], ['taxes.', .9]], 1060, 330, 64, span(t, tTx - .2, tTx + .3));
    } };

  // ================================================================ S4 the stub: less withheld, take-home up once, the extra growth fades
  const S4 = { id: 'B.10', pre: .2, out: { k: 'pull', lead: .8, dur: 1.5, win: slotWin(0), radius: 14 },
    draw(ctx, t, s) {
      const tLe = s.w('less tax'), tLw = s.w('law'), t11 = s.r('B.11'), tOn = s.w('once'), t12 = s.r('B.12'), tYr = s.w('year'), tGo = s.w('gone'), tMy = s.w('maybe');
      K.ground(ctx, t, { glow: [700, 520, 900, .5] });
      K.lightCone(ctx, 600, 700, 520, .75 + .04 * Math.sin(t * 1.6));
      const sh = sineIO(span(t, t11 - .4, t11 + .8)), sx = lerp(860, 560, sh), sw = lerp(640, 560, sh);
      const wd = sineIO(span(t, tLe - .1, tLe + 1.3)), tax = lerp(74, 40, wd), gross = 230;
      const r = K.payStub(ctx, t, { x: sx, y: 480, w: sw, u: 1, rot: -.02, sub: 'PAY PERIOD · YOUR EMPLOYER', rows: [['GROSS PAY', ''], ['TAX WITHHELD', '', .0]], total: ['TAKE-HOME', '', 0] });
      // the values as bars (no invented amounts): gross = tax + take-home
      const vb = (rc, w, col, a = 1) => { if (!rc) return; ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(rc.x + rc.w - 14 - w * sw / 640, rc.y + rc.h * .3, w * sw / 640, rc.h * .42, 4); ctx.fill(); ctx.restore(); };
      ctx.save(); ctx.translate(sx, 480); ctx.rotate(-.02); ctx.translate(-sx, -480);
      vb(r.rows[0], gross, rgba(PAPER.ink, .55)); vb(r.rows[1], tax, rgba(PAPER.ink, .55)); vb(r.total, gross - tax, PAPER.mark);
      if (wd > 0 && wd < 1 && r.total) K.halo(ctx, r.total.x + r.total.w - 60, r.total.y + r.total.h / 2, 90, .5 * bump(wd, 0, 1), GOLD.base, GOLD.core);
      ctx.restore();
      caps(ctx, 'LESS TAX WITHHELD', sx - sw / 2, 200, span(t, tLe - .1, tLe + .4) * (1 - sh), { size: 22, col: GOLD.lit });
      caps(ctx, '· MAYBE YOURS', sx - sw / 2 + K.capsW('LESS TAX WITHHELD', 22) + 14, 200, span(t, tMy - .1, tMy + .4) * (1 - sh), { size: 22 });
      K.source(ctx, 'NEW WITHHOLDING TABLES 2026 · LAW OF 4 JULY 2025 (ONE BIG BEAUTIFUL BILL ACT)', span(t, tLw - .1, tLw + .5) * (1 - span(t, t11 - .3, t11 + .2)));
      // B.11 / B.12: two small schematic charts to the right: the level steps up once; the growth rate spikes and fades within a year
      const cu = span(t, t11 - .1, t11 + .5); if (cu > 0) {
        const x0 = 1000, w = 720, xs = x0 + w * .32, yr = w * .42;
        ctx.save(); ctx.globalAlpha *= cu;
        caps(ctx, 'TAKE-HOME PAY · LEVEL', x0, 196, 1, { size: 20 });
        ctx.strokeStyle = rgba(INK.sub, .45); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x0, 420); ctx.lineTo(x0 + w, 420); ctx.stroke();
        const st = back(span(t, tOn - .25, tOn + .5)), lvl = [[x0, 380], [xs, 380], [xs, lerp(380, 290, st)], [x0 + w, lerp(380, 290, st)]];
        glowLine(ctx, cutPts(resample(lvl, 12), sineIO(span(t, t11, tOn + .3))), PAPER.mark, 6);
        caps(ctx, 'ONE STEP UP · ONCE', xs + 20, 262, span(t, tOn - .1, tOn + .4), { size: 20, col: GOLD.lit });
        caps(ctx, 'THE LEVEL STAYS', x0 + w - 220, 262, span(t, tGo, tGo + .5), { size: 20, col: GOLD.lit });
        const gu = span(t, t12 - .2, t12 + .3); if (gu > 0) {
          ctx.globalAlpha *= gu; const by = 700, pk = 560;
          caps(ctx, 'GROWTH OF TAKE-HOME PAY', x0, 516, 1, { size: 20 });
          ctx.strokeStyle = rgba(INK.sub, .45); ctx.beginPath(); ctx.moveTo(x0, by); ctx.lineTo(x0 + w, by); ctx.stroke();
          const gp = []; for (let i = 0; i <= 60; i++) { const x = x0 + w * i / 60, f = (x - xs) / yr; gp.push([x, by - 26 - (f < 0 ? 0 : (pk - by + 26) * -1 * Math.exp(-f * 3.2) * (1 - clamp(f) ** 6))]); }
          glowLine(ctx, cutPts(gp, sineIO(span(t, t12 - .1, tYr + .9))), K.armCol(.55).lit, 5);
          const bu = span(t, tYr - .1, tYr + .5); if (bu > 0) { ctx.strokeStyle = rgba(P.cream, .75 * bu); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(xs, by + 22); ctx.lineTo(xs + yr * expoOut(bu), by + 22); ctx.stroke(); [xs, xs + yr * expoOut(bu)].forEach((x) => { ctx.beginPath(); ctx.moveTo(x, by + 12); ctx.lineTo(x, by + 32); ctx.stroke(); }); caps(ctx, 'ABOUT 1 YEAR', xs + yr / 2, by + 62, bu, { size: 20, align: 'center', col: P.cream }); }
          caps(ctx, 'THE EXTRA GROWTH IS GONE', xs + yr + 20, by - 60, span(t, tGo - .1, tGo + .4), { size: 20, col: K.armCol(.55).lit });
        }
        ctx.restore();
        K.source(ctx, 'SCHEMATIC · BANK OF AMERICA INSTITUTE, CONSUMER CHECKPOINT JULY 2026: LOWER WITHHOLDING CAN LIFT GROWTH FOR UP TO A YEAR', cu);
      }
    } };

  // ================================================================ S5 the slots again: people
  const S5 = { id: 'B.13', pre: .1, out: { k: 'portal', lead: .45, dur: 1.4, win: slotRect(1), radius: 14 },
    draw(ctx, t, s) {
      const tPe = s.w('people');
      slotsK(ctx, t, { slots: [{ fill: 1, kind: 'tax', label: 'TAXES' }, { fill: span(t, tPe - .3, tPe + .4), kind: 'people', label: 'PEOPLE', pulse: bump(t, s.a, 1) }] });
      big(ctx, [['And part of it: ', 0], ['people.', .9]], 1060, 330, 64, span(t, tPe - .3, tPe + .2));
    } };

  // ================================================================ S6 workers became scarcer · switchers vs stayers (one ground, the camera trucks right)
  const GONE = [2, 4, 7, 9], GY = 760, GX = 210, GG = 124;
  const S6 = { id: 'B.14', pre: .15, out: { k: 'pull', lead: .8, dur: 1.5, win: slotWin(2), radius: 14 },
    draw(ctx, t, s) {
      const tSc = s.w('scarcer'), tBo = s.w('bottom'), t15 = s.r('B.15'), tSw = s.w('switch'), tRa = s.w('raises'), tSt = s.w('stay');
      K.ground(ctx, t, { glow: [960, 600, 1000, .45] });
      const pan = 920 * quartIO(span(t, t15 - .2, t15 + 1.6)) + 18 * sineIO(span(t, s.a, s.b));
      ctx.save(); ctx.translate(-pan, 0);
      ctx.fillStyle = K.lin(ctx, 0, GY, 0, H, [[0, '#1b2558'], [1, '#0b1130']]); ctx.fillRect(-W, GY, W * 4, H); ctx.fillStyle = rgba('#7f93d6', .3); ctx.fillRect(-W, GY - 1, W * 4, 2);
      const gi = (i) => GONE.indexOf(i);
      workersRow(ctx, t, { x0: GX, y: GY, n: 11, gap: GG, h: 178, gone: (i) => (gi(i) < 0 ? 0 : expoOut(span(t, tSc - .35 + gi(i) * .12, tSc + .55 + gi(i) * .12))) });
      GONE.forEach((i, k) => helpSign(ctx, t, GX + i * GG, GY,  span(t, tSc + .1 + k * .13, tSc + .8 + k * .13), { s: 1.35 }));
      // the doors further along the same ground (B.15)
      const dA = 1760, dB = 2240, du15 = span(t, t15 - .4, t15 + .6);
      if (du15 > 0) {
        K.door(ctx, t, dA, GY, 380, { open: .12, a: du15, cool: true }); K.door(ctx, t, dB, GY, 380, { open: .9 * span(t, tSw - .3, tSw + .5), a: du15 });
        [-80, 86].forEach((dx, i) => { ctx.save(); ctx.globalAlpha *= du15; K.person(ctx, dA + dx * 1.3, GY, 170, { pose: 'stand', dir: i ? -1 : 1 }); ctx.restore(); });
        const wu = sineIO(span(t, tSw - .1, tRa + .3)), wx = lerp(dA + 20, dB - 40, wu), walking = wu > 0 && wu < 1;
        ctx.save(); ctx.globalAlpha *= du15; K.person(ctx, wx, GY, 176, walking ? { pose: 'walk', walk: t * 7, dir: 1, view: 'side' } : { pose: wu >= 1 ? 'look' : 'stand', look: .3 }); ctx.restore();
        if (wu > .02) K.halo(ctx, wx, GY - 70, 120, .25 * wu, GOLD.base, GOLD.core);
      }
      ctx.restore();
      K.quoteCard(ctx, t, { x: 300, y: 230, w: 1400, size: 52, text: 'some genuine tightening at the bottom end', u: span(t, tBo - .2, tBo + .3) * (1 - span(t, t15 - .3, t15 + .2)), who: 'BANK OF AMERICA INSTITUTE · EMPLOYMENT REPORT · AUG 2026' });
      big(ctx, [['Workers became ', 0], ['scarcer.', .9]], 300, 400, 60, span(t, tSc - .15, tSc + .35) * (1 - span(t, t15 - .3, t15 + .2)));
      const bu = span(t, tRa - .4, tRa); if (bu > 0) {
        caps(ctx, 'WAGE GROWTH · 12 MONTHS', 220, 196, bu, { size: 20 });
        K.bars(ctx, t, { x: 220, y: 270, w: 620, max: 6, h: 46, gap: 76, valueSize: 54, rows: [
          { label: 'SWITCHERS · CHANGED JOBS', v: 4.7, text: '+4.7 %', col: K.armCol(.75).lit, u: span(t, tRa - .2, tRa + .8) },
          { label: 'STAYERS · SAME JOB', v: 3.4, text: '+3.4 %', col: BLUE.lit, u: span(t, tSt - .3, tSt + .7) }] });
      }
      K.source(ctx, 'BANK OF AMERICA INSTITUTE · EMPLOYMENT REPORT · AUG 2026', span(t, tBo - .2, tBo + .3) * (1 - span(t, t15 - .3, t15)));
      K.source(ctx, 'ATLANTA FED WAGE GROWTH TRACKER · SEPT 2026', span(t, tRa - .2, tRa + .4));
    } };

  // ================================================================ S7 not on the list: A.I. profits · the bend · the K follows the paycheck → lies down
  const S7 = { id: 'B.16', pre: .1, out: { k: 'cut' },
    draw(ctx, t, s) {
      const tNo = s.w('notice'), tLi = s.w('list'), tAI = s.w('A.I.'), tPr = s.w('profits'), t17 = s.r('B.17'), tBe = s.w('bent'), tFa = s.w('fastest'), tBo = s.w('bottom');
      const t18 = s.r('B.18'), tSp = s.w('spending'), t19 = s.r('B.19'), tFo = s.w('follows'), tPc = s.w('paycheck');
      const cen = quartIO(span(t, t18 + .7, t19 + .2)), lie = 0, V = K.kViewMix(VS, ANCHOR.up, cen);
      const lift = back(span(t, tFo - .08, tFo + .9)), follow = back(span(t, tFo + .05, tFo + 1.1));
      const bend = lerp(.55, ANCHOR.geom.bend, follow), warm = lerp(.4, ANCHOR.warm, span(t, tFo, tFo + 1.2));
      const stA = expoOut(span(t, t19 - .4, t19 + .1)), glow = bump(t, tFo, 1.4), gold = span(t, tFo, tFo + .8);
      let k;   // from the moment the K is centred, the picture is anchorK (lib/f87_b2.mjs): c06 starts on exactly that call
      if (cen >= 1) k = anchorK(ctx, t, { lie: lieAt(t, R['S.01']), bend, warm, lift, stubA: stA, glow, gold });
      else { kScene(ctx, t, V, { glowX: lerp(760, 960, cen) }); k = K.kLetter(ctx, t, { view: V, geom: { climb: .12, slide: .12, bend }, warm, fork: .35 }); }
      if (k) {
        const sa = 1 - span(t, t17 - .1, t17 + .6);
        const lab = (v, l) => (l ? span(t, tNo - .1 + v * .15, tNo + .4 + v * .15) : 1);
        if (sa > 0) { ctx.save(); ctx.globalAlpha *= sa; ctx.translate(0, (1 - sa) * 40);
          slot(ctx, t, 0, { fill: 1, kind: 'tax', label: 'TAXES' }); slot(ctx, t, 1, { fill: 1, kind: 'people', label: 'SCARCE WORKERS', labelU: lab(1, 1) }); slot(ctx, t, 2, { fill: 1, kind: 'doors', label: 'SWITCHERS', labelU: lab(2, 1) });
          slot(ctx, t, 3, { a: span(t, tLi - .2, tLi + .4), fill: 0, kind: 'empty', label: 'A.I. PROFITS', labelU: span(t, tAI - .1, tAI + .35), pulse: .5 + .5 * Math.sin(t * 3) });
          ctx.restore(); }
        // the machine disc stays up on the upper arm
        const mu = expoOut(span(t, tPr - .2, tPr + .4)) * (1 - span(t, t18, t18 + .6)); if (mu > 0) { const p = k.up(.78); K.halo(ctx, p[0], p[1] - 70, 130, .45 * mu, CYANB, '#e8fbff'); K.machine(ctx, p[0], p[1] - 70 - (1 - mu) * 30, 30, t, { a: mu, think: .4 }); caps(ctx, 'A.I. PROFITS · UP HERE', p[0] + 50, p[1] - 62, mu, { size: 18, col: '#8fe6ff' }); }
        big(ctx, [['Not on the list: ', 0], ['A.I. profits.', .9]], 1060, 330, 60, span(t, tAI - .2, tAI + .3) * (1 - span(t, t17 - .2, t17 + .3)));
        // B.17 the bend glows · B.18 spending follows it
        const bg = span(t, tBe - .2, tBe + .5); if (bg > 0) { const p = k.low(.86); K.halo(ctx, p[0], p[1], 200, (.25 + .45 * bump(t, tBe - .1, 1.6)) * bg * (1 - span(t, t19 - .3, t19 + .5)), GOLD.base, GOLD.core); }
        big(ctx, [['Pay rose fastest ', 0], ['at the bottom.', .9]], 1080, 430, 56, span(t, tBo - .15, tBo + .35) * (1 - span(t, t18 + .5, t18 + 1)));
        caps(ctx, 'THE BEND', 1084, 480, span(t, tFa - .1, tFa + .4) * (1 - span(t, t18 + .5, t18 + 1)), { size: 20, col: GOLD.lit });
        const su = sineIO(span(t, tSp - .1, tSp + 1.2)), sa2 = 1 - span(t, t19 - .3, t19 + .3);
        if (su > 0 && sa2 > 0) { const g = K.kGeom({ climb: .12, slide: .12, bend }), pts = g.lower.slice(2).map(([u, v]) => k.P(u + .06, v - .24)); glowLine(ctx, cutPts(pts, su), STEM.lit, 4, sa2); const e = cutPts(pts, su).at(-1); caps(ctx, 'SPENDING', e[0] + 18, e[1] + 30, span(su, .7, 1) * sa2, { size: 18, col: STEM.lit }); }
        // B.19 the stub at the end of the lower arm lifts, the arm follows (wow)
        if (cen < 1 && stA > 0) { const e = k.low(1); miniStub(ctx, t, e[0] + 14, e[1] + 40 - lift * 70, { a: stA, glow, gold }); }
      }
      wordsIO(ctx, t, [['The', t19], ['K', t19 + .13], ['follows', tFo], ['the', s.w('the paycheck')], ['paycheck.', tPc, .9]], W / 2, 190, 84, { align: 'center', out: span(t, R['S.01'] - 1.1, R['S.01'] - .3) });   // leaves before the seam to c06
    } };
  return [S1, S2, S3, S4, S5, S6, S7];
}
const CYANB = '#8fe6ff';
