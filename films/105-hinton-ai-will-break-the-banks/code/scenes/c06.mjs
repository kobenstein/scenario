// Film 105 · c06 ACT 2, the cases (2.13–2.26).
// S13 '2.13' map of West Africa, Ghana lights: GHANA · LATE NOVEMBER 2026              carrier: IRIS from Accra →
// S14 '2.14' night street in Accra: people with phones, a transfer bar over each (several banks) fills and stops: TRANSFERS STALL
//                                                                                      carrier: PORTAL into the middle transfer card →
// S15 '2.15' the statement page BANK OF GHANA · CYBERATTACKS CONFIRMED, the DAILY LIMIT bar steps down · 2.16 the quote
//     “agent swarm cyber-attacks” · GOVERNOR, BANK OF GHANA · 2.17 the deposits: a coin stack, a gold tick: NO SIGN THEY WERE TOUCHED
//                                                                                      carrier: SLIDE west (dir +1) →
// S18 '2.18' map of the United States: UNITED STATES · EARLY DECEMBER 2026 · 2.19 a bank struck, an office paying people:
//     NOT BANKS · SYSTEMS THAT PAY PEOPLE · 2.20 17 markers count up under the map (no state is named): ≥ 17 STATES · UNEMPLOYMENT SYSTEMS ·
//     2.21 zoom to Maryland, gold, a shield: STATE OF EMERGENCY · NATIONAL GUARD CYBER UNITS · 2.22 the order page, one line marked:
//     “A.I.-DRIVEN INCIDENTS” · 2.23 gold stamp NOT CONFIRMED YET                     carrier: IRIS from Washington, D.C. →
// S24 '2.24' the press room: on the screen THE CHAIR OF THE Federal Reserve · FACES THE PRESS · 2.25 the words rise over the room:
//     “advances in superintelligence” · 2.26 the camera pushes to the screen: AND HE SAID THIS     carrier: PORTAL into the screen → clip K3
import * as K from '../lib/f105_kit.mjs';
import * as Q from '../lib/f102_parts.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, expoOut, big, caps, GOLD, CYAN, STEEL, INK, STONE, env } = K;

const sea = (ctx) => { ctx.fillStyle = K.lin(ctx, 0, 0, 0, H, [[0, '#060a26'], [1, '#0b1446']]); ctx.fillRect(-W, -H, W * 3, H * 3); };
const LAND = mixHex(STONE.shade, STONE.base, .5);

