// Film 87 · c03 WHERE IT GOES (A.12–A.23, B1). docs/shots.md rows; helpers in lib/f87_b1.mjs.
// S1 'A.12' starts on streamSeam (c02's last frame, a plain cut on the identical picture): the stream runs on and FORKS, ? at the fork; the
//    branch to the paychecks stays an empty dashed line (A.12) · the gold branch feeds a chip, a server rack, a data centre at its end,
//    INFORMATION-PROCESSING EQUIPMENT +42 % (A.13) · the K of light builds around the fork: the gold branch IS the upper arm, owners on
//    the data centre, THE UPPER ARM (A.14) · the K moves aside, a sealed contract glides in, name hidden: ONE CHIPMAKER, the seal lands on
//    "writing" (A.15)                                                                    carrier: PORTAL into the data centre on the upper arm →
// S2 'A.16' the night desert, that data centre big, a few cars in the lot: JOBS?               carrier: PULL (the desert shrinks into the RENO pin) →
// S3 'A.17' USA → Nevada lights, pin RENO, the filing (NEVADA GOED · VANTAGE NV11 · 2024) · 4,242 dots fill the ground: CONSTRUCTION JOBS
//    SUPPORTED (A.18) · the crowd walks off, 73 stay and gather: 73 PERMANENT (A.19, wow)    carrier: PULL (the Reno picture shrinks into
//    the distant data centre on your street) →
// S4 'A.20' YOUR STREET at night (one ground), the data centre on the far left, a power line runs to your house, the envelope drops into
//    your mailbox: THE BILL                                                              carrier: PORTAL into the envelope →
// S5 'A.21' the bill opens: CAPACITY; PJM, America's largest grid, plants on STANDBY (A.21) · the capacity cost as a block, data centres
//    46 % of $63.6 BN (A.22) · a state rule lands on the bill, 27 STATES as a tally (A.23)    carrier: PORTAL into the rule paper (→ c04) →
import { createCanvas } from '@napi-rs/canvas';
import * as K from '../lib/f87_kit.mjs';
import { glowLine, stream, streamPts, streamSeam, STREAM_SEAM, mixPts, plant , kLetterA } from '../lib/f87_b1.mjs';
const { W, H, P, rgba, clamp, lerp, span, sineIO, quartIO, expoOut, expoIn, back, bump, big, caps, GOLD, BLUE, CYAN, PAPER, INK, prng } = K;

// ---- the K that grows around the fork of the stream (S1)
const V3 = { ...K.KV.upright, hy: 520, f: 1250, x: .55, su: 1.7 };
const G3 = { climb: .12, slide: .12 };
const K3 = (() => { const Pj = K.kProj(V3), g = K.kGeom(G3), at = (pts, f) => { const n = (pts.length - 1) * f, i = Math.min(pts.length - 2, Math.floor(n)), q = n - i; return Pj(lerp(pts[i][0], pts[i + 1][0], q), lerp(pts[i][1], pts[i + 1][1], q)); }; return { F: Pj(0, 0), up: (f) => at(g.upper, f), low: (f) => at(g.lower, f) }; })();
// the stream after the fork: straight in from the left to the fork, then along the upper arm (61 points, like streamPts)
const FORKED = (() => { const o = []; for (let i = 0; i <= 30; i++) { const x = lerp(-90, K3.F[0], i / 30); o.push([x, K3.F[1] + 8 * Math.sin(x * .006 + 1.1) * (1 - i / 30)]); } for (let i = 1; i <= 30; i++) { const p = K3.up(i / 30); o.push([p[0], p[1]]); } return o; })();
const LOWB = Array.from({ length: 21 }, (_, i) => K3.low(i / 20).slice(0, 2));
const DC = { f: .97, w: 260 };
// ---- the Reno map (S3)
const MAP = { x: 760, y: 430, w: 980 }, PR = K.geoProj('usa', MAP.x, MAP.y, MAP.w), RENOXY = PR(...K.RENO);
const N = 4242, COLS = 101, GAP = 12, GX = 960 - (COLS - 1) * GAP / 2, GY = 300;
const ORDER = (() => { const r = prng(4242), a = Array.from({ length: N }, (_, i) => i); for (let i = N - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } const rank = new Float32Array(N); a.forEach((k, i) => (rank[k] = i / N)); const stay = new Map(); a.slice(0, 73).sort((p, q) => p - q).forEach((k, i) => stay.set(k, i)); const dl = new Float32Array(N); for (let i = 0; i < N; i++) dl[i] = r(); return { rank, stay, dl }; })();
// ---- the street (S4): one dry run at load time gives the house positions (for the power line and the mailbox)
const ST = { y: 780, x0: 520, n: 7, seed: 23, you: 2 };
const HOUSES = (() => { const c = createCanvas(8, 8).getContext('2d'); return K.street(c, 0, { ...ST, sky: 0, lamps: 0 }).houses; })();
const MAIL = HOUSES[ST.you].mail, ENV = [MAIL[0] - 36, MAIL[1] - 22, 72, 42];
const DC4 = { x: 250, y: 610, w: 300 };
// ---- the bill (S5)
const BILL = { x: 560, y: 470, w: 520 }, RULE = { x: 360, y: 280, w: 400, h: 430 };

