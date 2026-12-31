// Dinge der Station 4 „Drei Tafeln“ (scenes/s4.mjs): Schiefertafel, Kreide, Berg aus Papier, Stift, Schlüssel, Schloss im Schnitt, Festung, Fassade home., Kuvert, Vorhang.
// Farbwelt: Lampe über der Tafel, Tafelgrün und Kreide, ab 4.16 dunkler, ab 4.18 Nachtblau.
import {
  art, blob, canvas, circlePts, clamp, form, H, halo, lin, memo, mix, mixHex, orb, P, plate, prng, rgba, s2, scaled, sh, spline, type, W,
} from '../../../../bausatz/index.mjs';
import { freeze } from '../../../../bausatz/light.mjs';
import { script } from '../../../../bausatz/handwriting.mjs';
import { kreide, strich } from './f131_teile.mjs';
import { RAD, rect } from './hook_teile.mjs';

export const TAF = { tief: '#04100f', nacht: '#081c1b', dunkel: '#0f322d', grund: '#1d5044', hell: '#3f8069', licht: '#b9dcb4' };
export const HOLZ4 = { grund: '#8a5833', hell: '#f0c088', dunkel: '#4a2a1c', tief: '#1f1212' };
export const MESS = { grund: '#c98f35', hell: '#ffdf8a', licht: '#fff4c4', dunkel: '#7a4b1a', tief: '#3b2214' };
export const KREIDE = '#f2eedd';
/** Lichtabfall um einen Punkt */
export const fall = (x, y, cx, cy, r, flach = 1, hart = 1.6) => Math.exp(-((Math.hypot(x - cx, (y - cy) / flach) / r) ** hart));
export const flaeche = (ctx, key, x, y, w, h, wert, stops, options) => ctx.drawImage(memo(`s4 flaeche ${key}`, () => plate(w, h, (px, py) => wert(px + x, py + y), stops, { grain: 0.32, ...options })), x, y);
const TAFELSTOPS = [[0, TAF.tief], [0.25, TAF.nacht], [0.5, TAF.dunkel], [0.78, TAF.grund], [1, TAF.hell]];

