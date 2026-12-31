// Dinge und Verwandlungen der Station 1 (scenes/s1.mjs). Was alle Stationen brauchen, liegt in f131_teile.mjs, kleine Helfer in hook_teile.mjs.
//
// Inhalt: hinein stuecke ebene schein · keystone · autoSeite autoOben drohne wagen · kasten hochhaus · zirkel leinen knaeuel · kachel · mast10 · buchstabe · kristall · regler
import {
  art, blob, canvas, circlePts, clamp, form, freeze, H, halo, layer, limb, lin, memo, mix, mixHex, orb, P, personF, flatLook, prng, q4, resample, rgba, s2, scaled, sh, spline, type, W,
} from '../../../../bausatz/index.mjs';
import { kamera, strich } from './f131_teile.mjs';
import { blass, RAD, rect, sicht } from './hook_teile.mjs';

export const PETROL = { tief: '#04111f', nacht: '#08202f', grund: '#0e3a4b', mittel: '#1d6476', hell: '#5fb3c2', licht: '#bfeef2' };
export const STAHL = { tief: '#1a2836', grund: '#4a6274', hell: '#9db7c4', licht: '#dfeaed' };

/** Ebene mit Parallaxe, einmal gemalt: draw(q) in Bildpunkten 0…1920, rundum `rand` px Überstand */
export const ebene = (ctx, cam, depth, key, draw, rand = 90) => layer(ctx, cam, depth, (c) => c.drawImage(art(`s1 ${key}`, W + 2 * rand, H + 2 * rand, (q) => { q.translate(rand, rand); draw(q); }), -rand, -rand));
/** Lichtfleck im Korn auf einer Fläche */
export const schein = (ctx, points, von, bis, farbe, a = 0.6) => { ctx.save(); ctx.globalCompositeOperation = 'screen'; form(ctx, points, null, sh(...von, ...bis, farbe, a, 1.3)); ctx.restore(); };

const mitte = (points) => { const [xs, ys] = [0, 1].map((k) => points.map((p) => p[k])); return [(Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...ys) + Math.max(...ys)) / 2, Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys)]; };
/**
 * Durch ein Ding hindurch: die Fläche `von` in Bild A (Punkte) ist dieselbe Stelle wie [x, y, breite] in Bild B. Die Kamera fährt hinein, das Ding öffnet sich zum ganzen Bild.
 * rand = Farbe der Kante · rein = Anteil, in dem B in der Fläche erscheint · auf = [wann sie zu wachsen beginnt, wann sie das Bild füllt] · form(c, k, u) malt etwas über die Kante
 */
export function hinein(ctx, u, before, after, { von, nach, rand = null, rein = 0.16, auf = [0.08, 0.8], dreh = 0, ueber = null }) {
  if (u <= 0) { before(ctx); return; }
  if (u >= 1) { after(ctx); return; }
  const [ax, ay, aw, ah] = mitte(von);
  const [bx, by, bw] = nach;
  const e = s2(u);
  const c = [mix(ax, bx, e), mix(ay, by, e)];
  const kB = Math.exp(mix(Math.log(aw / bw), 0, e));
  const kA = Math.max(1, kB * (bw / aw));
  const weit = Math.max(...[[0, 0], [W, 0], [W, H], [0, H]].map(([x, y]) => Math.max(Math.abs(x - c[0]) / (aw * 0.36), Math.abs(y - c[1]) / (ah * 0.36))));
  const g = Math.exp(mix(Math.log(kA), Math.log(Math.max(weit, kA)), s2(lin(...auf, u)) ** 1.5));
  const turn = dreh * e;
  const loch = von.map(([x, y]) => { const [dx, dy] = [(x - ax) * g, (y - ay) * g]; return [c[0] + dx * Math.cos(turn) - dy * Math.sin(turn), c[1] + dx * Math.sin(turn) + dy * Math.cos(turn)]; });
  const voll = u > auf[1];
  // B muss das ganze Loch füllen, so weit man es sieht
  const [lx, ly] = [0, 1].map((i) => loch.map((q) => q[i]));
  const deckt = Math.max(kB, (c[0] - Math.max(0, Math.min(...lx))) / bx, (Math.min(W, Math.max(...lx)) - c[0]) / (W - bx), (c[1] - Math.max(0, Math.min(...ly))) / by, (Math.min(H, Math.max(...ly)) - c[1]) / (H - by));
  if (!voll) sicht(ctx, [ax, ay], c, kA, before, turn);
  ctx.save();
  if (!voll) { ctx.beginPath(); loch.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.clip(); }
  ctx.globalAlpha *= s2(lin(0, rein, u));
  sicht(ctx, [bx, by], c, deckt, after);
  ctx.restore();
  if (rand && !voll) blass(ctx, s2(lin(0, 0.1, u)) * (1 - s2(lin(auf[1] - 0.25, auf[1], u))), (q) => strich(q, [...loch, loch[0]], rand, 5 + 5 * u));
  ueber?.(ctx, { c, k: g, u });
}
/** Punkte von `nach` so drehen (und notfalls umkehren), dass sie Punkt für Punkt zu `von` passen: sonst verdreht sich der Umriss beim morph */
export function passend(von, nach) {
  const [a, b] = [mitte(von), mitte(nach)]; const n = von.length;
  const nah = (ring, d) => von.reduce((sum, [x, y], i) => { const [px, py] = ring[(i + d) % n]; return sum + Math.hypot((x - a[0]) / a[2] - (px - b[0]) / b[2], (y - a[1]) / a[3] - (py - b[1]) / b[3]); }, 0);
  let best = null;
  for (const ring of [nach, nach.toReversed()]) for (let d = 0; d < n; d++) { const w = nah(ring, d); if (!best || w < best.w) best = { w, ring, d }; }
  return best.ring.map((_, i) => best.ring[(i + best.d) % n]);
}
/** Ein Bild als eigene Leinwand, damit man es in Stücke schneiden kann (key je Verwandlung eine) */
export function stuecke(key, draw) {
  const [picture, c] = memo(`s1 seite ${key}`, () => canvas(W, H));
  c.reset();
  draw(c);
  return picture;
}
/** Von ganz unten gesehen: draw(c) malt flach in [0, w] × [0, h], die Oberkante ist nur noch `eng` mal so breit. mitteX = Fluchtlinie */
export const keystone = (key, w, h, eng, mitteX, draw) => memo(`s1 keystone ${key}`, () => {
  const [flach, f] = canvas(w, h);
  draw(f);
  const [picture, c] = canvas(w, h);
  for (let y = 0; y < h; y += 2) { const k = mix(eng, 1, y / h); c.drawImage(flach, 0, y, w, 2, mitteX - mitteX * k, y, w * k, 2.5); }
  return freeze(picture);
});

