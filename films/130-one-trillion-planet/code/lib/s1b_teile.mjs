// Bauteile von Station B (1.39 bis 1.80): die Wanne, der Plan und das Kraftwerk. Alles reine Funktionen von t.
import {
  art, blob, clamp, dress, form, H, halo, handShape, layer, limb, lin, LOOK, memo, mix, mixHex, orb, osc, P, personF, personS, personT, plate, q4, rgba, s2, scaled, sh, soft, spline, stage, type, W, widthOf,
} from '../../../../bausatz/index.mjs';
import { hand, POSE } from '../../../../bausatz/hands.mjs';
import { hahn, ki, topf, tropfen, zehnHaehne } from './zeichen.mjs';
import { feld, flaeche, imBild, kasten, kiSchatten, kreis, oval, rund, strich, stufe, werkshof, wuerfel } from './s4b_teile.mjs';
import { autoSeite, daemmer, drehwisch, gleit } from './s5b_teile.mjs';
import { fueller, handruecken, plan, plankarte, planOrt, ZEICHEN, zeichenOrt } from './plan.mjs';
import { emaille, fliesenrand, imWannenbild, loewenfuss, ORT, SCHNITT, schnittpunkt, wanne, wannenbild, wannenschnitt, WASSER } from './wanne.mjs';

export { feld, flaeche, imBild, kasten, kreis, oval, rund, strich, stufe };
export const TAU = 2 * Math.PI;
/** 0..1 von a bis b, sanft an beiden Enden */
export const sanft = (t, a, b, e = s2) => e(lin(a, b, t));
/** Kamera auf die Stelle (wx, wy) des Bilds, Vergrößerung z */
export const auf = (wx, wy, z = 1) => ({ x: wx - W / 2, y: wy - H / 2, z });
/** Nachthimmel als große Platte: Licht bei [x, y], weit = Reichweite, stops von dunkel nach hell */
export const nachtplatte = (key, [lx, ly, weit], stops = NACHT, extra = null) => memo(`B platte ${key}`, () => plate(2500, 1500, (x, y) => clamp(0.1 + 0.8 * Math.exp(-((Math.hypot((x - 290 - lx) / weit, (y - 210 - ly) / (weit * 0.72)) * 1.05) ** 2)) + (extra ? extra(x - 290, y - 210) : 0)), stops, { grain: stops === ABEND || stops === LAMPE || stops === FRUEH ? 0.17 : 0.24, seed: 300 + key.length }));
export const NACHT = [[0, '#0b113e'], [0.25, '#17215c'], [0.55, '#304294'], [0.8, '#6072bc'], [1, '#a2aedf']];
/** Farbwelten mit einem zweiten, warmen Licht: Blau bleibt die Nacht, Amber kommt vom Dorf, vom Abend oder von einer Lampe */
export const ABEND = [[0, '#0e1346'], [0.25, '#272a6c'], [0.5, '#5c4a86'], [0.74, '#b0728a'], [0.88, '#e8a070'], [1, '#ffd596']];
export const LAMPE = [[0, '#11163f'], [0.28, '#2b2d66'], [0.55, '#6b5680'], [0.8, '#c08f7e'], [1, '#ffe2b0']];
export const FRUEH = [[0, '#141b56'], [0.25, '#343a84'], [0.5, '#7a6aa8'], [0.75, '#cf9fb0'], [1, '#ffe3bc']];
const abendlicht = (hoehe, weit = 260) => (x, y) => 0.62 * Math.exp(-(((y - hoehe) / weit) ** 2)); // ein warmer Streifen über dem Horizont
const platteDrauf = (c, p) => c.drawImage(p, -290, -210);
/** Dunst als weiche Schwade, 1200 × 500 */
const schwade = (key, seed, [f, hell], unschaerfe = 20) => soft(`B schwade ${key}`, 1200, 500, (c) => {
  const w = wuerfel(`B schwade ${key}`, seed, 200);
  for (let i = 0; i < 34; i++) {
    const u = i / 33;
    const g = (40 + 70 * w[i]) * Math.sin(Math.PI * (0.12 + 0.76 * u));
    const [x, y] = [150 + 900 * u, 250 + 90 * (w[40 + i] - 0.5) + 40 * Math.sin(u * 7)];
    form(c, oval(x, y, g * 1.5, g), f, sh(x - g, y - g, x + g * 0.6, y + g * 0.6, hell, 0.75));
  }
}, unschaerfe);
/** Dampf oder Rauch steigt aus x, y: wachsende Ballen. art 'weiss' | 'dunkel' */
const ballen = (ton) => soft(`B ballen ${ton}`, 220, 220, (c) => {
  const [f, h] = ton === 'weiss' ? ['#b7c3ec', '#fbf8f2'] : ton === 'gold' ? ['#e6a94a', '#ffe9b0'] : ['#3a3566', '#8d84b4'];
  form(c, kreis(110, 110, 62), f, sh(60, 60, 130, 130, h, 0.9));
  form(c, kreis(80, 124, 40), f, sh(50, 90, 90, 140, h, 0.8));
  form(c, kreis(146, 128, 38), f, sh(120, 90, 150, 150, h, 0.6));
}, 9);
export function dampf(c, t, x, y, { breit = 60, hoch = 380, wind = 90, ton = 'weiss', n = 12, a = 0.9, tempo = 0.14 } = {}) {
  if (a <= 0.01) return;
  const bild = ballen(ton);
  for (let i = 0; i < n; i++) {
    const u = (((t * tempo + i / n) % 1) + 1) % 1;
    const g = breit * (0.9 + 2.6 * u);
    c.save();
    c.globalAlpha *= a * lin(0, 0.08, u) * (1 - lin(0.5, 1, u));
    c.translate(x + wind * u ** 1.4 + breit * 0.22 * Math.sin(i * 2.4 + t * 0.6), y - hoch * u);
    c.rotate(i * 1.3 + t * 0.15);
    c.drawImage(bild, -g, -g, 2 * g, 2 * g);
    c.restore();
  }
}
const lampen = (c, x, y, w, h, an = 1, ton = P.g1) => { if (an > 0.02) { form(c, kasten(x, y, w, h), rgba(ton, an)); halo(c, x + w / 2, y + h / 2, Math.max(w, h) * 2.2, P.amber, 0.4 * an); } };

// ════ die drei KIs mit eigenen Armen ════
const KILOOK = { // Mantel und Handschuhe wie in bausatz/ai-figures.mjs
  claude: dress(['#c4623f', '#ffd9b0', '#6e2f2c'], ['#f0dcc0', '#fff8e6', '#b08a78'], {}),
  astra: dress(['#d9deea', '#ffffff', '#7f88b4'], ['#2a2f4c', '#aebbe8', '#12152c'], {}),
  gemini: dress(['#3f74e0', '#cfe2ff', '#1d2f86'], ['#dbe6ff', '#ffffff', '#8a9ad8'], {}),
};
/** Haltungen eines Arms: [Ellbogen, Hand, Drehung der Hand] der rechten Seite in Einheiten des Körpers, links gespiegelt */
export const ARM = {
  haengt: [[138, -606], [134, -452], Math.PI / 2],
  haelt: [[176, -600], [150, -520], 2.7],
  zeigt: [[214, -716], [386, -716], 0],
  tief: [[206, -640], [330, -520], 0.75],
  hoch: [[232, -800], [330, -960], -1.1],
  weit: [[232, -730], [392, -790], -0.35],
  stirn: [[262, -800], [170, -960], -2.6],
};
export const armMix = (a, b, u) => [[mix(a[0][0], b[0][0], u), mix(a[0][1], b[0][1], u)], [mix(a[1][0], b[1][0], u), mix(a[1][1], b[1][1], u)], mix(a[2], b[2], u)];
/** Wo die Hand eines Arms auf dem Bild liegt, seite −1 links, 1 rechts */
export const handOrtKi = (x, y, h, arm, seite) => [x + seite * arm[1][0] * h / 1320, y + arm[1][1] * h / 1320];
/** Wie ki(), aber mit zwei eigenen Armen: links, rechts = ARM.… oder armMix(…) */
export function kiArme(ctx, wer, x, y, h, { links = ARM.haengt, rechts = ARM.haengt, t = 0, l = 1, r = 0.6, ...rest } = {}) {
  ki(ctx, wer, x, y, h, { t, l, r, ...rest, arms: 'none' });
  kiArm(ctx, wer, x, y, h, -1, links, { t, hell: l });
  kiArm(ctx, wer, x, y, h, 1, rechts, { t, hell: r });
}
/** Ein Arm allein, damit etwas zwischen Körper und Hand liegen kann */
export function kiArm(ctx, wer, x, y, h, seite, arm, { t = 0, hell = 1 } = {}) {
  const look = KILOOK[wer];
  const [mantel, licht, tief] = look.coat;
  scaled(ctx, x, y, h / 1320, (c) => {
    c.translate(0, -1.6 * Math.sin(t * 1.85));
    const [el, ha, w] = arm;
    const p = [[98, -752], el, ha].map(([px, py]) => [seite * px, py]);
    const [dx, dy] = [p[2][0] - p[1][0], p[2][1] - p[1][1]];
    const n = Math.hypot(dx, dy) || 1;
    handShape(c, look, p[2][0] + (dx / n) * 20, p[2][1] + (dy / n) * 20, seite > 0 ? w : Math.PI - w, seite);
    form(c, limb(p, [46, 43, 30]), mantel, sh(0, p[1][1] + 70, 0, p[1][1] - 30, tief, 0.7), sh(p[1][0], p[1][1] - 90, p[1][0], p[1][1] - 8, licht, 0.35 + 0.5 * hell), sh(seite * 60, -640, seite * 130, -660, tief, 0.5));
  });
}

// ════ 1.39 · der dunkle See, über dem die Scheibe CLAUDE steht ════
/** Naht A → B (docs/MOTION.md): Wasserkante y 700, Farbe #10204f, Nacht P.ink, CLAUDE steht bei x 960 auf der Kante, sein Spiegelbild darunter */
export const SEE = { kante: 700, ki: [960, 706, 330], spiegel: 800 };
export function see(ctx, t, cam = {}, { an = 1, name = 1, redet = 0, zeigt = 0 } = {}) {
  layer(ctx, cam, 0.5, (c) => {
    c.drawImage(memo('B see nacht', () => plate(2500, 1500, (x, y) => clamp(0.04 + 0.7 * Math.exp(-((Math.hypot((x - 1250) / 900, (y - 850) / 520) * 1.2) ** 2))), [[0, P.ink], [0.3, '#101c54'], [0.65, '#2a4a94'], [1, '#5f92cc']], { grain: 0.26, seed: 310 })), -290, -210);
    const w = wuerfel('B see sterne', 311, 200);
    for (let i = 0; i < 60; i++) { c.fillStyle = rgba('#e6ecff', 0.25 + 0.5 * w[i]); const g = 1.5 + 1.8 * w[60 + i]; c.fillRect(-200 + 2300 * w[120 + i], -120 + 620 * w[(i * 3) % 200], g, g); }
  });
  layer(ctx, cam, 1, (c) => {
    form(c, kasten(-300, SEE.kante, 2520, 900), WASSER.grund, sh(0, SEE.kante, 0, SEE.kante + 130, '#2c4a94', 0.6), sh(0, 1200, 0, 820, WASSER.tief, 0.8));
    // Spiegelbild: dieselbe Figur kopfüber, vom Wasser zerschnitten
    const [x, fuss, h] = SEE.ki;
    const haltung = { t, on: an, talk: redet, nod: -0.45, turn: 0.35 * zeigt, tilt: 0.05 * zeigt, l: 0.5, r: 0.5, rechts: armMix(ARM.haengt, ARM.tief, zeigt), glow: 0.7 };
    halo(c, x, SEE.spiegel + 60, 420, '#e08a5c', 0.34 * an, { flat: 0.55 });
    c.save();
    c.beginPath(); c.rect(-300, SEE.kante + 5, 2520, 700); c.clip();
    c.translate(0, 2 * fuss - 4); c.scale(1, -1);
    kiArme(c, 'claude', x, fuss, h, { ...haltung, glow: 0.2 });
    c.restore();
    for (let i = 0; i < 22; i++) { // das Wasser davor: dunkle Bänke, nach unten dichter
      const v = i / 21;
      form(c, oval(x + 16 * Math.sin(t * 1.9 + i * 1.3), SEE.kante + 14 + 16.5 * i, 150 + 60 * v, 2.6 + 4.6 * v), rgba('#132657', 0.72 + 0.2 * v));
    }
    form(c, kasten(-300, SEE.kante + 5, 2520, 900), rgba('#10204f', 0.3));
    for (let i = 0; i < 26; i++) { // kleine Wellen
      const v = ((i * 0.618) % 1) ** 1.6;
      const y = SEE.kante + 14 + 520 * v;
      const px = -200 + ((i * 397 + t * (12 + 26 * v)) % 2350);
      form(c, oval(px, y, 40 + 120 * v, 1.6 + 3 * v), rgba('#7f9ce0', 0.32));
    }
    strich(c, [[-300, SEE.kante], [2220, SEE.kante]], rgba('#8fb0ea', 0.5), 3);
    halo(c, x, fuss - h * 0.62, 300, '#e08a5c', 0.4 * an);
    kiArme(c, 'claude', x, fuss, h, haltung);
    if (name > 0) type(c, 'CLAUDE', x, fuss - h - 26, { size: 34, font: 'sans', weight: 700, sp: 6, align: 'center', color: P.cream, a: name });
  });
}

// ════ 1.42 · im Zulauf des Hahns, aufgeschnitten ════
const ROHR = { oben: 446, unten: 790, wand: 58, ab: [150, 430], x: [700, 1040, 1370, 1700] };
const maschinchen = (i) => art(`B maschinchen ${i}`, 320, 330, (c) => { // stehen mit dem Fuß auf y 300, Rohrstutzen darunter bei x 160
  const [f, h, d] = [['#c9d2f2', '#ffffff', '#6d7cc4'], ['#e8dcc4', '#fffaf0', '#94849c'], ['#93a8e6', '#e4ecff', '#3f52a4'], ['#dfe4f6', '#ffffff', '#5f6fb8']][i];
  if (i === 0) { // Fabrik
    form(c, [[26, 300], [26, 190], [88, 150], [88, 190], [150, 150], [150, 190], [212, 150], [212, 300]], f, sh(26, 200, 130, 240, h, 0.9), sh(216, 300, 130, 230, d, 0.7));
    for (const [x, y] of [[222, 60], [262, 96]]) form(c, [[x, 300], [x + 5, y], [x + 27, y], [x + 32, 300]], f, sh(x, 0, x + 18, 0, h, 0.9), sh(x + 34, 0, x + 14, 0, d, 0.8));
    for (let k = 0; k < 4; k++) lampen(c, 44 + k * 42, 230, 24, 30, 1);
  } else if (i === 1) { // Auto
    form(c, (q) => blob(q, [[14, 274, 1], [16, 226], [70, 210], [112, 152], [214, 152], [256, 212], [304, 226], [308, 274, 1]], { k: 0.6 }), f, sh(40, 160, 150, 250, h, 0.9), sh(300, 290, 190, 230, d, 0.7));
    form(c, [[88, 212], [120, 168], [156, 168], [156, 212]], '#25357f'); form(c, [[168, 212], [168, 168], [208, 168], [236, 212]], '#25357f');
    for (const x of [82, 240]) { form(c, kreis(x, 272, 29), '#141c56'); form(c, kreis(x, 272, 13), f); }
  } else if (i === 2) { // Herd mit Topf und Flamme
    form(c, rund(50, 150, 220, 150, 8), f, sh(50, 150, 170, 260, h, 0.85), sh(272, 300, 170, 230, d, 0.75));
    form(c, rund(76, 196, 168, 84, 8), '#25357f'); lampen(c, 92, 212, 136, 52, 0.9, P.g2);
    form(c, rund(98, 72, 124, 62, 12), P.g2, sh(98, 0, 170, 0, P.g0, 0.9), sh(224, 0, 170, 0, P.g4, 0.8));
    for (let k = 0; k < 5; k++) form(c, [[108 + k * 24, 150], [116 + k * 24, 128], [124 + k * 24, 150]], '#8fe4ff');
  } else { // Schiff
    form(c, [[4, 232], [308, 220], [280, 300], [36, 300]], f, sh(10, 230, 150, 290, h, 0.85), sh(300, 300, 180, 250, d, 0.75));
    for (const [x, y, w, col] of [[36, 188, 52, P.g2], [92, 188, 52, '#7f95de'], [92, 148, 52, P.cream], [36, 148, 52, '#5a72cc']]) form(c, kasten(x, y, w, 38), col, sh(x, y, x + w, y + 38, '#ffffff', 0.35));
    form(c, kasten(180, 128, 76, 98), P.cream, sh(180, 128, 240, 200, '#ffffff', 0.8)); lampen(c, 192, 146, 50, 20, 1);
    form(c, [[206, 128], [210, 72], [238, 72], [240, 128]], '#5a72cc', sh(206, 0, 226, 0, h, 0.7));
  }
}, 1.6);
/** drueckt 0..1 = wie stark sie Rauch hineindrücken, laeuft 0..1 = das dunkle Wasser strömt */
export function rohrbild(ctx, t, cam, { drueckt = 1, laeuft = 1 } = {}) {
  layer(ctx, cam, 0.5, (c) => { platteDrauf(c, nachtplatte('rohr dorf', [1500, 60, 900], [[0, '#0b1140'], [0.3, '#18225e'], [0.6, '#2f3f90'], [1, '#8088c4']])); halo(c, 1100, 470, 1000, '#ff9c4a', 0.8, { flat: 0.36 }); });
  layer(ctx, cam, 1, (c) => {
    const { oben, unten, wand, ab, x } = ROHR;
    const innen = (q) => { q.moveTo(2300, oben + wand); q.lineTo(ab[0] + 70, oben + wand); q.bezierCurveTo(ab[0], oben + wand, ab[0], oben + wand + 30, ab[0], oben + wand + 90); q.lineTo(ab[0], 1300); q.lineTo(ab[1], 1300); q.lineTo(ab[1], unten + 60); q.bezierCurveTo(ab[1], unten, ab[1] + 10, unten, ab[1] + 70, unten); q.lineTo(2300, unten); q.closePath(); };
    // Wand des Rohrs: Messing
    form(c, (q) => { q.moveTo(2300, oben); q.lineTo(ab[0] + 60, oben); q.bezierCurveTo(ab[0] - wand - 20, oben, ab[0] - wand, oben + 60, ab[0] - wand, oben + 170); q.lineTo(ab[0] - wand, 1300); q.lineTo(ab[1] + wand, 1300); q.lineTo(ab[1] + wand, unten + wand); q.lineTo(2300, unten + wand); q.closePath(); }, P.g3, sh(0, oben - 6, 0, oben + 44, P.g1, 0.95), sh(0, unten + wand + 4, 0, unten + 16, P.g5, 0.85), sh(ab[0] - wand, 0, ab[0] - 10, 0, P.g1, 0.8));
    for (const [i, px] of x.entries()) { // Stutzen
      form(c, kasten(px - 42, oben - 40, 84, 60), P.g2, sh(px - 42, 0, px, 0, P.g0, 0.9), sh(px + 42, 0, px + 6, 0, P.g4, 0.85));
      form(c, rund(px - 54, oben - 52, 108, 22, 6), P.g2, sh(px - 54, 0, px, 0, P.g0, 0.95), sh(px + 54, 0, px + 8, 0, P.g4, 0.85));
      const hub = 1 + 0.012 * Math.sin(t * 9 + i * 2);
      c.drawImage(maschinchen(i), px - 160, oben - 52 - 300 * hub, 320, 330 * hub);
    }
    c.save();
    c.beginPath();
    innen(c);
    c.clip();
    form(c, kasten(0, oben, 2300, 900), '#16205e', sh(0, oben + 40, 0, unten, '#38489c', 0.75));
    for (const px of x) form(c, kasten(px - 26, oben, 52, wand + 4), '#38489c');
    // Rauch: aus jedem Stutzen nach unten, dann nach links
    const bild = schwade('rauch', 320, ['#5c5688', '#b0a4cc'], 12);
    for (const [i, px] of x.entries()) for (let k = 0; k < 5; k++) {
      const u = (((t * 0.55 + k / 5 + i * 0.13) % 1) + 1) % 1;
      const [sx, sy] = [px - 340 * u ** 1.8, oben + 20 + 210 * Math.sin(Math.min(1, u * 1.5) * Math.PI / 2)];
      const g = 0.16 + 0.5 * u;
      c.save();
      c.globalAlpha *= 0.85 * drueckt * lin(0, 0.12, u) * (1 - lin(0.6, 1, u));
      c.drawImage(bild, sx - 600 * g, sy - 250 * g, 1200 * g, 500 * g);
      c.restore();
    }
    // das Wasser unten: aus Rauch wird Wasser
    const wy = (px) => unten - 108 + 26 * Math.max(0, (px - 500) / 1500) + 7 * Math.sin(px * 0.012 + t * 3.1) + 4 * Math.sin(px * 0.03 + t * 4.3);
    const top = Array.from({ length: 50 }, (_, i) => { const px = ab[0] - 10 + i * 44; return [px, wy(px)]; });
    const vorn = mix(2300, ab[0] - 20, laeuft);
    form(c, [...top.filter(([px]) => px >= vorn), [2300, 1300], [Math.max(vorn, ab[0] - 20), 1300]], WASSER.grund, sh(0, unten - 120, 0, unten - 20, '#4468bc', 0.85), sh(ab[1] + 20, 900, ab[0] + 60, 900, '#3a5cb0', 0.6), sh(0, 1200, 0, 860, WASSER.tief, 0.8));
    for (let i = 0; i < 26; i++) { // Strömung nach links, dann den Fall hinunter
      const u = (((t * (0.32 + 0.08 * (i % 3)) + i / 26 * 3) % 1) + 1) % 1;
      if (i % 3 < 2) { const px = mix(2000, ab[1] - 30, u); strich(c, [[px, unten - 74 + (i * 37) % 60], [px + 90, unten - 74 + (i * 37) % 60]], rgba('#8fadf0', 0.5 * laeuft * Math.sin(Math.PI * u)), 5); } else { const px = ab[0] + 24 + (i * 53) % 230; const y = mix(unten - 60, 1200, u); strich(c, [[px, y], [px, y + 110]], rgba('#8fadf0', 0.5 * laeuft * Math.sin(Math.PI * u)), 6); }
    }
    c.restore();
    innen && strich(c, [[2300, oben + wand], [ab[0] + 70, oben + wand]], rgba(P.g0, 0.55), 5);
  });
}
/** Ort der Mündung im Wannenbild, durch die wir hineinfahren */
export const muendungFeld = (cam) => { const [x, y, z] = imWannenbild(cam, 1156, 250); return [x, y, 84 * z, 47 * z]; };

