// Film #130, Station E, Teil 2: Bauteile für scenes/s5a.mjs (Akt 5, Weirton bis zu Astras Satz über die Stadt)
import {
  art, blob, circlePts, handShape, limb, clamp, flatLook, form, H, halo, layer, lin, LOOK, memo, mix, mixHex, osc, P, personF, personS, plate, prng, q4, resample, rgba, s2, scaled, sh, type, W, widthOf, canvas,
} from '../../../../bausatz/index.mjs';
import { joint } from '../../../../bausatz/person-parts.mjs';
import { flaeche, haus3d, kasten, kiSchatten, kiSchild, kreis, oval, rund, stufe, strich, tal, wuerfel } from './s4b_teile.mjs';
import { ki } from './zeichen.mjs';

// ════ 5.01, 5.06 · Weirton: dasselbe Tal wie die Kleinstadt in 4.50, jetzt füllt ein Stahlwerk den Talboden ════
const BREIT = 62;
const hangHaeuser = () => memo('weirton haeuser', () => {
  const r = prng(311);
  const liste = [];
  const boden = (z) => 26 * Math.sin(z / 150 + 0.4) * lin(20, 200, z);
  const hoehe = (x, z) => { const e = Math.abs(x - boden(z)) - BREIT - 0.1 * z; return e <= 0 ? 0 : 88 * (1 - Math.exp(-((e / 74) ** 1.7))) + 3 * Math.sin(x / 13 + z); };
  for (let z = 34; z < 330; z += 11 + z * 0.03) {
    for (const s of [-1, 1]) for (let e = 4; e < 74; e += 14) {
      const x = boden(z) + s * (BREIT + 0.1 * z + e + 4 * r()) - 4;
      const zz = z + 5 * r();
      if (r() < 0.14) continue;
      liste.push({ art: 'haus', x, z: zz, w: 7.5 + 2 * r(), d: 7, h: 4 + 1.5 * r(), n: liste.length, y: hoehe(x + 4, zz) - 0.6, los: r() });
    }
  }
  for (const x of [-34, -20, 14, 28, 42]) liste.push({ art: 'haus', x: x + 3 * r(), z: 26 + 3 * r(), w: 9, d: 7, h: 4.6, n: liste.length, y: 0, los: r() });
  return liste.sort((a, b) => b.z - a.z);
});
export const WERKTOR = [0, 5, 66, 15, 10]; // das glühende Hallentor: Mitte x, Mitte y, z, breit, hoch
function stahlwerk(ctx, t, S, glut) {
  const rauch = wuerfel('rauch', 313, 60);
  const p = (x, y, z) => S.pt(x, y, z);
  const kalt = (warm, k) => stufe(k, warm, glut);
  // Schlote mit Rauch
  for (const [i, x, z, h, w] of [[0, -34, 150, 52, 4], [1, -22, 150, 60, 4], [2, -10, 150, 56, 4], [3, 40, 140, 64, 5], [4, 52, 140, 50, 4]]) {
    const k = S.k(z);
    if (glut > 0.02) for (let j = 0; j < 9; j++) {
      const v = (j / 9 + t * 0.07 + rauch[i * 9 + j] * 0.05) % 1;
      const [rx, ry] = p(x + 34 * v + 3 * Math.sin(t * 0.7 + j + i), h + 3 + 46 * v ** 0.8, z);
      form(ctx, oval(rx, ry, (3.5 + 13 * v) * k, (2.6 + 8 * v) * k), rgba('#b07a96', 0.42 * (1 - v) * glut), sh(rx, ry + 9 * k, rx, ry - 3 * k, '#ffb888', 0.7));
    }
    const [a, b] = [p(x - w / 2, h, z), p(x + w / 2, 0, z)];
    form(ctx, [a, [b[0], a[1]], [b[0] + 0.12 * w * k, b[1]], [a[0] - 0.12 * w * k, b[1]]], '#4a3466', sh(b[0], 0, a[0], 0, kalt('#f09a6c', '#6a64a8'), 0.75));
    form(ctx, kasten(a[0], a[1] + 2 * k, w * k, 2.4 * k), '#7a5a86');
  }
  // Hochofen: Turm, Winden, schräger Aufzug
  const kh = S.k(112);
  const [hx, hy] = p(24, 0, 112);
  halo(ctx, hx, hy - 20 * kh, 40 * kh, P.amber, 0.7 * glut);
  form(ctx, (c) => blob(c, [[hx - 9 * kh, hy, 1], [hx - 8 * kh, hy - 13 * kh], [hx - 11 * kh, hy - 18 * kh], [hx - 6 * kh, hy - 34 * kh], [hx - 6 * kh, hy - 41 * kh, 1], [hx + 6 * kh, hy - 41 * kh, 1], [hx + 6 * kh, hy - 34 * kh], [hx + 11 * kh, hy - 18 * kh], [hx + 8 * kh, hy - 13 * kh], [hx + 9 * kh, hy, 1]], { k: 0.4 }), '#4a3060', sh(hx - 11 * kh, 0, hx + 2 * kh, 0, kalt('#ff9a5c', '#6a64a8'), 0.85));
  for (const y of [12, 22, 32]) form(ctx, kasten(hx - 13 * kh, hy - y * kh, 26 * kh, 1.1 * kh), '#2c2050');
  strich(ctx, [p(56, 0, 112), p(26, 42, 112)], '#3a2858', 2.2 * kh);
  for (const [dx, h] of [[-26, 24], [-19, 25], [-33, 23]]) form(ctx, (c) => c.roundRect(hx + (dx - 3) * kh, hy - h * kh, 6 * kh, h * kh, [3 * kh, 3 * kh, 0, 0]), '#55386c', sh(hx + (dx + 3) * kh, 0, hx + (dx - 2) * kh, 0, kalt('#f09a6c', '#6a64a8'), 0.8));
  // lange Hallen, vorn die mit dem Tor
  const licht = { hell: kalt('#ffac70', '#7f7cc0'), dunkel: '#251c4c', licht: 1, kraft: 0.55 };
  for (const [x, z, w, d, h, r] of [[-52, 116, 34, 26, 13, 4], [-48, 92, 30, 24, 12, 4], [30, 84, 30, 30, 13, 5], [-17, 66, 34, 60, 14, 6]]) {
    haus3d(ctx, S, { x, z, w, d, h, r, f: '#56396a', dach: '#3f2c5c', fenster: 0 }, licht);
    const k = S.k(z);
    for (let i = 0; i < Math.floor(w / 4); i++) { const [fx, fy] = p(x + 1.4 + i * 4, h - 1.6, z); form(ctx, kasten(fx, fy, 2.4 * k, 1.8 * k), kalt('#ffc070', '#2f2f68')); }
  }
  const [mx, my, mz, mb, mh] = WERKTOR;
  const k = S.k(mz);
  const [x0, y0] = p(mx - mb / 2, my + mh / 2, mz);
  halo(ctx, ...p(mx, my, mz), 24 * k, P.amber, 0.95 * glut);
  form(ctx, kasten(x0, y0, mb * k, mh * k), kalt('#ffb24c', '#23235a'), sh(x0 + (mb * k) / 2, y0 + mh * k, x0 + (mb * k) / 2, y0 + mh * k * 0.2, kalt('#fff3b8', '#3a3a7c'), 0.95));
  if (glut > 0) form(ctx, [p(mx - mb / 2, 0, mz), p(mx + mb / 2, 0, mz), p(mx + mb * 1.1, 0, mz - 16), p(mx - mb * 1.1, 0, mz - 16)], rgba('#ffb868', 0.55 * glut));
}
/** glut 1..0 = das Werk glüht, blau(los) 0..1 = Fenster eines Hauses wird blau, dunkel 0..1 */
export function weirton(ctx, t, S, { glut = 1, blau = () => 0, dunkel = 0 }) {
  let steht = false;
  tal(ctx, t, S, {
    abend: true, breit: BREIT, glut, dunkel, liste: hangHaeuser(), strasse: false,
    fenster: (i, g) => { const b = blau(g.los); return [(1 - b) * (0.75 + 0.25 * Math.sin(t * 1.4 + i)), b]; },
    dazu: (z) => { if (!steht && z <= 76) { steht = true; stahlwerk(ctx, t, S, glut); } },
  });
}
/** Ortsschild am Hang vorn, daneben der Mann im orangen Mantel, von hinten */
export function ortsschild(ctx, t, cam, { mann = 1 }) {
  layer(ctx, cam, 1.25, (c) => {
    form(c, (q) => blob(q, [[-400, 1500, 1], [-400, 800], [140, 836], [520, 912], [980, 960], [1400, 924], [2400, 850], [2400, 1500, 1]]), '#33285e', sh(900, 830, 940, 1100, '#b8708a', 0.75), sh(0, 1200, 0, 1000, '#181440', 0.8));
    const g = wuerfel('schildgras', 317, 200);
    for (let i = 0; i < 80; i++) { const x = -200 + 2300 * g[i]; const y = 850 + 60 * Math.sin(((x + 100) / 2300) * Math.PI) + 50 + 90 * g[i + 80]; const w = 8 * Math.sin(t * 1.7 + x / 90); strich(c, [[x, y], [x + 6 + w, y - 26 - 22 * g[i + 100]]], i % 3 ? 'rgba(24,20,64,.7)' : 'rgba(255,176,130,.45)', 4); }
    for (const x of [1190, 1650]) form(c, kasten(x - 13, 560, 26, 380), '#5a3f6c', sh(x - 14, 0, x + 6, 0, '#f2a878', 0.8));
    form(c, rund(1092, 566, 660, 236, 18), rgba('#141038', 0.5));
    form(c, rund(1080, 550, 660, 236, 18), '#2d5470', sh(1080, 550, 1420, 720, '#8cc0c4', 0.55), sh(1740, 790, 1500, 660, '#1a2c54', 0.7));
    strich(c, [[1098, 568], [1722, 568], [1722, 768], [1098, 768]], '#fff1d8', 6, { zu: true });
    type(c, 'WEIRTON', 1410, 678, { size: 116, align: 'center', sp: 6, color: '#fff6e4' });
    type(c, 'WEST VIRGINIA', 1410, 742, { size: 42, align: 'center', font: 'sans', weight: 700, sp: 6, color: '#fff6e4' });
    if (mann > 0) {
      form(c, [[420, 905], [490, 905], [330, 1010], [240, 1010]], 'rgba(20,16,56,.55)');
      personF(c, 455, 908, 330, { t, look: LOOK.orange, back: 1, l: 0.35, r: 1, wind: 0.12 + osc(t, 0.05, 1), arms: 'pocket' });
    }
  });
}

