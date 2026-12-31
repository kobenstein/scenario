// Film #130, Station F, Teil 2: Bauteile für scenes/s6.mjs (Akt 6, „So what do I get?“).
//
//   Übergänge: blaettern (eine Buchseite wird umgeschlagen) · staubwisch (heißer Staub zieht vorbei) · tapetenwisch (Bahnen rollen herab) · lakenwisch (das Laken fliegt über die Linse) · flutwisch (Wasser steigt)
//   hauswand, regenhand, buch, doppelseite, bettraum, … zeichnen je ein Bild, alle hängen nur von t und ihren Angaben ab
import {
  art, blob, canvas, circlePts, clamp, dress, form, H, halo, layer, lin, limb, LOOK, memo, mix, orb, orbIn, P, personF, personS, plate, prng, q4, rgba, s2, scaled, sh, soft, spline, trace, type, W, xo,
} from '../../../../bausatz/index.mjs';
import { hand, handAt, POSE } from '../../../../bausatz/hands.mjs';
import { hahn, topf, tropfen, vorhang } from './zeichen.mjs';
import { flaeche, imBild, kasten, kreis, oval, rund, SKEPSIS, strich, stufe, wuerfel } from './s4b_teile.mjs';
import { mitMaske, ringe } from './s5b_teile.mjs';

const TAU = 2 * Math.PI;
const handbild = (key, size, { kurz = false, weit = 2, ...options }) => art(`F6 hand ${key}`, 2 * weit * size, 2 * weit * size, (c) => { // weit = wie viele Handlängen rundum Platz für den Arm ist
  if (kurz) { c.beginPath(); c.arc(weit * size, weit * size, kurz * size, 0, TAU); c.clip(); } // nur die Hand, der Unterarm kommt vom Bild
  hand(c, weit * size, weit * size, size, { look: SKEPSIS.look, ...options });
}, 1.2);
/** Handbild mit der Mitte der Handfläche auf (x, y), um w gedreht */
/** Dasselbe mit langem Arm: feld = [links, oben, rechts, unten] in Handlängen um die Handfläche, so klein wie nötig */
const legArm = (c, key, x, y, size, [l, o, r, u], options) => c.drawImage(art(`F6 arm ${key}`, (l + r) * size, (o + u) * size, (q) => hand(q, l * size, o * size, size, { look: SKEPSIS.look, ...options, elbow: [(l + options.elbow[0]) * size, (o + options.elbow[1]) * size] }), 1), x - l * size, y - o * size, (l + r) * size, (o + u) * size);
const legHand = (c, key, x, y, size, options, w = 0) => { c.save(); c.translate(x, y); c.rotate(w); const m = (options.weit ?? 2) * size; c.drawImage(handbild(key, size, options), -m, -m, 2 * m, 2 * m); c.restore(); };

const legHand2 = (c, k, key, x, y, ...rest) => { c.save(); c.translate(x, y); c.scale(k, k); legHand(c, key, 0, 0, ...rest); c.restore(); };

// ════ Übergänge ════
/** Die rechte Buchseite wird nach links umgeschlagen, der Rücken steht bei x 960. camA(t), camB(t) = Kamera des alten und des neuen Bilds */
export const blaettern = (camA, camB, lead = 0.5, dur = 1.1) => ({
  k: 'fn', lead, dur,
  fn(ctx, u, before, after, t) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const v = s2(u);
    const halb = (draw, links) => { ctx.save(); ctx.beginPath(); ctx.rect(links ? -200 : W / 2, -200, W / 2 + (links ? 200 : 300), H + 400); ctx.clip(); draw(ctx); ctx.restore(); };
    halb(before, true);
    halb(after, false);
    const k = Math.cos(Math.PI * v);
    ctx.save();
    ctx.translate(W / 2, 0);
    ctx.transform(Math.abs(k), 0.11 * Math.sin(Math.PI * v) * (k > 0 ? -1 : 1), 0, 1, 0, 0);
    ctx.translate(-W / 2, 0);
    ctx.beginPath();
    const r = k > 0 ? 1 : -1;
    const kante = (a, b) => Array.from({ length: 13 }, (_, i) => { const q = i / 12; const m = 1 - q; return [a[0] * m ** 3 + 3 * b[0] * m * m * q + 3 * b[2] * m * q * q + b[4] * q ** 3, a[1] * m ** 3 + 3 * b[1] * m * m * q + 3 * b[3] * m * q * q + b[5] * q ** 3]; });
    const rand = [...kante([0, 40], [150, 0, 420, 6, 890, 12]), ...kante([0, 984], [150, 944, 420, 948, 890, 960]).reverse()];
    trace(ctx, rand.map(([x, y]) => imBild((k > 0 ? camA : camB)(t), 1, 960 + r * x, SEITE.y - 24 + y).slice(0, 2)));
    ctx.clip();
    halb(k > 0 ? before : after, k <= 0);
    form(ctx, k > 0 ? kasten(W / 2, -100, W / 2 + 200, H + 200) : kasten(-200, -100, W / 2 + 200, H + 200), rgba('#1a1648', 0.5 * Math.sin(Math.PI * v)));
    ctx.restore();
  },
});
/** Dieselbe Hand, klein im einen und groß im anderen Bild: wir fahren auf sie zu, sie bleibt dabei deckungsgleich. A(t), B(t) = [Mitte x, Mitte y, Größe] */
export const handfahrt = ({ A, B, lead = 0.45, dur = 1.2 }) => ({
  k: 'fn', lead, dur,
  fn(ctx, u, before, after, t) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const [a, b] = [A(t), B(t)];
    const q = s2(u);
    const g = Math.exp(mix(Math.log(a[2]), Math.log(b[2]), q)); // so groß ist die Hand gerade
    const v = (g - a[2]) / (b[2] - a[2]);
    const [x, y] = [mix(a[0], b[0], v), mix(a[1], b[1], v)];
    const lege = (o, draw) => (c) => { c.translate(x, y); c.scale(g / o[2], g / o[2]); c.translate(-o[0], -o[1]); draw(c); };
    ctx.save();
    lege(a, before)(ctx);
    ctx.restore();
    const da = s2(lin(0.2, 0.62, u));
    if (da <= 0) return undefined;
    const k = g / b[2];
    mitMaske(ctx, lege(b, after), (c) => { // weicher Rand, der mit dem neuen Bild über den Schirm wächst
      const [links, oben, rechts, unten] = [x - b[0] * k, y - b[1] * k, x + (W - b[0]) * k, y + (H - b[1]) * k];
      const saum = 420 * k * (1 - s2(lin(0.6, 1, u)));
      c.fillStyle = `rgba(0,0,0,${da})`;
      c.fillRect(-W, -H, 3 * W, 3 * H);
      if (saum < 1) return;
      for (const [x0, y0, x1, y1] of [[links, 0, links + saum, 0], [rechts, 0, rechts - saum, 0], [0, oben, 0, oben + saum], [0, unten, 0, unten - saum]]) {
        const v2 = c.createLinearGradient(x0, y0, x1, y1);
        for (let i = 0; i <= 8; i++) v2.addColorStop(i / 8, `rgba(0,0,0,${s2(i / 8)})`);
        c.fillStyle = v2;
        c.fillRect(-W, -H, 3 * W, 3 * H);
      }
    });
    return undefined;
  },
});
const staubbank = (key, [f, hell, dunkel]) => soft(`F staubbank ${key}`, 2100, 1300, (c) => {
  const w = wuerfel(`staubbank ${key}`, 760, 240);
  for (let i = 0; i < 70; i++) { const [x, y, g] = [520 + 1060 * w[i * 3], 20 + 1260 * w[i * 3 + 1], 60 + 80 * w[i * 3 + 2]]; form(c, oval(x, y, g * (3 + 2.4 * w[(i * 7) % 240]), g, -0.06), f, sh(x - g * 2, y - g, x + g * 2, y + g, hell, 0.45), sh(x + g * 3, y + g, x, y, dunkel, 0.3)); }
}, 30);
/** Eine Bank aus Staub oder Dunst zieht dicht vorbei. farben = [Grund, hell, dunkel], nach = 1 von rechts nach links */
export const staubwisch = ({ key, farben, lead = 0.5, dur = 1.1, nach = 1 }) => ({
  k: 'fn', lead, dur,
  fn(ctx, u, before, after) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const v = 0.8 * u + 0.2 * s2(u);
    const x = nach > 0 ? mix(W + 30, -2130, v) : mix(-2130, W + 30, v);
    const m = x + 1050;
    before(ctx);
    ctx.save();
    ctx.beginPath();
    if (nach > 0) ctx.rect(m, -60, W * 2.4, H + 120); else ctx.rect(-W * 1.4, -60, m + W * 1.4, H + 120);
    ctx.clip();
    after(ctx);
    ctx.restore();
    ctx.drawImage(staubbank(key, farben), x, -110, 2100, 1300);
  },
});
/** Tapetenbahnen rollen eine nach der anderen von oben herab, auf ihnen steht das neue Bild */
export const tapetenwisch = (lead = 0.5, dur = 1.2, n = 6) => ({
  k: 'fn', lead, dur,
  fn(ctx, u, before, after) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    before(ctx);
    const b = W / n;
    const unten = Array.from({ length: n }, (_, i) => mix(-70, H + 80, s2(lin(0.07 * i, 0.07 * i + 0.62, u))));
    ctx.save();
    ctx.beginPath();
    unten.forEach((y, i) => ctx.rect(i * b, -60, b + 0.5, y + 60));
    ctx.clip();
    after(ctx);
    ctx.restore();
    unten.forEach((y, i) => { // die Rolle am unteren Ende
      if (y > H + 70) return;
      form(ctx, kasten(i * b + 6, y, b - 4, 60), 'rgba(6,8,36,.35)');
      form(ctx, rund(i * b - 1, y - 28, b + 2, 56, 12), '#8a86c0', sh(0, y - 30, 0, y + 10, '#e2dcf4', 0.8), sh(0, y + 32, 0, y - 4, '#2c2a6c', 0.8));
    });
  },
});
/** Ein Laken fliegt von unten nach oben über die Linse */
const laken = () => art('F6 laken', 2500, 1700, (c) => {
  const oben = [[0, 330], [260, 150], [560, 260], [900, 60], [1280, 190], [1650, 40], [2050, 230], [2500, 120]];
  const unten = [[2500, 1500], [2100, 1640], [1700, 1480], [1240, 1660], [800, 1500], [380, 1640], [0, 1480]];
  form(c, [...spline(oben, 60), ...spline(unten, 60)], '#8fa0dc', sh(200, 0, 1500, 1500, '#e9eeff', 0.7), sh(2500, 1700, 1500, 800, '#3a458f', 0.7));
  for (let i = 0; i < 9; i++) { const x = 130 + i * 280; form(c, (q) => blob(q, [[x, 330 + 40 * (i % 3), 1], [x + 90, 700], [x + 30, 1100], [x + 120, 1470, 1], [x + 190, 1100], [x + 150, 640]]), null, sh(x + 200, 0, x + 40, 0, '#3f4c9c', 0.55), sh(x - 10, 0, x + 80, 0, '#f6f8ff', 0.5)); }
}, 0.8);
export const lakenwisch = (lead = 0.45, dur = 1.1) => ({
  k: 'fn', lead, dur,
  fn(ctx, u, before, after) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const y = mix(H + 40, -1760, 0.5 * u + 0.5 * s2(u));
    const m = y + 850;
    before(ctx);
    ctx.save();
    ctx.beginPath();
    ctx.rect(-60, m, W + 120, H * 3);
    ctx.clip();
    after(ctx);
    ctx.restore();
    ctx.save();
    ctx.translate(W / 2, m);
    ctx.rotate(0.1 * Math.sin(Math.PI * u) - 0.05);
    ctx.drawImage(laken(), -1250, -850, 2500, 1700);
    ctx.restore();
  },
});
/** Wasser steigt von unten durchs Bild, darunter liegt das neue */
export const flutwisch = (lead = 0.5, dur = 1.2) => ({
  k: 'fn', lead, dur,
  fn(ctx, u, before, after, t) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const y = mix(H + 50, -60, 0.35 * u + 0.65 * s2(u));
    const linie = Array.from({ length: 33 }, (_, i) => [i * 62 - 30, y + 16 * Math.sin(i * 0.62 + t * 3.4) + 8 * Math.sin(i * 1.5 - t * 5)]);
    before(ctx);
    ctx.save();
    ctx.beginPath();
    trace(ctx, [...linie, [W + 60, H + 90], [-60, H + 90]]);
    ctx.clip();
    after(ctx);
    ctx.restore();
    strich(ctx, linie, rgba('#e6f0ff', 0.85), 9);
    strich(ctx, linie.map(([a, b]) => [a, b + 16]), rgba('#7fa0e0', 0.5), 14);
  },
});

// ════ 6.01 bis 6.04 · die Skeptikerfigur an der Hauswand ════
const putz = () => memo('F6 putz', () => plate(W + 400, H + 300, (x, y) => clamp(0.34 + 0.5 * Math.exp(-(((x - 1180) / 720) ** 2 + ((y - 420) / 640) ** 2)) + 0.05 * Math.sin(x * 0.013) * Math.sin(y * 0.021)), [[0, '#4a3a78'], [0.3, '#8a628c'], [0.6, '#cf8f86'], [0.85, '#f2b98a'], [1, '#ffd9a4']], { grain: 0.55, seed: 701 }));
const blattschatten = () => soft('F6 blattschatten', 1500, 1200, (c) => {
  const w = wuerfel('blattschatten', 702, 300);
  strich(c, spline([[1500, 60], [1050, 170], [620, 420], [240, 520]], 30), '#4a3468', 26);
  strich(c, spline([[1050, 170], [820, 120], [520, 160]], 20), '#4a3468', 14);
  for (let i = 0; i < 74; i++) { const u = w[i]; const [x, y] = [1420 - 1240 * u + 190 * (w[100 + i] - 0.5), 60 + 500 * u + 330 * (w[200 + i] - 0.5)]; form(c, oval(x, y, 50, 19, 2.6 + 1.6 * (w[i + 60] - 0.5)), '#4a3468'); }
}, 9);
/** Die Figur von vorn mit eigenen Armen. offen 0 = verschränkt … 1 = gelöst, haelt 0..1 = die Hand links im Bild kommt leer nach vorn */
export function skepsisVorn(c, x, y, h, { t = 0, offen = 0, haelt = 0, nod = 0, turn = 0, l = 1, r = 0.3, sleeve = SKEPSIS.look } = {}) {
  personF(c, x, y, h, { t, look: sleeve, hair: SKEPSIS.hair, arms: 'none', nod, turn, l, r, shade: 0.6 });
  const [mantel, licht, tief] = sleeve.coat;
  const atem = 2.5 * Math.sin(t * 1.5);
  const arm = (seite, schulter, zu, haengt, hin, z) => {
    const p = [0, 1].map((k) => [0, 1].map((a) => mix(mix(zu[k][a], haengt[k][a], offen), hin[k][a], z)));
    const pts = [[seite * schulter, -752 - atem], [p[0][0], p[0][1] - atem], [p[1][0], p[1][1] - atem]];
    return [pts, (q) => {
      const u = limb(pts, [43, 40, 31]);
      const links = Math.min(...pts.map(([a]) => a)) - 44; // Licht nur an der Kante, nie als flache Fläche
      const vorn = seite < 0 && z > 0.5;
      form(q, u, mantel, sh(links - 6, 0, links + (vorn ? 66 : 52), 0, licht, (seite < 0 ? 0.62 : 0.2) * l), sh(pts[1][0] + 60, pts[1][1] + 70, pts[1][0] - 10, pts[1][1] - 6, tief, 0.85));
    }];
  };
  scaled(c, x, y, h / 1000, (q) => {
    const [pr, ar] = arm(1, 112, [[176, -606], [-72, -654]], [[150, -606], [140, -470]], [[150, -606], [140, -470]], 0);
    const [pl, al] = arm(-1, 112, [[-176, -596], [66, -606]], [[-150, -606], [-140, -470]], [[-196, -640], [-286, -640]], haelt);
    const faust = (pts, key, options, w) => { const [a, b] = [pts[1], pts[2]]; const v = Math.atan2(b[1] - a[1], b[0] - a[0]); const k = s2(lin(0.36, 0.62, offen)); if (k <= 0.02) return; q.save(); q.translate(b[0], b[1]); q.scale(k, k); q.translate(-b[0], -b[1]); legHand(q, key, b[0] + 34 * Math.cos(v), b[1] + 34 * Math.sin(v), 118, options, w ?? v + Math.PI / 2); q.restore(); }; // die Hand gleitet aus dem Ärmel, nichts springt
    if (offen > 0.35) faust(pr, 'ruht r', { pose: POSE.relaxed, yaw: 110, sleeve: false, kurz: 0.62, l: 0.4, r: 1 });
    ar(q);
    if (haelt > 0.04) legHand(q, 'schale klein', pl[2][0] - 44, pl[2][1] - 8, 150, { pose: POSE.bowl, yaw: 74, roll: -90, side: 'left', sleeve: false, kurz: 0.62, l: 1, r: 0.2, top: 0.6 }, 0.6 * (1 - haelt) * -1);
    else if (offen > 0.35) faust(pl, 'ruht l', { pose: POSE.relaxed, side: 'left', yaw: 110, sleeve: false, kurz: 0.62, l: 1, r: 0.2 });
    al(q);
    if (offen < 0.4) { const k = 1 - s2(lin(0.06, 0.38, offen)); const [hx, hy] = pl[2]; q.save(); q.translate(hx, hy); q.scale(Math.max(0.02, k), Math.max(0.02, k)); legHand(q, 'liegt auf', 52, -22 - atem, 112, { pose: POSE.rest, yaw: 180, sleeve: false, kurz: 0.6, l: 1, r: 0.4 }, 1.36); q.restore(); }
  });
}
export const LEERHAND = [1236 - 1.24 * 330, 1420 - 1.24 * 650]; // dort hält sie die leere Hand hin
/** offen, haelt, nickt 0..1 */
export function hauswand(ctx, t, cam, { offen = 0, haelt = 0, nickt = 0, blick = 0 }) {
  layer(ctx, cam, 0.7, (c) => {
    c.drawImage(putz(), -200, -150);
    for (const [y, von, n] of [[930, -100, 9]]) for (let i = 0; i < n; i++) form(c, kasten(von + i * 260, y, 250, 260), '#6a4a80', sh(von + i * 260, y, von + i * 260 + 160, y + 160, '#d99a8c', 0.6));
    // Fenster mit Läden, darin der Abendhimmel
    form(c, kasten(160, 170, 380, 520), '#4a3468', sh(540, 690, 200, 200, '#a8748c', 0.5));
    form(c, kasten(190, 200, 320, 460), '#3a4698', sh(190, 200, 480, 640, '#ffc98a', 0.85), sh(520, 700, 350, 480, '#22245e', 0.7));
    for (const q of [kasten(342, 200, 16, 460), kasten(190, 400, 320, 14)]) form(c, q, '#5a3f70');
    for (const s of [0, 1]) { const x = s ? 552 : 20; form(c, kasten(x, 170, 128, 520), '#3f6a84', sh(x, 170, x + 120, 500, '#a8d4d0', 0.6)); for (let j = 0; j < 14; j++) form(c, kasten(x + 14, 192 + j * 35, 100, 10), '#28405e'); }
    form(c, kasten(140, 690, 420, 34), '#f0b48c', sh(0, 724, 0, 690, '#8a5a80', 0.7));
    c.save();
    c.globalAlpha *= 0.55;
    c.translate(900 + 7 * Math.sin(t * 0.7), 20 + 5 * Math.sin(t * 0.9));
    c.rotate(0.012 * Math.sin(t * 0.8));
    c.drawImage(blattschatten(), 0, 0, 1500, 1200);
    c.restore();
  });
  layer(ctx, cam, 1, (c) => {
    form(c, (q) => blob(q, [[1330, 430], [1420, 330], [1530, 420], [1560, 640], [1620, 900], [1640, 1400], [1270, 1400], [1280, 760]]), 'rgba(58,40,96,.42)'); // ihr Schatten an der Wand
    skepsisVorn(c, 1236, 1420, 1240, { t, offen, haelt, nod: 0.1 * Math.sin(t * 0.9) - 0.8 * nickt, turn: -0.5 + 0.5 * blick, l: 1, r: 0.25 });
  });
}

