// Film 96 · c08 THE COST, 2030 → 2050 (F.09–F.17, B3). docs/BRIEF-builders.md · docs/shots.md.
// ONE shot on the statement (the spine), which never leaves the picture; the left half changes, each picture handing over to the next:
// S1 'F.09' starts on exactly seamF09 (lib/f87_seams.mjs) · F.09 a gold beam runs out of the YOUR SHARE row, two weights drop from it: ? COST
//    · F.10 weight 1 swings over to the COMPANY PIE (a slice slides out, gold: THE PUBLIC), weight 2 hangs under the cyan disc (A BIT MORE
//    EXPENSIVE), TAX FOUNDATION: WOULD SLOW ADOPTION (source line) · F.11 the gold slice breaks into equal pieces, one over each of ten people:
//    EVERYBODY OWNS A PART · F.12 the pieces drop and become the TIMELINE 2030 · 2035 · 2040 · 2050 (the statement glides up and right; 2050
//    sits under it) · F.13 2030: a public dollar goes into the disc, a share card comes back INTO the share row (bar grows) · F.14 2035:
//    INDEPENDENT FUND pours into child accounts and a first small payout to adults (bar grows) · F.15 2040: the disc grows, the token tax keeps
//    adding shares into the row (bar grows with the disc) · F.16 (wow, anchor) 2050: the landscape RISES (the leitbild of c01 in reverse),
//    the glowing statement stands over you on the hill, you lift your hands to it, the town below · F.17 "never decide": the plain sinks
//    back, the statement returns home, the share bar drains, a gold ? breathes on the empty share track → HARD CUT (MR3) to c09 G.01: the
//    darker statement, its share track a blank dashed line at the same spot.
import * as K from '../lib/f96_kit.mjs';
import { LINES_F09 } from '../lib/f87_seams.mjs';
import { glowLine, cutPts, qbez, ptAt, arrow, weight, pie, coin, shareCard, childCard, qmark } from '../lib/f96_b3.mjs';
const { P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, expoIn, bump, big, caps, GOLD, CYAN, INK, STMT, SINK } = K;

const HOME = STMT, TL = { x: 1240, y: 420, w: 680 }, HAND = { x: 800, y: 390, w: 600 };
const TLY = 800, YX = { 2030: 400, 2035: 610, 2040: 820, 2050: 1240 };
const mixO = (a, b, u) => ({ x: lerp(a.x, b.x, u), y: lerp(a.y, b.y, u), w: lerp(a.w, b.w, u) });
const PEOPLE = Array.from({ length: 10 }, (_, i) => 150 + i * 60);

