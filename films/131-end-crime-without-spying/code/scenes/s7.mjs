// Station 7, Die Tür von innen, 7.01 bis 7.40. Bilder: docs/shots.md, Verwandlungen: Übergangskarte in docs/MOTION.md, Dinge: lib/s7_teile.mjs
import fs from 'node:fs';
import {
  art, at, bk, blob, canvas, c3i, c3o, circlePts, clamp, dress, flatLook, form, H, halo, lin, memo, mix, mixHex, orb, orbIn, osc, P, personF, personS, prng, q4, resample, rgba, ring, s2, scaled, sh, spline, spoken, spring, stage, STRIDE, type, W, widthOf, words, xo,
} from '../../../../bausatz/index.mjs';
import { aim, hand, handAt, mixPose, POSE } from '../../../../bausatz/hands.mjs';
import { blase, bodenbild, crowd, faecher, haus, haustuer, ki, klinke, kreide, laterne, personOben, spuren, strich, WHO } from '../lib/f131_teile.mjs';
import { blass, handMitTelefon, RAD, rect, wurf } from '../lib/hook_teile.mjs';
import { hinein, passend } from '../lib/s1_teile.mjs';
import { holz, telefon } from '../lib/s5_teile.mjs';
import { drin, foto, fugen, legt } from '../lib/s2_teile.mjs';
import {
  dienstmuetze, mantelHaken, DIENST, DIENST2, fall, flach, flaeche, HOLZW, HZ, kreidestrich, NASS, ohne, polizist, regen, RG, sicht7, spritzer, steht, VERANDA, weg, wird, wo, zug,
} from '../lib/s7_teile.mjs';

const nimm = (n, f) => Array.from({ length: n }, (_, i) => f(i));
/** Das Licht sammelt sich um (x, y), zum Rand hin wird es dunkler */
const rand7 = (ctx, key, x, y, r, a, flach = 0.7) => blass(ctx, a, (c) => flaeche(c, `rand ${key}`, -60, -60, W + 120, H + 120, (px, py) => 1 - fall(px, py, x, y, r, flach, 2.2), [[0, '#06141c', 0], [0.35, '#06141c', 0.2], [1, '#06141c', 1]]));
/** Eine einzige ruhige Fahrt über das ganze Bild, auch durch beide Verwandlungen: k0 → k1 um den Punkt f, dazu ein Weg. ort(id, punkt, t, s) sagt, wo etwas gerade auf dem Schirm liegt */
const FAHRT = {};
const fahrt = (id, bis, draw, { f = [960, 540], k0 = 1, k1 = 1.07, weg: w = [0, 0], cam = null } = {}) => {
  FAHRT[id] = cam ?? ((t, s) => { const u = lin(s.r(id) - 1.2, (bis === null ? s.r(id) + 5 : s.r(bis)) + 1.2, t); return { k: mix(1 + (k0 - 1) * 2.5, 1 + (k1 - 1) * 2.5, u), f, d: [w[0] * u, w[1] * u] }; });
  return (ctx, t, s) => sicht7(ctx, FAHRT[id](t, s), (c) => draw(c, t, s));
};
const ort = (id, p, t, s) => wo(FAHRT[id](t, s), p);
const orte = (id, points, t, s) => points.map((p) => ort(id, p, t, s));
const ortK = (id, t, s) => FAHRT[id](t, s).k;
const JUNGE = WHO.boy; const FRAU = WHO.doorwoman; const KIND = WHO.child; const DU = WHO.du;
const schritt = (x, h) => x / (STRIDE * h);
const etikett = (ctx, text, x, y, size, o = {}) => type(ctx, text, x, y, { size, font: 'sans', weight: 700, sp: size * 0.14, ...o });
/** Schrift, die mit einem Wort Buchstabe für Buchstabe da ist (von unten hinter der Grundlinie hervor) */
const steigt = (ctx, text, x, y, size, u, o = {}) => { if (u <= 0) return; ctx.save(); ctx.beginPath(); ctx.rect(x - 1400, y - size * 1.05, 2800, size * 1.36); ctx.clip(); type(ctx, text, x, y + (1 - xo(u)) * size * 1.2, { size, ...o }); ctx.restore(); };

// ══ 7.01, 7.02 · Abend in Türkis: das Haus mit dem Rücken zu uns, der Junge auf dem Bordstein, der Schatten reicht noch zwei Straßen weiter ══
const cam701 = (t, s) => { const o = s.r('7.02'); const e = q4(lin(o - 0.55, o + 0.75, t)); const k = mix(1 + 0.12 * lin(s.r('7.01'), o, t), 1.92, e) + 0.05 * lin(o + 0.7, s.r('7.03') + 0.6, t); return { k, f: [mix(960, 726, e), mix(620, 842, e)], d: [mix(0, 230, e), mix(0, -120, e)] }; };
const BORD1 = { y: 806, h: 74 };
const RITZ1 = nimm(3, (k) => nimm(k === 1 ? 26 : 20, (i) => { const u = i * 0.62; return [588 + k * 112 + i * (k === 1 ? 4.6 : 4.2) - 13 * Math.sin(u * 2.1 + k), 846 + (13 + 6 * Math.sin(i * 1.3 + k * 2)) * Math.cos(u * 2.1 + k) + 3 * Math.sin(i * 0.5)]; }));
function ort701(c) {
  flaeche(c, '701 himmel', -60, -60, W + 120, 700, (x, y) => 0.08 + 0.3 * (clamp(y / 560)) ** 1.5 + 0.62 * fall(x, y, 960, 560, 640, 0.6), [[0, '#06202c'], [0.3, '#0f4452'], [0.55, '#2f7f86'], [0.78, '#c59a64'], [1, '#ffdf9e']]);
  // Nachbarhäuser und Bäume weit hinten
  const random = prng(701);
  for (let x = -60; x < W + 60;) { const w = 70 + 70 * random(); const h = 40 + 60 * random(); if (Math.abs(x - 930) > 260) { form(c, [[x, 606], [x, 566 - h], [x + w / 2, 540 - h], [x + w, 566 - h], [x + w, 606]], '#15404a', sh(960, 600, x < 960 ? x : x + w, 520, '#c99a62', 0.35)); if (random() > 0.5) form(c, (q) => blob(q, circlePts(x + w, 560 - h * 0.2, 34 + 26 * random(), 8)), '#0e323b'); } x += w + 14 * random(); }
  // Boden: Garten, Straße, Grünstreifen, zweite Straße, Gehweg
  const band = (y0, y1, colour, key, lit) => { form(c, rect(-60, y0, W + 120, y1 - y0), colour); flaeche(c, `701 ${key}`, -60, y0, W + 120, y1 - y0, (x, y) => 0.12 + 0.88 * fall(x, y, 960, 560, 1250, 0.7), [[0, lit, 0], [0.5, lit, 0.35], [1, lit, 0.95]]); };
  band(598, 648, '#24504a', 'garten', '#d9b36c'); band(648, 690, '#1c4350', 'str1', '#d6a566'); band(690, 716, '#285a50', 'gras', '#dcb66e'); band(716, 780, '#1c4350', 'str2', '#d09c60'); band(780, BORD1.y + 2, '#3a6a70', 'weg', '#e6bd7c');
  for (let x = -40; x < W; x += 170) form(c, [[x, 746], [x + 74, 746], [x + 70, 752], [x - 8, 752]], 'rgba(232,214,166,.55)');
  for (let x = -40; x < W; x += 130) form(c, [[x, 667], [x + 50, 667], [x + 48, 670], [x - 3, 670]], 'rgba(232,214,166,.5)');
  for (const y of [648, 690, 716, 780]) form(c, rect(-60, y - 2, W + 120, 4), 'rgba(236,200,140,.35)');
  // Zäune und Bäume am Garten
  for (const [x0, x1] of [[-60, 640], [1280, 1980]]) { for (let x = x0; x < x1; x += 26) form(c, rect(x, 560, 13, 46), '#143a40', sh(x, 0, x + 13, 0, '#caa066', x0 < 0 ? 0 : 0.4), sh(x + 13, 0, x, 0, '#caa066', x0 < 0 ? 0.4 : 0)); form(c, rect(x0, 570, x1 - x0, 5), '#143a40'); }
  for (const [x, s] of [[330, 1.25], [1610, 1.1], [1820, 0.8]]) { form(c, limb7([[x, 612], [x + 6 * s, 480], [x - 4, 380]], [16 * s, 9 * s]), '#0a2329'); for (const [dx, dy, r] of [[0, 360, 90], [-70, 420, 66], [66, 410, 70], [10, 290, 60]]) form(c, circlePts(x + dx * s, 612 - (612 - dy) * s, r * s, 26), '#0d343b', orb(x + dx * s + (x < 960 ? 60 : -60) * s, 612 - (612 - dy) * s, r * s, '#c79a5c', 0.55)); }
  // das Haus: genau so breit wie der Türrahmen aus 6.41
  halo(c, 960, 520, 620, '#ffdf9c', 0.55, { flat: 0.8 });
  form(c, [[722, 224], [960, 66], [1198, 224], [1170, 226], [960, 92], [750, 226]], '#07181f', sh(960, 60, 960, 130, '#e8b878', 0.35));
  form(c, [[760, 604], [760, 208], [960, 78], [1160, 208], [1160, 604]], '#0a212a', sh(744, 0, 800, 0, '#d9a868', 0.55), sh(1176, 0, 1120, 0, '#d9a868', 0.55), sh(960, 620, 960, 300, '#050f15', 0.8));
  for (let y = 240; y < 600; y += 22) form(c, rect(770, y, 380, 2.4), 'rgba(3,10,14,.5)');
  for (const [x, y, w, h] of [[812, 270, 70, 92], [1036, 270, 70, 92], [812, 430, 70, 92]]) { form(c, rect(x - 7, y - 7, w + 14, h + 14), '#0f2e38'); form(c, rect(x, y, w, h), '#050e14', sh(x, y, x + w, y + h, '#2c5a66', 0.5)); form(c, rect(x + w / 2 - 2, y, 4, h), '#0f2e38'); form(c, rect(x, y + h * 0.45, w, 4), '#0f2e38'); }
  form(c, rect(1026, 420, 88, 184), '#0f2e38'); form(c, rect(1034, 430, 72, 174), '#071820', sh(1034, 430, 1090, 604, '#1f4a56', 0.5)); form(c, (q) => q.arc(1046, 524, 5, 0, 7), '#7a99a0');
  form(c, rect(1000, 596, 140, 12), '#12333d'); form(c, rect(1146, 214, 9, 390), '#0f2e38', sh(1158, 0, 1146, 0, '#d9a868', 0.6)); form(c, rect(1090, 84, 34, 96), '#07181f', sh(1128, 0, 1100, 0, '#d9a868', 0.6));
  // der Schatten: vom Haus über beide Straßen, den Jungen und weiter bis zu uns
  const schatten = [[760, 603], [1160, 603], [1480, 1160], [440, 1160]];
  form(c, schatten, 'rgba(4,16,25,.8)'); form(c, schatten.map(([x, y]) => [960 + (x - 960) * 1.035, y]), 'rgba(4,16,25,.3)');
}
const limb7 = (points, radii) => { const line = points.length > 2 ? spline(points, 14) : points; const n = line.length - 1; const e = (side) => line.map(([x, y], i) => { const [a, b] = [line[Math.max(0, i - 1)], line[Math.min(n, i + 1)]]; const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; const r = mix(radii[0], radii.at(-1), i / n); return [x - (side * (b[1] - a[1]) * r) / l, y + (side * (b[0] - a[0]) * r) / l]; }); return [...e(1), ...e(-1).toReversed()]; };
function h701(ctx, t, s) {
  steht(ctx, '701 ort', ort701, { x: -60, y: -60, w: W + 120, h: H + 120, dichte: 1.4 });
  // vorn: Kante des Gehwegs, Fahrbahn
  steht(ctx, '701 vorn', (c) => {
    form(c, rect(-60, BORD1.y, W + 120, BORD1.h), '#2b5058', sh(0, BORD1.y - 4, 0, BORD1.y + 34, '#7fb0b2', 0.55), sh(-60, 0, 420, 0, '#e6b978', 0.7), sh(1980, 0, 1500, 0, '#e6b978', 0.7), sh(0, BORD1.y + BORD1.h, 0, BORD1.y + 30, '#0a222b', 0.7));
    form(c, rect(-60, BORD1.y - 5, W + 120, 9), '#79a7a8', sh(-60, 0, 480, 0, '#ffe0a4', 0.9), sh(1980, 0, 1440, 0, '#ffe0a4', 0.9));
    for (const x of [90, 470, 1010, 1400, 1790]) form(c, rect(x, BORD1.y, 4, BORD1.h), 'rgba(4,14,20,.6)');
    flaeche(c, '701 bahn', -60, BORD1.y + BORD1.h, W + 120, 270, (x, y) => 0.2 + 0.7 * clamp(Math.abs(x - 960) / 960 - 0.45) ** 0.8 + 0.12 * fall(x, y, 700, 900, 400), [[0, '#06151d'], [0.35, '#0f2e39'], [0.7, '#4c6460'], [1, '#c89a62']]);
    form(c, rect(-60, BORD1.y + BORD1.h, W + 120, 14), 'rgba(3,10,14,.65)');
    form(c, [[438, 806], [1482, 806], [1540, 1140], [380, 1140]], 'rgba(4,14,22,.42)');
    for (const [x, y, w] of [[250, 960, 160], [1500, 990, 230], [820, 1010, 190]]) form(c, (q) => q.ellipse(x, y, w, 9, 0, 0, 7), 'rgba(120,170,176,.16)');
  }, { x: -60, y: 790, w: W + 120, h: 350, dichte: 2 });
  // die Kreide auf dem Stein, gewischt bevor man sie lesen kann
  const o = s.r('7.02');
  const w = s2(lin(s.w('leaving') - 0.1, s.w('leaving') + 0.8, t));
  const wisch = mix(570, 930, w);
  if (!weg('staub')) {
    drin(ctx, rect(wisch - 8, 790, 600, 110), (c) => RITZ1.forEach((line, i) => kreidestrich(c, line, 5.5, { seed: i + 2, a: 0.92 })));
    if (w > 0) staub701(ctx, wisch);
  }
  // der Junge
  const [jx, jy] = [1165, 930];
  wurf(ctx, jx, jy - 2, 520, [30, 120], (c) => personF(c, 0, 0, 1000, { look: flatLook('#04101a'), sit: 1 }), 0.5);
  personF(ctx, jx, jy, 520, { ...JUNGE, t, sit: 1, arms: 'carry', loadW: 190, hold: 0.9, nod: -0.75 + 0.3 * s2(lin(o - 0.4, o + 0.4, t)), turn: -0.65 * s2(lin(o - 0.5, o + 0.3, t)), l: 0.55, r: 0.35, shade: 0.75 });
  // zwei Zeilen, flach auf der Straße vor dem Haus
  if (!weg('worte')) {
    words(ctx, t, spoken(s.T, 'story is', 'true', s.r('7.02') - 0.2).map((q, i) => ({ ...q, w: ['A', 'TRUE', 'STORY'][i] })), 460, 660, { size: 76, sp: 2 });
    const zwei = s2(lin(s.w('leaving') + 0.05, s.w('leaving') + 0.45, t));
    drin(ctx, rect(440, 672, 700, 50), (c) => etikett(c, 'NAME LEFT OUT', 464, 709 + 44 * (1 - zwei), 27, { color: '#a9dde0' }));
  }
  // die Hand im gelben Ärmel
  const da = s2(lin(s.w('leaving') - 0.62, s.w('leaving') - 0.1, t)); const fort = c3i(lin(s.w('leaving') + 0.86, s.w('leaving') + 1.45, t));
  if (da > 0 && fort < 1) {
    const [x, y] = [wisch + 6 - 260 * (1 - da) - 420 * fort, 868 + 260 * (1 - da) + 250 * fort + 5 * Math.sin(w * 16)];
    ctx.drawImage(art('s7 701 hand', 520, 620, (c) => hand(c, 260, 190, 215, { pose: POSE.pat, side: 'right', yaw: 200, roll: 46, look: DU.look, l: 0.8, r: 0.2, top: 0.4, shade: 0.7, elbow: [-60, 560] }), 2), x - 260, y - 190, 520, 620);
  }
}
const staub701 = (ctx, bis, a = 1) => { ctx.save(); ctx.globalAlpha *= a; ctx.beginPath(); ctx.rect(540, 780, bis - 540, 130); ctx.clip(); ctx.drawImage(art('s7 701 staub', 460, 120, (c) => { form(c, (q) => blob(q, [[20, 60], [90, 26], [230, 18], [380, 30], [440, 58], [390, 92], [220, 102], [70, 90]]), null, orb(130, 60, 150, '#dfeae4', 0.5), orb(300, 58, 170, '#dfeae4', 0.6)); for (let i = 0; i < 9; i++) strich(c, spline([[30 + i * 6, 30 + i * 7], [220, 26 + i * 8], [420 - i * 5, 32 + i * 7]], 12), 'rgba(236,244,238,.13)', 5); }, 2), 512, 786, 460, 120); ctx.restore(); };

// ══ 7.03 · Krankenhausgang vom Kind aus: die Lampen an der Decke hören nicht auf ══
const S3 = stage({ x: -0.15, h: 0.95, d: 0, yh: 610, f: 1080 });
const lauf703 = (t, s) => 3.9 * (t - s.r('7.03')) + 0.25 * Math.sin((t - s.r('7.03')) * 5.2) * 0.1;
const lampe703 = (z) => [S3.pt(-0.62, 3.1, z), S3.pt(0.62, 3.1, z), S3.pt(0.62, 3.1, z + 1.5), S3.pt(-0.62, 3.1, z + 1.5)];
function h703(ctx, t, s) {
  const L = lauf703(t, s);
  steht(ctx, '703 gang', (c) => {
    flaeche(c, '703 wand', -60, -60, W + 120, H + 120, (x, y) => 0.1 + 0.62 * fall(x, y, 960, 560, 620, 0.9), [[0, '#06181f'], [0.3, '#0f3843'], [0.6, '#2b6d76'], [0.85, '#7fb8b6'], [1, '#d6efe4']]);
    const z = [0.5, 40]; const q = (a, b) => [a(z[0]), b(z[0]), b(z[1]), a(z[1])];
    form(c, q((d) => S3.pt(-1.7, 0, d), (d) => S3.pt(1.7, 0, d)), '#123c46', sh(960, 600, 960, 1080, '#5aa0a2', 0.55));
    form(c, q((d) => S3.pt(-1.7, 3.1, d), (d) => S3.pt(1.7, 3.1, d)), '#0c2c36', sh(960, 560, 960, 40, '#3c7a80', 0.5));
    for (const side of [-1, 1]) { form(c, q((d) => S3.pt(side * 1.7, 0, d), (d) => S3.pt(side * 1.7, 1.05, d)), '#174b57', sh(960, 640, side < 0 ? 0 : 1920, 900, '#4f9094', 0.6)); form(c, q((d) => S3.pt(side * 1.69, 0.98, d), (d) => S3.pt(side * 1.69, 1.08, d)), '#d3a566'); }
  });
  // was vorbeizieht: Türen, Fugen, Lampen mit ihrem Spiegelbild
  for (let i = 12; i >= 0; i--) {
    const z = (i + 1) * 3.4 - (((L % 3.4) + 3.4) % 3.4); const nr = i + Math.floor(L / 3.4); if (z < 0.75) { if (z < -0.9) continue; }
    const zn = Math.max(0.6, z); const fern = clamp(1.25 - zn / 34);
    for (const side of [-1, 1]) {
      const [a, b] = [Math.max(0.6, z + 0.5), Math.max(0.6, z + 1.65)]; if (b - a < 0.05) continue;
      const tuer = [S3.pt(side * 1.68, 0, a), S3.pt(side * 1.68, 0, b), S3.pt(side * 1.68, 2.25, b), S3.pt(side * 1.68, 2.25, a)];
      form(ctx, tuer, (nr + (side > 0 ? 1 : 0)) % 3 === 0 ? '#0c2a34' : '#1d5a66', sh(...tuer[3], ...tuer[1], '#8cc4c0', 0.4 * fern));
      const f = (v, y) => S3.pt(side * 1.67, y, mix(a, b, v)); form(ctx, [f(0.32, 1.35), f(0.68, 1.35), f(0.68, 1.9), f(0.32, 1.9)], '#e9c98e');
    }
    const [f0, f1] = [S3.pt(-1.7, 0, zn), S3.pt(1.7, 0, zn)]; strich(ctx, [f0, f1], 'rgba(4,18,24,.35)', Math.max(1, 9 / zn));
    if (weg('lampen')) continue;
    const Q = z > 0.6 ? lampe703(z) : lampe703(0.6).map(([x, y], k) => (k < 2 ? [x, y] : S3.pt(k === 2 ? 0.62 : -0.62, 3.1, Math.max(0.61, z + 1.5))));
    form(ctx, Q, '#fff6d8'); form(ctx, Q.map(([x, y]) => [960 + (x - 960) * 1.12, y]), 'rgba(255,226,160,.35)');
    const m = S3.pt(0, 3.1, zn + 0.7); halo(ctx, m[0], m[1], Math.min(900, 1500 / zn), '#d9f2e6', 0.34);
    const w = [S3.pt(-0.45, 0, zn), S3.pt(0.45, 0, zn), S3.pt(0.34, 0, zn + 1.5), S3.pt(-0.34, 0, zn + 1.5)]; form(ctx, w, 'rgba(214,240,228,.2)');
  }
  if (weg('leute')) return;
  // eine Schwester geht vor uns her, über ihrem Arm hängt der Mantel der Mutter
  const zs = 3.05 - 0.12 * Math.sin((t - s.r('7.03')) * 0.8); const [x, y] = S3.pt(0.78, 0, zs); const h = 1.72 * S3.k(zs); const ph = (L * 0.72) / (STRIDE * 1.72);
  halo(ctx, x - 60, y - h * 0.75, h * 0.7, '#cfeee4', 0.28);
  wurf(ctx, x, y, h, [40, 150], (c) => personF(c, 0, 0, 1000, { look: flatLook('#04141b'), ph, amp: 0.8, hair: 'bun' }), 0.45);
  personF(ctx, x, y, h, { look: SCHWESTER.look, hair: SCHWESTER.hair, t, back: 1, ph, amp: 0.8, l: 1, r: 0.35, shade: 0.6 });
  const sw = 8 * Math.sin(2 * Math.PI * ph);
  scaled(ctx, x + sw * 0.2, y, h / 1000, (c) => { // der Mantel über dem linken Unterarm
    form(c, (q) => blob(q, [[-214, -600, 1], [-96, -606, 1], [-88, -430], [-104 + sw, -250, 1], [-176 + sw, -236], [-246 + sw, -262, 1], [-232, -440]]), '#5b4478', sh(-260, -440, -140, -420, '#ffd9a8', 0.75), sh(-80, -300, -150, -340, '#2a1c3c', 0.85));
    form(c, (q) => blob(q, [[-176, -590, 1], [-160, -590, 1], [-150 + sw, -330], [-156 + sw, -250, 1], [-168 + sw, -250, 1], [-168, -400]]), '#2f2146'); for (const v of [-470, -380, -300]) form(c, (q) => q.arc(-198 + sw * 0.6, v, 9, 0, 7), '#f0d2a0');
    form(c, limb7([[-140, -640], [-190, -598], [-120, -572]], [36, 30]), '#a9d2cf', sh(-220, -640, -150, -600, '#eefaf4', 0.9));
  });
}
const SCHWESTER = { look: dress(['#8fc0be', '#f4fff8', '#3f7078'], 'deep', { hair: '#17131f', jaw: 0.92 }), hair: 'bun' };
// 7.02 ⇒ 7.03: aus dem Kreidestaub werden Striche, eine Strichliste, sie richten sich aus und sind die Lampen an der Decke. Der Bordstein geht als Band auf
const nach703 = wird(['staub', 'worte', 'lampen'], (ctx, u, A, B, t, s) => {
  const c = FAHRT['7.01'](t, s); const [, y0] = wo(c, [0, BORD1.y]); const [, y1] = wo(c, [0, BORD1.y + BORD1.h]); const e = q4(lin(0.3, 1, u));
  const [a, b] = [mix(y0, -30, e), mix(y1, H + 30, e)];
  legt(ctx, A, [0, 0], [0, 0]);
  if (e > 0) {
    drin(ctx, rect(-10, -10, W + 20, a + 10), (q) => legt(q, A, [0, y0], [0, a]));
    drin(ctx, rect(-10, b, W + 20, H - b + 40), (q) => legt(q, A, [0, y1], [0, b]));
    drin(ctx, rect(-10, a, W + 20, b - a), (q) => { legt(q, A, [960, (y0 + y1) / 2], [960, (a + b) / 2], (b - a) / (y1 - y0)); legt(q, B, [0, 0], [0, 0], 1, s2(lin(0.02, 0.3, e))); });
    for (const y of [a, b]) blass(ctx, 1 - lin(0.7, 1, e), (q) => form(q, rect(-10, y - 4, W + 20, 8), 'rgba(200,228,222,.5)'));
  }
  sicht7(ctx, { ...c }, (q) => { staub701(q, 930, 1 - s2(lin(0.05, 0.4, u))); });
  // sieben Striche → sieben Lampen
  const L = lauf703(t, s);
  for (let i = 6; i >= 0; i--) {
    const z = (i + 1) * 3.4 - (((L % 3.4) + 3.4) % 3.4); const ziel = z > 0.6 ? lampe703(z) : null;
    const da = s2(lin(0.02 + 0.035 * i, 0.16 + 0.035 * i, u)); if (da <= 0) continue;
    const quer = i === 4; const [x, y] = wo(c, [quer ? 640 : 590 + (i > 4 ? 40 : 0) + 34 * i, BORD1.y + 12]); const [w, h] = [6 * c.k, 50 * c.k];
    const strichQ = quer ? [[x - 60 * c.k, y + h * 0.9], [x + 80 * c.k, y + h * 0.15], [x + 80 * c.k, y + h * 0.15 - w], [x - 60 * c.k, y + h * 0.9 - w]] : [[x, y + h], [x + w, y + h], [x + w + 4, y], [x + 4, y]];
    const v = q4(lin(0.24 + 0.02 * (6 - i), 0.95, u)); const Q = ziel ? zug(strichQ, ziel, v) : strichQ;
    ctx.save(); ctx.globalAlpha *= da * (ziel ? 1 : 1 - v);
    if (v > 0.3) { const [mx, my] = [(Q[0][0] + Q[2][0]) / 2, (Q[0][1] + Q[2][1]) / 2]; halo(ctx, mx, my, Math.min(900, 1500 / Math.max(0.6, z)), '#d9f2e6', 0.34 * lin(0.3, 1, v)); }
    form(ctx, Q, v > 0.5 ? '#fff6d8' : '#eef3e8'); ctx.restore();
  }
}, { lead: 0.62, dur: 1.2, an: 0.1, aus: 0.12 });

// ══ 7.04, 7.05 · Kinderzimmer: ein Blaulicht streicht über die Tapete, dann bleibt es dunkel, der Schatten geht weiter auf und ab ══
const blau704 = (t, s) => { const o = s.r('7.04'); const u = lin(o - 0.35, s.r('7.05') + 0.35, t); const kommt = 1 - s2(lin(s.r('7.05') - 0.05, s.r('7.05') + 0.75, t)); return { x: mix(1230, 330, s2(u) * 0.55 + u * 0.45), k: kommt, breit: mix(1, 1.35, u) }; };
const fenster704 = ({ x, breit }) => { const w = 235 * breit; return [[x - w, 196], [x + w, 150], [x + w * 1.02, 640], [x - w * 1.02, 600]]; };
const tapete704 = (c) => {
  flaeche(c, '704 wand', -60, -60, W + 120, H + 120, (x, y) => 0.14 + 0.2 * fall(x, y, 600, 460, 900) + 0.22 * fall(x, y, 1760, 640, 520), [[0, '#05141d'], [0.35, '#0e3040'], [0.7, '#235868'], [1, '#5d9296']]);
  // Tapete: kleine Papierboote in Reihen
  for (let r = 0; r < 8; r++) for (let k = -1; k < 13; k++) { const [x, y] = [k * 168 + (r % 2 ? 84 : 0), 60 + r * 118]; c.save(); c.translate(x, y); c.rotate(0.08 * Math.sin(k * 3 + r)); c.scale(1.15, 1.15); form(c, [[-34, 0], [34, 0], [20, 17], [-20, 17]], 'rgba(150,204,206,.34)'); form(c, [[-16, -4], [0, -26], [16, -4]], 'rgba(150,204,206,.26)'); c.restore(); form(c, rect(x - 42, y + 24, 84, 3), 'rgba(150,204,206,.15)'); }
  for (let x = -40; x < W + 60; x += 168) form(c, rect(x + 82, -60, 2, 1000), 'rgba(4,14,20,.18)');
};
const TUER4 = { x0: 1340, x1: 1660, y0: 128, y1: 846 };
/** Was man hinter der Tür hört, sieht man nur als Licht: ruhig, solange draußen das Blaulicht steht, danach wieder unruhig */
const laut704 = (t, s) => { const still = s2(lin(s.r('7.04') - 0.5, s.r('7.04') + 0.1, t)) * (1 - s2(lin(s.r('7.05') + 0.05, s.r('7.05') + 0.8, t))); return { a: mix(0.92, 0.3, still) + (1 - still) * 0.16 * Math.sin(t * 5.1) * Math.sin(t * 2.3 + 1), w: 1 - still }; };
/** Ein gefaltetes Papierboot, Mitte des Rumpfs unten bei 0/0 */
const boot704 = (i) => art(`s7 704 boot ${i}`, 220, 190, (c) => { c.translate(110, 168); form(c, [[-34, -52], [2, -148], [38, -52]], ['#d9cdae', '#cfd6cc', '#dccfb4'][i % 3], sh(-40, -100, 30, -90, '#fff4d8', 0.85), sh(44, -60, 6, -80, '#7d8f94', 0.5)); form(c, [[-98, -62], [98, -62], [62, 0], [-62, 0]], ['#e8dcbd', '#dbe2d8', '#eadfc6'][i % 3], sh(-100, -50, 30, -20, '#fffaf0', 0.9), sh(100, 0, 20, -30, '#8a9a9c', 0.55)); form(c, [[-98, -62], [0, -40], [98, -62], [98, -57], [0, -33], [-98, -57]], 'rgba(60,72,84,.3)'); }, 1.3);
function h704(ctx, t, s) {
  steht(ctx, '704 raum', (c) => {
    tapete704(c); halo(c, 250, 470, 780, '#ffc67a', 0.62);
    form(c, rect(-60, 846, W + 120, 26), '#5a3a22', sh(0, 842, 0, 862, '#f2c07c', 0.6)); form(c, rect(-60, 872, W + 120, 300), '#2c1d18', sh(1500, 868, 1420, 1080, '#a56f3e', 0.55), sh(100, 880, 700, 1100, '#8a5a34', 0.45)); for (let x = -40; x < W; x += 240) form(c, [[x, 872], [x + 5, 872], [x + (x - 960) * 0.3 + 5, 1140], [x + (x - 960) * 0.3, 1140]], 'rgba(10,6,6,.5)');
    // die geschlossene Tür
    const { x0, x1, y0, y1 } = TUER4; form(c, rect(x0 - 40, y0 - 40, x1 - x0 + 80, y1 - y0 + 40), HZ.grund, sh(x0 - 50, 0, x0 + 40, 0, HZ.licht, 0.6), sh(x1 + 50, 0, x1 - 20, 0, HZ.dunkel, 0.7)); form(c, rect(x0, y0, x1 - x0, y1 - y0), '#7b4f33', sh(x0 - 60, 480, x1, 520, HZ.hell, 0.7), sh(0, y0 - 40, 0, y0 + 200, HZ.dunkel, 0.5));
    for (const [a, b] of [[172, 420], [462, 800]]) for (const x of [x0 + 40, x0 + 176]) { form(c, rect(x, a, 104, b - a), '#5b3823', sh(x + 110, b, x + 10, a, HZ.hell, 0.45)); form(c, rect(x + 8, a + 10, 88, b - a - 20), '#744a2f', sh(x, a, x + 90, b, '#c58a56', 0.4)); }
    form(c, circlePts(x0 + 24, 498, 15, 22), '#d8a24a', orb(x0 + 18, 490, 14, '#fff0c0', 0.9));
    // das Bord mit den Booten, eine kleine Lampe
    form(c, [[70, 716], [1150, 716], [1150, 746], [70, 746]], HZ.grund, sh(0, 712, 0, 738, HZ.licht, 0.8)); form(c, rect(70, 746, 1080, 100), '#4a2c1e', sh(80, 0, 700, 0, '#b0713f', 0.55)); for (const x of [340, 610, 880]) form(c, rect(x, 750, 5, 94), 'rgba(16,8,6,.5)'); for (const x of [205, 475, 745, 1015]) form(c, circlePts(x, 796, 9, 16), '#d8a24a', orb(x - 3, 792, 9, '#fff0c0', 0.8)); form(c, rect(70, 842, 1080, 8), 'rgba(8,5,6,.6)');
    form(c, rect(238, 600, 14, 112), '#3a5a60', sh(236, 0, 252, 0, '#bfe0de', 0.6)); form(c, (q) => q.ellipse(245, 714, 48, 9, 0, 0, 7), '#21444c'); form(c, [[190, 470], [300, 470], [336, 606], [154, 606]], '#ffd894', orb(245, 560, 120, '#fffbe6', 0.95), sh(150, 470, 210, 540, '#d79a5c', 0.35));
  }, { x: -60, y: -60, w: W + 120, h: H + 120 });
  const L = laut704(t, s);
  // unter der Tür: Licht, das sich bewegt
  { const m = 1500 + 70 * Math.sin(t * 1.9) * L.w; form(ctx, rect(TUER4.x0 + 4, 838, TUER4.x1 - TUER4.x0 - 8, 9), '#3a2216'); ctx.save(); ctx.globalAlpha *= L.a; form(ctx, rect(TUER4.x0 + 4, 838, TUER4.x1 - TUER4.x0 - 8, 9), '#ffdf9a', orb(m, 842, 150, '#fffdf0', 0.9)); ctx.globalCompositeOperation = 'screen'; form(ctx, [[TUER4.x0 + 4, 850], [TUER4.x1 - 4, 850], [TUER4.x1 + 120, 1040], [TUER4.x0 - 120, 1040]], null, sh(m, 846, m - 10, 1030, '#ffb65c', 0.75)); ctx.restore(); halo(ctx, m, 846, 300, '#ffc878', 0.34 * L.a, { flat: 0.4 }); }
  // die Boote auf dem Bord zittern mit
  [420, 592, 764, 936, 1078].forEach((x, i) => { const b = boot704(i); const k = [1, 0.86, 0.94, 0.8, 0.7][i]; ctx.save(); ctx.translate(x, 718); form(ctx, (q) => q.ellipse(16 * k, 0, 74 * k, 7, 0, 0, 7), 'rgba(20,10,8,.45)'); ctx.rotate(0.034 * L.w * Math.sin(t * 6.1 + i * 1.7) * (0.6 + 0.4 * Math.sin(t * 2.3 + 1))); ctx.scale(k, k); ctx.drawImage(b, -110, -168, 220, 190); ctx.restore(); });
  // das Blaulicht durchs Fenster gegenüber
  const b = blau704(t, s);
  if (!weg('blau') && b.k > 0.01) {
    const Q = fenster704(b); const auf = (u, v) => [mix(mix(Q[0][0], Q[1][0], u), mix(Q[3][0], Q[2][0], u), v), mix(mix(Q[0][1], Q[1][1], u), mix(Q[3][1], Q[2][1], u), v)];
    ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha *= b.k;
    for (const [u0, u1, v0, v1] of [[0, 0.47, 0, 0.43], [0.53, 1, 0, 0.43], [0, 0.47, 0.5, 1], [0.53, 1, 0.5, 1]]) form(ctx, [auf(u0, v0), auf(u1, v0), auf(u1, v1), auf(u0, v1)], '#2b67b0', sh(...auf(1, 0), ...auf(0, 1), '#9ed4ff', 0.75));
    ctx.restore(); halo(ctx, b.x, 390, 760, '#5aa4ff', 0.42 * b.k);
  }
  rand7(ctx, '704', 860, 560, 1080, 0.55);
}
// 7.03 ⇒ 7.04: wir fahren unter der nächsten Lampe durch, sie wird blau und ist das Fenster aus Blaulicht auf der Tapete
const nach704 = wird('blau', (ctx, u, A, B, t, s) => {
  const e = q4(u); const L = lauf703(t, s); let z = 3.4 * 2 - (((lauf703(s.r('7.04') - 0.5, s) % 3.4) + 3.4) % 3.4); z = Math.max(1.05, z - 3.9 * (t - s.r('7.04') + 0.5) * 0.4); void L;
  const von = lampe703(z); const nach = orte('7.04', fenster704(blau704(t, s)), t, s); const vonQ = [von[3], von[2], von[1], von[0]];
  const Q = zug(vonQ, nach, e); const gross = s2(lin(0.45, 1, u)); const m = [(Q[0][0] + Q[2][0]) / 2, (Q[0][1] + Q[2][1]) / 2];
  legt(ctx, A, [960, 420], [960, mix(420, 700, e)], 1 + 0.9 * c3i(u));
  const rand = [[-40, -40], [W + 40, -40], [W + 40, H + 40], [-40, H + 40]]; const loch = zug(Q, rand, gross);
  drin(ctx, loch, (c) => legt(c, B, [0, 0], [0, 0], 1, s2(lin(0.18, 0.5, u))));
  blass(ctx, 1 - s2(lin(0.8, 1, gross)), (c) => strich(c, [...loch, loch[0]], 'rgba(120,184,240,.6)', 6));
  const aus = 1 - s2(lin(0.72, 1, u)) * (1 - blau704(t, s).k);
  ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha *= aus; const auf = (a, b) => [mix(mix(Q[0][0], Q[1][0], a), mix(Q[3][0], Q[2][0], a), b), mix(mix(Q[0][1], Q[1][1], a), mix(Q[3][1], Q[2][1], a), b)]; const sp = 0.03 * s2(lin(0.3, 0.8, u));
  const blauer = s2(lin(0.05, 0.45, u));
  for (const [u0, u1, v0, v1] of [[0, 0.5 - sp, 0, 0.465 - sp], [0.5 + sp, 1, 0, 0.465 - sp], [0, 0.5 - sp, 0.465 + sp, 1], [0.5 + sp, 1, 0.465 + sp, 1]]) { const F = [auf(u0, v0), auf(u1, v0), auf(u1, v1), auf(u0, v1)]; blass(ctx, 1 - blauer, (c) => form(c, F, '#fff6d8')); blass(ctx, blauer, (c) => form(c, F, '#2b67b0', sh(...auf(1, 0), ...auf(0, 1), '#9ed4ff', 0.75))); }
  ctx.restore(); halo(ctx, m[0], m[1], 760, '#5aa4ff', 0.42 * blauer * aus);
}, { lead: 0.5, dur: 0.95, an: 0.1, aus: 0.12 });

