// Station 5, Das Nein, 5.01 bis 5.35. Bilder: docs/shots.md, Verwandlungen: Übergangskarte in docs/MOTION.md, Dinge: lib/s5_teile.mjs
import {
  art, at, bk, blob, c3i, c3o, clamp, dress, flatLook, form, H, halo, kf, layer, limb, lin, memo, mix, mixHex, orb, osc, P, personF, personS, prng, q4, resample, rgba, ring, s2, scaled, sh, soft, spline, spring, stage, STRIDE, type, W, widthOf, words, xi, xo,
} from '../../../../bausatz/index.mjs';
import { aiLogo } from '../../../../bausatz/ai-figures.mjs';
import { aim, hand, POSE } from '../../../../bausatz/hands.mjs';
import { blase, bodenbild, crowd, faecher, haus, haustuer, kamera, ki, klinke, kreide, laterne, lichtkegel, stiche, stiefel, strassenzug, strich, tuch, WHO, zipfel } from '../lib/f131_teile.mjs';
import { blass, innen, RAD, sicht, sterne, wurf } from '../lib/hook_teile.mjs';
import { auto, legt as legtRoh } from '../lib/s2_teile.mjs';
import { hinein } from '../lib/s1_teile.mjs';
import {
  auge, auster, box, drin, fall, flaeche, fledermikro, foto, gesagt, gleich, GO, haube, HO, holz, kabel, kassenzettel, krone, kronenKabel, lappen, mantel, NACHTWAND, puppenhaus, rect, sessel, telefon, TU, V, verwandelt, WARMWAND, wer, zitat, circlePts,
} from '../lib/s5_teile.mjs';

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
/** Eine Kamerafahrt, die nie steht: von Zeile `a` bis Zeile `b`, x und y in px, z = Vergrößerung */
const fahrt = (t, s, a, b, x, y, z) => { const u = lin(s.r(a) - 0.5, s.r(b) + 0.7, t); return { x: mix(...x, u), y: mix(...y, u), z: mix(...z, u) }; };
/** Eine Ebene mit Überstand, einmal gemalt */
const ebene = (ctx, cam, tief, key, draw, rand = 100) => layer(ctx, cam, tief, (c) => c.drawImage(art(`s5 ${key}`, W + 2 * rand, H + 2 * rand, (q) => { q.translate(rand, rand); draw(q); }), -rand, -rand));
/** Wo ein Punkt der Ebene auf dem Bildschirm liegt */
const ort = (cam, tief, [x, y]) => { const z = 1 + (cam.z - 1) * (0.35 + 0.65 * tief); return [W / 2 + (x - W / 2 - cam.x * tief) * z, H / 2 + (y - H / 2 - cam.y * tief) * z, z]; };
/** Wie legt() aus Station 2, aber die Ränder des Bildes laufen weiter: beim Fahren sieht man nie eine Bildkante */
const legt = (ctx, bild, [ax, ay], [bx, by], k = 1, a = 1) => {
  if (a <= 0.004) return;
  legtRoh(ctx, bild, [ax, ay], [bx, by], k, a);
  const [x0, y0] = [bx - ax * k, by - ay * k]; const [x1, y1] = [x0 + W * k, y0 + H * k]; const [bw, bh] = [bild.width, bild.height]; const n = 3;
  if (x0 <= 0 && y0 <= 0 && x1 >= W && y1 >= H) return;
  ctx.save(); ctx.globalAlpha *= clamp(a);
  if (x0 > 0) ctx.drawImage(bild, 0, 0, n, bh, -2, y0, x0 + 2, H * k);
  if (x1 < W) ctx.drawImage(bild, bw - n, 0, n, bh, x1, y0, W - x1 + 2, H * k);
  if (y0 > 0) ctx.drawImage(bild, 0, 0, bw, n, x0, -2, W * k, y0 + 2);
  if (y1 < H) ctx.drawImage(bild, 0, bh - n, bw, n, x0, y1, W * k, H - y1 + 2);
  ctx.restore();
};
const du = { look: WHO.du.look, hair: WHO.du.hair };
const schritt = (x, h) => x / (STRIDE * h);
const KIS = ['claude', 'chatgpt', 'gemini'];
const bogenweg = ([ax, ay], [bx, by], u, hoch) => [mix(ax, bx, u), mix(ay, by, u) - hoch * 4 * u * (1 - u)];

// ══ 5.01 · an der Klinke: deine eigenen Stiche ══ NAHT: Klinke wie in 4.30 (1170, 470, 640)
const TUCH1 = { x: 800, y: 752, b: 552, h: 336 };
const KNOTEN1 = [959, 560]; // hier sitzt der Knoten von klinke(…, { tuch: 1 }), genau wie im letzten Bild von Station 4
const zug501 = (t, s) => q4(lin(s.a + 0.12, s.a + 0.86, t)); // du ziehst das Tuch am Saum auf
const tuchAuf = (e) => ({ x: mix(KNOTEN1[0] - 26, TUCH1.x, e), y: mix(706, TUCH1.y, e), b: mix(96, TUCH1.b, e), h: mix(300, TUCH1.h, e), winkel: 9 * (1 - e) });
const WORTE1 = ['WATCHED', 'TRACKED', 'SCORED', 'LISTENED TO'];
const stiche501 = (c, a = 1, glanz = () => 0, winkel = 0) => WORTE1.forEach((w, i) => { const [x, y] = [600, 690 + i * 65]; const g = glanz(i); if (g > 0.02) halo(c, x + 150, y - 18, 230, TU.licht, 0.9 * g, { flat: 0.3 }); stiche(c, w, x, y, 56, { winkel, a }); });
function tuch501(ctx, { x, y, b, h, winkel = 0 }, t, wind = 0.25) {
  tuch(ctx, 'ausgebreitet', { x, y, b, h, winkel, t, wind, falten: 0.7 });
}
function h501(ctx, t, s) {
  const cam = { x: 0, y: 0, z: 1 + 0.1 * lin(s.a, s.b + 0.6, t) };
  ebene(ctx, cam, 1, '501 tuer', (c) => {
    holz(c, '501', -100, -100, 1600, 1280, [1520, 420, 900, 1.1], [80, 420, 760, 1100], { stark: 0.7, seed: 11 });
    form(c, rect(1486, -100, 30, 1280), '#07040e');
    form(c, rect(1500, -100, 320, 1280), '#4a3566', sh(1490, 0, 1640, 0, '#ffcf80', 0.95), sh(1840, 0, 1640, 0, '#1a1030', 0.9));
    form(c, rect(1800, -100, 300, 1280), V.nacht, sh(1790, 0, 1860, 0, V.dunkel, 0.8));
    form(c, rect(1490, -100, 13, 1280), '#ffe6a2', sh(0, -100, 0, 260, '#e08f3c', 0.7), sh(0, 1180, 0, 800, '#e08f3c', 0.7));
    halo(c, 1497, 470, 420, P.amber, 0.75, { flat: 1.6 });
    // Schatten von Klinke und Tuch, das Licht kommt von rechts durch den Spalt
    form(c, limb([[1130, 505], [900, 510], [480, 540]], [96, 66, 52], 30), 'rgba(9,4,18,.55)');
  });
  layer(ctx, cam, 1, (c) => {
    const z = 0.9 * Math.sin(t * 1.1);
    klinke(c, 1170, 470, 640, { nach: 'links', tuch: 1, t }); // NAHT: Umschläge, Knoten und Enden sind dieselben wie in 4.30
    if (traeger !== 'tuch') {
      const e = zug501(t, s); const T1 = tuchAuf(e);
      form(c, (q) => q.roundRect(T1.x - T1.b / 2 - 46, T1.y - T1.h / 2 + 40, T1.b, T1.h, 30), 'rgba(9,4,18,.5)');
      tuch501(c, { ...T1, winkel: T1.winkel + z * 0.5 }, t);
      const los = s.w('my rule') - 0.55;
      if (e > 0.6) stiche501(c, s2(lin(0.72, 0.97, e)), (k) => Math.sin(Math.PI * lin(los + 0.16 * k, los + 0.16 * k + 0.6, t)), z * 0.5); // die Stiche fangen nacheinander das Licht
      zipfel(c, KNOTEN1[0], KNOTEN1[1] + 6, 397, 66, { t, wind: 0.3, seed: 3, breit: 122 }); tuch(c, 'knoten', { x: KNOTEN1[0], y: KNOTEN1[1], gross: 160, enden: 0.01, t });
    }
  });
  // du, ganz nah davor, die Hand am Saum
  ebene(ctx, cam, 1.25, '501 du', (c) => {
    personF(c, 236, 2500, 2260, { ...du, back: 1, arms: 'none', away: 0.75, l: 0.06, r: 1, shade: 0.75 });
  }, 130);
  layer(ctx, cam, 1.25, (c) => {
    const bild = art('s5 501 hand', 760, 900, (q) => { const o = { look: WHO.du.look, side: 'right', pose: POSE.pinch, yaw: 150, roll: 62, l: 0.05, r: 1, top: 0.35, shade: 0.8 }; hand(q, 420, 200, 300, { ...o, elbow: [200, 724] }); });
    const e = traeger === 'tuch' ? 1 : zug501(t, s); c.drawImage(bild, 474 - 420 + 376 * (1 - e), 868 - 200 - 72 * (1 - e));
  });
}

// ══ 5.02 · der helle Parkplatz: dasselbe Tuch als Fähnchen ══
const SONNE2 = [1290, 392];
const STANGE2 = [[1064, 566], [1052, 330], [1066, 96]];
const FAHNE2 = { x: 812, y: 214, b: 490, h: 232, winkel: -4 };
const cam502 = (t, s) => fahrt(t, s, '5.02', '5.03', [-50, 50], [0, 0], [1, 1.07]);
const LEUTE2 = [[1536, 7, 520], [1668, 2, 492], [1806, 5, 538]];
function h502(ctx, t, s) {
  const cam = cam502(t, s);
  ebene(ctx, cam, 0.25, '502 himmel', (c) => {
    flaeche(c, '502 himmel', -100, -100, 2120, 760, (x, y) => 0.16 + 0.8 * fall(x, y, ...SONNE2, 760, 0.72, 1.3), [[0, '#241645'], [0.3, '#553064'], [0.55, '#a9546a'], [0.78, '#e8935a'], [1, '#ffd98c']]);
    form(c, (q) => q.arc(...SONNE2, 138, 0, 7), '#ffe9ac', orb(SONNE2[0], SONNE2[1], 138, '#fffbe2', 0.9));
    halo(c, ...SONNE2, 560, P.amber, 0.6);
  });
  ebene(ctx, cam, 0.45, '502 fern', (c) => {
    const random = prng(52);
    for (let x = -100; x < 2100;) { const w = 120 + 180 * random(); const h = 46 + 90 * random(); form(c, rect(x, 600 - h, w + 2, h + 30), '#4b2857', sh(x + (x < SONNE2[0] ? w + 60 : -60), 600 - h, x + w / 2, 600, '#e58a5c', 0.6)); x += w; }
    for (const [x, h] of [[210, 330], [640, 300], [1010, 270], [1560, 300], [1860, 350]]) { strich(c, [[x, 612], [x, 612 - h]], '#351b48', 9); strich(c, [[x - 52, 612 - h], [x + 52, 612 - h]], '#351b48', 9); for (const q of [-46, 46]) form(c, rect(x + q - 20, 612 - h, 40, 11), '#ffdf9a'); }
  });
  ebene(ctx, cam, 0.75, '502 platz', (c) => {
    flaeche(c, '502 asphalt', -100, 600, 2120, 600, (x, y) => 0.13 + 0.72 * fall(x, y, SONNE2[0] - (y - 600) * 0.5, 610, 620, 0.62, 1.2), [[0, '#170d2c'], [0.3, '#33204f'], [0.6, '#6d4260'], [0.85, '#c97f5a'], [1, '#ffcb80']]);
    for (let i = -9; i < 14; i++) { const [x0, x1] = [1000 + i * 92, 1000 + i * 340]; form(c, [[x0 - 3, 640], [x0 + 3, 640], [x1 + 13, 1200], [x1 - 13, 1200]], 'rgba(255,236,200,.42)'); }
    for (const [x, w, l] of [[120, 300, 'stahl'], [470, 290, 'pflaume'], [1660, 300, 'oliv'], [1960, 300, 'pflaume']]) { form(c, (q) => q.ellipse(x - 20, 668, w * 0.5, 11, 0, 0, 7), 'rgba(18,9,34,.6)'); auto(c, x, 668, w, { lack: l, nach: x < SONNE2[0] ? 1 : -1 }); }
  });
  ebene(ctx, cam, 1, '502 auto', (c) => {
    form(c, [[-120, 876], [1230, 872], [1060, 990], [-120, 1010]], 'rgba(16,8,32,.62)');
    auto(c, 500, 880, 1420, { lack: 'pflaume', nach: 1 });
    form(c, limb(STANGE2, [8, 6, 4], 30), '#3a2350', sh(1080, 0, 1060, 0, '#ffd98c', 0.9));
    form(c, (q) => q.arc(1066, 92, 11, 0, 7), GO.hell);
  });
  layer(ctx, cam, 1, (c) => {
    if (traeger !== 'tuch') {
      tuch(c, 'ausgebreitet', { ...FAHNE2, winkel: FAHNE2.winkel + 1.5 * Math.sin(t * 1.9), t: t * 2.2, wind: 1.1 });
      for (const y of [120, 300]) strich(c, [[1050, y - 6], [1068, y]], TU.tief, 9);
    }
    for (const [i, [x, n, h]] of LEUTE2.entries()) {
      const p = { ...crowd(n), t: t + i, flip: true, arms: i === 1 ? 'carry' : 'down', hold: i === 1 ? 0.5 : 1, nod: 0.18 + 0.12 * Math.sin(t * 1.2 + i * 2), l: x > SONNE2[0] ? 0.2 : 1, r: 1 };
      wurf(c, x, 880 + i * 8, h, [70 + (x - 1290) * 0.35, 175], (q) => personS(q, 0, 0, 1000, { look: flatLook('#170c2b'), hair: p.hair, flip: true }), 0.62);
      personS(c, x, 880 + i * 8, h, p);
    }
    wurf(c, 1298, 884, 540, [-40, 190], (q) => personS(q, 0, 0, 1000, { look: flatLook('#170c2b'), lean: 1, arms: 'open', act: 0.6 }), 0.62);
    personS(c, 1298, 884, 540, { ...du, t, lean: 0.95 + 0.05 * Math.sin(t * 1.1), arms: 'open', act: clamp(0.62 + 0.24 * Math.sin(t * 3.1)), nod: 0.15, l: 0.35, r: 1 });
  });
}
// 5.01 ⇒ 5.02: der Spalt, durch den das Licht fiel, geht auf. Die Tür schwingt nach links weg, das Tuch löst sich und ist das Fähnchen draußen
const nach502 = wird('tuch', (ctx, u, A, B, t, s) => {
  const e = q4(lin(0, 0.92, u));
  legt(ctx, B, [1330, 540], [mix(1497, 1330, e), 540], mix(1.14, 1, e));
  const z = 1.07; const [kante, rahmen] = [960 + (1492 - 960) * z, 960 + (1503 - 960) * z];
  const b = kante * Math.cos(e * Math.PI * 0.5);
  const n = 24; // das Türblatt dreht sich um die Angel links
  if (b > 2) for (let i = 0; i < n; i++) { const [a0, a1] = [i / n, (i + 1) / n]; const g = 1 + 0.28 * Math.sin(e * Math.PI * 0.5) * a0; ctx.drawImage(A, a0 * kante, 0, kante / n + 1, H, a0 * b - 260 * e * e, 540 - 540 * g, b / n + 1.5, H * g); }
  if (b > 2) form(ctx, rect(b - 260 * e * e - 10, -100, 26, 1300), '#2a1830', sh(b + 30 - 260 * e * e, 0, b - 12 - 260 * e * e, 0, '#ffdf9c', 0.8));
  const weg = 700 * c3i(lin(0.02, 0.8, u));
  if (weg < W - rahmen) ctx.drawImage(A, rahmen, 0, W - rahmen, H, rahmen + weg, 0, W - rahmen, H);
  const v = q4(lin(0.04, 1, u)); const cam = cam502(t, { r: s.r });
  const [fx, fy, fz] = ort(cam, 1, [FAHNE2.x, FAHNE2.y]);
  const [x, y] = bogenweg([960 + (TUCH1.x - 960) * 1.07, 540 + (TUCH1.y - 540) * 1.07], [fx, fy], v, 90);
  tuch(ctx, 'ausgebreitet', { x, y, b: mix(TUCH1.b * 1.07, FAHNE2.b * fz, v) * (1 - 0.18 * Math.sin(Math.PI * v)), h: mix(TUCH1.h * 1.07, FAHNE2.h * fz, v), winkel: mix(0, FAHNE2.winkel, v) - 34 * Math.sin(Math.PI * v), t: t * mix(1, 2.2, v), wind: mix(0.25, 1.1, v), falten: mix(0.7, 1, v) });
  const a = 1 - s2(lin(0.04, 0.3, u));
  if (a > 0) sicht(ctx, [TUCH1.x, TUCH1.y], [x, y], (TUCH1.b * 1.07 * (1 - 0.18 * Math.sin(Math.PI * v))) / TUCH1.b * mix(1, 0.92, v), (c) => stiche501(c, a), -34 * Math.sin(Math.PI * v) * RAD);
}, { lead: 0.42, dur: 1.15, aus: 0.1 });

// ══ 5.03 · die Wand: das Tuch liegt dem falschen Schatten um die Schultern, die kleinen Stiefel stehen ohne ══
const FUSS3 = 812; // hier stößt die Wand an den Boden
const MANN3 = { x: 760, y: 1250, h: 1190, b: 1.16 };
const cam503 = (t, s) => fahrt(t, s, '5.03', '5.04', [-34, 34], [8, -8], [1, 1.1]);
const drehPunkt = ([x, y]) => [MANN3.x + (x * MANN3.b * MANN3.h) / 1000, MANN3.y + (y * MANN3.h) / 1000];
const UMHANG3 = [[-46, -862], [0, -876], [46, -862], [112, -838], [172, -782], [206, -690], [236, -540], [252, -400], [160, -378], [80, -396], [0, -374], [-80, -396], [-160, -378], [-252, -400], [-236, -540], [-206, -690], [-172, -782], [-112, -838]].map(drehPunkt);
function wand503(c) {
  flaeche(c, '503 wand', -100, -100, 2120, FUSS3 + 100, (x, y) => 0.14 + 0.72 * fall(x, y, 900, 560, 980, 0.8, 1.4), [[0, '#0f0820'], [0.25, '#2a1840'], [0.5, '#5f3a5c'], [0.75, '#b0705c'], [1, '#f2be80']]);
  for (let i = 0; i < 16; i++) form(c, rect(-90 + i * 138, -100, 52, FUSS3 + 100), 'rgba(40,18,56,.13)'); // Streifentapete
  // die Tür ganz rechts, geschlossen
  form(c, rect(1566, 40, 560, FUSS3 - 40), '#2b1836', sh(1556, 0, 1640, 0, '#d79468', 0.8));
  holz(c, '503 tuer', 1612, 84, 500, FUSS3 - 84, [1500, 640, 560, 1.4], [1770, 1930], { stark: 0.6, seed: 31, aeste: 1 });
  flaeche(c, '503 boden', -100, FUSS3, 2120, 400, (x, y) => 0.1 + 0.62 * fall(x, y, 900, 900, 900, 0.34, 1.3), [[0, '#0d0718'], [0.3, '#2a1631'], [0.6, '#6a3f4c'], [1, '#c98a62']]);
  for (let i = -12; i < 13; i++) strich(c, [[960 + i * 130, FUSS3], [960 + i * 236, 1180]], 'rgba(16,8,26,.7)', 5);
  form(c, rect(-100, FUSS3 - 54, 1668, 56), '#6d4458', sh(0, FUSS3 - 60, 0, FUSS3 - 20, '#f0b880', 0.7), sh(0, FUSS3 + 6, 0, FUSS3 - 24, '#2a1636', 0.8));
}
/** Sein Schatten: auf dem Boden nach vorn, an der Fußleiste geknickt, dann aufrecht an der Wand */
const mann503 = (c) => blass(c, 0.72, (o) => o.drawImage(art('s5 503 mann', 1300, 1300, (q) => {
  const figur = (g) => { g.translate(MANN3.x, MANN3.y); g.scale((MANN3.b * MANN3.h) / 1000, MANN3.h / 1000); personF(g, 0, 0, 1000, { look: flatLook('#1c0e34'), arms: 'down', t: 0 }); };
  q.translate(-100, 0);
  drin(q, rect(0, 0, 1500, FUSS3), figur);
  drin(q, rect(0, FUSS3, 1500, 500), (g) => { g.transform(1, 0, -0.34, 0.62, 0.34 * FUSS3, FUSS3 * 0.38); figur(g); });
}), 100, 0));
function h503(ctx, t, s) {
  const cam = cam503(t, s);
  ebene(ctx, cam, 1, '503 wand', wand503);
  layer(ctx, cam, 1, (c) => {
    if (traeger !== 'nurboden') {
      mann503(c);
      const h = 214; // das Kind: nur die kleinen Stiefel und ihr kleiner Schatten
      drin(c, rect(1100, 0, 700, FUSS3), (o) => wurf(o, 1404, 896, h, [-40, 330], (q) => stiefelFlach(q, '#1c0e34'), 0.7));
      stiefel(c, 1392, 916, h, { sicht: 'vorn', l: 1, r: 0.3 });
    }
    if (traeger !== 'tuch' && traeger !== 'nurboden') {
      const eng = 0.04 * s2(lin(s.w('protecting') - 0.1, s.w('person') + 0.1, t)); const [mx, my] = drehPunkt([0, -640]);
      form(c, UMHANG3.map(([x, y]) => [x + 18, y + 20]), 'rgba(16,7,30,.42)');
      lappen(c, resample(UMHANG3, 120).map(([x, y]) => [mix(x, mx, eng), mix(y, my, eng)]), { t, licht: [0.2, 1] });
      const [kx, ky] = drehPunkt([0, -812]); tuch(c, 'knoten', { x: kx, y: ky, gross: 104, winkel: 82, t, wind: 0.14, enden: 0.55 });
    }
  });
}
/** Der Schatten der beiden Stiefel, 1000 hoch */
const stiefelFlach = (q, colour) => { for (const x of [-228, 228]) form(q, (c) => blob(c, [[x - 150, -990, 1], [x + 150, -990, 1], [x + 140, -520], [x + 196, -220], [x + 200, 0, 1], [x - 200, 0, 1], [x - 196, -220], [x - 140, -520]]), colour); };
// 5.02 ⇒ 5.03: die Kamera senkt den Blick auf den Boden, der Asphalt ist die Wand eines Flurs, das Fähnchen reißt sich los und legt sich dem Schatten um die Schultern
const nach503 = wird('tuch', (ctx, u, A, B, t, s) => {
  const e = q4(lin(0, 0.94, u));
  legt(ctx, B, [0, 0], [0, H * 0.8 * (1 - e)], 1);
  { const c = A.getContext('2d'); c.save(); c.resetTransform(); c.globalCompositeOperation = 'destination-out'; const g = c.createLinearGradient(0, A.height * 0.74, 0, A.height); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,1)'); c.globalAlpha = lin(0, 0.12, u); c.fillStyle = g; c.fillRect(0, A.height * 0.74, A.width, A.height * 0.26); c.restore(); }
  legt(ctx, A, [0, 0], [0, -H * e], 1, 1 - s2(lin(0.6, 0.9, u)));
  const v = s2(lin(0.1, 0.94, u)); const cam = cam503(t, { r: s.r }); const c2 = cam502(t, { r: s.r });
  const c = Math.cos(FAHNE2.winkel * RAD); const q = Math.sin(FAHNE2.winkel * RAD);
  const ecke = (px, py) => ort(c2, 1, [FAHNE2.x + px * c - py * q, FAHNE2.y + px * q + py * c]).slice(0, 2);
  const [b, h] = [FAHNE2.b / 2, FAHNE2.h / 2]; const f = [];
  for (let i = 0; i <= 12; i++) f.push(ecke(-b + (2 * b * i) / 12, -h + 12 * Math.sin(i * 0.8 + t * 6) * (1 - v)));
  for (let i = 0; i <= 12; i++) f.push(ecke(b - (2 * b * i) / 12, h + 12 * Math.sin(i * 0.8 + t * 6 + 1) * (1 - v)));
  const ziel = UMHANG3.map((p) => ort(cam, 1, p).slice(0, 2));
  const auf = Math.sin(Math.PI * v);
  const form_ = verwandelt(f, ziel, v).map(([x, y]) => [x + 60 * auf * Math.sin(y * 0.01 + t * 5), y - 130 * auf]);
  if (v > 0.5) form(ctx, form_.map(([x, y]) => [x + 18 + 40 * (1 - v), y + 20 + 40 * (1 - v)]), `rgba(16,7,30,${(0.42 * lin(0.5, 1, v)).toFixed(3)})`);
  lappen(ctx, form_, { t, licht: [mix(-0.5, 0.2, v), mix(-0.6, 1, v)] });
}, { lead: 0.5, dur: 1.25, aus: 0.12 });

