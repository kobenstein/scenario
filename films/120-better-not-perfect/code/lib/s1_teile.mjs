// Film #120, station 1 (1.01 to 1.19): what only this station draws.
//   buch blattRect       the fairy-tale book as a landscape, its last page there twice
//   maschinen schloss    the two endings; ranke = the vines both of them share
//   see UTOPIA klippen   the sea chart, the letters as cliffs, the island as a woodcut
//   vonOben streifen3d   people from above, the strip of paper that becomes a neck ring
//   kai                  Greek letters as towers, on their backs stands NO PLACE
//   lichtung turm luecke waechter wand kugel   the fence, from every side, until it is a pearl
import {
  art, at, bk, blob, circlePts, clamp, dress, flatLook, form, H, halo, limb, lin, memo, mix, mixHex, orb, orbIn, P, personF, personS, plate, prng, rgba, s2, scaled, sh, soft, spline, type, W, widthOf,
} from '../../../../bausatz/index.mjs';
import { handShape } from '../../../../bausatz/person-parts.mjs';
import { NACHT, perle, schuh, WARM, WHO } from './f120_teile.mjs';
import { box, du, kamera, stufe } from './hook_teile.mjs';

export const blende = (ctx, a, draw) => { if (a <= 0) return; ctx.save(); ctx.globalAlpha *= clamp(a); draw(ctx); ctx.restore(); };
export const strichweg = (ctx, pts, w, color, a = 1) => { // an open line of ink
  if (pts.length < 2) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = color; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.stroke(); ctx.restore();
};
/** The first share u of a line of points, its end glides */
export const teil = (pts, u) => {
  const n = clamp(u) * (pts.length - 1);
  const k = Math.floor(n);
  const out = pts.slice(0, k + 1);
  if (k < pts.length - 1 && n > k) out.push([mix(pts[k][0], pts[k + 1][0], n - k), mix(pts[k][1], pts[k + 1][1], n - k)]);
  return out;
};
const sterne = (key, n, seed, hoch = H) => art(`s1 stars ${key}`, W, H, (c) => { const r = prng(seed); for (let i = 0; i < n; i += 1) { const [x, y, q] = [r() * W, r() ** 1.2 * hoch, 0.8 + r() ** 5 * 2.6]; form(c, circlePts(x, y, q, 10), rgba('#dfe8ff', 0.25 + 0.55 * r())); } });

// ── 1.01, 1.04: the book ──
export const BUCH = { z: 15, l: [-12.2, -0.75], r: [0.75, 12.2], h: 9.1 };
export const buchKamera = (nah = 0) => kamera({ x: mix(0, 0.9, nah), y: 3.2, z: mix(0, 1.1, nah), pitch: -0.06, f: 1100 });
/** The upright leaf as a rectangle on the screen */
export const blattRect = (K, seite) => { const [a, b] = BUCH[seite].map((X) => K.p(X, 0, BUCH.z)); const oben = K.p(0, BUCH.h, BUCH.z)[1]; return { x: a[0], y: oben, w: b[0] - a[0], h: a[1] - oben }; };
const seitenlicht = () => memo('s1 page', () => plate(W + 200, 760, (x, y) => {
  const weit = Math.hypot((x - 1060) / 1150, (y - 250) / 560);
  return clamp(0.98 - 0.9 * weit ** 1.5);
}, [[0, '#2a2358'], [0.35, '#6c5f98'], [0.68, '#d8c8c0'], [1, '#fff6de']], { grain: 0.3, seed: 21 }));
const buchHimmel = () => memo('s1 book sky', () => plate(W + 200, H, (x, y) => 0.08 + 0.8 * Math.exp(-(((x - 1060) / 700) ** 2) - (((y - 640) / 420) ** 2)), [[0, NACHT], [0.5, '#1d2a78'], [1, '#6f7cc8']], { grain: 0.3, seed: 22 }));
/** auf 0..1 = how far the page has spread, phi = [left, right] 0 lying … 1 upright, innen = [draw, draw] what is on the leaves (drawn 1920 × 1080, the middle of it shows) */
export function buch(ctx, t, { K = buchKamera(), phi = [1, 1], innen = [null, null], himmel = 1, titel = 1 } = {}) {
  blende(ctx, himmel, (c) => { c.drawImage(buchHimmel(), -100, 0); c.drawImage(sterne('book', 110, 31, 700), 0, 0); });
  const hinten = K.p(0, 0, 15.6)[1];
  const VZ = 7.5; // here the page ends, below it lies the whole story
  const vorn = K.p(0, 0, VZ)[1];
  const kante = (y0, hub) => { const p = (X) => K.p(X, 0, VZ)[0]; return spline([[p(-14.6), y0 + hub * 1.1], [p(-11), y0 - hub * 0.2], [p(-5.4), y0 - hub], [p(-1.3), y0 - hub * 0.35], [p(0), y0 + hub * 1.25], [p(1.3), y0 - hub * 0.35], [p(5.4), y0 - hub], [p(11), y0 - hub * 0.2], [p(14.6), y0 + hub * 1.1]], 72); };
  const rand = (z) => [K.p(-14.6, 0, z), K.p(14.6, 0, z)];
  const [hl, hr] = rand(15.6);
  const naht = (z) => K.p(0, 0, z).slice(0, 2);
  form(ctx, [[hl[0], hl[1]], [960 + (naht(15.6)[0] - 960), hinten + 3], [hr[0], hr[1]], ...kante(vorn, 26).reverse()], '#d8c8c0', (c) => c.drawImage(seitenlicht(), -100, hinten - 40, W + 200, Math.max(300, vorn - hinten + 170)));
  const [nh, nv] = [naht(15.6), kante(vorn, 26)[36]]; // the gutter
  form(ctx, [nh, [nv[0] - 74, nv[1] - 30], nv, [nv[0] + 74, nv[1] - 30]], null, sh(nv[0] - 80, 0, nv[0] - 4, 0, '#ffffff', 0), (c) => { for (const [d, q] of [[70, 0.16], [40, 0.2], [16, 0.3]]) form(c, [nh, [nv[0] - d, nv[1] + 20], [nv[0] + d, nv[1] + 20]], rgba('#3a2f6c', q)); });
  // lines of print, running away from us
  for (let i = 0; i < 9; i += 1) {
    const z = 8.1 + i * 0.78;
    const r = prng(60 + i);
    let x = -8.6;
    while (x < 8.4) { const w = 0.5 + r() * 1.5; const [a, b, c, d] = [K.p(x, 0, z), K.p(Math.min(8.6, x + w), 0, z), K.p(Math.min(8.6, x + w), 0, z + 0.2), K.p(x, 0, z + 0.2)]; if (Math.hypot(x + w / 2, (z - 11) * 1) > 3.3 && Math.abs(x + w / 2) > 1) form(ctx, [a, b, c, d].map((q) => q.slice(0, 2)), rgba('#4a4080', 0.42)); x += w + 0.34; }
  }
  // the cut edge of a thousand pages, a cliff in layers
  const unten = kante(vorn, 26);
  form(ctx, [...unten, [W + 400, H + 160], [-400, H + 160]], '#b9a5b4', sh(0, vorn + 190, 0, vorn - 30, '#2a2058', 0.9), sh(1100, 0, 100, 0, '#fff0d0', 0.35));
  for (let i = 1; i < 15; i += 1) strichweg(ctx, kante(vorn + i * 13, 26 - i * 0.9), i % 4 ? 2 : 4.5, rgba('#33286a', 0.55));
  form(ctx, (q) => blob(q, [[K.p(-4.4, 0, 9.4)[0], K.p(0, 0, 9.4)[1], 1], [K.p(-3.9, 0, 9.4)[0], K.p(0, 0, 9.4)[1], 1], [K.p(-3.5, 0, VZ)[0], vorn - 24], [K.p(-3.4, 0, VZ)[0], vorn + 60], [K.p(-3.5, 0, VZ)[0], H + 40, 1], [K.p(-4.2, 0, VZ)[0], H + 40, 1], [K.p(-4.1, 0, VZ)[0], vorn + 40], [K.p(-4.2, 0, VZ)[0], vorn - 22]]), '#2f7a78', sh(0, vorn - 60, 0, vorn + 60, '#bfeadf', 0.35), sh(0, H, 0, vorn, '#12304a', 0.8)); // the ribbon that says how far we have come
  // the two last leaves
  ['l', 'r'].forEach((seite, i) => {
    const e = phi[i];
    if (e <= 0.002) return;
    const [x0, x1] = BUCH[seite];
    const winkel = (Math.PI / 2) * e;
    const [Y, Z] = [BUCH.h * Math.sin(winkel), BUCH.z - BUCH.h * Math.cos(winkel)];
    const [a, b, c, d] = [K.p(x0, 0, BUCH.z), K.p(x1, 0, BUCH.z), K.p(x1, Y, Z), K.p(x0, Y, Z)];
    const biegung = 26 * Math.sin(Math.PI * Math.min(1, e)) + 10 * Math.sin(t * 0.9 + i * 2) * e;
    const links = seite === 'l';
    const umriss = (q) => { q.moveTo(a[0], a[1]); q.lineTo(b[0], b[1]); q.quadraticCurveTo(b[0] + biegung * 0.4, (b[1] + c[1]) / 2, c[0], c[1]); q.quadraticCurveTo((c[0] + d[0]) / 2, c[1] - biegung, d[0], d[1]); q.quadraticCurveTo(a[0] + biegung * 0.4, (a[1] + d[1]) / 2, a[0], a[1]); q.closePath(); };
    blende(ctx, 0.5 * e, (q) => form(q, [[a[0] - 10, a[1]], [b[0] + 10, a[1]], [b[0] + (links ? -60 : 90), a[1] + 66], [a[0] + (links ? -90 : 60), a[1] + 66]], '#2a2058')); // where it stands on the page
    form(ctx, umriss, links ? '#a99cba' : '#fff3da', innen[i] && ((q) => {
      const k = (a[1] - c[1]) / H;
      scaled(q, (a[0] + b[0]) / 2 - 960 * k, c[1], k, (z) => innen[i](z));
    }), !innen[i] && sh(links ? a[0] - 20 : b[0] + 20, 0, links ? b[0] : a[0] + 80, 0, links ? '#3a2f6c' : '#c3b0c4', links ? 0.95 : 0.55), sh(0, c[1] - 30, 0, c[1] + 90, '#ffffff', 0.25), sh(links ? b[0] + 4 : a[0] - 4, 0, links ? b[0] - 34 : a[0] + 34, 0, '#ffffff', 0.55));
    if (!innen[i] && titel) {
      const k = (a[1] - c[1]) / (H * 0.68);
      ctx.save();
      ctx.translate((a[0] + b[0] + c[0] + d[0]) / 4, (a[1] + c[1]) / 2);
      ctx.scale((b[0] - a[0] + c[0] - d[0]) / (2 * 835), Math.max(0.001, k));
      type(ctx, 'THE', 0, -36, { size: 190, align: 'center', color: links ? '#171040' : '#4b3a78' });
      type(ctx, 'END', 0, 166, { size: 230, align: 'center', color: links ? '#171040' : '#4b3a78' });
      for (const s of [-1, 1]) { strichweg(ctx, spline([[s * 30, -262], [s * 120, -290], [s * 190, -250], [s * 150, -222], [s * 128, -252]], 24), 6, links ? '#171040' : '#4b3a78'); strichweg(ctx, spline([[s * 30, 236], [s * 130, 258], [s * 200, 228], [s * 160, 204]], 20), 6, links ? '#171040' : '#4b3a78'); }
      ctx.restore();
    }
  });
}
/** The pearl, flattened: a picture printed at the head of the page */
export function vignetteDruck(ctx, x, y, rx, ry, a) {
  blende(ctx, a, (c) => {
    c.translate(x, y); c.scale(1, ry / rx);
    form(c, circlePts(0, 0, rx), '#cbd6ee', sh(-rx, 0, rx * 0.4, 0, '#ffffff', 0.55), sh(rx, 0, 0, 0, '#a59ccf', 0.5));
    c.beginPath(); c.arc(0, 0, rx, 0, 7); c.lineWidth = rx * 0.035; c.strokeStyle = '#5b86c4'; c.stroke();
    c.beginPath(); c.arc(0, 0, rx * 1.09, 0, 7); c.lineWidth = rx * 0.012; c.stroke();
    for (let i = 0; i < 24; i += 1) { const w = (i / 24) * 2 * Math.PI; form(c, [[Math.cos(w - 0.05) * rx * 1.13, Math.sin(w - 0.05) * rx * 1.13], [Math.cos(w) * rx * (i % 2 ? 1.24 : 1.34), Math.sin(w) * rx * (i % 2 ? 1.24 : 1.34)], [Math.cos(w + 0.05) * rx * 1.13, Math.sin(w + 0.05) * rx * 1.13]], '#5b86c4'); }
  });
}

// ── 1.02, 1.03: the vines, once cables, once ornament ──
const spiegel = (pts) => pts.map(([x, y]) => [W - x, y]);
const ZIER = [
  [[-70, 1130], [92, 880], [40, 610], [150, 380], [70, 170], [230, 70], [400, 120], [330, 210]],
  [[330, 1180], [300, 1030], [150, 960], [230, 850], [330, 900], [290, 980], [240, 940], [260, 910]],
];
export const RANKEN = [
  { wild: [[-80, 1130], [150, 860], [60, 560], [330, 380], [250, 130], [560, 60], [760, 190], [900, 90]], zier: ZIER[0], r: [70, 54, 40, 28, 13] },
  { wild: [[2010, 1150], [1760, 900], [1850, 600], [1560, 420], [1700, 160], [1420, 60], [1290, 210], [1150, 130]], zier: spiegel(ZIER[0]), r: [72, 56, 42, 28, 13] },
  { wild: [[260, 1190], [420, 980], [330, 800], [560, 660], [700, 800], [860, 690], [830, 520], [960, 440]], zier: ZIER[1], r: [52, 42, 32, 22, 10] },
  { wild: [[1660, 1190], [1500, 1010], [1640, 830], [1430, 700], [1330, 860], [1180, 760], [1230, 600], [1120, 520]], zier: spiegel(ZIER[1]), r: [52, 42, 32, 22, 10] },
];
const bluete = (ctx, x, y, r, rot, farbe) => { // painted once per colour, then only turned
  if (r < 1) return;
  scaled(ctx, x, y, r / 62, (c) => c.drawImage(art(`s1 blossom ${farbe}`, 150, 150, (q) => blueteMalen(q, 75, 75, 62, 0, farbe), 1.6), -75, -75, 150, 150), rot);
};
const blueteMalen = (ctx, x, y, r, rot, farbe) => {
  for (let i = 0; i < 6; i += 1) { const w = rot + (i / 6) * 2 * Math.PI; const [px, py] = [x + Math.cos(w) * r * 0.62, y + Math.sin(w) * r * 0.62]; form(ctx, circlePts(px, py, r * 0.46, 26), farbe, orb(x, y, r * 0.8, '#c9a6d8', 0.55), orb(px + Math.cos(w) * r * 0.2, py + Math.sin(w) * r * 0.2, r * 0.4, '#ffffff', 0.7)); }
  form(ctx, circlePts(x, y, r * 0.28, 24), P.g2, orb(x - r * 0.08, y - r * 0.08, r * 0.24, P.g0, 0.9));
};
const stecker = (ctx, [x, y], w, k) => scaled(ctx, x, y, k, (c) => c.drawImage(steckerBild(), -30, -40, 110, 80), w);
const steckerBild = () => art('s1 plug', 110, 80, (ctx) => { // two prongs, looking for something to plug into
  scaled(ctx, 30, 40, 1, (c) => {
    for (const s of [-1, 1]) form(c, box(38, s * 13 - 4, 30, 8), '#9aa3cf', sh(0, s * 13 - 6, 0, s * 13 + 4, '#eef3ff', 0.8));
    form(c, (q) => q.roundRect(-20, -27, 60, 54, 13), '#161034', sh(44, 0, 0, 0, '#6a5aa8', 0.5), sh(0, -30, 0, 6, '#8a78c8', 0.5));
    form(c, circlePts(8, 0, 6, 16), P.c1);
  });
}, 1.6);
/** One vine: wuchs 0..1 its length, zier 0..1 from cable to ornament */
export function ranke(ctx, t, i, { wuchs = 1, zier = 0, bunt = 1 } = {}) {
  const R = RANKEN[i];
  const weg = R.wild.map(([x, y], k) => [mix(x, R.zier[k][0], zier) + 7 * (1 - zier) * Math.sin(t * 1.1 + k + i), mix(y, R.zier[k][1], zier) + 6 * (1 - zier) * Math.cos(t * 0.9 + k * 2 + i)]);
  const linie = teil(spline(weg, 60), wuchs);
  if (linie.length < 4) return;
  const n = linie.length;
  const farbe = mixHex('#120c2e', '#f2e6ff', stufe(zier));
  const licht = mixHex('#5a4a9a', '#ffffff', stufe(zier));
  const dunkel = mixHex('#05041a', '#b8a4dc', stufe(zier));
  const dick = R.r.map((v) => v * mix(1.32, 0.5, zier));
  const koerper = limb(linie.filter((_, k) => k % 3 === 0 || k === n - 1), dick, 60);
  form(ctx, koerper, farbe, sh(960, 0, i % 2 ? 1990 : -70, 0, licht, 0.42), sh(0, H, 0, 300, dunkel, 0.6));
  if (zier < 0.98) for (const s of [-1, 1]) strichweg(ctx, linie.slice(0, n - 1).map((p, k) => { const [a, b] = [linie[Math.max(0, k - 1)], linie[k + 1]]; const w = Math.atan2(b[1] - a[1], b[0] - a[0]); const q = (k / (n - 1)) * (dick.length - 1); const m = Math.min(dick.length - 2, Math.floor(q)); const r = mix(dick[m], dick[m + 1], s2(q - m)) - 3; return [p[0] + s * Math.sin(w) * r, p[1] - s * Math.cos(w) * r]; }), 5, s > 0 ? '#c77a92' : '#6f5cc0', 0.85 * (1 - zier));
  // rings of the cable, later the veins of the ornament
  for (let k = 3; k < n - 2; k += 2) {
    const [a, b] = [linie[k - 1], linie[k + 1]];
    const w = Math.atan2(b[1] - a[1], b[0] - a[0]);
    const p = (k / 60) * (dick.length - 1); const m = Math.min(dick.length - 2, Math.floor(p * 60 / Math.max(1, n - 1))); const r = mix(dick[m], dick[m + 1], clamp(p * 60 / Math.max(1, n - 1) - m)) * 0.92;
    strichweg(ctx, [[linie[k][0] + Math.sin(w) * r, linie[k][1] - Math.cos(w) * r], [linie[k][0] + Math.cos(w) * r * 0.3, linie[k][1] + Math.sin(w) * r * 0.3], [linie[k][0] - Math.sin(w) * r, linie[k][1] + Math.cos(w) * r]], mix(3.4, 1.6, zier), mixHex('#3a2d78', '#cdb9ea', stufe(zier)), 0.7);
  }
  for (let k = 8; k < n - 3; k += 9) { // side shoots
    const [a, b] = [linie[k - 1], linie[k + 1]];
    const s = k % 2 ? 1 : -1;
    const w = Math.atan2(b[1] - a[1], b[0] - a[0]) + s * (1.1 + 0.12 * Math.sin(t * 1.6 + k));
    const lang = mix(96, 70, zier) * lin(k, k + 9, n * 1.0);
    if (lang < 6) continue;
    const ende = [linie[k][0] + Math.cos(w) * lang, linie[k][1] + Math.sin(w) * lang];
    form(ctx, limb([linie[k], [linie[k][0] + Math.cos(w - 0.3 * s) * lang * 0.55, linie[k][1] + Math.sin(w - 0.3 * s) * lang * 0.55], ende], [12 * mix(1, 0.6, zier), 8 * mix(1, 0.6, zier), 5], 12), farbe, sh(960, 0, i % 2 ? 1990 : -70, 0, licht, 0.4));
    if (zier < 0.96) stecker(ctx, ende, w, 0.72 * (1 - zier) * lin(6, 40, lang));
    bluete(ctx, ende[0], ende[1], 46 * bk(zier) * lin(6, 40, lang), w, k % 3 ? '#fff4fb' : '#ffe3ee');
  }
  const [y0, y1] = [linie[n - 2], linie[n - 1]];
  if (zier < 0.96) stecker(ctx, y1, Math.atan2(y1[1] - y0[1], y1[0] - y0[0]), 1.15 * (1 - zier));
  bluete(ctx, y1[0], y1[1], 62 * bk(zier), t * 0.1, '#fff4fb');
}
const maschHimmel = () => memo('s1 machine sky', () => plate(W + 200, H, (x, y) => 0.06 + 0.86 * Math.exp(-(((x - 1080) / 620) ** 2) - (((y - 560) / 360) ** 2)), [[0, '#07061c'], [0.4, '#1c1348'], [0.7, '#5a3278'], [1, '#c9707a']], { grain: 0.34, seed: 24 }));
export const FENSTER = { x: 962, y: 396, w: 58, h: 88 };
const giebel = (c, x, y, w, h, dach, farbe, licht, seite = 1, neig = 0) => {
  form(c, [[x + neig, y - h], [x + w + neig, y - h], [x + w, y], [x, y]], farbe, sh(seite > 0 ? x + w + 6 : x - 6, 0, seite > 0 ? x + w * 0.35 : x + w * 0.65, 0, licht, 0.4));
  form(c, [[x - w * 0.1 + neig, y - h + 6], [x + w * 0.5 + neig * 1.6, y - h - dach], [x + w * 1.1 + neig, y - h + 6]], mixHex(farbe, '#05041a', 0.45), sh(seite > 0 ? x + w * 1.1 : x - w * 0.1, y - h - dach * 0.5, x + w * 0.5, y - h, licht, 0.45));
};
const stadt = () => art('s1 old town', W + 200, H, (c) => {
  c.translate(100, 0);
  const r = prng(77);
  for (let i = 0; i < 17; i += 1) giebel(c, -120 + i * 126, 900, 104 + r() * 30, 200 + r() * 120, 90 + r() * 70, '#2b1a55', '#8a5078', i < 9 ? 1 : -1, r() * 8 - 4);
  // the tall house with the last lamp
  giebel(c, 850, 960, 262, 640, 230, '#241748', '#c0706c', 1, 4);
  giebel(c, 700, 980, 190, 420, 150, '#1f1442', '#a05a6c', 1, -3);
  giebel(c, 1120, 980, 210, 460, 170, '#1f1442', '#7a4a78', -1, 3);
  form(c, box(1040, 160, 40, 90), '#1a1038', sh(1084, 0, 1050, 0, '#a05a6c', 0.6));
  for (const [x, y] of [[752, 640], [812, 640], [752, 760], [1172, 610], [1240, 610], [1172, 740], [1240, 740], [900, 600], [1030, 600], [900, 730], [1030, 730]]) { form(c, box(x, y, 36, 56), '#0d0828', sh(x + 36, y, x, y + 30, '#5a3a70', 0.5)); form(c, box(x + 16, y, 4, 56), '#1f1442'); }
  for (let i = 0; i < 13; i += 1) giebel(c, -140 + i * 172, 1140, 176, 150 + r() * 90, 150 + r() * 60, '#0f0930', '#4a3074', i < 7 ? 1 : -1, r() * 10 - 5);
});
export function maschinen(ctx, t, { wuchs = [1, 1, 1, 1], licht = 0, share = 0 } = {}) {
  ctx.drawImage(maschHimmel(), -100 - 14 * share, 0);
  ctx.save(); ctx.translate(960, 560); ctx.scale(1 + 0.035 * share, 1 + 0.035 * share); ctx.translate(-960, -560);
  ctx.drawImage(stadt(), -100, 0);
  const { x, y, w, h } = FENSTER;
  form(ctx, box(x, y, w, h), mixHex('#0d0828', '#ffd27a', stufe(licht)), orb(x + w / 2, y + h * 0.4, 60, '#fff4cc', 0.9 * licht));
  form(ctx, box(x + w / 2 - 3, y, 6, h), '#241748'); form(ctx, box(x, y + 34, w, 6), '#241748');
  if (licht > 0.02) { halo(ctx, x + w / 2, y + h / 2, 420, '#ffb35c', 0.75 * licht); scaled(ctx, x + w / 2, y + h - 2, 0.075, (c) => { c.save(); c.beginPath(); c.rect(-400, -1200, 800, 1200); c.clip(); personF(c, 60, 230, 1000, { t, look: flatLook('#3a1c30'), hair: 'bun' }); c.restore(); }); }
  ctx.restore();
  RANKEN.forEach((_, i) => ranke(ctx, t, i, { wuchs: wuchs[i] }));
  if (licht > 0.02) halo(ctx, x + w / 2, y + h / 2, 170, '#ffd27a', 0.35 * licht);
}