// ════ 1.43, 1.44, 1.46 · du am großen Rad ════
export const RAD = { hahn: [700, 716, 580], du: [1010, 380], wasser: 960 };
/** dreh = Drehung in rad, strahl 0..1, zurueck 0..1 = du trittst zurück, klopft 0..1 = klopfst die Hände ab, stemmt −1..1 = Schwung */
export function radbild(ctx, t, cam, { dreh = 0, strahl = 1, zurueck = 0, klopft = 0, stemmt = 0, tropf = 0, ruhig = 0, ohneRad = false } = {}) {
  layer(ctx, cam, 0.4, (c) => {
    platteDrauf(c, nachtplatte('rad dorf', [420, 330, 800], [[0, '#0b1140'], [0.25, '#18225e'], [0.5, '#2f3f90'], [0.75, '#6a6db0'], [1, '#c9b4cc']]));
    for (const [px, r, a] of [[200, 620, 0.85], [1500, 760, 0.95]]) halo(c, px, 800, r, '#ff9c4a', a, { flat: 0.36 });
    form(c, [[-300, 790], [60, 700], [300, 772], [640, 668], [980, 780], [1300, 690], [1560, 764], [1840, 676], [2300, 780], [2300, 1200], [-300, 1200]], '#262c70', sh(900, 830, 900, 660, '#d88a68', 0.5));
    { const v = wuerfel('B rad dorf', 337, 120); for (let i = 0; i < 40; i++) { const [px, py] = [-60 + 2060 * v[i], 800 + 60 * v[40 + i]]; form(c, kasten(px, py, 5, 6), P.g1); halo(c, px, py, 16, P.amber, 0.5 + 0.3 * Math.sin(t * 2 + i)); } }
    const w = wuerfel('B rad sterne', 331, 200);
    for (let i = 0; i < 46; i++) { c.fillStyle = rgba('#eef2ff', 0.3 + 0.5 * w[i]); const g = 2 + 2 * w[60 + i]; c.fillRect(-100 + 2200 * w[120 + i], -100 + 640 * w[(i * 3) % 200], g, g); }
  });
  layer(ctx, cam, 0.62, (c) => { // hinterer Rand der Wanne, weit unten
    form(c, (q) => q.ellipse(900, 1040, 1350, 205, 0, 0, TAU), '#5a69b4', sh(900, 830, 900, 940, '#33418c', 0.7));
    form(c, (q) => { q.ellipse(900, 1010, 1420, 250, 0, Math.PI, 2 * Math.PI); q.ellipse(900, 1030, 1340, 190, 0, 0, Math.PI, true); q.closePath(); }, '#a9b6e2', sh(-300, 800, 900, 900, '#fbf8ee', 0.95), sh(2200, 900, 1100, 900, '#5a6ab4', 0.8), sh(1900, 760, 1500, 860, '#ffb878', 0.7));
  });
  layer(ctx, cam, 0.8, (c) => {
    form(c, (q) => q.ellipse(900, 1080, 1380, 210, 0, 0, TAU), WASSER.grund, sh(0, 870, 0, 1010, '#3d5fb2', 0.8), sh(-200, 900, 500, 1000, '#5f84d6', 0.5), sh(0, 1200, 0, 1000, WASSER.tief, 0.7));
    const [hx] = RAD.hahn;
    for (let i = 0; i < 6; i++) {
      const u = (((t * 0.5 + i / 6) % 1) + 1) % 1;
      strich(c, Array.from({ length: 41 }, (_, k) => [hx + 44 + (50 + 420 * u) * Math.cos((k / 40) * TAU), 968 + (50 + 420 * u) * 0.17 * Math.sin((k / 40) * TAU)]), rgba('#c4d6ff', 0.6 * (1 - u) * lin(0, 0.12, u) * (0.12 + 0.88 * strahl) * (1 - ruhig)), 4);
    }
  });
  layer(ctx, cam, 1, (c) => {
    const [hx, hy, g] = RAD.hahn;
    const [dx, dy] = RAD.du;
    const fig = (hinter) => {
      const x = dx + 170 * zurueck;
      const h = 318;
      if (klopft > 0.001 && klopft < 0.5) personT(c, x, dy, h, { t, u: klopft * 2, side: -1, look: LOOK.yellow, l: 0.7, r: 0.7 });
      else if (klopft >= 0.5) personF(c, x, dy, h, { t, look: LOOK.yellow, arms: 'carry', hold: s2(lin(0.5, 1, klopft)) * (0.84 + 0.16 * Math.abs(Math.sin(t * 7))), l: 1, r: 0.35, nod: 0.25 });
      else personS(c, x, dy, h, { t, look: LOOK.yellow, flip: true, arms: zurueck > 0.25 ? 'down' : 'open', bow: 0.24 * (1 - zurueck) + 0.1 * stemmt, act: 1, nod: 0.35 * (1 - zurueck), ph: zurueck * 1.1 + stemmt * 0.06, amp: zurueck > 0 && zurueck < 1 ? Math.min(1, 6 * (1 - zurueck)) : 0.35, l: 0.35, r: 1 });
    };
    hahn(c, hx, hy, g, { ansicht: 'seite', flip: true, auf: strahl, t, dreh, fall: 330, hell: 1, licht: -1, rohr: 1500, tropfen: tropf });
    fig(false);
    if (strahl > 0.02) halo(c, hx, 960, 190 * (0.4 + 0.6 * strahl), '#cfdcff', 0.4 * strahl, { flat: 0.3 });
  });
}
export const radKreis = (cam) => { const [hx, hy, g] = RAD.hahn; const [x, y, z] = imBild(cam, 1, hx + 0.06 * g, hy - 0.92 * g); return [x, y, 0.27 * g * z, 0.0756 * g * z]; };

// ════ 1.45 · die Fliesen als Messlatte ════
export const ZITAT1 = { x: 580, y: [330, 480], size: 142 };
export function messlatte(ctx, t, cam, { pegel, share = [0, 0], strahl = 0.5, an = 1, redet = 0, zeigt = 0, schaut = 0 } = {}) {
  fliesenrand(ctx, t, cam, {
    pegel,
    schrift: (c, unter) => {
      const farbe = unter ? '#0b1340' : '#18226a';
      c.save(); c.globalAlpha *= an;
      if (!unter) form(c, [[150, 800], [390, 800], [470, 850], [230, 850]], rgba('#2a3680', 0.4));
      form(c, kasten(118, 812, 330, 26), '#a0acdc', sh(118, 0, 400, 0, '#ffffff', 0.7)); form(c, kasten(118, 838, 330, 60), '#5d6db6', sh(118, 838, 118, 890, '#2a3680', 0.7)); // die Seifenstufe, auf der er steht
      kiArme(c, 'claude', 280, 818, 610, { t, talk: redet, turn: 0.45, nod: -0.2 + 0.3 * schaut * -1, tilt: 0.05 * redet, l: 1, r: 0.5, rechts: armMix(ARM.haengt, ARM.zeigt, zeigt), links: armMix(ARM.haengt, [[186, -640], [262, -742], -0.7], schaut), glow: 0.35 });
      if (!unter) type(c, 'CLAUDE', 280, 176, { size: 32, font: 'sans', weight: 700, sp: 5, align: 'center', color: '#18226a' });
      c.restore();
      for (const [i, zeile] of ['“A half-closed tap', 'still fills the bath.”'].entries()) {
        const n = share[i] * zeile.length;
        let x = ZITAT1.x;
        for (let k = 0; k < zeile.length; k++) { const a = clamp(n - k); if (a > 0) type(c, zeile[k], x, ZITAT1.y[i], { size: ZITAT1.size, color: farbe, a }); x = ZITAT1.x + widthOf(c, zeile.slice(0, k + 1), { size: ZITAT1.size }) + 16 * (zeile.slice(0, k + 1).split(' ').length - 1); }
      }
    },
    davor: (c) => { // der halbe Strahl fällt rechts herein
      const [x, b] = [1650, 20 + 46 * strahl];
      const kante = (s) => Array.from({ length: 24 }, (_, i) => { const y = -240 + ((pegel + 250) * i) / 23; return [x + s * (b / 2 + 4 * Math.sin(y * 0.03 - t * 11 + s)), y]; });
      if (strahl > 0.01) {
        form(c, [...kante(-1), ...kante(1).reverse()], '#1c337c', sh(x - b / 2, 0, x, 0, '#7f9fe8', 0.9), sh(x + b / 2, 0, x + 4, 0, '#0d1a4c', 0.8));
        for (let i = 0; i < 5; i++) { const u = (((t * 0.8 + i / 5) % 1) + 1) % 1; strich(c, Array.from({ length: 25 }, (_, k) => [x + (30 + 230 * u) * Math.cos((k / 24) * TAU), pegel + 6 + (30 + 230 * u) * 0.1 * Math.sin((k / 24) * TAU)]), rgba('#eaf1ff', 0.8 * (1 - u) * lin(0, 0.15, u)), 4); }
        form(c, oval(x, pegel + 4, 52, 13), rgba('#eaf1ff', 0.8));
      }
    },
  });
}

// ════ 1.47 · Gold läuft in das Handrad ════
export const GROSSRAD = [1290, 486, 330];
const speichen = (c, x, y, r, dreh, farbe, breit) => { for (let i = 0; i < 5; i++) { const w = dreh + (i * TAU) / 5; strich(c, spline([[x + r * 0.16 * Math.cos(w), y + r * 0.16 * Math.sin(w)], [x + r * 0.5 * Math.cos(w + 0.18), y + r * 0.5 * Math.sin(w + 0.18)], [x + r * 0.84 * Math.cos(w), y + r * 0.84 * Math.sin(w)]], 14), farbe, breit); } };
/** Ein Handrad von vorn als Gefäß: dunkles Messing, fuell 0..1 = Gold darin */
export function grossrad(c, x, y, r, { fuell = 0, dreh = 0, t = 0 } = {}) {
  form(c, kreis(x + r * 0.09, y + r * 0.12, r * 1.04), rgba('#0a1038', 0.5));
  c.save();
  c.beginPath();
  kreis(x, y, r * 0.86)(c);
  c.clip();
  form(c, kasten(x - r, y - r, 2 * r, 2 * r), '#1c2868', sh(x - r, y - r, x + r * 0.4, y + r * 0.3, '#4a5cae', 0.8));
  if (fuell > 0) {
    const fy = y + r * 0.86 - 1.72 * r * fuell;
    const o = Array.from({ length: 31 }, (_, i) => [x - r + (2 * r * i) / 30, fy + 6 * Math.sin(i * 0.6 + t * 3) + 3 * Math.sin(i * 1.3 - t * 2)]);
    halo(c, x, fy, r * 1.3, P.g2, 0.7 * lin(0, 0.12, fuell));
    form(c, [...o, [x + r, y + r], [x - r, y + r]], P.g2, sh(0, fy - 4, 0, fy + 90, P.g0, 0.9), sh(0, y + r, 0, y + r * 0.2, P.g3, 0.85));
    strich(c, o, P.g0, 6);
  }
  c.restore();
  speichen(c, x + 5, y + 8, r, dreh, rgba('#0a1038', 0.5), r * 0.13);
  speichen(c, x, y, r, dreh, P.g3, r * 0.12);
  speichen(c, x - r * 0.018, y - r * 0.02, r, dreh, P.g1, r * 0.04);
  form(c, kreis(x, y, r * 0.19), P.g3, sh(x - r * 0.18, y - r * 0.18, x + r * 0.05, y + r * 0.05, P.g0, 0.9), sh(x + r * 0.2, y + r * 0.2, x, y, P.g5, 0.8));
  form(c, (q) => { q.arc(x, y, r, 0, TAU); q.arc(x, y, r * 0.84, 0, TAU, true); }, P.g3, sh(x - r, y - r, x + r * 0.1, y + r * 0.1, P.g0, 0.95), sh(x + r, y + r, x, y, P.g5, 0.85));
}
/** Honigschwerer Goldstrang entlang einer Rinne, u 0..1 = wie weit er schon ist */
export function goldstrang(c, punkte, breit, u, t, { rinne = 1 } = {}) {
  const p = spline(punkte, 40);
  if (rinne > 0) { strich(c, p.map(([x, y]) => [x + 4, y + breit * 0.55]), rgba('#0a1038', 0.45), breit * 1.5); strich(c, p, P.g5, breit * 1.65); strich(c, p.map(([x, y]) => [x, y + breit * 0.1]), '#2a1c30', breit * 1.25); }
  if (u <= 0) return;
  const q = p.slice(0, Math.max(2, Math.round(p.length * clamp(u))));
  strich(c, q, P.g2, breit);
  strich(c, q.map(([x, y], i) => [x, y - breit * 0.2 + 2 * Math.sin(i * 0.7 - t * 5)]), P.g0, breit * 0.26);
  halo(c, ...q.at(-1), breit * 2.4, P.g1, 0.6);
}
/** gekippt 0..1, fliesst 0..1 = Strang, fuell = Stand im Rad 0..0.5 */
export function goldbild(ctx, t, cam, { gekippt = 0, fliesst = 0, fuell = 0, worte = 0, dreh = 0, rad = true } = {}) {
  layer(ctx, cam, 0.5, (c) => {
    platteDrauf(c, nachtplatte('gold nacht', [900, 300, 1000], [[0, '#0a0f38'], [0.3, '#161f58'], [0.6, '#2a3880'], [0.85, '#4c5aa6'], [1, '#7f86c4']]));
    halo(c, 420, 380, 760, '#e8963e', 0.55); halo(c, 1290, 560, 420 + 900 * fuell, '#ffae52', 0.35 + 1.0 * fuell);
  });
  layer(ctx, cam, 1, (c) => {
    const [rx, ry, r] = GROSSRAD;
    strich(c, [[rx, ry + 60], [rx, 1300]], '#2a2f74', 86, { rund: false }); strich(c, [[rx - 22, ry + 60], [rx - 22, 1300]], '#7f8fd4', 16, { rund: false });
    const rinne = [[560, 424], [700, 470], [850, 486], [980, 470 + 14], [rx - r * 0.8, ry - 30]];
    c.save();
    c.translate(400, 400);
    c.rotate(0.42 * gekippt);
    topf(c, 0, 116, 440, { fuell: 1 - 0.5 * clamp(fliesst * 0.4 + fuell * 1.2), t, kipp: 0.75, glanz: 0.8 });
    c.restore();
    for (const x of [880]) strich(c, [[x, 480], [x, 1300]], '#2a2f74', 26, { rund: false });
    goldstrang(c, rinne, 34, fliesst, t);
    if (rad) grossrad(c, rx, ry, r, { fuell, dreh, t });
    if (fliesst >= 1) { // fällt ins Rad
      const fy = ry + r * 0.84 - 1.68 * r * fuell;
      const f = spline([[rx - r * 0.8, ry - 30], [rx - r * 0.7, ry], [rx - r * 0.66, Math.max(ry + 20, fy)]], 24);
      strich(c, f.slice(0, Math.max(2, Math.ceil(f.length * lin(1, 1.25, fliesst)))), P.g1, 24);
    }
    if (worte > 0) {
      c.save(); c.globalAlpha *= worte;
      type(c, 'ABOUT 1/2', 200, 720 + 20 * (1 - worte), { size: 128, color: P.g0 });
      type(c, 'OF THE MONEY SHUTS THE TAP', 206, 784 + 20 * (1 - worte), { size: 34, font: 'sans', weight: 600, sp: 3, color: '#cdd6f6' });
      c.restore();
    }
  });
}

// ════ Übergänge ════
/** 1.39 → 1.40: der See bleibt stehen, hinter ihm hebt sich die weiße Wand der Wanne aus der Nacht. Auch der Schluss der Naht A → B */
export const auftauchen = ({ lead = 0.45, dur = 0.95 } = {}) => ({
  k: 'fn', lead, dur,
  fn(ctx, u, before, after) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    before(ctx);
    ctx.save();
    ctx.globalAlpha *= s2(lin(0, 0.75, u));
    after(ctx);
    ctx.restore();
  },
});