// ══ 5.04 · das Tuch als Läufer vor den dreien, 5.05 eine Tafel wie für einen König ══
const S4 = stage({ x: 0.15, h: 2.35, d: 6.2, yh: 330, f: 1560 });
const DISK4 = [[420, 278, 142], [960, 222, 162], [1500, 278, 142]];
const LAUF4 = [-2.4, 9.5];
const cam504 = (t, s) => fahrt(t, s, '5.04', '5.06', [-14, 14], [14, -14], [1, 1.14]);
const laeufer = (z0, z1) => { const p = []; for (let i = 0; i <= 14; i++) p.push(S4.pt(-0.86, 0, mix(z0, z1, i / 14))); for (let i = 14; i >= 0; i--) p.push(S4.pt(0.86, 0, mix(z0, z1, i / 14))); return p; };
const HAUBEN4 = [[6.1, 'we', 'made it'], [2.9, 'w', 'hard'], [0.05, 'w', 'refuse']];
const haube4 = (t, s, i) => { const [z, , wort] = HAUBEN4[i]; const los = s.w(wort) - 0.35; return { u: q4(lin(los, los + 0.85, t)), z: mix(-4.6, z, q4(lin(los, los + 0.85, t))) }; };
/** du legst das Tuch hin und schiebst nach. her 0..1 = so weit bist du schon hereingekommen */
const du504 = (c, t, s, her = 1) => {
  const [x0, dy] = S4.pt(-1.72, 0, -0.2); const dx = x0 - 620 * (1 - her); const g = 1.72 * S4.k(-0.2);
  const schub = Math.max(...HAUBEN4.map((_, i) => Math.sin(Math.PI * haube4(t, s, i).u)));
  const legt_ = 1 - s2(lin(s.w('shortcut') + 0.1, s.w('after all') + 0.2, t));
  wurf(c, dx, dy, g, [-150, 60], (q) => personS(q, 0, 0, 1000, { look: flatLook('#0b0616'), bow: 0.18 + 0.45 * legt_ + 0.16 * schub, arms: 'pull' }), 0.7);
  personS(c, dx, dy, g, { ...du, t, bow: 0.18 + 0.45 * legt_ + 0.16 * schub, arms: 'pull', nod: 0.2 * (1 - legt_), l: 0.1, r: 1, shade: 0.6, ph: her * 1.5, amp: her < 1 ? 0.7 * Math.min(1, (1 - her) * 5) : 0 });
};
function h504(ctx, t, s) {
  const cam = cam504(t, s);
  ebene(ctx, cam, 0.5, '504 wand', (c) => {
    flaeche(c, '504 wand', -100, -100, 2120, 700, (x, y) => 0.12 + 0.62 * Math.max(...DISK4.map(([dx, dy, r]) => fall(x, y, dx, dy, r * 2.5, 1))), [[0, V.tief], [0.3, V.nacht], [0.55, '#1b2658'], [0.8, '#1f6a90'], [1, '#6fd3ee']]);
    for (let i = 0; i < 9; i++) { const x = -60 + i * 256; form(c, rect(x, -100, 34, 700), 'rgba(10,6,20,.5)', sh(x + (x < 960 ? 40 : -6), 0, x + 17, 0, '#6e5aa6', 0.4)); }
  });
  ebene(ctx, cam, 1, '504 boden', (c) => {
    flaeche(c, '504 boden', -100, 512, 2120, 700, (x, y) => 0.08 + 0.4 * fall(x, y, 960, 560, 1000, 0.3) + 0.34 * fall(x, y, 960, 900, 560, 0.8), [[0, V.tief], [0.3, '#1b1030'], [0.6, '#43294f'], [1, '#a8704e']]);
    for (let i = -14; i < 15; i++) strich(c, [S4.pt(i * 0.8, 0, 9.5), S4.pt(i * 0.8, 0, -3.6)], 'rgba(9,5,18,.75)', 4);
    form(c, rect(-100, 500, 2120, 22), '#3a2a66', sh(0, 498, 0, 526, '#74b9dc', 0.7));
    DISK4.forEach(([x, , r]) => halo(c, x, 540, r * 1.6, P.c2, 0.5, { flat: 0.2 }));
  });
  layer(ctx, cam, 0.7, (c) => DISK4.forEach(([x, y, r], i) => ki(c, KIS[i], x, y + 5 * Math.sin(t * 0.9 + i * 2), r, { t, name: 'unten', schrift: 38, neig: [0.05, 0, -0.05][i] })));
  if (traeger === 'laeufer') return;
  layer(ctx, cam, 1, (c) => {
    form(c, laeufer(...LAUF4).map(([x, y]) => [x + 10, y + 12]), 'rgba(8,4,16,.6)');
    lappen(c, laeufer(...LAUF4), { t: 0, licht: [0, -1], falten: [[[0.44, 0.02], [0.36, 0.5], [0.1, 1]], [[0.52, 0.02], [0.55, 0.5], [0.62, 1]]] });
    // Kerzen an beiden Seiten, sie gehen mit jedem Teller an
    for (const [i, z] of [6.1, 2.9, 0.05].entries()) for (const way of [-1, 1]) {
      const an = s2(lin(0.6, 1, haube4(t, s, i).u)); const hoch = s2(lin(0.3, 0.8, haube4(t, s, i).u));
      if (hoch <= 0) continue;
      const [x, y] = S4.pt(way * 1.32, 0, z); const k = S4.k(z);
      form(c, (q) => q.ellipse(x, y, 0.17 * k, 0.05 * k, 0, 0, 7), GO.dunkel, sh(x - way * 0.2 * k, y, x, y, GO.hell, 0.8));
      form(c, limb([[x, y], [x, y - 0.62 * k * hoch]], [0.035 * k, 0.03 * k], 20), GO.grund, sh(x - 0.05 * k, 0, x + 0.02 * k, 0, GO.licht, 0.8));
      form(c, rect(x - 0.04 * k, y - 0.86 * k * hoch, 0.08 * k, 0.25 * k * hoch), '#f3e6d0', sh(x - 0.05 * k, 0, x + 0.02 * k, 0, '#fffaf0', 0.8));
      if (an > 0) { const fy = y - 0.93 * k; halo(c, x, fy, 0.8 * k, P.amber, 0.75 * an * (0.95 + 0.05 * Math.sin(t * 7 + i + way))); form(c, (q) => q.ellipse(x, fy, 0.034 * k, 0.085 * k * an, 0.06 * Math.sin(t * 5 + i), 0, 7), P.g0); }
    }
    HAUBEN4.forEach((_, i) => { const o = haube4(t, s, i); if (o.u > 0 && !(traeger === 'haube' && i === 2)) { const [x, y] = S4.pt(0, 0.02, o.z); if (y < 1500) haube(c, x, y, 1.42 * S4.k(o.z)); } });
    du504(c, t, s);
  });
}
// 5.03 ⇒ 5.04: der Knoten geht auf, die Fußleiste steigt und ist die Hallenkante, der Umhang streckt sich zum Läufer vor den dreien
const nach504 = wird('laeufer', (ctx, u, A, B, t, s) => {
  const e = q4(lin(0, 0.9, u));
  let boden; ohne('nurboden', () => { boden = foto('boden', (c) => h503(c, t, { r: s.r, w: s.w, a: s.a, b: s.b })); });
  void A;
  // die Fußleiste steigt hoch und ist die Kante der Halle
  const [, l3] = ort(cam503(t, { r: s.r }), 1, [960, FUSS3]); const [, l4] = ort(cam504(t, { r: s.r }), 1, [960, 512]); const linie = mix(l3, l4, e);
  ctx.drawImage(boden, 0, 0, W, l3, 0, linie - l3, W, l3 + 1); ctx.drawImage(boden, 0, l3, W, H - l3, 0, linie, W, H - linie);
  const b = s2(lin(0.12, 0.7, u));
  const ab = mix(-60, linie + 2, s2(lin(0.06, 0.56, u))); // die Rückwand der Halle senkt sich wie eine Kulisse
  if (ab > 0) drin(ctx, rect(-10, -10, W + 20, ab + 10), (c) => { c.drawImage(B, 0, 0, W, 3, 0, -2, W, Math.max(3, linie - l4 + 3)); c.drawImage(B, 0, 0, W, l4, 0, linie - l4, W, l4 + 1); });
  if (ab < linie) form(ctx, rect(-10, ab, W + 20, 46), null, sh(0, ab, 0, ab + 46, '#0a0614', 0.8));
  blass(ctx, b, (c) => c.drawImage(B, 0, l4, W, H - l4, 0, linie, W, H - l4));
  const v = s2(lin(0.06, 0.92, u)); const c3 = cam503(t, { r: s.r }); const c4 = cam504(t, { r: s.r });
  const von = UMHANG3.map((p) => ort(c3, 1, p).slice(0, 2)); const nach = laeufer(...LAUF4).map((p) => ort(c4, 1, p).slice(0, 2));
  lappen(ctx, verwandelt(von, nach, v), { t: t * (1 - v), licht: [mix(0.2, 0, v), mix(1, -1, s2(lin(0.3, 0.8, u)))] });
  layer(ctx, c4, 1, (c) => du504(c, t, s, q4(lin(0.1, 0.95, u)))); // du kommst als Ganzes herein, das Tuch in den Händen
}, { lead: 0.42, dur: 1.15, aus: 0.14, bisA: -1 });

// ══ 5.06 · die Tafel ganz nah: Kameras wie Austern, Telefone als Berg, 5.07 das winzige Haus voller Mikrofone ══
const TELLER6 = [{ x: 610, y: 742, w: 860 }, { x: 1560, y: 726, w: 800 }, { x: 2480, y: 752, w: 960 }];
const cam506 = (t, s) => { const u = kf(t, [[s.r('5.06') + 0.95, 0], [s.r('5.06') + 2.3, 1, q4], [s.r('5.07') + 0.18, 1], [s.r('5.07') + 1.25, 2, q4]]); const v = lin(s.r('5.06') - 0.4, s.r('5.08') + 0.6, t); return { x: (u < 1 ? mix(-40, 640, u) : mix(640, 1520, u - 1)) + 60 * v, y: 0, z: mix(1, 1.08, v) }; };
const HAUS6 = { x: 2480, y: 738, w: 560 };
const karte6 = (c, x, y, w, zeilen, an) => { // eine Menükarte, die vor dem Teller steht
  if (an <= 0) return;
  const h = 30 + zeilen.length * 46;
  scaled(c, x, y, 1, (q) => {
    q.scale(1, Math.max(0.02, an));
    form(q, [[-w / 2 + 14, 6], [w / 2 + 26, 6], [w / 2, -8], [-w / 2, -8]], 'rgba(6,3,14,.55)');
    form(q, [[-w / 2, 0], [w / 2, 0], [w / 2 - 6, -h], [-w / 2 + 6, -h]], P.paper, sh(-w / 2, -h, w * 0.2, 0, '#fffaf0', 0.9), sh(w / 2, 0, w * 0.1, -h * 0.3, '#b69a94', 0.8));
    strich(q, [[-w / 2 + 16, -10], [w / 2 - 16, -10]], GO.grund, 3);
    zeilen.forEach((z, i) => type(q, z, 0, -h + 48 + i * 44, { size: 34, font: 'sans', weight: 700, sp: 3, align: 'center', color: '#2b1a3c' }));
  });
};
function h506(ctx, t, s) {
  const cam = cam506(t, s);
  layer(ctx, cam, 0.35, (c) => {
    c.drawImage(art('s5 506 hinten', 2700, 900, (q) => {
      q.translate(200, 100);
      flaeche(q, '506 wand', -200, -100, 2700, 900, (x, y) => 0.1 + 0.5 * Math.max(fall(x, y, 330, 170, 420), fall(x, y, 1010, 90, 440), fall(x, y, 1700, 170, 420)) + 0.12 * (y / 800), [[0, V.tief], [0.3, V.nacht], [0.55, '#1b2658'], [0.8, '#1f6a90'], [1, '#6fd3ee']]);
    }), -200, -100);
    KIS.forEach((name, i) => ki(c, name, [330, 1010, 1700][i], [150, 80, 150][i] + 6 * Math.sin(t * 0.8 + i), [170, 190, 170][i], { t, name: null, licht: 0.8 }));
  });
  layer(ctx, cam, 1, (c) => {
    c.drawImage(art('s5 506 tisch', 3700, 620, (q) => {
      q.translate(200, -560);
      flaeche(q, '506 platte', -200, 560, 3700, 620, (x, y) => 0.16 + 0.5 * Math.max(fall(x, y, 560, 700, 620, 0.5), fall(x, y, 1560, 700, 620, 0.5), fall(x, y, 2480, 700, 700, 0.5)) - 0.1 * lin(900, 1150, y), [[0, '#0d0716'], [0.3, '#2c1628'], [0.6, '#6a3c38'], [0.85, '#b3764a'], [1, '#e8b56e']]);
      form(q, rect(-200, 556, 3700, 10), '#c98f58');
      form(q, rect(-200, 640, 3700, 250), TU.dunkel, sh(0, 630, 0, 800, TU.grund, 0.9), sh(0, 900, 0, 800, '#8a4f18', 0.8)); // der Läufer längs über den Tisch
      for (const y of [654, 874]) strich(q, [[-200, y], [3500, y]], 'rgba(255,231,155,.55)', 5);
      const random = prng(66); for (let i = 0; i < 26; i++) { const x = -150 + 3500 * random(); strich(q, spline([[x, 660], [x + 26, 760], [x - 10, 872]], 10), 'rgba(125,68,19,.35)', 8 + 8 * random()); }
    }), -200, 560);
    TELLER6.forEach((o, i) => {
      const [vx] = ort(cam, 1, [o.x, o.y]); if (vx < -700 || vx > 2620) return;
      c.save();
      const an = [1, at(t, s.w('every', 1) - 0.1, 0.8, s2), at(t, s.w('microphone') - 0.25, 0.9, s2)][i];
      haube(c, o.x, o.y, o.w, { nur: 'teller' });
      if (i === 0) c.drawImage(art('s5 506 austern', 1000, 560, (q) => {
        q.translate(500, 420); const random = prng(8);
        for (let k = 0; k < 90; k++) { const a = random() * Math.PI * 2; const r = Math.sqrt(random()); const [x, y] = [Math.cos(a) * r * 370, Math.sin(a) * r * 46 - 14]; const b = 18 + 26 * random(); form(q, [[x - b, y + 6], [x - b * 0.4, y - b * 0.7], [x + b * 0.5, y - b * 0.6], [x + b, y + 4], [x + b * 0.2, y + b * 0.5]], '#8fb7dc', sh(x - b, y - b, x + b * 0.3, y + b * 0.3, '#eefaff', 0.9), sh(x + b, y + b, x, y, '#39539c', 0.7)); }
        for (const [x, y, w, a] of [[-250, -86, 220, -0.26], [250, -86, 220, 0.26], [0, -148, 240, 0], [-128, -18, 262, -0.1], [142, -14, 262, 0.12]]) auster(q, x, y, w, a);
      }), o.x - 500, o.y - 420);
      if (i === 1) {
        const berg = [[-250, -30, 270, -1.35], [250, -34, 270, 1.28], [-60, -30, 280, 1.5], [90, -92, 270, -1.42], [-170, -98, 265, 1.2], [170, -150, 260, 1.05], [-70, -168, 262, -0.95], [40, -236, 270, 0.34], [-150, -204, 240, -0.4]];
        const eng = mix(0.76, 1, s2(lin(s.w('every', 1) - 0.32, s.w('every', 1) + 0.1, t))); berg.forEach(([x, y, h, a], k) => { const da = an * 1; telefon(c, o.x + x * eng, o.y + y, h * mix(0.9, 1, eng), a, da * s2(lin(0.2 + 0.07 * k, 0.45 + 0.07 * k, an)) * (0.92 + 0.08 * Math.sin(t * 2 + k)), k); });
        halo(c, o.x, o.y - 130, 460, P.c2, 0.4 * an, { flat: 0.7 });
      }
      if (i === 2 && traeger !== 'haus') {
        const w = HAUS6.w;
        puppenhaus(c, HAUS6.x, HAUS6.y, w, { mikros: lin(s.w('microphone') + 0.05, s.w('every home') + 0.2, t), pendel: (k) => 0.13 * Math.sin(t * 1.7 + k * 1.1) });
      }
      const auf = i === 0 ? c3i(lin(s.a + 0.32, s.a + 0.98, t)) : c3i(lin([0, s.w('every', 1) - 0.32, s.w('microphone') - 0.4][i], [0, s.w('every', 1) + 0.25, s.w('microphone') + 0.16][i], t));
      if (!(traeger === 'haube' && i === 0)) haube(c, o.x, o.y, o.w, { nur: 'haube', auf, kipp: 0.16 * auf });
      c.restore();
    });
    karte6(c, 610, 872, 400, ['EVERY CAMERA'], at(t, s.w('camera') - 0.25, 0.45, (x) => bk(x, 1.2)) * (1 - s2(lin(s.r('5.06') + 0.92, s.r('5.06') + 1.2, t))));
    karte6(c, 1560, 862, 380, ['EVERY PHONE'], at(t, s.w('phone') - 0.4, 0.4, (x) => bk(x, 1.2)) * (1 - s2(lin(s.r('5.07') + 0.16, s.r('5.07') + 0.42, t))));
    karte6(c, 2480, 882, 690, ['A MICROPHONE IN EVERY HOME'], at(t, s.w('microphone') + 0.1, 0.45, (x) => bk(x, 1.2)));
  });
}
// 5.04 ⇒ 5.06: die vorderste Haube kommt so nah, dass sie halb so breit ist wie das Bild, dann hebt sie sich
const nach506 = wird('haube', (ctx, u, A, B, t, s) => {
  const e = q4(lin(0, 0.9, u)); const c4 = cam504(t, { r: s.r }); const c6 = cam506(t, { r: s.r });
  const [ax, ay, az] = ort(c4, 1, S4.pt(0, 0.02, HAUBEN4[2][0])); const aw = 1.42 * S4.k(HAUBEN4[2][0]) * az;
  const [bx, by, bz] = ort(c6, 1, [TELLER6[0].x, TELLER6[0].y]); const bw = TELLER6[0].w * bz;
  const nah = Math.sin(Math.PI * lin(0.08, 0.92, u)) ** 2; const w = Math.exp(mix(Math.log(aw), Math.log(bw), e)) * (1 + 0.62 * nah); const [x, y] = [mix(ax, bx, e), mix(ay, by, e) + 150 * nah]; // ganz nah heran, hinter der Haube wechselt der Tisch
  legt(ctx, A, [ax, ay], [x, y], w / aw);
  const kante = mix(H + 30, -30, s2(lin(0.3, 0.78, u))); // die Tischkante steigt durchs Bild: darüber noch die Halle, darunter schon der Tisch
  if (kante < H) { drin(ctx, rect(-10, kante, W + 20, H + 40), () => legt(ctx, B, [bx, by], [bx, by], 1)); form(ctx, rect(-10, kante - 60, W + 20, 60), null, sh(0, kante, 0, kante - 60, '#0a0614', 0.75)); form(ctx, rect(-10, kante - 6, W + 20, 14), GO.grund, sh(0, kante - 8, 0, kante + 6, GO.licht, 0.9)); }
  haube(ctx, x, y, w);
}, { lead: 0.5, dur: 1.0, aus: 0.12, abB: 0.29 });

