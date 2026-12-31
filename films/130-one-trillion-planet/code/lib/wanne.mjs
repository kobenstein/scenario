// Die Wanne: das Leitbild von Film #130 und seines Thumbnails. Gebaut von Station B, benutzt von allen Stationen, nicht nachbauen.
//
//   wanne(…)          nur die Wanne: weiße Emaille auf Löwenfüßen, mit Wasser, frei zu stellen und in jeder Größe
//   wannenbild(…)     das ganze Bild: die Wanne als Gebirge in der Nacht, Messinghahn, du winzig am Rand; auch im Morgenlicht, mit Leiter und Leuten
//   wannenschnitt(…)  Querschnitt: Wand, Wasser, Wasserlinie, Abfluss
//   fliesenrand(…)    ganz nah am Rand: die Fliesenreihen sind die Messlatte, das Wasser steigt daran hoch
//   aufWanne(…)       Schrift, die sich um den Bauch der Wanne legt
//
// Alles sind reine Funktionen von t. cam = { x, y, z } wie bei layer(). wasser 0..1 = leer bis randvoll, strahl 0..1 = zu bis ganz offen, morgen 0..1 = Nacht bis erstes Morgenlicht.
import {
  art, blob, clamp, form, halo, H, layer, lin, LOOK, memo, mix, mixHex, orb, osc, P, personF, personS, plate, prng, rgba, s2, scaled, sh, soft, trace, type, W, widthOf,
} from '../../../../bausatz/index.mjs';
import { hahn } from './zeichen.mjs';

// ── Hilfen ──
const stufe = (a, b, u, n = 16) => mixHex(a, b, Math.round(clamp(u) * n) / n);
const oval = (x, y, rx, ry, a = 0) => (c) => c.ellipse(x, y, Math.max(0.01, rx), Math.max(0.01, ry), a, 0, 2 * Math.PI);
const kasten = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
const linie = (ctx, punkte, farbe, breit) => {
  ctx.save();
  Object.assign(ctx, { strokeStyle: farbe, lineWidth: breit, lineCap: 'round', lineJoin: 'round' });
  ctx.beginPath();
  trace(ctx, punkte, false);
  ctx.stroke();
  ctx.restore();
};
const zahlen = (name, seed, n) => memo(`wanne zahlen ${name}`, () => { const r = prng(seed); return Array.from({ length: n }, () => r()); });

/** Farben der Emaille und des Wassers zwischen Nacht (0) und Morgen (1). Das dunkle Wasser ist das CO2, es bleibt immer dunkler als alles ringsum. */
export const emaille = (m = 0) => ({
  licht: stufe('#f7f4ea', '#fff6e0', m), grund: stufe('#a9b6e2', '#ecd9cf', m), halb: stufe('#6d7dc2', '#bfa3bd', m), schatten: stufe('#2a3680', '#7d6aa0', m), tief: stufe('#121a50', '#43407c', m),
});
export const WASSER = { grund: '#10204f', hell: '#3f63b8', glanz: '#a9c1f4', tief: '#0a1440' };

// ════ die Wanne allein ════
// Einheiten: 1000 = Breite des Wannenrands, Ursprung auf dem Boden mitten zwischen den Füßen, y nach unten
export const MASS = { rand: -412, rx: 500, innen: 462, boden: -74, fussX: 322 };
/** Der Bauch der Wanne: Punkte der linken Seite von oben nach unten, rechts gespiegelt */
const BAUCH = [[-494, -412], [-492, -330], [-470, -232], [-412, -142], [-318, -86], [-236, -66]];
const bauchpfad = (ry) => (c) => {
  c.moveTo(BAUCH[0][0], BAUCH[0][1]);
  c.bezierCurveTo(-494, -290, -470, -190, -396, -128);
  c.bezierCurveTo(-340, -84, -280, -70, -220, -62);
  c.bezierCurveTo(-120, -46, 120, -46, 220, -62);
  c.bezierCurveTo(280, -70, 340, -84, 396, -128);
  c.bezierCurveTo(470, -190, 494, -290, 494, -412);
  c.ellipse(0, MASS.rand, 494, ry, 0, 0, Math.PI);
  c.closePath();
};

/** Ein Löwenfuß aus Messing: Blatt am Bauch, geschwungenes Bein, Pranke mit vier Zehen und Krallen. Ursprung auf dem Boden, seite −1 | 1 = nach links oder rechts gestellt, hell 0..1 */
export function loewenfuss(ctx, x, y, k, seite = 1, { hell = 1, licht = -1, morgen = 0 } = {}) {
  const [gl, g, s, t] = [stufe('#7c86bf', '#ffe9ae', hell), stufe('#4a4f92', P.g3, hell), stufe('#20265e', P.g4, hell), stufe('#0f1440', stufe(P.g5, '#6a3d2c', morgen), hell)];
  scaled(ctx, x, y, k, (c) => {
    const l = licht * seite;
    form(c, (q) => blob(q, [[-76, -196, 1], [-30, -214], [34, -204], [78, -168], [84, -122], [58, -82], [44, -52], [60, -30], [92, -20], [100, -2, 1], [-40, 0, 1], [-48, -34], [-26, -72], [-30, -112], [-62, -148]], { k: 0.8 }), g,
      sh(l * 96, -150, -l * 14, -110, gl, 0.92), sh(-l * 90, -80, l * 6, -80, s, 0.85), sh(0, 6, 0, -54, t, 0.7));
    // Akanthusblatt über dem Knie: drei Lappen mit heller Mittelrippe
    for (const [lap, st] of [[[[-70, -192, 1], [-20, -206], [22, -176], [30, -128], [8, -96, 1], [-20, -118], [-46, -150]], 0.42], [[[-4, -206, 1], [40, -198], [74, -164], [70, -126], [46, -104, 1], [28, -134], [22, -170]], 0.3]]) {
      form(c, (q) => blob(q, lap, { k: 0.8 }), mixHex(g, gl, st), sh(l * 80, -190, -l * 20, -130, gl, 0.7), sh(0, -92, 0, -150, s, 0.7));
    }
    linie(c, [[-60, -188], [-24, -166], [2, -132], [10, -104]], rgba(t, 0.55), 5);
    linie(c, [[6, -198], [40, -172], [50, -136], [46, -110]], rgba(t, 0.55), 5);
    linie(c, [[-18, -84], [4, -66], [34, -58]], rgba(t, 0.45), 6);
    // Zehen und Krallen
    for (const [zx, r] of [[-20, 23], [14, 25], [48, 25], [80, 21]]) {
      form(c, oval(zx, -20, r, r * 0.95), g, sh(zx + l * r, -34, zx - l * 4, -16, gl, 0.95), sh(zx - l * r, 0, zx, -14, t, 0.7));
      form(c, [[zx - 7, -7], [zx + 8, -7], [zx + 3, 9]], stufe('#8b94c8', '#fff4d6', hell));
    }
  }, 0, seite < 0);
}

