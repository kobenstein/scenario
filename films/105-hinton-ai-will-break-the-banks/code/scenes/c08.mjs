// Film 105 · c08 ACT 3, what three banks do and don't do (3.10–3.29).
// S310 '3.10' the street, you at your bank's door; the second bank's door lights, a path to it: ACCESS          carrier: SLIDE →
// S311 '3.11' map of Canada, ten bank lights in the south; the 2008 storm sweeps over, none goes out: HINTON'S OWN EXAMPLE · Canada ·
//      2008 CRISIS · 0 BANK FAILURES                                                    carrier: IRIS from the Toronto light →
// S312 '3.12' the street: a cyan attack takes your bank down: A CYBERATTACK COULD TAKE ONE DOWN · 3.13 you, the phone, a path to the
//      second bank: MONEY IN ANOTHER BANK · within reach · 3.14 bills slide into the second bank: EVERYDAY BILLS → SECOND BANK ·
//      3.15 the dark bank locked, your ring: LOCKOUT · PROTECTED ✓                         carrier: SLIDE →
// S316 '3.16' the plan as a lit area with an edge: Where does his plan stop? · 3.17 two cards HACK ≠ BANKRUPTCY · 3.18 BANK FAILS →
//      INSURANCE PAYS ✓ · 3.19 MONEY TAKEN → ✗ · 3.20 a strip of days starts to run: ANOTHER RULE · IT RUNS ON A CLOCK
//                                                                                        carrier: IRIS from the first day →
// S321 '3.21' you, the debit card gone, the phone with a payment you never made · 3.22 the step chart: 2 BUSINESS DAYS → MAX $50 ·
//      3.23 LATER → UP TO $500 · 3.24 a flat cyan line: EU · MAX €50                        carrier: SLIDE →
// S325 '3.25' the street; lines from the three banks run up into one box: THE BIGGER LIMIT · THE SAME SUPPLIER    carrier: SLIDE west →
// S326 '3.26' the Bank of England front again: THE GOVERNOR OF THE BANK OF ENGLAND          carrier: PORTAL into its door → clip K4b
// S327 '3.27' (the clip pulls back into the contractor box) US map, the box shrinks under it: A SINGLE CONTRACTOR · CGI; lines to four
//      states, all four go dark at once: ARIZONA · ILLINOIS · IOWA · WYOMING · PAYMENT SYSTEMS OFFLINE      carrier: IRIS from the box →
// S328 '3.28' the street, two gold ticks: ✓ FAILURE · ✓ LOCKOUT · 3.29 the box they all hang on cracks: SHARED WEAK POINT ✗
//                                                                                        carrier: IRIS from the box → subscribe ring
import * as K from '../lib/f105_kit.mjs';
import * as Q from '../lib/f102_parts.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, expoOut, big, caps, capsW, GOLD, CYAN, STEEL, INK, STONE, PAPER, env } = K;
const LAND = mixHex(STONE.shade, STONE.base, .5);
const sea = (ctx) => { ctx.fillStyle = K.lin(ctx, 0, 0, 0, H, [[0, '#060a26'], [1, '#0b1446']]); ctx.fillRect(-W, -H, W * 3, H * 3); };
const camSt = (t, s, k = 1) => ({ x: K.drift(t, 6, 1) - 26 * k * sineIO(span(t, s.a, s.b)), y: K.drift(t, 3, 2), z: 1.02 + .035 * sineIO(span(t, s.a, s.b)), fx: 960, fy: 640 });
const door = (g) => [g.door[0] + g.door[2] / 2, g.door[1] + g.door[3] * .62];
const cross = (ctx, x, y, s, u, col = P.cream) => { if (u <= 0) return; ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = s * .16; ctx.lineCap = 'round'; const a = clamp(u * 2), b = clamp(u * 2 - 1);
  ctx.beginPath(); ctx.moveTo(x - s / 2, y - s / 2); ctx.lineTo(lerp(x - s / 2, x + s / 2, a), lerp(y - s / 2, y + s / 2, a)); ctx.stroke();
  if (b > 0) { ctx.beginPath(); ctx.moveTo(x + s / 2, y - s / 2); ctx.lineTo(lerp(x + s / 2, x - s / 2, b), lerp(y - s / 2, y + s / 2, b)); ctx.stroke(); } ctx.restore(); };
