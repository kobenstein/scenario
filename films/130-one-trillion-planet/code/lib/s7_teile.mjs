// Station G, Akt 7 und Schluss: das halbe Fahrrad, der Kühlschrank, der Schirm am Himmel, der Topf in der Kathedrale, das Fenster des Teenagers, die Wanne am Morgen.
import {
  art, bk, blob, canvas, circlePts, clamp, dress, flatLook, form, glide, H, halo, kf, layer, limb, lin, LOOK, memo, mix, mixHex, morph, orb, orbIn, osc, P, personF, personS, plate, prng, q4,
  resample, rgba, ring, s2, scaled, sh, soft, spline, spring, stage, STRIDE, trace, type, W, widthOf, xi, xo,
} from '../../../../bausatz/index.mjs';
import { hand, POSE } from '../../../../bausatz/hands.mjs';
import { handShape } from '../../../../bausatz/person-parts.mjs';
import { plan } from './plan.mjs';
import { hahn, ki, topf, vorhang } from './zeichen.mjs';
import { feld, imBild, kasten, kiSchatten, kreis, MENGE, oval, rund, strich, stufe, wuerfel, flaeche } from './s4b_teile.mjs';
import { ARM, armMix, kiArme, mensch, schatten } from './s2_teile.mjs';
import { buch, verdikt } from './s6_teile.mjs';
import { fliesenrand, wannenbild, imWannenbild, ORT, LEITER, leiterOrt } from './wanne.mjs';

export { feld, imBild, kasten, kreis, oval, rund, strich, stufe };
export const TAU = 2 * Math.PI;
/** 0..1 von a bis b */
export const sanft = (t, a, b, e = s2) => e(lin(a, b, t));
/** Der Teenager: helles Schlafshirt, bloße Beine. Mit 50 trägt dieselbe Person graue Schläfen */
export const KIND = { coat: ['#efe2c8', '#fff8e4', '#9a86a4'], skin: ['#b57a56', '#ffd0a0', '#6a4048'], legs: ['#b57a56', '#ffd0a0', '#6a4048'], shoe: '#b57a56', hair: '#1c1230', jaw: 0.9 };
const TINTE = '#241f5c';

// ── Werkzeug: ein ganzes Bild als Fläche, damit ein Übergang es in Streifen oder Stücke teilen kann ──
const schirme = new Map();
export function foto(ctx, name, draw) {
  const { width, height } = ctx.canvas;
  const key = `${name} ${width}x${height}`;
  if (!schirme.has(key)) schirme.set(key, canvas(width, height));
  const [bild, c] = schirme.get(key);
  c.reset();
  c.scale(width / W, height / H);
  c.save();
  draw(c);
  c.restore();
  return bild;
}
/** ein Feld des Fotos auf ein Feld des Bilds */
export const ausFoto = (ctx, bild, [x, y, w, h], ziel = [x, y, w, h]) => { const k = bild.width / W; ctx.drawImage(bild, x * k, y * k, w * k, h * k, ...ziel); };
/** Handbild einmal malen, oft legen. Mitte der Handfläche liegt auf 0, 0 */
export const handbild = (key, size, opt, weit = 1.5) => art(`G hand ${key} ${size}`, size * 2 * weit, size * 2 * weit, (c) => hand(c, size * weit, size * weit, size, { ...opt, ...(opt.elbow ? { elbow: [size * weit + opt.elbow[0] * size, size * weit + opt.elbow[1] * size] } : {}) }), 1);
/** elbow in opt: Richtung und Länge des Arms in Handlängen von der Handmitte aus. weit = so weit reicht das Bild, in Handlängen */
export const legHand = (c, key, x, y, size, opt, dreh = 0, weit = 1.5) => { c.save(); c.translate(x, y); c.rotate(dreh); c.drawImage(handbild(key, size, opt, weit), -size * weit, -size * weit, size * 2 * weit, size * 2 * weit); c.restore(); };
/** Fläche mit Lichtfleck */
export const grund = (key, [lx, ly, weit], stops, { tief = 0.08, kraft = 0.85, flach = 0.72, extra = null, grain = 0.28 } = {}) => memo(`G grund ${key}`, () => plate(2500, 1500, (x, y) => clamp(tief + kraft * Math.exp(-(((x - 290 - lx) / weit) ** 2 + ((y - 210 - ly) / (weit * flach)) ** 2)) + (extra ? extra(x - 290, y - 210) : 0)), stops, { grain, seed: key.length * 7 + 700 }));
export const legt = (c, p) => c.drawImage(p, -290, -210);

// ════ 7.01, 7.02 · zwei Buchhälften stehen wie Klappen, CLAUDE geht zwischen beiden hindurch ════
const haelfte = (s) => art(`G buchhaelfte ${s}`, 930, 900, (c) => {
  c.save();
  c.translate(s < 0 ? -30 : -960, -100);
  buch(c, 0, { x: 0, y: 0, z: 1 }, { p: 1, titel: 1, hitze: s < 0 ? 0.95 : 0 });
  c.restore();
}, 1);
export const KLAPPE = { aussen: -130, innen: 690, oben: [-46, 212], unten: [1050, 806] };
/** auf 0..1 = die Seite schwingt aus der Kante ins Bild */
function klappe(c, s, auf) {
  if (auf <= 0.01) return;
  const bild = haelfte(s);
  const n = 120;
  const [bw, bh] = [bild.width / n, bild.height];
  const xAt = (v) => mix(KLAPPE.aussen, mix(KLAPPE.aussen, KLAPPE.innen, auf), 1 - (1 - v) ** 1.35);
  const yAt = (v, i) => mix(KLAPPE[i][0], KLAPPE[i][1], (1 - (1 - v) ** 1.35) * mix(1.6, 1, auf));
  c.save();
  if (s > 0) { c.translate(W, 0); c.scale(-1, 1); }
  c.save();
  c.beginPath();
  trace(c, [...Array.from({ length: 13 }, (_, i) => [xAt(i / 12), yAt(i / 12, 'oben')]), ...Array.from({ length: 13 }, (_, i) => [xAt(1 - i / 12), yAt(1 - i / 12, 'unten')])]);
  c.clip();
  for (let i = 0; i < n; i++) {
    const [v0, v1] = [i / n, (i + 1) / n];
    const [x0, x1, y0, y1] = [xAt(v0), xAt(v1), yAt(v0, 'oben'), yAt(v0, 'unten')];
    // links ist der Buchrücken innen, rechts auch: außen liegt der Rand der Seite
    if (s < 0) c.drawImage(bild, i * bw, 0, bw, bh, x0, y0 - 2, x1 - x0 + 0.8, y1 - y0 + 4);
    else { c.save(); c.translate(x1, 0); c.scale(-1, 1); c.drawImage(bild, bild.width - (i + 1) * bw, 0, bw, bh, -0.8, y0 - 2, x1 - x0 + 0.8, y1 - y0 + 4); c.restore(); }
  }
  c.restore();
  const [xi1, yo, yu] = [xAt(1), yAt(1, 'oben'), yAt(1, 'unten')];
  form(c, [[xi1, yo], [xi1 + 16, yo + 8], [xi1 + 16, yu - 6], [xi1, yu]], s < 0 ? '#e0b27c' : '#a9b7dc'); // Dicke der Seite
  form(c, [[xAt(0), yAt(0, 'oben')], [xi1, yo], [xi1, yu], [xAt(0), yAt(0, 'unten')]], null, sh(xi1, 0, xi1 - 420 * auf, 0, s < 0 ? '#5a2440' : '#1c1f5c', 0.55), sh(0, 1060, 0, 760, '#1a1444', 0.5), ...(s < 0 ? [sh(-200, 0, 900, 300, '#f0862c', 0.42)] : []));
  c.restore();
}
export const antwortblatt = () => art('G antwortblatt', 1500, 2100, (c) => {
  form(c, kasten(0, 0, 1500, 2100), '#f6ecd6', sh(1500, 2100, 500, 900, '#cdb79c', 0.65), sh(0, 0, 700, 700, '#fffaf0', 0.8));
  for (const [i, z] of zeilenplan().entries()) if (i !== FREI) for (const [x, b] of z) strich(c, [[x, 130 + i * 88], [x + b, 130 + i * 88]], rgba('#6d659a', 0.62), 20);
}, 1);
const FREI = 11; // die Zeile, die man leicht überliest
const zeilenplan = () => memo('G zeilenplan', () => { const r = prng(811); return Array.from({ length: 23 }, (_, i) => { const z = []; let x = 120; const ende = i % 6 === 5 ? 700 : 1380; while (x < ende - 60) { const b = Math.min(ende - x, 46 + 150 * r()); z.push([x, b]); x += b + 34; } return z; }); });
export const ZEILE7 = { x: 120, y: 130 + FREI * 88 };
export function buchtor(ctx, t, cam, { links = 1, rechts = 1, blick = 0, kommt = 0, ph = 0, dunkel = 0, blatt = 0 }) {
  layer(ctx, cam, 0.7, (c) => {
    legt(c, grund('buchtor', [960, 470, 560], [[0, '#0d1038'], [0.35, '#232660'], [0.7, '#6a5a94'], [1, '#d9b7a4']], { flach: 0.9 }));
  });
  layer(ctx, cam, 1, (c) => {
    form(c, kasten(-500, 800, 2920, 700), '#1c1e54', sh(0, 1000, 700, 900, '#b8703e', 0.75), sh(1920, 1000, 1220, 900, '#5c78c4', 0.75), sh(0, 1200, 0, 960, '#0a0c30', 0.7));
    halo(c, 960, 806, 330, '#ffd9a8', 0.5, { flat: 0.25 });
    const y = mix(812, 1330, kommt ** 1.5);
    const h = mix(330, 1150, kommt ** 1.4);
    const x = mix(972, 1120, kommt);
    const claude = () => {
      kiSchatten(c, x, y, h, 0.1, 0.4);
      ki(c, 'claude', x, y, h, { t, ph, amp: kommt > 0 && kommt < 1 ? 1 : 0, arms: 'carry', loadW: 330, load: (q, lx, ly, lw) => { q.save(); q.translate(lx, ly + 30); q.drawImage(antwortblatt(), -170, 0, 340, 476); q.restore(); }, talk: 0, turn: blick * 0.7, l: 0.9, r: 0.8 });
    };
    const du = () => {
      schatten(c, 760, 962, 470, 0.2, 0.1, '#0a0c30', 0.5);
      personF(c, 760, 962, 470, { t, look: LOOK.yellow, turn: blick, nod: 0.1, arms: 'carry', loadW: 250, load: (q, lx, ly) => { ZETTELORT.m = q.getTransform(); ZETTELORT.p = [lx, ly]; q.drawImage(verdikt(), lx - 125, ly, 250, 164); }, l: 1, r: 1 });
    };
    if (kommt < 0.45) { claude(); klappe(c, -1, links); klappe(c, 1, rechts); du(); } else { klappe(c, -1, links); klappe(c, 1, rechts); du(); claude(); }
  });
  if (dunkel > 0) { ctx.save(); ctx.globalAlpha *= dunkel; ctx.fillStyle = P.ink; ctx.fillRect(-80, -80, W + 160, H + 160); ctx.restore(); }
}
const ZETTELORT = {};

// ════ 7.03 bis 7.05 · die Antwort als riesiges Blatt, ein Lichtkegel sucht die eine Zeile ════
const SATZ7 = [['“IF', 'If half'], ['HALF', 'half happens'], ['HAPPENS,', 'happens'], ['WHICH', 'which I'], ['I', 'I expect'], ['EXPECT.”', 'expect']];
export const HALF7 = { size: 94, gross: 520, x: 960, y: 700 };
/** Lage der sechs Wörter in der Zeile, linke Kante und Breite */
export const satzlage = (c) => { let x = ZEILE7.x; return SATZ7.map(([w]) => { const b = widthOf(c, w, { size: HALF7.size }); const o = [x, b]; x += b + 0.24 * HALF7.size; return o; }); };
/** wort(i) 0..1 = das Wort steht · weg 0..1 = alles außer HALF rutscht vom Blatt · gross 0..1 = HALF wächst · suche [x, y, r] Lichtkegel auf dem Blatt */
export function antwortbild(ctx, t, cam, { wort = () => 0, weg = 0, gross = 0, suche = [700, 500, 420], hell = 0, claude = 0, talk = 0, name = 0 }) {
  flaeche(ctx, '#4a4488');
  layer(ctx, cam, 1, (c) => {
    form(c, kasten(226, -676, 1512, 2100), rgba('#1c1a50', 0.6));
    c.save();
    c.translate(210, -700);
    if (weg <= 0) c.drawImage(antwortblatt(), 0, 0);
    else {
      form(c, kasten(0, 0, 1500, 2100), '#f6ecd6', sh(1500, 2100, 500, 900, '#cdb79c', 0.65), sh(0, 0, 700, 700, '#fffaf0', 0.8));
      const w = wuerfel('G faellt', 812, 200);
      let k = 0;
      for (const [i, z] of zeilenplan().entries()) if (i !== FREI) for (const [x, b] of z) {
        k++;
        const v = clamp((weg - 0.3 * w[k % 200]) / 0.7);
        const [dy, dr] = [1500 * v * v, (w[(k * 3) % 200] - 0.5) * 2.4 * v];
        c.save(); c.translate(x + b / 2 + 120 * v * (w[(k * 7) % 200] - 0.5), 130 + i * 88 + dy); c.rotate(dr); strich(c, [[-b / 2, 0], [b / 2, 0]], rgba('#6d659a', 0.62), 20); c.restore();
      }
    }
    const lage = satzlage(c);
    SATZ7.forEach(([w], i) => {
      const u = wort(i);
      if (u <= 0 || i === 1) return;
      const v = clamp((weg - 0.08 * i) / 0.6);
      c.save();
      c.translate(lage[i][0], ZEILE7.y + 34 + 26 * (1 - u) + 1400 * v * v);
      c.rotate((i % 2 ? 0.5 : -0.4) * v);
      type(c, w, 0, 0, { size: HALF7.size, color: TINTE, a: u });
      c.restore();
    });
    const u = wort(1);
    if (u > 0) {
      const g = mix(HALF7.size, HALF7.gross, gross);
      const x0 = lage[1][0] + lage[1][1] / 2;
      type(c, 'HALF', mix(x0, HALF7.x - 210, gross), mix(ZEILE7.y + 34, HALF7.y + 700, gross) + 26 * (1 - u), { size: g, align: 'center', color: TINTE, a: u });
    }
    c.restore();
  });
  // außerhalb des Kegels liegt das Blatt im Dunkeln
  if (hell < 1) {
    const [x, y, z] = imBild(cam, 1, suche[0], suche[1]);
    const r = suche[2] * z;
    ctx.save();
    ctx.globalCompositeOperation = 'multiply';
    const g = ctx.createRadialGradient(x, y, r * 0.55, x, y, r * 2.4);
    const m = (a, b) => mixHex(a, b, hell);
    g.addColorStop(0, m('#fff6e4', '#ffffff')); g.addColorStop(0.28, m('#d9c4cc', '#ffffff')); g.addColorStop(0.62, m('#6a62a8', '#fffaf2')); g.addColorStop(1, m('#33357c', '#f2e8ea'));
    ctx.fillStyle = g;
    ctx.fillRect(-80, -80, W + 160, H + 160);
    ctx.restore();
  }
  if (claude > 0) {
    const x = mix(2060, 1560, claude); const y = 868; const h = 332;
    kiSchatten(ctx, x, y, h, -0.2, 0.35);
    kiArme(ctx, 'claude', x, y, h, { t, talk, turn: -0.75, links: armMix(ARM.haengt, ARM.weit, claude), l: 1, r: 0.6 });
    type(ctx, 'CLAUDE', x, y - h - 16, { size: 34, font: 'sans', weight: 700, sp: 5, align: 'center', color: TINTE, a: name });
  }
}

// ════ 7.06, 7.07 · eine Decke für die ganze Erde, mit HALF eingestrickt ════
export const ERDE = { x: 900, y: 720, r: 520, kipp: 0.42 };
const kugel = (phi, lam, r = ERDE.r) => { const [sp, cp] = [Math.sin(phi), Math.cos(phi)]; const [sk, ck] = [Math.sin(ERDE.kipp), Math.cos(ERDE.kipp)]; const [x, y, z] = [sp * Math.sin(lam), cp, sp * Math.cos(lam)]; return [ERDE.x + r * x, ERDE.y - r * (y * ck - z * sk), y * sk + z * ck]; };
/** Der vordere Saum auf Breite phi, von links nach rechts */
export const saum = (phi, r = ERDE.r + 16, n = 60) => { const g = clamp(-Math.cos(phi) * Math.tan(ERDE.kipp) / Math.max(1e-3, Math.sin(phi)), -1, 1); const l = Math.acos(g); return Array.from({ length: n + 1 }, (_, i) => kugel(phi, mix(-l, l, i / n), r).slice(0, 2)); };
/** Umriss der Decke vom Pol bis zum Saum */
export const deckenUmriss = (phi) => { const u = saum(phi); const r = ERDE.r + 16; const w = ([x, y]) => Math.atan2(y - ERDE.y, x - ERDE.x); let [a, b] = [w(u.at(-1)), w(u[0])]; if (b > a) b -= TAU; return [...u, ...Array.from({ length: 80 }, (_, i) => { const v = mix(a, b, (i + 1) / 81); return [ERDE.x + r * Math.cos(v), ERDE.y + r * Math.sin(v)]; })]; };
const REIHE7 = 0.0262;
const wortmaske = () => memo('G wortmaske', () => { const [p, c] = canvas(900, 300); c.fillStyle = '#000'; c.fillRect(0, 0, 900, 300); type(c, 'HALF', 450, 262, { size: 330, align: 'center', color: '#fff' }); const d = c.getImageData(0, 0, 900, 300).data; return (x, y) => x >= 0 && y >= 0 && x < 900 && y < 300 && d[(Math.floor(y) * 900 + Math.floor(x)) * 4] > 120; });
/** Alle Maschen einmal gestrickt: rechts gestrickt, jede Masche ein V */
const gestrick = () => art('G gestrick', 1120, 1120, (c) => {
  c.translate(560 - ERDE.x, 560 - ERDE.y);
  const maske = wortmaske();
  const farben = [['#f1dfbd', '#fff6df', '#a9869a'], ['#e9a93c', '#ffe09a', '#9a5a38'], ['#f1dfbd', '#fff6df', '#a9869a'], ['#5c74c6', '#a9bcf6', '#2c3478']];
  const r = ERDE.r + 14;
  form(c, deckenUmriss(2.2), '#7a5a78');
  for (let j = 0; j < 82; j++) {
    const phi = 0.02 + j * REIHE7;
    const n = Math.max(8, Math.round((TAU * Math.sin(phi)) / 0.0268));
    const band = j > 19 && j < 62 ? 0 : [1, 2, 3, 2][Math.floor(j / 3) % 4];
    for (let i = 0; i < n; i++) {
      const lam = -Math.PI + (TAU * (i + 0.5)) / n;
      const [x, y, z] = kugel(phi, lam, r);
      if (z < 0.02) continue;
      const d = TAU / n * 0.46;
      const imWort = maske(450 + (Math.sin(lam) * Math.sin(phi) * r) * 1.0, 150 + (y - ERDE.y + 130) * 1.0);
      const [f, hell, tief] = imWort ? ['#2b2a72', '#5a5cb4', '#15143f'] : farben[band];
      const licht = clamp(0.5 - 0.62 * ((x - ERDE.x) / r) - 0.35 * ((y - ERDE.y) / r));
      const ton = licht > 0.55 ? mixHex(f, hell, Math.round((licht - 0.55) * 14) / 8 > 1 ? 1 : Math.round((licht - 0.55) * 14) / 8) : mixHex(f, tief, Math.round((0.55 - licht) * 12) / 8 > 1 ? 1 : Math.round((0.55 - licht) * 12) / 8);
      const unten = kugel(phi + REIHE7 * 1.25, lam, r);
      for (const s of [-1, 1]) { const o = kugel(phi, lam + s * d, r); strich(c, [o, unten], mixHex(ton, tief, 0.55), 10.6 * Math.max(0.35, z)); strich(c, [[o[0] - 0.6, o[1] - 1.2], [unten[0] - 0.6, unten[1] - 1.2]], ton, 7.4 * Math.max(0.35, z)); }
    }
  }
}, 1.6);
const erdkugel = () => art('G erdkugel', 1120, 1120, (c) => {
  form(c, kreis(560, 560, ERDE.r), '#3a62b8', sh(120, 200, 700, 660, '#8fb4f0', 0.8), sh(1080, 1000, 560, 560, '#141a54', 0.9));
  c.save(); c.beginPath(); c.arc(560, 560, ERDE.r, 0, TAU); c.clip();
  for (const p of [[[180, 420], [330, 360], [430, 430], [410, 560], [470, 640], [430, 800], [360, 860], [330, 700], [240, 600]], [[610, 400], [760, 340], [900, 420], [930, 560], [820, 600], [840, 720], [740, 860], [660, 720], [690, 600], [600, 520]], [[900, 760], [1010, 740], [1020, 860], [920, 880]], [[420, 960], [600, 930], [760, 970], [700, 1060], [480, 1060]]]) form(c, (q) => blob(q, p), '#5a8a6c', sh(200, 300, 700, 700, '#bcd09a', 0.7), sh(1080, 1000, 660, 660, '#1c3a5a', 0.85));
  c.restore();
}, 1.2);
const weltall = () => memo('G weltall', () => plate(2500, 1500, (x, y) => clamp(0.1 + 0.6 * Math.exp(-(((x - 700) / 900) ** 2 + ((y - 500) / 760) ** 2))), [[0, '#090c30'], [0.4, '#1d2162'], [0.75, '#4a3f88'], [1, '#8a6298']], { grain: 0.35, seed: 820 }));
export const KNAEUEL = [1610, 250, 128];
export function knaeuel(c, x, y, r, w = 0, farben = ['#e9a93c', '#ffe09a', '#8f5232']) {
  form(c, kreis(x, y, r), farben[0], orb(x - r * 0.4, y - r * 0.4, r * 1.2, farben[1], 0.8), sh(x + r, y + r, x, y, farben[2], 0.85));
  c.save(); c.beginPath(); c.arc(x, y, r, 0, TAU); c.clip(); c.translate(x, y); c.rotate(w);
  for (const [a, n] of [[0.3, 6], [1.5, 5], [2.5, 6]]) { c.save(); c.rotate(a); for (let i = 0; i < n; i++) { const o = (i / (n - 1) - 0.5) * r * 1.5; strich(c, spline([[-r, o * 0.6], [0, o + r * 0.18], [r, o * 0.6]], 16), rgba(farben[2], 0.75), r * 0.05); strich(c, spline([[-r, o * 0.6 - r * 0.05], [0, o + r * 0.12], [r, o * 0.6 - r * 0.05]], 16), rgba(farben[1], 0.5), r * 0.035); } c.restore(); }
  c.restore();
}
export function nadel(c, x, y, lang, w, dick = 20) { // Spitze bei x, y
  c.save(); c.translate(x, y); c.rotate(w);
  form(c, [[0, 0], [dick * 2.4, -dick / 2], [lang, -dick / 2], [lang, dick / 2], [dick * 2.4, dick / 2]], '#c79a62', sh(0, -dick / 2, 0, dick * 0.2, '#ffeec4', 0.9), sh(0, dick / 2, 0, 0, '#5a3548', 0.8));
  form(c, kreis(lang + dick * 0.7, 0, dick * 1.25), '#b45a78', orb(lang + dick * 0.3, -dick * 0.5, dick * 1.3, '#ffd0c8', 0.8), sh(lang + dick * 2, dick, lang, 0, '#4a2050', 0.7));
  c.restore();
}
const STRICKER = [-0.62, -0.42, -0.2, 0.04, 0.27, 0.5, 0.73, 0.95];
/** phi = Breite des Saums · klappert = Tempo der Nadeln (Winkel) · steckt 0..1 = die Nadeln wandern ins Knäuel · haengt 0..1 = der Faden wird schlaff · warm 0..1 · sitzt 0..1 */
export function erddecke(ctx, t, cam, { phi = 1, takt = 0, steckt = 0, haengt = 0, warm = 0, sitzt = 0, leute = 1 } = {}) {
  layer(ctx, cam, 0.25, (c) => { c.drawImage(weltall(), -290, -210); const w = wuerfel('G sterne', 821, 260); for (let i = 0; i < 80; i++) { c.fillStyle = rgba('#f4ecff', (0.3 + 0.6 * w[i + 160]) * (0.7 + 0.3 * Math.sin(t * 1.6 + i))); const g = 1.6 + 2 * w[i + 100]; c.fillRect(-200 + 2300 * w[i], -100 + 1200 * w[i + 80], g, g); } });
  layer(ctx, cam, 1, (c) => {
    halo(c, ERDE.x - 60, ERDE.y - 80, 900, '#6f8ee6', 0.5);
    c.drawImage(erdkugel(), ERDE.x - 560, ERDE.y - 560, 1120, 1120);
    // unten ist sie bloß: dort steht die Hitze
    c.save(); c.beginPath(); c.arc(ERDE.x, ERDE.y, ERDE.r, 0, TAU); c.clip();
    halo(c, ERDE.x + 60, ERDE.y + 560, 760, '#ff8a3c', 0.55 + 0.1 * Math.sin(t * 1.7), { flat: 0.55 });
    c.restore();
    const um = deckenUmriss(phi);
    c.save(); c.translate(10, 26); form(c, um, rgba('#141440', 0.45)); c.restore();
    c.save(); c.beginPath(); trace(c, um); c.clip();
    c.drawImage(gestrick(), ERDE.x - 560, ERDE.y - 560, 1120, 1120);
    if (warm > 0) halo(c, ERDE.x - 160, ERDE.y - 300, 700, '#ffd89a', 0.45 * warm);
    c.restore();
    const s = saum(phi, ERDE.r + 18);
    strich(c, s, '#7a4a58', 22); strich(c, s.map(([x, y]) => [x, y - 3]), '#ffe6b4', 13);
    // die Nadeln treffen sich dort, wo gerade gestrickt wird
    const k = 0.5 + 0.34 * Math.sin(takt * 0.23);
    const [ax, ay] = s[Math.round(k * 60)];
    const [kx, ky, kr] = KNAEUEL;
    const hin = q4(steckt);
    const tick = Math.sin(takt);
    const wipp = 6 * Math.sin(t * 0.9);
    for (const v of [-1, 1]) {
      const [x0, y0, w0] = [ax + v * 10, ay + 8 + 16 * v * tick * (1 - steckt), v < 0 ? Math.PI - 0.34 - 0.13 * tick : 0.34 - 0.13 * tick];
      const w1 = v < 0 ? 3.75 : 5.5;
      const [x1, y1] = [kx - Math.cos(w1) * kr * 0.6, ky + wipp - Math.sin(w1) * kr * 0.6];
      nadel(c, mix(x0, x1, hin), mix(y0, y1, hin) - 260 * Math.sin(Math.PI * hin), mix(720, 420, hin), mix(w0, w1, hin), mix(27, 22, hin));
    }
    // der Faden läuft vom Knäuel über die Schultern der Leute zum Saum
    const ort = STRICKER.map((a) => [ERDE.x + (ERDE.r + 16) * Math.sin(a), ERDE.y - (ERDE.r + 16) * Math.cos(a), a]);
    const oben = (i, h = 74) => { const [x, y, a] = ort[i]; return [x + Math.sin(a) * h, y - Math.cos(a) * h]; };
    knaeuel(c, kx, ky + wipp, kr, takt * 0.09);
    const straff = Array.from({ length: 8 }, (_, i) => oben(7 - i, 60 + 5 * Math.sin(takt * 0.5 + i)));
    const weg = spline([[kx - kr * 0.75, ky + wipp + 60], ...straff, [ERDE.x - 520, ERDE.y - 330], [s[0][0] - 36, s[0][1] - 60], [s[2][0] - 6, s[2][1] + 26], ...[8, 16].filter((n) => n < k * 60 - 6).map((n) => [s[n][0], s[n][1] + 20]), [ax, ay]], 120);
    const lose = spline([[kx - kr * 0.75, ky + wipp + 60], [1540, 640], [1600, 800 + 10 * Math.sin(t * 1.3)], [1500, 860], [1470, 740 + 14 * Math.sin(t * 1.1)], [1560, 690], [1560, 960], [1450, 940 + 10 * Math.sin(t * 1.5)], [s[57][0], s[57][1]]], 120);
    const p = weg.map((q, i) => [mix(q[0], lose[i][0], haengt), mix(q[1], lose[i][1], haengt)]);
    strich(c, p, '#7a4226', 11); strich(c, p.map(([x, y]) => [x - 1, y - 2]), '#f4b94a', 7);
    if (leute > 0) for (const [i, [x, y, a]] of ort.entries()) {
      c.save(); c.translate(x, y); c.rotate(a);
      personF(c, 0, 2, 92, { t: t + i, look: i === 3 ? LOOK.yellow : MENGE[i % MENGE.length].look, hair: MENGE[i % MENGE.length].hair, arms: sitzt < 0.4 ? 'hold' : 'down', raise: 0.7 + 0.25 * Math.sin(takt * 0.5 + i), sit: s2(clamp(sitzt * 2 - 0.12 * i)), turn: i % 2 ? 0.6 : -0.6, nod: -0.2 * sitzt, l: 1, r: 0.5 });
      c.restore();
    }
  });
}