// ════ 5.02, 5.03 · drei Schatten am Ofen ════
export const OFEN = [392, 590, 300, 380];
const hallenwand = () => memo('hallenwand', () => plate(W + 700, 1400, (x, y) => clamp(0.05 + 0.95 * Math.exp(-((Math.hypot((x - 640) / 1500, (y - 860) / 900)) ** 1.5) * 1.5)), [[0, '#2a1a4a'], [0.3, '#6a3454'], [0.6, '#c9683f'], [0.85, '#f6a650'], [1, '#ffd988']], { grain: 0.24, seed: 321 }));
const schutzhelm = (c, y = -962, f = '#fff1c4', r = 1) => { form(c, (q) => { q.moveTo(-62 * r, y + 10); q.bezierCurveTo(-62 * r, y - 74, 62 * r, y - 74, 62 * r, y + 10); q.closePath(); }, f); form(c, rund(-76 * r, y + 2, 152 * r, 18, 9), f); };
/** da(i) 0..1 = Generation i steht am Ofen und ihr Schatten an der Wand, dot 0..1 = Dot kommt von vorn ins Bild, name 0..1 */
export function ofenhalle(ctx, t, cam, { da, dot = 0, name = 0 }) {
  layer(ctx, cam, 0.5, (c) => {
    c.drawImage(hallenwand(), -300, -160);
    for (let i = 0; i < 9; i++) form(c, kasten(-200 + i * 300, -200, 26, 1400), 'rgba(42,22,70,.28)');
    for (const y of [70, 250]) form(c, kasten(-300, y, 2600, 18), 'rgba(42,22,70,.35)');
  });
  const flacker = 1 + 0.02 * Math.sin(t * 7) + 0.014 * Math.sin(t * 12.7);
  layer(ctx, cam, 0.7, (c) => { // die riesigen Schatten an der Wand
    for (const [i, x, h, hut] of [[2, 1630, 900, 1.05], [1, 1290, 860, 1], [0, 960, 770, 1]]) {
      const u = da(i);
      if (u <= 0) continue;
      const g = mix(0.42, 1, q4(u)) * flacker;
      c.save();
      c.globalAlpha *= 0.86 * s2(lin(0, 0.35, u));
      c.translate(mix(640, x, q4(u)) + 5 * Math.sin(t * 1.1 + i), 948);
      c.scale(1.06, 1);
      const look = flatLook('#361a44');
      personF(c, 0, 0, h * g, { t: t + i, look, back: 1, arms: i === 1 ? 'pocket' : 'down', lean: 6 * Math.sin(t * 0.8 + i) });
      scaled(c, 0, 0, (h * g) / 1000, (q) => { q.translate(6 * Math.sin(t * 0.8 + i), 0); schutzhelm(q, -952, '#361a44', hut); });
      c.restore();
    }
  });
  layer(ctx, cam, 1, (c) => {
    form(c, kasten(-500, 940, 3200, 600), '#5a2f4e', sh(300, 940, 1100, 1040, '#ffb860', 0.8), sh(2000, 1100, 1100, 960, '#241444', 0.85));
    const [x, y, w, h] = OFEN;
    form(c, (q) => blob(q, [[-420, 1000, 1], [-420, -300, 1], [560, -300, 1], [580, 160], [660, 330], [680, 960, 1]], { k: 0.4 }), '#5c3050', sh(700, 700, 420, 400, '#ff9a4c', 0.7), sh(-200, 0, 300, 300, '#2a1746', 0.8));
    for (const yy of [120, 330, 900]) form(c, kasten(-420, yy, yy > 300 ? 1090 : 1000, 30), '#3a1f48', sh(660, 0, 300, 0, '#e8824c', 0.6));
    for (let i = 0; i < 10; i++) form(c, kreis(60 + i * 62, 345, 8), '#e8a070');
    halo(c, x, y, 760, P.amber, 0.75 * flacker);
    form(c, (q) => q.roundRect(x - w / 2 - 34, y - h / 2 - 34, w + 68, h + 68, [170, 170, 10, 10]), '#2c173c', sh(x + w / 2 + 34, y, x, y, '#ffae5c', 0.7));
    form(c, (q) => q.roundRect(x - w / 2, y - h / 2, w, h, [140, 140, 4, 4]), '#ff9c34', sh(x, y + h / 2, x, y - h * 0.3, '#fff6cc', 1));
    c.save();
    c.beginPath();
    c.roundRect(x - w / 2, y - h / 2, w, h, [140, 140, 4, 4]);
    c.clip();
    for (let i = 0; i < 9; i++) { const fx = x - w / 2 + (i + 0.5) * (w / 9); const fh = 120 + 70 * Math.sin(t * 5.3 + i * 1.9) + 40 * Math.sin(t * 8.1 + i); form(c, (q) => blob(q, [[fx - 30, y + h / 2, 1], [fx - 20, y + h / 2 - fh * 0.5], [fx + 9 * Math.sin(t * 6 + i), y + h / 2 - fh], [fx + 20, y + h / 2 - fh * 0.5], [fx + 30, y + h / 2, 1]]), i % 2 ? '#fffbe2' : '#ffe08a'); }
    c.restore();
    const f = wuerfel('funken', 323, 120);
    for (let i = 0; i < 40; i++) { const v = (f[i] + t * (0.28 + 0.3 * f[i + 40])) % 1; const r = 3 + 4 * f[i + 80]; form(c, kreis(x + 60 + 620 * v * (0.4 + f[i + 40]), y + 120 - 520 * v + 180 * v * v + 24 * Math.sin(t * 3 + i), r * (1 - 0.6 * v)), rgba('#fff0b0', 1 - v)); }
    // die drei, klein vor der Glut
    for (const i of [0, 1, 2]) {
      const u = da(i);
      if (u <= 0) continue;
      const px = 640 + i * 104;
      const an = 1 - (1 - lin(0, 0.75, u)) ** 2;
      const [fy, fh] = [mix(1420, 956 + i * 9, an), mix(430, 292, an)];
      const look = [LOOK.indigo, LOOK.slate, LOOK.plum][i];
      form(c, [[px - 20, 952 + i * 8], [px + 20, 952 + i * 8], [px + 330, 985 + i * 10], [px + 230, 992 + i * 10]], rgba('#241040', 0.55 * an));
      personF(c, mix(px - 90, px, an), fy, fh, { t: t + i, look, back: 1, l: 1, r: 0.1, amp: 1 - s2(lin(0.5, 0.75, u)), ph: an * 1.4 });
      scaled(c, mix(px - 90, px, an), fy, fh / 1000, (q) => schutzhelm(q, -956, '#d99a50'));
    }
  });
  if (dot > 0) layer(ctx, cam, 1.3, (c) => {
    const v = 1 - (1 - dot) ** 2;
    const [x, y, h] = [1430, mix(2080, 1040, v), mix(980, 760, v)];
    form(c, [[x - 0.1 * h, y - 6], [x + 0.1 * h, y - 6], [x + 0.62 * h, y + 0.16 * h], [x + 0.36 * h, y + 0.2 * h]], 'rgba(30,14,54,.6)');
    personF(c, x, y, h, { t, look: LOOK.orange, back: 1, amp: 1 - s2(lin(0.72, 1, dot)), ph: 1.5 * dot, l: 1, r: 0.15 });
  });
  if (name > 0) layer(ctx, cam, 1.3, (c) => {
    c.save();
    c.beginPath();
    c.rect(200, 176, 1000, 128);
    c.clip();
    type(c, 'DOT GILLIAM', 330, 282 + 130 * (1 - name), { size: 118, sp: 2, color: '#fff4dc' });
    c.restore();
  });
}

/** Ein Doppel-T-Träger direkt vor der Linse, x = Mitte. Links trifft ihn die Glut des Ofens, rechts das Licht der Straße */
export const stahlpfeiler = (c, x, b) => {
  const f = 0.24 * b;
  form(c, kasten(x - b / 2 + f, -20, b - 2 * f, H + 40), '#2a1746', sh(x - b / 2 + f, 0, x, 0, '#7a4058', 0.5));
  for (const [x0, hell, s] of [[x - b / 2, '#ff9a4c', 1], [x + b / 2 - f, '#c98058', -1]]) form(c, kasten(x0, -20, f, H + 40), '#4a2a58', sh(s > 0 ? x0 : x0 + f, 0, x0 + f / 2, 0, hell, 0.75));
  for (let i = 0; i < 9; i++) for (const dx of [-0.38, 0.38]) form(c, kreis(x + dx * b, 60 + i * 124, 13), '#2c173c', sh(x + dx * b - 13, 50 + i * 124, x + dx * b + 4, 64 + i * 124, '#e8a070', 0.8));
};

// ════ 5.04 · der Schein des Werks liegt auf allem ════
export const TRIKOT = [396, 480, 330, 380];
export const STRASSENGLUT = [975, 520, 150, 150];
const glutabend = () => memo('glutabend', () => plate(W + 500, 1300, (x, y) => clamp(0.05 + 0.95 * Math.exp(-((Math.hypot((x - 1175) / 860, (y - 640) / 560)) ** 1.35) * 1.35)), [[0, '#2c2560'], [0.3, '#6a4080'], [0.58, '#d07468'], [0.82, '#ffb060'], [1, '#ffe6a4']], { grain: 0.24, seed: 331 }));
/** an(i) 0..1 = der Schein erreicht Trikot, Spielfeld, Kinderbett */
export function scheinbild(ctx, t, cam, { an }) {
  const puls = 1 + 0.04 * Math.sin(t * 2.6);
  layer(ctx, cam, 0.35, (c) => c.drawImage(glutabend(), -200, -120));
  layer(ctx, cam, 0.5, (c) => { // das Werk am Ende der Straße
    const [x, y] = STRASSENGLUT;
    for (const [dx, h, w] of [[-170, 330, 26], [-120, 380, 26], [150, 360, 30], [205, 300, 24]]) {
      for (let j = 0; j < 6; j++) { const v = (j / 6 + t * 0.09 + dx) % 1; const q = v < 0 ? v + 1 : v; form(c, oval(x + dx + 130 * q, y + 110 - h - 170 * q, 24 + 70 * q, 17 + 44 * q), rgba('#d98a84', 0.45 * (1 - q)), sh(x + dx, y + 160 - h, x + dx + 60, y - h, '#ffd098', 0.7)); }
      form(c, [[x + dx - w / 2, y + 110 - h], [x + dx + w / 2, y + 110 - h], [x + dx + w * 0.7, y + 120], [x + dx - w * 0.7, y + 120]], '#4a2c60', sh(x, 0, x + dx, 0, '#ff9a60', 0.6));
    }
    form(c, [[x - 260, y + 130], [x - 260, y - 30], [x - 130, y - 84], [x, y - 40], [x + 130, y - 96], [x + 260, y - 30], [x + 260, y + 130]], '#4f2f62', sh(x, y + 60, x + 200, y - 60, '#e87f58', 0.7));
    halo(c, x, y, 420 * puls, P.amber, 0.95);
    form(c, kreis(x, y, 75), '#ffcf70', sh(x, y + 80, x, y - 40, '#fffbe2', 1));
  });
  layer(ctx, cam, 0.75, (c) => { // Straße und Spielfeld
    form(c, kasten(-500, 640, 3200, 800), '#553868', sh(1000, 640, 1000, 900, '#f0a070', 0.7));
    form(c, [[930, 640], [1020, 640], [1330, 1100], [520, 1100]], '#7a4f78', sh(975, 640, 960, 940, '#ffd094', 0.9));
    for (let i = 0; i < 6; i++) { const v = (i / 6) ** 1.7; form(c, kasten(972 - 5 - 9 * v, 650 + 400 * v, 10 + 14 * v, 20 + 60 * v), '#fff0cc'); }
    const a = an(1);
    // Das Feld liegt in derselben Flucht wie die Straße (Fluchtpunkt 975, 582). u quer, v 0 hinten … 1 vorn, in gleichen Schritten auf dem Boden
    const p = (u, v) => { const tief = 1 / mix(3.7, 1, v); return [975 + mix(232, 1010, u) * tief, 582 + 262 * tief]; };
    form(c, [p(0, 0), p(1, 0), p(1, 1), p(0, 1)], stufe('#3f4a74', '#8a9a5c', a), sh(...p(0, 0), ...p(0.9, 1), '#ffd890', 0.25 + 0.7 * a));
    strich(c, [p(0.05, 0.08), p(0.95, 0.08), p(0.95, 0.92), p(0.05, 0.92)], '#fff4dc', 5, { zu: true });
    for (let i = 1; i < 9; i++) strich(c, [p(0.05, 0.08 + (0.84 * i) / 9), p(0.95, 0.08 + (0.84 * i) / 9)], 'rgba(255,244,220,.75)', 2 + 0.3 * i);
    const [gx, gy] = p(0.62, 0.04);
    strich(c, [[gx, gy], [gx, gy - 34]], '#fff4dc', 6);
    strich(c, [[gx - 30, gy - 92], [gx - 30, gy - 34], [gx + 30, gy - 34], [gx + 30, gy - 92]], '#fff4dc', 6);
  });
  layer(ctx, cam, 1, (c) => {
    // links der Laden mit dem Trikot im Schaufenster
    const [x, y, w, h] = TRIKOT;
    form(c, kasten(-400, -300, 1110, 1500), '#4a3570', sh(710, 500, 300, 420, '#f29a6c', 0.7), sh(-200, 0, 200, 200, '#221a4c', 0.8));
    form(c, [[710, -300], [800, -120], [800, 960], [710, 1010]], '#8a4f68', sh(800, 500, 710, 500, '#ffc080', 0.8));
    form(c, kasten(130, 236, 540, 620), '#2c2154');
    const a = an(0);
    form(c, kasten(150, 256, 500, 580), stufe('#4a4488', '#e09a68', a), sh(650, 300, 260, 620, '#ffe0a0', 0.3 + 0.65 * a));
    for (let i = 0; i < 7; i++) form(c, [[110 + i * 84, 170], [194 + i * 84, 170], [200 + i * 86, 262], [112 + i * 86, 262]], i % 2 ? '#fff0d4' : '#4f6ab0', sh(700, 0, 300, 0, '#ffd09a', 0.4));
    c.save();
    c.translate(x, y);
    c.rotate(0.02 * Math.sin(t * 1.2));
    strich(c, [[-110, -150], [0, -196], [110, -150]], '#2c2154', 9);
    strich(c, [[0, -196], [0, -226]], '#2c2154', 7);
    form(c, (q) => blob(q, [[-66, -176, 1], [0, -146], [66, -176, 1], [150, -140, 1], [196, -10, 1], [126, 12, 1], [116, -34], [122, 200, 1], [0, 212], [-122, 200, 1], [-116, -34], [-126, 12, 1], [-196, -10, 1], [-150, -140, 1]], { k: 0.4 }), '#2f53a8', sh(200, -120, -20, 60, stufe('#7f9ae0', '#ffd890', a), 0.85), sh(-190, 200, -20, 40, '#1a2560', 0.7));
    for (const s of [-1, 1]) form(c, [[s * 128, 2], [s * 194, -20], [s * 190, -44], [s * 122, -20]], '#fff0d4');
    type(c, '26', 0, 110, { size: 190, align: 'center', color: '#fff4dc' });
    c.restore();
    strich(c, [[210, 800], [330, 270]], 'rgba(255,250,230,.35)', 26);
    // rechts oben das Kinderzimmer
    const b = an(2);
    form(c, [[1390, 60], [1960, -160], [2500, -160], [2500, 620], [1390, 620]], '#56407c', sh(1390, 400, 1700, 300, '#f6a070', 0.75), sh(2200, 600, 1700, 200, '#251c4c', 0.8));
    form(c, [[1340, 70], [1990, -190], [2010, -150], [1354, 108]], '#33265c');
    form(c, kasten(1476, 150, 384, 370), '#fff0d8');
    form(c, kasten(1492, 166, 352, 338), stufe('#3f3a7c', '#f3b27a', b), sh(1492, 220, 1800, 440, '#ffe9b4', 0.2 + 0.75 * b));
    const [bx, by] = [1668, 480];
    strich(c, [[bx, 166], [bx, 214]], '#5a4078', 4); // Mobile
    for (const [i, dx] of [[0, -62], [1, 0], [2, 62]]) { const m = dx * Math.cos(t * 0.9); strich(c, [[bx + m, 214], [bx + m, 244 + i * 7]], '#5a4078', 3); form(c, i === 1 ? kreis(bx + m, 262, 15) : (q) => blob(q, [[bx + m - 17, 262 + i * 7], [bx + m, 246 + i * 7], [bx + m + 17, 262 + i * 7], [bx + m, 278 + i * 7]]), ['#7fa4e8', '#fff4dc', '#8f7fd0'][i]); }
    strich(c, [[bx - 72 * Math.cos(t * 0.9), 214], [bx + 72 * Math.cos(t * 0.9), 214]], '#5a4078', 5);
    form(c, (q) => blob(q, [[bx - 110, by - 62], [bx - 60, by - 92], [bx + 40, by - 82], [bx + 116, by - 58], [bx + 116, by, 1], [bx - 116, by, 1]]), '#fff6e4', sh(bx + 110, by, bx - 40, by - 60, '#b9a0c8', 0.7));
    for (let i = 0; i <= 8; i++) form(c, rund(bx - 132 + i * 32, by - 130, 11, 146, 5), '#7a5a94', sh(bx - 132 + i * 32, 0, bx - 122 + i * 32, 0, stufe('#a9a0d8', '#ffd8a0', b), 0.8));
    form(c, rund(bx - 146, by - 140, 292, 18, 9), '#7a5a94', sh(0, by - 140, 0, by - 122, stufe('#a9a0d8', '#ffd8a0', b), 0.8));
  });
}

