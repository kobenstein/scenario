// Film 120 · the hook, H.01 to H.29. Own parts: lib/hook_teile.mjs, things of the whole film: lib/f120_teile.mjs
import { art, at, bk, blob, canvas, circlePts, clamp, form, H, halo, kf, layer, limb, lin, mix, mixHex, orb, orbIn, osc, P, personS, spline, q4, rgba, s2, scaled, sh, type, W, xi, xo, zoomTo } from '../../../../bausatz/index.mjs';
import { hand, mixPose, POSE } from '../../../../bausatz/hands.mjs';
import { anlage, FLUR, LOCH, pfosten, lichtkreis, matte, MUSTER, NACHT, perle, senkel, WHO } from '../lib/f120_teile.mjs';
import { cursor, dieleAbends, du, acker, box, halme, schlafende, blase, GASSE, markise, strasse, strassenBild, bleistift, bodenWeich, dieleOben, duOben, flocke, handSchuh, kanteOben, lack, lichtkind, makro, MAKRO, marke, pfostenWeich, ACKER, abendHimmel, HUEGEL, aehrenband, blattPille, makroHintenBild, saat, stufe, GLAS, glaeser, morgenStreifen, saft, wandHinten, saftSpiegel, banane, haeuschen, insel, goldmeer, kamera, schildkroete, strahl, land, landKamera, KREUZ, palme, palmZoom, daumenVorn, bogenFliegt, LETZTE_FALTE, PILLE, RUND, amSchuh, kreisWeich, SCHUHBILD, stimmeGross, SUCHE, simsNacht, garderobe, gelaender, HUT, leitbild, LUECKE, schuhAus, tal, PFORTE, pforte, brettNacht, bodenSchatten, duZoegerst, maschinenhand, strasseInPerle, streifenRing } from '../lib/hook_teile.mjs';

/** How loud the voice is at t: a hill over every word */
const stimme = (T, t) => T.words.reduce((loud, { s, e }) => (t < s - 0.1 || t > e + 0.15 ? loud : Math.max(loud, lin(s - 0.1, s + 0.06, t) * (1 - lin(e - 0.05, e + 0.15, t)))), 0);

// ── H.01 ──
const mond = (t) => ({ x: 716, y: mix(446, 356, s2(lin(-1.4, 4.8, t))), r: 336 });
const h01 = (ctx, t) => leitbild(ctx, t, { licht: mix(0.7, 1, s2(lin(0, 3.6, t))), perle: mond(t) });

// ── H.02 ──
const blink = (t, from) => { const beat = Math.max(0, t - from) % 0.96; return lin(from - 0.05, from + 0.1, t) * (1 - lin(0.5, 0.6, beat) + lin(0.86, 0.96, beat)); };
const gapCam = (share) => { const k = 1 + 0.12 * share * 0.4; return [960 + (LUECKE.x - 960) * k, 470 + (LUECKE.y - 470) * k]; };
function h02(ctx, t, s, { strich = 1 } = {}) {
  const share = lin(s.a, s.b, t);
  tal(ctx, t, { offen: at(t, s.w('one word') - 0.15, 0.5, xo), share });
  const [x, y] = gapCam(share);
  if (strich) cursor(ctx, x, y, 66, blink(t, s.w('word')));
  du(ctx, 960, 866, 158, { t, back: 1, nod: 0.8, l: 0.7, r: 0.7, shade: 0.3, shoe: true });
}

// ── H.03 ──
const flurCam = (t, s) => { const u = s2(lin(s.a, s.b, t)); const k = mix(1.2, 1.27, u); return { s: k, x: 960 - k * mix(905, 880, u), y: 500 - k * 516 }; };
function h03(ctx, t, s) {
  const cam = flurCam(t, s);
  const redet = s.w('friendly voice');
  const an = at(t, redet - 0.1, 0.7, s2);
  const aus = at(t, s.w('taking off') + 0.1, 1.5, s2);
  scaled(ctx, cam.x, cam.y, cam.s, (c) => {
    dieleAbends(c, t, { muster: (h, i) => an * MUSTER.sprechen(t, 0.35 + 0.65 * stimme(s.T, t))(h, i), kreis: an });
    c.save();
    c.globalAlpha *= 0.7;
    form(c, (q) => blob(q, [[640, 832], [700, 832], [860, 905], [900, 960], [800, 940], [700, 880]]), '#160f30');
    c.restore();
    schuhAus(c, 668, 842, 424, { t, aus, auf: at(t, redet + 0.1, 0.8, s2), l: 0.9, r: 0.35 + 0.5 * an });
  });
  ctx.drawImage(gelaender(), 1390 - (cam.s - 1.2) * 1500, 190, 700, 1200);
}

// ── H.04, H.05 ──
const hunger = (t, s) => s.w('hunger') - 0.16;
const h04 = (ctx, t, s, { auf = 0, ohne = false } = {}) => {
  const start = hunger(t, s);
  const dach = at(t, s.r('H.05') + 0.05, 1.15, q4);
  const oben = 0;
  const fest = s.r('H.05') + 1.05; // from here on the field behind the sleepers is a picture
  const feld = (c, t) => acker(c, t, { weg: at(t, s.a - 0.5, 2.6, s2), senk: at(t, start - 0.2, 0.7, bk), wachs: (z) => bk(lin(0, 0.5, t - start - 0.62 * (1 - z / 44) ** 2.2)), oben });
  if (t < fest) feld(ctx, t); else ctx.drawImage(art('hook field at rest', W, H, (c) => feld(c, fest)), 0, 0, W, H);
  const da = at(t, s.r('H.05') - 0.1, 1.1, xo);
  if (da > 0) { form(ctx, box(0, 0, W, H), rgba('#120b28', 0.5 * da)); schlafende(ctx, t, mix(1190, 560, da)); }
  halme(ctx, t, { hoch: bk(lin(start + 0.45, start + 1.05, t), 0.8), dach, auf });
};

// ── H.06 to H.10 ──
const MUND = [628, 452];
const BLASE = [806, 262, 372, 176];
const welle = (t, from) => lin(0, 1.35, t - from);
const h06 = (ctx, t, s, { ohne = 0 } = {}) => {
  const halt = s.r('H.07') + 0.06;
  const share = lin(s.a, s.b, t);
  const cam = { x: 0, y: 0, z: 1 + 0.08 * share };
  const w = [welle(t, s.w('better') - 0.1), welle(t, s.w('better', 1) - 0.05), welle(t, s.w('perfect') - 0.1)];
  const lauf = lin(s.r('H.10') - 0.4, s.w('that way') + 0.14, t);
  layer(ctx, cam, 0.6, (c) => {
    if (t > halt + 0.02) c.drawImage(strassenBild('steht', { steht: halt }), 0, 0, W, H);
    else strasse(c, t, { wellen: w, steht: halt });
    if (lauf > 0) porzellan(c, lauf, halt);
  });
  // you on your threshold
  layer(ctx, cam, 1, (c) => {
    const stein = lauf > 0.96 ? 1 : 0;
    form(c, [[-60, 1130], [-60, 958], [240, 934], [1680, 934], [1980, 958], [1980, 1130]], '#4a3264', sh(0, 926, 0, 1000, '#e9b48c', 0.8), sh(0, 1100, 0, 990, '#1a1244', 0.8));
    const dreh = at(t, s.r('H.08') - 0.05, 0.5, q4) * (1 - at(t, s.r('H.10') - 0.1, 0.5, q4));
    c.save();
    c.globalAlpha *= 0.62;
    c.transform(1, 0, 0.5, -0.42, 560 - 560 - 0.5 * 948, 948 + 0.42 * 948);
    du(c, 560, 948, 560, { t, back: 1, flach: '#150f3c', turn: dreh, away: 1 - 0.55 * dreh });
    c.restore();
    du(c, 560, 946, 560, { t, back: 1, l: 0.35, r: 0.95, nod: 0.15, turn: mix(0.25, 0.9, dreh), away: 1 - 0.55 * dreh, swing: osc(Math.min(t, 1e9), 0.05, 1, 2) });
  });
  const auf = at(t, s.w('you say') - 0.2, 0.5, bk);
  const zu = 1 - at(t, s.r('H.08') - 0.12, 0.3, s2);
  if (auf * zu > 0) {
    const [bx, by, bw, bh] = BLASE;
    ctx.save(); ctx.translate(960 - 960 * cam.z, 540 - 540 * cam.z); ctx.scale(cam.z, cam.z);
    blase(ctx, bx, by + osc(t, 3, 1, 2), bw, bh, MUND, { u: auf * zu });
    const st = at(t, s.r('H.07') - 0.04, 0.16, xo);
    if (st > 0 && zu > 0.4) type(ctx, 'Stop.', bx, by + 40 + osc(t, 3, 1, 2), { size: 128 * mix(0.8, 1, st), align: 'center', color: '#1b1f4a', a: st * lin(0.4, 0.8, zu) });
    ctx.restore();
  }
  layer(ctx, cam, 1.5, (c) => markise(c, t, {}));
};
/** The gloss runs from the far end to us: behind it everything is china */
const porzellan = (c, u, halt) => {
  const z = Math.exp(mix(Math.log(90), Math.log(2.1), s2(u) * 0.35 + 0.65 * u));
  const auf = s2(clamp(u / 0.14)); // it starts as a point of light at the far end
  const [x0, y0] = GASSE.xy(-6.3 * auf, 0, z);
  const [x1] = GASSE.xy(6.3 * auf, 0, z);
  const high = GASSE.xy(0, 12.5 * auf, z)[1];
  const w = x1 - x0;
  const path = (q) => { q.moveTo(x0, y0); q.lineTo(x1, y0); q.lineTo(x1, mix(y0, high, 0.5)); q.quadraticCurveTo(x1, high, 960 + w * 0.2, high - w * 0.05); q.lineTo(960 - w * 0.2, high - w * 0.05); q.quadraticCurveTo(x0, high, x0, mix(y0, high, 0.5)); q.closePath(); };
  c.save();
  c.beginPath();
  path(c);
  c.clip();
  c.drawImage(strassenBild('china', { china: true, steht: halt }), 0, 0, W, H);
  c.restore();
  if (u < 1) { // its edge is the brightest thing
    c.save();
    c.lineJoin = 'round';
    for (const [colour, wide] of [[rgba('#8fe6ff', 0.35), 0.11], [rgba('#dff8ff', 0.6), 0.05], ['#ffffff', 0.016]]) {
      c.strokeStyle = colour;
      c.lineWidth = Math.min(120, w * wide);
      c.beginPath();
      path(c);
      c.stroke();
    }
    c.restore();
  }
};