/** Wasserfläche in der Wanne, geschnitten auf die Öffnung. trifft = [x, Stärke] = wo der Strahl auftrifft */
function wasserflaeche(c, t, { wasser, ry, morgen, trifft, spiegel, licht }) {
  const tiefe = mix(150, 13, clamp(wasser));
  const y = MASS.rand + tiefe;
  const rx = MASS.innen - tiefe * 0.22;
  const r = ry * (rx / MASS.innen) - 12;
  form(c, oval(0, y, rx, r), stufe(WASSER.grund, '#1c3a74', morgen),
    sh(0, y - r, 0, y + r * 0.7, stufe('#2a4690', '#5d74b0', morgen), 0.75),
    sh(-licht * rx, y, -licht * rx * 0.2, y, WASSER.tief, 0.7),
    (q) => { // der Himmel darin: Wolken als helle Bänke, kopfüber
      for (const [cx, cy, l, a] of [[-250, -0.35, 170, 0.5], [-90, 0.1, 230, 0.42], [150, -0.5, 150, 0.4], [250, 0.35, 190, 0.32], [-310, 0.45, 120, 0.3]]) {
        const px = cx + 22 * Math.sin(t * 0.21 + cx) + t * 1.6 % 1;
        form(q, oval(px, y + cy * r, l * 0.5, r * 0.1), rgba(stufe('#7f97dc', '#ffd9b0', morgen), a * spiegel));
        form(q, oval(px + l * 0.16, y + cy * r + r * 0.09, l * 0.36, r * 0.08), rgba(stufe('#a9bcf0', '#ffe6c4', morgen), a * 0.8 * spiegel));
      }
      const mx = licht * 236; // die Lichtstraße des Mondes
      for (let i = 0; i < 9; i++) {
        const v = i / 8;
        const b = mix(16, 58, v) * (1 + 0.24 * Math.sin(t * 2.1 + i * 1.9));
        form(q, oval(mx + 8 * Math.sin(t * 1.3 + i * 2.2), y - r + 2 * r * (0.08 + 0.84 * v), b, 2.6 + 1.6 * v), rgba(stufe('#fff6d8', '#fff2cc', morgen), 0.85 - 0.3 * v));
      }
    });
  if (trifft && trifft[1] > 0.004) { // wo der Strahl auftrifft: Ringe, die nach außen laufen
    const [tx, stark] = trifft;
    c.save();
    c.beginPath();
    oval(0, y, rx, r)(c);
    c.clip();
    for (let i = 0; i < 5; i++) {
      const u = ((t * 0.55 + i / 5) % 1 + 1) % 1;
      c.strokeStyle = rgba('#b9cdf8', 0.62 * (1 - u) * lin(0, 0.12, u) * (0.35 + 0.65 * stark));
      c.lineWidth = 3.2;
      c.beginPath();
      oval(tx, y + 4, 26 + 190 * u * (0.5 + 0.5 * stark), (26 + 190 * u * (0.5 + 0.5 * stark)) * 0.2)(c);
      c.stroke();
    }
    form(c, oval(tx, y + 3, 34 * (0.4 + 0.6 * stark), 8 * (0.5 + 0.5 * stark)), rgba('#dfe9ff', 0.75));
    c.restore();
  }
  return y;
}

/**
 * wanne(ctx, x, y, breite, { t, wasser, licht, morgen, ry, fuesse, trifft, spiegel, auf }): die riesige weiße Emaille-Wanne auf Löwenfüßen, ohne Hahn und ohne Landschaft.
 * x, y = Boden mitten zwischen den Füßen · breite = Breite des Rands in px (Höhe 0,41 × breite) · wasser 0..1 = Stand · licht −1 | 1 = Seite, von der das Licht kommt · morgen 0..1
 * ry = halbe Höhe der Öffnung in Einheiten, größer = wir sehen weiter hinein · fuesse: false lässt sie weg · trifft [x, 0..1] = wo und wie stark der Strahl ins Wasser fällt (Einheiten)
 * dorf 0..1 = warmes Licht von unten am Bauch
 * auf(c, { ry }) malt auf den Bauch, etwa mit aufWanne() · hinten(c), vorn(c) = etwas, das am hinteren Rand hinter dem vorderen steht oder ganz davor
 */