// ════ 5.05 · man stellt sich mit seiner Halle vor ════
export const GLUTSCHEIBE = [960, 470, 760, 760];
/** Klebeschild von einer Feier: oben der gedruckte Gruß, darunter statt des Namens die Halle. u 0..1 = es wird angedrückt */
const namensschild = (c, x, y, w, h, winkel, zeilen, u) => {
  c.save();
  c.translate(x, y - 46 * (1 - u));
  c.rotate(winkel + 0.16 * (1 - u));
  c.scale(1 + 0.12 * (1 - u), 1 + 0.12 * (1 - u));
  c.globalAlpha *= clamp(u * 2.4);
  form(c, rund(-w / 2 + 7 + 14 * (1 - u), -h / 2 + 10 + 26 * (1 - u), w, h, 26), 'rgba(12,10,40,.45)');
  form(c, rund(-w / 2, -h / 2, w, h, 26), '#f7efdd', sh(w / 2, h / 2, -w * 0.1, -h * 0.1, '#c9a9a4', 0.6));
  c.save();
  c.beginPath();
  c.roundRect(-w / 2, -h / 2, w, h, 26);
  c.clip();
  form(c, kasten(-w / 2, -h / 2, w, 92), '#2f5a9c', sh(-w / 2, -h / 2, w * 0.3, -h / 2 + 90, '#7fa4e0', 0.6));
  form(c, kasten(-w / 2, h / 2 - 20, w, 20), '#2f5a9c');
  c.restore();
  type(c, 'HELLO, I AM', 0, -h / 2 + 62, { size: 42, font: 'sans', weight: 800, sp: 5, align: 'center', color: '#fff6e0' });
  zeilen.forEach((z, i) => type(c, z, 0, -h / 2 + 176 + i * 84, { size: 94, align: 'center', color: '#2a1f52' }));
  c.restore();
};
/** Zwei aus dem Werk stellen sich vor, die Glut im Rücken. auf(i) 0..1 = das Schild klebt */
export function vorstellung(ctx, t, cam, { auf = () => 1 }) {
  layer(ctx, cam, 0.4, (c) => {
    c.drawImage(hallenwand(), -300, -160);
    flaeche(c, '#2a1c54', 0.62);
    const [x, y, w] = GLUTSCHEIBE;
    halo(c, x, y, w * 1.15, P.amber, 0.8);
    form(c, kreis(x, y, w / 2), '#ffbe62', sh(x, y + w / 2, x, y - w * 0.4, '#fff3bc', 0.95));
  });
  layer(ctx, cam, 1, (c) => {
    for (const [i, x, h, look, hair] of [[1, 1452, 1500, LOOK.slate, 'bun'], [0, 492, 1590, LOOK.indigo, 'short']]) {
      const y = 1660;
      const wippt = 5 * Math.sin(t * 1.5 + i * 2);
      personF(c, x, y + wippt, h, { t: t + i * 1.7, look, hair, turn: i ? -0.22 : 0.22, lean: (i ? -1 : 1) * (6 + 4 * Math.sin(t * 1.1 + i)), l: i ? 1 : 0.15, r: i ? 0.15 : 1 });
      const [sx, sy, sw, sh2] = i ? [1452, 742, 380, 300] : SCHILD;
      const u = auf(i);
      if (u > 0) namensschild(c, sx, sy + wippt, sw, sh2, i ? 0.035 : -0.03, i ? ['TIN', 'MILL'] : ['BLAST', 'FURNACE'], u);
    }
  });
}
export const SCHILD = [492, 742, 430, 300]; // das linke Schild: durch es geht es zum Werkstor

// ════ 5.07 · auf derselben Grundplatte ════
export const PLATTE = { b: 46, t: 24, h: 8 };
const morgen = () => memo('morgen', () => plate(W + 200, 900, (x, y) => clamp(0.12 + 0.75 * (y / 640) + 0.3 * Math.exp(-(((x - 420) / 420) ** 2 + ((y - 520) / 260) ** 2))), [[0, '#4a86c8'], [0.42, '#a4c4e0'], [0.72, '#fbd9b0'], [1, '#fff4d4']], { grain: 0.2, seed: 341 }));
/** Schrift auf einer Wand im Raum: von a nach b läuft die Zeile, hoch = Höhe der Großbuchstaben in m */
function wandschrift(ctx, S3, text, x0, x1, y, z, hoch, farbe, share = 1) {
  const n = 100;
  const ges = widthOf(ctx, text, { size: n, sp: 6 });
  let lauf = 0;
  for (const [i, b] of [...text].entries()) {
    const w = widthOf(ctx, b, { size: n, sp: 6 });
    const a0 = S3(mix(x0, x1, lauf / ges), y, z);
    const a1 = S3(mix(x0, x1, (lauf + w) / ges), y, z);
    const o = S3(mix(x0, x1, (lauf + w / 2) / ges), y + hoch, z);
    const m = [(a0[0] + a1[0]) / 2, (a0[1] + a1[1]) / 2];
    const u = clamp(share * (text.length * 0.6 + 0.4) - i * 0.6);
    ctx.save();
    ctx.transform((a1[0] - a0[0]) / w, (a1[1] - a0[1]) / w, -(o[0] - m[0]) / 70, -(o[1] - m[1]) / 70, a0[0], a0[1]);
    type(ctx, b, 0, 0, { size: n, color: farbe, a: s2(u) });
    ctx.restore();
    lauf += w;
  }
}
/** alt 1..0 = rostige Pfeiler, raster 0..1 = neue Stützen, wand 0..1, dach 0..1, schrift 0..1 */
export function neubau(ctx, t, S, { alt, raster, wand, dach, schrift, tor = 0 }) {
  const { b, t: tief, h } = PLATTE;
  const p = (x, y, z) => { const [a, c] = S.turn(x, z); return S.pt(a, y, Math.max(c, 1.5 - S.d)); };
  ctx.drawImage(morgen(), -100, S.yh - 640);
  halo(ctx, 420, S.yh - 60, 420, P.g1, 0.8);
  form(ctx, kreis(420, S.yh - 60, 56), '#fffbe2');
  // Hänge des Tals
  for (const [i, f, hh] of [[0, '#8fa6c4', 120], [1, '#7f9a9c', 80]]) form(ctx, (c) => blob(c, [[-200, S.yh + 30, 1], [-200, S.yh - hh * 1.6], [250, S.yh - hh], [700, S.yh - hh * 0.3], [1100, S.yh - hh * 0.35], [1600, S.yh - hh * 1.2], [2200, S.yh - hh * 1.7], [2200, S.yh + 30, 1]]), f, sh(300, S.yh - hh, 500, S.yh + 60, '#ffe6bc', 0.7));
  form(ctx, kasten(-300, S.yh + 18, 2600, 3000), '#a9a878', sh(200, S.yh, 700, S.yh + 700, '#f4e2a8', 0.75));
  // Fluss, Häuser, Bäume und der Kran ringsum
  const w3 = wuerfel('bauumfeld', 347, 200);
  form(ctx, [p(-140, 0, 74), p(140, 0, 74), p(140, 0, 52), p(-140, 0, 52)], '#6fa4c8', sh(...p(-60, 0, 74), ...p(20, 0, 52), '#e4f0f0', 0.7));
  form(ctx, [p(-140, 0, -20), p(140, 0, -20), p(140, 0, -27), p(-140, 0, -27)], '#cbb8ac', sh(...p(-60, 0, -20), ...p(60, 0, -27), '#fff0d4', 0.6));
  for (let i = -9; i < 10; i++) form(ctx, [p(i * 9, 0, -23.2), p(i * 9 + 4, 0, -23.2), p(i * 9 + 4, 0, -23.8), p(i * 9, 0, -23.8)], '#fff8ea');
  const rund0 = Array.from({ length: 60 }, (_, i) => { const x = -95 + 190 * w3[i]; const z = i < 34 ? 24 + 26 * w3[i + 60] : -33 - 14 * w3[i + 60]; return { i, x, z, tief: S.turn(x, z)[1] }; }).sort((q, v) => v.tief - q.tief);
  const baum = ({ i, x, z, tief: tz }) => {
    if (tz + S.d < 8) return;
    const [bx, by] = p(x, 0, z);
    const k = S.k(tz);
    if (i % 4 === 0 && z > 0) haus3d(ctx, S, { x: S.turn(x, z)[0], z: tz, w: 8, d: 6, h: 4, r: 2.4, f: ['#f3dcb0', '#dfe3ea', '#e8bfa0'][(i / 4) % 3], dach: ['#b9705c', '#5f74a8', '#8a5a78'][(i / 4) % 3] });
    else { form(ctx, oval(bx + 1.6 * k, by, 2.4 * k, 0.5 * k), 'rgba(84,70,110,.3)'); const g = 1.6 + 1.3 * w3[i + 120]; form(ctx, oval(bx + 0.06 * k * Math.sin(t * 1.3 + i), by - g * 1.2 * k, g * 0.8 * k, g * 1.25 * k), '#6a8f72', sh(bx - g * k, by - 2.4 * g * k, bx + 0.2 * g * k, by - g * k, '#e8e6a0', 0.75)); }
  };
  rund0.filter((q) => q.z > 0).forEach(baum);
  const kr = (x, y) => p(x, y, tief / 2 + 5);
  const kd = S.k(S.turn(4, tief / 2 + 5)[1]);
  strich(ctx, [kr(4, 0), kr(4, 27)], '#3f5cb0', 0.9 * kd);
  strich(ctx, [kr(-12, 25), kr(4 + 26, 25)], '#3f5cb0', 0.7 * kd);
  strich(ctx, [kr(-12, 25), kr(4, 29), kr(30, 25)], '#5f7ccc', 0.2 * kd);
  { const lauf = 14 + 11 * Math.sin(t * 0.9); strich(ctx, [kr(lauf, 25), kr(lauf, 13 + 3 * Math.sin(t * 1.3))], '#3f5cb0', 0.14 * kd); const [q0, q1] = kr(lauf, 13 + 3 * Math.sin(t * 1.3)); form(ctx, kasten(q0 - 2.4 * kd, q1, 4.8 * kd, 0.7 * kd), '#dfe4f0', sh(0, q1, 0, q1 + 0.7 * kd, '#ffffff', 0.8)); }
  // die Grundplatte
  const e = [p(-b / 2, 0.6, -tief / 2), p(b / 2, 0.6, -tief / 2), p(b / 2, 0.6, tief / 2), p(-b / 2, 0.6, tief / 2)];
  form(ctx, [p(-b / 2 + 3, 0, -tief / 2 - 3), p(b / 2 + 9, 0, -tief / 2 - 2), p(b / 2 + 9, 0, tief / 2), p(b / 2, 0, tief / 2)], 'rgba(84,70,110,.35)');
  form(ctx, [e[0], e[1], p(b / 2, 0, -tief / 2), p(-b / 2, 0, -tief / 2)], '#a08c94');
  form(ctx, [e[1], e[2], p(b / 2, 0, tief / 2), p(b / 2, 0, -tief / 2)], '#7a6a86');
  form(ctx, e, '#cdbcb4', sh(...e[3], ...e[1], '#fff0d4', 0.8));
  for (let i = 1; i < 8; i++) strich(ctx, [p(-b / 2 + (i * b) / 8, 0.6, -tief / 2), p(-b / 2 + (i * b) / 8, 0.6, tief / 2)], rgba('#7f6a94', 0.3 + 0.5 * raster), 3);
  for (let i = 1; i < 4; i++) strich(ctx, [p(-b / 2, 0.6, -tief / 2 + (i * tief) / 4), p(b / 2, 0.6, -tief / 2 + (i * tief) / 4)], rgba('#7f6a94', 0.3 + 0.5 * raster), 3);
  // Pfeiler: die alten sinken schief weg, an ihrer Stelle wachsen die neuen im Raster
  const st = [];
  for (let j = 0; j <= 4; j++) for (let i = 0; i <= 8; i++) st.push([i, j]);
  const wz = wuerfel('pfeiler', 343, 200);
  for (const [i, j] of st.sort((a, c) => S.turn(-b / 2 + (c[0] * b) / 8, -tief / 2 + (c[1] * tief) / 4)[1] - S.turn(-b / 2 + (a[0] * b) / 8, -tief / 2 + (a[1] * tief) / 4)[1])) {
    const [x, z] = [mix(-b / 2 + 0.7, b / 2 - 0.7, i / 8), mix(-tief / 2 + 0.7, tief / 2 - 0.7, j / 4)];
    const n = i + j * 9;
    const altda = (i * 7 + j * 3) % 5 < 2;
    if (altda && alt > 0) {
      const hh = (3 + 5.5 * wz[n]) * s2(lin(0, 0.7, alt + 0.3 * wz[n + 60] * alt));
      const s = (wz[n + 100] - 0.5) * 1.6;
      const [q0, q1] = [p(x, 0.6, z), p(x + s, 0.6 + hh, z)];
      const k = S.k(S.turn(x, z)[1]);
      if (hh > 0.05) { form(ctx, [[q0[0] - 0.55 * k, q0[1]], [q0[0] + 0.55 * k, q0[1]], [q1[0] + 0.45 * k, q1[1] + 0.3 * k], [q1[0], q1[1] - 0.2 * k], [q1[0] - 0.45 * k, q1[1] + 0.2 * k]], '#8f5648', sh(q0[0] - 0.55 * k, 0, q0[0] + 0.3 * k, 0, '#f0a878', 0.85), sh(q0[0] + 0.6 * k, q0[1], q0[0], q1[1], '#4a2c50', 0.7)); strich(ctx, [[q1[0] - 0.2 * k, q1[1]], [q1[0] - 0.4 * k, q1[1] - 0.8 * k]], '#6a3c48', 0.12 * k); }
    }
    const neu = s2(clamp(raster * 2.1 - (i + j) / 11));
    if (neu > 0) {
      const [q0, q1] = [p(x, 0.6, z), p(x, 0.6 + h * neu, z)];
      const k = S.k(S.turn(x, z)[1]);
      form(ctx, kasten(q1[0] - 0.3 * k, q1[1], 0.6 * k, q0[1] - q1[1]), '#dfe4f0', sh(q1[0] - 0.3 * k, 0, q1[0] + 0.1 * k, 0, '#ffffff', 0.8), sh(q1[0] + 0.35 * k, 0, q1[0], 0, '#8f94c0', 0.7));
    }
  }
  // Wände: Tafel um Tafel
  const seite = S.turn(b / 2, 0)[0] < S.x ? 1 : -1;
  const tafel = (u0, u1, front, share) => {
    if (share <= 0) return;
    const y1 = 0.6 + h * s2(share);
    const q = front ? [p(mix(-b / 2, b / 2, u0), y1, -tief / 2), p(mix(-b / 2, b / 2, u1), y1, -tief / 2), p(mix(-b / 2, b / 2, u1), 0.6, -tief / 2), p(mix(-b / 2, b / 2, u0), 0.6, -tief / 2)]
      : [p((seite * b) / 2, y1, mix(-tief / 2, tief / 2, u0)), p((seite * b) / 2, y1, mix(-tief / 2, tief / 2, u1)), p((seite * b) / 2, 0.6, mix(-tief / 2, tief / 2, u1)), p((seite * b) / 2, 0.6, mix(-tief / 2, tief / 2, u0))];
    form(ctx, q, front ? '#f3efe6' : '#c3c4dc', sh(...q[0], ...q[2], front ? '#ffffff' : '#e8e6f2', 0.7), sh(...q[2], q[0][0], q[0][1], front ? '#cfc8dc' : '#8f8fbc', 0.5));
  };
  for (let i = 7; i >= 0; i--) tafel(i / 8, (i + 1) / 8, false, clamp(wand * 2 - i / 8));
  for (let i = 0; i < 8; i++) tafel(i / 8, (i + 1) / 8, true, clamp(wand * 2 - i / 8));
  if (wand > 0.9) { // Fensterband und Tor
    const a = lin(0.9, 1, wand);
    const q = (u0, u1, y0, y1) => [p(mix(-b / 2, b / 2, u0), y1, -tief / 2 - 0.02), p(mix(-b / 2, b / 2, u1), y1, -tief / 2 - 0.02), p(mix(-b / 2, b / 2, u1), y0, -tief / 2 - 0.02), p(mix(-b / 2, b / 2, u0), y0, -tief / 2 - 0.02)];
    const f = q(0.04, 0.96, 1.6, 2.7);
    form(ctx, f, rgba('#4f86c8', a), sh(...f[0], ...f[2], '#d4ecff', 0.8 * a));
    const g = q(...TORFELD);
    form(ctx, g, rgba('#2f4a94', a), sh(...g[0], ...g[2], stufe('#6f8fd8', '#fff0c0', tor), 0.8 * a));
  }
  if (dach > 0) {
    const y = 0.6 + h + 0.15 + 16 * (1 - s2(dach));
    const o = 1;
    ctx.save();
    ctx.globalAlpha *= lin(0, 0.15, dach);
    const [d0, d1, d2, d3] = [p(-b / 2 - o, y, -tief / 2 - o), p(b / 2 + o, y, -tief / 2 - o), p(b / 2 + o, y, tief / 2 + o), p(-b / 2 - o, y, tief / 2 + o)];
    form(ctx, [d0, d1, d2, d3], '#dfe2ee', sh(...d3, ...d1, '#fffdf4', 0.8));
    const u = (q) => [q[0], q[1] + 0.8 * S.k(0)];
    form(ctx, [d0, d1, u(d1), u(d0)], '#3f5cb0', sh(...d0, ...d1, '#8fb0f0', 0.7));
    form(ctx, seite > 0 ? [d1, d2, u(d2), u(d1)] : [d0, d3, u(d3), u(d0)], '#2c3f88');
    ctx.restore();
  }
  rund0.filter((q) => q.z < 0 && Math.abs(q.x) > 44).forEach(baum);
  if (schrift > 0) wandschrift(ctx, p, 'BATTERIES', -b * 0.4, b * 0.22, 4.1, -tief / 2 - 0.05, 3.1, '#2c3f88', schrift);
}
const TORFELD = [0.79, 0.93, 0.6, 5.2];
export const hallentor = (S) => {
  const { b, t: tief } = PLATTE;
  const p = (u, y) => { const [a, c] = S.turn(mix(-b / 2, b / 2, u), -tief / 2); return S.pt(a, y, c); };
  const [a, c] = [p(TORFELD[0], TORFELD[3]), p(TORFELD[1], TORFELD[2])];
  return [(a[0] + c[0]) / 2, (a[1] + c[1]) / 2, Math.abs(c[0] - a[0]), Math.abs(c[1] - a[1])];
};
export const plattenfeld = (S) => { const { b, t: tief } = PLATTE; const [l, r] = [S.pt(-b / 2, 0.6, 0), S.pt(b / 2, 0.6, 0)]; const [v, h] = [S.pt(0, 0.6, -tief / 2), S.pt(0, 0.6, tief / 2)]; return [(l[0] + r[0]) / 2, (v[1] + h[1]) / 2, r[0] - l[0], v[1] - h[1]]; };