// ══ Tafel ══
/** Schiefertafel mit Holzrahmen. x, y, w, h = Schreibfläche. licht [lx, ly, r] in Bildpunkten, stark 0..1, rahmen = Dicke, ablage: true = Leiste mit Kreide */
export function tafel(ctx, key, x, y, w, h, { licht = [960, -100, 900], stark = 0.85, rahmen = 26, ablage = true, wisch = 6, boden = 0.12 } = {}) {
  const [lx, ly, r] = licht;
  const f = rahmen;
  form(ctx, rect(x - f + 12, y - f + 18, w + 2 * f, h + 2 * f + 10), 'rgba(3,8,14,.5)');
  form(ctx, rect(x - f, y - f, w + 2 * f, h + 2 * f), HOLZ4.grund, sh(lx, y - f - 6, lx + (x + w / 2 - lx) * 0.4, y + h * 0.5, HOLZ4.hell, 0.85), sh(0, y + h + f, 0, y + h * 0.4, HOLZ4.dunkel, 0.9));
  flaeche(ctx, `tafel ${key}`, x, y, Math.round(w), Math.round(h), (px, py) => boden + stark * fall(px, py, lx, ly, r), TAFELSTOPS);
  form(ctx, rect(x, y, w, h), null, sh(0, y - 4, 0, y + 16, TAF.tief, 0.8), sh(x - 2, 0, x + 12, 0, TAF.tief, 0.7));
  const random = prng(key.length * 77 + 3);
  ctx.save();
  ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
  for (let i = 0; i < wisch; i++) { // alte Wischspuren
    const [cx, cy, rr] = [x + w * random(), y + h * (0.2 + 0.7 * random()), w * (0.18 + 0.2 * random())];
    const bend = 0.3 * random();
    const line = Array.from({ length: 13 }, (_, k) => { const a = (k / 12 - 0.5) * 1.6; return [cx + rr * a, cy + rr * bend * a * a - 30 * random()]; });
    const dick = h * (0.05 + 0.06 * random());
    form(ctx, [...line.map(([a, b]) => [a, b - dick]), ...line.map(([a, b]) => [a, b + dick]).toReversed()], null, sh(cx, cy - dick * 1.4, cx, cy + dick * 1.6, TAF.licht, 0.16));
  }
  ctx.restore();
  if (ablage) {
    form(ctx, rect(x - f - 8, y + h + f - 6, w + 2 * f + 16, 26), HOLZ4.grund, sh(0, y + h + f - 10, 0, y + h + f + 12, HOLZ4.hell, 0.9), sh(0, y + h + f + 26, 0, y + h + f + 6, HOLZ4.tief, 0.8));
    for (const [u, l, c] of [[0.2, 46, '#f6f1df'], [0.34, 26, '#f3d58a'], [0.71, 60, '#f6f1df']]) form(ctx, (q) => q.roundRect(x + w * u, y + h + f - 15, l, 11, 5), c, sh(0, y + h + f - 2, 0, y + h + f - 12, '#8b8f80', 0.7));
  }
}
/** Staub: weicher heller Fleck aus breiten Schwammzügen, einmal gemalt. pts = [[x0, y0, x1, y1, dicke], …] im Rechteck [x, y, w, h] */
export const staub = (ctx, key, [x, y, w, h], zuege, { farbe = '#dfe5d2', a = 0.62 } = {}) => ctx.drawImage(art(`s4 staub ${key}`, w, h, (c) => {
  c.translate(-x, -y);
  const random = prng(91);
  for (const [x0, y0, x1, y1, d] of zuege) {
    const l = Math.hypot(x1 - x0, y1 - y0); const [nx, ny] = [-(y1 - y0) / l, (x1 - x0) / l];
    const edge = (side) => Array.from({ length: 15 }, (_, i) => { const u = i / 14; const v = d * (0.8 + 0.3 * random()) * Math.sin(Math.min(1, u * 6 + 0.25) * 1.57) * Math.sin(Math.min(1, (1 - u) * 6 + 0.25) * 1.57); return [mix(x0, x1, u) + side * nx * v, mix(y0, y1, u) + side * ny * v + 14 * Math.sin(u * 3)]; });
    const outline = [...edge(-1), ...edge(1).toReversed()];
    form(c, (q) => blob(q, outline), rgba(farbe, a * 0.32), sh((x0 + x1) / 2 - nx * d * 1.1, (y0 + y1) / 2 - ny * d * 1.1, (x0 + x1) / 2 + nx * d * 1.3, (y0 + y1) / 2 + ny * d * 1.3, farbe, a), orb((x0 + x1) / 2, (y0 + y1) / 2, l * 0.42, farbe, a * 0.5));
  }
}), x, y);
/** Fingerspur im Staub: Handschrift, bei der die dunkle Tafel zum Vorschein kommt. x, y = Anfang der Grundlinie, size = x-Höhe. Gibt [x, y] des Fingers zurück */
export function fingerschrift(ctx, text, x, y, size, u = 1, dick = size * 0.21) {
  const { strokes, length } = script(text);
  const bis = u * length;
  let pen = [x, y];
  const lines = [];
  for (const { points, travelled, start, end } of strokes) {
    if (start >= bis) break;
    const line = [];
    for (let i = 0; i < points.length && start + travelled[i] <= bis; i++) line.push([x + points[i][0] * size, y + points[i][1] * size]);
    if (line.length > 1) lines.push(line);
    if (line.length) pen = line.at(-1);
    void end;
  }
  for (const line of lines) strich(ctx, line.map(([a, b]) => [a + 3, b + 5]), rgba('#f6f7ea', 0.75), dick * 1.55);
  for (const line of lines) strich(ctx, line, '#0d2c28', dick);
  for (const line of lines) strich(ctx, line.map(([a, b]) => [a - dick * 0.18, b - dick * 0.2]), '#071c1a', dick * 0.55);
  return pen;
}
/** Kreidestück: Mitte, Länge, Dicke, Winkel in Grad */
export function stueck(ctx, x, y, l, d, winkel = 0, farbe = '#f4efde') {
  scaled(ctx, x, y, 1, (c) => {
    form(c, (q) => q.roundRect(-l / 2, -d / 2, l, d, d * 0.22), farbe, sh(0, -d * 0.6, 0, d * 0.1, '#fffdf4', 0.9), sh(0, d * 0.6, 0, -d * 0.05, '#7f8a80', 0.85));
    form(c, (q) => q.ellipse(l / 2 - d * 0.12, 0, d * 0.16, d * 0.46, 0, 0, 7), mixHex(farbe, '#8f978a', 0.35));
  }, winkel * RAD);
}
/** Ein Balken aus Kreide mit rauem Ende: voll gemalt in Länge 1000, gezeigt bis w */
export const kreidebalken = (farbe, h, seed = 1) => memo(`s4 balken ${farbe} ${h} ${seed}`, () => {
  const [picture, c] = canvas(1600, h + 12);
  const random = prng(seed * 41 + 7);
  c.fillStyle = farbe;
  for (let k = 0; k < h; k += 3) { // Züge der flach gelegten Kreide
    c.globalAlpha = 0.62 + 0.38 * random();
    c.fillRect(3 * random(), 6 + k, 1600, 3.4);
  }
  c.globalCompositeOperation = 'destination-out';
  for (let i = 0; i < (1600 * h) / 60; i++) { c.globalAlpha = 0.2 + 0.6 * random(); c.beginPath(); c.arc(1600 * random(), 4 + (h + 4) * random(), 0.7 + 1.9 * random(), 0, 7); c.fill(); }
  return freeze(picture);
});
/** Kreideschrift ohne eigenes Bild je Größe: Mitte, links oder rechts ausgerichtet, y = Grundlinie */
export function kr(ctx, text, x, y, size, { align = 'left', a = 1, ...style } = {}) {
  if (a <= 0.004) return 0;
  const { picture, w, h } = kreide(text, size, { font: 'sans', weight: 700, sp: size * 0.06, ...style });
  ctx.save();
  ctx.globalAlpha *= a;
  ctx.drawImage(picture, x - size * 0.15 - (align === 'center' ? w / 2 - size * 0.15 : align === 'right' ? w - size * 0.3 : 0), y - size * 0.92, w, h);
  ctx.restore();
  return w - size * 0.3;
}