// ════ 1.48 · vier Terrassen am Berg ════
const TERRASSEN = [[520, 806, 760], [770, 640, 640], [1090, 470, 560], [1410, 300, 470]]; // Mitte x, Kante y, Breite
const drehspitze = (c, x, y, r, w, farbe, hell) => { for (let i = 0; i < 3; i++) { const a = w + (i * TAU) / 3; const [co, si] = [Math.cos(a), Math.sin(a)]; form(c, [[x - si * r * 0.07, y + co * r * 0.07], [x + co * r * 0.3 - si * r * 0.09, y + si * r * 0.3 + co * r * 0.09], [x + co * r, y + si * r], [x + si * r * 0.05, y - co * r * 0.05]], farbe, sh(x - r, y - r, x + r * 0.4, y + r * 0.4, hell, 0.8)); } form(c, kreis(x, y, r * 0.1), farbe, sh(x - r * 0.1, y - r * 0.1, x, y, hell, 0.8)); };
/** Windrad: Fuß x, y, Nabe h darüber */
export function windrad(c, x, y, h, w, { farbe = '#c9d4f4', hell = '#ffffff', dunkel = '#5b6cb4' } = {}) {
  form(c, [[x - h * 0.026, y], [x - h * 0.012, y - h], [x + h * 0.012, y - h], [x + h * 0.026, y]], farbe, sh(x - h * 0.03, 0, x + h * 0.004, 0, hell, 0.9), sh(x + h * 0.03, 0, x, 0, dunkel, 0.8));
  drehspitze(c, x, y - h, h * 0.56, w, farbe, hell);
}
/** Kühlturm: Fuß x, y (Mitte), b breit, h hoch */
export function kuehlturm(c, x, y, b, h, { farbe = '#aab6e4', hell = '#f7f4ea', dunkel = '#38468f', licht = -1 } = {}) {
  form(c, (q) => { q.moveTo(x - b / 2, y); q.bezierCurveTo(x - b * 0.3, y - h * 0.4, x - b * 0.27, y - h * 0.72, x - b * 0.33, y - h); q.lineTo(x + b * 0.33, y - h); q.bezierCurveTo(x + b * 0.27, y - h * 0.72, x + b * 0.3, y - h * 0.4, x + b / 2, y); q.closePath(); }, farbe,
    sh(x + licht * b * 0.5, 0, x + licht * b * 0.02, 0, hell, 0.92), sh(x - licht * b * 0.5, 0, x - licht * b * 0.04, 0, dunkel, 0.92));
  form(c, oval(x, y - h, b * 0.33, b * 0.05), dunkel, sh(x, y - h - b * 0.05, x, y - h + b * 0.05, farbe, 0.5));
}
/** an(i) 0..1 = Terrasse i arbeitet, strom 0..1 = der Strang unten glüht */
export function terrassen(ctx, t, cam, { an = () => 1, strom = 1 } = {}) {
  layer(ctx, cam, 0.4, (c) => {
    platteDrauf(c, nachtplatte('terrassen abend', [330, 560, 1000], ABEND, abendlicht(720, 230)));
    halo(c, 330, 430, 520, '#ffc27a', 0.8); form(c, kreis(330, 430, 84), '#ffe9b4', sh(330, 530, 330, 420, '#ffb060', 0.7));
  });
  const S = (i) => TERRASSEN[i];
  for (let i = 3; i >= 0; i--) {
    const [mx, y, b] = S(i);
    const a = an(i);
    layer(ctx, cam, 0.7 + 0.1 * (3 - i), (c) => {
      const l = mx - b / 2;
      // Bergflanke unter der Terrasse
      form(c, [[l - 40, y], [l - 90, y + 26], [l - 60, y + 90], [l - 200, 1400], [2400, 1400], [2400, y - 60], [mx + b / 2 + 60, y]], stufe('#31408e', '#2a3884', i / 3), sh(l - 220, y + 60, l + 380, y + 300, '#c98a90', 0.8), sh(2300, 1300, 1200, y + 200, '#141d5c', 0.85));
      form(c, [[l - 50, y - 12], [2400, y - 12], [2400, y + 16], [l - 82, y + 16]], '#9fb0e6', sh(l - 60, 0, l + b, 0, '#ffdca8', 0.9), sh(2400, 0, mx + b * 0.2, 0, '#3a4a9a', 0.8));
      if (i === 0) for (let k = 0; k < 5; k++) { // Sonnenfelder, kippen dem Licht nach
        const px = l + 60 + k * 142;
        const w = -0.52 + 0.14 * Math.sin(t * 0.5);
        c.save(); c.translate(px + 40, y - 74); strich(c, [[0, 0], [0, 66]], '#aab6e4', 9); c.rotate(w);
        form(c, rund(-62, -12, 124, 20, 3), '#2348a8', sh(-62, -10, 40, 6, '#8fb8ff', 0.9)); form(c, [[-62, -12], [62, -12], [62, -7], [-62, -7]], rgba(P.g0, 0.25 + 0.75 * a));
        c.restore();
      }
      if (i === 0 && a > 0) halo(c, l + 360, y - 80, 330, P.g1, 0.5 * a, { flat: 0.4 });
      if (i === 1) for (const [k, px] of [90, 268, 452].entries()) windrad(c, l + px, y - 8, 190 + 26 * (k % 2), t * (0.5 + 1.0 * a) + k);
      if (i === 2) { // Staumauer mit Überlauf
        form(c, [[l + 30, y - 150], [l + 400, y - 150], [l + 360, y - 10], [l + 70, y - 10]], '#aab6e4', sh(l + 30, 0, l + 250, 0, '#f7f4ea', 0.9), sh(l + 410, 0, l + 240, 0, '#38468f', 0.85));
        form(c, kasten(l + 18, y - 166, 394, 22), '#dfe6fa');
        for (let k = 0; k < 4; k++) { const px = l + 98 + k * 74; const h = 134 * clamp(a * 1.4); form(c, kasten(px, y - 144, 34, h), '#4f7be0', sh(px, 0, px + 20, 0, '#e4f0ff', 0.8)); for (let n = 0; n < 3; n++) { const u = (((t * 1.3 + n / 3 + k * 0.2) % 1) + 1) % 1; form(c, kasten(px + 6 + n * 8, y - 144 + (h - 24) * u, 4, 22), rgba('#ffffff', 0.8 * a)); } }
        halo(c, l + 215, y - 14, 220 * a, '#cfe4ff', 0.5 * a, { flat: 0.25 });
      }
      if (i === 3) { for (const px of [96, 262]) { dampf(c, t + px, l + px, y - 214, { breit: 44, hoch: 250, wind: 120, a: 0.3 + 0.65 * a, n: 11 }); kuehlturm(c, l + px, y - 8, 150, 206); } lampen(c, l + 356, y - 66, 22, 40, a); form(c, kasten(l + 340, y - 96, 96, 86), '#8d9cd8', sh(l + 340, 0, l + 400, 0, '#f3f1ea', 0.8)); for (let k = 0; k < 3; k++) lampen(c, l + 352 + k * 26, y - 72, 15, 26, a); }
      // Leitung an der Kante herunter
      strich(c, [[mx + b * 0.32, y], [mx + b * 0.32 + 40, y + 120], [1700, 880], [1960, 916], [2400, 930]], '#141d5c', 11);
      if (a > 0) strich(c, [[mx + b * 0.32, y], [mx + b * 0.32 + 40, y + 120], [1700, 880], [1960, 916], [2400, 930]], rgba(P.g1, 0.9 * a), 5);
    });
  }
  layer(ctx, cam, 1, (c) => { // das Dorf am Fuß geht mit an
    const w = wuerfel('B dorf', 345, 90);
    for (let i = 0; i < 17; i++) {
      const [x, b, y] = [-120 + i * 128 + 40 * w[i], 74 + 44 * w[20 + i], 1010 + 34 * w[40 + i]];
      const h = b * (0.7 + 0.5 * w[60 + i]);
      form(c, kasten(x, y - h, b, h + 200), '#4a5cb0', sh(x, y - h, x + b * 0.7, y, '#a9b8ee', 0.7));
      form(c, [[x - 9, y - h + 3], [x + b / 2, y - h - b * 0.42], [x + b + 9, y - h + 3]], '#1c2568', sh(x, y - h - 30, x + b * 0.6, y - h, '#7384cc', 0.7));
      const da = an(Math.floor((i * 4) / 17));
      form(c, kasten(x + b * 0.3, y - h + 16, b * 0.34, b * 0.3), '#1a2464'); lampen(c, x + b * 0.3, y - h + 16, b * 0.34, b * 0.3, 0.95 * da);
    }
  });
  if (strom > 0) layer(ctx, cam, 1, (c) => { for (let k = 0; k < 6; k++) { const u = (((t * 0.7 + k / 6) % 1) + 1) % 1; halo(c, mix(1660, 2200, u), mix(874, 924, u), 46, P.g1, 0.8 * strom); } });
}

// ════ 1.49 · das Kabel ins Haus: Garage oben, Keller unten ════
export const HAUSKABEL = { garage: [900, 470], stecker: [1130, 372], ofen: [860, 1390], fenster: [1510, 1130, 250, 120] };
/** ein 0..1 = Stecker sitzt, flamme 1 → 0, luefter 0 → 1 */
export function hausschnitt(ctx, t, cam, { ein = 0, flamme = 1, luefter = 0 } = {}) {
  layer(ctx, cam, 0.5, (c) => platteDrauf(c, nachtplatte('haus nacht', [300, 160, 760], [[0, '#0a0f38'], [0.3, '#151d56'], [0.6, '#27347a'], [1, '#6673b8']])));
  layer(ctx, cam, 1, (c) => {
    form(c, kasten(-900, 690, 4000, 2200), '#171c54', sh(0, 700, 0, 1500, '#4a3a74', 0.7)); // Erde
    const w = wuerfel('B haus steine', 341, 120);
    for (let i = 0; i < 40; i++) form(c, oval(-600 + 3400 * w[i], 760 + 1200 * w[40 + i], 16 + 26 * w[80 + i], 9 + 13 * w[80 + i], w[i]), '#2b3780');
    // Haus im Schnitt: Garage
    form(c, [[260, 60], [980, -190], [1700, 60]], '#2a357e', sh(300, -100, 900, 40, '#8b9bdc', 0.8));
    form(c, kasten(330, 60, 1300, 640), '#7d668e', sh(960, 60, 960, 640, '#ffd9a0', 0.9), sh(1660, 500, 1180, 380, '#2f2f74', 0.8), sh(320, 560, 640, 420, '#3a3780', 0.6));
    halo(c, 960, 110, 560, '#ffdf9e', 0.95); form(c, rund(900, 74, 120, 20, 8), P.g0);
    for (const y of [180, 236]) strich(c, [[420, y], [640, y]], '#2b3780', 12, { rund: false });
    for (const [x, h, f] of [[430, 60, P.cream], [492, 44, '#7f95de'], [548, 70, P.g2]]) form(c, rund(x, 180 - h, 44, h - 6, 5), f, sh(x, 0, x + 40, 0, '#ffffff', 0.4));
    form(c, kasten(330, 676, 1300, 40), '#c9d2f2', sh(330, 0, 1100, 0, '#ffffff', 0.7), sh(1640, 0, 900, 0, '#4a5cae', 0.8));
    // Keller
    form(c, kasten(330, 980, 1300, 660), '#3b3f8a', sh(1130, 960, 1130, 1560, '#c99a92', 0.8), sh(1650, 1300, 1240, 1200, '#1c2262', 0.8), sh(320, 1560, 640, 1360, '#1c2262', 0.6));
    form(c, kasten(290, 940, 1380, 44), '#8d9cd8', sh(290, 0, 1100, 0, '#e8ecfa', 0.7)); form(c, kasten(290, 940, 42, 740), '#8d9cd8', sh(290, 0, 340, 0, '#e8ecfa', 0.8)); form(c, kasten(1628, 940, 42, 740), '#4a5cae'); form(c, kasten(290, 1640, 1380, 44), '#8d9cd8', sh(290, 0, 1100, 0, '#e8ecfa', 0.7));
    const [fx, fy, fw, fh] = HAUSKABEL.fenster; // Kellerfenster zur Straße
    form(c, rund(fx - fw / 2 - 12, fy - fh / 2 - 12, fw + 24, fh + 24, 6), '#dfe6fa'); form(c, kasten(fx - fw / 2, fy - fh / 2, fw, fh), '#1c2a70', sh(fx - fw / 2, fy - fh, fx + fw * 0.3, fy + fh * 0.5, '#8fa6ec', 0.9)); strich(c, [[fx, fy - fh / 2], [fx, fy + fh / 2]], '#dfe6fa', 8);
    strich(c, [[1130, 984], [1130, 1050]], '#1c2768', 6); form(c, kreis(1130, 1066, 17), P.g0); halo(c, 1130, 1066, 420, '#ffd08a', 0.75);
    // Ofen
    const [ox, oy] = HAUSKABEL.ofen;
    const kalt = luefter;
    halo(c, ox, oy, 620, P.amber, 0.7 * flamme);
    strich(c, [[ox, oy - 230], [ox, oy - 360], [560, oy - 360], [560, 900]], '#6d7cc4', 66, { rund: false }); strich(c, [[ox - 20, oy - 230], [ox - 20, oy - 380], [540, oy - 380], [540, 900]], '#c9d2f2', 14, { rund: false });
    form(c, rund(ox - 210, oy - 250, 420, 500, 22), '#aab6e4', sh(ox - 210, 0, ox + 60, 0, '#f7f4ea', 0.9), sh(ox + 214, 0, ox + 30, 0, '#3a4a9a', 0.85));
    form(c, kreis(ox, oy - 40, 142), '#dfe6fa', sh(ox + 130, oy + 80, ox, oy, '#5b6cb4', 0.8)); form(c, kreis(ox, oy - 40, 122), '#161f5c');
    if (flamme > 0) { const f = flamme; for (const [dx, h, col] of [[-54, 90, P.g3], [54, 96, P.g3], [0, 150, P.g2], [-20, 92, P.g0], [26, 74, P.g0]]) { const hh = h * f * (1 + 0.13 * Math.sin(t * 13 + dx)); form(c, (q) => blob(q, [[ox + dx - 34 * f, oy + 60, 1], [ox + dx - 30 * f, oy + 60 - hh * 0.5], [ox + dx + 5 * Math.sin(t * 8 + dx), oy + 60 - hh, 1], [ox + dx + 30 * f, oy + 60 - hh * 0.45], [ox + dx + 34 * f, oy + 60, 1]]), col); } }
    if (kalt > 0) { c.save(); c.globalAlpha *= kalt; c.translate(ox, oy - 40); c.rotate(t * 4.2 * 1); for (let i = 0; i < 5; i++) { c.rotate(TAU / 5); form(c, (q) => blob(q, [[0, -14], [30, -60], [66, -96], [20, -112], [-22, -70]]), '#c9e4ff', sh(-30, -110, 50, -40, '#ffffff', 0.8)); } form(c, kreis(0, 0, 24), '#5b6cb4', sh(-20, -20, 10, 10, '#ffffff', 0.8)); c.restore(); }
    for (let i = 0; i < 4; i++) { const u = (((t * 0.35 + i / 4) % 1) + 1) % 1; if (kalt > 0) strich(c, spline([[ox + 230 + 220 * u, oy - 100 + i * 44], [ox + 290 + 220 * u, oy - 114 + i * 44], [ox + 350 + 220 * u, oy - 100 + i * 44]], 10), rgba('#e4f0ff', 0.7 * kalt * Math.sin(Math.PI * u)), 7); }
    // Auto
    autoSeite(c, 1040, 676, 720, AUTOLACK, { weg: 0, nass: false, licht: 0 });
    // Kabel: kommt von der Bergterrasse, durchs Dach, die Wand hinunter
    const [sx, sy] = [HAUSKABEL.stecker[0] - 210 * (1 - ein) - 260, HAUSKABEL.stecker[1] + 214 - 60 * (1 - ein)];
    const kab = spline([[-900, -260], [0, -120], [330, 40], [400, 200], [410, 430], [470, 640], [600, 640], [sx - 150, sy + 60], [sx - 52, sy]], 60);
    strich(c, kab.map(([x, y]) => [x + 4, y + 7]), rgba('#141d5c', 0.45), 18); strich(c, kab, '#141d5c', 17); strich(c, kab, P.g2, 9);
    for (let i = 0; i < 9; i++) { const u = (((t * 0.32 + i / 9) % 1) + 1) % 1; const p = kab[Math.floor(u * (kab.length - 1))]; halo(c, p[0], p[1], 34, P.g0, 0.85); }
    form(c, rund(sx - 60, sy - 26, 78, 52, 10), P.cream, sh(sx, sy - 26, sx, sy + 20, '#ffffff', 0.7), sh(sx, sy + 30, sx, sy, '#6d7cc4', 0.7));
    for (const d of [-13, 13]) strich(c, [[sx + 18, sy + d], [sx + 18 + 26 * (1 - ein), sy + d]], '#dfe6fa', 7);
    if (ein >= 1) halo(c, sx + 14, sy, 130, P.g1, 0.8);
    // Kabel weiter in den Keller
    strich(c, [[410, 430], [410, 1100], [470, 1330], [650, 1400]], '#141d5c', 17); strich(c, [[410, 430], [410, 1100], [470, 1330], [650, 1400]], rgba(P.g2, 0.35 + 0.65 * luefter), 9);
  });
}