// ══ Autos ═════════════════════════════════════════════════════════════════════════════════════════
export const LACK = {
  stahl: ['#5c7688', '#c4d9e0', '#22313f'], petrol: ['#1c5a69', '#79c4cd', '#0a2a36'], nacht: ['#22385c', '#7f9fcf', '#0d1830'], sand: ['#8d8a86', '#dcd6c8', '#3d3f47'], pflaume: ['#4d3f63', '#a493bd', '#211a33'],
};
/**
 * Auto von der Seite: x, y = Mitte zwischen den Rädern auf dem Boden, l = Länge in px, schaut nach rechts (nach: −1 nach links). wank = Kippen in Radiant (es wackelt auf den Federn, die Räder bleiben stehen).
 * lack = [Grund, hell, dunkel] · oben = Licht von oben 0..1 · l_, r_ = Licht links und rechts · lampen 0..1
 */
export function autoSeite(ctx, x, y, l, { nach = 1, lack = LACK.stahl, wank = 0, oben = 0.8, links = 0, rechts = 0, licht = '#cfeaf0', lampen = 0, glas = ['#0d2030', '#5b8494'], flat = null } = {}) {
  scaled(ctx, x, y, l / 1000, (c) => {
    const [base, lit, dark] = flat ? [flat, flat, flat] : lack;
    const steps = (...list) => (flat ? [] : list);
    if (!flat) form(c, (q) => q.ellipse(0, -4, 500, 22, 0, 0, 7), 'rgba(2,8,16,.6)');
    c.save();
    c.translate(0, -90); c.rotate(wank); c.translate(0, 90);
    const body = [[-492, -96, 1], [-502, -190], [-486, -244], [-356, -258, 1], [-236, -352], [-70, -384], [70, -376], [222, -268, 1], [400, -240], [482, -206], [502, -140], [494, -92, 1], [390, -70, 1], [-390, -70, 1]];
    form(c, (q) => blob(q, body, { k: 0.6 }), base, ...steps(sh(0, -390, 0, -190, lit, 0.9 * oben), sh(0, -50, 0, -190, dark, 0.95), sh(-520, 0, -300, 0, licht, links), sh(520, 0, 330, 0, licht, rechts)));
    if (!flat) {
      const scheibe = (points) => form(c, (q) => blob(q, points, { k: 0.35 }), glas[0], sh(0, -372, 40, -268, glas[1], 0.8), sh(-520, 0, -200, 0, licht, 0.5 * links));
      scheibe([[-306, -262, 1], [-216, -334], [-80, -358], [-52, -358, 1], [-52, -262, 1]]);
      scheibe([[-30, -358, 1], [62, -350], [180, -266, 1], [-30, -262, 1]]);
      strich(c, [[-478, -180], [-200, -190], [200, -186], [484, -168]], rgba(dark, 0.85), 6);
      strich(c, [[-478, -186], [-200, -196], [200, -192], [470, -176]], rgba(lit, 0.5), 3);
      for (const px of [-316, -40, 176]) strich(c, [[px, -256], [px - 6, -100]], rgba(dark, 0.8), 4);
      for (const px of [-86, 132]) form(c, (q) => q.roundRect(px, -222, 40, 10, 5), dark, sh(px, -224, px, -212, lit, 0.7));
      form(c, [[446, -218], [494, -184], [484, -164], [440, -186]], mixHex('#9fb6bf', '#fff6d8', lampen));
      form(c, [[-500, -214], [-462, -226], [-462, -180], [-503, -172]], mixHex('#7d4a3e', '#ffb070', lampen));
      if (lampen > 0) halo(c, 480, -190, 260, '#ffe7b0', 0.8 * lampen);
    }
    c.restore();
    for (const px of [-312, 312]) {
      form(c, (q) => q.arc(px, -82, 98, 0, 7), flat ?? '#071019');
      form(c, (q) => q.arc(px, -78, 78, 0, 7), flat ?? '#0b141f', ...steps(sh(px, -160, px, -60, '#34495a', 0.7)));
      if (flat) continue;
      form(c, (q) => q.arc(px, -78, 46, 0, 7), '#6d8794', sh(px - 30, -130, px + 20, -50, '#d5e6ea', 0.8), sh(px + 40, -30, px, -80, '#263845', 0.8));
      for (let i = 0; i < 5; i++) { const w = (i * 72 - 90) * RAD; strich(c, [[px + 10 * Math.cos(w), -78 + 10 * Math.sin(w)], [px + 38 * Math.cos(w), -78 + 38 * Math.sin(w)]], '#2a3c4a', 9); }
    }
  }, 0, nach < 0);
}
/** Auto genau von oben: Mitte, Länge, winkel in Grad (0 = fährt nach rechts). licht [dx, dy] = wo das Licht herkommt. polizei: Balken auf dem Dach, blau 0..1 je Seite [a, b] */
export function autoOben(ctx, x, y, l, winkel, { lack = LACK.stahl, licht = [-0.6, -0.8], polizei = null, lampen = 0, dach = null } = {}) {
  const a = winkel * RAD;
  const [lx, ly] = [licht[0] * Math.cos(a) + licht[1] * Math.sin(a), -licht[0] * Math.sin(a) + licht[1] * Math.cos(a)];
  const [base, lit, dark] = polizei ? ['#1d2c44', '#8aa8cf', '#0a1322'] : lack;
  scaled(ctx, x, y, l / 1000, (c) => {
    const lang = 0.24;
    form(c, (q) => { q.save(); q.translate(-lx * 1000 * lang * 0.42, -ly * 1000 * lang * 0.42); q.roundRect(-500, -215, 1000, 430, 110); q.restore(); }, 'rgba(3,10,20,.5)');
    if (lampen > 0) for (const side of [-1, 1]) schein(c, [[480, side * 150 - 40], [480, side * 150 + 40], [1500, side * 150 + 250], [1500, side * 150 - 250]], [480, 0], [1500, 0], '#eaf6ff', 0.5 * lampen);
    form(c, (q) => q.roundRect(-500, -215, 1000, 430, [90, 130, 130, 90]), base, sh(lx * 470, ly * 240, -lx * 60, -ly * 40, lit, 0.9), sh(-lx * 520, -ly * 260, 0, 0, dark, 0.85));
    form(c, [[205, -168], [300, -186], [300, 186], [205, 168]].map(([px, py]) => [px - 20, py]), '#0b1a27', sh(lx * 400, ly * 260, 200, 0, '#7fa3b1', 0.7)); // Windschutz
    form(c, [[-330, -170], [-250, -160], [-250, 160], [-330, 170]], '#0b1a27', sh(lx * 400, ly * 260, -300, 0, '#7fa3b1', 0.6));
    for (const s of [-1, 1]) form(c, [[-236, s * 188], [180, s * 188], [150, s * 170], [-216, s * 170]], '#0b1a27');
    form(c, (q) => q.roundRect(-240, -160, 420, 320, 44), base, sh(lx * 240, ly * 190, -lx * 40, -ly * 40, lit, 0.95), sh(-lx * 260, -ly * 200, 0, 0, dark, 0.6)); // Dach
    strich(c, [[330, -150], [470, -120]], rgba(dark, 0.7), 5); strich(c, [[330, 150], [470, 120]], rgba(dark, 0.7), 5);
    for (const s of [-1, 1]) { form(c, (q) => q.roundRect(470, s * 150 - 40, 26, 80, 12), mixHex('#8fa6ae', '#ffffff', lampen)); form(c, (q) => q.roundRect(-500, s * 150 - 40, 18, 80, 8), '#a4604c'); form(c, (q) => q.roundRect(160, s * 226 - 18, 46, 36, 12), dark); }
    dach?.(c);
    if (polizei) {
      form(c, (q) => q.roundRect(-74, -150, 62, 300, 24), '#0a1220');
      polizei.forEach((on, i) => { const cy = i ? 78 : -78; form(c, (q) => q.roundRect(-66, cy - 62, 46, 124, 18), mixHex('#24406e', '#a9d2ff', Math.round(on * 8) / 8)); halo(c, -43, cy, 560, '#5aa4ff', 0.8 * on); });
    }
  }, a);
}
/** Drohne, schräg von vorn unten gesehen: size = Spannweite. kipp in Radiant, auge 0..1, dreht sich t. Klein gemalt ist sie ein Vogel, darum silhouette = eine Farbe */
export function drohne(ctx, x, y, size, { t = 0, kipp = 0, auge = 1, silhouette = null, lack = ['#2c5568', '#bfeef2', '#0a1c29'], falten = 0, seed = 0 } = {}) {
  scaled(ctx, x, y, size / 1000, (c) => {
    const [base, lit, dark] = silhouette ? [silhouette, silhouette, silhouette] : lack;
    const steps = (...list) => (silhouette ? [] : list);
    for (const [px, py, k] of [[-330, -96, 0.8], [330, -96, 0.8], [-420, 40, 1], [420, 40, 1]]) {
      const [ex, ey] = [px * (1 - falten), py * (1 - falten)];
      form(c, limb([[ex * 0.15, ey * 0.2], [ex, ey]], [46, 26], 12), dark, ...steps(sh(0, ey - 40, 0, ey + 14, base, 0.9)));
      form(c, (q) => q.roundRect(ex - 26, ey - 62, 52, 70, 14), base, ...steps(sh(ex - 30, 0, ex + 20, 0, lit, 0.6)));
      const blatt = 190 * k * (1 - falten);
      if (blatt < 8) continue;
      const w = Math.abs(Math.cos(t * 21 + px + seed));
      c.save();
      c.globalAlpha *= silhouette ? 0.55 : 0.4;
      form(c, (q) => q.ellipse(ex, ey - 66, blatt, 26 * k, 0, 0, 7), silhouette ?? '#9fdbe4');
      c.restore();
      form(c, (q) => q.ellipse(ex, ey - 66, Math.max(20, blatt * w), 9, 0, 0, 7), silhouette ?? lit);
    }
    form(c, (q) => blob(q, [[-170, -40], [-90, -92], [90, -92], [170, -40], [120, 46], [-120, 46]]), base, ...steps(sh(-60, -110, 10, 20, lit, 0.85), sh(0, 60, 0, -30, dark, 0.9)));
    form(c, (q) => q.arc(0, 62, 74, 0, 7), dark, ...steps(sh(-70, 0, 20, 90, base, 0.9)));
    if (!silhouette) {
      form(c, (q) => q.arc(0, 66, 50, 0, 7), mixHex('#0c2c3c', '#4fd4ef', auge), orb(-10, 56, 54, mixHex('#2a5c70', '#ecfcff', auge), 0.95));
      form(c, (q) => q.arc(0, 66, 17, 0, 7), '#04202e');
      halo(c, 0, 66, 260, P.c1, 0.75 * auge);
    }
  }, kipp);
}