const schlossHimmel = () => memo('s1 castle sky', () => plate(W + 200, H, (x, y) => clamp(0.25 + 0.75 * Math.exp(-(((x - 1060) / 760) ** 2) - (((y - 520) / 470) ** 2))), [[0, '#a9b4e4'], [0.45, '#d3d6f4'], [0.8, '#f6ecf8'], [1, '#ffffff']], { grain: 0.2, seed: 26 }));
const schlossBau = () => art('s1 castle', W, H, (c) => {
  const farben = ['#f3bccb', '#f7dcb8', '#f5f0c4', '#c4ead0', '#bcd9f3', '#cfc3ee'];
  farben.forEach((f, i) => form(c, (q) => { q.arc(960, 760, 610 - i * 26, Math.PI, 0); q.arc(960, 760, 610 - (i + 1) * 26 - 1, 0, Math.PI, true); q.closePath(); }, f, sh(0, 780, 0, 420, '#ffffff', 0.6)));
  for (const s of [-1, 1]) form(c, (q) => q.ellipse(960 + s * 620, 900, 640, 250, 0, 0, 7), '#cfe3e6', orb(960 + s * 420, 690, 420, '#ffffff', 0.9), sh(0, 1080, 0, 760, '#a7b6dc', 0.8));
  form(c, (q) => q.ellipse(960, 940, 760, 270, 0, 0, 7), '#e3eef0', orb(960, 700, 520, '#ffffff', 0.95), sh(0, 1120, 0, 820, '#b3bfe2', 0.8));
  form(c, [[930, 722], [990, 722], [1230, 1090], [690, 1090]], '#ffffff', sh(0, 1090, 0, 760, '#d4cdea', 0.7)); // the straight way
  const turm = (x, y, w, h, spitz) => {
    form(c, box(x - w / 2, y - h, w, h), '#eef0fb', sh(x - w / 2 - 4, 0, x + w * 0.1, 0, '#ffffff', 0.9), sh(x + w / 2 + 4, 0, x, 0, '#b4bce2', 0.75));
    form(c, [[x - w * 0.66, y - h + 4], [x, y - h - spitz], [x + w * 0.66, y - h + 4]], '#c9bfe8', sh(x - w * 0.6, 0, x + w * 0.1, 0, '#fdf3ff', 0.8), sh(x + w * 0.7, 0, x, 0, '#8f8cc8', 0.6));
    strichweg(c, [[x, y - h - spitz], [x, y - h - spitz - 34]], 3, '#a9a4d8');
    form(c, [[x, y - h - spitz - 34], [x + 26, y - h - spitz - 26], [x, y - h - spitz - 16]], '#f0cf8a');
    form(c, (q) => { q.moveTo(x - w * 0.12, y - h * 0.62); q.arc(x, y - h * 0.62 - w * 0.05, w * 0.12, Math.PI, 0); q.lineTo(x + w * 0.12, y - h * 0.62 + w * 0.25); q.lineTo(x - w * 0.12, y - h * 0.62 + w * 0.25); q.closePath(); }, '#a9b2e0');
  };
  for (const s of [-1, 1]) { turm(960 + s * 236, 724, 72, 210, 110); turm(960 + s * 156, 724, 86, 290, 140); }
  turm(960, 724, 128, 380, 170);
  form(c, box(720, 610, 480, 118), '#f7f8ff', sh(700, 0, 960, 0, '#ffffff', 0.9), sh(1210, 0, 960, 0, '#bdc4e6', 0.7));
  for (let i = 0; i < 13; i += 1) form(c, box(722 + i * 38, 592, 22, 24), '#f1f3ff', sh(0, 620, 0, 590, '#c2c8ea', 0.6));
  form(c, (q) => { q.moveTo(918, 728); q.lineTo(918, 672); q.arc(960, 672, 42, Math.PI, 0); q.lineTo(1002, 728); q.closePath(); }, '#a7aede', orb(960, 700, 50, '#fff0c8', 0.9));
  for (const [x, y, k] of [[560, 770, 1], [470, 830, 1.3], [650, 742, 0.75]]) for (const s of [0, 1]) { const px = s ? W - x : x; form(c, box(px - 4 * k, y, 8 * k, 44 * k), '#b3b0d8'); form(c, circlePts(px, y - 26 * k, 40 * k, 40), '#d6efe6', orb(px - 14 * k, y - 40 * k, 40 * k, '#ffffff', 0.95), orbIn(px, y - 26 * k, 40 * k, '#9fc6d4', 0.5, 4)); }
});
const kutsche = (c, t) => { // 0,0 = ground under its middle
  for (const s of [-1, 1]) { form(c, circlePts(s * 58, -30, 30, 40), '#e2b45c', sh(s * 58 - 30, 0, s * 58 + 20, 0, '#fff0c0', 0.8)); form(c, circlePts(s * 58, -30, 21, 36), '#eef0fb'); for (let i = 0; i < 6; i += 1) { const w = (i / 6) * 2 * Math.PI + t * 0.8; strichweg(c, [[s * 58, -30], [s * 58 + Math.cos(w) * 23, -30 + Math.sin(w) * 23]], 3.4, '#e2b45c'); } }
  form(c, (q) => blob(q, [[-84, -108], [-40, -166], [40, -166], [84, -108], [52, -50], [-52, -50]]), '#fdf6ff', sh(-90, 0, 0, 0, '#ffffff', 0.9), sh(0, -44, 0, -120, '#c4b6e4', 0.8));
  form(c, (q) => q.roundRect(-34, -146, 68, 50, 16), '#b9c2ec', orb(-10, -134, 40, '#ffffff', 0.8));
  form(c, circlePts(0, -176, 9, 20), P.g2);
};
/** The last flourish: out of the final letter, round the castle, the coach and the couple, until nothing can move */
export const SCHNOERKEL = () => memo('s1 flourish', () => spline([[1392, 238], [1470, 250], [1560, 210], [1590, 290], [1580, 380], [1500, 480], [1200, 560], [720, 540], [610, 610], [900, 690], [1300, 660], [1330, 740], [960, 800], [620, 770], [640, 850], [960, 880], [1270, 850], [1230, 780], [900, 740], [700, 700], [760, 640], [1100, 620], [1240, 590], [1180, 500], [960, 470], [780, 500], [800, 560], [980, 600]], 240));
export function schloss(ctx, t, { wort = [1, 1, 1], linie = 1, zug = 0, ranken = 1 } = {}) {
  ctx.drawImage(schlossHimmel(), -100, 0);
  halo(ctx, 960, 470, 620 + 8 * Math.sin(t), '#ffffff', 0.7);
  ctx.drawImage(schlossBau(), 0, 0);
  const pts = SCHNOERKEL();
  const eng = zug * 0.035; // the last pull
  const lage = ([x, y]) => [mix(x, 960, x > 600 && x < 1340 && y > 440 ? eng : 0), y];
  const da = teil(pts, linie).map(lage);
  const hinten = (a, b) => da.slice(Math.floor(a * 240), Math.floor(b * 240) + 1);
  const band = (p) => { strichweg(ctx, p, 15, '#8a6aa8', 0.35); strichweg(ctx, p, 10, '#c98f34'); strichweg(ctx, p.map(([x, y]) => [x - 1, y - 2]), 3, '#ffeab0'); };
  band(hinten(0.34, 0.42)); band(hinten(0.76, 0.86));
  scaled(ctx, 812, 838, 1.02, (c) => kutsche(c, t));
  personF(ctx, 1010, 846, 150, { t, look: WHO.rival.look, hair: 'bob', arms: 'down', shade: 0.2, turn: 0.4 });
  personF(ctx, 1076, 846, 158, { t: t + 1, look: WHO.engineer.look, shade: 0.2, turn: -0.4 });
  if (ranken) RANKEN.forEach((_, i) => ranke(ctx, t, i, { zier: 1 }));
  // the words, written from left to right
  const wo = [['happily', 0], ['ever', 1], ['after', 2]];
  const size = 152;
  const breit = wo.map(([w]) => widthOf(ctx, w, { size, font: 'italic' }));
  let x = 960 - (breit[0] + breit[1] + breit[2] + 2 * 42) / 2 - 30;
  wo.forEach(([w], i) => {
    if (wort[i] > 0) { ctx.save(); ctx.beginPath(); ctx.rect(x - 40, 60, (breit[i] + 70) * wort[i] , 300); ctx.clip(); type(ctx, w, x + 3, 257, { size, font: 'italic', color: '#ffffff' }); type(ctx, w, x, 252, { size, font: 'italic', color: '#5a4596' }); ctx.restore(); }
    x += breit[i] + 42;
  });
  band(hinten(0, 0.345)); band(hinten(0.415, 0.765)); band(hinten(0.855, 1));
}

/** A giant page on its way from right to left over your head. w = its angle, 0 … π */
export function blaettern(ctx, K, w) {
  if (w <= 0.02) return;
  const lang = 13.4;
  const am = (r, z) => { const bieg = w + 0.5 * Math.sin(w) * (1 - r) - 0.12 * Math.min(1, (Math.PI - w) / 0.5); return K.p(Math.cos(bieg) * lang * r, Math.max(0, Math.sin(bieg) * lang * r), z).slice(0, 2); };
  const reihe = (z) => Array.from({ length: 15 }, (_, i) => am(i / 14, z));
  const [a, b] = [reihe(7.5), reihe(15)];
  const hell = w > Math.PI / 2;
  form(ctx, [...a, ...b.slice().reverse()], hell ? '#e6d6c6' : '#8f80ae', sh(a[14][0], a[14][1], b[0][0], b[0][1], hell ? '#fff6de' : '#c0aec4', 0.7), sh(a[2][0], a[2][1], a[14][0], a[14][1] * 0.5, '#3a2f70', 0.45));
  for (let k = 1; k < 9; k += 1) { const z = 7.9 + k * 0.8; const zeile = Array.from({ length: 9 }, (_, i) => am(0.12 + 0.76 * (i / 8), z)); strichweg(ctx, zeile, 7 - k * 0.5, '#4a4080', 0.28); }
  strichweg(ctx, a, 4, '#fff3da', 0.8);
}

