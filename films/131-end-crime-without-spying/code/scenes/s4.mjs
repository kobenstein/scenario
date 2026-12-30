// Station 4, Drei Tafeln, 4.01 bis 4.30. Bilder: docs/shots.md, Verwandlungen: Übergangskarte in docs/MOTION.md, Dinge: lib/s4_teile.mjs
import {
  art, at, bk, blob, canvas, c3i, c3o, castShadow, circlePts, clamp, dress, flatLook, form, H, halo, kf, lin, memo, mix, mixHex, morph, orb, osc, P, personF, personS, personT, plate, prng, q4, resample, rgba, s2, scaled, sh, spline, spoken, spring, stage, STRIDE, type, W, widthOf, words, xo,
} from '../../../../bausatz/index.mjs';
import { aim, hand, POSE } from '../../../../bausatz/hands.mjs';
import { blase, bodenbild, crowd, haus, haustuer, kamera, ki, klinke, kreide, laterne, personOben, schattenOben, strassenzug, strich, tuch, WHO, zettel, zipfel } from '../lib/f131_teile.mjs';
import { blass, himmel, innen, RAD, rect, sicht, st, standbild, sterne, wurf } from '../lib/hook_teile.mjs';
import { auto, autoOben, foto, legt } from '../lib/s2_teile.mjs';
import {
  BERG, BLEIBT, blatt4, fall, FASSADE, fassade, fingerschrift, flaeche, flocken, gang, gestrichelt, HOLZ4, iso, ISO, kr, kreidebalken, KREIDE, kuvert, LAGE, lagenbild, lageOrt, lampe, MESS, papierberg, quader, schluessel, spitze, staub, stift, stueck, TAF, tafel, vorhang, zahnrad,
} from '../lib/s4_teile.mjs';

// ══ Werkzeug ══
/** Was die Verwandlung gerade selbst zeichnet, lässt das Bild weg */
let traeger = null;
const ohne = (what, draw) => { const vorher = traeger; traeger = what; try { draw(); } finally { traeger = vorher; } };
/** Verwandlung: die ersten und letzten Einzelbilder liegen genau auf dem alten und dem neuen Bild. A und B sind fertige Bilder ohne den Träger `weg` */
const wird = (weg, fn, { lead = 0.5, dur = 1, an = 0.06, aus = 0.08, bisA = 1, abB = 0 } = {}) => ({
  k: 'fn', lead, dur,
  fn(ctx, u, before, after, t, s) {
    if (u <= 0) { before(ctx); return; }
    if (u >= 1) { after(ctx); return; }
    let A; let B;
    ohne(weg, () => { if (u <= bisA) A = foto('a', before); if (u >= abB) B = foto('b', after); }); // was nicht zu sehen ist, wird nicht gemalt
    fn(ctx, u, A, B, t, s);
    if (u < an) legt(ctx, weg ? foto('c', before) : A, [0, 0], [0, 0], 1, 1 - s2(u / an));
    if (u > 1 - aus) legt(ctx, weg ? foto('c', after) : B, [0, 0], [0, 0], 1, s2((u - 1 + aus) / aus));
  },
});
/** Leise Fahrt in Bildern, die sonst stehen. An den Rändern steht die Kamera genau im Ausgangspunkt */
const faehrt = (draw, [mx, my] = [960, 540], weit = 0.035) => (ctx, t, s) => {
  const [von, bis] = [s.a + 0.62, s.b - 0.72];
  const u = lin(von, bis, t);
  if (u <= 0 || u >= 1 || traeger) { draw(ctx, t, s); return; }
  const k = 1 + weit * Math.min(1, (bis - von) / 3) * Math.sin(Math.PI * u) ** 2;
  ctx.save(); ctx.translate(mx, my); ctx.scale(k, k); ctx.translate(-mx, -my); draw(ctx, t, s); ctx.restore();
};
/** Wie legt(), aber das Bild geht über seinen Rand hinaus weiter: seitlich gespiegelt, oben und unten gestreckt */
const legtWeit = (ctx, picture, [ax, ay], [bx, by], k = 1, a = 1) => {
  if (a <= 0.004) return;
  ctx.save();
  ctx.globalAlpha *= clamp(a);
  ctx.translate(bx, by); ctx.scale(k, k); ctx.translate(-ax, -ay);
  const { width: pw, height: ph } = picture;
  for (const side of [-1, 1]) {
    ctx.save();
    ctx.translate(side < 0 ? 1 : 2 * W - 1, 0); ctx.scale(-1, 1);
    ctx.drawImage(picture, 0, 0, W, H);
    ctx.drawImage(picture, 0, ph - 3, pw, 2, 0, H - 1, W, 900); ctx.drawImage(picture, 0, 1, pw, 2, 0, -899, W, 900);
    ctx.restore();
  }
  ctx.drawImage(picture, 0, ph - 3, pw, 2, 0, H - 1, W, 900); ctx.drawImage(picture, 0, 1, pw, 2, 0, -899, W, 900);
  ctx.drawImage(picture, 0, 0, W, H);
  ctx.restore();
};
/** Das neue Bild geht als waagrechtes Band von einer Linie aus auf, nach oben und unten. Eine wandernde Kante statt einer Überblendung: nie scheint etwas durch */
const bandAuf = (ctx, y, a, farbe, draw) => {
  if (a <= 0) return;
  innen(ctx, rect(-40, y - a, W + 80, 2 * a), draw);
  for (const v of [-1, 1]) { const ky = y + v * a; if (ky > -20 && ky < H + 20) box(ctx, -40, ky - 4, W + 80, 8, farbe); }
};
/** Abendliche Vignette mit wanderndem Licht über den helleren Bildern (a = 0…1) */
const dunst = () => memo('s4 dunst', () => { const [pic, c] = canvas(W / 4, H / 4); const g = c.createRadialGradient(W / 8, H / 9, 50, W / 8, H / 8, 320); g.addColorStop(0, '#f8f4f0'); g.addColorStop(0.45, '#d9d4dc'); g.addColorStop(1, '#7c789a'); c.fillStyle = g; c.fillRect(0, 0, W, H); return pic; });
const gedimmt = (draw, a = 1) => (ctx, t, s) => { draw(ctx, t, s); ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha *= a; ctx.drawImage(dunst(), -170 + 170 * Math.sin(t * 0.42), -30 + 30 * Math.cos(t * 0.31), W + 340, H + 60); ctx.restore(); };
const du = { look: WHO.du.look, hair: WHO.du.hair };
const schritt = (x, h) => x / (STRIDE * h);
const KIS = ['claude', 'chatgpt', 'gemini'];
const box = (ctx, x, y, w, h, colour) => { ctx.fillStyle = colour; ctx.fillRect(x, y, w, h); };

// ══ 4.01 · ganz nah am unteren Rand der Tafel, mit dem Finger in den Staub geschrieben ══
const DUNKEL1 = '#07151a';
function h401(ctx, t, s) {
  standbild(ctx, 's4 401 ort', (c) => {
    flaeche(c, '401 tafel', -40, -40, W + 80, 700, (x, y) => 0.2 + 0.78 * fall(x, y, 900, 60, 900, 0.8), [[0, TAF.tief], [0.25, TAF.nacht], [0.5, TAF.dunkel], [0.78, TAF.grund], [1, TAF.hell]]);
    // die Zeilen darüber: leere Striche, angeschnitten
    for (const x of [120, 760, 1400]) { strich(c, [[x, 24], [x + 420, 20]], rgba(KREIDE, 0.7), 7); strich(c, [[x + 4, 30], [x + 380, 26]], rgba(KREIDE, 0.25), 4); }
    staub(c, '401', [0, 60, W, 580], [[90, 260, 1580, 220, 128], [240, 420, 1640, 400, 120], [180, 560, 1080, 520, 66], [900, 150, 1500, 170, 60]]);
    // Rahmen, Ablage, Wand
    form(c, rect(-40, 640, W + 80, 62), HOLZ4.grund, sh(0, 634, 0, 676, HOLZ4.hell, 0.85), sh(0, 706, 0, 676, HOLZ4.dunkel, 0.9), orb(900, 640, 900, HOLZ4.hell, 0.5));
    form(c, [[-40, 702], [W + 40, 702], [W + 40, 800], [-40, 800]], '#6d4228', sh(0, 806, 0, 716, HOLZ4.hell, 0.8), sh(0, 696, 0, 742, HOLZ4.tief, 0.85), orb(900, 800, 1000, '#ffd79c', 0.5));
    for (const [y, a] of [[727, 0.3], [758, 0.22], [781, 0.3]]) box(c, -40, y, W + 80, 2.4, `rgba(36,18,16,${a})`);
    staub(c, '401 leiste', [0, 690, W, 120], [[300, 752, 1200, 756, 26], [1240, 748, 1720, 752, 20]], { a: 0.5 });
    form(c, rect(-40, 800, W + 80, 70), HOLZ4.grund, sh(0, 796, 0, 836, '#ffd6a0', 0.8), sh(0, 874, 0, 822, HOLZ4.tief, 0.95), orb(900, 800, 900, HOLZ4.hell, 0.35));
    flaeche(c, '401 wand', -40, 870, W + 80, 260, (x, y) => 0.42 * fall(x, y, 900, 1010, 900, 0.3) * lin(870, 960, y), [[0, DUNKEL1], [1, '#4a6a58']]);
    // Schatten und Schwamm
    form(c, [[1490, 772], [1812, 772], [1850, 794], [1540, 794]], 'rgba(18,10,14,.55)');
    form(c, (q) => q.roundRect(1480, 700, 310, 78, 12), '#5c4a86', sh(1500, 696, 1600, 760, '#b6a4e2', 0.85), sh(1790, 780, 1680, 730, '#2a1f4e', 0.8));
    form(c, (q) => q.roundRect(1492, 756, 290, 30, 8), '#dfe0cf', sh(0, 752, 0, 790, '#7f8a7c', 0.7));
    for (const [x, y, l, d, w, f] of [[352, 760, 176, 40, -3, '#f4efde'], [586, 774, 82, 38, 9, '#f2cf7c']]) { form(c, (q) => q.ellipse(x + 14, y + 19, l * 0.52, 9, 0, 0, 7), 'rgba(18,10,14,.5)'); stueck(c, x, y, l, d, w, f); }
  });
  // ein Stück rollt noch aus
  const roll = xo(lin(s.a - 0.5, s.a + 1.2, t));
  form(ctx, (q) => q.ellipse(mix(830, 900, roll) + 12, 790, 60, 8, 0, 0, 7), 'rgba(18,10,14,.5)');
  stueck(ctx, mix(830, 900, roll), 772, 116, 38, 4 + 8 * (1 - roll));
  const u = kf(t, [[s.a - 0.1, 0.05], [s.w('own') - 0.05, 0.26, s2], [s.we('guesses') - 0.27, 1, (x) => x]]);
  fingerschrift(ctx, 'only their own', 172, 330, 104, 1);
  const pen = fingerschrift(ctx, 'guesses', 560, 552, 104, u);
  const weg = c3i(lin(s.we('guesses') - 0.3, s.we('guesses') + 0.08, t));
  const opt = { look: WHO.du.look, pose: POSE.point, yaw: 60, roll: -8, side: 'right', l: 0.9, r: 0.15, top: 0.8, shade: 0.7, elbow: [pen[0] + 560, 1500], t: 0 };
  const ziel = [pen[0] + 16 + 140 * weg, pen[1] + 14 + 760 * weg];
  const size = 620;
  void opt;
  const picture = art('s4 hand401', 900, 1500, (c) => { const p = aim([160, 100], 'index', size, { ...opt, elbow: null }); hand(c, ...p, size, { ...opt, elbow: [704, 1100] }); });
  ctx.drawImage(picture, ziel[0] - 160, ziel[1] - 100);
  // feiner Staub fällt vom Finger
  if (traeger !== 'staub') staubfall(ctx, t, s.a, 1);
}
const staubfall = (ctx, t, a, kraft) => blass(ctx, 0.7 * kraft, (c) => flocken(c, t, 60, { x: 480, y: 420, w: 900, h: 340, tempo: 150, gross: [1.2, 3], farbe: '#e8ecd8', weht: 10, seed: 3 }));

// ══ 4.02 · der Berg aus Papier ══
const DISK2 = [[330, 250, 104], [676, 158, 92], [1668, 236, 104]];
const LEUTE2 = [[210, 44], [262, 40], [1486, 42], [1700, 46], [1752, 40]];
function boden402(c, key, dawn) {
  flaeche(c, `${key} himmel`, -40, -40, W + 80, 1000, (x, y) => (dawn ? 0.2 + 0.8 * fall(x, y, 1000, 700, 860, 0.8) : 0.1 + 0.72 * fall(x, y, 1240, 120, 780, 1)), dawn ? [[0, '#0a2230'], [0.35, '#245560'], [0.62, '#7fae94'], [0.84, '#e9d294'], [1, '#fff1c4']] : [[0, DUNKEL1], [0.35, '#103038'], [0.65, '#2a5c56'], [0.86, '#8a9a68'], [1, '#e3c682']]);
}
function h402(ctx, t, s) {
  standbild(ctx, 's4 402 ort', (c) => {
    boden402(c, '402', false);
    flaeche(c, '402 boden', -40, 930, W + 80, 190, (x, y) => 0.15 + 0.6 * fall(x, y, 1240, 960, 900, 0.16), [[0, '#050f16'], [0.5, '#17343a'], [1, '#7f8a62']]);
    form(c, [[60, 938], [1880, 938], [1500, 1010], [-40, 1010]], null, sh(0, 930, 0, 1016, '#030a12', 0.9));
    papierberg(c, { bis: BLEIBT });
  });
  const los = s.w('taken') - 0.45;
  const fertig = s.w('half') - 0.1;
  const n = BERG.lagen - BLEIBT;
  for (let k = 0; k < n; k++) { // die Spitze, Lage für Lage nach oben getragen
    const i = BLEIBT + k;
    const start = mix(los, fertig - 0.55, (n - 1 - k) / (n - 1));
    const v = lin(start, start + 1.25, t);
    const o = lageOrt(i);
    if (v <= 0) { lagenbild(ctx, i, o.x, o.y); continue; }
    if (v >= 1) continue;
    // die Lage hebt sich und löst sich in einzelne Blätter auf, die zu den Scheiben fliegen
    if (v < 0.3) lagenbild(ctx, i, o.x, o.y - 26 * s2(v / 0.3), 0, 1, 1 - s2(lin(0.1, 0.3, v)));
    const random = prng(400 + k * 13);
    for (let j = 0; j < 9; j++) {
      const [a, b, c] = [random(), random(), random()];
      const w = lin(0.02 + 0.16 * a, 0.72 + 0.28 * a, v);
      if (w <= 0 || w >= 1) continue;
      const [zx, zy] = DISK2[(j + k) % 3];
      const e = w < 0.5 ? 2 * w * w : 1 - 2 * (1 - w) ** 2;
      const x0 = o.x + ((j + 0.5) / 9 - 0.5) * o.w * 0.94;
      const px = mix(x0, zx, e) + 46 * Math.sin(w * 3.1) * (b - 0.5) * 3;
      const py = mix(o.y, zy, e) - 130 * Math.sin(w * 3.1) * (0.4 + c);
      blatt4(ctx, px, py, mix(96, 20, e * e), 1.4 * (b - 0.5) * Math.sin(w * 3.1) + 0.3 * Math.sin(w * 6 + j), 0.35 + 0.5 * Math.abs(Math.sin(w * 7 + j)), [['#2c5560', '#24485a', '#345c5c'][(j + k) % 3], ['#a4cdb8', '#8fc0b4', '#b5d6b4'][j % 3]], s2(w * 9) * s2((1 - w) * 8));
    }
  }
  // die drei tragen ab: ihr Licht liegt auf der Spitze
  const wach = (k) => s2(lin(s.w('all three') - 0.25 + 0.14 * k, s.w('all three') + 0.25 + 0.14 * k, t));
  const zieht = s2(lin(los - 0.3, los + 0.2, t)) * (1 - s2(lin(fertig + 0.2, fertig + 0.8, t)));
  DISK2.forEach(([x, y, r], k) => {
    const yy = y + 5 * Math.sin(t * 1.1 + k * 2);
    if (zieht > 0) { ctx.save(); ctx.globalCompositeOperation = 'screen'; const top = lageOrt(BLEIBT + 2); form(ctx, [[x - r * 0.5, yy], [x + r * 0.5, yy], [top.x + 190, top.y], [top.x - 190, top.y]], null, sh(x, yy, top.x, top.y + 60, P.c2, 0.34 * zieht, 1.2)); ctx.restore(); }
    ki(ctx, KIS[k], x, yy, r, { t, wach: 0.35 + 0.65 * Math.round(wach(k) * 8) / 8, spricht: 0.7 * Math.round(6 * wach(k) * (1 - lin(los, los + 0.4, t))) / 6, tuch: 1, name: 'unten', schrift: 32, an: 1 });
  });
  lampe(ctx, 1240, 52, 250, { kegel: [760, 930], t, farbe: '#ffd28a' });
  // Schrift auf dem Papier
  kr(ctx, 'TODAY’S CRIME', 960, 872, 118, { font: 'serif', align: 'center', sp: 6, a: 0.95 });
  const cut = BERG.y - BLEIBT * LAGE;
  const halb = BERG.y - BERG.h / 2;
  const h = s2(lin(s.w('more than half') - 0.2, s.w('more than half') + 0.5, t));
  if (h > 0) {
    gestrichelt(ctx, [[110, halb], [1880, halb]], rgba(KREIDE, 0.75), 4.5, { u: h });
    blass(ctx, h, (c) => { kr(c, 'HALF', 116, halb - 18, 36, {}); });
    strich(ctx, [[BERG.x - 470 * h, cut - 3], [BERG.x + 470 * h, cut - 3]], '#ffe3a0', 6);
    halo(ctx, BERG.x, cut, 620, '#ffcf7a', 0.4 * h, { flat: 0.22 });
    const list = spoken(s.T, 'more than', 'half', s.a).map((one) => ({ ...one, w: one.w.toUpperCase() }));
    words(ctx, t, list, BERG.x, cut + 84, { size: 84, align: 'center', color: '#fff3cf', sp: 2 });
    blass(ctx, s2(lin(s.we('half') + 0.1, s.we('half') + 0.6, t)), (c) => type(c, 'BY THEIR OWN GUESS', BERG.x, halb + 44, { size: 28, font: 'sans', weight: 700, sp: 7, align: 'center', color: '#cfe2c4' }));
  }
  LEUTE2.forEach(([x, hh], i) => personF(ctx, x, 966 + (i % 2) * 10, hh * 2, { ...crowd(i + 1), t: t + i, back: 1, l: i < 2 ? 0.2 : 1, r: i < 2 ? 1 : 0.2, nod: 0.6 }));
  personF(ctx, 1590, 984, 104, { ...du, t, back: 1, l: 1, r: 0.2, nod: 0.8 });
}
// 4.01 ⇒ 4.02: der Staub löst sich, fällt, wird im Fallen zu Papier und häuft sich zum Berg
const nach402 = wird('staub', (ctx, u, A, B, t, s) => {
  const e = q4(u);
  if (A) legt(ctx, A, [0, 0], [0, -H * e]);
  if (B) legt(ctx, B, [0, 0], [0, H * (1 - e)]);
  { ctx.save(); const y = H * (1 - e); const g = ctx.createLinearGradient(0, y - 90, 0, y + 90); g.addColorStop(0, rgba(DUNKEL1, 0)); g.addColorStop(0.5, DUNKEL1); g.addColorStop(1, rgba(DUNKEL1, 0)); ctx.fillStyle = g; ctx.fillRect(0, y - 90, W, 180); ctx.restore(); }
  const random = prng(71);
  for (let i = 0; i < 150; i++) {
    const [a, b, c, d] = [random(), random(), random(), random()];
    const v = lin(0.02 + 0.3 * a, 0.62 + 0.36 * a, u);
    if (v <= 0 || v >= 1) continue;
    const lage = lageOrt(Math.floor(b * BERG.lagen));
    const [x0, y0] = [200 + 1500 * c, 180 + 420 * d];
    const [x1, y1] = [lage.x + (c - 0.5) * lage.w * 0.9, lage.y];
    const fallt = v * v * (1.6 - 0.6 * v);
    blatt4(ctx, mix(x0, x1, s2(v)) + 40 * Math.sin(v * 7 + i), mix(y0, y1, fallt), mix(5, 92, s2(lin(0.1, 0.75, v))), 0.7 * Math.sin(v * 5 + i * 2), Math.cos(v * 9 + i), v < 0.3 ? ['#dfe5d2', '#eef2e2'] : [['#2c5560', '#24485a', '#345c5c'][i % 3], ['#a4cdb8', '#8fc0b4', '#b5d6b4'][i % 3]], s2(v * 6) * s2((1 - v) * 7));
  }
  void t; void s;
}, { lead: 0.48, dur: 1.15, abB: 0.1, bisA: 0.93 });

// ══ 4.03 · oben auf der Schnittkante: wo der Rest war, ist Himmel ══
const K3 = 1.95;
const BLICK3 = [BERG.x, BERG.y - BLEIBT * LAGE];
const ORT3 = [930, 716];
const nach3 = ([x, y]) => [ORT3[0] + (x - BLICK3[0]) * K3, ORT3[1] + (y - BLICK3[1]) * K3];
const KAM3 = { x: 1560, y: 372, size: 470 };
function h403(ctx, t, s) {
  standbild(ctx, 's4 403 ort', (c) => {
    boden402(c, '403', true);
    // Wolkenbänke, tief und flach
    for (const [x, y, w, h] of [[250, 610, 620, 44], [1500, 570, 760, 52], [760, 540, 420, 30]]) form(c, (q) => q.ellipse(x, y, w / 2, h / 2, 0, 0, 7), null, sh(0, y + h * 0.6, 0, y - h * 0.5, '#fff3cc', 0.35));
    scaled(c, ORT3[0], ORT3[1], K3, (q) => { q.translate(-BLICK3[0], -BLICK3[1]); papierberg(q, { bis: BLEIBT, von: BLEIBT - 9 }); });
    form(c, rect(-40, ORT3[1] + 60, W + 80, 400), null, sh(0, H + 40, 0, ORT3[1] + 60, '#04101a', 0.85));
  });
  // der Umriss dessen, was fehlt
  const w = s2(lin(s.w('lot less') - 0.55, s.w('lot less') + 0.45, t));
  const linie = spitze().map(nach3);
  gestrichelt(ctx, linie, rgba('#0c2a34', 0.8), 6, { u: w, strich: 30, luecke: 22 });
  const list = spoken(s.T, 'less', 'crime', s.a).map((one) => ({ ...one, w: one.w.replace(',', '').toUpperCase() }));
  words(ctx, t, list, 905, 452, { size: 150, align: 'center', color: '#12303a' });
  if (traeger !== 'leute') leute403(ctx, t, s);
  if (traeger !== 'kamera') kamera(ctx, KAM3.x, KAM3.y + 2 * Math.sin(t * 0.7), KAM3.size, { yaw: -52, pitch: 15, von: 10, tuch: 1, wind: 0.7, warm: 0.7, halter: { art: 'mast', nach: [330, 330] }, t });
}
/** Leute gehen auf der Kante spazieren */
function leute403(ctx, t, s) {
  const leute = [[-60, 1, 208, 6], [250, 1, 196, 2], [388, 1, 206, 9], [1110, -1, 200, 4], [1244, -1, 212, 7]];
  leute.forEach(([x0, way, h, who], i) => {
    const x = x0 + way * 46 * (t - s.a);
    const y = ORT3[1] + 4 + (i % 2) * 5;
    wurf(ctx, x, y, h, [way * 30 + (x - 930) * 0.16, 74], (c) => personS(c, 0, 0, 1000, { look: flatLook('#0d2630'), hair: crowd(who).hair, ph: schritt(46 * (t - s.a), h), amp: 0.9 }), 0.5);
    personS(ctx, x, y, h, { ...crowd(who), flip: way < 0, ph: schritt(46 * (t - s.a), h), amp: 0.9, t: t + i, l: x < 930 ? (way > 0 ? 0.15 : 1) : (way > 0 ? 1 : 0.15), r: x < 930 ? (way > 0 ? 1 : 0.15) : (way > 0 ? 0.15 : 1) });
  });
  { const x = 760 + 30 * (t - s.a); personS(ctx, x, ORT3[1] + 8, 214, { ...du, ph: schritt(30 * (t - s.a), 214), amp: 0.8, t, l: 0.2, r: 0.9, nod: 0.5 }); }
}
// 4.02 ⇒ 4.03: die Kamera steigt auf die Schnittkante, dieselben Lagen bleiben an ihrem Platz
const nach403 = wird('leute', (ctx, u, A, B, t, s) => {
  const e = q4(u);
  const k = Math.exp(mix(0, Math.log(K3), e));
  const [x, y] = [mix(BLICK3[0], ORT3[0], (k - 1) / (K3 - 1)), mix(BLICK3[1], ORT3[1], (k - 1) / (K3 - 1))];
  if (A) legt(ctx, A, BLICK3, [x, y], k);
  if (B) bandAuf(ctx, y, 1100 * c3i(lin(0.36, 0.92, u)), '#ffe3a0', (c) => legtWeit(c, B, ORT3, [x, y], k / K3)); // der Himmel geht an der Schnittkante auf
  const da = s2(lin(0.55, 0.96, u)); // die Leute steigen erst auf die Kante, wenn der Himmel offen ist: nie steht jemand ohne Kopf da
  if (da > 0) innen(ctx, rect(-40, -40, W + 80, y + 10 + 40 + 120 * s2(lin(0.8, 1, da))), (c) => { c.translate(x, y); c.scale(k / K3, k / K3); c.translate(-ORT3[0], -ORT3[1] + 240 * (1 - da)); leute403(c, t, s); });
}, { lead: 0.45, dur: 1.2, abB: 0.34, bisA: 0.93 });

