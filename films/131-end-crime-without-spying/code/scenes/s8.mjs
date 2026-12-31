// Station 8 „eine Superintelligenz nimmt ab“ (8.01 bis 8.18) und der Schluss (S.01 bis S.25, Endbild). Bilder: docs/shots.md, Verwandlungen: Übergangskarte in docs/MOTION.md, Dinge: lib/s8_teile.mjs
import {
  art, at, bk, blob, canvas, castShadow, circlePts, clamp, dress, flatLook, form, H, halo, lin, memo, mix, mixHex, orb, osc, P, personF, personS, personT, plate, prng, q4, rgba, ring, s2, scaled, sh, spline, spoken, stage, STRIDE, type, W, widthOf, words, xo,
} from '../../../../bausatz/index.mjs';
import { aim, hand, POSE } from '../../../../bausatz/hands.mjs';
import { blase, bodenbild, crowd, haus, haustuer, kamera, ki, klinke, kreide, laterne, mappe, personOben, schachtel, strassenzug, strich, WHO, zettel, zipfel } from '../lib/f131_teile.mjs';
import { blass, handMitTelefon, himmel, RAD, rect, standbild, sterne, wurf } from '../lib/hook_teile.mjs';
import { auto, autoOben, drin, fall, flaeche, foto, fugen, legt } from '../lib/s2_teile.mjs';
import { arm } from '../lib/s3_teile.mjs';
import { flocken, papierberg } from '../lib/s4_teile.mjs';
import { goldband, taube } from '../lib/s6_teile.mjs';
import {
  ABEND, AMT, baumS, brett, c3i, c3io, c3o, du, fahrt, FRAU, haeuschen, himmelS, hoererG, kante, kreisum, legtHimmel, MORGEN, NACHT, oeffnet, ohne, ort, orte, ortK, ringS, samt, schrumpft, schwenk, TAG, tafelS, traegt, VOLL, wendel, wird, wolken,
} from '../lib/s8_teile.mjs';

const canvasS = (w, h) => { const [p, c] = canvas(w, h); return [p, c]; };
const box = (ctx, x, y, w, h, colour) => { ctx.fillStyle = colour; ctx.fillRect(x, y, w, h); };
const r = (id) => (s) => s.r(id);
const schritt = (x, h) => x / (STRIDE * h);
const kreideT = (ctx, text, x, y, size, a = 1, options = {}) => { if (a <= 0.004) return; const { picture, w, h } = kreide(text, size, options); ctx.save(); ctx.globalAlpha *= a; ctx.drawImage(picture, x - w / 2, y - size * 0.92, w, h); ctx.restore(); };

// ══ 8.01, 8.02 · Anbruch des Tages über dem ganzen Land, überall wird abgehoben ══
const S1 = stage({ x: 0, h: 34, d: 20, yh: 700, f: 1000 });
const ORTE1 = (() => { // Ortschaften bis zum Horizont, hinten zuerst
  const random = prng(801); const out = [];
  let z = 5200;
  while (z > 58) { const breit = (W / 2 + 160) / S1.k(z); const n = Math.round(mix(5, 22, clamp(Math.log(z / 62) / 4.4))); for (let i = 0; i < n; i++) out.push({ x: breit * (((i + 0.15 + 0.7 * random()) / n) * 2 - 1), z: z * (0.94 + 0.12 * random()), v: random(), i: out.length }); z /= 1.3; }
  return out.sort((a, b) => b.z - a.z);
})();
const RINGE1 = (() => { const random = prng(808); const out = []; let z = 6000; while (z > 70) { const breit = (W / 2 + 120) / S1.k(z); const n = Math.round(mix(9, 40, clamp(Math.log(z / 62) / 4.4))); for (let i = 0; i < n; i++) out.push({ x: breit * (((i + 0.1 + 0.8 * random()) / n) * 2 - 1), z: z * (0.9 + 0.2 * random()), v: random(), i: out.length }); z /= 1.24; } return out.sort((a, b) => b.z - a.z); })();
const land1 = (c) => {
  legtHimmel(c, himmelS('801', MORGEN, { yh: 700, lx: 1130, stark: 1.05, breit: 760, hoch: 330 }));
  wolken(c, 81, { y0: 110, y1: 600, n: 13, licht: '#ffc48c', dunkel: '#54376a', a: 0.62 });
  flaeche(c, '801 land', -40, 700, W + 80, 420, (x, y) => { const d = (y - 700) / 380; return 0.1 + 0.72 * Math.exp(-d * 7) * (0.45 + 0.55 * Math.exp(-(((x - 1130) / 620) ** 2))) + 0.13 * Math.exp(-(((x - 1130) / 900) ** 2)); }, [[0, '#181233'], [0.25, '#33234f'], [0.5, '#774b66'], [0.75, '#d68b6c'], [1, '#ffe0a0']]);
  const random = prng(82);
  // Felder als schräge Streifen
  for (let i = 0; i < 60; i++) { const z = 62 * 1.105 ** (i % 40) * (0.9 + 0.2 * random()); const x = (random() * 2 - 1) * (1050 / S1.k(z)); const [l, d] = [30 + 50 * random(), z * 0.09]; form(c, [S1.pt(x, 0, z), S1.pt(x + l, 0, z), S1.pt(x + l * 1.15, 0, z + d), S1.pt(x + l * 0.1, 0, z + d)], rgba(random() > 0.5 ? '#e59a74' : '#100c28', 0.16)); }
  // ein Fluss trägt das Morgenlicht herunter
  const fl = [[70, 2500], [40, 900], [-30, 480], [60, 300], [10, 190], [-24, 130], [-16, 96], [-40, 62], [-46, 40]];
  const L = spline(fl.map(([x, z]) => S1.pt(x, 0, z)), 90); const D = spline(fl.map(([x, z]) => S1.pt(x + 3 + z * 0.012, 0, z)), 90);
  form(c, [...L, ...D.toReversed()], '#f0ab78', sh(0, 1080, 0, 760, '#6c4a78', 0.85), sh(0, 705, 0, 760, '#fff0c0', 0.9));
  // die Ortschaften
  for (const o of ORTE1) {
    const k = S1.k(o.z); const n = 5 + Math.floor(5 * o.v); const rn = prng(o.i + 7); const hell = 0.35 + 0.65 * Math.exp(-(((S1.X(o.x, o.z) - 1130) / 900) ** 2));
    for (let i = 0; i < n; i++) { const [x, y] = S1.pt(o.x + (i - n / 2) * 6.4 + 2 * rn(), 0, o.z + 4 * rn()); const b = (6.4 + 2 * rn()) * k; if (b < 1.4) { box(c, x, y - b, b, b, mixHex('#4a3158', '#a86a72', hell * 0.5)); continue; } haeuschen(c, x, y, b, { farbe: mixHex('#2b1f49', '#5a3a5c', hell * 0.6), dach: '#1d1537', licht: '#ffc07e', nach: x < 1130 ? 1 : -1, stark: hell, hoch: 0.6 + 0.3 * rn(), fenster: 1 }); }
    if (o.v > 0.6 && k > 0.6) { const [x, y] = S1.pt(o.x + 9, 0, o.z); const h = 16 * k; form(c, [[x - 0.1 * h, y], [x - 0.1 * h, y - 0.62 * h], [x, y - h], [x + 0.1 * h, y - 0.62 * h], [x + 0.1 * h, y]], '#2a1e47', sh(x + (x < 1130 ? 0.12 : -0.12) * h, 0, x, 0, '#ffc07e', hell)); }
  }
  // die Lichtkante selbst: der Horizont
  for (const [h, a] of [[34, 0.3], [12, 0.75], [4, 1]]) form(c, rect(-40, 700 - h, W + 80, h * 1.5), null, orb(1130, 700, 1300, '#fff2c8', a, 1.3));
  halo(c, 1130, 700, 620, '#ffd890', 0.55);
};
const an801 = (o, t, s) => { const alle = s.w('takes') + 0.05 + 0.5 * o.v; const ruck = s.w('once'); const u = bk(lin(alle, alle + 0.4, t), 1.6); return u * (1 + 0.28 * s2(lin(ruck - 0.12, ruck + 0.08, t)) * Math.exp(-5 * Math.max(0, t - ruck - 0.08))); };
const KAM1 = { x: 1020, y: 640, size: 430 };
const nah801 = (t, s) => c3io(lin(s.r('8.02') - 0.8, s.r('8.02') + 0.85, t));
const RING1 = [560, 360, 92];
function h801(ctx, t, s) {
  const v = nah801(t, s);
  ctx.save(); ctx.translate(0, -46 * v);
  standbild(ctx, 's8 801', land1);
  for (const o of RINGE1) {
    const u = an801(o, t, s); if (u <= 0) continue;
    const k = S1.k(o.z); const [x, y] = S1.pt(o.x, 15 + 1.2 * Math.sin(t * 0.8 + o.i), o.z); if (x < -80 || x > W + 80) continue;
    const g = Math.max(2.2, 5.4 * k ** 0.92) * u;
    ringS(ctx, x, y, g, { licht: k > 5 ? 0.8 : 0, hoerer: k > 7.2 ? u : null, t: t + o.i, dick: 0.16, a: k < 0.5 ? 0.75 : 1 });
  }
  ctx.restore();
  // vorn: zwei Häuser, dazwischen der Mast mit der Kamera im Tuch
  if (v <= 0) return;
  ctx.save(); ctx.translate(0, 1240 * (1 - v));
  ctx.drawImage(art('s8 801 vorn', W, 1160, (c) => {
    haus(c, 300, 1150, 800, { art: 1, farbe: 'pflaume', tag: 0.35, warm: 1, stark: 0.9, lampe: 'r' });
    haus(c, 1690, 1150, 740, { art: 0, farbe: 'schiefer', tag: 0.35, warm: 1, stark: 0.9, lampe: 'l' });
  }), 0, 0);
  kamera(ctx, KAM1.x, KAM1.y + 4 * Math.sin(t * 0.8), KAM1.size, { yaw: -52, pitch: 13, von: 20, tuch: 1, wind: 0.6, warm: 0.9, halter: { art: 'mast', nach: [560, 330] }, t });
  if (!traegt('ring')) ringS(ctx, ...RING1.slice(0, 2).map((p, i) => p + (i ? 7 * Math.sin(t * 1.1) : 0)), RING1[2], { hoerer: 1, t });
  ctx.restore();
}

// ══ 8.03 bis 8.06 · Astras Bühne: Vorhang auf, dahinter ein Badezimmer ══
const BUEHNE = (t, s) => mix(0.56, 1, c3io(lin(s.r('8.04') - 0.62, s.r('8.04') + 0.5, t)));
const auf803 = (t, s) => c3io(lin(s.r('8.04') - 0.55, s.r('8.04') + 0.4, t));
const SPOT3 = [960, 470, 430];
const SPIEGEL = [1318, 176, 452, 468];
const bad8 = (c) => {
  // Fliesen im Licht des Telefons
  flaeche(c, '804 wand', -40, -40, W + 80, H + 80, (x, y) => 0.1 + 0.85 * fall(x, y, 880, 640, 640, 0.95) + 0.2 * fall(x, y, 1540, 400, 420, 1), [[0, '#130f2a'], [0.3, '#2b2547'], [0.55, '#4f4468'], [0.8, '#9c7f8c'], [1, '#ecd0b0']], { grain: 0.36 });
  fugen(c, -40, 60, W + 80, 840, 118, 84, 'rgba(12,9,34,.42)', 4, 0.5);
  form(c, rect(-40, 520, W + 80, 26), '#6d4a6b', sh(700, 0, 1500, 0, '#e9b48e', 0.6), sh(0, 550, 0, 530, '#1a1230', 0.7));
  // die Tür: zu, verriegelt
  form(c, rect(150, 150, 480, 800), '#241a3c', sh(640, 500, 560, 500, '#e9b48e', 0.5));
  form(c, rect(184, 184, 412, 766), '#4c3a5e', sh(640, 640, 230, 420, '#b98a86', 0.85), sh(150, 0, 330, 0, '#17112b', 0.8));
  for (const y of [226, 590]) form(c, rect(232, y, 316, y > 500 ? 300 : 320), '#3d2e50', sh(232, y, 330, y + 60, '#150f28', 0.8), sh(556, y + 300, 440, y + 200, '#c4928a', 0.6));
  klinke(c, 548, 560, 96, { nach: 'links' });
  form(c, rect(556, 452, 66, 24), '#caa04c', sh(556, 446, 600, 480, '#fff0b8', 0.9)); form(c, (q) => q.arc(566, 464, 14, 0, 7), '#8f6126');
  // Waschbecken, Brett, leeres Portemonnaie
  form(c, rect(1290, 700, 520, 26), '#a98a92', sh(0, 696, 0, 720, '#ffe9c4', 0.9), sh(1820, 0, 1600, 0, '#3b2a4c', 0.7));
  form(c, (q) => { q.moveTo(1300, 760); q.lineTo(1860, 760); q.quadraticCurveTo(1850, 940, 1660, 960); q.lineTo(1500, 960); q.quadraticCurveTo(1310, 940, 1300, 760); }, '#b7a0aa', sh(1240, 740, 1560, 900, '#fff0d4', 0.75), sh(1900, 980, 1600, 820, '#3a2b50', 0.9));
  form(c, (q) => q.roundRect(1280, 744, 600, 34, 17), '#d9c3c0', sh(0, 740, 0, 772, '#fff6e0', 0.9));
  form(c, [[1562, 960], [1610, 960], [1604, 1120], [1568, 1120]], '#8e7a8c', sh(1560, 0, 1600, 0, '#f3dcc0', 0.6));
  // Spiegel mit beschlagenem Rand
  const [x, y, w, h] = SPIEGEL;
  form(c, (q) => q.roundRect(x - 16, y - 16, w + 32, h + 32, 34), '#8d6a50', sh(x - 20, y - 20, x + 200, y + 200, '#ffe2ac', 0.85), sh(x + w, y + h, x + 200, y + 260, '#3b2436', 0.8));
  drin(c, (q) => { q.roundRect(x, y, w, h, 22); }, (q) => { flaeche(q, '804 spiegel', x, y, w, h, (px, py) => 0.3 + 0.55 * fall(px, py, x + 60, y + h, 460, 1) + 0.16 * Math.sin((px + py) * 0.012), [[0, '#2a2747'], [0.5, '#6e6a8c'], [1, '#dcd6da']]); for (let i = 0; i < 5; i++) form(q, [[x + 40 + i * 90, y - 20], [x + 70 + i * 90, y - 20], [x - 160 + i * 90, y + h + 20], [x - 190 + i * 90, y + h + 20]], 'rgba(255,255,255,.05)'); });
};
/** Diensthemd am Haken: Schultern, Kragen, Abzeichen */
const hemd8 = (c, x, y, t) => {
  c.save(); c.translate(x, y); c.rotate(0.012 * Math.sin(t * 0.9));
  strich(c, [[0, -8], [0, 12], [-92, 44], [92, 44], [0, 12]], '#c98f4c', 7);
  form(c, [[-54, 30], [54, 30], [116, 62], [170, 250], [112, 276], [96, 200], [100, 430], [-100, 430], [-96, 200], [-112, 276], [-170, 250], [-116, 62]], '#23366c', sh(190, 260, -40, 160, '#8fa6e2', 0.7), sh(-180, 300, -20, 200, '#0c1536', 0.85));
  form(c, [[-54, 30], [0, 86], [54, 30], [34, 22], [0, 52], [-34, 22]], '#33498a', sh(50, 20, -20, 60, '#c9d6ff', 0.7));
  strich(c, [[0, 84], [0, 426]], '#0d1738', 4); for (let i = 0; i < 5; i++) form(c, (q) => q.arc(0, 126 + i * 66, 5, 0, 7), '#d9b25a');
  form(c, rect(-84, 150, 66, 74), '#1c2c5c', sh(-90, 146, -30, 200, '#7f96d6', 0.4)); form(c, rect(18, 150, 66, 74), '#1c2c5c', sh(90, 146, 30, 200, '#9fb2ec', 0.5));
  const stern = Array.from({ length: 14 }, (_, i) => { const a = (i / 14) * 2 * Math.PI - Math.PI / 2; const R = i % 2 ? 17 : 29; return [51 + R * Math.cos(a), 128 + R * Math.sin(a)]; });
  form(c, stern, '#e9b04a', sh(80, 100, 30, 150, '#fff3c4', 0.9)); form(c, (q) => q.arc(51, 128, 10, 0, 7), '#8f6126');
  for (const d of [-1, 1]) { form(c, (q) => q.ellipse(d * 124, 120, 20, 26, d * 0.35, 0, 7), '#caa04c', sh(d * 124, 90, d * 124, 140, '#fff0b8', 0.7)); form(c, (q) => q.ellipse(d * 124, 120, 12, 17, d * 0.35, 0, 7), '#152352'); }
  c.restore();
};
const zaehlt8 = (t, s) => { const seit = Math.max(0, t - s.w('twenty') - 0.25); const n = 1200 - Math.floor(seit * 3.2); return `${Math.floor(n / 60)}:${String(n % 60).padStart(2, '0')}`; };
function bad804(ctx, t, s) {
  standbild(ctx, 's8 804 bad', bad8);
  hemd8(ctx, 392, 246, t);
  const [x, y, w] = SPIEGEL;
  const an = at(t, s.w('twenty') - 0.12, 0.25, s2);
  type(ctx, '20:00', x + w / 2, y + 282, { size: 148, font: 'sans', weight: 700, sp: 2, align: 'center', color: '#e8e2ea', a: 0.24 * (1 - an) });
  if (an > 0 && !traegt('zahl')) { halo(ctx, x + w / 2, y + 230, 300, P.g2, 0.35 * an); type(ctx, zaehlt8(t, s), x + w / 2, y + 282, { size: 148, font: 'sans', weight: 700, sp: 2, align: 'center', color: P.g0, a: an }); }
  // zwei kleine Zahnbürsten im Becher
  const zwei = at(t, s.w('two children') - 0.1, 0.4, (u) => bk(u, 2));
  for (const [i, f] of [['0', '#ff9f7a'], ['1', '#7fd6e0']].map(([a, b]) => [+a, b])) { ctx.save(); ctx.translate(1392 + i * 26, 688); ctx.rotate((i ? 0.24 : -0.2) + 0.04 * Math.sin(t * 2 + i)); const h = 128 + 24 * zwei; form(ctx, (q) => q.roundRect(-7, -h, 14, h, 6), f, sh(-8, 0, 8, 0, '#fff4d8', 0.6)); form(ctx, (q) => q.roundRect(-14, -h - 2, 28, 34, 6), '#fff6e4', sh(20, 0, -8, 0, '#b79fae', 0.6)); ctx.restore(); }
  form(ctx, [[1362, 620], [1448, 620], [1440, 702], [1370, 702]], '#d8b9a0', sh(1350, 640, 1430, 680, '#fff2d4', 0.8), sh(1460, 700, 1400, 650, '#6d4a62', 0.7));
  // Portemonnaie: klappt auf, es ist nichts darin
  const leer = at(t, s.w('no money') - 0.1, 0.45, c3o);
  ctx.save(); ctx.translate(1650, 702); form(ctx, [[-96, 0], [96, 0], [92, -52], [-92, -52]], '#6b4a3c', sh(-100, -60, 60, 0, '#e8a27c', 0.7)); form(ctx, [[-84, -50], [84, -50], [78, -50 - 66 * leer], [-78, -50 - 66 * leer]], '#8b5f46', sh(0, -120, 0, -50, '#f0b48a', 0.7)); if (leer > 0.3) form(ctx, [[-66, -52], [66, -52], [60, -52 - 44 * leer], [-60, -52 - 44 * leer]], '#241226'); ctx.restore();
  // sie, von hinten, auf dem Wannenrand
  const atmet = 3 * Math.sin(t * 1.5);
  halo(ctx, 900, 720, 430, P.c1, 0.4 + 0.05 * Math.sin(t * 2.1));
  personF(ctx, 880, 1140 + atmet * 0.4, 930, { ...FRAU, t, back: 1, sit: 1, arms: 'phone', l: 0.55, r: 0.75, shade: 0.85, nod: 0.35, turn: 0.16 * Math.sin(t * 0.7) });
  // das Handtuch liegt über ihren Händen, darunter leuchtet es
  form(ctx, (q) => blob(q, [[1000, 770], [1060, 736], [1126, 752], [1150, 830], [1140, 960], [1010, 960], [986, 850]]), '#c9b3b8', sh(980, 770, 1090, 860, P.c0, 0.95), sh(1160, 960, 1090, 800, '#4a3a5c', 0.8)); strich(ctx, spline([[1030, 770], [1040, 860], [1032, 950]], 8), 'rgba(60,44,84,.5)', 6); strich(ctx, spline([[1090, 760], [1104, 850], [1096, 950]], 8), 'rgba(60,44,84,.4)', 5);
  // Wannenrand ganz vorn
  standbild(ctx, 's8 804 wanne', (c) => { form(c, (q) => { q.moveTo(-60, 930); q.quadraticCurveTo(960, 896, W + 60, 930); q.lineTo(W + 60, 1140); q.lineTo(-60, 1140); q.closePath(); }, '#a38fa0', sh(0, 900, 0, 1000, '#fff0dc', 0.8), sh(0, 1120, 0, 980, '#2a2044', 0.9), orb(1000, 900, 500, P.c0, 0.55)); form(c, (q) => { q.moveTo(-60, 986); q.quadraticCurveTo(960, 952, W + 60, 986); q.lineTo(W + 60, 1000); q.quadraticCurveTo(960, 966, -60, 1000); q.closePath(); }, 'rgba(38,28,66,.55)'); });
  // was sie schreibt
  const hoch = c3io(lin(s.r('8.06') - 0.22, s.r('8.06') + 0.22, t));
  drin(ctx, rect(0, 128, W, 700), (c) => {
    const eins = at(t, s.r('8.05') - 0.12, 0.35, (u) => bk(u, 1.4));
    if (eins > 0 && hoch < 1) blase(c, 905, 252 - 330 * hoch, 600, { text: '“My husband\nis a policeman.', hoch: 0.36, size: 0.105, spitze: 'unten', auf: eins, worte: ['my', 'husband', 'is', 'a', 'policeman'].map((w) => at(t, s.w(w) - 0.1, 0.2, s2)), t, licht: 0.8 });
    if (hoch > 0) blase(c, 905, 252 + 230 * (1 - hoch), 690, { text: 'I have two children, no money\nand twenty minutes.”', hoch: 0.29, size: 0.0665, spitze: 'unten', auf: hoch, worte: ['two', 'two', 'two', 'children', 'no', 'money', 'twenty', 'twenty', 'minutes'].map((w, i) => at(t, s.w(w) - 0.14 + 0.01 * i, 0.2, s2)), t, licht: 0.8 });
  });
}
function h803(ctx, t, s) {
  const k = BUEHNE(t, s); const auf = auf803(t, s);
  if (k < 1) standbild(ctx, 's8 803 saal', (c) => { flaeche(c, '803 saal', -40, -40, W + 80, H + 80, (x, y) => 0.08 + 0.75 * fall(x, y, 960, 470, 760, 0.75, 2), [[0, '#0b0820'], [0.4, '#1c1235'], [0.75, '#46264c'], [1, '#7a3f58']]); });
  ctx.save(); ctx.translate(960, 500); ctx.scale(k, k); ctx.translate(-960, -500 + 40 * (1 - k));
  if (auf > 0) drin(ctx, rect(-10, -10, W + 20, H + 40), (c) => bad804(c, t, s));
  drin(ctx, rect(-20, -20, W + 40, H + 60), (c) => { samt(c, auf, t, { rest: 0.052 }); if (auf < 1) { c.save(); c.globalAlpha *= 1 - auf; halo(c, SPOT3[0], SPOT3[1] + 40, 900, '#ffd9a0', 0.5); c.restore(); } });
  if (k < 1) { // der Bühnenrahmen, Rampe, Sitzreihen
    ctx.drawImage(art('s8 803 rahmen', 3500, 2100, (c) => { c.translate(790, 420);
      for (const [x, w, n] of [[-150, 140, 1], [1930, 140, -1]]) { form(c, rect(x, -420, w, 1640), '#5a3540', sh(n > 0 ? x + w : x, 0, n > 0 ? x : x + w, 0, '#ffcf8e', 0.75), sh(n > 0 ? x : x + w, 0, n > 0 ? x + 60 : x + w - 60, 0, '#1c1026', 0.9)); for (let i = 0; i < 3; i++) form(c, rect(x + 24 + i * 36, -420, 12, 1640), 'rgba(24,12,32,.45)'); }
      form(c, rect(-240, -320, 2400, 230), '#6d3f46', sh(0, -90, 0, -260, '#ffcf8e', 0.7), sh(0, -340, 0, -220, '#1c1026', 0.8));
      form(c, rect(-260, 1130, 2440, 120), '#8a5640', sh(0, 1126, 0, 1200, '#ffe0a4', 0.9), sh(0, 1260, 0, 1190, '#24122a', 0.9));
      for (let i = 0; i < 9; i++) { const x = 160 + i * 200; form(c, (q) => { q.moveTo(x - 42, 1160); q.arc(x, 1160, 42, Math.PI, 0); q.closePath(); }, '#caa04c', sh(x, 1110, x, 1160, '#fff6cc', 0.95)); }
      const random = prng(83); for (let row = 0; row < 2; row++) for (let i = 0; i < 13; i++) { const x = -560 + i * 262 + row * 130; const y = 1330 + row * 150; form(c, (q) => q.roundRect(x - 112, y, 224, 400, 60), '#1d1230', sh(x, y - 10, x, y + 60, row ? '#5a3048' : '#a8606a', 0.7)); void random; }
    }), -790, -420);
  }
  // Schabracke mit dem Schild: hängt erst vor dem Vorhang, fährt dann nach oben
  form(ctx, (q) => { q.moveTo(-40, -60); q.lineTo(W + 40, -60); q.lineTo(W + 40, 92); for (let i = 12; i > 0; i--) q.quadraticCurveTo(-40 + (i - 0.5) * 166.7, 138, -40 + (i - 1) * 166.7, 92); q.closePath(); }, '#4a2c68', sh(0, 130, 0, 60, '#f0a07c', 0.6), sh(0, -40, 0, 50, '#22102c', 0.85));
  const f = c3io(lin(s.r('8.04') - 0.75, s.r('8.04') - 0.05, t));
  const [bx, by, bs] = [960, mix(470, 62, f), mix(116, 40, f)];
  for (const d of [-1, 1]) strich(ctx, [[bx + d * bs * 4.6, -400], [bx + d * bs * 4.6, by - bs * 0.8]], '#c98f4c', 5);
  tafelS(ctx, bx, by, 'SCENE BY ASTRA', bs, { w: bs * 12.4 });
  // Astra zieht am Seil
  const zug = Math.sin(clamp((t - s.r('8.04') + 0.75) / 0.7) * Math.PI);
  if (k < 0.999) { ctx.save(); ctx.globalAlpha *= 1 - s2(lin(0.88, 0.995, k)); strich(ctx, [[1786, -400], [1786, 1130]], '#8f6126', 12); strich(ctx, [[1783, -400], [1783, 1130]], '#ffdf9a', 4); ctx.restore(); }
  ctx.restore();
  if (k < 0.999) ki(ctx, 'chatgpt', 960 + (2190 - 960) * k, 420 + 70 * zug + 5 * Math.sin(t * 2), 92 * (k / 0.56), { t, name: 'unten', schrift: 32, spricht: 0.8, neig: 0.16 * zug, licht: 1.1 });
}
/** 8.02 ⇒ 8.03: der nahe Ring wächst und wird zum Lichtkreis auf dem Vorhang */
const nach803 = wird('ring', (ctx, u, A, B, t, s) => {
  const [x, y, r0] = [ort('8.01', RING1, t, s)[0], ort('8.01', [RING1[0], RING1[1] + 7 * Math.sin(t * 1.1)], t, s)[1], RING1[2] * ortK('8.01', t, s)];
  oeffnet(ctx, u, A, B, kreisum(x, y, r0), kreisum(960, 540, 1230), { ma: [x, y], mb: [960, 540], kb: 0.42, kA: 2.4, misch: [0.03, 0.4], ton: '#1c1235', ueber: (_, m, e) => { const g = mix(r0, 1230, e); ringS(ctx, ...m, g, { punkt: 0, hoerer: null, dick: mix(0.13, 0.03, e), a: 1 - s2(lin(0.86, 1, u)) }); const p = 1 - s2(lin(0.1, 0.5, u)); if (p > 0) blass(ctx, p, (c) => hoererG(c, ...m, r0 * 1.05 * (1 + e), 1, t)); } });
}, { lead: 0.62, dur: 0.95 });

// ══ 8.07 · eine Woche am Telefon, das Kabel hat ihn eingewickelt ══
const TAGE7 = ['MON', 'TUE', 'WED', 'THU', 'FRI'];
const blatt7 = (i) => ({ x: 268 + i * 346, y: 214, w: 270, h: 292 });
const schleife7 = (i) => { const [cx, cy, rx, ry] = [960 + (i % 2 ? 26 : -22), 620 + i * 62, 318 + 26 * ((i * 2) % 3), 58 + 8 * (i % 2)]; return Array.from({ length: 49 }, (_, k) => { const a = -Math.PI / 2 - 0.2 + (k / 48) * 2 * Math.PI; return [cx + rx * Math.cos(a), cy + ry * Math.sin(a) + (k / 48) * 62]; }); };
const an807 = (i, t, s) => lin(s.a + 0.46 + i * 0.31, s.a + 0.9 + i * 0.31, t);
function kabel7(ctx, i, u, vorn) {
  const line = schleife7(i); const n = Math.max(2, Math.floor(line.length * u));
  const teile = []; let teil = [];
  line.slice(0, n).forEach(([x, y], k) => { const a = -Math.PI / 2 - 0.2 + (k / 48) * 2 * Math.PI; const v = Math.sin(a) > 0; if (v === vorn) teil.push([x, y]); else if (teil.length) { teile.push(teil); teil = []; } }); if (teil.length) teile.push(teil);
  for (const q of teile) if (q.length > 2) { const w = wendel(q, 13, Math.round(q.length * 1.05), i); strich(ctx, w, '#1a0f26', 13); strich(ctx, w, vorn ? '#d98f5c' : '#7a4658', 8); strich(ctx, w.map(([x, y]) => [x - 1, y - 2]), vorn ? '#ffdca0' : '#a8687a', 2.6); }
}
function h807(ctx, t, s) {
  standbild(ctx, 's8 807', (c) => {
    flaeche(c, '807 wand', -40, -40, W + 80, H + 80, (x, y) => 0.12 + 0.55 * fall(x, y, 420, 620, 700, 0.9) + 0.16 * (y / H), [[0, '#17122e'], [0.35, '#362648'], [0.6, '#6f4a60'], [0.82, '#b9786c'], [1, '#f2be88']]);
    strich(c, spline([[-40, 60], [500, 78], [960, 84], [1420, 78], [W + 40, 60]], 12), '#0f0a20', 7);
  });
  const dran = clamp((t - s.a - 0.46) / 0.31, 0, 4.99);
  TAGE7.forEach((name, i) => { // Tagesblätter an der Leine
    const { x, y, w, h } = blatt7(i); const an = s2(an807(i, t, s) * 2); const rot = 0.018 * Math.sin(t * 1.4 + i * 1.3);
    ctx.save(); ctx.translate(x, y - h / 2); ctx.rotate(rot); ctx.translate(0, h / 2);
    if (an > 0) halo(ctx, 0, 0, 280, '#ffcf8a', 0.36 * an);
    form(ctx, rect(-w / 2 + 10, -h / 2 + 12, w, h), 'rgba(12,8,30,.5)');
    form(ctx, rect(-w / 2, -h / 2, w, h), mixHex('#7d6276', '#f0dcb8', an), sh(-w / 2, -h / 2, w / 2, h / 2, mixHex('#a98a92', '#fff6dc', an), 0.8), sh(w / 2, h / 2, 0, 0, mixHex('#4a3654', '#b98c78', an), 0.6));
    form(ctx, rect(-w / 2, -h / 2, w, 62), mixHex('#3a2c50', '#74508c', an)); for (const d of [-1, 1]) form(ctx, (q) => q.arc(d * 66, -h / 2 + 31, 11, 0, 7), '#1b1128');
    type(ctx, name, 0, 62, { size: 96, font: 'sans', weight: 800, sp: 2, align: 'center', color: mixHex('#3a2a46', '#33203c', an) });
    ctx.restore();
  });
  // das Tageslicht wandert über den Tisch
  const lx = mix(300, 1620, dran / 5); form(ctx, [[lx - 90, 360], [lx + 90, 360], [lx + 330, 1100], [lx - 330, 1100]], null, sh(lx, 320, lx, 1100, '#ffd79a', 0.28));
  const u = (i) => c3io(an807(i, t, s));
  for (let i = 0; i < 5; i++) if (u(i) > 0) kabel7(ctx, i, u(i), false);
  const muede = clamp((t - s.a) / 2.4);
  const [px, py, ph] = [960, 1190, 920];
  personF(ctx, px, py, ph, { ...AMT, t, sit: 1, arms: 'none', l: 0.9, r: 0.3, shade: 0.75, nod: 0.05 + 0.3 * muede + 0.05 * Math.sin(t * 1.3), turn: 0.2 + 0.12 * Math.sin(t * 0.9) });
  scaled(ctx, px, py, ph / 1000, (c) => { c.translate(0, 214); c.save(); c.translate(66, -872 + 24 * muede); c.rotate(1.32 + 0.1 * muede); hoererG(c, 0, 0, 150, 0, t, ['#2c1a38', '#ffd0a0', '#120a20']); c.restore(); arm(c, AMT.look, [104, -764], [208, -640], [96, -850 + 22 * muede], { seite: 1, l: 0.4, faust: 1 }); });
  for (let i = 0; i < 5; i++) if (u(i) > 0) kabel7(ctx, i, u(i), true);
  standbild(ctx, 's8 807 tisch', (c) => {
    form(c, [[-40, 968], [W + 40, 968], [W + 40, 1130], [-40, 1130]], '#4c2f42', sh(0, 962, 0, 1010, '#f0b07c', 0.85), sh(0, 1130, 0, 1010, '#190f28', 0.9));
    scaled(c, 440, 976, 1.5, (q) => { form(q, [[-92, 0], [92, 0], [70, -54], [-70, -54]], '#6d3a50', sh(-90, -60, 40, 0, '#ffc08c', 0.8)); form(q, (z) => z.ellipse(0, -34, 34, 15, 0, 0, 7), '#2a1630'); for (let i = 0; i < 9; i++) { const a = (i / 9) * 6.28; form(q, (z) => z.ellipse(22 * Math.cos(a), -34 + 9.5 * Math.sin(a), 5, 2.8, 0, 0, 7), '#ffdca4'); } form(q, [[-78, -54], [-50, -74], [-42, -54]], '#4a2a42'); form(q, [[78, -54], [50, -74], [42, -54]], '#4a2a42'); });
    for (const [x, h] of [[1500, 74], [1530, 52]]) for (let i = 0; i < h / 9; i++) form(c, rect(x - 110 + 5 * ((i * 7) % 3), 968 - i * 9, 230, 8), i % 2 ? '#c9a98c' : '#efd9b4', sh(x - 120, 0, x + 40, 0, '#fff2d0', 0.5));
  });
}
/** 8.06 ⇒ 8.07: hinein in die Ziffern auf dem Spiegel, sie werden Wochentage */
const nach807 = wird(['zahl'], (ctx, u, A, B, t, s) => {
  const [x, y, w, h] = SPIEGEL; const von = orte('8.03', [[x, y], [x + w, y], [x + w, y + h], [x, y + h]], t, s);
  oeffnet(ctx, u, A, B, von, VOLL, { mb: [960, 214], kb: 0.34, kA: 3.4, misch: [0.05, 0.45], ton: '#6e6a8c', rand: '#f3c98c', breit: 16, ueber: (_, m, e) => {
    const text = zaehlt8(t, s).padEnd(5).slice(0, 5); const st = { size: 148, font: 'sans', weight: 700, sp: 2 }; const breit = widthOf(ctx, text, st); let cx = -breit / 2; const a = 1 - s2(lin(0.24, 0.45, u));
    if (a > 0) for (let i = 0; i < 5; i++) { const b = widthOf(ctx, text[i], st) + 2; const p = blatt7(i); const k = mix(1, 0.75, e); type(ctx, text[i], mix(m[0] + (cx + b / 2) * mix(1, 2.4, e), p.x, e), mix(m[1] + 52, p.y + 40, e), { ...st, size: 148 * k * (1 + 0.8 * Math.sin(Math.PI * e)), align: 'center', color: P.g0, a }); cx += b; }
  } });
}, { lead: 0.5, dur: 0.95 });