// ── 1.05 to 1.07: the chart, the cliffs, the island ──
const KLIPPE = 440; // px at the size in which they are drawn, 25.1 m
const rau = (pts, seed, amp = 4.5) => { const r = prng(seed); const weit = pts.flatMap((p, i) => { const n = pts[(i + 1) % pts.length]; const l = Math.hypot(n[0] - p[0], n[1] - p[1]); const m = Math.max(1, Math.round(l / 24)); return Array.from({ length: m }, (_, k) => [mix(p[0], n[0], k / m), mix(p[1], n[1], k / m)]); }); return weit.map(([x, y]) => [x + (r() - 0.5) * 2 * amp, y + (r() - 0.5) * 2 * amp]); };
const bogen = (cx, cy, rx, ry, von, bis, n = 14) => Array.from({ length: n + 1 }, (_, i) => { const w = mix(von, bis, i / n) * Math.PI; return [cx + rx * Math.cos(w), cy + ry * Math.sin(w)]; });
export const LETTERN = {
  U: { w: 270, aus: [[0, 0], [92, 0], [92, 290], ...bogen(135, 290, 43, 62, 1, 0), [178, 0], [270, 0], [270, 520], [0, 520]] },
  T: { w: 266, aus: [[0, 0], [266, 0], [266, 96], [180, 100], [184, 520], [82, 520], [86, 100], [0, 96]] },
  O: { w: 300, aus: [...bogen(150, 215, 150, 215, 1, 2), [300, 215], [276, 360], [262, 520], [38, 520], [24, 360]], loch: [bogen(150, 214, 64, 118, 0, 2, 26)] },
  P: { w: 252, aus: [[0, 0], [150, 0], ...bogen(150, 126, 102, 126, 1.5, 2.5), [92, 252], [96, 520], [0, 520]], loch: [[[92, 78], ...bogen(142, 126, 42, 48, 1.5, 2.5), [92, 174]]] },
  I: { w: 104, aus: [[0, 0], [104, 0], [104, 520], [0, 520]] },
  A: { w: 300, aus: [[104, 0], [196, 0], [312, 520], [212, 520], [196, 398], [104, 398], [88, 520], [-12, 520]], loch: [[[150, 130], [178, 296], [122, 296]]] },
};
const pfad = (aus, loch = []) => (q) => { const zug = (p) => { p.forEach(([x, y], i) => (i ? q.lineTo(x, y) : q.moveTo(x, y))); q.closePath(); }; const flaeche = (p) => p.reduce((sum, [x, y], i) => { const n = p[(i + 1) % p.length]; return sum + x * n[1] - n[0] * y; }, 0); const plus = flaeche(aus) > 0; zug(aus); loch.forEach((l) => zug((flaeche(l) > 0) === plus ? l.slice().reverse() : l)); };
/** One letter as a cliff of chalk, 460 × 620 with 70 px of edge. zu = −1 … 1: to which side it goes back into the picture */
const klippe = (b, i, zu) => art(`s1 cliff ${i}`, 460, 640, (c) => {
  c.translate(76, 60);
  const L = LETTERN[b];
  const [aus, loch] = [rau(L.aus, 300 + i), (L.loch ?? []).map((l, k) => rau(l, 340 + i + k, 3))];
  const form0 = pfad(aus, loch);
  for (let d = 12; d > 0; d -= 1) { c.save(); c.translate(zu * d * 3.6, -d * 1.1); form(c, form0, mixHex(zu > 0 ? '#b98a6c' : '#1d4a55', '#123642', d / 20), sh(0, -20, 0, 24, zu > 0 ? '#c9d07a' : '#3f8a6a', 0.9)); c.restore(); }
  form(c, form0, '#d9dcc6',
    sh(-20, 0, L.w * 0.8, 60, '#4d8f92', 0.85), sh(L.w + 16, 0, L.w * 0.52, 30, '#fff0c4', 0.95),
    (q) => { const r = prng(360 + i); for (let k = 0; k < 15; k += 1) { const y = 44 + k * 30 + r() * 10; strichweg(q, Array.from({ length: 13 }, (_, n) => [-20 + n * 28, y + (r() - 0.5) * 9]), 2 + r() * 4, k % 3 ? '#7fa9a0' : '#3f7d84', 0.5); } for (let k = 0; k < 46; k += 1) { const [x, y, l] = [r() * L.w, 30 + r() * 400, 14 + r() * 50]; strichweg(q, [[x, y], [x + (r() - 0.5) * 8, y + l]], 2 + r() * 2.5, '#2f6b74', 0.4); } },
    sh(0, 470, 0, 300, '#1f5a66', 0.8), sh(0, -12, 0, 30, '#6ca35c', 1));
});
const UTOPIA = (() => { const raum = 52; let x = 0; const list = [...'UTOPIA'].map((b, i) => { const at0 = x; x += LETTERN[b].w + raum; return { b, i, x: at0 }; }); const halb = (x - raum) / 2; return list.map((l) => ({ ...l, x: l.x - halb })); })();
const abendmeer = () => memo('s1 chart sky', () => plate(W + 200, 800, (x, y) => clamp(0.1 + 0.6 * (y / 800) ** 2 + 0.52 * Math.exp(-(((x - 1650) / 460) ** 2) - (((y - 790) / 270) ** 2))), [[0, '#0b2a3e'], [0.4, '#1f6a70'], [0.7, '#8fc0a0'], [0.88, '#f4dfa0'], [1, '#fff6d4']], { grain: 0.3, seed: 41 }));
const wasser = () => memo('s1 chart sea', () => plate(W + 200, 900, (x, y) => clamp(0.72 - 0.62 * (y / 900) ** 0.8 + 0.42 * Math.exp(-(((x - 1650 + y * 0.25) / (200 + y * 0.35)) ** 2) - (y / 700) ** 2)), [[0, '#0f3a4c'], [0.3, '#1c5f68'], [0.62, '#3f9088'], [0.85, '#a9cfa4'], [1, '#fdeeb8']], { grain: 0.28, seed: 42 }));
/** Camera of the chart: [height, pitch] */
export const seeKamera = ([y, pitch]) => kamera({ y, pitch, f: 1050 });
const FEDER = '#0f3947';
export const schiff = (ctx, x, y, k, t) => scaled(ctx, x, y, k, (c) => {
  form(c, [[-52, -20], [56, -24], [38, 6], [-38, 6]], '#5a3320', sh(60, 0, -10, 0, '#e8a860', 0.7));
  strichweg(c, [[0, -20], [2, -132]], 5, '#3c2418'); strichweg(c, [[-34, -20], [-33, -92]], 4, '#3c2418');
  const bauch = 5 * Math.sin(t * 1.3);
  form(c, (q) => blob(q, [[4, -126, 1], [40 + bauch, -92], [48 + bauch, -56], [6, -34, 1], [18, -80]]), '#f6ead0', sh(54, 0, 6, 0, '#fffbea', 0.9), sh(0, 0, 22, 0, '#a88f8a', 0.6));
  form(c, (q) => blob(q, [[-32, -88, 1], [-10 + bauch, -66], [-6 + bauch, -46], [-32, -32, 1], [-24, -60]]), '#f0dfc0', sh(-2, 0, -30, 0, '#fffbea', 0.8));
  form(c, [[2, -132], [-24, -140], [2, -146]], P.g2);
}, 0.05 * Math.sin(t * 1.4));
/** stehen(i) 0..1 = how far letter i has come out of the sea, insel 0..1 */
export function see(ctx, t, K, { stehen = () => 0, insel = 0, schiffX = null, fahrt = 0 } = {}) {
  const hz = K.horizon;
  if (hz > -5) ctx.drawImage(abendmeer(), -100, hz - 800);
  const tief = Math.max(hz, -200);
  ctx.drawImage(wasser(), -100, tief - 2, W + 200, H + 260 - tief);
  if (hz > 0) halo(ctx, 1650, hz - 6, 300, '#fff3c0', 0.9, { flat: 0.8 });
  // the lines of a sailor's chart, all running through one rose
  const rose = [15, 46];
  ctx.save(); ctx.beginPath();
  for (let i = 0; i < 16; i += 1) { const w = (i / 16) * 2 * Math.PI; const [a, b] = [K.p(rose[0] + Math.cos(w) * 10, 0, rose[1] + Math.sin(w) * 10), K.p(rose[0] + Math.cos(w) * 34, 0, Math.max(6, rose[1] + Math.sin(w) * 34))]; const c = K.p(rose[0] + Math.cos(w) * 330, 0, Math.max(6, rose[1] + Math.sin(w) * 330)); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); if (Math.sin(w) > -0.1) ctx.lineTo(c[0], c[1]); }
  ctx.strokeStyle = rgba('#dff0d0', 0.4); ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
  for (let i = 0; i < 16; i += 1) { const w = (i / 16) * 2 * Math.PI; const l = i % 4 === 0 ? 13 : i % 2 === 0 ? 9 : 6; const pt = (ww, r) => K.p(rose[0] + Math.cos(ww) * r, 0, rose[1] + Math.sin(ww) * r).slice(0, 2); const m = pt(0, 0); form(ctx, [m, pt(w - 0.24, l * 0.32), pt(w, l)], '#f3e6c0'); form(ctx, [m, pt(w + 0.24, l * 0.32), pt(w, l)], i % 4 ? FEDER : '#b5762e'); }
  // the neat line at the edge of the chart
  if (insel < 1) for (let z = 14; z < 118; z += 8) blende(ctx, 1 - insel, (q) => form(q, [[-52, z], [-49, z], [-49, z + 8], [-52, z + 8]].map(([X, Z]) => K.p(X, 0, Z).slice(0, 2)), (z / 8) % 2 < 1 ? '#f3e6c0' : FEDER));
  // waves, stroke by stroke with a pen
  for (let row = 0; row < 30; row += 1) {
    const z = 7 * 1.145 ** row;
    const [, y, k] = K.p(0, 0, z);
    if (y > H + 170 || y < Math.max(-20, hz + 3)) continue;
    const r = prng(500 + row);
    const weit = 1050 / k;
    const gr = z ** 0.42 * 0.62;
    ctx.save(); ctx.beginPath();
    for (let n = 0; n < 17; n += 1) {
      const X = ((((r() + n / 17) * 2 * weit + t * (0.5 + gr * 0.4)) % (2 * weit)) + 2 * weit) % (2 * weit) - weit;
      const [x0, yy] = K.p(X, 0, z + (r() - 0.5) * z * 0.12);
      const l = gr * k * 1.25;
      const hoch = Math.max(1.5, l * 0.2) * (1 + 0.3 * Math.sin(t * 1.4 + n * 2 + row));
      const zahl = 1 + Math.floor(r() * 3);
      ctx.moveTo(x0, yy);
      for (let q = 0; q < zahl; q += 1) ctx.quadraticCurveTo(x0 + (q + 0.5) * l, yy - hoch * 2, x0 + (q + 1) * l, yy);
    }
    ctx.strokeStyle = rgba(row % 3 ? FEDER : '#e6f2d2', row % 3 ? 0.62 : 0.5); ctx.lineWidth = clamp(k * gr * 0.055, 1.2, 5); ctx.lineCap = 'round'; ctx.stroke(); ctx.restore();
  }
  if (insel > 0) blende(ctx, insel, (c) => inselKarte(c, t, K));
  // the six cliffs
  for (const { b, i, x } of UTOPIA) {
    const e = stehen(i);
    if (e <= 0) continue;
    const [px, py, k0] = K.p(x / 17.5, 0, 60);
    const k = k0 / 17.5;
    if (py - KLIPPE * k * 1.1 > H + 20) continue;
    const bild = klippe(b, i, clamp((960 - (px + LETTERN[b].w * k * 0.5)) / 420, -1, 1) > 0 ? 1 : -1);
    for (let q = 0; q < 7; q += 1) { // the picture of it in the water, paler the deeper
      ctx.save();
      ctx.globalAlpha *= 0.34 * e * (1 - q / 7); ctx.beginPath(); ctx.rect(0, py + q * 26 * k, W, 26 * k); ctx.clip();
      ctx.translate(px - 76 * k + 3 * Math.sin(t * 1.7 + i), py); ctx.scale(k, -k * 0.62); ctx.drawImage(bild, 0, -60 - KLIPPE + (1 - e) * 470, 460, 640); ctx.restore();
    }
    ctx.save(); ctx.beginPath(); ctx.rect(px - 160 * k, py - 700 * k, 620 * k, 700 * k + 2); ctx.clip();
    ctx.translate(px, py); ctx.scale(k, k);
    ctx.drawImage(bild, -76, -60 - KLIPPE + (1 - e) * 470, 460, 640); ctx.restore();
    const gischt = 1 - 0.65 * lin(0.8, 1, e);
    for (let q = 0; q < 3; q += 1) strichweg(ctx, Array.from({ length: 13 }, (_, n) => [px + mix(-26 - q * 14, LETTERN[b].w + 26 + q * 14, n / 12) * k, py + (2 + q * 9) * k + 5 * k * Math.sin(n * 1.7 + t * 2.2 + q)]), (9 - q * 2.6) * k * (0.6 + gischt), '#f7fbe8', (0.95 - q * 0.25) * s2(lin(0, 0.3, e)));
  }
  if (schiffX != null) { const [x, y, k] = K.p(schiffX, 0, 45); for (const s of [0, 1]) strichweg(ctx, [[x - (50 + s * 44) * k / 23, y + (4 + s * 5) * k / 23], [x - (110 + s * 60) * k / 23, y + (6 + s * 8) * k / 23]], 3, '#f7fbe8', 0.7); schiff(ctx, x, y + 2 * Math.sin(t * 1.6), k / 23, t); }
}
const INSEL = [[-34, 150], [-92, 148], [-150, 178], [-184, 236], [-172, 306], [-112, 362], [0, 388], [112, 362], [172, 306], [184, 236], [150, 178], [92, 148], [34, 150], [26, 184], [62, 214], [70, 252], [38, 284], [0, 294], [-38, 284], [-70, 252], [-62, 214], [-26, 184]];
const drin = (X, Z) => { let in0 = false; for (let i = 0, j = INSEL.length - 1; i < INSEL.length; j = i, i += 1) { const [[a, b], [c, d]] = [INSEL[i], INSEL[j]]; if ((b > Z) !== (d > Z) && X < ((c - a) * (Z - b)) / (d - b) + a) in0 = !in0; } return in0; };
const FELD = 23;
const FELDER = memo('s1 fields', () => { const out = []; for (let i = -8; i < 8; i += 1) for (let j = 0; j < 11; j += 1) { const [X, Z] = [i * FELD, 146 + j * FELD]; if ([[1, 1], [FELD - 1, 1], [1, FELD - 1], [FELD - 1, FELD - 1]].every(([a, b]) => drin(X + a, Z + b))) out.push([X, Z, i, j]); } return out; });
const stadtBild = () => art('s1 same town', 240, 180, (c) => {
  form(c, [[6, 176], [234, 176], [214, 110], [26, 110]], '#caa86a', sh(240, 0, 60, 0, '#fff0c0', 0.7));
  for (const [y, k] of [[126, 0.8], [168, 1]]) for (let i = 0; i < 4; i += 1) { const x = 120 + (i - 1.5) * 50 * k; form(c, box(x - 17 * k, y - 34 * k, 34 * k, 34 * k), '#f0dfb4', sh(x + 18 * k, 0, x - 8 * k, 0, '#fffbe4', 0.9), sh(x - 18 * k, 0, x, 0, '#2c5c60', 0.8)); form(c, [[x - 21 * k, y - 33 * k], [x, y - 60 * k], [x + 21 * k, y - 33 * k]], '#b0683a', sh(x + 22 * k, 0, x, 0, '#f4b878', 0.8), sh(x - 22 * k, 0, x + 2, 0, '#5a3040', 0.7)); }
  form(c, box(108, 34, 24, 104), '#f6e9c4', sh(134, 0, 112, 0, '#ffffff', 0.9), sh(104, 0, 122, 0, '#2c5c60', 0.8)); form(c, [[102, 36], [120, 2], [138, 36]], '#b0683a', sh(140, 0, 118, 0, '#f4b878', 0.8));
}, 1);
function inselKarte(ctx, t, K) {
  const q = (Y) => ([X, Z]) => K.p(X, Y, Z).slice(0, 2);
  const kueste = memo('s1 coast', () => { const r = prng(88); return spline([...INSEL, INSEL[0]], 132).slice(0, 132).map(([x, y]) => [x + (r() - 0.5) * 3, y + (r() - 0.5) * 3]); });
  for (const [d, a] of [[13, 0.2], [7, 0.4]]) { const rand = kueste.map(([X, Z]) => { const w = Math.atan2(Z - 262, X); return [X + Math.cos(w) * d, Z + Math.sin(w) * d]; }); ctx.save(); ctx.beginPath(); rand.map(q(0)).forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); ctx.strokeStyle = rgba('#e9f5d4', a); ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); }
  const [oben, unten] = [kueste.map(q(8)), kueste.map(q(0))];
  form(ctx, unten, '#123c48');
  kueste.forEach((_, i) => { const n = (i + 1) % kueste.length; form(ctx, [oben[i], oben[n], unten[n], unten[i]], mixHex('#174652', '#c9a06a', Math.round(10 * clamp(0.5 + (kueste[n][1] - kueste[i][1]) / 9)) / 10)); if (i % 1 === 0) strichweg(ctx, [oben[i], [mix(oben[i][0], unten[i][0], 0.4 + 0.5 * ((i * 7) % 5) / 5), mix(oben[i][1], unten[i][1], 0.4 + 0.5 * ((i * 7) % 5) / 5)]], 2, '#0f3640', 0.6); });
  form(ctx, oben, '#9dbb78', sh(1700, 0, 900, 200, '#f4e6a4', 0.7), sh(100, 0, 900, 200, '#3f7f74', 0.6));
  ctx.save(); ctx.lineWidth = 1.6; ctx.lineCap = 'round';
  const toene = ['#cfd484', '#7fae74', '#e9d488'];
  FELDER.forEach(([X, Z, i, j]) => {
    const r = 1.2;
    form(ctx, [[X + r, Z + r], [X + FELD - r, Z + r], [X + FELD - r, Z + FELD - r], [X + r, Z + FELD - r]].map(q(8)), toene[(((i < 0 ? -1 - i : i) + j) % 3 + 3) % 3]);
    ctx.beginPath();
    for (let n = 1; n < 6; n += 1) { const g = r + (n / 6) * (FELD - 2 * r); const [a, b] = (i + j) % 2 ? [[X + r, Z + g], [X + FELD - r, Z + g]] : [[X + g, Z + r], [X + g, Z + FELD - r]]; const [c, d] = [q(8)(a), q(8)(b)]; ctx.moveTo(c[0], c[1]); ctx.lineTo(d[0], d[1]); }
    ctx.strokeStyle = rgba('#2c5f58', 0.5); ctx.stroke();
  });
  ctx.restore();
  // the same town again and again, the same smoke above each
  for (const [X, Z] of STAEDTE) {
    const [x, y, k] = K.p(X, 8, Z);
    const g = k * 0.112;
    if (g < 0.02 || k > 160) continue; // too far, or already behind us
    form(ctx, [[x - 118 * g, y], [x - 60 * g, y - 40 * g], [x - 200 * g, y + 20 * g], [x - 260 * g, y + 30 * g]], rgba('#1c4a50', 0.35));
    ctx.drawImage(stadtBild(), x - 120 * g, y - 172 * g, 240 * g, 180 * g);
    rauch(ctx, x, y - 168 * g, k, t, s2(clamp(-K.pitch * 6)));
  }
}
export const STAEDTE = [[0, 350], [-70, 327], [70, 327], [-127, 292], [127, 292], [-150, 238], [150, 238], [-104, 246], [104, 246], [-115, 188], [115, 188], [-66, 172], [66, 172]].sort((a, b) => b[1] - a[1]);
export const RAUCH = 36; // metres, everywhere
const rauch = (ctx, x, y, k, t, da = 1) => { if (da <= 0) return; const hoch = RAUCH * k * da; for (let n = 0; n < 9; n += 1) { const u = n / 8; const weit = Math.sin(t * 1.1 - n * 0.9) * 0.5 * k; form(ctx, circlePts(x + weit * u, y - hoch * u, (1.5 + 2.1 * u) * k * da, 18), mixHex('#c9bda0', '#f6ecd2', u), sh(x + 4 * k, 0, x - 1.5 * k, 0, '#fffdf0', 0.8), sh(x - 4 * k, 0, x, 0, '#8d8a80', 0.5)); } };

// ── 1.08, 1.09: the column ──
export const MENGE = kamera({ y: 8.2, pitch: -0.5, f: 1250 });
const SANDLOOK = [0, 1, 2, 3, 4].map((i) => dress(['#a18d68', '#f0dca8', '#54454a'], ['tan', 'deep', 'light', 'brown', 'tan'][i], { hair: ['#1b1230', '#3a2230', '#6a4028', '#2a1622', '#0c1132'][i] }));
const FRISUR = ['short', 'bob', 'bun', 'curl', 'short'];
const geher = (wer, n, amp) => art(`s1 walker ${wer} ${n} ${amp}`, 180, 360, (c) => personF(c, 90, 344, 320, { back: 1, ph: n / 12, amp, look: wer < 0 ? WHO.you.look : SANDLOOK[wer], hair: wer < 0 ? 'short' : FRISUR[wer], l: 1, r: 0.15, shade: 0.8 }), 1);
const schattenLang = () => soft('s1 long shadow', 460, 200, (c) => { c.transform(1, 0.34, -0.2, 1, 40, 20); form(c, (q) => blob(q, [[0, 0], [60, -14], [190, -34], [250, -20], [262, -30], [300, -24], [312, 0], [300, 24], [262, 30], [250, 20], [190, 34], [60, 14]]), '#101c40'); }, 6, 2);
const platz = () => memo('s1 square', () => plate(W + 200, H + 200, (x, y) => clamp(0.95 - 0.62 * Math.hypot((x - 200) / 1900, (y - 260) / 1150)), [[0, '#20505c'], [0.45, '#4f8f88'], [0.8, '#9cc8a4'], [1, '#e2e6b4']], { grain: 0.26, seed: 52 }));
export const REIHE = { dx: 1.62, dz: 1.72 };
/** The field on the island that is their square: X, Z of the ground right under the camera MENGE */
const PLATZORT = { X: 34.5, Z: 303.5 };
/** Down from the island to the square, e 0..1: [the camera over the island, the same one measured from the square] */
export const sinkflug = ([hoehe, neig], e) => {
  const [d0, d1] = [(hoehe - 8) / Math.sin(-neig), MENGE.y / Math.sin(-MENGE.pitch)];
  const d = d0 * (d1 / d0) ** e;
  const m = (d0 - d) / (d0 - d1);
  const w = mix(-neig, -MENGE.pitch, e) + 0.4 * Math.sin(Math.PI * e);
  const [x, y, z] = [PLATZORT.X * m, d * Math.sin(w), mix((hoehe - 8) / Math.tan(-neig), PLATZORT.Z + MENGE.y / Math.tan(-MENGE.pitch), m) - d * Math.cos(w)];
  const o = { pitch: -w, f: mix(1050, MENGE.f, e) };
  return [kamera({ x, y: y + 8, z, ...o }), kamera({ x: x - PLATZORT.X, y, z: z - PLATZORT.Z, ...o })];
};
/** strecke = metres they have walked, vorn = Z of the first row, stau 0..1 pushes the rows together, ich = { c, r, dz, gelb }. K = another camera, feld = [x0, x1, z0, z1] the square is only this big */
export function kolonne(ctx, t, { strecke = 0, vorn = 40, stau = 0, ich = null, amp = 1, K = MENGE, feld = null } = {}) {
  ctx.save();
  if (feld) { ctx.beginPath(); [[feld[0], feld[2]], [feld[1], feld[2]], [feld[1], feld[3]], [feld[0], feld[3]]].forEach(([X, Z], i) => { const [x, y] = K.p(X, 0, Z); if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y); }); ctx.closePath(); ctx.clip(); }
  ctx.drawImage(platz(), -100, -100);
  ctx.save(); ctx.beginPath(); // slabs, laid with a ruler
  for (let X = -24; X <= 24; X += 2.43) { const [a, b] = [K.p(X, 0, 5), K.p(X, 0, 60)]; ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); }
  for (let n = 0; n < 24; n += 1) { const z = 4 + n * 2.43 - (strecke % 2.43); const [a, b] = [K.p(-30, 0, z), K.p(30, 0, z)]; ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); }
  ctx.strokeStyle = rgba('#1d4c58', 0.42); ctx.lineWidth = feld ? Math.min(2.5, 0.02 * K.p(0, 0, 15)[2]) : 2.5; ctx.stroke(); ctx.restore();
  ctx.restore();
  const draussen = (X, Z) => feld && (X < feld[0] || X > feld[1] || Z < feld[2] || Z > feld[3]);
  const leute = [];
  for (let r = 0; r < 26; r += 1) {
    const Z = vorn - r * REIHE.dz * mix(1, 0.68, clamp(stau * 1.7 - r * 0.07));
    if (Z < 3.4) break;
    if (Z > 34) continue;
    for (let c = -11; c <= 11; c += 1) {
      if (draussen(c * REIHE.dx, Z)) continue;
      if (ich && r === ich.r && c === ich.c) { const [x, y, k] = K.p(c * REIHE.dx, 0, Math.max(2.6, Z - ich.dz)); leute.push([x, y, k, -1, 0]); continue; }
      const [x, y, k] = K.p(c * REIHE.dx + 0.12 * Math.sin(r * 5 + c * 3) * stau, 0, Z);
      if (x > -140 && x < W + 140) leute.push([x, y, k, (((c * 7 + r * 3) % 5) + 5) % 5, (r * 5 + c * 2) % 2]);
    }
  }
  const a = Math.round(amp * 3) / 3;
  for (const [x, y, k] of leute) { const g = k / 118; ctx.drawImage(schattenLang(), x - 46 * g, y - 34 * g, 460 * g, 200 * g); }
  leute.sort((p, q) => p[1] - q[1]);
  for (const [x, y, k, wer, versatz] of leute) {
    const n = (((Math.round((strecke / 1.05 + versatz * 0.5) * 12) % 12) + 12) % 12);
    const g = (1.75 * k * 0.95) / 320;
    const m = a ? n : 0;
    const mal = (bild) => ctx.drawImage(bild, x - 90 * g, y - 344 * g, 180 * g, 360 * g);
    if (wer < 0) { mal(geher(4, m, a)); blende(ctx, ich.gelb, () => mal(geher(-1, m, a))); } else mal(geher(wer, m, a));
  }
}
// ── 1.09, 1.10: a strip of paper that turns into a ring ──
export const STREIFEN = { x: 960, y: 262, w: 1500, h: 128 };
/**
 * The strip as a band in space, its middle towards us. rund 0..1 = how far it has closed, neig = how much we look down on it (radians), metall 0..1, kerben [0..1, 0..1]
 */