// ══ Hängelampe ══
/** Emailschirm am Kabel: x, y = Unterkante Mitte, w = Breite. kegel: [halbe Breite unten, y unten] */
export function lampe(ctx, x, y, w, { an = 1, kegel = null, farbe = P.amber, ton = ['#1d4a42', '#6fae90', '#081c1b'], t = 0 } = {}) {
  const g = an * (0.98 + 0.02 * Math.sin(t * 2.3));
  if (kegel) { ctx.save(); ctx.globalCompositeOperation = 'screen'; form(ctx, [[x - w * 0.42, y], [x + w * 0.42, y], [x + kegel[0], kegel[1]], [x - kegel[0], kegel[1]]], null, sh(x, y, x, kegel[1], farbe, 0.34 * g, 1.2)); ctx.restore(); }
  halo(ctx, x, y + w * 0.08, w * 1.7, farbe, 0.75 * g);
  scaled(ctx, x, y, w / 1000, (c) => {
    strich(c, [[0, -520], [0, -4000]], ton[2], 26);
    form(c, (q) => q.ellipse(0, 0, 250, 110, 0, 0, Math.PI), P.g0);
    form(c, (q) => blob(q, [[-500, 0, 1], [-450, -190], [-230, -360], [-90, -430], [-80, -530, 1], [80, -530, 1], [90, -430], [230, -360], [450, -190], [500, 0, 1]]), ton[0], sh(-420, -420, 60, -60, ton[1], 0.9), sh(500, 0, 60, -200, ton[2], 0.9));
    form(c, (q) => q.ellipse(0, 0, 500, 46, 0, 0, 7), mixHex(ton[2], '#fff0b8', g), sh(-500, 0, -100, 0, '#e9a24a', 0.5));
  });
}