export default async function c06(Tm, R) {
  // ================================================================ S13 GHANA · LATE NOVEMBER
  const WA = K.mapFrame({ lon0: -18, lon1: 12, lat0: 0, lat1: 20 }, [-40, 40, 2000, 1000]);
  const G = WA.P(-1.1, 7.9), ACC = WA.P(-0.19, 5.6), GT = [760, 470];
  const camG = (t, s) => { const z = lerp(1.15, 1.55, sineIO(span(t, s.a - .4, s.b + .4))); return { z, P: ([x, y]) => [GT[0] + (x - G[0]) * z, GT[1] + (y - G[1]) * z] }; };
  const S13 = { id: '2.13', out: { k: 'iris', lead: .3, dur: 1.1, pushA: .6, c: (t, s) => [...camG(t, s).P(ACC), 22] },
    draw(ctx, t, s) {
      const r13 = s.r('2.13'), gu = span(t, s.a - .3, s.a + .7), cam = camG(t, s);
      sea(ctx); K.stars(ctx, 213, 40, t, [0, 0, W, H], .35);
      ctx.save(); ctx.translate(GT[0], GT[1]); ctx.scale(cam.z, cam.z); ctx.translate(-G[0], -G[1]);
      K.mapDraw(ctx, WA, { land: LAND, landA: .9, lw: 1.2, shapes: [
        ...['CIV', 'BFA', 'TGO', 'BEN', 'NGA', 'MLI'].map((id) => [id, mixHex(STONE.base, STONE.lit, .35), rgba(STEEL.lit, .45), .9]),
        ['GHA', mixHex(STONE.base, GOLD.base, gu), rgba(GOLD.lit, .9 * gu), 1]] });
      K.halo(ctx, G[0], G[1], 140, .45 * gu, GOLD.base, GOLD.core);
      ctx.restore();
      const [ax, ay] = cam.P(ACC), pu = span(t, r13 + .3, r13 + 1);
      K.halo(ctx, ax, ay, 46, .8 * pu, GOLD.base, GOLD.core); ctx.fillStyle = rgba(GOLD.core, pu); ctx.beginPath(); ctx.arc(ax, ay, 7, 0, 7); ctx.fill();
      big(ctx, 'Ghana', 1180, 430, 120, span(t, s.a - .1, s.a + .5));
      caps(ctx, 'LATE NOVEMBER 2026', 1186, 500, span(t, r13 + .2, r13 + .8), { size: 34, col: GOLD.lit, spacing: .22 });
    } };

  // ================================================================ S14 TRANSFERS STALL
  const PX = [330, 650, 960, 1270, 1590], CARD = (i) => [PX[i] - 145, 390 + (i % 2) * 44, 290, 150], STOP = [.42, .66, .38, .71, .55];
  const S14 = { id: '2.14', out: { k: 'portal', lead: .3, dur: 1.15, ease: sineIO, fadeFrom: .05, fadeTo: .5, win: CARD(2) },
    draw(ctx, t, s) {
      const r14 = s.r('2.14'), tApp = s.w('apps', 0, r14 + 1.6), tSt = s.w('stall', 0, r14 + 3.4);
      const cam = { x: lerp(40, -40, sineIO(span(t, s.a, s.b))), y: 0, z: 1 };
      K.SKY(ctx); K.view(ctx, cam, .12, () => K.stars(ctx, 214, 90, t, [-100, -60, W + 200, 560], .7));
      K.view(ctx, cam, .35, () => K.skyline(ctx, 780, t, 14));
      K.view(ctx, cam, 1, () => {
        ctx.fillStyle = K.lin(ctx, 0, 800, 0, H, [[0, '#141f5c'], [1, '#070b28']]); ctx.fillRect(-W, 806, W * 3, H); ctx.fillStyle = rgba('#8fb0ff', .1); ctx.fillRect(-W, 806, W * 3, 2);
        PX.forEach((x, i) => {
          const hd = K.person(ctx, x, 990, 330 - (i % 2) * 20, { pose: 'hold', dir: i < 2 ? 1 : -1, light: 1, back: .55 }), [hx, hy] = hd.R;
          const ph = span(t, tApp - .6 + i * .12, tApp + i * .12);
          K.halo(ctx, hx, hy - 10, 60, .55 * ph, '#5f86ff', '#cfe0ff'); ctx.fillStyle = rgba('#cfe0ff', .9 * ph); ctx.beginPath(); ctx.roundRect(hx - 9, hy - 30, 18, 30, 3); ctx.fill();
          // the transfer card over the head: a bank icon, TRANSFER, the bar that fills and stops
          const [cx, cy, cw, ch] = CARD(i), cu = span(t, tApp - .2 + i * .15, tApp + .4 + i * .15); if (cu <= 0) return;
          const stopped = span(t, tSt - .3 + i * .08, tSt + .1 + i * .08), fill = STOP[i] * sineIO(span(t, tApp + .2 + i * .15, tSt - .2 + i * .08));
          ctx.save(); ctx.globalAlpha *= cu; ctx.translate(0, (1 - expoOut(cu)) * 20);
          K.panel(ctx, cx, cy, cw, ch, 1, { fill: '#0b1440', fa: .92, edge: STEEL.lit, ea: .5 });
          K.bankIcon(ctx, cx + 42, cy + 58, 46, { lit: .6, t, seed: 40 + i });
          caps(ctx, 'TRANSFER', cx + 76, cy + 50, 1, { size: 22, col: P.cream, spacing: .16 });
          ctx.fillStyle = rgba(STEEL.deep, .9); ctx.fillRect(cx + 22, cy + 94, cw - 44, 16);
          ctx.fillStyle = stopped > 0 ? mixHex(GOLD.lit, STEEL.lit, stopped) : GOLD.lit; ctx.fillRect(cx + 22, cy + 94, (cw - 44) * fill, 16);
          K.pauseIcon(ctx, cx + cw - 36, cy + 42, 16, stopped, { col: CYAN.body });
          ctx.restore();
        });
      });
      caps(ctx, 'CUSTOMERS OF SEVERAL BANKS OPEN THEIR APPS', 960, 170, env(t, r14 - .1, tSt - .2, .4, .3), { size: 30, col: P.cream, align: 'center', spacing: .2 });
      big(ctx, [['Transfers stall', .6]], 960, 260, 104, span(t, tSt - .15, tSt + .45), { align: 'center' });
    } };

  // ================================================================ S15 CONFIRMED · LIMIT DOWN · THE QUOTE · DEPOSITS UNTOUCHED
  const BX = 1250, BW = 200, BY = 760, HI = 420, LO = 170;
  const S15 = { id: '2.15', out: { k: 'slide', lead: .35, dur: 1.1, dir: 1 },
    draw(ctx, t, s) {
      const r15 = s.r('2.15'), r16 = s.r('2.16'), r17 = s.r('2.17'), tLow = s.w('lowers', 0, r15 + 3), tCyb = s.w('confirms', 0, r15 + .9);
      K.ground(ctx, t, { glow: [960, 470, 1000, .38], stars: 40, seed: 215 });
      const away = sineIO(span(t, r16 - .35, r16 + .3)), push = 1 + .03 * sineIO(span(t, s.a, r16));
      if (away < 1) { ctx.save(); ctx.globalAlpha *= 1 - away; K.zoomAt(ctx, push - .08 * away, 960, 500);
        K.page(ctx, t, { u: span(t, s.a - .2, s.a + .6), x: 250, y: 190, w: 640, h: 560, head: 'BANK OF GHANA · STATEMENTS', title: 'Cyberattacks confirmed', date: '28 AND 29 NOV 2026', lines: ['', '', '', '', ''], marks: [{ line: 0, u: span(t, tCyb, tCyb + .7) }], seed: 15 });
        // the daily limit bar: tall, steps down on "lowers" (the old height stays as a dashed outline)
        const bu = span(t, r15 + 1, r15 + 1.7), dn = expoOut(span(t, tLow - .1, tLow + .6)), h = lerp(HI, LO, dn);
        if (bu > 0) { ctx.save(); ctx.globalAlpha *= bu;
          caps(ctx, 'DAILY LIMIT', BX + BW / 2, BY - HI - 70, 1, { size: 30, col: P.cream, align: 'center', spacing: .2 });
          caps(ctx, 'DIGITAL TRANSACTIONS', BX + BW / 2, BY - HI - 34, 1, { size: 20, col: INK.sub, align: 'center', spacing: .18 });
          ctx.fillStyle = rgba(STEEL.lit, .35); ctx.fillRect(BX - 60, BY, BW + 120, 3);
          ctx.fillStyle = K.lin(ctx, 0, BY - h, 0, BY, [[0, GOLD.lit], [1, GOLD.shade]]); ctx.fillRect(BX, BY - h * expoOut(bu), BW, h * expoOut(bu));
          if (dn > 0) { ctx.setLineDash([10, 8]); ctx.strokeStyle = rgba(P.cream, .55 * dn); ctx.lineWidth = 2; ctx.strokeRect(BX, BY - HI, BW, HI - h); ctx.setLineDash([]);
            ctx.strokeStyle = rgba(CYAN.body, dn); ctx.lineWidth = 6; ctx.lineCap = 'round'; const ax = BX + BW + 60; ctx.beginPath(); ctx.moveTo(ax, BY - HI + 20); ctx.lineTo(ax, BY - LO - 30); ctx.moveTo(ax - 22, BY - LO - 54); ctx.lineTo(ax, BY - LO - 30); ctx.lineTo(ax + 22, BY - LO - 54); ctx.stroke();
            caps(ctx, 'TEMPORARILY LOWERED', BX + BW / 2, BY + 52, span(dn, .3, 1), { size: 24, col: CYAN.body, align: 'center', spacing: .18 }); }
          ctx.restore(); }
        ctx.restore(); }
      // 2.16 the governor's words
      const qa = span(t, r16 + .05, r16 + .5) * (1 - span(t, r17 - .35, r17));   // after the page has gone (away ends r16 + .3)
      if (qa > 0) {   // who speaks, from the row start on (no empty frame before the first quoted word): the central bank, its governor
        K.bankIcon(ctx, 960, 292, 170, { a: qa, lit: .55, glow: .5, t, seed: 216 });
        caps(ctx, 'ITS GOVERNOR SPEAKS OF', 960, 352, qa, { size: 30, col: INK.sub, align: 'center', spacing: .2 });
        K.quoteSync(ctx, t, { quote: 'agent swarm cyber-attacks', times: K.wordTimes(Tm, '2.16', 'agent swarm cyber-attacks', r16 + 1.4), x: 960, y: 486, size: 104, w: 1600, name: 'GOVERNOR, BANK OF GHANA', a: qa }); }
      // 2.17 the deposits: a coin stack, a gold tick
      const du = span(t, r17 - .2, r17 + .5), tk = span(t, r17 + 1.6, r17 + 2.2);
      if (du > 0) { const e = expoOut(du); ctx.save(); ctx.globalAlpha *= du; ctx.translate(0, (1 - e) * 30);
        K.halo(ctx, 900, 560, 260, .4, GOLD.base, GOLD.core);
        for (let i = 0; i < 3; i++) Q.coinStack(ctx, 800 + i * 100, 680 - (i === 1 ? 20 : 0), 56, 7 + (i % 2) * 3);
        Q.tick(ctx, 1150, 520, 120, tk);
        ctx.restore();
        big(ctx, 'Deposits', 960, 250, 104, du, { align: 'center' });
        caps(ctx, 'NO SIGN THEY WERE TOUCHED', 960, 320, span(t, r17 + 1.4, r17 + 2), { size: 36, col: GOLD.lit, align: 'center', spacing: .2 }); }
    } };

  // ================================================================ S18 THE UNITED STATES: NOT BANKS · 17 STATES · MARYLAND · THE ORDER
  const US = K.mapFrame({ lon0: -125, lon1: -66, lat0: 24, lat1: 50 }, [440, 130, 1040, 560]);
  const MD = US.P(-76.75, 39.05), DC = US.P(-77.03, 38.9), MDT = [660, 470], ZM = 2.7;
  const camUS = (t, s) => { const r21 = s.r('2.21'), u = sineIO(span(t, r21 - .4, r21 + 1.4)), z = lerp(1, ZM, u), c = [lerp(MD[0], MDT[0], u), lerp(MD[1], MDT[1], u)];
    return { z, c, P: ([x, y]) => [c[0] + (x - MD[0]) * z, c[1] + (y - MD[1]) * z] }; };
  const S18 = { id: '2.18', out: { k: 'iris', lead: .3, dur: 1.15, pushA: .5, c: (t, s) => [...camUS(t, s).P(DC), 18] },
    draw(ctx, t, s) {
      const r18 = s.r('2.18'), r19 = s.r('2.19'), r20 = s.r('2.20'), r21 = s.r('2.21'), r22 = s.r('2.22'), r23 = s.r('2.23');
      const t17 = s.w('seventeen', 0, r20 + 3.4), tAI = s.w('incidents', 0, r22 + 2.8) - .95, tGuard = s.w('National', 0, r21 + 3.2);
      const cam = camUS(t, s), mu = span(t, s.a - .3, s.a + .8), dim = 1 - .62 * env(t, r19 - .2, r20 - .15, .4, .4), mdu = span(t, r21 - .1, r21 + .9);
      const pulse = env(t, r20 - .1, r21 - .2, .5, .5) * (.6 + .4 * Math.sin(t * 3));
      sea(ctx); K.stars(ctx, 218, 50, t, [0, 0, W, H], .4);
      ctx.save(); ctx.globalAlpha *= mu * dim; ctx.translate(cam.c[0], cam.c[1]); ctx.scale(cam.z, cam.z); ctx.translate(-MD[0], -MD[1]);
      K.mapDraw(ctx, US, { land: LAND, landA: .8, lw: 1.1 / cam.z, shapes: [
        ...K.US_STATES.map((id) => [id, mixHex(STONE.base, STONE.lit, .3), rgba(pulse > 0 ? mixHex(STEEL.lit, CYAN.body, pulse) : STEEL.lit, .4 + .4 * pulse), 1]),
        ['US-MD', mixHex(STONE.base, GOLD.base, mdu), rgba(GOLD.lit, mdu), mdu]] });
      if (mdu > 0) K.halo(ctx, MD[0], MD[1], 40, .5 * mdu, GOLD.base, GOLD.core);
      const dcu = span(t, r23 + 1.2, r23 + 1.9); if (dcu > 0) { K.halo(ctx, DC[0], DC[1], 14, .9 * dcu, GOLD.base, GOLD.core); ctx.fillStyle = rgba(GOLD.core, dcu); ctx.beginPath(); ctx.arc(DC[0], DC[1], 2.6, 0, 7); ctx.fill(); }
      ctx.restore();
      // 2.18 title under the map
      big(ctx, 'United States', 960, 770, 76, env(t, r18 - .1, r19 - .2, .4, .3), { align: 'center' });
      caps(ctx, 'EARLY DECEMBER 2026', 960, 816, env(t, r18 + .3, r19 - .2, .4, .3), { size: 28, col: GOLD.lit, align: 'center', spacing: .22 });
      // 2.19 not banks: a bank struck · an office that pays people
      const fu = env(t, r19 - .15, r20 - .2, .4, .35);
      if (fu > 0) { ctx.save(); ctx.globalAlpha *= fu;
        K.bankIcon(ctx, 620, 600, 260, { lit: .4, t, seed: 21 }); Q.strike(ctx, 480, 640, 760, 380, span(t, r19 + .25, r19 + .7), { col: P.cream, lw: 10 });
        caps(ctx, 'NOT BANKS', 620, 690, 1, { size: 34, col: P.cream, align: 'center', spacing: .2 });
        K.labBuilding(ctx, 1040, 600, 220, 200, t, { lit: 1, seed: 19 });
        const pay = span(t, r19 + 1, r19 + 2.2);
        [1420, 1540, 1660].forEach((x, i) => { K.person(ctx, x, 610, 110, { pose: 'stand', dir: -1, light: 1, back: .5 });
          const k = span(pay, i * .15, .55 + i * .15); if (k <= 0) return; ctx.strokeStyle = rgba(GOLD.lit, .7); ctx.lineWidth = 3; ctx.setLineDash([6, 8]); ctx.lineDashOffset = -t * 30;
          ctx.beginPath(); ctx.moveTo(1260, 520); ctx.quadraticCurveTo((1260 + x) / 2, 420 - i * 20, lerp(1260, x, k), lerp(520, 520, k)); ctx.stroke(); ctx.setLineDash([]); if (k >= 1) Q.coin(ctx, x, 470, 14); });
        caps(ctx, 'SYSTEMS THAT PAY PEOPLE', 1350, 690, span(t, r19 + .9, r19 + 1.5), { size: 34, col: GOLD.lit, align: 'center', spacing: .2 });
        ctx.restore(); }
      // 2.20 17 markers count up in a row under the map (the states are not named)
      const cu = env(t, r20 - .1, r21 - .2, .4, .4);
      if (cu > 0) { const k = span(t, r20 + .4, t17 + .3);
        for (let i = 0; i < 17; i++) { const x = 960 + (i - 8) * 52, on = span(k, i / 17, i / 17 + .08); ctx.save(); ctx.globalAlpha *= cu;
          ctx.fillStyle = rgba(on > 0 ? CYAN.body : STEEL.lit, on > 0 ? .9 : .25); ctx.beginPath(); ctx.arc(x, 742, 9, Math.PI, 0); ctx.lineTo(x, 764); ctx.closePath(); ctx.fill(); if (on > 0) K.halo(ctx, x, 738, 26, .5 * on, CYAN.deep, CYAN.body); ctx.restore(); }
        ctx.save(); ctx.globalAlpha *= cu; Q.count(ctx, 17, 1690, 450, 150, span(t, r20 + .4, t17 + .3), { pre: '≥ ' }); ctx.restore();
        caps(ctx, 'STATES', 1690, 520, cu * span(t, t17 - .2, t17 + .3), { size: 34, col: P.cream, align: 'center', spacing: .24 });
        caps(ctx, 'UNEMPLOYMENT SYSTEMS', 960, 816, cu * span(t, r20 + .2, r20 + .8), { size: 30, col: CYAN.body, align: 'center', spacing: .2 });
        caps(ctx, 'ATTACKED IN', 1690, 330, cu * span(t, r20 + .3, r20 + .9), { size: 24, col: INK.sub, align: 'center', spacing: .2 }); }
      // 2.21 Maryland: state of emergency, the Guard's cyber units
      const ma = env(t, r21 + .3, r22 - .25, .5, .35);
      if (ma > 0) { big(ctx, 'Maryland', 1060, 330, 104, ma);
        caps(ctx, 'STATE OF EMERGENCY', 1066, 400, ma * span(t, r21 + .9, r21 + 1.5), { size: 36, col: GOLD.lit, spacing: .22 });
        const gu = ma * span(t, tGuard - .3, tGuard + .3); K.shield(ctx, 1110, 540, 50, gu, { tick: 0 });
        caps(ctx, 'NATIONAL GUARD', 1190, 528, gu, { size: 30, col: P.cream, spacing: .2 }); caps(ctx, 'CYBER UNITS', 1190, 570, gu, { size: 30, col: P.cream, spacing: .2 }); }
      // 2.22 the order page, one line marked · 2.23 NOT CONFIRMED YET
      const pu = span(t, r22 - .25, r22 + .5);
      if (pu > 0) { K.page(ctx, t, { u: pu, x: 1060, y: 170, w: 680, h: 600, head: 'STATE OF MARYLAND', title: 'Executive Order', date: '11 DEC 2026', size: 34, lines: ['', '“A.I.-driven incidents”', '', ''], marks: [{ line: 1, u: span(t, tAI - .2, tAI + .5) }], seed: 22 });
        const su = span(t, r23 - .05, r23 + .45); if (su > 0) K.gstamp(ctx, 'NOT CONFIRMED YET', 1400, 640, su, { size: 40, col: GOLD.shade }); }
    } };

  // ================================================================ S24 THE PRESS ROOM: “ADVANCES IN SUPERINTELLIGENCE” → the clip
  const SR = [620, 150, 680, 383], SC = [960, 341];
  const zP = (t, s) => { const r26 = s.r('2.26'); return 1 + .05 * sineIO(span(t, s.a, r26 - .2)) + .2 * sineIO(span(t, r26 - .2, s.b + .4)); };
  const scr = (z) => [SC[0] + (SR[0] - SC[0]) * z, SC[1] + (SR[1] - SC[1]) * z, SR[2] * z, SR[3] * z];
  const S24 = { id: '2.24', out: { k: 'portal', lead: .3, dur: 1.15, ease: sineIO, fadeFrom: .05, fadeTo: .4, win: (t, s) => scr(zP(t, s)) },
    draw(ctx, t, s) {
      const r24 = s.r('2.24'), r25 = s.r('2.25'), r26 = s.r('2.26'), tCh = s.w('chair', 0, r24 + 1.4), tPr = s.w('press', 0, r24 + 4.6);
      const z = zP(t, s), qa = span(t, r25 - .2, r25 + .2) * (1 - span(t, r26 - .1, r26 + .3));
      ctx.save(); K.zoomAt(ctx, z, SC[0], SC[1]);
      K.pressRoom(ctx, t, { flash: 1 - qa * .7, screen(c, [x, y, w, h]) {
        const iu = span(t, s.a - .2, s.a + .5) * (1 - span(t, r25 - .3, r25 + .1)), hu = span(t, r26, r26 + .45);
        c.fillStyle = K.lin(c, x, y, x + w, y + h, [[0, '#1c2c74'], [1, '#101a4c']]); c.fillRect(x, y, w, h);
        K.halo(c, x + w / 2, y + h * .45, w * .6, .35, '#2a4fb0', '#8fb0ff');
        caps(c, 'THE CHAIR OF THE', x + w / 2, y + 120, iu * span(t, tCh - .3, tCh + .3), { size: 28, col: INK.sub, align: 'center', spacing: .24 });
        big(c, 'Federal Reserve', x + w / 2, y + 210, 80, iu * span(t, tCh, tCh + .5), { align: 'center' });
        caps(c, 'FACES THE PRESS', x + w / 2, y + 280, iu * span(t, tPr - .3, tPr + .3), { size: 28, col: GOLD.lit, align: 'center', spacing: .24 });
        caps(c, 'AND HE SAID THIS', x + w / 2, y + h / 2 + 12, hu * (1 - span(t, s.b - .2, s.b + .3)), { size: 34, col: P.cream, align: 'center', spacing: .24 });
      } });
      ctx.restore();
      if (qa > 0) { Q.backing(ctx, 960, 330, 1500, 300, qa);
        K.quoteSync(ctx, t, { quote: 'advances in superintelligence', times: K.wordTimes(Tm, '2.25', 'advances in superintelligence', r25 + 1), x: 960, y: 330, size: 92, w: 1600, name: 'THE CHAIR OF THE FEDERAL RESERVE', a: qa }); }
    } };

  return [S13, S14, S15, S18, S24];
}
