// Film 117 · c12 · Builder B3 · CH 5 · dawn: the body map, the targets in line (eye, skin, the cut), the thymus fills back, winter
// rows 5.01–5.20 · ~10:12.4 (MR4) – 11:27.3 (anchors are row ids / s.w(phrase) only; the hard cut lands on T.MR(4))
// STATUS (B3, 24.12.): built. Chapter world 5 = dawn (K.night dawn .5–.9, warm horizon).
//   A  5.01–5.04  MR4 HARD CUT: the mirror oval of 4.39 stays exactly where it was (BATH.mirror, zoom 1.05 → 1), only the room is gone: in the
//                 oval stands the body outline (K.bodyMap 1180/710/600). The blood test unrolls on the right (the same printout as ch. 2) and its
//                 eleven rows fly as points onto their organs: THE MAP · 5.02 the organ furthest ahead (kidneys 71) glows, a gold reticle
//                 closes on it: A TREATMENT AIMS HERE · 5.03 R: MONTHS LATER, the same row's marker slides back 71 → 62 (ghost + ‹‹) ·
//                 5.04 the printout folds into the glass, the bathroom lights up round the oval at dawn: the map lives in the mirror.
//        carrier: PORTAL into the mirror glass (rounded) → the targets stand IN LINE behind the glass
//   B  5.05–5.09  one dawn world, a gold queue line with numbered stops, the camera trucks along it (camPath, dips in depth on each truck):
//                 1 the EYE (flat almond, the iris relights after "therapy"), stamp 2026, three small first people step up, a small ruler whose
//                 marker eases the right way (EARLY READINGS) · 2 SKIN: the dish of the hook with skin cells, ‹‹ 30 YEARS · 5.07 a cosmetics jar
//                 is struck through: NOT VANITY · 3 the CUT (note 1): your hand, the cut closes in days (R, DAY 1 → 4), a child tips off a bike
//                 and stands up · 5.09 the camera glides up from the hand to the chest of a tall body at the end of the line.
//        carrier: PORTAL into the chest (factor 2: C1 is the same body, twice as close)
//   C1 5.10–5.14  the chest close, the breastbone over the gland: THE THYMUS · immune cells pass through and light up · a size bar shrinks from
//                 20 to 60 · BY 60: the gold drains, pale fat · note 2 (the cold) hangs itself on the thymus · a gold "?" tips: MAY NOT BE PERMANENT
//        carrier: PULL back: the chest shrinks into the middle scan of nine
//   C2 5.15–5.18  nine scans over nine men (TRIIM, aged 51–65), a gold 1-YEAR strip with three tablets · 5.16 WOW 5a, R: on most scans the fat
//                 gives way, gold fills back (7 of 9, staggered, ‹‹) · 5.17 the comparison group is a row of empty dashed outlines · 5.18 the
//                 camera pushes into the middle scan, it keeps filling.
//        carrier: IRIS out of the filled gold thymus → the warm light of your front door
//   D  5.19–5.20  your door opens onto a snowy street at sunrise, you step out and walk, your breath clears: WINTER COMES · YOU STAY WELL
// OUT: PORTAL into your coat sleeve (your upper arm) → 5.21 muscle fibres fill the frame (c13)
import * as K from '../lib/f117_kit.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, back, big, caps, GOLD, AMBER, CY, ASH, DAWN, BATH, prng, halo, withCam, camPt, camPath, GOLDT } = K;

const [MX, MY, MRX, MRY] = BATH.mirror;
const BODY = [1180, 710, 600];
const RD = K.READING60.map(([organ, v]) => ({ organ, v }));   // the illustrative reading of one 60-year-old (ch. 2)
const KI = RD.findIndex((r) => r.organ === 'kidney');          // the row furthest ahead (71)
const PR = { x: 1440, y: 130, w: 450 };   // critic c12–c16: larger printout (TV legibility)