// ════ 1.50, 1.51 · die leise Straße, die Katze auf der Mauer ════
/** wagen = x des Autos, kopf 0..1 = die Katze hebt den Kopf, blaetter 0..1 = Laub wirbelt */
export function strassenbild(ctx, t, cam, { wagen = -500, weg = 0, kopf = 0, laub = 0, dreht = 0 } = {}) {
  layer(ctx, cam, 0.4, (c) => {
    platteDrauf(c, nachtplatte('strasse nacht', [1300, 380, 800], [[0, '#0a0f3a'], [0.3, '#141d58'], [0.6, '#263480'], [1, '#5a68b4']]));
    const w = wuerfel('B strasse sterne', 351, 200);
    for (let i = 0; i < 50; i++) { c.fillStyle = rgba('#eef2ff', 0.3 + 0.5 * w[i]); const g = 2 + 2 * w[60 + i]; c.fillRect(-100 + 2200 * w[120 + i], -100 + 420 * w[(i * 3) % 200], g, g); }
  });
  layer(ctx, cam, 0.7, (c) => { // Häuserzeile
    for (const [i, [x, b, h]] of [[-260, 330, 330], [80, 290, 270], [380, 350, 350], [740, 280, 260], [1030, 340, 330], [1380, 300, 280], [1690, 350, 340], [2050, 300, 260]].entries()) {
      const y = 660;
      form(c, kasten(x, y - h, b, h), '#34408e', sh(x + b, y - h, x + b * 0.3, y, [0, 1, 5, 6].includes(i) ? '#e0a888' : '#8492d4', 0.7), sh(x, y, x + b * 0.5, y - h * 0.6, '#1f2a70', 0.75));
      form(c, [[x - 24, y - h + 6], [x + b * 0.5, y - h - 110], [x + b + 24, y - h + 6]], '#1c2568', sh(x + b, y - h - 90, x + b * 0.5, y - h, '#7384cc', 0.7));
      for (let k = 0; k < 2; k++) for (let r = 0; r < 2; r++) { const an = [[1, 0, 0, 1], [0, 0, 1, 0], [0, 1, 0, 0], [1, 0, 0, 0]][i % 4][k + 2 * r]; const [px, py] = [x + b * (0.18 + 0.42 * k), y - h + 50 + r * 120]; if (an) lampen(c, px, py, 60, 70, 0.92); else form(c, kasten(px, py, 60, 70), '#1a2464', sh(px + 60, py, px, py + 60, '#5f73c4', 0.7)); }
    }
  });
  layer(ctx, cam, 1, (c) => {
    form(c, kasten(-400, 650, 2720, 700), '#262f78', sh(1300, 650, 900, 900, '#6f7fc8', 0.55), sh(0, 1100, 0, 800, '#121a52', 0.7));
    for (const lx of [336, 1736]) { halo(c, lx, 740, 520, '#ffb25e', 0.85, { flat: 0.24 }); form(c, [[lx - 40, 252], [lx + 40, 252], [lx + 330, 800], [lx - 330, 800]], null, sh(lx, 240, lx, 790, '#ffdf9e', 0.42, 0.08)); }
    form(c, kasten(-400, 640, 2720, 26), '#8d9cd8', sh(1500, 0, 300, 0, '#e4e9fb', 0.7));
    for (let x = -300; x < 2300; x += 260) form(c, [[x, 764], [x + 120, 764], [x + 112, 776], [x - 8, 776]], '#a9b6e6');
    for (const lx of [240, 1640]) { strich(c, [[lx, 650], [lx, 250], [lx + 90, 236]], '#141c56', 13); halo(c, lx + 96, 262, 420, '#ffc878', 0.8); form(c, rund(lx + 60, 236, 74, 18, 8), P.g0); }
    if (wagen > -1100 && wagen < 3000) {
      form(c, [[wagen + 330, 700], [wagen + 1100, 640], [wagen + 1100, 830], [wagen + 330, 756]], null, sh(wagen + 330, 0, wagen + 1100, 0, '#fff0c0', 0.55));
      autoSeite(c, wagen, 800, 700, AUTOLACK, { weg, nass: false, licht: 1 });
    }
    const w = wuerfel('B laub', 352, 160);
    for (let i = 0; i < 24; i++) {
      const treib = laub * (0.5 + w[i]);
      const [x, y] = [300 + 1500 * w[30 + i] + 260 * treib + 20 * Math.sin(t * 1.2 + i), 826 - 150 * treib * w[60 + i] * Math.abs(Math.sin(t * 2.2 + i))];
      form(c, oval(x, y, 15, 7, i + treib * 6 + Math.sin(t * 2 + i) * 0.3), i % 3 ? P.g3 : P.g1);
    }
  });
  layer(ctx, cam, 1.25, (c) => { // Mauer mit Katze, dicht vor uns
    form(c, kasten(-500, 846, 3000, 600), '#1b2566', sh(1600, 840, 900, 1000, '#6d80cc', 0.75), sh(0, 1100, 0, 900, '#0c1346', 0.7));
    form(c, kasten(-500, 828, 3000, 30), '#8d9cd8', sh(1700, 0, 500, 0, '#eef1fc', 0.8));
    const [x, y] = [520, 834];
    const at = 1 + 0.012 * Math.sin(t * 1.9);
    const fell = '#121a4c';
    const rand = '#aebcf2';
    strich(c, spline([[x - 215, y - 30], [x - 290, y - 12], [x - 300, y + 50], [x - 262 + 10 * Math.sin(t * 1.4), y + 84]], 24), fell, 34);
    form(c, (q) => blob(q, [[x - 240, y, 1], [x - 250, y - 70 * at], [x - 150, y - 148 * at], [x, y - 138 * at], [x + 130, y - 104], [x + 210, y - 30], [x + 214, y, 1]]), fell, sh(x + 100, y - 190, x - 30, y - 70, rand, 0.85));
    form(c, (q) => blob(q, [[x + 80, y, 1], [x + 100, y - 40], [x + 250, y - 36], [x + 272, y - 12], [x + 260, y, 1]]), fell, sh(x + 260, y - 50, x + 170, y - 10, rand, 0.7));
    const [kx, ky] = [x + mix(186, 176, kopf), y - mix(66, 176, kopf)];
    if (kopf > 0) form(c, (q) => blob(q, [[x + 90, y - 60], [kx - 58, ky + 20], [kx + 40, ky + 40], [x + 206, y - 30]]), fell, sh(x + 260, y - 130, x + 150, y - 60, rand, 0.6));
    c.save(); c.translate(kx, ky); c.rotate(mix(0.2, -0.04, kopf) + 0.05 * Math.sin(t * 1.1) + dreht * 0.12);
    for (const s of [-1, 1]) form(c, [[s * 60, -34], [s * 62 + 3 * Math.sin(t * 5 + s), -122], [s * 8, -56]], fell, sh(s * 56 + 10, -112, s * 34, -50, rand, 0.9));
    form(c, oval(0, 0, 74, 62), fell, sh(66, -66, -4, 4, rand, 0.95));
    c.restore();
  });
}

// ════ 1.52 · drei Wandschirme, drei Bögen ════
export const SCHIRM = { x: [390, 960, 1530], y: 322, r: 104, bogen: 690 };
const bogenblatt = (i, loch) => art(`B bogen ${i} ${loch}`, 340, 260, (c) => {
  c.beginPath(); c.rect(10, 10, 320, 240);
  if (loch) c.ellipse(236, 128, 44, 40, 0, 0, TAU, true);
  c.save(); c.clip('evenodd');
  form(c, kasten(10, 10, 320, 240), P.paper, sh(10, 10, 200, 160, '#fffaf0', 0.8), sh(332, 252, 160, 120, '#b5a690', 0.7));
  const f = '#2a3a96';
  if (i === 2) { for (const x of [60, 116, 166]) windradStrich(c, x, 196, 74, f); strich(c, [[30, 198], [310, 198]], f, 5); }
  if (i === 0) { strich(c, [[50, 90], [60, 170], [110, 198], [220, 198], [276, 170], [288, 90], [50, 90]], f, 6); strich(c, [[74, 122], [268, 122]], f, 5); }
  if (i === 1) { for (const [x, h] of [[60, 60], [116, 100], [172, 80], [228, 130]]) strich(c, [[x, 198], [x, 198 - h], [x + 36, 198 - h], [x + 36, 198]], f, 6); strich(c, [[30, 198], [310, 198]], f, 5); }
  c.restore();
  if (loch) { c.strokeStyle = '#8a7a6a'; c.lineWidth = 3; c.beginPath(); c.ellipse(236, 128, 44, 40, 0, 0, TAU); c.stroke(); }
}, 2);
const windradStrich = (c, x, y, h, f) => { strich(c, [[x, y], [x, y - h]], f, 5); for (let k = 0; k < 3; k++) { const a = -1.57 + (k * TAU) / 3; strich(c, [[x, y - h], [x + 26 * Math.cos(a), y - h + 26 * Math.sin(a)]], f, 5); } };
/** wandern 0..1 = jeder Bogen rückt einen Schirm weiter, hoch 0..1 = GEMINI hebt den Bogen von ASTRA gegen das Licht */
export function schirme(ctx, t, cam, { wandern = 0, hoch = 0, scheint = 0, redet = 0, auf: offen = 1 } = {}) {
  layer(ctx, cam, 0.5, (c) => platteDrauf(c, nachtplatte('schirme raum', [960, 250, 900], [[0, '#0a0f38'], [0.3, '#151d56'], [0.6, '#2a357c'], [1, '#5a66ac']])));
  layer(ctx, cam, 0.8, (c) => {
    form(c, kasten(-300, 800, 2520, 700), '#26327c', sh(960, 800, 960, 1050, '#6d80cc', 0.7));
    for (const [n, x] of SCHIRM.x.entries()) halo(c, x, 890, 330, ['#e0905c', '#6f9cff', '#f0dcc0'][n], 0.6, { flat: 0.22 });
    for (const [ton, x] of [[['#5c3a66', '#74486c', '#e8a07c'], SCHIRM.x[0]], [['#2c3f96', '#3750ac', '#8fb4ff'], SCHIRM.x[1]], [['#4c4884', '#5f5894', '#cfb4b8'], SCHIRM.x[2]]]) for (let k = -2; k < 2; k++) { const px = x + k * 118 * offen; const o = k % 2 ? 26 : 0; form(c, [[px, 60 + o], [px + 118 * offen, 60 + 26 - o], [px + 118 * offen, 838 + 26 - o], [px, 838 + o]], k % 2 ? ton[0] : ton[1], sh(px + 60, 60, px + 60, 720, ton[2], k % 2 ? 0.5 : 0.85), sh(px + 60, 880, px + 60, 560, '#1a1f5c', 0.7)); }
  });
  layer(ctx, cam, 1, (c) => {
    const WER = ['claude', 'gemini', 'astra'];
    const FUSS = [866, 850, 866];
    const HOCH = [560, 580, 545];
    const gibt = Math.sin(Math.PI * lin(0.08, 0.92, wandern)); // beim Weiterreichen strecken sich die Arme
    const FREI = [[[ARM.haengt, ARM.zeigt]], null, [[ARM.stirn, ARM.haengt]]];
    // zuerst: wo liegt welcher Bogen? Bogen i gehört KI i und rückt nach links, der erste ganz nach rechts
    const lage = [0, 1, 2].map((i) => {
      const ziel = (i + 2) % 3;
      const u = s2(lin(0.06 * i, 0.85 + 0.06 * i, wandern));
      const p = { i, ziel, u, x: mix(SCHIRM.x[i], SCHIRM.x[ziel], u), y: SCHIRM.bogen - (i === 0 ? -130 : 30) * Math.sin(Math.PI * u), g: 0.92, d: 0 };
      if (i === 2) { p.x = mix(p.x, 960, hoch); p.y = mix(p.y, 640, hoch); p.g = mix(p.g, 1.62, hoch); } else { const s = ziel === 0 ? -1 : 1; p.y += 150 * hoch; p.g = mix(p.g, 0.74, hoch); p.x += (s < 0 ? -50 : 100) * hoch; p.d = s * 0.2 * hoch; }
      return p;
    });
    const griff = (i, seite) => { // die Hand am Rand des Bogens, der gerade am nächsten ist: [x, y, nah 0..1]
      const p = lage.reduce((a, q) => (Math.abs(q.x - SCHIRM.x[i]) < Math.abs(a.x - SCHIRM.x[i]) ? q : a));
      return [p.x + (seite > 0 ? 166 : -150) * p.g, p.y + 20, clamp(1.25 - Math.abs(p.x - SCHIRM.x[i]) / 230) * (i === 1 ? 1 : 1 - hoch)];
    };
    const armVon = (i, seite) => {
      const [gx, gy, nah] = griff(i, seite);
      const k = HOCH[i] / 1320;
      const hand_ = [clamp(seite * (gx - SCHIRM.x[i]) / k, 60, 640), (gy - FUSS[i]) / k];
      const frei = i === 1 ? ARM.weit : armMix(ARM.weit, FREI[i][0][seite < 0 ? 0 : 1], hoch);
      return armMix(frei, [[Math.max(170, hand_[0] * 0.62), hand_[1] - 60], hand_, 0.9], nah);
    };
    for (const [i, wer] of WER.entries()) {
      const [x, y, h] = [SCHIRM.x[i], FUSS[i], HOCH[i]];
      kiSchatten(c, x, y, h, 0.3 * (i - 1), 0.5, '#0c1346');
      const zu = [0.75, 0, -0.75][i] * hoch;
      ki(c, wer, x, y, h, { t: t + i * 1.7, arms: 'none', talk: i === 1 ? redet : 0, nod: mix(-0.75 + 0.15 * Math.sin(t * 2 + i), i === 1 ? -0.1 : 0.1, hoch), turn: zu + (1 - hoch) * 0.5 * gibt * (i === 0 ? 1 : -1), tilt: i === 2 ? 0.12 * scheint : 0.03 * Math.sin(t + i), l: 0.8, r: 0.8, glow: 0.45 });
      for (const seite of [-1, 1]) kiArm(c, wer, x, y, h, seite, armVon(i, seite), { t: t + i * 1.7, hell: 0.8 });
      type(c, KINAME[i], x, y - h - 18, { size: 30, font: 'sans', weight: 700, sp: 5, align: 'center', color: P.cream });
    }
    for (const { i, u, x, y, g, d } of lage) {
      c.save(); c.translate(x, y); c.rotate(d + 0.02 * Math.sin(t * 1.3 + i) + 0.08 * Math.sin(Math.PI * u)); c.scale(g, g);
      if (i === 2 && scheint > 0) { halo(c, 66, -2, 300, '#fff3c8', 0.9 * scheint); }
      form(c, kasten(-150, -110, 330, 250), rgba('#0c1346', 0.35));
      c.drawImage(bogenblatt(i, i === 2 && hoch > 0), -170, -130, 340, 260);
      if (i === 2 && hoch > 0) { form(c, oval(66, -2, 43, 39), stufe(P.paper, '#fff8dc', hoch)); if (scheint > 0) halo(c, 66, -2, 120, '#fffbe2', scheint); }
      type(c, KINAME[i], -146, -92, { size: 30 / Math.sqrt(g), font: 'sans', weight: 700, sp: 1.5, color: '#2a3a96' });
      c.restore();
    }
    for (const [i, wer] of WER.entries()) for (const seite of [-1, 1]) { // Daumen und Finger liegen vor dem Papier
      const [gx, gy, nah] = griff(i, seite);
      if (nah < 0.6) continue;
      const [f, hell, tief] = KILOOK[wer].skin;
      const k = (HOCH[i] / 1320) * lin(0.6, 0.8, nah);
      for (const [n, l] of [[0, 62], [1, 70], [2, 58]].map(([a, b]) => [a, b])) form(c, rund(seite > 0 ? gx - l * k : gx - 14 * k, gy + (n * 30 - 46) * k, (l + 14) * k, 27 * k, 13 * k), f, sh(gx, gy - 60 * k, gx, gy + 20 * k, hell, 0.8), sh(gx, gy + 60 * k, gx, gy, tief, 0.5));
    }
    if (scheint > 0) form(c, [[1090, 636], [1000, 1300], [1500, 1300], [1100, 640]], null, sh(1070, 640, 1240, 1200, '#fff3c8', 0.6 * scheint));
  });
}
const KINAME = ['CLAUDE', 'GEMINI', 'GPT ASTRA'];
/** Das Loch im Bogen von ASTRA auf dem Schirm */
export const lochFeld = (cam) => { const [x, y, z] = imBild(cam, 1, 960 + 66 * 1.62, 640 - 2 * 1.62); return [x, y, 140 * z, 126 * z]; };