// ════ 5.08 bis 5.10 · die leere Halle von innen ════
const kiste3 = (ctx, S, x, y, z, w, d, h, warm) => {
  haus3d(ctx, S, { x, y, z, w, d, h, r: 0, f: stufe('#c99a6c', '#e0a060', warm), dach: '#ecc796', fenster: 0 }, { hell: stufe('#fff0cc', '#ffe3a0', warm), dunkel: '#6a4a78', kraft: 0.75 });
  const k = S.k(z);
  const [a, b] = [S.pt(x, y + h, z), S.pt(x + w, y, z)];
  for (const v of [0.02, 0.86]) form(ctx, kasten(a[0], mix(a[1], b[1], v), b[0] - a[0], 0.12 * h * k), '#a87850', sh(a[0], 0, b[0], 0, '#f6d09c', 0.7));
  strich(ctx, [[a[0] + 0.05 * k, b[1] - 0.12 * h * k], [b[0] - 0.05 * k, a[1] + 0.14 * h * k]], '#a87850', 0.09 * k);
};
export const HALLENRECHT = (S) => { const [x, y] = S.pt(0, 4, 24); const k = S.k(24); return [x, y, 16 * k, 8 * k]; };
/** schraube 0..1 = die erste Schraube dreht sich fest, sitzt 0..1, helm 0..1 = abgenommen, warm 0..1 = Abendlicht, an(i) = Kisten da */
export function montagehalle(ctx, t, S, { schraube = 0, da = 1, sitzt = 0, helm = 0, warm = 0 }) {
  const p = (x, y, z) => S.pt(x, y, z);
  const w = (a, b) => stufe(a, b, warm);
  const [B, HH, Z1, Z0] = [16, 8, 24, 1.2 - S.d];
  // Rückwand, Decke, Boden, Seiten
  form(ctx, [p(-B, 0, Z1), p(B, 0, Z1), p(B, 0, Z0), p(-B, 0, Z0)], w('#c9cede', '#d9b8a4'), sh(...p(-6, 0, Z1), ...p(4, 0, 2), w('#ffffff', '#ffe9ba'), 0.85), sh(0, H + 100, 0, H * 0.72, w('#8f98c0', '#9a7894'), 0.6));
  form(ctx, [p(-B, HH, Z1), p(B, HH, Z1), p(B, HH, Z0), p(-B, HH, Z0)], w('#a9b2d4', '#b494a8'), sh(...p(0, HH, Z1), ...p(0, HH, 6), w('#e8ecf8', '#ffdcb0'), 0.8));
  for (const s of [-1, 1]) form(ctx, [p(s * B, 0, Z1), p(s * B, HH, Z1), p(s * B, HH, Z0), p(s * B, 0, Z0)], w(s < 0 ? '#d4d9ea' : '#b4bad8', s < 0 ? '#c8a0a4' : '#e8c09c'), sh(...p(s * B, 4, Z1), ...p(s * B, 4, 5), w('#ffffff', '#fff0c4'), 0.7));
  const [a, b] = [p(-B, HH, Z1), p(B, 0, Z1)];
  form(ctx, kasten(a[0], a[1], b[0] - a[0], b[1] - a[1]), w('#e4e8f4', '#f0c8a0'), sh(a[0], a[1], b[0], b[1], w('#ffffff', '#ffe4b0'), 0.8));
  const kz = S.k(Z1);
  for (let i = 0; i < 8; i++) { const [x, y] = p(-14.6 + i * 3.75, 6.6, Z1); form(ctx, kasten(x, y, 3 * kz, 3.2 * kz), w('#8fc4ec', '#ffcf80'), sh(x, y, x + 3 * kz, y + 3 * kz, w('#e4f6ff', '#fffbe2'), 0.85)); }
  for (const z of [22, 16, 11, 7, 4]) { // Binder und Stützen
    const k = S.k(z);
    const [x0, y0] = p(-B, HH - 0.2, z);
    form(ctx, kasten(x0, y0, 2 * B * k, 0.45 * k), w('#7f8cc0', '#8f6a94'), sh(0, y0, 0, y0 + 0.45 * k, w('#c9d2f0', '#f4c090'), 0.6));
    for (const s of [-1, 1]) { const [sx, sy] = p(s * (B - 1.5), HH, z); form(ctx, kasten(sx - 0.25 * k, sy, 0.5 * k, HH * k), w('#8f9acc', '#94709c'), sh(sx - 0.25 * k, 0, sx + 0.1 * k, 0, w('#eef2ff', '#ffd8a4'), 0.8)); }
    if (z < 20) { const [lx, ly] = p(0, HH - 0.9, z + 2); form(ctx, kasten(lx - 1.6 * k, ly, 3.2 * k, 0.18 * k), '#fffef4'); halo(ctx, lx, ly, 3 * k, '#fffbe8', 0.5 * (1 - 0.6 * warm), { flat: 0.4, grain: 0 }); }
  }
  for (const [x, z] of [[-14, 0], [-7, 0], [0, 0], [7, 0], [14, 0]]) strich(ctx, [p(x, 0, Z1), p(x * 1, z, Z0)], rgba(w('#7882b4', '#825a78'), 0.4), 3);
  for (const z of [18, 12, 8, 5, 2.5, 0]) strich(ctx, [p(-B, 0, z), p(B, 0, z)], rgba(w('#7882b4', '#825a78'), 0.4), 3);
  // Lichtbahnen der Fenster auf dem Boden
  for (let i = 0; i < 4; i++) form(ctx, [p(-10 + i * 5.6, 0, 14), p(-7.4 + i * 5.6, 0, 14), p(-9.4 + i * 5.6, 0, 3), p(-13 + i * 5.6, 0, 3)], rgba('#fff2c4', 0.28 + 0.4 * warm));
  for (const [x, y, z, ww, d, h] of [[-9, 0, 9, 2.4, 2, 1.8], [-6.2, 0, 8.6, 2, 2, 1.5], [-8.6, 1.8, 9, 1.8, 1.6, 1.3], [6.5, 0, 12, 2.6, 2, 2], [9.4, 0, 11, 2, 2, 1.6], [-4.4, 0, 4.4, 1.6, 1.4, 1.2]]) kiste3(ctx, S, x, y, z, ww, d, h, warm);
  // die Maschine: Rahmen, Platte mit leeren Löchern
  const k = S.k(0.4);
  const [mx, my] = p(2.05, 0, 0.4);
  const u = (x, y) => [mx + x * k, my - y * k];
  form(ctx, [u(-1.2, 0), u(2.6, 0), u(3.4, -0.18), u(-0.5, -0.18)], 'rgba(70,60,110,.35)');
  form(ctx, rund(...u(-1.15, 2.9), 3.5 * k, 2.9 * k, 0.12 * k), w('#6f86c4', '#7f7ab4'), sh(...u(-1.2, 2.9), ...u(1, 1.4), w('#d4e0ff', '#ffe0b4'), 0.75), sh(...u(2.4, 0), ...u(0.8, 1.2), '#3a4488', 0.8));
  form(ctx, rund(...u(-0.98, 2.72), 1.6 * k, 1.75 * k, 0.08 * k), '#eef0f8', sh(...u(-1, 2.7), ...u(0.4, 1.4), '#ffffff', 0.7), sh(...u(0.65, 0.95), ...u(-0.2, 1.8), '#a9a8cc', 0.7));
  form(ctx, rund(...u(0.86, 2.72), 1.3 * k, 2.4 * k, 0.08 * k), '#33407c', sh(...u(0.86, 2.7), ...u(1.8, 1.2), '#7f9ae0', 0.6));
  for (let i = 0; i < 4; i++) form(ctx, rund(...u(1.0, 2.52 - i * 0.55), 1.02 * k, 0.4 * k, 0.05 * k), '#222c60', sh(...u(1, 2.5 - i * 0.55), ...u(1.9, 2.2 - i * 0.55), '#54619c', 0.6));
  for (let i = 0; i < 3; i++) form(ctx, rund(...u(-0.9 + i * 0.55, 0.72), 0.44 * k, 0.5 * k, 0.05 * k), '#4a5a9c', sh(...u(-0.9 + i * 0.55, 0.7), ...u(-0.4 + i * 0.55, 0.3), '#a9bcf0', 0.7));
  const loch = [[-0.82, 2.56], [0.46, 2.56], [-0.82, 1.13], [0.46, 1.13]];
  for (const [i, [x, y]] of loch.entries()) {
    const [lx, ly] = u(x, y);
    form(ctx, kreis(lx, ly, 0.095 * k), '#3a3f74', sh(lx + 0.1 * k, ly + 0.1 * k, lx - 0.03 * k, ly, '#8f94c4', 0.7));
  }
  const [sx, sy] = u(-0.82, 1.13);
  if (schraube > 0) {
    ctx.save();
    ctx.translate(sx, sy);
    ctx.rotate(schraube * 5);
    ctx.scale(clamp(schraube * 8), clamp(schraube * 8));
    form(ctx, Array.from({ length: 6 }, (_, i) => [0.12 * k * Math.cos((i * Math.PI) / 3), 0.12 * k * Math.sin((i * Math.PI) / 3)]), P.g2, sh(-0.12 * k, -0.12 * k, 0.04 * k, 0.04 * k, P.g0, 0.9));
    ctx.restore();
    halo(ctx, sx, sy, 0.6 * k, P.g1, 0.7 * Math.sin(Math.PI * clamp(schraube)));
  }
  // Dot mit Schutzhelm und Schlüssel, danach auf der Kiste
  const dx = mix(0.5, 0.0, s2(sitzt));
  const [px, py] = p(dx, 0, 0);
  const kk = S.k(0);
  if (warm > 0) halo(ctx, px, py - 1 * kk, 3.2 * kk, P.amber, 0.45 * warm);
  kiste3(ctx, S, -0.48, 0, 0.1, 0.74, 0.6, 0.44, warm);
  form(ctx, [[px - 0.2 * kk, py], [px + 0.25 * kk, py], [px + 0.9 * kk, py + 0.12 * kk], [px + 0.4 * kk, py + 0.14 * kk]], 'rgba(70,50,100,.45)');
  const h = 1.78 * kk;
  // Zwischen Schrauben und Sitzen führen wir beide Arme selbst: vom Schlüssel in den Schoß, hinauf zum Helm und mit ihm zurück in den Schoß
  const frei = sitzt > 0 && helm < 0.92;
  const setz = s2(sitzt);
  const helmort = (v) => { const e = h / 1000; const [zx, zy] = helmschoss(S); const kopf = [px + mix(4, -26, setz) * e, py - mix(958, 744, setz) * e]; return [mix(kopf[0], zx, v) + 0.1 * h * Math.sin(Math.PI * v), mix(kopf[1], zy, v) - 0.03 * h * Math.sin(Math.PI * v)]; };
  const helmweg = s2(lin(0.3, 1, helm)); // erst greifen die Hände zu, dann hebt sich der Helm
  const amHelm = s2(lin(0, 0.3, helm));
  const armBild = (fern) => {
    const [coat, hell, dunkel] = LOOK.orange.coat;
    const hx0 = -30 * setz;
    const dy = 214 * setz;
    const schulter = [hx0 + (fern ? 14 : -10), -763 + dy];
    const ruhe = fern ? [hx0 + 176, -566 + dy] : [hx0 + 150, -552 + dy];
    const start = fern ? [hx0 + 24, -482 + dy] : [hx0 + 170, -676 + dy];
    const q = s2(lin(0, 0.8, sitzt));
    const e = h / 1000;
    const [ox, oy] = helmort(helmweg);
    const rand = [(ox - px) / e + (fern ? 46 : 6), (oy - py) / e + 26];
    let ziel = [mix(mix(start[0], ruhe[0], q), rand[0], amHelm), mix(mix(start[1], ruhe[1], q), rand[1], amHelm)];
    const d = Math.hypot(ziel[0] - schulter[0], ziel[1] - schulter[1]);
    if (d > 292) ziel = [schulter[0] + ((ziel[0] - schulter[0]) * 292) / d, schulter[1] + ((ziel[1] - schulter[1]) * 292) / d];
    const ell = joint(schulter, ziel, 156, 144, -1);
    const dreh = Math.atan2(ziel[1] - ell[1], ziel[0] - ell[0]);
    scaled(ctx, px, py, e, (c) => {
      const hand = [ziel[0] + 22 * Math.cos(dreh), ziel[1] + 22 * Math.sin(dreh)];
      if (fern) handShape(c, LOOK.orange, ...hand, dreh, 1);
      form(c, limb([schulter, ell, ziel], fern ? [42, 38, 30] : [50, 46, 31]), fern ? dunkel : coat, ...(fern ? [] : [sh(schulter[0] + 60, ell[1], schulter[0] - 40, ell[1] - 20, dunkel, 0.5), sh(Math.min(schulter[0], ell[0]) - 50, 0, Math.min(schulter[0], ell[0]) - 10, 0, hell, 0.7)]));
      if (!fern) handShape(c, LOOK.orange, ...hand, dreh, 1);
    });
  };
  if (frei) armBild(true);
  personS(ctx, px, py, h, {
    t, look: LOOK.orange, away: 0.75, sit: s2(sitzt), arms: frei ? 'none' : sitzt <= 0 ? 'pull' : 'carry', nod: -0.1 - 0.25 * helm, l: 0.5 + 0.5 * warm, r: 0.8, loadH: 120,
    load: helm >= 0.92 ? (c, x, y, ww) => { c.save(); c.translate(x + 30, y + 72); c.rotate(0.12); helmform(c, 0, 0, 1.25); c.restore(); } : null,
  });
  { // Schraubenschlüssel von der Hand zur Schraube, danach hängt er an ihr herunter
    const hub = 0.09 * Math.sin(schraube * 12) * (schraube > 0 && schraube < 1 ? 1 : 0);
    const los = s2(lin(0, 0.5, sitzt));
    const [hx, hy] = [mix(px + 0.235 * h, sx - 0.06 * kk, los), mix(py - (0.757 + hub * 0.5) * h, sy + 0.62 * kk, los)];
    strich(ctx, [[hx, hy], [sx, sy]], '#4a5490', 0.085 * kk);
    strich(ctx, [[hx - 2, hy - 4], [sx - 2, sy - 4]], '#c9d2f4', 0.03 * kk);
    ctx.save(); ctx.strokeStyle = '#6a76b4'; ctx.lineWidth = 0.06 * kk; ctx.beginPath(); ctx.arc(sx, sy, 0.15 * kk, 0, 7); ctx.stroke(); ctx.restore();
  }
  if (helm < 0.92) { // Helm auf dem Kopf, dann in seinen Händen auf dem Weg in den Schoß
    ctx.save();
    ctx.translate(...helmort(helmweg));
    ctx.rotate(0.2 * Math.sin(Math.PI * helmweg));
    ctx.scale(h / 1000, h / 1000);
    helmform(ctx, 0, 0, 1);
    ctx.restore();
  }
  if (frei) armBild(false);
}
const helmform = (c, x, y, g) => {
  form(c, (q) => { q.moveTo(x - 66 * g, y + 12 * g); q.bezierCurveTo(x - 68 * g, y - 78 * g, x + 58 * g, y - 82 * g, x + 66 * g, y + 12 * g); q.closePath(); }, '#5f86cf', sh(x - 60 * g, y - 60 * g, x + 20 * g, y, '#cfe0ff', 0.8), sh(x + 70 * g, y + 10 * g, x, y - 20 * g, '#2f3f8c', 0.7));
  form(c, rund(x - 68 * g, y + 4 * g, 166 * g, 17 * g, 8 * g), '#3a50a0');
  form(c, kreis(x + 62 * g, y - 30 * g, 17 * g), '#5a5f94');
  halo(c, x + 66 * g, y - 30 * g, 80 * g, P.g1, 0.8);
  form(c, kreis(x + 66 * g, y - 30 * g, 12 * g), '#fffbe2');
};
const helmschoss = (S) => { const k = S.k(0); const [x, y] = S.pt(0, 0, 0); return [x + 0.19 * 1.78 * k, y - 0.355 * 1.78 * k]; };
/** Wo die Lampe des abgelegten Helms steht, für den Übergang */
export const helmlampe = (S) => { const [x, y] = helmschoss(S); const g = 1.78 * S.k(0) / 1000; return [x + 80 * g, y - 40 * g, 44 * g, 44 * g]; };