// ════ 6.05 · die Hand und ein Tropfen ════
export const TROPFORT = [890, 590];
const regenhimmel = () => memo('F6 regenhimmel', () => { const w = wuerfel('regenhimmel', 711, 60); return plate(W + 300, H + 200, (x, y) => { let v = 0.5 - 0.22 * lin(0, 900, y); for (let i = 0; i < 9; i++) v += 0.2 * (w[i * 3] - 0.35) * Math.exp(-(((x - 2200 * w[i * 3 + 1]) / 420) ** 2 + ((y - 640 * w[i * 3 + 2]) / 130) ** 2)); return clamp(v + 0.3 * Math.exp(-(((x - 880) / 560) ** 2 + ((y - 380) / 330) ** 2))); }, [[0, '#262c74'], [0.35, '#4c5aa4'], [0.65, '#8a9acc'], [1, '#dfe4f2']], { grain: 0.3, seed: 712 }); });
/** fall = Sekunden seit dem Loslassen des Tropfens (er trifft bei 0.55) */
export function regenhand(ctx, t, cam, { fall = -9 }) {
  layer(ctx, cam, 0.2, (c) => c.drawImage(regenhimmel(), -150, -100));
  layer(ctx, cam, 0.5, (c) => c.drawImage(soft('F6 daecher', 2300, 420, (q) => { const w = wuerfel('daecher', 713, 40); for (let i = 0; i < 7; i++) { const [x, h] = [i * 330 - 20, 120 + 150 * w[i]]; form(q, [[x, 420], [x, 420 - h], [x + 170, 330 - h], [x + 345, 420 - h], [x + 345, 420]], i % 2 ? '#262f78' : '#303a88', sh(x, 0, x + 340, 0, '#7a8ac8', 0.4)); for (let k = 0; k < 3; k++) if (w[i + 8 + k] > 0.4) form(q, kasten(x + 60 + k * 88, 460 - h, 38, 50), '#f2cf94'); } }, 9), -190, 730, 2300, 420));
  layer(ctx, cam, 1, (c) => {
    const [x, y] = TROPFORT;
    const auf = fall - 0.55;
    const ruck = auf > 0 ? 9 * Math.exp(-5 * auf) * Math.sin(auf * 22) : 0;
    c.drawImage(art('F6 grosse hand', 2700, 1500, (q) => hand(q, 900, 760, 880, { look: SKEPSIS.look, pose: POSE.bowl, yaw: 70, roll: -90, side: 'left', elbow: [2700, 1050], l: 0.5, r: 0.25, top: 1, shade: 0.8 }), 1), 40, -80 + ruck + 4 * Math.sin(t * 1.4), 2700, 1500);
    if (fall > 0 && auf < 0) { const yy = mix(-160, y, (fall / 0.55) ** 1.6); form(c, (q) => { q.moveTo(x, yy - 92); q.bezierCurveTo(x + 14, yy - 40, x + 32, yy - 20, x + 28, yy + 6); q.arc(x, yy + 4, 29, 0.1, Math.PI - 0.1); q.bezierCurveTo(x - 32, yy - 20, x - 14, yy - 40, x, yy - 92); }, '#8fb4f0', sh(x - 30, yy - 40, x + 12, yy + 10, '#ffffff', 0.9), sh(x + 32, yy + 34, x, yy, '#2f4a9c', 0.7)); }
    if (auf >= 0) {
      const r = 58 * xo(lin(0, 0.35, auf));
      form(c, oval(x, y + ruck, r, r * 0.36), '#8fb4f0', sh(x - r, y - r * 0.4, x + r * 0.3, y + r * 0.2, '#ffffff', 0.9), sh(x + r, y + r * 0.4, x, y, '#3f5cac', 0.6));
      for (let i = 0; i < 7; i++) { const w = -0.4 - i * 0.39; const v = 250 + 60 * ((i * 5) % 3); const [px, py] = [x + Math.cos(w) * v * auf * 1.2, y + Math.sin(w) * v * auf * 1.5 + 900 * auf * auf]; if (auf < 0.6) form(c, kreis(px, py, 9 * (1 - auf / 0.6)), '#dce8ff'); }
      if (auf < 1.2) { c.strokeStyle = rgba('#eef4ff', 0.8 * (1 - auf / 1.2)); c.lineWidth = 4; c.beginPath(); c.ellipse(x, y + ruck, 58 + 190 * auf, 21 + 62 * auf, 0, 0, TAU); c.stroke(); }
    }
  });
}

// ════ 6.06 bis 6.10 · das Aquarellbuch ════
export const SEITE = { x: 960, w: 880, y: 66, h: 900 };
/** Eine Fläche Wasserfarbe: dünn, am Rand dunkler, innen körnig */
export function wasch(c, pfad, farbe, tief, a = 0.62) {
  const zieh = () => { c.beginPath(); if (typeof pfad === 'function') pfad(c); else trace(c, pfad); };
  zieh();
  c.fillStyle = rgba(farbe, a);
  c.fill();
  c.strokeStyle = rgba(tief, 0.42);
  c.lineWidth = 5;
  c.stroke();
  c.strokeStyle = rgba(tief, 0.2);
  c.lineWidth = 13;
  c.stroke();
}
const buchtisch = () => memo('F6 buchtisch', () => plate(W + 400, H + 400, (x, y) => clamp(0.12 + 0.7 * Math.exp(-(((x - 1160) / 980) ** 2 + ((y - 560) / 700) ** 2))), [[0, '#121446'], [0.4, '#2c2f7a'], [0.75, '#5a4f98'], [1, '#8a6a9c']], { grain: 0.4, seed: 721 }));
const papier = () => art('F6 papier', 1860, 1010, (c) => {
  c.translate(930, 0);
  form(c, (q) => { q.moveTo(0, 40); for (const s of [-1, 1]) { q.moveTo(0, 48); q.bezierCurveTo(s * 160, 6, s * 420, 10, s * 912, 26); q.lineTo(s * 918, 986); q.bezierCurveTo(s * 430, 966, s * 160, 960, 0, 996); q.closePath(); } }, '#2a2560');
  for (const s of [-1, 1]) form(c, (q) => { q.moveTo(0, 40); q.bezierCurveTo(s * 150, 0, s * 420, 6, s * 890, 12); q.lineTo(s * 890, 960); q.bezierCurveTo(s * 420, 948, s * 150, 944, 0, 984); q.closePath(); }, '#f3e6cf', sh(s * 40, 0, s * 420, 0, '#fff8ea', 0.8), sh(0, 0, s * 120, 0, '#b59a9c', 0.75), sh(s * 900, 900, s * 600, 400, '#e2c9b0', 0.5));
}, 1);
/** dieselbe Straße, für die rechte Seite gemalt, Ursprung am Buchrücken oben. Die linke Seite ist ihr Spiegelbild */
const aquarell = () => art('F6 aquarell', 880, 700, (c) => {
  wasch(c, [[24, 20], [430, 6], [846, 26], [852, 420], [20, 430]], '#a9c4e4', '#5a7ab8', 0.6);
  for (const [x, y, r] of [[200, 110, 60], [270, 92, 74], [350, 118, 56], [640, 170, 54], [710, 156, 66]]) { c.fillStyle = 'rgba(250,242,228,.75)'; c.beginPath(); c.ellipse(x, y, r, r * 0.6, 0, 0, TAU); c.fill(); }
  wasch(c, kreis(520, 110, 46), '#f4c46a', '#d08a3c', 0.85);
  wasch(c, [[20, 420], [120, 340], [300, 372], [470, 316], [660, 360], [850, 330], [852, 470], [20, 470]], '#8fb0a8', '#4a7a7c', 0.6);
  const haeuser = [[60, 150, 190, '#d99a86', '#8a4a50'], [226, 170, 236, '#e8c48a', '#a8744a'], [410, 150, 180, '#a9a4d0', '#5a549c'], [574, 180, 250, '#e0a884', '#96584c']];
  for (const [x, b, h, f, d] of haeuser) {
    wasch(c, kasten(x, 520 - h, b, h), f, d, 0.8);
    wasch(c, [[x - 14, 522 - h], [x + b / 2, 440 - h], [x + b + 14, 522 - h]], d, d, 0.75);
    for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) wasch(c, kasten(x + 24 + i * (b - 82), 546 - h + j * 78, 34, 46), '#5a78b0', '#2c3f7c', 0.75);
    wasch(c, kasten(x + b / 2 - 17, 452, 34, 68), '#5a4a78', '#2c2454', 0.8);
  }
  wasch(c, [[16, 520], [856, 520], [862, 690], [12, 694]], '#b3a8bc', '#6a5f94', 0.6);
  for (let i = 0; i < 6; i++) wasch(c, kasten(60 + i * 140, 604, 74, 12), '#fbf2e0', '#b8a4b0', 0.9);
  for (const [x, y, r] of [[790, 420, 62], [40, 440, 44]]) { wasch(c, kasten(x - 7, y, 14, 130), '#7a5a5c', '#4a3444', 0.8); wasch(c, (q) => blob(q, circlePts(x, y - 20, r, 9).map(([a, b], i) => [a + 9 * Math.sin(i * 2.4), b + 9 * Math.cos(i * 3.1)])), '#7fb08c', '#3f7460', 0.75); }
  wasch(c, (q) => blob(q, [[420, 620, 1], [430, 586], [470, 580], [496, 552], [566, 552], [596, 582], [636, 590], [640, 622, 1]]), '#5f8fc0', '#2c4f8c', 0.85);
  for (const x of [468, 592]) wasch(c, kreis(x, 622, 17), '#3a3560', '#1f1c44', 0.9);
  wasch(c, (q) => blob(q, [[280, 560], [300, 560], [306, 640, 1], [274, 640, 1]]), '#e0a43c', '#9a6430', 0.9);
  wasch(c, kreis(290, 548, 11), '#8a5a44', '#54342c', 0.9);
}, 1.6);
function pinsel(c, x, y, w, farbe) {
  c.save();
  c.translate(x, y);
  c.rotate(w);
  form(c, (q) => blob(q, [[0, 0, 1], [15, -34], [21, -74], [14, -104, 1], [-14, -104, 1], [-21, -74], [-15, -34]]), farbe, sh(22, 0, -4, 0, '#fff6e4', 0.4), sh(-22, -90, 0, -80, '#1c1a4c', 0.7));
  form(c, kasten(-15, -160, 30, 60), '#d9b87c', sh(16, 0, -4, 0, '#fff4cc', 0.9), sh(-16, 0, 0, 0, '#7a5638', 0.8));
  form(c, [[-14, -160], [14, -160], [7, -620], [-7, -620]], '#3a5a9c', sh(15, 0, -2, 0, '#b4d0f4', 0.8), sh(-14, 0, 0, 0, '#182858', 0.8));
  c.restore();
}
/** p 0..1 = so weit ist gemalt · titel 0..1 · hitze, sturm 0..1 liegen über beiden Seiten · mitte 0..1 = ABOUT 2050 */
export function buch(ctx, t, cam, { p = 0, titel = 1, mitte = 0, hitze = 0, sturm = 0, bilder = true }) {
  layer(ctx, cam, 0.8, (c) => c.drawImage(buchtisch(), -200, -200));
  layer(ctx, cam, 1, (c) => {
    c.drawImage(papier(), 30, SEITE.y - 24, 1860, 1010);
    if (!bilder) return;
    for (const s of [-1, 1]) {
      c.save();
      c.translate(960, 172);
      c.scale(s, 0.945);
      const front = 20 + 850 * p;
      const kante = Array.from({ length: 15 }, (_, i) => [front + 16 * Math.sin(i * 1.9) + 9 * Math.sin(i * 4.7 + p * 9), i * 54 - 20]);
      if (p > 0.002) {
        c.save();
        c.beginPath();
        trace(c, [[0, -30], ...kante, [0, 760]]);
        c.clip();
        c.drawImage(aquarell(), 0, 0, 880, 700);
        if (hitze > 0) { // dieselbe flirrende Luft
          c.save(); c.globalCompositeOperation = 'multiply'; form(c, kasten(18, 14, 836, 676), rgba('#f2b27a', 0.62 * hitze)); c.restore();
          for (let i = 0; i < 9; i++) strich(c, Array.from({ length: 30 }, (_, k) => [30 + k * 28, 400 + i * 20 + 7 * Math.sin(k * 0.9 + t * 4 + i)]), rgba('#fff0cc', 0.5 * hitze), 5);
        }
        c.beginPath();
        c.rect(20, 10, 834, 684);
        c.clip();
        if (sturm > 0) { // derselbe Sturm, Strich für Strich
          c.save(); c.globalCompositeOperation = 'multiply'; form(c, kasten(18, 14, 836, 676), rgba('#7a86ba', 0.8 * sturm)); c.restore();
          for (const [x, y, r] of [[120, 70, 120], [300, 40, 150], [520, 76, 140], [730, 50, 150]]) { c.fillStyle = rgba('#3f4684', 0.55 * sturm); c.beginPath(); c.ellipse(x + 40 * Math.sin(t * 0.8), y, r * 1.2, r * 0.6, 0, 0, TAU); c.fill(); }
          const w = wuerfel('buchsturm', 722, 160);
          for (let i = 0; i < 70; i++) { const y = ((w[i] * 760 + t * 900) % 760) - 40; const x = 20 + 850 * w[i + 70] - y * 0.25; strich(c, [[x, y], [x - 20, y + 74]], rgba('#33407c', 0.55 * sturm), 4); }
        }
        c.restore();
      }
      c.restore();
    }
    // Zeitleiste am Fuß: innen heute, außen die Mitte des Jahrhunderts
    if (titel > 0) {
      for (const [m, a] of [[516, 'WITHOUT THE PLAN'], [1404, 'WITH THE PLAN']]) type(c, a, m, 152, { size: 62, align: 'center', color: '#2a2766', a: titel });
      for (const s of [-1, 1]) {
        strich(c, [[960 + s * 40, 904], [960 + s * (40 + 820 * p), 904]], rgba('#8a6a9c', titel), 5);
        if (mitte > 0) { strich(c, [[960 + s * 852, 890], [960 + s * 852, 918]], rgba('#2a2766', mitte), 6); }
      }
      type(c, 'TODAY', 930, 888, { size: 30, font: 'sans', weight: 700, sp: 2, align: 'right', color: '#5a4a80', a: titel });
      type(c, 'TODAY', 990, 888, { size: 30, font: 'sans', weight: 700, sp: 2, color: '#5a4a80', a: titel });
      if (mitte > 0) { type(c, 'ABOUT 2050', 112, 882, { size: 40, color: '#2a2766', a: mitte }); type(c, 'ABOUT 2050', 1808, 882, { size: 40, align: 'right', color: '#2a2766', a: mitte }); }
    }
    if (p > 0 && p < 1.01) { // zwei Pinsel, derselbe Zug
      const weg = s2(lin(0.985, 1, p));
      for (const s of [-1, 1]) {
        const y = 172 + 350 + 260 * Math.sin(t * 5.2);
        pinsel(c, 960 + s * (30 + 850 * p) + s * 420 * weg, y - 340 * weg, s * (0.5 + 0.12 * Math.cos(t * 5.2)), '#5a78b0');
      }
    }
  });
}
const himmelseite = () => art('F6 himmelseite', 1740, 880, (c) => {
  wasch(c, [[10, 12], [600, 4], [1200, 10], [1730, 8], [1734, 772], [6, 780]], '#9dbde2', '#5a7ab8', 0.62);
  const w = wuerfel('himmelseite', 731, 90);
  for (let i = 0; i < 26; i++) { c.fillStyle = `rgba(108,142,204,${0.05 + 0.07 * w[i]})`; c.beginPath(); c.ellipse(1740 * w[i + 26], 420 * w[i + 52], 130 + 200 * w[i + 10], 40 + 50 * w[i + 3], 0, 0, TAU); c.fill(); }
  wasch(c, [[6, 780], [260, 742], [700, 760], [1180, 736], [1734, 764], [1734, 872], [6, 874]], '#a4bf94', '#5a8468', 0.75);
}, 1.2);
const seitenwolke = (i) => art(`F6 seitenwolke ${i}`, 620, 260, (c) => { const w = wuerfel(`seitenwolke ${i}`, 740 + i, 30); for (let k = 0; k < 9; k++) { c.fillStyle = 'rgba(252,246,234,.62)'; c.beginPath(); c.ellipse(110 + 400 * (k / 8), 140 + 40 * (w[k] - 0.5) - 40 * Math.sin((k / 8) * Math.PI), 80 + 40 * w[k + 9], 46 + 24 * w[k + 18], 0, 0, TAU); c.fill(); } }, 1.2);
/** Der Himmel über die ganze Doppelseite. tut 0..1 = Platten und Setzlinge kommen einer nach dem anderen · schaut 0..1 = du siehst hoch · farbe 0..1 = am Rücken laufen Bernstein und Blau auseinander */
export function doppelseite(ctx, t, cam, { schaut = 0, farbe = 0, tut = 1 }) {
  buch(ctx, t, cam, { bilder: false, titel: 0 });
  layer(ctx, cam, 1, (c) => {
    c.drawImage(himmelseite(), 90, 84, 1740, 880);
    c.save();
    c.beginPath();
    c.rect(98, 92, 1724, 740);
    c.clip();
    [[260, 150, 1.1, 9], [900, 90, 0.8, 6], [1330, 260, 1.25, 11], [560, 380, 0.7, 5]].forEach(([x, y, g, v], i) => c.drawImage(seitenwolke(i), x + v * (t % 200) - 1000 * 0 - v * 100, y, 620 * g, 260 * g));
    c.restore();
    // was du alles tust: Setzlinge, Solarplatten, und du mit dem Spaten
    const da = (i) => { const u = lin(0.085 * i, 0.085 * i + 0.24, tut); return u < 1 ? xo(u) * (1 + 0.16 * Math.sin(Math.PI * u)) : 1; }; // Nr. i steht: abwechselnd Platte und Setzling
    const waechst = (i, x, y, draw) => { const u = da(i); if (u <= 0.01) return; c.save(); c.translate(x, y); c.scale(u, u); c.translate(-x, -y); draw(); c.restore(); };
    for (let i = 0; i < 7; i++) waechst(i < 4 ? 2 * i + 1 : i + 2, 1090 + i * 62, 846, () => { const x = 1090 + i * 62; const h = 1.5; strich(c, [[x, 846 - (i % 2) * 6], [x, 846 - 40 * h]], '#5a4a50', 5); wasch(c, oval(x, 846 - 46 * h, 15 * h, 20 * h), '#6aa47c', '#35705c', 0.85); });
    for (let i = 0; i < 4; i++) waechst(2 * i, 470 + i * 108, 850, () => { const x = 420 + i * 108; strich(c, [[x + 40, 850], [x + 44, 816]], '#4a4a78', 5); wasch(c, [[x, 838], [x + 84, 838], [x + 100, 786], [x + 18, 786]], '#3f68b4', '#1f3478', 0.9); });
    personF(c, 940, 858, 96, { t, look: LOOK.yellow, back: 1, nod: schaut, away: 1, l: 0.6, r: 0.8 });
    strich(c, [[968, 862], [976, 800]], '#5a4048', 5);
    form(c, rund(961, 852, 15, 20, 4), '#8a90b8');
    if (farbe > 0) {
      const br = 2 + 960 * farbe ** 2.1;
      for (const [s, f, tief, hell] of [[-1, '#e88f3e', '#a84f38', '#ffd08a'], [1, '#4668c4', '#22307c', '#a4c0f4']]) {
        const rand = Array.from({ length: 31 }, (_, i) => { const y = 70 + i * 30; const w = Math.sin(i * 0.8 + s) * 0.24 + Math.sin(i * 2.1 + 2 * s) * 0.13 + 0.05 * Math.sin(t * 1.4 + i); return [960 + s * Math.max(1.5, br * (1 + w * (1 - 0.4 * farbe))), y]; });
        const weich = spline(rand, 120);
        c.save();
        c.globalAlpha *= Math.min(1, farbe * 30);
        form(c, [[960, 70], ...weich, [960, 970]], rgba(f, 0.94), sh(960, 0, 960 + s * br, 0, hell, 0.75), sh(960 + s * br * 1.1, 0, 960 + s * br * 0.5, 0, tief, 0.6));
        strich(c, weich, rgba(tief, 0.5), 5);
        c.restore();
      }
      strich(c, [[960, 60], [960, 980]], '#fff4dc', 2 + 3 * Math.min(1, farbe * 3));
      halo(c, 960, 480, 90, '#fff0cc', 0.6 * farbe, { flat: 5 });
    }
  });
}

