// Station 5, Das Nein: die Dinge, die nur hier vorkommen (Szenen: scenes/s5.mjs). Alles reine Funktionen, Größen in Bildschirmpunkten.
import {
  art, blob, circlePts, clamp, form, H, halo, limb, lin, memo, mix, mixHex, orb, P, plate, prng, resample, rgba, s2, scaled, sh, soft, spline, type, W, words,
} from '../../../../bausatz/index.mjs';
import { aiLogo } from '../../../../bausatz/ai-figures.mjs';
import { ki, strich, tuch } from './f131_teile.mjs';
import { drin, fall, foto } from './s2_teile.mjs';
import { passend } from './s1_teile.mjs';

// ── Farbwelt: Schwarzviolett, dazu ein schmales Gold ──
export const V = { tief: '#0a0614', nacht: '#150c26', dunkel: '#26163f', grund: '#40286a', hell: '#6f4e9e', licht: '#b99ad8' };
export const TU = { licht: '#ffe79b', hell: '#ffd05a', grund: '#f0ab2b', dunkel: '#c27a1d', tief: '#7d4413' }; // das goldene Tuch
export const GO = { licht: '#fff3c2', hell: '#ffd468', grund: '#dd9c34', dunkel: '#8f5218', tief: '#47240f' }; // goldenes Geschirr, Messing
export const HO = { tief: '#1a0f24', dunkel: '#3a2438', grund: '#6b4a56', hell: '#b48a70', licht: '#f5cf96' }; // Türholz bei Nacht
export const rect = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
export const box = (ctx, x, y, w, h, colour) => { ctx.fillStyle = colour; ctx.fillRect(x, y, w, h); };
export const flaeche = (ctx, key, x, y, w, h, wert, stops, options) => ctx.drawImage(memo(`s5 flaeche ${key}`, () => plate(w, h, (px, py) => wert(px + x, py + y), stops, { grain: 0.3, ...options })), x, y);
export const NACHTWAND = [[0, V.tief], [0.3, V.nacht], [0.55, V.dunkel], [0.78, V.grund], [1, '#8a5f86']];
export const WARMWAND = [[0, V.tief], [0.28, V.nacht], [0.5, '#3a2149'], [0.72, '#7c4a55'], [0.88, '#c98a55'], [1, '#f6cc84']];

// ── Verwandlungen ──
/** Beide Bilder liegen so, dass das Rechteck RA in A und RB in B immer dieselbe Stelle R des Bildschirms füllen: A wird zu B, ohne dass etwas doppelt steht */
export function gleich(ctx, u, A, B, RA, RB, { e = u, innen = [0.2, 0.6], aussen = [0.35, 0.85], pfad = null } = {}) {
  const R = RA.map((v, i) => (i < 2 ? mix(v, RB[i], e) : Math.exp(mix(Math.log(v), Math.log(RB[i]), e))));
  const auf = (picture, Q, a) => {
    if (a <= 0.004) return;
    const [kx, ky] = [R[2] / Q[2], R[3] / Q[3]];
    ctx.save(); ctx.globalAlpha *= clamp(a); ctx.imageSmoothingQuality = 'medium';
    ctx.drawImage(picture, R[0] - Q[0] * kx, R[1] - Q[1] * ky, W * kx, H * ky);
    ctx.restore();
  };
  auf(A, RA, 1);
  auf(B, RB, s2(lin(...aussen, u)));
  const drinnen = s2(lin(...innen, u));
  if (drinnen > 0) drin(ctx, pfad ? pfad(R) : rect(...R), () => auf(B, RB, drinnen));
  return R;
}
/** Ein Stück Goldstoff mit freiem Umriss. falten = Linien in u, v (0..1 im umgebenden Rechteck). So wird aus der Fahne der Umhang und der Läufer, ohne dass sich das Material ändert */
const FALTEN = [[[0.16, 0.02], [0.2, 0.5], [0.13, 0.98]], [[0.38, 0.05], [0.35, 0.45], [0.41, 0.97]], [[0.6, 0.0], [0.65, 0.55], [0.6, 1]], [[0.82, 0.04], [0.78, 0.5], [0.86, 0.98]]];
export function lappen(ctx, outline, { falten = FALTEN, licht = [-1, -1], t = 0, a = 1 } = {}) {
  const xs = outline.map((p) => p[0]); const ys = outline.map((p) => p[1]);
  const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  const [w, h] = [x1 - x0, y1 - y0];
  const at = ([u, v], i = 0) => [x0 + w * (u + 0.01 * Math.sin(t * 1.3 + i + v * 4)), y0 + h * v];
  const [lx, ly] = licht;
  ctx.save(); ctx.globalAlpha *= a;
  form(ctx, outline, TU.grund, sh(x0 + w * (0.5 + 0.55 * lx), y0 + h * (0.5 + 0.55 * ly), x0 + w * 0.55, y0 + h * 0.55, TU.hell, 0.9), sh(x0 + w * (0.5 - 0.55 * lx), y0 + h * (0.5 - 0.55 * ly), x0 + w * 0.5, y0 + h * 0.45, TU.dunkel, 0.85));
  const dick = Math.min(w, h) * 0.07;
  drin(ctx, outline, (c) => falten.forEach((line, i) => {
    const mid = spline(line.map((p) => at(p, i)), 14);
    const seite = (d) => mid.map(([x, y], k) => { const s = Math.sin((k / 14) * Math.PI) ** 0.7; const [ax, ay] = mid[Math.max(0, k - 1)]; const [bx, by] = mid[Math.min(14, k + 1)]; const l = Math.hypot(bx - ax, by - ay) || 1; return [x - ((by - ay) / l) * d * s, y + ((bx - ax) / l) * d * s]; });
    const [l, r, g] = [seite(0), seite(-dick), seite(dick * 0.28)];
    form(c, [...l, ...r.toReversed()], TU.dunkel, sh(...r[7], ...l[7], TU.grund, 0.85));
    form(c, [...g, ...l.toReversed()], rgba(TU.licht, 0.75));
  }));
  ctx.restore();
}
export const verwandelt = (von, nach, u, n = 120) => { const a = resample(von, n); const b = passend(a, resample(nach, n)); return a.map(([x, y], i) => [mix(x, b[i][0], u), mix(y, b[i][1], u)]); };