// ══ 4.04 · die Werkstatt: ein langer Tisch aus Licht, Pläne, Leute mit goldenen Stiften ══
const RAUM = stage({ x: 0, h: 1.95, d: 5, yh: 372, f: 1120 });
const PLATTE = stage({ x: 0, h: 1.05, d: 5, yh: 372, f: 1120 }); // dieselbe Kamera, Boden = Tischplatte
const TISCH = [[-1.05, -3.75], [-1.05, 3.1], [1.05, 3.1], [1.05, -3.75]].map(([x, z]) => PLATTE.pt(x, 0, z));
const PLAN4 = (() => { const [x0, y0] = RAUM.pt(-2.3, 4.1, 4); const [x1, y1] = RAUM.pt(2.3, 1.62, 4); return [x0, y0, x1 - x0, y1 - y0]; })();
/** Papierbahn mit einem Plan aus Linien, 300 × 1500, von unten nach oben */
const bahn = (n) => art(`s4 bahn ${n}`, 300, 1500, (c) => {
  form(c, rect(0, 0, 300, 1500), '#f3ead2', sh(0, 0, 300, 0, '#fffdf0', 0.5), sh(300, 0, 200, 0, '#c9b48c', 0.4));
  const random = prng(60 + n);
  c.strokeStyle = '#48658a'; c.lineWidth = 5;
  for (let k = 0; k < 6; k++) {
    const y = 40 + k * 245;
    const kind = (k + n) % 3;
    c.beginPath();
    if (kind === 0) { for (const x of [40, 120, 200]) { c.rect(x, y + 60, 62, 70); c.moveTo(x - 6, y + 60); c.lineTo(x + 31, y + 22); c.lineTo(x + 68, y + 60); } }
    if (kind === 1) { c.moveTo(20, y + 90); c.lineTo(280, y + 90); c.moveTo(20, y + 130); c.lineTo(280, y + 130); for (const x of [70, 150, 230]) { c.moveTo(x, y + 90); c.lineTo(x, y + 20); c.lineTo(x + 24, y + 20); } }
    if (kind === 2) { c.arc(110, y + 80, 56, 0, 7); c.moveTo(130, y + 80); c.arc(110, y + 80, 20, 0, 7); c.rect(190, y + 30, 80, 100); }
    c.stroke();
    c.fillStyle = 'rgba(72,101,138,.5)';
    for (let i = 0; i < 3; i++) c.fillRect(24, y + 160 + i * 20, 110 + 130 * random(), 6);
  }
});
const LEUTE4 = [[-1.72, -1.35, 1.74, 3], [-1.72, 0.35, 1.68, 8], [-1.74, 2.0, 1.72, 5], [1.76, 0.2, 1.7, 10], [1.76, 1.75, 1.76, 1]];
const BANK4 = { x: 1716, y: 1180, h: 740 };
const HAKEN4 = [[-0.62, -2.2], [-0.62, -0.2], [0.1, 0.9], [0.66, -0.35], [0.62, 1.5], [-0.05, -1.2]];
function ort404(c, i) { // der Ort hinter dem Plan: nachmittags, zwei Kinder gehen allein heim. Einheiten wie der Bildschirm
  const [x, y, w, h] = PLAN4;
  void i;
  flaeche(c, '404 tag', Math.floor(x), Math.floor(y), Math.ceil(w) + 2, Math.ceil(h) + 2, (px, py) => 0.35 + 0.65 * fall(px, py, x + w * 0.55, y + h * 0.35, 380, 0.8), [[0, '#6b8f8a'], [0.4, '#c7c98c'], [0.75, '#ffdc92'], [1, '#fff6d4']]);
  const g = y + h * 0.62;
  for (const [px, ww, a, f] of [[x + 52, 150, 1, 'petrol'], [x + 178, 110, 3, 'pflaume'], [x + w - 50, 170, 2, 'schiefer'], [x + w - 190, 104, 1, 'backstein']]) haus(c, px, g + 10, ww, { art: a, farbe: f, tag: 0.7, tuer: 1, lampe: px < 960 ? 'r' : 'l', stark: 0.9 });
  form(c, [[x - 4, g + 4], [x + w + 4, g + 4], [x + w + 4, y + h + 4], [x - 4, y + h + 4]], '#8f9a6a', sh(0, g, 0, y + h, '#e8d38c', 0.7));
  form(c, [[x + w * 0.5, g + 4], [x + w * 0.58, g + 4], [x + w * 0.86, y + h + 4], [x + w * 0.2, y + h + 4]], '#f2dcaa', sh(0, y + h, 0, g, '#c79a68', 0.6));
}
function h404(ctx, t, s) {
  const S = RAUM;
  standbild(ctx, 's4 404 raum', (c) => {
    const zurueck = [S.pt(-4.4, 4.6, 4), S.pt(4.4, 4.6, 4), S.pt(4.4, 0, 4), S.pt(-4.4, 0, 4)];
    const nahL = [S.pt(-4.4, 4.6, -3.4), S.pt(-4.4, 0, -3.4)]; const nahR = [S.pt(4.4, 4.6, -3.4), S.pt(4.4, 0, -3.4)];
    form(c, rect(-40, -40, W + 80, H + 80), '#0a1d20');
    form(c, [zurueck[0], nahL[0], nahL[1], zurueck[3]], '#14342f', sh(zurueck[0][0], 400, 0, 500, '#4f7d62', 0.8), sh(-60, 0, 300, 100, '#06161a', 0.9));
    form(c, [zurueck[1], nahR[0], nahR[1], zurueck[2]], '#122f2d', sh(zurueck[1][0], 400, W, 500, '#47735c', 0.75), sh(W + 60, 0, 1620, 100, '#06161a', 0.9));
    form(c, [zurueck[3], zurueck[2], nahR[1], nahL[1]], '#1a3a35', sh(960, 560, 960, 1100, '#8f9a62', 0.6), sh(960, 1100, 960, 700, '#081a1c', 0.7));
    form(c, zurueck, '#1d4a40', sh(960, 480, 960, 0, '#7fa070', 0.75), sh(960, -40, 960, 160, '#0a2424', 0.8));
    for (const z of [-1.5, 0.4, 2.3]) for (const side of [-1, 1]) { const [ax, ay] = S.pt(side * 4.38, 3.6, z); const [bx, by] = S.pt(side * 4.38, 1.4, z + 0.9); const [, ay2] = S.pt(side * 4.38, 3.6, z + 0.9); const [, by1] = S.pt(side * 4.38, 1.4, z); form(c, [[ax, ay], [bx, ay2], [bx, by], [ax, by1]], '#d8d0b2', sh(bx, by, ax, ay, '#6f8a74', 0.7)); } // Pläne an den Seitenwänden
    // Schatten der Tischbeine und Leute auf dem Boden
    form(c, [S.pt(-1.5, 0, -3), S.pt(-1.2, 0, 3), S.pt(1.2, 0, 3), S.pt(1.5, 0, -3)], 'rgba(4,14,18,.7)');
  });
  // der Plan an der Rückwand und der Ort darin
  const [px, py, pw, ph] = PLAN4;
  const gut = s2(lin(s.w('good') - 0.15, s.w('everybody') + 0.25, t));
  form(ctx, rect(px - 14, py - 10, pw + 28, ph + 24), HOLZ4.dunkel, sh(0, py + ph, 0, py, HOLZ4.hell, 0.6));
  standbild(ctx, 's4 404 plan', (c) => { form(c, rect(px, py, pw, ph), '#efe4c6', sh(0, py + ph, 0, py + ph * 0.3, '#fff8e0', 0.7)); for (let k = 0; k < 5; k++) { const x = px + 40 + k * (pw - 80) / 4.4; c.strokeStyle = '#48658a'; c.lineWidth = 4; c.strokeRect(x, py + ph * 0.42, 70, ph * 0.22); c.beginPath(); c.moveTo(x - 8, py + ph * 0.42); c.lineTo(x + 35, py + ph * 0.25); c.lineTo(x + 78, py + ph * 0.42); c.moveTo(px + pw * 0.52, py + ph * 0.66); c.lineTo(px + pw * 0.24, py + ph - 8); c.moveTo(px + pw * 0.58, py + ph * 0.66); c.lineTo(px + pw * 0.84, py + ph - 8); c.stroke(); } });
  if (gut > 0) {
    innen(ctx, rect(px, py + ph * (1 - gut) - 2, pw, ph * gut + 4), (c) => {
      standbild(c, 's4 404 ort', (q) => innen(q, rect(px - 1, py - 1, pw + 2, ph + 2), ort404));
      const g = lin(s.w('good'), s.b, t);
      [[0.47, 108, WHO.child], [0.57, 96, crowd(8)]].forEach(([u, h, who], i) => {
        const y = mix(py + ph * 0.985, py + ph * 0.84, g); const x = px + pw * mix(u, u - 0.005, g); const hh = h * mix(1, 0.84, g);
        wurf(c, x, y, hh, [-16 + 10 * i, 30], (q) => personF(q, 0, 0, 1000, { look: flatLook('#7a5c4a'), back: 1 }), 0.8);
        personF(c, x, y, hh, { look: who.look, hair: who.hair, back: 1, t: t + i, ph: t * 0.95 + i * 0.3, amp: 0.9, l: 0.7, r: 0.7 });
        form(c, (q) => q.roundRect(x - hh * 0.11, y - hh * 0.72, hh * 0.22, hh * 0.25, hh * 0.04), i ? '#d79f38' : '#3f8069', sh(0, y - hh * 0.72, 0, y - hh * 0.5, '#fff0b8', 0.6));
      });
    });
    halo(ctx, px + pw / 2, py + ph / 2, 560, '#ffdf9a', 0.5 * gut, { flat: 0.8 });
    if (gut < 1) box(ctx, px, py + ph * (1 - gut) - 3, pw, 5, '#fff6d8');
  }
  // der Tisch
  if (traeger !== 'tisch') tischplatte(ctx, TISCH);
  standbild(ctx, 's4 404 bahnen', (c) => { for (const [x, n] of [[-0.72, 0], [0, 1], [0.72, 2]]) bodenbild(c, PLATTE, bahn(n), [x - 0.3, x + 0.3], [-3.7, 2.9], { fein: 2, a: 0.96 }); });
  const [f0, f1] = [TISCH[0], TISCH[3]];
  form(ctx, [f0, f1, [f1[0], f1[1] + 90], [f0[0], f0[1] + 90]], '#b0702a');
  // die drei zeichnen, wenn jemand fragt
  const fragt = s2(lin(s.w('keeps') - 0.15, s.w('asking') + 0.2, t));
  const zeichnet = lin(s.w('asking') - 0.1, s.w('these') + 0.2, t);
  const scheiben = [[356, 208, 112, -0.7, -0.9], [1566, 208, 112, 0.7, -0.7], [960, 66, 46, 0, 1.6]];
  scheiben.forEach(([x, y, r, tx, tz], k) => {
    const yy = y + 4 * Math.sin(t + k * 2);
    const z = tz + 0.9 * (zeichnet - 0.5) + 0.1 * Math.sin(t * 5 + k);
    const ziel = PLATTE.pt(tx + 0.16 * Math.sin(t * 3.1 + k), 0, z);
    if (fragt > 0) {
      ctx.save(); ctx.globalCompositeOperation = 'screen';
      form(ctx, [[x - r * 0.3, yy], [x + r * 0.3, yy], [ziel[0] + 5, ziel[1]], [ziel[0] - 5, ziel[1]]], null, sh(x, yy, ...ziel, P.c1, 0.35 * fragt * (1 - lin(0.95, 1, zeichnet) * 0.7), 0.9)); ctx.restore();
      halo(ctx, ...ziel, 60, P.c1, 0.9 * fragt * (1 - lin(0.95, 1, zeichnet)), { flat: 0.5 });
      const spur = Array.from({ length: 16 }, (_, i) => { const u = (i / 15) * zeichnet; return PLATTE.pt(tx + 0.2 * Math.sin(u * 13 + k), 0, tz - 0.45 + 0.9 * u); });
      if (zeichnet > 0.05) strich(ctx, spur, '#1f9fc0', 5);
    }
    ki(ctx, KIS[k], x, yy, r, { t, wach: 1, denkt: fragt * 0.8, tuch: 1, dreh: k === 0 ? 0.35 : k === 1 ? -0.35 : 0 });
  });
  // Leute im Kreis, sie prüfen
  const prueft = s.w('checks');
  LEUTE4.map((one, i) => [...one, i]).sort((a, b) => b[1] - a[1]).forEach(([x, z, h, who, i]) => {
    const [fx, fy] = S.pt(x, 0, z);
    const stufe = Math.round(24 * s2(lin(prueft - 0.4, prueft + 0.35, t))); // gemalt in 24 feinen Stufen, sonst stehen sie
    const hh = h * S.k(z);
    ctx.drawImage(art(`s4 404 leute ${i} ${stufe}`, hh, hh * 1.1, (c) => personS(c, hh / 2, hh * 1.05, hh, { ...crowd(who), flip: x > 0, arms: 'desk', bow: 0.12 + 0.005 * stufe, t: i * 1.7, l: 0.12, r: 1, front: 1, nod: -0.5 })), fx - hh / 2, fy - hh * 1.05);
  });
  // goldene Haken auf dem Papier
  HAKEN4.forEach(([x, z], i) => {
    const u = lin(prueft - 0.05 + 0.13 * i, prueft + 0.25 + 0.13 * i, t);
    if (u <= 0) return;
    const p = [[-0.13, 0.02], [-0.04, -0.2], [0.19, 0.42]].map(([dx, dz]) => PLATTE.pt(x + dx, 0, z + dz));
    const line = spline([p[0], p[1]], 6).concat(spline([p[1], p[2]], 10)).slice(0, Math.max(2, Math.ceil(17 * u)));
    strich(ctx, line.map(([a, b]) => [a + 2, b + 3]), 'rgba(90,50,20,.5)', PLATTE.k(z) * 0.05);
    strich(ctx, line, '#e39a1f', PLATTE.k(z) * 0.042);
  });
  du404(ctx, t, s);
}
function tischplatte(ctx, quad) {
  form(ctx, quad, '#ffd27a', sh((quad[1][0] + quad[2][0]) / 2, quad[1][1], (quad[0][0] + quad[3][0]) / 2, quad[0][1], '#fff4cc', 0.85), sh(quad[0][0], quad[0][1], mix(quad[0][0], quad[3][0], 0.25), quad[0][1], '#d98a2c', 0.5), sh(quad[3][0], quad[3][1], mix(quad[0][0], quad[3][0], 0.75), quad[3][1], '#d98a2c', 0.5));
  halo(ctx, (quad[0][0] + quad[2][0]) / 2, mix(quad[1][1], quad[0][1], 0.4), 900, '#ffd890', 0.42, { flat: 0.6 });
}
/** Bevor die Kamera kommt, richtest du dich auf */
const richtet = (t, s) => s2(lin(s.b - 0.95, s.b - 0.45, t));
/** Du auf der Bank am Rand, hakst eine Zeile ab */
function du404(ctx, t, s, a = 1) {
  void a;
  const { x, y, h } = BANK4;
  const versucht = s.w('try');
  const v = lin(versucht - 0.05, versucht + 0.4, t);
  const bankY = y - 0.262 * h;
  form(ctx, rect(x - 150, bankY, 420, 34), HOLZ4.grund, sh(x - 160, bankY, x + 60, bankY + 20, HOLZ4.hell, 0.9), sh(0, bankY + 38, 0, bankY + 12, HOLZ4.tief, 0.8));
  form(ctx, rect(x + 60, bankY + 34, 40, 260), HOLZ4.dunkel, sh(x + 60, 0, x + 84, 0, HOLZ4.hell, 0.4));
  // das Blatt vor dir auf der Tischkante
  const [bx, by] = [1392, 872];
  form(ctx, [[bx - 150, by + 64], [bx - 92, by - 46], [bx + 106, by - 46], [bx + 84, by + 64]], '#fffaf0', sh(bx + 90, by + 60, bx - 60, by - 40, '#d9bd8c', 0.5));
  for (let i = 0; i < 3; i++) { const yy = by - 26 + i * 30; strich(ctx, [[bx - 60 - i * 12, yy], [bx + 74 - i * 5, yy]], '#6f86a6', 5); form(ctx, rect(bx - 96 - i * 13, yy - 9, 20, 18), '#cfd8dc'); }
  const line = [[bx - 118, by + 26], [bx - 108, by + 40], [bx - 76, by + 2]];
  if (v > 0) strich(ctx, v < 0.4 ? [line[0], [mix(line[0][0], line[1][0], v / 0.4), mix(line[0][1], line[1][1], v / 0.4)]] : [line[0], line[1], [mix(line[1][0], line[2][0], (v - 0.4) / 0.6), mix(line[1][1], line[2][1], (v - 0.4) / 0.6)]], '#e39a1f', 9);
  if (traeger !== 'du') personS(ctx, x, y, h, { ...du, flip: true, sit: 1, arms: 'desk', bow: (0.2 + 0.05 * s2(lin(versucht - 0.3, versucht, t))) * (1 - richtet(t, s)), t, l: 0.12, r: 1, front: 1, nod: -0.7 * (1 - richtet(t, s)) });
}
// 4.03 ⇒ 4.04: hinein in das Tuch, bis es das Bild füllt. Der Stoff strafft sich und ist die leuchtende Tischplatte
const nach404 = wird(null, (ctx, u, A, B, t) => {
  const e = s2(u); const x = mix(W + 60, -TUCH4 - 80, e); // linke Kante des Tuchs: links noch der Himmel, rechts schon die Werkstatt
  if (A) legt(ctx, A, [KAM3.x, KAM3.y], [KAM3.x, KAM3.y], 1 + 0.18 * e);
  const saum = (px, v) => Array.from({ length: 13 }, (_, i) => [px + 34 * Math.sin(i * 0.9 + t * 5 + v) + 90 * Math.sin((i / 12) * Math.PI), -40 + ((H + 80) * i) / 12]);
  const [l, re] = [saum(x, 0), saum(x + TUCH4, 1.4)];
  if (B) innen(ctx, [...re, [W + 400, H + 40], [W + 400, -40]], (c) => legt(c, B, [960, 540], [960 + 0.12 * Math.max(0, x + TUCH4), 540], 1.14 - 0.14 * e));
  innen(ctx, [...l, ...re.toReversed()], (c) => { c.drawImage(art('s4 404 tuch', TUCH4 + 320, H + 80, (q) => { q.translate(160, 40); tuch(q, 'flaeche', { x: 960, y: 540, winkel: 28, t: 446 }); }), x - 160, -40); c.translate(x, 0); form(c, rect(TUCH4 - 200, -40, 330, H + 80), null, sh(TUCH4 + 90, 0, TUCH4 - 160, 0, '#7a4a1c', 0.8)); });
}, { lead: 0.55, dur: 1.25, an: 0.05, aus: 0.05, bisA: 0.72, abB: 0.3 });
const TUCH4 = 760;

// ══ 4.06, 4.07 · du rückst zur Seite, neben dir ist Platz ══
/** Der Ort im Plan, groß: x, y, w, h. Dasselbe Bild wie an der Wand in 4.04 */
const ortBild = (c, x, y, w) => { const [px, py, pw] = PLAN4; scaled(c, x, y, w / pw, (q) => { q.translate(-px, -py); innen(q, rect(px, py, pw, PLAN4[3]), ort404); }); };
const SITZ6 = { y: 1092, h: 1180 };
const platz6 = (t, s) => 960 - 420 * s2(lin(s.w('looking') - 0.3, s.w('looking') + 0.35, t)) - 40 * s2(lin(s.w('looking') - 0.55, s.w('looking') - 0.25, t));
function bank6(c) {
  form(c, [[-40, 676], [1960, 676], [1960, 884], [-40, 884]], HOLZ4.grund, sh(0, 660, 0, 880, '#ffd9a0', 0.85), sh(-60, 800, 700, 780, HOLZ4.dunkel, 0.55), sh(0, 890, 0, 850, HOLZ4.hell, 0.5));
  const random = prng(46);
  for (let i = 0; i < 15; i++) { const y = 690 + 184 * random() ** 0.8; const x = -60 + 1900 * random(); const l = 260 + 620 * random(); strich(c, [[x, y], [x + l * 0.5, y + 5 * (random() - 0.5)], [x + l, y + 3]], 'rgba(60,28,18,.32)', 1.6 + 2.6 * lin(676, 884, y)); }
  form(c, rect(-40, 884, 2000, 92), HOLZ4.dunkel, sh(0, 880, 0, 920, HOLZ4.hell, 0.75), sh(0, 980, 0, 930, HOLZ4.tief, 0.9));
  form(c, rect(-40, 976, 2000, 140), '#081416');
}
function stift407(ctx, t, s) {
  const rollt = xo(lin(s.r('4.07') - 0.12, s.r('4.07') + 0.7, t));
  const [x, y, l, d] = [mix(1330, 1250, rollt), mix(716, 792, rollt), mix(620, 1010, rollt), mix(58, 132, rollt)];
  const dreh = -(1 - rollt) * 4 * Math.PI + 0.62 * (1 - rollt);
  form(ctx, [[x - l * 0.52, y + d * 0.42], [x + l * 0.5, y + d * 0.42], [x + l * 0.46, y + d * 1.05], [x - l * 0.5, y + d * 1.05]], null, sh(0, y + d * 0.3, 0, y + d * 1.1, 'rgba(34,14,14,1)', 0.8));
  stift(ctx, x, y, l, d, { dreh, winkel: mix(-3.4, -1.2, rollt), text: 'SUBSCRIBE' });
  return rollt;
}
function h406(ctx, t, s) {
  standbild(ctx, 's4 406 raum', (c) => {
    flaeche(c, '406 wand', -40, -40, W + 80, 760, (x, y) => 0.16 + 0.8 * fall(x, y, 960, 330, 760, 0.8), [[0, TAF.tief], [0.3, TAF.dunkel], [0.6, TAF.grund], [0.85, '#8d9a60'], [1, '#ffdc98']]);
    form(c, rect(330, 34, 1260, 620), HOLZ4.dunkel, sh(960, 340, 340, 40, '#ffcf86', 0.5));
    ortBild(c, 350, 54, 1220);
    halo(c, 960, 330, 900, '#ffdf9a', 0.55, { flat: 0.7 });
  });
  { // die beiden Kinder sind schon fast zu Hause
    const g = lin(s.a - 0.5, s.b, t);
    [[1000, WHO.child, 0], [1078, crowd(8), 1]].forEach(([x, who, i]) => personF(ctx, x - 8 * g, mix(640, 604, g), mix(196, 172, g) * (i ? 0.9 : 1), { look: who.look, hair: who.hair, back: 1, t: t + i, ph: t * 0.95 + i * 0.3, amp: 0.9, l: 0.7, r: 0.7 }));
  }
  standbild(ctx, 's4 406 bank', bank6);
  const x = platz6(t, s);
  // Licht auf dem freien Platz
  const frei = s2(lin(s.w('looking') - 0.2, s.w('looking') + 0.4, t));
  if (frei > 0) { ctx.save(); ctx.globalCompositeOperation = 'screen'; form(ctx, [[960, 676], [1700, 676], [1880, 884], [900, 884]], null, orb(1330, 730, 520, '#ffc870', 0.4 * frei)); ctx.restore(); }
  if (traeger !== 'du') {
    du406(ctx, t, x, SITZ6.y, SITZ6.h, 1, s);
    if (traeger !== 'stift') { ctx.save(); ctx.globalAlpha *= s2(lin(s.w('looking') - 0.35, s.w('looking') - 0.05, t)); stift407(ctx, t, s); ctx.restore(); }
  }
}
/** Du von hinten auf der Bank, die Beine verdeckt sie */
function du406(ctx, t, x, y, h, u, s) {
  const foot = y - 0.275 * h;
  wurf(ctx, x, foot - 4, h * 0.6, [40, 96], (c) => form(c, (q) => q.roundRect(-190, -300, 380, 330, 120), '#000'), 0.6);
  ctx.save();
  ctx.beginPath(); ctx.rect(-100, -200, W + 200, foot + 200 + 14); ctx.clip();
  personT(ctx, x, y, h, { ...du, t, u, side: -1, back: 1, sit: 1, legs: 0, head: s ? u : u, look2: s ? 0.75 * s2(lin(s.w('looking') + 0.1, s.w('looking') + 0.5, t)) : 0, l: 0.55, r: 0.85, shade: 0.72 });
  ctx.restore();
}
// 4.05 ⇒ 4.06: die Kamera geht auf deine Bank zu, du drehst dich zum Licht, der Tisch bleibt zurück
const nach406 = wird('du', (ctx, u, A, B, t, s) => {
  const e = q4(u);
  const [x0, y0, h0] = [BANK4.x, BANK4.y, BANK4.h];
  const k = Math.exp(mix(0, Math.log(SITZ6.h / h0), e));
  const [x, y] = [mix(x0, platz6(t, s), e), mix(y0, SITZ6.y, e)];
  if (u <= 0.47) legtWeit(ctx, A, [x0, y0], [x, y], k);
  const auf = s2(lin(0.26, 0.46, u));
  if (auf > 0) legtWeit(ctx, B, [platz6(t, s), SITZ6.y], [x, mix(y + 40, y, e)], mix(1.12, 1, e), auf);
  // zuerst die Seite wie in 4.05, dann die Drehung
  const drehung = s2(lin(0.12, 0.85, u));
  if (u < 0.34) blass(ctx, 1 - s2(lin(0.14, 0.34, u)), (c) => { c.save(); c.translate(x, y); c.scale(k, k); c.translate(-x0, -y0); du404nur(c, t); c.restore(); });
  const an = s2(lin(0.02, 0.14, u));
  if (an > 0) blass(ctx, an, (c) => { if (u < 0.999) personT(c, x, y, h0 * k, { ...du, t, u: drehung, side: -1, back: 1, sit: 1, legs: 0, l: 0.55, r: 0.85, shade: 0.72 }); });
  if (auf > 0) { const foot = SITZ6.y - 0.275 * SITZ6.h; blass(ctx, s2(lin(0.5, 0.72, u)), (c) => innen(c, rect(-40, foot + 12, W + 80, 500), (z) => legtWeit(z, B, [platz6(t, s), SITZ6.y], [x, mix(y + 40, y, e)], mix(1.12, 1, e)))); }
}, { lead: 0.42, dur: 1.05, an: 0.05, aus: 0.08, bisA: 0.47, abB: 0.25 });
const du404nur = (ctx, t) => personS(ctx, BANK4.x, BANK4.y, BANK4.h, { ...du, flip: true, sit: 1, arms: 'desk', bow: 0, t, l: 0.12, r: 1, front: 1, nod: 0 });