// ════ 1.53 bis 1.57 · das alte Kohlekraftwerk ════
const AUTOLACK = 4;
export const WERK = { mauer: [1230, 585, 520, 260] };
/** Das Kraftwerk, Fuß auf y, Mitte x, Breite 900 bei k 1: Kesselhaus aus Ziegel, zwei Schlote, zwei Kühltürme. rauch 0..1 */
export function kraftwerk(c, t, x, y, k, { rauch = 1, an = 1 } = {}) {
  scaled(c, x, y, k, (q) => {
    for (const [px, h, b] of [[-330, 330, 250], [-120, 290, 220]]) { dampf(q, t + px, px, -h, { breit: b * 0.26, hoch: 330, wind: 200, ton: 'dunkel', a: 0.8 * rauch, n: 12, tempo: 0.1 }); kuehlturm(q, px, 0, b, h, { farbe: '#6a72b4', hell: '#c8cdee', dunkel: '#262e72' }); }
    for (const [px, h] of [[96, 470], [196, 430]]) {
      dampf(q, t * 1.3 + px, px, -h, { breit: 40, hoch: 300, wind: 260, ton: 'dunkel', a: 0.95 * rauch, n: 12, tempo: 0.12 });
      form(q, [[px - 24, 0], [px - 15, -h], [px + 15, -h], [px + 24, 0]], '#7a5a72', sh(px - 24, 0, px + 2, 0, '#dcb4a4', 0.9), sh(px + 26, 0, px, 0, '#33285c', 0.9));
      for (const v of [0.86, 0.72]) form(q, kasten(px - 17, -h * v - 14, 34, 24), P.cream, sh(px + 18, 0, px - 6, 0, '#6d7cc4', 0.8));
      halo(q, px, -h - 4, 34, P.g1, 0.5 + 0.4 * Math.sin(t * 2.4 + px)); form(q, kreis(px, -h - 4, 5), P.g0);
    }
    form(q, kasten(40, -250, 400, 250), '#7a5a72', sh(40, -250, 260, -80, '#d0a698', 0.75), sh(444, 0, 240, -120, '#33285c', 0.85));
    form(q, [[30, -250], [450, -250], [440, -274], [40, -274]], '#4a3f74', sh(30, 0, 260, 0, '#b0a0c0', 0.7));
    for (let i = 0; i < 6; i++) lampen(q, 64 + i * 62, -220, 30, 44, an * (i % 4 === 2 ? 0.25 : 0.9));
    form(q, kasten(-40, -90, 90, 90), '#5a4668'); strich(q, [[-36, -84], [66, -196]], '#33285c', 18); strich(q, [[-40, -88], [62, -200]], '#8d84b4', 5);
  });
}
/** kommt 0..1 = GPT ASTRA geht ins Bild, sieht 0..1 = Hand an den Kopf, zeigt 0..1 = zeigt auf das Werk */
export function werkblick(ctx, t, cam, { kommt = 0, sieht = 0, zeigt = 0 } = {}) {
  layer(ctx, cam, 0.4, (c) => platteDrauf(c, nachtplatte('werk abend', [1350, 560, 900], ABEND, abendlicht(760, 170))));
  layer(ctx, cam, 0.75, (c) => {
    form(c, [[-400, 800], [300, 744], [1000, 772], [2400, 736], [2400, 1500], [-400, 1500]], '#36408e', sh(1400, 740, 1000, 960, '#8f8cc8', 0.8));
    kraftwerk(c, t, 1240, 772, 1.18);
  });
  layer(ctx, cam, 1, (c) => {
    form(c, [[-400, 880], [240, 850], [900, 905], [2400, 860], [2400, 1500], [-400, 1500]], '#1d2768', sh(300, 850, 500, 1050, '#6d80cc', 0.75));
    for (const [i, [x, y, h]] of [[640, 890, 380], [350, 872, 560], [90, 872, 420]].entries()) { windrad(c, x, y, h, t * 1.5 + i * 0.8); halo(c, x, y - h, 40, '#ffffff', 0.4 + 0.3 * Math.sin(t * 3 + i)); }
  });
  if (kommt > 0) layer(ctx, cam, 1.1, (c) => { // GPT ASTRA tritt unter seine eigenen Windräder und sieht das alte Werk
    const [x, y, h] = [mix(-240, 640, s2(kommt)), 962, 640];
    const geht = clamp(4 * (1 - kommt)) * clamp(8 * kommt);
    kiSchatten(c, x, y, h, -0.35, 0.5, '#0c1346');
    kiArme(c, 'astra', x, y, h, { t, ph: (880 * s2(kommt)) / (0.6 * h), amp: 0.7 * geht, turn: mix(0.7, 0.55, sieht), nod: 0.25 * sieht, tilt: 0.1 * sieht, l: 0.35, r: 1, links: armMix(ARM.haengt, ARM.stirn, sieht), rechts: armMix(ARM.haengt, ARM.zeigt, zeigt), glow: 0.4 });
  });
}
const ziegel = () => memo('B ziegel', () => {
  const p = plate(2400, 1500, (x, y) => clamp(0.95 - 0.66 * Math.hypot((x - 900) / 1500, (y - 520) / 950)), [[0, '#1f1a48'], [0.4, '#403260'], [0.75, '#6a4a66'], [1, '#94685f']], { grain: 0.26, seed: 361 });
  const g = p.getContext('2d');
  const w = wuerfel('B ziegel', 362, 900);
  for (let r = 0; r < 34; r++) for (let i = -1; i < 22; i++) {
    const [x, y] = [i * 118 + (r % 2 ? 59 : 0), r * 45];
    g.fillStyle = `rgba(${w[(r * 23 + i + 5) % 900] > 0.5 ? '255,214,190' : '30,20,70'},${(0.05 + 0.13 * w[(r * 31 + i * 7 + 60) % 900]).toFixed(3)})`;
    g.fillRect(x, y, 114, 41);
    g.fillStyle = 'rgba(34,26,80,.42)'; g.fillRect(x, y + 41, 118, 4); g.fillRect(x + 114, y, 4, 45);
  }
  return p;
});
const Z2 = [['“Building clean power', 'doesn’t necessarily close', 'a single coal plant.”'], ['“I paid to build clean power', 'without paying to close', 'coal plants.”']];
export const WANDTEXT = { x: 190, y: [[240, 356, 472], [612, 712, 812]], size: [120, 108] };
/** alt = Anteile 0..1 der drei Zeilen des ersten Zitats, neu = des zweiten, frisch gemalt */
export function brandmauer(ctx, t, cam, { alt = [1, 1, 1], neu = [0, 0, 0], redet = 0, zeigt = 0, hebt = 0, pinsel = { da: 0, zeile: 0, malt: 0 } } = {}) {
  layer(ctx, cam, 1, (c) => {
    c.drawImage(ziegel(), -240, -210);
    // die Hängebühne der Fassadenmaler: Bohle an zwei Seilen, darauf GPT ASTRA mit Farbtopf
    const { x, y, size } = WANDTEXT;
    const [ax, ay, ah] = MALER;
    const wiegt = 3 * Math.sin(t * 0.9);
    form(c, kasten(1322, 330, 380, 540), null, sh(1300, 600, 1700, 600, '#0c0d34', 0.4)); // sein Schatten auf der Wand
    for (const sx of [1300, 1812]) strich(c, [[sx + wiegt * 0.4, -300], [sx + wiegt, 866]], '#d8b48c', 8);
    form(c, kasten(1262 + wiegt, 862, 590, 26), '#a9744c', sh(1262, 862, 1500, 862, '#ffd9a0', 0.8)); form(c, kasten(1262 + wiegt, 888, 590, 18), '#4a2c3c');
    const ort = []; // Pinselort je gemalter Zeile
    for (const [n, share] of [alt, neu].entries()) for (const [i, zeile] of Z2[n].entries()) {
      const stil = { size: size[n], color: n ? '#ffe08a' : '#fff8ea' };
      const breit = widthOf(c, zeile, stil);
      const rand = x + breit * share[i];
      if (n) ort.push([rand, y[n][i]]);
      if (share[i] <= 0) continue;
      c.save(); c.beginPath(); c.rect(x - 60, y[n][i] - size[n] * 1.1, rand - x + 60 + (share[i] >= 1 ? 60 : 0), size[n] * 1.6); c.clip();
      type(c, zeile, x, y[n][i], stil);
      c.restore();
    }
    // er malt mit einer langen Stange
    const k = Math.min(1, Math.floor(pinsel.zeile)); const v = pinsel.zeile - k; const ruht = [1155 + 25 * Math.sin(t * 1.1), 640];
    const amWort = [mix(ort[k][0], ort[k + 1][0], v), mix(ort[k][1], ort[k + 1][1], v) - 26 + 20 * Math.sin(t * 15) * pinsel.malt * (1 - Math.sin(Math.PI * v))];
    const spitze = [mix(ruht[0], amWort[0], pinsel.da), mix(ruht[1], amWort[1], pinsel.da)];
    const px = mix(1290, spitze[0], hebt) + 6; const py = mix(800, spitze[1], hebt);
    const arm = armMix(armMix(ARM.haengt, ARM.zeigt, zeigt), [[196, -610], [300, -560], 0.35], hebt);
    const [hx, hy] = handOrtKi(ax + wiegt, ay, ah, arm, -1);
    kiArme(c, 'astra', ax + wiegt, ay, ah, { t, talk: redet, turn: -0.6, nod: 0.25 * zeigt - 0.15 * hebt, tilt: -0.05 * redet, l: 1, r: 0.35, links: ARM.haengt, rechts: ARM.haengt, glow: 0.45, ...(hebt + zeigt > 0 ? { links: arm } : {}) });
    type(c, 'GPT ASTRA', ax + wiegt, ay - ah - 22, { size: 38, font: 'sans', weight: 700, sp: 5, align: 'center', color: P.cream });
    form(c, kasten(1690 + wiegt, 794, 92, 70), '#dfe6fa', sh(1690, 0, 1760, 0, '#ffffff', 0.8), sh(1784, 0, 1740, 0, '#6d7cc4', 0.7)); form(c, oval(1736 + wiegt, 794, 46, 10), '#ffe08a');
    if (hebt > 0.02) {
      const w = Math.atan2(py - hy, px - hx);
      const hinten = [hx - 130 * Math.cos(w), hy - 130 * Math.sin(w)];
      c.save(); c.globalAlpha *= clamp(hebt * 5);
      strich(c, [hinten, [px + 50 * -Math.cos(w), py - 50 * Math.sin(w)]], '#6e3f34', 15); strich(c, [[hinten[0], hinten[1] - 3], [px - 50 * Math.cos(w), py - 50 * Math.sin(w) - 3]], P.g1, 5);
      c.translate(px, py); c.rotate(w - Math.PI / 2);
      form(c, kasten(-24, -22, 48, 52), '#ffe08a', sh(-24, 0, 20, 0, '#fff8e0', 0.7)); form(c, kasten(-30, -58, 60, 38), '#aab6e4', sh(-30, 0, 10, 0, '#ffffff', 0.9));
      c.restore();
      kiArm(c, 'astra', ax + wiegt, ay, ah, -1, arm, { t, hell: 1 });
    }
  });
}
const MALER = [1560, 864, 590];
/** zweite, schmale Rinne vom Topf bis vor das Tor. u 0..1 = wie weit das Gold ist, an 0..1 = es kommt am Tor an */
export function rinnenbild(ctx, t, cam, { u = 0, an = 0, redet = 0, zeigt = 0 } = {}) {
  layer(ctx, cam, 0.45, (c) => platteDrauf(c, nachtplatte('rinnen abend', [1500, 260, 1000], ABEND, abendlicht(800, 150))));
  layer(ctx, cam, 0.8, (c) => { form(c, [[-400, 812], [500, 780], [1200, 822], [2400, 800], [2400, 1500], [-400, 1500]], '#2a357e', sh(900, 790, 700, 1000, '#7f8ccc', 0.75)); kraftwerk(c, t, 500, 806, 0.92, { rauch: 1 - 0.35 * an }); });
  layer(ctx, cam, 1, (c) => {
    topf(c, 1560, 470, 560, { fuell: 0.5, t, kipp: 0.7, glanz: 0.9 });
    goldstrang(c, [[1310, 400], [1120, 470], [900, 420], [300, 260], [-500, 200]], 46, 1, t); // die breite zum Hahn
    goldstrang(c, [[1390, 470], [1300, 600], [1130, 690], [900, 720], [706, 800]], 22, u, t);
    // das Werkstor
    for (const x of [520, 700]) form(c, kasten(x - 16, 700, 32, 150), '#8d84b4', sh(x - 16, 0, x + 6, 0, '#e8dff0', 0.9)); for (let i = 0; i < 6; i++) strich(c, [[548 + i * 25, 716], [548 + i * 25, 846]], '#dfe3f6', 7); for (const y of [726, 836]) strich(c, [[536, y], [684, y]], '#dfe3f6', 9);
    if (an > 0) { halo(c, 700, 806, 260, P.g1, 0.9 * an); form(c, oval(690, 846, 110 * an, 15 * an), P.g1, sh(600, 0, 700, 0, P.g0, 0.9)); }
    kiSchatten(c, 400, 878, 360, -0.4, 0.5, '#0c1346');
    kiArme(c, 'astra', 400, 878, 360, { t, talk: redet, turn: 0.6, nod: 0.1, l: 0.3, r: 1, rechts: armMix(ARM.haengt, ARM.zeigt, zeigt), glow: 0.4 });
  });
}
/** Speiche des goldenen Rads für drehwisch(): liegend nach rechts */
export const speichenbalken = (c, lang) => { form(c, [[0, -26], [lang, -40], [lang, 40], [0, 26]], P.g3, sh(0, -40, 0, 4, P.g0, 0.95), sh(0, 42, 0, 2, P.g5, 0.85)); form(c, kreis(0, 0, 66), P.g3, sh(-50, -50, 14, 14, P.g0, 0.9)); };
/** Die Ziegelwand des Kesselhauses im Bild werkblick() */
export const werkMauer = (cam) => feld(cam, 0.75, [1240 + 240 * 1.18, 772 - 130 * 1.18, 330 * 1.18, 186 * 1.18]);

// ════ 1.58, 1.59 · zwei Hände am Rad ════
const armbild = (seite) => art(`B arm ${seite}`, 900, 1300, (c) => hand(c, 450, 330, 640, { side: seite < 0 ? 'left' : 'right', pose: POSE.fist, look: LOOK.yellow, yaw: 180 - seite * 6, roll: seite * 5, elbow: [450 - seite * 90, 1500], t: 0, l: 0.9, r: 0.5 }), 1);
/** ruck = Drehung des Rads in rad, zieht 0..1 */
export function haendeAmRad(ctx, t, cam, { ruck = 0 } = {}) {
  layer(ctx, cam, 0.5, (c) => { platteDrauf(c, nachtplatte('haende abend', [380, 330, 900], ABEND)); });
  layer(ctx, cam, 1, (c) => {
    const [x, y, r] = [960, 1560, 1130];
    c.save(); c.translate(x, y); c.rotate(ruck); c.translate(-x, -y);
    for (let i = -2; i <= 2; i++) { const w = -Math.PI / 2 + i * 0.36; const p = spline([[x + r * Math.cos(w), y + r * Math.sin(w)], [x + r * 0.7 * Math.cos(w + 0.05), y + r * 0.7 * Math.sin(w + 0.05)], [x + r * 0.35 * Math.cos(w), y + r * 0.35 * Math.sin(w)]], 14); strich(c, p, P.g4, 84); strich(c, p.map(([a, b]) => [a - 14, b]), P.g2, 44); strich(c, p.map(([a, b]) => [a - 26, b]), P.g1, 14); }
    form(c, (q) => { q.arc(x, y, r + 66, 0, TAU); q.arc(x, y, r - 66, 0, TAU, true); }, P.g3, orb(x, y, 1, P.g3, 0), sh(500, 330, 720, 640, P.g0, 0.95), sh(1900, 700, 1180, 560, P.g5, 0.8));
    const o = Array.from({ length: 50 }, (_, i) => { const w = -Math.PI * (0.1 + 0.8 * (i / 49)); return [x + (r + 34) * Math.cos(w), y + (r + 34) * Math.sin(w)]; }); strich(c, o, rgba(P.g0, 0.75), 10);
    for (const s of [-1, 1]) { form(c, oval(x + s * 300 + 40, 560, 170, 60, s * 0.25), rgba('#5a3416', 0.5)); c.drawImage(armbild(s), x + s * 300 - 450, 505 - 330, 900, 1300); }
    c.restore();
  });
}

// ════ 1.60 · Schichtwechsel im Kraftwerk ════
export const helm = (c, x, y, g, farbe = P.g2) => { form(c, (q) => { q.moveTo(x - g * 0.62, y); q.bezierCurveTo(x - g * 0.56, y - g * 0.86, x + g * 0.56, y - g * 0.86, x + g * 0.62, y); q.closePath(); }, farbe, sh(x + g * 0.5, y - g * 0.7, x - g * 0.1, y - g * 0.1, '#ffffff', 0.7), sh(x - g * 0.6, y, x, y - g * 0.3, '#3a2f74', 0.45)); form(c, rund(x - g * 0.76, y - g * 0.07, g * 1.52, g * 0.14, g * 0.07), farbe, sh(x + g, 0, x - g * 0.2, 0, '#ffffff', 0.6)); };
const kanne = (q) => { form(q, rund(-34, -690, 68, 190, 14), '#dfe6fa', sh(-34, 0, 20, 0, '#ffffff', 0.8), sh(36, 0, 6, 0, '#6d7cc4', 0.7)); form(q, rund(-30, -730, 60, 48, 10), P.g3, sh(-30, 0, 14, 0, P.g1, 0.8)); }; // Thermoskanne
// [x, Fuß, Höhe, Mantel, Frisur, Helm, Haltung]
const KOLLEGEN = [[250, 836, 440, 'slate', 'short', '#dfe3f6', 'redet'], [470, 846, 452, 'plum', 'bun', P.g1, 'hoert'], [1240, 852, 470, 'indigo', 'bob', '#dfe3f6', 'sitzt'], [1440, 846, 462, 'slate', 'short', P.g1, 'sitzt'], [1690, 860, 476, 'indigo', 'short', '#dfe3f6', 'kommt']];
export function pausenraum(ctx, t, cam, { du = 1, schicht = 1 } = {}) {
  layer(ctx, cam, 0.8, (c) => { // hinter dem Fenster
    form(c, kasten(1000, 40, 900, 560), '#3a4aa0', sh(1500, 560, 1450, 120, '#b9a8d4', 0.85));
    dampf(c, t, 1350, 190, { breit: 60, hoch: 230, wind: 90, ton: 'dunkel', a: 0.85, n: 10 }); kuehlturm(c, 1350, 560, 300, 372, { farbe: '#6a72b4', hell: '#dcdff6', dunkel: '#262e72' });
    dampf(c, t + 5, 1610, 260, { breit: 40, hoch: 230, wind: 90, ton: 'dunkel', a: 0.85, n: 10 }); kuehlturm(c, 1610, 560, 210, 296, { farbe: '#5a63a8', hell: '#c8cdee', dunkel: '#262e72' });
  });
  layer(ctx, cam, 1, (c) => {
    // Wand mit ausgespartem Fenster
    c.save(); c.beginPath(); c.rect(-300, -300, 2520, 1700); c.rect(1080, 96, 700, 400); c.clip('evenodd');
    platteDrauf(c, nachtplatte('pause lampe', [820, 200, 820], LAMPE));
    form(c, kasten(-300, 560, 2520, 10), rgba('#1d2a70', 0.5)); form(c, kasten(-300, 570, 2520, 230), rgba('#24327c', 0.35));
    c.restore();
    for (const [a, b] of [[[1070, 90], [1790, 90]], [[1070, 500], [1790, 500]], [[1075, 90], [1075, 500]], [[1785, 90], [1785, 500]], [[1430, 90], [1430, 500]]]) strich(c, [a, b], '#e4e9fb', 18, { rund: false });
    for (let i = 0; i < 6; i++) { // sechs Blechspinde
      const x = 90 + i * 128; form(c, kasten(x, 210, 122, 560), i === 3 ? '#8a7aa8' : '#6a6aac', sh(x + 122, 210, x + 20, 500, '#ffdcae', 0.8), sh(x, 770, x + 60, 520, '#2b2f74', 0.75));
      for (let k = 0; k < 3; k++) strich(c, [[x + 34, 246 + k * 16], [x + 88, 246 + k * 16]], '#2b3780', 5); form(c, rund(x + 96, 470, 10, 44, 4), '#e4e9fb');
    }
    form(c, kasten(-300, 770, 2520, 600), '#2e2f74', sh(820, 770, 760, 1000, '#d8a08c', 0.8), sh(0, 1200, 0, 960, '#141d5a', 0.7));
    halo(c, 820, 60, 620, '#ffdf9e', 0.8); strich(c, [[820, -300], [820, 30]], '#141d5a', 8); form(c, [[720, 74], [770, 24], [870, 24], [920, 74]], P.cream, sh(720, 0, 860, 0, '#ffffff', 0.8)); form(c, oval(820, 76, 96, 14), P.g0);
    form(c, kasten(1110, 720, 460, 26), '#a9744c', sh(1110, 0, 1400, 0, '#ffd9a0', 0.8)); form(c, kasten(1110, 746, 460, 14), '#4a2c3c'); for (const bx of [1140, 1520]) form(c, kasten(bx, 760, 22, 92), '#4a2c3c'); // Bank
    for (const [i, [x0, y, h, look, hair, hut, was]] of KOLLEGEN.entries()) {
      const x = was === 'kommt' ? x0 + 300 * (1 - s2(schicht)) : x0;
      const s = x < 820 ? 1 : -1;
      form(c, [[x - 0.09 * h, y], [x + 0.09 * h, y], [x - s * 0.5 * h, y + 0.26 * h], [x - s * 0.7 * h, y + 0.24 * h]], rgba('#101850', 0.45));
      const o = { t: t + i * 3.1, look: LOOK[look], hair, nod: 0.12 * Math.sin(t * 1.7 + i * 2), l: s < 0 ? 1 : 0.3, r: s < 0 ? 0.3 : 1 };
      const nick = was === 'redet' ? 0.012 * h * Math.sin(t * 5) : 0;
      if (was === 'sitzt') { personF(c, x, y, h, { ...o, sit: 1, turn: 0.5 * (i % 2 ? -1 : 1), arms: 'carry', load: i % 2 ? null : kanne, hold: 1 }); helm(c, x + (i % 2 ? -1 : 1) * 0.012 * h, y - 0.692 * h, 0.13 * h, hut); }
      else if (was === 'kommt') { personS(c, x, y, h, { ...o, flip: true, ph: (300 * s2(schicht)) / (0.6 * h), amp: clamp(5 * (1 - schicht)), arms: 'down', l: 0.3, r: 1 }); helm(c, x - 0.02 * h, y - 0.905 * h, 0.13 * h, hut); }
      else { personS(c, x, y, h, { ...o, flip: was === 'hoert', arms: was === 'redet' ? 'open' : 'down', act: 0.35 + 0.35 * Math.sin(t * 2.6), l: was === 'hoert' ? 1 : 0.3, r: was === 'hoert' ? 0.3 : 1 }); helm(c, x + (was === 'redet' ? 0.02 : -0.02) * h, y - 0.905 * h + 0 * nick, 0.13 * h, hut); }
    }
    if (du > 0) { const [x, y, h] = [830, 920, 610]; form(c, [[x - 60, y], [x + 60, y], [x + 130, y + 130], [x - 70, y + 130]], rgba('#101850', 0.5)); personF(c, x, y, h, { t, look: LOOK.yellow, turn: 0.2 * Math.sin(t * 0.7), nod: 0.08 * Math.sin(t * 1.3), arms: 'carry', hold: 1, load: (q) => { helm(q, 0, -440, 150, P.cream); }, l: 0.9, r: 0.9 }); }
  });
}