export function band3d(ctx, x, y, breit, hoch, { rund = 0, neig = 0.3, metall = 0, kerben = [0, 0], schrift = 1, vorn = true, hinten = true, mitte = null } = {}) {
  const N = 64;
  const R = rund > 0.001 ? breit / (2 * Math.PI * rund) : 1e9;
  const punkt = (s) => { const w = (s * 2 * Math.PI) * rund; return rund > 0.001 ? [R * Math.sin(w), R * (1 - Math.cos(w)), w] : [s * breit, 0, 0]; }; // s −.5 … .5
  const [sin, cos] = [Math.sin(neig), Math.cos(neig)];
  const hx = (X, Z, Y) => [x + X, y - Z * sin - Y * cos];
  const mat = (a, b) => mixHex(a, b, stufe(metall));
  const teile = Array.from({ length: N }, (_, i) => { const [a, b] = [punkt(i / N - 0.5), punkt((i + 1.02) / N - 0.5)]; const w = (a[2] + b[2]) / 2; return { a, b, w, z: (a[1] + b[1]) / 2, s: (i + 0.5) / N - 0.5 }; }).sort((p, q) => q.z - p.z);
  let gemalt = !mitte;
  for (const { a, b, w, z, s } of teile) {
    const aussen = Math.cos(w) > 0;
    if (!gemalt && z < R) { mitte(ctx); gemalt = true; }
    if (aussen ? !vorn : !hinten) continue;
    const hell = clamp(aussen ? 0.5 + 0.5 * Math.sin(w + 0.35) : 0.5 - 0.5 * Math.sin(w - 0.2)); // light from the right
    const f = aussen ? mixHex(mat('#d9c39a', '#241d3c'), mat('#fff6dc', '#f0b26c'), Math.round(hell ** mix(1.3, 2.6, metall) * 24) / 24) : mixHex(mat('#a98c78', '#15112e'), mat('#e6cfa6', '#a86c46'), Math.round(hell * 20) / 20);
    form(ctx, [hx(a[0], a[1], hoch / 2), hx(b[0], b[1], hoch / 2), hx(b[0], b[1], -hoch / 2), hx(a[0], a[1], -hoch / 2)], f);
    if (metall > 0.05) for (const e of [1, -1]) { const y0 = e * hoch * 0.5; const y1 = e * hoch * 0.36; form(ctx, [hx(a[0], a[1], y0), hx(b[0], b[1], y0), hx(b[0], b[1], y1), hx(a[0], a[1], y1)], rgba(e > 0 ? '#ffe7b0' : '#0d0a22', (e > 0 ? 0.25 + 0.5 * hell : 0.5) * metall)); }
    void s;
  }
  if (vorn && schrift > 0) { // PERMIT follows the bend, letter by letter
    const wort = 'PERMIT'; const size = hoch * 0.8;
    [...wort].forEach((b, i) => { const s = (i - 2.5) * 0.074; const [X, Z, w] = punkt(s); if (Math.cos(w) < 0.12) return; const [px, py] = hx(X, Z, -size * 0.35); ctx.save(); ctx.translate(px, py); ctx.transform(Math.cos(w), -Math.sin(w) * sin, 0, 1, 0, 0); type(ctx, b, 0, 0, { size, align: 'center', color: mat('#2a2a5c', '#0f0b26'), a: schrift }); ctx.restore(); });
  }
  if (vorn) kerben.forEach((u, i) => { if (u <= 0) return; const s = 0.3 + i * 0.075; const [X, Z, w] = punkt(s); if (Math.cos(w) < 0.05) return; const [px, py] = hx(X, Z, hoch / 2 + 2); const b = 17 * Math.cos(w); form(ctx, [[px - b, py - 3], [px + b, py - 3], [px, py + hoch * 0.4 * u]], mat('#17384c', '#17384c')); const [tx, ty] = hx(X, Z, -hoch * 0.34); ctx.save(); ctx.translate(tx, ty); ctx.scale(Math.max(0.05, Math.cos(w)), 1); type(ctx, ['I', 'II'][i], 0, 0, { size: hoch * 0.42, align: 'center', color: mat('#2a2a5c', '#0f0b26'), a: u }); ctx.restore(); });
}
const pflockHimmel = () => memo('s1 stake sky', () => plate(W + 200, H + 100, (x, y) => clamp(0.06 + (y < 800 ? 0.75 * Math.exp(-(((x - 1750) / 700) ** 2) - (((y - 770) / 320) ** 2)) : 0)), [[0, '#0c1c30'], [0.35, '#234a5a'], [0.7, '#8a6a5c'], [1, '#f0b070']], { grain: 0.32, seed: 55 }));
const pflockBoden = () => memo('s1 stake ground', () => plate(W + 200, 360, (x, y) => clamp(0.55 * Math.exp(-(((x - 1700) / 900) ** 2) - ((y / 240) ** 2)) + 0.06), [[0, '#0b1626'], [0.4, '#2c3a44'], [1, '#c98d5c']], { grain: 0.34, seed: 56 }));
export const PFLOCK = { x: 900, y: 560 };
export const HALTER = { x: [196, 1724], oben: 338, y: 470 };
/** The two posts of the barrier. hoch 0..1 = how far they stand out of the ground */
export const schrankenpfosten = (ctx, hoch = 1) => {
  for (const [i, px] of HALTER.x.entries()) {
    const o = mix(960, HALTER.oben, hoch);
    blende(ctx, 0.7 * hoch, (c) => form(c, [[px - 30, 930], [px + 30, 930], [px - 430 * hoch, 1040], [px - 510 * hoch, 1024]], '#060d1c'));
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, 938); ctx.clip();
    form(ctx, [[px - 36, 1000], [px - 34, o + 26], [px, o], [px + 34, o + 26], [px + 36, 1000]], '#3a2636', sh(px + 40, 0, px - 8, 0, '#e8a468', 0.9), sh(px - 38, 0, px + 6, 0, '#100b20', 0.8));
    const r = prng(95 + i); for (let n = 0; n < 7; n += 1) { const q = px - 24 + r() * 48; strichweg(ctx, [[q, o + 60 + r() * 160], [q + 3, o + 240 + r() * 260]], 2.5, '#150e24', 0.6); }
    ctx.restore();
  }
};
/** Iron clamps in front of the strip. offen 0..1 = they have let go of it, hoch 0..1 = like their posts */
export const klemmen = (ctx, a = 1, offen = 0, hoch = 1) => blende(ctx, a, (c) => { c.beginPath(); c.rect(0, 0, W, 938); c.clip(); for (const [i, px] of HALTER.x.entries()) scaled(c, px, HALTER.y + 104 + (960 - HALTER.oben) * (1 - hoch), 1, (q) => {
  form(q, (z) => z.roundRect(-25, -208, 50, 208, 9), '#59516e', sh(28, 0, -8, 0, '#f0c090', 0.85), sh(-27, 0, 2, 0, '#1a1730', 0.8));
  for (const y0 of [-186, -22]) form(q, circlePts(0, y0, 8, 18), '#2a2440', orb(3, y0 - 3, 7, '#ffdcae', 0.8));
}, (i ? 1 : -1) * 2.2 * offen); });
/** What was cut out of a notch at x falls to the ground, zeit = seconds since the cut */
export const schnipsel = (ctx, x, zeit) => {
  if (zeit <= 0) return;
  const u = Math.min(zeit, 0.86);
  const [y, liegt] = [400 - 110 * u + 870 * u * u, s2(lin(0.8, 0.86, zeit))];
  scaled(ctx, x + 46 * u, Math.min(948, y), 1, (c) => { c.scale(1, mix(1, 0.34, liegt)); form(c, [[-17, -30], [17, -30], [0, 36]], '#fff0cc', sh(20, -20, -14, 10, '#ffffff', 0.6), sh(-20, 0, 6, 0, '#a98c78', 0.6)); }, 7.4 * u);
};
export function pflock(ctx, t, { hoch = 1, rund = 1, metall = 1, x = PFLOCK.x, y = PFLOCK.y, breit = 1500, h = 150, kerben = [1, 1], schrift = 0.5, neig = 0.3, wackel = 0, grund = true, ring = true, halter = 0, versinkt = 0 } = {}) {
  if (grund) {
    ctx.drawImage(pflockHimmel(), -100, -50); ctx.save(); ctx.translate(0, 110 * versinkt);
    const r = prng(15);
    for (let i = 0; i < 15; i += 1) { const px = 60 + i * 132; form(ctx, box(px, 742 - (i % 3 === 1 ? 0 : 0), 60, 50), '#14283a', sh(px + 62, 0, px + 20, 0, '#c08a64', 0.5)); form(ctx, [[px - 6, 744], [px + 30, 716], [px + 66, 744]], '#0e1f30', sh(px + 66, 0, px + 30, 0, '#d89a68', 0.6)); for (let n = 0; n < 5; n += 1) form(ctx, circlePts(px + 30 + Math.sin(t * 0.9 - n) * 2, 706 - n * 22, 5 + n * 1.6, 14), rgba('#8fa0a0', 0.4 * (1 - versinkt))); void r; }
    ctx.restore(); ctx.drawImage(pflockBoden(), -100, 782);
  }
  const boden = 930;
  const oben = mix(boden + 20, 236, hoch);
  const schatten = lin(0.1, 1, hoch);
  if (schatten > 0) blende(ctx, 0.75 * s2(lin(0, 0.35, schatten)), (c) => { form(c, [[x - 30, boden], [x + 34, boden], [x - 660 * schatten, boden + 118], [x - 740 * schatten, boden + 104]], '#060d1c'); if (ring && rund > 0.9) { c.beginPath(); c.ellipse(x - 400, boden + 70, 150, 34, 0.17, 0, 7); c.fillStyle = rgba('#060d1c', s2(lin(0.9, 1, rund))); c.fill(); } });
  const stab = (c) => {
    if (hoch <= 0) return;
    c.save(); c.beginPath(); c.rect(0, 0, W, boden + 14); c.clip();
    form(c, [[x - 40, boden + 90], [x - 34, oben + 40], [x - 8, oben], [x + 30, oben + 30], [x + 42, boden + 90]], '#3a2636', sh(x + 46, 0, x - 6, 0, '#e8a468', 0.9), sh(x - 44, 0, x + 8, 0, '#100b20', 0.8));
    const r = prng(91); for (let i = 0; i < 9; i += 1) { const px = x - 26 + r() * 54; strichweg(c, [[px, oben + 70 + r() * 200], [px + 3, oben + 260 + r() * 330]], 2.5, '#150e24', 0.6); }
    c.restore();
  };
  if (halter > 0) schrankenpfosten(ctx, halter);
  if (ring) band3d(ctx, x, y + 0.5 * (breit / (2 * Math.PI * Math.max(rund, 0.12))) * Math.sin(neig) * rund + wackel, breit, h, { rund, neig, metall, kerben, schrift, mitte: stab });
  else stab(ctx);
}

export const FLACH = mixHex('#d9c39a', '#fff6dc', Math.round((0.5 + 0.5 * Math.sin(0.35)) ** 1.3 * 24) / 24); // the colour of the flat strip

/** A ribbon of paper with the author of the island */
export function schriftrolle(ctx, x, y, w, u, text) {
  if (u <= 0) return;
  const h = 74;
  const b = w * u;
  const da = s2(lin(0, 0.3, u));
  ctx.save(); ctx.translate(x, y + 37); ctx.scale(da, da); ctx.translate(-x, -y - 37);
  form(ctx, [[x - b / 2 + 10, y + 14], [x + b / 2 + 10, y + 14], [x + b / 2 + 10, y + h + 12], [x - b / 2 + 10, y + h + 12]], rgba('#0a2a34', 0.45));
  form(ctx, box(x - b / 2, y, b, h), P.paper, sh(x + b / 2, 0, x - b * 0.1, 0, '#fffaf0', 0.8), sh(x - b / 2, 0, x, 0, '#c0a184', 0.5));
  ctx.save(); ctx.beginPath(); ctx.rect(x - b / 2, y, b, h); ctx.clip(); type(ctx, text, x, y + 52, { size: 50, align: 'center', color: '#17404e', sp: 2 }); ctx.restore();
  for (const s of [-1, 1]) form(ctx, (q) => q.roundRect(x + s * b / 2 - 15, y - 9, 30, h + 18, 12), '#d8bd92', sh(x + s * b / 2 + 18, 0, x + s * b / 2 - 8, 0, '#fff6dc', 0.8), sh(x + s * b / 2 - 18, 0, x + s * b / 2, 0, '#6d5560', 0.6));
  ctx.restore();
}

// ── 1.11, 1.12: seven towers on the quay ──
const S1 = 58;
const T0 = {
  O: { aus: [...bogen(95, 115, 95, 115, 1, 2), ...bogen(95, 285, 95, 115, 0, 1)], loch: [[...bogen(95, 118, 40, 62, 1, 2), ...bogen(95, 282, 40, 62, 0, 1)]] },
  Y: { aus: [[0, 0], [62, 0], [95, 142], [128, 0], [190, 0], [126, 232], [126, 400], [64, 400], [64, 232]] },
  E: { aus: [[8, 0], [182, 0], [182, S1], [70, S1], [70, 170], [158, 170], [158, 228], [70, 228], [70, 342], [182, 342], [182, 400], [8, 400]] },
  T: { aus: [[0, 0], [190, 0], [190, S1], [126, S1], [126, 400], [64, 400], [64, S1], [0, S1]] },
  Π: { aus: [[0, 0], [190, 0], [190, 400], [128, 400], [128, S1], [62, S1], [62, 400], [0, 400]] },
  I: { aus: [[62, 0], [128, 0], [128, 400], [62, 400]] },
  A: { aus: [[62, 0], [128, 0], [194, 400], [132, 400], [120, 306], [70, 306], [58, 400], [-4, 400]], loch: [[[95, 96], [113, 250], [77, 250]]] },
  N: { aus: [[4, 0], [66, 0], [126, 210], [126, 0], [186, 0], [186, 400], [124, 400], [64, 190], [64, 400], [4, 400]] },
  P: { aus: [[4, 0], [110, 0], ...bogen(110, 116, 78, 116, 1.5, 2.5), [66, 232], [66, 400], [4, 400]], loch: [[[66, 56], ...bogen(104, 116, 28, 60, 1.5, 2.5), [66, 176]]] },
  L: { aus: [[20, 0], [82, 0], [82, 342], [182, 342], [182, 400], [20, 400]] },
  C: { aus: [...bogen(98, 115, 94, 115, 1, 1.9), [190, 128], [132, 128], ...bogen(98, 118, 38, 62, 1.95, 1), ...bogen(98, 282, 38, 62, 1, 0.05), [132, 272], [190, 272], ...bogen(98, 285, 94, 115, 0.1, 1)] },
};
const innen = (poly, x, y) => { let drinnen = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i, i += 1) { const [[a, b], [c, d]] = [poly[i], poly[j]]; if ((b > y) !== (d > y) && x < ((c - a) * (y - b)) / (d - b) + a) drinnen = !drinnen; } return drinnen; };
/** One tower, front seen straight on, 250 × 460 with 30 px of edge. art: 'griechisch' is old stone, 'nichts' the blank back of it */
const buchturm = (b, sorte) => art(`s1 tower ${b} ${sorte}`, 250, 460, (c) => {
  c.translate(30, 30);
  const L = T0[b];
  const form0 = pfad(L.aus, L.loch);
  const [ton, licht, dunkel] = sorte === 'griechisch' ? ['#7d9a96', '#fbf3d2', '#1c4452'] : ['#d9c7a4', '#fffbe6', '#7c6672'];
  form(c, form0, ton, sh(-16, -30, 150, 60, licht, 0.95), sh(220, 420, 70, 210, dunkel, 0.9),
    (q) => { const r = prng(b.codePointAt(0)); if (sorte !== 'griechisch') return; for (let y = 24; y < 400; y += 25) { strichweg(q, [[-10, y], [210, y + (r() - 0.5) * 4]], 2, '#23505a', 0.4); for (let x = (y / 25) % 2 ? 6 : 24; x < 200; x += 38) strichweg(q, [[x, y], [x, y + 25]], 2, '#23505a', 0.32); } },
    (q) => { if (sorte !== 'griechisch') return; const r = prng(b.codePointAt(0) + 9); for (let y = 34; y < 380; y += 50) for (let x = 14; x < 180; x += 40) { const gut = [[-7, -4], [21, -4], [-7, 30], [21, 30]].every(([dx, dy]) => innen(L.aus, x + dx, y + dy) && !(L.loch ?? []).some((l) => innen(l, x + dx, y + dy))); if (gut && r() < 0.62) form(q, (z) => { z.moveTo(x, y + 25); z.lineTo(x, y + 8); z.arc(x + 7, y + 8, 7, Math.PI, 0); z.lineTo(x + 14, y + 25); z.closePath(); }, r() < 0.6 ? '#ffc56a' : '#17384a'); } });
}, 1.35);
/** w = how far it has turned round its own axis, 0 … π. x = its middle, y = the ground */
export function turmDrehen(ctx, x, y, k, vorn, hinten, w, dunkel = 0) {
  const cos = Math.cos(w);
  const dick = 46 * Math.sin(w) ;
  const [b, sorte] = cos > 0 ? [vorn, 'griechisch'] : [hinten, 'nichts'];
  const breit = Math.max(0.015, Math.abs(cos));
  const L = T0[b];
  const form0 = pfad(L.aus, L.loch);
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  for (let i = 7; i >= 1; i -= 1) { ctx.save(); ctx.translate(dick * (i / 7) + 9 * (i / 7) * (1 - Math.sin(w)), -3 * (i / 7)); ctx.scale(breit, 1); ctx.translate(-95, -400); form(ctx, form0, mixHex('#12303e', '#3f5a62', i / 9)); ctx.restore(); }
  ctx.scale(breit, 1);
  ctx.drawImage(buchturm(b, sorte), -125, -430, 250, 460);
  if (dunkel > 0) { ctx.translate(-95, -400); form(ctx, form0, rgba('#0c2836', dunkel)); }
  ctx.restore();
}
const kaiHimmel = () => memo('s1 quay sky', () => plate(W + 200, 860, (x, y) => clamp(0.1 + 0.34 * (y / 860) + 0.62 * Math.exp(-(((x - 890) / 620) ** 2) - (((y - 240) / 420) ** 2))), [[0, '#071c30'], [0.4, '#154556'], [0.75, '#4f8f94'], [1, '#d4e6c8']], { grain: 0.3, seed: 61 }));
const kaiWasser = () => memo('s1 quay water', () => plate(W + 200, 320, (x, y) => clamp(0.12 + 0.5 * Math.exp(-(((x - 890) / 330) ** 2)) * (1 - y / 420)), [[0, '#06182a'], [0.5, '#1f5a68'], [1, '#bcdcc4']], { grain: 0.3, seed: 62 }));
export const KAI = { y: 822, x: (i) => 268 + i * 226 + (i > 1 ? 46 : 0), k: 1.12 };
export const kaiO = { x: KAI.x(3), y: KAI.y - 200 * KAI.k }; // where the ring becomes a letter
const kaiNacht = (ctx, t) => {
  ctx.drawImage(kaiHimmel(), -100, 0);
  form(ctx, circlePts(790, 176, 84), '#eef4dc', orb(760, 146, 90, '#ffffff', 0.9), orb(836, 226, 80, '#a8c8bc', 0.7)); halo(ctx, 790, 176, 330, '#d6ecd0', 0.5);
  for (const [x, y, w] of [[1040, 250, 360], [1560, 150, 460], [1330, 316, 380]]) form(ctx, (q) => blob(q, [[x - w / 2 + 10 * Math.sin(t * 0.4 + x), y], [x - w * 0.2, y - 34], [x + w * 0.15, y - 26], [x + w / 2, y + 4], [x, y + 16]]), '#1f5262', sh(x - w / 2, y - 40, x + 60, y + 10, '#8fbcae', 0.5));
};
/** himmel 0..1 = how much of this sky is there, hub = px the land lies lower. tausch 0..1: EY goes back, OY comes to the front. dreh(i) 0..1 letter i shows its back. ohneO: this letter comes from somewhere else */
export function kai(ctx, t, { tausch = 1, dreh = () => 0, ohneO = 0, weg = 0, auf = () => 1, himmel = 1, hub = 0 } = {}) {
  blende(ctx, himmel, (c) => kaiNacht(c, t));
  ctx.save(); ctx.translate(0, hub);
  const r = prng(19); // the masts of the harbour far behind
  for (let i = 0; i < 26; i += 1) { const x = 20 + i * 76 + r() * 30; const h = 120 + r() * 170; strichweg(ctx, [[x, 780], [x + 3 * Math.sin(t * 0.8 + i), 780 - h]], 4, '#0d3040', 0.85); strichweg(ctx, [[x - 26, 780 - h * 0.7], [x + 28, 780 - h * 0.72]], 3, '#0d3040', 0.8); form(ctx, [[x + 3, 780 - h * 0.95], [x + 34, 780 - h * 0.42], [x + 3, 780 - h * 0.4]], rgba('#123a4a', 0.9)); }
  form(ctx, box(-60, 760, W + 120, 80), '#24505a', sh(300, 0, 1600, 0, '#9cc0ac', 0.6), sh(0, 846, 0, 770, '#0c2a38', 0.7));
  // two pairs on one rope: when the one comes down, the other goes up
  const paare = [['E', 'Y', 1 - tausch, 'GOOD', weg], ['O', 'Y', tausch, '', 0]];
  for (const [a, b, unten, schild, fort] of paare) {
    const k = KAI.k * (mix(0.6, 1, unten) + (schild ? -0.1 : 0.12) * Math.sin(Math.PI * unten));
    const x = 381 + (schild ? -46 : 40) * Math.sin(Math.PI * unten);
    const y = mix(322, KAI.y, unten) - 520 * fort + (unten > 0.5 ? 470 : -400) * (1 - auf(0)) - (unten > 0.5 ? 0 : hub);
    if (y + hub < -40) continue;
    const d0 = schild ? 0 : 1;
    const s = 113 * (k / KAI.k);
    const seil = 1 - lin(0.985, 1, unten);
    if (seil > 0) for (const q of [-1, 1]) strichweg(ctx, [[x + q * s, -20 - hub], [x + q * s + 5 * k, y - 392 * k]], 7 * k, '#c9a878', seil);
    [[a, -1, 0, 'N'], [b, 1, 1, 'O']].forEach(([zeichen, q, i, hinten]) => turmDrehen(ctx, x + q * s, y, k, zeichen, hinten, d0 ? Math.PI * dreh(i) : 0, 0.3 * (1 - unten)));
    if (schild) { form(ctx, box(x - 104 * k, y + 2, 208 * k, 56 * k), '#e9dcb8', sh(x - 100, 0, x + 80, 0, '#fffbe8', 0.8)); type(ctx, schild, x, y + 45 * k, { size: 46 * k, align: 'center', color: '#17404e', sp: 3 }); }
  }
  [['T', 'P'], ['O', 'L'], ['Π', 'A'], ['I', 'C'], ['A', 'E']].forEach(([v, h], n) => { const i = n + 2; if (i === 3 && ohneO >= 1) return; const a = auf(i); if (a > 0) turmDrehen(ctx, KAI.x(i), KAI.y + 470 * (1 - a), KAI.k, v, h, Math.PI * dreh(i)); });
  ctx.drawImage(kaiWasser(), -100, 836);
  for (let i = 0; i < 34; i += 1) { const y = 852 + ((i * 37) % 210); const x = ((i * 263 + t * 16) % 2100) - 90; strichweg(ctx, [[x, y], [x + 60 + (i % 5) * 26, y + 2 * Math.sin(t + i)]], 3, i % 3 ? '#4f8f94' : '#d4e6c8', 0.5); }
  ctx.restore();
}