// ── Schrift ──
/** Die gesprochenen Wörter, geschrieben wie im Zitat */
export const gesagt = (T, von, bis, nach) => T.GW(von, bis, nach).map(({ w, s, e }) => ({ w, t: s, e }));
/** Ein Zitat in Zeilen: teile = Wörter je Zeile */
export function zitat(ctx, t, list, teile, x, y, size, zeile, style = {}) {
  let n = 0;
  teile.forEach((count, i) => { words(ctx, t, list.slice(n, n + count), x, y + i * zeile, { size, color: P.cream, ...style }); n += count; });
}
/** Wer spricht: kleine Scheibe und Name */
export function wer(ctx, name, x, y, r, t, { a = 1, schrift = 32 } = {}) {
  if (a <= 0) return;
  ctx.save(); ctx.globalAlpha *= a;
  ki(ctx, name, x, y, r, { t, name: 'rechts', schrift });
  ctx.restore();
}

// ── Holz ──
/** Türblatt ganz nah: licht = [x, y, r, flach], fugen = x der Bretter. Einmal gemalt */
export function holz(ctx, key, x, y, w, h, licht, fugen, { stark = 0.62, stops = [[0, '#110a1c'], [0.3, HO.tief], [0.52, HO.dunkel], [0.74, HO.grund], [0.9, HO.hell], [1, HO.licht]], aeste = 3, seed = 5, boden = 0.24, quer = false } = {}) {
  ctx.drawImage(art(`s5 holz ${key}`, w, h, (c) => {
    c.translate(-x, -y);
    const [lx, ly, r, flach = 1] = licht;
    flaeche(c, `holz ${key}`, x, y, w, h, (px, py) => { const [a, b] = quer ? [py, px] : [px, py]; return boden + stark * fall(px, py, lx, ly, r, flach) + 0.045 * Math.sin(a * 0.1 + 2.2 * Math.sin(b * 0.0032 + a * 0.004)) + 0.03 * Math.sin(a * 0.29 + 1.6 * Math.sin(b * 0.006)); }, stops);
    const random = prng(seed);
    for (let i = 0; i < (w * h) / 16000; i++) {
      const [px, py, l] = [x + w * random(), y + h * random(), 90 + 320 * random()];
      strich(c, Array.from({ length: 6 }, (_, j) => (quer ? [px + (l * j) / 5, py + 5 * Math.sin(j + i)] : [px + 5 * Math.sin(j + i), py + (l * j) / 5])), `rgba(16,8,26,${0.16 + 0.2 * random()})`, 1.4 + 3 * random());
    }
    for (let i = 0; i < aeste; i++) { const [px, py, q] = [x + w * (0.12 + 0.76 * random()), y + h * (0.1 + 0.8 * random()), 14 + 12 * random()]; for (let j = 5; j > 0; j--) form(c, (g) => g.ellipse(px, py, q * j * (quer ? 0.8 : 0.36), q * j * (quer ? 0.36 : 0.8), 0.05, 0, 7), j % 2 ? 'rgba(18,9,28,.5)' : 'rgba(150,108,96,.22)'); }
    for (const f of fugen) form(c, quer ? rect(x, f - 5, w, 10) : rect(f - 7, y, 14, h), '#0a0614', quer ? sh(0, f + 8, 0, f, HO.grund, 0.5) : sh(f + (lx > f ? 9 : -9), 0, f, 0, HO.hell, 0.45));
  }, 1), x, y);
}

