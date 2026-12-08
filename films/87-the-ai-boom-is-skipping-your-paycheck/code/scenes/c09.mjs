// Film 87 · c09 (B3) F.01–F.16: what you can move yourself: the power bill · the offer in hand · read your pay stub.
// S1 'F.01' HARD CUT (mid-roll 3) from the ? of c08: YOUR POWER BILL opens on the ?'s place and size · F.02 OHIO, AEP OHIO, a data centre
//    with its reservation meter: PAYS ≥ 85 % OF RESERVED POWER, USED OR NOT · F.03 (wow) the forecast: a row of planned data centres on a
//    30 GW bar, more than half vanishes: 13 GW, −57 % · F.04 the outlines fade, the bill comes back, its grid line shrinks
//    carrier: PORTAL into the bill →
// S2 'F.05' 27 STATES as a tally (+6 pending), LARGE-LOAD TARIFFS · EEI          carrier: PULL into the notice board on your street →
// S3 'F.06' your street, a data centre builds on the hill, the notice board PUBLIC COMMENT · STATE UTILITY COMMISSION · F.07 you write a
//    comment card, it flies onto the board; the power line runs back to the data centre; the bill at your door stays small
//    carrier: PORTAL into the small bill →
// S4 'F.08' the pay stub returns · F.09 it hangs at the bent arm of the K; a switcher walks from one door to the next (SWITCHERS)
//    carrier: PORTAL into the lit second door →
// S5 'F.10' three steps OFFER IN HAND → NEGOTIATE → OR GO, you climb with the offer letter · F.11 THE QUIET PAY CUT: your raise stops short
//    of prices · F.12 a dark door: NEVER WITHOUT THE OFFER · F.13 November: −6,000 jobs (small)      carrier: PORTAL into the read-out →
// S6 'F.14' your pay stub, a reading line goes down it line by line · F.15 two stubs: GROSS same, TAX smaller → TAKE-HOME up: TAX EFFECT,
//    NOT A RAISE · F.16 a budget card, RAISE crossed out                                carrier: PORTAL into the crossed-out RAISE line → c10
import * as K from '../lib/f87_kit.mjs';
import { createCanvas } from '@napi-rs/canvas';
import { QMARK } from './c08.mjs';
import { glowLine, cutPts, cam, camRect, card, board, miniStub } from '../lib/f87_b3.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, smooth, sineIO, quartIO, expoOut, back, bump, T, big, caps, GOLD, BLUE, LOSS, INK, KV, PAPER, CYAN } = K;

// a bill with value bars instead of invented amounts. rows: [label, bar 0..1, hi]; o.grid = factor for the GRID row bar
function bill(ctx, t, x, y, w, u, o = {}) {
  const rows = [['ENERGY USED', .42], ['DELIVERY', .3], ['GRID & CAPACITY', .5 * (o.grid ?? 1), o.hi ?? 0]];
  const r = K.powerBill(ctx, t, { x, y, w, u, rot: o.rot ?? -.02, rows: rows.map(([l, , hi]) => [l, '', hi ?? 0]), total: ['AMOUNT DUE', ''], a: o.a, seed: 6 });
  if (!r.rows.length || u <= 0) return r;
  ctx.save(); ctx.globalAlpha *= clamp(u * 3) * (o.a ?? 1); ctx.translate(x, r.y + r.h / 2); ctx.rotate((o.rot ?? -.02) + (1 - expoOut(clamp(u))) * .06 + K.drift(t, .003, 6)); ctx.translate(-x, -(r.y + r.h / 2));
  rows.forEach(([, v], i) => { const rr = r.rows[i]; if (!rr) return; const bw = rr.w * .32 * v / .5; ctx.fillStyle = rgba('#25306b', .55); ctx.fillRect(rr.x + rr.w - 8 - bw, rr.y + rr.h * .3, bw, rr.h * .4); });
  if (r.total) { const bw = r.total.w * .36 * (o.total ?? 1); ctx.fillStyle = LOSS.body; ctx.fillRect(r.total.x + r.total.w - 8 - bw, r.total.y + r.total.h * .28, bw, r.total.h * .44); }
  ctx.restore(); return r;
}

