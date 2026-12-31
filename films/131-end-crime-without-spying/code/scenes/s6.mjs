// Station 6, Sie wussten es, 6.01 bis 6.41. Bilder: docs/shots.md, Verwandlungen: Übergangskarte in docs/MOTION.md, Dinge: lib/s6_teile.mjs
import {
  art, bk, blob, c3i, c3o, circlePts, clamp, dress, flatLook, form, H, halo, lin, memo, mix, openInto, orb, osc, P, personF, personS, personT, prng, q4, resample, rgba, ring, s2, scaled, sh, spline, spoken, spring, stage, STRIDE, type, W, widthOf, words, xo,
} from '../../../../bausatz/index.mjs';
import { aim, hand, handAt, POSE } from '../../../../bausatz/hands.mjs';
import { kamera, kameraPunkte, ki, kreide, haustuer, laterne, personOben, schachtel, spuren, strich, USA, WHO, crowd, zipfel, lichtkegel } from '../lib/f131_teile.mjs';
import { blass, RAD, rect, standbild, wurf } from '../lib/hook_teile.mjs';
import { autoOben, faden, hinein } from '../lib/s1_teile.mjs';
import { drin, foto, legt } from '../lib/s2_teile.mjs';
import { kuvert } from '../lib/s4_teile.mjs';
import {
  akte, AKTE, buch, buecherwand, fall, flaeche, goldband, kartonBild, lampe6, laterne6, lichtfaden, mikro, NACHT_OCKER, NACHT_SCHIEFER, OCK, PAP, papiersturm, riegel, rolltor, SCH, siegelkarton, strahl, taube,
} from '../lib/s6_teile.mjs';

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
    ohne(weg, () => { if (u <= bisA) A = foto('a', before); if (u >= abB) B = foto('b', after); });
    fn(ctx, u, A, B, t, s);
    if (u < an) legt(ctx, weg ? foto('c', before) : A, [0, 0], [0, 0], 1, 1 - s2(u / an));
    if (u > 1 - aus) legt(ctx, weg ? foto('c', after) : B, [0, 0], [0, 0], 1, s2((u - 1 + aus) / aus));
  },
});
/** Eine einzige ruhige Fahrt über das ganze Bild, auch durch beide Verwandlungen: k0 → k1 um den Punkt f, dazu ein Weg [dx, dy]. ort(id, punkt, t, s) sagt, wo etwas gerade auf dem Schirm liegt */
const FAHRT = {};
const fahrt = (id, bis, draw, { f = [960, 540], k0 = 1, k1 = 1.07, weg = [0, 0] } = {}) => {
  FAHRT[id] = (t, s) => { const u = lin(s.r(id) - 1.2, (bis === null ? s.r(id) + 7 : s.r(bis)) + 1.2, t); return { k: 1 + 2.9 * (mix(k0, k1, u) - 1), f, d: [weg[0] * u, weg[1] * u] }; };
  return (ctx, t, s) => { const { k, d } = FAHRT[id](t, s); ctx.save(); ctx.translate(f[0] + d[0], f[1] + d[1]); ctx.scale(k, k); ctx.translate(-f[0], -f[1]); draw(ctx, t, s); ctx.restore(); };
};
const ort = (id, [x, y], t, s) => { const { k, f, d } = FAHRT[id](t, s); return [f[0] + d[0] + (x - f[0]) * k, f[1] + d[1] + (y - f[1]) * k]; };
const ortK = (id, t, s) => FAHRT[id](t, s).k;
const orte = (id, points, t, s) => points.map((p) => ort(id, p, t, s));
const du = { look: WHO.du.look, hair: WHO.du.hair };
const schritt = (x, h) => x / (STRIDE * h);
const KIS = ['claude', 'chatgpt', 'gemini'];
/** Umriss A wird zu Umriss B: im Umriss liegt A und geht in B über, ringsum steht B schon (ohne Träger). ausA, zuB: Ausschnitt [x, y, breite] in A und in B */
function schrumpft(ctx, u, A, B, von, nach, [ax, ay, aw], [bx, by, bw], { misch = [0.45, 0.9], rand = null } = {}) {
  const e = q4(u);
  const outline = von.map(([x, y], i) => [mix(x, nach[i][0], e), mix(y, nach[i][1], e)]);
  legt(ctx, B, [0, 0], [0, 0]);
  if (u < 0.3) legt(ctx, A, [0, 0], [0, 0], 1, 1 - s2(u / 0.3));
  const [xs, ys] = [0, 1].map((k) => outline.map((p) => p[k])); const K = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  const w = aw * Math.max((K[1] - K[0]) / (W + 120), (K[3] - K[2]) / (H + 120)) * (1 + 0.09 * s2(lin(0, 0.25, u))); void bw; void bx; void by; // A füllt den Umriss immer ganz
  const m = [(K[0] + K[1]) / 2, (K[2] + K[3]) / 2];
  drin(ctx, outline, (c) => { legt(c, A, [ax, ay], m, w / aw); const b = s2(lin(...misch, u)); if (b > 0) legt(c, B, [0, 0], [0, 0], 1, b); });
  if (rand) blass(ctx, Math.sin(Math.PI * u), (c) => strich(c, [...outline, outline[0]], rand, 5));
}
const kreideText = (ctx, text, x, y, size, a = 1, options = {}) => { if (a <= 0.004) return; const { picture, w, h } = kreide(text, size, options); ctx.save(); ctx.globalAlpha *= a; ctx.drawImage(picture, x - (options.mitte ? w / 2 : size * 0.15), y - size * 0.92, w, h); ctx.restore(); };
const box = (ctx, x, y, w, h, colour) => { ctx.fillStyle = colour; ctx.fillRect(x, y, w, h); };
/** Leute dieser Station */
const FORSCHT = { look: dress(['#51657a', '#ffe0ae', '#243140'], 'tan', { hair: '#2a1d20', jaw: 0.92 }), hair: 'bob' }; // sucht im Archiv
const CAMPBELLS = { look: dress(['#5d3a68', '#ffdca4', '#2b1836'], 'light', { hair: '#3a2430', jaw: 0.92 }), hair: 'bun' }; // geht in die Halle
const EINE = { look: dress(['#4f5f86', '#ffdca4', '#262f4c'], 'light', { hair: '#54321f', jaw: 0.92 }), hair: 'curl' }; // steht in der Schachtel, geht durch die vier Rahmen
const UNIFORM = dress(['#22335c', '#cfe0ff', '#0e1733'], 'light', { hair: '#2b1d20' });

// ══ 6.01, 6.02 · Morgengrau: du bindest das Tuch wieder um das Objektiv ══
const K1 = { yaw: -52, pitch: 10, von: 20, linse: 3 };
const KG1 = 1720;
const KN1 = kameraPunkte(0, 0, KG1, K1).knoten;
const KM1 = [960 - KN1[0], 520 - KN1[1]];
const HAND1 = [-1, 1].map((side) => ({ pose: POSE.grip, side: side < 0 ? 'left' : 'right', yaw: 150, pitch: 8, roll: side * -14, look: WHO.du.look, l: side < 0 ? 0.9 : 0.3, r: side < 0 ? 0.2 : 0.35, top: 0.3, shade: 0.8 }));
const handBild1 = (i) => art(`s6 hand1 ${i}`, 760, 1100, (c) => hand(c, 380, 420, 470, HAND1[i]), 1);
const zieht1 = (t, s) => bk(lin(s.w('still') - 0.16, s.w('still') + 0.24, t), 2) * 0.8 + 0.2 * s2(lin(s.w('do') - 0.1, s.w('do') + 0.2, t));
function h601(ctx, t, s) {
  standbild(ctx, 's6 601 himmel', (c) => {
    flaeche(c, '601', -40, -40, W + 80, H + 80, (x, y) => 0.1 + 0.34 * (y / H) ** 1.3 + 0.62 * fall(x, y, 330, 930, 620, 0.55), [[0, SCH.nacht], [0.3, '#2b3c4c'], [0.55, '#5d6f78'], [0.78, '#b08a58'], [1, '#f6cf86']]);
    const random = prng(61);
    for (let x = -60; x < W + 60;) { const [w, h] = [120 + 130 * random(), 90 + 130 * random()]; form(c, [[x, H + 20], [x, 960 - h], [x + w / 2, 900 - h - 30 * random()], [x + w, 960 - h], [x + w, H + 20]], '#1b2632', sh(x, 0, x + w * 0.7, 0, x < 700 ? '#8a6a48' : '#33444f', 0.5)); if (random() > 0.4) form(c, rect(x + w * 0.7, 850 - h, 22, 90), '#151e29', sh(x + w * 0.7, 0, x + w * 0.7 + 16, 0, '#7a6048', 0.5)); x += w - 4; }
  });
  const zug = zieht1(t, s);
  ctx.save(); ctx.translate(960, 520); ctx.rotate(0.012 * zug + 0.004 * Math.sin(t * 1.1)); ctx.translate(-960, -520);
  ctx.drawImage(art('s6 601 kamera', 2300, 1500, (c) => kamera(c, KM1[0] + 200, KM1[1] + 200, KG1, { ...K1, t: 634, tuch: 1, enden: 0, wind: 0.2, warm: 0.5, kuehl: 0.7, halter: { art: 'arm', nach: [640, -330] }, ton: { licht: '#b7cbd6', hell: '#6d8ba0', grund: '#3b5670', dunkel: '#1b2c3f', innen: '#0d1826', warm: '#e8a95c' } })), -200, -200);
  ctx.restore();
  if (traeger === 'band') return;
  const m = [1, 2].map((k) => k && [960, 520]);
  [-1, 1].forEach((side, i) => { // zwei Enden, zwei Hände
    const [hx, hy] = [960 + side * (218 + 74 * zug), 640 - 26 * zug + 4 * Math.sin(t * 1.6 + i)];
    const g = handAt(hx, hy, 470, HAND1[i]).grip;
    const slack = 46 * (1 - zug);
    goldband(ctx, spline([m[i], [mix(960, g.x, 0.5), mix(520, g.y, 0.5) + slack], [g.x, g.y]], 20), [96, 70, 62, 58]);
    zipfel(ctx, g.x, g.y, 330, side < 0 ? 158 - 16 * zug : 22 + 16 * zug, { t, wind: 0.45, seed: i * 2 + 1, breit: 104 });
    ctx.drawImage(handBild1(i), hx - 380, hy - 420);
  });
  scaled(ctx, 960, 520, 1.5 - 0.22 * zug, (c) => { // der Knoten zieht sich zusammen
    form(c, (q) => blob(q, [[-62, -30], [-10, -54], [48, -38], [64, 6], [38, 46], [-20, 54], [-64, 26]]), '#f0ab2b', sh(-60, 40, 20, -10, '#ffe79b', 0.9), sh(60, -50, 0, 0, '#a8661a', 0.9));
    form(c, (q) => blob(q, [[-24, -52], [6, -30], [14, 10], [0, 54], [-20, 50], [-8, 6], [-16, -28]]), '#b06a1c', sh(-24, 0, 16, 0, '#7d4413', 0.7));
  });
}

// ══ 6.03 · du liest auf einer viel zu langen Leiter weiter, unten wird es Tag ══
const L3 = { x0: 1130, x1: 1010, b: 300 }; // Leiter: Mitte unten (y 1500) und oben (y −400), Breite
const leiterX = (y) => mix(L3.x1, L3.x0, (y + 400) / 1900);
const BUCH3 = [1214, 432];
function h603(ctx, t, s) {
  const e = s2(lin(s.r('6.03') - 0.5, s.r('6.04') + 0.6, t));
  ctx.save(); ctx.translate(0, 150 * e - 60);
  standbild3(ctx);
  halo(ctx, 480, 1130, 1500, '#ffcf86', 0.34 + 0.3 * e, { flat: 0.55 });
  halo(ctx, 1160, 380, 560, OCK.licht, 0.5);
  const seite = lin(s.w('kept') - 0.1, s.w('kept') + 0.75, t);
  personS(ctx, 1040, 836, 560, { ...du, t, arms: 'carry', loadH: 60, l: 0.25, r: 1, front: 0.4, nod: -0.55, shade: 0.7, load: (c, x, y, w) => {
    if (traeger === 'band') { buch(c, x + 76, y + 40, w * 1.55, { blatt: seite }); return; }
    goldband(c, spline([[x + 76, y + 20], [x + 96, y + 90], [x + 70 + 10 * Math.sin(t * 1.9), y + 190], [x + 92 + 16 * Math.sin(t * 1.9 - 0.8), y + 300]], 18), [16, 20, 20, 22]);
    buch(c, x + 76, y + 40, w * 1.55, { blatt: seite });
  } });
  standbild3(ctx, true);
  ctx.restore();
}
const standbild3 = (ctx, vorn = false) => ctx.drawImage(art(`s6 603 ${vorn}`, W, 1330, (c) => {
  c.translate(0, 120);
  if (!vorn) {
    c.save(); c.translate(0, -120); buecherwand(c, W, 1330, 262, 7); c.restore();
    flaeche(c, '603 dunkel', 0, -120, W, 1330, (x, y) => 0.9 * fall(x, y, 1120, 400, 620) + 0.75 * fall(x, y, 480, 1200, 900, 0.5), [[0, '#0a0f17', 0.86], [0.35, '#0f1620', 0.62], [1, '#1a1a1c', 0.05]]);
  }
  for (const side of [-1, 1]) {
    if (vorn) continue;
    const p = (y, d) => [leiterX(y) + side * L3.b / 2 + d, y];
    form(c, [p(-130, -17), p(-130, 17), p(1220, 17), p(1220, -17)], '#8a5a2c', sh(p(300, side < 0 ? -20 : 20)[0], 0, p(300, 4)[0], 0, side < 0 ? OCK.hell : '#ffdf9c', 0.8), sh(0, -140, 0, 120, SCH.nacht, 0.7));
  }
  if (!vorn) for (let y = -80; y < 1220; y += 114) { const x = leiterX(y); form(c, rect(x - L3.b / 2, y + 116 - 114, L3.b, 22), '#9c6a34', sh(0, y, 0, y + 16, '#ffd793', 0.7), sh(0, y + 26, 0, y + 14, '#3b2412', 0.8)); form(c, rect(x - L3.b / 2 + 20, y + 24, L3.b - 40, 26), null, sh(0, y + 24, 0, y + 50, '#05080d', 0.55)); }
}, 1.1), 0, -120, W, 1330);
// 6.01 ⇒ 6.03: der Knoten hängt als Lesebändchen herunter, die Kamera fährt an ihm entlang
const nach603 = wird('band', (ctx, u, A, B, t, s) => {
  const q = q4(u);
  legt(ctx, A, [0, 0], [0, -H * q]);
  legt(ctx, B, [0, 0], [0, H * (1 - q)]);
  form(ctx, rect(-10, H * (1 - q) - 60, W + 20, 90), null, sh(0, H * (1 - q) - 60, 0, H * (1 - q), '#0a0f17', 0.75), sh(0, H * (1 - q) + 30, 0, H * (1 - q), '#0a0f17', 0.75));
  const e = s2(lin(s.r('6.03') - 0.5, s.r('6.04') + 0.6, t));
  const ziel = ort('6.03', [1040 + 0.56 * 272, 836 - 0.56 * 560 + 150 * e - 60], t, s);
  const [x0, y0] = [960, 520 - H * q]; const [x1, y1] = [ziel[0], ziel[1] + H * (1 - q)];
  const v = s2(lin(0, 0.3, u));
  const w = mix(96, 13, s2(lin(0.15, 1, u)));
  const lang = mix(60, 160, v);
  const top = [x0, y0]; const end = [mix(x0, x1 + 8, v), mix(y0 + 60, y1 + lang, v)];
  goldband(ctx, spline([top, [mix(top[0], end[0], 0.3) + 70 * Math.sin(u * 5) * (1 - u), mix(top[1], end[1], 0.35)], [mix(top[0], end[0], 0.75) - 46 * Math.sin(u * 5) * (1 - u), mix(top[1], end[1], 0.7)], end], 36), [w * 1.15, w, w, w * 1.1]);
}, { lead: 0.5, dur: 1.05, an: 0.12, aus: 0.14 });

// ══ 6.04 bis 6.06 · Schnitt durch die Wand: innen hell und unruhig, außen schwarz schraffiert ══
const TUER4 = { x: 700, w: 30, y0: 262, y1: 806 };
const schraffur = (ctx) => ctx.drawImage(art('s6 604 schraffur', W, H, (c) => {
  form(c, rect(0, 0, W, H), '#0c1119');
  const random = prng(64);
  for (const [winkel, farbe, n, breit] of [[-0.9, '#2f3d4b', 210, 6], [0.62, '#222d39', 150, 5], [-0.16, '#1a242f', 90, 8]]) {
    c.save(); c.translate(960, 540); c.rotate(winkel);
    for (let i = 0; i < n; i++) { const y = -1200 + (2400 * i) / n + 6 * random(); const [a, l] = [-1200 + 300 * random(), 1700 + 700 * random()]; strich(c, [[a, y], [a + l * 0.5, y + 6 * (random() - 0.5)], [a + l, y + 8 * (random() - 0.5)]], rgba(farbe, 0.55 + 0.45 * random()), breit * (0.5 + 0.8 * random())); }
    c.restore();
  }
  form(c, rect(0, 0, W, H), null, orb(1240, 420, 1100, '#5b7282', 0.22), sh(W + 100, 0, 1500, 0, '#070a10', 0.7), sh(0, H, 0, 800, '#070a10', 0.8));
}, 1), 0, 0);
const schwung4 = (t) => 0.2 * Math.sin(t * 2.1) + 0.05 * Math.sin(t * 5.3);
const KRATZ = Array.from({ length: 9 }, (_, i) => { const random = prng(660 + i * 13); const y = 494 + i * 19; return [[1500 - 70 * random(), y - 40 + 16 * random()], [1290, y - 6 + 18 * random()], [1080, y + 18 * random()], [880 - 50 * random() + 60 * (i % 3), y + 22 + 16 * random()]]; });
function h604(ctx, t, s) {
  schraffur(ctx);
  standbild(ctx, 's6 604 boden', (c) => { form(c, rect(742, 886, 1220, 240), '#161d27', sh(0, 882, 0, 950, '#5f6c70', 0.5), orb(1690, 900, 420, '#8a7348', 0.55)); form(c, rect(742, 882, 1220, 7), '#8c8a86', sh(742, 0, 1100, 0, '#e0c88f', 0.7), sh(1960, 0, 1500, 0, '#2a333d', 0.6)); for (const x of [930, 1180, 1430, 1700]) strich(c, [[x, 890], [x + (x - 960) * 0.22, 1100]], 'rgba(6,9,14,.5)', 4); });
  const seh = s2(lin(s.r('6.04') - 0.3, s.r('6.04') + 0.6, t));
  KIS.forEach((name, k) => { if (traeger !== 'kis') ki(ctx, name, 940 + 262 * k, 232 + 4 * Math.sin(t * 1.1 + k * 2), 92, { t, wach: 0.42 + 0.12 * Math.sin(t * 0.9 + k), name: 'unten', schrift: 34, licht: 0.5 * seh, dreh: -0.3 + 0.25 * Math.sin(t * 0.5 + k) }); });
  words(ctx, t, spoken(s.T, 'nobody', 'nobody', s.a), 870, 640, { size: 190 });
  words(ctx, t, spoken(s.T, 'knows', 'knows', s.a).map((one) => one), 870, 806, { size: 190 });
  // der Kratzer: unter der Schraffur liegt Ocker
  const kratz = (i) => s2(lin(s.w('Is that') + 0.02 + 0.128 * i, s.w('Is that') + 0.2 + 0.128 * i, t));
  if (kratz(0) > 0 && traeger !== 'kratz') {
    ctx.save(); ctx.beginPath();
    KRATZ.forEach((points, i) => { const u = kratz(i); if (u <= 0) return; const line = spline(points, 30).slice(0, Math.max(2, Math.round(30 * u) + 1)); const random = prng(i + 3); const w = line.map((_, k) => (9 + 7 * random()) * Math.sin(Math.PI * clamp(0.04 + 0.94 * (k / 30))) ** 0.45 + 1); line.forEach(([x, y], k) => (k ? ctx.lineTo(x, y - w[k]) : ctx.moveTo(x, y - w[k]))); line.toReversed().forEach(([x, y], k) => ctx.lineTo(x, y + w[line.length - 1 - k])); ctx.closePath(); });
    ctx.clip();
    ctx.drawImage(farbe4(), 760, 420);
    ctx.restore();
  }
  // du stehst auch im Schwarzen
  const da = s2(lin(s.r('6.05') - 0.05, s.r('6.05') + 0.35, t));
  const greift = s2(lin(s.r('6.06') - 0.35, s.w('Is that') + 0.02, t));
  const geht = clamp((t - s.w('Is that') - 0.02) / (0.128 * 9));
  const wackelt = greift * (geht > 0 && geht < 1 ? Math.sin(t * 30) : 0);
  const figur = (look, o = {}) => art6(`604 du ${o.key}`, 700, 760, (c) => personS(c, 420, 720, 570, { ...du, ...(look ? { look } : {}), t: 645, flip: true, arms: 'open', act: 1, hold: 1, l: 0.1, r: 0.8, shade: 0.75, ...o }));
  const [dx, dy] = [1700 - 420 - 40 * greift + 7 * wackelt, 890 - 720 + 3 * wackelt];
  if (da < 1) ctx.drawImage(figur(flatLook('#141c26'), { key: 'flach', arms: 'down' }), dx, dy, 700, 760);
  if (da > 0) {
    halo(ctx, 1560, 560, 420, OCK.licht, 0.35 * da + 0.25 * greift);
    blass(ctx, da * (1 - greift), (c) => c.drawImage(figur(null, { key: 'steht', arms: 'down' }), dx, dy, 700, 760));
    blass(ctx, greift, (c) => c.drawImage(figur(null, { key: 'greift' }), dx, dy, 700, 760));
  }
  innen4(ctx, t);
  if (traeger !== 'tuer') tuer4(ctx, TUER4.x, TUER4.w, TUER4.y0, TUER4.y1);
}
const art6 = (key, w, h, draw, density = 1) => art(`s6 ${key}`, w, h, draw, density);
const farbe4 = () => art6('604 farbe', 840, 420, (c) => { form(c, rect(0, 0, 840, 420), OCK.grund, orb(560, 170, 620, OCK.licht, 1), sh(0, 420, 300, 200, '#7d4a1c', 0.8)); });
const tuer4 = (ctx, x, w, y0, y1) => { form(ctx, rect(x, y0, w, y1 - y0), '#c89a66', sh(x, 0, x + w * 0.8, 0, '#fff0c8', 0.9), sh(x + w + 4, 0, x + w * 0.5, 0, '#4a3324', 0.9)); if (w < 80) for (const s of [-1, 1]) form(ctx, (c) => c.roundRect(s < 0 ? x - 30 : x + w, mix(y0, y1, 0.56), 30, 12, 6), OCK.hell); };
/** Das helle Zimmer im Schnitt, die Lampe schwingt, ihr Licht und alle Schatten wandern mit */
function innen4(ctx, t) {
  const a = schwung4(t);
  const [ax, ay, l] = [360, 160, 250];
  const [lx, ly] = [ax + l * Math.sin(a), ay + l * Math.cos(a)];
  drin(ctx, rect(-20, 150, 722, 658), (c) => {
    c.drawImage(art6('604 zimmer', 760, 700, (q) => {
      q.translate(20, -150);
      form(q, rect(-20, 150, 760, 660), '#b57a34', sh(0, 830, 0, 420, '#5b3216', 0.85), orb(340, 430, 520, '#ffd98c', 0.95));
      for (let x = -10; x < 740; x += 62) form(q, rect(x, 150, 5, 660), 'rgba(90,48,20,.3)');
      form(q, rect(-20, 760, 760, 60), '#5c3518', sh(0, 756, 0, 790, '#f0b45e', 0.7));
      form(q, rect(-20, 640, 760, 10), 'rgba(70,36,16,.6)'); // Leiste
      form(q, rect(60, 300, 130, 170), '#4a2c18', sh(60, 300, 150, 420, '#c98a44', 0.6)); form(q, rect(74, 314, 102, 142), '#7f95a0', sh(74, 456, 140, 340, '#33454f', 0.8));
    }), -20, 150);
    const dx = (lx - 360) * -1.5;
    const schatten = 'rgba(62,28,10,.62)';
    form(c, [[70 + dx, 330], [205 + dx, 318], [212 + dx, 492], [78 + dx, 500]], 'rgba(62,28,10,.38)');
    form(c, rect(60, 300, 130, 170), '#4a2c18', sh(60, 300, 150, 420, '#c98a44', 0.6)); form(c, rect(74, 314, 102, 142), '#7f95a0', sh(74, 456, 140, 340, '#33454f', 0.8)); // Bild
    // Garderobe mit Mänteln, ihr Schatten springt groß über die Wand
    for (const [k, col] of [[1, null], [0, 1]]) {
      const ox = k ? dx * 1.5 + 14 : 0; const g = k ? 1.12 : 1;
      c.save(); c.translate(590 + ox, 420); c.scale(g, g); c.translate(-590, -420);
      form(c, rect(500, 402, 180, 14), k ? schatten : '#4a2c18');
      for (const [x, w, h, ton] of [[528, 74, 250, ['#3c5062', '#c7a878', '#1d2935']], [626, 84, 290, ['#6d4a2a', '#e7b468', '#38220f']]]) form(c, (q) => blob(q, [[x - 14, 416, 1], [x + 14, 416, 1], [x + w * 0.42, 460], [x + w * 0.5, 416 + h, 1], [x - w * 0.5, 416 + h, 1], [x - w * 0.42, 460]]), col ? ton[0] : schatten, col && sh(x - w * 0.6, 440, x + 10, 520, ton[1], 0.75), col && sh(x + w * 0.6, 640, x, 560, ton[2], 0.8));
      c.restore();
    }
    halo(c, lx, ly + 50, 520, '#ffdf9a', 0.6);
    strich(c, [[ax, ay - 20], [lx, ly]], '#3a2212', 6);
    c.save(); c.translate(lx, ly); c.rotate(-a);
    form(c, [[-24, -10], [24, -10], [92, 66], [-92, 66]], '#33454f', sh(-90, 60, 30, 0, '#a5bac4', 0.7)); form(c, (q) => q.ellipse(0, 66, 90, 14, 0, 0, 7), '#fff3c8'); form(c, (q) => q.arc(0, 76, 25, 0, 7), '#fffbe4');
    c.restore();
  });
  // Mauer im Schnitt: Decke, Boden, Wand mit Ziegeln, darüber das Dach
  standbild(ctx, 's6 604 mauer', (c) => {
    const ziegel = (x, y, w, h) => { form(c, rect(x, y, w, h), '#53402f', sh(x, y, x + w, y + h, '#96714a', 0.45)); for (let py = y; py < y + h; py += 26) { form(c, rect(x, py, w, 3), 'rgba(18,14,14,.55)'); for (let px = x + ((py / 26) % 2 > 1 ? 14 : 34); px < x + w; px += 48) form(c, rect(px, py, 3, 26), 'rgba(18,14,14,.55)'); } };
    form(c, [[-20, -20], [330, -20], [820, 108], [820, 150], [-20, 150]], '#2f3a46', sh(300, -30, 420, 130, '#6a8292', 0.6)); for (let k = 0; k < 9; k++) strich(c, [[350 + k * 56, -12 + k * 14.6], [350 + k * 56, 150]], 'rgba(10,15,23,.5)', 4);
    ziegel(690, 150, 52, 112); ziegel(-20, 806, 762, 64);
    form(c, rect(684, 250, 64, 14), '#c9b08a'); form(c, rect(676, 804, 150, 16), '#8c8a86', sh(676, 0, 800, 0, '#e0d2b4', 0.6));
  });
}
// 6.03 ⇒ 6.04: eine Buchseite stellt sich auf, wird groß und dreht sich, bis man nur noch ihre Kante sieht: die Tür
const nach604 = wird('tuer', (ctx, u, A, B, t, s) => {
  const e = s2(lin(s.r('6.03') - 0.5, s.r('6.04') + 0.6, t));
  const [bx, by] = ort('6.03', [1230, 836 - 0.6 * 560 + 150 * e - 60], t, s);
  const auf = q4(lin(0, 0.5, u)); const zu = q4(lin(0.44, 1, u));
  const [tx, ty] = ort('6.04', [TUER4.x, TUER4.y0], t, s); const [tx2, ty2] = ort('6.04', [TUER4.x + TUER4.w, TUER4.y1], t, s);
  const Q = [mix(mix(bx, 330, auf), tx, zu), mix(mix(by - 100, -30, auf), ty, zu), mix(mix(bx + 70, 1330, auf), tx2, zu), mix(mix(by - 10, H + 20, auf), ty2, zu)];
  const neu = s2(lin(0.36, 0.52, u));
  if (neu < 1) legt(ctx, A, [bx, by], [mix(bx, 960, auf * 0.3), mix(by, 540, auf * 0.3)], 1 + 0.5 * auf);
  if (neu > 0) legt(ctx, B, [0, 0], [0, 0], 1, neu);
  const [x0, y0, x1, y1] = Q; const w = x1 - x0;
  const biegt = 40 * Math.sin(Math.PI * clamp(u * 1.1)) * (w / 1000);
  const papier = 1 - s2(lin(0.7, 0.97, u));
  form(ctx, [[x0, y0], [x1, y0 - biegt], [x1, y1 + biegt], [x0, y1]], '#c89a66', sh(x0, 0, x0 + w * 0.8, 0, '#fff0c8', 0.9), sh(x1 + 4, 0, x0 + w * 0.5, 0, '#4a3324', 0.9));
  if (papier > 0) blass(ctx, papier, (c) => {
    form(c, [[x0, y0], [x1, y0 - biegt], [x1, y1 + biegt], [x0, y1]], '#cdb98f', sh(x0, 0, x0 + w, 0, '#f4e4bd', 0.85), sh(x1, 0, x0 + w * 0.6, 0, '#7d674f', 0.7));
    if (w > 60) for (let k = 0; k < 13; k++) { const y = mix(y0, y1, 0.09 + k * 0.066); box(c, x0 + w * 0.12, y, w * (k % 5 === 4 ? 0.4 : 0.76), Math.max(2, (y1 - y0) * 0.011), 'rgba(52,40,48,.55)'); }
  });
}, { lead: 0.45, dur: 1.15 });