// ════ 5.11 bis 5.14 · WOW · Schichtwechsel von oben ════
export const ZAHL = 12000;
const strom = () => memo('strom', () => {
  const r = prng(351);
  const [q, l, rang, tempo, ziel] = Array.from({ length: 5 }, () => new Float32Array(ZAHL));
  for (let i = 0; i < ZAHL; i++) {
    q[i] = (r() + r()) - 1; // −1..1, in der Mitte dichter
    if (r() < 0.45) q[i] = 2 * r() - 1;
    l[i] = r();
    rang[i] = i / ZAHL;
    tempo[i] = 0.85 + 0.3 * r();
    ziel[i] = r();
  }
  return { q, l, rang, tempo, ziel };
});
const lampenbild = () => memo('lampenbild', () => [[P.g1, P.g0], [P.g3, P.g1], ['#ffcf80', '#fffbe2']].map(([a, b]) => {
  const [bild, c] = canvas(32, 32);
  const g = c.createRadialGradient(16, 16, 0, 16, 16, 16);
  g.addColorStop(0, rgba(b, 1));
  g.addColorStop(0.24, rgba(b, 0.95));
  g.addColorStop(0.4, rgba(a, 0.42));
  g.addColorStop(1, rgba(a, 0));
  c.fillStyle = g;
  c.fillRect(0, 0, 32, 32);
  return bild;
}));
export const TORZ = 118;
const fachbreite = (z) => 9 + 47 * (1 - clamp(z / TORZ)) ** 1.25;
export const NEUHALLE = { x: -58, z: 34, w: 34, d: 20, h: 8 };
/** da 0..1 = wie viele Lampen noch gehen (1 = alle 12 000, 500 / 12 000 = der Rest), sammeln 0..1 = der Rest steht vor der neuen Halle, halle 0..1, schein 0..1 = das Grüppchen leuchtet, werk 1..0 */
export function schichtwechsel(ctx, t, S, { da = 1, sammeln = 0, halle = 0, schein = 0, werk = 1, streifen = 1 }) {
  const p = (x, y, z) => S.pt(x, y, Math.max(z, 2 - S.d));
  form(ctx, kasten(-50, -50, W + 100, H + 100), '#1f2058', sh(960, 0, 960, 900, '#4a3f8c', 0.6), sh(0, H, 700, 300, '#15164a', 0.6));
  // Platz und Straße vor dem Tor
  const rand = (s) => Array.from({ length: 14 }, (_, i) => { const z = TORZ - (i * (TORZ + 26)) / 13; return p(s * (fachbreite(z) + 3), 0, z); });
  form(ctx, [...rand(-1), ...rand(1).reverse()], stufe('#33306e', '#5f4a78', werk), sh(...p(0, 0, TORZ), ...p(0, 0, 10), stufe('#4a4488', '#c98458', werk * Math.min(1, da * 1.4)), 0.85));
  for (let i = 0; i < 9; i++) { const z = 104 - i * 14; const [a, b] = [p(-0.5, 0, z), p(0.5, 0, z - 6)]; form(ctx, [a, p(0.5, 0, z), b, p(-0.5, 0, z - 6)], rgba('#e6d6f0', 0.5 * streifen)); }
  // Häuser an der Straße, dunkel, vom Lampenlicht gestreift
  const reihe = memo('schicht haeuser', () => { const r = prng(353); const l = []; for (let z = 100; z > -14; z -= 13) for (const s of [-1, 1]) for (let k = 0; k < 3; k++) l.push({ s, k, z: z + 2 * r(), w: 10 + 2 * r(), h: 5 + 4 * r(), n: r() }); return l; });
  const lichtK = { hell: stufe('#6a68b0', '#ffc27a', Math.min(1, da * 1.3)), dunkel: '#1c1a4c', kraft: 0.55 };
  for (const g of reihe) {
    const x = g.s * (fachbreite(g.z) + 5 + g.k * 14) - (g.s < 0 ? g.w : 0);
    let weicht = 1;
    if (halle > 0 && g.s < 0 && g.z > NEUHALLE.z - 14 && g.z < NEUHALLE.z + NEUHALLE.d + 6 && x < NEUHALLE.x + NEUHALLE.w + 3 && x + g.w > NEUHALLE.x - 3) { if (halle >= 0.6) continue; weicht = 1 - s2(lin(0, 0.6, halle)); } // hier entsteht die neue Halle: das alte Haus sinkt weg
    haus3d(ctx, S, { x, z: g.z, w: g.w, d: 9, h: g.h * weicht, r: g.k ? 2.4 * weicht : 0, f: ['#4a4488', '#5a4a80', '#3f4684'][Math.floor(g.n * 3)], dach: ['#38356f', '#443a70', '#30376c'][Math.floor(g.n * 3)], an: g.n > 0.35 ? clamp((0.35 + 0.66 * da - g.n * 1.02) * 7 + 0.5) : 0, glas: '#23245c', fenster: 3, reihen: g.k ? 1 : 2 }, { ...lichtK, licht: g.s < 0 ? 1 : -1 });
  }
  // das Werk am Ende mit dem Tor
  const glut = werk;
  for (const [x, w, h] of [[-50, 40, 22], [14, 44, 24], [-12, 24, 17]]) haus3d(ctx, S, { x, z: TORZ + 2, w, d: 30, h, r: 5, f: stufe('#38356f', '#6a4470', glut), dach: stufe('#2c2b62', '#4a3264', glut), fenster: Math.floor(w / 5), an: glut, glas: '#23245c', reihen: 2 }, { hell: stufe('#54529c', '#ffa868', glut), dunkel: '#1c1a4c', kraft: 0.6 });
  for (const x of [-42, -30, 26, 40, 52]) { const k = S.k(TORZ + 20); const [a, b] = [p(x - 2.2, 58, TORZ + 20), p(x + 2.2, 16, TORZ + 20)]; form(ctx, kasten(a[0], a[1], b[0] - a[0], b[1] - a[1]), stufe('#33316c', '#5f3f70', glut), sh(b[0], 0, a[0], 0, stufe('#4f4f98', '#ffa868', glut), 0.6)); if (glut > 0) for (let j = 0; j < 5; j++) { const v = (j / 5 + t * 0.08 + x * 0.13 + 9) % 1; form(ctx, oval(a[0] + 2 * k + 26 * v * k, a[1] - 24 * v * k, (4 + 9 * v) * k, (3 + 6 * v) * k), rgba('#a87a9c', 0.4 * (1 - v) * glut)); } }
  const [tx, ty] = p(-9, 13, TORZ);
  const kt = S.k(TORZ);
  halo(ctx, ...p(0, 6, TORZ), 40 * kt, P.amber, 0.9 * glut);
  form(ctx, kasten(tx, ty, 18 * kt, 13 * kt), stufe('#1c1c50', '#ffc05c', glut), sh(tx + 9 * kt, ty + 13 * kt, tx + 9 * kt, ty, stufe('#2a2a68', '#fff6c8', glut), 0.9));
  // die neue Halle
  if (halle > 0) {
    const { x, z, w, d, h } = NEUHALLE;
    const [gx, gy] = p(x + w / 2, 0, z - 6);
    halo(ctx, gx, gy, 34 * S.k(z), '#fff4d8', 0.55 * halle, { flat: 0.55 });
    ctx.save();
    ctx.globalAlpha *= clamp(halle * 3.5);
    haus3d(ctx, S, { x, z, w, d, h: h * s2(halle), r: 0, f: '#eef0f8', dach: '#c9d0ea', fenster: 7, an: 1, glas: '#7fb0e8' }, { hell: '#ffffff', dunkel: '#8f94c8', kraft: 0.7 });
    ctx.restore();
  }
  // zwölftausend Stirnlampen
  const m = strom();
  const bilder = lampenbild();
  const n = Math.round(ZAHL * da);
  const saum = Math.min(260, Math.max(0, n - 500));
  const sicht = n + saum;
  const op = ctx.globalCompositeOperation;
  const alpha = ctx.globalAlpha;
  if (da > 0.05) for (let i = 0; i < 7; i++) { const z = 100 - i * 17; halo(ctx, ...p(0, 0, z), fachbreite(z) * 1.5 * S.k(z), P.g3, 0.32 * Math.min(1, da * 1.6), { flat: 0.55, grain: 0.2 }); }
    for (let i = Math.min(ZAHL, sicht) - 1; i >= 0; i--) {
    let lauf = (m.l[i] + t * 0.05 * m.tempo[i]) % 1;
    let z = TORZ - lauf ** 0.72 * (TORZ + 24);
    let x = m.q[i] * fachbreite(z) + 0.5 * Math.sin(t * 5 + i);
    const y = 1.7 + 0.08 * Math.sin(t * 9 + i * 1.7);
    if (sammeln > 0 && i < 500) {
      const u = s2(clamp(sammeln * 1.35 - 0.35 * m.ziel[i]));
      const a = i * 2.39996;
      const r = Math.sqrt(i / 500);
      x = mix(x, NEUHALLE.x + NEUHALLE.w / 2 + 18 * r * Math.cos(a), u);
      z = mix(z, NEUHALLE.z - 11 + 8.5 * r * Math.sin(a), u);
    }
    if (z + S.d < 4) continue;
    const k = S.k(z);
    const [sx, sy] = S.pt(x, y, z);
    if (sx < -20 || sx > W + 20 || sy > H + 20) continue;
    const g = Math.max(3.2, 0.62 * k) * (i < 500 ? 1 - 0.25 * sammeln : 1);
    if (i < 500 && sammeln > 0) { ctx.globalAlpha = alpha * Math.min(1, sammeln * 2); ctx.fillStyle = i % 3 ? '#23245c' : '#3a2f6c'; ctx.fillRect(sx - 0.2 * k, sy, 0.4 * k, 1.6 * k); }
    ctx.globalAlpha = alpha * (i < n ? 1 : 1 - (i - n) / saum) * (0.75 + 0.25 * Math.sin(i * 7.3 + t * 3));
    ctx.drawImage(bilder[i % 3], sx - g, sy - g, 2 * g, 2 * g);
  }
  ctx.globalAlpha = alpha;
  ctx.globalCompositeOperation = op;
  if (schein > 0) halo(ctx, ...p(NEUHALLE.x + NEUHALLE.w / 2, 1, NEUHALLE.z - 9), 30 * S.k(NEUHALLE.z), P.g2, 0.75 * schein, { flat: 0.6 });
}
export const hallenfeld = (S) => { const { x, z, w, h } = NEUHALLE; const [a, b] = [S.pt(x, h, z), S.pt(x + w, 0, z)]; return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, b[0] - a[0], b[1] - a[1]]; };