// ── 5.05 bis 5.07: die Tafel ──
/** Goldene Haube auf ihrem Teller: x = Mitte, y = Tellerrand, w = Breite. auf 0..1 = die Haube ist nach oben weg. nur 'teller' | 'haube' */
export function haube(ctx, x, y, w, { auf = 0, nur = null, kipp = 0 } = {}) {
  scaled(ctx, x, y, w / 1000, (c) => {
    if (nur !== 'haube') {
      form(c, (q) => q.ellipse(20, 74, 560, 62, 0, 0, 7), 'rgba(6,3,14,.6)');
      form(c, (q) => q.ellipse(0, 22, 540, 84, 0, 0, 7), GO.dunkel, sh(-500, 0, 300, 60, GO.grund, 0.9), sh(560, 60, 260, 20, GO.tief, 0.8));
      form(c, (q) => q.ellipse(0, 0, 540, 82, 0, 0, 7), GO.grund, sh(-520, -40, 120, 20, GO.licht, 0.9), sh(540, 60, 80, 0, GO.dunkel, 0.85));
      form(c, (q) => q.ellipse(0, 2, 446, 60, 0, 0, 7), GO.dunkel, sh(420, 40, -200, -10, GO.hell, 0.75), sh(-460, -30, -60, 0, GO.tief, 0.6));
    }
    if (nur === 'teller' || auf >= 1) return;
    c.translate(0, -1500 * auf); c.rotate(kipp);
    const dom = [[-450, 0, 1], [-440, -150], [-330, -350], [-130, -450], [130, -450], [330, -350], [440, -150], [450, 0, 1]];
    form(c, (q) => { blob(q, dom); q.ellipse(0, 0, 450, 62, 0, 0, Math.PI); }, GO.grund, sh(-460, -380, 60, -120, GO.hell, 0.95), orb(-190, -290, 190, GO.licht, 0.95), sh(470, -80, 120, -190, GO.dunkel, 0.95), sh(470, 60, 290, -30, GO.tief, 0.8));
    form(c, (q) => blob(q, [[-372, -70], [-350, -210], [-270, -310], [-300, -200], [-336, -70]]), rgba('#fffbe8', 0.6));
    form(c, (q) => { q.ellipse(0, 0, 456, 64, 0, 0, Math.PI); q.ellipse(0, -26, 456, 64, 0, Math.PI, 0, true); }, GO.hell, sh(460, 0, 0, 0, GO.dunkel, 0.85));
    form(c, rect(-24, -500, 48, 60), GO.dunkel, sh(-30, 0, 14, 0, GO.hell, 0.8));
    form(c, (q) => q.arc(0, -528, 52, 0, 7), GO.grund, sh(-50, -580, 10, -520, GO.licht, 0.95), sh(50, -480, 0, -530, GO.dunkel, 0.9));
  });
}
/** Eine Kamera, geöffnet wie eine Auster: zwei blaue Schalen, darin das Cyan-Auge als Perle. x, y = Mitte, w = Breite */
export function auster(ctx, x, y, w, winkel = 0, licht = 1) {
  scaled(ctx, x, y, w / 1000, (c) => {
    const rippen = (q, dy, hoch, colour) => { for (let i = -3; i <= 3; i++) strich(q, spline([[i * 40, dy], [i * 105, dy - hoch * 0.5], [i * 128, dy - hoch * 0.92]], 10), colour, 13); };
    form(c, (q) => blob(q, [[-430, 40], [-480, -260], [-300, -560], [0, -640], [300, -560], [480, -260], [430, 40]]), '#2f62c4', sh(-420, -600, 120, -200, '#8db9ff', 0.9), sh(460, 0, 60, -220, '#142c74', 0.9)); // obere Schale von innen
    form(c, (q) => blob(q, [[-370, 10], [-410, -240], [-250, -490], [0, -560], [250, -490], [410, -240], [370, 10]]), '#0d2a66', sh(0, 40, 0, -420, '#1c7fa6', 0.9 * licht), orb(0, -80, 420, P.c2, 0.55 * licht));
    rippen(c, -20, 480, 'rgba(143,230,255,.16)');
    form(c, (q) => blob(q, [[-500, -40], [-440, 150], [-220, 270], [0, 300], [220, 270], [440, 150], [500, -40], [260, 40], [0, 66], [-260, 40]]), '#2f62c4', sh(-500, -40, 60, 160, '#8db9ff', 0.85), sh(500, 260, 60, 80, '#142c74', 0.95)); // untere Schale
    form(c, (q) => q.ellipse(0, -10, 470, 84, 0, 0, 7), '#0c2458', sh(0, -90, 0, 60, '#2aa3c8', 0.8 * licht));
    halo(c, 0, -90, 420, P.c2, 0.75 * licht);
    for (const [r, colour] of [[186, '#123a78'], [160, P.c2], [112, '#0b4a66'], [70, P.c1], [38, P.c0]]) form(c, (q) => q.arc(0, -96, r, 0, 7), colour, r === 160 && sh(120, 40, -60, -140, '#0f7f9f', 0.8));
    form(c, (q) => q.arc(-62, -164, 26, 0, 7), 'rgba(255,255,255,.85)');
  }, winkel);
}
export function telefon(ctx, x, y, h, winkel, an, bild = 0) {
  scaled(ctx, x, y, h / 1000, (c) => {
    form(c, (q) => q.roundRect(-236, -484, 500, 1000, 76), 'rgba(5,3,14,.55)');
    form(c, (q) => q.roundRect(-250, -500, 500, 1000, 76), '#241a44', sh(-260, -400, 60, 0, '#8d78c4', 0.9), sh(260, 500, 40, 100, '#0c0820', 0.8));
    const hell = mixHex('#122048', ['#9deaff', '#ffdf9a', '#c9b8ff'][bild % 3], Math.round(an * 8) / 8);
    form(c, (q) => q.roundRect(-218, -466, 436, 932, 52), hell, sh(240, 500, -100, -160, mixHex('#0c1434', ['#1f8db4', '#d98a3e', '#5b43a8'][bild % 3], Math.round(an * 8) / 8), 0.85));
    if (an > 0.4) { c.globalAlpha *= an; const tinte = 'rgba(12,10,40,.55)'; if (bild % 3 === 0) { for (let i = 0; i < 4; i++) form(c, (q) => q.roundRect(i % 2 ? -60 : -170, -340 + i * 150, 230, 96, 40), i % 2 ? '#fff7dc' : tinte); } else if (bild % 3 === 1) { form(c, (q) => q.arc(0, -120, 110, 0, 7), tinte); form(c, rect(-150, 60, 300, 30), tinte); form(c, rect(-110, 130, 220, 24), tinte); } else { strich(c, spline([[-160, 220], [-60, 20], [40, 60], [150, -260]], 14), tinte, 26); form(c, (q) => q.arc(150, -260, 44, 0, 7), P.g1); } }
  }, winkel);
}
/** Ein Mikrofon, das wie eine Fledermaus von der Decke hängt: x, y = Haken an der Decke, h = Länge. wach 0..1 */
export function fledermikro(ctx, x, y, h, { wach = 1, pendel = 0 } = {}) {
  scaled(ctx, x, y, h / 1000, (c) => {
    strich(c, [[0, -10], [0, 330]], '#0b0716', 34);
    for (const way of [-1, 1]) form(c, (q) => blob(q, [[way * 30, 300, 1], [way * 190, 340], [way * 236, 560], [way * 150, 800, 1], [way * 128, 690], [way * 84, 720, 1], [way * 70, 560]]), '#2b1b4c', sh(way * 240, 420, way * 60, 560, '#7d63b4', 0.8)); // gefaltete Flügel
    form(c, (q) => q.roundRect(-84, 300, 168, 330, 40), '#1c1236', sh(-90, 0, 40, 0, '#9a86cc', 0.8));
    form(c, (q) => q.roundRect(-112, 590, 224, 330, 112), '#4d4478', sh(-120, 640, 60, 760, '#e2d8ff', 0.9), sh(120, 900, 0, 760, '#1c1236', 0.9));
    for (let i = 0; i < 4; i++) strich(c, [[-98, 670 + i * 58], [98, 670 + i * 58]], 'rgba(18,10,40,.5)', 12);
    if (wach > 0) { halo(c, 0, 545, 330, P.c1, 0.95 * wach); form(c, (q) => q.arc(0, 545, 36, 0, 7), P.c0); }
  }, pendel);
}
/** Das winzige Haus, 1000 breit, Boden bei 0. front 0..1 = die beiden Fronthälften sind zu, dach 0..1 = das Dach liegt auf, tuer 0..1 = Oberlicht über der Tür, mikros 0..1 (sechs Zimmer), pendel(i) */
export function puppenhaus(ctx, x, y, w, { front = 0, dach = 0, tuer = 0, mikros = 1, pendel = () => 0, blau = 0 } = {}) {
  const k = w / 1000;
  const dichte = w > 700 ? 1 : 0.7;
  const innen = art(`s5 haus innen ${dichte}`, 1100, 900, (c) => {
    c.translate(50, 860);
    form(c, rect(-20, -800, 1040, 806), '#1d1233', sh(-30, 0, 200, 0, '#8465a8', 0.8));
    const zimmer = ['#8a5a4a', '#5a4580', '#7b5a3c', '#4a5080', '#82506a', '#6a5238'];
    for (let i = 0; i < 6; i++) {
      const [rx, ry] = [24 + (i % 3) * 324, i < 3 ? -776 : -386];
      form(c, rect(rx, ry, 304, 370), zimmer[i], sh(rx + 150, ry - 20, rx + 150, ry + 280, '#ffd894', 0.55), sh(rx - 10, ry + 380, rx + 120, ry + 200, '#1c1030', 0.8), sh(rx + 320, ry, rx + 200, ry + 60, '#1c1030', 0.6));
      form(c, [[rx, ry + 370], [rx + 304, ry + 370], [rx + 262, ry + 318], [rx + 42, ry + 318]], '#2c1a2e', sh(rx + 150, ry + 300, rx + 150, ry + 380, '#c98f58', 0.6));
      const s = '#1d1030'; const f = ry + 350; const g = [rx + 30, rx + 200];
      if (i === 0) { form(c, (q) => q.roundRect(g[0], f - 62, 196, 62, 10), s); form(c, (q) => q.roundRect(g[0], f - 106, 26, 106, 8), s); form(c, (q) => q.roundRect(g[0] + 22, f - 84, 62, 32, 14), '#e8d8c0'); }
      if (i === 1) { form(c, (q) => q.roundRect(g[0] + 8, f - 116, 110, 116, 22), s); form(c, (q) => q.roundRect(g[0] - 6, f - 62, 140, 62, 18), '#2c1a48'); form(c, [[g[1] + 10, f - 150], [g[1] + 66, f - 150], [g[1] + 50, f - 196], [g[1] + 26, f - 196]], '#f0c878'); strich(c, [[g[1] + 38, f - 150], [g[1] + 38, f]], s, 8); }
      if (i === 2) { form(c, rect(g[0], f - 190, 100, 190), s); for (let j = 0; j < 3; j++) for (let m = 0; m < 5; m++) form(c, rect(g[0] + 10 + m * 17, f - 180 + j * 60, 12, 42), ['#c98f58', '#7d63b4', '#e8d8c0'][(m + j) % 3]); }
      if (i === 3) { form(c, (q) => q.roundRect(g[0], f - 70, 210, 70, 34), '#e8dfe6', sh(g[0], f, g[0] + 160, f - 60, '#7f6f9c', 0.8)); strich(c, [[g[1] + 6, f - 70], [g[1] + 6, f - 120], [g[1] - 26, f - 120]], '#d9a94e', 9); }
      if (i === 4) { form(c, rect(g[0], f - 92, 240, 14), s); for (const q of [12, 214]) form(c, rect(g[0] + q, f - 84, 12, 84), s); form(c, (q) => q.ellipse(g[0] + 120, f - 104, 36, 16, 0, 0, 7), '#c98f58'); }
      if (i === 5) { form(c, (q) => q.roundRect(g[0], f - 54, 130, 54, 8), s); strich(c, spline([[g[1] + 30, f], [g[1] + 26, f - 60], [g[1] + 40, f - 130]], 8), '#3f7a58', 9); for (const [a, b] of [[-26, -110], [34, -140], [6, -170], [54, -96]]) form(c, (q) => q.ellipse(g[1] + 34 + a * 0.6, f + b * 0.9, 24, 13, a, 0, 7), '#4f8f66'); }
    }
  }, dichte);
  ctx.drawImage(innen, x - 550 * k, y - 860 * k, 1100 * k, 900 * k);
  if (front < 0.98) for (let i = 0; i < 6; i++) {
    const an = clamp(mikros * 6 - i);
    if (an > 0) fledermikro(ctx, x + (24 + (i % 3) * 324 + 152 - 500) * k, y - ((i < 3 ? 776 : 386) + 2) * k, 230 * k * (0.4 + 0.6 * s2(an)), { wach: an, pendel: pendel(i) });
  }
  if (front > 0.01) {
    const vorn = art(`s5 haus front ${dichte}`, 1100, 900, (c) => {
      c.translate(50, 860);
      form(c, rect(-24, -806, 1048, 812), '#54417e', sh(1060, -700, 300, -400, '#8fd4ea', 0.6), sh(-40, 0, 460, -300, '#241640', 0.9));
      for (let py = -780; py < 0; py += 39) box(c, -24, py, 1048, 4, 'rgba(18,9,34,.42)');
      for (const [px, py, ph] of [[70, -720, 230], [386, -720, 230], [702, -720, 230], [90, -330, 220], [700, -330, 220]]) {
        form(c, rect(px - 18, py - 18, 264, ph + 36), '#8b76b8', sh(px + 260, 0, px, 0, '#d9f2ff', 0.6), sh(px - 20, py + ph, px + 90, py + ph - 90, '#33224f', 0.8));
        form(c, rect(px, py, 228, ph), '#120a28', sh(px + 240, py, px + 60, py + ph * 0.8, '#2d5f86', 0.8));
        box(c, px + 108, py, 12, ph, '#8b76b8'); box(c, px, py + ph * 0.46, 228, 11, '#8b76b8');
      }
    }, dichte);
    for (const way of [-1, 1]) { // zwei Flügel klappen zu
      const b = 550 * k * Math.sin((front * Math.PI) / 2);
      ctx.drawImage(vorn, way < 0 ? 0 : 550 * dichte, 0, 550 * dichte, 900 * dichte, way < 0 ? x - 550 * k : x + 550 * k - b, y - 860 * k, b, 900 * k);
    }
    if (front > 0.96) {
      ctx.save(); ctx.globalAlpha *= lin(0.96, 1, front);
      tuerKlein(ctx, x, y, 300 * k, tuer);
      ctx.restore();
    }
  }
  if (dach > 0) {
    const dy = -(1 - dach) * 900 * k;
    ctx.drawImage(art(`s5 haus dach ${dichte}`, 1300, 480, (c) => {
      c.translate(150, 470);
      form(c, [[-120, 0], [170, -420], [830, -420], [1120, 0]], '#2f1f52', sh(1140, -300, 380, -120, '#64c2de', 0.7), sh(-120, 0, 320, -200, '#150b28', 0.9));
      for (let j = 1; j < 9; j++) { const v = j / 9; box(c, mix(-120, 170, v), -420 * v, mix(1240, 660, v), 4, 'rgba(12,6,26,.5)'); }
      form(c, rect(720, -470, 96, 150), '#54417e', sh(820, 0, 740, 0, '#9fdcf0', 0.7));
      form(c, rect(-130, -14, 1260, 30), '#7c66aa', sh(1140, 0, 300, 0, '#d9f2ff', 0.7), sh(-140, 0, 300, 0, '#2c1c4a', 0.8));
    }, dichte), x - 650 * k, y - 806 * k - 470 * k + dy, 1300 * k, 480 * k);
  }
}
function tuerKlein(ctx, x, y, h, an) {
  scaled(ctx, x, y, h / 1000, (c) => {
    if (an > 0) halo(c, 0, -1080, 1000, P.amber, 0.8 * an);
    form(c, (q) => { q.moveTo(-290, 0); q.lineTo(-290, -1060); q.arc(0, -1060, 290, Math.PI, 0); q.lineTo(290, 0); q.closePath(); }, '#b9a6cf', sh(300, 0, -100, 0, '#e8fbff', 0.5));
    form(c, rect(-222, -1000, 444, 1000), HO.grund, sh(230, -900, -60, -300, HO.licht, 0.6), sh(-230, 0, 60, -300, HO.tief, 0.7));
    for (const px of [-110, 0, 110]) box(c, px - 6, -1000, 12, 1000, 'rgba(26,15,36,.6)');
    for (let i = 0; i < 5; i++) { const [a, b] = [Math.PI + (i * Math.PI) / 5 + 0.05, Math.PI + ((i + 1) * Math.PI) / 5 - 0.05]; form(c, (q) => { q.arc(0, -1060, 232, a, b); q.arc(0, -1060, 70, b, a, true); q.closePath(); }, mixHex('#120a28', P.g1, Math.round(an * 12) / 12)); }
    form(c, (q) => q.arc(140, -450, 40, 0, 7), P.g2);
  });
}