/** Wo das Blatt in CLAUDEs Händen gerade ist: [Mitte x, Mitte y, Breite, Höhe] auf dem Schirm */
export const blattort = (cam, k) => { // aus derselben Rechnung wie buchtor
  const [x, y, h] = [mix(972, 1120, k), mix(812, 1330, k ** 1.5), mix(330, 1150, k ** 1.4)];
  const e = h / BLATTMASS.je;
  return feld(cam, 1, [x, y + BLATTMASS.oben * e + 238 * e, 340 * e, 476 * e]);
};
const BLATTMASS = { je: 1320, oben: -664 };

// ── Übergänge der Akte 7 und S ──
/** HALF bleibt stehen, das Papier rundet sich um die Erde, und Reihe für Reihe wird es Gestrick */
export const papierwirddecke = ({ camB, phi, lead, dur }) => ({
  k: 'fn', lead, dur,
  fn(ctx, u, before, after, t) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    after(ctx);
    const q = q4(u);
    const [bx, by, bz] = imBild(camB(t), 1, ERDE.x + 4, ERDE.y - 128);
    const k = Math.exp(mix(0, Math.log(0.635 * bz), q));
    const [x, y] = [mix(960, bx, q), mix(520, by, q)];
    const ziel = resample(deckenUmriss(phi(t)).map(([a, b]) => imBild(camB(t), 1, a, b).slice(0, 2)), 200);
    const oben = ziel.reduce((m, p, i) => (p[1] < ziel[m][1] ? i : m), 0);
    const rund1 = [...ziel.slice(oben), ...ziel.slice(0, oben)];
    const dreht = rund1.reduce((s, [a, b], i) => { const [c1, d1] = rund1[(i + 1) % 200]; return s + a * d1 - c1 * b; }, 0) > 0;
    const zielRund = dreht ? rund1 : [rund1[0], ...rund1.slice(1).reverse()];
    const rahmen = resample([[960, -30], [W + 40, -30], [W + 40, H + 30], [-40, H + 30], [-40, -30]], 200);
    const um = morph(rahmen, zielRund, s2(lin(0.06, 0.62, u)));
    const linie = mix(-60, Math.max(...ziel.map((p) => p[1])) + 40, s2(lin(0.42, 1, u))); // bis hierher ist gestrickt
    ctx.save();
    ctx.beginPath(); trace(ctx, um); ctx.clip();
    ctx.beginPath(); ctx.rect(-100, linie, W + 200, H * 2); ctx.clip();
    ctx.fillStyle = '#f4e9d2'; ctx.fillRect(-100, -100, W + 200, H + 200);
    ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.translate(-960, -520); before(ctx); ctx.restore();
    if (linie > 0) for (let i = 0; i < 70; i++) { const px = i * 28 - 10; strich(ctx, [[px, linie - 8], [px + 12, linie + 9], [px + 24, linie - 8]], '#a9869a', 8); }
    ctx.restore();
  },
});
/** Das Bild klappt in waagerechten Streifen um: die Reihen der Decke werden die Lamellen des Tors */
export const lamellen = ({ n = 12, lead = 0.45, dur = 1.15, zoom = null } = {}) => ({
  k: 'fn', lead, dur,
  fn(ctx, u, before, after) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const z = 1 + 0.5 * s2(lin(0, 0.6, u));
    const [zx, zy] = zoom ?? [960, 540];
    const a = foto(ctx, 'vor', (c) => { c.translate(zx, zy); c.scale(z, z); c.translate(-zx, -zy); before(c); });
    const b = foto(ctx, 'nach', after);
    ctx.fillStyle = '#0a0c2e';
    ctx.fillRect(-80, -80, W + 160, H + 160);
    const h = H / n;
    for (let k = 0; k < n; k++) {
      const v = s2(clamp((u - 0.5 * (k / (n - 1))) / 0.5));
      const m = (k + 0.5) * h;
      const g = Math.abs(Math.cos(v * Math.PI));
      if (g < 0.02) continue;
      const hh = h * g;
      ausFoto(ctx, v < 0.5 ? a : b, [0, k * h, W, h], [0, m - hh / 2, W, hh + 0.6]);
      if (v > 0 && v < 1) { ctx.fillStyle = rgba(v < 0.5 ? '#0a0c2e' : '#fff2d6', 0.42 * (1 - g)); ctx.fillRect(0, m - hh / 2, W, hh + 0.6); }
    }
  },
});

// ════ 7.08, 7.09 · die Garage, von innen, das Tor geht hoch ════
export const TOR7 = [330, 96, 1260, 700];
const lamelle = () => art('G lamelle', 1300, 74, (c) => { form(c, kasten(0, 0, 1300, 74), '#2b2f6e', sh(0, 0, 0, 30, '#6d78c0', 0.75), sh(0, 74, 0, 40, '#0f1240', 0.85)); form(c, kasten(0, 66, 1300, 8), '#0c0e34'); }, 1);
const maschenband = (key, w, h, m = 34) => art(`G maschen ${key}`, w, h, (c) => {
  const farben = [['#f1dfbd', '#fff6df', '#a9869a'], ['#e9a93c', '#ffe09a', '#9a5a38'], ['#5c74c6', '#a9bcf6', '#2c3478']];
  form(c, kasten(0, 0, w, h), '#7a5a78');
  for (let j = -1; j * m * 0.78 < h + m; j++) { const [f, hell, tief] = farben[[0, 0, 0, 1, 1, 0, 0, 0, 2, 2][(j + 10) % 10]]; for (let i = 0; i * m < w + m; i++) { const [x, y] = [i * m, j * m * 0.78]; for (const s of [-1, 1]) { const p = [[x + s * m * 0.42, y - m * 0.2], [x + s * m * 0.1, y + m * 0.85]]; strich(c, p, tief, m * 0.5); strich(c, p, f, m * 0.38); strich(c, p.map(([a, b]) => [a - m * 0.05, b - m * 0.06]), hell, m * 0.13); } } }
}, 1);
export const wolldecke = () => maschenband('gross', 2400, 1500, 58);
const haufen = [[420, 860, 1], [452, 770], [520, 700], [610, 664], [668, 560], [760, 540], [840, 600], [930, 632], [1010, 610], [1080, 680], [1140, 780], [1176, 860, 1]];
const strasse = () => memo('G strasse', () => plate(2500, 1500, (x, y) => clamp(0.12 + 0.72 * Math.exp(-(((x - 1000) / 620) ** 2 + ((y - 840) / 330) ** 2)) + 0.12 * lin(300, 800, y)), [[0, '#1b1f5e'], [0.4, '#4a4392'], [0.7, '#c07a78'], [1, '#ffd59a']], { grain: 0.3, seed: 830 }));
/** tor 0..1 offen · decke 0..1 = Licht liegt auf der Decke */
export function garage(ctx, t, cam, { tor = 0, hell = 0 }) {
  const [tx, ty, tw, th] = TOR7;
  const unten = ty + th - tor * (th - 76);
  layer(ctx, cam, 0.6, (c) => { // draußen: Nacht, ein Haus gegenüber, eine Laterne
    legt(c, strasse());
    form(c, [[860, 600], [860, 380], [1030, 260], [1200, 380], [1200, 600]], '#2a2a70', sh(850, 400, 1060, 420, '#e0a07a', 0.7));
    form(c, kasten(910, 420, 70, 80), '#ffd48a'); form(c, kasten(1070, 420, 70, 80), '#3a3a86');
    form(c, [[-200, 620], [2200, 620], [2200, 1100], [-200, 1100]], '#3a3680', sh(560, 600, 1100, 900, '#e8a878', 0.8));
    strich(c, [[590, 640], [590, 260], [650, 230]], '#14143e', 14);
    halo(c, 660, 260, 380, '#ffd28a', 0.95); form(c, oval(662, 246, 40, 16), '#fff2cc');
  });
  layer(ctx, cam, 1, (c) => {
    if (tor > 0.02) { // du im Tor, die Hände an der Unterkante
      const h = 640; const y = 812; const g = clamp(((y - unten) / 0.64 - 452) / 548);
      schatten(c, 1290, y, h, -0.1, 0.4, '#0b0d34', 0.55 * hell);
      mensch(c, LOOK.yellow, 1290, y, h, { t, links: armMix(ARM.haengt, ARM.hoch, g), rechts: armMix(ARM.haengt, ARM.hoch, g), nod: 0.25 - 0.4 * hell, l: 0.5, r: 1 });
    }
    // das Tor aus Lamellen
    c.save(); c.beginPath(); c.rect(tx - 4, ty - 60, tw + 8, unten - ty + 60); c.clip();
    for (let k = 0; k * 74 < th + 80; k++) c.drawImage(lamelle(), tx - 20, unten - (k + 1) * 74, 1300, 74);
    c.restore();
    form(c, kasten(tx - 10, unten - 16, tw + 20, 18), '#4a4a90', sh(0, unten + 4, 0, unten - 10, '#ffd9a0', 0.9));
    form(c, rund(900, unten - 44, 120, 16, 8), '#c9cbe8', sh(0, unten - 44, 0, unten - 30, '#ffffff', 0.8));
  });
  layer(ctx, cam, 1, (c) => {
    // Rahmen, Decke und Seitenwände
    c.save();
    c.beginPath(); c.rect(-500, -400, 2920, 1240); c.rect(tx + tw, ty, -tw, th + 60); c.clip('evenodd');
    form(c, kasten(-500, -400, 2920, 1240), '#191c54', sh(tx - 10, 300, 40, 300, '#7a5a92', 0.5 * hell), sh(tx + tw + 10, 300, 1880, 300, '#7a5a92', 0.5 * hell), sh(0, -300, 0, 200, '#080a2a', 0.9));
    c.restore();
    for (const s of [0, 1]) form(c, kasten(s ? tx + tw : tx - 22, ty - 20, 22, th + 60), '#3c3a80', sh(s ? tx + tw : tx, 0, s ? tx + tw + 20 : tx - 22, 0, '#ffd2a0', 0.75 * hell));
    // der Boden mit dem Licht, das hereinfällt
    form(c, kasten(-500, 796, 2920, 800), '#181a50', sh(0, 1200, 0, 900, '#080a2a', 0.8));
    const l = clamp(tor * 1.4);
    if (l > 0) form(c, [[tx, 797], [tx + tw, 797], [tx + tw + 260 * l, 797 + 360 * l], [tx - 560 * l, 797 + 360 * l]], '#a8747c', sh(0, 797 + 360 * l, 0, 800, '#ffd9a2', 0.85), sh(tx - 300, 0, tx + 260, 0, '#4a3a78', 0.6));
    // Regale mit Dosen und Werkzeug, links und rechts
    for (const s of [-1, 1]) for (let i = 0; i < 3; i++) {
      const x0 = s < 0 ? -80 : 1650; const y = 250 + i * 170;
      form(c, kasten(x0, y, 360, 16), '#3a3a7c', sh(s < 0 ? x0 + 360 : x0, 0, s < 0 ? x0 + 120 : x0 + 240, 0, '#e8a884', 0.7 * hell));
      const w = wuerfel(`G regal ${s} ${i}`, 831 + i + s, 12);
      for (let k = 0; k < 5; k++) { const [b, h] = [34 + 26 * w[k], 50 + 60 * w[k + 5]]; const x = x0 + 14 + k * 70; form(c, k % 2 ? rund(x, y - h, b, h, 8) : kasten(x, y - h * 0.7, b + 14, h * 0.7), ['#34408c', '#5a4a86', '#2a5a80', '#6a4a70'][(k + i) % 4], sh(s < 0 ? x + b + 14 : x, 0, s < 0 ? x : x + b, 0, '#ffcf9a', 0.75 * hell)); }
    }
    // die Decke mit dem, was darunter liegt
    schatten(c, 800, 868, 260, -0.5, 0.4, '#0b0d34', 0.5 * hell);
    const wog = 3 * Math.sin(t * 1.2);
    c.save(); c.beginPath(); blob(c, haufen.map(([x, y, e]) => [x, y + (e ? 0 : wog), e])); c.clip();
    c.drawImage(maschenband('klein', 900, 420, 26), 360, 500);
    form(c, kasten(300, 480, 1000, 420), null, sh(1200, 520, 700, 900, '#ffdca4', 0.55 * hell), sh(360, 900, 760, 600, '#1a1648', mix(0.95, 0.72, hell)), sh(0, 890, 0, 700, '#1a1648', 0.7));
    for (const f of [[[668, 566], [640, 700], [560, 860]], [[840, 604], [880, 730], [860, 860]], [[1010, 616], [1040, 740], [1090, 860]]]) strich(c, spline(f, 20), rgba('#2a1f58', 0.55), 16);
    c.restore();
    if (hell < 1) { c.save(); c.globalAlpha *= 0.62 * (1 - hell); form(c, (q) => blob(q, haufen), '#0d0f38'); c.restore(); }
  });
  layer(ctx, cam, 1.5, (c) => c.drawImage(soft('G werkbank', 900, 400, (q) => { form(q, rund(40, 180, 800, 260, 20), '#090b2c'); form(q, rund(120, 90, 160, 120, 14), '#090b2c'); form(q, rund(520, 60, 60, 160, 14), '#0c0e34'); }, 14), 1360, 830, 900, 400));
}

// ════ 7.10, 7.11 · das halbe Rad, in Einzelteilen ════
export const RAD7 = { x: 1360, y: 520, r: 330 };
export const radbild = (r = 330) => art(`G rad ${r}`, 2 * r + 60, 2 * r + 60, (c) => {
  c.translate(r + 30, r + 30);
  const ringe = (ra, ri) => (q) => { q.arc(0, 0, ra, 0, TAU); q.moveTo(ri, 0); q.arc(0, 0, ri, 0, TAU, true); };
  for (let i = 0; i < 28; i++) { const a = (i / 28) * TAU; const v = i % 2 ? 0.5 : -0.5; const n = [r * 0.075 * Math.cos(a + v * 2.6), r * 0.075 * Math.sin(a + v * 2.6)]; strich(c, [n, [r * 0.86 * Math.cos(a), r * 0.86 * Math.sin(a)]], i % 4 < 2 ? '#c4c8ea' : '#8a8ec6', 4.5); }
  form(c, ringe(r, r * 0.905), '#1c1c4e', sh(-r, -r, r * 0.2, r * 0.2, '#7a78b8', 0.75), sh(r, r, 0, 0, '#07081f', 0.8));
  form(c, ringe(r * 0.905, r * 0.85), '#a9acd6', sh(-r, -r, 0, 0, '#ffffff', 0.85), sh(r, r, 0, 0, '#4a4a86', 0.8));
  form(c, kreis(0, 0, r * 0.095), '#8a8ec0', orb(-r * 0.03, -r * 0.03, r * 0.1, '#ffffff', 0.9), sh(r * 0.1, r * 0.1, 0, 0, '#3a3a78', 0.8)); form(c, kreis(0, 0, r * 0.035), '#2a2a60');
}, 1.6);
const rahmenbild = () => art('G rahmen', 900, 640, (c) => { // auf Sattel und Lenker gestellt
  c.translate(440, 330);
  const rohr = (p, b = 26, f = ['#2f7f86', '#a8f0e4', '#143c58']) => { form(c, limb(p, p.map(() => b / 2)), f[0], sh(-20, p[0][1] - b, 0, p[0][1] + b, f[1], 0.3)); const v = p.map(([x, y]) => [x - b * 0.12, y - b * 0.2]); strich(c, v, rgba(f[1], 0.75), b * 0.2); strich(c, p.map(([x, y]) => [x + b * 0.1, y + b * 0.28]), rgba(f[2], 0.7), b * 0.24); };
  const [B, S, KO, KU, R, G] = [[-40, -40], [-120, 170], [176, 150], [196, 92], [-270, -20], [290, -70]];
  rohr([[-126, 186], [-150, 252]], 16, ['#9a9cc8', '#ffffff', '#4a4a86']); // Sattelstütze
  rohr(R && [B, R], 18); rohr([S, R], 16); rohr([B, S], 26); rohr([S, KO], 26); rohr([B, KU], 30); rohr([KO, KU], 34);
  rohr([KU, [222, 20], G], 20); // Gabel
  rohr([KO, [168, 204]], 16, ['#9a9cc8', '#ffffff', '#4a4a86']);
  rohr([[168, 204], [250, 236], [300, 262], [262, 292]], 18, ['#23244f', '#8a88c4', '#0c0d2c']); // Lenker
  form(c, (q) => blob(q, [[-250, 262], [-190, 246], [-60, 250], [-40, 264], [-70, 284], [-200, 292], [-256, 284]]), '#5a3448', sh(-250, 240, -80, 270, '#d8908a', 0.7), sh(0, 296, 0, 270, '#24142c', 0.8)); // Sattel
  form(c, kreis(-40, -40, 54), '#8a8ec0', sh(-90, -90, 0, 0, '#ffffff', 0.8), sh(20, 20, -40, -40, '#3a3a78', 0.8)); for (let i = 0; i < 22; i++) { const a = (i / 22) * TAU; form(c, kreis(-40 + 57 * Math.cos(a), -40 + 57 * Math.sin(a), 6), '#8a8ec0'); } form(c, kreis(-40, -40, 34), '#23286a'); form(c, kreis(-40, -40, 15), '#c4c8ea');
  rohr([[-40, -40], [30, -140]], 17, ['#9a9cc8', '#ffffff', '#4a4a86']); form(c, rund(6, -168, 62, 22, 6), '#23244f', sh(6, -168, 30, -150, '#8a88c4', 0.8)); // Kurbel mit Pedal
  form(c, kreis(-270, -20, 13), '#c4c8ea'); form(c, kreis(290, -70, 12), '#c4c8ea');
}, 1.4);
const muffinblech = () => art('G muffinblech', 760, 330, (c) => {
  form(c, [[90, 40], [670, 40], [750, 270], [10, 270]], '#8d90bd', sh(700, 20, 200, 260, '#fff2dc', 0.85), sh(10, 290, 200, 100, '#3a3a78', 0.7));
  form(c, [[10, 270], [750, 270], [742, 294], [18, 294]], '#4a4a86');
  const w = wuerfel('G schrauben', 833, 400); let k = 0;
  for (let j = 0; j < 3; j++) for (let i = 0; i < 4; i++) {
    const v = (j + 0.5) / 3; const x = mix(mix(130, 78, v), mix(630, 682, v), i / 3); const y = mix(56, 258, v); const [rx, ry] = [mix(54, 74, v), mix(21, 31, v)];
    form(c, oval(x, y, rx + 6, ry + 5), '#d4d6ee', sh(x + rx, y - 20, x - 20, y, '#ffffff', 0.8)); form(c, oval(x, y + 3, rx, ry), '#34346e', sh(x - rx, y, x + 20, y, '#14143e', 0.8));
    const art7 = (i + j * 4) % 6;
    for (let n = 0; n < 9; n++) { const [px, py] = [x + (w[k++ % 400] - 0.5) * rx * 1.25, y + 6 + (w[k++ % 400] - 0.5) * ry * 0.9]; const a = w[k++ % 400] * 3; const g = mix(0.8, 1.1, v);
      c.save(); c.translate(px, py); c.rotate(a); const f = art7 % 2 ? '#e2b04a' : '#c8ccec'; const d = art7 % 2 ? '#8a5a2a' : '#6a6ca8';
      if (art7 < 2) { strich(c, [[-12 * g, 0], [12 * g, 0]], d, 8 * g); strich(c, [[-12 * g, -1], [12 * g, -1]], f, 5 * g); form(c, rund(-17 * g, -7 * g, 9 * g, 14 * g, 3), f, sh(0, 8, 0, 0, d, 0.7)); } else if (art7 < 4) { form(c, circlePts(0, 0, 10 * g, 6), f, sh(8, 8, 0, 0, d, 0.8)); form(c, kreis(0, 0, 4 * g), '#2a2a5c'); } else { form(c, kreis(0, 0, 8 * g), f, orb(-3, -3, 8 * g, '#ffffff', 0.9)); }
      c.restore(); }
  }
}, 1.4);
const garagenwand = () => memo('G garagenwand', () => plate(2500, 1500, (x, y) => clamp(0.1 + 0.86 * Math.exp(-(((x - 700) / 760) ** 2 + ((y - 560) / 560) ** 2)) - 0.05 * ((Math.floor(y / 84) % 2) * 0.5)), [[0, '#15174a'], [0.4, '#3e3a80'], [0.72, '#a8708a'], [1, '#f6bd92']], { grain: 0.35, seed: 832 }));
/** netz 0..1 = so weit ist das Spinnennetz gewebt · drehst = Drehung des Rads */
export function einzelteile(ctx, t, cam, { netz = 0, spinne = 0, dreh = 0, ohneRad = false }) {
  layer(ctx, cam, 0.75, (c) => { legt(c, garagenwand()); for (let i = 0; i < 9; i++) strich(c, [[-300, 40 + i * 84], [2200, 40 + i * 84]], rgba('#2a2560', 0.4), 4); 
    // an der Wand: der Umriss, wo das Rad früher hing
    for (const x of [470, 700]) { strich(c, [[x, 110], [x, 150], [x + 24, 166]], '#1a1a4c', 12); }
  });
  layer(ctx, cam, 1, (c) => {
    form(c, kasten(-400, 800, 2800, 700), '#7a5478', sh(300, 780, 1100, 1000, '#ffcf9e', 0.75), sh(2100, 900, 1300, 860, '#1a1a50', 0.85), sh(0, 1150, 0, 940, '#1a1748', 0.7));
    // das Rad lehnt an der Wand, sein Schatten daneben
    if (!ohneRad) {
      c.save(); c.globalAlpha *= 0.5; c.translate(RAD7.x + 90, RAD7.y + 34); form(c, (q) => { q.arc(0, 0, RAD7.r, 0, TAU); q.moveTo(RAD7.r * 0.86, 0); q.arc(0, 0, RAD7.r * 0.86, 0, TAU, true); }, '#1c1a50'); c.restore();
      c.save(); c.translate(RAD7.x, RAD7.y); c.rotate(dreh); c.drawImage(radbild(), -RAD7.r - 30, -RAD7.r - 30, 2 * RAD7.r + 60, 2 * RAD7.r + 60); c.restore();
      if (netz > 0) spinnennetz(c, t, netz, spinne);
    }
    form(c, oval(660, 842, 380, 22), rgba('#1c1648', 0.55));
    c.drawImage(rahmenbild(), 250, 208, 900, 640);
    // das zweite Rad liegt flach, Kette darüber
    c.save(); c.translate(1010, 906); c.transform(1, 0, 0, 0.26, 0, 0); form(c, kreis(20, 40, 262), rgba('#1c1648', 0.5)); c.drawImage(radbild(), -280, -280, 560, 560); c.restore();
    const kette = spline([[700, 890], [760, 860], [860, 868], [900, 900], [830, 926], [740, 920], [690, 900], [640, 930], [560, 950]], 60);
    for (const [x, y] of kette) { form(c, kreis(x, y + 2, 8), '#24244e'); form(c, kreis(x - 1, y, 5.5), '#b4b6da'); }
  });
  layer(ctx, cam, 1.16, (c) => {
    form(c, oval(300, 1026, 370, 34), rgba('#120f3c', 0.55));
    c.drawImage(muffinblech(), -50, 742, 670, 291);
    // Schraubenschlüssel
    c.save(); c.translate(960, 1000); c.rotate(-0.18); form(c, rund(-130, -14, 260, 28, 12), '#a9acd6', sh(0, -16, 0, 6, '#fff4e0', 0.9), sh(0, 16, 0, 0, '#4a4a86', 0.8)); form(c, (q) => { q.arc(150, 0, 40, 0.5, TAU - 0.5); q.lineTo(158, -8); q.lineTo(158, 8); q.closePath(); }, '#a9acd6', sh(130, -40, 160, 20, '#fff4e0', 0.9)); c.restore();
  });
  // Staub steht im Licht
  const w = wuerfel('G staub', 834, 200);
  layer(ctx, cam, 1.3, (c) => { c.save(); c.globalCompositeOperation = 'screen'; form(c, [[-200, -200], [420, -200], [1500, 1200], [300, 1200]], null, sh(-200, -200, 1200, 1100, '#c98a62', 0.35)); c.restore(); for (let i = 0; i < 46; i++) { const x = (1900 * w[i] + 30 * Math.sin(t * 0.5 + i) + t * 9) % 1960; const y = (1080 * w[i + 50] + 1100 - ((t * (6 + 10 * w[i + 100])) % 1100)) % 1080; form(c, kreis(x, y, 2 + 3.4 * w[i + 150]), rgba('#ffe6bc', (0.35 + 0.3 * Math.sin(t * 1.1 + i)) * clamp(1.2 - x / 1700))); } });
}
function spinnennetz(c, t, u, faellt) {
  const { x, y, r } = RAD7;
  const [mx, my] = [x - 0.36 * r, y - 0.36 * r];
  const arme = Array.from({ length: 11 }, (_, i) => { const a = -2.75 + i * 0.36 + 0.05 * Math.sin(i * 3); const l = r * (0.4 + 0.1 * Math.sin(i * 2.1)); return [mx + l * Math.cos(a), my + l * Math.sin(a)]; });
  const zug = 2 * Math.sin(t * 1.3);
  c.save(); c.beginPath(); c.arc(x, y, r * 0.86, 0, TAU); c.clip();
  const voll = Array.from({ length: 14 }, (_, i) => { const a = (i / 14) * TAU + 0.1; const l = r * (0.42 + 0.05 * Math.sin(i * 2.3)); return [mx + l * Math.cos(a), my + l * Math.sin(a) + zug]; });
  for (const [i, p] of voll.entries()) { const v = s2(lin(i * 0.03, 0.3 + i * 0.03, u)); strich(c, [[mx, my], [mix(mx, p[0], v), mix(my, p[1], v)]], rgba('#fff6e6', 0.85), 2.6); }
  for (let j = 1; j <= 8; j++) { const g = j / 9; const v = lin(0.3 + j * 0.06, 0.52 + j * 0.06, u); if (v <= 0) continue; const n = Math.round(v * 14); for (let i = 0; i < n; i++) { const [a, b] = [voll[i], voll[(i + 1) % 14]]; const A = [mix(mx, a[0], g), mix(my, a[1], g)]; const B = [mix(mx, b[0], g), mix(my, b[1], g)]; strich(c, spline([A, [(A[0] + B[0]) / 2 * 0.985 + mx * 0.015, (A[1] + B[1]) / 2 * 0.97 + my * 0.03], B], 8), rgba('#fff6e6', 0.7), 2.2); } }
  c.restore();
  if (faellt > 0) { const sy = my + 330 * faellt + 8 * Math.sin(t * 2); strich(c, [[mx + 30, my + 20], [mx + 30, sy]], rgba('#fff6e6', 0.8), 2.4); for (const s of [-1, 1]) for (let i = 0; i < 4; i++) strich(c, [[mx + 30, sy], [mx + 30 + s * 24, sy - 16 + i * 9], [mx + 30 + s * 32, sy + 2 + i * 12 + 2 * Math.sin(t * 6 + i)]], '#17123c', 3.6); form(c, oval(mx + 30, sy + 6, 13, 16), '#17123c', orb(mx + 25, sy, 10, '#8a78c4', 0.8)); }
}

// ════ 7.12, 7.13 · das Rad ist das Handrad der Wanne, die Fliesen sind die Zeit ════
export const HAHN7 = { x: 420, y: 566, g: 560 }; // Handrad: Mitte (420, 174), r 168
export const HANDRAD7 = [HAHN7.x, HAHN7.y - 0.7 * HAHN7.g, 0.3 * HAHN7.g];
const marke = (c, unter, y, text, a, farbe = '#eaf0ff') => { if (a <= 0) return; c.save(); c.globalAlpha *= a * (unter ? 0.62 : 1); strich(c, [[930, y], [930 + 860 * a, y]], unter ? '#8aa0dc' : farbe, 7); for (let i = 0; i < 9; i++) strich(c, [[940 + i * 104, y], [940 + i * 104, y - 16]], unter ? '#8aa0dc' : farbe, 4); form(c, rund(1430, y - 104, 366, 86, 12), unter ? '#5f7cc8' : '#f6efe2', sh(1800, y - 20, 1520, y - 90, unter ? '#3d58ac' : '#c9bfd6', 0.6));
  type(c, text, 1613, y - 38, { size: 68, align: 'center', color: unter ? '#24398c' : '#1c2468' }); c.restore(); };
export const MARKEN7 = { ganz: 838, zehn: 715, zwanzig: 592 };
/** pegel in px · strahl 0..1 · m = [ganz, zehn, zwanzig] 0..1 · dreh Handrad · haende [a, b] 0..1 */
export function halbebilanz(ctx, t, cam, { pegel, strahl = 0.5, m = [0, 0, 0], dreh = 0, haende = [0, 0], glanz = 0 }) {
  fliesenrand(ctx, t, cam, {
    pegel,
    schrift: (c, unter) => { marke(c, unter, MARKEN7.ganz, 'WHOLE PLAN', m[0]); marke(c, unter, MARKEN7.zehn, '+10 YEARS', m[1]); marke(c, unter, MARKEN7.zwanzig, '+20 YEARS', m[2]); },
    davor: (c) => {
      const [x, y, r] = HANDRAD7;
      halo(c, x, y, 520, '#ffd9a0', 0.32);
      hahn(c, HAHN7.x, HAHN7.y, HAHN7.g, { ansicht: 'vorn', auf: strahl, t, dreh, fall: Math.max(10, pegel - HAHN7.y + 6), licht: -1 });
      if (glanz > 0) halo(c, x, y, r * 1.6, P.g0, 0.5 * glanz);
      for (const [i, s] of [-1, 1].entries()) if (haende[i] > 0) {
        const w = dreh + (s < 0 ? Math.PI * 1.06 : -Math.PI * 0.06);
        const v = q4(haende[i]);
        const [hx, hy] = [x + r * 0.96 * Math.cos(w), y + r * 0.96 * Math.sin(w)];
        const weg = s < 0 ? [-420, 760] : [1180, -900];
        c.save(); c.translate(mix(weg[0], hx, v), mix(weg[1], hy, v));
        legHand(c, `rad ${s}`, 0, 0, 170, { look: s < 0 ? LOOK.yellow : LOOK.plum, pose: POSE.grip, side: s < 0 ? 'left' : 'right', yaw: 180, l: 1, r: 0.4, ...(s < 0 ? { elbow: [-3.6, 1.6] } : { roll: 200, elbow: [1.6, -3.4] }) }, 0, 5);
        c.restore();
      }
    },
  });
}