// ══ 8.08 · alles zugleich, von oben: vier goldene Wege zu derselben Haustür ══
const TUER8 = [960, 560];
const WEGE8 = [ // Reihenfolge der Worte: ride, room, money, lawyer
  [[424, 742], [560, 758], [740, 740], [880, 690], [934, 632]],
  [[536, 268], [580, 420], [640, 560], [770, 640], [906, 622]],
  [[1420, 262], [1372, 420], [1290, 560], [1150, 640], [1014, 622]],
  [[1376, 742], [1300, 756], [1170, 740], [1040, 690], [986, 632]],
];
const WORT8 = ['ride', 'room', 'money', 'lawyer'];
const weg8 = (i, u) => { const line = memo(`s8 weg8 ${i}`, () => spline(WEGE8[i], 70)); return line.slice(0, Math.max(2, Math.ceil(line.length * u))); };
const boden8 = (c) => {
  flaeche(c, '808 boden', -40, -40, W + 80, H + 80, (x, y) => 0.14 + 0.62 * fall(x, y, 960, 420, 520, 0.9) + 0.14 * Math.sin(x * 0.004 + y * 0.007), [[0, '#17122f'], [0.35, '#33254c'], [0.6, '#64425f'], [0.85, '#b87768'], [1, '#f0b57a']]);
  const random = prng(88);
  for (let i = 0; i < 190; i++) { const [x, y] = [W * random(), H * random()]; if (Math.abs(x - 960) < 320 && y < 640) continue; form(c, (q) => q.ellipse(x, y, 5 + 7 * random(), 2.4, random() * 3, 0, 7), rgba(random() > 0.5 ? '#c98a80' : '#0e0a24', 0.3)); }
  // die Straße unten
  form(c, rect(-40, 828, W + 80, 300), '#211a3a', sh(0, 824, 0, 890, '#6d4c68', 0.6)); form(c, rect(-40, 808, W + 80, 22), '#8d6272', sh(0, 804, 0, 824, '#ffd0a0', 0.7));
  form(c, [[232, 832], [452, 832], [430, 640], [254, 640]], '#3a2b4c', sh(240, 640, 450, 830, '#94667a', 0.5));
  // das Haus als Grundriss: Wände von oben, warmer Boden, Flur
  form(c, rect(664, 60, 592, 500), 'rgba(8,6,24,.5)');
  form(c, rect(650, 44, 620, 506), '#d9a066', orb(960, 330, 420, '#ffe6ac', 0.95), sh(1270, 60, 1000, 200, '#8a5550', 0.7));
  for (let i = 0; i < 12; i++) box(c, 650, 70 + i * 42, 620, 3, 'rgba(96,50,44,.28)');
  const wand = (x, y, w, h) => form(c, rect(x, y, w, h), '#f0d3a6', sh(x, y - 2, x + w * 0.2, y + h, '#fff4d4', 0.8), sh(x + w, y + h, x, y, '#a87468', 0.5));
  wand(626, 20, 668, 30); wand(626, 20, 30, 540); wand(1264, 20, 30, 540); wand(626, 536, 240, 30); wand(1054, 536, 240, 30); wand(790, 250, 26, 300); wand(1110, 40, 26, 250);
  // zwei Kinderbetten, ein Tisch: es wohnt jemand hier
  for (const [x, y] of [[694, 84], [694, 176]]) { form(c, (q) => q.roundRect(x, y, 150, 72, 12), '#7a5a86', sh(x, y, x + 150, y + 70, '#e9b7a8', 0.6)); form(c, (q) => q.roundRect(x + 8, y + 10, 34, 52, 10), '#fff0da'); }
  form(c, (q) => q.arc(1200, 420, 48, 0, 7), '#a56a4c', sh(1160, 380, 1230, 450, '#ffd9a0', 0.8));
  // Stufe vor der Tür
  form(c, rect(858, 560, 204, 40), '#e7c7a0', sh(0, 556, 0, 600, '#fff6dc', 0.8), sh(1070, 0, 900, 0, '#a87468', 0.5));
};
function h808(ctx, t, s) {
  standbild(ctx, 's8 808', boden8);
  const an = WORT8.map((w) => at(t, s.w(w) - 0.14, 0.45, (u) => bk(u, 1.2)));
  const inseln = [[330, 806], [330, 250], [1590, 250], [1590, 790]];
  // RIDE: ein Auto biegt ein
  { const u = c3o(lin(s.w('ride') - 0.55, s.w('ride') + 0.75, t)); const p = spline([[-260, 926], [60, 926], [250, 900], [340, 800], [342, 728]], 60); const f = u * (p.length - 1); const k = Math.min(p.length - 2, Math.floor(f)); const [x, y] = [mix(p[k][0], p[k + 1][0], f - k), mix(p[k][1], p[k + 1][1], f - k)]; const w = Math.atan2(p[k + 1][1] - p[k][1], p[k + 1][0] - p[k][0]);
    for (const d of [-1, 1]) form(ctx, [[x + 90 * Math.cos(w) - d * 26 * Math.sin(w), y + 90 * Math.sin(w) + d * 26 * Math.cos(w)], [x + 380 * Math.cos(w + d * 0.05) - d * 90 * Math.sin(w), y + 380 * Math.sin(w + d * 0.05) + d * 90 * Math.cos(w)], [x + 380 * Math.cos(w) + d * 10 * Math.sin(w), y + 380 * Math.sin(w) - d * 10 * Math.cos(w)]], null, sh(x + 90 * Math.cos(w), y + 90 * Math.sin(w), x + 360 * Math.cos(w), y + 360 * Math.sin(w), '#ffe9b0', 0.6 * an[0]));
    ctx.save(); ctx.translate(x, y); ctx.rotate(w + Math.PI / 2); autoOben(ctx, 0, 0, 250, { lack: 'creme', licht: [-0.7, -0.7] }); ctx.restore(); }
  // ROOM: ein Bett wird bezogen
  { ctx.save(); ctx.translate(330, 236); ctx.rotate(-0.06); form(ctx, rect(-190, -128, 392, 270), 'rgba(8,6,24,.45)'); form(ctx, (q) => q.roundRect(-196, -136, 392, 270, 18), '#a8687a', sh(-200, -140, 100, 100, '#ffd7b0', 0.8)); form(ctx, (q) => q.roundRect(-178, -120, 356, 238, 14), '#f3e2cc', sh(-180, -120, 160, 120, '#fffaf0', 0.8)); for (const d of [-1, 1]) form(ctx, (q) => q.roundRect(-164, d * 56 - 46, 92, 92, 22), '#fff8ec', sh(-60, d * 56 + 50, -140, d * 56 - 30, '#c9a6a0', 0.6));
    const z = c3io(lin(s.w('room') - 0.5, s.w('room') + 0.7, t)); const x0 = mix(172, -52, z); form(ctx, [[x0, -122], [180, -122], [180, 120], [x0 + 10 * Math.sin(t * 5) * (1 - z), 120]], '#5d7fae', sh(x0, 0, x0 + 90, 0, '#cfe6f2', 0.85), sh(190, 130, 60, 0, '#2c3b68', 0.7)); form(ctx, rect(x0 - 4, -122, 34, 242), '#fff3dc', sh(x0 + 34, 0, x0, 0, '#b9a0a8', 0.6)); ctx.restore(); }
  // MONEY: ein Umschlag
  { ctx.save(); ctx.translate(1590, 238); ctx.rotate(0.05); form(ctx, (q) => q.arc(8, 12, 172, 0, 7), 'rgba(8,6,24,.45)'); form(ctx, (q) => q.arc(0, 0, 170, 0, 7), '#8a5548', sh(-150, -150, 60, 60, '#f3b780', 0.8)); const z = an[2]; const y = mix(-260, 0, c3o(clamp(z))); ctx.translate(0, y); for (let i = 0; i < 3; i++) form(ctx, rect(-86 + i * 10, -88 - i * 6 + 10 * (1 - z), 160, 70), '#9fc7a0', sh(-90, -90, 40, -30, '#f0ffdc', 0.7)); form(ctx, rect(-122, -66, 244, 140), '#f0d9ac', sh(-120, -60, 100, 60, '#fff6d8', 0.8), sh(130, 90, 0, 0, '#a87a5c', 0.5)); form(ctx, [[-122, -66], [0, 16], [122, -66]], '#e2c08c', sh(0, 20, 0, -60, '#fff0c8', 0.6)); ctx.restore(); }
  // LAWYER: eine Lampe geht an
  { ctx.save(); ctx.translate(1590, 662); form(ctx, rect(-196, -128, 410, 276), 'rgba(8,6,24,.45)'); form(ctx, (q) => q.roundRect(-204, -138, 408, 276, 10), '#5a3340', sh(-200, -120, 100, 60, '#c97f62', 0.6 + 0.3 * clamp(an[3]))); if (an[3] > 0) halo(ctx, -90, -30, 250, '#ffe2a0', 0.85 * clamp(an[3])); form(ctx, rect(-40, -110, 124, 160), '#f0dcb6', sh(-60, -100, 80, 40, '#fffbe6', 0.8)); for (let i = 0; i < 7; i++) box(ctx, -24, -88 + i * 18, i === 6 ? 50 : 92, 5, 'rgba(70,44,60,.6)'); ctx.save(); ctx.translate(120, -30); ctx.rotate(0.5); box(ctx, -6, -60, 12, 120, '#2a1830'); ctx.restore(); form(ctx, (q) => q.arc(-120, -30, 58, 0, 7), mixHex('#33503c', '#8fd08c', clamp(an[3])), sh(-170, -80, -90, 0, '#f6ffdc', 0.3 + 0.6 * clamp(an[3]))); form(ctx, (q) => q.arc(-120, -30, 13, 0, 7), '#caa04c'); ctx.restore(); }
  // die vier Wege, alle zugleich da
  if (!traegt('wege')) WEGE8.forEach((_, i) => { const u = c3io(lin(s.w(WORT8[i]) - 0.05, s.w('at once') + 0.25, t)); if (u <= 0) return; const line = weg8(i, u); goldband(ctx, line, line.map((__, k) => 17 + 3 * Math.sin(k * 0.14 - t * 5)), { t }); });
  // Schilder auf den Dingen
  const wort = (i, x, y, size, farbe, drehen = 0) => { const a = clamp(an[i]); if (a <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(drehen); type(ctx, WORT8[i].toUpperCase(), 0, 0, { size, font: 'sans', weight: 800, sp: size * 0.08, align: 'center', color: farbe, a }); ctx.restore(); };
  wort(0, 640, 818, 50, '#ffe3b0'); wort(1, 392, 262, 62, '#fff6e2', -0.06); wort(2, 1590, 282, 54, '#5a3440', 0.05); wort(3, 1590, 776, 50, '#ffe3b0');
  void inseln;
  // sie steht innen an der Tür
  personOben(ctx, 960, 470 + 4 * Math.sin(t * 1.3), 128, { wer: FRAU, richtung: 90, licht: [0, -1] });
  form(ctx, rect(862, 540, 196, 18), '#7d3f4c', sh(860, 536, 1000, 560, '#ffbf90', 0.8)); // die Tür, geschlossen
  form(ctx, (q) => q.arc(1036, 566, 9, 0, 7), '#ffe08a');
}
/** 8.07 ⇒ 8.08: die Kamera steigt über ihn, die Kringel strecken sich und sind Wege */
const nach808 = wird('wege', (ctx, u, A, B, t, s) => {
  schwenk(ctx, u, A, B, [0, -1], '#2a1d40');
  const e = c3io(u); const a = s2(lin(0.04, 0.2, u)) * (1 - s2(lin(0.72, 0.94, u)));
  if (a > 0) blass(ctx, a, (c) => [0, 1, 2, 3].forEach((i) => { const q = schleife7(i).slice(2, 47).filter((_, k) => k % 4 === 0); const z = weg8(i, 1); const line = q.map(([x, y], k) => { const p = z[Math.round((k / (q.length - 1)) * (z.length - 1))]; return [mix(x, p[0], e), mix(y + H * 0.35 * Math.sin(Math.PI * e) * 0, p[1], e)]; }); goldband(c, spline(line, 70), Array.from({ length: 71 }, () => mix(9, 17, e)), { t }); }));
}, { lead: 0.5, dur: 1 });

// ══ 8.09 · vor der Schwelle warten sie, nur ihre Hand liegt auf der Klinke ══
const S9 = stage({ x: 0, h: 1.9, d: 1.9, yh: 372, f: 900, cx: 1010 });
const GLAS9 = [640, 60, 740, 800];
const KLINKE9 = [560, 600, 190];
const weg9 = (i) => memo(`s8 weg9 ${i}`, () => { const x = [-3.4, -1.15, 1.15, 3.4][i]; const n = [-0.66, -0.22, 0.22, 0.66][i]; return spline([[x * 3.1, 26], [x * 1.9, 13], [x * 0.95, 6], [mix(x, n, 0.75) * 0.8, 2.9], [n, 1.5]].map(([a, z]) => S9.pt(a, 0, z)), 70); });
const breit9 = (i) => weg9(i).map(([, y]) => Math.max(1.5, 0.075 * (y - S9.yh) / 1.9));
const draussen9 = (c) => {
  legtHimmel(c, himmelS('809', MORGEN, { yh: 372, lx: 1010, stark: 0.95, breit: 520, hoch: 230 }));
  wolken(c, 93, { y0: 90, y1: 320, n: 6, licht: '#ffd09a', dunkel: '#7c4d72', a: 0.6, x0: 640, x1: 1400 });
  for (const [x, b, h] of [[600, 170, 0.8], [740, 130, 0.7], [860, 104, 0.6], [1150, 104, 0.7], [1270, 140, 0.7], [1420, 180, 0.8]]) haeuschen(c, x, 380, b, { farbe: '#59395c', dach: '#38244c', licht: '#ffcf8a', nach: x < 1010 ? 1 : -1, hoch: h, fenster: 1 });
  flaeche(c, '809 weg', 560, 372, 900, 720, (x, y) => 0.22 + 0.66 * Math.exp(-((Math.abs(x - 1010) / (70 + (y - 372) * 0.55)) ** 2)) * (1 - 0.35 * ((y - 372) / 700)), [[0, '#2c1f45'], [0.3, '#5c3d60'], [0.6, '#b06f72'], [0.85, '#f0b27c'], [1, '#ffe2ac']]);
  for (const d of [-1, 1]) baumS(c, 1010 + d * 330, 470, 330, { nach: -d, seed: d + 3, farbe: '#3c2a52', licht: '#f3ac78' });
  // die Stufe vor der Tür, darauf ein schmaler freier Streifen
  form(c, [S9.pt(-1.5, 0, 1.2), S9.pt(1.5, 0, 1.2), S9.pt(1.6, 0, 0.55), S9.pt(-1.6, 0, 0.55)], '#e3bd98', sh(0, 720, 0, 800, '#fff2d2', 0.8), sh(600, 0, 900, 0, '#8d5d66', 0.6));
};
function h809(ctx, t, s, { nurWege = false } = {}) {
  const [x, y, w, h] = GLAS9;
  drin(ctx, rect(x - 4, y - 4, w + 8, h + 8), (c) => {
    if (!nurWege) standbild(c, 's8 809 draussen', draussen9);
    if (!traegt('wege')) for (let i = 0; i < 4; i++) { const an = 1 - 0.05 * Math.abs(Math.sin(t * 2.2 + i)); const l = weg9(i); const n = Math.round(l.length * an); goldband(c, l.slice(0, n), breit9(i).slice(0, n), { t }); const [ex, ey] = l[n - 1]; halo(c, ex, ey, 70, P.g1, 0.5 + 0.2 * Math.sin(t * 3 + i)); form(c, (q) => q.ellipse(ex, ey, breit9(i)[n - 1] * 1.05, breit9(i)[n - 1] * 0.5, 0, 0, 7), P.g1); }
  });
  ctx.drawImage(art('s8 809 tuer', W + 240, H + 200, (c) => { c.translate(120, 100);
    form(c, (q) => { q.rect(-120, -100, W + 240, H + 200); q.rect(x, y, w, h); }, null);
    c.beginPath(); c.rect(-120, -100, W + 240, H + 200); c.rect(x, y, w, h); c.clip('evenodd');
    flaeche(c, '809 flur', -120, -100, W + 240, H + 200, (px, py) => 0.12 + 0.5 * fall(px, py, 1010, 700, 760, 1.1) + 0.2 * fall(px, py, 1700, 1000, 520, 0.6), [[0, '#120d28'], [0.4, '#2c1f42'], [0.7, '#5e3c56'], [1, '#c98668']]);
    fugen(c, 1500, -100, 560, 900, 74, 1200, 'rgba(255,200,160,.05)', 3, 0);
    form(c, rect(470, -100, 1080, 1200), '#4a2b44', sh(470, 0, 600, 0, '#170f2a', 0.8), sh(1560, 0, 1420, 0, '#1a112c', 0.7)); // der Rahmen
    form(c, rect(510, -20, 1000, 1120), '#7a4650', sh(620, 0, 500, 0, '#2a1836', 0.85), sh(1400, 0, 1520, 0, '#341d3c', 0.85), orb(1010, 640, 640, '#e7a378', 0.6)); // das Türblatt
    for (const [a, b, l, m] of [[x - 26, y - 26, w + 52, h + 52]]) form(c, rect(a, b, l, m), '#a5634f', sh(a, 0, a + 60, 0, '#ffd6a0', 0.5), sh(a + l, 0, a + l - 60, 0, '#ffe0ac', 0.7));
  }, 1), -120, -100);
  // Sprossen
  for (const [a, b, l, m] of [[x + w / 2 - 9, y, 18, h], [x, y + 262, w, 16], [x, y + 530, w, 16]]) form(ctx, rect(a, b, l, m), '#6d3f4a', sh(a, b, a + Math.min(l, 40), b + Math.min(m, 30), '#ffd9a4', 0.7));
  // zwei kleine Ranzen stehen bereit
  ctx.drawImage(art('s8 809 ranzen', 460, 420, (c) => { for (const [px, k, f, l] of [[140, 1, '#6a7440', '#f3e6a4'], [318, 0.84, '#8a5a3c', '#ffd2a8']]) scaled(c, px, 400, k, (q) => { form(q, (z) => z.ellipse(10, 0, 100, 14, 0, 0, 7), 'rgba(8,5,22,.6)'); strich(q, circlePts(0, -226, 26, 20), '#2a1a34', 9); form(q, (z) => z.roundRect(-78, -226, 156, 226, 44), f, sh(-90, -200, 40, -60, l, 0.75), sh(100, 0, -10, -90, '#170f2a', 0.8)); form(q, (z) => z.roundRect(-58, -104, 116, 84, 18), mixHex(f, '#170f2a', 0.25), sh(-60, -110, 30, -40, l, 0.5)); strich(q, [[-78, -120], [78, -120]], 'rgba(20,12,36,.5)', 5); form(q, (z) => z.roundRect(-12, -132, 24, 26, 5), '#e7b65a'); }); }, 1), 1500, 560);
  if (!traegt('klinke')) klinke(ctx, ...KLINKE9, { nach: 'rechts', druck: 0.05 + 0.04 * Math.sin(t * 1.6), schild: true });
  hand9(ctx, t);
}
const HAND9 = { pose: POSE.grip, side: 'left', yaw: 170, pitch: 34, roll: 74, look: FRAU.look, l: 0.3, r: 0.95, top: 0.7, shade: 0.85, t: null };
const hand9 = (ctx, t) => { const p = art('s8 809 hand', 1000, 900, (c) => { c.translate(400, 330); hand(c, ...aim([0, 0], 'grip', 400, HAND9), 400, { ...HAND9, elbow: [-620, 560] }); }, 1); ctx.drawImage(p, KLINKE9[0] + 88 - 400, KLINKE9[1] + 2 - 330 + 2.5 * Math.sin(t * 1.6)); };
/** 8.08 ⇒ 8.09: die Kamera sinkt vor die Tür, die vier Wege legen sich in die Perspektive */
const nach809 = wird('wege', (ctx, u, A, B, t, s) => {
  const e = c3io(u); const [tx, ty] = ort('8.08', TUER8, t, s);
  const auf = lin(0.2, 0.82, u);
  kante(ctx, A, B, mix(H + 160, -160, c3io(auf)), { seite: -1, farbe: '#f3b78c', breit: 90, legA: (c, P1) => legt(c, P1, [tx, ty], [mix(tx, 1010, e), mix(ty, 380, e)], mix(1, 2.6, e)), legB: (c, P1) => legt(c, P1, [1010, 460], [1010, 460], mix(1.35, 1, e)) });
  const reihen = [0, 1, 2, 3]; const ziel = [1, 0, 3, 2]; // links außen bleibt links außen
  for (const i of reihen) { const a = weg8(i, 1).map((p) => ort('8.08', p, t, s)); const b = weg9(ziel[i]); const w = breit9(ziel[i]); goldband(ctx, a.map((p, k) => { const m = [mix(tx, 1010, e) + (p[0] - tx) * mix(1, 2.6, e), mix(ty, 380, e) + (p[1] - ty) * mix(1, 2.6, e)]; return [mix(m[0], b[k][0], e), mix(m[1], b[k][1], e)]; }), w.map((v) => mix(17, v, e)), { t }); }
}, { lead: 0.42, dur: 0.95, aus: 0.14 });

// ══ 8.10, 8.11 · jeder Anruf eine Perle am Faden, die siebte kommt dazu ══
const faden10 = (x) => 330 + 150 * Math.sin(Math.PI * clamp((x + 60) / 1840)) - 0.045 * (x + 60);
const PERLE10 = (i) => { const x = 176 + i * 214; return [x, faden10(x) + 92]; };
const RING10 = [1740, 232, 104];
function perle(ctx, x, y, r0, n, an, t, i) {
  const zart = ['#a58aa6', '#d9a99a']; const licht = an;
  if (licht > 0) halo(ctx, x, y, r0 * 2.5, '#ffcf80', 0.75 * licht);
  form(ctx, (q) => q.arc(x, y, r0, 0, 7), mixHex(zart[0], '#f2b45c', licht), orb(x - r0 * 0.3, y - r0 * 0.34, r0 * 1.2, mixHex('#f7dccb', '#fff8dc', licht), 0.95), sh(x + r0, y + r0, x + r0 * 0.1, y, mixHex('#3e2a56', '#a8552f', licht), 0.9));
  form(ctx, (q) => q.ellipse(x - r0 * 0.36, y - r0 * 0.5, r0 * 0.24, r0 * 0.13, -0.6, 0, 7), 'rgba(255,255,255,.85)');
  type(ctx, String(n), x, y + r0 * (0.32 - 0.2 * licht), { size: r0 * 1.02, font: 'serif', align: 'center', color: mixHex('#36234c', '#4a1f2c', licht) });
  if (licht > 0) for (let k = -4; k <= 4; k++) { const h = r0 * (0.09 + 0.22 * Math.abs(Math.sin(k * 1.9 + i * 2.3 + t * 7)) * (1 - Math.abs(k) / 6)) * licht; box(ctx, x + k * r0 * 0.13 - 3, y + r0 * 0.5 - h, 6, h * 2, rgba('#7a2f2c', 0.9 * licht)); }
}
const daecher10 = (c) => {
  legtHimmel(c, himmelS('810', MORGEN, { yh: 900, lx: 300, stark: 0.72, breit: 1000, hoch: 520, boden: 0.12 }));
  wolken(c, 101, { y0: 60, y1: 760, n: 11, licht: '#ffbe92', dunkel: '#50386a', a: 0.5 });
  const random = prng(810);
  for (const [y, b, f, l, a] of [[880, 190, '#6b4668', '#f0a884', 0.8], [960, 300, '#432e55', '#e8956f', 0.9], [1090, 460, '#1f1738', '#c9785f', 1]]) for (let x = -60; x < W + 200; x += b * 0.92) { const h = b * (0.42 + 0.2 * random()); form(c, [[x - b * 0.56, y + 200], [x - b * 0.56, y - h * 0.2], [x, y - h * 1.1], [x + b * 0.56, y - h * 0.2], [x + b * 0.56, y + 200]], f, sh(x - b * 0.6, y - h, x + b * 0.05, y - h * 0.4, l, a)); if (random() > 0.35) { form(c, rect(x + b * 0.2, y - h * 1.2, b * 0.11, h * 0.6), f, sh(x + b * 0.18, 0, x + b * 0.3, 0, l, a)); } }
};
function h810(ctx, t, s) {
  standbild(ctx, 's8 810', daecher10);
  const sieben = s.w('seventh'); const kommt = c3o(lin(sieben - 0.45, sieben + 0.5, t));
  const start = s.w('everything'); const ende = s.w('six') + 0.15;
  const wank = (x) => 5 * Math.sin(t * 1.3 + x * 0.004) + 16 * ring(t - sieben - 0.35, 1.6, 2.4) * Math.sin(Math.PI * clamp(x / 1740));
  if (!traegt('faden')) { const line = Array.from({ length: 60 }, (_, i) => { const x = -60 + i * 30.5; return [x, faden10(x) + wank(x)]; }); for (let i = 56; i < 60; i++) line[i] = [mix(line[55][0], RING10[0] - 60, (i - 55) / 4), mix(line[55][1], RING10[1] + 88, (i - 55) / 4)]; strich(ctx, line, '#5a3440', 10); strich(ctx, line.map(([x, y]) => [x, y - 2]), '#ffdc98', 4); }
  if (!traegt('perlen')) for (let i = 0; i < 7; i++) {
    const [x, y] = PERLE10(i); const w = wank(x);
    if (i === 6) { if (kommt <= 0) continue; const px = mix(RING10[0] - 30, x, kommt); perle(ctx, px, faden10(px) + 92 + wank(px) + 30 * Math.sin(Math.PI * kommt), 88 * mix(0.3, 1, kommt), 7, 0.55 + 0.45 * Math.sin(t * 6) ** 2 * (1 - s2(lin(start, start + 0.3, t))), t, i); continue; }
    const wann = mix(start + 0.05, ende, i / 5); const an = at(t, wann, 0.28, s2);
    strich(ctx, [[x, faden10(x) + w - 6], [x, faden10(x) + w + 12]], '#caa04c', 12);
    perle(ctx, x, y + w - 10 * Math.sin(Math.PI * clamp((t - wann) / 0.5)), 88, i + 1, an, t, i);
  }
  ringS(ctx, RING10[0], RING10[1] + 6 * Math.sin(t * 1.1), RING10[2], { hoerer: null, punkt: 1, t, licht: 1.2 });
}
/** 8.09 ⇒ 8.10: der Hebel der Klinke wird lang und ist der Faden */
const nach810 = wird(['klinke', 'faden'], (ctx, u, A, B, t, s) => {
  const e = q4(u); const [kx, ky] = ort('8.09', [KLINKE9[0] + 95, KLINKE9[1]], t, s); const k = mix(1, 2.7, e);
  const m = [mix(kx, 960, e), mix(ky, 400, e)];
  legt(ctx, A, [kx, ky], m, k);
  const auf = c3io(lin(0.26, 0.94, u));
  const mitte = (x) => mix(m[1], ort('8.10', [x, faden10(x)], t, s)[1], e);
  if (auf > 0) { const oben = []; const unten = []; for (let x = -40; x <= W + 40; x += 40) { oben.push([x, mitte(x) - 760 * auf]); unten.push([x, mitte(x) + 900 * auf]); } drin(ctx, [...oben, ...unten.toReversed()], (c) => legt(c, B, [960, 400], m, mix(1.3, 1, e))); const g = Math.sin(Math.PI * auf); if (g > 0.02) for (const l of [oben, unten]) { strich(ctx, l, rgba('#ffd9a0', 0.8 * g), 10); } }
  const halb = mix(95, 1100, c3io(lin(0, 0.6, u))); const line = []; for (let i = 0; i <= 50; i++) { const x = m[0] - halb + (i / 50) * 2 * halb; line.push([x, mix(m[1], ort('8.10', [x, faden10(x) + 5 * Math.sin(t * 1.3 + x * 0.004)], t, s)[1], c3io(lin(0.3, 0.95, u)))]); }
  const w = mix(44, 10, c3io(lin(0.1, 0.8, u))); strich(ctx, line, '#8f5a2c', w); strich(ctx, line.map(([x, y]) => [x, y - w * 0.18]), '#ffdc98', w * 0.42);
}, { lead: 0.4, dur: 0.95, an: 0.12 });

// ══ 8.12, 8.13 · alle Schachteln Amerikas in einer Nacht, und die zwei, die zusammengehören ══
const S12 = stage({ x: 0, h: 13.5, d: 8, yh: 262, f: 940 });
const REIHEN12 = [1, 5.4, 10.6, 17, 25, 35, 47.5, 63, 82, 106, 136, 174, 222];
const HOCH12 = 5.2;
const TOR12 = [[866, 128], [1054, 128], [1054, 262], [866, 262]];
const SCHILD12 = [['CALIFORNIA', -18.4, 17], ['TEXAS', -6.6, 5.4], ['KANSAS', 6.6, 5.4], ['MAINE', 18.4, 17]];
const ZWEI12 = [[-1, 1], [1, 2]].map(([side, row]) => { const z = REIHEN12[row]; const x = side * (row === 1 ? 9.9 : 14.1); return [...S12.pt(x, HOCH12 + 0.15, z), S12.k(z)]; });
const halle12 = (c, art12) => { // 'voll' | 'hell' | 'leer'
  const hell = art12 === 'hell'; const leer = art12 === 'leer';
  flaeche(c, `812 luft ${art12}`, -40, -40, W + 80, H + 80, (x, y) => (leer ? 0.34 : 0.1) + (leer ? 0.7 : 0.25) * fall(x, y, 960, 230, 620, 0.6) + 0.1 * (y / H), leer ? [[0, '#3a2a4c'], [0.4, '#7c5266'], [0.7, '#d08f74'], [0.9, '#f8cd8c'], [1, '#fff2cc']] : [[0, '#0b0a22'], [0.4, '#1c1b42'], [0.7, '#2d3a6c'], [1, '#5c86a8']]);
  // Dach: Binder und Glasband
  const [st1, st2, hg] = leer ? ['#6b4760', '#ffd9a0', '#ffe9ba'] : ['#1a1a3e', '#5673a4', '#33487c'];
  for (let z = 210; z > 3; z /= 1.32) { const y0 = S12.Y(17.2, z); const y1 = S12.Y(19.4, z); const k = S12.k(z); form(c, [S12.pt(-30, 17.2, z), S12.pt(30, 17.2, z), S12.pt(30, 17.7, z), S12.pt(-30, 17.7, z)], st1, sh(0, y0 + 2, 0, y0 - 0.6 * k, st2, 0.6)); for (let x = -30; x < 30; x += 3) strich(c, [S12.pt(x, 17.6, z), S12.pt(x + 1.5, 19.4, z), S12.pt(x + 3, 17.6, z)], st1, Math.max(1.2, 0.16 * k)); for (const x of [-9, -4.5, 0, 4.5, 9]) form(c, [S12.pt(x - 0.9, 19.4, z), S12.pt(x + 0.9, 19.4, z), S12.pt(x + 0.9, 19.4, z * 1.24), S12.pt(x - 0.9, 19.4, z * 1.24)], hg, leer ? orb(960, 100, 900, '#fffbe6', 0.6) : null); void y1; }
  // Boden
  form(c, [[-40, S12.yh], [W + 40, S12.yh], [W + 40, H + 40], [-40, H + 40]], leer ? '#a86f68' : '#15153a', sh(0, S12.yh, 0, 760, leer ? '#ffdca0' : '#2f4a7c', 0.8));
  form(c, [S12.pt(-2.4, 0, 260), S12.pt(2.4, 0, 260), S12.pt(2.4, 0, 0), S12.pt(-2.4, 0, 0)], leer ? '#efb984' : '#22305e', sh(0, S12.yh, 0, 980, leer ? '#fff2c8' : '#5c8ab0', 0.8));
  // Regalreihen, hinten zuerst
  const random = prng(812);
  for (const [row, z] of REIHEN12.map((v, i) => [i, v]).toReversed()) {
    const k = S12.k(z); const fern = clamp(1 - k / 16); const xm = Math.min(1100 / k, 60);
    const ton = leer ? mixHex('#5b3a58', '#d89a7c', fern) : mixHex(hell ? '#b98a68' : '#443a5c', hell ? '#7fb6c6' : '#2f3e6c', fern);
    const kant = leer ? '#ffe0ae' : hell ? '#fff0c4' : '#7f8fc0';
    for (const side of [-1, 1]) {
      const xa = side * 2.9; const xb = side * xm;
      if (leer) { // nur noch Pfosten und Bretter
        for (let l = 0; l < 4; l++) form(c, [S12.pt(xa, l * 1.7, z), S12.pt(xb, l * 1.7, z), S12.pt(xb, l * 1.7, z + 1.3), S12.pt(xa, l * 1.7, z + 1.3)], mixHex('#8a5a66', '#e3a987', fern), sh(960, 0, 960 + side * 900, 0, '#ffe6b6', 0.55));
        for (let l = 0; l < 4; l++) form(c, [S12.pt(xa, l * 1.7 - 0.12, z), S12.pt(xb, l * 1.7 - 0.12, z), S12.pt(xb, l * 1.7 + 0.04, z), S12.pt(xa, l * 1.7 + 0.04, z)], mixHex('#4b2f50', '#b97868', fern));
        if (k > 4) for (let x = Math.abs(xa); x < xm; x += 3.1) form(c, [S12.pt(side * x, 0, z), S12.pt(side * (x + 0.16), 0, z), S12.pt(side * (x + 0.16), 5.5, z), S12.pt(side * x, 5.5, z)], '#4b2f50', sh(S12.X(side * x, z) - 3, 0, S12.X(side * (x + 0.2), z) + 2, 0, '#ffcf94', 0.5));
        continue;
      }
      form(c, [S12.pt(xa, 0, z), S12.pt(xb, 0, z), S12.pt(xb, HOCH12, z), S12.pt(xa, HOCH12, z)], mixHex(ton, '#0c0a22', 0.45), sh(0, S12.Y(0, z), 0, S12.Y(HOCH12, z), ton, 0.5));
      if (k < 6) { form(c, [S12.pt(xa, HOCH12, z), S12.pt(xb, HOCH12, z), S12.pt(xb, HOCH12, z + 1.3), S12.pt(xa, HOCH12, z + 1.3)], kant); for (let x = Math.abs(xa); x < xm; x += 1.55) { const [px, py] = S12.pt(side * x, HOCH12, z); box(c, px, py, Math.max(1, 0.1 * k), HOCH12 * k, 'rgba(10,8,30,.45)'); } continue; }
      for (let x = Math.abs(xa); x < xm; x += 1.62) for (let l = 0; l < 3; l++) {
        const v = random(); const [a, b] = [S12.pt(side > 0 ? side * x : side * (x + 1.44), l * 1.72 + 0.12, z), S12.pt(side > 0 ? side * (x + 1.44) : side * x, l * 1.72 + 1.32, z)]; const [bw, bh] = [b[0] - a[0], a[1] - b[1]];
        if (a[0] > W + 60 || b[0] < -60) continue;
        const f = mixHex(ton, v > 0.5 ? (hell ? '#e9c08c' : '#5c4c70') : (hell ? '#9a6f64' : '#332c50'), 0.55);
        if (l === 2) { // oben offen: Mappen schauen heraus, der Deckel lehnt dahinter
          const [oa, ob] = [S12.pt(side > 0 ? side * x : side * (x + 1.44), HOCH12 - 0.3, z + 1.2), S12.pt(side > 0 ? side * (x + 1.44) : side * x, HOCH12 - 0.3, z + 1.2)];
          form(c, [oa, ob, [ob[0], ob[1] - 0.5 * k], [oa[0], oa[1] - 0.5 * k]], mixHex(f, '#0c0a22', 0.2), sh(0, oa[1] - 0.5 * k, 0, oa[1], kant, 0.5));
          if (hell) halo(c, (a[0] + b[0]) / 2, b[1], bw * 0.85, '#ffdf9a', 0.75);
          for (let m = 0; m < 4; m++) { const mx = a[0] + bw * (0.12 + 0.2 * m); form(c, rect(mx, b[1] - 0.42 * k - 0.1 * k * ((m * 7 + row) % 3), bw * 0.19, 0.7 * k), hell ? '#fff0cc' : mixHex('#8b86a8', '#4e4a74', (m % 3) / 3), sh(mx, 0, mx + bw * 0.2, 0, hell ? '#e0a56c' : '#2c2850', 0.5)); }
        }
        form(c, rect(a[0], b[1], bw, bh), f, sh(a[0], b[1], a[0] + bw * 0.2, a[1], kant, hell ? 0.6 : 0.35), sh(0, a[1] + 2, 0, b[1] + bh * 0.4, '#0c0a22', 0.5));
        if (k > 14) { form(c, rect(a[0] + bw * 0.24, b[1] + bh * 0.3, bw * 0.52, bh * 0.36), hell ? '#fff6dc' : '#a8a2bc'); box(c, a[0] + bw * 0.3, b[1] + bh * 0.42, bw * 0.4, Math.max(1.5, bh * 0.05), 'rgba(40,30,60,.6)'); box(c, a[0] + bw * 0.3, b[1] + bh * 0.53, bw * 0.28, Math.max(1.5, bh * 0.05), 'rgba(40,30,60,.6)'); }
      }
    }
  }
  // Schilder der Staaten über den Gängen
  for (const [text, x, z] of SCHILD12) { const [px, py] = S12.pt(x, 9.9, z); const size = z > 9 ? 34 : 0.6 * S12.k(z); for (const d of [-1, 1]) strich(c, [[px + d * size * 2, py - 1.2 * size], [px + d * size * 2, py - 9 * size]], leer ? '#6b4760' : '#3d4a7c', 3); tafelS(c, px, py, text, size, leer ? { farbe: '#5b3352' } : { farbe: '#14143a', rand: hell ? '#c98f4c' : '#6a6a9a', schrift: hell ? P.g1 : '#c9c6de' }); }
};
const tor12 = (c, offen) => { const [a, b, , d] = TOR12; form(c, rect(a[0] - 14, a[1] - 14, b[0] - a[0] + 28, d[1] - a[1] + 14), offen > 0 ? '#5b3a58' : '#101033'); drin(c, TOR12, (q) => { box(q, a[0], a[1], 200, 140, '#1b2450'); if (offen > 0) { q.save(); q.globalAlpha *= offen; legt(q, himmelS('812 tor', MORGEN, { yh: 700, lx: 960, stark: 1.4, breit: 900, hoch: 500 }), [1040, 640], [960, 215], 0.22); q.restore(); } for (let i = 0; i < 6; i++) box(q, a[0], a[1] - 134 * offen + i * 22, 200, 20, offen > 0 ? '#7a5468' : '#232c58'); }); };
const liest12 = (t, s) => lin(s.r('8.12') + 0.42, s.w('one night') + 0.75, t);
const leer12 = (t, s) => c3io(lin(s.r('8.13') - 0.12, s.r('8.13') + 0.85, t));
const zeile12 = (v) => { const f = v * (REIHEN12.length + 0.6) - 0.6; return f; }; // welche Reihe gerade gelesen wird
const yReihe = (f) => { if (f < 0) return mix(H + 60, S12.Y(HOCH12 + 0.8, REIHEN12[0]), 1 + f / 0.6); const i = Math.min(REIHEN12.length - 2, Math.floor(f)); return mix(S12.Y(HOCH12 + 0.8, REIHEN12[i]), S12.Y(HOCH12 + 0.8, REIHEN12[i + 1]), Math.min(1, f - i)); };
const VON12 = 961.0; void VON12;
function h812(ctx, t, s) {
  const [liest, leer] = [liest12(t, s), leer12(t, s)];
  if (leer < 1) {
    standbild(ctx, 's8 812 voll', (c) => { halle12(c, 'voll'); tor12(c, 0); });
    // das Licht liest Reihe um Reihe
    const y = yReihe(zeile12(liest));
    if (liest > 0 && liest < 1) {
      const dick = mix(330, 26, liest ** 0.55); ctx.save(); ctx.globalAlpha *= 1 - s2(lin(0.88, 1, liest));
      drin(ctx, rect(-20, y, W + 40, dick), (c) => { standbild(c, 's8 812 hell', (q) => halle12(q, 'hell')); });
      form(ctx, rect(-20, y - dick * 0.5, W + 40, dick * 2), null, sh(0, y, 0, y + dick * 1.4, P.c1, 0.5), sh(0, y, 0, y - dick * 0.5, P.c1, 0.5));
      box(ctx, -20, y - 2, W + 40, Math.max(2, 7 * (1 - liest)), P.c0); ctx.restore();
    }
    if (liest >= 1 || liest > 0.02) { // was gelesen ist, glimmt noch
      const da = 0.2; drin(ctx, rect(-20, liest >= 1 ? 200 : y + mix(330, 26, liest ** 0.55), W + 40, H), (c) => { c.globalAlpha *= da; standbild(c, 's8 812 hell', (q) => halle12(q, 'hell')); });
    }
    // die zwei, die zusammengehören
    ZWEI12.forEach(([x, yy, k], i) => { const an = at(t, s.w('the two') + 0.06 + i * 0.16, 0.35, (u) => bk(u, 1.6)); if (an <= 0) return; halo(ctx, x, yy - 0.4 * k, 4.6 * k * clamp(an), '#ffc45c', 0.85 * clamp(an)); ctx.save(); ctx.globalAlpha *= s2(lin(s.w('the two') + 0.06 + i * 0.16, s.w('the two') + 0.26 + i * 0.16, t)); scaled(ctx, x, yy + 1.0 * k - 0.35 * k * an, k / 100, (c) => schachtel(c, 0, 0, 214, { auf: 1, glimm: 1, etikett: '', dach: 0.5, tiefe: i ? -0.3 : 0.3 })); ctx.restore(); });
    const zieht = c3io(lin(s.w('belong') - 0.2, s.w('together') + 0.15, t));
    if (zieht > 0 && !traegt('linie')) { const [[ax, ay], [bx, by]] = ZWEI12; const line = Array.from({ length: 61 }, (_, i) => { const v = i / 60; return [mix(ax, bx, v), mix(ay - 60, by - 40, v) - 300 * Math.sin(Math.PI * v) + 9 * ring(t - s.w('together') - 0.15, 2.2, 3) * Math.sin(Math.PI * v) * 3]; }); const n = Math.max(2, Math.round(61 * zieht)); goldband(ctx, line.slice(0, n), line.slice(0, n).map((_, i) => 10 + 3 * Math.sin(i * 0.4 - t * 6)), { t }); halo(ctx, ...line[n - 1], 110, P.g1, 0.8); }
  }
  if (leer > 0) {
    const y = mix(H + 100, -260, leer);
    drin(ctx, rect(-20, leer >= 1 ? -20 : y, W + 40, H + 420), (c) => { standbild(c, 's8 812 leer', (q) => { halle12(q, 'leer'); tor12(q, 1); form(q, rect(-20, -20, W + 40, H + 40), null, sh(0, 0, 760, 520, '#3a2348', 0.62), sh(W, 0, 1160, 520, '#3a2348', 0.62), sh(0, H + 40, 0, 620, '#5b3558', 0.5)); halo(q, 960, 200, 460, '#fff0c0', 0.6); q.save(); q.globalCompositeOperation = 'screen'; for (const [a, b] of [[-700, -330], [-190, 60], [250, 560]]) form(q, [[930, 200], [990, 200], [960 + b * 1.4, 1080], [960 + a * 1.4, 1080]], null, sh(960, 180, 960 + (a + b) * 0.6, 1000, '#ffe0a0', 0.24)); q.restore(); }); });
    if (leer < 1) { form(ctx, rect(-20, y - 60, W + 40, 200), null, sh(0, y, 0, y + 140, '#fff0c4', 0.85), sh(0, y, 0, y - 60, '#fff0c4', 0.85)); }
    // die Tauben fliegen durch das Tor hinaus
    for (let i = 0; i < 13; i++) { const rn = prng(i * 13 + 5); const start = s.r('8.13') + 0.15 + 0.1 * i * 0.8; const u = lin(start, start + 1.9, t); if (u <= 0 || u >= 1) continue; const e = u ** 0.7; const [xa, ya] = [130 + ((i * 7) % 13) * 138, 700 + 330 * rn()]; const x = mix(xa, 960 + 40 * (rn() - 0.5), e) + 60 * Math.sin(e * 5 + i); const y0 = mix(ya, 205, e) - (60 + 150 * rn()) * Math.sin(Math.PI * e); taube(ctx, x, y0, mix(170, 12, e ** 0.8) * (0.75 + 0.5 * rn()), { flug: t * 17 + i * 2.1, nach: xa < 960 ? 1 : -1, hell: 0.95 }); }
  }
}
/** 8.11 ⇒ 8.12: die Perlen fallen vom Faden und landen als Schachteln in der vorderen Reihe */
const nach812 = wird('perlen', (ctx, u, A, B, t, s) => {
  const e = schwenk(ctx, u, A, B, [0, 1], '#241d46');
  const weg = 1 - s2(lin(0.78, 0.97, u));
  if (weg > 0) for (let i = 0; i < 7; i++) {
    const v = c3io(lin(0.02 + 0.02 * i, 0.82 + 0.02 * i, u)); const [px, py] = ort('8.10', PERLE10(i), t, s); const [zx, zy, kk] = [960 + (i - 3) * 262, S12.Y(HOCH12 - 1, REIHEN12[1]), S12.k(REIHEN12[1])];
    const x = mix(px, zx, v); const y = mix(py, zy, v) - 150 * Math.sin(Math.PI * v) ; const r0 = mix(88, 0.8 * kk, v); const eck = mix(1, 0.12, s2(lin(0.35, 0.8, v)));
    blass(ctx, weg, (c) => { halo(c, x, y, r0 * 2, '#ffcf80', 0.5); form(c, (q) => q.roundRect(x - r0, y - r0 * mix(1, 0.8, v), 2 * r0, 2 * r0 * mix(1, 0.8, v), r0 * eck), mixHex('#f2b45c', '#b98a68', v), sh(x - r0, y - r0, x + r0 * 0.3, y + r0, '#fff4d4', 0.9), sh(x + r0, y + r0, x, y, '#8a4a34', 0.7)); if (v < 0.9) type(c, String(i + 1), x, y + r0 * 0.33, { size: r0, font: 'serif', align: 'center', color: '#4a1f2c', a: 1 - s2(lin(0.6, 0.9, v)) }); });
  }
  void e;
}, { lead: 0.5, dur: 1 });

// ══ 8.14, 8.15 · das Suchfeld ist zugemauert, Kansas bekommt ein leeres Blatt ══
const FELD14 = [230, 236, 1460, 318];
const ZIEGEL14 = { reihen: 6, spalten: 15 };
const wand14 = (c) => {
  flaeche(c, '814 wand', -40, -40, W + 80, H + 80, (x, y) => 0.2 + 0.62 * fall(x, y, 700, 250, 980, 0.72) + 0.05 * Math.sin(x * 0.013 + y * 0.02), [[0, '#17122f'], [0.35, '#3a2849'], [0.6, '#774d64'], [0.82, '#c08172'], [1, '#f1be90']]);
  const random = prng(814);
  for (let row = 0; row < 8; row++) for (let i = -1; i < 7; i++) { const [bw, bh] = [340, 142]; const [x, y] = [i * bw + (row % 2) * 170, row * bh - 30]; form(c, rect(x + 5, y + 5, bw - 10, bh - 10), rgba(random() > 0.5 ? '#ffd2a4' : '#160f2c', 0.07), sh(x, y - 2, x + 10, y + 26, '#ffd9b0', 0.4)); form(c, rect(x, y + bh - 6, bw, 9), 'rgba(16,10,32,.5)'); form(c, rect(x - 3, y, 8, bh), 'rgba(16,10,32,.45)'); }
  // die Nische des Suchfelds, daneben die Lupe als Relief
  const [x, y, w, h] = FELD14;
  form(c, (q) => q.roundRect(x - 34, y - 34, w + 68, h + 68, 96), '#a06a68', sh(x, y - 50, x + 200, y + h, '#ffe0b4', 0.9), sh(x + w, y + h + 60, x + 300, y, '#4a2c4c', 0.8));
  form(c, (q) => q.roundRect(x, y, w, h, 70), '#1a1230', sh(0, y + h, 0, y + h * 0.2, '#5b3a58', 0.8));
};
const ziegel14 = (c) => {
  const [x, y, w, h] = FELD14; const random = prng(141);
  drin(c, (q) => { q.roundRect(x + 14, y + 16, w - 28, h - 26, 58); }, (q) => {
    box(q, x, y, w, h, '#33203c');
    const { reihen, spalten } = ZIEGEL14; const [bw, bh] = [w / spalten, h / reihen];
    for (let r0 = 0; r0 < reihen; r0++) for (let i = -1; i < spalten + 1; i++) { const [a, b] = [x + i * bw + (r0 % 2) * bw * 0.5, y + r0 * bh]; const v = random(); form(q, rect(a + 4, b + 4, bw - 8, bh - 8), mixHex('#a8605a', '#d08a68', v), sh(a, b, a + 30, b + bh, '#ffd2a0', 0.7), sh(a + bw, b + bh, a + bw * 0.4, b, '#5a2f46', 0.6)); }
    form(q, rect(x, y, w, 60), null, sh(0, y + 10, 0, y + 74, '#120a24', 0.85));
  });
  // NAME eingemeißelt: dunkle Kerbe, Lichtkante unten rechts
  const o = { size: 236, font: 'sans', weight: 800, sp: 34, align: 'left' };
  type(c, 'NAME', x + 330, y + 245, { ...o, color: 'rgba(255,226,180,.9)' }); type(c, 'NAME', x + 325, y + 239, { ...o, color: '#3b1c34' }); 
  drin(c, rect(x, y + 60, w, 120), (q) => type(q, 'NAME', x + 328, y + 243, { ...o, color: '#54293f' }));
  // Lupe
  for (const [d, f] of [[5, 'rgba(255,226,180,.9)'], [0, '#3b1c34']]) { strich(c, circlePts(x + 168 + d, y + 140 + d, 62, 40), f, 24); strich(c, [[x + 214 + d, y + 186 + d], [x + 264 + d, y + 236 + d]], f, 28); }
};
const prall14 = (s) => [s.w('type') - 0.02, s.w('name') + 0.02, s.w('search') + 0.02, s.w('person') + 0.02];
const CHIEF = dress(['#2c3a5c', '#ffd9a4', '#121a36'], 'light', { hair: '#6a5648' });
const HAND15 = [0, 1].map((i) => ({ pose: POSE.relaxed, side: i ? 'right' : 'left', yaw: 170, pitch: 62, roll: i ? -16 : 16, look: CHIEF, l: 0.85, r: 0.3, top: 0.8, shade: 0.8, t: null }));
const weit15 = (t, s) => c3io(lin(s.w('nothing') - 0.2, s.w('nothing') + 0.25, t));
const handBild15 = (i) => art(`s8 815 hand ${i}`, 900, 900, (c) => hand(c, 450, 260, 300, { ...HAND15[i], elbow: [i ? 690 : 210, 1160] }), 1);
const BLATT15 = (t, s) => { const u = c3o(lin(s.w('nothing') - 0.12, s.w('nothing') + 0.6, t)); return { u, y: 650, h: 356 * u, w: mix(500, 640, u) }; };
const blattPts = (t, s) => { const { y, h, w } = BLATT15(t, s); const b = 7 * Math.sin(t * 2); return [[960 - w * 0.42, y], [960 + w * 0.42, y], [960 + w / 2 + b, y + h], [960 - w / 2 + b, y + h]]; };
function h814(ctx, t, s) {
  standbild(ctx, 's8 814 wand', wand14);
  const steht = s2(lin(s.r('8.14') - 0.3, s.r('8.14') + 0.1, t)); void steht;
  standbild(ctx, 's8 814 ziegel', (c) => ziegel14(c));
  const [x, y, w, h] = FELD14;
  // der Cursor rennt gegen die Mauer
  const stoss = prall14(s); let n = 0; while (n < 3 && t > stoss[n] + 0.22) n++;
  const nah = stoss[n]; const orte14 = [1360, 1520, 1420, 1555]; const seit = t - nah;
  const vor = seit < 0 ? s2(lin(-0.24, 0, seit)) ** 2 : Math.max(0, 1 - seit / 0.3) ** 0.6 * (1 - 0.7 * s2(lin(0, 0.12, seit)));
  const fern = 1 - vor; const geht14 = n > 0 ? s2(lin(stoss[n - 1] + 0.2, stoss[n] - 0.04, t)) : 1; const cx = mix(orte14[Math.max(0, n - 1)], orte14[n], geht14) + 40 * fern; const blinkt = mix(1, 0.56 + 0.44 * s2(clamp(0.5 + 1.2 * Math.sin(t * 5.6))), s2(lin(stoss[3] + 0.35, stoss[3] + 0.8, t)));
  const hoehe = mix(196, 250, fern); const dreh = 0.12 * fern * mix(n % 2 ? -1 : 1, n % 2 ? 1 : -1, geht14) + (seit > 0 ? 0.1 * ring(seit, 3, 5) : 0);
  for (let q = 0; q < 4; q++) { const nr = q; const seit = t - stoss[nr]; if (seit <= 0 || seit >= 0.7) continue; const rn = prng(nr + 3); for (let i = 0; i < 16; i++) { const a = -2.6 + 2.1 * rn(); const v = 120 + 330 * rn(); const px = orte14[nr] + Math.cos(a) * v * seit; const py = y + h * 0.55 + Math.sin(a) * v * seit * 0.6 + 620 * seit * seit; form(ctx, (q) => q.ellipse(px, py, 4 + 7 * rn(), 3 + 4 * rn(), a, 0, 7), rgba('#ffd9ac', 0.9 * (1 - seit / 0.7))); } }
  ctx.save(); ctx.translate(cx + 14 * fern, y + h * 0.53 + 26 * fern); ctx.rotate(dreh); form(ctx, (q) => q.roundRect(-13, -hoehe / 2 + 12, 34, hoehe, 12), rgba('#120a24', 0.45 * (0.3 + 0.7 * fern))); ctx.restore();
  ctx.save(); ctx.globalAlpha *= blinkt; ctx.translate(cx, y + h * 0.53); ctx.rotate(dreh); halo(ctx, 0, 0, 210, P.c1, 0.65); form(ctx, (q) => q.roundRect(-12, -hoehe / 2, 24, hoehe, 10), P.c1, sh(-14, 0, 14, 0, P.c0, 0.9)); ctx.restore();
  // Kansas: Tastatur, zwei Ärmel, ein Schlitz, aus dem das Blatt kommt
  const da = c3io(lin(s.r('8.14') + 0.2, s.r('8.14') + 1.1, t)); const tief = 420 * (1 - da);
  form(ctx, (q) => q.roundRect(660, 626, 600, 40, 18), '#2a1a38', sh(660, 620, 1000, 670, '#ffcf9c', 0.55)); form(ctx, (q) => q.roundRect(690, 640, 540, 14, 7), '#0c0820');
  ctx.save(); ctx.translate(0, tief);
  ctx.drawImage(art('s8 815 tasten', 1500, 420, (c) => { form(c, [[150, 60], [1350, 60], [1470, 420], [30, 420]], '#3a2946', sh(0, 54, 0, 130, '#f0b88e', 0.8), sh(0, 420, 0, 200, '#120c26', 0.8)); for (let r0 = 0; r0 < 4; r0++) for (let i = 0; i < 13; i++) { const v = (r0 + 0.2) / 4.2; const [xa, xb] = [mix(178, 70, v), mix(1322, 1430, v)]; const b = (xb - xa) / 13; const [px, py] = [xa + i * b, 78 + r0 * 82]; form(c, (q) => q.roundRect(px + 5, py, b - 10, 68, 12), '#6a4d68', sh(px, py - 4, px + 20, py + 50, '#ffe2bc', 0.75), sh(px + b, py + 72, px + b * 0.4, py + 20, '#22163a', 0.7)); } }, 1), 210, 730);
  if (!traegt('blatt')) { ctx.save(); ctx.translate(0, -tief); blatt15(ctx, blattPts(t, s)); ctx.restore(); }
  for (const i of [0, 1]) { const tippt = t < s.w('nothing') - 0.1 ? Math.max(0, Math.sin(t * 13 + i * 2.4)) : 0; ctx.drawImage(handBild15(i), (i ? 1200 + 250 * weit15(t, s) : 720 - 250 * weit15(t, s)) - 450, 868 - 260 - 30 * weit15(t, s) + 18 * tippt); }
  // Abzeichen am Ärmel
  ctx.restore();
  { const [px, py] = [1430, 806 + tief]; void px; void py; }
  if (da > 0) { ctx.save(); ctx.translate(0, tief); tafelS(ctx, 330, 800, 'KANSAS', 54, { farbe: '#23366c', schrift: '#ffe9b8' }); ctx.restore(); }
}
const blatt15 = (ctx, p) => { if (p[2][1] - p[0][1] < 3) return; form(ctx, p.map(([x, y]) => [x + 14, y + 12]), 'rgba(12,8,30,.4)'); form(ctx, p, '#efe2cb', sh(p[0][0], p[0][1], p[2][0], p[2][1], '#fffaf0', 0.9), sh(0, p[0][1] - 2, 0, p[0][1] + 40, '#a88a8c', 0.7)); };
/** 8.13 ⇒ 8.14: hinein in das offene Tor, das Licht darin ist das Feld */
const nach814 = wird(null, (ctx, u, A, B, t, s) => {
  const [x, y, w, h] = FELD14; const von = orte('8.12', TOR12, t, s);
  const e = c3io(u); const m = [mix((von[0][0] + von[1][0]) / 2, 960, e), mix((von[0][1] + von[2][1]) / 2, y + h / 2, e)];
  const kA = mix(1, w / (von[1][0] - von[0][0]), e); legt(ctx, A, [(von[0][0] + von[1][0]) / 2, (von[0][1] + von[2][1]) / 2], m, kA);
  // die Mauer wächst Stein für Stein in das Licht hinein, ringsum schließt sich die Wand
  const zu = s2(lin(0.2, 0.72, u)); const f = [[m[0] - w / 2 * e * 1.0 - 60 * (1 - e), 0]]; void f;
  const [bw, bh] = [(von[1][0] - von[0][0]) * kA, (von[2][1] - von[0][1]) * kA];
  const kb = bw / w; const feld = [m[0] - bw / 2, m[1] - mix(bh / 2, h / 2, e), bw, mix(bh, h, e)];
  form(ctx, (q) => q.roundRect(...feld, 70 * e), rgba('#fff0c8', 0.9 * s2(lin(0.05, 0.4, u))));
  if (zu > 0) { const R = 1500 * (1 - zu); const p = (g) => [[m[0] - feld[2] / 2 - g, m[1] - feld[3] / 2 - g * 0.6], [m[0] + feld[2] / 2 + g, m[1] - feld[3] / 2 - g * 0.6], [m[0] + feld[2] / 2 + g, m[1] + feld[3] / 2 + g * 0.6], [m[0] - feld[2] / 2 - g, m[1] + feld[3] / 2 + g * 0.6]]; const loch = p(R); ctx.save(); ctx.beginPath(); ctx.rect(-10, -10, W + 20, H + 20); loch.toReversed().forEach(([a, b], i) => (i ? ctx.lineTo(a, b) : ctx.moveTo(a, b))); ctx.closePath(); ctx.clip('evenodd'); legt(ctx, B, [960, y + h / 2], m, Math.max(kb, 0.99)); ctx.restore(); strich(ctx, [...loch, loch[0]], rgba('#ffd9a4', 1 - zu), 14); }
  const voll = lin(0.3, 0.94, u); if (voll > 0) drin(ctx, (q) => { q.roundRect(...feld, 70 * e); }, (c) => { for (let r0 = 0; r0 < 6; r0++) for (let i = 0; i < 16; i++) { const an = lin((5 - r0) * 0.13 + ((i * 5) % 16) * 0.012, (5 - r0) * 0.13 + ((i * 5) % 16) * 0.012 + 0.12, voll); if (an <= 0) continue; drin(c, rect(feld[0] + (i - (r0 % 2) * 0.5) * (feld[2] / 15), feld[1] + r0 * (feld[3] / 6), feld[2] / 15 + 1, feld[3] / 6 + 1), (q) => legt(q, B, [960, y + h / 2], [m[0], m[1] - 60 * (1 - an)], Math.max(kb, 0.99))); } });
}, { lead: 0.5, dur: 1.05, aus: 0.06 });

// ══ 8.16 · das Gericht: ein einziger Hebel ══
const HEBEL16 = (t, s) => { const u = lin(s.w('shut') - 0.12, s.w('down') + 0.2, t); return bk(c3io(u), 1.2) * 1; };
const aus16 = (t, s) => s2(lin(s.w('down') + 0.12, s.w('down') + 0.5, t));
const HY16 = (t, s) => mix(404, 622, HEBEL16(t, s));
const UNI = (i) => ({ look: dress(['#23366c', '#dfe6ff', '#0f1838'], ['light', 'tan', 'deep'][i % 3], { hair: '#2b1d20' }), hair: 'short' });
const gericht16 = (c) => {
  flaeche(c, '816 himmel', -40, -40, W + 80, H + 80, (x, y) => 0.1 + 0.42 * (y / H) + 0.3 * fall(x, y, 960, 260, 760, 0.7), [[0, '#14112f'], [0.4, '#3b2850'], [0.7, '#855570'], [1, '#d08f7c']]);
  const [st, li, du0] = ['#a5818a', '#ffe6c4', '#4a3454'];
  // Rückwand zwischen den Säulen
  form(c, rect(250, 320, 1420, 560), '#2c1f42', orb(960, 560, 620, '#7a5268', 0.8));
  // Hebelplatte, breit wie die Tür
  form(c, rect(742, 330, 436, 552), '#5c4257', sh(742, 330, 1100, 800, '#e6b08c', 0.55), sh(1178, 880, 900, 500, '#1c1230', 0.8)); form(c, rect(770, 356, 380, 526), '#3a2844', sh(770, 356, 860, 480, '#120c24', 0.8));
  for (const x of [830, 1050]) { form(c, (q) => q.roundRect(x, 384, 40, 330, 20), '#0f0a20', sh(x + 44, 0, x + 20, 0, '#a87a78', 0.6)); }
  for (const [x, y] of [[790, 376], [1130, 376], [790, 862], [1130, 862]]) form(c, (q) => q.arc(x, y, 9, 0, 7), '#d9a878', sh(x - 8, y - 8, x + 6, y + 6, '#fff2d0', 0.9));
  // Säulen
  for (const x of [330, 506, 682, 1238, 1414, 1590]) { form(c, rect(x - 72, 318, 144, 34), st, sh(0, 316, 0, 350, li, 0.8)); form(c, rect(x - 56, 350, 112, 500), st, sh(x - 60, 0, x + 6, 0, li, 0.85), sh(x + 62, 0, x + 4, 0, du0, 0.95)); for (let i = 0; i < 5; i++) box(c, x - 40 + i * 19, 356, 5, 488, 'rgba(58,36,66,.3)'); form(c, rect(x - 76, 846, 152, 38), st, sh(x - 76, 840, x + 20, 880, li, 0.8), sh(x + 80, 884, x + 10, 850, du0, 0.8)); }
  // Gebälk und Giebel
  form(c, rect(214, 262, 1492, 60), st, sh(0, 258, 0, 310, li, 0.85), sh(1720, 0, 1200, 0, du0, 0.6)); box(c, 214, 304, 1492, 6, 'rgba(50,30,58,.5)');
  form(c, [[180, 264], [960, 22], [1740, 264]], st, sh(300, 60, 760, 300, li, 0.75), sh(1740, 264, 1100, 160, du0, 0.8)); form(c, [[356, 240], [960, 56], [1564, 240]], '#4a3352', sh(960, 40, 960, 250, '#23173a', 0.7));
  // Stufen
  for (let i = 0; i < 6; i++) { const y = 882 + i * 34; const b = 760 + i * 74; form(c, rect(960 - b, y, 2 * b, 36), mixHex(st, '#5c4260', i * 0.1), sh(0, y - 2, 0, y + 15, li, 0.85), sh(1960, 0, 1000, 0, du0, 0.6)); }
};
const RICHTERIN = { look: dress(['#1d1530', '#ffd2a4', '#0b0718'], 'tan', { hair: '#7a6c74' }), hair: 'bun' };
function h816(ctx, t, s) {
  standbild(ctx, 's8 816 gericht', gericht16);
  const weg = aus16(t, s); const hy = HY16(t, s);
  // die Scheibe im Giebel und ihr Licht
  const kipp = weg > 0 && weg < 1 ? 0.4 + 0.6 * Math.sin(t * 40) ** 2 : 1 - weg;
  if (kipp > 0.01) { halo(ctx, 960, 164, 900, P.c1, 0.42 * kipp); form(ctx, [[720, 300], [1200, 300], [1360, 900], [560, 900]], null, sh(0, 180, 0, 900, P.c1, 0.24 * kipp)); }
  ringS(ctx, 960, 166, 74, { hoerer: null, punkt: 1 - 0.85 * weg, licht: 1.2 * kipp, matt: weg > 0.5 ? 1 : 0, dick: 0.15 });
  // der Hebel: ein Balken in zwei Schienen, OFF steht darauf
  for (const x of [850, 1070]) form(ctx, rect(x - 13, hy, 26, 40), '#8a5a4c', sh(x - 14, 0, x + 14, 0, '#ffd9a4', 0.7));
  form(ctx, (q) => q.roundRect(746 + 8, hy - 48 + 14, 428, 112, 26), 'rgba(10,6,24,.5)');
  form(ctx, (q) => q.roundRect(746, hy - 52, 428, 112, 26), '#d99a4a', sh(0, hy - 58, 0, hy + 10, '#fff0bc', 0.9), sh(1190, hy + 70, 1000, hy, '#7a4426', 0.85));
  type(ctx, 'OFF', 960 + 8, hy + 40, { size: 104, font: 'sans', weight: 800, sp: 26, align: 'center', color: '#4a2430' });
  // Polizisten: sie stehen daneben und schauen zu
  [[1386, 1], [1512, 0], [1650, 2]].forEach(([x, i]) => { const y = 1012; form(ctx, (q) => q.ellipse(x + 18, y + 2, 70, 9, 0, 0, 7), 'rgba(18,10,32,.5)'); personF(ctx, x, y, [408, 430, 420][i], { ...UNI(i), t: t + i, back: 0, arms: i === 0 ? 'pocket' : 'down', l: 0.9, r: 0.2, shade: 0.7, turn: -0.85 + 0.1 * Math.sin(t * 0.8 + i), nod: -0.1 + (t > s.w('without') ? 0.12 * Math.sin((t - s.w('without')) * 2.4 + i) : 0), hood: 0 }); const h = [408, 430, 420][i]; form(ctx, (q) => { q.ellipse(x - 0.012 * h, y - 0.965 * h, 0.085 * h, 0.03 * h, -0.06, 0, 7); }, '#16224c', sh(x - 40, y - h, x + 20, y - 0.93 * h, '#a9bcf2', 0.7)); form(ctx, (q) => q.ellipse(x - 0.05 * h, y - 0.942 * h, 0.06 * h, 0.014 * h, 0.1, 0, 7), '#0a1130'); });
  // die Richterin legt die Hand darauf
  const [rx, ry, rh] = [650, 1034, 720];
  form(ctx, (q) => q.ellipse(rx + 20, ry + 2, 120, 13, 0, 0, 7), 'rgba(18,10,32,.55)');
  personF(ctx, rx, ry, rh, { ...RICHTERIN, t, back: 1, arms: 'none', l: 0.6, r: 0.8, shade: 0.8, turn: 0.35, nod: 0.05 + 0.1 * HEBEL16(t, s) });
  scaled(ctx, rx, ry, rh / 1000, (c) => { const hand16 = [(772 - rx) / (rh / 1000), (hy - ry - 2) / (rh / 1000)]; const sch = [98, -762]; arm(c, RICHTERIN.look, sch, [mix(sch[0], hand16[0], 0.5) + 74, mix(sch[1], hand16[1], 0.42) + 70], hand16, { seite: 1, dick: [56, 58, 48], l: 0.9, faust: 1 }); arm(c, RICHTERIN.look, [-98, -762], [-142, -610], [-128, -470], { seite: -1, dick: [54, 52, 46], l: 0.8 }); form(c, [[-58, -872], [58, -872], [30, -838], [-30, -838]], '#fff2de', sh(60, -880, -20, -840, '#d9b8b0', 0.4)); });
  if (weg > 0) { form(ctx, rect(-20, -20, W + 40, H + 40), rgba('#0c0a20', 0.34 * weg)); }
}
/** 8.15 ⇒ 8.16: das leere Blatt kommt näher, bis es die Steinfront ist */
const nach816 = wird('blatt', (ctx, u, A, B, t, s) => {
  const von = orte('8.14', blattPts(t, s), t, s);
  oeffnet(ctx, u, A, B, von, [[-80, -80], [W + 80, -80], [W + 120, H + 100], [-120, H + 100]], { mb: [960, 560], kb: 0.46, kA: 1.5, misch: [0.0, 0.05], ton: '#f1e4ce', rand: '#fff6e4', breit: 5 });
  // das Papier selbst liegt anfangs noch über dem Stein
  const a = 1 - s2(lin(0.2, 0.75, u)); const e = q4(u); if (a > 0) blass(ctx, a, (c) => blatt15(c, von.map(([x, y], i) => { const n = [[-80, -80], [W + 80, -80], [W + 120, H + 100], [-120, H + 100]][i]; return [mix(x, n[0], e), mix(y, n[1], e)]; })));
}, { lead: 0.42, dur: 0.95 });

// ══ 8.17, 8.18 · es ist längst Morgen: elf Zeilen werden Zebrastreifen von Wache zu Wache ══
const S17 = stage({ x: 0.4, h: 3.1, d: 5.2, yh: 430, f: 1060 });
const WACHE17 = { x: 1.5, z: 19 };
const streif17 = (i) => { const z = 2.1 + i * 1.32; return [S17.pt(-0.4, 0, z), S17.pt(3.6, 0, z), S17.pt(3.6, 0, z + 0.72), S17.pt(-0.4, 0, z + 0.72)]; };
const DU17 = { x: 520, y: 1010, h: 640 };
const wache17 = (c, x, y, w, schrift) => {
  const h = w * 0.62; form(c, rect(x - w / 2, y - h, w, h), '#8a5f6c', sh(x - w / 2, 0, x, 0, '#4a3252', 0.7), sh(x + w / 2, y - h, x, y, '#ffd9a4', 0.8));
  form(c, rect(x - w * 0.54, y - h - w * 0.06, w * 1.08, w * 0.075), '#6a4660', sh(0, y - h - w * 0.07, 0, y - h, '#ffe2b4', 0.9));
  for (const d of [-0.36, -0.21, 0.21, 0.36]) form(c, rect(x + d * w - w * 0.045, y - h * 0.62, w * 0.09, h * 0.34), '#352546', sh(x + d * w + w * 0.05, 0, x + d * w - w * 0.05, 0, '#ffd08c', 0.6));
  form(c, rect(x - w * 0.09, y - h * 0.6, w * 0.18, h * 0.6), '#2c3c74', sh(x + w * 0.1, 0, x - w * 0.05, 0, '#c9d6ff', 0.6));
  const s0 = w * 0.074; tafelS(c, x, y - h * 0.8, schrift, s0, { farbe: '#1c2c5c', schrift: '#f4ecd8', rand: '#c9d6ff' });
  for (const d of [-1, 1]) { form(c, (q) => q.arc(x + d * w * 0.14, y - h * 0.54, w * 0.026, 0, 7), '#7fa2f0', sh(x + d * w * 0.14 - 5, y - h * 0.6, x + d * w * 0.14, y - h * 0.5, '#f0f6ff', 0.9)); }
};
const stadt17 = (c) => {
  legtHimmel(c, himmelS('817', MORGEN, { yh: 470, lx: 1330, stark: 1.0, breit: 620, hoch: 300, boden: 0.24 }));
  wolken(c, 171, { y0: 60, y1: 340, n: 8, licht: '#ffd3a0', dunkel: '#8a5a7c', a: 0.55 });
  form(c, (q) => q.arc(1396, 300, 66, 0, 7), '#fff2c6'); halo(c, 1396, 300, 420, '#ffe2a0', 0.75);
  // Hügel mit kleineren Straßen und zwei weiteren Wachen, dazwischen Zebrastreifen
  form(c, (q) => blob(q, [[-200, 480], [200, 330], [620, 262], [960, 340], [1240, 420], [1200, 640], [-200, 640]]), '#7a4f72', sh(1240, 260, 300, 420, '#ffc08c', 0.55));
  form(c, (q) => blob(q, [[1080, 520], [1500, 382], [1820, 330], [2200, 380], [2200, 640], [1080, 640]]), '#8f5a70', sh(1300, 330, 1800, 480, '#ffd09a', 0.7));
  const random = prng(817);
  for (let i = 0; i < 46; i++) { const l = i % 2; const x = l ? 1180 + 740 * random() : 60 + 1000 * random(); const y = l ? 452 - 70 * clamp((x - 1180) / 640) + 60 * random() : 460 - 140 * Math.sin(Math.PI * clamp((x + 100) / 1300)) + 80 * random(); haeuschen(c, x, y, 34 + 26 * random(), { farbe: '#5e3e60', dach: '#432c50', licht: '#ffd09a', nach: x < 1396 ? 1 : -1, fenster: 1 }); }
  for (const [x, y, w] of [[610, 330, 128], [1700, 404, 140]]) wache17(c, x, y, w, 'POLICE');
  // ferne Zebrastreifen führen von Wache zu Wache
  for (const [a, b] of [[[620, 342], [1010, 470]], [[1690, 416], [1270, 480]]]) for (let i = 0; i < 11; i++) { const u = (i + 0.5) / 11; const [x, y] = [mix(a[0], b[0], u), mix(a[1], b[1], u) + 10 * Math.sin(Math.PI * u)]; const k = mix(0.6, 1.2, u); form(c, [[x - 24 * k, y - 3 * k], [x + 24 * k, y - 3 * k], [x + 26 * k, y + 3 * k], [x - 22 * k, y + 3 * k]], '#fff0d4'); }
  for (const [x, w, h, f] of [[70, 260, 330, '#4a3154'], [310, 200, 230, '#5a3c5c'], [1780, 300, 300, '#4e3252']]) { form(c, rect(x - w / 2, 545 - h, w, h + 10), f, sh(x + (x < 1396 ? 1 : -1) * w * 0.5, 0, x, 0, '#ffcf98', 0.75)); for (let i = 0; i < 9; i++) form(c, rect(x - w * 0.36 + (i % 3) * w * 0.28, 545 - h + 30 + Math.floor(i / 3) * h * 0.3, w * 0.13, h * 0.16), '#2c1e40', sh(x + w, 0, x, 0, '#ffcf98', 0.4)); }
  // die Straße
  flaeche(c, '817 strasse', -40, 540, W + 80, 560, (x, y) => 0.18 + 0.62 * Math.exp(-((Math.abs(x - 1396 + (y - 540) * 0.35) / (240 + (y - 540) * 1.1)) ** 1.8)) + 0.1 * (1 - (y - 540) / 540), [[0, '#2a1d3e'], [0.35, '#5b3f58'], [0.65, '#a66e6a'], [0.88, '#eab080'], [1, '#ffe0ac']]);
  form(c, rect(-40, 536, W + 80, 26), '#a87478', sh(0, 532, 0, 554, '#ffe4b8', 0.85));
  wache17(c, ...S17.pt(WACHE17.x, 0, WACHE17.z), 470, 'POLICE');
};
const rahmen17 = (c) => { // Säulen und Stufen des Gerichts, wir stehen dahinter
  for (const [x, w, n] of [[-40, 260, 1], [1770, 260, -1]]) { form(c, rect(x, -60, w, 1200), '#6d4c62', sh(n > 0 ? x + w : x, 0, n > 0 ? x + w - 130 : x + 130, 0, '#ffd9ae', 0.85), sh(n > 0 ? x : x + w, 0, n > 0 ? x + 120 : x + w - 120, 0, '#1f1534', 0.9)); for (let i = 0; i < 5; i++) box(c, x + 26 + i * 48, -60, 9, 1200, 'rgba(34,20,46,.4)'); }
  form(c, [[-40, 962], [W + 40, 962], [W + 40, 1130], [-40, 1130]], '#5a3f5a', sh(0, 958, 0, 1000, '#ffd9ae', 0.8), sh(0, 1130, 0, 1010, '#1c1230', 0.8)); box(c, -40, 1032, W + 80, 5, 'rgba(26,16,40,.6)');
};
const AUTOS17 = [[7.6, 1, 'oliv', 3.4, 2], [8.9, -1, 'bernstein', 3.0, 14]];
const LEUTE17 = Array.from({ length: 11 }, (_, i) => ({ i, z: [16.6, 17.2, 16.2, 17.6, 16.8, 11.5, 12.6, 9.4, 13.8, 10.4, 15][i], x: -13 + i * 2.9, v: (i % 2 ? 1 : -1) * (1.05 + 0.1 * (i % 3)) }));
const zebra17 = (i, t, s) => c3o(lin(s.w('eleven') - 0.5 + i * 0.05, s.w('eleven') + 0.12 + i * 0.05, t));
const TASCHE17 = [DU17.x + 0.12 * DU17.h, DU17.y - 0.42 * DU17.h];
function h817(ctx, t, s) {
  standbild(ctx, 's8 817 stadt', stadt17);
  if (!traegt('zebra')) for (let i = 10; i >= 0; i--) { const u = zebra17(i, t, s); if (u <= 0) continue; const z = streif17(i); const h = 40 * Math.sin(Math.PI * u); const p = z.map(([x, y], k) => [mix(TASCHE17[0] + (k === 1 || k === 2 ? 46 : 0), x, u), mix(TASCHE17[1] + (k > 1 ? 6 : 0) + i * 2, y, u) - 5 * h * (1 - u)]); streifen(ctx, p, i, u); }
  // Leute auf dem Weg zur Arbeit
  const seit = t - s.r('8.17') + 1;
  for (const [z, d, lack, v, x0] of AUTOS17) { const x = d * (v * seit - x0 + 7 * Math.max(0, t - s.w('eleven') + 1.7) ** 2); const [px, py] = S17.pt(x, 0, z); if (Math.abs(px - 960) < 1300) auto(ctx, px, py, 4.1 * S17.k(z), { lack, nach: px < 1396 ? 1 : -1, flip: d < 0, dreh: (d * x) / 0.33 }); }
  for (const p of LEUTE17.toSorted((a, b) => b.z - a.z)) { const wer = crowd(p.i + 2); const x = ((p.x + p.v * seit + 18) % 36 + 36) % 36 - 18; const h = 1.72 * S17.k(p.z); const [px, py] = S17.pt(x, 0, p.z); if (px < -100 || px > W + 100) continue; const dx = (px - 1396) * 0.6; wurf(ctx, px, py, h, [dx * 0.5, 0.42 * h], (q) => personS(q, 0, 0, 1000, { look: flatLook('#2a1838'), flip: p.v < 0, ph: schritt(p.v * seit, 1.72), amp: 0.9 }), 0.5); personS(ctx, px, py, h, { ...wer, flip: p.v < 0, t: t + p.i, ph: Math.abs(p.v) * seit / (STRIDE * 1.72), amp: 0.9, arms: p.i % 3 ? 'down' : 'carry', load: p.i % 3 ? null : undefined, l: px < 1396 ? 0.2 : 0.9, r: px < 1396 ? 0.9 : 0.2, shade: 0.6 }); }
  standbild(ctx, 's8 817 rahmen', rahmen17);
  const { x, y, h } = DU17;
  wurf(ctx, x, y - 2, h, [-0.5 * h, 0.16 * h], (q) => personF(q, 0, 0, 1000, { look: flatLook('#1a1030'), back: 1 }), 0.6);
  personF(ctx, x, y, h, { ...du, t, back: 1, arms: 'pocket', l: 0.15, r: 1, shade: 0.7, turn: mix(0.15, 0.5, s2(lin(s.r('8.18'), s.w('eleven') + 0.3, t))), wind: 0.25 });
}
const streifen = (ctx, p, i, u = 1) => { form(ctx, p, '#f4e4c6', sh(p[1][0], 0, p[0][0], 0, '#fffbe8', 0.9), sh(p[0][0], 0, mix(p[0][0], p[1][0], 0.4), 0, '#c08f86', 0.5)); const b = p[2][1] - p[1][1]; if (u > 0.9 && b > 13) { const [m0, m1] = [mix(p[0][1], p[3][1], 0.5), 0]; void m1; ctx.save(); ctx.globalAlpha *= (u - 0.9) * 10; const xa = mix(p[0][0], p[1][0], 0.05); const xb = mix(p[0][0], p[1][0], 0.72 + 0.2 * Math.sin(i * 2.4)); let x = xa; const rn = prng(i + 40); while (x < xb) { const l = (30 + 60 * rn()) * (b / 34); box(ctx, x, m0 - b * 0.09, Math.min(l, xb - x), b * 0.18, 'rgba(84,48,72,.62)'); x += l + 14 * (b / 34); } ctx.restore(); } };
/** 8.16 ⇒ 8.17: das Licht ist aus, und hinter der dunklen Front ist längst Tag. Die Säulen rücken auseinander */
const nach817 = wird(null, (ctx, u, A, B) => {
  const e = c3io(u); legt(ctx, B, [1396, 430], [1396, 430], mix(1.22, 1, e));
  const d = mix(0, 1150, e); for (const side of [-1, 1]) { const spalt = 960 + side * d; ctx.save(); ctx.beginPath(); ctx.rect(side < 0 ? -10 : spalt, -10, side < 0 ? spalt + 10 : W + 20 - spalt, H + 20); ctx.clip(); legt(ctx, A, [960, 540], [960 + side * d, 540], mix(1, 1.18, e)); ctx.restore(); const g = Math.sin(Math.PI * clamp(e * 1.1)); if (g > 0) form(ctx, rect(side < 0 ? spalt - 120 : spalt, -10, 120, H + 20), null, sh(spalt, 0, spalt + side * 120, 0, '#ffe6b0', 0.95 * g)); }
}, { lead: 0.42, dur: 0.95 });

// ══ 8.18, zweiter Teil · die Kuppel hebt sich, darunter hängt der Zettel ══
const ZETTEL18 = [960, 430, 1120];
const hebt18 = (t, s) => { const a = s.T.G('Congress', 0, s.r('8.18')) ?? s.r('8.18') + 3.34; return c3io(lin(a + 0.35, a + 1.75, t)); };
const kuppel18 = () => art('s8 818 kuppel', 1500, 900, (c) => {
  c.translate(750, 820); const [st, li, dk] = ['#c39aa0', '#fff0d2', '#5a3f62'];
  form(c, rect(-560, -96, 1120, 110), st, sh(0, -100, 0, -40, li, 0.8), sh(600, 0, 100, 0, dk, 0.7));
  form(c, (q) => { q.moveTo(-500, -90); q.bezierCurveTo(-500, -420, -270, -600, 0, -612); q.bezierCurveTo(270, -600, 500, -420, 500, -90); q.closePath(); }, st, orb(-240, -430, 460, li, 0.95), sh(520, -60, 60, -330, dk, 0.95));
  for (let i = -5; i <= 5; i++) { const x = i * 96; strich(c, spline([[x, -90], [x * 0.93, -300], [x * 0.55, -520], [x * 0.12, -606]], 24), 'rgba(80,50,88,.34)', 6); }
  form(c, rect(-96, -676, 192, 74), st, sh(-96, 0, 20, 0, li, 0.8), sh(100, 0, 10, 0, dk, 0.8)); for (let i = 0; i < 5; i++) box(c, -78 + i * 34, -664, 14, 56, 'rgba(60,36,70,.6)');
  form(c, (q) => { q.moveTo(-74, -674); q.quadraticCurveTo(-60, -740, 0, -748); q.quadraticCurveTo(60, -740, 74, -674); q.closePath(); }, st, sh(-70, -740, 20, -680, li, 0.9)); form(c, [[-9, -744], [0, -800], [9, -744]], '#e9b04a', sh(-10, 0, 8, 0, '#fff4c8', 0.8));
}, 1);
const SAEULE18 = (i) => rect(960 - 545 + i * 109 - 24, 700, 48, 190);
const haus18 = (c) => {
  legtHimmel(c, himmelS('818', MORGEN, { yh: 900, lx: 420, stark: 0.85, breit: 1100, hoch: 560, boden: 0.2 }));
  wolken(c, 181, { y0: 80, y1: 700, n: 11, licht: '#ffd3a0', dunkel: '#7c5078', a: 0.6 });
  const [st, li, dk] = ['#c39aa0', '#fff0d2', '#5a3f62'];
  form(c, rect(200, 690, 1520, 210), '#6d4a66', sh(200, 0, 900, 0, '#f0b490', 0.7), sh(1720, 0, 1200, 0, '#38244a', 0.7)); // Trommel
  form(c, rect(170, 884, 1580, 36), st, sh(0, 880, 0, 910, li, 0.9)); form(c, rect(-40, 918, 2000, 220), '#a87c86', sh(-40, 900, 1100, 1040, li, 0.6), sh(1960, 1140, 1000, 960, dk, 0.8));
  for (let i = 0; i < 16; i++) form(c, rect(20 + i * 124, 962, 44, 118), '#5a3c5c', sh(20 + i * 124, 0, 70 + i * 124, 0, '#ffcf9c', 0.4));
  // die Öffnung oben, innen Gold
  form(c, (q) => q.ellipse(960, 694, 600, 40, 0, 0, 7), st, sh(0, 654, 0, 720, li, 0.9)); form(c, (q) => q.ellipse(960, 690, 556, 28, 0, 0, 7), '#3a2440', sh(0, 720, 0, 670, '#f6c070', 0.8));
};
const saeule18 = (ctx, p) => form(ctx, p, '#d9b2b0', sh(p[0][0], 0, mix(p[0][0], p[1][0], 0.6), 0, '#fff6e0', 0.9), sh(p[1][0] + 2, 0, mix(p[0][0], p[1][0], 0.5), 0, '#6d4a6c', 0.8));
const winkel18 = (t, s) => { const auf = hebt18(t, s); return (1.6 * Math.sin(t * 1.7) + 2.6 * Math.sin(t * 3.1) * (1 - auf)) * (1 - s2(lin(s.b - 0.9, s.b, t))); };
function h818(ctx, t, s) {
  standbild(ctx, 's8 818 haus', (c) => { haus18(c); form(c, rect(-20, -20, W + 40, H + 40), null, sh(0, 0, 620, 420, '#2c1b44', 0.6), sh(W, 0, 1240, 460, '#2c1b44', 0.66), sh(0, H + 60, 0, 760, '#3a2348', 0.55)); });
  const auf = hebt18(t, s); const dy = -990 * auf;
  if (!traegt('zebra')) for (let i = 0; i < 11; i++) saeule18(ctx, SAEULE18(i));
  { // der Zettel wird mit hochgezogen und bleibt in der Mitte hängen
    const [x, y, w] = ZETTEL18; const zy = Math.max(y, mix(1010, -160, auf));
    if (auf > 0) halo(ctx, x, 560, 820, '#ffdf9c', 0.42 * auf);
    drin(ctx, (q) => { q.rect(-10, -900, W + 20, 1590); q.ellipse(960, 690, 556, 28, 0, 0, 7); }, (c) => {
      const w0 = winkel18(t, s) * RAD; for (const d of [-1, 1]) { const [px, py] = [d * 0.4 * w, 0.062 * w]; const [tx, ty] = [x, zy - 0.25 * w]; const end = [tx + px * Math.cos(w0) - py * Math.sin(w0), ty + px * Math.sin(w0) + py * Math.cos(w0)]; strich(c, [[x + d * 130, Math.min(-40, 690 + dy - 60)], end], '#5a3820', 13); strich(c, [[x + d * 130 - 2, Math.min(-40, 690 + dy - 60)], [end[0] - 2, end[1]]], '#ecc07a', 5); }
      zettel(c, x, zy, w, { oese: 'oben', winkel: winkel18(t, s), worte: [at(t, s.w('fix it') - 0.12, 0.35, (v) => v), at(t, s.w('or pay') - 0.12, 0.35, (v) => v)] });
    });
  }
  if (auf < 1) ctx.drawImage(kuppel18(), 960 - 750, 690 - 820 + dy + 8);
  // Leute davor, winzig
  for (let i = 0; i < 15; i++) { const wer = crowd(i); const x = 130 + i * 122 + 30 * Math.sin(i * 3.1); personF(ctx, x, 1062 + 12 * ((i * 5) % 3), 116, { ...wer, t: t + i, back: 1, l: 0.9, r: 0.2, shade: 0.6, nod: -0.2 * auf, turn: clamp((960 - x) / 1400, -0.5, 0.5) }); }
}
/** Zebrastreifen ⇒ Säulen: die Kamera hebt sich, die elf Streifen richten sich auf */
const nach818 = wird('zebra', (ctx, u, A, B, t, s) => {
  schwenk(ctx, u, A, B, [0, -1], '#b9808a');
  const e = c3io(u); for (let i = 0; i < 11; i++) { const v = c3io(lin(0.02 * i, 0.8 + 0.02 * i, u)); const a = orte('8.17', streif17(i), t, s); const b = orte('8.18', SAEULE18(i), t, s); const [ma, mb] = [[(a[0][0] + a[2][0]) / 2, (a[0][1] + a[2][1]) / 2], [(b[0][0] + b[2][0]) / 2, (b[0][1] + b[2][1]) / 2]]; const m = [mix(ma[0], mb[0], v), mix(ma[1], mb[1], v) - 60 * Math.sin(Math.PI * v)]; const w = [mix(a[1][0] - a[0][0], b[1][1] - b[1][1] + (b[2][1] - b[1][1]), v), mix(a[2][1] - a[1][1], b[1][0] - b[0][0], v)]; const dreh = (Math.PI / 2) * v; const [ca, sa] = [Math.cos(dreh), Math.sin(dreh)]; const p = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([x, y]) => [m[0] + (x * w[0] / 2) * ca - (y * w[1] / 2) * sa, m[1] + (x * w[0] / 2) * sa + (y * w[1] / 2) * ca]); form(ctx, p, mixHex('#f4e4c6', '#d9b2b0', v), sh(p[0][0], p[0][1], p[2][0], p[2][1], '#fffbe8', 0.7)); }
  void e;
}, { lead: 0.5, dur: 1 });