export function wanne(ctx, x, y, breite, { t = 0, wasser = 0.8, licht = -1, morgen = 0, ry = 84, fuesse = true, trifft = null, spiegel = 1, auf = null, hinten = null, dorf = 0 } = {}) {
  const e = emaille(morgen);
  scaled(ctx, x, y, breite / 1000, (c) => {
    if (fuesse) for (const s of [-1, 1]) loewenfuss(c, s * 236, -26, 0.66, s, { hell: 0.25 + 0.35 * morgen, licht, morgen });
    // hintere Innenwand
    form(c, oval(0, MASS.rand, 506, ry + 10), e.halb, sh(licht * 506, 0, 0, 0, e.grund, 0.8));
    form(c, oval(0, MASS.rand, MASS.innen, ry - 12), e.halb,
      sh(-licht * MASS.innen, 0, licht * 60, 0, e.licht, 0.85), sh(licht * MASS.innen, 0, licht * 150, 0, e.schatten, 0.9), sh(0, MASS.rand - ry, 0, MASS.rand - ry * 0.35, e.schatten, 0.35),
      (q) => wasserflaeche(q, t, { wasser, ry, morgen, trifft, spiegel, licht }));
    // hinterer Rand, umgelegt
    form(c, (q) => {
      q.ellipse(0, MASS.rand, 508, ry + 13, 0, Math.PI, 2 * Math.PI);
      q.ellipse(0, MASS.rand, MASS.innen, ry - 12, 0, 0, Math.PI, true);
      q.closePath();
    }, e.grund, sh(licht * 508, 0, licht * 60, 0, e.licht, 0.95), sh(-licht * 508, 0, -licht * 130, 0, e.halb, 0.85));
    hinten?.(c, { ry });
    // Bauch: Mondlicht von einer Seite, Schatten auf der anderen, unten dunkel, dazu der lange Glanz der Emaille
    form(c, bauchpfad(ry), e.grund,
      sh(licht * 500, -300, licht * 60, -250, e.licht, 0.95),
      sh(-licht * 470, -210, licht * 10, -290, e.schatten, 0.92),
      sh(-licht * 500, -180, -licht * 230, -230, e.tief, 0.75),
      sh(0, -44, 0, -190, e.schatten, 0.9),
      sh(0, -40, 0, -112, e.tief, 0.7),
      ...(dorf > 0 ? [sh(-140, -36, -90, -150, '#ffb35c', 0.62 * dorf), sh(-300, -90, -210, -190, '#ffb35c', 0.4 * dorf)] : []), // das Dorf leuchtet von unten herauf
      (q) => {
        // der Glanz: ein schmales Fenster aus Licht, das der Rundung folgt
        form(q, (p) => blob(p, [[licht * 404, -322], [licht * 372, -316], [licht * 352, -214], [licht * 300, -140], [licht * 320, -136], [licht * 384, -204]].map(([px, py]) => [px, py + ry * 0.35])), rgba('#ffffff', 0.55 + 0.2 * morgen));
        // Schatten unter dem Rand
        form(q, (p) => { p.ellipse(0, MASS.rand + 34, 500, ry, 0, 0, Math.PI); p.ellipse(0, MASS.rand - 40, 520, ry, 0, Math.PI, 0, true); p.closePath(); }, rgba(e.tief, 0.42));
      });
    auf?.(c, { ry });
    // vorderer Rand: eine dicke Rolle
    form(c, (q) => {
      q.ellipse(0, MASS.rand, 508, ry + 13, 0, 0, Math.PI);
      q.ellipse(0, MASS.rand, MASS.innen, ry - 12, 0, Math.PI, 0, true);
      q.closePath();
    }, e.grund, sh(licht * 508, 0, licht * 20, 0, e.licht, 0.98), sh(-licht * 508, 0, -licht * 90, 0, e.halb, 0.9), sh(0, MASS.rand + ry + 16, 0, MASS.rand + ry - 12, e.halb, 0.55));
    linie(c, Array.from({ length: 41 }, (_, i) => { const w = Math.PI * (0.06 + 0.88 * (i / 40)); return [486 * Math.cos(w), MASS.rand + (ry - 3) * Math.sin(w)]; }), rgba('#ffffff', 0.5), 4);
    if (fuesse) for (const s of [-1, 1]) loewenfuss(c, s * MASS.fussX, 0, 1, s, { hell: s === licht ? 1 : 0.72, licht, morgen });
  });
}

/**
 * aufWanne(c, { ry }, text, { size, tief, share, farbe, mitte }): Schrift auf dem Bauch der Wanne, sie folgt seiner Rundung. Für die Angabe auf in wanne() und wannenbild():
 *   auf: (c, m) => aufWanne(c, m, 'THE TUB = THE AIR', { tief: 130 })
 * size in Einheiten der Wanne (1000 = ihre Breite) · tief = Grundlinie unter dem Rand · share 0..1 = von links nach rechts da · mitte = Winkel der Mitte in rad (0 = vorn)
 */
export function aufWanne(c, { ry }, text, { size = 74, tief = 130, share = 1, farbe = '#1b2566', font = 'serif', weight = 600, sp = 0, mitte = 0, a = 1 } = {}) {
  const stil = { size, font, weight, sp };
  const weite = widthOf(c, text, stil);
  const radius = 500 - 0.06 * tief;
  const biegung = ry * 0.92 * clamp(1 - tief / 330); // der Bauch wird nach unten flacher, die Zeilen mit ihm
  for (let i = 0; i < text.length; i++) {
    const an = s2(lin(i / text.length, (i + 3) / (text.length + 2), share));
    if (an <= 0) continue;
    const m = widthOf(c, text.slice(0, i), stil) + widthOf(c, text[i], stil) / 2 - weite / 2;
    const w = mitte + m / radius;
    c.save();
    c.translate(radius * Math.sin(w), MASS.rand + tief + ry * 0.9 - biegung * (1 - Math.cos(w)) + 8 * (1 - an));
    c.transform(Math.cos(w), -Math.sin(w) * (biegung / radius), 0, 1, 0, 0);
    type(c, text[i], 0, 0, { ...stil, align: 'center', color: farbe, a: a * an });
    c.restore();
  }
}

// ════ das ganze Bild: die Wanne als Gebirge ════
/** Wo alles steht, in px der Bildebene (Tiefe 1). Der Strahl fällt bei x = hahn[0]. */
export const ORT = { x: 890, y: 906, b: 1230, hahn: [1150, 338, 292], du: [462, 330], saeule: 1742, mond: [474, 250, 128] };
const inBild = (px, py) => [ORT.x + px * ORT.b / 1000, ORT.y + py * ORT.b / 1000];

