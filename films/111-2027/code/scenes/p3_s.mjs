// Film 111 · P3 · Schluss S.01–S.25 + END (Schluss-Anker S.07–S.09/S.19, Endkarte) · 14:41–16:13 (anchors: row ids + phrases only)
// SHOTS (Träger in brackets):
// E1 'S.01' [PULL out of 5.60's kitchen table into your lit window] callback H.11: your window from outside, the machines' ten light pages on
//      the horizon, the cyan stream flows to you (HOW MUCH REACHES YOU?) · S.02 a paycheck card slides out of the window, the stream thins into
//      a cyan sliver on it (VERY LITTLE) · S.03 the sliver pulses (NOT YET) · S.04 you step out under the stream and take pages as far as you
//      reach, a gold gauge fills (WHAT YOU KNOW · AS MUCH AS YOU CHOOSE); the pages in your hand gather into a light panel   [PORTAL into it]
// E2 'S.05' the panel is the wall screen of the checking room; pull back: you at the screen, the ten pages come out up close (YOU SEE THEM
//      UP CLOSE) · S.06 pull back out of the room: outside a crowd waits in front of a NEWS ticker · S.07 the ticker folds into the light pad,
//      it turns ten pages (THE MACHINES · 10) · S.08 your paper calendar drops in beside it, turns one (THE WORLD · 1) · S.09 WOW (largest of
//      the film): both collapse into stacks, 10 slabs of light against 1 of paper; the gap fills with gold, you step into it, the camera pulls
//      back (YOUR HEAD START)                                                                                   [PULL back into your window]
// E4 'S.10' the night of H.01: your window, snow, the lamp · S.11 a WARNING sign comes down on its chains · S.12 it turns to its warm side
//      (a moon) · S.13 pan to the machines on the horizon, pages flicking, awake · S.14 the stream to your window passes three gates PILOT ·
//      REGULATOR · MEETING, each slows it · S.15 the MEETING gate glows gold · S.16 your lamp goes out calmly         [IRIS out of the window]
// E5 'S.17' the meeting table at the big window, one empty chair, a gold YOU tag drops on it · S.18 the table goes, a room full of people at
//      the window, the bulb wire above: NEW YEAR'S EVE 2027 · THE BET RUNS OUT, count 10 → 2 · S.19 the 1 becomes your calendar 2027, every
//      page written (YOUR ONE YEAR) · S.20 it slides right, the light pad slides in left, the channel's gold eye between them looks at both ·
//      S.21 the eye pulses · S.22 it becomes SUBSCRIBE, click, SUBSCRIBED · S.23 it clones into three frames sketch → flat → finished ·
//      S.24 a SOON tag drops on the last · S.25 the pinned comment card (WAITLIST) · END the card lands on the last page of the calendar in
//      your room and the camera pulls back: first light of 1 January, snow, the disc small and calm; side thirds free, no text
import * as K from '../lib/f111_kit.mjs';
import * as Q from '../lib/f111_p3.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, smooth, sineIO, quartIO, expoOut, expoIn, lin, CYAN, PAPER, INK, GOLD, STEEL } = K;
const { say, lab, WIN, DSK, BASE } = Q;

export const ROWS = ["S.01", "S.02", "S.03", "S.04", "S.05", "S.06", "S.07", "S.08", "S.09", "S.10", "S.11", "S.12", "S.13", "S.14", "S.15", "S.16", "S.17", "S.18", "S.19", "S.20", "S.21", "S.22", "S.23", "S.24", "S.25", "END"];

const P0 = [DSK.x + 70, DSK.y - 40], WINE = [WIN[0] - 6, WIN[1] + 70], SPATH = [P0, [760, 420], [1080, 470], WINE];
const scrRect = (c, [x, y, w, h]) => { const p = Q.toScr(c, x, y); return [p[0], p[1], w * c.z, h * c.z]; };
// what you see through your window from outside: the warm room, a lamp, a small tree (o.lamp 0..1)
function windowInside(ctx, [x, y, w, h], t, lamp = 1) {
  ctx.fillStyle = lin(ctx, 0, y, 0, y + h, [[0, mixHex('#1a1f48', '#5a4048', lamp)], [1, mixHex('#141a40', '#3a2a40', lamp)]]); ctx.fillRect(x, y, w, h);
  if (lamp > 0) K.halo(ctx, x + w * .7, y + h * .35, w * .7, .55 * lamp, P.halo0, '#fff0c8');
  ctx.fillStyle = '#0d1236'; ctx.fillRect(x + w * .7 - 2, y + h * .38, 4, h * .62); ctx.beginPath(); ctx.moveTo(x + w * .64, y + h * .38); ctx.lineTo(x + w * .76, y + h * .38); ctx.lineTo(x + w * .73, y + h * .24); ctx.lineTo(x + w * .67, y + h * .24); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#0f163c'; for (let k = 0; k < 3; k++) { const tw = w * (.16 - k * .04), ty = y + h * (.5 + k * .14); ctx.beginPath(); ctx.moveTo(x + w * .24, ty - h * .2); ctx.lineTo(x + w * .24 + tw, ty); ctx.lineTo(x + w * .24 - tw, ty); ctx.closePath(); ctx.fill(); }
  ctx.fillStyle = rgba(GOLD.lit, .5 * lamp + .2); ctx.beginPath(); ctx.arc(x + w * .24, y + h * .28, 3, 0, 7); ctx.fill();
}