// ══ 4.08 bis 4.10 · die Werkbank: die ganze Straße ist ein Schuhkarton ══
const KISTE = { x: 700, y: 846, w: 1010, h: 520 };
const fahrt8 = (t, s) => 620 * glideU(lin(s.r('4.09') - 0.42, s.r('4.09') + 0.42, t)) + 1080 * glideU(lin(s.r('4.10') - 0.5, s.r('4.10') + 0.4, t));
const glideU = (u) => c3i(clamp(u * 2)) * 0.5 + (u > 0.5 ? 0.5 * c3o(clamp(u * 2 - 1)) : 0);
const STR8 = stage({ x: 0, h: 0.95, d: 6, yh: 640, f: 620, cx: 560 });
function werkbank(c, a, b) { // Tischplatte in Weltbreite
  form(c, [[a, 752], [b, 752], [b, 1000], [a, 1000]], HOLZ4.grund, sh(0, 740, 0, 990, '#ffcf92', 0.7), sh(0, 1010, 0, 940, HOLZ4.dunkel, 0.6));
  const random = prng(48);
  for (let i = 0; i < 46; i++) { const y = 764 + 226 * random(); const x = a + (b - a) * random(); const l = 200 + 560 * random(); strich(c, [[x, y], [x + l * 0.5, y + 6 * (random() - 0.5)], [x + l, y + 2]], 'rgba(60,28,18,.3)', 1.5 + 3 * lin(752, 1000, y)); }
  form(c, [[a, 1000], [b, 1000], [b, 1120], [a, 1120]], HOLZ4.dunkel, sh(0, 996, 0, 1030, HOLZ4.hell, 0.8), sh(0, 1100, 0, 1040, HOLZ4.tief, 0.8));
}
function h408(ctx, t, s) { // s = 4.08, trägt bis 4.10
  const cam = fahrt8(t, s);
  const wand = memo('s4 408 wand', () => art('s4 408 wand bild', 3800, 800, (c) => {
    flaeche(c, '408 wand', 0, 0, 3800, 800, (x, y) => 0.14 + 0.62 * fall(x, y, 820, 420, 760, 0.8) + 0.6 * fall(x, y, 1700, 480, 520, 0.9) + 0.72 * fall(x, y, 2560, 380, 640, 0.8), [[0, TAF.tief], [0.35, TAF.dunkel], [0.65, TAF.grund], [0.88, '#7f9a66'], [1, '#e8cc88']]);
    for (let x = 0; x < 3800; x += 236) form(c, rect(x, 0, 5, 800), 'rgba(4,16,15,.55)', sh(x + 5, 0, x, 0, '#6fae90', 0.2));
    // Regal und Werkzeug an der Wand
    for (const [x, w] of [[1240, 620]]) { form(c, rect(x, 232, w, 26), HOLZ4.grund, sh(0, 226, 0, 250, HOLZ4.hell, 0.9), sh(0, 262, 0, 246, HOLZ4.tief, 0.8)); [[40, 'petrol', 1], [190, 'pflaume', 0], [350, 'schiefer', 2], [500, 'blau', 4]].forEach(([dx, f, a]) => haus(c, x + dx + 40, 232, 108, { art: a, farbe: f, tag: 0.4, stark: 0.9, lampe: 'r' })); }
    for (const [x, y, r, w] of [[150, 170, -4, 200], [380, 236, 3, 170], [2060, 210, 4, 200], [3080, 230, -5, 220]]) { c.save(); c.translate(x, y); c.rotate(r * RAD); form(c, rect(-w / 2 + 8, -w * 0.65 + 12, w, w * 1.3), 'rgba(2,10,10,.5)'); form(c, rect(-w / 2, -w * 0.65, w, w * 1.3), '#efe4c6', sh(-w / 2, -w * 0.6, w * 0.2, w * 0.3, '#fffaf0', 0.7), sh(w / 2, w * 0.7, 0, 0, '#a99a78', 0.6)); c.drawImage(bahn(x % 3), 0, 0, 300, 480, -w * 0.4, -w * 0.52, w * 0.8, w * 1.04); c.restore(); }
  }));
  ctx.save();
  ctx.translate(-cam, 0);
  ctx.drawImage(wand, -40 + cam * 0.06, 0);
  // das Kind hinter dem Tisch
  if (cam < 1880) {
    const blaest = s2(lin(s.w('films') - 0.35, s.w('films'), t)) * (1 - s2(lin(s.r('4.09') - 0.6, s.r('4.09') - 0.25, t)));
    const schaut = s2(lin(s.r('4.09') - 0.35, s.r('4.09') + 0.3, t));
    const kx = mix(1730 - 26 * blaest, 1590, schaut);
    const o = { look: WHO.child.look, hair: WHO.child.hair, t };
    if (schaut <= 0) personS(ctx, kx, 1400, 1080, { ...o, flip: true, arms: 'desk', bow: 0.03 + 0.05 * blaest, lean: 2 * blaest, front: 1, nod: -0.05, l: 1, r: 0.3 });
    else personT(ctx, kx, 1400, 1080, { ...o, u: schaut, side: -1, l: 0.85, r: 0.35, nod: -0.55 * schaut });
  }
  ctx.drawImage(art('s4 408 tisch', 3800, 400, (c) => { c.translate(40, -720); werkbank(c, -40, 3760); }), -40, 720);
  if (cam < 1420) kiste408(ctx, t, s);
  if (cam < 100) {
    const blaest = s2(lin(s.w('films') - 0.35, s.w('films'), t)) * (1 - s2(lin(s.r('4.09') - 0.6, s.r('4.09') - 0.25, t)));
    if (blaest > 0) for (let i = 0; i < 5; i++) { // der Hauch
      const v = (((t - s.a) * 1.15 + i * 0.2) % 1);
      const y = 494 + (i - 2) * 17;
      const px = (q) => mix(1545, 1080, q);
      const line = Array.from({ length: 8 }, (_, j) => { const q = clamp(v - 0.24 + (j / 7) * 0.24); return [px(q), y + (i - 2) * 26 * q + 9 * Math.sin(q * 9 + i)]; });
      strich(ctx, line, rgba('#f2f7ea', 0.75 * blaest * Math.sin(Math.PI * v)), 5);
    }
  }
  if (traeger !== 'stift') stift408(ctx, t);
  if (cam > 0) knoten409(ctx, t, s);
  if (cam > 260) zettel410(ctx, t, s);
  ctx.restore();
  lampe(ctx, 1010 - cam * 0.2, 60, 230, { kegel: [900, 900], t });
}
const stift408 = (ctx, t, y = 700, dreh = 0.35) => {
  form(ctx, [[110, 868], [150, 868], [330, 914], [270, 914]], 'rgba(34,14,14,.5)');
  innen(ctx, rect(-40, -200, 400, 1068), (c) => stift(c, 130, y, 560, 74, { winkel: 90, dreh, text: '', spitz: 1 }));
  for (const [dx, dy, r] of [[-34, 6, 9], [30, 10, 7], [52, 2, 5], [-54, 14, 6], [8, 16, 8]]) form(ctx, (q) => q.ellipse(130 + dx, 866 + dy, r * 1.6, r, 0.4, 0, 7), '#e9c08c', sh(0, 866 + dy + r, 0, 866 + dy - r, HOLZ4.dunkel, 0.5));
  void t;
};
function kiste408(ctx, t, s) {
  const { x, y, w, h } = KISTE;
  const [x0, y0] = [x - w / 2, y - h];
  form(ctx, [[x0 + 20, y - 4], [x0 + w - 10, y - 4], [x0 + w + 150, y + 66], [x0 + 120, y + 66]], 'rgba(34,14,14,.45)');
  ctx.drawImage(art('s4 408 kiste', w + 200, h + 120, (c) => {
    c.translate(-x0 + 100, -y0 + 80);
    // Deckel lehnt dahinter
    form(c, [[x0 + 40, y0 - 60], [x0 + w - 90, y0 - 74], [x0 + w - 60, y0 + 40], [x0 + 20, y0 + 40]], '#a8794a', sh(0, y0 - 80, 0, y0 + 20, '#f0cd98', 0.6));
    form(c, rect(x0, y0, w, h), '#c08f5a', sh(x0, y0, x0 + w * 0.5, y0 + h * 0.6, '#ffe0ae', 0.85), sh(x0 + w, y, x0 + w * 0.6, y0 + h * 0.5, '#6d4426', 0.8));
    const [ix, iy, iw, ih] = [x0 + 44, y0 + 40, w - 88, h - 66];
    innen(c, rect(ix, iy, iw, ih), (q) => {
      q.save(); q.translate(x - 560, y - 846);
      q.drawImage(himmel('s4 kiste', 1100, 640, [420, 520], 0.6, [[0, '#0a1140'], [0.45, '#16286c'], [0.75, '#2f55ae'], [1, '#7ea0e6']]), 0, 330);
      halo(q, 520, 660, 420, P.amber, 0.7);
      form(q, rect(0, 638, 1200, 300), '#263a86', sh(560, 640, 560, 860, '#f0b468', 0.6), sh(1100, 800, 700, 700, '#0d1546', 0.8));
      strassenzug(q, STR8, { seite: -1, x: 5.6, seed: 4, hoehe: 0.62, bis: 50, warm: [30, 0.9], licht: (a, b) => +((a * 5 + b * 3) % 5 === 0), tuer: (a) => +(a % 3 === 1) });
      strassenzug(q, STR8, { seite: 1, x: 7, seed: 9, von: 5, hoehe: 0.62, bis: 50, warm: [30, 0.9], licht: (a, b) => +((a * 5 + b * 3) % 5 === 0), tuer: (a) => +(a % 4 === 2) });
      laterne(q, ...STR8.pt(-3.9, 0, 6), 4 * STR8.k(6), { nach: 1, kegel: 0.6 });
      q.restore();
      // Schatten der Pappwände innen
      form(q, rect(ix, iy, iw, ih), null, sh(ix - 10, 0, ix + 70, 0, '#050a22', 0.75), sh(0, iy - 10, 0, iy + 70, '#050a22', 0.8), sh(ix + iw + 10, 0, ix + iw - 60, 0, '#050a22', 0.6));
    });
    form(c, [[x0, y - 26], [x0 + w, y - 26], [x0 + w, y], [x0, y]], '#d9ae74', sh(0, y - 30, 0, y - 6, '#fff0cc', 0.8));
    c.save(); c.translate(x0 + w - 128, y0 + 24); type(c, 'STREET 1:87', 0, 0, { size: 27, font: 'sans', weight: 800, sp: 2, align: 'center', color: '#5a3418' }); c.restore();
  }), x0 - 100, y0 - 80);
  // die kleine Figur aus Pappe: du
  personF(ctx, x + 40, y - 34, 132, { ...du, back: 1, l: 0.9, r: 0.2 });
  const wind = 0.4 + 1.6 * s2(lin(s.w('films') - 0.3, s.w('films') + 0.35, t)) * (1 - 0.6 * s2(lin(s.r('4.09') - 0.2, s.r('4.09') + 0.6, t)));
  innen(ctx, rect(x - 400, y - 800, 1000, 822), (q) => kamera(q, x + 236, y - 336, 420, { yaw: -54, pitch: 14, von: 16, tuch: 1, wind: Math.round(wind * 20) / 20, warm: 0.7, halter: { art: 'mast', nach: [120, 306] }, t }));
  form(ctx, (q) => q.ellipse(x + 288, y + 20, 74, 17, 0, 0, 7), HOLZ4.dunkel);
  form(ctx, (q) => { q.ellipse(x + 288, y + 8, 74, 17, 0, 0, 7); }, HOLZ4.grund, sh(x + 220, y - 6, x + 300, y + 20, '#ffe0ae', 0.9));
  innen(ctx, rect(x + 240, y - 60, 110, 68), (q) => kamera(q, x + 236, y - 336, 420, { yaw: -54, pitch: 14, von: 16, tuch: 0, warm: 0.7, halter: { art: 'mast', nach: [120, 306] }, t: 0 }));
}
/** Zwei Hände zeigen den Knoten, der halbe liegt zum Nachmachen daneben */
function knoten409(ctx, t, s) {
  const ein = s2(lin(s.r('4.09') - 0.15, s.r('4.09') + 0.55, t));
  const zieht = s2(osc(t, 1.5, 0.2) * 0.5 + 0.5);
  const raus = s2(lin(s.r('4.10') - 0.5, s.r('4.10') + 0.05, t));
  const [kx, ky] = [1590, 800 + 560 * (1 - ein) + 420 * raus];
  const d = 150 + 34 * zieht;
  form(ctx, [[kx - 300, 900], [kx + 220, 900], [kx + 330, 950], [kx - 190, 950]], null, sh(kx, 890, kx, 960, 'rgba(34,14,14,1)', 0.5 * ein));
  // der halbe Knoten
  const hx = 2010;
  form(ctx, [[hx - 150, 880], [hx + 150, 880], [hx + 190, 912], [hx - 110, 912]], 'rgba(34,14,14,.4)');
  tuch(ctx, 'schnur', { von: [hx - 150, 878], bis: [hx + 74, 800], dick: 38, durch: -10, t: 0 });
  tuch(ctx, 'schnur', { von: [hx - 74, 800], bis: [hx + 150, 878], dick: 38, durch: 12, t: 0 });
  tuch(ctx, 'schnur', { von: [hx - 78, 806], bis: [hx + 78, 806], dick: 36, durch: -34, t: 0 });
  for (const side of [-1, 1]) tuch(ctx, 'schnur', { von: [kx + side * 30, ky], bis: [kx + side * (d + 40), ky - 26], dick: 58, durch: 10, t });
  tuch(ctx, 'knoten', { x: kx, y: ky, gross: 148 - 16 * zieht, winkel: 30, t, wind: 0.2, enden: 0.34 });
  for (const side of [-1, 1]) {
    const o = { look: WHO.du.look, side: side > 0 ? 'right' : 'left', pose: POSE.pinch, yaw: 40, pitch: 0, roll: -52, l: side > 0 ? 0.9 : 0.4, r: side > 0 ? 0.3 : 0.9, top: 0.7, shade: 0.6, elbow: null };
    const size = 440;
    const picture = art(`s4 hand409 ${side}`, 1000, 1000, (c) => { const [x, y] = [500, 470]; const spitz = aim([x, y], 'index', size, o); hand(c, ...spitz, size, { ...o, elbow: [spitz[0] + side * 230, 1240] }); });
    ctx.drawImage(picture, kx + side * (d + 22) - 500, ky - 34 - 470 + 6);
  }
}
const ZET10 = { x: 2660, y: 372, w: 900 };
/** Zettel mit Nadel */
function zettelAn(ctx, x, y, w, u = 1, winkel = -2, hand0 = 1) {
  form(ctx, [[x - w * 0.47, y - w * 0.17], [x + w * 0.52, y - w * 0.19], [x + w * 0.53, y + w * 0.27], [x - w * 0.45, y + w * 0.29]], 'rgba(2,10,10,.45)');
  ctx.save(); ctx.translate(x, y); ctx.rotate(winkel * RAD); ctx.scale(w / 900, w / 900);
  ctx.drawImage(art('s4 zettel410', 960, 480, (c) => {
    c.translate(480, 240);
    form(c, [[-450, -210], [450, -210], [450, 150], [390, 210], [-450, 210]], '#f1e6c8', sh(-460, -220, 100, 120, '#fffdf2', 0.9), sh(460, 220, 100, 0, '#b39c74', 0.55));
    form(c, [[450, 150], [390, 210], [392, 152]], '#c9b48c', sh(450, 150, 392, 200, '#fff6de', 0.7));
    c.strokeStyle = 'rgba(72,101,138,.35)'; c.lineWidth = 3;
    for (let k = 0; k < 4; k++) { c.beginPath(); c.moveTo(-420, -90 + k * 84); c.lineTo(420 - (k === 3 ? 60 : 0), -90 + k * 84); c.stroke(); }
    type(c, 'WAITLIST', 0, 16, { size: 150, font: 'serif', align: 'center', sp: 4, color: '#2b1a2c' });
    type(c, 'PINNED COMMENT', 0, 134, { size: 64, font: 'sans', weight: 800, sp: 5, align: 'center', color: '#1d5044' });
  }), -480, -240);
  const k = xo(u);
  ctx.translate(420 * (1 - hand0), 800 * (1 - hand0)); // die Nadel kommt mit der Hand
  form(ctx, [[4, -166], [40 + 90 * (1 - k), -140 + 60 * (1 - k)], [34 + 90 * (1 - k), -130 + 60 * (1 - k)]], 'rgba(34,14,14,.55)');
  form(ctx, (q) => q.arc(0 + 40 * (1 - k), -170 - 60 * (1 - k), 27 + 20 * (1 - k), 0, 7), MESS.grund, sh(-22, -196, 10, -164, MESS.licht, 0.95), sh(24, -144, 0, -170, MESS.dunkel, 0.9));
  ctx.restore();
}
function zettel410(ctx, t, s) {
  const drin = s.w('pinned') + 0.05;
  const u = lin(drin - 0.28, drin, t);
  const kommt = s2(lin(drin - 0.75, drin - 0.15, t));
  if (traeger !== 'zettel') zettelAn(ctx, ZET10.x, ZET10.y, ZET10.w, u, -2 + 3 * Math.exp(-Math.max(0, t - drin) * 6) * Math.sin(Math.max(0, t - drin) * 22) * (t > drin ? 1 : 0), kommt);
  // auf dem Tisch: Pappe, aus der noch Häuser werden
  ctx.drawImage(art('s4 410 pappe', 1000, 330, (c) => {
    form(c, [[60, 300], [940, 300], [1000, 330], [130, 330]], 'rgba(34,14,14,.4)');
    [[150, 'backstein', 1, 190], [372, 'petrol', 2, 200], [600, 'pflaume', 3, 200], [828, 'schiefer', 0, 160]].forEach(([x, f, a, w]) => haus(c, x, 304, w, { art: a, farbe: f, tag: 0.55, tuer: 1, stark: 0.95, warm: 0.7, lampe: 'l' }));
  }), 2170, 590);
  const weg = s2(lin(drin + 0.12, drin + 0.62, t));
  if (weg < 1 && kommt > 0) {
    const o = { look: WHO.du.look, side: 'right', pose: POSE.point, yaw: 60, roll: -20, l: 0.9, r: 0.15, top: 0.8, shade: 0.7 };
    const ziel = [ZET10.x + 18 + 40 * (1 - u) + 420 * (1 - kommt) + 500 * weg, ZET10.y - 168 - 50 * (1 - u) + 800 * (1 - kommt) + 900 * weg];
    const size = 560;
    const picture = art('s4 hand410', 1100, 1300, (c) => { const p = aim([400, 90], 'index', size, o); hand(c, ...p, size, { ...o, elbow: [p[0] + 420, 1700] }); });
    ctx.drawImage(picture, ziel[0] - 400, ziel[1] - 90);
  }
}
// 4.07 ⇒ 4.08: der Stift stellt sich auf, dreht sich und bohrt sich in die Werkbank
const nach408 = wird('stift', (ctx, u, A, B, t) => {
  const e = q4(lin(0, 0.8, u));
  legt(ctx, A, [0, 0], [-W * 0.9 * c3i(lin(0.1, 0.75, u)), 60 * e], 1);
  const auf = c3o(lin(0.22, 0.85, u));
  if (auf > 0) { const x = W * (1 - auf); innen(ctx, rect(x, -40, W + 80, H + 80), (c) => legt(c, B, [0, 0], [x * 0.35, 0], 1)); form(ctx, rect(x - 26, -40, 26, H + 80), HOLZ4.dunkel, sh(x, 0, x - 26, 0, HOLZ4.hell, 0.8)); }
  const steht = s2(lin(0.05, 0.62, u));
  const bohrt = s2(lin(0.66, 1, u));
  const [x, y] = [mix(1250, 130, s2(lin(0.05, 0.75, u))), mix(mix(792, 520, Math.sin(Math.PI * 0.5 * lin(0, 0.6, u))), 700, bohrt) - 40 * Math.sin(Math.PI * lin(0.2, 0.8, u))];
  innen(ctx, u > 0.66 ? rect(-400, -600, W + 800, 1468) : rect(-400, -600, W + 800, 2400), (c) => stift(c, x, y, mix(1010, 560, steht), mix(132, 74, steht), { winkel: mix(-1.2, 90, steht), dreh: 0.35 * u + 16 * Math.PI * c3o(lin(0.3, 1, u)) - 16 * Math.PI, text: u < 0.3 ? 'SUBSCRIBE' : '' }));
  if (u > 0.68) for (let i = 0; i < 9; i++) { const v = lin(0.68 + 0.02 * i, 1, u); const a = -0.3 - i * 0.29; form(ctx, (q) => q.ellipse(130 + Math.cos(a) * 130 * v, 862 + Math.sin(a) * 120 * v + 190 * v * v - 30 * v, 11, 6, i, 0, 7), rgba('#e9c08c', 1 - v ** 4)); }
}, { lead: 0.42, dur: 1.05, an: 0.05, aus: 0.06 });