// ── 5.12: drei Riesenaugen ──
const LID = { hell: '#7fb0ff', grund: '#2f5fcf', dunkel: '#152a78', tief: '#0a1240' };
/** Ein Auge: w breit, Mitte (x, y). zu 0..1 = das Lid senkt sich. Das Glas der KI ist die Iris, ihr Logo sitzt auf dem Lid (wie auf dem Thumbnail). logo [x-Versatz, Größe] in Teilen von w, text auf dem Lid */
export function auge(ctx, name, x, y, w, { zu = 0, t = 0, hoch = 0.44, logo = [0, 0.27], text = null, textU = 1, licht = 1, wimpern = 1 } = {}) {
  const [a, b] = [w / 2, w * hoch];
  const u = clamp(zu);
  const obenY = (v) => -b * 0.86 * Math.sin(Math.PI * v) ** 0.72 * (1 - 0.1 * u);
  const untenY = (v) => b * 0.7 * Math.sin(Math.PI * v) ** 0.8;
  const n = 48;
  const kante = (f) => Array.from({ length: n + 1 }, (_, i) => [x - a + (2 * a * i) / n, y + f(i / n)]);
  const oben = kante(obenY); const unten = kante(untenY);
  const lidrand = kante((v) => mix(obenY(v), untenY(v), u));
  const offen = 1 - u;
  halo(ctx, x, y, w * 0.72, P.c2, 0.55 * offen * licht, { flat: 0.72 });
  if (u < 0.995) {
    form(ctx, [...oben, ...unten.toReversed()], '#06122e', sh(x, y + b * 0.8, x, y - b * 0.2, '#0f7f9f', 0.75 * licht), orb(x, y, a * 0.9, '#0d5f7e', 0.8 * licht));
    drin(ctx, [...oben, ...unten.toReversed()], (c) => {
      ki(c, name, x, y - b * 0.05, w * 0.235, { t, wach: 1, licht: 0.7 });
      for (let i = 0; i < 26; i++) { const v = (i + 0.5) / 26; const an = (v * 2 * Math.PI) + t * 0.05; strich(c, [[x + Math.cos(an) * w * 0.25, y - b * 0.05 + Math.sin(an) * w * 0.25], [x + Math.cos(an) * w * 0.31, y - b * 0.05 + Math.sin(an) * w * 0.31]], rgba(P.c1, 0.3 * licht), w * 0.006); }
      const schatten = lidrand.map(([px, py]) => [px, py + b * 0.16]);
      form(c, [...lidrand, ...schatten.toReversed()], 'rgba(3,8,30,.55)');
    });
  }
  // das Lid: eine gewölbte blaue Schale mit Goldrand
  const saum = lidrand.map(([px, py], i) => [px, py + w * 0.022 * Math.sin((Math.PI * i) / n) ** 0.6]);
  const decke = kante((v) => obenY(v) - w * 0.075 * Math.sin(Math.PI * v) ** 0.6);
  const glut = s2(lin(0.15, 1, u));
  if (wimpern > 0) for (let i = 0; i < 7; i++) {
    const v = 0.13 + (0.74 * i) / 6; const j = v * n; const p = saum[Math.round(j)]; const q = (v - 0.5) * 2;
    const l = w * (0.13 + 0.03 * Math.abs(q)) * wimpern * (0.35 + 0.65 * u); const run = [p[0] + q * l * 0.85, p[1] + l * mix(-0.55, 0.92, u) * (1 - 0.35 * Math.abs(q))];
    const mid = [mix(p[0], run[0], 0.5) - q * l * 0.12, mix(p[1], run[1], 0.5) + l * 0.12 * u];
    form(ctx, limb([p, mid, run], [w * 0.013, w * 0.009, w * 0.0015], 24), TU.hell, sh(p[0], p[1] - l * 0.1, run[0], run[1], TU.licht, 0.7));
  }
  if (glut > 0) halo(ctx, x, y + b * 0.62 * u, w * 0.5, P.amber, 0.5 * glut, { flat: 0.34 });
  form(ctx, [...decke, ...saum.toReversed()], LID.grund, sh(x - a * 0.4, y - b * 1.05, x + a * 0.1, y + b * 0.25, LID.hell, 0.75), orb(x - a * 0.1, y - b * 0.3, a * 0.62, '#5f93f4', 0.55), sh(x + a, y, x + a * 0.25, y, LID.dunkel, 0.85), sh(x - a, y, x - a * 0.45, y, LID.dunkel, 0.7), sh(x, y + b * 0.8 * u, x, y + b * 0.1 * u - b * 0.2, '#d9a44e', 0.6 * glut));
  const falte = kante((v) => mix(obenY(v), untenY(v), u * 0.2) - w * 0.012);
  strich(ctx, falte.slice(4, -4), rgba(LID.tief, 0.5), w * 0.008);
  drin(ctx, [...decke, ...saum.toReversed()], (c) => {
    if (u > 0.12) { // das Logo rollt mit dem Lid herunter
      const my = y + mix(-b * 0.86, -b * 0.06, u);
      c.save(); c.translate(x + logo[0] * w, my); c.scale(1, clamp(0.12 + 0.88 * s2(u))); if (name === 'gemini') { halo(c, 0, 0, w * 0.21, '#e8f6ff', 0.95); } aiLogo(c, 0, 0, w * logo[1], { who: name, glow: 0.2 }); c.restore();
      if (text) { c.save(); c.translate(x + text[1] * w, my + w * 0.052); c.scale(1, clamp(0.1 + 0.9 * u)); type(c, text[0], 0, 0, { size: w * text[2], font: 'serif', weight: 700, color: P.cream, align: 'center', a: textU }); c.restore(); }
    }
  });
  strich(ctx, saum, mixHex('#8fe6ff', TU.hell, Math.round(glut * 8) / 8), w * 0.011);
  strich(ctx, saum.slice(6, -6).map(([px, py]) => [px, py - w * 0.003]), rgba(TU.licht, 0.35 + 0.6 * glut), w * 0.0045);
}