// ── 1.13: the clearing ──
export const RING = { x: 0, z: 38, r: 20, n: 104, h: 5.2, luecke: -0.86, turm: 2.28 };
const OBEN = kamera({ y: 34, pitch: -0.72, f: 1150 });
const laub = (c, x, y, r, ton, licht, dunkel, seed, rund = 0) => { // a tree top, seen slantwise from above. rund 1 = perfect
  if (rund) { form(c, circlePts(x, y, r, 40), ton, orb(x, y - r * 0.4, r, licht, 0.95), orbIn(x, y, r, dunkel, 0.45, 4)); return; }
  const q = prng(seed);
  form(c, (z) => blob(z, Array.from({ length: 9 }, (_, i) => { const w = (i / 9) * 2 * Math.PI; const g = r * (0.78 + 0.42 * q()); return [x + Math.cos(w) * g, y + Math.sin(w) * g * 0.9]; })), ton, sh(x - r, y - r, x + r * 0.2, y + r * 0.1, licht, 0.8), sh(x + r, y + r, x - r * 0.1, y, dunkel, 0.9));
};
const TURMFUSS = [Math.cos(RING.turm) * RING.r, RING.z + Math.sin(RING.turm) * RING.r];
/** The hut on the tower: the middle of its opening and half its width and height, in the picture of the clearing */
export const HUETTE = (() => { const o = OBEN.p(TURMFUSS[0], 11, TURMFUSS[1]); const b = 2.1 * OBEN.p(TURMFUSS[0], 0, TURMFUSS[1])[2]; return { x: o[0], y: o[1] - 34, b, h: 30 }; })();
/** innen(ctx) = what one sees in the hut when one comes close */
export function wachturm(c, innen0 = null) {
  const [x, y, k] = OBEN.p(TURMFUSS[0], 0, TURMFUSS[1]); const o = OBEN.p(TURMFUSS[0], 11, TURMFUSS[1]); const b = 2.1 * k;
  for (const s of [-1, 1]) form(c, [[x + s * b * 1.1 - 5, y + 6], [o[0] + s * b * 0.9 - 5, o[1]], [o[0] + s * b * 0.9 + 6, o[1]], [x + s * b * 1.1 + 6, y + 6]], '#2a2038', sh(x + s * b + 10, 0, x + s * b - 6, 0, '#e0a870', 0.8));
  strichweg(c, [[x - b, y - 14], [o[0] + b, o[1] + 50]], 6, '#2a2038'); strichweg(c, [[x + b, y - 14], [o[0] - b, o[1] + 50]], 6, '#3a2c46');
  form(c, box(o[0] - b, o[1] - 66, b * 2, 62), '#1a1534', sh(o[0] + b, 0, o[0] - b * 0.2, 0, '#7a5258', 0.7));
  if (innen0) { c.save(); c.beginPath(); c.rect(o[0] - b, o[1] - 66, b * 2, 62); c.clip(); innen0(c); c.restore(); for (const s of [-1, 1]) form(c, box(o[0] + s * b - 2, o[1] - 66, 4, 62), '#2a2038', sh(o[0] + s * b + 3, 0, o[0] + s * b - 1, 0, '#e0a870', 0.7)); }
  form(c, box(o[0] - b * 1.3, o[1] - 6, b * 2.6, 20), '#6a4a44', sh(o[0] + b * 1.3, 0, o[0], 0, '#ffd394', 0.8));
  form(c, [[o[0] - b * 1.5, o[1] - 62], [o[0], o[1] - 122], [o[0] + b * 1.5, o[1] - 62]], '#33294e', sh(o[0] - b * 1.5, 0, o[0], 0, '#8fb9c8', 0.8), sh(o[0] + b * 1.5, 0, o[0], 0, '#c98f6c', 0.5));
}
const lichtungBild = () => art('s1 clearing', W + 200, H + 200, (c) => { c.translate(100, 100); lichtungMalen(c); }, 1.2);
/** The same picture round the tower, fine enough to fly into: x, y, width, height of this piece */
export const NAH = [HUETTE.x - 250, HUETTE.y - 150, 580, 420];
export const turmUmgebung = (ctx) => ctx.drawImage(art('s1 clearing near', NAH[2], NAH[3], (c) => { c.translate(-NAH[0], -NAH[1]); lichtungMalen(c); }, 3.6), ...NAH);
const lichtungMalen = (c) => {
  const K = OBEN;
  const mitte = K.p(RING.x, 0, RING.z);
  c.drawImage(plate(W + 200, H + 200, (x, y) => clamp(0.22 + 0.3 * Math.exp(-((Math.hypot(x - 200, y - 150) / 900) ** 2)) + 0.14 * Math.sin(x / 90 + Math.sin(y / 60) * 2) * Math.sin(y / 70)), [[0, '#06142a'], [0.5, '#12364a'], [1, '#3b7480']], { grain: 0.4, seed: 71 }), -100, -100);
  const kreis = (r, n = 90) => Array.from({ length: n }, (_, i) => { const w = (i / n) * 2 * Math.PI; return K.p(RING.x + Math.cos(w) * r, 0, RING.z + Math.sin(w) * r).slice(0, 2); });
  // the light that gets out through the gap
  const strahl = (w, r) => K.p(RING.x + Math.cos(w) * r, 0, RING.z + Math.sin(w) * r).slice(0, 2);
  const g = RING.luecke;
  for (const [weit, a] of [[0.2, 0.28], [0.11, 0.5], [0.06, 0.7]]) blende(c, a, (q) => form(q, [strahl(g - 0.045, RING.r - 1), strahl(g + 0.045, RING.r - 1), strahl(g + weit, 47), strahl(g - weit, 47)], '#e9a95c', sh(...strahl(g, 46), ...strahl(g, 25), '#12364a', 0.95)));
  // wild wood all round
  const r = prng(72);
  const baeume = [];
  for (let i = 0; i < 420; i += 1) { const [X, Z] = [(r() - 0.5) * 100, 8 + r() * 82]; const d = Math.hypot(X - RING.x, Z - RING.z); const w = Math.atan2(Z - RING.z, X - RING.x); if (d < RING.r + 3.2) continue; const ab = Math.abs(Math.atan2(Math.sin(w - g), Math.cos(w - g))); if (ab < 0.16 && d < 46) continue; baeume.push([X, Z, 1.6 + r() * 2.4, i, ab < 0.3 && d < 44]); }
  baeume.sort((a, b) => b[1] - a[1]);
  const male = (list) => list.forEach(([X, Z, gr, i, warm]) => { const [x, y, k] = K.p(X, 0, Z); const [tx, ty] = K.p(X, 4 + gr, Z); const R = gr * k; if (Math.hypot(X - RING.x, Z - RING.z) > RING.r + 7) blende(c, 0.5, (q) => form(q, (z) => z.ellipse(x + R * 0.9, y + R * 0.4, R * 1.2, R * 0.6, 0.3, 0, 7), '#040d1e')); strichweg(c, [[x, y], [tx, ty]], 5, '#0a1a2c'); laub(c, tx, ty, R, i % 3 ? '#123a48' : '#1a4650', warm ? '#c98f5c' : '#7fb6bc', '#050f22', 900 + i); });
  male(baeume.filter(([, Z]) => Z > RING.z));
  // the lawn of paradise: mown in circles, every tree has its twin
  form(c, kreis(RING.r - 0.3), '#8fc49a', orb(mitte[0], mitte[1], 620, '#fff3c4', 0.95, 1.2));
  for (let i = 0; i < 7; i += 1) form(c, (z) => { const [a, b] = [kreis(18.6 - i * 2.5), kreis(17.4 - i * 2.5).reverse()]; a.forEach(([x, y], n) => (n ? z.lineTo(x, y) : z.moveTo(x, y))); z.closePath(); b.forEach(([x, y], n) => (n ? z.lineTo(x, y) : z.moveTo(x, y))); z.closePath(); }, rgba('#fffbe0', 0.35));
  for (let i = 0; i < 8; i += 1) { const w = (i / 8) * 2 * Math.PI + Math.PI / 8; const m = (d, q) => K.p(RING.x + Math.cos(w) * d - Math.sin(w) * q, 0, RING.z + Math.sin(w) * d + Math.cos(w) * q).slice(0, 2); form(c, [m(4, 0.5), m(18.4, 0.5), m(18.4, -0.5), m(4, -0.5)], '#fdf6e0'); }
  const zahm = [];
  for (const [d, n, gr] of [[15.4, 16, 1.25], [9.4, 8, 1.05]]) for (let i = 0; i < n; i += 1) { const w = (i / n) * 2 * Math.PI; zahm.push([RING.x + Math.cos(w) * d, RING.z + Math.sin(w) * d, gr, i]); }
  zahm.push([RING.x, RING.z, 0, -1]);
  zahm.sort((a, b) => b[1] - a[1]).forEach(([X, Z, gr, i]) => {
    const [x, y, k] = K.p(X, 0, Z);
    if (i < 0) { form(c, (z) => z.ellipse(x, y, 3.3 * k, 2.2 * k, 0, 0, 7), '#ffffff'); for (let s = -2; s <= 2; s += 1) form(c, box(x + s * 1.1 * k - 0.16 * k, y - 3.3 * k, 0.32 * k, 3.6 * k), '#eef0fb'); form(c, (z) => { z.ellipse(x, y - 3.2 * k, 3 * k, 0.9 * k, 0, 0, 7); }, '#d9d4f0'); form(c, (z) => blob(z, [[x - 2.9 * k, y - 3.3 * k, 1], [x - 1.8 * k, y - 5.4 * k], [x, y - 6.3 * k], [x + 1.8 * k, y - 5.4 * k], [x + 2.9 * k, y - 3.3 * k, 1]]), '#f4ecfb', orb(x - k, y - 5.4 * k, 2.6 * k, '#ffffff', 0.9)); halo(c, x, y - 2 * k, 330, '#fff0b8', 0.9); return; }
    const [tx, ty] = K.p(X, 2.6, Z); strichweg(c, [[x, y], [tx, ty]], 5, '#a48ea8'); laub(c, tx, ty, gr * k, i % 2 ? '#a9dccb' : '#f3c1d2', '#ffffff', i % 2 ? '#5fa7a4' : '#c287ac', 0, 1);
  });
  // the fence
  const pfahl = (w) => { const [X, Z] = [RING.x + Math.cos(w) * RING.r, RING.z + Math.sin(w) * RING.r]; const vorn = Math.sin(w) < 0; const [a, o] = [K.p(X, 0, Z), K.p(X, RING.h + 0.5 * Math.sin(w * 37), Z)]; const b = 0.62 * a[2]; const bo = 0.62 * o[2]; form(c, [[a[0] - b, a[1]], [o[0] - bo, o[1] + bo * 0.9], [o[0], o[1] - bo * 0.5], [o[0] + bo, o[1] + bo * 0.9], [a[0] + b, a[1]]], vorn ? '#2a2546' : '#8a6a5c', vorn ? sh(a[0] - b - 2, 0, a[0] + b * 0.2, 0, '#8fb9c8', 0.75) : sh(a[0], a[1] + 4, o[0], o[1], '#ffdf9c', 0.8), sh(a[0] + b + 2, 0, a[0], 0, vorn ? '#0d0e2a' : '#4a3046', 0.8)); };
  const alle = Array.from({ length: RING.n }, (_, i) => -Math.PI + ((i + 0.5) / RING.n) * 2 * Math.PI).filter((w) => Math.abs(w - g) > 0.05).sort((a, b) => Math.sin(b) - Math.sin(a));
  const tw = RING.turm;
  alle.filter((w) => Math.sin(w) > Math.sin(tw)).forEach(pfahl);
  wachturm(c);
  alle.filter((w) => Math.sin(w) <= Math.sin(tw)).forEach(pfahl);
  male(baeume.filter(([, Z]) => Z <= RING.z));
};
export function lichtung(ctx, t, { s = 1, x = 0, y = 0 } = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.drawImage(lichtungBild(), -100, -100, W + 200, H + 200);
  const g = OBEN.p(Math.cos(RING.luecke) * RING.r, 1.5, RING.z + Math.sin(RING.luecke) * RING.r);
  halo(ctx, g[0], g[1], 150 + 10 * Math.sin(t * 2), '#ffc878', 0.75);
  // you, at the edge of the light, looking in
  const [px, py, k] = OBEN.p(Math.cos(RING.luecke - 0.03) * 29, 0, RING.z + Math.sin(RING.luecke - 0.03) * 29);
  const h = 2.7 * k;
  blende(ctx, 0.6, (c) => form(c, [[px - 6, py], [px + 6, py], [px + 74, py + 66], [px + 46, py + 74]], '#0a1626'));
  du(ctx, px, py, h, { t, back: 1, l: 1, r: 0.4, turn: -0.4, shade: 0.7 });
  for (let i = 0; i < 34; i += 1) { const w = i * 2.4 + t * (0.12 + 0.02 * (i % 4)); const d = 4 + ((i * 3.7) % 14); const [x, y, k] = OBEN.p(Math.cos(w) * d, 3 + 2.4 * Math.sin(t * 0.9 + i), RING.z + Math.sin(w) * d); form(ctx, circlePts(x, y, 0.13 * k, 12), rgba('#fffdf0', 0.6 + 0.3 * Math.sin(t * 2 + i * 1.7))); }
  // fog in the wood
  for (let i = 0; i < 4; i += 1) halo(ctx, ((i * 620 + t * 22) % 2500) - 250, [120, 930, 60, 860][i], 420, '#8fb9d8', 0.16, { flat: 0.3, grain: 0 });
  ctx.restore();
}

// ── 1.14, 1.15: on the tower ──
const WACHE = dress(['#3f3566', '#ffdca0', '#171232'], 'light', { hair: '#7a4a2c' });
const turmHimmel = () => memo('s1 tower sky', () => plate(W + 400, H, (x, y) => clamp(0.1 + 0.5 * Math.exp(-(((x - 1650) / 620) ** 2) - (((y - 260) / 420) ** 2)) + 0.5 * lin(600, 1080, y) * Math.exp(-(((x - 420) / 900) ** 2))), [[0, '#071427'], [0.35, '#15405a'], [0.62, '#5a7f92'], [0.85, '#d8c39a'], [1, '#ffe2a4']], { grain: 0.32, seed: 81 }));
const schluessel = (c, x, y, k, rot, i) => scaled(c, x, y, k, (q) => {
  const farbe = ['#b98236', '#8f7a5a', '#c99a4a'][i % 3];
  form(q, (z) => { z.arc(0, 62, 56, 0, 7); z.moveTo(28, 62); z.arc(0, 62, 28, 0, 7, true); }, farbe, sh(66, 0, -10, 0, '#ffe9b0', 0.85), sh(-60, 90, 6, 60, '#3a2030', 0.8));
  form(q, box(-13, 112, 26, 270), farbe, sh(15, 0, -4, 0, '#ffe9b0', 0.85), sh(-15, 0, 2, 0, '#3a2030', 0.8));
  for (const [y0, w] of [[300, 62], [336, 44], [i % 2 ? 266 : 366, 52]]) form(q, box(10, y0, w, 20), farbe, sh(12 + w, 0, 14, 0, '#ffe9b0', 0.7));
}, rot);
const holzbrett = (c, x, y, w, h, licht = 0.7) => { form(c, box(x, y, w, h), '#4a3040', sh(0, y - 8, 0, y + h * 0.5, '#e0b07c', licht), sh(0, y + h + 8, 0, y + h * 0.4, '#120d24', 0.85)); };
/** hebt 0..1 he pulls at the keys, kippt 0..1 he goes over backwards, schnarch = phase of the snore, feder 0..1 = a feather leaves the nest */
export function turm(ctx, t, { hebt = 0, kippt = 0, schnarch = 0, cam = { x: 0, y: 0, z: 1 } } = {}) {
  ctx.drawImage(turmHimmel(), -200 - cam.x * 0.25, 0);
  const mx = 1690 - cam.x * 0.3;
  form(ctx, circlePts(mx, 200, 92), '#eef2e4', orb(mx - 24, 170, 90, '#ffffff', 0.9), orb(mx + 50, 260, 90, '#9db4c0', 0.7)); halo(ctx, mx, 200, 340, '#cfe4ea', 0.45);
  // far below, the ring of posts and what glows in it
  ctx.save(); ctx.translate(-cam.x * 0.5, 0);
  halo(ctx, 560, 1010, 760, '#ffdf9c', 0.75, { flat: 0.4 });
  for (let i = 0; i < 46; i += 1) { const w = Math.PI * (1.04 + 0.92 * (i / 45)); const [x, y] = [640 + 1280 * Math.cos(w), 1010 + 300 * Math.sin(w)]; const h = 74 + 34 * (1 + Math.sin(w)); form(ctx, [[x - 15, y + 60], [x - 15, y - h * 0.5], [x, y - h * 0.5 - 18], [x + 15, y - h * 0.5], [x + 15, y + 60]], '#3a3050', sh(x, y + 60, x, y - h * 0.5, '#ffcf8a', 0.7)); }
  ctx.restore();
  ctx.save(); ctx.translate(W / 2, H / 2); ctx.scale(cam.z, cam.z); ctx.translate(-W / 2 - cam.x, -H / 2 - cam.y);
  // roof beam, posts, floor
  for (const x of [-60, 1010, 2010]) { form(ctx, box(x, -200, 62, 1100), '#33223a', sh(x + 66, 0, x + 10, 0, '#8fb4c4', 0.7), sh(x - 6, 0, x + 26, 0, '#c98f5c', 0.35)); }
  holzbrett(ctx, -400, -60, 3000, 118, 0.25);
  for (let i = 0; i < 30; i += 1) strichweg(ctx, [[-300 + i * 90, -40 + (i % 3) * 30], [-240 + i * 90, -36 + (i % 3) * 30]], 3, '#120d24', 0.6);
  for (const y of [556, 660]) holzbrett(ctx, -400, y, 3000, 30, 0.6); // the rail
  form(ctx, box(-400, 846, 3000, 60), '#6a4a4a', sh(0, 840, 0, 890, '#f0c890', 0.7)); for (let i = 0; i < 26; i += 1) form(ctx, box(-400 + i * 118, 846, 4, 60), '#241830');
  form(ctx, box(-400, 904, 3000, 226), '#1a1230', sh(0, 900, 0, 960, '#5a3c4c', 0.8));
  // the bunch: a ring as big as a cartwheel, on a rope from the beam
  const pendel = 0.035 * Math.sin(schnarch * 2 * Math.PI) + 0.05 * Math.sin(t * 5) * hebt * (1 - kippt) + 0.14 * kippt * Math.exp(-2.2 * kippt) * Math.sin(kippt * 9);
  const heb = -26 * s2(hebt) * (1 - s2(lin(0, 0.18, kippt)));
  const ort = [470, 50];
  ctx.save(); ctx.translate(...ort); ctx.rotate(pendel); ctx.translate(-ort[0], -ort[1] + heb);
  strichweg(ctx, [[470, -10 - heb], [470, 176]], 13, '#a8845c'); strichweg(ctx, [[468, -10 - heb], [468, 176]], 4, '#f0d8a4', 0.8);
  for (let i = 0; i < 6; i += 1) schluessel(ctx, 470 + (i - 2.5) * 46, 372 - Math.abs(i - 2.5) * 13, 1.02 - (i % 2) * 0.08, (2.5 - i) * 0.17 + 0.03 * Math.sin(schnarch * 6.28 + i), i);
  ctx.beginPath(); ctx.arc(470, 284, 116, 0, 7); ctx.lineWidth = 25; ctx.strokeStyle = '#4a2f38'; ctx.stroke(); ctx.lineWidth = 17; ctx.strokeStyle = '#a8763c'; ctx.stroke(); ctx.beginPath(); ctx.arc(470, 284, 119, -1.2, 1.0); ctx.lineWidth = 6; ctx.strokeStyle = '#ffe4a8'; ctx.stroke();
  ctx.restore();
  // the little man who is supposed to carry it
  const klein = { look: WHO.father.look, hair: 'curl' };
  const [kx, ky, kh] = [716, 850, 300];
  const um = kippt <= 0 ? 0 : Math.min(1, lin(0, 0.62, kippt) ** 2.1);
  const prall = kippt > 0.62 ? 0.07 * Math.abs(Math.sin((kippt - 0.62) * 11)) * (1 - lin(0.62, 1, kippt)) : 0;
  blende(ctx, 0.6, (c) => form(c, (q) => q.ellipse(kx + 40 + 90 * um, ky + 14, 60 + 90 * um, 11, 0, 0, 7), '#160e28'));
  scaled(ctx, kx + 30 * um, ky + 2 - 10 * um, 1, (c) => personS(c, 0, 0, kh, { t, ...klein, flip: true, arms: 'pull', lean: 0.5 * hebt, nod: 0.4 * hebt, l: 0.9, r: 0.5, shade: 0.6, dip: 20 * hebt }), 1.5 * (um - prall));
  // the guard sleeps standing up
  const [wx, wy, wh] = [1470, 852, 560];
  const atem = Math.sin(schnarch * 2 * Math.PI);
  const speer = 1296 + atem * 3;
  blende(ctx, 0.6, (c) => form(c, [[wx - 50, wy], [wx + 60, wy], [wx - 330, wy + 40], [wx - 440, wy + 34]], '#160e28'));
  form(ctx, [[speer - 9, 862], [speer - 7, 206], [speer + 7, 206], [speer + 9, 862]], '#8a5a34', sh(speer + 12, 0, speer - 4, 0, '#ffe0a8', 0.8));
  ctx.save(); ctx.translate(0, 104);
  form(ctx, [[speer - 25, 108], [speer, 8], [speer + 25, 108], [speer, 126]], '#8e9cb8', sh(speer + 28, 0, speer, 0, '#f4fbff', 0.9), sh(speer - 28, 0, speer, 0, '#33405e', 0.7));
  // the bird has moved in
  const r = prng(83);
  form(ctx, (q) => blob(q, [[speer - 78, 60], [speer - 40, 46], [speer + 40, 46], [speer + 78, 60], [speer + 52, 116], [speer, 132], [speer - 52, 116]]), '#7a5232', sh(speer + 80, 0, speer - 10, 0, '#e8b878', 0.7), sh(0, 140, 0, 70, '#2a1828', 0.8));
  for (let i = 0; i < 34; i += 1) { const [x, y] = [speer + (r() - 0.5) * 140, 62 + r() * 54]; const w = (r() - 0.5) * 1.3; strichweg(ctx, [[x - 26 * Math.cos(w), y - 26 * Math.sin(w)], [x + 26 * Math.cos(w), y + 26 * Math.sin(w)]], 3.4, ['#c99a62', '#4a2f2a', '#e8c48c'][i % 3], 0.9); }
  form(ctx, (q) => blob(q, [[speer - 42, 50], [speer - 34, 14 - atem * 2], [speer + 6, 4 - atem * 3], [speer + 44, 30], [speer + 74, 26], [speer + 44, 54]]), '#5b7f9e', sh(speer + 60, 0, speer - 6, 10, '#dff2f6', 0.8)); form(ctx, circlePts(speer - 30, 4 - atem * 3, 23, 26), '#5b7f9e', orb(speer - 22, -8 - atem * 3, 22, '#dff2f6', 0.8)); form(ctx, [[speer - 52, 2 - atem * 3], [speer - 72, 10 - atem * 3], [speer - 50, 14 - atem * 3]], '#f0b45c'); strichweg(ctx, spline([[speer - 42, 3 - atem * 3], [speer - 37, 8 - atem * 3], [speer - 31, 4 - atem * 3]], 8), 3, '#16203c');
  ctx.restore();
  scaled(ctx, wx - 6 + atem * 2, wy, 1, (c) => {
    personS(c, 0, 0, wh, { t, look: WACHE, hair: 'short', flip: true, arms: 'pull', nod: 1, turn: 0.85, lean: 0.5, dip: 6 + 6 * atem, l: 0.5, r: 0.9, shade: 0.7 });
  }, -0.17 + atem * 0.007);
  // zzz is written by nobody: his breath does it
  for (let i = 0; i < 3; i += 1) { const u = (schnarch * 0.5 + i / 3) % 1; const g = 9 + 17 * u; blende(ctx, 0.55 * Math.sin(Math.PI * u), (c) => { c.beginPath(); c.arc(wx - 170 - 60 * u - 26 * Math.sin(u * 5), 330 - 190 * u, g, 0, 7); c.lineWidth = 4; c.strokeStyle = '#dff2f6'; c.stroke(); }); }
  ctx.restore();
}
export const feder = (ctx, x, y, k, rot, a = 1) => blende(ctx, a, (q) => scaled(q, x, y, k, (c) => { form(c, (z) => blob(z, [[0, -100, 1], [26, -40], [22, 30], [0, 84, 1], [-20, 24], [-22, -44]]), '#7fa4bc', sh(30, 0, -6, 0, '#eefaff', 0.9), sh(-26, 0, 4, 0, '#2f4a6a', 0.7)); strichweg(c, spline([[0, -92], [3, 0], [0, 124]], 10), 4, '#f4fbff'); for (const y0 of [-30, 14, 44]) strichweg(c, [[3, y0], [24, y0 - 16]], 3, '#2f4a6a', 0.7); }, rot));

