// Bauteile von Station C (Akt 2, 2.01 bis 2.51): der Plan fällt auseinander, dreimal Geld, drei Jahreszahlen, die Wette. Alles reine Funktionen von t.
//
//   kiArme(…)     eine der drei KIs mit eigenen Armen (Torwart, Achselzucken, verschränkt)      hammer, kreide   was sie in der Hand halten
//   Bilder in der Reihenfolge des Films, darunter jeweils die Übergänge, die nur hier vorkommen
import {
  art, blob, canvas, clamp, dress, flatLook, form, H, halo, handShape, layer, limb, lin, LOOK, memo, mix, mixHex, orb, osc, P, personF, personS, personT, plate, prng, q4, rgba, ring as nachhall, s2, scaled, sh, soft, spline, STRIDE, trace, type, W, widthOf, words, xo,
} from '../../../../bausatz/index.mjs';
import { aim, hand, mixPose, POSE } from '../../../../bausatz/hands.mjs';
import { hahn, ki, maschine, topf, topfRand, tropfen, zehnHaehne } from './zeichen.mjs';
import { feld, flaeche, imBild, kasten, kreis, MENGE, oval, rund, SKEPSIS, strich, stufe, wuerfel } from './s4b_teile.mjs';
import { gleit, mitMaske } from './s5b_teile.mjs';
import { plankarte, planzeichen, ZEICHEN } from './plan.mjs';
import { KARTEN } from './s1b_teile.mjs';
import { fliesenrand } from './wanne.mjs';
import { FEST, nahtCD, vorn } from './s3_teile.mjs';

export { halo, zehnHaehne, feld, flaeche, imBild, kasten, kreis, oval, rund, strich, stufe };
export const TAU = 2 * Math.PI;
/** 0..1 von a bis b, sanft an beiden Enden */
export const sanft = (t, a, b, e = s2) => e(lin(a, b, t));
/** Farbwelt der Station: Schiefer und Violett im Januar */
export const JANUAR = [[0, '#10133a'], [0.28, '#2a2b63'], [0.56, '#544f92'], [0.82, '#8d83bd'], [1, '#cbbfda']];
/** Große Wand, 2500 × 1500, liegt bei −290, −210. Licht bei [x, y], weit = Reichweite */
export const wand = (key, [lx, ly, weit], stops = JANUAR, { grund = 0.12, staerke = 0.8, extra = null, flach = 0.74 } = {}) => memo(`C wand ${key}`, () => plate(2500, 1500, (x, y) => clamp(grund + staerke * Math.exp(-((Math.hypot((x - 290 - lx) / weit, (y - 210 - ly) / (weit * flach)) * 1.05) ** 2)) + (extra ? extra(x - 290, y - 210) : 0)), stops, { grain: 0.26, seed: 500 + key.length * 7 }));
const drauf = (c, p) => c.drawImage(p, -290, -210);
/** Januarabend über dem fertigen Bild: um [x, y] bleibt alles, wie es ist, zum Rand hin wird es blau und dunkel. d = Rest am Rand, m = Rest in der Mitte, 1 = nichts tun */
export const abend = (ctx, [x, y, rx, ry], d, m = 1) => {
  ctx.save();
  ctx.globalCompositeOperation = 'multiply';
  const g = ctx.createRadialGradient(x, y, 0, x, y, rx);
  for (let i = 0; i <= 10; i++) { const u = s2(lin(0.28, 1, i / 10)); g.addColorStop(i / 10, `rgb(${[0.92, 0.9, 1.14].map((f) => Math.round(255 * mix(Math.min(1, m * mix(1, f, 1 - m)), Math.min(1, d * f), u))).join(',')})`); }
  ctx.fillStyle = g;
  ctx.translate(0, y); ctx.scale(1, ry / rx); ctx.translate(0, -y);
  const k = rx / ry; // weit über das Bild hinaus: in Übergängen liegt es oft verkleinert im Ausschnitt
  ctx.fillRect(-W, y - (y + H) * k, 3 * W, 3 * H * k);
  ctx.restore();
};
/** Nur was im Pfad liegt */
export const klipp = (ctx, pfad, draw) => { ctx.save(); ctx.beginPath(); if (Array.isArray(pfad)) trace(ctx, pfad); else pfad(ctx); ctx.clip(); draw(ctx); ctx.restore(); };
/** Schlagschatten am Boden: Fuß x, y, Länge dx, dy, Breite b. Zwei Beine und ein Rumpf, damit er zu einem Menschen gehört */
export const schatten = (c, x, y, h, dx, dy, farbe = '#0a0c30', a = 0.5) => {
  const b = h * 0.12;
  form(c, (q) => { q.moveTo(x - b * 0.9, y); q.lineTo(x + b * 0.9, y); q.lineTo(x + dx * 0.72 + b * 1.5, y + dy * 0.72); q.lineTo(x + dx * 0.76 + b * 0.8, y + dy * 0.76); q.ellipse(x + dx * 0.88, y + dy * 0.88, Math.max(4, b * 1.5), Math.max(3, Math.abs(dy) * 0.14 + 5), 0, 0, TAU); q.lineTo(x + dx * 0.72 - b * 1.5, y + dy * 0.72); q.closePath(); }, rgba(farbe, a));
};

// ════ die drei KIs mit eigenen Armen ════
/** Mantel und Handschuhe wie in bausatz/ai-figures.mjs */
const KILOOK = {
  claude: dress(['#c4623f', '#ffd9b0', '#6e2f2c'], ['#f0dcc0', '#fff8e6', '#b08a78'], {}),
  astra: dress(['#d9deea', '#ffffff', '#7f88b4'], ['#2a2f4c', '#aebbe8', '#12152c'], {}),
  gemini: dress(['#3f74e0', '#cfe2ff', '#1d2f86'], ['#dbe6ff', '#ffffff', '#8a9ad8'], {}),
};
/** Haltungen: [Ellbogen, Hand, Drehung der Hand] der rechten Seite in Einheiten des Körpers, links gespiegelt */
export const ARM = {
  haengt: [[138, -606], [134, -452], Math.PI / 2],
  weit: [[232, -730], [392, -790], -0.35],
  zuckt: [[196, -640], [312, -716], -0.5],
  huefte: [[232, -640], [112, -520], 2.6],
  hoch: [[262, -800], [330, -1000], -1.4],
  jubelt: [[250, -790], [372, -930], -1.05],
  zeigt: [[214, -716], [386, -716], 0],
  kratzt: [[268, -830], [236, -1000], -2.0],
  schiebt: [[150, -660], [300, -690], 0],
  verschraenkt: [[172, -610], [-52, -640], 3.0],
};
export const armMix = (a, b, u) => [[mix(a[0][0], b[0][0], u), mix(a[0][1], b[0][1], u)], [mix(a[1][0], b[1][0], u), mix(a[1][1], b[1][1], u)], mix(a[2], b[2], u)];
/** Wie ki(), aber mit zwei eigenen Armen: links, rechts = ARM.… oder armMix(…). halt(c, seite) zeichnet etwas in die Hand, Ursprung dort */
export function kiArme(ctx, wer, x, y, h, { links = ARM.haengt, rechts = ARM.haengt, t = 0, l = 1, r = 0.6, haltL = null, haltR = null, sit = 0, ...rest } = {}) {
  ki(ctx, wer, x, y, h, { t, l, r, sit, ...rest, arms: 'none' });
  const look = KILOOK[wer];
  const [mantel, licht, tief] = look.coat;
  scaled(ctx, x, y, h / 1320, (c) => {
    c.translate(0, sit * 214 - 1.6 * Math.sin(t * 1.85));
    for (const [seite, arm, halt] of [[-1, links, haltL], [1, rechts, haltR]]) {
      const [el, ha, w] = arm;
      const p = [[98, -752], el, ha].map(([px, py]) => [seite * px, py]);
      const dreh = seite > 0 ? w : Math.PI - w;
      if (halt) { c.save(); c.translate(p[2][0], p[2][1]); halt(c, seite); c.restore(); }
      const [dx, dy] = [p[2][0] - p[1][0], p[2][1] - p[1][1]];
      const n = Math.hypot(dx, dy) || 1;
      handShape(c, look, p[2][0] + (dx / n) * 20, p[2][1] + (dy / n) * 20, dreh, seite);
      const umriss = limb(p, [46, 43, 30]);
      const hell = seite < 0 ? l : r;
      form(c, umriss, mantel, sh(0, p[1][1] + 70, 0, p[1][1] - 30, tief, 0.7), sh(p[1][0], p[1][1] - 90, p[1][0], p[1][1] - 8, licht, 0.35 + 0.5 * hell), sh(seite * 60, -640, seite * 130, -660, tief, 0.5));
    }
  });
}
/** Kleiner Hammer mit einem Kopf aus Licht, für thing (Ursprung in der Hand) */
export const hammer = (schlag = 0) => (c) => {
  c.save();
  c.rotate(mix(-0.5, 0.75, schlag));
  form(c, [[-9, 40], [9, 40], [8, -150], [-8, -150]], '#5a4a86', sh(-10, 0, 4, 0, '#d8c8f0', 0.8));
  halo(c, 0, -165, 170, P.c1, 0.75);
  form(c, rund(-62, -198, 124, 62, 14), P.c1, sh(-62, -198, 10, -160, P.c0, 0.95), sh(62, -130, 10, -160, P.c3, 0.7));
  c.restore();
};
/** Ein Stück Kreide in der Hand */
export const kreide = (c) => { c.save(); c.rotate(-0.5); form(c, rund(-9, -70, 19, 84, 6), '#f7f2e4', sh(12, 0, -2, 0, '#b9b2cc', 0.7)); c.restore(); };

// ════ 2.01, 2.02 · das Kartenhaus aus den vier Zeichen ════
const kartenboden = () => memo('C kartenboden', () => plate(2700, 700, (x, y) => clamp(0.1 + 0.85 * Math.exp(-((Math.hypot((x - 1780) / 900, (y - 60) / 330)) ** 1.6))), [[0, '#0d1236'], [0.35, '#2b2a60'], [0.65, '#7a5668'], [0.9, '#d79a56'], [1, '#f2c070']], { grain: 0.34, seed: 511 }));
/** wackel(i) = zusätzliche Neigung der Karte i · dach = wo die Querkarte liegt: 0 fehlt, 1 liegt oben · rutscht 0..1 = sie gleitet ab und fällt hinter das Haus · leute(c, ebene) zeichnet die KIs, ebene 'hinten' | 'vorn' · glut = Licht des Tropfens */
export function kartenhaus(ctx, t, cam, { wackel = () => 0, dach = 0, rutscht = 0, leute = null, glut = 1, nachglanz = 0 } = {}) {
  layer(ctx, cam, 0.5, (c) => drauf(c, wand('karten', [1390, 540, 900], [[0, '#0b1030'], [0.3, '#1d2154'], [0.55, '#4a3c72'], [0.8, '#a8724e'], [1, '#f0bb66']], { grund: 0.1, staerke: 0.85 })));
  layer(ctx, cam, 1, (c) => {
    c.drawImage(kartenboden(), -390, 804);
    halo(c, 1390, 560, 620 + 20 * osc(t, 1, 2), P.amber, 0.5 * glut);
    for (const [i, [x]] of KARTEN.entries()) form(c, [[x - 120, 822], [x + 120, 822], [x - 190 - i * 14, 906], [x - 480 - i * 14, 900]], rgba('#0a0c30', 0.42));
    leute?.(c, 'hinten');
    if (dach > 0) { // die Querkarte
      const y = mix(-160, 452, dach) + 620 * rutscht ** 2;
      c.save();
      if (rutscht > 0) { c.beginPath(); c.rect(-400, -600, 2800, 1408); c.clip(); }
      c.translate(656 + 26 * Math.sin(rutscht * 5), y);
      c.rotate(-0.02 + 0.9 * rutscht);
      form(c, rund(-330, -11, 660, 24, 6), '#e6dcc2', sh(330, 0, -40, 0, '#fff4d6', 0.9), sh(0, 14, 0, -4, '#8d7f9c', 0.6));
      c.restore();
    }
    for (const [i, name] of ZEICHEN.entries()) {
      const [x, y, w] = KARTEN[i];
      const d = w + wackel(i);
      c.save(); // sie kippt um ihren Fuß
      c.translate(x, y + 180);
      c.rotate(d - w);
      c.translate(-x, -y - 180);
      plankarte(c, name, x, y, 360, { dreh: w, dunkel: 0.12 * (i % 2) });
      c.restore();
    }
    leute?.(c, 'vorn');
    tropfen(c, 1390, 560, 46, { schein: glut });
    if (nachglanz > 0) tropfen(c, 1390, 560, 46, { schein: 1, a: nachglanz }); // die Naht von Station B zeichnet den Tropfen doppelt, hier klingt das aus statt zu springen
  });
}

// ════ 2.03 · sie klopfen an den goldenen Topf ════
export const TOPFWAND = { x: 1330, y: 790, b: 2300, klopf: [866, 520] };
/** klopf = Sekunden seit dem ersten Klopfen (−1 vorher) · leute(c) */
export function topfwand(ctx, t, cam, { klopf = -1, leute = null, share = 1 } = {}) {
  const T0 = TOPFWAND;
  layer(ctx, cam, 0.4, (c) => drauf(c, wand('topfwand', [60, 300, 900], JANUAR, { grund: 0.18, staerke: 0.55 })));
  layer(ctx, cam, 1, (c) => {
    form(c, kasten(-400, 700, 2800, 700), '#2b2a5e', sh(500, 740, 500, 1060, '#7f6f9c', 0.7), sh(-200, 0, 500, 0, '#14163c', 0.6));
    const zittert = klopf > 0 ? 5 * Math.exp(-klopf * 2.4) * Math.sin(klopf * 46) : 0;
    form(c, oval(T0.x + 60, 796, 1210, 84), rgba('#0c0e34', 0.6));
    topf(c, T0.x + zittert, T0.y, T0.b, { t, fuell: 0.02, kipp: 0.3, licht: -1, glanz: 0, rand: (q, m) => topfRand(q, m, '$1 TRILLION', { size: 116, tief: 262, share }) });
    if (klopf > 0) { // der Schall läuft durch das Blech, dahinter ist es hohl
      const [kx, ky] = T0.klopf;
      const r = 500 * xo(lin(0, 1.3, klopf));
      const da = lin(0, 0.12, klopf);
      klipp(c, (q) => { q.rect(-400, -600, 3000, 1500); }, (q) => {
        klipp(q, kreis(kx, ky, r), (z) => klipp(z, [[250, -500], [2400, -500], [2300, 520], [2140, 726], [2000, 740], [560, 740], [460, 700], [330, 520]], (v) => {
          v.globalAlpha *= da;
          form(v, kasten(200, -500, 2300, 1500), '#3b2230', sh(200, 0, 1100, 0, '#6d3f2c', 0.75), sh(0, -100, 0, 560, '#1c1230', 0.6));
          const o = Array.from({ length: 24 }, (_, i) => [200 + i * 100, 640 + 6 * Math.sin(i * 0.9 + t * 3)]);
          form(v, [...o, [2500, 1000], [200, 1000]], P.g3, sh(0, 634, 0, 690, P.g1, 0.95), sh(0, 760, 0, 680, P.g4, 0.8));
        }));
        klipp(q, [[250, -500], [2400, -500], [2300, 520], [2140, 726], [2000, 740], [560, 740], [460, 700], [330, 520]], (q) => { for (let i = 0; i < 4; i++) { const v = lin(0, 1.5, klopf - i * 0.2); if (v > 0 && v < 1) { q.strokeStyle = rgba('#fff3c8', 0.85 * (1 - v)); q.lineWidth = 11 * (1 - 0.6 * v); q.beginPath(); q.ellipse(kx, ky, 40 + 470 * xo(v), 40 + 470 * xo(v), 0, 0, TAU); q.stroke(); } } });
      });
    }
    leute?.(c);
  });
}

// ════ 2.04 · der Topf aus der Ferne: höher als Berge und Türme ════
export const RIESE = { x: 1100, y: 822, b: 1000 };
const riesenhimmel = () => wand('riese', [1100, 230, 1000], [[0, '#23265c'], [0.25, '#4a468a'], [0.5, '#8f7fb2'], [0.78, '#d9a99c'], [1, '#fbd9a2']], { grund: 0.2, extra: (x, y) => 0.42 * Math.exp(-(((y - 640) / 240) ** 2)) });
const bergkamm = (seed, basis, hoch, n) => memo(`C kamm ${seed}`, () => { const w = prng(seed); return Array.from({ length: n + 1 }, (_, i) => [-400 + (2800 * i) / n, basis - hoch * (i % 2 ? 0.45 + 0.55 * w() : 0.12 * w())]); });
const turm = (c, x, y, b, h, i) => {
  form(c, kasten(x, y - h, b, h), '#3a3a7c', sh(x + b + 6, 0, x + b * 0.2, 0, '#b79ab4', 0.75), sh(x, y, x, y - h * 0.7, '#191b4a', 0.6));
  const w = wuerfel('C fenster', 61, 200);
  for (let r = 0; r < Math.floor(h / 22) - 1; r++) for (let s = 0; s < Math.floor(b / 17); s++) if (w[(i * 31 + r * 7 + s * 3) % 200] > 0.45) form(c, kasten(x + 7 + s * 16, y - h + 12 + r * 21, 8, 11), rgba(P.g1, 0.8));
};
/** Dinge, die hineinpassen, Ursprung unten in der Mitte, um 300 breit */
const DINGE = {
  schiff: (c) => {
    form(c, [[-210, -70], [210, -70], [170, 0], [-170, 0]], '#2c3a80', sh(-210, 0, 60, 0, '#9fb0ea', 0.7));
    [[-150, -110, 290, 40], [-120, -148, 230, 38], [-86, -184, 160, 36]].forEach(([x, y, w, h]) => { form(c, kasten(x, y, w, h), '#e8e4ee', sh(x + w, 0, x + w * 0.3, 0, '#9a90c0', 0.7)); for (let i = 0; i < w / 26 - 1; i++) form(c, kreis(x + 18 + i * 26, y + 20, 6), '#3a4a90'); });
    form(c, [[-20, -236], [30, -236], [36, -184], [-26, -184]], P.g3, sh(-26, 0, 20, 0, P.g1, 0.8));
  },
  hochhaus: (c) => { form(c, [[-56, 0], [56, 0], [50, -330], [-50, -330]], '#5360ae', sh(-60, 0, 30, 0, '#d6dcff', 0.8), sh(60, 0, 10, 0, '#272c6c', 0.7)); form(c, [[-7, -330], [7, -330], [2, -430], [-2, -430]], '#c9d0f4'); for (let r = 0; r < 14; r++) form(c, kasten(-38, -312 + r * 22, 76, 9), rgba(r % 3 ? '#fff0c0' : '#2a3274', 0.75)); },
  schloss: (c) => { form(c, kasten(-150, -130, 300, 130), '#cbb8d2', sh(-150, 0, 100, 0, '#fff4ea', 0.8), sh(150, 0, 30, 0, '#7d6aa0', 0.7)); for (const [x, h] of [[-170, 210], [-40, 270], [90, 220], [146, 180]]) { form(c, kasten(x, -h, 54, h), '#bda8cc', sh(x, 0, x + 40, 0, '#fff4ea', 0.8)); form(c, [[x - 10, -h], [x + 64, -h], [x + 27, -h - 80]], '#4a4a96', sh(x, 0, x + 50, 0, '#98a0e0', 0.7)); } form(c, (q) => { q.moveTo(-34, 0); q.lineTo(-34, -60); q.arc(0, -60, 34, Math.PI, 0); q.lineTo(34, 0); q.closePath(); }, '#3b3270'); },
  zug: (c) => { for (let i = 0; i < 3; i++) { form(c, rund(-230 + i * 156, -84, 150, 74, i === 2 ? 26 : 8), '#e9e2ee', sh(0, 0, 0, -60, '#8f86bc', 0.75)); for (let k = 0; k < 4; k++) form(c, kasten(-216 + i * 156 + k * 32, -66, 22, 24), '#34408c'); } },
};
/** fall(i) 0..1 = Ding i sinkt über den Rand in den Topf · leute(c) */
export function riesentopf(ctx, t, cam, { fall = () => 0, leute = null } = {}) {
  layer(ctx, cam, 0.15, (c) => { drauf(c, riesenhimmel()); for (let i = 0; i < 3; i++) { const x = -200 + ((i * 760 + t * 9) % 2500); form(c, oval(x, 150 + 96 * i, 230, 17), rgba('#e7d3e4', 0.3)); form(c, oval(x + 110, 138 + 96 * i, 150, 15), rgba('#e7d3e4', 0.26)); } });
  layer(ctx, cam, 0.4, (c) => { const p = bergkamm(71, 800, 430, 11); form(c, [...p, [2400, 1300], [-400, 1300]], '#4a4a8e', sh(0, 380, 0, 640, '#8c82bc', 0.6)); p.forEach(([x, y], i) => { if (i % 2) form(c, [[x, y], [x + 46, y + 62], [x + 12, y + 48], [x - 14, y + 70], [x - 44, y + 58]], '#f0e6ee'); }); });
  layer(ctx, cam, 0.62, (c) => { const p = bergkamm(83, 850, 200, 17); form(c, [...p, [2400, 1300], [-400, 1300]], '#2c2e6c', sh(0, 640, 0, 880, '#6a62a2', 0.6)); });
  layer(ctx, cam, 0.84, (c) => [[30, 70, 250], [112, 54, 330], [176, 82, 210], [268, 60, 290], [338, 74, 180], [1740, 70, 300], [1820, 88, 220], [1918, 60, 350]].forEach(([x, b, h], i) => turm(c, x, 850, b, h, i)));
  layer(ctx, cam, 1, (c) => {
    form(c, kasten(-500, 826, 3000, 700), '#24255a', sh(1100, 826, 1100, 1080, '#6a5f98', 0.75));
    form(c, oval(RIESE.x + 150, 834, 820, 42), rgba('#0d0f36', 0.6));
    const { x, y, b } = RIESE;
    const ry = (24 + 90 * 0.42) * b / 1000;
    const rand = y - 0.52 * b;
    topf(c, x, y, b, { t, fuell: 0.1, kipp: 0.42, licht: 1, glanz: 0.7 });
    const vorOeffnung = (q) => { q.moveTo(-600, -900); q.lineTo(2600, -900); q.lineTo(2600, rand); q.lineTo(x + 0.47 * b, rand); q.ellipse(x, rand, 0.47 * b, ry - 12, 0, 0, Math.PI); q.lineTo(-600, rand); q.closePath(); };
    klipp(c, vorOeffnung, (q) => {
      Object.values(DINGE).forEach((ding, i) => {
        const u = fall(i);
        if (u <= 0 || u >= 1) return;
        const [zx, zs] = [[-250, 1.0], [150, 0.95], [-50, 0.9], [270, 0.9]][i];
        const yy = mix(-60, rand + 400, u ** 1.5 * 0.7 + u * 0.3);
        scaled(q, x + zx + 26 * Math.sin(u * 3 + i), yy, zs * 0.8, (z) => ding(z), 0.16 * Math.sin(u * 4 + i * 2));
      });
    });
    leute?.(c);
  });
}

// ════ 2.05, 2.06 · die Rinne des Plans: ein Topf füllt nur ein Drittel ════
export const RINNE = { x0: 170, x1: 1750, y0: 566, y1: 800, topfX: [300, 900, 1480], bord: 470, b: 400 };
/** kipp 0..1 = der erste Topf wird umgekippt · fuell 0..1 = wie weit das Gold in die Rinne gelaufen ist (1 = ein Drittel) · fehlt = [0..1, 0..1] die gestrichelten Töpfe · schrift(c) auf der Wand · leute(c, 'hinten' | 'vorn') */
export function planrinne(ctx, t, cam, { kipp = 0, fuell = 0, fehlt = [0, 0], schrift = null, leute = null } = {}) {
  const R = RINNE;
  layer(ctx, cam, 0.5, (c) => drauf(c, wand('rinne', [620, 250, 1100], JANUAR, { grund: 0.2, staerke: 0.62 })));
  layer(ctx, cam, 0.9, (c) => schrift?.(c));
  layer(ctx, cam, 1, (c) => {
    // Bord, auf dem die Töpfe stehen
    form(c, kasten(-400, R.bord, 2800, 34), '#6d64a4', sh(500, R.bord - 6, 500, R.bord + 30, '#d9cde6', 0.8));
    form(c, kasten(-400, R.bord + 34, 2800, 46), rgba('#14163f', 0.42));
    [1, 2].forEach((i) => { if (fehlt[i - 1] > 0) { c.save(); c.beginPath(); c.rect(R.topfX[i] - 280, R.bord - 270 + 280 * (1 - fehlt[i - 1]), 560, 280); c.clip(); form(c, oval(R.topfX[i], R.bord - 6, 190, 13), rgba('#14163f', 0.3)); topf(c, R.topfX[i], R.bord, R.b, { umriss: true, t, kipp: 0.42, strich: P.g1 }); c.restore(); } });
    leute?.(c, 'hinten');
    // die Rinne: vorn Glas, vier Zeichen darin
    const [w, h] = [R.x1 - R.x0, R.y1 - R.y0];
    form(c, kasten(-400, R.y1 + 30, 2800, 600), '#24255a', sh(700, R.y1 + 20, 700, 1060, '#6d6399', 0.7));
    form(c, [[R.x0 + 60, R.y1 + 34], [R.x1 + 130, R.y1 + 34], [R.x1 + 210, R.y1 + 84], [R.x0 + 130, R.y1 + 84]], rgba('#0d0f36', 0.55));
    form(c, rund(R.x0 - 24, R.y0 - 14, w + 48, h + 52, 26), '#4e4a8c', sh(0, R.y0 - 20, 0, R.y0 + 60, '#b7abd6', 0.8), sh(0, R.y1 + 50, 0, R.y1 - 40, '#1c1e52', 0.7));
    klipp(c, rund(R.x0, R.y0 + 10, w, h, 16), (q) => {
      form(q, kasten(R.x0, R.y0, w, h + 20), '#1a1c4e', sh(0, R.y0, 0, R.y1, '#2f3174', 0.7));
      const quelle = 640; // hier fällt der Strahl hinein, von hier läuft das Gold nach beiden Seiten
      const bis = mix(quelle, R.x0 + w / 3, s2(fuell)) - 40 * (1 - lin(0, 0.2, fuell));
      const links = mix(quelle, R.x0 - 60, s2(lin(0, 0.72, fuell)));
      const hoehe = R.y0 + mix(h - 40, 46, s2(lin(0, 0.8, fuell)));
      if (fuell > 0.004) {
        const front = Array.from({ length: 13 }, (_, i) => { const v = i / 12; return [bis + 34 * lin(0, 0.25, fuell) * Math.sin(v * 2.6) * (1 - 0.5 * fuell) - 26 + 5 * Math.sin(t * 2 + v * 6), mix(hoehe, R.y1 + 16, v)]; });
        const hinten = Array.from({ length: 13 }, (_, i) => { const v = 1 - i / 12; return [links - 34 * lin(0, 0.25, fuell) * Math.sin(v * 2.6) + 26 - 70 * lin(0, 0.04, fuell), mix(hoehe, R.y1 + 16, v)]; });
        form(q, [...front, ...hinten], P.g3, sh(0, hoehe - 6, 0, hoehe + 84, P.g1, 0.9), sh(0, R.y1 + 20, 0, R.y1 - 70, P.g4, 0.7), sh(bis + 10, 0, bis - 70, 0, P.g1, 0.8));
        halo(q, mix(R.x0, bis, 0.5), R.y0 + 120, 330, P.amber, 0.35 * fuell);
      }
      ZEICHEN.forEach((name, i) => { const x = R.x0 + (w / 4) * (i + 0.5); const nass = s2(lin(-60, 60, bis - x)) * s2(lin(0, 0.7, fuell)); planzeichen(q, name, x, R.y0 + h / 2 + 12, 138, { farbe: mixHex('#a9a2dc', '#4a2a16', Math.round(nass * 8) / 8), breit: 7.5 }); });
      for (const i of [1, 2]) for (const [a, b] of [[R.y0, R.y0 + 44], [R.y1 - 24, R.y1 + 20]]) strich(q, [[R.x0 + (w / 3) * i, a], [R.x0 + (w / 3) * i, b]], rgba('#f0e8f8', 0.85), 8);
    });
    form(c, rund(R.x0 + 24, R.y0 + 22, w - 48, 9, 4), rgba('#ffffff', 0.28));
    // der erste Topf kippt um seine rechte untere Kante
    const kx = R.topfX[0] + 0.43 * R.b;
    const a = 0.98 * kipp;
    c.save();
    c.translate(kx, R.bord);
    c.rotate(a);
    c.translate(-kx, -R.bord);
    topf(c, R.topfX[0], R.bord, R.b, { t, fuell: 1 - 0.98 * fuell, kipp: 0.42, licht: -1, glanz: 0.6 * (1 - fuell) });
    c.restore();
    if (kipp > 0.35 && kipp <= 1) {
      const giesst = clamp((1 - lin(0.93, 1, fuell)) * lin(0.35, 0.6, kipp));
      if (giesst > 0.01) { const [gx, gy] = [kx + 190 * Math.sin(a) * 1.18, R.bord - 214 * Math.cos(a) + 34]; const lang = mix(R.y1 + 10, R.y0 + 60, s2(lin(0.1, 0.8, fuell))) - gy; form(c, [[gx - 30 * giesst, gy - 26], [gx + 30 * giesst, gy - 14], [gx + 20 * giesst + 4 * Math.sin(t * 9), gy + lang], [gx - 20 * giesst + 4 * Math.sin(t * 8), gy + lang]], P.g2, sh(gx - 26, 0, gx + 8, 0, P.g0, 0.9), sh(gx + 28, 0, gx + 2, 0, P.g4, 0.6)); }
    }
    leute?.(c, 'vorn');
  });
}