const himmelNacht = () => memo('wanne himmel nacht', () => plate(2700, 1500, (x, y) => {
  const mond = Math.hypot((x - 864) / 860, (y - 460) / 620);
  return clamp(0.1 + 0.3 * lin(250, 1150, y) + 0.5 * Math.exp(-((mond * 1.25) ** 2)));
}, [[0, '#080c2c'], [0.25, '#131b56'], [0.5, '#283a8c'], [0.78, '#5a6cb8'], [1, '#a9aedc']], { grain: 0.26, seed: 131 }));
const himmelMorgen = () => memo('wanne himmel morgen', () => plate(2700, 1500, (x, y) => {
  const sonne = Math.hypot((x - 760) / 1300, (y - 1010) / 640);
  return clamp(0.08 + 0.46 * lin(150, 1050, y) + 0.52 * Math.exp(-((sonne * 1.3) ** 2)));
}, [[0, '#4a5fae'], [0.25, '#8f8cc4'], [0.5, '#e3a9a4'], [0.75, '#ffc98c'], [1, '#fff0c4']], { grain: 0.22, seed: 132 }));
const grate = [ // Bergketten hinter der Wanne: [Tiefe, Grundlinie, Höhe, Wellenlänge, Nacht, Morgen, Kante Nacht, Kante Morgen]
  [0.3, 742, 190, 1, '#2b3a88', '#a98cb4', '#6a7cc6', '#ffd2a4'],
  [0.46, 800, 150, 1.6, '#1d2a70', '#7f6ca2', '#5164b4', '#ffbf90'],
];
const gratpunkte = (nr, basis, hoch, dicht) => memo(`wanne grat ${nr}`, () => {
  const w = zahlen(`grat ${nr}`, 140 + nr, 60);
  return Array.from({ length: 29 }, (_, i) => {
    const x = -500 + i * 105;
    const gipfel = (0.35 + 0.65 * w[i]) * (i % 2 ? 1 : 0.42) * (0.72 + 0.28 * Math.sin(i * dicht + nr * 2));
    return [x, basis - hoch * gipfel];
  });
});
const huegel = (nr, basis, hoch, weit, von = -700, bis = 2700) => memo(`wanne huegel ${nr}`, () => Array.from({ length: 58 }, (_, i) => {
  const x = von + ((bis - von) * i) / 57;
  return [x, basis - hoch * (0.5 + 0.5 * Math.sin(x / weit + nr * 1.7)) - 0.3 * hoch * Math.sin(x / (weit * 0.37) + nr)];
}));
/** Ein kleines Haus mit Licht im Fenster, w px breit */
function haeuschen(c, x, y, w, { an = 1, morgen = 0, gross = false } = {}) {
  const wand = stufe('#3a489a', '#c99a94', morgen);
  form(c, kasten(x - w / 2, y - w * 0.6, w, w * 0.62), wand, sh(x - w / 2, 0, x + w * 0.2, 0, stufe('#6a7ac4', '#ffe0b4', morgen), 0.7));
  form(c, [[x - w * 0.62, y - w * 0.56], [x - w * 0.1, y - w * 1.05], [x + w * 0.62, y - w * 0.56]], stufe('#141c56', '#7a4c74', morgen), sh(x - w * 0.6, y - w, x + w * 0.1, y - w * 0.6, stufe('#53639f', '#ffb98a', morgen), 0.6));
  if (an > 0) {
    halo(c, x, y - w * 0.3, w * (gross ? 1.7 : 1.3), P.amber, 0.75 * an * (1 - 0.6 * morgen));
    form(c, kasten(x - w * 0.14, y - w * 0.42, w * 0.28, w * 0.26), stufe(wand, P.g1, an));
  }
}
const wolkenbank = (key, seed, farben) => soft(`wanne wolke ${key}`, 1700, 330, (c) => {
  const w = zahlen(`wolke ${key}`, seed, 120);
  for (let i = 0; i < 26; i++) {
    const u = i / 25;
    const [x, y, g] = [190 + 1320 * u, 190 + 40 * (w[i] - 0.5), (34 + 52 * w[30 + i]) * Math.sin(Math.PI * (0.1 + 0.8 * u))];
    form(c, oval(x, y, g * 2.4, g), farben[0], sh(x - g, y - g, x + g * 0.4, y + g * 0.5, farben[1], 0.8));
  }
}, 14);

const tannen = (key, seed, farben) => art(`wanne tannen ${key}`, 520, 90, (c) => {
  const w = prng(seed);
  for (let i = 0; i < 30; i++) {
    const [x, h] = [16 + 488 * w(), 26 + 42 * w()];
    for (const v of [0, 0.3, 0.56]) form(c, [[x - h * (0.1 + 0.2 * (0.4 + v)), 84 - h * (0.74 - v)], [x, 84 - h * (1.06 - v * 0.0) + h * (0.56 - v) * 0.4], [x + h * (0.1 + 0.2 * (0.4 + v)), 84 - h * (0.74 - v)]], farben[0], sh(x - h * 0.3, 0, x + h * 0.06, 0, farben[1], 0.55));
    form(c, kasten(x - 2, 78, 4, 10), farben[0]);
  }
}, 2);

/** Standrohr des Hahns: eine Säule aus Messing, die weit rechts aus dem Hügel wächst und in den Zulauf übergeht */
function standrohr(c, hell, morgen) {
  const [hx, hy, g] = ORT.hahn;
  const k = g / 100;
  const [oben, unten] = [hy - 58 * k, hy - 34 * k];
  const d = unten - oben;
  const x = ORT.saeule;
  const [li, gr, sc] = [stufe('#6d78b8', P.g1, hell), stufe('#343c7c', P.g3, hell), stufe('#141a48', stufe(P.g5, '#7a4a34', morgen), hell)];
  form(c, (q) => { q.moveTo(x - d * 0.6, oben); q.bezierCurveTo(x + d * 0.35, oben, x + d * 0.5, oben + d * 0.3, x + d * 0.5, oben + d); q.lineTo(x + d * 0.5, 1060); q.lineTo(x - d * 0.5, 1060); q.lineTo(x - d * 0.5, unten + d * 0.25); q.bezierCurveTo(x - d * 0.5, unten, x - d * 0.52, unten, x - d * 0.6, unten); q.closePath(); }, gr,
    sh(x - d * 0.5, 0, x - d * 0.06, 0, li, 0.9), sh(x + d * 0.5, 0, x - d * 0.02, 0, sc, 0.92), sh(0, 960, 0, 700, sc, 0.7));
  for (const yy of [unten + d * 0.5, unten + d * 3.1, unten + d * 5.7]) form(c, (q) => q.roundRect(x - d * 0.68, yy, d * 1.36, d * 0.3, 5), gr, sh(x - d * 0.68, 0, x, 0, li, 0.95), sh(x + d * 0.68, 0, x + d * 0.1, 0, sc, 0.9));
}