export const RINGBILD = (() => { const [a, b, l] = [OBEN.p(0, 0, RING.z + RING.r), OBEN.p(0, 0, RING.z - RING.r), [0, 1, 2, 3, 4].map((i) => OBEN.p(RING.r * Math.cos(-0.1 * i), 0, RING.z + RING.r * Math.sin(-0.1 * i))[0])]; return { x: 960, y: (a[1] + b[1]) / 2, rx: Math.max(...l) - 960, ry: (b[1] - a[1]) / 2 }; })();
/** A flat ring between circle, letter and fence: outer half axes a, b, thickness d, ecke 0 = ellipse, 1 = a letter with straight sides */
export const ringpfad = (x, y, a, b, d, ecke = 0) => (q) => {
  const lauf = (A, B0, um) => { for (let i = 0; i <= 72; i += 1) { const w = um * (i / 72) * 2 * Math.PI; const gerade = Math.max(0, B0 - A) * ecke; const ey = Math.sin(w) * (B0 - gerade) + Math.sign(Math.sin(w)) * gerade * Math.min(1, Math.abs(Math.sin(w)) * 3); const [px, py] = [x + Math.cos(w) * A, y + ey]; if (i) q.lineTo(px, py); else q.moveTo(px, py); } q.closePath(); };
  lauf(a, b, 1); lauf(Math.max(1, a - d), Math.max(1, b - d), -1);
};

// ── 1.16: the gap, seen from straight above ──
const ZAUN = { c: [-1180, -545], r: 2180, w: 0.5236, halb: 0.0619, schritt: 0.0477, b: 50, hoch: 0.2, auge: [1010, 560] }; // part of the same great ring, its middle lies far to the left
const AXT = [Math.cos(ZAUN.w), Math.sin(ZAUN.w)]; // the way out
const LOCHZAUN = [ZAUN.c[0] + ZAUN.r * AXT[0], ZAUN.c[1] + ZAUN.r * AXT[1]];
const amZaun = (w, r = ZAUN.r) => [ZAUN.c[0] + r * Math.cos(w), ZAUN.c[1] + r * Math.sin(w)];
const hinaus = (d, q = 0) => [LOCHZAUN[0] + AXT[0] * d - AXT[1] * q, LOCHZAUN[1] + AXT[1] * d + AXT[0] * q]; // d px out through the gap, q to the side
const ZAUNPFAHL = Array.from({ length: 18 }, (_, i) => ZAUN.w + (i % 2 ? 1 : -1) * (ZAUN.halb + Math.floor(i / 2) * ZAUN.schritt));
const zaunkamera = (nah) => { const v = [ZAUN.auge[0] + 70 * nah, ZAUN.auge[1] - 20 * nah]; return { v, oben: ([x, y], h = ZAUN.hoch) => [v[0] + (x - v[0]) * (1 + h), v[1] + (y - v[1]) * (1 + h)], z: 1 + 0.05 * nah }; };
/** The round top of the post beside the gap: [x, y, radius] on the screen */
export const lueckenPfahl = (nah = 0) => { const K = zaunkamera(nah); const [x, y] = K.oben(amZaun(ZAUNPFAHL[0])); return [960 + (x - 960) * K.z, 540 + (y - 540) * K.z, ZAUN.b * (1 + ZAUN.hoch) * K.z]; };
const sohle = { // one print in metres: u forwards, v sideways
  barfuss: [[[-0.13, 0.03], [-0.1, 0.045], [0, 0.03], [0.08, 0.055], [0.11, 0.0], [0.07, -0.045], [0, -0.035], [-0.1, -0.04]], [[0.145, 0.045, 0.021], [0.15, 0.012, 0.016], [0.142, -0.012, 0.014], [0.13, -0.032, 0.013], [0.112, -0.05, 0.011]], []],
  sandale: [[[-0.15, 0.0], [-0.13, 0.045], [0, 0.04], [0.1, 0.056], [0.16, 0.0], [0.1, -0.05], [0, -0.035], [-0.13, -0.042]], [], [[[0.02, 0.05], [0.1, 0]], [[0.02, -0.05], [0.1, 0]], [[-0.06, 0.045], [-0.06, -0.045]]]],
  holzschuh: [[[-0.15, 0.0], [-0.13, 0.055], [0, 0.058], [0.1, 0.055], [0.19, 0.0], [0.1, -0.055], [0, -0.058], [-0.13, -0.055]], [], [[[-0.05, 0.055], [-0.05, -0.055]], [[-0.03, 0.055], [-0.03, -0.055]]]],
  stiefel: [[[-0.045, 0.05], [0.1, 0.062], [0.17, 0.0], [0.1, -0.055], [-0.045, -0.045]], [[-0.11, 0, 0.05], ...[[0.0, 0.025], [0.0, -0.022], [0.05, 0.03], [0.05, 0], [0.05, -0.028], [0.1, 0.022], [0.1, -0.02]].map(([a, b]) => [a, b, -0.009])], []],
  turnschuh: [[[-0.15, 0.0], [-0.13, 0.046], [0, 0.036], [0.09, 0.056], [0.16, 0.0], [0.09, -0.05], [0, -0.032], [-0.13, -0.044]], [], [-0.11, -0.07, -0.03, 0.02, 0.06, 0.1].map((u) => [[u, 0.045], [u + 0.018, 0.015], [u, -0.012], [u + 0.018, -0.042]])],
};
/** One print, 200 × 200, toes up. The light comes from behind the heel, so the far edge catches it */
const tritt = (art0) => art(`s1 print ${art0}`, 200, 200, (c) => {
  const [aus, punkte, linien] = sohle[art0];
  const p = ([u, v]) => [100 + v * 400, 100 - u * 400];
  const kreis = ([u, v, r]) => Array.from({ length: 10 }, (_, i) => [u + Math.abs(r) * Math.cos(i * 0.628), v + Math.abs(r) * Math.sin(i * 0.628)]);
  const alles = [aus, ...punkte.filter((k) => k[2] > 0).map(kreis)];
  for (const l of alles) form(c, (q) => blob(q, l.map(p).map(([x, y]) => [x, y - 7])), '#ffe2a0');
  for (const l of alles) form(c, (q) => blob(q, l.map(p)), '#20253e', sh(0, 30, 0, 130, '#5a4a52', 0.8));
  for (const k of punkte) if (k[2] < 0) form(c, (q) => blob(q, kreis(k).map(p)), '#c9a86a');
  for (const l of linien) strichweg(c, l.map(p), 6, '#c9a86a', 0.9);
}, 1.2);
const SPUREN = [['barfuss', -26], ['sandale', -12], ['holzschuh', 13], ['stiefel', 27], ['turnschuh', 1]]; // whose, and by how many degrees it bends away from the straight way out
const TRITTE = SPUREN.map(([, grad], n) => Array.from({ length: 7 }, (_, i) => { const d = [250, 196, 232, 176, 60][n] + i * 116; const w = (grad * Math.PI) / 180; const q = Math.tan(w) * d + (i % 2 ? 1 : -1) * 25; return [...hinaus(d, q), ZAUN.w + w + Math.PI / 2]; }));
const zaunBoden = () => art('s1 gap ground', W + 700, H + 600, (c) => {
  c.translate(350, 300);
  c.drawImage(plate(W + 700, H + 600, (x0, y0) => { const [x, y] = [x0 - 350, y0 - 300]; const d = Math.hypot(x - ZAUN.c[0], y - ZAUN.c[1]) - ZAUN.r; return clamp(0.06 + 0.42 * s2(lin(120, 760, d)) + 0.1 * Math.sin(x / 70 + Math.sin(y / 48) * 2) * Math.sin(y / 61 + x / 210)); }, [[0, '#06101f'], [0.3, '#0f2c42'], [0.6, '#2c5a6c'], [1, '#86b0b4']], { grain: 0.42, seed: 191 }), -350, -300);
  // the light that gets out
  for (const [weit, a] of [[0.62, 0.22], [0.5, 0.35], [0.4, 0.5], [0.31, 0.6]]) blende(c, a, (q) => form(q, [hinaus(-30, -78), hinaus(-30, 78), hinaus(1700, 78 + 1700 * Math.tan(weit)), hinaus(1700, -78 - 1700 * Math.tan(weit))], '#f2b765', sh(...hinaus(1450), ...hinaus(220), '#15324a', 0.96), sh(...hinaus(-40), ...hinaus(330), '#fff0b8', 0.85)));
  // nobody has ever mown here
  const r = prng(192);
  const wild = [];
  for (let i = 0; i < 520; i += 1) { const [x, y] = [-330 + r() * (W + 660), -280 + r() * (H + 560)]; const [ex, ey] = [x - LOCHZAUN[0], y - LOCHZAUN[1]]; const d = ex * AXT[0] + ey * AXT[1]; const q = Math.abs(-ex * AXT[1] + ey * AXT[0]); const aus = Math.hypot(x - ZAUN.c[0], y - ZAUN.c[1]) - ZAUN.r; if (aus < 70 || q < 130 + d * 0.62) continue; wild.push([x, y, 26 + r() * 74 * lin(60, 420, aus), i]); }
  for (const [x, y, g, i] of wild) { blende(c, 0.5, (q) => form(q, circlePts(x + g * 0.5, y + g * 0.45, g * 1.05, 26), '#030a18')); laub(c, x, y, g, ['#0f3344', '#174552', '#0c2a40'][i % 3], ['#5f9aa6', '#86bcc0', '#4f86a4'][i % 3], '#040e20', 1400 + i); if (g > 60) laub(c, x - g * 0.2, y - g * 0.24, g * 0.55, '#1d5260', '#a9d6d2', '#0a2236', 2400 + i); }
  for (let i = 0; i < 150; i += 1) { const d = 90 + r() * 1300; const q = (r() - 0.5) * 2 * (100 + d * 0.55); const [x, y] = hinaus(d, q); const g = 3 + r() * 9; form(c, circlePts(x, y, g, 12), '#6a5348', sh(x - g, y - g * 0.6, x + g * 0.4, y + 2, '#ffe6a6', 0.9), sh(x + g, y + g, x, y, '#1c1c34', 0.8)); }
  // the lawn of paradise: mown in arcs, every tree has its twin
  const bogen0 = (rad, von = 0.02, bis = 1.06, n = 80) => Array.from({ length: n }, (_, i) => amZaun(mix(von, bis, i / (n - 1)), rad));
  form(c, [...bogen0(ZAUN.r - 20), [-360, 1400], [-360, -320]], '#93c897', orb(...hinaus(-190), 760, '#fff3c0', 0.95), sh(-360, 0, 420, 300, '#4f9088', 0.7));
  for (let i = 0; i < 9; i += 1) form(c, [...bogen0(ZAUN.r - 60 - i * 116), ...bogen0(ZAUN.r - 118 - i * 116).reverse()], rgba('#fffbe0', 0.34));
  form(c, [hinaus(-20, -52), hinaus(-20, 52), hinaus(-1100, 52), hinaus(-1100, -52)], '#fdf4dc', sh(...hinaus(-20), ...hinaus(-420), '#ffffff', 0.8));
  for (const [rad, abstand, gr] of [[214, 0.105, 84], [496, 0.12, 70]]) for (let i = -4; i <= 4; i += 1) { const w = ZAUN.w + (i + 0.5) * abstand; const [x, y] = amZaun(w, ZAUN.r - rad); blende(c, 0.42, (q) => form(q, (z) => z.ellipse(x - gr * 0.5, y + gr * 0.36, gr * 1.12, gr * 0.98, 0.5, 0, 7), '#1f5a5c')); laub(c, x, y, gr, i % 2 ? '#a9dccb' : '#f3c1d2', '#ffffff', i % 2 ? '#4f9a9a' : '#b9779f', 0, 1); }
}, 1);
const pfahlkopf = (i) => art(`s1 post top ${i}`, 160, 160, (c) => { // sawn off, one ring for every year
  const r = prng(210 + i);
  form(c, circlePts(80, 80, 72, 60), '#a87850', orb(44, 60, 96, '#ffe0a0', 0.95), orbIn(80, 80, 72, '#43263a', 0.65, 5));
  for (let n = 0; n < 7; n += 1) { const g = 10 + n * 8.6; const dreh = r() * 6; strichweg(c, Array.from({ length: 33 }, (_, k) => { const w = (k / 32) * 2 * Math.PI; const q = g * (1 + 0.05 * Math.sin(w * 3 + dreh + n)); return [82 + Math.cos(w) * q, 81 + Math.sin(w) * q]; }), n % 3 === 1 ? 3.4 : 2, '#6b3f34', 0.55); }
  const w = r() * 6; strichweg(c, [[80 + 8 * Math.cos(w), 80 + 8 * Math.sin(w)], [80 + 66 * Math.cos(w + 0.12), 80 + 66 * Math.sin(w + 0.12)]], 3, '#3a2030', 0.7);
}, 1.3);
const LAEUFER = { coat: ['#5a4a80', '#ffe2a4', '#221a42'], hair: '#1d1026', skin: '#8a5a3c' };
/** Somebody from straight above, 100 px = half a metre, walks upwards */
const vonOben = (c, ph) => {
  const w = 2 * Math.PI * ph;
  for (const d of [-1, 1]) { const v = d * Math.sin(w) * 46; form(c, (q) => q.ellipse(d * 21, -v - 6, 15, 31, 0, 0, 7), '#1a1430', sh(0, -v + 26, 0, -v - 12, '#ffdf9c', 0.6)); }
  for (const d of [-1, 1]) { const v = -d * Math.sin(w) * 40; form(c, limb([[d * 50, 2], [d * 64, -v * 0.5], [d * 58, -v]], [19, 17, 13]), LAEUFER.coat[0], sh(0, 34, 0, -20, LAEUFER.coat[1], 0.75)); form(c, circlePts(d * 57, -v - 9, 11, 16), LAEUFER.skin); }
  form(c, (q) => blob(q, [[-60, 4], [-44, -27], [0, -35], [44, -27], [60, 4], [42, 34], [0, 42], [-42, 34]]), LAEUFER.coat[0], sh(0, 46, 0, -14, LAEUFER.coat[1], 0.95), sh(0, -40, 0, 4, LAEUFER.coat[2], 0.8));
  form(c, circlePts(0, -10, 28, 30), LAEUFER.hair, orb(0, 14, 24, '#e8b070', 0.7));
};
const laeuferSchatten = (n) => art(`s1 long walker ${n}`, 300, 620, (c) => personF(c, 150, 600, 560, { back: 1, ph: n / 12, amp: 1, look: flatLook('#0a1024'), hair: 'curl' }), 0.7);
/** schritt(i) 0..1: how much of trail i is there. wer 0..1: somebody comes out. nah 0..1 = the camera sinks */
export function luecke(ctx, t, { schritt = () => 1, wer = 0, nah = 0 } = {}) {
  const K = zaunkamera(nah);
  ctx.save(); ctx.translate(960, 540); ctx.scale(K.z, K.z); ctx.translate(-960, -540);
  ctx.drawImage(zaunBoden(), -350, -300, W + 700, H + 600);
  halo(ctx, ...hinaus(10), 330, '#ffe2a0', 0.55 + 0.04 * Math.sin(t * 2.1));
  // what walked here before
  SPUREN.forEach(([art0], n) => { const u = n === 4 ? (mix(-190, 470, wer) - 96) / 116 : schritt(n) * 7.6; TRITTE[n].forEach(([x, y, w], i) => { const a = lin(0, 0.7, u - i); if (a > 0) blende(ctx, a, (c) => { c.translate(x, y); c.rotate(w); const g = 118 * mix(1.16, 1, a); c.drawImage(tritt(art0), -g / 2, -g / 2, g, g); }); }); });
  if (wer > 0) { // and now this one
    const d = mix(-190, 470, wer);
    const [x, y] = hinaus(d, 5 * Math.sin(d / 40));
    const ph = (((d / 236) % 1) + 1) % 1;
    blende(ctx, 0.62 * s2(lin(-40, 60, d)), (c) => { c.translate(x, y); c.rotate(ZAUN.w + Math.PI / 2); c.drawImage(laeuferSchatten(Math.floor(ph * 12) % 12), -104, -416, 208, 430); });
    scaled(ctx, x, y, 1.02, (c) => vonOben(c, ph), ZAUN.w + Math.PI / 2);
  }
  // the posts, high as houses, seen on their heads
  const reihe = ZAUNPFAHL.map((w, i) => ({ p: amZaun(w), i })).sort((a, b) => Math.hypot(b.p[0] - K.v[0], b.p[1] - K.v[1]) - Math.hypot(a.p[0] - K.v[0], a.p[1] - K.v[1]));
  for (const { p, i } of reihe) {
    const o = K.oben(p); const [b, bo] = [ZAUN.b, ZAUN.b * (1 + ZAUN.hoch)];
    const w = Math.atan2(o[1] - p[1], o[0] - p[0]); const [nx, ny] = [-Math.sin(w), Math.cos(w)];
    const zum = [LOCHZAUN[0] - p[0], LOCHZAUN[1] - p[1]].map((v) => v / Math.hypot(LOCHZAUN[0] - p[0], LOCHZAUN[1] - p[1])); // the side that looks into the gap is lit
    form(ctx, (q) => { q.moveTo(p[0] + nx * b, p[1] + ny * b); q.arc(p[0], p[1], b, w + Math.PI / 2, w - Math.PI / 2, false); q.lineTo(o[0] - nx * bo, o[1] - ny * bo); q.lineTo(o[0] + nx * bo, o[1] + ny * bo); q.closePath(); }, '#241d3a', sh(p[0] - nx * b, p[1] - ny * b, p[0] + nx * b * 0.2, p[1] + ny * b * 0.2, '#5f86a8', 0.55), sh(p[0] + nx * b, p[1] + ny * b, p[0], p[1], '#0a0b1e', 0.85), i < 2 && sh(p[0] + zum[0] * b, p[1] + zum[1] * b, p[0], p[1], '#ffd08a', 0.95));
    ctx.drawImage(pfahlkopf(i % 4), o[0] - bo * 1.11, o[1] - bo * 1.11, bo * 2.22, bo * 2.22);
  }
  for (let i = 0; i < 4; i += 1) halo(ctx, 900 + ((i * 420 + t * 26) % 1300), [90, 880, 1010, 300][i], 330, '#9fc8dc', 0.13, { flat: 0.45, grain: 0 });
  ctx.restore();
}