// ═════════════════════════ SCHLUSS ═════════════════════════
// ══ S.01 · das Pappschild, jetzt mit Fragezeichen ══
const SCH1 = [960, 430, 1500];
const strasseWeich = () => art('s8 s01 strasse', W, H, (c) => { c.save(); c.filter = 'blur(13px)'; c.drawImage(himmel('h01', W + 200, 960, [520, 900], 0.5, NACHT), -100, -60); halo(c, 400, 760, 700, P.amber, 0.7); const S = stage({ x: 0, h: 0.95, d: 6, yh: 792, f: 900, cx: 470 }); strassenzug(c, S, { seite: -1, x: 6.4, seed: 4, hoehe: 0.62, bis: 64, warm: [44, 1] }); strassenzug(c, S, { seite: 1, x: 8.4, seed: 9, von: 7, hoehe: 0.62, bis: 64, warm: [44, 1] }); form(c, rect(-60, 850, 2100, 300), '#182766', sh(400, 840, 700, 1100, '#c98a5c', 0.8)); for (const [x, y, r0] of [[190, 420, 74], [520, 560, 40], [1380, 520, 56], [1730, 330, 90]]) { halo(c, x, y, r0 * 3, P.amber, 0.7); form(c, (q) => q.arc(x, y, r0, 0, 7), '#ffcf86'); } c.restore(); }, 1);
const winkelS1 = (t, s) => 2.2 * Math.sin((t - s.r('S.01')) * 2.5) * Math.exp(-0.35 * (t - s.r('S.01'))) * (1 - s2(lin(s.r('S.02') - 0.75, s.r('S.02') - 0.5, t)));
function schildS(ctx, x, y, w, winkel, frage, schnur = 900) { // Pappschild END CRIME mit gemaltem Fragezeichen
  ctx.save(); ctx.translate(x, y - 0.21 * w); ctx.rotate(winkel * RAD); ctx.translate(0, 0.21 * w);
  zettel(ctx, 0, 0, w, { text: ' ', oese: 'oben', hoch: 0.42, schnur });
  const z = 0.216 * w; type(ctx, 'END CRIME', -0.062 * w, 0.075 * w, { size: 0.172 * w, font: 'serif', align: 'center', color: '#2b1a2c' }); void z;
  if (frage > 0) { const k = (w / 1000) * 0.74; const [bx, by] = [0.392 * w, -0.012 * w]; const line = spline([[bx - 52 * k, by + 20 * k], [bx - 30 * k, by - 40 * k], [bx + 26 * k, by - 46 * k], [bx + 46 * k, by + 8 * k], [bx + 4 * k, by + 56 * k], [bx - 6 * k, by + 116 * k]], 40); const n = Math.max(2, Math.round(41 * clamp(frage * 1.25))); strich(ctx, line.slice(0, n), '#8a3b1e', 25 * k); strich(ctx, line.slice(0, n).map(([a, b]) => [a - 3 * k, b - 3 * k]), '#e2823c', 13 * k); if (frage > 0.8) form(ctx, (q) => q.ellipse(bx - 8 * k, by + 168 * k, 17 * k * bk(lin(0.8, 1, frage), 2), 16 * k, 0, 0, 7), '#c25f2a'); }
  ctx.restore();
}
function sS01(ctx, t, s) {
  const f = 1 + 0.05 * lin(s.r('S.01'), s.r('S.02'), t); ctx.save(); ctx.translate(960, 540); ctx.scale(f, f); ctx.translate(-960, -540); ctx.drawImage(strasseWeich(), 0, 0); ctx.restore();
  halo(ctx, 960, 460, 1000, '#ffcf8a', 0.3);
  if (!traegt('schild')) schildS(ctx, ...SCH1, winkelS1(t, s), frageS1(t, s));
}
const frageS1 = (t, s) => lin(s.w('crime') - 0.12, s.w('crime') + 0.42, t);