// ── 5.16, 5.17: Krone aus Kabeln, Sessel, Stube ──
/** Die fünf Kabelstränge einer Krone, w breit, Unterkante bei 0, Zacken nach oben. Je ein Punktzug mit 60 Punkten */
export const kronenKabel = (w) => Array.from({ length: 5 }, (_, i) => resample(spline(Array.from({ length: 21 }, (_, j) => {
  const v = j / 20; const zacke = Math.abs(((v * 5) % 1) - 0.5) * 2; // 1 am Fuß, 0 an der Spitze
  return [(v - 0.5) * w * (1 + 0.03 * (i - 2)), i < 2 ? -w * 0.02 - i * w * 0.045 + w * 0.05 * Math.sin(Math.PI * v) : -w * (0.1 + 0.03 * (i - 2) + (0.34 - 0.06 * (i - 2)) * (1 - zacke) * (0.8 + 0.2 * Math.sin(Math.PI * v)) - 0.05 * Math.sin(Math.PI * v))];
}), 80), 60).slice(0, 59));
const KABEL = ['#1f8db4', '#8fe6ff', '#dd9c34', '#ffd468', '#6f4e9e'];
export function kabel(ctx, linien, dick) {
  linien.forEach((line, i) => { strich(ctx, line.map(([x, y]) => [x + dick * 0.25, y + dick * 0.3]), 'rgba(6,3,16,.5)', dick); });
  linien.forEach((line, i) => { strich(ctx, line, KABEL[i], dick); strich(ctx, line.map(([x, y]) => [x - dick * 0.14, y - dick * 0.2]), rgba('#fff8e0', 0.5), dick * 0.24); });
}
export function krone(ctx, x, y, w, { flip = false, rot = 0 } = {}) {
  scaled(ctx, x, y, w / 400, (c) => {
    if (flip) c.scale(1, -1);
    kabel(c, memo('s5 kronenkabel', () => kronenKabel(400)), 17);
    for (let i = 0; i < 5; i++) { const px = (i - 2) * 80; const py = -400 * (0.44 - 0.05 * (i % 2 ? 0 : 0.4)) - 12; halo(c, px, py, 60, P.c1, 0.8); form(c, (q) => q.arc(px, py, 15, 0, 7), P.c0, sh(px + 14, py + 14, px, py, P.c2, 0.8)); }
  }, rot);
}
/** Ohrensessel von vorn: x = Mitte, y = Boden, h = Höhe. rueck: true = von hinten gesehen */
export function sessel(ctx, x, y, h, { rueck = false, ton = ['#7c3f55', '#f2b27a', '#3a1a34', '#1d0d20'], licht = 0.9, schmal = 1 } = {}) {
  scaled(ctx, x, y, h / 1000, (c) => {
    c.scale(Math.max(0.03, schmal), 1);
    const [g, l, d, tt] = ton;
    form(c, (q) => q.ellipse(30, 0, 470, 40, 0, 0, 7), 'rgba(5,3,12,.55)');
    for (const px of [-330, 330]) form(c, limb([[px, -120], [px * 1.06, 0]], [34, 20], 20), '#2a1626', sh(px - 40, 0, px + 10, 0, l, 0.5));
    form(c, (q) => blob(q, [[-370, -120, 1], [-400, -560], [-420, -860], [-300, -1000], [0, -1040], [300, -1000], [420, -860], [400, -560], [370, -120, 1]]), g, sh(-420, -900, 60, -500, l, licht), sh(420, -400, 60, -500, d, 0.95), sh(0, -60, 0, -400, d, 0.7));
    if (rueck) { for (const px of [-190, 0, 190]) strich(c, spline([[px, -960], [px * 1.05, -560], [px, -170]], 10), rgba(tt, 0.6), 12); form(c, rect(-372, -190, 744, 74), d, sh(-380, 0, 100, 0, l, 0.4)); return; }
    form(c, (q) => blob(q, [[-290, -330, 1], [-320, -640], [-250, -900], [0, -950], [250, -900], [320, -640], [290, -330, 1]]), d, orb(-60, -640, 330, g, 0.9), sh(-320, -800, 0, -560, l, licht * 0.5));
    for (const [px, py] of [[-120, -770], [0, -700], [120, -770], [-120, -580], [120, -580]]) form(c, (q) => q.arc(px, py, 15, 0, 7), tt, sh(px - 14, py - 14, px, py, l, 0.7));
    form(c, (q) => q.roundRect(-300, -410, 600, 170, 60), g, sh(0, -430, 0, -300, l, licht * 0.8), sh(0, -230, 0, -320, d, 0.8));
    form(c, rect(-330, -260, 660, 160), g, sh(-340, 0, 40, 0, l, licht * 0.5), sh(0, -90, 0, -240, d, 0.9));
    for (const way of [-1, 1]) form(c, (q) => blob(q, [[way * 270, -100, 1], [way * 262, -420], [way * 300, -510], [way * 400, -520], [way * 470, -450], [way * 450, -100, 1]]), g, sh(way * 360 - 120, -560, way * 360 + 20, -380, l, licht), sh(way * 360 + 120, -100, way * 360 - 20, -300, d, 0.95));
  });
}

