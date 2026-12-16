// Film 99 · c10 BACK TO TUESDAY (6.01–END, B3). Four shots, each one continuous scene; the ending reads as "the same Tuesday, now explained":
// S10a '6.01' THE STAIRWELL HOUSE again (6.01–6.02; the layout and the moves of H.02): morning; the helper carries the groceries up the
//    stairs on its own (the camera follows it) and sets the box down at your door; you at the window with your cup.
//                                                     carrier: PORTAL into the envelope on the table →
// S10b '6.03' THE ENVELOPE from above (wow): PAID IN FULL lands on "full"; its left half holds the paychecks (a pay slip); on "a share of the
//    machines" the right half turns gold and the slice lifts out of the machine-economy disc: A.I. SHARE · YOURS.
//                                                     carrier: PULL back onto the table of the house →
// S10c '6.04' THE BELL (6.04–6.05): the camera glides to the door, the bell glows and rings, you go to the door, it opens: the carer; the
//    hour ring draws round the two of you: AN HOUR.     carrier: circleMatch — the hour ring becomes the sun →
// S10d '6.06' THE WALK (6.06–END, the leitbild, thumbnail A): you and the carer arm in arm on the park path under the golden sun, the
//    helper with the bags a step behind; you walk on, slowly, into the sun. 6.07 the birds rise and cross the sun; 6.08 / 6.09 the KERNSATZ
//    in the sky above the sun ("time" gold); 6.10 "goes well for everybody." (as at subscribe 1); 6.12 a lamp by the path lights:
//    SUBSCRIBE (no logo); 6.13 HOW FILMS LIKE THIS ARE MADE; 6.15 THE WAITLIST · PINNED COMMENT; END (15 s): no type, the camera eases back
//    to the wide leitbild, the pair small on the path walking away into the sun, birds; left and right thirds calm and free.
import * as K from '../lib/f99_kit.mjs';
import { sayLine, lab, camApply, camPt, camRect, camKeys, house10, lamp, cupTop } from '../lib/f99_b3.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, expoOut, bump, caps, drift, halo, lin, rad, GOLD, PAPER, NIGHT, SUN, ROOM, HS, PARK } = K;

const ENV = [1180, 372, 62, 22];   // the envelope lying on the kitchen table (house space; as in c01 S2)
const BOX = [712, 470];           // where the helper sets the groceries down (the landing, beside your door)
function envOnTable(ctx, glint) {
  ctx.fillStyle = PAPER.body; ctx.beginPath(); ctx.roundRect(ENV[0], ENV[1] - ENV[3] / 2 + 6, ENV[2], ENV[3] - 6, 2); ctx.fill();
  ctx.fillStyle = GOLD.base; ctx.beginPath(); ctx.arc(ENV[0] + ENV[2] / 2, ENV[1] + 1, 3, 0, 7); ctx.fill();
  if (glint > 0) halo(ctx, ENV[0] + ENV[2] / 2, ENV[1] - 2, 46, .55 * glint, GOLD.lit, GOLD.core);
}

