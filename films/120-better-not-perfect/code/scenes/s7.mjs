// Film #120, station 7 · the ending: the hall at night, then fifty years later. Rows S.01 to S.46 and the end picture.
// Light: the lamp of the hall, then the gold of the last evening sun, at the very end the hall at night again.
import {
  art, at, bk, blob, circlePts, clamp, dress, even, flatLook, form, glide, H, halo, memo, kf, lin, limb, mix, mixHex, morph, orb, orbIn, osc, P, personF, personS, q4, rgba, s2, scaled, sh, soft, spline, spring, type, W, worldDots, xo
} from '../../../../bausatz/index.mjs';
import { anlage, COAT, FLUR, HOLZ, kindF, kindS, lampe, lichtkreis, LOCH, loeffel, MUSTER, NACHT, perle, pfosten, schuh, SCHUH, senkel, strich, WARM, WHO, zettel } from '../lib/f120_teile.mjs';
import { hand, handAt, mixPose, POSE } from '../../../../bausatz/hands.mjs';
import { du, kamera, LEIT, leitbild, stimmeGross, SUCHE } from '../lib/hook_teile.mjs';
import { handBild, kante, loeffelMeer, schwenk, spalt, filmBild, stiftHand, werde, wolke, zweiFingerHand } from '../lib/s2_teile.mjs';
import { abendTreppe, geht, haendchen, hinein as inDing, kartenStapel, maedchen, milchstrasse, funkeln, posen, POSE3, STUFE } from '../lib/s3_teile.mjs';
import { schuhschachtel } from '../lib/s4_teile.mjs';
import * as B from '../lib/s7_teile.mjs';

const { poly, naht, nah, nur, blass, s16 } = B;
const zieh = (u) => 0.6 * u + 0.4 * u * u * (3 - 2 * u); // a slow camera that never quite stands
const zoom = (a, b, u) => Math.exp(mix(Math.log(a), Math.log(b), u));
const ruck = (u) => (u < 0.5 ? 4 * u ** 3 : 1 - (2 - 2 * u) ** 3 / 2); // sets off softly, lands softly, quick in between
/** The way of a camera along a thing that both pictures have. p, q = where the thing is in the old and in the new one: x, y, size */
const entlang = (u, p, q) => { const r = zoom(p[2], q[2], u); const k = (r - p[2]) / (q[2] - p[2]); return [mix(p[0], q[0], k), mix(p[1], q[1], k), r]; };
/** For folie: the frame of a picture that is drawn g times as large with its corner at (x, y) never shows an edge */
const ohneRand = (c, x, y, g) => {
  const [l, o, re, un] = [x, y, W - x - W * g, H - y - H * g];
  const tief = (d, lang) => d + Math.min(6 * d, 0.34 * lang * g);
  if (l > 0.1) B.verlauf(tief(l, W), 0, l, 0)(c);
  if (o > 0.1) B.verlauf(0, tief(o, H), 0, o)(c);
  if (re > 0.1) B.verlauf(W - tief(re, W), 0, W - re, 0)(c);
  if (un > 0.1) B.verlauf(0, H - tief(un, H), 0, H - un)(c);
};

// ═══ S.01–S.03 · it is late ═══
const spaet = {
  id: 'S.01',
  draw(ctx, t, s) {
    const an = s2(lin(0.12, 0.75, t - s.a));
    const drift = 1 + 0.065 * zieh(lin(s.a, s.b, t));
    const ring = q4(at(t, s.w('when to stop') - 0.25, 1.1, (x) => x));
    const warten = (h) => 0.34 * Math.max(0, Math.sin(t * 1.25 - h[2] * 0.62)) ** 2; // slow, like someone who waits
    const muster = (h, i) => { const o = MUSTER.offen(h, i) * clamp((ring * 1.15 - ((h[3] + 0.8) % 1)) * 14); return Math.max(warten(h) * (1 - 0.75 * ring), o) * an; };
    const kam = an > 0 ? drift : 1;
    const nick = 0.35 * at(t, s.w('very patient') - 0.2, 0.7) - 0.2 * at(t, s.w('when to stop'), 0.6);
    const ich = (c, flach) => du(c, 1398, 1012, 590, { t, l: 0.1, r: 1, turn: -0.75, nod: -0.35 + nick, swing: osc(t, 0.14, 1, 1.5), flach });
    nah(ctx, kam, 300, 760, (c) => {
      B.halle(c, t, { an, muster });
      if (an <= 0) return;
      // your shadow runs away from the lamp over the floor
      blass(c, an, () => nur(c, [[-140, naht(-140)], [W + 140, naht(W + 140)], [W + 140, H + 140], [-140, H + 140]], () => { c.save(); c.globalAlpha *= 0.6; c.drawImage(soft('s7 shade you', 1240, 360, (q) => { q.translate(1060, 200); q.transform(0.3, 0.34, 1.5, 0.16, 0, 0); du(q, 0, 0, 590, { t: 0, flach: '#2a0f2e', turn: -0.75, nod: -0.3 }); }, 5), 338, 812, 1240, 360); c.restore(); }));
      ich(c, an < 1 ? NACHT : null);
    });
    if (an > 0 && an < 1) blass(ctx, an, (c) => c.drawImage(B.folie((q) => nah(q, kam, 300, 760, (p) => ich(p, null))), 0, 0)); // the light comes up on you as on the wall: first a dark shape, never see-through
    // someone else's banister, close to the lens
    blass(ctx, an, (c) => c.drawImage(soft('s7 banister', 420, H + 200, (q) => { form(q, limb([[330, -40], [250, 420], [190, 1260]], [54, 62, 74]), '#170c26', sh(400, 0, 250, 40, '#c9783c', 0.55)); }, 12), 1610 + 30 * zieh(lin(s.a, s.b, t)), -90, 420, H + 200));
  },
};

// ═══ S.04–S.06 · the post grows into the night, and they are all sitting there ═══
const oben = (t, s) => {
  const u = q4(lin(s.a + 0.1, s.w('people') + 0.4, t));
  const v = zieh(lin(s.w('people'), s.b, t));
  return { pitch: mix(0.34, 0.462, u) + 0.004 * v, camY: mix(0.9, 6.27, u), camX: mix(1.2, 2.75, u) + 0.1 * v, f: zoom(640, 1430, u) * (1 + 0.035 * v), u };
};
/** The front of the post in the picture: where its foot is, and for every line of the picture its left and right edge */
const vorn = (t, s) => {
  const { pitch, camY, camX, f } = oben(t, s);
  const { x, b, z } = LEIT;
  const K = kamera({ y: camY, x: camX, pitch, f });
  return { fuss: K.p(x, 0, z)[1], reihe: (y) => { const h = camY + Math.tan(Math.min(1.553, Math.atan((H / 2 - y) / f) + pitch)) * z; return [K.p(x - b / 2, h, z)[0], K.p(x + b / 2, h, z)[0]]; } };
};
/** The hall sinks into the dark, only the post keeps its light. It grows until it is the one in the night */
spaet.out = { k: 'fn', lead: 0.4, dur: 1.15, fn(ctx, u, before, after, t, s) {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const d = 1 + 0.065 * zieh(lin(s.a, s.b, t));
  const [l0, r0, f0] = [300 + 570 * d, 300 + 702 * d, 760 + 124 * d]; // the post in the hall
  const neu = vorn(t, { ...s, a: s.r('S.04'), b: s.r('S.07') });
  const e = q4(lin(0.06, 0.74, u));
  before(ctx);
  form(ctx, B.ALLES, rgba('#070a24', s2(lin(0, 0.42, u))));
  const bild = B.folie(before);
  const n = 216;
  const hoch = mix(f0, neu.fuss, e) / n;
  for (let i = 0; i < n; i += 1) { const v = i / n; const [l1, r1] = neu.reihe(v * neu.fuss); const [l, r] = [mix(l0, l1, e), mix(r0, r1, e)]; ctx.drawImage(bild, l0, v * f0, r0 - l0, f0 / n, l, i * hoch, r - l, hoch + 0.8); }
  const da = s2(lin(0.5, 0.97, u));
  if (da > 0.004) { ctx.save(); ctx.globalAlpha *= da; ctx.drawImage(B.folie(after), 0, 0); ctx.restore(); }
  return undefined;
} };
const ringOben = (t, s) => { // where the ring of light hangs in the picture: x, y, radius
  const { pitch, camY, camX, f } = oben(t, s);
  const [x, y, k] = kamera({ y: camY, x: camX, pitch, f }).p(LEIT.x, LEIT.marken[4] + 1.12, LEIT.z);
  return [x, y, k * 1.08];
};
const pfostenNacht = {
  id: 'S.04',
  draw(ctx, t, s) {
    const { u, ...cam } = oben(t, s);
    const raum = at(t, s.w('left some') - 0.1, 1.1, s2);
    const weg = lin(s.r('S.05') + 0.1, s.w('saving') + 0.75, t);
    const kind = s.r('S.06');
    const wut = t - s.w('furious');
    leitbild(ctx, t, {
      ...cam, perle: null, figur: false, marks: 4,
      leute: (c, K) => {
        const top = LEIT.marken[4];
        const [mx, my, k] = K.am(-0.44, top);
        strich(c, mx, my, 0.88 * LEIT.b * k, { thick: 0.13 * k, seed: 7, color: '#150f2e', tilt: -0.004 });
        const corners = [K.am(-0.49, top + 2.5), K.am(0.49, top + 2.5), K.am(0.49, top + 0.07), K.am(-0.49, top + 0.07)];
        blass(c, raum, () => form(c, corners, null, orb((corners[0][0] + corners[1][0]) / 2, (corners[0][1] + corners[2][1]) / 2, 3.1 * k, '#ffe2a0', 0.95, 1.1), sh(corners[0][0] - 20, 0, corners[1][0], 0, '#ffd890', 0.4)));
        const auf = at(t, kind - 0.35, 0.8, xo);
        if (auf > 0) {
          const [rx, ry, r] = ringOben(t, s);
          const aus = 1 - lin(s.b - 0.52, s.b - 0.4, t);
          const stampf = Math.max(0, Math.sin(wut * 11)) * lin(0, 0.1, wut) * (1 - lin(0.62, 0.86, wut));
          lichtkreis(c, rx, ry, r * (0.6 + 0.4 * auf), { a: auf * aus, wide: 0.045 });
          blass(c, lin(0.1, 0.6, auf), () => B.traumKind(c, rx, ry + r * 0.93 - stampf * 14, r * 1.66, t, { wut: lin(0, 0.3, wut) }));
        }
        B.picknick(c, t, (share, h) => K.am(share, h), top + 0.05, { weg });
      },
    });
    // you, at the foot, while the camera leaves
    if (u < 0.6) { const e = lin(0, 0.6, u); du(ctx, 560 - 120 * e, 1052 + 1000 * e ** 1.5, 600 * (1 + 0.3 * e), { t, back: 1, l: 0.3, r: 1, nod: 0.9 * at(t, s.a + 0.1, 0.7), turn: 0.5, swing: osc(t, 0.12, 2, 1.6) }); }
  },
  out: werde({
    from: (t, s) => { const [x, y, r] = ringOben(s.b - 0.4, s); return circlePts(x, y, r, 120); }, to: () => circlePts(0, 0, 1, 120).map(([a, b]) => [470 + a * 210, 470 + b * 310]), open: 'form', push: 1.1, lead: 0.5, dur: 1.15,
    skin: (c, pts, e) => { form(c, pts, rgba(mixHex('#ffe2a0', '#232a5c', s16(e)), 0.9 * e)); c.save(); c.lineJoin = 'round'; for (const [w, a, b] of [[34 * e + 16, P.c2, '#7681ad'], [18 * e + 8, P.c1, '#eef1fb']]) { c.lineWidth = w; c.strokeStyle = mixHex(a, b, s16(e)); c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); c.stroke(); } c.restore(); },
  }),
};

// ═══ S.07–S.08 · WOW: the spoons fill from the horizon to us ═══
const hunger = {
  id: 'S.07',
  draw(ctx, t, s) {
    const heute = s.w('Tonight');
    const gold = 0.9 * lin(s.a + 0.35, heute + 0.1, t) ** 0.85 + 0.1 * lin(heute, heute + 0.5, t);
    const u = zieh(lin(s.a, s.b, t));
    loeffelMeer(ctx, t, { gold, hor: 300, vor: 2, zug: 1.2 * u, auge: mix(3.15, 4.0, u) });
    // the wave of light that runs through the rows
    const lauf = lin(0, 0.92, gold);
    const y = 300 + 560 * lauf ** 2.6;
    halo(ctx, 960, y, 1250, '#ffe2a0', 0.75 * Math.sin(Math.PI * lin(0, 1, gold)) ** 0.6, { flat: 0.1 });
    halo(ctx, 1060, 290, 1500, '#ff9d4a', 0.7 * gold, { flat: 0.36 });
    halo(ctx, 1060, 300, 620, '#fff0b8', 0.8 * gold, { flat: 0.4 });
    // the spoon in front, yours
    const voll = s2(lin(heute - 0.15, heute + 0.55, t));
    const [x, yy, z] = [470, 470 + 8 * Math.sin(t * 1.3), 620];
    loeffel(ctx, x, yy, z, { gold: voll * 0.86, funke: 0.8, long: 3.6 });
    const ab = lin(heute + 0.35, s.b + 0.35, t) ** 1.6;
    B.kaertchen(ctx, x + 10 + 1150 * ab, yy + mix(110, -90, voll) - 330 * ab, 320 * (1 + 0.3 * ab), { rot: -0.08 + 0.05 * Math.sin(t * 2) - 0.25 * ab });
  },
  out: werde({
    from: () => circlePts(0, 0, 1, 120).map(([a, b]) => [470 + a * 210, 470 + b * 310]), to: (t, s) => { const w = 700; const a = w * 0.31; const rot = 0.05 + 0.045 * Math.sin(s.b * 1.3 + 0.9); return [[-a * 0.5, -w * 0.05], [a * 0.5, -w * 0.05], [a, w * 0.13], [a, w * 0.92], [-a, w * 0.92], [-a, w * 0.13]].map(([x, y]) => [262 + x * Math.cos(rot) - y * Math.sin(rot), 236 + x * Math.sin(rot) + y * Math.cos(rot)]); }, open: 'form', push: 1.05, lead: 0.5, dur: 1.15, turn: 0.5,
    skin: (c, pts, e) => { form(c, pts, mixHex('#f6cf62', '#f1dcae', s16(e)), sh(60, 0, 300, 0, '#fffaf0', 0.75)); c.save(); c.lineJoin = 'round'; c.lineWidth = 46 * (1 - e); c.strokeStyle = '#7681ad'; if (e < 0.95) { c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); c.stroke(); } c.restore(); },
  }),
};