/** Die Leiter zum Handrad: von [x0, y0] nach [x1, y1]. ort(u) = Punkt auf ihr */
export const LEITER = { von: [1520, 948], bis: [1196, 96] };
export const leiterOrt = (u) => [mix(LEITER.von[0], LEITER.bis[0], u), mix(LEITER.von[1], LEITER.bis[1], u)];
function leiterbild(c, t, da, leute, morgen) {
  const [holz, hell] = [stufe('#5a5a92', '#b98858', morgen), stufe('#a9b4e0', '#ffe9b8', morgen)];
  const w = Math.atan2(LEITER.bis[1] - LEITER.von[1], LEITER.bis[0] - LEITER.von[0]);
  const [nx, ny] = [-Math.sin(w) * 13, Math.cos(w) * 13];
  const ende = leiterOrt(da);
  for (let i = 1; i < 44 * da; i++) { const [px, py] = leiterOrt(i / 44); linie(c, [[px - nx, py - ny], [px + nx, py + ny]], holz, 4); }
  for (const s of [-1, 1]) { linie(c, [[LEITER.von[0] + s * nx, LEITER.von[1] + s * ny], [ende[0] + s * nx, ende[1] + s * ny]], holz, 6); linie(c, [[LEITER.von[0] + s * nx - 2, LEITER.von[1] + s * ny], [ende[0] + s * nx - 2, ende[1] + s * ny]], rgba(hell, 0.8), 2); }
  for (const { u, look, hair = 'short', h = 62, dx = 0 } of leute) {
    if (u > da) continue;
    const [px, py] = leiterOrt(u);
    const steigt = Math.sin(t * 3 + u * 40);
    personF(c, px + 2 + dx, py + 8, h, { t: t + u * 9, look, hair, back: 1, arms: 'reach', raise: 0.5 + 0.3 * steigt, ph: t * 0.4 + u * 7, amp: 0.45, l: 1, r: 0.3 });
  }
}

/**
 * wannenbild(ctx, t, cam, { wasser, strahl, morgen, dreh, du, auf, spiegel, haus, leiter, leute, wolken, dazu }): das Leitbild. Riesige weiße Wanne auf Löwenfüßen als Gebirge, darüber der Messinghahn, du winzig am Rand.
 * cam = { x, y, z } der Kamera (z 1 = das ganze Bild) · wasser 0..1 = Stand · strahl 0..1 = Stärke · dreh = Drehung des Handrads in rad (ohne Angabe aus strahl)
 * morgen 0..1 = Licht: 0 Mondnacht, 1 erstes Morgenlicht (Schluss des Films) · du: false = niemand am Rand, sonst { x, y, h, blick } überschreibt den Platz
 * auf(c, m) malt auf den Bauch, siehe aufWanne() · haus 0..1 = dein kleines Haus links am Hügel, Licht im Fenster · leiter 0..1 = wie weit die Leiter zum Handrad steht
 * leute = [{ u, look, hair, h, dx }] auf der Leiter, u 0..1 = wie weit oben · wolken 0..1 = Wolkenbank vor dem Bauch · hinten(c) = etwas am hinteren Rand, in Einheiten der Wanne · dazu(c) = ganz vorn, in px
 * gras 0..1 = Halme auf dem nächsten Hügel (aus, wenn die Kamera ganz nah ist) · tropfen 0..1 = hängt am Hahn, wenn er zu ist. Gibt { rad: [x, y, r] } des Handrads in der Bildebene zurück; auf dem Schirm mit imWannenbild(cam, x, y).
 */