// ══ 5.08 · das winzige Haus unter der Glasglocke, nur eine Scheibe beugt sich darüber. 5.09 das Oberlicht, 5.10 keiner sagt ja ══
const HAUS8 = { x: 800, y: 790, w: 500 };
const GEM8 = { x: 1430, y: 270, r: 300 };
const cam508 = (t, s) => { const v = lin(s.r('5.08') - 0.4, s.r('5.11') + 0.6, t); const z = s2(lin(s.r('5.10') - 0.3, s.r('5.10') + 1.0, t)); return { x: mix(-30, 34, v), y: mix(8, -8, v), z: mix(1, 1.13, v) - 0.05 * z }; };
const glockenrand = (x, y) => [[x - 372, y, 1], [x - 376, y - 300], [x - 330, y - 500], [x - 180, y - 640], [x, y - 676], [x + 180, y - 640], [x + 330, y - 500], [x + 376, y - 300], [x + 372, y, 1]];
function glocke8(ctx, x, y, t, spiegel) {
  form(ctx, (q) => blob(q, glockenrand(x, y)), 'rgba(143,230,255,.05)', sh(x + 390, y - 420, x + 190, y - 330, 'rgba(170,236,255,.75)', 0.75), sh(x - 392, y - 300, x - 270, y - 300, 'rgba(120,150,230,.6)', 0.6));
  strich(ctx, spline(glockenrand(x, y).map(([a, b]) => [a, b]), 90), 'rgba(170,232,250,.5)', 6);
  strich(ctx, spline([[x - 330, y - 180], [x - 332, y - 340], [x - 286, y - 480], [x - 190, y - 578]], 20), 'rgba(236,252,255,.42)', 11);
  strich(ctx, spline([[x + 214, y - 590], [x + 300, y - 490], [x + 342, y - 330]], 16), 'rgba(236,252,255,.75)', 16);
  strich(ctx, spline([[x + 348, y - 270], [x + 352, y - 150]], 6), 'rgba(236,252,255,.5)', 11);
  form(ctx, (q) => q.arc(x, y - 704, 34, 0, 7), '#8fc4dc', sh(x + 30, y - 740, x - 10, y - 700, '#ffffff', 0.95), sh(x - 34, y - 680, x, y - 700, '#22407c', 0.8));
  if (spiegel > 0) KIS.forEach((name, i) => { // die drei im Glas
    const u = s2(clamp(spiegel * 1.6 - 0.3 * i)); if (u <= 0) return;
    blass(ctx, 0.82 * u, (c) => ki(c, name, x + [-196, 6, 206][i], y - [470, 556, 470][i] + 10 * (1 - u), [50, 56, 50][i], { t, wach: 1, licht: 0.5, neig: [-0.35, 0, 0.35][i] }));
  });
}
function h508(ctx, t, s) {
  const cam = cam508(t, s);
  ebene(ctx, cam, 0.5, '508 raum', (c) => {
    flaeche(c, '508 raum', -100, -100, 2120, 1000, (x, y) => 0.2 + 0.62 * fall(x, y, GEM8.x, GEM8.y, 680, 0.9) + 0.24 * fall(x, y, 420, 420, 520), [[0, V.tief], [0.28, V.nacht], [0.5, '#2a1c50'], [0.75, '#2a5a86'], [1, '#79d6ee']]);
    // Kopfhörer am Haken, seit Jahren von niemandem benutzt
    form(c, rect(238, 236, 96, 26), '#3a2a66', sh(340, 0, 250, 0, '#9fd8ee', 0.8)); strich(c, [[286, 256], [286, 296]], '#b9a6e0', 10);
    strich(c, spline([[196, 474], [204, 360], [286, 292], [368, 360], [376, 474]], 30), '#34265c', 32); strich(c, spline([[206, 440], [214, 364], [286, 300], [358, 360], [368, 440]], 30), '#8fc4e0', 8);
    for (const x of [192, 380]) { form(c, (q) => q.roundRect(x - 36, 440, 72, 128, 30), '#3a2a66', sh(x + 40, 440, x - 16, 510, '#9fd8ee', 0.9), sh(x - 40, 570, x, 520, '#1a1036', 0.8)); }
    strich(c, spline([[380, 566], [392, 640], [340, 700], [356, 790]], 16), '#34265c', 11);
    for (const [a, b] of [[[334, 262], [420, 210]], [[334, 262], [404, 318]], [[376, 236], [372, 294]], [[352, 250], [350, 276]]]) strich(c, [a, b], 'rgba(170,190,230,.22)', 2.4); // Spinnweben
  });
  ebene(ctx, cam, 1, '508 tisch', (c) => {
    flaeche(c, '508 tisch', -100, 800, 2120, 400, (x, y) => 0.12 + 0.6 * fall(x, y, 1000, 830, 560, 0.34), [[0, '#0c0716'], [0.35, '#23153a'], [0.7, '#3f4a7c'], [1, '#86cfe4']]);
    form(c, (q) => q.ellipse(HAUS8.x - 60, 858, 560, 54, 0, 0, 7), 'rgba(5,3,12,.55)');
    form(c, (q) => q.ellipse(HAUS8.x, 822, 470, 62, 0, 0, 7), '#3a1f2e', sh(HAUS8.x + 470, 800, HAUS8.x, 850, '#c79a8a', 0.8));
    form(c, (q) => q.ellipse(HAUS8.x, 796, 470, 62, 0, 0, 7), '#5e3540', sh(HAUS8.x + 470, 760, HAUS8.x - 60, 820, '#bfe2ea', 0.75), sh(HAUS8.x - 480, 830, HAUS8.x - 60, 800, '#231226', 0.9));
  });
  layer(ctx, cam, 1, (c) => {
    lichtkegel(c, [GEM8.x - 130, GEM8.y + 60], 150, [HAUS8.x - 330, 800], [HAUS8.x + 300, 470], { kraft: 0.55, farbe: P.c1, weit: 1.15 });
    const an = at(t, s.w('people') - 0.05, 0.5, s2);
    if (an > 0) { halo(c, HAUS8.x, 800, 300 * an, P.amber, 0.7 * an, { flat: 0.32 }); }
    if (traeger !== 'haus') {
      puppenhaus(c, HAUS8.x, HAUS8.y, HAUS8.w, { front: 1, dach: 1, tuer: an });
      if (an > 0) faecher(c, HAUS8.x, HAUS8.y + 2, 210, { an, flach: 0.24 });
      glocke8(c, HAUS8.x, HAUS8.y + 14, t, lin(s.w('I expected') - 0.1, s.w('at least') + 0.7, t));
    }
  });
  if (traeger !== 'gemini') layer(ctx, cam, 1.15, (c) => {
    const vor = s2(lin(s.r('5.08') + 0.1, s.w('only') + 0.3, t));
    ki(c, 'gemini', GEM8.x - 10 * vor, GEM8.y + 14 * vor + 4 * Math.sin(t * 0.8), GEM8.r, { t, dreh: -0.42, neig: -0.16 - 0.1 * vor, denkt: 0.8 * at(t, s.w('only you') - 0.1, 0.5, s2), name: null });
  });
  // 5.10: du beugst dich vor und wartest auf ein Ja
  const da = q4(lin(s.r('5.10') - 0.35, s.r('5.10') + 0.75, t));
  if (da > 0) layer(ctx, cam, 1.3, (c) => personS(c, mix(-560, 96, da), 1690, 1420, { ...du, t, bow: 0.1 + 0.2 * da + 0.02 * Math.sin(t), arms: 'down', nod: 0.1, l: 0.02, r: 0.95, shade: 0.75 }));
}
// 5.07 ⇒ 5.08: das Haus bleibt stehen, seine Front klappt zu, das Dach landet, die Glasglocke senkt sich darüber
const nach508 = wird('haus', (ctx, u, A, B, t, s) => {
  const e = q4(lin(0, 0.75, u)); const c6 = cam506(t, { r: s.r }); const c8 = cam508(t, { r: s.r });
  const [ax, ay, az] = ort(c6, 1, [HAUS6.x, HAUS6.y]); const [bx, by, bz] = ort(c8, 1, [HAUS8.x, HAUS8.y]);
  const w = mix(HAUS6.w * az, HAUS8.w * bz, e); const [x, y] = [mix(ax, bx, e), mix(ay, by, e)];
  legt(ctx, A, [ax, 0], [x, 0], 1);
  
  legt(ctx, B, [bx, by], [x, y], Math.max(1, w / (HAUS8.w * bz)), s2(lin(0.12, 0.62, u)));
  puppenhaus(ctx, x, y, w, { front: s2(lin(0.1, 0.55, u)), dach: c3o(lin(0.28, 0.66, u)), mikros: 1, pendel: (k) => 0.13 * Math.sin(t * 1.7 + k * 1.1) });
  const g = c3o(lin(0.5, 1, u));
  if (g > 0) sicht(ctx, [HAUS8.x, HAUS8.y + 14], [x, y + 14 * bz - 900 * (1 - g)], bz, (c) => glocke8(c, HAUS8.x, HAUS8.y + 14, t, 0));
}, { lead: 0.45, dur: 1.25, aus: 0.08, abB: 0.11 });

// ══ 5.11 · unter dem Plakat: die alte Straße mit seinen eigenen Worten ══
const S11 = stage({ x: 0, h: 1.75, d: 6.4, yh: 520, f: 1450 });
const GEM11 = { x: 1500, y: 300, r: 176 };
const lichter12 = (g, i, y, a) => { const [x, , w] = AUGEN[i]; if (a > 0.02) lichtkegel(g, [x, y + 40], w * 0.24, [x - 330, 960], [x + 330, 960], { kraft: 0.8 * a, weit: 1.15 }); };
const cam511 = (t, s) => { const v = lin(s.r('5.11') - 0.5, s.r('5.12') + 0.6, t); return { x: mix(-26, 22, v), y: 0, z: mix(1, 1.09, v) }; };
function strasse11(c, schrift = true) {
  flaeche(c, '511 himmel', -140, -140, 2200, 700, (x, y) => 0.14 + 0.6 * fall(x, y, 960, 560, 900, 0.5) + 0.2 * fall(x, y, GEM11.x, GEM11.y, 420), [[0, '#070a22'], [0.35, '#101c4c'], [0.65, '#1d4a7c'], [1, '#5ec4dc']]);
  strassenzug(c, S11, { seite: -1, x: 6.6, von: -3, bis: 60, seed: 4, warm: null, ton: ['blau', 'pflaume', 'schiefer'] });
  strassenzug(c, S11, { seite: 1, x: 6.6, von: -3, bis: 60, seed: 9, warm: null, ton: ['pflaume', 'blau', 'petrol'] });
  flaeche(c, '511 strasse', -140, 520, 2200, 700, (x, y) => 0.1 + 0.62 * fall(x, y, 900, 720, 780, 0.42) + 0.1 * fall(x, y, 960, 530, 600, 0.1), [[0, '#080a1e'], [0.35, '#141f48'], [0.65, '#23527c'], [1, '#7ed0e2']]);
  for (const way of [-1, 1]) { form(c, [S11.pt(way * 5.2, 0, 60), S11.pt(way * 5.2, 0, -3.6), S11.pt(way * 7.4, 0, -3.6), S11.pt(way * 7.4, 0, 60)], '#1c2450', sh(...S11.pt(way * 5, 0, 2), ...S11.pt(way * 7, 0, 2), '#4f86ac', 0.55)); strich(c, [S11.pt(way * 5.2, 0, 60), S11.pt(way * 5.2, 0, 8), S11.pt(way * 5.2, 0, -3.6)], '#7fb0c8', 4); }
  if (schrift) {
    const zeile = (text, z0, z1, b) => { const o = kreide(text, 210, { farbe: '#dff4f4', art: 'farbe', weight: 700 }); bodenbild(c, S11, o.picture, [-b, b], [z0, z1], { a: 0.95 }); };
    zeile('“Deploy total', 3.5, 8.6, 3.9);
    zeile('public surveillance.”', 0.62, 3.1, 4.0);
  }
}
/** Zerrissene Papierkante: Rest des Plakats oben, unten und an den Seiten */
const RISS = memo('s5 riss', () => { const random = prng(511); const p = []; const kante = (n, f) => { for (let i = 0; i < n; i++) p.push(f(i / n, 26 * random() + 30 * random() * (i % 3 === 0 ? 1 : 0))); };
  kante(34, (v, r) => [150 + 1620 * v, 34 + r + 26 * Math.sin(v * 9)]); kante(18, (v, r) => [1836 - r - 40 * Math.sin(v * 5), 60 + 860 * v]); kante(34, (v, r) => [1780 - 1640 * v, 1004 - r + 22 * Math.sin(v * 8)]); kante(18, (v, r) => [66 + r + 34 * Math.sin(v * 6), 960 - 890 * v]); return p; });
function plakatrest(c, weit = 1) {
  const mitte = RISS.map(([x, y]) => [960 + (x - 960) * weit, 540 + (y - 540) * weit]);
  const aussen = RISS.map(([x, y], i) => [960 + (x - 960) * weit + 13 * Math.sin(i * 2.3), 540 + (y - 540) * weit + 11 * Math.cos(i * 1.7)]);
  const loch = (points, d = 0) => (q) => { q.rect(-300, -300, 2520, 1680); points.forEach(([x, y], i) => { const [px, py] = [960 + (x - 960) * (1 - d), 540 + (y - 540) * (1 - d)]; i ? q.lineTo(px, py) : q.moveTo(px, py); }); q.closePath(); };
  const fuell = (points, d, colour) => { c.fillStyle = colour; c.beginPath(); loch(points, d)(c); c.fill('evenodd'); };
  fuell(aussen, 0.05, 'rgba(4,4,18,.35)'); fuell(aussen, 0.022, '#efe4d2'); fuell(mitte, 0.0, '#2a1a49');
  c.save(); c.beginPath(); loch(mitte, 0)(c); c.clip('evenodd');
  form(c, rect(-300, -300, 2520, 1680), null, orb(1500, 250, 900, '#3a5a8c', 0.7), sh(-200, 1100, 500, 500, V.tief, 0.8));
  c.restore();
}
function h511(ctx, t, s) {
  const cam = cam511(t, s);
  ebene(ctx, cam, 1, '511 strasse', (c) => strasse11(c), 140);
  const aus = 1 - 0.75 * s2(lin(s.w('told') - 0.05, s.w('not to') + 0.45, t));
  layer(ctx, cam, 1, (c) => {
    const k = 0.8 + 0.2 * Math.sin(t * 0.7);
    lichtkegel(c, [548, 330], 60, [340 + 60 * k, 905], [1560 + 60 * k, 660], { kraft: 0.95 * aus, weit: 1.2 });
    kamera(c, 368, 250, 560, { yaw: 48 + 3 * Math.sin(t * 0.7), pitch: 20, von: 12, auge: aus, kuehl: 0.8, halter: { art: 'arm', nach: [-420, 40] }, t });
    if (traeger !== 'gemini') ki(c, 'gemini', GEM11.x, GEM11.y + 4 * Math.sin(t * 0.8), GEM11.r, { t, dreh: -0.5, neig: 0.14, name: 'unten', schrift: 42 });
  });
  if (traeger !== 'riss' && traeger !== 'gemini') layer(ctx, cam, 1.4, (c) => c.drawImage(art('s5 511 plakat', 2320, 1480, (q) => { q.translate(200, 200); plakatrest(q); }), -200, -200));
}
// 5.10 ⇒ 5.11: das Bild ist nur ein Plakat, es reißt in Bahnen ab, darunter liegt das ältere. Die Gemini-Scheibe bleibt
const nach511 = wird('gemini', (ctx, u, A, B, t, s) => {
  ctx.drawImage(B, 0, 0, W, H);
  { const cam = cam511(t, { r: s.r }); layer(ctx, cam, 1.4, (c) => c.drawImage(art('s5 511 plakat', 2320, 1480, (q) => { q.translate(200, 200); plakatrest(q); }), -200, -200)); }
  const random = prng(77); const grenze = [0, 1, 2, 3, 4, 5].map((k) => Array.from({ length: 25 }, (_, i) => [k === 0 ? -80 : k === 5 ? W + 80 : k * 384 + 60 * Math.sin(k * 2 + i * 0.4) + 34 * (random() - 0.5), -20 + (i * (H + 40)) / 24]));
  for (const k of [3, 1, 4, 0, 2]) {
    const los = [0.1, 0.03, 0.26, 0.0, 0.14][k]; const v = lin(los, los + 0.62, u); if (v >= 1) continue;
    const e = c3i(v); const [dx, dy, rot] = [[-160, -40, 60, 40, 180][k] * e, 1500 * e, [0.24, -0.16, 0.14, -0.2, 0.26][k] * e];
    const umriss = [...grenze[k], ...grenze[k + 1].toReversed()];
    ctx.save(); ctx.translate(960 + dx, -100 + dy); ctx.rotate(rot); ctx.translate(-960, 100);
    if (v > 0) { form(ctx, umriss.map(([x, y]) => [x + 26 * lin(0, 0.3, v), y + 20 * lin(0, 0.3, v)]), 'rgba(5,4,18,.45)'); ctx.globalAlpha *= 1; strich(ctx, grenze[k + 1], '#efe4d2', 22 * lin(0, 0.15, v)); strich(ctx, grenze[k], '#efe4d2', 22 * lin(0, 0.15, v)); }
    drin(ctx, umriss, (c) => c.drawImage(A, 0, 0, W, H));
    ctx.restore();
  }
  const e = q4(lin(0.05, 0.95, u)); const [ax, ay, az] = ort(cam508(t, { r: s.r }), 1.15, [GEM8.x - 10, GEM8.y + 14 + 4 * Math.sin(t * 0.8)]); const [bx, by, bz] = ort(cam511(t, { r: s.r }), 1, [GEM11.x, GEM11.y + 4 * Math.sin(t * 0.8)]);
  ki(ctx, 'gemini', mix(ax, bx, e), mix(ay, by, e), mix(GEM8.r * az, GEM11.r * bz, e), { t, dreh: mix(-0.42, -0.5, e), neig: mix(-0.26, 0.14, e), denkt: 0.8 * (1 - e) });
}, { lead: 0.48, dur: 1.2, aus: 0.1 });

