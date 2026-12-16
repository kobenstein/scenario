// Film 102 · c01 HOOK (H.01–H.19).
// S1  'H.01' THE LEITBILD (thumbnail A): the huge Earth, you on the hill; frame 0 = the thumbnail type EARTH IN 2050 · H.02 the cyan
//     ring (the machine) draws round the Earth                                     carrier: PORTAL into the Earth's lit limb →
// S3  'H.03' THE VALLEY 2050 (one continuous camera): the door opens, you step out · H.04 the haze lifts · H.05 the river fills · H.06 the
//     camera follows the highway to the long building: A.I. DATA CENTER · H.07 the closed loop · H.08 snow, the heat line to the houses ·
//     H.09 a light line sweeps the same frame to TODAY: steel, a gas stack, a fence, a crowd     carrier: PULL into the Earth's right half →
// S10 'H.10' THE TWO CAMPS round the Earth: HEALS IT (left greens) · H.11 EATING IT (a cyan bite) · H.12 the seam wavers
//                                                                                   carrier: IRIS out of the U.S. on the globe →
// S13 'H.13' GALLUP: the U.S. map, two bars 71 % vs 53 %                         carrier: SLIDE (the plate wipes the camps back) →
// S14 'H.14' THE CARDS: each camp lifts a card · H.15 2025 · H.16 Ember (renewables pass coal) · H.17 IEA (record) · H.18 TRUE · TRUE
//                                                                                   carrier: PULL into the sky of the hill →
// S19 'H.19' THE HILL: two possible Earths, a living one and a hazy one; you between them (c02 continues this frame: the scale rises)
import * as K from '../lib/f102_kit.mjs';
import * as Q from '../lib/f102_parts.mjs';
import fs from 'node:fs';
import { GlobalFonts } from '@napi-rs/canvas';
// frame 0 = thumbnail A: its heavy title type (Inter Display Black where the system has it, else Inter 600), condensed to the thumbnail's width
const BLACK = '/usr/share/fonts/opentype/inter/InterDisplay-Black.otf';
const HEAVY = fs.existsSync(BLACK) && GlobalFonts.registerFromPath(BLACK, 'Inter Display Black') ? 'Inter Display Black' : null;
function thumbType(ctx, s, x, yBase, cap, maxW, col, u) {
  if (u <= 0) return; const size = cap / .73; ctx.save(); ctx.font = HEAVY ? `${size}px "${HEAVY}"` : `600 ${size}px Inter`;
  const w = ctx.measureText(s).width, sx = Math.min(1, maxW / w), k = rise(u);
  ctx.beginPath(); ctx.rect(x - 20, yBase - cap * 1.25, maxW + 60, cap * 1.5); ctx.clip();
  ctx.translate(x, yBase + (1 - k) * cap * 1.3); ctx.scale(sx, 1);
  ctx.shadowColor = rgba(col, .55); ctx.shadowBlur = cap * .22; ctx.fillStyle = col; ctx.fillText(s, 0, 0); ctx.shadowBlur = 0; ctx.fillText(s, 0, 0);
  ctx.restore();
}
const { W, H, P, rgba, clamp, lerp, span, sineIO, quartIO, expoOut, rise, big, caps, GOLD, CYAN, AMBER, INK, STEEL, LEAF, ASH } = K;
const { lab, env, zoomAt } = K;