// ══ 7.06, 7.07 · der helle Flur: links am Haken der schwere Mantel des Mannes, rechts der Uniformmantel mit der Mütze. Eine einzige Wand, die Kamera fährt an ihr entlang ══
const WEITER7 = 1180; const HAKEN7 = { mann: 430, dienst: 1490, y: 262 }; // 1180 = zehn Tapetenbahnen
/** Die Flurwand mit Tapete, Hakenleiste, Fußleiste und Dielen. lx, ly = wo das Licht liegt */
const flur7 = (c, key, lx, ly, r, stark = 0.8) => {
  flaeche(c, key, -60, -60, W + 120, H + 120, (x, y) => 0.16 + stark * fall(x, y, lx, ly, r, 0.85), [[0, '#0b252d'], [0.28, '#23474a'], [0.5, '#6b6a4c'], [0.75, '#b98650'], [1, '#ffd894']]);
  for (let x = -40; x < W + 60; x += 118) { form(c, rect(x, -60, 34, 906), 'rgba(70,46,24,.13)'); form(c, rect(x + 12, -60, 3, 906), 'rgba(255,224,160,.12)'); }
  form(c, rect(-60, 236, W + 120, 38), HZ.grund, sh(0, 230, 0, 258, HZ.licht, 0.7), sh(0, 280, 0, 262, HZ.dunkel, 0.7)); form(c, rect(-60, 274, W + 120, 8), 'rgba(24,14,10,.35)');
  form(c, rect(-60, 846, W + 120, 26), '#5a3a22', sh(0, 842, 0, 862, '#f2c07c', 0.75)); form(c, rect(-60, 872, W + 120, 300), '#3a241a', sh(lx, 870, lx, 1110, '#b57c48', 0.7)); for (let x = -40; x < W; x += 236) form(c, [[x, 872], [x + 5, 872], [x + (x - 960) * 0.3 + 5, 1140], [x + (x - 960) * 0.3, 1140]], 'rgba(10,6,6,.4)');
};
const kleid7 = (ctx, t) => mantelHaken(ctx, HAKEN7.mann, HAKEN7.y, 540, 'mann', 0.006 * Math.sin(t * 0.9));
function h706(ctx, t, s) {
  steht(ctx, '706 flur', (c) => flur7(c, '706 raum', 960, 640, 860, 0.72), { x: -60, y: -60, w: W + 120, h: H + 120 });
  steht(ctx, '706 tuer', (c) => { c.save(); c.beginPath(); c.rect(780, 60, 360, 900); c.clip(); haustuer(c, 960, 850, 540, { licht: 1, tag: 0.8 }); c.restore(); }, { x: 760, y: 60, w: 400, h: 840, dichte: 1.2 });
  halo(ctx, 960, 270, 420, '#ffe2a0', 0.4 + 0.04 * Math.sin(t * 1.3)); faecher(ctx, 960, 868, 520, { an: 0.62, flach: 0.42, farbe: '#ffc878' });
  kleid7(ctx, t);
  // rechts das Uniformstück im letzten Rest Blaulicht
  halo(ctx, HAKEN7.dienst, 520, 470, '#6fb4ff', 0.3 + 0.1 * Math.sin(t * 1.7)); mantelHaken(ctx, HAKEN7.dienst, HAKEN7.y, 520, 'dienst', 0.006 * Math.sin(t * 0.8 + 2));
  rand7(ctx, '706', 960, 600, 1000, 0.62);
  if (weg('leute')) return;
  const keys = (a) => kf6(t, [[s.w('both'), 0], [s.w('the man') - 0.1, -a], [s.w('and the') + 0.05, -a], [s.w('police') - 0.02, a], [s.w('police') + 0.6, a], [s.w('police') + 1, 0.1 * a]]);
  const dreh = keys(0.85); const x = 960 - keys(46);
  wurf(ctx, x, 948, 410, [24, 110], (c) => personF(c, 0, 0, 1000, { look: flatLook('#24160f'), t }), 0.5);
  personF(ctx, x, 950, 410, { ...JUNGE, t, turn: dreh, nod: 0.3 * Math.abs(dreh), l: 0.8, r: 0.8, shade: 0.6 });
}
const kf6 = (t, keys) => { if (t <= keys[0][0]) return keys[0][1]; for (let i = 1; i < keys.length; i++) if (t < keys[i][0]) return mix(keys[i - 1][1], keys[i][1], s2(lin(keys[i - 1][0], keys[i][0], t))); return keys.at(-1)[1]; };
// 7.05 ⇒ 7.06: die Tapete reißt von oben nach unten in zwei Hälften, dahinter liegt der Flur
const RISS = nimm(23, (i) => [Math.sin(i * 2.7) * 26 + Math.sin(i * 7.1) * 16, i / 22]);
const nach706 = wird(null, (ctx, u, A, B) => {
  const riss = lin(0, 0.42, u); const auf = q4(lin(0.2, 1, u)); const mx = 1180;
  legt(ctx, B, [960, 540], [960, 540], mix(1.12, 1, auf));
  const kante = (side) => RISS.map(([dx, v]) => { const offen = clamp((riss * 1.25 - v) * 4); const g = offen * (14 + 1080 * auf * (1 + 0.16 * (1 - v))); return [mix(960, mx, 1 - auf * 0) + dx + side * g, mix(-30, H + 30, v)]; });
  for (const side of [-1, 1]) {
    const k = kante(side); const schieb = side * 1090 * auf;
    const outline = side < 0 ? [[-2400, -30], ...k, [-2400, H + 30]] : [[W + 2400, -30], ...k, [W + 2400, H + 30]];
    drin(ctx, outline, (c) => { c.translate(schieb, 0); legt(c, A, [0, 0], [0, 0]); });
    if (riss > 0) { form(ctx, [...k, ...k.map(([x, y], i) => [x - side * (12 + 10 * Math.sin(i * 1.9) ** 2) * clamp((riss * 1.25 - RISS[i][1]) * 4), y]).toReversed()], '#dfe6d6'); const m = k.map(([x, y]) => [x + side * 34, y]); void m; }
  }
}, { lead: 0.42, dur: 1.1 });

// ══ 7.07 · weiter links an derselben Wand: die Mutter steht vor der Tür der Kinder, sie richtet sich auf. Im Bild sind nur sie, ihr Licht und sein leerer Mantel ══
const SCHIRM7 = [[392, 486], [548, 486], [604, 640], [336, 640]]; const MUTTER = { look: dress(['#5b4478', '#ffd9a8', '#2a1c3c'], 'light', { hair: '#17131f', jaw: 0.92 }), hair: 'bob' };
function h707(ctx, t, s) {
  steht(ctx, '707 flur', (c) => {
    flur7(c, '707 raum', 520, 600, 860, 0.7);
    // die Tür der Kinder, daran ein gemaltes Boot
    form(c, rect(-60, 246, 330, 600), HZ.grund, sh(290, 0, 200, 0, HZ.licht, 0.8)); form(c, rect(-60, 286, 290, 560), '#8a5a38', sh(260, 560, -40, 500, HZ.licht, 0.7)); for (const [a, b] of [[320, 540], [580, 810]]) form(c, rect(-40, a, 224, b - a), '#74482c', sh(200, a, -20, b, HZ.hell, 0.55)); form(c, circlePts(204, 590, 13, 20), '#d8a24a', orb(208, 584, 13, '#fff0c0', 0.9));
    c.save(); c.translate(76, 420); c.rotate(-0.05); form(c, rect(-66, -50, 132, 100), '#efe6cc', sh(80, -50, -40, 40, '#fffaf0', 0.8)); form(c, [[-36, 8], [36, 8], [22, 28], [-22, 28]], '#2b52b4'); form(c, [[-12, 2], [2, -32], [16, 2]], '#d79a3c'); c.restore();
    form(c, rect(-60, 838, 290, 9), '#fff0c0'); halo(c, 90, 850, 260, '#ffd894', 0.5, { flat: 0.4 });
    // die Kommode mit der Lampe
    form(c, rect(330, 768, 280, 92), '#5a3826', sh(330, 760, 560, 800, HZ.hell, 0.6)); form(c, rect(318, 752, 304, 20), HZ.grund, sh(0, 748, 0, 770, HZ.licht, 0.95)); form(c, circlePts(470, 814, 9, 16), '#d8a24a'); form(c, (q) => blob(q, [[448, 752, 1], [440, 712], [462, 672], [462, 640, 1], [478, 640, 1], [478, 672], [500, 712], [492, 752, 1]]), '#2b6d76', sh(440, 700, 480, 710, '#a9dde0', 0.7));
  }, { x: -60, y: -60, w: W + 120, h: H + 120 });
  form(ctx, SCHIRM7, '#ffe2a8', orb(470, 590, 150, '#fffdf0', 0.95), sh(330, 480, 420, 560, '#d79a5c', 0.3)); const an = 0.4 + 0.03 * Math.sin(t * 2.1); halo(ctx, 470, 580, 620, '#ffdf9c', an);
  ctx.save(); ctx.translate(WEITER7, 0); kleid7(ctx, t); ctx.restore();
  const hoch = q4(lin(s.w('his mother') - 0.1, s.w('defended') + 0.45, t)); const vor = s2(lin(s.w('defended') - 0.1, s.w('herself') + 0.3, t));
  const x = 800 + 46 * vor; const [y, h] = [946, 590];
  // sie richtet sich auf, und das Licht der Lampe reicht bis hinter seinen Mantel; ihr eigener Schatten bleibt so groß wie sie
  halo(ctx, 1000, 520, 900, '#ffd58a', 0.22 * hoch);
  drin(ctx, rect(-60, -60, W + 120, 906), (c) => flach(c, 0.4, (q) => personS(q, x + 205, 930, h * 1.04, { look: flatLook('#1c241f'), hair: 'bob', t, bow: 0.22 * (1 - hoch), nod: mix(-0.8, 0.2, hoch) })));
  if (weg('leute')) return;
  wurf(ctx, x, y - 2, h, [210, 60], (c) => personS(c, 0, 0, 1000, { look: flatLook('#1c100c'), hair: 'bob' }), 0.5);
  personS(ctx, x, y, h, { ...MUTTER, t, bow: 0.22 * (1 - hoch), nod: mix(-0.8, 0.2, hoch), ph: x / (STRIDE * h), amp: 0.5 * Math.sin(Math.PI * vor), l: 1, r: 0.25, shade: 0.7 });
  rand7(ctx, '707', 760, 600, 1080, 0.66);
}
// 7.06 ⇒ 7.07: die Kamera fährt an der Wand entlang nach links, der Mantel am Haken bleibt derselbe Mantel
const nach707 = { k: 'fn', lead: 0.5, dur: 1.15, fn: (ctx, u, before, after) => {
  if (u <= 0) { before(ctx); return; } if (u >= 1) { after(ctx); return; }
  const A = foto('a', before); const dx = WEITER7 * q4(u); const da = s2(lin(0, 0.25, u)); const rest = s2(lin(0.8, 1, u));
  const B = foto('b', (c) => { after(c); if (rest < 1) { c.save(); c.globalCompositeOperation = 'destination-in'; const g = c.createLinearGradient(560 + WEITER7, 0, 740 + WEITER7, 0); g.addColorStop(0, '#000'); g.addColorStop(1, rgba('#000000', rest)); c.fillStyle = g; c.fillRect(0, 0, W, H); c.restore(); } });
  legt(ctx, A, [0, 0], [dx, 0]); legt(ctx, B, [0, 0], [dx - WEITER7, 0], 1, da);
} };

// ══ 7.08 · das Formular: ein Wort steht darauf, zehn Zeilen bleiben leer, der Stift wird schon zugemacht ══
const BLATT8 = { x: 420, y: 44, w: 900, h: 1100, r: -0.022 };
const ZEILE8 = (i) => 444 + i * 43;
const auf8 = ([x, y]) => { const [mx, my] = [BLATT8.x + BLATT8.w / 2, 560]; const [dx, dy] = [x - mx, y - my]; const [c, s] = [Math.cos(BLATT8.r), Math.sin(BLATT8.r)]; return [mx + dx * c - dy * s, my + dx * s + dy * c]; };
const blattQ8 = () => rect(BLATT8.x, BLATT8.y, BLATT8.w, BLATT8.h).map(auf8);
const linie8 = (i) => rect(BLATT8.x + 90, ZEILE8(i), i === 9 ? 460 : 720, 3.6).map(auf8);
const tisch8 = (c) => {
  flaeche(c, '708 tisch', -60, -60, W + 120, H + 120, (x, y) => 0.12 + 0.6 * fall(x, y, 900, 420, 980, 0.75), HOLZW); const random = prng(8);
  for (let y = -40; y < H + 60; y += 150) form(c, rect(-60, y, W + 120, 4), 'rgba(18,8,6,.55)');
  for (let i = 0; i < 60; i++) { const [x, y, l] = [W * random(), H * random(), 120 + 340 * random()]; strich(c, spline([[x, y], [x + l / 2, y + 7 * random()], [x + l, y]], 8), 'rgba(24,10,6,.22)', 2 + 2 * random()); }
  // Handschuh, Stempelkissen am Rand
  form(c, (q) => q.roundRect(80, 640, 210, 150, 16), '#0a1b22'); form(c, (q) => q.roundRect(70, 626, 210, 150, 16), RG.grund, sh(60, 610, 200, 760, RG.hell, 0.7)); form(c, (q) => q.roundRect(92, 648, 166, 106, 8), '#0d2f3a', sh(260, 760, 120, 660, '#04121a', 0.8));
};
function h708(ctx, t, s) {
  steht(ctx, '708 tisch', tisch8, { x: -60, y: -60, w: W + 120, h: H + 120 });
  if (!weg('blatt')) blatt8(ctx);
  if (!weg('worte')) {
    ctx.save(); ctx.translate(...auf8([0, 0])); ctx.rotate(BLATT8.r);
    drin(ctx, rect(BLATT8.x + 40, 150, 840, 230), (c) => { etikett(c, 'CHARGE:', BLATT8.x + 90, 214, 32, { color: '#3b5560' }); words(c, t, spoken(s.T, 'drunk', 'public', s.a, { 'public,': 'PUBLIC' }), BLATT8.x + 86, 340, { size: 118, color: '#10232c' }); });
    ctx.restore();
  }
  rand7(ctx, '708', 860, 330, 860, 0.76);
  if (weg('hand')) return;
  // Stift am Blattrand, die Hand dreht die Kappe zu
  const zu = s2(lin(s.w('and with') - 0.15, s.w('else') + 0.05, t)); const fort = c3i(lin(s.w('else') + 0.25, s.w('else') + 1, t)); const dreht = Math.sin(zu * 15);
  const WI = -1.2; const [ox, oy] = [1560, 470]; ctx.save(); ctx.translate(ox, oy); ctx.rotate(WI);
  form(ctx, (q) => q.roundRect(-250 + 14, -26 + 26, 520, 56, 26), 'rgba(16,7,6,.5)');
  form(ctx, [[-250, -6], [-196, -24], [-196, 24], [-250, 6]], '#c9a35c', sh(0, -24, 0, 6, '#fff0c0', 0.8)); form(ctx, (q) => q.roundRect(-200, -28, 420, 56, 12), '#123a48', sh(0, -34, 0, 6, '#7fbcc4', 0.9), sh(0, 34, 0, 0, '#041219', 0.8)); form(ctx, rect(90, -28, 10, 56), '#d8b25a');
  const kx = mix(-560, -190, zu); form(ctx, (q) => q.roundRect(kx - 120, -34, 250, 68, 20), '#0d2f3b', sh(0, -40, 0, 6, '#86c2c8', 0.9), sh(0, 40, 0, 0, '#03101a', 0.8)); form(ctx, (q) => q.roundRect(kx - 60, -44 + 6 * dreht, 170, 14, 7), '#d8b25a'); form(ctx, rect(kx + 112, -34, 14, 68), '#d8b25a');
  ctx.restore();
  const [hx, hy] = [ox + kx * Math.cos(WI) + 40 * fort, oy + kx * Math.sin(WI) + 620 * fort];
  ctx.drawImage(art('s7 708 hand', 1000, 1000, (c) => { const o = { pose: POSE.pinch3, side: 'left', yaw: 210, roll: 24, look: DIENST2, l: 0.2, r: 0.4, top: 0.8, shade: 0.75, elbow: [700, 1080] }; const [x, y] = aim([500, 300], 'index', 430, o); hand(c, x, y, 430, o); }, 1), hx - 500 + 6, hy - 300 + 5 * dreht);
}
const blatt8 = (ctx, Q = blattQ8(), mitLinien = true) => {
  form(ctx, Q.map(([x, y]) => [x + 22, y + 26]), 'rgba(14,6,6,.55)');
  form(ctx, Q, '#b5a684', sh(Q[0][0], Q[0][1], mix(Q[0][0], Q[2][0], 0.7), mix(Q[0][1], Q[2][1], 0.6), '#e8dcbc', 0.85), sh(Q[2][0], Q[2][1], mix(Q[2][0], Q[0][0], 0.4), mix(Q[2][1], Q[0][1], 0.4), '#8a7a66', 0.55));
  if (!mitLinien) return;
  for (let i = 0; i < 10; i++) form(ctx, linie8(i), 'rgba(24,44,54,.7)');
  const k = (x, y, w, h, f) => form(ctx, rect(x, y, w, h).map(auf8), f); k(BLATT8.x + 90, 104, 300, 12, 'rgba(24,44,54,.4)'); k(BLATT8.x + 640, 96, 170, 40, 'rgba(24,44,54,.16)'); k(BLATT8.x + 90, 386, 720, 5, 'rgba(24,44,54,.85)');
};
// 7.07 ⇒ 7.08: wir fahren auf den hellen Lampenschirm zu, er wird gerade und ist das Blatt
const nach708 = wird(['blatt', 'worte', 'hand'], (ctx, u, A, B, t, s) => {
  const e = q4(lin(0, 0.72, u)); const m = [470, 563]; const k = mix(1, 4.6, e); const M = [mix(m[0], 870, e), mix(m[1], 560, e)]; const Qz = orte('7.08', blattQ8(), t, s);
  legt(ctx, A, m, M, k); legt(ctx, B, [0, 0], [0, 0], 1, s2(lin(0.28, 0.56, u)));
  const Q0 = SCHIRM7.map(([x, y]) => [M[0] + (x - m[0]) * k, M[1] + (y - m[1]) * k]); const Q = zug(Q0, Qz, s2(lin(0.3, 0.9, u)));
  const papier = s2(lin(0.3, 0.8, u)); blass(ctx, s2(lin(0.45, 0.8, u)), (c) => form(c, Q.map(([x, y]) => [x + 22, y + 26]), 'rgba(14,6,6,.45)')); form(ctx, Q, '#ffe2a8', orb(M[0], M[1] + 27 * k, 150 * k, '#fffdf0', 0.95)); halo(ctx, M[0], M[1], 620 * Math.min(k, 2), '#ffdf9c', 0.5 * (1 - s2(lin(0.1, 0.5, u))));
  blass(ctx, papier, (c) => form(c, Q, '#b5a684', sh(Q[0][0], Q[0][1], mix(Q[0][0], Q[2][0], 0.7), mix(Q[0][1], Q[2][1], 0.6), '#e8dcbc', 0.85), sh(Q[2][0], Q[2][1], mix(Q[2][0], Q[0][0], 0.4), mix(Q[2][1], Q[0][1], 0.4), '#8a7a66', 0.55)));
  const neu = s2(lin(0.82, 1, u)); if (neu > 0) sicht7(ctx, FAHRT['7.08'](t, s), (c) => blass(c, neu, (q) => blatt8(q)));
}, { lead: 0.5, dur: 1.1, an: 0.06, aus: 0.1 });