// the supplier box the banks lean on: a dark panel with server rows; o.crack 0..1 splits it with a cyan line
function supplier(ctx, x, y, w, h, t, u, o = {}) {
  if (u <= 0) return; ctx.save(); ctx.globalAlpha *= clamp(u * 2); const e = expoOut(u); ctx.translate(x, y); ctx.scale(lerp(.85, 1, e), lerp(.85, 1, e));
  K.halo(ctx, 0, 0, w, .3, o.crack > 0 ? CYAN.deep : '#2a4fb0', o.crack > 0 ? CYAN.body : '#8fb0ff');
  ctx.fillStyle = '#0f1a4e'; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 12); ctx.fill(); ctx.strokeStyle = rgba(STEEL.lit, .6); ctx.lineWidth = 2; ctx.stroke();
  for (let i = 0; i < 3; i++) { const yy = -h / 2 + 16 + i * (h - 32) / 3; ctx.fillStyle = '#0a1234'; ctx.fillRect(-w / 2 + 14, yy, w - 28, (h - 32) / 3 - 6); ctx.fillStyle = rgba(Math.sin(t * 3 + i * 2) > 0 ? '#7fe0a8' : '#335', .8); ctx.fillRect(w / 2 - 34, yy + 6, 10, 6); }
  if (o.crack > 0) { ctx.strokeStyle = rgba(CYAN.core, .95); ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-8, -h / 2 - 4); ctx.lineTo(10, -h / 6); ctx.lineTo(-6, h / 8); ctx.lineTo(lerp(-6, 8, o.crack), lerp(h / 8, h / 2 + 4, o.crack)); ctx.stroke(); }
  ctx.restore();
}