// ════ Übergänge, Teil 1 ════
/** Zähes Gold läuft von oben über das Bild, unter seinem Saum liegt das neue */
export const goldsaum = ({ lead = 0.5, dur = 1.15 } = {}) => ({
  k: 'fn', lead, dur,
  fn(ctx, u, before, after, t) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    before(ctx);
    const w = wuerfel('C goldsaum', 91, 20);
    const y = mix(-260, H + 60, 0.35 * u + 0.65 * s2(u));
    const rand = spline(Array.from({ length: 11 }, (_, i) => [-160 + i * 224, y + 200 * w[i] + 6 * Math.sin(t * 3 + i)]), 60);
    const dick = 150 * Math.sin(Math.PI * clamp(u * 1.05)) ** 0.6;
    klipp(ctx, [[-60, -500], [W + 60, -500], ...rand.toReversed()], (c) => after(c));
    form(ctx, [...rand.map(([x, v]) => [x, v - dick - 20]), ...rand.toReversed()], P.g3, sh(0, y - dick, 0, y + 60, P.g1, 0.9), sh(0, y + 240, 0, y + 90, P.g4, 0.8));
    strich(ctx, rand.map(([x, v]) => [x, v - 8]), rgba(P.g0, 0.8), 8);
  },
});
/** Eins der Dinge aus dem Topf fällt riesig dicht vor der Linse vorbei, über ihm steht das neue Bild */
export const dingfall = ({ lead = 0.45, dur = 1.0 } = {}) => ({
  k: 'fn', lead, dur,
  fn(ctx, u, before, after) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const y = mix(-20, H + 1560, 0.55 * u + 0.45 * s2(u));
    before(ctx);
    klipp(ctx, kasten(-60, -900, W + 120, y - 200 + 900), (c) => after(c));
    ctx.save();
    ctx.translate(960, y);
    ctx.rotate(0.05 * Math.sin(u * 3));
    ctx.drawImage(art('C grosses schiff', 2800, 1640, (c) => scaled(c, 1400, 1560, 6.3, (z) => DINGE.schiff(z)), 0.8), -1400, -1560, 2800, 1640);
    ctx.restore();
  },
});

// ════ Menschen mit eigenen Armen ════
/** personF mit zwei eigenen Armen wie kiArme. zwischen(c) = vor dem Rumpf, hinter den Armen, in Einheiten des Körpers */
export function mensch(ctx, look, x, y, h, { links = ARM.haengt, rechts = ARM.haengt, t = 0, l = 1, r = 0.6, haltL = null, haltR = null, sit = 0, zwischen = null, vor = null, ...rest } = {}) {
  personF(ctx, x, y, h, { t, l, r, sit, look, ...rest, arms: 'none' });
  const [mantel, licht, tief] = look.coat;
  scaled(ctx, x, y, h / 1000, (c) => {
    c.translate(0, sit * 210 - 1.6 * Math.sin(t * 1.85));
    zwischen?.(c);
    for (const [seite, [el, ha, w], halt] of [[-1, links, haltL], [1, rechts, haltR]]) {
      const p = [[98, -752], el, ha].map(([px, py]) => [seite * px, py]);
      const [dx, dy] = [p[2][0] - p[1][0], p[2][1] - p[1][1]];
      const n = Math.hypot(dx, dy) || 1;
      if (halt) { c.save(); c.translate(p[2][0] + (dx / n) * 40, p[2][1] + (dy / n) * 40); halt(c, seite); c.restore(); }
      handShape(c, look, p[2][0] + (dx / n) * 20, p[2][1] + (dy / n) * 20, seite > 0 ? w : Math.PI - w, seite);
      form(c, limb(p, [46, 43, 30]), mantel, ...(look.flat ? [] : [sh(0, p[1][1] + 70, 0, p[1][1] - 30, tief, 0.7), sh(p[0][0] + seite * 74, p[0][1] - 40, p[0][0] - seite * 6, p[0][1] + 66, licht, 0.2 + 0.4 * (seite < 0 ? l : r))]));
    }
    vor?.(c);
  });
}
const vieleck = (pt, p) => p.map((q) => pt(...q));
/** Einfache Lochkamera: Auge in Höhe h bei x, Horizont yh, Brennweite f. pt(x, y, z), k(z) */
const auge = ({ x = 0, h = 2, yh = 540, f = 1000 }) => ({ pt: (px, py, z) => [960 + ((px - x) * f) / z, yh + ((h - py) * f) / z], k: (z) => f / z });

// ════ 2.07 · die Vorstadt im Schnee, unter jedem Haus brennt ein Kellerlicht ════
const VORSTADT = auge({ h: 34, yh: -280, f: 1150 });
const REIHE = (i) => 34 + i * 15 + i * i * 3.6;
const HAUSRAUM = [];
for (let i = 0; i < 9; i++) { const z = REIHE(i); const n = Math.ceil((1330 / VORSTADT.k(z)) / 15.5); for (let j = -n; j <= n; j++) HAUSRAUM.push([j * 15.5 + (i % 2 ? 7.7 : 0), z, i, j]); }
export const DEINFENSTER = (() => { const [x, y] = VORSTADT.pt(-2.7, 0.75, 34); const k = VORSTADT.k(34); return [x, y, 2.9 * k, 1.1 * k]; })();
const vorstadt = () => art('C vorstadt', 2600, 1500, (c) => {
  c.translate(300, 200);
  const S = VORSTADT;
  const w = wuerfel('C vorstadt', 207, 600);
  c.drawImage(memo('C schneeboden', () => plate(2600, 1500, (x, y) => clamp(0.3 + 0.36 * lin(0, 1300, y) + 0.05 * Math.sin(x * 0.006 + y * 0.01)), [[0, '#2b2f74'], [0.35, '#5a5fae'], [0.7, '#8f94d2'], [1, '#c4c8ec']], { grain: 0.24, seed: 207 })), -300, -200);
  for (let i = 8; i >= 0; i--) {
    const z = REIHE(i);
    const zs = z - 6.2; // die Straße vor der Reihe
    form(c, vieleck(S.pt, [[-300, 0, zs], [300, 0, zs], [300, 0, zs - 3.4], [-300, 0, zs - 3.4]]), '#4c4f9a', sh(0, S.pt(0, 0, zs)[1], 0, S.pt(0, 0, zs - 3.4)[1], '#36397f', 0.6));
    for (const [x, , reihe, j] of HAUSRAUM.filter((h) => h[2] === i)) {
      const [b, d, hoch, first] = [5.0, 8, 4.6, 8.2];
      const seite = x > 0 ? -1 : 1;
      const [mitte, boden] = S.pt(x, 0, z);
      const k = S.k(z);
      if (mitte < -420 || mitte > 2340) continue;
      form(c, vieleck(S.pt, [[x - b - 1.4, 0, z - 0.2], [x + b + 0.2, 0, z - 0.2], [x + b - 3, 0, z - 3], [x - b - 5, 0, z - 3]]), rgba('#2c2f78', 0.5)); // Schlagschatten
      form(c, vieleck(S.pt, [[x + seite * b, 0, z], [x + seite * b, hoch, z], [x + seite * b, first, z + d / 2], [x + seite * b, hoch, z + d], [x + seite * b, 0, z + d]]), '#23265f');
      form(c, vieleck(S.pt, [[x - b, 0, z], [x + b, 0, z], [x + b, hoch, z], [x - b, hoch, z]]), ['#4a4a92', '#3f4a8c', '#54488c'][(reihe + j + 30) % 3], sh(0, boden - 4.6 * k, 0, boden, '#2a2c68', 0.65), sh(mitte - 5 * k, 0, mitte + 5 * k, 0, '#8d86c6', 0.35));
      form(c, vieleck(S.pt, [[x - b - 0.6, hoch - 0.4, z - 0.7], [x + b + 0.6, hoch - 0.4, z - 0.7], [x + b + 0.6, first, z + d / 2], [x - b - 0.6, first, z + d / 2]]), '#b9bfe8', sh(mitte - 6 * k, 0, mitte + 4 * k, 0, '#f1f3ff', 0.8), sh(0, boden - 3 * k, 0, boden - 7 * k, '#8a8fd0', 0.5));
      for (const fx of [-3.4, 0.6]) form(c, vieleck(S.pt, [[x + fx, 2.3, z - 0.05], [x + fx + 2, 2.3, z - 0.05], [x + fx + 2, 3.7, z - 0.05], [x + fx, 3.7, z - 0.05]]), '#20235c'); // oben schläft das Haus
      form(c, vieleck(S.pt, [[x + 3.1, 0, z - 0.05], [x + 4.4, 0, z - 0.05], [x + 4.4, 2.6, z - 0.05], [x + 3.1, 2.6, z - 0.05]]), '#2a2a66');
      if (w[(reihe * 37 + j + 200) % 600] > 0.45) { const [bx, by] = S.pt(x + 7.7, 0, z + 1); form(c, [[bx - 1.8 * k, by], [bx + 1.8 * k, by], [bx, by - 6.2 * k]], '#3a4a8e', sh(bx - 2 * k, 0, bx + k, 0, '#dfe4ff', 0.75)); }
    }
  }
}, 1.7);
/** Wie viel vom Kellerfenster eines Hauses frei liegt: die Dächer und Wände der Reihen davor decken es zu */
const freieFenster = () => memo('C freie fenster', () => HAUSRAUM.map(([x, z, reihe]) => {
  const S = VORSTADT;
  const punkte = [-1.3, 0, 1.3].flatMap((dx) => [0.35, 1.15].map((h) => S.pt(x - 2.7 + dx, h, z)));
  const davor = HAUSRAUM.filter((h) => h[2] < reihe && h[2] > reihe - 4).map(([hx, hz]) => [[hx - 5.7, 0, hz], [hx - 5.7, 4.3, hz - 0.7], [hx - 5.7, 8.3, hz + 4], [hx + 5.7, 8.3, hz + 4], [hx + 5.7, 4.3, hz - 0.7], [hx + 5.7, 0, hz]].map((q) => S.pt(...q)));
  const drin = ([px, py], v) => { let d = false; for (let i = 0, j = v.length - 1; i < v.length; j = i++) if ((v[i][1] > py) !== (v[j][1] > py) && px < ((v[j][0] - v[i][0]) * (py - v[i][1])) / (v[j][1] - v[i][1]) + v[i][0]) d = !d; return d; };
  return punkte.every((p) => !davor.some((v) => drin(p, v)));
}));
/** an(i, reihe) 0..1 = Kellerlicht des Hauses i */
export function vorstadtbild(ctx, t, cam, { an = () => 1 } = {}) {
  layer(ctx, cam, 1, (c) => {
    c.drawImage(vorstadt(), -300, -200, 2600, 1500);
    const S = VORSTADT;
    const schein = soft('C kellerschein', 300, 160, (q) => { form(q, oval(150, 80, 80, 26), '#ffb648'); }, 22);
    for (const [i, [x, z, reihe]] of HAUSRAUM.entries()) {
      const [px, py] = S.pt(x - 2.7, 0.75, z);
      if (px < -200 || px > 2120 || !freieFenster()[i]) continue;
      const u = an(i, reihe, px);
      if (u <= 0.01) continue;
      const k = S.k(z);
      c.save();
      c.globalAlpha *= u * (0.9 + 0.1 * Math.sin(t * 2.2 + i * 1.7));
      klipp(c, kasten(px - 9 * k, py - 4 * k, 18 * k, reihe ? 4.9 * k : 12 * k), (q) => q.drawImage(schein, px - 8 * k, py - 3.0 * k, 16 * k, 10 * k)); // hinten nur auf Wand und Schnee, nie auf dem Dach davor
      form(c, kasten(px - 1.45 * k, py - 0.55 * k, 2.9 * k, 1.1 * k), '#ffe7a0', ...(reihe < 3 ? [sh(0, py + 0.6 * k, 0, py - 0.4 * k, P.amber, 0.8)] : []));
      if (reihe < 4) form(c, kasten(px - 0.07 * k, py - 0.55 * k, 0.14 * k, 1.1 * k), '#6a4a5a');
      c.restore();
    }
    halo(c, DEINFENSTER[0], DEINFENSTER[1], 330, P.amber, 0.5 * an(0, 0, 960));
  });
  schnee(ctx, t, { n: 90, a: 0.75 });
}
/** Ruhiger Schneefall */
export function schnee(ctx, t, { n = 70, a = 0.8, x0 = -40, x1 = W + 40, y0 = -30, y1 = H + 30, g = 1, wind = 0.25 } = {}) {
  const w = wuerfel('C schnee', 333, 400);
  ctx.save();
  ctx.fillStyle = '#f4f3ff';
  const al = ctx.globalAlpha;
  for (let i = 0; i < n; i++) {
    const tief = 0.35 + 0.65 * w[i];
    const hoch = y1 - y0;
    const y = y0 + ((w[100 + i] * hoch + t * 95 * tief * g) % hoch);
    const x = x0 + ((((w[200 + i] * (x1 - x0) + 26 * Math.sin(t * 0.8 + i) + wind * (y - y0) * tief) % (x1 - x0)) + (x1 - x0)) % (x1 - x0));
    ctx.globalAlpha = al * a * (0.4 + 0.6 * tief);
    ctx.beginPath();
    ctx.arc(x, y, (1.6 + 4.6 * tief * tief) * g, 0, TAU);
    ctx.fill();
  }
  ctx.restore();
}

// ════ 2.08 · dein Keller, der Ofen stirbt ════
/** Der alte Ofen, Ursprung unten Mitte, 420 breit, 620 hoch. flamme 0..1, zuckt = Zittern in px */
export function ofen(c, t, { flamme = 1, neu = false, hell = 1 } = {}) {
  const [f, l, d] = neu ? ['#c9cde4', '#ffffff', '#767ab0'] : ['#5a5580', '#c9b8d8', '#26244f'];
  form(c, rund(-210, -600, 420, 600, neu ? 26 : 40), f, sh(neu ? -210 : 210, 0, neu ? 40 : -30, 0, l, 0.7 * hell), sh(neu ? 210 : -220, 0, neu ? 60 : 0, 0, d, 0.8), sh(0, 0, 0, -160, d, 0.5));
  form(c, rund(-150, -540, 300, 90, 12), d, sh(0, -540, 0, -460, neu ? '#9aa0d0' : '#4a4678', 0.7));
  for (let i = 0; i < 5; i++) form(c, kasten(-128, -526 + i * 15, 256, 5), rgba(neu ? '#3b3f80' : '#15143a', 0.7));
  form(c, kreis(0, -300, 122), neu ? '#8f95c4' : '#7a6f98', sh(-90, -400, 60, -220, l, 0.7), sh(80, -190, -20, -320, d, 0.7));
  klipp(c, kreis(0, -300, 96), (q) => {
    form(q, kasten(-120, -420, 240, 240), '#0b0d2e', sh(0, -200, 0, -330, '#1c2360', 0.6));
    if (flamme > 0.01) {
      const farbe = neu ? ['#ff9a3c', '#ffe9a8', '#ffb35c'] : ['#4f8cff', '#d8f0ff', '#5fa8ff'];
      halo(q, 0, -250, 170, farbe[2], 0.9 * flamme);
      for (let i = -2; i <= 2; i++) { const h = (86 - 12 * Math.abs(i) + 9 * Math.sin(t * 13 + i * 2)) * flamme; const x = i * 34 + 3 * Math.sin(t * 9 + i); form(q, (v) => blob(v, [[x - 17 * flamme, -212], [x - 12 * flamme, -212 - h * 0.5], [x + 3 * Math.sin(t * 11 + i), -212 - h, 1], [x + 13 * flamme, -212 - h * 0.5], [x + 17 * flamme, -212], [x, -204]]), farbe[0], sh(0, -206, 0, -212 - h * 0.6, farbe[1], 0.95)); }
    }
    for (let i = -2; i <= 2; i++) form(q, kasten(i * 34 - 11, -212, 22, 12), '#3c3a66');
  });
  form(c, kreis(-96, -96, 27), neu ? '#6c72b2' : '#8f7f9c', sh(-110, -116, -90, -86, l, 0.8));
  form(c, kasten(-99, -119, 6, 24), '#1b1a44');
  form(c, rund(40, -118, 110, 46, 8), neu ? '#343a86' : '#39345e');
}
const steinwand = (key, stops, licht) => memo(`C stein ${key}`, () => { const w = wuerfel('C stein', 88, 700); return plate(2500, 1500, (x, y) => { const r = Math.floor(y / 92); const s = Math.floor((x + (r % 2) * 105) / 210); const fx = ((x + (r % 2) * 105) % 210) / 210; const fy = (y % 92) / 92; const fuge = Math.min(fx * 210, (1 - fx) * 210, fy * 92, (1 - fy) * 92) < 5 ? -0.13 : 0.07 * (w[(r * 31 + s * 7) % 700] - 0.5); return clamp(licht(x - 290, y - 210) + fuge); }, stops, { grain: 0.24, seed: 88 }); });
const kellerkalt = () => steinwand('kalt', [[0, '#141a4e'], [0.3, '#2f3a86'], [0.6, '#5f6fbe'], [0.85, '#9fb0ea'], [1, '#d4defc']], (x, y) => 0.2 + 0.72 * Math.exp(-((Math.hypot((x - 1430) / 760, (y - 300) / 620)) ** 1.7)));
const kellerwarm = () => steinwand('warm', [[0, '#1b1842'], [0.3, '#4b3566'], [0.6, '#99626a'], [0.85, '#dda067'], [1, '#ffd694']], (x, y) => 0.2 + 0.72 * Math.exp(-((Math.hypot((x - 640) / 760, (y - 420) / 600)) ** 1.7)));
/** Kellerfenster: dahinter liegt Schnee, kaltes Licht */
export function kellerfenster(c, t, x, y, b, h) {
  form(c, kasten(x - 16, y - 16, b + 32, h + 32), '#4a4a8c', sh(0, y - 16, 0, y + 20, '#c5cdf4', 0.7));
  klipp(c, kasten(x, y, b, h), (q) => {
    form(q, kasten(x, y, b, h), '#8fa4ea', sh(0, y + h, 0, y, '#dfe8ff', 0.7));
    schnee(q, t, { n: 26, x0: x, x1: x + b, y0: y - 10, y1: y + h, g: 0.6 });
    form(q, [[x - 4, y + h * 0.62], [x + b * 0.3, y + h * 0.5], [x + b * 0.7, y + h * 0.66], [x + b + 4, y + h * 0.54], [x + b + 4, y + h + 5], [x - 4, y + h + 5]], '#f4f6ff', sh(0, y + h, 0, y + h * 0.5, '#aebcf0', 0.6));
  });
  form(c, kasten(x + b / 2 - 5, y, 10, h), '#3f4286');
}
/** an 1..0 = der Ofen brennt · zuckt = px, wie das Blech im letzten Klick wackelt · du = { u: Kopf, … } */
export function kellerbild(ctx, t, cam, { an = 1, zuckt = 0, schaut = 0 } = {}) {
  layer(ctx, cam, 0.6, (c) => { c.drawImage(kellerkalt(), -290, -210); if (an > 0) { c.save(); c.globalAlpha *= an; c.drawImage(kellerwarm(), -290, -210); c.restore(); } });
  layer(ctx, cam, 0.8, (c) => {
    kellerfenster(c, t, 1300, 130, 360, 170);
    form(c, [[1300, 316], [1660, 316], [1500, 900], [760, 900]], rgba('#c9d6ff', 0.13 + 0.1 * (1 - an)));
    [[-300, 180, 2700], [-300, 236, 1200]].forEach(([x, y, l], i) => form(c, rund(x, y - 150, l, i ? 24 : 34, 12), '#6a628e', sh(0, y - 150, 0, y - 126, '#d5c8e2', 0.7))); // Rohre unter der Decke
    form(c, kasten(1720, 560, 300, 360), '#6b5a78', sh(1720, 0, 1900, 0, '#b9a8cc', 0.6)); // Kisten
    form(c, kasten(1680, 720, 210, 200), '#7d6a80', sh(1680, 0, 1840, 0, '#cbb9d6', 0.6));
  });
  layer(ctx, cam, 1, (c) => {
    form(c, kasten(-400, 868, 2800, 600), '#2b2d6a', sh(1450, 850, 1300, 1080, '#8496dc', 0.6), sh(0, 1080, 0, 900, '#15173f', 0.7));
    if (an > 0) form(c, oval(560, 930, 700, 90), rgba('#e79a4c', 0.35 * an));
    form(c, [[330, 880], [770, 880], [560, 990], [40, 990]], rgba('#0d1036', 0.5));
    form(c, [[500, 300], [600, 300], [600, -300], [500, -300]], '#6a628e', sh(600, 0, 510, 0, '#d5c8e2', 0.6), sh(500, 0, 540, 0, '#2b2a5c', 0.6));
    c.save();
    c.translate(550 + zuckt, 884);
    c.scale(1, 1);
    ofen(c, t, { flamme: an });
    c.restore();
    schatten(c, 1130, 900, 660, 300, 60, '#0d1036', 0.45);
    personF(c, 1130, 900, 660, { t, look: LOOK.yellow, turn: mix(-0.75, -0.3, schaut), nod: mix(-0.1, -0.55, schaut), arms: 'pocket', l: 0.25 + 0.6 * an, r: 0.9, hair: 'short' });
    atem(c, t, 1096, 330, { a: 1 - an, nach: -1 });
  });
}
/** Sichtbarer Atem in kalter Luft: alle 2,6 s ein Hauch */
export function atem(c, t, x, y, { a = 1, nach = 1, g = 1, takt = 2.6 } = {}) {
  if (a <= 0.01) return;
  const v = (t % takt) / takt;
  const bild = soft('C atem', 260, 200, (q) => { [[100, 110, 46], [140, 90, 54], [170, 120, 40], [120, 130, 40]].forEach(([px, py, r]) => form(q, kreis(px, py, r), '#eef2ff')); }, 20);
  const b = (90 + 240 * v) * g;
  c.save();
  c.globalAlpha *= a * 0.75 * s2(lin(0, 0.14, v)) * (1 - s2(lin(0.3, 0.95, v)));
  c.drawImage(bild, x + nach * (30 + 130 * xo(v)) * g - b / 2, y - 30 * v * g - b * 0.38, b, b * 0.77);
  c.restore();
}

// ════ 2.09 · die Kellertreppe von unten ════
export const TUERLICHT = [960, 372, 300, 520];
/** Die beiden Angebote, Mitte bei 0, 0, b breit. art 'ofen' | 'pumpe' */
export function angebot(c, was, b, { t = 0, dreh = 1, zeile = 0, titel = 1, preis = 1 } = {}) {
  const h = b * 1.24;
  form(c, kasten(-b / 2, -h / 2, b, h), '#efe6cf', sh(was === 'ofen' ? -b / 2 : b / 2, -h / 2, 0, h * 0.2, '#fffaf0', 0.8), sh(was === 'ofen' ? b / 2 : -b / 2, h / 2, 0, -h * 0.1, '#b7a9b4', 0.7));
  if (titel) type(c, was === 'ofen' ? 'NEW FURNACE' : 'HEAT PUMP', 0, -h / 2 + b * 0.155, { size: b * 0.124, font: 'serif', weight: 600, align: 'center', color: '#1b2060' });
  else form(c, kasten(-b * 0.3, -h / 2 + b * 0.08, b * 0.6, b * 0.06), '#1b2060');
  form(c, kasten(-b * 0.4, -h / 2 + b * 0.2, b * 0.8, Math.max(1.5, b * 0.006)), '#8a86ae');
  const y = h / 2 - b * 0.15;
  [0.27, 0.21].forEach((o, i) => form(c, kasten(-b * 0.4, h / 2 - b * o, b * (i ? 0.5 : 0.62), b * 0.018), '#a9a2b8'));
  if (zeile > 0) form(c, rund(-b * 0.43, y - b * 0.022, b * 0.86, b * 0.1, b * 0.02), rgba('#ffd35e', 0.75 * zeile));
  if (!preis) form(c, kasten(-b * 0.4, y + b * 0.008, b * 0.26, b * 0.04), '#1b2060');
  else type(c, 'PRICE', -b * 0.4, y + b * 0.055, { size: b * 0.066, font: 'sans', weight: 700, color: '#1b2060' });
  form(c, rund(b * 0.02, y, b * (was === 'ofen' ? 0.38 : 0.27), b * 0.055, b * 0.012), P.g3, sh(0, y, 0, y + b * 0.06, P.g1, 0.8));
}
const treppe = () => art('C treppe', 2200, 1300, (c) => {
  c.translate(140, 110);
  const n = 11;
  const stufeAn = (i) => { const q = i / n; const s = 1 / mix(1, 3.9, q); return { y: mix(0, 1, (1 - s) / (1 - 1 / 3.9)), s }; };
  const yv = (i) => mix(1120, 632, stufeAn(i).y);
  const hb = (i) => 830 * stufeAn(i).s;
  form(c, kasten(-140, -110, 2200, 1300), '#23245c', sh(960, 380, 960, 1100, '#5a4a80', 0.4));
  // Seitenwände laufen auf die Tür zu
  form(c, [[-140, -110], [960 - hb(n), 60], [960 - hb(n), 632], [960 - hb(0), 1120], [-140, 1300]], '#4a437e', sh(960 - hb(n), 0, 200, 0, '#f0b26c', 0.85), sh(-140, 0, 300, 0, '#1a1b4c', 0.8));
  form(c, [[2060, -110], [960 + hb(n), 60], [960 + hb(n), 632], [960 + hb(0), 1120], [2060, 1300]], '#4a437e', sh(960 + hb(n), 0, 1720, 0, '#f0b26c', 0.85), sh(2060, 0, 1620, 0, '#1a1b4c', 0.8));
  form(c, [[-140, -110], [2060, -110], [960 + hb(n), 60], [960 - hb(n), 60]], '#2c2a63', sh(960, 60, 960, -110, '#b98264', 0.7));
  for (let i = n - 1; i >= 0; i--) { // Stufen, von oben nach unten
    const [y0, y1] = [yv(i + 1), yv(i)];
    const [b0, b1] = [hb(i + 1), hb(i)];
    form(c, [[960 - b0, y0], [960 + b0, y0], [960 + b1, y0 + (y1 - y0) * 0.36], [960 - b1, y0 + (y1 - y0) * 0.36]], '#c98d62', sh(960, y0, 960, y1, '#ffdca0', mix(0.4, 0.95, i / n)), sh(960 - b1, 0, 960 - b1 * 0.3, 0, '#4c3c70', 0.8), sh(960 + b1, 0, 960 + b1 * 0.3, 0, '#4c3c70', 0.8));
    form(c, [[960 - b1, y0 + (y1 - y0) * 0.36], [960 + b1, y0 + (y1 - y0) * 0.36], [960 + b1, y1], [960 - b1, y1]], '#3a2f60', sh(0, y1, 0, y0, '#8a5f62', 0.5));
  }
  // Handlauf
  form(c, [[960 + hb(n) + 4, 430], [960 + hb(n) + 12, 430], [1990, 560], [1990, 640]], '#6d4a50', sh(1200, 420, 1900, 620, '#e7a869', 0.6));
}, 1);
/** hebt 0..1 = er hält beide Blätter hoch · kommt = Schritt in die Tür */
export function treppenbild(ctx, t, cam, { hebt = 1, kommt = 1 } = {}) {
  layer(ctx, cam, 0.9, (c) => {
    c.drawImage(treppe(), -140, -110, 2200, 1300);
    const [x, y, b, h] = TUERLICHT;
    form(c, kasten(x - b / 2 - 16, y - h / 2 - 16, b + 32, h + 16), '#8a5f62');
    klipp(c, kasten(x - b / 2, y - h / 2, b, h), (q) => {
      form(q, kasten(x - b / 2, y - h / 2, b, h), '#ffd88c', sh(x, y - 40, x, y + h / 2, '#f3a35c', 0.4), sh(x, y - h / 2, x, y, '#fff6d8', 0.8));
    });
    halo(c, x, y, 760, P.amber, 0.55);
    const px = mix(1230, 962, kommt);
    const look = memo('C monteur', () => dress('slate', 'deep', { hair: '#15112c' }));
    const fig = (q) => {
      form(q, [[px - 60, 632], [px + 60, 632], [px + 190, 1010], [px - 190, 1010]], rgba('#241c4a', 0.45));
      const blatt = (was) => (z, s) => { z.save(); z.translate(s * 62, -92); z.rotate(s * 0.07); scaled(z, 0, 0, 1, (v) => angebot(v, was, 300, { titel: 0, preis: 0, t })); z.restore(); };
      const arm = armMix(ARM.haengt, [[218, -700], [318, -770], -0.6], hebt);
      mensch(q, look, px, 640, 400, { t, l: 0.9, r: 0.9, links: arm, rechts: arm, haltL: blatt('ofen'), haltR: blatt('pumpe'), nod: -0.25, turn: 0.15 * Math.sin(t * 0.9), short: 1, vor: (v) => { form(v, (z) => { z.moveTo(-62, -925); z.bezierCurveTo(-60, -1010, 60, -1010, 62, -925); z.closePath(); }, '#2a3a78', sh(-60, 0, 20, 0, '#ffcf8c', 0.6)); form(v, rund(-70, -934, 140, 20, 9), '#1b2356'); } });
    };
    if (kommt < 1) klipp(c, [[x - b / 2, -200], [x + b / 2, -200], [x + b / 2, 640], [2000, 1100], [0, 1100], [x - b / 2, 640]], fig); else fig(c);
    form(c, rund(px + 96, 606, 74, 42, 6), '#a4552f', sh(px + 90, 0, px + 160, 0, '#ffc98a', 0.7)); // Werkzeugkoffer
    form(c, rund(px + 116, 594, 34, 14, 6), '#5b3440');
  });
  layer(ctx, cam, 1.35, (c) => c.drawImage(soft('C gelaender', 700, 1300, (q) => form(q, [[0, 260], [120, 200], [560, 1300], [0, 1300]], '#0b0d30'), 16), -220, 0, 700, 1300));
}
export const BLATTL = (cam) => feld(cam, 0.9, [962 - 400 * 0.355, 640 - 400 * 0.88, 122, 150]);