// ── H.11 to H.13 ──
const FRAGE_DU = [252, 1010, 560];
const suche = (t, s) => { // what the holes show: [from, pattern(u), seconds it takes to draw]
  const g = s.r('H.13');
  const plan = [[g - 0.05, SUCHE.quadrat, 0.42], [g + 0.72, SUCHE.spirale, 0.62], [g + 1.55, SUCHE.frage, 0.42], [g + 1.98, SUCHE.quadrat, 0.18], [g + 2.2, SUCHE.spirale, 0.2], [g + 2.42, SUCHE.kreis, 0.34]];
  return (h, i) => {
    const late = 0.12 * ((i * 37) % 11) / 11; // every hole decides for itself
    const n = plan.findLastIndex(([from]) => t >= from + late);
    if (n < 0) return i === 0 ? 0.35 + 0.35 * (0.5 + 0.5 * Math.sin((t - s.r('H.12')) * 5.2 - 1.4)) * lin(s.r('H.12') + 0.1, s.r('H.12') + 0.5, t) : 0;
    const [from, muster, dur] = plan[n];
    const now = muster(clamp((t - from) / dur))(h, i);
    const last = n ? plan[n - 1][1](1)(h, i) : 0;
    return Math.max(now, last * (1 - lin(0, 0.16, t - from - late)));
  };
};
const lochlicht = (now, s) => { // a lamp needs a few frames to get bright and to go out
  const all = [0, 1, 2, 3, 4].map((n) => lochRoh(now - n / 30, s));
  return (h, i) => all.reduce((sum, f) => sum + f(h, i), 0) / 5;
};
const lochRoh = (now, s) => {
  const t = Math.round(now * 30) / 30; // whole frames: 127 lamps that change by themselves would look like a jump at the seam
  const [a, b] = [s.r('H.11'), s.r('H.12')];
  if (t < b + 0.06) {
    const waves = [s.w('For how long') - 0.02, s.w('how long') - 0.02, s.w('long', 0) - 0.02].map((from) => (t - from) * 2.5);
    const fade = 1 - lin(b - 0.1, b + 0.06, t);
    return (h) => fade * Math.min(1, waves.reduce((sum, front) => sum + (front > 0 && front < 2.3 ? SUCHE.welle(front)(h) : 0), 0)) ;
  }
  return suche(t, s);
};
function h11(ctx, t, s, { du: ich = 1 } = {}) {
  const share = lin(s.a, s.b, t);
  stimmeGross(ctx, t, { muster: lochlicht(t, s) });
  if (!ich) return;
  layer(ctx, { x: 0, y: 0, z: 1 + 0.06 * share }, 1.2, (c) => {
    const [x, y, h] = FRAGE_DU;
    c.drawImage(simsNacht(), -120, 962);
    form(c, [[x - 46, y - 6], [x + 44, y - 6], [x - 250, y + 74], [x - 420, y + 74]], rgba('#05061c', 0.7)); // the plate shines from the right, the shadow falls to the left and towards us
    halo(c, x + 120, y - 300, 420, '#8fe6ff', 0.16);
    du(c, x, y, h, { t, back: 1, l: 0, r: 0.9, shade: 1, nod: 0.75, turn: 0.55, raise: 0.05 });
  });
}

// ── H.14, H.15 ──
const RING = RUND.r * 0.69;
const obenBild = (ctx, u = 1) => { // u: the boards come in one after the other, from above and from below
  for (let i = 0; i < 11; i += 1) { const e = s2(clamp((u - Math.abs(i - 6.5) * 0.045) / 0.68)); if (e > 0) ctx.drawImage(dieleOben(i), -60 + i * 148, -20 + (i % 2 ? -1 : 1) * (1 - e) * 1140); }
  const e = s2(clamp((u - 0.3) / 0.7));
  ctx.drawImage(kanteOben(), 1562 + (1 - e) * 420, -20);
};
const kreisDreh = (t, s) => (t - s.a) * 0.62;
function h14(ctx, t, s) { obenBild(ctx); h14oben(ctx, t, s); }
const RING14 = { x: 1060, y: 476, r: 396 }; // the whole circle, with air above it: a perfect circle must not touch the edge
function h14oben(ctx, t, s, { u = 1 } = {}) { // the ring, and you on the board that brings you in
  const sinkt = s2(u);
  const [x, y, r] = [mix(RUND.x, RING14.x, sinkt), mix(RUND.y, RING14.y, sinkt), mix(RING, RING14.r, sinkt)];
  const da = s2(clamp(u / 0.3));
  halo(ctx, x, y, 660, '#8fe6ff', 0.34 * s2(clamp(u * 1.5 - 0.5)));
  lichtkreis(ctx, x, y, r, { wide: 0.055, a: da });
  const e = s2(clamp((u - 0.045) / 0.68));
  if (e > 0) duOben(ctx, x - 4, y + 6 + (1 - e) * 1140, 0.72, { t, kopf: 0.5 * at(t, s.r('H.15') + 0.2, 0.9, q4) - 0.12 * Math.sin(t * 1.3), schwung: osc(t, 0.1, 1, 2.4) });
  const a = -2.5 + kreisDreh(t, s);
  const f = s2(lin(0.6, 1, u));
  if (f > 0) flocke(ctx, x + Math.cos(a) * r, y + Math.sin(a) * r, 1.5 * f, a * 1.0);
}