export default async function c08(Tm, R) {
  // ================================================================ S310 ACCESS
  const S310 = { id: '3.10', out: { k: 'slide', lead: .35, dur: 1.1, dir: -1 },
    draw(ctx, t, s) {
      const r10 = s.r('3.10'), tSec = s.w('second', 0, r10 + .1), tAcc = s.w('access', 0, r10 + 1.8), d2 = span(t, tSec, tSec + .6);
      K.street(ctx, t, { cam: camSt(t, s), banks: [{ lit: .6, glow: .4, door: .5 }, { lit: .45 + .35 * d2, glow: .3 + .5 * d2, door: d2 }, { lit: .45, glow: .3 }], you: { x: 470, y: 905, h: 150, pose: d2 > .3 ? 'point' : 'stand', dir: 1, look: .2 },
        after(c, geo) { const p = sineIO(span(t, tSec + .2, tAcc + .2)); if (p <= 0) return; const [dx, dy] = door(geo[1]);
          c.save(); c.setLineDash([10, 10]); c.lineDashOffset = -t * 30; c.strokeStyle = rgba(GOLD.lit, .85); c.lineWidth = 4; c.beginPath(); c.moveTo(500, 850);
          c.quadraticCurveTo(lerp(500, dx, .5), 900, lerp(500, dx, p), lerp(850, dy + 60, p)); c.stroke(); c.restore(); } });
      caps(ctx, 'A SECOND BANK ALSO BUYS YOU', 960, 170, span(t, r10 - .1, r10 + .4), { size: 34, col: P.cream, align: 'center', spacing: .22 });
      big(ctx, [['access', .7]], 960, 280, 120, span(t, tAcc - .2, tAcc + .4), { align: 'center' });
    } };

  // ================================================================ S311 CANADA · 2008 · 0 FAILURES
  const CA = K.mapFrame({ lon0: -140, lon1: -52, lat0: 41, lat1: 72 }, [80, 140, 1200, 600]);
  const DOTS = [[-123.1, 49.3], [-114.1, 51.0], [-113.5, 53.5], [-104.6, 50.4], [-97.1, 49.9], [-79.4, 43.7], [-75.7, 45.4], [-73.6, 45.5], [-71.2, 46.8], [-63.6, 44.6]].map(([lo, la]) => CA.P(lo, la));
  const TOR = DOTS[5];
  const S311 = { id: '3.11', out: { k: 'iris', lead: .3, dur: 1.15, pushA: .5, c: [TOR[0], TOR[1], 20] },
    draw(ctx, t, s) {
      const r11 = s.r('3.11'), tCan = s.w('Canada', 0, r11 + 1.4), tCri = s.w('crisis', 0, r11 + 4.8), tFail = s.w('single', 0, r11 + 6);
      sea(ctx); K.stars(ctx, 311, 50, t, [0, 0, W, H], .35);
      const mu = span(t, s.a - .3, s.a + .7), z = 1 + .05 * sineIO(span(t, s.a, s.b));
      ctx.save(); ctx.globalAlpha *= mu; K.zoomAt(ctx, z, 700, 480);
      K.mapDraw(ctx, CA, { land: LAND, landA: .75, lw: 1.2, shapes: [['CAN', mixHex(STONE.base, STONE.lit, .4 + .2 * span(t, tCan - .3, tCan + .3)), rgba(GOLD.lit, .3 + .5 * span(t, tCan - .3, tCan + .3)), 1]] });
      // the 2008 storm: a cyan band sweeps west → east over the lights
      const sw = span(t, tCri - .8, tCri + 1.6), sx = lerp(-200, 1500, sw);
      if (sw > 0 && sw < 1) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = K.lin(ctx, sx - 240, 0, sx + 240, 0, [[0, rgba(CYAN.body, 0)], [.5, rgba(CYAN.body, .22)], [1, rgba(CYAN.body, 0)]]); ctx.fillRect(sx - 240, 100, 480, 700); ctx.restore(); }
      DOTS.forEach(([x, y], i) => { const on = span(t, s.a + .3 + i * .08, s.a + .7 + i * .08), hit = Math.max(0, 1 - Math.abs(x - sx) / 200) * (sw > 0 && sw < 1 ? 1 : 0), fl = 1 - .45 * hit * (.5 + .5 * Math.sin(t * 40 + i));
        K.halo(ctx, x, y, 34, .7 * on * fl, GOLD.base, GOLD.core); ctx.fillStyle = rgba(GOLD.core, on * fl); ctx.beginPath(); ctx.arc(x, y, 6, 0, 7); ctx.fill(); });
      ctx.restore();
      caps(ctx, "HINTON'S OWN EXAMPLE", 1560, 220, span(t, r11 - .1, r11 + .5), { size: 26, col: INK.sub, align: 'center', spacing: .22 });
      big(ctx, 'Canada', 1560, 320, 110, span(t, tCan - .2, tCan + .4), { align: 'center' });
      caps(ctx, '2008 FINANCIAL CRISIS', 1560, 400, span(t, tCri - .3, tCri + .3), { size: 30, col: CYAN.body, align: 'center', spacing: .2 });
      const fu = span(t, tFail - .4, tFail + .3); Q.count(ctx, 0, 1560, 600, 170, fu); caps(ctx, 'BANK FAILURES', 1560, 660, fu, { size: 34, col: GOLD.lit, align: 'center', spacing: .22 });
    } };

  // ================================================================ S312 ONE GOES DOWN · WITHIN REACH · BILLS · LOCKOUT
  const S312 = { id: '3.12', out: { k: 'slide', lead: .35, dur: 1.1, dir: -1 },
    draw(ctx, t, s) {
      const r12 = s.r('3.12'), r13 = s.r('3.13'), r14 = s.r('3.14'), r15 = s.r('3.15'), tCy = s.w('cyberattack', 0, r12 + 1.2), tDown = s.w('down', 0, r12 + 2.7);
      const tReach = s.w('within', 0, r13 + 3.1), tBills = s.w('bills', 0, r14 + 1.5), tLock = s.w('lockout', 0, r15 + 1);
      const atk = span(t, tCy - .2, tCy + .5), dk = span(t, tDown - .3, tDown + .3), reach = span(t, r13 + .9, tReach + .3), pr = span(t, tLock - .1, tLock + .5);
      K.street(ctx, t, { cam: camSt(t, s, .6), banks: [{ lit: .55 - .45 * dk, glow: .4, dark: dk, door: .5 * (1 - dk) }, { lit: .5 + .3 * reach, glow: .3 + .5 * reach, door: reach }, { lit: .5, glow: .3 }],
        you: { x: 250, y: 905, h: 150, pose: span(t, r13 - .2, r13 + .3) > 0 ? 'hold' : 'stand', look: .2 },
        after(c, geo) {
          // the attack: a cyan machine above your bank, beams onto it
          const mu = env(t, tCy - .4, r13 + .2, .4, .5); if (mu > 0) { K.machine(c, 520, 250, 40, t, { a: mu }); c.save(); c.globalCompositeOperation = 'lighter'; c.strokeStyle = rgba(CYAN.body, .5 * mu * atk); c.lineWidth = 3; for (const dx of [-120, -40, 40, 120]) { c.beginPath(); c.moveTo(520, 290); c.lineTo(520 + dx, geo[0].yP + 30); c.stroke(); } c.restore(); }
          // your phone and the path to the second bank
          if (reach > 0) { const [hx, hy] = [292, 812], [dx, dy] = door(geo[1]); K.halo(c, hx, hy, 40, .6 * reach, '#5f86ff', '#cfe0ff'); c.fillStyle = rgba('#cfe0ff', .9 * reach); c.beginPath(); c.roundRect(hx - 8, hy - 16, 16, 26, 3); c.fill();
            const p = sineIO(reach); c.save(); c.setLineDash([10, 10]); c.lineDashOffset = -t * 30; c.strokeStyle = rgba(GOLD.lit, .85); c.lineWidth = 4; c.beginPath(); c.moveTo(hx, hy - 20); c.quadraticCurveTo(lerp(hx, dx, .5), hy - 220, lerp(hx, dx, p), lerp(hy - 20, dy, p)); c.stroke(); c.restore(); }
          // the bills slide into the second bank
          const bu = span(t, tBills - .4, tBills + 1.4); if (bu > 0 && bu < 1) ['RENT', 'GROCERIES', 'POWER'].forEach((nm, i) => { const k = sineIO(span(bu, i * .15, .7 + i * .15)), [dx, dy] = door(geo[1]); if (k <= 0 || k >= 1) return;
            K.bill(c, lerp(1500 + i * 120, dx, k), lerp(380 + i * 30, dy - 10, k) - Math.sin(Math.PI * k) * 80, 80 * (1 - .5 * k), nm, 1, { rot: (1 - k) * (.1 - i * .1) }); });
          // the lockout: a closed lock on your dark bank; the ring round you
          const lu = span(t, tLock - .5, tLock); if (lu > 0) { const [dx, dy] = door(geo[0]); K.lockIcon(c, dx, dy - 30, 34, lu, { a: lu, col: CYAN.body }); }
          if (pr > 0) { K.ring(c, 250, 840, 110, pr, t); Q.tick(c, 370, 700, 54, span(pr, .4, 1)); }
        } });
      caps(ctx, 'A CYBERATTACK', 960, 180, env(t, tCy - .3, r13 - .1, .4, .3), { size: 40, col: CYAN.body, align: 'center', spacing: .24 });
      caps(ctx, 'COULD TAKE ONE DOWN', 960, 232, env(t, tDown - .4, r13 - .1, .4, .3), { size: 30, col: P.cream, align: 'center', spacing: .22 });
      caps(ctx, 'MONEY IN ANOTHER BANK', 960, 170, env(t, r13 + .7, r14 - .1, .4, .3), { size: 34, col: P.cream, align: 'center', spacing: .22 });
      big(ctx, [['within reach', .7]], 960, 270, 104, env(t, tReach - .2, r14 - .1, .4, .3), { align: 'center' });
      caps(ctx, 'EVERYDAY BILLS → SECOND BANK', 960, 190, env(t, r14 + .2, r15 - .1, .4, .3), { size: 36, col: GOLD.lit, align: 'center', spacing: .22 });
      caps(ctx, 'LOCKOUT', 960, 170, span(t, r15 - .05, r15 + .4), { size: 36, col: CYAN.body, align: 'center', spacing: .24 });
      big(ctx, [['you are protected', .7]], 960, 270, 96, span(t, tLock - .1, tLock + .5), { align: 'center' });
    } };

  // ================================================================ S316 WHERE DOES THE PLAN STOP? HACK ≠ BANKRUPTCY · A CLOCK
  const EDGE = 980, C1 = [200, 300, 640, 420], C2 = [1140, 300, 640, 420], DS = [C1[0] + 20, 770, 10, 58];
  const S316 = { id: '3.16', out: { k: 'iris', lead: .3, dur: 1.15, pushA: .5, c: [DS[0] + 29, DS[1], 30] },
    draw(ctx, t, s) {
      const r16 = s.r('3.16'), r17 = s.r('3.17'), r18 = s.r('3.18'), r19 = s.r('3.19'), r20 = s.r('3.20'), tStop = s.w('stop', 0, r16 + 1.5), tClock = s.w('clock', 0, r20 + 3);
      K.ground(ctx, t, { glow: [1400, 520, 900, .3], stars: 40, seed: 316 });
      // the plan: a lit area with a hard edge
      const pu = sineIO(span(t, s.a - .2, s.a + 1)), xe = lerp(W + 40, EDGE, pu), eg = span(t, tStop - .3, tStop + .3);
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = K.lin(ctx, xe, 0, W, 0, [[0, rgba(GOLD.base, .16)], [1, rgba(GOLD.base, .05)]]); ctx.fillRect(xe, 0, W - xe + 60, H); ctx.restore();
      ctx.fillStyle = K.lin(ctx, 0, 230, 0, 330, [[0, rgba(GOLD.lit, 0)], [1, rgba(GOLD.lit, .55 + .45 * eg)]]); ctx.fillRect(xe - 2, 230, 4, H); if (eg > 0) K.halo(ctx, xe, 520, 300, .35 * eg, GOLD.base, GOLD.core);
      caps(ctx, 'HIS PLAN', 1430, 250, span(t, s.a + .3, s.a + 1) * (1 - span(t, r17 - .3, r17)), { size: 34, col: GOLD.lit, align: 'center', spacing: .24 });
      big(ctx, 'Where does it stop?', 960, 170, 84, env(t, r16 - .05, r17 - .1, .4, .3), { align: 'center' });
      // the two cards
      const c1 = span(t, r17 - .2, r17 + .3), c2 = span(t, r17 + .1, r17 + .6);
      K.card(ctx, ...C1, c1, { title: 'HACK', draw: (c, x, y, w) => { K.ledger(c, t, { x: x + 90, y: y + 40, w: w - 180, rows: 3, rh: 56, u: 1, hi: 1, hu: span(t, r19 + .6, r19 + 1.4), head: 'YOUR ACCOUNT', name: 'TAKEN', amount: '−480.00' }); } });
      K.card(ctx, ...C2, c2, { title: 'BANKRUPTCY', draw: (c, x, y, w) => { K.temple(c, x + w / 2, y + 300, 230, { cols: 6, tall: .44, lit: .45, glow: .3, crack: span(t, r18 + .8, r18 + 1.4), t, seed: 36 }); } });
      big(ctx, [['≠', .7]], EDGE - 20, 560, 130, span(t, r17 + .3, r17 + .8), { align: 'center' });
      const g1 = span(t, r18 + 1, r18 + 1.6); if (g1 > 0) { caps(ctx, 'BANK FAILS → INSURANCE PAYS', C2[0] + C2[2] / 2, C2[1] + C2[3] + 56, g1, { size: 26, col: GOLD.lit, align: 'center', spacing: .18 }); Q.tick(ctx, C2[0] + C2[2] - 56, C2[1] + 62, 60, g1); }
      const g2 = span(t, r19 + .9, r19 + 1.6); if (g2 > 0) { caps(ctx, 'MONEY TAKEN → NO PAYOUT', C1[0] + C1[2] / 2, C1[1] + C1[3] + 56, g2 * (1 - span(t, r20 - .3, r20)), { size: 26, col: P.cream, align: 'center', spacing: .18 }); cross(ctx, C1[0] + C1[2] - 56, C1[1] + 62, 48, g2); }
      // 3.20 a strip of days starts to run under the hack card
      const du = span(t, r20 - .1, r20 + .5);
      if (du > 0) { const run = span(t, tClock - 1.2, s.b + .4);
        for (let i = 0; i < DS[2]; i++) { const x = DS[0] + i * (DS[3] + 4), on = span(run, i / DS[2], i / DS[2] + .1); ctx.save(); ctx.globalAlpha *= du; ctx.fillStyle = on > 0 ? rgba(GOLD.lit, .3 + .6 * on) : rgba(STEEL.lit, .2); ctx.fillRect(x, DS[1] - 22, DS[3], 44); ctx.restore(); }
        caps(ctx, 'ANOTHER RULE · IT RUNS ON A CLOCK', 960, 170, span(t, r20 + .2, r20 + .8), { size: 34, col: GOLD.lit, align: 'center', spacing: .22 }); }
    } };

  // ================================================================ S321 STOLEN CARD · 2 DAYS → $50 · LATER → $500 · EU €50
  const OX = 980, OY = 700, SA = 320, SG = 420, LOW = 36, HIGH = 360;
  const S321 = { id: '3.21', out: { k: 'slide', lead: .35, dur: 1.1, dir: -1 },
    draw(ctx, t, s) {
      const r21 = s.r('3.21'), r22 = s.r('3.22'), r23 = s.r('3.23'), r24 = s.r('3.24'), tCard = s.w('debit', 0, r21 + 1.6), tPay = s.w('payment', 0, r21 + 3.5);
      const t2 = s.w('two business', 0, r22 + .7), t50 = s.w('fifty', 0, r22 + 3.1), tCl = s.w('climbs', 0, r23 + 1.1), tEU = s.w('EU', 0, r24 + .2);
      K.ground(ctx, t, { glow: [700, 500, 900, .36], stars: 40, seed: 321 });
      const ch = sineIO(span(t, r22 - .4, r22 + .4)), lx = lerp(0, -170, ch);   // you and the phone move left for the chart
      ctx.save(); ctx.translate(lx, 0);
      K.du(ctx, 330, 960, 330, { pose: 'hold', dir: 1, light: 1, back: .45, look: .1 });
      const cu = span(t, tCard - .4, tCard + .1), gone = span(t, tCard + .5, tCard + 1.3);
      if (cu > 0) { if (gone < 1) K.debitCard(ctx, lerp(450, 980, sineIO(gone)), lerp(650, 300, sineIO(gone)), 170, t, { a: cu * (1 - gone), rot: -.06 + gone * .6 });
        ctx.save(); ctx.globalAlpha *= cu * span(gone, .3, 1); ctx.setLineDash([8, 8]); ctx.strokeStyle = rgba(P.cream, .7); ctx.lineWidth = 3; ctx.beginPath(); ctx.roundRect(450 - 85, 650 - 54, 170, 107, 10); ctx.stroke(); ctx.restore();
        caps(ctx, 'STOLEN', 450, 662, cu * span(gone, .4, 1), { size: 26, col: P.cream, align: 'center', spacing: .24 }); }
      const pu = span(t, r21 + .4, r21 + 1.1);
      if (pu > 0) { ctx.save(); ctx.globalAlpha *= pu; K.phone(ctx, t, { x: 770, y: 420, h: 680, rot: .04, hand: false }, (c, w, h) => {
        c.fillStyle = '#0d1538'; c.fillRect(0, 0, w, h); caps(c, 'ACCOUNT', 40, 90, 1, { size: 26, col: INK.sub, spacing: .2 });
        const rows = [['GROCERIES', '−42.10'], ['RENT', '−1,250.00'], ['PAYMENT ?', '−480.00'], ['PAYCHECK', '+2,840.00']], hl = span(t, tPay - .2, tPay + .4);
        rows.forEach(([nm, v], i) => { const y = 180 + i * 130; if (i === 2 && hl > 0) { c.fillStyle = rgba(CYAN.body, .22 * hl); c.fillRect(16, y - 50, w - 32, 104); c.strokeStyle = rgba(CYAN.body, .9 * hl); c.lineWidth = 4; c.strokeRect(16, y - 50, w - 32, 104); }
          caps(c, nm, 40, y, 1, { size: 28, col: i === 2 ? CYAN.body : P.cream, spacing: .12 }); caps(c, v, w - 40, y + 38, 1, { size: 28, col: INK.sub, align: 'right', spacing: .06 }); });
      }); ctx.restore(); }
      ctx.restore();
      caps(ctx, 'A PAYMENT YOU NEVER MADE', 1410, 470, env(t, tPay - .1, r22 - .2, .4, .35), { size: 36, col: CYAN.body, align: 'center', spacing: .2 });
      // the step chart: your maximum loss, reported within 2 business days | later
      const ax = span(t, r22 - .2, r22 + .5); if (ax <= 0) return;
      const lo = span(t, t50 - .4, t50 + .2), hi = expoOut(span(t, tCl - .3, tCl + .5));
      ctx.save(); ctx.globalAlpha *= ax;
      ctx.fillStyle = rgba(STEEL.lit, .5); ctx.fillRect(OX, OY, SA + SG, 3); ctx.fillRect(OX, OY - HIGH - 50, 3, HIGH + 50);
      const ca = span(t, t2 - .2, t2 + .3); ctx.fillStyle = rgba(GOLD.lit, .2 + .6 * ca); ctx.fillRect(OX + 6, OY + 12, SA - 12, 22);
      ctx.fillStyle = rgba(STEEL.lit, .2 + .45 * span(t, r23 - .2, r23 + .4)); ctx.fillRect(OX + SA + 6, OY + 12, SG - 12, 22);
      ctx.fillStyle = rgba(GOLD.lit, .9); ctx.fillRect(OX, OY - LOW * lo, SA, LOW * lo);
      if (hi > 0) { ctx.fillStyle = rgba(STEEL.lit, .2); ctx.fillRect(OX + SA, OY - HIGH * hi, SG, HIGH * hi); ctx.fillStyle = rgba(STEEL.lit, .9); ctx.fillRect(OX + SA, OY - HIGH * hi - 2, SG, 4); ctx.fillRect(OX + SA - 2, OY - HIGH * hi, 4, HIGH * hi - LOW); }
      ctx.restore();
      caps(ctx, 'YOUR MAXIMUM LOSS', OX, OY - HIGH - 80, ax, { size: 24, col: INK.sub, spacing: .2 });
      caps(ctx, 'REPORTED WITHIN', OX + SA / 2, OY + 76, ax * ca, { size: 22, col: GOLD.lit, align: 'center', spacing: .16 });
      caps(ctx, '2 BUSINESS DAYS', OX + SA / 2, OY + 108, ax * ca, { size: 22, col: GOLD.lit, align: 'center', spacing: .16 });
      Q.count(ctx, 50, OX + SA / 2, OY - LOW - 34, 76, span(t, t50 - .3, t50 + .3), { pre: '$' });
      if (hi > 0) { Q.count(ctx, 500, OX + SA + SG / 2, OY - HIGH * hi - 30, 80, span(t, tCl - .2, tCl + .4), { pre: '$' });
        caps(ctx, 'LATER', OX + SA + SG / 2, OY + 76, span(t, r23 - .1, r23 + .4), { size: 22, col: P.cream, align: 'center', spacing: .16 }); }
      const eu = span(t, tEU - .3, tEU + .5);
      if (eu > 0) { ctx.save(); ctx.setLineDash([14, 10]); ctx.strokeStyle = rgba(CYAN.body, .95); ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(OX, OY - LOW - 4); ctx.lineTo(lerp(OX, OX + SA + SG, sineIO(eu)), OY - LOW - 4); ctx.stroke(); ctx.restore();
        caps(ctx, 'EU · MAX €50', OX + SA + SG - 14, OY - LOW - 26, span(eu, .5, 1), { size: 30, col: CYAN.body, align: 'right', spacing: .2 }); }
    } };

  // ================================================================ S325 THE SAME SUPPLIER
  const SUP = [960, 250, 320, 120];
  const S325 = { id: '3.25', out: { k: 'slide', lead: .35, dur: 1.1, dir: 1 },
    draw(ctx, t, s) {
      const r25 = s.r('3.25'), tSup = s.w('supplier', 0, r25 + 3.8), tThree = s.w('three', 0, r25 + 1.6), lu = span(t, tThree + .2, tSup);
      K.street(ctx, t, { cam: camSt(t, s, .5), banks: [0, 1, 2].map(() => ({ lit: .55, glow: .4, door: .4 })), you: { x: 250, y: 905, h: 150, pose: 'look', look: .6 },
        after(c, geo) { geo.forEach((g, i) => { const k = sineIO(span(lu, i * .15, .6 + i * .15)); if (k <= 0) return; c.strokeStyle = rgba(STEEL.lit, .75); c.lineWidth = 3; c.beginPath(); c.moveTo(g.cx, g.yP); c.lineTo(lerp(g.cx, SUP[0] + (i - 1) * 60, k), lerp(g.yP, SUP[1] + SUP[3] / 2, k)); c.stroke(); }); } });
      caps(ctx, 'THE BIGGER LIMIT', 960, 120, env(t, r25 - .1, tThree, .4, .3), { size: 36, col: GOLD.lit, align: 'center', spacing: .24 });
      supplier(ctx, SUP[0], SUP[1], SUP[2], SUP[3], t, span(t, tSup - .9, tSup - .2));
      const su = span(t, tSup - .2, tSup + .4); if (su > 0) { Q.backing(ctx, 960, 386, 760, 110, su); caps(ctx, 'THE SAME SUPPLIER', 960, 400, su, { size: 40, col: P.cream, align: 'center', spacing: .24 }); }
    } };

  // ================================================================ S326 THE GOVERNOR OF THE BANK OF ENGLAND → clip K4b
  const BG = K.templeGeo(960, 820, 700, { cols: 8, tall: .36 }), BD = BG.door;
  const S326 = { id: '3.26', out: { k: 'portal', lead: .3, dur: 1.15, ease: sineIO, fadeFrom: .05, fadeTo: .45, win: BD },
    draw(ctx, t, s) {
      const r26 = s.r('3.26'), tGov = s.w('Governor', 0, r26 + .1), tWeak = s.w('weak', 0, r26 + 2.6);
      K.SKY(ctx); K.stars(ctx, 326, 80, t, [0, 0, W, 600], .7);
      ctx.fillStyle = K.lin(ctx, 0, 820, 0, H, [[0, '#141f5c'], [1, '#070b28']]); ctx.fillRect(-W, 820, W * 3, H);
      ctx.save(); K.zoomAt(ctx, 1 + .06 * sineIO(span(t, s.a, s.b + .3)), BD[0] + BD[2] / 2, BD[1] + BD[3] / 2);
      K.temple(ctx, 960, 820, 700, { cols: 8, tall: .36, lit: .6, glow: .55, door: span(t, tWeak - .3, s.b), t, seed: 26 });
      ctx.restore();
      caps(ctx, 'BANK OF ENGLAND', 960, 150, span(t, s.a - .1, s.a + .4), { size: 34, col: GOLD.lit, align: 'center', spacing: .26 });
      big(ctx, 'The Governor', 960, 250, 96, span(t, tGov - .2, tGov + .4), { align: 'center' });
      caps(ctx, 'HAS DESCRIBED THAT WEAK POINT', 960, 316, span(t, tWeak - .5, tWeak), { size: 28, col: P.cream, align: 'center', spacing: .22 });
    } };

  // ================================================================ S327 ONE CONTRACTOR · FOUR STATES DARK AT ONCE
  const US = K.mapFrame({ lon0: -125, lon1: -66, lat0: 24, lat1: 50 }, [300, 120, 1040, 540]);
  const ST4 = [['US-AZ', 'ARIZONA', -111.7, 34.3, 0, 40], ['US-IL', 'ILLINOIS', -89.2, 40.1, 0, 40], ['US-IA', 'IOWA', -93.5, 42.1, 0, -26], ['US-WY', 'WYOMING', -107.5, 43.0, 0, -26]].map(([id, nm, lo, la, dx, dy]) => ({ id, nm, p: US.P(lo, la), dx, dy }));
  const BOX0 = [760, 330, 400, 225], BOX1 = [680, 700, 360, 110];
  const boxAt = (t, s) => { const k = sineIO(span(t, s.a + .5, s.a + 1.6)); return BOX0.map((v, i) => lerp(v, BOX1[i], k)); };
  const S327 = { id: '3.27', out: { k: 'iris', lead: .3, dur: 1.15, pushA: .5, c: [BOX1[0] + BOX1[2] / 2, BOX1[1] + BOX1[3] / 2, 50] },
    draw(ctx, t, s) {
      const r27 = s.r('3.27'), tCon = s.w('contractor', 0, r27 + 2.8), tOff = s.w('offline', 0, r27 + 4.8), tOnce = s.w('once', 0, r27 + 7.3);
      sea(ctx); K.stars(ctx, 327, 50, t, [0, 0, W, H], .4);
      const mu = span(t, s.a + .2, s.a + 1.1), off = span(t, tOff - .15, tOff + .25), lines = span(t, tCon - .2, tCon + .8);
      ctx.save(); ctx.globalAlpha *= mu;
      K.mapDraw(ctx, US, { land: LAND, landA: .75, lw: 1.1, shapes: [
        ...K.US_STATES.map((id) => [id, mixHex(STONE.base, STONE.lit, .3), rgba(STEEL.lit, .4), 1]),
        ...ST4.map((q) => [q.id, mixHex(mixHex(STONE.base, CYAN.deep, lines * .6), '#050816', off), rgba(CYAN.body, .4 + .5 * lines), 1])] });
      ctx.restore();
      const B = boxAt(t, s), bc = [B[0] + B[2] / 2, B[1]];
      ST4.forEach((q, i) => { const k = sineIO(span(lines, i * .1, .6 + i * .1)); if (k <= 0) return; ctx.save(); ctx.strokeStyle = rgba(off > 0 ? STEEL.lit : CYAN.body, .8); ctx.lineWidth = 3; ctx.setLineDash([10, 8]); ctx.lineDashOffset = -t * 30;
        ctx.beginPath(); ctx.moveTo(bc[0], bc[1]); ctx.lineTo(lerp(bc[0], q.p[0], k), lerp(bc[1], q.p[1], k)); ctx.stroke(); ctx.restore();
        caps(ctx, q.nm, q.p[0] + q.dx, q.p[1] + q.dy, span(t, tOff, tOff + .5), { size: 22, col: P.cream, align: 'center', spacing: .16 }); });
      // the box (the clip pulled back into it)
      ctx.save(); ctx.fillStyle = '#0d1846'; ctx.beginPath(); ctx.roundRect(B[0] - 10, B[1] - 10, B[2] + 20, B[3] + 20, 12); ctx.fill(); ctx.fillStyle = '#16245e'; ctx.beginPath(); ctx.roundRect(...B, 8); ctx.fill(); ctx.strokeStyle = rgba(STEEL.lit, .6); ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
      const lu = span(t, s.a + 1.2, s.a + 1.8);
      caps(ctx, 'A SINGLE CONTRACTOR', B[0] + B[2] / 2, B[1] + 36, lu * span(t, tCon - .5, tCon), { size: 20, col: INK.sub, align: 'center', spacing: .2 });
      big(ctx, 'CGI', B[0] + B[2] / 2, B[1] + 92, 54, lu * span(t, tCon - .3, tCon + .3), { align: 'center' });
      caps(ctx, 'PAYMENT SYSTEMS', 1640, 360, span(t, tOff - .4, tOff + .1), { size: 28, col: P.cream, align: 'center', spacing: .2 });
      big(ctx, [['offline', .2]], 1640, 440, 92, span(t, tOff - .1, tOff + .4), { align: 'center' });
      caps(ctx, 'SEVERAL STATES · AT ONCE', 1640, 500, span(t, tOnce - .5, tOnce), { size: 26, col: CYAN.body, align: 'center', spacing: .2 });
    } };

  // ================================================================ S328 ✓ FAILURE · ✓ LOCKOUT · ✗ SHARED WEAK POINT
  const SB = [960, 330, 280, 100];
  const S328 = { id: '3.28', out: { k: 'iris', lead: .3, dur: 1.15, pushA: .5, c: [SB[0], SB[1], 60] },
    draw(ctx, t, s) {
      const r28 = s.r('3.28'), r29 = s.r('3.29'), tFail = s.w('failure', 0, r28 + 2.1), tLock = s.w('lockout', 0, r28 + 3.5), tShare = s.w('share', 0, r29 + 1.4);
      const sh = span(t, r29 - .2, r29 + .6), cr = span(t, tShare - .4, tShare + .3);
      K.street(ctx, t, { cam: camSt(t, s, .5), banks: [0, 1, 2].map(() => ({ lit: .6 - .2 * cr, glow: .4, door: .5 })), you: { x: 250, y: 905, h: 150, pose: 'stand', look: .3 },
        after(c, geo) { if (sh <= 0) return; geo.forEach((g, i) => { const k = sineIO(span(sh, i * .12, .6 + i * .12)); if (k <= 0) return; c.strokeStyle = rgba(cr > 0 ? CYAN.body : STEEL.lit, .8); c.lineWidth = 3; c.beginPath(); c.moveTo(g.cx, g.yP); c.lineTo(lerp(g.cx, SB[0] + (i - 1) * 50, k), lerp(g.yP, SB[1] + SB[3] / 2, k)); c.stroke(); }); } });
      supplier(ctx, SB[0], SB[1], SB[2], SB[3], t, sh, { crack: cr });
      const k1 = span(t, tFail - .3, tFail + .3) * (1 - span(t, r29 - .3, r29)), k2 = span(t, tLock - .3, tLock + .3) * (1 - span(t, r29 - .3, r29));
      const w1 = capsW('FAILURE', 40, .22), w2 = capsW('LOCKOUT', 40, .22), x0 = 960 - (w1 + w2 + 230) / 2;
      Q.tick(ctx, x0 + 24, 200, 46, k1); caps(ctx, 'FAILURE', x0 + 70, 216, k1, { size: 40, col: P.cream, spacing: .22 });
      Q.tick(ctx, x0 + 70 + w1 + 90, 200, 46, k2); caps(ctx, 'LOCKOUT', x0 + 70 + w1 + 136, 216, k2, { size: 40, col: P.cream, spacing: .22 });
      caps(ctx, 'THREE BANKS PROTECT YOU FROM', 960, 130, env(t, r28 - .1, r29 - .1, .4, .3), { size: 28, col: INK.sub, align: 'center', spacing: .2 });
      const k3 = span(t, tShare - .3, tShare + .3); if (k3 > 0) { const w3 = capsW('SHARED WEAK POINT', 40, .22); cross(ctx, 960 - w3 / 2 - 50, 200, 40, k3, CYAN.body); caps(ctx, 'SHARED WEAK POINT', 960 - w3 / 2, 216, k3, { size: 40, col: CYAN.body, spacing: .22 }); }
      caps(ctx, 'NOT FROM', 960, 130, span(t, r29 - .1, r29 + .4), { size: 28, col: INK.sub, align: 'center', spacing: .2 });
    } };
  return [S310, S311, S312, S316, S321, S325, S326, S327, S328];
}