// ── 5.21: der Mantel ──
/** Ein schwerer Männermantel am Haken, darüber das goldene Tuch als Umhang. x = Haken, y = Haken oben, h = Länge */
export function mantel(ctx, x, y, h, { t = 0 } = {}) {
  scaled(ctx, x, y, h / 1000, (c) => {
    form(c, (q) => blob(q, [[60, 90], [330, 260], [380, 620], [390, 1000, 1], [-200, 1010, 1], [-190, 300]]), 'rgba(5,3,14,.5)');
    form(c, (q) => blob(q, [[-30, 40, 1], [40, 40, 1], [190, 120], [270, 240], [330, 640], [320, 970, 1], [-40, 990], [-330, 970, 1], [-340, 620], [-270, 240], [-180, 120]]), '#2c2a4e', sh(0, 1060, 0, 640, '#e09a52', 0.6), sh(-330, 400, -60, 500, '#0f0d22', 0.8), sh(330, 300, 40, 420, '#100d24', 0.7));
    for (const way of [-1, 1]) form(c, (q) => blob(q, [[way * 220, 180], [way * 330, 330], [way * 372, 620], [way * 352, 800], [way * 268, 806], [way * 262, 560], [way * 226, 380]]), '#24223f', sh(way * 300, 860, way * 300, 620, '#d08d4c', 0.6), sh(way * 380, 300, way * 270, 420, '#0e0c20', 0.8));
    strich(c, spline([[0, 300], [8, 640], [-4, 985]], 10), '#0e0c20', 9);
    for (const py of [700, 800, 900]) form(c, (q) => q.arc(44, py, 17, 0, 7), '#0f0d22', sh(44, py + 18, 44, py - 6, '#e0a45c', 0.8));
    // der Umhang
    const s = 3 * Math.sin(t * 0.9);
    lappen(c, resample([[-70, 66], [0, 52], [70, 66], [210, 104], [318, 178], [366, 300], [392 + s, 520], [300, 548], [186 + s, 526], [62, 556], [-64 + s, 528], [-190, 556], [-300 + s, 530], [-392, 508], [-366, 300], [-318, 178], [-210, 104]], 120), { t, licht: [0.1, 1], falten: [[[0.13, 0.42], [0.1, 0.7], [0.075, 0.95]], [[0.3, 0.3], [0.27, 0.64], [0.26, 0.98]], [[0.71, 0.28], [0.73, 0.62], [0.73, 0.98]], [[0.88, 0.42], [0.91, 0.7], [0.93, 0.95]]] });
    // der Mantelkragen steht über dem Tuch
    for (const way of [-1, 1]) form(c, (q) => blob(q, [[way * 8, 40, 1], [way * 74, 26], [way * 128, 84], [way * 150, 150, 1], [way * 76, 176], [way * 10, 150, 1]]), '#24223f', sh(way * 150, 200, way * 60, 70, '#d08d4c', 0.6), sh(0, 20, way * 40, 90, '#0e0c20', 0.8));
    tuch(c, 'knoten', { x: 0, y: 190, gross: 150, winkel: 84, t, wind: 0.12, enden: 0.6 });
    form(c, (q) => q.roundRect(-9, -34, 18, 66, 9), GO.grund, sh(0, 40, 0, -20, GO.licht, 0.8));
  });
}