// ══ 6.07 · das Archiv: sie legt zehn Mappen auf den Boden ══
const S7 = stage({ x: 0, h: 2.05, d: 5.9, yh: 262, f: 1560 });
const LEGT7 = { z: -0.55, w: 0.5, d: 0.42, x: (i) => -2.43 + i * 0.54 };
const mappe7 = (x, z, w, d) => [S7.pt(x - w / 2, 0.02, z - d / 2), S7.pt(x + w / 2, 0.02, z - d / 2), S7.pt(x + w / 2, 0.02, z + d / 2), S7.pt(x - w / 2, 0.02, z + d / 2)];
/** Mappe als Viereck: a, b, c, d = vorn links, vorn rechts, hinten rechts, hinten links */
function mappeQ(ctx, [a, b, c, d], i, licht = 1) {
  const auf = (u, v) => [mix(mix(a[0], b[0], u), mix(d[0], c[0], u), v), mix(mix(a[1], b[1], u), mix(d[1], c[1], u), v)];
  form(ctx, [auf(-0.03, -0.12), auf(1.05, -0.12), auf(1.03, 0.9), auf(0, 0.9)], 'rgba(4,6,10,.55)');
  form(ctx, [auf(0.02, -0.07), auf(1, -0.07), auf(1, 0.96), auf(0.02, 0.96)], '#efe2c4');
  form(ctx, [auf(0, 0), auf(1, 0), auf(1, 0.94), auf(0.92, 0.94), auf(0.88, 1.04), auf(0.58, 1.04), auf(0.54, 0.94), auf(0, 0.94)], ['#b98d52', '#c1945a', '#ad8449'][i % 3], sh(...auf(0, 1), ...auf(0.8, 0.1), '#ffe0a0', 0.85 * licht), sh(...auf(1, 0), ...auf(0.4, 0.6), '#5a3a20', 0.75));
  const b1 = [auf(0, 0.5), auf(1, 0.5)];
  strich(ctx, b1, '#7f95a2', Math.max(2, (b[0] - a[0]) * 0.05)); strich(ctx, b1.map(([x, y]) => [x, y - 1]), '#dbe5e8', Math.max(1.5, (b[0] - a[0]) * 0.035));
  const [mx, my] = auf(0.5, 0.5); const r = (b[0] - a[0]) * 0.2;
  for (const s of [-1, 1]) form(ctx, (q) => blob(q, [[mx, my, 1], [mx + s * r * 0.6, my - r * 0.5], [mx + s * r, my - r * 0.2], [mx + s * r * 0.7, my + r * 0.12]]), '#e6eef0', sh(mx, my, mx + s * r, my - r * 0.3, '#7f95a2', 0.6));
}
const weg7 = (t, s) => { // sie kommt die letzten Stufen herunter und geht die Reihe entlang
  const u = lin(s.r('6.07') - 1.1, s.w('partner') + 0.15, t);
  const x = mix(-4.1, 3.35, u);
  return { x, y: clamp((-2.75 - x) / 1.35) * 0.62, u };
};
function h607(ctx, t, s) {
  standbild(ctx, 's6 607 ort', (c) => {
    flaeche(c, '607 wand', -40, -40, W + 80, 560, (x, y) => 0.05 + 0.4 * fall(x, y, 180, 160, 480) + 0.34 * fall(x, y, 1150, 420, 760, 0.6), NACHT_OCKER);
    // Regale voller Akten an der Rückwand
    const random = prng(607);
    for (let k = 0; k < 6; k++) {
      const [x0, x1] = [560 + k * 236, 560 + k * 236 + 218];
      form(c, rect(x0, 170, 218, 318), '#0d1219');
      for (let r = 0; r < 4; r++) { const y = 246 + r * 80; for (let x = x0 + 8; x < x1 - 14;) { const [w, h] = [14 + 14 * random(), 48 + 14 * random()]; if (random() > 0.1) form(c, rect(x, y - h, w - 2, h), ['#7b5a34', '#4b5a68', '#93713f', '#5d4a3a'][Math.floor(random() * 4)], sh(x, y, x, y - h, '#e8bd74', 0.35 + 0.35 * random()), sh(0, y - h, 0, y - h * 0.4, '#0d1219', 0.6)); x += w; } form(c, rect(x0, y, 218, 9), '#4d5d6b', sh(0, y - 2, 0, y + 7, '#b7a37c', 0.6)); }
      for (const x of [x0 - 6, x1 - 2]) form(c, rect(x, 160, 9, 334), '#2d3a47', sh(x, 0, x + 9, 0, '#8d8a78', 0.5));
    }
    // Sturz mit der Aufschrift
    form(c, rect(470, 34, 1500, 110), '#26323f', sh(0, 150, 0, 60, '#7d7462', 0.65), sh(1900, 0, 1200, 0, SCH.tief, 0.7)); form(c, rect(470, 144, 1500, 10), SCH.tief);
    flaeche(c, '607 boden', -40, 486, W + 80, 640, (x, y) => 0.06 + 0.82 * fall(x, y, 1120, 700, 760, 0.42), NACHT_OCKER, { grain: 0.45 });
    form(c, rect(-40, 482, W + 80, 14), '#0a0f16', sh(0, 480, 0, 498, '#7a6246', 0.4));
    for (let k = -9; k < 12; k++) { const [a, b] = [S7.pt(k * 0.9, 0, 3), S7.pt(k * 0.9, 0, -3)]; strich(c, [a, b], 'rgba(8,11,17,.32)', 3); }
    for (const z of [2.4, 1.2, 0.1, -1, -1.9]) { const y = S7.Y(0, z); strich(c, [[-20, y], [W + 20, y]], 'rgba(8,11,17,.32)', 3); }
    // Treppe von links oben, hinter ihr die helle Tür
    form(c, [[-20, -20], [236, -20], [236, 190], [-20, 90]], '#e2ab58', orb(80, 40, 300, '#fff0c0', 0.95));
    for (let k = 0; k < 6; k++) { const [x, y] = [-60 + k * 92, 196 + k * 62]; form(c, [[x, y], [x + 184, y], [x + 184, 640], [x, 640]], '#33404d', sh(x + 40, y - 30, x + 60, y + 160, '#b98f58', 0.5 - 0.05 * k), sh(x + 190, 0, x + 80, 0, SCH.nacht, 0.8)); form(c, rect(x - 4, y - 8, 196, 16), '#6b7580', sh(0, y - 10, 0, y + 6, '#f0cf92', 0.85)); }
    strich(c, [[-20, -10], [452, 306], [452, 496]], '#11181f', 15); strich(c, [[-20, -15], [452, 300]], '#8d7a5c', 5);
  });
  words(ctx, t, spoken(s.T, 'one large', 'city', s.a, { 'city,': 'CITY' }), 1215, 116, { size: 88, align: 'center', color: '#f3dcaa', sp: 2 });
  const { x, y, u } = weg7(t, s);
  const [hx, hy] = S7.pt(x + 0.42, 1.06 + y, 0.35);
  const h = 1.74 * S7.k(0.35);
  const ziel = LEGT7.x(clamp(Math.floor((x + 2.95) / 0.54), 0, 9));
  void ziel;
  const [px, py] = S7.pt(Math.max(x + 1.25, -1.7), 0, 0.0);
  halo(ctx, px + 40, py + 20, 560, '#ffcf7c', 0.75, { flat: 0.3 });
  // die Mappen, die schon liegen, und die eine, die gerade hinuntergleitet
  for (let i = 0; i < 10; i++) {
    const mx = LEGT7.x(i);
    const da = lin(mx - 0.12, mx + 0.34, x);
    if (da <= 0 || traeger === 'mappen') continue;
    const e = c3o(da);
    const Q = mappe7(mx, LEGT7.z, LEGT7.w, LEGT7.d);
    const start = [hx - 20, hy + 10];
    const m = [mix(start[0], (Q[0][0] + Q[2][0]) / 2, e), mix(start[1], (Q[0][1] + Q[2][1]) / 2, e) - 30 * Math.sin(Math.PI * e)];
    const g = mix(0.55, 1, e); const rot = (1 - e) * 0.5;
    const mid = [(Q[0][0] + Q[2][0]) / 2, (Q[0][1] + Q[2][1]) / 2];
    mappeQ(ctx, Q.map(([a, b]) => { const [dx, dy] = [(a - mid[0]) * g, (b - mid[1]) * g]; return [m[0] + dx * Math.cos(rot) - dy * Math.sin(rot), m[1] + dx * Math.sin(rot) + dy * Math.cos(rot)]; }), i, 0.5 + 0.5 * Math.exp(-(((mx - x - 0.4) / 1.6) ** 2)));
  }
  if (x < 4) {
    const fuss = S7.pt(x, y, 0.35);
    wurf(ctx, ...S7.pt(x, 0, 0.35), h, [-150, -26], (c) => personS(c, 0, 0, 1000, { look: flatLook('#0a0e15'), hair: 'bob', ph: schritt((x + 4) * S7.k(0.35), h), amp: 1, t }), 0.5);
    personS(ctx, ...fuss, h, { ...FORSCHT, t, ph: schritt((x + 4) * S7.k(0.35), h), amp: 0.9, arms: 'carry', loadH: 60, l: 0.15, r: 1, front: 0.5, shade: 0.7, nod: -0.4, load: (c, lx, ly, w) => {
      const rest = Math.max(0, 10 - Math.floor(clamp((x + 2.55) / 0.54, 0, 10)));
      for (let k = 0; k < rest; k++) form(c, rect(lx - w * 0.55, ly + 44 - k * 11, w * 1.1, 10), ['#b98d52', '#c9a064', '#a37a42'][k % 3], sh(lx + w * 0.6, 0, lx, 0, '#ffe0a0', 0.7));
    } });
    const [ex, ey] = [hx + 34, hy + 8];
    lampe6(ctx, ex, ey, 66, 34);
    strahl(ctx, [ex + 26, ey + 18], 10, [px - 190, py + 40], [px + 330, py + 26], { t, kraft: 0.85, staub: 22, seed: 7 });
  }
  void u;
}

// ══ 6.08, 6.09 · dieselben Mappen genau von oben, der Lichtkegel dreht sie um ══
const GIT8 = Array.from({ length: 10 }, (_, i) => ({ x: 276 + 342 * (i % 5), y: i < 5 ? 222 : 730 }));
const ordnung8 = [5, 0, 6, 1, 7, 2, 8, 3, 9, 4]; // Zickzack
const dreht8 = (k, t, s) => { const von = s.w('they wanted') + 0.35; const bis = s.w('before') + 0.35; return s2(lin(von + ((bis - von) * k) / 10, von + ((bis - von) * k) / 10 + 0.36, t)); };
const boden8 = (ctx) => flaeche(ctx, '608 boden', -40, -40, W + 80, H + 80, (x, y) => 0.12 + 0.52 * fall(x, y, 960, 500, 900, 0.7), [[0, SCH.tief], [0.3, '#1c2530'], [0.6, '#4a4238'], [1, '#a5783f']], { grain: 0.5 });
function h608(ctx, t, s) {
  standbild(ctx, 's6 608 boden', (c) => {
    boden8(c);
    for (const x of [105, 447, 789, 1131, 1473, 1815]) strich(c, [[x, -20], [x + 6, H + 20]], 'rgba(6,9,14,.3)', 4);
    for (const y of [476]) strich(c, [[-20, y], [W + 20, y + 4]], 'rgba(6,9,14,.3)', 4);
    const random = prng(8); for (let i = 0; i < 16; i++) { let [x, y] = [W * random(), H * random()]; const line = [[x, y]]; for (let k = 0; k < 5; k++) { x += 50 * (random() - 0.4); y += 40 * (random() - 0.5); line.push([x, y]); } strich(c, line, 'rgba(6,9,14,.35)', 2.4); }
  });
  // der Kegel läuft von Mappe zu Mappe, zuletzt weitet er sich
  const von = s.w('they wanted') + 0.35; const bis = s.w('before') + 0.35;
  const p = clamp(((t - von) / (bis - von)) * 10 - 0.1, 0, 9.0001);
  const [a, b] = [GIT8[ordnung8[Math.floor(p)]], GIT8[ordnung8[Math.min(9, Math.floor(p) + 1)]]];
  const w = q4(p % 1);
  const alle = s2(lin(s.r('6.09') - 0.5, s.w('nine') + 0.3, t));
  const [lx, ly] = [mix(mix(a.x, b.x, w), 960, alle), mix(mix(a.y, b.y, w), 470, alle)];
  halo(ctx, lx, ly, mix(420, 1250, alle), '#ffd382', mix(0.85, 0.5, alle), { flat: mix(1, 0.7, alle) });
  const ja = (i) => { const k = [5, 6, 0, 7, 1, 8, 2, 3, 9].indexOf(i); return k < 0 ? 0 : s2(lin(s.w('nine') + 0.09 * k, s.w('nine') + 0.09 * k + 0.24, t)); };
  const dunkel = s2(lin(s.w('nine') + 0.7, s.w('nine') + 1.3, t));
  if (traeger !== 'mappen') GIT8.forEach(({ x, y }, i) => {
    const u = dreht8(ordnung8.indexOf(i), t, s);
    const c = Math.cos(Math.PI * u);
    const hoch = Math.sin(Math.PI * u);
    const seite = u < 0.5 ? 'vorn' : 'hinten';
    const lay = (name, alpha) => { if (alpha <= 0.004) return; ctx.save(); ctx.globalAlpha *= alpha; ctx.translate(x + (seite === 'vorn' ? 0 : 0), y - 26 * hoch); ctx.transform(Math.max(0.03, Math.abs(c)), (c < 0 ? 0.1 : -0.1) * hoch, 0, 1 + 0.06 * hoch, 0, 0); ctx.drawImage(akte(name, i), -(AKTE[0] + 40) / 2, -(AKTE[1] + 40) / 2, AKTE[0] + 40, AKTE[1] + 40); ctx.restore(); };
    if (hoch > 0.02) form(ctx, rect(x - 160 * Math.abs(c) + 20 * hoch, y - 110 + 30 * hoch, 320 * Math.abs(c) + 10, 240), rgba('#04060a', 0.4 * hoch));
    lay(seite, 1);
    if (ja(i) > 0) { halo(ctx, x, y, 330, '#ffcf6b', 0.55 * ja(i)); lay('ja', ja(i)); }
    if (i === 4) lay('dunkel', dunkel);
  });
  const satz = spoken(s.T, 'nine out', 'ten', s.a - 0.2);
  const zeigt = lin(satz[0].t - 0.1, satz[0].t + 0.2, t);
  if (zeigt > 0) { // Kreide auf dem Boden, zwischen den Reihen
    kreideText(ctx, '9', 690, 540, 210, s2(lin(satz[0].t - 0.1, satz[0].t + 0.2, t)), { farbe: '#fff1cc' });
    kreideText(ctx, 'OF', 838, 540, 130, s2(lin(satz[2].t - 0.1, satz[2].t + 0.15, t)), { farbe: '#fff1cc' });
    kreideText(ctx, '10', 1040, 540, 210, s2(lin(satz[3].t - 0.1, satz[3].t + 0.2, t)), { farbe: '#fff1cc' });
  }
}
// 6.07 ⇒ 6.08: die Kamera steigt auf, die zehn Mappen richten sich aus und liegen im Raster
const nach608 = wird('mappen', (ctx, u, A, B, t, s) => {
  const q = q4(u);
  legt(ctx, A, [0, 0], [0, -620 * q]);
  legt(ctx, B, [0, 0], [0, 500 * (1 - q)], 1, s2(lin(0.12, 0.6, u)));
  if (u < 0.6) legt(ctx, A, [0, 0], [0, -620 * q], 1, 1 - s2(lin(0.12, 0.6, u)));
  for (const i of [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]) {
    const ziel = i % 2 ? 5 + (i - 1) / 2 : i / 2;
    const v = s2(lin(0.04 * (i % 4), 0.84 + 0.04 * (i % 4), u));
    const { x, y } = GIT8[ziel];
    const [w, h] = AKTE;
    const Z = orte('6.08', [[x - w / 2, y + h / 2], [x + w / 2, y + h / 2], [x + w / 2, y - h / 2 + 26], [x - w / 2, y - h / 2 + 26]], t, s);
    const Q0 = orte('6.07', mappe7(LEGT7.x(i), LEGT7.z, LEGT7.w, LEGT7.d), t, s);
    const Q = Q0.map(([a, b], k) => [mix(a, Z[k][0], v), mix(b, Z[k][1], v) - 90 * Math.sin(Math.PI * v) * (i % 2 ? 0.3 : 1)]);
    const glatt = s2(lin(0.86, 1, u));
    if (glatt < 1) mappeQ(ctx, Q, i, 0.7);
    if (glatt > 0) blass(ctx, glatt, (c) => { const [m0, m1] = [(Q[0][0] + Q[1][0]) / 2, (Q[0][1] + Q[3][1]) / 2]; const k = (Q[1][0] - Q[0][0]) / w; c.drawImage(akte('vorn', ziel), m0 - ((w + 40) / 2) * k, m1 - 13 * k - ((h + 40) / 2) * k, (w + 40) * k, (h + 40) * k); });
  }
}, { lead: 0.55, dur: 1.15, an: 0.03, aus: 0.05 });

// ══ 6.10, 6.11 · dieselbe Tür, sechsmal: vom Sommer in den Winter ══
const TUER10 = { x: 960, y: 372, h: 236 };
const ENDEN10 = [[270, 750], [540, 834], [822, 866], [1102, 866], [1384, 834], [1654, 750]];
const nah10 = (y) => mix(0.3, 1.1, clamp((y - 380) / 480));
const pfad10 = (i, dx) => { const [x, y] = ENDEN10[i]; const k = (i - 2.5) / 2.5; return [[x + dx, y + 80], [mix(x, 960, 0.4) + dx * 0.8 + 40 * k, mix(y, 410, 0.42)], [mix(x, 960, 0.8) + dx * 0.5 + 24 * k, mix(y, 410, 0.76)], [960 + k * 34 + dx * 0.22, 420]]; };
const licht10 = (i, t, s) => lin(s.w('on average') - 0.2 + 0.47 * i, s.w('on average') + 0.75 + 0.47 * i, t);
function h610(ctx, t, s) {
  const winter = lin(s.r('6.10') + 0.1, s.r('6.11') + 0.35, t);
  const herbst = s2(lin(0, 0.42, winter)); const schnee = s2(lin(0.34, 0.9, winter));
  const wand = (key, garten) => (c) => {
    flaeche(c, `610 ${key}`, -40, 340, W + 80, H - 300, garten.wert, garten.stops, { grain: 0.5 });
    form(c, rect(-40, -40, W + 80, 420), '#263442', sh(0, 400, 0, 100, '#4f6472', 0.4));
    for (let y = -10; y < 372; y += 27) { box(c, -40, y, W + 80, 4, 'rgba(8,12,18,.5)'); box(c, -40, y + 4, W + 80, 3, 'rgba(168,191,202,.1)'); }
    for (const x of [330, 1410]) { form(c, rect(x - 14, 56, 208, 236), '#5a6b78', sh(x, 40, x + 160, 260, '#93a7b3', 0.6)); form(c, rect(x, 70, 180, 208), '#0c131c'); const warm = x < 900; for (const d of [0, 92]) form(c, (q) => { q.moveTo(x + d, 70); q.lineTo(x + d + 88, 70); q.quadraticCurveTo(x + d + (d ? 84 : 96), 180, x + d + 88, 278); q.lineTo(x + d, 278); q.closePath(); }, warm ? '#a86f34' : '#33424f', orb(x + 90, 180, 170, warm ? '#ffd48a' : '#5d7482', warm ? 0.8 : 0.4), sh(x + d + (d ? 0 : 88), 0, x + d + 44, 0, '#1a120e', 0.5)); }
    form(c, rect(-40, 352, W + 80, 26), '#141c26', sh(0, 350, 0, 372, '#5d7280', 0.4));
    haustuer(c, TUER10.x, TUER10.y, TUER10.h, { licht: 0.12, tag: 0.55, stufen: 1 });
  };
  const licht = (x, y) => 0.55 * fall(x, y, 960, 800, 1100, 0.5) + 0.26 * fall(x, y, 420, 400, 460, 0.6);
  standbild(ctx, 's6 610 sommer', wand('sommer', { wert: (x, y) => 0.14 + licht(x, y), stops: [[0, '#0e1512'], [0.4, '#2c3a22'], [0.7, '#5f6a2c'], [1, '#a79a42']] }));
  if (herbst > 0 && schnee < 1) blass(ctx, herbst, (q) => standbild(q, 's6 610 herbst', (c) => { wand('herbst', { wert: (x, y) => 0.14 + licht(x, y), stops: [[0, '#130f10'], [0.4, '#4a2f1a'], [0.7, '#8c5a24'], [1, '#d09a48']] })(c); const random = prng(10); for (let i = 0; i < 380; i++) { const y = 400 + 640 * random(); const k = nah10(y); c.save(); c.translate(W * random(), y); c.rotate(6 * random()); form(c, (z) => z.ellipse(0, 0, 13 * k, 6 * k, 0, 0, 7), ['#d99a3a', '#a8602a', '#6f4a24', '#c98436'][i % 4]); c.restore(); } }));
  if (schnee > 0) blass(ctx, schnee, (q) => standbild(q, 's6 610 winter', (c) => { wand('winter', { wert: (x, y) => 0.24 + licht(x, y) * 0.95, stops: [[0, '#1b2836'], [0.35, '#3f5668'], [0.65, '#7c95a3'], [0.9, '#c3cfcf'], [1, '#e9dfc4']] })(c); for (const [x, w] of [[316, 208], [1396, 208]]) form(c, (z) => blob(z, [[x - 6, 292, 1], [x - 4, 278], [x + w / 2, 268], [x + w + 4, 278], [x + w + 6, 292, 1]]), '#c9d6da', sh(0, 262, 0, 296, '#f4f2e4', 0.7)); form(c, (z) => blob(z, [[-40, 380, 1], [-40, 352, 1], [300, 344], [640, 354], [820, 366], [1100, 366], [1300, 350], [1660, 344], [1960, 354, 1], [1960, 380, 1]]), '#8fa5b1', sh(0, 340, 0, 384, '#d8e0de', 0.6)); }));
  // Spuren: hin, dann zurück
  ENDEN10.forEach((_, i) => {
    const hin = lin(s.r('6.11') - 0.05 + 0.09 * i, s.w('outside') + 0.05 * i, t);
    const weg = lin(s.w('outside') + 0.1 + 0.07 * i, s.w('known') + 0.35 + 0.03 * i, t);
    const how = { gross: 66, schritt: 92, spreiz: 40, flach: 0.5, nah: nah10, farbe: '#22303f', a: 0.85 };
    if (hin > 0) spuren(ctx, pfad10(i, -34), { ...how, u: hin });
    if (weg > 0) spuren(ctx, pfad10(i, 40).toReversed(), { ...how, u: weg });
  });
  if (schnee > 0) { ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha *= 0.5 * schnee; form(ctx, [[322, 372], [512, 372], [700, 720], [250, 720]], rgba('#d98f3a', 0.02), sh(420, 340, 460, 700, '#d98f3a', 0.9)); ctx.restore(); }
  // sechsmal wischt ein Streifenwagenlicht über dieselbe Wand
  for (let i = 0; i < 6; i++) {
    const u = licht10(i, t, s);
    const [x, y] = ENDEN10[i];
    kreideText(ctx, String(i + 1), x + (i < 3 ? -118 : 118), y + 22, 118, s2(lin(0.35, 0.75, u)), { mitte: true, farbe: i === 5 || schnee > 0.6 ? '#16202c' : '#16202c' });
    if (u <= 0 || u >= 1) continue;
    const lx = mix(-420, 2340, u);
    ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha *= Math.sin(Math.PI * u) ** 0.8 * 0.62;
    form(ctx, [[lx - 190, 30], [lx + 150, 60], [lx + 120, 400], [lx - 210, 400]], '#16263c', sh(lx - 200, 0, lx - 20, 0, '#8fb8e6', 0.55, 1.2), sh(lx + 150, 0, lx - 30, 0, '#8fb8e6', 0.35, 1.2));
    form(ctx, [[lx - 210, 380], [lx + 120, 380], [lx + 40, 620], [lx - 420, 620]], 'rgba(20,38,62,.02)', sh(lx - 40, 372, lx - 100, 600, '#7fa9d6', 0.5, 1.2));
    ctx.restore();
  }
}
// 6.08 ⇒ 6.10: eine der Mappen geht auf, dahinter ist die Haustür
const nach610 = wird(null, (ctx, u, A, B, t, s) => {
  const { x, y } = GIT8[2]; const [w, h] = AKTE;
  const R = orte('6.08', [[x - w / 2, y - h / 2 + 26], [x + w / 2, y - h / 2 + 26], [x + w / 2, y + h / 2], [x - w / 2, y + h / 2]], t, s);
  hinein(ctx, u, (c) => legt(c, A, [0, 0], [0, 0]), (c) => legt(c, B, [0, 0], [0, 0]), { von: R, nach: [960, 300, 420], rein: 0.2, auf: [0.1, 0.86], rand: '#f2d39a', ueber: (c, { c: m, k, u: v }) => {
    const auf = s2(lin(0, 0.62, v)); // der Deckel klappt nach links
    const [hw, hh] = [((R[1][0] - R[0][0]) / 2) * k, ((R[2][1] - R[1][1]) / 2) * k];
    const breit = 2 * hw * Math.cos(Math.PI * 0.94 * auf); const kippt = 0.16 * hh * Math.sin(Math.PI * auf);
    const D = [[m[0] - hw, m[1] - hh], [m[0] - hw + breit, m[1] - hh - kippt], [m[0] - hw + breit, m[1] + hh + kippt], [m[0] - hw, m[1] + hh]];
    if (m[0] - hw > -W) form(c, D, breit > 0 ? '#e3b45c' : '#c9a368', sh(D[1][0], 0, D[0][0], 0, breit > 0 ? '#fff0b8' : '#f2dcae', 0.8), sh(D[0][0], 0, mix(D[0][0], D[1][0], 0.4), 0, '#7d5228', 0.6));
  } });
}, { lead: 0.5, dur: 1.1, an: 0.13 });

