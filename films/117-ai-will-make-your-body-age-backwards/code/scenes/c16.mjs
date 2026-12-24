// Film 117 · c16 · Builder B3 · CLOSE · morning: your hands, plain numbers, Simon, the mirror at 60 → 30, the book, the leitbild + end screen
// rows S.07–S.33 + END · ~15:41.2–17:24.5 (anchor on row ids / Tm.G(phrase) only; END = start of the 15-s end screen, film end = T.duration)
// Shots (5):
//   M1 (S.07–S.13) MORNING: out of the PROOF bar's light (c15 iris) – dawn, your two hands (the hand of the cut, healed, now two), S.08 a
//      small rewind button between them: NEEDS SOMETHING TO WORK WITH; S.09 you lift a heavy box off the floor: PAST 40; S.10 two equal bars
//      MUSCLE YOU KEEP = MUSCLE NO DRUG HAS TO REBUILD; S.11 A READING OF YOUR OWN?; S.12 the mail-in kit is struck, a blood-pressure cuff and
//      a suitcase with a distance stay, their plain numbers on a paper card; S.13 CRUDE · HONEST → PORTAL into that card …
//   M2 (S.14–S.15) … which is Simon's notebook page again (rhyme of c08 3.29, same paper, same position): SIMON · LIFE UNLIMITED (name card,
//      channel name big and readable, no logo, no face), the page writes "Plain, honest numbers", two columns WORKS · ONLY SOUNDS GOOD;
//      S.15 BEGIN THERE circles the heading → PAGE TURN …
//   M3 (S.16–S.21) … the bathroom of the hook in morning light: AGE 60; S.17 the three notes as a list of losses; S.18–S.20 R: each note
//      peels off in turn (the cut closed, the breath clear, the case up); S.21 WOW of the close: AGE rolls back 60 → 30 and the reflection
//      straightens, warm light in the glass → PORTAL into the glass …
//   M4 (S.22–S.24) … the reading room of ch. 3 (the cell, the book on its lectern): every page still there; S.23 a bright new-life cell
//      drifts in and the leaves open from page one: ONLY A NEW LIFE · FROM THE BEGINNING; S.24 R: a cyan disc finds the ribbon and turns it
//      back exactly so far (‹‹ trail): WHERE THE PAGE IS → PULL-ROUND: the cell shrinks into the light under your hand on the button …
//   M5 (S.25–END) LEITBILD anchor 3: the Kernsatz rises in the left sky "Your body never forgot how to be young." / "It only lost its place."
//      S.27 the traces pulse into the button, the light falls on you; S.28 pull back, people walk into the light: EVERYONE, NOT ONLY THE
//      FIRST IN LINE; S.30 SUBSCRIBE; S.31–S.33 the course line small at the bottom: SOON · WAITLIST IN THE PINNED COMMENT; END: 15 s calm
//      (the button breathes, slow dust) with the LEFT SKY EMPTY for the two end-screen elements (x 110–860, y 180–760).
//      S.29 "you turn half towards us": the plate's figure is painted from behind and cannot turn. Solved without a new plate (critic
//      c12–c16): the camera eases in on you and the button's light turns towards us – a warm spill runs from your hand down to the viewer.
// IN : iris (flare) out of the PROOF bar of c15 S.06   OUT: film end
// Wow: S.21 (AGE 60 → 30 in the mirror). Leitbild anchor S.25–S.27. R: S.18–S.20 (the notes peel), S.21, S.24 (the ribbon turns back).
import * as K from '../lib/f117_kit.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, back, caps, GOLD, AMBER, CY, ASH, DAWN, BATH, LEIT, BUTTON, prng, halo, GOLDT } = K;

const [MX, MY, MRX, MRY] = BATH.mirror;
const PG = [920, 150, 760, 660];   // Simon's notebook page: the same paper and place as c08 3.29
// the small rewind button (the two triangles of the leitbild, scaled): centre (x, y), s scale, a alpha
function miniButton(ctx, t, x, y, s, a) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; halo(ctx, x, y, 260 * s * 2.2, .45, GOLD.base, GOLD.core);
  ctx.translate(x, y); ctx.scale(s, s); ctx.translate(-1408, -488);
  for (const p of [BUTTON.L, BUTTON.R]) { ctx.fillStyle = K.lin(ctx, 1100, 200, 1740, 820, [[0, GOLD.core], [1, GOLD.lit]]); ctx.fill(p); }
  ctx.fillStyle = rgba(GOLD.core, .25 * (.5 + .5 * Math.sin(t * 1.4))); for (const p of [BUTTON.L, BUTTON.R]) ctx.fill(p);
  ctx.restore();
}
// a blood-pressure cuff (flat): band + bulb + gauge
function cuff(ctx, x, y, s, u) {
  if (u <= 0) return; ctx.save(); ctx.globalAlpha *= clamp(u * 2); ctx.translate(x, y + (1 - expoOut(u)) * 30);
  ctx.fillStyle = K.lin(ctx, -s * .5, 0, s * .5, 0, [[0, '#3a4a9a'], [1, '#26337a']]); ctx.beginPath(); ctx.roundRect(-s * .5, -s * .18, s, s * .36, s * .08); ctx.fill();
  ctx.strokeStyle = rgba('#c4cff6', .5); ctx.lineWidth = 2; ctx.stroke(); ctx.strokeStyle = rgba(P.cream, .7); ctx.lineWidth = s * .03; ctx.beginPath(); ctx.moveTo(s * .3, s * .18); ctx.quadraticCurveTo(s * .45, s * .5, s * .62, s * .48); ctx.stroke();
  ctx.fillStyle = AMBER.shade; ctx.beginPath(); ctx.ellipse(s * .7, s * .5, s * .1, s * .13, .4, 0, 7); ctx.fill();
  ctx.fillStyle = '#e9e2d2'; ctx.beginPath(); ctx.arc(-s * .1, -s * .02, s * .13, 0, 7); ctx.fill(); ctx.strokeStyle = '#2a2236'; ctx.lineWidth = s * .02; ctx.beginPath(); ctx.moveTo(-s * .1, -s * .02); ctx.lineTo(-s * .03, -s * .1); ctx.stroke();
  ctx.restore();
}