// ════ 7.14 bis 7.17 · dieselbe Person auf vier Fotos ════
export const FOTO7 = [[340, 1], [980, 1], [1720, 1], [2470, 1]].map(([x]) => ({ x, y: 420, w: 480, h: 600 }));
const ALT7 = [
  { h: 420, look: KIND, hair: 'short', y: 120 },
  { h: 640, look: { ...KIND, coat: LOOK.slate.coat }, hair: 'short', grau: 0.12 },
  { h: 640, look: { ...KIND, coat: ['#2f6a78', '#a4e0dc', '#14304c'], hair: '#8a86a8' }, hair: 'short', grau: 0.6 },
  { h: 610, look: { ...KIND, coat: ['#6a4a86', '#dcb8f0', '#2a1c4a'], hair: '#e4e0ee' }, hair: 'short', grau: 1 },
];
const fotobild = (i) => art(`G foto ${i}`, 480, 600, (c) => {
  const f = [['#8fb2e6', '#d8e6fb', '#4a62b4'], ['#e0a47c', '#ffe0b4', '#8a4a68'], ['#9ab0a8', '#e4ecd8', '#3f5a78'], ['#b494c4', '#f0d8ec', '#54407c']][i];
  form(c, kasten(0, 0, 480, 600), f[0], orb(190, 220, 420, f[1], 0.9), sh(480, 600, 240, 260, f[2], 0.8));
  if (i === 0) { form(c, kasten(0, 440, 480, 160), '#5a7ac0', sh(0, 430, 0, 520, '#c4d8fa', 0.6)); for (let k = 0; k < 4; k++) form(c, kasten(24 + k * 118, 60, 84, 120), '#dfeafc', sh(24 + k * 118, 60, 110 + k * 118, 180, '#ffffff', 0.7)); }
  if (i === 1) { form(c, (q) => blob(q, [[-20, 470], [120, 400], [260, 440], [400, 380], [520, 430], [520, 620, 1], [-20, 620, 1]]), '#a4586c', sh(0, 380, 0, 480, '#ffcf9a', 0.7)); }
  if (i === 2) { form(c, rund(40, 60, 150, 200, 6), '#5a7a88', sh(40, 60, 190, 260, '#c4d8d0', 0.6)); form(c, kasten(330, 0, 90, 600), '#6a8a90', sh(330, 0, 420, 0, '#c8dcd0', 0.6)); }
  if (i === 3) { form(c, kreis(380, 130, 70), '#ffe8c0'); form(c, (q) => blob(q, [[-20, 520], [200, 470], [500, 510], [520, 620, 1], [-20, 620, 1]]), '#6a4a86'); }
  const p = ALT7[i];
  personF(c, 240, p.h * 1.62 + 46 + (p.y ?? 0), p.h * 1.62, { t: 0, look: p.look, hair: p.hair, arms: 'down', nod: 0.05, turn: [0.15, -0.1, 0.12, -0.12][i], l: 1, r: 0.35 });
}, 1.3);
const fotorueck = () => art('G fotorueck', 480, 600, (c) => { form(c, kasten(0, 0, 480, 600), '#d9c2a0', sh(480, 600, 100, 100, '#9a7a7c', 0.7), sh(0, 0, 200, 200, '#f4e4c4', 0.7)); for (let k = 0; k < 3; k++) strich(c, [[60, 420 + k * 44], [420 - 60 * k, 420 + k * 44]], rgba('#7a5a6a', 0.4), 4); }, 1);
const flurwand = () => memo('G flurwand', () => plate(2500, 1500, (x, y) => clamp(0.14 + 0.8 * Math.exp(-(((x - 1000) / 900) ** 2 + ((y - 520) / 520) ** 2)) + 0.05 * (Math.floor(x / 62) % 2)), [[0, '#1e1c54'], [0.35, '#463c86'], [0.7, '#8a6a9c'], [1, '#e2b49c']], { grain: 0.3, seed: 840 }));
const ALTER7 = [['AGE 14', 'TODAY'], ['AROUND 50', 'WHOLE PLAN'], ['OVER 60', 'HALF THE PLAN'], ['ALMOST 80', 'HALF THE PLAN']];
/** dreh = Winkel des ersten Fotos 0 (Rückseite) .. 1 (vorn) · da[i] 0..1 = Foto hängt · schild[i] · hahn[i] 0..1 */
export function fotowand(ctx, t, cam, { dreh = 1, da = [1, 1, 1, 1], schild = [1, 1, 1, 1], plan = [0, 0, 0, 0], ohneErstes = false }) {
  layer(ctx, cam, 0.8, (c) => { for (let k = -1; k < 2; k++) c.drawImage(flurwand(), -290 + k * 2500, -210); });
  layer(ctx, cam, 1, (c) => {
    // eine Schiene, an der die Fotos hängen
    form(c, kasten(-1500, 62, 4600, 16), '#2a2766', sh(0, 60, 0, 72, '#d8a8a0', 0.8));
    form(c, kasten(-1500, 960, 4600, 300), '#2a2566', sh(0, 950, 0, 990, '#c08a94', 0.8));
    for (let i = 0; i < 4; i++) {
      const u = da[i];
      if (u <= 0 || (i === 0 && ohneErstes)) continue;
      const { x, y, w, h } = FOTO7[i];
      const kommt = i ? 1 - bk(clamp(u), 1.1) : 0;
      const pendel = 0.012 * Math.sin(t * 1.5 + i * 1.7) + (i ? 0.05 * ring((u - 0.7) * 1.2, 1.1, 2.2) : 0);
      c.save();
      c.translate(x, 70 - 900 * kommt); c.rotate(pendel);
      strich(c, [[-120, 0], [-120, y - h / 2 - 90]], '#1c1a50', 4); strich(c, [[120, 0], [120, y - h / 2 - 90]], '#1c1a50', 4);
      c.translate(0, y - 70);
      form(c, kasten(-w / 2 + 22, -h / 2 + 26, w + 20, h + 20), rgba('#141240', 0.42));
      const v = i === 0 ? dreh : 1;
      const sx = Math.max(0.03, Math.abs(Math.cos(Math.PI * (1 - v))));
      c.save(); c.scale(sx, 1); // das Foto dreht sich um seine Achse
      form(c, kasten(-w / 2 - 18, -h / 2 - 18, w + 36, h + 36), v > 0.5 ? '#f6ecd8' : '#cdb492', sh(-w / 2, -h / 2, w / 2, h / 2, '#fffaf0', 0.6), sh(w / 2 + 20, h / 2, 60, 0, '#b79a9c', 0.6));
      c.drawImage(v > 0.5 ? fotobild(i) : fotorueck(), -w / 2, -h / 2, w, h);
      if (sx < 0.98) form(c, kasten(-w / 2 - 18, -h / 2 - 18, w + 36, h + 36), rgba('#1c1850', 0.5 * (1 - sx)));
      c.restore();
      c.restore();
      const a = schild[i];
      if (a > 0) {
        c.save(); c.translate(x, 770 + 22 * (1 - a)); c.globalAlpha *= Math.min(1, a * 1.4);
        form(c, rund(-250, -48, 500, 96, 8), rgba('#141240', 0.4)); c.translate(-5, -7);
        form(c, rund(-250, -48, 500, 96, 8), i < 2 ? '#ffe2a4' : '#e8a85a', sh(-250, -48, 100, 48, '#fff6dc', 0.7), sh(250, 48, 40, 0, i < 2 ? '#c8924a' : '#9a5a3a', 0.65));
        type(c, ALTER7[i][0], 0, 27, { size: 82, align: 'center', color: '#231c50' });
        c.restore();
      }
      const b = plan[i];
      if (b > 0) { // ein kleiner Hahn sagt, welcher Plan
        const gx = x + (i === 1 ? 0 : 0);
        c.save(); c.globalAlpha *= Math.min(1, b * 2);
        type(c, ALTER7[i][1], gx, 868 + 14 * (1 - b), { size: 38, font: 'sans', weight: 700, sp: 5, align: 'center', color: i === 1 ? '#fff0cc' : '#ffcf98' });
        c.restore();
      }
    }
    // Hähne an der Wand: ganz zu, halb zu
    for (const [i, hx, auf] of [[1, 1330, 0], [3, 2095, 0.5]]) { const b = plan[i]; if (b > 0) hahn(c, hx, mix(-300, 640, bk(clamp(b), 1.2)), 300, { ansicht: 'vorn', auf: auf * s2(lin(0.75, 1, b)), t, fall: 330, licht: -1, dreh: i === 1 ? 1.5 * s2(b) : 0.6, tropfen: 0 }); }
  });
}

// ════ 7.18 · die Wand voller Griffe, einer gehört dem Kühlschrank ════
export const KS = { x: 740, y: 96, w: 440, h: 830 };
const griffflaeche = () => memo('G griffflaeche', () => plate(2500, 1500, (x, y) => clamp(0.12 + 0.6 * Math.exp(-(((x - 700) / 700) ** 2 + ((y - 420) / 620) ** 2))), [[0, '#12133f'], [0.4, '#2a2b6e'], [0.75, '#544a94'], [1, '#a5809c']], { grain: 0.35, seed: 850 }));
const griff = (c, art7, x, y, g) => {
  const [f, h, d] = ['#c89a4a', '#ffeab4', '#5a3a3a'];
  if (art7 === 0) { form(c, rund(x - 8 * g, y - 60 * g, 16 * g, 120 * g, 8 * g), f, sh(x - 8 * g, 0, x + 5 * g, 0, h, 0.9), sh(x + 9 * g, 0, x, 0, d, 0.7)); } else if (art7 === 1) { form(c, kreis(x, y, 20 * g), f, orb(x - 7 * g, y - 7 * g, 20 * g, h, 0.9), sh(x + 20 * g, y + 20 * g, x, y, d, 0.8)); } else if (art7 === 2) { form(c, rund(x - 12 * g, y - 10 * g, 84 * g, 18 * g, 9 * g), f, sh(0, y - 10 * g, 0, y + 4 * g, h, 0.9), sh(0, y + 9 * g, 0, y, d, 0.7)); form(c, kreis(x, y, 18 * g), f, orb(x - 6 * g, y - 6 * g, 18 * g, h, 0.9)); } else { strich(c, [[x - 34 * g, y - 8 * g], [x - 30 * g, y + 16 * g], [x + 30 * g, y + 16 * g], [x + 34 * g, y - 8 * g]], d, 14 * g); strich(c, [[x - 34 * g, y - 10 * g], [x - 30 * g, y + 13 * g], [x + 30 * g, y + 13 * g], [x + 34 * g, y - 10 * g]], f, 9 * g); }
};
const inhalt = () => art('G kuehlinhalt', 440, 830, (c) => {
  form(c, kasten(0, 0, 440, 830), '#cfe6f6', orb(220, 180, 520, '#ffffff', 0.95), sh(440, 830, 200, 500, '#6f9ed0', 0.7), sh(0, 830, 100, 600, '#6f9ed0', 0.6));
  for (const y of [210, 420, 640]) { form(c, kasten(14, y, 412, 12), '#f4fbff', sh(0, y + 14, 0, y, '#7aa4d0', 0.8)); }
  const flasche = (x, y, b, h, f, d) => form(c, (q) => blob(q, [[x - b / 2, y, 1], [x - b / 2, y - h * 0.55], [x - b * 0.22, y - h * 0.8], [x - b * 0.22, y - h, 1], [x + b * 0.22, y - h, 1], [x + b * 0.22, y - h * 0.8], [x + b / 2, y - h * 0.55], [x + b / 2, y, 1]]), f, sh(x - b / 2, 0, x, 0, '#ffffff', 0.8), sh(x + b / 2, 0, x, 0, d, 0.7));
  flasche(90, 210, 62, 160, '#ffffff', '#9ab8dc'); flasche(170, 210, 62, 160, '#ffffff', '#9ab8dc'); form(c, rund(250, 130, 130, 80, 10), '#f0b44a', sh(250, 120, 330, 200, '#fff0c0', 0.8), sh(380, 210, 300, 160, '#a8643a', 0.7));
  for (const [x, f, d] of [[70, '#7fb26a', '#2f6a5a'], [150, '#7fb26a', '#2f6a5a'], [330, '#e8925a', '#9a4a48']]) form(c, kreis(x, 380, 40), f, orb(x - 14, 366, 40, '#fff6d8', 0.6), sh(x + 40, 420, x, 380, d, 0.8));
  form(c, rund(200, 330, 80, 90, 8), '#6a86d0', sh(200, 330, 260, 400, '#d4e0ff', 0.8)); form(c, rund(40, 540, 170, 100, 12), '#b48ac4', sh(40, 540, 140, 620, '#f4dcff', 0.7)); flasche(290, 640, 70, 170, '#5a9a8a', '#1f4a5a'); flasche(370, 640, 58, 140, '#e2b04a', '#8a5a3a');
  form(c, rund(22, 670, 396, 140, 12), rgba('#eaf6ff', 0.75), sh(0, 670, 0, 760, '#ffffff', 0.7), sh(0, 812, 0, 740, '#7aa4d0', 0.6)); for (const [x, f] of [[90, '#d8745a'], [160, '#7fb26a'], [240, '#e8925a'], [320, '#7fb26a'], [380, '#d8745a']]) form(c, kreis(x, 770, 30), rgba(f, 0.55));
}, 1.4);
/** Die Tür, Angel rechts. w = Winkel 0..~2 */
function kuehltuer(c, w, { hell = 1 } = {}) {
  const { x, y, w: b, h } = KS;
  const an = x + b;
  const fern = 1 + 0.32 * Math.sin(w);
  const fx = an - b * Math.cos(w) * fern;
  const [y0, y1] = [y - (fern - 1) * h * 0.46, y + h + (fern - 1) * h * 0.4];
  const innen = w > Math.PI / 2;
  form(c, [[fx, y0], [an, y], [an, y + h], [fx, y1]], innen ? '#d6e6f6' : '#4a52a0', ...(innen ? [sh(an, 0, fx, 0, '#ffffff', 0.7)] : [sh(fx, 0, an, 0, '#a9b2ec', 0.55 + 0.2 * hell), sh(an, y1, an - 200, y + 200, '#1c1e58', 0.7), sh(fx, y1, fx, y1 - 300, '#1c1e58', 0.4)]));
  const dick = 30 * Math.sin(Math.min(w, Math.PI / 2));
  if (!innen && dick > 1) form(c, [[fx, y0], [fx - dick, y0 + 8], [fx - dick, y1 - 8], [fx, y1]], '#e8f4ff', sh(fx - dick, 0, fx + 6, 0, '#8fb4dc', 0.7));
  if (innen) for (const v of [0.3, 0.6, 0.85]) form(c, [[mix(an, fx, 0.12), mix(y, y0, 0.12) + v * h], [mix(an, fx, 0.95), mix(y0, y1, v)], [mix(an, fx, 0.95), mix(y0, y1, v) + 34], [mix(an, fx, 0.12), mix(y, y0, 0.12) + v * h + 30]], '#9cbce0', sh(0, y + v * h - 10, 0, y + v * h + 34, '#ffffff', 0.6));
  const gx = mix(fx, an, 0.13);
  if (!innen) { strich(c, [[gx, y + 270], [gx, y + 610]], '#22245c', 34); strich(c, [[gx - 4, y + 270], [gx - 4, y + 610]], '#d2d6f2', 24); strich(c, [[gx - 9, y + 278], [gx - 9, y + 602]], '#ffffff', 6); }
  return [gx, y + 440];
}
/** fahrt 0..1 = die Hand kommt · auf = Winkel der Tür · weg 0..1 = die Hand geht wieder */
export function griffwand(ctx, t, cam, { fahrt = 0, auf = 0, weg = 0 }) {
  const licht = clamp(auf / 0.5);
  layer(ctx, cam, 1, (c) => {
    legt(c, griffflaeche());
    const w = wuerfel('G griffe', 851, 200);
    // lauter Schranktüren, jede mit eigenem Griff
    for (let j = 0; j < 4; j++) for (let i = -5; i < 5; i++) {
      const [bx, by, bw, bh] = [i < 0 ? KS.x - 36 + i * 226 : KS.x + KS.w + 36 + i * 226 - 6, -190 + j * 290 - 14, 206, 270];
      const n = (i + 5) * 4 + j;
      const g4 = Math.floor(w[n + 60] * 3.99);
      form(c, rund(bx, by, bw, bh, 8), mixHex('#2c2d72', '#4a4590', Math.round(w[n] * 4) / 4), sh(bx - 10, by - 10, bx + 90, by + 90, '#a084ac', 0.55), sh(bx + bw, by + bh, bx + 40, by + 70, '#10113c', 0.75), ...(licht > 0 ? [sh(bx < KS.x ? bx + bw + 60 : bx - 60, 0, bx < KS.x ? bx - 60 : bx + bw + 60, 0, '#cfe8ff', 0.55 * licht * clamp(1.25 - Math.abs(bx + bw / 2 - 960) / 900))] : []));
      form(c, rund(bx + 20, by + 22, bw - 40, bh - 44, 5), null, sh(bx + 20, by + 20, bx + 60, by + 60, '#10113c', 0.4), sh(bx + bw - 20, by + bh - 22, bx + bw - 60, by + bh - 60, '#9a86c4', 0.3));
      griff(c, g4, bx + (g4 === 3 ? bw / 2 : g4 === 2 ? bw - 92 : bw - 44), by + (g4 === 3 ? 70 : bh / 2), 1);
    }
    form(c, kasten(-500, 946, 2920, 600), '#1b1b52', sh(0, 1300, 0, 1000, '#090a2c', 0.8));
    form(c, rund(KS.x - 14, KS.y - 14, KS.w + 28, KS.h + 34, 14), '#1a1b52');
    c.drawImage(inhalt(), KS.x, KS.y, KS.w, KS.h);
    if (licht > 0) { halo(c, 960, 460, 1000, '#cfe9ff', 0.6 * licht, { flat: 0.8 }); form(c, [[KS.x, 948], [KS.x + KS.w, 948], [1560, 1300], [330, 1300]], rgba('#d8eeff', 0.55 * licht)); }
    const [gx, gy] = kuehltuer(c, auf, { hell: licht });
    if (fahrt > 0 && weg < 1) {
      const v = q4(fahrt); const z = s2(weg);
      const [hx, hy] = [mix(mix(1500, gx, v), 1560, z) + 5 * Math.sin(t * 1.2), mix(mix(1480, gy, v), 1500, z)];
      legHand(c, 'kuehlgriff', hx + 26, hy, 400, { look: LOOK.yellow, pose: POSE.grip, side: 'right', yaw: 178, l: 1, r: 0.3, elbow: [1.25, 2.6] }, 0, 3);
    }
  });
}

// ════ 7.19 · hinter dem Kühlschrank, dann mit dem Gas hinauf bis zum Schirm am Himmel ════
export const HIMMEL7 = { schirm: -1760, loch: 1090, sonne: [1090, -2095, 150], dach: -770, du: [1120, -750] };
const schlange = () => { const p = []; for (let i = 0; i < 9; i++) { const y = 190 + i * 74; const [von, bis] = i % 2 ? [520, 1330] : [1330, 520]; p.push([von, y], [bis, y]); if (i < 8) for (let k = 1; k < 9; k++) { const a = -Math.PI / 2 + (Math.PI * k) / 9; p.push([bis + (i % 2 ? 1 : -1) * 37 * Math.cos(a), y + 37 + 37 * Math.sin(a)]); } } return p; };
const rohrweg = () => memo('G rohrweg', () => resample(schlange(), 800).slice(0, 711));
const nachthimmel = () => memo('G nachthimmel', () => plate(1000, 1100, (x, y) => clamp(1 - y / 1000 + 0.08 * Math.sin(x * 0.01)), [[0, '#2a2b70'], [0.35, '#1a2066'], [0.62, '#24409a'], [0.72, '#6a6ab8'], [0.86, '#e09a70'], [1, '#ffd890']], { grain: 0.3, seed: 860 }));
/** fluss = so weit läuft das Mittel (s) · gas 0..1 = es steigt auf · loch 0..1 = gefressen · strahl 0..1 */
export function kuehlwelt(ctx, t, cam, { gas = 0, loch = 0, strahl = 0, duckt = 0 }) {
  flaeche(ctx, '#1a2066');
  layer(ctx, cam, 1, (c) => {
    c.drawImage(nachthimmel(), -1400, -3100, 4720, 3100);
    const w = wuerfel('G obenstern', 861, 300);
    for (let i = 0; i < 90; i++) { const y = -1650 + 1000 * w[i]; c.fillStyle = rgba('#eef2ff', (0.3 + 0.5 * w[i + 90]) * (0.75 + 0.25 * Math.sin(t * 1.8 + i))); const g = 3 + 3 * w[i + 180]; c.fillRect(-900 + 3700 * w[(i * 7) % 300], y, g, g); }
    // die Sonne über dem Schirm
    const [sx, sy, sr] = HIMMEL7.sonne;
    halo(c, sx, sy, 1500, '#ffd27a', 0.85); form(c, kreis(sx, sy, sr), '#fff4d0', orbIn(sx, sy, sr, '#ffc25a', 0.7));
    // der Schirm: eine dünne helle Haut quer über den Himmel, sie wirft die Strahlen zurück
    const hoch = (x) => HIMMEL7.schirm + ((x - 1000) / 2300) ** 2 * 260 + 6 * Math.sin(x * 0.004 + t);
    const halb = 330 * loch;
    for (let i = 0; i < 13; i++) { const x = -500 + i * 265; if (Math.abs(x - HIMMEL7.loch) < halb + 30) continue; const y = hoch(x); const v = (t * 0.8 + i * 0.37) % 1; const a = [mix(sx, x, 0.18), mix(sy, y, 0.18)]; const p = (q) => [mix(a[0], x, q), mix(a[1], y - 30, q)]; strich(c, [p(v * 0.8), p(v * 0.8 + 0.2)], rgba('#ffe9a8', 0.75 * Math.sin(Math.PI * v)), 9); if (v > 0.7) halo(c, x, y - 20, 110, '#fff2c4', 0.8 * Math.sin((Math.PI * (v - 0.7)) / 0.3)); }
    if (strahl > 0 && halb > 20) { // der Kegel kommt aus der Sonne, geht durch das Loch und wird nach unten breiter und weicher
      const kegel = soft('G sonnenkegel', 2000, 2320, (k) => {
        const g = k.createLinearGradient(0, 0, 0, 2300); for (const [q, v] of [[0, 0.9], [0.16, 0.8], [0.55, 0.55], [0.8, 0.3], [1, 0]]) g.addColorStop(q, `rgba(255,214,130,${v})`);
        k.fillStyle = g; k.beginPath(); k.moveTo(890, 0); k.lineTo(1110, 0); k.lineTo(1290, 335); k.lineTo(1800, 2300); k.lineTo(200, 2300); k.lineTo(710, 335); k.closePath(); k.fill();
      }, 22);
      c.save(); c.globalCompositeOperation = 'screen'; c.globalAlpha *= strahl; const kb = 2000 * loch; c.drawImage(kegel, HIMMEL7.loch - kb / 2, sy, kb, 2320); c.restore();
    }
    for (const s of [-1, 1]) {
      const kante = HIMMEL7.loch + s * halb;
      const biss = Array.from({ length: 9 }, (_, i) => [kante + s * (halb > 4 ? 26 + 30 * Math.sin(i * 2.4 + s + t * 0.7) : 0), hoch(kante) - 40 + i * 10]);
      const aussen = Array.from({ length: 24 }, (_, i) => mix(kante + s * 30, s < 0 ? -1400 : 3300, i / 23));
      const um = [...biss, ...aussen.map((x) => [x, hoch(x) + 40]), ...aussen.map((x) => [x, hoch(x) - 40]).reverse()];
      form(c, um, '#6fa4f0', sh(0, HIMMEL7.schirm - 50, 0, HIMMEL7.schirm + 20, '#eaf6ff', 0.95), sh(0, HIMMEL7.schirm + 90, 0, HIMMEL7.schirm, '#2f56b8', 0.6));
      halo(c, kante + s * 300, hoch(kante + s * 300), 620, '#8fc4ff', 0.35, { flat: 0.2 });
    }
    // das Haus im Schnitt: Dach, Schornstein, du
    form(c, [[-300, -250], [960, HIMMEL7.dach - 60], [2220, -250], [2220, -120], [-300, -120]], '#3a2f6e', sh(960, HIMMEL7.dach - 80, 700, -300, '#a878a0', 0.6 + 0.3 * strahl), sh(2220, 0, 1500, -200, '#17164a', 0.7));
    for (let i = 1; i < 5; i++) strich(c, [[960 - 252 * i, HIMMEL7.dach - 60 + 104 * i], [960 + 252 * i, HIMMEL7.dach - 60 + 104 * i]].map(([x, y]) => [x, y + 12]), rgba('#17164a', 0.5), 7);
    form(c, kasten(1360, -870, 120, 270), '#4a3a7a', sh(1360, 0, 1440, 0, '#c08aa0', 0.7)); form(c, kasten(1346, -890, 148, 30), '#5a4a8a');
    personF(c, ...HIMMEL7.du, 230, { t, look: LOOK.yellow, nod: 0.9 - 0.9 * duckt, turn: 0.2, arms: duckt > 0.3 ? 'reach' : 'down', raise: 0.55 * s2(duckt), l: 0.6 + 0.4 * strahl, r: 0.6 + 0.4 * strahl });
    // die Küche dahinter: die Rückseite des Kühlschranks
    form(c, kasten(-300, -126, 2520, 1500), '#1c1d58', sh(960, 300, 1900, 900, '#3a3680', 0.8), sh(-300, 0, 500, 0, '#0c0d34', 0.8));
    form(c, rund(400, 40, 1070, 960, 26), '#0d0f3a'); form(c, rund(424, 64, 1022, 912, 18), '#262a68', sh(424, 64, 900, 600, '#5a62b0', 0.6), sh(1446, 976, 900, 500, '#0c0e38', 0.8));
    for (let i = 0; i < 26; i++) strich(c, [[470 + i * 36, 130], [470 + i * 36, 850]], rgba('#0f1142', 0.75), 6);
    const p = rohrweg();
    strich(c, p.map(([x, y]) => [x + 9, y + 13]), rgba('#07092c', 0.7), 34); strich(c, p, '#8a4a3a', 34); strich(c, p, '#c87a4e', 25); strich(c, p.map(([x, y]) => [x - 2, y - 7]), '#ffd6a0', 6);
    for (let k = 0; k < 13; k++) { const v = ((t * 0.16 + k / 13) % 1); const i = Math.floor(v * 680); strich(c, p.slice(i, i + 26), rgba('#b6fbe4', 0.9), 11); const [hx, hy] = p[i + 13]; halo(c, hx, hy, 90, '#8ff0d8', 0.55 * Math.min(1, 10 * v, 10 * (1 - v))); }
    form(c, rund(820, 862, 280, 130, 50), '#1a1c50', sh(820, 860, 1000, 960, '#6a72c0', 0.8)); // Verdichter
    // Leck und Gas
    if (gas > 0) {
      const weg = [[1345, 226], [1430, 120], [1420, -260], [1420, -880], [1330, -1250], [HIMMEL7.loch + 40, HIMMEL7.schirm + 60]];
      const bahn = memo('G gasbahn', () => spline(weg, 200));
      const q = soft('G gaswolke', 160, 160, (g) => form(g, kreis(80, 80, 46), '#c8f8e4'), 14);
      for (let k = 0; k < 70; k++) { const v = ((k / 70 + t * 0.22) % 1); if (v > gas * 1.15) continue; const [x, y] = bahn[Math.floor(v * 199)]; const g = 60 + 190 * v; c.save(); c.globalAlpha *= 0.5 * (1 - 0.4 * v) * clamp((gas * 1.15 - v) * 8); c.drawImage(q, x + 60 * v * Math.sin(k * 2.4 + t) - g / 2, y + 30 * v * Math.cos(k * 1.7) - g / 2, g, g); c.restore(); }
      halo(c, 1345, 226, 120, '#d8fff0', 0.8 * Math.min(1, 5 * gas));
    }
  });
}