// ══ 6.12 · die USA als dunkle Fläche auf dem Boden, eine Stadt leuchtet ══
const karte12 = ([u, v]) => { const y = 150 + 640 * (v / 0.62) ** 1.12; const k = mix(0.8, 1.16, v / 0.62); return [960 + (u - 0.5) * 1480 * k, y]; };
const USA12 = USA.map(karte12);
const STADT12 = [930, 318]; // ein Modell auf einem Teller, der über dem Land schwebt: kein echter Ort, die Stadt darf man nicht verorten
const DU12 = karte12([0.2, 0.42]);
function h612(ctx, t, s) {
  standbild(ctx, 's6 612 meer', (c) => {
    flaeche(c, '612 meer', -40, -40, W + 80, H + 80, (x, y) => 0.05 + 0.26 * fall(x, y, 1100, 420, 900, 0.6), NACHT_SCHIEFER, { grain: 0.4 });
  });
  if (traeger === 'land') return; // die Stadt und ihre Schrift kommen erst, wenn das Land liegt
  land12(ctx);
  // die eine Stadt
  const [cx, cy] = STADT12;
  const an = s2(lin(s.r('6.12') - 0.35, s.w('one city') + 0.35, t));
  const hebt = 5 * Math.sin(t * 1.3);
  form(ctx, (q) => q.ellipse(960, 590, 330, 84, 0, 0, 7), 'rgba(4,7,12,.4)'); // sein Schatten liegt mitten auf dem Land
  halo(ctx, cx, cy, 560, '#ffcb70', 0.8 * an, { flat: 0.6 });
  strahl(ctx, [cx, cy], 60, [cx - 190, -40], [cx + 190, -40], { t, kraft: 0.45 * an, staub: 10, seed: 12 });
  ctx.drawImage(teller12(), cx - 260, cy - 210 + hebt, 520, 340);
  words(ctx, t, spoken(s.T, 'one city', 'city', s.a, { 'city,': 'CITY' }), cx + 290, cy + 50, { size: 104, color: '#ffe9b8' });
  // du irgendwo sonst, um dich ein Fragezeichen
  const frage = s2(lin(s.w("can't") - 0.1, s.w("can't") + 0.5, t));
  const [dx, dy] = DU12;
  halo(ctx, dx, dy, 200, '#a8bfca', 0.4 * frage, { flat: 0.4 });
  const ringU = lin(s.w("can't") - 0.1, s.w("can't") + 0.7, t);
  if (ringU > 0) { const line = Array.from({ length: 61 }, (_, i) => { const a = -2.4 + (i / 60) * 6.283; return [dx + 128 * Math.cos(a), dy + 50 * Math.sin(a)]; }); strich(ctx, line.slice(0, Math.round(60 * s2(ringU)) + 1), '#dfe8ea', 6); }
  kreideText(ctx, '?', dx + 158, dy + 26, 250, frage, { farbe: '#eef2ee' });
  personF(ctx, dx, dy + 6, 172, { ...du, t, turn: 0.6 * frage, l: 0.2, r: 0.9, shade: 0.7 });
}
const land12 = (ctx) => standbild(ctx, 's6 612 land', (c) => {
  form(c, USA12.map(([x, y]) => [x + 6, y + 26]), '#04070c');
  form(c, USA12.map(([x, y]) => [x, y + 14]), '#53402c', sh(STADT12[0], 300, STADT12[0] + 700, 900, '#c98f48', 0.5));
  form(c, USA12, '#2f3f4e', orb(...STADT12, 620, '#8d6f45', 0.9), sh(140, 900, 700, 500, SCH.nacht, 0.75), sh(1800, 200, 1400, 400, SCH.nacht, 0.5));
  c.save(); c.beginPath(); USA12.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.clip();
  for (let i = 1; i < 12; i++) strich(c, spline([karte12([i / 12, 0]), karte12([i / 12 + 0.008, 0.3]), karte12([i / 12, 0.64])], 12), 'rgba(8,12,18,.4)', 3);
  for (let i = 1; i < 6; i++) strich(c, [karte12([0, i * 0.105]), karte12([1, i * 0.105 + 0.006])], 'rgba(8,12,18,.4)', 3);
  c.restore();
});
const teller12 = () => art('s6 612 teller', 520, 340, (c) => {
  form(c, (q) => { q.ellipse(260, 240, 236, 62, 0, 0, Math.PI); q.lineTo(24, 214); q.ellipse(260, 214, 236, 62, 0, Math.PI, 0, true); q.closePath(); }, '#5a3d20', sh(24, 0, 300, 0, '#d19a4c', 0.6), sh(0, 310, 0, 250, '#23180f', 0.6));
  form(c, (q) => q.ellipse(260, 212, 236, 62, 0, 0, 7), '#8d6433', orb(260, 200, 240, '#ffe0a0', 0.85));
  c.drawImage(stadt12(), 60, 6, 400, 250);
}, 1.4);
const stadt12 = () => art('s6 612 stadt', 160, 100, (c) => { const random = prng(12); for (let i = 0; i < 26; i++) { const x = 16 + 124 * random(); const w = 9 + 9 * random(); const h = (18 + 46 * random()) * Math.exp(-(((x - 80) / 52) ** 2)) + 8; const y = 74 + 16 * random(); form(c, rect(x, y - h, w, h), '#c98a3a', sh(x, y - h, x + w, y, '#fff0b8', 0.8), sh(x + w, 0, x, 0, '#6b3f18', 0.6)); } }, 3);
// 6.10 ⇒ 6.12: das Schneefeld zieht sich zum Umriss des Landes zusammen, die Tür wird die eine Stadt, die Spuren vergehen darin
const nach612 = wird('land', (ctx, u, A, B, t, s) => {
  const a = ort('6.10', [960, 300], t, s); const b = ort('6.12', STADT12, t, s);
  const e = q4(u);
  const nah = Math.exp(mix(Math.log(4.4), 0, e)); const m0 = ort('6.12', [960, 440], t, s); // das Land ist erst so groß, dass es das ganze Bild füllt, dann fährt die Kamera weg: kein Verformen, keine Splitter an den Großen Seen
  const outline = orte('6.12', USA12, t, s).map(([x, y]) => [m0[0] + (x - m0[0]) * nah, m0[1] + (y - m0[1]) * nah]);
  legt(ctx, B, [0, 0], [0, 0]);
  form(ctx, outline.map(([x, y]) => [x + 6 * e, y + 24 * e]), '#04070c');
  const deckt = s2(lin(0.16, 0.66, u));
  drin(ctx, outline, (c) => {
    legt(c, A, a, [mix(a[0], b[0], e), mix(a[1], b[1], e)], Math.exp(mix(0, Math.log(0.86), e)));
    if (u > 0.2) { const kk = Math.exp(mix(0, Math.log(0.86), e)); const m = [mix(a[0], b[0], e), mix(a[1], b[1], e)]; const [l, r2, o, un] = [m[0] - a[0] * kk, m[0] + (W - a[0]) * kk, m[1] - a[1] * kk, m[1] + (H - a[1]) * kk]; for (const [x, y, w, h] of [[-80, -80, l + 80, 1300], [r2, -80, W + 100 - r2, 1300], [l - 1, -80, r2 - l + 2, o + 80], [l - 1, un, r2 - l + 2, 1300]]) if (w > 0 && h > 0) box(c, x, y, w, h, y === un || x < 0 ? '#5d7383' : '#4b6172'); }
    if (deckt > 0) blass(c, deckt, (q) => { q.save(); const { k, f, d } = FAHRT['6.12'](t, s); q.translate(f[0] + d[0], f[1] + d[1]); q.scale(k, k); q.translate(-f[0], -f[1]); q.drawImage(land12Voll(), 0, 0); q.restore(); });
  });
}, { lead: 0.5, dur: 1.15, an: 0.04, aus: 0.24 });
const land12Voll = () => art('s6 612 landvoll', W, H, (c) => { form(c, rect(0, 0, W, H), '#2f3f4e', orb(...STADT12, 620, '#8d6f45', 0.9), sh(140, 900, 700, 500, SCH.nacht, 0.75), sh(1800, 200, 1400, 400, SCH.nacht, 0.5)); });
/** Punkte von `nach` so drehen, dass sie zu `von` passen */
function passt(von, nach) {
  const kasten = (r) => { const [x, y] = [0, 1].map((i) => r.map((p) => p[i])); const [a, b, c, d] = [Math.min(...x), Math.max(...x), Math.min(...y), Math.max(...y)]; return [a, c, b - a, d - c]; };
  const [a, b] = [kasten(von), kasten(nach)]; const n = von.length;
  let best = null;
  for (const ringe of [nach, nach.toReversed()]) for (let d = 0; d < n; d += 2) { let w = 0; for (let i = 0; i < n; i += 4) { const [x, y] = von[i]; const [p, q] = ringe[(i + d) % n]; w += Math.hypot((x - a[0]) / a[2] - (p - b[0]) / b[2], (y - a[1]) / a[3] - (q - b[1]) / b[3]); } if (!best || w < best.w) best = { w, ringe, d }; }
  return best.ringe.map((_, i) => best.ringe[(i + best.d) % n]);
}

// ══ 6.13 · in der einen Stadt gehen die Dächer auf wie Pappschachteln ══
const HAEUSER13 = [[352, 214, [0, 1, 2, 3, 4, 5, 6]], [604, 292, [0, 1, 2, 3, 4, 5]], [934, 402, [0, 1, 2, 3, 4]]].flatMap(([y, w, row], r) => row.map((i) => ({ r, y, w, x: 960 + (i - (row.length - 1) / 2) * w * 1.27 + [22, -46, 30][r], nr: [[7, 19, 3, 26, 11, 31, 15], [22, 5, 14, 28, 9, 17], [12, 30, 4, 21, 8]][r][i], seed: r * 10 + i })));
const TON13 = [['#a97a46', '#e8bd74', '#5a3a20'], ['#7d8b92', '#cfd4c6', '#3a4853'], ['#b88f55', '#f3cf88', '#66462a'], ['#66788a', '#b8c2be', '#2e3b49'], ['#96683c', '#dba85e', '#4b2f1c']];
function haus13(ctx, { x, y, w, nr, seed }, auf, t) {
  const [g, l, d] = TON13[seed % 5];
  scaled(ctx, x, y, w / 1000, (c) => {
    const [h, first, dy] = [620, 250, -250];
    const back = ([px, py]) => [px * 0.92, py + dy];
    if (auf > 0) halo(c, 0, -h - 120, 900, '#ffc05e', 0.5 * auf);
    form(c, rect(-520, -20, 1040, 40), 'rgba(4,7,12,.5)');
    form(c, [[-500, -h], [500, -h], back([500, -h]), back([-500, -h])], '#2a1a12', orb(0, -h - 60, 520, '#ffcf72', auf)); // innen
    if (auf > 0 && x > 170 && x < 1750) { const e = c3o(clamp(auf * 1.3 - 0.3)); drin(c, [[-500, -h - 700], [500, -h - 700], [500, -h], [-500, -h]], (q) => { q.save(); q.translate(0, 330 * (1 - e)); form(q, rect(-330, -h - 290, 660, 340), '#c9a86f'); form(q, rect(-340, -h - 300, 660, 340), PAP.hell, sh(-340, -h - 300, 200, -h, '#ffffff', 0.7)); form(q, rect(-340, -h - 300, 660, 44), OCK.grund); type(q, `CASE ${String(nr).padStart(2, '0')}`, -10, -h - 95, { size: 142, font: 'sans', weight: 800, sp: 4, align: 'center', color: PAP.tinte }); q.restore(); }); }
    // zwei Dachhälften, die Angel liegt an der Traufe
    for (const s of [-1, 1]) {
      const a = Math.atan2(first, 500) + auf * 2.2; const r = Math.hypot(500, first);
      const tip = [s * (500 - r * Math.cos(a)), -h - r * Math.sin(a)];
      const Q = [[s * 512, -h + 8], tip, back(tip), back([s * 512, -h + 8])];
      const innen = auf > 0.45;
      form(c, Q, innen ? '#c08a48' : ['#3b4a59', '#54422f', '#2f3d4b'][seed % 3], sh(...tip, ...Q[0], innen ? '#ffdf98' : s < 0 ? '#93a5ae' : '#5d6f7d', 0.7), sh(...Q[0], ...tip, '#1a1512', 0.5));
      strich(c, [Q[0], tip], innen ? '#ffe7b0' : '#c5cdca', 9);
    }
    form(c, [[-500, 0], [-500, -h], [0, -h - first * Math.cos(auf * 2.6)], [500, -h], [500, 0]], g, sh(-520, -300, 80, -260, l, 0.85), sh(520, -200, 40, -260, d, 0.7), sh(0, 10, 0, -240, d, 0.6));
    for (const [px, py] of [[-330, -480], [170, -480], [-330, -230]]) { form(c, rect(px - 12, py - 12, 184, 164), d); form(c, rect(px, py, 160, 140), '#141d29', auf > 0 && sh(px, py, px + 160, py + 140, '#e9a94e', 0.75 * auf)); box(c, px + 76, py, 8, 140, d); }
    form(c, rect(150, -270, 170, 270), d); form(c, rect(164, -256, 142, 256), '#3d2c22', sh(164, -256, 260, -60, '#b98a55', 0.7));
    form(c, rect(-500, -h + 60, 1000, 8), rgba(d, 0.5));
  });
  void t;
}
function h613(ctx, t, s) {
  standbild(ctx, 's6 613 boden', (c) => {
    flaeche(c, '613', -40, -40, W + 80, H + 80, (x, y) => 0.12 + 0.42 * fall(x, y, 960, 620, 1000, 0.7), NACHT_OCKER, { grain: 0.45 });
    for (const [y, h] of [[372, 46], [640, 66], [984, 100]]) { form(c, rect(-20, y, W + 40, h), '#141c27', sh(0, y, 0, y + h, '#56493c', 0.6)); for (let x = -10; x < W; x += h * 2.2) box(c, x, y + h * 0.45, h * 0.9, 4, 'rgba(214,190,140,.45)'); }
  });
  HAEUSER13.forEach((one) => { const a = s.w('these deaths') - 0.15 + 0.045 * ((one.seed * 7) % 18); haus13(ctx, one, bk(lin(a, a + 0.55, t), 1.1), t); });
}
const nach613 = wird(null, (ctx, u, A, B, t, s) => {
  const [x, y] = STADT12;
  hinein(ctx, u, (c) => legt(c, A, [0, 0], [0, 0]), (c) => legt(c, B, [0, 0], [0, 0]), { von: circlePts(...ort('6.12', [x, y - 30], t, s), 150, 48), nach: [960, 520, 1500], rand: '#ffe0a0', rein: 0.22, auf: [0.06, 0.86] });
}, { lead: 0.5, dur: 1.05, an: 0.03 });

// ══ 6.14 · das Mikrofon über der Tür, überflüssig ══
const MIK14 = { x: 960, y: 276, k: 0.37 };
const KORB14 = [[-290, -330], [-330, -80], [-300, 190], [-170, 370], [0, 410], [170, 370], [300, 190], [330, -80], [290, -330], [0, -380]];
const mikBild = (ctx, x, y, k, rot = 0) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.drawImage(mikro(), -550 * k, -1180 * k, 1100 * k, 1700 * k); ctx.restore(); };
const pendel14 = (t) => 0.026 * Math.sin(t * 1.7);
const mikOrt = (t) => { const a = pendel14(t); return [MIK14.x - 700 * Math.sin(a), MIK14.y + 700 * (Math.cos(a) - 1), a]; };
function h614(ctx, t, s) {
  standbild(ctx, 's6 614 ort', (c) => {
    flaeche(c, '614 schnee', -40, 560, W + 80, 600, (x, y) => 0.16 + 0.75 * fall(x, y, 1010, 800, 900, 0.42), [[0, SCH.nacht], [0.3, '#2d4052'], [0.6, '#6d8593'], [0.85, '#c2cbc6'], [1, '#f2e2ba']], { grain: 0.45 });
    form(c, rect(-40, -40, W + 80, 690), '#243140', orb(960, 600, 900, '#7d6a4c', 0.85), sh(0, -40, 0, 360, SCH.tief, 0.7), sh(W, 0, 1500, 0, SCH.tief, 0.6), sh(0, 0, 420, 0, SCH.tief, 0.6));
    const random = prng(14); for (let y = -30; y < 646; y += 38) { box(c, -40, y, W + 80, 4, 'rgba(7,10,16,.42)'); for (let x = -30 + ((y / 38) & 1) * 46; x < W; x += 92 + 8 * random()) box(c, x, y, 4, 38, 'rgba(7,10,16,.36)'); }
    form(c, (q) => blob(q, [[-40, 690, 1], [-40, 640, 1], [300, 632], [700, 652], [860, 660], [1070, 660], [1300, 640], [1640, 630], [1960, 644, 1], [1960, 690, 1]]), '#8ba0ab', sh(0, 630, 0, 684, '#dfe2d8', 0.6));
    ENDEN10.forEach(([x], i) => { for (const [dx, dreh] of [[-30, 0], [36, 1]]) { const k = (i - 2.5) / 2.5; const p = [[mix(x, 960, -0.1) + dx, 1010 - 60 * Math.abs(k)], [mix(x, 960, 0.45) + dx * 0.8, 830], [960 + k * 60 + dx * 0.4, 700]]; spuren(c, dreh ? p.toReversed() : p, { gross: 70, schritt: 96, spreiz: 42, flach: 0.5, nah: (y) => mix(0.35, 1.05, clamp((y - 680) / 320)), farbe: '#22303f', a: 0.85 }); } });
    haustuer(c, 960, 672, 168, { licht: 0.1, tag: 0.55, stufen: 1 });
  });
  const [x, y, a] = mikOrt(t);
  // sein Schatten hängt riesig auf der Wand
  blass(ctx, 0.5, (c) => { c.save(); c.translate(x + 300, y + 50); c.rotate(a * 1.3); c.scale(0.44, 0.44); form(c, (q) => blob(q, KORB14), '#070a10'); form(c, [[-240, -380], [240, -380], [150, -980], [-150, -980]], '#070a10'); c.restore(); });
  if (traeger !== 'mikro') { halo(ctx, x - 60, y + 40, 420, '#c9d6da', 0.25); mikBild(ctx, x, y, MIK14.k, a); }
  staub14(ctx, t);
  void s;
}
const staub14 = (ctx, t) => { const random = prng(41); for (let i = 0; i < 90; i++) { const [p, q, r, v] = [random(), random(), 1.4 + 3 * random() ** 2, 0.16 + 0.12 * random()]; const u = (p + t * v) % 1; ctx.fillStyle = rgba('#f0dcae', 0.8 * Math.sin(Math.PI * Math.min(1, u * 1.1))); ctx.beginPath(); ctx.arc(960 + (q - 0.5) * 220 + 14 * Math.sin(t + i), 350 + 66 * Math.sqrt(1 - (2 * q - 1) ** 2) + 400 * u ** 1.5, r, 0, 7); ctx.fill(); } };
// 6.13 ⇒ 6.14: die Stadt zieht sich in den Drahtkorb zusammen, die leuchtenden Dächer werden Löcher im Geflecht
const nach614 = wird(null, (ctx, u, A, B, t, s) => {
  const von = resample(rect(-60, -60, W + 120, H + 120), 140);
  const korb = memo('s6 korb punkte', () => resample(spline([...KORB14, KORB14[0]], 14).slice(0, -1), 140));
  const [mx, my, a] = mikOrt(t);
  const ziel = orte('6.14', korb.map(([x, y]) => [mx + (x * Math.cos(a) - y * Math.sin(a)) * MIK14.k, my + (x * Math.sin(a) + y * Math.cos(a)) * MIK14.k]), t, s);
  const nach = passt(von, ziel);
  const [zx, zy] = ort('6.14', [mx, my], t, s);
  schrumpft(ctx, u, A, B, von, nach, [960, 540, W], [zx, zy, 640], { misch: [0.5, 0.92], rand: '#ffe0a0' });
}, { lead: 0.45, dur: 0.95, an: 0.06, aus: 0.1 });

// ══ 6.15, 6.16 · du hältst die neun Mappen hoch, Claude rückt seinen Satz zurecht ══
const CL15 = { x: 1560, y: 330, r: 196 };
const WORTE15 = ['“I', 'was', 'wrong', 'to', 'call', 'violence', 'at', 'home', 'hidden', 'from', 'everyone.”'];
function h615(ctx, t, s) {
  standbild(ctx, 's6 615 raum', (c) => {
    flaeche(c, '615 wand', -40, -40, W + 80, 960, (x, y) => 0.1 + 0.34 * fall(x, y, 1300, 420, 760) + 0.2 * fall(x, y, 460, 380, 700, 0.7), NACHT_SCHIEFER, { grain: 0.4 });
    for (const x of [330, 1040, 1750]) { form(c, rect(x - 5, -40, 10, 940), 'rgba(5,8,13,.4)'); }
    flaeche(c, '615 boden', -40, 868, W + 80, 260, (x, y) => 0.08 + 0.7 * fall(x, y, 1120, 960, 620, 0.32), NACHT_OCKER, { grain: 0.45 });
    form(c, rect(-40, 862, W + 80, 9), '#0a0f17', sh(0, 860, 0, 876, '#6d7a80', 0.5));
  });
  const hoch = s2(lin(s.r('6.15') - 0.1, s.w('machines') + 0.1, t));
  const spricht = s2(lin(s.w('Claude') - 0.1, s.w('Claude') + 0.3, t));
  const H15 = 590; const [fx, fy] = [980, 968];
  const [hx, hy] = [fx + 0.3 * H15, fy - (0.56 + 0.2 * hoch) * H15];
  // das Licht der Mappen fällt den Scheiben ins Gesicht
  ki(ctx, 'chatgpt', 1420, 700, 74, { t, wach: 0.35 + 0.3 * hoch, name: 'unten', schrift: 30, licht: 0.5, dreh: -0.5 });
  ki(ctx, 'gemini', 1690, 700, 74, { t, wach: 0.35 + 0.3 * hoch, name: 'unten', schrift: 30, licht: 0.5, dreh: -0.6 });
  ki(ctx, 'claude', CL15.x, CL15.y + 5 * Math.sin(t * 1.2), CL15.r, { t, wach: 0.45 + 0.55 * Math.max(hoch, spricht), spricht: spricht * (1 - s2(lin(s.w('everyone') + 0.3, s.w('everyone') + 0.7, t))), dreh: -0.42 * (1 - 0.6 * spricht), name: 'unten', schrift: 40 });
  halo(ctx, hx + 60, hy - 130, 520, '#ffc861', 0.75 * hoch);
  wurf(ctx, fx, fy, H15, [-250, -30], (c) => personS(c, 0, 0, 1000, { look: flatLook('#0a0e15'), hair: du.hair, t }), 0.45);
  // der Fächer aus neun Mappen steht in seinen erhobenen Händen
  for (let i = 0; i < 9; i++) { ctx.save(); ctx.translate(hx - 6, hy - 0.16 * H15 * hoch + 8); ctx.rotate(((i - 4) * mix(3, 8.4, hoch) - 8 * hoch) * RAD); ctx.drawImage(akte('ja', 0), -122, -216, 252, 203); ctx.restore(); }
  personS(ctx, fx, fy, H15, { ...du, t, arms: 'open', act: 0.4 + 0.6 * hoch, hold: 1, l: 0.15, r: 1, front: 0.6, shade: 0.75, nod: 0.25 * hoch });
  if (traeger === 'satz') return;
  type(ctx, 'CLAUDE:', 134, 196, { size: 40, font: 'sans', weight: 700, sp: 8, color: OCK.hell, a: spricht });
  zurecht(ctx, t, s, 130, 316);
}
/** Die Wörter liegen erst schief, dann rücken sie in die Zeile */
function zurecht(ctx, t, s, x, y) {
  const list = spoken(s.T, 'I was wrong', 'everyone', s.w('Claude') - 0.1);
  const breaks = [5, 8, 11]; // Wörter je Zeile: I was wrong to call · violence at home · hidden from everyone
  const style = { size: 90 };
  let [k, px] = [0, x];
  list.forEach((one, i) => {
    if (i >= breaks[k]) { k++; px = x; }
    const text = WORTE15[i];
    if (i === 0) px -= widthOf(ctx, '“', style);
    const u = lin(one.t - 0.1, one.t + 0.42, t);
    const w = widthOf(ctx, text, style);
    if (u > 0) { const e = bk(u, 1.6); ctx.save(); ctx.translate(px + w / 2, y + k * 116 - 30 + 34 * (1 - e)); ctx.rotate((1 - e) * (i % 2 ? 0.34 : -0.3)); type(ctx, text, -w / 2, 30, { ...style, a: clamp(u * 4), color: k === 2 ? OCK.licht : P.cream }); ctx.restore(); }
    px += w + 24;
  });
}
// 6.14 ⇒ 6.15: das Mikrofon schwingt groß an der Kamera vorbei zur Seite
const nach615 = wird('mikro', (ctx, u, A, B, t, s) => {
  const [mx, my, a] = mikOrt(t); const [x0, y0] = ort('6.14', [mx, my], t, s);
  const rein = s2(lin(0, 0.5, u)); const raus = c3i(lin(0.44, 1, u));
  legt(ctx, u < 0.47 ? A : B, [960, 540], [960, 540], u < 0.47 ? 1 + 0.3 * rein : 1);
  const k = Math.exp(mix(Math.log(MIK14.k * ortK('6.14', t, s)), Math.log(3.5), rein));
  mikBild(ctx, mix(x0, 960, rein) - 2700 * raus, mix(y0, 560, rein) - 500 * raus, k, a - 0.5 * raus);
}, { lead: 0.45, dur: 1, an: 0.02, aus: 0.02 });

// ══ 6.17, 6.18 · zwei Kreideblöcke, einer geht, der andere bleibt ══
const BLOCK17 = [{ x: 330, w: 560 }, { x: 1030, w: 560 }];
const [BY17, BH17] = [196, 640];
const kante17 = (seed, w, h) => { const random = prng(seed); return resample(rect(0, 0, w, h), 90).map(([x, y]) => [x + 4 * (random() - 0.5), y + 4 * (random() - 0.5)]); };
const kreideblock = (i, zeilen) => art(`s6 block ${i} ${zeilen.join()}`, 640, 720, (c) => {
  c.translate(40, 40);
  form(c, [[2, 6], [-34, 26], [-34, BH17 - 22], [2, BH17 - 2]], '#565e64', sh(0, 0, 0, 500, '#8b9294', 0.6));
  form(c, kante17(170 + i, 560, BH17), '#cfcab8', sh(560, -20, 120, 260, '#fff9e6', 0.9), sh(0, BH17, 160, 340, '#7f8a90', 0.75));
  const random = prng(50 + i);
  for (let k = 0; k < 90; k++) { const y = 10 + 620 * random(); const x = 10 + 420 * random(); strich(c, [[x, y], [x + 60 + 110 * random(), y - 12 + 10 * random()]], rgba(random() > 0.5 ? '#ffffff' : '#8f979a', 0.16 + 0.22 * random()), 3 + 8 * random()); }
  zeilen.forEach((text, k) => type(c, text, 280, zeilen.length > 1 ? 290 + k * 118 : 376, { size: zeilen.length > 1 ? 104 : 190, align: 'center', color: '#1d2632' }));
}, 1.3);
const wegU = (t, s) => c3i(lin(s.w('That left') + 0.1, s.w('That left') + 1.05, t));
const HAND17 = { pose: POSE.flat, side: 'left', yaw: 172, pitch: 6, roll: -74, look: WHO.du.look, l: 0.75, r: 0.15, top: 0.4, shade: 0.85, sleeve: 60 };
function h617(ctx, t, s) {
  standbild(ctx, 's6 617 raum', (c) => {
    flaeche(c, '617 wand', -40, -40, W + 80, 900, (x, y) => 0.12 + 0.44 * fall(x, y, 1300, 360, 900), NACHT_SCHIEFER, { grain: 0.42 });
    flaeche(c, '617 boden', -40, 816, W + 80, 300, (x, y) => 0.14 + 0.5 * fall(x, y, 1300, 880, 900, 0.4), [[0, SCH.tief], [0.4, '#2b333c'], [0.8, '#6d6a62'], [1, '#a89c84']], { grain: 0.45 });
    for (const x of [270, 560, 850, 1140, 1430, 1720]) form(c, rect(x, -40, 6, 850), 'rgba(5,8,13,.35)');
    form(c, rect(-40, 808, W + 80, 10), '#0a0f17', sh(0, 806, 0, 820, '#7d8688', 0.4));
  });
  const weg = wegU(t, s);
  const dunkel = s2(lin(s.w('Here') - 0.3, s.w('hidden') + 0.1, t));
  const setz = (i, dx) => { const { x, w } = BLOCK17[i]; form(ctx, [[x + dx + 14, BY17 + BH17], [x + dx + w, BY17 + BH17], [x + dx + w - 160, 960], [x + dx - 170, 960]], null, sh(0, BY17 + BH17 - 10, 0, 960, '#05080d', 0.75)); ctx.drawImage(kreideblock(i, i ? ['RAPE'] : ['VIOLENCE', 'AT HOME']), x + dx - 40, BY17 - 40, 640, 720); };
  if (weg < 1 && traeger !== 'bloecke') { setz(0, -1000 * weg); if (weg > 0) { const random = prng(17); for (let i = 0; i < 26; i++) { const [p, q] = [random(), random()]; const x = 330 + 560 * p - 760 * weg; ctx.fillStyle = rgba('#e8e2cf', 0.5 * (1 - weg)); ctx.beginPath(); ctx.arc(x + 300 * weg * q, 842 - 60 * q * Math.sin(Math.PI * weg), 3 + 5 * q, 0, 7); ctx.fill(); } } }
  if (weg > 0) blass(ctx, 0.75, (c) => { drin(c, rect(330 + 560 - 1000 * weg - 60, 0, 1400 * weg + 60, H), (q) => { strich(q, [...kante17(9, 560, BH17), kante17(9, 560, BH17)[0]].map(([x, y]) => [x + 330, y + BY17]), 'rgba(222,214,190,.5)', 6); for (let k = 0; k < 7; k++) strich(q, [[-40, 846 + k * 9], [300, 848 + k * 9 + 3 * Math.sin(k * 3)], [880 - 20 * (k % 3), 846 + k * 9]], `rgba(226,218,196,${0.5 - 0.05 * k})`, 5 - 0.4 * k); }); });
  if (traeger !== 'bloecke' && traeger !== 'rape') setz(1, 0);
  // der Schatten fällt darüber
  if (dunkel > 0) blass(ctx, 0.8 * dunkel, (c) => form(c, [[-40, -40], [W + 40, -40], [W + 40, H + 40], [-40, H + 40]], 'rgba(8,12,19,.45)', sh(980, 0, 1580, 0, '#070a11', 0.75), sh(0, H, 0, 500, '#070a11', 0.7)));
  // deine Hand
  const an = s2(lin(s.r('6.18') + 0.1, s.w('thought') + 0.15, t)); const ab = s2(lin(s.w('hidden') - 0.05, s.w('hidden') + 0.75, t));
  const da = an * (1 - ab);
  if (an > 0 && ab < 1) {
    const druck = s2(lin(0.9, 1, da));
    const [hx, hy] = [mix(2360, 1560, da), mix(700, 566, da)];
    if (da > 0.5) blass(ctx, 0.55 * s2(lin(0.5, 1, da)), (c) => c.drawImage(handBild17(true), hx - 560 - 34 * (1 - druck) - 16, hy - 500 + 30, 1300, 1000));
    halo(ctx, hx - 60, hy, 420, '#ffd693', 0.3 * da);
    ctx.drawImage(handBild17(false), hx - 560, hy - 500, 1300, 1000);
  }
}
const handBild17 = (flat) => art(`s6 hand17 ${flat}`, 1300, 1000, (c) => hand(c, 560, 500, 560, { ...HAND17, elbow: [1500, 640], ...(flat ? { look: flatLook('#070a10') } : {}) }));
// 6.16 ⇒ 6.17: die Zeilen werden Kreidestriche, die Striche richten sich zu zwei Blöcken auf
const nach617 = wird('bloecke', (ctx, u, A, B, t, s) => {
  const q = q4(u);
  legt(ctx, A, [0, 0], [-260 * q, 0]);
  legt(ctx, B, [0, 0], [420 * (1 - q), 0], 1, s2(lin(0.2, 0.75, u)));
  const k = ortK('6.17', t, s);
  [[130, 230, 780, 200], [130, 470, 800, 92]].forEach(([x, y, w, h], i) => {
    const rot = 0; void rot;
    const P0 = orte('6.15', [[x, y], [x + w, y + h]], t, s); const P1 = orte('6.17', [[BLOCK17[i].x, BY17], [BLOCK17[i].x + 560, BY17 + BH17]], t, s);
    const v = q4(clamp(u * 1.16 - 0.16 * (1 - i)));
    const [a, b] = [0, 1].map((j) => [mix(P0[j][0], P1[j][0], v), mix(P0[j][1], P1[j][1], v)]);
    const wisch = s2(lin(0, 0.3, u));
    ctx.save(); ctx.beginPath(); ctx.rect(a[0] - 60, a[1] - 60, (b[0] - a[0]) * wisch + 90, b[1] - a[1] + 120); ctx.clip();
    { const [g0, g1] = [(b[0] - a[0]) / 560, (b[1] - a[1]) / BH17]; ctx.drawImage(kreideblock(i, []), a[0] - 40 * g0, a[1] - 40 * g1, 640 * g0, 720 * g1); }
    const da = s2(lin(0.6, 0.95, u));
    if (da > 0) { ctx.globalAlpha *= da; const g = (b[0] - a[0]) / 560; const gh = (b[1] - a[1]) / BH17; ctx.drawImage(kreideblock(i, i ? ['RAPE'] : ['VIOLENCE', 'AT HOME']), a[0] - 40 * g, a[1] - 40 * gh, 640 * g, 720 * gh); }
    ctx.restore();
  });
  void k;
}, { lead: 0.45, dur: 0.95, an: 0.06, aus: 0.06 });