// S.16–S.21: your reflection – at 60 a little stooped, in ash light; as the age rolls back it straightens and grows a touch, the rim turns gold
//   and warm light opens behind it (the person at 30 who never left). cx/rect from K.bathroom's inMirror.
function mirrorYou(ctx, rect, ak, t) {
  const [x, y, w, h] = rect, lamp = .7;
  ctx.fillStyle = K.rad(ctx, MX, MY - MRY * .9, MRY * 1.1, [[0, rgba(AMBER.lit, .22 * lamp)], [1, rgba(AMBER.base, 0)]]); ctx.fillRect(x, y, w, h);
  if (ak > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = K.rad(ctx, MX - 10, MY - 30, MRY * 1.1, [[0, rgba(GOLD.core, .5 * ak)], [.45, rgba(GOLD.lit, .22 * ak)], [1, rgba(GOLD.base, 0)]]); ctx.fillRect(x, y, w, h); ctx.restore(); }
  // critic c12–c16: a soft cool backlight in the glass so the reflection reads as a person (head and shoulders), not only as light
  const rx0 = lerp(BATH.you[0], MX, .62); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = K.rad(ctx, rx0, MY - 40, MRY * .95, [[0, rgba('#9fb2ee', .22 * (1 - ak))], [1, rgba('#9fb2ee', 0)]]); ctx.fillRect(x, y, w, h); ctx.restore();
  ctx.fillStyle = rgba(BATH.glass ?? '#0d1846', .18 * (1 - ak)); ctx.fillRect(x, y, w, h);
  ctx.save(); ctx.globalAlpha *= .88 + .12 * ak; const s = lerp(.98, 1.06, ak);
  K.du(ctx, rx0, MY + 560 - 20 * ak, 500 * s, { view: 'front', hood: false, look: .1, light: -1, back: lerp(.3, .12, ak), lean: .09 * (1 - ak), rim: mixHex('#cdd7ff', GOLD.lit, ak) }); ctx.restore();
  // the moment it lands: one soft gold ring runs out from the glass centre
  const ring = span(ak, .55, 1); if (ring > 0 && ring < 1) { ctx.strokeStyle = rgba(GOLD.lit, .6 * (1 - ring)); ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(MX, MY, MRX * ring * 1.1, MRY * ring * 1.1, 0, 0, 7); ctx.stroke(); }
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = K.lin(ctx, MX - MRX, MY - MRY, MX + MRX * .2, MY + MRY * .3, [[0, rgba('#cfe0ff', .10)], [.45, rgba('#cfe0ff', 0)]]); ctx.fillRect(x, y, w, h); ctx.restore();
}