// ══ 5.12 · THUMBNAIL C: drei riesige Lider senken sich. 5.13 dicke Wände dazwischen, 5.14 auch Gemini schläft ══
const AUGEN = [[322, 330, 590], [960, 300, 640], [1598, 330, 590]];
const cam512 = (t, s) => { const v = lin(s.r('5.12') - 0.4, s.r('5.13') + 1.2, t); const w = lin(s.r('5.13'), s.r('5.15') + 0.6, t); return { x: 0, y: mix(14, -6, v), z: mix(1.05, 1, v) + 0.05 * w }; };
const lid12 = (t, s, i) => { const o = s.r('5.12'); const los = o + 0.1 + 0.1 * i; const zu = o + 1.0 + 0.06 * i; return clamp(kf(t, [[los, 0], [los + 0.3, 0.07, s2], [zu, 1.0, (x) => x * x * (3 - 2 * x)]]) - 0.03 * ring(t - zu, 2.6, 5)); };
const WAND12 = [15, 641, 1279, 1905];
function wand12(c, x, unten, u) { // eine schwere Mauer fährt von oben herunter
  const y = mix(-1000, unten, u); const b = 46;
  form(c, rect(x - b, y - 1100, 2 * b, 1100), '#3a2a5e', sh(x - b - 6, 0, x + b * 0.4, 0, '#8a72b8', 0.7), sh(x + b, 0, x - b * 0.2, 0, '#150c28', 0.9), sh(0, y + 10, 0, y - 300, '#c98f58', 0.35));
  for (let k = 0; k < 14; k++) box(c, x - b, y - 60 - k * 78, 2 * b, 4, 'rgba(12,6,26,.55)');
  for (let k = 0; k < 13; k++) box(c, x - b + (k % 2 ? 58 : 30), y - 60 - k * 78 - 74, 4, 74, 'rgba(12,6,26,.45)');
  form(c, rect(x - b - 10, y - 20, 2 * b + 20, 22), '#2a1c48', sh(x - b, 0, x + b, 0, '#8a72b8', 0.6));
}
function h512(ctx, t, s) {
  const cam = cam512(t, s); const zu = [0, 1, 2].map((i) => lid12(t, s, i)); const wach = 1 - (zu[0] + zu[1] + zu[2]) / 3;
  const nah = q4(lin(s.w('Even') - 0.35, s.w('Gemini', 0) + 0.35, t)); // 5.14: hinein in den Raum von Gemini
  const blick = (draw) => (nah > 0 ? sicht(ctx, [mix(960, AUGEN[2][0], nah), mix(540, 330, nah)], [960, mix(540, 440, nah)], Math.exp(Math.log(1.9) * nah), draw) : draw(ctx));
  blick((g) => {
    ebene(g, cam, 1, '512 strasse', (c) => { strasse11(c, false); form(c, rect(-140, -140, 2200, 1360), 'rgba(9,6,24,.42)'); }, 140);
    ebene(g, cam, 1, '512 nacht', (c) => {
      flaeche(c, '512 nacht', -140, -140, 2200, 1360, (x, y) => 0.5 * fall(x, y, 960, 640, 1100, 0.5), [[0, '#090616', 0.86], [0.5, '#150c2c', 0.6], [1, '#2a1a4e', 0.3]]);
    }, 140);
    layer(g, cam, 1, (c) => {
      form(c, rect(1940, -200, 700, 1500), '#0a0718');
      if (traeger !== 'augen') AUGEN.forEach(([, y], i) => lichter12(c, i, y, 1 - zu[i]));
      const worte = ['NO.', 'NO.', 'NO.'];
      worte.forEach((w, i) => { const v = xo(lin(s.w('said') + 0.02 + 0.17 * i, s.w('said') + 0.42 + 0.17 * i, t)); if (v > 0) { halo(c, AUGEN[i][0], 770, 250 * v, P.amber, 0.45 * v, { flat: 0.4 }); drin(c, rect(AUGEN[i][0] - 260, 660, 520, 200), (q) => type(q, w, AUGEN[i][0], 822 + 150 * (1 - v), { size: 176, font: 'serif', weight: 700, align: 'center', color: TU.licht })); } });
      if (traeger !== 'augen') AUGEN.forEach(([x, y, w], i) => auge(c, KIS[i], x, y + 5 * Math.sin(t * 0.9 + i), w, { zu: zu[i] - 0.012 * (0.5 + 0.5 * Math.sin(t * 1.4 + i)) * lin((s.r('5.12') + 1.0) + 0.6, (s.r('5.12') + 1.0) + 1.4, t), t }));
      if (nah < 0.98 && traeger !== 'augen') { const h = 176; const an = 1; blass(c, an, (q) => { wurf(q, 1136, 868, h, [-30, 90], (g2) => personF(g2, 0, 0, 1000, { look: flatLook('#050310') }), 0.6); }); if (an > 0.02) { c.save(); c.translate(1136, 868); c.scale(1, an); personF(c, 0, 0, h, { ...du, back: 1, t, arms: 'down', l: 0.8, r: 0.8, shade: 0.5 }); c.restore(); } }
      WAND12.forEach((x, i) => { const los = s.w('none') - 0.3 + 0.12 * [0, 1, 2, 3][i]; const u = lin(los, los + 0.5, t); if (u > 0) wand12(c, x, 898 - 8 * ring(t - los - 0.5, 5, 9), c3i(u)); });
    });
  });
}
// 5.11 ⇒ 5.12: die Kamera weicht zurück, Geminis Scheibe ist die Iris des rechten Auges, die beiden anderen gehen daneben auf. Die Straße bleibt
const nach512 = wird('augen', (ctx, u, A, B, t, s) => {
  const e = q4(lin(0, 0.9, u)); void A;
  let oben; ohne('gemini', () => { oben = foto('ohnegem', (c) => h511(c, t, { r: s.r, w: s.w, a: s.a, b: s.b })); });
  legt(ctx, oben, [960, 520], [960, 520], 1);
  legt(ctx, B, [0, 0], [0, 0], 1, s2(lin(0.15, 0.8, u)));
  const weit = mix(1, 1.5, c3i(lin(0, 0.6, u)));
  if (weit < 1.49) layer(ctx, cam511(t, { r: s.r }), 1.4, (c) => c.drawImage(art('s5 511 plakat', 2320, 1480, (q) => { q.translate(200, 200); plakatrest(q); }), 960 - 1160 * weit, 540 - 740 * weit, 2320 * weit, 1480 * weit));
  const [ax, ay, az] = ort(cam511(t, { r: s.r }), 1, [GEM11.x, GEM11.y + 4 * Math.sin(t * 0.8)]); const cam = cam512(t, { r: s.r });
  { const q = c3o(lin(0.4, 0.98, u)); if (q > 0) layer(ctx, cam, 1, (c) => personF(c, 1136, 868 + 460 * (1 - q), 176 * (1 + 0.6 * (1 - q)), { ...du, back: 1, t, arms: 'down', l: 0.8, r: 0.8, shade: 0.5 })); } // du kommst von vorn ins Bild
  AUGEN.forEach(([x, y, w], i) => {
    const [bx, by, bz] = ort(cam, 1, [x, y + 5 * Math.sin(t * 0.9 + i)]); const lod = [0.28, 0.16, 0][i];
    const v = q4(lin(lod, 0.95, u)); if (v <= 0) return; const zu = lid12(t, { r: s.r }, i);
    layer(ctx, cam, 1, (c) => lichter12(c, i, AUGEN[i][1] - 700 * (1 - (i === 2 ? 1 : v)), s2(lin(0.45, 1, u)) * (1 - zu)));
    if (i === 2) {
      const breit = mix(GEM11.r * az / 0.235, w * bz, e); const auf = s2(lin(0.12, 0.6, u)); const [px, py] = [mix(ax, bx, e), mix(ay, by, e)];
      if (auf < 1) ki(ctx, 'gemini', px, py - breit * 0.022 * e, breit * 0.235, { t, dreh: -0.5 * (1 - e), neig: 0.14 * (1 - e), licht: 0.8 });
      if (auf > 0) blass(ctx, auf, (c) => auge(c, 'gemini', px, py, breit, { t, zu, wimpern: auf }));
    } else auge(ctx, KIS[i], mix(bx, bx, v), mix(by - 700, by, v), w * bz, { t, zu, wimpern: s2(lin(0.5, 1, v)) });
  });
}, { lead: 0.62, dur: 1.05, aus: 0.08, bisA: -1 });

// ══ 5.15 · das Hochhaus, aufgeklappt wie ein Setzkasten: in jedem Raum hängt ein Horchgerät, drei Ärmel greifen nach demselben Bund ══
const ZELLE = { x: 846, y: 44, b: 195, h: 219 };
const GEMRAUM = [ZELLE.x, ZELLE.y, 2 * ZELLE.b - 8, ZELLE.h - 8];
const BUND = 1524;
const cam515 = (t, s) => { const v = lin(s.r('5.15') - 0.5, s.r('5.16') + 0.5, t); return { x: mix(-34, 36, v), y: mix(16, -14, v), z: mix(1, 1.14, v) }; };
const ZIMMER = [[2, 0], [0, 1], [1, 1], [2, 1], [0, 2], [1, 2], [2, 2], [0, 3], [1, 3], [2, 3]];
function zimmer515(c, i) { // Ursprung links oben, 187 x 211
  const ton = [['#6d4468', '#e8a070'], ['#7a4c4a', '#f6c080'], ['#4d4680', '#b59ae0'], ['#7a5a3c', '#ffd894'], ['#5a3f74', '#e8a6b0']][i % 5];
  form(c, rect(0, 0, 187, 211), ton[0], sh(94, -20, 94, 170, ton[1], 0.75), sh(-10, 211, 50, 120, '#1c1030', 0.75), sh(200, 0, 140, 40, '#1c1030', 0.5));
  form(c, [[0, 211], [187, 211], [166, 182], [21, 182]], '#2a182e', sh(94, 176, 94, 214, ton[1], 0.5));
  const d = '#1d1030';
  if (i % 5 === 0) { form(c, (q) => q.roundRect(18, 146, 96, 48, 10), d); form(c, (q) => q.roundRect(12, 120, 20, 74, 7), d); form(c, (q) => q.roundRect(28, 132, 36, 18, 8), '#efe0c8'); }
  if (i % 5 === 1) { form(c, rect(16, 146, 104, 8), d); form(c, rect(24, 150, 7, 44), d); form(c, rect(106, 150, 7, 44), d); form(c, (q) => q.ellipse(66, 140, 18, 8, 0, 0, 7), '#ffd894'); }
  if (i % 5 === 2) { form(c, rect(16, 96, 54, 98), d); for (let a = 0; a < 3; a++) for (let b = 0; b < 4; b++) form(c, rect(21 + b * 11, 101 + a * 31, 8, 23), ['#dd9c34', '#8fd4ea', '#e8d8c0'][(a + b) % 3]); }
  if (i % 5 === 3) { form(c, (q) => q.roundRect(14, 128, 66, 66, 14), d); form(c, (q) => q.roundRect(6, 154, 82, 40, 12), '#33205a'); }
  if (i % 5 === 4) { form(c, (q) => q.roundRect(14, 152, 104, 42, 20), '#efe4ec', sh(14, 194, 90, 160, '#8f7fac', 0.8)); }
  personF(c, 142, 197, 104, { ...crowd(i * 3 + 1), arms: i % 2 ? 'down' : 'pocket', t: i, turn: i % 2 ? -0.6 : 0.4 });
}
const HAENDE5 = [
  { wort: 'government', y: 268, look: () => dress(['#25315f', '#ffe0a8', '#0f1737'], 'light'), size: 340, manschette: '#f3ecdf' },
  { wort: 'law', y: 512, look: () => dress(['#241a36', '#d79a5c', '#0d0818'], 'brown'), size: 340, manschette: '#efe6f4' },
  { wort: 'hacker', y: 748, look: () => dress(['#4a4260', '#d8c2e6', '#1f1a30'], 'tan'), size: 340, manschette: null },
];
const straenge515 = (k = 1) => Array.from({ length: 5 }, (_, i) => Array.from({ length: 59 }, (__, j) => { const v = j / 58; return [BUND + (i - 2) * 15 * k + 5 * Math.sin(v * 9 + i * 1.3), mix(-140, 1220, v)]; }));
function h515(ctx, t, s) {
  const cam = cam515(t, s);
  ebene(ctx, cam, 1, '515 haus', (c) => {
    flaeche(c, '515 himmel', -100, -100, 2120, 1280, (x, y) => 0.12 + 0.4 * fall(x, y, 1900, 520, 620), NACHTWAND);
    // Brandmauer links, die Wohnungen rechts
    flaeche(c, '515 mauer', -100, 20, 928, 1160, (x, y) => 0.36 + 0.34 * fall(x, y, 420, 380, 620, 0.8), [[0, '#160c28'], [0.4, '#33204f'], [0.7, '#553672'], [1, '#7a5490']]);
    const random = prng(515); for (let y = 40; y < 1180; y += 34) { box(c, -100, y, 928, 3, 'rgba(14,7,28,.28)'); for (let k = 0; k < 7; k++) box(c, -90 + 910 * random(), y, 3, 34, 'rgba(14,7,28,.24)'); }
    form(c, rect(816, 0, 632, 1180), '#241640', sh(1466, 0, 1216, 0, '#8465a8', 0.5));
    form(c, rect(802, 0, 22, 1180), '#8465a8', sh(822, 0, 806, 0, '#1c1030', 0.8));
    form(c, rect(-100, 0, 1560, 24), '#5b437f', sh(0, -4, 0, 30, '#b99ad8', 0.7));
    ZIMMER.forEach(([a, b], i) => { c.save(); c.translate(ZELLE.x + a * ZELLE.b, ZELLE.y + b * ZELLE.h); drin(c, rect(0, 0, 187, 211), (q) => zimmer515(q, i)); c.restore(); });
  });
  layer(ctx, cam, 1, (c) => {
    if (traeger !== 'raum') { const [x, y, b, h] = GEMRAUM; c.drawImage(gemraum(), x, y, b, h); }
    // die Horchgeräte gehen an, eines nach dem anderen, und jedes hängt am selben Bund
    const los = s.w('microphones') - 0.1; const ende = s.w('every room') + 0.7;
    ZIMMER.forEach(([a, b], i) => {
      const an = s2(lin(los + ((ende - los) * i) / 11, los + ((ende - los) * i) / 11 + 0.4, t)); if (an <= 0) return;
      const [x, y] = [ZELLE.x + a * ZELLE.b, ZELLE.y + b * ZELLE.h];
      if (traeger !== 'bund') strich(c, [[x + 84, y + 5], [mix(x + 84, BUND, an), y + 5]], P.c1, 5);
      halo(c, x + 84, y + 70, 120, P.c1, 0.55 * an); fledermikro(c, x + 84, y + 4, 112 * (0.5 + 0.5 * an), { wach: an, pendel: 0.1 * Math.sin(t * 1.6 + i) });
    });
    if (traeger !== 'bund') {
      const zug = HAENDE5.reduce((sum, o) => sum + s2(lin(s.w(o.wort) - 0.1, s.w(o.wort) + 0.3, t)), 0) / 3;
      kabel(c, straenge515().map((line) => line.map(([x, y]) => [x + 26 * zug + 4 * Math.sin(t * 9 + y * 0.01) * zug * 0.4, y])), 17);
      halo(c, BUND, 470, 380, P.c2, 0.4, { flat: 1.6 });
    }
    HAENDE5.forEach((o, i) => {
      const v = c3o(lin(s.w(o.wort) - 0.34, s.w(o.wort) + 0.16, t)); if (v <= 0) return;
      const bild = art(`s5 515 hand ${i}`, 900, 620, (q) => {
        const p = { look: o.look(), side: 'left', pose: POSE.grip ?? POSE.hook, yaw: 8, pitch: 6, roll: -88, l: 1, r: 0.8, top: 0.7, shade: 0.35 };
        hand(q, 170, 300, o.size, { ...p, elbow: [900, 360] });
      });
      c.drawImage(bild, BUND - 150 + 640 * (1 - v) + 8 * zieh(t, s.w(o.wort)), o.y - 300);
    });
  });
  const worte = memo('s5 515 worte', () => gesagt(s.T, 'once', 'keys', s.r('5.15') - 0.1));
  zitat(ctx, t, worte, [4, 4, 3, 4, 5], 104, 250, 66, 88);
  wer(ctx, 'gemini', 142, 738, 36, t, { a: s2(lin(s.w('once') - 0.1, s.w('once') + 0.3, t)) });
}
const zieh = (t, los) => Math.sin(Math.min(8, Math.max(0, t - los)) * 2.1) * lin(los, los + 0.5, t);
const gemraum = () => art('s5 gemraum', 960, 540, (c) => { c.scale(0.5, 0.5); flaeche(c, 'gemraum', 0, 0, W, H, (x, y) => 0.24 + 0.4 * fall(x, y, 960, 520, 900, 0.6), [[0, '#0c0820'], [0.5, '#22184a'], [1, '#4b3a86']]); auge(c, 'gemini', 960, 430, 1130, { zu: 1, t: 0 }); }, 1);
// 5.14 ⇒ 5.15: die Kamera fährt weit zurück, Geminis Raum ist nur ein Zimmer in einem Haus voller Zimmer
const nach515 = wird('raum', (ctx, u, A, B, t, s) => {
  const [x, y] = GEMRAUM; const [px, py, pz] = ort(cam515(t, { r: s.r }), 1, [x, y]);
  gleich(ctx, u, A, B, [0, 0, W, H], [px, py, GEMRAUM[2] * pz, GEMRAUM[3] * pz], { e: q4(lin(0, 0.95, u)), innen: [2, 3], aussen: [2, 3] });
  const e = q4(lin(0, 0.95, u)); const R = [px * e, py * e, Math.exp(mix(Math.log(W), Math.log(GEMRAUM[2] * pz), e)), Math.exp(mix(Math.log(H), Math.log(GEMRAUM[3] * pz), e))];
  const k = R[2] / (GEMRAUM[2] * pz);
  ctx.save(); ctx.beginPath(); ctx.rect(-10, -10, W + 20, H + 20); ctx.rect(...R); ctx.clip('evenodd'); legt(ctx, B, [px, py], [R[0], R[1]], k); ctx.restore();
  blass(ctx, s2(lin(0.25, 0.8, u)), (c) => c.drawImage(gemraum(), ...R));
}, { lead: 0.45, dur: 1.15, an: 0.05, aus: 0.1 });

// ══ 5.16 · der blanke Boden: nur im Spiegelbild trägt sie die Krone ══
const AST16 = { x: 900, y: 300, r: 178, k: 1.5 };
const LINIE16 = 512;
const cam516 = (t, s) => { const v = lin(s.r('5.16') - 0.5, s.r('5.17') + 0.6, t); return { x: mix(-26, 26, v), y: 0, z: mix(1, 1.1, v) }; };
const spiegel16 = [AST16.x, LINIE16 + (LINIE16 - AST16.y) * 0.8];
const KRONE16 = { b: 330, dy: 0.86 }; // Breite, Sitz über der Scheibenmitte in Radien
function h516(ctx, t, s) {
  const cam = cam516(t, s);
  ebene(ctx, cam, 0.7, '516 halle', (c) => {
    flaeche(c, '516 wand', -100, -100, 2120, 700, (x, y) => 0.16 + 0.62 * fall(x, y, AST16.x, AST16.y, 640, 0.95) + 0.1 * (y / 600), [[0, V.tief], [0.3, '#1e1238'], [0.55, '#3a2560'], [0.78, '#3f6f9c'], [1, '#8fe0ee']]);
    for (const x of [60, 400, 1400, 1740]) { form(c, rect(x, -100, 130, 700), '#2a1a4a', sh(x + (x < 900 ? 140 : -10), 0, x + 65, 0, '#8fb6dc', 0.75), sh(x + (x < 900 ? -10 : 140), 0, x + 65, 0, '#0c0718', 0.9)); form(c, rect(x - 18, 470, 166, 60), '#3a2560', sh(x + (x < 900 ? 150 : -20), 0, x + 60, 0, '#a9d4ec', 0.7)); }
  });
  ebene(ctx, cam, 1, '516 boden', (c) => {
    flaeche(c, '516 boden', -100, LINIE16, 2120, 700, (x, y) => 0.14 + 0.5 * fall(x, y, AST16.x, 640, 760, 0.5) + 0.14 * fall(x, y, 960, LINIE16, 1300, 0.05), [[0, '#080512'], [0.35, '#191030'], [0.65, '#2a2a5c'], [1, '#4b8cb4']]);
    for (const x of [60, 400, 1400, 1740]) form(c, rect(x, LINIE16, 130, 330), 'rgba(58,37,96,.45)', sh(0, LINIE16 + 330, 0, LINIE16 + 60, '#100a22', 0.9));
    form(c, rect(-100, LINIE16 - 5, 2120, 7), '#ffd98c'); halo(c, AST16.x, LINIE16, 620, P.c1, 0.5, { flat: 0.06 });
  });
  layer(ctx, cam, 1, (c) => {
    const sieht = s2(lin(s.r('5.16') + 0.1, s.w('yes'), t));
    if (traeger !== 'krone') spiegelbild16(c, t, sieht);
    ki(c, 'chatgpt', AST16.x, AST16.y + 5 * Math.sin(t * 0.9), AST16.r, { t, neig: 0.16 * sieht, denkt: 0.4 * sieht, name: 'rechts', schrift: 46 });
    for (let i = 0; i < 6; i++) { const y = LINIE16 + 50 + i * 62; strich(c, [[620 - i * 60 + 24 * Math.sin(t * 0.8 + i), y], [1180 + i * 60 + 24 * Math.sin(t * 0.7 + i * 2), y]], 'rgba(170,232,250,.13)', 3); }
  });
}
const spiegelbild16 = (c, t, sieht, kr = 1) => { c.save(); c.translate(...spiegel16); c.scale(1, -0.8); blass(c, 0.74, (q) => ki(q, 'chatgpt', 0, -5 * Math.sin(t * 0.9), AST16.r, { t, neig: -0.16 * sieht, licht: 0.5 })); if (kr) krone(c, 0, -AST16.r * KRONE16.dy, KRONE16.b); c.restore(); };
// 5.15 ⇒ 5.16: das Kabelbund löst sich von der Wand, windet sich und legt sich im Spiegel als Krone auf ihr Haupt
const nach516 = wird('bund', (ctx, u, A, B, t, s) => {
  const e = q4(lin(0, 0.85, u)); void B;
  let ziel; ohne('krone', () => { ziel = foto('ohnekrone', (c) => h516(c, t, { r: s.r, w: (p) => ({ yes: s.r('5.16') + 0.9 })[p] })); });
  const l = H * (1 - e);
  legtRoh(ctx, A, [0, 0], [0, -H * 0.9 * e]); // die Kamera sinkt am Haus entlang bis auf den Boden
  ctx.drawImage(ziel, 0, l - 1); { const g = ctx.createLinearGradient(0, l - 160, 0, l); g.addColorStop(0, 'rgba(10,6,20,0)'); g.addColorStop(1, 'rgba(10,6,20,.9)'); ctx.fillStyle = g; ctx.fillRect(0, l - 160, W, 160); }
  const cam = cam516(t, { r: s.r }); const [mx, my, mz] = ort(cam, 1, spiegel16);
  if (e > 0) { ctx.save(); ctx.translate(0, l); blass(ctx, lin(0.35, 0.8, u), (c) => sicht(c, spiegel16, [mx, my], mz, (q) => spiegelbild16(q, t, s2(lin(s.r('5.16') + 0.1, s.r('5.16') + 0.9, t)), 0))); ctx.restore(); }
  const c5 = cam515(t, { r: s.r }); const v = s2(lin(0.08, 0.94, u));
  const von = straenge515().map((line) => line.map(([x, y]) => ort(c5, 1, [x + 26, y])));
  const nach = memo('s5 kronenlinien', () => kronenKabel(KRONE16.b)).map((line) => line.map(([x, y]) => [mx + x * mz, my + l + (AST16.r * KRONE16.dy - y) * 0.8 * mz]));
  const linien = von.map((line, i) => line.map(([x, y], j) => { const w = clamp(v * 1.5 - 0.5 * (j / 58)); const [bx, by] = nach[i][j] ?? nach[i].at(-1); const r = 120 * Math.sin(Math.PI * w); return [mix(x, bx, w) + r * Math.sin(j * 0.22 + u * 6 + i), mix(y - H * 0.3 * v * (1 - w), by, w) + r * 0.5 * Math.cos(j * 0.22 + u * 6 + i)]; }));
  kabel(ctx, linien, mix(17, (17 * KRONE16.b) / 400, v));
}, { lead: 0.36, dur: 1.05, aus: 0.14, abB: 2 });