export default async function p3_s(Tm, R) {
  const G = (ph, after, nth = 0) => { try { return Tm.G(ph, nth, after - .3); } catch { console.warn(`[p3_s] phrase not found: "${ph}"`); return after + 1; } };
  const r = (id) => R[id];
  const shots = [];

  // ================================================================ E1 · S.01–S.04 how much reaches you · paycheck · what you know
  {
    const r1 = r('S.01'), r2 = r('S.02'), r3 = r('S.03'), r4 = r('S.04'), r5 = r('S.05');
    const tHow = G('how much', r1), tReach = G('reach you', r1), tPay = G('paycheck', r2), tVery = G('very little', r2), tNot = G('Not yet', r3);
    const tKnow = G('know', r4), tMuch = G('as much as', r4), tChoose = G('choose', r4);
    const CK = [900, 330, 520, 300], PANEL = [1128, 476, 112, 63], GAU = [1030, 660, 36, 200], YX = 1196;
    const camS = (t) => Q.cam(t, [[r1, Q.HOME], [r2 - .3, { x: 1000, y: 540, z: 1.03 }], [r2 + .7, { x: 1160, y: 490, z: 1.3 }, 'q'], [r4 - .3, { x: 1165, y: 495, z: 1.33 }],
      [r4 + .8, { x: 1170, y: 668, z: 1.32 }, 'q'], [r5, { x: 1175, y: 640, z: 1.4 }]], .8);
    const cardIn = (t) => quartIO(span(t, tPay - .5, tPay + .35)), cardOut = (t) => span(t, r4 - .5, r4 + .35) ** 2;
    const SP = (t) => { const k = cardIn(t) * (1 - cardOut(t)), [sx, sy] = Q.sliverAt(CK); return [P0, [760, 420], [lerp(1080, 1130, k), lerp(470, 452, k)], [lerp(WINE[0], sx, k), lerp(WINE[1], sy, k)]]; };
    const PG = [[tKnow - .5, .6], [tKnow - .12, .67], [tKnow + .25, .73], [tMuch - .2, .62], [tMuch + .08, .7], [tMuch + .34, .77], [tChoose - .22, .64], [tChoose + .04, .71]];
    shots.push({ id: 'S.01', out: { k: 'portal', lead: .75, dur: 1.25, ease: sineIO, win: (t) => scrRect(camS(t), PANEL) },
      draw(ctx, t) {
        const c = camS(t); K.night(ctx, t, { glow: [900, 620, 1200, .45], warm: .25, snow: .8, seed: 21 });
        let hand = null;
        Q.withCam(ctx, c, () => {
          Q.street(ctx, BASE);
          Q.machines(ctx, t, { u: 1, ring: 1 });
          const kit = 1 - span(t, r1 + .9, r1 + 2.1);
          Q.houses(ctx, t, BASE, { win: WIN, lit: 1, inside: (cx, w) => { windowInside(cx, w, t, 1); if (kit > 0) { cx.save(); cx.globalAlpha *= kit; cx.translate(w[0], w[1]); cx.scale(w[2] / W, w[3] / H); Q.kitchenTop(cx, t, { x: 960, y: 520, r: 300 }); cx.restore(); } } });
          // the stream: light pages → your window; thins into the paycheck's sliver (S.02), back to the window when the card goes (S.04)
          const sp = SP(t), thin = cardIn(t) * (1 - cardOut(t));
          Q.stream(ctx, sp, t, span(t, tHow - .9, tReach - .2) + (t > tReach ? 1 : 0), { w0: 44, w1: lerp(2.4, 1.6, thin), pow: .45 });
          // the paycheck card slides out of your window (S.02), the sliver pulses on NOT YET (S.03), the card drops away (S.04)
          const ci = cardIn(t), co = cardOut(t);
          if (ci > 0 && co < 1) { const rc = Q.rl([WIN[0] + 40, WIN[1] + 20, 208, 120], CK, ci); rc[1] += co * 480; rc[0] -= co * 140;
            Q.paper(ctx, rc[0], rc[1], rc[2], rc[3], { rot: -.015 * ci + co * .25, a: clamp(ci * 3) * (1 - span(co, .3, .9)), draw: (cx, w, h) => Q.paycheckFace(cx, w, h, { sl: span(t, tVery - .45, tVery), pulse: Math.sin(Math.PI * span(t, tNot - .1, tNot + .5)) }) }); }
          // S.04: you step out under the stream and reach; pages come to your hand; the gauge fills
          const wk = span(t, r4 - .7, r4 + .35);
          if (wk > 0) { const x = lerp(1340, YX, sineIO(wk)), walking = wk < 1, rk = span(t, tKnow - .75, tKnow - .35), mk = span(t, tMuch - .3, tMuch + .1) * (1 - .4 * span(t, r5 - .6, r5));
            ctx.save(); ctx.globalAlpha *= clamp(wk * 4);
            const hs = K.you(ctx, x, BASE, 280, t, walking ? { pose: 'walk', walk: (x - YX) / 55, dir: -1 } : { dir: -1, look: .55 + .3 * mk, back: .25, armR: [lerp(.25, 2.45, rk) + .35 * mk, lerp(.2, 2.6, rk) + .35 * mk], armL: [-.15, -.25] });
            hand = hs && hs.R; ctx.restore(); }
          const fill = PG.reduce((a, [t0]) => a + expoOut(span(t, t0 + .5, t0 + .85)), 0) / PG.length * .92;
          Q.gauge(ctx, GAU[0], GAU[1], GAU[2], GAU[3], fill, t, { a: span(t, tKnow - .9, tKnow - .4) });
          if (hand) for (const [t0, s0] of PG) { const k = span(t, t0, t0 + .55); if (k <= 0 || k >= 1) continue; const [sx, sy] = Q.bz(sp, s0), e = sineIO(k);
            Q.lightSheet(ctx, lerp(sx, hand[0], e), lerp(sy, hand[1], e) - Math.sin(Math.PI * k) * 46, k * 1.2, 26, 34, 1 - span(k, .82, 1)); }
          if (hand) { const hk = span(t, tKnow - .5, tKnow); if (hk > 0) K.halo(ctx, hand[0], hand[1], 60, .3 * hk * (.8 + .2 * Math.sin(t * 5)), CYAN.body, CYAN.core); }
          // the pages in your hand gather into a small light panel (the next shot's screen)
          const pg = span(t, r5 - 1.15, r5 - .7); if (pg > 0 && hand) { const rc = Q.rl([hand[0] - 10, hand[1] - 8, 20, 12], PANEL, expoOut(pg));
            ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, 0, rc[1], 0, rc[1] + rc[3], [[0, rgba(CYAN.core, .55)], [1, rgba(CYAN.body, .3)]]); Q.rr(ctx, rc[0], rc[1], rc[2], rc[3], 4); ctx.fill();
            ctx.strokeStyle = rgba(CYAN.core, .9); ctx.lineWidth = 2; ctx.stroke(); ctx.restore(); K.halo(ctx, rc[0] + rc[2] / 2, rc[1] + rc[3] / 2, rc[2] * 1.4, .35 * pg, CYAN.body, CYAN.core); }
        });
        lab(ctx, 'HOW MUCH REACHES YOU?', 1420, 812, t, tHow - .1, { t1: r2 - .25 });
        lab(ctx, 'VERY LITTLE', 960, 780, t, tVery - .05, { t1: r4 - .4 });
        lab(ctx, 'NOT YET', 960, 816, t, tNot - .05, { gold: true, size: 22, t1: r4 - .4 });
        { const p = Q.toScr(c, GAU[0] - 18, GAU[1] + 60); lab(ctx, 'WHAT YOU KNOW', p[0], p[1], t, tKnow - .05, { size: 22, align: 'right', t1: r5 - .7 });
          lab(ctx, 'AS MUCH AS YOU CHOOSE', p[0], p[1] + 44, t, tMuch - .05, { size: 22, gold: true, align: 'right', t1: r5 - .6 }); }
      } });
  }

  // ================================================================ E2 · S.05–S.09 the checking room · waiting for the news · 10 : 1 · YOUR HEAD START (WOW)
  {
    const r5 = r('S.05'), r6 = r('S.06'), r7 = r('S.07'), r8 = r('S.08'), r9 = r('S.09'), r10 = r('S.10');
    const tChecked = G('checked', r5), tSee = G('you see', r5), tTenY = G('ten years', r5), tClose = G('up close', r5);
    const tPeople = G('people', r6), tNews = G('news', r6), tMach7 = G('machines', r7), tTen7 = G('ten years', r7), tWorld = G('world', r8), tOne8 = G('one', r8);
    const tGap = G('gap', r9), tHead = G('head start', r9);
    const [sx, sy, sw, sh] = Q.SC, PADC = [700, 418], PADW = 260, PADR = [PADC[0] - PADW / 2, PADC[1] - PADW * .6, PADW, PADW * 1.2], NAIL = [1220, 232], CALW = 300, FLR = 790, SLW = 300, SLH = 50;
    const camR = (t) => Q.cam(t, [[r5 - .8, { x: sx + sw / 2, y: sy + sh / 2, z: W / sw }], [r5 + .1, { x: sx + sw / 2, y: sy + sh / 2, z: W / sw }], [tChecked + .3, { x: 1462, y: 516, z: 2.05 }, 's'],
      [tTenY - .2, { x: 1458, y: 500, z: 2.15 }], [tClose + .35, { x: 1450, y: 452, z: 2.55 }], [r6 + .15, { x: 1450, y: 456, z: 2.5 }], [r6 + 1.4, { x: 960, y: 540, z: 1 }, 'q'],
      [r9 - .1, { x: 960, y: 534, z: 1.01 }], [tGap + .45, { x: 1080, y: 556, z: 1.1 }, 'q'], [tHead + .35, { x: 975, y: 500, z: .88 }, 'q'], [r10 + .6, { x: 980, y: 504, z: .9 }]], 1);
    const tens = (i, k) => { const a = lerp(-1.15, 1.15, i / 9), rad = 250 * k; return [sx + sw / 2 + Math.sin(a) * rad * 1.25, sy + sh / 2 - 30 * k + (1 - Math.cos(a)) * rad * .35]; };
    shots.push({ id: 'S.05', out: { k: 'pull', lead: .8, dur: 1.4, ease: sineIO, fadeFrom: .55, fadeTo: .95, radius: 4, win: WIN },
      draw(ctx, t) {
        const c = camR(t); Q.grd(ctx, t);
        const outA = 1 - span(t, r7 - .25, r7 + .5), slide = expoIn(span(t, r7 - .25, r7 + .5)) * 40, closeU = quartIO(span(t, tTenY - .35, tClose + .25)) * (1 - span(t, r6 - .1, r6 + .6));
        Q.withCam(ctx, c, () => {
          // the hall floor and the crowd outside (S.06), the ticker
          if (outA > 0) { ctx.save(); ctx.globalAlpha *= outA; ctx.translate(0, slide);
            ctx.fillStyle = lin(ctx, 0, 720, 0, 1100, [[0, '#121845'], [1, '#090d2c']]); ctx.fillRect(-800, 720, W + 1600, 700); ctx.fillStyle = rgba(P.cream, .2); ctx.fillRect(-800, 720, W + 1600, 2);
            Q.ticker(ctx, t, { u: span(t, r6 - .3, r6 + .7), a: 1 - span(t, r7 - .3, r7) });
            Q.crowd(ctx, t, { x0: 170, x1: 1010, base: 716, n: 15, h: 120, look: .6, in: span(t, r6 - .2, tPeople + .5), depth: 18, seed: 606 });
            // the checking room: the screen shows the ten pages small; on "ten years up close" they come out of it
            Q.checkRoom(ctx, t, { look: closeU, screen: (cx, [x, y, w, h]) => { for (let i = 0; i < 10; i++) Q.lightSheet(cx, x + 34 + i * 28, y + h / 2 + Math.sin(t * 2 + i) * 2, 0, 22, 30, .9 * (1 - closeU)); } });
            ctx.restore(); }
          if (closeU > 0) for (let i = 0; i < 10; i++) { const [x, y] = tens(i, expoOut(clamp(closeU * 1.3 - i * .03))); Q.lightSheet(ctx, x, y, lerp(-.5, .5, i / 9) * closeU, lerp(22, 62, closeU), lerp(30, 84, closeU), closeU); }
          // S.07: the ticker folds into the light pad; it turns ten pages
          const mk = quartIO(span(t, r7 - .25, r7 + .45)), padA = span(t, r7 + .2, r7 + .5) * (1 - span(t, r9 - .2, r9 + .25));
          if (mk > 0 && mk < 1) { const rc = Q.rl(Q.TK, PADR, mk); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rgba(CYAN.body, .28 * Math.sin(Math.PI * mk) + .1); Q.rr(ctx, rc[0], rc[1], rc[2], rc[3], 6); ctx.fill(); ctx.strokeStyle = rgba(CYAN.core, .8); ctx.lineWidth = 2; ctx.stroke(); ctx.restore(); }
          if (padA > 0) K.lightCalendar(ctx, PADC[0], PADC[1], t, { w: PADW, flips: K.flipsAt(t, tTen7 - .6, 1.3, 10), count: 10, a: padA });
          // S.08: your paper calendar comes down beside it and turns one page
          const cd = span(t, r8 - .5, r8 + .35), calA = clamp(cd * 3) * (1 - span(t, r9 - .1, r9 + .3));
          if (calA > 0) { ctx.save(); ctx.globalAlpha *= calA; ctx.translate(0, -(1 - expoOut(cd)) * 560);
            K.wallCalendar(ctx, NAIL[0], NAIL[1], t, { w: CALW, page: 0, flip: span(t, tOne8 - .5, tOne8 + .3), lamp: .8 }); ctx.restore();
            const n1 = span(t, tOne8 - .05, tOne8 + .3); if (n1 > 0) K.T(ctx, '1', NAIL[0], 718, { size: 54, serif: true, col: P.cream, align: 'center', a: n1 * calA }); }
          // S.09 WOW: both collapse into stacks on one floor, 10 slabs of light against 1 of paper; the gap above the paper fills with gold
          const fu = span(t, r9 - .35, r9 + .35); if (fu > 0) { ctx.fillStyle = rgba(P.cream, .4 * fu); ctx.fillRect(lerp(960, 470, expoOut(fu)), FLR, lerp(0, 980, expoOut(fu)), 3); }
          Q.slabStack(ctx, PADC[0], FLR, SLW, SLH, 10, t, { kind: 'light', u: 10 * sineIO(span(t, r9 - .25, tGap - .02)) });
          Q.slabStack(ctx, NAIL[0], FLR, SLW, SLH, 1, t, { kind: 'paper', u: span(t, r9 - .1, r9 + .3) });
          const top = FLR - 10 * SLH, base = FLR - SLH, gu = expoOut(span(t, tGap - .1, tGap + .95)), gx = NAIL[0] - SLW / 2;
          const dash = span(t, tGap - .45, tGap - .1); if (dash > 0) { ctx.save(); ctx.globalAlpha *= dash * (1 - gu * .7); ctx.setLineDash([10, 8]); ctx.strokeStyle = rgba(GOLD.lit, .8); ctx.lineWidth = 2.5; ctx.strokeRect(gx, top, SLW, base - top); ctx.restore(); }
          if (gu > 0) { const gh = (base - top) * gu;
            ctx.save(); ctx.globalCompositeOperation = 'lighter';   // light beams from the gold up into the night, and its glow on the floor
            for (let k = 0; k < 5; k++) { const ang = -1.25 + k * .6 + Math.sin(t * .4 + k) * .04, L = 900 * gu, x0 = NAIL[0] + (k - 2) * 50, y0 = base - gh;
              ctx.fillStyle = lin(ctx, x0, y0, x0 + Math.cos(ang - Math.PI / 2) * L, y0 + Math.sin(ang - Math.PI / 2) * L, [[0, rgba(GOLD.lit, .16 * gu)], [1, rgba(GOLD.lit, 0)]]);
              ctx.beginPath(); ctx.moveTo(x0 - 26, y0); ctx.lineTo(x0 + 26, y0); ctx.lineTo(x0 + Math.cos(ang - Math.PI / 2) * L + Math.cos(ang) * 120, y0 + Math.sin(ang - Math.PI / 2) * L + Math.sin(ang) * 120); ctx.lineTo(x0 + Math.cos(ang - Math.PI / 2) * L - Math.cos(ang) * 120, y0 + Math.sin(ang - Math.PI / 2) * L - Math.sin(ang) * 120); ctx.closePath(); ctx.fill(); }
            ctx.fillStyle = K.rad(ctx, NAIL[0], FLR + 6, 420, [[0, rgba(GOLD.base, .45 * gu)], [1, rgba(GOLD.base, 0)]]); ctx.beginPath(); ctx.ellipse(NAIL[0], FLR + 6, 420, 60, 0, 0, 7); ctx.fill(); ctx.restore();
            K.halo(ctx, NAIL[0], base - gh * .6, 620 + 380 * gu, .5 * gu, GOLD.base, GOLD.core);
            ctx.fillStyle = lin(ctx, 0, base - gh, 0, base, [[0, GOLD.lit], [1, GOLD.base]]); ctx.fillRect(gx, base - gh, SLW, gh);
            ctx.fillStyle = rgba('#fff6d6', .8); ctx.fillRect(gx, base - gh, SLW, 3);
            K.dust(ctx, 909, 46, NAIL[0], base - gh * .5, SLW * .5, gh * .5, t, .9 * gu, GOLD.core); }
          // you walk in and step up onto your page, into the gold
          const wk = span(t, tGap + .15, tHead - .2), up = span(t, tHead - .25, tHead + .15);
          if (wk > 0) { const x = lerp(1560, NAIL[0] + 6, sineIO(wk)), y = lerp(FLR, base, sineIO(up)) - Math.sin(Math.PI * up) * 26, walking = wk < 1;
            K.you(ctx, x, y, 132, t, walking ? { pose: 'walk', walk: (x - NAIL[0]) / 26, dir: -1 } : { pose: 'look', look: .8 * span(t, tHead, tHead + .6), back: .2 }); }
        });
        lab(ctx, 'YOU SEE THEM UP CLOSE', 960, 812, t, tClose - .1, { gold: true, t1: r6 - .1 });
        lab(ctx, 'THE MACHINES', PADC[0], 784, t, tMach7 - .05, { col: CYAN.body, size: 22, t1: r9 - .2 });
        lab(ctx, 'THE WORLD', NAIL[0], 784, t, tWorld - .05, { size: 22, t1: r9 - .2 });
        lab(ctx, 'YOUR HEAD START', 960, 186, t, tHead - .08, { gold: true, size: 34, spacing: .24 });
      } });
  }

  // ================================================================ E4 · S.10–S.16 sleep · warning heard again · gates · your lamp goes out
  {
    const r10 = r('S.10'), r11 = r('S.11'), r12 = r('S.12'), r13 = r('S.13'), r14 = r('S.14'), r15 = r('S.15'), r16 = r('S.16'), r17 = r('S.17');
    const tWarn = G('warning', r11), tHear = G('Hear', r12), tAgain = G('again', r12), tWont = G('sleep', r13);
    const tMake = G('make', r14), tReachY = G('reach you', r14), tPilot = G('pilot', r14), tReg = G('regulator', r14), tMeet = G('meeting', r14), tCursed = G('cursed', r14);
    const tGrate = G('grateful', r15), tReason = G('reason', r16), tSleep = G('sleep', r16);
    const GS = [.34, .57, .79], SG = [1060, 330, 380, 130];
    const camN = (t) => Q.cam(t, [[r10, Q.HOME], [r10 + 1.7, { x: 1370, y: 590, z: 1.2 }], [r11 + .15, { x: 1310, y: 566, z: 1.17 }], [tWarn + .35, { x: 1070, y: 430, z: 1.14 }, 'q'], [r12 + .8, { x: 1060, y: 425, z: 1.19 }],
      [r13 + .95, { x: 610, y: 560, z: 1.34 }, 's'], [tWont + .7, { x: 575, y: 566, z: 1.4 }], [tMake + 1.0, { x: 960, y: 556, z: 1.0 }, 'q'], [tCursed + .3, { x: 965, y: 552, z: 1.02 }],
      [tGrate + .35, { x: 1080, y: 540, z: 1.18 }, 'q'], [r16 + .15, { x: 1090, y: 542, z: 1.2 }], [tSleep + .5, { x: 1440, y: 600, z: 1.55 }, 'q'], [r17, { x: 1452, y: 604, z: 1.62 }]], .8);
    const gates = (t) => GS.map((s, k) => { const [x, y] = Q.bz(SPATH, s), tw = [tPilot, tReg, tMeet][k]; return { x, y: y - 30, u: span(t, tw - .35, tw + .3) }; });
    shots.push({ id: 'S.10', out: { k: 'iris', lead: .55, dur: 1.15, c: (t) => { const p = Q.toScr(camN(t), WIN[0] + WIN[2] / 2, WIN[1] + WIN[3] / 2); return [p[0], p[1], 22]; }, flare: [GOLD.core, GOLD.mark] },
      draw(ctx, t) {
        const c = camN(t); K.night(ctx, t, { glow: [900, 600, 1200, .42], warm: .3, snow: 1, seed: 21 });
        const lamp = 1 - .9 * sineIO(span(t, tSleep - .25, tSleep + 1.3)), gs = gates(t);
        Q.withCam(ctx, c, () => {
          Q.street(ctx, BASE);
          Q.machines(ctx, t, { u: 1, ring: 1, flick: span(t, r13 - .2, tWont) * (1 - .6 * span(t, r16, r16 + 1.2)) });
          Q.houses(ctx, t, BASE, { win: WIN, lit: lamp, inside: (cx, w) => windowInside(cx, w, t, lamp) });
          // S.14 the stream to your window through the three gates; every gate slows it
          const g = gs.map((q) => q.u), v1 = 1 - .45 * g[0], v2 = v1 * (1 - .42 * g[1]), v3 = v2 * (1 - .42 * g[2]);
          const sa = span(t, tMake - .6, tMake - .1) * (1 - .45 * span(t, r16, r16 + 1.2));
          if (sa > 0) Q.stream(ctx, SPATH, t, span(t, tMake - .6, tReachY - .1) + (t > tReachY ? 1 : 0), { w0: 40, w1: 2.4, pow: .45, a: sa, warp: Q.gateWarp(GS, [1, v1, v2, v3]),
            slow: (s) => (s < GS[0] ? 1 : s < GS[1] ? lerp(1, .8, g[0]) : s < GS[2] ? lerp(1, .8, g[0]) * lerp(1, .8, g[1]) : lerp(1, .8, g[0]) * lerp(1, .8, g[1]) * lerp(1, .78, g[2])) });
          gs.forEach((q, k) => Q.gate(ctx, q.x, q.y, 86, 230, { u: q.u, gold: k === 2 ? span(t, tGrate - .35, tGrate + .4) * (1 - .5 * span(t, r16 + .5, r16 + 1.5)) : 0 }));
          // S.11–S.12 the warning sign comes down on its chains, swings, turns to its warm side; S.13 it rises away
          const sd = span(t, tWarn - .8, tWarn - .12) * (1 - span(t, r13 - .1, r13 + .8));
          Q.sign(ctx, SG[0], SG[1], SG[2], SG[3], t, { drop: sd, t0: tWarn - .12, turn: sineIO(span(t, tHear - .1, tAgain + 1.05)) });
        });
        gs.forEach((q, k) => { const p = Q.toScr(c, q.x, q.y - 150); lab(ctx, ['PILOT', 'REGULATOR', 'MEETING'][k], p[0], p[1], t, [tPilot, tReg, tMeet][k] - .05, { size: 22, gold: k === 2 && t > tGrate - .3, t1: r16 - .1 }); });
        lab(ctx, 'BE GRATEFUL FOR THOSE MEETINGS', 960, 812, t, tGrate - .1, { gold: true, t1: r16 - .1 });
        lab(ctx, 'THE REASON YOU CAN SLEEP', 960, 812, t, tReason - .1, { t1: r17 - .3 });
      } });
  }

  // ================================================================ E5 · S.17–END a seat · New Year's Eve · your one year · both calendars · subscribe · making-of · END
  {
    const r17 = r('S.17'), r18 = r('S.18'), r19 = r('S.19'), r20 = r('S.20'), r21 = r('S.21'), r22 = r('S.22'), r23 = r('S.23'), r24 = r('S.24'), r25 = r('S.25'), rE = r('END');
    const tSaving = G('saving', r17), tSeat = G('seat', r17), tNYE = G('New Year', r18), t2027 = G('twenty', r18), tBet = G('bet runs out', r18), tRoomF = G('room full', r18), tPpl = G('people', r18), tCount = G('count down', r18);
    const tTen = G('ten', tCount + .2), tOne = G('one', r19), tKnow = G('know', r19), tYear = G('one year', r19 + 1.5);
    const tEye = G('eye', r20), tBoth = G('both calendars', r20), tSuper = G('superintelligence', r20), tWatch = G('watch', r21), tSub = G('Subscribe', r22);
    const tLearn = G('learn', r23), tFilms = G('films', r23), tSoon = G('soon', r24), tWait = G('waitlist', r25), tPin = G('pinned', r25);
    const cnt = Array.from({ length: 9 }, (_, k) => tTen + k * Math.min(.24, (tOne - tTen - .1) / 9));   // 10 … 2, then 1 on "one"
    const CAL0 = { x: 960, y: 190, w: 380 }, CAL1 = { x: 1300, y: 250, w: 300 }, PADX0 = -220, PADX1 = 620, PADY = 480, EYE = [960, 470, 74];
    const FRM = [[330, 360], [770, 360], [1210, 360]], FW = 380, FH = 214, CARD = [610, 372, 700, 200];
    const pageE = [Q.ENDCAL.x - Q.ENDCAL.w / 2, Q.ENDCAL.y + 30, Q.ENDCAL.w, Q.ENDCAL.w * 1.25], zE = 620 / pageE[3];
    const camM = (t) => Q.cam(t, [[r17 - .6, Q.HOME], [r17 + 1.9, { x: 960, y: 524, z: 1.05 }], [r18 + .3, { x: 960, y: 522, z: 1.05 }], [r18 + 1.6, { x: 960, y: 510, z: .97 }, 'q'],
      [tOne - .1, { x: 960, y: 500, z: .98 }], [tOne + .9, { x: 960, y: 500, z: 1.0 }, 'q'], [r20 - .2, { x: 960, y: 500, z: 1.0 }], [r20 + .9, Q.HOME, 'q']], .8);
    const camEnd = (t) => Q.cam(t, [[rE - 1.2, { x: pageE[0] + pageE[2] / 2, y: pageE[1] + pageE[3] / 2, z: zE }], [rE + .25, { x: pageE[0] + pageE[2] / 2, y: pageE[1] + pageE[3] / 2, z: zE }],
      [rE + 4.9, { x: 960, y: 520, z: 1 }, 'q'], [rE + 15.5, { x: 962, y: 512, z: 1.04 }]], .7);
    shots.push({ id: 'S.17', out: { k: 'cut' },
      draw(ctx, t) {
        if (t >= rE - 1.25) {   // ---------- END: the card's sheet becomes the calendar's last page, the camera pulls back into the room at dawn
          const c = camEnd(t), pr = scrRect(c, pageE), mk = quartIO(span(t, rE - 1.2, rE - .3)); Q.grd(ctx, t);
          // the dark room comes up around the page (dark on dark); the page itself stays out until the sheet has landed on it
          ctx.save(); ctx.globalAlpha *= sineIO(span(t, rE - 1.15, rE - .35));   // eased start (smooth.py 24.12.: the linear ramp flagged a POP)
          if (mk < 1) { ctx.beginPath(); ctx.rect(-60, -60, W + 120, H + 120); ctx.rect(pr[0] + 3, pr[1] + 3, pr[2] - 6, pr[3] - 6); ctx.clip('evenodd'); }
          Q.withCam(ctx, c, () => Q.endRoom(ctx, t, { dawn: span(t, rE, rE + 12) })); ctx.restore();
          // the plain sheet reshapes from the card to the page (its content shrinks away first), then gives way to the written page
          const pa = 1 - span(t, rE - .3, rE + .25);
          if (pa > 0) { const rc = Q.rl(CARD, pr, mk), rad = lerp(14, 5, mk);
            ctx.fillStyle = rgba(P.night0, .5 * (1 - mk) * pa); Q.rr(ctx, rc[0] + 10, rc[1] + 14, rc[2], rc[3], rad); ctx.fill();   // the card's shadow thins out as the sheet reaches the wall
            Q.paper(ctx, rc[0], rc[1], rc[2], rc[3], { r: rad, a: pa, shadow: false });
            const ca = 1 - span(mk, 0, .4);
            if (ca > 0) { const k = Math.min(rc[2] / CARD[2], rc[3] / CARD[3]), cx0 = CARD[0] + CARD[2] / 2, cy0 = CARD[1] + CARD[3] / 2;
              ctx.save(); ctx.globalAlpha *= ca; ctx.translate(rc[0] + rc[2] / 2, rc[1] + rc[3] / 2); ctx.scale(k, k); ctx.translate(-cx0, -cy0);
              Q.commentCard(ctx, CARD[0], CARD[1], CARD[2], CARD[3], t, { u: 1, pin: 1, bare: true }); ctx.restore(); } }
          return;
        }
        const c = camM(t); Q.grd(ctx, t);
        const roomA = 1 - span(t, r20 - .55, r20 + .3), dim = span(t, tOne + .1, tOne + 1.1);
        Q.withCam(ctx, c, () => {
          if (roomA > 0) { ctx.save(); ctx.globalAlpha *= roomA;
            Q.nyeRoom(ctx, t);
            Q.wire(ctx, t, { unroll: span(t, tNYE - .3, tNYE + 1.0), lit: Array.from({ length: 10 }, (_, i) => .12 + .1 * Math.sin(t * 2 + i) + .5 * Math.sin(Math.PI * span(t, cnt[Math.min(8, 9 - i)] - .05, cnt[Math.min(8, 9 - i)] + .3)) * (i > 0 ? 1 : 0)) });
            const mA = 1 - span(t, tRoomF - .8, tRoomF + .25);
            if (mA > 0) { ctx.save(); ctx.globalAlpha *= mA; ctx.translate(0, (1 - mA) * 30); Q.meeting(ctx, t); ctx.restore();
              Q.youTag(ctx, 960, Q.MTG.y - 190, t, span(t, tSaving - .15, tSeat), tSeat); }
            Q.crowd(ctx, t, { x0: 430, x1: 1490, base: 792, n: 17, h: 210, look: .45, in: span(t, tRoomF - .5, tPpl + .4), depth: 34, seed: 2027, rim: P.halo0 });
            if (dim > 0) { ctx.fillStyle = rgba(P.night0, .62 * dim); ctx.fillRect(-300, -300, W + 600, H + 600); }
            ctx.restore(); }
          // the count: 10 … 2 (S.18), 1 on "one" (S.19) that becomes your calendar
          // the numbers roll up like a counter (each step a short roll, never a cross-fade), the 1 lands on "one"
          const morph = quartIO(span(t, tOne + .3, tOne + .95)), fC = [...cnt, tOne].reduce((a, tk) => a + expoOut(span(t, tk - .07, tk + .09)), 0) - 1;
          if (fC > -1 && morph < 1) { ctx.save(); ctx.beginPath(); ctx.rect(560, 320, 800, 300); ctx.clip();
            for (let k = Math.max(0, Math.floor(fC)); k <= Math.min(9, Math.floor(fC) + 1); k++) { const d = k - fC; if (Math.abs(d) >= 1) continue;
              Q.bigNum(ctx, String(10 - k), 960, 560 + d * 230, k === 9 ? 250 : 210, 1, { a: (1 - Math.abs(d)) * (k === 9 ? 1 - span(morph, .3, .8) : 1) }); }
            ctx.restore(); }
          const pg = [CAL0.x - CAL0.w / 2, CAL0.y + 30, CAL0.w, CAL0.w * 1.25];
          if (morph > 0 && morph < 1) { const rc = Q.rl([920, 380, 80, 190], pg, morph); Q.paper(ctx, rc[0], rc[1], rc[2], rc[3], { a: span(morph, 0, .3) * (1 - span(morph, .85, 1)), r: 6 }); }
          // your calendar riffles through the year, every page written; then slides right (S.20)
          const calOn = span(t, tOne + .8, tOne + 1.0), sl = quartIO(span(t, r20 - .3, r20 + .7));
          if (calOn > 0) { const f = 11 * sineIO(span(t, tOne + .95, tYear + .1)), m = Math.min(11, Math.floor(f)), fl = m >= 11 ? 0 : f - m, cw = lerp(CAL0.w, CAL1.w, sl);
            const ca = calOn * (1 - .6 * span(t, tSub - .3, tSub + .2)) * (1 - span(t, r23 - .3, r23 + .3));
            if (ca > 0) K.wallCalendar(ctx, lerp(CAL0.x, CAL1.x, sl), lerp(CAL0.y, CAL1.y, sl), t, { w: cw, page: m, flip: fl, marks: Q.MK(m), nextMarks: Q.MK(m + 1), under: 'next', fold: false, lamp: .7, a: ca }   /* smooth.py 24.12.: the page beneath was switched at f = .5 (POP each riffle page) */); }
          // the machines' light pad slides in from the left (S.20)
          const pa = (1 - .6 * span(t, tSub - .3, tSub + .2)) * (1 - span(t, r23 - .3, r23 + .3));
          if (sl > 0 && pa > 0) K.lightCalendar(ctx, lerp(PADX0, PADX1, sl), PADY, t, { w: 250, flips: Math.max(0, t - r20) * 2.2, a: pa * clamp(sl * 2) });
        });
        // ---------- screen space: the eye, the button, the making-of frames, the comment card
        const eu = span(t, tEye - .3, tEye + .5), ea = 1 - span(t, tSub - .35, tSub);
        if (eu > 0 && ea > 0) Q.eyeRing(ctx, EYE[0], EYE[1], EYE[2], t, { u: eu, a: ea, look: Q.key(t, [[tBoth - .1, .5], [tBoth + .15, 0, 'q'], [tBoth + .55, 1, 'q'], [tSuper + .2, .5]]),
          pulse: Math.max(0, Math.sin((t - tWatch) * 6.3)) * span(t, tWatch - .15, tWatch + .1) * (1 - span(t, r22 - .3, r22)) });
        const bu = span(t, tSub - .35, tSub + .2), ba = 1 - span(t, tLearn - .35, tLearn + .05);
        if (bu > 0 && ba > 0) { Q.subButton(ctx, EYE[0], EYE[1], t, { u: bu, done: span(t, tSub + .5, tSub + .65), press: span(t, tSub + .38, tSub + .6), a: ba });
          const cu = span(t, tSub - .1, tSub + .38), cx = lerp(1380, EYE[0] + 60, sineIO(cu)), cy = lerp(800, EYE[1] + 26, sineIO(cu)), cp = Math.sin(Math.PI * span(t, tSub + .38, tSub + .6));
          if (cu > 0) { ctx.save(); ctx.globalAlpha *= clamp(cu * 4) * ba * (1 - span(t, tSub + .9, tSub + 1.2)); ctx.translate(cx, cy); ctx.scale(1 - .12 * cp, 1 - .12 * cp); ctx.fillStyle = P.cream; ctx.strokeStyle = '#0b1030'; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 34); ctx.lineTo(9, 26); ctx.lineTo(16, 40); ctx.lineTo(22, 37); ctx.lineTo(15, 23); ctx.lineTo(26, 23); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); } }
        const fo = span(t, r25 - .35, r25 + .35);
        FRM.forEach(([x, y], i) => { const u = span(t, tLearn - .3 + i * .15, tLearn + .4 + i * .15); if (u <= 0 || fo >= 1) return; const sx = lerp(EYE[0] - FW / 2, x, expoOut(u));
          ctx.save(); ctx.globalAlpha *= 1 - fo; ctx.translate(0, -fo * 60); Q.makingFrame(ctx, sx, y, FW, FH, i, t, { u }); ctx.restore(); });
        if (fo < 1) { const su = span(t, tSoon - .5, tSoon); if (su > 0) { ctx.save(); ctx.globalAlpha *= 1 - fo; ctx.translate(0, -fo * 60); Q.youTag(ctx, FRM[2][0] + FW - 60, FRM[2][1], t, su, tSoon, 'SOON'); ctx.restore(); } }
        const ccu = span(t, tWait - .4, tWait + .3); if (ccu > 0) Q.commentCard(ctx, CARD[0], CARD[1], CARD[2], CARD[3], t, { u: ccu, pin: span(t, tPin - .4, tPin + .02) });
        // ---------- labels
        lab(ctx, 'SAVING YOU A SEAT', 960, 816, t, tSaving - .1, { gold: true, t1: r18 + .2 });
        lab(ctx, "NEW YEAR'S EVE", 960, 300, t, tNYE - .1, { gold: true, t1: tBet - .25 });
        say(ctx, '2027', 960, 400, 96, t, t2027 - .05, { t1: tBet - .25 });
        lab(ctx, 'THE BET RUNS OUT', 960, 330, t, tBet - .05, { t1: tTen - .45 });
        lab(ctx, 'YOUR ONE YEAR', 960, 790, t, tYear - .1, { gold: true, t1: r20 - .2 });
        lab(ctx, 'KEEPS AN EYE ON BOTH CALENDARS', 960, 770, t, tEye - .1, { t1: r21 - .2 });
        lab(ctx, 'WILL YOU WATCH THEM WITH US?', 960, 770, t, tWatch - .1, { gold: true, t1: r22 - .15 });
        lab(ctx, 'HOW FILMS LIKE THIS ARE MADE', 960, 700, t, tFilms - .1, { t1: r25 - .3 });
        lab(ctx, 'WAITLIST · PINNED COMMENT', 960, 660, t, tPin - .1, { gold: true, t1: rE - 1.6 });
      } });
  }

  const done = new Set(ROWS);
  return [...shots, ...K.placeholderShots(ROWS.filter((id) => !done.has(id)), Tm, R)];
}