// ══ 7.09 · die Nacht hindurch: Scheinwerfer wie zwei Arme, der Himmel wird hell, STATE LINE ══
const S9 = stage({ x: 0, h: 2.75, d: 9, yh: 392, f: 1500 });
const LINIE9 = (s) => s.w('another') + 0.72;
const weg9 = (t, s) => 10 * (t - LINIE9(s)); // gefahrene Meter, 0 = der Wagen ist an der Grenze
const bieg9 = (z, D) => (z <= 0 ? 0 : (z * z * (0.0019 * Math.sin(D * 0.024 + 1.1) + 0.0011 * Math.sin(D * 0.051))) / (1 + z / 80));
const P9 = (x, y, z, D) => S9.pt(x + bieg9(z, D), y, z);
const Z9 = [-5.4, -3, -1, 1, 3, 5, 7.5, 10, 13, 17, 22, 28, 36, 46, 60, 80, 110, 150, 210, 320, 520, 1100];
const band9 = (x0, x1, D, z = Z9) => [...z.map((q) => P9(x0, 0, q, D)), ...z.toReversed().map((q) => P9(x1, 0, q, D))];
const land9 = (c) => {
  flaeche(c, '709 feld', -60, 380, W + 120, 760, (x, y) => 0.12 + 0.5 * fall(x, y, 960, 400, 1000, 0.3) + 0.1 * fall(x, y, 960, 700, 700, 0.8), [[0, '#041019'], [0.3, '#0b2c36'], [0.6, '#1f5a62'], [1, '#6fb0a8']]);
};
const huegel9 = (c, morgen) => {
  const random = prng(99);
  for (const [y, f, g, n, l] of [[330, morgen ? '#a88a70' : '#17454f', 80, 8, 0.7], [366, morgen ? '#5f7a72' : '#0f3843', 60, 11, 0.5], [396, morgen ? '#2c5a5c' : '#0a2a35', 40, 17, 0.35]]) form(c, (q) => blob(q, [[-80, 412, 1], ...nimm(n, (i) => [-60 + (i * (W + 120)) / (n - 1), y - g * random()]), [W + 80, 412, 1]]), f, sh(960, y - 110, 960, y + 30, morgen ? '#ffd08a' : '#4a96a4', l));
};
function pfahl9(ctx, x, z, D) { // Leitungsmast am Straßenrand
  const [a, b] = [P9(x, 0, z, D), P9(x, 7.4, z, D)]; const k = S9.k(z); const w = 0.12 * k; const nah = clamp(1.3 - Math.abs(z - 14) / 26);
  form(ctx, [[a[0] - w, a[1]], [a[0] + w, a[1]], [b[0] + w * 0.7, b[1]], [b[0] - w * 0.7, b[1]]], '#061b24', sh(a[0] - Math.sign(x) * w, 0, a[0] + Math.sign(x) * w, 0, '#ffd08a', 0.85 * nah));
  for (const y of [7, 6.3]) { const p = P9(x, y, z, D); form(ctx, rect(p[0] - 0.95 * k, p[1], 1.9 * k, 0.11 * k), '#061b24'); }
}
/** Der Wagen von hinten oben, durch die Heckscheibe drei Köpfe */
const wagen9 = (c, S, { innen = 1 } = {}) => {
  const p = S.pt; const m = (y0, z0, y1, z1, w0, w1) => [p(-w0, y0, z0), p(w0, y0, z0), p(w1, y1, z1), p(-w1, y1, z1)]; const rund = (q, f, ...l) => form(c, (g) => blob(g, q), f, ...l);
  form(c, [p(-1.12, 0, -2.6), p(1.12, 0, -2.6), p(1.3, 0, 2.2), p(-1.3, 0, 2.2)], 'rgba(2,8,12,.75)');
  for (const x of [-0.74, 0.74]) { const [a, b] = [p(x - 0.15, 0.62, -2.05), p(x + 0.15, 0, -2.2)]; form(c, (q) => q.roundRect(a[0], a[1], b[0] - a[0], b[1] - a[1], 14), '#03090d', sh(a[0], 0, b[0], 0, '#24505c', 0.5)); }
  form(c, m(0.98, 0.7, 0.92, 2.2, 0.86, 0.8), '#2a6470', sh(...p(0, 0.9, 2.3), ...p(0, 0.98, 0.5), '#ffe2a0', 0.95)); // Haube, vom eigenen Licht hell
  rund([[...p(-0.9, 0.9, -1.75), 1], [...p(-0.63, 1.44, -0.72), 1], p(-0.5, 1.5, -0.6), p(0.5, 1.5, -0.6), [...p(0.63, 1.44, -0.72), 1], [...p(0.9, 0.9, -1.75), 1]], '#174552', sh(...p(-0.95, 1, -1), ...p(-0.6, 1, -1), '#8cc4c8', 0.8), sh(...p(0.95, 1, -1), ...p(0.6, 1, -1), '#8cc4c8', 0.6));
  form(c, m(1.5, -0.62, 1.48, 0.6, 0.58, 0.54), '#3a7f8a', sh(...p(0, 1.48, 0.7), ...p(0, 1.5, -0.5), '#ffe2a0', 0.8), sh(...p(-0.6, 1.5, -0.4), ...p(-0.1, 1.5, -0.4), '#cfeef0', 0.6));
  const scheibe = [p(-0.76, 0.97, -1.66), p(0.76, 0.97, -1.66), p(0.56, 1.42, -0.8), p(-0.56, 1.42, -0.8)]; form(c, scheibe, '#0c2731', sh(...p(0, 1.44, -0.8), ...p(0, 0.98, -1.6), '#e0a860', 0.85));
  if (innen) drin(c, scheibe, (q) => { for (const [x, y, r, haar, kragen] of [[-0.26, 1.33, 0.075, '#17131f', '#5b4478'], [-0.27, 1.13, 0.105, '#3a2718', '#2b52b4'], [0.27, 1.11, 0.095, '#8a5a30', '#4a8a90']]) { const [hx, hy] = p(x, y, -1.3); const k = S.k(-1.3) * r; form(q, (g) => g.ellipse(hx, hy + k * 1.75, k * 1.9, k * 1.05, 0, 0, 7), kragen, sh(hx, hy + k * 0.6, hx, hy + k * 2, '#ffe0a8', 0.6)); form(q, (g) => g.ellipse(hx, hy, k * 0.92, k * 1.12, 0, 0, 7), haar, sh(hx, hy - k * 1.3, hx, hy + k * 0.2, '#ffd9a0', 0.8)); } });
  form(c, m(0.98, -1.68, 0.96, -2.2, 0.84, 0.88), '#3a7f8a', sh(...p(-0.8, 0.98, -1.7), ...p(0.4, 0.96, -2.2), '#cfeef0', 0.6)); // Kofferraum
  rund([[...p(-0.9, 0.96, -2.2), 1], [...p(0.9, 0.96, -2.2), 1], p(0.97, 0.6, -2.3), [...p(0.9, 0.24, -2.25), 1], [...p(-0.9, 0.24, -2.25), 1], p(-0.97, 0.6, -2.3)], '#1d5360', sh(...p(0, 1, -2.2), ...p(0, 0.55, -2.2), '#7fbcc4', 0.7), sh(...p(0, 0.18, -2.2), ...p(0, 0.6, -2.2), '#04121a', 0.85));
  for (const s of [-1, 1]) { const [a, b] = [p(s * 0.88, 0.84, -2.26), p(s * 0.52, 0.64, -2.26)]; form(c, (q) => q.roundRect(Math.min(a[0], b[0]), a[1], Math.abs(b[0] - a[0]), b[1] - a[1], 10), '#ffa63c', sh(0, a[1] - 4, 0, b[1], '#ffe6ae', 0.9)); halo(c, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 110, '#ffab48', 0.6); }
  { const [a, b] = [p(-0.25, 0.62, -2.28), p(0.25, 0.43, -2.28)]; form(c, (q) => q.roundRect(a[0], a[1], b[0] - a[0], b[1] - a[1], 5), '#d6e2da'); } form(c, m(0.3, -2.28, 0.18, -2.28, 0.94, 0.9), '#6fa4a8');
};
const tafel9 = () => art('s7 709 tafel', 900, 330, (c) => { form(c, (q) => q.roundRect(10, 10, 880, 310, 34), '#0f4a52', sh(0, 330, 300, 60, '#ffe6b0', 0.55), sh(900, 0, 600, 200, '#06222a', 0.6)); c.strokeStyle = '#ffeccb'; c.lineWidth = 9; c.beginPath(); c.roundRect(30, 30, 840, 270, 22); c.stroke(); type(c, 'STATE LINE', 450, 212, { size: 134, align: 'center', color: '#fff3d6', sp: 6 }); }, 1);
const strich9 = (z, D, tief = 2.6) => [P9(-0.09, 0, z, D), P9(0.09, 0, z, D), P9(0.09, 0, z + tief, D), P9(-0.09, 0, z + tief, D)];
function h709(ctx, t, s) {
  const D = weg9(t, s); const hell = s2(lin(s.w('drove') + 0.1, s.w('another') + 0.5, t));
  steht(ctx, '709 himmel nacht', (c) => { flaeche(c, '709 nacht', -60, -60, W + 120, 480, (x, y) => 0.1 + 0.5 * clamp((y + 60) / 460) ** 2, [[0, '#030d15'], [0.5, '#0c3340'], [1, '#3a8a94']]); const random = prng(5); for (let i = 0; i < 150; i++) form(c, (q) => q.arc(W * random(), 300 * random(), 1.1 + 2 * random(), 0, 7), 'rgba(214,240,240,.8)'); huegel9(c, false); }, { x: -60, y: -60, w: W + 120, h: 480 });
  if (hell > 0) blass(ctx, hell, (c) => steht(c, '709 himmel morgen', (q) => { flaeche(q, '709 morgen', -60, -60, W + 120, 480, (x, y) => 0.08 + 0.92 * clamp((y + 60) / 420) ** 1.4 * (0.4 + 0.6 * fall(x, y, 960, 380, 900, 0.8)), [[0, '#0c3946'], [0.3, '#2f7f88'], [0.55, '#a3a688'], [0.78, '#ffc27a'], [1, '#fff0c0']]); for (const [x, y, w] of [[420, 170, 300], [1380, 120, 380], [1080, 226, 260], [180, 250, 220]]) form(q, (g) => blob(g, [[x - w, y, 1], [x - w * 0.4, y - 16], [x + w * 0.3, y - 10], [x + w, y, 1], [x + w * 0.3, y + 13], [x - w * 0.4, y + 9]]), 'rgba(255,206,146,.5)', sh(x, y + 16, x, y - 14, '#fff0c8', 0.8)); huegel9(q, true); }, { x: -60, y: -60, w: W + 120, h: 480 }));
  steht(ctx, '709 land', land9, { x: -60, y: 380, w: W + 120, h: 760 });
  blass(ctx, 0.8 * hell, (c) => halo(c, 960, 400, 1100, '#ffc478', 0.7, { flat: 0.3 }));
  // Furchen im Feld ziehen mit der Kurve
  for (let i = -13; i <= 13; i++) if (Math.abs(i) > 1) { const L = [6, 14, 30, 70, 200, 900].map((z) => P9(i * 5.2, 0, z, D)); strich(ctx, L, 'rgba(3,16,22,.34)', 5); }
  form(ctx, band9(-5, 5, D), '#0d303a'); form(ctx, band9(-4.2, 4.2, D), '#0a222c', sh(960, 392, 960, 640, mixHex('#4a8d94', '#ffc98a', Math.round(hell * 12) / 12), 0.75), sh(960, 1100, 960, 800, '#030c12', 0.7));
  for (const x of [-3.9, 3.85]) form(ctx, band9(x, x + 0.1, D), 'rgba(224,238,224,.6)');
  // Büsche und Höfe in der Ferne
  for (let i = 12; i >= 0; i--) { const z = 5 + ((((i * 17 + 7 - D) % 221) + 221) % 221); const side = i % 2 ? 1 : -1; const [x, y] = P9(side * (11 + (i * 7) % 13), 0, z, D); const k = S9.k(z); const nah = clamp(1.4 - z / 42); form(ctx, (q) => blob(q, [[x - 2.2 * k, y, 1], [x - 2 * k, y - 1.5 * k], [x - 0.9 * k, y - 2.9 * k], [x + 0.6 * k, y - 3.2 * k], [x + 1.9 * k, y - 1.8 * k], [x + 2.3 * k, y, 1]]), '#082630', sh(x - side * 2.2 * k, y - 1.2 * k, x + side * 0.6 * k, y - 1.8 * k, '#ffcf86', 0.75 * nah), sh(x, y - 3.4 * k, x, y - 1.4 * k, mixHex('#2f7a84', '#ffc98a', Math.round(hell * 12) / 12), 0.4)); if (i % 4 === 2) { const [hx, hy] = P9(side * 34, 0, z + 20, D); const g = S9.k(z + 20); form(ctx, [[hx - 5 * g, hy], [hx - 5 * g, hy - 3.4 * g], [hx, hy - 6 * g], [hx + 5 * g, hy - 3.4 * g], [hx + 5 * g, hy]], '#0a2b36'); form(ctx, rect(hx - 1.2 * g, hy - 2.8 * g, 1.8 * g, 1.6 * g), '#ffcf7a'); } }
  // Mittelstreifen
  if (!weg('streifen')) for (let i = 22; i >= -1; i--) { const z = i * 6 - (((D % 6) + 6) % 6); if (z > -6.6) form(ctx, strich9(Math.max(-5.6, z), D), 'rgba(255,236,190,.9)'); }
  const zl = -D; if (zl < 90 && zl > -5) for (let i = -7; i < 7; i++) { const x = i * 0.6 + 0.08; form(ctx, [P9(x, 0, zl, D), P9(x + 0.4, 0, zl, D), P9(x + 0.4, 0, zl + 0.7, D), P9(x, 0, zl + 0.7, D)], '#ffe2a6'); }
  // zwei Arme aus Licht liegen auf der nassen Straße
  ctx.save(); ctx.globalCompositeOperation = 'screen'; const zz = [3, 6, 10, 16, 24, 34, 46, 58, 68, 74];
  for (const side of [-1, 1]) {
    const v = 0.25 * Math.sin(t * 3.1 + side); const a = S9.pt(side * 0.62, 0.62, 2.2); const arm = (breit, bis) => { const z = zz.filter((q) => q <= bis); const m = (q) => side * (1.0 + 0.2 * q + v * (q / 60)); const hw = (q) => breit * (0.06 + 0.1 * q) * Math.sqrt(clamp((bis + 9 - q) / 26)); return [a, ...z.map((q) => P9(m(q) + hw(q), 0, q, D)), P9(m(bis + 4), 0, bis + 8, D), ...z.toReversed().map((q) => P9(m(q) - hw(q), 0, q, D))]; };
    const far = P9(side * 12, 0, 74, D); form(ctx, arm(1.5, 74), null, sh(...a, ...far, '#ffb861', 0.42, 0.7)); form(ctx, arm(0.95, 68), null, sh(...a, ...far, '#ffd894', 0.55, 0.9)); form(ctx, arm(0.42, 46), null, sh(...a, ...P9(side * 8, 0, 46, D), '#fff6d8', 0.7, 1.2));
  }
  ctx.restore();
  // Masten mit durchhängenden Leitungen
  const zm = (side) => nimm(8, (i) => i * 26 + (side > 0 ? 13 : 0) - (((D % 26) + 26) % 26) - 4).filter((z) => z > -4.6);
  for (const side of [-1, 1]) { const Z = zm(side); for (let i = 0; i < Z.length - 1; i++) for (const dx of [-0.8, 0.8]) { const L = nimm(11, (n) => { const u = n / 10; const z = 1 / mix(1 / (Z[i] + 9), 1 / (Z[i + 1] + 9), u) - 9; const w = (z - Z[i]) / 26; return P9(side * 7.6 + dx, 7.05 - 1.1 * 4 * w * (1 - w), z, D); }); strich(ctx, L, 'rgba(5,22,30,.75)', 2.6); } for (const z of Z.toReversed()) pfahl9(ctx, side * 7.6, z, D); }
  // die Tafel an der Grenze
  if (zl > -4.4 && zl < 150) { const k = S9.k(zl); const [x, y] = P9(6.4, 1.35, zl, D); for (const dx of [-1.5, 1.5]) form(ctx, rect(x + dx * k - 0.06 * k, y - 0.4 * k, 0.12 * k, 1.8 * k), '#0a2630', sh(x + dx * k - 0.06 * k, 0, x + dx * k + 0.06 * k, 0, '#ffd08a', 0.8)); ctx.drawImage(tafel9(), x - 2.5 * k, y - 1.9 * k, 5 * k, 1.84 * k); }
  ctx.save(); ctx.translate(2.2 * Math.sin(t * 5.3), 2.2 * Math.sin(t * 9.1)); steht(ctx, '709 wagen', (c) => wagen9(c, S9), { x: 660, y: 540, w: 600, h: 520 }); ctx.restore();
}
// 7.08 ⇒ 7.09: das Blatt dreht sich und legt sich als Fahrbahn hin, seine leeren Zeilen sind der Mittelstreifen
const nach709 = wird(['blatt', 'hand', 'worte', 'streifen'], (ctx, u, A, B, t, s) => {
  const e = q4(u); const Q0 = orte('7.08', blattQ8(), t, s); const D = weg9(t, s); const R1 = [P9(-4.2, 0, 160, D), P9(4.2, 0, 160, D), P9(4.2, 0, -5.4, D), P9(-4.2, 0, -5.4, D)];
  const Q = zug(Q0, R1, e); const kipp = s2(lin(0.1, 0.75, u));
  // der Tisch klappt nach links und rechts weg, dahinter liegt schon das Land
  legt(ctx, B, [0, 0], [0, 0]);
  const los = q4(lin(0.02, 0.8, u));
  for (const side of [-1, 1]) { const x = (y) => { const [p, q] = side < 0 ? [Q[0], Q[3]] : [Q[1], Q[2]]; return mix(p[0], q[0], (y - p[1]) / (q[1] - p[1])); }; drin(ctx, [[side < 0 ? -50 : W + 50, -20], [x(-20) + side * 1500 * los, -20], [x(H + 20) + side * 1500 * los, H + 20], [side < 0 ? -50 : W + 50, H + 20]], (c) => legt(c, A, [0, 0], [side * 1500 * los, 0])); }
  const da = 1 - s2(lin(0.62, 0.98, u)); blass(ctx, da, (c) => form(c, Q, '#0a1f29', sh(960, 0, 960, 600, '#2f626c', 0.5)));
  blass(ctx, 1 - kipp, (c) => { form(c, Q, '#b5a684', sh(Q[0][0], Q[0][1], Q[2][0], Q[2][1], '#f4ead0', 0.8)); });
  for (let i = 0; i < 10; i++) { const k = 9 - i; const z = k * 6 - (((D % 6) + 6) % 6) - 6; const L0 = orte('7.08', linie8(i), t, s); const L1 = strich9(Math.max(-5.6, z), D); const ziel = [L1[0], L1[3], L1[2], L1[1]]; const v = q4(lin(0.015 * i, 0.9 + 0.01 * i, u)); form(ctx, zug(L0, ziel, v), mixHex('#182c36', '#ffecbe', Math.round(kipp * 10) / 10)); }
}, { lead: 0.52, dur: 1.15, an: 0.12, aus: 0.1 });

// ══ 7.10 · dasselbe Haus von vorn: einer sitzt auf den Stufen und bleibt, über dem Dach ziehen die Sterne ══
const FEN10 = [1236, 372, 250, 214];
const haus710 = (c) => {
  // Haus: füllt links zwei Drittel, Giebel läuft aus dem Bild
  form(c, [[96, 900], [96, 250], [820, -190], [1590, 262], [1590, 900]], '#123844', sh(1700, 60, 900, 420, '#4a96a4', 0.55), sh(96, 0, 460, 0, '#051721', 0.8), sh(0, 930, 0, 560, '#07202a', 0.7));
  drin(c, [[96, 900], [96, 250], [820, -190], [1590, 262], [1590, 900]], (q) => { for (let y = -160; y < 900; y += 30) form(q, rect(90, y, 1510, 4), 'rgba(3,14,20,.45)'); });
  form(c, [[60, 268], [820, -200], [820, -146], [84, 306]], '#07202a'); form(c, [[820, -200], [1640, 282], [1616, 316], [820, -146]], '#0b2c37', sh(1640, 120, 1300, 180, '#a9dde0', 0.7));
  form(c, rect(1330, -10, 86, 190), '#0b2c37', sh(1420, 0, 1350, 0, '#7fc0c6', 0.6));
  for (const [x, y, w, h] of [[250, 372, 220, 214], [700, 40, 240, 180]]) { form(c, rect(x - 20, y - 20, w + 40, h + 44), '#1d4f5c', sh(x + w + 30, 0, x, 0, '#6fb2b8', 0.5)); form(c, rect(x, y, w, h), '#04121a', sh(x + w, y, x, y + h, '#2b6a78', 0.6)); form(c, rect(x + w / 2 - 6, y, 12, h), '#1d4f5c'); form(c, rect(x, y + h * 0.45, w, 11), '#1d4f5c'); }
  { const [x, y, w, h] = FEN10; form(c, rect(x - 22, y - 22, w + 44, h + 50), '#1d4f5c', sh(x + w + 30, 0, x, 0, '#7fc0c6', 0.6)); form(c, rect(x, y, w, h), '#04121a', sh(x + w, y, x, y + h, '#2b6a78', 0.7)); }
  // Stufen
  for (let i = 0; i < 4; i++) { const [y, w] = [660 + i * 62, 210 + i * 62]; form(c, rect(820 - w, y, 2 * w, 66), '#17424e', sh(820 + w, 0, 820 - w * 0.4, 0, '#5fa6a4', 0.45), sh(0, y + 70, 0, y + 16, '#061a23', 0.8)); form(c, rect(820 - w, y, 2 * w, 12), '#3f7f88', sh(820 + w, 0, 820, 0, '#bfe6e2', 0.7)); }
  // Vorgarten, Weg, Hecke, Briefkasten
  flaeche(c, '710 rasen', -60, 896, W + 120, 260, (x, y) => 0.14 + 0.3 * fall(x, y, 1760, 900, 700, 0.6), [[0, '#041119'], [0.4, '#0c2f39'], [1, '#3a7a80']]);
  form(c, [[560, 900], [1080, 900], [1420, 1160], [300, 1160]], '#133640', sh(1300, 900, 700, 1000, '#4a8d94', 0.4));
  form(c, (q) => blob(q, [[-80, 1160, 1], [-80, 800], [60, 752], [210, 790], [330, 880], [360, 1160, 1]]), '#05171f', sh(360, 780, 180, 900, '#3a7a80', 0.4));
};
function h710(ctx, t, s) {
  const o = s.r('7.10');
  steht(ctx, '710 himmel', (c) => flaeche(c, '710 himmel', -60, -60, W + 120, H + 120, (x, y) => 0.1 + 0.34 * fall(x, y, 1700, 900, 1100) + 0.4 * fall(x, y, 1740, 330, 620), [[0, '#030d15'], [0.4, '#0b2f3c'], [0.8, '#22626e'], [1, '#5fa6a4']]), { x: -60, y: -60, w: W + 120, h: H + 120 });
  // Sterne ziehen Bahnen um einen Punkt über dem Dach
  const lang = 0.02 + 0.5 * s2(lin(o - 0.6, s.r('7.11') + 0.3, t)); const start = 0.055 * (t - o); const random = prng(77); ctx.lineCap = 'round';
  for (let i = 0; i < 150; i++) { const [r, a, w] = [40 + 900 * random(), 6.283 * random(), 1.8 + 3 * random()]; const [x, y] = [1740 + r * Math.cos(a), 330 + r * Math.sin(a)]; const farbe = random() > 0.8 ? '#ffe0a4' : '#cfeef0'; if (x < 700 && y > 500) continue; ctx.strokeStyle = rgba(farbe, 0.85); ctx.lineWidth = w; ctx.beginPath(); ctx.arc(1740, 330, r, a + start, a + start + lang); ctx.stroke(); }
  steht(ctx, '710 haus', haus710, { x: -60, y: -210, w: W + 120, h: 1370 });
  haustuer(ctx, 820, 662, 420, { licht: 0, tag: 0.12, t });
  // im Haus geht ein Fenster an
  const an = s2(lin(s.w('changed') - 0.08, s.w('changed') + 0.5, t)) * (0.96 + 0.04 * Math.sin(t * 2.3)); const [x, y, w, h] = FEN10;
  if (an > 0 && !weg('fenster')) { blass(ctx, an, (c) => { fenster10(c); }); halo(ctx, x + w / 2, y + h / 2, 620, P.amber, 0.7 * an); form(ctx, [[x + 10, 900], [x + w + 60, 900], [x + w + 330, 1160], [x + 40, 1160]], null, sh(0, 890, 0, 1130, '#ffc878', 0.5 * an)); }
  form(ctx, rect(x + w / 2 - 6, y, 12, h), '#1d4f5c'); form(ctx, rect(x, y + h * 0.45, w, 11), '#1d4f5c');
  if (weg('leute')) return;
  // der eine Polizist, die Mütze auf dem Knie
  const [px, py] = [930, 906]; const hoch = 590; const licht = 0.25 + 0.7 * an;
  drin(ctx, rect(600, 716, 700, 250), (c) => wurf(c, px - 10, py - 60, hoch, [-250, -70], (q) => personF(q, 0, 0, 1000, { look: flatLook('#04121a'), sit: 1 }), 0.45));
  polizist(ctx, px, py, hoch, 'vorn', { t, sit: 1, muetze: false, arms: 'carry', loadW: 150, hold: 0.8, turn: 0.5 * s2(lin(s.w('one officer') - 0.5, s.w('one officer') + 0.5, t)) - 0.3, nod: -0.25 + 0.25 * s2(lin(s.w('changed') - 0.2, s.w('changed') + 0.6, t)), l: 0.35, r: licht, shade: 0.75 });
  scaled(ctx, px - 50, py - 0.3 * hoch, hoch / 1000 * 1.5, (c) => dienstmuetze(c, 0, 74, 'vorn', { l: 1, r: 0.9 * licht }), -0.12);
}
const fenster10 = (c, [x, y, w, h] = FEN10) => { form(c, rect(x, y, w, h), '#f0a850', orb(x + w * 0.5, y + h * 0.6, w * 0.8, '#ffe9b0', 0.95)); form(c, [[x, y], [x + w * 0.2, y], [x + w * 0.12, y + h], [x, y + h]], '#b8743c', sh(x + w * 0.2, 0, x, 0, '#ffd890', 0.5)); form(c, [[x + w, y], [x + w * 0.8, y], [x + w * 0.88, y + h], [x + w, y + h]], '#b8743c', sh(x + w * 0.8, 0, x + w, 0, '#ffd890', 0.5)); };
// 7.09 ⇒ 7.10: der Rückspiegel senkt sich ins Bild, darin steht das Haus. Die Kamera geht hinein
const spiegel9 = (cx, cy, b, h) => { const n = 96; const r = h * 0.42; return resample(nimm(48, (i) => { const a = (i / 48) * 6.2832 - 1.5708; const ec = (v) => Math.sign(v) * Math.abs(v) ** 0.38; return [cx + (b / 2) * ec(Math.cos(a)), cy + (h / 2) * ec(Math.sin(a))]; }).concat([[cx, cy - h / 2]]), n).slice(0, n); void r; };
const nach710 = wird(null, (ctx, u, A, B) => {
  const ab = xo(lin(0, 0.42, u)); const e = q4(lin(0.3, 1, u)); const [b0, h0] = [620, 206];
  const [cx, cy] = [mix(960, 960, e), mix(mix(-260, 330, ab), 540, e)]; const g = Math.exp(mix(0, Math.log(5.9), e)); const loch = spiegel9(cx, cy, b0 * g, h0 * g * mix(1, 1.15, e));
  legt(ctx, A, [960, 420], [960, 420 + 90 * e], 1 + 0.35 * e);
  blass(ctx, 0.35 * ab, (c) => form(c, rect(-10, -10, W + 20, H + 20), '#030d14'));
  if (e < 0.9) { form(ctx, limb7([[cx, -60], [cx, cy - (h0 * g) / 2 + 10]], [22, 16]), '#0a1a22', sh(cx + 24, 0, cx - 10, 0, '#8a7a5a', 0.6)); form(ctx, loch.map(([x, y]) => [cx + (x - cx) * (1 + 36 / (b0 * g)) , cy + (y - cy) * (1 + 40 / (h0 * g)) + 5]), '#0a1a22', sh(cx, cy + h0 * g, cx, cy, '#c99a5e', 0.6)); }
  const k = Math.max((b0 * g) / (W + 60), (h0 * g) / (H + 60)); drin(ctx, loch, (c) => legt(c, B, [960, 540], [cx, cy], Math.max(1 * e + (1 - e) * k, Math.min(1, k))));
  if (e < 0.95) blass(ctx, 0.5 * (1 - e), (c) => drin(c, loch, (q) => form(q, [[cx - 200 * g, cy - 130 * g], [cx - 90 * g, cy - 130 * g], [cx - 190 * g, cy + 130 * g], [cx - 300 * g, cy + 130 * g]], 'rgba(190,232,232,.25)')));
}, { lead: 0.62, dur: 1.25, an: 0.02, aus: 0.14 });

// ══ 7.11, 7.12 · Nashville 1994: ein Pinsel schreibt auf das Milchglas, ein Schild wird angeschraubt, alles andere rollt hinaus ══
const GLAS11 = [520, 70, 880, 560];
const tuer711 = (c) => {
  flaeche(c, '711 flur', -60, -60, W + 120, H + 120, (x, y) => 0.12 + 0.36 * fall(x, y, 960, 380, 820, 0.9), [[0, '#041019'], [0.35, '#0d3340'], [0.7, '#2c5c62'], [1, '#a8905e']]);
  for (const x of [120, 1760]) { form(c, rect(x - 90, 220, 180, 260), '#0a2832'); form(c, rect(x - 78, 232, 156, 236), '#1d4a54', sh(x < 960 ? x + 90 : x - 90, 0, x, 0, '#c99a5e', 0.5)); for (let k = 0; k < 6; k++) form(c, rect(x - 58, 262 + k * 32, 116 - 30 * (k % 2), 8), 'rgba(200,226,220,.35)'); }
  form(c, rect(-60, 800, W + 120, 300), '#0a2832', sh(960, 800, 960, 1000, '#2c5c62', 0.5)); form(c, rect(-60, 794, W + 120, 14), '#b98a50', sh(-60, 0, 700, 0, '#1a2a2c', 0.8), sh(1980, 0, 1200, 0, '#1a2a2c', 0.8));
  // Türblatt aus Holz mit großer Scheibe
  form(c, rect(400, -60, 1120, 1240), '#2c1a14'); form(c, rect(440, -60, 1040, 1240), HZ.grund, sh(440, 0, 700, 0, HZ.hell, 0.6), sh(1500, 0, 1240, 0, HZ.dunkel, 0.8), sh(0, 1140, 0, 760, HZ.tief, 0.7));
  const random = prng(11); for (let i = 0; i < 46; i++) { const [x, y] = [446 + 1024 * random(), 640 + 480 * random()]; strich(c, spline([[x, y], [x + 4 * random(), y + 90], [x + 2, y + 200]], 6), 'rgba(40,18,10,.3)', 2 + 2 * random()); }
  const [x, y, w, h] = GLAS11; form(c, rect(x - 26, y - 26, w + 52, h + 52), HZ.dunkel, sh(0, y + h + 30, 0, y + h - 10, HZ.hell, 0.8), sh(x + w + 30, 0, x + w, 0, HZ.licht, 0.5));
  flaeche(c, '711 glas', x, y, w, h, (px, py) => 0.42 + 0.52 * fall(px, py, 960, 420, 520, 0.8), [[0, '#8a5a34'], [0.4, '#c98a4a'], [0.7, '#f2c07c'], [1, '#fff0c8']]);
  form(c, (q) => q.roundRect(560, 700, 0, 0, 0), HZ.dunkel); form(c, circlePts(500, 760, 44, 30), '#7a4a1c', orb(486, 742, 46, '#ffe8a8', 0.95)); form(c, circlePts(500, 870, 13, 20), '#1a0d0a');
  form(c, rect(600, 960, 720, 220), HZ.dunkel, sh(0, 950, 0, 1010, HZ.tief, 0.7), sh(0, 1180, 0, 1040, HZ.grund, 0.6));
};
const wagen711 = () => art('s7 711 aktenwagen', 900, 620, (c) => { // Akten und jemand, der schiebt: nur als Umriss hinter dem Glas
  const f = '#6b4428'; form(c, rect(60, 420, 520, 18), f); form(c, rect(60, 230, 520, 14), f); for (const x of [70, 560]) form(c, rect(x, 190, 14, 330), f); for (const x of [110, 520]) form(c, circlePts(x, 540, 34, 24), f);
  const random = prng(3); for (const y of [418, 228]) for (let x = 90; x < 545;) { const [w, h] = [20 + 18 * random(), 90 + 60 * random()]; form(c, rect(x, y - h, w - 3, h), f); x += w; }
  personS(c, 720, 640, 640, { look: flatLook(f), flip: true, arms: 'pull', amp: 0.7, ph: 0.2 });
}, 0.5);
function h711(ctx, t, s) {
  steht(ctx, '711 tuer', tuer711, { x: -60, y: -60, w: W + 120, h: H + 120 });
  const [gx, gy, gw, gh] = GLAS11; const o2 = s.r('7.12');
  halo(ctx, 960, 380, 900, '#ffcf86', 0.3 + 0.05 * Math.sin(t * 1.3));
  // hinter dem Glas: alles andere wird hinausgerollt
  drin(ctx, rect(gx, gy, gw, gh), (c) => {
    const u = lin(o2 + 0.1, s.r('7.13') + 0.2, t); for (const [d, a] of [[0, 0.42], [900, 0.34]]) { const x = 1500 - 1900 * u * 1.35 + d; c.save(); c.globalAlpha *= a; for (const v of [-7, 0, 7]) { c.globalAlpha *= 0.72; c.drawImage(wagen711(), x + v, 120 + v * 0.6 + 4 * Math.sin(t * 9 + d), 900, 620); } c.restore(); }
    for (let k = 0; k < 7; k++) form(c, rect(gx + 40 + k * 134, gy, 34, gh), 'rgba(255,246,214,.09)');
  });
  const nash = s2(lin(s.w('Nashville') - 0.2, s.w('Nashville') + 0.3, t));
  if (!weg('worte')) {
    drin(ctx, rect(gx, 100, gw, 190), (c) => { type(c, 'NASHVILLE', 965, 262 + 180 * (1 - xo(nash)) * (nash < 1 ? 1 : 0), { size: 158, align: 'center', sp: 8, color: 'rgba(120,66,24,.45)' }); type(c, 'NASHVILLE', 960, 256 + 180 * (1 - xo(nash)) * (nash < 1 ? 1 : 0), { size: 158, align: 'center', sp: 8, color: '#17333d', a: Math.min(1, nash * 4) }); });
    // 1994: die Ziffern erscheinen, wo der Pinsel war
    const u = lin(s.w('nineteen') + 0.32, s.w('ninety-four') + 0.85, t); let rest = u * JAHR11.lang; let spitze = null;
    const spur = []; for (const { line, l } of JAHR11.zuege) { if (rest <= 0) break; const v = clamp(rest / l); const n = Math.max(2, Math.ceil(v * (line.length - 1)) + 1); spur.push(line.slice(0, n)); spitze = line[Math.min(n, line.length) - 1]; rest -= l; }
    if (spur.length) { const bild = u >= 1 ? jahr11() : foto('jahr11', (c) => { for (const L of spur) strich(c, L, '#fff', 66); c.globalCompositeOperation = 'source-in'; c.drawImage(jahr11(), 0, 0, W, H); }); ctx.drawImage(bild, 0, 0, W, H); }
    const da = s2(lin(s.w('nineteen') + 0.02, s.w('nineteen') + 0.36, t)) * (1 - c3i(lin(s.w('ninety-four') + 0.95, s.w('ninety-four') + 1.5, t)));
    if (da > 0) { const [px, py] = spitze ?? JAHR11.zuege[0].line[0]; const [x, y] = [px + 420 * (1 - da), py + 620 * (1 - da)]; ctx.drawImage(art('s7 711 hand', 900, 900, (c) => { form(c, limb7([[210, 190], [470, 330]], [9, 15]), HZ.grund, sh(200, 170, 330, 290, HZ.licht, 0.8)); form(c, limb7([[196, 182], [236, 204]], [13, 16]), '#c9a35c'); form(c, (q) => blob(q, [[150, 156, 1], [204, 168], [212, 198], [186, 204]]), '#17333d'); const o = { pose: POSE.fine, side: 'right', yaw: 300, roll: -38, look: MALER, l: 0.8, r: 0.2, top: 0.4, shade: 0.7, elbow: [760, 1000] }; const [ax, ay] = aim([330, 250], 'index', 360, o); hand(c, ax, ay, 360, o); }, 1), x - 150, y - 156); }
  }
  // das Schild
  const ein = xo(lin(s.w('violence') - 0.25, s.w('violence') + 0.25, t));
  if (ein > 0.01) {
    const y = mix(1160, 706, ein); form(ctx, (q) => q.roundRect(580 + 8, y + 12, 760, 144, 12), 'rgba(18,8,6,.55)'); form(ctx, (q) => q.roundRect(580, y, 760, 144, 12), '#c9a052', sh(560, y - 20, 1000, y + 90, '#fff0b8', 0.8), sh(1350, y + 160, 1000, y + 60, '#7a4a1c', 0.8)); form(ctx, (q) => q.roundRect(594, y + 14, 732, 116, 8), '#b88a3e', sh(594, y, 960, y + 100, '#f4d68c', 0.7));
    type(ctx, 'VIOLENCE AT HOME', 960, y + 100, { size: 78, align: 'center', color: '#1b2c30', sp: 3 });
    [[606, 72], [1314, 72]].forEach(([x, dy], i) => { const fest = s2(lin(s.w('violence') + 0.2 + i * 0.3, s.w('violence') + 0.75 + i * 0.3, t)); if (fest <= 0) return; ctx.save(); ctx.translate(x, y + dy); ctx.globalAlpha *= Math.min(1, fest * 2.5); ctx.scale(mix(1.9, 1, fest), mix(1.9, 1, fest)); ctx.rotate(fest * 7 + i); form(ctx, circlePts(0, 0, 15, 20), '#8fa6a4', sh(-15, -15, 6, 6, '#f2fbf6', 0.9)); form(ctx, rect(-11, -2.4, 22, 4.8), '#16282c'); ctx.restore(); });
  }
}
const MALER = dress(['#3f6a78', '#ffe0b0', '#1b3640'], 'brown', { hair: '#17131f' });
const ZIFFER11 = [742, 886, 1030, 1174];
const jahr11 = () => art('s7 711 jahr', W, H, (c) => ['1', '9', '9', '4'].forEach((z, i) => { type(c, z, ZIFFER11[i] + 6, 566, { size: 250, align: 'center', color: 'rgba(120,66,24,.4)' }); type(c, z, ZIFFER11[i], 560, { size: 250, align: 'center', color: '#17333d' }); }), 1.1);
const JAHR11 = (() => {
  const neun = [[56, 44], [10, 8], [-44, 34], [-46, 96], [6, 116], [54, 72], [50, 120], [10, 180], [-34, 176]];
  const z = [[[-34, 40], [4, 10], [2, 100], [0, 188]], neun, neun, [[24, 10], [-56, 128], [66, 130]], [[30, 60], [28, 188]]].map((p, i) => spline(p.map(([x, y]) => [x + ZIFFER11[Math.min(i, 3)], y + 372]), 30));
  const zuege = z.map((line) => ({ line, l: line.reduce((sum, p, i) => (i ? sum + Math.hypot(p[0] - line[i - 1][0], p[1] - line[i - 1][1]) : 0), 0) + 60 })); return { zuege, lang: zuege.reduce((a, b) => a + b.l, 0) };
})();
// 7.10 ⇒ 7.11: das helle Fenster kommt näher und ist die Milchglasscheibe der Bürotür
const nach711 = wird(['fenster', 'leute'], (ctx, u, A, B, t, s) => {
  const [x, y, w, h] = FEN10; const von = orte('7.10', rect(x, y, w, h), t, s); const [gx, gy, gw, gh] = GLAS11; const nach = orte('7.11', rect(gx, gy, gw, gh), t, s);
  const e = q4(u); const Q = zug(von, nach, e); const k = (Q[1][0] - Q[0][0]) / (von[1][0] - von[0][0]); const m = [(von[0][0] + von[1][0]) / 2, (von[0][1] + von[2][1]) / 2]; const z = [(Q[0][0] + Q[1][0]) / 2, (Q[0][1] + Q[2][1]) / 2];
  legt(ctx, A, m, z, k);
  // die Tür wächst als Rahmen um die Scheibe herum
  const kb = (Q[1][0] - Q[0][0]) / (nach[1][0] - nach[0][0]); const mb = [(nach[0][0] + nach[1][0]) / 2, (nach[0][1] + nach[2][1]) / 2]; const r = mix(20, 1500, c3i(lin(0.12, 0.92, u)) * 0.999 + 0.001);
  drin(ctx, rect(Q[0][0] - r, Q[0][1] - r, Q[1][0] - Q[0][0] + 2 * r, Q[2][1] - Q[0][1] + 2 * r), (c) => { legt(c, B, mb, z, Math.max(kb, 0.2)); });
  const alt = 1 - s2(lin(0.25, 0.7, u)); blass(ctx, alt, (c) => fenster10(c, [Q[0][0], Q[0][1], Q[1][0] - Q[0][0], Q[2][1] - Q[0][1]])); blass(ctx, 1 - s2(lin(0.1, 0.45, u)), (c) => { form(c, rect(z[0] - 6 * k, Q[0][1], 12 * k, Q[2][1] - Q[0][1]), '#1d4f5c'); form(c, rect(Q[0][0], mix(Q[0][1], Q[2][1], 0.45), Q[1][0] - Q[0][0], 11 * k), '#1d4f5c'); });
  halo(ctx, z[0], z[1], 620 * k ** 0.4, P.amber, 0.7 * (1 - e));
}, { lead: 0.95, dur: 1.1, an: 0.1, aus: 0.12 });