// ══ 4.11, 4.12 · die drei Tafeln, und das Schild hängt schief ══
const TINTE = ['#ffeab8', '#8fe0c0', '#a3bff5'];
const TAFELN = [[126, 372, 520, 300], [700, 372, 520, 300], [1274, 372, 520, 300]];
const ZEILEN = ['THEFT', 'ROBBERY', 'CAR THEFT', 'MURDER', '', ''];
const WERTE = [[0.6, 0.8, 0.65], [0.5, 0.65, 0.55], [0.3, 0.45, 0.35], [0.45, 0.75, 0.6], [0.8, 0.85, 0.75], [0.8, 0.75, 0.75]];
/** Eine kleine Tafel: Zeilen mit Strichen als Worten und Balken in der Kreide dieser KI. Maße wie die große in 4.13 (1780 × 1027 → 520 × 300) */
const kleineTafel = (k) => art(`s4 kleine tafel ${k}`, 600, 380, (c) => {
  tafel(c, `411 ${k}`, 40, 34, 520, 300, { licht: [[640, -60, 460], [300, -60, 460], [-40, -60, 460]][k], rahmen: 18, stark: 0.9 });
  const random = prng(30 + k);
  for (let i = 0; i < 6; i++) {
    const y = 34 + 58 + i * 44;
    let x = 58;
    while (x < 58 + 60 + 60 * random()) { const l = 14 + 26 * random(); strich(c, [[x, y + 6], [x + l * 0.4, y - 5], [x + l * 0.7, y + 6], [x + l, y - 2]], rgba(TINTE[k], 0.85), 3); x += l + 9; }
    c.drawImage(kreidebalken(TINTE[k], 60, i), 0, 0, 1100, 72, 200, y - 11, 330, 22);
  }
  staub(c, `411 ${k}`, [40, 250, 520, 90], [[70, 292, 540, 288, 26], [90, 318, 520, 312, 20]], { a: 0.8 });
});
const SCHILD11 = { x: 960, y: 176, w: 960, h: 0.232 };
/** Pappschild END CRIME, dem das E abfällt. kipp in Grad, e = 1 das E sitzt noch */
function schild11(ctx, kipp, e) {
  const { x, y, w, h } = SCHILD11;
  const top = y - (w * h) / 2;
  zettel(ctx, x, y, w, { text: ' ', oese: 'oben', schnur: 420, hoch: h, winkel: kipp });
  ctx.save(); ctx.translate(x, top); ctx.rotate(kipp * RAD);
  const style = { size: 158, font: 'serif', color: '#2b1a2c', sp: 6 };
  const full = widthOf(ctx, 'END CRIME', style); const eW = widthOf(ctx, 'E', style);
  type(ctx, 'ND CRIME', -full / 2 + eW, 166, style);
  if (e) type(ctx, 'E', -full / 2, 166, style);
  else { ctx.globalAlpha *= 0.5; type(ctx, 'E', -full / 2, 166, { ...style, color: '#f3cf97' }); }
  ctx.restore();
}
const EORT = () => [SCHILD11.x - 290, 176]; // Mitte des E auf dem Schild
const buchstabeE = (ctx, x, y, size, rot, rand = 1) => {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  const o = { size, font: 'serif' };
  const d = size * 0.034 * rand;
  for (let i = 0; i < 12 && rand; i++) type(ctx, 'E', -size * 0.27 + Math.cos(i * 0.524) * d + d * 0.7, size * 0.36 + Math.sin(i * 0.524) * d + d * 0.9, { ...o, color: '#9a6a3c' });
  for (let i = 0; i < 12 && rand; i++) type(ctx, 'E', -size * 0.27 + Math.cos(i * 0.524) * d, size * 0.36 + Math.sin(i * 0.524) * d, { ...o, color: '#ffe6b6' });
  type(ctx, 'E', -size * 0.27, size * 0.36, { ...o, color: '#2b1a2c' });
  ctx.restore();
};
const DU11 = { x: 772, y: 968, h: 560 };
function du411(ctx, t, s) {
  // du gehst hin, bückst dich, hebst das E auf
  const heb = s2(lin(s.w('sounded') - 0.55, s.w('sounded') - 0.1, t)) ; // Hand am Boden
  const hoch = s2(lin(s.w('sounded') + 0.02, s.w('sounded') + 0.6, t));
  const geht = lin(s.a + 0.2, s.w('crime') - 0.42, t);
  const x = mix(1180, DU11.x, s2(geht));
  const buck = heb * (1 - hoch);
  wurf(ctx, x, DU11.y, DU11.h, [(x - 960) * 0.35, 70], (c) => personS(c, 0, 0, 1000, { look: flatLook('#0b0f12'), flip: true, bow: 1.05 * buck, arms: 'carry', hold: Math.max(heb, hoch) }), 0.6);
  personS(ctx, x, DU11.y, DU11.h, { ...du, flip: true, t, ph: schritt(1180 - x, DU11.h), amp: 0.85 * Math.sin(Math.PI * geht), arms: 'carry', hold: Math.max(heb, hoch), low: 0.9 * buck, bow: 1.05 * buck, nod: mix(-0.1, -0.5, hoch) + 0.12 * Math.sin(t * 1.4) * hoch, front: 1, l: 0.5, r: 0.9 });
}
function h411(ctx, t, s) { // s = 4.11, trägt bis Ende 4.12
  standbild(ctx, 's4 411 raum', (c) => {
    flaeche(c, '411 wand', -40, -40, W + 80, 880, (x, y) => 0.12 + 0.8 * fall(x, y, 960, 40, 900, 0.66), [[0, TAF.tief], [0.3, '#15342e'], [0.6, '#2f5a48'], [0.85, '#7f9566'], [1, '#e2c98a']]);
    form(c, rect(-40, 806, W + 80, 34), HOLZ4.dunkel, sh(960, 800, 200, 830, HOLZ4.hell, 0.7));
    flaeche(c, '411 boden', -40, 838, W + 80, 290, (x, y) => 0.12 + 0.7 * fall(x, y, 960, 900, 820, 0.22), [[0, '#0b0f12'], [0.4, '#3a2a22'], [0.75, '#8a5f3a'], [1, '#e0b070']]);
    for (const [k, y] of [860, 890, 932, 990, 1066].entries()) box(c, -40, y, W + 80, 2 + k * 0.7, 'rgba(20,10,12,.35)');
  });
  if (traeger !== 'tafeln') TAFELN.forEach(([x, y], k) => ctx.drawImage(kleineTafel(k), x - 40, y - 34));
  KIS.forEach((name, k) => { if (traeger !== 'tafeln') ki(ctx, name, TAFELN[k][0] + 260, 750, 46, { t, name: null, tuch: 1, wach: 0.8 }); });
  if (traeger !== 'zettel' && traeger !== 'tafeln') zettelAn(ctx, 1150, 660, 130, 1, 5);
  const faellt = s.w('crime') - 0.02; // auf „crime“
  const v = lin(faellt, faellt + 0.62, t);
  const [ex, ey] = EORT();
  const boden = 962;
  const kipp = t < faellt ? 0 : 5.2 * spring(t - faellt, 1.2, 2.4);
  schild11(ctx, kipp, t < faellt ? 1 : 0);
  lampe(ctx, 960, 34, 190, { kegel: [1000, 900], t });
  if (traeger !== 'tafeln') du411(ctx, t, s);
  const liegt = [604, boden];
  const hebt = s2(lin(s.w('sounded') + 0.02, s.w('sounded') + 0.6, t));
  if (hebt > 0 && traeger !== 'tafeln') buchstabeE(ctx, mix(liegt[0], 668, hebt), mix(boden - 44, 632, hebt), mix(158, 214, hebt), mix(1.5, -0.1 + 0.035 * Math.sin(t * 1.1), hebt));
  else if (t >= faellt && traeger !== 'tafeln') {
    const y = v < 0.72 ? mix(ey, boden - 44, (v / 0.72) ** 2) : boden - 44 - 46 * Math.sin(Math.PI * lin(0.72, 1, v));
    const rot = v < 0.72 ? 1.2 * (v / 0.72) : mix(1.2, 1.5, lin(0.72, 1, v));
    const px = mix(ex, liegt[0], v);
    form(ctx, (q) => q.ellipse(px + 10, boden, 80 * v, 12 * v, 0, 0, 7), 'rgba(8,6,10,.5)');
    buchstabeE(ctx, px, y, 158, rot);
  }
}
// 4.10 ⇒ 4.11: Rückzug. Der Zettel bleibt an seiner Nadel, die Wand um ihn wird die mittlere Tafel
const nach411 = wird('zettel', (ctx, u, A, B) => {
  const e = q4(u);
  const k = Math.exp(mix(0, Math.log(130 / 900), e));
  const [x, y] = [mix(960, 1150, e), mix(372, 660, e)];
  legtWeit(ctx, B, [1150, 660], [x, y], Math.exp(mix(Math.log(3.4), 0, e)));
  // die alte Wand wird um den Zettel herum kleiner und verschwindet hinter ihm
  const weg = s2(lin(0.45, 0.95, u));
  const [l, o, re, un] = [mix(990, 440, weg), mix(400, 150, weg), mix(990, 440, weg), mix(740, 200, weg)].map((v) => v * k);
  if (u < 0.97) { innen(ctx, rect(x - l, y - o, l + re, o + un), (c) => legt(c, A, [960, 372], [x, y], k)); ctx.save(); ctx.strokeStyle = HOLZ4.grund; ctx.lineWidth = 26 * k + 4; ctx.strokeRect(x - l, y - o, l + re, o + un); ctx.restore(); }
  zettelAn(ctx, x, y, 900 * k, 1, mix(-2, 5, e));
}, { lead: 0.5, dur: 1.15, an: 0.05, aus: 0.06 });

// ══ 4.13, 4.14 · alle drei Listen übereinander ══
const BR = { x: 70, y: 62, w: 1780, h: 700, x0: 610, breit: 1140, y0: 196, step: 100, dick: 58 };
const HEUTE = BR.x0 + BR.breit;
const zeileY = (i) => BR.y0 + i * BR.step;
/** Der längste Balken liegt zuunterst */
const folge = (werte) => [0, 1, 2].sort((a, b) => werte[b] - werte[a]);
const fallzeit = (i) => (i === 2 ? [0.02, 1.0] : [0.06 + 0.05 * i, 0.72 + 0.05 * i]);
/** Anteil, der in Zeile i bei KI k noch da ist */
const rest = (i, k, seit) => { const [a, b] = fallzeit(i); const u = lin(a, b, seit); return mix(1, WERTE[i][k], i === 2 ? 1 - (1 - u) ** 2.4 : s2(u)); };
const balken = (ctx, k, x, y, w, h, a, seed = 1) => { const p = kreidebalken(TINTE[k], h, seed + k * 7); ctx.save(); ctx.globalAlpha *= a; ctx.drawImage(p, 0, 0, w, h + 12, x, y - 6, w, h + 12); ctx.restore(); };
const STAUB13 = [[130, 598, 1790, 590, 54], [160, 700, 1760, 694, 48], [700, 648, 1500, 640, 40]];
const wege13 = (t, s) => {
  const [a, hin, um, zur, da] = [s.a - 0.2, s.w('side by side') + 0.75, s.w('one line') - 0.35, s.w('one line') + 0.35, s.r('4.14') - 0.15];
  return kf(t, [[a + 0.5, DU11.x], [hin + 0.45, 1130, (x) => x], [um, 1180, s2], [zur, 1150, s2], [da, 800, s2]]);
};
function h413(ctx, t, s) { // s = 4.13, trägt 4.14
  standbild(ctx, 's4 413 ort', (c) => {
    flaeche(c, '413 wand', -40, -40, W + 80, 900, (x, y) => 0.14 + 0.6 * fall(x, y, 960, 60, 1000, 0.7), [[0, TAF.tief], [0.4, '#1c4238'], [0.8, '#6f8a5e'], [1, '#d9c488']]);
    tafel(c, '413', BR.x, BR.y, BR.w, BR.h, { licht: [960, 20, 1050], stark: 0.86, rahmen: 24 });
    flaeche(c, '413 boden', -40, 846, W + 80, 280, (x, y) => 0.12 + 0.66 * fall(x, y, 960, 900, 900, 0.2), [[0, '#0b0f12'], [0.4, '#3a2a22'], [0.75, '#8a5f3a'], [1, '#e0b070']]);
    for (const [k, y] of [868, 900, 946, 1010].entries()) box(c, -40, y, W + 80, 2 + k * 0.7, 'rgba(20,10,12,.35)');
    gestrichelt(c, [[HEUTE, 150], [HEUTE, 736]], rgba(KREIDE, 0.7), 4);
    kr(c, 'TODAY', HEUTE - 6, 134, 30, { align: 'center' });
    kr(c, 'CRIME LEFT AFTER TEN YEARS, THEIR OWN GUESSES', 118, 130, 28, { a: 0.8 });
    for (let i = 0; i < 4; i++) kr(c, ZEILEN[i], 118, zeileY(i) + 20, 56);
  });
  const seit = t - (s.w('fell') - 0.08);
  const hell = (i) => (i === 2 ? 1 : 1 - 0.5 * s2(lin(0.5, 0.95, seit)));
  for (let i = 0; i < 4; i++) for (const k of folge(WERTE[i])) balken(ctx, k, BR.x0, zeileY(i) - BR.dick / 2, BR.breit * rest(i, k, seit), BR.dick, 0.5 * hell(i), i);
  // die drei an ihren Balkenenden
  if (seit > 0) for (let k = 0; k < 3; k++) { const x = BR.x0 + BR.breit * rest(2, k, seit); ki(ctx, KIS[k], x + 6, zeileY(2) + (k === 2 ? 0 : 0), 27, { t, name: null, tuch: 0, wach: 1 }); }
  if (seit > 0) { // ein kleines Auto fährt mit hinunter
    const x = BR.x0 + BR.breit * rest(2, 1, seit) + 92;
    auto(ctx, x + 40, zeileY(2) + BR.dick / 2, 176, { lack: 'creme', flip: true, dreh: -x / 24, nach: -1 });
    const luft = 1 - lin(0.55, 1.0, seit);
    for (const [k, dy] of [[0, -40], [1, -18], [2, 6]].entries()) void dy, strich(ctx, [[x + 150, zeileY(2) - 24 + k * 22], [x + 150 + (180 - 30 * k) * luft, zeileY(2) - 24 + k * 22]], rgba(KREIDE, 0.7 * luft), 4);
  }
  staub(ctx, '413', [70, 520, 1780, 240], STAUB13, { a: 0.95 });
  const x = wege13(t, s);
  const v = (wege13(t + 0.02, s) - wege13(t - 0.02, s)) / 0.04;
  const links = t > s.w('one line') - 0.1;
  const dreht = s2(lin(s.r('4.14') - 0.2, s.r('4.14') + 0.35, t));
  const strecke = !links ? x + 90 : 1270 + 1180 - x;
  if (traeger !== 'tafeln' && traeger !== 'du') wurf(ctx, x, 1016, 400, [(x - 960) * 0.3, 60], (c) => personS(c, 0, 0, 1000, { look: flatLook('#0b0f12'), flip: links, ph: schritt(strecke, 400), amp: clamp(Math.abs(v) / 260) }), 0.6);
  if (traeger === 'tafeln' || traeger === 'du') return;
  if (dreht <= 0) personS(ctx, x, 1016, 400, { ...du, t, flip: links, ph: schritt(strecke, 400), amp: clamp(Math.abs(v) / 260), nod: 0.5, l: 0.7, r: 0.7, shade: 0.6 });
  else personT(ctx, x, 1016, 400, { ...du, t, u: dreht, side: links ? -1 : 1, back: 1, nod: 0.6, l: 0.7, r: 0.7, shade: 0.6 });
}
// 4.12 ⇒ 4.13: die drei Tafeln schieben sich übereinander wie Fensterscheiben und werden eine
const nach413 = wird('tafeln', (ctx, u, A, B, t, s) => {
  const e = q4(lin(0, 0.86, u));
  legt(ctx, A, [0, 0], [0, 0], 1);
  const auf = s2(lin(0.42, 0.8, u));
  if (auf > 0) legt(ctx, B, [0, 0], [0, 0], 1, auf);
  const da = 1 - s2(lin(0.72, 0.98, u));
  if (da > 0) [0, 2, 1].forEach((k) => {
    const [x, y, w, h] = TAFELN[k];
    const ek = q4(clamp(lin(0.02 + 0.06 * (k === 1 ? 0 : 1), 0.86, u)));
    const q = [mix(x, BR.x, ek), mix(y, BR.y, ek), mix(w, BR.w, ek), mix(h, BR.h, ek)];
    ctx.save(); ctx.globalAlpha *= da; ctx.drawImage(kleineTafel(k), 40, 34, 520, 300, ...q);
    ctx.strokeStyle = HOLZ4.grund; ctx.lineWidth = mix(18, 24, ek); ctx.strokeRect(...q); ctx.restore();
  });
  // du bleibst da: das E fällt dir aus den Händen, du drehst dich um und gehst zur großen Tafel
  const v = s2(lin(0.05, 0.9, u)); const [py, h] = [mix(DU11.y, 1016, v), mix(DU11.h, 400, v)]; const dreh = lin(0.05, 0.95, u);
  buchstabeE(ctx, 668 - 60 * u, 632 + 1500 * lin(0, 0.7, u) ** 2, 214, -0.1 - 1.4 * u);
  wurf(ctx, DU11.x, py, h, [(DU11.x - 960) * 0.33, 64], (c) => personF(c, 0, 0, 1000, { look: flatLook('#0b0f12') }), 0.6);
  personT(ctx, DU11.x, py, h, { ...du, t, u: dreh < 0.5 ? s2(dreh * 2) : s2(2 - dreh * 2), side: dreh < 0.5 ? -1 : 1, l: 0.6, r: 0.8, shade: 0.6 });
}, { lead: 0.5, dur: 1.15, an: 0.1, aus: 0.08 });

// ══ 4.15 bis 4.17 · ganz nah: zwei Balken, die fast nicht kürzer wurden ══
const NAH = { x0: 104, breit: 1670, zeilen: [[272, 236], [672, 636]], dick: 148 };
const werte15 = [WERTE[4], WERTE[5]];
const dunkel15 = (t, s) => s2(lin(s.r('4.16') - 0.08, s.r('4.16') + 0.4, t));
function h415(ctx, t, s) { // s = 4.15, trägt bis 4.17
  standbild(ctx, 's4 415 tafel', (c) => {
    flaeche(c, '415 tafel', -40, -40, W + 80, 1000, (x, y) => 0.22 + 0.66 * fall(x, y, 760, 260, 1050, 0.62), [[0, TAF.tief], [0.25, TAF.nacht], [0.5, TAF.dunkel], [0.78, TAF.grund], [1, TAF.hell]]);
    const random = prng(415);
    for (let i = 0; i < 6; i++) { const [x, y, l] = [1700 * random(), 120 + 740 * random(), 500 + 500 * random()]; form(c, [[x, y], [x + l, y - 30], [x + l, y + 60], [x, y + 90]], null, sh(x, y - 20, x + 10, y + 100, TAF.licht, 0.1)); }
    form(c, rect(-40, 926, W + 80, 50), HOLZ4.grund, sh(0, 920, 0, 960, HOLZ4.hell, 0.85), sh(0, 980, 0, 958, HOLZ4.dunkel, 0.9));
    form(c, rect(-40, 976, W + 80, 140), '#6d4228', sh(0, 1090, 0, 980, HOLZ4.hell, 0.6), sh(0, 970, 0, 1010, HOLZ4.tief, 0.85));
    for (const [x, l, f] of [[420, 190, '#f4efde'], [1330, 120, '#a9e2cf']]) { form(c, (q) => q.ellipse(x + 14, 1050, l * 0.52, 9, 0, 0, 7), 'rgba(18,10,14,.5)'); stueck(c, x, 1030, l, 40, 3, f); }
    gestrichelt(c, [[NAH.x0 + NAH.breit, 96], [NAH.x0 + NAH.breit, 890]], rgba(KREIDE, 0.7), 5, { strich: 30, luecke: 20 });
    kr(c, 'TODAY', NAH.x0 + NAH.breit - 10, 74, 36, { align: 'center' });
  });
  const dim = dunkel15(t, s);
  // es wird eine Stufe dunkler, nur auf den Balken bleibt Licht
  if (dim > 0) box(ctx, 0, 0, W, H, `rgba(3,9,22,${(0.5 * dim).toFixed(3)})`);
  const wischt = lin(s.a + 0.34, s.w('all three') + 0.06, t);
  const front = mix(60, 1960, wischt < 0.5 ? 2 * wischt ** 2 : 1 - 2 * (1 - wischt) ** 2);
  const frei2 = s2(lin(s.r('4.17') - 0.1, s.r('4.17') + 0.55, t));
  const reihe = (n, y) => {
    for (const k of folge(werte15[n])) balken(ctx, k, NAH.x0, y, NAH.breit * werte15[n][k], NAH.dick, 0.52, 20 + n);
  };
  const scheiben = (n, y, a) => blass(ctx, a, (c) => { const v = werte15[n]; const lage = n ? [6, 0, -72] : [0, 0, 0]; [0, 1, 2].forEach((k) => { const x = NAH.x0 + NAH.breit * v[k]; strich(c, [[x, y - 6], [x, y + NAH.dick + 6]], rgba(TINTE[k], 0.95), 5); ki(c, KIS[k], x + lage[k], y + NAH.dick / 2, 34, { t, name: null, tuch: 0, wach: 1 }); }); });
  if (traeger !== 'balken') {
    innen(ctx, rect(-40, 90, front + 40, 420), () => { reihe(0, NAH.zeilen[0][0]); });
    scheiben(0, NAH.zeilen[0][0], s2(lin(s.w('all three') - 0.1, s.w('all three') + 0.3, t)));
  }
  // Staub: rechts von der Hand liegt er noch
  const staubA = 1 - 0.35 * dim;
  if (front < 1930) innen(ctx, [[front, 80], [front + 26, 190], [front - 10, 300], [front + 30, 400], [front, 520], [2000, 520], [2000, 80]], (c) => staub(c, '415 a', [0, 90, W, 430], [[70, 330, 1890, 322, 150], [40, 220, 1300, 210, 60], [900, 440, 1900, 430, 50]], { a: 0.95 }));
  if (frei2 > 0 && traeger !== 'balken') blass(ctx, frei2, (c) => { void c; const m = traeger; void m; });
  if (frei2 > 0 && traeger !== 'balken') { innen(ctx, rect(-40, 480, 60 + 1960 * frei2, 440), () => reihe(1, NAH.zeilen[1][0])); scheiben(1, NAH.zeilen[1][0], s2(lin(s.w('right there') - 0.1, s.w('right there') + 0.3, t))); }
  if (frei2 < 1) blass(ctx, staubA * (1 - frei2), (c) => { c.save(); c.translate(0, 60 * frei2 ** 2); staub(c, '415 b', [0, 490, W, 430], [[70, 730, 1890, 722, 148], [300, 620, 1800, 612, 56], [60, 842, 1500, 836, 46]], { a: 0.95 }); c.restore(); });
  if (frei2 > 0 && frei2 < 1) blass(ctx, Math.sin(Math.PI * frei2), (c) => flocken(c, t, 90, { y: 520, h: 420, tempo: 260, gross: [1.4, 4], farbe: '#dfe5d2', seed: 5 }));
  // die Worte
  if (traeger !== 'balken') {
    const r = s2(lin(s.r('4.16') - 0.06, s.r('4.16') + 0.14, t));
    if (r > 0) kr(ctx, 'RAPE', NAH.x0, NAH.zeilen[0][1] - 8, 128, { a: r, weight: 800 });
    const gesagt = spoken(s.T, 'violence at', 'home', s.r('4.17') - 0.2);
    let x = NAH.x0;
    for (const one of gesagt) { const w = kr(ctx, one.w.toUpperCase(), x, NAH.zeilen[1][1] - 8, 128, { a: s2(lin(one.t - 0.06, one.t + 0.14, t)), weight: 800 }); x += (w || widthOf(ctx, one.w.toUpperCase(), { size: 128, font: 'sans', weight: 800, sp: 7.7 })) + 44; }
  }
  // deine Hand mit dem Schwamm
  const greift = s2(lin(s.a + 0.12, s.a + 0.44, t));
  if (wischt < 1 && greift > 0) {
    const o = { look: WHO.du.look, side: 'right', pose: POSE.flat, yaw: 28, pitch: 20, roll: -14, l: 0.9, r: 0.2, top: 0.8, shade: 0.7 };
    const size = 640;
    const picture = art('s4 hand415', 1300, 1500, (c) => hand(c, 500, 400, size, { ...o, elbow: [900, 1900] }));
    const auf = 70 * Math.sin(wischt * 15) * Math.sin(Math.PI * wischt);
    ctx.drawImage(picture, front - 500 + 60, 330 - 400 + auf + 900 * (1 - greift));
  }
}
// 4.14 ⇒ 4.15: hinein in die Zeile, die noch unter dem Staub liegt
const nach415 = wird('du', (ctx, u, A, B, t, s) => {
  const e = q4(u);
  const K = NAH.breit / BR.breit;
  const [pa, pb] = [[HEUTE, zeileY(4)], [NAH.x0 + NAH.breit, 346]];
  const k = Math.exp(mix(0, Math.log(K), e));
  const [x, y] = [mix(pa[0], pb[0], e), mix(pa[1], pb[1], e)];
  legt(ctx, A, pa, [x, y], k);
  bandAuf(ctx, y, 1080 * c3i(lin(0.15, 0.9, u)), rgba(KREIDE, 0.85), (c) => legtWeit(c, B, pb, [x, y], k / K)); // der Staub geht an der Zeile auf
  const dx = wege13(t, s); // du stehst vor der Tafel und bleibst unter uns zurück, ganz, nicht zerschnitten
  if (u < 0.75) personT(ctx, x + (dx - pa[0]) * k, y + (1016 - pa[1]) * k + 900 * c3i(lin(0.02, 0.75, u)), 400 * k, { ...du, t, u: 1, side: -1, back: 1, nod: 0.6, l: 0.7, r: 0.7, shade: 0.6 });
}, { lead: 0.42, dur: 1.05 });