export default async function c16(Tm, R) {
  const r = (id) => R[id];
  const G = (ph, after, fb) => { try { const v = Tm.G(ph, 0, after); if (v - after < 9) return v; } catch {} if (process.env.GDBG) console.error('G miss', ph, after, fb); return fb; };
  const END = R.END ?? Tm.duration - 15;

  // ================================================================ M1 · MORNING: HANDS · THE BOX · TWO BARS · PLAIN NUMBERS (S.07–S.13)
  const t07 = r('S.07'), t08 = r('S.08'), t09 = r('S.09'), t10 = r('S.10'), t11 = r('S.11'), t12 = r('S.12'), t13 = r('S.13'), t14 = r('S.14');
  const tHands = G('your hands', t07, t07 + 1.5), tRew = G('rewind', t08, t08 + .1), tWork = G('work with', t08, t08 + 2.6), tLift = G('lift something', t09, t09), tForty = G('past forty', t09, t09 + 2);
  const tKeep = G('muscle you keep', t10, t10 + .6), tNoDrug = G('no future drug', t10, t10 + 2.1), tOwn = G('reading of your own', t11, t11 + .2), tSkip = G('skip the kit', t12, t12);
  const tBP = G('blood pressure', t12, t12 + 2.2), tCarry = G('carry', t12, t12 + 4), tCrude = G('crude', t13, t13 + .1), tHon = G('honest', t13, t13 + 1.1);
  const CARD = [1250, 560, 420, 236];   // the paper card with the plain numbers (S.12–S.13), 16:9: the portal into Simon's page
  const M1 = { id: 'S.07', pre: 0,
    out: { k: 'portal', lead: .5, dur: 1.25, ease: sineIO, fadeTo: .3, radius: 6, win: CARD },
    draw(ctx, t, s) {
      K.night(ctx, t, { dawn: .95, glow: [1500, 760, 1200, .5], col: DAWN.low, stars: 0, horizon: 820, seed: 707 });
      // critic c12–c16: one continuous camera instead of two dissolves. S.07–S.08 it looks up (your hands against the sky); for S.09 it
      //   TILTS DOWN (the hands rise out of frame, the town and the ground rise in); for S.11 it PANS right (you leave left, the card comes in)
      const tilt = sineIO(span(t, tLift - .9, tLift + .1)), pan = sineIO(span(t, tOwn - .8, tOwn + .15)), gy = 760 * (1 - tilt);
      halo(ctx, 1600, 820 + gy, 420, .5, DAWN.low, DAWN.sun);
      if (gy < H) { ctx.save(); ctx.translate(0, gy); const rr = prng(708), ox = -900 * pan;
        for (let i = 0; i < 26; i++) { const x = -300 + i * 150 + rr() * 40 + ox, w = 156 + rr() * 70,   /* no gaps: the sun must not shine through as stripes */ h = 70 + rr() * 130; if (x > W + 50 || x + w < -50) { rr(); rr(); continue; }
          ctx.fillStyle = mixHex('#2a2f78', '#353a86', rr()); ctx.fillRect(x, 900 - h, w, h); ctx.fillStyle = rgba(DAWN.sun, .2); ctx.fillRect(x, 900 - h, w, 2);
          for (let k = 0; k < 3; k++) if (rr() < .45) { ctx.fillStyle = rgba(AMBER.lit, .5); ctx.fillRect(x + 16 + k * 32, 900 - h + 22, 14, 18); } }
        ctx.fillStyle = K.lin(ctx, 0, 900, 0, 1080, [[0, '#2f3478'], [1, '#1c205e']]); ctx.fillRect(-100, 900, W + 200, 400); ctx.fillStyle = rgba(DAWN.sun, .3); ctx.fillRect(-100, 900, W + 200, 2); ctx.restore(); }
      // your hands (the hand of the cut, healed: now both), they lower as the box comes
      const ha = span(t, t07 - .2, t07 + .6); if (ha > 0 && tilt < 1) { ctx.save(); ctx.globalAlpha *= ha; ctx.translate(0, -1250 * tilt);
        [[1150, -.12], [1450, .12]].forEach(([x, rot], i) => { const y = 600 + 8 * Math.sin(t * .9 + i) + (1 - expoOut(ha)) * 80; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(i ? -1 : 1, 1);
          ctx.fillStyle = K.lin(ctx, 0, 180, 0, 520, [[0, K.COAT ? K.COAT.base : '#e8b23a'], [1, '#b07a18']]); ctx.beginPath(); ctx.roundRect(-110, 160, 220, 420, 40); ctx.fill();
          ctx.fillStyle = K.lin(ctx, -150, -200, 150, 200, [[0, AMBER.lit], [1, AMBER.shade]]); ctx.strokeStyle = AMBER.lit; ctx.lineWidth = 6; K.handIcon(ctx, 400); ctx.fill(); ctx.stroke(); ctx.restore(); });
        miniButton(ctx, t, 1300, 400, .16 * expoOut(span(t, tRew - .3, tRew + .5)), span(t, tRew - .3, tRew + .3));
        ctx.restore(); }
      // S.09 you lift a heavy box: PAST 40 · S.10 the two bars
      if (tilt > 0 && pan < 1) { ctx.save(); ctx.translate(-1500 * pan, gy);
        const lk = sineIO(span(t, tLift, tLift + 1.6)), arm = [lerp(.35, 1.05, lk), lerp(.25, 1.9, lk)], X = 1120, Y = 900, Hh = 580;
        const hands = (() => { ctx.save(); ctx.globalAlpha *= 0; const h = K.du(ctx, X, Y, Hh, { view: 'side', dir: 1, hood: false, armR: arm, armL: [arm[0] - .06, arm[1] - .04], lean: .25 * (1 - lk) }); ctx.restore(); return h; })();
        const hx = (hands.R[0] + hands.L[0]) / 2 + 40, hy = (hands.R[1] + hands.L[1]) / 2 + 40;
        ctx.fillStyle = K.lin(ctx, hx - 115, hy - 80, hx + 115, hy + 90, [[0, '#c9a26a'], [1, '#8f6c3e']]); ctx.fillRect(hx - 115, hy - 60, 230, 165); ctx.fillStyle = rgba('#5a4428', .5); ctx.fillRect(hx - 115, hy - 60, 230, 10);
        caps(ctx, 'PAST 40', hx, hy + 40, span(t, tForty - .2, tForty + .3), { size: 34, col: '#3a2a16', align: 'center', spacing: .2 });
        K.du(ctx, X, Y, Hh, { view: 'side', dir: 1, hood: false, armR: arm, armL: [arm[0] - .06, arm[1] - .04], lean: .25 * (1 - lk), light: 1, back: .5, rim: mixHex(GOLD.lit, DAWN.sun, .5) });
        const br = span(t, tKeep - .4, tKeep + .2), bOut = 1 - span(t, tOwn - .85, tOwn - .4);   /* master check: the bars fade before the pan carries them under the next echo */ if (br > 0 && bOut > 0) { ctx.save(); ctx.globalAlpha *= bOut; const x0 = 1420, y0 = 250, w = 440 * expoOut(br);
          ctx.fillStyle = GOLD.lit; ctx.beginPath(); ctx.roundRect(x0, y0, w, 42, 8); ctx.fill(); caps(ctx, 'MUSCLE YOU KEEP', x0, y0 - 20, br, { size: 28, col: GOLD.lit, spacing: .18 });
          const b2 = span(t, tNoDrug - .4, tNoDrug + .2); caps(ctx, '=', x0 + 220, y0 + 104, b2, { size: 48, col: P.cream, align: 'center' });
          ctx.save(); ctx.setLineDash([12, 9]); ctx.strokeStyle = rgba(CY.lit, b2); ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(x0, y0 + 140, 440 * expoOut(b2), 42, 8); ctx.stroke(); ctx.restore();
          caps(ctx, 'NO DRUG HAS TO REBUILD', x0, y0 + 230, b2, { size: 28, col: CY.lit, spacing: .18 }); ctx.restore(); }
        ctx.restore(); }
      // S.11 A READING OF YOUR OWN? · S.12 the kit struck, the cuff and the suitcase stay, their numbers on a card · S.13 CRUDE · HONEST
      if (pan > 0) { ctx.save(); ctx.translate(1500 * (1 - pan), 0);
        const kit = span(t, tSkip - .9, tSkip - .3) * (1 - span(t, tBP - .2, tBP + .3)); if (kit > 0) { K.mailKit(ctx, 1000, 560, 320, { u: kit, rot: -.05, num: 41 }); K.strike(ctx, 820, 430, 360, span(t, tSkip, tSkip + .4), { col: GOLD.lit, lw: 7, tilt: -.25 }); }
        cuff(ctx, 960, 400, 300, span(t, tBP - .4, tBP + .2));
        const su = span(t, tCarry - .5, tCarry + .1); if (su > 0) { K.suitcase(ctx, 1680, 400, 190, { a: su, fill: ['#e2cfa6', '#9a7f58'] }); ctx.save(); ctx.globalAlpha *= su; ctx.setLineDash([8, 8]); ctx.strokeStyle = rgba(GOLD.lit, .8); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(1180, 480); ctx.lineTo(1180 + 380 * expoOut(su), 480); ctx.stroke(); ctx.restore(); caps(ctx, 'HOW FAR YOU CAN CARRY IT', 1370, 515, su, { size: 16, col: GOLD.lit, align: 'center', spacing: .2 }); }
        // the card with the plain numbers (the portal leads into it)
        // the card: it comes EMPTY with the question (S.11) and fills with the plain numbers as they are named (S.12)
        const cu = span(t, tOwn - .9, tOwn - .3); if (cu > 0) { const [x, y, w, h] = CARD; ctx.save(); ctx.globalAlpha *= clamp(cu * 2); ctx.translate(0, (1 - expoOut(cu)) * 30);
          ctx.fillStyle = rgba('#03061a', .5); ctx.fillRect(x + 10, y + 14, w, h); ctx.fillStyle = K.lin(ctx, x, y, x + w, y + h, [[0, K.PAPER.lit], [1, K.PAPER.body]]); ctx.fillRect(x, y, w, h);
          ctx.fillStyle = rgba(K.PAPER.ink2, .25); for (let yy = y + 90; yy < y + h - 20; yy += 60) ctx.fillRect(x + 28, yy, w - 56, 2);
          const q = 1 - span(t, tBP - .3, tBP + .1); if (q > 0) K.T(ctx, '?', x + w / 2, y + h / 2 + 34, { size: 110, serif: true, col: rgba(GOLD.shade, .9 * q), align: 'center' });
          const wr = (txt, yy, t0) => { const k = span(t, t0, t0 + .8); if (k <= 0) return; ctx.save(); ctx.beginPath(); ctx.rect(x + 20, yy - 40, (w - 30) * k, 56); ctx.clip(); K.T(ctx, txt, x + 30, yy, { size: 34, serif: true, col: K.PAPER.ink }); ctx.restore(); };
          wr('Blood pressure  128 / 82', y + 80, tBP + .1); wr('Suitcase  carried 400 m', y + 140, tCarry + .5);
          caps(ctx, 'CRUDE', x + 30, y + 200, span(t, tCrude - .1, tCrude + .3), { size: 20, col: K.PAPER.ink2, spacing: .24 }); caps(ctx, '· HONEST', x + 130, y + 200, span(t, tHon - .1, tHon + .3), { size: 20, col: GOLD.shade, spacing: .24 }); ctx.restore(); }
        ctx.restore(); }
      K.sayAll(ctx, t, [   // echoes in order: each leaves before the next rises (no two lines on top of each other)
        { a: tHands - .9, b: t08 + .05, big: 'Already', big2: [['in your ', null], ['hands', GOLDT]], size: 84, y: 300 },
        { a: tRew - .2, ca: tWork, b: t09 + .05, big: 'A rewind', caps: 'NEEDS SOMETHING TO WORK WITH', size: 84, y: 300 },
        { a: tLift - .3, ca: tForty, b: t10 + .05, big: [['Lift something ', null]], big2: [['heavy', GOLDT]], caps: 'ESPECIALLY PAST 40', size: 80, y: 300 },
        { a: tKeep - .3, b: Math.min(t11 + .05, tOwn - .5), big: 'Muscle you keep',   /* gone before the pan carries you under it */ big2: [['no drug ', null], ['rebuilds', GOLDT]], size: 76, y: 300 },
        { a: tOwn + .05, b: t12 + .05, big: 'A reading',   /* master check: rises once the pan has carried you and the box past it (was tOwn - .3) */ big2: [['of your ', null], ['own', GOLDT]], size: 84, y: 300 },
        { a: tSkip - .2, ca: tBP, b: t13 + .05, big: 'Skip the kit', caps: 'KEEP THE PLAIN ONES', size: 84, y: 300 },
        { a: tCrude - .2, a2: tHon - .2, b: s.b + .3, big: 'Crude', big2: [['but ', null], ['honest', GOLDT]], size: 88, y: 300 },
      ]);
    } };

  // ================================================================ M2 · SIMON'S PAGE (S.14–S.15)
  const t15 = r('S.15'), t16 = r('S.16'), tSimon = G('simon', t14, t14 + 2.4), tLife = G('life unlimited', t14, t14 + 3.4), tSort = G('sorting', t14, t14 + 4.6), tWorks = G('already works', t14, t14 + 5.3), tSounds = G('sounds good', t14, t14 + 6.7);
  const tBegin = G('begin there', t15, t15 + 1.7);
  const M2 = { id: 'S.14', pre: 0, out: { k: 'fn', lead: .45, dur: 1.25, fn: (ctx, u, dA, dB) => K.pageTurn(ctx, u, dA, dB) },
    draw(ctx, t, s) {
      K.night(ctx, t, { dawn: .7, glow: [1300, 480, 950, .34], col: '#2f3f96', stars: 10, seed: 714 });
      const [x, y, w, h] = PG, tilt = -.012 + .004 * Math.sin(t * .3), land = sineIO(span(t, s.a + .7, s.a + 2.2)), zl = lerp(Math.max(W / w, H / h) * 1.04, 1, land);
      // critic c12–c16: the portal comes out of the paper card – the camera starts INSIDE the page (paper fills the frame) and eases back to it
      ctx.save(); ctx.translate(lerp(W / 2, x + w / 2, land), lerp(H / 2, y + h / 2, land)); ctx.scale(zl, zl); ctx.rotate(tilt); ctx.translate(-x - w / 2, -y - h / 2);
      ctx.fillStyle = rgba('#03061a', .5); ctx.fillRect(x + 14, y + 20, w, h);
      ctx.fillStyle = K.lin(ctx, x, y, x + w, y + h, [[0, K.PAPER.lit], [.7, K.PAPER.body], [1, K.PAPER.edge]]); ctx.fillRect(x, y, w, h);
      ctx.fillStyle = rgba(K.PAPER.ink2, .18); for (let yy = y + 120; yy < y + h - 30; yy += 46) ctx.fillRect(x + 70, yy, w - 110, 2);
      ctx.fillStyle = rgba(AMBER.shade, .35); ctx.fillRect(x + 60, y, 2, h);
      for (let yy = y + 40; yy < y + h; yy += 60) { ctx.fillStyle = '#0c1240'; ctx.beginPath(); ctx.arc(x + 28, yy, 9, 0, 7); ctx.fill(); }
      const ink = (txt, xx, yy, size, u, col = K.PAPER.ink, serif = true) => { if (u <= 0) return; ctx.save(); ctx.beginPath(); ctx.rect(xx - 10, yy - size, ((serif ? K.measure(txt, size, true) : K.capsW(txt, size, .18)) + 20) * clamp(u), size * 1.4); ctx.clip(); if (serif) K.T(ctx, txt, xx, yy, { size, serif: true, col }); else caps(ctx, txt, xx, yy, 1, { size, col, spacing: .18 }); ctx.restore(); };
      // the plain numbers of M1 are still on the page (the portal came through them), then his heading writes
      ink('Plain, honest numbers', x + 96, y + 100, 56, span(t, s.a - .3, s.a + 1.1));
      ink('WORKS', x + 110, y + 220, 28, span(t, tWorks - .6, tWorks + .2), K.PAPER.ink, false); ink('ONLY SOUNDS GOOD', x + 410, y + 220, 26, span(t, tSounds - .7, tSounds + .1), K.PAPER.ink2, false);
      ctx.fillStyle = rgba(K.PAPER.ink, .5 * span(t, tSort - .3, tSort + .3)); ctx.fillRect(x + 380, y + 180, 2, 360);
      [['Lifting', tWorks - .1], ['Blood pressure', tWorks + .2], ['Carrying', tWorks + .5]].forEach(([tx, tw], i) => { ink(tx, x + 150, y + 300 + i * 80, 32, span(t, tw, tw + .7)); K.tick(ctx, x + 116, y + 288 + i * 80, 30, span(t, tw + .2, tw + .5), GOLD.shade); });
      [['Mail-in age kits', tSounds + .1], ['Miracle promises', tSounds + .4]].forEach(([tx, tw], i) => { ink(tx, x + 460, y + 300 + i * 80, 32, span(t, tw, tw + .7), K.PAPER.ink2); K.cross(ctx, x + 428, y + 288 + i * 80, 30, span(t, tw + .2, tw + .5), '#8a7f70'); });
      // S.15 BEGIN THERE: a gold ring round the heading
      const bg = span(t, tBegin - .5, tBegin + .5); if (bg > 0) { ctx.strokeStyle = rgba(GOLD.shade, .9); ctx.lineWidth = 5; ctx.beginPath(); ctx.ellipse(x + 340, y + 84, 290, 52, -.02, -1.6, -1.6 + Math.PI * 2 * sineIO(bg)); ctx.stroke(); }
      ctx.restore();
      // Simon (S.14): large and held still until BEGIN THERE takes over (critic: the channel name must read calmly on a TV)
      const nc = span(t, tSimon - .2, tSimon + .6) * (1 - span(t, tBegin - .75, tBegin - .4));
      K.nameCard(ctx, 'Simon', 'LIFE UNLIMITED', 140, 450, nc, { size: 100, sub: 50 });
      caps(ctx, 'YOUTUBE CHANNEL', 142, 574, span(t, tSimon + .2, tSimon + .8) * nc, { size: 28, col: P.cream, spacing: .22 });
      caps(ctx, 'SORTS WHAT WORKS', 142, 628, span(t, tSort - .2, tSort + .4) * nc, { size: 24, col: '#c4cff6', spacing: .2 }); caps(ctx, 'FROM WHAT ONLY SOUNDS GOOD', 142, 664, span(t, tSort, tSort + .6) * nc, { size: 24, col: '#c4cff6', spacing: .2 });
      K.sayAll(ctx, t, [   // echoes in order: each leaves before the next rises (no two lines on top of each other)
        { a: s.a + 1.8, b: tSimon - .3, big: 'Plain, honest', big2: 'numbers', size: 80, y: 300 },   // after the page has landed (cream on paper otherwise)
        { a: tBegin - .4, b: s.b + .3, big: 'Begin', big2: [['there', GOLDT]], size: 92, y: 400 },
      ]);
    } };

  // ================================================================ M3 · THE MIRROR AT 60 → 30 (S.16–S.21)
  const t17 = r('S.17'), t18 = r('S.18'), t19 = r('S.19'), t20 = r('S.20'), t21 = r('S.21'), t22 = r('S.22');
  const tSixty = G('sixty', t16, t16 + 1.4), tList = G('list of losses', t17, t17 + .5), tCut = G('cut', t18, t18 + .1), tCold = G('cold', t19, t19 + .1), tCase = G('suitcase', t20, t20 + .1), tThirty = G('thirty', t21, t21 + 1.1), tLeft = G('never left', t21, t21 + 1.5);
  const age = (t) => sineIO(span(t, tThirty - .5, tLeft + .6));
  const camM3 = (t) => { const k = sineIO(span(t, t16, t17 + .5)), k2 = sineIO(span(t, tThirty - .4, t22)); return { z: lerp(1.0, 1.06, k) + .06 * k2, cx: lerp(960, MX - 60, k), cy: lerp(540, MY + 60, k) }; };
  const M3 = { id: 'S.16', pre: 0,
    out: { k: 'portal', lead: .45, dur: 1.3, ease: sineIO, fadeTo: .3, radius: 230, win: (t) => { const c = camM3(t); const tx = (x) => 960 + (x - c.cx) * c.z, ty = (y) => 540 + (y - c.cy) * c.z; return [tx(MX - MRX), ty(MY - MRY), 2 * MRX * c.z, 2 * MRY * c.z]; } },
    draw(ctx, t, s) {
      const c = camM3(t), ak = age(t);
      ctx.save(); ctx.translate(960, 540); ctx.scale(c.z, c.z); ctx.translate(-c.cx, -c.cy);
      const pe = (tw) => span(t, tw - .05, tw + .9), lit = span(t, tList - .3, tList + .3);
      K.bathroom(ctx, t, { dawn: 1, lamp: .7, you: 1, age: ak, inMirror: (cx, rect) => mirrorYou(cx, rect, ak, t),
        notes: { cut: { u: 1, lit, heal: pe(tCut), peel: pe(tCut) }, cold: { u: 1, lit, heal: pe(tCold), peel: pe(tCold) }, case: { u: 1, lit, heal: pe(tCase), peel: pe(tCase) } } });
      ctx.restore();
      // the losses as a list (S.17), each line struck as its note peels (S.18–S.20, R)
      const la = span(t, tList - .3, tList + .3) * (1 - span(t, tThirty - .6, tThirty - .1)); if (la > 0) [['THE CUT', tCut], ['THE COLD', tCold], ['THE SUITCASE', tCase]].forEach(([w, tw], i) => {
        const y = 470 + i * 50; caps(ctx, w, 130, y, la * span(t, tList - .2 + i * .15, tList + .3 + i * .15), { size: 26, col: P.cream, spacing: .2 }); if (t > tw) { ctx.save(); ctx.globalAlpha *= la; K.strike(ctx, 124, y - 10, K.capsW(w, 26, .2) + 10, span(t, tw, tw + .35), { col: GOLD.lit, lw: 5 }); ctx.restore(); caps(ctx, '‹‹', 130 + K.capsW(w, 26, .2) + 30, y, la * (1 - span(t, tw + 1, tw + 1.5)), { size: 24, col: GOLD.lit }); } });
      K.ageStamp(ctx, t, 130, 850 - 30, { u: span(t, tSixty - .3, tSixty + .3), from: 60, to: 30, k: span(t, tThirty - .4, tLeft + .5), size: 150, label: 'AGE', col: ak > .5 ? GOLD.lit : P.cream });
      K.sayAll(ctx, t, [   // echoes in order: each leaves before the next rises (no two lines on top of each other)
        { a: tSixty - .6, b: t17 + .05, big: 'That morning', big2: [['at ', null], ['sixty', GOLDT]], size: 84, y: 300 },
        { a: tList - .3, b: t18 + .05, big: 'A list', big2: 'of losses', size: 84, y: 300 },
        { a: tThirty - .5, a2: tLeft - .2, b: s.b + .3, big: 'The person at 30', big2: [['never ', null], ['left', GOLDT]], size: 80, y: 300 },
      ]);
    } };

  // ================================================================ M4 · THE BOOK IN EVERY CELL (S.22–S.24)
  const t23 = r('S.23'), t24 = r('S.24'), t25 = r('S.25'), tPage = G('every page', t22, t22 + .1), tNew = G('brand new life', t23, t23 + 1.8), tOpen = G('open that book', t23, t23 + 2.8), tBegin2 = G('beginning', t23, t23 + 3.9);
  const tMach = G('machine', t24, t24 + .5), tWhere = G('where the page', t24, t24 + 1.5), tTurn = G('how far to turn', t24, t24 + 3.5);
  const RM = K.ROOM3, OPEN0 = K.OPEN3;
  const M4 = { id: 'S.22', pre: 0,
    // the leitbild's light is far brighter than the reading room: B comes up through a night veil that lifts with the pull (no luminance pop)
    out: { k: 'fn', lead: .7, dur: 1.9, fn: (ctx, u, dA, dB) => K.pullRound(ctx, u, [LEIT.hand[0], LEIT.hand[1], 80], dA, (c) => { dB(c); const v = .72 * (1 - sineIO(span(u, .25, 1))); if (v > 0) { c.fillStyle = rgba('#060a24', v); c.fillRect(-W, -H, W * 3, H * 3); } }, { from: [RM.cx, RM.cy, RM.r], fadeFrom: .5, fadeTo: .92 }) },
    draw(ctx, t, s) {
      K.night(ctx, t, { glow: [RM.bx, 520, 900, .4], col: '#3a4aa8', stars: 20, seed: 722 });
      K.roomCell(ctx, t, RM.cx, RM.cy, RM.r, {});
      // S.23 the leaves close, a new-life cell drifts in, the book opens from page one · S.24 the cyan disc turns the ribbon back
      const shut = sineIO(span(t, tNew - .9, tNew - .1)), fromOne = (i) => sineIO(span(t, tOpen - .2 + i * .12, tOpen + .4 + i * .12)), rb = sineIO(span(t, tTurn - .3, tTurn + 1.1));
      const open = (i) => (t < tNew - .1 ? lerp(OPEN0[i], 0, shut) : t < tMach - .4 ? fromOne(i) : lerp(fromOne(i), OPEN0[i], sineIO(span(t, tMach - .4, tMach + .6))));
      const bk = K.cellBook(ctx, t, RM.bx, RM.by, RM.bs, { open, text: 1, lit: .6 + .3 * span(t, tOpen, tBegin2), ribbon: { at: lerp(7.4, 5, rb), slip: t < tWhere ? .7 : 1 - rb } });
      const nl = span(t, tNew - 1.1, tNew - .1) * (1 - span(t, tBegin2 + .3, tBegin2 + 1)); if (nl > 0) { const k = sineIO(nl), x = lerp(1850, RM.bx - 150, k), y = lerp(260, RM.by - 160, k);
        halo(ctx, x, y, 120, .7 * nl, GOLD.base, GOLD.core); ctx.fillStyle = K.rad(ctx, x - 10, y - 10, 46, [[0, '#fff6dc'], [1, GOLD.lit]]); ctx.beginPath(); ctx.arc(x, y, 40, 0, 7); ctx.fill(); ctx.strokeStyle = rgba(GOLD.core, .8); ctx.lineWidth = 3; ctx.stroke(); }
      caps(ctx, 'ONLY A NEW LIFE · FROM THE BEGINNING', RM.bx, RM.by + 200, span(t, tBegin2 - .4, tBegin2 + .2) * (1 - span(t, tMach - .4, tMach)), { size: 20, col: GOLD.lit, align: 'center', spacing: .22 });
      const ma = span(t, tMach - .5, tMach + .2) * (1 - span(t, s.b - .8, s.b - .2)); if (ma > 0 && bk) { const p5 = bk.leaf(5), k = sineIO(span(t, tWhere - .4, tWhere + .6)); const x = lerp(1720, p5[0] + 40, k), y = lerp(260, p5[1] - 70, k);
        K.ai(ctx, x, y, 44, t, { a: ma, think: .6 }); if (rb > 0 && rb < 1) caps(ctx, '‹‹', x - 90, y + 8, 1, { size: 30, col: CY.lit }); }
      caps(ctx, 'EVERY PAGE · STILL THERE', RM.bx, RM.by + 200, span(t, tPage - .2, tPage + .4) * (1 - span(t, tNew - 1, tNew - .5)), { size: 20, col: GOLD.lit, align: 'center', spacing: .22 });
      caps(ctx, 'WHERE THE PAGE IS · HOW FAR TO TURN', RM.bx, RM.by + 200, span(t, tTurn - .3, tTurn + .3), { size: 20, col: CY.lit, align: 'center', spacing: .22 });
      K.sayAll(ctx, t, [   // echoes in order: each leaves before the next rises (no two lines on top of each other)
        { a: tPage - .3, b: t23 + .05, big: 'Every page', big2: [['still ', null], ['there', GOLDT]], size: 84, y: 300 },
        { a: tNew - .5, b: t24 + .05, big: 'Only a new life', big2: [['from page ', null], ['one', GOLDT]], size: 76, y: 300 },
        { a: tMach - .3, ca: tTurn, b: s.b + .3, big: 'A machine', big2: [['finds the ', null], ['page', GOLDT]], caps: 'AND HOW FAR TO TURN IT', size: 80, y: 300 },
      ]);
    } };

  // ================================================================ M5 · THE LEITBILD · KERNSATZ · CALL · END SCREEN (S.25–END)
  const t26 = r('S.26'), t27 = r('S.27'), t28 = r('S.28'), t29 = r('S.29'), t30 = r('S.30'), t31 = r('S.31'), t32 = r('S.32'), t33 = r('S.33');
  const tNever = G('never forgot', t25, t25 + .5), tYoung = G('be young', t25, t25 + 1.4), tPlace = G('lost its place', t26, t26 + .3), tShow = G('show it', t27, t27 + 2.3), tEvery = G('everyone', t28, t28 + 1.7), tFirst = G('first in line', t28, t28 + 3), tSuper = G('superintelligence', t28, t28 + 4.5), tChan = G('this channel', t28, t28 + 7);
  const tPart = G('part of that', t29, t29 + .5), tSub = G('subscribe', t30, t30), tMade = G('films like this', t31, t31 + .7), tSoon = G('soon', t32, t32 + 1), tPin = G('pinned comment', t33, t33 + 1);
  const turn = (t) => sineIO(span(t, tPart - 1.1, tPart + .7)) * (1 - sineIO(span(t, t31 + .2, t31 + 2.4)));   // S.29: towards us (camera in, light turns), relaxed before the course line
  const camM5 = (t) => ({ z: 1.12 - .12 * sineIO(span(t, tEvery - .8, tFirst + 1.2)) + .07 * turn(t) + .006 * Math.sin(t * .2), fx: LEIT.you[0] + 45, fy: 640 });
  const M5 = { id: 'S.25', pre: 0, out: { k: 'cut' },
    draw(ctx, t, s) {
      const kern = 1 - span(t, tEvery - .9, tEvery - .3), endK = span(t, END - .6, END + 1.2);
      K.leitbild(ctx, t, { cam: camM5(t), pulses: .25 + .75 * span(t, tShow - .8, tShow + .6) * (1 - .5 * endK), pulseDir: 1, touch: .45 + .4 * span(t, tShow - .4, tShow + .6) * (1 - .4 * endK), breath: 1,
        people: span(t, tEvery - .6, tFirst + 1.6), flood: .12 * span(t, tShow, tShow + 1) * (1 - endK),
        // S.29: the light of the button turns towards us – a warm spill runs from your hand down over the ground to the viewer, your near side lit
        after: (c) => { const k = turn(t); if (k <= 0) return; const [hx, hy] = LEIT.hand, [yx, yy, yh] = LEIT.you; c.save(); c.globalCompositeOperation = 'lighter';
          c.fillStyle = K.lin(c, 0, hy, 0, 1180, [[0, rgba(GOLD.lit, .2 * k)], [1, rgba(GOLD.base, 0)]]); c.beginPath(); c.moveTo(hx - 30, hy); c.lineTo(hx + 30, hy); c.lineTo(yx + 520, 1180); c.lineTo(yx - 520, 1180); c.closePath(); c.fill();
          c.fillStyle = K.rad(c, yx - 18, yy - yh * .55, yh * .7, [[0, rgba(GOLD.core, .3 * k)], [1, rgba(GOLD.base, 0)]]); c.fillRect(yx - yh, yy - yh * 1.3, yh * 2, yh * 1.5);
          c.fillStyle = K.rad(c, yx, yy + 20, 420, [[0, rgba(GOLD.lit, .22 * k)], [1, rgba(GOLD.base, 0)]]); c.fillRect(yx - 440, yy - 200, 880, 420); c.restore(); } });
      // the Kernsatz in the left sky (LEIT.sky), word by word, gold only by colour
      const line = (segs, y, t0, size) => { let x = 112; const ws = []; segs.forEach(([txt, col]) => txt.split(' ').filter(Boolean).forEach((w) => ws.push([w, col]))); ws.forEach(([w, col], i) => { const k = span(t, t0 + i * .16 - .1, t0 + i * .16 + .4) * kern; if (k > 0) K.maskLine(ctx, [[w, 0]], x, y, size, K.rise(k), { glow: false, col: col || P.cream }); x += K.measure(w + ' ', size, true); }); };
      line([['Your body never forgot', null]], 330, t25 - .1, 76); line([['how to be young.', null]], 416, tNever + .35, 76);
      line([['It only lost its ', null], ['place.', GOLDT]], 560, t26 - .05, 76);
      caps(ctx, 'SOMETHING IS LEARNING TO SHOW IT WHERE TO LOOK', 116, 650, span(t, tShow - .3, tShow + .4) * kern, { size: 20, col: GOLD.lit, spacing: .2 });
      // S.28 everyone · S.29 the question · S.30 SUBSCRIBE · S.31–S.33 the course line, small, at the bottom
      K.sayAll(ctx, t, [   // echoes in order: each leaves before the next rises (no two lines on top of each other)
        { a: tEvery - .3, ca: tFirst, b: tChan + 1.2, big: [['Everyone', GOLDT]], caps: 'NOT ONLY THE FIRST IN LINE', size: 88, y: 380 },
        { a: tPart - .4, b: t31 - .2, big: 'Would you like', big2: [['to be part of ', null], ['that', GOLDT]], size: 76, y: 380 },
      ]);
      const sb = span(t, tSub - .3, tSub + .2) * (1 - span(t, t31 + .4, t31 + 1)); if (sb > 0) { const x = 112, y = 530, w = 400, h = 90, e = back(sb); ctx.save(); ctx.globalAlpha *= sb; ctx.translate(x, y); ctx.scale(e, e);
        ctx.fillStyle = rgba('#070b2a', .7); ctx.beginPath(); ctx.roundRect(0, 0, w, h, 12); ctx.fill(); ctx.strokeStyle = GOLD.lit; ctx.lineWidth = 3; ctx.stroke(); caps(ctx, 'SUBSCRIBE', w / 2, h / 2 + 12, 1, { size: 32, col: GOLD.lit, align: 'center', spacing: .26 }); ctx.restore(); }
      const cl = span(t, tMade - .3, tMade + .3) * (1 - span(t, END - .8, END - .2));
      if (cl > 0) { caps(ctx, 'HOW FILMS LIKE THIS ARE MADE', 116, 752, cl, { size: 26, col: P.cream, spacing: .18 }); caps(ctx, '· SOON', 116 + K.capsW('HOW FILMS LIKE THIS ARE MADE', 26, .18) + 14, 752, span(t, tSoon - .3, tSoon + .2) * cl, { size: 26, col: GOLD.lit, spacing: .18 });
        caps(ctx, 'WAITLIST IN THE PINNED COMMENT', 116, 800, span(t, tPin - .4, tPin + .2) * cl, { size: 26, col: GOLD.lit, spacing: .2 }); }
    } };

  return [M1, M2, M3, M4, M5];
}