// ════ 7.20, 7.21, 7.25 · die Menge hält den Himmel wie ein Sprungtuch, zwei Plätze sind leer ════
export const TUCH = { x: 960, y: 262, rx: 430, ry: 104, bx: 960, by: 736, brx: 760, bry: 96 };
const LEUTE7 = Array.from({ length: 16 }, (_, i) => (i / 16) * TAU + 0.2);
const LUECKE = { china: 6, indien: 1 }; // vorn links, vorn rechts
const tuchhimmel = () => memo('G tuchhimmel', () => plate(2500, 1500, (x, y) => clamp(0.16 + 0.55 * Math.exp(-(((x - 1250) / 900) ** 2 + ((y - 900) / 420) ** 2)) + 0.24 * lin(200, 900, y)), [[0, '#14185a'], [0.35, '#2d3f9a'], [0.65, '#6a72c4'], [0.85, '#d8a49c'], [1, '#ffd9a4']], { grain: 0.3, seed: 870 }));
/** offen 0..1 = Größe des Lochs · zug = Ruck am Tuch · da = { china, indien } 0..1 · schild 0..1 */
export function sprungtuch(ctx, t, cam, { offen = 1, zug = 0, da = { china: 0, indien: 0 }, schild = 0, kommt = 1, boden = true }) {
  layer(ctx, cam, 0.5, (c) => legt(c, tuchhimmel()));
  layer(ctx, cam, 1, (c) => {
    const [rx, ry] = [TUCH.rx * offen, TUCH.ry * offen];
    if (boden) form(c, (q) => blob(q, [[-600, 1500, 1], [-600, 700], [200, 672], [960, 662], [1700, 672], [2500, 700], [2500, 1500, 1]]), '#3a3a86', sh(960, 640, 960, 900, '#c08ca4', 0.7), sh(960, 1200, 960, 900, '#12133f', 0.85));
    halo(c, TUCH.bx, TUCH.by + 6, 640, '#ffdf9c', 0.85 * offen, { flat: 0.2 });
    // der Himmel selbst: eine leuchtende Haut mit einem Loch
    c.save();
    c.beginPath(); c.rect(-600, -600, 3200, 1100); c.ellipse(TUCH.x, TUCH.y, Math.max(1, rx), Math.max(1, ry), 0, 0, TAU, true); c.clip();
    const g = c.createLinearGradient(0, -100, 0, 470); g.addColorStop(0, 'rgba(58,104,206,1)'); g.addColorStop(0.55, 'rgba(110,164,240,.95)'); g.addColorStop(0.78, 'rgba(176,212,255,.55)'); g.addColorStop(1, 'rgba(176,212,255,0)'); c.fillStyle = g; c.fillRect(-600, -600, 3200, 1100);
    for (let i = 0; i < 24; i++) { const a = (i / 24) * TAU + 0.05; strich(c, [[TUCH.x + rx * 1.02 * Math.cos(a), TUCH.y + ry * 1.02 * Math.sin(a)], [TUCH.x + (rx + 900) * Math.cos(a), TUCH.y + (ry + 260) * Math.sin(a) - 20]], rgba('#e4f1ff', 0.22), 10); }
    c.restore();
    if (offen > 0.02) {
      form(c, (q) => q.ellipse(TUCH.x, TUCH.y, rx, ry, 0, 0, TAU), '#ffe2a0', orb(TUCH.x, TUCH.y, rx, '#fffbe8', 0.95));
      form(c, [[TUCH.x - rx, TUCH.y], [TUCH.x + rx, TUCH.y], [TUCH.bx + 520 * offen, TUCH.by + 40], [TUCH.bx - 520 * offen, TUCH.by + 40]], null, sh(0, TUCH.y - 10, 0, TUCH.by + 60, '#ffe2a0', 0.62));
    }
    const rand = (a) => [TUCH.x + rx * Math.cos(a), TUCH.y - ry * Math.sin(a)]; // von unten gesehen: was hinten liegt, liegt tiefer im Bild
    const ort = (i) => { const a = LEUTE7[i]; const v = (Math.sin(a) + 1) / 2; return { x: TUCH.bx + TUCH.brx * Math.cos(a), y: TUCH.by + TUCH.bry * Math.sin(a), h: mix(210, 330, v), a, v }; };
    const praes = (i) => (i === LUECKE.china ? da.china : i === LUECKE.indien ? da.indien : 1);
    const griffort = (i) => { const o = ort(i); const z = 10 * zug * Math.sin(t * 5 + i * 1.3); return [o.x, o.y - o.h * 1.0 + z]; };
    const folge = LEUTE7.map((_, i) => i).sort((a, b) => ort(a).y - ort(b).y);
    const bahn = (i) => { // Tuchbahn zwischen Person i und i + 1
      const j = (i + 1) % 16; const [pi, pj] = [praes(i), praes(j)];
      const A = rand(LEUTE7[i]); const B = rand(LEUTE7[j]);
      const los = (n) => { const o = ort(n); return [mix(A[0], B[0], 0.5) * 0.35 + o.x * 0.65 + 26 * Math.sin(t * 2.3 + n), o.y - o.h * 1.42 + 22 * Math.sin(t * 3.1 + n)]; };
      const f = (n, p) => { const g = griffort(n); const l = los(n); return [mix(l[0], g[0], p), mix(l[1], g[1], p)]; };
      const [gi, gj] = [f(i, s2(pi)), f(j, s2(pj))];
      const u = [(gi[0] + gj[0]) / 2, (gi[1] + gj[1]) / 2 - 34];
      const vorn = Math.sin(LEUTE7[i]) + Math.sin(LEUTE7[j]) > 0;
      const p = (q) => { q.moveTo(...A); q.lineTo(...gi); q.quadraticCurveTo(u[0], u[1], ...gj); q.lineTo(...B); q.closePath(); };
      if (vorn) form(c, p, rgba('#a9ccff', 0.1)); else form(c, p, rgba('#5a8ce6', 0.7), sh(A[0], TUCH.y + ry, u[0], u[1], '#e4f1ff', 0.7), ...(vorn ? [] : [sh(gj[0], gj[1], (gi[0] + gj[0]) / 2, gi[1] - 60, '#2c4aa8', 0.5)]));
      strich(c, [A, gi], rgba('#eef7ff', 0.75), 4);
      c.beginPath(); c.moveTo(...gi); c.quadraticCurveTo(u[0], u[1], ...gj); c.strokeStyle = rgba('#f4faff', 0.9); c.lineWidth = 6; c.stroke();
    };
    const mann = (i) => {
      const o = ort(i); const p = praes(i);
      const rein = 1 - s2(clamp(p / 0.6)); // China und Indien laufen von außen heran
      if (p <= 0) return;
      const x = o.x + (o.x < 960 ? -1 : 1) * 900 * rein; const hoch = s2(clamp((p - 0.55) / 0.45));
      const m = MENGE[(i * 5) % MENGE.length];
      const k = i === 3 ? LOOK.yellow : m.look;
      const zz = 0.05 * zug * Math.sin(t * 5 + i * 1.3);
      schatten(c, x, o.y, o.h, (x - 960) / 1600, 0.3, '#191a4c', 0.5);
      const arm = armMix(ARM.haengt, [[190, -850 + 300 * zz], [70, -1010 + 300 * zz], -1.5], hoch * kommt);
      mensch(c, k, x, o.y, o.h, { t: t + i, hair: m.hair, back: o.v > 0.5 ? 1 : 0, nod: o.v > 0.5 ? 0 : 0.7 * kommt, links: arm, rechts: arm, l: x > 960 ? 1 : 0.4, r: x > 960 ? 0.4 : 1, amp: rein > 0 && rein < 1 ? 1 : 0, ph: rein * 4 });
    };
    const hinten = folge.filter((i) => ort(i).v <= 0.5); const vorne = folge.filter((i) => ort(i).v > 0.5);
    for (let i = 0; i < 16; i++) if (Math.sin(LEUTE7[i]) + Math.sin(LEUTE7[(i + 1) % 16]) <= 0) bahn(i);
    hinten.forEach(mann);
    for (let i = 0; i < 16; i++) if (Math.sin(LEUTE7[i]) + Math.sin(LEUTE7[(i + 1) % 16]) > 0) bahn(i);
    vorne.forEach(mann);
    if (schild > 0) for (const [n, name, d] of [[LUECKE.china, 'CHINA', da.china], [LUECKE.indien, 'INDIA', da.indien]]) {
      const o = ort(n); const v = s2(clamp(schild * 2 - (name === 'INDIA' ? 1 : 0)));
      if (v <= 0) continue;
      c.save(); c.translate(o.x, o.y + 4);
      halo(c, 0, 0, 190, '#ffd48a', 0.9 * v, { flat: 0.3 });
      form(c, oval(0, -6, 118 * v, 20 * v), stufe('#ffe6b0', '#ffd070', d), sh(0, -24, 0, 24, '#fff8e0', 0.8));
      strich(c, circlePts(0, 0, 118 * v, 60)  .map(([x, y]) => [x, y * 0.17 - 6]), '#a8623c', 4, { zu: true });
      c.restore();
    }
    if (schild > 0) for (const [n, name] of [[LUECKE.china, 'CHINA'], [LUECKE.indien, 'INDIA']]) { const v = s2(clamp(schild * 2 - (name === 'INDIA' ? 1 : 0))); const o = ort(n); type(c, name, o.x, 864 + 18 * (1 - v), { size: 74, align: 'center', color: '#fffaf0', a: v }); }
  });
}

// ════ 7.26 · der Ring schließt sich um die ganze Erde ════
/** zu 0..1 = der Ring wird voll · hell 0..1 = die Haut leuchtet */
export function erdring(ctx, t, cam, { zu = 1, hell = 1 }) {
  layer(ctx, cam, 0.25, (c) => { c.drawImage(weltall(), -290, -210); const w = wuerfel('G sterne', 821, 260); for (let i = 0; i < 80; i++) { c.fillStyle = rgba('#f4ecff', (0.3 + 0.6 * w[i + 160]) * (0.7 + 0.3 * Math.sin(t * 1.6 + i))); const g = 1.6 + 2 * w[i + 100]; c.fillRect(-200 + 2300 * w[i], -100 + 1200 * w[i + 80], g, g); } });
  layer(ctx, cam, 1, (c) => {
    const [x, y, r] = [960, 560, 300];
    const R = r + 172;
    halo(c, x, y, R * 1.55, '#7fb0ff', 0.75 * hell);
    const bogen = Math.PI * zu;
    if (zu > 0) for (const [d, b, f, a] of [[0, 34, '#5a92ea', 0.85], [-6, 14, '#e6f4ff', 0.95]]) { c.save(); c.beginPath(); c.arc(x, y, R + d, -Math.PI / 2 - bogen, -Math.PI / 2 + bogen); c.strokeStyle = rgba(f, a); c.lineWidth = b; c.lineCap = 'round'; c.stroke(); c.restore(); }
    c.save(); c.translate(x, y); c.rotate(0.03 * t); const k = r / ERDE.r; c.drawImage(erdkugel(), -560 * k, -560 * k, 1120 * k, 1120 * k); c.restore();
    const n = 34;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * TAU; const v = Math.abs(a > Math.PI ? a - TAU : a) / Math.PI;
      const u = s2(clamp((zu * 1.1 - v) / 0.1));
      if (u <= 0) continue;
      const m = MENGE[(i * 7) % MENGE.length];
      c.save(); c.translate(x + r * Math.sin(a), y - r * Math.cos(a)); c.rotate(a);
      const arm = armMix(ARM.haengt, [[176, -850], [86, -1030], -1.4], u);
      mensch(c, i === 0 ? LOOK.yellow : m.look, 0, 30 * (1 - u) + 4, 152, { t: t + i, hair: m.hair, links: arm, rechts: arm, l: 1, r: 1, nod: 0.5 });
      c.restore();
    }
  });
}

// ════ 7.22, 7.23 · der Laden mit den Röhrenfernsehern, jemand fragt dich ════
const TV = { x: [250, 700, 1150, 1600], y: [190, 520], w: 410, h: 290 };
export const TVFELD = [TV.x[1], TV.y[0], 330, 232]; // auf diesem Schirm läuft vorher das Loch im Himmel
const gehaeuse = () => art('G roehre', 440, 320, (c) => { form(c, rund(6, 10, 428, 300, 26), '#6a4a4a', sh(0, 0, 260, 200, '#e8b48a', 0.7), sh(440, 320, 200, 120, '#241a44', 0.8)); form(c, rund(26, 26, 344, 258, 40), '#141436'); for (let i = 0; i < 2; i++) form(c, kreis(402, 70 + i * 52, 16), '#d8b48a', sh(390, 60 + i * 52, 412, 84 + i * 52, '#fff0cc', 0.8), sh(420, 90 + i * 52, 400, 70 + i * 52, '#5a3a4a', 0.8)); for (let i = 0; i < 5; i++) form(c, rund(388, 180 + i * 17, 30, 7, 3), '#2a1f44'); }, 1.3);
const ladenwand = () => memo('G ladenwand', () => plate(2500, 1500, (x, y) => clamp(0.16 + 0.55 * Math.exp(-(((x - 1250) / 900) ** 2 + ((y - 600) / 500) ** 2))), [[0, '#1a1546'], [0.4, '#4a2f68'], [0.75, '#94566e'], [1, '#d89a80']], { grain: 0.35, seed: 880 }));
/** himmel(c) zeichnet das Bild auf dem einen Schirm · zuckt 0..1 Schultern · halb 0..1 = HALF · mikro 0..1 */
export function tvladen(ctx, t, cam, { zuckt = 0, halb = 0, mikro = 0, nurKlein = 1 }) {
  layer(ctx, cam, 0.9, (c) => {
    legt(c, ladenwand());
    for (const y of TV.y) form(c, kasten(-400, y + 162, 2800, 22), '#5a3a5c', sh(0, y + 160, 0, y + 176, '#f0b48c', 0.8));
    for (const [j, y] of TV.y.entries()) for (const [i, x] of TV.x.entries()) {
      const n = j * 4 + i;
      const v = s2(clamp(halb * 2.2 - 0.16 * Math.abs(i - 1.5) - 0.12 * j));
      c.drawImage(gehaeuse(), x - 220, y - 160, 440, 320);
      c.save(); c.beginPath(); c.roundRect(x - 188, y - 128, 332, 246, 36); c.clip();
      const cx = x - 22; const cy = y - 5;
      form(c, kasten(x - 190, y - 130, 340, 250), v > 0.5 ? '#ffd9a0' : '#7fb4d8', orb(cx, cy, 240, v > 0.5 ? '#fff6dc' : '#dff2fa', 0.9), sh(x + 160, y + 130, cx, cy, v > 0.5 ? '#c8825a' : '#2f5c9a', 0.6));
      const klapp = Math.abs(Math.cos(Math.PI * v));
      if (klapp > 0.02) { c.save(); c.translate(cx, cy); c.scale(1, klapp);
        if (v < 0.5) { const arm = armMix(ARM.haengt, [[176, -640], [286, -700], -0.6], zuckt); mensch(c, LOOK.yellow, (n % 3 - 1) * 14, 400 - 24 * zuckt * 0.3, 500, { t: t - 0.1, links: arm, rechts: arm, nod: 0.12, turn: 0.3 * (1 - zuckt), l: 0.6, r: 0.9 }); } else type(c, 'HALF', 0, 46, { size: 132, align: 'center', color: '#2a2058' });
        c.restore(); }
      for (let k = 0; k < 14; k++) { c.fillStyle = rgba('#0c1440', 0.12); c.fillRect(x - 190, y - 128 + k * 18 + ((t * 26) % 18), 340, 6); }
      c.restore();
      halo(c, cx, cy, 300, v > 0.5 ? '#ffd9a0' : '#a8d8f4', 0.35);
    }
    form(c, kasten(-400, 704, 2800, 900), '#3a2558', sh(960, 690, 960, 900, '#a8687a', 0.7), sh(0, 1100, 0, 900, '#140f38', 0.8));
  });
  layer(ctx, cam, 1.12, (c) => {
    // du stehst davor, von hinten, die Schultern gehen hoch
    const arm = armMix(ARM.haengt, [[176, -640], [300, -716], -0.6], zuckt);
    schatten(c, 960, 1130, 700, 0, 0.3, '#140f38', 0.6);
    mensch(c, LOOK.yellow, 960, 1130 - 10 * zuckt, 690, { t, back: 1, away: 1, links: arm, rechts: arm, l: 0.9, r: 0.9 });
    if (mikro > 0) { const m = q4(mikro); const [hx, hy] = [mix(-420, 610, m) + 6 * Math.sin(t * 1.3), mix(980, 640, m) + 5 * Math.sin(t * 1.7)];
      const d = -0.16; c.save(); c.translate(hx, hy); c.rotate(d); form(c, rund(-150, -17, 230, 34, 14), '#22224e', sh(0, -18, 0, 6, '#a8b4ec', 0.8)); form(c, kreis(112, 0, 46), '#3a3a70', orb(98, -18, 48, '#dfe6ff', 0.9), sh(150, 40, 110, 0, '#101034', 0.8)); form(c, rund(60, -26, 24, 52, 8), '#e2b04a', sh(0, -26, 0, 10, '#fff0b4', 0.8)); c.restore();
      legHand(c, 'mikro', hx - 92, hy + 14, 230, { look: LOOK.indigo, pose: POSE.mic, side: 'left', yaw: 170, roll: 62, l: 0.3, r: 1, elbow: [-3.4, 1.4] }, 0, 4); }
  });
}

// ════ 7.24 · der gemeinsame Topf auf der langen Werkbank, dahinter eine Reihe Kühlschränke ════
export const TOPF7 = { x: 960, y: 640, b: 250 };
const saal = () => memo('G saal', () => plate(2500, 1500, (x, y) => clamp(0.12 + 0.75 * Math.exp(-(((x - 1250) / 640) ** 2 + ((y - 760) / 420) ** 2))), [[0, '#14154a'], [0.4, '#3a2f74'], [0.72, '#94607c'], [1, '#e8b080']], { grain: 0.35, seed: 890 }));
const HAENDE7 = [
  { x: 610, y: 470, seite: 'left', yaw: 55, roll: 72, el: [-4.6, 0.7], look: 'plum', w: 0 }, { x: 1310, y: 470, seite: 'right', yaw: 55, roll: -72, el: [4.6, 0.7], look: 'indigo', w: 0.12 },
  { x: 560, y: 640, seite: 'left', yaw: 55, roll: 66, el: [-4.2, 1.6], look: 'slate', w: 0.26 }, { x: 1360, y: 640, seite: 'right', yaw: 55, roll: -66, el: [4.2, 1.6], look: 'yellow', w: 0.4 },
  { x: 700, y: 330, seite: 'left', yaw: 55, roll: 90, el: [-5, -0.8], look: 'indigo', w: 0.5 }, { x: 1220, y: 330, seite: 'right', yaw: 55, roll: -90, el: [5, -0.8], look: 'slate', w: 0.62 },
];
const muenze = (c, x, y, r, w) => { c.save(); c.translate(x, y); c.rotate(w * 0.4); const f = Math.max(0.25, Math.abs(Math.cos(w))); form(c, oval(3, 4, r * f, r), '#8a4f1e'); form(c, oval(0, 0, r * f, r), P.g2, sh(-r, -r, r * 0.3, r * 0.3, '#fff8d0', 0.95), sh(r, r, 0, 0, '#a8621e', 0.7)); c.restore(); };
/** gibt 0..1 = die Hände legen hinein · fuell · an(i) 0..1 = Kühlschrank i leuchtet · kelle 0..1 */
export function topftisch(ctx, t, cam, { gibt = 0, fuell = 0.2, an = () => 0, kelle: ke = 0, rinnt = 0 }) {
  layer(ctx, cam, 0.7, (c) => {
    legt(c, saal());
    form(c, kasten(-400, 560, 2800, 60), '#2a2360');
    for (let i = 0; i < 8; i++) {
      const x = 90 + i * 230; const u = an(i);
      form(c, rund(x, 210, 170, 360, 12), stufe('#3f3a7c', '#e8f2fa', u), sh(x - 5, 200, x + 100, 380, stufe('#7a6aa8', '#ffffff', u), 0.7), sh(x + 175, 575, x + 70, 400, stufe('#16154a', '#7fa4d4', u), 0.7));
      strich(c, [[x + 8, 330], [x + 162, 330]], rgba('#16154a', 0.6), 5); strich(c, [[x + 24, 360], [x + 24, 450]], stufe('#8a84b8', '#5a6aa8', u), 9); strich(c, [[x + 24, 255], [x + 24, 305]], stufe('#8a84b8', '#5a6aa8', u), 9);
      if (u > 0) { halo(c, x + 85, 390, 240, '#cfeaff', 0.55 * u); }
    }
  });
  layer(ctx, cam, 1, (c) => {
    // der Boden des Saals, Dielen laufen auf uns zu, die Kühlschränke stehen darauf
    form(c, [[-500, 604], [2420, 604], [2900, 1300], [-900, 1300]], '#6a4468', sh(960, 660, 960, 900, '#ffcf8c', 0.85), sh(960, 1240, 960, 960, '#241a50', 0.75));
    for (let i = 0; i < 13; i++) { const v = i / 12; strich(c, [[mix(-300, 2220, v), 604], [mix(-2600, 4520, v), 1300]], rgba('#241a50', 0.4), 5); }
    if (rinnt > 0) { // was die Kelle ausgießt, läuft als goldene Bahn an der Wand entlang, von ihr geht zu jedem Schrank ein Zweig
      const q = s2(clamp(rinnt)); const [li, re] = [mix(1240, -80, q), mix(1240, 2000, q)]; halo(c, 1240, 648, 420, '#ffcf70', 0.6 * q, { flat: 0.2 });
      for (const [f, b, d] of [['#8a4f1e', 26, 5], [P.g2, 20, 0], ['#fff4c0', 6, -4]]) { strich(c, [[li, 646 + d], [re, 646 + d]], f, b); for (let i = 0; i < 8; i++) { const x = 960 + (175 + i * 230 - 960) * 1.02; if (x > li && x < re) strich(c, [[x, 646 + d], [x, 600]], f, b * 0.8); } }
      form(c, oval(1240, 648, 96 * q, 17 * q), P.g2, sh(1160, 630, 1240, 656, '#fff4c0', 0.9));
    }
    form(c, oval(960, 760, 330, 34), rgba('#241a50', 0.55));
    halo(c, 960, 520, 620, '#ffcf70', 0.4 + 0.45 * fuell);
    const vorne = [];
    for (const [i, h] of HAENDE7.entries()) {
      const u = clamp((gibt - h.w * 0.62) / 0.42);
      if (u <= 0) continue;
      const rein = s2(clamp(u / 0.45)); const raus = s2(clamp((u - 0.72) / 0.28)) * 0.42;
      const s = h.seite === 'left' ? -1 : 1;
      const x = h.x + s * 900 * (1 - rein) + s * 340 * raus; const y = h.y - 40 * Math.sin(Math.PI * rein) + 5 * Math.sin(t * 1.4 + i);
      vorne.push(() => {
        legHand(c, `gibt ${i}`, x, y, 230, { look: LOOK[h.look], pose: POSE.bowl, side: h.seite === 'left' ? 'right' : 'left', yaw: h.seite === 'left' ? 60 : 60, roll: s < 0 ? 100 : -100, l: s < 0 ? 0.2 : 1, r: s < 0 ? 1 : 0.2, elbow: [h.el[0], h.el[1] + 0.4] }, 0, 5);
        for (let k = 0; k < 3; k++) { const f = clamp((u - 0.45 - 0.08 * k) / 0.26); const [sx, sy] = [x - s * 60, y - 34 - 14 * k]; if (f >= 1) continue; muenze(c, mix(sx, 960 + (k - 1) * 50, f), mix(sy, 500, f) - 120 * Math.sin(Math.PI * f), 26, 0.5 + f * 7 + k); }
      });
    }
    topf(c, TOPF7.x, 772, 330, { fuell, t, licht: 1, glanz: 1 });
    vorne.forEach((f) => f());
    // die Kelle schöpft und gießt nach hinten in die Leitung zu den Schränken
    if (ke > 0) { const v = s2(clamp(ke / 0.35)); const w = s2(clamp((ke - 0.35) / 0.4)); const [kx, ky] = [mix(960, 1330, w), mix(600, 330, s2(clamp((ke - 0.18) / 0.3))) + (1 - v) * -500]; kelleG(c, kx, ky, 150, w); if (w > 0.55) { const g = clamp((w - 0.55) / 0.45); strich(c, spline([[kx - 50, ky + 20], [kx - 80, ky + 90], [kx - 90, mix(ky + 90, 640, g)]], 20), P.g2, 22); halo(c, kx - 90, 640, 240 * g, P.g1, 0.8); } }
  });
}
function kelleG(c, x, y, g, w) {
  c.save(); c.translate(x, y); c.rotate(-0.95 * w);
  strich(c, spline([[g * 0.5, 0], [g * 0.8, -g * 0.8], [g * 1.1, -g * 3.4]], 24), '#8a5a2a', 26); strich(c, spline([[g * 0.49, 0], [g * 0.79, -g * 0.8], [g * 1.09, -g * 3.4]], 24), P.g2, 17);
  form(c, (q) => { q.moveTo(-g * 0.55, 0); q.bezierCurveTo(-g * 0.55, g * 0.75, g * 0.55, g * 0.75, g * 0.55, 0); q.closePath(); }, P.g3, sh(-g * 0.5, 0, 0, g * 0.3, '#fff0b0', 0.9), sh(g * 0.5, g * 0.6, 0, g * 0.1, '#7a4a1e', 0.75)); form(c, oval(0, 0, g * 0.55, g * 0.13), '#fff2b8');
  c.restore();
}

// ════ 7.27 · die alten Dosen im Keller, im Fenster wächst der Schirm zu ════
export const KELLERF = [1180, 110, 560, 400];
const kellerwand = () => memo('G kellerwand', () => plate(2500, 1500, (x, y) => clamp(0.1 + 0.8 * Math.exp(-(((x - 1700) / 640) ** 2 + ((y - 560) / 460) ** 2)) - 0.06 * ((Math.floor(y / 70) % 2) ? Math.abs(Math.sin(x * 0.02)) : Math.abs(Math.cos(x * 0.02)))), [[0, '#121340'], [0.4, '#2f3272'], [0.72, '#6a72b8'], [1, '#c4d8f4']], { grain: 0.4, seed: 900 }));
const dose = (i) => art(`G dose ${i}`, 150, 420, (c) => {
  const [f, h, d] = [['#c8705a', '#ffd0a8', '#5a2a48'], ['#4a8a94', '#c4f0e8', '#1c3a5a'], ['#d8a848', '#fff0b8', '#7a4a38'], ['#8a6ab0', '#e8d0ff', '#342460'], ['#5a78c0', '#cfe0ff', '#202a66']][i];
  form(c, rund(18, 110, 114, 300, 12), f, sh(140, 0, 60, 0, h, 0.8), sh(10, 0, 70, 0, d, 0.8), sh(0, 420, 0, 330, d, 0.6)); form(c, [[18, 118], [44, 74], [106, 74], [132, 118]], '#b4b8dc', sh(132, 80, 60, 100, '#ffffff', 0.9), sh(20, 100, 70, 100, '#4a4a86', 0.8));
  form(c, rund(50, 30, 50, 50, 8), '#e8e0d0', sh(100, 30, 60, 50, '#ffffff', 0.7), sh(50, 70, 80, 60, '#8a7a9a', 0.7)); form(c, rund(68, 14, 24, 20, 5), '#d8d0c8');
  form(c, kasten(18, 200, 114, 90), rgba('#fff4dc', 0.6)); form(c, i % 2 ? kreis(75, 245, 28) : [[75, 212], [104, 270], [46, 270]], rgba(d, 0.8));
}, 1.2);
/** zu 0..1 = das Loch im Schirm schließt sich ·  */
export function keller(ctx, t, cam, { zu = 0 }) {
  const [fx, fy, fw, fh] = KELLERF;
  layer(ctx, cam, 0.9, (c) => {
    legt(c, kellerwand());
    form(c, rund(fx - 26, fy - 26, fw + 52, fh + 52, 8), '#2a2c6a', sh(fx + fw / 2, fy + fh, fx, fy, '#c4d8f4', 0.6));
    c.save(); c.beginPath(); c.rect(fx, fy, fw, fh); c.clip();
    form(c, kasten(fx, fy, fw, fh), '#4a7ad0', sh(0, fy + fh, 0, fy + 60, '#e4f0ff', 0.9), sh(0, fy - 20, 0, fy + 160, '#2a3f9a', 0.8));
    const [mx, my] = [fx + fw * 0.52, fy + fh * 0.42]; const r = 135 * (1 - zu);
    for (let i = 0; i < 26; i++) { const a = (i / 26) * TAU; const R = r + 6; strich(c, [[mx + R * Math.cos(a), my + R * 0.7 * Math.sin(a)], [mx + (R + 90 + 30 * Math.sin(i * 3)) * Math.cos(a), my + (R + 90) * 0.7 * Math.sin(a)]], rgba('#f0f8ff', 0.5), 5); }
    if (r > 1) { form(c, circlePts(mx, my, r, 60).map(([x, y], i) => [x + 5 * Math.sin(i * 1.9), my + (y - my) * 0.7 + 4 * Math.cos(i * 2.3)]), '#ffdc94', orb(mx, my, r, '#fffbe4', 0.95)); halo(c, mx, my, r * 2, '#ffd98a', 0.7); }
    // der letzte Faden: eine Naht läuft über die Stelle
    const n = lin(0.35, 1, zu); if (n > 0) { const p = spline([[mx - 150, my + 20], [mx - 60, my - 16], [mx + 40, my + 14], [mx + 150, my - 10]], 60).slice(0, Math.max(2, Math.round(n * 61))); strich(c, p, '#ffffff', 6); for (let i = 3; i < p.length; i += 5) strich(c, [[p[i][0] - 4, p[i][1] - 15], [p[i][0] + 4, p[i][1] + 15]], '#ffffff', 5); if (n < 1) halo(c, ...p.at(-1), 80, '#ffffff', 0.9 * Math.min(1, 8 * n, 8 * (1 - n))); }
    c.restore();
    form(c, kasten(fx + fw / 2 - 7, fy, 14, fh), '#2a2c6a'); form(c, kasten(fx, fy + fh * 0.62, fw, 12), '#2a2c6a');
    for (const [x0, y0] of [[fx - 26, fy - 26]]) { const p = [[x0 - 150, y0], [x0 - 110, y0 + 60], [x0 - 60, y0 + 100], [x0, y0 + 150]]; for (let k = 1; k <= 4; k++) strich(c, spline(p.map(([x, y]) => [mix(x0, x, k / 4), mix(y0, y, k / 4)]), 12), rgba('#dfe8ff', 0.4), 2.4); for (const q of p) strich(c, [[x0, y0], q], rgba('#dfe8ff', 0.4), 2.4); }
  });
  layer(ctx, cam, 1, (c) => {
    form(c, kasten(-500, 860, 2920, 600), '#1c1d56', sh(1500, 840, 1000, 1000, '#8a9ad8', 0.75));
    c.save(); c.globalCompositeOperation = 'screen'; form(c, [[fx, fy + 10], [fx + fw, fy + 10], [1240, 1100], [160, 1100]], null, sh(1500, 200, 700, 1000, '#4a62b4', 0.6)); c.restore();
    // die Kiste, ihr Deckel steht offen
    form(c, [[232, 150], [1148, 150], [1150, 530], [230, 530]], '#6a4a62', sh(1160, 100, 760, 548, '#d8b0b0', 0.75), sh(220, 560, 640, 300, '#241a4c', 0.8));
    for (const y of [270, 390]) strich(c, [[232, y], [1148, y]], rgba('#241a4c', 0.5), 6);
    form(c, [[250, 520], [1130, 520], [1130, 560], [250, 560]], '#1c1640');
    for (const [k, [x, y, w, i]] of [[330, 214, -0.1, 0], [470, 176, 0.05, 1], [600, 220, -0.03, 2], [730, 190, 0.12, 3], [880, 226, -0.06, 4], [980, 200, 0.09, 0]].entries()) { c.save(); c.translate(x + 60, y + 420); c.rotate(w + 0.004 * Math.sin(t + k)); c.drawImage(dose(i), -75, -420, 150, 420); c.restore(); }
    const p = []; for (let i = 0; i < 5; i++) { const y = 420 + i * 44; p.push(...(i % 2 ? [[1130, y], [960, y]] : [[960, y], [1130, y]])); } strich(c, p, '#7a4438', 22); strich(c, p, '#c08058', 14);
    form(c, [[210, 556], [1170, 556], [1130, 960], [250, 960]], '#7a5468', sh(1180, 540, 760, 760, '#e8c8c0', 0.8), sh(200, 980, 560, 720, '#241a4c', 0.85));
    for (const y of [650, 750, 850]) strich(c, [[220 + (y - 556) * 0.1, y], [1160 - (y - 556) * 0.1, y]], rgba('#241a4c', 0.65), 7);
    for (const x of [270, 1082]) form(c, kasten(x, 556, 34, 400), '#5a3c5c', sh(x + 40, 0, x, 0, '#d8b0b0', 0.5));
  });
  const w = wuerfel('G staub', 834, 200);
  layer(ctx, cam, 1.25, (c) => { for (let i = 0; i < 40; i++) { const x = 1900 * w[i] + 40 * Math.sin(t * 0.5 + i); const y = (1100 * w[i + 50] + (t * (12 + 20 * w[i + 100]))) % 1100; form(c, kreis(x, y, 2 + 3 * w[i + 150]), rgba('#dfe8ff', 0.4 + 0.25 * Math.sin(t + i))); } });
}