// ══ S.02 · der Berg, das Meiste liegt noch da ══
const KB = 1.34; const nachB = ([x, y]) => [1130 + (x - 1000) * KB, 556 + (y - 402) * KB];
const SCH2 = { x: 1440, y: 492, w: 330, rot: 9 };
const DUS2 = { x: 850, y: 566, h: 330 };
const bergS2 = (c) => {
  legtHimmel(c, himmelS('s02', [[0, '#0a0f30'], [0.3, '#1c2158'], [0.52, '#4d3b72'], [0.7, '#a4617a'], [0.86, '#eba06e'], [1, '#ffe2a6']], { yh: 640, lx: 560, stark: 0.8, breit: 900, hoch: 360, boden: 0.06 }));
  sterne(c, 4, 120, 420, 12); wolken(c, 21, { y0: 210, y1: 610, n: 8, licht: '#ffbf8c', dunkel: '#4a3a68', a: 0.55 });
  form(c, (q) => blob(q, [[-200, 720], [240, 620], [620, 668], [1100, 640], [1700, 610], [2200, 700], [2200, 1300], [-200, 1300]]), '#3a2c56', sh(400, 600, 700, 900, '#c9808a', 0.5));
  c.save(); c.translate(1130, 556); c.scale(KB, KB); c.translate(-1000, -402); papierberg(c, { bis: 21 }); c.restore();
  form(c, rect(-40, 540, W + 80, 600), null, sh(0, H + 60, 0, 640, '#0a0c22', 0.75));
};
function sS02(ctx, t, s) {
  standbild(ctx, 's8 s02 berg', bergS2);
  // MORE THAN HALF als Kreide quer über die Lagen
  const worte = [['MORE', 0, 'more than'], ['THAN', 0, 'than half'], ['HALF', 0, 'half']];
  { const size = 132; const o = { farbe: '#f4e6c8', font: 'sans', weight: 800, sp: 6 }; const b = worte.map(([w]) => widthOf(ctx, w, { size, font: 'sans', weight: 800, sp: 6 }) + 50); const ges = b.reduce((x, y) => x + y, 0); let x = 1100 - ges / 2; worte.forEach(([w, , p], i) => { const an = at(t, s.w(p) - 0.12, 0.3, s2); kreideT(ctx, w, x + b[i] / 2, 836, size, an, o); x += b[i]; }); }
  if (!traegt('schild')) schildS(ctx, SCH2.x, SCH2.y, SCH2.w, SCH2.rot, 1, 0);
  // du kletterst hinauf und setzt dich auf die Schnittkante
  if (traegt('du')) return;
  const hoch = lin(s.r('S.02') + 0.15, s.w('guess') + 0.25, t); const sitzt = c3io(lin(s.w('guess') + 0.2, s.w('guess') + 0.85, t));
  const p = nachB([mix(565, 788, hoch), 0]); const hx = mix(p[0], DUS2.x, sitzt); const hy = mix(mix(800, 566, c3o(hoch)), DUS2.y, sitzt);
  personS(ctx, hx, hy + 128 * sitzt, DUS2.h, { ...du, flip: sitzt > 0.02 ? true : false, t, ph: hoch * 3.2, amp: 0.9 * (1 - lin(0.9, 1, hoch)) * (1 - sitzt), sit: sitzt, bow: 0.2 * (1 - hoch), nod: mix(0.2, -0.22, sitzt), l: 0.95, r: 0.25, shade: 0.7, wind: 0.35 });
}
/** S.01 ⇒ S.02: das Schild fällt, die Kamera fällt mit, unten liegt der Berg */
const nachS02 = wird('schild', (ctx, u, A, B, t, s) => {
  schwenk(ctx, u, A, B, [0, 1], '#1c2158');
  const e = q4(u); const [zx, zy] = ort('S.02', [SCH2.x, SCH2.y], t, s);
  const k = c3io(lin(0, 0.9, u)); const flug = Math.sin(Math.PI * k);
  schildS(ctx, mix(SCH1[0], zx, k), mix(SCH1[1], zy, k ** 1.3) - 60 * flug, mix(SCH1[2], SCH2.w * ortK('S.02', t, s), e), mix(winkelS1(t, s), SCH2.rot, k) - 16 * flug + 7 * ring(u - 0.9, 5, 5), 1, 900 * (1 - lin(0, 0.12, u)));
}, { lead: 0.45, dur: 0.95 });