// ══ 4.18 · dieselbe Straße, aber das Haus steht vorn, und sein Oberlicht ist dunkel ══
const GASSE18 = stage({ x: 0, h: 0.95, d: 6, yh: 792, f: 900, cx: 400 });
const TUER18 = { x: 1452, y: 916, h: 640 };
const BLASE18 = { x: 420, y: 648, w: 560 };
const HOME = { look: WHO.home.look, hair: WHO.home.hair };
const boden18 = (warm) => memo(`s4 418 boden ${warm}`, () => plate(W + 200, 400, (x, y) => {
  const [px, py] = [x - 100, y + 790];
  const depth = clamp((py - 792) / 290);
  if (warm) return 0.98 * Math.exp(-((Math.abs(px - 420 - 60 * depth) / (200 + 420 * depth)) ** 1.8)) * (1 - 0.6 * depth);
  return 0.14 + 0.22 * Math.exp(-((Math.hypot(px - 600, (py - 890) * 3) / 520) ** 1.6)) + 0.08 * (1 - depth);
}, warm ? [[0, '#5a3a3a', 0], [0.3, '#8a5340', 0.35], [0.65, '#d98f45', 0.8], [1, '#ffcf7a', 1]] : [[0, '#050822'], [0.35, '#101b4a'], [0.7, '#2f4c9a'], [1, '#6f8ed6']], { grain: 0.34, seed: warm }));
function haus418(c) { // die Hauswand ganz vorn
  const x0 = 1066;
  form(c, rect(x0, -40, 900, 1010), '#1a2256', sh(x0 - 20, 700, x0 + 520, 420, '#6b5a86', 0.75), sh(1980, 400, 1300, 500, '#080c2a', 0.85), sh(0, 980, 0, 640, '#080c2a', 0.6));
  for (let y = -30; y < 960; y += 44) { box(c, x0, y, 900, 5, 'rgba(5,8,32,.6)'); box(c, x0, y + 5, 620, 2, 'rgba(142,160,226,.16)'); }
  // Eckpfosten, im Licht der Blase
  form(c, rect(x0 - 24, -40, 62, 1010), '#2f3a7c', sh(x0 - 30, 660, x0 + 40, 560, '#ffb765', 0.85), sh(x0 + 44, 0, x0 + 16, 0, '#0b1036', 0.8));
  // Sockel und Weg
  form(c, rect(x0 - 24, 930, 920, 60), '#141a48', sh(x0 - 40, 930, x0 + 420, 960, '#7a6688', 0.6));
  form(c, [[1180, 1000], [1730, 1000], [1900, 1120], [1010, 1120]], '#1b2358', sh(1080, 1010, 1500, 1060, '#8c6f86', 0.65));
  // dunkles Fenster, angeschnitten
  form(c, rect(1770, 330, 220, 330), '#39427e', sh(1760, 400, 1900, 460, '#8f8ab0', 0.6));
  form(c, rect(1792, 352, 220, 288), '#070b28', sh(1780, 340, 1900, 560, '#24326e', 0.7));
  box(c, 1890, 352, 12, 288, '#39427e'); box(c, 1792, 484, 200, 10, '#39427e');
  // Hausnummernlos: eine Lampe, die nicht brennt
  form(c, [[1204, 420], [1240, 420], [1250, 500], [1194, 500]], '#0a0f33', sh(1190, 430, 1236, 480, '#7e86bc', 0.6));
  form(c, rect(1190, 408, 64, 12), '#39427e'); form(c, rect(1200, 500, 44, 10), '#39427e');
}
function strasse18(c, zeit) {
  c.drawImage(himmel('h01', W + 200, 960, [520, 900], 0.5, [[0, '#060a26'], [0.45, '#0c1648'], [0.75, '#1c3486'], [1, '#4a6fce']]), -100, -60);
  sterne(c, zeit, 130, 640, 5);
  halo(c, 400, 720, 560, P.amber, 0.55);
  form(c, [[230, 794], [230, 752], [270, 744], [310, 758], [350, 738], [400, 752], [450, 736], [500, 756], [570, 748], [570, 794]], '#6b4a63');
  const licht = (h, f) => +((h * 5 + f * 3) % 11 === 0);
  strassenzug(c, GASSE18, { seite: -1, x: 6.4, seed: 4, hoehe: 0.62, bis: 64, warm: [44, 1], licht, tuer: (h) => +(h % 4 === 1) });
  strassenzug(c, GASSE18, { seite: 1, x: 8.4, seed: 9, von: 7, hoehe: 0.62, bis: 64, warm: [44, 1], licht, tuer: (h) => +(h % 5 === 2) });
  c.drawImage(boden18(0), -100, 790);
  c.drawImage(boden18(1), -100, 790);
  for (const side of [-1, 1]) { const x = side * 4.4; form(c, [GASSE18.pt(x, 0, 60), GASSE18.pt(x + 0.28 * side, 0, 60), GASSE18.pt(x + 0.28 * side, 0, -4.6), GASSE18.pt(x, 0, -4.6)], '#22357e', sh(400, 800, 400 + side * 500, 980, '#ffc070', 0.8)); }
  laterne(c, ...GASSE18.pt(-4.9, 0, 9), 4.4 * GASSE18.k(9), { art: 'bogen', nach: 1, kegel: 0.6, t: zeit });
  laterne(c, ...GASSE18.pt(-4.9, 0, 30), 4.4 * GASSE18.k(30), { art: 'bogen', nach: 1, kegel: 0.5, t: zeit });
}
const WORTE18 = ['text', 'me', 'when', 'you', 'get', 'home'];
function h418(ctx, t, s) {
  standbild(ctx, 's4 418 strasse', (c) => strasse18(c, 483));
  if (traeger !== 'blase') blase(ctx, BLASE18.x, BLASE18.y, BLASE18.w, { licht: 1.1, spitze: 'rechts', auf: at(t, s.w('text') - 0.2, 0.4), worte: WORTE18.map((w) => at(t, s.w(w) - 0.1, 0.2, s2)), t });
  // sie ist fast da
  { const z = mix(3.3, 2.1, lin(s.a - 0.6, s.b + 0.4, t)); const h = 1.7 * GASSE18.k(z); const [x, y] = GASSE18.pt(4.0, 0, z);
    castShadow(ctx, GASSE18, (x - 400) / GASSE18.k(z), z, { light: [-0.4, 2.2, 40], tip: [x + 120, 1010], a: 0.8, col: '#060a28', fig: (q) => personF(q, 0, 0, 1000, { look: flatLook('#060a28'), back: 1 }) });
    personF(ctx, x, y, h, { ...HOME, t, back: 1, ph: (3.3 - z) / (STRIDE * 1.7), amp: 0.7, l: 1, r: 0.15, shade: 0.6 }); }
  standbild(ctx, 's4 418 haus', haus418);
  if (traeger !== 'balken') tuer18(ctx);
  kamera(ctx, 838, 262 + 4 * Math.sin(t * 0.7), 560, { yaw: -56 + 0.6 * Math.sin(t * 0.8), pitch: 15, von: 23, tuch: 1, wind: 0.75, warm: 1, halter: { art: 'arm', nach: [392, 118] }, t });
}
const tuer18 = (ctx) => ctx.drawImage(art('s4 418 tuer', 700, 1140, (c) => { c.translate(350 - TUER18.x, 0); haustuer(c, TUER18.x, TUER18.y, TUER18.h, { licht: 0, tag: 0.1, stufen: 1 });
  form(c, (q) => { q.rect(TUER18.x - 190, 50, 60, 870); }, null, sh(TUER18.x - 190, 0, TUER18.x - 130, 0, '#8ea6f0', 0.35)); // ein Hauch Mondlicht
}), TUER18.x - 350, 0);
// 4.17 ⇒ 4.18: die beiden Balken richten sich auf und sind die Pfosten der Haustür
const nach418 = wird('balken', (ctx, u, A, B) => {
  if (A) legt(ctx, A, [0, 0], [0, 0], 1);
  const auf = s2(lin(0.28, 0.72, u));
  if (auf > 0) legt(ctx, B, [0, 0], [0, 0], 1, auf);
  const blatt = s2(lin(0.6, 0.95, u));
  if (blatt > 0) blass(ctx, blatt, tuer18); // das Türblatt zwischen den Pfosten
  const da = 1 - s2(lin(0.8, 1, u));
  const h = TUER18.h;
  [0, 1].forEach((n) => {
    const e = q4(lin(0.02 + 0.07 * n, 0.8 + 0.07 * n, u));
    const lang = NAH.breit * 0.8;
    const [x0, y0] = [NAH.x0 + lang / 2, NAH.zeilen[n][0] + NAH.dick / 2];
    const [x1, y1, l1, d1] = [TUER18.x + (n ? 1 : -1) * 0.255 * h, TUER18.y - 0.53 * h, 1.062 * h, 0.058 * h];
    const [x, y] = [mix(x0, x1, e), mix(y0, y1, e) - 90 * Math.sin(Math.PI * e)];
    const [l, d] = [mix(lang, l1, e), mix(NAH.dick, d1, e)];
    ctx.save(); ctx.globalAlpha *= da; ctx.translate(x, y); ctx.rotate(-Math.PI / 2 * e * (n ? 1 : 1));
    if (e < 1) { ctx.save(); ctx.globalAlpha *= 1 - s2(lin(0.5, 1, e)); for (let k = 0; k < 3; k++) { ctx.save(); ctx.globalAlpha *= 0.52; ctx.drawImage(kreidebalken(TINTE[k], NAH.dick, 20 + n + k * 7), 0, 0, lang, NAH.dick + 12, -l / 2, -d / 2, l, d); ctx.restore(); } ctx.restore(); }
    ctx.save(); ctx.globalAlpha *= s2(lin(0.35, 0.95, e)); form(ctx, rect(-l / 2, -d / 2, l, d), '#8a86b4', sh(0, -d / 2 - 4, 0, d / 2, '#d9dcf4', 0.6)); ctx.restore();
    ctx.restore();
  });
}, { lead: 1.0, dur: 1.0, an: 0.05, aus: 0.06, bisA: 0.73, abB: 0.27 });

// ══ 4.19 · hinter das Wort: home ist nur eine Fassade ══
const FW = () => memo('s4 fassade maße', () => { // Buchstabenkanten in Einheiten der Fassade, Mitte 0
  const [, c] = canvas(8, 8);
  const o = { size: FASSADE.size, font: 'sans', weight: 600, sp: -3 };
  const whole = widthOf(c, 'home.', o);
  let x = -whole / 2; const out = [];
  for (const ch of ['h', 'o', 'm', 'e', '.']) { const w = widthOf(c, ch, o); out.push([x + w * 0.08, x + w * 0.92, ch === 'h' ? 380 : ch === '.' ? 70 : 275]); x += w; }
  return { whole, letters: out };
});
const drehung19 = (t, s) => 162 * q4(lin(s.w('noticed') + 0.42, s.w('takes') + 0.5, t)) + 7 * lin(s.w('takes'), s.b + 0.3, t);
const gold19 = (ctx) => standbild(ctx, 's4 419 gold', (c) => flaeche(c, '419 gold', -40, -40, W + 80, H + 80, (x, y) => 0.55 + 0.45 * fall(x, y, 760, 300, 900, 0.8), [[0, '#e08a34'], [0.5, '#ffb84e'], [0.8, '#ffc96a'], [1, '#ffe39c']]));
function h419(ctx, t, s, fest = null) {
  const winkel = fest ?? drehung19(t, s);
  const p = gang(winkel);
  const v = s2(lin(6, 60, winkel));
  const dahinter = s2(lin(70, 130, winkel));
  gold19(ctx);
  if (dahinter > 0) blass(ctx, dahinter, (c) => standbild(c, 's4 419 hinten', (q) => { flaeche(q, '419 hinten', -40, -40, W + 80, 620, (x, y) => 0.08 + 0.95 * fall(x, y, 960, 520, 640, 0.78), [[0, '#1b1440'], [0.35, '#5a3358'], [0.65, '#d47c3e'], [0.85, '#ffc566'], [1, '#fff0bc']]); }));
  if (v > 0) blass(ctx, v, (c) => { // der Boden kommt erst, wenn man um das Wort herumgeht
    standbild(c, 's4 419 boden', (q) => flaeche(q, '419 boden', -40, 540, W + 80, 580, (x, y) => 0.1 + 0.9 * fall(x, y, 960, 560, 640, 0.62), [[0, '#160f38'], [0.35, '#4a2b52'], [0.65, '#b86a3a'], [0.88, '#f7b257'], [1, '#ffe6a4']]));
    // lange Schatten der Buchstaben zu uns
    if (dahinter > 0) for (const [x0, x1, h] of FW().letters) { const far = -Math.min(1540, h * 4.2); const q = [p(x0, 0, -10), p(x1, 0, -10), p(x1 * 1.55, 0, far), p(x0 * 1.55, 0, far)]; form(c, q.map(([a, b]) => [a, b]), null, sh(960, 740, 960, 1240, '#1a1040', 0.86 * dahinter)); }
  });
  const latten = () => {
    if (v <= 0) return;
    const pos = [[-560, 330], [-180, 240], [190, 240], [520, 230]];
    for (const [x, h] of pos) {
      const balk = (a, b, w) => { const [pa, pb] = [p(...a), p(...b)]; const [ax, ay, ak] = pa; const [bx, by, bk_] = pb; const l = Math.hypot(bx - ax, by - ay) || 1; const [nx, ny] = [-(by - ay) / l, (bx - ax) / l]; form(ctx, [[ax + nx * w * ak, ay + ny * w * ak], [bx + nx * w * bk_, by + ny * w * bk_], [bx - nx * w * bk_, by - ny * w * bk_], [ax - nx * w * ak, ay - ny * w * ak]], '#7a4c30', sh(ax + nx * w * ak * 1.4, ay + ny * w * ak * 1.4, ax - nx * w * ak * 0.4, ay - ny * w * ak * 0.4, '#ffc67a', 0.75)); };
      balk([x, 8, -26], [x, 8, -330], 15);
      balk([x, h, -26], [x, 12, -320], 15);
      balk([x - 22, h * 0.45, -26], [x - 22, h * 0.45, -178], 9);
      const [sx, sy, k] = p(x, 0, -345); // Sandsack auf dem Fuß
      form(ctx, (q) => blob(q, [[sx - 78 * k, sy - 6 * k], [sx - 60 * k, sy - 58 * k], [sx + 8 * k, sy - 72 * k], [sx + 70 * k, sy - 52 * k], [sx + 80 * k, sy - 4 * k], [sx, sy + 6 * k]]), '#4d3a5c', sh(sx, sy - 80 * k, sx, sy - 10 * k, '#ffbe72', 0.7), sh(sx, sy + 10 * k, sx, sy - 30 * k, '#1c1238', 0.7));
    }
  };
  const hinten = Math.cos(winkel * RAD) < 0;
  if (!hinten) latten();
  if (traeger !== 'wort') fassade(ctx, p, winkel, { dick: 44 });
  if (hinten) {
    latten();
    const [x, y, k] = p(-700, 0, -330);
    const da = s2(lin(100, 140, winkel));
    if (da > 0) blass(ctx, da, (c) => { wurf(c, x, y, 330 * k, [170, 190], (q) => personF(q, 0, 0, 1000, { look: flatLook('#1a1040'), back: 1 }), 0.85); personF(c, x, y, 330 * k, { ...HOME, t, back: 1, l: 0.9, r: 0.4, nod: 0.5, shade: 0.75 }); });
  }
}
/** Wo in der Blase das Wort home. steht: Mitte und Grundlinie im Bild, Breite in px */
function homeInBlase(ctx) {
  const st6 = { font: 'sans', weight: 600, sp: -1 };
  const lines = ['Text me when', 'you get home.'];
  const longest = Math.max(...lines.map((l) => widthOf(ctx, l, { ...st6, size: 100 })));
  const px = Math.min(200, (860 / longest) * 100, 240 * 0.62);
  const left = (-longest * px) / 200 + widthOf(ctx, 'you get ', { ...st6, size: px });
  const w = widthOf(ctx, 'home.', { ...st6, size: px });
  const m = BLASE18.w / 1000;
  return [BLASE18.x + (left + w / 2) * m, BLASE18.y + (0.5 * px * 1.2 + px * 0.35) * m, w * m];
}
// 4.18 ⇒ 4.19: hinein in die Sprechblase, bis das eine Wort home. allein dasteht
const zoom419 = wird(null, (ctx, u, A, B) => {
  const [hx, hy, hw] = homeInBlase(ctx);
  const [zx, zy, zk] = gang(0)(0, 0, 22);
  const K = (FW().whole * zk) / hw;
  const e = q4(u);
  const k = Math.exp(mix(0, Math.log(K), e));
  const v = (k - 1) / (K - 1);
  const [x, y] = [mix(hx, zx, v), mix(hy, zy, v)];
  if (A) legt(ctx, A, [hx, hy], [x, y], k);
  const a = s2(lin(0.42, 0.62, u));
  if (a > 0) { // die Blase läuft rund um das Wort aus, bis alles ihr Gold ist
    blass(ctx, a, (c) => { gold19(c); sicht(c, [zx, zy], [x, y], k / K, (z) => fassade(z, gang(0), 0, { dick: 44 })); });
  }
}, { lead: 0, dur: 1.4, an: 0.05, aus: 0.05, bisA: 0.63, abB: 0.94 });
const nach419 = { ...zoom419, fn: (ctx, u, ...rest) => zoom419.fn(ctx, lin(0.21, 1, u), ...rest) }; // 0,3 s stehen lassen: der ganze Satz will gelesen sein

// ══ 4.20 · die Karte des Heimwegs: DANGER hört genau an der Tür auf ══
const TUER20 = 1322;
const WEG20 = [452, 672];
function h420(ctx, t, s) {
  standbild(ctx, 's4 420 karte', (c) => {
    flaeche(c, '420 grund', -40, -40, W + 80, H + 80, (x, y) => 0.2 + 0.32 * fall(x, y, 1250, 540, 900, 0.8), [[0, '#070d30'], [0.3, '#121d58'], [0.6, '#2b408c'], [1, '#6c86cc']]);
    // Häuserdächer von oben, Gehwege, Querstraße
    form(c, rect(-40, WEG20[0] - 34, TUER20 + 20, WEG20[1] - WEG20[0] + 68), '#2f4590', sh(1330, 560, 300, 560, '#6d86c8', 0.5));
    form(c, rect(-40, WEG20[0], TUER20 + 20, WEG20[1] - WEG20[0]), '#1a2766', sh(1330, 560, 500, 560, '#3f5aa8', 0.6));
    form(c, rect(560, -40, 150, 1160), '#1a2766', sh(560, 0, 760, 0, '#3f5aa8', 0.35)); form(c, rect(526, -40, 34, 458), '#2f4590'); form(c, rect(710, -40, 34, 458), '#2f4590'); form(c, rect(526, 706, 34, 420), '#2f4590'); form(c, rect(710, 706, 34, 420), '#2f4590'); form(c, rect(-40, WEG20[0], 1300, 220), '#1a2766', sh(1330, 560, 500, 560, '#3f5aa8', 0.6));
    const dach = (x, y, w, h, f, quer) => { form(c, rect(x + 22, y + 26, w, h), 'rgba(4,7,30,.5)'); const [a, b, d] = f; if (quer) { form(c, rect(x, y, w, h / 2), b, sh(x, y, x, y + h / 2, a, 0.5)); form(c, rect(x, y + h / 2, w, h / 2), d); } else { form(c, rect(x, y, w / 2, h), b, sh(x, y, x + w / 2, y, a, 0.5)); form(c, rect(x + w / 2, y, w / 2, h), d); } box(c, x + w * 0.2, y + h * 0.24, 26, 30, d); for (let i = 1; i < 7; i++) box(c, quer ? x : x + (w * i) / 7, quer ? y + (h * i) / 7 : y, quer ? w : 2, quer ? 2 : h, 'rgba(6,10,40,.25)'); };
    const F = [['#8f8ad0', '#5a4c96', '#352a6a'], ['#8aa6e6', '#3f5cae', '#233778'], ['#a48ab8', '#6b4a78', '#3f2a52']];
    [[30, 60, 210, 290, 0, 1], [290, 110, 190, 240, 1, 0], [790, 40, 230, 310, 2, 0], [1070, 90, 180, 250, 1, 1], [-30, 790, 240, 280, 1, 0], [262, 770, 220, 300, 2, 1], [792, 780, 200, 290, 0, 1], [1046, 772, 210, 300, 1, 0]].forEach(([x, y, w, h, f, q]) => dach(x, y, w, h, F[f], q));
    for (const [x, y, r] of [[500, 380, 34], [764, 384, 30], [500, 742, 30], [1030, 742, 34], [250, 384, 26], [760, 742, 26]]) { form(c, (q) => q.arc(x + 14, y + 18, r, 0, 7), 'rgba(4,7,30,.5)'); form(c, (q) => q.arc(x, y, r, 0, 7), '#2f6a6c', sh(x - r, y - r, x + r * 0.4, y + r * 0.4, '#8fcfb8', 0.8)); }
  });
  // der dunkle Streifen: läuft die ganze Straße entlang und ist an der Tür wie abgeschnitten
  const los = s.w('home') - 0.35;
  const u = lin(los, s.w('stops') - 0.02, t);
  const x1 = mix(120, TUER20, u < 1 ? 1 - (1 - u) ** 1.5 : 1);
  form(ctx, rect(-40, WEG20[0] - 34, x1 + 40, WEG20[1] - WEG20[0] + 68), '#080616', sh(-40, 0, 1500, 0, '#241046', 0.7));
  const random = prng(20);
  innen(ctx, rect(-40, WEG20[0] - 34, x1 + 40, 288), (c) => { for (let i = 0; i < 26; i++) strich(c, [[-300 + i * 76, 720], [-60 + i * 76, 400]], 'rgba(120,96,190,.16)', 10 + 6 * random()); });
  innen(ctx, rect(-40, 380, x1 + 28, 400), (c) => type(c, 'DANGER', 590, 630, { size: 210, font: 'serif', sp: 34, align: 'center', color: '#e9e2ff', a: s2(lin(s.w('danger') - 0.4, s.w('danger'), t)) }));
  // das Haus, aufgeschnitten und hell
  standbild(ctx, 's4 420 haus', (c) => {
    halo(c, 1600, 560, 620, P.amber, 0.55, { flat: 0.95 });
    const [x, y, w, h] = [TUER20, 170, 640, 790];
    form(c, rect(x + 8, y + 30, w, h), 'rgba(4,7,30,.5)');
    form(c, rect(x, y, w, h), '#efb45c', orb(1560, 560, 520, '#fff0b8', 0.95), sh(1980, 1000, 1500, 700, '#b0622c', 0.7));
    for (let k = 0; k < 11; k++) box(c, x, y + 40 + k * 72, w, 2.5, 'rgba(122,66,24,.22)');
    // Möbel: Teppich, Sessel, Treppe
    form(c, (q) => q.roundRect(1560, 420, 260, 300, 24), '#c8693a', sh(1540, 400, 1700, 640, '#ffc07a', 0.8)); form(c, (q) => q.roundRect(1584, 444, 212, 252, 14), '#e58a4a', sh(1560, 420, 1720, 660, '#ffd79a', 0.8));
    form(c, (q) => q.roundRect(1706, 246, 190, 130, 30), '#6a4a78', sh(1700, 240, 1800, 330, '#c79ac0', 0.8)); form(c, (q) => q.roundRect(1730, 280, 150, 80, 18), '#8a6496', sh(1700, 270, 1800, 340, '#dcb4d2', 0.8));
    for (let k = 0; k < 7; k++) form(c, rect(1420 + k * 44, 800, 40, 130), '#a86a36', sh(1420 + k * 44, 0, 1460 + k * 44, 0, '#ffd693', 0.8));
    // Wände, mit Lücke an der Tür
    const wand = (px, py, ww, hh) => { form(c, rect(px, py, ww, hh), '#4a3468', sh(px, py, px + Math.min(ww, 40), py + Math.min(hh, 40), '#9a7ab4', 0.8)); };
    wand(x, y, 30, 312); wand(x, 642, 30, 318); wand(x, y, 620, 30); wand(x, 930, 620, 30); wand(1520, 740, 400, 22); wand(1400, 200, 22, 190);
    form(c, rect(x - 6, 482, 42, 160), '#ffe9a6', sh(x - 10, 0, x + 40, 0, '#fffbe0', 0.9)); // Schwelle
    type(c, 'HOME', 1690, 596, { size: 76, font: 'sans', weight: 800, sp: 8, align: 'center', color: '#5b2a14' });
  });
  // der Schnitt: eine messerscharfe helle Kante
  const zack = s2(lin(s.w('stops') - 0.04, s.w('stops') + 0.1, t));
  if (zack > 0) { const l = 270 + 150 * zack; box(ctx, TUER20 - 5, 562 - l * zack, 7, 2 * l * zack, '#fff8dc'); halo(ctx, TUER20, 562, 260, '#ffe9a6', 0.5 * zack * (1 - 0.5 * lin(0.3, 1.2, t - s.w('stops'))), { flat: 1.4 }); }
  // sie geht den Streifen entlang nach Hause
  const w = lin(s.a, s.w('stops') + 0.9, t);
  const x = mix(150, 1450, w < 0.9 ? w : 0.9 + 0.1 * xo((w - 0.9) / 0.1));
  schattenOben(ctx, x, 562, [-74, 30], 34, (c) => personOben(c, 0, 0, 74, { wer: HOME }), { a: 0.6 });
  personOben(ctx, x, 562, 96, { wer: HOME, richtung: 0, ph: (x - 150) / 150, amp: w < 1 ? 0.8 : 0, licht: [1, 0], stark: 1 });
}
// 4.19 ⇒ 4.20: die Schatten der Buchstaben laufen zusammen und sind die dunkle Straße, das Goldlicht zieht sich ins Haus zurück
const nach420 = wird(null, (ctx, u, A, B) => {
  const e = q4(u);
  const k = mix(1, 2.3, e);
  legt(ctx, A, [960, 560], [mix(960, 1500, e), 560], k);
  const spalt = s2(lin(0.12, 0.9, u)); // die Karte geht als waagrechter Streifen auf
  const h = mix(0, 620, spalt);
  if (h > 1) {
    const path = [[-40, 562 - h - 60 * (1 - spalt)], [W + 40, 562 - h + 50 * (1 - spalt)], [W + 40, 562 + h - 40 * (1 - spalt)], [-40, 562 + h + 60 * (1 - spalt)]];
    innen(ctx, path, (c) => legt(c, B, [TUER20, 562], [mix(1500, TUER20, e), 562], mix(1.35, 1, e)));
    for (const [a, b] of [[0, 1], [3, 2]]) strich(ctx, [path[a], path[b]], '#ffe9a6', 7 * (1 - spalt));
  }
}, { lead: 0.42, dur: 1.05, abB: 0.11 });