// ════ 5.15 · die Stadt auf einem Bein ════
export const BEIN = [960, 772, 330, 196];
const kippgrund = () => memo('kippgrund', () => plate(W + 400, 1300, (x, y) => clamp(0.12 + 0.88 * Math.exp(-((Math.hypot((x - 1160) / 1050, (y - 560) / 560)) ** 1.8) * 1.3)), [[0, '#2f2c74'], [0.35, '#6a5aa4'], [0.7, '#d99a9c'], [1, '#ffd9a4']], { grain: 0.22, seed: 361 }));
const flachhaus = (c, x, b, h, r, f, d, an = 1) => {
  form(c, kasten(x, -h, b, h), f, sh(x, 0, x + b * 0.6, 0, '#fff4d8', 0.7), sh(x + b, 0, x + b * 0.5, -h * 0.5, '#6a4a80', 0.5));
  form(c, [[x - 10, -h], [x + 14, -h - r], [x + b - 14, -h - r], [x + b + 10, -h]], d, sh(x, -h, x + b * 0.5, -h - r, '#ffe0b4', 0.6));
  for (let i = 0; i < Math.max(1, Math.round(b / 46)); i++) form(c, kasten(x + 14 + i * 44, -h + 18, 22, 28), an ? '#ffe08a' : '#4a4a8c');
};
export function einbein(ctx, t, cam, { kipp = 0, fall = 0 }) {
  layer(ctx, cam, 0.4, (c) => c.drawImage(kippgrund(), -200, -100));
  layer(ctx, cam, 1, (c) => {
    form(c, kasten(-500, 868, 3000, 700), '#6a5598', sh(1100, 868, 1000, 1060, '#f0b4a0', 0.7), sh(0, 1160, 200, 900, '#332c74', 0.7));
    form(c, oval(980 + 500 * kipp, 905, 640, 34), 'rgba(50,34,100,.45)');
    const [bx, by, bw, bh] = BEIN;
    // das Bein ist die Batteriehalle
    form(c, kasten(bx - bw / 2, by - bh / 2, bw, bh), '#eef0f8', sh(bx + bw / 2, by, bx - bw * 0.2, by, '#ffffff', 0.7), sh(bx - bw / 2, by + bh / 2, bx, by - 20, '#8f94c8', 0.7));
    for (let i = 0; i < 7; i++) form(c, kasten(bx - bw / 2 + 20 + i * 42, by - 66, 32, 34), '#7fb0e8', sh(0, by - 66, 0, by - 30, '#e4f4ff', 0.7));
    type(c, 'BATTERIES', bx, by + 40, { size: 50, align: 'center', sp: 3, color: '#2c3f88' });
    form(c, kasten(bx - bw / 2 - 10, by + bh / 2 - 6, bw + 20, 14), '#5a4f8c');
    c.save();
    c.translate(bx, by - bh / 2);
    c.rotate(kipp);
    // die Scholle
    form(c, (q) => blob(q, [[-790, -64, 1], [790, -64, 1], [770, -28], [560, -8], [300, 0], [170, 0, 1], [-170, 0, 1], [-420, -4], [-650, -16], [-776, -34]], { k: 0.4 }), '#7a4a58', sh(0, -64, 0, -10, '#e0a078', 0.7), sh(-700, 10, -300, -40, '#3f2858', 0.7));
    form(c, rund(-796, -78, 1592, 24, 10), '#8f9f66', sh(700, -80, -100, -60, '#ecec9c', 0.75));
    c.translate(0, -76);
    const r = (i) => 0.3 * kipp * Math.sin(t * 9 + i); // alles auf der Scholle klappert mit
    const ding = (i, x, malen) => { c.save(); c.translate(x + fall * 60 * kipp, 0); c.rotate(r(i)); malen(); c.restore(); };
    ding(0, -720, () => flachhaus(c, 0, 110, 84, 46, '#dfe3ea', '#5f74a8'));
    ding(1, -590, () => flachhaus(c, 0, 96, 110, 40, '#f3dcb0', '#b9705c'));
    ding(2, -470, () => { flachhaus(c, 0, 130, 100, 50, '#fff6e4', '#5f6a9c'); form(c, kasten(40, -230, 50, 130), '#fff6e4', sh(40, 0, 80, 0, '#ffffff', 0.7), sh(92, 0, 60, 0, '#a99ac0', 0.6)); form(c, [[30, -228], [65, -330], [100, -228]], '#5f6a9c', sh(30, 0, 70, 0, '#cfd8f4', 0.8)); form(c, kreis(65, -196, 13), '#ffe08a'); });
    ding(3, -300, () => { flachhaus(c, 0, 250, 124, 0, '#d98a68', '#7a4a6c'); strich(c, [[125, -124], [125, -206]], '#5a5a8c', 7); form(c, [[128, -204], [186, -192 + 5 * Math.sin(t * 6)], [128, -168]], P.g2); });
    ding(4, -10, () => { flachhaus(c, 0, 150, 96, 0, '#7f9cd0', '#4a5a94'); for (let i = 0; i < 6; i++) form(c, [[i * 25, -66], [25 + i * 25, -66], [27 + i * 26, -44], [2 + i * 25, -44]], i % 2 ? '#fff6e4' : '#e08a5c'); });
    ding(5, 190, () => { strich(c, [[0, 0], [0, -150]], '#5a5a8c', 9); form(c, rund(-34, -178, 68, 32, 6), '#fffbe2'); halo(c, 0, -160, 90, P.g1, 0.6); strich(c, [[60, -118], [60, -50], [130, -50], [130, -118]], '#fff6e4', 7); strich(c, [[95, 0], [95, -50]], '#fff6e4', 7); });
    ding(6, 370, () => flachhaus(c, 0, 104, 90, 44, '#cfe0dc', '#7a6aa8'));
    ding(7, 494, () => flachhaus(c, 0, 116, 116, 44, '#e8bfa0', '#8a5a78'));
    ding(8, 640, () => flachhaus(c, 0, 100, 80, 44, '#fff0d4', '#a8685c'));
    for (const x of [-340, 170, 610]) form(c, (q) => blob(q, [[x - 24, 0, 1], [x - 34, -46], [x, -92], [x + 34, -46], [x + 24, 0, 1]]), '#5f8a70', sh(x + 30, -80, x - 10, -30, '#dfe49a', 0.7));
    c.restore();
    // Bröckchen fallen vom Rand, wenn sie kippt
    const s = wuerfel('brocken', 363, 40);
    for (let i = 0; i < 14; i++) { const v = (t * (0.5 + 0.3 * s[i]) + s[i + 14]) % 1; const seite = i % 2 ? 1 : -1; const x = bx + seite * (560 + 220 * s[i + 7]); form(c, kasten(x, 690 + 190 * v * v, 9 + 9 * s[i], 8 + 8 * s[i]), rgba('#7a4a58', Math.min(1, 8 * Math.abs(kipp)) * (1 - v ** 6))); }
  });
}
/** Ein Fenster der Stadt auf der Scholle, für den Übergang (Haus 7, zweites Fenster) */
export const beinfenster = (kipp) => { const [bx, by, , bh] = BEIN; const [x, y] = [494 + 14 + 44 + 11, -76 - 116 + 32]; return [bx + x * Math.cos(kipp) - y * Math.sin(kipp), by - bh / 2 + x * Math.sin(kipp) + y * Math.cos(kipp), 22, 28]; };