// ══ Kreuzung schräg von oben ═══════════════════════════════════════════════════════════════════════
/** Kasten auf dem Boden der Bühne S: x0..x1, z0..z1 (z0 = nah), Höhe y1. farben = [oben, vorn, Seite], schritte je Fläche */
export function kasten(ctx, S, [x0, x1], [z0, z1], [y0, y1], [oben, vorn, seite], light = {}) {
  const p = (x, y, z) => S.pt(x, y, z);
  const links = S.X(x0, z0) > S.X(x0, z1);
  const side = links ? x0 : x1;
  if ((links && S.x < x0) || (!links && S.x > x1)) form(ctx, [p(side, y0, z0), p(side, y1, z0), p(side, y1, z1), p(side, y0, z1)], seite, ...(light.seite ?? []));
  form(ctx, [p(x0, y1, z0), p(x1, y1, z0), p(x1, y1, z1), p(x0, y1, z1)], oben, ...(light.oben ?? []));
  form(ctx, [p(x0, y0, z0), p(x1, y0, z0), p(x1, y1, z0), p(x0, y1, z0)], vorn, ...(light.vorn ?? []));
}
/** Auto auf der Bühne S, fährt weg (weg: true) oder auf uns zu. Gibt [x, y, k] des Nummernschilds zurück */
export function wagen(ctx, S, X, Z, { lack = LACK.stahl, weg = true, schild = 0 } = {}) {
  const [b, l, d] = lack;
  const p = (x, y, z) => S.pt(X + x, y, Z + z);
  const k = S.k(Z);
  const [w, long] = [0.92, 4.3];
  form(ctx, [p(-w - 0.1, 0, -0.1), p(w + 0.8, 0, -0.1), p(w + 0.8, 0, long), p(-w, 0, long)], 'rgba(2,8,16,.55)');
  const [y0, y1, y2] = [0.22, 0.86, 1.42];
  const sideX = S.x < X ? -w : w;
  form(ctx, [p(sideX, y0, 0), p(sideX, y1, 0.05), p(sideX, y1, long), p(sideX, y0, long)], d);
  form(ctx, [p(-w, y1, 0.05), p(w, y1, 0.05), p(w, y1, long), p(-w, y1, long)], b, sh(...p(-w, y1, 2), ...p(w, y1, 2), l, 0.7));
  const cab = weg ? [0.7, 1.15, 2.6, 3.2] : [1.15, 1.75, 3.2, 3.7]; // Scheibe hinten, Dach, Scheibe vorn
  form(ctx, [p(sideX * 0.94, y1, cab[0]), p(sideX * 0.8, y2, cab[1]), p(sideX * 0.8, y2, cab[2]), p(sideX * 0.94, y1, cab[3])], '#0a1824');
  form(ctx, [p(-w * 0.94, y1, cab[0]), p(w * 0.94, y1, cab[0]), p(w * 0.8, y2, cab[1]), p(-w * 0.8, y2, cab[1])], '#0c1f2d', sh(...p(-w, y2, cab[1]), ...p(w * 0.3, y1, cab[0]), '#6f9cab', 0.8));
  form(ctx, [p(-w * 0.8, y2, cab[1]), p(w * 0.8, y2, cab[1]), p(w * 0.8, y2, cab[2]), p(-w * 0.8, y2, cab[2])], b, sh(...p(-w, y2, 2), ...p(w * 0.7, y2, 2), l, 0.95));
  form(ctx, [p(-w, y0, 0), p(w, y0, 0), p(w, y1, 0.05), p(-w, y1, 0.05)], mixHex(b, d, 0.35), sh(...p(0, y0 - 0.1, 0), ...p(0, y1, 0), d, 0.9));
  for (const s of [-1, 1]) {
    form(ctx, [p(s * 0.88, 0.58, 0), p(s * 0.55, 0.58, 0), p(s * 0.55, 0.76, 0), p(s * 0.88, 0.76, 0)], weg ? '#ff9a5e' : '#fff4d2');
    halo(ctx, ...p(s * 0.72, 0.67, 0), (weg ? 0.9 : 1.7) * k, weg ? '#ff8a4e' : '#ffeec0', weg ? 0.6 : 0.8);
    form(ctx, [p(s * 0.86, 0, 0.02), p(s * 0.6, 0, 0.02), p(s * 0.6, y0 + 0.02, 0.02), p(s * 0.86, y0 + 0.02, 0.02)], '#050b12');
  }
  if (!weg) for (const s of [-1, 1]) schein(ctx, [p(s * 0.7 - 0.25, 0, -0.1), p(s * 0.7 + 0.25, 0, -0.1), p(s * 0.7 + 1.4, 0, -6), p(s * 0.7 - 1.4, 0, -6)], p(0, 0, 0), p(0, 0, -6), '#ffe9b8', 0.4);
  const on = Math.round(schild * 8) / 8;
  form(ctx, [p(-0.3, 0.34, -0.01), p(0.3, 0.34, -0.01), p(0.3, 0.54, -0.01), p(-0.3, 0.54, -0.01)], mixHex('#8ea2a8', '#f2ffff', on));
  const [px, py] = p(0, 0.44, 0);
  if (schild > 0) halo(ctx, px, py, 2.1 * k * (0.6 + 0.4 * schild), P.c1, schild);
  return [px, py, k];
}
/** Fensterfassade als Bild: spalten × zeilen, an(i) → 0..1 */
export const fassade = (ctx, quad, cols, rows, an, farbe = '#12384a', hell = '#ffcf8a') => {
  const at = (u, v) => [0, 1].map((k) => mix(mix(quad[0][k], quad[1][k], u), mix(quad[3][k], quad[2][k], u), v));
  for (let r = 0; r < rows; r++) for (let q = 0; q < cols; q++) {
    const [u0, u1, v0, v1] = [(q + 0.2) / cols, (q + 0.8) / cols, (r + 0.22) / rows, (r + 0.76) / rows];
    form(ctx, [at(u0, v0), at(u1, v0), at(u1, v1), at(u0, v1)], mixHex(farbe, hell, an(r * cols + q)));
  }
};