// ══ 6.19 · der Block ist ein Rolltor. Es ruckt, unten wird Staublicht sichtbar ══
const TOR19 = { x: 210, y: 40, w: 1500, h: 860 };
const ruck19 = (t, s) => { const a = s.w('Then I'); return 96 * bk(lin(a, a + 0.22, t), 1.4) - 34 * s2(lin(a + 0.24, a + 0.4, t)) + 70 * bk(lin(s.w('Detroit') - 0.05, s.w('Detroit') + 0.2, t), 1.3); };
const torBild19 = () => art('s6 619 tor', TOR19.w, TOR19.h, (c) => rolltor(c, 0, 0, TOR19.w, TOR19.h, 'DETROIT'), 1.2);
function rahmen19(c) {
  const ziegel = (x, w, seed) => { const random = prng(seed); form(c, rect(x, -40, w, 1000), '#4a3a30', sh(x + (seed ? 0 : w), 0, x + w * (seed ? 0.7 : 0.3), 0, '#9a7450', 0.6), sh(0, -40, 0, 500, SCH.tief, 0.75)); for (let y = -40; y < 960; y += 34) { box(c, x, y, w, 4, 'rgba(12,12,16,.6)'); for (let px = x + ((y / 34) & 1 ? 20 : 56) - 40; px < x + w; px += 74) { box(c, px, y, 4, 34, 'rgba(12,12,16,.6)'); if (random() > 0.75) form(c, rect(px + 4, y + 4, 70, 30), rgba('#c08a55', 0.14 + 0.2 * random())); } } };
  c.save(); c.beginPath(); c.rect(-40, -40, TOR19.x + 40, 1000); c.rect(TOR19.x + TOR19.w, -40, 400, 1000); c.clip(); ziegel(-40, TOR19.x + 40, 0); ziegel(TOR19.x + TOR19.w, 300, 1); c.restore();
  for (const x of [TOR19.x - 34, TOR19.x + TOR19.w - 8]) form(c, rect(x, -40, 42, 1000), '#2b3846', sh(x, 0, x + 40, 0, '#8ba0ac', 0.6), sh(0, -40, 0, 400, SCH.tief, 0.7));
  form(c, rect(-40, -40, W + 80, 84), '#222d39', sh(0, 50, 0, -10, '#66757f', 0.6));
}
function h619(ctx, t, s) {
  const auf = ruck19(t, s);
  standbild(ctx, 's6 619 boden', (c) => { flaeche(c, '619 boden', -40, 880, W + 80, 260, (x, y) => 0.12 + 0.2 * fall(x, y, 960, 900, 900, 0.4), [[0, SCH.tief], [0.5, '#33383c'], [1, '#7d7564']], { grain: 0.5 }); form(c, rect(-40, -40, W + 80, 940), '#0a0f17'); });
  if (auf > 1) { // der Lichtstreifen und sein Schein auf dem Boden
    form(ctx, rect(TOR19.x, 900 - auf, TOR19.w, auf + 4), '#ffdf96', sh(0, 900 - auf, 0, 906, '#fff6d0', 0.8));
    ctx.save(); ctx.globalCompositeOperation = 'screen'; form(ctx, [[TOR19.x, 900], [TOR19.x + TOR19.w, 900], [W + 200, H + 30], [-200, H + 30]], null, sh(0, 896, 0, 896 + 60 + 1.3 * auf, '#ffcf7c', 0.95, 1.1)); ctx.restore();
    halo(ctx, 960, 900, 1100, '#ffc56a', clamp(auf / 160) * 0.6, { flat: 0.2 });
  }
  const zittert = Math.sin(t * 60) * 3 * Math.max(0, 1 - Math.abs(t - s.w('Then I') - 0.12) / 0.2);
  drin(ctx, rect(TOR19.x, 40, TOR19.w, 900), (c) => c.drawImage(torBild19(), TOR19.x + zittert, TOR19.y - auf, TOR19.w, TOR19.h));
  standbild(ctx, 's6 619 rahmen', rahmen19);
  if (auf > 1) { const random = prng(19); for (let i = 0; i < 46; i++) { const [p, q, v] = [random(), random(), 0.1 + 0.2 * random()]; const u = (q + t * v) % 1; ctx.fillStyle = rgba('#ffe3a6', 0.7 * Math.sin(Math.PI * u) * clamp(auf / 60)); ctx.beginPath(); ctx.arc(TOR19.x + TOR19.w * p + 20 * Math.sin(t + i), 905 - 90 * u, 1.5 + 2.6 * p, 0, 7); ctx.fill(); } }
}
// 6.18 ⇒ 6.19: der Block wird so groß wie das Tor, seine Fläche bekommt Lamellen
const nach619 = wird('rape', (ctx, u, A, B, t, s) => {
  const e = q4(u);
  const von = orte('6.17', rect(BLOCK17[1].x, BY17, 560, BH17), t, s); const nach = orte('6.19', rect(TOR19.x, TOR19.y, TOR19.w, TOR19.h), t, s);
  const R = von.map(([x, y], i) => [mix(x, nach[i][0], e), mix(y, nach[i][1], e)]);
  const g = (nach[1][0] - nach[0][0]) / (R[1][0] - R[0][0]);
  const da = s2(lin(0.4, 0.86, u)); // erst ist RAPE weg, dann erst kommt DETROIT: die zwei Wörter dürfen nie zusammen dastehen
  legt(ctx, A, [1310, 516], [mix(1310, 960, e), 516], 1 + 0.8 * e);
  if (da > 0) blass(ctx, da, (c) => { const [w, h] = [R[1][0] - R[0][0], R[2][1] - R[1][1]]; const [nw, nh] = [nach[1][0] - nach[0][0], nach[2][1] - nach[1][1]]; c.save(); c.translate(R[0][0], R[0][1]); c.scale(w / nw, h / nh); c.translate(-nach[0][0], -nach[0][1]); c.drawImage(B, 0, 0); c.restore(); });
  const alt = 1 - s2(lin(0.42, 0.88, u)); const wort = 1 - s2(lin(0.02, 0.26, u));
  if (alt > 0) blass(ctx, alt, (c) => { const [gx, gy] = [(R[1][0] - R[0][0]) / 560, (R[2][1] - R[1][1]) / BH17]; for (const [z, k] of [[[], 1], [['RAPE'], wort]]) if (k > 0) blass(c, k, (q) => q.drawImage(kreideblock(1, z), R[0][0] - 40 * gx, R[0][1] - 40 * gy, 640 * gx, 720 * gy)); form(c, [[R[0][0] - 36 * gx, R[0][1]], R[1], R[2], [R[3][0] - 36 * gx, R[3][1]]], 'rgba(8,12,19,.5)', sh(980, 0, 1580, 0, '#070a11', 0.6)); });
  void g;
}, { lead: 0.45, dur: 0.95, an: 0.13, aus: 0.08 });

// ══ 6.20 · die Halle in Detroit, aus dem Regal heraus gesehen ══
const S20 = stage({ x: 0.15, h: 3.3, d: 8, yh: 520, f: 1330 });
const REIHE20 = 3.7; // so weit stehen die Regale links und rechts vom Gang
const wand20 = (c, side) => {
  const random = prng(200 + side);
  const X = side * REIHE20;
  form(c, [S20.pt(X, 0, -4), S20.pt(X, 0, 44), S20.pt(X, 9.1, 44), S20.pt(X, 9.1, -4)], '#0b1119');
  const far = [];
  for (let z = 43; z > -4.4; z -= 1.02) far.push(z);
  for (const z of far) {
    const nah = clamp(1.05 - (z + 4) / 58);
    const bay = Math.round((43 - z) / 1.02) % 4 === 0;
    for (let k = 0; k < 8; k++) {
      const y = 0.18 + k * 1.12;
      if (random() > 0.955) continue;
      const h = 0.7 + 0.16 * random();
      const Q = [S20.pt(X, y, z), S20.pt(X, y, z + 0.9), S20.pt(X, y + h, z + 0.9), S20.pt(X, y + h, z)];
      if (Q[0][0] < -500 || Q[0][0] > W + 500 && Q[1][0] > W + 60) continue;
      const licht = clamp(0.32 + 0.5 * Math.exp(-(((z - 17) / 9) ** 2)) + 0.45 * Math.exp(-(((z - 40) / 9) ** 2)) + 0.06 * k - 0.25 * (random() > 0.8));
      // die Seite zum Gang hin ist hell, die Dicke zeigt nach vorn
      const D = [S20.pt(X + side * 0.7, y, z), S20.pt(X, y, z), S20.pt(X, y + h, z), S20.pt(X + side * 0.7, y + h, z)];
      form(c, D, '#6f6a62', sh(...D[2], ...D[0], '#c9bda0', 0.3 + 0.4 * licht));
      form(c, Q, mixHex6(licht), sh(...Q[2], ...Q[0], '#fff1cf', 0.65 * licht), sh(0, Q[0][1] + 2, 0, mix(Q[0][1], Q[3][1], 0.5), '#4a463f', 0.6));
      if (nah > 0.3) { const m = (u, v) => [mix(Q[0][0], Q[1][0], u), mix(mix(Q[0][1], Q[3][1], v), mix(Q[1][1], Q[2][1], v), u)]; form(c, [m(0.24, 0.28), m(0.76, 0.28), m(0.76, 0.62), m(0.24, 0.62)], '#f7edd6'); form(c, [m(0.24, 0.55), m(0.76, 0.55), m(0.76, 0.62), m(0.24, 0.62)], '#4d6070'); form(c, [m(0, 0.8), m(1, 0.8), m(1, 0.83), m(0, 0.83)], 'rgba(60,50,44,.6)'); }
    }
    if (bay) for (const dx of [0]) { const w = 0.09; form(c, [S20.pt(X - side * (0.03 + dx), 0, z - 0.06), S20.pt(X - side * 0.03, 0, z - 0.06 + w), S20.pt(X - side * 0.03, 9.1, z - 0.06 + w), S20.pt(X - side * 0.03, 9.1, z - 0.06)], '#33475a', sh(0, 0, 0, 900, '#8aa2b0', 0.4)); }
  }
  for (let k = 0; k < 9; k++) { const y = 0.12 + k * 1.12; form(c, [S20.pt(X - side * 0.02, y - 0.07, -4), S20.pt(X - side * 0.02, y - 0.07, 44), S20.pt(X - side * 0.02, y + 0.05, 44), S20.pt(X - side * 0.02, y + 0.05, -4)], '#3d5264', sh(side * 1200 + 960, 0, 960, 0, '#7e97a6', 0.45)); }
};
const mixHex6 = (u) => ['#6b655c', '#8b8375', '#a89f8c', '#c4baa3', '#d9cfb7'][Math.min(4, Math.floor(u * 5))];
const HALLE20 = (c) => {
  flaeche(c, '620 luft', -40, -40, W + 80, H + 80, (x, y) => 0.16 + 0.95 * fall(x, y, 935, 440, 460, 0.9) + 0.18 * fall(x, y, 960, 100, 700, 0.5), [[0, SCH.nacht], [0.3, '#33424f'], [0.6, '#8f8468'], [0.85, '#e0bd7c'], [1, '#fff0c6']], { grain: 0.4 });
  const random = prng(20);
  // Stirnwand mit großem Fenster, viele Scheiben fehlen
  const [zE, x0, x1] = [44, -3.5, 3.5];
  form(c, [S20.pt(-9, 0, zE), S20.pt(9, 0, zE), S20.pt(9, 13, zE), S20.pt(-9, 13, zE)], '#4b4a46', orb(...S20.pt(0, 6, zE), 160, '#a58d61', 0.8));
  for (let i = 0; i < 7; i++) for (let k = 0; k < 7; k++) { const [a, b] = [S20.pt(mix(x0, x1, i / 7) + 0.07, 1.6 + k * 1.05, zE), S20.pt(mix(x0, x1, (i + 1) / 7) - 0.07, 2.52 + k * 1.05, zE)]; const kaputt = random() > 0.62; const Q = [[a[0], a[1]], [b[0], a[1]], [b[0], b[1]], [a[0], b[1]]]; form(c, Q, kaputt ? '#fffdf0' : '#a99a70', !kaputt && sh(...Q[2], ...Q[0], '#d8c08a', 0.6)); if (kaputt) { const m = [mix(a[0], b[0], 0.3 + 0.4 * random()), mix(a[1], b[1], 0.3 + 0.4 * random())]; form(c, [Q[0], m, Q[1]], '#8b7d5b'); if (random() > 0.4) form(c, [Q[1], [m[0] + 3, m[1] - 3], Q[2]], '#8b7d5b'); } }
  // Boden mit Lichtflecken und Pfützen
  form(c, [S20.pt(-REIHE20 - 0.5, 0, -5), S20.pt(REIHE20 + 0.5, 0, -5), S20.pt(REIHE20, 0, zE), S20.pt(-REIHE20, 0, zE)], '#39352f', sh(960, S20.yh, 960, 1000, '#d8ad68', 0.95), sh(0, 1100, 0, 800, '#141a22', 0.6));
  for (const [z, l, a] of [[5, 2.6, 0.95], [13, 3.4, 1], [22, 4, 1], [31, 5, 0.9]]) form(c, [S20.pt(-1.5, 0.01, z), S20.pt(1.1, 0.01, z), S20.pt(1.9, 0.01, z + l), S20.pt(-0.7, 0.01, z + l)], rgba('#ffe7ae', 0.55 * a));
  for (let i = 0; i < 60; i++) { const [x, z] = [-2.8 + 5.6 * random(), -1 + 30 * random() ** 2]; const [px, py] = S20.pt(x, 0.01, z); const k = S20.k(z); form(c, (q) => q.ellipse(px, py, 0.05 * k + 0.12 * k * random(), 0.02 * k, 0, 0, 7), random() > 0.5 ? 'rgba(20,20,24,.55)' : 'rgba(236,214,170,.5)'); }
  wand20(c, -1); wand20(c, 1);
  // Dach: Binder, dazwischen ein Glasband mit Löchern
  form(c, [S20.pt(-REIHE20 - 1.6, 9.2, -3), S20.pt(REIHE20 + 1.6, 9.2, -3), S20.pt(REIHE20 + 1.6, 9.2, zE), S20.pt(-REIHE20 - 1.6, 9.2, zE)], '#1a2430');
  for (let z = 41; z > -3; z -= 2.2) for (let i = 0; i < 6; i++) { const [a, b] = [-1.7 + i * 0.6, -1.15 + i * 0.6]; const r = random(); const Q = [S20.pt(a, 9.18, z), S20.pt(b, 9.18, z), S20.pt(b, 9.18, z + 2), S20.pt(a, 9.18, z + 2)]; form(c, Q, r > 0.68 ? '#fff6d6' : '#8d8a74', r <= 0.68 && sh(...Q[2], ...Q[0], '#d8c48f', 0.6)); if (r > 0.86) { const m = S20.pt((a + b) / 2, 9.18, z + 1); form(c, [Q[0], m, Q[1]], '#8d8a74'); form(c, [Q[2], [m[0] + 8, m[1] - 4], Q[3]], '#8d8a74'); } }
  for (let z = 40; z > -2; z -= 6.6) { const w = 0.35; for (const [ya, yb] of [[8.55, 8.8], [9.1, 9.3]]) form(c, [S20.pt(-REIHE20 - 1.5, ya, z), S20.pt(REIHE20 + 1.5, ya, z), S20.pt(REIHE20 + 1.5, yb, z), S20.pt(-REIHE20 - 1.5, yb, z)], '#223040', sh(0, S20.Y(yb, z), 0, S20.Y(ya, z), '#6f8492', 0.4)); for (let x = -4; x < 4; x += 1) strich(c, [S20.pt(x, 8.65, z), S20.pt(x + 0.5, 9.2, z), S20.pt(x + 1, 8.65, z)], '#223040', Math.max(1.5, 0.09 * S20.k(z))); void w; }
  // Lichtschächte fallen durch die kaputten Scheiben schräg herunter
  c.save(); c.globalCompositeOperation = 'screen';
  for (const [z, l, a] of [[31, 5, 0.7], [22, 4, 0.8], [13, 3.4, 0.95], [5, 2.6, 0.8]]) { const [p, q, r, o] = [S20.pt(1, 9.1, z + l), S20.pt(1.8, 9.1, z), S20.pt(1.1, 0, z), S20.pt(-1.5, 0, z + l * 0.3)]; form(c, [p, q, r, o], rgba('#ffd98e', 0.05 * a), sh(...p, ...o, '#ffe5ab', 0.55 * a, 1.1)); }
  c.restore();
};
/** Unser eigenes Fach im Vordergrund: Pfosten, Brett, zwei Schachteln, zwei Tauben */
const vorn20 = () => art('s6 620 vorn', 2200, 1360, (c) => {
  c.translate(140, 140);
  const loch = (x, y) => { form(c, (q) => q.roundRect(x - 9, y, 18, 44, 9), '#04070b'); form(c, (q) => q.roundRect(x - 7, y + 34, 14, 10, 5), '#6f8594'); };
  // Schachteln neben uns, von hinten beleuchtet
  for (const [x, w, h] of [[92, 330, 268], [1518, 316, 250]]) { form(c, rect(x, 930 - h, w, h), '#3a3530', sh(x < 900 ? x + w : x, 0, x < 900 ? x + w - 60 : x + 60, 0, '#f0cc8a', 0.9), sh(0, 930 - h - 6, 0, 930 - h + 34, '#d7b47c', 0.6)); form(c, rect(x - 12, 930 - h - 12, w + 24, 62), '#48413a', sh(x < 900 ? x + w + 12 : x - 12, 0, x < 900 ? x + w - 90 : x + 90, 0, '#ffe0a4', 0.9)); }
  form(c, rect(-140, 930, 2200, 300), '#1a2531', sh(0, 928, 0, 958, '#f0c67e', 0.75)); form(c, rect(-140, 962, 2200, 10), '#070b11');
  for (let x = 60; x < W; x += 180) loch(x, 990);
  for (const [x, w, s] of [[-140, 246, 1], [1830, 240, -1]]) { form(c, rect(x, -140, w, 1360), '#1e2b38', sh(s > 0 ? x + w : x, 0, s > 0 ? x + w - 46 : x + 46, 0, '#c9a467', 0.7)); for (let y = -90; y < 1080; y += 108) loch(s > 0 ? x + w - 62 : x + 62, y); }
  form(c, rect(-140, -140, 2200, 306), '#253545', sh(0, 172, 0, 120, '#b69261', 0.55), sh(0, -140, 0, 40, SCH.tief, 0.8)); form(c, rect(-140, 158, 2200, 12), '#0a0f16');
  for (const x of [150, 1770]) for (const y of [52, 110]) { form(c, (q) => q.arc(x, y, 15, 0, 7), '#5d7382', sh(x - 14, y - 14, x + 8, y + 8, '#c9d6da', 0.8)); }
}, 1.15);
const rahmen20 = (t, s) => 1.0 + 0.52 * (1 - c3o(lin(s.r('6.20') - 0.35, s.r('6.20') + 2.1, t)));
function h620(ctx, t, s) {
  standbild(ctx, 's6 620 halle', HALLE20);
  // eine Person mit Lampe, so groß wie ein Buchstabe
  const z = 21 + 0.5 * (t - s.r('6.20'));
  const [px, py] = S20.pt(-0.35, 0, z); const k = S20.k(z);
  halo(ctx, px, py - 30, 120, '#fff0c0', 0.5);
  strahl(ctx, [px + 5, py - 1.15 * k], 2, S20.pt(-2.9, 2.2 + 0.5 * Math.sin(t * 0.8), z + 12), S20.pt(-2.9, 4.6 + 0.5 * Math.sin(t * 0.8), z + 12), { t, kraft: 0.9, staub: 5, seed: 20, farbe: '#fff3cf' });
  personF(ctx, px, py, 1.72 * k, { ...FORSCHT, look: flatLook('#1b1820'), back: 1, t, ph: (t * 0.5) / (0.6 * 1.72), amp: 0.7 });
  // Staub in den Schächten
  const random = prng(202); for (let i = 0; i < 60; i++) { const [p, q, v] = [random(), random(), 0.02 + 0.03 * random()]; const u = (p + t * v) % 1; ctx.fillStyle = rgba('#fff2cc', 0.7 * Math.sin(Math.PI * u) * (0.5 + 0.5 * Math.sin(t + i))); ctx.beginPath(); ctx.arc(760 + 420 * q + 60 * (1 - u), 190 + 620 * u, 1 + 2 * q, 0, 7); ctx.fill(); }
  // Tauben fliegen auf, jede ihren eigenen Bogen
  [[0.25, 520, 700, 1230, 250, 92, 1], [0.6, 700, 760, 1500, 330, 120, 1], [1.15, 1240, 640, 640, 230, 78, -1], [2.5, 1380, 730, 820, 300, 104, -1], [3.4, 610, 690, 1160, 280, 84, 1]].forEach(([start, xa, ya, xb, yb, size, nach], i) => { const u = (t - s.r('6.20') - start) / 2.3; if (u <= 0 || u >= 1) return; const e = u ** 0.8; taube(ctx, mix(xa, xb, e), mix(ya, yb, Math.sin((e * Math.PI) / 2)) - 30 * Math.sin(e * 5 + i), size * mix(0.55, 1, clamp(u * 3)) * (1 - 0.45 * u), { flug: t * 19 + i * 2, nach, hell: 0.9 }); });
  const g = rahmen20(t, s);
  ctx.save(); ctx.translate(960, 560); ctx.scale(g, g); ctx.translate(-960, -560);
  ctx.drawImage(vorn20(), -140, -140, 2200, 1360);
  taube(ctx, 545, 932, 150, { nach: 1, nick: osc(t, 0.7), hell: 0.95 }); taube(ctx, 700, 932, 128, { nach: -1, nick: osc(t + 0.6, 0.9), hell: 0.8 }); taube(ctx, 1640, 670, 132, { nach: -1, nick: osc(t + 0.3, 0.8), hell: 0.9 });
  const n = widthOf(ctx, '2009', { size: 104 });
  words(ctx, t, [{ w: '2009', t: s.w('two thousand') + 0.1 }], 352, 134, { size: 100, color: '#ffd98e' });
  words(ctx, t, spoken(s.T, 'more than', 'than', s.a).concat([{ w: '11,000', t: s.w('eleven') }]), 352 + n + 90, 134, { size: 100, color: '#ffeec6' });
  ctx.restore();
}
// 6.19 ⇒ 6.20: das Tor fährt hoch, dahinter liegt die Halle. Die Kamera geht durch das Tor
const nach620 = wird(null, (ctx, u, A, B, t, s) => {
  const auf = c3i(lin(0, 0.72, u)) * 0.35 + 0.65 * s2(lin(0, 0.8, u)); const rein = c3i(lin(0.3, 1, u));
  const g = 1 + 0.75 * rein;
  const p = ([x, y]) => [960 + (x - 960) * g, 620 + (y - 620) * g];
  const T0 = orte('6.19', [[TOR19.x, 40], [TOR19.x + TOR19.w, 900]], t, s).map(p);
  const los = ruck19(t, s);
  const unten = mix(T0[1][1] - los * g, -80, auf);
  legt(ctx, A, [960, 620], [960, 620], g);
  drin(ctx, [[T0[0][0], -10], [T0[1][0], -10], [T0[1][0], T0[1][1]], [T0[0][0], T0[1][1]]], (c) => {
    legt(c, B, [960, 540], [960, 540], mix(0.92, 1, rein));
    { const l = 1 - s2(lin(0, 0.34, u)); if (l > 0) blass(c, l, (q) => form(q, rect(T0[0][0], unten - 2, T0[1][0] - T0[0][0], T0[1][1] - unten + 4), '#ffdf96', sh(0, unten, 0, T0[1][1] + 6, '#fff6d0', 0.8))); }
    halo(c, 960, T0[1][1], 1300, '#ffdf9a', 0.8 * (1 - s2(lin(0.1, 0.7, u))), { flat: 0.6 });
    if (unten > 0) { const h = TOR19.h * g; c.drawImage(torBild19(), T0[0][0], unten - h, T0[1][0] - T0[0][0], h); form(c, rect(T0[0][0], unten, 3000, 40), null, sh(0, unten, 0, unten + 40, '#0a0f16', 0.6)); }
  });
}, { lead: 0.4, dur: 1.15, an: 0.02, aus: 0.04 });

// ══ 6.21, 6.22 · eine Schachtel ganz nah, dann die ganze Wand als Laternen ══
const WAND21 = { w: 300, sx: 352, sy: 268, x: 960, y: 640 }; // mittlere Schachtel: Mitte unten
const faecher21 = Array.from({ length: 45 }, (_, i) => ({ c: (i % 9) - 4, r: Math.floor(i / 9) - 2 }));
const wer21 = (i) => (i === 0 ? EINE : crowd(i * 3 + 1));
const mensch21 = (i) => (c) => { const p = wer21(i); const look = i === 0 ? p.look : dress([['#51657a', '#ffe0ae', '#243140'], ['#6d4a7a', '#ffdca4', '#33203f'], ['#3f6a66', '#ffe0a8', '#1b3634'], ['#7a5a3a', '#ffe2ae', '#3a2718'], ['#46567f', '#ffd9a0', '#222c4a'], ['#735060', '#ffe0ae', '#38242f'], ['#5c6a48', '#ffe3a0', '#2c3522']][i % 7], ['light', 'deep', 'tan', 'brown'][i % 4], { hair: ['#2a1a1e', '#14101a', '#4a2f1e'][i % 3], jaw: 0.92 }); personF(c, 0, 0, 1000, { look, hair: ['curl', 'bun', 'short', 'bob', 'curl', 'short', 'bun', 'bob'][i % 8], back: 1, t: i, l: 0.8, r: 0.8, shade: 0.35 }); };
const kamera21 = (t, s) => { const u = s2(lin(s.w('Each') - 0.35, s.w('Each') + 1.7, t)); return { z: Math.exp(mix(Math.log(3.55), 0, u)) * (1 + 0.13 * (1 - lin(s.r("6.21"), s.r("6.23"), t))), u }; };
function h621(ctx, t, s) {
  const { z } = kamera21(t, s);
  standbild(ctx, 's6 621 grund', (c) => flaeche(c, '621', -40, -40, W + 80, H + 80, (x, y) => 0.1 + 0.25 * fall(x, y, 960, 540, 900), NACHT_SCHIEFER, { grain: 0.4 }));
  const mitte = [WAND21.x, WAND21.y - 0.31 * WAND21.w];
  ctx.save(); ctx.translate(960, 500); ctx.scale(z, z); ctx.translate(-mitte[0], -mitte[1]);
  const los = s.w('Each') + 0.1;
  if (z < 2.9) ctx.drawImage(art('s6 621 regal', 3300, 1500, (c) => { for (let r = -3; r < 3; r++) { const y = 750 + r * WAND21.sy; form(c, rect(0, y, 3300, 24), '#46596a', sh(0, y - 2, 0, y + 14, '#c9b78c', 0.6)); form(c, rect(0, y + 24, 3300, 30), null, sh(0, y + 24, 0, y + 54, '#04070b', 0.8)); } for (let k = -5; k < 5; k++) { const x = 1650 + (k + 0.5) * WAND21.sx; form(c, rect(x - 10, 0, 20, 1500), '#3a4d5e', sh(x - 10, 0, x + 10, 0, '#9fb1b9', 0.5)); } }, 0.8), WAND21.x - 1650, WAND21.y - 750, 3300, 1500);
  else form(ctx, rect(0, WAND21.y, W, 24), '#46596a', sh(0, WAND21.y - 2, 0, WAND21.y + 14, '#c9b78c', 0.6));
  faecher21.forEach(({ c, r }, i) => {
    const x = WAND21.x + c * WAND21.sx; const y = WAND21.y + r * WAND21.sy;
    const [px, py] = [960 + (x - mitte[0]) * z, 500 + (y - mitte[1]) * z];
    if (px < -0.6 * WAND21.w * z || px > W + 0.6 * WAND21.w * z || py < -20 || py > H + 0.75 * WAND21.w * z) return;
    const nr = c === 0 && r === 0 ? 0 : 1 + ((i * 5) % 7);
    const d = Math.hypot(c, r * 1.2);
    const an = s2(lin(los + 0.26 * d, los + 0.26 * d + 0.75, t));
    const puls = an * (0.94 + 0.06 * Math.sin(t * 1.3 + i));
    const mittig = nr === 0;
    if (an < 1) kartonBild(ctx, siegelkarton(mittig ? 1.05 : 0.42, mittig ? 'NOT TESTED' : ''), x, y, WAND21.w);
    if (an > 0) kartonBild(ctx, laterne6(nr, mensch21(nr), mittig ? 0.62 : 0.42), x, y, WAND21.w, puls);
  });
  ctx.restore();
  // der Lampenstrahl wandert über das Siegel und geht dann durch die Pappe
  const geht = 1 - s2(lin(los + 0.1, los + 0.8, t));
  if (geht > 0) { const x = mix(640, 1120, s2(lin(s.r('6.21') - 0.3, s.w('tested'), t))); halo(ctx, x, 420, 560, '#ffe2a0', 0.6 * geht); }
}
// 6.20 ⇒ 6.21: der Regalpfosten zieht vorbei, dahinter steht die Schachtel
const nach621 = wird(null, (ctx, u, A, B) => {
  const q = q4(u); const x = mix(W + 260, -260, q);
  drin(ctx, rect(-10, -10, x + 10, H + 20), (c) => legt(c, A, [960, 540], [960 - 520 * q, 540], 1 + 0.1 * q));
  drin(ctx, rect(x, -10, W + 300, H + 20), (c) => legt(c, B, [960, 540], [960 + 520 * (1 - q), 540], 1 + 0.35 * (1 - q)));
  ctx.drawImage(art('s6 621 pfosten', 520, H, (c) => { form(c, rect(0, 0, 520, H), '#1c2834', sh(0, 0, 200, 0, '#8b7a58', 0.8), sh(520, 0, 380, 0, '#c4a063', 0.8), sh(200, 0, 320, 0, '#0a0f16', 0.5)); for (let y = 20; y < H; y += 150) { form(c, (q2) => q2.roundRect(236, y, 48, 96, 24), '#04070b'); form(c, (q2) => q2.roundRect(242, y + 78, 36, 14, 7), '#8197a4'); } }), x - 260, 0);
}, { lead: 0.42, dur: 0.95, an: 0.02, aus: 0.02 });