// ══ Berg aus Papier ══
export const BERG = { x: 1000, y: 938, h: 838, teil: 0.64, lagen: 33 };
const PAPIERE = [['#24485a', '#8fc0b4', '#0c1f30'], ['#2c5560', '#a4cdb8', '#0f2835'], ['#1f3b52', '#7ba6ac', '#0a192a'], ['#345c5c', '#b5d6b4', '#122c30'], ['#2a4468', '#8fb0c8', '#0d1b34']];
const LAGEN = (() => {
  const random = prng(402);
  return Array.from({ length: BERG.lagen }, (_, i) => {
    const v = i / BERG.lagen;
    const breit = 860 * (1 - v) ** 0.86 + 40;
    const zacke = 46 * Math.sin(v * 21) * (1 - v) + 30 * Math.sin(v * 9 + 1);
    return { l: -breit * (1 + 0.05 * random()) + zacke - 20 * random(), r: breit * 0.98 + zacke * 0.7 + 24 * random(), ton: Math.floor(random() * 5), kipp: (random() - 0.5) * 7, seed: i, ecken: Array.from({ length: 5 }, () => [random(), random(), random()]) };
  });
})();
export const LAGE = BERG.h / BERG.lagen;
/** Zahl der Lagen, die nach dem Abtragen bleiben */
export const BLEIBT = Math.round(BERG.lagen * BERG.teil);
export const lageOrt = (i) => ({ x: BERG.x + (LAGEN[i].l + LAGEN[i].r) / 2, y: BERG.y - (i + 0.5) * LAGE, w: LAGEN[i].r - LAGEN[i].l });
/** Eine Lage um ihre Mitte */
function lage(c, i) {
  const { l, r, ton, kipp, ecken } = LAGEN[i];
  const [base, lit, dark] = PAPIERE[ton];
  const [w, h] = [r - l, LAGE + 5];
  const y0 = -LAGE / 2;
  for (const [a, b, d] of ecken) { // einzelne Blätter schauen heraus
    const side = a > 0.5 ? 1 : -1;
    const [ex, len] = [side * (w / 2), 24 + 60 * b];
    form(c, [[ex - side * 30, y0 + 4 + h * 0.6 * d], [ex + side * len, y0 + 8 + h * 0.6 * d + 10 * b], [ex + side * (len - 14), y0 + 13 + h * 0.6 * d + 10 * b], [ex - side * 30, y0 + 12 + h * 0.6 * d]], mixHex(base, lit, 0.45));
  }
  const top = [[-w / 2, y0 + kipp], [-w / 4, y0 + 1.5], [w / 8, y0 - 1], [w / 2, y0 - kipp]];
  const outline = [...top, [w / 2 - 6, y0 + h - kipp], [-w / 2 + 5, y0 + h + kipp]];
  form(c, outline, base, sh(0, y0 + h + 4, 0, y0 + 4, dark, 0.95), sh(-w / 2, 0, -w * 0.12, 0, dark, 0.5), sh(w * 0.62, y0 - 20, w * 0.02, y0 + 10, lit, 0.55));
  form(c, [...top, ...top.toReversed().map(([px, py]) => [px, py + 5])], mixHex(base, lit, 0.72));
  c.fillStyle = rgba(dark, 0.55);
  for (const v of [0.4, 0.62, 0.82]) c.fillRect(-w / 2 + 8, y0 + h * v, w - 16, 1.6);
}
/** Der Berg aus dunklem Papier (4.02, 4.03, S.02). bis = so viele Lagen liegen noch, von unten. Ursprung wie im Bild 4.02 (BERG) */
export function papierberg(ctx, { bis = BERG.lagen, von = 0 } = {}) {
  for (let i = Math.max(0, von); i < Math.min(bis, BERG.lagen); i++) { const o = lageOrt(i); scaled(ctx, o.x, o.y, 1, (c) => lage(c, i)); }
}
/** Eine Lage als fertiges Bild an anderer Stelle: Mitte x, y, Drehung, Größe */
export function lagenbild(ctx, i, x, y, rot = 0, k = 1, a = 1) {
  const w = LAGEN[i].r - LAGEN[i].l + 220;
  ctx.save();
  ctx.globalAlpha *= clamp(a);
  ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k);
  ctx.drawImage(art(`s4 lage ${i}`, Math.ceil(w), 100, (c) => { c.translate(w / 2, 50); lage(c, i); }), -w / 2, -50);
  ctx.restore();
}
/** Umriss der abgetragenen Spitze, offen, von links nach rechts */
export const spitze = () => [...Array.from({ length: BERG.lagen - BLEIBT }, (_, k) => { const i = BLEIBT + k; return [BERG.x + LAGEN[i].l, BERG.y - (i + 0.5) * LAGE]; }), [BERG.x + 10, BERG.y - BERG.h - 8], ...Array.from({ length: BERG.lagen - BLEIBT }, (_, k) => { const i = BERG.lagen - 1 - k; return [BERG.x + LAGEN[i].r, BERG.y - (i + 0.5) * LAGE]; })];
/** Gestrichelte Kreidelinie durch Punkte, u = wie weit */
export function gestrichelt(ctx, points, farbe, dick, { strich: s = 22, luecke = 16, u = 1 } = {}) {
  let l = 0; const wege = [0];
  for (let i = 1; i < points.length; i++) { l += Math.hypot(points[i][0] - points[i - 1][0], points[i][1] - points[i - 1][1]); wege.push(l); }
  const ort = (d) => { let i = 1; while (i < wege.length - 1 && wege[i] < d) i++; const v = clamp((d - wege[i - 1]) / (wege[i] - wege[i - 1] || 1)); return [mix(points[i - 1][0], points[i][0], v), mix(points[i - 1][1], points[i][1], v)]; };
  ctx.save();
  Object.assign(ctx, { strokeStyle: farbe, lineWidth: dick, lineCap: 'round' });
  ctx.beginPath();
  for (let d = 0; d < l * u; d += s + luecke) { ctx.moveTo(...ort(d)); ctx.lineTo(...ort(Math.min(l * u, d + s))); }
  ctx.stroke();
  ctx.restore();
}
/** Loses Blatt Papier, w breit, dreht sich: rot in der Ebene, flach = Kosinus der Drehung um die Querachse */
export function blatt4(ctx, x, y, w, rot, flach, farbe = ['#2c5560', '#a4cdb8'], a = 1) {
  ctx.save();
  ctx.globalAlpha *= clamp(a);
  ctx.translate(x, y); ctx.rotate(rot);
  const h = w * 0.7 * Math.max(0.08, Math.abs(flach));
  ctx.fillStyle = flach > 0 ? farbe[1] : farbe[0];
  ctx.beginPath(); ctx.moveTo(-w / 2, -h / 2); ctx.quadraticCurveTo(0, -h / 2 - w * 0.09, w / 2, -h / 2); ctx.lineTo(w / 2, h / 2); ctx.quadraticCurveTo(0, h / 2 - w * 0.09, -w / 2, h / 2); ctx.closePath(); ctx.fill();
  ctx.restore();
}