// ════ 2.10, 2.11 · zwei Angebote, groß ════
/** glut 0..1 = der Ofen brennt, gas 0..1 = die Leitung läuft zur Straße, dreh = Winkel des Fächers, kalt 0..1 = Schnee um die Wärmepumpe */
export function angebotsbild(ctx, t, cam, { glut = 0, gas = 0, dreh = 0, kalt = 0 } = {}) {
  layer(ctx, cam, 0.4, (c) => { c.drawImage(kellerkalt(), -290, -210); halo(c, 480, 520, 900, P.amber, 0.5); });
  layer(ctx, cam, 1, (c) => {
    for (const [was, x, d] of [['ofen', 500, -0.02], ['pumpe', 1420, 0.02]]) {
      c.save();
      c.translate(x, 480);
      c.rotate(d);
      form(c, kasten(-330, -400, 720, 870), rgba('#0d1036', 0.45));
      angebot(c, was, 700, { t });
      c.restore();
    }
    // der neue Ofen steigt aus dem Blatt
    scaled(c, 490, 690, 0.72, (q) => {
      form(q, [[-200, 0], [210, 0], [330, 46], [-90, 46]], rgba('#2a2450', 0.4));
      halo(q, 0, -290, 520, P.amber, 0.75 * glut);
      ofen(q, t, { flamme: glut, neu: true });
    });
    if (gas > 0) { // das Gasrohr läuft aus dem Blatt hinaus in die Straße
      const weg = [[345, 610], [170, 610], [92, 650], [92, 900], [92, 1300]];
      const p = spline(weg, 40);
      const n = Math.max(2, Math.round(p.length * gas));
      const dick = lin(0, 0.08, gas);
      strich(c, p.slice(0, n), '#54315c', 46 * dick);
      strich(c, p.slice(0, n), '#d08a4a', 34 * dick);
      strich(c, p.slice(0, n).map(([x, y]) => [x - 5, y - 6]), '#ffd9a0', 9 * dick);
      if (gas > 0.9) type(c, 'GAS', 196, 582, { size: 46, font: 'sans', weight: 700, sp: 5, color: '#8a4a2a', a: lin(0.9, 1, gas) * (1 - lin(-150, 0, cam.x)) });
      if (gas >= 1) for (let i = 0; i < 7; i++) { const v = (((i / 7) - t * 0.28) % 1 + 1) % 1; const [x, y] = p[Math.min(p.length - 1, Math.floor(v * p.length))]; form(c, oval(x, y, 13, 9), rgba('#fff3c8', 0.9)); }
    }
    // die Wärmepumpe: ein Kasten mit Fächer, kein Feuer, kein Rohr zur Straße
    c.save();
    c.translate(1420, 690);
    form(c, [[-250, 6], [262, 6], [360, 52], [-150, 52]], rgba('#2a2450', 0.4));
    form(c, rund(-262, -372, 524, 372, 24), '#d5dbf2', sh(-262, -372, 60, -60, '#ffffff', 0.85), sh(270, 0, 60, -120, '#8288c0', 0.75));
    form(c, kreis(-70, -188, 160), '#6f78b8', sh(-190, -320, 0, -120, '#c5cdf4', 0.7));
    form(c, kreis(-70, -188, 144), '#1c2358', sh(-70, -40, -70, -260, '#3d52a8', 0.6));
    c.save();
    c.translate(-70, -188);
    c.rotate(dreh);
    for (let i = 0; i < 5; i++) { c.rotate(TAU / 5); form(c, (q) => blob(q, [[0, -16], [46, -52], [66, -128], [6, -134], [-22, -70]]), '#aebcf0', sh(-20, -130, 50, -40, '#ffffff', 0.8)); }
    form(c, kreis(0, 0, 30), '#e9edfb', sh(-20, -20, 14, 14, '#ffffff', 0.7));
    c.restore();
    for (let i = 1; i < 4; i++) { c.strokeStyle = rgba('#dfe6ff', 0.7); c.lineWidth = 5; c.beginPath(); c.arc(-70, -188, 36 * i + 12, 0, TAU); c.stroke(); }
    for (let i = 0; i < 8; i++) form(c, rund(130, -330 + i * 36, 96, 12, 6), '#8f98cc');
    form(c, [[-280, -366], [-180, -404], [-20, -392], [110, -412], [276, -368], [270, -352], [-270, -352]], '#ffffff', sh(0, -350, 0, -400, '#b9c5f4', 0.6)); // Schneehaube
    c.restore();
    if (kalt > 0) { c.save(); c.globalAlpha *= kalt; schnee(c, t, { n: 60, x0: 1050, x1: 1830, y0: 60, y1: 960, g: 0.9 }); c.restore(); }
  });
}

// ════ 2.12, 2.13 · du auf der untersten Stufe ════
export const SCHOSS = { x: 900, y: 1010, h: 1010 };
/** naeher: nur Kamera. zeile 0..1 = die untere Zeile beider Blätter leuchtet · zieht 0..1 = Ärmel über die Hände */
export function stufenbild(ctx, t, cam, { zeile = 0, zieht = 0, blick = 0 } = {}) {
  layer(ctx, cam, 0.6, (c) => {
    c.drawImage(kellerkalt(), -290, -210);
    kellerfenster(c, t, 1360, 90, 380, 180);
  });
  layer(ctx, cam, 0.8, (c) => {
    // die alte Kellertür mit dem kleinen Aufkleber
    form(c, kasten(1260, 420, 470, 700), '#5a5fa6', sh(1730, 420, 1400, 700, '#b7c4f6', 0.7), sh(1260, 1100, 1300, 700, '#2b2f70', 0.6));
    form(c, kasten(1300, 460, 390, 260), '#4c5198', sh(1690, 460, 1400, 620, '#99a7e8', 0.6));
    form(c, kreis(1304, 800, 17), P.g3, sh(1312, 790, 1300, 806, P.g1, 0.9));
    form(c, kreis(1570, 600, 42), '#f4f3ff', sh(1590, 570, 1550, 630, '#ffffff', 0.5)); // Globus-Aufkleber, klein und halb abgelöst
    form(c, kreis(1570, 600, 35), '#5f9ae0', sh(1545, 625, 1580, 590, '#2f5cae', 0.7));
    form(c, (q) => blob(q, [[1552, 578], [1572, 574], [1580, 592], [1566, 606], [1550, 598]]), '#7cc49a');
    form(c, (q) => blob(q, [[1576, 606], [1592, 604], [1588, 624], [1574, 622]]), '#7cc49a');
    form(c, [[1596, 562], [1614, 584], [1598, 586]], '#ffffff', sh(1614, 584, 1596, 566, '#9aa6dc', 0.7));
    for (let i = 5; i >= 0; i--) form(c, kasten(420 - i * 6, 900 - i * 128, 940, 134), i % 2 ? '#524f94' : '#5a57a0', sh(0, 900 - i * 128, 0, 930 - i * 128, '#c4c9f2', 0.8), sh(420, 0, 640, 0, '#25275f', 0.7));
  });
  layer(ctx, cam, 1, (c) => {
    form(c, kasten(-300, 1000, 2600, 500), '#33377c');
    form(c, kasten(330, 806, 1130, 280), '#7672b6', sh(0, 806, 0, 846, '#dfe3ff', 0.9), sh(330, 0, 600, 0, '#33347a', 0.6));
    const { x, y, h } = SCHOSS;
    const look = LOOK.yellow;
    const wolle = (q, pfad) => form(q, pfad, '#5c78cc', sh(140, -800, -20, -700, '#c5d6ff', 0.8), sh(-150, 0, -30, 0, '#28387e', 0.6));
    mensch(c, look, x, y, h, {
      t, sit: 1, l: 0.3, r: 1, hair: 'short', nod: mix(-0.35, -0.7, blick), turn: 0.12 + 0.05 * Math.sin(t * 1.1), short: 1,
      zwischen: (q) => { // zwei Pullover: unten der blaue, darüber der gelbe
        wolle(q, rund(-62, -812, 124, 62, 26));
        for (let i = -4; i <= 4; i++) strich(q, [[i * 13, -806], [i * 13, -758]], rgba('#2c3f8c', 0.55), 4);
        wolle(q, rund(-132, -442, 264, 44, 16));
      },
      links: [[204, -590], [226, -500], 2.2], rechts: [[204, -590], [226, -500], 2.2],
      vor: (q) => {
        
        for (const [was, s] of [['ofen', -1], ['pumpe', 1]]) { q.save(); q.translate(s * 122, -545 + 4 * Math.sin(t * 1.85)); q.rotate(s * 0.1); form(q, kasten(-104, -128, 226, 276), rgba('#1b1f5a', 0.35)); scaled(q, 0, 0, 1, (v) => angebot(v, was, 222, { t, zeile, preis: 0 })); q.restore(); }
        for (const s of [-1, 1]) { form(q, (z) => blob(z, [[s * 196, -478], [s * 224, -506], [s * 246, -486], [s * 240, -444], [s * 204, -440]]), look.skin[0], sh(s * 120, -470, s * 120, -420, look.skin[1], 0.6)); wolle(q, (z) => blob(z, [[s * (212 - 22 * zieht), -560], [s * 262, -556], [s * 262, -520 + 74 * zieht], [s * (206 - 22 * zieht), -520 + 74 * zieht]])); }
      },
    });
    atem(c, t + 0.9, x + 40, y - h * 0.655, { nach: 1, g: 1.15 });
  });
}

// ════ 2.14 · die unteren Zeilen als zwei Stufen ════
export const DEAL = { tipp: [1600, 654] };
/** stufen 0..1 = die Balken wachsen zu Stufen · tippt 0..1 = der Finger · glanz 0..1 = die niedrigere leuchtet */
export function preisbild(ctx, t, cam, { stufen = 1, da = 1, tippt = 0, glanz = 0 } = {}) {
  layer(ctx, cam, 1, (c) => {
    c.drawImage(wand('preispapier', [1300, 200, 1300], [[0, '#8f86ae'], [0.35, '#c7b8c0'], [0.7, '#efe6cf'], [1, '#fffaf0']], { grund: 0.3, staerke: 0.65 }), -290, -210);
    form(c, kasten(944, -300, 32, 1700), '#5a5590', sh(944, 0, 976, 0, '#2c2c68', 0.7)); // Spalt zwischen den Blättern
    for (let i = 0; i < 3; i++) for (const x of [150, 1070]) form(c, kasten(x, 40 + i * 58, 520 + 90 * ((i + (x > 900)) % 2), 13), rgba('#7d76a0', 0.6));
    const boden = 960;
    for (const [i, [x, name, hoch]] of [[130, 'NEW FURNACE', 520], [1060, 'HEAT PUMP', 300]].entries()) {
      const h = mix(70, hoch, stufen);
      form(c, [[x + 40, boden], [x + 760, boden], [x + 860, boden + 90], [x + 150, boden + 90]], rgba('#4a3f70', 0.4));
      form(c, kasten(x + 730, boden - h + 26, 40, h - 26), P.g5);
      form(c, kasten(x, boden - h, 730, h), P.g3, sh(x, boden - h, x + 380, boden, P.g1, 0.85), sh(0, boden, 0, boden - h * 0.6, P.g4, 0.7));
      form(c, [[x, boden - h], [x + 730, boden - h], [x + 770, boden - h + 26], [x + 40, boden - h + 26]], i ? '#fff3bf' : P.g1, sh(x + 700, 0, x, 0, '#fffbe2', 0.8));
      if (i && glanz > 0) halo(c, x + 380, boden - h, 520, '#fff0b0', 0.8 * glanz);
      type(c, name, x + 14, boden - h - 40, { size: 86, color: '#1b2060' });
      type(c, 'PRICE', x + 60, boden - h + 116, { size: 44, font: 'sans', weight: 700, sp: 6, color: '#4a2a16' });
    }
    if (da > 0) {
      const o = { look: LOOK.yellow, pose: POSE.point, side: 'right', yaw: 150, roll: -118, l: 0.6, r: 0.9, t };
      const [hx, hy] = aim([DEAL.tipp[0] + 620 * (1 - da), DEAL.tipp[1] - 240 * (1 - da) - 54 * (1 - tippt)], 'index', 620, o);
      hand(c, hx, hy, 620, { ...o, elbow: [hx + 760, hy - 300] });
    }
  });
}

// ════ 2.15 · die Münze fällt durch den Boden ════
export const MUENZE = { spalt: 1190, boden: 640, topf: [1190, 2010, 760] };
export const goldmuenze = (c, x, y, r, w = 0, flach = 1) => { c.save(); c.translate(x, y); c.rotate(w); form(c, oval(4, 5, r * flach, r), P.g5); form(c, oval(0, 0, r * flach, r), P.g2, sh(-r, -r, r * 0.4, r * 0.4, P.g0, 0.9), sh(r, r, 0, 0, P.g4, 0.8)); if (flach > 0.25) { c.strokeStyle = P.g4; c.lineWidth = r * 0.1; c.beginPath(); c.ellipse(0, 0, r * 0.72 * flach, r * 0.72, 0, 0, TAU); c.stroke(); form(c, kasten(-r * 0.09 * flach, -r * 0.42, r * 0.18 * flach, r * 0.84), P.g4); } c.restore(); };
/** muenze = [x, y, Winkel] · geht = Schritte (px nach rechts) · topfglanz 0..1 */
export function bodenschnitt(ctx, t, cam, { muenze = null, geht = 0, ph = 0, amp = 0, topfglanz = 0, spur = 0 } = {}) {
  const M = MUENZE;
  layer(ctx, cam, 1, (c) => {
    c.drawImage(kellerkalt(), -290, -560);
    kellerfenster(c, t, 260, 60, 330, 160);
    form(c, rund(-400, 12, 2800, 26, 12), '#6a628e', sh(0, 12, 0, 34, '#d5c8e2', 0.7));
    // Erdreich, im Schnitt
    c.drawImage(memo('C erdreich', () => plate(2600, 1800, (x, y) => clamp(0.86 - 0.62 * lin(0, 900, y) + 0.5 * Math.exp(-((Math.hypot((x - 1550) / 700, (y - 1420) / 420)) ** 2)) + 0.06 * Math.sin(x * 0.012 + 3 * Math.sin(y * 0.008))), [[0, '#1c1a50'], [0.3, '#383074'], [0.6, '#6b4f88'], [0.85, '#b07a86'], [1, '#e8b58c']], { grain: 0.34, seed: 215 })), -360, M.boden + 40);
    const w = wuerfel('C steine', 216, 90);
    for (let i = 0; i < 26; i++) form(c, oval(-200 + 2300 * w[i * 3], M.boden + 170 + 900 * w[i * 3 + 1], 24 + 60 * w[i * 3 + 2], 16 + 30 * w[i * 3 + 2], w[i] - 0.5), rgba('#8a78b0', 0.5), sh(0, 0, 60, 60, '#c9b6d6', 0.2));
    form(c, kasten(-400, M.boden, 2800, 58), '#8d86c6', sh(0, M.boden, 0, M.boden + 40, '#e6e4ff', 0.85), sh(0, M.boden + 60, 0, M.boden + 20, '#3f3c80', 0.7));
    form(c, [[M.spalt - 34, M.boden - 2], [M.spalt + 36, M.boden - 2], [M.spalt + 26, M.boden + 40], [M.spalt + 40, M.boden + 110], [M.spalt + 30, 1330], [M.spalt - 34, 1330], [M.spalt - 28, M.boden + 110], [M.spalt - 40, M.boden + 40]], '#14153f', sh(M.spalt, 1330, M.spalt, 900, '#6d4a4a', 0.6));
    // die Höhle darunter
    form(c, (q) => blob(q, [[560, 1500], [760, 1350], [1190, 1300], [1640, 1350], [1880, 1520], [1900, 1980], [1700, 2140], [660, 2140], [500, 1960]]), '#37327c', sh(1190, 2140, 1190, 1600, '#a5788e', 0.8), sh(700, 1300, 1000, 1600, '#1f1e5a', 0.6));
    halo(c, M.topf[0], 1760, 760, P.amber, 0.4 + 0.3 * topfglanz);
    form(c, oval(M.topf[0], M.topf[1] + 2, 480, 40), rgba('#0d0e34', 0.5));
    if (spur > 0) strich(c, [[M.spalt, mix(M.boden, 1100, spur)], [M.spalt, muenze?.[1] ?? 1300]], rgba(P.g1, 0.55 * (1 - spur)), 12);
    if (muenze) goldmuenze(c, muenze[0], muenze[1], 46, muenze[2], muenze[3] ?? 1);
    topf(c, M.topf[0], M.topf[1], M.topf[2], { umriss: true, t, kipp: 0.3, strich: P.g1 });
    // du gehst weiter und liest, unbemerkt
    const x = 700 + geht;
    schatten(c, x, M.boden + 4, 560, 180, 30, '#1b1b52', 0.4);
    personS(c, x, M.boden + 6, 560, { t, look: LOOK.yellow, ph, amp, arms: 'carry', loadH: 120, nod: -0.5, l: 0.8, r: 0.5, load: (q, lx, ly) => { q.save(); q.translate(lx + 40, ly + 20); q.rotate(0.12); scaled(q, 0, 0, 1, (v) => angebot(v, 'pumpe', 190, { t, titel: 0, preis: 0 })); q.restore(); } });
  });
}

// ════ 2.16, 2.17 · es regnet Gold aus tausend Kellern in den zweiten Topf ════
export const REGEN = { x: 960, y: 868, b: 860, dritter: 2130 };
const DECKE = auge({ h: 0, yh: 470, f: 780 });
const ZELLEN = [];
for (let i = 0; i < 30; i++) { const z = 4.3 + i * 1.25 + i * i * 0.05; const n = Math.min(30, Math.ceil(2300 / (DECKE.k(z) * 1.5))); for (let j = -n; j <= n; j++) ZELLEN.push([j * 1.5 + (i % 2) * 0.4, z, i, j]); }
const REGENZELLEN = ZELLEN.filter(([x, z]) => z < 15 && Math.abs(x * DECKE.k(z)) < 1150);
const kellerdecke = () => art('C kellerdecke', 3600, 800, (c) => {
  c.translate(800, 200);
  c.drawImage(memo('C decke grund', () => plate(1800, 400, (x, y) => clamp(0.14 + 0.9 * lin(60, 325, y) ** 1.7), [[0, '#1b1c52'], [0.4, '#3a3478'], [0.8, '#a5708a'], [1, '#ffdc9c']], { grain: 0.26, seed: 216 })), -800, -200, 3600, 700);
  const w = wuerfel('C zellen', 217, 900);
  for (const [i, [x, z]] of [...ZELLEN.entries()].reverse()) {
    const h = 2.6;
    const [px] = DECKE.pt(x, h, z);
    if (px < -800 || px > 2800) continue;
    const q = (o, y = h) => vieleck(DECKE.pt, [[x - o, y, z - o * 0.9], [x + o, y, z - o * 0.9], [x + o, y, z + o * 0.9], [x - o, y, z + o * 0.9]]);
    const k = DECKE.k(z);
    const an = w[i % 900];
    form(c, q(0.62), '#6a4f7c');
    form(c, q(0.5), an > 0.85 ? '#e79a4c' : '#ffd37c', ...(z < 16 ? [sh(px - 0.6 * k, 0, px + 0.5 * k, 0, '#fff3c0', 0.8)] : []));
    if (z < 11) { // man sieht hinauf in den Keller: ein kleiner Ofen am Rand
      const o = vieleck(DECKE.pt, [[x + 0.1, h, z + 0.1], [x + 0.36, h, z + 0.1], [x + 0.36, h, z + 0.42], [x + 0.1, h, z + 0.42]]);
      form(c, o, '#8a5a4a', sh(px, 0, px + 0.4 * k, 0, '#d99a5c', 0.6));
      for (let m = 0; m < 4; m++) form(c, vieleck(DECKE.pt, [[x - 0.4, h, z - 0.36 + m * 0.13], [x - 0.12, h, z - 0.36 + m * 0.13], [x - 0.12, h, z - 0.29 + m * 0.13], [x - 0.4, h, z - 0.29 + m * 0.13]]), '#c98a54'); // die Kellertreppe
    }
  }
}, 1);
/** regen 0..1 = wie viele Keller schon regnen · fuell 0..1 = der Umriss wird fest · schrift 0..1 · dritt = 0..1 der dritte Topf ist im Bild, leer */
export function goldregen(ctx, t, cam, { regen = 1, fuell = 0, schrift = 0, leer = 0 } = {}) {
  const R = REGEN;
  layer(ctx, cam, 0.75, (c) => {
    const hoehle = memo('C hoehle', () => plate(1900, 700, (x, y) => clamp(0.16 + 0.86 * Math.exp(-((Math.max(0, y - 66) / 170) ** 1.5)) * (0.72 + 0.28 * Math.exp(-(((x - 850) / 600) ** 2)))), [[0, '#191a4e'], [0.3, '#3d3374'], [0.6, '#8d5f80'], [0.85, '#e0a06a'], [1, '#ffe0a0']], { grain: 0.26, seed: 218 }));
    c.drawImage(hoehle, -800, 366, 3800, 1100);
    klipp(c, kasten(-800, -300, 3600, 772), (q) => q.drawImage(kellerdecke(), -800, -200, 3600, 800));
    if (cam.x > 500) { // beim Schwenk zur Prärie sieht man über den Rand hinaus: dieselbe Decke noch einmal gespiegelt
      c.save(); c.translate(5998, 0); c.scale(-1, 1); c.drawImage(hoehle, -800, 366, 3800, 1100); c.restore();
      klipp(c, kasten(2799, -300, 3600, 772), (q) => { q.translate(5600, 0); q.scale(-1, 1); q.drawImage(kellerdecke(), -800, -200, 3600, 800); });
    }
  });
  const rand = R.y - 0.52 * R.b;
  const w = wuerfel('C goldregen', 219, 1400);
  const spiegel = fuell > 0 && fuell < 1 ? mix(R.y - 10, rand + 40, fuell) : rand + 30;
  const flug = (c, vorn) => { // jede Münze fällt aus ihrem Keller und wird in die Öffnung gezogen
    const n = Math.round(600 * regen);
    c.lineCap = 'round';
    for (let i = 0; i < n; i++) {
      const [zx, z] = REGENZELLEN[Math.floor(w[i] * REGENZELLEN.length)];
      if ((z < 6.6) !== vorn) continue;
      const [px, py] = DECKE.pt(zx, 2.6, z);
      const ax = px + 0.25 * (cam.x || 0);
      if (ax < -300 || ax > 2300) continue;
      const ex = R.x + (w[(i * 7) % 1400] - 0.5) * R.b * 0.86;
      const ort = (v) => [mix(ax, ex, s2(v) ** 0.9), mix(py, spiegel, 0.4 * v + 0.6 * v * v)];
      const v = (w[i + 620] + t * (0.5 + 0.2 * w[(i * 3) % 1400])) % 1;
      const [a, b] = [ort(v), ort(Math.max(0, v - 0.012 - 0.022 * v))];
      c.strokeStyle = i % 3 ? P.g2 : P.g0;
      c.lineWidth = clamp(6 + 34 / z, 7, 14) * (vorn ? 1.25 : 1);
      c.beginPath();
      c.moveTo(...a);
      c.lineTo(...b);
      c.stroke();
    }
  };
  layer(ctx, cam, 1, (c) => {
    form(c, kasten(-900, R.y - 40, 7600, 700), '#2a2662', sh(R.x, R.y - 40, R.x, R.y + 150, '#c98a60', 0.7), sh(3000, 0, 1900, 0, '#1b1c52', 0.8));
    form(c, oval(R.x + 40, R.y + 4, R.b * 0.62, 46), rgba('#14143f', 0.6));
    halo(c, R.dritter, R.y - 200, 1250, '#1b1c56', 0.85 * leer, { op: 'source-over' });
    form(c, oval(R.dritter, R.y + 4, R.b * 0.46, 34), rgba('#14143f', 0.5));
    c.lineCap = 'round';
    const ry = (24 + 90 * 0.42) * R.b / 1000;
    const gold = (q) => topf(q, R.x, R.y, R.b, { t, fuell: lin(0.15, 1, fuell) * 0.96, kipp: 0.42, licht: 1, glanz: 0.9 * fuell, rand: schrift > 0 ? (z, m) => { topfRand(z, m, '$1 TRILLION', { size: 128, tief: 165, share: lin(0, 0.6, schrift) }); topfRand(z, m, 'A YEAR', { size: 88, tief: 285, share: lin(0.4, 1, schrift) }); } : null });
    flug(c, false);
    if (fuell < 1) topf(c, R.x, R.y, R.b, { umriss: true, t, kipp: 0.42, strich: P.g1 });
    if (fuell > 0) {
      const oben = mix(R.y + 40, rand - ry - 30, fuell);
      if (fuell >= 1) gold(c);
      else {
        const o = Array.from({ length: 19 }, (_, i) => [R.x - 720 + i * 80, oben + 9 * Math.sin(i * 1.1 + t * 6)]);
        klipp(c, [...o, [R.x + 720, R.y + 200], [R.x - 720, R.y + 200]], gold);
        klipp(c, (q) => { q.rect(R.x - 0.49 * R.b, rand, 0.98 * R.b, R.y - rand); }, (q) => strich(q, o, rgba(P.g0, 0.9 * (1 - lin(0.85, 1, fuell))), 9));
      }
    }
    flug(c, true);
    for (const d of [-2.5, 2.5]) topf(c, R.dritter + d, R.y, R.b * 0.92, { umriss: true, t, kipp: 0.42, strich: '#fff3d0' });
  });
}

// ════ Übergänge, Teil 2 ════
/** Türblatt aus Brettern für drehwisch */
export const tuerblatt = (c, lang) => { form(c, [[0, -34], [lang, -90], [lang, 90], [0, 34]], '#5a4a72', sh(0, -90, 0, 10, '#ffcf8c', 0.8), sh(0, 100, 0, 20, '#1b1840', 0.8)); };
/** Ein Blatt aus A wächst auf die Kamera zu, ringsum liegt schon das neue Bild. von(t, s) = [x, y, w, h] in A. Das Blatt dreht sich leicht und gibt über seinen Rand hinaus das neue frei */
export const blattwuchs = ({ von, lead, dur }) => ({
  k: 'fn', lead, dur,
  fn(ctx, u, before, after, t, s) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const [x, y, w, h] = von(t, s);
    const q = q4(u) * 0.7 + s2(u) * 0.3;
    before(ctx);
    const g = Math.exp(mix(Math.log(w), Math.log(3300), q));
    const hh = g * mix(h / w, 1, q);
    const [mx, my] = [mix(x, W / 2, q), mix(y, H / 2, q)];
    ctx.save();
    ctx.globalAlpha *= s2(lin(0, 0.14, u));
    ctx.translate(mx, my);
    ctx.rotate(-0.07 + 0.22 * Math.sin(Math.PI * q) + 0.07 * q);
    form(ctx, kasten(-g / 2 + 0.03 * g, -hh / 2 + 0.04 * g, g, hh), rgba('#0d1036', 0.4 * (1 - q)));
    ctx.beginPath();
    ctx.rect(-g / 2, -hh / 2, g, hh);
    ctx.clip();
    ctx.rotate(0.07 - 0.22 * Math.sin(Math.PI * q) - 0.07 * q);
    const k = mix(0.42, 1, q);
    ctx.scale(k, k);
    ctx.translate(-mix(500, W / 2, q), -H / 2);
    after(ctx);
    ctx.restore();
    ctx.save();
    ctx.translate(mx, my);
    ctx.rotate(-0.07 + 0.22 * Math.sin(Math.PI * q) + 0.07 * q);
    ctx.globalAlpha *= s2(lin(0, 0.14, u)) * (1 - s2(lin(0.14, 0.55, u)));
    ctx.fillStyle = '#efe6cf';
    ctx.fillRect(-g / 2, -hh / 2, g, hh);
    ctx.restore();
  },
});
const blattrueck = () => art('C blattrueck', 1400, 1900, (c) => { // die Rückseite des Angebots: gedruckte Zeilen, ein Kasten, zwei Falze
  form(c, [[0, 40], [1400, 0], [1370, 1870], [40, 1900]], '#e2d6c4', sh(0, 0, 1100, 1300, '#fffaf0', 0.8), sh(1400, 1900, 800, 900, '#7f76a8', 0.7));
  form(c, kasten(150, 190, 640, 60), '#5a5590');
  form(c, kasten(150, 280, 380, 26), rgba('#5a5590', 0.6));
  for (let i = 0; i < 13; i++) { const y = 420 + i * 62; form(c, kasten(150, y, 560 + 130 * ((i * 7) % 4) / 3, 18), rgba('#6d6699', 0.6)); form(c, kasten(1050, y, 180, 18), rgba('#6d6699', 0.6)); }
  Object.assign(c, { strokeStyle: '#5a5590', lineWidth: 10 }); c.strokeRect(150, 1300, 1080, 260);
  form(c, kasten(200, 1380, 420, 34), rgba('#5a5590', 0.8)); form(c, kasten(860, 1360, 320, 130), P.g3);
  for (const y of [640, 1250]) form(c, kasten(6, y, 1384, 70), null, sh(0, y, 0, y + 70, '#8d84ae', 0.4));
}, 0.8);
/** Ein Blatt Papier segelt dicht vor der Linse von links oben nach rechts unten, hinter ihm steht das neue Bild */
export const blattfall = ({ lead, dur }) => ({
  k: 'fn', lead, dur,
  fn(ctx, u, before, after) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const v = 0.6 * u + 0.4 * s2(u);
    const [x, y] = [mix(-1080, 3000, v), 520 + 60 * Math.sin(v * 5)];
    const a = -0.32 + 0.5 * v;
    const [dx, dy] = [-Math.sin(a) * 1400, Math.cos(a) * 1400];
    before(ctx);
    klipp(ctx, [[-60, -300], [x - dx, y - dy], [x + dx, y + dy], [-60, H + 300]], (c) => after(c));
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(a);
    ctx.drawImage(blattrueck(), -700, -950, 1400, 1900);
    ctx.restore();
  },
});
/** Eine riesige Münze rollt durchs Bild und nimmt es mit */
export const muenzwisch = ({ lead, dur }) => ({
  k: 'fn', lead, dur,
  fn(ctx, u, before, after) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const v = 0.5 * u + 0.5 * s2(u);
    const r = 900;
    const x = mix(-r - 40, W + r + 40, v);
    before(ctx);
    klipp(ctx, kasten(-60, -60, x + 60, H + 120), (c) => after(c));
    ctx.save();
    ctx.translate(x, 540);
    ctx.rotate(((x + r) / r) * 0.8);
    ctx.drawImage(art('C grosse muenze', 1840, 1840, (c) => {
      c.translate(920, 920);
      form(c, kreis(0, 0, 900), P.g3, sh(-800, -800, 200, 200, P.g1, 0.9), sh(800, 800, 0, 0, P.g5, 0.75));
      form(c, kreis(0, 0, 790), P.g2, sh(700, 700, -200, -200, P.g4, 0.7), sh(-700, -700, 0, 0, P.g0, 0.6));
      for (let i = 0; i < 72; i++) { const a = (i / 72) * TAU; strich(c, [[815 * Math.cos(a), 815 * Math.sin(a)], [878 * Math.cos(a), 878 * Math.sin(a)]], P.g4, 14); }
      type(c, '$1', 0, 300, { size: 860, align: 'center', color: P.g4 });
    }, 0.8), -920, -920, 1840, 1840);
    ctx.restore();
  },
});
/** Der gestrichelte Topf aus A bleibt stehen und wächst an seinen Platz in B, das neue Bild geht in seinem Umriss auf und tritt darüber hinaus */
export const topfsog = ({ lead, dur }) => portalImTopf({ lead, dur });
function portalImTopf({ lead, dur }) {
  return {
    k: 'fn', lead, dur,
    fn(ctx, u, before, after, t) {
      if (u <= 0) return before(ctx);
      if (u >= 1) return after(ctx);
      const q = q4(u) * 0.6 + s2(u) * 0.4;
      ctx.save();
      const z = mix(1, 1.42, q);
      ctx.translate(W / 2, mix(0, 40, q));
      ctx.scale(z, z);
      ctx.translate(-W / 2, 0);
      before(ctx);
      ctx.restore();
      const b = mix(775, 3400, q ** 1.5);
      const [x, y] = [960, mix(906, 1700, q ** 1.5)];
      const pfad = (c) => { const [ry, ob] = [0.062 * b, y - 0.52 * b]; c.moveTo(x - b / 2, ob); c.ellipse(x, ob, b / 2, ry * 1.6, 0, Math.PI, TAU); c.bezierCurveTo(x + b / 2, y - 0.18 * b, x + 0.47 * b, y - 0.07 * b, x + 0.42 * b, y); c.lineTo(x - 0.42 * b, y); c.bezierCurveTo(x - 0.47 * b, y - 0.07 * b, x - b / 2, y - 0.18 * b, x - b / 2, ob); c.closePath(); };
      ctx.save();
      ctx.globalAlpha *= s2(lin(0, 0.3, u));
      klipp(ctx, pfad, (c) => after(c));
      ctx.restore();
      ctx.save();
      ctx.globalAlpha *= Math.sin(Math.PI * clamp(u * 1.1)) ** 0.5;
      Object.assign(ctx, { strokeStyle: P.g1, lineWidth: 9, lineCap: 'round' });
      ctx.setLineDash([30, 22]);
      ctx.lineDashOffset = -t * 14;
      ctx.beginPath();
      pfad(ctx);
      ctx.stroke();
      ctx.restore();
    },
  };
}

