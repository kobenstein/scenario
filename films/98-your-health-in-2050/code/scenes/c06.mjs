// Film 98 · c06 · B2 (rows 4.01 – 4.18 + Q1): Kisumu 2050 · Akinyi (fiction) · her backpack (real) · ≈ 100,000 promoters · step 2 · Binagwaho.
// K1 '4.01' LEITBILD 3 over Kisumu (we arrive inside the far door's light): 2050 · 4.02 KISUMU, KENYA, a dot on a small Kenya outline; the
//    camera sinks toward one lit doorway                                                carrier: PORTAL into the doorway →
// K2 '4.03' INSIDE: tin roof, a hanging lamp, the window with the capsule moon; a small boy lies on a mat, his fever an amber glow; his mother
//    crouches over him · 4.04 the camera pulls back and trucks left: Akinyi kneels beside him (indigo, headscarf, backpack; name card AKINYI ·
//    HEALTH WORKER FOR HER STREET), her phone lit cyan                                    carrier: PORTAL into her phone →
// K3 '4.05' HER PHONE (rebuilt, no logo): CHILD 2 YEARS · FEVER YES · DANGER SIGNS NONE · TREAT AT HOME (cyan check) · 4.06 a video tile
//    opens: a doctor joins                                                               carrier: PULL (the phone becomes the phone in her hand) →
// K4 '4.07' the room, closer: Akinyi explains, plain speech bubbles go back and forth: IN DHOLUO / THEIR OWN LANGUAGE; a medicine box rises
//    out of her bag                                                                      carrier: IRIS out of the capsule mark on that box →
// K5 '4.08' A BALANCE: the box (ANTIBIOTIC) drops into one pan, a loaf of bread into the other, the beam levels: ABOUT A LOAF OF BREAD ·
//    4.09 stand and pans fall away, the beam becomes a strip of 12 months, a gold tick lands in each: PAID ON TIME, EVERY MONTH
//                                                                                        carrier: IRIS out of the last month's tick →
// K6 '4.10' Akinyi stands beside her backpack; she drains into a pencil outline: FICTION (steel stamp) · 4.11 the backpack stays in full colour,
//    lit: NOT FICTION (gold stamp); the camera settles on it                             carrier: PULL (it shrinks into Kisumu's dot) →
// K7 '4.12' KENYA: gold dots spread from Kisumu over the whole outline: ≈ 100,000 / COMMUNITY HEALTH PROMOTERS / KITS HANDED OUT 25 SEP 2023
//                                                                                        carrier: IRIS out of Kisumu's dot →
// K8 '4.13' one dot opens into 100 houses (100 HOUSEHOLDS EACH); the backpack opens, each item rises on its word: A SCALE · A THERMOMETER ·
//    A TAPE FOR A CHILD'S ARM (MUAC)                                                     carrier: IRIS out of the scale's dial →
// K9 '4.14' 12 month cells, cold: some ticks missing: Stipend / REPORTEDLY NOT ALWAYS ON TIME (source: The Standard, May 2026)
//                                                                                        carrier: PULL (the cells become a note pinned to a plan) →
// K10 '4.15' a dashed plan sheet A.I. for health promoters with a dashed cyan disc: STILL MOSTLY PLANS (steel stamp)
//                                                                                        carrier: IRIS out of the dashed disc →
// K11 '4.16' the cyan disc steps back as STEP 2 OF 3 · PEOPLE rises: NOT A MACHINE · 4.17 Trained · trusted · paid on time, one by one
//                                                                                        carrier: PAN →
// K12 '4.18' RWANDA · FORMER HEALTH MINISTER, name card Agnes Binagwaho · MINISTER OF HEALTH, RWANDA, 2011–2016 · WROTE WHERE PROGRESS STARTS ·
//    Q1 the card becomes the quote's speaker plate (FORMER MINISTER OF HEALTH, RWANDA · RCSI, NOV 2025); every word rises on its spoken word
//                                                                                        carrier: PORTAL into the word "Community" (c07: the crowd)
// Every time comes from the words of audio/timing.json (s.w / s.r / Tm.G / Tm.quote); no seconds are written here.
import { createCanvas } from '@napi-rs/canvas';
import * as K from '../lib/f98_kit.mjs';
import { ease, zoomAt, landIn, sayLine, months, loaf, balance, house, kenyaPt, KDOTS, sketchOf, akinyiKneel, lyingChild, bubble, Q1META, quoteLayout, quoteWords } from '../lib/f98_b2.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, big, caps, halo, lin, rad, T, measure, drift, GOLD, CYAN, INK, STEEL, CAPS, AMBER, NIGHT, PAPER, TIN, KISUMU } = K;