// ── H.16 ──
const SENKEL = amSchuh(-58, -462); // where the lace comes out, on top of the tongue
const senkelEnde = (t) => 0.42 * Math.cos((t - 40.4) * 4.1) * Math.exp(-(t - 40.4) * 0.22);
function h16(ctx, t, s, { nur = '', dx = 0, dy = 0 } = {}) {
  const share = lin(s.a, s.b, t);
  if (nur !== 'hand') {
    ctx.drawImage(bodenWeich(), -200 - 30 * share, -100, W + 400, H + 200);
    ctx.drawImage(kreisWeich(), 20 - 30 * share, 456, 1500, 760);
    if (!nur) ctx.drawImage(pfostenWeich(), 1390 - 60 * share, -60, 760, H + 120);
  }
  if (nur === 'boden') return;
  ctx.save();
  ctx.translate(dx, dy);
  const k = 1 + 0.03 * share;
  const [px, py] = [632, 200]; // it swings in your grip
  ctx.translate(px, py);
  ctx.rotate(0.03 * Math.sin((t - s.a) * 2.3 + 0.6));
  ctx.scale(k, k);
  ctx.translate(-px, -py);
  ctx.drawImage(handSchuh(), SCHUHBILD.x, SCHUHBILD.y, SCHUHBILD.w, SCHUHBILD.h);
  // the lace, late and lazy
  const [ex, ey] = SENKEL;
  for (const [from, long, lean, late, wide] of [[14, 390, 0.34, 0.16, 12], [-10, 560, -0.05, 0, 13]]) { // two loose ends, each with its own mind: the lower a piece hangs, the later it knows
    const a = (d) => lean * (1 - 0.4 * d) + senkelEnde(t - late - 0.34 * d) * (0.5 + 0.55 * d);
    const pts = [[ex + from, ey], [ex + from * 2.6, ey - 30]];
    let [x, y] = [ex + from * 2.2, ey + 18];
    for (let i = 0; i < 6; i += 1) { pts.push([x, y]); const w = a(i / 5); x += (long / 5) * Math.sin(w); y += (long / 5) * Math.cos(w); }
    ctx.save(); ctx.globalAlpha *= 0.45; senkel(ctx, pts.map(([x1, y1]) => [x1 + 16, y1 + 12]), wide, { color: '#0b0a2a', dark: '#0b0a2a' }); ctx.restore();
    senkel(ctx, pts, wide);
    const [[bx, by], [tx, ty]] = pts.slice(-2);
    const w = Math.atan2(tx - bx, ty - by);
    form(ctx, limb([[tx, ty], [tx + 34 * Math.sin(w), ty + 34 * Math.cos(w)]], [wide * 0.75, wide * 0.6]), '#b98a4c', sh(tx + 10, 0, tx - 8, 0, '#fff0c4', 0.9));
  }
  ctx.restore();
}

// ── H.17 to H.19 ──
const fahrt = (t, s) => 1120 * at(t, s.r('H.19') + 0.1, 1.7, s2);
const lackKante = (t, s) => mix(-1500, -250, lin(s.r('H.19') + 0.9, s.w('ever draw') + 0.05, t)); // glides, in heights of the post
function h17(ctx, t, s, { x, zoom, scharf = 1 } = {}) {
  const share = lin(s.a, s.r('H.19'), t);
  const line = at(t, s.w('A line') - 0.1, 0.8, s2);
  const date = lin(s.w('a date') - 0.05, s.w('a date') + 0.45, t);
  makro(ctx, {
    y: fahrt(t, s), zoom: zoom ?? 1 + 0.09 * share, x: x ?? MAKRO.x, scharf, marks: 0, malen: (c) => {
      const kommt = at(t, s.w('a child') - 0.45, 0.8, xo); // it comes up from below, the first thing it does is grow
      const steps = [s.w('getting taller') - 0.1, s.w('taller') - 0.05, s.w('taller') + 0.42];
      const wie = steps.reduce((sum, from) => sum + at(t, from, 0.36, (u) => bk(u, 1.2)), 0);
      const top = MAKRO.marken;
      const i = Math.min(2, Math.floor(clamp(wie, 0, 2.999)));
      for (let n = 0; n < 3; n += 1) marke(c, n, 1);
      if (kommt > 0) lichtkind(c, 214, mix(1200, mix(top[i], top[i + 1], wie - i), kommt), { frisur: clamp(steps.reduce((sum, from) => sum + at(t, from + 0.02, 0.3, s2), 0), 0, 3), t });
      marke(c, 3, line, date);
      lack(c, lackKante(t, s), { t });
    },
  });
  // light at a low angle: it glides over the wood
  if (t < ZEIT.los + 0.2) stift(ctx, t); // it leaves from between the fingers
  hand19(ctx, t, s);
  if (!stiftWeg && t >= ZEIT.los + 0.2) stift(ctx, t);
}
/** The pencil: where it is and how it lies. It touches, slips, falls */
const STIFT = 620;
const stiftHand = (t, s) => {
  const [touch, slip] = [s.w('ever draw') + 0.12, s.w('draw another') + 0.12];
  const come = at(t, touch - 1.2, 1.15, s2);
  const rutsch = at(t, slip, 0.42, xo);
  const weg = at(t, slip + 0.75, 0.7, xi);
  return { tip: [mix(2150, 700, come) + 520 * rutsch + 500 * weg + 6 * Math.sin(t * 31) * lin(touch, touch + 0.1, t) * (1 - lin(slip, slip + 0.1, t)), mix(1000, 372, come) + 150 * rutsch + 500 * weg], los: slip + 0.36, rutsch };
};
const HAND = { look: WHO.you.look, pose: POSE.pinch3, side: 'right', yaw: 62, roll: -62, pitch: 6, l: 0.9, r: 0.1, top: 0.4 };
const halten = (t, s) => { const { tip } = stiftHand(t, s); return [tip[0] + 330, tip[1] + 120]; };
let ZEIT = {}; // the moments of the voice that two shots share
let stiftWeg = false; // while a transition runs it paints the pencil itself
/** The pencil without a hand: it falls, makes its cross and is gone. The camera falls with it */
const KASTEN20 = () => { const K = landKamera(0); return (a, b) => K.xy(KREUZ[0] + a, 0, KREUZ[1] + b); };
const stift = (ctx, t) => {
  const { los, auf } = ZEIT;
  if (t < los || t > auf + 1.4) return;
  const at20 = KASTEN20();
  let lang = 470;
  const weg = [[auf, -1, 1.05], [auf + 0.2, 0.95, -0.95], [auf + 0.3, 1.15, 1.2], [auf + 0.5, -0.9, -1]]; // the four ends of the cross
  let tip;
  let roll;
  if (t < auf) {
    const u = lin(los, auf, t);
    const [x1, y1] = at20(-1, 1.05);
    tip = [mix(1250, x1, s2(u)), mix(828, y1, u * u) - 90 * Math.sin(Math.PI * u)];
    roll = mix(147.5, 118 - 360, u * u * (1.6 - 0.6 * u));
    lang = mix(550, 470, u);
  } else {
    const n = Math.min(2, Math.max(0, weg.findLastIndex(([from]) => t >= from)));
    const u = s2(lin(weg[n][0], weg[n + 1][0], t));
    tip = at20(mix(weg[n][1], weg[n + 1][1], u), mix(weg[n][2], weg[n + 1][2], u));
    if (n === 1) tip[1] -= 40 * Math.sin(Math.PI * u);
    const fort = lin(auf + 0.55, auf + 1.35, t); // it bounces off and leaves
    tip = [tip[0] + 900 * fort, tip[1] - 520 * fort + 1750 * fort * fort];
    roll = 118 + 14 * Math.sin((t - auf) * 14) * (1 - fort) - 420 * fort;
  }
  const r = (roll * Math.PI) / 180;
  if (t >= auf - 0.12) { const near = lin(auf - 0.12, auf, t) * (1 - lin(auf + 0.55, auf + 0.9, t)); ctx.save(); ctx.globalAlpha *= 0.35 * near; form(ctx, limb([[tip[0], tip[1]], [tip[0] + 330, tip[1] - 60]], [3, 20]), '#2a2560'); ctx.restore(); }
  bleistift(ctx, tip[0] - Math.cos(r) * lang / 2, tip[1] - Math.sin(r) * lang / 2, lang, { roll, l: 0.9, r: 0.2, top: 0.6 });
};
const hand19 = (ctx, t, s) => {
  const { tip } = stiftHand(t, s);
  const { los } = ZEIT;
  if (tip[0] > 2120) return;
  const [hx, hy] = halten(t, s);
  const open = at(t, los, 0.3, xo);
  hand(ctx, hx, hy, 560, { ...HAND, pose: mixPose(POSE.pinch3, POSE.relaxed, open), elbow: [hx + 900, hy + 620], holds: t < los ? bleistift.held({ at: [180, 0] }) : null });
};