// ══ Goldener Stift ══
/** Sechskantstift, liegt quer: Mitte, l = Länge, d = Dicke. dreh = Umdrehung in Radiant: bei 0 liegt die beschriftete Fläche vorn. text auf der Fläche */
export function stift(ctx, x, y, l, d, { dreh = 0, winkel = 0, text = '', spitz = 1 } = {}) {
  scaled(ctx, x, y, d / 100, (c) => {
    const L = (l * 100) / d;
    const [x0, x1] = [-L / 2, L / 2 - 190 * spitz];
    const flaechen = [];
    for (let k = 0; k < 6; k++) { // sichtbar sind die Flächen, die zu uns zeigen
      const [a, b] = [(k - 0.5) * (Math.PI / 3) + dreh, (k + 0.5) * (Math.PI / 3) + dreh];
      const m = Math.cos((a + b) / 2);
      if (m <= 0.02) continue;
      flaechen.push({ k, y0: 58 * Math.sin(a), y1: 58 * Math.sin(b), m, oben: -Math.sin((a + b) / 2) });
    }
    for (const { k, y0, y1, oben } of flaechen) {
      const base = mixHex(MESS.dunkel, MESS.hell, Math.round(clamp(0.52 + 0.5 * oben) * 12) / 12);
      form(c, [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], base, sh(x0, y0, x0 + L * 0.7, y1, MESS.licht, 0.35));
      form(c, [[x0, y0 - 1.6], [x1, y0 - 1.6], [x1, y0 + 1.6], [x0, y0 + 1.6]], rgba(MESS.licht, 0.7));
      if (k === 0 && text) { // die beschriftete Fläche dreht sich mit, die Schrift wird flach
        c.save();
        c.beginPath(); c.rect(x0, y0, x1 - x0, y1 - y0); c.clip();
        c.translate((x0 + x1) / 2, (y0 + y1) / 2);
        c.scale(1, clamp((y1 - y0) / 58, 0.05, 1));
        type(c, text, 0, 18.5, { size: 52, font: 'sans', weight: 800, sp: 11, align: 'center', color: '#3a1f12' });
        c.restore();
      }
    }
    // Radiergummi mit Zwinge, Spitze
    form(c, (q) => q.roundRect(x0 - 96, -50, 70, 100, 22), '#d9c6e8', sh(0, -56, 0, 20, '#fff4ff', 0.8), sh(0, 56, 0, 0, '#6a5a8c', 0.8));
    form(c, rect(x0 - 44, -54, 52, 108), '#b9c4d6', sh(0, -60, 0, 10, '#ffffff', 0.8), sh(0, 60, 0, 4, '#4a567a', 0.8));
    for (const px of [-34, -18, -2]) form(c, rect(x0 + px, -54, 4, 108), 'rgba(40,50,80,.5)');
    if (spitz > 0) {
      form(c, [[x1, -57], [x1 + 190 * spitz, -5], [x1 + 190 * spitz, 5], [x1, 57]], '#e9c08c', sh(0, -56, 0, 6, '#fff0cc', 0.85), sh(0, 58, 0, 8, '#8a5833', 0.8));
      form(c, [[x1 + 126 * spitz, -22], [x1 + 190 * spitz, -5], [x1 + 190 * spitz, 5], [x1 + 126 * spitz, 22]], '#2b2236', sh(0, -20, 0, 6, '#8f86b0', 0.7));
      form(c, (q) => { q.moveTo(x1 - 4, -58); for (let i = 0; i < 4; i++) q.quadraticCurveTo(x1 + 26, -43.5 + i * 29 - 14, x1 - 4, -29 + i * 29); q.lineTo(x1 - 30, 58); q.lineTo(x1 - 30, -58); q.closePath(); }, MESS.grund, sh(0, -58, 0, 20, MESS.hell, 0.8), sh(0, 60, 0, 10, MESS.dunkel, 0.8));
    }
  }, winkel * RAD);
}