// ══ 6.23 · sie geht durch vier Rahmen, der letzte ist ein Regalfach ══
const RAHMEN23 = [['CALL', 420], ['REPORT', 930], ['EXAM', 1440], ['WAIT', 1970]];
const [B23, H23, F23] = [330, 640, 870]; // Rahmen: Breite, Höhe, Boden
const weg23 = (t, s) => { const [a, b] = [s.r('6.23') + 0.05, s.w('evidence') + 0.1]; const u = lin(a, b, t); const v = u < 0.9 ? u * 1.07 : 0.963 + 0.037 * Math.sin(((u - 0.9) / 0.1) * 1.5708); return mix(420, 1970, clamp(v)); };
const kamera23 = (t, s) => { const x = weg23(t, s); const e = s2(lin(s.w('evidence') - 0.5, s.w('shelf') + 0.6, t)); return { x: mix(Math.max(840, x + 190), 1985, e), z: mix(1.2, 0.78, e), e }; };
const welt23 = () => art('s6 623 welt', 4400, 1500, (c) => {
  c.translate(1100, 200);
  flaeche(c, '623 wand', -1100, -200, 4400, 1090, (x, y) => 0.12 + 0.3 * fall(x, y, 420, 560, 520) + 0.26 * fall(x, y, 930, 560, 460) + 0.2 * fall(x, y, 1440, 560, 420), NACHT_OCKER, { grain: 0.42 });
  flaeche(c, '623 boden', -1100, F23, 4400, 440, (x, y) => 0.14 + 0.5 * fall(x, y, 420, 900, 420, 0.4) + 0.42 * fall(x, y, 930, 900, 400, 0.4) + 0.32 * fall(x, y, 1440, 900, 380, 0.4), NACHT_OCKER, { grain: 0.45 });
  form(c, rect(-1100, F23 - 6, 2790, 8), '#0a0f16', sh(0, F23 - 7, 0, F23 + 3, '#8d7550', 0.5));
  // die Regalwand rechts: Fach an Fach, das von WAIT ist leer
  form(c, rect(1690, -200, 1700, 1500), '#0d141d');
  for (let r = -2; r < 2; r++) for (let k = -1; k < 4; k++) {
    const [x, y] = [1970 + k * 420, F23 + r * 400 + (r >= 0 ? 0 : 0)];
    if (k < 0 && r !== 9) continue;
    if (!(r === 0 && k === 0) && !(r === -1 && k === 0)) { kartonBild(c, siegelkarton(0.42, ''), x, y, 330); if (r === -1 || r === 0) { /* einzeln */ } }
  }
  for (let r = -2; r < 2; r++) { const y = F23 + r * 400; if (r !== -1) form(c, rect(1770, y, 1700, 26), '#4d6172', sh(0, y - 2, 0, y + 16, '#dcc089', 0.65)); else { form(c, rect(2170, y, 1300, 26), '#4d6172', sh(0, y - 2, 0, y + 16, '#dcc089', 0.65)); } form(c, rect(r === -1 ? 2170 : 1770, y + 26, 1700, 40), null, sh(0, y + 26, 0, y + 66, '#04070b', 0.85)); }
  for (const x of [1770, 2170, 2590, 3010]) form(c, rect(x - 13, -200, 26, 1500), '#43576a', sh(x - 13, 0, x + 13, 0, '#a5b6bc', 0.55));
  form(c, rect(1770, F23 - H23 - 26, 400, 26), '#4d6172', sh(0, F23 - H23 - 28, 0, F23 - H23 - 8, '#dcc089', 0.65));
}, 0.85);
/** Hinterer oder vorderer Teil eines Rahmens: sie geht dazwischen durch */
const teil23 = (ctx, i, vorn) => {
  const [text, x] = RAHMEN23[i];
  ctx.drawImage(art(`s6 623 rahmen ${i} ${vorn}`, 560, 860, (c) => {
    c.translate(280, 780);
    const [g, l, d] = [['#c08a45', '#ffe2a2', '#5a3a1e'], ['#a87b45', '#f2cc88', '#4f3520'], ['#8a6d4c', '#d8b57c', '#41301f']][Math.min(2, i)];
    if (!vorn) {
      form(c, rect(-150, -H23, 270, H23), '#e8b45e', orb(-20, -300, 460, '#fff0bd', 0.95 - 0.2 * i), sh(0, 0, 0, -160, '#94602a', 0.6)); // das Licht hinter der Öffnung
      form(c, rect(96, -H23 - 8, 44, H23 + 6), d, sh(96, 0, 140, 0, g, 0.8));
      form(c, rect(-180, -H23 - 46, 330, 46), d, sh(0, -H23 - 40, 0, -H23, g, 0.7));
    } else {
      form(c, rect(-196, -H23 - 20, 52, H23 + 26), g, sh(-196, 0, -150, 0, l, 0.85), sh(0, 10, 0, -160, d, 0.6));
      form(c, rect(-206, -H23 - 86, 392, 78), g, sh(0, -H23 - 90, 0, -H23 - 20, l, 0.8), sh(200, 0, 40, 0, d, 0.4)); form(c, rect(-206, -H23 - 12, 392, 8), d);
      type(c, text, -10, -H23 - 27, { size: 64, align: 'center', color: '#1d1a22', weight: 700 });
    }
  }), x - 280, F23 - 780);
};
function h623(ctx, t, s) {
  const { x, z, e } = kamera23(t, s);
  ctx.save(); ctx.translate(960, 520); ctx.scale(z, z); ctx.translate(-x, -520);
  ctx.drawImage(welt23(), -1100, -200, 4400, 1500);
  for (let i = 0; i < 3; i++) teil23(ctx, i, false);
  form(ctx, rect(1783, F23 - H23, 374, H23), '#1b1612', orb(1970, F23 - 300, 420, '#c88a3e', 0.85 * (1 - 0.55 * e)));
  const px = weg23(t, s);
  const steht = s2(lin(s.w('evidence') - 0.25, s.w('evidence') + 0.35, t));
  const h = 548;
  const dreht = 1 - s2(lin(s.r('6.23') - 0.5, s.r('6.23') + 0.12, t));
  if (dreht > 0) personT(ctx, px, F23 - 2, h, { ...EINE, t, u: dreht, side: 1, back: 1, l: 0.8, r: 0.8 });
  else {
    wurf(ctx, px, F23, h, [-190, 34], (c) => personS(c, 0, 0, 1000, { look: flatLook('#0a0e15'), hair: 'curl', ph: schritt(px, h), amp: 1 - steht }), 0.4);
    personS(ctx, px, F23 - 2, h, { ...EINE, t, ph: schritt(px, h), amp: 0.95 * (1 - steht), l: 0.35, r: 0.9, shade: 0.6, nod: -0.25 * steht });
  }
  for (let i = 0; i < 3; i++) teil23(ctx, i, true);
  // WAIT ist ein Regalfach: Pfosten vorn, Schild auf dem Holm
  form(ctx, rect(1757, F23 - H23 - 100, 426, 84), '#6d6353', sh(0, F23 - H23 - 104, 0, F23 - H23 - 30, '#b8a077', 0.8)); type(ctx, 'WAIT', 1968, F23 - H23 - 36, { size: 64, align: 'center', color: '#1d1a22', weight: 700 });
  for (const q of [1770, 2170]) form(ctx, rect(q - 13, F23 - H23 - 16, 26, H23 + 16), '#43576a', sh(q - 13, 0, q + 13, 0, '#a5b6bc', 0.55));
  ctx.restore();
  if (e > 0) blass(ctx, 0.55 * e, (c) => form(c, rect(0, 0, W, H), null, sh(W + 100, 0, 1250, 0, '#070a11', 0.8), sh(-100, 0, 500, 0, '#070a11', 0.7)));
}
// 6.22 ⇒ 6.23: durch die mittlere Schachtel hindurch, die Person darin dreht sich um und geht los
const nach623 = wird(null, (ctx, u, A, B, t, s) => {
  const { z } = kamera21(t, s); const { x, z: z3 } = kamera23(t, s);
  const [w, h] = [WAND21.w * z, 0.52 * WAND21.w * z]; const [ax, ay] = [960, 500 + 0.31 * WAND21.w * z - h / 2];
  const [bx, by] = [960 + (weg23(t, s) - x) * z3, 520 + (F23 - 290 - 520) * z3];
  const e = s2(u); const [cx, cy] = [mix(ax, bx, e), mix(ay, by, e)];
  const klein = (0.8 * h) / (590 * z3); // sie ist so groß wie der Mensch in der Schachtel und bleibt immer ganz in der Öffnung
  const kB = Math.exp(mix(Math.log(klein), 0, e)); const kA = kB / klein;
  const voll = Math.max(1, (2 * Math.max(cx, W - cx) + 40) / (w * kA), (2 * Math.max(cy, H - cy) + 40) / (h * kA));
  const g = kA * Math.exp(Math.log(voll) * s2(lin(0.1, 0.78, u)));
  legt(ctx, A, [ax, ay], [cx, cy], kA);
  const loch = rect(cx - (w * g) / 2, cy - (h * g) / 2, w * g, h * g);
  blass(ctx, s2(lin(0, 0.24, u)), (o) => drin(o, loch, (c) => { c.translate(cx, cy); c.scale(kB, kB); c.translate(-bx, -by); h623(c, t, s); }));
  blass(ctx, s2(lin(0, 0.1, u)) * (1 - s2(lin(0.5, 0.78, u))), (c) => strich(c, [...loch, loch[0]], '#ffe0a0', 5 + 5 * u));
}, { lead: 0.5, dur: 1.05, an: 0.03, aus: 0.02, abB: 0.97 });

// ══ 6.24 · die Forscherin geht hinein, zieht eine Karte, darauf steht ein einziger Strich ══
const S24 = stage({ x: -0.5, h: 1.75, d: 5, yh: 400, f: 1500 });
const KARTE24 = [1010, 372, 720];
function h624(ctx, t, s) {
  const { k, d } = FAHRT24(t, s);
  ctx.save(); ctx.translate(700 + d[0], 420); ctx.scale(k, k); ctx.translate(-700, -420);
  standbild(ctx, 's6 624 gang', (c) => {
    form(c, rect(0, 0, W, H), '#0c121a', orb(...S24.pt(0, 1.5, 24), 380, '#8a6a3c', 0.9));
    form(c, [S24.pt(-1.5, 0, -4), S24.pt(1.5, 0, -4), S24.pt(1.5, 0, 40), S24.pt(-1.5, 0, 40)], '#2a2f36', sh(0, 1080, 0, 440, '#a37a46', 0.8), orb(640, 960, 520, '#c79a58', 0.7));
    const random = prng(24);
    for (const side of [-1, 1]) {
      const X = side * 1.5; form(c, [S24.pt(X, 0, -4), S24.pt(X, 0, 40), S24.pt(X, 5, 40), S24.pt(X, 5, -4)], '#0a0f16');
      for (let z = 38; z > -4.2; z -= 0.72) for (let r = 0; r < 6; r++) { if (random() > 0.95) continue; const y = 0.14 + r * 0.72; const h2 = 0.44 + 0.08 * random(); const Q = [S24.pt(X, y, z), S24.pt(X, y, z + 0.62), S24.pt(X, y + h2, z + 0.62), S24.pt(X, y + h2, z)]; if (Math.max(Q[0][0], Q[1][0]) < -20 || Math.min(Q[0][0], Q[1][0]) > W + 20) continue; const li = Math.exp(-(((z - 2.6) / 3.4) ** 2)) + 0.25 * Math.exp(-(((z - 20) / 9) ** 2)); form(c, Q, mixHex6(clamp(0.12 + 0.75 * li)), sh(...Q[2], ...Q[0], '#ffeec4', 0.8 * clamp(li)), sh(0, Q[0][1] + 2, 0, mix(Q[0][1], Q[3][1], 0.5), '#2c2a28', 0.6)); const m = (u, v) => [mix(Q[0][0], Q[1][0], u), mix(mix(Q[0][1], Q[3][1], v), mix(Q[1][1], Q[2][1], v), u)]; if (z < 12) form(c, [m(0.24, 0.26), m(0.76, 0.26), m(0.76, 0.62), m(0.24, 0.62)], rgba('#fbf1d8', 0.3 + 0.7 * clamp(li))); }
      for (let r = 0; r < 7; r++) { const y = 0.1 + r * 0.72; form(c, [S24.pt(X, y - 0.05, -4), S24.pt(X, y - 0.05, 40), S24.pt(X, y + 0.03, 40), S24.pt(X, y + 0.03, -4)], '#3d5062', sh(side * 900 + 960, 0, 960, 0, '#a89468', 0.5)); }
    }
  });
  const u = lin(s.r('6.24') - 0.5, s.r('6.24') + 1.35, t);
  const z = mix(-0.9, 0.7, 1 - (1 - u) ** 1.6); const [px, py] = S24.pt(-0.72, 0, z); const h = 1.74 * S24.k(z);
  const geht = 1 - s2(lin(0.7, 1, u));
  const kopf = [px, py - 0.93 * h];
  const blick = s2(lin(s.w('find') - 0.1, s.w('find') + 0.35, t));
  halo(ctx, px + 180, kopf[1] + 60, 620, '#ffdf9c', 0.6);
  strahl(ctx, [kopf[0] + 20, kopf[1] - 6], 12, [mix(1120, KARTE24[0] + 40, blick), mix(120, 330, blick)], [mix(980, KARTE24[0] + 60, blick), mix(620, 800, blick)], { t, kraft: 0.85, staub: 18, seed: 24, farbe: '#fff0c8' });
  wurf(ctx, px, py, h, [-120, 60], (c) => personF(c, 0, 0, 1000, { look: flatLook('#070a10'), hair: 'bun', back: 1, t }), 0.45);
  personF(ctx, px, py, h, { ...CAMPBELLS, t, back: 1, away: 1 - 0.55 * blick, turn: 0.75 * blick, ph: (z * S24.k(z)) / (0.6 * h), amp: 0.8 * geht, l: 0.25, r: 1, shade: 0.7, arms: 'hold', raise: 0.75 * blick, hold: blick });
  form(ctx, (q) => q.ellipse(kopf[0] + 8, kopf[1] - 0.012 * h, 0.07 * h, 0.014 * h, 0.05, 0, 7), '#2a3442'); // Band der Stirnlampe
  ctx.restore();
  // die Karte zieht sie aus dem Regal, sie liegt am Ende genau im Bildfeld des Clips
  const raus = c3o(lin(s.w('find') - 0.28, s.w('find') + 0.42, t));
  if (raus > 0) {
    const [kx, ky, kw] = KARTE24; const kh = (kw * 9) / 16;
    ctx.save(); ctx.translate(mix(1990, kx + kw / 2, raus), mix(300, ky + kh / 2, raus)); ctx.rotate(0.16 * (1 - raus)); ctx.transform(mix(0.3, 1, raus), 0, 0, 1, 0, 0);
    halo(ctx, 0, 0, 640, '#ffe0a0', 0.45 * raus);
    form(ctx, rect(-kw / 2 + 16, -kh / 2 + 20, kw, kh), 'rgba(4,7,11,.55)');
    ctx.drawImage(art('s6 624 karte', kw, Math.round(kh), (c) => { form(c, rect(0, 0, kw, kh), '#e9dcba', sh(0, 0, kw * 0.7, kh * 0.6, '#fff9e6', 0.9), sh(kw, kh, kw * 0.5, kh * 0.5, '#a08a68', 0.6)); form(c, rect(0, 58, kw, 4), 'rgba(150,84,60,.55)'); for (let y = 108; y < kh - 10; y += 46) form(c, rect(0, y, kw, 3), 'rgba(80,110,130,.4)'); for (const x of [40, kw - 40]) form(c, (q) => q.arc(x, 30, 11, 0, 7), '#1b232d'); }), -kw / 2, -kh / 2, kw, kh);
    const zug = lin(s.w('why') - 0.12, s.w('why') + 0.2, t);
    if (zug > 0) { const line = [[34, -96], [16, -26], [-2, 46], [-30, 128]]; const l2 = spline(line, 12); strich(ctx, l2.slice(0, Math.max(2, Math.ceil(l2.length * zug))), '#2a2230', 15); }
    ctx.drawImage(hand24(), kw / 2 - 40 - 500, kh / 2 - 74 - 420, 1100, 1000); // ihre Hand hält die Karte an der Ecke
    ctx.restore();
  }
}
const hand24 = () => art('s6 624 hand', 1100, 1000, (c) => { const o = { pose: POSE.pinch3, side: 'right', yaw: 176, pitch: 24, roll: -40, look: CAMPBELLS.look, l: 0.85, r: 0.2, top: 0.5, shade: 0.8, sleeve: 30 }; const g = handAt(500, 420, 400, o).grip; hand(c, 1000 - g.x, 840 - g.y, 400, { ...o, elbow: [1000, 1300] }); });
const FAHRT24 = (t, s) => { const u = lin(s.r('6.24') - 1, s.r('6.25') + 0.5, t); return { k: mix(1.02, 1.22, u), d: [0, 0] }; };
// 6.23 ⇒ 6.24: die Kamera fährt durch die dunkle Regalwand in den Gang dahinter
const nach624 = wird(null, (ctx, u, A, B, t, s) => {
  const { x, z } = kamera23(t, s); const p = ([a, b]) => [960 + (a - x) * z, 520 + (b - 520) * z];
  hinein(ctx, u, (c) => legt(c, A, [0, 0], [0, 0]), (c) => legt(c, B, [0, 0], [0, 0]), { von: rect(2183, F23 - 374, 394, 374).map(p), nach: [900, 460, 1500], rand: '#8fa3ae', rein: 0.24, auf: [0.05, 0.82] });
}, { lead: 0.45, dur: 1, an: 0.03 });

// ══ 6.26 · Kym Worthy geht gegen den Sturm aus Formularen an, hinter ihr die Kette ══
const AUGE26 = [1330, 372]; // dort kommt der Sturm her
const KARTON26 = { x: 1247, y: 384, w: 212 }; // die Schachtel auf ihrer Schulter: Mitte unten
const KETTE26 = [ // von hinten nach vorn: x, y (Füße), Höhe, wann sie da sind
  { x: 786, y: 884, h: 600, wer: 2, an: 0.35 }, { x: 440, y: 944, h: 690, wer: 6, an: 0.7 }, { x: 70, y: 1016, h: 800, wer: 9, an: 1.1 },
];
function traegt26(ctx, x, y, h, figur, t, ph, seite, w, etikett) {
  const bob = 0.008 * h * Math.sin(4 * Math.PI * ph);
  personF(ctx, x, y, h, { ...figur, back: 1, t, ph, amp: 0.62, wind: 0.9, lean: 26 * Math.sign(AUGE26[0] - x) * 0.4, arms: 'reach', raise: 0.5, shade: 0.8 });
  const [bx, by] = [x + seite * 0.245 * h, y - 0.805 * h + bob];
  schachtel(ctx, bx, by, w, { etikett, tiefe: 0.16 * Math.sign(960 - x), dach: 0.1, l: 0.35, r: 0.7, ton: ['#cfc0a0', '#fff0cc', '#7d7468', '#3f3a3c'] });
}
function h626(ctx, t, s) {
  standbild(ctx, 's6 626 ort', (c) => {
    flaeche(c, '626 himmel', -40, -40, W + 80, H + 80, (x, y) => 0.1 + 0.95 * fall(x, y, ...AUGE26, 520, 0.85) + 0.22 * fall(x, y, 1200, 560, 1000, 0.5), [[0, '#0d131c'], [0.25, '#263340'], [0.5, '#6d5f4c'], [0.75, '#d19a4c'], [1, '#fff0c0']], { grain: 0.42 });
    // Streifen des Sturms, alle aus demselben Punkt
    const random = prng(26);
    c.save(); c.globalCompositeOperation = 'screen';
    for (let i = 0; i < 70; i++) { const a = random() * 6.283; const [r0, r1] = [150 + 400 * random(), 700 + 900 * random()]; const d = 0.006 + 0.016 * random(); form(c, [[AUGE26[0] + Math.cos(a) * r0, AUGE26[1] + Math.sin(a) * r0 * 0.8], [AUGE26[0] + Math.cos(a - d) * r1, AUGE26[1] + Math.sin(a - d) * r1 * 0.8], [AUGE26[0] + Math.cos(a + d) * r1, AUGE26[1] + Math.sin(a + d) * r1 * 0.8]], null, sh(AUGE26[0] + Math.cos(a) * r0, AUGE26[1] + Math.sin(a) * r0 * 0.8, AUGE26[0] + Math.cos(a) * r1, AUGE26[1] + Math.sin(a) * r1 * 0.8, random() > 0.5 ? '#e7b05c' : '#5f7a8c', 0.22 + 0.2 * random(), 1.2)); }
    c.restore();
    // Boden
    const yb = 640;
    flaeche(c, '626 boden', -40, yb, W + 80, H - yb + 60, (x, y) => 0.1 + 0.95 * fall(x, y, 1300, yb + 10, 760, 0.62) , [[0, '#0f151e'], [0.3, '#2e3338'], [0.6, '#8a6a40'], [1, '#f2cc86']], { grain: 0.5 });
    form(c, rect(-40, yb - 4, W + 80, 8), rgba('#ffe9b4', 0.5), sh(0, 0, 900, 0, '#26313c', 0.9), sh(W, 0, 1700, 0, '#26313c', 0.7));
    for (let k = -7; k < 8; k++) strich(c, [[AUGE26[0] + k * 60, yb + 4], [AUGE26[0] + k * 460, H + 30]], 'rgba(20,20,26,.3)', 3);
    for (const y of [690, 770, 900]) strich(c, [[-20, y], [W + 20, y]], 'rgba(20,20,26,.24)', 3);
    for (let i = 0; i < 26; i++) { const [x, y] = [W * random(), 670 + 380 * random() ** 1.3]; const k = (y - 600) / 330; c.save(); c.translate(x, y); c.transform(1, 0, 0.6 * (random() - 0.5), 0.34, 0, 0); c.rotate(random() * 6); form(c, rect(-34 * k, -44 * k, 68 * k, 88 * k), random() > 0.5 ? '#c9b78f' : '#8f8a7c', sh(-34 * k, -44 * k, 30 * k, 20 * k, '#fff0cc', 0.6)); c.restore(); }
    // Pfeiler rechts mit dem Zettel, der dort klebt
    form(c, rect(1500, -40, 470, 860), '#2a3541', sh(1500, 0, 1600, 0, '#d2a05a', 0.85), sh(W + 40, 0, 1700, 0, SCH.tief, 0.6), sh(0, 840, 0, 560, SCH.tief, 0.5)); form(c, rect(1484, 806, 500, 40), '#1a232d', sh(0, 804, 0, 822, '#a07a48', 0.6));
    for (const y of [150, 420, 690]) form(c, rect(1500, y, 470, 5), 'rgba(7,10,16,.45)');
  });
  papiersturm(ctx, t, AUGE26, { n: 120, tempo: 0.4, tief: [0, 0.6], seed: 5 });
  // sie
  const ph = (t - s.r('6.26')) * 0.62;
  halo(ctx, 1110, 520, 520, '#ffdc96', 0.5);
  wurf(ctx, 1110, 832, 520, [-330, 150], (c) => personF(c, 0, 0, 1000, { look: flatLook('#0a0e15'), hair: 'bob', back: 1, t, ph, amp: 0.6, wind: 0.9 }), 0.5);
  traegt26(ctx, 1110, 832, 560, { ...WHO.worthy, l: 0.55, r: 1 }, t, ph, 1, KARTON26.w, '');
  papiersturm(ctx, t, AUGE26, { n: 64, tempo: 0.4, tief: [0.6, 0.84], seed: 17 });
  // die Kette hinter ihr, einer nach dem anderen
  KETTE26.forEach(({ x, y, h, wer, an }, i) => {
    const u = c3o(lin(s.w('years') - 0.6 + an, s.w('years') + 0.5 + an, t)); if (u <= 0) return;
    const p = ph + 0.21 * i; const xx = x + (x < 960 ? -1 : 1) * 620 * (1 - u); const yy = y + 60 * (1 - u);
    wurf(ctx, xx, yy, h, [(xx - AUGE26[0]) * 0.4, 130], (c) => personF(c, 0, 0, 1000, { look: flatLook('#0a0e15'), hair: 'bob', back: 1, t, ph: p, amp: 0.6 }), 0.45);
    traegt26(ctx, xx, yy, h, { ...crowd(wer), l: x > 1400 ? 1 : 0.15, r: x > 1400 ? 0.1 : 1 }, t, p, x > 1400 ? -1 : 1, 0.38 * h, '');
  });
  papiersturm(ctx, t, AUGE26, { n: 22, tempo: 0.4, tief: [0.8, 1], seed: 41, gross: 1.25 });
  // der Zettel am Pfeiler, seine Ecke flattert. Er liegt vor allen Blättern: ihr Name bleibt frei
  const flap = Math.sin(t * 13) * 10 + Math.sin(t * 7.3) * 6;
  form(ctx, [[1536, 214], [1892, 206], [1896 + flap, 430], [1540, 440]], 'rgba(8,10,16,.5)');
  form(ctx, [[1528, 204], [1884, 196], [1886 + flap * 0.4, 380], [1846 + flap, 432 + flap * 0.5], [1532, 430]], '#ecdfc0', sh(1520, 200, 1800, 380, '#fffaea', 0.85), sh(1890, 440, 1760, 340, '#a08a68', 0.6));
  form(ctx, [[1886 + flap * 0.4, 380], [1846 + flap, 432 + flap * 0.5], [1838, 378]], '#b7a37e');
  for (const [x, y] of [[1522, 192], [1858, 184]]) form(ctx, [[x, y], [x + 46, y + 4], [x + 40, y + 28], [x - 6, y + 24]], 'rgba(214,190,130,.9)');
  ctx.save(); ctx.translate(1552, 296); ctx.rotate(-0.022);
  const wort = s2(lin(s.w('Kym') - 0.15, s.w('Kym') + 0.25, t));
  type(ctx, 'KYM WORTHY', 0, 6, { size: 58, weight: 700, color: '#1d2530', a: wort }); type(ctx, 'PROSECUTOR', 2, 74, { size: 32, font: 'sans', weight: 700, sp: 6, color: '#5a4630', a: wort });
  ctx.restore();
}
/** Clip ⇒ 6.26: das Bild schließt sich genau in das Etikettfeld der Schachtel auf ihrer Schulter */
const ausClip = {
  k: 'fn', lead: 0.12, dur: 0.95,
  fn(ctx, u, clip, after, t, s) {
    after(ctx);
    const q = q4(u);
    const [a, b] = orte('6.26', [[KARTON26.x + 6 - 0.33 * KARTON26.w, KARTON26.y + 30 - 0.36 * KARTON26.w], [KARTON26.x + 6 + 0.33 * KARTON26.w, KARTON26.y + 30 - 0.13 * KARTON26.w]], t, s);
    const w = mix(W, b[0] - a[0], q); const h = mix(H, b[1] - a[1], q);
    const [x, y] = [mix(0, a[0], q), mix(0, a[1], q)];
    ctx.save(); ctx.globalAlpha *= 1 - lin(0.8, 1, u);
    const k = Math.max(w / W, h / H);
    drin(ctx, rect(x, y, w, h), (c) => { c.translate(x + w / 2 - (W * k) / 2, y + h / 2 - (H * k) / 2); c.scale(k, k); clip(c); });
    ctx.restore();
    ctx.save(); ctx.globalAlpha *= Math.sin(Math.PI * clamp(u)); ctx.strokeStyle = '#f3e7c8'; ctx.lineWidth = 4 + 8 * (1 - q); ctx.strokeRect(x, y, w, h); ctx.restore();
  },
};