// ════ 6.11 bis 6.13 · ein Bett in zwei Welten ════
export const WELT = {
  heiss: { key: 'heiss', wand: [[0, '#4a1f3c'], [0.35, '#8a3a48'], [0.7, '#d9723e'], [1, '#ffbf6a']], schraege: ['#5a2844', '#c8643f'], holz: ['#6a3040', '#f0934c', '#34152c'], laken: ['#c47a5a', '#ffd9a0', '#6a2f48'], kissen: ['#e0a07a', '#fff0cc', '#8a4450'], haut: ['#a9603f', '#ffc98a', '#5c2a34'], hemd: ['#8a4a50', '#ffb878', '#4a2038'], haar: '#f2d8c0', licht: '#ffcf8a', stoff: '#6a2a3c', schein: '#ff9a44', hell: [P.g0, P.g1, P.amber] },
  mild: { key: 'mild', wand: [[0, '#16205c'], [0.35, '#2c4490'], [0.7, '#5f88cc'], [1, '#c4dcf8']], schraege: ['#1c2a6c', '#4a70b4'], holz: ['#2a3a7c', '#8fb0ec', '#121a4c'], laken: ['#7088c8', '#e6eefc', '#2c3a80'], kissen: ['#a4b6e4', '#ffffff', '#44549c'], haut: ['#96788c', '#f2dfe6', '#443668'], hemd: ['#4a5ca8', '#b4ccf8', '#22306c'], haar: '#e6ecfc', licht: '#c8dcff', stoff: '#22427c', schein: '#8ab0ff', hell: ['#ffffff', '#dce8ff', '#8fb0ff'] },
};
export const FENSTER = { x: 660, y: 24, w: 600, h: 400 };
const halbwand = (p) => memo(`F6 halbwand ${p.key}`, () => plate(1300, 1240, (x, y) => clamp(0.12 + 0.86 * Math.exp(-(((x / 720) ** 2 + ((y - 330) / 520) ** 2) ** 0.8)) + 0.12 * lin(900, 300, y)), p.wand, { grain: 0.4, seed: 751 }));
const kritzelei = (i, p) => art(`F6 kritzelei ${i} ${p.key}`, 150, 124, (c) => {
  form(c, kasten(6, 8, 138, 108), p.kissen[1], sh(140, 120, 40, 40, p.kissen[0], 0.6));
  const l = (pts, f, d = 5) => strich(c, pts, f, d);
  if (i === 0) { l(circlePts(44, 42, 15, 14), '#e8983e', 6); for (let k = 0; k < 7; k++) { const w = k * 0.9; l([[44 + 21 * Math.cos(w), 42 + 21 * Math.sin(w)], [44 + 30 * Math.cos(w), 42 + 30 * Math.sin(w)]], '#e8983e', 4); } l([[20, 98], [60, 92], [100, 100], [130, 94]], '#4a8a70', 6); l([[98, 92], [98, 66]], '#5a4a78'); l(circlePts(98, 54, 14, 12), '#4a8a70', 6); }
  if (i === 1) { l([[34, 100], [34, 60], [70, 34], [106, 60], [106, 100], [34, 100]], '#4a5ab0', 6); l([[62, 100], [62, 78], [80, 78], [80, 100]], '#b0603c', 5); l([[116, 40], [128, 34]], '#4a5ab0', 4); }
  if (i === 2) { for (const [x, h] of [[42, 1], [76, 0.7], [108, 1]]) { l(circlePts(x, 100 - 64 * h, 9 * h + 2, 12), '#4a5ab0', 5); l([[x, 100 - 52 * h], [x, 100 - 24 * h]], '#b0603c', 6); l([[x - 14 * h, 100 - 40 * h], [x + 14 * h, 100 - 42 * h]], '#b0603c', 4); l([[x - 10 * h, 102], [x, 100 - 24 * h], [x + 10 * h, 102]], '#b0603c', 5); } }
  form(c, kreis(75, 13, 6), p.holz[1]);
}, 2.2);
/** Die Hälfte rechts vom Kissen. hebt 0..1 = die Hand geht hoch · deckt 0..1 = wie weit das Laken oben liegt · glas 0..1 */
function halbzimmer(c, t, p, { hebt = 0, deckt = 1, glas = 0.6, malt = 0 }) {
  const { holz, laken: lk, kissen, haut, hemd } = p;
  c.drawImage(halbwand(p), 959, -80);
  form(c, [[1560, -90], [2260, -90], [2260, 700]], p.schraege[0], sh(1500, 100, 1960, 260, p.schraege[1], 0.8));
  strich(c, [[1560, -90], [2260, 700]], rgba(p.licht, 0.35), 5);
  // Fensterrahmen
  form(c, kasten(940, FENSTER.y - 26, 330, 22), holz[0], sh(960, 0, 1280, 0, holz[1], 0.8));
  form(c, kasten(940, FENSTER.y + FENSTER.h + 2, 350, 26), holz[0], sh(960, 0, 1300, 0, holz[1], 0.9));
  // Nachttisch mit Glas
  form(c, rund(1600, 640, 250, 24, 6), holz[0], sh(1590, 0, 1840, 0, holz[1], 0.9));
  form(c, kasten(1620, 664, 210, 470), holz[2], sh(1610, 0, 1740, 0, holz[0], 0.9));
  form(c, rund(1650, 700, 150, 100, 8), holz[0], sh(1650, 0, 1780, 0, holz[1], 0.4));
  form(c, kreis(1725, 750, 9), holz[1]);
  form(c, [[1680, 536], [1762, 536], [1752, 642], [1690, 642]], rgba(p.licht, 0.32), sh(1676, 0, 1716, 0, '#ffffff', 0.55));
  if (glas > 0) form(c, [[mix(1690, 1682, glas), 638 - 92 * glas], [mix(1752, 1760, glas), 638 - 92 * glas], [1751, 638], [1691, 638]], rgba(p.kissen[0], 0.85), sh(1680, 0, 1730, 0, '#ffffff', 0.6));
  // Kopfteil und Pfosten
  form(c, (q) => { q.moveTo(940, 452); q.bezierCurveTo(1150, 452, 1330, 470, 1452, 530); q.lineTo(1452, 900); q.lineTo(940, 900); q.closePath(); }, holz[0], sh(960, 440, 1300, 700, holz[1], 0.85), sh(1500, 800, 1240, 640, holz[2], 0.6));
  for (const x of [1060, 1180, 1300]) strich(c, [[x, 470], [x, 760]], rgba(holz[2], 0.6), 6);
  form(c, rund(1444, 420, 50, 560, 14), holz[0], sh(1444, 0, 1484, 0, holz[1], 0.95), sh(1500, 0, 1476, 0, holz[2], 0.8));
  form(c, kreis(1469, 404, 34), holz[0], orb(1454, 392, 34, holz[1], 0.95));
  [[1450, 500, -0.12, 0], [1494, 604, 0.1, 1], [1446, 712, -0.05, 2]].forEach(([x, y, w, i]) => {
    c.save(); c.translate(x, y); c.rotate(w + 0.025 * Math.sin(t * 1.1 + i)); c.scale(1.14 + 0.12 * malt, 1.14 + 0.12 * malt); if (malt > 0) halo(c, 0, 50, 130, p.licht, 0.5 * malt); c.drawImage(kritzelei(i, p), -75, -13, 150, 124); c.restore();
  });
  // Matratze, Kissen
  form(c, [[940, 640], [1400, 640], [1570, 1180], [940, 1180]], lk[0], sh(960, 620, 1200, 1100, lk[1], 0.6), sh(1600, 900, 1380, 860, lk[2], 0.8));
  form(c, (q) => blob(q, [[880, 520], [1080, 508], [1290, 516], [1392, 566], [1376, 652], [1230, 688], [1040, 690], [880, 684]]), kissen[0], sh(960, 500, 1200, 640, kissen[1], 0.9), sh(1400, 700, 1220, 610, kissen[2], 0.7));
  for (const pts of [[[1330, 560], [1270, 578], [1236, 604]], [[1350, 630], [1290, 628]], [[1010, 540], [1050, 566]]]) strich(c, spline(pts, 12), rgba(kissen[2], 0.5), 5);
  const atem = Math.sin(t * 1.25);
  // Kopf: weißes Haar auf dem Kissen
  form(c, (q) => blob(q, [[1060, 590], [1072, 512], [1130, 474], [1204, 480], [1252, 530], [1256, 600], [1220, 640], [1090, 640]]), p.haar, sh(1050, 480, 1180, 600, '#ffffff', 0.7), sh(1270, 640, 1180, 560, kissen[2], 0.6));
  form(c, [[1118, 640], [1196, 640], [1214, 730], [1100, 730]], haut[2]);
  form(c, (q) => blob(q, [[1088, 576], [1104, 524], [1156, 508], [1210, 524], [1226, 578], [1214, 640], [1184, 676], [1158, 684], [1130, 676], [1100, 640]]), haut[0], sh(1080, 520, 1180, 610, haut[1], 0.95), sh(1236, 670, 1160, 590, haut[2], 0.75));
  form(c, (q) => blob(q, [[1090, 556], [1110, 510], [1160, 494], [1214, 514], [1228, 560], [1190, 532], [1140, 530]]), p.haar, sh(1090, 500, 1180, 540, '#ffffff', 0.8));
  // Schultern, Schlafanzug
  form(c, (q) => blob(q, [[1010, 800], [1022, 730], [1100, 694], [1158, 712], [1216, 694], [1300, 728], [1318, 800], [1330, 980], [1000, 980]]), hemd[0], sh(1000, 690, 1160, 830, hemd[1], 0.8), sh(1340, 900, 1230, 780, hemd[2], 0.8));
  strich(c, [[1120, 700], [1158, 746], [1196, 700]], hemd[1], 6);
  // Laken über dem Körper
  const oben = mix(1010, 806, deckt) + 5 * atem;
  form(c, (q) => blob(q, [[950, oben + 34], [1060, oben - 4], [1160, oben - 14], [1268, oben], [1372, oben + 40], [1420, oben + 160], [1500, 1240], [900, 1240]]), lk[0], sh(960, oben - 20, 1200, oben + 260, lk[1], 0.95), sh(1500, oben + 240, 1310, oben + 120, lk[2], 0.8));
  for (const [x0, y0, x1, y1] of [[1060, 40, 1030, 330], [1160, 26, 1170, 340], [1262, 44, 1316, 330]]) strich(c, spline([[x0, oben + y0], [(x0 + x1) / 2 + 12, oben + (y0 + y1) / 2], [x1, oben + y1]], 14), rgba(lk[2], 0.45), 8);
  strich(c, spline([[960, oben + 40], [1060, oben + 4], [1160, oben - 6], [1268, oben + 8], [1368, oben + 44]], 30), rgba(lk[1], 0.9), 9);
  // der Arm, der sich hebt, in beiden Welten gleich
  const sch = [1268, 742];
  const el = [mix(1352, 1392, hebt), mix(866, 640, hebt)];
  const hg = [mix(1240, 1300, hebt), mix(930, 446, hebt)];
  const w = Math.atan2(hg[1] - el[1], hg[0] - el[0]);
  form(c, limb([sch, el, hg], [50, 42, 30]), haut[0], sh(1240, 0, 1360, 0, haut[1], 0.9), sh(1430, 760, 1350, 700, haut[2], 0.8));
  form(c, limb([sch, [mix(sch[0], el[0], 0.75), mix(sch[1], el[1], 0.75)]], [58, 54]), hemd[0], sh(1240, 700, 1340, 760, hemd[1], 0.85));
  legHand(c, `bett ${p.key}`, hg[0] + 52 * Math.cos(w), hg[1] + 52 * Math.sin(w), 176, { look: { ...dress('plum', 'tan'), skin: haut }, pose: POSE.relaxed, side: 'left', yaw: 160, sleeve: false, kurz: 0.62, l: 1, r: 0.2 }, w + Math.PI / 2);
}
/** spalt = Breite des Vorhangspalts in px · sonst wie halbzimmer */
export function bettraum(ctx, t, cam, { spalt = 10, hebt = 0, malt = 0, naht = 1, worte = null }) {
  layer(ctx, cam, 1, (c) => {
    c.save();
    c.beginPath();
    c.rect(-400, -400, 1360, 2000);
    c.clip();
    c.save();
    c.translate(1920, 0);
    c.scale(-1, 1);
    halbzimmer(c, t, WELT.heiss, { hebt, malt, deckt: 0.12, glas: 0.12 });
    c.restore();
    vorhang(c, FENSTER.x, FENSTER.y, FENSTER.w, FENSTER.h, { spalt, wo: 0.5, glut: 1, t: t * 0.4, farbe: WELT.heiss.stoff, licht: WELT.heiss.schein, falten: 12, stange: false, hell: WELT.heiss.hell });
    c.restore();
    c.save();
    c.beginPath();
    c.rect(960, -400, 1400, 2000);
    c.clip();
    halbzimmer(c, t, WELT.mild, { hebt, malt, deckt: 0.72, glas: 0.75 });
    vorhang(c, FENSTER.x, FENSTER.y, FENSTER.w, FENSTER.h, { spalt, wo: 0.5, glut: 0.85, t, farbe: WELT.mild.stoff, licht: WELT.mild.schein, falten: 12, stange: false, hell: WELT.mild.hell, luft: 0.1 + 0.08 * Math.sin(t * 0.9) });
    c.restore();
    // die Linie läuft vom Spalt über Kopfteil und Kissen bis ans Fußende
    halo(c, 945, 700, 170, '#ffb060', 0.6 * naht, { flat: 3 });
    halo(c, 975, 700, 150, '#a8c8ff', 0.6 * naht, { flat: 3 });
    form(c, [[956, FENSTER.y], [964, FENSTER.y], [966, 1300], [954, 1300]], rgba('#fff6e2', 0.94 * naht));
    worte?.(c);
  });
}