export default async function c08(Tm, R) {
  const S1 = { id: 'F.09', pre: .35, out: { k: 'cut' },
    draw(ctx, t, s) {
      const tCost = s.w('cost'), tInv = s.w('Investors'), tSlice = s.w('slice'), tGets = s.w('gets'), tExp = s.w('expensive'), tTank = s.w('tank'),
        tRet = s.w('return'), tEvery = s.w('everybody'), tOwns = s.w('owns'), tBuilds = s.w('builds'),
        r12 = s.r('F.12'), r13 = s.r('F.13'), r14 = s.r('F.14'), r15 = s.r('F.15'), r16 = s.r('F.16'), r17 = s.r('F.17'),
        tPub = s.w('public dollar'), tInto = s.w('into A.I.'), tBack = s.w('comes back'), tSh1 = s.w('as a share'),
        tFund = s.w('independent'), tChild = s.w('child'), tPay = s.w('payout'), tAdult = s.w('adult'),
        tToken = s.w('token'), tAdd = s.w('adding'), tGrow = s.w('grows'), tMach = s.w('machines do'),
        tHand = s.w('hand'), tNever = s.w('never'), tDec = s.w('decide'), tSay = s.w('say then');
      // ---- where the statement stands: home → up-right over the timeline → over you on the hill (2050) → home again
      const g1 = quartIO(span(t, r12 - .1, r12 + 1.1)), up = quartIO(span(t, r16 - .3, r16 + 1.1)), down = quartIO(span(t, tNever - .2, tNever + 1.2));
      const pos = mixO(mixO(mixO(HOME, TL, g1), HAND, up), HOME, down), land = up * (1 - down);
      // ---- the share line through the chapter (bars only, no amounts)
      const share = .1 + .06 * expoOut(span(t, tSh1 - .1, tSh1 + .7)) + .08 * expoOut(span(t, tAdult - .4, tAdult + .6)) + .12 * sineIO(span(t, tGrow - .4, tMach + .9));
      const drain = expoIn(span(t, tDec - .1, tDec + .9));
      const L = K.linesAt('total', { warm: .6, bar: { share: Math.max(0, share * (1 - drain)) } });
      L.share.hi = LINES_F09.share.hi * (1 - drain) + .4 * bump(t, tSh1 + .1, 1) + .4 * bump(t, tAdult - .2, 1) + .3 * bump(t, tGrow, 1.6);
      L.share.edge = .6 * bump(t, tSh1 + .2, 1) + .6 * bump(t, tAdult, 1) + .6 * bump(t, tGrow + .2, 1.8);
      // ---- background: the night with the landscape sunk low (= stmtBack); in 2050 the landscape rises, you on the hill
      K.payPlain(ctx, t, { sink: SINK * (1 - land), slipOff: true, you: land, machines: land, youX: HAND.x, youPose: 'lift' });
      const geo = K.stmtGeom(pos), sr = geo.rows.share, shareTip = () => [sr.bx + sr.bw * Math.max(.06, L.share.bar), sr.by + sr.bh / 2];
      if (land > 0) {   // the moon light of the leitbild and a soft beam down to your hands
        K.halo(ctx, pos.x, pos.y + pos.w * .2, pos.w * 2.1, .4 * land, GOLD.base, P.core1);
        ctx.save(); ctx.globalAlpha *= land; ctx.globalCompositeOperation = 'lighter';
        ctx.fillStyle = K.lin(ctx, 0, geo.y + geo.h, 0, 860, [[0, rgba(GOLD.base, .22)], [1, rgba(GOLD.base, 0)]]);
        ctx.beginPath(); ctx.moveTo(pos.x - pos.w * .3, geo.y + geo.h - 6); ctx.lineTo(pos.x + pos.w * .3, geo.y + geo.h - 6); ctx.lineTo(HAND.x + 60, 860); ctx.lineTo(HAND.x - 60, 860); ctx.closePath(); ctx.fill(); ctx.restore();
        K.halo(ctx, HAND.x, 760, 170, .3 * land, P.halo0, P.core1);
      }
      K.stmtHome(ctx, t, { ...pos, glow: lerp(.25, .95, land), lines: L, enough: 1 });

      // =========================== F.09 – F.11 the cost (left half)
      const o1 = 1 - span(t, tRet - .2, tRet + .5);                               // pie, disc, weights and captions leave at "In return"
      const beamY = K.stmtGeom(HOME).rows.share.y + K.stmtGeom(HOME).rows.share.h / 2, beamX0 = K.stmtGeom(HOME).x - 6;
      const bu = expoOut(span(t, tCost - .45, tCost + .25)), bOut = 1 - span(t, tInv, tInv + .5);
      if (bu > 0 && bOut > 0) glowLine(ctx, [[beamX0, beamY], [lerp(beamX0, 430, bu), beamY]], GOLD.base, 3, bOut);
      const PIE = [300, 330, 115], DISC = [300, 640, 40];
      const wDrop = (k) => expoOut(span(t, tCost - .2 + k * .12, tCost + .55 + k * .12));
      const wPath = [qbez([520, beamY], [430, 380], [PIE[0], PIE[1] + PIE[2] + 4]), qbez([680, beamY], [560, 700], [DISC[0], DISC[1] + DISC[2] + 2])];
      const wMove = [sineIO(span(t, tInv - .25, tInv + .75)), sineIO(span(t, tGets - .35, tGets + .6))];
      const pu = span(t, tInv - .1, tInv + .6), du0 = span(t, tGets - .4, tGets + .3), dip = 10 * expoOut(span(t, tGets + .45, tGets + 1.1));
      if (o1 > 0) {
        ctx.save(); ctx.globalAlpha *= o1;
        // the company pie, the slice to the public
        const slOut = 75 * expoOut(span(t, tSlice - .1, tSlice + .8)), slG = span(t, tSlice, tSlice + .7);
        pie(ctx, t, PIE[0], PIE[1], PIE[2], { u: pu, frac: .14, a0: -.75, out: slOut, gold: slG });
        caps(ctx, 'THE COMPANIES', PIE[0] - 92, PIE[1] - PIE[2] - 26, span(t, tInv + .1, tInv + .6), { size: 20 });
        caps(ctx, 'A SLICE FOR THE PUBLIC', 470, 270, span(t, tSlice + .3, tSlice + .9), { size: 20, col: GOLD.lit });
        // the disc gets a small weight
        K.machine(ctx, DISC[0], DISC[1] + dip, DISC[2] * expoOut(du0), t, { a: clamp(du0 * 2), think: .5 - .35 * span(t, tTank, tTank + 1.5) });
        caps(ctx, 'A.I. · A BIT MORE EXPENSIVE', 380, 652, span(t, tExp - .3, tExp + .3), { size: 20, col: CYAN.body });
        caps(ctx, 'TAX FOUNDATION: WOULD SLOW ADOPTION', 110, 790, span(t, tTank - .2, tTank + .4), { size: 20, col: INK.sub });
        // the two weights: hang from the share beam, then travel
        for (let k = 0; k < 2; k++) {
          const d = wDrop(k); if (d <= 0) continue;
          const hx = k ? 680 : 520, p = wMove[k] > 0 ? ptAt(wPath[k], wMove[k]) : [hx, beamY], ropeL = lerp(70 * d, 30, wMove[k]), wy = p[1] + ropeL + (k && wMove[k] >= 1 ? dip : 0);
          ctx.save(); ctx.strokeStyle = rgba(GOLD.lit, .7); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(p[0], p[1] + (k && wMove[k] >= 1 ? dip : 0)); ctx.lineTo(p[0], wy); ctx.stroke(); ctx.restore();
          weight(ctx, p[0], wy, lerp(58, 50, wMove[k]), clamp(d * 2));
        }
        const qa = span(t, tCost - .1, tCost + .4) * (1 - span(t, tInv - .2, tInv + .3));
        big(ctx, [['?', .95]], 560, 760, 70, qa); caps(ctx, 'COST', 610, 752, qa, { size: 26, col: GOLD.lit });
        K.source(ctx, 'TAX FOUNDATION (BUNN, MURESIANU) · FORTUNE, 5 JUN 2026', span(t, tTank, tTank + .6));
        ctx.restore();
      }
      // F.11 the slice breaks into equal pieces over ten people
      const pp = span(t, tEvery - .5, tEvery + .3), pOut = 1 - span(t, r12 - .1, r12 + .5);
      const slicePos = [PIE[0] + Math.cos(-.75 + Math.PI * .14) * (75 + PIE[2] * .55), PIE[1] + Math.sin(-.75 + Math.PI * .14) * (75 + PIE[2] * .55)];
      const fall = sineIO(span(t, r12 - .05, r12 + .9));
      PEOPLE.forEach((x, i) => {
        const u = span(t, tEvery - .5 + i * .05, tEvery + .2 + i * .05);
        if (u > 0 && pOut > 0) K.icon87(ctx, 'person', x, 610 + (1 - expoOut(u)) * 30, 64, t, { a: clamp(u * 2) * pOut, col: mixHex('#3a4790', '#4b5aa8', i % 2 ? .3 : 0) });
        const m = sineIO(span(t, tRet - .1 + i * .04, tOwns + .2 + i * .04)); if (m <= 0) return;
        const hp = ptAt(qbez(slicePos, [lerp(slicePos[0], x, .5), 380], [x, 555]), m), fp = [x, lerp(555, TLY, fall)];
        const p = fall > 0 ? fp : hp, a = 1 - span(t, r12 + .7, r12 + 1.1);
        if (a > 0) shareCard(ctx, p[0], p[1], lerp(30, 24, m), a * clamp(m * 3), .08 * Math.sin(t * 1.3 + i));
      });
      caps(ctx, 'EVERYBODY OWNS A PART', 110, 720, span(t, tOwns - .2, tOwns + .4) * pOut, { size: 24, col: GOLD.lit });
      caps(ctx, 'OF WHAT A.I. BUILDS', 110, 756, span(t, tBuilds - .3, tBuilds + .3) * pOut, { size: 20 });

      // =========================== F.12 – F.15 the timeline (scenario)
      const tlA = 1 - span(t, r16 - .3, r16 + .5), tlu = sineIO(span(t, r12 + .2, r12 + 1.5));
      if (tlu > 0 && tlA > 0) {
        ctx.save(); ctx.globalAlpha *= tlA; ctx.translate(0, 120 * up);
        glowLine(ctx, [[150, TLY], [lerp(150, 1770, tlu), TLY]], GOLD.base, 2.5, .85);
        const yrs = [[2030, r13], [2035, r14], [2040, r15], [2050, r16]];
        const mk = (() => { let x = 150; for (const [y, tr] of yrs) x = lerp(x, YX[y], quartIO(span(t, tr - .35, tr + .45))); return x; })();
        yrs.forEach(([y, tr], i) => {
          const x = YX[y], tu = span(t, r12 + .4 + i * .18, r12 + 1 + i * .18), lit = span(t, tr - .1, tr + .4);
          if (tu <= 0) return;
          ctx.fillStyle = rgba(mixHex('#7d8ccf', GOLD.lit, lit), tu); ctx.fillRect(x - 1.5, TLY - 12, 3, 24);
          big(ctx, [[String(y), lit * .9]], x - 40, TLY - 26, 40, tu, { col: mixHex(INK.sub, P.cream, lit) });
        });
        if (t > r13 - .4) { K.halo(ctx, mk, TLY, 60, .6, GOLD.base, GOLD.core); ctx.fillStyle = GOLD.lit; ctx.beginPath(); ctx.arc(mk, TLY, 8, 0, 7); ctx.fill(); }
        ctx.restore();
        // the vignettes over the line: each rises in on its year and lifts away on the next
        const vin = (a0, a1) => span(t, a0 - .2, a0 + .4) * (1 - span(t, a1 - .25, a1 + .25)), vy = (a1) => -40 * expoIn(span(t, a1 - .25, a1 + .25));
        // 2030: a public dollar in, a share back into the share row
        let v = vin(r13, r14) * tlA;
        if (v > 0) {
          ctx.save(); ctx.globalAlpha *= v; ctx.translate(0, vy(r14));
          const DX = [470, 420]; K.machine(ctx, DX[0], DX[1], 46, t, { think: .5 + .5 * bump(t, tInto, 1) });
          const cm = sineIO(span(t, tPub - .3, tInto + .25)), cp = ptAt(qbez([170, 300], [300, 260], DX), cm);
          if (cm < 1) coin(ctx, cp[0], cp[1], 26, 1 - span(cm, .85, 1));
          caps(ctx, 'A PUBLIC DOLLAR', 120, 360, span(t, tPub - .2, tPub + .4), { size: 20, col: GOLD.lit });
          const sm = sineIO(span(t, tBack - .1, tSh1 + .35)), path = qbez([DX[0] + 40, DX[1] - 20], [800, 180], shareTip());
          if (sm > 0 && sm < 1) shareCard(ctx, ...ptAt(path, sm), lerp(70, 30, sm), 1, -.1 + .1 * sm);
          if (sm > 0) glowLine(ctx, cutPts(path, sm), GOLD.base, 2, .4 * (1 - span(t, tSh1 + .4, tSh1 + 1.2)));
          caps(ctx, '→ A SHARE BACK', 560, 560, span(t, tBack, tBack + .5), { size: 20, col: GOLD.lit });
          ctx.restore();
        }
        // 2035: the independent fund pours into every child account and a first small payout to every adult
        v = vin(r14, r15) * tlA;
        if (v > 0) {
          ctx.save(); ctx.globalAlpha *= v; ctx.translate(0, vy(r15));
          const F = [330, 300], fu = span(t, tFund - .3, tFund + .4);
          K.halo(ctx, F[0], F[1], 140, .45 * fu, GOLD.base, GOLD.core);
          ctx.fillStyle = K.rad(ctx, F[0] - 14, F[1] - 14, 70, [[0, GOLD.lit], [.7, GOLD.base], [1, GOLD.deep]]); ctx.beginPath(); ctx.arc(F[0], F[1], 54 * expoOut(fu), 0, 7); ctx.fill();
          ctx.strokeStyle = rgba(GOLD.lit, .6 * fu); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(F[0], F[1], 70 + 4 * Math.sin(t * 1.4), 0, 7); ctx.stroke();
          caps(ctx, 'INDEPENDENT FUND', F[0] - 104, F[1] - 92, span(t, tFund, tFund + .5), { size: 20, col: GOLD.lit });
          [170, 300, 430].forEach((x, i) => { const u = span(t, tChild - .5 + i * .12, tChild + .2 + i * .12), fl = expoOut(span(t, tChild - .1 + i * .12, tChild + .9 + i * .12));
            if (u <= 0) return; glowLine(ctx, cutPts(qbez([F[0], F[1] + 50], [x, 420], [x, 520]), fl), GOLD.base, 3, .8); childCard(ctx, x, 560, 112, clamp(u * 2), .35 * fl, 'CHILD'); });
          caps(ctx, "EVERY CHILD'S ACCOUNT", 120, 640, span(t, tChild, tChild + .5), { size: 18 });
          [570, 640, 710].forEach((x, i) => { const u = span(t, tPay - .5 + i * .1, tPay + .1 + i * .1), fl = expoOut(span(t, tPay - .2 + i * .1, tPay + .7 + i * .1));
            if (u <= 0) return; glowLine(ctx, cutPts(qbez([F[0] + 50, F[1] + 20], [x - 60, 380], [x, 520]), fl), GOLD.base, 1.6, .7);
            K.icon87(ctx, 'person', x, 580, 64, t, { a: clamp(u * 2), col: '#4b5aa8' }); if (fl > .9) { K.halo(ctx, x, 520, 26, .5, GOLD.base, GOLD.core); } });
          caps(ctx, 'A FIRST SMALL PAYOUT', 520, 640, span(t, tPay, tPay + .5), { size: 18 });
          ctx.restore();
        }
        // 2040: the token tax keeps adding shares; the share bar grows with the disc
        v = vin(r15, r16 + .3) * tlA;
        if (v > 0) {
          ctx.save(); ctx.globalAlpha *= v; ctx.translate(0, vy(r16 + .3));
          const D = [360, 420], dr = lerp(40, 84, sineIO(span(t, tToken - .3, tMach + .8)));
          K.machine(ctx, D[0], D[1], dr * expoOut(span(t, r15 - .2, r15 + .5)), t, { think: .6 });
          caps(ctx, 'TOKEN TAX', D[0] - 66, D[1] + 140, span(t, tToken - .1, tToken + .5), { size: 20, col: GOLD.lit });
          caps(ctx, 'KEEPS ADDING SHARES', D[0] - 130, D[1] + 176, span(t, tAdd - .1, tAdd + .5), { size: 18 });
          for (let k = 0; k < 7; k++) {   // shares leave the disc one after another into the share row
            const t0 = tAdd - .5 + k * .55, m = sineIO(span(t, t0, t0 + 1.3)); if (m <= 0 || m >= 1) continue;
            const path = qbez([D[0] + dr * .7, D[1] - dr * .5], [780, 170 + 20 * (k % 3)], shareTip()); shareCard(ctx, ...ptAt(path, m), lerp(46, 22, m), 1, .1 * Math.sin(k + t));
          }
          ctx.restore();
        }
      }
      // =========================== F.16 2050 · F.17 the question
      big(ctx, [['2050', .9]], 1250, 330, 180, span(t, r16 - .1, r16 + .5) * (1 - span(t, tNever - .2, tNever + .4)));
      const qr = K.stmtGeom(HOME).rows.share;
      qmark(ctx, t, qr.bx + qr.bw / 2, qr.by + qr.bh / 2 + 44, 124, span(t, tSay - .2, tSay + .45), GOLD.deep);
    } };
  return [S1];
}
