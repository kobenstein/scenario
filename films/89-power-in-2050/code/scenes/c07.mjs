// Film 89 · c07 ACT 6 (6.01–6.20): the deeper doubt (status), the campfire, and the two things the good future needs.
// S601 '6.01' deeper than laws and taxes: the camera sinks below the signed papers into the dark · 6.02 the tower far away dims ·
//      6.03 US: the many light up · 6.04 steps rise under them · 6.05 one ends up on top, against the orb · 6.06 the orb sinks behind
//      him, cold                                                       HARD CUT at mid-roll 3 (step rhyme: the top step and its figure stay)
// S607 '6.07' (from MR3) the same steps as warm terraces, people on every level: STATUS · 6.09 RANKS STAY · a lamp on the top step
//                                                                     carrier: IRIS out of the lamp into the fire →
// S610 '6.10' THE CAMPFIRE: BEFORE FARMING, AS EQUALS · 6.11 one stands up and grows · 6.12 the circle turns to him · 6.13 CHRISTOPHER BOEHM,
//      48 SOCIETIES · 6.14 WOW: mocked, ignored, punished, the big man is cut down to size · 6.15 HUMAN · 6.16 DOWN TO SIZE
//                                                                     carrier: PULL into the terraces →
// S617 '6.17' the terraces stay (RANKS ✓) · 6.18 TWO THINGS · 6.19 A FLOOR: a gold floor catches a faller · 6.20 a ballot swaps the top
//                                                                     carrier: PORTAL into the floor's light → the good street (c08)
import * as K from '../lib/f89_kit.mjs';
import * as Q from '../lib/f102_parts.mjs';
import { plate, camAt, word, backing } from './world89.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, expoOut, back, view, viewPt, GOLD, CYAN, STEEL, NIGHT, INK, caps, lab, big, T, prng, drift } = K;

// the steps (a stepped pyramid / terraces): step i spans x 960 ± (450 − 90 i), top at y 800 − 80 (i + 1)
const NS = 5, SY = 800, SH = 80, half = (i) => 450 - 90 * i, level = (x) => { let l = 0; for (let i = 0; i < NS; i++) if (Math.abs(x - 960) < half(i) - 20) l = i + 1; return l; };
function steps(ctx, rise, o = {}) {      // rise(i) 0..1 per step; o.warm 0..1, o.cold 0..1
  for (let i = 0; i < NS; i++) { const k = rise(i); if (k <= 0) continue; const top = SY - SH * i - SH * k, x0 = 960 - half(i), w = half(i) * 2;
    ctx.fillStyle = mixHex(mixHex(NIGHT.d, STEEL.shade, .35 + .07 * i), mixHex('#6a4a2e', '#c98a3a', .3 + .1 * i), o.warm ?? 0); ctx.fillRect(x0, top, w, SY - SH * i - top + 1);
    ctx.fillStyle = rgba(mixHex(STEEL.lit, GOLD.lit, o.warm ?? 0), .35 + .2 * (o.warm ?? 0)); ctx.fillRect(x0, top, w, 3); }
}
const stepTop = (l, rise) => { let y = SY; for (let i = 0; i < l; i++) y -= SH * rise(i); return y; };