// ════ 6.14 · links: versengte Gärten ════
const HEISSHIMMEL = [[0, '#3a1a3c'], [0.3, '#7a3048'], [0.6, '#c65f3a'], [0.85, '#f2a04c'], [1, '#ffd48a']];
const gluthimmel = () => memo('F6 gluthimmel', () => plate(W + 400, 940, (x, y) => clamp(0.1 + 0.5 * lin(0, 760, y) + 0.45 * Math.exp(-(((x - 1500) / 620) ** 2 + ((y - 640) / 300) ** 2))), HEISSHIMMEL, { grain: 0.35, seed: 761 }));
const duerrerRasen = () => memo('F6 duerrer rasen', () => { const r = prng(762); const p = Array.from({ length: 150 }, () => [r() * 2320, (r() ** 0.7) * 420]); return plate(W + 400, 420, (x, y) => { let [a, b] = [1e9, 1e9]; const f = 0.32 + y / 420; for (const [px, py] of p) { const d = Math.hypot((x - px) / f, ((y - py) * 2.6) / f); if (d < a) { b = a; a = d; } else if (d < b) b = d; } return clamp(0.34 + 0.36 * Math.exp(-(((x - 1500) / 760) ** 2)) + 0.18 * lin(0, 420, y) - 0.4 * lin(9, 0, b - a)); }, [[0, '#2f1534'], [0.3, '#6a3040'], [0.6, '#b8683f'], [1, '#f0b066']], { grain: 0.4, seed: 763 }); });
/** alt, neu 0..1 = die beiden Balken wachsen · wohl 0..1 = PROBABLY */
export function gaerten(ctx, t, cam, { alt = 0, neu = 0, wohl = 0 }) {
  layer(ctx, cam, 0.2, (c) => { c.drawImage(gluthimmel(), -200, -120); halo(c, 1500, 600, 520, '#ffd48a', 0.55); });
  layer(ctx, cam, 0.5, (c) => {
    for (const [x, b, h] of [[-120, 420, 210], [360, 330, 170], [1240, 380, 190], [1700, 420, 230]]) { form(c, [[x, 720], [x, 720 - h], [x + b / 2, 600 - h], [x + b, 720 - h], [x + b, 720]], '#6a2f48', sh(x + b, 500, x, 700, '#e88a52', 0.6)); for (const q of [0.24, 0.62]) form(c, kasten(x + b * q, 740 - h, 50, 70), '#3a1a3c', sh(x + b * q + 50, 0, x + b * q, 0, '#ffb868', 0.4)); }
    for (let i = 0; i < 7; i++) strich(c, Array.from({ length: 44 }, (_, k) => [-60 + k * 48, 560 + i * 24 + 9 * Math.sin(k * 0.55 + t * 2.6 + i * 1.3)]), rgba('#ffdca0', 0.17), 9); // die Luft steht und flirrt
  });
  layer(ctx, cam, 0.8, (c) => {
    c.drawImage(duerrerRasen(), -200, 712, W + 400, 460);
    for (let i = 0; i < 26; i++) { const x = -160 + i * 90; if (i === 17 || i === 18) continue; const w = i === 16 ? 0.5 : i % 5 === 3 ? 0.07 : 0; c.save(); c.translate(x, 800); c.rotate(w); form(c, [[-24, 0], [-24, -120], [0, -146], [24, -120], [24, 0]], '#8a4a48', sh(26, -140, -20, 0, '#ffc07a', 0.6)); c.restore(); }
    strich(c, [[-200, 770], [1260, 770]], '#5a2a40', 12);
    // ein Baum ohne Blätter, ein leeres Planschbecken, vertrocknete Beete
    for (const [p, d] of [[[[1770, 850], [1752, 640], [1790, 420], [1760, 250]], 34], [[[1764, 560], [1660, 430], [1590, 400]], 17], [[[1780, 480], [1880, 360], [1960, 340]], 18], [[[1786, 400], [1700, 280], [1690, 200]], 12], [[[1650, 424], [1620, 350]], 9]]) strich(c, spline(p, 20), '#3a1a38', d);
    form(c, oval(420, 926, 230, 52), '#4a6a94', sh(640, 880, 300, 960, '#ffc890', 0.6)); form(c, oval(420, 914, 206, 38), '#8a4a48', sh(620, 900, 300, 930, '#e8a060', 0.7));
    for (let i = 0; i < 8; i++) { const x = 1180 + i * 70; strich(c, spline([[x, 960], [x + 6, 900], [x + 34, 876], [x + 50, 900]], 12), '#6a3a3c', 7); form(c, oval(x + 54, 908, 15, 22, 0.4), '#8a5040'); }
  });
  layer(ctx, cam, 1, (c) => { // die Tafel des Wetterdienstes
    for (const x of [560, 1300]) form(c, kasten(x, 520, 32, 420), '#3a1a38', sh(x + 32, 0, x, 0, '#e08a52', 0.6));
    form(c, rund(330, 130, 1200, 430, 24), '#2a1838', sh(1540, 130, 700, 560, '#c4683f', 0.45));
    form(c, rund(352, 152, 1156, 386, 14), '#1c1232');
    type(c, 'HOT DAYS', 400, 222, { size: 40, font: 'sans', weight: 700, sp: 7, color: '#ffcf8a' });
    for (const [y, n, roh] of [[300, 'LAST SUMMER', alt], [430, 'NEXT SUMMER', neu]]) {
      const u = xo(lin(0.12, 1, roh));
      type(c, n, 400, y + 34, { size: 54, color: '#fff0cc', a: s2(lin(0, 0.3, roh)) });
      const L = (y === 300 ? 520 : 660) * u;
      if (u <= 0.01) continue;
      if (y === 300) form(c, rund(790, y - 14, Math.max(8, L), 66, 8), '#ff9a3c', sh(790 + L, 0, 790, 0, '#ffe0a0', 0.7));
      else { c.save(); c.globalAlpha *= s2(lin(0.12, 0.4, roh)); c.strokeStyle = '#ffb45c'; c.lineWidth = 6; c.setLineDash([22, 13]); c.beginPath(); c.roundRect(790, y - 14, Math.max(8, L), 66, 8); c.stroke(); c.globalAlpha *= 0.3; form(c, rund(790, y - 14, Math.max(8, L), 66, 8), '#ff9a3c'); c.restore(); }
    }
    if (wohl > 0) type(c, 'PROBABLY', 820, 466, { size: 38, font: 'sans', weight: 700, sp: 6, color: '#ffe6b4', a: wohl });
  });
}

// ════ 6.15 · links: ein Maiskolben wie ein Schmuckstück ════
const stoppelfeld = () => memo('F6 stoppelfeld', () => plate(W + 400, 520, (x, y) => clamp(0.3 + 0.4 * Math.exp(-(((x - 700) / 900) ** 2)) * (1 - y / 700) + 0.16 * Math.sin(((x - 1160) / (60 + y * 0.6)) * 5)), [[0, '#3a1a38'], [0.35, '#7a3a44'], [0.7, '#c87a48'], [1, '#f4b86a']], { grain: 0.45, seed: 765 }));
const kolben = () => art('F6 kolben', 420, 620, (c) => {
  form(c, (q) => blob(q, [[210, 40, 1], [286, 120], [306, 300], [270, 470], [210, 540, 1], [150, 470], [114, 300], [134, 120]]), '#c87a2c');
  for (let j = 0; j < 19; j++) for (let i = -4; i <= 4; i++) {
    const y = 62 + j * 24.5; const b = 88 * Math.sin(Math.PI * lin(-40, 640, y)) ** 0.7; const x = 210 + b * Math.sin(i * 0.36 + (j % 2) * 0.18);
    const g = 13.5 * Math.cos(i * 0.33); if (g < 4) continue;
    form(c, oval(x, y, g, 12), '#f4b23c', sh(x - g, y - 12, x + g * 0.4, y + 6, '#fff2b4', 0.9), sh(x + g, y + 12, x, y, '#a8582c', 0.6));
  }
  for (const s of [-1, 1]) form(c, (q) => blob(q, [[210, 596, 1], [210 + s * 60, 540], [210 + s * 130, 380], [210 + s * 150, 190, 1], [210 + s * 84, 330], [210 + s * 30, 480]]), '#7f9a5c', sh(210 + s * 160, 200, 210 + s * 40, 480, '#e2e8a8', 0.7), sh(210, 600, 210 + s * 60, 460, '#3f5a48', 0.7));
}, 1.4);
export function glasglocke(ctx, t, cam, { an = 1 }) {
  layer(ctx, cam, 0.2, (c) => c.drawImage(gluthimmel(), -250, -250));
  layer(ctx, cam, 0.45, (c) => { c.drawImage(stoppelfeld(), -200, 520, W + 400, 520); const w = wuerfel('stoppeln', 766, 400); for (let i = 0; i < 190; i++) { const v = w[i] ** 1.5; const [x, y] = [2300 * w[i + 200] - 190, 540 + 420 * v]; const h = 12 + 42 * v; strich(c, [[x, y], [x + (w[(i * 3) % 400] - 0.5) * h * 0.6, y - h]], i % 2 ? '#f0b468' : '#8a4a44', 3 + 5 * v); } });
  layer(ctx, cam, 0.8, (c) => { // der Stand: Stoff, Pfosten, leere Kisten
    for (const x of [90, 1770]) form(c, kasten(x, -60, 44, 900), '#4a2240', sh(x + 44, 0, x, 0, '#e8905c', 0.6));
    for (let i = 0; i < 12; i++) form(c, (q) => { const x = -60 + i * 172; q.moveTo(x, -60); q.lineTo(x + 172, -60); q.lineTo(x + 172, 96); q.quadraticCurveTo(x + 86, 166, x, 96); q.closePath(); }, i % 2 ? '#e8c49a' : '#7a3450', sh(0, 160, 0, -20, '#ffdca0', 0.5));
    for (const x of [230, 1400]) { form(c, kasten(x, 650, 300, 150), '#4a2240', sh(x, 650, x + 300, 800, '#a85a48', 0.6)); for (const y of [650, 704, 758]) form(c, kasten(x - 8, y, 316, 36), '#8a4a48', sh(x + 310, y, x, y, '#f0a868', 0.55)); }
  });
  layer(ctx, cam, 1, (c) => {
    form(c, kasten(-300, 794, W + 600, 500), '#5a2a48', sh(960, 780, 960, 940, '#f0a060', 0.7), sh(0, 1100, 0, 900, '#24123a', 0.7));
    form(c, kasten(-300, 788, W + 600, 14), '#ffd09a');
    halo(c, 960, 480, 620, '#ffdf9c', 0.75 * an);
    form(c, (q) => blob(q, [[690, 800], [730, 716], [860, 690], [960, 704], [1060, 690], [1190, 716], [1230, 800], [960, 836]]), '#5a3a8c', sh(960, 680, 960, 830, '#c4a8f0', 0.65), sh(1240, 840, 1080, 740, '#241848', 0.7));
    c.save(); c.translate(960, 470); c.rotate(0.2 + 0.015 * Math.sin(t * 0.8)); c.drawImage(kolben(), -178, -262, 357, 527); c.restore();
    form(c, rund(664, 796, 592, 30, 12), '#c98a4c', sh(664, 0, 1100, 0, '#fff0b8', 0.8), sh(1256, 0, 1100, 0, '#6a3440', 0.7));
    form(c, (q) => { q.moveTo(700, 798); q.lineTo(700, 420); q.bezierCurveTo(700, 90, 1220, 90, 1220, 420); q.lineTo(1220, 798); q.closePath(); }, 'rgba(255,240,214,.13)', sh(690, 0, 790, 0, '#fff6e0', 0.65), sh(1230, 0, 1170, 0, '#fff0d0', 0.5));
    form(c, (q) => blob(q, [[760, 300], [800, 240], [820, 260], [776, 420], [762, 600], [746, 600], [744, 420]]), 'rgba(255,255,255,.55)');
    form(c, kreis(960, 152, 24), '#e8b060', orb(950, 142, 24, '#fff6d8', 0.9));
    const g = (t * 0.32) % 1; // ein Glanz läuft über das Glas
    form(c, [[700 + 520 * g, 130], [730 + 520 * g, 130], [690 + 520 * g, 790], [660 + 520 * g, 790]], rgba('#ffffff', 0.13 * Math.sin(Math.PI * g)));
  });
  layer(ctx, cam, 1.4, (c) => { // Leute davor, sie schauen nur
    for (const [x, h, hair, i] of [[250, 1000, 'bun', 0], [1700, 1060, 'short', 1]]) personF(c, x + 6 * Math.sin(t * 0.7 + i * 2), 1560, h, { t: t + i, back: 1, look: dress(['#2a1838', '#ffb468', '#160e28'], 'tan', { hair: '#1a1028' }), hair, l: i ? 1 : 0.1, r: i ? 0.1 : 1, away: 0.6, turn: i ? -0.5 : 0.5 });
  });
}