// ════ 2.18 · die Zapfsäule in der Prärie ════
export const SAEULE = { x: 1180, y: 850 };
const praerie = () => wand('praerie', [1180, 560, 1100], [[0, '#1a2058'], [0.25, '#3c3f8c'], [0.5, '#7d6cae'], [0.75, '#d99a9a'], [1, '#ffd69a']], { grund: 0.18, staerke: 0.3, extra: (x, y) => 0.6 * Math.exp(-(((y - 640) / 200) ** 2)) });
/** Säule, Ursprung unten Mitte, 190 breit, 400 hoch. preis 0..1 = Füllung der Anzeige · schlauch = Zapfpistole hängt */
export function saeule(c, { anzeige = 0.3, cyan = 0 } = {}) {
  form(c, rund(-120, -24, 240, 30, 6), '#6c6496', sh(0, -24, 0, 0, '#d8cdea', 0.7));
  form(c, rund(-95, -400, 190, 384, 20), '#d9c6b4', sh(-95, -400, 40, -200, '#fffaf0', 0.8), sh(100, 0, 0, -120, '#7f6a92', 0.8));
  form(c, rund(-95, -400, 190, 62, 20), P.g3, sh(0, -400, 0, -345, P.g1, 0.8));
  form(c, rund(-72, -318, 144, 104, 10), '#1c2156', sh(0, -318, 0, -230, '#3e4a98', 0.6));
  type(c, 'PRICE', 0, -286, { size: 27, font: 'sans', weight: 700, sp: 3, align: 'center', color: '#c8d2ff' });
  form(c, rund(-58, -274, 116, 40, 6), '#0f1238');
  form(c, rund(-53, -269, Math.max(8, 106 * anzeige), 30, 4), P.g2, sh(-53, 0, 40, 0, P.g0, 0.7));
  form(c, rund(-60, -190, 120, 130, 10), '#b9a4ac', sh(-60, -190, 40, -80, '#f0e4dc', 0.6));
  strich(c, spline([[92, -300], [150, -290], [166, -170], [140, -60], [108, -110], [112, -210]], 30), '#2a2650', 15);
  form(c, [[96, -240], [128, -236], [126, -196], [100, -190]], '#4a3f70', sh(96, 0, 120, 0, '#cbb6d8', 0.7));
  if (cyan > 0) form(c, rund(-95, -400, 190, 384, 20), null, sh(-130, -300, 40, -180, P.c1, 0.75 * cyan));
}
const taschenlampe = (c) => { form(c, rund(-10, -17, 104, 34, 9), '#3a4290', sh(0, -17, 0, 6, '#b9c8ff', 0.7)); form(c, [[84, -20], [122, -34], [122, 34], [84, 20]], '#4c57a8', sh(0, -30, 0, 10, '#dfe8ff', 0.8)); form(c, oval(122, 0, 9, 34), P.c0); };
/** licht 0..1 = die Taschenlampe trifft die Säule · anL 0..1 = Dachlicht · geht = noch zu gehen (px) */
export function tankstelle(ctx, t, cam, { licht = 1, anL = 1, geht = 0, ph = 0, nah = 0 } = {}) {
  layer(ctx, cam, 0.15, (c) => { c.drawImage(praerie(), -290, -210); for (let i = 0; i < 5; i++) { const x = -300 + ((i * 560 + t * 7) % 2700); form(c, oval(x, 210 + 74 * (i % 3), 300, 13), rgba('#ffe0c0', 0.32)); } });
  layer(ctx, cam, 0.45, (c) => { form(c, [[-400, 700], [300, 684], [900, 696], [1500, 680], [2400, 698], [2400, 1300], [-400, 1300]], '#5b4f8e', sh(0, 676, 0, 760, '#e3a59c', 0.7)); for (let i = 0; i < 9; i++) { const x = -160 + i * 270; strich(c, [[x, 690], [x, 610]], '#4a3f7c', 5); strich(c, [[x - 20, 622], [x + 20, 622]], '#4a3f7c', 4); if (i) strich(c, spline([[x - 270, 624], [x - 135, 640], [x, 624]], 20), rgba('#4a3f7c', 0.7), 2.5); } });
  layer(ctx, cam, 1, (c) => {
    form(c, [[-500, 770], [700, 744], [1500, 748], [2500, 776], [2500, 1500], [-500, 1500]], '#3c3a7e', sh(0, 740, 0, 860, '#c99aa0', 0.6), sh(0, 1100, 0, 900, '#1c1d58', 0.6));
    const w = wuerfel('C gras', 218, 400);
    for (let i = 0; i < 120; i++) { const [x, y] = [-300 + 2600 * w[i], 780 + 270 * w[100 + i] ** 1.4]; const h = 18 + 46 * w[200 + i] * (y - 720) / 200; const b = 6 * Math.sin(t * 1.4 + x * 0.01); form(c, [[x - 5, y], [x + 5, y], [x + b + 12 * (w[300 + i] - 0.5), y - h]], i % 2 ? '#7d6aa6' : '#e0a78e'); }
    const { x, y } = SAEULE;
    form(c, [[620, y - 30], [1760, y - 30], [1940, y + 74], [470, y + 74]], '#8f7fae', sh(x, y - 40, x + 420, y + 40, '#ffe9c4', 0.75 * anL));
    for (const px of [760, 1610]) { form(c, kasten(px, 300, 34, 540), '#7a6da6', sh(px + (px < x ? 34 : 0), 0, px + (px < x ? 0 : 34), 0, '#ffe3b4', 0.8)); }
    if (anL > 0) { c.save(); c.globalAlpha *= 0.34 * anL; form(c, [[800, 300], [1590, 300], [1780, y + 20], [590, y + 20]], '#ffe9b4'); c.restore(); halo(c, x, 330, 620, P.amber, 0.6 * anL, { flat: 0.5 }); }
    form(c, kasten(640, 212, 1100, 92), '#4c4590', sh(640, 212, 640, 270, '#d7bfe0', 0.7), sh(0, 304, 0, 270, '#ffdf9c', 0.7 * anL));
    form(c, kasten(700, 300, 980, 14), '#fff3cc');
    form(c, [[x - 70, y], [x + 90, y], [x + 330, y + 70], [x + 90, y + 74]], rgba('#241f56', 0.45));
    const cx = 560 - geht;
    if (licht > 0) { c.save(); c.globalAlpha *= 0.55 * licht; form(c, [[cx + 178, y - 268], [x - 60, y - 408], [x - 60, y - 20], [cx + 178, y - 242]], P.c1, sh(x, 0, cx + 200, 0, P.c0, 0.3)); c.restore(); }
    scaled(c, x, y, 1.02, (q) => saeule(q, { cyan: licht }));
    if (licht > 0) halo(c, x - 60, y - 210, 330, P.c2, 0.55 * licht);
    schatten(c, cx, y + 14, 480, -210, 50, '#241f56', 0.45);
    kiArme(c, 'claude', cx, y + 14, 480, { t, l: 0.4, r: 1, turn: 0.75, rechts: armMix(ARM.haengt, [[190, -640], [320, -690], 0], lin(0, 0.3, licht)), haltR: (q) => { q.save(); q.translate(34, 0); q.rotate(-0.03 + 1.2 * (1 - lin(0, 0.3, licht))); q.scale(1.35, 1.35); taschenlampe(q); q.restore(); }, ph, amp: s2(lin(0, 40, geht)), tilt: 0.05 });
  });
}

// ════ 2.19 · der goldene Schlauch hinter der Säule ════
/** Ein namenloses Amtsgebäude, Ursprung unten Mitte, b breit */
export const amt = (c, b, i = 0) => {
  const h = b * 0.42;
  form(c, kasten(-b / 2, -b * 0.06, b, b * 0.06), '#8d84bc', sh(0, -b * 0.06, 0, 0, '#efe6f6', 0.8));
  form(c, kasten(-b * 0.45, -h, b * 0.9, h - b * 0.06), '#5d5798');
  for (let k = 0; k < 6; k++) form(c, kasten(-b * 0.42 + k * b * 0.157, -h, b * 0.075, h - b * 0.06), '#cbbfdc', sh(-b * 0.42 + k * b * 0.157, 0, -b * 0.36 + k * b * 0.157, 0, '#fff6e8', 0.85));
  form(c, kasten(-b * 0.49, -h - b * 0.07, b * 0.98, b * 0.075), '#b3a7d0', sh(0, -h - b * 0.07, 0, -h, '#fff3e4', 0.8));
  if (i % 2) form(c, [[-b * 0.49, -h - b * 0.07], [b * 0.49, -h - b * 0.07], [0, -h - b * 0.24]], '#9f93c6', sh(-b * 0.3, -h - b * 0.2, b * 0.2, -h, '#fff3e4', 0.75));
  else form(c, kasten(-b * 0.36, -h - b * 0.13, b * 0.72, b * 0.065), '#9f93c6', sh(0, -h - b * 0.14, 0, -h - b * 0.07, '#fff3e4', 0.75));
};
/** Goldschlauch entlang p, u 0..1 = wie weit er schon Gold führt, puls = Wülste, die hindurchlaufen */
export function schlauch(c, p, breit, u, t, { puls = 5, leer = '#5a4a72' } = {}) {
  strich(c, p.map(([x, y]) => [x + breit * 0.12, y + breit * 0.3]), rgba('#1a184a', 0.4), breit * 1.15);
  strich(c, p, leer, breit);
  strich(c, p.map(([x, y]) => [x - breit * 0.1, y - breit * 0.2]), rgba('#c9b4d8', 0.5), breit * 0.2);
  const n = Math.round((p.length - 1) * clamp(u)) + 1;
  if (n > 1 && u > 0) {
    strich(c, p.slice(0, n), P.g4, breit);
    strich(c, p.slice(0, n), P.g3, breit * 0.84);
    strich(c, p.slice(0, n).map(([x, y]) => [x - breit * 0.08, y - breit * 0.16]), P.g1, breit * 0.26);
    for (let i = 0; i < puls; i++) { // Schwälle: der Schlauch wird an der Stelle dicker, an beiden Enden läuft das aus
      const v = (i / puls + t * 0.32) % 1;
      const g = Math.sin(Math.PI * v) ** 0.6 * lin(0, 0.12, u - v);
      if (g <= 0.02) continue;
      const z = v * (p.length - 1);
      const k = Math.min(p.length - 2, Math.floor(z));
      const [x, y] = [mix(p[k][0], p[k + 1][0], z - k), mix(p[k][1], p[k + 1][1], z - k)];
      const w = Math.atan2(p[k + 1][1] - p[k][1], p[k + 1][0] - p[k][0]);
      form(c, oval(x, y, breit * mix(0.5, 1.15, g), breit * mix(0.4, 0.68, g), w), P.g3, sh(x - breit * 0.3, y - breit * 0.6, x + breit * 0.1, y + breit * 0.35, P.g1, 0.95));
    }
  }
}
export const PREISE = { reihen: [470, 580, 690] };
/** gold = [Quellen 0..1], an(i) = Zeile i leuchtet, billig(i) 0..1 = ihr Preis sinkt · share = [Jahr, Billion, Satz] */
export function preistafel(ctx, t, cam, { gold = 1, an = () => 0, billig = () => 0, share = [1, 1, 1] } = {}) {
  layer(ctx, cam, 0.15, (c) => c.drawImage(praerie(), -290, -210));
  layer(ctx, cam, 0.55, (c) => {
    form(c, [[-400, 716], [900, 700], [2400, 712], [2400, 1300], [-400, 1300]], '#5b4f8e', sh(0, 690, 0, 780, '#e3a59c', 0.7));
    [[1290, 740, 300], [1560, 732, 260], [1800, 742, 310], [2040, 734, 250], [1070, 730, 210]].forEach(([x, y, b], i) => { form(c, [[x - b / 2, y], [x + b / 2, y], [x + b * 0.3, y + 40], [x - b * 0.8, y + 40]], rgba('#2a2560', 0.35)); c.save(); c.translate(x, y); amt(c, b * 0.98, i); c.restore(); });
  });
  layer(ctx, cam, 1, (c) => {
    form(c, [[-500, 800], [2500, 790], [2500, 1500], [-500, 1500]], '#3c3a7e', sh(0, 780, 0, 900, '#b98a9c', 0.55), sh(0, 1100, 0, 920, '#1c1d58', 0.6));
    form(c, [[120, 850], [800, 850], [930, 930], [260, 930]], rgba('#201d54', 0.5));
    const ende = [830, 846];
    const quellen = [[1330, 772, 0], [1590, 764, 1], [1820, 774, 2], [2060, 766, 3], [1120, 762, 4]];
    quellen.forEach(([x, y, i]) => schlauch(c, spline([[x, y - 20], [x - 10, y + 40 + i * 12], [mix(x, 1000, 0.6), 880 + i * 8], [1000, 868 + i * 3], ende], 44), 20, lin(0.05 * i, 0.6 + 0.05 * i, gold), t + i * 0.7, { puls: 3 }));
    schlauch(c, spline([[1010, 872], [900, 862], [780, 852], [700, 820]], 24), 46, lin(0.55, 0.85, gold), t, { puls: 2 });
    // die Tafel
    for (const x of [200, 690]) form(c, kasten(x, 760, 46, 100), '#7a6da6', sh(x, 0, x + 40, 0, '#efe0ee', 0.7));
    form(c, rund(96, 66, 720, 712, 30), '#cdbfd8', sh(96, 66, 500, 500, '#fffaf0', 0.8), sh(820, 780, 560, 500, '#7d6ea6', 0.7));
    form(c, rund(118, 88, 676, 668, 20), '#242a6c', sh(118, 88, 600, 700, '#4a549e', 0.6));
    type(c, '2026', 156, 176, { size: 78, color: P.cream, a: share[0] });
    type(c, 'ABOUT $1 TRILLION', 156, 262, { size: 80, color: P.g1, a: share[1] });
    ['MAKES OIL, GAS', 'AND COAL CHEAPER'].forEach((z, i) => type(c, z, 158, 316 + i * 40, { size: 32, font: 'sans', weight: 700, sp: 4, color: P.cream, a: share[2] }));
    ['OIL', 'GAS', 'COAL'].forEach((name, i) => {
      const y = PREISE.reihen[i];
      const u = an(i);
      form(c, rund(146, y - 74, 620, 96, 12), '#171b50', ...(u > 0 ? [sh(146, 0, 560, 0, stufe('#171b50', '#6a4f7c', u), 0.8)] : []));
      type(c, name, 176, y, { size: 80, color: mixHex('#8a86c0', '#fff3cc', Math.round(u * 8) / 8) });
      const lang = mix(320, 130, billig(i));
      form(c, rund(416, y - 56, 326, 60, 8), '#0f1238');
      form(c, rund(416, y - 56, lang, 60, 8), stufe('#7468b4', P.g2, u), sh(0, y - 56, 0, y, stufe('#a49fc4', P.g0, u), 0.6));
      if (u > 0.05) { const px = 416 + lang + 26; form(c, [[px + 28, y - 48], [px + 28, y - 4], [px, y - 26]], rgba(P.g1, u * (1 - lin(0.85, 1, billig(i)) * 0.4))); }
    });
    schatten(c, 930, 836, 300, 200, 40, '#241f56', 0.4);
    kiArme(c, 'claude', 930, 836, 310, { t, l: 0.7, r: 1, turn: mix(0.7, -0.7, lin(0.5, 0.8, gold)), links: armMix(ARM.haengt, ARM.zeigt, lin(0.55, 0.8, gold)), rechts: ARM.huefte });
  });
}

// ════ 2.20 · dieselben Schläuche, umgesteckt: Briefkästen voller Geld ════
export const KAESTEN = [560, 760, 960, 1160, 1360];
const schein = (c, x, y, w, g = 1) => { c.save(); c.translate(x, y); c.rotate(w); form(c, rund(-46 * g, -25 * g, 92 * g, 50 * g, 5 * g), '#e9e2b8', sh(-46 * g, -25 * g, 30 * g, 20 * g, '#fffbe2', 0.8)); form(c, rund(-38 * g, -18 * g, 76 * g, 36 * g, 3 * g), '#a8bf96'); form(c, kreis(0, 0, 13 * g), '#f3efd0'); type(c, '$', 0, 9 * g, { size: 27 * g, font: 'sans', weight: 700, align: 'center', color: '#4f6a50' }); c.restore(); };
/** gesteckt 0..1 = Claude steckt den Schlauch um · voll(i) 0..1 = Briefkasten i · teuer 0..1 = Anzeige der Säule · greift = du nimmst deins */
export function geldstrasse(ctx, t, cam, { gesteckt = 1, voll = () => 0, teuer = 0, greift = 0, rest = 0 } = {}) {
  layer(ctx, cam, 0.15, (c) => c.drawImage(praerie(), -290, -210));
  layer(ctx, cam, 0.6, (c) => {
    form(c, kasten(-400, 690, 2800, 700), '#6a5c9c', sh(0, 690, 0, 780, '#e3a59c', 0.6));
    [[430, 230, '#5a5aa6'], [720, 250, '#6b5596'], [1010, 235, '#4f5fa6'], [1300, 250, '#64569c'], [1580, 230, '#5a5aa6'], [140, 240, '#6b5596']].forEach(([x, b, f], i) => {
      form(c, kasten(x - b / 2, 500, b, 200), f, sh(x + b / 2, 0, x - b / 4, 0, '#e9b7a6', 0.6));
      form(c, [[x - b / 2 - 18, 506], [x + b / 2 + 18, 506], [x + b * 0.2, 390], [x - b * 0.2, 390]], '#3c3a80', sh(x + b / 2, 390, x, 506, '#c98f9e', 0.6));
      for (const k of [-0.3, 0.08]) form(c, kasten(x + k * b, 548, b * 0.2, 56), '#ffe0a0', sh(0, 604, 0, 560, P.amber, 0.6));
      form(c, kasten(x + 0.32 * b, 590, 34, 110), '#34316e');
    });
  });
  layer(ctx, cam, 1, (c) => {
    form(c, kasten(-500, 812, 3200, 700), '#8a7cb4', sh(0, 812, 0, 870, '#f0c6b4', 0.7), sh(0, 1080, 0, 900, '#3a3880', 0.7));
    form(c, kasten(-500, 936, 3200, 400), '#3f3e86', sh(0, 936, 0, 990, '#7f74b4', 0.6));
    const haupt = spline([[-160, 900], [120, 884], [300, 830], [420, 800], [500, 846], [700, 862], [1000, 858], [1420, 862]], 90);
    schlauch(c, haupt, 38, gesteckt, t, { puls: 8 });
    // der dünne Rest
    schlauch(c, spline([[1420, 862], [1520, 880], [1640, 906], [1800, 900], [2100, 880]], 30), 12, rest, t, { puls: 2 });
    KAESTEN.forEach((x, i) => {
      const u = voll(i);
      schlauch(c, spline([[x - 60, 858], [x - 30, 850], [x - 4, 812], [x, 740]], 20), 18, gesteckt * lin(0, 0.25, u) , t + i, { puls: 1 });
      form(c, [[x - 20, 850], [x + 20, 850], [x + 110, 886], [x + 60, 890]], rgba('#2a2766', 0.4));
      form(c, kasten(x - 13, 690, 26, 162), '#7a6190', sh(x + 13, 0, x - 8, 0, '#e8c4c0', 0.7));
      // Scheine quellen heraus
      for (let k = 0; k < 6; k++) { const v = s2(lin(0.2 + k * 0.12, 0.45 + k * 0.12, u)); if (v > 0) schein(c, x + 62 + [10, 30, -4, 44, 22, 58][k] * v, 664 - [10, 34, 52, 8, 74, 44][k] * v, [-0.3, 0.2, -0.7, 0.5, -0.1, 0.8][k] + 0.05 * Math.sin(t * 2 + k), 0.95 * lin(0, 0.3, v)); }
      form(c, (q) => { q.moveTo(x - 80, 700); q.lineTo(x - 80, 632); q.arc(x - 34, 632, 46, Math.PI, 1.5 * Math.PI); q.lineTo(x + 34, 586); q.arc(x + 34, 632, 46, 1.5 * Math.PI, TAU); q.lineTo(x + 80, 700); q.closePath(); }, i === 2 ? '#e0a63c' : '#5b68b8', sh(x + 40, 586, x - 40, 690, i === 2 ? '#ffe9ac' : '#dbe2ff', 0.75), sh(x - 90, 700, x - 20, 640, i === 2 ? '#8a5a2a' : '#2c3480', 0.7));
      form(c, (q) => { q.moveTo(x + 46, 698); q.lineTo(x + 46, 640); q.arc(x + 60, 634, 16, Math.PI, TAU); q.lineTo(x + 78, 698); q.closePath(); }, '#1b1c52');
      const flagge = s2(lin(0.7, 1, u)); // Fähnchen klappt hoch
      c.save(); c.translate(x - 40, 660); c.rotate(mix(1.5, 0, flagge)); form(c, kasten(-5, -74, 10, 76), P.g3); form(c, kasten(-5, -76, 44, 28), P.g2, sh(0, -76, 0, -48, P.g0, 0.7)); c.restore();
    });
    // Claude hat den dicken Schlauch in den Händen
    schatten(c, 290, 880, 470, 190, 40, '#2a2766', 0.4);
    kiArme(c, 'claude', 290, 880, 470, { t, l: 0.5, r: 1, turn: 0.7, links: armMix(ARM.haengt, [[150, -610], [10, -560], 0.4], 1), rechts: [[190, -640], [250, -560], 0.3], tilt: 0.06 * Math.sin(t * 2) });
    const griff = spline([[196, 700], [270, 706], [350, 700], [402, 716], [440, 770]], 24);
    schlauch(c, griff, 38, 0, t);
    if (gesteckt > 0.02) { c.save(); c.globalAlpha *= lin(0.02, 0.2, gesteckt); schlauch(c, griff, 38, 1, t, { puls: 2 }); c.restore(); }
    // du holst deins
    const dx = 1070 + 260 * (1 - greift);
    schatten(c, dx, 884, 430, 150, 36, '#2a2766', 0.4);
    if (greift > 0.98) personS(c, dx, 884, 430, { t, flip: true, look: LOOK.yellow, arms: 'open', act: 0.75, nod: 0.1, l: 1, r: 0.6 }); else personS(c, dx, 884, 430, { t, flip: true, look: LOOK.yellow, arms: 'down', ph: -(260 * (1 - greift)) / (STRIDE * 430), amp: s2(lin(0.98, 0.8, greift)), l: 1, r: 0.6 });
    // die Säule rechts, erst danach wird sie teurer
    form(c, [[1690, 850], [1850, 850], [1980, 900], [1800, 906]], rgba('#2a2766', 0.4));
    scaled(c, 1760, 866, 1.28, (q) => saeule(q, { anzeige: mix(0.24, 0.96, teuer) }));
  });
}

// ════ 2.21, 2.22 · von ganz unten aus dem dritten Topf hinauf ════
export const LUKE = [960, 450, 372];
/** tropft 0..1 = das dünne Gold · staub 0..1 · blick 0..1 = sie sehen sich an, zuckt 0..1 = Achseln */
export function topfgrund(ctx, t, cam, { tropft = 1, staub = 0, zuckt = 0, da = 1 } = {}) {
  const [x, y, r] = LUKE;
  layer(ctx, cam, 1, (c) => {
    c.drawImage(memo('C topfgrund', () => plate(2500, 1500, (px, py) => { const d = Math.hypot((px - 290 - x) / 1.06, py - 210 - y); return clamp(0.95 - 0.8 * lin(r, r + 760, d) ** 0.7); }, [[0, '#1d1c56'], [0.35, '#40387e'], [0.7, '#94709c'], [1, '#f0c090']], { grain: 0.28, seed: 221 })), -290, -210);
    // die gestrichelte Wand läuft in Ringen und Strahlen auf die Öffnung zu
    Object.assign(c, { strokeStyle: rgba('#fff0c8', 0.75), lineCap: 'round' });
    [[1.0, 11], [1.42, 10], [2.02, 13]].forEach(([k, l], i) => { c.lineWidth = l; c.setLineDash([l * 4.5, l * 3.4]); c.lineDashOffset = -t * 10 * (i % 2 ? 1 : -1); c.beginPath(); c.ellipse(x, y + (k - 1) * 60, r * k * 1.03, r * k * 0.98, 0, 0, TAU); c.stroke(); });
    c.setLineDash([]);
    klipp(c, kreis(x, y, r - 4), (q) => {
      q.drawImage(praerie(), -290, -330);
      halo(q, x + 60, y - 220, 400, '#fff0c8', 0.6);
      const o = { t, l: 0.6, r: 0.9 };
      const h = 860;
      [['gemini', -238, 0.62, 0.17], ['claude', 0, 0.1, 0], ['astra', 238, -0.62, -0.17]].forEach(([wer, dx, dreh, neigt], i) => {
        const yy = y + r + 420 + Math.abs(dx) * -0.05 + 420 * (1 - xo(lin(0.12 * i, 0.12 * i + 0.76, da)));
        q.save(); q.translate(x + dx, yy); q.rotate(neigt); kiArme(q, wer, 0, 0, h * 0.94, { ...o, t: t + i, nod: -0.7, turn: mix(-dreh * 0.3, dreh, zuckt), tilt: 0.16 * zuckt * (i - 1), links: armMix(ARM.haengt, ARM.zuckt, zuckt), rechts: armMix(ARM.haengt, ARM.zuckt, zuckt) }); q.restore();
      });
    });
    c.strokeStyle = '#e7d3c8'; c.lineWidth = 15; c.setLineDash([64, 44]); c.beginPath(); c.arc(x, y, r, 0, TAU); c.stroke(); c.setLineDash([]);
    // der dünne Schlauch über dem Rand, daraus das bisschen Gold
    const sp = spline([[1420, -160], [1360, 40], [1290, 130], [1216, 190], [1180, 262]], 30);
    schlauch(c, sp, 26, 0, t);
    if (tropft > 0) { c.save(); c.globalAlpha *= lin(0, 0.35, tropft); schlauch(c, sp, 26, 1, t, { puls: 2 }); c.restore(); }
    for (let i = 0; i < 5; i++) { // Tropfen fallen auf uns zu und werden größer
      const v = (i / 5 + t * 0.55) % 1;
      const da5 = lin(i / 5, i / 5 + 0.2, tropft);
      if (da5 <= 0) continue;
      const [px, py] = [mix(1180, 1010, v), mix(276, 980, v ** 1.7)];
      tropfen(c, px, py, mix(34, 150, v ** 1.6), { schein: 0.7, a: Math.min(1, (1 - v) * 8, v * 12) * da5 });
    }
    form(c, oval(1000, 1046, 330, 44), P.g3, sh(1000, 1000, 1000, 1070, P.g1, 0.9));
    halo(c, 1000, 1030, 420, P.amber, 0.45, { flat: 0.4 });
    if (staub > 0) { // Staub weht über den Rand und durchs Leere
      const w = wuerfel('C staub', 222, 200);
      c.save();
      const al = c.globalAlpha;
      for (let i = 0; i < 46; i++) { const v = (w[i] + t * (0.16 + 0.12 * w[i + 50])) % 1; const a = v * 5 + i; const px = mix(-100, 2050, v); const py = 200 + 640 * w[i + 100] + 90 * Math.sin(a); c.globalAlpha = al * staub * 0.75 * Math.sin(Math.PI * v); c.fillStyle = i % 3 ? '#e9d3cf' : '#fff0d8'; c.beginPath(); c.ellipse(px, py, 6 + 13 * w[i + 150], 4 + 5 * w[i + 150], a * 0.2, 0, TAU); c.fill(); }
      c.restore();
    }
  });
}