// ══ 4.21 · zehn Frauen am Bordstein, hinter vier von ihnen steht ein zweiter Schatten ══
const VIER = [1, 3, 6, 8];
const FRAUEN = Array.from({ length: 10 }, (_, i) => ({ x: 176 + i * 174 + (i % 3) * 8, y: 560 + (i % 2) * 7, h: 344 + ((i * 37) % 5) * 9, who: crowd([1, 3, 5, 2, 6, 8, 10, 12, 15, 9][i]), hair: ['bob', 'bun', 'curl', 'bob', 'bun', 'bob', 'curl', 'bun', 'bob', 'bun'][i] }));
function h421(ctx, t, s) {
  standbild(ctx, 's4 421 ort', (c) => {
    flaeche(c, '421 himmel', -40, -40, W + 80, 560, (x, y) => 0.08 + 0.92 * fall(x, y, 960, 470, 760, 0.62), [[0, '#0c1040'], [0.25, '#2b1f62'], [0.5, '#7d3f6e'], [0.72, '#e07a4a'], [0.88, '#ffbe62'], [1, '#fff0b8']]);
    // Häuser gegenüber im Gegenlicht
    const random = prng(21);
    for (let x = -60; x < 1960;) { const w = 120 + 130 * random(); const h = 90 + 130 * random(); if (Math.abs(x + w / 2 - 960) > 150) { const y = 470 - h; form(c, random() > 0.4 ? [[x, 480], [x, y], [x + w / 2, y - 52], [x + w, y], [x + w, 480]] : rect(x, y, w, h + 10), '#3a2358', sh(960, 470, x + (x < 960 ? 0 : w), 440, '#c8693a', 0.5 * fall(x, 0, 960, 0, 800, 1))); } x += w + 8; }
    form(c, (q) => q.arc(960, 462, 62, 0, 7), '#fff3c4'); halo(c, 960, 462, 520, '#ffcf74', 0.8, { flat: 0.7 });
    form(c, rect(-40, 470, W + 80, 60), '#7a4460', sh(960, 470, 100, 520, '#ffb660', 0.8));
    // Gehweg, Bordstein, Straße
    form(c, rect(-40, 522, W + 80, 56), '#8c5a68', sh(960, 510, 100, 600, '#ffd08a', 0.75));
    form(c, rect(-40, 576, W + 80, 26), '#5a3a5c', sh(0, 572, 0, 592, '#ffcf92', 0.65));
    flaeche(c, '421 strasse', -40, 600, W + 80, 520, (x, y) => 0.12 + 0.86 * fall(x, y, 960, 560, 700, 0.62), [[0, '#160f3a'], [0.3, '#38235e'], [0.6, '#8a4f62'], [0.85, '#d98a56'], [1, '#ffd08a']]);
  });
  // die langen Schatten zu uns
  const zweiter = s2(lin(s.w('killed') - 0.55, s.w('killed') + 0.25, t));
  const viel = (i) => [(FRAUEN[i].x - 960) * 0.55, 350];
  if (zweiter > 0) VIER.forEach((i, j) => {
    const { x, y, h } = FRAUEN[i];
    const v = s2(lin(0.12 * j, 0.55 + 0.12 * j, lin(s.w('killed') - 0.55, s.w('killed') + 0.35, t)));
    const [dx, dy] = viel(i);
    wurf(ctx, x + (74 + 30 * (1 - v)) * Math.sign(x - 960), y + 4, h * 1.5, [dx * 0.92 + 70 * Math.sign(dx), dy * 1.6], (c) => personF(c, 0, 0, 1000, { look: flatLook('#05020f'), hair: 'short', back: 1 }), v);
  });
  FRAUEN.forEach(({ x, y, h, hair }, i) => wurf(ctx, x, y, h, viel(i), (c) => personF(c, 0, 0, 1000, { look: flatLook('#3c1f58'), hair, back: 1 }), 0.62));
  FRAUEN.forEach(({ x, y, h, who, hair }, i) => { const mitte = clamp((x - 960) / 500, -1, 1); personF(ctx, x, y, h, { look: who.look, hair, back: 1, t: t + i * 1.3, l: 0.5 + 0.5 * mitte, r: 0.5 - 0.5 * mitte, shade: 0.7, turn: 0.12 * Math.sin(i * 2.3) }); });
  if (traeger === 'schrift') return;
  words(ctx, t, [{ w: 'ABOUT', t: s.w('about') }, { w: '4', t: s.w('four') }, { w: 'IN', t: s.w('in ten') }, { w: '10', t: s.w('ten') }], 960, 790, { size: 158, align: 'center', color: '#fff2cf', sp: 6 });
  blass(ctx, s2(lin(s.w('partner') - 0.25, s.w('partner') + 0.2, t)), (c) => type(c, 'OF MURDERED WOMEN IN THE U.S., BY A PARTNER OR AN EX', 960, 858, { size: 36, font: 'sans', weight: 700, sp: 4, align: 'center', color: '#ffe2ac' }));
}
// 4.20 ⇒ 4.21: die Schnittkante an der Tür kippt in die Waagrechte und ist der Bordstein
const nach421 = wird(null, (ctx, u, A, B) => {
  const e = q4(lin(0, 0.78, u));
  if (A) legtWeit(ctx, A, [TUER20, 562], [mix(TUER20, 960, e), mix(562, 588, e)], mix(1, 1.25, e));
  const [mx, my] = [mix(TUER20, 960, e), mix(562, 588, e)];
  const a = Math.PI / 2 * (1 - e);
  const [dx, dy] = [Math.cos(a), Math.sin(a)];
  // auf beiden Seiten der Kante öffnet sich der Abend
  const auf = 1400 * c3i(lin(0.3, 1, u)) + 4 * s2(lin(0.1, 0.3, u));
  const kante = (off) => [[mx - dx * 2400 - dy * off, my - dy * 2400 + dx * off], [mx + dx * 2400 - dy * off, my + dy * 2400 + dx * off]];
  const [o, n] = [kante(-auf), kante(auf)];
  if (u > 0.3) innen(ctx, [o[0], o[1], n[1], n[0]], (c) => legt(c, B, [960, 588], [mx, my], mix(1.2, 1, s2(lin(0.3, 1, u)))));
  const dick = 7 * (1 - s2(lin(0.8, 1, u)));
  for (const line of [o, n]) strich(ctx, line, '#fff8dc', dick);
}, { lead: 0.42, dur: 1.1, bisA: 0.82, abB: 0.29 });

// ══ 4.22, 4.23 · das Haus als Festung, und einer geht mitten hindurch ══
const FEST = { h0: 1.6, h1: 5.4, tuer: 3.5 };
const FREMD = [3.2, 9.9];
const mauerlicht = (c, von, nach, breit, farbe, a) => { const [x, y] = von; const [zx, zy] = nach; const l = Math.hypot(zx - x, zy - y); const [nx, ny] = [-(zy - y) / l, (zx - x) / l]; c.save(); c.globalCompositeOperation = 'screen'; form(c, [[x + nx * 8, y + ny * 8], [zx + nx * breit, zy + ny * breit * 0.6], [zx - nx * breit, zy - ny * breit * 0.6], [x - nx * 8, y - ny * 8]], null, sh(x, y, zx, zy, farbe, a, 1.1)); c.restore(); };
function festung(c) {
  flaeche(c, '422 grund', -40, -40, W + 80, H + 80, (x, y) => 0.12 + 0.2 * fall(x, y, 960, 620, 620, 0.6) + 0.5 * fall(x, y, ...iso(...FREMD), 330, 0.6), [[0, '#050a26'], [0.3, '#0f1c52'], [0.6, '#27439a'], [0.85, '#6f9bdc'], [1, '#c4ecf6']]);
  // Nachbarn und Bäume im Dunkeln
  const nachbar = (x, z, b, t0, hh) => { quader(c, [x, x + b], [z, z + t0], [0, hh], ['#2a2f6c', '#1c2459', '#141b48'], '#5a6cc0', 0.35); const mz = z + t0 / 2; form(c, [iso(x - 0.2, z + t0 + 0.25, hh - 0.2), iso(x - 0.2, mz, hh + 1.4), iso(x + b + 0.2, mz, hh + 1.4), iso(x + b + 0.2, z + t0 + 0.25, hh - 0.2)], '#2b2460', sh(...iso(x, z + t0, hh), ...iso(x + b, mz, hh + 1.4), '#5f55a8', 0.45)); form(c, [iso(x + b, z, hh), iso(x + b, mz, hh + 1.3), iso(x + b, z + t0, hh)], '#171d4c'); };
  nachbar(-8.6, 0.4, 3.4, 3.6, 2.4); nachbar(-1.6, -8.6, 3.6, 3.4, 2.4); nachbar(4.6, -10.6, 3.4, 3.4, 2.2); nachbar(-10.5, 6.6, 3.4, 3.4, 2.2);
  for (const [x, z, r] of [[-3.4, 1.2, 0.9], [-3.6, 5.2, 1.1], [1.0, -3.4, 0.9], [5.2, -4.2, 1.1], [10.6, 6.6, 1.0], [11.6, 5.2, 0.8], [-4.4, 10.2, 1.0], [10.4, -4.4, 0.9]]) { const [px, py] = iso(x, z, 1.2); const q0 = r * ISO.c; form(c, [iso(x - 0.3, z, 0), iso(x, z, 0), iso(x + 3, z - 1.4, 0), iso(x + 2.6, z - 1.9, 0)], 'rgba(3,6,28,.45)'); strich(c, [iso(x, z, 0), iso(x, z, 1)], '#1a1f50', 9); form(c, (q) => blob(q, circlePts(px, py, q0 * 0.62, 9).map(([a, b], i) => [a + 6 * Math.sin(i * 2.4), b + 7 * Math.cos(i * 3)])), '#1f3a68', sh(px - q0, py - q0, px + q0 * 0.2, py + q0 * 0.3, '#4f86a8', 0.6), sh(px + q0, py + q0, px, py, '#0b1540', 0.7)); }
  form(c, [iso(9.4, 3.0), iso(17, 3.0), iso(17, 4.0), iso(9.4, 4.0)], '#2c376e', sh(...iso(9.2, 3.5), ...iso(14, 3.5), '#6f6c98', 0.6));
  // Kanal mit Schleuse rundherum
  const ring4 = (a, b, y, f, ...l) => form(c, (q) => { [iso(a, a, y), iso(b, a, y), iso(b, b, y), iso(a, b, y)].forEach((p, i) => (i ? q.lineTo(...p) : q.moveTo(...p))); q.closePath(); }, f, ...l);
  ring4(-1.55, 8.55, 0, '#3c4a86', sh(560, 700, 1000, 500, '#7f96d6', 0.6));
  ring4(-1.3, 8.3, 0, '#0c1d56', sh(500, 900, 1000, 560, '#3f86c8', 0.8));
  c.save(); c.beginPath(); [iso(-1.3, -1.3), iso(8.3, -1.3), iso(8.3, 8.3), iso(-1.3, 8.3)].forEach((p, i) => (i ? c.lineTo(...p) : c.moveTo(...p))); c.closePath(); c.clip();
  for (let k = 0; k < 9; k++) { const z = 7.25 + k * 0.12; strich(c, [iso(-1 + (k % 3), z), iso(1.8 + (k % 4), z)], 'rgba(160,220,250,.35)', 2.4); strich(c, [iso(z, 4.8 + (k % 3)), iso(z, 7 + (k % 2))], 'rgba(160,220,250,.25)', 2.4); }
  c.restore();
  quader(c, [-0.35, 7.35], [-0.35, 7.35], [-0.32, 0], ['#2c5560', '#1d2f6a', '#16245a'], '#7fb8b0', 0.55);
  // Zaun hinten
  const zaun = (fest, von, bis, dir) => { for (let k = von; k <= bis + 0.001; k += 0.35) { const [x, z] = dir ? [k, fest] : [fest, k]; quader(c, [x, x + 0.1], [z, z + 0.1], [0, 0.86], ['#8fa6e8', '#5c74c8', '#33479a'], '#cfe0ff', 0.5); } const a = dir ? [von, fest] : [fest, von]; const b = dir ? [bis, fest] : [fest, bis]; for (const y of [0.3, 0.66]) strich(c, [iso(...a, y), iso(...b, y)], '#5c74c8', 4.5); };
  zaun(0, 0, 7, 1); zaun(0, 0, 7, 0);
  // Weg zur Tür
  form(c, [iso(5.4, 3.0), iso(9.4, 3.0), iso(9.4, 4.0), iso(5.4, 4.0)], '#8a7a9a', sh(...iso(5.4, 3.5), ...iso(9, 3.5), '#e8c69a', 0.5));
  // Haus
  const { h0, h1 } = FEST;
  form(c, [iso(h0, h1 + 0.1), iso(h0, h1 + 2.4), iso(h1 - 0.4, h1 + 2.4), iso(h1, h1 + 0.1)], 'rgba(4,8,32,.4)');
  quader(c, [h0, h1], [h0, h1], [0, 2.7], ['#5a4c96', '#41508f', '#32407c'], '#9fb0ea', 0.5);
  const first = 4.35; const m = (h0 + h1) / 2;
  form(c, [iso(h1, h0, 2.7), iso(h1, m, first), iso(h1, h1, 2.7)], '#3a478a', sh(...iso(h1, h1, 2.8), ...iso(h1, h0, 3.2), '#8f9fe0', 0.35));
  form(c, [iso(h0 - 0.3, h1 + 0.35, 2.46), iso(h0 - 0.3, m, first + 0.1), iso(h1 + 0.3, m, first + 0.1), iso(h1 + 0.3, h1 + 0.35, 2.46)], '#5a3f86', sh(...iso(h0, h1, 2.4), ...iso(h1, m, first), '#a88cd4', 0.7));
  for (let k = 1; k < 7; k++) strich(c, [iso(h0 - 0.3, mix(h1 + 0.35, m, k / 7), mix(2.46, first + 0.1, k / 7)), iso(h1 + 0.3, mix(h1 + 0.35, m, k / 7), mix(2.46, first + 0.1, k / 7))], 'rgba(24,14,58,.4)', 3);
  form(c, [iso(h1 + 0.3, m, first + 0.1), iso(h1 + 0.3, h1 + 0.35, 2.46), iso(h1 + 0.3, h1 + 0.35, 2.3), iso(h1 + 0.3, m, first - 0.1), iso(h1 + 0.3, h0 - 0.35, 2.3), iso(h1 + 0.3, h0 - 0.35, 2.46)], '#8f7cc0');
  // Fenster links, Tür rechts mit dunklem Oberlicht
  for (const x of [2.0, 3.3, 4.5]) { form(c, [iso(x, h1, 0.95), iso(x + 0.6, h1, 0.95), iso(x + 0.6, h1, 2.0), iso(x, h1, 2.0)], '#8fa0dc'); form(c, [iso(x + 0.07, h1, 1.03), iso(x + 0.53, h1, 1.03), iso(x + 0.53, h1, 1.92), iso(x + 0.07, h1, 1.92)], '#0a1238', sh(...iso(x, h1, 2), ...iso(x + 0.5, h1, 1), '#2f4490', 0.7)); }
  for (const z of [2.0, 4.55]) { form(c, [iso(h1, z, 0.95), iso(h1, z + 0.5, 0.95), iso(h1, z + 0.5, 2.0), iso(h1, z, 2.0)], '#6c7cc0'); form(c, [iso(h1, z + 0.06, 1.03), iso(h1, z + 0.44, 1.03), iso(h1, z + 0.44, 1.92), iso(h1, z + 0.06, 1.92)], '#0a1238'); }
  const T0 = FEST.tuer;
  const bogen4 = (r, y0) => Array.from({ length: 13 }, (_, i) => { const a = (i / 12) * Math.PI; return iso(h1 + 0.02, T0 - r * Math.cos(a), y0 + r * Math.sin(a)); });
  form(c, [iso(h1 + 0.02, T0 - 0.52, 0), ...bogen4(0.52, 1.72), iso(h1 + 0.02, T0 + 0.52, 0)], '#c9c2e8');
  form(c, [iso(h1 + 0.02, T0 - 0.4, 0), iso(h1 + 0.02, T0 - 0.4, 1.68), iso(h1 + 0.02, T0 + 0.4, 1.68), iso(h1 + 0.02, T0 + 0.4, 0)], '#7a5670', sh(...iso(h1, T0 + 0.4, 1.7), ...iso(h1, T0 - 0.3, 0.6), '#d29a86', 0.7));
  form(c, bogen4(0.4, 1.74), '#0a0f33');
  // Zaun vorn, mit Tor auf dem Weg
  zaun(7, 0, 2.7, 0); zaun(7, 4.25, 7, 0);
  // Schloss, groß, neben dem Tor
  const [sx, sy] = iso(7.1, 5.4, 0.95);
  scaled(c, sx, sy, 0.86, (q) => { form(q, (z) => { z.arc(0, -46, 40, Math.PI, 0); z.lineTo(40, 6); z.lineTo(24, 6); z.lineTo(24, -46); z.arc(0, -46, 24, 0, Math.PI, true); z.lineTo(-24, 6); z.lineTo(-40, 6); z.closePath(); }, '#aebbe6', sh(-40, -80, 20, -20, '#ffffff', 0.8)); form(q, (z) => z.roundRect(-56, -8, 112, 96, 16), MESS.grund, sh(-60, -20, 30, 50, MESS.licht, 0.9), sh(60, 90, 0, 30, MESS.dunkel, 0.9)); form(q, (z) => { z.arc(0, 32, 13, 0, 7); z.rect(-6, 36, 12, 28); }, MESS.tief); });
  zaun(7, 0, 7, 1);
  // Chip am Zaun
  const [cx, cy] = iso(1.6, 7.15, 1.05);
  scaled(c, cx, cy, 0.95, (q) => { for (let k = -2; k <= 2; k++) { box(q, k * 20 - 5, -62, 10, 124, MESS.hell); box(q, -62, k * 20 - 5, 124, 10, MESS.hell); } form(q, (z) => z.roundRect(-48, -48, 96, 96, 10), '#173a4a', sh(-50, -50, 20, 20, '#5fb8b0', 0.8)); form(q, (z) => z.roundRect(-22, -22, 44, 44, 6), '#0c2430', sh(-24, -24, 20, 20, P.c2, 0.7)); });
  // Lichttürme an drei Ecken, alles Licht geht nach außen
  for (const [x, z, zx, zz] of [[-0.1, 7.1, -2.4, 11.4], [7.1, 7.1, 6.2, 12.4], [7.1, -0.1, 11.6, -1.2]]) {
    for (const [dx, dz] of [[-0.14, 0], [0.14, 0], [0, -0.14], [0, 0.14]]) strich(c, [iso(x + dx * 1.8, z + dz * 1.8, 0), iso(x + dx * 0.5, z + dz * 0.5, 3)], '#7f92d8', 5);
    for (const y of [0.7, 1.4, 2.1]) strich(c, [iso(x - 0.2, z, y), iso(x + 0.2, z, y + 0.4)], '#5468b8', 3.5);
    quader(c, [x - 0.3, x + 0.3], [z - 0.3, z + 0.3], [3, 3.5], ['#8fa6e8', '#a9f0f6', '#4a60b4'], '#ffffff', 0.7);
    mauerlicht(c, iso(x, z + 0.3, 3.25), iso(zx, zz, 0), 190, P.c2, 0.75);
    halo(c, ...iso(x, z + 0.3, 3.25), 130, P.c1, 0.9);
  }
}
const K22 = 1.2;
const FREMDER = { look: flatLook('#0b1030') };
const weg423 = (t, s) => { // sein Weg über alles hinweg bis vor die Tür
  const [a, da] = [s.r('4.23') - 0.75, s.w('man') + 0.12];
  return mix(11.6, 6.35, lin(a, da, t));
};
const zoom423 = (t, s) => q4(lin(s.r('4.23') + 0.1, s.w('who') + 0.15, t));
function h422(ctx, t, s) {
  const e = zoom423(t, s);
  const k = Math.exp(mix(Math.log(K22), Math.log(2.75), e));
  const [tx, ty] = iso(6.35, FEST.tuer, 0.95);
  const v = (k - K22) / (2.75 - K22);
  const [mx, my] = [mix(960 + (tx - 960) * K22, 1010, v), mix(520 + (ty - 560) * K22, 560, v)];
  const bild = art('s4 422 festung', W, H, festung, 2);
  sicht(ctx, [tx, ty], [mx, my], k, (c) => {
    if (k < 2.74) c.drawImage(bild, 0, 0, W, H);
    const nah = s2(lin(1.9, 2.7, k));
    if (nah > 0) { const f = 1 / 2.75; ctx.save(); c.globalAlpha *= nah; c.drawImage(art('s4 422 nah', W + 200, H + 200, (q) => { q.translate(100, 100); sicht(q, [tx, ty], [1010, 560], 2.75, festung); }), tx - 1110 * f, ty - 660 * f, (W + 200) * f, (H + 200) * f); ctx.restore(); }
    // A STRANGER, draußen im Licht
    const [fx, fy] = iso(...FREMD);
    const da = s2(lin(s.w('stranger') - 0.45, s.w('stranger'), t));
    if (k < 2.4) {
      wurf(c, fx, fy, 150, [-150, 96], (q) => personF(q, 0, 0, 1000, { ...FREMDER, back: 1 }), 0.75);
      personF(c, fx, fy, 150, { ...FREMDER, back: 1, t });
      type(c, 'A STRANGER', fx - 62, fy - 30, { size: 62, font: 'serif', sp: 3, align: 'right', color: '#eaf8ff', a: da * (1 - s2(lin(s.r('4.23') + 0.05, s.r('4.23') + 0.4, t))) });
    }
    // der Mann mit dem Schlüssel
    const x = weg423(t, s);
    if (x < 11.55) {
      const an = s2(lin(11.6, 11.2, x));
      const [px, py] = iso(x, FEST.tuer, 0);
      const h = 1.8 * ISO.c;
      const steht = s.w('man') + 0.12;
      const dreht = s2(lin(steht - 0.05, steht + 0.3, t));
      const heb = bk(lin(s.w('key') - 0.34, s.w('key') + 0.06, t));
      const wer = { look: MANN.look, hair: MANN.hair };
      wurf(c, px, py, h, [96, 34], (q) => personS(q, 0, 0, 1000, { look: flatLook('#0a0f33'), flip: true, ph: schritt((11.6 - x) * 66, h), amp: dreht > 0 ? 0 : 0.85 }), 0.6 * an);
      if (heb > 0 && dreht >= 1) halo(c, px + 0.24 * h, py - 1.1 * h, 70, '#ffe7a0', 0.8 * s2(clamp(heb))); // der Schein liegt hinter dem Schlüssel
      if (dreht <= 0) personS(c, px, py, h, { ...wer, t, flip: true, ph: schritt((11.6 - x) * 66, h), amp: 0.85, l: 0.9, r: 0.3 });
      else if (dreht < 1) personT(c, px, py, h, { ...wer, t, u: dreht, side: -1, l: 0.9, r: 0.35 });
      else personF(c, px, py, h, { ...wer, t, l: 0.9, r: 0.35, nod: 0.25, arms: heb > 0 ? 'hold' : 'down', raise: clamp(heb), thing: (q) => { if (traeger !== 'schluessel') schluessel(q, 0, -98, 360, { winkel: 90 - 180, dreh: 0 }); } });
    }
  });
}
const MANN = { look: dress(['#4a5878', '#cfdcff', '#222b48'], 'light', { hair: '#6a5648' }), hair: 'short' }; // Täter nie über crowd(): hell, unauffällig, irgendwer
// 4.21 ⇒ 4.22: die zehn Schatten richten sich auf und sind Zaunpfähle
const nach422 = wird('schrift', (ctx, u, A, B) => {
  const e = q4(lin(0, 0.85, u));
  if (A) legt(ctx, A, [0, 0], [0, -220 * e], 1);
  const kante = mix(H + 30, -30, s2(lin(0.14, 0.8, u))); // der Bordstein steigt durchs Bild, darunter liegt schon das neue
  // B rückt von einem Zaunstück zurück
  const k = Math.exp(mix(Math.log(2.9), 0, e));
  const S = ([a, b]) => [960 + (a - 960) * K22, 520 + (b - 560) * K22];
  const [zx, zy] = S(iso(3.5, 7.05, 0.4));
  if (B && kante < H) { innen(ctx, rect(-40, kante, W + 80, H + 80), (c) => legtWeit(c, B, [zx, zy], [mix(960, zx, e), mix(600, zy, e)], k)); box(ctx, -40, kante - 16, W + 80, 18, '#8c6a78'); box(ctx, -40, kante + 2, W + 80, 9, '#0b1036'); }
  const da = s2(lin(0.0, 0.14, u)) * (1 - s2(lin(0.68, 0.94, u)));
  if (da > 0) blass(ctx, da, (c) => FRAUEN.forEach(({ x, y }, i) => {
    const w = q4(lin(0.02 + 0.03 * (i % 3), 0.7 + 0.03 * (i % 3), u));
    const [px, py] = S(iso(0.4 + i * 0.7, 7.05, 0)); // Pfahl im neuen Bild
    const fuss = [mix(960, zx, e) + (px - zx) * k, mix(600, zy, e) + (py - zy) * k];
    const [dx, dy] = [(x - 960) * 0.55, 350];
    const f = [mix(x, fuss[0], w), mix(y - 220 * e, fuss[1], w)];
    const [ex, ey] = [f[0] + mix(dx, 0, w), f[1] + mix(dy, -0.86 * ISO.c * k * K22, w)]; // die Spitze wandert durch den Fuß nach oben
    strich(c, [f, [ex, ey]], '#241246', mix(58, 0.12 * ISO.c * k * K22, w));
    if (w > 0.4) blass(c, s2(lin(0.4, 1, w)), (q) => strich(q, [f, [ex, ey]], '#6f86d6', 0.1 * ISO.c * k * K22));
  }));
}, { lead: 0.42, dur: 1.15, an: 0.16, bisA: 0.81, abB: 0.13 });