// ════ 7.28 · aus dem Kühlschrank heraus gesehen: deine Milch, dahinter der heile Himmel ════
/** Oberfläche der Milch im Glas, auf der Ebene 0.85: Mitte x, y, Breite, Höhe */
export const GLAS7 = [1112, 405, 113, 22];
/** spalt 0..1 = die Tür geht auf · trinkt 0..1 */
export function milchbild(ctx, t, cam, { hebt = 0 }) {
  layer(ctx, cam, 0.5, (c) => {
    legt(c, grund('milchkueche', [1500, 360, 700], [[0, '#23266a'], [0.4, '#4a4a94'], [0.75, '#9a94c4'], [1, '#e8dcd8']], { flach: 0.8 }));
    form(c, kasten(1290, 90, 500, 470), '#f0e8e0'); c.save(); c.beginPath(); c.rect(1312, 112, 456, 426); c.clip();
    form(c, kasten(1312, 112, 456, 426), '#5a8ee4', sh(0, 540, 0, 200, '#e8f4ff', 0.9)); halo(c, 1420, 470, 260, '#ffe8b4', 0.9);
    for (const [x, y, g] of [[1380, 260, 1], [1620, 340, 1.3]]) for (let k = 0; k < 4; k++) form(c, kreis(x + k * 34 * g + 14 * Math.sin(t * 0.2), y - (k % 2) * 16 * g, 26 * g), '#f6faff');
    strich(c, spline([[1290, 210], [1540, 128], [1790, 200]], 30), rgba('#ffffff', 0.85), 9); c.restore();
    form(c, kasten(1532, 112, 14, 426), '#f0e8e0'); form(c, kasten(1312, 330, 456, 12), '#f0e8e0');
  });
  layer(ctx, cam, 0.85, (c) => {
    const arm = [[236, -640], [mix(196, 150, hebt), mix(-764, -800, hebt)], -1.45];
    mensch(c, LOOK.yellow, 860, 1500, 1250, { t, rechts: arm, turn: 0.35, nod: 0.1 + 0.35 * hebt, l: 0.9, r: 1, haltR: (q) => { q.rotate(-0.1 * hebt); milchglas(q, 4, 62, 96, 190, t); } });
    halo(c, 900, 700, 800, '#d4ecff', 0.28);
  });
  layer(ctx, cam, 1.3, (c) => { // vorn, dicht vor der Linse: der Rost und die Flaschen im Fach
    form(c, kasten(-300, 940, 2600, 26), '#e8f4ff', sh(0, 966, 0, 940, '#7aa0d0', 0.8)); for (let i = 0; i < 16; i++) strich(c, [[60 + i * 124, 966], [-40 + i * 138, 1200]], '#b4d0ee', 12);
    c.drawImage(soft('G fachvorn', 520, 760, (q) => { form(q, rund(60, 240, 200, 480, 30), '#eef6ff', sh(60, 0, 200, 0, '#ffffff', 0.8), sh(270, 0, 170, 0, '#6a94cc', 0.8)); form(q, [[60, 260], [110, 120], [210, 120], [260, 260]], '#dcecff', sh(260, 120, 160, 200, '#6a94cc', 0.7)); form(q, rund(100, 80, 120, 50, 10), '#4a78c8'); form(q, rund(300, 420, 180, 300, 40), '#e8a04a', sh(300, 0, 400, 0, '#fff0c8', 0.8), sh(490, 0, 400, 0, '#8a4a3a', 0.8)); }, 7), -60, 210, 520, 760);
    c.drawImage(soft('G fachrechts', 400, 420, (q) => { for (const [x, y, r, f] of [[120, 300, 90, '#7fb26a'], [270, 320, 80, '#e07a5a'], [200, 200, 78, '#7fb26a']]) form(q, kreis(x, y, r), f, orb(x - 30, y - 40, r, '#fff6d8', 0.7), sh(x + r, y + r, x, y, '#2f4a5a', 0.7)); }, 7), 1540, 560, 400, 420);
  });
}
export function milchglas(c, x, y, b, h, t = 0, kipp = 0) {
  form(c, [[x - b / 2, y - h], [x + b / 2, y - h], [x + b * 0.42, y], [x - b * 0.42, y]], rgba('#cfe4f6', 0.55));
  form(c, [[x - b * 0.47, y - h * 0.8 - 2 * Math.sin(t * 2.2)], [x + b * 0.47, y - h * 0.8 + 2 * Math.sin(t * 2.2)], [x + b * 0.39, y - 5], [x - b * 0.39, y - 5]], '#ffffff', sh(x + b / 2, 0, x, 0, '#b4cdea', 0.8)); form(c, oval(x, y - h * 0.8, b * 0.47, b * 0.09), '#f6fbff'); strich(c, [[x - b * 0.36, y - h * 0.94], [x - b * 0.31, y - h * 0.2]], rgba('#ffffff', 0.9), b * 0.05);
  strich(c, circlePts(x, y - h, b / 2, 40).map(([a, d]) => [a, y - h + (d - y + h) * 0.18]), rgba('#eef7ff', 0.9), b * 0.03, { zu: true }); void kipp;
}
/** Die Kühlschranktür schwingt quer durchs Bild: links von ihr das alte, rechts das neue Bild */
export const tuerwisch = ({ lead = 0.5, dur = 1.15 } = {}) => ({
  k: 'fn', lead, dur,
  fn(ctx, u, before, after) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const q = 0.4 * u + 0.6 * s2(u);
    const b = 760 * Math.sin(Math.PI * clamp(0.12 + 0.76 * u)) + 40;
    const x = mix(W + 60, -b - 80, q); // vordere Kante links, Angel rechts
    const auf = 150 * Math.sin(Math.PI * u);
    before(ctx);
    ctx.save(); ctx.beginPath(); ctx.rect(x + b * 0.6, -60, W * 2, H + 120); ctx.clip(); after(ctx); ctx.restore();
    form(ctx, [[x, -60 - auf], [x + b, -60], [x + b, H + 60], [x, H + 60 + auf]], '#dcebf8', sh(x + b, 0, x + b * 0.2, 0, '#8fb2dc', 0.75), sh(x, 0, x + b * 0.4, 0, '#ffffff', 0.9));
    form(ctx, [[x - 34, -50 - auf], [x, -60 - auf], [x, H + 60 + auf], [x - 34, H + 50 + auf]], '#5a62ac', sh(x - 34, 0, x, 0, '#b4bcf0', 0.8));
    for (const v of [0.24, 0.52, 0.8]) { const [y0, y1] = [mix(-60 - auf, H + 60 + auf, v), mix(-60, H + 60, v)]; form(ctx, [[x + b * 0.12, y0], [x + b * 0.9, y1], [x + b * 0.9, y1 + 60], [x + b * 0.12, y0 + 74]], '#a9c8e8', sh(0, y0 - 6, 0, y0 + 50, '#ffffff', 0.7)); }
  },
});

// ════ 7.29 · Antarktis bei Nacht: ein kleiner Trupp misst hinauf zum Loch ════
export const EIS7 = { mast: [1130, 742], loch: [1330, 190], horizont: 690 };
const eishimmel = () => memo('G eishimmel', () => plate(2500, 1500, (x, y) => clamp(0.1 + 0.22 * lin(200, 960, y) + 0.55 * Math.exp(-(((x - 1620) / 420) ** 2 + ((y - 400) / 230) ** 2)) + 0.16 * Math.exp(-(((y - 560 - 60 * Math.sin(x * 0.004)) / 90) ** 2))), [[0, '#0a1040'], [0.3, '#1c3078'], [0.55, '#3f66b8'], [0.8, '#a8a4d8'], [1, '#ffe2b4']], { grain: 0.35, seed: 910 }));
/** misst 0..1 = der Lichtstrahl steigt · dreh = Winkel des Strahls für den Übergang (0 = zum Loch) */
export function antarktis(ctx, t, cam, { misst = 1, senkt = 0 }) {
  layer(ctx, cam, 0.35, (c) => {
    legt(c, eishimmel());
    const w = wuerfel('G eisstern', 911, 240);
    for (let i = 0; i < 110; i++) { c.fillStyle = rgba('#eef4ff', (0.25 + 0.6 * w[i]) * (0.7 + 0.3 * Math.sin(t * 1.7 + i))); const g = 1.6 + 2.4 * w[i + 110]; c.fillRect(-200 + 2300 * w[(i * 3) % 240], -120 + 700 * w[(i * 5) % 240], g, g); }
    const [lx, ly] = EIS7.loch;
    // der Rand des Lochs leuchtet, darin steht das ungefilterte Licht
    form(c, circlePts(lx, ly, 236, 70).map(([x, y], i) => [x + 14 * Math.sin(i * 1.7 + 0.3 * t), ly + (y - ly) * 0.4 + 7 * Math.cos(i * 2.1)]), rgba('#8fc0ff', 0.85), orb(lx, ly, 240, '#e8f4ff', 0.6));
    form(c, circlePts(lx, ly, 200, 70).map(([x, y], i) => [x + 14 * Math.sin(i * 1.7 + 0.3 * t), ly + (y - ly) * 0.38 + 7 * Math.cos(i * 2.1)]), '#f2b878', orb(lx, ly, 210, '#fff2cc', 0.95));
    for (let k = 0; k < 3; k++) { const p = Array.from({ length: 40 }, (_, i) => [-300 + i * 64, 380 + 60 * k + 40 * Math.sin(i * 0.3 + k + t * 0.4)]); c.save(); c.globalCompositeOperation = 'screen'; form(c, [...p, ...p.map(([x, y]) => [x, y - 150 - 30 * Math.sin(x * 0.01 + k)]).reverse()], rgba('#4fc8b0', 0.1 + 0.03 * Math.sin(t + k))); c.restore(); }
  });
  layer(ctx, cam, 0.7, (c) => { form(c, [[-400, 760], [-200, 640], [60, 600], [240, 660], [420, 590], [700, 680], [900, 660], [1200, 700], [1500, 640], [1720, 570], [1900, 620], [2300, 560], [2400, 760]], '#4a68b4', sh(1330, 500, 700, 800, '#cfdcf8', 0.6), sh(0, 780, 0, 660, '#26388a', 0.6)); });
  layer(ctx, cam, 1, (c) => {
    form(c, (q) => blob(q, [[-500, 1500, 1], [-500, 720], [100, 700], [700, 716], [1300, 700], [1900, 722], [2500, 700], [2500, 1500, 1]]), '#8fa6dc', sh(1330, 640, 900, 1000, '#f4f8ff', 0.85), sh(-300, 1200, 500, 860, '#2c3d92', 0.8));
    for (const [x, y, l] of [[200, 800, 300], [700, 880, 420], [1400, 840, 380], [900, 990, 600]]) strich(c, spline([[x, y], [x + l / 2, y - 14], [x + l, y + 4]], 16), rgba('#ffffff', 0.45), 6);
    const [mx, my] = EIS7.mast;
    // Strahl
    const [zx, zy] = [mix(EIS7.loch[0], -500, senkt), mix(EIS7.loch[1] - 40, 700, senkt)];
    if (misst > 0) { const [ex, ey] = [mix(mx, zx, misst), mix(my - 96, zy, misst)]; const n = [ey - my + 96, mx - ex]; const l = Math.hypot(...n) || 1; const br = 70 * misst; form(c, [[mx - 5, my - 96], [ex + (n[0] / l) * br, ey + (n[1] / l) * br], [ex - (n[0] / l) * br, ey - (n[1] / l) * br], [mx + 5, my - 96]], rgba('#fff0c0', 0.5)); strich(c, [[mx, my - 96], [ex, ey]], '#fffbe8', 7); halo(c, mx, my - 96, 150, '#fff0c0', 0.95 * Math.min(1, 6 * misst)); }
    // Messgerät auf drei Beinen
    for (const s of [-1, 0, 1]) strich(c, [[mx, my - 70], [mx + s * 44, my + 30 + (s === 0 ? 10 : 0)]], '#1a1c50', 9);
    form(c, rund(mx - 38, my - 112, 76, 52, 8), '#d8a848', sh(mx + 40, my - 112, mx - 10, my - 80, '#fff4cc', 0.9), sh(mx - 40, my - 60, mx, my - 80, '#6a3f38', 0.7)); form(c, kreis(mx + 10, my - 114, 16), '#f0f6ff');
    const leute = [[960, 790, 176, 3, 1], [1262, 782, 170, 5, -1], [1350, 830, 188, 1, -1], [820, 836, 190, 7, 1]];
    for (const [i, [x, y, h, m, s]] of leute.entries()) { schatten(c, x, y, h, -0.4, 0.3, '#26357e', 0.6); const M = MENGE[m]; personF(c, x, y, h, { t: t + i, look: M.look, hood: 1, turn: 0.7 * s, nod: 0.5 * misst, arms: i === 0 ? 'hold' : i === 3 ? 'reach' : 'pocket', raise: 0.6, l: 0.5, r: 1 }); }
    // Zelte und Schlitten, winzig
    form(c, [[330, 768], [420, 690], [520, 768]], '#d88a4a', sh(520, 690, 400, 760, '#ffe0a4', 0.8), sh(330, 768, 430, 740, '#5a2f4a', 0.7)); halo(c, 424, 750, 90, '#ffd28a', 0.8);
    for (const [x, y] of [[560, 800], [610, 806], [1620, 796]]) { form(c, oval(x, y - 16, 9, 17), '#141640'); form(c, oval(x + 2, y - 13, 5, 11), '#f0f4ff'); }
  });
  const w = wuerfel('G eisschnee', 912, 200);
  layer(ctx, cam, 1.3, (c) => { for (let i = 0; i < 60; i++) { const x = (2100 * w[i] + t * (70 + 60 * w[i + 60])) % 2100 - 90; const y = (1100 * w[i + 120] + t * (26 + 20 * w[(i * 3) % 200])) % 1120 - 20; form(c, kreis(x, y, 2 + 3 * w[(i * 7) % 200]), rgba('#ffffff', 0.55)); } });
}

// ════ 7.30 · Werkbänke bis zum Horizont, dort baut man den Ersatz ════
export const RAHMEN7 = [818, 300, 284]; // hier geht der Clip auf, 16:9
const bankS = (v) => stage({ x: 0, h: 2.5, d: mix(6.2, 4.6, v), yh: 380, f: 1300 });
export const rahmen7 = () => RAHMEN7;
const halle7 = () => memo('G halle7', () => plate(2500, 1500, (x, y) => clamp(0.08 + 0.92 * Math.exp(-(((x - 1250) / 560) ** 2 + ((y - 590) / 330) ** 2))), [[0, '#101240'], [0.35, '#2c2a6a'], [0.65, '#7a5a86'], [0.85, '#e0a47a'], [1, '#ffe6b4']], { grain: 0.35, seed: 920 }));
/** v 0..1 = Fahrt den Gang entlang · an 0..1 = die Lampen gehen von vorn nach hinten an */
export function werkbaenke(ctx, t, { v = 0, an = 1 }) {
  legt(ctx, halle7());
  const S = bankS(v);
  form(ctx, [S.pt(-9, 0, 0 - 3), S.pt(9, 0, -3), S.pt(9, 0, 60), S.pt(-9, 0, 60)], '#3a2f68', sh(960, S.Y(0, 60), 960, 900, '#ffc98a', 0.8), sh(960, 1300, 960, 900, '#0f1140', 0.7));
  const [rx, ry, rb] = RAHMEN7;
  halo(ctx, rx + rb / 2, ry + (rb * 9) / 32, 520, '#fff0c4', 0.85);
  form(ctx, kasten(rx - 10, ry - 10, rb + 20, (rb * 9) / 16 + 20), '#7a4a3c', sh(rx + rb, ry - 10, rx, ry + 100, '#ffd9a0', 0.7));
  form(ctx, kasten(rx, ry, rb, (rb * 9) / 16), '#fff6d8', sh(rx, ry + 160, rx + 100, ry, '#ffd99a', 0.55));
  for (let j = 11; j >= 0; j--) {
    const z = 0.2 + j * 2.5;
    const u = s2(clamp(an * 13 - j));
    for (const s of [-1, 1]) {
      const k = S.k(z); if (k <= 0 || z + S.d < 0.8) continue;
      const ton = (a, b) => stufe(a, b, clamp(j / 11), 8);
      const [x0, y0] = S.pt(s * 3.3, 0, z);
      // Lampe an langem Kabel
      const [lx, ly] = S.pt(s * 2.9, 2.75, z);
      strich(ctx, [[lx, -40], [lx, ly]], '#14153f', Math.max(2, 0.03 * k)); form(ctx, [[lx - 0.3 * k, ly + 0.02 * k], [lx - 0.09 * k, ly - 0.2 * k], [lx + 0.09 * k, ly - 0.2 * k], [lx + 0.3 * k, ly + 0.02 * k]], '#22245c');
      if (u > 0) { form(ctx, [[lx - 0.28 * k, ly], [lx + 0.28 * k, ly], [lx + 1.3 * k, S.Y(0.9, z)], [lx - 1.3 * k, S.Y(0.9, z)]], rgba('#ffe0a0', 0.2 * u)); halo(ctx, lx, ly + 0.05 * k, 0.75 * k, '#ffe6b0', 0.95 * u); form(ctx, oval(lx, ly + 0.02 * k, 0.25 * k, 0.05 * k), rgba('#fffbe4', u)); }
      const m = MENGE[(j * 3 + (s > 0 ? 1 : 0)) % MENGE.length];
      const schlag = Math.sin(t * 5 + j * 1.7 + s);
      // dahinter die Person, sie schraubt
      if (j < 9) mensch(ctx, m.look, x0 + s * 0.25 * k, S.Y(0, z + 0.7), 1.72 * S.k(z + 0.7), { t: t + j, hair: m.hair, turn: -0.35 * s, nod: -0.35, links: [[176, -640], [80, -560 + 12 * schlag], 0.4], rechts: [[176, -640], [80, -560 - 12 * schlag], 0.4], l: s > 0 ? 1 : 0.4 + 0.5 * u, r: s < 0 ? 1 : 0.4 + 0.5 * u });
      // Bank mit dem neuen Verdichter
      form(ctx, [[x0 - 1.25 * k, S.Y(0.92, z)], [x0 + 1.25 * k, S.Y(0.92, z)], [x0 + 1.25 * k, S.Y(0.8, z)], [x0 - 1.25 * k, S.Y(0.8, z)]], ton('#6a4a68', '#d8a080'), sh(0, S.Y(0.94, z), 0, S.Y(0.82, z), '#ffdca0', 0.2 + 0.75 * u));
      for (const q of [-1.1, 1.0]) form(ctx, kasten(x0 + q * k, S.Y(0.8, z), 0.12 * k, 0.8 * k), ton('#2c2860', '#a87a78'));
      const [vx, vy] = [x0 - 0.2 * s * k, S.Y(0.92, z)];
      form(ctx, (q) => { q.roundRect(vx - 0.3 * k, vy - 0.36 * k, 0.6 * k, 0.36 * k, 0.16 * k); }, ton('#3f6ab0', '#c8b0a8'), sh(vx, vy - 0.4 * k, vx, vy - 0.1 * k, '#e4f2ff', 0.3 + 0.6 * u), sh(vx + s * 0.34 * k, vy, vx, vy, '#141a50', 0.5));
      if (j < 7) { strich(ctx, spline([[vx + 0.24 * k, vy - 0.24 * k], [vx + 0.52 * k, vy - 0.42 * k], [vx + 0.66 * k, vy - 0.1 * k], [vx + 0.8 * k, vy - 0.02 * k]], 14), '#d8925a', 0.055 * k); form(ctx, rund(vx - 0.85 * k, vy - 0.12 * k, 0.32 * k, 0.12 * k, 3), '#c8ccea'); }
      if (j < 5 && schlag > 0.86) halo(ctx, vx, vy - 0.36 * k, 0.4 * k, '#fff4c8', (schlag - 0.86) * 6);
    }
  }
}

// ════ 7.32 · hinter dem Kühlschrank ragt der Umriss der Wanne auf ════
export const SCHIRM32 = [833, 640, 254]; // die Fläche der Kühlschranktür, in die sich der Clip schließt
const abendrot = () => memo('G abendrot', () => plate(2500, 1500, (x, y) => clamp(0.1 + 0.7 * Math.exp(-(((x - 1250) / 900) ** 2 + ((y - 1080) / 480) ** 2)) + 0.12 * lin(0, 1000, y)), [[0, '#11133f'], [0.3, '#2b2668'], [0.55, '#5c3f86'], [0.78, '#b4687c'], [1, '#ffbf84']], { grain: 0.35, seed: 930 }));
const wannenriese = () => art('G wannenriese', 2100, 900, (c) => { // nur Umriss, vom Licht dahinter gerändert
  const u = [[120, 150], [60, 130], [40, 100], [90, 84], [600, 72], [1050, 68], [1500, 72], [2010, 84], [2060, 100], [2040, 130], [1980, 150], [1950, 330], [1870, 520], [1740, 660], [1600, 720], [500, 720], [360, 660], [230, 520], [150, 330]];
  form(c, (q) => blob(q, u, { k: 0.8 }), '#1d1c56', sh(0, 60, 0, 170, '#ffc894', 0.75), sh(40, 0, 260, 0, '#c4708a', 0.6), sh(2060, 0, 1840, 0, '#c4708a', 0.6), sh(0, 780, 0, 500, '#0b0c32', 0.7));
  for (const s of [-1, 1]) form(c, (q) => blob(q, [[1050 + s * 560, 690], [1050 + s * 700, 660], [1050 + s * 730, 760], [1050 + s * 690, 850], [1050 + s * 760, 890, 1], [1050 + s * 560, 890, 1], [1050 + s * 610, 830], [1050 + s * 600, 760]]), '#1d1c56', sh(1050 + s * 780, 0, 1050 + s * 660, 0, '#c4708a', 0.6));
}, 1);
/** ragt 0..1 = die Wanne wächst hinter dem Kühlschrank auf, klein 0..1 = der Kühlschrank schrumpft in die Ferne */
export function hinterdemschrank(ctx, t, { ragt = 0, blick = 0 }) {
  legt(ctx, abendrot());
  const w = wuerfel('G obenstern', 861, 300);
  for (let i = 0; i < 60; i++) { ctx.fillStyle = rgba('#f4ecff', (0.2 + 0.5 * w[i]) * (0.7 + 0.3 * Math.sin(t * 1.7 + i))); const g = 1.6 + 2 * w[i + 60]; ctx.fillRect(1920 * w[(i * 7) % 300], 420 * w[(i * 11) % 300], g, g); }
  const u = q4(ragt);
  const g = mix(1.05, 0.76, u);
  halo(ctx, 960, 900, 900, '#ff9a5c', 0.5, { flat: 0.4 });
  // der Umriss schiebt sich hinter dem Horizont herauf
  ctx.save(); ctx.translate(960, mix(1500, 960, u)); ctx.scale(g, g);
  ctx.drawImage(wannenriese(), -1050, -890, 2100, 900);
  strich(ctx, [[1100, -870], [1100, -1000], [560, -1000], [560, -930]], '#1d1c56', 62); strich(ctx, [[1100, -870], [1100, -1000], [560, -1000], [560, -930]].map(([x, y]) => [x, y - 24]), rgba('#e89a84', 0.7), 9);
  form(ctx, oval(560, -1078, 110, 24), '#1d1c56', sh(0, -1100, 0, -1070, '#ffc894', 0.8)); strich(ctx, [[560, -1070], [560, -1000]], '#1d1c56', 30);
  ctx.restore();
  form(ctx, (q) => blob(q, [[-300, 1400, 1], [-300, 950], [400, 924], [960, 916], [1500, 924], [2300, 956], [2300, 1400, 1]]), '#1a1a52', sh(960, 900, 960, 1040, '#d88a7c', 0.7));
  // der Kühlschrank davor
  const [x, y, b] = SCHIRM32;
  const h = 440;
  schatten(ctx, 960, 960, 420, 0, 0.4, '#0c0d34', 0.6);
  form(ctx, rund(x - 22, y - 122, b + 44, h, 16), '#dfe9f4', sh(x - 30, 0, x + 120, 0, '#ffffff', 0.8), sh(x + b + 40, 0, x + b - 80, 0, '#6a7ab8', 0.8), sh(0, y + 340, 0, y + 180, '#8a86b8', 0.6));
  strich(ctx, [[x - 18, y - 22], [x + b + 18, y - 22]], '#8a94c4', 6);
  form(ctx, rund(x - 12, y - 100, 14, 60, 6), '#7a84b8'); form(ctx, rund(x - 12, y + 4, 14, 120, 6), '#7a84b8');
  personF(ctx, 1210, 966, 236, { t, look: LOOK.yellow, back: blick > 0.5 ? 1 : 0, turn: -0.4, nod: 0.6 * ragt, l: 0.4, r: 0.9 });
}