// ══ S.03, S.04 · das Tal, in dem nie etwas passiert ist, und zwei Kreidebalken werden Türpfosten ══
const S3 = stage({ x: 0, h: 5.6, d: 7, yh: 330, f: 1100 });
const wegS3 = (z) => 1.5 * Math.sin(z * 0.11 + 0.4) * clamp((z - 6) / 14) + 5 * Math.sin(z * 0.035) * clamp((z - 20) / 40);
const POST3 = { z: 8.6, x: 2.5, b: 0.72, h: 8.1 };
const talS3 = (c) => {
  legtHimmel(c, himmelS('s03', MORGEN, { yh: 330, lx: 960, stark: 0.95, breit: 760, hoch: 230, boden: 0.14 }));
  wolken(c, 33, { y0: 40, y1: 290, n: 8, licht: '#ffd6a4', dunkel: '#7d5480', a: 0.6 });
  for (const [y, f, l, sd] of [[316, '#9a6a80', '#ffd6a4', 1], [334, '#805673', '#f3b48c', 2]]) form(c, (q) => blob(q, Array.from({ length: 12 }, (_, i) => [-200 + i * 210, y - 34 * Math.abs(Math.sin(i * 1.7 + sd)) - 6]).concat([[2200, 420], [-200, 420]])), f, sh(960, y - 60, 960, y + 20, l, 0.7));
  flaeche(c, 's03 boden', -40, 330, W + 80, 780, (x, y) => { const d = (y - 330) / 750; return 0.24 + 0.55 * Math.exp(-((Math.abs(x - 960) / (300 + 900 * d)) ** 2)) * (1 - 0.45 * d) + 0.2 * Math.exp(-d * 8); }, [[0, '#33244c'], [0.28, '#6b4668'], [0.52, '#a8707a'], [0.76, '#e2a886'], [1, '#ffe6b0']]);
  const random = prng(303);
  for (let i = 0; i < 420; i++) { const z = 1.5 + 60 * random() ** 1.6; const x = (random() * 2 - 1) * 16; const [px, py] = S3.pt(x, 0, z); const k = S3.k(z) / 100; strich(c, [[px, py], [px + 5 * k * (random() - 0.5) * 6, py - 22 * k]], rgba(random() > 0.4 ? '#ffe2a8' : '#4a3058', 0.45), Math.max(1, 4 * k)); }
  for (let i = 0; i < 26; i++) { const z = 9 * 1.12 ** i; const sd = i % 2 ? 1 : -1; const x = sd * (3 + 10 * random()) * (1 + z / 40); const [l, d] = [4 + z * 0.25, z * 0.14]; form(c, [S3.pt(x, 0, z), S3.pt(x + l, 0, z), S3.pt(x + l * 1.1, 0, z + d), S3.pt(x + l * 0.1, 0, z + d)], rgba(['#ffd79a', '#7c4f70', '#c97f72'][i % 3], 0.3)); }
  for (const [x, z, sd] of [[-11, 60, 1], [13, 52, 2], [-8.5, 34, 3], [9.4, 30, 4], [-6.6, 17, 5], [7.6, 15.5, 6]]) { const [px, py] = S3.pt(x, 0, z); const h = 5.2 * S3.k(z); form(c, (q) => q.ellipse(px, py, 0.3 * h, 0.05 * h, 0, 0, 7), 'rgba(40,22,52,.45)'); baumS(c, px, py, h, { seed: sd, nach: x < 0 ? 1 : -1, farbe: '#5a3c62', licht: '#ffcf98' }); }
  // der Weg
  const zs = [...Array(46)].map((_, i) => 0.4 * 1.115 ** i); const L = zs.map((z) => S3.pt(wegS3(z) - 1.25, 0, z)); const R = zs.map((z) => S3.pt(wegS3(z) + 1.25, 0, z));
  form(c, [...L, ...R.toReversed()], '#e9c493', sh(0, 330, 0, 620, '#fff6d6', 0.9), sh(0, 1100, 0, 700, '#8a6274', 0.7));
  // die Wände des Tals: abgetragene Papierlagen, links und rechts
  // ein Teich und Wege quer durch die Wiese: hier wird gelebt
  form(c, (q) => q.ellipse(...S3.pt(-5.2, 0, 9.6), 2.1 * S3.k(9.6), 0.55 * S3.k(9.6), 0, 0, 7), '#6a86b4', sh(620, 700, 560, 760, '#ffe6b8', 0.85)); { const zs = [...Array(30)].map((_, i) => -13 + i * 0.9); const zz = (x) => 12.6 + 1.1 * Math.sin(x * 0.35); form(c, [...zs.map((x) => S3.pt(x, 0, zz(x) - 0.42)), ...zs.toReversed().map((x) => S3.pt(x, 0, zz(x) + 0.42))], '#e2ba90', sh(0, 640, 0, 720, '#fff0cc', 0.6)); }
  for (const side of [-1, 1]) for (let i = 8; i >= 0; i--) { const v = i / 8; const y = mix(1010, 300, v); const innen0 = mix(330, 600, v) * 0.82 - 40 * (i % 2); const nah = 960 + side * (960 - innen0 + 0); const h = mix(108, 70, v); const pts = [[960 + side * 1100, y - h], [nah + side * 34 * Math.sin(i * 2), y - h + 6], [nah - side * 12, y - h * 0.5], [nah + side * 10, y + 10], [960 + side * 1100, y + 26]]; form(c, pts, mixHex('#3c2c52', '#7a5a74', v), sh(nah - side * 30, 0, nah + side * 190, 0, '#ffd6a0', 0.75), sh(0, y - h - 4, 0, y - h * 0.5, '#e6b49a', 0.4), sh(0, y + 26, 0, y - h * 0.2, '#1c1432', 0.55)); for (let j = 0; j < 3; j++) strich(c, [[960 + side * 1000, y - h * (0.25 + 0.22 * j)], [nah + side * 20, y - h * (0.22 + 0.22 * j)]], 'rgba(24,14,42,.28)', 2.5); }
};
const radS3 = (c, x, y, h, t, dreh) => { // Fahrrad mit Fahrerin, von der Seite
  const r0 = 0.2 * h; const rad = (cx) => { strich(c, circlePts(cx, y - r0, r0, 26), '#241a38', 0.035 * h); for (let i = 0; i < 6; i++) { const a = dreh + (i * Math.PI) / 3; strich(c, [[cx, y - r0], [cx + r0 * Math.cos(a), y - r0 + r0 * Math.sin(a)]], 'rgba(255,232,190,.55)', 0.009 * h); } };
  rad(x - 0.32 * h); rad(x + 0.34 * h); strich(c, [[x - 0.32 * h, y - r0], [x - 0.04 * h, y - 0.24 * h], [x + 0.24 * h, y - 0.46 * h], [x - 0.12 * h, y - 0.46 * h], [x - 0.32 * h, y - r0]], '#4d9aa8', 0.03 * h); strich(c, [[x + 0.34 * h, y - r0], [x + 0.24 * h, y - 0.5 * h], [x + 0.2 * h, y - 0.56 * h]], '#4d9aa8', 0.03 * h);
};
// Leute, bei denen nie etwas passiert ist. Sie sind quer durchs Tal unterwegs oder kommen uns entgegen, niemand geht von uns weg ins Licht. x, z in m, vx, vz in m/s
const GEHT3 = [
  { i: 5, x: -5.6, z: 5.4, vx: 0.05, vz: -0.42, h: 1.74 }, { i: 8, x: -4.75, z: 5.5, vx: 0.05, vz: -0.42, h: 1.66 }, { kind: 1, x: 8.2, z: 5.6, vx: -0.62, vz: 0, h: 1.12 }, { i: 3, x: 9.3, z: 5.9, vx: -0.62, vz: 0, h: 1.7 },
  { i: 9, x: -12.5, z: 12.5, vx: 0.7, vz: 0, h: 1.7 }, { i: 4, x: -13.5, z: 12.7, vx: 0.7, vz: 0, h: 1.76 }, { i: 6, x: 12.6, z: 12.6, vx: -0.66, vz: 0, h: 1.7 }, { i: 2, x: 5.6, z: 17, vx: 0, vz: -0.4, h: 1.7 }, { i: 7, x: -8.5, z: 24, vx: 0.4, vz: 0, h: 1.7 }, { i: 1, x: 10, z: 26, vx: -0.4, vz: 0, h: 1.7 }, { i: 10, x: 14, z: 38, vx: -0.45, vz: 0, h: 1.72 }, { i: 11, x: -16, z: 40, vx: 0.45, vz: 0, h: 1.7 },
];
const pfostenS3 = (side) => { const [x, b, h, z] = [side * POST3.x, POST3.b, POST3.h, POST3.z]; const a = S3.pt(x - b / 2, 0, z); const o = S3.pt(x + b / 2, h, z); return [a[0], o[1], o[0] - a[0], a[1] - o[1]]; };
const kreideBalkenS = (w, h, seed) => art(`s8 kreidebalken ${w | 0} ${h | 0} ${seed}`, w + 40, h + 40, (c) => { c.translate(20, 20); const rn = prng(seed); form(c, rect(0, 0, w, h), '#efe6cf', sh(0, 0, w * 0.6, 0, '#fffdf0', 0.8), sh(w, 0, w * 0.35, 0, '#a99a9c', 0.7)); for (let i = 0; i < h * 0.9; i++) { const kant = rn() > 0.45; c.fillStyle = kant ? 'rgba(143,126,110,.55)' : 'rgba(255,255,248,.6)'; c.fillRect(kant ? (rn() > 0.5 ? -1 + 4 * rn() : w - 4 + 4 * rn()) : w * rn(), h * rn(), 1.5 + 3 * rn(), 1.5 + 2 * rn()); } }, 1);
const hoch3 = (t, s) => c3io(lin(s.w('all three') - 0.55, s.w('all three') + 0.75, t));
const hell3 = (t, s) => c3io(lin(s.w('most hope') - 0.7, s.w('hope') + 0.15, t));
const tuerS3 = () => { const [l, r0] = [pfostenS3(-1), pfostenS3(1)]; return [[l[0] + l[2], l[1]], [r0[0], r0[1]], [r0[0], r0[1] + r0[3]], [l[0] + l[2], l[1] + l[3]]]; };
function sS03(ctx, t, s) {
  standbild(ctx, 's8 s03 tal', (c) => { talS3(c); form(c, rect(-20, -20, W + 40, H + 40), null, sh(0, H, 620, 620, '#3a2348', 0.6), sh(W, H, 1300, 620, '#3a2348', 0.6), sh(0, -40, 0, 330, '#2c1b52', 0.6)); });
  // Vögel, Wolkenlicht: das Tal lebt
  const lx = 960 + 700 * Math.sin((t - s.r('S.03')) * 0.22 - 0.7); form(ctx, rect(-40, 340, W + 80, 760), null, orb(lx, 640, 520, '#fff2c4', 0.16, 1.6));
  const seit = t - s.r('S.03') + 1; const licht = hell3(t, s); const auf = hoch3(t, s);
  // zwischen den Pfosten geht die Sonne auf, das Tal dahinter bleibt zu sehen
  const T3 = tuerS3(); const m = (T3[0][0] + T3[1][0]) / 2;
  if (licht > 0) { halo(ctx, m, S3.yh - 10, 820 * licht, '#ffd98a', 0.75 * licht); drin(ctx, T3, (c) => { form(c, T3, null, orb(m, S3.yh, 380, '#fff3c4', 0.95 * licht, 0.8), sh(0, T3[2][1], 0, S3.yh, '#ffd488', 0.5 * licht)); const sy = S3.yh + 34 - 78 * licht; drin(c, rect(T3[0][0], -60, T3[1][0] - T3[0][0], S3.yh - 8 + 60), (q) => { form(q, circlePts(m, sy, 62, 44), '#fffbe4'); }); }); form(ctx, [T3[3], T3[2], [T3[2][0] + 420, H + 60], [T3[3][0] - 420, H + 60]], null, sh(0, T3[2][1], 0, H + 40, '#fff0c0', 0.7 * licht)); }
  const alle = GEHT3.map((p) => ({ ...p, xx: p.x + p.vx * seit, zz: p.z + p.vz * seit })).sort((a, b) => b.zz - a.zz);
  const maler = (p) => { const [x, y] = S3.pt(p.xx, 0, p.zz); const h = p.h * S3.k(p.zz); const wer = p.kind ? { look: WHO.child.look, hair: WHO.child.hair } : crowd(p.i); const quer = p.vx !== 0 && p.vz === 0; const links = p.vx < 0;
    if (p.zz < 14) wurf(ctx, x, y, h, [(x - 960) * 0.2 + 0.06 * h, 0.5 * h], (q) => (quer ? personS : personF)(q, 0, 0, 1000, { look: flatLook('#3a2a44'), flip: links && quer }), 0.38);
    const v = Math.hypot(p.vx, p.vz); const o = { ...wer, t: t + p.z + p.x, ph: schritt(v * seit, p.h) + p.z, amp: 0.75, l: links ? 0.85 : 0.6, r: links ? 0.6 : 0.85, shade: 0.5 };
    if (!quer) { personF(ctx, x, y, h, { ...o, turn: 0.25 * Math.sin(t * 0.8 + p.x) }); return; }
    if (p.kind) scaled(ctx, x, y + 3 * Math.sin(t * 9), h / 1000, (c) => { c.scale(links ? -1 : 1, 1); form(c, (q) => q.roundRect(-214, -780, 160, 280, 50), '#5d9a8c', sh(-220, -800, -60, -600, '#e6f7d8', 0.8)); form(c, (q) => q.roundRect(-226, -640, 60, 110, 24), '#4b8376'); });
    personS(ctx, x, y + (p.kind ? 3 * Math.sin(t * 9) : 0), h, { ...o, flip: links }); };
  const rauf = (side) => { const [x, y, w, h] = pfostenS3(side); if (auf <= 0) return; const steht = bk(clamp(auf), 0.8); const dreh = side * -1.35 * (1 - steht); ctx.save(); ctx.translate(x + w / 2, y + h); ctx.rotate(dreh); ctx.globalAlpha *= clamp(auf * 6); ctx.drawImage(kreideBalkenS(Math.round(w), Math.round(h), side + 5), -w / 2 - 20, -h - 20, w + 40, h + 40); const text = side < 0 ? 'VIOLENCE AT HOME' : 'RAPE'; ctx.translate(0, -h / 2); ctx.rotate(-Math.PI / 2 * 1); type(ctx, text, 0, 13, { size: side < 0 ? 37 : 40, font: 'sans', weight: 800, sp: 6, align: 'center', color: '#5a4660' }); ctx.restore(); if (licht > 0 && steht > 0.98) form(ctx, rect(side < 0 ? x + w - 8 : x, y, 8, h), rgba('#fff6d4', licht)); };
  // Sturz und Schwelle machen aus den zwei Balken eine Tür
  const sturz = () => { const k = c3io(lin(s.w('all three') + 0.6, s.w('all three') + 1.15, t)); if (k <= 0) return; const [a, b] = [pfostenS3(-1), pfostenS3(1)]; const [x0, x1, y0, yu] = [a[0] - 26, b[0] + b[2] + 26, a[1], a[1] + a[3]]; const w = x1 - x0; const y = y0 - 52 - 260 * (1 - k); blass(ctx, clamp(k * 5), (c) => { c.drawImage(art('s8 s03 sturz', w + 40, 96, (q) => { q.translate(20, 20); const rn = prng(77); form(q, rect(0, 0, w, 56), '#efe6cf', sh(0, 0, 0, 40, '#fffdf0', 0.8), sh(0, 60, 0, 30, '#a99a9c', 0.6)); for (let i = 0; i < 380; i++) { q.fillStyle = rn() > 0.5 ? 'rgba(143,126,110,.5)' : 'rgba(255,255,248,.6)'; q.fillRect(w * rn(), 56 * rn(), 1.5 + 3 * rn(), 1.5 + 2 * rn()); } type(q, 'NEARLY UNSOLVABLE', w / 2, 41, { size: 36, font: 'sans', weight: 800, sp: 2, align: 'center', color: '#5a4660' }); }, 1), x0 - 20, y - 20, w + 40, 96); form(c, [[x0, yu - 6], [x1, yu - 6], [x1 + 14, yu + 20], [x0 - 14, yu + 20]], '#d9c6b4', sh(0, yu - 8, 0, yu + 16, '#fff6dc', 0.8)); }); };
  let gestellt = false; const stell = () => { rauf(-1); rauf(1); sturz(); gestellt = true; }; for (const p of alle) { if (!gestellt && p.zz < POST3.z) stell(); maler(p); } if (!gestellt) stell();
  // eine mit Rad fährt quer durch
  { const u = (t - s.r('S.03') - 0.4) / 4.6; if (u > 0 && u < 1) { const z = 3.4; const x = mix(-10.5, 10.5, u); const [px, py] = S3.pt(x, 0, z); const h = 1.72 * S3.k(z); wurf(ctx, px, py, h, [0.1 * h, 0.5 * h], (q) => personS(q, 0, 0, 1000, { look: flatLook('#3a2a44'), sit: 0.6 }), 0.35); radS3(ctx, px, py, h, t, x / 0.34); personS(ctx, px - 0.06 * h, py - 0.12 * h, h * 0.94, { ...crowd(10), t, sit: 0.62, arms: 'desk', bow: 0.2, ph: x * 0.5, amp: 0.3, l: 0.7, r: 0.7, shade: 0.5, wind: 0.5 }); } }
  // die Kameras am Rand schlafen unter ihrem Tuch
  standbild(ctx, 's8 s03 kameras', (c) => { for (const [x, y, k, yaw, sd] of [[420, 470, 92, -40, 1], [1508, 452, 84, 44, 2], [600, 372, 40, -30, 3], [1330, 366, 36, 30, 4]]) kamera(c, x, y, k, { yaw, pitch: 30, von: -4, tuch: 1, wind: 0.2, warm: 0.7, enden: 0.8, halter: { art: 'mast', nach: [0, 520] }, t: sd }); });
  const nick = 14 + 3 * Math.sin(t * 0.9); kamera(ctx, 236, 330, 390, { yaw: -58, pitch: 26 + nick * 0.4, von: 8, tuch: 1, wind: 0.5, warm: 0.85, halter: { art: 'mast', nach: [-360, 420] }, t }); kamera(ctx, 1700, 300, 340, { yaw: 60, pitch: 24 + nick * 0.4, von: 8, tuch: 1, wind: 0.5, warm: 0.85, halter: { art: 'mast', nach: [380, 420] }, t: t + 3 });
}
/** S.02 ⇒ S.03: über die Schnittkante, die Kamera steigt, der Berg sinkt nach unten weg */
const nachS03 = wird('du', (ctx, u, A, B, t, s) => {
  const e = c3io(u); legt(ctx, B, [960, 330], [960, mix(560, 330, e)], mix(1.25, 1, e));
  const dy = 980 * e; const kant = ort('S.02', [0, 556], t, s)[1]; const zu = s2(lin(0, 0.3, u));
  if (zu < 1) legt(ctx, A, [0, 0], [0, dy * 0.4], 1, 1 - zu); // der Himmel wird Morgen
  drin(ctx, rect(-20, kant + dy + 8, W + 40, H), (c) => legt(c, A, [0, 0], [0, dy]));
  { const { x, y, h } = DUS2; const [px, py] = ort('S.02', [x, y + 128], t, s); personS(ctx, px, py + dy, h * ortK('S.02', t, s), { ...du, flip: true, t, sit: 1, nod: -0.22, l: 0.95, r: 0.25, shade: 0.7, wind: 0.35 }); }
  const g = Math.sin(Math.PI * clamp(e * 1.05)); if (g > 0) form(ctx, rect(-20, kant + dy - 150, W + 40, 160), null, sh(0, kant + dy + 10, 0, kant + dy - 150, '#ffe3b0', 0.8 * g));
}, { lead: 0.5, dur: 1.05, aus: 0.05 });

// ══ S.05, S.06 · in der Treppe fehlt eine Stufe ══
const ST5 = Array.from({ length: 7 }, (_, i) => ({ x: 66 + i * 212, y: 905 - i * 70, w: 226, h: 32 })); const FEHLT5 = 4;
const TUER5 = [1690, 432, 352]; // Mitte, Fuß, Höhe
const treppe5 = (c) => {
  flaeche(c, 's05 raum', -40, -40, W + 80, H + 80, (x, y) => 0.1 + 0.95 * fall(x, y, 1690, 300, 660, 0.9, 1.4) + 0.26 * fall(x, y, 960, 760, 800, 0.6), [[0, '#0f0c26'], [0.25, '#261d42'], [0.5, '#5d3f5e'], [0.75, '#bd7c6c'], [1, '#ffe0a0']]);
  fugen(c, -40, -40, W + 80, H + 80, 260, 130, 'rgba(12,8,30,.2)', 4);
  // Podest und Wangen
  form(c, rect(1552, 430, 500, 760), '#4a3252', sh(1552, 424, 1700, 560, '#ffcf98', 0.75), sh(1552, 1100, 1750, 760, '#171030', 0.8)); form(c, rect(1540, 416, 520, 30), '#b0707a', sh(0, 412, 0, 442, '#fff0c8', 0.9));
  // tragende Pfosten unter den Stufen
  ST5.forEach((q, i) => { if (i === FEHLT5) return; for (const d of [18, q.w - 40]) form(c, rect(q.x + d, q.y + 26, 22, H), '#2c1f42', sh(q.x + d + 26, 0, q.x + d, 0, '#a8687a', 0.6)); brett5(c, q.x, q.y, q.w, q.h); });
};
const brett5 = (c, x, y, w, h, neu = 0) => { form(c, rect(x, y, w, h), mixHex('#a8687a', '#e9b468', neu), sh(0, y - 3, 0, y + h * 0.8, neu ? '#fff6d0' : '#ffd9ac', 0.9), sh(x, 0, x + w * 0.3, 0, neu ? '#a8683a' : '#4a2f52', 0.55)); box(c, x, y + h - 5, w, 5, 'rgba(24,12,36,.45)'); };
const LUECKE = () => { const q = ST5[FEHLT5]; return { ...q, m: q.x + q.w / 2 }; };
const setzt6 = (t, s) => ({ kommt: c3o(lin(s.r('S.06') - 0.25, s.r('S.06') + 0.95, t)), sitzt: c3io(lin(s.w('build it') - 0.28, s.w('build it') + 0.05, t)) });
function sS05(ctx, t, s) {
  standbild(ctx, 's8 s05 treppe', treppe5);
  const q = LUECKE(); const an = at(t, s.w('know') - 0.1, 0.4, s2); const { kommt, sitzt } = setzt6(t, s);
  if (!traegt('tuer')) { halo(ctx, TUER5[0], TUER5[1] - 170, 460, '#fff0c0', 0.75); haustuer(ctx, TUER5[0], TUER5[1] - 8, TUER5[2], { licht: 1, auf: 0.75, tag: 0.8, raum: (c) => { box(c, -400, -1100, 900, 1200, '#fff2c8'); }, t }); }
  // der Türschein legt sich auf die Kanten
  // unter der Lücke: alles, was sie schon wussten
  const w1 = s.w('that city'); const w2 = s.w('that warehouse'); 
  for (let i = 0; i < 5; i++) { const a = bk(lin(w1 - 0.3 + i * 0.09, w1 + 0.1 + i * 0.09, t), 1.1); if (a > 0) mappe(ctx, q.x + 34 + (i * 53) % 170, 1030 - i * 26 + 0 - 500 * (1 - clamp(a)), 150, { titel: '', winkel: [-84, 88, -93, 84, -88][i] }); }
  for (let i = 0; i < 3; i++) { const a = c3o(lin(w2 - 0.3 + i * 0.12, w2 + 0.15 + i * 0.12, t)); if (a > 0) schachtel(ctx, q.x + [44, 190, 116][i], [1062, 1066, 984][i] - 620 * (1 - a), 142, { etikett: '', tiefe: 0.2, glimm: 0.4, dach: 0.3 }); }
  // die Lücke selbst
  const fehlt = at(t, s.w('next step') - 0.15, 0.4, s2) * (1 - sitzt);
  if (fehlt > 0) { const puls = 0.65 + 0.35 * Math.sin(t * 5); ctx.save(); ctx.setLineDash([18, 13]); ctx.lineDashOffset = -t * 26; ctx.globalAlpha *= fehlt * puls; ctx.strokeStyle = '#ffe9b4'; ctx.lineWidth = 5; ctx.strokeRect(q.x + 4, q.y, q.w - 8, q.h); ctx.restore(); }
  if (an > 0) { ctx.save(); ctx.globalAlpha *= an; strich(ctx, [[q.m - 100, q.y + 60], [q.m - 104, 800]], '#caa04c', 4); strich(ctx, [[q.m + 100, q.y + 60], [q.m + 104, 800]], '#caa04c', 4); ctx.restore(); ctx.save(); ctx.globalAlpha *= an; ctx.translate(q.m, 800); ctx.rotate(0.02 * Math.sin(t * 1.6)); zettel(ctx, 0, 0, 262, { text: 'THEY KNEW', oese: 'oben', hoch: 0.3, serif: false, size: 34 }); ctx.restore(); }
  // du stehst vor der Lücke
  { const p = ST5[2]; personS(ctx, p.x + 70, p.y, 318, { ...du, t, l: 0.15, r: 1, shade: 0.75, nod: mix(-0.2, 0.15, s2(lin(s.w('know') - 0.2, s.w('know') + 0.5, t))) - 0.2 * fehlt, arms: 'down' }); }
  // Leute mit Hobel und Schraubstock setzen das Brett ein
  if (kommt > 0) {
    const y = mix(mix(q.y - 300, q.y - 74, kommt), q.y, sitzt); const w = q.w + 10; const wippt = 0.03 * Math.sin(t * 6) * (1 - sitzt);
    const [lx, ly, rx, ry] = [ST5[3].x + 128, ST5[3].y, ST5[5].x + 104, ST5[5].y]; const weg = 1 - kommt;
    const h1 = 306; personS(ctx, lx - 420 * weg, ly + (weg > 0.01 ? 420 * weg * 0.33 : 0), h1, { ...WHO.doorwoman, t, arms: 'desk', bow: 0.16 + 0.3 * sitzt, ph: weg * 2.4, amp: 0.8 * Math.min(1, weg * 6), nod: 0.35, l: 0.2, r: 0.95, shade: 0.7 });
    personS(ctx, rx + 380 * weg, ry, h1, { ...WHO.youngman, flip: true, t: t + 2, arms: 'desk', bow: 0.34 + 0.25 * sitzt, ph: weg * 2.2, amp: 0.8 * Math.min(1, weg * 6), nod: 0.4, l: 0.9, r: 0.3, shade: 0.7 });
    ctx.save(); ctx.translate(q.m, y + 15); ctx.rotate(wippt - 0.1 * weg); halo(ctx, 0, 26, 200, '#ffdf9a', 0.3); brett5(ctx, -w / 2 - 6, -20, w + 12, 44, 1); type(ctx, 'THE NEXT STEP', 0, 12, { size: 29, font: 'sans', weight: 800, sp: 0.4, align: 'center', color: '#5a2f24' }); ctx.restore();
    const hit = s.w('build it') + 0.04; const f = t - hit; if (f > 0 && f < 0.8) { const rn = prng(66); for (let i = 0; i < 26; i++) { const a = -Math.PI * rn(); const v = 90 + 260 * rn(); form(ctx, (c) => c.ellipse(q.m + (rn() - 0.5) * w + Math.cos(a) * v * f, q.y + 10 + Math.sin(a) * v * f + 420 * f * f, 5 + 6 * rn(), 2.5, a + f * 5, 0, 7), rgba('#ffe2ac', 0.9 * (1 - f / 0.8))); } }
    if (sitzt >= 1) halo(ctx, q.m, q.y + 40, 260 + 60 * Math.exp(-4 * f), '#ffdf9a', s2(lin(0, 0.16, f)) * (0.26 + 0.26 * Math.exp(-4 * f)));
  }
  // vorn: die Werkbank mit Schraubstock und Hobel, Späne
  const bank = c3o(lin(s.r('S.06') - 0.35, s.r('S.06') + 0.35, t));
  if (bank > 0) { ctx.save(); ctx.translate(0, 460 * (1 - bank)); ctx.drawImage(art('s8 s06 bank', 760, 420, (c) => { form(c, [[-40, 120], [640, 120], [700, 170], [-40, 170]], '#c98a5a', sh(0, 116, 0, 168, '#ffe6b0', 0.85)); form(c, rect(-40, 170, 740, 60), '#8a5640', sh(700, 170, 300, 200, '#e2a070', 0.6)); form(c, rect(560, 230, 70, 300), '#5a3440', sh(630, 0, 570, 0, '#c97f62', 0.6)); form(c, rect(-40, 230, 540, 300), '#2c1b34'); // Schraubstock
    form(c, rect(420, 20, 44, 104), '#4e6070', sh(410, 20, 460, 80, '#d9e8ee', 0.8)); form(c, rect(520, 20, 44, 104), '#4e6070', sh(510, 20, 560, 80, '#d9e8ee', 0.8)); form(c, rect(464, 40, 56, 120), '#e9b468', sh(464, 40, 520, 120, '#fff0c0', 0.8)); form(c, rect(560, 64, 90, 16), '#8fa0ac', sh(0, 62, 0, 80, '#fff', 0.6)); form(c, rect(640, 34, 12, 76), '#8fa0ac');
    form(c, [[80, 118], [310, 118], [318, 74], [262, 66], [250, 30], [206, 26], [196, 66], [92, 74]], '#8a5a3c', sh(70, 20, 260, 110, '#ffd0a0', 0.85)); form(c, rect(190, 40, 14, 60), '#d9e8ee'); for (let i = 0; i < 7; i++) strich(c, circlePts(30 + i * 52, 108 - 8 * (i % 3), 12 + 3 * (i % 2), 16).slice(0, 13), i % 2 ? '#ffe0a4' : '#e9b468', 5); }, 1), 1236, 640); ctx.restore(); }
}
/** S.04 ⇒ S.05: durch die helle Tür hindurch, sie steht jetzt oben an einer Treppe */
const nachS05 = wird('tuer', (ctx, u, A, B, t, s) => {
  const T3 = orte('S.03', tuerS3(), t, s); const [tx, ty, th] = [...ort('S.05', TUER5.slice(0, 2), t, s), TUER5[2] * ortK('S.05', t, s)]; const nach = [[tx - 0.215 * th, ty - 0.9 * th], [tx + 0.215 * th, ty - 0.9 * th], [tx + 0.215 * th, ty - 8], [tx - 0.215 * th, ty - 8]];
  // erst ist der helle Spalt der Pfosten, dann die offene Tür so groß wie das Bild, wir fahren hindurch und sehen von der Treppe aus zurück
  const mitte = (q) => [(q[0][0] + q[1][0]) / 2, (q[0][1] + q[2][1]) / 2, q[1][0] - q[0][0]]; const G = 2150;
  const schein = (c, Q, m, a) => blass(c, a, (q) => form(q, Q, '#f6c987', orb(m[0], m[1], 760, '#fff0c4', 0.95, 0.9)));
  if (u < 0.5) {
    const [ax, ay, aw] = mitte(T3); const k = (G / aw) ** (lin(0, 0.5, u) ** 1.7); const e = lin(0, 0.5, u) ** 1.4; const [mx, my] = [mix(ax, 960, e), mix(ay, 540, e)];
    legt(ctx, A, [ax, ay], [mx, my], k); schein(ctx, T3.map(([x, y]) => [mx + (x - ax) * k, my + (y - ay) * k]), [mx, my], s2(lin(0.06, 0.4, u)));
  } else {
    const [ax, ay, aw] = mitte(nach); const v = 1 - (1 - lin(0.5, 1, u)) ** 1.45; const k = (G / aw) ** (1 - s2(v) * 0.4 - v * 0.6); const e = s2(v);
    const mx = Math.max(mix(960, ax, e), W + 4 - (W - ax) * k); const my = Math.min(mix(540, ay, e), ay * k); legt(ctx, B, [ax, ay], [mx, my], k);
    haustuer(ctx, mx + (tx - ax) * k, my + (ty - 8 - ay) * k, th * k, { licht: 1, auf: 0.75, tag: 0.8, raum: (c) => { box(c, -400, -1100, 900, 1200, '#fff2c8'); }, t });
    schein(ctx, nach.map(([x, y]) => [mx + (x - ax) * k, my + (y - ay) * k]), [mx, my], 1 - s2(lin(0.5, 0.72, u)));
  }
}, { lead: 0.5, dur: 1.2 });

// ══ S.07 · durch die Tür hinaus auf die Straße vom Anfang ══
const S7 = stage({ x: 0, h: 1.5, d: 6, yh: 560, f: 1050 });
const boden7 = (c) => flaeche(c, 's07 boden', -140, 555, W + 280, 600, (x, y) => { const d = (y - 555) / 520; return 0.18 + 0.72 * Math.exp(-((Math.abs(x - 960) / (120 + 700 * d)) ** 1.8)) * (1 - 0.45 * d) + 0.05; }, [[0, '#0c1040'], [0.3, '#26306e'], [0.55, '#6b4f7a'], [0.8, '#d08c6c'], [1, '#ffdca0']]);
const strasse7 = (c, warm = 1) => {
  legtHimmel(c, himmelS('s07', [[0, '#0a1038'], [0.3, '#1d2a6a'], [0.52, '#54498a'], [0.72, '#b56f80'], [0.88, '#f2a872'], [1, '#ffe6b0']], { yh: 560, lx: 960, stark: 0.8 * warm, breit: 620, hoch: 330, boden: 0.08 }));
  sterne(c, 7, 110, 380, 77);
  strassenzug(c, S7, { seite: -1, x: 6.6, seed: 4, hoehe: 0.8, bis: 70, warm: [50, 1], licht: (h, f) => +((h * 5 + f * 3) % 9 === 0), tuer: (h) => +(h % 3 === 1) });
  strassenzug(c, S7, { seite: 1, x: 6.6, seed: 9, hoehe: 0.8, bis: 70, warm: [50, 1], licht: (h, f) => +((h * 7 + f * 3) % 10 === 0), tuer: (h) => +(h % 3 === 0) });
  boden7(c);
  for (const side of [-1, 1]) { const x = side * 4.2; form(c, [S7.pt(x, 0, 70), S7.pt(x + 0.3 * side, 0, 70), S7.pt(x + 0.3 * side, 0, -4.6), S7.pt(x, 0, -4.6)], '#3a4590', sh(960, 560, 960 + side * 700, 900, '#ffd08a', 0.85)); }
  for (const [x, z, n] of [[-4.6, 9, 1], [4.6, 16, -1], [-4.6, 28, 1]]) laterne(c, ...S7.pt(x, 0, z), 4.4 * S7.k(z), { art: 'bogen', nach: n, kegel: 0.6, teich: 0.6, t: 1 });
};
function sS07(ctx, t, s) {
  standbild(ctx, 's8 s07 strasse', (c) => strasse7(c));
  // Tuchende weht ins Bild
  // du, auf der Schwelle, dann hinaus
  const geht = c3io(lin(s.r('S.07') + 0.25, s.r('S.08') + 0.4, t)); const z = mix(-3.05, -0.9, geht); const [x, y] = S7.pt(mix(0, -0.1, geht), 0, z); const h = 1.75 * S7.k(z);
  const federt = 16 * ring(t - s.r('S.07') - 0.12, 2.6, 3.2);
  halo(ctx, x, y - h * 0.6, h * 0.9, '#ffcf8a', 0.25);
  if (!traegt('du')) { wurf(ctx, x, y, h, [0.03 * h, 0.5 * h], (q) => personF(q, 0, 0, 1000, { look: flatLook('#160f30'), back: 1 }), 0.6); personF(ctx, x, y + federt, h, { ...du, t, back: 1, ph: geht * 2.1, amp: 0.75 * Math.sin(Math.PI * geht) ** 0.5, l: 0.5, r: 0.7, shade: 0.8, wind: 0.6, turn: 0.35 * Math.sin((t - s.a) * 1.5), nod: -0.1 }); }
  standbild(ctx, 's8 s07 rahmen', (c) => { for (const [xa, w, n] of [[-60, 330, 1], [1650, 330, -1]]) { form(c, rect(xa, -60, w, 1200), '#2b1c42', sh(n > 0 ? xa + w : xa, 0, n > 0 ? xa + w - 120 : xa + 120, 0, '#ffc48a', 0.8), sh(n > 0 ? xa : xa + w, 0, n > 0 ? xa + 160 : xa + w - 160, 0, '#0b0820', 0.9)); form(c, rect(n > 0 ? xa + w - 34 : xa, -60, 34, 1200), '#a8687a', sh(n > 0 ? xa + w : xa, 0, n > 0 ? xa + w - 34 : xa + 34, 0, '#ffe6b8', 0.8)); } form(c, rect(-60, -60, W + 120, 118), '#2b1c42', sh(0, 60, 0, 0, '#d98f7a', 0.7)); form(c, rect(230, 44, 1460, 22), '#a8687a', sh(0, 70, 0, 44, '#ffe6b8', 0.8)); });
  if (!traegt('tuch')) { const w = s2(lin(s.r('S.07') + 0.1, s.r('S.07') + 0.9, t)); zipfel(ctx, 1980, 96, 760 * w, 168 + 5 * Math.sin(t * 1.4), { breit: 210, t, wind: 0.85, seed: 3 }); zipfel(ctx, 1990, 210, 560 * w, 160 + 7 * Math.sin(t * 1.1 + 1), { breit: 160, t, wind: 0.85, seed: 8 }); }
}
/** S.06 ⇒ S.07: hinauf und durch die Tür */
const nachS07 = wird(null, (ctx, u, A, B, t, s) => { const [tx, ty] = ort('S.05', TUER5.slice(0, 2), t, s); const th = TUER5[2] * ortK('S.05', t, s); const von = [[tx - 0.2 * th, ty - 0.86 * th], [tx + 0.2 * th, ty - 0.86 * th], [tx + 0.2 * th, ty - 10], [tx - 0.2 * th, ty - 10]]; oeffnet(ctx, u, A, B, von, VOLL, { mb: [960, 540], kb: 0.16, kA: 6, misch: [0.0, 0.18], ton: '#ffe6b4', rand: '#ffe9bc', breit: 5, e: mix(s2(u), c3io(u), 0.25) }); }, { lead: 0.6, dur: 1.15 });