// ════ 1.61 · das Werkstor von außen, das Schild SOLD ════
export const SCHILD = [960, 470, 470, 214];
/** haengt 0..1 = Schild kommt an den Haken, schwung = Drehung in rad, kommt 0..1 = der Käufer tritt heran, wagen 0..1 = Auto rollt vor */
export function werkstor(ctx, t, cam, { haengt = 1, schwung = 0, kommt = 1, wagen = 1, nach = 0 } = {}) {
  layer(ctx, cam, 0.45, (c) => platteDrauf(c, nachtplatte('tor abend', [1000, 560, 900], ABEND, abendlicht(700, 180))));
  layer(ctx, cam, 0.7, (c) => { form(c, kasten(-300, 700, 2600, 700), '#36408e', sh(960, 700, 960, 900, '#a49cd0', 0.7)); kraftwerk(c, t, 1010, 712, 0.95); });
  layer(ctx, cam, 0.9, (c) => { const [x, y, h] = [560, 806, 330]; form(c, [[x - 26, y], [x + 26, y], [x - 60, y + 110], [x - 120, y + 106]], rgba('#141d5a', 0.5)); personF(c, x, y, h, { t, look: LOOK.yellow, l: 0.2, r: 1, turn: 0.45, arms: 'carry', load: (q) => helm(q, 0, -440, 150, P.cream) }); });
  layer(ctx, cam, 1, (c) => {
    form(c, kasten(-300, 846, 2520, 700), '#26327c', sh(1000, 846, 1000, 1000, '#7384cc', 0.7));
    const gitter = (x0, x1) => { const n = Math.round((x1 - x0) / 62); for (let i = 0; i <= n; i++) { const x = mix(x0, x1, i / n); strich(c, [[x, 236], [x, 846]], '#141c56', 15); strich(c, [[x + 4, 236], [x + 4, 846]], rgba('#aab8f0', 0.75), 4); form(c, [[x - 11, 240], [x, 206], [x + 11, 240]], '#141c56', sh(x + 12, 210, x, 236, '#aab8f0', 0.8)); } for (const y of [270, 560, 812]) { strich(c, [[x0, y], [x1, y]], '#141c56', 22); strich(c, [[x0, y - 5], [x1, y - 5]], rgba('#aab8f0', 0.8), 5); } };
    gitter(330, 940); gitter(980, 1590);
    for (const x of [280, 1640]) { form(c, kasten(x - 48, 150, 96, 720), '#6a5a80', sh(x + 50, 0, x - 30, 0, '#d8b8b4', 0.85), sh(x - 50, 800, x, 600, '#2a2464', 0.7)); form(c, rund(x - 60, 128, 120, 30, 6), '#aab6e4'); halo(c, x, 96, 200, '#fff0c8', 0.8); form(c, kreis(x, 98, 26), P.g0); }
    const [sx, sy, sw, sh_] = SCHILD;
    if (kommt > 0) {
      c.save(); c.translate(sx, 270); c.rotate(schwung); c.translate(-sx, -270);
      const [dx, dy] = [(1 - haengt) * 560 + 720 * (1 - s2(kommt)), (1 - haengt) * 190 + 5 * Math.sin(kommt * 14) * (1 - haengt)];
      for (const s of [-1, 1]) strich(c, [[sx + dx, 262 + dy + 60 * (1 - haengt)], [sx + dx + s * 190, sy + dy - sh_ / 2 + 14]], '#dfe6fa', 6);
      form(c, kasten(sx - sw / 2 + dx + 12, sy - sh_ / 2 + dy + 18, sw, sh_), rgba('#101850', 0.5));
      form(c, kasten(sx - sw / 2 + dx, sy - sh_ / 2 + dy, sw, sh_), P.cream, sh(sx + sw / 2 + dx, sy, sx + dx - 60, sy, '#ffffff', 0.7), sh(sx - sw / 2 + dx, sy + sh_, sx + dx, sy, '#a99fc0', 0.7));
      c.strokeStyle = '#1b2566'; c.lineWidth = 8; c.strokeRect(sx - sw / 2 + dx + 16, sy - sh_ / 2 + dy + 16, sw - 32, sh_ - 32);
      type(c, 'SOLD', sx + dx, sy + dy + 54, { size: 158, align: 'center', color: '#1b2566', sp: 6 });
      c.restore();
    }
  });
  layer(ctx, cam, 1.12, (c) => {
    const x = mix(2000, 1370, s2(kommt)); const y = 940;
    if (kommt > 0) {
      form(c, [[x - 44, y], [x + 44, y], [x - 60, y + 130], [x - 150, y + 120]], rgba('#101850', 0.5));
      const ab = s2(lin(0.72, 1, kommt)); // er stellt die Tasche ab, bevor er das Schild anfasst
      const [kx, ky] = [x + mix(-24, 118, ab), y - mix(250, 104, ab)];
      const tasche = () => { form(c, rund(kx - 66, ky, 132, 92, 9), P.g4, sh(kx - 66, ky, kx + 20, ky + 60, P.g1, 0.85)); form(c, kasten(kx - 66, ky + 38, 132, 8), '#4a3019'); strich(c, [[kx - 26, ky], [kx - 22, ky - 22], [kx + 22, ky - 22], [kx + 26, ky]], '#4a3019', 9); };
      if (ab > 0.5) tasche();
      personS(c, x, y, 560, { t, look: LOOK.slate, flip: true, arms: 'carry', hold: s2(lin(0, 0.12, haengt)) * (1 - s2(lin(0, 0.55, nach))), ph: 1.6 * kommt, amp: 1 - lin(0.8, 1, kommt), l: 1, r: 0.6 });
      if (ab <= 0.5) tasche();
    }
    const ax = mix(-900, 60, s2(wagen)); form(c, [[ax + 420, 880], [ax + 1150, 800], [ax + 1150, 1010], [ax + 420, 930]], null, sh(ax + 420, 0, ax + 1150, 0, '#fff0c0', 0.5)); autoSeite(c, ax, 1000, 900, 0, { weg: 960 * s2(wagen), nass: false, licht: 1 });
  });
}

// ════ 1.62 bis 1.64 · drei Felder auf dem Werkshof (dieselben wie in Station E) ════
export const hofS = (v) => { const [h, d] = [mix(9, 6.6, v), mix(11.4, 9, v)]; return stage({ x: mix(0, 4.0, v), h, d, yh: mix(700, 720, v) - (h * 1700) / d, f: 1700 }); };
/** an(i), vertrag 0..1, helme 0..1, greift 0..1, zu 0..1 = Tor, licht 0..1 = CLAUDE hebt die Lampe, blick −1..1 */
export function felderbild(ctx, t, S, { an, du, vertrag = 0, helme = 0, greift = 0, zu = 0, redet = 0, zeigt = 0, blick = 0, licht = 1, name = 0 } = {}) {
  flaeche(ctx, '#5a68b4');
  werkshof(ctx, t, S, { an, nurHof: true });
  daemmer(ctx, 'B hof', [960, 520, 1250], '#b4baf0', '#46529e');
  // CLAUDE steht hinten am mittleren Feld und leuchtet mit der Handlampe auf den Hof
  const kiP = { x: 0.1, z: 2.2, h: 2.25 };
  const [cx, cy] = S.pt(kiP.x, 0, kiP.z); const ch = kiP.h * S.k(kiP.z);
  const armR = armMix(ARM.haengt, ARM.hoch, licht);
  const lampe = handOrtKi(cx, cy, ch, armR, 1); lampe[1] -= 0.05 * ch;
  const strahl = (i, a) => { if (a <= 0) return; const p = (x, z) => S.pt(x, 0, z); const X = [-4.4, 0, 4.4][i]; form(ctx, [[lampe[0] - 8, lampe[1]], [lampe[0] + 8, lampe[1]], p(X + 1.85, -1.75), p(X - 1.85, -1.75)], null, sh(...lampe, ...p(X, 0.6), '#fff0c0', 0.42 * a, 0.1)); };
  for (const i of [0, 1, 2]) strahl(i, an(i));
  kiSchatten(ctx, cx, cy, ch, -0.3, 0.5, '#2a2464');
  kiArme(ctx, 'claude', cx, cy, ch, { t, talk: redet, turn: blick, nod: -0.15, l: 0.6, r: 1, rechts: armR, links: armMix(ARM.haengt, ARM.weit, zeigt), glow: 0.5 });
  halo(ctx, ...lampe, 0.5 * ch, '#fff0c0', 0.8 * licht); form(ctx, rund(lampe[0] - 0.035 * ch, lampe[1] - 0.05 * ch, 0.07 * ch, 0.1 * ch, 4), P.g2, sh(lampe[0], lampe[1] + 9, lampe[0], lampe[1] - 9, P.g0, 0.9));
  type(ctx, 'CLAUDE', cx, cy - ch - 14, { size: 30, font: 'sans', weight: 700, sp: 5, align: 'center', color: '#1b2566' });
  const auf3 = (x, y, z) => S.pt(x, y, z);
  if (vertrag > 0) { // Vertrag steht im ersten Feld
    const k = S.k(0.9); const [x, y] = auf3(-5.3, 0, 0.9); const h = 2.7 * k * bkk(vertrag); const w = 2.0 * k;
    form(ctx, [[x - w / 2, y], [x + w / 2, y], [x + w / 2 + 0.7 * k, y + 0.4 * k], [x - w / 2 + 0.7 * k, y + 0.4 * k]], rgba('#2a2464', 0.45));
    form(ctx, kasten(x - w / 2, y - h, w, h), P.paper, sh(x + w / 2, y - h, x - w * 0.2, y, '#fffaf0', 0.8), sh(x - w / 2, y, x, y - h * 0.5, '#a99fc0', 0.6));
    if (vertrag > 0.75) { ctx.save(); ctx.globalAlpha *= lin(0.75, 1, vertrag); type(ctx, 'CONTRACT', x, y - h * 0.82, { size: 0.3 * k, font: 'sans', weight: 700, sp: 2, align: 'center', color: '#1b2566' }); for (let i = 0; i < 4; i++) strich(ctx, [[x - w * 0.36, y - h * (0.68 - i * 0.1)], [x + w * (0.36 - 0.1 * (i % 2)), y - h * (0.68 - i * 0.1)]], '#8d9ad0', 0.05 * k); strich(ctx, [[x - w * 0.36, y - h * 0.14], [x + w * 0.36, y - h * 0.14]], '#1b2566', 0.03 * k); if (name > 0) { ctx.save(); ctx.beginPath(); ctx.rect(x - w * 0.4, y - h * 0.4, w * 0.8 * name, h * 0.3); ctx.clip(); type(ctx, 'You', x - w * 0.24, y - h * 0.165, { size: 0.52 * k, font: 'italic', color: '#2348a8' }); ctx.restore(); } ctx.restore(); }
  }
  if (helme > 0) { const k = S.k(1); const [x0, y0] = auf3(-1.5, 0, 1); const [x1] = auf3(1.5, 0, 1); form(ctx, kasten(x0, y0 - 0.95 * k * helme, x1 - x0, 0.14 * k), '#dfe6fa'); for (const x of [x0 + 0.2 * k, x1 - 0.2 * k]) strich(ctx, [[x, y0 - 0.9 * k * helme], [x, y0]], '#8d9ad0', 0.1 * k); for (const [i, f] of [P.g2, '#7fd0e0', P.cream].entries()) { if (i === 0 && greift >= 1) continue; const [hx] = auf3(-1 + i, 0, 1); helm(ctx, hx, y0 - (0.97 + (i === 0 ? 0.5 * greift : 0)) * k * helme, 0.42 * k * helme, f); } }
  if (zu > 0 || S.x > 1) { // Rolltor am Rand des dritten Felds
    const [x, h] = [6.35, 2.3]; const z1 = 3.4; const z0 = mix(3.2, -1.9, zu);
    for (const z of [3.5, -2]) strich(ctx, [auf3(x, 0, z), auf3(x, h + 0.3, z)], '#33285c', 0.24 * S.k(z), { rund: false });
    for (let z = z0; z <= z1; z += 0.42) strich(ctx, [auf3(x, 0.1, z), auf3(x, h, z)], '#e4e9fb', Math.max(3, 0.07 * S.k(z)) * lin(0, 0.36, z1 - z) + 0.01);
    for (const y of [0.12, h / 2, h]) strich(ctx, [auf3(x, y, z0), auf3(x, y, z1)], '#e4e9fb', 0.1 * S.k(0));
  }
  if (du) { const k = S.k(du.z); const [x, y] = auf3(du.x, 0, du.z); form(ctx, [[x - 0.16 * k, y], [x + 0.16 * k, y], [x + 0.95 * k, y + 0.4 * k], [x + 0.6 * k, y + 0.42 * k]], rgba('#2a2464', 0.5)); personS(ctx, x, y, 1.75 * k, { t, look: LOOK.yellow, ph: du.ph, amp: du.amp, arms: du.arm ?? 'down', act: du.act ?? 0, l: 0.6, r: 1 }); if (greift >= 1) helm(ctx, x + 0.02 * k, y - 1.58 * k, 0.24 * k, P.g2); }
}
const bkk = (u) => { const v = clamp(u) - 1; return 1 + 2.4 * v ** 3 + 1.4 * v ** 2; };

// ════ 1.65 · die letzten Tropfen ════
const kuhbild = () => art('B kuh', 460, 460, (c) => {
  form(c, kasten(0, 0, 460, 460), '#3a5cae', sh(0, 0, 200, 260, '#a9c6f6', 0.8)); form(c, kreis(296, 172, 24), '#fff3d2');
  c.translate(58, 86); c.scale(0.76, 0.76); form(c, kasten(-120, 290, 760, 400), '#2f7a78');
  form(c, [[0, 300], [140, 276], [300, 300], [460, 270], [460, 460], [0, 460]], '#2f7a78', sh(80, 270, 140, 420, '#8fd0b0', 0.7));
  const f = '#f3efe2'; const d = '#1b2566';
  for (const x of [138, 172, 262, 294]) form(c, kasten(x, 280, 17, 74), f, sh(x + 18, 0, x, 0, '#8d9ad0', 0.8));
  form(c, (q) => blob(q, [[116, 214], [130, 186], [220, 188], [316, 184], [330, 220], [318, 286], [220, 298], [134, 288]]), f, sh(120, 180, 230, 270, '#ffffff', 0.7), sh(330, 310, 240, 240, '#8d9ad0', 0.7));
  form(c, (q) => blob(q, [[170, 192], [216, 194], [222, 232], [186, 246], [160, 222]]), d); form(c, (q) => blob(q, [[262, 216], [306, 212], [312, 256], [276, 268]]), d);
  form(c, (q) => blob(q, [[126, 222], [96, 246], [62, 300], [70, 326], [94, 324], [124, 292], [150, 254]]), f, sh(60, 240, 110, 310, '#ffffff', 0.7)); form(c, oval(76, 318, 18, 13), '#c9a2ae'); form(c, oval(128, 232, 24, 10, 0.5), d);
  strich(c, [[326, 206], [350, 240], [346, 296]], f, 6); for (let i = 0; i < 16; i++) strich(c, [[20 + i * 28, 372 + (i * 37) % 40], [24 + i * 28, 354 + (i * 37) % 40]], '#8fd0b0', 4);
}, 1.4);
const betonbild = () => art('B beton', 460, 460, (c) => {
  form(c, kasten(0, 0, 460, 460), '#4a5cae', sh(460, 0, 200, 280, '#c4cbee', 0.8));
  c.translate(58, 86); c.scale(0.76, 0.76); form(c, kasten(-120, 330, 760, 400), '#5b5a86'); form(c, kasten(0, 330, 460, 130), '#5b5a86', sh(100, 330, 180, 440, '#b9b4d0', 0.7));
  for (const [x, h] of [[330, 190], [384, 140]]) form(c, kasten(x, 330 - h, 44, h), '#8088b8', sh(x, 0, x + 30, 0, '#dfe3f6', 0.8));
  form(c, kasten(96, 282, 250, 26), '#1b2566'); form(c, (q) => blob(q, [[92, 292, 1], [92, 218], [118, 190], [160, 190, 1], [160, 292, 1]], { k: 0.5 }), P.g2, sh(92, 190, 150, 270, P.g0, 0.9)); form(c, [[104, 236], [118, 206], [148, 206], [148, 236]], '#1b2566');
  for (const x of [130, 250, 304]) { form(c, kreis(x, 316, 27), '#141c56'); form(c, kreis(x, 316, 11), '#dfe3f6'); }
}, 1.4);
/** Ein großer Tropfen mit einem Bild darin, Mitte x, y, Höhe h */
export function tropfenbild(c, t, x, y, h, was, { reif = 1 } = {}) {
  if (h < 8) return;
  const pfad = (q) => { const [r, o] = [h * 0.36, -h * 0.5]; q.moveTo(x, y + o); q.bezierCurveTo(x + h * 0.05, y - h * 0.24, x + r, y - h * 0.08, x + r, y + h * 0.14); q.arc(x, y + h * 0.14, r, 0, Math.PI); q.bezierCurveTo(x - r, y - h * 0.08, x - h * 0.05, y - h * 0.24, x, y + o); q.closePath(); };
  halo(c, x, y, h * 0.95, '#a9c1f4', 0.35);
  c.save(); c.beginPath(); pfad(c); c.clip();
  form(c, kasten(x - h, y - h, 2 * h, 2 * h), WASSER.grund);
  const g = h * 1.02; c.save(); c.globalAlpha *= reif; c.translate(x + 0.012 * h * Math.sin(t * 2.2), y + h * 0.02); c.drawImage(was === 'kuh' ? kuhbild() : betonbild(), -g / 2, -g / 2, g, g);
  if (was !== 'kuh') { c.scale(g / 460, g / 460); c.translate(-230, -230); c.translate(58, 86); c.scale(0.76, 0.76); c.save(); c.translate(256, 226); c.rotate(-0.2); const tr = (q) => blob(q, [[-92, -26], [-40, -62], [40, -56], [84, -22], [84, 22], [40, 52], [-40, 56], [-92, 22]]); form(c, tr, '#dfe3f6', sh(0, -60, 0, 30, '#ffffff', 0.8), sh(0, 60, 0, 0, '#5b6cb4', 0.7), (q) => { for (let i = -3; i < 4; i++) { const v = ((i * 46 + t * 60) % 322 + 322) % 322 - 161; strich(q, [[v, -70], [v + 40, 70]], '#2348a8', 13); } }); c.restore(); }
  c.restore();
  form(c, pfad, null, sh(x + h * 0.36, y + h * 0.3, x + h * 0.14, y, '#0a1440', 0.55), sh(x - h * 0.36, y, x - h * 0.24, y + h * 0.05, '#e4eeff', 0.75));
  form(c, oval(x - h * 0.29, y + h * 0.1, h * 0.016, h * 0.07, 0.12), rgba('#ffffff', 0.85));
  c.restore();
}
/** eins, zwei = Höhe 0..1 der Tropfen, faellt1 = px, die der erste gefallen ist */
export function letzteTropfen(ctx, t, cam, { eins = 1, zwei = 0, faellt1 = 0 } = {}) {
  layer(ctx, cam, 0.5, (c) => { platteDrauf(c, nachtplatte('letzte dorf', [560, 480, 780], [[0, '#0a1040'], [0.3, '#182260'], [0.6, '#2f3f90'], [1, '#8f92cc']])); halo(c, 1400, 930, 900, '#ff9c4a', 0.8, { flat: 0.36 }); halo(c, 240, 930, 640, '#ff9c4a', 0.55, { flat: 0.34 }); });
  layer(ctx, cam, 0.8, (c) => { form(c, (q) => q.ellipse(960, 1270, 1700, 330, 0, 0, TAU), WASSER.grund, sh(0, 940, 0, 1080, '#4468bc', 0.85), sh(-200, 1000, 700, 1080, '#7f9ce0', 0.5), sh(1700, 940, 1300, 1080, '#e89a62', 0.6)); for (let i = 0; i < 4; i++) { const u = (((t * 0.35 + i / 4) % 1) + 1) % 1; strich(c, Array.from({ length: 41 }, (_, k) => [960 + (60 + 620 * u) * Math.cos((k / 40) * TAU), 1040 + (60 + 620 * u) * 0.14 * Math.sin((k / 40) * TAU)]), rgba('#c4d6ff', 0.4 * (1 - u)), 4); } });
  layer(ctx, cam, 1, (c) => {
    if (eins > 0) { const h = 560 * eins; tropfenbild(c, t, 960, 176 + h * 0.5 + faellt1, h, 'kuh', { reif: clamp(eins * 1.6 - 0.4) }); }
    if (zwei > 0) { const h = 560 * zwei; tropfenbild(c, t, 960, 176 + h * 0.5, h, 'beton', { reif: clamp(zwei * 1.6 - 0.4) }); }
    hahn(c, 960, 190, 1150, { ansicht: 'seite', flip: true, auf: 0, t, dreh: 0, hell: 1, rohr: 1600 });
  });
}