// ══ 7.13 · zwanzig Telefone, überall derselbe Anruf, überall hebt sofort jemand ab ══
const S13 = stage({ x: 0, h: 3.1, d: 4.35, yh: 118, f: 1290 });
const PLATZ13 = nimm(20, (i) => ({ x: ((i % 5) - 2) * 1.42, z: Math.floor(i / 5) * 1.62, r: Math.floor(i / 5), c: i % 5 }));
const LEUTE13 = nimm(20, (i) => { const c = crowd(i * 3 + 1); return { look: dress([['#2b4a5c', '#d9eef0', '#122530'], ['#33566a', '#e4f2ea', '#162b38'], ['#264250', '#ffe0ae', '#10212b']][i % 3], ['light', 'deep', 'tan', 'brown'][(i * 3 + (i >> 2)) % 4], { hair: ['#17131f', '#4a3020', '#2a1a2e', '#6b4326', '#11131f'][i % 5], jaw: 0.88 + 0.04 * (i % 4) }), hair: c.hair }; });
const ab13 = (i, t, s) => lin(s.w('were') - 0.1 + 0.052 * ((i * 7) % 20), s.w('were') + 0.42 + 0.052 * ((i * 7) % 20), t);
/** Tischtelefon: Mitte unten bei 0/0, 1000 breit. liegt = der Hörer liegt auf */
const apparat13 = (c, liegt) => { form(c, (q) => blob(q, [[-430, 0, 1], [-400, -150], [-250, -330], [250, -330], [400, -150], [430, 0, 1]]), '#1d5360', sh(-300, -380, 100, -60, '#8cd0d2', 0.8), sh(460, 40, 120, -120, '#04161f', 0.8)); form(c, (q) => q.ellipse(0, -170, 150, 104, 0, 0, 7), '#0a2832', sh(150, -80, 0, -170, '#5fa6a4', 0.5)); for (let k = 0; k < 10; k++) form(c, (q) => q.arc(98 * Math.cos(k * 0.62), -170 + 68 * Math.sin(k * 0.62), 17, 0, 7), '#cfe6de'); if (liegt) hoerer13(c, 0, -400, 0); };
const hoerer13 = (c, x, y, rot, g = 1) => { c.save(); c.translate(x, y); c.rotate(rot); c.scale(g, g); form(c, (q) => blob(q, [[-420, 60, 1], [-430, -30], [-330, -84], [0, -104], [330, -84], [430, -30], [420, 60, 1], [250, 62, 1], [230, 0], [0, -24], [-230, 0], [-250, 62, 1]]), '#123d49', sh(-200, -130, 0, 0, '#9fdadb', 0.9)); c.restore(); };
const mensch13 = (c, i, u, t) => { // sitzt hinter dem Tisch, hebt den Hörer ans Ohr. 0/0 = Boden, 1000 hoch
  const L = LEUTE13[i]; const side = i % 3 === 0 ? -1 : 1; const e = s2(u);
  personF(c, 0, 0, 1000, { ...L, t, sit: 1, arms: 'none', turn: -side * 0.3 * e, nod: mix(-0.5, 0.05, e), l: 0.8, r: 0.35, shade: 0.7 });
  const sink = 214; const [hx, hy] = [side * mix(150, 80, e), mix(-430, -905 + sink, e)];
  for (const sd of [-1, 1]) { const greift = sd === side; const W0 = greift ? [hx + side * 26, hy + 60] : [sd * 120, -424]; const el = greift ? [side * mix(196, 214, e), mix(-520, -520, e)] : [sd * 190, -500]; const arm = limb7([[sd * 104, -768 + sink], el, W0], [48, 31]); form(c, arm, L.look.coat[0], sh(sd * 260, el[1], sd * 130, el[1], L.look.coat[1], sd < 0 ? 0.7 : 0.4), sh(sd * 40, -600, sd * 150, -560, L.look.coat[2], 0.7)); form(c, circlePts(W0[0] - side * (greift ? 14 : 0), W0[1] - (greift ? 40 : -8), 32, 16), L.look.skin[0], sh(W0[0] - 40, W0[1] - 60, W0[0], W0[1] - 20, L.look.skin[1], 0.6)); }
  if (u > 0) hoerer13(c, hx + side * 14 * e, hy, mix(0, side * 1.32, e), 0.29);
};
const tisch13 = (c) => { form(c, [[-0.66, -0.74], [0.66, -0.74], [0.6, -0.9], [-0.6, -0.9]].map(([x, y]) => [x * 1000, y * 1000]), HZ.grund, sh(-600, -900, 200, -760, HZ.licht, 0.75)); form(c, rect(-660, -742, 1320, 60), HZ.dunkel, sh(-660, 0, 0, 0, HZ.hell, 0.6)); form(c, rect(-620, -684, 1240, 684), '#0d2f3b', sh(-620, -600, 100, -400, '#2f6f7a', 0.6), sh(0, 0, 0, -400, '#04141c', 0.7)); form(c, rect(-560, -620, 1120, 520), null, sh(560, -100, 0, -400, '#061c26', 0.6)); };
const HOCH13 = 1.62;
function h713(ctx, t, s) {
  steht(ctx, '713 saal', (c) => { flaeche(c, '713 boden', -60, -60, W + 120, H + 120, (x, y) => 0.1 + 0.46 * fall(x, y, 960, 420, 900, 0.7), [[0, '#04121a'], [0.35, '#0c2f3a'], [0.7, '#2c5c62'], [1, '#c99a5e']]); form(c, rect(-60, -60, W + 120, 210), '#0a2832', sh(960, 160, 960, 0, '#3a6a6c', 0.6)); for (let x = 90; x < W; x += 300) { form(c, rect(x, -40, 190, 130), '#e2ab62', orb(x + 95, 60, 150, '#ffe9b4', 0.9)); form(c, rect(x + 90, -40, 9, 130), '#0a2832'); } });
  for (let r = 3; r >= 0; r--) for (let c = 0; c < 5; c++) {
    const i = r * 5 + c; const P0 = PLATZ13[i]; const k = S13.k(P0.z); const [x, y] = S13.pt(P0.x, 0, P0.z); const u = ab13(i, t, s); const [, yb] = S13.pt(P0.x, 0, P0.z + 0.42); const kb = S13.k(P0.z + 0.42);
    // Mensch, ruhig als fertiges Bild
    const hoch = HOCH13 * kb; const dichte = 1; const bild = (e) => art(`s7 713 mensch ${i} ${e}`, 640, 760, (q) => scaled(q, 320, 750, 0.7, (g) => mensch13(g, i, e, 838)), dichte);
    if (u <= 0 || u >= 1) { const g = hoch / 1000 / 0.7; ctx.drawImage(bild(u <= 0 ? 0 : 1), x + (x - 960) * (kb / k - 1) - 320 * g, yb - 750 * g + 1.2 * Math.sin(t * 1.7 + i), 640 * g, 760 * g); } else scaled(ctx, x + (x - 960) * (kb / k - 1), yb, hoch / 1000, (g) => mensch13(g, i, u, 838));
    ctx.drawImage(art('s7 713 tisch', 1400, 960, (g) => { g.translate(700, 930); tisch13(g); }, 0.35 + 0.12 * (3 - r)), x - 0.7 * k, y - 0.93 * k, 1.4 * k, 0.96 * k);
    // Telefon mit seinem Rufzeichen: überall dasselbe Oberlicht
    const px = x + 0.22 * k * (i % 3 === 0 ? -1 : 1); const py = y - 0.79 * k; const ruf = 1 - u; const wackel = ruf > 0.99 ? 0.035 * Math.sin(t * 46) * (Math.sin(t * 9) > -0.3 ? 1 : 0) : 0;
    ctx.save(); ctx.translate(px, py); ctx.rotate(wackel); ctx.drawImage(art(`s7 713 apparat ${u <= 0}`, 1000, 560, (g) => { g.translate(500, 540); apparat13(g, u <= 0); }, 0.45), -0.17 * k, -0.184 * k, 0.34 * k, 0.19 * k); ctx.restore();
    const lx = x - 0.36 * k * (i % 3 === 0 ? -1 : 1); const ly = y - 0.8 * k; halo(ctx, lx, ly - 0.05 * k, 0.42 * k, P.amber, 0.55 + 0.35 * (u > 0 ? 1 : 0.5 + 0.5 * Math.sin(t * 9)));
    ctx.drawImage(art('s7 713 zeichen', 200, 120, (g) => { form(g, [...nimm(25, (n) => [100 + 92 * Math.cos(Math.PI * (1 + n / 24)), 108 + 92 * Math.sin(Math.PI * (1 + n / 24))])], '#5a3a22'); for (let n = 0; n < 11; n++) { const [a, b] = [Math.PI * (1 + (n + 0.1) / 11), Math.PI * (1 + (n + 0.9) / 11)]; form(g, [[100 + 28 * Math.cos(a), 104 + 28 * Math.sin(a)], [100 + 84 * Math.cos(a), 104 + 84 * Math.sin(a)], [100 + 84 * Math.cos(b), 104 + 84 * Math.sin(b)], [100 + 28 * Math.cos(b), 104 + 28 * Math.sin(b)]], '#ffdc8c'); } }, 1), lx - 0.1 * k, ly - 0.11 * k, 0.2 * k, 0.12 * k);
  }
  if (!weg('kabel')) for (const i of [1, 3]) { const L = schnur13(i, t, s); strich(ctx, L.map(([x, y]) => [x + 5, y + 6]), 'rgba(2,10,14,.5)', 9); strich(ctx, L, i === 1 ? '#9fdadb' : '#ffd08a', 8); }
}
/** Die beiden vorderen Schnüre fallen in Windungen über die Tischkante */
const schnur13 = (i, t, s, glatt = 0) => { const { x } = PLATZ13[i]; const [px, py] = ort('7.13', S13.pt(x + 0.3 * (i === 1 ? 1 : -1), 0.72, 0), t, s); return nimm(181, (n) => { const u = n / 180; const w = 11 * (1 - glatt) * clamp(u * 8); return [px + w * Math.cos(u * 105) + 16 * Math.sin(u * 3 + t), py + u * 520 + w * 0.8 * Math.sin(u * 105)]; }); };
// 7.12 ⇒ 7.13: die Tür geht nach innen auf, die Scheibe dreht sich zur Seite, dahinter liegt der Saal
const nach713 = wird(null, (ctx, u, A, B, t, s) => {
  const auf = q4(lin(0, 0.88, u)); const q = orte('7.11', rect(440, -60, 1040, 1240), t, s); const [x0, x1, y0, y1] = [q[0][0], q[1][0], q[0][1], q[2][1]];
  const g = mix(1, 2.1, c3i(lin(0.25, 1, u))); const m = [(x0 + x1) / 2, 480]; const X = (x) => 960 + (x - m[0]) * g; const Y = (y) => 480 + (y - 480) * g;
  legt(ctx, A, m, [960, 480], g);
  drin(ctx, rect(X(x0), -20, X(x1) - X(x0), H + 40), (c) => legt(c, B, [960, 480], [960, 480], mix(1.12, 1, s2(u))));
  const a = auf * 1.45; const breit = Math.cos(a) * (X(x1) - X(x0)); const tief = 0.2 * Math.sin(a); // Angel links
  if (breit > 6) for (let i = 0; i < 40; i++) { const [v0, v1] = [i / 40, (i + 1) / 40]; const k = (v) => 1 - tief * v; const [sx0, sx1] = [X(x0) + breit * v0 * k(v0), X(x0) + breit * v1 * k(v1)]; const h = (y1 - y0) * g * k(v0); ctx.drawImage(A, mix(x0, x1, v0), 0, (x1 - x0) / 40, H, sx0, 480 - 480 * g * k(v0), sx1 - sx0 + 1, H * g * k(v0)); void h; }
  if (auf > 0.02 && breit > 6) form(ctx, rect(X(x0) + breit * (1 - tief), 480 - 480 * g * (1 - tief) - 60, 22 * Math.sin(a) * g, H * g + 60), HZ.dunkel, sh(X(x0) + breit * (1 - tief) + 30, 0, X(x0) + breit * (1 - tief), 0, HZ.licht, 0.7));
}, { lead: 0.45, dur: 1.05, an: 0.06, aus: 0.08 });
// ══ 7.14 bis 7.16 · ein Haus im Schnitt: oben hebt sich das Dach, unten senkt sich die Kellertreppe auf die halbe Höhe ══
const X14 = [250, 1640]; const BODEN14 = 560; const GRUND14 = 980;
const dach14 = (r) => nimm(61, (i) => { const u = i / 60; return [mix(X14[0] - 60, X14[1] + 60, u), mix(424, 470 - 290 * u ** 1.25 - 14 * Math.sin(u * 9) * (1 - u), r)]; });
const STUFEN14 = 9; const TB14 = 118; const TX14 = 330;
const stufe14 = (i, d) => { const u = (i + 1) / STUFEN14; return BODEN14 + 210 * u * s2(clamp(d * 1.7 - 0.7 * u)); }; // endet genau auf der halben Höhe
const stand14 = (x, d) => { const i = Math.floor((x - TX14) / TB14); const f = (x - TX14) / TB14 - i; const y = (k) => (k < 0 ? BODEN14 : stufe14(Math.min(STUFEN14 - 1, k), d)); return mix(y(i), y(i + 1), s2(lin(0.55, 1, f))); };
const treppe14 = (d) => { const L = [[X14[0] - 60, BODEN14], [TX14, BODEN14]]; for (let i = 0; i < STUFEN14; i++) { const y = stufe14(i, d); L.push([TX14 + i * TB14, y], [TX14 + (i + 1) * TB14, y]); } L.push([X14[1] + 60, L.at(-1)[1]]); return L; };
const D14 = (t, s) => ({ r: s2(lin(s.w('total number') - 0.1, s.w('record') + 0.15, t)), d: lin(s.w('home fell') - 0.1, s.w('half') + 0.35, t) });
function h714(ctx, t, s) {
  const { r: hebt, d } = D14(t, s); const D = dach14(hebt); const T = treppe14(d);
  steht(ctx, '714 himmel', (c) => { flaeche(c, '714 himmel', -60, -60, W + 120, H + 120, (x, y) => 0.12 + 0.55 * fall(x, y, 1500, 420, 900, 0.7), NASS); const random = prng(714); for (let x = -60; x < W + 60; x += 80 + 50 * random()) form(c, rect(x, 420 - 160 * random(), 74 + 40 * random(), 260), '#0c2f3b', sh(x + 90, 300, x, 460, '#2f7a84', 0.35)); });
  // Haus: Wände, kaltes Dachgeschoss
  const innen = [...D.map(([x, y]) => [clamp(x, X14[0], X14[1]), y + 16]), [X14[1], BODEN14 + 20], [X14[0], BODEN14 + 20]];
  form(ctx, innen, '#14414e', sh(1640, 200, 700, 520, '#5fa6b0', 0.6), sh(250, 560, 600, 400, '#061a23', 0.7));
  drin(ctx, innen, (c) => { // Balken, Fenster, Kisten unterm Dach
    for (let i = 0; i < 9; i++) { const x = X14[0] + 60 + i * 164; form(c, rect(x, 100, 16, 470), '#0c2d38', sh(x + 18, 0, x, 0, '#7fc0c6', 0.4)); }
    for (const x of [1100, 1428]) { const y = mix(470, D[Math.round(((x - 190) / 1510) * 60)][1] + 82, hebt); form(c, rect(x - 62, y, 124, 108), '#0a2731'); form(c, rect(x - 52, y + 10, 104, 88), '#9fd6da', sh(x - 60, y + 110, x + 40, y, '#3f8792', 0.8)); form(c, rect(x - 4, y + 10, 8, 88), '#0a2731'); }
    for (const [x, w, h] of [[420, 90, 60], [500, 70, 84], [820, 120, 54]]) { form(c, rect(x, BODEN14 - h, w, h), '#0f3440', sh(x + w, 0, x, 0, '#4a96a4', 0.6)); form(c, rect(x, BODEN14 - h, w, 9), '#2f7a84'); }
  });
  // Keller: warmes Licht, die Stufen sind Holz bis zum Grund
  const keller = [[X14[0], BODEN14 + 10], [X14[1], BODEN14 + 10], [X14[1], GRUND14], [X14[0], GRUND14]];
  form(ctx, rect(-60, BODEN14, W + 120, 620), '#0a1d24', sh(960, 540, 960, 760, '#17404a', 0.7));
  steht(ctx, '714 steine', (c) => { const random = prng(41); for (let i = 0; i < 90; i++) { const [x, y] = [-40 + 2000 * random(), 590 + 480 * random()]; form(c, circlePts(x, y, 6 + 22 * random(), 9).map(([a, b]) => [a, y + (b - y) * 0.6]), 'rgba(74,150,164,.13)'); } });
  form(ctx, keller, '#3a2a22', orb(1240, 640, 760, '#f0b060', 0.95), sh(250, 0, 420, 0, '#160d0e', 0.8));
  drin(ctx, keller, (c) => fugen(c, X14[0], BODEN14, X14[1] - X14[0], 430, 92, 40, 'rgba(24,12,10,.35)', 3));
  for (let i = 0; i < STUFEN14; i++) { const [x, y] = [TX14 + i * TB14, stufe14(i, d)]; form(ctx, rect(x, y, TB14, GRUND14 - y), mixHex(HZ.dunkel, HZ.grund, 0.35 + 0.07 * i), sh(x + TB14, y, x - 20, y + 200, HZ.hell, 0.55), sh(0, GRUND14, 0, y + 80, HZ.tief, 0.75)); form(ctx, rect(x - 7, y, TB14 + 7, 17), HZ.hell, sh(x + TB14, 0, x, 0, HZ.licht, 0.9)); }
  { const y = stufe14(STUFEN14 - 1, d); form(ctx, rect(TX14 + STUFEN14 * TB14, y, X14[1] - TX14 - STUFEN14 * TB14, GRUND14 - y), '#4d3122', sh(1500, y, 1500, y + 180, HZ.hell, 0.7)); form(ctx, rect(X14[0], BODEN14, TX14 - X14[0], GRUND14 - BODEN14), HZ.dunkel, sh(0, GRUND14, 0, BODEN14 + 100, HZ.tief, 0.8)); }
  form(ctx, rect(-60, GRUND14, W + 120, 200), '#07161c');
  // die Kellertür am Fuß der Treppe
  const yt = stufe14(STUFEN14 - 1, d); drin(ctx, keller, (c) => { form(c, rect(1500, yt - 196, 116, 196), '#1d1110'); form(c, rect(1510, yt - 186, 96, 186), '#0c2a34', sh(1510, 0, 1600, 0, '#4a96a4', 0.6)); });
  // Lampe
  strich(ctx, [[1240, BODEN14 + 10], [1240, 612]], '#120b0b', 5); form(ctx, [[1204, 640], [1222, 610], [1258, 610], [1276, 640]], '#1b5767', sh(1200, 600, 1250, 640, '#8cd0d2', 0.7)); halo(ctx, 1240, 652, 260, '#ffdf9c', 0.75);
  // die Decke dazwischen und das Dach
  form(ctx, rect(X14[0] - 30, BODEN14 - 9, TX14 - X14[0] + 30, 20), '#c9a35c');
  if (!weg('linien')) { dachlinie14(ctx, D); treppenlinie14(ctx, T); }
  if (weg('leute')) return;
  // Leute: die Treppe sinkt, wo sie gehen. Zuerst geht nur die Einheit hinunter, dann sieht man, wer noch alles auf den Stufen steht
  const alle = lin(s.r('7.16') - 0.1, s.r('7.16') + 0.9, t); const h = 236; const vorn = mix(392, 1090, s2(lin(s.w('home fell') - 0.35, s.w('half') + 0.55, t))) + 70 * s2(lin(s.r('7.16'), s.r('7.17'), t)); const tempo = 4 * (() => { const u = lin(s.w('home fell') - 0.35, s.w('half') + 0.55, t); return u * (1 - u); })();
  const wer = [[0, null, null, 0], [-190, dress(['#6d4a86', '#ffdca4', '#33213f'], 'brown', { hair: '#17131f' }), 'bun', 1], [-380, dress(['#5d7038', '#ffe3a0', '#2c3a22'], 'deep', { hair: '#0c0f22' }), 'short', 1], [-560, dress(['#2f7a80', '#ffe6b0', '#174b57'], 'tan', { hair: '#6b4326' }), 'bob', 1]];
  for (const [dx, look, hair, spaet] of wer.toReversed()) { const e = spaet ? c3o(lin(s.r('7.16') - 0.1, s.r('7.16') + 1.3, t)) : 1; if (e <= 0) continue; const x = spaet ? mix(X14[0] - 80 + dx * 0.4, vorn + dx, e) : vorn + dx; if (x < X14[0] - 90) continue; const y = stand14(Math.max(x, X14[0] + 40), d); const o = { t, arms: 'down', nod: 0.12, ph: schritt(x, h), amp: 0.75 * (spaet ? 1 - e : clamp(tempo)), l: 0.4, r: 0.9, shade: 0.7 }; drin(ctx, rect(X14[0] + 6, 0, X14[1] - X14[0], H), (c) => { if (look) personS(c, x, y, h, { look, hair, ...o }); else polizist(c, x, y, h, 'seite', o); }); }
  if (alle > 0) { const e = s2(alle); const x = 1420 + (1 - e) * 290; drin(ctx, rect(0, 0, 1606, H), (c) => { // er kommt aus der Kellertür
      const y = stand14(1380, d); haende14(c, x, y, h * 1.04, e, t); }); }
}
const GAST14 = dress(['#a8703e', '#ffe6b0', '#5a3622'], 'light', { hair: '#6b4326' });
/** Einer steht daneben und hebt die Hände: ich weiß es nicht */
const haende14 = (ctx, x, y, h, e, t) => { const look = GAST14; const c0 = look.coat; const auf = s2(lin(0.2, 1, e)); scaled(ctx, x, y, h / 1000, (c) => { personF(c, 0, 0, 1000, { look, hair: 'short', t, arms: 'none', nod: 0.1, turn: -0.5, l: 0.9, r: 0.5 }); for (const sd of [-1, 1]) { const el = [sd * 214, mix(-560, -590, auf)]; const W0 = [sd * mix(170, 300, auf), mix(-430, -760, auf)]; form(c, limb7([[sd * 108, -770], el, W0], [50, 32]), c0[0], sh(sd * 100 - 90, -700, sd * 100 + 20, -640, c0[1], 0.7), sh(0, -400, 0, -600, c0[2], 0.5)); form(c, (q) => q.ellipse(W0[0] + sd * 12, W0[1] - 42, 34, 48, sd * 0.4, 0, 7), look.skin[0], sh(W0[0] - 40, W0[1] - 80, W0[0] + 10, W0[1] - 30, look.skin[1], 0.7)); } }); };
const dachlinie14 = (ctx, D) => { form(ctx, [...D.map(([x, y]) => [x, y - 14]), ...D.toReversed().map(([x, y]) => [x, y + 22])], '#0b2c37'); strich(ctx, D.map(([x, y]) => [x, y - 12]), '#9fdadb', 13); };
const treppenlinie14 = (ctx, T) => strich(ctx, T.slice(1), '#ffd08a', 9);
const worte714 = (ctx, t, s) => {
  if (weg('worte')) return; const o = s.r('7.14');
  steigt(ctx, 'NASHVILLE', 262, 140, 92, lin(s.w('Nashville') - 0.2, s.w('Nashville') + 0.4, t), { color: P.cream, sp: 4 }); void o;
  steigt(ctx, 'ALL MURDERS: RECORD', 262, 236, 72, lin(s.w('murders') - 0.1, s.w('murders') + 0.6, t), { color: '#bff0f0', sp: 2 });
  const k = lin(s.w('killings') - 0.05, s.w('killings') + 0.55, t); steigt(ctx, 'KILLINGS AT HOME:', 372, 782, 64, k, { color: P.cream, sp: 2 }); steigt(ctx, 'DOWN BY ABOUT HALF', 372, 850, 64, lin(s.w('home fell') + 0.2, s.w('half') + 0.1, t), { color: '#ffd98c', sp: 2 });
  const n = lin(s.w('prove') - 0.15, s.w('prove') + 0.5, t); if (n > 0) { const v = '#cfeef0'; const g = 52; const x = 968; steigt(ctx, 'NO PROOF IT WAS', x, 870, g, n, { color: v, sp: 1 }); steigt(ctx, 'THE UNIT ALONE', x + widthOf(ctx, 'NO PROOF IT WAS', { size: g, sp: 1 }) + 15, 870, g, lin(s.w('did that') - 0.1, s.w('alone') + 0.1, t), { color: v, sp: 1 }); }
};
// 7.13 ⇒ 7.14: wir folgen den zwei Schnüren nach unten, dabei strecken sie sich: Dach und Treppe
const nach714 = wird(['kabel', 'linien', 'worte', 'leute'], (ctx, u, A, B, t, s) => {
  const e = q4(lin(0, 0.92, u)); legt(ctx, A, [0, 0], [0, -(H + 40) * e]); legt(ctx, B, [0, 0], [0, (H + 40) * (1 - e)]);
  const naht = H + 20 - (H + 40) * e; form(ctx, rect(-20, naht - 26, W + 40, 52), '#0b2c37', sh(0, naht - 30, 0, naht + 10, '#4a96a4', 0.8));
  const v = q4(lin(0.12, 1, u)); const { r: hebt, d } = D14(t, s);
  for (const [i, ziel, f, breit] of [[1, dach14(hebt).map(([x, y]) => [x, y - 12]), '#9fdadb', 13], [3, treppe14(d).slice(1), '#ffd08a', 9]]) { const von = schnur13(i, t, s, s2(lin(0, 0.6, u))).map(([x, y]) => [x, y - (H + 40) * e * 0.62]); const Z = resample(orte('7.14', ziel, t, s), 181); const n = i === 3 ? Z : Z; strich(ctx, von.map(([x, y], k) => { const w = s2(clamp(v * 1.5 - 0.5 * (k / 180))); return [mix(x, n[k][0], w), mix(y, n[k][1], w)]; }), f, mix(8, breit, v)); }
}, { lead: 0.5, dur: 1.2, an: 0.06, aus: 0.08 });

// ══ 7.17 · zwei Türen in zwei Hälften einer Stadt, ein Kind schaut in beide und geht rechts ══
const TOR17 = [[250, 90, 600, 760], [1070, 90, 600, 760]];
const bogen17 = ([x, y, w, h]) => [[x, y + h], [x, y + w * 0.42], ...nimm(23, (i) => { const a = Math.PI * (1 + i / 22); return [x + w / 2 + (w / 2) * Math.cos(a), y + w * 0.42 + w * 0.42 * Math.sin(a)]; }), [x + w, y + w * 0.42], [x + w, y + h]];
const stadt17 = (c, k) => { // k 0 = Nacht, 1 = Morgen, eine Straße läuft hinein
  const [x, y, w, h] = TOR17[k]; const m = x + w / 2; const hor = 470;
  flaeche(c, `717 himmel ${k}`, x, y, w, h, (px, py) => (k ? 0.3 + 0.75 * fall(px, py, m + 40, hor, 460, 0.8) : 0.08 + 0.3 * fall(px, py, m, hor + 40, 420, 0.6)), k ? [[0, '#2f7f88'], [0.4, '#9fb79a'], [0.7, '#ffcf86'], [1, '#fff4cc']] : [[0, '#030b12'], [0.5, '#0a2a36'], [1, '#22626e']]);
  if (k) { form(c, circlePts(m + 40, hor - 6, 62, 40), '#fff6d4'); halo(c, m + 40, hor - 6, 330, '#ffe6a0', 0.8); } else { const random = prng(4); for (let i = 0; i < 26; i++) form(c, (q) => q.arc(x + w * random(), y + 260 * random(), 1.2 + 1.6 * random(), 0, 7), 'rgba(200,232,236,.6)'); }
  const random = prng(17 + k); const f = k ? ['#7a8f86', '#ffe3a8', '#4f7a78'] : ['#0c2f3b', '#2f6a76', '#061a23'];
  for (let px = x - 20; px < x + w; px += 52) { const bh = 60 + 170 * random() * (1 - 0.5 * Math.exp(-(((px + 26 - m - 40) / 80) ** 2))); form(c, rect(px, hor - bh + 6, 50, bh), f[0], sh(k ? m : px + 60, hor, px, hor - bh, f[1], 0.55)); }
  form(c, [[x, hor], [x + w, hor], [x + w, y + h], [x, y + h]], k ? '#8fae86' : '#08232d', sh(m, hor, m, y + h, k ? '#ffe9b0' : '#1b5767', 0.7));
  form(c, [[m + 30, hor], [m + 52, hor], [m + 210, y + h], [m - 170, y + h]], k ? '#cdb48a' : '#0b2c37', sh(m, hor, m, y + h, k ? '#fff3cc' : '#22626e', 0.8));
  for (const [dx, bh] of [[-250, 330], [-190, 220], [250, 300], [196, 210]]) { const s1 = dx < 0 ? -1 : 1; const yb = hor + bh * 0.75; const hx = m + dx; form(c, [[hx - 74, yb], [hx - 74, yb - bh * 0.72], [hx, yb - bh], [hx + 74, yb - bh * 0.72], [hx + 74, yb]], k ? '#4a8a90' : '#0d3541', sh(hx - s1 * 80, yb - bh * 0.4, hx + s1 * 30, yb - bh * 0.4, k ? '#ffe6ac' : '#2f7a84', 0.75)); for (const wy of [0.62, 0.36]) form(c, rect(hx - s1 * 40 - 16, yb - bh * wy, 32, bh * 0.15), k ? '#fff2c4' : '#2a6470'); }
  if (!k) { const lx = m - 100; form(c, rect(lx, hor - 80, 8, 290), '#041019'); form(c, rect(lx, hor - 84, 60, 8), '#041019'); }
};
function h717(ctx, t, s) {
  steht(ctx, '717 raum', (c) => {
    flaeche(c, '717 wand', -60, -60, W + 120, H + 120, (x, y) => 0.12 + 0.42 * fall(x, y, 1370, 620, 700) + 0.1 * fall(x, y, 500, 500, 500), [[0, '#0d0a10'], [0.3, '#2a1c1c'], [0.6, '#6b4630'], [1, '#d09a5c']]);
    form(c, rect(-60, 850, W + 120, 300), '#2a1a17', sh(1370, 850, 1100, 1130, '#e0a860', 0.8), sh(-60, 0, 700, 0, '#0a1418', 0.7)); for (let i = -8; i <= 8; i++) strich(c, [[960 + i * 130, 850], [960 + i * 240, 1140]], 'rgba(16,8,8,.4)', 4);
    form(c, [[1070, 850], [1670, 850], [1760, 1140], [900, 1140]], null, sh(1370, 850, 1330, 1120, '#ffe0a0', 0.75)); form(c, [[250, 850], [850, 850], [980, 1140], [60, 1140]], null, sh(550, 850, 550, 1080, '#3a8a94', 0.4));
    TOR17.forEach((T, k) => { const B = bogen17(T); form(c, bogen17([T[0] - 34, T[1] - 30, T[2] + 68, T[3] + 30]), k ? '#b9804c' : '#3b2a24', sh(k ? T[0] + T[2] + 40 : T[0] - 40, 300, k ? T[0] + T[2] - 40 : T[0] + 60, 400, k ? '#ffe0a4' : '#4a7a80', 0.7)); drin(c, B, (q) => stadt17(q, k)); });
    // Türblätter, nach außen aufgeklappt
    for (const [k, x0, x1, f, l] of [[0, 216, 70, '#33241f', '#3a7a84'], [1, 1704, 1850, '#a8703e', '#ffdc9c']]) { form(c, [[x0, 846], [x0, 330], [x1, 300], [x1, 930]], f, sh(x0, 400, x1, 420, l, 0.6)); form(c, [[mix(x0, x1, 0.2), 780], [mix(x0, x1, 0.2), 400], [mix(x0, x1, 0.8), 384], [mix(x0, x1, 0.8), 830]], null, sh(x1, 400, x0, 500, '#150c0c', 0.5)); }
  });
  halo(ctx, 1400, 460, 900, '#ffdc98', 0.3 + 0.04 * Math.sin(t * 1.7));
  if (weg('leute')) return;
  // ein Erwachsener im Morgenlicht streckt die Hand aus
  personS(ctx, 1500, 838, 470, { ...WHO.worthy, t, flip: true, arms: 'open', act: 0, l: 0.6, r: 0.9, shade: 0.6 });
  const o = s.r('7.17'); const geht = lin(s.w('want') - 0.3, s.r('7.18') + 0.15, t); const x = 960 + 330 * s2(geht); const y = 975 - 90 * s2(geht); const h = mix(400, 330, s2(geht)); const an = lin(0, 0.15, geht) * (1 - lin(0.85, 1, geht));
  wurf(ctx, x, y, h, [-120, 70], (c) => personF(c, 0, 0, 1000, { look: flatLook('#0d0808'), hair: 'curl' }), 0.5);
  personF(ctx, x, y, h, { ...KIND, t, back: 1, away: 1, turn: -0.8 * s2(lin(o + 0.1, o + 0.5, t)) + 1.7 * s2(lin(o + 1.1, o + 1.6, t)), ph: schritt(330 * s2(geht), h) * 1.4, amp: 0.7 * an, l: 0.35, r: 1, shade: 0.6 });
}
// 7.16 ⇒ 7.17: unten an der Treppe steht eine Tür offen, wir gehen hindurch
const nach717 = { k: 'fn', lead: 0.5, dur: 1.15, fn: (ctx, u, before, after, t, s) => { const y = stufe14(STUFEN14 - 1, D14(t, s).d); hinein(ctx, u, before, after, { von: resample(orte('7.14', rect(1510, y - 186, 96, 186), t, s).concat([ort('7.14', [1510, y - 186], t, s)]), 60), nach: [960, 540, 1300], rand: '#8f5a34' }); } };