// ── 5.31: der Kassenzettel ──
/** x = Mitte, y = Oberkante, w = Breite, h = Länge. text(c) malt darauf (Einheiten px ab oben links). welle = wie sehr sich das Papier biegt */
export function kassenzettel(ctx, x, y, w, h, text = null, { winkel = 0, ton = ['#efe6d2', '#fffaf0', '#9c8a94'], schatten = 1 } = {}) {
  scaled(ctx, x, y, 1, (c) => {
    const zacken = Math.max(6, Math.round(w / 24)); const b = w / zacken;
    const rand = [[-w / 2, 0], [w / 2, 0], [w / 2, h]]; for (let i = 0; i < zacken; i++) rand.push([w / 2 - (i + 0.5) * b, h + b * 0.55], [w / 2 - (i + 1) * b, h]);
    if (schatten) form(c, rand.map(([px, py]) => [px + 14, py + 12]), 'rgba(5,3,14,.5)');
    form(c, rand, ton[0], sh(0, h * 1.05, 0, h * 0.35, ton[1], 0.9), sh(0, -10, 0, h * 0.3, ton[2], 0.85), sh(w / 2, 0, w * 0.2, 0, ton[2], 0.4));
    if (text) { drin(c, rand, () => { c.translate(-w / 2, 0); text(c); }); }
  }, winkel);
}
export { drin, fall, foto, soft, circlePts };
