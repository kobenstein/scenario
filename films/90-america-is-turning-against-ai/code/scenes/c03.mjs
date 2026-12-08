// Film 90 · c03 ACT 2 MON–WED (2.01–2.23 + C3, B1). The week clock is the anchor; each sentence gets its own graphic beside it.
// L '2.01' MID-ROLL 1 hard cut: the week clock at the lever's place (hand = handle, straight up) grows, moves left · MON: ANTHROPIC, gone
//    public · Dario Amodei: TRAINING stops, the start slides NOV → JAN (≥ 6 WEEKS) · INCIDENT: NONE · the reasons: a ring closes round the
//    next model (SECURE THE MODEL), a plumb line comes to rest (MAKE SURE IT BEHAVES)      carrier: the plumb line → the quote's rule →
// M '2.06' QUOTE CARD (C2 slot, no footage) "…mandate it in law." · the law strip over four lab plates, ticks: HIS OWN INCLUDED   carrier: the ANTHROPIC plate → the chart title →
// N '2.08' the one-day share line NOV 30: ABOUT +16 % (CNBC) · a small lever on the peak, ?   carrier: the line folds into the clock's MON segment →
// O '2.10' the clock again: OPENAI · Altman's post (exact wording) + the limit diagram · TUE: Mustafa Suleyman → C3 → the plate folds into
//    two arrows: ALIGN · WED                                                               carrier: PORTAL into the WED segment →
// P '2.16' the Senate: PAUSE / BAN signs rise from the lectern (definition, S.5493) · the video title plate (his own channel) · NATIONAL
//    EMERGENCIES ACT · the declaration slides to a single desk: ONLY THE PRESIDENT · board VOTES TAKEN 0 · RULES CHANGED 0 · the calendar
//    strip SEPT 3 → SEPT 23 → DEC 2                                                       carrier: the strip's three ticks → c04's three lab plates
import * as K from '../lib/f90_kit.mjs';
import * as B from '../lib/f90_b1.mjs';
import { clipPlate } from './clips.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, back, bump, big, caps, measure, GOLD, STEEL, CYAN, NIGHT, INK, PAPER } = K;
const { sayLine, bigC, carry, lerpRect, hideIn, showIn, stage, arrow } = B;

export const CLK = { x: 400, y: 480, r: 220 };
const segAng = (d) => -Math.PI / 2 - Math.PI / 7 + d * Math.PI * 2 / 7 + Math.PI / 7;
const segPt = (d, C = CLK) => [C.x + Math.cos(segAng(d)) * C.r * .78, C.y + Math.sin(segAng(d)) * C.r * .78];
const LCY = { core: CYAN.core, lit: CYAN.core, base: CYAN.body, shade: CYAN.deep };
// the clock as it stands at time t (day steps with an overshoot + a small flash)
function clock(ctx, t, o) {
  const day = (o.steps || []).reduce((d, ts) => d + back(span(t, ts - .25, ts + .35)), 0);
  const r = K.weekClock(ctx, t, { x: o.x ?? CLK.x, y: o.y ?? CLK.y, r: o.r ?? CLK.r, day, lit: o.lit || [], levers: o.levers || [], a: o.a ?? 1 });
  for (const ts of o.steps || []) { const f = bump(t, ts - .05, .5); if (f > 0 && r) K.halo(ctx, r.hand[0], r.hand[1], 90, .5 * f, P.halo0, GOLD.core); }
  return r;
}