// ════ 6.16 und 6.21, 6.22 · das Nachbarhaus ════
const HAUSTON = {
  voll: { himmel: HEISSHIMMEL, wand: ['#7a3a50', '#f0a062', '#3a1c40'], dach: ['#4a2240', '#c8683f'], glas: '#ffc46c', rahmen: '#3a1a38', boden: ['#5a2c44', '#e08a4c'] },
  leer: { himmel: [[0, '#0f1850'], [0.4, '#22388c'], [0.75, '#4a70bc'], [1, '#a4c4ee']], wand: ['#3a529c', '#a8c8f4', '#182460'], dach: ['#1c2a6c', '#6a90d4'], glas: '#1a2c70', rahmen: '#dfe8fa', boden: ['#1c3468', '#6a94c4'] },
};
export const SCHWELLE = [960, 850];
const DECKEN = [['#7f68b0', '#e2ccf4'], ['#3f7a94', '#b4e4e4'], ['#c87a4c', '#ffdca4'], ['#8a4a64', '#f4b4a4'], ['#4a5cac', '#b8c8f8']];
function schlafend(c, x, y, l, i, t) { // liegt auf dem Boden, Kopf links oder rechts
  const s = i % 2 ? -1 : 1;
  const [f, h] = DECKEN[i % 5];
  const a = 2.5 * Math.sin(t * 1.2 + i * 1.7);
  form(c, rund(x - l * 0.52, y - 9, l * 1.04, 12, 5), '#f0dcc0', sh(x - l / 2, 0, x + l / 2, 0, '#b08a94', 0.5));
  form(c, kreis(x - s * l * 0.4, y - 25, l * 0.082), ['#8a5a40', '#c08a64', '#6a4434'][i % 3], sh(x - s * l * 0.4 - 14, y - 40, x - s * l * 0.4 + 8, y - 16, '#ffdca4', 0.7));
  form(c, (q) => q.arc(x - s * l * 0.415, y - 28, l * 0.088, Math.PI * 0.85, Math.PI * 1.95), '#1c1230');
  form(c, (q) => blob(q, [[x - s * l * 0.32, y - 8, 1], [x - s * l * 0.28, y - 44 - a], [x - s * l * 0.06, y - 50 - a], [x + s * l * 0.2, y - 36], [x + s * l * 0.46, y - 30], [x + s * l * 0.5, y - 8, 1]]), f, sh(x, y - 60, x, y - 14, h, 0.8));
}
/** voll: true = links, überall schläft jemand auf dem Boden · false = rechts, dunkel und still */
export function nachbarhaus(ctx, t, cam, { voll = true }) {
  const p = HAUSTON[voll ? 'voll' : 'leer'];
  layer(ctx, cam, 0.2, (c) => { c.drawImage(memo(`F6 haushimmel ${voll}`, () => plate(W + 600, H + 300, (x, y) => clamp(0.1 + 0.62 * lin(0, 1000, y) + 0.3 * Math.exp(-(((x - (voll ? 1750 : 520)) / 520) ** 2 + ((y - (voll ? 720 : 260)) / 330) ** 2))), p.himmel, { grain: 0.35, seed: 771 })), -300, -150); if (!voll) { form(c, kreis(330, 170, 56), '#eef4ff', sh(380, 220, 300, 140, '#a4bcec', 0.6)); halo(c, 330, 170, 330, '#c4d8ff', 0.6); } });
  layer(ctx, cam, 0.6, (c) => { form(c, (q) => blob(q, [[-300, 900, 1], [-300, 640], [-60, 560], [180, 620], [300, 760], [330, 900, 1]]), voll ? '#4a2440' : '#1c3a6c', sh(300, 560, 0, 800, p.dach[1], 0.4)); form(c, (q) => blob(q, [[1600, 900, 1], [1640, 700], [1800, 580], [2010, 540], [2300, 640], [2300, 900, 1]]), voll ? '#4a2440' : '#1c3a6c', sh(1700, 560, 2000, 800, p.dach[1], 0.4)); });
  layer(ctx, cam, 1, (c) => {
    form(c, kasten(-500, 868, W + 1000, 700), p.boden[0], sh(960, 860, 960, 1010, p.boden[1], 0.55));
    form(c, kasten(400, 250, 1120, 622), p.wand[0], sh(voll ? 1520 : 400, 250, voll ? 700 : 1300, 760, p.wand[1], 0.75), sh(voll ? 400 : 1520, 880, 960, 500, p.wand[2], 0.55));
    for (let j = 0; j < 14; j++) strich(c, [[402, 290 + j * 42], [1518, 290 + j * 42]], rgba(p.wand[2], 0.3), 4);
    form(c, [[330, 262], [520, 60], [1400, 60], [1590, 262]], p.dach[0], sh(voll ? 1590 : 330, 60, 960, 260, p.dach[1], 0.7));
    form(c, kasten(1230, -10, 74, 130), p.wand[0], sh(voll ? 1304 : 1230, 0, 1260, 0, p.wand[1], 0.7));
    const fenster = [[450, 306, 310, 190], [805, 306, 310, 190], [1160, 306, 310, 190], [450, 590, 340, 200], [1130, 590, 340, 200]];
    fenster.forEach(([x, y, w, h], i) => {
      form(c, kasten(x - 12, y - 12, w + 24, h + 24), p.rahmen);
      if (voll) {
        form(c, kasten(x, y, w, h), p.glas, sh(x, y + h, x + w, y, '#c86a48', 0.6));
        form(c, kasten(x, y + h - 26, w, 26), '#8a4a44');
        c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip();
        schlafend(c, x + w * 0.42, y + h - 62, w * 0.72, i * 2 + 1, t);
        schlafend(c, x + w * 0.55, y + h - 8, w * 0.86, i * 2, t);
        strich(c, [[x + w * 0.7, y - 4], [x + w * 0.7, y + 34]], '#3a1a38', 4); form(c, [[x + w * 0.7 - 24, y + 52], [x + w * 0.7 + 24, y + 52], [x + w * 0.7 + 10, y + 32], [x + w * 0.7 - 10, y + 32]], '#8a3a48');
        c.restore();
        halo(c, x + w / 2, y + h / 2, w * 0.8, '#ffb45c', 0.3);
      } else {
        form(c, kasten(x, y, w, h), p.glas, sh(x, y, x + w * 0.8, y + h, '#7f9fe0', 0.45));
        for (const s of [0, 1]) form(c, (q) => { const x0 = s ? x + w : x; const d = s ? -1 : 1; q.moveTo(x0, y); q.lineTo(x0 + d * w * 0.34, y); q.quadraticCurveTo(x0 + d * w * 0.3, y + h * 0.6, x0 + d * w * 0.1, y + h); q.lineTo(x0, y + h); q.closePath(); }, '#4a64b4', sh(x, y, x + w, y + h, '#a4bcf0', 0.5));
        strich(c, [[x + w / 2, y], [x + w / 2, y + h]], p.rahmen, 9);
      }
    });
    // Tür und Schwelle
    form(c, kasten(858, 588, 204, 284), p.rahmen);
    form(c, kasten(872, 602, 176, 270), voll ? '#3a1a38' : '#2c5a8c', sh(voll ? 1048 : 872, 602, 940, 860, voll ? '#ffb060' : '#a8d4f0', voll ? 0.8 : 0.6));
    if (!voll) { for (const y of [626, 742]) form(c, kasten(896, y, 128, 96), '#24487c', sh(896, y, 1024, y + 96, '#8ab8e4', 0.5)); form(c, kreis(1030, 740, 9), '#ffd98a'); }
    for (const [y, w] of [[868, 290], [894, 350]]) form(c, rund(960 - w / 2, y, w, 28, 5), voll ? '#a8604c' : '#8fa8dc', sh(960 - w / 2, y, 960 + w / 2, y + 28, voll ? '#ffc484' : '#eef4ff', 0.7));
    if (voll) { // Koffer, Bündel, Schuhe bis auf den Weg hinaus
      [[760, 900, 116, 84, '#7f68b0'], [700, 912, 80, 60, '#c87a4c'], [1130, 904, 130, 90, '#3f7a94'], [1250, 914, 86, 62, '#8a4a64']].forEach(([x, y, w, h, f]) => { form(c, rund(x - w / 2, y - h, w, h, 10), f, sh(x + w / 2, y - h, x - w / 2, y, '#ffd09a', 0.6)); strich(c, spline([[x - 18, y - h], [x - 14, y - h - 18], [x + 14, y - h - 18], [x + 18, y - h]], 12), '#3a1a38', 7); });
      for (let i = 0; i < 9; i++) form(c, oval(620 + i * 84, 962 + 12 * (i % 3), 20, 9, 0.3 * ((i % 2) - 0.5)), ['#3a1a38', '#c8885c', '#4a5cac'][i % 3]);
      schlafend(c, 960, 866, 176, 4, t);
    } else {
      form(c, rund(884, 878, 152, 14, 4), '#4a64a8', sh(884, 0, 1036, 0, '#b4c8f4', 0.5)); // nur eine Fußmatte
      for (const s of [-1, 1]) { const x = 960 + s * 236; form(c, [[x - 34, 850], [x + 34, 850], [x + 26, 912], [x - 26, 912]], '#c08464', sh(x - 34, 0, x + 34, 0, '#ffe0c0', 0.5)); for (let i = 0; i < 7; i++) form(c, oval(x + 40 * Math.cos(i * 0.9), 826 - 26 * Math.sin(i * 0.52), 20, 10, i), i % 2 ? '#4a8a8c' : '#6aa49c', sh(x - 40, 790, x + 30, 860, '#c8ecd8', 0.5)); }
      form(c, (q) => blob(q, [[880, 918, 1], [1040, 918, 1], [1180, 1120, 1], [740, 1120, 1]]), '#5a78b8', sh(960, 910, 960, 1100, '#c4d8f8', 0.5));
    }
  });
}

// ════ 6.17 und 6.23 · zwei Brunnen von oben ════
export const RUND = [760, 520, 300]; // Mitte und Radius der Öffnung
export const LAGER = [1560, 470];
const hofboden = (nass) => memo(`F6 hofboden ${nass}`, () => { const r = prng(781); const p = Array.from({ length: 190 }, () => [r() * 2700, r() * 1500]); return plate(2700, 1500, (x, y) => { const l = nass ? Math.exp(-(((x - 1100) / 760) ** 2 + ((y - 700) / 620) ** 2)) : Math.exp(-(((x - 1500) / 1100) ** 2 + ((y - 500) / 800) ** 2)); if (nass) return clamp(0.22 + 0.46 * l + 0.05 * Math.sin(x * 0.05 + 2 * Math.sin(y * 0.03))); let [a, b] = [1e9, 1e9]; for (const [px, py] of p) { const d = Math.hypot(x - px, y - py); if (d < a) { b = a; a = d; } else if (d < b) b = d; } return clamp(0.36 + 0.42 * l - 0.42 * lin(12, 0, b - a)); }, nass ? [[0, '#101c54'], [0.4, '#1f4a78'], [0.75, '#4a88a0'], [1, '#a4ccd0']] : [[0, '#2f1534'], [0.3, '#7a3a44'], [0.65, '#c87a48'], [1, '#f6bf7c']], { grain: 0.45, seed: 782 }); });
/** wasser: true = der andere Brunnen, der Mond liegt darin, die Familie schläft daneben · geht = Sekunden, seit die Familie links aufgebrochen ist */
export function brunnen(ctx, t, cam, { wasser = false, geht = 0 }) {
  const [x, y, r] = RUND;
  layer(ctx, cam, 1, (c) => {
    c.drawImage(hofboden(wasser), -300, -200);
    // das flache Dach des Hauses: rechts stehen ihre Betten noch da
    const dach = wasser ? ['#4a62a8', '#b8ccf4', '#1c2a6c'] : ['#8a4a4c', '#ffc484', '#4a2440'];
    form(c, kasten(1250, 60, 900, 860), rgba(wasser ? '#0a1240' : '#2a1230', 0.5));
    form(c, kasten(1220, 30, 900, 860), dach[0], sh(1220, 30, 2000, 890, dach[1], 0.65));
    form(c, kasten(1244, 54, 852, 812), dach[2]); form(c, kasten(1256, 66, 828, 788), dach[0], sh(1256, 66, 1900, 860, dach[1], 0.45));
    if (wasser) [[1330, 130, 0], [1560, 120, 1], [1400, 470, 2], [1590, 500, 3], [1760, 480, 4]].forEach(([bx, by, i]) => {
      const [w, h] = i < 2 ? [190, 280] : [150, 220];
      const [f, hl] = DECKEN[(i * 2) % 5];
      const a = 1 + 0.012 * Math.sin(t * 1.15 + i * 1.6);
      form(c, rund(bx + 12, by + 14, w, h, 12), 'rgba(8,14,56,.5)');
      form(c, rund(bx, by, w, h, 12), '#dfe8fa', sh(bx, by, bx + w, by + h, '#8fa4dc', 0.5));
      form(c, rund(bx + 24, by + 14, w - 48, h * 0.23, 14), '#ffffff', sh(bx + w, by + 60, bx, by, '#a4b8ec', 0.6));
      form(c, kreis(bx + w / 2 + (i % 2 ? 8 : -8), by + h * 0.18, w * 0.15), '#1a1a4a', sh(bx, by, bx + w, by + h * 0.3, '#6a7ac8', 0.5));
      form(c, (q) => blob(q, [[bx - 4, by + h * 0.34, 1], [bx + w / 2, by + h * 0.3], [bx + w + 4, by + h * 0.35, 1], [bx + w + 6 * a, by + h * 0.7], [bx + w + 2, by + h + 4, 1], [bx - 2, by + h + 4, 1], [bx - 6 * a, by + h * 0.7]]), f, sh(bx, by + h * 0.3, bx + w, by + h, hl, 0.7));
      form(c, (q) => blob(q, [[bx + w * 0.3, by + h * 0.42], [bx + w * 0.66, by + h * 0.4], [bx + w * 0.72, by + h * 0.7], [bx + w * 0.56, by + h * 0.92], [bx + w * 0.38, by + h * 0.9], [bx + w * 0.26, by + h * 0.66]]), null, sh(bx + w * 0.2, by, bx + w * 0.7, by + h, hl, 0.5 + 0.2 * (a - 1) * 60));
    });
    else for (const [bx, by, w, h] of [[1330, 130, 190, 280], [1560, 120, 190, 280], [1400, 470, 150, 220], [1590, 500, 150, 220]]) { c.save(); c.strokeStyle = 'rgba(255,214,160,.4)'; c.lineWidth = 6; c.beginPath(); c.roundRect(bx, by, w, h, 12); c.stroke(); c.restore(); } // nur noch die hellen Flecken, wo Betten standen
    // der Ring
    form(c, kreis(x + 26, y + 34, r + 96), 'rgba(10,8,40,.42)');
    const n = 22;
    for (let i = 0; i < n; i++) { const [a, b] = [(i / n) * TAU + 0.012, ((i + 1) / n) * TAU - 0.012]; const pf = (q) => { q.arc(x, y, r + 88, a, b); q.arc(x, y, r + 4, b, a, true); q.closePath(); }; const m = (a + b) / 2; form(c, pf, wasser ? ['#6a80c0', '#5a72b4', '#7a90cc'][i % 3] : ['#b8745c', '#a8644f', '#c88464'][i % 3], sh(x + Math.cos(m) * r - 60, y + Math.sin(m) * r - 70, x + Math.cos(m) * r + 60, y + Math.sin(m) * r + 60, wasser ? '#e6eeff' : '#ffdca8', 0.65)); }
    c.save(); c.beginPath(); c.arc(x, y, r + 4, 0, TAU); c.clip();
    if (wasser) {
      form(c, kreis(x, y, r + 4), '#0e2060', orbIn(x, y, r * 1.05, '#060c30', 0.8), sh(x - r, y - r, x + r * 0.6, y + r * 0.6, '#3a68b8', 0.6));
      const w = 5 * Math.sin(t * 1.1);
      halo(c, x - 60, y - 30, 280, '#cfe0ff', 0.65);
      form(c, kreis(x - 60 + w * 0.4, y - 30, 84), '#f4f8ff', sh(x + 30, y + 60, x - 90, y - 70, '#b4c8f0', 0.6));
      for (let i = 0; i < 5; i++) strich(c, [[x - 140 + 9 * Math.sin(t * 1.4 + i), y - 60 + i * 26], [x + 22 + 9 * Math.sin(t * 1.4 + i + 1), y - 60 + i * 26]], 'rgba(20,44,120,.35)', 4);
      for (const [a, b] of [[120, -150], [170, 40], [60, 160], [-170, 130], [-40, 200]]) form(c, kreis(x + a + 2 * Math.sin(t + a), y + b, 5), '#e6eeff');
      const k = (t * 0.32) % 1; c.strokeStyle = rgba('#dfeaff', 0.55 * (1 - k)); c.lineWidth = 4; c.beginPath(); c.ellipse(x + 90, y + 90, 30 + 170 * k, 30 + 170 * k, 0, 0, TAU); c.stroke();
    } else {
      form(c, kreis(x, y, r + 4), '#5a2c40', orbIn(x, y, r * 1.02, '#1c0e28', 0.95));
      for (let i = 0; i < 20; i++) { const a = i * 0.62; const [q0, q1] = [0.6 + 0.12 * (i % 3), 0.7 + 0.12 * (i % 3)]; strich(c, Array.from({ length: 6 }, (_, k) => { const w = a + k * 0.07; const q = i % 2 ? q0 : q1; return [x + 14 + r * q * Math.cos(w), y + 18 + r * q * Math.sin(w)]; }), 'rgba(255,180,120,.2)', 6); }
      form(c, kreis(x + 14, y + 18, r * 0.5), '#8a4c44', sh(x - 100, y - 120, x + 110, y + 130, '#e09a62', 0.65));
      for (const p of [[[-120, 20], [-40, -6], [20, 40], [130, 30]], [[-20, -120], [-40, -6], [-70, 110]], [[20, 40], [40, 130]], [[60, -100], [90, -20], [130, 30]]]) strich(c, spline(p.map(([a, b]) => [x + 14 + a, y + 18 + b]), 14), '#2a1230', 7);
      c.save(); c.translate(x + 40, y + 6); c.rotate(0.5 + 0.02 * Math.sin(t)); form(c, oval(12, 14, 66, 60), 'rgba(20,8,30,.55)'); form(c, kreis(0, 0, 60), '#8a90b4', sh(-60, -60, 40, 40, '#f4e2d0', 0.7)); form(c, kreis(0, 0, 47), '#3a2440', sh(50, 50, -20, -20, '#a8644f', 0.5)); strich(c, [[-60, 0], [0, -14], [60, 0]], '#d8c4b8', 6); c.restore();
      strich(c, spline([[x + 40, y - 8], [x - 40, y - 150], [x - 130, y - 300], [x - 220, y - 420]], 30), '#e8c49a', 9);
    }
    c.restore();
    if (!wasser) { // die Familie geht: von oben Köpfe, Schultern, Bündel, hinter ihnen die Spur
      const wege = [[-40, 40, 1.12], [130, 130, 1.05], [250, 20, 0.76], [380, 120, 0.68]];
      wege.forEach(([dx, dy, g], i) => {
        const [px, py] = [1010 + 118 * geht - dx * 0.9, 1010 - 26 * geht + dy * 0.8 - 60];
        for (let k = 1; k < 9; k++) form(c, oval(px - k * 46 * g, py + k * 10 * g + (k % 2 ? 11 : -11) * g, 13 * g, 7 * g, -0.2), 'rgba(70,24,44,.42)');
        const s = Math.sin(t * 7 + i * 1.7);
        form(c, oval(px - 40 * g, py + 54 * g, 88 * g, 34 * g, 0.5), 'rgba(50,16,44,.5)');
        for (const q of [-1, 1]) form(c, oval(px + q * s * 20 * g, py + q * 16 * g, 20 * g, 9 * g, -0.2), '#2a1230');
        form(c, oval(px, py, 30 * g, 52 * g, -0.2), DECKEN[i][0], sh(px + 40, py - 50, px - 30, py + 40, '#ffd09a', 0.75));
        form(c, kreis(px + 4 * g, py, 23 * g), ['#1a1028', '#3a2028', '#2a1820', '#1a1028'][i], sh(px + 26, py - 24, px - 12, py + 12, '#d8946a', 0.6));
        if (i < 2) form(c, rund(px - 52 * g, py + 26 * g, 56 * g, 46 * g, 14), DECKEN[i + 2][0], sh(px, py + 20, px - 50, py + 70, '#ffdca4', 0.6));
      });
    }
  });
}

