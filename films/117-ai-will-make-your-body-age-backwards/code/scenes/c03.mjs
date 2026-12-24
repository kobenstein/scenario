// Film 117 · c03 · Builder B1 · HOOK · in the lens: not a hope → the dish, 30 years back (wow) → one cell stays skin and remembers → back out
// rows H.12–H.18 · 7 rows · ~0:33.7–0:54.1 (anchor on row ids / s.w(phrase) only)
// STATUS (B1, 23.12.): built. ONE shot S3 (H.12–H.18), continuing c02's lens on the identical state (books dim, K.MICRO, scale 230):
//   H.12 NOT A HOPE + gold stamp MEASURED · H.13 the lens tilts into a petri dish (squash .42), more cells, a ruler 20–90 with the marker at 53
//   on "middle-aged", 14 day ticks on "nudged them backwards", a cyan scan on "measured again" · H.14 WOW: the marker slides back 30 years
//   with its ghost trail + ‹‹ (R), the dish glows gold · H.15 the dish rights itself and the camera dives into ONE cell (STILL SKIN) ·
//   H.16 a nerve cell and a muscle fibre outline glide over it and drop away (NOTHING ELSE) · H.17 its book opens its pages back up, the ribbon
//   slides back (R), every book in the field follows outward (REMEMBERED) · H.18 pull back through the lens into the mirror and the wide
//   bathroom; the three notes glow one by one; a gold "?" is drawn over you (WHAT COMES BACK FIRST?).
// IN : cut on identical state from c02  ·  OUT: the "?" morphs into the neck of a lab flask (c04 1.01, K.QFLASK; carrier set in c04)
// Rows (id · type · mark · what the picture shows, from docs/shots.md):
//   H.12  E N      That isn't a hope.
//         > das Wort HOPE in der Scheibe, ein Goldstempel MEASURED legt sich darüber
//   H.13  E N      Researchers took skin cells from middle-aged people, nudged them backwards for a couple of
//         > Schale mit Hautzellen von Menschen mittleren Alters (MIDDLE-AGED DONORS), Streifen 2 WEEKS läuft, darunter ein Alters-Lineal 20–90, Marker steht bei 50
//   H.14  E B * R  About thirty years younger.
//         > der Marker rutscht sichtbar rückwärts um 30 Jahre, die Zahl rollt −30: ABOUT 30 YEARS YOUNGER (Wow des Hooks)
//   H.15  E N      And they were still skin.
//         > Großaufnahme einer Zelle: Form bleibt flach und eckig wie eine Hautzelle; STILL SKIN
//   H.16  E B      They hadn't turned into something else.
//         > Umrisse anderer Zelltypen (Nervenzelle, Muskelfaser) gleiten über die Zelle und fallen ab; NOTHING ELSE
//   H.17  E B R    They had simply remembered.
//         > im Kern schlägt das kleine Buch seine Seiten zurück auf, sie leuchten wieder; REMEMBERED
//   H.18  M N      So if a cell can remember, what would come back first in you?
//         > Rückzug: die Zelle schrumpft auf deinen Handrücken vor dem Spiegel; die drei Zettel glimmen nacheinander auf, ein Fragezeichen über dir: WHAT COMES BACK FIRST?
import * as K from '../lib/f117_kit.mjs';
const { P, rgba, clamp, lerp, span, sineIO, quartIO, expoOut, big, caps, GOLD, AMBER, CY, ASH, BATH, MICRO, QFLASK } = K;
const LENS_S = 230;   // = c02's LENS_S (the state at the cut)
// QF: the "?" over you at H.18 = the lab flask of c04 1.01 (screen = world at the cut, cam z 1): left of the mirror frame, bigger than K.QFLASK
export const QF = [870, 528, 182];