// ── H.20 ──
const steigt = (t, s) => at(t, s.w('people in') - 0.05, 2.7, s2);
function h20(ctx, t, s) {
  land(ctx, t, { hoch: steigt(t, s) + 0.02 * lin(s.a, s.b, t) * (1 - steigt(t, s)), kreuz: lin(ZEIT.auf, ZEIT.auf + 0.5, t) });
  if (!stiftWeg) stift(ctx, t);
}
// ── H.21 ──
function h21(ctx, t, s, { pille = 1 } = {}) {
  palme(ctx, t, { pille, glatt: at(t, s.w('keeps you young') - 0.2, 1.5, s2), share: lin(s.a, s.b, t) });
}

// ── H.22 to H.24 ──
const strahlKamera = (t, s) => {
  const hoch = at(t, s.r('H.23') - 0.1, 1.5, s2);
  const runter = at(t, s.r('H.24') - 0.25, 1.7, s2);
  const eins = [0.9, 3.0, -5.5, -0.2, 560];
  const zwei = [0.2, 15, -9, -0.2, 470];
  const drei = [1.3, 3.3, 12.5, -0.12, 452];
  const [x, y, z, pitch, cy] = eins.map((v, i) => mix(mix(v, zwei[i], hoch), drei[i], runter));
  return kamera({ x: x - 0.1 * lin(s.a, s.b, t), y, z: z + 0.5 * lin(s.a, s.b, t), pitch, f: 1050, cx: mix(960, 900, runter), cy });
};
function h22(ctx, t, s, options = {}) {
  const g = s.r('H.23');
  strahl(ctx, t, strahlKamera(t, s), {
    linie: at(t, s.a - 0.35, 1.3, s2) , titel: lin(s.a - 0.2, s.a + 0.35, t),
    zahlen: 3 * lin(g + 0.35, g + 1.5, t), wander: lin(s.r('H.24') - 0.45, s.r('H.24') + 1.9, t), sitz: 1, ich: { x: -1.35, z: 0.1 }, ...options,
  });
}
// ── H.25 ──
const TIER = [640, 905, 1.12];
const BANANENPLATZ = [1640, 726];
const armHalt = (t) => at(t, 74.66 - 1.5, 0.6, bk);
const tierStand = (t) => { // times of the voice: Saint 70.28, hundred 72.22, ninety 72.75, looks forward 73.7, lunch 74.66
  const { G } = ZEIT;
  const [a, b, lunch] = [G('hundred and ninety') - 0.35, G('ninety') + 0.35, G('lunch')];
  const hals = 0.22 * at(t, G('Saint Helena') - 0.3, 1.2, s2) + 0.38 * at(t, G('looks forward') - 0.2, 0.9, s2) + 0.4 * at(t, lunch - 0.35, 0.7, s2);
  return { t, licht: 7 * lin(a - 0.6, b, t), schrift: lin(b - 0.2, b + 0.15, t), hals, kauen: lin(lunch + 0.3, lunch + 0.5, t) };
};
function h25(ctx, t, s, { land: up = 1, himmel = true, meer = true, tier = 1 } = {}) {
  insel(ctx, t, { u: up, himmel, meer });
  haeuschen(ctx, 118, 772 + (1 - up) * 620, 62);
  ctx.save(); ctx.globalAlpha *= 0.5 * up ** 3; form(ctx, (q) => q.ellipse(TIER[0] - 40, 900, 640, 46, 0, 0, 7), '#141238'); ctx.restore();
  if (tier) {
    schildkroete(ctx, ...TIER, tierStand(t));
  }
  scaled(ctx, 1772, 902 + (1 - up) * 620, 1, (c) => du(c, 0, 0, 262, { t, shoe: false, arms: 'hold', raise: 0.62 * armHalt(t, s), turn: 0.6, nod: 0.7, l: 1, r: 0.7, thing: (k) => banane(k, 50, 6, 170, -1.1) }), 0, true);
}

// ── H.26 to H.28 ──
const fuell = (t, s) => (i) => { const u = kf(t, [[s.a - 0.1, 0.12], [s.a + 0.5 + i * 0.05, 0.34, q4], [s.w('fewer') + 0.1 + (i % 3) * 0.07, 0.93, s2], [s.w('fewer') + 0.55 + (i % 3) * 0.07, 1, bk]]); return i === GLAS.voll ? mix(u * 0.79, 1, at(t, s.w('one in ten') - 0.25, 0.75, s2)) : u; };
const wende = (t, s) => (i) => at(t, s.r('H.27') + 0.05 + i * 0.055, 0.75, (u) => bk(s2(u), 0.6));
const leuchtet = (t, s) => at(t, s.w('saving room') - 0.35, 1.5, s2);
const himmelStreifen = (t) => (c) => c.drawImage(morgenStreifen(), -40 - t * 6 % 40, 150, W + 100, 430);
/** The camera in front of the shelf: all ten, then the one that runs over, then the backs of the labels, then the strip across all of them. [zoom, x, y] = what stands in the middle of the picture */
const kamera26 = (t, s) => {
  const [voll, warum, raum] = [s.w('fewer'), s.r('H.27'), s.w('saving room')];
  const halte = [[s.a - 0.7, 1.0, 960, 430], [voll - 0.45, 1.03, 960, 430], [voll + 1.35, 1.34, GLAS.x(GLAS.voll) - 40, 372], [warum - 0.12, 1.38, GLAS.x(GLAS.voll) - 30, 372], [warum + 0.85, 1.06, 960, 480], [raum - 0.55, 1.2, 860, 520], [raum + 0.55, 1.0, 960, 430], [s.b + 1, 1.0, 960, 430]];
  const [z, x, y] = [1, 2, 3].map((n) => kf(t, halte.map((k, i) => (i ? [k[0], k[n], s2] : [k[0], k[n]]))));
  return { z, x, y };
};
/** Draw something at the depth of the shelf (tief 1) or behind it (tief < 1) */
const vor26 = (ctx, t, s, tief, draw) => {
  const k = kamera26(t, s);
  const z = 1 + (k.z - 1) * tief;
  const [x, y] = [960 + (k.x - 960) * tief, 430 + (k.y - 430) * tief];
  scaled(ctx, 960 - x * z, 430 - y * z, z, draw);
};
function h26(ctx, t, s, { wand = true } = {}) {
  if (wand) vor26(ctx, t, s, 0.35, wandHinten);
  vor26(ctx, t, s, 1, (c) => {
    const l = leuchtet(t, s);
    glaeser(c, t, { wand: false, stand: fuell(t, s), dreh: wende(t, s), leer: l, streifen: himmelStreifen(t), schild: lin(s.w('fewer') + 0.25, s.w('fewer') + 0.6, t) * (1 - lin(s.r('H.27') - 0.1, s.r('H.27') + 0.2, t)) });
    if (l > 0) halo(c, 960, 262, 1000, '#fff3cf', 0.35 * l, { flat: 0.28 });
  });
}