export function wannenbild(ctx, t, cam = {}, {
  wasser = 0.86, strahl = 1, morgen = 0, dreh = null, du = {}, auf = null, spiegel = 1, haus = 1, leiter = 0, leute = [], wolken = 1, hinten = null, dazu = null, tropfen = 0, gras = 1,
} = {}) {
  const m = Math.round(clamp(morgen) * 32) / 32;
  const w = zahlen('sterne', 133, 240);
  layer(ctx, cam, 0.12, (c) => {
    c.drawImage(himmelNacht(), -390, -210);
    if (m > 0) { c.save(); c.globalAlpha *= m; c.drawImage(himmelMorgen(), -390, -210); c.restore(); }
    if (m < 1) {
      for (let i = 0; i < 80; i++) { c.fillStyle = rgba('#e6ecff', (0.25 + 0.6 * w[i * 3 + 2]) * (1 - m) * (0.75 + 0.25 * Math.sin(t * 1.7 + i * 2.3))); const g = 1.4 + 1.8 * w[(i * 7) % 240]; c.fillRect(-300 + 2500 * w[i * 3], -160 + 640 * w[i * 3 + 1] ** 1.4, g, g); }
      const [mx, my, mr] = ORT.mond;
      halo(c, mx, my, mr * 5.4, '#c9d0f6', 0.75 * (1 - m));
      form(c, oval(mx, my, mr, mr), rgba('#fff3d2', 1 - m), sh(mx + mr, my + mr, mx - mr * 0.1, my, '#d9c79e', 0.7 * (1 - m)));
    }
    if (m > 0) { halo(c, 330, mix(1010, 742, m), 760, '#ffd694', 0.9 * m, { flat: 0.8 }); form(c, oval(330, mix(960, 716, m), 78, 78), rgba('#fff6d6', s2(m))); }
  });
  for (const [nr, [tief, basis, hoch, dicht, nacht, tag, kn, kt]] of grate.entries()) {
    layer(ctx, cam, tief, (c) => {
      const p = gratpunkte(nr, basis, hoch, dicht);
      form(c, [...p, [2500, 1300], [-500, 1300]], stufe(nacht, tag, m), sh(0, basis + 90, 0, basis - hoch * 0.8, stufe('#4a5cae', '#e9b7ae', m), 0.75));
      for (let i = 1; i < p.length - 1; i++) if (p[i][1] < p[i - 1][1] && p[i][1] < p[i + 1][1]) form(c, [p[i - 1], p[i], [p[i][0] + 16, p[i][1] + 60], [p[i][0] - 14, basis]], rgba(stufe(kn, kt, m), 0.34));
    });
  }
  layer(ctx, cam, 0.72, (c) => { // die Hügel, auf denen die Wanne steht, mit einem Dorf
    const p = huegel(1, 884, 44, 210);
    form(c, [...p, [2700, 1500], [-700, 1500]], stufe('#17225f', '#6f5d92', m), sh(0, 1000, 0, 832, stufe('#3c4e9e', '#e7a88e', m), 0.8));
    // das Dorf: winzige Häuser bis unter den Bauch, ihr Licht hängt als warmer Dunst darüber
    const v = zahlen('dorf', 137, 160);
    const boden = (px) => p.reduce((a, b2) => (Math.abs(b2[0] - px) < Math.abs(a[0] - px) ? b2 : a))[1];
    for (const [px, py, r, a] of [[300, 880, 420, 0.6], [900, 884, 560, 0.75], [1560, 884, 420, 0.55]]) halo(c, px, py, r, '#ffa24e', a * (1 - 0.8 * m), { flat: 0.34 });
    for (let i = 0; i < 46; i++) {
      const px = 20 + 1900 * ((i + 0.7 * v[i]) / 46);
      haeuschen(c, px, boden(px) + 5 + 22 * v[50 + i] ** 2, 13 + 8 * v[100 + i], { an: v[(i * 3) % 160] > 0.2 ? 1 - 0.7 * m : 0, morgen: m });
    }
    const kx = 648; const ky = boden(kx) + 10; // der Kirchturm, der höchste Bau weit und breit
    form(c, [[kx - 6, ky], [kx - 6, ky - 34], [kx, ky - 58], [kx + 6, ky - 34], [kx + 6, ky]], stufe('#4a56a4', '#c99a94', m), sh(kx - 7, 0, kx + 3, 0, stufe('#ffc988', '#ffe0b4', m), 0.7));
  });
  let rad = null;
  layer(ctx, cam, 1, (c) => {
    // ihr Schatten liegt auf dem Hügel, vom Licht weg
    form(c, (q) => blob(q, [[430, 918], [900, 890], [1500, 892], [2180, 930], [2300, 1010], [1500, 1010], [700, 970]]), rgba(stufe('#070b30', '#3a2c60', m), 0.6));
    const [hx, hy, hg] = ORT.hahn;
    const hell = 0.86 + 0.14 * m;
    standrohr(c, 0.55 + 0.35 * m, m);
    const spiegelY = ORT.y + (MASS.rand + mix(150, 13, wasser)) * ORT.b / 1000;
    // du am hinteren Rand, links: winzig
    const person = (q, art) => {
      const [dx, dy] = [du.x ?? ORT.du[0], du.y ?? ORT.du[1]];
      const h = du.h ?? 62;
      if (art === 's') personS(q, dx, dy, h, { t, look: LOOK.yellow, l: 1, r: 0.6, nod: 0.3 });
    };
    wanne(c, ORT.x, ORT.y, ORT.b, { t, wasser, morgen: m, trifft: [(hx - ORT.x) / ORT.b * 1000, strahl], spiegel, auf, dorf: 1 - m, hinten: (q, mm) => { if (hinten) hinten(q, mm); } });
    if (du) person(c, 's');
    const h = hahn(c, hx, hy, hg, { ansicht: 'seite', flip: true, auf: strahl, t, dreh, fall: spiegelY - hy + 6, hell, licht: 1, rohr: ORT.saeule - hx - 40, tropfen });
    rad = h.rad;
    if (leiter > 0) leiterbild(c, t, leiter, leute, m);
  });
  layer(ctx, cam, 1.06, (c) => { // ein Schwarm zieht vor dem Bauch vorbei, klein wie Staub
    for (let i = 0; i < 9; i++) {
      const bx = 380 + ((t * 26 + i * 31 + 400) % 1150); const by = 690 - 0.06 * bx + 26 * Math.sin(i * 2.3) + 9 * Math.sin(t * 0.8 + i); const f = 5.5 * Math.sin(t * 9 + i * 1.7);
      linie(c, [[bx - 9, by - f], [bx, by], [bx + 9, by - f]], rgba(stufe('#16205c', '#5a4478', m), 0.85 * lin(380, 460, bx) * (1 - lin(1450, 1530, bx))), 2.6);
    }
  });
  if (wolken > 0) layer(ctx, cam, 1.12, (c) => { // Wolken ziehen vor dem Bauch vorbei: so hoch ist sie
    c.save();
    c.globalAlpha *= 0.62 * wolken;
    const farben = [stufe('#8a7fb8', '#ffd9bc', m, 4), stufe('#f0cfb0', '#fff3dc', m, 4)]; // von unten warm
    c.drawImage(wolkenbank(`a${Math.round(m * 4)}`, 151, farben), -560 + 26 * Math.sin(t * 0.13) + t * 5 % 40, 676, 1240, 210);
    c.drawImage(wolkenbank(`b${Math.round(m * 4)}`, 152, farben), 1180 + 20 * Math.sin(t * 0.11 + 1), 716, 1180, 190);
    c.restore();
  });
  layer(ctx, cam, 1.34, (c) => { // der nächste Hügel, dicht vor uns
    const p = huegel(3, 984, 60, 330);
    form(c, [...p, [2700, 1700], [-700, 1700]], stufe('#0b1140', '#453868', m), sh(0, 1090, 0, 930, stufe('#22307a', '#b9788a', m), 0.7));
    for (const [tx, ty, sd, k] of [[-60, 4, 0.4], [170, 1, 0.42], [420, 2, 0.4], [650, 3, 0.42], [880, 4, 0.4], [1110, 1, 0.44], [1360, 2, 0.42], [1600, 3, 0.4], [1810, 4, 0.42]].map(([x0, sd0, k0]) => [x0, p.reduce((a, b) => (Math.abs(b[0] - x0 - 260 * k0) < Math.abs(a[0] - x0 - 260 * k0) ? b : a))[1] - 74 * k0, sd0, k0])) c.drawImage(tannen(`${sd} ${Math.round(m * 4)}`, 160 + sd, [stufe('#0a103c', '#3d3266', m, 4), stufe('#4a3f78', '#a8708c', m, 4)]), tx, ty, 520 * k, 90 * k);
    if (haus > 0) haeuschen(c, 262, 950, 58, { an: haus * (1 - 0.35 * m), morgen: m, gross: true });
    const g = zahlen('gras', 154, 120);
    if (gras > 0) for (let i = 0; i < 60; i++) { const x = -200 + 2300 * g[i]; const [, y] = p.reduce((a, b) => (Math.abs(b[0] - x) < Math.abs(a[0] - x) ? b : a)); linie(c, [[x, y + 8], [x + 5 + 5 * Math.sin(t * 1.1 + i), y - 10 - 14 * g[60 + i]]], rgba(stufe('#16205c', '#6a5080', m), gras), 3); }
  });
  if (dazu) layer(ctx, cam, 1, dazu);
  return { rad };
}
/** Wo ein Punkt der Bildebene von wannenbild() bei dieser Kamera auf dem Schirm steht: [x, y, Vergrößerung] */
export const imWannenbild = (cam, x, y) => { const z = cam.z ?? 1; return [W / 2 + (x - W / 2 - (cam.x || 0)) * z, H / 2 + (y - H / 2 - (cam.y || 0)) * z, z]; };
/** Punkt der Wanne (Einheiten wie bei wanne()) in der Bildebene */
export const wannenpunkt = inBild;
/** Höhe der hinteren Wasserkante in der Bildebene bei diesem Stand */
export const wasserkante = (wasser, ry = 84) => { const d = mix(150, 13, clamp(wasser)); const rx = MASS.innen - d * 0.22; return ORT.y + (MASS.rand + d - (ry * (rx / MASS.innen) - 12)) * ORT.b / 1000; };