// ════ 7.33 · alles, was wir verbrennen, als Schattenriss vor der Flamme ════
export const zunge = (x, y, b, h, t, i, spitz = 1) => { const s = Math.sin(t * 3.1 + i * 1.9); const s2x = Math.sin(t * 4.7 + i * 2.3); return [[x - b / 2, y, 1], [x - b * 0.56, y - h * 0.3 + 14 * s2x], [x - b * 0.2 + 18 * s, y - h * 0.62], [x + 34 * s * spitz, y - h * (1 + 0.08 * s2x), 1], [x + b * 0.26 + 14 * s2x, y - h * 0.58], [x + b * 0.56, y - h * 0.28 - 12 * s], [x + b / 2, y, 1]]; };
export function flammenwand(ctx, t, { hoch = 1, y = 1120, a = 1 } = {}) {
  for (const [k, [f, g, n, dy, hell]] of [['#a83f4a', 1.0, 7, 0, '#e87850'], ['#e8743c', 0.82, 8, 30, '#ffb45c'], ['#ffb04a', 0.62, 9, 60, '#ffe08a'], ['#ffe6a0', 0.4, 10, 90, '#fff8d8']].entries()) for (let i = 0; i < n; i++) {
    const x = ((i + 0.5) / n) * 2200 - 140 + 40 * Math.sin(t * 0.8 + i + k); const h = 900 * g * hoch * (0.82 + 0.18 * Math.sin(i * 2.7 + k + t * 1.3));
    form(ctx, (q) => blob(q, zunge(x, y + dy, 2700 / n, h, t + k * 0.7, i + k * 3)), rgba(f, a), sh(0, y - h * 0.2, 0, y - h * 0.9, hell, 0.5));
  }
}
const RISS = '#1a1038';
const auto = (c, x, y, g) => { c.save(); c.translate(x, y); c.scale(g, g); form(c, (q) => blob(q, [[-150, 0, 1], [-154, -46], [-110, -56], [-70, -100], [40, -104], [86, -60], [146, -46], [156, -6], [150, 0, 1]]), RISS); form(c, kreis(-90, 0, 30), RISS); form(c, kreis(90, 0, 30), RISS); form(c, [[-58, -60], [-40, -90], [-4, -92], [-4, -60]], '#ffc46a'); form(c, [[8, -60], [8, -92], [36, -92], [66, -60]], '#ffc46a'); c.restore(); };
const schiff = (c, x, y, g) => { c.save(); c.translate(x, y); c.scale(g, g); form(c, [[-420, -90], [430, -110], [360, 0], [-360, 0]], RISS); for (let i = 0; i < 9; i++) form(c, kasten(-300 + i * 58, -160 - (i % 3) * 34, 54, 74 + (i % 3) * 34), RISS); form(c, kasten(230, -270, 100, 180), RISS); form(c, kasten(250, -340, 34, 80), RISS); for (let i = 0; i < 3; i++) form(c, kasten(242 + i * 28, -240, 18, 16), '#ffc46a'); c.restore(); };
const ofen7 = (c, x, y, g, t) => { c.save(); c.translate(x, y); c.scale(g, g); form(c, rund(-110, -240, 220, 240, 12), RISS); form(c, kasten(36, -560, 44, 330), RISS); form(c, rund(-70, -150, 140, 90, 10), '#ffb04a', orb(0, -90, 90, '#fff0b8', 0.9)); for (let i = 0; i < 4; i++) form(c, kasten(-52 + i * 32, -150, 9, 90), RISS); void t; c.restore(); };
/** zieht = Fahrt der Schattenrisse in px, hoch 0..1 = Flammenhöhe */
export function verbrannt(ctx, t, { zieht = 0, hoch = 1 }) {
  legt(ctx, grund('glutwand', [960, 1000, 1100], [[0, '#2a1440'], [0.35, '#6a2a50'], [0.65, '#c85a44'], [1, '#ffb45c']], { flach: 0.8 }));
  flammenwand(ctx, t, { hoch });
  // hinten Schornsteine, in der Mitte Schiff und Laster, vorn Autos und ein Ofen
  const hinten = zieht * 0.35;
  for (const [x, h, b] of [[160, 620, 80], [300, 720, 90], [620, 560, 70], [1240, 760, 96], [1390, 660, 84], [1760, 600, 80], [2060, 700, 90]]) { const px = x - hinten; form(ctx, [[px - b * 0.36, 860 - h], [px + b * 0.36, 860 - h], [px + b * 0.6, 900], [px - b * 0.6, 900]], '#4a1c44', sh(0, 860, 0, 700, '#8a3448', 0.5)); for (let k = 0; k < 5; k++) { const v = (t * 0.28 + k / 5 + x * 0.001) % 1; form(ctx, kreis(px + 90 * v + 20 * Math.sin(k + t), 850 - h - 190 * v, 26 + 60 * v), rgba('#3a1a40', 0.6 * (1 - v))); } }
  schiff(ctx, 660 - zieht * 0.6, 892, 1.0); 
  form(ctx, kasten(-200, 880, 2400, 500), RISS);
  for (const [x, g] of [[70, 1], [1730, 1], [2150, 1], [2560, 1]]) auto(ctx, x - zieht * 0.9 + 40, 880, 1.12 * g);
  ofen7(ctx, 1420 - zieht * 1.0, 884, 1.5, t);
  const w = wuerfel('G funken', 931, 200);
  for (let i = 0; i < 44; i++) { const v = (w[i] + t * (0.16 + 0.14 * w[i + 60])) % 1; form(ctx, kreis(1920 * w[i + 120] + 50 * Math.sin(t * 1.4 + i), 1000 - 1050 * v, 3 + 4 * w[(i * 3) % 200]), rgba('#ffe6a0', 0.85 * Math.sin(Math.PI * v))); }
}

// ════ 7.34, 7.35 · die Kathedrale ohne Heilige, auf ihrem Boden der Topf ════
export const KTOPF = [960, 800, 210]; // Bodenmitte und Breite des Topfs
/** aus 0..1 = das Licht geht aus · topfan 0..1 = der Topf leuchtet · leer(ctx) zeichnet die Kirche */
export function kathedrale(ctx, t, kirchbild, { aus = 0, topfan = 0, zoom = 1 }) {
  ctx.save(); ctx.translate(960, 640); ctx.scale(zoom, zoom); ctx.translate(-960, -640);
  kirchbild(ctx);
  const [x, y, b] = KTOPF;
  form(ctx, oval(x, y + 2, b * 0.62, b * 0.09), rgba('#1a1c50', 0.6));
  topf(ctx, x, y, b, { fuell: 0.95, t, licht: 1, glanz: 0.3 });
  if (aus > 0) { ctx.save(); ctx.globalAlpha *= 0.86 * aus; ctx.fillStyle = '#0a0c30'; ctx.fillRect(-400, -400, W + 800, H + 800); ctx.restore(); }
  if (topfan > 0) {
    halo(ctx, x, y - 90, 1000, '#ffb84e', 0.5 * topfan); halo(ctx, x, y + 10, 620, '#ffd070', 0.8 * topfan, { flat: 0.26 });
    form(ctx, [[x - 90, y - 110], [x + 90, y - 110], [x + 330, -400], [x - 330, -400]], rgba('#ffd98a', 0.14 * topfan), sh(0, y - 110, 0, 120, '#ffe6a4', 0.4 * topfan));
  }
  if (topfan > 0) { ctx.save(); ctx.globalAlpha *= topfan; topf(ctx, x, y, b, { fuell: 0.95, t, licht: 1, glanz: 1 }); ctx.restore(); }
  if (topfan > 0) { halo(ctx, x, y - b * 0.5, 300, '#fff2b8', 0.95 * topfan, { flat: 0.5 }); const w = wuerfel('G topffunken', 932, 120); for (let i = 0; i < 22; i++) { const v = (w[i] + t * 0.2) % 1; form(ctx, kreis(x + (w[i + 40] - 0.5) * 260 * (0.5 + v), y - 110 - 520 * v, 2.4 + 3 * w[i + 80]), rgba('#fff0b0', topfan * Math.sin(Math.PI * v))); } }
  ctx.restore();
}

/** Das große Fenster hinten bekommt Maßwerk, die Nische des Heiligen ist leer */
export function leerekirche(ctx, S, [fx, fy, fb], heilig) {
  const fh = (fb * 9) / 16;
  form(ctx, (q) => { q.rect(fx - 4, fy - 4, fb + 8, fh + 8); for (let i = 0; i < 5; i++) { const b = fb / 5; const x = fx + i * b + b * 0.12; const w = b * 0.76; q.moveTo(x, fy + fh); q.lineTo(x, fy + fh * 0.4); q.quadraticCurveTo(x, fy + fh * 0.14, x + w / 2, fy + fh * 0.05); q.quadraticCurveTo(x + w, fy + fh * 0.14, x + w, fy + fh * 0.4); q.lineTo(x + w, fy + fh); q.closePath(); } }, null, (c) => { c.save(); c.fillStyle = '#c4b49c'; c.fill('evenodd'); c.restore(); });
  const X = 9.4; const { seite, y, z } = heilig; // dieselbe Rechnung wie die Nischen in kirche()
  const zz = 2.4 + 5 * 2.62; const [b, h] = [1.62, 2.5]; void z;
  const pts = [[-b / 2, 0], [-b / 2, h * 0.62], ...Array.from({ length: 9 }, (_, i) => { const a = Math.PI - (Math.PI * i) / 8; return [(b / 2) * Math.cos(a), h * 0.62 + h * 0.38 * Math.sin(a)]; }), [b / 2, h * 0.62], [b / 2, 0]].map(([u, v]) => S.pt(seite * X, y + v, zz + u));
  form(ctx, pts, '#23285a', sh(S.X(seite * X, zz - 0.8), 0, S.X(seite * X, zz + 0.5), 0, '#55608c', 0.55));
}

// ════ S.01 bis S.05 · das Fenster des Teenagers, um das herum ein Zimmer altert ════
export const VH = { x: 330, y: 96, w: 1230, h: 600 };
export const FE = [560, 130, 860, 500]; // die Fensteröffnung
const zimmerwand = (alt) => memo(`G zimmerwand ${alt}`, () => plate(2500, 1500, (x, y) => clamp(0.12 + 0.62 * Math.exp(-(((x - 1400) / 700) ** 2 + ((y - 640) / 560) ** 2)) + (alt ? 0.05 * (Math.floor(x / 70) % 2) : 0)), alt ? [[0, '#15223c'], [0.4, '#24486a'], [0.75, '#5a7a8c'], [1, '#c8b49c']] : [[0, '#141442'], [0.4, '#2e2a72'], [0.75, '#6a4a88'], [1, '#c88a80']], { grain: 0.35, seed: 940 + alt }));
const stadt = () => memo('G stadt', () => { const r = prng(941); return Array.from({ length: 34 }, (_, i) => ({ x: 520 + i * 30, b: 26 + 16 * r(), h: 40 + 120 * r() * (0.6 + 0.4 * Math.sin(i * 0.5)), f: Array.from({ length: 6 }, () => [r(), r(), r()]) })); });
const nachtglut = () => memo('G nachtglut', () => plate(1100, 800, (x, y) => clamp(0.08 + 0.95 * Math.exp(-(((y - 620) / 260) ** 2)) * (0.75 + 0.25 * Math.sin(x * 0.004))), [[0, '#0e1140'], [0.3, '#2e2264'], [0.55, '#7a3a68'], [0.78, '#d0683f'], [1, '#ffb45c']], { grain: 0.3, seed: 942 }));
/** Die Nacht draußen, in Bildmaßen */
export function draussen(c, t, { glut = 1 } = {}) {
  c.drawImage(nachtglut(), 440, 0, 1100, 800); void glut;
  halo(c, 990, 610, 620, '#ff9a4c', 0.35 + 0.06 * Math.sin(t * 1.1), { flat: 0.3 });
  for (const { x, b, h, f } of stadt()) { form(c, kasten(x, 640 - h, b, h + 60), '#241a4a', sh(x + b, 0, x, 0, '#7a3f5c', 0.4)); for (const [u, v, w] of f) if (w > 0.55) { c.fillStyle = rgba('#ffd48a', 0.85); c.fillRect(x + 4 + u * (b - 12), 648 - h + v * (h - 16), 5, 7); } }
}
/** Flügel nach außen. offen 0..1 */
function fluegel(c, offen) {
  const [x, y, w, h] = FE; const a = 1.22 * offen; const f = 1 - 0.2 * Math.sin(a);
  for (const s of [-1, 1]) {
    const an = s < 0 ? x : x + w; const ende = an - s * -1 * (w / 2) * Math.cos(a) * 1; const e = s < 0 ? x + (w / 2) * Math.cos(a) : x + w - (w / 2) * Math.cos(a); void ende;
    const [y0, y1] = [mix(y + h / 2, y, f), mix(y + h / 2, y + h, f)];
    const Q = (u, v) => [mix(an, e, u), mix(mix(y, y0, u), mix(y + h, y1, u), v)];
    form(c, [Q(0, 0), Q(1, 0), Q(1, 1), Q(0, 1)], rgba('#b8c4f0', 0.14 + 0.1 * offen), sh(e, y, mix(e, an, 0.6), y + h, '#ffcf9a', 0.25));
    const b = 20;
    for (const p of [[Q(0, 0), Q(1, 0)], [Q(0, 1), Q(1, 1)], [Q(0, 0), Q(0, 1)], [Q(1, 0), Q(1, 1)], [Q(0, 0.36), Q(1, 0.36)]]) { strich(c, p, '#3a2f62', b); strich(c, p.map(([px, py]) => [px, py - 4]), '#d8b4a8', 6); }
    form(c, rund(e + (s < 0 ? -20 : 6), (y0 + y1) / 2, 14, 54, 6), '#e2b04a');
  }
}
/** Das Kind von hinten, im Schlafshirt, barfuß. arme = [[Ellbogen, Hand] links, rechts] in Tausendsteln der Körpergröße · alter 0..1 */
export function kindHinten(c, x, y, h, { t = 0, arme = [[[-132, -640], [-128, -500]], [[132, -640], [128, -500]]], alter = 0, ph = 0, amp = 0, nod = 0, weht = 0, l = 0.3, r = 1, vorn = 0 } = {}) {
  const [haut, hl, hd] = KIND.skin;
  const hemd = [stufe('#efe2c8', '#5f8a94', alter), stufe('#fff8e4', '#c4ece4', alter), stufe('#8f7ca4', '#22405c', alter)];
  const hose = [stufe(haut, '#2a3568', alter), stufe(hl, '#8a98d8', alter), stufe(hd, '#141a40', alter)];
  const haar = stufe('#1c1230', '#2a2140', alter);
  scaled(c, x, y, h / 1000, (q) => {
    const wi = amp * Math.sin(ph * TAU); const atem = 3 * Math.sin(t * 1.8);
    for (const s of [-1, 1]) { const hoch = amp * Math.max(0, s * Math.sin(ph * TAU)) * 46; const p = [[s * 48, -470], [s * 52, -250 - hoch * 0.4], [s * 50, -40 - hoch]]; form(q, (c2) => blob(c2, [[s * 50 - 34, -14 - hoch], [s * 50 - 30, -44 - hoch], [s * 50 + 30, -44 - hoch], [s * 50 + 34, -14 - hoch], [s * 50 + s * 12, 6 - hoch]]), haut, sh(s * 50 + 40, 0, s * 50, 0, hl, 0.7 * r)); form(q, limb(p, [54, 42 + 6 * alter, 27 + 14 * alter]), hose[0], sh(s * 48 + 60, 0, s * 48 + 10, 0, hose[1], 0.75 * r), sh(s * 48 - 60, 0, s * 48, 0, hose[2], 0.7), sh(0, -400, 0, -300, hose[2], 0.5)); }
    const armbild = (i) => { const s = i ? 1 : -1; const [el, ha] = arme[i]; const [ex, ey] = el; const [hx, hy] = ha; const dx = hx - ex; const dy = hy - ey; const n = Math.hypot(dx, dy) || 1; form(q, limb([[s * 96, -770 + atem], el, ha], [36, 31, 23]), haut, sh(hx + 50 * s * 0, Math.min(ey, hy) - 60, ex, Math.max(ey, hy), hl, 0.6 * (s > 0 ? r : l + 0.2)), sh(ex - 60, ey + 60, ex, ey - 20, hd, 0.5)); handShape(q, KIND, hx + (dx / n) * 18, hy + (dy / n) * 18, Math.atan2(dy, dx), s, 1.15, s);
      form(q, limb([[s * 92, -772 + atem], [mix(s * 96, ex, 0.62), mix(-770, ey, 0.62)]], [54, 50]), hemd[0], sh(0, -860, 0, -720, hemd[1], 0.6 * (s > 0 ? r : l)), sh(ex, ey + 40, s * 96, -760, hemd[2], 0.5)); };
    form(q, limb([[0, -800], [0, -880]], [34, 32]), haut, sh(40, 0, -10, 0, hl, 0.6 * r));
    form(q, (c2) => blob(q === c2 ? c2 : c2, [[-104, -812 + atem], [-40, -838 + atem], [40, -838 + atem], [104, -812 + atem], [122, -700], [116, -560], [128 + 10 * weht, -420 + 8 * Math.sin(t * 1.3)], [40, -404], [-50, -408], [-128, -420], [-114, -560], [-120, -700]]), hemd[0], sh(150, 0, 20, 0, hemd[1], 0.8 * r), sh(-150, 0, -40, 0, hemd[2], 0.6 + 0.2 * (1 - l)), sh(0, -400, 0, -520, hemd[2], 0.5));
    strich(q, spline([[-20, -720], [-34, -600], [-20, -470]], 12), rgba(hemd[2], 0.5), 7); strich(q, spline([[50, -700], [62, -580], [44, -450]], 12), rgba(hemd[2], 0.4), 6);
    // Kopf von hinten, Ohren, Haar
    const ky = -938 + 10 * nod; form(q, kreis(-60, ky + 14, 14), haut); form(q, kreis(60, ky + 14, 14), haut, sh(76, 0, 56, 0, hl, 0.9 * r));
    form(q, (c2) => blob(c2, [[-62, ky + 30], [-68, ky - 20], [-46, ky - 64], [0, ky - 78], [46, ky - 64], [68, ky - 20], [62, ky + 30], [34, ky + 62], [0, ky + 68], [-34, ky + 62]]), haar, sh(76, ky - 60, 10, ky, '#a86a5c', 0.65 * r), sh(-70, 0, -20, 0, '#0a0a24', 0.5));
    if (vorn > 0) { q.save(); q.beginPath(); blob(q, [[-60, ky + 30], [-66, ky - 20], [-44, ky - 62], [0, ky - 76], [44, ky - 62], [66, ky - 20], [60, ky + 40], [34, ky + 78], [-34, ky + 78]]); q.clip(); q.translate(-136 * (1 - vorn), 0); form(q, (c2) => blob(c2, [[-54, ky - 18], [-30, ky - 40], [10, ky - 30], [40, ky - 42], [56, ky - 14], [54, ky + 28], [30, ky + 66], [0, ky + 76], [-30, ky + 66], [-54, ky + 28]]), haut, sh(70, ky - 40, 0, ky + 20, hl, 0.75 * r), sh(-60, ky + 60, 0, ky, hd, 0.5)); q.restore(); }
    if (alter > 0) for (const s of [-1, 1]) for (let i = 0; i < 4; i++) strich(q, spline([[s * (65 - i * 6), ky - 18 + i * 4], [s * (62 - i * 5), ky + 14], [s * (54 - i * 5), ky + 44 - i * 2]], 8), rgba('#c4c2dc', 0.8 * alter), 3.4);
    form(q, (c2) => blob(c2, [[-26, ky - 66], [-6, ky - 100 + 3 * Math.sin(t * 1.4)], [26 + 16 * weht, ky - 104], [18, ky - 84], [44 + 10 * weht, ky - 82], [34, ky - 60]]), haar, sh(50, ky - 100, 0, ky - 70, '#a86a5c', 0.6 * r));
    armbild(0); armbild(1);
    void wi;
  });
}
/** Der nahe Arm liegt über dem Laken auf der Matratze */
function kindArm(c, t) {
  const [haut, hl, hd] = KIND.skin; const [hemd, ml, md] = KIND.coat; const a = 5 * Math.sin(t * 1.5); 
  const L = (p, r, f = haut) => form(c, limb(p, r), f, sh(0, Math.min(...p.map((q) => q[1])) - 60, 0, Math.max(...p.map((q) => q[1])) - 6, hl, 0.65), sh(0, Math.max(...p.map((q) => q[1])) + 60, 0, Math.min(...p.map((q) => q[1])) + 30, hd, 0.6));
  L([[400, 700], [448, 750], [556, 748]], [34, 28, 20]); handShape(c, KIND, 578, 746, 0.02, 1, 1.35, -1); // der Arm liegt auf der Matratze, Handfläche unten, Daumen zum Körper
  form(c, limb([[396, 692 - a * 0.5], [434, 738]], [44, 38]), hemd, sh(0, 650, 0, 730, ml, 0.6), sh(0, 810, 0, 750, md, 0.7));
}
/** Wach auf dem Bett: der eine Arm unter dem Kopf, ein Knie steht */
export function kindLiegt(c, t) {
  const [haut, hl, hd] = KIND.skin; const [hemd, ml, md] = KIND.coat; const a = 5 * Math.sin(t * 1.5); const w = 6 * Math.sin(t * 0.7);
  const L = (p, r, f = haut) => form(c, limb(p, r), f, sh(0, Math.min(...p.map((q) => q[1])) - 60, 0, Math.max(...p.map((q) => q[1])) - 6, hl, 0.65), sh(0, Math.max(...p.map((q) => q[1])) + 60, 0, Math.min(...p.map((q) => q[1])) + 30, hd, 0.6));
  L([[600, 700], [770, 706], [940, 716]], [46, 36, 25]); form(c, (q) => blob(q, [[930, 734], [936, 690], [962, 668], [976, 684], [968, 722], [958, 742]]), haut, sh(980, 660, 940, 720, hl, 0.7));
  L([[250, 678], [196, 616 + a * 0.4], [262, 650]], [30, 28, 24]); // Arm unter dem Kopf
  form(c, (q) => blob(q, [[196, 676], [206, 620], [256, 594], [306, 612], [322, 656], [300, 700], [246, 712]]), KIND.hair, sh(330, 590, 250, 660, '#a0645c', 0.55)); // Haar
  form(c, (q) => blob(q, [[262, 616], [302, 616], [326, 644], [320, 684], [288, 706], [256, 692]]), haut, sh(330, 600, 280, 660, hl, 0.7), sh(270, 716, 280, 670, hd, 0.5)); form(c, limb([[300, 690], [344, 700]], [28, 34]), haut);
  form(c, (q) => blob(q, [[330, 724], [336, 662 - a * 0.4], [420, 640 - a], [520, 650 - a * 0.7], [622, 660], [650, 700], [630, 744], [480, 752], [360, 750]]), hemd, sh(0, 620, 0, 720, ml, 0.85), sh(0, 770, 0, 700, md, 0.8), sh(300, 0, 400, 0, md, 0.4));
  L([[606, 706], [748, 566 + w], [822, 722]], [50, 40, 26]); form(c, (q) => blob(q, [[796, 742], [806, 706], [840, 700], [892, 726], [900, 742]]), haut, sh(900, 690, 830, 740, hl, 0.7));
}
const POSTER = [[44, 150, 250, 330, 0], [1596, 130, 254, 380, 1], [96, 520, 190, 150, 2]];
/** alter 0..1 · spalt px · wo · offen 0..1 Fensterflügel · figur(c) steht am Fenster · liegt 0..1 · wurf 0..1 = das Laken fliegt · licht 0..1 = der Streif · worte 0..1 je Wort des Plakats */
export function jugendzimmer(ctx, t, cam, { alter = 0, spalt = 14, wo = 0.705, offen = 0, figur = null, liegt = 1, wurf = -1, worte = [1, 1], glut = 1 }) {
  layer(ctx, cam, 1, (c) => {
    c.save(); c.beginPath(); c.rect(...FE); c.clip(); draussen(c, t, {}); c.restore();
    // Wand mit Fensteröffnung
    c.save(); c.beginPath(); c.rect(-700, -500, 3400, 1400); c.rect(FE[0], FE[1], FE[2], FE[3]); c.clip('evenodd');
    legt(c, zimmerwand(0));
    if (alter > 0) { const y = mix(-60, 900, s2(clamp(alter * 1.4))); c.save(); c.beginPath(); c.rect(-700, -500, 3400, 500 + y); c.clip(); legt(c, zimmerwand(1)); c.restore(); if (alter < 0.72) form(c, kasten(-300, y - 24, 2700, 30), '#e2ccb0', sh(0, y - 26, 0, y + 6, '#fff4dc', 0.8)); }
    c.restore();
    { fluegel(c, offen); for (const p of [[FE[0] - 12, FE[1] - 24, FE[2] + 24, 24], [FE[0] - 24, FE[1], 24, FE[3]], [FE[0] + FE[2], FE[1], 24, FE[3]], [FE[0] - 40, FE[1] + FE[3], FE[2] + 80, 30]]) form(c, kasten(...p), '#4a3f7a', sh(0, p[1] + p[3], 0, p[1], '#e8b494', 0.7)); }
    // Plakate fallen, Bilder kommen
    for (const [i, [x, y, w, h, n]] of POSTER.entries()) {
      const a = clamp((alter - 0.12 - 0.14 * i) / 0.3);
      const weg = a * a * 900;
      if (a < 1) { c.save(); c.translate(x + w / 2, y + weg); c.rotate(1.1 * a * (i % 2 ? -1 : 1)); c.translate(-w / 2, 0);
        form(c, kasten(8, 10, w, h), rgba('#0b0c30', 0.4)); form(c, kasten(0, 0, w, h), ['#c8546a', '#f0b04a', '#4a9a9a'][n], sh(w, 0, 0, h, ['#ffb49a', '#fff0b8', '#c4f4e4'][n], 0.6), sh(0, h, w, 0, ['#4a1f50', '#b05a3a', '#1c4a6a'][n], 0.4));
        if (n === 0) { for (let k = 0; k < 5; k++) strich(c, spline([[20, 90 + k * 40], [w * 0.35, 60 + k * 40], [w * 0.65, 110 + k * 40], [w - 20, 80 + k * 40]], 20), '#ffe4c4', 9); form(c, kreis(w / 2, 60, 26), '#ffe4c4'); }
        if (n === 1) { form(c, kreis(w / 2, 124, 66), '#d8543f', sh(w / 2 + 60, 60, w / 2 - 20, 130, '#ffd08a', 0.7)); for (let k = 0; k < 12; k++) { const g = (k / 12) * TAU + t * 0.06; strich(c, [[w / 2 + 80 * Math.cos(g), 124 + 80 * Math.sin(g)], [w / 2 + 102 * Math.cos(g), 124 + 102 * Math.sin(g)]], '#d8543f', 9); } type(c, 'NEXT', w / 2, 290, { size: 74, align: 'center', color: '#3a1a4a', a: 0.25 + 0.75 * worte[0] }); type(c, 'SUMMER', w / 2, 360, { size: 74, align: 'center', color: '#3a1a4a', a: 0.25 + 0.75 * worte[1] }); }
        if (n === 2) form(c, [[20, 130], [70, 50], [100, 90], [130, 40], [170, 130]], '#e4f8ec');
        for (const q of [[8, 8], [w - 8, 8]]) form(c, kreis(q[0], q[1], 6), '#fff0cc'); c.restore(); }
      const b = clamp((alter - 0.42 - 0.12 * i) / 0.3);
      if (b > 0) { const u = bk(b, 1.2); c.save(); c.translate(x + w / 2, y - 40 - 500 * (1 - u)); c.rotate(0.06 * ring(b * 1.4, 1.2, 2.4)); form(c, kasten(-w / 2 + 14, 52, w, h * 0.86), rgba('#0a1024', 0.45)); form(c, kasten(-w / 2, 40, w, h * 0.86), '#7a5a4a', sh(w / 2, 40, -w / 4, h, '#f0cca0', 0.75)); form(c, kasten(-w / 2 + 22, 62, w - 44, h * 0.86 - 44), '#d4dccc', sh(-w / 2, 40, w / 4, h * 0.6, '#fff8e4', 0.7)); form(c, (q) => blob(q, [[-w / 2 + 22, h * 0.86 + 18, 1], [-w / 2 + 22, h * 0.6], [-w * 0.1, h * 0.45], [w * 0.15, h * 0.62], [w / 2 - 22, h * 0.5], [w / 2 - 22, h * 0.86 + 18, 1]]), ['#5a8a8a', '#a86a5a', '#6a7ab0'][n], sh(0, h * 0.4, 0, h * 0.8, '#e8f0d8', 0.5)); c.restore(); }
    }
    { // zwei Bahnen, jede für sich, damit ihre Kante auch offen gerade hängt
      const m = VH.x + VH.w * wo; const k = { glut, t, farbe: '#231e52', hinten: false, spalt: 0 };
      const zu = 1 - s2(lin(20, 150, spalt));
      if (zu > 0) { form(c, kasten(m - spalt / 2 - 4, VH.y, spalt + 8, VH.h + 6), rgba(P.g1, zu), orb(m, VH.y + 300, 420, P.g0, 0.95 * zu)); }
      vorhang(c, VH.x, VH.y, m - spalt / 2 - VH.x, VH.h, { ...k, wo: 1, falten: 12 }); vorhang(c, m + spalt / 2, VH.y, VH.x + VH.w - m - spalt / 2, VH.h, { ...k, wo: 0, falten: 5 + Math.round(0) });
      form(c, rund(VH.x - 40, VH.y - 16, VH.w + 80, 14, 7), '#14123c', sh(0, VH.y - 18, 0, VH.y - 6, '#c08a70', 0.7)); for (const v of [VH.x - 44, VH.x + VH.w + 44]) form(c, kreis(v, VH.y - 9, 14), '#e2b04a', sh(v + 14, VH.y, v - 6, VH.y - 14, '#fff0b4', 0.7));
    }
  });
  layer(ctx, cam, 1.08, (c) => {
    form(c, kasten(-700, 764, 3400, 700), stufe('#2a2260', '#2a3a58', alter), sh(1190, 740, 1190, 1000, stufe('#a8604e', '#a88468', alter), 0.65), sh(-300, 900, 600, 900, '#0c0d34', 0.8), sh(0, 1200, 0, 960, '#0a0b2c', 0.7));
    for (let i = -3; i < 12; i++) strich(c, [[960 + (i - 5) * 130, 764], [960 + (i - 5) * 260, 1200]], rgba('#0c0d34', 0.4), 4);
    const m = VH.x + VH.w * wo; const br = Math.max(16, spalt * 0.42);
    form(c, [[m - br * 0.6, 766], [m + br * 0.6, 766], [m - 260 + br * 1.3, 1200], [m - 260 - br * 1.3, 1200]], rgba('#ffb060', 0.5 * glut), sh(m, 760, m - 120, 1100, '#ffd890', 0.6 * glut));
    figur?.(c);
  });
  layer(ctx, cam, 1.16, (c) => { // das Bett links, dicht vor uns
    const breit = 1030 + 60 * alter; const hoch = 1;
    form(c, rund(76, 520, 46, 560, 18), stufe('#1d1848', '#4a3040', alter), sh(126, 540, 86, 560, '#c07a5c', 0.7));
    form(c, (q) => blob(q, [[110, 744], [150, 688], [260, 676], [350, 700], [372, 744], [240, 766]]), '#c4b8dc', sh(380, 660, 220, 740, '#fff0dc', 0.75), sh(100, 780, 200, 720, '#4a4088', 0.7));
    if (alter > 0) { const v = bk(clamp((alter - 0.5) / 0.3), 1.2); if (v > 0) form(c, (q) => blob(q, [[180, 716 + 300 * (1 - v)], [230, 640 + 300 * (1 - v)], [340, 632 + 300 * (1 - v)], [430, 660 + 300 * (1 - v)], [440, 716 + 300 * (1 - v)], [300, 736 + 300 * (1 - v)]]), '#9fb4c4', sh(450, 620, 280, 720, '#fff4dc', 0.7), sh(180, 760, 260, 700, '#3a4a70', 0.6)); }
    form(c, [[104, 738], [breit, 738], [breit + 10, 800], [104, 800]], '#8a7cba', sh(breit + 20, 730, 500, 790, '#ffc99a', 0.7), sh(0, 810, 0, 760, '#3a3278', 0.5));
    if (liegt > 0) kindLiegt(c, t);
    // das Laken: zerwühlt am Fußende, im Wurf fliegt es hoch und fällt ans Fußende
    const l = wurf < 0 ? 0 : wurf; const o = Math.sin(Math.PI * clamp(l / 0.86));
    const lk = [[560 - 480 * o, 780 + 130 * o], [540 - 500 * o, 720 - 380 * o], [660 - 260 * o, 690 - 620 * o], [800 + 40 * o, 716 - 560 * o], [900 + 120 * o, 684 - 470 * o], [breit + 20 + 130 * o, 730 - 260 * o], [breit + 30 + 40 * o, 900 - 40 * o], [860, 880], [700, 910]];
    const laken = () => {
        form(c, (q) => blob(q, lk), stufe('#b9add8', '#a8bcc8', alter), sh(breit + 60, 640 - 600 * o, 600, 860, '#fff0de', 0.75), sh(500, 960, 760, 720 - 200 * o, '#4a3f86', 0.75));
    for (const f of [[[640, 720], [700, 790], [690, 880]], [[800, 720], [830, 800], [810, 870]], [[930, 710], [950, 790], [960, 880]]]) strich(c, spline(f.map(([x, y], i) => [x, y - [500, 300, 60][i] * o]), 14), rgba('#4a3f86', 0.45), 12);
    };
    laken();
    form(c, [[104, 800], [breit + 10, 800], [breit + 6, 1010], [110, 1010]], stufe('#3f3678', '#38506a', alter), sh(breit + 20, 0, 640, 0, '#c08078', 0.6), sh(0, 1040, 0, 850, '#0c0d34', 0.75));
    form(c, rund(breit - 6, 640, 40, 440, 16), stufe('#1d1848', '#4a3040', alter), sh(breit + 40, 660, breit, 670, '#ffc48a', 0.9));
    if (liegt > 0) kindArm(c, t);
    // Kopfhörer am Bettpfosten
    const k = clamp((alter - 0.2) / 0.3); if (k < 1) { c.save(); c.translate(breit + 14, 640 + 700 * k * k); c.rotate(0.08 * Math.sin(t * 1.3) + k); c.beginPath(); c.arc(0, 60, 58, Math.PI * 1.02, Math.PI * 1.98); c.strokeStyle = '#14123c'; c.lineWidth = 15; c.stroke(); for (const s of [-1, 1]) form(c, rund(s * 58 - 17, 50, 34, 66, 15), '#c8546a', sh(s * 58 + 20, 50, s * 58 - 10, 90, '#ffc4a4', 0.8), sh(s * 58 - 18, 120, s * 58, 80, '#4a1f50', 0.7)); c.restore(); }
    { const tief = s2(lin(0.05, 0.26, l)) * (1 - s2(lin(0.56, 0.8, l))); if (tief > 0) { c.save(); c.beginPath(); c.rect(-900, -900, 3400, 1700 + 330 * tief); c.clip(); laken(); c.restore(); } } // im Wurf fliegt es vor allem anderen
  });
}