// ═══ S.09 · CHANGED TODAY ═══
const zeigher = {
  id: 'S.09',
  draw(ctx, t, s) {
    const auf = clamp(at(t, s.w('change it back') - 0.12, 0.95, (x) => bk(x, 1.3)), 0, 1.1);
    const zug = q4(lin(s.w('let us') - 0.25, s.w('change it back') + 0.45, t));
    const v = zieh(lin(s.a, s.b, t));
    // you, from behind, one foot in a sock: both hands at the string, left beside the coat
    const [x, y, h] = [1500, 1150, 640];
    const lehn = 0.09 * zug * (1 - 0.6 * at(t, s.w('change it back') + 0.7, 0.5));
    const [k, m, co, si] = [1.03 + 0.05 * v, h / 1000, Math.cos(lehn), Math.sin(lehn)];
    const strasse = ([px, py]) => [980 + (x + m * (px * co - py * si) - 980) / k, 420 + (y + m * (px * si + py * co) - 420) / k]; // place on the figure → place in the street
    const figur = ([px, py]) => { const [a, b] = [(980 + (px - 980) * k - x) / m, (420 + (py - 420) * k - y) / m]; return [a * co + b * si, b * co - a * si]; };
    const rechts = [mix(-92, -258, zug), mix(-690, -506, zug)]; // first hidden in front of the coat, then it reaches out and pulls too
    let links = rechts;
    nah(ctx, k, 980, 420, (c) => {
      c.drawImage(B.blaueStrasse(), -100, -100);
      const warm = at(t, s.w('change it back') + 0.5, 0.6);
      if (auf > 0.5) { form(c, circlePts(976, 402, 34, 40), '#ffd88e', orb(976, 402, 40, '#fff8d8', 0.9)); form(c, poly(973, 368, 6, 68), '#7a3f34'); halo(c, 976, 402, 190, '#ffcf8a', 0.6 * warm); }
      const [ex, ey] = B.neuesDach(c, auf);
      const wind = (i, a = 0.07) => a * Math.sin(t * 1.5 + i * 2.1);
      // smaller tags on everything new: awning, door, balcony, lamp
      for (const [x, y, w, i, line] of [[250, 736, 112, 1, 30], [470, 748, 104, 2, 34], [980, 710, 96, 3, 22], [1356, 318, 112, 4, 66], [1745, 566, 116, 5, 40], [1700, 700, 96, 6, 20]]) B.etikett(c, x, y, w, { sway: wind(i, 0.1), schnur: line, text: false, flip: i % 2 });
      // the string from the free corner of the roof to your hand
      const hand = strasse(rechts);
      const sag = mix(150, 6, zug) * (1 - lin(0.2, 0.7, auf)) + 120 * lin(0.5, 1, auf);
      const seil = spline([[ex, ey], [mix(ex, hand[0], 0.5), mix(ey, hand[1], 0.5) + sag], hand], 12);
      form(c, limb(seil, new Array(seil.length).fill(2.6)), '#ffeec8');
      const ende = spline([hand, strasse([rechts[0] - 12, rechts[1] + 60]), strasse([rechts[0] - 4 + 9 * Math.sin(t * 2.1), rechts[1] + 118])], 8);
      form(c, limb(ende, new Array(ende.length).fill(2.6)), '#ffeec8'); // what is left of it hangs down from your hand
      const lang = (i) => Math.hypot(seil[i][0] - seil[i - 1][0], seil[i][1] - seil[i - 1][1]);
      let [n, weg] = [seil.length - 1, (mix(188, 112, zug) * m) / k];
      for (; n > 1 && weg > lang(n); n -= 1) weg -= lang(n);
      const q = weg / lang(n);
      links = figur([mix(seil[n][0], seil[n - 1][0], q), mix(seil[n][1], seil[n - 1][1], q)]); // the other hand a bit further along the string
      if (auf < 0.98) B.etikett(c, mix(ex, hand[0], 0.16), mix(ey, hand[1], 0.16) + sag * 0.55, 128, { sway: wind(9, 0.12) - 0.4 * auf, schnur: 14, text: false });
    }, 0, 0);
    const arm = (S, E, T, o) => { const d = 30 / Math.hypot(T[0] - E[0], T[1] - E[1]); B.armP(ctx, x, y, h, [S, E, [mix(T[0], E[0], d), mix(T[1], E[1], d)]], WHO.you.look, o); }; // the middle of the hand lies on T
    ctx.save(); ctx.translate(x, y); ctx.rotate(lehn); ctx.translate(-x, -y);
    arm([112, -738], [136, -604 + 14 * zug], rechts, { l: 0, r: 0 }); // your arms are in front of you, so from behind the coat covers most of them
    arm([-112, -738], [mix(-204, -182, zug), mix(-606, -588, zug)], links);
    du(ctx, x, y, h, { t, back: 1, l: 1, r: 0.2, shoe: false, arms: 'none', turn: -0.45, nod: 0.35 + 0.3 * auf });
    ctx.restore();
    // the big one, right in front of us
    const nahSway = 0.045 * Math.sin(t * 1.3);
    if (t < s.b - 0.5) B.etikett(ctx, 262 - 50 * v, 236, 700, { sway: nahSway, schnur: 400 });
  },
  out: { // the tag comes at us, its front opens like a door, and behind it lies the sheet
    k: 'fn', lead: 0.5, dur: 1.2, fn(ctx, u, before, after, t, s) {
      const v = zieh(lin(s.a, s.b, Math.min(t, s.b)));
      const e = s2(u);
      const w = zoom(700, 3900, e);
      const [x, y] = [mix(262 - 50 * v, W / 2, e ** 0.8), mix(236, H / 2 - w * 0.47, e)];
      const rot = (0.045 * Math.sin(t * 1.3) + 0.05) * (1 - e);
      nah(ctx, 1 + 0.5 * e, 262, 560, before);
      const a = w * 0.31;
      const turn = s2(lin(0.05, 0.8, u)) * Math.PI * 0.62;
      ctx.save();
      ctx.translate(x, y);
      form(ctx, limb([[0, -400 - 900 * e], [2, 0]], [5, 5]), '#f3e6c6');
      ctx.rotate(rot);
      const shape = [[-a * 0.5, -w * 0.05], [a * 0.5, -w * 0.05], [a, w * 0.13], [a, w * 0.92], [-a, w * 0.92], [-a, w * 0.13]];
      form(ctx, shape.map(([px, py]) => [px + w * 0.035 * (1 - e), py + w * 0.05 * (1 - e)]), rgba('#050822', 0.45 * (1 - e)));
      nur(ctx, shape, (c) => { c.rotate(-rot); c.translate(-x, -y); const k = mix(0.42, 1, s2(u)); const m = [x, y + w * 0.47]; c.translate(m[0], m[1]); c.scale(k, k); c.translate(-W / 2, -H / 2); after(c); });
      if (turn < Math.PI * 0.615) { // the front, hinged on its left
        const k = Math.cos(turn);
        ctx.transform(k, -0.12 * Math.sin(turn), 0, 1, -a + a * k, -0.12 * a * Math.sin(turn));
        B.etikett(ctx, 0, 0, w, { schnur: 0, sway: -0.05, l: 1 - 0.5 * Math.sin(turn), text: k > 0, flach: true });
      }
      ctx.restore();
    } },
};

// ═══ S.10 · it corrects itself ═══
const KRINGEL = [B.BRUECKE.kurz, 610, 74];
const planKam = (v) => [1.03 + 0.08 * v, 1000, 520];
const plan = {
  id: 'S.10',
  draw(ctx, t, s) {
    const falsch = s.w('wrong');
    const fast = s.w('nearly do');
    const v = zieh(lin(s.a, s.b, t));
    nah(ctx, ...planKam(v), (c) => {
      c.drawImage(B.bogen(), -100, -100);
      B.brueckenLinien().forEach((pts, i) => B.lichtlinie(c, pts, s2(lin(s.a - 0.55 + i * 0.05, s.a + 0.1 + i * 0.05, t)), { w: i < 4 ? 8 : 6, a: 0.95 }));
      for (let i = 0; i < 4; i += 1) { const y = 940 + i * 34; const x = 420 + i * 60 + 24 * Math.sin(t * 0.9 + i); B.lichtlinie(c, Array.from({ length: 24 }, (_, k) => [x + k * 40 - i * 20, y + 7 * Math.sin(k * 0.9 + t * 1.6 + i)]), s2(lin(s.a + 0.2, s.a + 1, t)), { w: 3.5, a: 0.45, tip: false }); }
      // one hanger stands wrong: the machine strikes it out itself and draws it again
      const [x, hoch] = [720, B.bogenHoehe(720)];
      const weg = q4(lin(falsch + 0.1, falsch + 0.5, t));
      B.lichtlinie(c, [[x, hoch], [x + 96, 640]], s2(lin(s.a - 0.1, s.a + 0.4, t)), { w: 7, a: 1 - 0.6 * weg });
      B.lichtlinie(c, [[x - 66, 548], [x + 176, 396]], s2(lin(falsch - 0.1, falsch + 0.22, t)), { w: 15, colour: '#ffe9b8' });
      type(c, 'WRONG', x - 40, 806, { size: 118, weight: 700, color: P.cream, align: 'center', a: at(t, falsch + 0.12, 0.35) });
      B.lichtlinie(c, [[x, hoch], [x, 640]], s2(lin(falsch + 0.75, falsch + 1.25, t)), { w: 6 });
      // the other one ends a hair above the deck
      const [kx, ky, kr] = KRINGEL;
      const zu = lin(0.86, 1, lin(s.b - 0.55, s.b - 0.3, t)); // the ring closes at the end
      const kring = Array.from({ length: 70 }, (_, i) => { const w = -0.7 + (i / 69) * (6.0 + 0.3 * zu); return [kx + Math.cos(w) * kr, ky + Math.sin(w) * kr]; });
      B.lichtlinie(c, kring, s2(lin(fast - 0.1, fast + 0.5, t)), { w: 12, colour: '#ffe9b8' });
      type(c, 'ALMOST', kx + 96, 806, { size: 118, weight: 700, color: P.cream, align: 'center', a: at(t, fast + 0.15, 0.35) });
    });
    // you stand at the edge of the sheet, small, and see it all
    const [x, y, h] = [196, 1006, 400];
    form(ctx, [[x + 34, y - 6], [x - 44, y - 8], [x - 420, y + 60], [x - 380, y + 90]], rgba('#050a2c', 0.55));
    du(ctx, x, y, h, { t, back: 1, l: 0.2, r: 1, turn: 0.75, nod: 0.6 + 0.2 * at(t, falsch, 0.5), shoe: true, swing: osc(t, 0.1, 1, 1.6) });
  },
  out: werde({
    from: () => { const k = 1.11; const [x, y, r] = KRINGEL; return circlePts(1000 + (x - 1000) * k, 520 + (y - 520) * k, r * k, 120); }, to: () => circlePts(880, 418, 232, 120), open: 'form', push: 1.3, lead: 0.45, dur: 1.15,
    skin: (c, pts, e) => { const xs = pts.map((p) => p[0]); const ys = pts.map((p) => p[1]); const r = (Math.max(...xs) - Math.min(...xs)) / 2; blass(c, lin(0, 0.7, e), () => perle(c, Math.min(...xs) + r, Math.min(...ys) + r, r, { rand: 1 })); blass(c, 1 - lin(0.4, 1, e), () => B.lichtlinie(c, [...pts, pts[0]], 1, { w: 12, colour: '#ffe9b8', tip: false })); },
  }),
};

// ═══ S.11–S.12 · the finished one, and ours ═══
const GLOBUS = [2360, 520, 500];
const zweiWelten = {
  id: 'S.11',
  draw(ctx, t, s) {
    const u = q4(lin(s.r('S.12') - 0.45, s.w('needs us') + 0.05, t));
    const v = zieh(lin(s.a, s.b, t));
    const cam = -80 + 20 * v + 1190 * u;
    ctx.drawImage(B.saal(), -100 - cam, -100);
    ctx.save();
    ctx.translate(-cam, 0);
    // left: finished, and nobody there
    form(ctx, [[640, 1000], [960, 1000], [560, 1090], [180, 1090]], rgba('#060a2a', 0.4));
    ctx.drawImage(B.sockel(), 520, 570);
    perle(ctx, 800, 418, 232, { rand: 1, glow: 1 });
    // right: the world in its scaffold
    const [gx, gy, gr] = GLOBUS;
    form(ctx, (q) => blob(q, [[gx - 560, 1010], [gx, 960], [gx + 700, 1020], [gx + 640, 1200], [gx - 640, 1200]]), rgba('#1a1038', 0.5));
    halo(ctx, gx - 200, gy, 900, '#ffcf8a', 0.5);
    for (const [a, b] of [[[gx - 210, 1010], [gx - 60, 900]], [[gx + 210, 1010], [gx + 60, 900]]]) form(ctx, limb([a, b], [26, 22]), HOLZ[2], sh(a[0] - 30, 0, a[0] + 20, 0, HOLZ[1], 0.7));
    B.erde(ctx, gx, gy, gr, { lon: -30 + t * 9 % 360, tilt: 16, light: [-0.62, -0.3, 0.72], x0: gx - gr, x1: gx + gr, y0: -80, y1: H + 80, stufen: ['#1a3a5a', '#4f9a70', '#ffe6a0'], meer: ['#2450b8', '#8fc4f0', '#101a58'] });
    // a patch that is being painted, one seam that is being mended
    ctx.drawImage(B.geruest(), gx - 560, -30, 1300, 1200);
    B.leiter(ctx, [gx - 690, 1010], [gx - 380, 210], 62, 17);
    B.leiter(ctx, [gx + 120, 1010], [gx + 60, 640], 44, 9);
    const wo = [
      ['F', gx - 540, 690, 190, 'father', 1.2], ['S', gx - 240, 92, 176, 'woman1926', 0], ['S', gx + 20, 26, 170, 'engineer', 1], ['K', gx + 240, 104, 130, 'boy', 0], ['F', gx + 470, 200, 168, 'woman1926', -1],
      ['F', gx + 610, 450, 170, 'captain', 0.5], ['S', gx + 460, 700, 172, 'rival', 0], ['K', gx + 590, 700, 128, 'daughter', 0], ['F', gx + 480, 950, 176, 'you', 0.6], ['F', gx + 96, 800, 172, 'engineer', -1],
    ];
    wo.forEach(([kind, x, y, h0, who, turn], i) => {
      const h = h0 * 1.3;
      const werk = Math.sin(t * 3.2 + i * 1.9);
      const w = WHO[who];
      if (kind === 'F') personF(ctx, x, y, h, { t: t + i, ...w, back: i % 2, turn, arms: i % 3 ? 'carry' : 'hold', raise: 0.25 + 0.2 * werk, thing: werkzeug(i), l: 1, r: 0.3 });
      else if (kind === 'S') personS(ctx, x, y, h, { t: t + i, ...w, flip: Boolean(turn), arms: 'pull', act: 0.5 + 0.5 * werk, bow: 0.12 + 0.08 * werk, l: 1, r: 0.3 });
      else kindF(ctx, x, y, h, { t: t + i, who: w, arms: 'wave', l: 1, r: 0.3 });
    });
    for (const [x, y] of [[gx - 380, 150], [gx + 300, 236], [gx + 420, 480], [gx + 640, 730], [gx - 40, 560]]) { halo(ctx, x, y, 120, '#ffe2a0', 0.85); form(ctx, circlePts(x, y, 10, 20), '#fffbe2'); }
    ctx.restore();
  },
  out: werde({ from: () => circlePts(1230, 520, 500, 120), to: (t, s) => circlePts(...platte13(t, s), 120), open: 'form', push: 1.05, back: 1, lead: 0.4, dur: 1.06, skin: (c, pts, e) => { form(c, pts, rgba('#3b2a3e', lin(0.05, 0.6, e))); const xs = pts.map((p) => p[0]); const ys = pts.map((p) => p[1]); const r = (Math.max(...xs) - Math.min(...xs)) / 2; const [cx, cy] = [Math.min(...xs) + r, Math.min(...ys) + r]; LOCH.forEach(([x, y], i) => { const g = 0.9 * (0.3 + 0.7 * ((i * 37) % 10) / 10); halo(c, cx + x * r, cy + y * r, r * 0.09, mixHex('#ffe2a0', P.c1, s16(e)), g, { grain: 0 }); form(c, circlePts(cx + x * r, cy + y * r, r * mix(0.03, 0.045, e), 16), mixHex('#fff4c8', '#c9f6ff', s16(e))); }); } }),
};
const werkzeug = (i) => (c) => { if (i % 3 === 0) { form(c, poly(-8, -150, 16, 190), '#8a5a34'); form(c, poly(-46, -186, 92, 44), '#8f9ac8', sh(-50, 0, 0, 0, '#ffffff', 0.7)); } else { form(c, poly(-70, -20, 140, 90), i % 2 ? '#5a8fb8' : '#c98b4a', sh(-74, 0, 20, 0, '#ffe6b0', 0.7)); } };