export const LEIT = { cx: 1545, cy: 745, R: 700, hill: [535, 858] };   // thumbnail A composition
// the hill with two Earths (H.19, and the first beat of c02 1.01): o { earths 0..1, sink 0..1 (they sink toward the pans), you, cam }
export const TWO = { L: [600, 360, 205], R: [1320, 360, 205], hill: [960, 868] };
export function twoEarths(ctx, t, o = {}) {
  ctx.fillStyle = K.lin(ctx, 0, 0, 0, H, [[0, '#070a26'], [.55, '#0c1850'], [1, '#14246a']]); ctx.fillRect(-W, -H, W * 3, H * 3);
  const cam = o.cam || { x: 0, y: 0, z: 1 };
  K.view(ctx, cam, .15, () => K.stars(ctx, 102, 150, t, [-100, -60, W + 200, H * .9], .9));
  const ea = o.earths ?? 1;
  if (ea > 0) K.view(ctx, cam, .55, () => {
    const sk = o.sink ?? 0;
    for (const [side, slot] of [['L', 1], ['R', 2]]) {
      const [x, y, r] = TWO[side], yy = y + sk * 220, rr = r * (1 - .55 * sk);
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = K.rad(ctx, x, yy, rr * 1.9, [[0, rgba(side === 'R' ? '#9fd17a' : '#9a9488', .16 * ea)], [1, rgba('#2a4fb0', 0)]]); ctx.fillRect(x - rr * 2, yy - rr * 2, rr * 4, rr * 4); ctx.restore();
      const live = side === 'R';
      K.earth(ctx, x, yy, rr, t, { a: ea * (1 - sk * .3), slot, N: 420, lon: live ? -60 : 20, spin: 2, green: live ? .9 : 0, haze: live ? 0 : .95, clouds: live ? .7 : .3, glow: .8 });
    }
  });
  K.view(ctx, cam, 1, () => {
    const [hx, hy] = K.hill(ctx, t, { x: TWO.hill[0], y: TWO.hill[1], rim: .7 });
    const yu = o.you ?? 1; if (yu > 0) K.du(ctx, hx, hy + 2, 104, { pose: 'look', dir: o.dir ?? 1, light: 1, back: .7, look: .9 });
    if (o.after) o.after(ctx, hx, hy);
  });
}