export default async function c03(Tm, R) {
  // ================================================================ S1 the fork, the machines, the upper arm, the contract
  const shiftAt = (t, s) => 330 * quartIO(span(t, s.r('A.15') - .2, s.r('A.15') + .9));
  const dcRect = (t, s) => { const p = K3.up(DC.f), dx = shiftAt(t, s), h = DC.w * .26; return [p[0] - dx - DC.w / 2 - 6, p[1] - h - 4, DC.w + 12, h + 8]; };
  const S1 = { id: 'A.12', out: { k: 'portal', lead: .55, dur: 1.15, win: dcRect, radius: 6 },
    draw(ctx, t, s) {
      const a = s.a, tIn = s.w('instead'), t13 = s.r('A.13'), tMach = s.w('machines'), tChip = s.w('chips'), tServ = s.w('servers'), tDC = s.w('data centers');
      const t14 = s.r('A.14'), tOwn = s.w('owns'), tArm = s.w('upper arm'), t15 = s.r('A.15'), tChipm = s.w('chipmaker'), tOpp = s.w('opposite'), tWr = s.w('writing');
      if (t < a + .02) { streamSeam(ctx, t); return; }
      K.ground(ctx, t, { glow: [lerp(STREAM_SEAM.glow[0], K3.F[0], span(t, a, a + 2)), lerp(STREAM_SEAM.glow[1], K3.F[1], span(t, a, a + 2)), 1000, .42] });
      const fm = quartIO(span(t, a + .05, a + 1.7)), dx = shiftAt(t, s), kA = 1 - .55 * quartIO(span(t, t15 - .2, t15 + .9));
      ctx.save(); ctx.translate(-dx, 0); ctx.globalAlpha *= kA;
      // A.14: the K builds around the fork (the gold branch becomes the upper arm)
      const ku = span(t, t14 - .3, t14 + 1.1);
      if (ku > 0) kLetterA(ctx, t, { view: V3, geom: G3, a: sineIO(ku), stemU: expoOut(ku), lowU: expoOut(span(ku, .2, 1)), upA: 1, fork: .5 * ku });
      // the empty branch: the paychecks get none of it
      const lb = span(t, a + .6, a + 1.8) * (1 - ku);
      if (lb > 0) { glowLine(ctx, LOWB, BLUE.lit, 3, .55 * lb, { dash: [8, 12] }); caps(ctx, 'PAYCHECKS', LOWB[20][0] + 24, LOWB[20][1] + 8, lb, { size: 20, col: BLUE.lit }); }
      stream(ctx, t, mixPts(streamPts(1), FORKED, fm), { w: 16, a: 1 - .65 * ku });
      const qu = span(t, tIn - .35, tIn + .2) * (1 - span(t, t13, t13 + .5)); if (qu > 0) { K.halo(ctx, K3.F[0], K3.F[1], 120, .5 * qu, GOLD.base, GOLD.core); big(ctx, [['?', .9]], K3.F[0] - 22, K3.F[1] + 110, 110, qu); }
      // A.13: chips, servers, data centres along the gold branch
      [['chip', tChip, .34, 84], ['server', tServ, .64, 104]].forEach(([kind, tw, f, sz]) => { const u = expoOut(span(t, tw - .12, tw + .4)); if (u <= 0) return; const p = K3.up(f); K.icon87(ctx, kind, p[0] - 24, p[1] - sz * .75 - (1 - u) * 26 + K.drift(t, 2, f * 7), sz, t, { a: u }); caps(ctx, kind === 'chip' ? 'CHIPS' : 'SERVERS', p[0] + sz * .45, p[1] - sz * .7, u * (1 - span(t, t15 - .3, t15 + .4)), { size: 18, col: CYAN.body }); });
      const du = span(t, tDC - .2, tDC + 1.3);
      if (du > 0) { const p = K3.up(DC.f); K.dataCenter(ctx, t, p[0], p[1], DC.w, { build: expoOut(du), lit: span(du, .4, 1), seed: 12 }); }
      // owners on the data centre (A.14)
      const ou = span(t, tOwn - .2, tOwn + .5);
      if (ou > 0) [-.28, 0, .26].forEach((o, i) => { const p = K3.up(DC.f), u = expoOut(span(t, tOwn - .2 + i * .12, tOwn + .4 + i * .12)); ctx.save(); ctx.globalAlpha *= u; K.person(ctx, p[0] + o * DC.w, p[1] - DC.w * .26 - (1 - u) * 16, 54, { pose: i === 1 ? 'look' : 'stand', dir: -1 }); ctx.restore(); });
      const au = span(t, tArm - .2, tArm + .4) * (1 - span(t, t15 - .3, t15 + .3)); if (au > 0) { const p = K3.up(.45); caps(ctx, 'THE UPPER ARM · WHO OWNS THE MACHINES', p[0] + 50, p[1] + 40, au, { size: 20, col: GOLD.lit }); }
      ctx.restore();
      // the read-out (A.13)
      const ru = expoOut(span(t, tMach - .25, tMach + .45)) * (1 - span(t, t14 - .2, t14 + .5));
      if (ru > 0) {
        const [x, y, w, h] = [120, 150, 560, 190]; ctx.save(); ctx.globalAlpha *= ru; ctx.translate(0, (1 - ru) * 26);
        ctx.fillStyle = rgba('#131c48', .92); ctx.beginPath(); ctx.roundRect(x, y, w, h, 14); ctx.fill(); ctx.strokeStyle = rgba(CYAN.body, .5); ctx.lineWidth = 2; ctx.stroke();
        caps(ctx, 'INFORMATION-PROCESSING EQUIPMENT', x + 30, y + 44, 1, { size: 18 });
        K.counter(ctx, t, { x: x + 28, y: y + 134, from: 0, to: 42, prefix: '+', suffix: ' %', size: 92, u: span(t, tMach - .1, tMach + 1.3), col: CYAN.core });
        caps(ctx, 'INVESTMENT · Q3 2026, ANNUALIZED', x + 30, y + 170, span(t, tMach + .3, tMach + .8), { size: 16 });
        ctx.restore();
        K.source(ctx, 'BEA · GDP, 2ND ESTIMATE · VIA EY · 25 NOV 2026', ru);
      }
      // A.15 the sealed contract: one chipmaker, the opposite in writing (name hidden until D.02)
      const cu = span(t, t15 - .1, t15 + 1);
      if (cu > 0) {
        ctx.save(); ctx.translate((1 - expoOut(cu)) * 420, 0);
        K.contract(ctx, t, { x: 1180, y: 210, w: 540, h: 480, u: cu, title: 'Agreement', clauses: [null, null, null, null, null], size: 24, seal: span(t, tWr - .1, tWr + .35), rot: .02 });
        ctx.restore();
        caps(ctx, 'ONE CHIPMAKER · AT THE CENTER OF THE BOOM', 1180, 172, span(t, tChipm - .15, tChipm + .4), { size: 20, col: GOLD.lit });
        big(ctx, [['The ', 0], ['opposite', .9], [', in writing.', 0]], 1180, 790, 54, span(t, tOpp - .15, tOpp + .35));
      }
    } };

  // ================================================================ S2 the desert: do they bring jobs?
  const S2 = { id: 'A.16', out: { k: 'pull', lead: .5, dur: 1.4, win: [RENOXY[0] - 40, RENOXY[1] - 22, 80, 45], radius: 8 },
    draw(ctx, t, s) {
      const a = s.a, tJ = s.w('jobs'), V = { hy: 560, x: K.drift(t, .01, 2) };
      K.plain(ctx, t, V, { starA: 1 });
      const push = sineIO(span(t, a - 1, s.b + .5)), z = 1 + .06 * push;
      ctx.save(); ctx.translate(960, 700); ctx.scale(z, z); ctx.translate(-960, -700);
      K.dataCenter(ctx, t, 960, 700, 760, { lit: 1, seed: 12 });
      [[1400, 0], [1452, 1], [1530, 2], [1588, 3]].forEach(([x, i]) => { const y = 712 + (i % 2) * 14; ctx.fillStyle = '#121a44'; ctx.beginPath(); ctx.roundRect(x, y - 12, 44, 16, 6); ctx.fill(); ctx.fillStyle = '#1a2456'; ctx.beginPath(); ctx.roundRect(x + 9, y - 20, 24, 10, 4); ctx.fill(); K.halo(ctx, x + 42, y - 4, 22, .35 + .1 * Math.sin(t * 2 + i), P.halo0, P.core1); });
      ctx.restore();
      const qu = span(t, tJ - .3, tJ + .3);
      big(ctx, [['Jobs', 0], ['?', .9]], 960, 300, 116, qu, { align: 'center' });
      caps(ctx, 'ONE DATA CENTER · NIGHT SHIFT', 960, 790, span(t, a + .5, a + 1.1), { size: 18, align: 'center' });
    } };

  // ================================================================ S3 Reno: the filing, 4,242 vs 73
  const S3 = { id: 'A.17', out: { k: 'pull', lead: .55, dur: 1.4, win: [DC4.x - DC4.w / 2 - 10, DC4.y - DC4.w * .26 - 14, DC4.w + 20, DC4.w * .26 + 24], radius: 6 },
    draw(ctx, t, s) {
      const a = s.a, tNv = s.w('Nevada'), tReno = s.w('Reno'), tGave = s.w('gave'), tNum = s.w('own numbers'), t18 = s.r('A.18'), tK = s.w('four thousand'), t19 = s.r('A.19'), t73 = s.w('seventy');
      K.ground(ctx, t, { glow: [900, 460, 1000, .45] });
      const mu = quartIO(span(t, t18 - .3, t18 + .7));
      if (mu < 1) {
        ctx.save(); ctx.globalAlpha *= 1 - mu; ctx.translate(0, -260 * mu);
        K.mapShape(ctx, t, 'usa', MAP.x, MAP.y, MAP.w, { proj: PR, u: 1 });
        const nu = span(t, tNv - .2, tNv + .6); if (nu > 0) K.mapShape(ctx, t, 'nevada', 0, 0, 0, { proj: PR, u: nu, fill: rgba(GOLD.base, .28 * nu), edge: rgba(GOLD.lit, .9), glow: nu, glowCol: GOLD.base });
        K.pin(ctx, t, RENOXY[0], RENOXY[1], 1, '', { col: GOLD.lit }); caps(ctx, 'RENO, NEVADA', RENOXY[0] + 24, RENOXY[1] + 8, span(t, tReno - .2, tReno + .3), { size: 22, col: P.cream });
        const du = span(t, tGave - .2, tGave + .7);
        if (du > 0) {
          K.doc(ctx, t, { x: 1340, y: 210, w: 440, h: 470, u: du, rot: .02, head: 'FILING TO THE STATE · NEVADA GOED', title: 'Vantage NV11', date: '2024', lines: [null, null, null, null, null], size: 22 });
          glowLine(ctx, [[RENOXY[0] + 10, RENOXY[1]], [1340, 380]], GOLD.lit, 2, .5 * du, { dash: [6, 9] });
          caps(ctx, 'THE COMPANY\'S OWN NUMBERS', 1350, 730, span(t, tNum - .3, tNum + .2), { size: 18, col: GOLD.lit });
        }
        ctx.restore();
      }
      K.source(ctx, 'NEVADA GOED · VANTAGE NV11 FILING · 2024', span(t, tGave, tGave + .6));
      // A.18-A.19: 4,242 dots fill the ground, then the crowd walks off and 73 stay and gather
      if (t > t18 - .3) {
        const fillEnd = tK + .2, lv = span(t, t19 - .15, t19 + 1.6), g = quartIO(span(t, t73 - .35, t73 + 1.0)), gold = span(t, t19 - .1, t19 + .5);
        ctx.save();
        for (let i = 0; i < N; i++) {
          const ap = span(t, t18 - .2 + ORDER.rank[i] * (fillEnd - t18), t18 + ORDER.rank[i] * (fillEnd - t18) + .15); if (ap <= 0) continue;
          let x = GX + (i % COLS) * GAP, y = GY + Math.floor(i / COLS) * GAP; const st = ORDER.stay.get(i);
          if (st == null) {
            const d = ORDER.dl[i], lt = span(lv, d * .55, d * .55 + .45); if (lt >= 1) continue;
            x += 1300 * expoIn(lt); ctx.fillStyle = rgba(P.halo2, .72 * ap * (1 - lt)); ctx.fillRect(x - 3.5, y - 3.5, 7, 7);
          } else {
            const tx = 960 + ((st % 10) - 4.5) * 40, ty = 470 + Math.floor(st / 10) * 40, r = lerp(3.5, 11, g);
            x = lerp(x, tx, g); y = lerp(y, ty, g) + K.drift(t + st, 1.5 * g, st);
            ctx.fillStyle = K.mixHex(P.halo2, GOLD.lit, gold); ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); if (gold > 0) K.halo(ctx, x, y, r * 3.2, .22 * gold, GOLD.base, GOLD.core);
          }
        }
        ctx.restore();
        const cu = span(t, t18 - .1, tK + .3), sm = quartIO(span(t, t19 - .2, t19 + .8));
        K.counter(ctx, t, { x: lerp(960, 160, sm), y: lerp(230, 200, sm), size: lerp(110, 58, sm), from: 0, to: 4242, u: cu, align: sm > .5 ? 'left' : 'center', col: sm > .3 ? INK.sub : undefined });
        caps(ctx, 'CONSTRUCTION JOBS SUPPORTED · STAND 2024', lerp(960, 162, sm), lerp(272, 236, sm), span(t, tK - .4, tK + .1), { size: 18, align: sm > .5 ? 'left' : 'center' });
        K.counter(ctx, t, { x: 960, y: 330, size: 150, from: 4242, to: 73, u: span(t, t73 - .25, t73 + .9), align: 'center', warm: .9 });
        caps(ctx, 'PERMANENT JOBS · OVER 10 YEARS, INCL. INDIRECT · STAND 2024', 960, 384, span(t, t73 + .3, t73 + .9), { size: 18, align: 'center', col: GOLD.lit });
      }
    } };

  // ================================================================ S4 your street: the power line, the bill
  const ZC = [MAIL[0] - 140, MAIL[1] - 110], zAt = (t, s) => lerp(1, 1.5, sineIO(span(t, s.a + 1, s.w('a bill') + .5)));
  const envWin = (t, s) => { const z = zAt(t, s); return [ZC[0] + (ENV[0] - ZC[0]) * z, ZC[1] + (ENV[1] - ZC[1]) * z, ENV[2] * z, ENV[3] * z]; };
  const S4 = { id: 'A.20', out: { k: 'portal', lead: .4, dur: 1.1, win: envWin, radius: 4 },
    draw(ctx, t, s) {
      const a = s.a, tHouse = s.w('your house'), tBill = s.w('a bill'), z = zAt(t, s);
      ctx.save(); ctx.translate(ZC[0], ZC[1]); ctx.scale(z, z); ctx.translate(-ZC[0], -ZC[1]);
      ctx.fillStyle = K.lin(ctx, 0, 0, 0, ST.y, [[0, P.night0], [1, P.ind1]]); ctx.fillRect(-W, -H, W * 3, ST.y + H); K.stars(ctx, 31, 60, t, [0, 0, W, 400], .5);
      ctx.fillStyle = K.lin(ctx, 0, DC4.y - 20, 0, ST.y, [[0, K.mixHex(P.ind1, P.blue0, .3)], [1, P.ind1]]); ctx.fillRect(-W, DC4.y - 4, W * 3, ST.y);
      K.dataCenter(ctx, t, DC4.x, DC4.y, DC4.w, { lit: 1, seed: 12 });
      const hs = HOUSES[ST.you], lu = span(t, a + .4, tHouse + .4);
      const towers = [[DC4.x + 190, DC4.y + 10, 80], [DC4.x + 330, 700, 150], [hs.x - 40, ST.y, 300]];
      K.powerLine(ctx, t, towers, { flow: lu, a: span(t, a - .5, a + .2) });
      K.street(ctx, t, { ...ST, sky: 0, lamps: 1, lit: (i) => (i === ST.you ? .9 : [.0, .6, 0, .3, 0, .7, 0][i] ?? 0) });
      // the line runs from the last tower to your house
      if (lu > 0) glowLine(ctx, [[hs.x - 40, ST.y - 300], [hs.x + hs.w * .5, hs.top + 30]], P.halo2, 1.5, .6 * lu);
      // you at your door; the envelope drops into your mailbox
      K.du(ctx, hs.door[0] + 44, ST.y, 96, { pose: 'look', look: .4 * span(t, tBill - .5, tBill + .3), dir: 1 });
      const eu = expoOut(span(t, tBill - .35, tBill + .25));
      if (eu > 0) { K.envelope(ctx, MAIL[0], lerp(MAIL[1] - 300, MAIL[1] - 2, eu) + K.drift(t, 1.2, 3), 72, { rot: -.08 * (1 - eu) - .04, a: clamp(eu * 3) }); K.halo(ctx, MAIL[0], MAIL[1], 110, .45 * eu, P.halo0, P.core1); }
      { const bu = span(t, tBill, tBill + .45); if (bu > 0) { ctx.save(); ctx.globalAlpha *= .78 * bu; ctx.fillStyle = '#0b1030'; ctx.beginPath(); ctx.roundRect(MAIL[0] - 74, MAIL[1] - 92, 148, 38, 8); ctx.fill(); ctx.restore(); caps(ctx, 'THE BILL', MAIL[0], MAIL[1] - 64, bu, { size: 22, align: 'center', col: P.cream }); } }
      caps(ctx, 'THE DATA CENTER', DC4.x, DC4.y + 46, span(t, a + .6, a + 1.2), { size: 16, align: 'center', col: CYAN.body });
      ctx.restore();
    } };

  // ================================================================ S5 the bill: capacity, 46 %, the rules
  const S5 = { id: 'A.21', out: { k: 'portal', lead: .4, dur: 1.15, win: [RULE.x, RULE.y, RULE.w, RULE.h], radius: 6 },
    draw(ctx, t, s) {
      const a = s.a, tLg = s.w('largest'), tPay = s.w('pay to keep'), tSb = s.w('standby'), t22 = s.r('A.22'), tWd = s.w('watchdog'), tDCs = s.w('data centers drove'), tHalf = s.w('nearly half');
      const t23 = s.r('A.23'), tSt = s.w('state after'), tRules = s.w('rules'), tOff = s.w('off your bill');
      K.ground(ctx, t, { glow: [900, 480, 1000, .45] });
      const hi = span(t, tPay - .2, tPay + .4) * (1 - .8 * span(t, tOff - .1, tOff + .5));
      const r = K.powerBill(ctx, t, { x: BILL.x, y: BILL.y, w: BILL.w, u: 1, rot: -.015, rows: [['ENERGY', ''], ['DELIVERY', ''], ['CAPACITY', '', hi]], total: ['AMOUNT DUE', ''] });
      [...r.rows, r.total].forEach((q, i) => { if (!q) return; ctx.fillStyle = rgba(PAPER.ink2, .32); ctx.fillRect(q.x + q.w - 120 - (i === 3 ? 30 : 0), q.y + q.h * .32, 104 + (i === 3 ? 30 : 0), q.h * .3); });
      const cap = r.rows[2];
      // A.21 PJM: plants on standby, the capacity line ties to them
      const pu = span(t, a + .2, a + 1), pd = quartIO(span(t, t22 - .3, t22 + .6));
      if (pd < 1) {
        ctx.save(); ctx.globalAlpha *= pu * (1 - pd); ctx.translate(0, 180 * pd);
        caps(ctx, 'PJM · AMERICA\'S LARGEST POWER GRID', 1060, 300, span(t, tLg - .2, tLg + .3), { size: 26, col: GOLD.lit });
        caps(ctx, '13 STATES + DC', 1060, 340, span(t, tLg + .1, tLg + .6), { size: 20 });
        [1060, 1250, 1440, 1630].forEach((x, i) => plant(ctx, t, x - 20, 650, 190, { lamp: span(t, tSb - .2 + i * .1, tSb + .3 + i * .1) }));
        caps(ctx, 'POWER PLANTS ON STANDBY', 1060, 706, span(t, tSb - .1, tSb + .4), { size: 20, col: P.cream });
        if (cap) glowLine(ctx, [[cap.x + cap.w + 10, cap.y + cap.h / 2], [1040, 560]], GOLD.lit, 2, .7 * span(t, tPay - .1, tPay + .5), { dash: [6, 9] });
        ctx.restore();
      }
      // A.22 the capacity cost as a block: data centres drove 46 %
      const bu = span(t, t22 - .1, t22 + .8), bo = quartIO(span(t, t23 - .2, t23 + .7));
      if (bu > 0 && bo < 1) {
        const [x, y, w, h] = [1060, 330, 700, 300]; ctx.save(); ctx.globalAlpha *= clamp(bu * 2) * (1 - bo); ctx.translate(360 * bo, 0);
        caps(ctx, 'CAPACITY COST · LAST FOUR AUCTIONS', x, y - 22, bu, { size: 20 });
        ctx.fillStyle = K.lin(ctx, x, y, x, y + h, [[0, '#2a3870'], [1, '#1b2656']]); ctx.beginPath(); ctx.roundRect(x, y, w * expoOut(bu), h, 10); ctx.fill();
        T2(ctx, '$63.6 BN', x + w - 24, y + h - 28, span(t, t22 + .3, t22 + .9), 'right');
        const cu = span(t, tDCs - .1, tHalf + .4), cw = w * .46 * expoOut(cu);
        if (cu > 0) { ctx.fillStyle = K.lin(ctx, x, 0, x + cw, 0, [[0, CYAN.deep], [1, CYAN.body]]); ctx.beginPath(); ctx.roundRect(x, y, Math.max(cw, 4), h, 10); ctx.fill(); K.halo(ctx, x + cw, y + h / 2, 160, .3 * cu, CYAN.body, CYAN.core); }
        big(ctx, '46 %', x + 28, y + 120, 92, span(t, tHalf - .15, tHalf + .4), { col: P.night0, glow: false });
        caps(ctx, 'DATA CENTERS', x + 32, y + 172, span(t, tDCs, tDCs + .5), { size: 18, col: P.night0 });
        caps(ctx, '$29.4 BN', x + 32, y + 202, span(t, tHalf, tHalf + .5), { size: 18, col: P.night0 });
        caps(ctx, 'ESTIMATE OF PJM\'S INDEPENDENT MARKET MONITOR', x, y + h + 40, span(t, tWd - .2, tWd + .4), { size: 18 });
        ctx.restore();
        K.source(ctx, 'MONITORING ANALYTICS (PJM MARKET MONITOR) VIA UTILITY DIVE · JULY 2026 · LAST FOUR AUCTIONS', bu * (1 - bo));
      }
      // A.23 state after state: a rule lands on the bill; 27 states as a tally
      const tu = span(t, tSt - .2, tRules + .2);
      if (tu > 0) {
        K.tally(ctx, t, { x: 1120, y: 560, n: 27, u: tu, h: 86, col: GOLD.lit });
        big(ctx, [['27', .9], [' states', 0]], 1120, 420, 84, span(t, tSt - .1, tSt + .4));
        caps(ctx, 'WITH LARGE-LOAD TARIFFS FOR DATA CENTERS', 1124, 640, span(t, tRules - .2, tRules + .3), { size: 18 });
        K.source(ctx, 'EEI · NOV 2026', span(t, tSt, tSt + .5));
      }
      const lu = span(t, tRules - .35, tRules + .05);
      if (lu > 0) {
        const k = 1 + (1 - expoOut(lu)) * .5; ctx.save(); ctx.translate(RULE.x + RULE.w / 2, RULE.y + RULE.h / 2); ctx.scale(k, k); ctx.translate(-RULE.x - RULE.w / 2, -RULE.y - RULE.h / 2);
        K.doc(ctx, t, { x: RULE.x, y: RULE.y, w: RULE.w, h: RULE.h, u: clamp(lu * 1.4), rot: .05, head: 'STATE RULE', title: 'Large-load tariff', lines: [null, null, null, null], size: 22,
          marks: [{ line: 0, from: 0, to: 1, u: span(t, tOff - .1, tOff + .5) }] });
        ctx.restore();
        if (lu >= 1) K.halo(ctx, RULE.x + RULE.w / 2, RULE.y + RULE.h / 2, 300, .3 * bump(t, tRules, .8), P.halo0, P.core1);
      }
    } };
  return [S1, S2, S3, S4, S5];
}
function T2(ctx, s, x, y, u, align) { if (u > 0) K.big(ctx, s, x, y, 56, u, { align }); }