// ════ 6.18, 6.19 · rechts: es ist auch hier heiß ════
export const FAECHER = [640, 470, 250];
const wedelt = (t) => 0.143 * Math.sin(t * 5.6);
/** Wo die Fächerscheibe gerade ist */
export const faecherort = (t) => { const [x, y, r] = FAECHER; const w = wedelt(t); const [dx, dy] = [-90, -470]; return [x + 90 + dx * Math.cos(w) - dy * Math.sin(w), y + 470 + dx * Math.sin(w) + dy * Math.cos(w), 2 * r, 2 * r]; };
export function faecherbild(ctx, t, cam, { steigt = 1, foto = 1 }) {
  const p = WELT.mild;
  layer(ctx, cam, 0.6, (c) => c.drawImage(memo('F6 faecherwand', () => plate(3300, 1400, (x, y) => clamp(0.16 + 0.7 * Math.exp(-(((x - 1700) / 900) ** 2 + ((y - 420) / 600) ** 2)) + 0.05 * Math.sin(x * 0.045)), p.wand, { grain: 0.35, seed: 791 })), -400, -160));
  layer(ctx, cam, 1, (c) => {
    // Brust im Schlafanzug, liegend, das Laken nur bis zum Bauch
    const a = 7 * Math.sin(t * 1.6);
    c.save(); c.translate(150, 0); // Kissen und Kopf ganz im Bild
    form(c, (q) => blob(q, [[-300, 1200], [-320, 760], [-160, 640], [60, 650], [230, 720], [330, 860], [340, 1200]]), p.kissen[0], sh(-200, 640, 100, 900, '#ffffff', 0.7));
    form(c, (q) => blob(q, [[70, 700], [150, 690], [240, 640], [330, 760], [420, 900], [230, 960], [120, 860]]), p.haut[0], sh(150, 620, 260, 800, p.haut[1], 0.4), sh(200, 940, 200, 740, p.haut[2], 0.8));
    form(c, (q) => blob(q, [[-90, 700], [-80, 560], [-20, 500], [56, 484], [88, 462], [122, 486], [190, 500], [236, 570], [222, 660], [120, 730], [0, 760]]), p.haut[0], sh(-40, 460, 110, 660, p.haut[1], 0.9), sh(230, 740, 90, 640, p.haut[2], 0.7));
    form(c, (q) => blob(q, [[30, 486], [-60, 480], [-150, 560], [-160, 690], [-60, 780], [40, 770], [-30, 640]]), p.haar, sh(-150, 480, 0, 700, '#ffffff', 0.7));
    form(c, (q) => blob(q, [[44, 590], [66, 562], [92, 584], [84, 632], [52, 634]]), p.haut[0], sh(40, 560, 90, 620, p.haut[1], 0.6), sh(100, 650, 70, 600, p.haut[2], 0.5));
    c.restore();
    form(c, (q) => blob(q, [[200, 1200], [210, 860], [300, 690 - a], [440, 620 - a], [700, 640 - a], [1060, 730], [1290, 830], [1400, 1100]]), p.hemd[0], sh(200, 590, 420, 900, p.hemd[1], 0.8), sh(1400, 1000, 980, 860, p.hemd[2], 0.7));
    for (const x of [440, 900]) form(c, kreis(x, 742 - a * 0.7, 13), '#e6eeff');
    form(c, (q) => blob(q, [[760, 1100], [800, 760], [1000, 744], [1330, 850], [1480, 1100]]), p.laken[0], sh(760, 740, 1100, 1000, p.laken[1], 0.8));
    // der Fächer: Papier auf Stäben, er wedelt vor der Brust
    const [fx, fy, fr] = FAECHER;
    c.save();
    c.translate(fx + 90, fy + 470);
    c.rotate(wedelt(t));
    c.translate(-fx - 90, -fy - 470);
    form(c, rund(fx - 13, fy + fr - 30, 26, 270, 10), '#8a5a58', sh(fx - 14, 0, fx + 12, 0, '#ffe0b8', 0.7));
    c.drawImage(art('F6 faecher', 2 * fr + 20, 2 * fr + 20, (q) => { const m = fr + 10; form(q, kreis(m, m, fr), '#f0d9b0', sh(0, 0, 1.4 * fr, 1.6 * fr, '#fffaf0', 0.8), sh(2 * fr, 2 * fr, fr, fr, '#a88cb0', 0.6)); for (let i = -7; i <= 7; i++) strich(q, [[m, 2 * m - 20], [m + Math.sin(i * 0.2) * fr * 0.96, m - Math.cos(i * 0.2) * fr * 0.96]], 'rgba(120,80,110,.34)', 5); strich(q, circlePts(m, m, fr - 6, 80), '#4a68b8', 13, { zu: true }); strich(q, spline([[150, 330], [240, 262], [370, 214]], 20), 'rgba(74,104,184,.6)', 6); for (const [x, y, w] of [[196, 276, -1.2], [214, 312, 0.5], [262, 228, -1.3], [284, 276, 0.4], [330, 206, -1.1], [350, 246, 0.3]]) form(q, oval(x, y, 34, 14, w), 'rgba(74,104,184,.55)'); }, 1.4), fx - fr - 10, fy - fr - 10, 2 * fr + 20, 2 * fr + 20);
    legHand(c, 'faecher', fx - 6, fy + fr + 120, 300, { look: { ...dress('plum', 'tan'), skin: p.haut }, pose: POSE.grip, yaw: 170, sleeve: false, elbow: [820, 1500], l: 1, r: 0.3 }, 0.1);
    c.restore();
    // Fensterrahmen mit Thermometer, daneben das alte Foto
    form(c, kasten(1980, -200, 70, 1500), '#dfe8fa', sh(1980, 0, 2050, 0, '#7a94d4', 0.6));
    form(c, kasten(2050, -200, 900, 1500), '#1c3478', sh(2050, 900, 2500, 100, '#6a94d8', 0.7));
    form(c, kreis(2500, 260, 80), '#f0f5ff'); halo(c, 2500, 260, 420, '#c4d8ff', 0.6);
    const thermo = (q, x, y, h, u, g) => { form(q, rund(x - 62 * g, y - 40 * g, 124 * g, h + 150 * g, 30 * g), '#f6efe2', sh(x - 62 * g, y, x + 62 * g, y + h, '#ffffff', 0.7), sh(x + 62 * g, y + h, x, y + h * 0.6, '#a4a8d8', 0.6)); for (let i = 0; i <= 10; i++) strich(q, [[x + 24 * g, y + (h * i) / 10], [x + (i % 5 ? 40 : 50) * g, y + (h * i) / 10]], '#3a4a94', 5 * g); form(q, rund(x - 11 * g, y - 8 * g, 22 * g, h + 40 * g, 11 * g), '#cdd4ee'); form(q, rund(x - 8 * g, y + h * (1 - u), 16 * g, h * u + 40 * g, 8 * g), '#e8842c'); form(q, kreis(x, y + h + 52 * g, 34 * g), '#e8842c', orb(x - 10 * g, y + h + 42 * g, 30 * g, '#ffd09a', 0.8)); };
    thermo(c, 1880, 190, 420, 0.72 * steigt + 0.14, 1.25);
    halo(c, 1880, 190 + 420 * (1 - (0.72 * steigt + 0.14)), 150, '#ffb45c', 0.55 * steigt);
    type(c, 'NOW', 1880, 812, { size: 40, font: 'sans', weight: 700, sp: 5, align: 'center', color: '#f4f8ff' });
    c.save(); c.translate(1510, 470); c.rotate(-0.045); c.globalAlpha *= 1;
    form(c, kasten(-196, -238, 400, 500), 'rgba(8,16,64,.45)'); form(c, kasten(-206, -250, 400, 500), '#fff6e4', sh(-206, -250, 194, 250, '#ffffff', 0.5));
    form(c, kasten(-182, -226, 352, 380), '#e8c48c', sh(-182, 150, 170, -220, '#fff0cc', 0.7));
    thermo(c, 70, -190, 210, 0.46, 0.62);
    personF(c, -82, 142, 230, { t: 0, look: dress(['#4a8a94', '#fff0cc', '#1c4458'], 'tan', { hair: '#4a3038' }), hair: 'bob', l: 1, r: 0.3 });
    type(c, 'THEN', -6, 218, { size: 40, font: 'sans', weight: 700, sp: 5, align: 'center', color: '#4a3a78' });
    form(c, rund(-60, -276, 112, 44, 4), 'rgba(200,214,244,.75)');
    c.restore();
  });
}

// ════ 6.20 · rechts: lückig, aber es steht ════
const aehrenbund = (i) => art(`F6 aehren ${i}`, 260, 520, (c) => { const w = wuerfel(`aehren ${i}`, 800 + i, 60); for (let k = 0; k < 9; k++) { const [x, h, b] = [40 + 180 * w[k], 270 + 130 * w[k + 10], 60 * (w[k + 20] - 0.5)]; strich(c, spline([[x, 520], [x + b * 0.3, 520 - h * 0.6], [x + b, 520 - h]], 14), k % 2 ? '#c89a5c' : '#8a8a6c', 6); const [ax, ay] = [x + b, 520 - h]; for (let q = 0; q < 6; q++) for (const s of [-1, 1]) form(c, oval(ax + s * 7 + b * 0.05 * q, ay - q * 13, 6.5, 12, s * 0.45), '#e8b45c', sh(ax - 12, ay - q * 13 - 10, ax + 10, ay - q * 13 + 8, '#fff2c0', 0.8)); } }, 1.4);
export function feldmitluecken(ctx, t, cam) {
  layer(ctx, cam, 0.15, (c) => { c.drawImage(memo('F6 feldhimmel', () => plate(W + 300, 900, (x, y) => clamp(0.12 + 0.55 * lin(0, 620, y) + 0.4 * Math.exp(-(((x - 700) / 640) ** 2 + ((y - 560) / 240) ** 2))), [[0, '#14205c'], [0.35, '#34549c'], [0.65, '#8a9ccc'], [0.85, '#e8c8a8'], [1, '#ffe8b8']], { grain: 0.3, seed: 801 })), -150, -120); });
  layer(ctx, cam, 0.35, (c) => c.drawImage(soft('F6 feldrand', 2400, 260, (q) => { form(q, (z) => blob(z, [[0, 260, 1], [0, 120], [400, 60], [900, 110], [1500, 40], [2100, 100], [2400, 70], [2400, 260, 1]]), '#34549c', sh(0, 40, 0, 240, '#c4b4c0', 0.6)); }, 4), -240, 340, 2400, 260));
  layer(ctx, cam, 0.7, (c) => form(c, kasten(-500, 540, W + 1000, 900), '#3a3464', sh(700, 540, 700, 860, '#d8a878', 0.6), sh(0, 1100, 0, 800, '#1c1c4c', 0.6)));
  const w = wuerfel('feldluecken', 802, 400);
  const KAHL = [[640, 850, 250, 40], [1420, 775, 210, 27], [180, 735, 130, 17], [1010, 688, 120, 11]]; // kahle, rissige Flecken: [x, y, Breite, Tiefe], vorn groß, hinten klein
  layer(ctx, cam, 0.9, (c) => KAHL.forEach(([x, y, b, h], k) => {
    form(c, (q) => blob(q, circlePts(0, 0, 1, 12).map(([a2, b2], i) => [x + a2 * b * (1.25 + 0.25 * w[k * 12 + i]), y + b2 * h * (1.3 + 0.3 * w[k * 12 + i + 60])])), '#6e4f68', sh(x - b, y - h * 1.4, x + b * 0.4, y + h, '#d8a684', 0.6), sh(x + b, y + h * 1.4, x, y, '#3a2f60', 0.7));
    for (let i = 0; i < 7; i++) { const [a2, r2] = [i * 0.9 + k, 0.35 + 0.6 * w[i + k * 7 + 200]]; strich(c, spline([[x + 0.1 * b * Math.cos(a2), y + 0.1 * h * Math.sin(a2)], [x + 0.55 * r2 * b * Math.cos(a2 + 0.2), y + 0.55 * r2 * h * Math.sin(a2 + 0.2)], [x + r2 * b * 1.15 * Math.cos(a2 - 0.1), y + r2 * h * 1.15 * Math.sin(a2 - 0.1)]], 10), 'rgba(66,40,70,.75)', 2 + h * 0.07); }
  }));
  for (let j = 0; j < 6; j++) {
    const v = (j / 5) ** 1.5;
    layer(ctx, cam, 0.55 + 0.6 * v, (c) => {
      const g = 0.26 + 0.62 * v;
      const [n, y] = [Math.ceil(2500 / (150 * g)), 610 + 430 * v];
      for (let i = 0; i < n; i++) {
        const x = -260 + i * 150 * g + 40 * (w[(j * 40 + i) % 400] - 0.5);
        const wurf = w[(j * 61 + i * 3) % 400];
        const kahl = KAHL.some(([kx, ky, b, h]) => Math.abs(x + 130 * g - kx) < b * (1.15 - 0.35 * lin(0, 260, y - ky)) && y > ky - 1.6 * h && y - 330 * g < ky + 0.6 * h); // sie würde den Fleck verdecken
        const halm = (hx, h, knick, f) => strich(c, spline(Math.abs(knick) > 56 ? [[hx, y], [hx + 4 * g, y - h * g], [hx + 0.5 * knick * g, y - h * g * 0.98], [hx + 0.9 * knick * g, y - h * g * 0.6]] : [[hx, y], [hx + 0.12 * knick * g, y - h * g]], 14), f, 7 * g);
        if (kahl || wurf > 0.66) { // geknickt, abgebrochen, leer
          for (let q = 0; q < 3; q++) { const z = w[(i * 5 + j * 31 + q * 17) % 400]; if (!kahl || z > 0.45) halm(x + (30 + 80 * q) * g, (kahl ? 34 : 90) + 60 * z, (z > 0.5 ? 1 : -1) * (40 + 40 * z), q % 2 ? '#a88a78' : '#8a6e74'); }
          continue;
        }
        const schief = wurf > 0.6 ? 0.5 : wurf < 0.1 ? -0.42 : 0;
        const hoch = 0.72 + 0.4 * w[(j * 23 + i * 7) % 400];
        c.save(); c.translate(x + 130 * g, y); c.transform(1, 0, schief + 0.075 * Math.sin(t * 1.5 - x * 0.004 + j) + 0.03 * Math.sin(t * 2.7 + i), 1, 0, 0);
        c.drawImage(aehrenbund((i * 3 + j) % 5), -130 * g, -500 * g * hoch, 260 * g, 520 * g * hoch); c.restore();
      }
    });
  }
}

