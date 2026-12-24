// Film 117 · c15 · Builder B3 · CH 6 · the night returns: trust, Kaeberlein, nine readings of one body, a clock can be fooled · the verdict S.01–S.06
// rows 6.01–S.06 + C14 · ~13:37.4–15:41.2 (anchor on row ids / Tm.G(phrase) / the C14 slot only: the real C14 cut is 24.0 s, everything after it moves)
// Shots (4) + the clip C14 (clips117, real footage: portal in, pull out, no dissolve):
//   K1 (6.01–6.13) MR5 HARD CUT onto the one point of 5.51: it is a reading point, a ruler grows out of it and glides to the right:
//      TRUSTWORTHY? 6.02 small figures gather under the ruler and look up (hoping). 6.03 the old way: a study bar of 20 YEARS, five people on
//      it grow old (AGE tags roll 50 → 70): WAIT FOR PEOPLE TO GROW OLD. 6.04 WOW S1: a trusted reading drops onto the bar and it folds
//      like an accordion 20 YEARS → 2, the people stay young. 6.05 one figure steps out of the crowd (THE MOST STUBBORN CRITIC), the camera
//      pushes to him; 6.06 MATT KAEBERLEIN · AGING RESEARCHER; 6.07 SCIENCE ✓ · 6.08 SELLING IT BEFORE IT WORKS ✗ (ash); 6.09 mail-in kits
//      drop into a pile: ORDER ONLINE; 6.10 his word as a quote STATISTICALLY MEANINGLESS; 6.11 a pen underlines it; 6.12 he holds up a tube;
//      6.13 the sample splits into five envelopes to five test makers: SAME DAY · SAME BODY → PORTAL into the window of envelope 3 → C14 …
//   C14 (clips117) Kaeberlein full frame, lower third ORIGINAL FOOTAGE · MATT KAEBERLEIN · OPTISPAN PODCAST · 11 MARCH 2025 → PULL back
//      into the window of ONE envelope [760, 260, 400 × 225] …
//   K2 (6.14–6.19) … the envelope, one figure in its window: ONE BODY; 6.15 a calendar sheet ONE DAY; 6.16 WOW S1b: nine readings fall out of
//      the envelope onto a ruler 43 · 45 · 48 · 56 · 57 · 57 · 60 · 61 · 61, his age 53½ in cyan, a bracket ≈ 20 YEARS. 6.17 the kit's number
//      becomes a speech bubble RUMOR, a DIAGNOSIS box stays empty; 6.18 the kits slide aside: DEEPER THAN SLOPPY KITS; 6.19 a dashed chain
//      TEST → SOMETHING → HEALTH, "tracks" on each link → IRIS out of the HEALTH node …
//   K3 (6.20–6.25) … his card with a tick: HE'S RIGHT; 6.21 a hand pushes the marker of a ruler: A CLOCK CAN BE FOOLED; 6.22 a tablet makes the
//      marker jump young while the body outline beside it stays grey: NOT ONE PERSON HEALTHIER; 6.23 a crowd runs after the marker, away from
//      the person; 6.24 FALSE DREAM struck; 6.25 a fake number of today hits the glass over tomorrow's real one, a crack runs: POISONED TRUST
//      → the crack opens (fn carrier: the glass falls away in two halves) …
//   K4 (S.01–S.06) … THE VERDICT; S.02 two columns RIGHT ABOUT THE CLOCKS ✓ · WRONG ABOUT WHAT IT MEANS ✗; S.03 the ruler: NOT THE PROOF;
//      S.04 WOW S2: the ruler swings round and becomes a compass needle that points to the machines: A COMPASS; S.05 three proof pictures:
//      a road at night, a winter, a suitcase up: THE PROOF; S.06 a gold bar PROOF: a number jump bounces under it, a treatment must clear it
//      → IRIS out of the bar's light into the dawn of c16.
// IN : MR5 hard cut at T.MR(5) on (960, 540)   OUT: iris (flare) out of the PROOF bar's light into c16 S.07
// Wows: 6.04 (20 YEARS → 2), 6.16 (nine readings, one body), S.04 (the compass). R: none in this chunk.
import * as K from '../lib/f117_kit.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, back, caps, GOLD, AMBER, CY, ASH, DAWN, prng, halo, withCam, camPt, GOLDT } = K;

const NINE = [43, 45, 48, 56, 57, 57, 60, 61, 61];
// an envelope (front, flap lines, a window): (x, y) top-left, w; o.u drops in · o.win 0..1 light in the window · returns the window rect
function envelope(ctx, x, y, w, o = {}) {
  const u = clamp(o.u ?? 1), h = w * .62, win = [x + w * .14, y + h * .3, w * .72, w * .72 * 9 / 16 * .74];
  if (u <= 0) return win; ctx.save(); ctx.globalAlpha *= clamp(u * 2); ctx.translate(0, (1 - expoOut(u)) * 40);
  ctx.fillStyle = rgba('#03061a', .45); ctx.fillRect(x + 10, y + 14, w, h);
  ctx.fillStyle = K.lin(ctx, x, y, x + w, y + h, [[0, '#efe6d2'], [1, '#cdbf9e']]); ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = rgba('#8a7a5a', .55); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + w / 2, y + h * .42); ctx.lineTo(x + w, y); ctx.stroke();
  ctx.fillStyle = mixHex('#2a2f72', DAWN.low, clamp(o.win ?? 0) * .5); ctx.fillRect(...win); ctx.strokeStyle = rgba('#8a7a5a', .7); ctx.strokeRect(...win);
  if (o.label) caps(ctx, o.label, x + w / 2, y + h - 12, 1, { size: Math.round(w * .07), col: '#5a4a35', align: 'center', spacing: .16 });
  ctx.restore(); return win;
}
// a ruler (min..max) with an optional marker, drawn simply (the film's ruler look): returns X(v)
function rule(ctx, x, y, w, o = {}) {
  const min = o.min ?? 20, max = o.max ?? 90, step = o.step ?? 10, X = (v) => x + (v - min) / (max - min) * w, u = clamp(o.u ?? 1); if (u <= 0) return X;
  ctx.save(); ctx.globalAlpha *= o.a ?? 1; ctx.fillStyle = rgba('#8fa3e0', .5); ctx.beginPath(); ctx.roundRect(x, y - 5, w * expoOut(u), 10, 5); ctx.fill();
  for (let v = min; v <= max; v += step) { const xx = X(v); if (xx > x + w * expoOut(u)) break; ctx.fillStyle = rgba(P.cream, .6); ctx.fillRect(xx - 1.5, y - 17, 3, 34); if (o.nums !== false) caps(ctx, String(v), xx, y + 50, .85, { size: 24, col: '#c4cff6', align: 'center', spacing: .1 }); }
  ctx.restore(); return X;
}
const dot = (ctx, x, y, r, col, a = 1) => { if (a <= 0) return; ctx.fillStyle = rgba(col, a); ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); };