// ══ Schlüssel und Schloss ══
/** Hausschlüssel, liegt waagrecht, Bart rechts. x, y = Mitte des Rings, l = Länge gesamt. dreh = Drehung um die Längsachse (Radiant): der Bart wird schmal */
export function schluessel(ctx, x, y, l, { winkel = 0, dreh = 0, flat = null } = {}) {
  scaled(ctx, x, y, l / 1000, (c) => {
    const s = Math.cos(dreh);
    const [g, h2, d] = flat ? [flat, flat, flat] : [MESS.grund, MESS.licht, MESS.dunkel];
    const licht = (...steps) => (flat ? [] : steps);
    const bart = [[620, 20], [860, 20], [860, 150], [812, 150], [812, 96], [778, 96], [778, 168], [724, 168], [724, 84], [690, 84], [690, 130], [640, 130], [640, 20]].map(([px, py]) => [px, py * s]);
    form(c, bart, g, ...licht(sh(700, 170 * s, 740, 0, d, 0.8), sh(620, 0, 700, 60, MESS.hell, 0.5)));
    form(c, (q) => q.roundRect(120, -34, 780, 68, 30), g, ...licht(sh(0, -40, 0, 6, h2, 0.95), sh(0, 40, 0, 0, d, 0.9)));
    for (const px of [170, 214]) form(c, (q) => q.roundRect(px, -52, 26, 104, 12), g, ...licht(sh(0, -56, 0, 0, h2, 0.9), sh(0, 56, 0, 4, d, 0.9)));
    form(c, (q) => { q.ellipse(0, 0, 160, mix(60, 160, Math.abs(s)), 0, 0, 7); q.ellipse(-22, 0, 84, mix(16, 84, Math.abs(s)), 0, 7, 0, true); }, g, ...licht(sh(-120, -150, 40, 40, h2, 0.95), sh(130, 150, 0, 0, d, 0.9)));
  }, winkel * RAD);
}
/** Zahnrad: r = Kopfkreis, n Zähne, dreh in Radiant */
export function zahnrad(ctx, x, y, r, n, dreh, { ton = MESS, speichen = 5 } = {}) {
  const teeth = Array.from({ length: n * 4 }, (_, i) => { const a = (i / (n * 4)) * 2 * Math.PI + dreh; const q = i % 4 < 2 ? r : r * 0.87; return [Math.cos(a - 0.06 * (i % 2 ? 1 : 0) * (30 / n)) * q, Math.sin(a - 0.06 * (i % 2 ? 1 : 0) * (30 / n)) * q]; });
  scaled(ctx, x, y, 1, (c) => {
    c.save(); c.translate(r * 0.05 + 6, r * 0.07 + 9); form(c, teeth, 'rgba(4,6,24,.5)'); c.restore();
    form(c, teeth, ton.grund, sh(-r * 0.8, -r * 0.9, r * 0.15, r * 0.1, ton.licht, 0.85), sh(r * 0.8, r * 0.9, -r * 0.05, 0, ton.dunkel, 0.95));
    form(c, (q) => q.arc(0, 0, r * 0.76, 0, 7), ton.dunkel, sh(-r * 0.6, -r * 0.6, r * 0.2, r * 0.2, ton.tief, 0.8));
    for (let k = 0; k < speichen; k++) { const a = dreh + (k / speichen) * 2 * Math.PI; strich(c, [[0, 0], [Math.cos(a) * r * 0.76, Math.sin(a) * r * 0.76]], ton.dunkel, r * 0.17); strich(c, [[0, 0], [Math.cos(a) * r * 0.76, Math.sin(a) * r * 0.76]], ton.grund, r * 0.12); }
    form(c, (q) => { q.arc(0, 0, r * 0.78, 0, 7); q.arc(0, 0, r * 0.68, 7, 0, true); }, ton.grund, sh(-r * 0.6, -r * 0.6, 0, 0, ton.hell, 0.8), sh(r * 0.6, r * 0.6, 0, 0, ton.dunkel, 0.8));
    form(c, (q) => q.arc(0, 0, r * 0.24, 0, 7), ton.grund, sh(-r * 0.2, -r * 0.2, r * 0.06, r * 0.06, ton.licht, 0.95), sh(r * 0.2, r * 0.24, 0, 0, ton.dunkel, 0.9));
    form(c, (q) => q.arc(0, 0, r * 0.08, 0, 7), ton.tief);
  });
}