// ════ 5.16, 5.17 · Appalachen aus gefaltetem Papier ════
export const PAPIERFENSTER = [560, 700, 34, 40];
export const LETZTESFENSTER = [2560, 470, 640, 360];
const papierhimmel = () => memo('papierhimmel', () => plate(W + 500, 1000, (x, y) => clamp(0.06 + 0.7 * (y / 700) + 0.3 * Math.exp(-(((x - 700) / 600) ** 2 + ((y - 520) / 300) ** 2))), [[0, '#2f3a86'], [0.4, '#6a6ab4'], [0.72, '#dba0a8'], [1, '#ffe0b4']], { grain: 0.22, seed: 371 }));
/** Ein Kamm der Appalachen: lange, flache Rücken aus gefaltetem Papier, dicht hintereinander. Keine Gipfel, das sind keine Alpen */
const kamm = (n, y0, hoch, f, hell, dunkel) => art(`kamm ${n}`, 3700, 640, (c) => {
  const r = prng(373 + n);
  const pts = [];
  for (let x = -200 - 470 * n; x < 4000; x += 150 + 70 * r()) pts.push([x, 620 - hoch * ([0.6, 0.68, 0.77, 0.82, 0.84, 0.81, 0.74, 0.65][pts.length % 8] + 0.05 * (r() - 0.5))]);
  for (let i = 0; i < pts.length - 1; i++) {
    const [a, b] = [pts[i], pts[i + 1]];
    const steigt = b[1] < a[1]; // die linke Flanke liegt im Licht
    const fuss = [mix(a[0], b[0], 0.35), 660];
    form(c, [a, b, [b[0] + 50, 700], [a[0], 700]], steigt ? f : mixHex(f, dunkel, 0.45), sh(a[0], a[1], b[0], 640, steigt ? hell : f, steigt ? 0.75 : 0.45));
    form(c, [b, [b[0] + 4, 700], [fuss[0], 700], fuss], mixHex(f, dunkel, 0.75), sh(b[0], b[1], fuss[0], 660, f, 0.8)); // ein Ausläufer, nach vorn gefaltet
    strich(c, [a, b], rgba('#fff8ec', 0.55), 4);
    strich(c, [b, fuss], rgba('#fff8ec', 0.22), 3);
  }
}, 0.75);
const papierhaus = (c, x, y, b, h, an, f = '#8f7fc0') => {
  form(c, [[x, y], [x, y - h], [x + b, y - h], [x + b, y]], f, sh(x, y - h, x + b, y, '#d9c4e0', 0.6), sh(x + b, y, x + b * 0.4, y - h * 0.4, '#3f3a80', 0.6));
  form(c, [[x - 12, y - h], [x + b / 2, y - h - 46], [x + b + 12, y - h]], '#5a4f94', sh(x, y - h, x + b * 0.6, y - h - 40, '#b9a4d4', 0.7));
  strich(c, [[x + b / 2, y - h - 46], [x + b / 2, y - h]], 'rgba(255,248,236,.4)', 2.5);
  const [fx, fy] = [x + b / 2 - 17, y - h * 0.62];
  if (an > 0) halo(c, fx + 17, fy + 20, 110, P.g2, 0.75 * an);
  form(c, kasten(fx, fy, 34, 40), stufe('#3a3a7c', '#ffe9a6', an));
};
/** an(i) 0..1 = Fenster i brennt noch, faltet 0..1 = die Kämme stellen sich auf, wagen = Weg des Pickups 0..1, name 0..1 */
export function appalachen(ctx, t, cam, { an, faltet = 1, wagen = 0, name = 0 }) {
  layer(ctx, cam, 0.15, (c) => { c.drawImage(papierhimmel(), -250, -60); });
  const kaemme = [[0, 0.25, 40, 330, '#a9a0d0', '#e8d4e0', '#8684c4'], [1, 0.4, 110, 350, '#8a82c0', '#e0b8c4', '#6664ac'], [2, 0.58, 200, 330, '#6f68ac', '#d0a0b4', '#4c4a92'], [3, 0.8, 330, 280, '#584f94', '#b48aac', '#393879']];
  for (const [n, tiefe, y, hoch, f, h, d] of kaemme) {
    const u = s2(clamp(faltet * 1.6 - n * 0.2));
    layer(ctx, cam, tiefe, (c) => {
      c.save();
      c.translate(0, y + 640 + 30);
      c.scale(1, 0.05 + 0.95 * u);
      c.drawImage(kamm(n, y, hoch, f, h, d), -500, -640, 3700, 640);
      c.restore();
    });
    if (n === 1 && name > 0) layer(ctx, cam, 1, (c) => {
      c.save(); c.beginPath(); c.rect(200, 90, 1200, 128); c.clip();
      type(c, 'PETER HILLE', 270, 196 + 110 * (1 - name), { size: 112, color: '#fff8ea', sp: 2 });
      c.restore();
      type(c, 'COAL COUNTRY, APPALACHIA', 276, 252, { size: 38, font: 'sans', weight: 700, sp: 4, color: '#fff8ea', a: lin(0.6, 1, name) });
    });
  }
  layer(ctx, cam, 1, (c) => {
    form(c, [[-600, 1400], [-600, 760], [300, 740], [900, 764], [1700, 738], [2300, 760], [3600, 730], [3600, 1400]], '#4a4488', sh(600, 740, 700, 1060, '#c490ac', 0.7), sh(0, 1300, 0, 960, '#2a2a68', 0.7));
    for (const [i, x, y, b, h] of [[0, 160, 772, 110, 92], [1, 300, 764, 100, 80], [2, 505, 762, 112, 100], [3, 700, 776, 104, 84], [4, 940, 774, 108, 92], [5, 1190, 768, 100, 82], [6, 1400, 766, 116, 96], [7, 1640, 762, 104, 88], [8, 1850, 768, 110, 92]]) papierhaus(c, x, y, b, h, an(i));
    // Gleis und der leere Kohlezug
    form(c, kasten(-600, 862, 2700, 16), '#2c2a68');
    for (let x = -600; x < 2100; x += 44) form(c, kasten(x, 878, 22, 12), '#6a5a94');
    for (let i = 0; i < 6; i++) {
      const x = 330 + i * 262;
      form(c, [[x, 742], [x + 240, 742], [x + 206, 836], [x + 34, 836]], '#5f5aa0', sh(x, 742, x + 200, 830, '#c4a4c8', 0.7), sh(x + 240, 836, x + 120, 770, '#2c2a68', 0.7));
      form(c, [[x + 8, 742], [x + 232, 742], [x + 222, 764], [x + 18, 764]], '#24235c'); // leer
      for (const v of [0.25, 0.5, 0.75]) strich(c, [[x + 240 * v, 766], [mix(x + 34, x + 206, v), 834]], 'rgba(255,240,236,.35)', 4);
      for (const w of [54, 96, 146, 188]) { form(c, kreis(x + w, 850, 18), '#24235c'); form(c, kreis(x + w, 850, 7), '#8f84c0'); }
      form(c, kasten(x + 236, 826, 32, 7), '#24235c');
    }
    form(c, [[70, 836], [70, 690], [180, 690], [196, 736], [318, 736], [318, 836]], '#3f4c94', sh(70, 690, 220, 800, '#a9b4e8', 0.65), sh(318, 836, 200, 760, '#1f2258', 0.7));
    form(c, kasten(92, 708, 66, 46), '#2a2c68');
    for (const w of [104, 152, 232, 282]) { form(c, kreis(w, 848, 21), '#24235c'); form(c, kreis(w, 848, 8), '#8f84c0'); }
    // die Straße hinaus, darauf der Pickup mit Umzugskartons
    const bahn = resample([[-900, 1020], [1100, 1012], [1600, 1000], [2000, 960], [2300, 905], [2700, 880], [3400, 872]], 120);
    form(c, [...bahn.map(([x, y]) => [x, y - 30]), ...bahn.map(([x, y]) => [x, y + 40]).reverse()], '#7a6a9c', sh(1200, 900, 1700, 1080, '#e0b0b4', 0.7));
    strich(c, bahn.map(([x, y]) => [x, y + 4]), 'rgba(255,246,230,.6)', 6);
  });
  layer(ctx, cam, 1, (c) => { // das letzte Haus mit dem breiten Fenster
    const [x, y, w, h] = LETZTESFENSTER;
    const a = an(9);
    form(c, kasten(x - 460, y - 250, 1100, 700), '#6a5a9c', sh(x - 460, y - 200, x + 100, y + 200, '#d0a8c0', 0.7), sh(x + 600, y + 400, x, y, '#332f74', 0.6));
    form(c, [[x - 530, y - 240], [x - 380, y - 420], [x + 560, y - 420], [x + 710, y - 240]], '#4a4488', sh(x - 500, y - 420, x + 100, y - 260, '#a98ab8', 0.7));
    halo(c, x, y, 700, P.g2, 0.6 * a);
    form(c, kasten(x - w / 2 - 22, y - h / 2 - 22, w + 44, h + 44), '#fff4e0', sh(x + w / 2, y + h / 2, x, y, '#b49ac0', 0.6));
    form(c, kasten(x - w / 2, y - h / 2, w, h), stufe('#3a3a7c', '#ffe7a4', a), sh(x + w / 2, y + h / 2, x - w * 0.1, y - h * 0.2, stufe('#3a3a7c', '#f6b860', a), 0.6));
    form(c, kasten(x - w / 2 - 44, y + h / 2 + 22, w + 88, 22), '#c9b0cc');
  });
  if (wagen > 0) layer(ctx, cam, 1, (c) => {
    const x = mix(1000, 3300, wagen);
    const y = x < 1600 ? mix(1010, 1000, (x - 1100) / 500) : x < 2000 ? mix(1000, 960, (x - 1600) / 400) : x < 2300 ? mix(960, 905, (x - 2000) / 300) : mix(905, 876, clamp((x - 2300) / 700));
    c.save();
    c.translate(x, y + 2 + 2 * Math.sin(t * 17));
    c.rotate(-0.05);
    halo(c, 250, -40, 200, P.g1, 0.8, { flat: 0.5 });
    for (const [bx, by, bw, bh, f] of [[-190, -150, 84, 70, '#d9a878'], [-100, -146, 96, 66, '#c9946c'], [-170, -212, 78, 62, '#e4b888'], [-84, -206, 70, 60, '#d09c70'], [-140, -262, 70, 50, '#dcae80']]) { form(c, kasten(bx, by, bw, bh), f, sh(bx, by, bx + bw, by + bh, '#fff0cc', 0.6), sh(bx + bw, by + bh, bx + bw / 2, by + bh / 2, '#7a4a6c', 0.6)); form(c, kasten(bx + bw / 2 - 6, by, 12, bh), 'rgba(255,244,214,.6)'); }
    form(c, (q) => blob(q, [[-214, -84, 1], [20, -84, 1], [34, -146], [70, -156], [130, -150], [160, -92], [232, -80], [240, -26, 1], [-214, -26, 1]], { k: 0.5 }), '#4f6ab4', sh(-200, -90, 60, -20, '#b4c8f4', 0.6), sh(240, -20, 100, -60, '#23306c', 0.7));
    form(c, [[50, -138], [122, -138], [146, -92], [44, -92]], '#ffe0a0');
    for (const w of [-140, 160]) { form(c, kreis(w, -20, 34), '#1c1c4c'); form(c, kreis(w, -20, 14), '#b4acd0'); }
    form(c, kreis(236, -58, 9), '#fffbe2');
    c.restore();
  });
}

