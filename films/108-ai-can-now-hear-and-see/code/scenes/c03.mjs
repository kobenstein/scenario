// Film 108 · c03 IT HEARS, part 1 (2.01–2.15).
// S1 '2.01' THE CAR (thumbnail B): night road, bonnet open, gold rings, you beside it · 2.02 the eye opens over the road, the rings rise
//    into it                                                            carrier: IRIS out of the left headlight →
// S2 '2.03' AUDIO ONLY: @atareh's real post + a gold car-sound line into a small eye · 2.04 a drive shaft in cyan wireframe, the outer
//    joint glows: WORN OUTER CV JOINT · ACCORDING TO THE POST            carrier: SLIDE →
// S3 '2.05' THE MECHANIC'S WARNING: GIOVANNI EGER · MEGAP LUB, BRAZIL: SEE THE CAR · TEST IT · READ ITS COMPUTER → NO DIAGNOSIS ·
//    2.06 stamp A FIRST CLUE                                            carrier: SLIDE →
// S4 '2.07' A SOUND LINE from a keyboard · 2.08 four hidden dots glow inside it: A SECRET   carrier: PORTAL into the dots →
// S5 '2.09' THE TYPING TEST: Trung Phan's real post; a viewfinder frames the hands, the keyboard is below the frame · 2.10 clicks become
//    cyan word blocks · 2.11 •••••••• NOT SAID                          carrier: SLIDE →
// S6 '2.12' A GOOD SIGN · NOT A GUARANTEE · 2.14 a video call: an amber finger mutes the mic · 2.15 the clicks stop at the muted mic
// Hand-over to c04 (2.16): IRIS out of the mute button.
import * as K from '../lib/f108_kit.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, rise, caps, big, T, GOLD, CYAN, AMBER, NIGHT, INK, PAPER, STEEL } = K;
const { lab, env, drift, halo, stars } = K;