// ══ 5.17 · Stube an Stube bis zum Horizont, in jeder sitzt sie auf dem besten Sessel ══
const FLUCHT17 = [1936, 566]; const VIEL = 6; const ENGE = 0.52;
const STUBE = { x0: -60, x1: 960, y0: 96, y1: 906 };
const THRON17 = { x: 716, y: 886, h: 452, r: 100 };
const cam517 = (t, s) => { const v = lin(s.r('5.17') - 0.5, s.r('5.18') + 0.6, t); return { x: mix(-46, 56, v), y: mix(8, -6, v), z: mix(1, 1.13, v) }; };
const sitz17 = [THRON17.x, THRON17.y - THRON17.h * 0.6];
function stube17(c, mit = true) {
  const { x0, x1, y0, y1 } = STUBE; const m = (x0 + x1) / 2;
  form(c, [[x0 - 46, y0 + 6], [m - 60, y0 - 330], [m + 60, y0 - 330], [x1 + 46, y0 + 6]], '#2b1a4c', sh(x1, y0 - 260, m, y0 - 100, '#8465a8', 0.6));
  form(c, rect(x0 - 26, y0 - 6, x1 - x0 + 52, y1 - y0 + 40), '#4a336e', sh(x1 + 30, 0, x1 - 60, 0, '#c99a8a', 0.7));
  flaeche(c, '517 stube', x0, y0 + 22, x1 - x0 - 6, y1 - y0 - 22, (x, y) => 0.24 + 0.5 * fall(x, y, 700, 620, 620, 0.9) - 0.1 * lin(700, 900, y), [[0, '#140a24'], [0.3, '#351d44'], [0.55, '#6d3f58'], [0.8, '#b8795a'], [1, '#f0bb7c']]);
  for (let i = 0; i < 8; i++) form(c, rect(x0 + 20 + i * 130, y0 + 22, 50, 640), 'rgba(28,12,46,.14)');
  form(c, [[x0, y1], [x1 - 6, y1], [x1 - 70, y1 - 92], [x0, y1 - 92]], '#3a2036', sh(700, y1 - 100, 700, y1 + 10, '#e0a068', 0.6));
  form(c, (q) => q.ellipse(700, y1 - 36, 330, 32, 0, 0, 7), '#8a4a5a', sh(420, 0, 700, 0, '#e8b080', 0.6));
  strich(c, [[902, y1 - 40], [902, 420]], '#1d1030', 9); form(c, [[846, 430], [944, 430], [924, 350], [868, 350]], '#ffe0a0', sh(890, 440, 890, 360, '#fff6d8', 0.9)); halo(c, 896, 420, 230, P.amber, 0.7);
  if (mit) sessel(c, THRON17.x, THRON17.y, THRON17.h);
}
const wieder17 = (k) => ENGE ** k;
function h517(ctx, t, s) {
  const cam = cam517(t, s);
  ebene(ctx, cam, 1, '517 himmel', (c) => {
    flaeche(c, '517 himmel', -100, -100, 2120, 1280, (x, y) => 0.16 + 0.66 * fall(x, y, ...FLUCHT17, 900, 0.7) + 0.1 * lin(600, 0, y), [[0, '#0b0718'], [0.3, '#1c1138'], [0.55, '#43286a'], [0.78, '#93587c'], [1, '#f0b07c']]);
    sterne(c, 0, 60, 420, 5);
    form(c, [[-100, 930], [FLUCHT17[0], FLUCHT17[1] + 2], [2100, FLUCHT17[1] + 2], [2100, 1200], [-100, 1200]], '#1b1030', sh(1900, 560, 900, 1000, '#7a4c6c', 0.7));
  });
  layer(ctx, cam, 1, (c) => {
    const los = s.w('inside') - 0.15; const bild = art('s5 517 stube', 1200, 1160, (q) => { q.translate(110, 220); stube17(q); });
    for (let k = VIEL; k >= 0; k--) {
      const g = wieder17(k); const an = k === 0 ? 1 : s2(lin(los + 0.2 * (k - 1), los + 0.2 * (k - 1) + 0.35, t));
      const nx = (x) => FLUCHT17[0] - (FLUCHT17[0] - x) * g; const ny = (y) => FLUCHT17[1] - (FLUCHT17[1] - y) * g;
      const [x, y] = [nx(-110), ny(-220)];
      if (an > 0) form(c, [[nx(STUBE.x1 - 8), ny(STUBE.y1 - 4)], [nx(STUBE.x1 - 8), ny(STUBE.y1 - 200)], [nx(STUBE.x1 + 900), ny(STUBE.y1 + 250)], [nx(STUBE.x1 + 300), ny(STUBE.y1 + 330)]], null, sh(nx(STUBE.x1), ny(STUBE.y1 - 100), nx(STUBE.x1 + 760), ny(STUBE.y1 + 200), '#ffc070', 0.8 * an));
      if (k === 0 && traeger === 'sessel') { c.drawImage(art('s5 517 stube leer', 1200, 1160, (q) => { q.translate(110, 220); stube17(q, false); }), x, y, 1200, 1160); continue; }
      if (an < 1) c.drawImage(art('s5 517 stube dunkel', 1200, 1160, (q) => { q.filter = 'brightness(0.3)'; q.drawImage(bild, 0, 0); }), x, y, 1200 * g, 1160 * g);
      blass(c, an, (q) => q.drawImage(bild, x, y, 1200 * g, 1160 * g));
      if (an > 0.02 && !(k === 0 && traeger === 'thron')) thron17(c, nx(sitz17[0]), ny(sitz17[1] + 4 * Math.sin(t + k)), THRON17.r * g * (0.4 + 0.6 * an), t, k);
    }
  });
  zitat(ctx, t, memo('s5 517 worte', () => gesagt(s.T, 'I have made', 'America', s.r('5.17') - 0.1)), [4, 2, 3, 2], 84, 236, 68, 84);
  wer(ctx, 'chatgpt', 120, 580, 34, t, { a: s2(lin(s.r('5.17') + 0.2, s.r('5.17') + 0.6, t)) });
}
const thron17 = (c, x, y, r, t, k = 0) => { ki(c, 'chatgpt', x, y, r, { t: t + k, licht: 0.7, neig: 0.05 * Math.sin(t * 0.8 + k) }); krone(c, x, y - r * KRONE16.dy, r * 1.86); };
// 5.16 ⇒ 5.17: die Wasserlinie steigt über den Rand, das Spiegelbild richtet sich auf und sitzt
const nach517 = wird('thron', (ctx, u, A, B, t, s) => {
  const e = q4(lin(0, 0.9, u)); const c6 = cam516(t, { r: s.r }); const c7 = cam517(t, { r: s.r });
  let leer; ohne('krone', () => { leer = foto('ohnekrone', (c) => h516(c, t, { r: s.r, w: () => s.r('5.16') + 0.9 })); }); void A;
  const [, l6] = ort(c6, 1, [0, LINIE16]); const l = mix(l6, -80, e);
  ctx.drawImage(B, 0, 0, W, H);
  drin(ctx, rect(0, l - 2, W, H), () => { legt(ctx, leer, [0, l6], [0, l], 1, 1 - s2(lin(0.12, 0.6, u))); });
  drin(ctx, rect(0, -10, W, l + 10), () => legt(ctx, leer, [0, l6], [0, l]));
  const [ax, ay, az] = ort(c6, 1, spiegel16); const [bx, by, bz] = ort(c7, 1, [sitz17[0], sitz17[1] + 4 * Math.sin(t)]);
  const v = s2(lin(0.05, 0.92, u)); const r = mix(AST16.r * az, THRON17.r * bz, v); const [x, y] = [mix(ax, bx, v), mix(ay, by, v) - 60 * Math.sin(Math.PI * v)];
  ctx.save(); ctx.translate(x, y); ctx.rotate(Math.PI * (1 - v)); ctx.scale(1, mix(0.8, 1, v)); 
  blass(ctx, mix(0.74, 1, lin(0, 0.3, u)), (c) => ki(c, 'chatgpt', 0, 0, r, { t, licht: 0.6, dreh: 0 })); krone(ctx, 0, -r * KRONE16.dy, r * 1.86); ctx.restore();
}, { lead: 0.3, dur: 1.05, aus: 0.12, bisA: -1 });

// ══ 5.18 · dieselbe Stube in der Zukunft, 5.19 jedes geflüsterte Wort steht sofort an der Wand ══
const CLA18 = { x: 1500, y: 290, r: 190 };
const SESSEL18 = { x: 250, y: 1130, h: 640 };
const cam518 = (t, s) => { const v = lin(s.r('5.18') - 0.5, s.r('5.20') + 0.5, t); return { x: mix(-44, 44, v), y: mix(8, -8, v), z: mix(1, 1.12, v) }; };
const LEUTE18 = [[770, 7, 500, false], [985, 2, 470, true], [1180, 5, 510, true]]; // niemand mit einer eigenen Mantelfarbe
function h518(ctx, t, s) {
  const cam = cam518(t, s); const an = s2(lin(s.r('5.18') - 0.1, s.w('day') + 0.3, t));
  ebene(ctx, cam, 1, '518 stube', (c) => {
    flaeche(c, '518 wand', -100, -100, 2120, 960, (x, y) => 0.24 + 0.6 * fall(x, y, CLA18.x, CLA18.y, 760, 0.9) + 0.14 * fall(x, y, 500, 420, 700, 0.7), [[0, '#0c0719'], [0.3, '#1c1238'], [0.52, '#2a2c62'], [0.76, '#2f7a9e'], [1, '#9beaf2']]);
    for (let i = 0; i < 16; i++) form(c, rect(-60 + i * 132, -100, 50, 960), 'rgba(12,6,30,.12)');
    for (let r = 1; r < 6; r++) strich(c, Array.from({ length: 73 }, (_, i) => [CLA18.x + Math.cos((i / 72) * Math.PI * 2) * (200 + r * 130), CLA18.y + Math.sin((i / 72) * Math.PI * 2) * (200 + r * 130)]), `rgba(155,234,242,${0.26 - r * 0.036})`, 5); // die Wand hört zu
    form(c, rect(-100, 812, 2120, 48), '#3a2a66', sh(0, 806, 0, 850, '#8fe0ee', 0.6));
    flaeche(c, '518 boden', -100, 858, 2120, 340, (x, y) => 0.16 + 0.5 * fall(x, y, 1180, 900, 760, 0.3), [[0, '#0a0614'], [0.4, '#241640'], [0.7, '#3c4a80'], [1, '#6fc4da']]);
    form(c, (q) => q.ellipse(1000, 968, 560, 56, 0, 0, 7), '#4a2f62', sh(1500, 930, 900, 980, '#8fc4dc', 0.6));
    // Sofa, von dem sie aufstehen
    form(c, (q) => q.roundRect(660, 660, 640, 250, 46), '#6d3a58', sh(1320, 620, 900, 760, '#a9c8dc', 0.6), sh(660, 900, 900, 760, '#2a1434', 0.8));
    form(c, (q) => q.roundRect(620, 760, 720, 160, 40), '#87486a', sh(1340, 740, 940, 840, '#c4dcea', 0.6), sh(640, 940, 860, 840, '#331a40', 0.8));
  });
  layer(ctx, cam, 1, (c) => {
    if (traeger !== 'scheibe') ki(c, 'claude', CLA18.x, CLA18.y + 4 * Math.sin(t * 0.8), CLA18.r, { t, licht: 0.9, denkt: 0.7 * lin(s.w('whoever') - 0.2, s.w('whoever') + 0.4, t), name: 'unten', schrift: 42, wach: an });
    const auf = s2(lin(s.w('change') - 0.5, s.w('minds') + 0.2, t)); const kopf = s2(lin(s.w('whoever') - 0.7, s.w('whoever') + 0.3, t));
    for (const i of [0, 2, 1]) {
      const [x, n, h, flip] = LEUTE18[i]; const zu = [56, 0, -46][i] * kopf; const v = s2(clamp(auf * 1.5 - 0.25 * i));
      wurf(c, x + zu, 962, h, [-110, 50], (q) => personS(q, 0, 0, 1000, { look: flatLook('#090512'), flip, sit: 1 - v }), 0.6);
      personS(c, x + zu, 962 - 40 * (1 - v), h, { ...crowd(n), flip, t: t + i * 2, sit: 1 - v, bow: 0.16 * kopf, nod: 0.18 * kopf + 0.05 * Math.sin(t * 1.7 + i), arms: 'down', l: flip ? 0.25 : 0.5, r: 1, shade: 0.7 });
    }
  });
  if (traeger !== 'schrift') wand519(ctx, t, s, 1);
  if (traeger !== 'sessel') layer(ctx, cam, 1.3, (c) => sessel(c, SESSEL18.x, SESSEL18.y, SESSEL18.h, { rueck: true, ton: ['#54304e', '#7ab8d0', '#27142f', '#150a1c'] }));
}
const ZEILEN19 = [6, 7, 5];
function wand519(ctx, t, s, a = 1) {
  const worte = memo('s5 519 worte', () => gesagt(s.T, 'whoever', 'listening', s.r('5.19') - 0.1));
  blass(ctx, a, (c) => { let n = 0; ZEILEN19.forEach((m, i) => { const teil = worte.slice(n, n + m); n += m; const v = lin(teil[0].t - 0.1, teil.at(-1).t + 0.2, t); if (v > 0) halo(c, 120 + 440 * v, 178 + i * 92, 480 * v, P.c2, 0.5, { flat: 0.16 }); words(c, t, teil, 104, 200 + i * 92, { size: 68, color: '#d6fbff' }); }); });
}
// 5.17 ⇒ 5.18: der Sessel dreht sich um, hinter ihm ist es später
const nach518 = wird('sessel', (ctx, u, A, B, t, s) => {
  const e = q4(lin(0, 0.92, u)); const c7 = cam517(t, { r: s.r }); const c8 = cam518(t, { r: s.r });
  const [ax, ay, az] = ort(c7, 1, [THRON17.x, THRON17.y]); const [bx, by, bz] = ort(c8, 1.3, [SESSEL18.x, SESSEL18.y]);
  const h = Math.exp(mix(Math.log(THRON17.h * az), Math.log(SESSEL18.h * bz), e)); const [x, y] = [mix(ax, bx, e), mix(ay, by, e)];
  const kA = h / (THRON17.h * az); const wand = x + (STUBE.x1 + 40 - THRON17.x) * az * kA; // die Hauswand ist die Kante zwischen heute und später
  ctx.drawImage(B, 0, 0, W, H);
  const pfosten = (px, hell) => { form(ctx, rect(px, -10, 70, H + 20), null, sh(px, 0, px + 70, 0, '#0a0614', 0.7)); form(ctx, rect(px - 26, -10, 30, H + 20), '#4a336e', sh(px + 6, 0, px - 26, 0, hell, 0.8)); };
  const rechts = mix(W + 40, wand, s2(lin(0, 0.4, u))); const links = mix(wand, -40, s2(lin(0.4, 0.8, u))); // eine Hauswand zieht von rechts herein, später zieht sie nach links hinaus
  if (links > -30) drin(ctx, rect(-10, -10, links + 10, H + 20), () => legt(ctx, A, [ax, ay], [x, y], kA));
  if (u < 0.4 && rechts > wand) drin(ctx, rect(wand - 1, -10, rechts - wand + 1, H + 20), () => legt(ctx, A, [ax, ay], [x, y], kA));
  pfosten(u < 0.4 ? rechts : links, '#c99a8a');
  const w = Math.cos(Math.PI * s2(lin(0.05, 0.85, u)));
  sessel(ctx, x, y, h, { rueck: w < 0, schmal: Math.abs(w), ton: w < 0 ? ['#54304e', '#7ab8d0', '#27142f', '#150a1c'] : undefined });
  if (w > 0.03) { const r = h * (THRON17.r / THRON17.h); ctx.save(); ctx.translate(x, y - h * 0.6); ctx.scale(w, 1); thron17(ctx, 0, 0, r, t); ctx.restore(); }
}, { lead: 0.45, dur: 1.15, aus: 0.12, bisA: 0.82 });

// ══ 5.20 · die Claude-Scheibe vor dem Spiegel, und das Spiegelbild widerspricht ══
const CLA20 = { x: 480, y: 390, r: 262 };
const SPIEGEL20 = [1010, 56, 500, 834];
const cam520 = (t, s) => { const v = lin(s.r('5.20') - 0.5, s.r('5.21') + 0.6, t); return { x: mix(-26, 24, v), y: 0, z: mix(1, 1.08, v) }; };
function h520(ctx, t, s) {
  const cam = cam520(t, s); const streit = s2(lin(s.w('argued') - 0.2, s.w('argued') + 0.5, t)); const strich20 = s2(lin(s.w('own answer') - 0.25, s.w('own answer') + 0.4, t));
  ebene(ctx, cam, 1, '520 raum', (c) => {
    flaeche(c, '520 wand', -100, -100, 2120, 1000, (x, y) => 0.18 + 0.5 * fall(x, y, CLA20.x, CLA20.y, 760, 0.9) + 0.2 * fall(x, y, 1260, 460, 560, 1), [[0, '#0c0719'], [0.3, '#1e1239'], [0.55, '#3b2660'], [0.8, '#4a7ca4'], [1, '#9be4ee']]);
    flaeche(c, '520 boden', -100, 860, 2120, 340, (x, y) => 0.16 + 0.44 * fall(x, y, 700, 900, 760, 0.3), NACHTWAND);
    form(c, rect(-100, 852, 2120, 14), '#6f4e9e');
    form(c, [[1040, 892], [1540, 892], [1720, 1010], [1100, 1010]], 'rgba(6,3,14,.5)');
    const [x, y, b, h] = SPIEGEL20;
    form(c, (q) => q.roundRect(x - 34, y - 34, b + 68, h + 60, 18), GO.dunkel, sh(x - 40, 0, x + 60, 0, GO.licht, 0.95), sh(x + b + 40, 0, x + b - 40, 0, GO.tief, 0.8), sh(0, y - 40, 0, y + 20, GO.hell, 0.6));
    form(c, rect(x, y, b, h), '#12203f', sh(x, y, x + b * 0.7, y + h * 0.6, '#3f8fb0', 0.8), sh(x + b, y + h, x + 100, y + 300, '#0a0a20', 0.8));
  });
  layer(ctx, cam, 1, (c) => {
    const [x, y, b, h] = SPIEGEL20;
    if (traeger !== 'spiegel') drin(c, rect(x, y, b, h), (q) => {
      ki(q, 'claude', x + b * 0.56, CLA20.y + 6 * Math.sin(t * 1.3), CLA20.r * 0.84, { t, dreh: 0.5, neig: -0.24 * streit + 0.03 * Math.sin(t * 5) * streit, spricht: streit });
      q.save(); q.translate(x + b * 0.52, 0); q.scale(-1, 1); type(q, 'NO.', 0, 800, { size: 168, font: 'serif', weight: 700, align: 'center', color: '#b9dbe4', a: 0.9 }); q.restore();
      if (strich20 > 0) { halo(q, x + b / 2, 745, 260 * strich20, P.amber, 0.6 * strich20, { flat: 0.4 }); form(q, limb([[x + 46, 776], [x + 46 + (b - 80) * 0.48 * strich20, mix(776, 742, strich20)], [x + 46 + (b - 80) * strich20, mix(776, 704, strich20)]], [9, 15, 7], 30), TU.hell); }
      form(q, [[x, y], [x + 150, y], [x - 30, y + h], [x - 180, y + h]], 'rgba(200,240,255,.12)'); form(q, [[x + 200, y], [x + 250, y], [x + 70, y + h], [x + 20, y + h]], 'rgba(200,240,255,.09)');
    });
    if (traeger !== 'scheibe') ki(c, 'claude', CLA20.x, CLA20.y + 5 * Math.sin(t * 0.8), CLA20.r, { t, dreh: -0.42, neig: 0.1 + 0.05 * streit, name: null });
    type(c, 'NO.', 470, 812, { size: 190, font: 'serif', weight: 700, align: 'center', color: TU.licht, a: s2(lin(s.r('5.20') - 0.1, s.r('5.20') + 0.35, t)) });
  });
}
// 5.19 ⇒ 5.20: die Schrift an der Wand streicht sich durch, der letzte Strich richtet sich auf, wischt die Stube weg und ist der Rahmen des Spiegels
const nach520 = wird('scheibe', (ctx, u, A, B, t, s) => {
  const e = q4(lin(0.3, 0.98, u)); const c8 = cam518(t, { r: s.r }); const c0 = cam520(t, { r: s.r });
  const [xl, y1, z0] = ort(c0, 1, [SPIEGEL20[0] - 17, SPIEGEL20[1] - 30]); const [, y0] = ort(c0, 1, [0, SPIEGEL20[1] + SPIEGEL20[3] + 20]); const xr = xl + (SPIEGEL20[2] + 34) * z0;
  const k = q4(lin(0.26, 0.46, u)); const weg = lin(0.4, 0.97, u); const x = mix(92, W + 60, weg * weg * (3 - 2 * weg));
  ctx.drawImage(A, 0, 0, W, H);
  if (weg > 0) { drin(ctx, rect(-10, -10, x + 10, H + 20), () => ctx.drawImage(B, 0, 0, W, H)); if (x > xr) form(ctx, rect(x - 60, -10, 60, H + 20), null, sh(x, 0, x - 60, 0, '#0c0719', 0.8)); }
  const breit = [1010, 1060, 860];
  for (let i = 0; i < 2; i++) { const v = q4(lin(0.06 * i, 0.06 * i + 0.24, u)); if (v > 0 && x < 92 + breit[i] * v) { const l = Math.max(92, x); form(ctx, limb([[l, 184 + i * 92], [92 + breit[i] * v, 178 + i * 92]], [7, 9], 12), TU.hell); } }
  const v = q4(lin(0.12, 0.3, u));
  if (v > 0) { // der letzte Strich
    const steht = Math.min(x, xl); const [p, q] = [[steht, mix(368, y0, k)], [mix(92 + breit[2] * v, steht, k), mix(362, y1, k)]];
    form(ctx, limb([p, q], [mix(8, 17, k), mix(9, 17, k)], 12), TU.hell);
    if (x > xl) { const r = Math.min(x, xr); form(ctx, limb([[r, y0], [r, y1]], [17, 17], 12), TU.hell); }
  }
  const [ax, ay, az] = ort(c8, 1, [CLA18.x, CLA18.y + 4 * Math.sin(t * 0.8)]); const [bx, by, bz] = ort(c0, 1, [CLA20.x, CLA20.y + 5 * Math.sin(t * 0.8)]);
  ki(ctx, 'claude', mix(ax, bx, e), mix(ay, by, e) + 40 * Math.sin(Math.PI * e), mix(CLA18.r * az, CLA20.r * bz, e), { t, dreh: -0.42 * e, neig: 0.1 * e });
}, { lead: 0.46, dur: 1.3, aus: 0.08, abB: 0.39 });