// ---------------------------------------------------------------- the room in Kisumu (K2, K4)
const FLOOR = 790, AK = { x: 640, h: 440, armR: [1.25, 1.5] }, CH = { x: 1210, h: 270 }, MO = { x: 1400, h: 420 };
const DRY = createCanvas(8, 8).getContext('2d');
const AKH = akinyiKneel(DRY, AK.x, FLOOR, AK.h, { dir: 1, armR: AK.armR });   // where her hands are (a dry run once, not per frame)
const PHN = { x: (AKH && AKH.R ? AKH.R[0] : AK.x + 150) + 6, y: (AKH && AKH.R ? AKH.R[1] : FLOOR - 250) - 30, w: 40, h: 72 };
function room(ctx, t, o = {}) {
  ctx.fillStyle = lin(ctx, 0, 0, 0, FLOOR, [[0, mixHex(NIGHT.b, AMBER.deep, .3)], [1, mixHex(NIGHT.a, AMBER.deep, .22)]]); ctx.fillRect(-W, -H, W * 3, H * 3);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, 1100, 230, 950, [[0, rgba(AMBER.lit, .2 + .02 * Math.sin(t * 2.3))], [1, rgba(AMBER.lit, 0)]]); ctx.fillRect(-W, -H, W * 3, H * 3); ctx.restore();
  // the window with the capsule moon outside (the same moon as the leitbild)
  const wx = 720, wy = 200, ww = 260, wh = 200; ctx.fillStyle = lin(ctx, 0, wy, 0, wy + wh, [[0, P.night0], [1, mixHex(P.ind1, P.blue0, .5)]]); ctx.fillRect(wx, wy, ww, wh);
  K.stars(ctx, 81, 18, t, [wx, wy, wx + ww, wy + wh * .6], .7); K.capsule(ctx, wx + 90, wy + 80, 70, -.6, t, { glow: .55 });
  ctx.fillStyle = P.night0; ctx.beginPath(); ctx.moveTo(wx, wy + wh); ctx.lineTo(wx, wy + 190); for (let i = 0; i <= 8; i++) ctx.lineTo(wx + i * ww / 8, wy + 185 - (i % 3) * 14); ctx.lineTo(wx + ww, wy + wh); ctx.fill();
  ctx.strokeStyle = mixHex(NIGHT.edge, AMBER.deep, .3); ctx.lineWidth = 12; ctx.strokeRect(wx, wy, ww, wh); ctx.fillStyle = ctx.strokeStyle; ctx.fillRect(wx + ww / 2 - 5, wy, 10, wh);
  // the open door at the right (where we came in), night outside
  ctx.fillStyle = mixHex(P.night0, P.ind0, .4); ctx.fillRect(1690, 330, 170, FLOOR - 330); ctx.fillStyle = mixHex(NIGHT.edge, AMBER.deep, .3); ctx.fillRect(1680, 320, 12, FLOOR - 320); ctx.fillRect(1680, 316, 190, 14);
  // tin roof (corrugated), the beam, the hanging lamp
  ctx.fillStyle = TIN.deep; ctx.fillRect(-W, -H, W * 3, H + 96); ctx.fillStyle = rgba(TIN.lit, .25); for (let x = -40; x < W + 40; x += 26) ctx.fillRect(x, -10, 8, 104);
  ctx.fillStyle = mixHex(AMBER.deep, P.night0, .3); ctx.fillRect(-W, 90, W * 3, 22);
  const sw = .02 * Math.sin(t * 1.1); ctx.save(); ctx.translate(1100, 112); ctx.rotate(sw); ctx.fillStyle = P.night0; ctx.fillRect(-1.5, 0, 3, 100);
  halo(ctx, 0, 112, 120, .6, rgba(AMBER.lit, 1), AMBER.core); ctx.fillStyle = AMBER.core; ctx.beginPath(); ctx.arc(0, 112, 11, 0, 7); ctx.fill(); ctx.fillStyle = mixHex(AMBER.shade, P.night0, .3); ctx.beginPath(); ctx.moveTo(-30, 104); ctx.lineTo(30, 104); ctx.lineTo(14, 88); ctx.lineTo(-14, 88); ctx.fill(); ctx.restore();
  // the floor and the woven mat
  ctx.fillStyle = lin(ctx, 0, FLOOR, 0, H, [[0, mixHex(AMBER.deep, NIGHT.a, .5)], [1, P.night0]]); ctx.fillRect(-W, FLOOR, W * 3, H);
  ctx.fillStyle = mixHex(AMBER.shade, NIGHT.a, .35); ctx.beginPath(); ctx.roundRect(880, FLOOR - 26, 480, 34, 6); ctx.fill();
  ctx.fillStyle = rgba(GOLD.lit, .18); for (let i = 0; i < 9; i++) ctx.fillRect(900 + i * 52, FLOOR - 24, 20, 30);
}
function people(ctx, t, o = {}) {   // the boy (fever glow), his mother, and (o.ak) Akinyi with her phone (o.ph 0..1 its light)
  const fev = .55 + .12 * Math.sin(t * 2.6); halo(ctx, CH.x - CH.h * .55, FLOOR - 46, 230 * (1 + .05 * Math.sin(t * 2.6)), fev, rgba(AMBER.base, 1), AMBER.lit);
  lyingChild(ctx, CH.x, FLOOR - 36, CH.h, t, { dir: 1 });
  { const bx0 = CH.x - CH.h * .66, bx1 = CH.x + 18, by = FLOOR - 12, br = 2.5 * Math.sin(t * 2.2);   // his blanket: a soft mound from chest to toes (it rises with his breath)
    ctx.fillStyle = lin(ctx, 0, FLOOR - 76, 0, by, [[0, mixHex(AMBER.base, AMBER.lit, .25)], [1, mixHex(AMBER.base, AMBER.shade, .6)]]);
    ctx.beginPath(); ctx.moveTo(bx0, by); ctx.lineTo(bx0 - 4, FLOOR - 54 - br); ctx.quadraticCurveTo(bx0 + 8, FLOOR - 76 - br, bx0 + CH.h * .2, FLOOR - 73 - br);
    ctx.bezierCurveTo(CH.x - CH.h * .25, FLOOR - 70 - br * .5, CH.x - CH.h * .08, FLOOR - 64, bx1 - 12, FLOOR - 58); ctx.quadraticCurveTo(bx1 + 8, FLOOR - 52, bx1, by); ctx.closePath(); ctx.fill();
    ctx.fillStyle = mixHex(AMBER.lit, AMBER.base, .45); ctx.beginPath(); ctx.moveTo(bx0 - 4, FLOOR - 54 - br); ctx.quadraticCurveTo(bx0 + 8, FLOOR - 76 - br, bx0 + 34, FLOOR - 75 - br);
    ctx.lineTo(bx0 + 38, FLOOR - 50 - br); ctx.quadraticCurveTo(bx0 + 20, FLOOR - 40, bx0, FLOOR - 30); ctx.closePath(); ctx.fill(); }   // the turned-down hem
  K.person(ctx, MO.x, FLOOR, MO.h, { pose: 'sit', dir: -1, long: true, light: 1, back: .5, armR: [1.45, 1.75], look: .25 + .04 * Math.sin(t * .9) });
  ctx.fillStyle = mixHex(P.night1, AMBER.deep, .25); ctx.beginPath(); ctx.ellipse(MO.x - MO.h * .075, FLOOR - MO.h * .58, MO.h * .06, MO.h * .045, 0, Math.PI, 0); ctx.fill();   // her hair wrap
  if (o.ak) { akinyiKneel(ctx, AK.x, FLOOR, AK.h, { dir: 1, armR: AK.armR, look: .15 + .03 * Math.sin(t * .8) });
    const ph = o.ph ?? 1; halo(ctx, PHN.x, PHN.y, 90, .45 * ph, rgba(CYAN.body, 1), CYAN.core); ctx.fillStyle = '#0c1436'; ctx.beginPath(); ctx.roundRect(PHN.x - PHN.w / 2 - 3, PHN.y - PHN.h / 2 - 3, PHN.w + 6, PHN.h + 6, 8); ctx.fill();
    ctx.fillStyle = mixHex('#122054', CYAN.body, .35 * ph); ctx.beginPath(); ctx.roundRect(PHN.x - PHN.w / 2, PHN.y - PHN.h / 2, PHN.w, PHN.h, 6); ctx.fill(); }
}