// ══ S.08, S.09 · SAFE und FREE an einem Seil, das gar nicht verbunden ist ══
const ROLLE8 = [[520, 168], [1400, 168]]; const MITTE8 = 960;
const EIMER8 = (t, s) => { const h1 = 0.34 * c3io(lin(s.w('trade') - 0.1, s.w('trade') + 0.7, t)) + 0.56 * c3io(lin(s.w('more safety') - 0.1, s.w('safety') + 0.7, t)) - 0.1 * 0; const wackel = 0.05 * Math.sin(t * 2.3); const lose = c3o(lin(s.r('S.09') + 0.1, s.r('S.09') + 0.95, t)); const safe = mix(560 - 230 * (h1 - 0.25 + wackel), 372, lose); const free = mix(440 + 250 * (h1 - 0.1 + wackel) * 0.82, 372, lose); return { safe, free, lose }; };
const S8 = stage({ x: 0, h: 1.7, d: 6, yh: 640, f: 1000 });
const gabel8 = (c) => {
  legtHimmel(c, himmelS('s08', [[0, '#070d30'], [0.35, '#16205c'], [0.6, '#3f3a80'], [0.8, '#8a5f8c'], [1, '#f0a478']], { yh: 640, lx: 960, stark: 0.5, breit: 900, hoch: 260, boden: 0.1 }));
  sterne(c, 3, 150, 560, 88);
  for (const [x, w, a, f] of [[60, 300, 1, 'pflaume'], [330, 230, 0, 'blau'], [820, 180, 2, 'schiefer'], [980, 170, 1, 'petrol'], [1130, 160, 0, 'pflaume'], [1610, 250, 0, 'blau'], [1870, 300, 1, 'schiefer']]) haus(c, x, 672, w, { art: a, farbe: f, tag: 0.12, stark: 0.8, warm: 0.7, lampe: x < 960 ? 'r' : 'l', fenster: (i) => +((i + x) % 5 === 0) });
  flaeche(c, 's08 boden', -40, 660, W + 80, 460, (x, y) => 0.2 + 0.42 * Math.exp(-((Math.hypot(x - 960, (y - 900) * 2.4) / 620) ** 1.7)) + 0.1 * ((y - 660) / 420), [[0, '#0d1240'], [0.35, '#28306c'], [0.65, '#6a4c78'], [0.9, '#c98570'], [1, '#ffd49a']]);
  for (const side of [-1, 1]) form(c, [S8.pt(side * 0.4, 0, -3.6), S8.pt(side * 3.6, 0, -3.6), S8.pt(side * 13, 0, 24), S8.pt(side * 9, 0, 24)], rgba('#8f86c0', 0.3), sh(960, 1100, 960 + side * 700, 680, '#ffd9a4', 0.45));
  // Gerüst: ein Balken quer, daran die Rollen
  form(c, rect(-40, 40, W + 80, 62), '#6d3f4a', sh(0, 36, 0, 88, '#ffcf9a', 0.7), sh(0, 104, 0, 74, '#1c1030', 0.7)); for (let i = 0; i < 16; i++) strich(c, [[i * 130, 60 + (i % 3) * 8], [i * 130 + 90, 62 + (i % 2) * 10]], 'rgba(28,14,40,.35)', 3);
  for (const [x, y] of ROLLE8) { form(c, [[x - 20, 96], [x + 20, 96], [x + 12, y], [x - 12, y]], '#39445c', sh(x - 20, 0, x + 14, 0, '#cfe0ea', 0.7)); }
};
const eimer8 = (c, x, y, text, farbe, t, sd) => { c.save(); c.translate(x, y); c.rotate(0.03 * Math.sin(t * 1.9 + sd)); strich(c, spline([[-128, 30], [-90, -84], [0, -128], [90, -84], [128, 30]], 30), '#26304e', 13); strich(c, spline([[-128, 30], [-92, -84], [-2, -130], [88, -84], [126, 30]], 30), '#c9d6e4', 5); form(c, (q) => q.ellipse(0, 30, 140, 27, 0, 0, 7), '#141a3a', sh(0, 0, 0, 60, '#5a6a90', 0.6)); form(c, (q) => { q.moveTo(-140, 30); q.bezierCurveTo(-120, 62, 120, 62, 140, 30); q.lineTo(108, 262); q.bezierCurveTo(90, 292, -90, 292, -108, 262); q.closePath(); }, farbe[0], sh(-150, 60, 10, 160, farbe[1], 0.85), sh(150, 260, 20, 150, farbe[2], 0.85)); for (const v of [0.2, 0.86]) strich(c, spline([[mix(-136, -110, v), mix(48, 262, v)], [0, mix(74, 288, v)], [mix(136, 110, v), mix(48, 262, v)]], 16), rgba(farbe[2], 0.7), 6); type(c, text, 0, 194, { size: 84, font: 'sans', weight: 800, sp: 4, align: 'center', color: '#fff2d2' }); c.restore(); };
const seil8 = (c, pts, dick = 15) => { strich(c, pts, '#5a3820', dick); strich(c, pts.map(([x, y]) => [x - 2, y - 3]), '#ecc07a', dick * 0.45); };
const GRIFF8 = (t, s) => { const { lose } = EIMER8(t, s); const zerrt = 7 * Math.sin(t * 7.3) * (1 - lose); return [MITTE8 + zerrt, mix(566, 600, 0) + 10 * Math.sin(t * 2.3)]; };
function sS08(ctx, t, s) {
  standbild(ctx, 's8 s08 gabel', gabel8);
  const { safe, free, lose } = EIMER8(t, s); const [gx, gy] = GRIFF8(t, s);
  const los = t - s.r('S.09') - 0.1;
  // Seile zu den Eimern
  for (const [i, y] of [[0, safe], [1, free]]) { const [rx, ry] = ROLLE8[i]; const sx = i ? 1 : -1; strich(ctx, [[rx + sx * 46, ry], [rx + sx * 46, y - 128]], '#5a3820', 13); strich(ctx, [[rx + sx * 46 - 2, ry], [rx + sx * 46 - 2, y - 128]], '#ecc07a', 5); }
  if (!traegt('seil')) { if (los < 0) seil8(ctx, [...spline([[ROLLE8[0][0], ROLLE8[0][1] - 44], [600, 190], [gx - 4, gy]], 20), ...spline([[gx + 4, gy], [1320, 190], [ROLLE8[1][0], ROLLE8[1][1] - 44]], 20)]); else seil8(ctx, seilLos(t, s)); }
  ROLLE8.forEach(([x, y], i) => { const dreh = (i ? -free : safe) / 46; form(ctx, (q) => q.arc(x, y, 52, 0, 7), '#a8764a', sh(x - 50, y - 50, x + 20, y + 20, '#ffe2a4', 0.9), sh(x + 52, y + 52, x, y, '#4a2a2c', 0.8)); strich(ctx, circlePts(x, y, 42, 30), 'rgba(50,24,34,.6)', 6); for (let k = 0; k < 4; k++) { const a = dreh + (k * Math.PI) / 2; strich(ctx, [[x + 12 * Math.cos(a), y + 12 * Math.sin(a)], [x + 34 * Math.cos(a), y + 34 * Math.sin(a)]], '#5a3030', 8); } form(ctx, (q) => q.arc(x, y, 11, 0, 7), '#ffe2a4'); });
  if (lose > 0) for (const [i, y] of [[0, safe], [1, free]]) halo(ctx, ROLLE8[i][0] + (i ? 46 : -46), y + 130, 300, '#ffdf9a', 0.55 * lose);
  eimer8(ctx, ROLLE8[0][0] - 46, safe, 'SAFE', ['#3e6f8c', '#dff2f2', '#16305a'], t, 0); eimer8(ctx, ROLLE8[1][0] + 46, free, 'FREE', ['#b8623f', '#ffe0a8', '#5a2434'], t, 2);
  // du hältst das Seil und schwitzt
  const [x, y, h] = [960, 1024, 540]; const hebt = 1 - c3o(lin(0, 0.4, los)); const stemm = 0.02 * Math.sin(t * 7.3) * hebt;
  form(ctx, (q) => q.ellipse(x, y + 2, 110, 12, 0, 0, 7), 'rgba(8,6,28,.6)'); wurf(ctx, x, y, h, [0.12 * h, 0.16 * h], (q) => personF(q, 0, 0, 1000, { look: flatLook('#0d0a26'), back: 1 }), 0.5);
  const mensch = (c, arms) => { c.save(); c.translate(x, y); c.rotate(stemm); c.translate(-x, -y); personF(c, x, y, h, { ...du, t, back: 1, arms, l: 0.6, r: 0.8, shade: 0.75, nod: -0.25 * hebt, turn: los > 0 ? 0.3 * Math.sin(los * 2.2) : 0.1 * Math.sin(t * 3) * (1 - s2(lin(-0.3, 0, los))) }); c.restore(); }; const unten = s2(lin(0.38, 0.62, los)); if (unten < 1) mensch(ctx, 'none');
  if (unten < 1) scaled(ctx, x, y, h / 1000, (c) => { const g = [(gx - x) / (h / 1000), (gy - y) / (h / 1000)]; for (const side of [-1, 1]) arm(c, du.look, [side * 96, -762], [side * mix(126, 170, hebt), mix(-606, -850, hebt)], [mix(side * 106, g[0] + side * 26, hebt), mix(-436, g[1] + (side > 0 ? 24 : -20), hebt)], { seite: side, l: side < 0 ? 0.6 : 0.9, faust: hebt, dick: [48, 45, 36] }); });
  if (unten > 0) blass(ctx, unten, (c) => mensch(c, 'down'));
  if (los < 0 && t > s.w('safety') - 0.8) for (let i = 0; i < 5; i++) { const u = ((t * 1.1 + i * 0.37) % 1); const side = i % 2 ? 1 : -1; const [px, py] = [x + side * (38 + 60 * u), y - 0.93 * h - 30 * Math.sin(Math.PI * u) + 90 * u * u]; form(ctx, (q) => { q.moveTo(px, py - 13); q.quadraticCurveTo(px + 9, py + 2, px, py + 8); q.quadraticCurveTo(px - 9, py + 2, px, py - 13); }, rgba('#d9f0ff', 0.9 * (1 - u))); }
}
/** das lose Seil: es rutscht von den Rollen und fällt */
const seilLos = (t, s) => { const v = clamp((t - s.r('S.09') - 0.1) / 1.2); const f = v * v; return Array.from({ length: 41 }, (_, i) => { const u = i / 40; const x = mix(mix(500, 620, v), mix(1420, 1300, v), u); const V = 124 + 440 * (1 - Math.abs(2 * u - 1)); return [x + 34 * Math.sin(u * 9 + t * 6) * v, mix(V, 250 + 330 * Math.sin(Math.PI * u) ** 0.8, s2(v * 1.6)) + 300 * f + 26 * Math.sin(u * 14 + t * 8) * v]; }); };
/** S.07 ⇒ S.08: das Tuchende fegt quer durchs Bild und gibt die Gabelung frei */
const nachS08 = wird('tuch', (ctx, u, A, B, t) => {
  const e = c3io(u); const x = mix(W + 900, -1500, e); // die vordere Kante läuft nach links
  legt(ctx, A, [0, 0], [-140 * e, 0]); const kant = (v) => x + 420 + 150 * Math.sin(v * 5 + t * 3) - 180 * v;
  const hint = Array.from({ length: 14 }, (_, i) => [kant(i / 13) + 560, -40 + (i / 13) * 1180]);
  drin(ctx, [...hint, [W + 60, 1140], [W + 60, -40]], (c) => legt(c, B, [0, 0], [120 * (1 - e), 0]));
  const vorn = Array.from({ length: 14 }, (_, i) => [kant(i / 13), -40 + (i / 13) * 1180]);
  form(ctx, [...vorn, ...hint.toReversed()], P.coat ?? '#e9a93a', sh(x + 380, 0, x + 700, 300, '#ffe391', 0.85), sh(x + 1040, 1000, x + 700, 500, '#8f5a1e', 0.85));
  for (let k = 1; k < 7; k++) { const line = vorn.map(([a, b], i) => [mix(a, hint[i][0], k / 7) + 22 * Math.sin(i * 0.8 + k * 2 + t * 4), b]); strich(ctx, spline(line, 40), k % 2 ? 'rgba(122,70,20,.5)' : 'rgba(255,240,180,.55)', k % 2 ? 22 : 12); }
}, { lead: 0.5, dur: 1 });

// ══ S.10 · zwei Wege von oben: einer ist leer, einer leuchtet ══
const LEUCHT10 = [[270, 700], [470, 760], [690, 690], [880, 760], [1080, 720], [1230, 640], [1352, 596]];
const boden10 = (c) => {
  flaeche(c, 's10 boden', -40, -40, W + 80, H + 80, (x, y) => 0.12 + 0.34 * fall(x, y, 250, 760, 520, 0.9) + 0.4 * fall(x, y, 1480, 640, 560, 0.9) + 0.05 * Math.sin(x * 0.006 - y * 0.004), [[0, '#090d30'], [0.3, '#18205a'], [0.55, '#4a3f7c'], [0.78, '#b06f7c'], [1, '#ffc98c']]);
  for (const [x, y, w, h] of [[-40, 300, 560, 26], [700, 300, 1300, 26], [500, -40, 26, 350], [700, -40, 26, 350]]) form(c, rect(x, y, w, h), '#3a4590', sh(x, y - 2, x + Math.min(w, 80), y + 24, '#8fa2e6', 0.6));
  form(c, rect(-40, 40, 560, 262), 'rgba(6,8,32,.35)'); form(c, rect(724, -40, 1300, 342), 'rgba(6,8,32,.28)');
  for (let i = 0; i < 9; i++) form(c, rect(596, -30 + i * 46, 14, 26), rgba('#c9c0e6', 0.35));
  const dach = (x, y, w, h, f) => { form(c, rect(x - w / 2 + 16, y - h / 2 + 20, w, h), 'rgba(4,5,26,.55)'); const r0 = Math.min(w, h) * 0.42; const [a, b] = [x - w / 2 + r0, x + w / 2 - r0]; form(c, [[x - w / 2, y - h / 2], [x + w / 2, y - h / 2], [b, y], [a, y]], mixHex(f, '#070b2c', 0.35), sh(0, y - h / 2, 0, y, '#7f8fe0', 0.4)); form(c, [[x - w / 2, y + h / 2], [x + w / 2, y + h / 2], [b, y], [a, y]], f, sh(0, y + h / 2, 0, y, '#ffb48c', 0.6)); form(c, [[x - w / 2, y - h / 2], [a, y], [x - w / 2, y + h / 2]], mixHex(f, '#070b2c', 0.2), sh(x - w / 2, 0, a, 0, '#a9b6ff', 0.4)); form(c, [[x + w / 2, y - h / 2], [b, y], [x + w / 2, y + h / 2]], mixHex(f, '#070b2c', 0.45)); form(c, rect(x + w * 0.16, y - h * 0.24, 26, 30), '#1a1c4c', sh(x + w * 0.15, 0, x + w * 0.22, 0, '#ffcf9c', 0.6)); };
  dach(190, 130, 400, 230, '#4a3f86'); dach(960, 120, 330, 220, '#5a3f72'); dach(700, 1010, 380, 230, '#3a4a9c'); dach(1130, 1030, 340, 220, '#5a3f72'); for (const [x, y, r0] of [[760, 440, 46], [1010, 480, 60], [560, 520, 40], [1240, 420, 44], [930, 900, 34], [420, 960, 52], [1800, 420, 66], [1250, 900, 30]]) { form(c, (q) => q.arc(x + 12, y + 16, r0, 0, 7), 'rgba(4,5,26,.5)'); form(c, (q) => q.arc(x, y, r0, 0, 7), '#2f4a72', sh(x - r0, y + r0, x + r0 * 0.4, y - r0 * 0.3, '#ffbf94', 0.6), sh(x + r0, y - r0, x, y, '#0a1038', 0.6)); }
  // links unten: die Tür, von oben, Licht fällt auf die Stufe
  form(c, rect(-40, 560, 190, 560), '#6d3f5a', sh(150, 0, 20, 0, '#ffcf98', 0.7)); form(c, rect(130, 600, 26, 40), '#e9c49a'); form(c, rect(130, 780, 26, 60), '#e9c49a'); form(c, rect(150, 640, 66, 140), '#d9b28e', sh(150, 0, 220, 0, '#fff2cc', 0.9)); form(c, [[148, 640], [148, 780], [470, 880], [470, 560]], null, sh(150, 0, 470, 0, '#ffe0a0', 0.75)); form(c, [[148, 636], [156, 632], [244, 706], [236, 714]], '#74508c', sh(150, 630, 240, 710, '#ffb48a', 0.7));
};
const HAND10 = { pose: POSE.grip, side: 'right', yaw: 20, pitch: 58, roll: -60, look: dress(['#5b4478', '#ffd9a8', '#2a1c3c'], 'tan'), l: 0.7, r: 0.4, top: 0.9, shade: 0.75, t: null };
function sS10(ctx, t, s) {
  standbild(ctx, 's8 s10 boden', boden10);
  const aus = 1 - s2(lin(s.w('nothing') + 0.1, s.w('nothing') + 0.9, t)); const an = c3io(lin(s.r('S.10') + 0.25, s.w('nothing') + 0.2, t)); const hebt = c3o(lin(s.w('saved') - 0.1, s.w('saved') + 0.6, t));
  // der leere Weg: Kamera zu dir
  { const [cx, cy, dx, dy] = [1560, 150, 660, 178]; const p = 1 - 0.75 * (1 - aus); ctx.save(); ctx.setLineDash([26, 26]); ctx.strokeStyle = rgba('#8fa2e6', 0.55 * p + 0.12); ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(cx - 120, cy + 4); ctx.lineTo(dx + 90, dy); ctx.stroke(); ctx.restore(); if (aus > 0) form(ctx, [[cx - 90, cy - 10], [cx - 90, cy + 16], [dx, dy + 80], [dx, dy - 80]], null, sh(cx, cy, dx + 100, dy, P.c1, 0.4 * aus)); kamera(ctx, cx, cy, 300, { yaw: -90, pitch: 6, von: -52, tuch: s2(lin(s.w('watching') - 0.2, s.w('watching') + 0.5, t)), wind: 0.4, warm: 0.3, auge: aus, halter: { art: 'arm', nach: [420, -60] }, t }); const gx = dx - 20 * (t - s.r('S.10')); personOben(ctx, gx, dy, 150, { wer: WHO.du, richtung: 180, ph: (t - s.a) * 0.15, amp: 0.5, licht: [1, 0], stark: 0.5 }); }
  // der leuchtende Weg: aus dem Seil ist ein Telefonkabel geworden
  if (!traegt('seil')) kabel10(ctx, an, t);
  // die Hand hebt ab
  const [hx, hy] = [1520, 600 - 46 * hebt]; halo(ctx, hx - 20, hy, 420, '#ffd08a', 0.35 + 0.5 * hebt);
  form(ctx, (q) => q.roundRect(1350, 560, 330, 210, 40), '#4a2c52', sh(1340, 550, 1560, 760, '#ffb98c', 0.75), sh(1690, 780, 1500, 640, '#160f30', 0.8)); form(ctx, (q) => q.arc(1515, 690, 58, 0, 7), '#2c1a3c', sh(1460, 640, 1540, 720, '#ffcf98', 0.5)); for (let i = 0; i < 10; i++) { const a = (i / 10) * 6.28; form(ctx, (q) => q.arc(1515 + 40 * Math.cos(a), 690 + 40 * Math.sin(a), 8, 0, 7), '#ffe2ac'); }
  ctx.save(); ctx.translate(hx, hy - 6); ctx.rotate(-0.16 * hebt); hoererG(ctx, 0, 0, 380, 0, t); ctx.restore();
  ctx.drawImage(art('s8 s10 hand', 1200, 1000, (c) => hand(c, 420, 420, 430, { ...HAND10, elbow: [1100, 900] }), 1), hx + 10 - 420, hy - 26 - 420);
}
const kabel10 = (ctx, an, t) => { const line = memo('s8 kabel10', () => spline(LEUCHT10, 90)); const n = Math.max(2, Math.round(91 * an)); const l = line.slice(0, n); if (an <= 0) return; for (let i = 6; i < n; i += 14) halo(ctx, ...line[i], 210, '#f0986a', 0.4); const [ex, ey] = l[n - 1]; for (let i = 0; i < 4; i++) { const v = (t * 0.5 + i / 4) % 1; const p = line[Math.min(n - 1, Math.floor(v * 90))]; halo(ctx, ...p, 90, P.g1, 0.55 * Math.min(1, v * 7, (1 - v) * 7)); } goldband(ctx, l, l.map((_, i) => 17 + 4 * Math.sin(i * 0.2 - t * 7)), { t }); if (an < 1) halo(ctx, ex, ey, 120, P.g1, 0.8); };
/** S.09 ⇒ S.10: das lose Seil fällt, die Kamera fällt mit, unten liegt es als Telefonkabel */
const nachS10 = wird('seil', (ctx, u, A, B, t, s) => {
  schwenk(ctx, u, A, B, [0, 1], '#141a50'); const e = c3io(u); const von = seilLos(t, s); const zu = memo('s8 kabel10', () => spline(LEUCHT10, 90));
  const line = von.map(([x, y], i) => { const p = ort('S.10', zu[Math.round((i / 40) * 90)], t, s); return [mix(x, p[0], e), mix(y, p[1], e) + 40 * Math.sin(Math.PI * e) * Math.sin(i * 0.5 + t * 7)]; });
  seil8(ctx, spline(line, 90), mix(15, 20, e)); if (e > 0.5) blass(ctx, s2(lin(0.5, 1, e)), (c) => goldband(c, spline(line, 90), Array.from({ length: 91 }, (_, i) => 12 + 3 * Math.sin(i * 0.2 - t * 7)), { t }));
}, { lead: 0.35, dur: 0.95 });

// ══ S.11 · du auf dem Bordstein, die Nachricht liegt als Licht auf deinen Händen ══
const DU11 = [830, 1190, 1130]; const LICHT11 = [830, 700];
const BLASE11 = { x: 1370, y: 420, w: 620 };
const strasse11 = (c) => {
  c.save(); c.filter = 'blur(9px)'; legtHimmel(c, himmelS('s11', [[0, '#070b2a'], [0.4, '#141d58'], [0.7, '#3b3a80'], [1, '#8a6a9a']], { yh: 760, lx: 1400, stark: 0.5, breit: 900, hoch: 360, boden: 0.06 }));
  for (const [x, w, a, f] of [[120, 420, 1, 'blau'], [520, 330, 0, 'pflaume'], [1250, 300, 2, 'schiefer'], [1560, 330, 1, 'pflaume'], [1890, 360, 0, 'blau']]) haus(c, x, 800, w, { art: a, farbe: f, tag: 0.06, stark: 0.7, warm: 0.7, lampe: x < 900 ? 'r' : 'l', fenster: (i) => +((i * 3 + x) % 7 === 0) }); for (const [x, y] of [[330, 300], [1660, 260]]) { halo(c, x, y, 240, P.amber, 0.8); form(c, (q) => q.arc(x, y, 26, 0, 7), '#ffe0a0'); } c.restore();
  flaeche(c, 's11 weg', -40, 790, W + 80, 330, (x, y) => 0.16 + 0.55 * fall(x, y, 830, 880, 520, 0.3) + 0.08 * ((y - 790) / 300), [[0, '#0b1040'], [0.35, '#26306e'], [0.65, '#7a567e'], [0.88, '#dd9a70'], [1, '#ffe0a0']]);
  form(c, rect(-40, 926, W + 80, 40), '#4a4a8c', sh(0, 922, 0, 962, '#c9a0a0', 0.6), orb(830, 940, 620, '#ffd08a', 0.8)); form(c, rect(-40, 966, W + 80, 200), '#141a4c', sh(0, 966, 0, 1040, '#060930', 0.6), orb(830, 1040, 420, '#a8706c', 0.7)); for (let i = 0; i < 9; i++) box(c, i * 236 + 30, 926, 4, 40, 'rgba(10,12,44,.6)');
};
function sS11(ctx, t, s) {
  standbild(ctx, 's8 s11 strasse', strasse11);
  const an = s2(lin(s.r('S.11') - 0.25, s.w('message') + 0.1, t)); const puls = 1 + 0.06 * Math.sin(t * 2.4);
  const [x, y, h] = DU11; halo(ctx, LICHT11[0], LICHT11[1], 640 * puls, '#ffc878', 0.6 * an);
  personF(ctx, x, y, h, { ...du, t, sit: 1, arms: 'phone', l: 0.7, r: 0.85, shade: 0.8, nod: 0.28 + 0.04 * Math.sin(t * 0.9), turn: 0.12 * Math.sin(t * 0.6) });
  form(ctx, (q) => q.ellipse(LICHT11[0], LICHT11[1] - 60, 210, 190, 0, 0, 7), null, orb(LICHT11[0], LICHT11[1] - 30, 240, '#ffe6a8', 0.62 * an));
  if (!traegt('blase')) blase(ctx, BLASE11.x, BLASE11.y + 5 * Math.sin(t * 1.3), BLASE11.w, { licht: 1.1, spitze: 'links', auf: bk(an, 1.1), t });
}
/** S.10 ⇒ S.11: alles Leuchten sammelt sich in deinen Händen */
const nachS11 = wird(null, (ctx, u, A, B, t, s) => { const [mx, my] = ort('S.11', [LICHT11[0], LICHT11[1] - 60], t, s); schrumpft(ctx, u, A, B, kreisum(960, 540, 1180), kreisum(mx, my, 46), { kB: 1.22, rand: '#ffd98e', breit: 9, aus: [0.72, 0.97], e: c3io(u) }); }, { lead: 0.45, dur: 0.95 });

// ══ S.12, S.13 · LEITBILD 4: die Blase groß wie ein Mond, die Kamera klein, der Weg verzweigt sich ══
const S12B = stage({ x: 0, h: 10, d: 9, yh: 640, f: 960 });
const MOND = { x: 960, y: 316, w: 1080 };
const AESTE12 = [[[0, -5], [0, 2], [-3, 8], [-12, 17], [-34, 34]], [[0, -5], [0, 2], [3, 8], [12, 17], [36, 34]], [[0, -5], [0, 4], [-1.6, 13], [-9, 30], [-24, 70]], [[0, -5], [0, 4], [1.6, 13], [9, 30], [26, 70]], [[0, -5], [0, 6], [0.4, 18], [1, 44], [0, 120]], [[-12, 17], [-15, 24], [-15, 44], [-20, 80]], [[12, 17], [15, 24], [15, 44], [21, 80]], [[0, -1], [-6, 1.5], [-15, 5], [-40, 9]], [[0, -1], [6, 1.5], [15, 5], [40, 9]]];
const ast12 = (i, w) => { const m = spline(AESTE12[i], 44); const L = []; const R = []; m.forEach(([x, z], k) => { const [p, q] = [m[Math.max(0, k - 1)], m[Math.min(m.length - 1, k + 1)]]; const l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1; const [nx, nz] = [-(q[1] - p[1]) / l, (q[0] - p[0]) / l]; L.push(S12B.pt(x + nx * w, 0, z + nz * w)); R.push(S12B.pt(x - nx * w, 0, z - nz * w)); }); return [L, R]; };
const nachtS12 = (c) => {
  legtHimmel(c, himmelS('s12', [[0, '#050822'], [0.35, '#0d1650'], [0.6, '#26307e'], [0.8, '#5a4e92'], [1, '#b5808c']], { yh: 640, lx: 960, stark: 0.6, breit: 760, hoch: 420, boden: 0.03 })); sterne(c, 9, 220, 600, 121);
  flaeche(c, 's12 land', -40, 640, W + 80, 480, (x, y) => 0.16 + 0.56 * Math.exp(-((Math.hypot(x - 960, (y - 780) * 2.6) / 760) ** 1.7)), [[0, '#070b2c'], [0.35, '#141c54'], [0.65, '#3a346c'], [0.9, '#8a5a74'], [1, '#e0a070']]);
  for (const [y, f, sd, a] of [[628, '#2a2f74', 1, 26], [648, '#1b2160', 2, 34]]) form(c, (q) => blob(q, Array.from({ length: 13 }, (_, i) => [-160 + i * 190, y - a * Math.abs(Math.sin(i * 1.9 + sd))]).concat([[2200, 720], [-200, 720]])), f, orb(960, y - 20, 620, '#f0a878', 0.75));
  for (let i = 0; i < AESTE12.length; i++) { const [L, R] = ast12(i, i < 5 ? 1.15 : 0.95); form(c, [...L, ...R.toReversed()], '#4a4688', sh(0, 640, 0, 1000, '#7a6cac', 0.5), orb(960, 760, 760, '#ffc48a', 0.95)); }
  // Dächer zwischen den Straßen, vom Licht der Blase getroffen
  const random = prng(1212); const frei = (x, z) => AESTE12.every((a) => spline(a, 30).every(([p, q]) => Math.hypot(p - x, (q - z) * 0.8) > 2.5 + z * 0.02)); const H12 = [];
  for (let z = 120; z > -1.5; z /= z > 10 ? 1.24 : 1.42) { const b = 1050 / S12B.k(z); for (let x = -b; x < b; x += 6.8 + z * 0.09) { const px = x + 2.4 * random(); if (frei(px, z)) H12.push([px, z, random()]); } if (z < 1.2) break; }
  for (const [x, z, v] of H12) { const [px, py] = S12B.pt(x, 0, z); const k = S12B.k(z); const n = px < 960 ? 1 : -1; haeuschen(c, px, py, (4.3 + 1.2 * v) * k, { farbe: mixHex('#141a4c', '#29296a', v), dach: '#0c103a', licht: '#ffb25c', nach: n, hoch: 0.62 + 0.3 * v, giebel: 0.42, stark: 0.95 * Math.exp(-(((px - 960) / 900) ** 2)), fenster: 1 }); }
};
const KAM12 = [262, 560, 150];
function sS12(ctx, t, s) {
  standbild(ctx, 's8 s12 nacht', nachtS12);
  // das Licht läuft in alle Straßen zugleich, keine ist markiert
  const lauf = c3io(lin(s.r('S.13') - 0.15, s.r('S.13') + 1.7, t));
  if (lauf > 0) for (let i = 0; i < AESTE12.length; i++) { const [L, R] = memo(`s8 ast12 ${i}`, () => ast12(i, 0.34)); const n = Math.max(2, Math.round(L.length * (i > 4 && i < 7 ? clamp(lauf * 2 - 1) : lauf))); if (lauf < 0.5 && i > 4 && i < 7) continue; blass(ctx, 0.85, (c) => form(c, [...L.slice(0, n), ...R.slice(0, n).toReversed()], '#ffc868', sh(0, 1080, 0, 760, '#fff0b8', 0.8))); halo(ctx, (L[n - 1][0] + R[n - 1][0]) / 2, (L[n - 1][1] + R[n - 1][1]) / 2, 60, P.g1, 0.7 * (1 - lauf)); }
  const atem = 1 + 0.012 * Math.sin(t * 1.5); halo(ctx, MOND.x, MOND.y + 40, 900 * atem, '#ffb860', 0.42); form(ctx, rect(-40, 640, W + 80, 460), null, orb(960, 660, 640, '#ffb86a', 0.2 + 0.03 * Math.sin(t * 1.5)));
  kamera(ctx, ...KAM12, { yaw: 58, pitch: 4, von: 14, tuch: 1, wind: 0.5, warm: 0.9, halter: { art: 'mast', nach: [-300, 420] }, t });
  if (!traegt('blase')) blase(ctx, MOND.x, MOND.y + 6 * Math.sin(t * 0.9), MOND.w * atem, { licht: 1.35, spitze: 'links', worte: ['Text', 'me', 'when', 'you', 'get', 'home'].map((w) => at(t, s.w(w) - 0.1, 0.18, s2)), t });
}
/** S.11 ⇒ S.12: das Licht steigt auf und ist der Mond */
const nachS12 = wird('blase', (ctx, u, A, B, t, s) => {
  schwenk(ctx, u, A, B, [0, -1], '#141d58'); const e = c3io(u); const a = [...ort('S.11', [BLASE11.x, BLASE11.y], t, s), BLASE11.w * ortK('S.11', t, s)]; const b = [...ort('S.12', [MOND.x, MOND.y], t, s), MOND.w * ortK('S.12', t, s)];
  blase(ctx, mix(a[0], b[0], e) + 90 * Math.sin(Math.PI * e), mix(a[1], b[1], e) - 40 * Math.sin(Math.PI * e), mix(a[2], b[2], e), { licht: mix(1.1, 1.35, e), spitze: 'links', worte: ['Text', 'me', 'when', 'you', 'get', 'home'].map((w) => Math.max(1 - lin(0.05, 0.4, u), at(t, s.w(w, 0) - 0.1, 0.18, s2))), t });
}, { lead: 0.55, dur: 0.95, an: 0.1, aus: 0.1 });

// ══ S.14, S.15 · jemand bleibt wach, und die Straße vor dem Fenster wird fünfzig Jahre älter ══
const FEN14 = [520, 70, 1180, 720]; const S14 = stage({ x: 0, h: 5.4, d: 10, yh: 330, f: 1150, cx: 1140 });
const WACH = { look: dress(['#6a5a94', '#ffd9a4', '#2c2350'], 'tan', { hair: '#2c1d22', jaw: 0.94 }), hair: 'bun' };
const EPOCHE = [ // Baumhöhe in m, Lampe, Dachfarbe, Hauston
  { baum: 1.7, art: 'topf', dach: 0, himmel: 0 }, { baum: 3.6, art: 'bogen', dach: 1, himmel: 0.33 }, { baum: 5.6, art: 'peitsche', dach: 2, himmel: 0.66 }, { baum: 7.6, art: 'bogen', dach: 3, himmel: 1 }];