// ══ Zirkel auf Leinen ══════════════════════════════════════════════════════════════════════════════
const MESSING = ['#7f9aa6', '#eef9fa', '#22394a'];
/** Der Zirkel: nadel und stift = [x, y] auf dem Blatt, hoch = Höhe des Gelenks über der Nadel, neig = wie weit das Gelenk zum Stift hin steht (0..1). Schatten fällt nach rechts */
export function zirkel(ctx, nadel, stift, hoch, { gross = 1, schatten = 1, hebt = 0 } = {}) {
  const top = [mix(nadel[0], stift[0], 0.42), Math.min(nadel[1], stift[1]) - hoch];
  const bein = (von, bis, w0, w1, c = ctx, flat = null) => {
    const l = Math.hypot(bis[0] - von[0], bis[1] - von[1]); const [nx, ny] = [-(bis[1] - von[1]) / l, (bis[0] - von[0]) / l];
    const pts = [[von[0] + nx * w0, von[1] + ny * w0], [von[0] - nx * w0, von[1] - ny * w0], [bis[0] - nx * w1, bis[1] - ny * w1], [bis[0] + nx * w1, bis[1] + ny * w1]];
    form(c, pts, flat ?? MESSING[0], ...(flat ? [] : [sh(von[0] - 60, von[1], von[0] + 14, von[1] + 10, MESSING[1], 0.9), sh(...pts[0], mix(pts[0][0], pts[1][0], 0.9), mix(pts[0][1], pts[1][1], 0.9), MESSING[2], 0.75)]));
  };
  if (schatten > 0) { // er liegt schräg auf dem Leinen, je höher der Zirkel, desto weiter weg
    const kopf = [mix(nadel[0], stift[0], 0.42) + 0.62 * hoch, mix(nadel[1], stift[1], 0.5) + 0.2 * hoch];
    blass(ctx, 0.36 * schatten, (c) => { for (const p of [nadel, stift]) bein(kopf, [p[0] + hebt * 0.6, p[1] + hebt * 0.9], 17 * gross, 4, c, '#274252'); });
  }
  for (const [i, p] of [stift, nadel].entries()) {
    const knie = [mix(top[0], p[0], 0.62), mix(top[1], p[1], 0.62)];
    bein(top, knie, 17 * gross, 13 * gross);
    if (i === 0) { bein(knie, [mix(top[0], p[0], 0.93), mix(top[1], p[1], 0.93)], 15 * gross, 13 * gross, ctx); form(ctx, [[mix(top[0], p[0], 0.93) - 11 * gross, mix(top[1], p[1], 0.93)], [mix(top[0], p[0], 0.93) + 11 * gross, mix(top[1], p[1], 0.93)], p], '#1b6f86'); } else bein(knie, p, 9 * gross, 2);
    form(ctx, (c) => c.arc(...knie, 21 * gross, 0, 7), MESSING[0], sh(knie[0] - 20, knie[1] - 20, knie[0] + 8, knie[1] + 8, MESSING[1], 0.9), sh(knie[0] + 22, knie[1] + 22, knie[0], knie[1], MESSING[2], 0.8));
  }
  form(ctx, (c) => c.roundRect(top[0] - 13 * gross, top[1] - 116 * gross, 26 * gross, 100 * gross, 10), MESSING[0], sh(top[0] - 14 * gross, 0, top[0] + 8 * gross, 0, MESSING[1], 0.9), sh(top[0] + 14 * gross, 0, top[0], 0, MESSING[2], 0.8));
  form(ctx, (c) => c.arc(...top, 44 * gross, 0, 7), MESSING[0], sh(top[0] - 40 * gross, top[1] - 40 * gross, top[0] + 12, top[1] + 12, MESSING[1], 0.9), sh(top[0] + 44 * gross, top[1] + 44 * gross, top[0], top[1], MESSING[2], 0.85));
  form(ctx, (c) => c.arc(...top, 15 * gross, 0, 7), MESSING[2]);
  return top;
}
/** Kamera auf einem Stiel, wächst wie ein Pilz: u 0..1 */
export function pilz(ctx, x, y, h, u, { yaw = -50, t = 0, schatten = [0.6, 0.18] } = {}) {
  if (u <= 0.01) return;
  const top = y - h * u;
  strich(ctx, [[x, y], [x + schatten[0] * h * u, y + schatten[1] * h * u]], 'rgba(39,66,82,.45)', 0.09 * h);
  form(ctx, [[x - 0.05 * h, y], [x + 0.05 * h, y], [x + 0.035 * h, top], [x - 0.035 * h, top]], '#2f62c4', sh(x - 0.05 * h, 0, x + 0.03 * h, 0, '#8db9ff', 0.8), sh(x + 0.06 * h, 0, x, 0, '#142c74', 0.8));
  form(ctx, (c) => c.ellipse(x, y, 0.13 * h, 0.05 * h, 0, 0, 7), '#142c74', sh(x - 0.12 * h, y, x + 0.03 * h, y, '#5a92ee', 0.7));
  kamera(ctx, x, top - 0.1 * h * u, 0.95 * h * u, { yaw, pitch: 14, von: -8, auge: s2(lin(0.6, 1, u)), t });
}