export default async function c15(Tm, R) {
  const r = (id) => R[id];
  const G = (ph, after, fb) => { try { const v = Tm.G(ph, 0, after); if (v - after < 9) return v; } catch {} if (process.env.GDBG) console.error('G miss', ph, after, fb); return fb; };   // a phrase found far after its row = a miss: use the fallback
  const MR5 = Tm.MR(5), CL = Tm.clip('C14') || { start: r('6.13') + 4.3, end: r('6.13') + 19.3 };

  // ================================================================ K1 · TRUST · THE OLD WAY · THE CRITIC · THE ENVELOPES (6.01–6.13)
  const t02 = r('6.02'), t03 = r('6.03'), t04 = r('6.04'), t05 = r('6.05'), t06 = r('6.06'), t07 = r('6.07'), t08 = r('6.08'), t09 = r('6.09'), t10 = r('6.10'), t11 = r('6.11'), t12 = r('6.12'), t13 = r('6.13');
  const tTrust = G('trustworthy', r('6.01'), r('6.01') + 1.2), tField = G('everyone', t02, t02), tOld = G('old way', t03, t03 + 1.9), tGrow = G('grow old', t03, t03 + 3.9);
  const tTwenty = G('twenty years', t04, t04 + 1.7), tTwo = G('into two', t04, t04 + 3.1), tCritic = G('stubborn critic', t05, t05 + 1.7), tName = G('kaeberlein', t06, t06 + .2);
  const tSci = G('science', t07, t07 + .8), tSell = G('selling', t08, t08 + .6), tOnline = G('order online', t09, t09 + 1.8), tStat = G('statistically', t10, t10 + .7);
  const tSay = G('say it', t11, t11 + .5), tTube = G('tested it', t12, t12 + .1), tSame = G('same day', t13, t13 + .2), tSent = G('sent', t13, t13 + 1), tMakers = G('test makers', t13, t13 + 2.6);
  const RX = (t) => 560 + 300 * sineIO(span(t, MR5 + .1, MR5 + 1.4)), RY = 540, RV = 48;   // the ruler's left end (so that 48 sits on the 5.51 point at first)
  const CRIT = [1330, 830, 262];   // the critic in the crowd (feet x, y, h)
  const crowdP = (() => { const rr = prng(601), out = []; for (let i = 0; i < 15; i++) { const x = 840 + i * 70 + rr() * 20, row = i % 2; out.push([x, 832 + row * 16, 196 + rr() * 34 + row * 8, rr()]); } return out; })();
  // critic: the push goes all the way to him (he stands big on the right, the crowd dims behind him), and the camera eases back out as the five envelopes fly
  const camK1 = (t) => { const k = sineIO(span(t, tCritic - .4, tName + .4)) * (1 - sineIO(span(t, tSent - .7, tSent + .9))); return { z: lerp(1, 1.6, k), cx: lerp(960, CRIT[0] + 60, k), cy: lerp(540, 700, k), sx: lerp(960, 1540, k), sy: 540 }; };
  const ENV = [0, 1, 2, 3, 4].map((i) => [846 + i * 206, 290 + (i % 2) * 80, 196]);   // the five envelopes (screen, after the camera push: drawn in screen space)
  const envWin = () => { const [x, y, w] = ENV[2], h = w * .62; return [x + w * .14, y + h * .3, w * .72, w * .72 * 9 / 16 * .74]; };
  const K1 = { id: '6.01', pre: (R2, T) => R2['6.01'] - T.MR(5),
    // the cream envelope would flood the frame as the camera dives through its window: a night veil settles over A as it grows (no luminance spike)
    out: { k: 'fn', lead: .6, dur: 1.4, fn: (ctx, u, dA, dB) => K.portal(ctx, u, envWin(), (c) => { dA(c); const v = .7 * sineIO(span(u, .15, .75)); if (v > 0) { c.fillStyle = rgba('#060a24', v); c.fillRect(-W, -H, W * 3, H * 3); } }, dB, { ease: sineIO, fadeTo: .3, radius: 6 }) },
    draw(ctx, t, s) {
      const c = camK1(t), rx = RX(t), old = span(t, tOld - .6, tOld + .2) * (1 - span(t, tCritic - .6, tCritic)), fold = back(span(t, tTwenty - .1, tTwo + .2)), crowdA = span(t, tField - .6, tField + 1) * (1 - span(t, tTube - .8, tTube));
      K.night(ctx, t, { dawn: .15, glow: [1200, 520, 1000, .32], stars: 70, seed: 601 });
      withCam(ctx, c, () => {
        // the ruler with one reading point (it was the point of 5.51)
        const ru = 1 - span(t, tOld - .8, tOld);   // the ruler leaves completely for the study bar (its numbers would sit under the age tags)
        const X = rule(ctx, rx, RY, 1000, { u: span(t, MR5, MR5 + 1.1), a: ru });
        halo(ctx, X(RV), RY, 130 * (1 + .08 * Math.sin(t * 2.2)), .55 * ru, GOLD.base, GOLD.core); dot(ctx, X(RV), RY, 18 * (1 + .06 * Math.sin(t * 3)), GOLD.lit, Math.max(ru, 1 - span(t, MR5, MR5 + .6)));
        caps(ctx, 'TRUSTWORTHY?', X(RV), RY - 66, span(t, tTrust - .2, tTrust + .3) * ru, { size: 36, col: GOLD.lit, align: 'center', spacing: .22 });
        // 6.02 the crowd gathers under it, looking up; the critic is one of them
        crowdP.forEach(([x, y, h, d], i) => { const k = span(crowdA, d * .5, d * .5 + .5); if (k <= 0) return; ctx.save(); ctx.globalAlpha *= k * (1 - old) * (1 - .62 * span(t, tCritic - .5, tCritic + .6)); K.person(ctx, x + (1 - expoOut(k)) * 30, y, h, { view: 'back', look: .9, light: -1, back: .4, rim: '#a9b8f0' }); ctx.restore(); });
        // 6.03 the old way: a study bar of 20 years, five people grow old on it · 6.04 WOW: it folds to 2 years
        if (old > 0) { ctx.save(); ctx.globalAlpha *= old; const bx = 800, by = 600, bw = lerp(720, 90, fold);
          ctx.fillStyle = rgba('#5a64b0', .7); ctx.beginPath(); ctx.roundRect(bx, by - 20, bw, 40, 20); ctx.fill();
          for (let y = 0; y <= 20; y += 2) { const xx = bx + y / 20 * bw; ctx.fillStyle = rgba(P.cream, .6); ctx.fillRect(xx - 1.5, by - 28, 3, 56); }
          const yr = Math.round(lerp(20, 2, clamp(fold))); caps(ctx, yr + ' YEARS', bx + bw + 30, by + 16, 1, { size: 46, col: fold > .5 ? GOLD.lit : P.cream, spacing: .14 });
          caps(ctx, 'STUDY', bx, by - 50, 1, { size: 22, col: '#c4cff6', spacing: .22 });
          const grow = sineIO(span(t, tOld, tGrow + .4)) * (1 - fold);
          for (let i = 0; i < 5; i++) { const px = bx + 70 + i * 150, age = Math.round(lerp(50, 70, grow) + 2 * fold);   // the people stay where they are: only the bar folds, their ages come back
            K.person(ctx, px, by + 248, 196, { view: 'side', dir: 1, light: -1, back: .4, rim: fold > .5 ? GOLD.lit : DAWN.sun, lean: .18 * grow });
            K.ageTag(ctx, px, by - 62, age, { u: span(t, tOld + i * .1, tOld + .4 + i * .1), size: 30, old: grow > .5 && fold < .5 }); }
          // the trusted reading drops onto the bar
          const dr = span(t, tTwenty - .7, tTwenty - .1); if (dr > 0 && fold < 1) dot(ctx, bx + bw / 2, lerp(RY - 120, by, sineIO(dr)), 17, GOLD.lit, 1);
          if (fold > 0) halo(ctx, bx + bw / 2, by, 220, .6 * Math.sin(Math.PI * clamp(fold)), GOLD.base, GOLD.core);
          ctx.restore(); }
        // 6.05 the critic steps out of the crowd (forward and lit)
        const cs = span(t, tCritic - .5, tCritic + .6); if (cs > 0 || crowdA > 0) { const k = sineIO(cs), cx = CRIT[0] + 40 * k, cy = CRIT[1] + 50 * k;
          ctx.save(); ctx.globalAlpha *= Math.max(cs, crowdA * (1 - old)); halo(ctx, cx, cy - 120, 240, .55 * k, ASH.base, '#ffffff');
          K.person(ctx, cx, cy, CRIT[2] * lerp(.75, 1, k), { view: k > .4 ? 'side' : 'back', dir: -1, light: 1, back: .3, rim: '#eef2ff', look: .1, armR: t > tTube - .3 ? [lerp(.2, 2.3, span(t, tTube - .3, tTube + .4)), 2.6] : undefined }); ctx.restore();
          if (t > tTube - .3) { const k2 = span(t, tTube - .3, tTube + .4) * (1 - span(t, tSent - .2, tSent + .3)); K.tube(ctx, t, cx - 70, cy - CRIT[2] * 1.12, 70, { u: k2, glow: .6 }); } }
      });
      // screen-space layer after the push: SCIENCE ✓ · SELLING ✗ · kits · quote · envelopes
      const lx = 880;
      const sc = span(t, tSci - .2, tSci + .3) * (1 - span(t, tOnline - 1.55, tOnline - 1.05)); if (sc > 0) {   // critic: the panel is gone before the kits fly in (no overlap)
        K.tick(ctx, lx + 20, 290, 64, sc); caps(ctx, 'THE SCIENCE', lx + 90, 306, sc, { size: 38, col: GOLD.lit, spacing: .18 });
        const se = span(t, tSell - .2, tSell + .3); K.cross(ctx, lx + 20, 400, 64, se); caps(ctx, 'SELLING IT', lx + 90, 398, se, { size: 38, col: ASH.lit, spacing: .18 }); caps(ctx, 'BEFORE IT WORKS', lx + 90, 446, se, { size: 38, col: ASH.lit, spacing: .18 }); }
      const ko = span(t, tOnline - 1, tOnline + .6) * (1 - span(t, tSent - .5, tSent)); if (ko > 0) { ctx.save(); ctx.globalAlpha *= ko;
        [[900, 500, -.08], [1120, 485, .05], [1010, 420, .1], [1240, 430, -.04], [1090, 360, .02]].forEach(([x, y, rot], i) => K.mailKit(ctx, x, y, 236, { u: span(t, tOnline - 1 + i * .15, tOnline - .4 + i * .15), rot, num: [38, 61, 47, 52, 44][i] }));
        caps(ctx, 'ORDER ONLINE', 1070, 610, span(t, tOnline, tOnline + .4), { size: 34, col: GOLD.lit, align: 'center', spacing: .22 }); ctx.restore(); }
      // 6.13 the sample splits into five envelopes to five test makers
      const ev = span(t, tSent - .4, tMakers + .3); if (ev > 0) { ENV.forEach(([x, y, w], i) => { const k = span(t, tSent - .4 + i * .18, tSent + .3 + i * .18), [tx, ty] = [1300, 560];   // they leave from his tube
          if (k <= 0) return; const e = expoOut(k); ctx.save(); ctx.translate(lerp(tx - x - w / 2, 0, e), lerp(ty - y, 0, e)); envelope(ctx, x, y, w, { u: k, label: 'TEST MAKER ' + 'ABCDE'[i], win: i === 2 ? span(t, s.b - 1, s.b) : 0 }); ctx.restore();
          if (k > .2 && k < 1) dot(ctx, lerp(tx, x + w / 2, e), lerp(ty, y + 40, e), 7, AMBER.lit, 1 - e); });
        caps(ctx, 'SAME DAY · SAME BODY', 1260, 580, span(t, tMakers - .4, tMakers + .2), { size: 34, col: GOLD.lit, align: 'center', spacing: .22 }); }
      const nu = span(t, tName - .3, tName + .5) * (1 - span(t, tOnline - .6, tOnline)); if (nu > 0) K.nameCard(ctx, 'Matt Kaeberlein', 'AGING RESEARCHER · OPTISPAN', 120, 340, nu, { size: 72 });
      const pen = span(t, tSay - .4, tSay + .6) * (1 - span(t, t12 + .1, t12 + .5)); if (pen > 0) { ctx.fillStyle = rgba(GOLD.lit, .9 * pen); ctx.fillRect(112, 410, 560 * sineIO(span(t, tSay - .4, tSay + .6)), 4); K.reachHand(ctx, 112 + 560 * sineIO(span(t, tSay - .4, tSay + .6)), 404, 110, -.6, { a: pen, pose: 'point' }); }
      K.sayAll(ctx, t, [   // echoes in order: each leaves before the next rises (no two lines on top of each other)
        { a: tTrust - .7, b: t02 + .05, big: 'The readings', big2: [['must be ', null], ['trustworthy', GOLDT]], size: 80, y: 300 },
        { a: tField - .2, b: t03 + .05, big: 'Everyone', big2: 'wants them to be', size: 80, y: 300 },
        { a: tOld - .4, ca: tGrow - .2, b: t04 + .05, big: 'The old way', caps: 'WAIT FOR PEOPLE TO GROW OLD', size: 84, y: 300 },
        { a: tTwenty - .5, a2: tTwo - .2, b: t05 + .05, big: '20 years', big2: [['into ', null], ['two', GOLDT]], caps: 'IF A READING CAN BE TRUSTED', size: 88, y: 300 },
        { a: tCritic - .5, b: tName - .4, big: 'The most', big2: 'stubborn critic', size: 80, y: 300 },
        { a: tStat - .3, b: t12 + .1, big: [['“Statistically', GOLDT]], big2: [['meaningless”', GOLDT]], caps: 'MATT KAEBERLEIN ON MAIL-IN AGE TESTS', size: 80, y: 300 },
        { a: tTube - .3, ca: tSame, b: s.b + .3, big: 'He tested it', big2: [['on ', null], ['himself', GOLDT]], caps: 'SAME DAY · SEVERAL TEST MAKERS', size: 80, y: 300 },
      ]);
    } };

  // ================================================================ K2 · ONE BODY · NINE READINGS · RUMOR · THE CHAIN (6.14–6.19)
  const t14 = r('6.14'), t15 = r('6.15'), t16 = r('6.16'), t17 = r('6.17'), t18 = r('6.18'), t19 = r('6.19'), t20 = r('6.20');
  const tBody = G('one body', t14, t14 + .1), tDay = G('one day', t15, t15 + .1), tSpread = G('spread', t16, t16 + .1), tAlmost = G('almost twenty', t16, t16 + .6);
  const tKit = G('mail-in kit', t17, t17 + 3.3), tRumor = G('rumor', t17, t17 + 5.3), tDiag = G('diagnosis', t17, t17 + 6.3), tDeep = G('deeper', t18, t18 + .8);
  const tMeas = G('measures something', t19, t19 + 1.6), tTr1 = G('only tracks', t19, t19 + 2.6), tElse = G('something else', t19, t19 + 3.3), tTr2 = G('only tracks your', t19, t19 + 4.8), tHealth = G('health', t19, t19 + 5.3);
  const EW = [760, 260, 400, 225];   // the window of the envelope C14 pulls back into
  const ER = { x: EW[0] - 400 * .14 / .72, w: 400 / .72 }; ER.y = EW[1] - ER.w * .62 * .3;   // the envelope round that window
  const RU = { x: 800, y: 690, w: 1000, min: 40, max: 65 }, XR = (v) => RU.x + (v - RU.min) / (RU.max - RU.min) * RU.w;
  const CH = [[900, 'TEST'], [1320, 'SOMETHING'], [1740, 'HEALTH']], CHY = 470, CHR = 78;
  const K2 = { id: '6.14', pre: 0,
    out: { k: 'iris', lead: .35, dur: 1.25, pushA: .5, flare: [CY.lit, CY.base], c: () => [CH[2][0], CHY, CHR] },
    draw(ctx, t, s) {
      const ea = 1 - span(t, tSpread + 1.2, tSpread + 2.2) * .0, nine = span(t, tSpread - .6, tAlmost + .6), off = sineIO(span(t, tDeep - .4, tDeep + .6));
      K.night(ctx, t, { dawn: .15, glow: [1260, 480, 1000, .3], stars: 70, seed: 614 });
      // the envelope with one figure in its window (C14 pulled back into it), it rises as the readings fall
      const er = sineIO(span(t, tSpread - .6, tSpread + .6)), dy = -118 * er, es = lerp(1, .6, er);
      ctx.save(); ctx.globalAlpha *= 1 - .6 * off - .4 * span(t, tMeas - .8, tMeas); ctx.translate(EW[0] + EW[2] / 2, EW[1] + EW[3] / 2 + dy); ctx.scale(es, es); ctx.translate(-(EW[0] + EW[2] / 2), -(EW[1] + EW[3] / 2));
      envelope(ctx, ER.x, ER.y, ER.w, { u: 1, win: .6, label: 'TEST MAKER C' });
      ctx.save(); ctx.beginPath(); ctx.rect(...EW); ctx.clip(); K.night(ctx, t, { dawn: .2, glow: [EW[0] + 200, EW[1] + 120, 260, .4], stars: 0, seed: 615 });
      K.person(ctx, EW[0] + 200, EW[1] + 236, 230, { view: 'side', dir: -1, light: 1, back: .3, rim: '#eef2ff' }); ctx.restore();
      ctx.restore();
      caps(ctx, 'ONE BODY', EW[0] + EW[2] / 2, EW[1] - 84 + dy * .5, span(t, tBody - .2, tBody + .3) * (1 - er), { size: 38, col: GOLD.lit, align: 'center', spacing: .24 });
      const cu = span(t, tDay - .4, tDay + .1) * (1 - span(t, tSpread + 1, tSpread + 1.6)); if (cu > 0) K.calSheet(ctx, 1610, 350, 220, { u: cu, word: 'ONE DAY', head: 'SAME', rot: .05 });
      // 6.16 WOW: nine readings fall onto the ruler · his age 53½ in cyan · the bracket ≈ 20 YEARS
      if (nine > 0) { ctx.save(); ctx.globalAlpha *= (1 - .75 * off) * (1 - span(t, tMeas - .9, tMeas - .1));   // the readings leave before the chain is drawn (no chain over a ghost ruler)
        rule(ctx, RU.x, RU.y, RU.w, { min: RU.min, max: RU.max, step: 5, u: span(t, tSpread - .6, tSpread) });
        const ra = span(t, tSpread - .3, tSpread + .2); if (ra > 0) { ctx.fillStyle = rgba(CY.lit, .9 * ra); ctx.fillRect(XR(53.5) - 2.5, RU.y - 196, 5, 226); caps(ctx, 'HIS AGE 53½', XR(53.5), RU.y - 212, ra, { size: 28, col: CY.lit, align: 'center', spacing: .16 }); }
        NINE.forEach((v, i) => { const k = span(t, tSpread - .2 + i * .17, tSpread + .35 + i * .17); if (k <= 0) return; const e = quartIO(k), x = lerp(EW[0] + EW[2] / 2, XR(v), e), y = lerp(EW[1] + 100 + dy, RU.y - (i % 3) * 0, e) - Math.sin(Math.PI * e) * 120;
          dot(ctx, x, y, 16, v < 53.5 ? GOLD.lit : ASH.lit, 1); if (k > .9) K.ageTag(ctx, x, RU.y - 34 - NINE.slice(0, i).filter((q) => v - q < 1.6).length * 46, v, { u: span(k, .9, 1), size: 28, old: v > 53.5 }); });   // close readings stack (56·57·57, 60·61·61): no tag covers another
        const bk = span(t, tAlmost - .2, tAlmost + .5); if (bk > 0) { const x0 = XR(43), x1 = lerp(XR(43), XR(61), expoOut(bk)), yb = RU.y + 76; ctx.strokeStyle = GOLD.lit; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x0, yb - 18); ctx.lineTo(x0, yb); ctx.lineTo(x1, yb); ctx.lineTo(x1, yb - 18); ctx.stroke();
          caps(ctx, '18 YEARS · ALMOST TWENTY', (XR(43) + XR(61)) / 2, yb + 46, span(bk, .5, 1), { size: 32, col: GOLD.lit, align: 'center', spacing: .2 }); }
        ctx.restore(); }
      // 6.17 the kit's number becomes a speech bubble RUMOR; a DIAGNOSIS box stays empty · 6.18 the kits slide aside
      const kk = span(t, tKit - .6, tKit) * (1 - off); if (kk > 0) { const kx = 1600 + 300 * off, ky = 250;
        K.mailKit(ctx, kx, ky + 140, 250, { u: kk, rot: -.04, num: 38 });
        const rb = span(t, tRumor - .3, tRumor + .3); if (rb > 0) { ctx.save(); ctx.globalAlpha *= rb; ctx.fillStyle = rgba('#e6ecff', .92); ctx.beginPath(); ctx.ellipse(kx - 10, ky - 74, 150 * back(rb), 64 * back(rb), 0, 0, 7); ctx.fill(); ctx.beginPath(); ctx.moveTo(kx - 36, ky - 18); ctx.lineTo(kx - 10, ky + 18); ctx.lineTo(kx + 14, ky - 18); ctx.fill();
          caps(ctx, 'RUMOR', kx - 10, ky - 62, 1, { size: 38, col: '#2a3474', align: 'center', spacing: .24 }); ctx.restore(); }
        const dg = span(t, tDiag - .3, tDiag + .3); if (dg > 0) { ctx.save(); ctx.globalAlpha *= dg; ctx.setLineDash([8, 8]); ctx.strokeStyle = rgba(P.cream, .6); ctx.lineWidth = 2; ctx.strokeRect(kx - 160, ky + 186, 320, 76); ctx.restore(); caps(ctx, 'DIAGNOSIS', kx, ky + 172, dg, { size: 24, col: '#c4cff6', align: 'center', spacing: .24 }); } }
      caps(ctx, 'DEEPER THAN SLOPPY KITS', 1310, 640, off * (1 - span(t, tMeas - .3, tMeas + .2)), { size: 32, col: GOLD.lit, align: 'center', spacing: .22 });
      // 6.19 the chain: TEST → tracks → SOMETHING → tracks → HEALTH (every link dashed)
      const cu2 = span(t, tMeas - .6, tMeas + .2); if (cu2 > 0) { CH.forEach(([x, lab], i) => { const k = span(t, [tMeas - .5, tElse - .4, tHealth - .4][i], [tMeas, tElse, tHealth][i] + .1); if (k <= 0) return;
          ctx.save(); ctx.globalAlpha *= k; ctx.fillStyle = rgba('#0a0f34', .7); ctx.beginPath(); ctx.arc(x, CHY, CHR, 0, 7); ctx.fill(); ctx.strokeStyle = i === 2 ? CY.lit : rgba(P.cream, .7); ctx.lineWidth = 4; ctx.stroke();
          caps(ctx, lab, x, CHY + CHR + 52, 1, { size: 30, col: i === 2 ? CY.lit : P.cream, align: 'center', spacing: .2 }); ctx.restore();
          if (i < 2) { const lk = span(t, [tTr1, tTr2][i] - .3, [tTr1, tTr2][i] + .4); if (lk > 0) { ctx.save(); ctx.setLineDash([10, 9]); ctx.strokeStyle = rgba(GOLD.lit, .85); ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(x + CHR + 6, CHY); ctx.lineTo(x + CHR + 6 + (CH[i + 1][0] - x - 2 * CHR - 12) * expoOut(lk), CHY); ctx.stroke(); ctx.restore();
            caps(ctx, 'TRACKS', (x + CH[i + 1][0]) / 2, CHY - 28, lk, { size: 24, col: GOLD.lit, align: 'center', spacing: .22 }); } } });
        K.organIcon(ctx, 'heart', CH[2][0], CHY, 76, { a: span(t, tHealth - .2, tHealth + .3), col: CY.lit }); }
      K.sayAll(ctx, t, [   // echoes in order: each leaves before the next rises (no two lines on top of each other)
        { a: tBody - .2, b: t15 + .05, big: [['One ', null], ['body', GOLDT]], size: 92, y: 300 },
        { a: tDay - .2, b: tSpread - .1, big: [['One ', null], ['day', GOLDT]], size: 92, y: 300 },
        { a: tSpread - .1, b: t17 + .05, big: 'A spread of', big2: [['almost ', null], ['20 years', GOLDT]], size: 84, y: 300 },
        { a: tKit - .5, ca: tDiag, b: t18 + .05, big: [['A ', null], ['rumor', GOLDT]], caps: 'NOT A DIAGNOSIS', size: 92, y: 300 },
        { a: tDeep - .3, b: t19 + .3, big: 'Deeper than', big2: 'sloppy kits', size: 80, y: 300 },
        { a: tMeas - .2, ca: tTr2, b: s.b + .3, big: 'Something', big2: [['that only ', null], ['tracks', GOLDT]], caps: 'SOMETHING THAT TRACKS YOUR HEALTH', size: 76, y: 300 },
      ]);
    } };

  // ================================================================ K3 · HE'S RIGHT · A CLOCK CAN BE FOOLED · POISONED TRUST (6.20–6.25)
  const t21 = r('6.21'), t22 = r('6.22'), t23 = r('6.23'), t24 = r('6.24'), t25 = r('6.25'), tS1 = r('S.01');
  const tRight = G("he's right", t20, t20 + .1), tFool = G('fooled', t21, t21 + 1.1), tDrug = G('drug', t22, t22 + .5), tYoung = G('read younger', t22, t22 + 1.8), tHealth2 = G('healthier', t22, t22 + 4);
  const tChase = G('chases', t23, t23 + .5), tLife = G('life behind', t23, t23 + 2), tDream = G('false dream', t24, t24 + 1.8), tFake = G('fake number', t24 + 2, t25 + .3), tPois = G('poison', t25, t25 + 2.1), tReal = G('real one', t25, t25 + 3.1);
  const R3 = { x: 820, y: 610, w: 820 }, X3 = (v) => R3.x + (v - 20) / 70 * R3.w, BODY3 = [1740, 820, 400];
  const mk3 = (t) => { const push = sineIO(span(t, tFool - .7, tFool + .3)) * 6, jump = back(span(t, tYoung - .3, tYoung + .4)) * 22; return 61 - push - jump - 8 * sineIO(span(t, tChase, tLife + 1)); };
  const crackFn = (ctx, u, dA, dB) => {   // the cracked glass falls away in two halves (along the crack) and the verdict lies behind it
    const e = quartIO(clamp(u)); dB(ctx);
    for (const sd of [-1, 1]) { ctx.save(); ctx.translate(sd * 900 * e, 260 * e * e); ctx.translate(960, 540); ctx.rotate(sd * .12 * e); ctx.translate(-960, -540); ctx.beginPath(); if (sd < 0) { ctx.moveTo(0, 0); ctx.lineTo(1300, 0); ctx.lineTo(1180, 540); ctx.lineTo(1260, 1080); ctx.lineTo(0, 1080); } else { ctx.moveTo(1300, 0); ctx.lineTo(W, 0); ctx.lineTo(W, H); ctx.lineTo(1260, 1080); ctx.lineTo(1180, 540); } ctx.closePath(); ctx.clip();   // the clip moves with its half (critic: before, each half showed a shifted copy of the whole glass)
      ctx.globalAlpha *= 1 - span(e, .6, 1); dA(ctx); ctx.restore(); }
  };
  const K3 = { id: '6.20', pre: 0,
    out: { k: 'fn', lead: .35, dur: 1.2, fn: crackFn },
    draw(ctx, t, s) {
      K.night(ctx, t, { dawn: .12, glow: [1260, 520, 1000, .3], stars: 70, seed: 620 });
      const main = 1 - span(t, tDream - .6, tDream - .1);
      // his card with a tick: HE'S RIGHT (top right)
      const ca = span(t, s.a - .1, s.a + .5) * (1 - span(t, t21 + .3, t21 + .9)); if (ca > 0) { K.nameCard(ctx, 'Matt Kaeberlein', 'AGING RESEARCHER · OPTISPAN', 1060, 360, ca, { size: 64 }); K.tick(ctx, 1640, 340, 60, span(t, tRight - .1, tRight + .4) * ca); caps(ctx, "HE'S RIGHT", 1640, 430, span(t, tRight + .1, tRight + .5) * ca, { size: 32, col: GOLD.lit, align: 'center', spacing: .22 }); }
      if (main > 0) { ctx.save(); ctx.globalAlpha *= main;
        const ru = span(t, t21 - .5, t21 + .2);
        if (ru > 0) { ctx.save(); ctx.globalAlpha *= ru; rule(ctx, R3.x, R3.y, R3.w, { min: 20, max: 90 }); const v = mk3(t), x = X3(v);
          dot(ctx, x, R3.y, 19, v < 50 ? GOLD.lit : ASH.lit, 1); caps(ctx, 'READING ' + Math.round(v), x, R3.y - 42, 1, { size: 28, col: P.cream, align: 'center', spacing: .16 });
          // 6.21 a hand pushes the marker
          const hp = span(t, tFool - 1, tFool - .6) * (1 - span(t, t22 - .3, t22)); if (hp > 0) K.reachHand(ctx, x + 18, R3.y - 4, 140, -Math.PI / 2, { a: hp, pose: 'point' });
          caps(ctx, 'A CLOCK CAN BE FOOLED', X3(55), R3.y + 112, span(t, tFool - .2, tFool + .3) * (1 - span(t, t22 - .2, t22 + .2)), { size: 32, col: GOLD.lit, align: 'center', spacing: .22 });
          // 6.22 a tablet makes it jump young; the body beside it stays grey
          const tb = span(t, tDrug - .4, tYoung - .2); if (tb > 0 && tb < 1) K.tablet(ctx, t, lerp(1700, x, sineIO(tb)), lerp(420, R3.y, sineIO(tb)), 36, { u: clamp(tb * 3) });
          const bo = span(t, tDrug - .2, tDrug + .5) * (1 - span(t, t24 - .4, t24)); if (bo > 0) { ctx.save(); ctx.globalAlpha *= bo; K.bodyMap(ctx, t, BODY3[0], BODY3[1] - 0, BODY3[2], { u: 1, col: rgba(ASH.lit, .7), fill: '#3a3c58' }); ctx.restore();
            caps(ctx, 'NOT ONE PERSON HEALTHIER', BODY3[0], BODY3[1] - BODY3[2] * 1.05, span(t, tHealth2 - .3, tHealth2 + .3) * (1 - span(t, tChase, tChase + .4)), { size: 26, col: ASH.lit, align: 'center', spacing: .2 }); }
          // 6.23 a crowd runs after the marker, away from the person
          const cr = span(t, tChase - .5, tChase + .2); if (cr > 0) for (let i = 0; i < 7; i++) { const k = span(t, tChase - .3 + i * .08, tLife + 1.2 + i * .08), px = lerp(1500 - i * 30, x + 60 + i * 52, sineIO(k));
            K.person(ctx, px, R3.y + 196, 176, { view: 'side', dir: -1, walk: k < 1 ? px / 22 : undefined, light: 1, back: .4, rim: '#a9b8f0', lean: .1 }); }
          ctx.restore(); }
        ctx.restore(); }
      // 6.24 FALSE DREAM struck · 6.25 a fake number hits the glass over tomorrow's real one: a crack, POISONED TRUST
      const fd = span(t, tDream - .4, tDream + .1) * (1 - span(t, tFake - 1, tFake - .55));   // FALSE DREAM has gone before the glass rises (no two layers) if (fd > 0) { K.big(ctx, 'FALSE DREAM', 1310, 560, 110, fd, { align: 'center', glow: false, col: P.cream }); K.strike(ctx, 990, 530, 640, span(t, tDream + .1, tDream + .5) * fd, { col: GOLD.lit, lw: 9, tilt: -.03 }); }
      const gl = span(t, tFake - .5, tFake); if (gl > 0) { ctx.save(); ctx.globalAlpha *= gl;
        ctx.fillStyle = rgba('#a9c2ff', .1); ctx.fillRect(980, 220, 640, 480); ctx.strokeStyle = rgba('#cfe0ff', .5); ctx.lineWidth = 3; ctx.strokeRect(980, 220, 640, 480);
        caps(ctx, 'TOMORROW', 1300, 296, 1, { size: 28, col: '#c4cff6', align: 'center', spacing: .24 }); K.big(ctx, 'the real number', 1300, 480, 80, 1, { align: 'center', glow: false, col: GOLDT });
        const hit = span(t, tPois - .4, tPois), [fx, fy] = [lerp(560, 1200, quartIO(hit)), lerp(760, 540, quartIO(hit))];
        if (hit < 1) { K.big(ctx, '29', fx, fy, 120, 1, { align: 'center', glow: false, col: ASH.lit }); caps(ctx, 'TODAY · SOLD', fx, fy + 50, 1, { size: 24, col: ASH.lit, align: 'center', spacing: .2 }); }
        const ck = span(t, tPois, tPois + .7); if (ck > 0) { ctx.strokeStyle = rgba('#eef2ff', .9); ctx.lineWidth = 3; const pts = [[1200, 540], [1280, 380], [1300, 220]], pts2 = [[1200, 540], [1180, 640], [1260, 700]], br = [[1200, 540], [1050, 500], [980, 520]];
          for (const ln of [pts, pts2, br]) { ctx.beginPath(); ctx.moveTo(...ln[0]); const n = ck * (ln.length - 1); for (let i = 1; i < ln.length; i++) { const f = clamp(n - (i - 1)); if (f <= 0) break; ctx.lineTo(lerp(ln[i - 1][0], ln[i][0], f), lerp(ln[i - 1][1], ln[i][1], f)); } ctx.stroke(); } }
        caps(ctx, 'POISONED TRUST', 1300, 770, span(t, tReal - .3, tReal + .3), { size: 36, col: GOLD.lit, align: 'center', spacing: .24 });
        ctx.restore(); }
      K.sayAll(ctx, t, [   // echoes in order: each leaves before the next rises (no two lines on top of each other)
        { a: tRight - .3, b: t21 + .05, big: "He's right", big2: 'about something', size: 84, y: 300 },
        { a: tFool - .8, b: t22 + .05, big: 'A clock', big2: [['can be ', null], ['fooled', GOLDT]], size: 84, y: 300 },
        { a: tDrug - .3, ca: tHealth2, b: t23 + .05, big: 'Younger reading', caps: 'NOT ONE PERSON HEALTHIER', size: 76, y: 300 },
        { a: tChase - .3, ca: tLife, b: t24 + .05, big: 'Chasing', big2: [['the ', null], ['reading', GOLDT]], caps: 'INSTEAD OF THE LIFE BEHIND IT', size: 80, y: 300 },
        { a: tDream - .3, b: t25 + .05, big: 'Not a', big2: 'false dream', size: 84, y: 300 },
        { a: tFake - .3, ca: tPois, b: s.b + .2, big: 'A fake number', big2: [['today', GOLDT]], caps: 'COULD POISON TRUST IN THE REAL ONE', size: 80, y: 300 },
      ]);
    } };

  // ================================================================ K4 · THE VERDICT · THE COMPASS · THE PROOF (S.01–S.06)
  const tS2 = r('S.02'), tS3 = r('S.03'), tS4 = r('S.04'), tS5 = r('S.05'), tS6 = r('S.06'), tS7 = r('S.07');
  const tVerd = G('verdict', tS1, tS1 + .6), tRightC = G('right about the clocks', tS2, tS2 + .6), tWrong = G('wrong about', tS2, tS2 + 2.5), tNever = G('never supposed', tS3, tS3 + .6), tProof = G('the proof', tS3, tS3 + 1.5);
  const tComp = G('compass', tS4, tS4 + .2), tSearch = G('where to search', tS4, tS4 + 1.8), tRoad = G('road', tS5, tS5 + .8), tWint = G('winter', tS5, tS5 + 2.5), tCase = G('suitcase', tS5, tS5 + 3.9);
  const tBar = G('clear that bar', tS6, tS6 + 1.2), tMove = G('move a number', tS6, tS6 + 2.8);
  const CMP = [1300, 500], BAR = { x: 980, y: 430, w: 700 };
  const K4 = { id: 'S.01', pre: 0,
    out: { k: 'iris', lead: .4, dur: 1.4, pushA: .4, flare: [DAWN.sun, GOLD.base], c: () => [BAR.x + BAR.w + 30, BAR.y, 40] },
    draw(ctx, t, s) {
      K.night(ctx, t, { dawn: lerp(.12, .45, span(t, tS5, tS7)), glow: [1300, 520, 1000, .32], stars: 60, seed: 701 });
      // S.02 two columns
      // S.01 the verdict: the divider drops in at once and two empty rings wait (dashed, turning slowly) for the tick and the cross
      const dv = span(t, s.a + .05, s.a + 1.1) * (1 - span(t, tNever - .5, tNever)); if (dv > 0) { const g = expoOut(dv); ctx.save(); ctx.globalAlpha *= clamp(dv * 2);
        ctx.fillStyle = rgba(P.cream, .35); ctx.fillRect(1300, 210, 4, 520 * g);
        const er = 1 - span(t, tRightC - .2, tRightC + .4); ctx.setLineDash([8, 10]); ctx.lineDashOffset = -t * 14; ctx.lineWidth = 3;
        [[1100, er], [1510, 1 - span(t, tWrong - .2, tWrong + .4)]].forEach(([x, k]) => { if (k <= 0) return; ctx.strokeStyle = rgba('#a9b2d8', .6 * k * g); ctx.beginPath(); ctx.arc(x, 360, 96 * g, 0, 7); ctx.stroke(); });
        ctx.restore(); }
      const cols = span(t, tRightC - .3, tRightC + .3) * (1 - span(t, tNever - .5, tNever)); if (cols > 0) { ctx.save(); ctx.globalAlpha *= cols;
        K.tick(ctx, 1100, 360, 110, span(t, tRightC, tRightC + .4)); caps(ctx, 'RIGHT ABOUT', 1100, 540, 1, { size: 34, col: GOLD.lit, align: 'center', spacing: .18 }); caps(ctx, 'THE CLOCKS', 1100, 590, 1, { size: 34, col: GOLD.lit, align: 'center', spacing: .18 });
        const wk = span(t, tWrong - .2, tWrong + .4); K.cross(ctx, 1510, 360, 110, wk); caps(ctx, 'WRONG ABOUT', 1510, 540, wk, { size: 34, col: ASH.lit, align: 'center', spacing: .18 }); caps(ctx, 'WHAT IT MEANS', 1510, 590, wk, { size: 34, col: ASH.lit, align: 'center', spacing: .18 });
        ctx.restore(); }
      // S.03 the ruler: NOT THE PROOF · S.04 WOW: it swings round and becomes a compass needle pointing to the machines
      const ra = span(t, tNever - .5, tNever + .1) * (1 - span(t, tRoad - .6, tRoad - .1)); if (ra > 0) { ctx.save(); ctx.globalAlpha *= ra;
        const sw = back(span(t, tComp - .5, tComp + .6)), ring = expoOut(span(t, tComp - .2, tComp + .6)), aim = -2.45 + .05 * Math.sin(t * 2.2) * ring, ang = lerp(0, aim, sw), len = lerp(900, 470, sw);
        if (ring > 0) { ctx.strokeStyle = rgba(GOLD.lit, .6 * ring); ctx.lineWidth = 3; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(CMP[0], CMP[1], 266 * ring, 0, 7); ctx.stroke(); for (let i = 0; i < 16; i++) { const q = i / 16 * Math.PI * 2; ctx.fillStyle = rgba(P.cream, .6 * ring); ctx.fillRect(CMP[0] + Math.cos(q) * 248 - 3, CMP[1] + Math.sin(q) * 248 - 3, 6, 6); } }
        ctx.save(); ctx.translate(CMP[0], CMP[1]); ctx.rotate(ang);
        // the ruler body → the needle (tapers with sw)
        ctx.fillStyle = mixHex('#8fa3e0', GOLD.lit, sw); ctx.beginPath(); ctx.moveTo(-len / 2, -6); ctx.lineTo(len / 2, -6 * (1 - sw)); ctx.lineTo(len / 2 + 30 * sw, 0); ctx.lineTo(len / 2, 6 * (1 - sw)); ctx.lineTo(-len / 2, 6); ctx.lineTo(-len / 2 - 0, 0); ctx.closePath(); ctx.fill();
        if (sw > .02) { ctx.fillStyle = GOLD.lit; ctx.beginPath(); ctx.moveTo(len / 2 + 40, 0); ctx.lineTo(0, -20 * sw); ctx.lineTo(-len / 2, 0); ctx.lineTo(0, 20 * sw); ctx.closePath(); ctx.fill(); }
        for (let v = 0; v <= 7; v++) { const xx = -len / 2 + v / 7 * len; ctx.fillStyle = rgba(P.cream, .5 * (1 - sw)); ctx.fillRect(xx - 1.5, -17, 3, 34); }
        ctx.restore(); dot(ctx, CMP[0], CMP[1], 16, GOLD.core, 1);
        K.stamp(ctx, 'NOT THE PROOF', CMP[0], CMP[1] + 130, span(t, tProof - .2, tProof + .3) * (1 - span(t, tComp - .6, tComp - .2)), { size: 44, rot: -.05, col: GOLD.lit });
        // the machines where it points (upper left of the ring)
        const ma = span(t, tSearch - .7, tSearch); if (ma > 0) [[CMP[0] + Math.cos(aim) * 420, CMP[1] + Math.sin(aim) * 420, 54], [CMP[0] + Math.cos(aim + .3) * 440, CMP[1] + Math.sin(aim + .3) * 440, 38]].forEach(([x, y, rr], k) => K.ai(ctx, x, y, rr, t + k, { a: ma, think: .5 }));
        caps(ctx, 'A COMPASS', CMP[0], CMP[1] + 318, span(t, tComp, tComp + .5), { size: 34, col: GOLD.lit, align: 'center', spacing: .24 });
        ctx.restore(); }
      // S.05 three proof pictures
      const pa = span(t, tRoad - .6, tRoad) * (1 - span(t, tBar - .9, tBar - .3)); if (pa > 0) { ctx.save(); ctx.globalAlpha *= pa;
        const cards = [[800, tRoad, 'A ROAD AT NIGHT'], [1140, tWint, 'A WINTER'], [1480, tCase, 'A SUITCASE, UP']];
        cards.forEach(([x, tw, lab], i) => { const k = span(t, tw - .4, tw + .2); if (k <= 0) return; const y = 200 + (1 - expoOut(k)) * 40, w = 310, h = 430;
          ctx.save(); ctx.globalAlpha *= clamp(k * 2); ctx.fillStyle = rgba('#03061a', .5); ctx.fillRect(x + 10, y + 12, w, h); ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
          if (i === 0) { ctx.fillStyle = '#0c1036'; ctx.fillRect(x, y, w, h); ctx.fillStyle = '#1d2260'; ctx.beginPath(); ctx.moveTo(x + w * .44, y + h * .45); ctx.lineTo(x + w * .56, y + h * .45); ctx.lineTo(x + w, y + h); ctx.lineTo(x, y + h); ctx.closePath(); ctx.fill(); ctx.fillStyle = rgba(GOLD.lit, .8); for (let d = 0; d < 5; d++) { const f = (d + (t * .8) % 1) / 5; ctx.fillRect(x + w / 2 - 2 - f * 6, y + h * .45 + f * f * h * .55, 4 + f * 10, 3 + f * 8); } halo(ctx, x + w / 2, y + h * .45, 60, .5, AMBER.base, AMBER.core); }
          else if (i === 1) { ctx.fillStyle = '#1d2260'; ctx.fillRect(x, y, w, h); ctx.fillStyle = '#cfd6f2'; ctx.fillRect(x, y + h * .72, w, h * .28); ctx.fillStyle = '#25296c'; ctx.fillRect(x + w * .3, y + h * .3, w * .4, h * .42); ctx.fillStyle = AMBER.lit; ctx.fillRect(x + w * .44, y + h * .48, w * .12, h * .24); K.snow(ctx, t, [x, y, w, h], 30, { seed: 77 }); }
          else { ctx.fillStyle = '#262b70'; ctx.fillRect(x, y, w, h); ctx.fillStyle = '#30357a'; ctx.fillRect(x, y + h * .12, w, h * .34); ctx.fillStyle = '#0d113e'; ctx.fillRect(x + w * .3, y + h * .16, w * .4, h * .3); K.suitcase(ctx, x + w / 2, y + h * .3, 96, { fill: ['#e2cfa6', '#9a7f58'] }); K.du(ctx, x + w * .5, y + h * 1.02, 240, { view: 'side', dir: 1, hood: false, armR: [2.7, 3.0], armL: [2.6, 2.95], light: 1, back: .5 }); }
          ctx.restore(); ctx.strokeStyle = rgba(GOLD.lit, .7); ctx.lineWidth = 3; ctx.strokeRect(x, y, w, h); caps(ctx, lab, x + w / 2, y + h + 46, 1, { size: 26, col: GOLD.lit, align: 'center', spacing: .2 }); ctx.restore(); });
        caps(ctx, 'THE PROOF', 1295, 790, span(t, tCase, tCase + .4), { size: 36, col: GOLD.lit, align: 'center', spacing: .26 });
        ctx.restore(); }
      // S.06 the bar PROOF: a number jump bounces under it
      const ba = span(t, tBar - .7, tBar - .1); if (ba > 0) { const bw = BAR.w * expoOut(ba);
        halo(ctx, BAR.x + bw, BAR.y, 200, .5 * ba, GOLD.base, GOLD.core); ctx.fillStyle = GOLD.lit; ctx.beginPath(); ctx.roundRect(BAR.x, BAR.y - 11, bw, 22, 11); ctx.fill();
        caps(ctx, 'PROOF', BAR.x, BAR.y - 40, ba, { size: 38, col: GOLD.lit, spacing: .24 }); caps(ctx, 'LIVES THAT GO BETTER', BAR.x + BAR.w, BAR.y - 40, span(ba, .5, 1), { size: 26, col: '#c4cff6', align: 'right', spacing: .22 });
        const nj = span(t, tMove - .9, tMove + .8); if (nj > 0) { const hop = Math.abs(Math.sin(nj * Math.PI * 2)) * (1 - nj * .4), x = 1240 + nj * 120, y = 760 - hop * 260;
          K.big(ctx, '-10', x, Math.max(y, BAR.y + 90), 90, 1, { align: 'center', glow: false, col: ASH.lit }); caps(ctx, 'JUST A NUMBER', x, 815, span(nj, .1, .4), { size: 26, col: ASH.lit, align: 'center', spacing: .2 }); } }
      K.sayAll(ctx, t, [   // echoes in order: each leaves before the next rises (no two lines on top of each other)
        { a: tVerd - .5, b: tS2 + .05, big: [['The ', null], ['verdict', GOLDT]], size: 96, y: 330 },
        { a: tRightC - .3, ca: tWrong, b: tS3 + .05, big: 'The skeptics', caps: 'RIGHT ABOUT THE CLOCKS · WRONG ABOUT WHAT IT MEANS', capsSize: 20, size: 84, y: 300 },
        { a: tNever - .3, b: tS4 + .05, big: 'Never', big2: [['the ', null], ['proof', GOLDT]], size: 88, y: 300 },
        { a: tComp - .4, ca: tSearch, b: tS5 + .05, big: [['A ', null], ['compass', GOLDT]], caps: 'IT TELLS THE MACHINES WHERE TO SEARCH', size: 92, y: 300 },
        { a: tRoad - .4, b: tS6 + .05, big: 'The proof', big2: [['is a ', null], ['life', GOLDT]], size: 84, y: 300 },
        { a: tBar - .6, ca: tMove, b: s.b + .3, big: 'Clear that bar', caps: 'NOT JUST MOVE A NUMBER', size: 80, y: 300 },
      ]);
    } };

  return [K1, K2, K3, K4];
}