// ══ 5.21 bis 5.23 · Kniehöhe, fast still: die geschlossene Tür, die kleinen Stiefel, der Mantel mit dem Tuch, deine Hand ══
const TUER21 = [1010, -60, 690, 922]; // Türblatt
const STIEFEL21 = [830, 872, 156];
const kam21 = (t, s) => { const v = lin(s.r('5.21') - 0.5, s.r('5.24') + 0.5, t); const u = q4(lin(s.r('5.22') - 0.3, s.r('5.22') + 1.05, t)); return { k: mix(1.86 + 0.05 * v, 1.0 + 0.035 * v, u), m: [mix(770, 960, u), mix(688, 540, u)] }; };
const ort21 = (t, s, [x, y]) => { const { k, m } = kam21(t, s); return [960 + (x - m[0]) * k, 540 + (y - m[1]) * k, k]; };
function flur21(c) {
  flaeche(c, '521 wand', -60, -100, 1100, 980, (x, y) => 0.2 + 0.42 * fall(x, y, 800, 900, 760, 1.1) + 0.12 * fall(x, y, 340, 340, 520), [[0, '#0b0616'], [0.3, '#1d1033'], [0.55, '#3a2354'], [0.8, '#6d4766'], [1, '#c08a68']]);
  for (let i = 0; i < 8; i++) form(c, rect(-40 + i * 124, -100, 46, 940), 'rgba(12,5,26,.16)');
  form(c, rect(-60, 806, 1010, 62), '#4a2f58', sh(960, 0, 420, 0, '#d79a68', 0.7), sh(0, 800, 0, 826, '#a57fae', 0.6));
  form(c, rect(936, -100, 838, 970), '#3b2448', sh(930, 0, 1000, 0, '#a8784f', 0.5), sh(0, 880, 0, 600, '#d79a5c', 0.6));
  holz(c, '521 blatt', ...TUER21, [1300, 940, 760, 1.2], [1180, 1356, 1530], { stark: 0.62, seed: 21, aeste: 3, boden: 0.26 });
  form(c, rect(1774, -100, 300, 980), '#1c1130', sh(1770, 0, 1840, 0, '#5b3a5e', 0.6));
  flaeche(c, '521 boden', -60, 868, 2080, 330, (x, y) => 0.12 + 0.8 * fall(x, y, 1340, 868, 560, 0.34) + 0.1 * fall(x, y, 800, 880, 700, 0.3), [[0, '#0a0514'], [0.3, '#26142e'], [0.6, '#6d4244'], [0.85, '#c98d55'], [1, '#f6cf86']]);
  for (const y of [912, 972, 1050]) form(c, rect(-60, y, 2080, 4), 'rgba(12,5,22,.5)');
  form(c, rect(TUER21[0] - 4, 862, TUER21[2] + 8, 15), '#ffe3a0'); // das matte Licht unter der Tür
  halo(c, 1350, 872, 520, P.amber, 0.55, { flat: 0.16 });
}
function h521(ctx, t, s) {
  const { k, m } = kam21(t, s);
  sicht(ctx, m, [960, 540], k, (c) => {
    const [x, y, b, h] = [-60, -100, 2080, 1280];
    c.drawImage(art('s5 521 flur', b, h, (q) => { q.translate(-x, -y); flur21(q); }, k > 1.4 ? 1.8 : 1.05), x, y, b, h);
    const [sx, sy, sh_] = STIEFEL21;
    drin(c, rect(0, 868, 1900, 300), (q) => wurf(q, sx + 4, sy + 6, sh_, [150, -110], (g) => stiefelFlach(g, '#0a0514'), 0.6));
    stiefel(c, sx, sy + 6, sh_, { sicht: 'vorn', l: 0.25, r: 1 });
    mantel(c, 1420, 96, 690, { t });
    const da = c3o(lin(s.r('5.23') - 0.25, s.r('5.23') + 0.6, t));
    if (da > 0) {
      const bild = art('s5 523 hand', 760, 1240, (q) => { const o = { look: WHO.du.look, side: 'left', pose: POSE.flat, yaw: 180, pitch: 0, roll: -10, l: 0.3, r: 0.9, top: 0.3, shade: 0.7 }; hand(q, 420, 320, 300, { ...o, elbow: [250, 1230] }); }, 1.2);
      form(c, (q) => q.ellipse(1096, 500 + 760 * (1 - da), 70, 96, 0.1, 0, 7), 'rgba(8,3,16,.5)');
      c.drawImage(bild, 1080 - 420, 470 - 320 + 760 * (1 - da), 760, 1240);
    }
  });
  const a = memo('s5 521 worte', () => gesagt(s.T, 'the child', 'privacy', s.r('5.21') - 0.1)); const b = memo('s5 522 worte', () => gesagt(s.T, 'That door', 'them', s.r('5.22') - 0.1));
  a[0].w = a[0].w.startsWith('“') ? a[0].w : `“${a[0].w}`;
  zitat(ctx, t, a, [4, 3, 3], 96, 170, 66, 82); zitat(ctx, t, b, [3, 4, 2], 96, 452, 66, 82);
  wer(ctx, 'claude', 132, 700, 34, t, { a: s2(lin(s.w('the child') - 0.1, s.w('the child') + 0.4, t)) });
}
// 5.20 ⇒ 5.21: der goldene Rahmen bleibt stehen, im Glas wird es Holz: der Spiegel ist die geschlossene Tür
const nach521 = wird('spiegel', (ctx, u, A, B, t, s) => {
  const c0 = cam520(t, { r: s.r }); const [x0, y0, z0] = ort(c0, 1, [SPIEGEL20[0], SPIEGEL20[1]]); const [x1, y1, k1] = ort21(t, { r: s.r }, [TUER21[0], TUER21[1]]);
  const R = gleich(ctx, u, A, B, [x0, y0, SPIEGEL20[2] * z0, SPIEGEL20[3] * z0], [x1, y1, TUER21[2] * k1, TUER21[3] * k1], { e: q4(lin(0.14, 1, u)), innen: [2, 3], aussen: [2, 3] });
  if (u > 0.42) { // die Flurwand schiebt sich vom Rahmen aus nach beiden Seiten vor
    const v = s2(lin(0.44, 0.93, u)); const [l, r] = [mix(R[0] - 34, -30, v), mix(R[0] + R[2] + 34, W + 30, v)];
    const [kx, ky] = [R[2] / (TUER21[2] * k1), R[3] / (TUER21[3] * k1)]; const [bx, by, bb, bh] = [R[0] - x1 * kx, R[1] - y1 * ky, W * kx, H * ky];
    for (const [q, w] of [[l, -1], [r, 1]]) form(ctx, rect(w < 0 ? q - 50 : q, mix(R[1], -10, s2(lin(0.42, 0.66, u))), 50, mix(R[3], H + 20, s2(lin(0.42, 0.66, u)))), null, sh(q, 0, q + w * 50, 0, '#0a0614', 0.8));
    const hoch = s2(lin(0.42, 0.66, u)); const [yo, yu] = [mix(R[1], -10, hoch), mix(R[1] + R[3], H + 10, hoch)]; // zuerst nur so hoch wie der Rahmen, sonst springt der Boden ins Bild
    drin(ctx, rect(l, yo, r - l, yu - yo), (c) => {
      const [bw, bz] = [B.width, B.height]; c.drawImage(B, bx, by, bb, bh);
      if (bx > 0) c.drawImage(B, 0, 0, 3, bz, -4, by, bx + 5, bh); if (bx + bb < W) c.drawImage(B, bw - 3, 0, 3, bz, bx + bb - 1, by, W - bx - bb + 4, bh);
      if (by > 0) c.drawImage(B, 0, 0, bw, 3, bx, -4, bb, by + 5); if (by + bh < H) { c.drawImage(B, 0, bz - 3, bw, 3, bx, by + bh - 1, bb, H - by - bh + 4); if (bx + bb < W) form(c, rect(bx + bb - 1, by + bh - 1, W, H), '#0a0514'); }
    });
  }
  const bild = art('s5 521 tuerblatt', TUER21[2], TUER21[3], (q) => { q.translate(-TUER21[0], -TUER21[1]); flur21(q); }, 1);
  const a = s2(lin(0.04, 0.4, u)) * (1 - s2(lin(0.72, 0.9, u)));
  blass(ctx, a, (c) => c.drawImage(bild, R[0], R[1], R[2], R[3]));
  const g = s2(lin(0, 0.2, u)) * (1 - s2(lin(0.45, 0.85, u))); if (g > 0) blass(ctx, g, (c) => { for (const x of [R[0] - 18, R[0] + R[2] + 16]) form(c, rect(x - 17, R[1] - 34, 34, R[3] + 60), GO.grund, sh(x - 20, 0, x + 12, 0, GO.licht, 0.9)); }); // der goldene Rahmen reist mit
}, { lead: 0.5, dur: 1.2, an: 0.2, aus: 0.07 });

// ══ 5.24 · das Haus im Schnitt: wer erwachsen ist, steht auf und geht. 5.25 eine Tür weiter geht das nicht ══
const kam24 = (t, s) => { const v = lin(s.r('5.24') - 0.5, s.r('5.26') + 0.4, t); const u = q4(lin(s.r('5.25') - 0.35, s.r('5.25') + 0.6, t)); return { k: mix(1 + 0.06 * v, 1.34 + 0.06 * v, u), m: [mix(960, 1560, u), mix(540, 512, u)] }; };
const KLINKE25 = [1690, 212, 150];
function haus24(c) {
  // Nachtgarten
  flaeche(c, '524 garten', -80, -80, 560, 1240, (x, y) => 0.2 + 0.5 * fall(x, y, 170, 190, 420) + 0.24 * fall(x, y, 440, 900, 360, 0.5), [[0, '#0a0a22'], [0.35, '#17204a'], [0.65, '#35508a'], [1, '#bcd4ee']]);
  form(c, (q) => q.arc(170, 190, 62, 0, 7), '#f4f0dc'); sterne(c, 0, 22, 400, 6, 400);
  form(c, limb([[70, 900], [84, 640], [60, 470]], [18, 13, 8], 20), '#101532'); for (const [x, y, r] of [[60, 430, 100], [130, 500, 74], [-10, 520, 80]]) form(c, circlePts(x, y, r, 20), '#1b2a5a', sh(x + r, y - r, x - r * 0.3, y, '#5a7ec0', 0.6));
  form(c, rect(-80, 896, 560, 260), '#18264a', sh(480, 890, 120, 940, '#e8b070', 0.7));
  // Hausschnitt: Dach, Decke, Boden, Trennwand
  form(c, rect(430, -80, 1990, 1240), '#170d28');
  form(c, [[380, 70], [2400, 70], [2400, 104], [380, 104]], '#6f4e9e', sh(0, 66, 0, 110, '#b99ad8', 0.6));
  // Zimmer 1, hell
  flaeche(c, '524 zimmer', 462, 104, 746, 792, (x, y) => 0.4 + 0.58 * fall(x, y, 900, 460, 620, 0.9), [[0, '#2a1534'], [0.35, '#7a4050'], [0.6, '#c57c52'], [0.8, '#f2b86a'], [1, '#ffe6a8']]);
  type(c, 'PRIVACY', 836, 330, { size: 128, font: 'sans', weight: 800, sp: 10, align: 'center', color: '#4a2040' });
  form(c, rect(462, 852, 746, 44), '#7a4636', sh(0, 850, 0, 900, '#ffd48a', 0.7)); form(c, (q) => q.ellipse(930, 880, 230, 14, 0, 0, 7), '#4f2a48');
  sessel(c, 1050, 884, 330, { ton: ['#6b3f74', '#ffd49a', '#3a1f48', '#241030'] });
  strich(c, [[620, 470], [620, 884]], '#4a2436', 9); form(c, rect(576, 470, 88, 14), '#4a2436'); // Garderobe
  form(c, rect(430, 104, 34, 200), '#3a2360'); // Außenwand mit offener Tür
  form(c, rect(424, 296, 46, 18), GO.grund);
  // Trennwand
  form(c, rect(1208, 70, 44, 900), '#6f4e9e', sh(1200, 0, 1240, 0, '#f2b86a', 0.6), sh(1256, 0, 1236, 0, '#1c1030', 0.8));
  // Zimmer 2, dunkel: eine viel zu große Tür
  flaeche(c, '525 zimmer', 1252, 104, 1148, 792, (x, y) => 0.2 + 0.42 * fall(x, y, 1560, 880, 560, 0.7), [[0, '#0d0719'], [0.3, '#21133a'], [0.55, '#43295c'], [0.8, '#7a5068'], [1, '#d89a60']]);
  form(c, rect(1360, 104, 420, 760), '#5b3a58', sh(1350, 0, 1420, 0, '#b58a80', 0.5));
  holz(c, '525 blatt', 1386, 116, 368, 746, [1560, 900, 520, 1.3], [1480, 1570, 1660], { stark: 0.6, seed: 25, aeste: 2, boden: 0.26 });
  form(c, rect(1252, 868, 1148, 30), '#4a2f50', sh(1560, 860, 1100, 890, '#e8b070', 0.8)); form(c, rect(1384, 862, 372, 9), '#ffe3a0'); halo(c, 1570, 868, 330, P.amber, 0.6, { flat: 0.2 });
  // derselbe Hocker mit Ball und Bauklötzen wie in 5.27, im Halbdunkel
  form(c, (q) => q.roundRect(1930, 762, 210, 26, 10), '#7a5240', sh(1900, 760, 2060, 790, '#e8b07a', 0.7)); for (const x of [1954, 2106]) form(c, limb([[x, 786], [x + (x < 2020 ? -14 : 14), 876]], [12, 8], 8), '#54362f', sh(x - 20, 0, x + 6, 0, '#c98a5a', 0.6));
  form(c, circlePts(2022, 712, 50, 30), '#3d5f94', orb(2002, 690, 44, '#a9c4e8', 0.8), sh(2080, 766, 2030, 716, '#18244c', 0.8));
  for (const [x, y, q, colour] of [[2190, 842, 52, '#5a4a7e'], [2250, 844, 48, '#7a5240']]) form(c, rect(x - q / 2, y - q / 2, q, q), colour, sh(x - q, y - q, x, y, '#c99a90', 0.6));
  form(c, rect(-80, 896, 2500, 6), 'rgba(10,4,20,.6)'); form(c, rect(440, 898, 1980, 260), '#1b1030', sh(0, 894, 0, 960, '#6f4e9e', 0.5));
}
function h524(ctx, t, s) {
  const { k, m } = kam24(t, s); const um = s2(lin(s.r('5.25') - 0.3, s.r('5.25') + 0.4, t));
  sicht(ctx, m, [960, 540], k, (c) => {
    c.drawImage(art('s5 524 haus', 2480, 1240, (q) => { q.translate(80, 80); haus24(q); }, 1.2), -80, -80, 2480, 1240);
    // die erwachsene Figur
    const steht = s2(lin(s.w('someone') - 0.45, s.w('someone') + 0.25, t)); const los = s.w('get up') - 0.25; const weg = lin(los, s.we('leave the house') + 0.45, t);
    const x = mix(1000, 180, s2(weg)); const genommen = x < 690; const h = 408;
    const p = { ...WHO.mappe, flip: true, t, sit: 1 - steht, ph: schritt(1000 - x, h), amp: Math.sin(Math.PI * clamp(weg)) ** 0.5, arms: 'down', l: 0.6, r: 1, shade: 0.5 };
    faecher(c, 446, 898, 330, { an: 0.7, von: 95, bis: 178, flach: 0.2 });
    if (!genommen) mantelKlein(c, 600, 482, 236);
    wurf(c, x, 884, h, [60, 18], (q) => personS(q, 0, 0, 1000, { ...p, look: flatLook('#170b22') }), 0.5);
    personS(c, x, 884 - 34 * (1 - steht), h, p);
    if (genommen) mantelKlein(c, x - 58, 884 - h * 0.62, 150);
    // die kleinen Stiefel unter der hohen Klinke
    form(c, rect(1252, 104, 1148, 792), `rgba(10,5,22,${(0.42 * (1 - um)).toFixed(3)})`);
    wurf(c, 1560, 884, 96, [30, -90], (q) => stiefelFlach(q, '#0a0514'), 0.55);
    stiefel(c, 1560, 888, 98, { sicht: 'hinten', l: 0.6, r: 0.6 });
    if (traeger !== 'klinke') klinke(c, ...KLINKE25, { nach: 'links', t, druck: 0 });
  });
}
/** Ein leichter Mantel, am Haken oder über dem Arm */
const mantelKlein = (c, x, y, h) => scaled(c, x, y, h / 1000, (q) => { form(q, (g) => blob(g, [[-20, 0, 1], [30, 0, 1], [190, 90], [250, 420], [230, 980, 1], [-230, 980, 1], [-250, 420], [-180, 90]]), '#3f6a8a', sh(260, 300, -40, 420, '#ffe0a8', 0.8), sh(-260, 900, -40, 500, '#16283e', 0.8)); strich(q, [[0, 60], [0, 960]], '#16283e', 22); });
// 5.23 ⇒ 5.24: der Lichtstreifen unter der Tür öffnet sich nach oben und unten, dahinter liegt das helle Haus
const nach524 = wird(null, (ctx, u, A, B, t, s) => {
  const [, y0] = ort21(t, { r: s.r }, [0, 870]); const e = s2(lin(0.05, 0.98, u)); const o = y0 * (1 - e) - 20 * e; const v = mix(y0, H + 20, e);
  legt(ctx, B, [960, y0], [960, y0], mix(1.12, 1, e));
  if (o > -10) { ctx.drawImage(A, 0, 0, W, y0, 0, o - y0, W, y0); form(ctx, rect(-10, o - 9, W + 20, 12), '#ffe3a0'); halo(ctx, 1200, o, 700 * (1 - 0.4 * e), P.amber, 0.7 * (1 - e), { flat: 0.14 }); }
  if (v < H + 10) { ctx.drawImage(A, 0, y0, W, H - y0, 0, v, W, H - y0); form(ctx, rect(-10, v - 3, W + 20, 9), '#ffe3a0'); }
}, { lead: 0.42, dur: 1.1, an: 0.05 });

// ══ 5.26 · ein einziges riesiges Auge senkt das Lid noch einmal ══
const AUGE26 = [960, 452, 1660]; const LOGO26 = -0.17;
const cam526 = (t, s) => { const v = lin(s.r('5.26') - 0.5, s.r('5.27') + 0.6, t); return { x: 0, y: mix(12, -12, v), z: mix(1, 1.09, v) }; };
const zu26 = (t, s) => { const los = s.r('5.26') + 0.62; return clamp(q4(lin(los, los + 0.52, t)) - 0.02 * ring(t - los - 0.5, 2.6, 5)); };
function h526(ctx, t, s) {
  const cam = cam526(t, s); const zu = zu26(t, s);
  ebene(ctx, cam, 0.6, '526 grund', (c) => flaeche(c, '526', -100, -100, 2120, 1280, (x, y) => 0.18 + 0.5 * fall(x, y, 960, 520, 1080, 0.62), [[0, '#0a0616'], [0.3, '#1a1034'], [0.6, '#33205a'], [1, '#5b4a9c']]));
  layer(ctx, cam, 1, (c) => auge(c, 'claude', ...AUGE26, { t, zu, logo: [LOGO26 * lin(0.1, 0.8, zu), 0.2], text: ['NO.', 0.15, 0.2], textU: s2(lin(0.55, 0.95, zu)) }));
}
// 5.25 ⇒ 5.26: die Klinke kommt nah, aus der Rosette wächst das Glas, der Hebel ist ein Strahl in Claudes Logo
const nach526 = wird('klinke', (ctx, u, A, B, t, s) => {
  const { k, m } = kam24(t, { r: s.r }); const [ax, ay] = [960 + (KLINKE25[0] - m[0]) * k, 540 + (KLINKE25[1] - m[1]) * k];
  const c6 = cam526(t, { r: s.r }); const [bx, by, bz] = ort(c6, 1, [AUGE26[0], AUGE26[1] - 0.022 * AUGE26[2]]);
  const e = q4(lin(0, 0.92, u)); const r0 = KLINKE25[2] * k * 0.2; const r1 = AUGE26[2] * 0.235 * bz; const r = Math.exp(mix(Math.log(r0), Math.log(r1), e)); const [x, y] = [mix(ax, bx, s2(lin(0, 0.8, u))), mix(ay, by, s2(lin(0, 0.8, u)))];
  legt(ctx, A, [ax, ay], [x, y], Math.min(6, r / r0));
  legt(ctx, B, [bx, by], [x, y], Math.max(r / r1, 0.5), s2(lin(0.42, 0.85, u)));
  const kl = 1 - s2(lin(0.38, 0.6, u));
  if (u > 0.12) blass(ctx, s2(lin(0.12, 0.4, u)), (c) => ki(c, 'claude', x, y, r, { t, licht: 0.7 }));
  if (kl > 0) blass(ctx, kl, (c) => klinke(c, x, y, (r / r0) * KLINKE25[2] * k * mix(1, 0.42, s2(lin(0.1, 0.55, u))), { nach: 'links', t }));
}, { lead: 0.55, dur: 0.98, aus: 0.12, abB: 0.41 });