// thumbnail B: the car on the night road (front view, bonnet open)
export function carRoad(ctx, t, o = {}) {
  const c = o.cam || {}, HY = 520;
  K.view(ctx, c, .2, () => { ctx.fillStyle = K.lin(ctx, 0, -200, 0, HY, [[0, P.night0], [1, mixHex(NIGHT.c, P.blue0, .3)]]); ctx.fillRect(-W, -H, W * 3, H * 3); stars(ctx, 26, 90, t, [-100, -100, W + 200, HY - 40], .7); });
  K.view(ctx, c, .45, () => { ctx.fillStyle = mixHex(NIGHT.b, P.blue0, .25); ctx.beginPath(); ctx.moveTo(-W, HY + 10); for (let x = -W; x <= 2 * W; x += 40) ctx.lineTo(x, HY - 40 - 50 * Math.sin(x * .002 + 1) - 25 * Math.sin(x * .0053)); ctx.lineTo(2 * W, HY + 10); ctx.fill(); });
  K.view(ctx, c, 1, () => {
    ctx.fillStyle = K.lin(ctx, 0, HY, 0, H, [[0, NIGHT.b], [1, P.night0]]); ctx.fillRect(-W, HY, W * 3, H);
    ctx.fillStyle = K.lin(ctx, 0, HY, 0, H, [[0, mixHex(NIGHT.c, P.blue0, .2)], [1, NIGHT.a]]); ctx.beginPath(); ctx.moveTo(930, HY); ctx.lineTo(990, HY); ctx.lineTo(1700, H + 60); ctx.lineTo(220, H + 60); ctx.closePath(); ctx.fill();
    for (let i = 0; i < 8; i++) { const f0 = (i / 8 + t * .02) % 1, f1 = f0 + .04, y0 = HY + (H + 60 - HY) * f0 * f0, y1 = HY + (H + 60 - HY) * f1 * f1; ctx.fillStyle = rgba(P.cream, .35); ctx.beginPath(); ctx.moveTo(960 - 2 - 8 * f0, y0); ctx.lineTo(960 + 2 + 8 * f0, y0); ctx.lineTo(960 + 2 + 8 * f1, y1); ctx.lineTo(960 - 2 - 8 * f1, y1); ctx.fill(); }
    const cx = 960, cy = 760, bon = o.bonnet ?? 1;
    // engine glow + rings
    halo(ctx, cx, cy - 150, 420, .5, GOLD.base, GOLD.lit);
    K.soundRings(ctx, cx, cy - 140, t, { a: o.rings ?? 1, n: 5, per: 2.1, r0: 30, r1: 640, flat: .55, w: 3, clipY: cy - 70 });
    // body
    ctx.fillStyle = K.lin(ctx, 0, cy - 170, 0, cy, [[0, mixHex(NIGHT.d, P.blue1, .4)], [1, NIGHT.a]]);
    ctx.beginPath(); ctx.moveTo(cx - 300, cy - 20); ctx.lineTo(cx - 280, cy - 130); ctx.lineTo(cx - 190, cy - 160); ctx.lineTo(cx + 190, cy - 160); ctx.lineTo(cx + 280, cy - 130); ctx.lineTo(cx + 300, cy - 20); ctx.closePath(); ctx.fill();
    ctx.fillStyle = mixHex(NIGHT.c, P.blue0, .2); ctx.beginPath(); ctx.moveTo(cx - 180, cy - 160); ctx.lineTo(cx - 130, cy - 250); ctx.lineTo(cx + 130, cy - 250); ctx.lineTo(cx + 180, cy - 160); ctx.closePath(); ctx.fill();
    ctx.fillStyle = rgba(GOLD.lit, .55); ctx.fillRect(cx - 300, cy - 132, 600, 3);
    // the open bonnet (a plate tilted up), lit from below
    ctx.save(); ctx.translate(cx, cy - 158); ctx.fillStyle = K.lin(ctx, 0, -130 * bon, 0, 0, [[0, mixHex(NIGHT.d, GOLD.shade, .4)], [1, mixHex(NIGHT.c, GOLD.base, .45)]]);
    ctx.beginPath(); ctx.moveTo(-240, 0); ctx.lineTo(-210, -150 * bon); ctx.lineTo(210, -150 * bon); ctx.lineTo(240, 0); ctx.closePath(); ctx.fill(); ctx.restore();
    // headlights (amber), wheels
    for (const sx of [-1, 1]) { const hx = cx + sx * 210, hy = cy - 80; halo(ctx, hx, hy, 160, .55, AMBER.base, AMBER.core); ctx.fillStyle = rgba(AMBER.core, .95); ctx.beginPath(); ctx.ellipse(hx, hy, 38, 22, 0, 0, 7); ctx.fill();
      ctx.fillStyle = P.night0; ctx.beginPath(); ctx.roundRect(cx + sx * 250 - 38, cy - 24, 76, 60, 10); ctx.fill(); }
    ctx.fillStyle = rgba(P.night0, .6); ctx.beginPath(); ctx.ellipse(cx, cy + 34, 360, 24, 0, 0, 7); ctx.fill();
    if ((o.you ?? 1) > 0) K.you(ctx, o.youX ?? 560, cy + 34, 150, { a: o.you ?? 1, look: .2 + .05 * Math.sin(t * .6), dir: 1 });
  });
  return { light: [960 - 210, 760 - 80] };
}