// ══ Garn ═══════════════════════════════════════════════════════════════════════════════════════════
/** Ein Faden aus Cyan-Licht: w breit, hell in der Mitte */
export function faden(ctx, points, w, { a = 1, farbe = ['#0f7f9f', '#8fe6ff'] } = {}) {
  ctx.save(); ctx.globalAlpha *= a;
  strich(ctx, points, farbe[0], w); strich(ctx, points, farbe[1], w * 0.42);
  ctx.restore();
}
/** Das Bündel aus der Kreuzung: ein Knäuel, r = Radius, dreh = es rollt (Radiant) */
export function knaeuel(ctx, x, y, r, dreh = 0) {
  scaled(ctx, x, y, r / 300, (c) => {
    c.drawImage(art('s1 knaeuel licht', 640, 640, (q) => { q.translate(320, 320); form(q, (z) => z.arc(0, 0, 300, 0, 7), '#0b5d78', sh(-240, -200, 120, 120, '#2fb4d6', 0.9), sh(230, 270, -60, -20, '#052a3c', 0.95)); }), -320, -320);
    c.save();
    c.beginPath(); c.arc(0, 0, 300, 0, 7); c.clip();
    c.rotate(dreh);
    c.drawImage(art('s1 knaeuel faeden', 640, 640, (q) => {
      q.translate(320, 320);
      const random = prng(105);
      for (let i = 0; i < 64; i++) {
        const w = random() * 7; const off = (random() - 0.5) * 520; const bow = (random() - 0.5) * 240;
        const line = spline([[-320, off], [-120, off + bow], [120, off + bow * 0.8], [320, off - bow * 0.2]], 16).map(([px, py]) => [px * Math.cos(w) - py * Math.sin(w), px * Math.sin(w) + py * Math.cos(w)]);
        strich(q, line, ['#0a4a66', '#083a52', '#0f6f8d'][i % 3], 17); strich(q, line.map(([px, py]) => [px - 2, py - 3]), ['#37bde0', '#1f93b3', '#8fe6ff'][i % 3], 6);
      }
    }), -320, -320);
    c.restore();
    c.drawImage(art('s1 knaeuel schatten', 640, 640, (q) => { q.translate(320, 320); form(q, (z) => z.arc(0, 0, 300, 0, 7), null, sh(250, 280, -40, 0, '#031a28', 0.9), sh(-290, -220, -120, -90, '#c9f7ff', 0.6)); }), -320, -320);
  });
}