// ── H.29 ──
const NAHT = { x: 960, y: 430, r: 400 };
const durch = (t, s) => at(t, s.r('1.01') - 0.94, 0.9, s2); // the camera glides up to the pearl
/** The bare pearl, as far as the gloss has already run round the ball. u 0..1 */
const blank = (ctx, u) => {
  if (u <= 0 || u >= 1) return;
  const { x, y, r } = NAHT;
  const w = mix(-1, 1, u);
  const punkt = (seite, a) => { const [px, py] = [seite * r * 1.004 * Math.cos(a), r * 1.004 * Math.sin(a)]; const n = -0.34; return [x + px * Math.cos(n) - py * Math.sin(n), y + px * Math.sin(n) + py * Math.cos(n)]; };
  const winkel = Array.from({ length: 41 }, (_, i) => -Math.PI / 2 + (Math.PI * i) / 40);
  const vorn = winkel.map((a) => punkt(w, a));
  ctx.save();
  ctx.beginPath();
  [...vorn, ...winkel.toReversed().map((a) => punkt(-1, a))].forEach(([px, py], i) => (i ? ctx.lineTo(px, py) : ctx.moveTo(px, py)));
  ctx.clip();
  perle(ctx, x, y, r, { glow: 0 });
  ctx.restore();
  ctx.save();
  ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.clip();
  const hell = Math.min(1, u * 8, (1 - u) * 8);
  for (const [col, dick] of [[rgba('#8fe6ff', 0.3 * hell), 60], [rgba('#ffffff', 0.55 * hell), 26], [rgba('#ffffff', hell), 9]]) form(ctx, limb(vorn, winkel.map((a) => 2 + dick * Math.cos(a))), col);
  ctx.restore();
};
const BRETT = 792; // the back edge of the board: the shelf of the glasses, then the ledge you stand on
const WARTET = 280; // where you stop
const reicht = (t, s) => at(t, s.w('superintelligence') + 0.24, 1.75, s2); // the hand glides: no start you could feel, no stop
const gang = (t, s) => { const [von, bis] = [s.a - 0.6, s.a + 0.95]; const u = clamp((t - von) / (bis - von)); return { x: mix(-90, WARTET, u < 0.8 ? u / 0.9 : (0.8 + (u - 0.8) - ((u - 0.8) ** 2) / 0.4) / 0.9), amp: 1 - s2(lin(0.8, 1, u)) }; };
const ich29 = (ctx, t, s) => {
  const h = 306;
  const y = 852;
  const { x, amp } = gang(t, s);
  const nah = reicht(t, s);
  const halt = at(t, s.w('would you') - 0.34, 0.95, (u) => bk(s2(u), 0.5));
  form(ctx, [[x - 24, y - 4], [x + 24, y - 4], [x - 100, y + 25], [x - 220, y + 25]], rgba('#0a0b2c', 0.25 + 0.4 * nah)); // the light comes from the hand
  duZoegerst(ctx, x, y, h, { t, halt, ph: (x - WARTET) / (0.6 * h) + 0.2, amp, l: 0.15, r: stufe(mix(0.35, 1, nah)), nod: 0.75 * at(t, s.w('superintelligence') + 0.3, 0.9, bk), turn: 0.92, lean: 0.35 * at(t, s.w('hand you'), 0.8, bk) + 0.25 * halt, shade: 0.6, swing: osc(t, 0.05, 1, 2) + 0.16 * Math.sin((t - s.w('hand you')) * 6) * Math.exp(-Math.max(0, t - s.w('hand you')) * 1.8) * lin(0, 0.3, t - s.w('hand you')) });
};
const offen29 = (t, s) => at(t, s.a + 0.42, 0.75, s2);
/** The hole in the middle of the voice, black until the light of the pearl comes. a = how black */
const schwarz29 = (ctx, auf, a) => { if (a > 0 && auf > 0) form(ctx, circlePts(PFORTE.x, PFORTE.y, auf * PFORTE.loch), rgba('#04061c', a)); };
const ort29 = (ctx, t, { auf = 0, an = 1 } = {}) => { pforte(ctx, t, { auf, an }); ctx.drawImage(brettNacht(), -120, BRETT); };
/** The hand of the machine comes out of the round voice and offers you the pearl. You lift your palm: wait. Then the camera glides up to the pearl, until it is alone */
function h29(ctx, t, s) {
  const u = durch(t, s);
  const g = reicht(t, s);
  const auf = offen29(t, s);
  const size = 860 * mix(0.3, 1, g);
  const [hx, hy] = [mix(PFORTE.x + 84, 1036, g), mix(PFORTE.y + 40, 584, g)];
  const kommt = lin(0.015, 0.2, g); // out of the dark
  const arm = [mix(PFORTE.x + 250, PFORTE.x + 24, s2(g)), mix(PFORTE.y - 60, PFORTE.y + 4, g)];
  const griff = { auf: s2(lin(0.3, 1, g)), arm, schein: stufe(kommt), licht: stufe(kommt) };
  const ruhig = maschinenhand(null, 1036, 584, 860, { nurOrt: true }); // where the pearl lies when the hand has come
  const sanft = 1 + 0.045 * lin(s.a + 0.6, s.r('1.01') - 0.94, t);
  const nah = zoomTo({ s: sanft, x: ruhig.x * (1 - sanft), y: ruhig.y * (1 - sanft) }, { s: NAHT.r / ruhig.r, x: NAHT.x - (ruhig.x * NAHT.r) / ruhig.r, y: NAHT.y - (ruhig.y * NAHT.r) / ruhig.r }, u);
  form(ctx, box(0, 0, W, H), NACHT);
  const welt = (c, draw) => scaled(c, nah.x, nah.y, nah.s, draw);
  if (u < 0.999) {
    welt(ctx, (c) => {
      ort29(c, t, { auf });
      const [lx, ly] = [mix(PFORTE.x, ruhig.x, g), BRETT + 44];
      halo(c, lx - 40, ly, 760, '#a9d8f4', 0.5 * kommt, { flat: 0.1 });
      bodenSchatten(c, lx + 40, ly + 8, 380 * mix(0.5, 1, g), 24, 0.85 * lin(0.2, 0.8, g));
    });
    const dunkel = s2(lin(0.1, 0.85, u));
    if (dunkel > 0) form(ctx, box(0, 0, W, H), rgba(NACHT, dunkel));
  }
  // the hand sinks away below the pearl and lets it float
  const weg = 2.1 * u ** 2.4;
  const glanz = s2(lin(0.12, 0.96, u)); // the gloss runs round the ball and takes the street with it, what stays is the bare pearl
  const kugel = (c, x, y, r) => {
    if (u >= 1) return perle(ctx, NAHT.x, NAHT.y, NAHT.r);
    return scaled(c, x, y, r / NAHT.r, (q) => { q.translate(-NAHT.x, -NAHT.y); perle(q, NAHT.x, NAHT.y, NAHT.r, { glow: mix(0.55 * kommt, 1, u), innen: glanz < 1 ? strasseInPerle : null }); blank(q, glanz); });
  };
  if (u >= 1) { kugel(ctx); return; }
  welt(ctx, (c) => {
    c.save();
    if (g < 1) { c.beginPath(); if (auf >= 1) c.rect(-W, -H, W + PFORTE.x, 3 * H); c.arc(PFORTE.x, PFORTE.y, Math.max(1, auf * PFORTE.loch), 0, 7); c.clip(); }
    maschinenhand(c, hx, hy, size, { ...griff, kugel, weg });
    c.restore();
    schwarz29(c, auf, 1 - s2(kommt));
  });
  if (u < 0.95) { ctx.save(); ctx.translate(-420 * weg, 160 * weg); welt(ctx, (c) => ich29(c, t, s)); ctx.restore(); }
}