// ── 1.17: the one that does not sleep ──
export const AUGE = { x: 960, y: 262, r: 148 };
export const REIHE17 = { b: 150, x: (i) => -40 + 150 * i, y: 800 };
const nacht17 = () => memo('s1 watch sky', () => plate(W + 200, H, (x, y) => clamp(0.06 + 0.3 * (y / H) + 0.55 * Math.exp(-(((x - 1060) / 560) ** 2) - (((y - 290) / 420) ** 2))), [[0, '#050c1f'], [0.35, '#0d2a4a'], [0.7, '#1f6a86'], [1, '#7fdcec']], { grain: 0.32, seed: 101 }));
export const auge = (ctx, x, y, r, { k = 1, licht = 1 } = {}) => {
  halo(ctx, x, y, r * 2.7, P.c1, 0.55 * licht); halo(ctx, x, y, r * 1.5, '#dffaff', 0.35 * licht);
  ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.lineWidth = 34 * k; ctx.strokeStyle = '#1d8fb0'; ctx.stroke(); ctx.lineWidth = 25 * k; ctx.strokeStyle = '#7fe9ff'; ctx.stroke(); ctx.lineWidth = 9 * k; ctx.strokeStyle = '#f2feff'; ctx.stroke(); ctx.restore();
};
/** The ring with the dark in it, any size. dicht 0..1 = how dark it is inside */
export const augeVoll = (ctx, x, y, r, { dicht = 1, licht = 1, a = 1 } = {}) => blende(ctx, a, () => {
  const g = r / AUGE.r;
  if (dicht > 0) blende(ctx, dicht, (c) => { form(c, circlePts(x, y, r - 4 * g), '#071a30', orb(x, y + 60 * g, 150 * g, '#17506a', 0.9)); });
  auge(ctx, x, y, r, { k: Math.max(0.42, g), licht });
  blende(ctx, 0.5 * dicht, (c) => form(c, (q) => q.ellipse(x - 52 * g, y - 64 * g, 34 * g, 17 * g, -0.7, 0, 7), '#e8fdff'));
});
/** Where its beam points: it turns without a break */
export const strahlWinkel = (t) => -0.32 + 0.34 * (t - 135);
export const strahlKeil = (ctx, x, y, w, a = 1) => {
  const L = 2300; const g = ctx.createRadialGradient(x, y, AUGE.r, x, y, 1500); g.addColorStop(0, rgba('#a8f2ff', 0.34)); g.addColorStop(1, rgba('#a8f2ff', 0));
  for (const [weit, al] of [[0.17, 0.5], [0.1, 0.8]]) { ctx.save(); ctx.globalAlpha *= al * a; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(w - weit) * L, y + Math.sin(w - weit) * L); ctx.lineTo(x + Math.cos(w + weit) * L, y + Math.sin(w + weit) * L); ctx.closePath(); ctx.fillStyle = g; ctx.fill(); ctx.restore(); }
};
const wald17 = () => art('s1 watch wood', W + 200, 420, (c) => { // the wilderness behind the tower, its tops catch the ring's light
  const r = prng(103);
  for (const [n, y0, ton, licht, g0] of [[26, 190, '#0f2b48', '#3f9ab4', 62], [22, 268, '#0a1c36', '#2a7390', 78]]) for (let i = 0; i < n; i += 1) { const x = -20 + (i / (n - 1)) * (W + 240) + (r() - 0.5) * 50; const g = g0 * (0.7 + 0.6 * r()); const y = y0 - 40 * r() - 60 * Math.abs(x / (W + 200) - 0.5); laub(c, x, y, g, ton, licht, '#040a1a', 700 + i + n); form(c, box(x - g * 0.8, y, g * 1.6, 420 - y), ton); }
  form(c, box(0, 300, W + 200, 120), '#081628');
}, 1);
const flattern = (t) => 0.35 + 0.65 * Math.abs(Math.cos(t * 26));
/** auf = how wide the wings are open */
export const motte = (ctx, x, y, auf, k = 1) => scaled(ctx, x, y, k, (c) => {
  for (const d of [-1, 1]) { c.save(); c.scale(d * auf, 1); form(c, (q) => blob(q, [[2, -10, 1], [54, -58], [92, -46], [74, 2], [34, 12]]), '#c9a68c', sh(100, -60, 20, 0, '#fff0d8', 0.9)); form(c, (q) => blob(q, [[2, 0, 1], [58, 10], [54, 46], [22, 40]]), '#a88478', sh(70, 0, 10, 20, '#ffe6d0', 0.7)); form(c, circlePts(60, -30, 9, 16), '#5a3a4a'); c.restore(); }
  form(c, (q) => q.ellipse(0, 6, 8, 30, 0, 0, 7), '#5a3a4a', sh(-10, 0, 4, 0, '#dffaff', 0.6));
  for (const d of [-1, 1]) strichweg(c, spline([[0, -20], [d * 14, -42], [d * 28, -50]], 8), 2.5, '#e8d0b8');
}, 0.5);
const MONDLAUF = 3.36; // nights that go by
/** mond 0..1 = how much of these nights has passed, falter 0..1 flies in, zu 0..1 folds its wings. For the ways in and out: ohneAuge, strahlen(ctx) = other beams, ohnePfaehle, sinkt = px the tower goes down, himmel(ctx) = laid over the sky */
export function waechter(ctx, t, { mond = 0, falter = 0, zu = 0, ohneAuge = 0, ohneFalter = ohneAuge, strahlen = null, ohnePfaehle = 0, sinkt = 0, himmel = null } = {}) {
  ctx.drawImage(nacht17(), -100, 0);
  ctx.drawImage(sterne('watch', 230, 102, 760), 0, 0, W, H);
  { // one moon after another, each night shorter than a breath
    const lauf = MONDLAUF * (1 - (1 - mond) ** 1.7);
    const u = lauf % 1;
    const ort = (v) => { const w = mix(-3.42, 0.28, v); return [960 + 800 * Math.cos(w), 800 + 690 * Math.sin(w)]; };
    const tempo = MONDLAUF * 1.7 * (1 - mond) ** 0.7;
    if (tempo > 0.12) for (const lang of [0.09, 0.06, 0.035]) { const [w, v] = [Math.max(0, u - lang * tempo), u - 0.013]; if (v - w > 0.004) form(ctx, limb(Array.from({ length: 9 }, (_, i) => ort(mix(w, v, i / 8))), Array.from({ length: 9 }, (_, i) => mix(3, 31, i / 8))), rgba('#dfeff0', 0.1)); }
    const [x, y] = ort(u);
    halo(ctx, x, y, 190, '#cfe4ea', 0.45);
    form(ctx, (q) => { q.arc(x, y, 50, 0.5, 0.5 + Math.PI, false); q.arc(x + 17, y - 30, 62, 2.62, 1.0, true); q.closePath(); }, '#f3f4e2', sh(x - 40, y + 40, x + 20, y - 20, '#ffffff', 0.9));
  }
  if (himmel) himmel(ctx);
  const X = 960;
  if (strahlen) strahlen(ctx); else for (const d of [0, 1]) strahlKeil(ctx, X, AUGE.y, strahlWinkel(t) + d * Math.PI);
  ctx.save(); ctx.translate(0, sinkt);
  ctx.drawImage(wald17(), -100, 560, W + 200, 420);
  form(ctx, box(-100, 976, W + 200, 320), '#081628'); // no sky and no moon under the wood
  // legs, bracing, platform, hut
  const bein = (d, w, ton, licht) => form(ctx, [[X + d * 290 - w, 1100], [X + d * 150 - w * 0.7, 600], [X + d * 150 + w * 0.7, 600], [X + d * 290 + w, 1100]], ton, sh(X + d * 220, 500, X + d * 240, 900, licht, 0.7));
  for (const [y0, y1, a, b] of [[640, 800, 160, 205], [800, 990, 205, 260]]) for (const d of [-1, 1]) strichweg(ctx, [[X + d * a, y0], [X - d * b, y1]], 13, d > 0 ? '#1d2a4e' : '#14203e');
  bein(-1, 24, '#1c2548', '#6fd6ea'); bein(1, 24, '#1c2548', '#6fd6ea');
  form(ctx, [[X - 235, 566], [X + 235, 566], [X + 205, 622], [X - 205, 622]], '#2a3560', sh(0, 556, 0, 602, '#a8f2ff', 0.85), sh(0, 626, 0, 596, '#070c22', 0.7));
  form(ctx, box(X - 170, 420, 340, 148), '#0c1330', sh(X, 400, X, 560, '#2f8fa8', 0.45));
  // he sleeps on, sitting against the post
  scaled(ctx, X + 34, 566, 1, (c) => { form(c, (q) => blob(q, [[-62, 2, 1], [-50, -56], [-16, -88], [28, -84], [52, -40], [60, 2, 1]]), '#4a3f7a', sh(-60, -90, 10, -10, '#a8f2ff', 0.7), sh(60, 0, 0, 0, '#171232', 0.8)); const a = 2 * Math.sin(t * 2.1); form(c, circlePts(-30, -100 + a, 27, 28), '#f0c8a8', sh(-60, -120, -20, -90, '#dffaff', 0.6)); form(c, (q) => blob(q, [[-58, -100 + a], [-46, -128 + a], [-14, -132 + a], [0, -104 + a], [-12, -86 + a], [-20, -112 + a]]), '#7a4a2c', sh(-50, -135, -20, -100, '#c8f4ff', 0.6)); form(c, (q) => blob(q, [[-62, 4, 1], [-120, -4], [-150, -26], [-160, -4], [-150, 6, 1]]), '#232c5c', sh(0, -30, 0, 0, '#7fe0f0', 0.5)); });
  strichweg(ctx, [[X + 118, 568], [X + 150, 356]], 7, '#8a6a4a');
  for (const d of [-1, 1]) form(ctx, box(X + d * 164 - 9, 420, 18, 148), '#2a3560', sh(X + d * 164, 400, X + d * 164, 560, '#8fe9f8', 0.7));
  form(ctx, box(X - 215, 516, 430, 12), '#2a3560', sh(0, 508, 0, 524, '#a8f2ff', 0.8));
  form(ctx, [[X - 236, 432], [X - 60, 392], [X + 60, 392], [X + 236, 432]], '#1f2a54', sh(0, 380, 0, 432, '#a8f2ff', 0.9));
  if (!ohneAuge) augeVoll(ctx, X, AUGE.y, AUGE.r);
  // a moth comes to the light and settles
  if (falter > 0 && !ohneFalter) {
    const e = s2(falter);
    const [zx, zy] = [X + AUGE.r * Math.cos(-0.62), AUGE.y + AUGE.r * Math.sin(-0.62)];
    const [x, y] = [mix(1900, zx, e) + 90 * Math.sin(e * 9) * (1 - e), mix(700, zy, e) - 150 * Math.sin(e * 5) * (1 - e)];
    motte(ctx, x, y, mix(flattern(t), 0.16, zu));
  }
  ctx.restore();
  if (!ohnePfaehle) reihe17(ctx, sinkt);
}
export const reihe17 = (ctx, tiefer = 0) => { for (let i = -1; i < 15; i += 1) pfahl17(ctx, REIHE17.x(i), REIHE17.y + tiefer); };
const pfahl17 = (ctx, x, y) => ctx.drawImage(pfahlCyan(), x - 90, y - 40, 180, 340);
const pfahlCyan = () => art('s1 cyan post', 180, 340, (c) => { form(c, [[90 - 68, 340], [90 - 68, 106], [90, 40], [90 + 68, 106], [90 + 68, 340]], '#1b2a56', sh(90, 20, 90, 230, '#9ff0ff', 0.95), sh(90 + 70, 0, 90 + 6, 0, '#0a1030', 0.7), sh(0, 350, 0, 180, '#060a20', 0.8)); strichweg(c, [[90 - 66, 106], [90, 41], [90 + 66, 106]], 6, '#dffbff'); }, 1.3);

// ── 1.18: the fence from inside, a ring of posts as high as a house ──
const INNEN = kamera({ y: 1.4, pitch: 0.3, f: 700 });
const RUND = { z: 3, r: 10, h: 9.5, b: 0.0955, n: 15, luecke: [2, 3, 4] };
const BLASE = { tau: 0.42, unten: -0.42, oben: 1.46 };
/** A place on the wall: a = angle to the right, v 0 = foot … 1 = top of the wall. zu 0 = it stands, 1 = it has closed over us and is the inside of the ball { x, y, r } */
const amRund = (a, v, zu = 0, ball = null) => {
  const [x0, y0, k] = INNEN.p(RUND.r * Math.sin(a), RUND.h * v, RUND.z + RUND.r * Math.cos(a));
  if (zu <= 0) return [x0, y0, k];
  const phi = (a / ((RUND.n + 0.5) * RUND.b)) * (Math.PI / 2);
  const lat = mix(BLASE.unten, BLASE.oben, clamp(v));
  const yy = Math.sin(lat) * Math.cos(BLASE.tau) + Math.cos(lat) * Math.cos(phi) * Math.sin(BLASE.tau);
  return [mix(x0, ball.x + ball.r * Math.cos(lat) * Math.sin(phi), zu), mix(y0, ball.y - ball.r * yy, zu), k];
};
/** The outline of post j as a list of points. From the row under the watchtower (auf = 0) to its place in the ring (1) */
const pfahlUmriss = (j, { hoch = 1, perl = 0, zu = 0, ball = null, auf = 1 } = {}) => {
  const [a, d] = [j * RUND.b, RUND.b * 0.487];
  const n = zu > 0 ? 8 : 1;
  const ort = (s, v) => amRund(a + s * d, v * hoch, zu, ball).slice(0, 2);
  const spitz = Math.min(1, hoch * 3) / hoch; // a post that is only just coming has no tip yet
  const kappe = perl ? [-1, -0.8, -0.5, 0, 0.5, 0.8, 1].map((s) => ort(s, 1 + 0.052 * Math.sqrt(1 - Math.min(1, Math.abs(s)) ** 2) * spitz)) : [ort(-1, 1), ort(-0.5, 1 + 0.04 * spitz), ort(0, 1 + 0.08 * spitz), ort(0, 1 + 0.08 * spitz), ort(0, 1 + 0.08 * spitz), ort(0.5, 1 + 0.04 * spitz), ort(1, 1)];
  const pts = [...Array.from({ length: n }, (_, i) => ort(-1, i / n)), ...kappe, ...Array.from({ length: n }, (_, i) => ort(1, 1 - (i + 1) / n))];
  if (auf >= 1) return pts;
  const x = 1010 + 150 * j;
  const reihe = [...Array.from({ length: n }, () => [x - 68, H + 60]), [x - 68, 866], [x - 34, 833], [x, 800], [x, 800], [x, 800], [x + 34, 833], [x + 68, 866], ...Array.from({ length: n }, () => [x + 68, H + 60])];
  return pts.map((p, i) => [mix(reihe[i][0], p[0], auf), mix(reihe[i][1], p[1], auf)]);
};
const stuetze = (j, o) => { // axis, middle and width of a post, for its light
  const pts = pfahlUmriss(j, o); const m = pts.length;
  const [fu, ob] = [[(pts[0][0] + pts[m - 1][0]) / 2, (pts[0][1] + pts[m - 1][1]) / 2], pts[Math.floor(m / 2)]];
  const l = Math.hypot(ob[0] - fu[0], ob[1] - fu[1]) || 1;
  const [nx, ny] = [-(ob[1] - fu[1]) / l, (ob[0] - fu[0]) / l]; // to the right
  const halb = Math.max(...pts.map(([x, y]) => Math.abs((x - fu[0]) * nx + (y - fu[1]) * ny))) ;
  const [mx, my] = [(fu[0] + ob[0]) / 2, (fu[1] + ob[1]) / 2];
  const quer = (s) => [mx + nx * halb * s, my + ny * halb * s];
  return { pts, fu, ob, quer };
};
const draussen = (pts) => pts.every(([x]) => x < -120) || pts.every(([x]) => x > W + 120);
const holzpfahl = (c, j, o = {}) => {
  const { pts, fu, ob, quer } = stuetze(j, o);
  if (draussen(pts)) return;
  const rand = Math.min(1, Math.abs(j) / 13);
  const auf = stufe(o.auf ?? 1);
  form(c, pts, mixHex('#1b2a56', mixHex('#845a4a', '#33233f', rand), auf),
    sh(...quer(-1.1), ...quer(0.25), mixHex('#f6c890', '#9a6c78', rand), 0.85 * auf), sh(...quer(1.05), ...quer(-0.1), '#170f2a', 0.85),
    sh(0, fu[1] + 30, 0, mix(fu[1], ob[1], 0.42), '#ffd898', 0.6 * auf * (1 - 0.4 * rand)), sh(0, ob[1] - 30, 0, mix(ob[1], fu[1], 0.45), mixHex('#9ff0ff', '#3f5fa0', auf), mix(0.95, 0.7, auf)),
    auf >= 1 && ((q) => { const r = prng(600 + j); const [a, d] = [j * RUND.b, RUND.b * 0.487]; const p = (s, v) => amRund(a + s * d, v * (o.hoch ?? 1)); for (let n = 0; n < 6; n += 1) { const [s, v] = [(r() - 0.5) * 1.5, r() * 0.8]; strichweg(q, spline([p(s, v), p(s + 0.12 * (r() - 0.5), v + 0.08), p(s, v + 0.1 + 0.14 * r())].map((z) => z.slice(0, 2)), 8), 2.4, '#1d1330', 0.55); } const [x, y, k] = p((r() - 0.5) * 0.9, 0.2 + 0.6 * r()); form(q, (z) => z.ellipse(x, y, 0.12 * k, 0.2 * k, 0, 0, 7), '#2c1a34', sh(x - 0.14 * k, 0, x + 0.06 * k, 0, '#e8a878', 0.6)); }));
  if (auf < 1) blende(c, 1 - auf, (q) => strichweg(q, pts.slice(Math.floor(pts.length / 2) - 3, Math.floor(pts.length / 2) + 4), 6, '#dffbff'));
};
const perlpfahl = (c, j, o = {}) => {
  const { pts, fu, ob, quer } = stuetze(j, { ...o, perl: 1 });
  if (draussen(pts)) return;
  const rand = Math.min(1, Math.abs(j) / 13);
  form(c, pts, mixHex('#d3d7ec', '#7c86c0', rand * 0.8), sh(...quer(-1.05), ...quer(-0.05), '#8792c6', 0.8), sh(...quer(1.05), ...quer(0.1), '#6b75b4', 0.9), sh(...quer(-0.1), ...quer(-0.5), '#ffffff', 0.5), sh(0, ob[1] - 20, 0, mix(ob[1], fu[1], 0.6), '#bff2fb', 0.7), sh(0, fu[1] + 20, 0, mix(fu[1], ob[1], 0.45), '#f8d6da', 0.75));
  const [a, d] = [j * RUND.b, RUND.b * 0.487]; const p = (s, v) => amRund(a + s * d, v * (o.hoch ?? 1), o.zu, o.ball).slice(0, 2);
  const n = o.zu > 0 ? 8 : 1; const glanz = (s) => Array.from({ length: n + 1 }, (_, i) => p(s, 0.02 + 0.93 * (i / n)));
  form(c, [...glanz(-0.5), ...glanz(-0.33).reverse()], rgba('#ffffff', 0.7 * (1 - 0.6 * rand)));
};
const VON_AUSSEN = Array.from({ length: 2 * RUND.n + 1 }, (_, i) => i - RUND.n).sort((a, b) => Math.abs(b) - Math.abs(a));
const mauer = (sorte) => art(`s1 ring wall ${sorte}`, W + 200, H + 100, (c) => { c.translate(100, 50); for (const j of VON_AUSSEN) if (sorte === 'perle') perlpfahl(c, j); else if (!RUND.luecke.includes(j)) holzpfahl(c, j); }, 1.1);
const mauerHimmel = () => memo('s1 wall sky', () => plate(W + 200, 700, (x, y) => clamp(0.1 + 0.2 * (y / 700) + 0.6 * Math.exp(-(((x - 1060) / 640) ** 2) - (((y - 170) / 300) ** 2))), [[0, '#050c1f'], [0.35, '#123055'], [0.7, '#3a7fa0'], [1, '#a9e6ee']], { grain: 0.32, seed: 211 }));
export const mauerNacht = (ctx) => { form(ctx, box(-100, 690, W + 200, 500), '#10284a'); ctx.drawImage(mauerHimmel(), -100, 0); ctx.drawImage(sterne('watch', 230, 102, 760), 0, 0, W, H); };
export const AUGE18 = { x: 960, y: 158, r: 76 };
const wildnis = () => art('s1 wild strip', 460, 600, (c) => {
  c.drawImage(plate(460, 600, (x, y) => clamp(0.1 + 0.75 * Math.exp(-(((x - 250) / 170) ** 2) - (((y - 150) / 210) ** 2))), [[0, '#071427'], [0.4, '#15405a'], [0.8, '#7fb0c0'], [1, '#e8f4ee']], { grain: 0.35, seed: 111 }), 0, 0);
  form(c, circlePts(262, 150, 44), '#f3f6e6'); halo(c, 262, 150, 170, '#dff0ee', 0.7);
  const r = prng(112);
  for (const [n, y, ton, licht] of [[7, 420, '#1f4a5c', '#8fc4cc'], [6, 500, '#12303f', '#5f97a4']]) for (let i = 0; i < n; i += 1) { const x = 20 + (i / (n - 1)) * 420 + r() * 20; const h = 150 + r() * 130; form(c, [[x - 6, y + 90], [x - 3, y - h * 0.5], [x + 3, y - h * 0.5], [x + 7, y + 90]], ton); laub(c, x, y - h * 0.62, 34 + r() * 24, ton, licht, '#071427', 500 + i + n); }
  form(c, (q) => blob(q, [[0, 520, 1], [120, 490], [280, 512], [460, 480, 1], [460, 600, 1], [0, 600, 1]]), '#0f2a38', sh(0, 470, 0, 560, '#7fb0b8', 0.5));
  c.globalCompositeOperation = 'destination-out'; const g = c.createLinearGradient(0, 0, 0, 110); g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(0.35, 'rgba(0,0,0,0.75)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, 460, 110); c.globalCompositeOperation = 'source-over';
}, 1.2);
const sturm = () => memo('s1 storm', () => plate(2600, 420, (x, y) => clamp(0.3 + 0.2 * Math.sin(x / 130 + Math.sin(y / 60) * 1.6) + 0.18 * Math.sin(x / 57 + y / 44) + 0.16 * Math.sin(x / 310 - y / 90) - 0.12 * (y / 420)), [[0, '#0a1230'], [0.35, '#232c58'], [0.65, '#55608c'], [1, '#a9b2cc']], { grain: 0.35, seed: 113 }));
const fussweg = (von = -1.42, bis = 1.42, n = 60, v = 0, zu = 0, ball = null) => Array.from({ length: n + 1 }, (_, i) => amRund(mix(von, bis, i / n), v, zu, ball).slice(0, 2));
const rasen = () => art('s1 ring lawn', W + 200, 420, (c) => { // mown round and round, like the clearing it is
  c.translate(100, -700);
  c.drawImage(plate(W + 200, 420, (x, y) => clamp(0.28 + 0.68 * Math.exp(-(((x - 1060) / 700) ** 2) - (((y - 190) / 200) ** 2))), [[0, '#23585c'], [0.4, '#6fae88'], [0.75, '#cfe3a8'], [1, '#fff4c0']], { grain: 0.35, seed: 114 }), -100, 700);
  for (let r = 9.2; r > 0.6; r -= 1.1) { const kreis = (g) => Array.from({ length: 81 }, (_, i) => { const w = -Math.PI / 1.2 + (i / 80) * (Math.PI / 0.6); return INNEN.p(g * Math.sin(w), 0, Math.max(0.8, RUND.z + g * Math.cos(w))).slice(0, 2); }); form(c, [...kreis(r), ...kreis(r - 0.55).reverse()], rgba('#fffbe0', 0.24)); }
}, 1);
const rose = (c, x, y, r) => { form(c, circlePts(x, y, r, 24), '#f09ab8', orb(x - r * 0.3, y - r * 0.4, r, '#ffe6ee', 0.9)); strichweg(c, spline([[x - r * 0.4, y], [x, y - r * 0.4], [x + r * 0.4, y + r * 0.1], [x, y + r * 0.4], [x - r * 0.1, y]], 14), Math.max(1.5, r * 0.13), '#b8507c'); };
const topiari = (ctx, x, y, k) => scaled(ctx, x, y, k, (c) => { blende(c, 0.45, (q) => form(q, (z) => z.ellipse(20, 6, 120, 16, 0, 0, 7), '#1c3f4a')); form(c, [[-44, 0], [-56, -84], [56, -84], [44, 0]], '#efe8f6', sh(-60, 0, 0, 0, '#ffffff', 0.9), sh(60, 0, 0, 0, '#9a90c4', 0.8)); strichweg(c, [[0, -84], [0, -190]], 14, '#8a6a7a'); for (const [yy, r] of [[-250, 88], [-392, 58]]) laub(c, 0, yy, r, '#8fcfb4', '#f4fff0', '#3f8a8c', 0, 1); });
const tanne = (ctx, x, y, h, bieg) => { // outside, higher than the wall. bieg = how far the wind bends its tip, in heights
  const p = (u, q) => [x + bieg * h * u ** 1.8 + q * h * 0.24 * (1 - u * 0.93), y - h * u + Math.abs(bieg) * h * 0.24 * u * u];
  const pts = []; for (let i = 0; i <= 6; i += 1) { pts.push(p(i / 7, -1)); pts.push(p((i + 0.62) / 7, -0.5)); } pts.push(p(1, 0)); for (let i = 6; i >= 0; i -= 1) { pts.push(p((i + 0.62) / 7, 0.5)); pts.push(p(i / 7, 1)); }
  form(ctx, pts, '#0b1d36', sh(x - h * 0.3, y - h, x + h * 0.12, y - h * 0.4, '#5f98ac', 0.7));
};
const TANNEN = Array.from({ length: 15 }, (_, i) => { const r = prng(230 + i); return [330 + i * 90 + (r() - 0.5) * 44, 150 + 90 * r() + 22 * Math.abs(i - 7), i]; });
const RANKE18 = [-11, -8, -5, 6, 9, 12]; // the posts on which roses climb
/** zu 0..1 = the three missing posts shoot up, lauf = how many posts from the gap have turned to pearl (−1 = none), sturmAn 0..1, bank / kissen / rosen 0..1, blick 0 = you look to the gap, 1 = to us, strahl 0..1 = the ring's light on the building site.
 *  auf 0..1 = the way in: the row under the watchtower rises and bends into this ring, the sky is somebody else's. zu2 0..1 = the way out: the wall closes to the ball { x, y, r } */
export function wand(ctx, t, { zu = 0, lauf = -9, sturmAn = 0, bank = 0, kissen = 0, rosen = 0, blick = 0, strahl = 0, ohneDu = false, fig = null, auf = 1, kuppel = 0, ball = null, ohneAuge = false, ring = AUGE18 } = {}) {
  const tief = 480 * (1 - auf);
  if (auf >= 1) mauerNacht(ctx);
  if (sturmAn > 0) {
    blende(ctx, sturmAn, (c) => c.drawImage(sturm(), -760 + (t - 139) * 190, -60, 3000, 620));
    for (let i = 0; i < 190; i += 1) { const v = 1250 + ((i * 53) % 420); const y = ((i * 97 + t * v) % 640) - 90; const x = (((i * 131.7 - y * 0.42 - t * 90) % (W + 260)) + W + 260) % (W + 260) - 130; const n = (x - 960) / 1900; strichweg(ctx, [[x, y], [x - 24 + n * 60, y + 66]], 3, '#d6e8f6', 0.6 * sturmAn); }
    for (let i = 0; i < 90; i += 1) { const y = ((i * 71 + t * (150 + (i % 5) * 40)) % 640) - 60; const x = (((i * 211.3 - t * 210 + 30 * Math.sin(t * 1.7 + i)) % W) + W) % W; form(ctx, circlePts(x, y, 3.5 + (i % 4) * 2, 10), rgba('#ffffff', 0.9 * s2(lin(0.4, 1, sturmAn)))); }
  }
  for (const [x, h, i] of TANNEN) { const y = 420 - 0.00022 * (x - 960) ** 2 + tief * 2.3; tanne(ctx, x, y, h * 1.25, 0.03 * Math.sin(t * 1.1 + i) - sturmAn * (0.42 + 0.13 * Math.sin(t * 8 + i * 1.3))); }
  if (!ohneAuge) augeVoll(ctx, ring.x, ring.y, ring.r, { licht: 1 - 0.35 * sturmAn });
  // through the gap
  const [gl, gr] = [RUND.luecke[0] - 0.55, RUND.luecke[2] + 0.55].map((j) => j * RUND.b);
  const [vor, nach] = [pfahlUmriss(RUND.luecke[0] - 1, { auf }), pfahlUmriss(RUND.luecke[2] + 1, { auf })];
  if (zu < 1 && kuppel <= 0) blende(ctx, s2(lin(0.12, 0.5, auf)), (c) => { const eck = [vor[8], vor[7], nach[1], nach[0]]; const oben = Math.min(vor[7][1], nach[1][1]) - 12; const w = Math.max((Math.max(vor[8][1], nach[0][1]) - oben + 30) * 0.767, 1.5 * (eck[3][0] - eck[0][0])); const h = w / 0.767; c.beginPath(); eck.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); c.clip(); c.drawImage(wildnis(), (eck[0][0] + eck[3][0]) / 2 - w * 0.55, oben, w, h); });
  // the wall
  const dreht = (j) => clamp((lauf - Math.abs(j - RUND.luecke[1])) / 1.8);
  const waechst = (j) => { const i = RUND.luecke.indexOf(j); return i < 0 ? 1 : bk(lin(i * 0.3, i * 0.3 + 0.4, zu), 0.7); };
  if (auf < 1) for (const j of VON_AUSSEN) { const h = RUND.luecke.includes(j) ? 0.0015 : 1; holzpfahl(ctx, j, { auf, hoch: h }); }
  else if (kuppel > 0) for (const j of VON_AUSSEN) perlpfahl(ctx, j, { zu: kuppel, ball });
  else if (lauf >= 20) ctx.drawImage(mauer('perle'), -100, -50, W + 200, H + 100);
  else {
    ctx.drawImage(mauer('holz'), -100, -50, W + 200, H + 100);
    for (const j of RUND.luecke) { const h = waechst(j); if (h > 0.01) holzpfahl(ctx, j, { hoch: h }); }
    if (lauf > -1) for (const j of VON_AUSSEN) { const e = dreht(j); if (e <= 0) continue; ctx.save(); ctx.globalAlpha *= e; ctx.beginPath(); pfahlUmriss(j, { perl: 1 }).forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.clip(); ctx.drawImage(mauer('perle'), -100, -50, W + 200, H + 100); ctx.restore(); const nah = 1 - Math.abs(2 * e - 1); if (nah > 0.02) { const [x, y, k] = amRund(j * RUND.b, 0.5); blende(ctx, 0.9 * nah, (c) => halo(c, x, y, 3.4 * k, P.c1, 0.8, { flat: 1.4 })); } }
  }
  if (strahl > 0) { const [a, b] = [amRund(gl, 0), amRund(gr, 0)]; const g = ctx.createLinearGradient(AUGE18.x, AUGE18.y, (a[0] + b[0]) / 2, a[1]); g.addColorStop(0, rgba('#a8f2ff', 0.6 * strahl)); g.addColorStop(1, rgba('#a8f2ff', 0.12 * strahl)); ctx.save(); ctx.beginPath(); ctx.moveTo(AUGE18.x - 20, AUGE18.y + 74); ctx.lineTo(AUGE18.x + 62, AUGE18.y + 46); ctx.lineTo(b[0] + 14, b[1]); ctx.lineTo(a[0] - 14, a[1]); ctx.closePath(); ctx.fillStyle = g; ctx.fill(); ctx.restore(); }
  // what slides off along the top
  if (sturmAn > 0 && kuppel <= 0) blende(ctx, sturmAn, (c) => { const o = fussweg(-1.42, 1.42, 90, 1.1); strichweg(c, o, 26, '#8fe9ff', 0.22); strichweg(c, o, 7, '#dffaff', 0.9); for (let i = 0; i < 54; i += 1) { const u = (t * 2.2 + i * 0.37) % 1; const [x, y, k] = amRund(mix(-1.3, 1.3, (i + 0.5) / 54), 1.11); const d = i % 2 ? 1 : -1; form(c, circlePts(x + d * 0.7 * k * u, y - 0.9 * k * Math.sin(Math.PI * u), 0.055 * k, 8), rgba('#eefcff', 0.95 * (1 - u))); } });
  // the lawn, from the foot of the wall to our feet
  const saum = kuppel > 0 ? fussweg(-1.42, 1.42, 60, 0, kuppel, ball) : fussweg().map(([x, y]) => [x, y - 182 * (1 - auf)]); // on the way in it stays at the feet of the posts
  ctx.save(); ctx.translate(0, tief);
  ctx.save(); ctx.beginPath(); [...saum, [W + 1200, H + 200], [-1200, H + 200]].forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); ctx.clip(); form(ctx, box(-20, 300, W + 40, H), '#5f9c84'); { const o = (kuppel > 0 ? Math.min(...saum.map((q) => q[1])) : 842) - 142; ctx.drawImage(rasen(), -100, o, W + 200, 1120 - o); } strichweg(ctx, saum, 26, '#173f4c', 0.55); ctx.restore();
  // roses climb, as many on the left as on the right
  if (rosen > 0) RANKE18.forEach((j, n) => {
    const u = clamp(rosen * 1.7 - 0.12 * (n % 3) - 0.1); if (u <= 0) return;
    const pts = Array.from({ length: 34 }, (_, i) => { const v = (i / 33) * 0.86; const [x, y, k] = amRund((j - 0.5 + 0.62 * Math.sin(v * 13 + j * 1.7)) * RUND.b, v, kuppel, ball); return [x, y, k]; });
    const da = teil(pts, u); const dick = 0.1 * pts[16][2]; strichweg(ctx, da, dick, '#3f7f6c'); strichweg(ctx, da.map(([a, b]) => [a - dick * 0.2, b]), dick * 0.34, '#a9dcb0', 0.8);
    for (let i = 3; i < 34; i += 3) { const g = bk(clamp(u * 34 - i, 0, 5) / 5, 1.4); if (g <= 0) continue; const [x, y, k] = pts[i]; const e = i % 2 ? 1 : -1; const r = 0.27 * k * g; form(ctx, (q) => q.ellipse(x - e * r * 0.9, y + r * 0.2, r * 0.8, r * 0.42, e * 0.6, 0, 7), '#6fb58c', sh(x - r * 1.6, y - r, x, y + r * 0.2, '#dff5c8', 0.7)); rose(ctx, x + e * r * 0.75, y, r); }
  });
  for (const d of [-1, 1]) topiari(ctx, 960 + d * 520, 902, 0.6);
  if (bank > 0) scaled(ctx, 1236, 900, 0.62, (c) => {
    c.scale(1, clamp(bank, 0.02, 1.1));
    blende(c, 0.4, (q) => form(q, (z) => z.ellipse(0, 4, 210, 16, 0, 0, 7), '#1c3f4a'));
    for (const d of [-1, 1]) { form(c, box(d * 150 - 11, -190, 22, 194), '#e9e4f6', sh(d * 150 - 12, 0, d * 150 + 6, 0, '#ffffff', 0.8), sh(d * 150 + 14, 0, d * 150, 0, '#8f86bc', 0.8)); strichweg(c, spline([[d * 150, -128], [d * 196, -126], [d * 200, -86]], 12), 13, '#f4f0fc'); }
    for (const y of [-186, -152]) form(c, (q) => q.roundRect(-168, y, 336, 21, 10), '#f4f0fc', sh(0, y + 22, 0, y, '#9a90c4', 0.6));
    form(c, (q) => q.roundRect(-186, -88, 372, 27, 12), '#ffffff', sh(0, -60, 0, -84, '#9a90c4', 0.8));
  });
  if (kissen > 0) { const y = mix(-140, 845, Math.min(1, kissen * 1.25) ** 2); const q = kissen > 0.8 ? 1 - 0.3 * Math.sin(Math.PI * lin(0.8, 1, kissen)) : 1; scaled(ctx, 1236, y, 0.62, (c) => { c.scale(1 + (1 - q) * 0.5, q); form(c, (z) => blob(z, [[-104, 0], [-112, -24], [-100, -56], [0, -62], [100, -56], [112, -24], [104, 0], [0, 6]]), '#f3b6cc', orb(-30, -56, 110, '#fff0f4', 0.9), sh(0, 8, 0, -24, '#b8648e', 0.7)); form(c, circlePts(0, -28, 6, 12), '#b8648e'); }); }
  if (!ohneDu) (fig ?? ((c) => duWand(c, t, { blick })))(ctx);
  ctx.restore();
}
export const DUWAND = { x: 960, y: 916, h: 196 };
export const duWand = (ctx, t, { blick = 1, x = DUWAND.x, y = DUWAND.y, h = DUWAND.h, ...o } = {}) => { blende(ctx, 0.5, (c) => form(c, (q) => q.ellipse(x + 6, y + 3, 0.22 * h, 0.032 * h, 0, 0, 7), '#1c3f4a')); du(ctx, x, y, h, { t, hood: 1, turn: 0.75 * (1 - blick), nod: 0.15 * (1 - blick), l: 0.9, r: 0.6, shade: 0.45, ...o }); };