export default async function c01(Tm, R) {
  // ================================================================ S1 THE LEITBILD
  const EO = (t) => ({ cx: LEIT.cx, cy: LEIT.cy, R: LEIT.R, lon: -62, tilt: .44, spin: 1.0, N: 1100 });
  const camS1 = (t, s) => ({ x: K.drift(t, 6, 1) + 40 * sineIO(span(t, 0, s.b)), y: K.drift(t, 3, 3), z: 1 + .045 * sineIO(span(t, -.3, s.b + .4)) });
  // out: IRIS from a point of dawn light on the lit limb (the valley lies there): the camera dives into it
  const S1 = { id: 'H.01', out: { k: 'iris', lead: .35, dur: 1.3, pushA: .9, c: (t, s) => { const p = Q.globePt(LEIT.cx, LEIT.cy, LEIT.R, t, EO(t), 41, -104); const q = K.viewPt(camS1(t, s), .55, p[0], p[1]); return [q[0], q[1], 26]; } },
    draw(ctx, t, s) {
      const t2 = s.r('H.02'), tAI = s.w('A.I. right', 0, t2 + .5);
      const ring = span(t, tAI - .25, tAI + 1.3);
      K.leitbild102(ctx, t, { cam: camS1(t, s), earth: { ...EO(t), ring, ringR: 1.16, ringRy: .25, ringRot: -.16, ringSpeed: .06 }, you: 1, figH: 112, hillX: LEIT.hill[0], hillY: LEIT.hill[1] });
      // frame 0 = the thumbnail type; it sinks once the sentence has been said
      const th = 1 - span(t, 2.75, 3.35);
      thumbType(ctx, 'EARTH IN', 76, 352, 236, 800, '#fff6dc', th);
      thumbType(ctx, '2050', 76, 648, 236, 620, '#f7d36a', th);
    } };

  // ================================================================ S3 THE VALLEY 2050 → TODAY
  const S3 = { id: 'H.03', pre: .9, out: { k: 'pull', lead: .35, dur: 1.25, ease: sineIO, fadeFrom: .5, fadeTo: .95, win: [990, 290, 300, 169], radius: 20 },
    draw(ctx, t, s) {
      const t3 = s.r('H.03'), t4 = s.r('H.04'), t5 = s.r('H.05'), t6 = s.r('H.06'), t7 = s.r('H.07'), t8 = s.r('H.08'), t9 = s.r('H.09');
      const tDC = s.w('data center', 0, t6 + 3.2), tDrop = s.w('drop', 0, t7 + 1), tWarm = s.w('warms', 0, t8 + 1.6), tFight = s.w('fight', 0, t9 + .8);
      const cam = Q.chain(t, { x: 0, y: 0, z: 1.34, fx: 330, fy: 760 }, [
        [t4 - .25, 2.0, { z: 1.0, fx: 760, fy: 640 }],
        [t6 + .1, 2.4, { x: 340, z: 1.14, fx: 1300, fy: 690 }],
        [t8 + .2, 2.2, { x: -60, z: 1.08, fx: 820, fy: 720 }],
        [t9 - .1, 1.8, { x: 120, z: 1.02, fx: 1000, fy: 640 }],
      ]);
      cam.x += K.drift(t, 5, 2); cam.y += K.drift(t, 3, 4);
      const door = span(t, t3 + .02, t3 + .7), wk = span(t, t3 + .45, t3 + 2.1);
      const youX = lerp(320, 540, sineIO(wk)), walk = wk > 0 && wk < 1 ? (t - t3) * 7 : null;
      const sweepU = span(t, t9 - .05, t9 + 1.6), today = sweepU >= 1 ? 1 : sweepU > 0 ? .5 : 0, sweep = lerp(-80, W + 120, sineIO(sweepU));
      K.valley(ctx, t, { cam, door, you: { x: youX, y: 860, h: 150, walk, pose: wk >= 1 ? 'look' : 'stand', view: 'back', look: .3 }, air: sineIO(span(t, t4 - .1, t4 + 1.3)),
        turbines: sineIO(span(t, t4, t4 + 1.6)), river: sineIO(span(t, t5 - .05, t5 + 1.4)), label: span(t, tDC - .3, tDC + .5), loop: span(t, tDrop - .7, tDrop + .3),
        snow: span(t, t8 - .2, t8 + 1.2) * (1 - span(t, t9 - .2, t9 + .6)), heat: span(t, tWarm - 1.0, tWarm + .4) * (1 - span(t, t9 - .3, t9 + .3)), today, sweep, crowd: span(t, tFight - .2, tFight + 1.4) });
      // labels in screen space (pinned to the building in the .9 plane)
      const [bx0, bx1, by, bh] = K.VAL.bld, mid = (bx0 + bx1) / 2, top = by - bh - (mid - bx0) * .004 - 26;
      const [lx, ly] = K.viewPt(cam, .9, mid, top - 116);
      const out9 = 1 - span(t, t9 - .3, t9 + .2), uDC = env(t, tDC - .1, 1e9) * out9, uLp = env(t, tDrop - .2, 1e9) * out9 * (1 - span(t, tWarm - 1.2, tWarm - .8));
      Q.backing(ctx, lx, ly - 52, 560, uLp > 0 ? 104 : 60, Math.max(uDC, uLp));
      lab(ctx, 'A.I. DATA CENTER', lx, ly - 40, uDC, { size: 30, col: P.cream });
      lab(ctx, 'CLOSED LOOP · NO RIVER WATER', lx, ly + 2, uLp, { size: 24, col: CYAN.body });
      const [hx, hy] = K.viewPt(cam, 1, 760, 690);
      const uH = env(t, tWarm - .2, 1e9) * out9; Q.backing(ctx, hx, hy - 10, 420, 56, uH);
      lab(ctx, 'WASTE HEAT → HOMES', hx, hy, uH, { size: 26, col: AMBER.lit });
      // the year of the frame (top centre): 2050 → TODAY as the sweep passes the centre
      const yu = span(t, t3 + .3, t3 + 1.0), past = sweep > 960 && sweepU > 0;
      lab(ctx, past ? 'TODAY' : '2050', 960, 128, yu * (past ? span(sweepU, .5, .7) : 1 - span(sweepU, .42, .5)), { size: 30, col: past ? STEEL.lit : GOLD.lit, spacing: .3 });
    } };

  // ================================================================ S10 THE TWO CAMPS
  const EC = { cx: 960, cy: 400, R: 330 }, EOc = { lon: -96, spin: .8, tilt: .32 };
  const usAt = (t) => Q.globePt(EC.cx, EC.cy, EC.R, t, EOc, 39, -97);
  const S10 = { id: 'H.10', pre: .3, out: { k: 'iris', lead: .35, dur: 1.2, c: (t) => { const p = usAt(t); return [p[0], p[1], 80]; } },
    draw(ctx, t, s) {
      const t10 = s.r('H.10'), t11 = s.r('H.11'), t12 = s.r('H.12'), tHeal = s.w('heal', 0, t10 + 1.2), tEat = s.w('eating', 0, t11 + 1.4);
      K.ground(ctx, t, { glow: [960, 420, 900, .4], stars: 80 });
      const z = 1.02 + .04 * sineIO(span(t, s.a, s.b + .5));
      ctx.save(); zoomAt(ctx, z, 960, 470);
      const gL = sineIO(span(t, tHeal - .5, tHeal + 1.2)), bite = sineIO(span(t, tEat - .6, tEat + 1.4));
      K.earth(ctx, EC.cx, EC.cy, EC.R, t, { ...EOc, N: 600, greenL: gL, hazeR: bite * .9, bite: bite > 0 ? { x: 1.05, y: .1, r: .55 * bite, e: 1 } : null, glow: 1 });
      // the seam between the halves wavers like a question
      const sq = span(t, t12 - .3, t12 + .4);
      if (sq > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = rgba(GOLD.lit, .75 * sq); ctx.lineWidth = 3; ctx.beginPath();
        for (let i = 0; i <= 40; i++) { const k = i / 40, yy = EC.cy - EC.R + k * EC.R * 2, xx = EC.cx + Math.sin(k * 9 + t * 3) * 10 * sq * Math.sin(Math.PI * k); i ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); ctx.restore(); }
      // the camps
      Q.crowdFace(ctx, 430, 842, t, { n: 9, gap: 52, h: 92, signs: 'heal', u: span(t, s.a, s.a + 1.2), face: 1, seed: 3 });
      Q.crowdFace(ctx, 1490, 842, t, { n: 9, gap: 52, h: 92, signs: 'eat', u: span(t, s.a + .3, s.a + 1.5), face: -1, seed: 8 });
      ctx.restore();
      lab(ctx, 'HEALS IT', 430, 640, env(t, tHeal - .1, 1e9), { size: 32, col: LEAF.lit });
      lab(ctx, 'EATING IT', 1490, 640, env(t, tEat - .1, 1e9), { size: 32, col: STEEL.lit });
    } };

  // ================================================================ S13 GALLUP
  const S13 = { id: 'H.13', pre: .4, out: { k: 'slide', lead: .3, dur: 1.0, dir: -1 },
    draw(ctx, t, s) {
      const t13 = s.r('H.13'), tDC = s.w('data center', 0, t13 + 2.2), tNuc = s.w('nuclear', 0, t13 + 4.6);
      K.ground(ctx, t, { glow: [960, 380, 1000, .36], stars: 30 });
      const z = 1.0 + .03 * sineIO(span(t, s.a, s.b));
      ctx.save(); zoomAt(ctx, z, 960, 420);
      const F = K.mapFrame({ lon0: -126, lon1: -66, lat0: 23, lat1: 50 }, [180, 90, 1560, 560]);
      K.mapDraw(ctx, F, { shapes: [['USA', rgba('#26357e', .85), rgba(STEEL.lit, .35), 1]], lw: 1.4 });
      // a slow light passes over the map (alive, no data)
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; const lx = lerp(100, 1800, span(t, s.a, s.b)); ctx.fillStyle = K.rad(ctx, lx, 330, 520, [[0, rgba('#6f86d8', .18)], [1, rgba('#6f86d8', 0)]]); ctx.fillRect(0, 0, W, 700); ctx.restore();
      ctx.restore();
      ctx.fillStyle = rgba(K.NIGHT.a, .72); ctx.beginPath(); ctx.roundRect(150, 560, 1620, 270, 18); ctx.fill();
      Q.hbar(ctx, 220, 650, 1000, 34, span(t, tDC - .2, tDC + 1.2), { track: 1000, label: 'OPPOSE AN A.I. DATA CENTER NEARBY', val: '71 %', col: GOLD });
      Q.hbar(ctx, 220, 770, 1000, 34, span(t, tNuc - .2, tNuc + 1.2), { track: 1000, label: 'OPPOSE A NUCLEAR POWER PLANT NEARBY', val: '53 %', col: STEEL, labCol: STEEL.lit });
      K.source(ctx, 'GALLUP · U.S. ADULTS · MAY 2026', span(t, tDC, tDC + .6), { y: 846 });
    } };

  // ================================================================ S14 THE CARDS
  const CL = [560, 400], CR = [1360, 400], CW = 620, CH = 400;
  const S14 = { id: 'H.14', out: { k: 'pull', lead: .4, dur: 1.3, ease: sineIO, fadeFrom: .45, fadeTo: .95, win: [450, 120, 1020, 574], radius: 18 },
    draw(ctx, t, s) {
      const t14 = s.r('H.14'), t15 = s.r('H.15'), t16 = s.r('H.16'), t17 = s.r('H.17'), t18 = s.r('H.18');
      const tRen = s.w('Renewables', 0, t16 + .2), tCoal = s.w('coal', 0, t16 + 2.6), tRec = s.w('more power', 0, t17 + 1.2);
      K.ground(ctx, t, { glow: [960, 420, 900, .34], stars: 60 });
      Q.crowdFace(ctx, 430, 842, t, { n: 9, gap: 52, h: 92, signs: 'heal', u: 1, face: 1, seed: 3, lift: span(t, t14 + .2, t14 + 1.1) });
      Q.crowdFace(ctx, 1490, 842, t, { n: 9, gap: 52, h: 92, signs: 'eat', u: 1, face: -1, seed: 8, lift: span(t, t14 + .5, t14 + 1.4) });
      const fL = span(t, tRen - .5, tRen + .2), fR = span(t, t17 - .25, t17 + .45), tk = span(t, t18 - .1, t18 + .5);
      Q.flipCard(ctx, t, CL[0], CL[1], CW, CH, fL, (c, w, h) => {
        caps(c, 'WORLD ELECTRICITY · SHARE · 2025', -w / 2 + 40, -h / 2 + 64, 1, { size: 20, col: INK.sub, spacing: .16 });
        Q.hbar(c, -w / 2 + 40, -30, 1200 * .338, 40, span(t, tRen, tRen + 1.2), { label: 'RENEWABLES', val: '33.8 %', col: GOLD, valSize: 46 });
        Q.hbar(c, -w / 2 + 40, 90, 1200 * .330, 40, span(t, tCoal - .2, tCoal + 1.0), { label: 'COAL', val: '33.0 %', col: ASH, labCol: STEEL.lit, valSize: 46 });
        caps(c, 'FIRST TIME IN 100 YEARS', -w / 2 + 40, h / 2 - 34, span(t, tCoal + .4, tCoal + 1.1), { size: 20, col: GOLD.lit, spacing: .2 });
      }, { u: span(t, t14 + .2, t14 + 1.2), rot: -.04, tick: tk });
      Q.flipCard(ctx, t, CR[0], CR[1], CW, CH, fR, (c, w, h) => {
        caps(c, 'DATA-CENTRE ELECTRICITY · WORLD', -w / 2 + 40, -h / 2 + 64, 1, { size: 20, col: INK.sub, spacing: .16 });
        const yb = h / 2 - 70, k1 = span(t, t17 + .1, t17 + 1.0), k2 = span(t, tRec - .2, tRec + .9);
        Q.vbar(c, -110, yb, 120, 415 * .38, k1, { col: STEEL, val: '415', label: '2024 · TWh', valSize: 44 });
        Q.vbar(c, 110, yb, 120, 485 * .38, k2, { col: Q.CY, val: '485', label: '2025 · TWh', valSize: 44 });
        caps(c, 'RECORD', 186, yb - 485 * .38 + 30, span(k2, .6, 1), { size: 20, col: CYAN.body, spacing: .24 });
      }, { u: span(t, t14 + .5, t14 + 1.5), rot: .04, tick: span(t, t18 + .05, t18 + .65) });
      // the year both facts come from
      const y15 = span(t, t15 - .1, t15 + .6);
      if (y15 > 0) { big(ctx, [['2025', .9]], 960, 150, 96, y15, { align: 'center' }); caps(ctx, 'SAME YEAR', 960, 190, span(y15, .4, 1), { size: 20, col: GOLD.lit, align: 'center', spacing: .3 }); }
      const srcU = span(t, t16, t16 + .6) * (1 - span(t, t17 - .2, t17 + .2));
      K.source(ctx, 'EMBER · GLOBAL ELECTRICITY REVIEW · APR 2026', srcU, { y: 846 });
      K.source(ctx, 'IEA · KEY QUESTIONS ON ENERGY AND AI · APR 2026', span(t, t17 + .2, t17 + .8), { y: 846, x: 1100 });
    } };

  // ================================================================ S19 THE HILL: TWO EARTHS
  const S19 = { id: 'H.19', pre: .3,
    draw(ctx, t, s) {
      const z = 1.06 - .05 * sineIO(span(t, s.a - .4, s.b + .8));
      ctx.save(); zoomAt(ctx, z, 960, 600);
      twoEarths(ctx, t, { cam: { x: K.drift(t, 5, 3), y: K.drift(t, 2, 1), z: 1 }, earths: 1, you: 1 });
      ctx.restore();
    } };

  return [S1, S3, S10, S13, S14, S19];
}