export default async function c07(Tm, R) {
  const r = (id) => R[id], MR3 = Tm.MR(3);
  // ================================================================ S601 DEEPER · US · STEPS · ON TOP · THE GOOD ENDING SINKS
  const t601 = r('6.01'), t602 = r('6.02'), t603 = r('6.03'), t604 = r('6.04'), t605 = r('6.05'), t606 = r('6.06');
  const CROWD = (() => { const r_ = prng(66), a = []; for (let i = 0; i < 34; i++) { const x = 150 + i * 49 + r_() * 16; if (Math.abs(x - 960) < 110) continue; a.push([x, 112 + r_() * 30, r_()]); } return a; })();
  const S601 = { id: '6.01', out: { k: 'cut' },
    draw(ctx, t, s) {
      const tDeep = s.w('deeper', 0, t601 + 1.4), tPow = s.w('people in power', 0, t602 + 1.4), tUs = s.w('us', 0, t603 + .6), tAbove = s.w('above', 0, t604 + 1.2), tTop = s.w('on top', 0, t605 + 1.4), tDie = s.w('die', 0, t606 + 1.6);
      const k = sineIO(span(t, t601 - .3, tDeep + 1.8)), cam = { x: 0, y: lerp(-824, 0, k), z: lerp(1.6, 1, k) };
      const rise = (i) => expoOut(span(t, tAbove - .6 + i * .18, tAbove + .2 + i * .18)), sink = sineIO(span(t, tDie - .8, tDie + .9));
      K.sky89(ctx, t, { cam, dawn: .15 * (1 - sink), cold: .4 + .5 * sink, stars: 1 });
      view(ctx, cam, .25, () => { ctx.save(); ctx.globalAlpha *= .6 * (1 - span(t, tPow - .2, tPow + .8) * .75); K.tower(ctx, 1560, 820, 300, t, { w: 80, beam: .2, owners: 1, fh: 20, cold: .5 }); ctx.restore(); });
      view(ctx, cam, 1, () => {
        // the signed papers above (where the camera starts)
        ctx.save(); ctx.globalAlpha *= 1 - span(t, tDeep, tDeep + 1.4); [[880, -.05], [960, 0], [1040, .05]].forEach(([x, rot], i) => K.sheet89(ctx, x, -300 + i * 6, t, { w: 70, h: 84, lines: 3, sign: 1, signLine: false, rot, glow: .3 })); ctx.restore();
        // the orb (the good ending) behind the top, sinking at "die"
        K.orb(ctx, 960, lerp(300, 640, sink), 150, t, { lit: 1 - .6 * sink, cold: .2 + .7 * sink, a: span(t, tTop - 1.2, tTop) * (1 - .4 * sink) });
        ctx.fillStyle = NIGHT.d; ctx.fillRect(-400, SY, 2800, 600);
        steps(ctx, rise, { warm: 0 });
        // the many: on the ground, then lifted by the steps under them; one stands on top
        const lit = span(t, tUs - .3, tUs + .4);
        for (const [x, h, q] of CROWD) { const l = level(x); K.person(ctx, x, stepTop(l, rise), h * (1 - .08 * l), { dir: x < 960 ? 1 : -1, back: .5, look: .3 + .1 * l, rim: mixHex(STEEL.lit, GOLD.lit, lit * (1 - .5 * sink)), light: x < 960 ? 1 : -1 }); }
        const top = span(t, tTop - .9, tTop), ty = lerp(SY, stepTop(NS, rise), sineIO(top));
        K.person(ctx, 960, ty, 150, { dir: 1, look: .1, rim: mixHex(GOLD.lit, STEEL.lit, sink), light: 1, armR: [.25, .2], back: 0 });
        caps(ctx, 'US', 960, 900 - 120, lit * (1 - span(t, tAbove - .5, tAbove)), { size: 40, col: GOLD.lit, align: 'center', spacing: .4 });
        caps(ctx, 'ON TOP', 1160, stepTop(NS, rise) - 90, span(t, tTop - .1, tTop + .4) * (1 - span(t, tDie - .6, tDie - .2)), { size: 28, col: P.cream, align: 'left', spacing: .24 });
      });
      { const kk = span(t, tDeep - .2, tDeep + .3) * (1 - span(t, tPow - .6, tPow - .2)); if (kk > 0) caps(ctx, 'DEEPER THAN LAWS AND TAXES', 960, 200, kk, { size: 26, col: INK.sub, align: 'center', spacing: .22 }); }
    } };

  // ================================================================ S607 STATUS · RANKS STAY (warm terraces, same steps)
  const t607 = r('6.07'), t608 = r('6.08'), t609 = r('6.09');
  const LAMP = [1010, SY - SH * NS - 70];
  const S607 = { id: '6.07', pre: () => R['6.07'] - MR3, out: { k: 'iris', lead: .5, dur: 1.2, c: [LAMP[0], LAMP[1], 30] },
    draw(ctx, t, s) {
      const tTrue = s.w('true', 0, t607 + .8), tStat = s.w('status', 0, t608 + 1.8), tRanks = s.w('Ranks', 0, t609), tAway = s.w('going away', 0, t609 + .9);
      const cam = { x: drift(t, 5, 1) * span(t, MR3, MR3 + 2), y: drift(t, 3, 4) * span(t, MR3, MR3 + 2), z: 1 + .05 * sineIO(span(t, MR3, s.b)), fx: LAMP[0], fy: LAMP[1] + 60 };
      K.sky89(ctx, t, { cam, dawn: .85, stars: .3 });
      const full = (i) => 1;
      view(ctx, cam, 1, () => {
        K.halo(ctx, 960, 300, 700, .25, GOLD.base, GOLD.core);
        ctx.fillStyle = mixHex(NIGHT.d, '#3a2a30', .5); ctx.fillRect(-400, SY, 2800, 600);
        steps(ctx, full, { warm: 1 });
        // people on every level (status everywhere)
        const pu = span(t, tStat - .9, tStat + .4), r_ = prng(71);
        for (let l = 0; l < NS; l++) { const n = 9 - 2 * l; for (let j = 0; j < n; j++) { const x = 960 - half(l) + 50 + j * ((half(l) * 2 - 100) / Math.max(1, n - 1)) + r_() * 10; if (l === NS - 1 || (Math.abs(x - 960) < 70 && l >= NS - 2)) continue;
          const k = span(pu, (l + j * .1) / 8, (l + j * .1) / 8 + .3); if (k <= 0) continue; ctx.save(); ctx.globalAlpha *= clamp(k * 2); K.person(ctx, x, SY - SH * l, 92 - 6 * l, { dir: x < 960 ? 1 : -1, look: .5, back: .4, rim: GOLD.lit, light: x < 960 ? 1 : -1 }); ctx.restore(); } }
        K.person(ctx, 960, SY - SH * NS, 150, { dir: 1, look: .1, rim: GOLD.lit, light: 1, armR: [.25, .2], back: 0 });
        // the lamp on the top step
        const lu = span(t, tAway - .2, tAway + .4); ctx.fillStyle = mixHex(NIGHT.d, STEEL.shade, .6); ctx.fillRect(LAMP[0] - 3, LAMP[1], 6, 70); K.halo(ctx, LAMP[0], LAMP[1], 50 + 30 * lu, .4 + .4 * lu, GOLD.base, GOLD.core); ctx.fillStyle = GOLD.core; ctx.beginPath(); ctx.arc(LAMP[0], LAMP[1], 9, 0, 7); ctx.fill();
      });
      caps(ctx, 'PART OF THAT IS TRUE', 960, 170, span(t, tTrue - .5, tTrue) * (1 - span(t, tStat - .8, tStat - .55)), { size: 26, col: P.cream, align: 'center', spacing: .22 });
      caps(ctx, 'STATUS · EVERYWHERE', 960, 170, span(t, tStat - .5, tStat) * (1 - span(t, tRanks - .3, tRanks - .05)), { size: 30, col: GOLD.lit, align: 'center', spacing: .24 });
      caps(ctx, "RANKS AREN'T GOING AWAY", 960, 170, span(t, tRanks - .05, tRanks + .4), { size: 30, col: P.cream, align: 'center', spacing: .22 });
    } };

  // ================================================================ S610 THE CAMPFIRE · THE BIG MAN CUT DOWN TO SIZE
  const ids = ['6.10', '6.11', '6.12', '6.13', '6.14', '6.15', '6.16'], T_ = Object.fromEntries(ids.map((i) => [i, r(i)]));
  const FIRE = [960, 660], RING = (() => { const a = []; for (let i = 0; i < 14; i++) { const q = Math.PI * .08 + (i / 13) * Math.PI * .84; a.push([960 + Math.cos(q) * 470 * (i % 2 ? 1 : .96), 660 + Math.sin(q) * 110 - 0, i]); } for (let i = 0; i < 6; i++) { const q = Math.PI * 1.18 + (i / 5) * Math.PI * .64; a.push([960 + Math.cos(q) * 430, 640 + Math.sin(q) * 60, 14 + i]); } return a.sort((p, q) => p[1] - q[1]); })();
  const BIG = [1210, 600];
  const S610 = { id: '6.10', out: { k: 'pull', lead: .5, dur: 1.3, ease: sineIO, fadeFrom: .4, fadeTo: .9, radius: 8, win: [880, 300, 160, 90] },
    draw(ctx, t, s) {
      const w_ = (ph, fb) => s.w(ph, 0, fb), tFarm = w_('farming', T_['6.10'] + .9), tEq = w_('equals', T_['6.10'] + 2.9), tRule = w_('rule', T_['6.11'] + 1.4), tGroup = w_('group', T_['6.12'] + .6), tAllow = w_('allow', T_['6.12'] + 1.4),
        tBoehm = w_('Boehm', T_['6.13'] + 1.6), tDoz = w_('dozens', T_['6.13'] + 2.6), tBig = w_('big man', T_['6.14'] + 1.2), tMock = w_('mocked', T_['6.14'] + 2.2), tIgn = w_('ignored', T_['6.14'] + 3.0), tPun = w_('punished', T_['6.14'] + 4.6),
        tHum = w_('is human', T_['6.15'] + 1.4), tCut = w_('cutting', T_['6.16'] + .4), tSize = w_('size', T_['6.16'] + 1.8);
      const cam = camAt(t, { z: 1.0, fy: 600 }, [[T_['6.11'] - .3, 2.2, { z: 1.12, fx: BIG[0], fy: 520 }, sineIO], [T_['6.13'] - .3, 1.6, { z: 1.0, fx: 960, fy: 600 }, sineIO], [tBig - .3, 1.6, { z: 1.1, fx: 1100, fy: 520 }, sineIO], [tPun + .6, 2.4, { z: 1.0, fx: 960, fy: 560 }, sineIO]]);
      // the big man: stands at "rule", grows at "big man", shrinks back at "punished" (heavy settle)
      const stand = span(t, tRule - .6, tRule + .1), grow = expoOut(span(t, tBig - .3, tBig + .7)) * (1 - expoOut(span(t, tPun - .1, tPun + .5))) + .35 * span(t, tRule - .2, tRule + .6) * (1 - span(t, tBig - .3, tBig));
      const settle = Math.sin(Math.PI * 3 * span(t, tPun + .4, tPun + 1.2)) * (1 - span(t, tPun + .4, tPun + 1.2)) * .06;
      const bh = 150 * (1 + 1.9 * grow - settle), turned = span(t, tGroup - .3, tGroup + .5), backs = span(t, tIgn - .2, tIgn + .4) * (1 - span(t, tPun - .2, tPun + .3)), close = sineIO(span(t, tPun - .3, tPun + .6));
      K.sky89(ctx, t, { cam, dawn: .1, stars: 1.2, seed: 61 });
      view(ctx, cam, 1, () => {
        ctx.fillStyle = mixHex(NIGHT.d, '#241a2a', .5); ctx.fillRect(-400, 640, 2800, 600);
        // 48 societies: small fires along the horizon
        const du = span(t, tDoz - .6, tDoz + .8); if (du > 0) for (let i = 0; i < 48; i++) { const x = 120 + (i % 24) * 73, y = 560 + Math.floor(i / 24) * 30, k = span(du, i / 60, i / 60 + .2); if (k <= 0) continue; K.halo(ctx, x, y, 14, .7 * k, GOLD.base, GOLD.core); ctx.fillStyle = rgba(GOLD.core, k); ctx.beginPath(); ctx.arc(x, y, 3, 0, 7); ctx.fill(); }
        // the fire
        const fl = 1 + .12 * Math.sin(t * 9) + .08 * Math.sin(t * 13.7); K.halo(ctx, FIRE[0], FIRE[1] - 30, 380 * fl, .55, GOLD.base, GOLD.core);
        ctx.fillStyle = GOLD.lit; ctx.beginPath(); ctx.moveTo(FIRE[0] - 34, FIRE[1]); ctx.quadraticCurveTo(FIRE[0] - 20, FIRE[1] - 60 * fl, FIRE[0] + 4 * Math.sin(t * 7), FIRE[1] - 96 * fl); ctx.quadraticCurveTo(FIRE[0] + 24, FIRE[1] - 50 * fl, FIRE[0] + 34, FIRE[1]); ctx.closePath(); ctx.fill();
        ctx.fillStyle = GOLD.core; ctx.beginPath(); ctx.moveTo(FIRE[0] - 16, FIRE[1]); ctx.quadraticCurveTo(FIRE[0], FIRE[1] - 54 * fl, FIRE[0] + 16, FIRE[1]); ctx.fill();
        // the big man's shadow (long, then gone)
        if (grow > 0) { ctx.save(); ctx.globalAlpha *= .55 * grow; ctx.fillStyle = '#02040f'; ctx.beginPath(); ctx.moveTo(BIG[0] - 26, BIG[1] + 2); ctx.lineTo(BIG[0] + 26, BIG[1] + 2); ctx.lineTo(BIG[0] + 60 + 640 * grow, BIG[1] + 30 + 40 * grow); ctx.lineTo(BIG[0] + 20 + 600 * grow, BIG[1] + 70 + 60 * grow); ctx.closePath(); ctx.fill(); ctx.restore(); }
        // the circle: seated equals; they turn to him, mock him, turn their backs, close in
        for (const [x0, y0, i] of RING) { const toward = BIG[0] - x0, x = lerp(x0, lerp(x0, BIG[0], .22), close * (Math.abs(toward) < 700 ? 1 : 0)), y = lerp(y0, lerp(y0, BIG[1], .2), close);
          const dir = turned > .5 ? (backs > .5 ? (toward > 0 ? -1 : 1) : (toward > 0 ? 1 : -1)) : (x0 < 960 ? 1 : -1);
          K.person(ctx, x, y, 118, { pose: close > .3 ? 'stand' : 'sit', dir, look: .2, rim: GOLD.lit, light: x < 960 ? 1 : -1 });
          const mk = span(t, tMock - .1 + (i % 5) * .08, tMock + .6 + (i % 5) * .08); if (mk > 0 && mk < 1) { ctx.strokeStyle = rgba(GOLD.core, .9 * (1 - mk)); ctx.lineWidth = 3; for (let j = 0; j < 2; j++) { ctx.beginPath(); ctx.arc(x + 12 + j * 14, y - 150 - 30 * mk - j * 8, 7, .2, Math.PI - .2); ctx.stroke(); } } }
        if (stand > 0) { ctx.save(); ctx.globalAlpha *= clamp(stand * 3); K.person(ctx, BIG[0], BIG[1], bh, { pose: 'stand', dir: -1, look: .1, rim: mixHex(GOLD.lit, STEEL.lit, grow), light: -1, armR: grow > .3 ? [2.0 + .3 * Math.sin(t * 2), 1.9] : undefined, armL: grow > .3 ? [-.9, -1.6] : undefined }); ctx.restore(); }
        caps(ctx, 'BEFORE FARMING', 960, 210, span(t, tFarm - .2, tFarm + .3) * (1 - span(t, T_['6.11'] - .5, T_['6.11'])), { size: 28, col: INK.sub, align: 'center', spacing: .24 });
        { const k = span(t, tEq - .2, tEq + .3) * (1 - span(t, T_['6.11'] - .3, T_['6.11'] + .2)); if (k > 0) { word(ctx, 'as equals', 960, 290, k, { size: 92, warm: .8 }); caps(ctx, 'PROBABLY', 960, 336, k, { size: 18, col: INK.sub, align: 'center', spacing: .3 }); } }
        caps(ctx, "THE GROUP WOULDN'T ALLOW IT", 960, 230, span(t, tAllow - .3, tAllow + .2) * (1 - span(t, T_['6.13'] - .4, T_['6.13'])), { size: 28, col: GOLD.lit, align: 'center', spacing: .2 });
        caps(ctx, '48 SOCIETIES', 960, 520, span(t, tDoz - .1, tDoz + .4) * (1 - span(t, T_['6.14'] - .3, T_['6.14'] + .2)), { size: 24, col: GOLD.lit, align: 'center', spacing: .24 });
        [['MOCKED', tMock], ['IGNORED', tIgn], ['PUNISHED', tPun]].forEach(([s_, tw], i) => caps(ctx, s_, 560 + i * 200, 250, span(t, tw - .1, tw + .3) * (1 - span(t, tHum - .6, tHum - .2)), { size: 26, col: i === 2 ? GOLD.lit : P.cream, align: 'center', spacing: .22 }));
      });
      K.nameC(ctx, 'Christopher Boehm', 'ANTHROPOLOGIST', 960, 230, span(t, tBoehm - .3, tBoehm + .5) * (1 - span(t, T_['6.14'] - .5, T_['6.14'])), { size: 84 });
      { const k = span(t, tHum - .2, tHum + .3) * (1 - span(t, tCut - .4, tCut - .1)); if (k > 0) { backing(ctx, 960, 200, 700, 160, k); word(ctx, 'wanting to be on top: human', 960, 230, k, { size: 64, warm: .4 }); } }
      { const k = span(t, tCut - .1, tCut + .4); if (k > 0) { backing(ctx, 960, 200, 760, 160, k); word(ctx, 'cutting the top down to size', 960, 230, k, { size: 64, warm: .9 }); } }
    } };

  // ================================================================ S617 RANKS ✓ · TWO THINGS · A FLOOR · POWER YOU CAN VOTE OUT
  const t617 = r('6.17'), t618 = r('6.18'), t619 = r('6.19'), t620 = r('6.20'), FY = SY + 40;
  const S617 = { id: '6.17', out: { k: 'portal', lead: .45, dur: 1.2, ease: sineIO, win: [880, 778, 160, 90] },
    draw(ctx, t, s) {
      const tRanks = s.w('without ranks', 0, t617 + 2.2), tTwo = s.w('two things', 0, t618 + .5), tFloor = s.w('floor', 0, t619 + .2), tFalls = s.w('falls through', 0, t619 + 1.0), tVote = s.w('vote out', 0, t620 + 1.0);
      const cam = camAt(t, { z: 1.08, fy: 520 }, [[t619 - .3, 1.8, { z: 1.0, fy: 600 }, sineIO], [t620 - .2, 1.6, { z: 1.06, fx: 960, fy: 420 }, sineIO]]);
      K.sky89(ctx, t, { cam, dawn: .9, stars: .25 });
      const full = () => 1, fu = expoOut(span(t, tFloor - .3, tFloor + .5));
      view(ctx, cam, 1, () => {
        K.halo(ctx, 960, 300, 700, .28, GOLD.base, GOLD.core);
        ctx.fillStyle = mixHex(NIGHT.d, '#3a2a30', .5); ctx.fillRect(-400, SY, 2800, 600);
        // the floor: a wide gold slab across the whole ground
        if (fu > 0) { K.halo(ctx, 960, FY, 900 * fu, .4 * fu, GOLD.base, GOLD.core); ctx.fillStyle = rgba(GOLD.lit, .9 * fu); ctx.fillRect(960 - 940 * fu, SY, 1880 * fu, 22); ctx.fillStyle = rgba(GOLD.core, fu); ctx.fillRect(960 - 940 * fu, SY, 1880 * fu, 4); }
        steps(ctx, full, { warm: 1 });
        const r_ = prng(73); for (let l = 0; l < NS - 1; l++) { const n = 7 - l; for (let j = 0; j < n; j++) { const x = 960 - half(l) + 60 + j * ((half(l) * 2 - 120) / Math.max(1, n - 1)) + r_() * 10; if (Math.abs(x - 960) < 80 && l >= NS - 2) continue; K.person(ctx, x, SY - SH * l, 90 - 5 * l, { dir: x < 960 ? 1 : -1, look: .4, back: .4, rim: GOLD.lit, light: x < 960 ? 1 : -1 }); } }
        // a faller off the edge of the second step lands on the floor and stands up
        const ff = span(t, tFalls - .6, tFalls + .1), fl = span(t, tFalls + .1, tFalls + .9); if (ff > 0) { const x = lerp(960 + half(1) - 10, 960 + half(1) + 90, ff), y = lerp(SY - SH, SY, ff * ff) - 20 * Math.sin(Math.PI * fl) * (1 - fl);
          ctx.save(); ctx.translate(x, y - 50); ctx.rotate(.8 * Math.sin(Math.PI * ff) * (1 - fl)); K.person(ctx, 0, 50, 100, { dir: -1, look: .3, rim: GOLD.lit, light: -1 }); ctx.restore(); }
        // the top: a ballot flies up, the one on top steps down, another steps up
        const bu = span(t, tVote - .9, tVote - .1), sw = sineIO(span(t, tVote - .1, tVote + .8));
        if (bu > 0 && bu < 1) K.ballot(ctx, lerp(700, 960, sineIO(bu)), lerp(700, SY - SH * NS - 160, sineIO(bu)) - Math.sin(Math.PI * bu) * 100, .8, clamp(bu * 4) * (1 - span(bu, .85, 1)), t, { tick: 1 });
        K.person(ctx, lerp(960, 960 - half(NS - 1) - 50, sw), lerp(SY - SH * NS, SY - SH * (NS - 1), sineIO(span(sw, .3, .8))), 150, { dir: -1, look: .2, rim: GOLD.lit, light: 1, walk: sw > 0 && sw < 1 ? t * 3 : undefined, pose: sw > 0 && sw < 1 ? 'walk' : 'stand' });
        if (sw > 0) { ctx.save(); ctx.globalAlpha *= clamp(sw * 3); K.person(ctx, lerp(960 + half(NS - 1) + 50, 980, sw), lerp(SY - SH * (NS - 1), SY - SH * NS, sineIO(span(sw, .2, .7))), 140, { dir: -1, look: .1, rim: GOLD.lit, light: -1, walk: sw < 1 ? t * 3 : undefined, pose: sw < 1 ? 'walk' : 'stand' }); ctx.restore(); }
      });
      caps(ctx, 'RANKS', 900, 170, span(t, tRanks - .3, tRanks + .2) * (1 - span(t, tTwo - .4, tTwo - .1)), { size: 30, col: P.cream, align: 'center', spacing: .26 }); Q.tick(ctx, 1010, 160, 34, span(t, tRanks, tRanks + .4) * (1 - span(t, tTwo - .4, tTwo - .1)), { col: GOLD.lit });
      caps(ctx, 'IT NEEDS TWO THINGS', 960, 170, span(t, tTwo - .1, tTwo + .3) * (1 - span(t, tFloor - .45, tFloor - .2)), { size: 30, col: GOLD.lit, align: 'center', spacing: .24 });
      caps(ctx, 'A FLOOR NOBODY FALLS THROUGH', 960, 170, span(t, tFloor - .15, tFloor + .25) * (1 - span(t, tVote - .45, tVote - .2)), { size: 30, col: GOLD.lit, align: 'center', spacing: .22 });
      caps(ctx, 'POWER YOU CAN VOTE OUT', 960, 170, span(t, tVote - .1, tVote + .3), { size: 30, col: GOLD.lit, align: 'center', spacing: .24 });
    } };
  return [S601, S607, S610, S617];
}