// a drive shaft with the outer CV joint, cyan wireframe, turning (fake 3D with ellipses)
function cvJoint(ctx, t, x, y, s, u, glow) {
  if (u <= 0) return; ctx.save(); ctx.globalAlpha *= u; ctx.translate(x, y); ctx.lineWidth = 2; const sp = t * 1.2;
  const ring = (cx, r, a) => { ctx.strokeStyle = rgba(CYAN.body, a); ctx.beginPath(); ctx.ellipse(cx, 0, r * .32, r, 0, 0, 7); ctx.stroke(); };
  // the shaft
  ctx.strokeStyle = rgba(CYAN.body, .8); ctx.beginPath(); ctx.moveTo(-s * 1.6, -s * .09); ctx.lineTo(-s * .2, -s * .09); ctx.moveTo(-s * 1.6, s * .09); ctx.lineTo(-s * .2, s * .09); ctx.stroke();
  for (let i = 0; i < 6; i++) ring(-s * 1.6 + i * s * .28 + (sp * 20 % (s * .28)), s * .09, .5);
  // the boot (bellows): rings growing toward the joint
  for (let i = 0; i < 7; i++) { const f = i / 6; ring(-s * .2 + f * s * .7, s * (.12 + .32 * f) * (i % 2 ? .9 : 1), .8); }
  // the joint housing (bell) and the ball cage: glowing when worn
  halo(ctx, s * .78, 0, s * 1.1, .45 * glow, AMBER.base, AMBER.lit);
  ctx.strokeStyle = rgba(glow > .5 ? AMBER.lit : CYAN.body, .95); ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(s * .78, 0, s * .45, s * .5, 0, -1.5, 1.5); ctx.stroke(); ring(s * .55, s * .5, .9);
  for (let k = 0; k < 6; k++) { const an = sp + k * Math.PI / 3, bx = s * .78, by = Math.sin(an) * s * .32, vis = Math.cos(an); ctx.fillStyle = rgba(glow > .5 ? AMBER.core : CYAN.core, .4 + .5 * (vis > 0 ? 1 : .3)); ctx.beginPath(); ctx.arc(bx + vis * s * .08, by, s * .06, 0, 7); ctx.fill(); }
  // the stub axle to the wheel
  ctx.strokeStyle = rgba(CYAN.body, .8); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(s * 1.2, -s * .14); ctx.lineTo(s * 1.7, -s * .14); ctx.moveTo(s * 1.2, s * .14); ctx.lineTo(s * 1.7, s * .14); ctx.stroke(); ring(s * 1.7, s * .3, .6);
  ctx.restore();
}

