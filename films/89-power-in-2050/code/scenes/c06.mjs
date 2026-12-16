// Film 89 · c06 ACT 5 (5.01–5.25, clip K5 Brynjolfsson): who sits at the table, what is on paper, what is still blank.
// S501 '5.01' THE TABLE (one shot): empty chairs · 5.02 THE COMPANIES sit down first, with folders · 5.03 a safety net in steps rises
//      out of folder 1 · 5.04 a 32-hour week, pay unchanged, out of folder 2 · 5.05 threads to the LAWMAKERS · 5.06 VILLAINY crossed ·
//      5.07 INCENTIVES · 5.08 NOT SIGNED · 5.09 the LAW stamp hovers, empty                carrier: SLIDE →
// S510 '5.10' a ballot drops into the box · 5.11 WOW: both chambers flip (the dots sweep gold) · 5.12 THREE THINGS IN LAW · 5.13 TESTS ·
//      5.14 LIABILITY · 5.15 THE POWER BILL · 5.16 the many raise their hands · 5.17 a VETO stamp hangs over it   carrier: PORTAL into the stamp →
// S518 '5.18' one blank page: TAXES                                   carrier: PULL into the paycheck →
// S519 '5.19' your paycheck feeds the state · 5.20 the work moves to machines, the flow dries, then must come from the machines ·
//      5.21 ONLY PROPOSALS · 5.22 NOW, while your paycheck still pays and the door still opens      carrier: IRIS (the door) →
// S523 '5.23' ERIK BRYNJOLFSSON again → K5 clip → S524 '5.24' NOT AUTOMATICALLY · 5.25 three signed sheets: it never did
//                                                                     carrier: PULL into the middle sheet (c07)
import * as K from '../lib/f89_kit.mjs';
import * as Q from '../lib/f102_parts.mjs';
import { plate, camAt, word, backing, deskState, STATE, MYDESK } from './world89.mjs';
import { clipShot } from './clips89.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, expoOut, back, view, viewPt, GOLD, CYAN, STEEL, NIGHT, INK, caps, lab, big, T, prng, drift } = K;
const pan = (t, a, b) => { const i = expoOut(span(t, a - .25, a + .45)), o = sineIO(span(t, b - .45, b)); return { k: i * (1 - o), dy: (1 - i) * 50 - o * 40 }; };
const inP = (ctx, p, fn) => { if (p.k <= 0) return; ctx.save(); ctx.globalAlpha *= p.k; ctx.translate(0, p.dy); fn(); ctx.restore(); };