export default async function c09(Tm, R) {
  // ================================================================ S1 the power bill · Ohio · the meter · 30 GW → 13 GW
  const BILL0 = { x: QMARK.x, y: QMARK.y - QMARK.size * .36, w: 300 };
  const billAt = (t, s) => {   // where the bill is: on the ? → centre → corner (F.02) → back (F.04)
    const a = s.a, t2 = s.r('F.02'), t4 = s.w('never gets built'), g = expoOut(span(t, a, a + 1.5)), c = quartIO(span(t, t2 - .1, t2 + .9)), b = quartIO(span(t, t4 + .3, t4 + 1.4));
    let x = lerp(BILL0.x, 960, g), y = lerp(BILL0.y, 470, g), w = lerp(BILL0.w, 520, g);
    x = lerp(x, 1700, c); y = lerp(y, 760, c); w = lerp(w, 190, c);
    x = lerp(x, 1480, b); y = lerp(y, 520, b); w = lerp(w, 420, b); return { x, y, w, a: 1 - .35 * c * (1 - b) };
  };
  const S1 = { id: 'F.01', out: { k: 'portal', lead: .5, dur: 1.2, radius: 6, win: (t, s) => { const b = billAt(t, s); return [b.x - b.w / 2, b.y - b.w * .45, b.w, b.w * .9]; } },
    draw(ctx, t, s) {
      const a = s.a, tBi = s.w('bill'), tOh = s.w('Ohio'), tUt = s.w('utility'), tDc = s.w('data centers'), tPay = s.w('pay for most'), tRes = s.w('reserve'), tUs = s.w('used or not');
      const t3 = s.r('F.03'), tFc = s.w('forecast'), tVa = s.w('vanished'), tHalf = s.w('half'), t4 = s.r('F.04'), tNb = s.w('never gets built'), tLa = s.w('never lands');
      K.ground(ctx, t, { glow: [960, 500, 1000, .45] });
      const p2 = span(t, tOh - .3, tOh + .5) * (1 - span(t, t3 - .2, t3 + .5));    // Ohio + meter phase
      const p3 = span(t, t3 - .3, t3 + .4);                                           // forecast phase
      // --- the Ohio map and the utility
      if (p2 > 0) {
        const pr = K.mapShape(ctx, t, 'ohio', 470, 440, 400, { u: span(t, tOh - .3, tOh + .9), a: p2, glow: .5 * span(t, tOh, tOh + 1) });
        const [cx, cy] = pr(-82.99, 39.96); ctx.save(); ctx.globalAlpha *= p2; K.pin(ctx, t, cx, cy, span(t, tUt - .2, tUt + .5), 'AEP OHIO', { size: 22 }); ctx.restore();
        caps(ctx, 'OHIO', 300, 220, span(t, tOh - .1, tOh + .4) * p2, { size: 24, col: P.cream });
      }
      // --- the data centre(s): one with its meter (F.02) → the first of the forecast row (F.03) → the row loses its outlines (F.04)
      const N = 10, x0 = 300, dxs = 142, row = quartIO(span(t, t3 - .2, t3 + 1)), van = expoOut(span(t, tVa - .3, tVa + .9)), gone = span(t, tNb - .1, tNb + .9);
      const dc0 = { x: lerp(1250, x0, row), y: lerp(700, 560, row), w: lerp(440, 136, row) };
      const du0 = span(t, tDc - .3, tDc + .5);
      if (du0 > 0) K.dataCenter(ctx, t, dc0.x, dc0.y, dc0.w, { a: du0, build: 1, lit: 1, seed: 11, fans: row < .5 ? 1 : 0 });
      const cut = 4;                                    // 13 of 30 GW ≈ the first 4 of 10 data centres stay (4.3)
      for (let i = 1; i < N; i++) {
        const u = span(t, t3 + .1 + i * .07, t3 + .6 + i * .07); if (u <= 0) continue; const x = x0 + i * dxs, vanished = i >= cut;
        if (!vanished) { K.dataCenter(ctx, t, x, 560 + (1 - expoOut(u)) * 30, 136, { a: u, build: 1, lit: 1, seed: 11 + i, fans: 0, halo: 0 }); continue; }
        const al = u * (1 - .55 * van) * (1 - gone); if (al <= 0) continue;
        if (van < .5) K.dataCenter(ctx, t, x, 560 + (1 - expoOut(u)) * 30, 136, { a: al * (1 - van * 2), build: 1, lit: 1, seed: 11 + i, fans: 0, halo: 0 });
        ctx.save(); ctx.globalAlpha *= al * span(van, .2, .6); ctx.strokeStyle = rgba(INK.sub, .7); ctx.setLineDash([6, 6]); ctx.lineWidth = 2; ctx.strokeRect(x - 68, 560 - 35, 136, 35); ctx.restore();
      }
      // --- the reservation meter over the data centre (F.02)
      const mu = span(t, tRes - .6, tRes) * (1 - span(t, t3 - .3, t3 + .2));
      if (mu > 0) {
        const mx = 1000, my = 330, mw = 500, used = lerp(.72, .22, expoOut(span(t, tUs - .1, tUs + .8))), pay = expoOut(span(t, tPay - .1, tPay + .7)) * .85;
        ctx.save(); ctx.globalAlpha *= mu;
        caps(ctx, 'POWER RESERVED BY THE DATA CENTER', mx, my - 22, 1, { size: 20 });
        ctx.strokeStyle = rgba(P.cream, .7); ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(mx, my, mw, 44, 8); ctx.stroke();
        ctx.fillStyle = K.lin(ctx, mx, 0, mx + mw * pay, 0, [[0, GOLD.deep], [1, GOLD.base]]); if (pay > 0) { ctx.beginPath(); ctx.roundRect(mx + 4, my + 4, (mw - 8) * pay, 36, 6); ctx.fill(); }
        ctx.fillStyle = CYAN.body; ctx.globalAlpha *= span(t, tRes - .3, tRes + .3); ctx.beginPath(); ctx.roundRect(mx, my + 62, mw * used, 14, 7); ctx.fill(); ctx.restore();
        caps(ctx, 'USED', mx + mw * used + 14, my + 76, mu * span(t, tRes - .3, tRes + .3), { size: 18, col: CYAN.body });
        if (pay > 0) { const xx = mx + mw * .85; ctx.save(); ctx.globalAlpha *= mu; ctx.fillStyle = GOLD.lit; ctx.fillRect(xx, my - 8, 3, 60); ctx.restore(); big(ctx, [['pays ≥ 85 %', .9]], mx + mw + 24, my + 38, 54, span(t, tPay, tPay + .5) * mu); }
        caps(ctx, 'USED OR NOT', mx + mw + 28, my + 80, span(t, tUs - .1, tUs + .4) * mu, { size: 21, col: GOLD.lit });
        K.source(ctx, 'AEP OHIO DATA CENTER TARIFF · APPROVED BY PUCO, JULY 2025 · MIN. 85 % OF RESERVED POWER, UP TO 12 YEARS', mu * span(t, tPay, tPay + .6));
      }
      // --- the forecast bar under the row (F.03): 30 GW → 13 GW, −57 %
      if (p3 > 0) {
        const bx = x0 - 70, bw = (N - .5) * dxs + 20, by = 600, k13 = 13 / 30, bu = expoOut(span(t, t3 - .1, t3 + 1.1)), cur = bw * lerp(1, k13, van);
        ctx.save(); ctx.globalAlpha *= p3;
        ctx.strokeStyle = rgba(INK.sub, .55 * van); ctx.setLineDash([8, 8]); ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(bx, by, bw, 50, 6); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = K.lin(ctx, bx, 0, bx + bw, 0, [[0, CYAN.deep], [1, CYAN.body]]); ctx.beginPath(); ctx.roundRect(bx, by, Math.max(4, cur * bu), 50, 6); ctx.fill(); K.halo(ctx, bx + cur * bu, by + 25, 80, .4, CYAN.body, CYAN.core);
        ctx.restore();
        caps(ctx, 'DATA CENTER DEMAND AEP OHIO HAD FORECAST', bx, by + 94, span(t, tFc - .3, tFc + .3) * p3, { size: 20 });
        const nx = bx + cur * bu + 30, gu = span(t, t3 + .2, t3 + .9) * (1 - span(t, tNb + 1.2, tNb + 1.8));
        if (van > 0) K.counter(ctx, t, { x: nx, y: by + 42, from: 30, to: 13, u: van, size: 64, suffix: ' GW', warm: .2 });
        else big(ctx, '30 GW', bx + bw + 24, by + 42, 64, gu, { col: CYAN.core });
        const st = span(t, tVa + .2, tVa + .5); if (st > 0) K.stamp(ctx, '−57 %', bx + bw * .7, by - 170, st, { col: GOLD.lit, size: 64, rot: -.08, off: span(t, tNb - .1, tNb + .5) });
        caps(ctx, 'MORE THAN HALF VANISHED', bx + bw * .6, by + 94, span(t, tHalf, tHalf + .5) * (1 - gone), { size: 20, col: GOLD.lit });
        K.source(ctx, 'AEP OHIO · REQUESTED DATA CENTER LOAD BEFORE VS. AFTER THE 2025 TARIFF: ~30 GW → 13 GW (−57 %)', span(t, tVa, tVa + .6) * p3);
      }
      // --- the bill (on top): F.01 big, F.02 waits small in the corner, F.04 comes back, its grid line shrinks
      const b = billAt(t, s), hi = span(t, tBi - .1, tBi + .4) * (1 - span(t, tOh - .2, tOh + .2)) + span(t, tLa - .3, tLa + .2);
      bill(ctx, t, b.x, b.y, b.w, 1, { a: b.a, hi: clamp(hi), grid: lerp(1, .18, expoOut(span(t, tLa - .1, tLa + .9))), total: lerp(1, .72, expoOut(span(t, tLa + .1, tLa + 1))) });
      caps(ctx, 'YOUR POWER BILL', b.x - b.w / 2, b.y - b.w * .52, span(t, a + .4, a + 1) * (1 - span(t, tOh - .3, tOh)) + span(t, tLa - .2, tLa + .3), { size: 20, col: P.cream });
    } };

  // ================================================================ S2 27 states
  const BOARD = { x: 400, y: 760 };
  const S2 = { id: 'F.05', out: { k: 'pull', lead: .55, dur: 1.3, radius: 4, win: [BOARD.x - 150, BOARD.y - 340 + 20, 300, 168.75] },   // 16:9 inside the notice
    draw(ctx, t, s) {
      const a = s.a, tTw = s.w('twenty'), tSt = s.w('states'), tSp = s.w('special rates'), tBg = s.w('biggest');
      K.ground(ctx, t, { glow: [960, 480, 950, .45] });
      ctx.save(); cam(ctx, 960, 480, 1 + .04 * sineIO(span(t, a, s.b + 1)));
      const tu = span(t, tTw - .2, tSp + .6);
      K.counter(ctx, t, { x: 470, y: 560, from: 0, to: 27, u: tu, size: 230, align: 'right', warm: .9 });
      caps(ctx, 'STATES', 480, 560, span(t, tSt - .1, tSt + .4), { size: 30, col: P.cream });
      K.tally(ctx, t, { x: 700, y: 560, n: 33, u: span(t, tSp, tBg + .4), h: 96, col: rgba(INK.sub, .35) });
      K.tally(ctx, t, { x: 700, y: 560, n: 27, u: tu, h: 96, col: GOLD.base });
      caps(ctx, '+ 6 PENDING', 1530, 440, span(t, tBg - .1, tBg + .4), { size: 20 });
      caps(ctx, 'SPECIAL RATES FOR THEIR BIGGEST POWER USERS', 480, 640, span(t, tSp - .1, tSp + .4), { size: 22, col: GOLD.lit });
      caps(ctx, 'LARGE-LOAD TARIFFS, APPROVED', 480, 676, span(t, tSp + .2, tSp + .7), { size: 20 });
      ctx.restore();
      K.source(ctx, 'EDISON ELECTRIC INSTITUTE (EEI) · NOV 2026 · 27 STATES APPROVED, 6 PENDING', span(t, tSt, tSt + .6));
    } };

  // ================================================================ S3 your street · the data centre on the hill · PUBLIC COMMENT · your card
  // layout computed once (scratch canvas at init, never per frame): your mailbox on the street, the small bill there
  const scratch = createCanvas(16, 16).getContext('2d');
  const ST3 = { y: 760, x0: -60, n: 7, seed: 23, you: 2, sky: 0 };
  const MB = (() => { const h = K.street(scratch, 0, ST3).houses[2]; return h.mail || [h.x + h.w + 18, 708]; })();
  const MINI = (() => { const r = bill(scratch, 1000, MB[0] + 70, MB[1] - 130, 120, 1, { grid: .18, total: .6 }); return [r.x, r.y, r.w, r.h]; })();
  const camZ3 = (t, s) => 1 + .05 * sineIO(span(t, s.a + 1.4, s.b + 1));
  const S3 = { id: 'F.06', out: { k: 'portal', lead: .5, dur: 1.2, radius: 4, win: (t, s) => { const z = camZ3(t, s), r = MINI; return [960 + (r[0] - 960) * z, 560 + (r[1] - 560) * z, r[2] * z, r[3] * z]; } },
    draw(ctx, t, s) { drawStreet(ctx, t, s); } };
  function drawStreet(ctx, t, s) {
    const a = s.a, tCo = s.w('coming'), tRe = s.w('regulators'), tPc = s.w('public comment'), tAd = s.w('Add your voice'), tVo = s.w('voice'), tBo = s.w('build-out'), tBi = s.w('bill');
    ctx.save(); const z = camZ3(t, s); cam(ctx, 960, 560, z);
    // sky + the hill with the data centre + the power line down to the street
    ctx.fillStyle = K.lin(ctx, 0, 0, 0, 760, [[0, P.night0], [1, P.ind1]]); ctx.fillRect(-W, -H, W * 3, 760 + H);
    K.stars(ctx, 31, 60, t, [0, 0, W, 420], .5);
    ctx.fillStyle = mixHex(P.night1, P.ind1, .5); ctx.beginPath(); ctx.ellipse(1520, 600, 560, 190, 0, Math.PI, 0); ctx.fill();
    const bu = span(t, tCo - .4, tCo + 1.6);
    K.dataCenter(ctx, t, 1520, 440, 440, { build: bu, lit: span(bu, .7, 1), seed: 21, a: span(t, a - .2, a + .4) });
    const flow = span(t, tCo + .5, tCo + 1.2), back = span(t, tBo - .2, tBo + .4);
    K.powerLine(ctx, t, [[1250, 470, 120], [1000, 560, 120], [1640, 560, 120]].slice(0, 2), { flow: flow, dir: back > .5 ? -1 : 1, a: span(t, tCo, tCo + .8) });
    const st = K.street(ctx, t, { ...ST3, lit: (i) => (i === 2 ? .9 : [0, .6, 0, 0, .7, 0, .5][i] ?? 0) });
    // the notice board, glows on "public comment" and when your card lands
    const land = span(t, tVo + .5, tVo + .8);
    const br = board(ctx, t, BOARD.x, BOARD.y, 1, { glow: span(t, tPc - .3, tPc + .4) * (1 - span(t, tPc + 1.4, tPc + 2.2)) + bump(t, tVo + .5, 1.1) });
    caps(ctx, 'YOUR STATE’S UTILITY REGULATORS', BOARD.x - 150, BOARD.y - 380, span(t, tRe - .2, tRe + .4) * (1 - span(t, tAd - .4, tAd)), { size: 19, col: P.cream });
    // you: next to the board, write the card (F.07), it flies onto the board
    const ux = 600, yu = span(t, a + .2, a + .8);
    const hands = (() => { ctx.save(); ctx.globalAlpha *= yu; const h = K.du(ctx, ux, 760, 130, { pose: t > tAd - .3 && t < tVo + .4 ? 'hold' : 'look', dir: -1, look: .5 }); ctx.restore(); return h; })();
    const cu = span(t, tAd - .3, tAd + .2), fl = sineIO(span(t, tVo - .05, tVo + .6));
    if (cu > 0) {
      const hx = hands.R[0], hy = hands.R[1], tx = br[0] + 210, ty = br[1] + 150, x = lerp(hx - 20, tx, fl), y = lerp(hy - 18, ty, fl) - 160 * Math.sin(Math.PI * fl);
      card(ctx, t, x, y, lerp(70, 90, fl), lerp(46, 58, fl), fl > .9 ? '✓' : '', cu, { rot: lerp(.1, -.08, fl), size: 20, glow: bump(t, tVo + .5, .9) });
      caps(ctx, 'YOUR COMMENT', x + 50, y - 40, cu * (1 - span(fl, .2, .5)), { size: 18, col: P.cream });
    }
    // the small bill at your door stays small
    const mb = MB;
    const bl = span(t, tBo - .5, tBo + .3);
    if (bl > 0) { bill(ctx, t, mb[0] + 70, mb[1] - 130, 120, bl, { grid: .18, total: .6 }); caps(ctx, 'YOUR BILL', mb[0] + 10, mb[1] - 220, span(t, tBi - .2, tBi + .3), { size: 18, col: P.cream }); }
    ctx.restore();
  }

  // ================================================================ S4 the pay stub returns · the bend · a switcher
  const KV4 = { ...KV.upright, hy: 520, x: .95 };
  const D2 = { x: 1660, y: 760, h: 230 };
  const S4 = { id: 'F.08', out: { k: 'portal', lead: .5, dur: 1.2, radius: 4, win: [D2.x - D2.h * .24, D2.y - D2.h, D2.h * .48, D2.h] },
    draw(ctx, t, s) {
      const a = s.a, tPc = s.w('paycheck'), t9 = s.r('F.09'), tBe = s.w('bend'), tLi = s.w('likely'), tSw = s.w('switched');
      K.ground(ctx, t, { glow: [900, 520, 950, .45] });
      const ku = span(t, t9 - .4, t9 + .6), k = ku > 0 ? K.kLetter(ctx, t, { view: KV4, geom: { climb: .12, slide: .12, bend: .75 * back(span(t, t9 - .2, t9 + .9)) }, warm: .55 * span(t, t9, t9 + 1), fork: .35, a: ku }) : null;
      // the stub: big in the centre (F.08), then it flies to the end of the bent lower arm
      const fly = quartIO(span(t, t9 - .3, t9 + 1)), end = k ? k.low(1) : [1100, 800];
      const sx = lerp(960, end[0] + 10, fly), sy = lerp(470, end[1] + 40, fly), sw = lerp(560, 150, fly);
      if (fly < .97) K.payStub(ctx, t, { x: sx, y: sy, w: sw, u: span(t, a - .2, a + .8), sub: 'YOUR PAYCHECK', rows: [['HOURS', '40.00'], ['GROSS PAY', '$1,232.00'], ['TAXES', '−$188.20']], total: ['NET PAY', '$1,043.80'], rot: -.025, a: 1 - span(fly, .85, .97) });
      if (fly > .85 && k) miniStub(ctx, t, end[0] + 10, end[1] + 40, 150, { a: span(fly, .85, 1), glow: .5 * bump(t, tBe, 1.2) });
      caps(ctx, 'YOUR PAYCHECK', 960 - 270, 470 - 230, span(t, tPc - .2, tPc + .3) * (1 - span(t, t9 - .4, t9)), { size: 21, col: P.cream });
      if (k) { const p = k.low(.62); K.halo(ctx, p[0], p[1], 170, .45 * bump(t, tBe - .1, 1.4) + .1 * ku, GOLD.base, GOLD.core); caps(ctx, 'THE BEND · 2026', p[0] + 60, p[1] + 90, span(t, tBe, tBe + .5), { size: 20, col: GOLD.lit }); }
      // two doors on the right: a switcher leaves one and walks into the next (warmer)
      const du = span(t, tLi - .4, tLi + .3);
      if (du > 0) {
        const D1 = { x: 1300 };
        K.door(ctx, t, D1.x, D2.y, D2.h, { open: span(t, tLi, tLi + .5) * (1 - span(t, tSw + .6, tSw + 1.2)), cool: true, a: du });
        K.door(ctx, t, D2.x, D2.y, D2.h, { open: span(t, tSw - .3, tSw + .4), a: du });
        const w = span(t, tLi + .3, tSw + .9), x = lerp(D1.x, D2.x - 20, sineIO(w));
        if (w > 0 && w < 1) { ctx.save(); ctx.globalAlpha *= span(w, 0, .12) * (1 - span(w, .9, 1)); K.person(ctx, x, D2.y, 120, { pose: 'walk', walk: x / 24, dir: 1 }); ctx.restore(); }
        caps(ctx, 'SWITCHERS', (D1.x + D2.x) / 2, D2.y - D2.h - 50, span(t, tSw - .1, tSw + .4), { size: 22, col: GOLD.lit, align: 'center' });
        caps(ctx, 'LIKELY PART OF THE BEND', (D1.x + D2.x) / 2, D2.y - D2.h - 20, span(t, tSw + .2, tSw + .7), { size: 18, align: 'center' });
        K.source(ctx, 'BANK OF AMERICA INSTITUTE · JUL–AUG 2026: JOB SWITCHING “MAY BE CONTRIBUTING” TO FASTER PAY GROWTH AT THE BOTTOM', span(t, tSw, tSw + .6));
      }
    } };

  // ================================================================ S5 offer in hand → negotiate → or go · the quiet pay cut · never without · November
  const RO = [1270, 250, 460, 250];   // the November read-out (carrier into the pay stub)
  const S5 = { id: 'F.10', out: { k: 'portal', lead: .5, dur: 1.2, radius: 14, win: (t, s) => { const e = sineIO(span(t, s.a, s.b)), l = t - s.a; return camRect(RO, 960, 560, 1 + .045 * e + .006 * l, -20 * e - 4 * l, 0); } },
    draw(ctx, t, s) {
      const a = s.a, tOf = s.w('offer in hand'), tNe = s.w('negotiate'), tGo = s.w('or go'), t11 = s.r('F.11'), tQu = s.w('quiet pay cut'), tSm = s.w('too small'), t12 = s.r('F.12'), tNv = s.w('never quit'), tWo = s.w('without that offer'), t13 = s.r('F.13'), tNo = s.w('November'), tLo = s.w('lost jobs');
      K.ground(ctx, t, { glow: [960, 520, 1000, .45] });
      ctx.save(); cam(ctx, 960, 560, 1 + .045 * sineIO(span(t, a, s.b)) + .006 * (t - a), -20 * sineIO(span(t, a, s.b)) - 4 * (t - a), 0);
      const ph1 = 1 - span(t, t11 - .3, t11 + .3), ph2 = span(t, t11 - .1, t11 + .5) * (1 - span(t, t12 - .3, t12 + .2)), ph3 = span(t, t12 - .2, t12 + .5);
      // --- three steps
      const ST = [[520, 700, tOf, 'OFFER IN HAND'], [960, 600, tNe, 'NEGOTIATE'], [1400, 500, tGo, 'OR GO']];
      if (ph1 > 0) {
        ctx.save(); ctx.globalAlpha *= ph1;
        ST.forEach(([x, y, tw, l], i) => {
          const u = expoOut(span(t, a + i * .12, a + .7 + i * .12)), lit = span(t, tw - .15, tw + .3);
          ctx.fillStyle = mixHex('#1f2a66', GOLD.base, .7 * lit); ctx.beginPath(); ctx.roundRect(x - 170, y + (1 - u) * 40, 340, 26, 8); ctx.fill();
          ctx.fillStyle = rgba('#0b1236', .8); ctx.fillRect(x - 160, y + 26 + (1 - u) * 40, 320, 18);
          if (lit > 0) K.halo(ctx, x, y + 10, 200, .3 * lit, GOLD.base, P.core1);
          caps(ctx, l, x, y + 80, lit, { size: 22, col: GOLD.lit, align: 'center' });
          if (i < 2) caps(ctx, '→', x + 205, y - 20, lit, { size: 26, col: GOLD.lit, align: 'center' });
        });
        K.door(ctx, t, 1680, 500, 210, { open: span(t, tGo - .1, tGo + .6) });
        // you climb the steps with the offer letter in your hand
        const st = span(t, tNe - .5, tNe + .1) + span(t, tGo - .5, tGo + .1), i0 = Math.min(1, Math.floor(st)), f = sineIO(st - i0);
        const [xa, ya] = ST[Math.min(2, i0)], [xb, yb] = ST[Math.min(2, i0 + 1)];
        const yx = lerp(xa, xb, f) - 40, yy = lerp(ya, yb, f) - 120 * Math.sin(Math.PI * f), yu = span(t, a + .3, a + .9);
        ctx.save(); ctx.globalAlpha *= yu; const hd = K.du(ctx, yx, yy, 120, { pose: 'hold', dir: 1 }); ctx.restore();
        const lu = span(t, tOf - .2, tOf + .3); if (lu > 0) { ctx.save(); ctx.globalAlpha *= yu; ctx.translate(hd.R[0] + 6, hd.R[1] - 22); ctx.rotate(-.12); ctx.fillStyle = PAPER.lit; ctx.fillRect(-16, -22, 34, 44); ctx.fillStyle = rgba(PAPER.ink, .5); ctx.fillRect(-10, -12, 22, 3); ctx.fillRect(-10, -4, 16, 3); K.halo(ctx, 0, 0, 60, .4 * lu, GOLD.base, GOLD.core); ctx.restore(); caps(ctx, 'THE OFFER', hd.R[0] + 30, hd.R[1] - 60, lu * (1 - span(t, tNe - .4, tNe)), { size: 18, col: GOLD.lit }); }
        ctx.restore();
      }
      // --- F.11 the quiet pay cut: your raise stops short of prices (no numbers: a picture of the rule)
      if (ph2 > 0) {
        ctx.save(); ctx.globalAlpha *= ph2;
        const ru = span(t, t11 + .1, t11 + 1.2), grow = lerp(0, .32, expoOut(span(t, tSm - .6, tSm + .2))) + .04 * bump(t, tSm + .1, .8);
        K.bars(ctx, t, { x: 420, y: 380, w: 1000, h: 56, gap: 100, max: 1, rows: [{ label: 'PRICES', v: .62, col: LOSS.hot, u: ru }, { label: 'YOUR RAISE', v: Math.max(.01, grow + .1 * expoOut(ru)), col: BLUE.lit, u: ru }] });
        const qu = span(t, tQu - .2, tQu + .4);
        if (qu > 0) { ctx.save(); ctx.strokeStyle = rgba(P.cream, .7 * qu); ctx.lineWidth = 2; ctx.setLineDash([6, 8]); const x1 = 420 + 1000 * .42, x2 = 420 + 1000 * .62; ctx.beginPath(); ctx.moveTo(x1, 536 + 28); ctx.lineTo(x2, 536 + 28); ctx.stroke(); ctx.restore(); big(ctx, [['The quiet ', 0], ['pay cut', .9]], 420 + 1000 * .42 + 40, 700, 64, qu); }
        caps(ctx, 'A RAISE TOO SMALL TO KEEP UP', 420, 760, span(t, tSm - .1, tSm + .4), { size: 20 });
        ctx.restore();
      }
      // --- F.12 the dark door · F.13 November
      if (ph3 > 0) {
        ctx.save(); ctx.globalAlpha *= ph3;
        K.door(ctx, t, 760, 760, 300, { open: .06 * bump(t, tNv, 1.2) });
        K.du(ctx, 540, 760, 130, { pose: 'look', dir: 1, look: .3 });
        caps(ctx, 'NEVER WITHOUT THE OFFER', 760, 400, span(t, tWo - .2, tWo + .4), { size: 24, col: P.cream, align: 'center' });
        ctx.restore();
        const nu = expoOut(span(t, tNo - .3, tNo + .5));
        if (nu > 0) {
          const [x, y, w, h] = RO; ctx.save(); ctx.globalAlpha *= nu; ctx.translate(0, (1 - nu) * 30);
          ctx.fillStyle = rgba('#131c48', .92); ctx.beginPath(); ctx.roundRect(x, y, w, h, 14); ctx.fill(); ctx.strokeStyle = rgba(LOSS.hot, .5); ctx.lineWidth = 2; ctx.stroke();
          caps(ctx, 'NOVEMBER 2026 · JOBS', x + 30, y + 46, 1, { size: 20 });
          ctx.fillStyle = rgba(INK.sub, .5); ctx.fillRect(x + 30, y + 92, w - 60, 2);
          const bu = expoOut(span(t, tLo - .2, tLo + .5)); ctx.fillStyle = LOSS.body; ctx.fillRect(x + 50, y + 94, 60, 40 * bu); K.halo(ctx, x + 80, y + 120, 60, .4 * bu, LOSS.body, LOSS.hot);
          big(ctx, [['−6,000', 0]], x + 140, y + 160, 72, span(t, tLo - .1, tLo + .4), { col: LOSS.hot });
          caps(ctx, 'PRELIMINARY', x + 144, y + 204, span(t, tLo + .1, tLo + .5), { size: 18 });
          ctx.restore();
          K.source(ctx, 'BLS EMPLOYMENT SITUATION · NOVEMBER 2026 · PRELIMINARY · STAND 4 DEC 2026', nu);
        }
      }
      ctx.restore();
    } };

  // ================================================================ S6 read your pay stub · tax effect · the budget
  const GROSS = '$1,232.00';
  const BUDGET = { x: 960, y: 470, w: 520, head: 'BUDGET', sub: 'NEXT MONTH', perf: false, seed: 4 }, BROWS = ['RENT', 'FOOD', 'SAVINGS', 'RAISE'];
  const RAISE_ROW = (() => { const rr = K.paper(createCanvas(16, 16).getContext('2d'), 0, { ...BUDGET, u: 1, rows: BROWS.map((l) => [l, '']) }).rows[3]; return [rr.x, rr.y, rr.w, rr.h]; })();
  const S6 = { id: 'F.14', out: { k: 'iris', lead: .6, dur: 1.4, c: [RAISE_ROW[0] + RAISE_ROW[2], RAISE_ROW[1] + RAISE_ROW[3] / 2, 14] },   // the end of the strike line opens the night
    draw(ctx, t, s) {
      const a = s.a, tLn = s.w('line by line'), t15 = s.r('F.15'), tTh = s.w('take-home'), tLe = s.w('less tax'), tEf = s.w('tax effect'), tNr = s.w('not a raise'), t16 = s.r('F.16'), tPl = s.w('planning'), tNe = s.w('never got'), tRa = s.w('raise', 1);
      K.ground(ctx, t, { glow: [960, 500, 1000, .45] });
      const two = quartIO(span(t, t15 - .2, t15 + 1)), out = quartIO(span(t, t16 - .2, t16 + .8));
      // reading line: row by row on "line by line"
      const rd = span(t, tLn - .5, tLn + 1.1), rowHi = (i) => bump(rd * 4.2, i, 1.25) * (1 - two);
      const L = K.payStub(ctx, t, { x: lerp(960, 560, two), y: 480 + out * 700, w: lerp(600, 480, two), u: span(t, a - .3, a + .7), sub: two > .5 ? 'EXAMPLE · LAST YEAR' : 'YOUR NEXT PAY STUB', rows: [['HOURS', '40.00', rowHi(0)], ['GROSS PAY', GROSS, rowHi(1) + span(t, tTh, tTh + .4) * two], ['TAXES', '−$188.20', rowHi(2)]], total: ['TAKE-HOME', '$1,043.80', rowHi(3)], rot: -.02, a: 1 - span(out, .5, 1) });
      if (rd > 0 && rd < 1 && L.rows.length) { const y = lerp(L.rows[0].y - 10, (L.total || L.rows[2]).y + 60, rd); ctx.fillStyle = rgba(GOLD.lit, .9); ctx.fillRect(L.x + 10, y, L.w - 20, 3); K.halo(ctx, L.x + L.w / 2, y, 200, .3, GOLD.base, GOLD.core); }
      if (two > 0) {
        const R2 = K.payStub(ctx, t, { x: 1360, y: 480 + out * 700, w: 480, u: span(t, t15 - .1, t15 + .8), sub: 'EXAMPLE · THIS YEAR', rows: [['HOURS', '40.00'], ['GROSS PAY', GROSS, span(t, tTh, tTh + .4)], ['TAXES', '−$158.20', span(t, tLe - .1, tLe + .4)]], total: ['TAKE-HOME', '$1,073.80', span(t, tTh - .1, tTh + .3)], rot: .015, a: 1 - span(out, .5, 1), seed: 8 });
        const sa = 1 - span(out, .2, .5);
        caps(ctx, '= SAME GROSS', 960, (R2.rows[1]?.y ?? 500) + 30, span(t, tTh + .3, tTh + .8) * sa, { size: 20, col: P.cream, align: 'center' });
        caps(ctx, '↓ LESS TAX', 960, (R2.rows[2]?.y ?? 560) + 30, span(t, tLe, tLe + .5) * sa, { size: 20, col: P.cream, align: 'center' });
        caps(ctx, '↑ TAKE-HOME', 960, (R2.total?.y ?? 620) + 30, span(t, tLe + .5, tLe + 1) * sa, { size: 20, col: GOLD.lit, align: 'center' });
        K.stamp(ctx, 'TAX EFFECT · NOT A RAISE', 960, 196, span(t, tEf - .1, tEf + .3), { col: GOLD.lit, size: 46, rot: -.05, off: span(out, 0, .5) });
      }
      // F.16 the budget card: RAISE crossed out
      const bu = span(t, t16 + .1, t16 + 1);
      if (bu > 0) {
        const B = K.paper(ctx, t, { ...BUDGET, u: bu, rows: BROWS.map((l, i) => [l, '', i === 3 ? span(t, tPl - .1, tPl + .4) : 0]) });
        const rr = B.rows[3]; if (rr) {
          const cu = expoOut(span(t, tNe - .25, tNe + .3)); if (cu > 0) { ctx.save(); ctx.strokeStyle = LOSS.body; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(rr.x, rr.y + rr.h * .55); ctx.lineTo(rr.x + rr.w * cu, rr.y + rr.h * .45); ctx.stroke(); ctx.restore(); }
          caps(ctx, 'A RAISE YOU NEVER GOT', rr.x + rr.w + 40, rr.y + rr.h * .7, span(t, tNe, tNe + .5), { size: 20, col: LOSS.hot });
        }
      }
    } };
  return [S1, S2, S3, S4, S5, S6];
}