// ════ 1.66 · am Boden der Wanne ════
/** geht = x von dir, ph, amp · sucht 0..1 = Lichtkegel schwenkt */
export function wannenboden(ctx, t, cam, { x = 700, ph = 0, amp = 1, licht = 0 } = {}) {
  layer(ctx, cam, 0.4, (c) => { platteDrauf(c, nachtplatte('boden', [700, -160, 1150], [[0, '#0c1a50'], [0.25, '#163072'], [0.55, '#2c56a4'], [0.8, '#5c8ad0'], [1, '#c4dcfa']])); for (let i = 0; i < 5; i++) { const px = 260 + i * 330 + 40 * Math.sin(t * 0.5 + i); form(c, [[px, -240], [px + 90, -240], [px - 150 + 60 * i, 1100], [px - 330 + 60 * i, 1100]], null, sh(px, -240, px - 200, 900, '#dcebff', 0.2 + 0.08 * Math.sin(t * 0.9 + i * 2), 0.15)); } });
  layer(ctx, cam, 1, (c) => {
    form(c, (q) => { q.moveTo(-500, 300); q.bezierCurveTo(-260, 700, 60, 856, 420, 872); q.lineTo(2500, 884); q.lineTo(2500, 1500); q.lineTo(-500, 1500); q.closePath(); }, '#8ea6e0', sh(-300, 500, 300, 1000, '#e8effc', 0.75), sh(1200, 1300, 1160, 960, '#1c2f78', 0.85));
    // der Abfluss: ein Messingkranz mit Stöpsel, der Stöpsel an der Kette
    form(c, oval(1360, 906, 250, 52), P.g3, sh(1110, 870, 1330, 900, P.g0, 0.95), sh(1610, 950, 1400, 910, P.g5, 0.85)); form(c, oval(1360, 900, 196, 34), P.g5);
    form(c, (q) => { q.ellipse(1360, 846, 190, 36, 0, Math.PI, 0); q.lineTo(1532, 906); q.ellipse(1360, 906, 172, 28, 0, 0, Math.PI); q.closePath(); }, '#1b2566', sh(1180, 830, 1340, 880, '#8fa6ec', 0.85)); form(c, oval(1360, 846, 190, 36), '#2f3f98', sh(1180, 820, 1400, 860, '#a9bcf4', 0.8));
    strich(c, Array.from({ length: 33 }, (_, k) => [1360 + 46 * Math.cos((k / 32) * TAU), 796 + 50 * Math.sin((k / 32) * TAU)]), P.g2, 13);
    for (let i = 0; i < 24; i++) { const u = i / 23; const [px, py] = [1360 + 560 * u + 26 * Math.sin(u * 5 + t * 0.6), 750 - 900 * u ** 1.2]; c.save(); c.translate(px, py); c.rotate(-1 + (i % 2) * 0.7); form(c, (q) => { q.ellipse(0, 0, 26, 15, 0, 0, TAU); q.ellipse(0, 0, 15, 6, 0, 0, TAU, true); }, P.g3, sh(-20, -14, 10, 6, P.g0, 0.9)); c.restore(); }
    // du mit der Lampe
    const [y, h] = [884, 330];
    form(c, [[x + 96, y - 0.42 * h], [1300, 780], [1420, 930], [x + 200, y + 40]], null, sh(x + 100, y - 0.4 * h, 1420, 870, '#fff3c8', 0.75 * licht, 0.2));
    form(c, [[x - 20, y], [x + 26, y], [x - 130, y + 60], [x - 180, y + 54]], rgba('#142462', 0.5));
    personS(c, x, y, h, { t, look: LOOK.yellow, ph, amp, arms: 'open', act: 0.42, bow: 0.12, nod: 0.2, l: 0.3, r: 1 });
    form(c, rund(x + 84, y - 0.45 * h, 40, 30, 8), P.g3, sh(x + 126, 0, x + 90, 0, P.g0, 0.9)); halo(c, x + 128, y - 0.4 * h, 120, '#fff3c8', licht);
    const w = wuerfel('B blasen', 371, 90); for (let i = 0; i < 22; i++) { const u = (((t * (0.05 + 0.06 * w[i]) + w[30 + i]) % 1) + 1) % 1; form(c, oval(100 + 1800 * w[60 + i] + 20 * Math.sin(t + i), 860 - 900 * u, 5 + 9 * w[i], 5 + 9 * w[i]), rgba('#e4f0ff', 0.45 * Math.sin(Math.PI * u))); }
  });
}

// ════ 1.67 · der Wald, der aus der Wanne trinkt ════
const baum = (i, satt) => art(`B baum ${i} ${satt}`, 620, 760, (c) => {
  const w = wuerfel(`B baum ${i}`, 380 + i, 60); const m = (a, b) => mixHex(a, b, satt / 6);
  form(c, (q) => { q.moveTo(268, 760); q.bezierCurveTo(296, 600, 292, 480, 286, 360); q.lineTo(334, 360); q.bezierCurveTo(330, 480, 326, 600, 356, 760); q.closePath(); }, '#54467c', sh(268, 0, 320, 0, '#c4b0c8', 0.8));
  strich(c, [[306, 500], [220, 400]], '#54467c', 18); strich(c, [[314, 460], [400, 370]], '#54467c', 16);
  for (let k = 0; k < 15; k++) { const a = k * 2.4; const d = 34 + 170 * Math.sqrt(k / 15); const [x, y, r] = [310 + d * Math.cos(a), 270 + d * 0.86 * Math.sin(a), 74 + 34 * w[k]]; form(c, oval(x, y, r, r * 0.92), m('#6f86a8', '#1f7f70'), sh(x - r, y - r, x + r * 0.5, y + r * 0.5, m('#c3cfe0', '#a4e4b4'), 0.75), sh(x + r, y + r, x, y, m('#3f4f86', '#124a5c'), 0.6)); }
}, 1);
/** satt 0..1 = wie grün, zieht 0..1 = Wasser steigt in den Wurzeln */
export function waldbild(ctx, t, cam, { satt = 0, zieht = 1 } = {}) {
  layer(ctx, cam, 0.45, (c) => platteDrauf(c, nachtplatte('wald', [420, 300, 1050])));
  const st = clamp(satt) * 6; const [s0, s1, f] = [Math.floor(st), Math.min(6, Math.floor(st) + 1), st - Math.floor(st)];
  const setze = (c, i, x, y, k) => { c.save(); c.translate(x, y); c.rotate(0.008 * Math.sin(t * 0.9 + i)); c.scale(k * (1 + 0.05 * satt), k * (1 + 0.05 * satt)); c.drawImage(baum(i, s0), -310, -756, 620, 760); if (f > 0.01) { c.globalAlpha *= f; c.drawImage(baum(i, s1), -310, -756, 620, 760); } c.restore(); };
  layer(ctx, cam, 0.8, (c) => { for (const [i, x] of [-60, 330, 700, 1090, 1470, 1860].entries()) setze(c, i % 3, x, 640, 0.66); });
  layer(ctx, cam, 1, (c) => {
    // vorderer Rand der Wanne trägt den Waldboden, darunter Wasser
    form(c, kasten(-300, 706, 2520, 800), WASSER.grund, sh(0, 700, 0, 900, '#3a5cb0', 0.7), sh(0, 1200, 0, 960, WASSER.tief, 0.8));
    const wurzeln = [[250, 5], [760, 6], [1290, 6], [1720, 5]];
    for (const [x, n] of wurzeln) for (let k = 0; k < n; k++) {
      const s = (k - (n - 1) / 2) / n; const p = spline([[x + s * 60, 640], [x + s * 190, 730], [x + s * 330 + 10 * Math.sin(t * 0.8 + k), 850], [x + s * 420 + 18 * Math.sin(t * 0.8 + k + 1), 960 + 40 * (k % 2)]], 18);
      for (const [n, b] of [[19, 8], [15, 13], [10, 19]]) strich(c, p.slice(0, Math.ceil((p.length * n) / 19)), '#54467c', b); strich(c, p.slice(0, Math.ceil(p.length * 0.8)).map(([a, b]) => [a - 3, b]), '#a996b8', 4);
      if (zieht > 0) for (let m = 0; m < 3; m++) { const u = (((t * 0.5 + m / 3 + k * 0.17 + x * 0.01) % 1) + 1) % 1; const [px, py] = p[Math.round((1 - u) * (p.length - 1))]; form(c, oval(px, py, 6, 11), rgba('#d6e8ff', zieht * Math.sin(Math.PI * u))); }
    }
    form(c, [[-300, 640], [300, 618], [960, 640], [1500, 616], [2300, 640], [2300, 716], [-300, 716]], '#2c4a78', sh(300, 610, 420, 720, '#8fc4b4', 0.75), sh(0, 726, 0, 680, '#1a2464', 0.7));
    for (const [i, [x, k]] of [[250, 0.94], [760, 1.06], [1290, 1.0], [1720, 0.92]].entries()) setze(c, i % 3, x, 640, k);
    // die Säge liegt da
    c.save(); c.translate(1010, 640); c.rotate(-0.05); form(c, [[-170, -14], [110, -42], [110, 8], [-170, 0], ...Array.from({ length: 15 }, (_, i) => [-170 + i * 20, i % 2 ? 10 : 0])].slice(0, 4), '#c9d4f4', sh(-170, -30, 60, 0, '#ffffff', 0.8)); for (let i = 0; i < 14; i++) form(c, [[-166 + i * 20, 1], [-146 + i * 20, 2], [-156 + i * 20, 12]], '#c9d4f4'); form(c, (q) => { q.roundRect(104, -56, 78, 72, 20); q.roundRect(124, -38, 38, 36, 12); }, P.g3, sh(104, -56, 150, 0, P.g0, 0.9)); c.restore();
    for (let i = 0; i < 9; i++) { const u = (((t * 0.12 + i / 9) % 1) + 1) % 1; strich(c, spline([[i * 230 - 60 + 80 * u, 740 + (i * 41) % 60], [i * 230 + 80 * u, 734 + (i * 41) % 60], [i * 230 + 70 + 80 * u, 740 + (i * 41) % 60]], 8), rgba('#a9c1f4', 0.45), 5); }
  });
}

// ════ 1.68 · Fächer an der Wannenwand ziehen CO2 aus der Luft ════
const oldtimer = () => soft('B oldtimer', 760, 480, (c) => { // Schwaden in Form eines Autos von 1900
  const f = '#9d94c4'; const h = '#eae4f4';
  const rad = (x, y, r) => { strich(c, Array.from({ length: 37 }, (_, k) => [x + r * Math.cos((k / 36) * TAU), y + r * Math.sin((k / 36) * TAU)]), h, 14); for (let k = 0; k < 10; k++) strich(c, [[x, y], [x + r * Math.cos((k * TAU) / 10), y + r * Math.sin((k * TAU) / 10)]], h, 5); form(c, kreis(x, y, 14), h); };
  form(c, (q) => blob(q, [[150, 300, 1], [150, 236], [230, 226], [262, 170], [276, 130], [330, 128], [336, 214], [430, 222], [470, 236], [600, 240], [616, 300, 1]], { k: 0.5 }), f, sh(150, 120, 420, 300, h, 0.85));
  strich(c, [[284, 134], [292, 44], [520, 44]], h, 11); form(c, rund(276, 30, 270, 24, 10), h); strich(c, [[520, 48], [500, 226]], h, 9); strich(c, [[470, 226], [438, 160]], h, 9); strich(c, [[416, 150], [462, 172]], h, 11); form(c, kreis(612, 222, 22), h);
  rad(226, 344, 92); rad(566, 344, 92);
}, 2.4);
export const FAECHER2 = [[1150, 400, 200], [1610, 400, 200]];
/** laeuft 0..1 = Fächer drehen, alt 0..1 = der Schwaden von 1900 kommt heran */
export function faecherwand(ctx, t, cam, { laeuft = 1, alt = 0, dreh = 0 } = {}) {
  layer(ctx, cam, 0.45, (c) => platteDrauf(c, nachtplatte('faecher frueh', [260, 420, 900], FRUEH, abendlicht(740, 170))));
  layer(ctx, cam, 1, (c) => {
    // die Emaillewand der Wanne, von der Seite, unten Fels
    form(c, (q) => { q.moveTo(900, -300); q.lineTo(2400, -300); q.lineTo(2400, 800); q.lineTo(980, 800); q.bezierCurveTo(930, 560, 900, 200, 900, -300); q.closePath(); }, '#8794cc', sh(880, 0, 1360, 100, '#ffe6c8', 0.9), sh(2300, 700, 1400, 300, '#3c4a9c', 0.85));
    form(c, [[-300, 760], [600, 742], [980, 778], [2400, 760], [2400, 1500], [-300, 1500]], '#2f3a86', sh(200, 740, 420, 980, '#c98a90', 0.75), sh(2300, 1300, 1300, 900, '#141c58', 0.8));
    const w = wuerfel('B fels', 391, 160); for (let i = 0; i < 34; i++) { const [x, y] = [-100 + 2200 * w[i], 830 + 300 * w[40 + i]]; form(c, [[x, y], [x + 60 + 80 * w[80 + i], y - 14], [x + 90 + 60 * w[80 + i], y + 26], [x + 20, y + 34]], rgba('#5a69b8', 0.4)); }
    // Rohre hinab in den Stein, das Gebundene wird fest
    for (const [i, [x, y, r]] of FAECHER2.entries()) {
      strich(c, [[x, y + r], [x, 1010]], '#4a5cae', 92, { rund: false }); strich(c, [[x - 26, y + r], [x - 26, 1010]], '#c9d4f4', 20, { rund: false }); strich(c, [[x, y + r + 20], [x, 1006]], '#141c58', 38, { rund: false });
      for (let k = 0; k < 6; k++) { const u = (((t * 0.4 + k / 6 + i * 0.1) % 1) + 1) % 1; form(c, oval(x + 6 * Math.sin(k * 3 + t), mix(y + r + 20, 1000, u), 15, 22), rgba('#b9b0dc', 0.8 * laeuft * Math.sin(Math.PI * u))); }
      form(c, (q) => blob(q, [[x - 150, 1030], [x - 90, 984], [x + 70, 978], [x + 160, 1024], [x + 120, 1100], [x - 110, 1100]]), '#8d84b8', sh(x - 140, 980, x + 20, 1060, '#e4dcf0', 0.8));
      form(c, kreis(x + 10, y + 16, r + 34), rgba('#3a468e', 0.5)); form(c, kreis(x, y, r + 30), '#c9d4f4', sh(x - r, y - r, x + r * 0.2, y + r * 0.2, '#ffffff', 0.9), sh(x + r, y + r, x, y, '#6272c0', 0.8)); form(c, kreis(x, y, r), '#141c58', sh(x + r, y + r, x, y - 40, '#3a4aa0', 0.7));
      c.save(); c.translate(x, y); c.rotate(dreh * (i ? 1.05 : 1) + i); for (let k = 0; k < 6; k++) { c.rotate(TAU / 6); form(c, (q) => blob(q, [[10, -20], [44, -r * 0.6], [70, -r * 0.92], [4, -r * 0.96], [-34, -r * 0.6]]), '#7f95de', sh(-40, -r, 50, -40, '#eef3ff', 0.85)); } form(c, kreis(0, 0, 36), P.g2, sh(-30, -30, 14, 14, P.g0, 0.9)); c.restore();
      strich(c, [[x - r, y], [x + r, y]], rgba('#dfe6fa', 0.8), 7); strich(c, [[x, y - r], [x, y + r]], rgba('#dfe6fa', 0.8), 7);
    }
    const bild = schwade('luft dunkel', 392, ['#4a3f74', '#a88cae'], 14);
    for (let k = 0; k < 9; k++) { const u = (((t * 0.16 + k / 9) % 1) + 1) % 1; const ziel = FAECHER2[k % 2]; const v = u ** 1.5; const [x, y] = [mix(-240, ziel[0], v), mix(140 + (k * 211) % 520, ziel[1], v)]; const g = 0.42 * (1 - 0.8 * v); c.save(); c.globalAlpha *= 0.85 * laeuft * lin(0, 0.1, u) * (1 - lin(0.86, 1, u)); c.drawImage(bild, x - 600 * g, y - 250 * g, 1200 * g, 500 * g); c.restore(); }
    if (alt > 0) { const v = alt; const rein = lin(0.72, 1, v); const x = mix(-420, 760, s2(lin(0, 0.72, v))) + 390 * rein ** 1.6; const g = mix(1.08, 0.12, rein ** 1.5); c.save(); c.translate(x, mix(430, 400, v) + osc(t, 9, 0, 1.4)); c.rotate(-0.04 + 0.5 * rein ** 2); c.scale(g, g * (1 - 0.3 * rein)); c.globalAlpha *= lin(0, 0.1, v) * (1 - lin(0.95, 1, v)); c.drawImage(oldtimer(), -380, -240, 760, 480); c.restore(); }
  });
}