// ══ Kamerabilder ═══════════════════════════════════════════════════════════════════════════════════
const BILDTON = [['#0a2b38', '#1f6d80', '#9fe6ee'], ['#0c2436', '#285f83', '#a5d6f2'], ['#0a2f35', '#23746f', '#b0efdf']];
/** Ein Kamerabild, 400 × 225 Einheiten: art 0…9 leere Straßen, 10…19 fremde Leute. Wird einmal gemalt. */
export const kachel = (n, density = 1) => art(`s1 kachel ${n} ${density}`, 400, 225, (c) => {
  const [dark, mid, hell] = BILDTON[n % 3];
  const random = prng(700 + n * 13);
  const leute = n >= 10;
  const yh = 92 + 26 * random();
  const vx = 120 + 160 * random();
  c.beginPath(); c.roundRect(0, 0, 400, 225, 7); c.clip();
  form(c, rect(0, 0, 400, 225), dark, sh(vx, yh + 20, vx, -30, mid, 0.75));
  for (let i = 0; i < 7; i++) { const x = i * 62 - 20; const h = 40 + 60 * random(); form(c, rect(x, yh - h, 58, h + 4), mixHex(dark, '#02101a', 0.45), sh(x + 60, 0, x + 10, 0, mid, 0.4)); if (random() > 0.5) form(c, rect(x + 16, yh - h + 14, 9, 12), hell); }
  form(c, [[vx - 14, yh], [vx + 14, yh], [430, 230], [-60, 230]], mixHex(dark, mid, 0.5), sh(vx, 235, vx, yh, hell, 0.35));
  form(c, [[vx - 2, yh + 6], [vx + 2, yh + 6], [vx + 34, 230], [vx + 14, 230]], rgba(hell, 0.55));
  const lx = vx + (n % 2 ? 90 : -86);
  strich(c, [[lx, 176], [lx, 60], [lx + (n % 2 ? -22 : 22), 50]], '#04141d', 5);
  halo(c, lx + (n % 2 ? -24 : 24), 54, 90, hell, 0.9);
  halo(c, lx + (n % 2 ? -20 : 20), 178, 100, hell, 0.7, { flat: 0.3 });
  if (leute) {
    const f = flatLook('#031019');
    const fig = (x, y, h, o = {}) => personF(c, x, y, h, { look: f, ...o });
    const kind = n - 10;
    if (kind === 0) { // weint im Auto
      autoSeite(c, 206, 196, 330, { flat: '#04131c' });
      form(c, (q) => blob(q, [[118, 118, 1], [150, 84], [214, 76], [262, 82], [306, 120, 1]], { k: 0.5 }), hell, sh(120, 130, 220, 70, mid, 0.6));
      form(c, (q) => q.arc(226, 112, 13, 0, 7), '#031019'); form(c, limb([[196, 124], [206, 112], [222, 122]], [16, 14, 10], 12), '#031019'); form(c, (q) => q.arc(246, 122, 13, 0, 7), '#04131c');
    } else if (kind === 1) { fig(184, 214, 168, { hair: 'short', lean: 24, turn: 0.9 }); fig(222, 214, 156, { hair: 'bob', lean: -24, turn: -0.9 }); }
    else if (kind === 2) { // die Einkaufstasche ist gerissen, jemand bückt sich nach den Orangen
      fig(150, 212, 158, { hair: 'bun', lean: 30, nod: 0.6, arms: 'reach', raise: 0.25 });
      form(c, [[252, 172], [296, 168], [304, 212], [246, 212]], '#031019'); strich(c, [[258, 172], [266, 152], [284, 150], [290, 168]], '#031019', 4);
      for (const [x, y, q] of [[232, 208, 7], [322, 210, 8], [344, 202, 7], [214, 214, 6]]) form(c, (z) => z.arc(x, y, q, 0, 7), hell);
    }
    else if (kind === 3) { fig(140, 208, 150, { hair: 'bun', arms: 'reach', raise: 1 }); fig(248, 208, 156, { arms: 'reach', raise: 0.7, ph: 0.2, amp: 1 }); }
    else if (kind === 4) { fig(230, 214, 160, { hair: 'curl', arms: 'phone' }); }
    else if (kind === 5) { fig(170, 212, 160, {}); fig(214, 212, 94, { hair: 'bob' }); }
    else if (kind === 6) { fig(200, 214, 164, { hair: 'bob', arms: 'carry', load: (q, x, y, w, h) => form(q, rect(x - w / 2, y, w, h), '#0a2b38') }); }
    else if (kind === 7) { fig(120, 206, 130, { ph: 0.3, amp: 1 }); fig(270, 212, 160, { hair: 'bun', ph: 0.7, amp: 1 }); }
    else if (kind === 8) { fig(250, 210, 150, { sit: 1 }); form(c, rect(206, 170, 90, 10), '#031019'); }
    else { fig(196, 212, 160, { hair: 'curl', arms: 'pocket' }); form(c, (q) => blob(q, [[250, 206], [262, 184], [300, 180], [312, 168], [322, 184], [312, 196], [306, 212], [258, 212]]), '#031019'); }
  }
  form(c, rect(14, 206, 46, 5), rgba(hell, 0.8)); form(c, rect(66, 206, 20, 5), rgba(hell, 0.5));
  form(c, (q) => q.arc(380, 20, 5, 0, 7), hell);
}, density);