// ════ 2.23, 2.24 · der Hahn schließt sich doch, nur langsam ════
export const MUENDUNG = [1390, 622, 380];
/** dreh = Winkel des Rads · strahl 0..1 · pegel = Wasserlinie (px) · angst 0..1 = sie ziehen die Füße hoch */
export function mahlrad(ctx, t, cam, { dreh = 0, strahl = 1, pegel = 850, angst = 0, zaehlt = 0 } = {}) {
  fliesenrand(ctx, t, cam, {
    pegel,
    schrift: (c, unter) => { if (unter) return; halo(c, 700, 250, 900, '#c9d6ff', 0.4); form(c, kasten(-260, 496, 1560, 34), rgba('#101a52', 0.35)); },
    davor: (c) => {
      halo(c, 1390, pegel, 260, '#dfe9ff', 0.5 * strahl, { flat: 0.3 });
      for (let i = 0; i < 4; i++) { const v = (i / 4 + t * 0.7) % 1; c.strokeStyle = rgba('#e6f0ff', 0.75 * (1 - v)); c.lineWidth = 6 * (1 - v) + 1; c.beginPath(); c.ellipse(1390, pegel + 8, 40 + 330 * v, 8 + 34 * v, 0, 0, TAU); c.stroke(); }
    },
  });
  layer(ctx, cam, 1, (c) => {
    klipp(c, kasten(-300, -400, 2600, pegel + 410), (q) => hahn(q, ...MUENDUNG, { auf: strahl, t, dreh, fall: pegel - MUENDUNG[1] + 12, rohr: 2100 }));
    const k = MUENDUNG[2] / 100;
    const sitz = MUENDUNG[1] - 57 * k;
    [['gemini', 380, 0.5, 0.1], ['claude', 660, 0.3, 0.8], ['astra', 930, 0.7, 0.5]].forEach(([wer, x, dreh0, ph], i) => { // sie sitzen auf dem Rohr und lassen die Beine baumeln
      const h = 400;
      const hebt = angst * (0.8 + 0.2 * Math.sin(t * 3 + i));
      form(c, rund(x - 60, sitz + 40, 130, 54, 20), rgba('#2a2050', 0.35));
      kiArme(c, wer, x, sitz + h * 0.215 - 26 * hebt, h, { t: t + ph, sit: 1, l: 1, r: 0.5, turn: mix(dreh0, [0.7, 0, -0.7][i], angst), nod: -0.6 * angst, links: armMix([[150, -590], [170, -440], 1.4], ARM.zuckt, i === 2 ? angst : 0), rechts: armMix([[150, -590], [170, -440], 1.4], i === 0 ? ARM.zeigt : ARM.weit, i === 1 ? 0 : 0.7 * angst), tilt: 0.05 * Math.sin(t * 1.4 + i) });
    });
  });
}

// ════ 2.25, 2.27 bis 2.32 · die Schiefertafel und drei Jahreszahlen ════
/** Kreidestriche: Punkte in 0..1 × 0..1 (Breite, Höhe) einer Ziffer */
const ZIFFER = {
  2: [[[0.08, 0.26], [0.2, 0.06], [0.52, 0.0], [0.84, 0.14], [0.86, 0.36], [0.6, 0.62], [0.06, 0.99]], [[0.06, 0.99], [0.5, 0.96], [0.96, 0.97]]],
  0: [[[0.5, 0.0], [0.2, 0.08], [0.02, 0.34], [0.03, 0.68], [0.22, 0.94], [0.52, 1.0], [0.82, 0.92], [0.98, 0.66], [0.97, 0.32], [0.8, 0.07], [0.5, 0.0]]],
  5: [[[0.9, 0.02], [0.5, 0.03], [0.17, 0.02]], [[0.17, 0.02], [0.14, 0.24], [0.1, 0.46]], [[0.1, 0.46], [0.42, 0.36], [0.76, 0.42], [0.94, 0.66], [0.8, 0.92], [0.46, 1.0], [0.06, 0.88]]],
  6: [[[0.82, 0.06], [0.5, 0.06], [0.2, 0.3], [0.05, 0.62], [0.16, 0.92], [0.5, 1.0], [0.86, 0.88], [0.94, 0.66], [0.76, 0.46], [0.44, 0.44], [0.1, 0.66]]],
  3: [[[0.1, 0.12], [0.4, 0.0], [0.78, 0.06], [0.84, 0.28], [0.62, 0.45], [0.36, 0.47]], [[0.36, 0.47], [0.72, 0.5], [0.94, 0.72], [0.8, 0.94], [0.44, 1.0], [0.06, 0.88]]],
};
const zahlwege = (text) => memo(`C zahl ${text}`, () => { // alle Züge hintereinander, 1 = Höhe der Ziffern
  const zuege = [...text].flatMap((z, i) => ZIFFER[z].map((p) => ({ i, p: spline(p, 72).map(([x, y]) => [i * 0.84 + x * 0.66, y - 1]) })));
  let l = 0;
  for (const z of zuege) { z.von = l; z.lang = z.p.slice(1).reduce((m, q, k) => m + Math.hypot(q[0] - z.p[k][0], q[1] - z.p[k][1]), 0); l += z.lang; z.bis = l; }
  return { zuege, l };
});
const kreidestrich = (c, p, breit, farbe, a) => { // Kern, rauer Rand, Krümel: das Korn hängt an der Stelle im Strich, nicht an der Zeit
  const w = wuerfel('C kreidekorn', 1131, 1600);
  strich(c, p, rgba(farbe, 0.2 * a), breit * 1.35);
  strich(c, p, rgba(farbe, 0.94 * a), breit * 0.86);
  const korn = (n, saat, weite, gross, fuell) => {
    c.beginPath();
    p.forEach(([x, y], i) => {
      const [nx, ny] = p[Math.min(i + 1, p.length - 1)];
      for (let k = 0; k < n; k++) {
        const z = (i * n + k) * 4 + saat;
        const [u, v, r] = [w[z % 1600], 2 * w[(z + 1) % 1600] - 1, w[(z + 2) % 1600]];
        const l = Math.hypot(nx - x, ny - y) || 1;
        const q = weite(v) * breit;
        const [gx, gy] = [mix(x, nx, u) - ((ny - y) / l) * q, mix(y, ny, u) + ((nx - x) / l) * q];
        const g = breit * gross * (0.35 + r);
        c.moveTo(gx + g, gy); c.ellipse(gx, gy, g, g * 0.6, w[(z + 3) % 1600] * 3, 0, TAU);
      }
    });
    c.fillStyle = fuell; c.fill();
  };
  korn(p.length > 70 ? 2 : 4, 0, (v) => 0.4 * Math.sign(v) * Math.abs(v) ** 0.6, 0.045, rgba('#5a67a8', 0.55 * a)); // hier schaut der Schiefer durch
  korn(p.length > 70 ? 2 : 4, 577, (v) => 0.47 * Math.sign(v) + 0.1 * v, 0.05, rgba(farbe, 0.85 * a)); // ausgefranster Rand
};
/** Zahl in Kreide, x = links, y = Grundlinie, h = Ziffernhöhe, u 0..1 geschrieben. Gibt die Stelle der Kreide zurück */
export function kreidezahl(c, text, x, y, h, u = 1, { farbe = '#fbf7ea', a = 1, breit = 0.1 } = {}) {
  const { zuege, l } = zahlwege(text);
  const ziel = l * clamp(u);
  let ort = [x + zuege[0].p[0][0] * h, y + zuege[0].p[0][1] * h];
  for (const z of zuege) {
    if (z.von >= ziel) break;
    const n = Math.max(2, Math.ceil(z.p.length * clamp((ziel - z.von) / z.lang)));
    const p = z.p.slice(0, n).map(([px, py]) => [x + px * h, y + py * h]);
    kreidestrich(c, p, h * breit, farbe, a);
    ort = p.at(-1);
  }
  return ort;
}
export const zahlbreite = (text, h) => (text.length * 0.84 - 0.18) * h;
/** Weltmaße der Tafelwand: drei Zahlen, dazwischen dreizehn leere Felder */
export const TAFEL = { h: 240, y: 380, x: [110, 1080, 3790], boden: 832, ki: 420, erste: 1980, schritt: 134 };
const tafelwand = (c, x0, x1, [lx, ly, weit], key) => {
  const p = memo(`C tafel ${key}`, () => plate(1900, 900, (x, y) => clamp(0.3 + 0.46 * Math.exp(-((Math.hypot((x * 2 - 300 - lx) / weit, (y * 2.12 - 1100 - ly) / (weit * 0.8))) ** 2)) + 0.018 * Math.sin(y * 0.012 + 1.4 * Math.sin(x * 0.0033))), [[0, '#232a5e'], [0.3, '#414b8a'], [0.6, '#6673b4'], [0.85, '#98a5da'], [1, '#c9d2f2']], { grain: 0.1, seed: 225 }));
  for (let i = 0, x = x0; x < x1; x += 3798, i++) { c.save(); c.translate(x + 1900, 0); if (i % 2) c.scale(-1, 1); c.drawImage(p, -1900, -1100, 3800, 1910); c.restore(); }
};
const tafelleiste = (c, x0, x1, y) => { form(c, kasten(x0, y, x1 - x0, 26), '#b8a4b4', sh(0, y, 0, y + 20, '#fff0dc', 0.8)); form(c, kasten(x0, y + 26, x1 - x0, 20), rgba('#1b1f52', 0.4)); };
/** Drei KIs vor der leeren Tafel, du reichst Kreide. hat(i) 0..1 = Figur i hebt ihre Kreide · kreisU 0..1 = Gemini zieht einen Probekreis (Mitte KREISORT) */
export const KREISORT = [1664, 494, 120, 120];
export function kreideausgabe(ctx, t, cam, { hat = () => 0, reicht = 0, kreisU = 0 } = {}) {
  layer(ctx, cam, 0.8, (c) => { tafelwand(c, -300, 2400, [900, 260, 1300], 'leer'); tafelleiste(c, -400, 2500, 640); });
  layer(ctx, cam, 1, (c) => {
    form(c, kasten(-400, 800, 2800, 700), '#3b3f86', sh(0, 800, 0, 880, '#aab2e6', 0.6), sh(0, 1100, 0, 900, '#1b1e55', 0.6));
    const [kx, ky, rx, ry] = KREISORT;
    if (kreisU > 0) { const n = Math.max(2, Math.ceil(64 * kreisU)); kreidestrich(c, Array.from({ length: n + 1 }, (_, i) => { const a = -Math.PI / 2 - (i / 64) * TAU; return [kx + rx * Math.cos(a), ky + ry * Math.sin(a)]; }), 32, '#fbf7ea', 1); }
    const a = -Math.PI / 2 - kreisU * TAU;
    [['astra', 800, 0], ['claude', 1080, 2], ['gemini', 1390, 1]].forEach(([wer, x0, i]) => {
      const u = hat(i);
      const s = 540 / 1320;
      const malt = i === 1 ? s2(lin(0, 0.06, kreisU)) : 0;
      const spitze = [kx + rx * Math.cos(a), ky + ry * Math.sin(a)];
      const x = i === 1 ? spitze[0] - mix(196, 178, malt) : x0; // geht mit, damit der Arm nie länger wird als er ist
      schatten(c, x, 862, 540, 170, 44, '#1b1e55', 0.42);
      const zu = [(spitze[0] - x) / s, (spitze[1] - 856) / s];
      const rechts = armMix(armMix(ARM.haengt, [[228, -720], [232, -920], -1.4], u), [[mix(98, zu[0], 0.5) + 34, mix(-752, zu[1], 0.45) + 40], zu, Math.atan2(zu[1] + 752, zu[0] - 98)], malt);
      kiArme(c, wer, x, 856, 540, { t: t + i, l: 0.9, r: 0.6, turn: mix(-0.75, i === 1 ? 0.6 * malt : -0.1, u), nod: malt * 0.4, rechts, haltR: u > 0.05 ? (q) => { q.save(); q.scale(1.5, 1.5); kreide(q); q.restore(); }   : null, talk: 0, ph: i === 1 ? x / 170 : 0, amp: malt * 0.4 * (1 - s2(lin(0.92, 1, kreisU))) });
      kiSchildH(c, wer, x, 856 - 548, 30);
    });
    schatten(c, 400, 880, 600, 190, 44, '#1b1e55', 0.42);
    personS(c, 400, 880, 600, { t, look: LOOK.yellow, arms: 'open', act: mix(0.3, 0.78, reicht), nod: 0.15, l: 0.7, r: 1 });
    // die Schachtel Kreide auf der offenen Hand
    const [bx, by] = [560, mix(540, 446, reicht)];
    for (let i = 0; i < 6; i++) if (i > 2 || hat(i) < 0.05) form(c, rund(bx - 46 + i * 16, by - 40 - 6 * (i % 2), 13, 60, 4), '#fbf7ea', sh(bx - 34 + i * 16, 0, bx - 44 + i * 16, 0, '#b9b2cc', 0.7));
    form(c, rund(bx - 58, by - 6, 118, 54, 7), '#8a6a9c', sh(bx - 58, by, bx + 20, by + 30, '#e8d2ee', 0.7));
  });
}
/** Die lange Wand. schreibt = [Astra, Gemini, Claude] 0..1 · felder 0..1 = die Striche der leeren Jahre · licht 0..1 = Theaterlicht auf den beiden ersten · beugt 0..1 · blick = [..] Kopfdrehung je Figur */
export function jahreswand(ctx, t, cam, { schreibt = [0, 0, 0], felder = 0, licht = 0, beugt = 0, blick = [0, 0, 0], staunt = 0, da = [1, 1, 1], mitte = 0, namen = 1 } = {}) {
  const J = TAFEL;
  layer(ctx, cam, 1, (c) => {
    tafelwand(c, -900, 6400, [900, 260, 1700], 'lang');
    // Fliesenteilung: ein Feld je Jahr
    for (let i = 0; i <= 13; i++) {
      const x = J.erste + i * J.schritt;
      const u = s2(lin(i / 15, i / 15 + 0.12, felder));
      if (u <= 0 || i > 12) continue;
      form(c, rund(x - 54, J.y - J.h * 0.92, 108, J.h * 0.84, 8), rgba('#e6ebff', 0.13 * u));
      c.save(); Object.assign(c, { strokeStyle: rgba('#f1efe4', 0.8 * u), lineWidth: 8, lineCap: 'round' }); c.setLineDash([22, 18]); c.strokeRect(x - 54, J.y - J.h * 0.92, 108, J.h * 0.84); c.restore();
    }
    if (felder > 0) { // eine Kreideklammer über der Strecke
      const [x0, x1, y] = [J.erste - 60, J.erste + 12 * J.schritt + 60, -10];
      const u = s2(lin(0.1, 0.9, felder));
      kreidestrich(c, Array.from({ length: 41 }, (_, i) => [mix(x0, mix(x0, x1, u), i / 40), y]), 18, '#fbf7ea', 0.95);
      kreidestrich(c, [[x0, y], [x0, y + 60]], 18, '#fbf7ea', 0.95);
      if (u > 0.98) kreidestrich(c, [[x1, y], [x1, y + 60]], 18, '#fbf7ea', 0.95);
      c.save(); c.globalAlpha *= sanft(felder, 0.35, 0.7); type(c, '13 YEARS LATER', (x0 + x1) / 2, y - 70, { size: 236, align: 'center', color: '#fff3cc' }); c.restore();
    }
    tafelleiste(c, -1200, 7000, 640);
    form(c, kasten(-1200, 800, 8400, 1400), '#3b3f86', sh(0, 800, 0, 880, '#aab2e6', 0.6), sh(0, 1100, 0, 900, '#1b1e55', 0.6));
    if (licht > 0) { // zwei Scheinwerfer von oben, dazu ein Kranz aus Lampen
      for (const i of [0, 1]) {
        const mx = J.x[i] + zahlbreite('2050', J.h) / 2;
        c.save(); c.globalAlpha *= 0.26 * licht; form(c, [[mx - 60, -520], [mx + 60, -520], [mx + 520, 868], [mx - 520, 868]], '#fff0c0'); c.restore();
        halo(c, mx, J.y - 130, 760, P.amber, 0.5 * licht);
        form(c, oval(mx, 834, 470, 44), rgba('#ffdf9c', 0.42 * licht));
        for (let k = 0; k < 30; k++) { const a = (k / 30) * TAU; const [px, py] = [mx + 445 * Math.sign(Math.cos(a)) * Math.abs(Math.cos(a)) ** 0.5, J.y - 120 + 186 * Math.sign(Math.sin(a)) * Math.abs(Math.sin(a)) ** 0.5]; const an = licht * (0.55 + 0.45 * Math.sin(t * 7 - k * 0.9 + i)); form(c, kreis(px, py, 14 * lin(0, 0.5, licht)), stufe('#8f6126', '#fffbe2', an, 6)); if (k % 2 === 0) halo(c, px, py, 60, P.g2, 0.55 * an); }
      }
    }
    const ort = [0, 1, 2].map((i) => kreidezahl(c, i === 2 ? '2063' : '2050', J.x[i], J.y, J.h, schreibt[i], { farbe: i < 2 && licht > 0 ? stufe('#fbf7ea', '#ffe9a0', licht) : '#fbf7ea' }));
    ['astra', 'gemini', 'claude'].forEach((wer, i) => {
      if (da[i] <= 0) return;
      const breit = zahlbreite('2050', J.h);
      const u = schreibt[i];
      const mal = u > 0 && u < 1 ? 1 : 0;
      const laeuft = clamp(u);
      const x = mix(J.x[i] + mix(-150, breit - 210, laeuft), J.x[i] + breit * 0.5, i < 2 ? mitte : 0);
      const h = J.ki;
      const s = h / 1320;
      const zu = [(ort[i][0] - x) / s, (ort[i][1] - J.boden) / s];
      const nah = s2(lin(0, 0.05, u)) * (1 - s2(lin(0.97, 1, u)));
      const beuge = i < 2 ? beugt : 0;
      schatten(c, x, J.boden + 4, h, 130, 40, '#1b1e55', 0.42);
      // Die Kreide steckt in einem langen Halter: der Arm bleibt so lang, wie er ist, und die Figur steht unter der Zahl
      const w0 = Math.atan2(zu[1] + 760, zu[0] - 98);
      const griff = [[232 + 20 * Math.cos(w0), -716], [98 + 236 * Math.cos(w0) + 60, -770 + 150 * Math.sin(w0)], w0];
      const stab = (q, hand) => { const [dx, dy] = [mix(40, zu[0] - hand[0], nah), mix(-640, zu[1] - hand[1], nah)]; const l = Math.hypot(dx, dy) || 1; const [ex, ey] = [dx / l, dy / l]; strich(q, [[-ex * 120, -ey * 120], [dx - ex * 60, dy - ey * 60]], '#6a4a5c', 24); strich(q, [[-ex * 120 - 4, -ey * 120], [dx - ex * 60 - 4, dy - ey * 60]], '#e0b27c', 13); strich(q, [[dx - ex * 74, dy - ey * 74], [dx, dy]], '#f7f2e4', 30); };
      const zieht = armMix(ARM.haengt, griff, nah);
      const ruhe = i === 2 && staunt > 0 ? armMix(ARM.haengt, ARM.zuckt, staunt) : armMix(ARM.haengt, ARM.weit, beuge * 0.9);
      c.save();
      if (beuge > 0) { c.translate(x, J.boden); c.scale(1, 1 - 0.1 * beuge); c.translate(-x, -J.boden); }
      kiArme(c, wer, x, J.boden, h, { t: t + i, l: 0.9, r: 0.7, turn: blick[i] ?? 0, nod: 0.45 * nah - 1 * beuge, tilt: i === 2 ? 0.1 * staunt : 0.12 * beuge * Math.sin(t * 5 + i), links: armMix(ARM.haengt, ARM.weit, beuge * 0.9), rechts: mal || nah > 0 ? zieht : ruhe, haltR: (q) => stab(q, (mal || nah > 0 ? zieht : ruhe)[1]), name: namen, schrift: 32, talk: 0, ph: laeuft * 2.4, amp: mal * 0.5 });
      c.restore();
    });
  });
}

// ════ 2.26 · die Erde als Herdring ════
export const HERD = [960, 500, 1];
/** x, y Mitte, rx, ry Halbachsen. glut 0..1 */
export function herdring(c, x, y, rx, ry, glut, t) {
  const g = Math.round(glut * 16) / 16;
  halo(c, x, y, rx * 3.3, '#ff9a4a', 0.7 * glut * (0.92 + 0.08 * Math.sin(t * 2.3)));
  for (let i = 5; i >= 0; i--) { // die Windungen
    const k = 1 - i * 0.165;
    c.lineWidth = rx * (i === 0 ? 0.135 : 0.1);
    c.strokeStyle = stufe('#3a3566', i === 0 ? '#ff9440' : '#e87a34', g);
    c.beginPath(); c.ellipse(x, y, rx * k, ry * k, 0, 0, TAU); c.stroke();
    c.lineWidth = rx * (i === 0 ? 0.055 : 0.035);
    c.strokeStyle = stufe('#57518a', i === 0 ? '#ffe9b0' : '#ffbe78', g);
    c.beginPath(); c.ellipse(x, y, rx * k, ry * k, 0, 0, TAU); c.stroke();
  }
  // die Kontinente glühen heller
  klipp(c, oval(x, y, rx * 0.99, ry * 0.99), (q) => {
    const land = [
      [[-0.62, -0.62], [-0.3, -0.72], [-0.08, -0.56], [-0.2, -0.36], [-0.34, -0.2], [-0.28, -0.06], [-0.44, -0.12], [-0.6, -0.32]],
      [[-0.26, 0.0], [-0.02, 0.06], [0.06, 0.24], [-0.06, 0.46], [-0.16, 0.78], [-0.26, 0.56], [-0.34, 0.24]],
      [[0.2, -0.62], [0.5, -0.7], [0.8, -0.46], [0.9, -0.2], [0.66, -0.12], [0.5, -0.26], [0.3, -0.3], [0.16, -0.42]],
      [[0.24, -0.2], [0.5, -0.16], [0.66, 0.06], [0.54, 0.36], [0.42, 0.58], [0.32, 0.3], [0.18, 0.02]],
      [[0.72, 0.36], [0.9, 0.36], [0.86, 0.56], [0.7, 0.54]],
    ];
    for (const l of land) form(q, (z) => blob(z, l.map(([px, py]) => [x + px * rx, y + py * ry])), stufe('#625c94', '#ffd98a', g), sh(x - rx, y - ry, x + rx * 0.4, y + ry * 0.4, stufe('#7a74a8', '#fff6d4', g), 0.7));
  });
}
/** ring = [x, y, rx, ry] · knopf = Drehung · handU 0..1 = deine Hand schwebt darüber */
export function herdbild(ctx, t, cam, { ring = [960, 440, 330, 330], glut = 1, handU = 1, fragt = 0 } = {}) {
  layer(ctx, cam, 1, (c) => {
    c.drawImage(memo('C herdplatte', () => plate(2500, 1500, (x, y) => clamp(0.24 + 0.75 * Math.exp(-((Math.hypot((x - 1250) / 640, (y - 650) / 560)) ** 1.8)) + 0.1 * Math.exp(-(((x - y * 0.8 - 1300) / 130) ** 2))), [[0, '#181a4c'], [0.3, '#38306e'], [0.6, '#7c4a6c'], [0.85, '#c9764e'], [1, '#f0a260']], { grain: 0.3, seed: 226 })), -290, -210);
    for (const [x, y, r] of [[250, 830, 210], [1700, 120, 190]]) for (let i = 0; i < 4; i++) { c.lineWidth = 12; c.strokeStyle = rgba('#8d86c6', 0.42); c.beginPath(); c.ellipse(x, y, r * (1 - i * 0.24), r * (1 - i * 0.24), 0, 0, TAU); c.stroke(); }
    herdring(c, ...ring, glut, t);
    // Hitze steigt auf
    for (let i = 0; i < 7; i++) { const v = (i / 7 + t * 0.22) % 1; const x = ring[0] + (i - 3) * 84; strich(c, Array.from({ length: 12 }, (_, k) => [x + 16 * Math.sin(k * 0.7 + t * 2.4 + i), ring[1] + 150 - v * 420 - k * 17]), rgba('#ffe3b8', 0.3 * glut * Math.sin(Math.PI * v)), 13); }
    // der Knopf: noch an
    const [kx, ky] = [420, 330];
    form(c, kreis(kx + 14, ky + 20, 118), rgba('#0d0e34', 0.45));
    form(c, kreis(kx, ky, 112), '#c9c0dc', sh(kx + 110, ky + 40, kx - 30, ky - 20, '#ffe6c4', 0.85), sh(kx - 110, ky - 80, kx, ky, '#6a649c', 0.7));
    c.save(); c.translate(kx, ky); c.rotate(0.9 + 0.04 * Math.sin(t * 2) + 0.1 * fragt); form(c, rund(-19, -106, 38, 212, 15), '#8d84b8', sh(20, 0, -6, 0, '#fff0dc', 0.8)); form(c, kasten(-4, -98, 8, 58), '#ff9a4a'); c.restore();
    type(c, 'OFF', kx, ky - 146, { size: 40, font: 'sans', weight: 700, sp: 5, align: 'center', color: '#a49fc4' });
    type(c, 'ON', kx + 172, ky - 62, { size: 46, font: 'sans', weight: 700, sp: 5, align: 'center', color: '#ffd38a' });
    halo(c, kx + 172, ky - 76, 90, P.amber, 0.6 * glut);
    if (handU > 0) {
      const [hx, hy] = [mix(2300, 1400, handU), mix(980, 680, handU) + 9 * Math.sin(t * 2.2)];
      c.save();
      c.drawImage(soft('C handschatten', 700, 520, (q) => form(q, oval(350, 260, 190, 90, -0.5), rgba('#1a1238', 0.55)), 70), hx - 420, hy - 50);
      c.restore();
      hand(c, hx, hy, 640, { look: LOOK.yellow, pose: POSE.flat, side: 'right', yaw: 200, roll: -62, elbow: [hx + 760, hy + 470], l: 1, r: 0.15, t });
    }
  });
}