// ══ 4.24, 4.25 · das prächtige Schloss im Schnitt ══
const RIEGEL = Array.from({ length: 12 }, (_, i) => 118 + i * 63);
const S24 = { x0: 300, x1: 1360, y0: 60, y1: 868, rahmen: 1536 };
const LOCH24 = [812, 470];
const drehung24 = (t, s) => s2(lin(s.w('perfectly') - 0.25, s.w('opens') - 0.02, t));
function h424(ctx, t, s) {
  const d = drehung24(t, s);
  const drin = xo(lin(s.a - 0.05, s.a + 0.62, t));
  const auf = c3i(lin(s.w('opens') - 0.02, s.w('opens') + 0.75, t)) * 0.4 + 0.6 * s2(lin(s.w('opens') - 0.02, s.w('opens') + 0.8, t));
  const weit = 330 * auf;
  // hinter der Tür: warmes Licht, jemand steht schon drin
  standbild(ctx, 's4 424 raum', (c) => {
    flaeche(c, '424 raum', 900, -40, 700, H + 80, (x, y) => 0.4 + 0.6 * fall(x, y, 1370, 420, 460, 1.4), [[0, '#8a4a26'], [0.4, '#d9843a'], [0.75, '#ffc668'], [1, '#fff2c0']]);
    form(c, [[900, 930], [1600, 930], [1600, 1120], [900, 1120]], '#a05c30', sh(1370, 920, 1370, 1120, '#ffd58a', 0.7));
  });
  if (auf > 0.02) { const x = mix(1800, 1392, s2(lin(0.02, 0.92, auf))); wurf(ctx, x, 1000, 760, [-160, 120], (c) => personF(c, 0, 0, 1000, { look: flatLook('#3a1a20'), hair: 'short', back: 1 }), 0.5); personF(ctx, x, 1004, 760, { ...MANN, t, back: 1, l: 0.4, r: 0.4, shade: 0.9 }); }
  // Türrahmen rechts mit zwölf Löchern
  standbild(ctx, 's4 424 rahmen', (c) => {
    form(c, rect(S24.rahmen, -40, 460, H + 80), '#4a3a6a', sh(S24.rahmen - 10, 0, S24.rahmen + 260, 0, '#a07fae', 0.75), sh(1980, 0, 1700, 0, '#1c1238', 0.8));
    for (let k = 0; k < 6; k++) box(c, S24.rahmen + 60 + k * 62, -40, 3, H + 80, 'rgba(24,14,50,.35)');
    form(c, (q) => q.roundRect(S24.rahmen - 4, 60, 96, 800, 10), MESS.dunkel, sh(S24.rahmen - 10, 0, S24.rahmen + 80, 0, MESS.hell, 0.8));
    for (const y of RIEGEL) form(c, (q) => q.roundRect(S24.rahmen + 2, y - 25, 74, 50, 8), '#120a20');
  });
  // die Riegel stecken im Rahmen und ziehen sich zurück
  ctx.save();
  ctx.translate(-weit, 0);
  RIEGEL.forEach((y, i) => {
    const w = s2(clamp((d - 0.2) * 1.9 - 0.07 * i));
    const x1 = mix(S24.rahmen + 68, S24.x1 + 26, w);
    if (traeger === 'riegel' && i === 5) return;
    riegel(ctx, S24.x1 - 90, x1, y, 42);
  });
  // die Tür: Holz links, das Schlossgehäuse aufgeschnitten
  ctx.drawImage(art('s4 424 tuer', 1900, 1160, (c) => {
    c.translate(400, 40);
    form(c, rect(-400, -40, S24.x1 + 454, H + 80), '#3c3476', sh(-400, 200, 700, 500, '#7a6cc0', 0.6), sh(0, 1140, 0, 700, '#1c1546', 0.8));
    for (let k = 0; k < 12; k++) box(c, -380 + k * 160, -40, 5, H + 80, 'rgba(14,8,40,.5)');
    form(c, rect(S24.x1 + 14, -40, 40, H + 80), '#6a5cb0', sh(S24.x1 + 60, 0, S24.x1 + 10, 0, '#ffd08a', 0.8));
    form(c, (q) => q.roundRect(S24.x0 - 34, S24.y0 - 34, S24.x1 - S24.x0 + 60, S24.y1 - S24.y0 + 68, 44), 'rgba(8,4,30,.55)');
    form(c, (q) => q.roundRect(S24.x0 - 44, S24.y0 - 44, S24.x1 - S24.x0 + 66, S24.y1 - S24.y0 + 68, 44), MESS.grund, sh(S24.x0 - 60, 0, 1000, 700, MESS.licht, 0.85), sh(1400, 960, 900, 500, MESS.dunkel, 0.9));
    form(c, (q) => q.roundRect(S24.x0, S24.y0, S24.x1 - S24.x0 - 22, S24.y1 - S24.y0 - 20, 24), '#1c1440', sh(S24.x0 - 10, S24.y0 - 10, 700, 420, '#4a3a86', 0.8), sh(1400, 900, 800, 500, '#0a0622', 0.8));
    for (let k = 0; k < 9; k++) strich(c, [[S24.x0 + 30, S24.y0 + 40 + k * 86], [S24.x1 - 60, S24.y0 + 30 + k * 86]], 'rgba(150,130,220,.08)', 14);
    for (const [x, y] of [[334, 94], [1304, 94], [334, 814], [1304, 814]]) { form(c, (q) => q.arc(x, y, 17, 0, 7), MESS.hell, sh(x + 14, y + 16, x - 4, y - 4, MESS.dunkel, 0.9)); strich(c, [[x - 9, y + 6], [x + 9, y - 6]], MESS.tief, 4); }
    // Schiene, die alle Riegel zieht
    form(c, rect(1244, 90, 34, 740), MESS.dunkel, sh(1240, 0, 1270, 0, MESS.hell, 0.8));
  }), -400, -40);
  const dreh = d * 2 * Math.PI;
  const ruhig = (key, x, y, r, n, a, o) => (d > 0 && d < 1 ? zahnrad(ctx, x, y, r, n, a, o) : ctx.drawImage(art(`s4 rad ${key} ${d >= 1}`, 2 * r + 60, 2 * r + 60, (c) => zahnrad(c, r + 30, r + 30, r, n, a, o)), x - r - 30, y - r - 30));
  const stahl = { grund: '#7f8fd0', hell: '#c4d2ff', licht: '#f2f6ff', dunkel: '#3a4788', tief: '#141a48' };
  ruhig('b', 560, 246, 132, 22, -dreh * 1.6 + 0.1, { speichen: 4, ton: stahl });
  ruhig('c', 556, 712, 118, 20, -dreh * 1.75 + 0.06, { speichen: 4, ton: stahl });
  ruhig('d', 1108, 300, 148, 24, -dreh * 1.4 + 0.12, { speichen: 6 });
  ruhig('e', 1112, 668, 124, 20, -dreh * 1.7 + 0.16, { speichen: 5, ton: stahl });
  ruhig('a', LOCH24[0], LOCH24[1], 206, 34, dreh, { speichen: 6 });
  form(ctx, (q) => q.arc(...LOCH24, 78, 0, 7), MESS.tief, sh(760, 420, 860, 540, '#6a4a2a', 0.6));
  // Goldlicht wandert über das Gehäuse
  if (traeger !== 'schluessel') schluessel24(ctx, drin, dreh);
  ctx.restore();
}
const riegel = (ctx, x0, x1, y, d) => { form(ctx, (q) => q.roundRect(x0, y - d / 2, x1 - x0, d, [0, d * 0.42, d * 0.42, 0]), '#a8b6e8', sh(0, y - d * 0.62, 0, y + d * 0.1, '#ffffff', 0.9), sh(0, y + d * 0.62, 0, y, '#3f4c90', 0.9)); };
const KEY24 = { l: 960, x: -30 };
const schluessel24 = (ctx, drin, dreh) => { const x = mix(-760, KEY24.x, drin); innen(ctx, rect(-900, 0, 900 + LOCH24[0] + 60, H), (c) => { form(c, [[x + 100, 522], [x + 860, 522], [x + 860, 560], [x + 100, 560]], null, sh(0, 512, 0, 566, '#0a0622', 0.6)); schluessel(c, x, LOCH24[1], KEY24.l, { dreh }); }); };
// 4.23 ⇒ 4.24: sein Schlüssel wird riesig, legt sich um und fährt ins Schloss
const nach424 = wird('schluessel', (ctx, u, A, B) => {
  const e = q4(lin(0, 0.9, u));
  legt(ctx, A, [1080, 420], [mix(1080, 960, e), mix(420, 470, e)], mix(1, 2.2, e));
  const h = 1.8 * ISO.c * 2.75;
  const [kx, ky] = [1010 + 0.24 * h, 560 + 0.95 * 66 * 2.75 - 1.004 * h];
  const l = mix(0.36 * h, KEY24.l, e);
  const kA = mix(1, 2.2, e); const ab = q4(lin(0.12, 0.9, u)); // zuerst noch in seiner Hand
  const [sx, sy] = [mix(mix(1080, 960, e) + (kx - 1080) * kA, KEY24.x - 60, ab), mix(mix(420, 470, e) + (ky - 420) * kA, LOCH24[1], ab)];
  const rund = 2100 * c3i(lin(0.16, 0.92, u)) + 60 * s2(lin(0.08, 0.2, u)); // rund um den Schlüssel geht das Schloss auf
  if (rund > 1) { innen(ctx, circlePts(sx, sy, rund, 90), (c) => legtWeit(c, B, LOCH24, [mix(sx, LOCH24[0], s2(lin(0.3, 1, u))), mix(sy, LOCH24[1], s2(lin(0.3, 1, u)))], mix(1.3, 1, e))); ctx.save(); ctx.strokeStyle = MESS.grund; ctx.lineWidth = 16; ctx.beginPath(); ctx.arc(sx, sy, rund, 0, 7); ctx.stroke(); ctx.restore(); }
  schluessel(ctx, sx, sy, l, { winkel: mix(-90, 0, e) });
}, { lead: 0.4, dur: 1.0, an: 0.05, aus: 0.08 });

// ══ 4.26 · die Straße von oben, am helllichten Tag, und ein Haus ist nur ein weißer Fleck ══
const FLECK = { x: 1010, y: 96, w: 250, h: 250 };
const TAG = [[0, '#6f7fae'], [0.4, '#a9b4d2'], [0.7, '#d5d6de'], [1, '#f7edd8']];
const HAEUSER26 = [[26, 84, 232, 270, '11', 0], [300, 60, 262, 296, '13', 1], [620, 90, 330, 262, '15', 2], [1326, 70, 262, 288, '19', 1], [1636, 92, 262, 262, '21', 0], [70, 716, 270, 280, '12', 2], [398, 728, 240, 300, '14', 0], [696, 712, 300, 280, '16', 1], [1056, 726, 260, 300, '18', 2], [1374, 714, 250, 280, '20', 0], [1684, 728, 240, 290, '22', 1]];
function h426(ctx, t, s) {
  standbild(ctx, 's4 426 karte', (c) => {
    flaeche(c, '426 grund', -40, -40, W + 80, H + 80, (x, y) => 0.42 + 0.4 * fall(x, y, 700, 300, 1200, 0.8), [[0, '#4a6a78'], [0.4, '#7f9f8f'], [0.75, '#b9c69e'], [1, '#e9e0ae']]);
    form(c, rect(-40, 396, W + 80, 282), '#d9d4cf', sh(300, 390, 300, 520, '#fffaea', 0.7));
    form(c, rect(-40, 446, W + 80, 182), '#7d86aa', sh(300, 440, 1700, 620, '#b9bdd0', 0.7));
    for (let x = 0; x < W; x += 170) box(c, x, 534, 96, 7, 'rgba(255,250,236,.75)');
    const F = [['#e3c48e', '#b48f5c', '#7c6248'], ['#a9b8e6', '#6a7cbc', '#46568e'], ['#c9a9cc', '#8f6c9c', '#5f4676']];
    for (const [x, y, w, h, nr, f] of HAEUSER26) {
      const [a, b, d] = F[f];
      form(c, rect(x + 34, y + 30, w, h), 'rgba(42,44,92,.38)');
      form(c, rect(x, y, w, h / 2), a, sh(x, y - 20, x + w, y + h * 0.6, '#fff0d2', 0.55)); form(c, rect(x, y + h / 2, w, h / 2), b, sh(x, y + h, x, y + h * 0.4, d, 0.7));
      for (let i = 1; i < 8; i++) box(c, x, y + (h * i) / 8, w, 2, 'rgba(60,40,80,.2)');
      form(c, rect(x + w * 0.74, y + h * 0.2, 34, 40), d); form(c, rect(x + w * 0.74 + 20, y + h * 0.2 + 22, 34, 34), 'rgba(42,44,92,.3)');
      form(c, rect(x + w / 2 - 17, y < 400 ? y + h : 628, 34, y < 400 ? 446 - y - h : y - 628), '#efe8da');
      type(c, nr, x + w / 2, y + h / 2 + 34, { size: 92, font: 'serif', align: 'center', color: '#fff8e6' });
    }
    for (const [x, y, r] of [[278, 384, 34], [590, 372, 40], [976, 384, 30], [1300, 388, 34], [1612, 378, 38], [370, 700, 34], [666, 704, 32], [1026, 706, 38], [1344, 702, 30], [1650, 706, 36], [20, 704, 40]]) { form(c, (q) => q.arc(x + 20, y + 20, r, 0, 7), 'rgba(42,44,92,.35)'); form(c, (q) => blob(q, circlePts(x, y, r, 9).map(([a, b], i) => [a + 4 * Math.sin(i * 2.4), b + 4 * Math.cos(i * 3)])), '#5c8f78', sh(x - r, y - r, x + r * 0.4, y + r * 0.4, '#d9e6a4', 0.85)); }
  });
  if (traeger !== 'fleck') { // das eine: gar nichts
    const { x, y, w, h } = FLECK;
    form(ctx, [[x + 6, y - 4], [x + w * 0.4, y + 3], [x + w + 4, y - 2], [x + w - 3, y + h * 0.5], [x + w + 5, y + h + 2], [x + w * 0.55, y + h - 4], [x - 3, y + h + 4], [x + 4, y + h * 0.45]], '#fffef8');
  }
  autoOben(ctx, 520 + 60 * (t - s.a), 492, 150, { lack: 'creme' }); autoOben(ctx, 1500, 586, 150, { lack: 'pflaume' });
  // Leute überall, keiner bleibt stehen
  const leute = [[-60, 420, 1, 58, 3], [300, 424, 1, 46, 6], [820, 418, -1, 52, 1], [1240, 426, -1, 60, 9], [1700, 420, -1, 48, 4], [160, 652, 1, 50, 8], [640, 656, -1, 56, 2], [980, 650, 1, 60, 10], [1420, 654, 1, 44, 5], [1800, 650, -1, 52, 7]];
  leute.forEach(([x0, y, way, v, who]) => { const x = x0 + way * v * 1.3 * (t - s.a); schattenOben(ctx, x, y, [58, 52], 26, (c) => personOben(c, 0, 0, 56, { wer: crowd(who) }), { a: 0.45 }); personOben(ctx, x, y, 62, { wer: crowd(who), richtung: way > 0 ? 0 : 180, ph: (x - x0) / 100, amp: 0.8, licht: [-0.7, -0.7] }); });
  // auf „finds out“ sieht man, wie leer der Fleck ist
  const v = s2(lin(s.w('never') - 0.1, s.w('finds') + 0.2, t));
  if (v > 0) { const { x, y, w, h } = FLECK; box(ctx, 0, 0, W, H, `rgba(38,44,96,${(0.4 * v).toFixed(3)})`); if (traeger !== 'fleck') blass(ctx, v, (c) => { halo(c, x + w / 2, y + h / 2, 330, '#fffdf0', 0.55); form(c, rect(x + 2, y + 1, w - 4, h - 1), '#fffef8'); }); }
}
// 4.25 ⇒ 4.26: ein Riegel wird die Stange, an der ein schwerer Vorhang aufgezogen wird
const nach426 = wird('riegel', (ctx, u, A, B) => {
  legt(ctx, A, [0, 0], [0, 0], 1);
  const st1 = q4(lin(0, 0.42, u));
  const zug = s2(lin(0.3, 1, u));
  const b = 1150;
  const x = mix(W + 60, -b - 80, zug); // linke Kante des Vorhangs: rechts davon ist schon das neue Bild
  if (zug > 0) {
    innen(ctx, rect(x + b * 0.6, -40, W * 2, H + 80), (c) => legt(c, B, [0, 0], [0, 0], 1));
    form(ctx, rect(x + b, 0, 130, H), null, sh(x + b, 0, x + b + 130, 0, '#120a34', 0.6 * (1 - lin(0.85, 1, u))));
    ctx.drawImage(vorhang(b, H + 60), x - 20, 34);
  }
  const weg = lin(0.8, 1, u);
  const [x0, x1, y, d] = [mix(S24.x1 - 90 - 330, -60, st1), mix(S24.x1 + 26 - 330, W + 60, st1), mix(RIEGEL[5], 44, st1) - 130 * s2(weg), mix(42, 34, st1)];
  riegel(ctx, x0, x1, y, d);
}, { lead: 0.3, dur: 1.15, an: 0.05, aus: 0.05 });