export default async function c03(Tm, R) {
  // ================================================================ S1 THE CAR
  const S1 = { id: '2.01', out: { k: 'iris', lead: .45, dur: 1.1, c: [750, 680, 40] },
    draw(ctx, t, s) {
      const tN = s.w('noise'), t2 = s.r('2.02'), tW = s.w("what's wrong");
      const k = sineIO(span(t, s.a - .8, s.b + .5));
      const cam = { x: drift(t, 8, 1), y: -10 * k + drift(t, 4, 2), z: 1.0 + .06 * k, fx: 960, fy: 640 };
      carRoad(ctx, t, { cam, rings: .3 + .7 * span(t, tN - .3, tN + .5) });
      K.chapter(ctx, t, 'IT HEARS', 'WHAT PEOPLE DID WITH IT', 960, 260, env(t, s.a - .2, t2 + .2, .6, .5));
      const eu = span(t, t2 - .2, t2 + .9);
      if (eu > 0) { K.eye(ctx, 960, 200, 70, t, { open: eu, listen: span(t, tW - .2, tW + .8) });
        ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < 5; i++) { const f = ((t * .5 + i / 5) % 1); ctx.strokeStyle = rgba(GOLD.lit, .35 * Math.sin(Math.PI * f) * eu); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.ellipse(960, lerp(560, 230, f), lerp(260, 80, f), lerp(60, 20, f), 0, 0, 7); ctx.stroke(); } ctx.restore(); }
    } };

  // ================================================================ S2 AUDIO ONLY → THE CV JOINT
  const S2 = { id: '2.03', out: { k: 'slide', lead: .5, dur: 1.1, dir: -1 },
    draw(ctx, t, s) {
      const tO = s.w('only the sound'), t4 = s.r('2.04'), tJ = s.w('worn joint'), tD = s.w('drive shaft'), t3 = s.w('in 3D');
      K.stage(ctx, t, { glow: [1300, 450, 900, .4], stars: 40 });
      const card = K.postCard(ctx, t, 'F02', { x: 120, y: 230, w: 760, u: span(t, s.a - .2, s.a + .6), marks: [['with just the audio', tO, .8], ['worn outer CV joint', tJ, .8], ['created a 3D model', t3, .8]], tilt: -.012 });
      // the sound only: a gold waveform runs into the eye (no picture: a crossed-out frame)
      const ou = span(t, tO - .4, tO + .5) * (1 - span(t, t4 - .3, t4 + .4)), fu = span(t, s.a + .2, s.a + .9) * (1 - span(t, t4 - .3, t4 + .4));
      if (fu > 0) K.eye(ctx, 1640, 560, 60, t, { a: fu, open: span(t, s.a + .3, s.a + 1.1), listen: ou, look: [-.8, 0] });
      if (fu > 0) { ctx.save(); ctx.globalAlpha *= fu; ctx.strokeStyle = rgba(P.cream, .35); ctx.lineWidth = 2; ctx.setLineDash([10, 10]); ctx.strokeRect(1060, 250, 300, 170); ctx.setLineDash([]);
        ctx.beginPath(); ctx.moveTo(1060, 250); ctx.lineTo(1360, 420); ctx.stroke(); caps(ctx, 'NO PICTURE', 1210, 230, 1, { size: 18, col: INK.sub, align: 'center' }); ctx.restore();
        K.wave(ctx, 1040, 1500, 560, t, { u: ou, amp: 90, n: 52, col: GOLD, seed: 3 }); lab(ctx, 'AUDIO ONLY', 1270, 650, ou, { size: 26, col: GOLD.lit }); }
      // the 3D part
      const ju = span(t, t4 - .2, t4 + .6);
      cvJoint(ctx, t, 1380, 470, 150, ju, span(t, tJ - .1, tJ + .5));
      lab(ctx, 'WORN OUTER CV JOINT', 1380, 690, span(t, tJ, tJ + .5), { size: 28, col: AMBER.lit });
      lab(ctx, 'ACCORDING TO THE POST', 1380, 728, span(t, tJ + .3, tJ + .8), { size: 18, col: INK.sub });
      lab(ctx, 'ON THE DRIVE SHAFT', 1150, 330, span(t, tD, tD + .5) * ju, { size: 20, col: CYAN.body });
      lab(ctx, 'A 3D MODEL', 1640, 330, span(t, t3 - .1, t3 + .4), { size: 20, col: CYAN.core });
      void card;
    } };

  // ================================================================ S3 THE WORKSHOP HEAD'S WARNING (Eger: CEO do Grupo Megap, per his channel)
  const S3 = { id: '2.05', out: { k: 'slide', lead: .5, dur: 1.1, dir: -1 },
    draw(ctx, t, s) {
      const tB = s.w('Brazil'), tS = s.w('seeing the car'), tT = s.w('testing it'), tR = s.w('reading its computer'), tN = s.w('no diagnosis'), t6 = s.r('2.06');
      K.stage(ctx, t, { glow: [960, 420, 1000, .38], col: AMBER.shade, stars: 30 });
      const k = sineIO(span(t, s.a, s.b)); ctx.save(); K.zoomAt(ctx, 1.02 + .03 * k, 960, 480);
      big(ctx, 'Giovanni Eger', 960, 250, 84, span(t, s.a - .1, s.a + .6), { align: 'center' });
      caps(ctx, 'CEO, GRUPO MEGAP · BRAZIL', 960, 304, span(t, tB - .4, tB + .3), { size: 22, col: AMBER.lit, align: 'center' });
      const tiles = [['SEE THE CAR', tS, 'eye'], ['TEST IT', tT, 'road'], ['READ ITS COMPUTER', tR, 'plug']];
      tiles.forEach(([nm, tt, ic], i) => { const x = 520 + i * 440, y = 480, u = span(t, tt - .2, tt + .5), wu = span(t, s.a + .4 + i * .15, s.a + 1.1 + i * .15) * (1 - u);
        if (wu > 0) { ctx.save(); ctx.globalAlpha *= wu * .5; ctx.setLineDash([12, 10]); ctx.strokeStyle = rgba(AMBER.base, .6); ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(x - 170, y - 110 + 6 * Math.sin(t * 1.3 + i), 340, 220, 18); ctx.stroke(); ctx.setLineDash([]); ctx.restore(); }
        if (u <= 0) return; const e = expoOut(u);
        ctx.save(); ctx.globalAlpha *= clamp(u * 2); ctx.translate(x, y + (1 - e) * 40);
        ctx.fillStyle = rgba(NIGHT.b, .9); ctx.beginPath(); ctx.roundRect(-170, -110, 340, 220, 18); ctx.fill(); ctx.strokeStyle = rgba(AMBER.base, .7); ctx.lineWidth = 2; ctx.stroke();
        ctx.strokeStyle = rgba(AMBER.lit, .95); ctx.fillStyle = rgba(AMBER.lit, .95); ctx.lineWidth = 5; ctx.lineCap = 'round';
        if (ic === 'eye') { ctx.beginPath(); ctx.ellipse(0, -20, 70, 34, 0, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.arc(0, -20, 16, 0, 7); ctx.fill(); }
        else if (ic === 'road') { ctx.beginPath(); ctx.arc(0, -20, 46, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-46, -20); ctx.lineTo(46, -20); ctx.moveTo(0, -20); ctx.lineTo(0, 26); ctx.stroke(); }
        else { ctx.beginPath(); ctx.roundRect(-50, -54, 100, 64, 8); ctx.stroke(); for (let j = 0; j < 4; j++) ctx.fillRect(-36 + j * 22, -34, 10, 24); ctx.beginPath(); ctx.moveTo(0, 10); ctx.lineTo(0, 40); ctx.stroke(); }
        caps(ctx, nm, 0, 82, 1, { size: 22, col: P.cream, align: 'center' }); ctx.restore(); });
      lab(ctx, 'WITHOUT THEM: NO DIAGNOSIS', 960, 700, span(t, tN - .1, tN + .5) * (1 - span(t, t6 - .3, t6)), { size: 26, col: AMBER.lit });
      K.gstamp(ctx, 'A FIRST CLUE', 960, 720, span(t, t6 - .05, t6 + .3), { size: 46 });
      ctx.restore();
    } };

  // ================================================================ S4 A SOUND CAN CARRY A SECRET
  const DOTS = [1180, 470];
  const S4 = { id: '2.07', out: { k: 'portal', lead: .45, dur: 1.15, win: [DOTS[0] - 120, DOTS[1] - 68, 240, 135], ease: sineIO },
    draw(ctx, t, s) {
      const tF = s.w('fault'), t8 = s.r('2.08'), tS = s.w('secret');
      K.stage(ctx, t, { glow: [960, 470, 1100, .35], stars: 50 });
      // a keyboard (left, dark keys), the line of sound leaves it
      ctx.save(); ctx.translate(260, 470); ctx.fillStyle = rgba(NIGHT.d, .95); ctx.beginPath(); ctx.roundRect(-160, -70, 320, 140, 14); ctx.fill();
      for (let r = 0; r < 4; r++) for (let c = 0; c < 10; c++) { const lit = (Math.floor(t * 6) + r * 3 + c * 7) % 23 === 0; ctx.fillStyle = lit ? rgba(GOLD.lit, .9) : rgba(P.blue1, .8); ctx.beginPath(); ctx.roundRect(-146 + c * 29, -56 + r * 30, 24, 24, 4); ctx.fill(); }
      ctx.restore();
      const lu = span(t, s.a - .3, s.a + 1.2), x0 = 440, x1 = lerp(440, 1820, sineIO(lu));
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = rgba(GOLD.lit, .9); ctx.lineWidth = 4; ctx.beginPath();
      for (let x = x0; x <= x1; x += 5) { const y = 470 + 60 * Math.sin(x * .02 - t * 5) * Math.sin(x * .0041 + .3) * (1 - .4 * Math.sin(x * .011)); if (x === x0) ctx.moveTo(x, y); else ctx.lineTo(x, y); } ctx.stroke(); ctx.restore();
      lab(ctx, 'MORE THAN A FAULT', 1000, 300, span(t, tF - .2, tF + .4) * (1 - span(t, t8 - .2, t8 + .2)), { size: 26, col: GOLD.lit });
      const su = span(t, tS - .3, tS + .4);
      if (su > 0) { for (let i = 0; i < 4; i++) { const x = DOTS[0] - 75 + i * 50; halo(ctx, x, DOTS[1], 60, .6 * su, CYAN.deep, CYAN.body); ctx.fillStyle = rgba(CYAN.core, su); ctx.beginPath(); ctx.arc(x, DOTS[1], 13, 0, 7); ctx.fill(); }
        lab(ctx, 'A SECRET', DOTS[0], DOTS[1] - 110, su, { size: 30, col: CYAN.core }); }
    } };

  // ================================================================ S5 THE TYPING TEST
  // the camera frames him from the waist up; the desk with the keyboard lies below the frame (dimmed: the camera does not see it).
  // The clicks travel to a small eye; the eye writes the words as cyan blocks; then eight dots: the password, not said.
  const VF2 = [140, 230, 760, 400], DESK = 652, EYE5 = [1000, 742, 34];
  const S5 = { id: '2.09', out: { k: 'slide', lead: .5, dur: 1.1, dir: -1 },
    draw(ctx, t, s) {
      const tK = s.w('keyboard out of the picture'), t10 = s.r('2.10'), tCl = s.w('clicks'), t11 = s.r('2.11'), tPw = s.w('password'), tNo = s.w('chooses not to say it');
      K.stage(ctx, t, { glow: [520, 420, 900, .4], col: AMBER.shade, stars: 30 });
      K.postCard(ctx, t, 'F06', { x: 1040, y: 190, w: 740, u: span(t, s.a - .1, s.a + .7), marks: [['the keyboard is out of the recording frame', tK, .9], ['Even chooses not to reveal what may be a password', tNo - .3, 1.1]], tilt: .012 });
      const [vx, vy, vw, vh] = VF2, ku = span(t, s.a, s.a + .8), cx = vx + vw / 2, typ = t > s.a + .6;
      // the typist (you, waist up), shoulders bob with the typing; clipped above the desk
      const tw = (k) => typ ? .07 * Math.sin(t * 11 + k) : 0;
      ctx.save(); ctx.globalAlpha *= ku; ctx.beginPath(); ctx.rect(0, 0, W, DESK + 4); ctx.clip();
      halo(ctx, cx, vy + 200, 320, .35, AMBER.shade, AMBER.base);
      K.you(ctx, cx, 950 + 3 * Math.abs(Math.sin(t * 5.5)), 700, { view: 'back', look: .05 + .04 * Math.sin(t * .7), armR: [.34, -.52 + tw(0)], armL: [-.34, .52 + tw(1.9)], dir: 1 });
      ctx.restore();
      // the desk and the keyboard (below the frame)
      ctx.save(); ctx.globalAlpha *= ku;
      ctx.fillStyle = K.lin(ctx, 0, DESK, 0, DESK + 130, [[0, mixHex(NIGHT.d, P.blue1, .35)], [1, NIGHT.a]]); ctx.fillRect(vx - 60, DESK, vw + 120, 130);
      ctx.fillStyle = rgba(GOLD.lit, .25); ctx.fillRect(vx - 60, DESK, vw + 120, 2);
      ctx.translate(cx, DESK + 46); ctx.fillStyle = rgba(P.night0, .95); ctx.beginPath(); ctx.roundRect(-250, -28, 500, 66, 10); ctx.fill();
      for (let r = 0; r < 3; r++) for (let c = 0; c < 14; c++) { const hit = typ && Math.floor(t * 9 + c * 3 + r * 5) % 13 === 0; ctx.fillStyle = hit ? rgba(GOLD.lit, .9) : rgba(P.blue1, .7); ctx.beginPath(); ctx.roundRect(-242 + c * 34.6, -22 + r * 19, 30, 15, 3); ctx.fill(); }
      for (const sx of [-1, 1]) { ctx.fillStyle = rgba(AMBER.base, .9); ctx.beginPath(); ctx.ellipse(sx * 86, -10 + 4 * Math.abs(Math.sin(t * 9 + sx)), 40, 17, 0, 0, 7); ctx.fill(); }
      ctx.restore();
      // the camera only sees the frame: everything outside it is dimmed
      ctx.save(); ctx.globalAlpha *= ku; ctx.fillStyle = rgba(P.night0, .55); ctx.beginPath(); ctx.rect(vx - 80, vy - 40, vw + 160, DESK + 160 - vy + 40); ctx.rect(vx, vy, vw, vh); ctx.fill('evenodd'); ctx.restore();
      K.viewfinder(ctx, vx, vy, vw, vh, t, span(t, s.a + .2, s.a + .8), { label: 'HIS CAMERA' });
      const kl = span(t, tK - .1, tK + .5) * (1 - span(t, t10 - .2, t10 + .3));
      lab(ctx, 'KEYBOARD · OUT OF THE PICTURE', cx, DESK + 150, kl, { size: 20, col: AMBER.lit });
      // the clicks fly to a small eye; the eye writes the words
      const cu = span(t, tCl - .5, tCl + .2);
      K.eye(ctx, EYE5[0], EYE5[1], EYE5[2], t, { a: span(t, t10 - .4, t10 + .3), open: span(t, t10 - .3, t10 + .4), listen: cu, look: [-.8, -.2] });
      if (cu > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < 7; i++) { const f = ((t * .8 + i / 7) % 1), x = lerp(cx + 260, EYE5[0] - 50, f), y = lerp(DESK + 40, EYE5[1], sineIO(f)) - 30 * Math.sin(Math.PI * f);
        ctx.strokeStyle = rgba(GOLD.lit, .75 * Math.sin(Math.PI * f) * cu); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y, 10 + 8 * f, -.75, .75); ctx.stroke(); } ctx.restore(); }
      const wu = span(t, t10 + .5, t11 + .1), by = EYE5[1]; let bx = EYE5[0] + 62;
      if (wu > 0) { const n = Math.floor(6 * wu + .001); for (let i = 0; i < n; i++) { const w = 48 + (i * 29 % 56); ctx.fillStyle = rgba(CYAN.body, .85); ctx.beginPath(); ctx.roundRect(bx, by - 12, w, 24, 12); ctx.fill(); bx += w + 14; }
        lab(ctx, 'THE WORDS · FROM CLICKS AND FINGERS', EYE5[0] + 62, by - 48, span(t, t10 + .5, t10 + 1), { size: 18, col: CYAN.core, align: 'left' }); }
      const pu = span(t, tPw - .2, tPw + .5);
      if (pu > 0) { const px = EYE5[0] + 62 + 471; for (let i = 0; i < 8; i++) { ctx.fillStyle = rgba(CYAN.core, (.25 + .2 * Math.sin(t * 3 + i)) * pu); ctx.beginPath(); ctx.arc(px + i * 24, by, 7, 0, 7); ctx.fill(); }
        lab(ctx, 'NOT SAID', px + 84, by + 52, span(t, tNo - .1, tNo + .4), { size: 24, col: CYAN.core }); }
    } };

  // ================================================================ S6 GOOD SIGN · NOT A GUARANTEE · MUTE
  const MUTE = [960, 640];
  const S6 = { id: '2.12', out: { k: 'iris', lead: .45, dur: 1.05, c: [MUTE[0], MUTE[1], 34] },
    draw(ctx, t, s) {
      const t13 = s.r('2.13'), t14 = s.r('2.14'), tM = s.w('mute your mic'), t15 = s.r('2.15'), tG = s.w('give it away');
      K.stage(ctx, t, { glow: [960, 460, 1000, .38], stars: 30 });
      const up = sineIO(span(t, t14 - .5, t14 + .4));
      ctx.save(); ctx.translate(0, -420 * up); ctx.globalAlpha *= 1 - up;
      K.gstamp(ctx, 'A GOOD SIGN', 560, 440, span(t, s.a - .1, s.a + .3) * (1 - up), { size: 52, col: CYAN.core, rot: -.05 });
      K.gstamp(ctx, 'NOT A GUARANTEE', 1350, 560, span(t, t13 - .05, t13 + .3) * (1 - up), { size: 52, col: AMBER.lit, rot: .04 });
      ctx.restore();
      // the video call
      const cu = span(t, t14 - .3, t14 + .5);
      if (cu > 0) { const e = expoOut(cu); ctx.save(); ctx.globalAlpha *= clamp(cu * 2); ctx.translate(0, (1 - e) * 60);
        ctx.fillStyle = rgba(NIGHT.a, .95); ctx.beginPath(); ctx.roundRect(470, 250, 980, 470, 18); ctx.fill(); ctx.strokeStyle = rgba(P.cream, .3); ctx.lineWidth = 2; ctx.stroke();
        for (let i = 0; i < 2; i++) { const x = 500 + i * 470; ctx.fillStyle = rgba(NIGHT.c, .95); ctx.beginPath(); ctx.roundRect(x, 280, 450, 300, 12); ctx.fill();
          if (i === 0) K.you(ctx, x + 225, 590, 230, { look: .1 }); else K.person(ctx, x + 225, 590, 230, { look: .1 }); }
        // the mic button (muted after the click)
        const muted = span(t, tM - .05, tM + .15), [mx, my] = MUTE;
        ctx.fillStyle = muted > .5 ? rgba(AMBER.base, .95) : rgba(NIGHT.d, .95); ctx.beginPath(); ctx.arc(mx, my, 34, 0, 7); ctx.fill(); ctx.strokeStyle = rgba(P.cream, .8); ctx.lineWidth = 3; ctx.stroke();
        ctx.strokeStyle = muted > .5 ? NIGHT.a : P.cream; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(mx - 8, my - 20, 16, 26, 8); ctx.stroke(); ctx.beginPath(); ctx.arc(mx, my, 14, .2, Math.PI - .2); ctx.stroke(); ctx.beginPath(); ctx.moveTo(mx, my + 14); ctx.lineTo(mx, my + 22); ctx.stroke();
        if (muted > .5) { ctx.beginPath(); ctx.moveTo(mx - 20, my - 20); ctx.lineTo(mx + 20, my + 20); ctx.stroke(); }
        for (const [bx, ic] of [[880, 'cam'], [1040, 'end']]) { ctx.fillStyle = rgba(NIGHT.d, .95); ctx.beginPath(); ctx.arc(bx, my, 30, 0, 7); ctx.fill(); }
        ctx.restore();
        // the amber finger that clicks
        const fu = span(t, tM - .8, tM) * (1 - span(t, tM + .6, tM + 1.2)); if (fu > 0) K.hand(ctx, mx + 10, my + 40 + 30 * (1 - fu), 34, Math.PI / 2, fu);
        lab(ctx, 'MUTE BEFORE YOU TYPE A PASSWORD', 960, 200, span(t, tM, tM + .5), { size: 24, col: AMBER.lit }); }
      // the clicks rise from below and stop at the muted mic
      const gu = span(t, t15 - .3, t15 + .4);
      if (gu > 0) { for (let i = 0; i < 7; i++) { const f = ((t * .9 + i / 7) % 1), y = lerp(860, MUTE[1] + 60, f); ctx.strokeStyle = rgba(GOLD.lit, .7 * gu * (1 - f)); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(MUTE[0] + (i - 3) * 40 * (1 - f), y, 12 + 10 * (1 - f), Math.PI * 1.15, Math.PI * 1.85); ctx.stroke(); }
        lab(ctx, 'THE CLICKS CAN GIVE IT AWAY', 960, 790, span(t, tG - .4, tG + .2), { size: 22, col: GOLD.lit }); }
    } };

  return [S1, S2, S3, S4, S5, S6];
}