// ════ der Querschnitt ════
/** Umriss des aufgeschnittenen Innenraums in Einheiten der Wanne (1000 = Breite), leicht flacher als außen; Abfluss in der Mitte des Bodens */
export const SCHNITT = { oben: -430, boden: -96, innen: 446, wand: 34, abfluss: 0, y: (wasser) => mix(-104, -404, clamp(wasser)) };
const innenpfad = (c) => {
  c.moveTo(-446, -430);
  c.bezierCurveTo(-446, -300, -424, -212, -356, -158);
  c.bezierCurveTo(-306, -118, -250, -102, -190, -98);
  c.lineTo(190, -98);
  c.bezierCurveTo(250, -102, 306, -118, 356, -158);
  c.bezierCurveTo(424, -212, 446, -300, 446, -430);
  c.closePath();
};
const aussenpfad = (c) => {
  c.moveTo(-512, -446);
  c.bezierCurveTo(-512, -462, -440, -462, -440, -440);
  c.bezierCurveTo(-446, -300, -424, -212, -356, -158);
  c.lineTo(-300, -124); c.lineTo(300, -124); c.lineTo(356, -158);
  c.bezierCurveTo(424, -212, 446, -300, 440, -440);
  c.bezierCurveTo(440, -462, 512, -462, 512, -446);
  c.bezierCurveTo(514, -424, 490, -420, 486, -412);
  c.bezierCurveTo(482, -280, 462, -190, 384, -122);
  c.bezierCurveTo(330, -78, 270, -62, 200, -58);
  c.lineTo(-200, -58);
  c.bezierCurveTo(-270, -62, -330, -78, -384, -122);
  c.bezierCurveTo(-462, -190, -482, -280, -486, -412);
  c.bezierCurveTo(-490, -420, -514, -424, -512, -446);
  c.closePath();
};
/** Punkt des Schnitts auf dem Schirm */
export const schnittpunkt = (x, y, breite, px, py) => [x + px * breite / 1000, y + py * breite / 1000];
/**
 * wannenschnitt(ctx, x, y, breite, { t, wasser, abfluss, welle, licht, morgen, linie, drin, rinnsal }): die aufgeschnittene Wanne, Messing-Abfluss unten in der Mitte, Wasserlinie als helle Kante.
 * x, y = Boden mitten zwischen den Füßen · wasser 0..1 = Stand · abfluss 0..1 = offen · welle = Höhe der Wellen in Einheiten · linie 0..1 = Leuchten der Wasserlinie
 * drin(c) malt ins Wasser, abgeschnitten an der Wand, in Einheiten der Wanne. Gibt die Höhe der Wasserlinie auf dem Schirm zurück.
 */