// ══ X und Y ════════════════════════════════════════════════════════════════════════════════════════
/** Die Striche von X und Y in Einheiten: Höhe 1000, 0/0 = Mitte. Beide teilen sich drei Striche, nur einer ist anders */
const STRICH = 92;
const balken = ([x0, y0], [x1, y1], w = STRICH) => { const l = Math.hypot(x1 - x0, y1 - y0); const [nx, ny] = [(-(y1 - y0) / l) * w, ((x1 - x0) / l) * w]; return [[x0 + nx, y0 + ny], [x0 - nx, y0 - ny], [x1 - nx, y1 - ny], [x1 + nx, y1 + ny]]; };
export const XY = {
  gemeinsam: [balken([-300, -500], [0, 0]), balken([300, -500], [-300, 500])],
  strich: balken([0, 0], [300, 500]),
};
/** Ein Buchstabe als Körper: h = Höhe in px, dick = Tiefe nach rechts unten in Einheiten. was: 'X' | 'Y'. anders 0..1 = der eine Strich leuchtet cyan */
export function buchstabe(ctx, was, x, y, h, { ton = ['#dfe9ea', '#ffffff', '#7d97a5'], tiefe = 90, seite = '#2c4555', anders = 0, ohneStrich = false, weich: a = 1 } = {}) {
  scaled(ctx, x, y, h / 1000, (c) => {
    const teile = [...XY.gemeinsam.map((p) => [p, false]), ...(was === 'X' && !ohneStrich ? [[XY.strich, true]] : [])];
    const tief = [tiefe, -tiefe * 0.28];
    if (tiefe > 2) for (const [p, besonders] of teile) for (let i = 0; i < 4; i++) {
      const [a0, b0] = [p[i], p[(i + 1) % 4]];
      form(c, [a0, b0, [b0[0] + tief[0], b0[1] + tief[1]], [a0[0] + tief[0], a0[1] + tief[1]]], besonders && anders ? mixHex(seite, '#0b5d78', anders) : seite, sh(0, 520, 0, -300, '#122532', 0.85));
    }
    c.save(); c.globalAlpha *= a;
    for (const [p, besonders] of teile) {
      const on = besonders ? anders : 0;
      form(c, p, mixHex(ton[0], '#5fdcf5', on), sh(-320, -520, 160, 80, mixHex(ton[1], '#ecfcff', on), 0.85), sh(300, 620, 40, 60, mixHex(ton[2], '#0f7f9f', on), 0.8));
    }
    c.restore();
    if (anders > 0 && was === 'X') halo(c, 150, 250, 520, P.c1, 0.75 * anders);
  });
}