// ════ 2.30 · das Bettchen wird zum Zimmer ════
export const BETT = [960, 536, 720, 330];
const decke = (c, x, y, b, h, r = 12) => { // dieselbe Decke in beiden Bildern: Creme mit blauen Streifen und Punkten
  klipp(c, rund(x, y, b, h, r), (q) => { form(q, kasten(x, y, b, h), '#f4ead6', sh(x + b, y, x + b * 0.2, y + h, '#fffdf4', 0.8), sh(x, y + h, x + b * 0.4, y + h * 0.4, '#a99bc0', 0.6)); for (let i = 0; i < 5; i++) form(q, kasten(x, y + h * (0.1 + i * 0.2), b, h * 0.055), i % 2 ? '#e2a7a0' : '#6f93d6'); });
};
/** Nachts auf der Station: ein durchsichtiges Bettchen, darin ein Bündel */
export function saeugling(ctx, t, cam, { an = 1 } = {}) {
  layer(ctx, cam, 0.4, (c) => {
    c.drawImage(wand('station', [1300, 330, 1000], [[0, '#1f2766'], [0.3, '#3f51a2'], [0.6, '#7f92d2'], [0.85, '#c4c9ee'], [1, '#fff0d6']], { grund: 0.22, staerke: 0.72 }), -290, -210);
    form(c, kasten(1130, 90, 520, 330), '#4a569e');
    klipp(c, kasten(1150, 110, 480, 290), (q) => { form(q, kasten(1150, 110, 480, 290), '#28357e', sh(1390, 400, 1390, 110, '#5f78c8', 0.6)); form(q, kreis(1500, 196, 44), '#fff3d2'); halo(q, 1500, 196, 220, '#fff0cc', 0.8); const w = wuerfel('C sterne', 230, 60); for (let i = 0; i < 24; i++) form(q, kreis(1160 + 460 * w[i], 120 + 210 * w[i + 24], 2 + 2.4 * w[(i * 3) % 60]), '#f0f2ff'); });
    form(c, kasten(1384, 110, 12, 290), '#4a569e');
  });
  layer(ctx, cam, 1, (c) => {
    form(c, kasten(-400, 900, 2800, 600), '#3a4590', sh(1300, 900, 900, 1000, '#aab8ec', 0.6));
    form(c, oval(960, 972, 520, 40), rgba('#161b52', 0.45));
    for (const s of [-1, 1]) { form(c, rund(960 + s * 330 - 12, 716, 24, 230, 8), '#c5cdf0', sh(960 + s * 330 + 12, 0, 960 + s * 330 - 8, 0, '#ffffff', 0.7)); form(c, kreis(960 + s * 330, 954, 26), '#2a3278', sh(960 + s * 330 + 20, 940, 960 + s * 330, 960, '#a9b6ee', 0.6)); }
    form(c, rund(560, 700, 800, 40, 14), '#dfe4fa', sh(0, 700, 0, 730, '#ffffff', 0.8));
    const [x, y, b, h] = BETT;
    // Matratze, Kind, Decke
    form(c, rund(x - b / 2 + 26, y + 70, b - 52, 78, 26), '#f3f1fb', sh(0, y + 70, 0, y + 130, '#ffffff', 0.7), sh(0, y + 150, 0, y + 110, '#9aa6dc', 0.7));
    const atmet = 5 * Math.sin(t * 2.1);
    const [bx, by] = [x - 196, y + 30]; // Kopf im Profil: Mütze am Hinterkopf, davor viel Gesicht
    form(c, (q) => blob(q, [[bx - 60, by - 30], [bx - 10, by - 72], [bx + 48, by - 50], [bx + 66, by - 10], [bx + 82, by + 6], [bx + 68, by + 18], [bx + 62, by + 40], [bx + 26, by + 64], [bx - 30, by + 62], [bx - 64, by + 24]]), '#e0aa82', sh(bx + 70, by - 60, bx - 20, by + 30, '#ffe8cb', 0.85), sh(bx, by + 76, bx, by + 20, '#a86a5e', 0.4));
    form(c, oval(bx + 36, by + 28, 19, 13), rgba('#e58a78', 0.55)); // rote Wange
    strich(c, spline([[bx + 28, by - 2], [bx + 40, by + 7], [bx + 53, by - 1]], 12), '#6d4048', 6); // schläft
    strich(c, spline([[bx + 50, by + 36], [bx + 57, by + 40], [bx + 63, by + 36]], 8), '#a05a58', 5);
    form(c, (q) => blob(q, [[bx + 14, by - 66], [bx + 20, by - 48], [bx + 4, by - 6], [bx - 14, by + 34], [bx - 34, by + 62], [bx - 66, by + 40], [bx - 80, by - 6], [bx - 58, by - 54], [bx - 22, by - 76]]), '#7fa4e4', sh(bx + 10, by - 70, bx - 70, by + 20, '#e4efff', 0.8), sh(bx - 90, by + 30, bx - 40, by, '#4a62b0', 0.5));
    strich(c, spline([[bx + 20, by - 60], [bx + 12, by - 20], [bx - 8, by + 24], [bx - 28, by + 58]], 20), '#f1f5ff', 15); // Umschlag
    form(c, oval(bx + 2, by + 16, 13, 17), '#e0a07a', sh(bx + 14, by, bx - 6, by + 24, '#ffdcc0', 0.6)); // Ohr
    form(c, kreis(bx - 82, by - 34, 19), '#f4ead6', sh(bx - 66, by - 50, bx - 90, by - 24, '#ffffff', 0.7));
    const wog = spline([[x - 140, y + 84], [x - 110, y + 14 - atmet], [x + 20, y - 22 - atmet * 1.4], [x + 170, y + 8 - atmet], [x + 262, y + 60], [x + 280, y + 92]], 50);
    klipp(c, [...wog, [x + 280, y + 112], [x - 140, y + 112]], (q) => decke(q, x - 160, y - 40, 460, 154, 4));
    form(c, [[x - 140, y + 84], ...wog, [x + 280, y + 112], [x - 140, y + 112]], null, sh(0, y + 116, 0, y + 50, '#7c74ae', 0.5));
    // die klare Wanne davor
    form(c, rund(x - b / 2, y - h / 2, b, h, 34), rgba('#dfe9ff', 0.16));
    form(c, rund(x - b / 2, y - h / 2, 60, h, 34), rgba('#ffffff', 0.22));
    c.strokeStyle = rgba('#f4f8ff', 0.92); c.lineWidth = 9; c.beginPath(); c.roundRect(x - b / 2, y - h / 2, b, h, 34); c.stroke();
    form(c, rund(x - b / 2 - 16, y - h / 2 - 12, b + 32, 24, 12), '#eef3ff', sh(0, y - h / 2 + 12, 0, y - h / 2 - 6, '#a9b8ee', 0.6));
    form(c, rund(x + 90, y - 128, 220, 74, 8), '#fffaf0', sh(x + 90, 0, x + 200, 0, '#d8cfe4', 0.5));
    type(c, 'TONIGHT', x + 200, y - 80, { size: 40, font: 'sans', weight: 700, sp: 3, align: 'center', color: '#25307c' });
  });
}
/** Das Zimmer: derselbe Rahmen, darin eine junge Frau mit Umzugskartons */
export function erstesZimmer(ctx, t, cam, { geht = 1 } = {}) {
  layer(ctx, cam, 0.7, (c) => {
    c.drawImage(wand('zimmer', [1350, 330, 1200], [[0, '#4d4a90'], [0.3, '#8a78b2'], [0.6, '#d6a3a2'], [0.85, '#ffd9a4'], [1, '#fff4d4']], { grund: 0.28, staerke: 0.7 }), -290, -210);
    form(c, rund(1180, 110, 470, 480, 8), '#7d6ea6');
    klipp(c, kasten(1204, 134, 422, 432), (q) => { form(q, kasten(1204, 134, 422, 432), '#ffd9a0', sh(1400, 134, 1400, 560, '#fff8dc', 0.7)); [[1200, 120], [1290, 210], [1380, 150], [1470, 240], [1560, 170]].forEach(([x, h], i) => form(q, kasten(x, 566 - h, 84, h), i % 2 ? '#c98f9e' : '#b38aae', sh(x, 0, x + 60, 0, '#ffe6bc', 0.6))); });
    form(c, kasten(1408, 134, 14, 432), '#7d6ea6'); form(c, kasten(1204, 336, 422, 14), '#7d6ea6');
    form(c, [[1204, 800], [1626, 800], [1240, 1200], [640, 1200]], rgba('#fff0c8', 0.35));
  });
  layer(ctx, cam, 1, (c) => {
    form(c, kasten(-400, 800, 2800, 700), '#a5789a', sh(1400, 800, 1000, 960, '#ffd9ac', 0.75), sh(-200, 1000, 500, 900, '#54478c', 0.7));
    const karton = (x, y, b, h, zu = 1) => { form(c, [[x + 10, y], [x + b - 10, y], [x + b - 120, y + 50], [x - 130, y + 50]], rgba('#4a3a78', 0.35)); form(c, kasten(x, y - h, b, h), '#c08a5c', sh(x + b, y - h, x + b * 0.2, y, '#ffdca4', 0.8), sh(x, y, x + b * 0.3, y - h * 0.5, '#6d4a5c', 0.7)); form(c, kasten(x + b * 0.42, y - h, b * 0.16, h), rgba('#f0d3a2', 0.7)); if (!zu) form(c, [[x, y - h], [x - 50, y - h - 46], [x + b * 0.4, y - h - 30], [x + b * 0.5, y - h]], '#d8a672', sh(x, 0, x + b * 0.5, 0, '#ffe6bc', 0.7)); };
    karton(260, 846, 300, 210); karton(310, 636, 220, 160); karton(590, 880, 220, 150, 0); karton(1500, 880, 270, 190, 0);
    form(c, rund(1590, 470, 24, 226, 8), '#5b5796'); form(c, [[1520, 480], [1684, 480], [1650, 360], [1554, 360]], '#ffe6b0', sh(1684, 360, 1540, 480, '#fffbe2', 0.8)); // Stehlampe im Karton
    const look = MENGE[2].look;
    const x = mix(780, 1080, geht);
    schatten(c, x, 884, 640, -210, 46, '#4a3a78', 0.4);
    personF(c, x, 884, 640, { t, look, hair: 'bun', arms: 'carry', loadW: 250, l: 0.4, r: 1, turn: 0.55, nod: 0.25, ph: (300 * geht) / (STRIDE * 640), amp: Math.sin(Math.PI * clamp(geht)) , load: (q, lx, ly, w, h) => {
      const b = 300;
      form(q, kasten(lx - b / 2, ly - 60, b, 210), '#c08a5c', sh(lx + b / 2, ly - 60, lx - b * 0.2, ly + 120, '#ffdca4', 0.8), sh(lx - b / 2, ly + 150, lx - b * 0.1, ly + 40, '#6d4a5c', 0.7));
      decke(q, lx - 116, ly - 118, 232, 66, 14); // die alte Babydecke liegt obenauf
    } });
  });
}

// ════ Übergänge, Teil 3 ════
/** Der Kreidekreis aus A fängt Feuer und wird der Herdring in B. von(t, s), bis(t, next) = [x, y, rx, ry] */
export const kreisglut = ({ von, bis, lead = 0.45, dur = 1.1 }) => ({
  k: 'fn', lead, dur,
  fn(ctx, u, before, after, t, s) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const [a, b] = [von(t, s), bis(t)];
    const q = s2(u);
    const p = a.map((v, i) => mix(v, b[i], q));
    ctx.save(); ctx.translate(p[0], p[1]); ctx.scale(p[2] / a[2], p[3] / a[3]); ctx.translate(-a[0], -a[1]); before(ctx); ctx.restore(); // die Kamera fährt in den Kreis
    const auf = 1 + 5.4 * s2(lin(0.3, 1, u)) ** 1.5; // was im Ring liegt, ist schon das neue Bild, dann tritt es über ihn hinaus
    ctx.save();
    ctx.globalAlpha *= s2(lin(0.04, 0.4, u));
    klipp(ctx, oval(p[0], p[1], p[2] * auf, p[3] * auf), (c) => { c.translate(p[0], p[1]); c.scale(p[2] / b[2], p[3] / b[3]); c.translate(-b[0], -b[1]); after(c); });
    ctx.restore();
    ctx.save();
    ctx.globalAlpha *= s2(lin(0, 0.12, u)) * (1 - s2(lin(0.7, 1, u)));
    ctx.strokeStyle = stufe('#fbf7ea', '#ffb060', lin(0, 0.6, u));
    ctx.lineWidth = 34;
    ctx.beginPath(); ctx.ellipse(p[0], p[1], p[2], p[3], 0, 0, TAU); if (u > 0.02) ctx.stroke();
    ctx.restore();
  },
});
/** Ein dicker Goldschlauch für drehwisch */
export const schlauchbalken = (c, lang) => { const p = Array.from({ length: 40 }, (_, i) => [(i / 39) * lang, 26 * Math.sin(i * 0.5)]); strich(c, p, '#4a3019', 150); strich(c, p, P.g3, 128); strich(c, p.map(([x, y]) => [x, y - 26]), P.g1, 36); for (let i = 1; i < 12; i++) form(c, rund(i * 250, -78 + 26 * Math.sin((i * 250 * 39 * 0.5) / lang), 46, 156, 14), P.g4, sh(0, -70, 0, 20, P.g1, 0.8)); };
/** Gold schießt als breiter Strom von links nach rechts durchs Bild, dahinter liegt das neue */
export const goldlauf = ({ lead, dur }) => ({
  k: 'fn', lead, dur,
  fn(ctx, u, before, after, t) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const v = 0.45 * u + 0.55 * s2(u);
    const kopf = (y) => mix(-760, W + 300, v) + 330 * Math.cos(((y - 540) / 560) * 1.45) - 60 * Math.sin(y * 0.006 + t * 2);
    const ys = Array.from({ length: 29 }, (_, i) => -60 + i * 43);
    const vorn = ys.map((y) => [kopf(y), y]);
    const breite = 620 * Math.sin(Math.PI * clamp(u * 0.98 + 0.01)) ** 0.5;
    const hinten = ys.map((y) => [kopf(y) - breite - 90 * Math.sin(y * 0.009 - t), y]);
    before(ctx);
    klipp(ctx, [[-60, -60], ...hinten, [-60, H + 100]], (c) => after(c));
    const m = kopf(540);
    form(ctx, [...vorn, ...hinten.toReversed()], P.g3, sh(m + 40, 0, m - 260, 0, P.g1, 0.9), sh(m - breite - 100, 0, m - breite + 200, 0, P.g4, 0.7));
    for (let i = 0; i < 6; i++) { const y = 90 + i * 170; strich(ctx, Array.from({ length: 10 }, (_, k) => [kopf(y) - 80 - k * breite * 0.075, y + 14 * Math.sin(k * 0.8 + t * 5 + i)]), rgba(P.g0, 0.55), 14); }
  },
});
/** Die Kamera kippt nach vorn über den Rand eines gestrichelten Topfs: seine Öffnung kommt von unten hoch und schluckt das Bild */
export const topfsturz = ({ lead, dur }) => ({
  k: 'fn', lead, dur,
  fn(ctx, u, before, after, t) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const q = 0.3 * u + 0.7 * s2(u);
    ctx.save();
    ctx.translate(0, -330 * s2(u));
    before(ctx);
    ctx.restore();
    const [rx, ry] = [mix(420, 1900, q), mix(60, 1500, q ** 1.6)];
    const [x, y] = [mix(1500, 960, q), mix(H + 90, 520, q)];
    klipp(ctx, (c) => { c.ellipse(x, y, rx, ry, 0, Math.PI, TAU); c.lineTo(x + rx, H + 100); c.lineTo(x - rx, H + 100); c.closePath(); }, (c) => { after(c); flaeche(c, '#1d1c56', 0.55 * (1 - s2(lin(0.1, 0.9, u)))); });
    ctx.save();
    Object.assign(ctx, { strokeStyle: rgba('#fff0c8', 0.95 * (1 - lin(0.85, 1, u))), lineWidth: mix(9, 26, q), lineCap: 'round' });
    ctx.setLineDash([mix(34, 100, q), mix(26, 74, q)]);
    ctx.lineDashOffset = -t * 20;
    ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, TAU); ctx.stroke();
    ctx.restore();
  },
});
/** Anteil 0..1 von kreidezahl(), bei dem n Ziffern fertig sind */
export const bisZiffer = (text, n) => { const { zuege, l } = zahlwege(text); return zuege.filter((z) => z.i < n).at(-1).bis / l; };

// ════ 2.33, 2.34 · drei Rivalen, drei Ringecken ════
const ECKEN = [['gemini', 960, 512, 300, '2050', '#4f86ea'], ['astra', 420, 838, 430, '2050', '#dfe5f4'], ['claude', 1500, 838, 430, '2063', '#d2693f']];
const seile = (c, a, b, dick, farben = ['#e9e2f2', '#ffffff', '#8d84b8']) => [0.44, 0.68, 0.92].forEach((k, i) => { const p = spline([[a[0], a[1] - a[2] * k], [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - ((a[2] + b[2]) / 2) * k + 12 + i * 2], [b[0], b[1] - b[2] * k]], 24); strich(c, p.map(([x, y]) => [x + 2, y + dick * 0.45]), farben[2], dick); strich(c, p, farben[0], dick * 0.8); strich(c, p.map(([x, y]) => [x, y - dick * 0.18]), farben[1], dick * 0.28); });
/** steht 0..1 = sie springen vom Hocker auf und machen sich breit · blick(i) = Kopfdrehung · an 0..1 = das Licht */
export function ringbild(ctx, t, cam, { steht = 0, blick = () => 0, wippt = 0 } = {}) {
  layer(ctx, cam, 0.4, (c) => {
    c.drawImage(wand('ring', [960, 380, 900], [[0, '#1a1c50'], [0.3, '#3a3580'], [0.6, '#7566ac'], [0.85, '#c79fb8'], [1, '#ffe6c0']], { grund: 0.2, staerke: 0.7 }), -290, -210);
    const w = wuerfel('C publikum', 233, 200);
    for (let r = 0; r < 3; r++) for (let i = 0; i < 22; i++) { const [x, y, g] = [-240 + i * 112 + 50 * (r % 2) + 24 * w[r * 22 + i], 300 + r * 62, 30 + 5 * r]; const h = 5 * Math.sin(t * 2.4 + i * 1.9 + r); form(c, (q) => { q.arc(x, y - h, g, 0, TAU); q.closePath(); q.roundRect(x - g * 1.55, y + g * 0.8 - h, g * 3.1, 190, g); }, ['#3e3b86', '#34326f', '#292a62'][r], sh(x, y - g - h, x, y + g, '#a58fc4', 0.35)); }
  });
  layer(ctx, cam, 1, (c) => {
    const [h0, l0, r0] = [[960, 470], [210, 800], [1710, 800]];
    form(c, [[960, 520], [1810, 880], [1770, 1300], [150, 1300], [110, 880]], '#2c2a68', sh(0, 860, 0, 1080, '#55509a', 0.6));
    form(c, [[960, 446], [1850, 846], [1790, 900], [130, 900], [70, 846]], '#a294cc', orb(960, 660, 900, '#fff0d4', 0.85), sh(0, 900, 0, 830, '#5a5098', 0.6)); // die Matte
    form(c, [[70, 846], [130, 900], [1790, 900], [1850, 846], [1850, 900], [1800, 960], [120, 960], [70, 900]], '#4a448c', sh(0, 850, 0, 960, '#8b7fc0', 0.7));
    halo(c, 960, 700, 900, '#ffe9c0', 0.4, { flat: 0.4 });
    seile(c, [h0[0], h0[1], 190], [l0[0], l0[1], 300], 9); seile(c, [h0[0], h0[1], 190], [r0[0], r0[1], 300], 9);
    ECKEN.forEach(([wer, x, y, h, zahl, farbe], i) => {
      const s = h / 430;
      const px = i === 0 ? x : x + (i === 1 ? -150 : 150);
      form(c, rund(px - 13 * s, y - 400 * s, 26 * s, 400 * s, 8), '#5a5298', sh(px + 14 * s, 0, px - 6 * s, 0, '#e4daf2', 0.7));
      form(c, rund(px - 44 * s, y - 330 * s, 88 * s, 250 * s, 20 * s), farbe, sh(px - 40 * s, 0, px + 20 * s, 0, '#ffffff', 0.35), sh(px + 50 * s, 0, px, 0, '#2a2766', 0.5));
      // die Tafel mit der eigenen Zahl
      const [bx, by] = [px, y - (i === 0 ? 512 : 470) * s];
      form(c, rund(bx - 128 * s, by - 62 * s, 256 * s, 118 * s, 12), '#1f245f', sh(bx - 128 * s, 0, bx + 60 * s, 0, '#4a549e', 0.6));
      c.strokeStyle = P.g2; c.lineWidth = 6 * s; c.beginPath(); c.roundRect(bx - 118 * s, by - 52 * s, 236 * s, 98 * s, 8); c.stroke();
      type(c, zahl, bx, by + 30 * s, { size: 92 * s, align: 'center', color: '#fff3cc' });
      const hin = i === 0 ? 0 : i === 1 ? 40 * steht : -40 * steht;
      const fx = x + hin;
      form(c, oval(fx + 10, y + 6, 100 * s, 18 * s), rgba('#3a3278', 0.45));
      if (steht < 1) { form(c, [[x - 50 * s, y - 88 * s], [x + 50 * s, y - 88 * s], [x + 62 * s, y - 2], [x + 48 * s, y - 2], [x, y - 60 * s], [x - 48 * s, y - 2], [x - 62 * s, y - 2]], '#6a5fa4', sh(x + 50 * s, 0, x - 20 * s, 0, '#e0d4f0', 0.6)); form(c, oval(x, y - 90 * s, 60 * s, 15 * s), '#d9ccec'); }
      const sitz = [[178, -580], [128, -452], 1.6];
      const los = 0.06 * Math.sin(t * 9 + i * 2) * steht;
      kiArme(c, wer, fx, y, h, { t: t + i * 0.9, sit: 1 - steht, l: i === 2 ? 1 : 0.8, r: i === 1 ? 1 : 0.6, turn: blick(i), tilt: los + 0.03 * Math.sin(t * 2 + i), links: armMix(sitz, ARM.weit, steht), rechts: armMix(sitz, ARM.weit, steht), nod: 0.15 * steht });
      form(c, rund(fx - 130 * Math.max(s, 0.9), y + 8, 260 * Math.max(s, 0.9), 46, 12), rgba('#1f245f', 0.92));
      kiSchildH(c, wer, fx, y + 42, 30);
    });
    // das vorderste Seil, dicht vor uns
    seile(c, [-60, 1330, 420], [1980, 1330, 420], 22);
  });
}
const kiSchildH = (c, wer, x, y, size) => type(c, { claude: 'CLAUDE', gemini: 'GEMINI', astra: 'GPT ASTRA' }[wer], x, y, { size, font: 'sans', weight: 700, sp: size * 0.18, align: 'center', color: P.cream });

// ════ 2.35 bis 2.41 · die Murmelbahn, hoch wie ein Haus ════
export const BAHN = {
  oben: 470, start: [[985, 418], [1085, 424], [1185, 430]],
  a: { von: [470, 1080], bis: [1580, 1262], weiche: [400, 1040] }, b: { von: [470, 1690], bis: [1580, 1872], weiche: [400, 1650] },
  mulde: [[330, 2440], [830, 2440], [1560, 2440]], boden: 2520,
};
const HOLZ = ['#b57a4e', '#ffd9a0', '#5b3a58'];
const balken = (c, x0, y0, x1, y1, d, f = HOLZ) => { const [dx, dy] = [x1 - x0, y1 - y0]; const l = Math.hypot(dx, dy); const [nx, ny] = [(-dy / l) * d / 2, (dx / l) * d / 2]; form(c, [[x0 + nx, y0 + ny], [x1 + nx, y1 + ny], [x1 - nx, y1 - ny], [x0 - nx, y0 - ny]], f[0], sh(x0 + nx, y0 + ny, x0 - nx * 0.4, y0 - ny * 0.4, Math.abs(dx) > Math.abs(dy) ? f[2] : f[1], 0.55), sh(x0 - nx, y0 - ny, x0 + nx * 0.4, y0 + ny * 0.4, Math.abs(dx) > Math.abs(dy) ? f[1] : f[2], 0.7)); };
/** Goldene Murmel mit dem Zeichen einer KI, w = Drehung */
export const murmel = (c, wer, x, y, r, w = 0, t = 0) => { form(c, kreis(x, y, r), P.g3, orb(x - r * 0.35, y - r * 0.4, r * 1.1, P.g0, 0.95), sh(x + r, y + r, x + r * 0.1, y + r * 0.1, P.g5, 0.75)); form(c, kreis(x, y, r * 0.72), '#fff6dc', sh(x + r, y + r, x - r * 0.2, y, '#d9b56a', 0.6)); maschine(c, wer, x, y, r * 0.52, { t, name: false, glanz: 0, dreh: w }); };
const rinne = (c, p, d = 44) => { strich(c, p.map(([x, y]) => [x + 6, y + 10]), rgba('#2a1f50', 0.35), d + 8); strich(c, p, HOLZ[2], d + 10); strich(c, p, '#d39a62', d); strich(c, p, '#8a5a52', d * 0.52); };
const zitatbrett = (c, { von, bis }, text, wer, zeiten, t, namenA) => {
  const w = Math.atan2(bis[1] - von[1], bis[0] - von[0]);
  const l = Math.hypot(bis[0] - von[0], bis[1] - von[1]);
  c.save();
  c.translate(...von);
  c.rotate(w);
  form(c, kasten(-4, 22, l + 30, 172), rgba('#241b4a', 0.35));
  form(c, kasten(-20, 0, l + 40, 172), HOLZ[0], sh(0, 0, 0, 110, HOLZ[1], 0.75), sh(0, 172, 0, 120, HOLZ[2], 0.7));
  for (let i = 0; i < 4; i++) strich(c, Array.from({ length: 14 }, (_, k) => [(l * k) / 13, 24 + i * 40 + 5 * Math.sin(k * 1.1 + i * 2)]), rgba('#7a4d46', 0.22), 3);
  form(c, kasten(-20, -14, l + 40, 18), '#ffe3b0');
  words(c, t, zeiten, l / 2, 98, { size: text, align: 'center', color: '#2a1c4a', dur: 0.3 });
  type(c, wer, l / 2, 148, { size: 34, font: 'sans', weight: 700, sp: 7, align: 'center', color: '#321a40', a: namenA });
  c.restore();
};
/** licht = [x, y] Mitte des Scheinwerfers · mulden(i) 0..1 · weicheA, weicheB 0..1 = umgelegt · murmeln = [{ wer, x, y, w }] · zitatA, zitatB = Wörter · leute … */
export function murmelbahn(ctx, t, cam, { licht = [960, 540], mulden = () => 0, weicheA = 0, weicheB = 0, murmeln = [], zitatA = [], zitatB = [], nameA = 0, nameB = 0, legt = 1, astra = {}, gemini = {}, claude = {} } = {}) {
  const B = BAHN;
  layer(ctx, cam, 0.3, (c) => c.drawImage(memo('C halle', () => plate(2500, 2400, (x, y) => clamp(0.24 + 0.5 * Math.exp(-(((x - 1250) / 900) ** 2)) * (0.75 + 0.25 * Math.sin(y * 0.0032 + 1))), [[0, '#23235e'], [0.3, '#48438e'], [0.55, '#7d6fb4'], [0.8, '#c3a3c4'], [1, '#ffe2c0']], { grain: 0.26, seed: 235 })), -290, -260));
  layer(ctx, cam, 0.62, (c) => { const f = ['#6b5a9c', '#a58cc0', '#3f3a7c']; for (const x of [120, 700, 1290, 1840]) balken(c, x, -300, x, 2400, 30, f); for (let y = 200; y < 2400; y += 420) { balken(c, -100, y, 2050, y, 24, f); balken(c, 120, y, 700, y + 420, 14, f); balken(c, 1840, y, 1290, y + 420, 14, f); } });
  layer(ctx, cam, 1, (c) => {
    halo(c, licht[0], licht[1], 900, '#ffe6b0', 0.5);
    for (const x of [60, 1870]) balken(c, x, 300, x, B.boden, 46);
    for (const y of [900, 1510, 2120]) balken(c, 40, y, 1890, y, 30);
    balken(c, 60, 900, 400, 1510, 18); balken(c, 1870, 900, 1560, 1510, 18); balken(c, 60, 1510, 400, 2120, 18); balken(c, 1870, 1510, 1560, 2120, 18);
    // Fallrohre: links hinunter zu Astras und Geminis Weiche, dort geradeaus in die eigene 2050
    rinne(c, spline([[960, 452], [780, 560], [330, 640], [250, 760], [260, 960], [330, 1050], [440, 1076]], 50));
    rinne(c, spline([[330, 1060], [232, 1200], [200, 1500], [208, 1900], [280, 2300], [330, 2400]], 50), 38);
    rinne(c, spline([[960, 480], [1150, 640], [1000, 760], [620, 850], [560, 980]], 40), 34);
    rinne(c, spline([[150, 1540], [230, 1650], [440, 1686]], 30));
    rinne(c, spline([[400, 1690], [520, 1960], [760, 2140], [830, 2400]], 50), 38);
    rinne(c, spline([[1590, 1268], [1706, 1330], [1730, 1600], [1722, 2100], [1650, 2330], [1580, 2400]], 60));
    rinne(c, spline([[1590, 1878], [1660, 1960], [1650, 2220], [1560, 2400]], 40));
    // Podest oben
    form(c, kasten(420, B.oben, 960, 34), HOLZ[0], sh(0, B.oben, 0, B.oben + 24, HOLZ[1], 0.9)); form(c, kasten(420, B.oben + 34, 960, 30), rgba('#2a1f50', 0.35));
    form(c, [[930, B.oben - 24], [1260, B.oben - 4], [1260, B.oben + 6], [930, B.oben + 6]], '#8a5a52'); 
    schatten(c, 790, B.oben, 470, -160, 22, '#2a1f50', 0.35);
    personS(c, 790, B.oben, 470, { t, look: LOOK.yellow, arms: 'open', act: mix(0.55, 0.35, legt), nod: -0.2, bow: 0.12 * legt, l: 0.5, r: 1 });
    // Bretter mit den Sätzen
    zitatbrett(c, B.a, 70, 'GPT ASTRA', zitatA, t, nameA);
    zitatbrett(c, B.b, 82, 'GEMINI', zitatB, t, nameB);
    // Weichen: eine Klappe mit Hebel
    for (const [[x, y], u] of [[B.a.weiche, weicheA], [B.b.weiche, weicheB]]) {
      c.save(); c.translate(x + 60, y + 36); c.rotate(mix(1.15, 0.16, u)); form(c, rund(-14, -11, 140, 22, 8), P.g2, sh(0, -11, 0, 8, P.g0, 0.8)); c.restore();
      c.save(); c.translate(x + 60, y + 36); c.rotate(mix(-0.75, 0.55, u)); form(c, rund(-9, -150, 18, 150, 7), '#5b4a90', sh(-9, 0, 5, 0, '#d8c8f0', 0.8)); form(c, kreis(0, -156, 24), P.g2, sh(-18, -172, 6, -150, P.g0, 0.9)); c.restore();
      form(c, kreis(x + 60, y + 36, 17), '#463a7c');
    }
    murmeln.filter((m) => m.rohr).forEach((m) => murmel(c, m.wer, m.x, m.y, 46, m.w, t));
    // die KIs an ihren Weichen
    const steh = (wer, x, y, h, p) => { form(c, kasten(x - 120, y, 190, 22), HOLZ[0], sh(0, y, 0, y + 18, HOLZ[1], 0.8)); kiArme(c, wer, x, y, h, { t, l: 0.6, r: 1, name: false, ...p }); type(c, { gemini: 'GEMINI', astra: 'GPT ASTRA' }[wer], x - 24, y + 62, { size: 30, font: 'sans', weight: 700, sp: 5, align: 'center', color: P.cream }); };
    steh('astra', 300, 1200, 400, astra);
    steh('gemini', 300, 1810, 400, gemini);
    // Boden mit drei Mulden
    form(c, kasten(-400, B.boden, 2800, 700), '#4b4690', sh(0, B.boden, 0, B.boden + 120, '#c6b2da', 0.6));
    B.mulde.forEach(([x, y], i) => {
      const u = mulden(i);
      form(c, oval(x + 16, B.boden + 4, 190, 22), rgba('#241f56', 0.4));
      if (u > 0) halo(c, x, y - 20, 420, P.amber, 0.75 * u);
      form(c, oval(x, y - 8, 172, 36), '#6b4a4a', sh(x, y - 40, x, y + 20, stufe('#8a6a5a', '#ffd98a', u), 0.8));
      c.save(); // Murmeln in der Mulde
      murmeln.filter((m) => m.in === i).forEach((m) => murmel(c, m.wer, m.x, m.y, 46, m.w, t));
      c.restore();
      form(c, (q) => { q.moveTo(x - 172, y - 8); q.ellipse(x, y - 8, 172, 36, 0, Math.PI, 0, true); q.bezierCurveTo(x + 160, y + 70, x + 90, B.boden, x + 60, B.boden); q.lineTo(x - 60, B.boden); q.bezierCurveTo(x - 90, B.boden, x - 160, y + 70, x - 172, y - 8); q.closePath(); }, stufe('#7a6aa8', P.g3, u), sh(x - 170, 0, x + 40, 0, stufe('#c9bfe6', P.g0, u), 0.8), sh(x + 180, B.boden, x + 20, y, '#4a3560', 0.7));
      form(c, rund(x - 112, y + 38, 224, 92, 12), '#1f245f', sh(x - 112, 0, x + 50, 0, '#4a549e', 0.6));
      c.strokeStyle = P.g2; c.lineWidth = 6; c.beginPath(); c.roundRect(x - 104, y + 46, 208, 76, 8); c.stroke();
      type(c, i === 2 ? '2063' : '2050', x, y + 110, { size: 76, align: 'center', color: '#fff3cc' });
    });
    schatten(c, 1810, B.boden + 6, 400, -120, 34, '#241f56', 0.4);
    kiArme(c, 'claude', 1810, B.boden + 6, 400, { t, l: 1, r: 0.5, ...claude });
    murmeln.filter((m) => m.in === undefined && (m.vorn ?? 1) > 0).forEach((m) => { c.save(); c.globalAlpha *= m.vorn ?? 1; murmel(c, m.wer, m.x, m.y, 46, m.w, t); c.restore(); }); // aus dem Rohr heraus nach vorn
  });
}
/** Drei Mulden von oben. murmel 0..1 = die letzte rollt aus · schatten der drei KIs fallen von unten ins Bild */
export const VONOBEN = { mulden: [[440, 430, 236], [960, 430, 236], [1480, 430, 236]] };
export function muldenOben(ctx, t, cam, { rollt = 1, leer = 0 } = {}) {
  layer(ctx, cam, 1, (c) => {
    c.drawImage(memo('C tisch oben', () => plate(2500, 1500, (x, y) => clamp(0.42 + 0.42 * Math.exp(-((Math.hypot((x - 1770) / 700, (y - 620) / 560)) ** 1.8)) + 0.045 * Math.sin(y * 0.09 + 3 * Math.sin(x * 0.004)) - (y % 300 < 6 ? 0.2 : 0)), [[0, '#3a2f6c'], [0.3, '#7a5a80'], [0.6, '#c08a68'], [0.85, '#eab87a'], [1, '#ffe2a4']], { grain: 0.26, seed: 241 })), -290, -210);
    VONOBEN.mulden.forEach(([x, y, r], i) => {
      form(c, kreis(x + 26, y + 34, r + 18), rgba('#2a1f50', 0.4));
      form(c, kreis(x, y, r + 16), i === 2 ? P.g2 : '#a596cc', sh(x - r, y - r, x + r * 0.3, y + r * 0.3, i === 2 ? P.g0 : '#efe6fb', 0.85), sh(x + r, y + r, x, y, i === 2 ? P.g4 : '#4c4388', 0.7));
      form(c, kreis(x, y, r - 8), i === 2 ? '#a5682f' : '#4a4188', sh(x + r, y + r, x - r * 0.2, y - r * 0.2, i === 2 ? '#ffd98a' : '#9d8fcf', 0.75), sh(x - r, y - r, x, y, i === 2 ? '#5b3440' : '#26235c', 0.75));
      if (i === 2) halo(c, x, y, 420, P.amber, 0.6);
      type(c, i === 2 ? '2063' : '2050', x, y + r + 116, { size: 96, align: 'center', color: '#2a1c4a' });
      type(c, ['GPT ASTRA', 'GEMINI', 'CLAUDE'][i], x, y - r - 46, { size: 32, font: 'sans', weight: 700, sp: 6, align: 'center', color: '#2a1c4a' });
    });
    // lange Schatten: Knoten, Stern, Strahlenkranz
    c.save(); c.globalAlpha *= 0.34;
    const koerper3 = (x, kopf) => { form(c, [[x - 62, 1300], [x + 62, 1300], [x + 50, 1010], [x + 22, 985], [x - 22, 985], [x - 50, 1010]], '#221a4c'); c.save(); c.translate(x, 926); c.scale(1, 1.15); kopf(); c.restore(); };
    koerper3(440, () => form(c, kreis(0, 0, 78), '#221a4c'));
    koerper3(960, () => form(c, (q) => { q.moveTo(0, -100); q.quadraticCurveTo(12, -12, 96, 0); q.quadraticCurveTo(12, 12, 0, 100); q.quadraticCurveTo(-12, 12, -96, 0); q.quadraticCurveTo(-12, -12, 0, -100); q.closePath(); }, '#221a4c'));
    koerper3(1480, () => { for (let i = 0; i < 11; i++) { c.save(); c.rotate((i / 11) * TAU + 0.1); form(c, rund(-9, -96, 18, 98, 8), '#221a4c'); c.restore(); } });
    c.restore();
    const [mx, my] = VONOBEN.mulden[2];
    const r = 76;
    const kommt = (von, zu, u) => { const q = xo(u); return [mix(von[0], zu[0], q), mix(von[1], zu[1], q)]; };
    for (const [wer, zu, von, d] of [['claude', [mx + 84, my + 34], [mx + 84, my + 34], 0], ['astra', [mx - 88, my + 28], [mx - 88, my + 28], 0], ['gemini', [mx - 2, my - 104], [mx - 620, my - 540], 1]]) {
      const [x, y] = d ? kommt(von, zu, rollt) : zu;
      form(c, kreis(x + 14, y + 18, r), rgba('#2a1420', 0.45));
      murmel(c, wer, x, y, r, d ? -4 * (1 - xo(rollt)) : 0.1 * Math.sin(t + zu[0]), t);
    }
  });
}