const aussen14 = (i) => art(`s8 s14 aussen ${i}`, W, H, (c) => {
  const e = EPOCHE[i]; const w = e.himmel;
  legtHimmel(c, himmelS(`s14 ${i}`, [[0, '#070b30'], [0.35, mixHex('#141d60', '#33305f', w)], [0.6, mixHex('#2c3a90', '#7a4f7c', w)], [0.82, mixHex('#6a6ab0', '#d98a70', w)], [1, mixHex('#c9b0c0', '#ffd99a', w)]], { yh: 330, lx: 1140, stark: 0.7, breit: 620, hoch: 260, boden: 0.08 })); if (w < 0.7) sterne(c, 2, 100, 320, 40 + i);
  const farben = [['blau', 'pflaume', 'schiefer', 'petrol'], ['petrol', 'pflaume', 'backstein', 'blau'], ['backstein', 'petrol', 'pflaume', 'schiefer'], ['petrol', 'backstein', 'blau', 'pflaume']][i];
  [[610, 210, 1], [810, 200, 0], [1010, 190, 2], [1200, 200, 1], [1400, 210, 4], [1620, 230, 0]].forEach(([x, b, a], k) => haus(c, x, 470, b * (1 + 0.04 * i * ((k + i) % 2)), { art: (a + (k % 2 ? i : 0)) % 5, farbe: farben[k % 4], tag: 0.1 + 0.2 * w, warm: 0.9, stark: 0.8, lampe: x < 1140 ? 'r' : 'l', fenster: (f) => +((f + k + i) % 6 === 0) }));
  flaeche(c, `s14 boden ${i}`, 440, 466, 1340, 420, (x, y) => 0.18 + 0.5 * fall(x, y, 1140, 620, 480, 0.4) + 0.12 * w, [[0, '#0c1144'], [0.4, mixHex('#2c3578', '#5a4068', w)], [0.75, mixHex('#6a68a4', '#c98070', w)], [1, '#ffd9a0']]);
  form(c, rect(440, 470, 1340, 14), '#6a6aa4', sh(0, 466, 0, 482, '#ffdcb0', 0.6));
  for (const [x, z, n] of [[-3.1, 5.4, 1], [3.7, 7.5, -1]]) laterne(c, ...S14.pt(x, 0, z), 4.2 * S14.k(z), { art: e.art, nach: n, kegel: 0.7, teich: 0.7 });
  for (const [x, z, sd] of [[-5, 8.4, 2], [1.0, 8.8, 3], [5.6, 6.4, 4]]) { const [px, py] = S14.pt(x, 0, z); baumS(c, px, py, e.baum * (0.9 + 0.1 * (sd % 3)) * S14.k(z), { seed: sd + 20, farbe: mixHex('#26305e', '#4a3a5c', w), licht: mixHex('#8fa2d6', '#ffb98a', w), nach: x < 0 ? 1 : -1, stamm: '#141433' }); }
}, 1);
const zimmer14 = (c) => { const [x, y, w, h] = FEN14;
  c.save(); c.beginPath(); c.rect(-60, -60, W + 120, H + 120); c.rect(x, y, w, h); c.clip('evenodd');
  flaeche(c, 's14 zimmer', -60, -60, W + 120, H + 120, (px, py) => 0.1 + 0.7 * fall(px, py, 260, 430, 460, 1.1) + 0.24 * fall(px, py, 1200, 860, 760, 0.35), [[0, '#110d2a'], [0.3, '#2a1f46'], [0.55, '#5f4060'], [0.8, '#c07f68'], [1, '#ffd890']]);
  form(c, rect(x - 46, y - 46, w + 92, h + 92), '#7a5068', sh(x - 50, 0, x + 40, 0, '#ffd9a4', 0.75), sh(x + w + 46, 0, x + w - 60, 0, '#2a1a40', 0.7)); c.restore();
  for (const [a, b, l, m] of [[x + w * 0.5 - 9, y, 18, h], [x, y + 226, w, 15]]) form(c, rect(a, b, l, m), '#7a5068', sh(a, b, a + Math.min(l, 30), b + Math.min(m, 20), '#ffd9a4', 0.6));
  // Fensterbank mit Polster
  form(c, rect(x - 90, y + h + 30, w + 180, 36), '#b0787c', sh(0, y + h + 26, 0, y + h + 60, '#ffe6bc', 0.85)); form(c, rect(x - 60, y + h + 66, w + 120, 300), '#3a2648', sh(0, y + h + 66, 0, y + h + 130, '#160f2c', 0.8)); for (let i = 0; i < 5; i++) form(c, rect(x - 20 + i * 250, y + h + 96, 216, 220), '#4a3054', sh(x - 20 + i * 250, 0, x + 40 + i * 250, 0, '#8a5a70', 0.4));
  // Stehlampe links
  form(c, rect(254, 470, 12, 620), '#2a1a34', sh(268, 0, 256, 0, '#ffcf8a', 0.5)); form(c, [[176, 480], [344, 480], [310, 300], [210, 300]], '#ffd080', sh(0, 290, 0, 500, '#fff2c0', 0.9)); 
};
const nickt14 = (t, s) => { const wach = s.w('stays awake') - 0.1; const senkt = s2(lin(s.r('S.14') + 0.9, wach, t)); const ruck = bk(lin(wach, wach + 0.28, t), 2); const wieder = s2(lin(wach + 1.1, wach + 2.2, t)) * 0.45 * (1 - s2(lin(s.w('reply') - 0.1, s.w('reply') + 0.2, t))); return 0.75 * senkt * (1 - ruck) - 0.12 * clamp(ruck) + wieder; };
function sS14(ctx, t, s) {
  const [x, y, w, h] = FEN14; const alt = lin(s.r('S.15') + 0.05, s.w('fifty') + 0.55, t) * 3; const k = Math.min(2, Math.floor(alt)); const v = alt - k; 
  drin(ctx, rect(x - 2, y - 2, w + 4, h + 4), (c) => { c.drawImage(aussen14(k), 0, 0); if (v > 0) { const kant = mix(y + h + 60, y - 60, c3io(v)); drin(c, rect(x - 4, kant, w + 8, H), (q) => q.drawImage(aussen14(k + 1), 0, 0)); form(c, rect(x - 4, kant - 70, w + 8, 140), null, sh(0, kant, 0, kant - 70, '#ffd9a0', 0.55 * Math.sin(Math.PI * v)), sh(0, kant, 0, kant + 70, '#ffd9a0', 0.55 * Math.sin(Math.PI * v))); }
    const an = at(t, s.w('fifty') - 0.1, 0.35, s2); if (an > 0) bodenbild(c, S14, kreide('50 YEARS', 300, { farbe: '#fff2cf', art: 'farbe', font: 'sans', weight: 800, sp: 14 }).picture, [-3.4, 3.4], [-0.2, 3.1], { a: an });
  });
  standbild(ctx, 's8 s14 zimmer', zimmer14);
  // sie sitzt auf der Fensterbank, die Decke um die Schultern
  const [px, py, ph] = [1350, 1008, 760]; const nod = nickt14(t, s);
  personS(ctx, px, py, ph, { ...WACH, flip: true, t, sit: 1, arms: 'down', nod, bow: 0.1 + 0.12 * Math.max(0, nod), l: 0.35, r: 0.8, shade: 0.8 });
  { const atm = 5 * Math.sin(t * 1.4); const n = 26 * Math.max(0, nod); form(ctx, (q) => blob(q, [[1300 - n, 588 + n * 0.4], [1368 - n, 566 + n * 0.3], [1440, 604 + atm], [1476, 720], [1490, 846], [1350, 850], [1262, 838], [1248, 742], [1262, 650 + n * 0.5]]), '#c9785a', sh(1230, 600, 1380, 760, '#ffe0a8', 0.8), sh(1510, 860, 1400, 700, '#5a2a44', 0.85)); for (let i = 0; i < 5; i++) strich(ctx, spline([[1290 + i * 40 - n * 0.6, 606 + 6 * i], [1276 + i * 46, 730], [1284 + i * 48, 846]], 14), i % 2 ? 'rgba(255,226,170,.55)' : 'rgba(90,40,60,.45)', 7); }
  // das Telefon liegt daneben und wartet
  const wart = 0.6 + 0.4 * Math.sin(t * 2.6) ** 2; halo(ctx, 990, 800, 230, '#ffd08a', 0.65 * wart); form(ctx, [[900, 806], [1060, 806], [1078, 826], [886, 826]], '#1c2050', sh(0, 804, 0, 826, '#fff0c0', 0.9));
  if (!traegt('blase')) blase(ctx, 960, 664 + 5 * Math.sin(t * 1.5), 290, { tippt: 0, licht: 0.9, spitze: 'unten', auf: 1, t, hoch: 0.46 });
}
/** S.13 ⇒ S.14: eine Straße führt zu einem Fenster */
const nachS14 = wird(null, (ctx, u, A, B, t, s) => { const [mx, my] = ort('S.12', S12B.pt(-20, 1.5, 80), t, s); const [bw, bh] = [15, 9.5]; oeffnet(ctx, u, A, B, [[mx - bw, my - bh], [mx + bw, my - bh], [mx + bw, my + bh], [mx - bw, my + bh]], VOLL, { mb: [960, 540], kb: 0.0168, kA: 12, misch: [0, 0.14], ton: '#ffd98e', rand: '#ffe0a0', breit: 2.5, e: mix(s2(u), c3io(u), 0.35) }); }, { lead: 0.55, dur: 1.2 });

// ══ S.16 · der Heimweg ohne Angst ══
const S16 = stage({ x: 0, h: 1.75, d: 6, yh: 500, f: 1060, cx: 900 });
const FEN16 = [1546, 262, 250, 300];
const abend16 = (c) => {
  legtHimmel(c, himmelS('s16', ABEND, { yh: 500, lx: 560, stark: 1.0, breit: 760, hoch: 330, boden: 0.1 })); wolken(c, 161, { y0: 60, y1: 440, n: 12, licht: '#ffd09a', dunkel: '#6a4a80', a: 0.65 }); form(c, (q) => q.arc(560, 452, 74, 0, 7), '#fff0c0'); halo(c, 560, 452, 520, '#ffd890', 0.75);
  strassenzug(c, S16, { seite: -1, x: 7, seed: 12, hoehe: 0.8, von: 4, bis: 80, warm: [60, 1], licht: (h, f) => +((h * 3 + f) % 6 === 0), tuer: (h) => +(h % 2 === 0), ton: ['backstein', 'pflaume', 'petrol'] });
  strassenzug(c, S16, { seite: 1, x: 7, seed: 5, hoehe: 0.8, von: 3, bis: 80, warm: [30, 1], licht: (h, f) => +((h * 5 + f) % 7 === 0), tuer: (h) => +(h % 2 === 1), ton: ['pflaume', 'backstein', 'schiefer'] });
  flaeche(c, 's16 boden', -140, 496, W + 280, 640, (x, y) => { const d = (y - 496) / 560; return 0.26 + 0.6 * Math.exp(-((Math.abs(x - 560 - 260 * d) / (180 + 760 * d)) ** 1.7)) * (1 - 0.35 * d) + 0.05 * Math.sin(x * 0.01 + y * 0.03); }, [[0, '#2a2050'], [0.3, '#5f406c'], [0.55, '#b06a6c'], [0.8, '#f2a868'], [1, '#ffe6ae']]);
  for (const side of [-1, 1]) form(c, [S16.pt(side * 4.3, 0, 80), S16.pt(side * 4.6, 0, 80), S16.pt(side * 4.6, 0, -4.6), S16.pt(side * 4.3, 0, -4.6)], '#8a6078', sh(500, 500, 900 + side * 800, 900, '#ffe0a8', 0.85));
  for (let i = 0; i < 15; i++) { const z = -4.2 + i * 1.9 * (1 + i * 0.1); form(c, [S16.pt(-0.09, 0, z), S16.pt(0.09, 0, z), S16.pt(0.09, 0, z + 1.2), S16.pt(-0.09, 0, z + 1.2)], '#fff4d0'); }
  for (const [x, z, sd] of [[-5.3, 26, 1], [5.3, 20, 2], [-5.4, 13.5, 3], [5.4, 10.5, 4]]) { const [px, py] = S16.pt(x, 0, z); baumS(c, px, py, 6.2 * S16.k(z), { seed: sd + 60, farbe: '#5a3a56', licht: '#ffb878', nach: px < 560 ? 1 : -1, stamm: '#2a1a3a' }); }
  // das Haus vorn rechts mit dem Fenster
  form(c, rect(1430, -60, 560, 1040), '#7a4a5e', sh(1420, 500, 1700, 400, '#ffc48a', 0.85), sh(1960, 900, 1700, 500, '#2c1a44', 0.85)); fugen(c, 1430, -60, 560, 1040, 62, 30, 'rgba(50,24,54,.24)', 3); form(c, rect(1414, -60, 30, 1040), '#e0a07c', sh(1410, 0, 1444, 0, '#fff0c4', 0.8)); form(c, rect(1414, 940, 600, 60), '#5a3a5a', sh(0, 936, 0, 980, '#ffcf98', 0.7));
  const [x, y, w, h] = FEN16; form(c, rect(x - 26, y - 26, w + 52, h + 52), '#f0c090', sh(x - 26, 0, x + 60, 0, '#fff4d4', 0.8), sh(x + w, y + h, x + 60, y + 60, '#a8604a', 0.7)); form(c, rect(x, y, w, h), '#ffd280', orb(x + w / 2, y + h * 0.4, 260, '#fff4c6', 0.95)); form(c, rect(x - 40, y + h + 22, w + 80, 22), '#c9845f', sh(0, y + h + 18, 0, y + h + 44, '#fff0c4', 0.8));
};
const springt16 = (t, s) => { const a = s.w('glad') - 0.12; return [Math.max(0, Math.sin(clamp((t - a) / 0.55) * Math.PI)), Math.max(0, Math.sin(clamp((t - a - 0.62) / 0.5) * Math.PI)) * 0.6, at(t, a, 0.3, s2)]; };
function sS16(ctx, t, s) {
  standbild(ctx, 's8 s16 abend', abend16);
  { const [x, y, w, h] = FEN16; const [j1, j2, hoch] = springt16(t, s); drin(ctx, rect(x, y, w, h), (c) => { const [px, py, ph] = [x + w * 0.52, y + h + 138 - 46 * (j1 + j2), 368]; const look = dress(['#6a3d5c', '#ffdf9c', '#3a1f3e'], 'tan', { hair: '#2c1a28' }); personF(c, px, py, ph, { look, hair: 'bun', t, sit: 0, arms: 'none', l: 0.5, r: 0.5, shade: 0.5, turn: -0.5, nod: 0.1 * (1 - hoch) }); scaled(c, px, py, ph / 1000, (q) => { for (const side of [-1, 1]) arm(q, look, [side * 96, -762], [side * mix(150, 176, hoch), mix(-610, -900, hoch)], [side * mix(120, 150, hoch) + 16 * hoch * Math.sin(t * 13 + side), mix(-470, -1060, hoch)], { seite: side, l: 0.6 }); }); }); for (const [a, b, l, m] of [[x + w / 2 - 6, y, 12, h], [x, y + h * 0.46, w, 11]]) form(ctx, rect(a, b, l, m), '#e0a07c'); }
  // eine alte Kamera, das Tuch ist verblichen, eine Taube wohnt darauf
  kamera(ctx, 250, 300, 230, { yaw: 48, pitch: 12, von: 16, tuch: 1, wind: 0.5, warm: 1, halter: { art: 'mast', nach: [-420, 420] }, t }); taube(ctx, 236, 262, 78, { nach: 1, nick: osc(t, 0.7), hell: 0.95 });
  // sie balanciert auf der Mittellinie
  const seit = t - s.r('S.16') + 1.2; const z = -2.55 + 0.24 * seit; const [x, y] = S16.pt(0, 0, z); const h = 1.72 * S16.k(z); const ph = (0.24 * seit) / (STRIDE * 1.72) * 1.0; const wank = 0.075 * Math.sin(seit * 2.1) + 0.03 * Math.sin(seit * 4.7);
  const fig = (c, look) => { c.save(); c.rotate(wank); personF(c, 0, 0, 1000, { look, hair: WHO.home.hair, t, back: 1, ph: ph * 1.8, amp: 0.55, arms: 'none', l: 1, r: 0.3, shade: 0.6, turn: -0.2 + 0.3 * Math.sin(seit * 0.8), wind: 0.3 }); for (const side of [-1, 1]) arm(c, look, [side * 96, -768], [side * 236, -742 + side * 110 * Math.sin(seit * 2.1 + 0.5)], [side * 372, -770 + side * 170 * Math.sin(seit * 2.1 + 0.5)], { seite: side, l: side < 0 ? 1 : 0.4, dick: [50, 44, 34] }); c.restore(); };
  // ihr Schatten läuft neben ihr her, so groß wie sie
  wurf(ctx, x, y, h, [0.98 * h, 0.05 * h], (c) => fig(c, flatLook('#4a2a50')), 0.66);
  form(ctx, (q) => q.ellipse(x + 10, y + 1, 0.1 * h, 0.016 * h, 0, 0, 7), 'rgba(60,30,60,.6)');
  halo(ctx, x, y - 0.55 * h, 0.8 * h, '#ffcf80', 0.32); scaled(ctx, x, y, h / 1000, (c) => fig(c, WHO.home.look));
  // Blätter treiben durch die Luft
  for (let i = 0; i < 16; i++) { const rn = prng(i + 616); const u = (rn() + (t - s.a) * (0.05 + 0.03 * rn())) % 1; form(ctx, (q) => q.ellipse(-60 + 2100 * u, 300 + 560 * rn() + 50 * Math.sin(t * 1.4 + i), 9, 4, t * (1 + rn()) + i, 0, 7), rgba(i % 2 ? '#ffcf80' : '#d9705a', 0.85)); }
}
/** S.15 ⇒ S.16: die Kronen wachsen vor das Fenster und geben die Straße frei */
const nachS16 = wird(null, (ctx, u, A, B) => {
  const [zu, auf] = [1 - (1 - lin(0, 0.5, u)) ** 1.2 * (1 - lin(0, 0.5, u) ** 2), lin(0.5, 1, u) ** 1.5 * (2 - lin(0.5, 1, u))]; const krone = memo('s8 krone16', () => { const [p, c] = canvasS(1500, 1500); baumS(c, 750, 2150, 2200, { seed: 77, farbe: '#4a2f52', licht: '#ff9f68', nach: 1 }); return p; });
  const halb = u < 0.5; const neu = s2(lin(0.36, 0.56, u)); if (neu < 1) legt(ctx, A, [1110, 430], [mix(1110, 960, zu), 430], mix(1, 1.25, zu)); if (neu > 0) legt(ctx, B, [900, 500], [900, 500], mix(1.18, 1, auf), neu);
  const weg = halb ? 1 - zu : auf; const k = mix(1, 1.35, u);
  for (const [side, dy, g, d] of [[-1, 160, 1.25, 0], [1, 60, 1.3, 0.04], [-1, 700, 1.15, 0.05], [1, 740, 1.2, 0]]) { const x = 960 + side * (900 + 1400 * clamp(weg + d * weg)); ctx.save(); ctx.translate(x, dy + 60); ctx.scale(-side * g * k, g * k); ctx.drawImage(krone, -750, -750); ctx.restore(); }
}, { lead: 0.55, dur: 1.15 });

// ══ S.17 · home is the problem: die Hilfe ist schon unterwegs ══
const TUER17 = [1250, 836, 560]; const BLASE17 = { x: 560, y: 300, w: 800 };
const haus17 = (c) => {
  legtHimmel(c, himmelS('s17', [[0, '#080d34'], [0.35, '#1c2462'], [0.6, '#4a3f80'], [0.8, '#a0607c'], [1, '#f2a878']], { yh: 720, lx: 200, stark: 0.72, breit: 900, hoch: 380, boden: 0.08 })); sterne(c, 5, 110, 460, 171);
  for (const [x, w, a, f] of [[90, 330, 1, 'pflaume'], [420, 260, 0, 'blau'], [690, 230, 2, 'schiefer']]) haus(c, x, 726, w, { art: a, farbe: f, tag: 0.12, stark: 0.8, warm: 0.9, lampe: 'l', fenster: () => 0 });
  form(c, rect(850, -60, 1130, 900), '#2f2c66', sh(830, 700, 1240, 420, '#a8708c', 0.6), sh(1980, 100, 1500, 500, '#0b0e36', 0.85)); for (let y = -40; y < 830; y += 46) box(c, 850, y, 1130, 5, 'rgba(8,8,36,.45)'); form(c, rect(826, -60, 44, 900), '#5a4c8c', sh(822, 0, 872, 0, '#ffb98c', 0.75));
  for (const x of [916, 1600]) { form(c, rect(x - 16, 200, 272, 372), '#5a5090', sh(x - 16, 0, x + 60, 0, '#d9a0a0', 0.6)); form(c, rect(x, 216, 240, 340), '#0f1240', sh(x, 216, x + 200, 500, '#3a3f86', 0.6)); box(c, x + 114, 216, 12, 340, '#5a5090'); box(c, x, 376, 240, 11, '#5a5090'); }
  flaeche(c, 's17 boden', -40, 720, W + 80, 420, (x, y) => (y < 832 && x > 850 ? 0.1 : 0.18) + 0.5 * fall(x, y, 1250, 880, 560, 0.42) + 0.1 * ((y - 720) / 380), [[0, '#0b1040'], [0.35, '#2a2c68'], [0.65, '#6a4c7c'], [0.88, '#d08c70'], [1, '#ffe0a0']]); form(c, rect(850, 700, 1130, 134), '#2f2c66', sh(830, 760, 1240, 700, '#a8708c', 0.6), sh(1980, 700, 1500, 760, '#0b0e36', 0.85)); form(c, rect(826, 824, 1180, 20), '#6a5c94', sh(0, 820, 0, 840, '#ffd9a8', 0.6));
};
const WEGE17 = [[[-60, 850], [330, 862], [700, 880], [1000, 868], [1168, 862]], [[200, 1130], [520, 1010], [860, 950], [1080, 896], [1214, 868]], [[1980, 900], [1760, 914], [1560, 896], [1420, 874], [1336, 862]], [[1760, 1130], [1620, 1010], [1460, 940], [1350, 892], [1290, 868]]];
const WORTE17 = ['home', 'is', 'the', 'problem'];
function sS17(ctx, t, s) {
  standbild(ctx, 's8 s17 haus', haus17);
  const text = 'home is the problem'; const [ta, tb] = [s.w('home is') - 0.05, s.w('problem') + 0.25]; const n = Math.floor(lin(ta, tb, t) * (text.length + 0.99)); const da = s.w('problem') - 0.25; void WORTE17;
  const hell = at(t, s.w('already') + 0.2, 0.5, s2); 
  WEGE17.forEach((w, i) => { const u = c3io(lin(da + 0.12 * i, da + 1.7 + 0.1 * i, t)); if (u <= 0) return; const line = memo(`s8 weg17 ${i}`, () => spline(w, 80)); const m = Math.max(2, Math.round(81 * u)); const l = line.slice(0, m); goldband(ctx, l, l.map(([, y], k) => mix(9, 30, clamp((y - 850) / 260)) + 2.5 * Math.sin(k * 0.2 - t * 6)), { t }); halo(ctx, ...l[m - 1], 110, P.g1, 0.75); });
  const [x, y, h] = TUER17; if (hell > 0) halo(ctx, x, y - 0.8 * h, 520, '#ffd890', 0.75 * hell);
  haustuer(ctx, x, y, h, { licht: 0.04 + 0.96 * hell, tag: 0.25 + 0.2 * hell, stufen: 1, t }); if (hell > 0) form(ctx, [[x - 160, y + 20], [x + 160, y + 20], [x + 330, 1100], [x - 330, 1100]], null, sh(x, y, x, 1100, '#ffe0a0', 0.5 * hell));
  if (!traegt('blase')) blase(ctx, BLASE17.x, BLASE17.y + 5 * Math.sin(t * 1.2), BLASE17.w, { text: 'home is\nthe problem', zeichen: n, zeiger: n < 19, tippt: 1 - s2(lin(ta - 0.35, ta - 0.1, t)), licht: 1, spitze: 'rechts', t, hoch: 0.42 });
}
/** S.16 ⇒ S.17: die Kamera zieht weiter, eine Blase zieht mit zum nächsten Haus */
const nachS17 = wird('blase', (ctx, u, A, B, t, s) => {
  schwenk(ctx, u, A, B, [1, 0], '#5b3f74'); const e = c3io(u); const [bx, by] = ort('S.17', [BLASE17.x, BLASE17.y + 5 * Math.sin(t * 1.2)], t, s); const [fx, fy] = ort('S.16', [FEN16[0] + 120, FEN16[1] + 120], t, s); const auf = bk(lin(0, 0.3, u), 1.2);
  blase(ctx, mix(fx, bx, e), mix(fy, by, e) - 60 * Math.sin(Math.PI * e), mix(260, BLASE17.w * ortK('S.17', t, s), e), { text: 'home is\nthe problem', zeichen: 0, tippt: 1, licht: 1, spitze: 'rechts', auf, t, hoch: 0.42 });
}, { lead: 0.5, dur: 1.05, an: 0.03, aus: 0.1 });

// ══ S.18, S.19 · du kannst fragen, was los ist, und beim siebten Mal noch abheben ══
const TEL18 = [1070, 540, 960];
const raum18 = (c) => { c.save(); c.filter = 'blur(12px)'; legtHimmel(c, himmelS('s18', [[0, '#0b0d30'], [0.35, '#241f58'], [0.6, '#5a3f78'], [0.82, '#b86f78'], [1, '#ffc48c']], { yh: 760, lx: 1500, stark: 0.75, breit: 760, hoch: 480, boden: 0.1 })); for (const [x, y, r0] of [[240, 330, 60], [470, 610, 34], [1610, 270, 74], [1790, 620, 46]]) { halo(c, x, y, r0 * 3, P.amber, 0.7); form(c, (q) => q.arc(x, y, r0, 0, 7), '#ffd08a'); } form(c, rect(-60, 830, 2100, 320), '#2a2250', sh(1500, 820, 900, 1080, '#c9806c', 0.7)); c.restore(); };
const chat18 = (q, x, y, w, h, text, size, farben, u, nach = -1, punkte = null, t = 0) => { if (u <= 0) return; q.save(); q.translate(x + (nach < 0 ? -w / 2 : w / 2), y + h / 2); q.scale(u, u); q.translate(-(x + (nach < 0 ? -w / 2 : w / 2)), -(y + h / 2)); form(q, (c) => { c.roundRect(x - w / 2, y - h / 2, w, h, 32); }, farben[0], sh(x - w / 2, y - h, x + w / 3, y + h / 2, farben[1], 0.8)); form(q, [[x + nach * (w / 2 - 34), y + h / 2 - 8], [x + nach * (w / 2 - 4), y + h / 2 + 22], [x + nach * (w / 2 - 74), y + h / 2 - 8]], farben[0]); if (punkte) for (let i = 0; i < 3; i++) form(q, (c) => c.arc(x - 34 + i * 34, y - 9 * Math.max(0, Math.sin(t * 7 - i * 0.9)), 11, 0, 7), farben[2]); else text.split('\n').forEach((l, i, a) => type(q, l, x, y + size * 0.34 + (i - (a.length - 1) / 2) * size * 1.16, { size, font: 'sans', weight: 600, align: 'center', color: farben[2] })); q.restore(); };
const KNOPF18 = [0, 226, 80];
const ruf19 = (t, s) => c3io(lin(s.r('S.19') - 0.25, s.r('S.19') + 0.3, t));
const schirm18 = (q, t, s) => {
  drin(q, (c) => c.roundRect(-182, -398, 364, 796, 34), (c) => {
    flaeche(c, 's18 schirm', -190, -406, 380, 812, (x, y) => 0.3 + 0.55 * fall(x, y, 0, -320, 420, 1) + 0.1 * (y / 800), [[0, '#101244'], [0.45, '#2c2a6c'], [0.75, '#7a4f7c'], [1, '#f0b080']]);
    const ruf = ruf19(t, s); if (ruf < 1) { c.save(); c.translate(0, -820 * ruf);
    form(c, (z) => { z.moveTo(-90, -236); z.arc(44, -236, 134, Math.PI, 0); z.closePath(); }, '#ffdf98', sh(0, -380, 0, -236, '#fff6d4', 0.8)); for (let i = 1; i < 6; i++) { const a = Math.PI + (i * Math.PI) / 6; strich(c, [[44, -236], [44 + 134 * Math.cos(a), -236 + 134 * Math.sin(a)]], '#a8704c', 6); } form(c, (z) => { z.moveTo(4, -236); z.arc(44, -236, 40, Math.PI, 0); z.closePath(); }, '#a8704c'); // das Oberlicht spiegelt sich
    chat18(c, 44, 136, 254, 92, 'home is the\nproblem', 35, ['#ffd58a', '#fff2c4', '#4a2430'], 1, -1);
    const was = s.w("What's going", 0) - 0.12; chat18(c, 4, 242, 330, 74, "What's going on?", 37, ['#f4ecd8', '#ffffff', '#2a2450'], bk(lin(was, was + 0.35, t), 1.2), 1);
    chat18(c, -78, 340, 176, 62, '', 30, ['#ffd58a', '#fff2c4', '#8a5a3c'], bk(lin(was + 0.72, was + 1.02, t), 1.4), -1, true, t);
    c.restore(); }
    if (ruf > 0) { c.save(); c.translate(0, 820 * (1 - ruf)); const kl = 1 + 0.05 * Math.sin(t * 16) * (Math.sin(t * 3.4) > -0.2 ? 1 : 0); for (let k = 0; k < 3; k++) { const u = (t * 0.7 + k / 3) % 1; strich(c, circlePts(56, -250, 90 + 90 * u, 40), rgba('#ffd98e', 0.7 * (1 - u)), 6); } c.save(); c.translate(56, -250); c.scale(kl, kl); perle(c, 0, 0, 92, 7, 0.0001, t, 6); c.restore(); if (!traegt('knopf')) knopf18(c, ...KNOPF18, t); c.restore(); }
  });
};
const knopf18 = (c, x, y, r0, t) => { halo(c, x, y, r0 * 2.1, P.g1, 0.6 + 0.2 * Math.sin(t * 6)); form(c, (z) => z.arc(x, y, r0, 0, 7), '#eab04a', sh(x - r0, y - r0, x + r0 * 0.4, y + r0 * 0.4, '#fff4c4', 0.9)); hoererG(c, x, y + 6, r0 * 1.2, 0.3, t, ['#5a2f34', '#a8624c', '#33172a']); };
const DAUMEN = { pose: POSE.point, side: 'right', yaw: 160, roll: -42, pitch: 10, look: WHO.du.look, l: 0.75, r: 0.3, top: 0.7, shade: 0.8, t: null };
const wo18 = memoOrt(); // Schirmmitte und Achsen des Telefons im Bild
function memoOrt() { let m = null; return () => { if (!m) { const [, c] = canvasS(8, 8); handMitTelefon(c, ...TEL18, (q) => { const v = q.getTransform(); m = v; }, { roll: -86, t: null, elbow: [1250, 1500] }); } return (x, y) => [m.a * x + m.c * y + m.e, m.b * x + m.d * y + m.f]; }; }
function sS18(ctx, t, s) {
  standbild(ctx, 's8 s18 raum', raum18);
  halo(ctx, 960, 480, 760, '#ffc88a', 0.35);
  const ruf = ruf19(t, s); const vib = ruf > 0.9 ? 3 * Math.sin(t * 70) * (Math.sin(t * 3.4) > -0.2 ? 1 : 0) : 0;
  ctx.save(); ctx.translate(vib, 6 * Math.sin(t * 1.2)); handMitTelefon(ctx, ...TEL18, (q) => schirm18(q, t, s), { roll: -86, t: null, elbow: [1250, 1500], l: 0.5, r: 0.6, top: 0.5 }); ctx.restore();
  // der Zeigefinger der anderen Hand ist schon da
  const da = c3o(lin(s.w('pick up') - 0.35, s.w('pick up') + 0.45, t)); const druck = s2(lin(s.r('S.20') - 0.6, s.r('S.20') - 0.38, t)); if (da > 0) { const [kx, ky] = wo18()(KNOPF18[0] + 16, KNOPF18[1] + 20); const p = art('s8 s18 finger', 1300, 1300, (c) => hand(c, ...aim([200, 200], 'index', 620, DAUMEN), 620, { ...DAUMEN, elbow: [1200, 1500] }), 1); ctx.drawImage(p, kx + mix(520, 34 * (1 - druck), da) - 200, ky + mix(560, 40 * (1 - druck) + 5 * Math.sin(t * 3), da) - 200); }
}
/** S.17 ⇒ S.18: hinein in das Oberlicht, es spiegelt sich auf deinem Schirm */
const nachS18 = wird(null, (ctx, u, A, B, t, s) => {
  const [x, y, h] = TUER17; const [fx, fy] = ort('S.17', [x, y - 1.056 * h], t, s); const w0 = 0.472 * h * ortK('S.17', t, s); const m = wo18(); const [zx, zy] = ort('S.18', m(44, -236), t, s); const w1 = Math.hypot(m(134, 0)[0] - m(-134, 0)[0], m(134, 0)[1] - m(-134, 0)[1]) * ortK('S.18', t, s); const schief = Math.atan2(m(134, 0)[1] - m(-134, 0)[1], m(134, 0)[0] - m(-134, 0)[0]);
  const [e1, e2] = [c3io(lin(0, 0.5, u)), c3io(lin(0.5, 1, u))]; const G = 3300; const w = u < 0.5 ? w0 * (G / w0) ** e1 : G * (w1 / G) ** e2; const c = u < 0.5 ? [mix(fx, 960, e1), mix(fy, 1240, e1)] : [mix(960, zx, e2), mix(1240, zy, e2)];
  const rot = schief * s2(lin(0.5, 0.74, u)); const a = u < 0.5 ? s2(lin(0.12, 0.4, u)) : 1 - s2(lin(0.72, 0.97, u));
  ctx.save(); ctx.translate(...c); ctx.rotate(u < 0.5 ? 0 : rot - schief); ctx.translate(-c[0], -c[1]); if (u < 0.5) legt(ctx, A, [fx, fy], c, w / w0); else legt(ctx, B, [zx, zy], c, w / w1); ctx.restore();
  ctx.save(); ctx.translate(...c); ctx.rotate(rot); blass(ctx, a, (q) => { form(q, (z) => { z.moveTo(-w / 2, 0); z.arc(0, 0, w / 2, Math.PI, 0); z.closePath(); }, '#ffdf98', orb(0, 0, w * 0.5, '#fff6d4', 0.9)); for (let i = 1; i < 6; i++) { const b = Math.PI + (i * Math.PI) / 6; strich(q, [[0, 0], [(w / 2) * Math.cos(b), (w / 2) * Math.sin(b)]], '#a8704c', w * 0.02); } form(q, (z) => { z.moveTo(-0.15 * w, 0); z.arc(0, 0, 0.15 * w, Math.PI, 0); z.closePath(); }, '#a8704c'); }); ctx.restore();
}, { lead: 0.5, dur: 1.05 });