// ══ 7.18 · elf Fragen und ein Telefon, nass vom Regen ══
const BRETT18 = { x: 430, y: 76, w: 700, h: 960, r: -0.045 };
const auf18 = ([x, y]) => { const [mx, my] = [BRETT18.x + BRETT18.w / 2, BRETT18.y + BRETT18.h / 2]; const [dx, dy] = [x - mx, y - my]; const [c, s] = [Math.cos(BRETT18.r), Math.sin(BRETT18.r)]; return [mx + dx * c - dy * s, my + dx * s + dy * c]; };
const brettQ = () => rect(BRETT18.x, BRETT18.y, BRETT18.w, BRETT18.h).map(auf18);
const ZEILE18 = (i) => 330 + i * 56;
const laeng18 = (i) => [470, 520, 410, 500, 450, 530, 380, 490, 520, 430, 480][i];
/** Klemmbrett mit elf Zeilen, Mitte 0/0, 700 × 960. an = elf Werte 0..1 */
const klemmbrett = (c, an, { titel = 'MARYLAND', satz = 0 } = {}) => {
  form(c, (q) => q.roundRect(-350 + 24, -480 + 30, 700, 960, 26), 'rgba(4,8,10,.6)'); form(c, (q) => q.roundRect(-350, -480, 700, 960, 26), HZ.dunkel, sh(360, -480, -60, 0, HZ.hell, 0.85), sh(-360, 480, 0, 120, HZ.tief, 0.6));
  form(c, rect(-312, -420, 624, 868), '#d9cba6', sh(330, -440, -100, 60, '#fff3d0', 0.95), sh(-330, 460, 60, 120, '#8a8f7c', 0.6));
  form(c, (q) => q.roundRect(-140, -510, 280, 104, 22), '#6f8f94', sh(150, -520, -60, -430, '#e9fbf6', 0.9), sh(-150, -400, 20, -440, '#1c3a42', 0.6)); form(c, circlePts(0, -478, 20, 20), '#152c34');
  if (titel) type(c, titel, 0, -302, { size: 82, align: 'center', color: '#16303a', sp: 5 }); form(c, rect(-262, -276, 524, 4), 'rgba(22,48,58,.7)');
  for (let i = 0; i < 11; i++) { const y = -480 + ZEILE18(i) - 76; const a = an[i]; if (satz && i === 4) { c.save(); c.globalAlpha *= satz; form(c, (q) => q.roundRect(-290, y - 38, 580, 54, 8), '#ffdc8c'); form(c, (q) => q.roundRect(-262, y - 17, 524, 14, 7), '#16303a'); c.restore(); if (satz >= 1) continue; } const g = 1 - (satz && i === 4 ? satz : 0); form(c, circlePts(-246, y - 9, 15, 18), rgba('#16303a', 0.2 * g)); if (a > 0) form(c, circlePts(-246, y - 9, 11 * a, 18), rgba('#c77a24', g)); form(c, (q) => q.roundRect(-212, y - 15, laeng18(i) * 0.88 * a + 0.1, 12, 6), rgba('#16303a', 0.72 * g)); }
};
function h718(ctx, t, s) {
  steht(ctx, '718 veranda', (c) => {
    flaeche(c, '718 holz', -60, -60, W + 120, H + 120, (x, y) => 0.1 + 0.62 * fall(x, y, 1500, 120, 1050, 0.9), VERANDA); const random = prng(18);
    for (let y = -90; y < H + 90; y += 168) { form(c, rect(-60, y, W + 120, 7), 'rgba(3,8,12,.7)'); form(c, rect(-60, y + 7, W + 120, 4), 'rgba(255,220,150,.2)'); for (let i = 0; i < 7; i++) { const [x, yy, l] = [W * random(), y + 20 + 130 * random(), 200 + 400 * random()]; strich(c, spline([[x, yy], [x + l / 2, yy + 10 * random() - 5], [x + l, yy]], 10), 'rgba(6,14,18,.3)', 3); } }
    for (const [x, y, w, h] of [[1500, 890, 330, 90], [180, 250, 210, 60], [1650, 330, 170, 50], [260, 940, 260, 70]]) { form(c, (q) => blob(q, [[x - w, y], [x - w * 0.5, y - h * 0.8], [x + w * 0.2, y - h], [x + w, y - h * 0.2], [x + w * 0.5, y + h * 0.8], [x - w * 0.4, y + h]]), 'rgba(12,42,52,.75)', sh(x + w, y - h, x - w * 0.4, y + h * 0.4, '#ffdca0', 0.65)); }
  });
  spritzer(ctx, t, 16, (q) => [q() < 0.5 ? 60 + 320 * q() : 1230 + 640 * q(), 60 + 960 * q(), 26 + 22 * q()], 0.8, 18);
  if (!weg('brett')) { const [mx, my] = auf18([780, 556]); ctx.save(); ctx.translate(mx, my); ctx.rotate(BRETT18.r); const an = nimm(11, (i) => Math.round(s2(lin(s.w('eleven') - 0.15 + i * 0.075, s.w('eleven') + 0.12 + i * 0.075, t)) * 12) / 12); klemmbrett(ctx, an); tropfen18(ctx, t); ctx.restore(); }
  const an = 0.18 + 0.82 * s2(lin(s.w('phone') - 0.15, s.w('phone') + 0.3, t)); halo(ctx, 1440, 560, 620, '#9deaff', 0.55 * (an - 0.18)); telefon(ctx, 1440, 560, 620, 0.09, 0.125, 1); blass(ctx, (an - 0.18) / 0.82, (c) => telefon(c, 1440, 560, 620, 0.09, 1, 1));
  for (const [x, y, q] of [[1370, 380, 11], [1500, 470, 15], [1410, 700, 9], [1530, 760, 13]]) tropf(ctx, x, y + 6 * Math.sin(t * 0.8 + x), q);
}
const tropf = (ctx, x, y, r) => { form(ctx, circlePts(x + r * 0.2, y + r * 0.35, r, 14), 'rgba(4,14,20,.4)'); form(ctx, circlePts(x, y, r, 14), 'rgba(150,214,220,.55)', sh(x + r, y + r, x - r * 0.4, y - r * 0.4, '#ffffff', 0.8)); form(ctx, (q) => q.arc(x - r * 0.35, y - r * 0.4, r * 0.24, 0, 7), '#ffffff'); };
const tropfen18 = (c, t) => { for (let i = 0; i < 9; i++) { const u = ((t * 0.16 + i * 0.37) % 1 + 1) % 1; const x = [-296, -284, 296, 288, -302, 300, -290, 292, 284][i]; const y = -400 + 860 * s2(u); c.save(); c.globalAlpha *= Math.min(1, u * 8, (1 - u) * 8); strich(c, [[x, y - 90 * Math.sin(u * Math.PI)], [x, y]], 'rgba(120,180,186,.35)', 7); tropf(c, x, y, 10); c.restore(); } };
/** Ein Ding in A wird ein Ding in B: A fährt mit ihm mit, B wächst als Fläche um es herum. malt(c, Q, u) zeichnet es unterwegs */
const umher = (ctx, u, A, B, von, nach, malt, { rand = 1700, weich = 20 } = {}) => {
  const box = (Q) => { const X = Q.map((q) => q[0]); const Y = Q.map((q) => q[1]); return [Math.min(...X), Math.min(...Y), Math.max(...X), Math.max(...Y)]; }; const m = ([a, b, c, d]) => [(a + c) / 2, (b + d) / 2];
  const e = q4(u); const Q = zug(von, nach, e); const [a, b, q] = [box(von), box(nach), box(Q)]; const k = (q[2] - q[0]) / (a[2] - a[0]); const kb = (q[2] - q[0]) / (b[2] - b[0]);
  { const [p, z] = [m(a), m(q)]; legt(ctx, A, p, z, Math.max(1, k, z[0] / p[0], z[1] / p[1], (W - z[0]) / (W - p[0]), (H - z[1]) / (H - p[1]))); } const w = mix(weich, rand, c3i(lin(0.06, 0.9, u)));
  const da = s2(lin(0, 0.17, u)); if (da > 0) drin(ctx, (c) => c.roundRect(q[0] - w, q[1] - w, q[2] - q[0] + 2 * w, q[3] - q[1] + 2 * w, w * 0.6), (c) => { const [p, z] = [m(b), m(q)]; const g = e < 0.25 ? 1 : 1; legt(c, B, p, z, Math.max(kb, Math.min(1, Math.max((z[0] - Math.max(0, q[0] - w)) / p[0], (Math.min(W, q[2] + w) - z[0]) / (W - p[0]), (z[1] - Math.max(0, q[1] - w)) / p[1], (Math.min(H, q[3] + w) - z[1]) / (H - p[1])) * g)), da); }); malt(ctx, Q, e);
};
const nach718 = wird(['leute', 'brett'], (ctx, u, A, B, t, s) => {
  const T = TOR17[1]; const von = orte('7.17', rect(T[0], T[1], T[2], T[3]), t, s); const nach = orte('7.18', brettQ(), t, s);
  umher(ctx, u, A, B, von, nach, (c, Q, e) => { const f = s2(lin(0.05, 0.6, e)); form(c, Q, mixHex('#f0c888', HZ.dunkel, Math.round(f * 10) / 10), sh(Q[1][0], Q[1][1], mix(Q[0][0], Q[1][0], 0.4), mix(Q[0][1], Q[3][1], 0.5), mixHex('#fff4cc', HZ.hell, Math.round(f * 10) / 10), 0.85)); const p = ([a, b]) => { const o = [mix(Q[0][0], Q[1][0], a), mix(Q[0][1], Q[1][1], a)]; const v = [mix(Q[3][0], Q[2][0], a), mix(Q[3][1], Q[2][1], a)]; return [mix(o[0], v[0], b), mix(o[1], v[1], b)]; }; const g = mix(0.0, 1, f); form(c, [[0.054 * g, 0.062 * g], [1 - 0.054 * g, 0.062 * g], [1 - 0.054 * g, 1 - 0.034 * g], [0.054 * g, 1 - 0.034 * g]].map(p), mixHex('#ffe2a4', '#d9cba6', Math.round(f * 10) / 10), sh(...p([1, 0]), ...p([0.3, 0.6]), '#fff3d0', 0.95)); form(c, [[0.3, -0.03 * f], [0.7, -0.03 * f], [0.7, 0.077 * f], [0.3, 0.077 * f]].map(p), '#6f8f94'); });
}, { lead: 0.5, dur: 1.15, an: 0.12, aus: 0.14 });

// ══ 7.19, 7.20 · Verandalicht im Regen: einer steht vor der Tür, unter ihm die blassen Spuren von früher ══
const TUER19 = { x: 1190, y: 742, h: 480 };
const veranda19 = (c) => {
  flaeche(c, '719 nacht', -60, -60, W + 120, H + 120, (x, y) => 0.12 + 0.32 * fall(x, y, 200, 520, 560, 0.8), NASS);
  // Straße links, der Streifenwagen wartet
  form(c, rect(-60, 640, 700, 200), '#08222c', sh(200, 640, 200, 800, '#2f7a84', 0.4)); for (const [x, w, h] of [[-40, 180, 200], [160, 150, 150], [330, 140, 190]]) form(c, [[x, 640], [x, 640 - h * 0.7], [x + w / 2, 640 - h], [x + w, 640 - h * 0.7], [x + w, 640]], '#0b2c37', sh(x + w, 500, x, 600, '#2f7a84', 0.4));
  // Hauswand mit Brettern
  form(c, rect(640, -60, 1360, 900), '#1b4450', orb(1190, 330, 780, '#e0a35a', 0.9), sh(1990, 0, 1600, 0, '#07202a', 0.7)); for (let y = -40; y < 760; y += 46) form(c, rect(640, y, 1360, 5), 'rgba(4,16,22,.45)');
  for (const x of [1600]) { form(c, rect(x - 18, 262, 256, 316), '#0d2c36', sh(x - 30, 0, x + 60, 0, '#e0a35a', 0.5)); form(c, rect(x, 280, 220, 280), '#0a1f28', sh(x, 280, x + 220, 560, '#3a7a84', 0.6)); form(c, rect(x + 106, 280, 8, 280), '#0d2c36'); form(c, rect(x, 414, 220, 8), '#0d2c36'); }
  // Verandaboden und Stufen
  form(c, [[560, 742], [1980, 742], [1980, 850], [430, 850]], '#6b4530', orb(1190, 760, 620, '#ffcf86', 0.9), sh(430, 0, 700, 0, '#0d2a33', 0.7)); for (let i = 0; i < 16; i++) strich(c, [[600 + i * 92, 744], [450 + i * 108, 850]], 'rgba(24,12,10,.4)', 3);
  for (let i = 0; i < 3; i++) { const y = 850 + i * 92; const x0 = 700 - i * 46; const x1 = 1680 + i * 46; form(c, rect(x0, y, x1 - x0, 94), '#1d4450', sh(1190, y - 30, 1190, y + 90, '#a8743e', 0.7), sh(x0, 0, x0 + 300, 0, '#081e27', 0.7)); form(c, rect(x0 - 8, y, x1 - x0 + 16, 22), '#4f7a80', sh(1190, y, 700, y, '#ffe0a4', 0.95)); }
  form(c, rect(430, 850, 270, 300), '#0a242e'); form(c, rect(1680, 850, 320, 300), '#0a242e');
};
const spuren19 = [[[700, 1068], [812, 962], [930, 872], [1040, 806], [1130, 772]], [[1560, 1070], [1460, 966], [1370, 878], [1290, 810], [1236, 774]], [[960, 1072], [1010, 968], [1070, 880], [1130, 808]], [[1330, 1072], [1300, 966], [1262, 878], [1216, 800]]];
function h719(ctx, t, s) {
  steht(ctx, '719 ort', veranda19, { x: -60, y: -60, w: W + 120, h: H + 120, dichte: 1.2 });
  // Wagen am Rand: nur Umriss und zwei Lichter
  steht(ctx, '719 wagen', (c) => { form(c, (q) => blob(q, [[40, 742, 1], [44, 690], [110, 676], [168, 628], [330, 626], [396, 678], [470, 694], [474, 742, 1]]), '#12404d', sh(480, 640, 200, 700, '#5fb0ba', 0.6)); form(c, [[180, 672], [204, 640], [252, 640], [252, 672]], '#061a23'); form(c, [[264, 672], [264, 640], [318, 640], [360, 672]], '#061a23'); for (const x of [128, 390]) form(c, circlePts(x, 740, 32, 22), '#040e14'); form(c, (q) => q.roundRect(222, 612, 70, 15, 6), '#7fd0e6'); form(c, [[204, 684], [318, 684], [318, 738], [204, 738]], '#a9d6d8', sh(320, 660, 210, 740, '#ffffff', 0.5)); }, { x: 20, y: 590, w: 480, h: 200 }); halo(ctx, 474, 706, 120, '#ffb64e', 0.7); form(ctx, rect(462, 698, 14, 20), '#ffd890');
  regen(ctx, t, { a: 0.55, schichten: [0, 1], x: -20, y: -20, w: 700, h: 900 });
  const auf = s2(lin(s.w('she') - 0.3, s.w('she') + 0.6, t));
  haustuer(ctx, TUER19.x, TUER19.y, TUER19.h, { licht: 1, tag: 0.75, faecher: 0, auf: 0.42 * auf, t });
  ctx.save(); faecher(ctx, 1190, 770, 640, { an: 0.9, flach: 0.52, von: 6, bis: 174 }); ctx.restore();
  // die Spuren von früheren Malen, sie kommen eine nach der anderen aus dem Nassen
  spuren19.forEach((L, i) => { const a = s2(lin(s.r('7.20') - 0.1 + i * 0.28, s.r('7.20') + 0.5 + i * 0.28, t)); if (a > 0) spuren(ctx, spline(L, 30), { art: 'stiefel', gross: 62, schritt: 84, spreiz: 44, farbe: i % 2 ? '#dff4f2' : '#fff2d0', a: 0.9 * a, flach: 0.6, nah: () => 1 }); });
  spritzer(ctx, t, 15, (q) => { const i = Math.floor(3 * q()); return [660 + 1060 * q(), 862 + i * 92, 20 + 10 * q()]; }, 0.85, 19);
  if (!weg('leute')) { wurf(ctx, 930, 806, 560, [-330, 130], (c) => personF(c, 0, 0, 1000, { look: flatLook('#0a1216') }), 0.55); polizist(ctx, 930, 806, 560, 'hinten', { t, arms: 'down', turn: 0.75, l: 0.25, r: 1, shade: 0.7 }); }
  // vorn: Pfosten und Dachkante, von der das Wasser läuft
  steht(ctx, '719 vorn', (c) => { form(c, rect(-60, -60, W + 120, 118), '#0a2630', sh(1190, 70, 1190, -20, '#d0924e', 0.8), sh(-60, 0, 700, 0, '#061a22', 0.8)); form(c, rect(-60, 52, W + 120, 14), '#8a6a48', sh(-60, 0, 800, 0, '#24505c', 0.9)); form(c, rect(560, 60, 62, 800), '#17404c', sh(630, 0, 572, 0, '#ffd08a', 0.8), sh(550, 0, 580, 0, '#04141c', 0.8)); form(c, rect(548, 60, 86, 34), '#2c5a64'); }, { x: -60, y: -60, w: W + 120, h: 1000 });
  for (let i = 0; i < 26; i++) { const u = ((t * 1.5 + i * 0.619) % 1 + 1) % 1; const x = 20 + i * 75; const y = 66 + 1010 * u * u; if (x > 1250 && y > 60) { ctx.save(); ctx.globalAlpha *= 0.75; form(ctx, limb7([[x, y - 26 - 30 * u], [x, y]], [1, 4]), '#e6f7f4'); ctx.restore(); } else form(ctx, limb7([[x, y - 26 - 30 * u], [x, y]], [1, 4]), 'rgba(207,238,240,.7)'); }
  regen(ctx, t + 3, { a: 0.35, schichten: [2] });
}
// 7.18 ⇒ 7.19: ein Tropfen fällt vom Brett, wir fallen mit und landen auf der Schulter im Regen
const nach719 = wird(null, (ctx, u, A, B, t, s) => {
  const e = q4(lin(0, 0.72, u)); const auf = s2(lin(0.5, 1, u)); const Z = ort('7.19', [850, 402], t, s); const k = Math.exp(mix(Math.log(3.1), 0, auf)); const b = [mix(960, Z[0], auf), mix(620, Z[1], auf)];
  const vy = 1240 * e; legt(ctx, A, [0, 0], [0, -vy]);
  drin(ctx, rect(-20, H + 60 - vy, W + 40, H + 200), (c) => legt(c, B, Z, [b[0], b[1] + (1 - e) * 1240], k));
  if (e < 1) form(ctx, rect(-20, H + 30 - vy, W + 40, 54), HZ.dunkel, sh(0, H + 24 - vy, 0, H + 70 - vy, HZ.licht, 0.8));
  const fl = lin(0, 0.62, u); if (fl < 1) { const y = mix(930, 600, s2(fl)); const [x] = [mix(470, 960, s2(fl))]; const g = 14 + 16 * Math.sin(fl * Math.PI); form(ctx, (q) => blob(q, [[x, y - g * 3.4, 1], [x + g * 0.9, y - g * 0.3], [x, y + g], [x - g * 0.9, y - g * 0.3]]), '#bfe9ec', sh(x + g, y + g, x - g * 0.3, y - g, '#ffffff', 0.9)); form(ctx, (q) => q.arc(x - g * 0.3, y - g * 0.1, g * 0.22, 0, 7), '#fff'); }
  else { const v = lin(0.62, 0.9, u); for (const n of nimm(7, (i) => i)) { const a = Math.PI * (1.1 + n * 0.133); ctx.save(); ctx.globalAlpha *= 1 - v; form(ctx, circlePts(b[0] + 150 * v * Math.cos(a), b[1] + 130 * v * Math.sin(a) + 130 * v * v, 8 * (1 - v) + 1, 10), '#dff6f6'); ctx.restore(); } }
}, { lead: 0.42, dur: 1.15, an: 0.07, aus: 0.06 });
// ══ 7.21 bis 7.24 · zwischen den beiden: elf Strahlen, elf Fragen, eine trifft ══
const LUNETTE = { x: 960, y: 326, r: 292 };
const FRAGE = (i, s) => s.w('question') - 1.75 + i * 0.33; // elf Fragen bis zum Ende der Zeile
const STILL = (s) => [s.r('7.23') - 0.25, s.r('7.23') + 0.35, s.r('7.24') - 0.05, s.r('7.24') + 0.75];
/** Uhr für den Regen: läuft wie t, steht in 7.23 fast */
const regenuhr = (t, s) => { const [a, b, c, d] = STILL(s); const p = 0.95; const f = (x) => { if (x <= a) return 0; if (x <= b) return ((x - a) ** 2) / (2 * (b - a)); if (x <= c) return (b - a) / 2 + (x - b); if (x <= d) return (b - a) / 2 + (c - b) + (x - c) - ((x - c) ** 2) / (2 * (d - c)); return (b - a) / 2 + (c - b) + (d - c) / 2; }; return t - p * f(t); };
const glut21 = (i, t, s) => { const an = s2(lin(FRAGE(i, s), FRAGE(i, s) + 0.22, t)); const treff = s2(lin(s.w('Do you') - 0.45, s.w('Do you') + 0.05, t)); const frei = s2(lin(s.r('7.24') + 0.3, s.r('7.24') + 1.2, t)); return { pane: an * mix(1, i === 10 ? 1 : mix(0.3, 0.75, frei), treff), keil: an * mix(0.55, i === 10 ? mix(1.25, 0.55, frei) : mix(0.08, 0.4, frei), treff) }; };
const raum21 = (c) => {
  flaeche(c, '721 raum', -60, -60, W + 120, H + 120, (x, y) => 0.1 + 0.68 * fall(x, y, 1720, 480, 720, 1.1) + 0.12 * fall(x, y, 960, 420, 460), [[0, '#041019'], [0.24, '#0a2733'], [0.42, '#1f3c42'], [0.6, '#6a4a34'], [0.82, '#c98a4c'], [1, '#ffd894']]);
  // links die nasse Straße, unscharf: Lichter im Regen
  for (const [x, y, q, f, a] of [[96, 470, 46, '#ffc878', 0.5], [40, 640, 26, '#8fd8dc', 0.45], [196, 610, 34, '#ffb45c', 0.32], [30, 330, 30, '#8fd8dc', 0.3], [640, 640, 26, '#8fd8dc', 0.2], [560, 520, 34, '#ffc878', 0.18]]) form(c, circlePts(x, y, q, 30), rgba(f, a));
  // rechts der Flur: Bilderrahmen, Haken mit Jacken, Lampe
  for (const [x, y, w, h] of [[1770, 250, 110, 150]]) { form(c, rect(x - 10, y - 10, w + 20, h + 20), '#5a3622', sh(x + w, y, x, y + h, '#ffd08a', 0.6)); form(c, rect(x, y, w, h), '#d8a868', sh(x + w, y, x, y + h, '#fff0c8', 0.6)); }
  form(c, rect(1660, 640, 300, 16), '#5a3622', sh(0, 636, 0, 660, '#ffd9a0', 0.7)); for (const [x, f] of [[1730, '#7a4a5e'], [1850, '#3f6a70']]) form(c, (q) => blob(q, [[x - 16, 650, 1], [x + 16, 650, 1], [x + 46, 760], [x + 52, 960, 1], [x - 52, 960, 1], [x - 46, 760]]), f, sh(x + 70, 700, x - 10, 720, '#ffd9a0', 0.6));
  // der Sturz mit dem Oberlicht
  form(c, [[-60, -60], [W + 60, -60], [W + 60, 118], [1330, 150], [1330, 372], [590, 372], [590, 150], [-60, 118]], '#0b2833', sh(960, 380, 960, 60, '#a8743e', 0.75), sh(-60, 0, 500, 0, '#051219', 0.8)); form(c, rect(570, 330, 780, 46), '#8f5f3a', sh(0, 326, 0, 372, '#ffdca0', 0.7), sh(560, 0, 760, 0, '#24505c', 0.7)); form(c, rect(570, 372, 780, 8), 'rgba(4,10,14,.6)');
  const B = nimm(41, (i) => { const a = Math.PI * (1 + i / 40); return [LUNETTE.x + (LUNETTE.r + 26) * Math.cos(a), LUNETTE.y + 4 + (LUNETTE.r + 26) * Math.sin(a)]; }); form(c, B, '#a5744a', sh(960, 0, 960, 330, '#ffe0a4', 0.35), sh(630, 200, 800, 260, '#3a7a84', 0.5));
  form(c, nimm(41, (i) => { const a = Math.PI * (1 + i / 40); return [LUNETTE.x + LUNETTE.r * Math.cos(a), LUNETTE.y + LUNETTE.r * Math.sin(a)]; }), '#1c1210');
};
const scheiben21 = (ctx, t, s) => {
  const { x, y, r } = LUNETTE; for (let i = 0; i < 11; i++) { const q = Math.round(glut21(i, t, s).pane * 60) / 60; const [a, b] = [Math.PI * (1 + (i + 0.07) / 11), Math.PI * (1 + (i + 0.93) / 11)]; const p = (w, d) => [x + d * Math.cos(w), y - 4 + d * Math.sin(w)]; const m = (a + b) / 2; const Q = [p(a, r * 0.3), p(a, r * 0.95), p(mix(a, b, 0.33), r * 0.97), p(mix(a, b, 0.67), r * 0.97), p(b, r * 0.95), p(b, r * 0.3)]; form(ctx, Q, mixHex('#173a46', '#ffc65c', q), sh(x, y, ...p(m, r), mixHex('#0b222c', '#fff1bc', q), 0.9)); if (q > 0.05) halo(ctx, ...p(m, r * 0.66), 130, P.amber, 0.4 * q); }
  form(ctx, nimm(21, (i) => { const a = Math.PI * (1 + i / 20); return [x + r * 0.24 * Math.cos(a), y + r * 0.24 * Math.sin(a)]; }), '#a5744a', sh(x, y - 80, x, y, '#ffe6b0', 0.7));
};
const BRETT21 = { x: 742, y: 862, a: 0.6, b: -0.1, c: 0.12, d: 0.36 };
const brett21 = (c, an, satz) => { c.save(); c.translate(BRETT21.x, BRETT21.y); c.transform(BRETT21.a, BRETT21.b, BRETT21.c, BRETT21.d, 0, 0); klemmbrett(c, an, { titel: null, satz }); c.restore(); };
const tief21 = (t, s) => s2(lin(s.w('Do you') - 0.75, s.w('Do you') - 0.05, t)) * (1 - s2(lin(s.r('7.24') - 0.1, s.r('7.24') + 0.5, t)));
const FRAGE22 = [['“Do', 'you', 'think'], ['he', 'might', 'try'], ['to', 'kill', 'you?”']];
function h721(ctx, t, s) {
  const o = s.r('7.21'); const uhr = regenuhr(t, s); const still = s2(lin(...STILL(s).slice(0, 2), t)) * (1 - s2(lin(...STILL(s).slice(2), t)));
  steht(ctx, '721 raum', raum21, { x: -60, y: -60, w: W + 120, h: H + 120 });
  regen(ctx, uhr, { a: 0.55 - 0.15 * still, schichten: [0, 1], x: -40, y: 110, w: 620, h: 1000 });
  scheiben21(ctx, t, s);
  if (weg('leute')) return;
  // die elf Keile fallen in den Raum
  faecher(ctx, 960, 372, 940, { an: nimm(11, (i) => glut21(i, t, s).keil), flach: 0.86, von: 4, bis: 176 });
  // er: groß im Profil, das Brett vor sich
  const atmet = 3 * Math.sin(t * 1.3) * (1 - still); const fragt = Math.max(0, ...nimm(11, (i) => 1 - Math.abs(t - FRAGE(i, s) - 0.02) / 0.22)); const schreibt = lin(o + 0.4, o + 0.7, t) * (1 - lin(s.r('7.22') + 0.1, s.r('7.22') + 0.5, t));
  polizist(ctx, 372, 2040 + atmet, 1750, 'seite', { t: t * (1 - 0) - 0, arms: 'none', nod: -0.12 * fragt, l: 0.35, r: 1, shade: 0.75 });
  const an = nimm(11, (i) => Math.round(s2(lin(FRAGE(i, s), FRAGE(i, s) + 0.25, t)) * 12) / 12); const satz = s2(lin(s.r('7.24') + 0.55, s.r('7.24') + 1.0, t));
  const tief = tief21(t, s); ctx.save(); ctx.translate(-50 * tief, 190 * tief);
  if (!weg('brett')) brett21(ctx, an, satz);
  steht(ctx, '721 arm', (c) => { form(c, limb7([[430, 720], [402, 960], [566, 1010]], [92, 62]), DIENST.coat[0], sh(620, 860, 440, 900, '#ffd9a0', 0.5), sh(320, 800, 400, 840, '#7fbcc4', 0.45), sh(420, 1090, 440, 960, DIENST.coat[2], 0.8)); hand(c, 612, 962, 250, { pose: POSE.pat, side: 'right', yaw: 200, roll: 78, look: DIENST, l: 0.3, r: 0.9, top: 0.5, shade: 0.7, elbow: [330, 1010] }); }, { x: 250, y: 600, w: 700, h: 560 }); ctx.restore();
  // sie: im Licht des Flurs. Nickt, schüttelt den Kopf, nickt
  const nick = (i) => Math.sin(Math.PI * clamp((t - FRAGE(i, s) - 0.12) / 0.4)); const kopf = -0.42 * (nick(0) + nick(2) + nick(4) + nick(5) + nick(8)); const nein = Math.sin(clamp((t - FRAGE(1, s) - 0.1) / 0.55) * 2 * Math.PI) * 0.4 + Math.sin(clamp((t - FRAGE(6, s) - 0.1) / 0.6) * 2 * Math.PI) * 0.4;
  const trifft = s2(lin(s.w('Do you') - 0.3, s.w('kill') + 0.3, t)); const aus = s2(lin(s.r('7.24') + 0.35, s.r('7.24') + 1.5, t));
  personS(ctx, 1540 + 14 * trifft * (1 - aus), 1990 + 26 * aus + atmet * 0.8 - 10 * trifft * (1 - aus), 1680, { ...FRAU, t: still > 0 ? t : t, flip: true, arms: 'down', nod: kopf - 0.12 * trifft + 0.02 * aus, turn: 1 - Math.abs(nein) - 0.12 * trifft, l: 1, r: mix(0.5, 1, trifft * (1 - aus)), shade: 0.65 });
  if (still < 1) regen(ctx, uhr + 5, { a: 0.4, schichten: [2], x: -40, y: 110, w: 420, h: 1000 });
  // die eine Frage, groß; danach liegt sie auf seinem Brett
  if (weg('worte')) return; const legtSich = q4(lin(s.r('7.24') + 0.02, s.r('7.24') + 0.85, t)); const zeit = [s.w('Do you'), s.w('think he') - 0.12, s.w('think he'), s.w('he might'), s.w('might try'), s.w('try to'), s.w('to kill'), s.w('kill you'), s.w('kill you') + 0.28];
  if (legtSich < 1 && t > zeit[0] - 0.4) { const m = [[1, 0, 0, 1, 990, 640], [0.38, -0.064, 0.075, 0.24, 742, 842]]; const M = m[0].map((v, i) => mix(v, m[1][i], legtSich)); ctx.save(); ctx.transform(...M); ctx.globalAlpha *= 1 - s2(lin(0.8, 1, legtSich)); FRAGE22.forEach((w, i) => { const gr = 100; const voll = w.join(' '); const br = widthOf(ctx, voll, { size: gr }); words(ctx, t, w.map((q, k) => ({ w: q, t: zeit[i * 3 + k], s: zeit[i * 3 + k] })), -br / 2, -108 + i * 116, { size: gr, color: mixHex('#fff3d6', '#16303a', Math.round(legtSich * 8) / 8) }); }); ctx.restore(); }
}
const nach721 = wird(null, (ctx, u, A, B, t, s) => { const R = 113 * ortK('7.19', t, s); const [cx, cy] = ort('7.19', [1190, 232], t, s); const { x, y, r: q } = LUNETTE; const K = ortK('7.21', t, s); const Z = ort('7.21', [x, y], t, s); umher(ctx, u, A, B, rect(cx - R, cy - R, 2 * R, R), rect(Z[0] - q * K, Z[1] - q * K, 2 * q * K, q * K), () => {}); }, { lead: 0.45, dur: 1.15, an: 0.12, aus: 0.08 });

