// Film 81 · c10 THE CLOSE (E.08–E.16 + END, B3).
// S1 'E.08' type on night: THE QUESTION OF THIS DECADE · Not who keeps their job.   carrier: the type clears into a tall slit of door light
//    that opens into the leitbild (reveal) →
// S2 'E.09' ANCHOR, the glass door from the hook, now OPEN, gold light on the street; you hold it from inside: Who keeps the door open
//    ("open" gold) · E.10 subscribe, quiet · E.11 a young figure walks in past you · E.13 SUBSCRIBE · E.14 WAITLIST · PINNED COMMENT ·
//    the camera settles the door into the centre third → END (603.22–618.22): ONE calm end picture, left and right thirds free for the end
//    cards; nothing new starts after E.16, only breathing (light, stars, you).
import * as K from '../lib/f81_kit.mjs';
import * as B3 from '../lib/f81_b3.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, big, caps, measure, GOLD, STEEL, INK, GD, NIGHT } = K;
const SLIT = [1470, 260, 60, 420];

export default async function c10(Tm, R) {
  // ================================================================ S1 the question of this decade
  const S1 = { id: 'E.08', pre: .25, out: { k: 'fn', lead: .35, dur: 1.2, fn: K.revealFn(SLIT, { edge: GOLD.core, radius: 2, pushA: 1.03 }) },
    draw(ctx, t, s) {
      const tQ = s.w('question of'), tIsnt = s.w("isn't who"), tNext = s.r('E.09');
      const z = 1 + .012 * (t - s.a); ctx.translate(960, 480); ctx.scale(z, z); ctx.translate(-960, -480);   // a slow push (the shot never freezes)
      K.ground(ctx, t, { glow: [960, 480, 1000, .45], stars: 50 });
      const out = span(t, tNext - .5, tNext - .1);
      caps(ctx, 'THE QUESTION OF THIS DECADE', 960, 360, span(t, tQ - .1, tQ + .4) * (1 - out), { size: 26, col: STEEL.lit, align: 'center' });
      B3.sayLine(ctx, t, [['Not', tIsnt], ['who', s.w('who keeps')], ['keeps', s.w('keeps their')], ['their', s.w('their job')], ['job.', s.w('job.')]], 960, 500, 104, { align: 'center', out: 1 - out });
      // the type clears; a tall slit of warm light opens where it stood (the door to come)
      const sl = span(t, tNext - .9, tNext - .35);
      if (sl > 0) { const cy = SLIT[1] + SLIT[3] / 2; K.halo(ctx, SLIT[0] + 30, cy, 300, .3 * sl, P.halo0, GOLD.core); ctx.fillStyle = rgba(GOLD.core, .9 * sl); const h = SLIT[3] * expoOut(sl); ctx.fillRect(SLIT[0], cy - h / 2, SLIT[2], h); }
    } };

  // ================================================================ S2 THE ANCHOR: the open glass door, you hold it · END
  const YX = GD.x + 190, YH = 300;
  const S2 = { id: 'E.09',
    draw(ctx, t, s) {
      const a = s.r('E.09'), tOpen = s.w('door open'), t10 = s.r('E.10'), t11 = s.r('E.11'), t13 = s.r('E.13'), tSub = s.w('subscribe.'), t14 = s.r('E.14'), t16 = s.r('E.16'), tEnd = s.r('END');
      // camera: E.09 the door at the right (as in the hook), the type left; from E.12 it glides so the door sits in the centre third (END)
      const set = sineIO(span(t, t11 + 2.2, tEnd + .2));
      const cam = { z: lerp(1.04 + .02 * sineIO(span(t, a - .5, t11)), .74, set), fx: 960, fy: lerp(500, 560, set), x: lerp(0, (GD.x + GD.w / 2) - 960, set) + K.drift(t, 4, 31) * (1 - .4 * set) };
      // the guest: walks in along the pavement from the left, past you, through the open gap, into the light (E.11)
      const gk = span(t, t11 - .6, t11 + 3.4);
      K.glassDoor(ctx, t, { cam, open: 1, sign: 0, machine: .9, inside: 1, stars: 1, you: { a: 0 } });
      K.view(ctx, cam, 1, () => {
        const gx = lerp(560, GD.x + GD.w * .78, sineIO(gk));
        if (gk > 0 && gk < 1) { ctx.save(); if (gx > GD.x + 20) { ctx.beginPath(); ctx.rect(GD.x + 10 + (GD.w - 20) * .22, GD.top, GD.w, GD.gy - GD.top + 40); ctx.clip(); }
          ctx.globalAlpha *= clamp(gk * 6) * (1 - .5 * span(gx, GD.x + GD.w * .5, GD.x + GD.w * .8)); K.person(ctx, gx, GD.gy + 6 - 8 * span(gx, GD.x, GD.x + GD.w), lerp(250, 232, span(gx, GD.x, GD.x + GD.w)), { pose: 'walk', walk: t * 4.2, dir: 1, light: -1 }); ctx.restore(); }
        if (gk >= 1) { ctx.save(); ctx.beginPath(); ctx.rect(GD.x + 10, GD.top, GD.w - 20, GD.gy - GD.top); ctx.clip(); ctx.globalAlpha *= .9; K.person(ctx, GD.x + GD.w * .78, GD.gy - 2, 232, { pose: 'stand', dir: 1, look: .15 + .04 * Math.sin(t * .6), light: -1 }); ctx.restore(); }
        // you: inside the doorway at the leaf's edge, holding it open, facing the street
        K.you(ctx, YX, GD.gy + 6, YH, { dir: -1, look: .14 + .05 * Math.sin(t * .5), armR: [1.0 + .03 * Math.sin(t * .7), .9], back: .8, light: -1 });
      });
      // the type (left third), all gone before END
      const k1 = (1 - span(t, t11 - .4, t11 + .2));
      B3.sayLine(ctx, t, [['Who', s.w("It's who") + .1], ['keeps', s.w('keeps the')]], 110, 380, 104, { out: k1 });
      B3.sayLine(ctx, t, [['the', s.w('the door')], ['door', s.w('door open')], ['open', tOpen + .3, .95]], 110, 500, 104, { out: k1 });
      // subscribe 2, quiet: a thin pill under the type; it fills softly on "subscribe"; the waitlist line follows
      const pu = span(t, t10 + .2, t10 + .8) * (1 - span(t, t16 + 1.4, tEnd - .2)), fill = span(t, tSub - .1, tSub + .4);
      if (pu > 0) { const px = 114, py = lerp(588, 420, span(t, t11 - .4, t11 + .6)), pw = K.capsW('SUBSCRIBE', 24, .2) + 64;
        ctx.save(); ctx.globalAlpha *= pu; ctx.strokeStyle = rgba(GOLD.lit, .8); ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(px, py - 38, pw, 56, 28); ctx.stroke();
        if (fill > 0) { ctx.fillStyle = rgba(GOLD.lit, .22 * fill); ctx.fill(); }
        caps(ctx, 'SUBSCRIBE', px + 32, py - 2, 1, { size: 24, col: GOLD.lit, spacing: .2 }); ctx.restore();
        caps(ctx, 'WAITLIST · PINNED COMMENT', px + 2, py + 72, span(t, t14 + .1, t14 + .6) * (1 - span(t, t16 + 1.4, tEnd - .2)), { size: 20, col: P.cream }); }
      void t13;
    } };

  return [S1, S2];
}