// ══ S.20 · überall wird abgehoben, und die Dächer bleiben zu ══
const DAECHER20 = (() => { const rn = prng(2020); const out = []; for (let row = 0; row < 9; row++) for (let i = 0; i < 15; i++) { const x = -40 + i * 143 + (row % 2) * 34 + 34 * rn(); const y = 14 + row * 132 + 26 * rn(); if (row % 3 === 2 && false) continue; out.push({ x, y, w: 84 + 26 * rn(), h: 62 + 18 * rn(), d: rn() > 0.5, f: rn(), i: out.length, an: rn() > 0.3 }); } return out; })();
const MITTE20 = DAECHER20.reduce((b, d) => (Math.hypot(d.x - 960, d.y - 500) < Math.hypot(b.x - 960, b.y - 500) ? d : b)); MITTE20.an = true;
const nacht20 = () => art('s8 s20 nacht', W + 200, H + 200, (c) => { c.translate(100, 100);
  flaeche(c, 's20 boden', -100, -100, W + 200, H + 200, (x, y) => 0.18 + 0.3 * fall(x, y, 960, 500, 900, 0.8) + 0.05 * Math.sin(x * 0.01 + y * 0.006), [[0, '#070b2c'], [0.4, '#141c56'], [0.75, '#2e3a88'], [1, '#6a78c4']]);
  for (let row = 0; row < 9; row++) if (row % 2) form(c, rect(-120, 20 + row * 132 + 56, W + 240, 24), '#27307a', sh(0, 20 + row * 132 + 54, 0, 20 + row * 132 + 80, '#5a68b8', 0.5)); for (const x of [318, 890, 1460]) form(c, rect(x + 26, -120, 22, H + 240), '#27307a', sh(x + 24, 0, x + 50, 0, '#5a68b8', 0.5));
  const rn = prng(77); for (let i = 0; i < 90; i++) { const [x, y] = [W * rn(), H * rn()]; form(c, (q) => q.arc(x, y, 9 + 9 * rn(), 0, 7), '#1c3a5e', sh(x - 14, y - 14, x + 8, y + 8, '#5f8fae', 0.6)); }
  for (const d of DAECHER20) { const { x, y, w, h } = d; const f = ['#4a3f86', '#3a4a9c', '#5a3f72', '#2f5a86'][Math.floor(d.f * 4)]; form(c, rect(x - w / 2 + 9, y - h / 2 + 12, w, h), 'rgba(3,5,24,.6)'); const r0 = h * 0.42; const [a, b] = [x - w / 2 + r0, x + w / 2 - r0]; const [o, u, l, r1] = [y - h / 2, y + h / 2, x - w / 2, x + w / 2]; form(c, [[l, o], [r1, o], [b, y], [a, y]], f, sh(0, o, 0, y, '#a9b6ff', 0.7)); form(c, [[l, u], [r1, u], [b, y], [a, y]], mixHex(f, '#070b2c', 0.5), sh(0, u, 0, y, '#0a0f3a', 0.6)); form(c, [[l, o], [a, y], [l, u]], mixHex(f, '#a9b6ff', 0.15), sh(l, 0, a, 0, '#c9d2ff', 0.5)); form(c, [[r1, o], [b, y], [r1, u]], mixHex(f, '#070b2c', 0.35)); form(c, rect(x + w * 0.18, y - h * 0.32, 11, 13), '#1a1c4c', sh(x + w * 0.18, 0, x + w * 0.28, 0, '#c9d2ff', 0.6)); }
}, 2);
const zoom20 = (t, s) => 1 + 2.3 * (1 - c3io(lin(s.r('S.20') - 0.3, s.w('everybody') + 0.9, t)));
const PUNKT20 = (d) => [d.x + d.w / 2 + 20, d.y + 12];
function sS20(ctx, t, s) {
  const k = zoom20(t, s); ctx.save(); const [mx, my] = PUNKT20(MITTE20); ctx.translate(960, 500); ctx.scale(k, k); ctx.translate(-mix(960, mx, clamp((k - 1) / 1.2)), -mix(500, my, clamp((k - 1) / 1.2)));
  ctx.drawImage(nacht20(), -100, -100, W + 200, H + 200);
  const ab = s.w('picks up') - 0.25; const alle = s.w('everybody') - 0.35; const lausch = s2(lin(s.w('without ever') - 0.2, s.w('without ever') + 0.5, t));
  for (const d of DAECHER20) { if (!d.an) continue; const [x, y] = PUNKT20(d); const weit = Math.hypot(x - mx, y - my) / 1100; const start = d === MITTE20 ? s.r('S.20') - 0.7 : alle + 1.5 * weit + 0.2 * d.f; const an = bk(lin(start, start + 0.35, t), 1.6); const ring0 = d === MITTE20 ? c3io(lin(ab, ab + 0.6, t)) : c3io(lin(start + 0.25, start + 0.85, t)); if (an <= 0 || (d === MITTE20 && traegt('punkt'))) continue; const r0 = 34; halo(ctx, x, y, 60, P.g2, 0.75 * clamp(an)); form(ctx, (q) => q.arc(x, y, 10.5 * an, 0, 7), P.g1, sh(x - 9, y - 9, x + 4, y + 4, '#fffbe6', 0.9)); if (ring0 > 0) { const w0 = -0.7 + d.f * 5 + (t - s.a) * 0.12; const l = 5.35 * ring0; ctx.save(); ctx.lineCap = 'round'; for (const [col, b] of [[rgba(P.c2, 0.28), 17], [P.c2, 6.5], [P.c0, 2.6]]) { ctx.strokeStyle = col; ctx.lineWidth = b; ctx.beginPath(); ctx.arc(x, y, r0 + 3 * lausch * Math.sin(t * 2 + d.i), w0, w0 + l); ctx.stroke(); } ctx.restore(); } }
  ctx.restore();
}
/** S.19 ⇒ S.20: der goldene Knopf unter deinem Finger wird einer von vielen */
const nachS20 = wird(['knopf', 'punkt'], (ctx, u, A, B, t, s) => {
  const [kx, ky] = ort('S.18', wo18()(...KNOPF18.slice(0, 2)), t, s); const ks = Math.hypot(wo18()(74, 0)[0] - wo18()(0, 0)[0], wo18()(74, 0)[1] - wo18()(0, 0)[1]); const e = c3io(u); const z = zoom20(t, s); const r1 = 10.5 * z; const r0 = mix(ks, r1, e); const m = [mix(kx, 960, e), mix(ky, 500, e)];
  const decke = c3io(lin(0.02, 0.85, u)); legt(ctx, A, [kx, ky], m, mix(1, 1.5, e)); const R = mix(ks, 1900, decke); drin(ctx, (q) => q.arc(...m, R, 0, 7), (c) => legt(c, B, [960, 500], m, mix(1.7, 1, e))); const g = Math.sin(Math.PI * clamp(decke)); if (g > 0.02) strich(ctx, circlePts(...m, R, 90), rgba(P.g1, 0.85 * g), 14); 
  halo(ctx, ...m, r0 * 3.4, P.g2, 0.7); form(ctx, (q) => q.arc(...m, r0, 0, 7), mixHex('#eab04a', P.g1, e), sh(m[0] - r0, m[1] - r0, m[0] + r0 * 0.4, m[1] + r0 * 0.4, '#fffbe6', 0.9)); if (u < 0.35) blass(ctx, 1 - u / 0.35, (c) => { const [q0, q1] = [wo18()(0, 0), wo18()(100, 0)]; c.save(); c.translate(...m); c.rotate(Math.atan2(q1[1] - q0[1], q1[0] - q0[0])); hoererG(c, 0, 6, r0 * 1.2, 0.3, t, ['#5a2f34', '#a8624c', '#33172a']); c.restore(); });
}, { lead: 0.32, dur: 0.95, an: 0.2 });

// ══ S.21, S.22 · ein Ring rollt vor deine Füße, an seiner offenen Stelle hängt eine Klingel ══
const RINGE21 = { x: 1080, y: 640, r: 292 };
const lauf21 = (t, s) => ({ rein: c3o(lin(s.r('S.21') - 0.35, s.r('S.21') + 0.75, t)), dreht: c3io(lin(s.r('S.22') - 0.55, s.w('subscribe') + 0.12, t)) });
const ring21 = (ctx, x, y, r0, w0, t, a = 1) => { ctx.save(); ctx.globalAlpha *= a; ctx.lineCap = 'round'; halo(ctx, x, y, r0 * 1.7, P.c2, 0.3); const offen = 1.16; for (const [col, b] of [[P.c3, 52], [P.c2, 42], [P.c1, 24], [P.c0, 9]]) { ctx.strokeStyle = col; ctx.lineWidth = b * (r0 / 292); ctx.beginPath(); ctx.arc(x, y, r0, w0 + offen / 2, w0 - offen / 2 + 2 * Math.PI); ctx.stroke(); } halo(ctx, x, y, 170 * (r0 / 292), P.g2, 0.8); form(ctx, (q) => q.arc(x, y, 44 * (r0 / 292), 0, 7), P.g1, sh(x - 40, y - 40, x + 20, y + 20, '#fffbe6', 0.9)); ctx.restore(); };
function sS21(ctx, t, s) {
  standbild(ctx, 's8 s21 strasse', (c) => { strasse7(c, 1.15); form(c, rect(-40, -40, W + 80, H + 80), null, sh(0, -40, 0, 500, '#0a0c2c', 0.35)); });
  const { rein, dreht } = lauf21(t, s); const { x, y, r: r0 } = RINGE21; const px = x + 1300 * (1 - rein) - 26 * dreht; const w0 = 0 + (1300 * (1 - rein)) / r0 + (1 - dreht) * 1.9;
  form(ctx, (q) => q.ellipse(px + 20, y + r0 + 24, 250, 20, 0, 0, 7), 'rgba(10,8,40,.6)'); form(ctx, (q) => q.ellipse(px, y + r0 + 40, 420, 60, 0, 0, 7), null, orb(px, y + r0 + 40, 420, P.c1, 0.35));
  if (!traegt('ring')) ring21(ctx, px, y, r0, w0, t);
  const schild = bk(lin(s.w('subscribe') - 0.16, s.w('subscribe') + 0.14, t), 1.3); if (schild > 0 && !traegt('ring')) klingel22(ctx, px + r0 + 40, y, schild, t, s);
  // du stellst ihn auf und schiebst ihn an
  const [dx, dy, dh] = [600, 1000, 640]; const schub = Math.sin(Math.PI * clamp(dreht)); form(ctx, (q) => q.ellipse(dx + 20, dy + 2, 130, 13, 0, 0, 7), 'rgba(10,8,40,.6)');
  personS(ctx, dx + 24 * dreht, dy, dh, { ...du, t, arms: rein > 0.75 ? 'pull' : 'down', lean: 0.12 * schub, bow: 0.05 + 0.16 * schub, l: 0.35, r: 1, shade: 0.75, nod: 0.05 + 0.1 * schub, ph: 0.3 * dreht, amp: 0.5 * schub, wind: 0.3 });
}
const klingel22 = (ctx, x, y, u, t, s) => { if (u < 0.12) return; ctx.save(); ctx.translate(x, y); ctx.scale(u, u); const druck = Math.sin(Math.PI * clamp((t - s.w('subscribe') - 0.5) / 0.35)); form(ctx, (q) => q.roundRect(-222, -78, 470, 164, 34), 'rgba(8,6,32,.45)'); form(ctx, (q) => q.roundRect(-234, -88, 468, 164, 34), '#c9884a', sh(-234, -90, 60, 60, '#fff0be', 0.9), sh(240, 90, 60, 0, '#6a3a2c', 0.8)); form(ctx, (q) => q.roundRect(-218, -72, 436, 132, 24), '#2a1a40', sh(0, -72, 0, 40, '#6a4a7c', 0.5)); type(ctx, 'SUBSCRIBE', -198, 14, { size: 49, font: 'sans', weight: 800, sp: 2.4, align: 'left', color: '#fff0cc' }); halo(ctx, 168, -6, 90, P.g1, 0.5 + 0.5 * druck); form(ctx, (q) => q.arc(168, -6, 33, 0, 7), '#8a5a34', sh(140, -30, 180, 10, '#ffe0a4', 0.7)); form(ctx, (q) => q.arc(168, -6, 24 - 3 * druck, 0, 7), P.g1, sh(150, -24, 176, 4, '#fffdf0', 0.9)); ctx.restore(); };
/** S.20 ⇒ S.21: ein Ring aus der Stadt wird groß und rollt auf die Straße, die von unten kommt */
const nachS21 = wird('ring', (ctx, u, A, B, t, s) => {
  const e = schwenk(ctx, u, A, B, [0, 1], '#141a50'); const { rein, dreht } = lauf21(t, s); const { x, y, r: r0 } = RINGE21; const q = PUNKT20(DAECHER20.filter((d) => d.an && d.x > 1300 && d.y > 300 && d.y < 600)[0]); const [zx, zy] = ort('S.21', [x + 1300 * (1 - rein) - 26 * dreht, y], t, s); const v = c3io(u); const z = [Math.min(zx, 1500 + 900 * (1 - v) * 0), zy]; void e;
  ring21(ctx, mix(q[0], z[0], v), mix(q[1], z[1], v) - 120 * Math.sin(Math.PI * v), mix(34, r0 * ortK('S.21', t, s), v), (1300 * (1 - rein)) / r0 + (1 - dreht) * 1.9, t, Math.min(1, u * 8));
}, { lead: 0.45, dur: 1.05, an: 0.1, aus: 0.1 });

// ══ S.23 bis S.25 · hinter den Kulissen, der Zettel mit der Nadel ══
const ROLLE23 = [1530, 652, 238]; const KULISSE = [120, 96, 1060, 640]; const NOTIZ = [1530, 238, 610];
const buehne23 = (c) => {
  flaeche(c, 's23 raum', -40, -40, W + 80, H + 80, (x, y) => 0.12 + 0.62 * fall(x, y, 650, 420, 860, 0.8) + 0.2 * fall(x, y, 1560, 760, 520, 0.6), [[0, '#0e0b26'], [0.3, '#241b42'], [0.55, '#50385c'], [0.8, '#a86c66'], [1, '#f0b880']]);
  form(c, rect(-40, 846, W + 80, 300), '#4a3048', sh(0, 842, 0, 920, '#d9976c', 0.75), sh(0, 1100, 0, 940, '#150f2a', 0.85)); for (let i = 0; i < 12; i++) strich(c, [[960 + (i - 6) * 170, 846], [960 + (i - 6) * 420, 1120]], 'rgba(20,12,34,.4)', 4);
  // Streben, dann die gemalte Straße auf der Leinwand
  const [x, y, w, h] = KULISSE; for (const d of [0.18, 0.82]) form(c, [[x + w * d - 14, y + h], [x + w * d + 14, y + h], [x + w * d + 14, 880], [x + w * d - 14, 880]], '#7a5040', sh(x + w * d + 16, 0, x + w * d - 8, 0, '#ffd9a0', 0.6)); form(c, [[x + w, y + 80], [x + w + 90, 880], [x + w + 116, 880], [x + w + 6, y + 60]], '#6a4438', sh(x + w + 120, 0, x + w, 0, '#ffd9a0', 0.6));
  form(c, rect(x + 16, y + 20, w, h), 'rgba(8,5,22,.55)'); form(c, rect(x - 14, y - 14, w + 28, h + 28), '#a8744c', sh(x, y, x + 200, y + 200, '#ffe6b4', 0.8), sh(x + w, y + h, x + w - 300, y + h - 200, '#4a2a34', 0.7)); drin(c, rect(x, y, w, h), (q) => { q.translate(x, y); q.scale(w / W, w / W); q.translate(0, -20); q.drawImage(art('f131 stand s8 s07 strasse', W, H, (z) => strasse7(z)), 0, 0); }); for (let i = 0; i < 12; i++) form(c, (q) => q.arc(x + 20 + (i * (w - 40)) / 11, y - 4, 5, 0, 7), '#ffe6b4');
  // zwei Scheinwerfer von oben
  for (const [px, zx] of [[210, 470], [1290, 900]]) { form(c, [[px - 30, 44], [px + 30, 44], [zx + 330, 760], [zx - 330, 760]], null, sh(px, 30, zx, 760, '#ffe6b0', 0.24)); form(c, [[px - 44, -20], [px + 44, -20], [px + 34, 50], [px - 34, 50]], '#1c1834', sh(px + 46, 0, px - 20, 0, '#8a7aa8', 0.6)); form(c, (q) => q.ellipse(px, 50, 34, 9, 0, 0, 7), '#fff4cc'); }
};
const zieht23 = (t, s) => c3io(lin(s.r('S.23') + 0.15, s.w('films') + 0.55, t));
const rolleBild = (ctx, x, y, r0, dreh, a = 1) => { ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(dreh); form(ctx, (q) => q.arc(0, 0, r0, 0, 7), '#35506c', sh(-r0, -r0, r0 * 0.3, r0 * 0.3, '#d9eaf0', 0.75), sh(r0, r0, 0, 0, '#101a38', 0.8)); strich(ctx, circlePts(0, 0, r0 * 0.96, 60), P.c1, r0 * 0.05); for (let i = 0; i < 5; i++) { const b = (i / 5) * 6.283; form(ctx, (q) => q.arc(0.56 * r0 * Math.cos(b), 0.56 * r0 * Math.sin(b), r0 * 0.23, 0, 7), '#120f2c', sh(0.56 * r0 * Math.cos(b) + 40, 0.56 * r0 * Math.sin(b) + 40, 0.56 * r0 * Math.cos(b), 0.56 * r0 * Math.sin(b), '#5a4a6c', 0.5)); } form(ctx, (q) => q.arc(0, 0, r0 * 0.15, 0, 7), P.g1, sh(-20, -20, 16, 16, '#fffbe6', 0.8)); ctx.restore(); };
const DU23 = [1262, 1016, 560];
function sS23(ctx, t, s) {
  standbild(ctx, 's8 s23 buehne', buehne23);
  const zug = zieht23(t, s); const gibt = c3o(lin(s.r('S.24') - 0.1, s.r('S.24') + 0.6, t));
  if (!traegt('ring')) { rolleBild(ctx, ...ROLLE23, -(t - s.a) * 0.5); const fl = spline([[ROLLE23[0] - 230, 700], [1240, 900], [1050, 940], [880, 920], [700, 960]], 40); strich(ctx, fl, '#141030', 40); strich(ctx, fl, '#6a4a6c', 26); for (let i = 1; i < 40; i++) form(ctx, (q) => q.arc(fl[i][0], fl[i][1], 5, 0, 7), '#f0c890'); }
  // die Kamera mit dem Tuch hängt am Faden, nach dem letzten Wort fahren beide in den Schnürboden
  const hebt = 900 * c3io(lin(s.w('comment') + 0.1, s.w('comment') + 0.86, t)); ctx.save(); ctx.translate(0, -hebt);
  const pend = 3 * Math.sin(t * 1.6); strich(ctx, [[330, -20 - 900], [330 + pend * 3, 250]], '#ecc07a', 4); ctx.save(); ctx.translate(330 + pend * 3, 290); ctx.rotate(pend * 0.02); kamera(ctx, 0, 0, 280, { yaw: 50, pitch: 12, von: 10, tuch: 1, wind: 0.4, warm: 0.9, halter: null, t }); ctx.restore();
  // jemand zieht die Blase an einer Schnur hoch
  const by = mix(660, 350, zug); const bx = 770; const schnur = '#ecc07a'; strich(ctx, [[bx, -920], [bx, by - 110]], '#5a3820', 9); strich(ctx, [[bx - 1, -920], [bx - 1, by - 110]], schnur, 4);
  blase(ctx, bx, by, 470, { licht: 1, spitze: 'links', t }); ctx.restore();
  // du hältst das andere Ende und reichst es uns
  const [x, y, h] = DU23; const hx = mix(x - 150, x - 60, gibt); const hy = mix(y - 0.72 * h + 60 * Math.sin(t * 9) * (zug > 0.02 && zug < 0.98 ? 0.5 : 0), y - 0.5 * h, gibt); const gross = mix(1.1, 2.3, gibt);
  strich(ctx, spline([[1010, -20], [mix(1050, 1080, gibt), 240], [hx, hy]], 24), '#5a3820', 9); strich(ctx, spline([[1009, -20], [mix(1049, 1079, gibt), 240], [hx - 1, hy]], 24), schnur, 4);
  form(ctx, (q) => q.ellipse(x + 20, y + 3, 130, 13, 0, 0, 7), 'rgba(12,6,26,.6)'); personF(ctx, x, y, h, { ...du, t, arms: 'none', l: 0.9, r: 0.35, shade: 0.7, turn: -0.45 * (1 - gibt), nod: -0.12 * (1 - gibt) + 0.06 }); scaled(ctx, x, y, h / 1000, (c) => { arm(c, du.look, [96, -762], [148, -610], [132, -470], { seite: 1, l: 0.3 }); const g = [(hx - x) / (h / 1000), (hy - y) / (h / 1000)]; arm(c, du.look, [-96, -762], [mix(-230, -150, gibt), mix(-640, -640, gibt)], g, { seite: -1, l: 0.9, faust: 1, gross, dick: [48, 46, mix(34, 48, gibt)] }); if (gibt > 0) { const f = 26 * (1 + 0.9 * gibt); form(c, (q) => q.roundRect(g[0] - f, g[1] - f, 2 * f, 1.9 * f, f * 0.7), du.look.skin[0], sh(g[0] - f, g[1] - f, g[0] + f, g[1], du.look.skin[1], 0.9)); } });
  if (gibt > 0) { const lang = 190 * gibt; const e = [hx + 26 * Math.sin(t * 2.4), hy + lang]; strich(ctx, spline([[hx, hy], [hx + 20, hy + lang * 0.5], e], 16), '#5a3820', 13 + 5 * gibt); strich(ctx, spline([[hx - 1, hy], [hx + 19, hy + lang * 0.5], e], 16), schnur, 7); for (const d of [-1, 0, 1]) strich(ctx, [e, [e[0] + d * 12, e[1] + 26]], schnur, 4); }
  // der Zettel mit der Nadel
  const da = lin(s.r('S.25') - 0.18, s.r('S.25') + 0.2, t); if (da > 0) { const u = c3o(da); const f = mix(1.5, 1, u); const rot = -2.5 + 2.6 * ring(t - s.r('S.25') - 0.16, 2.2, 3.5); ctx.save(); ctx.globalAlpha *= Math.min(1, da * 5); ctx.translate(NOTIZ[0], NOTIZ[1] - 160 + 140 * (1 - u)); ctx.scale(f, f); ctx.rotate(rot * RAD); const [w, k] = [NOTIZ[2], 316]; form(ctx, rect(-w / 2 + 16, 20, w, k), 'rgba(10,5,24,.5)'); form(ctx, rect(-w / 2, 0, w, k), '#f2e2c0', sh(-w / 2, 0, w / 3, k, '#fffbea', 0.85), sh(w / 2, k, 0, k * 0.4, '#b98c70', 0.6)); form(ctx, [[w / 2 - 58, k], [w / 2, k - 58], [w / 2 - 50, k - 50]], '#c9a884'); const a1 = at(t, s.w('waitlist') - 0.1, 0.25, s2); const a2 = at(t, s.w('pinned') - 0.1, 0.3, s2); type(ctx, 'WAITLIST', 0, 178, { size: 122, font: 'serif', align: 'center', color: '#33203c', a: a1 }); strich(ctx, [[-70 * a2, 212], [70 * a2, 212]], '#c98a4a', 5); type(ctx, 'PINNED COMMENT', 0, 278, { size: 50, font: 'sans', weight: 800, sp: 4, align: 'center', color: '#7a3f4c', a: a2 }); form(ctx, (q) => q.ellipse(14, 46, 24, 8, 0.5, 0, 7), 'rgba(40,16,30,.35)'); strich(ctx, [[0, 34], [6, 48]], '#c9ced8', 5); form(ctx, (q) => q.arc(-3, 24, 21, 0, 7), '#e0a03c', sh(-20, 4, 6, 30, '#fff4c8', 0.95), sh(20, 44, 0, 24, '#7a4a1e', 0.7)); ctx.restore(); }
}
/** S.22 ⇒ S.23: der Ring ist der Rand einer Filmrolle */
const nachS23 = wird('ring', (ctx, u, A, B, t, s) => {
  schwenk(ctx, u, A, B, [1, 0], '#33254f'); const e = c3io(u); const { rein, dreht } = lauf21(t, s); const { x, y, r: r0 } = RINGE21; const [ax, ay] = ort('S.21', [x + 1300 * (1 - rein) - 26 * dreht, y], t, s); const [bx, by] = ort('S.23', ROLLE23.slice(0, 2), t, s); const R = mix(r0 * ortK('S.21', t, s), ROLLE23[2] * ortK('S.23', t, s), e); const m = [mix(ax, bx, e), mix(ay, by, e) - 50 * Math.sin(Math.PI * e)];
  const voll = s2(lin(0.25, 0.75, u)); rolleBild(ctx, ...m, R, -(t - s.r('S.23')) * 0.5 + 2.2 * (1 - e), voll); if (voll < 1) ring21(ctx, ...m, R, 2.2 * e, t, 1 - voll);
}, { lead: 0.5, dur: 0.95, an: 0.14, aus: 0.1 });

// ══ Endbild · die ruhige Straße, die Blase antwortet: Home. ══
const S99 = stage({ x: 0, h: 1.5, d: 6, yh: 838, f: 900, cx: 900 });
const BLASE99 = { x: 392, y: 226, w: 470 };
const ende99 = (c) => {
  legtHimmel(c, himmelS('s99', [[0, '#0a1038'], [0.26, '#1a2258'], [0.48, '#46407c'], [0.66, '#96607c'], [0.84, '#e6946c'], [1, '#ffdc9c']], { yh: 838, lx: 900, stark: 0.86, breit: 900, hoch: 420, boden: 0.07 })); sterne(c, 1, 90, 430, 991);
  form(c, [[560, 840], [560, 812], [640, 800], [700, 812], [760, 794], [830, 808], [900, 796], [980, 810], [1060, 798], [1130, 812], [1240, 804], [1240, 840]], '#7a4c6c', sh(0, 790, 0, 840, '#ffc890', 0.6));
  strassenzug(c, S99, { seite: -1, x: 7.4, seed: 12, hoehe: 0.62, von: 9, bis: 90, warm: [70, 1], licht: (h, f) => +((h * 3 + f) % 8 === 0), tuer: (h) => +(h % 2 === 0), ton: ['pflaume', 'blau', 'backstein'] }); strassenzug(c, S99, { seite: 1, x: 7.4, seed: 5, hoehe: 0.62, von: 9, bis: 90, warm: [70, 1], licht: (h, f) => +((h * 5 + f) % 9 === 0), tuer: (h) => +(h % 2 === 1), ton: ['blau', 'pflaume', 'schiefer'] });
  flaeche(c, 's99 boden', -140, 834, W + 280, 300, (x, y) => { const d = (y - 834) / 250; return 0.22 + 0.62 * Math.exp(-((Math.abs(x - 900) / (170 + 620 * d)) ** 1.8)) * (1 - 0.3 * d); }, [[0, '#121546'], [0.3, '#3a3270'], [0.55, '#8a567a'], [0.8, '#e0986c'], [1, '#ffe2a6']]);
  for (const side of [-1, 1]) form(c, [S99.pt(side * 4.5, 0, 90), S99.pt(side * 4.8, 0, 90), S99.pt(side * 4.8, 0, -4.9), S99.pt(side * 4.5, 0, -4.9)], '#6a5690', sh(900, 838, 900 + side * 800, 1000, '#ffd9a0', 0.85));
  for (let i = 0; i < 12; i++) { const z = -4 + i * 2.2 * (1 + i * 0.12); form(c, [S99.pt(-0.08, 0, z), S99.pt(0.08, 0, z), S99.pt(0.08, 0, z + 1.3), S99.pt(-0.08, 0, z + 1.3)], rgba('#fff0cc', 0.85)); }
};
const wolken99 = () => art('s8 s99 wolken', 2600, 900, (c) => wolken(c, 992, { y0: 90, y1: 780, n: 15, licht: '#ffb98c', dunkel: '#4a3f78', a: 0.42, x0: 0, x1: 2600 }), 1);
function sEnde(ctx, t, s) {
  const a = s.a; const seit = t - s.r('S.25') - 2.5;
  standbild(ctx, 's8 s99 ende', ende99);
  ctx.drawImage(wolken99(), -380 + 11 * seit, 0); 
  halo(ctx, 900, 838, 700 + 30 * Math.sin(t * 0.7), '#ffd08a', 0.42);
  // vorn in der Mitte: ein Mast, die Kamera schläft im Tuch, eine Taube sitzt darauf
  kamera(ctx, 905, 560 + 2 * Math.sin(t * 0.6), 250, { yaw: -50, pitch: 16, von: 16, tuch: 1, wind: 0.55 + 0.25 * Math.sin(t * 0.5), warm: 0.9, halter: { art: 'mast', nach: [330, 420] }, t }); taube(ctx, 884, 512 + 2 * Math.sin(t * 0.6), 74, { nach: Math.sin(t * 0.33) > -0.5 ? 1 : -1, nick: osc(t, 0.45), hell: 0.9 });
  // die Person in Orange geht das letzte Stück
  { const z = 1.2 + 0.42 * Math.max(0, seit); const h = 1.7 * S99.k(z); const [x, y] = S99.pt(-0.5, 0, z); wurf(ctx, x, y, h, [-0.1 * h, 0.55 * h], (q) => personF(q, 0, 0, 1000, { look: flatLook('#241844'), back: 1 }), 0.5); personF(ctx, x, y, h, { look: WHO.home.look, hair: WHO.home.hair, t, back: 1, ph: (0.42 * Math.max(0, seit)) / (STRIDE * 1.7), amp: 0.6, l: 0.7, r: 0.7, shade: 0.7, wind: 0.2 }); }
  // die Antwort
  const kommt = 2.4; const tipp = 1 - s2(lin(kommt, kommt + 0.3, seit)); blase(ctx, BLASE99.x, BLASE99.y + 6 * Math.sin(t * 0.8), BLASE99.w, { text: 'Home.', tippt: tipp, licht: 1 + 0.12 * Math.sin(t * 1.1), spitze: 'rechts', hoch: 0.42, size: 0.2, worte: [1], auf: 1, t }); void a;
}
/** S.25 ⇒ Endbild: die gemalte Straße auf der Leinwand geht auf und ist echt */
const nachEnde = wird(null, (ctx, u, A, B, t, s) => { const [x, y, w, h] = KULISSE; const von = orte('S.23', [[x, y], [x + w, y], [x + w, y + h], [x, y + h]], t, s); oeffnet(ctx, u, A, B, von, VOLL, { mb: [960, 560], kb: 0.56, kA: 1.9, misch: [0.05, 0.5], rand: '#ffd9a0', breit: 12, e: c3io(u) }); }, { lead: 0.55, dur: 1.15 });

// ══ Reihenfolge ══
/** Das ganze Bild eine Stufe dunkler, die Kontraste bleiben */
const dunkler = (draw, f, a = () => 1) => (ctx, t, s) => { draw(ctx, t, s); const v = a(t, s); if (v <= 0) return; ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = mixHex('#ffffff', f, Math.round(v * 20) / 20); ctx.fillRect(-200, -200, W + 400, H + 400); ctx.restore(); };
export default () => [
  { id: '8.01', draw: fahrt('8.01', r('8.01'), r('8.03'), h801, { f: [1130, 700], k1: 1.189 }), out: nach803 },
  { id: '8.03', draw: fahrt('8.03', r('8.03'), r('8.07'), h803, { f: [960, 540], k1: 1.063 }), out: nach807 },
  { id: '8.07', draw: fahrt('8.07', r('8.07'), r('8.08'), h807, { f: [960, 600], k0: 1.0, k1: 1.126 }), out: nach808 },
  { id: '8.08', draw: fahrt('8.08', r('8.08'), r('8.09'), h808, { f: [960, 560], k1: 1.126 }), out: nach809 },
  { id: '8.09', draw: fahrt('8.09', r('8.09'), r('8.10'), h809, { f: [1010, 640], k1: 1.126 }), out: nach810 },
  { id: '8.10', draw: fahrt('8.10', r('8.10'), r('8.12'), h810, { f: [960, 500], k1: 1.126 }), out: nach812 },
  { id: '8.12', draw: fahrt('8.12', r('8.12'), r('8.14'), dunkler(h812, '#cabcb6', leer12), { f: [960, 215], k1: 1.150 }), out: nach814 },
  { id: '8.14', draw: fahrt('8.14', r('8.14'), r('8.16'), h814, { f: [960, 480], k1: 1.126 }), out: nach816 },
  { id: '8.16', draw: fahrt('8.16', r('8.16'), r('8.17'), h816, { f: [960, 640], k1: 1.147 }), out: nach817 },
  { id: '8.17', draw: fahrt('8.17', r('8.17'), (s) => s.r('8.18') + 3, dunkler(h817, '#d9d0cc'), { f: [1180, 480], k1: 1.168 }), out: nach818 },
  { id: '8.18', pre: -3.0, draw: fahrt('8.18', (s) => s.r('8.18') + 3, (s) => s.r('S.01'), dunkler(h818, '#cfc3be'), { f: [960, 430], k1: 1.0 }) },
  { id: 'S.01', draw: sS01, out: nachS02 },
  { id: 'S.02', draw: fahrt('S.02', r('S.02'), r('S.03'), sS02, { f: [1130, 560], k1: 1.126 }), out: nachS03 },
  { id: 'S.03', draw: fahrt('S.03', r('S.03'), r('S.05'), dunkler(sS03, '#cabdb8'), { f: [960, 560], k1: 1.210 }), out: nachS05 },
  { id: 'S.05', draw: fahrt('S.05', r('S.05'), r('S.07'), sS05, { f: [1080, 580], k1: 1.147 }), out: nachS07 },
  { id: 'S.07', draw: fahrt('S.07', r('S.07'), r('S.08'), sS07, { f: [960, 560], k1: 1.168 }), out: nachS08 },
  { id: 'S.08', draw: fahrt('S.08', r('S.08'), r('S.10'), sS08, { f: [960, 520], k1: 1.105 }), out: nachS10 },
  { id: 'S.10', draw: fahrt('S.10', r('S.10'), r('S.11'), sS10, { f: [1180, 600], k1: 1.180 }), out: nachS11 },
  { id: 'S.11', draw: fahrt('S.11', r('S.11'), r('S.12'), sS11, { f: [900, 640], k1: 1.105 }), out: nachS12 },
  { id: 'S.12', draw: fahrt('S.12', r('S.12'), r('S.14'), dunkler(sS12, '#dcd4d0'), { f: [960, 640], k1: 1.126 }), out: nachS14 },
  { id: 'S.14', draw: fahrt('S.14', r('S.14'), r('S.16'), sS14, { f: [1110, 560], k1: 1.168 }), out: nachS16 },
  { id: 'S.16', draw: fahrt('S.16', r('S.16'), r('S.17'), sS16, { f: [900, 500], k1: 1.147 }), out: nachS17 },
  { id: 'S.17', draw: fahrt('S.17', r('S.17'), r('S.18'), sS17, { f: [1100, 620], k1: 1.105 }), out: nachS18 },
  { id: 'S.18', draw: fahrt('S.18', r('S.18'), r('S.20'), sS18, { f: [960, 500], k1: 1.126 }), out: nachS20 },
  { id: 'S.20', draw: sS20, out: nachS21 },
  { id: 'S.21', draw: fahrt('S.21', r('S.21'), r('S.23'), sS21, { f: [960, 600], k1: 1.060 }), out: nachS23 },
  { id: 'S.23', draw: fahrt('S.23', r('S.23'), (s) => s.r('S.25') + 2.5, sS23, { f: [900, 540], k1: 1.05 }), out: nachEnde },
  { id: 'S.25', pre: -2.5, draw: fahrt('S.25', (s) => s.r('S.25') + 2.5, (s) => s.r('S.25') + 17.7, sEnde, { f: [900, 838], k1: 1.06 }) },
];