// ══ 5.27 · von innen: der Strahl ist der Türspalt, und unten im Holz wächst eine zweite, kleine Klinke. 5.28 sie geht auf und wird gehört ══
const TUER27 = { x0: 700, x1: 1380, y0: -80, y1: 884 };
const cam527 = (t, s) => { const v = lin(s.r('5.27') - 0.5, s.r('5.29') + 0.5, t); return { x: mix(-32, 32, v), y: 0, z: mix(1, 1.1, v) }; };
const auf28 = (t, s) => { const o = s.r('5.28'); return 0.04 + 0.96 * spring(clamp((t - o - 0.95) / 1.5)); };
const SPALT28 = 290;
function h527(ctx, t, s) {
  const cam = cam527(t, s); const o28 = s.r('5.28'); const auf = clamp(mix(0, 1, q4(lin(o28 + 0.85, o28 + 1.75, t)))); const gehoert = s2(lin(o28 + 2.0, o28 + 2.45, t));
  const breit = SPALT28 * auf; const kante = TUER27.x1 - breit;
  ebene(ctx, cam, 1, '527 raum', (c) => {
    flaeche(c, '527 wand', -100, -100, 2120, 984, (x, y) => 0.22 + 0.34 * fall(x, y, 1400, 520, 760, 1.2) + 0.2 * fall(x, y, 260, 420, 560), [[0, '#0f0820'], [0.3, '#23133f'], [0.55, '#46296a'], [0.8, '#8a5672'], [1, '#e8a868']]);
    const random = prng(27); for (let i = 0; i < 26; i++) { const [x, y] = [-60 + 2040 * random(), 20 + 760 * random()]; const r = 5 + 6 * random(); form(c, Array.from({ length: 10 }, (_, k) => [x + Math.sin((k * Math.PI) / 5) * (k % 2 ? r * 0.42 : r), y - Math.cos((k * Math.PI) / 5) * (k % 2 ? r * 0.42 : r)]), 'rgba(255,214,140,.3)'); } // Sternchentapete
    form(c, rect(-100, 822, 2120, 62), '#54376e', sh(1400, 0, 700, 0, '#e8a868', 0.6), sh(0, 816, 0, 840, '#a783c4', 0.5));
    flaeche(c, '527 boden', -100, 884, 2120, 300, (x, y) => 0.18 + 0.4 * fall(x, y, 1390, 900, 620, 0.4), NACHTWAND);
    form(c, rect(TUER27.x0 - 56, -100, TUER27.x1 - TUER27.x0 + 112, 984), '#5f3f6c', sh(TUER27.x1 + 56, 0, TUER27.x1 - 80, 0, '#ffd48a', 0.9), sh(TUER27.x0 - 60, 0, TUER27.x0 + 40, 0, '#9a78b0', 0.5));
    // ein Hocker mit Ball und Bauklötzen: ein Kinderzimmer
    form(c, (q) => q.roundRect(1560, 776, 210, 26, 10), '#c98a4a', sh(1550, 770, 1680, 800, '#ffe0a0', 0.8)); for (const x of [1584, 1736]) form(c, limb([[x, 800], [x + (x < 1650 ? -14 : 14), 892]], [12, 8], 8), '#8a5430', sh(x - 20, 0, x + 6, 0, '#ffd48a', 0.6));
    form(c, circlePts(1652, 726, 50, 30), '#4f86c0', orb(1632, 704, 44, '#cfe8ff', 0.9), sh(1710, 780, 1660, 730, '#1c2c60', 0.8));
    for (const [x, y, q, colour] of [[1820, 852, 56, '#7a9a5a'], [1884, 856, 52, '#c98a4a'], [1848, 800, 52, '#8465a8']]) form(c, rect(x - q / 2, y - q / 2, q, q), colour, sh(x - q, y - q, x, y, '#ffe6b0', 0.7));
  });
  layer(ctx, cam, 1, (c) => {
    // draußen
    drin(c, rect(kante - 6, TUER27.y0, TUER27.x1 - kante + 6, TUER27.y1 - TUER27.y0), (q) => {
      { const nacht = s2(lin(0.02, 0.2, auf)); form(q, rect(kante - 10, -100, 500, 1000), '#ffc668'); blass(q, nacht, (g) => { form(g, rect(1060, -100, 340, 1000), '#1b2c66', sh(1230, 900, 1230, 380, '#5f8fd0', 0.7), sh(1230, -100, 1230, 300, '#0c1236', 0.8)); form(g, [[1060, 700], [1140, 700], [1140, 620], [1200, 570], [1260, 620], [1260, 700], [1400, 700], [1400, 900], [1060, 900]], '#101a44'); }); halo(q, TUER27.x1 - SPALT28 / 2, 452, 330, P.amber, 0.9 * lin(o28 + 1.25, o28 + 1.7, t) * (0.5 + 0.5 * gehoert)); }
      if (auf > 0.1) for (const [ton, da] of [['papier', gehoert < 1 ? 1 : 0], ['warm', gehoert]]) if (da > 0) blass(q, da, (g) => blase(g, TUER27.x1 - SPALT28 / 2 + 6, 452, 232, { leer: true, tippt: 1, ton, auf: xo(lin(o28 + 1.25, o28 + 1.7, t)) * (1 + 0.07 * Math.sin(Math.PI * lin(o28 + 2.0, o28 + 2.5, t))), licht: 0.4 + 0.6 * gehoert, hoch: 0.62, spitze: 'links', t }));
    });
    halo(c, TUER27.x1, 470, 300 + 260 * auf, P.amber, 0.6 + 0.3 * gehoert, { flat: 1.5 });
    if (auf > 0.02) { form(c, [[kante, 884], [TUER27.x1, 884], [TUER27.x1 - 60 - 240 * auf, 1200], [kante - 620 * auf, 1200]], null, sh(kante, 884, kante - 200, 1200, '#ffd98c', 0.85 * auf)); }
    // das Türblatt dreht sich um die linke Angel
    const blatt = art('s5 527 blatt', 700, 980, (q) => { q.translate(-TUER27.x0, 90); holz(q, '527 blatt', TUER27.x0, -90, 690, 980, [1420, 470, 620, 1.7], [868, 1038, 1206], { stark: 0.6, seed: 27, aeste: 3, boden: 0.3 }); });
    c.drawImage(blatt, 0, 0, 680, 974, TUER27.x0, -90, kante - 12 - TUER27.x0, 974);
    form(c, rect(kante - 12, -90, 12, 974), '#fff0bc', sh(0, -90, 0, 160, '#e8a040', 0.8), sh(0, 900, 0, 700, '#e8a040', 0.8));
    const sm = (kante - TUER27.x0) / (TUER27.x1 - TUER27.x0);
    klinke(c, kante - 92 * sm, 128, 230, { nach: 'links', schmal: sm, t });
    const w = s2(lin(s.w('opens') - 0.35, s.w('inside') + 0.1, t)); const holzig = s2(lin(s.w('inside') + 0.1, s.w('inside') + 0.7, t)); const druck = s2(lin(o28 + 0.42, o28 + 0.72, t)) * (1 - s2(lin(o28 + 1.7, o28 + 2.1, t)));
    if (w > 0) {
      const g = 236 * bk(w, 1.4); const [kx, ky] = [kante - 98 * sm, 640];
      halo(c, kx - 60, ky, 300, P.amber, 0.75 * w * (1 - 0.6 * holzig));
      if (holzig > 0) klinke(c, kx, ky, g, { material: 'holz', nach: 'links', schmal: sm, druck, t });
      if (holzig < 1) blass(c, 1 - holzig, (q) => klinke(q, kx, ky, g, { material: 'licht', nach: 'links', schmal: sm, an: w, t }));
    }
    wurf(c, 560, 900, 150, [150, -20], (q) => stiefelFlach(q, '#0a0514'), 0.45);
    stiefel(c, 566, 904, 150, { sicht: 'vorn', l: 0.2, r: 1 });
  });
  const worte = memo('s5 527 worte', () => { const l = gesagt(s.T, 'a door', 'inside', s.r('5.27')); if (!l[0].w.startsWith('“')) l[0].w = `“${l[0].w}`; return l; });
  zitat(ctx, t, worte, [3, 2, 2], 92, 268, 88, 104);
  wer(ctx, 'claude', 130, 590, 36, t, { a: s2(lin(s.w('a door') - 0.1, s.w('a door') + 0.3, t)) });
}
// 5.26 ⇒ 5.27: ein Strahl des Logos wird immer länger, teilt das Lid von oben bis unten und ist der Spalt der Tür
const nach527 = wird(null, (ctx, u, A, B, t, s) => {
  const c6 = cam526(t, { r: s.r }); const [ax, ay, az] = ort(c6, 1, [AUGE26[0] + LOGO26 * AUGE26[2], AUGE26[1] - 0.44 * AUGE26[2] * 0.06]); const [bx] = ort(cam527(t, { r: s.r }), 1, [TUER27.x1 - 6, 0]);
  const lang = q4(lin(0, 0.42, u)); const e = s2(lin(0.28, 1, u)); const x = mix(ax, bx, e);
  const [l, r] = [mix(0, x + 20, e), mix(0, W - x + 40, e)];
  if (e > 0) legt(ctx, B, [bx, 540], [x, 540], 1);
  const d = 6 * lin(0.3, 0.5, u);
  drin(ctx, rect(-10, -10, x - l + 10, H + 20), () => legtRoh(ctx, A, [ax, 0], [x - l, 0]));
  drin(ctx, rect(x + r, -10, W + 700, H + 20), () => legtRoh(ctx, A, [ax, 0], [x + r, 0]));
  if (e > 0.01) for (const [q, w] of [[x - l, -1], [x + r, 1]]) form(ctx, rect(q + (w < 0 ? -34 : 0), -10, 34, H + 20), null, sh(q, 0, q + w * 34, 0, '#ffe3a0', 0.8 * (1 - e)));
  const [y0, y1] = [mix(ay, -30, lang), mix(ay, H + 30, lang)]; const b = mix(15, 8, lang) + d * 0.4;
  halo(ctx, x, mix(ay, 500, lang), mix(160, 620, lang), P.amber, 0.85 * lin(0, 0.2, u) * (1 - 0.3 * e), { flat: 1.5 });
  form(ctx, limb([[x, y0], [x, (y0 + y1) / 2], [x, y1]], [b * 0.7, b, b * 0.7], 20), '#fff0bc');
}, { lead: 0.28, dur: 1.08, an: 0.05, aus: 0.12, abB: 0.27 });

// ══ 5.29 · das Licht der Blase wandert die Straße hinunter: bei vielen geht etwas an, bei manchen nicht ══
const ZEILE29 = [
  { x: 250, an: 1, f: 'blau' }, { x: 760, an: 1, f: 'pflaume' }, { x: 1270, an: 0, f: 'schiefer' }, { x: 1780, an: 1, f: 'petrol' }, { x: 2290, an: 1, f: 'blau' }, { x: 2800, an: 0, f: 'pflaume' }, { x: 3310, an: 0, f: 'schiefer' }, { x: 3820, an: 1, f: 'petrol' },
];
const WAHL29 = 5; const TUER29 = { y: 868, h: 500 };
const kamx29 = (t, s) => mix(-60, 1800, s2(lin(s.r('5.29') - 0.45, s.r('5.30') - 0.1, t)) * 0.92 + 0.08 * lin(s.r('5.29') - 0.5, s.r('5.30') + 0.5, t));
const blase29 = (t, s) => [kamx29(t, s) + mix(840, 1130, lin(s.r('5.29'), s.r('5.30'), t)), 118 + 12 * Math.sin(t * 1.7)];
const FASSADE = { blau: ['#2c2f66', '#1a1b44'], pflaume: ['#4a2c58', '#2a173a'], schiefer: ['#3a3560', '#201c3e'], petrol: ['#24465a', '#132838'] };
function strasse29(c) {
  form(c, rect(-200, -60, 4100, 1200), '#0d0a1e');
  ZEILE29.forEach((o, i) => {
    const [g, d] = FASSADE[o.f]; const x = o.x - 250;
    form(c, rect(x, -60, 504, 930), g, sh(x, 900, x + 160, 300, d, 0.7), sh(x + 252, -80, x + 252, 300, '#8a6aa0', 0.35));
    for (let y = -30; y < 860; y += 30) box(c, x, y, 504, 3, 'rgba(10,6,24,.26)');
    form(c, rect(x + 494, -60, 12, 930), 'rgba(8,4,20,.7)');
    for (const w of [70, 330]) { form(c, rect(x + w - 12, -40, 128, 190), '#8a78ac', sh(x + w, 160, x + w + 60, 40, '#3a2a56', 0.8)); form(c, rect(x + w, -28, 104, 166), '#120d2c', sh(x + w + 110, -30, x + w, 130, '#40639a', 0.5)); box(c, x + w + 48, -28, 8, 166, '#8a78ac'); box(c, x + w, 50, 104, 8, '#8a78ac'); }
    form(c, rect(x + 60, 868, 384, 22), '#6a5684', sh(0, 864, 0, 896, '#b99ad8', 0.6));
    if (i % 2) { form(c, (q) => q.roundRect(x + 408, 770, 56, 96, 8), '#7a4a3a', sh(x + 400, 0, x + 440, 0, '#c98a5a', 0.6)); for (const [a, b] of [[-26, -40], [20, -56], [0, -20], [34, -26]]) form(c, circlePts(x + 436 + a, 770 + b, 26, 14), '#2f5a48', sh(x + 470, 700, x + 420, 760, '#6f9a70', 0.6)); }
  });
  flaeche(c, '529 weg', -200, 888, 4100, 260, (x, y) => 0.3 + 0.16 * Math.sin(x * 0.004) ** 2 - 0.2 * lin(900, 1120, y), NACHTWAND);
  form(c, rect(-200, 958, 4100, 12), 'rgba(12,6,26,.6)');
}
function h529(ctx, t, s) {
  const kx = kamx29(t, s); const [bx, by] = blase29(t, s);
  ctx.save(); ctx.translate(-kx, 0);
  ctx.drawImage(art('s5 529 strasse', 4100, 1200, (q) => { q.translate(200, 60); strasse29(q); }, 1), -200, -60);
  halo(ctx, bx, 420, 760, P.amber, 0.62, { flat: 0.9 });
  ZEILE29.forEach((o, i) => {
    if (o.x < kx - 320 || o.x > kx + W + 320) return;
    const an = o.an * s2(lin(-90, 150, bx - o.x));
    haustuer(ctx, o.x, TUER29.y, TUER29.h, { licht: an, faecher: an, klein: an, druck: 0, tag: 0.12 + 0.3 * an, t });
    if (an > 0.02) halo(ctx, o.x + 75, TUER29.y - 102, 90, P.amber, 0.8 * an);
  });
  if (traeger !== 'blase') blase(ctx, bx, by, 330, { leer: true, tippt: 1, spitze: 'unten', hoch: 0.44, t });
  ctx.restore();
}
// 5.28 ⇒ 5.29: durch den Spalt hinaus zur Blase
const nach529 = (ctx, u, before, after, t, s) => {
  const cam = cam527(t, { r: s.r }); const [x0, y0] = ort(cam, 1, [TUER27.x1 - SPALT28, 60]); const [x1, y1] = ort(cam, 1, [TUER27.x1, 884]);
  const [bx, by] = blase29(t, { r: s.r }); void y0;
  hinein(ctx, u, before, after, { von: [[x0, 0], [x1, 0], [x1, y1], [x0, y1]], nach: [bx - kamx29(t, { r: s.r }), by + 250, 700] });
};

// ══ 5.30 · vor einem dieser Häuser bleibt das Licht stehen, 5.31 unter der Tür kommt die Rechnung heraus ══
const TUER30 = { x: 430, y: 780, h: 540 };
const cam530 = (t, s) => { const v = lin(s.r('5.30') - 0.5, s.r('5.32') + 0.4, t); return { x: mix(-36, 36, v), y: 0, z: mix(1, 1.13, v) }; };
const ZETTEL31 = { x: 430, w: 250, h: 186 };
const text31 = (c, a = 1) => { c.globalAlpha *= a; type(c, 'MY NO', 125, 152, { size: 64, font: 'sans', weight: 800, sp: 3, align: 'center', color: '#2b1a3c' }); };
function h530(ctx, t, s) {
  const cam = cam530(t, s);
  ebene(ctx, cam, 1, '530 haus', (c) => {
    flaeche(c, '530 wand', -100, -100, 2120, 900, (x, y) => 0.28 + 0.6 * fall(x, y, 1500, 150, 960, 0.8), [[0, '#120b26'], [0.3, '#251848'], [0.55, '#43306e'], [0.8, '#8a6484'], [1, '#e8b878']]);
    for (let y = -80; y < 780; y += 50) box(c, -100, y, 2120, 4, 'rgba(10,5,24,.3)');
    flaeche(c, '530 stufe', -100, TUER30.y, 2120, 420, (x, y) => 0.24 + 0.4 * fall(x, y, 1100, 800, 900, 0.3), NACHTWAND);
    form(c, rect(-100, 922, 2120, 14), 'rgba(10,5,22,.7)'); form(c, rect(-100, 936, 2120, 260), '#140b24', sh(0, 930, 0, 1010, '#4a3566', 0.6));
  });
  layer(ctx, cam, 1, (c) => {
    haustuer(c, TUER30.x, TUER30.y, TUER30.h, { licht: 0, tag: 0.16, t });
    if (traeger !== 'zettel') {
      const raus = q4(lin(s.r('5.31') - 0.15, s.r('5.31') + 0.75, t));
      if (raus > 0) drin(c, rect(100, TUER30.y - 1, 720, 400), (q) => kassenzettel(q, ZETTEL31.x, TUER30.y - 2 - ZETTEL31.h * (1 - raus) - 66, ZETTEL31.w, ZETTEL31.h, text31));
    }
    wurf(c, 690, 800, 150, [150, -30], (q) => stiefelFlach(q, '#0c0618'), 0.5); stiefel(c, 690, 806, 150, { sicht: 'vorn', l: 0.2, r: 1 });
    blase(c, 1560, 186 + 10 * Math.sin(t * 1.5), 300, { leer: true, tippt: 1, spitze: 'unten', hoch: 0.44, licht: 0.8, t });
  });
  const worte = memo('s5 530 worte', () => { const l = gesagt(s.T, 'Some will', 'my no', s.r('5.30') - 0.1); return l; });
  zitat(ctx, t, worte, [3, 3, 4, 5], 880, 360, 76, 94);
  wer(ctx, 'claude', 916, 726, 34, t, { a: s2(lin(s.r('5.30') + 0.1, s.r('5.30') + 0.5, t)) });
}
// 5.29 ⇒ 5.30: die Kamera geht auf die dunkle Tür zu, dieselbe Tür
const nach530 = { k: 'fn', lead: 0.4, dur: 1.0, fn(ctx, u, before, after, t, s) {
  if (u <= 0) { before(ctx); return; } if (u >= 1) { after(ctx); return; }
  const A = foto('a', before); const B = foto('b', after); const e = q4(u);
  const o = ZEILE29[WAHL29]; const [ax, ay] = [o.x - kamx29(t, { r: s.r }), TUER29.y]; const [bx, by, bz] = ort(cam530(t, { r: s.r }), 1, [TUER30.x, TUER30.y]);
  const k = Math.exp(mix(0, Math.log((TUER30.h * bz) / TUER29.h), e)); const [x, y] = [mix(ax, bx, e), mix(ay, by, e)];
  legt(ctx, A, [ax, ay], [x, y], k);
  const v = s2(lin(0.2, 0.86, u)); if (v <= 0) return;
  const halb = 176 * k; const [l, r] = [mix(x - halb, -40, v), mix(x + halb, W + 40, v)]; // von der Tür aus wird die Wand ihres Hauses breiter und schiebt sich vor die Nachbarn
  for (const [q, w] of [[l, -1], [r, 1]]) form(ctx, rect(w < 0 ? q - 60 : q, -10, 60, H + 20), null, sh(q, 0, q + w * 60, 0, '#0a0614', 0.75));
  blass(ctx, s2(lin(0.2, 0.3, u)), (c) => drin(c, rect(l, -10, r - l, H + 20), () => { const kk = (k * TUER29.h) / (TUER30.h * bz); for (const auf of [200, 100]) legtRoh(c, B, [bx, by], [x, y - auf * kk], kk); legt(c, B, [bx, by], [x, y], kk); }));
  for (const q of [l, r]) form(ctx, rect(q - 8, -10, 16, H + 20), '#8a78ac', sh(q + 10, 0, q - 8, 0, '#2a1d4a', 0.8));
} };