function chair(ctx, x, yb, h, o = {}) { const c = o.col || mixHex(NIGHT.d, STEEL.shade, .5); ctx.save(); ctx.fillStyle = c; ctx.beginPath(); ctx.roundRect(x - h * .2, yb - h, h * .4, h * .62, h * .06); ctx.fill(); ctx.fillRect(x - h * .22, yb - h * .42, h * .44, h * .07); ctx.restore(); }
function hemi(ctx, cx, cy, rows, r0, dr, u, flip, t, o = {}) {   // a chamber as a half circle of seats; flip sweeps gold from the left past the half
  if (u <= 0) return; const share = lerp(o.from ?? .44, o.to ?? .55, flip); let n = 0;
  ctx.save(); ctx.globalAlpha *= clamp(u * 2);
  for (let j = 0; j < rows; j++) { const r = r0 + j * dr, m = Math.round((o.n0 ?? 9) + j * (o.dn ?? 4)); for (let i = 0; i < m; i++) { const f = i / (m - 1), a = Math.PI + f * Math.PI, k = span(u, f * .5, f * .5 + .3);
    if (k <= 0) continue; const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r, gold = f < share - .02 * Math.sin(j * 2.1 + i);
    ctx.fillStyle = gold ? GOLD.lit : rgba(STEEL.lit, .7); ctx.beginPath(); ctx.arc(x, y, (o.dot ?? 7) * expoOut(k), 0, 7); ctx.fill(); n++; } }
  ctx.restore(); return n;
}
function magnifier(ctx, x, y, s, t, u) { if (u <= 0) return; ctx.save(); ctx.globalAlpha *= clamp(u * 2); K.machine(ctx, x, y, s * .45, t, { pupil: false, think: .5 }); ctx.strokeStyle = GOLD.lit; ctx.lineWidth = s * .09; ctx.beginPath(); ctx.arc(x - s * .1, y - s * .1, s * .62, 0, 7); ctx.stroke(); ctx.lineWidth = s * .14; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x + s * .35, y + s * .35); ctx.lineTo(x + s * .8, y + s * .8); ctx.stroke(); ctx.restore(); }
function gavel(ctx, x, y, s, u, a = -.5) { if (u <= 0) return; ctx.save(); ctx.globalAlpha *= clamp(u * 2); ctx.translate(x, y); ctx.rotate(a); ctx.fillStyle = '#7a5532'; ctx.fillRect(-s * .5, -s * .06, s * .9, s * .12); ctx.fillStyle = '#9a6a3a'; ctx.beginPath(); ctx.roundRect(s * .3, -s * .26, s * .32, s * .52, s * .06); ctx.fill(); ctx.restore(); }
function plug(ctx, x, y, s, t, u) { if (u <= 0) return; ctx.save(); ctx.globalAlpha *= clamp(u * 2); ctx.fillStyle = mixHex(NIGHT.d, STEEL.shade, .5); ctx.fillRect(x - s * .6, y - s * .3, s * 1.2, s * .7);
  for (let i = 0; i < 6; i++) { ctx.fillStyle = rgba(CYAN.body, .5 + .4 * Math.sin(t * 3 + i)); ctx.fillRect(x - s * .5 + i * s * .18, y - s * .18, s * .1, s * .08); }
  ctx.strokeStyle = GOLD.core; ctx.lineWidth = s * .07; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(x + s * .1, y - s * .95); ctx.lineTo(x - s * .12, y - s * .58); ctx.lineTo(x + s * .08, y - s * .58); ctx.lineTo(x - s * .1, y - s * .34); ctx.stroke(); ctx.restore(); }