// ═══ S.13–S.14 · and when should I stop? ═══
const kam13 = (t, s) => 1.02 + 0.075 * zieh(lin(s.r('S.13'), s.r('S.15'), t));
const platte13 = (t, s) => { const k = kam13(t, s); return [1100 + (640 - 1100) * k, 520 + (430 - 520) * k, 560 * k]; }; // the intercom in the picture: x, y, radius
const schalterBild = {
  id: 'S.13',
  draw(ctx, t, s) {
    const sagt = t - s.r('S.13');
    const ende = s.we('stop');
    const v = zieh(lin(s.a, s.b, t));
    const laut = lin(-0.1, 0.1, sagt) * (1 - lin(ende - 0.05, ende + 0.3, t));
    const glimmt = lin(ende - 0.1, ende + 0.4, t) * (0.72 + 0.28 * Math.sin(t * 3.4));
    const reden = MUSTER.sprechen(t, 1);
    nah(ctx, kam13(t, s), 1100, 520, (c) => {
      c.drawImage(B.schalterWand(), -100, -100);
      stimmeGross(c, t, { muster: (h, i) => Math.max(laut * reden(h, i), i === 0 ? glimmt : 0), x: 640, y: 430, r: 560, wand: false });
      halo(c, 640, 430, 260, P.c1, 0.4 * glimmt);
      B.schalter(c, B.SCHALTER, 1);
    });
    const { x, y } = B.SCHALTER;
    const zitter = 2.4 * Math.sin(t * 2.1);
    const weg = lin(s.b - 0.4, s.b + 0.12, t) ** 2; // you take your hand down while the camera goes back
    if (weg < 1) {
      ctx.drawImage(soft('s7 hand shade', 900, 800, (q) => form(q, limb([[150, 170], [420, 400], [880, 760]], [66, 120, 170]), rgba('#04061c', 0.6)), 26), x - 240 + 900 * weg, y - 150 + 760 * weg, 900, 800);
      const hier = memo('s7 switch tip', () => handAt(0, 0, 560, SCHALTHAND));
      handBild(ctx, 's7 switch', x + 26 - hier.index[0] + 14 * v + 760 * weg, y - 96 - hier.index[1] + zitter + 700 * weg, 560, { ...SCHALTHAND, arm: [1.7, 2.3] });
    }
  },
  /** The camera goes back: the big intercom becomes the small one on the wall of the hall. The two lie on each other all the time, only the light changes: it comes from the lamp that enters on the right */
  out: { k: 'fn', lead: 0.4, dur: 1.15, fn(ctx, u, before, after, t, s) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const [A, Z] = [platte13(t, s), platte15(t, s)];
    const [x, y, r] = entlang(q4(lin(0.06, 1, u)), A, Z);
    const [ga, gz] = [r / A[2], r / Z[2]];
    nah(ctx, gz, Z[0], Z[1], after, x - Z[0], y - Z[1]);
    const weit = s2(lin(0.02, 0.6, u)); // how far the light of the lamp reaches
    if (weit >= 1) return undefined;
    const cam = kam15(t, s);
    const [lx, ly] = [x + (960 + (604 - 960 - cam.x) * cam.z - Z[0]) * gz, y + (540 + (300 - 540 - cam.y) * cam.z - Z[1]) * gz];
    const R = 3100 * weit;
    ctx.drawImage(B.folie((c) => nah(c, ga, A[0], A[1], before, x - A[0], y - A[1]), (c) => {
      const g = c.createRadialGradient(lx, ly, Math.max(0, R - 1000), lx, ly, Math.max(1, R));
      for (const [q, a] of [[0, 0], [0.25, 0.1], [0.5, 0.5], [0.75, 0.9], [1, 1]]) g.addColorStop(q, `rgba(0,0,0,${a})`);
      c.fillStyle = g; c.fillRect(0, 0, W, H);
      ohneRand(c, x - A[0] * ga, y - A[1] * ga, ga);
    }), 0, 0);
    return undefined;
  } },
};
const SCHALTHAND = { look: WHO.you.look, pose: { ...POSE.relaxed, index: [6, 12, 14, 8] }, yaw: 168, pitch: 0, roll: -38, side: 'right', l: 0.15, r: 1, elbow: [1.7 * 560, 2.3 * 560] };

// ═══ S.15 · ask me again tomorrow ═══
const kam15 = (t, s) => { const v = zieh(lin(s.r('S.15'), s.r('S.16'), t)); return { x: -46 + 60 * v, y: -30 - 26 * v, z: 1.0 + 0.03 * v }; };
const platte15 = (t, s) => { const cam = kam15(t, s); return [960 + (430 - 960 - cam.x) * cam.z, 540 + (300 - 540 - cam.y) * cam.z, 78 * cam.z]; }; // the same intercom, far away
const insBett = {
  id: 'S.15',
  draw(ctx, t, s) {
    const bett = s.w('go to bed');
    const aus = lin(bett + 0.12, bett + 0.34, t); // the light goes out
    const cam = kam15(t, s);
    const steigt = lin(s.a - 0.2, bett + 0.9, t);
    abendTreppe(ctx, t, {
      cam, nacht: true, rail: 0, between: (c) => {
        const i = 0.4 + 5.2 * steigt; // which step
        const [x, y] = [STUFE(0).x + 178 * i + 60, STUFE(0).y - 132 * Math.min(6, Math.floor(i) + s2(lin(0.45, 0.95, i % 1)))];
        lampe(c, 604, 300, { on: 1 - aus, t });
        B.schalter(c, { x: 543, y: 318, r: 17.8 }, 1 - aus); // the switch your hand was on
        anlage(c, 430, 300, 78, { muster: (h, k) => MUSTER.offen(h, k) * Math.max(0.25 + 0.2 * Math.sin(t * 1.4), aus), l: 1 - aus, right: 1 - aus, glow: 1 });
        form(c, (q) => blob(q, [[x - 30, y + 2], [x + 120, y + 2], [x + 240, y - 132 * 0.9], [x + 260, y - 420], [x + 190, y - 440], [x + 120, y - 150]]), rgba('#120a2a', 0.34));
        personS(c, x, y, 540, { t, ...WHO.you, look: { ...WHO.you.look, shoe: '#efe3c8' }, ph: i * 0.5, amp: 0.75, l: 1 - 0.8 * aus, r: 0.2, bow: 0.05, nod: 0.1, arms: 'down' });
      },
    });
    if (aus > 0) form(ctx, B.ALLES, rgba('#050822', 0.8 * aus));
    // in the dark only the ring stays
    const [rx, ry] = platte15(t, s);
    if (aus > 0) { halo(ctx, rx, ry, 620, P.c2, 0.42 * aus); lichtkreis(ctx, rx, ry, 54 * cam.z, { offen: 1, a: aus, wide: 0.12 }); }
    // two shoes in front of us, side by side
    const l = 1 - aus;
    const steht = s.w('tomorrow') + 0.2; // the second shoe stands beside the first
    const faellt = 1 - at(t, steht - 0.42, 0.42, (x) => x * x);
    const kipp = -0.13 * Math.max(0, faellt) + 0.035 * Math.sin((t - steht) * 16) * Math.exp(-Math.max(0, t - steht) * 6) * (faellt > 0 ? 0 : 1);
    ctx.drawImage(soft('s7 shoes shade', 1300, 260, (q) => form(q, limb([[80, 150], [660, 130], [1220, 140]], [60, 84, 40]), rgba('#050822', 0.75)), 16), -40, 890, 1300, 260);
    schuh(ctx, 470, 1000, 560, { swing: 0.05 * Math.sin(t * 1.2), l: 0.12 + 0.2 * l, r: 0.15 + 0.85 * l });
    schuh(ctx, 640, 1052 - 240 * faellt, 610, { rot: kipp, swing: 0.5 * faellt + 0.12 * Math.sin((t - s.a) * 5) * Math.exp(-(t - s.a) * 1.1), l: 0.12 + 0.2 * l, r: 0.15 + 0.85 * l });
    if (aus > 0) for (const [x, y, w] of [[720, 880, 240], [560, 850, 170]]) halo(ctx, x, y, w, P.c2, 0.24 * aus, { flat: 0.5 });
  },
  /** Fifty years in one sweep: the place stays, the evening sun comes over it from the door, and she sits there */
  out: { k: 'fn', lead: 0.45, dur: 1.3, fn(ctx, u, before, after) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    before(ctx);
    const x = mix(-560, W + 560, 0.3 * u + 0.7 * s2(u)); // where the front of the light crosses the middle of the picture. It leans like the sunbeams
    const [nx, ny] = [Math.cos(0.32), -Math.sin(0.32)];
    const P1 = (d) => [x + nx * d, H / 2 + ny * d];
    ctx.drawImage(B.folie(after, B.verlauf(...P1(-190), ...P1(150))), 0, 0);
    const glut = Math.sin(Math.PI * u) ** 0.5;
    for (const [d, a] of [[-330, 0.5], [150, 0.34]]) form(ctx, B.ALLES, null, (c) => { const g = c.createLinearGradient(...P1(-20), ...P1(d)); g.addColorStop(0, rgba('#ffd890', a * glut)); g.addColorStop(1, rgba('#ffd890', 0)); c.save(); c.globalCompositeOperation = 'screen'; c.fillStyle = g; c.beginPath(); const [mx, my] = P1(-20); const far = Math.sign(d) * 2600; c.moveTo(mx - ny * 2200, my + nx * 2200); c.lineTo(mx + ny * 2200, my - nx * 2200); c.lineTo(mx + ny * 2200 + nx * far, my - nx * 2200 + ny * far); c.lineTo(mx - ny * 2200 + nx * far, my + nx * 2200 + ny * far); c.closePath(); c.fill(); c.restore(); });
    return undefined;
  } },
};