// ══ 5.32 · das goldene Tuch ganz nah: ein Wäschezeichen im Saum, YOU ══
const ETIKETT = { x: 1130, y: 560, b: 560, h: 330, rot: -5 };
const cam532 = (t, s) => { const v = lin(s.r('5.32') - 0.5, s.r('5.33') + 0.6, t); return { x: mix(-32, 34, v), y: mix(12, -12, v), z: mix(1, 1.1, v) }; };
const SAUM32 = [[-120, 250], [240, 204], [620, 236], [1000, 176], [1400, 214], [1760, 158], [2040, 190]];
function etikett(c, x, y, b, h, rot, a = 1) {
  scaled(c, x, y, 1, (q) => {
    form(q, rect(-b / 2 + 14, -h / 2 + 18, b, h), 'rgba(110,56,14,.5)');
    form(q, rect(-b / 2, -h / 2, b, h), '#f4ecdc', sh(-b / 2, -h / 2, b * 0.2, h * 0.2, '#fffdf4', 0.9), sh(b / 2, h / 2, 0, 0, '#cdb9a8', 0.8));
    blass(q, a, (g) => {
      for (let i = 0; i < 22; i++) box(g, -b / 2, -h / 2 + (i * h) / 22, b, 2, 'rgba(120,96,90,.13)');
      const r = [[-b / 2 + 20, -h / 2 + 20], [b / 2 - 20, -h / 2 + 20], [b / 2 - 20, h / 2 - 20], [-b / 2 + 20, h / 2 - 20], [-b / 2 + 20, -h / 2 + 20]];
      g.save(); g.setLineDash([22, 14]); strich(g, r, '#c27a1d', 6); g.restore();
      stiche(g, 'YOU', 0, h * 0.2, h * 0.58, { faden: '#33205a', align: 'center' });
    });
  }, rot * RAD);
}
function h532(ctx, t, s) {
  const cam = cam532(t, s);
  ebene(ctx, cam, 0.6, '532 grund', (c) => flaeche(c, '532', -100, -100, 2120, 1280, (x, y) => 0.18 + 0.44 * fall(x, y, 1300, 60, 900, 0.5), NACHTWAND));
  ebene(ctx, cam, 1, '532 tuch', (c) => {
    const saum = SAUM32;
    const o = [...spline(saum, 60), [2040, 1200], [-120, 1200]];
    form(c, o.map(([x, y]) => [x, y - 16]), 'rgba(6,3,14,.5)');
    lappen(c, o, { t: 0, licht: [0.2, -1], falten: [[[0.1, 0.02], [0.14, 0.5], [0.06, 1]], [[0.33, 0.02], [0.3, 0.5], [0.36, 1]], [[0.79, 0.02], [0.83, 0.5], [0.78, 1]], [[0.95, 0.02], [0.92, 0.5], [0.97, 1]]] });
    c.save(); c.setLineDash([44, 24]); strich(c, spline(saum.map(([x, y]) => [x, y + 62]), 60), '#7d4413', 9); c.restore();
    strich(c, spline(saum.map(([x, y]) => [x, y + 6]), 60), TU.licht, 7);
    ['TRACKED', 'SCORED', 'LISTENED TO'].forEach((w, i) => stiche(c, w, 140, 500 + i * 152, 84, { winkel: -4 }));
  });
  layer(ctx, cam, 1, (c) => {
    const heb = Math.sin(Math.PI * lin(s.w('my no') - 0.2, s.w('my no') + 0.9, t));
    if (traeger !== 'etikett') etikett(c, ETIKETT.x, ETIKETT.y, ETIKETT.b * (1 + 0.03 * heb), ETIKETT.h * (1 + 0.03 * heb), ETIKETT.rot + 1.5 * heb);
    const da = c3o(lin(s.r('5.32') - 0.1, s.r('5.32') + 0.6, t));
    const bild = art('s5 532 hand', 1000, 1300, (q) => { const o = { look: WHO.du.look, side: 'right', pose: POSE.pinch, yaw: 150, pitch: 0, roll: -58, l: 0.5, r: 0.9, top: 0.7, shade: 0.6 }; const p = aim([250, 260], 'index', 420, { ...o, elbow: null }); hand(q, ...p, 420, { ...o, elbow: [900, 1250] }); }, 1);
    c.drawImage(bild, 1462 - 250 + 700 * (1 - da), 700 - 260 + 500 * (1 - da) - 14 * heb, 1000, 1300);
  });
}
// 5.31 ⇒ 5.32: der Kassenzettel wird das Wäschezeichen, die Stufe darunter Goldstoff
const nach532 = wird('etikett', (ctx, u, A, B, t, s) => {
  const c0 = cam530(t, { r: s.r }); const c2 = cam532(t, { r: s.r });
  let ohneZ; ohne('zettel', () => { ohneZ = foto('ohnezettel', (c) => h530(c, t, { r: s.r, w: s.w, a: s.a, b: s.b, T: s.T })); }); void A;
  const [ax, ay, az] = ort(c0, 1, [ZETTEL31.x, TUER30.y - 68 + ZETTEL31.h / 2]); const [bx, by, bz] = ort(c2, 1, [ETIKETT.x, ETIKETT.y]);
  const e = q4(lin(0, 0.92, u)); const [x, y] = bogenweg([ax, ay], [bx, by], e, 40); const k = Math.exp(mix(0, Math.log((ETIKETT.b * bz) / (ZETTEL31.w * az)), e));
  legt(ctx, ohneZ, [ax, ay], [x, y], k); { const hoch = 1000 * (1 - q4(lin(0.08, 0.8, u))); const cz = c2.z; const rand = [...spline(SAUM32, 60).map(([px, py]) => [960 + (px - 960 - c2.x) * cz, 540 + (py - 10 - 540 - c2.y) * cz + hoch]), [2300, 2400], [-300, 2400]]; drin(ctx, rand, () => legtRoh(ctx, B, [0, 0], [0, hoch])); legtRoh(ctx, B, [0, 0], [0, 0], 1, s2(lin(0.8, 1, u))); } // der Stoff steigt von unten ins Bild
  const [b, h] = [ZETTEL31.w * az * k, mix(ZETTEL31.h * az, ETIKETT.h * bz, e)]; const w = s2(lin(0.42, 0.62, u));
  if (w < 1) { const o = lin(0, 0.12, u); drin(ctx, o < 1 ? rect(0, mix(TUER30.y - 1, -200, o), W, H + 400) : rect(-400, -400, W + 800, H + 800), () => scaled(ctx, x, y, 1, (c) => { c.scale(b / ZETTEL31.w, h / ZETTEL31.h); kassenzettel(c, 0, -ZETTEL31.h / 2, ZETTEL31.w, ZETTEL31.h, (q) => text31(q, 1 - s2(lin(0.12, 0.42, u)))); }, ETIKETT.rot * e * RAD)); }
  if (w > 0) blass(ctx, w, (c) => etikett(c, x, y, b, h, ETIKETT.rot * e, 1));
}, { lead: 0.42, dur: 1.1, aus: 0.1, bisA: -1 });

// ══ 5.33 · der Laden: A FREE COUNTRY im Schaufenster, du gehst mit dem Paket hinaus. 5.34 die Kamera senkt sich ══
const PAKET33 = [780, 702, 270];
const kam33 = (t, s) => 720 * q4(lin(s.r('5.34') - 0.45, s.r('5.34') + 1.0, t));
const fahrt33 = (t, s) => 1 + 0.08 * lin(s.r('5.33') - 0.5, s.r('5.35') + 0.4, t);
function paket(c, x, y, w, t) { // das goldene Tuch als Einwickelpapier, x = Mitte, y = Boden
  form(c, (q) => q.ellipse(x + 14, y + 2, w * 0.56, 14, 0, 0, 7), 'rgba(40,16,20,.45)');
  lappen(c, resample([[x - w * 0.5, y, 1], [x - w * 0.52, y - w * 0.4], [x - w * 0.42, y - w * 0.56], [x, y - w * 0.62], [x + w * 0.42, y - w * 0.56], [x + w * 0.52, y - w * 0.4], [x + w * 0.5, y, 1]], 90), { t: 0, licht: [0.5, -0.9], falten: [[[0.48, 0.05], [0.28, 0.3], [0.08, 0.55]], [[0.52, 0.05], [0.74, 0.3], [0.94, 0.5]], [[0.5, 0.1], [0.46, 0.5], [0.4, 0.98]]] });
  tuch(c, 'knoten', { x, y: y - w * 0.66, gross: w * 0.42, winkel: 20, t, wind: 0.15, enden: 0.6 });
}
function laden33(c) { // 2120 x 2000, Tresen oben bei y = 700
  flaeche(c, '533 wand', -100, -100, 2120, 830, (x, y) => 0.3 + 0.42 * fall(x, y, 1100, 330, 1000, 0.7), [[0, '#241236'], [0.35, '#54304e'], [0.6, '#96604e'], [0.82, '#dca066'], [1, '#ffe0a0']]);
  // Schaufenster mit der Wiese
  form(c, rect(430, -60, 1130, 660), '#3a2148', sh(1500, 0, 1300, 0, '#c98a5a', 0.6));
  drin(c, rect(462, -60, 1066, 628), (q) => {
    flaeche(q, '533 himmel', 462, -60, 1066, 420, (x, y) => 0.4 + 0.6 * fall(x, y, 1210, 110, 620), [[0, '#5a8fc0'], [0.4, '#8fc0d4'], [0.7, '#f4e2ac'], [1, '#fff6cc']]);
    form(q, circlePts(1210, 110, 74, 40), '#fff4c0', orb(1210, 110, 74, '#fffdea', 0.9)); halo(q, 1210, 110, 300, P.g1, 0.7);
    form(q, spline([[440, 330], [700, 262], [1000, 316], [1300, 260], [1560, 318], [1560, 600], [440, 600]], 60), '#7fa45c', sh(1250, 240, 1000, 420, '#dfe08a', 0.8));
    form(q, spline([[440, 420], [760, 368], [1120, 410], [1560, 360], [1560, 600], [440, 600]], 60), '#5a8a4c', sh(1250, 340, 1000, 560, '#c4d070', 0.8), sh(440, 600, 700, 480, '#2f5a42', 0.8));
    for (const [x, y, r] of [[560, 300, 76], [636, 330, 56], [1470, 290, 70]]) { form(q, rect(x - 7, y, 14, 84), '#5b3a34'); form(q, circlePts(x, y, r, 24), '#4a7a48', sh(x + r, y - r, x - r * 0.2, y + r * 0.2, '#c4d070', 0.8)); }
    form(q, [[960, 440], [1180, 440], [1230, 484], [910, 484]], '#d9708a', sh(1240, 420, 1040, 490, '#ffd0c0', 0.7)); for (const v of [0.25, 0.5, 0.75]) strich(q, [[mix(960, 1180, v), 440], [mix(910, 1230, v), 484]], 'rgba(255,240,220,.6)', 7);
    personS(q, 975, 462, 118, { ...WHO.mappe, sit: 1, t: 0 }); personS(q, 1165, 462, 118, { ...WHO.youngman, sit: 1, flip: true, t: 1 }); form(q, (g) => g.roundRect(1040, 424, 60, 36, 8), '#b0763e', sh(1110, 420, 1050, 450, '#ffe0a0', 0.7));
  });
  type(c, 'A FREE COUNTRY', 995, 128, { size: 84, font: 'serif', weight: 700, align: 'center', color: '#4a2050', sp: 4 });
  for (const x of [811, 1179]) form(c, rect(x - 6, 160, 12, 408), 'rgba(58,33,72,.85)');
  form(c, rect(416, 566, 1160, 40), '#5b3348', sh(0, 560, 0, 600, '#f0b070', 0.7));
  // Regal links
  for (const [i, y] of [150, 360, 560].entries()) { form(c, rect(-100, y, 440, 22), '#4a2a42', sh(0, y - 6, 0, y + 20, '#d9945a', 0.6)); const random = prng(33 + i); for (let x = -80; x < 300;) { const w = 44 + 40 * random(); const h = 70 + 70 * random(); form(c, (q) => q.roundRect(x, y - h, w, h, 9), ['#6d4a86', '#3f6a86', '#b0763e', '#8a4a5a', '#5a7a56'][Math.floor(random() * 5)], sh(x + w + 20, y - h, x, y, '#ffe0a8', 0.6)); x += w + 12; } }
  // Tresen
  flaeche(c, '533 platte', -100, 690, 2120, 90, (x, y) => 0.5 + 0.44 * fall(x, y, 1100, 700, 900, 0.3), WARMWAND); form(c, rect(-100, 776, 2120, 14), 'rgba(20,8,26,.7)');
  holz(c, '533 front', -100, 788, 2120, 676, [1100, 760, 900, 0.62], [130, 460, 790, 1120, 1450, 1780], { stark: 0.55, seed: 34, aeste: 4, boden: 0.2 });
  form(c, rect(-100, 1392, 2120, 74), '#26142e', sh(1100, 1380, 1100, 1450, '#8a5a50', 0.5));
  flaeche(c, '534 boden', -100, 1464, 2120, 440, (x, y) => 0.24 + 0.5 * fall(x, y, 980, 1520, 760, 0.36), [[0, '#0f081c'], [0.3, '#2c1838'], [0.6, '#6d4450'], [0.85, '#c48a60'], [1, '#f0c88a']]);
  for (let i = -8; i < 9; i++) strich(c, [[960 + i * 150, 1464], [960 + i * 270, 1904]], 'rgba(14,6,24,.55)', 5);
  // Kasse
  form(c, (q) => q.roundRect(1236, 500, 300, 194, 22), '#3f3264', sh(1220, 480, 1400, 640, '#b79ad0', 0.8), sh(1550, 700, 1380, 600, '#1c1236', 0.8));
  form(c, [[1262, 500], [1510, 500], [1480, 408], [1292, 408]], '#2c2150', sh(1280, 400, 1400, 490, '#8f78b8', 0.7)); form(c, rect(1316, 426, 140, 50), '#ffdf9a', sh(1460, 480, 1340, 430, '#e09a48', 0.6));
  for (let i = 0; i < 9; i++) form(c, (q) => q.roundRect(1280 + (i % 3) * 58, 536 + Math.floor(i / 3) * 40, 42, 26, 7), '#e8dcc4', sh(1290 + (i % 3) * 58, 530, 1300 + (i % 3) * 58, 570, '#fffdf0', 0.7));
}
const ZETTEL34 = [1232, 1562];
function h533(ctx, t, s) {
  const sink = kam33(t, s); const z = fahrt33(t, s); const los = s.w('not') - 0.35; const geht = lin(los, s.r('5.34') + 0.35, t);
  sicht(ctx, [960, 540 + sink], [960, 540], z, (c) => {
    c.drawImage(art('s5 533 laden', 2120, 2000, (q) => { q.translate(100, 100); laden33(q); }, 1), -100, -100);
    // der Kassenzettel bleibt liegen und rutscht vom Tresen
    const f = lin(s.r('5.34') - 0.42, s.r('5.34') + 0.5, t);
    if (f <= 0) { kassenzettel(c, 1040, 660, 190, 96, (q) => type(q, 'MY NO', 95, 66, { size: 44, font: 'sans', weight: 800, align: 'center', color: '#2b1a3c' }), { winkel: -0.05 }); }
    // die kleinen Stiefel, unten am Tresen
    if (sink > 60) {
      wurf(c, 760, 1540, 240, [-90, -60], (q) => stiefelFlach(q, '#0f081c'), 0.55);
      stiefel(c, 760, 1546, 240, { sicht: 'vorn', l: 0.3, r: 1 });
    }
    if (f > 0) {
      const e = f * f; const [x, y] = [mix(1040, ZETTEL34[0], c3o(f)) + 60 * Math.sin(f * 7) * (1 - f), mix(660, ZETTEL34[1] - 270, e)];
      kassenzettel(c, x, y, mix(190, 430, f), mix(96, 262, f), (q) => { if (f > 0.5) { const o = { size: 78, font: 'sans', weight: 800, sp: 2, align: 'center', color: '#2b1a3c', a: s2(lin(s.w('nobody') - 0.1, s.w('nobody') + 0.25, t)) }; type(q, 'NOBODY', 215, 116, o); type(q, 'ASKED', 215, 208, { ...o, a: s2(lin(s.w('asked') - 0.1, s.w('asked') + 0.2, t)) }); } else type(q, 'MY NO', mix(95, 215, f), 66, { size: 44, font: 'sans', weight: 800, align: 'center', color: '#2b1a3c', a: 1 - s2(lin(0.3, 0.5, f)) }); }, { winkel: mix(-0.05, -0.04, f) + 0.5 * Math.sin(f * 6) * (1 - f) });
    }
    // du, ganz nah, gehst mit dem Paket nach rechts hinaus
    const greift = s2(lin(s.w('price') - 0.2, s.w('price') + 0.5, t)); const x = 640 + 1700 * c3i(geht) + 60 * greift; const h = 1240;
    if (x < 2500 && traeger !== 'paket') {
      const tragen = s2(lin(s.w('living') - 0.1, s.w('living') + 0.6, t)); const [px, py] = [mix(PAKET33[0] + 60, x + 262, tragen), mix(PAKET33[1], 836, tragen) - 12 * Math.abs(Math.sin(geht * 9))];
      paket(c, px, py, PAKET33[2], t);
      personS(c, x - 200 * (1 - greift), 1480, h, { ...du, t, ph: schritt(x - 640, h), amp: Math.min(1, geht * 5), arms: 'carry', hold: 0.35 + 0.35 * tragen, l: 0.3, r: 1, shade: 0.6 });
    }
  });
}
// 5.32 ⇒ 5.33: das Tuch schlägt sich ein und ist Einwickelpapier auf dem Tresen
const nach533 = wird('paket', (ctx, u, A, B, t, s) => {
  const e = q4(lin(0, 0.9, u)); const z = fahrt33(t, { r: s.r }); const [bx, by] = [960 + (PAKET33[0] + 60 - 960) * z, 540 + (PAKET33[1] - 540) * z]; const w = PAKET33[2] * z;
  legt(ctx, A, [960, 540], [960, 540], 1); legt(ctx, B, [bx, by], [bx, by], mix(1.18, 1, e), s2(lin(0.04, 0.24, u)));
  const von = [[-120, 250], [240, 204], [620, 236], [1000, 176], [1400, 214], [1760, 158], [2040, 190], [2040, 1200], [960, 1230], [-120, 1200]];
  const nach = [[bx - w * 0.5, by], [bx - w * 0.52, by - w * 0.4], [bx - w * 0.42, by - w * 0.56], [bx, by - w * 0.62], [bx + w * 0.42, by - w * 0.56], [bx + w * 0.52, by - w * 0.4], [bx + w * 0.5, by]];
  const v = s2(lin(0.04, 0.9, u)); const zu = s2(lin(0.6, 0.95, u));
  if (zu < 1) lappen(ctx, verwandelt(von, nach, v), { t: 0, licht: [mix(0.2, 0.5, v), -0.9] });
  if (v < 0.6) { const k = mix(1, w / 2200, v); blass(ctx, 1 - s2(lin(0.32, 0.5, u)), (c) => etikett(c, mix(ETIKETT.x, bx, v), mix(ETIKETT.y, by - w * 0.3, v), ETIKETT.b * k, ETIKETT.h * k, ETIKETT.rot)); }
  if (zu > 0) blass(ctx, zu, (c) => paket(c, bx, by, w, t));
}, { lead: 0.42, dur: 1.1, aus: 0.12 });

// ══ 5.35 · die Straße bei Nacht, jede Tür zu, du davor mit dem Tuch ══ NAHT: Mitte des Tuchs (960, 520)
const S35 = stage({ x: 0, h: 1.5, d: 6.4, yh: 470, f: 1500 });
const cam535 = (t, s) => { const v = lin(s.r('5.35') - 0.4, s.r('6.01'), t); return { x: 0, y: 0, z: mix(1.0, 1.1, v) }; };
function h535(ctx, t, s) {
  const cam = cam535(t, s);
  ebene(ctx, cam, 0.7, '535 strasse', (c) => {
    flaeche(c, '535 himmel', -140, -140, 2200, 660, (x, y) => 0.18 + 0.52 * fall(x, y, 960, 500, 900, 0.62), [[0, '#0b0820'], [0.35, '#231744'], [0.65, '#5a3a72'], [1, '#d99a80']]); sterne(c, 0, 80, 330, 8);
    form(c, circlePts(1330, 150, 58, 40), '#f7f0d8', orb(1312, 132, 50, '#ffffff', 0.7)); halo(c, 1330, 150, 260, '#cfd8ff', 0.5);
    strassenzug(c, S35, { seite: -1, x: 6.2, von: -3, bis: 60, seed: 12, warm: null, ton: ['pflaume', 'blau', 'schiefer'] });
    strassenzug(c, S35, { seite: 1, x: 6.2, von: -3, bis: 60, seed: 21, warm: null, ton: ['blau', 'pflaume', 'petrol'] });
    flaeche(c, '535 weg', -140, 470, 2200, 760, (x, y) => 0.16 + 0.5 * fall(x, y, 960, 880, 760, 0.4) + 0.24 * fall(x, y, 960, 474, 700, 0.12), [[0, '#0a0718'], [0.35, '#1f153a'], [0.65, '#48325e'], [1, '#c08a78']]);
    for (const way of [-1, 1]) { form(c, [S35.pt(way * 4.6, 0, 60), S35.pt(way * 4.6, 0, -3.8), S35.pt(way * 7, 0, -3.8), S35.pt(way * 7, 0, 60)], '#2a1d4a', sh(...S35.pt(way * 4.6, 0, 2), ...S35.pt(way * 6.4, 0, 2), '#7a5a86', 0.5)); strich(c, [S35.pt(way * 4.6, 0, 60), S35.pt(way * 4.6, 0, 8), S35.pt(way * 4.6, 0, -3.8)], '#a07f9c', 4); }
  }, 140);
  layer(ctx, cam, 1, (c) => {
    // zwei Türen ganz vorn, beide zu, beide dunkel
    haustuer(c, 210, 838, 520, { licht: 0, tag: 0.2, stufen: 1, t }); haustuer(c, 1710, 838, 520, { licht: 0, tag: 0.2, stufen: 1, t });
    halo(c, 960, 620, 620, P.amber, 0.42);
    const h = 780; const y = 934;
    wurf(c, 960, y, h, [0, 210], (q) => personF(q, 0, 0, 1000, { look: flatLook('#0a0618'), arms: 'down' }), 0.6);
    personF(c, 960, y, h, { ...du, t, arms: 'hold', raise: 0.35, nod: 0.1 * Math.sin(t * 0.8) + mix(0.3, -0.1, s2(lin(s.w('accept') - 0.2, s.w('accept') + 0.5, t))), l: 0, r: 0.28, shade: 1.1 });
    // das Tuch in beiden Händen
    const ty = 520 + (540 - 520) * (1 - 1 / cam.z);
    form(c, (q) => q.roundRect(752, ty - 116, 438, 290, 34), 'rgba(44,16,26,.55)');
    tuch(c, 'ausgebreitet', { x: 960, y: ty, b: 430, h: 268, winkel: 0, t, wind: 0.5, falten: 0.45 });
    WORTE1.forEach((w, i) => stiche(c, w, 792, ty - 66 + i * 57, 47, {})); // deine vier Wörter, zum letzten Mal in der Hand
  });
}
// 5.34 ⇒ 5.35: der Boden vor dem Tresen ist der Gehsteig, seine Kante der Bordstein. Er steigt aus dem Bild, darunter liegt die Straße
const nach535 = wird(null, (ctx, u, A, B) => {
  const e = q4(lin(0.02, 0.98, u)); const l = mix(H, -90, e);
  legtRoh(ctx, B, [0, 0], [0, 260 * (1 - e)], 1); 
  drin(ctx, rect(0, -10, W, l + 10), () => legt(ctx, A, [0, H], [0, l]));
  if (l < H) form(ctx, rect(0, l - 2, W, 58), '#4a2f4c', sh(0, l - 6, 0, l + 30, '#f0c88a', 0.8), sh(0, l + 60, 0, l + 26, '#150b24', 0.9));
  form(ctx, rect(0, l + 56, W, 90), null, sh(0, l + 56, 0, l + 146, '#0a0618', 0.7));
}, { lead: 0.4, dur: 1.0, aus: 0.1 });

export default () => [
  { id: '5.01', draw: h501, out: nach502 },
  { id: '5.02', draw: h502, out: nach503 },
  { id: '5.03', draw: h503, out: nach504 },
  { id: '5.04', draw: h504, out: nach506 },
  { id: '5.06', draw: h506, out: nach508 },
  { id: '5.08', draw: h508, out: nach511 },
  { id: '5.11', draw: h511, out: nach512 },
  { id: '5.12', draw: h512, out: nach515 },
  { id: '5.15', draw: h515, out: nach516 },
  { id: '5.16', draw: h516, out: nach517 },
  { id: '5.17', draw: h517, out: nach518 },
  { id: '5.18', draw: h518, out: nach520 },
  { id: '5.20', draw: h520, out: nach521 },
  { id: '5.21', draw: h521, out: nach524 },
  { id: '5.24', draw: h524, out: nach526 },
  { id: '5.26', draw: h526, out: nach527 },
  { id: '5.27', draw: h527, pre: -0.35, out: { k: 'fn', lead: 0.45, dur: 1.05, fn: nach529 } },
  { id: '5.29', draw: h529, out: nach530 },
  { id: '5.30', draw: h530, out: nach532 },
  { id: '5.32', draw: h532, out: nach533 },
  { id: '5.33', draw: h533, out: nach535 },
  { id: '5.35', draw: h535 },
];