// Rwanda, simplified from its border (lon/lat), for "Rwanda's former health minister": the line draws in along its length, then draws back out
const RWANDA = [[29.25, -1.70], [29.45, -1.50], [29.60, -1.38], [29.82, -1.32], [30.05, -1.20], [30.30, -1.10], [30.47, -1.06], [30.62, -1.25], [30.80, -1.45], [30.85, -1.75],
  [30.90, -2.05], [30.82, -2.35], [30.55, -2.42], [30.30, -2.36], [30.10, -2.40], [29.95, -2.70], [29.70, -2.80], [29.40, -2.83], [29.05, -2.73], [28.95, -2.50], [28.87, -2.30],
  [29.05, -2.05], [29.15, -1.85]].map(([lo, la]) => [(lo - 28.86) / 2.04, (-1.05 - la) / 1.79]);
function rwanda(ctx, cx, cy, s, u) {
  if (u <= 0) return; const w = s * 1.14, P0 = RWANDA.map(([px, py]) => [cx - w / 2 + px * w, cy - s / 2 + py * s]);
  ctx.save(); ctx.beginPath(); P0.forEach((p, i) => (i ? ctx.lineTo(...p) : ctx.moveTo(...p))); ctx.closePath();
  ctx.fillStyle = rgba(mixHex(P.ind1, STEEL.lit, .15), .4 * u); ctx.fill();
  const L = P0.reduce((acc, p, i) => acc + Math.hypot(P0[(i + 1) % P0.length][0] - p[0], P0[(i + 1) % P0.length][1] - p[1]), 0);
  ctx.setLineDash([L * sineIO(u), L]); ctx.strokeStyle = rgba(STEEL.lit, .85); ctx.lineWidth = 3; ctx.lineJoin = 'round'; ctx.stroke(); ctx.restore();
}