// ════ 6.24 · die Wand zwischen den Betten ════
const tapete = (p) => memo(`F6 tapete ${p.key}`, () => { const [b, c] = canvas(1700, 1300); c.drawImage(plate(1700, 1300, (x, y) => clamp(0.2 + 0.52 * Math.exp(-(((x - 700) / 700) ** 2 + ((y - 470) / 560) ** 2)) + 0.03 * Math.sign(Math.sin(x * 0.0349))), p.wand, { grain: 0.3, seed: 811 }), 0, 0); for (let j = 0; j < 12; j++) for (let i = 0; i < 16; i++) { const [x, y] = [40 + i * 108 + (j % 2) * 54, 30 + j * 112]; c.strokeStyle = rgba(p.licht, 0.34); c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); c.moveTo(x, y + 40); c.quadraticCurveTo(x + 12, y + 8, x, y - 26); c.stroke(); c.fillStyle = rgba(p.licht, 0.3); for (const [dx, dy, w] of [[-15, 12, -0.7], [17, 2, 0.7], [-13, -12, -0.7], [13, -22, 0.7], [0, -38, 0]]) { c.beginPath(); c.ellipse(x + dx, y + dy, 7, 15, w, 0, TAU); c.fill(); } } return b; });
/** strampelt 0..1 = rechts hebt sich das Laken */
export function wandschnitt(ctx, t, cam, { strampelt = 0 }) {
  layer(ctx, cam, 1, (c) => {
    const seite = (p, i) => {
      c.drawImage(tapete(p), 985, -110);
      const boden = 860;
      form(c, kasten(960, boden, 1500, 600), p.holz[2], sh(960, boden, 1500, 1000, p.holz[0], 0.8));
      form(c, kasten(985, boden - 34, 1500, 34), p.holz[0], sh(985, 0, 1700, 0, p.holz[1], 0.6));
      // Bett im Profil, das Kopfende an der Wand
      form(c, rund(1010, 470, 46, 420, 14), p.holz[0], sh(1010, 0, 1050, 0, p.holz[1], 0.9));
      form(c, rund(1050, 700, 830, 84, 12), p.laken[0], sh(1050, 700, 1050, 790, p.laken[1], 0.6));
      form(c, rund(1050, 772, 850, 46, 8), p.holz[0], sh(1050, 0, 1800, 0, p.holz[1], 0.7));
      for (const x of [1070, 1840]) form(c, kasten(x, 812, 40, 64), p.holz[2]);
      form(c, (q) => blob(q, [[1062, 706], [1070, 634], [1160, 610], [1270, 640], [1290, 700]]), p.kissen[0], sh(1070, 610, 1200, 710, p.kissen[1], 0.8));
      const a = 5 * Math.sin(t * 1.25);
      // Rumpf, Kopf auf dem Kissen, Gesicht zur Decke
      form(c, (q) => blob(q, [[1200, 640], [1240, 606], [1300, 612 - a * 0.5], [1370, 640], [1360, 704], [1250, 704]]), p.haut[0], sh(1240, 596, 1290, 670, p.haut[1], 0.45), sh(1290, 712, 1280, 640, p.haut[2], 0.75)); // der Hals, vom Kragen halb verdeckt
      form(c, (q) => blob(q, [[1270, 704, 1], [1290, 612 - a], [1420, 574 - a], [1560, 606], [1700, 640], [1800, 610 - 90 * strampelt], [1846, 640], [1850, 704, 1]]), p.hemd[0], sh(1300, 570, 1420, 700, p.hemd[1], 0.8), sh(1850, 720, 1700, 640, p.hemd[2], 0.6));
      form(c, (q) => blob(q, [[1140, 596], [1166, 548], [1202, 532], [1217, 522], [1232, 534], [1262, 544], [1282, 580], [1270, 624], [1220, 652], [1164, 640]]), p.haut[0], sh(1150, 520, 1220, 630, p.haut[1], 0.9), sh(1280, 660, 1200, 600, p.haut[2], 0.7));
      form(c, (q) => blob(q, [[1196, 536], [1150, 540], [1112, 580], [1114, 632], [1150, 656], [1196, 650], [1170, 600]]), p.haar, sh(1110, 540, 1180, 640, '#ffffff', 0.7));
      form(c, oval(1208, 606, 11, 17, -0.5), p.haut[0], sh(1196, 590, 1212, 612, p.haut[1], 0.6), sh(1222, 626, 1208, 606, p.haut[2], 0.6));
      // Laken: links am Fußende zusammengeschoben, rechts noch darüber
      if (i) form(c, (q) => blob(q, [[1410, 700, 1], [1424, 584 - a - 40 * strampelt], [1540, 560 - 90 * strampelt], [1680, 600 - 170 * strampelt], [1800, 580 - 220 * strampelt], [1880, 640 - 90 * strampelt], [1900, 800, 1], [1660, 830], [1420, 800, 1]]), p.laken[0], sh(1420, 540, 1700, 800, p.laken[1], 0.85), sh(1900, 830, 1800, 700, p.laken[2], 0.7));
      else form(c, (q) => blob(q, [[1700, 704, 1], [1720, 620], [1790, 570], [1870, 600], [1906, 700], [1890, 820], [1760, 830]]), p.laken[0], sh(1700, 560, 1840, 800, p.laken[1], 0.8), sh(1900, 830, 1830, 720, p.laken[2], 0.7));
      halo(c, 1500, 150, 620, p.licht, 0.34);
    };
    for (const i of [0, 1]) {
      c.save(); c.beginPath(); c.rect(i ? 960 : -600, -300, 1560, 2000); c.clip();
      if (!i) { c.translate(1920, 0); c.scale(-1, 1); }
      seite(i ? WELT.mild : WELT.heiss, i);
      c.restore();
    }
    // die Mauer im Schnitt
    form(c, kasten(912, -300, 96, 2000), '#2a2150', sh(912, 0, 950, 0, '#ff9a4c', 0.55), sh(1008, 0, 972, 0, '#8ab4ff', 0.55));
    const w = wuerfel('mauer', 812, 60);
    for (let j = 0; j < 26; j++) { const y = -130 + j * 54; strich(c, [[922, y], [998, y]], '#130e34', 6); strich(c, [[940 + 40 * w[j], y], [940 + 40 * w[j], y + 54]], '#130e34', 5); }
  });
}

// ════ 6.25 · die Zimmerdecke ════
export function decke(ctx, t, cam, { geld = 0, weg = 0, worte = null, auto = 0 }) {
  layer(ctx, cam, 0.8, (c) => {
    c.drawImage(memo('F6 decke', () => plate(W + 500, H + 400, (x, y) => clamp(0.3 + 0.44 * Math.exp(-(((x - 1450) / 700) ** 2 + ((y - 560) / 520) ** 2)) + 0.05 * Math.sin(x * 0.02 + 3 * Math.sin(y * 0.013))), [[0, '#1a2a6c'], [0.35, '#3a5aa4'], [0.7, '#7f9cd4'], [1, '#d4e0f4']], { grain: 0.5, seed: 821 })), -250, -200);
    // das Mondlicht wirft das Fenster an die Decke
    for (const [a, b] of [[0, 0], [1, 0], [0, 1], [1, 1]]) form(c, [[1110 + a * 290 - b * 36, 170 + b * 290 + a * 26], [1376 + a * 290 - b * 36, 194 + b * 290 + a * 26], [1346 + a * 290 - b * 36, 450 + b * 290 + a * 26], [1080 + a * 290 - b * 36, 426 + b * 290 + a * 26]], rgba('#e6eeff', 0.42));
    if (auto > 0 && auto < 1) for (const [q, a] of [[0, 1], [1, 0.8]]) { // draußen fährt ein Auto vorbei, sein Licht wandert über die Decke
      const x = mix(-760, 2150, 0.5 * auto + 0.5 * s2(auto)) + q * mix(250, 330, auto);
      const [b, neig] = [mix(190, 300, auto), mix(260, -240, auto)];
      form(c, [[x + neig, -160], [x + b + neig, -160], [x + b, 760], [x, 760]], rgba('#ffe2b0', 0.3 * a * Math.sin(Math.PI * auto) ** 0.6));
    }
    strich(c, spline([[-100, 700], [180, 640], [330, 690], [520, 620], [610, 640]], 40), 'rgba(26,42,108,.5)', 5);
    strich(c, spline([[330, 690], [380, 800], [470, 860]], 20), 'rgba(26,42,108,.4)', 4);
  });
  layer(ctx, cam, 1, (c) => {
    // der Ventilator dreht sich, kühlt aber kaum
    const w = t * 2.1;
    for (const [dx, dy, f] of [[46, 60, 'rgba(20,34,96,.34)'], [0, 0, null]]) for (let i = 0; i < 4; i++) { c.save(); c.translate(300 + dx, 190 + dy); c.rotate(w + (i * TAU) / 4); const b = (q) => blob(q, [[50, -20, 1], [150, -46], [400, -58], [440, 0], [400, 52], [150, 34], [50, 20, 1]]); if (f) form(c, b, f); else form(c, b, '#c4d2f0', sh(60, -60, 200, 50, '#ffffff', 0.6), sh(440, 60, 200, 0, '#5a70b8', 0.6)); c.restore(); }
    form(c, kreis(300, 190, 62), '#dfe8fa', orb(280, 170, 62, '#ffffff', 0.8), sh(360, 250, 300, 190, '#5a70b8', 0.6));
    if (geld > 0 && weg < 1) { // der goldene Topf glimmt als Lichtfleck und verdunstet
      const a = s2(geld) * (1 - s2(weg));
      halo(c, 1370, 420, 460, P.g2, 0.75 * a);
      c.save(); c.globalAlpha *= a; c.translate(1370, 560 - 40 * weg); c.scale(1 + 0.15 * weg, 1 - 0.55 * s2(weg)); topf(c, 0, 0, 440, { fuell: 1, t, kipp: 0.5 }); c.restore();
      if (weg > 0) for (let i = 0; i < 7; i++) { const u = clamp(weg * 1.3 - i * 0.05); form(c, spline([[1200 + i * 58, 400 - 60 * u], [1220 + i * 58 + 26 * Math.sin(t * 3 + i), 330 - 170 * u], [1196 + i * 58, 260 - 300 * u]], 14).concat(spline([[1204 + i * 58, 260 - 300 * u], [1244 + i * 58 + 26 * Math.sin(t * 3 + i), 330 - 170 * u], [1226 + i * 58, 400 - 60 * u]], 14)), rgba('#ffe6a8', 0.6 * Math.sin(Math.PI * u))); }
    }
    worte?.(c);
  });
}

// ════ 6.26, 6.27 · die Hand an der Tapete, das stille Fenster ════
export function tapetenhand(ctx, t, cam, { zirpt = 0 }) {
  const p = WELT.mild;
  layer(ctx, cam, 1, (c) => {
    c.drawImage(tapete(p), -500, -110); c.drawImage(tapete(p), 1190, -110);
    halo(c, 1900, 460, 900, '#c4d8ff', 0.5);
    form(c, (q) => blob(q, [[470, 400], [560, 300], [700, 330], [800, 520], [760, 720], [560, 800], [380, 1200], [100, 1200], [330, 760]]), 'rgba(16,28,92,.32)');
    legHand(c, 'tapete', 560 + 2 * Math.sin(t), 540, 470, { look: { ...dress('plum', 'tan'), skin: p.haut, coat: p.hemd }, pose: POSE.rest, yaw: 180, elbow: [280, 1500], l: 0.2, r: 1, shade: 0.8 }, 0.24);
    // Fenster: drüben das dunkle stille Haus
    form(c, kasten(1490, 120, 760, 700), '#e6eeff', sh(1490, 120, 2200, 820, '#8aa4e0', 0.6));
    c.save(); c.beginPath(); c.rect(1526, 156, 688, 628); c.clip();
    form(c, kasten(1500, 130, 760, 700), '#1c3a84', sh(1500, 800, 1900, 160, '#7aa4e4', 0.7));
    form(c, kreis(2090, 250, 46), '#f4f8ff'); halo(c, 2090, 250, 260, '#d4e2ff', 0.6);
    form(c, [[1590, 800], [1590, 480], [1760, 340], [1980, 340], [2150, 480], [2150, 800]], '#24408c', sh(2150, 330, 1800, 700, '#a4c4f4', 0.5));
    form(c, [[1560, 490], [1756, 326], [1984, 326], [2180, 490]], '#142460', sh(2180, 326, 1900, 480, '#8ab0ec', 0.5));
    for (const x of [1650, 1830, 2010]) { form(c, kasten(x - 6, 534, 92, 112), '#c4d8f8'); form(c, kasten(x, 540, 80, 100), '#101c54', sh(x + 80, 540, x, 640, '#5a7cc8', 0.4)); }
    form(c, (q) => blob(q, [[1500, 820, 1], [1500, 700], [1580, 670], [1640, 730], [1700, 820, 1]]), '#16386c'); c.restore();
    strich(c, [[1870, 156], [1870, 784]], '#e6eeff', 20); strich(c, [[1526, 450], [2214, 450]], '#e6eeff', 16);
    form(c, rund(1450, 806, 840, 46, 8), '#dfe8fa', sh(1450, 800, 1450, 850, '#ffffff', 0.7), sh(1450, 860, 1450, 830, '#7a90d0', 0.6));
    // die Grille auf dem Fensterbrett
    const [gx, gy] = [1720, 796]; const z = zirpt * Math.sin(t * 46) * (Math.sin(t * 5.2) > -0.1);
    for (const s of [0, 1]) { strich(c, [[gx + 4 + s * 12, gy - 12], [gx - 26 + s * 12, gy - 46], [gx - 48 + s * 12, gy + 8]], '#0c1440', 6); strich(c, spline([[gx + 50, gy - 20], [gx + 82, gy - 48 - s * 12], [gx + 124 + 3 * z, gy - 44 - s * 26]], 12), '#0c1440', 3.5); strich(c, [[gx + 26 + s * 14, gy - 8], [gx + 34 + s * 16, gy + 8]], '#0c1440', 5); }
    form(c, (q) => blob(q, [[gx - 34, gy - 8], [gx - 6, gy - 30], [gx + 40, gy - 30], [gx + 60, gy - 18], [gx + 46, gy - 4], [gx, gy]]), '#1a2a68', sh(gx + 40, gy - 34, gx, gy, '#8ab0f0', 0.7));
    form(c, (q) => blob(q, [[gx + 36, gy - 32], [gx, gy - 40 + 5 * z], [gx - 40, gy - 14 + 3 * z], [gx, gy - 18]]), '#3a549c');
    for (let i = 0; i < 3; i++) { const u = (t * 0.9 + i / 3) % 1; c.strokeStyle = rgba('#e6eeff', 0.6 * zirpt * (1 - u)); c.lineWidth = 4; c.beginPath(); c.arc(gx + 6, gy - 26, 40 + 90 * u, -2.3, -0.85); c.stroke(); }
  });
}