// ═══ S.16–S.17 · fifty years later, the same stairs ═══
const kam16 = (t, s) => {
  const von = kam15(t, s);
  const u = q4(lin(s.r('S.16') + 0.55, s.w('machine') + 0.15, t));
  return { x: mix(von.x, -204, u), y: mix(von.y, 4, u), z: zoom(von.z, 1.5, u) * (1 + 0.035 * zieh(lin(s.w('machine'), s.r('S.18') + 0.5, t))) };
};
const SITZT16 = [1030, 770, 575]; // her hip on the first step, her height
const BLATT16 = [806, 686, 250, -0.06]; // the pad on her knees: middle, width, turn
const blattOrt16 = (t, s) => { const { x, y, z } = kam16(t, s); return [960 + (BLATT16[0] - 960 - x) * z, 540 + (BLATT16[1] - 540 - y) * z, BLATT16[2] * z]; };
const frage = {
  id: 'S.16',
  draw(ctx, t, s, { blatt = 1 } = {}) {
    const spricht = Math.max(at(t, s.w('puts') - 0.1, 0.3) * (1 - at(t, s.w('machine') + 0.5, 0.3)), at(t, s.r('S.17'), 0.2) * (1 - at(t, s.we('to stop') + 0.1, 0.3)));
    const schreib = lin(s.w('puts') - 0.1, s.w('machine') + 0.4, t);
    const zug = q4(lin(s.w('good enough') - 0.05, s.w('good enough') + 0.55, t));
    abendTreppe(ctx, t, {
      cam: kam16(t, s), marks: 6, rail: 0, between: (c) => {
        lampe(c, 604, 300, { on: 0, t });
        B.schalter(c, { x: 543, y: 318, r: 17.8 }, 0);
        // the same intercom. It listens: the rings run inwards while she speaks
        anlage(c, 430, 300, 78, { muster: (h, i) => Math.max(MUSTER.offen(h, i) * (0.5 + 0.12 * Math.sin(t * 2)) * (1 - 0.7 * spricht), spricht * clamp(0.32 + 0.62 * Math.sin(t * 9 + h[2] * 1.3))), l: 0.4, right: 1, glow: 1 });
        // the sun lies on her and on the steps, her shadow goes up the stairs
        halo(c, 860, 560, 620, '#ffd58a', 0.5);
        const [hx, hy, h] = SITZT16;
        const m = h / 1000;
        form(c, (q) => blob(q, [[hx - 60, hy + 26, 1], [hx + 84, hy + 26, 1], [hx + 92, hy - 106], [hx + 262, hy - 110], [hx + 270, hy - 236], [hx + 372, hy - 250], [hx + 330, hy - 322], [hx + 160, hy - 300], [hx + 40, hy - 120]]), rgba('#5a2440', 0.3));
        const nick = 0.05 * Math.sin(t * 5.2) * spricht;
        const [bx, by, bw, dreh] = BLATT16;
        const L = ([X, Y]) => [(hx - X) / m, (Y - hy) / m]; // a place in the picture → her own measure, she looks to the left
        const auf = (px, py) => [bx + (bw / 600) * (px * Math.cos(dreh) - py * Math.sin(dreh)), by + (bw / 600) * (px * Math.sin(dreh) + py * Math.cos(dreh))]; // a place on the pad
        const zeit = schreib * 2.35; // the first line, the way back, the second line
        const [z1, weg, z2] = [clamp(zeit), ruck(lin(0.98, 1.37, zeit)), clamp(zeit - 1.35)];
        const schrift = auf(mix(mix(-246, 196, z1), mix(-246, 74, z2), weg), -232 + 100 * weg + 14 * Math.sin(t * 26) * (schreib < 1 ? 1 : 0) * (1 - Math.sin(Math.PI * weg)));
        const unter = auf(mix(-240, 190, zug), -194);
        const ruht = auf(400, 118); // on her lap, clear of the pad
        const zu = q4(lin(s.w('machine') + 0.35, s.w('machine') + 0.85, t)) * (1 - q4(lin(s.w('good enough') - 0.45, s.w('good enough') - 0.05, t))) + q4(lin(s.w('good enough') + 0.55, s.w('good enough') + 1.0, t));
        const spitze = [0, 1].map((k) => mix(t < s.w('good enough') - 0.45 ? schrift[k] : unter[k], ruht[k], zu)); // where her pencil is
        const griff = [spitze[0] + 17, spitze[1] + 20];
        const ell = [mix(griff[0], hx, 0.5) + 34, Math.max(griff[1], hy - 100) + 30 - 64 * zu];
        maedchen(c, hx, hy, h, { ...POSE3.sitzt, lean: 0.1 + 0.012 * Math.sin(t * 1.6), head: -0.12 - 0.2 * spricht + nick, aN: [L(ell), L(griff)], aF: [[150, -60], L(auf(-120, 356))], lN: [[214, -20], [232, 224]], lF: [[232, -8], [266, 228]], toeN: 0, toeF: 0 }, {
          t, flip: true, l: 0.35, r: 1, shoes: 1, held: (q, [ax, ay], turn) => {
            q.save(); q.scale(-1, 1);
            const [cx, cy] = [(bx - hx) / m, (by - hy) / m];
            if (blatt) B.frageblatt(q, cx, cy, bw / m, { rot: dreh, u: (z1 + z2) / 2, strich: zug });
            form(q, limb([[(spitze[0] - hx) / m, (spitze[1] - hy) / m], [(spitze[0] - hx) / m + 50, (spitze[1] - hy) / m - 74], [(spitze[0] - hx) / m + 74, (spitze[1] - hy) / m - 110]], [3, 12, 12], 12), '#d79f38', sh((spitze[0] - hx) / m - 10, 0, (spitze[0] - hx) / m + 60, 0, '#fff0b8', 0.7));
            q.restore();
            haendchen(q, ax - 14 * Math.cos(turn), ay - 14 * Math.sin(turn), turn, WHO.girl.look.skin, false, 1.05);
          },
        });
      },
    });
    halo(ctx, 240, 160, 900, '#ffe0a0', 0.3);
  },
  /** Her question comes up to the lens, for a moment there is nothing else, then it stands on the ledge beside the big intercom */
  out: { k: 'fn', lead: 0.45, dur: 1.15, fn(ctx, u, before, after, t, s) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const M = [1062, 1262, 2300, 0.012];
    const teil = u < 0.47;
    const k18 = kam18(t, s);
    const steigt = 116 * (1 - lin(0.8, 1, u) ** 2); // she lifts it over the stack and lets it slip down behind it
    const [von, nach] = teil ? [[...blattOrt16(t, s), BLATT16[3]], M] : [M, [760 + (BLATT18[0] - 760) * k18, 520 + (BLATT18[1] - steigt - 520) * k18, BLATT18[2] * k18, BLATT18[3]]];
    const k = teil ? s2(lin(0, 0.47, u)) : 1 - (1 - s2(lin(0.47, 0.84, u))) ** 1.4;
    const [x, y, w] = entlang(k, von, nach);
    const rot = mix(von[3], nach[3], k);
    if (teil) nah(ctx, 1 + 0.25 * k, von[0], von[1], (c) => frage.draw(c, t, s, { blatt: 0 }));
    else zaehlen.draw(ctx, t, { ...s, a: s.r('S.18'), b: s.r('S.25') }, { blatt: u < 0.8 ? 0 : [760 + (x - 760) / k18, 520 + (y - 520) / k18, w / k18, rot] });
    if (u < 0.8) B.frageblatt(ctx, x, y, w, { rot, u: 1, strich: 1 });
    return undefined;
  } },
};
const BLATT18 = [868, 706, 218, 0.035]; // the sheet on the ledge, in the wall's own measure
const kam18 = (t, s) => 1.02 + 0.075 * zieh(lin(s.r('S.18'), s.r('S.25'), t));

// ═══ S.18–S.24 · she counts, and nothing comes ═══
const MAEDCHENHAND = { ...WHO.girl.look, coat: ['#efe3c8', '#fffaf0', '#a08a78'] };
const ZAEHLT = (n) => { // n fingers up: index, middle, ring, little, then the thumb
  const pose = { ...POSE.fist };
  ['index', 'middle', 'ring', 'little', 'thumb'].forEach((name, i) => { const u = clamp(n - i); if (u > 0) pose[name] = POSE.fist[name].map((v, k) => mix(v, i < 4 ? mix(POSE.open[name][k], POSE.spread[name][k], clamp(n - 4)) : POSE.open[name][k], u)); });
  return pose;
};
const zaehlen = {
  id: 'S.18',
  draw(ctx, t, s, { blatt = BLATT18 } = {}) {
    const worte = ['One', 'Two', 'Three', 'Four', 'Five'].map((w, i) => s.r(`S.${19 + i}`));
    const auf = s.w('straight');
    const gerade = q4(lin(auf - 0.35, auf + 0.45, t));
    // four seconds: that is how long it always took
    const sucht = lin(worte[4] - 0.1, worte[4] + 0.4, t);
    const muster = (h, i) => {
      const denkt = 0.148 * (0.5 + 0.5 * Math.sin(t * 2.2 - h[2] * 0.9)) ** 1.4; // hardly a glow: it does not answer
      const such = Math.max(SUCHE.spirale(lin(worte[4], worte[4] + 0.9, t))(h, i) * (1 - lin(worte[4] + 0.9, worte[4] + 1.3, t)), 0.5 * SUCHE.welle(((t * 0.7) % 1) * 2.1)(h, i) * lin(worte[4] + 1.0, worte[4] + 1.4, t));
      const zuckt = worte.slice(0, 4).reduce((sum, w, n) => sum + (h[2] === n + 1 && t > w ? 0.5 * s2(lin(0, 0.14, t - w)) * Math.exp(-Math.max(0, t - w - 0.14) * 4) : 0), 0); // with every finger one ring twitches and goes out again
      return Math.max(denkt * (1 - sucht), such, zuckt);
    };
    nah(ctx, kam18(t, s), 760, 520, (c) => {
      B.zaehlWand(c);
      stimmeGross(c, t, { muster, x: 262, y: 420, r: 500, wand: false });
      // the ledge with the answers of the afternoon
      B.sims(c);
      if (blatt) B.frageblatt(c, ...blatt.slice(0, 3), { rot: blatt[3], u: 1, strich: 1 }); // her question, it still stands there
      kartenStapel(c, 860, 846, 250, 3);
      const platz = lin(worte[3] - 0.15, worte[3] + 0.15, t) * (1 - lin(worte[4] - 0.1, worte[4] + 0.4, t)); // here the next one should have fallen
      if (platz > 0) halo(c, 868, 776, 230, P.c1, 0.75 * platz, { flat: 0.42 });
    });
    halo(ctx, 262, 420, 900, P.c2, 0.22 + 0.06 * Math.sin(t * 2.2));
    // her head at the edge, dark curls against the last sun
    const [kx, ky] = [1800 - 56 * gerade, 2030 - 206 * gerade + 5 * Math.sin(t * 1.7)];
    kindF(ctx, kx, ky, 1720, { t, back: 1, turn: -0.8, nod: mix(0.7, -0.1, gerade), arms: 'none', l: 0.7, r: 1 });
    // her hand
    const n = worte.reduce((sum, w) => sum + q4(lin(w - 0.2, w + 0.16, t)), 0);
    const ganz = Math.abs(n - Math.round(n)) < 0.001;
    const wippt = worte.reduce((sum, w) => sum + (t > w ? Math.sin((t - w) * 15) * Math.exp(-(t - w) * 7) : 0), 0);
    const [hx, hy] = [1214, 560 - 16 * wippt - 34 * gerade];
    const opt = { look: MAEDCHENHAND, yaw: 172, roll: -7, side: 'left', l: 0.55, r: 0.95, top: 0.3 };
    if (ganz) handBild(ctx, `s7 zaehlt ${Math.round(n)}`, hx, hy, 620, { ...opt, pose: ZAEHLT(Math.round(n)), arm: [0.62, 2.2] });
    else hand(ctx, hx, hy, 620, { ...opt, pose: ZAEHLT(n), elbow: [hx + 0.62 * 620, hy + 2.2 * 620] });
  },
  out: werde({ from: () => circlePts(215, 410, 25, 120), to: () => circlePts(LICHT[0], LICHT[1], LICHT[2], 120), open: 'form', push: 1.08, lead: 0.6, dur: 1.22, skin: (c, pts, e) => { const xs = pts.map((p) => p[0]); const r = (Math.max(...xs) - Math.min(...xs)) / 2; const x = (Math.max(...xs) + Math.min(...xs)) / 2; const y = pts[0][1] + r; halo(c, x, y, 60 + r * 2.1, P.c1, 0.7 * lin(0, 0.3, e)); nur(c, pts, () => c.drawImage(B.lichtscheibe(), x - r, y - r, 2 * r, 2 * r)); } }),
};
const LICHT = [820, 449, 414]; // the light of that night on the wall

// ═══ S.25–S.26 · it answers with the light of that night ═══
const antwort = {
  id: 'S.25',
  draw(ctx, t, s) {
    const v = zieh(lin(s.a, s.b, t));
    const an = 1;
    const treppe = q4(lin(s.w('told') - 0.35, s.w('told') + 0.35, t));
    const steigt = lin(s.w('told'), s.b + 0.3, t);
    const [cx, cy, r] = [820, 452, 402];
    nah(ctx, 1.03 + 0.05 * v, cx, 640, (c) => {
      B.lichtWand(c);
      halo(c, cx, cy, 980, P.c1, 0.3 * an);
      nur(c, circlePts(cx, cy, r * an + 0.5, 120), () => {
        c.drawImage(B.lichtscheibe(), cx - 440, cy - 440, 880, 880);
        const D = 900; // the two pictures hang side by side like the slides of a magic lantern, the next one is pushed in
        if (treppe < 1) { c.save(); c.translate(cx + 6 - D * treppe, cy + 330); c.rotate(0.035 * Math.sin(t * 2.4)); const huepf = 16 * Math.max(0, Math.sin(t * 5)); c.drawImage(B.schattenDu(), -330, -760 - huepf, 660, 800); c.restore(); }
        if (treppe > 0) {
          c.save();
          c.translate(D * (1 - treppe), 0);
          for (let i = 0; i < 9; i += 1) form(c, poly(cx - 300 + i * 92, cy + 300 - i * 76, 1000, 900), '#17305e');
          const i = 0.4 + 4.6 * steigt;
          personS(c, cx - 300 + 92 * i + 40, cy + 300 - 76 * (Math.floor(i) + s2(lin(0.4, 0.95, i % 1))), 420, { t, look: flatLook('#17305e'), hair: 'short', ph: i * 0.5, amp: 0.7, arms: 'down' });
          c.restore();
          if (treppe < 1) form(c, poly(cx + 408 - D * treppe, cy - 460, 84, 920), '#17305e');
        }
      });
      blass(c, an, () => lichtkreis(c, cx, cy, r, { offen: 1, wide: 0.022 }));
      halo(c, cx, 990, 900, P.c1, 0.32 * an, { flat: 0.13 });
    });
    // she sits on the boards and looks up at it
    form(ctx, [[1290, 1010], [1720, 1000], [2010, 1110], [1500, 1130]], rgba('#1a0c2c', 0.55));
    const atem = 0.02 * Math.sin(t * 1.6);
    maedchen(ctx, 1590, 966, 880, { ...POSE3.sitzt, lean: -0.34 + atem, head: -0.3 - 0.1 * at(t, s.r('S.26'), 0.8), aN: [[-190, -60], [-230, 58]], aF: [[-120, -90], [-160, 40]], lN: [[190, -150], [300, 34]], lF: [[230, -96], [390, 30]], toeN: 0, toeF: 0 }, { t, flip: true, l: 0.35, r: 1, shoes: 1 });
  },
  out: werde({ from: () => circlePts(820, 437, 434, 120), to: () => circlePts(960, 520, 400, 120), open: 'form', push: 1.06, lead: 0.5, dur: 1.25, skin: (c, pts, e) => { form(c, pts, rgba(mixHex('#bfeefa', '#101a58', s16(e)), 0.9)); c.save(); c.lineWidth = mix(14, 5, e); c.strokeStyle = P.c1; c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); c.stroke(); c.restore(); } }),
};