// ══ 7.25, 7.26 · Schulungsraum von hinten: alle mit demselben Brett. Auf der Leinwand läuft seine Stimme ══
const PEGEL = JSON.parse(fs.readFileSync(new URL('../data/c5_pegel.json', import.meta.url), 'utf8'));
const WAND25 = [440, 78, 1040, 520];
const cam725 = (t, s) => { const c = s.T.clip('C5').start; const e = q4(lin(c - 0.35, c + 0.95, t)); const k = mix(1 + 0.12 * lin(s.r('7.25') - 0.5, c, t), 1.42, e) + 0.09 * lin(c + 0.9, s.r('7.27'), t); return { k, f: [960, mix(400, 262, e)], d: [0, mix(0, 118, e)] }; };
const PULT25 = [[300, 1390, 1010, 0], [1010, 1420, 1040, 1], [1700, 1390, 1010, 2]];
const REIHE25 = [...nimm(5, (i) => [150 + i * 410, 1010, 610, i + 3]), ...nimm(8, (i) => [120 + i * 246, 806, 372, i + 8])];
const schueler = (c, x, y, h, i, t = 0) => { // von hinten, auf einem Stuhl mit Schreibplatte
  const haar = [['short', '#1c161d', 'tan'], ['bun', '#4a3020', 'light'], ['short', '#8a5a2a', 'deep'], ['bob', '#17131f', 'brown'], ['short', '#5a3624', 'light']][i % 5]; const look = dress(['#2b4a5c', '#d9eef0', '#122530'], haar[2], { hair: haar[1], jaw: 0.94 });
  scaled(c, x, y, h / 1000, (q) => {
    personF(q, 0, 0, 1000, { look, hair: haar[0], back: 1, sit: 1, t, arms: 'down', nod: -0.15 + 0.1 * Math.sin(t * 0.7 + i), turn: 0.15 * Math.sin(i * 2.4), l: 0.7, r: 0.7, shade: 0.75 });
    form(q, (g) => g.roundRect(-150, -500, 300, 240, 46), '#8a5432', sh(0, -520, 0, -380, '#ffd9a0', 0.75), sh(0, -240, 0, -400, '#2a1410', 0.7)); form(q, rect(-16, -270, 32, 280), '#2a1410');
    form(q, [[168, -470], [404, -470], [440, -384], [180, -384]], '#a8703e', sh(300, -500, 300, -380, '#ffe0a4', 0.8)); form(q, rect(180, -384, 260, 14), '#4a2a1c');
  });
  if (i > 2 || !weg('brett')) brett25(c, x, y, h);
};
const brett25 = (c, x, y, h, art_ = true) => { const k = h / 1000; void art_; c.save(); c.translate(x + 296 * k, y - 446 * k); c.transform(0.27 * k, 0, 0.055 * k, 0.17 * k, 0, 0); klemmbrett(c, VOLL11, { titel: null }); c.restore(); };
const VOLL11 = nimm(11, () => 1);
const brettBox25 = ([x, y, h]) => { const k = h / 1000; return rect(x + (296 - 100) * k, y - (446 + 86) * k, 200 * k, 172 * k); };
function h725(ctx, t, s) {
  const C = s.T.clip('C5'); const da = s2(lin(C.start - 0.3, C.start + 0.35, t)); const [x, y, w, h] = WAND25;
  steht(ctx, '725 raum', (c) => {
    flaeche(c, '725 wand', -60, -60, W + 120, H + 120, (px, py) => 0.12 + 0.56 * fall(px, py, 960, 330, 900, 0.75), [[0, '#04121a'], [0.35, '#0c303c'], [0.7, '#2c6470'], [1, '#8a9a80']]);
    form(c, rect(-60, 700, W + 120, 460), '#0a2530', sh(960, 690, 960, 1000, '#7a8a72', 0.6)); form(c, rect(-60, 692, W + 120, 12), '#12404c');
    for (const px of [150, 1660]) { form(c, rect(px, 150, 150, 210), '#0a2832'); form(c, rect(px + 12, 162, 126, 186), '#3a6a6c', sh(px < 900 ? px + 150 : px, 250, px < 900 ? px : px + 150, 250, '#e8d8a4', 0.5)); }
    form(c, rect(x - 26, y - 34, w + 52, 26), '#0a1f28'); form(c, rect(x - 14, y - 14, w + 28, h + 28), '#0d2c36'); form(c, rect(x, y, w, h), '#d8c594', orb(960, 320, 460, '#fff3d0', 0.85), sh(0, 620, 0, 380, '#b39a70', 0.45)); form(c, rect(x + w / 2 - 3, y + h + 14, 6, 60), '#0a1f28');
  });
  halo(ctx, 960, 340, 1000, '#ffeec0', 0.34 + 0.02 * Math.sin(t * 2.1), { flat: 0.7 });
  welle25(ctx, t, s, C, da);
  rand7(ctx, '725', 960, 330, 740, 0.74, 0.62); blass(ctx, 0.17, (c) => form(c, rect(-60, -60, W + 120, H + 120), '#123039'));
  steht(ctx, '725 reihen', (c) => { for (const r of REIHE25.toReversed()) schueler(c, ...r); }, { x: -60, y: 400, w: W + 120, h: 760 });
  for (const P0 of PULT25) schueler(ctx, ...P0, t);
}
/** Die echte Stimme: jeder Balken ist die gemessene Lautstärke von 0,05 Sekunden */
const BALKEN25 = nimm(137, (i) => Math.max(PEGEL.pegel[2 * i] ?? 0, PEGEL.pegel[2 * i + 1] ?? 0));
const welle25 = (ctx, t, s, C, da) => {
  const [x, y, w, h] = WAND25; const u = (t - C.start) / PEGEL.dauer; const [x0, b] = [x + 56, (w - 112) / 137]; const my = y + h / 2 - 6; const jetzt = clamp(u) * 137;
  if (da <= 0) { blass(ctx, 1, (c) => { for (let i = 0; i < 3; i++) form(c, rect(x + 300, y + 200 + i * 52, [440, 380, 300][i], 12), 'rgba(27,87,103,.16)'); }); return; }
  form(ctx, rect(x0, my - 1.5, (w - 112) * da, 3), 'rgba(27,87,103,.5)');
  BALKEN25.forEach((v, i) => { const auf = s2(clamp(da * 2.4 - (i / 137) * 1.4)); const nah = Math.max(0, 1 - Math.abs(jetzt - i - 0.5) / 2.2) * (u > 0 && u < 1 ? 1 : 0); const hoch = Math.max(5, 318 * v ** 0.85) * auf * (1 + 0.12 * nah); const px = x0 + i * b; form(ctx, (q) => q.roundRect(px + 0.8, my - hoch / 2, b - 1.9, hoch, 2.4), i < jetzt ? (nah > 0.4 ? '#e08a1e' : '#b8641c') : 'rgba(27,87,103,.55)'); });
  if (u > 0 && u < 1) { const px = x0 + jetzt * b; form(ctx, rect(px - 1.5, y + 40, 3, h - 80), '#e08a1e'); halo(ctx, px, my, 130, '#ffb648', 0.35); }
};
const schild25 = (ctx, t, s) => {
  if (weg('worte')) return; const C = s.T.clip('C5'); const a = xo(lin(C.start + 0.2, C.start + 0.9, t)) * (1 - s2(lin(C.end - 0.35, C.end + 0.05, t))); if (a <= 0) return; const [n, l, g] = [{ size: 58 }, { size: 27, font: 'sans', weight: 500 }, { size: 26, font: 'sans', weight: 600, sp: 3 }];
  const [name, rolle, quelle] = ['David Sargent', 'Maryland Network Against Domestic Violence, 2011', 'Center for Justice Innovation, May 2011']; const box = (x, y, w, h) => { ctx.fillStyle = rgba(P.ink, 0.72 * a); ctx.beginPath(); ctx.roundRect(x, y, w, h, 8); ctx.fill(); };
  box(84, 706, Math.max(widthOf(ctx, name, n), widthOf(ctx, rolle, l)) + 92, 142); ctx.fillStyle = rgba(P.amber, a); ctx.fillRect(102, 725, 5, 104 * a); type(ctx, name, 130, 773 + (1 - a) * 14, { ...n, a }); type(ctx, rolle, 130, 820, { ...l, a });
  box(80, 54, Math.max(widthOf(ctx, 'ORIGINAL AUDIO', g), widthOf(ctx, quelle, l)) + 44, 98); type(ctx, 'ORIGINAL AUDIO', 102, 94, { ...g, color: P.amber, a }); type(ctx, quelle, 102, 134, { ...l, a });
};
// 7.24 ⇒ 7.25: sein Klemmbrett liegt auf einer Schreibplatte
const nach725 = wird('brett', (ctx, u, A, B, t, s) => {
  const c0 = [BRETT21.x, BRETT21.y]; const Q0 = orte('7.21', [[-350, -480], [350, -480], [350, 480], [-350, 480]].map(([a, b]) => [c0[0] + a * BRETT21.a + b * BRETT21.c, c0[1] + a * BRETT21.b + b * BRETT21.d]), t, s);
  const [x, y, h] = PULT25[1]; const k = h / 1000; const Q1 = orte('7.25', [[-350, -480], [350, -480], [350, 480], [-350, 480]].map(([a, b]) => [x + 296 * k + a * 0.27 * k + b * 0.055 * k, y - 446 * k + b * 0.17 * k]), t, s);
  umher(ctx, u, A, B, Q0, Q1, (c, Q) => { const [a, b, d] = [Q[0], Q[1], Q[3]]; c.save(); c.transform((b[0] - a[0]) / 700, (b[1] - a[1]) / 700, (d[0] - a[0]) / 960, (d[1] - a[1]) / 960, (b[0] + d[0]) / 2, (b[1] + d[1]) / 2); klemmbrett(c, VOLL11, { titel: null, satz: u < 0.7 ? 1 : 0 }); c.restore(); });
}, { lead: 0.5, dur: 1.15, an: 0.2, aus: 0.08 });

// ══ 7.27 · die Karte allein auf der nassen Stufe, die Rücklichter fast um die Ecke ══
const KARTE27 = [[210, 700], [850, 622], [1010, 838], [370, 916]];
const karte27 = () => 1;
const S27 = S9;
const auto27 = (ctx, x, y, k) => { ctx.drawImage(art('s7 727 wagen', 600, 520, (c) => { c.translate(-660, -540); wagen9(c, S27, { innen: 0 }); const p = S27.pt; const [a, b] = [p(-0.42, 1.68, 0), p(0.42, 1.5, 0)]; form(c, (q) => q.roundRect(a[0], a[1], b[0] - a[0], b[1] - a[1] + 6, 8), '#7fd0e6', sh(a[0], a[1], b[0], b[1], '#eafcff', 0.6)); }, 1), x - 300 * k, y - 440 * k, 600 * k, 520 * k); };
const fahrt27 = (t, s) => { const u = c3i(lin(s.w('easy') - 0.2, s.w('away') + 0.75, t)); return { u, x: mix(1170, 1720, u), y: mix(520, 450, u), k: mix(0.66, 0.4, u) }; };
function h727(ctx, t, s) {
  steht(ctx, '727 ort', (c) => {
    flaeche(c, '727 nacht', -60, -60, W + 120, H + 120, (x, y) => 0.12 + 0.34 * fall(x, y, 1500, 330, 760, 0.7) + 0.2 * fall(x, y, 100, 700, 500), NASS);
    const random = prng(27); for (const [y0, f, l] of [[330, '#0d3541', 0.5], [372, '#0a2934', 0.35]]) for (let x = -60; x < W + 60;) { const [w, h] = [110 + 90 * random(), 100 + 110 * random()]; form(c, [[x, y0], [x, y0 - h * 0.7], [x + w / 2, y0 - h], [x + w, y0 - h * 0.7], [x + w, y0]], f, sh(x + w, y0 - h, x, y0, '#5fb0ba', l)); if (random() > 0.65) form(c, rect(x + w * 0.4, y0 - h * 0.5, 22, 28), '#d99a4e'); x += w + 8; }
    form(c, rect(-60, 366, W + 120, 60), '#17454f'); form(c, rect(-60, 420, W + 120, 170), '#0e3440', sh(1500, 400, 1100, 600, '#4a96a4', 0.6)); for (let x = -40; x < W; x += 190) form(c, [[x, 500], [x + 100, 500], [x + 92, 508], [x - 10, 508]], 'rgba(220,232,214,.5)'); // Straße
    for (const [x, y, w, q] of [[1240, 545, 190, 9], [1560, 470, 150, 7], [560, 560, 170, 8]]) form(c, (g) => g.ellipse(x, y, w, q, 0, 0, 7), 'rgba(190,232,232,.3)');
    for (const [x, h] of [[640, 300], [1500, 330]]) { form(c, rect(x, 424 - h, 10, h), '#07202a'); form(c, rect(x, 424 - h, 70, 9), '#07202a'); halo(c, x + 66, 434 - h, 170, '#ffd08a', 0.7); form(c, rect(x + 48, 430 - h, 34, 9), '#ffe9b4'); form(c, (g) => g.ellipse(x + 70, 520, 160, 20, 0, 0, 7), null, orb(x + 70, 520, 150, '#ffd08a', 0.4)); }
    form(c, [[1764, 150], [1980, 90], [1980, 640], [1764, 470]], '#0a2934', sh(1764, 300, 1900, 320, '#4a96a4', 0.5)); form(c, [[1740, 160], [1980, 70], [1980, 100], [1740, 186]], '#174550'); form(c, rect(1826, 270, 70, 96), '#04121a', sh(1826, 270, 1896, 366, '#3a7a84', 0.6));
    form(c, rect(-60, 586, W + 120, 40), '#2f6a70', sh(0, 580, 0, 626, '#7fb8b6', 0.4)); form(c, rect(-60, 622, W + 120, 540), '#0f3a3e', sh(-60, 700, 1100, 900, '#b98a50', 0.4)); const g2 = prng(6); for (let i = 0; i < 90; i++) { const [x, y] = [900 + 1060 * g2(), 650 + 420 * g2()]; strich(c, [[x, y], [x + 6 - 12 * g2(), y - 16 - 12 * g2()]], 'rgba(120,184,170,.3)', 3); }
    form(c, [[1010, 626], [1220, 626], [1560, 1160], [980, 1160]], '#3a6a70', sh(980, 1000, 1240, 700, '#ffcf86', 0.45)); for (const y of [700, 800, 930]) strich(c, [[1010 - (y - 626) * 0.05, y], [1220 + (y - 626) * 0.64, y]], 'rgba(6,28,36,.45)', 4);
    // die Stufe vor der Tür, warm beschienen
    form(c, [[-60, 560], [900, 540], [1130, 940], [-60, 980]], '#5f6a5c', sh(-60, 600, 1000, 860, '#ffd894', 0.95), sh(1130, 940, 900, 760, '#24505a', 0.5)); form(c, [[-60, 980], [1130, 940], [1130, 1160], [-60, 1160]], '#2a4a4c', sh(-60, 980, 700, 1160, '#c98f52', 0.7)); strich(c, [[-60, 980], [1130, 940]], '#ffe6b0', 5);
    for (const [x, y, w, q] of [[110, 850, 150, 26], [620, 598, 170, 15], [1010, 902, 70, 12]]) form(c, (g) => g.ellipse(x, y, w, q, 0.06, 0, 7), 'rgba(12,46,56,.55)', sh(x - w, y - q, x + w, y + q, '#ffe2a4', 0.6));
  }, { x: -60, y: -60, w: W + 120, h: H + 120 });
  if (!weg('auto')) { const a = fahrt27(t, s); drin(ctx, [[-20, -20], [1772, -20], [1772, H + 20], [-20, H + 20]], (c) => { for (const dx of [-88, 88]) { const g = a.k; form(c, [[a.x + (dx - 24) * g, a.y], [a.x + (dx + 24) * g, a.y], [a.x + (dx + 40) * g, a.y + 260 * g], [a.x + (dx - 40) * g, a.y + 260 * g]], null, sh(0, a.y, 0, a.y + 250 * g, '#ffab48', 0.6)); } auto27(c, a.x, a.y, a.k); }); }
  regen(ctx, t, { a: 0.55, schichten: [0, 1] });
  spritzer(ctx, t, 15, (q) => [80 + 1000 * q(), 620 + 420 * q(), 24 + 16 * q()], 0.8, 27);
  if (!weg('karte')) zeigKarte(ctx, KARTE27, s2(lin(s.w('number') - 0.4, s.w('away') + 0.6, t)));
  regen(ctx, t + 2, { a: 0.4, schichten: [2] });
}
const kartenbild = (lauf) => { const q = Math.round(lauf * 16) / 16; return art(`s7 727 karte ${q}`, 760, 440, (c) => { form(c, (g) => g.roundRect(10, 10, 740, 420, 18), '#e4d6b2', sh(0, 0, 500, 330, '#fff6da', 0.95), sh(760, 440, 380, 240, '#8aa09a', 0.6)); if (q > 0) form(c, (g) => blob(g, circlePts(400, 260, 150 + 190 * q, 14).map(([x, y], i) => [x + 30 * Math.sin(i * 2.3), 260 + (y - 260) * 0.55])), `rgba(60,110,122,${0.2 * q})`); type(c, 'HELPLINE', 380, 196, { size: 122, align: 'center', color: rgba('#17404c', 1 - 0.45 * q), sp: 6 }); type(c, 'CALL ANY TIME', 380, 268, { size: 36, font: 'sans', weight: 700, align: 'center', color: rgba('#17404c', 0.75 - 0.5 * q), sp: 7 }); const random = prng(33); for (let i = 0; i < 17; i++) { const [x, y0, l] = [96 + 570 * random(), 130 + 66 * random(), (90 + 180 * random()) * q]; if (l > 4) form(c, limb7([[x, y0], [x + 5 * random(), y0 + l * 0.6], [x - 3, Math.min(424, y0 + l)]], [3, 5 + 3 * random()]), 'rgba(23,64,76,.5)'); } }, 1.2); };
const zeigKarte = (ctx, Q, lauf) => { form(ctx, Q.map(([x, y]) => [x + 12, y + 20]), 'rgba(4,16,22,.5)'); const b = kartenbild(lauf); const [a, c, d] = [Q[0], Q[1], Q[3]]; ctx.save(); ctx.transform((c[0] - a[0]) / b.width, (c[1] - a[1]) / b.width, (d[0] - a[0]) / b.height, (d[1] - a[1]) / b.height, a[0], a[1]); ctx.drawImage(b, 0, 0); ctx.restore(); };
// 7.26 ⇒ 7.27: die Leinwand schließt sich zur Karte
const nach727 = wird(['karte', 'worte'], (ctx, u, A, B, t, s) => {
  umher(ctx, u, A, B, orte('7.25', rect(...WAND25), t, s), orte('7.27', KARTE27, t, s), (c, Q) => { form(c, Q, '#e9d9ae', sh(...Q[0], ...Q[2], '#fff8dc', 0.95)); const v = s2(lin(0.45, 0.9, u)); if (v > 0) blass(c, v, (q) => zeigKarte(q, Q, 0)); });
}, { lead: 0.35, dur: 1.1, an: 0.12, aus: 0.08 });

// ══ 7.28, 7.29 · das Telefon über der Schwelle ══
const PFOSTEN28 = [1178, 1262];
const TEL28 = { x: 800, y: 640, size: 780 };
/** Wo der Bildschirm in der Hand liegt, vom Zeichner selbst abgelesen */
const schirm28Q = (x, y) => { const Q = memo('s7 728 schirm', () => { const [, c] = canvas(W, H); let q4_; handMitTelefon(c, 0, 0, TEL28.size, (q) => { const m = q.getTransform(); q4_ = [[-180, -396], [180, -396], [180, 396], [-180, 396]].map(([a, b]) => [m.a * a + m.c * b + m.e, m.b * a + m.d * b + m.f]); }, { look: DIENST, side: 'left', elbow: [-560 - TEL28.x, 1300 - TEL28.y], roll: 58 }); return q4_; }); return Q.map(([a, b]) => [a + x, b + y]); };
const schirm28 = (t, an = 1) => (q) => {
  form(q, (c) => c.roundRect(-180, -396, 360, 792, 34), '#d9f4ea', orb(0, -60, 520, '#ffffff', 0.95), sh(0, 400, 0, 60, '#5fc4c4', 0.75)); if (an <= 0) return;
  q.save(); q.translate(0, 256); form(q, circlePts(0, -196, 78, 40), '#17606c', sh(60, -270, -30, -170, '#5fc4c4', 0.7)); form(q, (c) => blob(c, [[-40, -232, 1], [-22, -240], [-10, -212], [-20, -196], [18, -160], [34, -170], [46, -158], [38, -136, 1], [10, -136], [-42, -192]]), '#ffffff'); for (let i = 0; i < 3; i++) { const v = (((t * 0.8 + i / 3) % 1) + 1) % 1; q.save(); q.globalAlpha *= 0.5 * (1 - v); q.strokeStyle = '#17606c'; q.lineWidth = 6; q.beginPath(); q.arc(0, -196, 78 + 80 * v, 0, 7); q.stroke(); q.restore(); } q.restore();
  type(q, 'HELPLINE', -52, -262, { size: 64, align: 'center', color: '#103d47', sp: 1 }); type(q, 'CALLING', -52, -210, { size: 30, font: 'sans', weight: 700, align: 'center', color: '#17606c', sp: 6 }); form(q, circlePts(0, 300, 46, 30), '#d08a32', sh(40, 230, -20, 300, '#ffe0a0', 0.8)); form(q, (c) => c.roundRect(-24, 291, 48, 18, 9), '#fff6dc');
};
function h728(ctx, t, s) {
  steht(ctx, '728 ort', (c) => {
    flaeche(c, '728 raum', -60, -60, W + 120, H + 120, (x, y) => (x < 1220 ? 0.1 + 0.3 * fall(x, y, 260, 420, 620, 0.9) : 0.42 + 0.5 * fall(x, y, 1700, 330, 560)), [[0, '#041019'], [0.2, '#0b2f3b'], [0.38, '#1f6470'], [0.45, '#6a4a34'], [0.7, '#c08448'], [1, '#ffd894']], { grain: 0.3 });
    for (const [x, y, q, f, a] of [[150, 250, 62, '#ffc878', 0.5], [330, 380, 40, '#8fd8dc', 0.42], [70, 520, 50, '#8fd8dc', 0.3], [470, 210, 30, '#ffb45c', 0.36], [560, 330, 44, '#ffc878', 0.22], [980, 190, 36, '#8fd8dc', 0.28], [1060, 330, 26, '#ffc878', 0.3]]) form(c, circlePts(x, y, q, 34), rgba(f, a), sh(x - q, y - q, x + q, y + q, '#ffffff', 0.12));
    for (let x = 1290; x < W + 60; x += 92) form(c, rect(x, -60, 34, 1000), 'rgba(255,226,170,.14)'); form(c, rect(1262, 800, 720, 26), '#5a3622', sh(0, 796, 0, 826, '#ffd9a0', 0.8)); form(c, rect(1262, 826, 720, 120), '#7a4a2c', sh(1900, 830, 1400, 940, '#e0a35a', 0.5));
    form(c, rect(PFOSTEN28[0], -60, 84, 1060), '#7a4c30', sh(PFOSTEN28[1] + 8, 0, PFOSTEN28[0] + 30, 0, '#ffdca0', 0.9), sh(PFOSTEN28[0] - 8, 0, PFOSTEN28[0] + 26, 0, '#24606c', 0.8)); form(c, rect(PFOSTEN28[0] + 38, -60, 5, 1060), 'rgba(24,12,10,.4)');
    // die Schwelle
    form(c, [[-60, 940], [W + 60, 940], [W + 60, 1160], [-60, 1160]], '#3a2a24', sh(1700, 960, 900, 1080, '#e0a35a', 0.8), sh(-60, 0, 700, 0, '#0a2630', 0.85)); form(c, rect(-60, 932, W + 120, 20), '#b98a50', sh(-60, 0, 900, 0, '#2c6a74', 0.9), sh(1980, 0, 1400, 0, '#ffe6b0', 0.8));
  });
  regen(ctx, t, { a: 0.32, schichten: [1, 2], x: -20, y: -20, w: 1198, h: 954 });
  if (weg('hand')) return;
  rand7(ctx, '728', 980, 480, 780, 0.72);
  const o = s.r('7.28'); const da = q4(lin(o - 0.1, s.w('holds') + 0.35, t)); void da;
  const vor = s2(lin(s.w('and holds') - 0.2, s.w('phone') + 0.1, t)); const zitter = [3 * Math.sin(t * 1.9), 4 * Math.sin(t * 1.3)]; const [x, y] = [TEL28.x + mix(-170, 60, vor) + zitter[0], TEL28.y + mix(60, 0, vor) + zitter[1]];
  halo(ctx, x + 90, y - 180, 900, '#c9fff2', 0.5 + 0.03 * Math.sin(t * 5)); 
  telhand28(ctx, x, y, t);
  // ihre Hand
  const kommt = q4(lin(s.r('7.29') + 0.0, s.w('take') + 0.75, t)); if (kommt > 0 && !weg('sie')) { const zoegert = s2(lin(s.w('not') - 0.1, s.w('not') + 0.5, t)); const [hx, hy] = [mix(2280, 1500, kommt) + 34 * zoegert + 3 * Math.sin(t * 2.3), mix(700, 500, kommt) + 10 * zoegert + 4 * Math.sin(t * 1.7)]; ihre28(ctx, hx, hy, t); }
}
const telhand28 = (ctx, x, y, t) => handMitTelefon(ctx, x, y, TEL28.size, schirm28(t), { look: DIENST, side: 'left', elbow: [-560, 1300], l: 0.25, r: 0.6, top: 0.8, shade: 0.8, roll: 58 });
const ihre28 = (ctx, x, y, t) => hand(ctx, x, y, 620, { pose: mixPose(POSE.reach, POSE.relaxed, 0.3), side: 'left', yaw: 160, roll: -78, look: FRAU.look, elbow: [x + 900, y + 420], l: 0.9, r: 0.5, top: 0.6, shade: 0.75, t });
const nach728 = wird(['auto', 'karte', 'hand'], (ctx, u, A, B, t, s) => {
  // die Rücklichter laufen rückwärts, die Karte hebt sich
  const [x, y] = ort('7.28', [TEL28.x - 170, TEL28.y + 60], t, s); const von = orte('7.27', KARTE27, t, s); const nach = orte('7.28', schirm28Q(TEL28.x - 170, TEL28.y + 60), t, s); void x; void y;
  umher(ctx, u, A, B, von, nach, (c, Q) => { const v = s2(lin(0.3, 0.75, u)); if (v < 1) blass(c, 1, (q) => zeigKarte(q, Q, mix(1, 0, u))); if (v > 0) blass(c, v, (q) => form(q, Q, '#d9f4ea')); });
  if (u < 0.5) { const a = fahrt27(t, s); const z = q4(lin(0, 0.5, u)); const [px, py] = ort('7.27', [mix(a.x, 1300, z), mix(a.y, 470, z)], t, s); blass(ctx, 1 - s2(lin(0.3, 0.5, u)), (c) => auto27(c, px, py, mix(a.k, 0.7, z) * ortK('7.27', t, s))); }
}, { lead: 0.45, dur: 1.15, an: 0.05, aus: 0.16 });
// ══ 7.30 · zehn Türen, bei vier geht das Oberlicht an ══
const TUER30 = (i) => 116 + i * 187.6; const FUSS30 = 742; const HELL30 = [1, 4, 6, 8];
const an30 = (i, t, s) => { const n = HELL30.indexOf(i); return n < 0 ? 0 : s2(lin(s.w('fell') - 0.1 + n * 0.3, s.w('fell') + 0.35 + n * 0.3, t)); };
const tuerbild30 = (an) => art(`s7 730 tuer ${an}`, 260, 400, (c) => haustuer(c, 130, 380, 262, { licht: an ? 1 : 0, tag: an ? 0.75 : 0.12 }), 1.15);
function h730(ctx, t, s) {
  steht(ctx, '730 ort', (c) => {
    flaeche(c, '730 himmel', -60, -60, W + 120, 520, (x, y) => 0.14 + 0.36 * clamp((y + 60) / 480) ** 1.4 + 0.14 * fall(x, y, 1100, 440, 700, 0.6), NASS); const random = prng(730);
    const ton = ['#12404d', '#1d4a50', '#3b3a4e', '#0f3543', '#4a3a3a']; for (let i = 0; i < 10; i++) { const x = TUER30(i) - 94; const oben = 356 - 34 * ((i * 7) % 4) * 0.6; form(c, rect(x, oben, 188, FUSS30 - oben), ton[(i * 3) % 5], sh(x + 188, oben, x + 40, oben + 160, '#4a96a4', 0.3), sh(0, FUSS30, 0, 520, '#04121a', 0.6)); for (let y = oben + 34; y < FUSS30; y += 26) form(c, rect(x, y, 188, 3), 'rgba(4,14,20,.35)'); form(c, rect(x - 5, oben - 14, 198, 20), '#1f5a66', sh(0, oben - 16, 0, oben + 8, '#7fc0c6', 0.7)); if (random() > 0.45) { form(c, rect(x + 120, oben - 66, 34, 56), '#0a2833'); form(c, rect(x + 115, oben - 70, 44, 10), '#1f5a66'); } }
    form(c, rect(-60, FUSS30, W + 120, 34), '#2f6a72', sh(0, FUSS30 - 6, 0, FUSS30 + 30, '#9fd6d4', 0.6)); form(c, rect(-60, FUSS30 + 34, W + 120, 14), '#0a2a34'); flaeche(c, '730 strasse', -60, FUSS30 + 48, W + 120, 340, (x, y) => 0.16 + 0.34 * fall(x, y, 1000, 800, 900, 0.2), NASS);
  });
  for (let i = 0; i < 10; i++) {
    const an = an30(i, t, s); const x = TUER30(i);
    ctx.drawImage(tuerbild30(0), x - 130, FUSS30 - 380, 260, 400); if (an > 0) blass(ctx, an, (c) => c.drawImage(tuerbild30(1), x - 130, FUSS30 - 380, 260, 400));
    // Spiegel auf der nassen Straße
    ctx.save(); ctx.beginPath(); ctx.rect(x - 130, FUSS30 + 50, 260, 290); ctx.clip(); const T30 = 0.3 + 0.28 * an; ctx.globalAlpha *= T30; for (let k = 0; k < 34; k++) { const y = FUSS30 + 50 + k * 8; const dx = 6 * Math.sin(t * 2.1 + k * 0.5 + i) * (0.2 + k / 30); for (const [n, a] of an <= 0 ? [[0, 1]] : an >= 1 ? [[1, 1]] : [[0, (1 - an) / (1 - T30 * an)], [1, an]]) { ctx.save(); ctx.globalAlpha *= a; ctx.drawImage(tuerbild30(n), 0, (380 - (k + 1) * 10) * 1.15, 260 * 1.15, 10 * 1.15, x - 130 + dx, y, 260, 8.6); ctx.restore(); } } ctx.restore();
    if (an > 0) { halo(ctx, x, FUSS30 - 290, 260, P.amber, 0.75 * an); ctx.save(); ctx.globalAlpha *= an; form(ctx, [[x - 40, FUSS30 + 50], [x + 40, FUSS30 + 50], [x + 74, 1100], [x - 74, 1100]], null, sh(0, FUSS30 + 50, 0, 1080, '#ffc468', 0.55)); ctx.restore(); }
  }
  regen(ctx, t, { a: 0.32, schichten: [0, 1] }); spritzer(ctx, t, 14, (q) => [1920 * q(), 810 + 250 * q(), 22 + 12 * q()], 0.7, 30);
  if (weg('worte')) return;
  const w = lin(s.w('forty') - 0.5, s.w('forty') + 0.1, t); steigt(ctx, 'AROUND 40% FEWER', 960, 208, 132, w, { align: 'center', color: '#fff0c8', sp: 3 });
  const e = s2(lin(s.w('forty') + 0.1, s.w('percent') + 0.35, t)); if (e > 0) type(ctx, 'ONE STUDY, MARYLAND · KILLINGS OF WOMEN BY MEN', 960, 268, { size: 30, font: 'sans', weight: 700, sp: 4, align: 'center', color: '#bfe9ec', a: e });
}
// 7.29 ⇒ 7.30: das Licht des Telefons wird eine Linie quer durchs Land, an ihr geht das Bild auf
const nach730 = wird(null, (ctx, u, A, B, t, s) => {
  const e = q4(lin(0, 0.5, u)); const auf = c3i(lin(0.3, 0.8, u)) * 0.35 + 0.65 * s2(lin(0.38, 1, u)); const y = ort('7.30', [0, FUSS30], t, s)[1]; const Q0 = orte('7.28', schirm28Q(TEL28.x + 60 + 3 * Math.sin(t * 1.9), TEL28.y + 4 * Math.sin(t * 1.3)), t, s); const m0 = [(Q0[0][0] + Q0[2][0]) / 2, (Q0[0][1] + Q0[2][1]) / 2]; const zu = q4(lin(0.04, 0.42, u)); const lang = q4(lin(0.24, 0.62, u)); const my = mix(m0[1], y, zu); const Q1 = [[m0[0] - 190, my - 5], [m0[0] + 190, my - 5], [m0[0] + 190, my + 5], [m0[0] - 190, my + 5]]; const Q = zug(zug(Q0, Q1, zu), [[-60, y - 5], [W + 60, y - 5], [W + 60, y + 5], [-60, y + 5]], lang); const hell = s2(lin(0, 0.16, u));
  legt(ctx, A, [0, 0], [0, 0]); blass(ctx, 0.96 * s2(lin(0.06, 0.34, u)), (c) => form(c, rect(-10, -10, W + 20, H + 20), '#041019'));
  if (auf > 0) { const [o, n] = [y * (1 - auf), y + (H - y) * auf]; drin(ctx, rect(-20, o, W + 40, n - o), (c) => { legt(c, B, [0, 0], [0, 0]); }); for (const [z, f] of [[o, 1], [n, 1]]) if (auf < 0.99) form(ctx, rect(-20, z - 3, W + 40, 6), rgba('#d9f4ea', f * (1 - auf))); }
  blass(ctx, 1 - s2(lin(0.45, 0.8, u)), (c) => { halo(c, mix(m0[0], 960, lang), my, 420 + 700 * lang, '#c9fff2', 0.5, { flat: mix(1, 0.3, zu) }); blass(c, hell, (q) => form(q, Q, '#e6fff6')); }); void e;
}, { lead: 0.42, dur: 1.15, an: 0.07, aus: 0.06 });