// ── the ways from one picture into the next ──
let regalSeite = null;
const uebergang = {
  // the pearl comes nearer until we are in it. What shines in it first is already the valley
  h01: { lead: 0.75, dur: 1.4, fn(ctx, u, before, after, t) {
    const e = s2(u);
    const m = mond(t);
    const r = m.r * (1 + 3.1 * e ** 1.6);
    const [x, y] = [mix(m.x, 960, e), mix(m.y, 500, e)];
    const k = r / m.r;
    ctx.save(); ctx.translate(x - m.x * k, y - m.y * k); ctx.scale(k, k); before(ctx); ctx.restore();
    const da = s2(clamp(u / 0.45));
    if (da <= 0) return;
    ctx.save();
    ctx.beginPath(); ctx.arc(x, y, r * 0.995, 0, 7); ctx.clip();
    ctx.globalAlpha *= da;
    const [oben, unten] = [Math.max(0, y - r), Math.min(H, y + r)]; // the valley always fills the ball
    const z = Math.max(mix(0.46, 1, s2(clamp(u * 1.05))), ((unten - oben) / H) * 1.01 * (1 - 0.01 * e));
    ctx.translate(x - 960 * z, Math.max(unten - H * z, Math.min(oben, y - 500 * z))); ctx.scale(z, z);
    after(ctx);
    ctx.restore();
    ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.clip(); form(ctx, circlePts(x, y, r), null, orbIn(x, y, r, '#8fe6ff', 0.8 * da * (1 - e), 5)); ctx.restore();
  } },
  // the cursor turns and is the edge of light under your hat; the gap in the sky was the way into the dark hall
  // first it tips over, and nothing else moves. Then the camera goes through the gap: the hall stands upright in it from the start and only comes nearer
  h02: { lead: 0.75, dur: 1.35, fn(ctx, u, before, after, t, s) {
    if (u <= 0) return before(ctx);
    const [gx, gy] = gapCam(lin(s.a, s.b, t));
    const e = s2(clamp((u - 0.26) / 0.74));
    const vor = 1 + 0.9 * e * e; // the valley comes along a little, so that we fly and not only wipe
    ctx.save(); ctx.translate(gx * (1 - vor), gy * (1 - vor)); ctx.scale(vor, vor); h02(ctx, t, s, { strich: 0 }); ctx.restore();
    const cam = flurCam(t, { a: s.r('H.03'), b: s.r('H.04') });
    const [hx, hy] = [cam.x + HUT.x * cam.s, cam.y + (HUT.y + 2.7) * cam.s];
    const [x, y, k] = [mix(gx, hx, e), mix(gy, hy, e), mix(0.5, 1, e)];
    const kippt = bk(clamp(u / 0.3), 1.1);
    if (e > 0) {
      const [l, r, o, d] = [[gx - LUECKE.w / 2, -4], [gx + LUECKE.w / 2, W + 4], [gy - LUECKE.h / 2, -4], [gy + LUECKE.h / 2, H + 4]].map(([a, b]) => mix(a, b, e));
      const rund = Math.min((d - o) / 2, 52 + 520 * e) * (1 - e) ** 0.7;
      ctx.save();
      ctx.beginPath(); ctx.roundRect(l, o, r - l, d - o, rund); ctx.clip();
      ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.translate(-hx, -hy); after(ctx); ctx.restore();
      const blau = 1 - s2(clamp(e / 0.3)); // the blue of the gap is the dark of the hall, the lamps come on in it
      if (blau > 0) form(ctx, box(-10, -10, W + 20, H + 20), rgba('#122572', stufe(blau)));
      ctx.restore();
      ctx.save(); // the rim of the gap keeps its light while it opens
      ctx.globalAlpha *= 1 - s2(lin(0.5, 0.9, e));
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = mix(5, 26, e);
      ctx.beginPath(); ctx.roundRect(l, o, r - l, d - o, rund); ctx.stroke();
      ctx.restore();
    }
    const a = (1 - lin(0.86, 1, u)) * mix(blink(t, s.w('word')), 1, s2(clamp(u / 0.12)));
    cursor(ctx, x, y, mix(66, 116 * cam.s, e), a, { rot: (Math.PI / 2) * kippt, farbe: mixHex('#ffffff', '#ffe6ae', stufe(e)), w: mix(0.13, 0.047, e) });
  } },
  // into the intercom: its holes are the holes in the field in which a seed is missing
  h03: { lead: 0.8, dur: 1.4, fn(ctx, u, before, after, t, s) {
    const cam = flurCam(t, s);
    const [ax, ay, ar] = [cam.x + FLUR.anlage.x * cam.s, cam.y + FLUR.anlage.y * cam.s, FLUR.anlage.r * cam.s];
    const e = s2(clamp(u / 0.5));
    const k = (1500 / ar) ** e;
    const f = (k - 1) / (1500 / ar - 1);
    const [x, y] = [mix(ax, 960, f), mix(ay, 540, f)];
    const v = s2(clamp((u - 0.42) / 0.58));
    if (v < 1 && u < 0.62 && ar * k < 1180) { ctx.save(); ctx.translate(x - ax * k, y - ay * k); ctx.scale(k, k); before(ctx); ctx.restore(); }
    if (u > 0.12 && u < 0.62) { ctx.save(); ctx.globalAlpha *= lin(0.12, 0.25, u); anlage(ctx, x, y, ar * k, { muster: MUSTER.sprechen(t, 0.3 * (1 - e)), l: 1, right: 0.5, glow: 0.4 * (1 - e) }); ctx.restore(); }
    if (v <= 0) return;
    const rand = mix(-60, ACKER.horizon, v); // the plate tilts away from us and is black earth
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, rand + 1); ctx.clip(); ctx.translate(0, rand - ACKER.horizon); after(ctx); ctx.restore();
    if (v > 0.55) { ctx.save(); ctx.beginPath(); ctx.rect(0, rand, W, H); ctx.clip(); ctx.translate(0, rand - ACKER.horizon); after(ctx); ctx.restore(); }
    const deck = Math.min(lin(0, 0.1, v), 1 - s2(lin(0.6, 1, v)));
    form(ctx, box(-20, rand, W + 40, H + 60), rgba(mixHex('#3b2a3e', '#17112c', stufe(v)), deck), deck > 0.3 && sh(0, rand - 4, 0, rand + 130, '#b05a44', 0.8 * v * deck));
    const ziel = nachbarn();
    const [plR] = [ar * k]; // the holes start where the plate has them
    ctx.save(); ctx.beginPath(); ctx.rect(0, rand, W, H); ctx.clip(); // a hole is a hole in the earth: it sinks with the edge and never hangs in the sky
    LOCH.forEach(([lx, ly], i) => {
      const [zx, zy, zr] = ziel[i];
      const tief = mix((y + ly * plR + 60) / (H + 60), (zy - ACKER.horizon) / (H - ACKER.horizon), v); // 0 = at the edge, 1 = at the foot of the picture
      const [px, py, r] = [mix(x + lx * plR, zx, v), rand + tief * (H - rand), mix(plR * 0.045, zr, v)];
      if (deck > 0.02) { ctx.save(); ctx.globalAlpha *= v < 0.3 ? deck : Math.min(1, deck * 1.6); form(ctx, (q) => q.ellipse(px, py, r, r * mix(1, 0.42, v), 0, 0, 7), '#05040f'); ctx.restore(); }
    });
    ctx.restore();
  } },
  // the camera climbs through the roof of wheat, above it is the awning of your street
  h05: { lead: 0.75, dur: 1.2, fn(ctx, u, before, after, t) {
    const e = q4(u);
    const y = e * H;
    ctx.save(); ctx.translate(0, y); ctx.beginPath(); ctx.rect(0, -1, W, H + 2); ctx.clip(); before(ctx); ctx.restore();
    ctx.save(); ctx.translate(0, y - H); ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip(); after(ctx); ctx.restore();
    const dick = Math.sin(Math.PI * clamp(u)) ;
    if (dick > 0.02) ctx.drawImage(aehrenband(), -60 + 20 * Math.sin(t * 3), y - 210 * dick, W + 120, 420 * dick);
  } },
  // the camera moves past the door post back into the hall, to the voice
  h10: { lead: 0.6, dur: 1.0, fn(ctx, u, before, after) {
    const e = q4(clamp(u * 1.03));
    const D = W + 640;
    ctx.save(); ctx.translate(e * D, 0); ctx.beginPath(); ctx.rect(-4, 0, W + 4, H); ctx.clip(); before(ctx); ctx.restore();
    ctx.save(); ctx.translate(e * D - D, 0); ctx.beginPath(); ctx.rect(0, 0, W + 30, H); ctx.clip(); after(ctx); ctx.restore();
    if (e > 0 && e < 1) { pfosten(ctx, e * D - 290, -20, H + 20, 580, { size: 'nah', tone: 'nacht', side: 0.11, r: 0.8, l: 0.4 }); form(ctx, box(e * D - 14, 0, 14, H), '#ffffff', sh(e * D - 14, 0, e * D, 0, '#8fe6ff', 0.6)); }
  } },
  // the ring of holes stays where it is, the boards of the floor slide in below it
  h13: { lead: 0.55, dur: 1.25, fn(ctx, u, before, after, t, s) {
    before(ctx);
    if (u <= 0) return;
    obenBild(ctx, u);
    h14oben(ctx, t, { a: s.r('H.14'), r: s.r }, { u });
  } },
  // the lace of the shoe falls across the circle and takes the picture with it
  h15: { lead: 0.65, dur: 1.1, fn(ctx, u, before, after) {
    before(ctx);
    const w = mix(0.64, -1.22, q4(u));
    const lag = 0.32 * Math.sin(Math.PI * u);
    const [px, py] = [1500, -700];
    const pts = [0, 0.25, 0.5, 0.75, 1].map((v) => { const a = w + lag * v * v; const L = 2700 * v; return [px + L * Math.sin(a), py + L * Math.cos(a)]; });
    const line = spline(pts, 12);
    ctx.save();
    ctx.beginPath(); line.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.lineTo(line.at(-1)[0], 5000); ctx.lineTo(6000, 5000); ctx.lineTo(6000, -5000); ctx.lineTo(px, -5000); ctx.closePath(); ctx.clip();
    after(ctx);
    ctx.restore();
    form(ctx, limb(line.map(([x, y]) => [x - 26, y + 22]), line.map(() => 26)), rgba('#050720', 0.45));
    form(ctx, limb(line, line.map(() => 24)), '#f3e6c6', sh(0, 0, W, 0, '#c9ab86', 0.25));
    for (let i = 1; i < line.length - 1; i += 1) for (let n = 0; n < 5; n += 1) { const [a, b] = [line[i], line[i + 1]]; const [x, y] = [mix(a[0], b[0], n / 5), mix(a[1], b[1], n / 5)]; if (y > -20 && y < H + 20) form(ctx, limb([[x - 17, y - 9], [x + 17, y + 9]], [2.5, 2.5]), rgba('#a88a66', 0.7)); }
  } },
  // the shoe goes out of the picture, the focus jumps to the post behind it
  h16: { lead: 0.5, dur: 1.2, fn(ctx, u, before, after, t, s) {
    const e = q4(u);
    const share = lin(s.r('H.17'), s.r('H.19'), t);
    const from = { x: 1390 - 60 * lin(s.a, s.b, t) + 230, zoom: 300 / MAKRO.w };
    const zoom = mix(from.zoom, 1 + 0.09 * share, e ** 1.5);
    const x = mix(from.x, MAKRO.x, e);
    h16(ctx, t, s, { nur: 'boden' });
    const hin = s2(lin(0.3, 0.75, u));
    if (hin > 0) { ctx.save(); ctx.globalAlpha *= hin; makroHintenBild(ctx, x); ctx.restore(); }
    makro(ctx, { hinten: false, x, zoom, scharf: s2(lin(0.45, 0.95, u)), marks: 3 });
    const fern = 1 - s2(lin(0.05, 0.4, u));
    if (fern > 0) { const k = zoom / from.zoom; ctx.save(); ctx.globalAlpha *= fern; ctx.drawImage(pfostenWeich(), x - 230 * k, 540 - 600 * k, 760 * k, (H + 120) * k); ctx.restore(); }
    h16(ctx, t, s, { nur: 'hand', dx: -1700 * xi2(u), dy: 160 * e });
  } },
  // the pencil falls out of one picture into the next
  h19: { lead: 0.75, dur: 1.0, fn(ctx, u, before, after, t) {
    const e = s2(u);
    stiftWeg = true;
    ctx.save(); ctx.translate(0, -e * H); before(ctx); ctx.restore();
    if (e > 0) { ctx.save(); ctx.translate(0, (1 - e) * H); ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip(); after(ctx); ctx.restore(); }
    stiftWeg = false;
    stift(ctx, t);
  } },
  // one sheet comes up to us, its corners get round, it is a pill
  h20: { lead: 0.65, dur: 1.45, fn(ctx, u, before, after, t, s) {
    const voll = [960, 600, 2300, 3008]; // the sheet right in front of us: three rows of boxes are in the picture
    const share = lin(s.r('H.21'), s.r('H.22'), t);
    const zs = palmZoom(share);
    const pille = [PILLE.x, PILLE.y, PILLE.w * zs, PILLE.h * zs];
    const p = clamp(u / 0.52);
    const v = s2(clamp((u - 0.52) / 0.46));
    if (u < 0.52) before(ctx); else h21(ctx, t, { a: s.r('H.21'), b: s.r('H.22'), r: s.r, w: s.w }, { pille: 0 });
    if (u <= 0) return;
    if (u < 0.52) {
      ctx.save(); ctx.globalAlpha *= lin(0, 0.1, p); bogenFliegt(ctx, landKamera(1), s2(clamp((p - 0.1) / 0.9)), voll); ctx.restore();
      land(ctx, t, { hoch: 1, nur: true, klein: s2(lin(0, 0.24, p)) }); // whoever stands on it sinks into his box first
      return;
    }
    const nah = Math.min(1, v * 1.25); // the way across the picture is done before it is small, so it slips between the fingers and does not shrink there
    const [x, y] = [mix(voll[0], pille[0], nah), mix(voll[1], pille[1], nah)];
    const [w, h] = [2, 3].map((i) => voll[i] * (pille[i] / voll[i]) ** v);
    ctx.save(); ctx.translate(PILLE.x * (1 - zs), PILLE.y * (1 - zs)); ctx.scale(zs, zs); // as the hand is drawn, so the grain does not change when it lands
    blattPille(ctx, PILLE.x + (x - PILLE.x) / zs, PILLE.y + (y - PILLE.y) / zs, w / zs, h / zs, { rund: s2(clamp(v * 1.4)), druck: 1 - s2(lin(0.35, 0.85, v)), v });
    ctx.restore();
    daumenVorn(ctx, share, s2(lin(0.8, 1, v)));
  } },
  // the last crease of the hand, the one round the wrist, opens and is the line on which you answer
  h21: { lead: 0.55, dur: 1.25, fn(ctx, u, before, after, t, s) {
    before(ctx);
    if (u <= 0) return;
    const e = q4(u);
    const z = palmZoom(lin(s.a, s.b, t));
    const pts = LETZTE_FALTE.map(([x, y], i) => [mix(PILLE.x + (x - PILLE.x) * z, [300, 700, 1200, 1700][i], e), mix(PILLE.y + (y - PILLE.y) * z, [1400, 900, 300, -300][i], e)]);
    const long = s2(clamp(u / 0.22));
    const line = spline(pts, 16);
    const n = Math.max(3, Math.round(line.length * long));
    const breit = 11 * clamp(u / 0.2) + 1650 * clamp((u - 0.12) / 0.88) ** 1.8;
    const riss = limb(line.slice(0, n), line.slice(0, n).map((_, i) => breit * mix(1, 0.35, (1 - e) * (i / n))));
    form(ctx, limb(line.slice(0, n), line.slice(0, n).map((_, i) => (breit + 9 * clamp(u / 0.1)) * mix(1, 0.35, (1 - e) * (i / n)))), '#ffcf6a');
    ctx.save(); ctx.beginPath(); riss.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); ctx.clip(); after(ctx); ctx.restore();
    if (u < 0.3) form(ctx, riss, rgba('#ffcf6a', 1 - s2(lin(0.12, 0.3, u))));
  } },
  // the hill behind the 120 gets up
  h24: { lead: 0.7, dur: 1.4, fn(ctx, u, before, after, t, s) {
    const strich2 = { a: s.a, b: s.b, r: s.r, w: s.w };
    const K = strahlKamera(t, strich2);
    const e = s2(u);
    const T25 = { a: s.r('H.25'), b: s.r('H.26'), r: s.r, w: s.w };
    abendHimmel(ctx, mix(K.horizon, 560, e));
    insel(ctx, t, { himmel: false, land: false });
    const [hx, hy, hk] = K.p(HUEGEL.X, 0, HUEGEL.Z);
    const k0 = (HUEGEL.r * hk) / 520;
    const steigen = bk(lin(0.1, 0.95, u), 0.7);
    const [x, y, k] = [mix(hx, TIER[0], e), mix(hy + 60, TIER[1], steigen), mix(k0, TIER[2], e)];
    // the island comes along with it, so that it stands on its feet the whole way
    ctx.save(); ctx.translate(x, y); ctx.scale(k / TIER[2], k / TIER[2]); ctx.translate(-TIER[0], -TIER[1]);
    h25(ctx, t, T25, { land: s2(lin(0.05, 0.4, u)), himmel: false, meer: false, tier: 0 });
    ctx.restore();
    if (u > 0.05) schildkroete(ctx, x, y, k, { ...tierStand(t), beine: u > 0.15, kopf: s2(lin(0.15, 0.75, u)) });
    const gras = 1 - s2(lin(0.12, 0.55, u));
    if (gras > 0) { const [r, h] = [520 * k, (HUEGEL.h / HUEGEL.r) * 520 * k]; const by = y - 60 * (1 - u); const fuss = r * (1 + 0.08 * lin(0, 0.05, u)); ctx.save(); ctx.globalAlpha *= gras; form(ctx, (q) => blob(q, [[x - fuss, by + 40], [x - 0.86 * r, by - 0.5 * h], [x - 0.4 * r, by - 0.92 * h], [x, by - h], [x + 0.45 * r, by - 0.86 * h], [x + 0.9 * r, by - 0.42 * h], [x + fuss, by + 40]]), '#4f5a3e', sh(x + r, by - h, x - 0.4 * r, by, '#ffcf82', 0.75), sh(x - r, 0, x - 0.1 * r, 0, '#241f4a', 0.8)); ctx.restore(); }
    ctx.save(); ctx.translate(0, 1000 * xi3(u)); h22(ctx, t, strich2, { himmel: false, huegel: false, zahlen: 3 * (1 - lin(0, 0.3, u)), glanz: 1 - lin(0, 0.25, u) }); ctx.restore();
  } },
  // where the banana is, the evening sea turns to honey. The land goes down with everybody on it, ten glasses rise out of the sea and each takes its share along
  h25: { lead: 0.65, dur: 1.27, fn(ctx, u, before, after, t, s) {
    if (u <= 0) return before(ctx);
    const s26 = { a: s.r('H.26'), b: s.r('H.29'), r: s.r, w: s.w };
    insel(ctx, t, { land: false });
    const wand = s2(lin(0.42, 0.82, u)); // the evening sky and the wall are the same colours, one passes into the other
    if (wand > 0) { ctx.save(); ctx.globalAlpha *= wand; vor26(ctx, t, s26, 0.35, wandHinten); ctx.restore(); }
    goldmeer(ctx, t, { von: BANANENPLATZ[0], weit: 1950 * s2(lin(0, 0.46, u)), oben: 560 + 330 * s2(lin(0.62, 0.98, u)) });
    if (u > 0.3) {
      const tief = 660 * (1 - s2(lin(0.3, 0.88, u))); // how far below its place the shelf still is
      const ganz = s2(lin(0.72, 1, u));
      const { unten, boden, oben, voll, saft: ziel } = GLAS;
      const stand = (i) => { const y = mix(Math.max(oben + 6, 560 - tief), saftSpiegel(fuell(t, s26)(i), i), ganz); return (unten - boden - y) / (unten - boden - (i === voll ? oben + 6 : ziel)); };
      vor26(ctx, t, s26, 1, (c) => { c.translate(0, tief); glaeser(c, t, { wand: false, stand }); });
    }
    const sinkt = 940 * lin(0.14, 0.8, u) ** 2.2;
    if (sinkt < 900) { ctx.save(); ctx.translate(0, sinkt); h25(ctx, t, s, { himmel: false, meer: false }); ctx.restore(); }
  } },
  // the strip of empty room bends and closes: it is the circle of light round the voice. The glasses sink behind their shelf, the shelf is the ledge on which you come
  h28: { lead: 0.65, dur: 1.35, fn(ctx, u, before, after, t, s) {
    if (u <= 0) return before(ctx);
    const s26 = { a: s.r('H.26'), b: s.r('H.29'), r: s.r, w: s.w };
    const s29 = { a: s.r('H.29'), b: s.r('1.01'), r: s.r, w: s.w };
    regalSeite ??= canvas(W, H);
    const [regal, rc] = regalSeite;
    vor26(ctx, t, s26, 0.35, wandHinten);
    const an = s2(lin(0.86, 1, u));
    const dunkel = s2(lin(0.12, 0.66, u));
    if (dunkel >= 1) { pforte(ctx, t, { an, auf: offen29(t, s29) }); schwarz29(ctx, offen29(t, s29), 1); }
    else if (dunkel > 0) { ctx.save(); ctx.globalAlpha *= dunkel; pforte(ctx, t, { an: 0, auf: 0 }); ctx.restore(); }
    const e = s2(lin(0.08, 0.9, u));
    ctx.save();
    ctx.beginPath(); ctx.rect(-10, -10, W + 20, BRETT + 10);
    const luecke = 83 * (1 - s2(lin(0, 0.16, u))); // behind the full glass the strip has a gap, it closes first
    if (luecke > 0) ctx.rect(GLAS.x(GLAS.voll) - luecke, 0, 2 * luecke, 600);
    ctx.clip('evenodd');
    const { mitte } = streifenRing(ctx, e, { x0: -40, x1: W + 60, y: (GLAS.oben + 8 + GLAS.saft) / 2, d: GLAS.saft - GLAS.oben - 8, ring: { x: PFORTE.x, y: PFORTE.y, r: PFORTE.ring, d: 46 }, pic: { bild: morgenStreifen(), x: ((t * 6) % 40) * 0.95, y: 65, w: W - 38, h: 138 }, a: 1 - an });
    halo(ctx, mitte[0], mitte[1] + 60, 700, mixHex('#fff3cf', P.c1, stufe(e)), 0.3 * Math.sin(Math.PI * clamp(u)));
    ctx.restore();
    if (u < 0.74) {
      rc.reset();
      glaeser(rc, t, { wand: false, stand: fuell(t, s26), dreh: wende(t, s26), leer: 1 });
      for (let i = 0; i < 10; i += 1) { // each on its own, the outer ones first
        const v = lin(0.08 + 0.028 * (4.5 - Math.abs(i - 4.5)), 0.54 + 0.028 * (4.5 - Math.abs(i - 4.5)), u);
        const tief = 640 * v * v * (1.6 * v - 0.6 * v * v) - 12 * Math.sin(Math.PI * clamp(v * 3)) * (v < 0.34 ? 1 : 0);
        const [l, r] = [i ? GLAS.x(i) - 87 : 0, i < 9 ? GLAS.x(i) + 87 : W];
        if (tief < 640) ctx.drawImage(regal, l, 0, r - l, BRETT - Math.max(0, tief), l, tief, r - l, BRETT - Math.max(0, tief));
      }
      ctx.drawImage(regal, 0, BRETT, W, H - BRETT, 0, BRETT, W, H - BRETT);
    }
    halo(ctx, 960, 262, 1000, '#fff3cf', 0.35 * (1 - s2(lin(0, 0.4, u))), { flat: 0.28 }); // the light of the strip on the glasses
    const brett = s2(lin(0.14, 0.6, u));
    if (brett > 0) { ctx.save(); ctx.globalAlpha *= brett; ctx.drawImage(brettNacht(), -120, BRETT); ctx.restore(); }
    ich29(ctx, t, s29);
    if (u < 0.08) { ctx.save(); ctx.globalAlpha *= 1 - s2(u / 0.08); before(ctx); ctx.restore(); } // nothing moves yet
  } },
};
/** Which hole of the plate goes to which hole of the field: rows stay rows, left stays left */
const nachbarn = () => {
  const [von, nach] = [LOCH, saat()].map((all) => {
    const down = all.map((p, i) => [p[0], p[1], i]).sort((a, b) => a[1] - b[1]);
    return Array.from({ length: 15 }, (_, n) => down.slice(n * 9, n * 9 + 9).sort((a, b) => a[0] - b[0])).flat().map((p) => p[2]);
  });
  const all = saat();
  const out = [];
  von.forEach((i, n) => { out[i] = all[nach[n]]; });
  return out;
};
const xi2 = (u) => { const v = clamp((u - 0.02) / 0.62); return v * v * (0.4 + 0.6 * v); };
const xi3 = (u) => { const v = clamp((u - 0.05) / 0.75); return v * v; };
const weg = (key) => ({ k: 'fn', ...uebergang[key] });

export default (T) => { ZEIT = { los: T.G('draw another') + 0.48, auf: 54.66, G: T.G }; return [
  { id: 'H.01', draw: h01, out: weg('h01') },
  { id: 'H.02', draw: h02, out: weg('h02') },
  { id: 'H.03', draw: h03, out: weg('h03') },
  { id: 'H.04', draw: h04, out: weg('h05') },
  { id: 'H.06', draw: h06, out: weg('h10') },
  { id: 'H.11', draw: h11, out: weg('h13') },
  { id: 'H.14', draw: h14, out: weg('h15') },
  { id: 'H.16', draw: h16, out: weg('h16') },
  { id: 'H.17', draw: h17, out: weg('h19') },
  { id: 'H.20', draw: h20, out: weg('h20') },
  { id: 'H.21', draw: h21, out: weg('h21') },
  { id: 'H.22', draw: h22, out: weg('h24') },
  { id: 'H.25', draw: h25, out: weg('h25') },
  { id: 'H.26', draw: h26, out: weg('h28') },
  { id: 'H.29', draw: h29 },
]; };