// ═══ S.27–S.29 · WOW: the evening goes round the earth, door by door ═══
const KUGELPUNKTE = memo('s7 lights', () => new Set(worldDots().filter((_, i) => (i * 7919) % 100 < 58)));
const REIHEN = [[0, 15, 0.62, -26], [1, 11, 0.9, 40], [2, 8, 1.28, 150]]; // houses in three rows: how many, how large, how far down the slope
const kugelKam = (t, s) => {
  const nah1 = q4(lin(s.r('S.28') - 0.1, s.r('S.28') + 1.45, t));
  const nah2 = q4(lin(s.r('S.29') - 0.3, s.r('S.29') + 1.0, t));
  const v = zieh(lin(s.a, s.b, t));
  const r = zoom(zoom(440, 2700, nah1), 4300, nah2) * (1 + 0.03 * v);
  const kuppe = mix(mix(540 - 440, 640, nah1), 742, nah2); // where the top of the globe stands in the picture
  return { nah1, nah2, v, r, cx: 960, cy: kuppe + r, kuppe, da: s2(lin(0.42, 0.9, nah1)) };
};
const hausOrt = ({ r, v, cx, cy, da }, [reihe, n, gross, tief], i) => {
  const u = (i + 0.5 - n / 2) / (n / 2) + 0.02 * Math.sin(i * 7 + reihe);
  const w = (u * 1180 * (1 + 0.1 * reihe) - 60 * v) / 2700;
  const rr = r - tief * (r / 2700);
  return { x: cx + Math.sin(w) * rr, y: cy - Math.cos(w) * rr, w, size: 290 * gross * (r / 2700) * da, nr: (i * 4 + reihe * 3) % B.HAEUSER };
};
const tuerInDerWelt = (t, s) => { // the open door of the timbered house in front
  const { x, y, w, size, nr } = hausOrt(kugelKam(s.b, s), REIHEN[2], 4);
  const [dx, dw] = B.DOOR[nr];
  const k = size / 640;
  return [[dx - 320 - dw / 2, -168], [dx - 320 + dw / 2, -168], [dx - 320 + dw / 2, 0], [dx - 320 - dw / 2, 0]].map(([a, b]) => [x + k * (a * Math.cos(w) - b * Math.sin(w)), y + k * (a * Math.sin(w) + b * Math.cos(w))]);
};
const erdumrundung = {
  id: 'S.27',
  draw(ctx, t, s) {
    const K = kugelKam(t, s);
    const { nah1, nah2, v, r, cx, cy, kuppe, da } = K;
    ctx.drawImage(B.nachtBlau(), -100, -100);
    ctx.save(); ctx.globalAlpha *= 0.85; ctx.drawImage(milchstrasse(), -160 - 60 * v, -130 - 190 * nah1, 2440, 1358); ctx.restore();
    const lon = 20 + (t - s.a) * 12;
    const abend = lon + 72 - (t - s.a - 0.1) * 62; // the longitude the evening has reached
    const sonne = ((Math.max(abend, lon - 80) - 96 - lon) * Math.PI) / 180;
    const licht = [Math.sin(sonne) * 0.96, -0.2, Math.cos(sonne)];
    halo(ctx, cx - r * 0.6, cy - r * 0.35, r * 1.35, '#ff9a4e', 0.5 * (1 - nah1));
    halo(ctx, cx, cy, r * 1.16, '#6fb4ff', 0.5 * (1 - 0.6 * nah1));
    if (nah1 < 0.97) {
      const cyan = []; const gold = [];
      B.erde(ctx, cx, cy, r, { lon, tilt: 14, light: licht, stufen: ['#101c58', '#c0604a', '#ffd890'], meer: ['#3a62c0', '#ffbe84', '#080e38'], x0: -60, x1: W + 60, y0: -60, y1: H + 60, dot: 0.0225 * (1 - 0.35 * lin(600, 1300, r)), each: (x, y, z, lit, d) => {
        if (!KUGELPUNKTE.has(d)) return;
        const seit = ((d.lon - abend + 540) % 360) - 180 + 3 * Math.sin(d.lat * 0.6); // degrees since dusk
        if (seit < -1 || seit > 178) return;
        const c1 = lin(-1, 2, seit) * (1 - lin(12, 24, seit));
        if (c1 > 0.05) cyan.push([x, y, z, c1]);
        const g = lin(10, 20, seit);
        if (g > 0.05) gold.push([x, y, z, g]);
      } });
      const boden = lin(620, 1250, r); // close to it the land turns into the dark ground the houses stand on
      if (boden > 0) blass(ctx, boden, (c) => form(c, circlePts(cx, cy, r, 400), '#141c52', sh(0, kuppe, 0, kuppe + 190, '#3a4a9c', 0.6), sh(0, H + 40, 0, kuppe + 160, '#070a26', 0.8)));
      const k = Math.min(2.6, r / 440);
      blass(ctx, 1 - lin(1500, 2400, r), (c) => {
        for (const [x, y, z, a] of gold) { form(c, circlePts(x, y, 7.4 * a * k * (0.4 + 0.6 * z), 10), rgba('#ff9d3c', 0.32)); form(c, circlePts(x, y, (2.2 + 2.4 * a) * k * (0.5 + 0.5 * z), 9), '#ffdf96'); }
        for (const [x, y, z, a] of cyan) { form(c, circlePts(x, y, (6 + 7 * a) * k * (0.5 + 0.5 * z), 14), rgba(P.c2, 0.4)); form(c, circlePts(x, y, (3 + 4.2 * a) * k * (0.5 + 0.5 * z), 14), a > 0.6 ? '#e8fdff' : P.c1); }
        if (cyan.length) { const mx = cyan.reduce((q, p) => q + p[0], 0) / cyan.length; const my = cyan.reduce((q, p) => q + p[1], 0) / cyan.length; halo(c, mx, my, 380 * k, P.c2, 0.8 * lin(0, 60, cyan.length)); } // the wave glows
      });
    } else form(ctx, circlePts(cx, cy, r, 400), '#141c52', sh(0, kuppe, 0, kuppe + 190, '#3a4a9c', 0.6), sh(0, H + 40, 0, kuppe + 160, '#070a26', 0.8));
    // the street of the whole world stands on its edge
    if (da > 0) {
      const welle = kf(t, [[s.r('S.28') + 0.55, 1.1, (x) => x], [s.r('S.29') + 1.25, -1.15, (x) => x]]); // −1..1 over the picture, from right to left
      for (const R of REIHEN) for (let i = 0; i < R[1]; i += 1) {
        const { x, y, w, size, nr } = hausOrt(K, R, i);
        if (x < -size || x > W + size) continue;
        const seit = (x / 960 - 1) - welle + R[0] * 0.05;
        const an = s2(lin(0.12, 0.34, seit));
        const ping = lin(0, 0.09, seit) * mix(1 - lin(0.4, 0.7, seit), 1, nah2);
        const k = size / 640;
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(w);
        if (an > 0.3) halo(ctx, 0, -size * 0.3, size * 0.9, '#ffc06a', 0.42 * an, { grain: 0 });
        if (an < 1) ctx.drawImage(B.welthaus(nr, false), -size / 2, -size, size, size * 1.0625);
        if (an > 0) blass(ctx, an, (c) => c.drawImage(B.welthaus(nr, true), -size / 2, -size, size, size * 1.0625));
        if (ping > 0.02) { const [dx, dw] = B.DOOR[nr]; const rr = dw * k * (0.62 + 0.6 * (1 - xo(lin(0, 0.3, seit)))); lichtkreis(ctx, (dx - 320) * k, -82 * k, rr, { offen: 1, a: ping, wide: 0.1 }); }
        ctx.restore();
      }
    }
  },
  out: inDing(tuerInDerWelt, { lead: 0.5, dur: 1.2, colour: '#ffe2a0', veilA: 0.75 }),
};

// ═══ S.30 · she turns round ═══
const umgedreht = {
  id: 'S.30',
  draw(ctx, t, s) {
    const v = zieh(lin(s.a, s.b, t));
    const dreh = lin(s.w('turns') + 0.42, s.w('turns') + 1.12, t);
    const schaut = at(t, s.w('turns') + 1.0, 0.6);
    nah(ctx, 1.02 + 0.07 * v, 1010, 520, (c) => {
      c.drawImage(B.abendTor(), -100, -100);
      const [sx, sy] = B.TORLICHT.sonne;
      halo(c, sx, sy, 900, '#ffc06a', 0.55);
      // her long shadow reaches to you
      form(c, [[964, 930], [1040, 930], [1190, 1200], [760, 1200]], rgba('#5a1f3c', 0.55));
      const face = Math.cos(Math.PI * s2(dreh)); // 1 = her back to us, −1 = she faces us
      const schmal = Math.max(0.32, Math.abs(face));
      const h = 560;
      c.save();
      c.translate(1002, 934 - 5 * Math.sin(Math.PI * dreh));
      c.scale(schmal, 1);
      kindF(c, 0, 0, h, { t, back: face > 0 ? 1 : 0, shoes: 1, turn: face > 0 ? 0.2 : 0.35 * (1 - schaut), nod: -0.4 * schaut, arms: 'down', l: 0.85, r: 0.85 });
      c.restore();
      for (let i = 0; i < 16; i += 1) { const q = ((t * 0.09 + i * 0.137) % 1); halo(c, 720 + (i * 173) % 620 + 30 * Math.sin(t * 0.6 + i), 830 - q * 620, 9 + (i % 4) * 4, '#fff2c0', 0.85 * Math.sin(Math.PI * q), { grain: 0 }); }
    });
    // you, fifty years older, at the right, from behind
    personF(ctx, 1640, 1500 - 5 * Math.sin(t * 1.4), 1290, { t, ...WHO.old, back: 1, turn: -0.5, nod: 0.3, arms: 'pocket', l: 1, r: 0.1 });
  },
  /** The sheet is held up in front of us. It is solid paper and brings its writing along */
  out: { k: 'fn', lead: 0.45, dur: 1.15, fn(ctx, u, before, after) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const e = ruck(u);
    const y = (H + 240) * (1 - e);
    const [l, r] = [y - 92, y - 24]; // its upper edge
    ctx.save(); ctx.translate(0, -70 * e); before(ctx); ctx.restore();
    form(ctx, [[-20, l - 120], [W + 20, r - 120], [W + 20, r + 8], [-20, l + 8]], null, sh(W / 2, (l + r) / 2 + 14, W / 2 - 4, (l + r) / 2 - 104, '#1c0c2c', 0.62));
    nur(ctx, [[-20, l], [W + 20, r], [W + 20, H + 20], [-20, H + 20]], (c) => { c.translate(0, y); after(c); });
    form(ctx, [[-20, l], [W + 20, r], [W + 20, r + 7], [-20, l + 7]], '#fffdf2');
    return undefined;
  } },
};

// ═══ S.31 · the last page ═══
const kam31 = (t, s) => mix(930, 1390, zieh(lin(s.r('S.31') - 0.7, s.w('anymore') + 0.7, t))); // slow: writing that rushes past would flicker
const blattLeer = {
  id: 'S.31',
  draw(ctx, t, s) {
    const u = lin(s.a + 0.15, s.w('anymore') - 0.5, t);
    const fr = lin(s.w('anymore') - 0.1, s.w('anymore') + 0.5, t);
    const cam = kam31(t, s);
    ctx.save();
    ctx.translate(-cam, 0);
    ctx.drawImage(B.papierNah(), -100, -100);
    B.schleifen(ctx, -60, 330, 2290, 1, { seed: 3, w: 10, hoch: 82, color: rgba('#3a3050', 1) });
    let tip = B.schleifen(ctx, 1245, 544, 1135, u, { seed: 8, w: 10, hoch: 82 });
    tip = [1245 + 1135 * u, tip ? tip[1] : 540]; // the hand glides on between two words
    const q0 = [2480 + B.FRAGEZEICHEN[0][0] * 1.35, 570 + B.FRAGEZEICHEN[0][1] * 1.3];
    if (u >= 1 && fr <= 0) { const k = s2(lin(s.w('anymore') - 0.5, s.w('anymore') - 0.1, t)); tip = [mix(2380, q0[0], k), mix(540, q0[1], k) - 40 * Math.sin(Math.PI * k)]; }
    if (fr > 0) { // the question mark, the one sign everybody can read
      const q = spline(B.FRAGEZEICHEN, 90).map(([x, y]) => [2480 + x * 1.35, 570 + y * 1.3]);
      const n = Math.max(2, Math.round(q.length * s2(Math.min(1, fr * 1.15))));
      const teil = q.slice(0, n);
      form(ctx, limb(teil, teil.map((_, i) => 11 + 4 * Math.sin((i / q.length) * 6))), '#2a2138', sh(0, 160, 0, 560, '#5a5070', 0.4));
      if (fr > 0.88) form(ctx, circlePts(2485, 560, 16, 24), '#2a2138');
      { const k = s2(lin(0.8, 0.9, fr)); const [ex, ey] = teil.at(-1); tip = [mix(ex, 2485, k), mix(ey, 560, k)]; }
    }
    const wackel = fr > 0 || u >= 1 ? 0 : 1;
    const heben = 200 * at(t, s.w('anymore') + 0.5, 0.6);
    ctx.drawImage(soft('s7 pencil shade', 900, 700, (c) => form(c, limb([[50, 60], [330, 250], [660, 420]], [16, 80, 150]), rgba('#5a2f4a', 0.5)), 30), tip[0] - 40 + heben, tip[1] - 20 + heben, 900, 700);
    stiftHand(ctx, tip[0] + heben * 0.5, tip[1] - 6 - heben + 3 * wackel * Math.sin(t * 23), 760, { look: MAEDCHENHAND, key: 'girl' });
    ctx.restore();
  },
  /** The stem of the question mark grows into the post. Then the paper parts along the post, to the left and to the right */
  out: { k: 'fn', lead: 0.4, dur: 1.15, fn(ctx, u, before, after, t, s) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const k = kam32(t, s);
    const [l, r] = [740 - 151 * k, 740 + 39 * k]; // the edges of the post in the next picture
    const g = s2(lin(0.46, 1, u));
    if (g <= 0) {
      before(ctx);
      const e = ruck(lin(0, 0.48, u));
      const cam = kam31(t, s);
      const q = spline(B.FRAGEZEICHEN, 90);
      const stiel = q.map(([x, y], i) => [2480 + x * 1.35 - cam, 570 + y * 1.3, 11 + 4 * Math.sin((i / q.length) * 6)]).slice(56); // as thick as it was written
      const pts = morph(even(limb(stiel.map(([x, y]) => [x, y]), stiel.map((p) => p[2])), 160), even(poly(l, 0, r - l, H).map(([x, y]) => [x, y, 1]), 160), e);
      const [xs, ys] = [pts.map((q) => q[0]), pts.map((q) => q[1])];
      const [x0, y0] = [Math.min(...xs), Math.min(...ys)];
      const bild = B.folie(after);
      nur(ctx, pts, (c) => { c.drawImage(bild, l, 0, r - l, H, x0, y0, Math.max(...xs) - x0, Math.max(...ys) - y0); blass(c, 1 - s2(lin(0.45, 1, e)), (d) => form(d, B.ALLES, '#2a2138', sh(0, 160, 0, 560, '#5a5070', 0.4))); });
      return undefined;
    }
    after(ctx);
    for (const [seite, kante0, weit] of [[-1, l, l + 90], [1, r, W - r + 90]]) {
      const x = kante0 + seite * g * weit;
      form(ctx, poly(Math.min(x, x - seite * 90), -20, 90, H + 40), null, sh(x + seite * 10, 0, x - seite * 74, 0, '#1c0c2c', 0.6 * lin(0, 0.12, g)));
      nur(ctx, seite < 0 ? poly(-20, -20, x + 20, H + 40) : poly(x, -20, W + 20 - x, H + 40), (c) => { c.translate(seite * g * weit, 0); before(c); });
      form(ctx, poly(x - (seite > 0 ? 0 : 5), -20, 5, H + 40), rgba('#fffdf2', lin(0, 0.1, g)));
    }
    return undefined;
  } },
};