// ════ 5.19 · Main Street, Astra misst nicht die Erde ════
export const TAFEL = [690, 116, 480]; // leere Reklametafel auf dem Dach, 16:9: hier schließt sich der Clip
export const ZIEGELWAND = [1655, 520, 330, 440];
const mainhimmel = () => memo('mainhimmel', () => plate(W + 500, 1100, (x, y) => clamp(0.1 + 0.85 * (y / 760)), [[0, '#2f4fa0'], [0.45, '#7a8ccc'], [0.8, '#f4c4a8'], [1, '#ffe9bc']], { grain: 0.2, seed: 381 }));
/** stab 0..1 = der Zollstock ist so weit ausgeklappt, astra 0..1 = sie redet und zeigt die Straße entlang, name 0..1 */
export function mainstreet(ctx, t, cam, { stab = 0, astra = 1, name = 1 }) {
  layer(ctx, cam, 0.3, (c) => { c.drawImage(mainhimmel(), -250, -60); });
  layer(ctx, cam, 0.5, (c) => { // die Erde, klein und unbeachtet am Rand
    const [x, y, r] = [1370, 150, 84];
    halo(c, x, y, 220, '#a9d4ff', 0.6);
    form(c, kreis(x, y, r), '#3f7fc8', sh(x - r, y - r, x + 20, y + 20, '#bfe4ff', 0.8), sh(x + r, y + r, x, y, '#1f3a84', 0.8));
    c.save(); c.beginPath(); c.arc(x, y, r, 0, 7); c.clip();
    const d = ((t * 9) % 400) - 200;
    for (const [dx, dy, s] of [[-120, -20, 1], [40, 24, 0.8], [200, -14, 1.1], [-260, 20, 0.9]]) form(c, (q) => blob(q, [[-40, -10], [-10, -34], [30, -22], [36, 8], [6, 38], [-24, 20]].map(([a, b]) => [x + dx + d + a * s, y + dy + b * s])), '#8fae7c', sh(x - 60, y - 60, x + 40, y + 40, '#e4ecae', 0.6));
    c.restore();
  });
  layer(ctx, cam, 1, (c) => {
    // Reklametafel auf dem Dach
    const [tx, ty, tw] = TAFEL;
    const th = (tw * 9) / 16;
    for (const x of [tx + 60, tx + tw - 60]) strich(c, [[x, ty + th], [x + 14, 470]], '#4a4a8c', 12);
    form(c, kasten(tx - 14, ty - 14, tw + 28, th + 28), '#4a4a8c', sh(tx, ty, tx + tw, ty + th, '#a9b0e4', 0.5));
    form(c, kasten(tx, ty, tw, th), '#fff4dc', sh(tx + tw, ty + th, tx + tw * 0.3, ty, '#e8c4a8', 0.6));
    // Ladenzeile
    const laeden = [[-420, 330, 318, '#cfa0a0', '#8a5a78'], [-80, 300, 306, '#7f9cd0', '#4a5a94'], [230, 340, 322, '#e8c890', '#a8685c'], [580, 360, 330, '#d98a68', '#7a4a6c'], [950, 280, 380, '#a9c0c4', '#5f74a8'], [1240, 250, 346, '#e4c4d4', '#7a6aa8'], [1490, 330, 440, '#b9654c', '#7a3c4c'], [1830, 340, 372, '#f0d4a8', '#a8685c'], [2180, 330, 400, '#7f9cd0', '#4a5a94']];
    for (const [i, [x, b, h, f, d]] of laeden.entries()) {
      const y0 = 740;
      form(c, kasten(x, y0 - h, b, h), f, sh(x, y0 - h, x + b * 0.8, y0, '#fff0d0', 0.6), sh(x + b, y0, x + b * 0.4, y0 - h * 0.4, '#6a4a80', 0.45));
      form(c, kasten(x - 8, y0 - h - 18, b + 16, 30), d, sh(0, y0 - h - 18, 0, y0 - h + 14, '#ffe0c0', 0.6));
      if (i === 6) { // die blanke Ziegelwand, auf der gleich das Zitat steht
        for (let j = 0; j < 14; j++) for (let k = 0; k < 6; k++) strich(c, [[x + (j % 2 ? 0 : 28) + k * 56, y0 - h + 18 + j * 30], [x + (j % 2 ? 0 : 28) + k * 56, y0 - h + 46 + j * 30]], 'rgba(90,36,60,.35)', 3);
        for (let j = 0; j < 14; j++) strich(c, [[x, y0 - h + 18 + j * 30], [x + b, y0 - h + 18 + j * 30]], 'rgba(90,36,60,.35)', 3);
        continue;
      }
      for (let k = 0; k < 3; k++) if (h > 320) form(c, kasten(x + b * 0.12 + k * b * 0.29, y0 - h + 46, b * 0.17, 74), '#4f74b8', sh(x, y0 - h, x + b, y0 - h + 120, '#dff0ff', 0.7));
      form(c, kasten(x + 24, y0 - 168, b - 128, 142), '#3f5c9c', sh(x, y0 - 170, x + b, y0 - 30, '#ffe4a8', 0.75));
      form(c, kasten(x + b - 84, y0 - 172, 60, 172), d);
      for (let k = 0; k < 6; k++) form(c, [[x + 10 + (k * (b - 20)) / 6, y0 - 220], [x + 10 + ((k + 1) * (b - 20)) / 6, y0 - 220], [x + 4 + ((k + 1) * (b - 8)) / 6, y0 - 176], [x + 4 + (k * (b - 8)) / 6, y0 - 176]], k % 2 ? '#fff6e4' : d);
    }
    form(c, kasten(-600, 738, 3400, 34), '#e8d4cc', sh(0, 738, 0, 772, '#fff8ec', 0.7));
    form(c, kasten(-600, 770, 3400, 700), '#6f6298', sh(400, 770, 700, 1080, '#d9a8a8', 0.7), sh(0, 1200, 0, 960, '#3a3474', 0.7));
    // der Zollstock: Glied um Glied klappt er die Straße entlang
    const n = 7;
    const lang = 196;
    let [x, y] = [540, 850];
    for (let i = 0; i < n; i++) {
      const u = clamp(stab * n - i);
      if (u <= 0) break;
      const a = mix(-Math.PI * 0.98, 0, u < 1 ? bk2(u) : 1);
      c.save();
      c.translate(x, y);
      c.rotate(a);
      form(c, rund(-8, -21, lang + 16, 50, 8), 'rgba(40,30,90,.35)');
      form(c, rund(-8, -27, lang + 16, 50, 8), i % 2 ? '#ffe08a' : '#fff4dc', sh(0, -27, 40, 20, '#ffffff', 0.7), sh(0, 26, 0, -4, '#c98f50', 0.5));
      for (let k = 1; k < 10; k++) strich(c, [[(k * lang) / 10, -26], [(k * lang) / 10, k === 5 ? 2 : -10]], '#4a3a6c', 4);
      form(c, kreis(0, -2, 9), '#8f7a94');
      c.restore();
      x += lang * Math.cos(a);
      y += lang * Math.sin(a);
    }
    // Leute auf dem Gehweg
    for (const [i, x0, v, look, hair] of [[0, 380, 62, LOOK.indigo, 'short'], [1, 1330, -54, LOOK.slate, 'bun'], [2, 1960, -70, LOOK.plum, 'curl']]) { const px = x0 + v * (t % 40) - v * 20; personS(c, px, 768, 176, { t, look, hair, ph: (Math.abs(v) * (t % 40)) / (0.6 * 176), amp: 1, flip: v < 0, l: 0.9, r: 0.5 }); }
  });
  // Astra steht am Anfang der Straße und zeigt sie entlang
  layer(ctx, cam, 1.04, (c) => {
    const [x, y, h] = [410, 902, 590];
    kiSchatten(c, x, y, h, -0.3, 0.4, '#2a2460');
    ki(c, 'astra', x, y, h, { t, talk: 0.8 * astra * (1 - 0.5 * stab), turn: 0.25 + 0.4 * astra, nod: -0.3 * astra, arms: 'hold', raise: 0.02 + 0.3 * astra, l: 0.4, r: 1 });
    kiSchild(c, 'astra', x, y, h, name, 38);
  });
}
const bk2 = (u) => { const v = u - 1; return 1 + 2.2 * v ** 3 + 1.2 * v ** 2; };

// ════ 5.20 · das Zitat an der Wand ════
export const LATERNE = [960, 300, 60]; // Naht nach Station F: rundes Licht, Grund #14183f
const abendwand = () => memo('abendwand', () => plate(W + 400, 700, (x, y) => clamp(0.08 + 0.9 * (y / 520) ** 1.3), [[0, '#23296c'], [0.4, '#5a5298'], [0.75, '#c98a98'], [1, '#ffcf9c']], { grain: 0.22, seed: 391 }));
const ziegel = () => art('zitatwand', W + 400, 800, (c) => {
  form(c, kasten(0, 0, W + 400, 800), '#8f4f58', sh(1160, 0, 1160, 620, '#d98a70', 0.75), sh(0, 700, 700, 300, '#4a2c5c', 0.7), sh(2320, 700, 1700, 300, '#4a2c5c', 0.7));
  const r = prng(393);
  for (let j = 0; j < 24; j++) for (let i = -1; i < 27; i++) { const v = r(); if (v > 0.55) form(c, rund(i * 90 + (j % 2) * 45 + 3, j * 34 + 3, 84, 28, 3), rgba(v > 0.8 ? '#f0a888' : '#5a2f54', 0.16)); }
  for (let j = 0; j < 24; j++) { strich(c, [[0, j * 34], [W + 400, j * 34]], 'rgba(62,28,66,.38)', 4); for (let i = 0; i < 27; i++) strich(c, [[i * 90 + (j % 2) * 45, j * 34], [i * 90 + (j % 2) * 45, j * 34 + 34]], 'rgba(62,28,66,.38)', 4); }
  form(c, kasten(0, -4, W + 400, 26), '#c98f86', sh(0, 0, 0, 24, '#ffdcb8', 0.7));
}, 0.8);
/** still = Sekunden, seit der Schornstein aus ist: was schon draußen ist, löst sich und zieht ab, laternen 0..1 = sie leuchten auf, dunkel 0..1 = alles bis auf die mittlere Laterne wird Nacht, text(c) malt das Zitat auf die Wand */
export function zitatwand(ctx, t, cam, { still = 0, laternen = 0.6, dunkel = 0, text, astra = 1 }) {
  layer(ctx, cam, 0.3, (c) => c.drawImage(abendwand(), -200, -80));
  layer(ctx, cam, 0.6, (c) => {
    const s = wuerfel('zitatrauch', 397, 30);
    for (let i = 0; i < 13; i++) { const v = (i / 13 + t * 0.075) % 1; const alter = v / 0.075; const lebt = still <= 0 ? 1 : clamp((alter - still) * 2.5) * (1 - s2(lin(0.5, 2.1, still))); const hoch = 70 * still * still; if (lebt <= 0) continue; form(c, oval(1640 + 200 * v + 16 * Math.sin(t + i) + 0.5 * hoch, 108 - 200 * v - hoch, 44 + 130 * v, 34 + 84 * v), rgba('#8a7aac', 0.7 * (1 - v) * lebt * (0.8 + 0.2 * s[i])), sh(1560, 180, 1680 + 200 * v, 40 - 200 * v, '#f4c0a8', 0.6)); }
    form(c, [[1594, 118], [1678, 118], [1700, 520], [1572, 520]], '#5a4a8c', sh(1594, 0, 1660, 0, '#f0a890', 0.75));
    for (const y of [140, 214]) form(c, kasten(1590, y, 92, 32), '#f3e4dc', sh(1690, 0, 1620, 0, '#8a7aa8', 0.8));
    form(c, (q) => blob(q, [[1760, 520, 1], [1800, 360], [1790, 230, 1], [1940, 230, 1], [1930, 360], [1980, 520, 1]]), '#4f4486', sh(1760, 0, 1880, 0, '#d99a94', 0.6));
    for (const [i, x, b, h] of [[0, -40, 150, 150], [1, 130, 120, 190], [2, 270, 170, 140], [3, 470, 130, 176], [4, 620, 160, 130], [5, 1120, 150, 150], [6, 1300, 130, 180]]) { form(c, kasten(x, 440 - h, b, 200), '#4a4080', sh(x, 0, x + b, 0, '#c98a94', 0.55)); form(c, [[x - 12, 440 - h], [x + b / 2, 392 - h], [x + b + 12, 440 - h]], '#383270'); for (let k = 0; k < 2; k++) form(c, kasten(x + 26 + k * 54, 466 - h, 26, 34), stufe('#6a5a9c', '#ffe08a', laternen)); if (i === 4) form(c, [[x + 100, 392 - h], [x + 122, 300 - h], [x + 144, 392 - h]], '#383270'); }
  });
  layer(ctx, cam, 0.9, (c) => {
    c.drawImage(ziegel(), -200, 402, W + 400, 800);
    halo(c, 960, 420, 900, P.g3, 0.35 * laternen);
    if (text) text(c);
    if (astra > 0) { // sie steht vor der Wand, angeschnitten, und sagt den Satz
      const x = 214 - 620 * (1 - astra); // zum Schluss geht sie links aus dem Bild
      ki(c, 'astra', x, 1216, 760, { t, talk: astra, turn: 0.45, nod: 0.3, arms: 'hold', raise: 0.42 + 0.06 * Math.sin(t * 1.9), l: 0.3, r: 1, on: 1 });
      kiSchild(c, 'astra', x, 1216, 760, 1, 34);
    }
  });
  if (dunkel > 0) flaeche(ctx, '#14183f', dunkel);
  // Laternen an einem Seil quer über die Straße, die mittlere steht genau auf der Naht
  const [lx, ly, lr] = LATERNE;
  const seil = (x) => ly - 118 + 70 * (1 - ((x - 960) / 1050) ** 2);
  ctx.save();
  ctx.globalAlpha *= 1 - dunkel;
  strich(ctx, Array.from({ length: 30 }, (_, i) => { const x = -90 + i * 73; return [x, seil(x) - 24]; }), '#2a2660', 7);
  ctx.restore();
  for (const dx of [-640, -320, 320, 640, 0]) {
    const x = lx + dx;
    const y = seil(x) + 48;
    const a = dx ? 1 - dunkel : 1;
    if (a <= 0) continue;
    ctx.save();
    ctx.globalAlpha *= a;
    halo(ctx, x, y, lr * 4.2, P.g2, 0.85 * laternen * (dx ? 1 : 1 - 0.35 * dunkel));
    ctx.save();
    ctx.globalAlpha *= 1 - dunkel;
    strich(ctx, [[x, seil(x) - 24], [x, y - lr]], '#2a2660', 7);
    form(ctx, rund(x - 24, y - lr - 16, 48, 24, 8), '#2a2660');
    ctx.restore();
    form(ctx, kreis(x, y, lr), stufe('#a892b8', '#ffe9a6', laternen), sh(x - lr, y - lr, x + lr * 0.4, y + lr * 0.4, stufe('#d9c8dc', '#fffdf0', laternen), 0.9), sh(x + lr, y + lr, x, y, stufe('#6a5a94', P.g2, laternen), 0.7));
    ctx.restore();
  }
}