// ════ 6.28 bis 6.33 · die Wasserlinie an der Emaille ════
export const PEGEL = 470;
const emaille = () => memo('F6 emaille', () => plate(2600, 760, (x, y) => clamp(0.42 + 0.5 * Math.exp(-(((x - 1500) / 1050) ** 2)) - 0.34 * lin(120, 0, y) - 0.12 * lin(420, 760, y)), [[0, '#3a4a94'], [0.3, '#7f92cc'], [0.6, '#c8d2ec'], [1, '#fbf8f2']], { grain: 0.22, seed: 831 }));
const wannenwasser = () => memo('F6 wannenwasser', () => plate(2600, 620, (x, y) => clamp(0.55 - 0.4 * lin(0, 560, y) + 0.4 * Math.exp(-(((x - 1500) / 820) ** 2 + ((y - 20) / 120) ** 2)) + 0.05 * Math.sin(y * 0.11 + 4 * Math.sin(x * 0.004))), [[0, '#0c1c58'], [0.35, '#1f4490'], [0.7, '#4a80c4'], [1, '#c4def4']], { grain: 0.3, seed: 832 }));
const loeffelbild = () => art('F6 loeffel', 220, 620, (c) => { form(c, rund(97, 10, 26, 420, 12), '#a4aed4', sh(96, 0, 124, 0, '#ffffff', 0.9), sh(126, 0, 112, 0, '#4a5694', 0.7)); form(c, (q) => blob(q, [[110, 400], [164, 446], [176, 520], [150, 590], [110, 606], [70, 590], [44, 520], [56, 446]]), '#a4aed4', sh(44, 420, 150, 560, '#ffffff', 0.9), sh(180, 610, 110, 520, '#4a5694', 0.7)); form(c, (q) => blob(q, [[110, 440], [150, 470], [158, 520], [138, 570], [110, 582], [82, 570], [62, 520], [70, 470]]), '#5a92d4', sh(66, 450, 140, 560, '#dff0ff', 0.8)); }, 1.4);
const GREIFT = {
  a: { size: 400, feld: [0.9, 0.9, 5.2, 2.6], o: { look: dress(['#3f5a7c', '#ffe0b0', '#1c2c48'], 'deep'), pose: POSE.fine, yaw: 80, roll: -70, elbow: [7, 2.75], l: 0.6, r: 0.6 } },
  b: { size: 330, feld: [5.6, 0.9, 0.9, 2.9], o: { look: dress(['#4a8a94', '#ffe6b8', '#1c4458'], 'light'), pose: POSE.fine, yaw: 80, roll: 70, side: 'left', elbow: [-7.6, 3], l: 0.3, r: 1 } },
};
/** Eine Hand am Löffelstiel, ihr Griff liegt auf (x, y). teil: 'behind' = was hinter dem Stiel liegt, 'before' = was davor liegt */
function greift(c, wer, [x, y], teil) {
  const { size, feld: [l, o, r, u], o: opt } = GREIFT[wer];
  const mit = { ...opt, grip: { way: [0, 1, 0], front: [0, 0, 1], thick: 30 }, elbow: [(l + opt.elbow[0]) * size, (o + opt.elbow[1]) * size] };
  const g = handAt(l * size, o * size, size, mit).grip;
  c.drawImage(art(`F6 greift ${wer} ${teil}`, (l + r) * size, (o + u) * size, (q) => hand(q, l * size, o * size, size, { ...mit, only: teil }), 1), x - (g.x ?? g[0]), y - (g.y ?? g[1]), (l + r) * size, (o + u) * size);
}
/** loeffel = Sekunden seit dem Eintauchen (null = kein Löffel) · rand 0..1 = der trockene Saum leuchtet · finger 0..1 = wie weit der Finger gestrichen ist, da 0..1 = er ist im Bild · karte 0..1 = wie weit die Postkarte getrieben ist */
export function wannenrand(ctx, t, cam, { worte = null, loeffel = null, rand = 0, finger = 0, da = 0, karte = 0 }) {
  layer(ctx, cam, 1, (c) => {
    for (let k = 0; k < 2; k++) { const x0 = -340 + k * 2590; c.save(); c.translate(x0 + (k ? 2600 : 0), 0); c.scale(k ? -1 : 1, 1); c.drawImage(emaille(), 0, 40, 2600, 760); c.restore(); }
    form(c, kasten(-400, -300, 5300, 330), '#1c2a6c', sh(0, -100, 0, 60, '#4a64b0', 0.5)); // die nassen Fliesen darüber
    for (let i = 0; i < 26; i++) strich(c, [[-380 + i * 210, -300], [-380 + i * 210, 20]], 'rgba(160,184,240,.32)', 6);
    form(c, kasten(-400, 24, 5300, 74), '#e6eaf6', sh(0, 20, 0, 80, '#ffffff', 0.8), sh(0, 104, 0, 66, '#5a6cb0', 0.8));
    // Schlammränder: so hoch stand es bei jedem Sturm
    const aus = (f, a) => { const g = c.createLinearGradient(1750, 0, 2420, 0); g.addColorStop(0, rgba(f, a)); g.addColorStop(1, rgba(f, 0)); return g; }; // weiter rechts ist die Emaille sauber
    const welle = (y, f, b, a, s) => strich(c, Array.from({ length: 110 }, (_, i) => [-360 + i * 48, y + 7 * Math.sin(i * 0.53 + s) + 4 * Math.sin(i * 1.7 + s)]), aus(f, a), b);
    welle(PEGEL - 128, '#8a6a7c', 9, 0.34, 1); welle(PEGEL - 86, '#8a6a6c', 14, 0.42, 2.4); welle(PEGEL - 40, '#7a5a64', 20, 0.5, 4);
    worte?.(c);
    // der trockene Saum genau über dem Wasser
    form(c, kasten(-400, PEGEL - 26, 5300, 30), rgba('#fff2d4', 0.35 + 0.55 * rand));
    if (finger > 0) form(c, rund(3960 - 760 * finger, PEGEL - 27, 760 * finger + 30, 26, 13), '#ffffff');
    // Schlammbänke
    form(c, (q) => blob(q, [[-340, PEGEL + 40, 1], [-330, PEGEL - 60], [-60, PEGEL - 34], [150, PEGEL + 2], [320, PEGEL + 36, 1]]), '#6a4a5c', sh(0, PEGEL - 60, 0, PEGEL + 30, '#c49a8c', 0.6));
    form(c, (q) => blob(q, [[1240, PEGEL + 60, 1], [1360, PEGEL - 12], [1560, PEGEL - 34], [1760, PEGEL + 2], [1860, PEGEL + 60, 1]]), '#6a4a5c', sh(0, PEGEL - 50, 0, PEGEL + 30, '#c49a8c', 0.6));
    const wasser = Array.from({ length: 90 }, (_, i) => [-400 + i * 60, PEGEL + 2.5 * Math.sin(i * 0.7 + t * 1.3) + 1.5 * Math.sin(i * 1.9 - t * 1.9)]);
    c.save(); c.beginPath(); trace(c, [...wasser, [4960, 1500], [-400, 1500]]); c.clip();
    for (let k = 0; k < 2; k++) { c.save(); c.translate(-340 + k * 2590 + (k ? 2600 : 0), 0); c.scale(k ? -1 : 1, 1); c.drawImage(wannenwasser(), 0, PEGEL - 12, 2600, 900); c.restore(); }
    for (let i = 0; i < 34; i++) { const y = PEGEL + 26 + (i % 9) * 36; const x = -300 + ((i * 733) % 5000) + 16 * Math.sin(t * 0.9 + i); strich(c, spline([[x, y], [x + 60, y - 5], [x + 130 + (i % 4) * 40, y]], 10), rgba('#dcecff', 0.34 - 0.03 * (i % 9)), 5); }
    c.restore();
    strich(c, wasser, 'rgba(240,248,255,.85)', 6);
    // am Rand hängt, was schon passiert ist: Zäune, ein Dach, ein Boot, ein Schild, klein wie Treibgut
    if (cam.x < 1500) {
      const zaun = (x, y, w, n) => { c.save(); c.translate(x, y); c.rotate(w); for (let i = 0; i < n; i++) form(c, [[i * 34, 0], [i * 34, -72], [i * 34 + 11, -88], [i * 34 + 22, -72], [i * 34 + 22, 0]], '#e8d8c4', sh(i * 34, -80, i * 34 + 24, 0, '#8a6a7c', 0.6)); for (const q of [-56, -22]) form(c, kasten(-10, q, n * 34 + 8, 9), '#b89a90'); c.restore(); };
      zaun(330, PEGEL + 26 + 3 * Math.sin(t), 0.36, 7); zaun(1180, PEGEL + 60 + 3 * Math.sin(t + 1), -0.7, 6);
      c.save(); c.translate(760, PEGEL + 16 + 4 * Math.sin(t * 0.8)); c.rotate(-0.12); form(c, [[-150, 0], [-96, -96], [110, -96], [160, 0]], '#8a4a58', sh(-150, -96, 100, 0, '#f0b094', 0.6)); for (let i = 0; i < 5; i++) strich(c, [[-120 + i * 58, -8], [-86 + i * 46, -92]], 'rgba(60,24,60,.4)', 5); form(c, kasten(40, -134, 34, 50), '#a8604c', sh(40, 0, 74, 0, '#ffc8a4', 0.5)); c.restore();
    }
    if (loeffel !== null && cam.x > 700) {
      const hoch = s2(lin(0.35, 1.25, loeffel));
      const [lx, ly, lw] = [2460 - 210 * s2(lin(1.5, 2.6, loeffel)), mix(PEGEL + 60, PEGEL - 84, hoch) - 260 * (1 - s2(lin(-0.75, 0, loeffel))), 0.22 - 0.34 * s2(lin(1.5, 2.6, loeffel))];
      const gibt = s2(lin(2.35, 3.0, loeffel));
      const nimmt = s2(lin(1.1, 1.95, loeffel));
      // Hand A gibt, Hand B nimmt: beide greifen denselben Stiel, der Löffel liegt zwischen Fingern und Daumen
      const am = (h) => [lx + Math.sin(lw) * h, ly - Math.cos(lw) * h]; // Punkt auf dem Stiel, h px über der Kelle
      const [A, B] = [am(352), am(244)];
      const pa = [A[0] + 1500 * gibt, A[1] - 620 * gibt];
      const pb = [B[0] - 1700 * (1 - nimmt), B[1] + 420 * (1 - nimmt)];
      if (nimmt > 0) greift(c, 'b', pb, 'behind');
      if (gibt < 1) greift(c, 'a', pa, 'behind');
      c.save(); c.translate(lx, ly); c.rotate(lw); c.drawImage(loeffelbild(), -110, -520, 220, 620); c.restore();
      if (gibt < 1) greift(c, 'a', pa, 'before');
      if (nimmt > 0) greift(c, 'b', pb, 'before');
      if (loeffel > 0.5 && loeffel < 1.6) for (let i = 0; i < 3; i++) { const u = lin(0.5 + i * 0.3, 0.95 + i * 0.3, loeffel); if (u > 0 && u < 1) tropfen(c, lx + 10, mix(ly + 70, PEGEL, u * u), 34, { farbe: 'wasser' }); }
      ringe(c, t, [lx - 120, PEGEL + 30, lx + 120, PEGEL + 70], { n: 4, a: 0.7, gross: () => 90, flach: 0.2, seed: 12 });
    }
    if (karte > 0) { // ein alter Sommer als Postkarte treibt davon
      const [kx, ky] = [2330 + 1700 * (1 - (1 - karte) ** 1.5), PEGEL + 210 - 36 * karte + 5 * Math.sin(t * 1.3)];
      c.save(); c.translate(kx, ky); c.rotate(-0.1 + 0.16 * karte + 0.02 * Math.sin(t)); c.transform(1, 0, -0.35, 0.62, 0, 0);
      form(c, kasten(-196, -124, 400, 260), 'rgba(8,20,72,.4)'); form(c, kasten(-200, -134, 400, 264), '#f6e4b8', sh(-200, -134, 200, 130, '#fff8e0', 0.7));
      form(c, kasten(-180, -114, 360, 224), '#e8c07c', sh(0, -114, 0, 100, '#f8e2a8', 0.8)); form(c, kreis(80, -44, 34), '#fff4cc'); form(c, kasten(-180, 14, 360, 96), '#7fa89c', sh(0, 14, 0, 110, '#d8d8a4', 0.6));
      strich(c, [[-80, 40], [-60, -52]], '#8a5a4c', 7); form(c, (q) => { q.arc(-60, -44, 66, Math.PI + 0.2, TAU + 0.2); q.closePath(); }, '#d88a5c', sh(-120, -110, 0, -40, '#ffe6b8', 0.7)); form(c, rund(-130, 34, 120, 18, 6), '#f4ecd8');
      c.restore();
    }
    if (da > 0) legArm(c, 'finger', 3960 - 760 * finger + 250 + 1500 * (1 - da), PEGEL - 78 - 300 * (1 - da), 420, [0.8, 1.9, 3.8, 0.7], { pose: POSE.point, yaw: 112, roll: -98,  l: 0.5, r: 0.5, top: 0.8, elbow: [6.2, -1.85] });
  });
}

// ════ 6.34 bis 6.36 · der Hahn, der Mantel, der Zettel ════
export const MANTEL = { x: 1190, y: 566, zettel: [1190, 566, 97, 63.7] };
const kachelwand = () => memo('F6 kachelwand', () => { const [b, c] = canvas(2500, 1500); c.drawImage(plate(2500, 1500, (x, y) => clamp(0.14 + 0.66 * Math.exp(-(((x - 1250) / 700) ** 2 + ((y - 560) / 520) ** 2))), [[0, '#0c1244'], [0.35, '#24307c'], [0.7, '#5a68b4'], [1, '#b4b8dc']], { grain: 0.3, seed: 841 }), 0, 0); c.strokeStyle = 'rgba(10,14,60,.42)'; c.lineWidth = 7; for (let x = 60; x < 2500; x += 190) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, 1500); c.stroke(); } for (let y = 40; y < 1500; y += 190) { c.beginPath(); c.moveTo(0, y); c.lineTo(2500, y); c.stroke(); } return b; });
const HEMD = dress(['#5f86b4', '#ffe2b4', '#26406c'], 'brown');
const MU = { // Umriss des Mantels: getragen und hingehalten, gleiche Punktzahl
  an: [[-62, -345], [-122, -305], [-168, -140], [-160, 10], [-138, 46], [-118, 20], [-158, 164], [-80, 174], [0, 174], [80, 174], [158, 164], [118, 20], [138, 46], [160, 10], [168, -140], [122, -305], [62, -345], [0, -326]],
  hin: [[-120, -318], [-282, -292], [-338, -190], [-386, 10], [-352, 60], [-318, 20], [-332, 292], [-160, 316], [0, 322], [160, 316], [332, 292], [318, 20], [352, 60], [386, 10], [338, -190], [282, -292], [120, -318], [0, -282]],
};
/** blick 0..1 = sie sieht zu dir · aus 0..1 = sie zieht den Mantel aus und hält ihn hin · zettel 0..1 · ruhe 0..1 = das Futter wird flache Tinte */
export function hahnUndMantel(ctx, t, cam, { blick = 0, aus = 0, zettel = 0, ruhe = 0 }) {
  layer(ctx, cam, 0.7, (c) => c.drawImage(kachelwand(), -300, -200));
  if (cam.z < 2.6) layer(ctx, cam, 1, (c) => {
    form(c, kasten(-500, 962, W + 1000, 600), '#141a54', sh(1190, 950, 1190, 1080, '#6a74b8', 0.6));
    form(c, oval(MANTEL.x, 984, 190, 22), 'rgba(8,10,44,.5)');
    const h = 900;
    const kleid = aus > 0.13; // von da an hängt der Mantel davor, genau in seinem alten Umriss
    personF(c, MANTEL.x, 990, h, { t, look: kleid ? HEMD : SKEPSIS.look, short: kleid ? 1 : 0, hair: SKEPSIS.hair, arms: kleid ? 'none' : 'down', turn: -0.75 * (1 - blick), nod: 0.35 * (1 - blick), l: 0.8, r: 0.5 });
    // der Hahn ganz vorn: zu, daran ein Tropfen, der nicht fällt
    hahn(c, 520, 650, 560, { ansicht: 'seite', auf: 0, tropfen: 0.92 + 0.05 * Math.sin(t * 2.2), rohr: 1200, licht: 1, hell: 0.95 });
  });
  if (aus > 0.01) layer(ctx, cam, 1, (c) => {
    const u = s2(aus);
    const { x } = MANTEL;
    const y = mix(560, MANTEL.y, u);
    const g = mix(1.0, 1, u);
    const um = MU.an.map((p, i) => [x + g * mix(p[0], MU.hin[i][0], u) + 5 * u * Math.sin(t * 1.4 + i), y + g * mix(p[1], MU.hin[i][1], u) - 60 * Math.sin(Math.PI * u) - ([0, 1, 15, 16, 17].includes(i) ? 14 * Math.sin(Math.PI * u) ** 2 : 0) + (i > 5 && i < 11 ? 6 * u * Math.sin(t * 1.1 + i * 0.7) : 0)]);
    const [m, licht, tief] = SKEPSIS.look.coat;
    c.save(); c.globalAlpha *= s2(lin(0.01, 0.12, aus)); // liegt erst deckungsgleich auf dem getragenen Mantel
    if (cam.z < 2.6) for (const s of [-1, 1]) { // Unterarme von den Schultern zu den Mantelschultern
      const v = s2(lin(0.3, 0.75, u));
      if (v <= 0) continue;
      form(c, limb([[x + s * 90, 340], [x + s * mix(120, 250, v), 420], [x + s * mix(110, 262, v), y - mix(140, 270, v)]], [40, 36, 28]), HEMD.coat[0], sh(x - 260, 0, x + 60, 0, HEMD.coat[1], 0.7));
    }
    form(c, (q) => blob(q, um, { k: 0.8 }), m, sh(x - mix(176, 396, u), 0, x - mix(112, 290, u), 0, licht, 0.55), sh(x + mix(176, 396, u), 0, x + mix(128, 330, u), 0, licht, 0.3 * (1 - u)), sh(x + 390, y + 320, x + 160, y, tief, 0.8));
    const noch = 1 - s2(lin(0.06, 0.32, u)); // Kragen, Reißverschluss, Taschen und Hände in den Ärmeln gehören noch zum getragenen Mantel
    if (noch > 0) {
      c.save(); c.globalAlpha *= noch;
      strich(c, [[x, y - 326], [x, y + 170]], rgba(tief, 0.9), 5);
      for (const s of [-1, 1]) {
        form(c, (q) => blob(q, [[x + s * 14, y - 268], [x + s * 26, y - 338], [x + s * 58, y - 374], [x + s * 80, y - 330], [x + s * 74, y - 276], [x + s * 40, y - 262]]), m, sh(x + s * 80 - 20, y - 380, x + s * 40 + 20, y - 300, licht, s < 0 ? 0.7 : 0.35), sh(x + s * 10, y - 250, x + s * 60, y - 330, tief, 0.5));
        strich(c, [[x + s * 34, y + 34], [x + s * 92, y + 26]], rgba(tief, 0.8), 5);
        form(c, oval(x + s * 132, y + 50, 22, 26), HEMD.skin[0], sh(x + s * 132 - 24, y + 30, x + s * 132 + 10, y + 60, HEMD.skin[1], 0.7));
      }
      c.restore();
    }
    c.restore();
    if (u > 0.25) { // das Futter: Tinte, mit weichem Rand
      const f = s2(lin(0.25, 0.9, u)), tiefe = (b) => (b > 0 ? b * mix(96, 322, u) / 322 : b); // das Futter endet immer über dem Saum
      const innen = [[-196, -262], [-262, -150], [-280, 60], [-272, 262], [0, 288], [272, 262], [280, 60], [262, -150], [196, -262], [0, -236]].map(([a, b]) => [x + a * f * (1 + 0.45 * ruhe), y + tiefe(b) * (1 + 0.3 * ruhe)]); // zuletzt füllt das Futter das Bild
      form(c, (q) => blob(q, innen, { k: 0.7 }), P.ink, ...(ruhe < 1 ? [sh(x - 300, y - 260, x - 90, y + 40, '#3a2f74', 0.55 * (1 - ruhe))] : []));
      if (ruhe < 1) for (const s of [-1, 1]) strich(c, spline([[x + s * 190 * f, y - 250], [x + s * 214 * f, y], [x + s * 200 * f, y + tiefe(262)]], 20), rgba('#4a3f88', 0.6 * (1 - ruhe)), 5);
    }
    const g2 = s2(lin(0.42, 0.72, u)); // die Hände greifen über die Schultern des Mantels nach vorn
    if (cam.z < 2.6 && g2 > 0) for (const s of [-1, 1]) legHand2(c, g2, `mantel ${s}`, x + s * mix(200, 262, g2), y - mix(255, 288, g2), 128, { look: HEMD, pose: POSE.grip, side: s < 0 ? 'left' : 'right', yaw: 180, sleeve: false, kurz: 0.6, l: 0.8, r: 0.6 }, s * -0.5);
    if (zettel > 0) {
      const [zx, zy, zw, zh] = MANTEL.zettel;
      c.save(); c.globalAlpha *= Math.min(1, zettel * 2); c.translate(zx, zy + 14 * (1 - zettel)); c.drawImage(verdikt(), -zw / 2, -zh / 2, zw, zh); c.restore();
    }
  });
}
/** Der leere Zettel, 320 × 210 */
export const verdikt = () => art('F6 verdikt', 320, 210, (c) => {
  form(c, kasten(0, 0, 320, 210), '#fff2d8', sh(0, 0, 240, 160, '#ffffff', 0.6), sh(320, 210, 200, 110, '#dcc0a4', 0.5));
  type(c, 'MY VERDICT', 160, 70, { size: 46, align: 'center', color: '#2a2766' });
  strich(c, [[40, 152], [280, 152]], '#8a80b0', 4);
}, 2.4);