// ═══ S.32 · she goes and stands there by herself ═══
const kam32 = (t, s) => 1.02 + 0.06 * zieh(lin(s.r('S.32'), s.r('S.33'), t));
/** Legs for maedchen({ legs: false }) when she looks to the right: then the foot with the shoe is the near one, as in the picture after this */
const beine = (ctx, x, y, h, p) => scaled(ctx, x, y, h / 1000, (c) => {
  const [coat, lit, dark] = WHO.girl.look.coat;
  c.scale(-1, 1);
  form(c, limb([[0, 0], ...p.lF], [72, 56, 42]), mixHex(coat, dark, 0.62));
  form(c, (q) => blob(q, [[-42, 6], [-34, -26], [24, -20], [90, 18], [88, 46], [-38, 48]].map(([a, b]) => [a + p.lF[1][0], b + p.lF[1][1]])), '#d9c7a6', sh(p.lF[1][0] + 100, 0, p.lF[1][0] - 20, 0, '#f4ead2', 0.7));
  form(c, poly(p.lF[1][0] - 44, p.lF[1][1] - 44, 78, 16), '#b85a28');
  schuh(c, p.lN[1][0] + 22, p.lN[1][1] + 42, 158, { colours: SCHUH.girl, l: 0.5, r: 0.9 });
  form(c, limb([[0, 0], ...p.lN], [72, 56, 42]), coat, sh(-20, -76, 10, 0, lit, 0.2), sh(p.lN[0][0] + 70, p.lN[0][1], p.lN[0][0], p.lN[0][1], lit, 0.4));
});
/** S.32 in layers, back to front: on the way down to her shoe they change one after the other */
const teile32 = (t, s) => {
  const geh = lin(s.w('goes') - 0.45, s.w('backs') + 0.75, t); // backwards, step by step
  const steht = at(t, s.w('backs') + 0.7, 0.5);
  const gross = at(t, s.w('asked') - 0.55, 0.6); // she makes herself tall
  const seite = (ctx, draw) => { ctx.save(); ctx.translate(W, 0); ctx.scale(-1, 1); draw(ctx); ctx.restore(); }; // drawn with the light from the left, seen from the other side: light and you are on the right
  const raum = (ctx, draw) => seite(ctx, () => nah(ctx, kam32(t, s), 1180, 560, draw));
  const x = mix(724, 1066, s2(geh));
  const h = 560;
  const ph = geh * 2.6;
  const y = 962 - 0.43 * h - 3 * Math.abs(Math.sin(ph * Math.PI * 2)) * (1 - steht) - 8 * gross;
  const pose = posen(geht(-ph, 0.62 * (1 - steht)), { ...POSE3.steht, lF: [[-12, 200], [-76, 384]], lean: -0.03 - 0.03 * gross, head: -0.06 * gross, aN: [[-18, -116], [-6, 12]], aF: [[0, -120], [14, 6]] }, steht); // the foot in the sock is at the wood
  return {
    wand: (ctx) => raum(ctx, (c) => c.drawImage(B.seitenFlur(), -100, -100)),
    pfosten: (ctx, licht = 1) => raum(ctx, (c) => {
      B.seitenPfosten(c);
      halo(c, 1010, 500, 460, '#ffe7a8', 0.5 * steht * licht);
      form(c, [[x - 40, 956], [x + 50, 950], [Math.min(1150, x + 420), 948], [Math.min(1150, x + 420), 984], [x + 40, 976]], rgba('#2a1030', 0.4 * licht));
    }),
    beine: (ctx) => raum(ctx, (c) => beine(c, x, y, h, pose)),
    sie: (ctx) => raum(ctx, (c) => maedchen(c, x, y, h, pose, { t, flip: true, l: 0.35, r: 1, legs: false })),
    du: (ctx) => seite(ctx, () => { // you wait at the edge, book and pencil in your hands
      const ort = [170, 1560, 1330];
      personS(ctx, ...ort, { t, ...WHO.old, arms: 'none', nod: 0.16 + 0.1 * steht, bow: 0.08, l: 1, r: 0.25 });
      B.heft(ctx, 560, 900 - 10 * steht + 4 * Math.sin(t * 1.3), 380, { rot: -0.1 });
      B.armP(ctx, ...ort, [[30, -740], [150, -560], [262, -508 + 3 * Math.sin(t * 1.3)]], WHO.old.look, { l: 0.9, r: 0.5, wide: 1.1 });
    }),
  };
};
const vonSelbst = {
  id: 'S.32',
  draw(ctx, t, s) {
    const T = teile32(t, s);
    for (const teil of [T.wand, T.pfosten, T.beine, T.sie, T.du]) teil(ctx);
  },
  /** Down to her shoe, in one go. Both pictures lie on each other at the shoe. She is never see-through: her legs turn from the small drawing into the big one, only wall, floor and wood pass over */
  out: { k: 'fn', lead: 0.45, dur: 1.15, fn(ctx, u, before, after, t, s) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const [k, k33] = [kam32(t, s), kam33(t, s)];
    const A = [740 + 143 * k, 560 + 391 * k, 88 * k]; // the ball of that foot and the length of the shoe
    const Z = [900, 860 + 140 * k33, SOHLE * k33];
    const [x, y, r] = entlang(q4(u), A, Z);
    const alt = (draw, dx = 0, dy = 0) => nah(ctx, r / A[2], A[0], A[1], draw, x - A[0] + dx, y - A[1] + dy);
    const neu = (draw, dx = 0) => nah(ctx, r / Z[2], Z[0], Z[1], (c) => nah(c, k33, 900, 860, draw), x - Z[0] + dx, y - Z[1]);
    const grund = s2(lin(0.44, 0.56, u));
    if (grund <= 0) { alt(before); return undefined; }
    const [T32, T33] = [teile32(t, s), teile33(t, { ...s, a: s.r('S.33'), b: s.r('S.34') })];
    if (grund < 1) alt(T32.wand);
    // wall, skirting and floor of the new picture: their lines start where the old ones are and glide to their place, and they always fill the frame
    const e = s2(lin(0.5, 1, u));
    const zeile = (von, nach) => y + r * mix(von, (nach - 1000) / SOHLE, e);
    const [oben, leiste, boden, unten] = [Math.min(0, y - (1100 / SOHLE) * r), zeile(-63 / 88, 462), zeile(-21 / 88, 650), Math.max(H + 4, y + (180 / SOHLE) * r)];
    const g = Math.max(0.915, r / SOHLE);
    blass(ctx, grund, (c) => { for (const [v0, v1, y0, y1] of [[0, 562, oben, leiste], [562, 750, leiste, boden], [750, 1280, boden, unten]]) c.drawImage(B.bodenNah(), 0, v0, W + 200, v1 - v0, x - 1000 * g, y0, (W + 200) * g, y1 - y0 + 1); });
    // the post: the same edge, the wood gets finer
    const v = s2(lin(0.44, 0.54, u));
    if (r < 466) alt((c) => T32.pfosten(c, 1 - grund), -0.063 * r * v, -0.043 * r * v);
    blass(ctx, s2(lin(0.54, 0.74, u)), () => neu(T33.pfosten));
    // she
    const w = s2(lin(0.47, 0.86, u));
    blass(ctx, s2(lin(0.5, 0.75, u)), () => neu((c) => T33.licht(c, w)));
    if (u < 0.47) alt(T32.beine); else neu((c) => T33.beine(c, w));
    if (r < 450) alt(T32.sie, -0.41 * r * w);
    // you go out of the picture on the right, then your shoes come in there
    if (r < 380) alt(T32.du);
    if (u > 0.62) neu(T33.du, 620 * (1 - lin(0.62, 1, u)) ** 3);
    return undefined;
  } },
};

// ═══ S.33 · on her toes, a little ═══
const kam33 = (t, s) => 1.02 + 0.09 * zieh(lin(s.r('S.33'), s.r('S.34'), t));
const SOHLE = 470; // the length of her shoe, its ball stands at (900, 1000)
/** Her trouser legs in S.32, measured from the ball of that shoe in lengths of the shoe: hem, knee, hip, and how thick there */
const BEINE32 = [[[-0.7, -0.72], [-0.406, -1.43], [-0.33, -2.7], [0.28, 0.356, 0.458]], [[-0.39, -0.42], [-0.202, -1.43], [-0.33, -2.7], [0.3, 0.356, 0.458]]];
/** S.33 in layers. w 0..1 only on the way here: 0 = her legs stand as in S.32, 1 = as in this picture */
const teile33 = (t, s) => {
  const runter = s.w('comes down');
  const hoch = q4(lin(s.a - 0.1, s.w('toes') + 0.2, t)) * (1 - 0.55 * bk(lin(runter - 0.1, runter + 0.5, t), 1.2) - 0.45 * q4(lin(s.w('comes down') + 0.42, s.w('comes down') + 0.8, t)));
  const zittert = hoch * (0.05 * Math.sin(t * 17) + 0.03 * Math.sin(t * 11)) * (1 - lin(runter - 0.2, runter, t));
  const f = clamp(hoch * 0.9 + zittert);
  const tief = (w) => 113 * (1 - w); // in S.32 both feet stand on one line
  return {
    pfosten(c) { // our post on the left, her back is against it
      form(c, [[296, 902], [330, 890], [-100, 1000], [-100, 1090]], rgba('#1f0f30', 0.4));
      pfosten(c, 150, -100, 900, 330, { tone: 'tag', side: 0, size: 'nah', l: 0.1, r: 0.95, from: 900 });
      form(c, [[-16, 900], [315, 900], [350, 925], [-16, 940]], rgba('#1f0f30', 0.35));
    },
    licht(c, w = 1) { // light runs under the heels
      for (const [x, y, b] of [[700, 950, 420], [560, 890 + tief(w), 360]]) { form(c, [[x - 40, y], [x + 190, y - 6], [x + 150, y + 26], [x - b - 260 * f, y + 62], [x - b - 300 * f, y + 30]], rgba('#2a1030', 0.5)); halo(c, x - 120, y - 6, 210, '#ffe6a0', 0.75 * f, { flat: 0.24 }); }
    },
    beine(c, w = 1) {
      const hose = (x, y, b, k) => {
        const [p, d] = [[[x, y], [x - 18, y - 230], [x - 40, y - 1000]], [b, b * 1.12, b * 1.3]];
        const alt = BEINE32[k];
        const [q, e] = w < 1 ? [p.map(([px, py], i) => [mix(900 + SOHLE * alt[i][0], px, w), mix(1000 + SOHLE * alt[i][1], py, w)]), d.map((dick, i) => mix(SOHLE * alt[3][i], dick, w))] : [p, d];
        const [hx, hb] = [q[0][0], e[0]];
        const rand = Math.max(hx + hb * 1.4, q[1][0] + e[1] * 1.15, q[2][0] + e[2] * 1.1); // the lit edge
        const [coat, , dark] = WHO.girl.look.coat;
        form(c, limb(q, e), k || w >= 1 ? coat : mixHex(mixHex(coat, dark, 0.62), coat, w), sh(rand, 0, hx - hb * 0.2, 0, '#ffcf98', (k ? 0.8 : 0.4) * mix(0.5, 1, w)), sh(hx - hb * 1.5, 0, hx - hb * 0.3, 0, '#6a2a1c', 0.7 * mix(0.3, 1, w)));
      };
      // far foot in the sock
      const kn = B.sockenfuss(c, 640, 906 + tief(w), 330, f, { l: 0.4, bein: [-6, -190] });
      hose(kn[0] - 6, kn[1] - 210, 84, 0);
      // near foot in the orange shoe
      const a = 0.55 * f;
      const L = SOHLE;
      const [bx, by] = [900, 1000];
      const S = (px, py) => [bx + (L / 1000) * ((px - 240) * Math.cos(a) - py * Math.sin(a)), by + (L / 1000) * ((px - 240) * Math.sin(a) + py * Math.cos(a))]; // a place on the shoe
      B.schuhKippt(c, bx, by, L, f, { colours: SCHUH.girl, l: 0.25, r: 1, swing: 0.25 * f + 0.1 * Math.sin(t * 3) });
      const ein = S(-254, -440); // the opening: her ankle goes down into it, the rim lies in front
      nur(c, (q) => { q.ellipse(...ein, 0.166 * L, 0.036 * L, 0.08 + a, 0, Math.PI); q.lineTo(...S(-520, -2600)); q.lineTo(...S(120, -2600)); q.closePath(); }, () => {
        const hoehe = mix(0.15, 1, w); // under the long trouser leg of S.32 it does not show
        form(c, limb([[ein[0] + 2, ein[1] + 14], [ein[0] - 6, ein[1] - 90 * hoehe], [ein[0] - 14, ein[1] - 220 * hoehe]], [57, 58, 66]), WHO.girl.look.skin[0], sh(ein[0] + 80, 0, ein[0] - 10, 0, '#ffcf98', 0.75), sh(0, ein[1] + 20, 0, ein[1] - 50, '#2a1018', 0.7));
      });
      hose(ein[0] - 14, ein[1] - 178, 104, 1);
    },
    du(c) { // your shoes wait
      form(c, [[1480, 1010], [2100, 990], [2100, 1060], [1300, 1070]], rgba('#2a1030', 0.4));
      schuh(c, 1800, 992, 560, { flip: true, l: 1, r: 0.4, colours: SCHUH.you });
      schuh(c, 1770, 1056, 600, { flip: true, l: 1, r: 0.4, colours: SCHUH.you, rot: 0.1 * Math.max(0, Math.sin(t * 5.5)) * lin(s.w('wait') - 0.2, s.w('wait'), t) * (1 - lin(runter - 0.1, runter + 0.1, t)) });
      form(c, limb([[1990, 900], [2010, 300], [2020, -200]], [150, 170, 180]), WHO.old.look.legs[0], sh(1820, 0, 1990, 0, '#c9b0c8', 0.5));
    },
  };
};
const zehen = {
  id: 'S.33',
  draw(ctx, t, s) {
    const T = teile33(t, s);
    nah(ctx, kam33(t, s), 900, 860, (c) => {
      c.drawImage(B.bodenNah(), -100, -100);
      for (const teil of [T.pfosten, T.licht, T.beine, T.du]) teil(c);
    });
  },
  out: kante({ line: (e) => { const y = mix(H + 270, -330, e); return [[-200, y], [W + 200, y - 60]]; }, over: false, slideA: [0, 90], slideB: [0, -120], lead: 0.6, dur: 0.95, ease: (u) => u ** 1.25, edge: (c, pts) => { const y = (pts[0][1] + pts[1][1]) / 2; B.heft(c, 930, y, 2300, { rot: -0.026, zettelchen: 0 }); } }), // you lift the book past the lens, it comes down on her head
};