// ══ 6.27, 6.28 · aus der Schachtel laufen Fäden über die Landkarte und knoten sich ══
const karte27 = ([u, v]) => [500 + 1360 * u, 118 + 1360 * 0.95 * v];
const DET27 = karte27([0.665, 0.215]);
const KNOTEN27 = [[0.08, 0.10], [0.05, 0.31], [0.13, 0.45], [0.27, 0.16], [0.3, 0.38], [0.44, 0.52], [0.47, 0.3], [0.55, 0.13], [0.6, 0.41], [0.76, 0.36], [0.82, 0.53], [0.87, 0.2], [0.93, 0.11], [0.7, 0.3]].map(([u, v], i) => ({ p: karte27([u, v]), i }));
const WEGE27 = KNOTEN27.map(({ p }, i) => { const [x0, y0] = DET27; const [dx, dy] = [p[0] - x0, p[1] - y0]; const b = (i % 2 ? 0.16 : -0.14); return spline([DET27, [x0 + dx * 0.35 - dy * b, y0 + dy * 0.35 + dx * b], [x0 + dx * 0.72 - dy * b * 0.8, y0 + dy * 0.72 + dx * b * 0.8], p], 22); });
const QUER27 = [[0, 3], [1, 2], [2, 4], [3, 6], [4, 5], [5, 8], [6, 7], [8, 9], [9, 10], [11, 12], [9, 13], [11, 9], [1, 3], [7, 11]].map(([a, b], i) => { const [p, q] = [KNOTEN27[a].p, KNOTEN27[b].p]; return { a, b, line: spline([p, [(p[0] + q[0]) / 2 + (i % 2 ? 26 : -22), (p[1] + q[1]) / 2 + (i % 3 ? -26 : 24)], q], 20) }; });
const an27 = (i, t, s) => { const d = Math.hypot(KNOTEN27[i].p[0] - DET27[0], KNOTEN27[i].p[1] - DET27[1]) / 1100; const a = s.r('6.27') + 0.45 + 0.04 * i; return lin(a, a + 1.1 + 1.6 * d, t); };
const zu27 = (i, t, s) => { const o = (i * 5) % 14; const a = s.w('Hundreds') - 0.1 + 0.105 * o; return bk(lin(a, a + 0.24, t), 1.5); };
const welt27 = () => art('s6 627 land', W, H, (c) => {
  flaeche(c, '627 meer', 0, 0, W, H, (x, y) => 0.08 + 0.3 * fall(x, y, ...DET27, 900, 0.7), NACHT_SCHIEFER, { grain: 0.4 });
  const land = USA.map(karte27);
  form(c, land.map(([x, y]) => [x + 8, y + 20]), '#05080d');
  form(c, land, '#30404e', orb(...DET27, 760, '#8f6d3f', 0.75), sh(460, 700, 900, 400, SCH.nacht, 0.6));
  c.save(); c.beginPath(); land.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.clip();
  for (let i = 1; i < 14; i++) strich(c, [karte27([i / 14, 0]), karte27([i / 14 + 0.006, 0.66])], 'rgba(8,12,18,.35)', 3);
  for (let i = 1; i < 7; i++) strich(c, [karte27([0, i * 0.09]), karte27([1, i * 0.09 + 0.004])], 'rgba(8,12,18,.35)', 3);
  c.restore();
  strich(c, [...land, land[0]], 'rgba(190,205,205,.28)', 3);
});
function h627(ctx, t, s) {
  const zieht = lin(s.w('all of it') - 0.1, s.w('boxes') + 0.2, t);
  // Karte und Fäden, am Ende fährt die Kamera an allen Fäden zurück in die eine Stelle
  const e = c3i(zieht) * 0.5 + 0.5 * s2(zieht);
  const g = Math.exp(mix(0, Math.log(7.5), e));
  const ziel = [mix(DET27[0], 960, s2(lin(0, 0.7, zieht))), mix(DET27[1], 560, s2(lin(0, 0.7, zieht)))];
  if (zieht < 1) {
    ctx.save(); ctx.translate(...ziel); ctx.scale(g, g); ctx.translate(-DET27[0], -DET27[1]);
    ctx.drawImage(welt27(), 0, 0);
    const [hx, hy] = DET27; halo(ctx, hx, hy, 300, '#ffd07a', 0.85, { flat: 0.8 });
    WEGE27.forEach((line, i) => lichtfaden(ctx, line, an27(i, t, s), 4.6 / Math.sqrt(g), { helix: 420, t, seed: i }));
    QUER27.forEach(({ a, b, line }, i) => { const u = lin(0, 1, (t - s.w('suspected') - 0.05 * i) / 0.8) * (an27(a, t, s) >= 1 && an27(b, t, s) >= 1 ? 1 : 0); lichtfaden(ctx, line, s2(u), 3.4 / Math.sqrt(g), { farbe: ['#6d7f8a', '#e9c98d'] }); });
    KNOTEN27.forEach(({ p: [x, y], i }) => {
      const da = bk(lin(0.96, 1, an27(i, t, s)), 1.4); if (da <= 0) return;
      const welle = Math.exp(-(((t - s.w('country') - 0.05 - (x - 560) / 2600) / 0.22) ** 2));
      halo(ctx, x, y, 90 + 90 * welle, '#ffd98e', 0.5 * da + 0.45 * welle);
      const zu = zu27(i, t, s);
      form(ctx, (c) => c.arc(x, y, 15 * da, 0, 7), '#d99a3c', sh(x - 12, y - 12, x + 8, y + 8, '#fff2c4', 0.9)); strich(ctx, [[x - 9, y + 5], [x, y - 7], [x + 9, y + 4]], '#6b3f18', 3.5);
      if (zu > 0) riegel(ctx, x, y, 62 * clamp(zu * 2), zu);
    });
    ctx.restore();
  }
  // links die Zahl
  const raus = s2(lin(0, 0.35, zieht));
  if (raus < 1) blass(ctx, 1 - raus, (c) => {
    form(c, rect(-20, -20, 700, H + 40), null, sh(-20, 0, 640, 0, '#080c13', 0.92, 1.4));
    words(c, t, [{ w: '800+', t: s.w('eight') + 0.05 }], 96, 470, { size: 214, color: '#ffe2a0' });
    words(c, t, [{ w: 'SUSPECTED', t: s.w('suspected') }], 104, 556, { size: 58, font: 'sans', weight: 800, sp: 4 });
    words(c, t, [{ w: 'SERIAL', t: s.w('serial') }, { w: 'RAPISTS', t: s.w('rapists') }], 104, 626, { size: 46, font: 'sans', weight: 700, sp: 3, color: '#c9d6da' });
  });
  // das eine Regal, an dem alle Fäden enden
  const da = s2(lin(0.5, 0.66, zieht));
  if (da > 0) { const k = mix(0.42, 1, c3o(lin(0.45, 1.15, zieht))) * (1 + 0.025 * lin(s.w('boxes'), s.r('6.29') + 1, t)); blass(ctx, da, (c) => { c.save(); c.translate(960, 560); c.scale(k, k); c.translate(-960, -560); regal28(c, t, zieht); c.restore(); }); }
}
const FACH28 = { x: 250, y: 206, w: 355, h: 300, cols: 4, rows: 2 };
const REGAL28 = () => art('s6 628 regal', 2600, 1500, (c) => {
  c.translate(340, 210);
  flaeche(c, '628 grund', -340, -210, 2600, 1500, (x, y) => 0.1 + 0.32 * fall(x, y, 960, 480, 760), NACHT_OCKER, { grain: 0.42 });
  form(c, rect(-340, 848, 2600, 460), '#20262d', sh(0, 846, 0, 1000, '#8a6a42', 0.6));
  const { x, y, w, h, cols, rows } = FACH28;
  form(c, rect(x - 26, y - 80, cols * w + 52, rows * h + 130), '#0f161f');
  for (let r = 0; r < rows; r++) for (let k = 0; k < cols; k++) form(c, rect(x + k * w + 8, y + r * h, w - 16, h - 22), '#16202b', orb(x + (k + 0.5) * w, y + r * h + 120, 240, '#7a5428', 0.8));
  for (let r = 0; r < rows; r++) { const yy = y + (r + 1) * h - 22; form(c, rect(x - 26, yy, cols * w + 52, 24), '#4d6172', sh(0, yy - 2, 0, yy + 14, '#dcc089', 0.7)); form(c, rect(x, yy + 24, cols * w, 26), null, sh(0, yy + 24, 0, yy + 50, '#04070b', 0.8)); }
  for (let k = 0; k <= cols; k++) { const xx = x + k * w; form(c, rect(xx - 13, y - 84, 26, rows * h + 120), '#43576a', sh(xx - 13, 0, xx + 13, 0, '#a5b6bc', 0.6)); }
  form(c, rect(x - 26, y - 84, cols * w + 52, 70), '#3d5062', sh(0, y - 86, 0, y - 40, '#c9b48a', 0.6)); type(c, 'POLICE STORAGE', 960, y - 34, { size: 44, font: 'sans', weight: 800, sp: 10, align: 'center', color: '#f3e2b8' });
  form(c, rect(x - 60, y + rows * h + 30, cols * w + 120, 20), null, sh(0, y + rows * h + 30, 0, y + rows * h + 52, '#04070b', 0.8));
}, 1);
function regal28(ctx, t, u) {
  ctx.drawImage(REGAL28(), -340, -210, 2600, 1500);
  const { x, y, w, h } = FACH28;
  for (let i = 0; i < 8; i++) {
    const [k, r] = [i % 4, Math.floor(i / 4)]; const [bx, by] = [x + (k + 0.5) * w, y + (r + 1) * h - 24];
    schachtel(ctx, bx, by, 262, { auf: 0.75, glimm: 0.95, etikett: '', tiefe: (1.5 - k) * 0.12, dach: 0.16, t, ton: ['#d9ccb0', '#fff2d6', '#8c8272', '#51464a'] });
    for (let q = 0; q < 2; q++) { const a = [bx + (q ? 44 : -40), by - 160]; const aus = [960 + (bx - 960) * 3.4 + (q ? 120 : -120), r ? 1500 : -560]; const m = [mix(a[0], aus[0], 0.4), a[1] - 90 + (r ? 30 : -30)]; void u; lichtfaden(ctx, spline([a, [a[0] + (q ? 14 : -14), a[1] - 70], m, aus], 26), 1, 6, { helix: 700, t, seed: i * 3 + q }); }
  }
}
// 6.26 ⇒ 6.27: ihre Schachtel fällt auf die Karte und wird die eine Stelle, von der alle Fäden ausgehen
const nach627 = wird(null, (ctx, u, A, B, t, s) => {
  const [bx, by] = ort('6.26', [KARTON26.x, KARTON26.y + 20], t, s);
  const q = q4(u);
  const f = c3i(lin(0, 0.62, u));
  legt(ctx, A, [bx, by], [mix(bx, DET27[0], q), mix(by, DET27[1], q)], 1 + 1.3 * q);
  const y0 = mix(H + 160, -200, q4(lin(0.08, 0.86, u))); // die Karte schiebt sich als Blatt von unten herauf, niemand scheint durch
  if (y0 < H + 150) {
    form(ctx, [[-20, y0 - 60], [W + 20, y0 - 150], [W + 20, y0 - 10], [-20, y0 + 80]], null, sh(960, y0 + 40, 960, y0 - 100, '#04070b', 0.7));
    drin(ctx, [[-20, y0 + 70], [W + 20, y0 - 20], [W + 20, H + 20], [-20, H + 20]], (c) => legt(c, B, DET27, DET27, mix(1.25, 1, c3o(lin(0.08, 1, u)))));
    strich(ctx, [[-20, y0 + 70], [W + 20, y0 - 20]], '#e0b46e', 7);
  }
  // die Schachtel fliegt
  const auf = lin(0.5, 0.7, u); const klein = 1 - s2(lin(0.72, 0.98, u));
  if (klein > 0) { ctx.save(); ctx.translate(mix(bx, DET27[0], q), mix(by, DET27[1] + 30, f) - 170 * Math.sin(Math.PI * clamp(u / 0.62))); ctx.rotate(0.5 * Math.sin(Math.PI * clamp(u / 0.62))); schachtel(ctx, 0, 0, mix(KARTON26.w, 150, q) * (0.3 + 0.7 * klein), { etikett: '', tiefe: 0.16, dach: 0.1 + 0.4 * q, auf, glimm: auf, t, ton: ['#cfc0a0', '#fff0cc', '#7d7468', '#3f3a3c'] }); ctx.restore(); }
}, { lead: 0.42, dur: 1.05, an: 0.03, aus: 0.05 });

// ══ 6.29, 6.30 · drei von vier Fächern sind leer, dahinter liegt eine Straße mit zugezogenen Vorhängen ══
const R29 = { x: 130, y: 236, w: 415, h: 520, n: 4, holm: 96 }; // vier Fächer, das zweite von links ist belegt
const VOLL29 = 0;
const strasse29 = () => art('s6 629 strasse', 2700, 1500, (c) => {
  c.translate(390, 210);
  flaeche(c, '629 himmel', -390, -210, 2700, 1000, (x, y) => 0.16 + 0.5 * (y / 700) ** 2 + 0.2 * fall(x, y, 1500, 600, 700), [[0, SCH.nacht], [0.4, '#2c3e52'], [0.7, '#54697a'], [1, '#a88e66']], { grain: 0.4 });
  const random = prng(29);
  const TON = [['#54687a', '#a3b7bf', '#25323f'], ['#8a6a48', '#dcb377', '#40301f'], ['#5f5a62', '#a9a09a', '#2b2930'], ['#6f5a40', '#c9a56c', '#372a1d'], ['#47596a', '#8fa6b1', '#1f2a36']];
  for (let k = 0; k < 9; k++) {
    const [x, w] = [-370 + k * 296, 296]; const top = 150 + 60 * (k % 3) - 30 * (k % 2); const [g, l, d] = TON[k % 5];
    form(c, rect(x, top, w, 720 - top), g, sh(x + w, top, x, 720, l, 0.5), sh(0, 740, 0, 480, d, 0.7));
    form(c, rect(x - 6, top - 22, w + 12, 24), d, sh(0, top - 24, 0, top - 6, l, 0.7));
    for (const px of [x + 34, x + 168]) for (const py of [top + 46, top + 236]) {
      if (py > 520) continue; const [fw, fh] = [94, 140];
      form(c, rect(px - 9, py - 9, fw + 18, fh + 18), d, sh(px, py - 10, px, py + 30, l, 0.5)); form(c, rect(px, py, fw, fh), '#171c26');
      const an = random() > 0.55; for (const side of [0, 1]) { form(c, rect(px + side * (fw / 2), py, fw / 2 + (side ? 0 : 1), fh), an ? '#b9853f' : '#5a6673', orb(px + fw / 2, py + 70, 90, an ? '#ffdc92' : '#8c9aa5', 0.7)); for (let f = 0; f < 4; f++) box(c, px + side * (fw / 2) + 6 + f * 12, py, 4, fh, an ? 'rgba(90,50,20,.5)' : 'rgba(20,28,38,.5)'); }
      form(c, rect(px - 12, py + fh + 6, fw + 24, 12), l);
    }
    if (k % 2 === 0) { form(c, rect(x + 108, 566, 84, 156), d); form(c, rect(x + 116, 574, 68, 148), '#6a4a30', sh(x + 116, 574, x + 170, 700, '#c08a55', 0.6)); }
  }
  flaeche(c, '629 weg', -390, 716, 2700, 600, (x, y) => 0.2 + 0.55 * fall(x, y, 1060, 800, 640, 0.4), [[0, '#131a23'], [0.4, '#37424c'], [0.75, '#8d7a5c'], [1, '#dcb676']], { grain: 0.45 });
  form(c, rect(-390, 876, 2700, 16), '#0f151d', sh(0, 874, 0, 888, '#8f8a78', 0.6)); for (let x = -380; x < 2300; x += 150) strich(c, [[x, 720], [x - 40, 876]], 'rgba(10,14,20,.4)', 3);
  form(c, rect(-390, 712, 2700, 8), 'rgba(10,14,20,.5)');
  laterne(c, 1480, 742, 560, { an: 1, nach: -1, kegel: 0.5, teich: 0.7, flach: 0.24, ton: ['#1d2732', '#6f8794', '#0c1219'] });
}, 0.9);
const regal29 = () => art('s6 629 regal', 2400, 1400, (c) => { // Vorderseite mit offenen Fächern
  c.translate(240, 160);
  const { x, y, w, h, n, holm } = R29;
  const loch = (q) => { q.beginPath(); q.rect(-240, -160, 2400, 1400); for (let k = 0; k < n; k++) q.rect(x + k * w + 16, y, w - 32, h); };
  c.save(); loch(c); c.clip('evenodd');
  form(c, rect(-240, -160, 2400, 1400), '#1f2b37', orb(960, 420, 1100, '#5b6d79', 0.7), sh(0, 1300, 0, 800, SCH.tief, 0.8));
  for (const yy of [y - holm, y + h]) form(c, rect(-240, yy, 2400, holm), '#3b4e5f', sh(0, yy - 4, 0, yy + 50, '#d3b886', 0.65), sh(0, yy + holm, 0, yy + holm - 30, SCH.tief, 0.7));
  for (let k = -1; k <= n + 1; k++) { const px = x + k * w; form(c, rect(px - 30, -160, 60, 1400), '#43576a', sh(px - 30, 0, px + 20, 0, '#b3c0c2', 0.6), sh(px + 32, 0, px + 8, 0, SCH.tief, 0.7)); for (let yy = -120; yy < 1200; yy += 92) form(c, (q) => q.roundRect(px - 7, yy, 14, 40, 7), '#060a10'); }
  for (const side of [-1, n]) form(c, rect(x + side * w + 30, y, w - 60, h), '#0c121a');
  c.restore();
  for (let k = 0; k < n; k++) { // Laibung der Fächer
    const [a, b] = [x + k * w + 16, x + (k + 1) * w - 16];
    form(c, [[a, y], [a + 30, y + 24], [a + 30, y + h - 34], [a, y + h]], '#2a3846', sh(a, 0, a + 32, 0, '#0a0f16', 0.7)); form(c, [[b, y], [b - 30, y + 24], [b - 30, y + h - 34], [b, y + h]], '#53687a', sh(b - 30, 0, b, 0, '#c9b68e', 0.6));
    form(c, [[a, y], [b, y], [b - 30, y + 24], [a + 30, y + 24]], '#0c121a'); form(c, [[a, y + h], [b, y + h], [b - 30, y + h - 34], [a + 30, y + h - 34]], '#7f7a68', sh(0, y + h - 36, 0, y + h, '#e6c88f', 0.6));
  }
}, 1);
/** Durch: Kamera fährt durch das dritte Fach hinaus auf die Straße (6.30) */
const durch29 = (t, s) => { const u = lin(s.r('6.30') - 0.35, s.r('6.30') + 0.95, t); return q4(u); };
const FRAU30 = { x: 1128, y: 812, h: 470 };
function h629(ctx, t, s) {
  const u = durch29(t, s); const zu = 1 - s2(lin(s.r('6.29') - 0.4, s.r('6.29') + 0.6, t));
  const seit = mix(-110, 110, lin(s.r('6.29') - 0.6, s.r('6.30') + 0.4, t));
  const M = [R29.x + 2.5 * R29.w, R29.y + 300];
  const kS = mix(1.0, 1.34, u) * (1 + 0.09 * lin(s.r('6.30'), s.r('6.31') + 0.6, t)); const kR = Math.exp(mix(0, Math.log(7.6), u));
  const F = [mix(960, M[0], u), 560];
  ctx.save(); ctx.translate(F[0] - seit * 0.35 * (1 - u) + (900 - M[0]) * u, 560); ctx.scale(kS, kS); ctx.translate(-F[0], -560);
  ctx.drawImage(strasse29(), -390, -210, 2700, 1500);
  frau30(ctx, t, s);
  ctx.restore();
  if (u < 0.98) {
    ctx.save(); ctx.translate(mix(960, M[0], u) + seit * (1 - u) + (900 - M[0]) * u, mix(560, 560, u)); ctx.scale(kR, kR); ctx.translate(-mix(960, M[0], u), -mix(560, M[1], u));
    const { x, y, w, h, holm } = R29;
    if (traeger !== 'karton') { form(ctx, rect(x + VOLL29 * w + 46, y + 24, w - 92, h - 58), '#141b24', orb(x + 0.5 * w, y + h - 160, 260, '#6d4d28', 0.7)); schachtel(ctx, x + (VOLL29 + 0.5) * w, y + h - 16, 296, { etikett: '', tiefe: 0.14, dach: 0.14, glimm: 0.5, t, ton: ['#d9ccb0', '#fff2d6', '#8c8272', '#51464a'] }); }
    ctx.drawImage(regal29(), -240, -160, 2400, 1400);
    words(ctx, t, [{ w: '3 IN 4', t: s.w('three') + 0.1 }], x + 1.12 * w, y - 14, { size: 88, color: '#ffe2a0' });
    words(ctx, t, [{ w: 'NEVER REPORTED', t: s.w('nobody reports') }], x + 1.98 * w, y - 14, { size: 88, color: '#fff3d4' });
    ctx.restore();
  }
  // draußen steht das Regal noch links vorn im Bild, sie sieht hin
  const da = s2(lin(0.72, 1, u)); void zu;
  if (da > 0) { ctx.save(); ctx.translate(-560 * (1 - da) - 14 * lin(s.r('6.30'), s.r('6.31'), t), 0); ctx.drawImage(art('s6 630 regal', 620, H + 40, (c) => { c.translate(0, 20); form(c, rect(0, -20, 420, H + 40), '#0e151e'); for (const [y, i] of [[330, 0], [690, 1], [1050, 2]]) { schachtel(c, 176, y, 366, { etikett: '', tiefe: 0.18, dach: 0.1, l: 0.05, r: 1, ton: ['#8f8672', '#f0d8a4', '#5a5449', '#2c2a2c'] }); form(c, rect(-10, y, 440, 28), '#2f3f4e', sh(430, 0, 200, 0, '#d9b578', 0.7)); form(c, rect(-10, y + 28, 440, 30), null, sh(0, y + 28, 0, y + 58, '#04070b', 0.8)); } form(c, rect(392, -20, 60, H + 40), '#33465a', sh(454, 0, 412, 0, '#ecc88a', 0.85), sh(392, 0, 420, 0, SCH.tief, 0.6)); for (let y = 0; y < H; y += 92) form(c, (q) => q.roundRect(415, y, 14, 40, 7), '#060a10'); }), 0, -20); ctx.restore(); }
}
/** Sie steht mit dem Kuvert unter der Laterne, sieht das Regal und steckt das Kuvert wieder ein */
function frau30(ctx, t, s) {
  const { x, y, h } = FRAU30;
  const sieht = s2(lin(s.w('report') - 0.1, s.w('report') + 0.4, t));
  const weg = s2(lin(s.w('say') - 0.25, s.w('say') + 0.45, t));
  halo(ctx, x - 20, y - 0.4 * h, 420, '#ffd894', 0.3);
  wurf(ctx, x, y, h, [-120, 40], (c) => personF(c, 0, 0, 1000, { look: flatLook('#0a0e15'), hair: 'bob', t }), 0.45);
  personF(ctx, x, y, h, { ...ZOEGERT, t, turn: mix(0.55, -0.35, sieht), nod: mix(-0.5, 0, sieht) - 0.3 * weg, l: 0.3, r: 1, shade: 0.65, arms: weg > 0.02 ? 'carry' : 'carry', hold: 1, loadW: 190, load: (c, lx, ly) => { if (weg < 1) { c.save(); if (weg > 0) { c.beginPath(); c.rect(lx - 200, ly - 260, 400, 260 + 90 * (1 - weg)); c.clip(); } kuvert(c, lx - 4 + 20 * weg, ly + 26 + 130 * weg, 240 * (1 - 0.15 * weg), { flach: 0.95, rot: -0.06 }); c.restore(); } } });
}
const ZOEGERT = { look: dress(['#7a5a72', '#ffdfb0', '#3a2838'], 'tan', { hair: '#2a1a1e', jaw: 0.92 }), hair: 'bob' };
// 6.28 ⇒ 6.29: das Regal bleibt, die offenen Schachteln fahren nach links, die Fächer sind leer
const nach629 = wird(null, (ctx, u, A, B) => {
  const q = q4(u); const x = mix(W + 62, -62, q);
  drin(ctx, rect(-10, -10, x + 12, H + 20), (c) => legt(c, A, [960, 540], [960 - W * q * 0.92, 540]));
  drin(ctx, rect(x, -10, W + 20, H + 20), (c) => legt(c, B, [960, 540], [960 + W * (1 - q), 540]));
  form(ctx, rect(x - 46, -10, 92, H + 20), '#43576a', sh(x - 46, 0, x + 30, 0, '#b3c0c2', 0.7), sh(x + 48, 0, x + 10, 0, SCH.tief, 0.7));
  for (let y = 20; y < H; y += 120) form(ctx, (c) => c.roundRect(x - 10, y, 20, 56, 10), '#060a10');
}, { lead: 0.45, dur: 1.05, an: 0.02, aus: 0.02 });

// ══ 6.31 · dieselbe Nummernschild-Kamera, jetzt von innen: ein Suchfeld und eine Hand mit Uniformärmel ══
const SCHILD31 = 'KVR 4172';
const CY = { tief: '#04141f', nacht: '#07202e', grund: '#0c3a4c', hell: '#2f9dbd', licht: '#8fe6ff' };
const MON31 = { x: 190, y: 96, w: 1200, h: 672 };
/** Die Kreuzung von oben, so wie die Kamera sie sieht: fertiges Bild, 1200 × 672 */
const kreuzung31 = () => art('s6 631 kreuzung', 1200, 672, (c) => {
  form(c, rect(0, 0, 1200, 672), CY.nacht, orb(620, 330, 720, '#14566c', 0.8));
  const random = prng(31);
  form(c, rect(0, 236, 1200, 196), '#0a2b3a', sh(0, 236, 0, 432, '#1d6a80', 0.35)); form(c, rect(520, 0, 200, 672), '#0a2b3a', sh(520, 0, 720, 0, '#1d6a80', 0.35));
  for (let x = 20; x < 1200; x += 74) if (x < 470 || x > 760) box(c, x, 331, 40, 6, 'rgba(143,230,255,.4)'); for (let y = 10; y < 672; y += 74) if (y < 200 || y > 470) box(c, 617, y, 6, 40, 'rgba(143,230,255,.4)');
  for (let i = 0; i < 9; i++) { box(c, 484, 246 + i * 20, 28, 11, 'rgba(190,240,255,.5)'); box(c, 728, 246 + i * 20, 28, 11, 'rgba(190,240,255,.5)'); box(c, 530 + i * 20, 200, 11, 28, 'rgba(190,240,255,.5)'); box(c, 530 + i * 20, 440, 11, 28, 'rgba(190,240,255,.5)'); }
  for (const [x, y, w, h] of [[20, 14, 210, 180], [254, 20, 200, 170], [760, 16, 180, 176], [964, 10, 220, 190], [16, 470, 240, 190], [282, 476, 176, 180], [770, 478, 210, 180], [1004, 474, 180, 186]]) { form(c, rect(x + 10, y + 12, w, h), '#041019'); form(c, rect(x, y, w, h), '#0f4356', sh(x, y, x + w, y + h, '#3aa4c0', 0.4)); form(c, rect(x + 12, y + 12, w - 24, h - 24), '#0b3444', sh(x + w, y + h, x, y, '#1c6d84', 0.4)); for (let k = 0; k < 3; k++) form(c, rect(x + 30 + (w - 90) * random(), y + 26 + (h - 80) * random(), 30, 24), '#2b86a0'); }
}, 1.1);
function h631(ctx, t, s) {
  standbild(ctx, 's6 631 raum', (c) => {
    flaeche(c, '631', -40, -40, W + 80, H + 80, (x, y) => 0.06 + 0.5 * fall(x, y, 1740, 220, 520) + 0.34 * fall(x, y, 1500, 1000, 700, 0.6), NACHT_OCKER, { grain: 0.42 });
    form(c, rect(-40, 850, W + 80, 260), '#2a2420', sh(0, 846, 0, 940, '#8b663a', 0.8), sh(0, 0, 900, 0, '#10141b', 0.7)); form(c, rect(-40, 846, W + 80, 8), '#d0a262');
    // Schreibtischlampe rechts oben
    strich(c, [[1840, 850], [1880, 420], [1748, 190]], '#141b24', 20); strich(c, [[1834, 850], [1874, 420], [1744, 194]], '#6e7f89', 5);
    form(c, [[1690, 130], [1800, 160], [1770, 300], [1590, 250]], '#33485a', sh(1600, 240, 1780, 170, '#c9d6da', 0.6)); form(c, [[1590, 250], [1770, 300], [1762, 318], [1586, 270]], '#fff2c4');
    // der Bildschirm
    const { x, y, w, h } = MON31;
    form(c, rect(x + w / 2 - 90, y + h, 180, 110), '#121922', sh(x + w / 2 + 90, 0, x + w / 2, 0, '#5b6d79', 0.5)); form(c, [[x + w / 2 - 210, 872], [x + w / 2 + 210, 872], [x + w / 2 + 170, 846], [x + w / 2 - 170, 846]], '#1b242f', sh(0, 846, 0, 872, '#7e8f99', 0.5));
    form(c, (q) => q.roundRect(x - 34, y - 34, w + 68, h + 72, 26), '#19222d', sh(x + w + 40, 0, x + w - 120, 0, '#b8935c', 0.6), sh(0, y - 40, 0, y + 30, '#5d707e', 0.5));
  });
  const { x, y, w, h } = MON31;
  halo(ctx, x + w / 2, y + h / 2, 1100, '#2aa3c4', 0.3, { flat: 0.7 });
  drin(ctx, rect(x, y, w, h), (c) => {
    c.save(); c.translate(x, y); c.drawImage(kreuzung31(), 0, 0, w, h);
    // Autos fahren, das Kästchen springt von Schild zu Schild
    const autos = [[-160 + ((t * 170) % 1540), 384, 0, 1], [1360 - ((t * 140 + 300) % 1560), 288, 180, 2], [574, -140 + ((t * 120 + 420) % 960), 90, 3]];
    autos.forEach(([ax, ay, a]) => autoOben(c, ax, ay, 128, a, { lack: ['#2b7f98', '#b7f0ff', '#0c3445'], lampen: 0.7 }));
    const n = Math.floor(t * 1.4) % 3; const [ax, ay] = autos[n]; const an = (t * 1.4) % 1;
    c.strokeStyle = rgba(CY.licht, 0.5 + 0.5 * (1 - an)); c.lineWidth = 4; const g = mix(110, 84, c3o(clamp(an * 3))); c.strokeRect(ax - g, ay - g * 0.62, 2 * g, 1.24 * g);
    form(c, rect(0, 0, w, h), null, sh(0, h, 0, h * 0.55, '#03101a', 0.85));
    c.restore();
  });
  // das Suchfeld
  const fx = x + 96; const fy = y + 470; const fw = 1010; const auf = c3o(lin(s.r('6.31') + 0.4, s.r('6.31') + 1, t));
  blass(ctx, auf, (c) => {
    form(c, (q) => q.roundRect(fx, fy + 24 * (1 - auf), fw, 136, 18), '#04131d', sh(fx, fy, fx + 500, fy + 160, '#0f4b60', 0.6)); c.strokeStyle = CY.licht; c.lineWidth = 5; c.beginPath(); c.roundRect(fx, fy + 24 * (1 - auf), fw, 136, 18); c.stroke();
    type(c, 'SEARCH PLATE', fx + 6, fy - 24, { size: 32, font: 'sans', weight: 700, sp: 6, color: CY.licht });
    form(c, (q) => q.arc(fx + 74, fy + 62, 27, 0, 7), null); c.strokeStyle = CY.licht; c.lineWidth = 8; c.beginPath(); c.arc(fx + 70, fy + 60, 24, 0, 7); c.moveTo(fx + 88, fy + 80); c.lineTo(fx + 108, fy + 102); c.stroke();
  });
  const [ta, te] = [s.w('police officers') - 0.1, s.w('cameras') - 0.1];
  const zahl = Math.floor(8.99 * lin(ta, te, t)); const text = SCHILD31.slice(0, zahl);
  if (text) type(ctx, text, fx + 150, fy + 100, { size: 92, font: 'sans', weight: 700, sp: 12, color: '#eafcff' });
  if (auf > 0.9 && (t * 1.8) % 1 < 0.6) { const wd = text ? widthOf(ctx, text, { size: 92, font: 'sans', weight: 700, sp: 12 }) : 0; box(ctx, fx + 156 + wd, fy + 26, 7, 86, CY.licht); }
  // Tastatur und Hand
  ctx.drawImage(art('s6 631 tasten', 760, 190, (c) => { form(c, [[60, 20], [700, 20], [750, 170], [10, 170]], '#1a222c', sh(740, 0, 400, 0, '#b38c54', 0.55), sh(0, 20, 0, 60, '#4aa9c4', 0.4)); for (let r = 0; r < 4; r++) for (let k = 0; k < 13; k++) { const y0 = 32 + r * 33; const b = 60 - (y0 - 20) * 0.33 + 14; const q = (700 - 60 + (y0 - 20) * 0.66 - 28) / 13; form(c, (z) => z.roundRect(b + k * q, y0, q - 6, 26, 5), '#36424e', sh(0, y0, 0, y0 + 22, '#8fb6c2', 0.5)); } }), 760, 856, 760, 190);
  const tipp = t > ta && t < te ? Math.max(0, Math.sin(((t - ta) / (te - ta)) * 9 * 6.283)) : 0;
  const weit = 40 * Math.sin(Math.floor(t * 8) * 2.4) * lin(ta, ta + 0.2, t);
  const O = { pose: { ...POSE.press, index: [1, 20 + 16 * tipp, 14, 6] }, side: 'right', yaw: 188, pitch: -52, roll: -38, look: UNIFORM, l: 0.5, r: 1, top: 0.6, shade: 0.85, elbow: [2050, 1250], sleeve: 34 };
  hand(ctx, 1360 + weit * 0.5, 846 + 14 * tipp, 420, O);
}
// 6.30 ⇒ 6.31: durch den Spalt eines Vorhangs, dahinter glimmt ein Punkt Cyan
const nach631 = wird(null, (ctx, u, A, B) => {
  const V = [1396, 326]; // Fenster hinter ihr
  const loch = rect(V[0] - 9, V[1] - 62, 18, 124);
  if (u < 0.3) halo(ctx, 0, 0, 1, '#000', 0);
  hinein(ctx, u, (c) => { legt(c, A, [0, 0], [0, 0]); halo(c, V[0], V[1], 90, CY.licht, s2(lin(0, 0.2, u))); }, (c) => legt(c, B, [0, 0], [0, 0]), { von: loch, nach: [790, 430, 150], rand: CY.licht, rein: 0.14, auf: [0.04, 0.8] });
}, { lead: 0.5, dur: 1.1, an: 0.03 });