// ══ Haus als Festung, schräg von oben ══
export const ISO = { x: 960, y: 392, c: 66 };
/** Punkt (x nach rechts vorn, z nach links vorn, y nach oben, alles in m) → Bild */
export const iso = (x, z, y = 0) => [ISO.x + (x - z) * ISO.c * 0.87, ISO.y + (x + z) * ISO.c * 0.5 - y * ISO.c];
/** Quader: [x0, x1], [z0, z1], [y0, y1], farben = [oben, links vorn (z1), rechts vorn (x1)], je mit Licht */
export function quader(c, [x0, x1], [z0, z1], [y0, y1], [oben, links, rechts], hell = null, a = 0.7) {
  form(c, [iso(x0, z1, y0), iso(x0, z1, y1), iso(x1, z1, y1), iso(x1, z1, y0)], links, hell && sh(...iso(x0, z1, y1), ...iso(x1, z1, y0), hell, a * 0.8));
  form(c, [iso(x1, z1, y0), iso(x1, z1, y1), iso(x1, z0, y1), iso(x1, z0, y0)], rechts, hell && sh(...iso(x1, z1, y1), ...iso(x1, z0, y0), hell, a * 0.35));
  form(c, [iso(x0, z0, y1), iso(x1, z0, y1), iso(x1, z1, y1), iso(x0, z1, y1)], oben, hell && sh(...iso(x0, z1, y1), ...iso(x1, z0, y1), hell, a));
}

// ══ home. als Fassade ══
export const FASSADE = { w: 1500, h: 560, size: 520, base: 440 };
/** Das Wort als Brett: vorn dunkle Tinte, hinten rohes Holz mit Latten (schon gespiegelt gemalt, wie man es von hinten sieht) */
const fassadenbild = (kind) => memo(`s4 fassade ${kind}`, () => {
  const { w, h, size, base } = FASSADE;
  const [picture, c] = canvas(w, h);
  if (kind !== 'vorn') { c.translate(w, 0); c.scale(-1, 1); }
  type(c, 'home.', w / 2, base, { size, font: 'sans', weight: 600, sp: -3, align: 'center', color: '#43200f' });
  if (kind !== 'vorn') {
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.globalCompositeOperation = 'source-atop';
    if (kind === 'kante') { c.fillStyle = '#e8a24a'; c.fillRect(0, 0, w, h); } else {
      c.fillStyle = '#6a4a48'; c.fillRect(0, 0, w, h);
      const random = prng(5);
      for (let x = 0; x < w; x += 74) { form(c, rect(x, 0, 70, h), ['#5c4147', '#6f4f4a', '#7a5850', '#624548'][Math.floor(random() * 4)], sh(x, h, x, h * 0.2, '#2c2038', 0.75), sh(x - 6, 0, x + 40, 0, '#a27c66', 0.35)); for (let k = 0; k < 7; k++) { const y = h * random(); c.fillStyle = 'rgba(36,22,40,.45)'; c.fillRect(x + 8 + 52 * random(), y, 2.4, 40 + 90 * random()); } }
    }
  }
  return freeze(picture);
});
/** Projektion: wir stehen `d` vor dem Wort und sind um `winkel` (Grad) herumgegangen. Punkt (x, y nach oben, z) in Bildpunkten der Fassade */
export function gang(winkel, { d = 1650, f = 1500, auge = 230, yh = 540 } = {}) {
  const [s, c] = [Math.sin(winkel * RAD), Math.cos(winkel * RAD)];
  return (x, y, z) => { const X = x * c - z * s; const Z = d - (x * s + z * c); const k = f / Math.max(60, Z); return [960 + X * k, yh + (auge - y) * k, k]; };
}
/** Das Wort stehend im Raum, gesehen mit p = gang(winkel). dick = Tiefe des Bretts */
export function fassade(ctx, p, winkel, { dick = 46, hell = 1 } = {}) {
  const { w, h, base } = FASSADE;
  const hinten = Math.cos(winkel * RAD) < 0;
  const n = Math.abs(Math.sin(winkel * RAD)) > 0.25 ? 170 : 100;
  const slab = (picture, z, spiegel) => {
    const order = Array.from({ length: n }, (_, i) => i);
    for (const i of order) {
      const [x0, x1] = [-w / 2 + (i * w) / n, -w / 2 + ((i + 1) * w) / n];
      const [a, b] = [p(x0, 0, z), p(x1, 0, z)];
      const k = (a[2] + b[2]) / 2;
      const left = Math.min(a[0], b[0]);
      const breit = Math.abs(b[0] - a[0]);
      if (breit < 0.05 || left > W + 20 || left + breit < -20) continue;
      const foot = (a[1] + b[1]) / 2; // y = 0 liegt auf der Grundlinie der Buchstaben
      const sx = spiegel ? w - ((i + 1) * w) / n : (i * w) / n;
      ctx.drawImage(picture, sx, 0, w / n, h, left - 0.4, foot - base * k, breit + 0.8, h * k);
    }
  };
  const kante = fassadenbild('kante');
  const steps = 7;
  for (let j = 0; j < steps; j++) { const z = (hinten ? 1 : -1) * dick * (0.5 - j / steps); slab(kante, z, true); }
  slab(fassadenbild(hinten ? 'hinten' : 'vorn'), (hinten ? -1 : 1) * dick * 0.5, hinten);
  void hell;
}