// ════ 1.69, 1.70 · Querschnitt: ein Tropfen herein, einer hinaus ════
export const SCHNITTBILD = { x: 960, y: 886, b: 1400 };
/** wasser = Stand, rein, raus = 0..1 Fallweg des Tropfens (−1 = keiner), still 0..1 = die Linie steht, glut 0..1 = Hitze am Horizont */
export function schnittbild(ctx, t, cam, { wasser = 0.62, rein = -1, raus = -1, still = 0, glut = 0.5, welle = 4 } = {}) {
  layer(ctx, cam, 0.4, (c) => {
    c.drawImage(memo('B schnitt himmel', () => plate(2500, 1500, (x, y) => clamp(0.08 + 0.5 * lin(240, 1050, y)), [[0, '#0d1448'], [0.3, '#22307e'], [0.6, '#5a62b2'], [1, '#b49ac8']], { grain: 0.26, seed: 395 })), -290, -210);
    c.save(); c.globalAlpha *= clamp(glut); c.translate(960, 830); c.scale(0.7 + 0.5 * glut, 0.6 + 0.6 * glut); c.translate(-1250, -1100);
    c.drawImage(memo('B schnitt glut', () => plate(2500, 1500, (x, y) => clamp(1.05 - Math.hypot((x - 1250) / 1240, (y - 1100) / 700)), [[0, '#ff9a4a', 0], [0.25, '#e8824e', 0.35], [0.6, '#ffab5c', 0.85], [1, '#ffe2a4', 1]], { grain: 0.3, seed: 396 })), 0, 0); c.restore();
  });
  layer(ctx, cam, 0.6, (c) => { form(c, [[-300, 830], [100, 730], [330, 800], [620, 690], [860, 790], [1180, 700], [1420, 806], [1700, 716], [2300, 820], [2300, 1500], [-300, 1500]], '#2f3a8a', sh(960, 690, 960, 950, '#a88cc0', 0.6)); });
  layer(ctx, cam, 1, (c) => {
    form(c, kasten(-300, 880, 2520, 700), '#1b2464', sh(960, 880, 960, 1010, '#6272b8', 0.7));
    const { x, y, b } = SCHNITTBILD;
    const wy = wannenschnitt(c, x, y, b, { t, wasser, welle: welle * (1 - 0.75 * still), linie: still });
    const mx = x;
    hahn(c, mx + 330, 150, 300, { ansicht: 'seite', flip: true, auf: 0, t, dreh: 0, hell: 1, rohr: 1200 });
    if (rein >= 0 && rein < 1) tropfen(c, mx + 330, mix(176, wy, rein ** 2), 56, { farbe: 'wasser' });
    if (rein >= 0) { const u = lin(0.98, 1.9, rein); if (u > 0 && u < 1) strich(c, Array.from({ length: 21 }, (_, k) => [mx + 330 + (14 + 130 * u) * Math.cos((k / 20) * TAU), wy + (14 + 130 * u) * 0.1 * Math.sin((k / 20) * TAU)]), rgba('#eaf1ff', 0.9 * (1 - u)), 5); }
    if (raus >= 0 && raus < 1) tropfen(c, mx, mix(y - 60 * b / 1000, 1140, raus ** 1.7), 56, { farbe: 'wasser' });
    if (still > 0) for (const s of [-1, 1]) { const px = x + s * b * 0.47; halo(c, px, wy, 90, '#fff3c8', 0.8 * still); form(c, [[px, wy], [px + s * 54, wy - 24], [px + s * 54, wy + 24]], rgba(P.g0, still)); } // Marken: genau hier
  });
}

// ════ 1.71, 1.72 · das Blatt im Saal ════
export const BLATT = { gross: [960, 440, 880, 495], tisch: [930, 742, 236, 133] };
const blattinhalt = () => art('B blattinhalt', 1920, 1080, (c) => { schnittbild(c, 277.4, { x: 0, y: 0, z: 1 }, { wasser: 0.62, still: 1, glut: 0.75 }); }, 0.6);
export const RAHMEN = [600, 56, 720]; // Clip C3 geht hier auf (16:9: 720 × 405)
/** hoch 1 → 0 = das Blatt wird aus der Hand auf den Tisch gelegt, licht 0..1 = Lampe, rahmen 0..1 = der Lichtkreis wird das Bildfeld */
export function saal(ctx, t, cam, { hoch = 0, licht = 1, rahmen = 0 } = {}) {
  layer(ctx, cam, 0.7, (c) => {
    c.drawImage(memo('B saal wand', () => plate(2500, 1500, (x, y) => clamp(0.1 + 0.85 * Math.exp(-((Math.hypot((x - 1250) / 900, (y - 560) / 560) * 1.05) ** 2))), [[0, '#141b58'], [0.3, '#28348a'], [0.6, '#5a62b0'], [0.85, '#a496cc'], [1, '#e4cfc8']], { grain: 0.26, seed: 398 })), -290, -210);
    for (let i = 0; i < 9; i++) { const x = -40 + i * 250; form(c, kasten(x, -300, 54, 900), '#5f6cbc', sh(x, 0, x + 40, 0, '#d4d4ee', 0.7), sh(x + 58, 0, x + 26, 0, '#28348a', 0.7)); }
  });
  layer(ctx, cam, 0.85, (c) => { // Halbrund: drei Reihen Pulte mit leeren Lehnen
    for (const [i, [y, rx, ry, h]] of [[520, 1180, 90, 74], [600, 1330, 120, 92], [700, 1500, 160, 118]].entries()) {
      for (let k = 0; k <= 12; k++) { const w = Math.PI * (k / 12); const [x, yy] = [960 - rx * 0.96 * Math.cos(w), y - ry * Math.sin(w) + 10]; form(c, rund(x - 30 - 5 * i, yy - 74 - 14 * i, 60 + 10 * i, 96 + 14 * i, 20), '#3a2f74', sh(960, 300, x, yy, '#b48ca4', 0.55)); }
      form(c, (q) => { q.ellipse(960, y, rx, ry, 0, Math.PI, 0); q.lineTo(960 + rx, y + h); q.ellipse(960, y + h, rx, ry, 0, 0, Math.PI, true); q.closePath(); }, ['#4a4290', '#544894', '#5e4e98'][i], sh(960, y - ry - 20, 960, y + h, '#d8a89c', 0.5), sh(-300, y, 400, y, '#1c2268', 0.8), sh(2300, y, 1520, y, '#1c2268', 0.8));
      strich(c, Array.from({ length: 41 }, (_, k) => [960 - rx * Math.cos((Math.PI * k) / 40), y - ry * Math.sin((Math.PI * k) / 40)]), '#e8c4b0', 7);
    }
  });
  layer(ctx, cam, 1, (c) => {
    if (rahmen > 0) { const [fx, fy, fw] = RAHMEN; const fh = fw * 9 / 16; const g = s2(rahmen); const [cx, cy] = [fx + fw / 2, fy + fh / 2]; form(c, rund(cx - fw / 2 * g - 12, cy - fh / 2 * g - 12, fw * g + 24, fh * g + 24, mix(240, 4, g)), P.g1); form(c, rund(cx - fw / 2 * g, cy - fh / 2 * g, fw * g, fh * g, mix(230, 1, g)), '#0b1030', sh(cx, cy + fh, cx, cy - fh * 0.2, '#3a4aa0', 0.6)); }
    // der Tisch des Zeugen, leerer Stuhl, Mikrofon, Lampe
    form(c, rund(850, 560, 220, 190, 40), '#2c2768', sh(1000, 540, 940, 700, '#c89aa0', 0.6));
    form(c, [[330, 716], [1590, 716], [1700, 850], [220, 850]], '#8a5a5c', sh(1080, 700, 1000, 850, '#ffe2b0', 0.85), sh(240, 780, 700, 780, '#33285c', 0.8)); form(c, [[220, 850], [1700, 850], [1680, 1400], [240, 1400]], '#4a3a72', sh(960, 850, 960, 1010, '#c08a88', 0.6), sh(220, 1000, 560, 1000, '#1c1a52', 0.7));
    strich(c, [[1330, 800], [1350, 610], [1250, 500], [1180, 520]], P.g4, 17); strich(c, [[1326, 800], [1346, 610], [1248, 496], [1178, 514]], P.g1, 6); form(c, oval(1332, 806, 70, 17), '#1b1f5c', sh(1270, 790, 1330, 810, '#c9b4c8', 0.7)); form(c, [[1204, 470], [1236, 524], [1106, 588], [1120, 520]], P.g3, sh(1100, 560, 1190, 500, P.g0, 0.9));
    if (licht > 0) { form(c, [[1112, 586], [1230, 530], [1290, 820], [660, 820]], null, sh(1150, 560, 960, 830, '#fff3c8', 0.6 * licht, 0.2)); halo(c, 1000, 770, 420, P.g1, 0.6 * licht, { flat: 0.3 }); }
    strich(c, spline([[740, 800], [736, 690], [780, 636], [838, 622]], 16), '#1b1f5c', 9); form(c, oval(742, 802, 52, 13), '#1b1f5c'); c.save(); c.translate(852, 618); c.rotate(-0.2); form(c, rund(-26, -15, 62, 30, 14), '#1b1f5c', sh(-10, -20, 14, 10, '#c9b4c8', 0.8)); c.restore();
    // das Blatt
    const u = hoch; const [x, y, w, h] = [0, 1, 2, 3].map((i) => mix(BLATT.tisch[i], BLATT.gross[i], u));
    if (u > 0.02) { c.save(); c.translate(x + w * 0.42, y + h * 0.46); c.scale(u, u); hand(c, 60, 210, 620, { side: 'right', pose: POSE.pinch, look: LOOK.slate, yaw: 150, roll: -34, t, elbow: [700, 1100] }); c.restore(); }
    const flach = mix(0.36, 1, u); // auf dem Tisch liegt es in der Schräge
    const ecke = (sx, sy) => [x + sx * w / 2 * (1 + (sy > 0 ? 0.12 : 0) * (1 - u)), y + sy * h / 2 * flach];
    form(c, [ecke(-1.05, -1.08), ecke(1.05, -1.08), ecke(1.05, 1.08), ecke(-1.05, 1.08)].map(([a, b]) => [a + 10 + 14 * u, b + 8 + 22 * u]), rgba('#1c1a52', 0.4));
    form(c, [ecke(-1.05, -1.08), ecke(1.05, -1.08), ecke(1.05, 1.08), ecke(-1.05, 1.08)], P.paper, sh(...ecke(1, -1), ...ecke(-0.4, 0.6), '#fffaf0', 0.7));
    c.save(); c.translate(x, y); c.scale(w / 1920, h * flach / 1080); c.drawImage(blattinhalt(), -960, -540, 1920, 1080); c.restore();
  });
}
/** Das bedruckte Feld des Blatts auf dem Schirm */
export const blattFeld = (cam) => feld(cam, 1, BLATT.gross);

// ════ 1.74 bis 1.80 · der Plan auf deinem Handrücken ════
export { planOrt, ZEICHEN, zeichenOrt };
export const FILMBILD = [1430, 640, 400]; // hierhin schließt sich der Clip: ein Bildchen am Rand, das wegfällt
const morgenplatte = () => nachtplatte('plan', [420, 760, 1150], [[0, '#161e5a'], [0.25, '#2f387e'], [0.5, '#575290'], [0.75, '#a57783'], [1, '#e6b080']]);
/** Himmel und Stadt hinter der Hand; stadt 0..1 = wie weit wir zurück sind */
export function himmelhinten(ctx, t, { stadt = 0, dx = 0 } = {}) {
  ctx.save(); ctx.translate(-0.3 * dx, 60 * (1 - stadt)); platteDrauf(ctx, morgenplatte()); ctx.restore();
  if (stadt <= 0) return;
  ctx.save(); ctx.translate(-dx, 1000 * (1 - stadt));
  form(ctx, [[-300, 850], [500, 822], [1300, 846], [2300, 816], [2300, 1500], [-300, 1500]], '#4a4a94', sh(420, 820, 620, 1000, '#e0a8a4', 0.7));
  kraftwerk(ctx, t, 830, 842, 0.6, { rauch: 1 });
  const w = wuerfel('B stadt', 411, 120);
  for (let r = 0; r < 2; r++) for (let i = 0; i < 24; i++) {
    const n = i + r * 24; const [x, b, h] = [-160 + i * 96 + 50 * w[n], 58 + 34 * w[(n + 30) % 120], 60 + (r ? 60 : 90) * w[(n + 60) % 120]]; const y = 900 + r * 80;
    form(ctx, kasten(x, y - h, b, h + 260), r ? '#2a2f7c' : '#3d3f8c', sh(x, y - h, x + b * 0.8, y + 20, r ? '#8a7cb8' : '#c49ab4', 0.65)); form(ctx, [[x - 7, y - h + 2], [x + b / 2, y - h - b * 0.4], [x + b + 7, y - h + 2]], r ? '#1c2060' : '#2a2c70', sh(x, y - h - 20, x + b * 0.6, y - h, '#e0a8a4', 0.5));
    if (w[(n + 90) % 120] > 0.35) form(ctx, kasten(x + b * 0.3, y - h + 14, 15, 18), P.g1);
  }
  ctx.restore();
}
/** Hand mit Plan an [x, y, größe, roll]; feder = Zeichen, an dem der Füller gerade schreibt (−1 = keiner), hoch 0..1 = Füller abgehoben */
export function planhand(ctx, t, [x, y, g, roll], { u = [1, 1, 1, 1], nass = [0, 0, 0, 0], feder = -1, weiter = 0, hoch = 0, laenge = 1250, ...rest } = {}) {
  const { spitzen } = handruecken(ctx, x, y, g, { t, u, nass, roll, l: 1, r: 0.4, ...rest });
  if (feder < 0 || hoch >= 1) return;
  const [a, b] = [spitzen[feder], spitzen[Math.min(3, feder + 1)]]; // weiter 0..1 = die Feder hebt ab und setzt am nächsten Zeichen auf
  fueller(ctx, mix(a[0], b[0], weiter), mix(a[1], b[1], weiter), laenge, { hoch: hoch + 0.07 * Math.sin(Math.PI * weiter) });
}
/** Vier Karten mit den Zeichen, zwei Zelte nebeneinander; steht 0..1. Vorschlag für das erste Bild der Station C, goldenes Licht bei x 1390, y 560 */
export const KARTEN = [[240, 640, 0.15], [512, 640, -0.15], [800, 640, 0.15], [1072, 640, -0.15]];
export const nahtBC = (vorher) => ({ // die Zeichen lösen sich von der Hand und werden Karten, das goldene Licht bei (1390, 560) bleibt stehen
  k: 'fn', lead: 0.55, dur: 1.4,
  fn(ctx, u, before, after, t, s) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    before(ctx);
    const g = s2(lin(0, 0.6, u));
    ctx.save(); ctx.globalAlpha *= s2(lin(0.05, 0.6, u)); flaeche(ctx, '#0b1030'); ctx.restore();
    ctx.save(); ctx.globalAlpha *= s2(lin(0.55, 1, u)); after(ctx); ctx.restore();
    const [hx, hy, hg, roll] = vorher(t, s);
    const weg = 1 - s2(lin(0.66, 1, u));
    for (const [i, name] of ZEICHEN.entries()) {
      const v = q4(lin(0.04 * i, 0.55 + 0.05 * i, u)); const [zx, zy, zg] = zeichenOrt(name, hx, hy, hg, roll);
      const [kx, ky, kw] = KARTEN[i];
      if (weg > 0) { ctx.save(); ctx.globalAlpha *= weg; plankarte(ctx, name, mix(zx, kx, v), mix(zy, ky, v) - 90 * Math.sin(Math.PI * v), mix(zg * 1.9, 360, v), { dreh: mix((roll * Math.PI) / 180, kw, v), schmal: 1 - s2(lin(0, 0.3, u)), dunkel: 0.12 * (i % 2) }); ctx.restore(); }
    }
    tropfen(ctx, 1390, 560, 46, { schein: 1 });
    void g;
  },
});
/** 1.79 → 1.80: die Hand bleibt, hinter ihr wird aus dem Morgenhimmel die Wand mit den zehn Hähnen */
export const hinterDerHand = (handA, handB, extra, { lead = 0.55, dur = 1.25 } = {}) => ({
  k: 'fn', lead, dur,
  fn(ctx, u, before, after, t) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    extra.hinten(ctx, t);
    const [a, b] = [handA(t), handB(t)]; const v = s2(u); const p = a.map((x, i) => mix(x, b[i], v));
    const r = mix(120, 2100, q4(lin(0, 0.95, u)));
    ctx.save(); ctx.beginPath(); ctx.ellipse(p[0] + 60, p[1], r, r * 0.86, 0, 0, TAU); ctx.clip(); extra.vorn(ctx, t); ctx.restore();
    ctx.save(); ctx.strokeStyle = rgba(P.g1, 0.8 * (1 - lin(0.6, 1, u))); ctx.lineWidth = 7; ctx.beginPath(); ctx.ellipse(p[0] + 60, p[1], r, r * 0.86, 0, 0, TAU); ctx.stroke(); ctx.restore();
    planhand(ctx, t, p);
  },
});
export { zehnHaehne };
/** Fächerflügel für drehwisch() */
export const fluegelbalken = (c, lang) => { form(c, [[0, -30], [lang * 0.3, -120], [lang, -150], [lang, 90], [lang * 0.3, 60], [0, 30]], '#7f95de', sh(0, -150, 0, 20, '#eef3ff', 0.85), sh(0, 100, 0, 10, '#3a4aa0', 0.7)); form(c, kreis(0, 0, 40), P.g2, sh(-30, -30, 14, 14, P.g0, 0.9)); };
/** drehwisch, dessen Balken nicht aufspringt, sondern aus der Mitte wächst und wieder darin verschwindet */
export const speichenwisch = ({ balken, lead, dur, ...rest }) => ({
  k: 'fn', lead, dur,
  fn(ctx, u, before, after, t, s) {
    const da = s2(lin(0, 0.14, u)) * (1 - s2(lin(0.88, 1, u)));
    drehwisch({ ...rest, lead, dur, balken: (c, lang) => { c.globalAlpha *= lin(0, 0.3, da); c.scale(mix(0.1, 1, da), 1); balken(c, lang); } }).fn(ctx, u, before, after, t, s);
  },
});
/** Ein Bild etwas dunkler: a 0..1 Nachtblau darüber, billiger als eine zweite Platte */
export const gedimmt = (draw, a) => (ctx, t, s) => { draw(ctx, t, s); flaeche(ctx, '#070b2e', a); };
/** 1.46 → 1.47: das liegende Handrad kommt auf uns zu und richtet sich auf. radA(t) = [x, y, rx, ry], radB(t) = [x, y, r], hinten(ctx, t) = das neue Bild ohne Rad */
export const radkippt = ({ radA, radB, hinten, dreh, lead = 0.35, dur = 1.05 }) => ({
  k: 'fn', lead, dur,
  fn(ctx, u, before, after, t) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const [a, b] = [radA(t), radB(t)]; const q = gleit(lin(0.3, 1, u)); // erst wenn das alte Bild weg ist, wandert das Rad
    ctx.save(); const z = 1 + 1.1 * s2(lin(0, 0.6, u)); ctx.translate(a[0], a[1]); ctx.scale(z, z); ctx.translate(-a[0], -a[1]); before(ctx); ctx.restore();
    ctx.save(); ctx.globalAlpha *= s2(lin(0.24, 0.42, u)); hinten(ctx, t); ctx.restore();
    const [x, y, rx, ry] = [mix(a[0], b[0], q), mix(a[1], b[1], q), mix(a[2] * z, b[2], q), mix(a[3] * z, b[2], s2(lin(0.28, 0.96, u)))];
    ctx.save(); ctx.globalAlpha *= lin(0, 0.14, u); ctx.translate(x, y); ctx.scale(rx / 330, ry / 330); grossrad(ctx, 0, 0, 330, { dreh: mix(dreh(t) - 1.2, dreh(t), q), t }); ctx.restore();
    if (u > 0.86) { ctx.save(); ctx.globalAlpha *= lin(0.86, 1, u); after(ctx); ctx.restore(); }
  },
});
/** Naht A → B: `out` für 1.38 (Station A). Das letzte Bild von A zeigt dieselbe dunkle Wasserfläche mit der Kante y 700 und CLAUDE gespiegelt bei (960, 800); am einfachsten mit see(ctx, t, {}) selbst gezeichnet */
export const nahtAB = auftauchen({ lead: 0.45, dur: 0.95 });
/** Naht B → C zum Probieren und als Vorschlag: die vier Karten, wie nahtBC sie ablegt, mit dem goldenen Licht bei (1390, 560) */
export function kartenhausbild(ctx, t) { flaeche(ctx, '#0b1030'); for (const [i, name] of ZEICHEN.entries()) plankarte(ctx, name, KARTEN[i][0], KARTEN[i][1], 360, { dreh: KARTEN[i][2], dunkel: 0.12 * (i % 2) }); tropfen(ctx, 1390, 560, 46, { schein: 1 }); }