// the mirror oval without the room (the rhyme of MR4): gold frame + dark glass
function oval(ctx, a = 1, glass = 1) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = rgba('#05081e', .45); ctx.beginPath(); ctx.ellipse(MX + 10, MY + 16, MRX + 16, MRY + 16, 0, 0, 7); ctx.fill();
  ctx.fillStyle = K.lin(ctx, MX - MRX, MY - MRY, MX + MRX, MY + MRY, [[0, GOLD.shade], [.5, GOLD.deep], [1, GOLD.shade]]); ctx.beginPath(); ctx.ellipse(MX, MY, MRX + 14, MRY + 14, 0, 0, 7); ctx.fill();
  ctx.globalAlpha *= glass; ctx.fillStyle = K.lin(ctx, MX, MY - MRY, MX, MY + MRY, [[0, mixHex(K.ROOM.glass, '#2a3474', .6)], [1, K.ROOM.glass]]); ctx.beginPath(); ctx.ellipse(MX, MY, MRX, MRY, 0, 0, 7); ctx.fill();
  ctx.restore();
}
// the gold reticle (a treatment aims here): four ticks round a ring
function reticle(ctx, x, y, r, a, t) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = GOLD.lit; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.stroke();
  ctx.lineWidth = 4; for (let i = 0; i < 4; i++) { const q = i * Math.PI / 2 + .15 * Math.sin(t * .8); ctx.beginPath(); ctx.moveTo(x + Math.cos(q) * r * .72, y + Math.sin(q) * r * .72); ctx.lineTo(x + Math.cos(q) * r * 1.28, y + Math.sin(q) * r * 1.28); ctx.stroke(); }
  ctx.restore();
}
// a flat eye (almond, no face): o.u draws in, o.lit 0..1 the iris relights
function eye(ctx, t, x, y, rx, o = {}) {
  const u = clamp(o.u ?? 1); if (u <= 0) return; const ry = rx * .5 * expoOut(u), lit = clamp(o.lit ?? 0);
  const p = new K.Path2D(); p.moveTo(x - rx, y); p.quadraticCurveTo(x, y - ry * 2, x + rx, y); p.quadraticCurveTo(x, y + ry * 2, x - rx, y); p.closePath();
  ctx.save(); ctx.globalAlpha *= clamp(u * 2);
  halo(ctx, x, y, rx * 1.4, .25 + .35 * lit, AMBER.base, GOLD.core);
  ctx.fillStyle = K.lin(ctx, x, y - ry, x, y + ry, [[0, '#e9e2d2'], [1, '#bdb3a0']]); ctx.fill(p);
  ctx.save(); ctx.clip(p);
  const ir = rx * .38, ix = x + 6 * Math.sin(t * .4);
  ctx.fillStyle = K.rad(ctx, ix - ir * .2, y - ir * .2, ir * 1.1, [[0, mixHex(ASH.base, GOLD.lit, lit)], [.6, mixHex(ASH.shade, AMBER.base, lit)], [1, mixHex(ASH.deep, AMBER.shade, lit)]]); ctx.beginPath(); ctx.arc(ix, y, ir, 0, 7); ctx.fill();
  ctx.strokeStyle = rgba(mixHex('#6a6a70', GOLD.core, lit), .5); ctx.lineWidth = 2; for (let i = 0; i < 18; i++) { const q = i / 18 * Math.PI * 2; ctx.beginPath(); ctx.moveTo(ix + Math.cos(q) * ir * .45, y + Math.sin(q) * ir * .45); ctx.lineTo(ix + Math.cos(q) * ir * .92, y + Math.sin(q) * ir * .92); ctx.stroke(); }
  ctx.fillStyle = '#0a0d26'; ctx.beginPath(); ctx.arc(ix, y, ir * .42, 0, 7); ctx.fill();
  ctx.fillStyle = rgba('#ffffff', .7); ctx.beginPath(); ctx.arc(ix - ir * .3, y - ir * .32, ir * .13, 0, 7); ctx.fill();
  ctx.fillStyle = rgba('#05081e', .25); ctx.fillRect(x - rx, y - ry, rx * 2, ry * .5);   // the lid's shadow
  ctx.restore();
  ctx.strokeStyle = GOLD.shade; ctx.lineWidth = 5; ctx.stroke(p);
  ctx.restore();
}
// a cosmetics jar (5.07)
function jar(ctx, x, y, s, u) {
  if (u <= 0) return; ctx.save(); ctx.globalAlpha *= clamp(u * 2); ctx.translate(x, y + (1 - expoOut(u)) * 30);
  ctx.fillStyle = rgba('#03061a', .4); ctx.beginPath(); ctx.ellipse(8, 6, s * .62, s * .12, 0, 0, 7); ctx.fill();
  ctx.fillStyle = K.lin(ctx, -s * .55, 0, s * .55, 0, [[0, '#b9a3c9'], [.5, '#e8dcef'], [1, '#9c86ae']]); ctx.beginPath(); ctx.roundRect(-s * .55, -s * .6, s * 1.1, s * .6, s * .1); ctx.fill();
  ctx.fillStyle = K.lin(ctx, -s * .58, 0, s * .58, 0, [[0, GOLD.shade], [.5, GOLD.lit], [1, GOLD.shade]]); ctx.beginPath(); ctx.roundRect(-s * .58, -s * .86, s * 1.16, s * .3, s * .08); ctx.fill();
  K.T(ctx, 'ANTI-AGE', 0, -s * .24, { size: s * .17, weight: 700, col: '#5a4a6a', align: 'center', spacing: .12 });
  ctx.restore();
}
// a child's bike + the child: tips over and gets up (k 0..1)
function bikeKid(ctx, t, x, y, s, k, a) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a;
  const tip = Math.sin(Math.PI * clamp(k * 1.4)) * (k < .7 ? 1 : 0), up = span(k, .6, 1);
  ctx.save(); ctx.translate(x, y); ctx.rotate(-.9 * sineIO(clamp(k * 2.2)) * (1 - span(k, .7, 1) * 0));
  ctx.strokeStyle = rgba('#a9b8f0', .8); ctx.lineWidth = s * .03; for (const dx of [-.32, .32]) { ctx.beginPath(); ctx.arc(dx * s, -s * .18, s * .17, 0, 7); ctx.stroke(); }
  ctx.strokeStyle = GOLD.shade; ctx.lineWidth = s * .04; ctx.beginPath(); ctx.moveTo(-s * .32, -s * .18); ctx.lineTo(-s * .05, -s * .42); ctx.lineTo(s * .22, -s * .42); ctx.lineTo(s * .32, -s * .18); ctx.moveTo(-s * .05, -s * .42); ctx.lineTo(s * .02, -s * .18); ctx.lineTo(s * .32, -s * .18); ctx.moveTo(s * .22, -s * .42); ctx.lineTo(s * .18, -s * .55); ctx.stroke();
  ctx.restore();
  // the child: on the bike (tilting with it), then on the ground, then standing up beside it
  const cx = x + lerp(0, s * .7, up), cy = y;
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(lerp(-.7 * tip, 0, up)); K.person(ctx, 0, 0, s * .62 * lerp(.8, 1, up), { view: 'side', dir: -1, light: -1, back: .4, rim: DAWN.sun, pose: up > .5 ? 'stand' : 'sit' }); ctx.restore();
  ctx.restore();
}