// ══ 4.27 · vier Türen, vier Kuverts, es schneit ══
const TUEREN27 = [232, 700, 1168, 1636];
const HEB27 = 3;
const ARM27 = dress(['#56627e', '#dfe6ff', '#28304e'], 'tan'); // irgendjemand: Orange gehört nur ihr auf dem Heimweg
function h427(ctx, t, s) {
  standbild(ctx, 's4 427 ort', (c) => {
    flaeche(c, '427 wand', -40, -40, W + 80, 780, (x, y) => 0.2 + 0.4 * fall(x, y, 1500, 420, 760, 1) + 0.1 * (y / 700), [[0, '#0f1b4e'], [0.4, '#25397f'], [0.7, '#5166ac'], [1, '#93a6d8']]);
    for (let y = 8; y < 700; y += 46) box(c, -40, y, W + 80, 4, 'rgba(8,14,48,.3)');
    TUEREN27.forEach((x) => haustuer(c, x, 676, 600, { licht: 0, tag: 0.34, stufen: 0 }));
    // eine lange Stufe vor allen Türen, verschneit
    form(c, rect(-40, 676, W + 80, 74), '#8a9acb', sh(0, 670, 0, 740, '#dfe6f8', 0.85));
    form(c, rect(-40, 750, W + 80, 400), '#2c3b80', sh(0, 744, 0, 800, '#6b7ec2', 0.8), sh(0, 1100, 0, 860, '#0f1846', 0.8));
    TUEREN27.forEach((x) => form(c, [[x - 160, 682], [x + 160, 682], [x + 196, 742], [x - 196, 742]], null, sh(x, 680, x, 750, '#2a376e', 0.45)));
    for (const [y, seed] of [[676, 1], [750, 4]]) { const r = prng(seed); form(c, (q) => blob(q, [...Array.from({ length: 34 }, (_, i) => [-60 + i * 62, y - 9 - 7 * r()]), ...Array.from({ length: 34 }, (_, i) => [1986 - i * 62, y + 5 + 8 * r()])]), '#eef2ff', sh(0, y - 16, 0, y + 12, '#a9b6e0', 0.5)); }
  });
  const nimmt = s.w('one in') - 0.05; // ein Kuvert von vieren
  const hoch = c3i(lin(nimmt + 0.1, nimmt + 1.25, t));
  const schnee = lin(nimmt, s.b + 0.2, t);
  TUEREN27.forEach((x, i) => {
    const rot = [-0.1, 0.06, 0.14, -0.05][i];
    if (i === HEB27) return;
    const versinkt = s2(schnee);
    form(ctx, [[x - 104, 728], [x + 112, 728], [x + 130, 744], [x - 90, 744]], 'rgba(20,28,74,.4)');
    kuvert(ctx, x, 708, 212, { flach: 0.42, rot, hell: mix(1, 0.86, versinkt) });
    if (versinkt > 0.02) { const g = versinkt; const r = prng(i + 5); const top = Array.from({ length: 11 }, (_, k) => [x - 128 + k * 25.6, 744 - (14 + 62 * g) * Math.sin(((k + 0.6) / 11.2) * Math.PI) ** 0.6 + 5 * r()]); blass(ctx, s2(lin(0.02, 0.25, g)) * 0.94, (c) => form(c, (q) => blob(q, [...top, [x + 136, 752], [x - 136, 752]]), '#f4f6ff', sh(x + 120, 756, x - 20, 690, '#a3b1de', 0.75))); }
  });
  { // das eine wird aufgehoben
    const x = TUEREN27[HEB27]; const [kx, ky] = [x - 60 * hoch, 708 - 800 * hoch];
    const an = s2(lin(nimmt - 0.5, nimmt + 0.02, t));
    if (hoch < 0.02) form(ctx, [[x - 104, 728], [x + 112, 728], [x + 130, 744], [x - 90, 744]], 'rgba(20,28,74,.4)');
    if (hoch > 0) halo(ctx, kx, ky, 330, '#ffdf9a', 0.7 * s2(lin(0, 0.3, hoch)) * (1 - 0.3 * hoch));
    kuvert(ctx, kx, ky, mix(212, 300, hoch), { flach: mix(0.42, 0.95, s2(lin(0, 0.4, hoch))), rot: mix(0.06, -0.14, hoch) });
    if (an > 0) {
      const o = { look: ARM27, side: 'right', pose: POSE.pinch, yaw: 40, pitch: 0, roll: -50, l: 0.9, r: 0.2, top: 0.8, shade: 0.7 };
      const size = 380;
      const picture = art('s4 hand427', 900, 1500, (c) => { const p = aim([250, 250], 'index', size, o); hand(c, ...p, size, { ...o, elbow: [p[0] + 300, 1900] }); });
      const [zx, zy] = [kx + mix(86, 118, hoch) + 620 * (1 - an), ky + mix(18, 60, hoch) + 420 * (1 - an)];
      ctx.drawImage(picture, zx - 250, zy - 250);
    }
  }
  // Steinband mit der Zahl
  const zahl = [{ w: 'ONLY', t: s.w('only') }, { w: 'ABOUT', t: s.w('about') }, { w: '1', t: s.w('one in') }, { w: 'IN', t: s.w('in four') }, { w: '4', t: s.w('four rapes') }, { w: 'REPORTED', t: s.w('reported') }];
  blass(ctx, s2(lin(s.a + 0.45, s.a + 0.8, t)), (c) => type(c, '2024', 84, 868, { size: 60, font: 'sans', weight: 800, sp: 4, color: '#a9bdf6' }));
  words(ctx, t, zahl, 300, 872, { size: 104, color: '#fdf6e2', sp: 3 });
  if (traeger !== 'schnee') flocken(ctx, t, 170, { tempo: 92, gross: [1.6, 5.4] });
}
// 4.26 ⇒ 4.27: der weiße Fleck wird das Kuvert auf der Schwelle, die Straße verblasst im Schnee
const nach427 = wird('fleck', (ctx, u, A, B, t) => {
  const e = q4(lin(0, 0.85, u));
  const [fx, fy] = [FLECK.x + FLECK.w / 2, FLECK.y + FLECK.h / 2];
  const [zx, zy] = [TUEREN27[HEB27], 708];
  const [x, y] = [mix(fx, zx, e), mix(fy, zy, e) - 120 * Math.sin(Math.PI * e)];
  legt(ctx, A, [fx, fy], [mix(fx, 960, 0.4 * e), mix(fy, 420, e)], mix(1, 1.5, e));
  // eine Schneewehe steigt durchs Bild, darunter liegt schon die Schwelle
  const steigt = mix(H + 90, -110, s2(lin(0.06, 0.8, u)));
  const wehe = (off) => Array.from({ length: 25 }, (_, i) => [-40 + i * 84, steigt + off + 26 * Math.sin(i * 0.8 + 1) + 12 * Math.sin(i * 2.1)]);
  if (steigt < H + 60) { innen(ctx, [...wehe(0), [W + 60, H + 400], [-60, H + 400]], (c) => legt(c, B, [960, H], [960, H + 40 * (1 - e)], 1.1 - 0.1 * e)); form(ctx, [...wehe(-34), ...wehe(20).toReversed()], '#eef2ff', sh(0, steigt + 30, 0, steigt - 30, '#a9b6e0', 0.6)); }
  blass(ctx, 0.8 * Math.sin(Math.PI * u), (c) => flocken(c, t, 170, { tempo: 92, gross: [1.6, 5.4] }));
  const w = mix(FLECK.w, 212, e); const h = mix(FLECK.h, 212 * 0.66 * 0.42, e);
  const wirdK = s2(lin(0.45, 0.85, u));
  if (wirdK < 1) blass(ctx, 1, (c) => { c.save(); c.translate(x, y); c.rotate(0.06 * e + 0.5 * Math.sin(Math.PI * e)); form(c, rect(-w / 2, -h / 2, w, h), '#fffef8'); c.restore(); });
  if (wirdK > 0) kuvert(ctx, x, y, w / 0.9 * mix(0.9, 0.9, e), { flach: mix(0.9, 0.42, e), rot: 0.06 * e + 0.5 * Math.sin(Math.PI * e), a: wirdK });
}, { lead: 0.42, dur: 1.1, an: 0.05, aus: 0.06 });

// ══ 4.28, 4.29 · drei Scheiben schreiben im selben Takt denselben Satz ══
const ZEIL28 = [188, 446, 704];
const welle28 = memo('s4 welle28', () => { const random = prng(28); const out = []; let x = 0; while (x < 1330) { const l = 60 + 130 * random(); for (let k = 0; k * 15 < l; k++) out.push([x + k * 15, (k % 2 ? -1 : 1) * (12 + 24 * random()) - (random() > 0.86 ? 34 : 0), k === 0]); x += l + 46; } return out; });
function h428(ctx, t, s) {
  standbild(ctx, 's4 428 tafel', (c) => {
    flaeche(c, '428 tafel', -40, -40, W + 80, 1000, (x, y) => 0.08 + 0.52 * fall(x, y, 960, 480, 900, 0.6), [[0, '#050d18'], [0.3, '#0a2027'], [0.6, '#14403a'], [1, '#3a7360']]);
    const random = prng(428);
    for (let i = 0; i < 7; i++) { const [x, y, l] = [1500 * random(), 80 + 760 * random(), 500 + 600 * random()]; form(c, [[x, y], [x + l, y - 40], [x + l, y + 70], [x, y + 110]], null, sh(x, y - 20, x + 10, y + 120, TAF.licht, 0.1)); }
    form(c, rect(-40, 930, W + 80, 46), HOLZ4.dunkel, sh(0, 924, 0, 960, '#b98a63', 0.8)); form(c, rect(-40, 976, W + 80, 140), '#2e2028', sh(0, 970, 0, 1000, '#7a5648', 0.7));
  });
  const an = s.w('at this') - 0.1; void an;
  const u = lin(s.w('all three') - 0.05, s.w('same') + 0.35, t);
  const eins = q4(lin(s.r('4.29') - 0.62, s.r('4.29') + 0.22, t)); // drei Zeilen werden ein Satz
  ZEIL28.forEach((y, k) => {
    const yy = mix(y, 446, eins);
    const bis = u * welle28.length;
    const ver = 1 - s2(lin(0.5, 0.97, eins));
    if (ver > 0 && u > 0) blass(ctx, ver, (c) => {
      let line = []; const flush = () => { if (line.length > 1) { strich(c, line.map(([a, b]) => [a + 2, b + 3]), rgba(TINTE[k], 0.25), 12); strich(c, line, TINTE[k], 7); } line = []; };
      welle28.forEach(([x, dy, neu], i) => { if (i > bis) return; if (neu) flush(); line.push([430 + x, yy + dy + 10]); }); flush();
    });
    const takt = u > 0 && u < 1 ? Math.sin(t * 17) : 0;
    const stiftX = u > 0 && u < 1 ? 430 + (welle28[Math.min(welle28.length - 1, Math.floor(u * welle28.length))][0]) : null;
    if (stiftX !== null) blass(ctx, s2(u / 0.06) * s2((1 - u) / 0.06), () => { const sy = yy + 10 + 14 * takt; ctx.save(); ctx.globalCompositeOperation = 'screen'; form(ctx, [[196, yy - 30], [196, yy + 30], [stiftX, sy + 3], [stiftX, sy - 3]], null, sh(196, yy, stiftX, sy, P.c1, 0.3, 0.8)); ctx.restore(); halo(ctx, stiftX, sy, 74, P.c1, 0.9); stueck(ctx, stiftX + 20, sy - 18, 62, 20, -52, TINTE[k]); });
    if (traeger !== 'satz') ki(ctx, KIS[k], 196, y + 5 * Math.sin(t * 1.1 + k), 80, { t, wach: 1, spricht: u > 0 && u < 1 ? 0.5 + 0.3 * takt : 0, name: 'unten', schrift: 26, tuch: 1 });
  });
  // derselbe Satz dreimal, wie ein Echo
  if (traeger !== 'satz') satz28(ctx, t, s, 1);
}
function satz28(ctx, t, s, a) {
  const z1 = spoken(s.T, 'without', 'spying', s.r('4.29') - 0.3, { spying: 'SPYING,' }).map((o) => ({ ...o, w: o.w.replace('SPYING,,', 'SPYING,') }));
  const z2 = [{ w: 'HARDLY', t: s.w('hardly') }, { w: 'SOLVABLE', t: s.w('solved') }];
  const echo = s2(lin(s.w('hardly') - 0.2, s.w('solved') + 0.4, t));
  for (const [k, dx, dy, al] of [[2, 46, 58, 0.26], [1, 23, 29, 0.45], [0, 0, 0, 1]]) {
    const f = [0.35, 1, 1][k] !== undefined ? mix(0.2, 1, echo) : 1;
    blass(ctx, al * a * (k ? echo : 1), (c) => { words(c, t, z1, 1130 + dx * f, 440 + dy * f, { size: 172, align: 'center', sp: 4, color: k ? TINTE[k] : '#fff6e2' }); words(c, t, z2, 1130 + dx * f, 640 + dy * f, { size: 172, align: 'center', sp: 4, color: k ? TINTE[k] : '#fff6e2' }); });
  }
}
// 4.27 ⇒ 4.28: die Tafel fährt von oben herunter, was schneit, ist Kreidestaub
const nach428 = wird('schnee', (ctx, u, A, B, t) => {
  const e = q4(u);
  const y = -H * (1 - e);
  legt(ctx, A, [0, 0], [0, 130 * e], 1);
  form(ctx, rect(0, y + H, W, 60), null, sh(0, y + H, 0, y + H + 60, '#050a24', 0.7 * (1 - lin(0.9, 1, u))));
  legt(ctx, B, [0, 0], [0, y], 1);
  const f = 1 - s2(lin(0.55, 1, u));
  blass(ctx, f, (c) => flocken(c, t, 170, { tempo: 92, gross: [1.6, 5.4] }));
}, { lead: 0.42, dur: 1.05, an: 0.05, aus: 0.05 });

// ══ 4.30 · eine geschlossene Tür, haushoch, an der Klinke das goldene Tuch ══
// NAHT 4 → 5: im letzten Bild steht `klinke(ctx, 1170, 470, 640, { nach: 'links', tuch: 1 })`, Tür haustuer X 420, Y 2670, h 5000
const ENDE30 = { X: 420, Y: 2670, h: 5000 };
const SCH30 = [[190, 330], [372, 540], [170, 720]];
const ANFANG30 = { X: 1130, Y: 936, h: 640 };
const fahrt30 = (t, s) => { const u = lin(s.a + 0.6, s.w('stay out') + 1.0, t); return u < 0.5 ? 2 * u * u : 1 - 2 * (1 - u) ** 2; };
function h430(ctx, t, s, fest = null) {
  const e = fest ?? fahrt30(t, s);
  const h = Math.exp(mix(Math.log(ANFANG30.h), Math.log(ENDE30.h), e));
  const v = (h - ANFANG30.h) / (ENDE30.h - ANFANG30.h);
  // die Klinke wandert geradlinig an ihren Platz, alles andere hängt daran
  const kx0 = ANFANG30.X + 0.15 * ANFANG30.h; const ky0 = ANFANG30.Y - 0.44 * ANFANG30.h;
  const w = mix(v, e, 0.35);
  const [kx, ky] = [mix(kx0, 1170, w), mix(ky0, 470, w)];
  const [X, Y] = [kx - 0.15 * h, ky + 0.44 * h];
  const m = h / 1000;
  const an = (x, y) => [X + x * m, Y + y * m];
  box(ctx, 0, 0, W, H, '#0a0f30');
  if (h < 4980) sicht(ctx, [ANFANG30.X, ANFANG30.Y], [X, Y], h / ANFANG30.h, (c) => c.drawImage(art('s4 430 wand', 2400, 1300, (q) => {
    q.translate(300, 100);
    flaeche(q, '430 wand', -300, -100, 2400, 1080, (x, y) => 0.1 + 0.34 * fall(x, y, 1130, 420, 700, 1), [[0, '#060920'], [0.35, '#121b4c'], [0.7, '#2c3d84'], [1, '#6b80c8']]);
    for (let y = -90; y < 930; y += 52) box(q, -300, y, 2400, 5, 'rgba(4,7,30,.5)');
    form(q, rect(-300, 936, 2400, 300), '#10163f', sh(1130, 930, 1130, 1100, '#3a4a90', 0.7));
  }, 1.4), -300, -100, 2400, 1300));
  // die Tür
  if (traeger !== 'tuer') {
    const nah = h > 2200;
    if (!nah) ctx.drawImage(art('s4 430 tuer', 640, 1400, (c) => haustuer(c, 320, 1384, 1000, { licht: 0, tag: 0.24, klinke: false }), 1.8), X - 320 * m, Y - 1384 * m, 640 * m, 1400 * m);
    else tuerNah(ctx, X, Y, m);
  }
  // Cyan-Schein der Scheiben auf dem Holz, er weicht auf „stay out“
  const bleibt = 1 - s2(lin(s.w('told') - 0.1, s.w('stay out') + 0.55, t));
  if (bleibt > 0) { ctx.save(); ctx.globalCompositeOperation = 'screen'; form(ctx, rect(0, 0, W, H), null, sh(-60 - 500 * (1 - bleibt), 540, 900 * bleibt + 60, 560, P.c2, 0.34 * bleibt)); ctx.restore(); }
  if (h < 2600) {
    const k = h / ANFANG30.h;
    const stelle = (x, y) => [X + (x - ANFANG30.X) * k, Y + (y - ANFANG30.Y) * k];
    if (traeger !== 'satz') KIS.forEach((name, i) => { const [x, y] = stelle(SCH30[i][0] - 520 * (1 - bleibt), SCH30[i][1]); if (x > -160 * k) ki(ctx, name, x, y, 58 * k, { t, wach: 1, tuch: 1, name: null }); });
    const [px, py] = stelle(730, 962);
    wurf(ctx, px, py, 330 * k, [-60 * k, 90 * k], (c) => personF(c, 0, 0, 1000, { look: flatLook('#050820'), back: 1 }), 0.7);
    personF(ctx, px, py, 330 * k, { ...du, t, back: 1, l: 0.8, r: 0.2, nod: 0.5, shade: 0.75 });
  }
  if (traeger === 'tuer') return;
  // das Tuch ist von der Klinke zum Haken am Rahmen gespannt und hält sie zu
  const lang = 0.128 * h;
  const hak = an(252, -424);
  tuch(ctx, 'schnur', { von: [kx - 0.3 * lang, ky + 0.1 * lang], bis: hak, dick: 0.115 * lang, durch: 0.035 * lang, t: t * 0.5 });
  klinke(ctx, kx, ky, lang, { nach: 'links', tuch: 1, t });
  scaled(ctx, ...hak, lang / 640, (c) => { form(c, (q) => q.arc(8, 12, 54, 0, 7), 'rgba(6,6,24,.5)'); form(c, (q) => q.arc(0, 0, 50, 0, 7), MESS.grund, sh(-40, -46, 12, 10, MESS.licht, 0.95), sh(44, 48, 0, 0, MESS.dunkel, 0.9)); for (const [r, a] of [[0, -30], [0, 28]]) strich(c, [[-34, r + a * 0.6], [34, r + a]], '#b87418', 24); strich(c, [[-34, -16], [34, -34]], '#ffd978', 8); });
}
/** So weit reicht das gemalte Stück Tür über das Bild hinaus */
const NAH30 = { x: 760, y: 520, w: 3260, h: 2060 };
/** Das Türblatt ganz nah: eigene Maserung, sonst wird die Vergrößerung leer */
function tuerNah(ctx, X, Y, m) {
  const bild = art('s4 430 nah', NAH30.w, NAH30.h, (c) => { // gemalt für das Ende der Fahrt
    const { X: ex, Y: ey, h } = ENDE30; const k = h / 1000;
    c.translate(NAH30.x, NAH30.y);
    flaeche(c, '430 holz', -NAH30.x, -NAH30.y, NAH30.w, NAH30.h, (x, y) => 0.3 + 0.52 * fall(x, y, 1010, 420, 820, 0.8) + 0.05 * Math.sin(x * 0.11 + 2.2 * Math.sin(y * 0.0032 + x * 0.004)) + 0.035 * Math.sin(x * 0.31 + 1.6 * Math.sin(y * 0.006)), [[0, '#130e2a'], [0.35, '#37294a'], [0.6, '#64495e'], [0.82, '#a07a74'], [1, '#e0b48c']]);
    const random = prng(430);
    for (let i = 0; i < 150; i++) { const x = -740 + 2280 * random(); const y = -560 + 1960 * random(); const l = 140 + 420 * random(); strich(c, Array.from({ length: 7 }, (_, j) => [x + 7 * Math.sin(j * 0.9 + i), y + (l * j) / 6]), `rgba(24,14,38,${0.16 + 0.2 * random()})`, 1.5 + 3.4 * random()); }
    for (const [x, y, r] of [[330, 760, 30], [1380, 210, 24], [700, 180, 18]]) for (let j = 5; j > 0; j--) form(c, (q) => q.ellipse(x, y, r * j * 0.36, r * j * 0.8, 0.05, 0, 7), j % 2 ? 'rgba(30,18,42,.55)' : 'rgba(150,112,112,.35)');
    for (const px of [-132, -44, 44, 132]) { const x = ex + px * k; form(c, rect(x - 11, -600, 22, 2200), '#120b24', sh(x + 14, 0, x - 2, 0, '#8a6a7c', 0.55)); }
    const kante = ex + 220 * k; // Spalt und Rahmen rechts
    form(c, rect(kante - 4, -600, 34, 2200), '#05030f');
    form(c, rect(kante + 30, -600, 500, 2200), '#544a78', sh(kante + 20, 0, kante + 220, 0, '#a79bc8', 0.7), sh(W + 60, 0, 1760, 0, '#231b46', 0.8));
    form(c, rect(kante + 250, -600, 1000, 2200), '#10163f');
    void ey;
  }, 1);
  const { X: ex, Y: ey, h } = ENDE30;
  const k = (m * 1000) / h;
  if (k < 0.999) { // was das gemalte Stück nicht deckt, kommt aus der gezeichneten Tür
    ctx.drawImage(art('s4 430 tuer', 640, 1400, (c) => haustuer(c, 320, 1384, 1000, { licht: 0, tag: 0.24, klinke: false }), 1.8), X - 320 * m, Y - 1384 * m, 640 * m, 1400 * m);
    ctx.save(); ctx.globalAlpha *= s2(lin(0.6, 0.85, k)); ctx.drawImage(bild, X - (ex + NAH30.x) * k, Y - (ey + NAH30.y) * k, NAH30.w * k, NAH30.h * k); ctx.restore();
  } else ctx.drawImage(bild, -NAH30.x, -NAH30.y);
}
// 4.29 ⇒ 4.30: das Echo zieht sich in senkrechte Streifen und ist die Maserung der Tür
const nach430 = wird('satz', (ctx, u, A, B, t, s) => {
  const e = q4(u);
  legt(ctx, A, [0, 0], [0, 0], 1);
  // von der Türmitte aus schiebt sich die Wand nach beiden Seiten auf
  const auf = 1240 * s2(lin(0.3, 0.92, u));
  if (auf > 0) { innen(ctx, rect(1130 - auf, -20, 2 * auf, H + 40), (c) => legt(c, B, [0, 0], [0, 0], 1)); for (const v of [-1, 1]) form(ctx, rect(1130 + v * auf - 7, -20, 14, H + 40), '#5b6cb4'); }
  const da = 1 - s2(lin(0.05, 0.34, u));
  if (da > 0) { ctx.save(); ctx.translate(1130, 540); ctx.scale(mix(1, 0.86, e), mix(1, 1.5, e)); ctx.translate(-1130, -540); satz28(ctx, t, s, da); ctx.restore(); }
  const { X, Y, h } = ANFANG30; const m = h / 1000;
  KIS.forEach((name, k) => { const v = q4(lin(0.05 * k, 0.8 + 0.05 * k, u)); ki(ctx, name, mix(196, SCH30[k][0], v), mix(ZEIL28[k] + 5 * Math.sin(t * 1.1 + k), SCH30[k][1], v), mix(80, 58, v), { t, wach: 1, tuch: 1, name: u < 0.4 ? 'unten' : null, schrift: 26 }); });
  const linien = s2(lin(0.06, 0.3, u)) * (1 - s2(lin(0.74, 1, u)));
  if (linien > 0) blass(ctx, linien, (c) => { for (let i = 0; i < 24; i++) {
    const v = q4(lin(0.04 + 0.01 * (i % 5), 0.76 + 0.02 * (i % 5), u));
    const [x0, y0, l0] = [560 + (i % 12) * 100, 400 + Math.floor(i / 12) * 200 - (i % 3) * 30, 110];
    const [x1, y1, l1] = [X - 210 * m + ((i + 0.5) / 24) * 420 * m, Y - 500 * m, 960 * m];
    const [x, y, l] = [mix(x0, x1, v), mix(y0, y1, v), mix(l0, l1, v)];
    strich(c, [[x, y - l / 2], [x, y + l / 2]], TINTE[i % 3], mix(9, 2.5, v));
  } });
}, { lead: 0.42, dur: 1.1, an: 0.05, aus: 0.06 });

export default () => [
  { id: '4.01', draw: h401, out: nach402 },
  { id: '4.02', draw: gedimmt(faehrt(h402, [1000, 640], 0.05), 0.5), out: nach403 },
  { id: '4.03', draw: gedimmt(faehrt(h403, [930, 700], 0.06)), out: nach404 },
  { id: '4.04', draw: gedimmt(faehrt(h404, [960, 380], 0.06), 0.8), out: nach406 },
  { id: '4.06', draw: gedimmt(faehrt(h406, [1000, 560], 0.07), 0.7), out: nach408 },
  { id: '4.08', draw: gedimmt(h408, 0.6), out: nach411 },
  { id: '4.11', draw: gedimmt(faehrt(h411, [760, 560], 0.07), 0.8), out: nach413 },
  { id: '4.13', draw: gedimmt(faehrt(h413, [960, 600], 0.05), 0.8), out: nach415 },
  { id: '4.15', draw: faehrt(h415, [760, 460], 0.03), out: nach418 },
  { id: '4.18', draw: h418, out: nach419 },
  { id: '4.19', draw: gedimmt(h419, 0.9), out: nach420 },
  { id: '4.20', draw: gedimmt(faehrt(h420, [1322, 562], 0.07), 0.8), out: nach421 },
  { id: '4.21', draw: gedimmt(faehrt(h421, [960, 588], 0.07), 0.8), out: nach422 },
  { id: '4.22', draw: h422, out: nach424 },
  { id: '4.24', draw: gedimmt(faehrt(h424, [960, 480], 0.07), 0.6), out: nach426 },
  { id: '4.26', draw: gedimmt(faehrt(h426, [1135, 230], 0.12)), out: nach427 },
  { id: '4.27', draw: faehrt(h427, [960, 700], 0.07), out: nach428 },
  { id: '4.28', draw: faehrt(h428, [900, 480], 0.08), out: nach430 },
  { id: '4.30', draw: h430 },
];