// ═══ S.34–S.38 · book, pencil, date, two fingers ═══
const messen = {
  id: 'S.34',
  draw(ctx, t, s) {
    const { alt, neu } = B.NAHPFOSTEN;
    const buch = at(t, s.w('pencil') - 0.4, 0.38, (x) => 1 - (1 - x) ** 3);
    const zug = q4(lin(s.w('pencil') - 0.12, s.w('pencil') + 0.42, t));
    const datum = lin(s.w('date') - 0.02, s.w('date') + 0.44, t);
    const hin = q4(lin(s.w('pencil') + 0.4, s.w('date') - 0.02, t)); // the pencil moves over to write the date
    const dreh = q4(lin(s.w('spins') - 0.12, s.w('see') + 0.15, t));
    const finger = q4(lin(s.w('two') - 0.55, s.w('fingers') + 0.12, t));
    const auch = q4(lin(s.w("That's all") - 0.5, s.w("That's all") + 0.2, t));
    const sagt = at(t, s.r('S.38') - 0.1, 0.6);
    const v = zieh(lin(s.a, s.b, t));
    const weg = q4(lin(s.w('spins') - 0.35, s.w('spins') + 0.15, t));
    nah(ctx, 1.02 + 0.07 * v, 700, 560, (c) => {
      c.drawImage(B.messGrund(), -100, -100);
      alt.forEach((y, i) => { strich(c, 206 + i * 8, y + 10, 270 - i * 14, { thick: 8, seed: 61 + i }); strich(c, 520 + i * 8, y, 330 - i * 18, { thick: 9, seed: 71 + i, color: '#7a3a1a', label: i === 0 ? 'APR 30' : '', size: 54 }); });
      strich(c, 520, neu, 420, { thick: 10, seed: 82, u: zug, color: '#7a3a1a' });
      if (datum > 0) nur(c, B.poly(500, neu - 96, 30 + 420 * datum, 90), (q) => type(q, 'MAY 3', 566, neu - 20, { size: 66, font: 'italic', color: '#7a3a1a' }));
      if (zug > 0 && zug < 1) for (let i = 0; i < 18; i += 1) { const q = (t * 1.8 + i * 0.37) % 1; form(c, circlePts(520 + 420 * zug - (i % 6) * 14, neu + 10 + 190 * q * q, 1.6 + (i % 3), 10), rgba(i % 3 ? '#ffe2ae' : '#4a2a2a', 0.85 * (1 - q))); }
      // she leans against the wood; when she spins, her curls sweep past the lens
      const breit = Math.max(0.66, Math.abs(Math.cos(Math.PI * dreh)));
      const kx = 1150 + 420 * dreh;
      const hipY = neu + 742 + 20 * dreh + (1 - buch) * 3 + 4 * Math.sin(t * 1.5);
      form(c, (q) => blob(q, [[kx - 250, hipY - 640], [kx - 160, hipY - 760], [kx, hipY - 700], [kx, hipY + 200], [kx - 240, hipY + 200], [kx - 210, hipY - 300]]), rgba('#4a1c30', 0.36 * (1 - 0.8 * dreh)));
      c.save();
      c.translate(kx, hipY);
      c.scale(breit * (dreh > 0.5 ? -1 : 1), 1);
      maedchen(c, 0, 0, 1300, { ...POSE3.steht, lean: -0.02 - 0.08 * sagt, head: (dreh > 0.5 ? -0.06 : 0.02) - 0.34 * sagt + 0.015 * Math.sin(t * 2), aN: [[-10, -116], [10, 12]], aF: [[20, -120], [40, 6]] }, { t, l: dreh > 0.5 ? 1 : 0.4, r: dreh > 0.5 ? 0.5 : 1, top: 0.9 * (1 - buch) + 0.4 * Math.sin(Math.PI * dreh) });
      c.restore();
      if (dreh > 0 && dreh < 1) { // her curls sweep past the lens
        const wo = Math.sin(Math.PI * dreh);
const g = s2(lin(0.02, 0.4, dreh)) * s2(lin(0.98, 0.6, dreh)); // they grow out of the hair she has
        const [mx, my] = [kx + mix(dreh < 0.5 ? -95 : 95, 10, g), hipY - 715];
        for (let i = 0; i < 17; i += 1) { const w = i * 2.4 + dreh * 4; const weit = Math.sqrt((i + 0.5) / 17) * g; const [qx, qy, qr] = [mx + Math.cos(w) * (150 + 60 * wo) * weit, my + Math.sin(w) * 165 * weit, mix(30, 62 + 26 * ((i * 0.71) % 1), g)]; form(c, circlePts(qx, qy, qr, 36), WHO.girl.look.hair, orb(qx + 24, qy - 26, qr * 0.85, '#ffbe7a', 0.45 * g)); }
      }
      const by = mix(-240, neu - 64, buch) - 900 * weg;
      if (weg < 1) { B.heft(c, 1130, by, 620, { rot: 0.05 * (1 - buch) - 0.3 * weg }); haendeBuch(c, 1330, by - 44, t); }
    });
    // your hand with the pencil comes from the left
    const stift = at(t, s.w('pencil') - 0.6, 0.45) * (1 - q4(lin(s.w('date') + 0.45, s.w('date') + 1.05, t)));
    if (stift > 0.01) {
      const px = mix(530 + 415 * zug, 570 + 330 * datum, hin);
      const py = mix(neu, neu - 34 - 16 * Math.abs(Math.sin(t * 13)) * lin(0, 0.1, datum) * lin(1, 0.9, datum), hin) - 60 * Math.sin(Math.PI * hin);
      ctx.save();
      ctx.translate(px - 760 * (1 - stift), py + 340 * (1 - stift));
      ctx.scale(-1, 1);
      stiftHand(ctx, 0, 0, 600, { look: WHO.old.look, key: 'old' });
      ctx.restore();
    }
    // two fingers between the last line and this one
    if (finger > 0) {
      const gap = alt[0] - neu - 14;
      const druck = Math.max(0, Math.sin((t - s.w('fingers')) * 9)) * Math.exp(-Math.max(0, t - s.w('fingers')) * 3) * 8;
      ctx.save(); ctx.translate(mix(-900, 806, finger) - druck, 0); ctx.scale(-1, 1); zweiFingerHand(ctx, 0, (alt[0] + neu) / 2 + 2, gap, { look: WHO.old.look, key: 'old' }); ctx.restore();
    }
    if (auch > 0) { ctx.save(); ctx.translate(mix(1300, 838, auch), mix(1500, (alt[0] + neu) / 2 + 26, auch) + 4 * Math.sin(t * 1.7)); ctx.rotate(0.62); zweiFingerHand(ctx, 0, 0, 108, { look: MAEDCHENHAND, key: 'girl' }); ctx.restore(); }
  },
  out: schwenk([0, H], { lead: 0.35, dur: 1.2, seam: (c, u) => { const y = H * q4(u); if (y > 8) c.drawImage(B.wandleiste(), -100, y - 62 + 80 * q4(u)); } }), // the look goes up along the wood
};
const haendeBuch = (c, x, y) => { for (const [dx, dy] of [[0, 0], [34, 6], [66, 14]]) form(c, limb([[x + dx, y - 34 + dy], [x + dx - 6, y + 26 + dy]], [19, 16]), WHO.old.look.skin[0], sh(x + dx + 24, 0, x + dx - 10, 0, WHO.old.look.skin[1], 0.8)); };

// ═══ S.39–S.40 · WOW: all that bare wood above the line ═══
const hinauf = {
  id: 'S.39',
  draw(ctx, t, s) {
    const a = s.a - 0.7;
    const los = s.w('line') - 0.25;
    const cam = glideTo(t, [[a, [1.72, Math.log(2030)]], [s.w('bare'), [1.86, Math.log(1640)]], [los, [2.14, Math.log(1080)]], [los + 0.55, [3.35, Math.log(560)]], [los + 1.0, [5.2, Math.log(360)]], [los + 1.5, [7.7, Math.log(300)]], [los + 2.1, [9.2, Math.log(268)]], [s.b + 0.8, [9.72, Math.log(226)]]]);
    const [y, ls] = cam;
    const mitte = mix(512, 960, q4(lin(s.a + 0.2, los + 0.2, t)));
    B.himmelsPfosten(ctx, t, { y, s: Math.exp(ls), mitte, paar: (c, X, Y, k) => { // the two of them at the skylight
      const [x0, y0, w, h] = [X(0.98), Y(8.66), 0.86 * k, 0.56 * k];
      form(c, B.poly(x0 - 0.06 * k, y0 - 0.06 * k, w + 0.12 * k, h + 0.12 * k), '#c9a884', sh(x0, y0, x0 + w, y0 + h, '#5a4a7a', 0.6));
      form(c, B.poly(x0, y0, w, h), '#ffcf7e', orb(x0 + w * 0.5, y0 + h, w * 0.7, '#fff6d0', 0.9));
      halo(c, x0 + w / 2, y0 + h / 2, 1.0 * k, '#ffc06a', 0.55);
      nur(c, B.poly(x0 - 40, y0 - 200, w + 80, h + 200), () => {
        personF(c, x0 + w * 0.66, y0 + h + 0.8 * k, 1.3 * k, { t, ...WHO.old, nod: -0.7, turn: -0.5, l: 0.9, r: 0.3 });
        kindF(c, x0 + w * 0.27, y0 + h + 0.66 * k, 1.06 * k, { t, nod: -0.7, turn: -0.3, l: 0.9, r: 0.3 });
      });
    } });
  },
  fast: (s) => [[s.w('line') + 0.1, s.w('line') + 1.6]],
  out: schwenk([0, -H], { lead: 0.35, dur: 1.2 }), // the camera sinks past other posts
};
const glideTo = (t, keys) => glide(t, keys);

// ═══ S.41–S.42 · every child, the next line ═══
const KINDER = { // six children, none of them in yellow or orange
  lila: { look: dress(COAT.flieder, 'tan', { hair: '#3a2230' }), hair: 'bob' }, blau: { look: dress(COAT.schlaf, 'deep'), hair: 'short' }, moos: { look: dress(COAT.moos, 'light', { hair: '#a8743c' }), hair: 'curl' },
  pflaume: { look: dress(COAT.pflaume, 'brown', { hair: '#1c1230' }), hair: 'curl' }, schiefer: { look: dress(COAT.schiefer, 'light', { hair: '#d9b070' }), hair: 'bob' }, rose: { look: dress(['#a8607a', '#ffd8d0', '#4a2440'], 'deep', { hair: '#1b1230' }), hair: 'short' },
};
const WALD = [ // x, foot, px per metre, side of the door, colour, number of lines, child: who, on which side of the post
  [1010, 676, 62, 1, 3, 3, null], [700, 684, 70, -1, 5, 3, null], [1500, 684, 70, 1, 4, 3, null], [500, 700, 88, 1, 0, 4, ['rose', 1]], [1730, 706, 100, 1, 1, 4, ['schiefer', -1]], [890, 716, 112, -1, 2, 4, ['schiefer', 1]],
  [1290, 752, 168, 1, 0, 4, ['pflaume', -1]], [690, 790, 232, -1, 1, 5, ['blau', 1]], [1660, 850, 330, 1, 3, 4, ['moos', -1]],
];
const wald = {
  id: 'S.41',
  draw(ctx, t, s) {
    const v = zieh(lin(s.a, s.b, t));
    const sinkt = 1 - q4(lin(s.a - 0.4, s.a + 1.0, t));
    const strichU = (i) => q4(lin(s.w('next line') - 0.15 + i * 0.08, s.w('next line') + 0.4 + i * 0.08, t));
    const film = s.w('these films');
    ctx.drawImage(B.morgenHimmel(), -300 - 30 * v, -700 + 160 * sinkt);
    const ebene = (depth, draw) => { ctx.save(); ctx.translate(-120 * v * depth, 130 * sinkt * (0.4 + depth)); draw(ctx); ctx.restore(); };
    ctx.save(); ctx.globalCompositeOperation = 'screen'; // sun between the posts
    for (let i = 0; i < 9; i += 1) { const w = 0.25 + i * 0.33 + 0.02 * Math.sin(t * 0.5 + i); form(ctx, [[1250, 430], [1250 + 2300 * Math.cos(w - 0.05), 430 + 2300 * Math.sin(w - 0.05)], [1250 + 2300 * Math.cos(w + 0.05), 430 + 2300 * Math.sin(w + 0.05)]], rgba('#ffe0a0', 0.15)); }
    ctx.restore();
    const kindDazu = (c, x, y, k, i, [who, dir], hoch, buch = true) => {
      const h = hoch * k;
      const kx = x + dir * 0.235 * k;
      form(c, [[kx - 0.1 * k, y + 0.05 * k], [kx + 0.1 * k, y + 0.05 * k], [kx + (kx - 1250) * 0.8 + 0.2 * k, y + 0.62 * k], [kx + (kx - 1250) * 0.8 - 0.2 * k, y + 0.62 * k]], rgba('#3a2440', 0.28));
      kindS(c, kx, y + 0.05 * k, h, { t: t + i * 1.3, amp: 0, who: KINDER[who], flip: dir < 0, bib: false, l: x > 1250 ? 1 : 0.3, r: x > 1250 ? 0.3 : 1 });
      if (!buch) return;
      c.save(); c.translate(kx - dir * 0.03 * k, y + 0.05 * k - h * 0.985); c.rotate(0.04 * Math.sin(t * 1.7 + i * 2)); B.kleinesBuch(c, 0, 0, 0.36 * k, i + 2); c.restore();
    };
    WALD.forEach(([x, y, k, seite, nr, striche, kind], i) => ebene(k / 330, (c) => {
      const hoch = B.waldpfosten(c, x, y, k, { nr, striche, neu: strichU(i % 6), seite, dunst: 0.62 * (1 - lin(60, 190, k)) });
      if (kind) kindDazu(c, x, y, k, i, kind, hoch);
      if (i === 5) halo(c, 1250, 640, 900, '#ffe6a8', 0.5, { flat: 0.24 });
    }));
    // the one right in front of us: her line, her book
    const [vx, vy, vk] = [150, 1420, 830];
    let buchOrt = [0, 0];
    ebene(1.7, (c) => {
      const hoch = B.waldpfosten(c, vx, vy, vk, { nr: 5, striche: 5, neu: strichU(1), seite: -1 });
      kindDazu(c, vx, vy, vk, 3, ['lila', 1], hoch, false);
      scaled(c, vx + 0.235 * vk, vy + 0.05 * vk, (hoch * vk) / 1000, (q) => form(q, (p) => blob(p, [[-64, -890], [-10, -906], [36, -904], [32, -846], [20, -786], [0, -738], [-34, -722], [-78, -738], [-96, -810]]), KINDER.lila.look.hair)); // so close, a bare ear would look like an eye: her hair covers it
      buchOrt = [vx + 0.205 * vk - 204 * v, vy + 0.05 * vk - hoch * vk * 0.985 + 130 * sinkt * 2.1];
    });
    // two hands take the book off her head, open it in front of us, and the film runs in it
    const alle = s.w('for everybody');
    const nimm = ruck(lin(alle - 0.12, alle + 0.72, t)); // from her head to us, it turns its cover up on the way
    const auf = s2(lin(alle + 0.62, alle + 1.42, t));
    const greift = q4(lin(alle - 0.75, alle - 0.12, t));
    const w = zoom(300, 440, nimm);
    const [x, y] = [mix(buchOrt[0] - w * 0.53, 1010, nimm) + 6 * Math.sin(t * 1.1) * nimm, mix(buchOrt[1], 806, nimm) - 70 * Math.sin(Math.PI * nimm) - 6 * Math.sin(t * 1.3) * nimm];
    const seit = Math.max(0, t - film - 0.25);
    const k = Math.floor(seit / 1.0);
    const blatt = s2(lin(0.12, 0.78, seit % 1.0));
    const zeige = (c, n) => { c.drawImage(filmBild([0, 4, 1, 3, 2, 7, 5, 6][n % 8], 4), 0, 0, 414, 307); c.save(); c.globalCompositeOperation = 'screen'; form(c, B.poly(8, 30, 398, 220), null, orb(207 + 90 * Math.sin(t * 3 + n), 130, 240, '#ffe2a0', 0.22)); c.restore(); };
    if (auf > 0) halo(ctx, x, y - 200, 760, '#fff0c0', 0.85 * auf);
    B.buchKlappt(ctx, x, y, w, nimm, auf, zeige, { k, blatt });
    for (const q of [-1, 1]) {
      const [hx, hy] = [q < 0 ? mix(x + 4, x - 0.97 * w, s2(lin(0.3, 1, auf))) : x + w * mix(1.03, 0.97, auf), y - 0.12 * w * nimm + 900 * (1 - greift)];
      form(ctx, limb([[hx + q * (30 + 60 * (1 - nimm)), Math.max(hy + 620, H + 160)], [hx + q * 36, hy + 240], [hx + q * 14, hy + 76]], [84, 70, 50]), '#efe3c8', sh(hx - 60, 0, hx + 40, 0, '#fffaf0', 0.8), sh(hx + 90, 0, hx + 20, 0, '#a08a78', 0.6));
      haendchen(ctx, hx, hy + 26, -Math.PI / 2 - q * 0.3, WHO.girl.look.skin, false, 1.35);
    }
  },
  out: spalt({ y: [676, 684], lead: 0.55, dur: 1.2, move: false, edge: (c, top, low, u) => { const q = q4(lin(0, 0.45, u)); for (const p of [B.poly(-10, -10, W + 20, top + 10), B.poly(-10, low, W + 20, H - low + 20)]) nur(c, p, () => strich(c, 190, 680, 1540, { thick: 15, seed: 91, u: q, tilt: 0 })); }, ease: (u) => q4(lin(0.36, 1, u)) }), // a pencil line runs across the picture and opens it
};