export default async function c12(Tm, R) {
  const r = (id) => R[id];
  const G = (ph, after, fb) => { try { const v = Tm.G(ph, 0, after); if (v - after < 9) return v; } catch {} if (process.env.GDBG) console.error('G miss', ph, after, fb); return fb; };   // a phrase found far after its row = a miss: use the fallback
  const MR4 = Tm.MR(4);

  // ================================================================ A · THE MAP (5.01–5.04)
  const tBlood = G('blood', r('5.01') - .2, r('5.01') + 1.1), tFur = G('furthest', r('5.02'), r('5.02') + 1.2), tTreat = G('treatment', r('5.02'), r('5.02') + 2.6);
  const tLater = G('months later', r('5.03'), r('5.03') + 1), tWorked = G('worked', r('5.03'), r('5.03') + 2.6), tTarget = G('likely target', r('5.04'), r('5.04') + .6), tBath = G('bathroom', r('5.04'), r('5.04') + 2.2);
  const zA = (t) => 1.05 - .05 * (1 - (1 - span(t, MR4, r('5.02'))) ** 2) + .025 * sineIO(span(t, r('5.02'), r('5.04'))) - .025 * sineIO(span(t, r('5.04') + .3, r('5.05') + .2));
  const rowsAt = (t) => RD.map((q, i) => (i === KI ? { ...q, v: lerp(71, 62, quartIO(span(t, tLater + .1, tLater + 1.7))), ghost: t > tLater + .1 ? 71 : undefined } : q));
  // the map in the glass (also drawn inside the bathroom's mirror at 5.04)
  const mapIn = (ctx, t) => {
    const fly = (i) => sineIO(span(t, tBlood - .45 + i * .07, tBlood + .55 + i * .07));
    const pts = {}, old = {}; RD.forEach((q, i) => { const f = fly(i), v = i === KI ? rowsAt(t)[i].v : q.v; if (f >= 1) { if (v > 60.5) old[q.organ] = 1; else pts[q.organ] = .8; } });
    const bu = span(t, MR4 - .1, MR4 + 1.3);
    const kg = span(t, tFur - .2, tFur + .5) * (1 - .7 * span(t, tLater + .8, tLater + 1.8));
    const bm = K.bodyMap(ctx, t, ...BODY, { u: bu, points: pts, old, col: rgba('#c4cff6', .75), fill: '#2d3d92' });
    // a slow scan line runs down the outline before the blood arrives (the map is being read): living motion through the hold after MR4
    const sc = span(t, MR4 + .2, tBlood + .2); if (sc > 0 && sc < 1) { const yy = lerp(MY - MRY - 20, MY + MRY + 20, sineIO(sc)), sa = Math.sin(Math.PI * sc);
      ctx.save(); ctx.globalAlpha *= .55 * sa; ctx.fillStyle = K.lin(ctx, 0, yy - 60, 0, yy + 6, [[0, rgba(GOLD.lit, 0)], [.9, rgba(GOLD.lit, .35)], [1, rgba(GOLD.core, .9)]]); ctx.fillRect(MX - MRX, yy - 60, MRX * 2, 64); ctx.restore(); }
    if (kg > 0) { const [kx, ky] = bm.at('kidney'); halo(ctx, kx, ky, 70, .55 * kg * (.8 + .2 * Math.sin(t * 5)), ASH.lit, '#ffffff'); }
    return bm;
  };
  const A = { id: '5.01', pre: (R2, T) => R2['5.01'] - T.MR(4),
    out: { k: 'portal', lead: .55, dur: 1.25, ease: sineIO, radius: 230, fadeTo: .25, win: [MX - MRX, MY - MRY, MRX * 2, MRY * 2] },
    draw(ctx, t, s) {
      const bath = sineIO(span(t, tBath - 1.1, tBath + .5)), fold = sineIO(span(t, tTarget - .2, tTarget + 1.1));
      ctx.save(); K.zoomAt(ctx, zA(t), MX, MY);
      if (bath < 1) {
        K.night(ctx, t, { dawn: .5, glow: [MX, MY + 80, 900, .4], stars: 36, seed: 501, horizon: 900 });
        K.dust(ctx, 501, 70, MX, MY, 760, 400, t, .6);
        oval(ctx, 1, 1);
        ctx.save(); ctx.beginPath(); ctx.ellipse(MX, MY, MRX, MRY, 0, 0, 7); ctx.clip(); mapIn(ctx, t); ctx.restore();
        ctx.strokeStyle = rgba(GOLD.lit, .5); ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(MX, MY, MRX + 14, MRY + 14, 0, Math.PI * 1.1, Math.PI * 1.7); ctx.stroke();
      }
      if (bath > 0) { ctx.save(); ctx.globalAlpha *= bath; const nu = (k) => span(t, tBath + .1 + k * .25, tBath + .6 + k * .25);
        K.bathroom(ctx, t, { dawn: .85, lamp: .8, you: 0, reflect: 0, inMirror: (c) => { K.night(c, t, { dawn: .5, glow: [MX, MY + 80, 900, .4], stars: 0, seed: 501 }); mapIn(c, t); },
          notes: { cut: { u: nu(0) }, cold: { u: nu(1) }, case: { u: nu(2) } } }); ctx.restore(); }
      // the blood test on the right: unrolls on "blood", its rows fly to the organs; 5.04 it folds into the glass
      if (fold < 1) {
        ctx.save(); ctx.globalAlpha *= 1 - span(fold, .6, 1); const fx = lerp(PR.x + PR.w / 2, MX, fold), fy = lerp(PR.y + 260, MY, fold), fz = lerp(1, .12, fold);
        ctx.translate(fx, fy); ctx.scale(fz, fz); ctx.translate(-(PR.x + PR.w / 2), -(PR.y + 260));
        const pu = span(t, tBlood - 1.2, tBlood + .3), sel = t > tFur - .2 ? KI : null;
        const out = K.printout(ctx, t, { x: PR.x, y: PR.y, w: PR.w, u: pu, rows: rowsAt(t), ref: 60, rowH: 42, labelW: 214, labelSize: 17, head: 'BLOOD TEST · 11 ORGANS', sel, refLabel: false });
        const st = span(t, tLater - .1, tLater + .4); if (st > 0) K.stamp(ctx, 'MONTHS LATER', PR.x + PR.w / 2, PR.y + out.h + 56, st, { size: 30, rot: -.05, col: GOLD.lit });
        ctx.restore();
        // the points in flight (row marker → organ), each with a short gold trail
        const bm = { at: (nm) => { const p = K.BODY_PT[nm]; return [BODY[0] + p[0] * BODY[2], BODY[1] + p[1] * BODY[2]]; } };
        RD.forEach((q, i) => { const f = sineIO(span(t, tBlood - .45 + i * .07, tBlood + .55 + i * .07)); if (f <= 0 || f >= 1 || !out.rows[i]) return;
          const x0 = out.rows[i].X(q.v), y0 = out.rows[i].y + out.rows[i].h / 2, [x1, y1] = bm.at(q.organ), col = q.v > 60.5 ? ASH.lit : GOLD.lit;
          for (let k = 0; k < 6; k++) { const ff = Math.max(0, f - k * .035), xx = lerp(x0, x1, ff), yy = lerp(y0, y1, ff) - Math.sin(Math.PI * ff) * 120; ctx.fillStyle = rgba(col, (1 - k / 6) * .9); ctx.beginPath(); ctx.arc(xx, yy, 7 - k, 0, 7); ctx.fill(); } });
      }
      // the reticle on the kidneys (5.02), it stays through 5.03 and folds away with the printout
      const [kx, ky] = [BODY[0] + K.BODY_PT.kidney[0] * BODY[2], BODY[1] + K.BODY_PT.kidney[1] * BODY[2]], ru = expoOut(span(t, tTreat - .35, tTreat + .6));
      reticle(ctx, kx, ky, lerp(240, 38, ru), span(t, tTreat - .35, tTreat) * (1 - fold), t);
      if (t > tLater + .5) { const a = span(t, tLater + .5, tLater + 1) * (1 - fold); caps(ctx, '‹‹', kx + 56, ky + 10, a, { size: 34, col: GOLD.lit }); }
      ctx.restore();
      K.sayAll(ctx, t, [   // echoes in order: each leaves before the next rises (no two lines on top of each other)
        { a: tBlood - .5, b: r('5.02') + .05, big: [['The ', null], ['map', GOLDT]], caps: 'FROM ONE BLOOD SAMPLE', size: 92, y: 450 },
        { a: tTreat - .2, ca: tFur, b: r('5.03') + .05, big: 'A treatment', big2: [['aims ', null], ['here', GOLDT]], caps: 'WHERE AN ORGAN RUNS FURTHEST AHEAD', size: 84, y: 400 },
        { a: tWorked - .55, ca: tLater + .1, b: r('5.04') + .05, big: [['Did it ', null], ['work', GOLDT], ['?', null]], caps: 'THE SAME TEST · MONTHS LATER', size: 84, y: 450 },
        { a: tTarget - .1, a2: tBath - .2, b: s.b - .2, big: 'Every target', big2: 'ends at the mirror', size: 80, y: 400 },
      ]);
    } };

  // ================================================================ B · IN LINE: eye · skin · the cut · up to the chest (5.05–5.09)
  const LY = 770, EYE = [1250, 420], DISH = [2650, 560], JAR = [3000, 690], HAND = [4060, 470], BIKE = [4420, 760], TB = [5500, 1500, 1250];
  const CHEST = [TB[0], TB[1] - .755 * TB[2]];
  const t05 = r('5.05'), t06 = r('5.06'), t07 = r('5.07'), t08 = r('5.08'), t09 = r('5.09'), t10 = r('5.10');
  const tEyes = G('eyes', t05 - .2, t05 + .2), t26 = G('twenty twenty-six', t05, t05 + 2), tFirst = G('first people', t05, t05 + 3.2), tTher = G('therapy', t05, t05 + 5.3), tEarly = G('early readings', t05, t05 + 7.1);
  const tSkin = G('skin', t06, t06 + .4), tRew = G('thirty-year', t06, t06 + 2.8), tVan = G('vanity', t07, t07 + 1.4), tIsnt = G("isn't", t07, t07 + 1.1);
  const tCut = G('cut on your hand', t08, t08 + .3), tClose = G('closing in days', t08, t08 + 1.1), tFell = G('fell off', t08, t08 + 3.2);
  const camB = camPath([
    [t05 - 1, 1.14, EYE[0], EYE[1], 960, 540, 0], [t05 + 1.8, 1.0, EYE[0], 470, 1260, 480, 0], [t06 - .8, 1.0, EYE[0] + 40, 470, 1260, 480, .14],
    [t06 + .9, 1.0, DISH[0], 520, 1180, 480, 0], [t07 + .1, 1.0, DISH[0] + 150, 520, 1180, 480, .12], [t08 + .4, 1.04, HAND[0] + 120, 500, 1180, 480, 0],
    [t09 - .2, 1.04, HAND[0] + 160, 500, 1180, 480, .1], [t10 - .05, 1.6, CHEST[0], CHEST[1], 1250, 470, 0], [t10 + 2, 1.6, CHEST[0], CHEST[1], 1250, 470, 0]]);
  const B = { id: '5.05', pre: 0,
    out: (n) => ({ k: 'portal', lead: .05, dur: 1.15, ease: sineIO, fadeTo: .3, win: [1250 - 625, 470 - 235, 960, 540] }),
    draw(ctx, t, s) {
      const c = camB(t);
      K.night(ctx, t, { dawn: .72, glow: [1300, 520, 1100, .38], stars: 20, seed: 505, horizon: 820 });
      withCam(ctx, c, () => {
        // the ground and the queue line with numbered stops
        ctx.fillStyle = K.lin(ctx, 0, LY, 0, LY + 500, [[0, rgba('#2b2f6e', .9)], [1, rgba('#14185a', .9)]]); ctx.fillRect(-1000, LY, 8000, 900);
        ctx.fillStyle = rgba(DAWN.sun, .18); ctx.fillRect(-1000, LY, 8000, 2);
        const lu = span(t, s.a, s.a + 1.2); ctx.fillStyle = rgba(GOLD.lit, .55); ctx.fillRect(700, LY + 40, 4900 * expoOut(lu), 3);
        [[EYE[0], '1', 'EYES', tEyes], [DISH[0], '2', 'SKIN', tSkin], [HAND[0], '3', 'HEALING', tCut], [TB[0], '4', 'THYMUS', t10]].forEach(([x, n, lab, tw]) => { const k = span(t, tw - .5, tw + .1);
          ctx.fillStyle = mixHex('#3a4290', GOLD.lit, k); ctx.beginPath(); ctx.arc(x, LY + 41, 11 + 5 * k, 0, 7); ctx.fill(); caps(ctx, n + ' · ' + lab, x, LY + 96, .4 + .6 * k, { size: 28, col: k > .5 ? GOLD.lit : '#a9b2d8', align: 'center', spacing: .22 }); });
        // 1 the eye, the first people, the early readings
        eye(ctx, t, EYE[0], EYE[1], 230, { u: span(t, tEyes - .6, tEyes + .5), lit: span(t, tTher, tTher + 1.6) });
        K.stamp(ctx, '2026', EYE[0] + 250, EYE[1] - 180, span(t, t26 - .1, t26 + .5), { size: 54, rot: .08 });
        for (let i = 0; i < 3; i++) { const k = span(t, tFirst - .3 + i * .18, tFirst + .5 + i * .18); if (k <= 0) continue; ctx.save(); ctx.globalAlpha *= clamp(k * 2); K.person(ctx, EYE[0] - 230 + i * 118 + (1 - expoOut(k)) * 60, LY + 2, 236, { view: 'side', dir: -1, light: -1, back: .4, rim: i === 0 ? GOLD.lit : DAWN.sun }); ctx.restore(); }
        const er = span(t, tEarly - .4, tEarly + .3) * (1 - span(t, t06 - .6, t06 - .1)); if (er > 0) { const v = lerp(62, 57, quartIO(span(t, tEarly + .3, tEarly + 1.6)));
          K.ageRuler(ctx, t, EYE[0] + 140, 640, 400, { u: er, min: 40, max: 80, v, ghost: t > tEarly + .35 ? 62 : undefined, label: '', nums: false, h: 8, r: 15, col: GOLD.lit });
          caps(ctx, 'EARLY READINGS', EYE[0] + 340, 704, span(er, .4, 1), { size: 28, col: GOLD.lit, align: 'center', spacing: .2 }); caps(ctx, 'THE RIGHT WAY ‹‹', EYE[0] + 340, 742, span(er, .6, 1), { size: 24, col: GOLD.lit, align: 'center', spacing: .2 }); }
        // 2 skin: the dish of the hook, skin cells in it
        const du = span(t, tSkin - 1.2, tSkin + .2); if (du > 0) {
          K.dish(ctx, t, DISH[0], DISH[1], 230, { u: du, tilt: .42 });
          ctx.save(); ctx.beginPath(); ctx.ellipse(DISH[0], DISH[1], 222, 222 * .42, 0, 0, 7); ctx.clip(); ctx.globalAlpha *= clamp(du * 2);
          ctx.translate(DISH[0] - 960, DISH[1] - 540);   // skinField culls in screen space: draw it round the frame centre
          K.skinField(ctx, t, { x: 960, y: 540, s: 58, squash: .42, u: span(t, tSkin - .8, tSkin + 1.2), books: 0, bg: '#3a2a4a', glow: .4 * span(t, tRew, tRew + .8) }); ctx.restore();
          const rw = span(t, tRew - .1, tRew + .5); if (rw > 0) { caps(ctx, '‹‹ 30 YEARS', DISH[0], DISH[1] - 160, rw * (1 - span(t, t07 - .4, t07 + .1)), { size: 40, col: GOLD.lit, align: 'center', spacing: .2 }); }
        }
        jar(ctx, JAR[0], JAR[1], 200, span(t, t07 - .5, t07 + .2));
        if (t > tIsnt - .2) { ctx.save(); K.strike(ctx, JAR[0] - 140, JAR[1] - 100, 280, span(t, tIsnt - .1, tIsnt + .35), { col: P.cream, lw: 9, tilt: -.45 }); ctx.restore(); caps(ctx, 'NOT VANITY', JAR[0], JAR[1] + 62, span(t, tVan - .1, tVan + .4), { size: 32, col: GOLD.lit, align: 'center', spacing: .22 }); }
        // 3 the cut on your hand closes in days (R) · the child on the bike
        const hu0 = span(t, tCut - 1, tCut + .1), hu = hu0 * (1 - span(t, t09 - .35, t09 + .2)), bk = hu0 * (1 - span(t, t09 + .6, t09 + 1.3));   // critic: the hand leaves before the next echo (it slid under the text); the child stays over the truck until the tall body is in frame
        if (hu > 0) {
          const heal = quartIO(span(t, tClose, tClose + 1.7)), [hx, hy] = HAND, sz = 380;
          ctx.save(); ctx.globalAlpha *= clamp(hu * 2); halo(ctx, hx, hy, 360, .3, AMBER.base, AMBER.core);
          ctx.save(); ctx.translate(hx, hy); ctx.fillStyle = K.lin(ctx, -sz * .4, -sz * .5, sz * .4, sz * .5, [[0, AMBER.lit], [1, AMBER.shade]]); ctx.strokeStyle = AMBER.lit; ctx.lineWidth = 6; K.handIcon(ctx, sz); ctx.fill(); ctx.stroke();
          const L = (1 - heal) * sz * .34; if (L > 1) { ctx.strokeStyle = '#6a2a1a'; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-L / 2, sz * .14 - L * .2); ctx.lineTo(L / 2, sz * .14 + L * .2); ctx.stroke(); }
          if (heal > .02 && heal < .98) caps(ctx, '‹‹', sz * .26, sz * .1, 1, { size: 30, col: GOLD.core });
          ctx.restore();
          K.ageStamp(ctx, t, hx + 250, hy + 190, { u: span(t, tClose - .2, tClose + .3), from: 1, to: 4, k: span(t, tClose, tClose + 1.7), size: 76, label: 'DAY', col: P.cream });
          K.note(ctx, t, 'cut', hx + 290, hy - 240, { u: span(t, tCut - .2, tCut + .3), rot: .07, w: 170, heal });
          ctx.restore(); }
        if (bk > 0) { ctx.save(); ctx.globalAlpha *= clamp(bk * 2); bikeKid(ctx, t, BIKE[0], BIKE[1], 330, span(t, tFell - .1, tFell + 1.6), span(t, tFell - .6, tFell - .1)); ctx.restore(); }
        // 4 the tall body at the end of the line (the camera glides up to its chest on 5.09)
        const bu = span(t, t09 - 1.4, t09 - .1); if (bu > 0) K.bodyMap(ctx, t, ...TB, { u: bu, thymus: lerp(.35, .55, span(t, t09 + 1, t10)), col: rgba('#c4cff6', .75), fill: '#2d3d92' });
      });
      K.sayAll(ctx, t, [   // echoes in order: each leaves before the next rises (no two lines on top of each other)
        { a: tEyes - .3, b: t26 - .1, big: 'Your eyes', big2: [['are already ', null], ['in line', GOLDT]], size: 80, y: 380 },
        { a: tFirst - .2, ca: tTher - .1, b: t06 - .2, big: 'The first people', caps: 'REJUVENATION THERAPY · IN THE EYE', size: 76, y: 380 },
        { a: tSkin - .2, ca: tRew, b: t07 - .1, big: 'Then your skin', caps: 'WHERE THE 30-YEAR REWIND BEGAN', size: 80, y: 380 },
        { a: tIsnt - .3, b: t08 - .1, big: [['Not ', null], ['vanity', GOLDT]], size: 88, y: 380 },
        { a: tCut - .1, ca: tFell, b: t09 - .1, big: 'The cut closes', big2: [['in ', null], ['days', GOLDT]], caps: 'LIKE WHEN YOU FELL OFF YOUR BIKE', size: 80, y: 340 },
        { a: t09 + .1, b: t10 + .3, big: 'Then something', caps: "YOU'VE NEVER THOUGHT ABOUT", size: 80, y: 380 },
      ]);
    } };

  // ================================================================ C1 · THE THYMUS, CLOSE (5.10–5.14)
  const BX = 1250, BYc = 470 + .755 * 4000, TH = [BX, 470];
  const t11 = r('5.11'), t12 = r('5.12'), t13 = r('5.13'), t14 = r('5.14'), t15 = r('5.15');
  const tThy = G('thymus', t10, t10 + 2.4), tTrain = G('trains', t11, t11 + .1), tShr = G('shrinking', t11, t11 + 1.9), tSixty = G('sixty', t12, t12 + .1), tFat = G('fat', t12, t12 + 1.7), tCold = G('cold', t13, t13 + .9), tPerm = G('permanent', t14, t14 + .7);
  const fillC = (t) => .5 + .45 * span(t, tThy - .6, tThy + .3) - .4 * sineIO(span(t, tShr - .2, tShr + 1.3)) - .43 * sineIO(span(t, tSixty, tFat + .3));
  const FAT = (() => { const rr = prng(512), out = []; for (let i = 0; i < 16; i++) { const a = rr() * 7, d = Math.sqrt(rr()); out.push([Math.cos(a) * d * .28, .03 + Math.sin(a) * d * .3, .035 + rr() * .05, rr()]); } return out; })();
  // the scan of one thymus (cards of C2 and the close of C1 share it): fill 0..1, fat 0..1 pale blobs
  function gland(ctx, t, x, y, s, fill, fat) {
    K.thymus(ctx, t, x, y, s, fill);
    if (fat > 0) { const sc = s * lerp(.72, 1, clamp(fill)) * 2; ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc);
      for (const [fx, fy, fr, d] of FAT) { const k = clamp(fat * 1.6 - d * .6); if (k <= 0) continue; ctx.fillStyle = rgba('#e8dfb8', .55 * k); ctx.beginPath(); ctx.ellipse(fx, fy, fr * k, fr * .8 * k, 0, 0, 7); ctx.fill(); }
      ctx.restore(); }
  }
  const fatC = (t) => sineIO(span(t, tSixty + .2, tFat + .5));
  const C1 = { id: '5.10', pre: 0,
    out: { k: 'pull', lead: .35, dur: 1.2, ease: sineIO, fadeFrom: .5, fadeTo: .92, radius: 10, win: [1250, 276, 260, 146] },   // = cardXY(4) of C2 at camera rest
    draw(ctx, t, s) {
      const z = 1 + .06 * sineIO(span(t, s.a, t12)) - .04 * sineIO(span(t, t12, s.b));
      K.night(ctx, t, { dawn: .62, glow: [TH[0], TH[1], 900, .4], stars: 0, seed: 510 });
      ctx.save(); K.zoomAt(ctx, z, TH[0], TH[1]);
      K.bodyMap(ctx, t, BX, BYc, 4000, { u: 1, col: rgba('#c4cff6', .7), fill: '#2d3d92' });
      // ribs (faint) and the gland behind the breastbone
      ctx.strokeStyle = rgba('#c4cff6', .14); ctx.lineWidth = 10; for (let i = 0; i < 4; i++) for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(BX + sd * 40, 520 + i * 120); ctx.quadraticCurveTo(BX + sd * 420, 470 + i * 110, BX + sd * 600, 600 + i * 130); ctx.stroke(); }
      gland(ctx, t, TH[0], TH[1], 240, fillC(t), fatC(t));
      // immune cells pass through and light up (5.11)
      const im = span(t, tTrain - .4, tTrain + .3) * (1 - span(t, tSixty, tFat)); if (im > 0) for (let i = 0; i < 16; i++) {
        const ph = ((t - tTrain) * .22 + i / 16) % 1; if (ph < 0) continue; const x = lerp(TH[0] - 520, TH[0] + 560, ph), y = TH[1] - 40 + 140 * Math.sin(i * 2.3) * Math.sin(Math.PI * ph) * .6 + 30 * Math.sin(i), litK = span(ph, .45, .55) * fillC(t) * 1.6;
        ctx.fillStyle = mixHex('#7d8ad0', GOLD.lit, clamp(litK)); ctx.globalAlpha *= 1; ctx.save(); ctx.globalAlpha *= im * Math.sin(Math.PI * ph); ctx.beginPath(); ctx.arc(x, y, 11, 0, 7); ctx.fill(); if (litK > .2) halo(ctx, x, y, 28, .5 * clamp(litK), GOLD.base, GOLD.core); ctx.restore(); }
      // the breastbone in front
      ctx.fillStyle = rgba('#d9def5', .14); ctx.beginPath(); ctx.roundRect(BX - 38, 300, 76, 560, 38); ctx.fill(); ctx.strokeStyle = rgba('#d9def5', .35); ctx.lineWidth = 2; ctx.stroke();
      ctx.restore();
      // the size bar 20 → 60 (5.11–5.12), right of the gland
      const bu = span(t, tShr - .6, tShr); if (bu > 0) { const x = 1530, y = 330, w = 300, k = sineIO(span(t, tShr - .2, tShr + 1.3)) * .55 + sineIO(span(t, tSixty, tFat + .3)) * .45, age = lerp(20, 60, k);
        ctx.save(); ctx.globalAlpha *= bu * (1 - span(t, t14 - .2, t14 + .4) * .7);
        caps(ctx, 'THYMUS SIZE', x, y - 30, 1, { size: 16, col: '#a9b2d8', spacing: .22 });
        ctx.fillStyle = rgba('#8fa3e0', .22); ctx.beginPath(); ctx.roundRect(x, y, w, 26, 13); ctx.fill();
        const bw = w * lerp(1, .32, k); ctx.fillStyle = K.lin(ctx, x, 0, x + bw, 0, [[0, GOLD.lit], [1, mixHex(GOLD.base, '#e8dfb8', k)]]); ctx.beginPath(); ctx.roundRect(x, y, bw, 26, 13); ctx.fill();
        K.ageRuler(ctx, t, x, y + 70, w, { min: 20, max: 60, ticks: 10, v: age, label: 'AGE ' + Math.round(age), col: k > .5 ? ASH.lit : GOLD.lit, h: 4, r: 8, numSize: 14, labSize: 18 });
        ctx.restore(); }
      // note 2: the cold hangs itself on the thymus (5.13)
      const nu = span(t, tCold - .3, tCold + .3); if (nu > 0) { const nx = 1580, ny = 620; ctx.save(); ctx.setLineDash([8, 8]); ctx.strokeStyle = rgba(P.cream, .5 * nu); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(TH[0] + 120, TH[1] + 40); ctx.quadraticCurveTo(nx - 120, ny - 20, nx - 80, ny - 40); ctx.stroke(); ctx.restore();
        K.note(ctx, t, 'cold', nx, ny, { u: nu, rot: -.06, w: 170, label: 'A COLD FOR WEEKS' }); }
      // a gold question mark tips over (5.14)
      const qu = span(t, tPerm - .45, tPerm); if (qu > 0) { ctx.save(); ctx.translate(TH[0] - 330, TH[1] + 40); ctx.rotate(-.55 * back(span(t, tPerm, tPerm + .7))); K.T(ctx, '?', 0, 0, { size: 230, serif: true, col: GOLDT, a: qu, align: 'center' }); ctx.restore(); }
      K.sayAll(ctx, t, [   // echoes in order: each leaves before the next rises (no two lines on top of each other)
        { a: tThy - 1.4, ca: tThy, b: t11 + .1, big: 'Behind your', big2: 'breastbone', caps: 'A SMALL ORGAN · THE THYMUS', size: 80, y: 330 },
        { a: tTrain - .1, ca: tShr, b: t12 + .05, big: 'It trains your', big2: [['immune ', null], ['cells', GOLDT]], caps: 'AND SHRINKS WHILE YOU ARE YOUNG', size: 76, y: 330 },
        { a: tSixty - .2, ca: tFat, b: t13 + .05, big: 'By 60', caps: 'MUCH OF IT · FAT', size: 96, y: 400 },
        { a: tCold - .3, b: t14 + .05, big: 'Why a cold sits', big2: 'in your chest', size: 76, y: 330 },
        { a: tPerm - .5, b: s.b + .2, big: 'May not be', big2: [['permanent', GOLDT]], size: 84, y: 230 },
      ]);
    } };

  // ================================================================ C2 · NINE MEN, NINE SCANS (5.15–5.18) · WOW 5a
  const t16 = r('5.16'), t17 = r('5.17'), t18 = r('5.18'), t19 = r('5.19');
  const tNine = G('nine men', t15, t15 + 1.2), tMix = G('mix of drugs', t15, t15 + 3.4), tYear = G('year', t15 + 3, t15 + 4.4), tGive = G('giving way', t16, t16 + 2.6), tNoC = G('no comparison', t17, t17 + 1.1), tFill = G('filling back', t18, t18 + 1.6);
  const CW = 260, CH = 146, GX = 960, GY = 110, cardXY = (i) => [GX + (i % 3) * (CW + 30), GY + Math.floor(i / 3) * (CH + 20)];   // critic: scans 30 % larger
  const NOFILL = new Set([2, 6]);
  const fillCard = (i, t) => { if (NOFILL.has(i)) return .1 + .05 * span(t, tGive, tGive + 2); const ord = [4, 0, 7, 3, 8, 1, 5].indexOf(i); return .12 + .73 * sineIO(span(t, tGive - .7 + ord * .2, tGive + .5 + ord * .2)) + (i === 4 ? .15 * span(t, tFill - .5, tFill + 1.2) : 0); };
  const camC2 = (t) => { const k = sineIO(span(t, t18 - .2, t19 + .3)), [x, y] = cardXY(4); return { z: lerp(1, 2.5, k), cx: lerp(960, x + CW / 2, k), cy: lerp(540, y + CH / 2, k), sx: lerp(960, 1250, k), sy: lerp(540, 470, k) }; };
  const MEN = [...Array(9).keys()].map((i) => [900 + i * 112, 838, 168 + (i % 3) * 6]);
  const C2 = { id: '5.15', pre: 0,
    out: (n) => ({ k: 'iris', lead: .2, dur: 1.2, pushA: .5, c: (t) => { const c = camC2(t), [x, y] = cardXY(4); const p = camPt(c, x + CW / 2, y + CH / 2 + 4); return [p[0], p[1], 70]; } }),
    draw(ctx, t, s) {
      const c = camC2(t);
      K.night(ctx, t, { dawn: .6, glow: [1300, 380, 1000, .36], stars: 18, seed: 515 });
      withCam(ctx, c, () => {
        // the nine scans
        for (let i = 0; i < 9; i++) { const [x, y] = cardXY(i), f = fillCard(i, t), lit = clamp((f - .3) / .5);
          ctx.fillStyle = rgba('#03061a', .5); ctx.beginPath(); ctx.roundRect(x + 8, y + 10, CW, CH, 10); ctx.fill();
          ctx.fillStyle = K.lin(ctx, x, y, x, y + CH, [[0, '#141c4e'], [1, '#0a0f34']]); ctx.beginPath(); ctx.roundRect(x, y, CW, CH, 10); ctx.fill();
          ctx.strokeStyle = rgba(mixHex('#6a78b8', GOLD.lit, lit), .7); ctx.lineWidth = 2; ctx.stroke();
          ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, CW, CH, 10); ctx.clip(); ctx.strokeStyle = rgba('#8fa3e0', .1); ctx.lineWidth = 1; for (let yy = y + 8; yy < y + CH; yy += 8) { ctx.beginPath(); ctx.moveTo(x, yy); ctx.lineTo(x + CW, yy); ctx.stroke(); }
          gland(ctx, t, x + CW / 2, y + CH / 2 + 6, i === 4 ? 42 : 39, f, clamp(1 - (f - .12) / .6)); ctx.restore();
          caps(ctx, 'SCAN ' + (i + 1), x + 12, y + 24, .7, { size: 15, col: '#a9b2d8', spacing: .2 });
          if (!NOFILL.has(i) && f > .3) caps(ctx, '‹‹', x + CW - 44, y + 30, clamp((f - .3) * 3), { size: 24, col: GOLD.lit }); }
        // the nine men step in, a gold 1-YEAR strip, three tablets
        MEN.forEach(([x, y, h], i) => { const k = span(t, tNine - .4 + i * .07, tNine + .4 + i * .07); if (k <= 0) return; ctx.save(); ctx.globalAlpha *= clamp(k * 2); K.person(ctx, x + (1 - expoOut(k)) * 40, y, h, { view: 'back', light: -1, back: .35, rim: !NOFILL.has(i) && fillCard(i, t) > .4 ? GOLD.lit : DAWN.sun, look: .4 }); ctx.restore(); });
        caps(ctx, '9 MEN · AGED 51–65', 900, 642, span(t, tNine, tNine + .5), { size: 24, col: '#c4cff6', spacing: .22 });
        const yu = span(t, tYear - .9, tYear + .4); if (yu > 0) { ctx.fillStyle = rgba(GOLD.base, .25); ctx.fillRect(1270, 630, 530, 12); ctx.fillStyle = GOLD.lit; ctx.fillRect(1270, 630, 530 * sineIO(yu), 12); caps(ctx, '1 YEAR', 1800, 618, yu, { size: 26, col: GOLD.lit, align: 'right', spacing: .22 }); }
        for (let i = 0; i < 3; i++) K.tablet(ctx, t, 1300 + i * 56, 610, 20, { u: span(t, tMix - .2 + i * .1, tMix + .3 + i * .1) });
        // 5.17 the comparison group is not there: a row of empty dashed outlines
        const nc = span(t, tNoC - .3, tNoC + .3) * (1 - span(t, t18 + .2, t18 + .8)); if (nc > 0) { ctx.save(); ctx.globalAlpha *= nc; ctx.setLineDash([7, 7]); ctx.strokeStyle = rgba(ASH.lit, .6); ctx.lineWidth = 2;
          for (let i = 0; i < 9; i++) { const x = 956 + i * 112, y = 790; ctx.beginPath(); ctx.arc(x, y - 112, 13, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.roundRect(x - 22, y - 94, 44, 90, 14); ctx.stroke(); }
          ctx.restore(); }   // critic: the scene caption NO COMPARISON GROUP sat on the 1-YEAR strip and doubled the echo: the echo carries it
      });
      K.sayAll(ctx, t, [   // echoes in order: each leaves before the next rises (no two lines on top of each other)
        { a: tNine - .6, ca: tMix, b: t16 + .05, big: 'One small study', caps: 'NINE MEN · A MIX OF DRUGS · A YEAR', size: 80, y: 400 },
        { a: tGive - .9, b: t17 + .05, big: 'The fat', big2: [['gives way', GOLDT]], caps: 'ON MOST OF THEIR SCANS', size: 88, y: 380 },
        { a: tNoC - .4, b: t18 + .05, big: 'Nine men', caps: 'NO COMPARISON GROUP', size: 88, y: 400 },
        { a: tFill - .6, b: s.b - .1, big: 'A shrunken organ', big2: [['filling back in', GOLDT]], size: 76, y: 380 },
      ]);
    } };

  // ================================================================ D · WINTER (5.19–5.20)
  const t20 = r('5.20'), t21 = r('5.21'), tFeel = G('feeling', t19 - .2, t19 + .1), tWin = G('winter comes', t20 - .2, t20 + .1), tWell = G('stay well', t20, t20 + 1.3);
  const GR = 820, DOOR = [1210, 560, 130, 260], YH = 300;
  const youX = (t) => { const k = span(t, tFeel + .2, t21 + 1); return DOOR[0] + DOOR[2] / 2 + 330 * k; };
  const camD = (t) => ({ z: 1.04 + .05 * sineIO(span(t, t19 - .5, t21)), cx: lerp(1240, youX(t) + 40, .5), cy: 560, sx: 1200, sy: 540 });
  const armRect = (t) => { const c = camD(t), x = youX(t), [px, py] = camPt(c, x + 6, GR - .66 * YH); const w = 120 * c.z; return [px - w, py - w * 9 / 32, w * 2, w * 9 / 16]; };
  const D = { id: '5.19', pre: 0,
    out: { k: 'portal', lead: .6, dur: 1.6, ease: sineIO, fadeTo: .3, radius: 30, win: (t) => armRect(t) },
    draw(ctx, t, s) {
      const c = camD(t), open = sineIO(span(t, tFeel - .6, tFeel + .5));
      K.night(ctx, t, { dawn: .85, glow: [1500, 700, 1200, .45], col: DAWN.low, stars: 0, horizon: 700 });
      withCam(ctx, c, () => {
        // the low sun + houses
        halo(ctx, 1640, 690, 280, .55, DAWN.low, DAWN.sun); ctx.fillStyle = rgba(DAWN.sun, .9); ctx.beginPath(); ctx.arc(1640, 700, 46, Math.PI, 0); ctx.fill();
        const rr = prng(519); for (let i = 0; i < 9; i++) { const x = 180 + i * 230 + rr() * 40, w = 190 + rr() * 40, h = 260 + rr() * 120; if (Math.abs(x + w / 2 - 1275) < 220) continue;
          ctx.fillStyle = mixHex('#1d2260', '#2c2a6a', rr()); ctx.fillRect(x, GR - h, w, h); ctx.fillStyle = rgba('#eef2ff', .55); ctx.fillRect(x - 6, GR - h - 10, w + 12, 12);
          for (let k = 0; k < 4; k++) { const on = rr() < .5; ctx.fillStyle = on ? rgba(AMBER.lit, .55) : rgba('#0a0f34', .7); ctx.fillRect(x + 24 + (k % 2) * (w - 88), GR - h + 50 + Math.floor(k / 2) * 90, 40, 54); } }
        // your house: the door opens, warm light spills onto the snow
        ctx.fillStyle = '#25296c'; ctx.fillRect(1040, GR - 420, 470, 420); ctx.fillStyle = rgba('#eef2ff', .6); ctx.fillRect(1030, GR - 432, 490, 14);
        const [dx, dy, dw, dh] = DOOR; ctx.fillStyle = K.lin(ctx, 0, dy, 0, dy + dh, [[0, AMBER.lit], [1, AMBER.base]]); ctx.fillRect(dx, dy, dw, dh);
        ctx.fillStyle = '#121650'; ctx.save(); ctx.beginPath(); ctx.rect(dx, dy, dw, dh); ctx.clip(); ctx.fillRect(dx, dy, dw * (1 - .82 * open), dh); ctx.restore();
        if (open > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = K.lin(ctx, 0, GR, 0, GR + 140, [[0, rgba(AMBER.lit, .35 * open)], [1, rgba(AMBER.base, 0)]]); ctx.beginPath(); ctx.moveTo(dx, GR); ctx.lineTo(dx + dw, GR); ctx.lineTo(dx + dw + 160, GR + 150); ctx.lineTo(dx - 80, GR + 150); ctx.closePath(); ctx.fill(); ctx.restore(); halo(ctx, dx + dw / 2, dy + dh / 2, 240, .35 * open, AMBER.base, AMBER.core); }
        // snowy ground
        ctx.fillStyle = K.lin(ctx, 0, GR, 0, GR + 300, [[0, '#cfd6f2'], [.2, '#9aa6dc'], [1, '#5a65a8']]); ctx.fillRect(-400, GR, 2800, 600);
        ctx.fillStyle = rgba(DAWN.sun, .3); ctx.fillRect(-400, GR, 2800, 3);
        // you step out and walk, your breath clears
        const x = youX(t), walking = t > tFeel + .2; K.du(ctx, x, GR + 4, YH, { walk: walking ? (x / 110) * Math.PI * 2 : undefined, pose: walking ? 'walk' : 'stand', view: walking ? 'side' : 'back', dir: 1, hood: false, light: 1, back: .5, rim: DAWN.sun });
        for (let i = 0; i < 3; i++) { const ph = ((t * .6 + i / 3) % 1), k = span(t, tWin, tWin + .4) * Math.sin(Math.PI * ph); if (k <= 0) continue; ctx.fillStyle = rgba('#f4f6ff', .35 * k); ctx.beginPath(); ctx.arc(x + YH * .12 + ph * 50, GR - YH * .88 - ph * 26, 6 + ph * 14, 0, 7); ctx.fill(); }
      });
      K.snow(ctx, t, [0, 0, W, 860], 110, { a: .3 + .6 * span(t, tWin - .6, tWin + .4), seed: 520 });
      K.sayAll(ctx, t, [   // echoes in order: each leaves before the next rises (no two lines on top of each other)
        { a: Math.max(tFeel - .2, s.a + .5), b: t20 + .05, big: 'The feeling', big2: 'would be simple', size: 80, y: 330 },   // critic: rises once the pull window is open (it peeked past the lens edge)
        { a: tWin - .1, a2: tWell - .2, b: s.b + .3, big: 'Winter comes', big2: [['you stay ', null], ['well', GOLDT]], size: 84, y: 330 },
      ]);
    } };

  return [A, B, C1, C2, D];
}