// ══ 7.31 · über seinem Kopf geht das Telefon von Hand zu Hand ══
const KIND31 = { x: 960, y: 1030, h: 600 };
function h731(ctx, t, s) {
  steht(ctx, '731 flur', (c) => {
    flaeche(c, '731 wand', -60, -60, W + 120, H + 120, (x, y) => 0.14 + 0.66 * fall(x, y, 960, 170, 760, 0.8), [[0, '#0b1016'], [0.25, '#1c2a30'], [0.5, '#5a4436'], [0.78, '#b0804e'], [1, '#f6d290']]); for (let x = 40; x < W; x += 120) form(c, rect(x, -60, 46, 980), 'rgba(255,226,170,.06)');
    form(c, rect(-60, 850, W + 120, 60), '#5a3a28', sh(0, 846, 0, 910, '#d79a5c', 0.6)); form(c, rect(-60, 910, W + 120, 250), '#33241f', sh(960, 900, 960, 1100, '#8f5f3a', 0.7)); for (let i = -7; i <= 7; i++) strich(c, [[960 + i * 150, 910], [960 + i * 250, 1140]], 'rgba(12,8,8,.45)', 4);
    form(c, rect(830, 60, 260, 850), '#4a3024', sh(1100, 0, 1040, 0, '#ffd9a0', 0.4), sh(820, 0, 880, 0, '#ffd9a0', 0.4)); form(c, rect(852, 84, 216, 826), '#0c2a34', sh(960, 100, 960, 800, '#3a8a94', 0.5));
  });
  const o = s.r('7.31'); const u = q4(lin(s.w('nobody') - 0.05, s.w('phone') + 0.35, t)); const px = mix(778, 1142, u); const py = 236 - 70 * Math.sin(Math.PI * u); void o;
  halo(ctx, px, py, 520, '#c9fff2', 0.75);
  const noch31 = 1 - s2(lin(s.r('7.32') - 0.42, s.r('7.32') - 0.1, t)); if (noch31 > 0) wurf(ctx, KIND31.x, KIND31.y, KIND31.h, [0, 90], (c) => personF(c, 0, 0, 1000, { look: flatLook('#0a0808'), hair: 'curl' }), 0.5 * noch31);
  if (weg('kind') === false) { kind31(ctx, KIND31.x, KIND31.y, KIND31.h, t, 0.5 * (u - 0.5)); }
  if (weg('leute')) return;
  personS(ctx, 430, 1130, 1500, { look: DIENST, t, arms: 'open', act: 0.1, l: 0.3, r: 1, shade: 0.75 });
  personS(ctx, 1490, 1130, 1500, { ...FRAU, t: t + 1, flip: true, arms: 'open', act: 0.1, l: 0.4, r: 1, shade: 0.7 });
  ctx.save(); ctx.translate(px, py - 44); ctx.rotate(mix(-0.35, 0.35, u)); form(ctx, (q) => q.roundRect(-52, -98, 104, 196, 18), '#0c2a34', sh(-60, -100, 0, 0, '#9fdadb', 0.8)); form(ctx, (q) => q.roundRect(-44, -88, 88, 176, 12), '#e6fff6', sh(0, 90, 0, -20, '#7fd6d0', 0.7)); form(ctx, circlePts(0, -14, 24, 24), '#17606c'); ctx.restore();
}
const kind31 = (ctx, x, y, h, t, blick = 0) => personF(ctx, x, y, h, { ...KIND, t, back: 1, arms: 'down', turn: blick, nod: 0.5, l: 0.6, r: 0.6, shade: 0.75 });
const nach731 = { k: 'fn', lead: 0.55, dur: 1.4, fn: (ctx, u, before, after, t, s) => { const [x, y] = [TUER30(4), FUSS30 - 278]; hinein(ctx, u, before, after, { von: resample(orte('7.30', nimm(41, (i) => { const a = Math.PI * (1 + i / 40); return [x + 60 * Math.cos(a), y + 60 * Math.sin(a)]; }).concat([[x - 60, y]]), t, s), 80), nach: [960, 300, 1300], rand: '#ffe0a0' }); } };

// ══ 7.32 · Claudes Wunsch: eine Schulkrankenschwester, die fragt ══
const BLASE32 = { x: 985, y: 262, w: 270 };
function h732(ctx, t, s) {
  steht(ctx, '732 zimmer', (c) => {
    flaeche(c, '732 wand', -60, -60, W + 120, H + 120, (x, y) => 0.36 + 0.6 * fall(x, y, 520, 300, 1000, 0.9), [[0, '#0f3543'], [0.35, '#2f7a80'], [0.6, '#7fb8ac'], [0.82, '#d9e2bc'], [1, '#fff4d2']]);
    form(c, rect(-60, 640, W + 120, 250), '#2f7a80', sh(300, 640, 900, 860, '#bfe0cc', 0.6)); form(c, rect(-60, 632, W + 120, 14), '#e8c98e'); form(c, rect(-60, 880, W + 120, 280), '#7a6a50', sh(500, 880, 700, 1140, '#ffe6b0', 0.8), sh(1980, 1140, 1300, 900, '#1d3a40', 0.7)); form(c, rect(-60, 874, W + 120, 12), '#1d5a62');
    // Fenster mit hellem Regenmorgen
    form(c, rect(150, 90, 420, 430), '#e8c98e', sh(570, 90, 150, 520, '#fff8dc', 0.7)); form(c, rect(172, 112, 376, 386), '#cfeae0', orb(360, 280, 340, '#ffffff', 0.95)); form(c, [[172, 430], [260, 380], [380, 420], [548, 370], [548, 498], [172, 498]], '#8fc4b4'); form(c, rect(354, 112, 12, 386), '#e8c98e'); form(c, rect(172, 296, 376, 11), '#e8c98e');
    form(c, [[180, 886], [640, 886], [900, 1140], [300, 1140]], null, sh(400, 880, 560, 1120, '#fff6d4', 0.6));
    // Waage mit Messlatte
    form(c, rect(300, 850, 210, 40), '#174b57', sh(300, 840, 420, 890, '#8cd0d2', 0.8)); form(c, rect(286, 838, 238, 16), '#d9e8e0'); form(c, rect(320, 330, 20, 510), '#e9e2c8', sh(350, 0, 320, 0, '#8aa09a', 0.7)); for (let i = 0; i < 20; i++) form(c, rect(320, 350 + i * 24, i % 5 ? 9 : 16, 3), '#174b57'); form(c, rect(318, 470, 84, 14), '#c9812f'); form(c, circlePts(330, 318, 36, 30), '#174b57', sh(300, 290, 340, 330, '#8cd0d2', 0.8)); form(c, circlePts(330, 318, 26, 30), '#fff4d2');
    // Tür mit Schild
    form(c, rect(1420, 66, 400, 822), '#1d5a62', sh(1420, 0, 1500, 0, '#8cc4b8', 0.6)); form(c, rect(1444, 92, 352, 796), HZ.hell, sh(1440, 200, 1700, 500, HZ.licht, 0.85), sh(1800, 880, 1600, 600, HZ.dunkel, 0.6)); form(c, circlePts(1478, 560, 18, 20), '#d8b25a', orb(1472, 552, 18, '#fff6d0', 0.9)); form(c, (q) => q.roundRect(1508, 150, 224, 260, 18), '#0f3543', sh(1500, 140, 1640, 300, '#4a96a4', 0.6));
    // Regal mit Pflasterglas
    form(c, rect(1010, 560, 330, 18), HZ.grund, sh(0, 556, 0, 580, HZ.licht, 0.7)); form(c, rect(1030, 578, 14, 34), HZ.dunkel); form(c, rect(1306, 578, 14, 34), HZ.dunkel);
    form(c, (q) => q.roundRect(1200, 440, 104, 120, 18), 'rgba(226,246,240,.55)', sh(1190, 440, 1240, 500, '#ffffff', 0.9)); form(c, rect(1206, 424, 92, 22), '#c9812f'); const random = prng(12); for (let i = 0; i < 9; i++) { c.save(); c.translate(1222 + 60 * random(), 476 + 74 * random()); c.rotate(random() * 3); form(c, (q) => q.roundRect(-24, -8, 48, 16, 8), '#e2a878'); form(c, rect(-8, -8, 16, 16), '#fbe6c8'); c.restore(); }
    for (const [x, h, f] of [[1040, 90, '#4a96a4'], [1082, 104, '#e0b060'], [1120, 82, '#7a4a5e']]) form(c, rect(x, 560 - h, 34, h), f, sh(x, 0, x + 34, 0, '#fff0c8', 0.5));
  });
  ki(ctx, 'claude', 1620, 262, 66, { name: 'unten', schrift: 34, t, wach: s2(lin(s.w('Claude') - 0.2, s.w('Claude') + 0.3, t)) });
  const da32 = s2(lin(s.r('7.32') + 0.4, s.r('7.32') + 1.05, t)); if (da32 > 0) wurf(ctx, 700, 938, 500, [140, 70], (c) => personF(c, 0, 0, 1000, { look: flatLook('#1d2a2c'), hair: 'curl' }), 0.35 * da32);
  if (!weg('kind')) { kind32(ctx, 700, 938, 500, t); }
  if (!weg('schwester')) {
    form(ctx, (q) => q.roundRect(1080, 772, 190, 30, 12), '#174b57', sh(1080, 760, 1180, 800, '#8cd0d2', 0.8)); for (const x of [1104, 1236]) form(ctx, rect(x, 800, 12, 138), '#0f3543');
    wurf(ctx, 1160, 940, 780, [160, 60], (c) => personF(c, 0, 0, 1000, { look: flatLook('#1d2a2c'), sit: 1 }), 0.3);
    const fragt = s2(lin(s.w('asks') - 0.4, s.w('asks') + 0.2, t)); personS(ctx, 1160, 940, 780, { look: PFLEGE, hair: 'bun', t, flip: true, sit: 1, arms: 'open', act: 0.15 + 0.4 * fragt, bow: 0.06 + 0.06 * fragt, nod: -0.15, l: 0.4, r: 1, shade: 0.55 });
  }
  rand7(ctx, '732', 960, 460, 720, 0.85);
  if (!weg('blase')) blase(ctx, BLASE32.x, BLASE32.y, BLASE32.w, { leer: true, ton: 'papier', auf: bk(lin(s.w('asks') - 0.1, s.w('asks') + 0.4, t)), hoch: 0.5, spitze: 'rechts', licht: 0.3, t, tippt: 0 });
}
const PFLEGE = dress(['#e6e2cc', '#ffffff', '#8fb0aa'], 'deep', { hair: '#17131f' });
const kind32 = (ctx, x, y, h, t) => personF(ctx, x, y, h, { ...KIND, t, back: 1, arms: 'down', turn: 0.75, nod: 0.12, l: 0.9, r: 0.5, shade: 0.6 });
const nach732 = wird(['kind', 'blase'], (ctx, u, A, B, t, s) => {
  const box = (x, y, h) => rect(x - 0.17 * h, y - h, 0.34 * h, h); const von = orte('7.31', box(KIND31.x, KIND31.y, KIND31.h), t, s); const nach = orte('7.32', box(700, 938, 500), t, s);
  umher(ctx, u, A, B, von, nach, (c, Q) => { const h = Q[2][1] - Q[1][1]; const [x, y] = [(Q[0][0] + Q[1][0]) / 2, Q[2][1]]; personF(c, x, y, h, { ...KIND, t, back: 1, arms: 'down', turn: mix(0.2, 0.75, s2(u)), nod: mix(0.5, 0.12, s2(u)), l: 0.8, r: 0.5, shade: 0.7 }); });
}, { lead: 0.42, dur: 1.15, an: 0.05, aus: 0.05 });

// ══ 7.33 bis 7.35 · Packpapier: MINE in jedem Umriss, Linien zu denen, denen man es sagen kann ══
const KIDS33 = [{ x: 520, y: 742, h: 540, arm: 1, f: '#1b7f8a' }, { x: 880, y: 748, h: 556, arm: 0.3, f: '#7a4f9a' }, { x: 1240, y: 742, h: 536, arm: 0.2, f: '#3f7a3a' }];
const umriss33 = (k) => { const K = KIDS33[k]; const a = (side) => { const hoch = side < 0 ? K.arm : [0.3, 0.55, 1][k]; const E = [mix(226, 262, hoch), mix(-520, -716, hoch)]; const F = [mix(276, 372, hoch), mix(-330, -930, hoch)]; const S0 = [118, -700]; const n = (p, q, d) => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]); return [((q[1] - p[1]) / l) * d, (-(q[0] - p[0]) / l) * d]; }; const [n1, n2] = [n(S0, E, 42), n(E, F, 36)]; const v = [(F[0] - E[0]) / Math.hypot(F[0] - E[0], F[1] - E[1]), (F[1] - E[1]) / Math.hypot(F[0] - E[0], F[1] - E[1])]; const plus = (p, q, f = 1) => [p[0] + q[0] * f, p[1] + q[1] * f]; const m = [(n1[0] + n2[0]) / 2, (n1[1] + n2[1]) / 2]; return [plus(S0, n1), plus(E, m), plus(F, n2, 0.9), plus(plus(F, v, 40), n2, 1.35), plus(F, v, 92), plus(plus(F, v, 40), n2, -1.35), plus(F, n2, -0.9), plus(E, m, -1), plus(S0, n1, -1), [156, -560]]; }; const half = (side) => [[26, -1000], [104, -950], [116, -862], [62, -790], ...a(side), [168, -420], [206, -120], [262, -34], [236, 4], [120, 0], [96, -70], [44, -350]].map(([x, y]) => [side * x, y]); const pts = [...half(1), [0, -388], ...half(-1).toReversed()]; return spline([...pts, pts[0]], 260).map(([x, y]) => [K.x + (x * K.h) / 1000, K.y + (y * K.h) / 1000]); };
const ERWACHSEN33 = [[156, 330, WHO.mappe], [1716, 556, { look: dress(['#2f7a80', '#ffe6b0', '#174b57'], 'deep', { hair: '#17131f' }), hair: 'short' }], [1716, 300, { look: dress(['#a8703e', '#ffe6b0', '#5a3622'], 'light', { hair: '#8a5a2a' }), hair: 'bob' }]];
const linie33 = (k) => spline([[[300, 262], [236, 250], [262, 324]], [[1010, 560], [1130, 690], [1360, 670], [1606, 556]], [[1462, 262], [1530, 236], [1606, 300]]][k], 40);
const MALT33 = [[330, 930, -70, '#e0a030', 'light', '#6b4326'], [712, 950, -90, '#8a3f5e', 'deep', '#17131f'], [1080, 940, -100, '#3a7f8a', 'tan', '#8a5a2a']];
/** Ein dicker Wachsmalstift mit Papierhülse, Spitze bei 0/0, er zeigt nach links */
const wachs33 = (ctx, x, y, a, f, l = 170) => { ctx.save(); ctx.translate(x, y); ctx.rotate(a); form(ctx, (q) => q.roundRect(24, 8, l - 10, 34, 8), 'rgba(80,46,22,.35)'); form(ctx, [[0, -5], [30, -17], [30, 17], [0, 5]], f, sh(0, -16, 6, 10, '#fff0cc', 0.55)); form(ctx, (q) => q.roundRect(28, -18, l - 28, 36, 7), f, sh(0, -22, 0, 10, '#fff6dc', 0.7), sh(0, 22, 0, 2, '#20140f', 0.4)); for (const v of [44, l - 26]) form(ctx, rect(v, -18, 7, 36), 'rgba(24,16,14,.55)'); form(ctx, (q) => q.ellipse(28 + (l - 62) / 2 + 10, 0, 26, 9, 0, 0, 7), 'rgba(255,246,220,.75)'); ctx.restore(); };
/** Wachsmalstriche, die eine Fläche ausmalen */
const malt33 = (c, pfad, f, seed) => { drin(c, pfad, (q) => { form(q, rect(-700, -1200, 1400, 1400), f); const random = prng(seed); for (let i = 0; i < 90; i++) { const [x, y] = [-420 + 840 * random(), -1060 + 1080 * random()]; strich(q, [[x, y], [x + 70, y - 60 - 20 * random()]], random() > 0.45 ? 'rgba(255,244,214,.3)' : 'rgba(40,20,30,.16)', 9); } }); };
const HAUT33 = ['#e2ac7c', '#9a623c', '#cf9468']; const HAAR33 = ['#6b4326', '#2a1c1a', '#b9812f']; const HOSE33 = ['#c9973a', '#7a4f9a', '#2f5a9a'];
/** Das ausgemalte Kind im Umriss: Haut, Haare, Pullover oder Kleid, Hose, Schuhe. Gemalt wie von Kinderhand */
const puppe33 = (k) => art(`s7 733 puppe ${k}`, 560, 700, (c) => {
  const K = KIDS33[k]; c.translate(280, 600); c.scale(K.h / 1000, K.h / 1000); const L = umriss33(k).map(([x, y]) => [((x - K.x) * 1000) / K.h, ((y - K.y) * 1000) / K.h]);
  drin(c, L, (q) => {
    malt33(q, rect(-600, -1100, 1200, 1200), HAUT33[k], 40 + k);
    if (k !== 1) malt33(q, [[-240, -420], [240, -420], [300, 60], [-300, 60]], HOSE33[k], 50 + k);
    malt33(q, [[-70, -812], [70, -812], [250, -760], [250, -470], [214, -400], [-214, -400], [-250, -470], [-250, -760]], K.f, 60 + k);
    malt33(q, rect(-400, -62, 800, 120), '#3a2a3a', 70 + k);
    if (k === 0) for (const y of [-770, -690, -450]) form(q, rect(-300, y, 600, 26), 'rgba(255,244,214,.8)');
  });
  if (k === 1) { const R = [[-150, -520], [150, -520], [262, -210], [174, -190], [88, -212], [0, -188], [-88, -212], [-174, -190], [-262, -210]]; malt33(c, R, K.f, 81); const D = [...R, R[0]]; strich(c, resample(D, 80), mixHex(K.f, '#1b1412', 0.25), 16); for (const [x, y] of [[-150, -270], [-50, -260], [60, -262], [160, -276], [-100, -330], [104, -334]]) form(c, circlePts(x, y, 17, 14), '#ffe6a4'); }
  // Haare über den Rand hinaus
  const random = prng(90 + k); const H0 = HAAR33[k];
  if (k === 0) for (let i = 0; i < 16; i++) { const a = Math.PI * (0.98 + 1.04 * (i / 15)); const [x, y] = [112 * Math.cos(a), -900 + 104 * Math.sin(a)]; strich(c, nimm(22, (n) => { const w = n * 0.62; const q = 8 + n * 1.3; return [x + q * Math.cos(w), y + q * Math.sin(w)]; }), H0, 12); }
  if (k === 1) { form(c, (q) => blob(q, [[-118, -870, 1], [-104, -980], [0, -1024], [104, -980], [118, -870, 1], [60, -950], [-60, -950]]), H0); for (const w of [-1, 1]) { form(c, circlePts(w * 146, -968, 52, 26), H0); strich(c, nimm(40, (n) => [w * 146 + n * 1.2 * Math.cos(n * 0.55), -968 + n * 1.2 * Math.sin(n * 0.55)]), '#5a3a34', 7); form(c, circlePts(w * 112, -936, 17, 12), '#ffe6a4'); } }
  if (k === 2) for (let i = 0; i < 20; i++) { const a = Math.PI * (1.02 + 0.96 * (i / 19)); strich(c, [[96 * Math.cos(a), -884 + 92 * Math.sin(a)], [(148 + 22 * random()) * Math.cos(a), -884 + (146 + 24 * random()) * Math.sin(a)]], H0, 20); }
}, 1.4);
/** Was sie sonst noch aufs Papier gemalt haben: Sonne, Blumen, Schmetterling, Stern */
const gemalt33 = (c) => {
  { const [x, y] = [312, 128]; for (let i = 0; i < 12; i++) { const a = (i / 12) * 6.2832; strich(c, [[x + 56 * Math.cos(a), y + 56 * Math.sin(a)], [x + 84 * Math.cos(a), y + 84 * Math.sin(a)]], '#e0a030', 9); } strich(c, nimm(90, (n) => [x + n * 0.48 * Math.cos(n * 0.5), y + n * 0.48 * Math.sin(n * 0.5)]), '#e0a030', 9); }
  for (const [x, y, f, r] of [[700, 640, '#e0a030', 20], [738, 676, '#5a7fc0', 14], [1064, 650, '#1b7f8a', 19], [330, 640, '#7a4f9a', 19], [1452, 610, '#e0a030', 16]]) { strich(c, [[x, y + 14], [x + 4, y + 70]], '#3f7a3a', 7); for (let i = 0; i < 6; i++) form(c, circlePts(x + r * Math.cos(i * 1.047), y + r * Math.sin(i * 1.047), r * 0.62, 14), f); form(c, circlePts(x, y, r * 0.5, 14), '#fff0c0'); }
  { const [x, y] = [1070, 470]; for (const w of [-1, 1]) for (const [dy, q] of [[-18, 24], [16, 17]]) form(c, circlePts(x + w * 23, y + dy, q, 20), w < 0 ? '#5a7fc0' : '#e0a030'); strich(c, [[x, y - 34], [x, y + 32]], '#3a2a3a', 7); }
};
function h733(ctx, t, s) {
  steht(ctx, '733 papier', (c) => {
    flaeche(c, '733 boden', -60, -60, W + 120, H + 120, (x, y) => 0.24 + 0.36 * fall(x, y, 700, 300, 1100), NASS); for (let x = -60; x < W + 60; x += 150) form(c, rect(x, -60, 4, H + 120), 'rgba(4,16,22,.4)');
    const Q = [[196, 44], [1560, 28], [1574, 1016], [206, 1034]]; form(c, Q.map(([x, y]) => [x + 16, y + 20]), 'rgba(3,12,18,.5)'); form(c, Q, '#c39a66', orb(620, 380, 900, '#e6c48c', 0.85), sh(1574, 1016, 1250, 780, '#8a5f3a', 0.6)); const random = prng(33); drin(c, Q, (q) => { for (let i = 0; i < 420; i++) { const [x, y, l] = [200 + 1350 * random(), 40 + 980 * random(), 10 + 24 * random()]; strich(q, [[x, y], [x + l, y + 6 * random() - 3]], random() > 0.5 ? 'rgba(110,70,40,.2)' : 'rgba(255,240,206,.28)', 1.6); } for (const x of [430, 1010]) form(q, [[x, 40], [x + 12, 40], [x + 20, 1040], [x + 4, 1040]], 'rgba(110,70,40,.14)', sh(x + 12, 0, x, 0, '#fff0cc', 0.4)); });
    form(c, (g) => blob(g, [[1560, 28, 1], [1598, 60], [1610, 520], [1600, 990], [1574, 1016, 1]]), '#e0bc84', sh(1610, 0, 1566, 0, '#7d5638', 0.8)); // die Rolle am Rand
    gemalt33(c); wachs33(c, 1462, 402, 0.5, '#1b7f8a', 150); wachs33(c, 1448, 486, -0.16, '#e0a030', 138);
    for (const [x, y, a, f] of [[1330, 950, 0.4, '#1b7f8a'], [1400, 976, -0.7, '#7a4f9a'], [1470, 936, 1.1, '#3f7a3a']]) { c.save(); c.translate(x, y); c.rotate(a); form(c, (q) => q.roundRect(-34, -9, 68, 18, 8), f, sh(0, -10, 0, 6, '#fff0cc', 0.5)); c.restore(); }
  });
  rand7(ctx, '733', 900, 560, 800, 0.95);
  const o = s.r('7.33'); const wann = [o - 0.3, o + 0.5, o + 0.9];
  KIDS33.forEach((K, k) => {
    if (k === 0 && weg('umriss')) return; const u = k === 0 ? 1 : lin(wann[k], wann[k] + 1.5, t); if (u <= 0) return; const L = umrissL33(k); const n = Math.max(2, Math.round((L.length - 1) * u)); const voll = k === 0 ? 1 : s2(lin(wann[k] + 1.4, wann[k] + 2, t)); void voll;
    const mal = k === 0 ? 1 : lin(wann[k] + 0.35, wann[k] + 1.9, t); if (mal > 0) { const oben = K.y - 1.12 * K.h; const y = oben + 1.16 * K.h * mal; drin(ctx, mal >= 1 ? rect(K.x - 290, oben - 20, 580, 720) : [[K.x - 290, oben - 20], [K.x + 290, oben - 20], ...nimm(25, (n) => [K.x + 290 - n * 24.2, y + (n % 2 ? 16 : -16)])], (c) => c.drawImage(puppe33(k), K.x - 280, K.y - 600, 560, 700)); }
    kreide33(ctx, L.slice(0, n + 1), K.f, k); 
    if (u < 1) { const [x, y] = L[n]; const [fx] = [x + 6]; void fx; malhand33(ctx, x, y, k); }
    const m = s2(lin(s.w('belongs') - 0.35 + k * 0.22, s.w('belongs') + 0.15 + k * 0.22, t)); if (m > 0) { ctx.save(); ctx.translate(K.x, K.y - 0.545 * K.h); ctx.rotate([-0.06, 0.04, -0.03][k]); ctx.scale(mix(0.6, 1, bk(m)), mix(0.6, 1, bk(m))); type(ctx, 'MINE', 0, 26, { size: 74, align: 'center', color: '#fff6dc', sp: 3, a: m }); ctx.restore(); }
  });
  // Linien zu drei Erwachsenen
  ERWACHSEN33.forEach(([x, y, wer], k) => { const u = s2(lin(s.w('whom') - 0.1 + k * 0.26, s.w('whom') + 0.6 + k * 0.26, t)); const da = s2(lin(s.w('whom') - 0.5 + k * 0.26, s.w('whom') + 0.2 + k * 0.26, t)); if (u > 0) { const L = linie33(k); const n = Math.round(40 * u); strich(ctx, L.slice(0, n + 1).map(([a, b]) => [a + 3, b + 5]), 'rgba(70,40,20,.3)', 8); strich(ctx, L.slice(0, n + 1), KIDS33[k].f, 8); if (u > 0.97) { form(ctx, circlePts(...L.at(-1), 13, 18), KIDS33[k].f); } } if (da > 0) personOben(ctx, x + (k ? 330 : -330) * (1 - da), y, 172, { wer, richtung: k ? 180 : 0, ph: da * 1.3, amp: 0.7 * (1 - da), licht: [-0.7, -0.7], blick: 8 * Math.sin(t * 1.1 + k * 2) }); });
  // die Kinder, die malen
  if (!weg('leute')) MALT33.forEach(([x, y, w, f, haut, haar], i) => { const e = s2(lin(o - 0.2 + i * 0.12, o + 0.5 + i * 0.12, t)) * (1 - s2(lin(s.w('Where') - 0.2 + i * 0.1, s.w('Where') + 0.5 + i * 0.1, t))); if (e <= 0) return; const [dx, dy] = [0, 300]; personOben(ctx, x + dx * (1 - e) + 5 * Math.sin(t * 2.6 + i), y + dy * (1 - e), 122, { wer: { look: dress([f, '#ffe6b0', mixHex(f, '#0a1016', 0.5)], haut, { hair: haar }), hair: ['curl', 'bun', 'short'][i] }, richtung: w + 9 * Math.sin(t * 1.7 + i * 2), licht: [-0.7, -0.7] }); });
  const g = s2(lin(s.w('Gemini') - 0.3, s.w('Gemini') + 0.3, t)); if (g > 0) ki(ctx, 'gemini', 1716, 762, 46, { name: 'unten', schrift: 30, t, wach: g });
  // „three times“: eine Blase, dann drei
  KIDS33.forEach((K, k) => { const da = lin(s.w('Where') - 0.05 + k * 0.12, s.w('Where') + 0.4 + k * 0.12, t); if (da <= 0) return; const voll = k === 0 ? s2(lin(s.w('tried') - 0.1, s.w('tried') + 0.35, t)) : s2(lin(s.w('three times') + (k - 1) * 0.35, s.w('three times') + 0.4 + (k - 1) * 0.35, t)); const [x, y] = [K.x + 144, [126, 118, 126][k]]; blase(ctx, x, y, 150, { leer: true, ton: 'papier', auf: bk(da), hoch: 0.52, spitze: 'links', licht: 0, t }); if (voll > 0) blass(ctx, voll, (c) => blase(c, x, y, 150 * (1 + 0.1 * Math.sin(Math.PI * voll)), { leer: true, ton: 'warm', auf: 1, hoch: 0.52, spitze: 'links', licht: 0.5, t, tippt: 1 })); });
  const w3 = lin(s.w('told') - 1.9, s.w('told') - 1.2, t); steigt(ctx, 'ABOUT 3× AS MANY TOLD SOMEONE', 880, 806, 62, w3, { align: 'center', color: '#101a1a', sp: 2 });
  // die Linie, die nicht zu Ende geht
  if (!weg('striche')) strecke35(t, s).forEach((q) => strich(ctx, q, KIDS33[2].f, 8));
  steigt(ctx, 'NOT PROVEN TO STOP IT', 1060, 862, 46, lin(s.w('Nobody has') + 0.1, s.w('proven') + 0.3, t), { align: 'center', color: '#101a1a', sp: 1 });
}
/** Eine Kinderhand mit dickem Stift, Stiftspitze bei x, y */
const malhand33 = (ctx, x, y, k) => { const look = [dress(['#e0a030', '#ffe6b0', '#8a5a1a'], 'light'), dress(['#8a3f7e', '#ffe6b0', '#4a2044'], 'deep'), dress(['#3a7f8a', '#ffe6b0', '#1d4650'], 'tan')][k]; ctx.drawImage(art(`s7 733 hand ${k}`, 640, 1080, (c) => { wachs33(c, 40, 40, 0.72, KIDS33[k].f, 170); const o = { pose: POSE.fine, side: 'right', yaw: 300, roll: -38, look, l: 0.8, r: 0.3, top: 0.5, shade: 0.6, elbow: [470, 1120] }; const [ax, ay] = aim([112, 92], 'index', 170, o); hand(c, ax, ay, 170, o); }, 1.4), x - 40, y - 40, 640, 1080); };
const umrissL33 = (k) => memo(`s7 733 umriss ${k}`, () => { const L = umriss33(k); return resample([...L, L[0]], 160); });
/** Erst nah an die Umrisse, dann hinüber zu den Erwachsenen, dann alles */
const cam733 = (t, s) => { const o = s.r('7.33'); const nah = s2(lin(o + 0.6, s.w('belongs') + 0.4, t)); const hin = s2(lin(s.w('you') , s.w('tell') + 0.5, t)); const alles = s2(lin(s.r('7.34') + 0.5, s.w('about') + 0.4, t)); const k = mix(1 + 0.12 * nah - 0.1 * hin, 1, alles) + 0.055 * lin(s.r('7.34') + 2, s.r('7.36') + 0.7, t); return { k, f: [960, 640], d: [mix(mix(56 * nah, 0, hin), 0, alles), mix(-14 * nah, 0, alles)] }; };
const kreide33 = (ctx, L, f, k) => { strich(ctx, L, f, 11); const random = prng(330 + k); ctx.save(); ctx.globalAlpha *= 0.55; for (let i = 0; i < L.length; i += 1) form(ctx, circlePts(L[i][0] + 9 * (random() - 0.5), L[i][1] + 9 * (random() - 0.5), 1.4 + 2 * random(), 5), random() > 0.5 ? '#f6dcaa' : f); ctx.restore(); };
const STRECKE35 = spline([[1366, 742], [1440, 770], [1480, 840], [1560, 850], [1700, 800], [1880, 790]], 60);
const strecke35 = (t, s) => { const u = lin(s.w('Nobody has') - 0.1, s.w('stop') + 0.2, t); const n = 60 * u; const L = STRECKE35; const out = []; if (n > 1) out.push(L.slice(0, Math.min(18, Math.floor(n)) + 1)); for (let i = 0; i < 6; i++) { const a = 21 + i * 6.4; if (n > a) out.push([L[Math.floor(a)], L[Math.min(L.length - 1, Math.floor(Math.min(n, a + 3.2 - i * 0.35)))]]); } return out; };
const nach733 = wird(['umriss', 'blase', 'leute'], (ctx, u, A, B, t, s) => {
  const { x, y, w } = BLASE32; const hh = w * 0.5; const von = resample(orte('7.32', [...nimm(41, (i) => { const a = -1.5708 + (i / 40) * 6.2832; const ec = (v) => Math.sign(v) * Math.abs(v) ** 0.5; return [x + (w / 2) * ec(Math.cos(a)), y + (hh / 2) * ec(Math.sin(a))]; })], t, s), 161); const nach = orte('7.33', umrissL33(0), t, s);
  const bb = (Q) => { const X = Q.map((q) => q[0]); const Y = Q.map((q) => q[1]); return rect(Math.min(...X), Math.min(...Y), Math.max(...X) - Math.min(...X), Math.max(...Y) - Math.min(...Y)); };
  umher(ctx, u, A, B, bb(von), bb(nach), (c, Q, e) => { const N = passend(von.slice(0, 160), nach.slice(0, 160)); const L = zug(von.slice(0, 160), N, s2(lin(0.1, 0.95, u))); L.push(L[0]); blass(c, 1 - s2(lin(0.12, 0.5, u)), (q) => form(q, L, mixHex('#fbf1d8', KIDS33[0].f, Math.round(s2(lin(0.5, 1, u)) * 10) / 10))); blass(c, s2(lin(0.18, 0.6, u)), (q) => { const X = L.map((p) => p[0]); const Y = L.map((p) => p[1]); const [a, b, d, f] = [Math.min(...X), Math.max(...X), Math.min(...Y), Math.max(...Y)]; const M = memo('s7 733 mass', () => { const m = umrissL33(0); const K = KIDS33[0]; const mx = m.map((p) => p[0] - K.x + 280); const my = m.map((p) => p[1] - K.y + 600); return [Math.min(...mx), Math.max(...mx), Math.min(...my), Math.max(...my)]; }); const [kx, ky] = [(b - a) / (M[1] - M[0]), (f - d) / (M[3] - M[2])]; q.drawImage(puppe33(0), a - M[0] * kx, d - M[2] * ky, 560 * kx, 700 * ky); }); strich(c, L, mixHex('#c4b594', KIDS33[0].f, Math.round(e * 10) / 10), mix(4, 11, e)); });
}, { lead: 0.35, dur: 1.15, an: 0.06, aus: 0.12 });