export default async function c06(Tm, R) {
  // ================================================================ K1 the leitbild over Kisumu, 2050
  const DR1 = [1188, 650, 24, 46];   // the lit doorway in the town plane (.8)
  const cam1 = (t, s) => ({ x: drift(t, 8, 1) + 30 * ease(t, s.a, s.b), y: drift(t, 4, 3), z: 1 + .04 * span(t, s.a, s.r('4.02')) + 1.0 * sineIO(span(t, s.r('4.02') + .15, s.b + .7)), fx: DR1[0] + 12, fy: DR1[1] + 23 });   // a long glide into the door (smooth.py: the lit town strobes if faster)
  const K1 = { id: '4.01', out: { k: 'portal', lead: .6, dur: 1.4, ease: sineIO, fadeTo: .3, win: (t, s) => K.viewRect(cam1(t, s), .8, ...DR1) },
    draw(ctx, t, s) {
      const r02 = s.r('4.02'), tKe = s.w('Kenya.'), c = cam1(t, s), out = 1 - span(t, s.b - .95, s.b - .55);
      K.capsuleTown(ctx, t, { cam: c, style: 'kisumu', you: null, lit: .55 + .2 * span(t, s.a, s.b), spread: .35 });
      K.view(ctx, c, .8, () => {   // one house with a lit doorway in front of the town (the door we go through)
        ctx.fillStyle = mixHex(NIGHT.b, P.night0, .3); ctx.fillRect(1150, 612, 100, 88); ctx.fillStyle = TIN.base; ctx.beginPath(); ctx.moveTo(1140, 614); ctx.lineTo(1262, 600); ctx.lineTo(1258, 590); ctx.lineTo(1144, 604); ctx.fill();
        halo(ctx, DR1[0] + 12, DR1[1] + 23, 70, .5, rgba(AMBER.lit, 1), AMBER.core); ctx.fillStyle = mixHex(AMBER.lit, AMBER.core, .4); ctx.fillRect(...DR1);
        ctx.fillStyle = rgba(AMBER.lit, .25); ctx.fillRect(DR1[0] - 6, 702, 36, 3); ctx.fillRect(DR1[0], 712, 24, 2);
      });
      // we arrive inside the far door's light: it ebbs back into the town
      const fl = 1 - sineIO(span(t, s.a - .2, s.a + 1.0)); if (fl > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rgba(AMBER.lit, .3 * fl); ctx.fillRect(0, 0, W, H); ctx.restore(); }
      big(ctx, [['2050', .9]], 1380, 300, 150, span(t, s.a - .05, s.a + .45) * out, { align: 'center' });
      caps(ctx, 'KISUMU, KENYA', 1380, 372, span(t, r02 - .15, r02 + .35) * out, { size: 34, col: P.cream, align: 'center', spacing: .32 });
      const ku = span(t, r02 - .1, r02 + .9) * out; if (ku > 0) { K.outline(ctx, 'kenya', 1720, 190, 190, t, { u: ku, fill: .4, dots: [[KISUMU[0], KISUMU[1], span(t, tKe - .3, tKe + .3) * out]] }); }
    } };

  // ================================================================ K2 the boy with fever · Akinyi kneels beside him
  const cam2 = (t, s) => { const k = ease(t, s.r('4.04') - .4, s.r('4.04') + 1.5); return { z: lerp(1.6, 1.0, k) + .03 * span(t, s.a, s.b), cx: lerp(1330, 1000, k), cy: lerp(620, 540, k) }; };
  const scr2 = (c, x, y) => [W / 2 + (x - c.cx) * c.z, H / 2 + (y - c.cy) * c.z];
  const K2 = { id: '4.03', out: { k: 'portal', lead: .45, dur: 1.1, ease: sineIO, fadeTo: .3, win: (t, s) => { const c = cam2(t, s), p = scr2(c, PHN.x - PHN.w / 2, PHN.y - PHN.h / 2); return [p[0], p[1], PHN.w * c.z, PHN.h * c.z]; } },
    draw(ctx, t, s) {
      const tFe = s.w('fever.'), r04 = s.r('4.04'), tWo = s.w('health worker'), c = cam2(t, s);
      ctx.save(); ctx.translate(W / 2, H / 2); ctx.scale(c.z, c.z); ctx.translate(-c.cx, -c.cy);
      room(ctx, t); people(ctx, t, { ak: true, ph: .5 + .5 * span(t, s.b - 1.2, s.b - .5) });
      caps(ctx, 'FEVER', CH.x - CH.h * .5, FLOOR - 190, span(t, tFe - .15, tFe + .3) * (1 - span(t, r04 - .2, r04 + .2)), { size: 26, col: AMBER.lit, align: 'center', spacing: .3 });
      ctx.restore();
      K.nameCard(ctx, 'Akinyi', 'HEALTH WORKER FOR HER STREET', 150, 230, span(t, r04 - .05, r04 + .6), { size: 76, sub: 24 });
      caps(ctx, 'A SCENE FROM 2050 · FICTION', 152, 330, span(t, tWo, tWo + .5), { size: 18, col: INK.sub, spacing: .22 });
    } };

  // ================================================================ K3 her phone: how serious? · a doctor joins
  const PX = 700, PY = 470, PHH = 800;
  const K3 = { id: '4.05', out: { k: 'pull', lead: .4, dur: 1.1, fadeFrom: .6, fadeTo: .97, win: (t) => { const c = cam4(t); const p = scr4(c, PHN.x - PHN.w / 2, PHN.y - PHN.h / 2); return [p[0], p[1], PHN.w * c.z, PHN.h * c.z]; } },
    draw(ctx, t, s) {
      const tSe = s.w('serious'), r06 = s.r('4.06'), tVi = s.w('video.');
      K.ground(ctx, t, { glow: [PX, PY, 900, .4], col: mixHex(P.blue0, CYAN.deep, .3), stars: 20, seed: 83 });
      ctx.save(); zoomAt(ctx, 1 + .04 * span(t, s.a, s.b), PX, PY);
      K.phoneTriage(ctx, t, { x: PX, y: PY, h: PHH, u: span(t, s.a + .1, s.a + 1.4), ok: span(t, tSe + .1, tSe + .5), video: span(t, tVi - .35, tVi + .2), lines: [['CHILD', '2 YEARS'], ['FEVER', 'YES'], ['DANGER SIGNS', 'NONE']] });
      ctx.restore();
      caps(ctx, 'HOW SERIOUS IS IT?', 1120, 330, span(t, s.a + .2, s.a + .7) * (1 - span(t, r06 - .3, r06)), { size: 28, col: CYAN.body, spacing: .26 });
      caps(ctx, 'DANGER SIGNS: NONE', 1120, 410, span(t, tSe - .3, tSe + .1), { size: 30, col: P.cream, spacing: .22 });
      big(ctx, [['Treat at home', .9]], 1116, 500, 84, span(t, tSe + .2, tSe + .55));
      caps(ctx, 'A DOCTOR JOINS BY VIDEO', 1120, 600, span(t, tVi - .3, tVi + .1), { size: 30, col: CYAN.body, spacing: .22 });
    } };

  // ================================================================ K4 in Dholuo, their own language · the box from her bag
  const cam4 = (t) => ({ z: 1.22 + .04 * span(t, R['4.07'], R['4.08']), cx: 1010, cy: 590 });
  const scr4 = (c, x, y) => [W / 2 + (x - c.cx) * c.z, H / 2 + (y - c.cy) * c.z];
  const BAG = [AK.x - AK.h * .2, FLOOR - AK.h * .56];
  const box4 = (t, s) => { const k = quartIO(span(t, s.b - 1.5, s.b - .55)); return [BAG[0] + 70 * k, BAG[1] - 20 - 150 * k, k]; };
  const K4 = { id: '4.07', out: { k: 'iris', lead: .4, dur: 1.05, pushA: .5, c: (t, s) => { const c = cam4(t), [bx, by] = box4(t, s), p = scr4(c, bx - 90 * .22, by - 90 * .62 * .68); return [p[0], p[1], 16 * c.z]; } },
    draw(ctx, t, s) {
      const tDh = s.w('Dholuo'), tOw = s.w('own language'), tEx = s.w('explains'), c = cam4(t);
      ctx.save(); ctx.translate(W / 2, H / 2); ctx.scale(c.z, c.z); ctx.translate(-c.cx, -c.cy);
      room(ctx, t); people(ctx, t, { ak: true, ph: .6 });
      bubble(ctx, 850, 480, 200, 92, 1, span(t, tEx - .2, tEx + .3), t, { lines: 2 });
      bubble(ctx, 1290, 500, 150, 74, -1, span(t, tDh + .3, tDh + .7), t, { lines: 1 });
      bubble(ctx, 1010, 440, 170, 80, 1, span(t, tOw - .1, tOw + .3), t, { lines: 2 });
      const [bx, by, k] = box4(t, s); if (k > 0) K.medicineBox(ctx, bx, by, 90, t, { a: clamp(k * 4), glow: k, label: 'ANTIBIOTIC' });
      ctx.restore();
      caps(ctx, 'IN DHOLUO', 960, 150, span(t, tDh - .2, tDh + .3), { size: 40, col: GOLD.lit, align: 'center', spacing: .32 });
      caps(ctx, 'THEIR OWN LANGUAGE', 960, 204, span(t, tOw - .2, tOw + .3), { size: 26, col: P.cream, align: 'center', spacing: .28 });
    } };

  // ================================================================ K5 about a loaf of bread · paid on time, every month
  const MO5 = { x: 260, y: 300, w: 1400, h: 104 }, CW5 = (MO5.w - 14 * 11) / 12, BY = MO5.y + MO5.h / 2;
  const K5 = { id: '4.08', out: { k: 'iris', lead: .4, dur: 1.05, pushA: .4, c: [MO5.x + 11 * (CW5 + 14) + CW5 / 2, BY, 40] },
    draw(ctx, t, s) {
      const tLo = s.w('loaf'), tBr = s.w('bread.'), r09 = s.r('4.09'), tOt = s.w('on time,'), tEm = s.w('every month.');
      K.ground(ctx, t, { glow: [960, 420, 1000, .4], col: mixHex(P.blue0, GOLD.deep, .15), stars: 25, seed: 85 });
      const drop = span(t, r09 - .15, r09 + .75), lev = ease(t, tLo - .3, tBr + .3), tilt = -.14 * (1 - lev) + .012 * Math.sin(t * 1.4) * (1 - drop);
      const boxIn = quartIO(span(t, s.a - .1, s.a + .7)), loafIn = span(t, tLo - .55, tLo - .05);
      balance(ctx, t, { x: 960, y: BY, L: 1000, tilt, drop, hang: 200, base: 780, a: 1 - span(t, r09 + .35, r09 + .95),
        left: (c, x, y) => K.medicineBox(c, lerp(960, x, boxIn), lerp(470, y, boxIn), 150, t, { label: 'ANTIBIOTIC' }),
        right: (c, x, y) => { if (loafIn > 0) loaf(c, x, lerp(y - 260, y, loafIn * loafIn), 210, t, { a: clamp(loafIn * 4) }); } });
      const lab = 1 - drop; caps(ctx, 'THE ANTIBIOTIC', 460, 660, span(t, s.a + .3, s.a + .8) * lab, { size: 24, col: P.cream, align: 'center', spacing: .24 });
      caps(ctx, 'A LOAF OF BREAD', 1460, 660, span(t, tLo - .1, tLo + .3) * lab, { size: 24, col: P.cream, align: 'center', spacing: .24 });
      caps(ctx, 'ABOUT A LOAF OF BREAD', 960, 190, span(t, tBr - .2, tBr + .3) * (1 - span(t, r09 - .3, r09)), { size: 40, col: GOLD.lit, align: 'center', spacing: .3 });
      // the beam becomes a strip of 12 months; a gold tick lands in each, one after another
      const mu = span(t, r09 + .15, r09 + 1.0); if (mu > 0) months(ctx, t, { ...MO5, u: mu, ticks: Array.from({ length: 12 }, (_, i) => span(t, tOt - .25 + i * .13, tOt + .05 + i * .13)) });
      caps(ctx, 'AKINYI IS PAID', 960, 210, span(t, r09, r09 + .5), { size: 28, col: P.cream, align: 'center', spacing: .3 });
      caps(ctx, 'ON TIME, EVERY MONTH', 960, 560, span(t, tEm - .2, tEm + .3), { size: 40, col: GOLD.lit, align: 'center', spacing: .3 });
    } };

  // ================================================================ K6 Akinyi is fiction · her backpack is not
  const KX = 640, KY = 490, KS = 660, KI = kenyaPt(KX, KY, KS, KISUMU[0], KISUMU[1]);
  const BP = { x: 1150, y: 800, h: 330 };
  const K6 = { id: '4.10', out: { k: 'pull', lead: .4, dur: 1.1, fadeFrom: .6, fadeTo: .97, win: [KI[0] - 32, KI[1] - 18, 64, 36] },
    draw(ctx, t, s) {
      const tFi = s.w('fiction.'), r11 = s.r('4.11'), tNo = s.w('not.'), dr = sineIO(span(t, tFi - .3, tFi + .6)), lit = span(t, r11 - .1, r11 + .6), fz = ease(t, s.b - 1.3, s.b - .2);
      ctx.save(); ctx.translate(W / 2, H / 2); const z = 1 + .03 * span(t, s.a, s.b) + .5 * fz; ctx.scale(z, z); ctx.translate(-lerp(960, BP.x, fz), -lerp(540, BP.y - BP.h * .45, fz));
      ctx.fillStyle = lin(ctx, 0, 0, 0, 800, [[0, mixHex(NIGHT.b, AMBER.deep, .2 * (1 - dr))], [1, mixHex(NIGHT.a, AMBER.deep, .12 * (1 - dr))]]); ctx.fillRect(-W, -H, W * 3, H * 3);
      ctx.fillStyle = mixHex(AMBER.deep, P.night0, .5 + .3 * dr); ctx.fillRect(-W, 800, W * 3, H);
      sketchOf(ctx, dr, (c) => { K.akinyi(c, 720, 800, 560, { pose: 'stand', dir: 1, look: .1 + .04 * Math.sin(t * .7), pack: false });
        halo(c, 1450, 260, 160, .4, rgba(AMBER.lit, 1), AMBER.core); }, { box: [380, 160, 1260, 660], col: P.cream });
      if (lit > 0) halo(ctx, BP.x, BP.y - BP.h * .45, 330, .5 * lit, rgba(GOLD.lit, 1), GOLD.core);
      K.backpack(ctx, BP.x, BP.y, BP.h, t, {});
      ctx.restore();
      K.stamp(ctx, 'FICTION', 720, 470, span(t, tFi - .05, tFi + .35), { col: STEEL.lit, size: 64, rot: -.1, off: span(t, s.b - 1.5, s.b - .9) });
      K.stamp(ctx, 'NOT FICTION', 1150, 300, span(t, tNo - .32, tNo + .08), { col: GOLD.lit, size: 52, rot: .07, off: span(t, s.b - .2, s.b + .2) });   // lands on "is not", readable ~1 s, falls away as the pull begins
    } };

  // ================================================================ K7 ≈ 100,000 community health promoters
  const K7 = { id: '4.12', out: { k: 'iris', lead: .45, dur: 1.05, pushA: .4, c: [KI[0], KI[1], 18] },
    draw(ctx, t, s) {
      const tHu = s.w('hundred thousand'), tCo = s.w('community'), tPr = s.w('promoters.');
      K.ground(ctx, t, { glow: [KX, KY, 900, .36], stars: 30, seed: 87 });
      ctx.save(); zoomAt(ctx, 1 + .03 * span(t, s.a, s.b), KX, KY);
      const dots = KDOTS.map(([fx, fy]) => { const d = Math.hypot(fx - KISUMU[0], fy - KISUMU[1]); return [fx, fy, span(t, tHu - .4 + d * 1.6, tHu - .1 + d * 1.6)]; });
      K.outline(ctx, 'kenya', KX, KY, KS, t, { u: span(t, s.a - .2, s.a + 1.0), fill: .35, dots: [[KISUMU[0], KISUMU[1], 1], ...dots] });
      caps(ctx, 'KISUMU', KI[0] + 22, KI[1] + 8, span(t, s.a, s.a + .5) * (1 - span(t, tHu, tHu + .5)), { size: 18, col: GOLD.lit, spacing: .24 });
      ctx.restore();
      big(ctx, [['≈ 100,000', .9]], 1080, 430, 130, span(t, tHu - .1, tHu + .35));
      caps(ctx, 'COMMUNITY HEALTH PROMOTERS', 1086, 500, span(t, tCo - .1, tCo + .35), { size: 32, col: P.cream, spacing: .2 });
      caps(ctx, 'KITS HANDED OUT 25 SEP 2023', 1086, 556, span(t, tPr - .1, tPr + .4), { size: 22, col: STEEL.lit, spacing: .2 });
    } };

  // ================================================================ K8 100 households · the backpack opens: scale, thermometer, tape
  const B8 = { x: 1250, y: 790, h: 300 }, BW8 = B8.h * .78, TOP8 = B8.y - B8.h * .9;
  const dial8 = (t, s) => { const k = expoOut(span(t, s.w('a scale') - .2, s.w('a scale') + .3)); return [B8.x - BW8 * .9, TOP8 - B8.h * .55 * k + B8.h * .5 * .32]; };
  const K8 = { id: '4.13', out: { k: 'iris', lead: .45, dur: 1.05, pushA: .45, c: (t, s) => { const [x, y] = dial8(t, s); return [x, y, B8.h * .5 * .17]; } },
    draw(ctx, t, s) {
      const tHh = s.w('hundred households'), tSc = s.w('a scale'), tTh = s.w('thermometer'), tTa = s.w('tape'), tHu = s.w('hunger.');
      K.ground(ctx, t, { glow: [900, 500, 1000, .36], stars: 25, seed: 89 });
      ctx.save(); zoomAt(ctx, 1 + .03 * span(t, s.a, s.b), 960, 540);
      // one dot opens into 100 houses (centre out)
      halo(ctx, 400, 520, 60, .6 * (1 - span(t, tHh - .4, tHh + .2)), rgba(GOLD.lit, 1), GOLD.core);
      for (let i = 0; i < 100; i++) { const r = Math.floor(i / 10), c = i % 10, d = Math.hypot(r - 4.5, c - 4.5) / 6.4, k = span(t, tHh - .45 + d * .7, tHh - .1 + d * .7); if (k <= 0) continue;
        const e = expoOut(k); house(ctx, lerp(400, 180 + c * 44, e), lerp(520, 330 + r * 44, e), 34, mixHex(GOLD.lit, AMBER.lit, (i * 37 % 10) / 20), clamp(k * 3)); }
      caps(ctx, '100 HOUSEHOLDS EACH', 400, 270, span(t, tHh, tHh + .5), { size: 28, col: GOLD.lit, align: 'center', spacing: .24 });
      // the backpack opens; the three real items rise, each on its word
      const items = [span(t, tSc - .25, tSc + .3), span(t, tTh - .25, tTh + .3), span(t, tTa - .25, tTa + .3)];
      K.backpack(ctx, B8.x, B8.y, B8.h, t, { open: span(t, tSc - .7, tSc - .2), items });
      caps(ctx, 'A SCALE', B8.x - BW8 * .9, 300, span(items[0], .4, 1), { size: 26, col: P.cream, align: 'center', spacing: .22 });
      caps(ctx, 'A THERMOMETER', B8.x + 10, 250, span(items[1], .4, 1), { size: 26, col: P.cream, align: 'center', spacing: .22 });
      caps(ctx, 'A TAPE FOR', B8.x + BW8 * .9 + 70, 380, span(items[2], .4, 1), { size: 26, col: P.cream, spacing: .22 });
      caps(ctx, "A CHILD'S ARM", B8.x + BW8 * .9 + 70, 416, span(items[2], .5, 1), { size: 26, col: P.cream, spacing: .22 });
      caps(ctx, '(MUAC)', B8.x + BW8 * .9 + 70, 452, span(t, tHu - .3, tHu + .2), { size: 22, col: GOLD.lit, spacing: .22 });
      ctx.restore();
    } };

  // ================================================================ K9 the stipend: reportedly not always on time  (drawn again, small, as the note in K10)
  const MISS = [2, 5, 6, 9, 10];
  const r14 = R['4.14'], tSt9 = Tm.G('stipend', 0, r14 - 1), tRe9 = Tm.G('reportedly', 0, r14 - 1);
  function k9(ctx, t) {
    K.ground(ctx, t, { glow: [960, 440, 1000, .34], col: mixHex(P.blue0, STEEL.deep, .4), stars: 20, seed: 91 });
    big(ctx, [['Stipend', .5]], 960, 250, 96, span(t, tSt9 - .15, tSt9 + .3), { align: 'center' });
    months(ctx, t, { x: 260, y: 360, w: 1400, h: 104, u: span(t, r14 - .2, r14 + .7), cold: true, miss: MISS, ticks: Array.from({ length: 12 }, (_, i) => (MISS.includes(i) ? 0 : span(t, r14 + .35 + i * .1, r14 + .6 + i * .1))) });
    caps(ctx, 'REPORTEDLY NOT ALWAYS ON TIME', 960, 610, span(t, tRe9 - .1, tRe9 + .4), { size: 34, col: STEEL.lit, align: 'center', spacing: .26 });
    K.source(ctx, 'THE STANDARD (KENYA), 22 MAY 2026: MONTHS OF UNPAID STIPENDS REPORTED IN KAJIADO', span(t, tRe9, tRe9 + .5));
  }
  const NOTE = [580, 230, 224, 126];   // the note pinned on the plan sheet (16:9)
  const K9 = { id: '4.14', out: { k: 'pull', lead: .4, dur: 1.1, fadeFrom: .7, fadeTo: .99, win: NOTE },
    draw(ctx, t, s) { ctx.save(); zoomAt(ctx, 1 + .03 * span(t, s.a, s.b), 960, 420); k9(ctx, t); ctx.restore(); } };

  // ================================================================ K10 plans to add A.I.: still mostly plans
  const DISC = [1230, 560, 80];
  const K10 = { id: '4.15', out: { k: 'iris', lead: .45, dur: 1.05, pushA: .45, c: [DISC[0], DISC[1], DISC[2]] },
    draw(ctx, t, s) {
      const tPl = s.w('plans to'), tMo = s.w('mostly plans.');
      K.ground(ctx, t, { glow: [960, 470, 1000, .36], stars: 20, seed: 93 });
      ctx.save(); zoomAt(ctx, 1 + .035 * span(t, s.a, s.b), 960, 480);
      const x = 540, y = 180, w = 840, h = 600; ctx.fillStyle = rgba(PAPER.body, .08); ctx.beginPath(); ctx.roundRect(x, y, w, h, 10); ctx.fill();
      ctx.save(); ctx.setLineDash([16, 11]); ctx.lineDashOffset = -t * 6; ctx.strokeStyle = rgba(PAPER.lit, .75); ctx.lineWidth = 3; ctx.stroke(); ctx.restore();
      caps(ctx, 'PLAN', x + 290, y + 66, 1, { size: 22, col: INK.sub, spacing: .3 });
      big(ctx, [['A.I. for health promoters', 0]], x + 290, y + 150, 52, span(t, tPl - .1, tPl + .4));
      ctx.save(); ctx.setLineDash([10, 12]); ctx.strokeStyle = rgba(INK.sub, .5); ctx.lineWidth = 3; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(x + 60, y + 300 + i * 62); ctx.lineTo(x + 60 + [480, 400, 520, 300][i], y + 300 + i * 62); ctx.stroke(); } ctx.restore();
      ctx.save(); ctx.setLineDash([9, 9]); ctx.lineDashOffset = t * 10; ctx.strokeStyle = rgba(CYAN.body, .85); ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(DISC[0], DISC[1], DISC[2], 0, 7); ctx.stroke(); ctx.beginPath(); ctx.arc(DISC[0], DISC[1], DISC[2] * .55, 0, 7); ctx.stroke(); ctx.restore();
      // the note pinned top left: the stipend months, small (the frame we came from)
      ctx.save(); ctx.translate(NOTE[0], NOTE[1]); ctx.scale(NOTE[2] / W, NOTE[3] / H); ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip(); k9(ctx, t); ctx.restore();
      ctx.strokeStyle = rgba(PAPER.lit, .6); ctx.lineWidth = 2; ctx.strokeRect(...NOTE); ctx.fillStyle = GOLD.lit; ctx.beginPath(); ctx.arc(NOTE[0] + NOTE[2] / 2, NOTE[1] + 6, 7, 0, 7); ctx.fill();
      ctx.restore();
      K.stamp(ctx, 'STILL MOSTLY PLANS', 900, 610, span(t, tMo - .1, tMo + .3), { col: STEEL.lit, size: 50, rot: -.07 });
    } };

  // ================================================================ K11 step 2: not a machine, people
  const K11 = { id: '4.16', out: { k: 'fn', lead: .45, dur: 1.0, fn: K.panFn({ dir: -1 }) },
    draw(ctx, t, s) {
      const tIs = s.w('isn\'t a'), tMa = s.w('machine.'), r17 = s.r('4.17'), back = quartIO(span(t, tIs - .2, tMa + .3));
      K.ground(ctx, t, { glow: [960, 420, 1000, .4], stars: 25, seed: 95 });
      ctx.save(); zoomAt(ctx, 1 + .03 * span(t, s.a, s.b), 960, 480);
      K.machine(ctx, lerp(960, 1600, back), lerp(540, 520, back), lerp(80, 46, back), t, { a: lerp(1, .55, back) });
      caps(ctx, 'NOT A MACHINE', 1600, 610, span(t, tMa - .1, tMa + .3), { size: 26, col: STEEL.lit, align: 'center', spacing: .26 });
      K.stepCard(ctx, t, { n: 2, x: 420, y: 230, w: 900, u: span(t, s.w('second step') - .1, s.w('second step') + .8) });   // lands on "second step"; the disc is pushed aside right after
      ctx.restore();
      sayLine(ctx, t, [['Trained,', s.w('trained,'), .9], ['trusted', s.w('trusted'), .9], ['and', s.w('and paid')], ['paid', s.w('paid on'), .9], ['on', s.w('on time.'), .9], ['time.', s.w('time.'), .9]], 960, 740, 78, { align: 'center', out: 1 - span(t, s.b - .5, s.b - .15) });
      caps(ctx, 'PEOPLE', 960, 650, span(t, r17 - .1, r17 + .4), { size: 28, col: GOLD.lit, align: 'center', spacing: .4 });
    } };

  // ================================================================ K12 Agnes Binagwaho → Q1
  const L = quoteLayout(Tm, 'Q1', { x: 700, w: 1080 }), q = Tm.quote('Q1');
  const w0 = L.lines[0][0], cww = measure(w0.w, L.size, true) + 40, chh = cww * 9 / 16, ccx = w0.x + (cww - 40) / 2, ccy = L.y0 - L.size * .32;
  const COM = [ccx - cww / 2, ccy - chh / 2, cww, chh];   // a 16:9 window round "Community" (a wide word-box would make the kit portal over-zoom B and pump)
  const K12 = { id: '4.18', out: { k: 'portal', lead: .35, dur: 1.15, ease: sineIO, fadeTo: .3, win: COM },
    draw(ctx, t, s) {
      const tAg = s.w('Agnes'), tWr = s.w('wrote'), m = quartIO(span(t, q.start - .9, q.start + .1));
      K.ground(ctx, t, { glow: [lerp(760, 960, m), 470, 1000, .38], stars: 25, seed: 97 });
      rwanda(ctx, 1640 + 14 * span(t, s.a, q.start), 590, 320, span(t, s.a - .1, s.a + 1.1) * (1 - span(t, tWr, q.start - .6)));
      caps(ctx, 'RWANDA', 1640 + 14 * span(t, s.a, q.start), 800, span(t, s.a + .4, s.a + .9) * (1 - span(t, tWr, tWr + .5)), { size: 24, col: STEEL.lit, align: 'center', spacing: .3 });
      caps(ctx, 'RWANDA · FORMER HEALTH MINISTER', 760, 360, span(t, s.a, s.a + .5) * (1 - span(t, tAg - .4, tAg)), { size: 28, col: P.cream, spacing: .26 });
      // the name card, then it becomes the quote's speaker plate (left)
      ctx.save(); ctx.translate(lerp(0, -620 + 40, m), lerp(0, -40, m)); const sc = lerp(1, .62, m); ctx.translate(760, 470); ctx.scale(sc, sc); ctx.translate(-760, -470);
      const qx = span(t, s.b - .95, s.b - .6);   // before the portal: everything but "Community" leaves (masks, no ghosts)
      K.nameCard(ctx, 'Agnes Binagwaho', m < .5 ? 'MINISTER OF HEALTH, RWANDA, 2011–2016' : Q1META.role, 760, 470, span(t, tAg - .1, tAg + .6) * (1 - qx), { size: 84, sub: 26 });
      ctx.restore();
      caps(ctx, 'WROTE WHERE PROGRESS STARTS', 762, 640, span(t, tWr - .1, tWr + .35) * (1 - m), { size: 26, col: GOLD.lit, spacing: .26 });
      caps(ctx, 'RCSI, NOV 2025', 162, 536, span(t, q.start, q.start + .5) * (1 - qx), { size: 20, col: INK.sub, spacing: .2 });
      quoteWords(ctx, t, L, { u: span(t, q.start - .3, q.start + .3), exit: s.b - .95, keep: [0] });
    } };

  return [K1, K2, K3, K4, K5, K6, K7, K8, K9, K10, K11, K12];
}