// ════ S.04, S.05 · die Glut am Horizont: jeder Sommer eine Linie ════
const HITZE = [[0.34, 620, 70, '#5a2a5c', '#a84a5c'], [0.42, 560, 96, '#7a3458', '#d0634a'], [0.5, 486, 130, '#a04650', '#f08c4a']];
/** ruht 0..1 = die oberste Linie kommt zur Ruhe · hoeher 0..1 = dahinter wächst die nächste */
export function hitzelinien(ctx, t, cam, { ruht = 1, hoeher = 0, figur = null }) {
  layer(ctx, cam, 0.12, (c) => {
    legt(c, grund('hitzehimmel', [1150, 640, 900], [[0, '#0f1140'], [0.3, '#2c2264'], [0.6, '#7a3a6c'], [0.85, '#d86a48'], [1, '#ffc070']], { flach: 0.62 }));
    const w = wuerfel('G obenstern', 861, 300); for (let i = 0; i < 70; i++) { c.fillStyle = rgba('#fff2e4', (0.2 + 0.5 * w[i]) * (1 - 0.7 * hoeher) * (0.7 + 0.3 * Math.sin(t * 1.5 + i))); const g = 1.6 + 2.2 * w[i + 60]; c.fillRect(1920 * w[(i * 7) % 300], 380 * w[(i * 11) % 300], g, g); }
  });
  const grat = (x, basis, hoch, i) => basis - hoch * Math.exp(-(((x - 1180 - 60 * i) / 520) ** 2)) - hoch * 0.22 * Math.sin(x * 0.0042 + i * 1.7) + 7 * (1 - ruht * 0.75) * Math.sin(x * 0.012 + t * 2.4 + i);
  const linie7 = (c, basis, hoch, i, f, h, stark) => {
    const p = Array.from({ length: 70 }, (_, k) => { const x = -300 + k * 38; return [x, grat(x, basis, hoch, i)]; });
    const top = Math.min(...p.map((q) => q[1]));
    c.save(); c.globalCompositeOperation = 'screen'; for (const [b, a] of [[90, 0.13], [46, 0.2]]) strich(c, p, rgba(h, a * stark), b); c.restore();
    form(c, [...p, [2500, 1500], [-300, 1500]], f, sh(0, top - 20, 0, top + 210, h, 0.85));
    strich(c, p, h, 12); strich(c, p.map(([x, y]) => [x, y - 2]), '#fff0c0', 5);
  };
  if (hoeher > 0) layer(ctx, cam, 0.3, (c) => { const u = s2(hoeher); linie7(c, mix(690, 420, u), mix(40, 290, u), 3, '#c65a40', '#ffb052', 1 + u); halo(c, 1360, mix(600, 220, u), 620, '#ffc070', 0.6 * u, { flat: 0.6 }); });
  for (const [i, [d, b, h, f, l]] of HITZE.toReversed().entries()) layer(ctx, cam, d, (c) => linie7(c, b, h, 2 - i, f, l, i === 0 ? 1.2 : 0.5));
  layer(ctx, cam, 0.8, (c) => { // die Stadt davor, dunkel
    const r = memo('G hitzestadt', () => { const q = prng(951); return Array.from({ length: 52 }, (_, i) => [i * 46 - 240, 60 + 130 * q() * (0.5 + 0.5 * Math.sin(i * 0.4) ** 2), 40 + 10 * q(), q(), q(), q()]); });
    for (const [x, h, b, u, v, w] of r) { form(c, kasten(x, 850 - h, b, h + 400), '#1c1742', sh(x + b * 0.5, 850 - h - 10, x + b * 0.5, 850 - h + 50, '#c8604a', 0.55)); for (const [q, z] of [[u, v], [v, w], [w, u]]) if (q > 0.35) { c.fillStyle = rgba('#ffd48a', 0.9); c.fillRect(x + 6 + q * (b - 18), 862 - h + z * (h - 20), 7, 10); } }
    form(c, kasten(-400, 846, 2800, 600), '#1c1742', sh(0, 830, 0, 960, '#5a3058', 0.6));
  });
  figur?.(ctx);
}

// ════ S.06, S.07 · vom Fenster zurück, bis die ganze Wanne im Bild steht ════
export const HAUS7 = { x: 262, y: 950, w: 58, je: 2600 };
/** Das kleine Haus von außen, Fenstermitte im Ursprung, 2600 breit */
export function hausaussen(c, t, { morgen = 0 }) {
  const wand = stufe('#3f3a80', '#c99a94', morgen);
  form(c, kasten(-1300, -980, 2600, 2000), wand, sh(-1300, 0, 700, 0, stufe('#7a6cb4', '#ffe0b4', morgen), 0.6), sh(0, 1100, 0, 300, '#1c1a50', 0.6));
  for (let i = 0; i < 14; i++) strich(c, [[-1300, -900 + i * 140], [1300, -900 + i * 140]], rgba('#1c1a50', 0.25), 7);
  form(c, [[-1610, -900], [-260, -2060], [1610, -900]], stufe('#1c1c56', '#7a4c74', morgen), sh(-1500, -1900, 300, -900, stufe('#5a5aa8', '#ffb98a', morgen), 0.6));
  form(c, kasten(620, -60, 420, 1080), '#5a3458', sh(620, 0, 900, 0, '#e8a888', 0.6)); form(c, kreis(690, 520, 24), '#e2b04a');
  // das Fenster mit dem Kind
  form(c, kasten(-470, -300, 940, 610), '#e8c4a0'); form(c, kasten(-430, -262, 860, 530), '#3a2a60', orb(120, 60, 560, '#e89a5c', 0.8));
  form(c, kasten(150, -190, 190, 240), '#f0b04a'); form(c, kreis(245, -100, 46), '#d8543f');
  c.save(); c.beginPath(); c.rect(-430, -262, 860, 530); c.clip();
  kindHinten(c, -40, 640, 780, { t, vorn: 1, arme: [[[-160, -640], [-150, -486]], [[160, -640], [150, -486]]], l: 0.6, r: 0.9, nod: -1 });
  c.restore();
  for (const s of [-1, 1]) { form(c, [[s * 430, -262], [s * 690, -330], [s * 690, 350], [s * 430, 268]], rgba('#b8c4f0', 0.25), sh(s * 700, 0, s * 430, 0, '#ffe0b4', 0.35)); strich(c, [[s * 430, -262], [s * 690, -330], [s * 690, 350], [s * 430, 268]], '#6a5088', 24, { zu: true }); strich(c, [[s * 430, -80], [s * 690, -100]], '#6a5088', 18); }
  form(c, kasten(-520, 268, 1040, 60), '#8a6a94', sh(0, 260, 0, 320, '#ffe4c4', 0.8));
}
/** ruecken 0..1 = so weit ist die Kamera zurück. Endet genau in wannenbild mit cam (0, 0, 1) */
export function rueckfahrt(ctx, t, u, opt) {
  const D = 0.35 + 0.65 * 1.34;
  const z = Math.exp(mix(Math.log(1 / (HAUS7.w / HAUS7.je)), 0, u)); // Vergrößerung auf der Ebene des Hauses
  const camz = 1 + (z - 1) / D;
  const fensterY = HAUS7.y - 1020 * (HAUS7.w / HAUS7.je);
  const v = clamp((z - 1) / (1 / (HAUS7.w / HAUS7.je) - 1)) ** 0.16;
  const [px, py] = [mix(HAUS7.x, 960, s2(v)), mix(fensterY, 560, s2(v))];
  opt = { ...opt, gras: 1 - s2(lin(1.15, 1.9, z)) };
  const cam = { x: (HAUS7.x - W / 2 - (px - W / 2) / z) / 1.34, y: (fensterY - H / 2 - (py - H / 2) / z) / 1.34, z: camz };
  if (z < 1.8) wannenbild(ctx, t, cam, opt);
  else { // im schnellen Teil der Fahrt in halber Auflösung: 45fach vergrößert kostet das Bild sonst Sekunden, und bei dem Tempo sieht es niemand
    const [bild, c] = memo('G fahrtbild', () => canvas(960, 540)); c.reset(); c.scale(0.5, 0.5); c.save(); wannenbild(c, t, cam, opt); c.restore(); ctx.drawImage(bild, 0, 0, W, H);
  }
  const k = z * HAUS7.w / HAUS7.je;
  const a = s2(lin(1.25, 2.4, z));
  if (a > 0) { ctx.save(); ctx.globalAlpha *= a; scaled(ctx, px, py, k, (c) => {
    hausaussen(c, t, { morgen: opt.morgen });
const m = Math.round(opt.morgen * 32) / 32; const f = stufe('#0b1140', '#453868', m); const g = c.createLinearGradient(0, 985, 0, 3700); g.addColorStop(0, f); g.addColorStop(0.5, f); g.addColorStop(1, rgba(f, 0)); // der Hügel unter dem Haus läuft nach unten in den nächsten aus
    c.fillStyle = g; c.beginPath(); blob(c, [[-7000, 3700], [-4200, 2050], [-2200, 1190], [-1200, 990], [1300, 990], [2400, 1190], [4400, 2050], [7200, 3700]]); c.fill();
  }); ctx.restore(); }
}

// ════ S.08, S.09 · die drei legen ihren Plan auf den Wannenrand, ihr Licht wird die Leiter ════
export const RAND8 = { rad: [1450, 236], blatt: [1000, 812] };
const morgenhimmel = () => memo('G morgenhimmel', () => plate(2500, 1500, (x, y) => clamp(0.14 + 0.5 * lin(100, 1150, y) + 0.5 * Math.exp(-(((x - 620) / 620) ** 2 + ((y - 930) / 340) ** 2))), [[0, '#2f3486'], [0.3, '#5f55a4'], [0.55, '#b0728e'], [0.8, '#ea9f72'], [1, '#ffdc9c']], { grain: 0.3, seed: 960 }));
/** legt 0..1 = der Plan entrollt sich · tritt 0..1 = sie treten zurück · licht 0..1 = die Leiter aus Licht wächst · talk = [c, g, a] */
export function planrand(ctx, t, cam, { legt: l = 1, tritt = 0, licht = 0, talk = [0, 0, 0], schaut = 0, name = 0 }) {
  layer(ctx, cam, 0.3, (c) => { c.drawImage(morgenhimmel(), -290, -210); halo(c, 330, 660, 700, '#fff0c0', 0.7); form(c, oval(330, 640, 74, 74), '#fffbe4'); });
  layer(ctx, cam, 0.5, (c) => { for (const [b, h, f, g] of [[720, 120, '#a88cc0', '#f0bcb0'], [770, 80, '#8a70ac', '#e8a89c']]) { const p = Array.from({ length: 26 }, (_, i) => [-300 + i * 100, b - h * Math.abs(Math.sin(i * 1.3 + b)) * (0.5 + 0.5 * Math.sin(i * 0.7))]); form(c, [...p, [2300, 1300], [-300, 1300]], f, sh(0, b - h, 0, b + 40, g, 0.7)); } });
  const rand = Array.from({ length: 30 }, (_, i) => { const x = -300 + i * 88; return [x, 742 - 58 * Math.exp(-(((x - 900) / 1000) ** 2))]; });
  layer(ctx, cam, 1, (c) => {
    // der Hahn rechts, riesig: das Handrad ist das Ziel der Leiter
    hahn(c, 1450, 812, 780, { ansicht: 'seite', flip: true, auf: 0, t, tropfen: 0.8, licht: -1, rohr: 1200, fall: 40, hell: 1 });
    form(c, [...rand, [2300, 1400], [-300, 1400]], '#c4b4d4', sh(0, 690, 0, 840, '#fff2dc', 0.85), sh(2300, 1200, 900, 860, '#6a5ca4', 0.8), sh(0, 1250, 0, 900, '#544a94', 0.8));
    form(c, [...rand.map(([x, y]) => [x, y + 210]), [2300, 1400], [-300, 1400]], '#8f80b8', sh(0, 890, 0, 1080, '#6a5ca0', 0.85), sh(0, 1300, 0, 1000, '#332c74', 0.8));
    const R = RAND8.rad;
    // der Plan liegt auf dem Rand, flach gesehen
    const [bx, by] = RAND8.blatt; const e = q4(l);
    c.save(); c.translate(bx, by); c.transform(1, 0, -0.35, 0.36, 0, 0);
    form(c, kasten(-300 + 14, -170 + 22, 600 * e, 380), rgba('#5a4a88', 0.4)); form(c, kasten(-300, -190, 600 * e, 380), '#fbf2dc', sh(300, 190, -100, -100, '#d8c4b0', 0.6));
    c.save(); c.beginPath(); c.rect(-300, -190, 600 * e, 380); c.clip(); plan(c, 0, 0, 150, { u: 1 }); for (const s of [-1, 1]) for (let i = 0; i < 5; i++) strich(c, [[s * 210 - 50, -120 + i * 58], [s * 210 + 50 - 14 * (i % 3), -120 + i * 58]], rgba('#241f5c', 0.5), 10); c.restore();
    c.restore();
    if (e < 1 && e > 0) { c.save(); c.translate(bx - 300 + 600 * e, by); { const d = 1 - s2(lin(0.8, 1, e)); c.transform(Math.max(0.02, d), 0, 0, 1, 66 * (1 - d) * 0, 0); } form(c, [[-14 + 66, -74], [22 + 66, -74], [22 - 66, 74], [-14 - 66, 74]], '#e8d8b8', sh(-40, 0, 30, 0, '#fffaf0', 0.8)); c.restore(); }
    // Licht: aus jedem Kopf ein Strahl zum Fuß der Leiter, dann Sprosse um Sprosse
    const wer = [['claude', 210, 824, 430], ['gemini', 440, 778, 405], ['astra', 668, 800, 420]];
    const an = s2(lin(0.2, 0.36, licht)); const fuss = [1090, 742]; const N = 17; const ende = [R[0] - 60, R[1] + 26];
    const hell = s2(clamp(licht / 0.25));
    for (const [i, [w, x, y, h]] of wer.entries()) {
      const zx = x + -52 * tritt; const yy = y - 6 * tritt;
      kiSchatten(c, zx, yy, h, 0.35, 0.3, '#5a4a88');
      kiArme(c, w, zx, yy, h, { t: t + i, talk: talk[i], turn: 0.7 * (1 - 0.3 * schaut), nod: mix(-0.55, 0.65, schaut), rechts: armMix(ARM.haengt, ARM.schiebt, s2(lin(0, 0.12, l)) * (1 - s2(lin(0.72, 1, l))) * (0.9 + 0.1 * Math.sin(t * 5 + i))), on: 1, glow: 0.4 + 0.6 * hell, l: 1, r: 0.5, amp: tritt > 0 && tritt < 1 ? 0.7 : 0, ph: tritt * 1 });
      if (hell > 0) { const ky = yy - h * 0.86; const f = { claude: '#ffb088', gemini: '#9cc4ff', astra: '#c8f4e4' }[w]; const q = [mix(zx, fuss[0], hell), mix(ky, fuss[1], hell)]; const b = 26; form(c, [[zx - 5, ky], [q[0] - b * hell, q[1]], [q[0] + b * hell, q[1]], [zx + 5, ky]], rgba(f, 0.5)); strich(c, [[zx, ky], q], rgba('#ffffff', 0.7), 5); }
    }
    if (licht > 0.2) {
      const u = clamp((licht - 0.2) / 0.78); const [nx, ny] = [58, 14];
      halo(c, ...fuss, 210, '#fff4cc', 0.8 * an);
      const oben = [mix(fuss[0], ende[0], u), mix(fuss[1], ende[1], u)];
      for (const s of [-1, 1]) { const p = [[fuss[0] + s * nx, fuss[1] + s * ny], [oben[0] + s * nx * mix(1, 0.72, u), oben[1] + s * ny]]; c.save(); c.globalCompositeOperation = 'screen'; strich(c, p, rgba('#ffcf6a', 0.4), 40); c.restore(); strich(c, p, '#ffd468', 15); strich(c, p, '#fffbe4', 6); }
      for (let i = 1; i <= N; i++) { const v = i / N; if (v > u) break; const k = s2(clamp((u - v) * 9)); const m = [mix(fuss[0], ende[0], v), mix(fuss[1], ende[1], v)]; const b = mix(1, 0.72, v) * k; strich(c, [[m[0] - nx * b, m[1] - ny], [m[0] + nx * b, m[1] + ny]], '#ffd468', 13); strich(c, [[m[0] - nx * b, m[1] - ny - 2], [m[0] + nx * b, m[1] + ny - 2]], '#fffbe4', 5); }
      halo(c, ...oben, 170, '#fff4cc', 0.9 * an);
    }
  });
}

// ════ S.10 bis S.12 · das Kind zuerst, die Hand am Rad ════
export const RAD10 = { x: 1180, y: 1100, g: 1040 }; // Handrad: Mitte (1180, 372), r 312
export const RADM = [RAD10.x, RAD10.y - 0.7 * RAD10.g, 0.3 * RAD10.g];
const leiter10 = (u) => [mix(330, 868, u), mix(1260, 392, u)];
/** kind 0..1 = Weg des Kinds auf der Leiter · dreh = Winkel des Rads · greift 0..1 · schaut 0..1 = es schaut zu uns herunter · schild 0..1 = SUBSCRIBE · strahl */
export function handrad(ctx, t, cam, { kind = 1, dreh = 0, greift = 0, schaut = 0, schild = 0, strahl = 0.6, leuchtet = 0 }) {
  layer(ctx, cam, 0.3, (c) => { c.drawImage(morgenhimmel(), -290, -210); halo(c, 330, 700, 800, '#fff0c0', 0.75); form(c, oval(330, 690, 84, 84), '#fffbe4'); });
  layer(ctx, cam, 0.45, (c) => { const p = Array.from({ length: 26 }, (_, i) => [-300 + i * 100, 860 - 90 * Math.abs(Math.sin(i * 1.3)) * (0.5 + 0.5 * Math.sin(i * 0.7))]); form(c, [...p, [2300, 1500], [-300, 1500]], '#9a80b4', sh(0, 760, 0, 900, '#f0bcb0', 0.7)); });
  layer(ctx, cam, 0.75, (c) => { form(c, [[-400, 968], [2400, 968], [2400, 1500], [-400, 1500]], '#4a78c8', sh(330, 940, 700, 1200, '#ffe0b4', 0.85), sh(2300, 1100, 1300, 1000, '#2a3a90', 0.6)); for (let i = 0; i < 12; i++) { const y = 990 + i * 13; const x = 330 + 60 * Math.sin(t * 0.8 + i * 1.3); strich(c, [[x - 60 - 16 * i, y], [x + 60 + 16 * i, y]], rgba('#fff4d4', 0.55), 5); } });
  layer(ctx, cam, 1, (c) => {
    const [rx, ry, r] = RADM;
    halo(c, rx, ry, 760, '#ffe0a0', 0.4 + 0.4 * leuchtet);
    hahn(c, RAD10.x, RAD10.y, RAD10.g, { ansicht: 'vorn', auf: strahl, t, dreh, fall: 200, licht: -1, hell: 1 });
    if (schild > 0) { // das Schild sitzt auf der Nabe und dreht sich ein Stück mit
      c.save(); c.translate(rx, ry); c.rotate(clamp(dreh, -0.2, 0.2) * 0.5); const u = bk(clamp(schild), 1.3); c.scale(u, 1); const b = 560;
      form(c, rund(-b / 2 + 10, -74 + 16, b, 148, 26), rgba('#5a2f38', 0.45)); form(c, rund(-b / 2, -74, b, 148, 26), P.g2, sh(-b / 2, -80, b / 5, 60, '#fff8d8', 0.85), sh(b / 2, 80, 60, 0, '#a8621e', 0.6)); form(c, rund(-b / 2 + 14, -60, b - 28, 120, 18), '#fff3d2', sh(b / 2, 60, 0, 0, '#f0cc90', 0.6));
      type(c, 'SUBSCRIBE', 0, 38, { size: 108, align: 'center', color: '#2a1c50', sp: 2 }); c.restore();
    }
    // die Leiter aus Licht, darauf alle, das Kind zuerst
    const [a, b] = [leiter10(0), leiter10(1)]; const n = [62, 38];
    for (const s of [-1, 1]) { const p = [[a[0] + s * n[0], a[1] + s * n[1]], [b[0] + s * n[0], b[1] + s * n[1]]]; strich(c, p, '#e8a83c', 21); strich(c, p, '#ffe9a4', 12); }
    for (let i = 0; i < 19; i++) { const m = leiter10(i / 18.5); strich(c, [[m[0] - n[0], m[1] - n[1]], [m[0] + n[0], m[1] + n[1]]], '#e8a83c', 17); strich(c, [[m[0] - n[0], m[1] - n[1] - 3], [m[0] + n[0], m[1] + n[1] - 3]], '#fff4cc', 8); }
    // jeder lehnt mit der Leiter und hält beide Holme: u = Fuß auf der Leiter, phi = Neigung, Hände in Tausendsteln der Größe
    const holm = (u, side) => { const m = leiter10(u); return [m[0] + side * n[0], m[1] + side * n[1]]; }; const lang = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const steiger = (u, h, phi, mal) => {
      const F = leiter10(u); F[1] += 0.07 * h;
      const lok = ([x, y]) => { const [dx, dy] = [x - F[0], y - F[1]]; return [((dx * Math.cos(phi) + dy * Math.sin(phi)) / h) * 1000, ((-dx * Math.sin(phi) + dy * Math.cos(phi)) / h) * 1000]; };
      const arm = (side, hub) => { const H7 = lok(holm(Math.min(1, u + ((0.9 + 0.06 * hub) * h) / lang), side)); return [[(side * 98 + H7[0]) / 2 + side * 74, (-760 + H7[1]) / 2 + 40], H7]; };
      c.save(); c.translate(...F); c.rotate(phi); mal(arm, lok); c.restore();
    };
    const folge = [[0.43, LOOK.yellow, 'short'], [0.77, LOOK.plum, 'bob'], [1.1, MENGE[2].look, MENGE[2].hair]];
    for (const [i, [ab, look, hair]] of folge.entries()) { const s = Math.sin(t * 3 + i * 2); steiger(kind * 0.9 - ab, 340, 0.43, (arm) => {
      const [L, R7] = [arm(-1, s), arm(1, -s)]; mensch(c, look, 0, 0, 340, { t: t + i, hair, back: 1, amp: 0.5 * (1 - greift * 0.6), ph: t * 0.6 + i * 0.4, links: [[-L[0][0], L[0][1]], [-L[1][0], L[1][1]], -1.5], rechts: [...R7, -1.5], l: 1, r: 0.4 });
    }); }
    const s = Math.sin(t * 3.4); const wink = Math.sin(t * 5.2) * schaut;
    steiger(kind * 0.82, 440, mix(0.43, 0.14, greift), (arm, lok) => {
      const w = Math.PI + 0.5 + dreh; const ziel = lok([rx + r * Math.cos(w), ry + r * Math.sin(w)]); const mitte = (p, q, u) => p.map((e, i) => e.map((v, j) => mix(v, q[i][j], u)));
      const amRad = [[(96 + ziel[0]) / 2 + 60, (-770 + ziel[1]) / 2 + 60], ziel]; const winkt = [[-214, -800], [-226 + 34 * wink, -985]];
      kindHinten(c, 0, 0, 440, { t, vorn: schaut, nod: -2.2 * schaut, amp: 0.7 * (1 - greift), ph: t * 0.55, arme: [mitte(arm(-1, s), winkt, greift), mitte(arm(1, -s), amRad, greift)], l: 1, r: 0.6 });
    });
  });
}