// ════ 2.42 · die leeren Mulden standen auf fremden Geldbeuteln ════
const BEUTEL = [['#4d5f58', '#c8d8b0', '#25302e'], ['#2f6376', '#a8e0ea', '#143240'], ['#6d4a86', '#e6c2ec', '#38244a'], ['#4d5a9c', '#c8d4ff', '#262c5c'], ['#7a6a5c', '#f0d8b4', '#3c3040']];
const beutel = (c, b, sack, i, offen = 0) => { // zugebundener Geldsack, sack 0 = prall, 1 = leer. Ursprung unten Mitte
  const h = b * mix(0.86, 0.34, sack);
  const w = b * mix(0.5, 0.56, sack);
  const hals = -h * 0.84;
  const [f, l, d] = BEUTEL[i % 5];
  // der Zipfel über der Schnur
  form(c, (q) => blob(q, [[-w * 0.2, hals], [-w * 0.52, hals - b * 0.17], [-w * 0.2, hals - b * 0.14], [0, hals - b * 0.2], [w * 0.22, hals - b * 0.14], [w * 0.5, hals - b * 0.18], [w * 0.2, hals]]), f, sh(-w * 0.5, hals - b * 0.2, w * 0.2, hals, l, 0.75), sh(0, hals + 6, 0, hals - b * 0.1, d, 0.7));
  if (offen) form(c, oval(0, hals - b * 0.15, w * 0.44, b * 0.05), d);
  form(c, (q) => blob(q, [[-w * 0.22, hals], [w * 0.22, hals], [w * 0.7, -h * 0.62], [w * 1.0, -h * 0.26], [w * 0.8, 0, 1], [-w * 0.8, 0, 1], [-w * 1.0, -h * 0.26], [-w * 0.7, -h * 0.62]]), f, sh(-w, -h, w * 0.15, -h * 0.1, l, 0.75), sh(w * 1.1, 0, w * 0.1, -h * 0.5, d, 0.75));
  for (const k of [-0.34, -0.1, 0.16, 0.36]) strich(c, spline([[w * k * 0.5, hals + b * 0.03], [w * k * 1.15, hals + h * 0.2], [w * k * 1.5, hals + h * mix(0.3, 0.6, sack)]], 10), rgba(d, 0.5), 5); // Falten
  c.save(); c.translate(0, -h * 0.36); c.scale(1, mix(1, 0.42, sack)); form(c, kreis(0, 0, b * 0.17), rgba('#fff3cc', 0.92)); type(c, '$', 0, b * 0.105, { size: b * 0.3, align: 'center', color: d }); c.restore();
  if (!offen) { form(c, rund(-w * 0.27, hals - b * 0.03, w * 0.54, b * 0.06, b * 0.03), P.g3, sh(0, hals - b * 0.03, 0, hals + b * 0.02, P.g0, 0.8)); strich(c, spline([[w * 0.2, hals], [w * 0.42, hals + b * 0.06], [w * 0.4, hals + b * 0.17]], 10), P.g3, b * 0.03); form(c, kreis(w * 0.4, hals + b * 0.18, b * 0.03), P.g2); }
};
/** sack 0..1 = die Beutel werden schlaff · worte(c) auf der Wand · schuettelt = Zeit */
export function beutelturm(ctx, t, cam, { sack = 0, worte = null, dreht = 0 } = {}) {
  layer(ctx, cam, 0.5, (c) => drauf(c, wand('beutel', [900, 300, 1300], JANUAR, { grund: 0.24, staerke: 0.6 })));
  layer(ctx, cam, 0.85, (c) => worte?.(c));
  layer(ctx, cam, 1, (c) => {
    form(c, kasten(-400, 836, 2800, 700), '#3b387c', sh(0, 836, 0, 920, '#a798ce', 0.6), sh(0, 1100, 0, 930, '#1b1c55', 0.6));
    [[470, 0], [1270, 1]].forEach(([x, k]) => { // je sechs Säcke: drei unten, zwei, einer, obenauf die leere Mulde
      form(c, [[x - 250, 846], [x + 250, 846], [x + 480, 916], [x - 20, 922]], rgba('#17184c', 0.42));
      const u = s2(clamp(sack * 1.12 - 0.12 * k));
      const b = 212;
      const stufe1 = b * mix(0.72, 0.29, u);
      const neig = (k ? 1 : -1) * 0.05 * u;
      c.save(); c.translate(x, 868); c.rotate(neig); c.translate(-x, -868);
      [[-158, 0, 0], [158, 0, 1], [0, 0, 2], [-80, 1, 3], [80, 1, 4], [0, 2, 5]].forEach(([dx, reihe, i]) => { c.save(); c.translate(x + dx, 868 - (i === 2 ? -8 : 0) - reihe * stufe1); c.rotate(0.05 * Math.sin(i * 2.3 + k) * (1 + u)); beutel(c, b, s2(clamp(u * 1.3 - 0.06 * i)), i + k * 2); c.restore(); });
      c.translate(x, 868 - 2 * stufe1 - b * mix(0.86, 0.36, u) - 8); c.rotate((k ? 1 : -1) * 0.07 * sack + 0.03 * Math.sin(t * 6) * Math.sin(Math.PI * sack));
      form(c, oval(0, -112, 134, 24), '#4a4188');
      form(c, (q) => { q.moveTo(-134, -112); q.ellipse(0, -112, 134, 24, 0, Math.PI, 0, true); q.bezierCurveTo(126, -36, 92, 0, 74, 0); q.lineTo(-74, 0); q.bezierCurveTo(-92, 0, -126, -36, -134, -112); q.closePath(); }, '#a596cc', sh(-134, 0, 40, 0, '#f1e9fb', 0.85), sh(146, 0, 20, -60, '#4c4388', 0.7));
      type(c, '2050', 0, -22, { size: 66, align: 'center', color: '#241c50' });
      c.restore();
    });
    // Astra dreht einen Beutel um: nichts. Gemini schaut in seinen
    const griff = (leer2) => (q, s) => { q.save(); q.rotate(leer2 ? Math.PI + 0.14 * Math.sin(t * 13) * dreht : 0); q.translate(0, leer2 ? 30 : 60); beutel(q, 380, 0.45, 0, 1); q.restore(); };
    schatten(c, 880, 868, 440, 190, 42, '#17184c', 0.4);
    kiArme(c, 'astra', 880, 868, 440, { t, l: 1, r: 0.6, turn: mix(-0.6, 0.5, dreht), nod: -0.4, rechts: armMix(ARM.haengt, [[250, -740], [350, -860], -0.6], dreht), haltR: dreht > 0.05 ? griff(true) : null });
    schatten(c, 1610, 868, 440, 190, 42, '#17184c', 0.4);
    kiArme(c, 'gemini', 1610, 868, 440, { t, l: 1, r: 0.6, turn: -0.3, nod: -0.8, tilt: 0.08, links: armMix(ARM.haengt, [[-10, -590], [-70, -640], 0], 0), rechts: armMix(ARM.haengt, ARM.zuckt, dreht) });
    kiSchildH(c, 'astra', 880, 410, 30); kiSchildH(c, 'gemini', 1610, 410, 30);
  });
}

// ════ 2.43, 2.44 · dreizehn Sonnen über dem Feldweg ════
const FELDWEG = auge({ h: 1.9, yh: 640, f: 900 });
const SONNENGROESSE = [34, 40, 38, 46, 52, 48, 58, 65, 71, 67, 80, 88, 100];
export const SONNEN = SONNENGROESSE.map((r, i) => { const v = i / 12; return [mix(104, 1752, v), 610 - 316 * Math.sin(Math.PI * (0.14 + 0.62 * v)), r]; });
/** auf(i) 0..1 = Sonne i geht auf · hitze 0..1 = das Feld verdorrt · geht = Meter, die du gegangen bist · worte(c) · ziel 0..1 = das ferne Schild leuchtet */
export function sonnenweg(ctx, t, cam, { auf = () => 0, hitze = 0, geht = 0, worte = null, ziel = 0, amp = 1 } = {}) {
  const S = FELDWEG;
  layer(ctx, cam, 0.12, (c) => {
    c.drawImage(memo('C feldhimmel', () => plate(2500, 1000, (x, y) => clamp(lin(0, 860, y) ** 1.25 * 0.95 + 0.06), [[0, '#4a5cb4'], [0.35, '#8a93d6'], [0.7, '#e3b9c4'], [1, '#ffe6b8']], { grain: 0.22, seed: 243 })), -290, -210);
    if (hitze > 0) { c.save(); c.globalAlpha *= hitze; c.drawImage(memo('C glutHimmel', () => plate(2500, 1000, (x, y) => clamp(lin(300, 860, y) * 0.86 + 0.1 * lin(500, 2100, x)), [[0, '#6a4590'], [0.25, '#b0628c'], [0.55, '#ee985e'], [0.85, '#ffd070'], [1, '#fff0b0']], { grain: 0.22, seed: 244 })), -290, -210); c.restore(); }
  });
  layer(ctx, cam, 0.3, (c) => {
    SONNEN.forEach(([x, y, r], i) => {
      const u = auf(i);
      if (u <= 0) return;
      const yy = mix(760, y, u);
      const warm = i / 12;
      halo(c, x, yy, r * 3.1, ['#ffe9a0', '#ffd070', '#ffb04a'][Math.min(2, Math.floor(warm * 3))], 0.7 * u);
      form(c, kreis(x, yy, r * (1 + 0.02 * Math.sin(t * 3 + i))), mixHex('#ffdf70', '#ff8a2c', Math.round(warm * 12) / 12), orb(x - r * 0.2, yy - r * 0.2, r * 0.9, mixHex('#fff6c8', '#ffd070', Math.round(warm * 12) / 12), 0.9));
    });
    worte?.(c);
    form(c, [[-400, 650], [200, 626], [700, 640], [1200, 622], [1700, 638], [2400, 624], [2400, 900], [-400, 900]], stufe('#6a6cac', '#a8688a', hitze, 12), sh(0, 616, 0, 690, '#ffdcb0', 0.6));
  });
  layer(ctx, cam, 1, (c) => {
    form(c, [[-500, 640], [2500, 640], [2500, 1500], [-500, 1500]], stufe('#5f8a6a', '#b9833c', hitze, 12), sh(0, 636, 0, 800, stufe('#c9d890', '#ffd27a', hitze, 12), 0.75), sh(0, 1100, 0, 860, stufe('#2a4a5a', '#6a3f4c', hitze, 12), 0.65));
    form(c, [[952, 640], [968, 640], [1560, 1200], [360, 1200]], stufe('#c9b48c', '#e3b070', hitze, 12), sh(960, 640, 960, 900, '#fff0cc', 0.6), sh(360, 1200, 900, 900, '#7a5a70', 0.5));
    for (const s of [-0.36, 0.36]) form(c, [[960 + s * 14, 640], [960 + s * 20, 640], [960 + s * 1240, 1200], [960 + s * 960, 1200]], rgba('#8a6a70', 0.4));
    // Ähren links und rechts, sie sacken in der Hitze zusammen
    const w = wuerfel('C aehren', 245, 900);
    for (let i = 0; i < 190; i++) {
      const z0 = 2.4 + 24 * w[i];
      const z = 2.2 + ((z0 - 2.2 - geht * 0.9) % 24 + 24) % 24;
      const seite = i % 2 ? 1 : -1;
      const x = seite * (1.75 + 11 * w[i + 200] ** 1.5 * Math.max(1, z / 6));
      const [px, py] = S.pt(x, 0, z);
      if (px < -200 || px > 2120) continue;
      const k = S.k(z);
      const h = (0.85 + 0.3 * w[i + 400]) * mix(1, 0.62, hitze) * k;
      const neigt = (0.12 * Math.sin(t * 1.5 + px * 0.006) + hitze * (0.5 + 0.4 * w[i + 600]) * (w[i + 700] > 0.5 ? 1 : -1)) * h;
      const f = stufe(i % 3 ? '#8fb070' : '#c8cf86', i % 3 ? '#c98a3e' : '#8d5a3a', hitze, 12);
      strich(c, [[px, py], [px + neigt * 0.35, py - h * 0.6], [px + neigt, py - h * mix(1, 0.86, hitze)]], f, Math.max(1.5, 0.035 * k));
      form(c, oval(px + neigt, py - h * mix(1, 0.86, hitze), 0.05 * k, 0.16 * k, neigt / h), stufe('#f0e2a0', '#a56a3a', hitze, 12));
    }
    // die beiden Schilder
    const schild = (x, z, text, g, an) => {
      const [px, py] = S.pt(x, 0, z);
      const k = S.k(z) * g;
      form(c, kasten(px - 0.05 * k, py - 1.5 * k, 0.1 * k, 1.5 * k), '#7a5a70', sh(px + 0.06 * k, 0, px - 0.02 * k, 0, '#ffe0b4', 0.7));
      if (an > 0) halo(c, px, py - 1.6 * k, 1.9 * k, P.amber, 0.8 * an);
      form(c, [[px - 0.75 * k, py - 1.98 * k], [px + 0.62 * k, py - 1.98 * k], [px + 0.86 * k, py - 1.65 * k], [px + 0.62 * k, py - 1.32 * k], [px - 0.75 * k, py - 1.32 * k]], '#fff3d6', sh(px + 0.8 * k, 0, px - 0.3 * k, 0, '#ffffff', 0.5), sh(px - 0.8 * k, py - 1.3 * k, px, py - 1.7 * k, '#b79ab0', 0.5));
      type(c, text, px - 0.02 * k, py - 1.47 * k, { size: 0.56 * k, align: 'center', color: '#2a2058' });
    };
    schild(1.5, 17, '2063', 2.5, ziel);
    if (geht < 3.5) schild(-1.75, 4.4 - geht, '2050', 0.82, 0);
    // du gehst darunter
    const z = 5.4;
    const [px, py] = S.pt(0.05, 0, z);
    const h = 1.75 * S.k(z);
    form(c, [[px - 24, py], [px + 24, py], [px - 60, py + 170], [px - 190, py + 170]], rgba('#4a3058', 0.42));
    personF(c, px, py, h, { t, look: LOOK.yellow, back: 1, hair: 'short', ph: geht / (STRIDE * 1.75), amp, nod: 0.5 * hitze, l: 0.6, r: 1, arms: 'down' });
  });
}

// ════ 2.45 · der verspätete Zug ════
export const LAMPE = [820, 400, 92];
const lokfront = (c, t, glut) => { // Ursprung unten Mitte, 520 breit
  form(c, rund(-260, -560, 520, 540, 90), '#4b56a4', sh(-260, -500, 60, -200, '#c3d0ff', 0.7), sh(270, 0, 40, -200, '#23295f', 0.75));
  form(c, rund(-200, -500, 400, 190, 40), '#20265e', sh(-200, -500, 100, -330, '#8296e0', 0.6));
  form(c, kasten(-6, -500, 12, 190), '#4b56a4');
  form(c, rund(-215, -268, 430, 74, 10), '#fff0c8', sh(0, -268, 0, -200, '#ffffff', 0.5));
  type(c, 'THE PLAN', 0, -210, { size: 66, align: 'center', color: '#23205a' });
  form(c, kreis(0, -596, 62), '#2a3070'); form(c, kreis(0, -596, 50), '#fff3c8');
  for (const s of [-1, 1]) { form(c, kreis(s * 170, -128, 34), '#23295f'); form(c, kreis(s * 170, -128, 24), '#ffe9a8'); halo(c, s * 170, -128, 130, P.amber, 0.7 * glut); }
  form(c, [[-250, -70], [250, -70], [210, 0], [-210, 0]], '#2a3070', sh(0, -70, 0, 0, '#7f8ed6', 0.6));
};
/** kommt 0..1 = wie nah er ist · spaet 0..1 = das Schild geht an */
export function zugbild(ctx, t, cam, { kommt = 0, spaet = 0 } = {}) {
  layer(ctx, cam, 0.3, (c) => { c.drawImage(wand('gleis', [820, 420, 1000], [[0, '#1d2060'], [0.3, '#454592'], [0.6, '#8878b8'], [0.85, '#d9a8ac'], [1, '#ffe6ba']], { grund: 0.22, staerke: 0.75 }), -290, -210); });
  layer(ctx, cam, 1, (c) => {
    form(c, kasten(-400, 640, 2800, 900), '#3a3878', sh(0, 640, 0, 760, '#b392b4', 0.6));
    const f = [820, 610];
    for (let i = 0; i < 14; i++) { const v = ((i + 0.5) / 14) ** 2.6; const y = mix(640, 1200, v); const b = mix(26, 760, v); form(c, kasten(f[0] - b, y, 2 * b, mix(2, 34, v)), '#5a4a72', sh(0, y, 0, y + 30 * v, '#d8a88c', 0.6)); }
    for (const s of [-1, 1]) form(c, [[f[0] + s * 12, 640], [f[0] + s * 16, 640], [f[0] + s * 620, 1200], [f[0] + s * 560, 1200]], '#e4d6ea', sh(f[0], 640, f[0] + s * 300, 1000, '#fff3d0', 0.7));
    const k = mix(0.52, 0.8, kommt);
    const [x, y] = [f[0], mix(712, 792, kommt)];
    halo(c, x, y - 596 * k, 900, '#ffe9b0', 0.75);
    form(c, oval(x, y + 4, 300 * k, 30 * k), rgba('#1b1a4c', 0.5));
    scaled(c, x, y, k, (q) => lokfront(q, t, 1));
    halo(c, x, y - 596 * k, 330 * k, '#fff6d8', 0.95);
    // Bahnsteig
    form(c, [[1130, 700], [2400, 700], [2400, 1400], [1560, 1400]], '#8f82bc', sh(1130, 700, 1700, 1000, '#ffe2bc', 0.7), sh(2400, 1100, 1800, 900, '#4a4590', 0.6));
    form(c, [[1130, 700], [1560, 1400], [1500, 1400], [1100, 720]], '#ffe9b4');
    form(c, kasten(1800, 60, 34, 720), '#5a5298', sh(1800, 0, 1826, 0, '#ffe0c0', 0.7));
    form(c, rund(1330, 90, 490, 190, 16), '#1f245f', sh(1330, 0, 1700, 0, '#5a64ae', 0.6));
    type(c, 'LATE', 1575, 234, { size: 138, align: 'center', color: stufe('#5a64a0', '#ffd98a', spaet) });
    if (spaet > 0) halo(c, 1575, 190, 380, P.amber, 0.5 * spaet, { flat: 0.6 });
    // drei Wartende auf dem Koffer
    form(c, rund(1370, 736, 470, 98, 16), '#7a5a86', sh(1370, 0, 1640, 0, '#ffdcb4', 0.7), sh(0, 840, 0, 790, '#3c2f66', 0.6)); form(c, rund(1560, 712, 90, 30, 12), '#4a3a70');
    [['astra', 1440, -0.6, 0], ['gemini', 1600, -0.2, 0.5], ['claude', 1760, -0.8, 0.9]].forEach(([wer, px, dr, d], i) => kiArme(c, wer, px, 866, 400, { t: t + d, sit: 1, l: 1, r: 0.4, turn: dr, nod: i === 1 ? -0.5 : 0, tilt: i === 1 ? 0.18 + 0.04 * Math.sin(t) : 0.03, links: [[150, -600], [150, -452], 1.5], rechts: i === 0 ? ARM.kratzt : [[150, -600], [150, -452], 1.5] }));
  });
}
const waggon = () => art('C waggon', 3000, 1300, (c) => {
  form(c, rund(0, 60, 3000, 1010, 40), '#4b56a4', sh(0, 60, 0, 700, '#c3d0ff', 0.7), sh(0, 1080, 0, 800, '#23295f', 0.75));
  form(c, kasten(0, 720, 3000, 46), P.g2, sh(0, 720, 0, 766, P.g0, 0.6));
  for (let i = 0; i < 6; i++) { const x = 90 + i * 490; form(c, rund(x, 230, 400, 360, 30), '#ffe6ac', sh(x, 590, x + 200, 230, P.amber, 0.6)); form(c, (q) => { q.arc(x + 130 + 40 * (i % 3), 470, 52, 0, TAU); q.closePath(); q.roundRect(x + 50 + 40 * (i % 3), 520, 160, 80, 40); }, '#5a4a86'); }
  form(c, kasten(0, 1070, 3000, 120), '#20245c'); for (let i = 0; i < 8; i++) form(c, kreis(170 + i * 380, 1170, 100), '#2f3678', sh(100 + i * 380, 1100, 200 + i * 380, 1200, '#8f9ce0', 0.6));
}, 0.7);
/** Der Zug rast quer durchs Bild, hinter ihm steht das neue */
export const zugwisch = ({ lead, dur }) => ({
  k: 'fn', lead, dur,
  fn(ctx, u, before, after) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const v = 0.75 * u + 0.25 * s2(u);
    const x = mix(W + 60, -3100, v);
    before(ctx);
    klipp(ctx, kasten(x + 1500, -60, 6000, H + 120), (c) => after(c));
    ctx.drawImage(waggon(), x, -90, 3000, 1300);
  },
});