export default async function c03(Tm, R) {
  const cutAt = Tm.GE('brake on purpose') + .3;   // MID-ROLL 1: the studio cuts here (audio/timing.json midrolls[0].studio_time)
  // ================================================================ L 2.01–2.05 MONDAY: Anthropic
  const PL = { x: 1450, y0: 380, len: 260 };
  const L = { id: '2.01', pre: R['2.01'] - cutAt, out: carry((ctx, e) => { const x = lerp(PL.x, 300, e), y0 = lerp(PL.y0, 330, e), y1 = lerp(PL.y0 + PL.len, 560, e); ctx.fillStyle = mixHex(P.cream, GOLD.base, e); ctx.fillRect(x - 2, y0, 4, y1 - y0); }),
    draw(ctx, t, s) {
      const a = s.a, t1 = s.r('2.01'), t2 = s.r('2.02'), t3 = s.r('2.03'), t4 = s.r('2.04'), t5 = s.r('2.05');
      const tPub = s.w('public'), tDa = s.w('Dario'), tAnn = s.w('announces'), tDel = s.w('delayed'), tSix = s.w('six weeks'), tAcc = s.w('accident'), tSec = s.w('securing'), tBeh = s.w('behaves');
      stage(ctx, t, [lerp(960, 700, span(t, t2 - .3, t2 + .8)), 450, 1100, .42]);
      // the clock: born at the lever's place (centre 960/560, hand = 170 px straight up), grows, then moves left
      const g = quartIO(span(t, a + .25, t1 + .2)), mv = quartIO(span(t, t2 - .35, t2 + .75));
      const cx = lerp(lerp(960, 960, g), CLK.x, mv), cy = lerp(lerp(560, 470, g), CLK.y, mv), cr = lerp(lerp(163.5, 300, g), CLK.r, mv);
      clock(ctx, t, { x: cx, y: cy, r: cr, levers: [{ day: 0, u: span(t, tDel - .1, tDel + .5), pull: back(span(t, tDel + .2, tDel + .8)), col: GOLD }], steps: [] });
      if (t < t1 + .6) { const f = bump(t, t1 - .05, .6); if (f > 0) K.halo(ctx, cx, cy - cr, 120, .5 * f, P.halo0, GOLD.core); }
      bigC(ctx, [['Monday', .9]], 960, 900 - 120, 84, span(t, t1 - .1, t1 + .3) * (1 - span(t, t2 - .3, t2 + .1)));
      // the right side
      const X0 = 800, endMon = 1 - span(t, s.b - .5, s.b - .1);
      K.labPlate(ctx, 'ANTHROPIC', X0 + 130, 230, span(t, t2 - .1, t2 + .4) * endMon);
      const pu = span(t, tPub - .2, tPub + .4) * endMon;
      if (pu > 0) { B.plate(ctx, X0 + 290, 206, 420, 48, pu, { fn: (c) => { caps(c, 'WENT PUBLIC · NOV 2026', X0 + 312, 238, 1, { size: 18, col: GOLD.lit, spacing: .18 });
        c.save(); c.beginPath(); c.rect(X0 + 600, 212, 100, 36); c.clip(); c.strokeStyle = GOLD.lit; c.lineWidth = 2; c.beginPath(); for (let i = 0; i <= 20; i++) { const xx = X0 + 600 + i * 6 - (t * 30) % 6; c.lineTo(xx, 236 - i * .6 - 4 * Math.sin(i * 1.7 + t * 2)); } c.stroke(); c.restore(); } }); }
      const out3 = 1 - span(t, t5 - .5, t5 - .05);
      K.nameCard(ctx, 'Dario Amodei', 'CEO, ANTHROPIC', X0 + 20, 380, span(t, tDa - .15, tDa + .4) * out3, { size: 60 });
      // the training bar runs, then stops
      const bu = span(t, tAnn - .4, tAnn + .1) * out3;
      if (bu > 0) { const run = .44 * sineIO(span(t, tAnn - .2, tDel)), x = X0, y = 520, w = 900;
        ctx.save(); ctx.globalAlpha *= bu; caps(ctx, 'TRAINING · NEXT MODEL', x, y - 18, 1, { size: 18, col: CYAN.body });
        ctx.fillStyle = rgba(STEEL.shade, .35); ctx.beginPath(); ctx.roundRect(x, y, w, 22, 4); ctx.fill();
        ctx.fillStyle = K.lin(ctx, x, 0, x + w * run, 0, [[0, CYAN.deep], [1, CYAN.body]]); ctx.beginPath(); ctx.roundRect(x, y, w * run, 22, 4); ctx.fill();
        const st = span(t, tDel - .05, tDel + .3); if (st > 0) { ctx.fillStyle = GOLD.core; ctx.fillRect(x + w * .44 + 6, y - 14 - (1 - back(st)) * 30, 8, 50); caps(ctx, 'STOPPED', x + w * .44 + 26, y + 16, st, { size: 18, col: GOLD.lit }); }
        ctx.restore(); }
      // the calendar: NOV | DEC | JAN, the start slides to JAN
      const cu = span(t, tDel, tDel + .5) * out3;
      if (cu > 0) { const x = X0, y = 610, w = 900, mo = ['NOV', 'DEC', 'JAN'];
        ctx.save(); ctx.globalAlpha *= cu; mo.forEach((m, i) => { ctx.fillStyle = rgba(NIGHT.d, .9); ctx.fillRect(x + i * w / 3 + 2, y, w / 3 - 4, 46); caps(ctx, m, x + i * w / 3 + w / 6, y + 30, 1, { size: 18, align: 'center', col: INK.sub }); });
        const sx = lerp(x + w / 6, x + w * 5 / 6, quartIO(span(t, tSix - .4, tSix + .6))); ctx.fillStyle = GOLD.lit; ctx.beginPath(); ctx.roundRect(sx - 60, y + 54, 120, 10, 5); ctx.fill(); caps(ctx, 'START', sx, y + 92, 1, { size: 16, align: 'center', col: GOLD.lit });
        ctx.restore();
        caps(ctx, 'DELAYED ≥ 6 WEEKS · NOVEMBER → JANUARY', x + w, y - 18, span(t, tSix, tSix + .5) * out3, { size: 20, align: 'right', col: GOLD.lit }); }
      // no accident
      const iu = span(t, tAcc - .3, tAcc + .3) * out3;
      if (iu > 0) B.plate(ctx, X0, 740, 420, 70, iu, { fn: (c) => { caps(c, 'INCIDENT', X0 + 24, 784, 1, { size: 20, col: INK.sub }); big(c, [['none', .9]], X0 + 190, 792, 46, 1); } });
      K.source(ctx, 'SOURCES: DARIOAMODEI.COM · CNBC · AXIOS · FORBES, NOV 30', span(t, tSix, tSix + .5) * endMon, { x: 800 });
      // the reasons: a ring closes round the next model · the plumb line comes to rest
      const ru = span(t, t5 - .2, t5 + .5);
      if (ru > 0) { const mx = 1000, my = 560;
        ctx.save(); ctx.globalAlpha *= ru; K.machine(ctx, mx, my, 62, t, { think: .2 });
        const rc = sineIO(span(t, tSec - .3, tSec + .5)); ctx.strokeStyle = STEEL.lit; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(mx, my, 118, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * rc); ctx.stroke();
        if (rc > .98) K.halo(ctx, mx, my - 118, 70, .4 * bump(t, tSec + .45, .6), P.halo0, STEEL.core);
        ctx.restore(); caps(ctx, 'SECURE THE MODEL', mx, my + 190, span(t, tSec, tSec + .5), { size: 20, align: 'center', col: STEEL.lit }); }
      const plU = span(t, tSec + .3, tSec + .8) * hideIn(t, s);
      if (plU > 0) { const set = sineIO(span(t, tSec + .5, tBeh + .2)), ang = (1 - set) * .42 * Math.sin((t - tSec) * 3.4) + .004 * Math.sin(t * 1.3);
        const bx = PL.x + Math.sin(ang) * PL.len, by = PL.y0 + Math.cos(ang) * PL.len;
        ctx.save(); ctx.globalAlpha *= plU; ctx.fillStyle = STEEL.shade; ctx.fillRect(PL.x - 40, PL.y0 - 8, 80, 8);
        ctx.strokeStyle = P.cream; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(PL.x, PL.y0); ctx.lineTo(bx, by); ctx.stroke();
        ctx.fillStyle = GOLD.lit; ctx.beginPath(); ctx.moveTo(bx - 16, by - 6); ctx.lineTo(bx + 16, by - 6); ctx.lineTo(bx, by + 30); ctx.closePath(); ctx.fill();
        ctx.setLineDash([4, 8]); ctx.strokeStyle = rgba(P.cream, .3 * set); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(PL.x, PL.y0); ctx.lineTo(PL.x, PL.y0 + PL.len + 40); ctx.stroke(); ctx.setLineDash([]);
        ctx.restore(); }
      caps(ctx, 'MAKE SURE IT BEHAVES', PL.x, 750, span(t, tBeh - .2, tBeh + .3), { size: 20, align: 'center', col: P.cream });
    } };

  // ================================================================ M 2.06–2.07 the quote card, the law over every major lab
  const QUOTE = 'The only way to ensure universal compliance is to mandate it in law.';
  const LABS = [['ANTHROPIC', 520], ['MAJOR LAB', 840], ['MAJOR LAB', 1160], ['MAJOR LAB', 1480]];
  const M = { id: '2.06', out: carry((ctx, e) => K.labPlate(ctx, 'ANTHROPIC', lerp(520, 830, e), lerp(720, 250, e), 1)),
    draw(ctx, t, s) {
      const a = s.a, t7 = s.r('2.07'), tLaw = s.w('law'), tEv = s.w('every'), tOwn = s.w('own included');
      stage(ctx, t, [960, 420, 1000, .45]);
      const mv = quartIO(span(t, t7 - .2, t7 + .6)), sc = lerp(1, .72, mv);
      ctx.save(); ctx.translate(300, 330); ctx.scale(sc, sc); ctx.translate(-300, -330 - 190 * mv / sc * .0);
      ctx.translate(0, -150 * mv);
      if (showIn(t, s) > 0) { ctx.fillStyle = GOLD.base; ctx.fillRect(298, 330, 4, 230); }
      const words = QUOTE.split(' ').map((w, i, arr) => [w, a + .45 + i * .045, i === arr.length - 1 ? .9 : 0]);
      K.quote(ctx, t, { x: 360, y: 410, w: 1220, size: 64, words, who: 'DARIO AMODEI · NOV 30, 2026', src: 'SOURCE: DARIOAMODEI.COM · VIA AXIOS, EURONEWS', u: span(t, a + .3, a + .7) });
      ctx.restore();
      void tLaw;
      // the law strip over four lab plates
      const lu = span(t, tEv - .5, tEv + .1);
      if (lu > 0) { const y = lerp(470, 580, expoOut(lu)); ctx.save(); ctx.globalAlpha *= clamp(lu * 2); K.paper(ctx, 340, y, 1300, 58, 1); caps(ctx, 'LAW · EVERY MAJOR LAB', 990, y + 38, 1, { size: 22, align: 'center', col: PAPER.ink, spacing: .3 }); ctx.restore(); }
      LABS.forEach(([n, x], i) => { const u = span(t, t7 - .3 + i * .08, t7 + .2 + i * .08); if (u <= 0) return; if (i === 0 && hideIn(t, s) <= 0) return;
        if (i === 0) K.halo(ctx, x, 720, 220, .35 * span(t, tOwn - .3, tOwn + .3), P.halo0, GOLD.core);
        K.labPlate(ctx, n, x, 720, u, { a: i === 0 ? 1 : .7 });
        K.uiCheck(ctx, x + (i === 0 ? 150 : 120), 722, 30, GOLD.lit, span(t, tEv + .1 + i * .18, tEv + .5 + i * .18)); });
      caps(ctx, 'HIS OWN INCLUDED', 520, 800, span(t, tOwn - .2, tOwn + .3) * hideIn(t, s), { size: 20, align: 'center', col: GOLD.lit });
    } };

  // ================================================================ N 2.08–2.09 the share price
  const BOX = [700, 330, 800, 390];
  const N = { id: '2.08', out: carry((ctx, e) => { const [mx, my] = segPt(0); const r = lerpRect(BOX, [mx - 70, my - 40, 140, 60], e); B.priceLine(ctx, ...r, 1, { axes: false, lw: lerp(4, 2.5, e) }); }, { lead: .5, dur: 1.1 }),
    draw(ctx, t, s) {
      const a = s.a, tCl = s.w('closing'), tUp = s.w('sharply'), tBr = s.w('brake'), tWhy = s.w('Why');
      stage(ctx, t, [1100, 450, 1000, .45]);
      if (showIn(t, s) > 0) K.labPlate(ctx, 'ANTHROPIC', 830, 250, 1);
      caps(ctx, 'SHARES · NOV 30, 2026', 980, 258, span(t, a + .4, a + .9), { size: 20, col: INK.sub });
      const r = B.priceLine(ctx, ...BOX, span(t, tCl - .3, tUp + .5), { a: hideIn(t, s, .5) });
      caps(ctx, 'OPEN', BOX[0], BOX[1] + BOX[3] + 40, span(t, a + .3, a + .8), { size: 16, col: INK.faint });
      caps(ctx, 'CLOSE', BOX[0] + BOX[2], BOX[1] + BOX[3] + 40, span(t, tUp, tUp + .5), { size: 16, col: INK.faint, align: 'right' });
      const pu = span(t, tUp, tUp + .5);
      big(ctx, [['+16 %', .9]], BOX[0] + BOX[2] + 40, r.top + 30, 96, pu);
      caps(ctx, 'ABOUT +16 % THAT DAY', BOX[0] + BOX[2] + 44, r.top + 70, span(t, tUp + .2, tUp + .7), { size: 18, col: GOLD.lit });
      K.source(ctx, 'SOURCE: CNBC, NOV 30', pu);
      const lu = span(t, tWhy - .1, tWhy + .4) * hideIn(t, s, .5);
      if (lu > 0) { K.lever(ctx, r.end[0], r.end[1] - 18, 70, t, { pull: back(span(t, tBr - .2, tBr + .3)), a: lu }); bigC(ctx, [['?', .9]], r.end[0] + 230, r.top + 210, 120, span(t, tBr - .1, tBr + .3)); }
    } };

  // ================================================================ O 2.10–2.15 OpenAI · TUE: Suleyman + C3 · ALIGN · WED
  const WEDP = segPt(2);
  const O = { id: '2.10', out: { k: 'portal', lead: .4, dur: 1.15, win: [WEDP[0] - 70, WEDP[1] - 40, 140, 80], radius: 20 },
    draw(ctx, t, s) {
      const a = s.a, tOA = s.w('OpenAI'), tCh = s.w('ChatGPT'), t11 = s.r('2.11'), tPo = s.w('posts'), tLi = s.w('limits'), tSm = s.w('smarter'), t12 = s.r('2.12'), t13 = s.r('2.13'), tLine = s.w('single line');
      const c3 = s.T.clip('C3'), t14 = s.r('2.14'), tAl = s.w('Align'), tWa = s.w('we want'), t15 = s.r('2.15');
      stage(ctx, t, [900, 450, 1100, .42]);
      const k = showIn(t, s, .5, 1.1);
      clock(ctx, t, { levers: [{ day: 0, u: 1, pull: 1, col: GOLD }, { day: 1, u: span(t, tLine - .2, tLine + .3), pull: back(span(t, tLine, tLine + .5)), col: GOLD }, { day: 2, u: span(t, t15 + .2, t15 + .7), pull: .3, col: GOLD }],
        lit: [0].concat(t > t12 ? [1] : []).concat(t > t15 ? [2] : []), steps: [t12, t15] });
      if (k < 1) { /* the price line lies in the MON segment while it lands */ }
      const X0 = 800, outMon = 1 - span(t, t12 - .5, t12 - .05);
      K.labPlate(ctx, 'OPENAI', X0 + 100, 230, span(t, tOA - .15, tOA + .35) * outMon);
      caps(ctx, 'THE COMPANY BEHIND CHATGPT', X0 + 230, 238, span(t, tCh - .2, tCh + .3) * outMon, { size: 20, col: INK.sub });
      // Altman's post (exact wording) + the limit diagram
      const pu = span(t, t11 - .2, t11 + .4) * outMon;
      if (pu > 0) { K.post(ctx, t, { x: X0, y: 310, w: 960, u: pu, size: 40, name: 'Sam Altman', handle: '@sama', date: 'NOV 30, 2026', text: 'We need limits on how smart superintelligence can get relative to people', textU: span(t, tPo - .3, tPo + .3), mark: [2, 2], markU: span(t, tLi - .1, tLi + .3), via: 'POST ON X' });
        const du = span(t, tSm - .4, tSm + .2);
        if (du > 0) { ctx.save(); ctx.globalAlpha *= du * pu; const by = 810, cy = 690;
          K.person(ctx, X0 + 60, by, 110, { pose: 'stand', look: .1, light: 1 }); caps(ctx, 'PEOPLE', X0 + 60, by + 34, 1, { size: 15, align: 'center', col: INK.sub });
          const hh = lerp(10, by - cy - 14, expoOut(span(t, tSm - .2, tSm + .9))); ctx.fillStyle = K.lin(ctx, 0, by - hh, 0, by, [[0, CYAN.core], [1, CYAN.deep]]); ctx.fillRect(X0 + 180, by - hh, 44, hh);
          caps(ctx, 'AI', X0 + 202, by + 34, 1, { size: 15, align: 'center', col: CYAN.body });
          ctx.setLineDash([10, 8]); ctx.strokeStyle = P.cream; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(X0 + 140, cy); ctx.lineTo(X0 + 380, cy); ctx.stroke(); ctx.setLineDash([]);
          caps(ctx, 'A LIMIT, SET RELATIVE TO PEOPLE', X0 + 400, cy + 7, 1, { size: 18, col: P.cream }); ctx.restore(); } }
      bigC(ctx, [['Tuesday', .9]], 1200, 500, 96, span(t, t12 - .1, t12 + .3) * (1 - span(t, t13 - .2, t13 + .2)));
      // Suleyman → C3 → the plate folds into the two arrows
      const ARW = [940, 400, 760, 300], NAME = [X0 - 10, 350, 700, 130];
      const nu = span(t, t13 - .1, t13 + .45) * (1 - span(t, c3.start - .7, c3.start - .4));
      K.nameCard(ctx, 'Mustafa Suleyman', 'CEO, MICROSOFT AI · DEC 1, 2026', X0 + 20, 440, nu, { size: 64 });
      const m = span(t, c3.start - .6, c3.start) * (1 - span(t, c3.end, c3.end + .6));
      if (m > 0) clipPlate(ctx, t, s.T, 'C3', t < c3.end ? NAME : ARW, m);
      // ALIGN: two arrows turn until they point the same way
      const au = span(t, c3.end + .45, c3.end + .9) * (1 - span(t, t15 + .2, t15 + .7));
      if (au > 0) { const al = sineIO(span(t, tAl, tWa)), ox = 980;
        const ac = lerp(-.62, 0, al) + .01 * Math.sin(t * 1.1), ag = lerp(.48, 0, al) + .01 * Math.sin(t * .9 + 1);
        arrow(ctx, ox, 500, ac, 560, CYAN.body, 14, au); arrow(ctx, ox, 600, ag, 560, GOLD.lit, 14, au);
        caps(ctx, 'WHAT THE MACHINE WANTS', ox - 24, 506, au, { size: 18, col: CYAN.body, align: 'right' });
        caps(ctx, 'WHAT WE WANT', ox - 24, 606, au, { size: 18, col: GOLD.lit, align: 'right' });
        bigC(ctx, [['Align', .9]], 1260, 300, 110, span(t, tAl - .15, tAl + .3) * (1 - span(t, t15 + .2, t15 + .7))); }
      bigC(ctx, [['Wednesday', .9]], 1200, 500, 96, span(t, t15 - .1, t15 + .3) * hideIn(t, s, .4));
      void t14;
    } };

  // ================================================================ P 2.16–2.23 the Senate
  const STRIP = { x0: 300, x1: 1620, y: 790 }, TICKS = [[0, 'SEPT 3', 'BAN ANNOUNCED'], [20 / 90, 'SEPT 23', 'S.5493 INTRODUCED'], [1, 'DEC 2', 'THE SPEECH']];
  const tickX = (f) => lerp(STRIP.x0, STRIP.x1, f);
  const P2 = { id: '2.16', out: carry((ctx, e) => { const to = [560, 960, 1360]; TICKS.forEach(([f], i) => K.labPlate(ctx, B.HOOK_END.names[i], lerp(tickX(f), to[i], e), lerp(STRIP.y, 340, e), 1, { a: span(e, 0, .3) })); }, { lead: .5, dur: 1.1 }),
    draw(ctx, t, s) {
      const a = s.a, tPa = s.w('pause'), tBan = s.w('ban'), tMa = s.w('machines'), t18 = s.r('2.18'), tDe = s.w('declaring'), t19 = s.r('2.19'), t20 = s.r('2.20'), tPr = s.w('president');
      const t21 = s.r('2.21'), t22 = s.r('2.22'), t23 = s.r('2.23'), tMo = s.w('months');
      const board = t > t21 - .5 ? (c, w, h) => { const v = span(t, t21 - .2, t21 + .3), r2 = span(t, t22 - .2, t22 + .3);
        caps(c, 'VOTES TAKEN', 28, 70, v, { size: 22, col: STEEL.lit }); big(c, [['0', .9]], w - 80, 92, 80, v);
        caps(c, 'RULES CHANGED', 28, 180, r2, { size: 22, col: STEEL.lit }); big(c, [['0', .9]], w - 80, 202, 80, r2); } : null;
      K.senate(ctx, t, { cam: { z: 1 + .05 * sineIO(span(t, a - .5, s.b)), fx: 1180, fy: 560, x: K.drift(t, 4, 3) }, speaker: 1, board });
      // the two signs rise from the lectern
      const sOut = 1 - span(t, t18 - .4, t18);
      [[tPa, 'Pause', 'ADVANCED AI', 250], [tBan, 'Ban', 'SUPERINTELLIGENCE', 410]].forEach(([ts, w1, w2, y], i) => {
        const u = span(t, ts - .35, ts + .35) * sOut; if (u <= 0) return; const e = expoOut(u), x = lerp(1100, 150, e), yy = lerp(620, y, e), sc = lerp(.3, 1, e);
        ctx.save(); ctx.translate(x, yy); ctx.scale(sc, sc); B.plate(ctx, 0, 0, 700, 130, 1, { fn: (c) => { big(c, [[w1, .9]], 36, 92, 80, 1); caps(c, w2, 36 + measure(w1 + '  ', 80, true), 82, 1, { size: 28, col: P.cream, spacing: .2 }); } }); ctx.restore(); void i; });
      caps(ctx, '= MACHINES THAT OUTDO PEOPLE IN MOST FIELDS', 160, 600, span(t, tMa - .2, tMa + .3) * sOut, { size: 20, col: GOLD.lit });
      caps(ctx, 'AS DEFINED IN HIS BILL S.5493', 160, 634, span(t, tMa + .2, tMa + .6) * sOut, { size: 16, col: INK.sub });
      // the video title plate (his own channel), the act
      const pOut = 1 - span(t, t23 - .5, t23);
      const tp = span(t, t18 - .2, t18 + .4) * pOut, TITLE = 'Bernie Declares a National Emergency on AI', TS = 46, PX = 160, PY = 170, PW = 600;
      if (tp > 0) { K.titlePlate(ctx, t, { x: PX, y: PY, w: PW, title: TITLE, sub: 'HIS OWN CHANNEL · DEC 2, 2026', size: TS, u: tp });
        const ul = span(t, t19 - .1, t19 + .4); if (ul > 0) { const y0 = PY + PW * 9 / 16 + 70 + 10, x0 = PX + measure('Bernie ', TS, true), w = measure('Declares', TS, true);
          ctx.save(); ctx.globalAlpha *= tp; ctx.fillStyle = GOLD.lit; ctx.fillRect(x0, y0, w * sineIO(ul), 3); ctx.restore(); }
        caps(ctx, 'NATIONAL EMERGENCIES ACT', PX, 760, ul * tp, { size: 22, col: GOLD.lit, spacing: .2 }); }
      // the declaration slides away to a single desk: only the president
      const du = span(t, t20 - .2, t20 + .5) * pOut;
      if (du > 0) { const dx = 1640, dy = 720; ctx.save(); ctx.globalAlpha *= du;
        ctx.fillStyle = mixHex(STEEL.shade, NIGHT.d, .3); ctx.fillRect(dx - 110, dy, 220, 22); ctx.fillRect(dx - 96, dy + 22, 18, 70); ctx.fillRect(dx + 78, dy + 22, 18, 70); ctx.fillStyle = rgba(STEEL.lit, .5); ctx.fillRect(dx - 110, dy, 220, 3);
        K.halo(ctx, dx, dy - 20, 160, .3, P.halo0, GOLD.core);
        const f = sineIO(span(t, t20, tPr + .3)), px = lerp(1180, dx, f), py = lerp(600, dy - 14, f) - Math.sin(Math.PI * f) * 120; K.paper(ctx, px - 40, py - 26, 80, 26, 1);
        ctx.restore(); caps(ctx, 'ONLY THE PRESIDENT', dx, 610, span(t, tPr - .1, tPr + .4) * pOut, { size: 22, align: 'center', col: GOLD.lit }); caps(ctx, 'CAN DECLARE ONE', dx, 642, span(t, tPr + .1, tPr + .6) * pOut, { size: 22, align: 'center', col: GOLD.lit }); }
      // the calendar strip: he has wanted this ban for months
      const su = span(t, t23 - .3, t23 + .4) * hideIn(t, s, .5);
      if (su > 0) { ctx.save(); ctx.globalAlpha *= su; ctx.fillStyle = rgba(P.night0, .82); ctx.fillRect(220, 700, 1480, 160);
        ctx.fillStyle = rgba(STEEL.base, .6); ctx.fillRect(STRIP.x0, STRIP.y - 1, (STRIP.x1 - STRIP.x0) * sineIO(span(t, t23 - .2, tMo + .3)), 3);
        TICKS.forEach(([f, d, w], i) => { const k = span(t, t23 + i * .35, t23 + .4 + i * .35); if (k <= 0) return; const x = tickX(f);
          ctx.fillStyle = i === 2 ? GOLD.lit : STEEL.lit; ctx.beginPath(); ctx.arc(x, STRIP.y, 9 * expoOut(k), 0, 7); ctx.fill();
          caps(ctx, d, x, STRIP.y - 26, k, { size: 22, align: i === 2 ? 'right' : 'left', col: i === 2 ? GOLD.lit : P.cream });
          caps(ctx, w, x, STRIP.y + 44, k, { size: 17, align: i === 2 ? 'right' : 'left', col: INK.sub }); });
        ctx.restore(); }
      void tDe;
    } };

  return [L, M, N, O, P2];
}