// ══ 6.32 · der Faden hängt an der Stoßstange und läuft zum selben Ärmel zurück ══
const GASSE = { x: [118, 560, 1002, 1444, 1886], y: [176, 540, 904], b: 112 };
const FAHRT32 = [[1640, 904], [1444, 904], [1444, 540], [1002, 540], [1002, 904], [560, 904], [560, 540], [118, 540], [118, 176], [560, 176], [1002, 176]];
const weg32 = memo('s6 weg32', () => { // Ecken abgerundet, dann gleichmäßig verteilt
  const line = [FAHRT32[0]]; const R = 54;
  for (let i = 1; i < FAHRT32.length - 1; i++) { const [a, b, c] = [FAHRT32[i - 1], FAHRT32[i], FAHRT32[i + 1]]; const v = (p, q) => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / l, (q[1] - p[1]) / l]; }; const [d1, d2] = [v(b, a), v(b, c)]; const [p, q] = [[b[0] + d1[0] * R, b[1] + d1[1] * R], [b[0] + d2[0] * R, b[1] + d2[1] * R]]; for (let k = 0; k <= 8; k++) { const w = k / 8; line.push([(1 - w) ** 2 * p[0] + 2 * w * (1 - w) * b[0] + w * w * q[0], (1 - w) ** 2 * p[1] + 2 * w * (1 - w) * b[1] + w * w * q[1]]); } }
  line.push(FAHRT32.at(-1));
  const out = []; for (let i = 1; i < line.length; i++) { const [a, b] = [line[i - 1], line[i]]; const l = Math.hypot(b[0] - a[0], b[1] - a[1]); const n = Math.max(1, Math.round(l / 6)); for (let k = 0; k < n; k++) out.push([mix(a[0], b[0], k / n), mix(a[1], b[1], k / n)]); } out.push(line.at(-1)); return out;
});
const wo32 = (t, s) => lin(s.r('6.32') - 0.4, s.r('6.33') + 1.0, t) ** 0.92 * 0.93 + 0.05;
const stadt32 = () => art('s6 632 stadt', 2200, 1360, (c) => {
  c.translate(140, 140);
  form(c, rect(-140, -140, 2200, 1360), '#131b26', orb(1444, 760, 900, '#2f3d49', 0.8));
  const random = prng(32);
  const xs = [-324, ...GASSE.x, 2328]; const ys = [-188, ...GASSE.y, 1268];
  for (let i = 0; i < xs.length - 1; i++) for (let k = 0; k < ys.length - 1; k++) {
    const [x, y, w, h] = [xs[i] + GASSE.b / 2 + 18, ys[k] + GASSE.b / 2 + 18, xs[i + 1] - xs[i] - GASSE.b - 36, ys[k + 1] - ys[k] - GASSE.b - 36];
    form(c, (q) => q.roundRect(x - 18, y - 18, w + 36, h + 36, 18), '#2b3743', sh(x + w, y + h, x, y, '#5d6b74', 0.35));
    form(c, rect(x, y, w, h), '#18211f', orb(x + w * 0.5, y + h * 0.5, 180, '#33402c', 0.6));
    const cols = 3; const rows = 2;
    for (let a = 0; a < cols; a++) for (let b = 0; b < rows; b++) {
      const [px, py, pw, ph] = [x + 6 + (a * w) / cols, y + 6 + (b * h) / rows, w / cols - 14, h / rows - 16];
      if (random() > 0.9) { for (let q = 0; q < 4; q++) { const [bx, by, r] = [px + pw * random(), py + ph * random(), 18 + 16 * random()]; form(c, (z) => z.arc(bx + 6, by + 8, r, 0, 7), '#0a0f12'); form(c, (z) => z.arc(bx, by, r, 0, 7), '#3b4a30', sh(bx + r, by + r, bx - r, by - r, '#8b8a4a', 0.5)); } continue; }
      const [g, l] = [['#46576a', '#93a9b5'], ['#6d5236', '#d0a263'], ['#59524f', '#a89d90'], ['#3b4b5c', '#7e96a4']][Math.floor(random() * 4)];
      form(c, rect(px + 9, py + 11, pw, ph), '#080c12'); form(c, rect(px, py, pw, ph), g, sh(px + pw, py + ph, px, py, l, 0.55));
      form(c, [[px, py], [px + pw, py], [px + pw * 0.78, py + ph / 2], [px + pw * 0.22, py + ph / 2]], rgba('#0a0f16', 0.3)); strich(c, [[px + pw * 0.22, py + ph / 2], [px + pw * 0.78, py + ph / 2]], rgba(l, 0.7), 4);
      if (random() > 0.62) { form(c, rect(px + pw * 0.4, b ? py + ph + 1 : py - 9, 40, 9), '#ffcf7a'); halo(c, px + pw * 0.4 + 20, b ? py + ph + 6 : py - 6, 60, '#ffbe5e', 0.6); }
    }
  }
  for (const y of GASSE.y) for (let x = -120; x < 2060; x += 64) if (!GASSE.x.some((g) => Math.abs(g - x - 16) < 84)) box(c, x, y - 2, 32, 5, 'rgba(214,196,150,.4)');
  for (const x of GASSE.x) for (let y = -120; y < 1220; y += 64) if (!GASSE.y.some((g) => Math.abs(g - y - 16) < 84)) box(c, x - 2, y, 5, 32, 'rgba(214,196,150,.4)');
  for (const x of GASSE.x) for (const y of GASSE.y) for (let k = 0; k < 6; k++) { box(c, x - 44 + k * 16, y - 80, 8, 20, 'rgba(210,214,206,.4)'); box(c, x - 44 + k * 16, y + 60, 8, 20, 'rgba(210,214,206,.4)'); box(c, x - 80, y - 44 + k * 16, 20, 8, 'rgba(210,214,206,.4)'); box(c, x + 60, y - 44 + k * 16, 20, 8, 'rgba(210,214,206,.4)'); }
}, 1);
function h632(ctx, t, s) {
  ctx.drawImage(stadt32(), -140, -140, 2200, 1360);
  const line = weg32; const n = line.length - 1; const at = wo32(t, s) * n; const i = Math.min(n - 1, Math.floor(at)); const f = at - i;
  const pos = [mix(line[i][0], line[i + 1][0], f), mix(line[i][1], line[i + 1][1], f)];
  const back = line[Math.max(0, i - 9)]; const ahead = line[Math.min(n, i + 9)]; const winkel = Math.atan2(ahead[1] - back[1], ahead[0] - back[0]) / RAD;
  // jede Kreuzung, über die es fährt, blitzt auf und bleibt als Punkt am Faden
  GASSE.x.forEach((x, a) => GASSE.y.forEach((y, b) => {
    const nah = line.findIndex(([p, q]) => Math.hypot(p - x, q - y) < 40); if (nah < 0 || nah > at) return;
    const seit = (at - nah) / n / 0.128; const an = s2(lin(0, 0.15, seit)); const blitz = an * Math.exp(-((seit / 0.26) ** 2));
    halo(ctx, x, y, 130 + 130 * blitz, CY.licht, 0.35 * an + 0.6 * blitz);
    ctx.strokeStyle = rgba(CY.licht, 0.45 * an + 0.55 * blitz); ctx.lineWidth = 4; const g = 58 + 34 * blitz; ctx.strokeRect(x - g, y - g, 2 * g, 2 * g); void a; void b;
  }));
  const heck = [pos[0] - 46 * Math.cos(winkel * RAD), pos[1] - 46 * Math.sin(winkel * RAD)];
  const hinten = line.slice(0, Math.max(1, i - 7));
  const start = [1560, 902];
  if (traeger !== 'faden') faden(ctx, [start, ...hinten.filter((_, k) => k % 5 === 0), heck], 9);
  halo(ctx, ...pos, 190, '#ffe2a6', 0.5);
  ctx.save(); ctx.globalCompositeOperation = 'screen'; const a = winkel * RAD; const v = (d, q) => [pos[0] + d * Math.cos(a) - q * Math.sin(a), pos[1] + d * Math.sin(a) + q * Math.cos(a)]; form(ctx, [v(44, -18), v(250, -84), v(250, 84), v(44, 18)], null, sh(...v(40, 0), ...v(250, 0), '#ffe9b0', 0.75, 1.2)); ctx.restore();
  autoOben(ctx, ...pos, 116, winkel, { lack: ['#cdb083', '#fff3d6', '#5f4a34'], lampen: 1 });
  // die Hand mit dem Uniformärmel hält das Ende
  halo(ctx, 1560, 902, 220, CY.licht, 0.35);
  form(ctx, handPath32(1660, 964), 'rgba(4,7,12,.55)');
  ctx.drawImage(art('s6 632 hand', 1000, 900, (c) => hand(c, 400, 420, 430, { ...HAND32, elbow: [1000, 640] })), 1626 - 400, 930 - 420);
  // oben links steht, was es ist
  if (traeger !== 'feld') blass(ctx, 1, (c) => {
    form(c, rect(-20, -20, 980, 420), null, sh(-20, -20, 640, 420, '#080c13', 0.94, 1.3));
    words(c, t, [{ w: '100+', t: s.w('hundred') }], 96, 214, { size: 170, color: '#dff7ff' });
    words(c, t, [{ w: 'RECORDED', t: s.w('hundred') + 0.32 }, { w: 'CASES', t: s.w('hundred') + 0.6 }], 470, 150, { size: 44, font: 'sans', weight: 700, sp: 5, color: '#c9d6da', gap: 0.4 });
    words(c, t, [{ w: 'ACCUSED', t: s.w('accused') }], 468, 222, { size: 74, font: 'sans', weight: 800, sp: 8, color: '#ffe2a0' });
  });
}
const HAND32 = { pose: POSE.pinch3, side: 'right', yaw: 176, pitch: 24, roll: -66, look: UNIFORM, l: 0.9, r: 0.2, top: 0.5, shade: 0.85, sleeve: 4 };
const handPath32 = (x, y) => (c) => c.ellipse(x - 20, y, 150, 80, 0.3, 0, 7);
// 6.31 ⇒ 6.32: das Suchfeld zieht sich zu einem Faden zusammen, der Faden hängt am Auto
const nach632 = wird(null, (ctx, u, A, B, t, s) => {
  const [x, y] = [MON31.x + 96, MON31.y + 470];
  const R = orte('6.31', rect(x, y, 1010, 136), t, s);
  const [p, q] = orte('6.32', [[1444, 904], [1560, 902]], t, s);
  const e = q4(lin(0, 0.7, u));
  const w = s2(lin(0.1, 0.36, u));
  legt(ctx, A, [700, 560], [mix(700, 1500, e), mix(560, 902, e)], 1 + 0.9 * e);
  if (w > 0) legt(ctx, B, [1580, 902], [1580, 902], mix(1.9, 1, c3o(lin(0.1, 1, u))), w);
  const ecken = [[mix(R[0][0], p[0], e), mix(R[0][1], p[1] - 5, e)], [mix(R[1][0], q[0], e), mix(R[1][1], q[1] - 5, e)], [mix(R[2][0], q[0], e), mix(R[2][1], q[1] + 5, e)], [mix(R[3][0], p[0], e), mix(R[3][1], p[1] + 5, e)]];
  blass(ctx, 1 - s2(lin(0.72, 0.95, u)), (c) => { form(c, ecken, mixHex32(e), sh(...ecken[0], ...ecken[2], CY.licht, 0.3 + 0.7 * e)); strich(c, [...ecken, ecken[0]], CY.licht, 5); });
}, { lead: 0.45, dur: 1.0, an: 0.03, aus: 0.05 });
const mixHex32 = (e) => (e < 0.5 ? '#04131d' : '#2f9dbd');

// ══ 6.33 · immer dasselbe Schild, die Treffer stapeln sich bis über den Bildrand · 164 TIMES ══
const S33 = { x: 1050, w: 760, d: 15, y: 900 };
const zahl33 = (t, s) => { const [a, b, c] = [s.w('looked') - 0.1, s.w('hundred', 0) - 0.05, s.w('times') - 0.12]; return Math.round(t < b ? 24 * c3i(lin(a, b, t)) + (t > a ? 1 : 0) : mix(25, 164, 1 - (1 - lin(b, c, t)) ** 1.6)); };
const streifen33 = (k) => art(`s6 633 streifen ${k}`, 860, 60, (c) => {
  c.translate(50, 14);
  form(c, [[0, 0], [760, 0], [740, -10], [20, -10]], '#c8f3ff'); form(c, rect(0, 0, 760, 13), ['#2a8aa6', '#1f7690', '#3899b4'][k], sh(0, 0, 420, 0, '#c9f6ff', 0.7), sh(760, 0, 560, 0, '#0a2c3c', 0.6));
  form(c, rect(0, 12, 760, 2.4), '#04141f');
}, 1.4);
function h633(ctx, t, s) {
  standbild(ctx, 's6 633 grund', (c) => {
    flaeche(c, '633', -40, -40, W + 80, H + 80, (x, y) => 0.1 + 0.6 * fall(x, y, 1440, 620, 760) + 0.2 * fall(x, y, 300, 1000, 700), [[0, CY.tief], [0.3, '#0a2331'], [0.6, '#12465a'], [1, '#2b86a0']], { grain: 0.4 });
    for (let i = 0; i < 9; i++) form(c, rect(-20, 90 + i * 118, W + 40, 2), 'rgba(143,230,255,.09)');
  });
  const n = zahl33(t, s);
  const hoch = s2(lin(s.w('hundred') + 0.1, s.r('6.34') + 0.3, t));
  const cam = 520 * hoch; // die Kamera steigt am Stapel hoch, er ist trotzdem höher
  form(ctx, rect(S33.x - 60, S33.y + cam, S33.w + 120, 14), '#0a2431', sh(0, S33.y + cam, 0, S33.y + cam + 14, '#6fd0e8', 0.6));
  halo(ctx, S33.x + S33.w / 2, 560, 760, '#3fc0e0', 0.35);
  const random = memo('s6 633 versatz', () => { const r = prng(33); return Array.from({ length: 164 }, () => [(r() - 0.5) * 30, Math.floor(r() * 3), (r() - 0.5) * 0.012]); });
  for (let i = 0; i < n; i++) {
    const y = S33.y + cam - (i + 1) * S33.d; if (y > H + 30 || y < -60) continue;
    const [dx, k, rot] = random[i]; const neu = i > n - 5 ? (i - (n - 5)) / 5 : 0;
    ctx.save(); ctx.globalAlpha *= 1 - 0.8 * neu; ctx.translate(S33.x + S33.w / 2 + dx + 90 * neu, y - 60 * neu); ctx.rotate(rot + 0.05 * neu); ctx.drawImage(streifen33(k), -430, -14, 860, 60); ctx.restore();
  }
  // das Suchfeld liegt auf dem Stapel, bis er zu hoch wird
  const oben = S33.y + cam - n * S33.d;
  if (oben > -160 && traeger !== 'feld') feld33(ctx, S33.x + S33.w / 2, Math.min(oben - 108, 700), t);
  words(ctx, t, spoken(s.T, 'a police chief', 'kansas', s.a), 110, 176, { size: 46, font: 'sans', weight: 700, sp: 5, color: '#dff7ff', gap: 0.42 });
  if (n > 0) type(ctx, String(n), 92, 560, { size: 400, color: n === 164 ? '#ffe2a0' : '#eafcff', a: lin(s.w('looked') - 0.1, s.w('looked') + 0.15, t) });
  words(ctx, t, [{ w: 'TIMES', t: s.w('times') }], 110, 706, { size: 130, color: '#ffe2a0' });
}
const feld33 = (ctx, x, y, t) => { form(ctx, (q) => q.roundRect(x - 330, y - 50, 660, 116, 16), '#04131d', sh(x - 330, y, x + 100, y + 80, '#0f4b60', 0.7)); ctx.strokeStyle = CY.licht; ctx.lineWidth = 5; ctx.beginPath(); ctx.roundRect(x - 330, y - 50, 660, 116, 16); ctx.stroke(); type(ctx, SCHILD31, x, y + 36, { size: 84, font: 'sans', weight: 700, sp: 12, align: 'center', color: '#eafcff' }); void t; };
// 6.32 ⇒ 6.33: der Faden wickelt sich zu Streifen auf: die Stadt fällt nach unten weg, der Stapel beginnt
const nach633 = wird('feld', (ctx, u, A, B, t, s) => {
  const line = weg32; const at = wo32(t, s) * (line.length - 1); const [cx, cy] = ort('6.32', line[Math.floor(at)], t, s);
  const e = q4(u);
  const ziel = ort('6.33', [S33.x + S33.w / 2, 700], t, s);
  legt(ctx, A, [cx, cy], [mix(cx, ziel[0], e), mix(cy, ziel[1], e)], 1 + 2.4 * e);
  legt(ctx, B, [0, 0], [0, 0], 1, s2(lin(0.3, 0.8, u)));
  // sein Schild wächst aus dem Auto heraus
  const g = Math.exp(mix(Math.log(0.05), 0, s2(lin(0.05, 0.85, u))));
  ctx.save(); ctx.translate(mix(cx, ziel[0], e), mix(cy, ziel[1], e)); ctx.scale(g * ortK('6.33', t, s), g * ortK('6.33', t, s)); feld33(ctx, 0, 0, t); ctx.restore();
}, { lead: 0.45, dur: 1.0, an: 0.16, aus: 0.05 });

// ══ 6.34 · das Feld REASON: missing child. Die Buchstaben klappen um, dahinter steht sein eigener Schatten mit Blumen ══
const T34 = { x: 118, y: 262, b: 129.5, h: 500, text: 'missing child' };
const klapp34 = (i, t, s) => q4(lin(s.w('child') + 0.3 + 0.055 * i, s.w('child') + 0.72 + 0.055 * i, t));
const schatten34 = () => art('s6 634 schatten', 1690, T34.h, (c) => {
  form(c, rect(0, 0, 1690, T34.h), '#9b6a34', orb(845, 230, 900, '#ffd98e', 0.95), sh(0, T34.h, 0, 300, '#4a2c18', 0.6));
  for (const [x, w] of [[190, 200], [1290, 200]]) { form(c, rect(x, 40, w, 330), 'rgba(80,44,20,.42)'); form(c, rect(x + 14, 54, w - 28, 302), 'rgba(255,226,160,.45)'); box(c, x + w / 2 - 5, 54, 10, 302, 'rgba(80,44,20,.42)'); box(c, x + 14, 190, w - 28, 10, 'rgba(80,44,20,.42)'); }
  const F = flatLook('#1c1420');
  // sein Schatten, größer als er selbst, in der Hand der Strauß
  c.save(); c.translate(870, 960); c.transform(1, 0, -0.05, 1, 0, 0);
  personS(c, 0, 0, 900, { look: F, hair: 'short', arms: 'open', act: 0.55, hold: 1, nod: -0.1 });
  c.restore();
  c.save(); c.translate(1158, 372); c.rotate(0.3);
  form(c, [[-16, 96], [16, 96], [92, -70], [-92, -70]], '#1c1420');
  const random = prng(34); for (let i = 0; i < 15; i++) { const a = -Math.PI * (0.06 + 0.88 * random()); const r = 60 + 90 * random(); const [x, y] = [Math.cos(a) * r, -50 + Math.sin(a) * r]; strich(c, [[0, 20], [x, y]], '#1c1420', 6); for (let k = 0; k < 6; k++) { const b = (k / 6) * 6.283 + i; form(c, (q) => q.ellipse(x + 17 * Math.cos(b), y + 17 * Math.sin(b), 15, 9, b, 0, 7), '#1c1420'); } }
  c.restore();
}, 1.1);
function h634(ctx, t, s) {
  standbild(ctx, 's6 634 blatt', (c) => {
    flaeche(c, '634 grund', -40, -40, W + 80, H + 80, (x, y) => 0.1 + 0.3 * fall(x, y, 960, 480, 1000), NACHT_SCHIEFER, { grain: 0.42 });
    form(c, rect(58, 74, 1820, 900), 'rgba(4,7,12,.55)'); form(c, rect(44, 56, 1820, 900), '#b9ad92', sh(44, 56, 900, 560, '#e9dcba', 0.7), sh(1864, 956, 1100, 600, '#6a6157', 0.7));
    form(c, rect(44, 56, 1820, 18), CY.grund); type(c, 'REASON', 118, 212, { size: 92, font: 'sans', weight: 800, sp: 12, color: '#1f2733' });
    for (const [x, w] of [[760, 420], [1220, 560]]) { form(c, rect(x, 146, w, 12), 'rgba(40,40,50,.28)'); form(c, rect(x, 186, w * 0.7, 12), 'rgba(40,40,50,.2)'); }
    for (let k = 0; k < 2; k++) form(c, rect(118, 826 + k * 46, k ? 900 : 1560, 12), 'rgba(40,40,50,.24)');
    form(c, rect(T34.x - 14, T34.y - 14, 13 * T34.b + 28, T34.h + 28), '#29303a', sh(0, T34.y - 14, 0, T34.y + 40, '#0a0f16', 0.7));
  });
  const { x, y, b, h, text } = T34;
  const [ta, te] = [s.w('missing') - 0.12, s.w('child') + 0.22]; const da = Math.floor(13.99 * lin(ta, te, t));
  const hinter = klapp34(0, t, s) > 0;
  if (hinter) { ctx.save(); ctx.translate(6 * Math.sin(t * 1.2), 0); drin(ctx, rect(x, y, 13 * b, h), (c) => c.drawImage(schatten34(), x - 4, y, 13 * b + 8, h)); ctx.restore(); }
  for (let i = 0; i < 13; i++) {
    const u = klapp34(i, t, s); if (u >= 1) continue;
    const c0 = Math.cos((Math.PI / 2) * u); const mx = x + (i + 0) * b; const w = (b - 5) * c0;
    if (hinter && u < 0.02) form(ctx, rect(mx, y, b, h), '#29303a');
    const lift = 26 * Math.sin((Math.PI / 2) * u);
    form(ctx, [[mx, y], [mx + w, y - lift], [mx + w, y + h + lift], [mx, y + h]], '#efe4c8', sh(mx, y, mx + w, y + h * 0.7, '#fffaea', 0.7), u > 0 ? sh(mx + w, 0, mx, 0, '#6b5a48', 0.7 * u) : null);
    form(ctx, rect(mx, y + h / 2 - 2, w, 4), 'rgba(40,36,44,.25)');
    if (i < da && text[i] !== ' ') { ctx.save(); ctx.translate(mx + w / 2, 0); ctx.scale(c0, 1); type(ctx, text[i], 0, y + h / 2 + 62, { size: 214, align: 'center', color: '#22242f' }); ctx.restore(); }
  }
  if (da < 13 && da > 0 && (t * 2) % 1 < 0.7) box(ctx, x + da * b + 14, y + h / 2 - 96, 8, 170, '#22242f');
}
// 6.33 ⇒ 6.34: ein Streifen aus dem Stapel wird groß und ist das Feld REASON
const nach634 = wird(null, (ctx, u, A, B, t, s) => {
  const R = orte('6.33', rect(S33.x, 470, S33.w, 15), t, s);
  const Z = orte('6.34', rect(44, 56, 1820, 900), t, s);
  const e = q4(u); const v = q4(lin(0.12, 1, u));
  const Q = R.map(([x, y], i) => [mix(x, Z[i][0], e), mix(y, Z[i][1], v)]);
  legt(ctx, A, [0, 0], [-120 * e, 0]);
  blass(ctx, s2(lin(0.45, 0.95, u)), (c) => legt(c, B, [0, 0], [0, 0]));
  const [w, h] = [Q[1][0] - Q[0][0], Q[2][1] - Q[1][1]]; const [zw, zh] = [Z[1][0] - Z[0][0], Z[2][1] - Z[1][1]];
  form(ctx, [[Q[0][0] + 14, Q[0][1] + 18], [Q[1][0] + 14, Q[1][1] + 18], [Q[2][0] + 14, Q[2][1] + 18], [Q[3][0] + 14, Q[3][1] + 18]], 'rgba(3,10,16,.5)');
  drin(ctx, Q, (c) => { c.save(); c.translate(Q[0][0], Q[0][1]); c.scale(w / zw, h / zh); c.translate(-Z[0][0], -Z[0][1]); c.drawImage(B, 0, 0); c.restore(); const a = 1 - s2(lin(0.1, 0.55, u)); if (a > 0) form(c, Q, rgba('#2f9dbd', a)); });
  strich(ctx, [...Q, Q[0]], rgba(CY.licht, 1 - s2(lin(0.5, 0.95, u))), 4);
}, { lead: 0.45, dur: 0.95, an: 0.03, aus: 0.05 });

// ══ 6.35 bis 6.37 · zwei Karteikarten vor der Astra-Scheibe, dazwischen bleibt eine Lücke, so breit wie eine Tür ══
const KARTE35 = [{ x: 118, y: 272, w: 620, h: 540 }, { x: 1182, y: 272, w: 620, h: 540 }];
const SCHEIBE35 = { x: 960, y: 300, r: 168 };
const papier35 = (c, w, h) => { form(c, rect(12, 16, w, h), 'rgba(4,7,12,.5)'); form(c, rect(0, 0, w, h), '#dccfae', sh(0, 0, w * 0.7, h * 0.6, '#fff6dc', 0.85), sh(w, h, w * 0.4, h * 0.5, '#9a8768', 0.65)); form(c, rect(0, 0, w, 14), SCH.grund); };
const karte35 = (i) => art(`s6 635 karte ${i}`, 680, 600, (c) => {
  c.translate(24, 24); const { w, h } = KARTE35[i]; papier35(c, w, h);
  type(c, i ? 'ACCUSED' : 'THEY KNEW', w / 2, h - 44, { size: 74, align: 'center', color: '#1f2733' });
  c.save(); c.beginPath(); c.rect(30, 42, w - 60, 366); c.clip(); c.translate(30, 42);
  if (!i) { // die Tür mit den sechs Spuren
    form(c, rect(0, 0, 560, 366), '#2c3c4b', orb(280, 160, 330, '#7d6a4c', 0.7)); for (let y = 6; y < 190; y += 20) box(c, 0, y, 560, 3, 'rgba(7,10,16,.45)');
    form(c, rect(0, 186, 560, 190), '#8397a3', orb(280, 220, 380, '#dfe0d2', 0.85));
    haustuer(c, 280, 192, 112, { licht: 0.1, tag: 0.55, stufen: 1 });
    for (let k = 0; k < 6; k++) for (const [dx, um] of [[-9, 0], [12, 1]]) { const q = (k - 2.5) / 2.5; const p = [[280 + q * 262 + dx, 372 - 34 * Math.abs(q)], [280 + q * 130 + dx, 280], [280 + q * 24 + dx * 0.4, 206]]; spuren(c, um ? p.toReversed() : p, { gross: 26, schritt: 34, spreiz: 14, flach: 0.55, nah: (y) => mix(0.4, 1.05, clamp((y - 200) / 160)), farbe: '#1d2a38', a: 0.9 }); }
  } else { // der Ärmel mit dem Faden
    form(c, rect(0, 0, 560, 366), '#0b2a39', orb(180, 130, 380, '#1c6d84', 0.7));
    for (const x of [96, 262]) box(c, x, 0, 46, 366, 'rgba(6,18,27,.75)'); for (const y of [60, 226]) box(c, 0, y, 560, 46, 'rgba(6,18,27,.75)');
    const line = [[120, 40], [119, 83], [285, 83], [285, 249], [360, 249]]; for (const p of [[119, 83], [285, 83], [285, 249]]) { halo(c, ...p, 60, CY.licht, 0.6); c.strokeStyle = CY.licht; c.lineWidth = 3; c.strokeRect(p[0] - 28, p[1] - 28, 56, 56); }
    strich(c, line.slice(0, 2).concat(line.slice(2)), 'rgba(47,157,189,.5)', 14); for (let k = 1; k < line.length; k++) strich(c, [line[k - 1], line[k]], CY.licht, 6);
    autoOben(c, 120, 30, 74, -90, { lack: ['#cdb083', '#fff3d6', '#5f4a34'], lampen: 0.8 });
    hand(c, 424, 262, 270, { ...HAND32, elbow: [760, 420] });
  }
  c.restore();
}, 1.25);
const schub35 = (t, s) => 46 * (1 - q4(lin(s.r('6.35') + 0.72, s.r('6.35') + 1.3, t))); // die Karten liegen schon da, du schiebst sie Astra hin
const HAND35 = (i) => ({ pose: POSE.flat, side: i ? 'right' : 'left', yaw: 180, pitch: -6, roll: i ? -26 : 26, look: WHO.du.look, l: i ? 0.9 : 0.3, r: i ? 0.3 : 0.9, top: 0.5, shade: 0.8, sleeve: 46 });
const hand35 = (i) => art(`s6 635 hand ${i}`, 1000, 1100, (c) => hand(c, 500, 480, 430, { ...HAND35(i), elbow: i ? [800, 1300] : [200, 1300] }), 1);
function h635(ctx, t, s) {
  standbild(ctx, 's6 635 grund', (c) => {
    flaeche(c, '635', -40, -40, W + 80, H + 80, (x, y) => 0.08 + 0.42 * fall(x, y, 960, 320, 620) + 0.16 * fall(x, y, 960, 900, 900, 0.4), NACHT_SCHIEFER, { grain: 0.42 });
    for (const y of [150, 420, 690, 960]) strich(c, [[-20, y], [W + 20, y + 5]], 'rgba(5,8,13,.4)', 5);
  });
  const da = s2(lin(s.w('Astra') - 0.3, s.w('Astra') + 0.2, t));
  const liest = s2(lin(s.r('6.36') - 0.1, s.r('6.36') + 0.4, t));
  if (traeger !== 'scheibe') ki(ctx, 'chatgpt', SCHEIBE35.x, SCHEIBE35.y, SCHEIBE35.r, { t, wach: 0.4 + 0.6 * da, denkt: 0.8 * liest, name: 'unten', schrift: 46, dreh: mix(0, -0.35, s2(lin(s.r('6.36') - 0.1, s.r('6.36') + 0.4, t))) + 0.7 * s2(lin(s.r('6.37') - 0.1, s.r('6.37') + 0.5, t)) });
  [0, 1].forEach((i) => {
    if (traeger === 'karten' || traeger === 'scheibe') return;
    const { x, y, w, h } = KARTE35[i]; const seite = i ? 1 : -1;
    const hell = i ? s2(lin(s.r('6.37') - 0.1, s.r('6.37') + 0.4, t)) : s2(lin(s.r('6.36') - 0.1, s.r('6.36') + 0.4, t));
    const [cx, cy] = [x + w / 2, y + h / 2 + schub35(t, s)];
    if (hell > 0) halo(ctx, cx, cy, 560, i ? '#4fc8e6' : '#ffd591', 0.42 * hell * (i ? 1 : 1 - 0.65 * s2(lin(s.r('6.37') - 0.1, s.r('6.37') + 0.4, t))));
    const ruhe = i ? s2(lin(s.r('6.36') - 0.1, s.r('6.36') + 0.4, t)) * (1 - hell) : s2(lin(s.r('6.37') - 0.1, s.r('6.37') + 0.4, t));
    const vor = 1 + 0.06 * hell * (1 - ruhe) - 0.05 * ruhe;
    ctx.save(); ctx.translate(cx, cy - 10 * (vor - 1) * 10); ctx.rotate(seite * 0.012 * (2 - vor)); ctx.scale(vor, vor); ctx.drawImage(karte35(i), -w / 2 - 24, -h / 2 - 24, 680, 600);
    if (ruhe > 0) form(ctx, rect(-w / 2, -h / 2, w, h), `rgba(10,15,23,${(Math.round(ruhe * 10) / 10) * 0.42})`);
    ctx.restore();
    // deine Hände schieben beide zugleich vor und ziehen sich zurück
    const los = Math.max(1 - c3o(lin(s.r('6.35') + 0.34, s.r('6.35') + 0.78, t)), c3i(lin(s.r('6.35') + 1.34, s.r('6.35') + 2, t)));
    if (los < 1) ctx.drawImage(hand35(i), cx + seite * 268 - 500 + seite * 200 * los, cy + 262 - 480 + 640 * los, 1000, 1100);
  });
}
// 6.34 ⇒ 6.35: das Formular reißt nicht, es teilt sich: links und rechts bleibt je eine Karte, dazwischen taucht die Scheibe auf
const nach635 = wird('karten', (ctx, u, A, B, t, s) => {
  const e = q4(u);
  legt(ctx, B, [0, 0], [0, 0]);
  const Z = orte('6.34', rect(44, 56, 1820, 900), t, s);
  const dunkel = 1 - s2(lin(0.05, 0.6, u));
  if (dunkel > 0) blass(ctx, dunkel, (c) => { c.save(); c.beginPath(); c.rect(-10, -10, W + 20, H + 20); c.rect(Z[0][0], Z[0][1], Z[1][0] - Z[0][0], Z[2][1] - Z[1][1]); c.clip('evenodd'); c.drawImage(A, 0, 0); c.restore(); });
  [0, 1].forEach((i) => {
    const { x, y, w, h } = KARTE35[i]; const [a, b] = orte('6.35', [[x, y + schub35(t, s)], [x + w, y + h + schub35(t, s)]], t, s);
    const m = (Z[0][0] + Z[1][0]) / 2; const [p, q] = i ? [[m, Z[0][1]], Z[2]] : [Z[0], [m, Z[2][1]]];
    const R = [mix(p[0], a[0], e), mix(p[1], a[1], e), mix(q[0], b[0], e), mix(q[1], b[1], e)];
    const [rw, rh] = [R[2] - R[0], R[3] - R[1]];
    form(ctx, rect(R[0] + 12 * e, R[1] + 16 * e, rw, rh), 'rgba(4,7,12,.5)');
    drin(ctx, rect(R[0], R[1], rw, rh), (c) => { c.save(); c.translate(R[0], R[1]); c.scale(rw / (q[0] - p[0]), rh / (q[1] - p[1])); c.translate(-p[0], -p[1]); c.drawImage(A, 0, 0); c.restore(); const f = q4(lin(0.3, 0.72, u)); if (f > 0) drin(c, rect(R[0] - 4, R[1] - 4, rw + 8, (rh + 8) * f), (z) => z.drawImage(karte35(i), R[0] - (24 * rw) / w, R[1] - (24 * rh) / h, (680 * rw) / w, (600 * rh) / h)); });
  });
}, { lead: 0.45, dur: 1.0, an: 0.03, aus: 0.06 });