// ── 1.19: the ball ──
/** You with both palms on the glass. heb 0 = arms hang, 1 = palms up */
export function duGlas(ctx, x, y, h, { t = 0, heb = 1, l = 0.9, r = 0.9 } = {}) {
  du(ctx, x, y, h, { t, shoe: false, arms: 'none', hood: 1, l, r, shade: 0.55 });
  const look = WHO.you.look;
  const [coat, lit, dark] = look.coat;
  const e = s2(heb);
  const at0 = (a, b, c0) => { const u = 1 - e; return [u * u * a[0] + 2 * u * e * c0[0] + e * e * b[0], u * u * a[1] + 2 * u * e * c0[1] + e * e * b[1]]; };
  scaled(ctx, x, y, h / 1000, (c) => { for (const d of [-1, 1]) {
    const [el, wr] = [at0([138, -606], [196, -610], [190, -600]), at0([134, -466], [216, -770], [300, -560])];
    const m = ([a, b]) => [d * a, b];
    const pal = [wr[0] + 2 * e, wr[1] + mix(26, -40, e)];
    if (e > 0.75) for (let i = 0; i < 4; i += 1) { const o = (i - 1.5); form(c, limb([[d * pal[0] + o * 11, pal[1] - 8], [d * pal[0] + o * 15, pal[1] - 40], [d * pal[0] + o * 18, pal[1] - 40 - 34 * lin(0.75, 1, e) * (i === 1 || i === 2 ? 1.1 : 0.85)]], [8.5, 7.5, 6]), look.skin[0], sh(d * pal[0], pal[1] - 90, d * pal[0], pal[1] - 10, look.skin[1], 0.85)); }
    handShape(c, look, d * pal[0], pal[1], mix(Math.PI / 2, -Math.PI / 2, e), d, 1.12, d * (e > 0.5 ? -1 : 1));
    const o = limb([[98, -768], el, wr].map(m), [47, 47, 33]);
    form(c, o, coat, sh(d * 60, -640, d * 170, -640, dark, 0.5), sh(d * 250, -640, d * 160, -650, lit, 0.95), sh(0, -500, 0, -640, dark, 0.35));
  } });
}
const innenwelt = () => art('s1 inner world', 1040, 1040, (c) => { // unit: r = 500, middle 520, 520
  c.drawImage(plate(1040, 1040, (x, y) => clamp(1.04 - Math.hypot((x - 520) / 640, (y - 560) / 600) ** 1.15), [[0, '#24399a'], [0.25, '#5a6fc0'], [0.48, '#c9a688'], [0.7, '#f7c86c'], [1, '#ffe9a4']], { grain: 0.32, seed: 121 }), 0, 0);
  form(c, circlePts(520, 480, 218, 120), '#ffe9a0', orb(520, 380, 260, '#fffdf0', 0.95), sh(0, 700, 0, 520, '#f7c060', 0.7)); halo(c, 520, 480, 480, '#ffe9a0', 0.55);
  for (const d of [-1, 1]) { // everything there is there twice
    const m = (x) => 520 + d * x;
    for (const [x, y, w] of [[330, 350, 92], [236, 292, 58], [380, 420, 66]]) form(c, (q) => blob(q, [[m(x - w), y, 1], [m(x - w * 0.4), y - 18], [m(x), y - 27], [m(x + w * 0.5), y - 12], [m(x + w), y, 1]]), '#ffe6b0', sh(0, y - 30, 0, y + 2, '#fffbe8', 0.9));
    form(c, (q) => { q.moveTo(m(520), 610); q.quadraticCurveTo(m(300), 625, m(0), 690); q.lineTo(m(0), 800); q.lineTo(m(520), 800); q.closePath(); }, '#7f8f7c', sh(0, 600, 0, 690, '#ffe39a', 0.7));
    for (const [x, y, r] of [[200, 640, 46], [292, 655, 62], [398, 668, 84]]) { strichweg(c, [[m(x), y + r * 0.9], [m(x), y - r * 1.2]], r * 0.13, '#22305e'); form(c, circlePts(m(x), y - r * 1.75, r, 48), '#2c4684', orb(m(x - r * 0.45), y - r * 2.2, r * 1.05, '#f2c078', 0.85), orbIn(m(x), y - r * 1.75, r, '#111d4e', 0.5, 5)); }
  }
  form(c, (q) => { q.moveTo(0, 740); q.quadraticCurveTo(520, 600, 1040, 740); q.lineTo(1040, 1040); q.lineTo(0, 1040); q.closePath(); }, '#8fa05e', orb(520, 640, 420, '#fff0a4', 0.95), sh(0, 1040, 0, 800, '#28406a', 0.85));
  for (let i = 0; i < 5; i += 1) { const e = i / 5; c.save(); c.globalAlpha *= 0.32; c.beginPath(); c.ellipse(520, 900, 90 + 130 * i, 22 + 34 * i, 0, 0, 7); c.lineWidth = 5; c.strokeStyle = '#fff6c4'; c.stroke(); c.restore(); void e; }
}, 1.7);
export const nachtboden = () => memo('s1 ball night', () => plate(W + 200, H + 1000, (x, y0, y = y0 - 540) => (y < 900 ? clamp(0.03 + 0.5 * (Math.max(0, y) / 900) ** 3.2) : clamp(0.36 - 0.3 * ((y - 900) / 400) + 0.3 * Math.exp(-(((x - 1060) / 620) ** 2) - (((y - 960) / 90) ** 2)))), [[0, '#050a26'], [0.3, '#0d1a56'], [0.6, '#1f3fae'], [1, '#6f8fe8']], { grain: 0.32, seed: 122 }));
export const KUGEL = { x: 960, y: 580, r: 440 };
export const LOCH = 0.11;
export const duInKugel = ({ x, y, r }, sink = 0) => ({ x, y: y + 0.78 * r + sink, h: 0.84 * r });
/** flug 0..1: we rise over the ball and look down into the round hole, which at the end is a circle at (960, 400), radius 60. davor(ctx) = drawn over the world inside, under the glass, fig(ctx) = who stands in it instead of you */
export function kugel(ctx, t, { x = KUGEL.x, y = KUGEL.y, r = KUGEL.r, flug = 0, ohneDu = false, grund = true, heb = 1, loch = 1, glas = 1, davor = null, fig = null } = {}) {
  const e = s2(flug);
  const p = mix(0.42, Math.PI / 2, e);
  const sink = r * 1.35 * (p - 0.42) / (Math.PI / 2 - 0.42);
  if (grund) {
    ctx.drawImage(nachtboden(), -100, 520 * e - 540);
    ctx.save(); ctx.translate(0, 340 * e); ctx.drawImage(sterne('ball', 260, 123, 860), 0, 0, W, H); if (e > 0) ctx.drawImage(sterne('ball', 260, 123, 860), 0, -H, W, H); ctx.restore();
    halo(ctx, x, y + r * 0.98 + sink, r * 1.5, '#ffc45e', 0.85, { flat: 0.16 });
  }
  halo(ctx, x, y + 0.2 * r, r * 1.62, '#ffc45e', 0.62 * (1 - 0.72 * e)); if (e > 0) halo(ctx, x, y, r * 1.6, '#8fe6ff', 0.3 * e);
  form(ctx, circlePts(x, y, r * 1.014, 160), mixHex('#ffe6a4', '#8fe6ff', stufe(e)));
  const s = r / 500;
  ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.clip();
  if (sink > 0) form(ctx, box(x - r, y - r, 2 * r, r + sink), '#3a4aa8');
  ctx.save(); ctx.translate(x, y + sink); ctx.scale(s, s); ctx.drawImage(innenwelt(), -520, -520, 1040, 1040); ctx.restore();
  if (davor) davor(ctx);
  if (fig) fig(ctx);
  else if (!ohneDu) { const d = duInKugel({ x, y, r }, sink); blende(ctx, 0.5, (c) => form(c, (q) => q.ellipse(d.x, d.y + 3, 0.2 * d.h, 0.028 * d.h, 0, 0, 7), '#28304e')); duGlas(ctx, d.x, d.y, d.h, { t, heb }); schuh(ctx, d.x + 0.27 * d.h, d.y - 0.01 * d.h, 0.17 * d.h, { l: 0.9, r: 0.6, laces: false }); }
  ctx.restore();
  // the glass: thick at the edge, two panes of light, warm where it stands
  if (glas > 0) blende(ctx, glas * (1 - e), (c) => {
    c.save(); c.beginPath(); c.arc(x, y, r, 0, 7); c.clip(); form(c, circlePts(x, y, r, 120), null, orbIn(x, y, r, '#3b57c8', 0.75, 6)); c.restore();
    const scheibe = (a, b, tiefe, al, farbe) => { const [p0, p1] = [a, b].map((w) => [x + Math.cos(w) * r * 0.95, y + Math.sin(w) * r * 0.95]); const m = (a + b) / 2; blende(c, al, (q) => form(q, (z) => { z.arc(x, y, r * 0.95, a, b); z.quadraticCurveTo(x + Math.cos(m) * r * tiefe, y + Math.sin(m) * r * tiefe, p0[0], p0[1]); z.closePath(); }, farbe, sh(...p1, ...p0, '#ffffff', 0.6))); };
    scheibe(3.36, 4.16, 0.74, 0.5, '#dfe8ff'); scheibe(-0.66, 0.16, 0.84, 0.3, '#d3ddff'); scheibe(2.34, 2.68, 0.9, 0.34, '#ffe9b8');
  });
  // from above it is a pearl again: the closer we look, the less we see of him
  const haut = s2(lin(0.12, 0.72, flug));
  if (haut > 0) blende(ctx, haut, (c) => perle(c, x, y, r, { glow: 0, licht: [mix(-0.42, -0.5, e), mix(-0.72, -0.52, e)] }));
  if (e < 1) { const g = ctx.createLinearGradient(0, y - r, 0, y + r); g.addColorStop(0, rgba('#eaf1ff', 0.85 * (1 - e))); g.addColorStop(0.55, rgba('#ffe9ae', 0.9 * (1 - e))); g.addColorStop(1, rgba('#ffc85e', 1 - e)); ctx.save(); ctx.beginPath(); ctx.arc(x, y, r * 0.992, 0, 7); ctx.lineWidth = 0.026 * r; ctx.strokeStyle = g; ctx.stroke(); ctx.restore(); }
  // the round hole
  if (loch > 0) {
    const [hx, hy] = [x, y - r * Math.cos(p)];
    const [a, b] = [LOCH * r * loch, LOCH * r * loch * Math.sin(p)];
    const strahl = 1 - e;
    if (strahl > 0) { const g = ctx.createLinearGradient(0, hy, 0, hy - 230); g.addColorStop(0, rgba('#ffe2a0', 0.42 * strahl)); g.addColorStop(1, rgba('#ffe2a0', 0)); ctx.beginPath(); ctx.moveTo(hx - a, hy); ctx.lineTo(hx + a, hy); ctx.lineTo(hx + a * 2.4, hy - 230); ctx.lineTo(hx - a * 2.4, hy - 230); ctx.closePath(); ctx.fillStyle = g; ctx.fill(); }
    form(ctx, (q) => q.ellipse(hx, hy, a * 1.383, Math.max(b * 1.383, b + 5), 0, 0, 7), mixHex('#fff3cc', '#6f78ac', stufe(e)), sh(0, hy - b * 1.4, 0, hy + b * 1.4, mixHex('#ffffff', '#454e86', stufe(e)), 0.7));
    halo(ctx, hx, hy, a * 2.2, WARM, 0.4);
    form(ctx, (q) => q.ellipse(hx, hy, a, b, 0, 0, 7), WARM);
  }
}