// ══ 7.36 · wenige kleine Papierboote mit Licht auf einem großen dunklen See, neben jedes kommt jetzt ein großes Boot mit Laterne ══
const LICHT36 = [[340, 768], [620, 640], [872, 846], [1010, 560], [1190, 706], [1480, 572], [1590, 846]]; const SEITE36 = [-1, -1, -1, 1, 1, 1, 1]; const UFER36 = 430;
const g36 = (y) => 0.62 + 0.55 * ((y - 520) / 340);
const wiegt36 = (i, t) => [3 * Math.sin(t * 0.7 + i * 1.9), 3.5 * Math.sin(t * 1.15 + i * 2.3), 0.035 * Math.sin(t * 0.95 + i * 1.3)];
/** Wo die Laterne des großen Boots i hängt, wenn es angekommen ist */
const laterne36 = (i, t) => { const [x, y] = LICHT36[i]; const g = g36(y); const w = SEITE36[i]; const [a, b] = wiegt36(i + 0.4, t); return [x + (w * (236 - 116) + a) * g, y + (b - 128) * g]; };
const GAST36 = [WHO.mappe, { look: dress(['#2f7a80', '#ffe6b0', '#174b57'], 'deep', { hair: '#17131f' }), hair: 'short' }, { look: dress(['#a8703e', '#ffe6b0', '#5a3622'], 'light', { hair: '#8a5a2a' }), hair: 'bob' }];
/** Ein Holzboot von der Seite mit einem Menschen darin, am Bug (links) hängt die Laterne. Wasserlinie bei 0 */
const kahn36 = (k) => art(`s7 736 kahn ${k}`, 420, 380, (c) => { c.translate(210, 320);
  drin(c, rect(-200, -330, 400, 306), (q) => personF(q, 34, 34, 272, { ...GAST36[k], t: 0, arms: 'pocket', turn: -0.7, nod: 0.25, l: 1, r: 0.25, shade: 0.75 }));
  form(c, limb7([[-150, -30], [-146, -168], [-116, -178]], [5, 4]), '#5a3a22', sh(-160, 0, -140, 0, '#f2c07c', 0.6));
  form(c, (q) => blob(q, [[-192, -66, 1], [-110, -44], [0, -38], [110, -44], [186, -62, 1], [160, -12], [120, 10, 1], [-128, 10, 1], [-166, -14]]), '#6a4426', sh(-190, -40, -40, -10, '#ffcf8a', 0.75), sh(190, 10, 60, -20, '#1d120f', 0.7)); for (const v of [-24, -6]) strich(c, [[-168, v - 8], [0, v + 4], [162, v - 8]], 'rgba(24,12,10,.4)', 3); strich(c, [[-192, -66], [-110, -45], [0, -39], [110, -45], [186, -62]], '#d79a5c', 6);
}, 1.3);
function h736(ctx, t, s) {
  steht(ctx, '736 see', (c) => {
    flaeche(c, '736 himmel', -60, -60, W + 120, UFER36 + 80, (x, y) => 0.12 + 0.4 * clamp((y + 60) / 480) ** 1.6 + 0.18 * fall(x, y, 1350, 400, 700, 0.6), NASS); const random = prng(36); for (let i = 0; i < 70; i++) form(c, (q) => q.arc(W * random(), 260 * random(), 1.2 + 1.8 * random(), 0, 7), 'rgba(214,240,240,.65)');
    form(c, (q) => blob(q, [[-80, 330, 1], [260, 250], [620, 330], [1000, 270], [1420, 340], [1760, 230], [2000, 280, 1], [2000, UFER36 + 10, 1], [-80, UFER36 + 10, 1]]), '#0f3a46', sh(1300, 220, 1250, 430, '#4a96a4', 0.45)); form(c, (q) => blob(q, [[-80, 400, 1], [400, 372], [900, 404], [1500, 380], [2000, 396, 1], [2000, UFER36 + 10, 1], [-80, UFER36 + 10, 1]]), '#072029');
    flaeche(c, '736 wasser', -60, UFER36, W + 120, H - UFER36 + 60, (x, y) => 0.2 + 0.3 * fall(x, y, 1250, UFER36, 760, 0.35) + 0.1 * clamp((y - UFER36) / 600), NASS); form(c, rect(-60, UFER36, W + 120, 4), 'rgba(159,218,219,.4)');
  });
  // ruhige Wellen
  { const random = prng(37); for (let i = 0; i < 64; i++) { const v = random() ** 1.5; const y = UFER36 + 14 + v * 640; const l = (40 + 90 * random()) * (0.4 + v); const x = ((W + 300) * random() + t * (5 + 12 * v)) % (W + 300) - 150; form(ctx, (q) => q.ellipse(x, y, l, 1.3 + 2 * v, 0, 0, 7), `rgba(140,208,210,${(0.09 + 0.09 * Math.sin(t * 0.9 + i)).toFixed(3)})`); } }
  const spiegel = (x, y, g, f, a, b) => { ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha *= a; for (let n = 0; n < 11; n++) { const v = n / 10; form(ctx, (q) => q.ellipse(x + 7 * g * Math.sin(t * 1.7 + n * 1.1 + x), y + (10 + 118 * v) * g, b * g * (1 - 0.55 * v) * (0.8 + 0.2 * Math.sin(t * 2.3 + n * 2)), 4.6 * g, 0, 0, 7), rgba(f, 0.62 * (1 - v))); } ctx.restore(); };
  const klein = !weg('lichter');
  LICHT36.map((L, i) => [L, i]).sort((a, b) => a[0][1] - b[0][1]).forEach(([[x, y], i]) => {
    const g = g36(y); const w = SEITE36[i]; const f = 1 + 0.06 * Math.sin(t * 4.1 + i * 2);
    const a = lin(s.w('someone') - 0.7 + i * 0.12, s.w('someone') + 0.55 + i * 0.12, t);
    if (a > 0) { const e = q4(a); const da = s2(lin(0, 0.2, a)); const [bx, by, br] = wiegt36(i + 0.4, t); const X = x + (w * (236 + 330 * (1 - e)) + bx) * g; const Y = y + by * g; blass(ctx, da, (c) => { halo(c, X - w * 116 * g, Y - 128 * g, 300 * g * f, P.amber, 0.72); });
      ctx.save(); ctx.globalAlpha *= da; spiegel(X - w * 116 * g, y, g, '#ffc468', da, 58); form(ctx, (q) => q.ellipse(X, y + 12 * g, 176 * g, 11 * g, 0, 0, 7), 'rgba(2,12,18,.55)'); ctx.translate(X, Y); ctx.rotate(br * 0.6); ctx.scale(w * g, g); ctx.drawImage(kahn36(i % 3), -210, -320, 420, 380); lampe36(ctx, -116, -84, 92, '#ffdc8c'); ctx.restore(); }
    if (klein) { const [bx, by, br] = wiegt36(i, t); halo(ctx, x, y - 30 * g, 130 * g, '#d9fff2', 0.7 * f); spiegel(x, y, g, '#d9fff2', 0.8, 34); ctx.save(); ctx.translate(x + bx * g, y + by * g); ctx.rotate(br * 1.6); ctx.scale(0.58 * g, 0.58 * g); ctx.drawImage(boot704(1), -110, -168, 220, 190); form(ctx, circlePts(0, -84, 26, 24), '#f4fff8', orb(0, -84, 30, '#ffffff', 0.9)); halo(ctx, 0, -84, 90, '#e6fff6', 0.8); ctx.restore(); }
  });
}
/** Eine Laterne zum Tragen: x, y = Fuß, h = Höhe */
const lampe36 = (ctx, x, y, h, f) => scaled(ctx, x, y, h / 100, (c) => { c.strokeStyle = '#04141b'; c.lineWidth = 5; c.beginPath(); c.arc(0, -78, 20, Math.PI, 0); c.stroke(); form(c, (q) => q.roundRect(-24, -80, 48, 72, 8), f, orb(0, -40, 34, '#ffffff', 0.95)); form(c, [[-30, -76], [-18, -92], [18, -92], [30, -76]], '#0d3541', sh(-30, -94, 0, -76, '#7fc0c6', 0.7)); form(c, rect(-30, -12, 60, 12), '#0d3541'); for (const v of [-24, 19]) form(c, rect(v, -78, 5, 70), '#0d3541'); });
const nach736 = wird(['striche', 'lichter'], (ctx, u, A, B, t, s) => {
  const e = q4(lin(0.05, 0.95, u)); const r = mix(0, 1, e); // das Papier gleitet nach oben links weg, darunter liegt der See
  legt(ctx, B, [0, 0], [0, 260 * (1 - e)]); drin(ctx, [[-20, -20], [W + 20, -20], [W + 20, mix(H + 400, -420, r)], [-20, mix(H + 20, -40, r)]], (c) => { legt(c, A, [0, 0], [-60 * e, -560 * e]); });
  const y0 = mix(H + 20, -40, r); const y1 = mix(H + 400, -420, r); form(ctx, [[-20, y0 - 8], [W + 20, y1 - 8], [W + 20, y1 + 26], [-20, y0 + 26]], '#e0bc84', sh(0, y0 + 20, 20, y0 - 20, '#7d5638', 0.7));
  const Q = strecke35(t, s).slice(-7); while (Q.length < 7) Q.push(Q.at(-1) ?? [[1500, 900], [1540, 905]]); LICHT36.forEach(([x, y], i) => { const v = s2(clamp(u * 1.35 - i * 0.05)); const g = g36(y); const [a, b] = orte('7.33', Q[i], t, s); const z = ort('7.36', [x, y - 48 * g], t, s); const L = [a, b].map((p, k) => [mix(p[0], z[0] + (k ? 8 : -8) * g, v), mix(p[1], z[1], v)]); halo(ctx, (L[0][0] + L[1][0]) / 2, (L[0][1] + L[1][1]) / 2, 130 * g * v, '#d9fff2', 0.75 * v); strich(ctx, L, mixHex(KIDS33[2].f, '#e6fff6', Math.round(v * 10) / 10), mix(8, 30 * g, v)); });
}, { lead: 0.45, dur: 1.2, an: 0.06, aus: 0.14 });

// ══ 7.37 · die Tür von 5.27 aus echtem Holz, sie geht von innen ganz weit auf ══
const T37 = { x0: 620, x1: 1300, y0: -80, y1: 884 }; const GRIFF37 = [1202, 640];
function h737(ctx, t, s) {
  const o = s.r('7.37'); const druck = s2(lin(o + 0.1, o + 0.4, t)); const auf = q4(lin(o + 0.35, s.w('asking') + 0.55, t)); const w = auf * 1.42; const [X0, X1, Y0, Y1] = [T37.x0, T37.x1, T37.y0, T37.y1];
  steht(ctx, '737 zimmer', (c) => {
    flaeche(c, '737 wand', -60, -60, W + 120, H + 120, (x, y) => 0.14 + 0.4 * fall(x, y, 960, 640, 900), [[0, '#120a26'], [0.35, '#2a1b4e'], [0.65, '#5b4478'], [1, '#c98a55']]); const random = prng(37); for (let i = 0; i < 40; i++) { const [x, y] = [(i % 10) * 200 + 60 * (Math.floor(i / 10) % 2) + 20, 60 + Math.floor(i / 10) * 190 + 20 * random()]; form(c, (q) => blob(q, [[x - 22, y], [x, y - 24], [x + 22, y], [x, y + 24]]), 'rgba(185,154,216,.13)'); }
    form(c, rect(-60, 850, W + 120, 36), '#7a4c30', sh(0, 846, 0, 886, '#ffd9a0', 0.6)); form(c, rect(-60, 884, W + 120, 280), '#4a2a1c', sh(960, 880, 960, 1140, '#8f5a34', 0.8)); for (let i = -8; i <= 8; i++) strich(c, [[960 + i * 140, 886], [960 + i * 230, 1140]], 'rgba(18,8,6,.45)', 4);
    form(c, rect(X0 - 62, -100, X1 - X0 + 124, 986), HZ.hell, sh(X0 - 62, 0, X0 - 10, 0, HZ.licht, 0.8), sh(X1 + 62, 0, X1 + 10, 0, HZ.dunkel, 0.5));
    // draußen: Morgen
    drin(c, rect(X0, -100, X1 - X0, 984), (q) => { flaeche(q, '737 morgen', X0, -100, X1 - X0, 990, (x, y) => 0.35 + 0.68 * fall(x, y, 1040, 470, 560, 0.8), [[0, '#4a96a4'], [0.35, '#a9cdb4'], [0.65, '#ffd890'], [1, '#fffbe4']]); form(q, circlePts(1050, 440, 76, 40), '#fffbe8'); form(q, (g) => blob(g, [[X0 - 20, 600, 1], [760, 520], [960, 560], [1160, 500], [X1 + 20, 560, 1], [X1 + 20, 900, 1], [X0 - 20, 900, 1]]), '#8fb98c', sh(1050, 480, 980, 760, '#fff3c0', 0.9)); form(q, [[980, 556], [1030, 552], [1240, 900], [820, 900]], '#e6c890', sh(1000, 540, 1000, 880, '#fff8dc', 0.9)); for (const [x, h] of [[700, 150], [1222, 130]]) { form(q, [[x - 58, 640], [x - 58, 640 - h * 0.6], [x, 640 - h], [x + 58, 640 - h * 0.6], [x + 58, 640]], '#4a8a90', sh(x < 960 ? x + 60 : x - 60, 560, x, 600, '#fff0c0', 0.9)); form(q, rect(x - 12, 580, 24, 30), '#fff6cc'); } });
  });
  const breit = Math.cos(w) * (X1 - X0); const tief = 0.34 * Math.sin(w);
  // Licht fällt herein
  if (auf > 0) { ctx.save(); ctx.globalAlpha *= auf; form(ctx, [[X0 + breit, 884], [X1, 884], [X1 + 300, 1180], [X0 + breit - 420 * auf, 1180]], null, sh(960, 884, 900, 1170, '#ffeab4', 0.95)); ctx.restore(); halo(ctx, 1040, 470, 900, '#ffe2a0', 0.45 * auf); }
  // das Türblatt, Angel links, es kommt auf uns zu
  const blatt = art('s7 737 blatt', 700, 1000, (q) => { q.translate(-X0, 90); holz(q, 's7 737 blatt', X0, -90, 700, 1000, [1300, 500, 700, 1.6], [790, 960, 1130], { stark: 0.55, seed: 37, aeste: 4, boden: 0.36, stops: HOLZW }); klinke(q, X1 - 92, 128, 230, { material: 'messing' }); }, 1);
  const n = 34; const m = 470; for (let i = 0; i < n; i++) { const [a, b] = [i / n, (i + 1) / n]; const g = (v) => 1 + tief * v; const [xa, xb] = [X0 + breit * a * g(a), X0 + breit * b * g(b)]; if (xb - xa < 0.05) continue; const k = g((a + b) / 2); ctx.drawImage(blatt, a * 680, 0, 680 / n, 974, xa, m + (-90 - m) * k, xb - xa + 1, 974 * k); }
  { const k = 1 + tief; const x = X0 + breit * k; form(ctx, rect(x - 2, m + (-90 - m) * k, 5 + 24 * Math.sin(w), 974 * k), HZ.hell, sh(x + 30, 0, x, 0, HZ.licht, 0.9)); const gx = X0 + breit * 0.856 * (1 + tief * 0.856); const gk = 1 + tief * 0.856; const gy = m + (640 - m) * gk; if (!weg('griff')) { ctx.save(); ctx.translate(gx, gy); ctx.scale(Math.max(0.12, Math.cos(w)) * gk, gk); klinke(ctx, 0, 0, 236, { material: 'holz', druck: druck * (1 - 0.6 * auf) }); ctx.restore(); } }
}
const nach737 = { k: 'fn', lead: 0.45, dur: 1.15, fn: (ctx, u, before, after, t, s) => { const g = g36(LICHT36[4][1]); const [x, y] = laterne36(4, t); hinein(ctx, u, before, after, { von: resample(orte('7.36', nimm(41, (i) => [x + 26 * g * Math.cos((i / 40) * 6.2832 - 1.57), y + 38 * g * Math.sin((i / 40) * 6.2832 - 1.57)]), t, s), 80), nach: [GRIFF37[0], GRIFF37[1], 340], rand: '#ffe9b4', auf: [0.15, 0.85] }); } };

// ══ 7.38, 7.39 · die Bretterwand: drei kleine Türen, von Hand eingesetzt, dazwischen und danach nur Bretter ══
const FUSS38 = 760; const TUER38 = [960, 2600, 4250]; const WAND38 = 900;
const cam738 = (t, s) => { const o = s.r('7.38'); const e = q4(lin(o + 0.35, s.w('few places') + 0.35, t)); const z = s2(lin(s.w('few places') + 0.25, s.r('7.40') + 0.25, t)); const k = Math.exp(mix(Math.log(1.02), Math.log(0.46), e)); return { k, f: [0, 0], x: mix(960, 2600, e) + 3800 * z, foot: mix(FUSS38, 610, e) }; };
const wand38 = (ctx, x0, x1, { licht = () => 0 } = {}) => {
  for (let i = Math.floor(x0 / 96); i <= Math.ceil(x1 / 96); i++) { const q = prng(i * 17 + 3); const [a, b] = [q(), q()]; const x = i * 96; const oben = FUSS38 - WAND38 - 26 * a; const f = mixHex(['#5a3a28', '#6b4630', '#4a3024', '#77502f'][Math.floor(4 * b)], '#ffcf8a', 0); const l = licht(x + 48); form(ctx, rect(x, oben, 97, FUSS38 - oben), f, sh(x, 0, x + 60, 0, '#c08a54', 0.4 + 0.4 * l), sh(0, FUSS38 + 10, 0, FUSS38 - 300, '#1d1210', 0.55 * (1 - l))); form(ctx, rect(x + 91, oben, 7, FUSS38 - oben), 'rgba(16,8,8,.6)'); for (const y of [FUSS38 - WAND38 + 120, FUSS38 - 150]) form(ctx, circlePts(x + 48, y, 5, 8), 'rgba(16,8,8,.6)'); if (a > 0.5) form(ctx, (g) => g.ellipse(x + 30 + 30 * b, FUSS38 - 200 - 480 * b, 9, 22, 0, 0, 7), 'rgba(24,12,8,.4)'); }
};
/** Kleine Tür in der Wand, x = Mitte, y = Fuß, h = Höhe: offen, warmes Licht, frisches Holz drumherum */
const tuer38 = (ctx, x, y, h) => scaled(ctx, x, y, h / 1000, (c) => {
  halo(c, 0, -500, 1000, '#ffd98c', 0.7); form(c, rect(-330, -1070, 660, 1070), '#e2b27a', sh(-330, -1000, 100, -500, '#fff0c8', 0.85)); form(c, rect(-250, -990, 500, 990), '#ffe2a0', orb(0, -520, 640, '#fffbe6', 0.95)); form(c, [[-250, 0], [-250, -200], [250, -200], [250, 0]], '#f0c078'); // der Boden innen
  form(c, [[-250, 0], [-250, -990], [-120, -930], [-120, -60]], HZ.grund, sh(-120, -500, -250, -500, HZ.licht, 0.9)); form(c, circlePts(-146, -330, 20, 16), HZ.dunkel); for (const [px, py] of [[-290, -960], [290, -960], [-290, -90], [290, -90]]) form(c, circlePts(px, py, 13, 12), '#8a5432');
});
const KANTE38 = 90 / 0.46; // bei k = 0,46 liegt die Kante des Gehwegs auf y = 700
const boden38 = (ctx, x0, x1, y = FUSS38) => {
  if (x1 - x0 > 2400) { const m = (x0 + x1) / 2; boden38(ctx, x0, m, y); drin(ctx, rect(m, y, x1 - m, 2000), (c) => boden38(c, m, x1, y)); return; }
  form(ctx, rect(x0, y, x1 - x0, KANTE38 + 4), '#6a7a6c', sh(0, y - 10, 0, y + 200, '#e0c896', 0.5)); for (let x = Math.floor(x0 / 420) * 420; x < x1; x += 420) form(ctx, [[x, y], [x + 6, y], [x - 8, y + KANTE38], [x - 16, y + KANTE38]], 'rgba(6,22,28,.4)'); form(ctx, rect(x0, y + KANTE38, x1 - x0, 60), '#2a5058', sh(0, y + 192, 0, y + 250, '#a9cdb4', 0.6));
  form(ctx, rect(x0, y + KANTE38 + 60, x1 - x0, 1200), '#143c47', sh(0, y + 250, 0, y + 900, '#4a6a62', 0.9)); // nasse Straße, die Wand spiegelt sich
  for (let i = Math.floor(x0 / 96); i <= Math.ceil(x1 / 96); i++) { const q = prng(i * 17 + 3); const [, b] = [q(), q()]; if (b < 0.62) form(ctx, rect(i * 96, y + 262, 92, 330 + 240 * b), null, sh(0, y + 250, 0, y + 560 + 240 * b, b < 0.3 ? '#c08a54' : '#07202a', 0.3)); }
  for (let i = Math.floor(x0 / 560); i <= Math.ceil(x1 / 560); i++) { const q = prng(i * 31 + 7); const [a, b] = [q(), q()]; form(ctx, rect(i * 560, y + 640, 300, 26), 'rgba(240,230,196,.55)'); form(ctx, (g) => g.ellipse(i * 560 + 500 * a, y + 380 + 160 * b, 150 + 120 * b, 20, 0, 0, 7), 'rgba(169,221,214,.3)', sh(0, y + 350, 0, y + 560, '#ffe6b0', 0.4)); form(ctx, (g) => g.ellipse(i * 560 + 480 * b, y + 800 + 100 * a, 220, 24, 0, 0, 7), 'rgba(169,221,214,.22)'); }
};
const himmel38 = (ctx) => steht(ctx, '738 himmel', (c) => { flaeche(c, '738 himmel', -60, -60, W + 120, H + 120, (x, y) => 0.2 + 0.6 * clamp((y + 60) / 420), [[0, '#1b5767'], [0.4, '#5fa6a4'], [0.75, '#ffc88a'], [1, '#ffecc0']]); });
const lichtfleck38 = (ctx, x, y, h, tief = 205, a = 0.95) => form(ctx, [[x - 0.25 * h, y], [x + 0.25 * h, y], [x + 0.62 * h, y + tief], [x - 0.62 * h, y + tief]], null, sh(x, y - 20, x, y + tief * 1.5, '#ffe6a8', a));
const spaene38 = (ctx, x, y, n, seed) => { const q = prng(seed); for (let i = 0; i < n; i++) { const [px, py, g, d] = [x + (q() - 0.5) * 620, y + 20 + 130 * q(), 12 + 16 * q(), 6.3 * q()]; ctx.save(); ctx.translate(px, py); ctx.rotate(d); ctx.strokeStyle = i % 3 ? '#f2cf94' : '#d9a562'; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(0, 0, g, 0, 4.2); ctx.stroke(); ctx.restore(); } };
const werkzeug38 = (ctx, x, y) => { // Hobel und Hammer
  form(ctx, (q) => q.roundRect(x - 150, y - 52, 250, 52, 12), HZ.hell, sh(x - 150, y - 60, x, y, HZ.licht, 0.9)); form(ctx, (q) => blob(q, [[x - 130, y - 50, 1], [x - 122, y - 96], [x - 92, y - 100], [x - 84, y - 50, 1]]), HZ.dunkel); form(ctx, [[x - 30, y - 50], [x + 10, y - 116], [x + 26, y - 112], [x, y - 50]], '#a9c4c4', sh(x, y - 110, x, y - 50, '#ffffff', 0.7)); form(ctx, (q) => blob(q, [[x + 50, y - 50, 1], [x + 40, y - 104], [x + 68, y - 116], [x + 88, y - 50, 1]]), HZ.dunkel);
  ctx.save(); ctx.translate(x + 250, y - 14); ctx.rotate(-0.16); form(ctx, (q) => q.roundRect(-30, -10, 210, 20, 9), HZ.hell, sh(0, -12, 0, 8, HZ.licht, 0.8)); form(ctx, (q) => q.roundRect(-54, -46, 44, 86, 8), '#3a5a64', sh(-60, -46, -10, 0, '#cfe6e2', 0.8)); ctx.restore();
};
function h738(ctx, t, s) {
  const C = cam738(t, s); himmel38(ctx); const x0 = C.x - 980 / C.k; const x1 = C.x + 980 / C.k;
  ctx.save(); ctx.translate(960, C.foot); ctx.scale(C.k, C.k); ctx.translate(-C.x, -FUSS38); withK(C.k, () => {
    wand38(ctx, x0, x1, { licht: (x) => Math.max(0, ...TUER38.map((q) => 1 - Math.abs(x - q) / 520)) }); boden38(ctx, x0, x1);
    TUER38.forEach((x, i) => { if (x < x0 - 700 || x > x1 + 700) return; form(ctx, [[x - 130, FUSS38 + 260], [x + 130, FUSS38 + 260], [x + 260, FUSS38 + 1040], [x - 260, FUSS38 + 1040]], null, sh(0, FUSS38 + 250, 0, FUSS38 + 980, '#ffcf86', 0.6)); lichtfleck38(ctx, x, FUSS38, 560, 205); tuer38(ctx, x, FUSS38, 560); spaene38(ctx, x, FUSS38, [26, 14, 9][i], 38 + i); if (i === 0) werkzeug38(ctx, x + 380, FUSS38 + 120); });
    // ein Pfosten am Ende: hier geht es in 7.40 weiter
  }); ctx.restore();
}
const withK = (k, f) => f(k);
const nach738 = { k: 'fn', lead: 0.45, dur: 1.15, fn: (ctx, u, before, after, t, s) => { // durch die offene Tür nach draußen, dann dreht sich der Blick: das Licht der Öffnung ist das Licht in der kleinen Tür
  const C = cam738(t, s); hinein(ctx, u, before, after, { von: resample(orte('7.37', rect(T37.x0 + 90, 40, T37.x1 - T37.x0 - 100, 840).concat([[T37.x0 + 90, 40]]), t, s), 80), nach: [960, C.foot - 280 * C.k, 280 * C.k], rand: '#fff3cc', auf: [0.1, 0.8] }); } };

// ══ 7.40 · aus den Türen fällt Licht bis zur Kante bei y = 700. Du drehst das Schild um, es ist ein Brett ══
const TUER40 = [330, 960, 1590]; const K40 = 0.46;
function ort740(ctx) {
  himmel38(ctx);
  ctx.save(); ctx.translate(0, 610); ctx.scale(K40, K40); ctx.translate(0, -FUSS38); wand38(ctx, -130, 4300, { licht: (x) => Math.max(0, ...TUER40.map((q) => 1 - Math.abs(x - q / K40) / 620)) }); boden38(ctx, -130, 4300); ctx.restore();
  // Gehweg: hell bis genau y = 700, darunter der Bordstein und die Straße im Schatten
  form(ctx, rect(-40, 610, W + 80, 90), '#d9b27a', sh(0, 606, 0, 720, '#ffeab8', 0.95)); for (let x = -20; x < W + 40; x += 194) form(ctx, [[x, 610], [x + 3, 610], [x - 4, 700], [x - 8, 700]], 'rgba(90,56,32,.35)');
  for (const x of TUER40) { const L = [[x - 60, 734], [x + 60, 734], [x + 120, 1090], [x - 120, 1090]]; form(ctx, L, null, sh(0, 730, 0, 1060, '#ffcf86', 0.6)); }
  const m = h740mal; TUER40.forEach((x, i) => { lichtfleck38(ctx, x, 610, 250, 90, 1); m(ctx, x); spaene38Klein(ctx, x, i); });
  form(ctx, rect(-40, 698, W + 80, 4), '#fff6d8');
}
function h740(ctx, t, s) {
  steht(ctx, '740 ort', ort740);
  rand7(ctx, '740', 1040, 560, 900, 0.6 * lin(s.r('7.40') - 0.4, s.r('7.40') + 0.6, t) * (1 - lin(s.w('too') + 0.6, s.w('too') + 1.5, t)) + 0.0);
  // du mit dem Schild
  const dreh = s2(lin(s.w('give up') + 0.1, s.w('others') + 0.1, t)) * Math.PI; const lehnt = q4(lin(s.w('others') + 0.1, s.w('too') + 0.85, t)); const x = 1230; const y = 688; const h = 520;
  form(ctx, (q) => q.ellipse(x + 20, y + 2, 120, 11, 0, 0, 7), 'rgba(60,30,18,.45)');
  const brett = (c, bx, by, br, hh, w, kipp) => { const cs = Math.cos(w); c.save(); c.translate(bx, by); c.rotate(kipp); c.scale(Math.max(0.05, Math.abs(cs)), 1); const vorn = cs > 0; form(c, (q) => q.roundRect(-br / 2, -hh / 2, br, hh, 8), vorn ? '#efe0b8' : HZ.hell, sh(-br / 2, -hh / 2, br * 0.2, hh * 0.3, vorn ? '#fffaf0' : HZ.licht, 0.85)); if (vorn) type(c, 'GIVE UP', 0, hh * 0.2, { size: 74, align: 'center', color: '#17333d', sp: 3 }); else for (const v of [-0.24, 0.05, 0.3]) strich(c, spline([[-br / 2 + 10, v * hh], [0, v * hh + 5], [br / 2 - 10, v * hh - 2]], 8), 'rgba(70,36,20,.35)', 4); c.restore(); };
  const [bx, by, bk_, w0] = [mix(x, 1410, lehnt), mix(436, 548, lehnt), mix(0, 1.42, lehnt), dreh];
  personF(ctx, x, y, h, { ...DU, t, arms: lehnt < 0.55 ? 'carry' : 'down', loadW: 270, hold: 1 - s2(lin(0.1, 0.55, lehnt)), turn: 0.25 + 0.5 * s2(lin(0, 0.5, lehnt)), nod: -0.35 + 0.35 * lehnt, l: 0.7, r: 0.9, shade: 0.6 });
  // Das Brett bleibt vor dir: Die Hände lassen los und gehen an die Jacke, das Brett rutscht zur Seite und lehnt an der Wand
  brett(ctx, bx, by, 300, 112, w0, bk_); const los = s2(lin(0, 0.3, lehnt));
  if (los < 1) for (const sd of [-1, 1]) { const [hx, hy] = [mix(x + sd * (150 * Math.max(0.3, Math.abs(Math.cos(w0))) - 4), x + sd * 60, los), mix(by + 10, 414, los)]; blass(ctx, 1 - s2(sd > 0 ? lin(0.02, 0.3, los) : lin(0.7, 1, los)), (c) => form(c, (q) => q.ellipse(hx, hy, 13, 20, sd * 0.2, 0, 7), DU.look.skin[0], sh(hx + sd * 24, hy - 20, hx - sd * 6, hy, DU.look.skin[1], 0.7))); }
}
const h740mal = (ctx, x) => tuer38(ctx, x, 610, 270); const spaene38Klein = (ctx, x, i) => { ctx.save(); ctx.translate(x, 612); ctx.scale(0.42, 0.42); spaene38(ctx, 0, 0, 10, 60 + i); ctx.restore(); };
// 7.39 ⇒ 7.40: weiter an der Wand entlang, bis die Türen kommen
const nach740 = wird(null, (ctx, u, A, B) => { const e = q4(u); legt(ctx, A, [0, 0], [-W * e, 0]); const x = W * (1 - e); legt(ctx, B, [0, 0], [x, 0]); form(ctx, rect(x - 64, 160, 68, 536), HZ.dunkel, sh(x - 64, 0, x - 20, 0, HZ.licht, 0.8)); form(ctx, rect(x - 64, 700, 68, 30), 'rgba(6,20,26,.5)'); }, { lead: 0.5, dur: 1.15, an: 0.05, aus: 0.05 });
export default () => [
  { id: '7.01', draw: fahrt('7.01', '7.03', h701, { cam: cam701 }), out: nach703 },
  { id: '7.03', draw: h703, out: nach704 },
  { id: '7.04', draw: fahrt('7.04', '7.06', h704, { f: [900, 500], k0: 1.02, k1: 1.1 }), out: nach706 },
  { id: '7.06', draw: h706, out: nach707 },
  { id: '7.07', draw: h707, out: nach708 },
  { id: '7.08', draw: fahrt('7.08', '7.09', h708, { f: [800, 420], k0: 1, k1: 1.09 }), out: nach709 },
  { id: '7.09', draw: h709, out: nach710, fast: (s) => [[s.r('7.09'), s.r('7.10')]] },
  { id: '7.10', draw: fahrt('7.10', '7.11', h710, { f: [1000, 560], k0: 1.0, k1: 1.1 }), out: nach711 },
  { id: '7.11', draw: fahrt('7.11', '7.13', h711, { f: [960, 400], k0: 1, k1: 1.07 }), out: nach713 },
  { id: '7.13', draw: fahrt('7.13', '7.14', h713, { f: [960, 300], k0: 1.08, k1: 1.0 }), out: nach714 },
  { id: '7.14', draw: (() => { const f = fahrt('7.14', '7.17', h714, { f: [1000, 520], k0: 1, k1: 1.065 }); return (ctx, t, s) => { f(ctx, t, s); worte714(ctx, t, s); }; })(), out: nach717 },
  { id: '7.17', draw: fahrt('7.17', '7.18', h717, { f: [1100, 560], k0: 1, k1: 1.08 }), out: nach718 },
  { id: '7.18', draw: fahrt('7.18', '7.19', h718, { f: [900, 540], k0: 1.0, k1: 1.07 }), out: nach719 },
  { id: '7.19', draw: fahrt('7.19', '7.21', h719, { f: [1120, 620], k0: 1.0, k1: 1.13 }), out: nach721 },
  { id: '7.21', draw: fahrt('7.21', '7.25', h721, { f: [960, 520], k0: 1, k1: 1.045 }), out: nach725 },
  { id: '7.25', draw: (() => { const f = fahrt('7.25', '7.27', h725, { cam: cam725 }); return (ctx, t, s) => { f(ctx, t, s); schild25(ctx, t, s); }; })(), out: nach727 },
  { id: '7.27', draw: fahrt('7.27', '7.28', h727, { f: [900, 620], k0: 1, k1: 1.07 }), out: nach728 },
  { id: '7.28', draw: fahrt('7.28', '7.30', h728, { f: [1000, 560], k0: 1, k1: 1.07 }), out: nach730 },
  { id: '7.30', draw: fahrt('7.30', '7.31', h730, { f: [960, 600], k0: 1, k1: 1.06 }), out: nach731 },
  { id: '7.31', draw: fahrt('7.31', '7.32', h731, { f: [960, 500], k0: 1, k1: 1.06 }), out: nach732 },
  { id: '7.32', draw: fahrt('7.32', '7.33', h732, { f: [960, 500], k0: 1, k1: 1.07 }), out: nach733 },
  { id: '7.33', draw: fahrt('7.33', '7.36', h733, { cam: cam733 }), out: nach736 },
  { id: '7.36', draw: fahrt('7.36', '7.37', h736, { f: [1100, 700], k0: 1, k1: 1.08 }), out: nach737 },
  { id: '7.37', draw: fahrt('7.37', '7.38', h737, { f: [960, 500], k0: 1, k1: 1.07 }), out: nach738 },
  { id: '7.38', draw: h738, out: nach740 },
  { id: '7.40', draw: h740 },
];