export default async function c03(Tm, R) {
  const t12 = R['H.12'], t13 = R['H.13'], t14 = R['H.14'], t15 = R['H.15'], t16 = R['H.16'], t17 = R['H.17'], t18 = R['H.18'], tEnd = R['1.01'];
  const [mx, my, mrx, mry] = BATH.mirror, zL = MICRO.r / mry;
  const RUL = [820, 790, 700];   // the age ruler under the dish: x, y, w
  // ================================================================ S3
  // OUT: a match dissolve on the constant gold "?" (both shots draw it at QFLASK in screen space): the bathroom melts into the town, c04 bends the "?" into the lab flask
  // Motion critic 24.12.: the cross-dissolve was a Blende. Now the "?" OPENS the town: B grows in a circle round the "?" (which both shots
  // draw at the same screen point, QF), A pushes gently into the "?" while it goes. The "?" is bigger (QF, was K.QFLASK 150) and stands left
  // of the mirror frame over the dark wall instead of straddling the gold frame.
  const S3 = { id: 'H.12', out: { k: 'fn', lead: .3, dur: 1.25, fn: (ctx, u, dA, dB) => {
    const e = quartIO(u), [qx, qy, qs] = QF, cx = qx, cy = qy - qs * .36, zA = 1 + .22 * e;
    ctx.save(); ctx.translate(cx, cy); ctx.scale(zA, zA); ctx.translate(-cx, -cy); dA(ctx); ctx.restore();
    const Rr = Math.hypot(Math.max(cx, K.W - cx), Math.max(cy, K.H - cy)) * 1.02, rr = Math.exp(lerp(Math.log(qs * .72), Math.log(Rr), e));
    ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, rr, 0, 7); ctx.clip(); dB(ctx); ctx.restore();
    if (e < .97) { ctx.save(); ctx.strokeStyle = rgba(GOLD.lit, .7 * (1 - e)); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(cx, cy, rr, 0, 7); ctx.stroke(); ctx.restore(); } } },
    draw(ctx, t, s) {
      const tHope = s.w('hope', 0, t12 + .7), tMid = s.w('middle-aged', 0, t13 + 1.6), tNud = s.w('nudged', 0, t13 + 2.8), tMeas = s.w('measured again', 0, t13 + 5.3);
      const tThirty = s.w('thirty', 0, t14 + .3), tSkin = s.w('still skin', 0, t15 + .5), tElse = s.w('something else', 0, t16 + 1), tRem = s.w('remembered', 0, t17 + .9);
      const tCome = s.w('come back', 0, t18 + 2.4), tWhat = s.w('what would', 0, t18 + 1.6);
      // ---- the lens / dish / cell state
      const sq = 1 - .58 * sineIO(span(t, t13 + .1, t13 + 1.5)) + .58 * sineIO(span(t, t15 - .1, t15 + 1.0));
      let sc = lerp(LENS_S, LENS_S + 10, span(t, t12, t13));
      sc = lerp(sc, 120, sineIO(span(t, t13 + .1, t13 + 1.5)));
      sc = lerp(sc, 560, quartIO(span(t, t15 - .1, t15 + 1.1)));
      sc = lerp(sc, 600, span(t, t15 + 1.1, t18));
      sc = lerp(sc, 104, quartIO(span(t, t18 - .05, t18 + 1.5)));
      const dishK = sineIO(span(t, t13 + .1, t13 + 1.5)) * (1 - sineIO(span(t, t15 - .1, t15 + .8)));
      const rimR = MICRO.r;   // the close-up stays inside the lens (the field zooms, the lens does not)
      const focusK = span(t, t15, t15 + 1) * (1 - span(t, t18, t18 + 1));
      const reopen = (i) => i === 0 ? span(t, tRem - .45, tRem + .5) : span(t, tRem + .1 + K.SKIN[i].d * .12, tRem + .8 + K.SKIN[i].d * .12);
      const glow = .9 * Math.exp(-Math.max(0, t - tThirty - .9) * 1.3) * span(t, tThirty, tThirty + .9) + .25 * K.bump(t, tRem, 1.6);
      const field = (c) => K.skinField(c, t, { x: MICRO.x, y: MICRO.y, s: sc, squash: sq, read: reopen, focus: 0, dim: .85 * focusK, glow,
        bookOpt: (i) => (i === 0 ? { slip: lerp(.15 + .85 * span(t, t15, t16), 0, quartIO(span(t, tRem - .2, tRem + .9))), line: (j) => ([2, 7].includes(j) ? 1 : span(t, tRem - .45 + j * .07, tRem + .05 + j * .07)) } : {}),
        bookScale: 1 + 1.1 * focusK });
      // ---- back out (H.18): lens → mirror oval → the wide bathroom
      const m = 1 - sineIO(span(t, t18 + 1.25, t18 + 2.25)), pull = quartIO(span(t, t18 + 1.3, t18 + 3.6));
      const cam = { z: lerp(zL, 1, pull), cx: lerp(mx, 960, pull), cy: lerp(my, 540, pull), sx: lerp(MICRO.x, 960, pull), sy: lerp(MICRO.y, 540, pull) };
      if (m < 1) {
        ctx.save(); ctx.translate(cam.sx, cam.sy); ctx.scale(cam.z, cam.z); ctx.translate(-cam.cx, -cam.cy);
        const lit = (i) => span(t, tCome - .2 + i * .3, tCome + .4 + i * .3);
        K.bathroom(ctx, t, { dawn: .45, lamp: 1, reflect: span(t, t18 + 1.6, t18 + 2.6), notes: { cut: { u: 1, label: 'WEEKS OLD', lit: lit(0) }, cold: { u: 1, label: 'SINCE DEC', lit: lit(1) }, case: { u: 1, label: 'TOO HEAVY', lit: lit(2) } } });
        ctx.restore();
      } else K.night(ctx, t, { glow: [1170, 450, 900, .3], stars: 30, seed: 12 });
      const gx = cam.sx + (mx - cam.cx) * cam.z, gy = cam.sy + (my - cam.cy) * cam.z;
      const rx = lerp(mrx * cam.z, rimR, m), ry = lerp(mry * cam.z, rimR * sq, m), cx0 = lerp(gx, MICRO.x, m), cy0 = lerp(gy, MICRO.y, m);
      const inside = m > 0 ? 1 - span(t, t18 + 1.6, t18 + 2.3) : 0;
      if (inside > 0) {
        if (dishK > 0) { ctx.save(); ctx.globalAlpha *= dishK; ctx.fillStyle = rgba('#03061a', .55); ctx.beginPath(); ctx.ellipse(cx0 + 14, cy0 + 30, rx + 10, ry + 12, 0, 0, 7); ctx.fill(); ctx.restore(); }
        ctx.save(); ctx.beginPath(); ctx.ellipse(cx0, cy0, rx, ry, 0, 0, 7); ctx.clip(); ctx.globalAlpha *= inside; field(ctx); ctx.restore();
      }
      K.microRim(ctx, cx0, cy0, rx, ry, { a: m * (1 - dishK * .45), rim: m * (1 - dishK) });
      if (dishK > 0) {   // the dish glass: a thick lip seen at an angle + a highlight
        ctx.save(); ctx.globalAlpha *= dishK; ctx.strokeStyle = rgba('#dfe8ff', .55); ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(cx0, cy0, rx, ry, 0, 0, 7); ctx.stroke();
        ctx.strokeStyle = rgba('#dfe8ff', .3); ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(cx0, cy0 - 18, rx, ry, 0, Math.PI * 1.02, Math.PI * 1.98); ctx.stroke();
        ctx.fillStyle = rgba('#ffffff', .1); ctx.beginPath(); ctx.ellipse(cx0 - rx * .38, cy0 - ry * .45, rx * .26, ry * .12, -.2, 0, 7); ctx.fill(); ctx.restore();
        // the cyan scan on "measured again"
        const sc2 = span(t, tMeas - .1, tMeas + 1.1); if (sc2 > 0 && sc2 < 1) { ctx.save(); ctx.beginPath(); ctx.ellipse(cx0, cy0, rx, ry, 0, 0, 7); ctx.clip(); K.scanLine(ctx, cx0 - rx, cy0 - ry + sc2 * ry * 2, rx * 2); ctx.restore(); }
      }
      // ---- the ruler (H.13–H.14): 53 → 23 with the ghost trail (R)
      const ru = span(t, tMid - .2, tMid + .7) * (1 - span(t, t15 + .1, t15 + .7)), back30 = quartIO(span(t, tThirty - .15, tThirty + 1.3));
      if (ru > 0) { ctx.save(); ctx.translate(0, 40 * span(t, t15 + .1, t15 + .7)); const v = lerp(53, 23, back30);
        K.ageRuler(ctx, t, RUL[0], RUL[1], RUL[2], { u: ru, v, ghost: back30 > 0 ? 53 : undefined, col: back30 > .02 ? GOLD.lit : P.cream, labSize: 30, r: 13 });
        caps(ctx, 'CELL AGE', RUL[0] + RUL[2], RUL[1] - 52, ru, { size: 18, col: '#a9b2d8', align: 'right', spacing: .22 }); ctx.restore(); }
      // ---- the words, left
      K.say(ctx, t, { a: t12 + .05, b: t13 + .4, big: 'Not a hope.', y: 470 });
      const stU = span(t, tHope + .2, tHope + .55) * (1 - span(t, t13 + .1, t13 + .45)); if (stU > 0) K.stamp(ctx, 'MEASURED', 330, 600, stU, { size: 44, rot: -.08 });
      K.say(ctx, t, { a: s.w('skin cells', 0, t13 + .6), ca: tMid, b: t14 + .1, big: 'Skin cells', caps: 'FROM MIDDLE-AGED DONORS', y: 440 });
      // 14 day ticks (a couple of weeks of nudging), then MEASURED AGAIN in cyan
      const du = span(t, tNud - .1, tNud + .3) * (1 - span(t, t14 - .3, t14 + .05));
      if (du > 0) { ctx.save(); ctx.globalAlpha *= du; for (let i = 0; i < 14; i++) { const k = span(t, tNud + .1 + i * .11, tNud + .3 + i * .11); ctx.fillStyle = rgba('#8fa3e0', .25); ctx.fillRect(114 + i * 34, 548, 26, 26); if (k > 0) { ctx.fillStyle = rgba(GOLD.lit, .9 * k); ctx.fillRect(114 + i * 34, 548 + 26 * (1 - k), 26, 26 * k); } }
        caps(ctx, '2 WEEKS · NUDGED BACKWARDS', 114, 616, span(t, tNud + .3, tNud + .8), { size: 20, col: GOLD.lit, spacing: .2 });
        caps(ctx, 'THEN MEASURED AGAIN', 114, 656, span(t, tMeas - .05, tMeas + .4), { size: 20, col: CY.lit, spacing: .2 }); ctx.restore(); }
      K.say(ctx, t, { a: tThirty - .05, ca: s.r('H.14') - .05, b: t15 + .15, big: [['30 years ', K.GOLDT], ['younger', null]], caps: 'ABOUT', capsCol: P.cream, y: 470, size: 100 });
      K.say(ctx, t, { a: tSkin - .05, b: t16 + .1, big: 'Still skin', caps: 'FLAT · TILED · A SKIN CELL', y: 470 });
      K.say(ctx, t, { a: tElse - .1, b: t17 + .1, big: 'Nothing else', caps: 'NOT A NERVE CELL · NOT A MUSCLE', y: 470 });
      K.say(ctx, t, { a: tRem - .05, b: t18 + .4, big: [['They ', null], ['remembered', K.GOLDT]], y: 470 });
      K.say(ctx, t, { a: tWhat, a2: tCome - .1, b: tEnd + 1.2, big: 'What comes back', big2: [['first?', K.GOLDT]], size: 84, y: 430, out: false });
      // ---- H.16: other cell types glide over the cell and drop away
      for (const [kind, d] of [['nerve', 0], ['muscle', .55]]) {
        const a0 = s.r('H.16') - .1 + d, gl = sineIO(span(t, a0, a0 + .7)), drop = span(t, a0 + 1.1, a0 + 2.1); if (gl <= 0 || drop >= 1) continue;
        const x = lerp(1700, MICRO.x, gl) + drop * 60, y = MICRO.y + 420 * drop * drop, rot = drop * (kind === 'nerve' ? .6 : -.5);
        ctx.save(); ctx.globalAlpha *= (1 - drop) * gl; ctx.translate(x, y); ctx.rotate(rot); ctx.strokeStyle = rgba('#cfd8ff', .85); ctx.lineWidth = 4; ctx.setLineDash([14, 10]); ctx.lineCap = 'round';
        ctx.beginPath();
        if (kind === 'nerve') { ctx.arc(0, 0, 90, 0, 7); for (const a of [-2.5, -1.2, .2, 1.5, 2.8]) { ctx.moveTo(Math.cos(a) * 90, Math.sin(a) * 90); ctx.quadraticCurveTo(Math.cos(a + .2) * 200, Math.sin(a + .2) * 200, Math.cos(a - .1) * 300, Math.sin(a - .1) * 300); } }
        else { ctx.moveTo(-330, 0); ctx.bezierCurveTo(-150, -95, 150, -95, 330, 0); ctx.bezierCurveTo(150, 95, -150, 95, -330, 0); }
        ctx.stroke(); ctx.setLineDash([]); caps(ctx, kind === 'nerve' ? 'NERVE CELL?' : 'MUSCLE?', 0, kind === 'nerve' ? -140 : -120, 1, { size: 20, col: '#cfd8ff', align: 'center', spacing: .2 }); ctx.restore();
      }
      // ---- H.18: the "?" drawn over you (it becomes the lab flask in c04)
      const qu = span(t, tCome - .1, tCome + .9);
      if (qu > 0) { const [qx, qy, qs] = QF; K.morphLine(ctx, K.qmarkPts(qx, qy, qs), K.qmarkPts(qx, qy, qs), 0, { u: qu, w: 10 }); if (qu > .95) { ctx.fillStyle = GOLD.lit; K.halo(ctx, qx, qy + qs * .24, 30, .6, GOLD.base, GOLD.core); ctx.beginPath(); ctx.arc(qx, qy + qs * .24, 9 * K.back(span(qu, .95, 1) * 20 > 1 ? 1 : span(t, tCome + .8, tCome + 1.1)), 0, 7); ctx.fill(); } }
    } };
  return [S3];
}