// ── weitere Übergänge ──
/** Die Decke wird vom Rad gezogen: erst füllt sie das Bild, dann rutscht sie mit einem Saum nach rechts unten davon */
export const deckezug = ({ von, lead = 0.5, dur = 1.25 }) => ({
  k: 'fn', lead, dur,
  fn(ctx, u, before, after, t) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const [x, y] = von(t);
    const nah = s2(lin(0, 0.46, u)); const weg = s2(lin(0.4, 1, u));
    if (weg <= 0) { ctx.save(); const k = 1 + 1.6 * nah; ctx.translate(mix(x, 960, nah), mix(y, 540, nah)); ctx.scale(k, k); ctx.translate(-x, -y); before(ctx); ctx.restore(); } else after(ctx);
    const hoch = s2(lin(0.06, 0.44, u)); // die Wolle wächst aus dem Haufen, bis sie das Bild füllt
    if (hoch <= 0) return;
    const dx = 4300 * weg; const dy = 1500 * weg;
    const um = [];
    for (let i = 0; i <= 40; i++) { const a = (i / 40) * TAU; const [ex, ey] = [Math.cos(a), Math.sin(a)]; const r = Math.min(1500 / Math.max(0.01, Math.abs(ex)), 900 / Math.max(0.01, Math.abs(ey))); const klein = 380 + 60 * Math.sin(a * 3 + 1); const R = mix(klein * 0.55, Math.min(r, 1500), hoch) + 34 * Math.sin(a * 6 + t * 3) * (1 - hoch + weg); um.push([mix(x, 960, hoch) + ex * R + dx * (0.75 + 0.25 * ex), mix(y, 540, hoch) + ey * R + dy * (0.6 + 0.4 * Math.sin(a * 2))]); }
    ctx.save(); ctx.translate(-26 * weg * 4, 40); if (weg > 0) form(ctx, (q) => blob(q, um), rgba('#141240', 0.4)); ctx.restore();
    ctx.save(); ctx.beginPath(); blob(ctx, um); ctx.clip();
    ctx.translate(960 + dx, 540 + dy * 0.8); ctx.rotate(0.24 * weg); ctx.scale(mix(0.5, 1, hoch), mix(0.5, 1, hoch)); ctx.drawImage(wolldecke(), -1700, -1100, 3400, 2200);
    ctx.restore();
    ctx.save(); ctx.beginPath(); blob(ctx, um); ctx.clip();
    for (let i = 0; i < 5; i++) { const fx = 200 + i * 420 + dx * 0.96; strich(ctx, spline([[fx, -200 + dy * 0.5], [fx - 120 - 200 * weg, 420 + dy * 0.6], [fx + 60 - 420 * weg, 1300 + dy * 0.7]], 20), rgba('#2a1f58', 0.34 * hoch * (0.3 + weg)), 90); strich(ctx, spline([[fx + 90, -200 + dy * 0.5], [fx - 30 - 200 * weg, 420 + dy * 0.6], [fx + 150 - 420 * weg, 1300 + dy * 0.7]], 20), rgba('#fff4d8', 0.2 * hoch * (0.3 + weg)), 50); }
    ctx.restore();
    strich(ctx, [...spline([...um, um[0]], 160)], '#e9a93c', 20 * Math.max(0.3, hoch));
  },
});
/** Eine Speiche läuft wie ein Zeiger um die Nabe, hinter ihr liegt das neue Bild. Nabe und Rad stehen in beiden Bildern an derselben Stelle. A, B → [x, y, r] */
export const radzeiger = ({ A, B, lead = 0.35, dur = 1.15 }) => ({
  k: 'fn', lead, dur,
  fn(ctx, u, before, after, t) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const [ax, ay, ar] = A(t); const [bx, by, br] = B(t);
    const g = s2(lin(0, 0.9, u)); const w = s2(lin(0.1, 1, u)) * TAU;
    const [x, y] = [mix(ax, bx, g), mix(ay, by, g)]; const r = mix(ar, br, g);
    const lege = (r0, x0, y0, d) => { ctx.translate(x, y); ctx.scale(r / r0, r / r0); ctx.translate(-x0, -y0); d(ctx); };
    ctx.save(); lege(ar, ax, ay, before); ctx.restore();
    const a0 = -Math.PI / 2;
    ctx.save(); ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, 2600, a0, a0 + w); ctx.closePath(); ctx.clip(); lege(br, bx, by, after); ctx.restore();
    for (const a of [a0, a0 + w]) { const hell = Math.sin(Math.PI * u); strich(ctx, [[x, y], [x + 2600 * Math.cos(a), y + 2600 * Math.sin(a)]], rgba('#7a4a1e', hell), 20); strich(ctx, [[x, y], [x + 2600 * Math.cos(a), y + 2600 * Math.sin(a)]], rgba('#ffd98a', hell), 11); }
    halo(ctx, x, y, r * 1.1, '#ffe2a0', 0.55 * Math.sin(Math.PI * u));
  },
});
/** Eine Fliese löst sich von der Wand, dreht sich und ist die Rückseite des Fotos. A, B → [Mitte x, y, Breite, Höhe] */
export const kachelfoto = ({ A, B, ohne = (f) => f(), lead = 0.45, dur = 1.2 }) => ({
  k: 'fn', lead, dur,
  fn(ctx, u, before, after, t) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const [a, b] = [A(t), B(t)]; const q = q4(lin(0.04, 1, u));
    // alle Fliesen fallen aus der Wand, die eine kommt nach vorn
    const alt = foto(ctx, 'vor', before); const neu = foto(ctx, 'nach', after);
    ohne(() => after(ctx)); // die Wand ohne das Foto, das fliegt ja noch
    const [cw, ch] = [W / 8, H / 6];
    for (let j = 0; j < 6; j++) for (let i = 0; i < 8; i++) {
      const v = clamp((u - 0.05 - 0.42 * (((i * 5 + j * 3 + (i * j) % 7) % 17) / 17)) / 0.5); if (v >= 1) continue;
      ctx.save(); ctx.translate((i + 0.5) * cw, (j + 0.5) * ch + 1300 * v * v); ctx.rotate((i % 2 ? 1 : -1) * 0.9 * v * v); const k = 1 - 0.12 * v; ctx.scale(k, k); ausFoto(ctx, alt, [i * cw, j * ch, cw, ch], [-cw / 2 - 0.5, -ch / 2 - 0.5, cw + 1, ch + 1]); if (v > 0) strich(ctx, [[-cw / 2, -ch / 2], [cw / 2, -ch / 2], [cw / 2, ch / 2], [-cw / 2, ch / 2]], rgba('#e4ecff', 0.8 * Math.min(1, v * 6)), 4, { zu: true }); ctx.restore();
    }
    const hoch = Math.sin(Math.PI * q);
    ctx.save(); ctx.translate(mix(a[0], b[0], q), mix(a[1], b[1], q) - 60 * hoch); const dreht = Math.cos(q * TAU); ctx.scale(Math.max(0.04, Math.abs(dreht)) * (1 + 0.12 * hoch), 1 + 0.12 * hoch);
    const [w, h] = [mix(a[2], b[2], q), mix(a[3], b[3], q)];
    form(ctx, kasten(-w / 2, -h / 2, w, h), stufe('#8fa4e0', '#cdb492', q), sh(-w / 2, -h / 2, w * 0.3, h * 0.3, stufe('#dce6ff', '#fffaf0', q), 0.6), sh(w / 2, h / 2, 0, 0, stufe('#4a5cb0', '#b79a9c', q), 0.6));
    if (q < 0.25) { ctx.save(); ctx.globalAlpha *= 1 - s2(lin(0.05, 0.25, q)); ausFoto(ctx, alt, [a[0] - a[2] / 2, a[1] - a[3] / 2, a[2], a[3]], [-w / 2, -h / 2, w, h]); ctx.restore(); }
    if (q > 0.5) { ctx.globalAlpha *= s2(lin(0.55, 0.85, q)); ausFoto(ctx, neu, [b[0] - b[2] / 2, b[1] - b[3] / 2, b[2], b[3]], [-w / 2, -h / 2, w, h]); }
    ctx.restore();
  },
});
/** Das Bild klappt in Feldern um, von links nach rechts: jedes Feld wird eine Schranktür */
export const felderklapp = ({ nx = 8, ny = 4, lead = 0.45, dur = 1.15 } = {}) => ({
  k: 'fn', lead, dur,
  fn(ctx, u, before, after) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const [a, b] = [foto(ctx, 'vor', before), foto(ctx, 'nach', after)];
    ctx.fillStyle = '#12133f'; ctx.fillRect(-80, -80, W + 160, H + 160);
    const [w, h] = [W / nx, H / ny];
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
      const v = s2(clamp((u - 0.52 * ((i / (nx - 1)) * 0.75 + (j / (ny - 1)) * 0.25)) / 0.48)); const g = Math.abs(Math.cos(v * Math.PI)); if (g < 0.02) continue;
      const m = (i + 0.5) * w; const x = m - (w * g) / 2; const z = 1 + 0.06 * Math.sin(v * Math.PI);
      ausFoto(ctx, v < 0.5 ? a : b, [i * w, j * h, w, h], [x, (j + 0.5) * h - (h * z) / 2, w * g + 0.6, h * z + 0.6]);
      if (v > 0 && v < 1) { ctx.fillStyle = rgba(v < 0.5 ? '#12133f' : '#fff2d6', 0.4 * (1 - g)); ctx.fillRect(x, j * h, w * g + 0.6, h + 0.6); }
    }
  },
});
/** Der Röhrenfernseher geht aus: Strich, Punkt, und der Punkt fällt als Münze in den Topf. ziel(t) → [x, y] */
export const roehreaus = ({ ziel, lead = 0.45, dur = 1.25 }) => ({
  k: 'fn', lead, dur,
  fn(ctx, u, before, after, t) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const a = s2(lin(0.02, 0.36, u)); const b = s2(lin(0.28, 0.52, u)); const c1 = lin(0.5, 0.92, u);
    after(ctx);
    const dunkel = 1 - s2(lin(0.3, 0.95, u));
    ctx.save(); ctx.globalAlpha *= mix(0, 0.72, dunkel); ctx.fillStyle = '#0c0d34'; ctx.fillRect(-80, -80, W + 160, H + 160); ctx.restore();
    if (b < 1) { const [kx, ky] = [mix(1, 0.012, b), mix(1, 0.012, a)]; ctx.save(); ctx.translate(960, mix(540, 330, a)); ctx.scale(kx, ky); ctx.beginPath(); ctx.roundRect(-W / 2 - 40, -H / 2 - 40, W + 80, H + 80, 200 * a); ctx.clip(); ctx.translate(-960, -540); before(ctx); ctx.restore(); }
    const [zx, zy] = ziel(t);
    if (a > 0.6) { const hell = s2(lin(0.6, 1, a)) * (1 - s2(lin(0.7, 1, c1))); const br = mix(960, 10, b); halo(ctx, mix(960, zx, c1), mix(330, zy, c1 * c1), 160 + 180 * (1 - b), '#fff4cc', hell); if (b < 1) strich(ctx, [[960 - br, 330], [960 + br, 330]], '#fffbe4', 12); }
    if (b > 0.9 && c1 < 1) muenze(ctx, mix(960, zx, c1), mix(330, zy, c1 * c1) - 70 * Math.sin(Math.PI * c1), mix(14, 34, s2(lin(0, 0.3, c1))), c1 * 9);
  },
});
/** Der goldene Rand des Topfs weitet sich zum Ring, in dem die Menge steht. A, B → [x, y, rx, ry] */
export const ringwird = ({ A, B, lead = 0.45, dur = 1.15 }) => ({
  k: 'fn', lead, dur,
  fn(ctx, u, before, after, t) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const [a, b] = [A(t), B(t)]; const q = q4(lin(0, 0.72, u)); const auf = s2(lin(0.42, 1, u));
    const e = a.map((v, i) => mix(v, b[i], q));
    const [rx, ry] = [mix(e[2], 1700, auf), mix(e[3], 1250, auf)];
    ctx.save(); const k = 1 + 0.5 * q; ctx.translate(e[0], e[1]); ctx.scale(k, k); ctx.translate(-a[0], -a[1]); before(ctx); ctx.restore();
    ctx.save(); ctx.beginPath(); ctx.ellipse(e[0], e[1] - 160 * auf, rx, ry, 0, 0, TAU); ctx.clip(); ctx.globalAlpha *= s2(lin(0, 0.12, u)); after(ctx);
    ctx.globalAlpha *= 1 - s2(lin(0.1, 0.6, u)); form(ctx, (c) => c.ellipse(e[0], e[1], rx, ry, 0, 0, TAU), '#ffe08a'); ctx.restore();
    for (const [f, l] of [['#8a4f1e', 34], [P.g2, 24], ['#fff4c0', 8]]) { ctx.save(); ctx.beginPath(); ctx.ellipse(e[0], e[1] - 160 * auf, rx, ry, 0, 0, TAU); ctx.globalAlpha *= s2(lin(0, 0.14, u)); ctx.strokeStyle = f; ctx.lineWidth = l * (1 + 0.8 * auf); ctx.stroke(); ctx.restore(); }
  },
});
/** Das ganze Bild biegt sich zu einem kleinen Planeten, dann wächst die Erde darin */
export const planet = ({ boden = 800, mitte = [960, 560], lead = 0.5, dur = 1.5 } = {}) => ({
  k: 'fn', lead, dur,
  fn(ctx, u, before, after) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const alt = foto(ctx, 'vor', before);
    const b = q4(lin(0, 0.66, u)); const biegt = Math.max(0.0005, b);
    const auf = s2(lin(0.5, 1, u));
    after(ctx);
    if (auf > 0.99) return;
    ctx.save();
    if (auf > 0) { ctx.beginPath(); ctx.rect(-80, -80, W + 160, H + 160); ctx.arc(mitte[0], mitte[1], 1160 * auf, 0, TAU, true); ctx.clip('evenodd'); }
    ctx.fillStyle = mixHex('#4f86e2', '#1d2162', Math.round(b * 16) / 16); ctx.fillRect(-80, -80, W + 160, H + 160);
    const s = mix(1, 0.56, b); const R = (W * s) / (TAU * biegt); // Bogenlänge bleibt, der Kreis schließt sich
    const cx = mitte[0]; const gy = mix(boden, mitte[1] - (W * 0.56) / TAU, b); // Boden in der Mitte des Bilds
    const n = 120; const w = W / n; const tief = Math.min(R, (H - boden) * s);
    if (R < 60000) { // unter dem Bild geht der Boden weiter bis zur Mitte
      const N = 60; const halb = Math.PI * biegt; ctx.fillStyle = '#332a74'; ctx.beginPath(); for (let i = 0; i <= N; i++) { const a = mix(-halb, halb, i / N); ctx.lineTo(cx + (R - 4) * Math.sin(a), gy + R * (1 - Math.cos(a)) + 4); } ctx.lineTo(cx + 0.2 * R * Math.sin(halb), Math.min(gy + R, H + 200)); ctx.lineTo(cx - 0.2 * R * Math.sin(halb), Math.min(gy + R, H + 200)); ctx.closePath(); ctx.fill();
    }
    for (let i = 0; i < n; i++) {
      const a = ((i + 0.5) / n - 0.5) * TAU * biegt; const hoch = 1 + (boden * s) / R * 0.52;
      ctx.save(); ctx.translate(cx + R * Math.sin(a), gy + 2 * R * Math.sin(a / 2) ** 2); ctx.rotate(a);
      ausFoto(ctx, alt, [Math.max(0, i * w - 1), 0, w + 1, boden], [-(w * s * hoch) / 2 - 0.6, -boden * s, w * s * hoch + 1.2, boden * s]);
      ausFoto(ctx, alt, [i * w, boden - 1, w, H - boden], [-(w * s) / 2 - 0.6, -1, w * s + 1.2, tief]);
      ctx.restore();
    }
    ctx.restore();
    if (auf > 0) { ctx.save(); ctx.beginPath(); ctx.arc(mitte[0], mitte[1], 1160 * auf, 0, TAU); ctx.strokeStyle = rgba('#dff0ff', 0.9 * (1 - auf)); ctx.lineWidth = 16; ctx.stroke(); ctx.restore(); }
  },
});
/** Milch steigt durchs Bild, und wo sie war, liegt Schnee */
export const milchflut = ({ lead = 0.45, dur = 1.25 } = {}) => ({
  k: 'fn', lead, dur,
  fn(ctx, u, before, after, t) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const y = mix(H + 130, -420, 0.3 * u + 0.7 * s2(u));
    const dick = 330 * Math.sin(Math.PI * clamp(0.1 + 0.8 * u));
    const welle = (dy, f, g) => Array.from({ length: 41 }, (_, i) => [i * 50 - 40, y + dy + g * Math.sin(i * 0.42 * f + t * 3) + g * 0.5 * Math.sin(i * 0.9 * f - t * 4)]);
    before(ctx);
    const unten = welle(dick, 1.3, 30); const oben = welle(0, 1, 22);
    ctx.save(); ctx.beginPath(); trace(ctx, [...unten, [W + 80, H + 500], [-80, H + 500]]); ctx.clip(); after(ctx); ctx.restore();
    form(ctx, [...oben, ...unten.toReversed()], '#f4f8ff', sh(0, y + dick + 30, 0, y + dick * 0.3, '#b4c8ec', 0.85), sh(0, y - 20, 0, y + 50, '#ffffff', 0.9));
    for (let i = 0; i < 7; i++) form(ctx, kreis(140 + i * 270 + 20 * Math.sin(i), y - 50 - 40 * Math.abs(Math.sin(i * 2.1 + u * 5)), 9 + 7 * Math.abs(Math.sin(i * 3))), '#ffffff');
  },
});
/** Flammen lecken von unten hoch, in ihnen steht schon das neue Bild */
export const feuerwisch = ({ lead = 0.45, dur = 1.2 } = {}) => ({
  k: 'fn', lead, dur,
  fn(ctx, u, before, after, t) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const y = mix(H + 260, -640, 0.35 * u + 0.65 * s2(u));
    const rand = (dy, k) => { const p = []; for (let i = 0; i < 13; i++) { const x = -160 + i * 175; const h = 250 + 110 * Math.sin(i * 2.3 + k) + 60 * Math.sin(t * 6 + i * 1.7 + k); p.push([x, y + dy + 260], [x + 60 + 20 * Math.sin(t * 5 + i), y + dy + 120 - h * 0.4], [x + 96 + 26 * Math.sin(t * 7 + i * 2 + k), y + dy - h + 120, 1], [x + 130, y + dy + 90 - h * 0.2]); } return p; };
    before(ctx);
    halo(ctx, 960, y + 240, 1300, '#ff9a4c', 0.7, { flat: 0.45 });
    for (const [dy, k, f, h] of [[0, 0, '#c8503f', '#ff9a5c'], [90, 2, '#f08a3c', '#ffd07a'], [180, 4, '#ffcf6a', '#fff2c0']]) { const p = rand(dy, k); form(ctx, (q) => blob(q, [...p, [2300, y + 1700, 1], [-300, y + 1700, 1]]), f, sh(0, y + dy + 260, 0, y + dy - 160, h, 0.5)); }
    const p = rand(270, 5); ctx.save(); ctx.beginPath(); blob(ctx, [...p, [2300, 3000, 1], [-300, 3000, 1]]); ctx.clip(); after(ctx); ctx.restore();
  },
});
/** Ein Schornstein zieht dicht vor der Linse vorbei, hinter ihm steht der erste Pfeiler der Kathedrale */
export const pfeilerwisch = ({ lead = 0.5, dur = 1.2 } = {}) => ({
  k: 'fn', lead, dur,
  fn(ctx, u, before, after) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const q = 0.35 * u + 0.65 * s2(u); const b = 620; const x = mix(W + 80, -b - 120, q);
    ctx.save(); ctx.translate(-220 * q, 0); ctx.beginPath(); ctx.rect(-300, -80, x + b * 0.4 + 300 + 220 * q, H + 160); ctx.clip(); before(ctx); ctx.restore();
    ctx.save(); ctx.beginPath(); ctx.rect(x + b * 0.5, -80, W * 2, H + 160); ctx.clip(); ctx.translate(260 * (1 - q), 0); after(ctx); ctx.restore();
    const stein = s2(u);
    form(ctx, [[x + 40, -60], [x + b - 40, -60], [x + b, H + 60], [x, H + 60]], stufe('#1a1038', '#3a4688', stein), sh(x + b, 0, x + b * 0.5, 0, stufe('#8a3448', '#f0d8b0', stein), 0.8), sh(x, 0, x + b * 0.4, 0, stufe('#c85a44', '#1b2454', stein), 0.7));
    for (let i = 0; i < 9; i++) strich(ctx, [[x + 10, 40 + i * 130], [x + b - 10, 40 + i * 130]], rgba('#0c0d30', 0.35), 8);
  },
});
/** Der Lichtschaft über dem Topf wird schmal und ist der Spalt im Vorhang */
export const schaftwirdspalt = ({ spalt, lead = 0.5, dur = 1.3 }) => ({
  k: 'fn', lead, dur,
  fn(ctx, u, before, after, t) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const [bx, by, bw, bh] = spalt(t); const q = q4(lin(0, 0.6, u)); const auf = s2(lin(0.52, 1, u)); const saum = Math.min(260, 1200 * auf);
    const x = mix(960, bx, q);
    after(ctx);
    ctx.save(); ctx.beginPath(); ctx.rect(-100, -100, W + 200, H + 200); if (auf > 0) ctx.rect(x + 1500 * auf, -100, -3000 * auf, H + 200); ctx.clip('evenodd');
    ctx.translate(x - 960, 0); const k = 1 + 0.25 * q; ctx.translate(960, 640); ctx.scale(k, k); ctx.translate(-960, -640); before(ctx); ctx.restore();
    if (auf > 0 && auf < 1) for (const s of [-1, 1]) { const g = ctx.createLinearGradient(x + s * 1500 * auf, 0, x + s * (1500 * auf - saum), 0); g.addColorStop(0, 'rgba(10,12,48,.9)'); g.addColorStop(1, 'rgba(10,12,48,0)'); ctx.fillStyle = g; ctx.fillRect(Math.min(x + s * 1500 * auf, x + s * (1500 * auf - saum)), -80, saum, H + 160); }
    // Trapez → schmaler Streifen
    const p = morph([[960 - 330, -400], [960 + 330, -400], [960 + 90, 690], [960 - 90, 690]], [[bx - bw / 2, by], [bx + bw / 2, by], [bx + bw / 2, by + bh], [bx - bw / 2, by + bh]], q);
    const a = Math.sin(Math.PI * clamp(u * 1.02)) ** 0.5;
    halo(ctx, x, 420, 700, '#ffc870', 0.55 * a); form(ctx, p, rgba('#ffe9b0', mix(0.2, 0.96, q) * a));
  },
});

/** Kamerafahrt ans Handrad: das Rad des alten Bilds wächst auf das Rad des neuen, von dort öffnet sich das Bild. A, B → [x, y, Größe des Hahns] */
export const radblende = ({ A, B, lead = 0.4, dur = 1.2 }) => ({
  k: 'fn', lead, dur,
  fn(ctx, u, before, after, t) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const [a, b] = [A(t), B(t)]; const q = q4(lin(0, 0.86, u)); const g = Math.exp(mix(Math.log(a[2]), Math.log(b[2]), q)) / a[2];
    const [x, y] = [mix(a[0], b[0], q), mix(a[1], b[1], q)];
    ctx.save(); ctx.translate(x, y); ctx.scale(g, g); ctx.translate(-a[0], -a[1]); before(ctx); ctx.restore();
    const auf = s2(lin(0.5, 1, u)); if (auf <= 0) return;
    const r = 1750 * auf;
    ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.clip(); ctx.translate(x - b[0], y - b[1]); after(ctx); ctx.restore();
    ctx.save(); ctx.globalCompositeOperation = 'screen'; const l = ctx.createRadialGradient(x, y, Math.max(0, r - 150), x, y, r + 130); for (const [p, v] of [[0, 0], [0.5, 0.75], [1, 0]]) l.addColorStop(p, `rgba(255,214,140,${v * (1 - auf * 0.6)})`); ctx.fillStyle = l; ctx.beginPath(); ctx.arc(x, y, r + 130, 0, TAU); ctx.fill(); ctx.restore();
  },
});
/** Das große Rad kippt und schrumpft auf das Papierrad, um es herum steht schon das neue Bild. A, B → [x, y, rx, ry] */
export const radkippt = ({ A, B, lead = 0.35, dur = 1.2 }) => ({
  k: 'fn', lead, dur,
  fn(ctx, u, before, after, t) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const [a, b] = [A(t), B(t)]; const zu = s2(lin(0, 0.46, u)); const q = q4(lin(0.18, 1, u));
    const m = a.map((v, i) => mix(v, b[i], q)); const weit = [mix(1750, a[2] * 1.12, zu), mix(1750, a[3] * 1.12, zu)];
    const [rx, ry] = [mix(weit[0], b[2] * 1.1, q), mix(weit[1], b[3] * 1.1, q)];
    after(ctx);
    ctx.save(); ctx.beginPath(); ctx.ellipse(m[0], m[1], rx, ry, 0, 0, TAU); ctx.clip(); ctx.globalAlpha *= 1 - s2(lin(0.84, 0.99, u)); ctx.translate(m[0], m[1]); ctx.scale(m[2] / a[2], m[3] / a[3]); ctx.translate(-a[0], -a[1]); before(ctx); ctx.restore();
    const n = 1 - s2(lin(0.86, 1, u)); const d = Math.min(1, u * 8) * n;
    for (const [f, l] of [['#7a4a1e', 30], [P.g2, 20], ['#fff4c0', 7]]) { ctx.save(); ctx.globalAlpha *= d; ctx.beginPath(); ctx.ellipse(m[0], m[1], rx, ry, 0, 0, TAU); ctx.strokeStyle = f; ctx.lineWidth = l * mix(1, 0.3, q); ctx.stroke(); ctx.restore(); }
  },
});
/** Hinaus durchs Fenster: in der Öffnung steigt eine glühende Linie, darunter liegt schon das neue Bild; wer davorsteht, bleibt vor uns stehen. A(t) → Fenster [Mitte x, y, b, h], wer(ctx, q, u, t) malt die Figur */
export const glutsteigt = ({ A, wer, lead = 0.45, dur = 1.35 }) => ({
  k: 'fn', lead, dur,
  fn(ctx, u, before, after, t) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const a = A(t); const q = s2(lin(0.08, 1, u)); const zoom = Math.exp(mix(0, Math.log(Math.max(W / a[2], H / a[3]) * 1.06), q));
    const [x, y] = [mix(a[0], 960, q), mix(a[1], 540, q)]; const [w, h] = [a[2] * zoom, a[3] * zoom];
    ctx.save(); ctx.translate(x, y); ctx.scale(zoom, zoom); ctx.translate(-a[0], -a[1]); before(ctx); ctx.restore();
    const steigt = s2(lin(0, 0.62, u)); const ly = y + h / 2 + 60 - (h + 120) * steigt;
    const welle = Array.from({ length: 41 }, (_, i) => [x - w / 2 - 20 + (i * (w + 40)) / 40, ly - 60 * Math.sin((Math.PI * i) / 40) * Math.sin(Math.PI * steigt) + 9 * Math.sin(i * 0.7 + t * 6)]);
    ctx.save(); ctx.beginPath(); ctx.rect(x - w / 2, y - h / 2, w, h); ctx.clip();
    ctx.save(); ctx.beginPath(); welle.forEach(([px, py], i) => (i ? ctx.lineTo(px, py) : ctx.moveTo(px, py))); ctx.lineTo(x + w, y + h); ctx.lineTo(x - w, y + h); ctx.closePath(); ctx.clip();
    const k = Math.max(w / W, h / H); ctx.translate(x, y); ctx.scale(Math.min(1, k), Math.min(1, k)); ctx.translate(-960, -540); after(ctx, true); ctx.restore();
    const n = 1 - lin(0.55, 0.66, u); if (n > 0) for (const [f, l] of [[rgba('#ff9a4c', 0.35 * n), 70], [rgba('#ffb45c', n), 16], [rgba('#fff4cc', n), 6]]) strich(ctx, welle, f, l);
    ctx.restore();
    wer?.(ctx, q, u, t);
  },
});
/** Das Morgenlicht streicht als breites Band über das Bild. Vorher und nachher bleibt ein Ding an seinem Platz. A, B → [x, y, Breite] */
export const lichtband = ({ A, B, lead = 0.4, dur = 1.5 }) => ({
  k: 'fn', lead, dur,
  fn(ctx, u, before, after, t) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const [a, b] = [A(t), B(t)]; const q = s2(lin(0, 0.95, u)); const k = Math.exp(mix(0, Math.log(b[2] / a[2]), q));
    const [x, y] = [mix(a[0], b[0], q), mix(a[1], b[1], q)];
    const v = s2(lin(0.1, 1, u)); const kante = mix(-900, W + 760, v); const schief = 420;
    after(ctx); // erst das neue Bild ganz, darüber rechts der Kante das alte: beschnitten würden die winzigen Leute auf der Leiter flackern
    if (kante - schief < W + 80) { ctx.save(); ctx.beginPath(); ctx.moveTo(W + 700, -100); ctx.lineTo(kante + schief, -100); ctx.lineTo(kante - schief, H + 100); ctx.lineTo(W + 700, H + 100); ctx.closePath(); ctx.clip(); ctx.translate(x, y); ctx.scale(k, k); ctx.translate(-a[0], -a[1]); before(ctx); ctx.restore(); }
    ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.transform(1, 0, -schief / 640, 1, (schief * 540) / 640, 0); const g = ctx.createLinearGradient(kante - 460, 0, kante + 300, 0); for (const [p, w] of [[0, 0], [0.45, 0.5], [0.6, 0.95], [0.72, 0.5], [1, 0]]) g.addColorStop(p, `rgba(255,226,160,${w})`); ctx.fillStyle = g; ctx.fillRect(kante - 460, -120, 760, H + 240); ctx.restore();
  },
});

/** Das Licht sammelt sich: zum Rand hin wird das Bild indigoblau dunkler. a 0..1 = wie stark, (x, y) = wo es hell bleibt */
export function lichtsaum(ctx, a, x = 960, y = 480) {
  if (a <= 0) return;
  ctx.save(); ctx.globalCompositeOperation = 'multiply';
  const g = ctx.createRadialGradient(x, y, 260, x, y, 1280); const f = (v) => `rgb(${[42, 40, 104].map((c) => Math.round(mix(255, c, v * a))).join(',')})`;
  g.addColorStop(0, f(0.12)); g.addColorStop(0.35, f(0.36)); g.addColorStop(0.7, f(0.8)); g.addColorStop(1, f(1));
  ctx.fillStyle = g; ctx.fillRect(-500, -400, W + 1000, H + 800); ctx.restore();
}