// ══ 6.38 bis 6.40 · die Scheibe dreht sich um, auf der Rückseite steht der neue Satz, die Liste tauscht ══
const RUECK38 = { x: 552, y: 470, r: 404 };
const PLANKE38 = { x: 1064, w: 740, h: 150, y: [286, 486] };
const rueckseite = (ctx, x, y, r, schmal, u = 1) => scaled(ctx, x, y, r / 1000, (c) => { // dasselbe Glas wie vorn, ohne Zeichen
  const disc = (radius, shift = 0) => (q) => q.ellipse(shift, 0, radius * schmal, radius, 0, 0, 7);
  form(c, disc(1000, 70 * Math.sqrt(Math.max(0, 1 - schmal ** 2))), '#0b5873', sh(-900, 0, 200, 0, '#37bde0', 0.7));
  form(c, disc(1000), P.c1, sh(700, 800, -200, -100, P.c3, 0.9), sh(-700, -800, 0, 0, P.c0, 1));
  form(c, disc(948), '#06143a', sh(-500 * schmal, -800, 200, 500, '#0d5f7e', 0.8), sh(600 * schmal, 900, 0, 0, '#030a24', 0.8));
  void u;
});
const dreh38 = (t, s) => lin(s.r('6.38') - 0.42, s.r('6.38') + 0.5, t);
const tausch38 = (t, s) => { const a = s.w('Now I') - 0.05; return bk(q4(lin(a, a + 0.75, t)), 0.6); };
const planke = (nr) => art(`s6 638 planke ${nr}`, 800, 210, (c) => {
  c.translate(30, 30); const [w, h] = [PLANKE38.w, PLANKE38.h]; const warm = nr === 1;
  form(c, rect(8, 14, w, h), 'rgba(4,7,12,.5)'); form(c, rect(0, 0, w, h), warm ? '#c08a45' : '#6f7d86', sh(0, 0, w * 0.6, h, warm ? '#ffdf9c' : '#c3ced2', 0.8), sh(w, h, w * 0.5, h * 0.3, warm ? '#6f4420' : '#36444f', 0.7));
  const random = prng(38 + nr); for (let i = 0; i < 9; i++) { const y = 10 + (h - 20) * random(); strich(c, [[0, y], [w * 0.4, y + 6 * (random() - 0.5)], [w, y + 8 * (random() - 0.5)]], warm ? 'rgba(90,52,22,.28)' : 'rgba(30,40,50,.28)', 2 + 2 * random()); }
  form(c, rect(0, h - 12, w, 12), warm ? '#7a4a20' : '#3f4e5a');
  type(c, warm ? 'PROTECTION' : 'MORE DETECTIVES', 34, 100, { size: warm ? 78 : 62, font: 'sans', weight: 800, sp: warm ? 5 : 2, color: '#19212c' });
}, 1.2);
function planken38(ctx, t, s) {
  const rein = [0, 1].map((i) => c3o(lin(s.w('previously') - 0.25 + 0.18 * i, s.w('previously') + 0.4 + 0.18 * i, t)));
  const v = tausch38(t, s); const m = clamp(v);
  // oben steht, was zuerst kommt
  const lage = [mix(PLANKE38.y[0], PLANKE38.y[1], v), mix(PLANKE38.y[1], PLANKE38.y[0], v)];
  const seit = [26 * Math.sin(Math.PI * m), -44 * Math.sin(Math.PI * m)];
  const nr = s2(rein[0]);
  if (nr > 0) for (const i of [0, 1]) type(ctx, String(i + 1), PLANKE38.x - 26, PLANKE38.y[i] + 112, { size: 120, align: 'right', color: i ? '#8fa2ac' : '#ffe2a0', a: nr });
  for (const i of [0, 1]) { // die Schutz-Planke schiebt sich vorn vorbei nach oben
    if (rein[i] <= 0) continue; const x = PLANKE38.x + seit[i] + 1000 * (1 - rein[i]);
    if (i === 1 && m > 0) halo(ctx, x + PLANKE38.w / 2, lage[1] + 75, 480, '#ffcf7a', 0.55 * m, { flat: 0.6 });
    ctx.save(); ctx.translate(x + PLANKE38.w / 2, lage[i] + PLANKE38.h / 2); ctx.rotate((i ? -0.035 : 0.03) * Math.sin(Math.PI * m)); if (i === 0) ctx.globalAlpha *= 1 - 0.28 * m; ctx.drawImage(planke(i), -PLANKE38.w / 2 - 30, -PLANKE38.h / 2 - 30, 800, 210); ctx.restore();
  }
}
const satz38 = (ctx, t, s) => {
  const { x, y, r } = RUECK38; const L = x - 0.645 * r; const size = 64;
  const da = lin(s.w('Those') - 0.45, s.w('Those') - 0.2, t);
  if (da > 0) blass(ctx, da, (c) => ki(c, 'chatgpt', L + 44, y - 0.6 * r - 22, 42, { t, wach: 1 }));
  type(ctx, 'ASTRA', L + 104, y - 0.6 * r - 24, { size: 38, font: 'sans', weight: 700, sp: 6, color: CY.licht, a: da }); type(ctx, 'CHATGPT', L + 104, y - 0.6 * r + 10, { size: 25, font: 'sans', weight: 700, sp: 4, color: '#bfe6f0', a: da });
  const T = (a, b, nach, W_) => { const list = spoken(s.T, a, b, nach); return W_.map((w, i) => ({ w, t: list[i].t })); };
  const z = (list, k, color) => words(ctx, t, list, L - (k === 0 ? widthOf(ctx, '“', { size }) : 0), y - 0.6 * r + 92 + k * 78, { size, color, gap: 0.23 });
  z(T('Those', 'facts', s.a - 0.3, ['“Those', 'two', 'facts']), 0, P.cream); z(T('change', 'mind', s.w('Those'), ['change', 'my', 'mind.']), 1, P.cream);
  const spaeter = s.w('Now I'); const alt = 1 - 0.45 * s2(lin(spaeter - 0.1, spaeter + 0.3, t));
  const grau = alt < 1 ? mixHexFest(alt) : P.cream;
  z(T('I previously', 'put', s.w('Those'), ['I', 'previously', 'put']), 2, grau); z(T('more detectives', 'first', s.w('Those'), ['more', 'detectives', 'first.']), 3, grau);
  z(T('Now I', 'put', s.w('previously'), ['Now', 'I', 'put']), 4, '#ffe2a0'); z(T('protection first', 'first', s.w('previously'), ['protection', 'first.”']), 5, '#ffe2a0');
};
const mixHexFest = (a) => ['#a9b3bb', '#c4c8c4', '#e2ddcb'][Math.min(2, Math.max(0, Math.floor((a - 0.55) / 0.15)))];
const grund38 = (ctx) => standbild(ctx, 's6 638 grund', (c) => {
  flaeche(c, '638', -40, -40, W + 80, H + 80, (x, y) => 0.08 + 0.36 * fall(x, y, 552, 470, 760) + 0.3 * fall(x, y, 1440, 460, 620, 0.7), NACHT_SCHIEFER, { grain: 0.42 });
  form(c, rect(-40, 940, W + 80, 180), '#161e28', sh(0, 936, 0, 1010, '#59675f', 0.45));
});
const KLEIN38 = [{ x: 1276, y: 452, r: -0.045 }, { x: 1626, y: 484, r: 0.04 }];
const karten38 = (ctx, t, s) => KLEIN38.forEach(({ x, y, r }, i) => { const weg = c3i(lin(s.w('previously') - 0.42 + 0.08 * i, s.w('previously') + 0.3 + 0.08 * i, t)); if (weg >= 1) return; const licht = Math.exp(-(((t - s.w('Those') - 0.55 - 0.3 * i) / 0.4) ** 2)); halo(ctx, x, y, 330, i ? '#4fc8e6' : '#ffd591', 0.25 + 0.4 * licht); ctx.save(); ctx.translate(x, y + 900 * weg + 5 * Math.sin(t * 1.1 + i * 2)); ctx.rotate(r + 0.3 * weg * (i ? 1 : -1)); const k = 0.53 * (1 + 0.05 * licht); ctx.scale(k, k); ctx.drawImage(karte35(i), -334, -294, 680, 600); ctx.restore(); });
const scheibe38 = (ctx, t, s) => { rueckseite(ctx, RUECK38.x, RUECK38.y, RUECK38.r, 1); satz38(ctx, t, s); };
function h638(ctx, t, s) {
  grund38(ctx);
  if (traeger !== 'scheibe') karten38(ctx, t, s);
  if (traeger !== 'scheibe' && traeger !== 'planken') { halo(ctx, RUECK38.x, RUECK38.y, 760, P.c2, 0.3); scheibe38(ctx, t, s); }
  if (traeger !== 'planken') planken38(ctx, t, s);
}
// 6.37 ⇒ 6.38: die Karten rücken zur Seite, die Scheibe kommt nach vorn und dreht sich dabei einmal um
const nach638 = wird('scheibe', (ctx, u, A, B, t, s) => {
  const e = q4(u);
  legt(ctx, A, [0, 0], [0, 0]); legt(ctx, B, [0, 0], [0, 0], 1, s2(lin(0.15, 0.8, u)));
  [0, 1].forEach((i) => { // die zwei Karten rücken klein nach rechts, sie gehören zu „those two facts“
    const { x, y, w, h } = KARTE35[i]; const z = KLEIN38[i]; const v = q4(lin(i ? 0 : 0.1, i ? 0.9 : 1, u));
    const [ax, ay] = ort('6.35', [x + w / 2, y + h / 2], t, s); const [bx, by] = ort('6.38', [z.x, z.y + 5 * Math.sin(t * 1.1 + i * 2)], t, s);
    const k = Math.exp(mix(Math.log((i ? 1.06 : 0.95) * ortK('6.35', t, s)), Math.log(0.53 * ortK('6.38', t, s)), v));
    ctx.save(); ctx.translate(mix(ax, bx, v), mix(ay, by, v) - (i ? 60 : -60) * Math.sin(Math.PI * v)); ctx.rotate(mix((i ? 1 : -1) * 0.012, z.r, v)); ctx.scale(k, k); ctx.drawImage(karte35(i), -334, -294, 680, 600); if (!i && v < 1) form(ctx, rect(-310, -270, 620, 540), `rgba(10,15,23,${Math.round((1 - v) * 10) / 10 * 0.42})`); ctx.restore();
  });
  const [x0, y0] = ort('6.35', [SCHEIBE35.x, SCHEIBE35.y], t, s); const [x1, y1] = ort('6.38', [RUECK38.x, RUECK38.y], t, s);
  const [x, y] = [mix(x0, x1, e), mix(y0, y1, e) - 40 * Math.sin(Math.PI * e)]; const r = Math.exp(mix(Math.log(SCHEIBE35.r * ortK('6.35', t, s)), Math.log(RUECK38.r * ortK('6.38', t, s)), e));
  const w = Math.PI * s2(lin(0.06, 0.94, u)); const schmal = Math.max(0.16, Math.abs(Math.cos(w)));
  halo(ctx, x, y, r * 2, P.c2, 0.4);
  if (w < Math.PI / 2) ki(ctx, 'chatgpt', x, y, r, { t, wach: 1, dreh: mix(0.35, 0, s2(lin(0, 0.1, u))) * 0 + Math.min(w, 1.41) / 1.15, licht: 0.6 }); else rueckseite(ctx, x, y, r, schmal);
}, { lead: 0.5, dur: 1.0, an: 0.1, aus: 0.05 });

// ══ 6.41 · die Lücke ist ein Türrahmen: sie schaut hinaus auf die leere Straße, die Kamera an der Decke hilft nicht ══
const TUER41 = { x0: 760, x1: 1160, y0: 208, y1: 884, d: 46 };
const S41 = stage({ x: 0, h: 1.55, d: 5, yh: 512, f: 1180 });
const draussen41 = () => art('s6 641 draussen', 620, 800, (c) => { // Ausschnitt x 660..1280, y 150..950
  c.translate(-660, -150);
  flaeche(c, '641 himmel', 640, 130, 660, 400, (x, y) => 0.2 + 0.5 * clamp((y - 150) / 380) ** 1.6 + 0.3 * fall(x, y, 1060, 330, 200), [[0, '#16202d'], [0.4, '#324658'], [0.75, '#7b7762'], [1, '#e0b46c']], { grain: 0.42 });
  form(c, [S41.pt(-9, 0, -3), S41.pt(9, 0, -3), S41.pt(9, 0, 90), S41.pt(-9, 0, 90)], '#4b4a46', sh(0, 512, 0, 800, '#c99d5c', 0.6), sh(0, 1000, 0, 700, '#2b2c30', 0.5));
  for (const side of [-1, 1]) { // Häuserzeile links und rechts, alle Fenster dunkel
    for (let k = 7; k >= 0; k--) { const [z0, z1] = [6 + k * 7, 6 + k * 7 + 6.6]; const X = side * 5.6; const h = 5.4 + (k % 3) * 0.7; const q = [S41.pt(X, 0, z0), S41.pt(X, 0, z1), S41.pt(X, h, z1), S41.pt(X, h, z0)]; const ton = [['#3b4d5d', '#8ea3ae'], ['#5b4732', '#c39556'], ['#43444c', '#92908a']][(k + (side > 0 ? 1 : 0)) % 3]; form(c, q, ton[0], sh(...q[2], ...q[0], ton[1], 0.5)); for (let f = 0; f < 3; f++) for (const y of [1.1, 3.1]) { const a = z0 + 0.7 + f * 2; form(c, [S41.pt(X, y, a), S41.pt(X, y, a + 1.1), S41.pt(X, y + 1.3, a + 1.1), S41.pt(X, y + 1.3, a)], '#121923'); } }
    for (const X of [side * 3.7]) form(c, [S41.pt(X, 0.01, -3), S41.pt(X + side * 0.16, 0.01, -3), S41.pt(X + side * 0.16, 0.01, 80), S41.pt(X, 0.01, 80)], '#8b8370');
  }
  for (let z = 2; z < 60; z += 5) form(c, [S41.pt(-0.07, 0.01, z), S41.pt(0.07, 0.01, z), S41.pt(0.07, 0.01, z + 2.4), S41.pt(-0.07, 0.01, z + 2.4)], 'rgba(236,214,160,.6)');
  const [lx, ly] = S41.pt(3.2, 0, 13); laterne(c, lx, ly, 330, { an: 1, nach: -1, kegel: 0.7, teich: 0.9, flach: 0.22, ton: ['#1a232d', '#6f8794', '#0b1118'] });
  const [mx, my] = S41.pt(-3.2, 0, 32); laterne(c, mx, my, 130, { an: 1, nach: 1, kegel: 0.6, teich: 0.7, flach: 0.2, ton: ['#1a232d', '#6f8794', '#0b1118'] });
}, 1.2);
const pfosten41 = (c, side) => { const { x0, x1, y0, y1, d } = TUER41; const x = side < 0 ? x0 - d : x1; form(c, rect(x, y0 - d, d, y1 - y0 + d), '#a87637', sh(side < 0 ? x + d : x, 0, side < 0 ? x + 8 : x + d - 8, 0, '#ffe2a0', 0.95), sh(0, y0 - d, 0, y0 + 140, '#5a3a1e', 0.5)); };
function h641(ctx, t, s) {
  const { x0, x1, y0, y1, d } = TUER41;
  standbild(ctx, 's6 641 flur', (c) => {
    // dunkler Flur: Wände, Decke, Boden laufen auf die Tür zu, ihr Licht liegt auf allem
    flaeche(c, '641 wand', -40, -40, W + 80, H + 80, (x, y) => 0.09 + 0.46 * fall(x, y, 960, 560, 640, 1.1), NACHT_OCKER, { grain: 0.42 });
    form(c, [[-40, -40], [W + 40, -40], [1400, 116], [520, 116]], '#141c27', sh(960, 120, 960, -30, '#8a6c44', 0.5));
    for (const side of [-1, 1]) { const X = (v) => 960 + side * v; form(c, [[X(1000), -40], [X(440), 116], [X(440), 890], [X(1000), 1120]], '#18212d', sh(X(440), 500, X(900), 500, '#7d6340', 0.65)); form(c, [[X(1000), 830], [X(440), 764], [X(440), 778], [X(1000), 856]], 'rgba(8,12,18,.6)'); }
    // an der linken Wand Haken mit einem Mantel, an der rechten ein Spiegel
    form(c, [[132, 300], [330, 336], [330, 350], [132, 318]], '#4a3420', sh(330, 340, 160, 320, '#c89a5a', 0.6));
    form(c, (q) => blob(q, [[196, 322, 1], [226, 326, 1], [268, 372], [286, 640, 1], [158, 664, 1], [164, 372]]), '#2f3f50', sh(290, 480, 200, 480, '#b99a66', 0.75));
    form(c, [[1602, 330], [1770, 300], [1770, 610], [1602, 574]], '#6a4c28', sh(1600, 440, 1740, 440, '#e0b268', 0.7)); form(c, [[1616, 344], [1756, 319], [1756, 592], [1616, 561]], '#26323e', sh(1616, 450, 1740, 460, '#a99064', 0.6));
    form(c, [[520, 890], [1400, 890], [1960, 1120], [-40, 1120]], '#241d18', sh(960, 880, 960, 1120, '#7a5930', 0.5)); for (const v of [-0.9, -0.55, -0.2, 0.2, 0.55, 0.9]) strich(c, [[960 + v * 440, 892], [960 + v * 1050, 1120]], 'rgba(6,8,12,.45)', 4);
    c.save(); c.globalCompositeOperation = 'screen'; form(c, [[x0, y1], [x1, y1], [1400, 1120], [520, 1120]], rgba('#d89c4c', 0.25), sh(0, y1 - 10, 0, 1130, '#ffdf9c', 0.95, 1.1)); c.restore();
    c.save(); c.beginPath(); c.rect(x0, y0, x1 - x0, y1 - y0); c.clip(); c.drawImage(draussen41(), 660, 150, 620, 800); c.restore();
    form(c, rect(x0 - d, y0 - d, x1 - x0 + 2 * d, d), '#a87637', sh(0, y0 + 2, 0, y0 - d + 6, '#ffdc98', 0.9)); form(c, rect(x0 - 6, y1 - 4, x1 - x0 + 12, 16), '#8a6433', sh(0, y1 - 6, 0, y1 + 10, '#ffe6b0', 0.9));
  });
  halo(ctx, 960, 540, 620, '#ffd590', 0.32, { flat: 1.2 });
  if (traeger !== 'planken') { pfosten41(ctx, -1); pfosten41(ctx, 1); }
  // sie steht auf der Schwelle, eine Hand am Rahmen, und schaut hinaus
  const h = 566; const [px, py] = [960, y1 + 4];
  form(ctx, [[px - 78, py - 2], [px + 78, py - 2], [px + 176, 1130], [px - 156, 1130]], null, sh(0, py - 40, 0, 1120, '#0c0f15', 0.85)); // ihr Schatten fällt weich auf uns zu
  const sucht = 0.5 * Math.sin(clamp((t - s.r('6.41')) / 3.2) * 6.283);
  personF(ctx, px, py, h, { ...WHO.doorwoman, t, back: 1, away: 0.86, turn: 0.55 * sucht, l: 0.85, r: 1, shade: 0.85 });
  // die Kamera an der Decke glotzt auf sie herunter
  const blick = s2(lin(s.w('eye') - 0.35, s.w('eye') + 0.1, t));
  const matt = 1 - 0.55 * s2(lin(s.w('help') - 0.1, s.w('help') + 0.6, t));
  halo(ctx, 1010, 100, 200, CY.licht, 0.3 * blick * matt);
  kamera(ctx, 960, 92, 330, { yaw: -26, pitch: 26, von: 8, t, auge: 0.35 + 0.65 * blick * matt, warm: 0.85, kuehl: 0.2, halter: { art: 'decke', nach: [120, -420] }, ton: { licht: '#c9d6da', hell: '#8299a6', grund: '#41566a', dunkel: '#1b2735', innen: '#0a121c', warm: '#f4b25a' } });
}
// 6.40 ⇒ 6.41: die zwei Planken stellen sich auf und sind die beiden Pfosten der Tür
const nach641 = wird('planken', (ctx, u, A, B, t, s) => {
  const e = q4(u); const { x0, x1, y0, y1, d } = TUER41;
  legt(ctx, A, [0, 0], [0, 0]);
  { const { k, f, d: dd } = FAHRT['6.38'](t, s); ctx.save(); ctx.translate(f[0] + dd[0] - 1200 * c3i(lin(0, 0.72, u)), f[1] + dd[1]); ctx.scale(k, k); ctx.translate(-f[0], -f[1]); halo(ctx, RUECK38.x, RUECK38.y, 760, P.c2, 0.3); scheibe38(ctx, t, s); ctx.restore(); }
  const auf = q4(lin(0.18, 0.92, u));
  // dahinter öffnet sich der Flur von der Tür aus
  const [m0, m1] = [mix(960, -40, auf), mix(960, W + 40, auf)];
  if (auf > 0.002) drin(ctx, rect(m0, -10, m1 - m0, H + 20), (c) => legt(c, B, [0, 0], [0, 0]));
  [0, 1].forEach((i) => { // unten liegende Planke (Detektive) wird der linke Pfosten, die obere der rechte
    const oben = i === 1; const y = PLANKE38.y[oben ? 0 : 1];
    const [cx, cy] = ort('6.38', [PLANKE38.x + PLANKE38.w / 2, y + PLANKE38.h / 2], t, s);
    const [zx, zy] = ort('6.41', [i ? x1 + d / 2 : x0 - d / 2, (y0 - d + y1) / 2], t, s);
    const v = q4(lin(oben ? 0 : 0.06, oben ? 0.92 : 1, u));
    const L = mix(PLANKE38.w * ortK('6.38', t, s), (y1 - y0 + d) * ortK('6.41', t, s), v); const D = mix(PLANKE38.h, d, v);
    ctx.save(); ctx.translate(mix(cx, zx, v), mix(cy, zy, v)); ctx.rotate((i ? 1 : -1) * (Math.PI / 2) * v);
    if (!oben) ctx.globalAlpha *= mix(0.72, 1, v);
    const holz = s2(lin(0.05, 0.4, v)); if (holz > 0) blass(ctx, holz, (c) => form(c, rect(-L / 2, -D / 2, L, D), '#a87637', sh(0, D / 2, 0, -D / 2 + 6, '#ffe2a0', 0.9)));
    const alt = 1 - s2(lin(0.35, 0.8, v)); if (alt > 0) { ctx.globalAlpha *= alt; const [gx, gy] = [L / PLANKE38.w, D / PLANKE38.h]; ctx.drawImage(planke(i), -L / 2 - 30 * gx, -D / 2 - 30 * gy, 800 * gx, 210 * gy); }
    ctx.restore();
  });
  void e;
}, { lead: 0.42, dur: 1.05, an: 0.14, aus: 0.06 });

export default () => [
  { id: '6.01', draw: fahrt('6.01', '6.03', h601, { f: [960, 520], k1: 1.09 }), out: nach603 },
  { id: '6.03', draw: fahrt('6.03', '6.04', h603, { f: [1150, 500], k1: 1.06 }), out: nach604 },
  { id: '6.04', draw: fahrt('6.04', '6.07', h604, { f: [1400, 620], k1: 1.06 }) },
  { id: '6.07', draw: fahrt('6.07', '6.08', h607, { f: [1080, 300], k1: 1.02 }), out: nach608 },
  { id: '6.08', draw: fahrt('6.08', '6.10', h608, { f: [960, 480], k1: 1.025 }), out: nach610 },
  { id: '6.10', draw: fahrt('6.10', '6.12', h610, { f: [960, 420], k1: 1.018 }), out: nach612 },
  { id: '6.12', draw: fahrt('6.12', '6.13', h612, { f: [1040, 420], k1: 1.09 }), out: nach613 },
  { id: '6.13', draw: fahrt('6.13', '6.14', h613, { f: [960, 480], k0: 1.1, k1: 1, weg: [0, 0] }), out: nach614 },
  { id: '6.14', draw: fahrt('6.14', '6.15', h614, { f: [960, 560], k1: 1.06 }), out: nach615 },
  { id: '6.15', draw: fahrt('6.15', '6.17', h615, { f: [560, 480], k1: 1.02 }), out: nach617 },
  { id: '6.17', draw: fahrt('6.17', '6.19', h617, { f: [1330, 520], k1: 1.09 }), out: nach619 },
  { id: '6.19', draw: fahrt('6.19', '6.20', h619, { f: [960, 620], k1: 1.05 }), out: nach620 },
  { id: '6.20', draw: fahrt('6.20', '6.21', h620, { f: [930, 330], k0: 1.03, k1: 1 }), out: nach621 },
  { id: '6.21', draw: h621, out: nach623 },
  { id: '6.23', draw: h623, out: nach624 },
  { id: '6.24', draw: h624, out: openInto(KARTE24) },
  { id: '6.26', draw: fahrt('6.26', '6.27', h626, { f: [1500, 420], k0: 1.035, k1: 1 }), fromClip: ausClip, out: nach627 },
  { id: '6.27', draw: h627, out: nach629 },
  { id: '6.29', draw: h629, out: nach631 },
  { id: '6.31', draw: fahrt('6.31', '6.32', h631, { f: [760, 480], k1: 1.06 }), out: nach632 },
  { id: '6.32', draw: fahrt('6.32', '6.33', h632, { f: [700, 60], k1: 1.016 }), out: nach633 },
  { id: '6.33', draw: fahrt('6.33', '6.34', h633, { f: [700, 480], k1: 1.035 }), out: nach634 },
  { id: '6.34', draw: fahrt('6.34', '6.35', h634, { f: [960, 520], k1: 1.03 }), out: nach635 },
  { id: '6.35', draw: fahrt('6.35', '6.38', h635, { f: [960, 520], k1: 1.018 }), out: nach638 },
  { id: '6.38', draw: fahrt('6.38', '6.41', h638, { f: [900, 470], k1: 1.035 }), out: nach641 },
  { id: '6.41', draw: fahrt('6.41', null, h641, { f: [960, 560], k0: 1.045, k1: 1 }) },
];