export default async function c06(Tm, R) {
  const r = (id) => R[id];
  // ================================================================ S501 THE TABLE
  const ids = ['5.01', '5.02', '5.03', '5.04', '5.05', '5.06', '5.07', '5.08', '5.09'], T_ = Object.fromEntries(ids.map((i) => [i, r(i)]));
  const TY = 640, CH = [420, 600, 780, 1140, 1320, 1500];
  const S501 = { id: '5.01', out: { k: 'slide', lead: .45, dur: 1.0, dir: -1 },
    draw(ctx, t, s) {
      plate(ctx, t, { glow: [960, 520, 1100, .4], seed: 81 });
      const w_ = (ph, fb) => s.w(ph, 0, fb), tWho = w_('who', T_['5.01'] + .3), tNow = w_('right now', T_['5.01'] + 2.0), tComp = w_('companies', T_['5.02'] + .4), tPlans = w_('plans', T_['5.02'] + 2.2),
        tNet = w_('safety net', T_['5.03'] + 2.6), tClimb = w_('climbs', T_['5.03'] + 4.6), tOn = w_('switches on', T_['5.03'] + 6.2), t32 = w_('thirty-two', T_['5.04'] + 2.0), tPay = w_('loss in pay', T_['5.04'] + 3.6),
        tLob = w_('lobby', T_['5.05'] + 1.2), tRules = w_('rules', T_['5.05'] + 3.4), tVil = w_('villainy', T_['5.06'] + .3), tInc = w_('Incentives', T_['5.07']), tSig = w_('signature', T_['5.08'] + 1.4), tLaw = w_('law', T_['5.09'] + 1.0);
      const cam = camAt(t, { z: 1.55, fy: 600 }, [[s.a + .2, 2.6, { z: 1.0, fy: 540 }, sineIO], [T_['5.03'] - .3, 1.6, { x: -170, y: -20, z: 1.06 }, sineIO], [T_['5.04'] - .3, 1.6, { x: 170, y: -20, z: 1.06 }, sineIO], [T_['5.05'] - .2, 1.8, { x: 0, y: 0, z: 1.0 }, sineIO], [T_['5.08'] - .3, 2.4, { y: 60, z: 1.14, fy: 640 }, sineIO]]);
      const comp = [span(t, tComp - .5, tComp + .9), span(t, tComp - .2, tComp + 1.2)], law = span(t, tLob - .6, tLob + .6);
      view(ctx, cam, 1, () => {
        K.halo(ctx, 960, 420, 520, .28, GOLD.base, GOLD.core); ctx.fillStyle = rgba(GOLD.core, .5); ctx.fillRect(958, 120, 4, 200); ctx.beginPath(); ctx.arc(960, 330, 16, Math.PI, 0); ctx.fill();
        CH.forEach((x, i) => chair(ctx, x, TY, 150));
        // the companies walk in from the left and sit (chairs 0, 1), the lawmakers sit right (chairs 4, 5)
        comp.forEach((u, i) => { if (u <= 0) return; const x = lerp(-120 - i * 80, CH[i], sineIO(u)), sit = span(u, .8, 1);
          K.person(ctx, x, TY + 10, 170, { pose: sit > .5 ? 'sit' : 'walk', walk: t * 2.4, dir: 1, look: .2, rim: STEEL.lit, light: 1 }); });
        for (let i = 0; i < 2; i++) { const u = span(t, T_['5.01'] + .4 + i * .3, T_['5.01'] + 1.4 + i * .3) * law; if (u > 0) { ctx.save(); ctx.globalAlpha *= clamp(u * 2); K.person(ctx, CH[4 + i], TY + 10, 170, { pose: 'sit', dir: -1, look: .2, rim: P.cream, light: -1 }); ctx.restore(); } }
        // the table
        ctx.fillStyle = mixHex(NIGHT.d, '#6a4a2e', .6); ctx.fillRect(300, TY - 8, 1320, 26); ctx.fillStyle = mixHex(NIGHT.d, '#6a4a2e', .35); ctx.fillRect(330, TY + 18, 18, 150); ctx.fillRect(1572, TY + 18, 18, 150);
        // the deal sheet from 4.29 stands in the middle, small
        K.sheet89(ctx, 960, TY - 52, t, { w: 72, h: 86, head: '', title: 'A DEAL', titleSize: 10, lines: 3, sign: 1, signLine: false, glow: .4 });
        // folders (plans) on the table
        comp.forEach((u, i) => { const k = span(u, .85, 1); if (k > 0) { ctx.save(); ctx.globalAlpha *= k; ctx.fillStyle = i ? '#d9cca6' : '#efe6cf'; ctx.fillRect(CH[i] + 40, TY - 14, 90, 8); ctx.restore(); } });
        caps(ctx, 'THE COMPANIES', 510, 410, span(t, tComp - .1, tComp + .4) * (1 - span(t, T_['5.03'] - .5, T_['5.03'])), { size: 28, col: STEEL.lit, align: 'center', spacing: .2 });
        caps(ctx, 'FIRST · WITH PLANS', 510, 450, span(t, tPlans - .4, tPlans + .1) * (1 - span(t, T_['5.03'] - .5, T_['5.03'])), { size: 20, col: P.cream, align: 'center', spacing: .2 });
        // plan 1: a safety net in steps
        inP(ctx, pan(t, T_['5.03'] - .1, T_['5.04'] - .1), () => {
          const bu = span(t, tClimb - 1.4, tOn + .3), x0 = 240, yb = 520, hh = 300;
          K.sheet89(ctx, 470, 360, t, { w: 470, h: 360, head: 'PLAN · A LAB', blank: true, signLine: false, rot: -.01 });
          ctx.fillStyle = rgba('#6a78a8', .25); ctx.fillRect(x0 + 40, yb - hh + 40, 26, hh - 60); ctx.fillStyle = '#1b2a66'; ctx.fillRect(x0 + 40, yb - 20 - (hh - 60) * bu, 26, (hh - 60) * bu);
          T(ctx, 'UNEMPLOYMENT', x0 + 53, yb + 4, { size: 13, weight: 600, col: '#6a78a8', align: 'center', spacing: .14 });
          [['≈ 5 %', .3], ['≈ 10 %', .6], ['BEYOND', .9]].forEach(([lb, lv], i) => { const y = yb - 20 - (hh - 60) * lv, on = span(bu, lv - .02, lv + .08);
            ctx.strokeStyle = on > 0 ? rgba('#b8862e', .4 + .6 * on) : rgba('#6a78a8', .35); ctx.lineWidth = 4; ctx.setLineDash(on > 0 ? [] : [8, 6]); ctx.beginPath(); ctx.moveTo(x0 + 90, y); ctx.quadraticCurveTo(x0 + 220, y + 22, x0 + 350, y); ctx.stroke(); ctx.setLineDash([]);
            T(ctx, lb, x0 + 370, y + 6, { size: 16, weight: 600, col: on > 0 ? '#8a5a12' : '#6a78a8', spacing: .1 }); });
          caps(ctx, 'A SAFETY NET IN STEPS', 470, 590, span(t, tNet - .1, tNet + .4), { size: 24, col: P.cream, align: 'center', spacing: .2 });
          caps(ctx, 'THE MORE IT CLIMBS · THE MORE HELP', 470, 626, span(t, tOn - .3, tOn + .2), { size: 18, col: GOLD.lit, align: 'center', spacing: .18 });
        });
        // plan 2: a 32-hour week, pay unchanged
        inP(ctx, pan(t, T_['5.04'] - .1, T_['5.05'] - .1), () => {
          K.sheet89(ctx, 1450, 360, t, { w: 470, h: 360, head: 'PLAN · ANOTHER LAB', blank: true, signLine: false, rot: .01 });
          const cut = expoOut(span(t, t32 - .2, t32 + .5));
          for (let i = 0; i < 5; i++) { const x = 1260 + i * 76, y = 280 - (i === 4 ? 70 * cut : 0); ctx.save(); ctx.globalAlpha *= i === 4 ? 1 - .7 * cut : 1; ctx.fillStyle = '#1b2a66'; ctx.fillRect(x, y, 62, 90); ctx.restore(); }
          T(ctx, cut > .5 ? '32 HOURS' : '40 HOURS', 1450, 410, { size: 30, serif: true, col: '#1b2a66', align: 'center' });
          ctx.fillStyle = rgba('#6a78a8', .3); ctx.fillRect(1260, 448, 380, 22); ctx.fillStyle = '#b8862e'; ctx.fillRect(1260, 448, 380, 22); T(ctx, 'PAY', 1250, 466, { size: 15, weight: 600, col: '#6a78a8', align: 'right', spacing: .14 });
          caps(ctx, 'TRIALS · A 32-HOUR WEEK', 1450, 590, span(t, t32 - .1, t32 + .4), { size: 24, col: P.cream, align: 'center', spacing: .2 });
          caps(ctx, 'NO LOSS IN PAY', 1450, 626, span(t, tPay - .1, tPay + .4), { size: 20, col: GOLD.lit, align: 'center', spacing: .2 }); Q.tick(ctx, 1600, 620, 26, span(t, tPay, tPay + .3), { col: GOLD.lit });
        });
        // lobbying threads: companies → lawmakers
        const lu = span(t, tLob - .3, tRules + .4) * (1 - span(t, T_['5.08'] - .4, T_['5.08'])), luT = lu * (1 - span(t, tVil - .5, tVil - .2));
        if (lu > 0) { for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { const a = [CH[i], TY - 150], b = [CH[4 + j], TY - 150], k = sineIO(span(lu, i * .15 + j * .1, i * .15 + j * .1 + .6)); if (k <= 0) continue;
            ctx.strokeStyle = rgba(STEEL.lit, .7); ctx.lineWidth = 2.5; ctx.beginPath(); for (let q = 0; q <= 30 * k; q++) { const f = q / 30, x = lerp(a[0], b[0], f), y = lerp(a[1], b[1], f) - Math.sin(Math.PI * f) * (190 + 30 * i + 20 * j); ctx[q ? 'lineTo' : 'moveTo'](x, y); } ctx.stroke(); }
          caps(ctx, 'LOBBYING', 960, 300, span(t, tLob - .1, tLob + .4) * luT / Math.max(lu, 1e-6), { size: 30, col: STEEL.lit, align: 'center', spacing: .24 }); caps(ctx, 'THE LAWMAKERS', 1410, 410, span(t, tRules - .5, tRules), { size: 24, col: P.cream, align: 'center', spacing: .2 }); }
        { const k = span(t, tVil - .3, tVil + .2) * (1 - span(t, tInc - .45, tInc - .15)); if (k > 0) K.chip(ctx, 'VILLAINY', 960, 230, k, { size: 30, cross: span(t, tVil + .1, tVil + .5) }); }
        { const k = span(t, tInc - .1, tInc + .35) * (1 - span(t, T_['5.08'] - .3, T_['5.08'] + .2)); if (k > 0) { word(ctx, 'incentives', 960, 210, k, { size: 80, warm: .5 }); for (let i = 0; i < 6; i++) { const a = t * 1.2 + i * 1.05; Q.coin(ctx, CH[i % 2] + Math.cos(a) * 70, TY - 210 + Math.sin(a) * 22, 12, { a: k }); } } }
        // the plans on the table: unsigned; the LAW stamp hovers and does not come down
        const pu = span(t, T_['5.08'] - .3, T_['5.08'] + .5);
        if (pu > 0) { [[700, -.04], [1220, .04]].forEach(([x, rot], i) => K.sheet89(ctx, x, 470 + (1 - expoOut(pu)) * 120, t, { w: 230, h: 280, head: i ? 'PLAN · ANOTHER LAB' : 'PLAN · A LAB', lines: 5, sign: 0, signLabel: 'NOT SIGNED', rot, a: clamp(pu * 2) }));
          caps(ctx, 'A PLAN IS NOT A SIGNATURE', 960, 240, span(t, tSig - .2, tSig + .3), { size: 26, col: P.cream, align: 'center', spacing: .2 });
          const lu2 = span(t, tLaw - .4, tLaw + .2); if (lu2 > 0) { ctx.save(); ctx.globalAlpha *= lu2; ctx.setLineDash([10, 8]); ctx.strokeStyle = rgba(GOLD.lit, .8); ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(880, 300 + 8 * Math.sin(t * 2), 160, 84, 12); ctx.stroke(); ctx.setLineDash([]);
            T(ctx, 'LAW', 960, 357 + 8 * Math.sin(t * 2), { size: 44, weight: 600, col: rgba(GOLD.lit, .55), align: 'center', spacing: .18 }); ctx.restore(); caps(ctx, 'NONE OF THIS IS LAW', 960, 760, lu2, { size: 22, col: GOLD.lit, align: 'center', spacing: .22 }); } }
      });
    } };

  // ================================================================ S510 A VOTE · BOTH CHAMBERS · THREE THINGS · NO · VETO
  const jds = ['5.10', '5.11', '5.12', '5.13', '5.14', '5.15', '5.16', '5.17'], U_ = Object.fromEntries(jds.map((i) => [i, r(i)]));
  const VS = [1200, 270];
  const S510 = { id: '5.10', out: { k: 'portal', lead: .45, dur: 1.1, ease: sineIO, win: [VS[0] - 110, VS[1] - 52, 220, 104] },
    draw(ctx, t, s) {
      plate(ctx, t, { glow: [960, 480, 1100, .4], seed: 85 });
      const w_ = (ph, fb) => s.w(ph, 0, fb), tVote = w_('vote', U_['5.10'] + 1.2), tNov = w_('November', U_['5.11'] + .2), tCh = w_('majority', U_['5.11'] + 2.0), tBoth = w_('both chambers', U_['5.11'] + 2.9),
        tThree = w_('three things', U_['5.12'] + 2.6), tTests = w_('Independent tests', U_['5.13']), tLiab = w_('Liability', U_['5.14']), tBill = w_('power bill', U_['5.15'] + 2.2), tNo = w_('telling them no', U_['5.16'] + 1.0), tVeto = w_('veto', U_['5.17'] + .4), tAll = w_('all three', U_['5.17'] + 1.4);
      const cam = camAt(t, { z: 1.08, fy: 620 }, [[U_['5.11'] - .4, 2.0, { z: 1.0, fy: 520 }, sineIO], [U_['5.17'] - .2, 2.0, { z: 1.08, fx: VS[0], fy: VS[1] + 80 }, sineIO]]);
      view(ctx, cam, 1, () => {
        // the ballot box
        const box = pan(t, s.a - .3, U_['5.12']);
        inP(ctx, box, () => { ctx.fillStyle = mixHex(NIGHT.d, STEEL.shade, .5); ctx.fillRect(860, 640, 200, 140); ctx.fillStyle = NIGHT.d; ctx.fillRect(900, 636, 120, 8);
          const bu = span(t, s.a, tVote + .1), e = sineIO(bu); K.ballot(ctx, 960, lerp(420, 640, e), 1, clamp(bu * 4) * (1 - span(t, tVote, tVote + .2)), t, { tick: 1, rot: .02 });
          const fl = span(t, tVote - .05, tVote + .8); if (fl > 0 && fl < 1) K.halo(ctx, 960, 640, 240 * expoOut(fl), .8 * (1 - fl), GOLD.base, GOLD.core);
          caps(ctx, 'LAW STARTS WITH A VOTE', 960, 830, span(t, tVote - .2, tVote + .3), { size: 22, col: P.cream, align: 'center', spacing: .22 }); });
        // the two chambers flip (the wow of act 5)
        inP(ctx, pan(t, U_['5.11'] - .2, U_['5.12'] + .4), () => {
          const fu = span(t, U_['5.11'] - .2, U_['5.11'] + 1.0), fl = sineIO(span(t, tCh - .4, tBoth + .6));
          hemi(ctx, 620, 560, 6, 120, 30, fu, fl, t, { n0: 12, dn: 4, dot: 8 }); hemi(ctx, 1300, 560, 4, 110, 32, fu, fl, t, { n0: 10, dn: 4, dot: 9 });
          caps(ctx, 'HOUSE', 620, 600, fu, { size: 22, col: INK.sub, align: 'center', spacing: .22 }); caps(ctx, 'SENATE', 1300, 600, fu, { size: 22, col: INK.sub, align: 'center', spacing: .22 });
          caps(ctx, 'NOV 2026', 960, 250, span(t, tNov - .1, tNov + .4), { size: 26, col: P.cream, align: 'center', spacing: .24 });
          caps(ctx, 'BOTH CHAMBERS · NEW MAJORITY', 960, 680, span(t, tBoth - .1, tBoth + .4), { size: 28, col: GOLD.lit, align: 'center', spacing: .2 });
          if (fl > 0 && fl < 1) { K.halo(ctx, 620, 480, 320, .3 * Math.sin(Math.PI * fl), GOLD.base, GOLD.core); K.halo(ctx, 1300, 480, 300, .3 * Math.sin(Math.PI * fl), GOLD.base, GOLD.core); } });
        // three things in law
        const su = expoOut(span(t, U_['5.12'] - .2, U_['5.12'] + .6)), dim = .55 * span(t, tVeto - .1, tAll + .3);
        if (su > 0) { const y = 470 + (1 - su) * 80;
          K.sheet89(ctx, 960, y, t, { w: 520, h: 470, head: 'THE INCOMING MAJORITY', title: 'THREE THINGS IN LAW', titleSize: 34, items: [['INDEPENDENT TESTS', span(t, tTests - .1, tTests + .3)], ['LIABILITY FOR HARM', span(t, tLiab - .1, tLiab + .3)], ['WHO PAYS THE POWER BILL', span(t, tBill - .6, tBill - .2)]], lines: 2, signLine: false, a: clamp(su * 2), glow: .5 });
          magnifier(ctx, 560, 380, 60, t, span(t, tTests - .2, tTests + .3)); gavel(ctx, 560, 500, 120, span(t, tLiab - .2, tLiab + .3)); plug(ctx, 560, 640, 80, t, span(t, tBill - .7, tBill - .2));
          if (dim > 0) { ctx.fillStyle = rgba('#03061a', dim); ctx.fillRect(690, y - 235, 540, 470); } }
        // the many raise their hands: that is what "no" looks like
        const nu = span(t, tNo - .6, tNo + .4) * (1 - .5 * span(t, tVeto, tVeto + .5));
        if (nu > 0) { const r_ = prng(41); for (let i = 0; i < 26; i++) { const x = 80 + i * 68 + r_() * 14; if (Math.abs(x - 960) < 300) continue; const up = span(nu, i / 40, i / 40 + .5);
            K.person(ctx, x, 830, 130 + r_() * 20, { dir: x < 960 ? 1 : -1, back: .6, look: .5, rim: GOLD.lit, light: x < 960 ? 1 : -1, armR: [lerp(.3, 2.9, up), lerp(.2, 3.0, up)] }); }
          caps(ctx, 'NO', 960, 172, span(t, tNo, tNo + .4) * (1 - span(t, tVeto - .3, tVeto)), { size: 72, col: GOLD.lit, align: 'center', spacing: .3 }); }
        // the veto hangs over it all
        const vu = span(t, tVeto - .2, tVeto + .5); if (vu > 0) { K.halo(ctx, VS[0], VS[1], 220, .35 * vu, GOLD.base, GOLD.core); K.stamp(ctx, 'VETO', VS[0], VS[1] + 10 * Math.sin(t * 1.6), vu, { col: GOLD.lit, size: 64, rot: -.12 });
          caps(ctx, 'CAN STOP ALL THREE', VS[0], VS[1] + 96, span(t, tAll - .2, tAll + .3), { size: 20, col: P.cream, align: 'center', spacing: .22 }); }
      });
    } };

  // ================================================================ S518 ONE BLANK PAGE: TAXES
  const t518 = r('5.18');
  const SLIP = [MYDESK.x + 40 + 150 - 30, MYDESK.y - MYDESK.w * .36 - 70];
  const S518 = { id: '5.18', out: { k: 'pull', lead: .45, dur: 1.2, ease: sineIO, fadeFrom: .4, fadeTo: .9, radius: 6, win: [SLIP[0] - 60, SLIP[1] - 40, 120, 68] },
    draw(ctx, t, s) {
      plate(ctx, t, { glow: [960, 500, 1000, .42], seed: 88, stars: 30 });
      const tBlank = s.w('blank', 0, t518 + 1.6), tTax = s.w('taxes', 0, t518 + 2.4);
      const z = 1 + .06 * sineIO(span(t, s.a, s.b)); ctx.save(); ctx.translate(960, 520); ctx.scale(z, z); ctx.translate(-960, -520);
      K.sheet89(ctx, 960, 520, t, { w: 520, h: 640, head: 'ONE PAGE', title: span(t, tTax - .2, tTax) > .5 ? 'TAXES' : ' ', titleSize: 64, blank: true, signLine: true, glow: .7 });
      caps(ctx, 'STILL BLANK', 960, 600, span(t, tBlank - .1, tBlank + .4), { size: 30, col: '#6a78a8', align: 'center', spacing: .3 });
      ctx.restore();
    } };

  // ================================================================ S519 YOUR PAYCHECK · THE MACHINES EARN · ONLY PROPOSALS · NOW
  const t519 = r('5.19'), t520 = r('5.20'), t521 = r('5.21'), t522 = r('5.22');
  const cam519 = (t) => camAt(t, { z: 1.04 }, [[t520 - .2, 2, { z: 1.0, fx: 1100 }, sineIO], [t522 + .2, 3, { z: 1.12, fx: 760, fy: 600 }, sineIO]]);
  const S519 = { id: '5.19', out: { k: 'iris', lead: .5, dur: 1.2, c: (t) => { const c = cam519(t), p = viewPt(c, 1, STATE.x, STATE.yb - 120); return [p[0], p[1], 50]; } },
    draw(ctx, t, s) {
      const tLives = s.w('lives', 0, t519 + 1.2), tMach = s.w('machines', 0, t520 + 1.6), tEarn = s.w('earn', 0, t520 + 4.0), tProp = s.w('proposals', 0, t521 + 1.6), tNow = s.w('now', 0, t522 + 1.4), tPays = s.w('pays the bills', 0, t522 + 3.4), tListen = s.w('listen', 0, t522 + 6.0);
      const deskF = (1 - span(t, tMach - .2, tMach + .6)) + span(t, tPays - .6, tPays + .4), machF = span(t, tEarn - .5, tEarn + .9) * (1 - span(t, tPays - 1.2, tPays - .7));
      const src = machF > 0 ? 'machines' : 'desk', flow = src === 'machines' ? machF : clamp(deskF);
      const o = deskState(ctx, t, { cam: cam519(t), slip: 1, slice: span(t, tLives - .5, tLives + .6) * (1 - span(t, tMach - .5, tMach)), flow, flowW: src === 'machines' ? 1 - .7 * span(t, tProp - .3, tProp + .4) : 1, src,
        stateLit: .6 + .4 * span(t, tListen - .4, tListen + .4), door: span(t, tListen - .4, tListen + .4), label: span(t, s.a, s.a + .6), mach: 1.5 * span(t, tMach - .3, tMach + .8), others: 1 });
      { const k = span(t, tProp - .3, tProp + .2) * (1 - span(t, tNow - .5, tNow - .2)); if (k > 0) K.chip(ctx, 'ONLY PROPOSALS', 1180, 250, k, { size: 28 }); }
      { const k = span(t, tNow - .05, tNow + .4); if (k > 0) { backing(ctx, 760, 210, 520, 150, k); word(ctx, 'now', 760, 244, k, { size: 110, warm: 1 }); } }
      caps(ctx, 'WHILE THE STATE STILL HAS TO LISTEN', 1400, 260, span(t, tListen - .4, tListen + .2), { size: 20, col: GOLD.lit, align: 'center', spacing: .2 });
    } };

  // ================================================================ S523 BRYNJOLFSSON AGAIN → K5 → S524 NOT AUTOMATICALLY · IT NEVER DID
  const t523 = r('5.23'), t524 = r('5.24'), t525 = r('5.25');
  const S523 = { id: '5.23', out: { k: 'portal', lead: .4, dur: 1.0, ease: sineIO, win: [880, 600, 160, 90] },
    draw(ctx, t, s) { plate(ctx, t, { glow: [960, 480, 1000, .42], seed: 90 }); const tn = s.w('Brynjolfsson', 0, t523 + .2);
      K.nameC(ctx, 'Erik Brynjolfsson', 'ECONOMIST · STANFORD', 960, 470, span(t, tn - .3, tn + .5), { size: 92, sub: 'AGAIN' });
      ctx.strokeStyle = rgba(GOLD.lit, .6 * span(t, tn, tn + .5)); ctx.lineWidth = 3; ctx.strokeRect(880, 600, 160, 90); } };
  const K5 = clipShot(Tm, R, 'K5', '5.24', { into: [880, 400, 160] });
  const S524 = { id: '5.24', out: { k: 'pull', lead: .45, dur: 1.2, ease: sineIO, fadeFrom: .4, fadeTo: .9, radius: 8, win: [880, 470, 160, 90] },
    draw(ctx, t, s) {
      plate(ctx, t, { glow: [960, 500, 1100, .42], seed: 92 });
      const tAuto = s.w('automatically', 0, t524 + .4), tNever = s.w('never', 0, t525 + .2);
      const cam = camAt(t, { z: 1.0 }, [[t525 - .2, 2.2, { z: 1.08, fy: 520 }, sineIO]]);
      view(ctx, cam, 1, () => {
        ctx.strokeStyle = rgba(GOLD.lit, .5); ctx.lineWidth = 3; ctx.strokeRect(880, 400, 160, 90);
        { const k = span(t, tAuto - .4, tAuto + .2) * (1 - span(t, t525 - .2, t525 + .2)); if (k > 0) word(ctx, 'not automatically', 960, 300, k, { size: 88, warm: .4 }); }
        const pu = span(t, tNever - .4, tNever + .6);
        [['PENSIONS', '1889', 520, -.05], ['THE 8-HOUR DAY', '1918', 960, 0], ['SOCIAL SECURITY', '1935', 1400, .05]].forEach(([ti, yr, x, rot], i) => { const k = span(pu, i * .15, i * .15 + .6); if (k <= 0) return;
          K.sheet89(ctx, x, 520 + (1 - expoOut(k)) * 80, t, { w: 300, h: 360, head: yr, title: ti, titleSize: 26, lines: 4, sign: span(t, tNever + i * .2, tNever + .8 + i * .2), rot, a: clamp(k * 2), glow: .4 }); });
        caps(ctx, 'IT NEVER DID', 960, 780, span(t, tNever - .1, tNever + .4), { size: 30, col: GOLD.lit, align: 'center', spacing: .26 });
      });
    } };
  return [S501, S510, S518, S519, S523, K5, S524].filter(Boolean);
}