// ══ Kuvert ══
/** Kuvert, das flach auf einer Stufe liegt oder fliegt: Mitte, w breit, flach = Stauchung, rot in Radiant */
export function kuvert(ctx, x, y, w, { flach = 0.5, rot = 0, hell = 1, a = 1 } = {}) {
  ctx.save();
  ctx.globalAlpha *= clamp(a);
  ctx.translate(x, y);
  ctx.scale(1, flach);
  ctx.rotate(rot);
  ctx.drawImage(art('s4 kuvert', 460, 320, (c) => {
    c.translate(230, 160);
    form(c, rect(-200, -132, 400, 264), '#efe6cf', sh(-210, -140, 60, 60, '#fffdf2', 0.9), sh(210, 140, 40, 0, '#a99a9c', 0.7));
    form(c, [[-200, 132], [-14, -10], [14, -10], [200, 132]], '#e2d6bd', sh(0, -20, 0, 130, '#fff6de', 0.6));
    form(c, [[-200, -132], [200, -132], [16, 26], [-16, 26]], '#f7efda', sh(0, 34, 0, -60, '#b5a498', 0.75), sh(-200, -132, 0, -40, '#ffffff', 0.7));
    form(c, (q) => q.arc(0, 14, 24, 0, 7), '#7468b4', sh(-20, -8, 8, 24, '#c3b8f2', 0.9));
  }), -w * 0.575, -w * 0.4, w * 1.15, w * 0.8);
  if (hell < 1) { ctx.globalAlpha *= 1 - hell; ctx.fillStyle = '#1b2350'; ctx.fillRect(-w * 0.5, -w * 0.33, w, w * 0.66); }
  ctx.restore();
}

// ══ Vorhang ══
/** Schwerer Vorhang als fertiges Stück, b × h, Falten senkrecht */
export const vorhang = (b, h) => art(`s4 vorhang ${b} ${h}`, b + 40, h, (c) => {
  const n = Math.round(b / 104);
  for (let i = 0; i < n; i++) {
    const x = 20 + (i * b) / n; const w = b / n;
    const line = (dx) => Array.from({ length: 9 }, (_, k) => [x + dx + 9 * Math.sin(k * 0.8 + i * 1.7) * (k / 8), (k / 8) * h]);
    form(c, [...line(-6), ...line(w + 8).toReversed()], '#5b4a9a', sh(x, 0, x + w * 0.42, 0, '#a495e0', 0.85), sh(x + w + 8, 0, x + w * 0.5, 0, '#241a52', 0.95), sh(0, h, 0, h * 0.5, '#2c2166', 0.5));
  }
  for (let i = 0; i < n; i++) form(c, (q) => { q.arc(20 + ((i + 0.5) * b) / n, 14, 17, 0, 7); q.arc(20 + ((i + 0.5) * b) / n, 14, 10, 7, 0, true); }, MESS.hell);
});
/** Schnee oder Staub: fällt endlos, reine Funktion von t. n Flocken im Rechteck, tempo in px je Sekunde */
export function flocken(ctx, t, n, { x = 0, y = -40, w = W, h = H + 80, tempo = 90, gross = [1.6, 4.6], farbe = '#f2f4ff', a = 0.85, weht = 26, seed = 8 } = {}) {
  const random = prng(seed);
  ctx.save();
  const voll = ctx.globalAlpha;
  ctx.fillStyle = farbe;
  for (let i = 0; i < n; i++) {
    const [u, v, s, q] = [random(), random(), random(), random()];
    const speed = tempo * (0.55 + 0.9 * s);
    const py = y + ((((v * h + speed * t) % h) + h) % h);
    const px = x + ((((u * w + weht * Math.sin(t * (0.5 + q) + i) + weht * 0.5 * t) % w) + w) % w);
    ctx.globalAlpha = voll * a * (0.45 + 0.55 * s);
    ctx.beginPath(); ctx.arc(px, py, mix(...gross, s ** 2), 0, 7); ctx.fill();
  }
  ctx.restore();
}
void circlePts; void lin; void spline; void s2;