// ════ 2.47, 2.49, 2.50 · der Werkzeugkasten ════
export const KASTEN = { faecher: [[236, 520, 270, 300], [526, 520, 270, 300], [816, 520, 288, 300], [1124, 520, 270, 300], [1414, 520, 270, 300]], spiegel: [960, 258, 900, 268] };
const fachinhalt = [
  (c, t, u) => { form(c, [[0, 300], [0, 210], [90, 176], [180, 204], [270, 170], [270, 300]], stufe('#33407c', '#7fae84', u), sh(0, 170, 0, 240, stufe('#4a5a98', '#f4e6a4', u), 0.7)); for (const [x, y, h] of [[70, 196, 120], [160, 204, 150], [226, 186, 100]]) { form(c, [[x - 4, y], [x + 4, y], [x + 2, y - h], [x - 2, y - h]], stufe('#6a78b4', '#ffffff', u)); for (let i = 0; i < 3; i++) { const a = t * 2.4 * u + x + (i * TAU) / 3; const [dx, dy] = [Math.cos(a), Math.sin(a)]; form(c, [[x - dy * 5, y - h + dx * 5], [x + dx * h * 0.42, y - h + dy * h * 0.42], [x + dy * 5, y - h - dx * 5]], stufe('#8290c8', '#ffffff', u)); } } }, // Windpark
  (c, t, u) => { form(c, kasten(40, 110, 190, 190), stufe('#48528e', '#e9b98a', u), sh(230, 0, 60, 0, stufe('#5a659e', '#ffe9c0', u), 0.7)); form(c, [[16, 116], [254, 116], [135, 34]], stufe('#36407c', '#8a5a6a', u)); klipp(c, kasten(40, 110, 190, 190), (q) => { for (let i = 0; i < 7; i++) form(q, oval(52 + (i % 2) * 6, 126 + i * 28, 22, 17), stufe('#5a659e', '#fff0a8', u)); for (let i = 0; i < 7; i++) form(q, oval(218 - (i % 2) * 6, 126 + i * 28, 22, 17), stufe('#5a659e', '#fff0a8', u)); }); form(c, rund(104, 170, 62, 66, 6), stufe('#28306a', '#ffd070', u)); }, // gedämmtes Haus
  null,
  (c, t, u) => { form(c, [[0, 230], [270, 230], [270, 300], [0, 300]], stufe('#36407c', '#8a7ab0', u)); form(c, kasten(0, 222, 270, 8), stufe('#6a78b4', '#ffffff', u)); const x = -260 + ((t * 74 * u + 200) % 560); for (let i = 0; i < 2; i++) { form(c, rund(x + i * 126, 128, 120, 90, i ? 30 : 10), stufe('#5a659e', '#f4eefc', u), sh(0, 218, 0, 150, stufe('#48528e', '#8f9ce0', u), 0.6)); for (let k = 0; k < 3; k++) form(c, rund(x + i * 126 + 14 + k * 34, 146, 24, 28, 4), stufe('#28306a', '#3f5ac0', u)); } for (let i = 0; i < 3; i++) form(c, kasten(30 + i * 100, 40, 5, 182), stufe('#48528e', '#a58cc0', u)); strich(c, [[0, 60], [270, 60]], stufe('#48528e', '#a58cc0', u), 4); }, // Bahn
  (c, t, u) => { for (let i = 0; i < 3; i++) { const x = 30 + i * 74; form(c, rund(x, 90, 62, 190, 10), stufe('#48528e', '#dfe6ff', u), sh(x, 0, x + 40, 0, stufe('#6a78b4', '#ffffff', u), 0.7), sh(x + 66, 0, x + 30, 0, stufe('#28306a', '#7f8ed0', u), 0.6)); for (let k = 0; k < 4; k++) form(c, rund(x + 12, 236 - k * 36, 38, 24, 4), stufe(stufe('#36407c', '#a5b0e0', u), P.g2, lin(k / 4, k / 4 + 0.16, u * (0.84 + 0.16 * Math.sin(t * 2 + i))), 6)); form(c, rund(x + 20, 78, 22, 14, 4), stufe('#6a78b4', '#c0c8f0', u)); } form(c, kasten(0, 280, 270, 20), stufe('#36407c', '#8a7ab0', u)); }, // Speicher
];
/** Der winzige Fächer der CO2-Maschine, Ursprung unten Mitte, 100 breit */
export const luftmaschine = (c, t, u = 1) => { form(c, rund(-50, -92, 100, 92, 12), stufe('#6a78b4', '#eef2ff', u), sh(-50, -92, 20, -20, '#ffffff', 0.7), sh(54, 0, 10, -30, '#6a74b0', 0.7)); form(c, kreis(0, -46, 36), '#1c2358'); for (let i = 0; i < 4; i++) { const a = t * 11 + (i * TAU) / 4; form(c, (q) => blob(q, [[0, -46], [32 * Math.cos(a), -46 + 32 * Math.sin(a)], [30 * Math.cos(a + 0.7), -46 + 30 * Math.sin(a + 0.7)]]), P.c1); } form(c, kreis(0, -46, 7), '#ffffff'); };
/** hell(i) 0..1 = Fach i leuchtet · spiegel 0..1 = der Spiegel im Deckel zeigt uns · auf 0..1 = der Deckel steht offen */
export function werkzeugkasten(ctx, t, cam, { hell = () => 0, spiegel = 0, blick = 0 } = {}) {
  layer(ctx, cam, 0.5, (c) => drauf(c, wand('kasten', [960, 420, 1150], JANUAR, { grund: 0.26, staerke: 0.58 })));
  layer(ctx, cam, 1, (c) => {
    // hinter dem Kasten: die drei beugen sich darüber
    [['claude', 146, 1, 0], ['gemini', 1778, -1, 0.6]].forEach(([wer, x, d, p]) => { kiArme(c, wer, x, 1010, 780, { t: t + p, l: 0.8, r: 0.8, turn: d * 0.8, nod: -0.55, tilt: d * 0.1, links: ARM.haengt, rechts: ARM.haengt }); });
    const [sx, sy, sb, sh2] = KASTEN.spiegel;
    // die Werkbank, auf der der Kasten steht
    form(c, kasten(-500, 906, 3000, 700), '#34316f', sh(0, 906, 0, 960, '#b0a3d8', 0.75), sh(0, 1140, 0, 980, '#191a50', 0.6));
    form(c, [[120, 930], [1800, 930], [1880, 972], [220, 972]], rgba('#10113a', 0.5));
    // Deckel
    form(c, [[200, 470], [1720, 470], [1664, 70], [256, 70]], '#5a5aa6', sh(200, 70, 900, 470, '#c5c9f4', 0.75), sh(1720, 470, 1300, 200, '#2a2c6c', 0.6));
    // Werkzeug in Schlaufen: links Hammer und Schraubendreher, rechts der Schlüssel
    const eisen = ['#cfd6f2', '#ffffff', '#6a74b0'];
    const metall = (pfad, x0, x1) => form(c, pfad, eisen[0], sh(x0, 0, x1, 0, eisen[1], 0.8), sh(x1 + 20, 0, x0 + 10, 0, eisen[2], 0.7));
    form(c, rund(318, 200, 26, 226, 10), '#b57a4e', sh(318, 0, 340, 0, '#ffd9a0', 0.8));
    metall((q) => blob(q, [[276, 150, 1], [350, 150, 1], [392, 170], [384, 182], [350, 206, 1], [276, 206, 1]]), 276, 380);
    form(c, rund(420, 290, 34, 136, 14), P.g3, sh(420, 0, 446, 0, P.g0, 0.8)); metall(rund(431, 150, 12, 144, 4), 431, 443);
    metall(rund(1546, 206, 34, 176, 10), 1546, 1576);
    for (const [yy, o] of [[172, -Math.PI / 2], [408, Math.PI / 2]]) form(c, (q) => { q.arc(1563, yy, 46, o + 0.5, o - 0.5 + TAU); q.lineTo(1563 + 10 * Math.cos(o - 0.5), yy + 4 * Math.sign(o)); q.closePath(); }, eisen[0], sh(1520, 0, 1580, 0, eisen[1], 0.8), sh(1620, 0, 1550, 0, eisen[2], 0.7));
    for (const [x0, b0] of [[262, 206], [1486, 156]]) form(c, rund(x0, 318, b0, 26, 8), '#8a5a6a', sh(0, 318, 0, 338, '#f0c8b0', 0.7));
    form(c, rund(sx - sb / 2 - 26, sy - sh2 / 2 - 26, sb + 52, sh2 + 52, 26), P.g3, sh(sx - sb / 2, sy - sh2 / 2, sx, sy, P.g1, 0.8), sh(sx + sb / 2, sy + sh2 / 2, sx, sy, P.g5, 0.7));
    klipp(c, rund(sx - sb / 2, sy - sh2 / 2, sb, sh2, 14), (q) => {
      form(q, kasten(sx - sb / 2, sy - sh2 / 2, sb, sh2), '#3a4290', sh(sx - sb / 2, sy - sh2 / 2, sx + 200, sy + sh2 / 2, '#a8b8f4', 0.7));
      if (spiegel > 0) { q.save(); q.globalAlpha *= spiegel; spiegelbild(q, t, sx, sy, sb, sh2); q.restore(); }
      const v = lin(0, 1, (t * 0.22) % 1.6);
      form(q, [[sx - 760 + 1500 * v, sy - 160], [sx - 660 + 1500 * v, sy - 160], [sx - 760 + 1500 * v, sy + 160], [sx - 860 + 1500 * v, sy + 160]], rgba('#ffffff', 0.28));
    });
    if (spiegel > 0) halo(c, sx, sy, 620, '#ffe9c0', 0.4 * spiegel, { flat: 0.5 });
    // Wanne des Kastens
    form(c, [[150, 470], [1770, 470], [1810, 930], [110, 930]], '#4a4a96', sh(0, 470, 0, 560, '#b8bcf0', 0.7), sh(0, 940, 0, 800, '#25275f', 0.7));
    form(c, kasten(206, 496, 1508, 348), '#23265f');
    KASTEN.faecher.forEach(([x, y, b, h], i) => {
      const u = hell(i);
      klipp(c, rund(x, y, b, h, 12), (q) => {
        form(q, kasten(x, y, b, h), stufe('#2f3778', '#8fb4f0', u), sh(x, y + h, x, y, stufe('#3d4788', '#fff0d0', u), 0.7));
        q.save(); q.translate(x, y);
        if (fachinhalt[i]) fachinhalt[i](q, t + i, u); else { form(q, (z) => blob(z, [[-20, 320], [40, 150], [120, 60], [200, 90], [280, 180], [320, 320]]), '#6a6a94', sh(60, 80, 220, 260, '#b4b2cc', 0.6)); q.translate(150, 286); scaled(q, 0, 0, 0.5, (z) => luftmaschine(z, t)); }
        q.restore();
      });
      if (u > 0) halo(c, x + b / 2, y + h / 2, 300, P.amber, 0.45 * u);
      c.strokeStyle = stufe('#7c80c8', '#ffe6a8', u); c.lineWidth = 7; c.beginPath(); c.roundRect(x, y, b, h, 12); c.stroke();
    });
    form(c, rund(904, 846, 112, 74, 12), P.g3, sh(0, 846, 0, 900, P.g1, 0.8)); // ein Schloss in der Mitte, Eisenwinkel an den Ecken
    form(c, kreis(960, 874, 11), P.g5); form(c, [[955, 874], [965, 874], [969, 904], [951, 904]], P.g5);
    for (const s of [-1, 1]) form(c, [[960 + s * 848, 930], [960 + s * 838, 800], [960 + s * 806, 800], [960 + s * 800, 894], [960 + s * 700, 894], [960 + s * 700, 930]], P.g3, sh(0, 800, 0, 900, P.g1, 0.7));
  });
}
const spiegelbild = (c, t, x, y, b, h) => { // wir: du in der Mitte, hinter dir viele
  form(c, kasten(x - b / 2, y - h / 2, b, h), '#d9a99c', sh(x, y - h / 2, x, y + h / 2, '#ffe9c4', 0.8));
  for (let i = 0; i < 9; i++) { const m = MENGE[i % 8]; personF(c, x - 400 + i * 100, y + 300 + 14 * (i % 2), 400 * m.h, { t: t + i, look: m.look, hair: m.hair, l: 0.7, r: 0.7, turn: 0.2 * Math.sin(i * 2) }); }
  for (let i = 0; i < 6; i++) { if (i === 2 || i === 3) continue; const m = MENGE[(i + 3) % 8]; personF(c, x - 380 + i * 152, y + 420, 500 * m.h, { t: t + i * 2, look: m.look, hair: m.hair, l: 0.8, r: 0.8, turn: 0.2 * Math.cos(i) }); }
  personF(c, x, y + 460, 590, { t, look: LOOK.yellow, l: 0.9, r: 0.9, arms: 'reach', raise: 0.62 + 0.05 * Math.sin(t * 5), nod: 0.15 });
};
export const FACHMITTE = [816 + 144, 520 + 150, 288, 162];

// ════ 2.48 · so klein wie ein Fingerhut ════
const rauchberg = () => art('C rauchberg', 2400, 1200, (c) => {
  const w = wuerfel('C rauch', 248, 300);
  const kamm = (x) => 1100 - 960 * Math.exp(-(((x - 1450) / 720) ** 2)) - 200 * Math.exp(-(((x - 600) / 330) ** 2));
  for (let i = 0; i < 74; i++) { const v = i / 74; const x = 60 + 2280 * w[i]; const oben = kamm(x); const y = mix(oben, 1160, v * 0.9 + 0.1 * w[i + 80]); const r = 110 + 130 * w[i + 160]; form(c, (q) => blob(q, Array.from({ length: 9 }, (_, k) => { const a = (k / 9) * TAU; const rr = r * (0.86 + 0.28 * w[(i * 9 + k) % 300]); return [x + rr * Math.cos(a) * 1.15, y + rr * Math.sin(a)]; })), ['#7d7c9e', '#8a87aa', '#6f6e94'][i % 3], sh(x - r, y - r, x + r * 0.3, y + r * 0.3, '#d9d2e2', 0.75), sh(x + r, y + r, x, y, '#45446e', 0.7)); }
}, 0.85);
export function rauchbild(ctx, t, cam, { sorgt = 0, zieht = 1 } = {}) {
  layer(ctx, cam, 0.4, (c) => drauf(c, wand('rauch', [420, 380, 1200], [[0, '#23275f'], [0.3, '#4c4f94'], [0.6, '#8f86ba'], [0.85, '#dcb4b0'], [1, '#ffeac4']], { grund: 0.24, staerke: 0.7 })));
  layer(ctx, cam, 0.8, (c) => { c.save(); c.translate(1150, 900); c.scale(1 + 0.008 * Math.sin(t * 0.9), 1 + 0.012 * Math.sin(t * 0.9)); c.drawImage(rauchberg(), -1200 + 60, -1090, 2400, 1200); c.restore(); });
  layer(ctx, cam, 1, (c) => {
    type(c, 'CO', 1330, 560, { size: 210, align: 'right', color: '#2c2a58' }); type(c, '2', 1340, 594, { size: 120, color: '#2c2a58' });
    form(c, kasten(-400, 846, 2800, 700), '#3a3a7e', sh(0, 846, 0, 930, '#b4a4cc', 0.6), sh(0, 1100, 0, 930, '#1b1c55', 0.6));
    const [mx, my] = [640, 872];
    // ein dünner Faden Rauch zieht hinein
    for (let i = 0; i < 9; i++) { const v = (i / 9 + t * 0.4) % 1; const x = mix(900, mx + 30, v); const y = mix(770, my - 34, v) + 14 * Math.sin(v * 9 + t); form(c, oval(x, y, mix(20, 5, v), mix(13, 4, v)), rgba('#d6cfe0', 0.8 * Math.sin(Math.PI * v) * zieht)); }
    halo(c, mx, my - 34, 170, P.c1, 0.7);
    form(c, oval(mx + 10, my + 2, 50, 9), rgba('#17184c', 0.5));
    scaled(c, mx, my, 0.62, (q) => luftmaschine(q, t));
    schatten(c, 360, 888, 560, -190, 40, '#17184c', 0.42);
    kiArme(c, 'claude', 370, 888, 600, { t, sit: 0.82, lean: 60, l: 0.4, r: 1, turn: 0.72, nod: -0.75, tilt: 0.16 + 0.05 * sorgt * Math.sin(t * 2.6), links: [[170, -600], [120, -470], 1.9], rechts: armMix([[206, -640], [262, -540], 0.9], ARM.kratzt, sorgt) });
  });
}

// ════ 2.51 · das lange Seil ════
export const ZIEHER = [
  { x: 150, y: 868, h: 455, m: 4 }, { x: 372, y: 852, h: 430, m: 1 }, { x: 580, y: 872, h: 462, m: 2 }, { x: 792, y: 856, h: 436, m: 0 }, // sie bleiben, siehe nahtCD
  { x: 960, y: 874, h: 452, m: 6 }, { x: 1090, y: 852, h: 430, m: 5 }, { x: 1216, y: 876, h: 456, m: 3 }, { x: 1330, y: 854, h: 432, m: 7 },
];
const jahreslicht = [['#6f8ed8', '#dfe8ff'], ['#8fb48a', '#fff0b8'], ['#e0a860', '#ffe6a0'], ['#b07a86', '#ffd0a4']];
/** los(i) 0..1 = Person i lässt los und geht · jahr = wie viele Jahre vergangen sind (läuft weiter, ein ganzer Wert = ein Jahr) · skepsis = { weg: px, zu: 0..1 } · claude = Haltung */
export function seilbild(ctx, t, cam, { los = () => 0, jahr = 0, skepsis = null, zweifel = 0 } = {}) {
  const viertel = jahr * 4;
  const [q0, q1] = [Math.floor(viertel) % 4, (Math.floor(viertel) + 1) % 4];
  const v = Math.round(s2(viertel % 1) * 12) / 12;
  const [grund, hell] = [mixHex(jahreslicht[q0][0], jahreslicht[q1][0], v), mixHex(jahreslicht[q0][1], jahreslicht[q1][1], v)];
  const winter = q0 === 0 ? 1 - v : q1 === 0 ? v : 0;
  const herbst = q0 === 2 ? 1 - v : q1 === 2 ? v : 0;
  layer(ctx, cam, 0.3, (c) => {
    c.drawImage(wand('seil', [960, 640, 1300], [[0, '#2c3272'], [0.3, '#5a5ca6'], [0.6, '#9a90c8'], [0.85, '#dcc0d0'], [1, '#fff0dc']], { grund: 0.3, staerke: 0.62 }), -290, -210);
    c.save(); c.globalAlpha *= 0.42; c.fillStyle = grund; c.fillRect(-400, -300, 2800, 1100); c.restore();
    const a = (jahr % 1) * TAU; // die Sonne läuft ihre Jahre ab
    for (const off of [0]) { const [sx, sy] = [960 - 900 * Math.cos(a + off), 520 - 340 * Math.abs(Math.sin(a + off))]; halo(c, sx, sy, 420, hell, 0.75); form(c, kreis(sx, sy, 54), '#fff6d8'); }
    form(c, [[-400, 640], [240, 590], [760, 630], [1300, 580], [1900, 620], [2400, 600], [2400, 900], [-400, 900]], mixHex('#5a5ca6', grund, 0.4), sh(0, 580, 0, 700, hell, 0.55));
  });
  layer(ctx, cam, 1, (c) => {
    form(c, kasten(-400, 760, 2800, 800), '#4a4a90', sh(0, 760, 0, 860, hell, 0.6), sh(0, 1100, 0, 930, '#23255f', 0.6));
    if (winter > 0) form(c, [[-400, 762], [400, 752], [1200, 764], [2400, 754], [2400, 812], [1500, 800], [600, 814], [-400, 802]], rgba('#f4f6ff', 0.85 * winter));
    // das riesige Rad, es rührt sich nicht
    const [rx, ry, rr] = [1810, 470, 520];
    form(c, [[1500, 866], [2300, 866], [2300, 980], [1300, 950]], rgba('#1b1c55', 0.42));
    form(c, (z) => { z.arc(rx, ry, rr, 0, TAU); z.closePath(); z.moveTo(rx + rr * 0.8, ry); z.arc(rx, ry, rr * 0.8, 0, TAU, true); z.closePath(); }, '#5b5698', sh(rx - rr, ry - rr, rx, ry, '#d9cdf0', 0.8), sh(rx, ry + rr, rx, ry, '#26275f', 0.7));
    for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU + 0.2; balken(c, rx + 90 * Math.cos(a), ry + 90 * Math.sin(a), rx + rr * 0.84 * Math.cos(a), ry + rr * 0.84 * Math.sin(a), 46, ['#6a64a8', '#d9cdf0', '#2e2f6c']); }
    form(c, kreis(rx, ry, 120), '#7a73b8', sh(rx - 100, ry - 100, rx + 20, ry + 20, '#e9e0f8', 0.85));
    for (let i = 0; i < 16; i++) { const a = (i / 16) * TAU + 0.05; form(c, kreis(rx + rr * 0.9 * Math.cos(a), ry + rr * 0.9 * Math.sin(a), 13), '#c5b9e2'); }
    // Seil: straff, zittert
    const zug = (x) => 559 + 0.03 * Math.max(0, x - 1350);
    const seil = Array.from({ length: 40 }, (_, i) => { const x = -120 + (i / 39) * 1470; return [x, zug(x) + 3 * Math.sin(i * 0.9 + t * 22) * 0.6]; });
    // Claude sitzt auf der Nabe, so wenig bewegt sie sich, und zweifelt
    kiArme(c, 'claude', rx - 14, ry - 116 + 0.215 * 350, 350, { t, sit: 1, l: 1, r: 0.5, turn: mix(-0.8, -0.35, zweifel), nod: -0.45 * zweifel, tilt: 0.16 * zweifel, links: armMix([[150, -600], [150, -452], 1.5], ARM.verschraenkt, 0), rechts: armMix([[150, -600], [150, -452], 1.5], ARM.kratzt, zweifel) });
    const alle = ZIEHER.map((z, i) => ({ ...z, i, u: los(i) })).sort((a, b) => a.y - b.y);
    const mann = ({ x, y, h, m, i, u }) => {
      const { look, hair } = MENGE[m];
      if (u >= 1) return;
      const weg = Math.max(0, u - 0.22) / 0.78;
      const ruck = 0.05 * Math.sin(t * 2.6 + i * 0.35);
      const ruckDip = 10 + 60 * ruck;
      if (u > 0) { // lässt los, richtet sich auf, geht nach hinten rechts weg
        const s = mix(1, 0.62, weg);
        const px = x + 900 * weg;
        const py = mix(y, 770, s2(weg));
        c.save(); c.globalAlpha *= 1; schatten(c, px, py, h * s, -60, 24, '#23255f', 0.3 * (1 - lin(0.9, 1, weg))); c.restore();
        const auf = s2(lin(0, 0.22, u));
        personS(c, px, py, h * s, { t: t + i, look, hair, flip: false, arms: 'carry', hold: 1 - auf, low: -0.67 * (1 - auf), dip: ruckDip * (1 - auf), lean: (0.62 + ruck) * (1 - auf), ph: (900 * weg) / (STRIDE * h * 0.8), amp: s2(lin(0, 0.08, weg)), nod: -0.35, l: 0.5, r: 1 });
        return;
      }
      schatten(c, x, y, h, -120, 34, '#23255f', 0.35);
      personS(c, x, y, h, { t: t + i, look, hair, ...(i < 4 ? { arms: 'pull' } : { arms: 'carry', hold: 1, low: -0.67 }), lean: 0.62 + ruck, l: 0.4, r: 1, dip: ruckDip });
    };
    alle.filter((z) => z.y < 865).forEach(mann);
    strich(c, seil.map(([x, y]) => [x + 3, y + 7]), rgba('#23255f', 0.45), 20);
    strich(c, seil, '#b98a62', 17);
    for (let i = 0; i < 39; i++) { const [x, y] = seil[i]; strich(c, [[x - 6, y + 7], [x + 7, y - 7]], '#ffe2b4', 5); }
    strich(c, [[1350, zug(1350)], [rx - rr * 0.9, 572]], '#b98a62', 17);
    alle.filter((z) => z.y >= 865).forEach(mann);
    if (herbst > 0) { const w = wuerfel('C laub', 251, 120); for (let i = 0; i < 26; i++) { const f = (w[i] + t * (0.25 + 0.2 * w[i + 30])) % 1; form(c, oval(-100 + 2150 * w[i + 60] + 120 * Math.sin(f * 7 + i), mix(-40, 900, f), 13, 7, f * 9 + i), rgba(i % 2 ? '#e8a24a' : '#f2cc70', herbst)); } }
    if (winter > 0) { c.save(); c.globalAlpha *= winter; schnee(c, t, { n: 80, wind: 0.6 }); c.restore(); }
    if (skepsis) { // sie kommt von rechts und verschränkt die Arme, genau an der Naht
      const x = 1500 + skepsis.weg;
      if (skepsis.dreht > 0 && skepsis.dreht < 1) personT(c, x, 850, 480, { t, u: skepsis.dreht, side: -1, look: SKEPSIS.look, hair: SKEPSIS.hair, l: 0.35, r: 1 });
      else if (skepsis.dreht >= 1) skepsis.vorn(c, x, 850, 480, { t, auf: 1 - skepsis.zu, l: 0.35, r: 1, turn: 0 });
      else personS(c, x, 850, 480, { t, look: SKEPSIS.look, hair: SKEPSIS.hair, flip: true, arms: 'down', ph: -skepsis.weg / (STRIDE * 480), amp: s2(lin(0, 60, skepsis.weg)), l: 0.35, r: 1 });
    }
  });
}

// ════ Übergänge, Teil 4 ════
/** Drei Ringseile schnellen von unten hoch, darunter liegt das neue Bild */
export const seilwisch = ({ lead, dur }) => ({
  k: 'fn', lead, dur,
  fn(ctx, u, before, after, t) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const y = mix(H + 60, -420, 0.35 * u + 0.65 * s2(u));
    const p = (o) => Array.from({ length: 25 }, (_, i) => [-60 + i * 85, y + o + 46 * Math.sin((i / 24) * Math.PI) * Math.cos(t * 9) + 10 * Math.sin(i * 0.4 + o)]);
    before(ctx);
    klipp(ctx, [...p(0), [W + 60, H + 500], [-60, H + 500]], (c) => after(c));
    for (const o of [0, 160, 320]) { const q = p(o); strich(ctx, q.map(([a, b]) => [a, b + 22]), rgba('#17184c', 0.4), 74); strich(ctx, q, '#8d84b8', 72); strich(ctx, q.map(([a, b]) => [a, b - 5]), '#e9e2f2', 54); strich(ctx, q.map(([a, b]) => [a, b - 18]), '#ffffff', 15); }
  },
});
const deckel = () => art('C deckel', 2300, 1400, (c) => { form(c, rund(40, 40, 2220, 1320, 90), '#5a5aa6', sh(100, 40, 1200, 1100, '#c5c9f4', 0.75), sh(2200, 1360, 1400, 600, '#2a2c6c', 0.65)); form(c, rund(120, 120, 2060, 1160, 60), '#6a6ab6', sh(120, 1280, 900, 300, '#3f4088', 0.6)); form(c, rund(850, 560, 600, 60, 30), '#2f3178'); form(c, rund(820, 600, 660, 120, 56), P.g3, sh(0, 600, 0, 700, P.g1, 0.85), sh(0, 730, 0, 690, P.g5, 0.7)); for (const x of [420, 1880]) form(c, rund(x - 70, 1180, 140, 150, 18), P.g3, sh(0, 1180, 0, 1290, P.g1, 0.8)); for (const [x, y] of [[180, 180], [2120, 180], [180, 1220], [2120, 1220]]) form(c, kreis(x, y, 24), '#c5b9e2'); }, 0.7);
/** Der Deckel des Kastens klappt von unten nach oben dicht an der Linse vorbei */
export const deckelwisch = ({ lead, dur }) => ({
  k: 'fn', lead, dur,
  fn(ctx, u, before, after) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const v = 0.5 * u + 0.5 * s2(u);
    const y = mix(H + 760, -760, v);
    const k = 0.86 + 0.14 * Math.abs(Math.cos(Math.PI * v));
    before(ctx);
    klipp(ctx, kasten(-60, y, W + 120, H * 3), (c) => after(c));
    ctx.save(); ctx.translate(W / 2, y); ctx.scale(1, k); ctx.drawImage(deckel(), -1150, -700, 2300, 1400); ctx.restore();
  },
});
/** Die Stapel aus Beuteln sacken weg: das alte Bild sinkt in sich zusammen, dahinter steht das neue */
export const sacken = ({ lead, dur }) => ({
  k: 'fn', lead, dur,
  fn(ctx, u, before, after) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    after(ctx);
    const n = 8;
    const b = W / n;
    for (let i = 0; i < n; i++) { // in Bahnen, die nacheinander nach unten wegrutschen
      const v = s2(lin(0.05 * ((i * 3) % n), 0.05 * ((i * 3) % n) + 0.62, u));
      if (v >= 1) continue;
      ctx.save();
      ctx.beginPath();
      ctx.rect(i * b - 0.5, (H + 40) * v, b + 1, H + 60);
      ctx.clip();
      ctx.translate(0, (H + 40) * v);
      before(ctx);
      ctx.restore();
      if (v > 0) form(ctx, rund(i * b - 4, (H + 40) * v - 26, b + 8, 40, 18), BEUTEL[i % 5][0], sh(0, (H + 40) * v - 26, 0, (H + 40) * v + 10, BEUTEL[i % 5][1], 0.75));
    }
  },
});
/** Ein runder Schein aus A wird ein runder Schein in B. von(t, s), bis(t) = [x, y, r] */
export const scheinwird = ({ von, bis, farbe = '#fff3c8', lead, dur }) => ({
  k: 'fn', lead, dur,
  fn(ctx, u, before, after, t, s) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const [a, b] = [von(t, s), bis(t)];
    const q = s2(u);
    const [x, y] = [mix(a[0], b[0], q), mix(a[1], b[1], q)];
    const dick = mix(mix(a[2], b[2], q), 330, Math.sin(Math.PI * q) ** 2 * 0.9);
    before(ctx);
    const auf = mix(0, 2300, s2(lin(0.28, 1, u)) ** 1.5);
    if (auf > dick) klipp(ctx, kreis(x, y, auf), (c) => after(c));
    ctx.save();
    ctx.globalAlpha *= Math.min(1, u * 9) * (1 - s2(lin(0.72, 1, u)));
    halo(ctx, x, y, Math.max(auf * 1.15, dick * 3.4), '#ffd98a', 0.7);
    form(ctx, kreis(x, y, dick), farbe, orb(x, y, dick, '#ffffff', 0.6));
    ctx.restore();
  },
});
/** Der letzte Tropfen fällt aus dem Schlauch auf uns zu, in ihm liegt schon das neue Bild. von(t, s) = [x, y] */
export const tropfenwisch = ({ von, lead, dur }) => ({
  k: 'fn', lead, dur,
  fn(ctx, u, before, after, t, s) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const [ax, ay] = von(t, s);
    const q = 0.35 * u + 0.65 * u * u;
    const g = 14 * lin(0, 0.12, u) + 1560 * q ** 1.7;
    const [x, y] = [mix(ax, 960, s2(lin(0, 0.75, u))), mix(ay, 540, s2(lin(0, 0.75, u))) + 60 * Math.sin(Math.PI * u)];
    const spitz = 1 - s2(lin(0.45, 0.95, u));
    const pfad = (k) => (c) => { const e = g * k; c.moveTo(x, y - e * mix(1, 1.75, spitz)); c.bezierCurveTo(x + e * mix(0.55, 0.16, spitz), y - e * mix(1, 1.1, spitz), x + e, y - e * mix(0.55, 0.62, spitz), x + e, y); c.arc(x, y, e, 0, Math.PI); c.bezierCurveTo(x - e, y - e * mix(0.55, 0.62, spitz), x - e * mix(0.55, 0.16, spitz), y - e * mix(1, 1.1, spitz), x, y - e * mix(1, 1.75, spitz)); c.closePath(); };
    before(ctx);
    form(ctx, pfad(1.07), '#7fc4ee', sh(x - g, y - g, x + g * 0.3, y + g * 0.3, '#f0fbff', 0.9), sh(x + g, y + g, x, y, '#2c5aa8', 0.7));
    klipp(ctx, pfad(1), (c) => { const z = mix(0.5, 1, s2(u)); c.translate(x, y); c.scale(z, z); c.translate(-960, -540); after(c); });
    const glanz = 0.5 * (1 - lin(0.22, 0.5, u));
    if (glanz > 0) klipp(ctx, pfad(1), (c) => form(c, oval(x - g * 0.5, y - g * 0.25, g * 0.13, g * 0.34, 0.5), rgba('#ffffff', glanz)));
    return undefined;
  },
});

/** Naht zu Station D wie nahtCD, nur steht die Person am Ende genau dort, wo das Bild 3.01 sie zeichnet: s ist die Zeile von 3.01, dessen Kamera wandert von x −20 nach 16 */
export const nahtZuD = (naechste) => ({
  ...nahtCD,
  fn(ctx, u, before, after, t) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const kante = mix(W + 420, -520, s2(u));
    const rand = Array.from({ length: 25 }, (_, i) => { const y = -40 + i * 48; return [kante + 150 * Math.sin(y * 0.0042 + 0.7) + 26 * Math.sin(y * 0.021 + t * 2), y]; });
    before(ctx);
    klipp(ctx, [...rand, [W + 60, H + 60], [W + 60, -60]], (c) => after(c));
    ctx.save();
    ctx.globalAlpha *= Math.sin(Math.PI * u);
    strich(ctx, rand, rgba('#ffcf8c', 0.5), 10);
    ctx.restore();
    const [x, y, h] = FEST.skepsis;
    const cam = -mix(-20, 16, lin(naechste.a - 0.7, naechste.b, t));
    vorn(ctx, x + cam * s2(lin(0, 0.6, u)), y, h, { t, l: 0.35, r: 1 });
    return undefined;
  },
});