export default async function c10(Tm, R) {
  const w = (ph, after = 0) => Tm.G(ph, 0, after);
  const r = (id) => R[id];
  const END = r('END'), DUR = Tm.duration ?? END + 15;

  // ================================================================ S10a THE STAIRWELL HOUSE, MORNING (6.01–6.02)
  const t601 = r('6.01'), { cam: camA, helperAt, up1, toDoor } = house10(Tm, R);
  const drop0 = toDoor + .02, drop1 = drop0 + .5, glintA = (t) => bump(t, up1 + .15, 1.3);
  const S10a = { id: '6.01', out: { k: 'portal', lead: .7, dur: 1.6, ease: sineIO, win: (t) => camRect(camA(t), ENV[0] + ENV[2] / 2 - 150, ENV[1] - 84, 300, 169), fadeTo: .3 },
    draw(ctx, t, s) {
      const c = camA(t), hp = helperAt(t), load = 1 - sineIO(span(t, drop0, drop1));
      ctx.save(); camApply(ctx, c);
      K.house(ctx, t, { sun: .85 + .15 * span(t, t601, t601 + 3), door: 0, bell: .15, cups: 1, lamp: .55, dust: 1 });
      envOnTable(ctx, glintA(t));
      if (load < 1) K.crate(ctx, BOX[0] - 22, BOX[1] - 30, 44, 30, t, { goods: true });
      K.helper(ctx, hp.x, hp.y, 112, t, { carry: load > 0 ? 'box' : null, step: hp.step ?? undefined, dir: hp.dir, load, drop: BOX });
      K.elder(ctx, 1410, 470, 200, { dir: 1, pose: 'hold', cup: 'R', look: .12 + drift(t, .03, 2), back: .35, cane: false });
      ctx.restore();
    } };

  // ================================================================ S10b THE ENVELOPE, FROM ABOVE: PAYCHECKS + A.I. SHARE · YOURS (6.03, wow)
  const tPn = r('6.03'), tFull = w('full', tPn), tP1 = w('partly from paychecks', tPn), tPay = w('paychecks', tP1);
  const tShare = w('share of the machines', tPay), tMach = w('machines', tShare), tYours = w('yours', tMach), tDb = r('6.04');
  const EV = { x: 960, y: 470, w: 900 }, EH = EV.w * .62;
  const zB = (t) => (1 + .03 * sineIO(span(t, tPn - .6, tDb + .6))) * (1 + .025 * sineIO(span(t, tShare - .3, tYours + .6)));
  const scrB = (t, x, y) => { const z = zB(t); return [960 + (x - 960) * z + drift(t, 4, 2), 470 + (y - 470) * z + drift(t, 3, 5)]; };
  // the house camera of S10c (the pull lands in it, so it is needed here)
  const tBell = w('doorbell', tDb), tRg = w('rings', tBell), tShe = r('6.05'), tHour = w('hour', tShe), tWalk = r('6.06');
  const camC = camKeys([{ t: 0, z: 1.3, cx: 1150, cy: 370 }, { t: tBell + .3, z: 1.6, cx: 830, cy: 385, d: 1.5 }]);
  const S10b = { id: '6.03', out: { k: 'pull', lead: .6, dur: 1.6, ease: sineIO, fadeFrom: .45, fadeTo: .9, radius: 4, win: (t) => camRect(camC(t), ENV[0] + ENV[2] / 2 - 150, ENV[1] - 84, 300, 169) },
    draw(ctx, t, s) {
      // the table top from above: wood, planks, the lamp's warm pool, your cup
      ctx.fillStyle = lin(ctx, 0, 0, 0, H, [[0, mixHex(ROOM.woodLit, NIGHT.c, .6)], [1, mixHex(ROOM.wood, NIGHT.a, .6)]]); ctx.fillRect(0, 0, W, H);
      const z = zB(t); ctx.save(); ctx.translate(drift(t, 4, 2), drift(t, 3, 5)); K.zoomAt(ctx, z, 960, 470);
      ctx.fillStyle = rgba(P.night0, .16); for (let i = -6; i < 16; i++) ctx.fillRect(-W, i * 120 + 50, W * 3, 3);
      halo(ctx, 960, 430, 900, .35, GOLD.lit, GOLD.core);
      cupTop(ctx, 300, 250, 70, t);
      const gs = sineIO(span(t, tShare - .35, tShare + .6)), wow = bump(t, tShare - .15, 1.7);
      if (gs > 0) halo(ctx, EV.x + EV.w * .25, EV.y, 560, .45 * gs + .35 * wow, GOLD.lit, GOLD.core);
      K.envelope(ctx, EV.x, EV.y, EV.w, t, { rot: -.012, two: gs });
      // PAID IN FULL lands on "full" (lower left: the split never crosses it)
      K.stamp(ctx, 'PAID IN FULL', EV.x - EV.w * .25, EV.y + EH * .3, span(t, tFull - .08, tFull + .25), { size: 34, col: mixHex(GOLD.shade, PAPER.ink, .3), rot: -.08 });
      // the left half: a pay slip (the paychecks); the right half: the machine-economy disc, its gold slice lifts out (the share that's yours)
      const pk = span(t, tPay - .25, tPay + .35);
      if (pk > 0) K.paySlip(ctx, EV.x - EV.w * .25, EV.y - EH * .04 + (1 - expoOut(pk)) * 24, 190, t, { text: 'PAY', rot: -.05, a: clamp(pk * 2) });
      const dk = span(t, tShare - .3, tShare + .35), sl = span(t, tMach - .2, tMach + .6);
      if (dk > 0) K.econDisc(ctx, EV.x + EV.w * .25, EV.y - EH * .04 + (1 - expoOut(dk)) * 24, 90, t, { a: clamp(dk * 2), u: dk, slices: [{ a0: -Math.PI / 2 - .42, a1: -Math.PI / 2 + .42, u: sl, lift: 2.2 * sineIO(sl) }] });
      if (sl > 0) halo(ctx, EV.x + EV.w * .25, EV.y - EH * .04 - 70, 150, .55 * bump(t, tMach - .1, 1.2), GOLD.lit, GOLD.core);
      ctx.restore();
      // the labels below the two halves (screen space)
      const pL = scrB(t, EV.x - EV.w * .25, 0), pR = scrB(t, EV.x + EV.w * .25, 0);
      lab(ctx, t, 'PAYCHECKS', pL[0], 808, tPay - .1, null, { size: 28, align: 'center', spacing: .3 });
      lab(ctx, t, 'A.I. SHARE', pR[0], 808, tShare - .05, null, { size: 28, col: GOLD.lit, align: 'center', spacing: .3 });
      lab(ctx, t, 'YOURS', pR[0], 850, tYours - .15, null, { size: 32, col: GOLD.core, align: 'center', spacing: .36 });
    } };

  // ================================================================ S10c THE BELL → AN HOUR (6.04–6.05)
  const RING = [835, 382, 150];
  const youC = (t) => {   // by the table, the envelope in front of you; on the bell you turn and go to the door
    const g0 = tRg + .3, g1 = g0 + 1.05;
    if (t < g0) return { x: 1080, dir: t > tRg + .1 ? -1 : 1, walk: null, look: t > tRg ? .1 : .02 + drift(t, .02, 2) };
    const e = sineIO(span(t, g0, g1)); return { x: lerp(1080, 915, e), dir: -1, walk: e > 0 && e < 1 ? t * 3.6 : null, look: .06 };
  };
  const tDoor0 = tRg + 1.05, tDoor1 = tDoor0 + .7;
  const carerC = (t) => {   // up the last steps, rings, waits at the door; when it has opened she steps onto the threshold
    const c0 = tDb - .45, c1 = tRg - .05;
    if (t < c1) { const p = HS.stairAt(lerp(.84, 1, sineIO(span(t, c0, c1 - .25)))), e = sineIO(span(t, c1 - .3, c1)); return { x: lerp(p[0] + 10, 745, e), y: p[1], walk: t > c0 && t < c1 ? t * 5 : null, dir: 1 }; }
    const e = sineIO(span(t, tDoor1 - .1, tDoor1 + .7)); return { x: lerp(745, 790, e), y: 470, walk: e > 0 && e < 1 ? t * 5 : null, dir: 1 };
  };
  const ringU = (t) => span(t, tShe - .1, tHour + .3);
  // the park camera of S10d (the ring opens into it)
  // (a slow push while you walk on; the end picture eases back to the wide leitbild)
  const zD = (t) => 1.05 + .11 * sineIO(span(t, tWalk - .5, END)) - .07 * sineIO(span(t, END, DUR));
  const camD = (t) => ({ x: drift(t, 8, 1), y: drift(t, 4, 4), z: zD(t), fx: PARK.sun[0], fy: PARK.sun[1] - 40 });
  const S10c = { id: '6.04', out: { k: 'fn', lead: .7, dur: 2.0, fn: K.circleMatch((t) => { const c = camC(t), p = camPt(c, RING[0], RING[1]); return [p[0], p[1], RING[2] * c.z]; },
      (t) => { const c = camD(t), p = K.viewPt(c, .14, PARK.sun[0], PARK.sun[1]); return [p[0], p[1], PARK.sun[2] * p[2]]; }, { pushA: 1.35, open: .85, rim: GOLD.lit }) },
    draw(ctx, t, s) {
      const c = camC(t), yp = youC(t), cp = carerC(t);
      ctx.save(); camApply(ctx, c);
      K.house(ctx, t, { sun: 1, door: sineIO(span(t, tDoor0, tDoor1)), bell: bump(t, tRg - .12, 1.6) + .15, ring: t - tRg, cups: 1, lamp: .7, dust: 1, neighbour: false });   // no neighbour: this framing cut his head at the frame edge
      envOnTable(ctx, 0);
      K.crate(ctx, BOX[0] - 22, BOX[1] - 30, 44, 30, t, { goods: true });
      K.helper(ctx, 470, 470, 112, t, { carry: null, dir: 1, a: .7 });
      K.carer(ctx, cp.x, cp.y, 206, t, { dir: cp.dir, walk: cp.walk ?? undefined, look: .05 + drift(t, .03, 6), back: .3 });
      K.elder(ctx, yp.x, 470, 200, { dir: yp.dir, walk: yp.walk ?? undefined, look: yp.look, back: .35, cane: 'L' });
      const hr = ringU(t); if (hr > 0) K.hourRing(ctx, RING[0], RING[1], RING[2], t, { u: hr, w: 2.6, a: clamp(hr * 8) });
      ctx.restore();
      // the floor below sinks into shade (the neighbour's flat stays a quiet shape at the frame edge; the subtitle band stays calm)
      ctx.fillStyle = lin(ctx, 0, 800, 0, H, [[0, rgba(P.night0, 0)], [1, rgba(P.night0, .5)]]); ctx.fillRect(0, 800, W, H - 800);
      const k = span(t, tHour - .15, tHour + .3); if (k > 0) { const p = camPt(c, RING[0], RING[1] + RING[2] + 30); caps(ctx, 'AN HOUR', p[0], Math.min(p[1], 836), k, { size: 30, col: GOLD.lit, align: 'center', spacing: .34 }); }
    } };

  // ================================================================ S10d THE WALK (6.06–END): the leitbild, the kernsatz, the end picture
  const tBirds = w('birds', r('6.07')), tK1 = r('6.08'), tK2 = r('6.09'), tSub = w('subscribe', r('6.12')), tFilms = w('films like', r('6.13'));
  const tWait = w('waitlist', r('6.15'));
  const L1 = [['The', w('The machines will', tK1 - .3)], ['machines', w('machines will carry', tK1 - .3)], ['will', w('will carry the weight', tK1 - .3)], ['carry', w('carry the weight', tK1 - .3)], ['the', w('the weight', tK1 - .3)], ['weight.', w('weight', tK1 - .3)]];
  const L2 = [['Only', w('Only people', tK2 - .3)], ['people', w('people can', tK2 - .3)], ['can', w('can carry the time', tK2 - .3)], ['carry', w('carry the time', tK2 - .3)], ['the', w('the time', tK2 - .3)], ['time.', w('time', tK2 - .3), .95]];
  const kOut = (t) => 1 - span(t, r('6.10') + 1.7, r('6.10') + 2.3);
  // 6.10 "... goes well for everybody." (the channel's line, as at subscribe 1 in c05), gone before the lamp lights
  const tGoes = w('goes well for', r('6.10')), L3 = [['goes', tGoes], ['well', w('well for', tGoes)], ['for', w('for everybody', tGoes)], ['everybody.', w('everybody', tGoes), 1]];
  const eOut = (t) => 1 - span(t, r('6.11') + .5, r('6.11') + 1.0);
  // you walk on into the park: depth s 1 → small (the path runs to the horizon at y PARK.hor + 40)
  const sAt = (t) => 1 / (1 + .085 * Math.max(0, t - tWalk + 1));
  const LAMP = [1150, 806, 210];
  const birdU = (t) => sineIO(span(t, tBirds - 2.2, tBirds + 2.2));   // they lift off as you walk on and cross the sun on "birds"
  const S10d = { id: '6.06',
    draw(ctx, t, s) {
      const c = camD(t), sd = sAt(t), y0 = PARK.hor + 40;
      K.park(ctx, t, { cam: c, sun: 1, warm: .55 + .25 * sineIO(span(t, tWalk, END)), pair: false, helper: false, birds: 0 });
      // 6.07 the birds rise from the meadow and cross the sun (far plane; their drift runs on the shot's own clock)
      K.view(ctx, c, .35, () => K.birds(ctx, t - tWalk, { n: 13, x: 1240, y: 745, u: birdU(t), seed: 77 }));
      // the lamp by the path (it lights at 6.12: the subscribe light), then the two of you and, a step behind, the helper with the bags
      const on = span(t, tSub - .35, tSub + .3);
      K.view(ctx, c, 1, () => {
        lamp(ctx, LAMP[0], LAMP[1], LAMP[2], t, { on });
        K.pair(ctx, PARK.pair[0], y0 + (PARK.pair[1] - y0) * sd, PARK.pair[2] * sd, t, {});
        K.helper(ctx, PARK.pair[0] + 215 * sd, y0 + 112 * sd, 124 * sd, t, { carry: 'bags', step: t * 3.2, dir: -1 });
      });
      if (on > 0) { const p = K.viewPt(c, 1, LAMP[0] + 22, LAMP[1] - 64); lab(ctx, t, 'SUBSCRIBE', p[0], p[1], tSub - .2, tFilms + 1.2, { size: 24, col: SUN.hot, spacing: .32 }); }   // a small plaque by the post, on the dark grass
      // the KERNSATZ in the sky above the sun (6.08 / 6.09); a light shade on the top of the sky only (the sun keeps its full light)
      const ko = kOut(t), sh = span(t, tK1 - .6, tK1) * eOut(t); if (sh > 0) { ctx.fillStyle = lin(ctx, 0, 0, 0, 250, [[0, rgba(P.night0, .42 * sh)], [.7, rgba(P.night0, .18 * sh)], [1, rgba(P.night0, 0)]]); ctx.fillRect(0, 0, W, 250); }
      sayLine(ctx, t, L1, 960, 116, 66, { align: 'center', out: ko });
      sayLine(ctx, t, L2, 960, 196, 66, { align: 'center', out: ko });
      sayLine(ctx, t, L3, 960, 168, 54, { align: 'center', out: eOut(t) });
      // the course line (6.13–6.15): quiet type, gone before the end picture
      lab(ctx, t, 'HOW FILMS LIKE THIS ARE MADE', 960, 160, tFilms - .15, tWait - .55, { size: 28, align: 'center', spacing: .3 });
      lab(ctx, t, 'THE WAITLIST · PINNED COMMENT', 960, 160, tWait - .1, END - .75, { size: 28, col: GOLD.lit, align: 'center', spacing: .3 });
    } };

  return [S10a, S10b, S10c, S10d];
}