export function wannenschnitt(ctx, x, y, breite, { t = 0, wasser = 0.7, abfluss = 1, welle = 3, licht = -1, morgen = 0, linie: glut = 0, drin = null, fuesse = true } = {}) {
  const e = emaille(morgen);
  const wy = SCHNITT.y(wasser);
  const k = breite / 1000;
  scaled(ctx, x, y, k, (c) => {
    if (fuesse) for (const s of [-1, 1]) loewenfuss(c, s * 316, 0, 0.94, s, { hell: s === licht ? 1 : 0.72, licht, morgen });
    // hinter dem Schnitt: die innere Rückwand im Schatten
    form(c, innenpfad, stufe('#4b5cae', '#a58bb2', morgen), sh(licht * 460, -430, licht * 90, -300, stufe('#8d9cd8', '#e6c4bd', morgen), 0.8), sh(-licht * 440, -200, 0, -330, stufe('#27347e', '#6e5a90', morgen), 0.8));
    // Wasser
    c.save();
    c.beginPath();
    innenpfad(c);
    c.clip();
    const o = Array.from({ length: 31 }, (_, i) => { const px = -470 + (940 * i) / 30; return [px, wy + welle * (Math.sin(px * 0.021 + t * 1.5) + 0.6 * Math.sin(px * 0.047 - t * 1.1))]; });
    form(c, [...o, [470, -60], [-470, -60]], stufe(WASSER.grund, '#1c3a74', morgen), sh(0, wy - 4, 0, wy + 120, stufe('#3657a8', '#6f86c0', morgen), 0.85), sh(0, -70, 0, -240, WASSER.tief, 0.85), sh(licht * 460, wy, licht * 160, -220, WASSER.hell, 0.4));
    drin?.(c, { wy });
    linie(c, o, rgba(mixHex(WASSER.glanz, '#fff6d8', Math.round(glut * 8) / 8), 0.95), 5 + 2.5 * glut);
    c.restore();
    // Schnittkante der Wand: helle Emaille
    form(c, aussenpfad, e.grund, sh(licht * 510, -440, licht * 260, -160, e.licht, 0.95), sh(-licht * 500, -200, -licht * 330, -260, e.halb, 0.8), sh(0, -52, 0, -104, e.halb, 0.6));
    // Abfluss aus Messing
    form(c, kasten(-34, -132, 68, 78), stufe(WASSER.grund, '#1c3a74', morgen), sh(0, -54, 0, -120, WASSER.tief, 0.8));
    for (const s of [-1, 1]) form(c, (q) => q.roundRect(s < 0 ? -52 : 34, -134, 18, 118, 5), P.g3, sh(s * 34 + licht * 18, 0, s * 34 - licht * 10, 0, P.g1, 0.9), sh(0, -16, 0, -70, P.g5, 0.7));
    if (abfluss < 1) form(c, kasten(-34, -136, 68 * (1 - abfluss), 14), P.g2, sh(0, -136, 0, -122, P.g1, 0.8));
  });
  return y + wy * k;
}

// ════ ganz nah am Rand: die Fliesen als Messlatte ════
export const KACHEL = { b: 240, h: 150 };
const fliesenwand = () => memo('wanne fliesenwand', () => { // zwei Töne, von links beleuchtet; größer als das Bild
  const [p, c] = [plate(2400, 1500, (x, y) => clamp(0.94 - 0.62 * Math.hypot((x - 640) / 1700, (y - 560) / 1150)), [[0, '#24317e'], [0.4, '#5d6db6'], [0.72, '#a0acdc'], [1, '#dddfe8']], { grain: 0.2, seed: 171 }), null];
  const g = p.getContext('2d');
  for (let r = 0; r < 11; r++) for (let i = -1; i < 11; i++) {
    const [x, y] = [i * KACHEL.b + (r % 2 ? KACHEL.b / 2 : 0), r * KACHEL.h];
    g.fillStyle = 'rgba(30,42,120,.5)';
    g.fillRect(x, y, KACHEL.b, 7);
    g.fillRect(x, y, 7, KACHEL.h);
    g.fillStyle = 'rgba(255,255,255,.4)';
    g.fillRect(x + 9, y + 9, KACHEL.b - 14, 4);
    g.fillRect(x + 9, y + 9, 4, KACHEL.h - 14);
    g.fillStyle = 'rgba(40,54,140,.16)';
    g.fillRect(x + 9, y + KACHEL.h - 12, KACHEL.b - 10, 12);
  }
  return p;
});
/**
 * fliesenrand(ctx, t, cam, { pegel, schrift, nass, davor }): ganz nah an der Wand der Wanne, die Fliesenreihen sind die Messlatte. Das Wasser steigt bis zur Bildhöhe pegel (px) und deckt Reihe um Reihe zu.
 * schrift(c, unter) malt auf die Fliesen; das Wasser liegt darüber, unter Wasser ist sie dunkel und wackelt mit · nass = Breite des nassen Streifens über der Linie · davor(c) = über dem Wasser
 */
export function fliesenrand(ctx, t, cam = {}, { pegel = 700, schrift = null, nass = 26, davor = null } = {}) {
  layer(ctx, cam, 1, (c) => {
    c.drawImage(fliesenwand(), -240, -210);
    schrift?.(c, false);
    const o = Array.from({ length: 41 }, (_, i) => { const x = -240 + 60 * i; return [x, pegel + 7 * Math.sin(x * 0.0085 + t * 1.7) + 4 * Math.sin(x * 0.019 - t * 1.3)]; });
    form(c, [...o, ...o.map(([x, y]) => [x, y - nass * (0.8 + 0.3 * Math.sin(x * 0.013 + 1))]).reverse()], rgba('#5468ba', 0.42)); // eben noch nass
    c.save();
    c.beginPath();
    trace(c, [...o, [2200, 1500], [-240, 1500]], true);
    c.clip();
    c.save(); // unter Wasser: dieselbe Wand, verschoben und dunkel
    c.translate(5 * Math.sin(t * 1.4), 9);
    c.drawImage(fliesenwand(), -240, -210);
    schrift?.(c, true);
    c.restore();
    c.drawImage(memo('wanne unter wasser', () => plate(2400, 900, (x, y) => clamp(y / 420), [[0, '#2a4a9c', 0.62], [0.35, '#152a68', 0.8], [1, '#0a1440', 0.94]], { grain: 0.1, seed: 172 })), -240, pegel - 6);
    form(c, kasten(-240, pegel + 420, 2440, 1200), rgba('#0a1440', 0.94));
    for (let i = 0; i < 16; i++) { // Lichtnetze auf den Fliesen
      const [x, y] = [-160 + i * 148 + 30 * Math.sin(t * 0.7 + i * 2.1), pegel + 34 + ((i * 67) % 210)];
      linie(c, Array.from({ length: 9 }, (_, n) => [x + n * 13, y + 5 * Math.sin(t * 1.3 + i + n * 0.8)]), rgba('#a9c1f4', 0.26 * (1 - ((i * 67) % 210) / 260)), 4);
    }
    c.restore();
    linie(c, o, rgba('#dbe6ff', 0.95), 6);
    linie(c, o.map(([x, y]) => [x, y + 11]), rgba('#4a70c6', 0.8), 5);
    davor?.(c, o);
  });
}