// ═══ S.43 · the pencil writes ═══
const abo = {
  id: 'S.43',
  draw(ctx, t, s) {
    const v = zieh(lin(s.a, s.b, t));
    const da = s.w('subscribe');
    const schreibt = lin(s.a - 0.1, da + 0.5, t);
    const linie = 1; // it brought us here
    const leer = at(t, s.w('there') - 0.1, 0.5);
    const mess = q4(lin(s.w('measure') - 0.15, s.w('measure') + 0.5, t));
    nah(ctx, 1.02 + 0.03 * v, 960, 500, (c) => {
      c.drawImage(B.aboHolz(), -100, -100);
      const [x0, x1, y] = [196, 1726, 640];
      nur(c, B.poly(0, 250, x0 + (x1 - x0) * schreibt, 420), (q) => {
        type(q, 'SUBSCRIBE', 963, y - 34, { size: 306, weight: 700, align: 'center', color: rgba('#fff4cc', 0.55) });
        type(q, 'SUBSCRIBE', 960, y - 40, { size: 306, weight: 700, align: 'center', color: '#2a2138' });
      });
      { const los = lin(s.b - 0.5, s.b - 0.36, t); if (los < 1) strich(c, 190, y + 40, 1540, { thick: 15 * (1 - los), seed: 91, u: linie, tilt: 0 }); }
      // the next line, its date still empty
      blass(c, leer, () => { for (let i = 0; i < 9; i += 1) form(c, limb([[1290 + i * 48, 232], [1316 + i * 48, 232]], [3.4, 3.4], 4), rgba('#5a3a3c', 0.75)); });
      strich(c, 560, 236, 690, { thick: 11, seed: 95, u: mess, tilt: 0, color: '#7a3a1a' });
      // the pencil
      const hoch = q4(lin(da + 0.5, da + 1.0, t));
      const tip = [mix(x0 + (x1 - x0) * schreibt, 560 + 690 * mess, hoch), mix(y - 130 + 84 * Math.sin(t * 24) * (schreibt < 1 ? 1 : 0), 236, hoch) - 70 * Math.sin(Math.PI * hoch)];
      c.save();
      c.translate(...tip);
      c.rotate(mix(0.6, -0.85, hoch));
      c.drawImage(soft('s7 pencil shade', 900, 700, (q) => form(q, limb([[50, 60], [330, 250], [660, 420]], [16, 80, 150]), rgba('#5a2f4a', 0.5)), 30), -40, -20, 900, 700);
      stiftHand(c, 0, 0, 640, { look: MAEDCHENHAND, key: 'girl' });
      c.restore();
    });
  },
  out: werde({ from: B.poly(156, 676, 1590, 14), to: B.poly(182, 940, 1556, 36), colour: ['#2a2138', '#c39a68'], open: 'hoch', push: 1.0, lead: 0.5, dur: 1.2 }), // the line is the edge of the box
};

// ═══ S.44–S.46 and the end picture ═══
const KISTE = { x: 960, y: 944, w: 1480 };
const imKarton = (hx, hy) => [KISTE.x - KISTE.w / 2 + (hx / 1920) * KISTE.w, KISTE.y - (1080 - hy) * (KISTE.w / 1920)]; // place in the hall → place in the box
const ZETTEL = { box: [972, 172, 430], ende: [960, 150, 400] };
/** The note drops into the picture on its pin and swings out. e = how far we are in the hall */
const zettelHaengt = (ctx, t, s, e) => {
  const [los, da] = [s.w('waitlist') - 0.42, at(t, s.w('waitlist') - 0.42, 0.62, (x) => 1 - (1 - x) ** 3)];
  if (da > 0) zettel(ctx, mix(ZETTEL.box[0], ZETTEL.ende[0], e), mix(-330, mix(ZETTEL.box[1], ZETTEL.ende[1], e), da), mix(ZETTEL.box[2], ZETTEL.ende[2], e), { rot: -0.02, sway: 0.012 * Math.sin(t * 1.1) + 0.09 * Math.sin((t - los) * 7) * Math.exp(-Math.max(0, t - los) * 2.2) });
};
const kam44 = (t, s) => 1 + 0.045 * zieh(lin(s.a, s.b, t));
const schachtel = {
  id: 'S.44',
  draw(ctx, t, own, { mitZettel = true } = {}) {
    const s = SCH(own);
    const setzt = q4(lin(s.w('share') - 0.15, s.w('share') + 0.55, t));
    nah(ctx, kam44(t, s), 960, 560, (c) => {
      c.drawImage(B.werktisch(), -100, -100);
      // strips of film hang behind it in the dark
      for (let i = 0; i < 4; i += 1) for (const x of [24, 1716]) { c.save(); c.translate(x + 90, -30); c.rotate(0.03 * Math.sin(t * 0.7 + x)); c.globalAlpha *= 0.42; c.drawImage(filmBild((i * 3 + (x > 900 ? 2 : 0)) % 8, 2.2), -90, 30 + i * 140, 186, 138); c.restore(); }
      halo(c, 960, 960, 1200, '#ffb65c', 0.5, { flat: 0.2 });
      schuhschachtel(c, KISTE.x, KISTE.y, KISTE.w, { t, figur: 0, licht: 1, deckel: 0 });
      const [lx, ly] = imKarton(FLUR.lamp.x, FLUR.lamp.y);
      halo(c, lx, ly + 20, 420, P.amber, 0.35 + 0.05 * Math.sin(t * 2));
      const [ax, ay] = imKarton(FLUR.anlage.x, FLUR.anlage.y);
      lichtkreis(c, ax, ay, 25, { offen: 1, a: 0.55 + 0.3 * Math.sin(t * 1.7), wide: 0.14 });
      // the tiny you: stands in the model, then sits down on the threshold
      const [fx, fy] = imKarton(1190, 846);
      form(c, B.poly(fx - 96, fy - 62, 230, 64), HOLZ[0], sh(fx - 110, 0, fx + 60, 0, HOLZ[1], 0.8), sh(0, fy + 4, 0, fy - 40, HOLZ[2], 0.5));
      form(c, B.poly(fx - 102, fy - 70, 242, 12), HOLZ[1], sh(fx + 150, 0, fx, 0, HOLZ[0], 0.8));
      form(c, [[fx - 60, fy + 16], [fx + 40, fy + 14], [fx + 240, fy + 30], [fx + 180, fy + 44]], rgba('#2a1430', 0.4));
      const h = 292;
      personS(c, fx + 20 * setzt, fy + 14, h, { t, ...WHO.you, look: WHO.you.look, flip: true, sit: setzt, arms: 'down', nod: 0.1 - 0.25 * at(t, s.w('soon') - 0.1, 0.5), l: 0.3, r: 1 });
    });
    if (mitZettel) zettelHaengt(ctx, t, s, 0);
  },
};
/** The post of the little hall as it stands there when everything around it is dark: painted once, as large as it is in the end */
const pfostenImKasten = (s) => art('s7 pfosten im kasten', Math.round(B.ENDE.w), 2700, (c) => {
  const t = mix(ENDSTART(s) - 0.78, ENDSTART(s) + 0.5, 0.5); const k = kam44(t, SCH(s)); const [x, y] = [960, 560 + 137.3 * k];
  c.translate(Math.round(B.ENDE.w) / 2, 2700);
  nah(c, B.ENDE.w / (47.8 * k), x, y, (q) => schachtel.draw(q, t, s, { mitZettel: false }), -x, -y);
});
/** The end picture: the hall at night. It hardly moves */
const endbild = (ctx, t, s) => nah(ctx, 1 + 0.012 * lin(s.a + 3, s.b, t), 960, 560, (q) => {
  q.drawImage(B.endFlur(), -100, -100);
  const atem = 0.5 + 0.5 * Math.sin((t - s.a) * 0.9);
  halo(q, 960, 330, 760, P.amber, 0.2 + 0.05 * atem);
  anlage(q, 640, 300, 92, { muster: (h, i) => MUSTER.offen(h, i) * (0.45 + 0.4 * atem), l: 0.2, right: 1, glow: 0.8 });
  form(q, limb([[770, 1002], [960, 1000], [1240, 1010]], [20, 34, 18]), rgba('#06081f', 0.5));
  schuh(q, 872, 992, 270, { l: 0.5, r: 0.5, swing: 0.05 * Math.sin(t * 0.8) });
  schuh(q, 1048, 1010, 276, { l: 0.5, r: 0.5, swing: 0.05 * Math.sin(t * 0.8 + 1) });
});
const ende = {
  id: 'S.46',
  draw(ctx, t, s) {
    const u = lin(ENDSTART(s) - 0.78, ENDSTART(s) + 0.5, t);
    const e = s2(u);
    if (u >= 1) endbild(ctx, t, s);
    else { // the camera goes into the box, up to the post. The light goes out, only the post keeps it, then the hall comes out of the dark
      const k = kam44(t, SCH(s));
      const [A, Z] = [[960, 560 + 137.3 * k, 47.8 * k], [B.ENDE.x, B.ENDE.boden, B.ENDE.w]]; // the foot of the post and its width
      const [x, y, r] = entlang(e, A, Z);
      const [ga, gz] = [r / A[2], r / Z[2]];
      if (u < 0.5) { // everything but the post goes dark
        nah(ctx, ga, A[0], A[1], (q) => schachtel.draw(q, t, s, { mitZettel: false }), x - A[0], y - A[1]);
        ctx.fillStyle = rgba('#070a24', s2(lin(0, 0.5, u))); ctx.beginPath(); ctx.rect(-20, -20, W + 40, H + 40); ctx.rect(x - r / 2, -20, r, y + 20); ctx.fill('evenodd');
      } else {
        form(ctx, B.ALLES, '#070a24');
        const q = r / B.ENDE.w; ctx.drawImage(pfostenImKasten(s), x - r / 2, y - 2700 * q, r, 2700 * q);
        const da = s2(lin(0.5, 1, u));
        if (da > 0.004) { ctx.save(); ctx.globalAlpha *= da; ctx.drawImage(B.folie((c) => nah(c, gz, Z[0], Z[1], (q) => endbild(q, t, s), x - Z[0], y - Z[1]), (c) => ohneRand(c, x - Z[0] * gz, y - Z[1] * gz, gz)), 0, 0); ctx.restore(); }
      }
    }
    zettelHaengt(ctx, t, s, e);
  },
};
const ENDSTART = (s) => s.we('comment') + 0.55;
const SCH = (s) => ({ ...s, a: s.r('S.44'), b: s.r('S.46') + 1.6, w: (phrase) => s.T.G(phrase, 0, s.r('S.44') - 0.5) });

export default (T) => [spaet, pfostenNacht, hunger, zeigher, plan, zweiWelten, schalterBild, insBett, frage, zaehlen, antwort, erdumrundung, umgedreht, blattLeer, vonSelbst, zehen, messen, hinauf, wald, abo, schachtel, ende];
