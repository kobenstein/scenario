// Dinge und Werkzeug der Station 7 „Die Tür von innen“ (scenes/s7.mjs): Farben, Verwandlung, Fahrt, Regen, Dienstmütze, Wagen, Telefone, Klemmbrett, Kinderumriss, Bretter
import {
  art, blob, canvas, circlePts, clamp, dress, flatLook, form, H, halo, limb, lin, memo, mix, mixHex, orb, orbIn, P, personF, personS, plate, prng, resample, rgba, s2, scaled, sh, spline, type, unit, W, widthOf, withUnit,
} from '../../../../bausatz/index.mjs';
import { strich } from './f131_teile.mjs';
import { blass, RAD, rect } from './hook_teile.mjs';
import { drin, foto, legt } from './s2_teile.mjs';

export const RG = { tief: '#041019', nacht: '#08202c', dunkel: '#0f3543', grund: '#1b5767', hell: '#4a96a4', licht: '#a9dde0' }; // Türkis, Regenblau
export const HZ = { tief: '#1d0f0e', dunkel: '#4a2a1c', grund: '#8f5a34', hell: '#d79a5c', licht: '#ffdfa6' }; // warmes Holz
export const NASS = [[0, RG.tief], [0.3, RG.nacht], [0.55, RG.dunkel], [0.8, RG.grund], [1, RG.hell]];
export const VERANDA = [[0, RG.tief], [0.25, RG.nacht], [0.45, '#243a40'], [0.68, '#7a5a3c'], [0.88, '#d0924e'], [1, '#ffdc98']];
export const HOLZW = [[0, HZ.tief], [0.3, HZ.dunkel], [0.6, HZ.grund], [0.85, HZ.hell], [1, HZ.licht]];

/** Lichtabfall um einen Punkt, 1 in der Mitte */
export const fall = (x, y, cx, cy, r, flach = 1, hart = 1.6) => Math.exp(-((Math.hypot(x - cx, (y - cy) / flach) / r) ** hart));
/** Fläche als fertiges Bild an der Stelle (x, y) */
export const flaeche = (ctx, key, x, y, w, h, wert, stops, options) => ctx.drawImage(memo(`s7 flaeche ${key}`, () => plate(w, h, (px, py) => wert(px + x, py + y), stops, { grain: 0.34, ...options })), x, y);
/** Stehendes, w × h ab (x, y), einmal gemalt. dichte > 1, wenn die Kamera hineinfährt */
export const steht = (ctx, key, draw, { x = 0, y = 0, w = W, h = H, dichte = 1 } = {}) => ctx.drawImage(art(`s7 ${key}`, w, h, (c) => { c.translate(-x, -y); draw(c); }, dichte), x, y, w, h);
export const vier = (a, b, c, d) => [a, b, c, d];
export const zug = (von, nach, u) => von.map((p, i) => [mix(p[0], nach[i][0], u), mix(p[1], nach[i][1], u)]);

// ══ Verwandlung und Fahrt ══
/** Was die Verwandlung gerade selbst zeichnet, lässt das Bild weg: if (weg('hand')) return; */
let traeger = [];
export const weg = (what) => traeger.includes(what);
export const ohne = (what, draw) => { const vorher = traeger; traeger = what ? [].concat(what) : vorher; try { draw(); } finally { traeger = vorher; } };
/** Die ersten und letzten Einzelbilder liegen genau auf dem alten und dem neuen Bild. A, B = fertige Bilder ohne die Träger `was` */
export const wird = (was, fn, { lead = 0.5, dur = 1, an = 0.08, aus = 0.1, bisA = 1, abB = 0 } = {}) => ({
  k: 'fn', lead, dur,
  fn(ctx, u, before, after, t, s) {
    if (u <= 0) { before(ctx); return; }
    if (u >= 1) { after(ctx); return; }
    let A; let B;
    ohne(was, () => { if (u <= bisA) A = foto('a', before); if (u >= abB) B = foto('b', after); });
    fn(ctx, u, A, B, t, s);
    if (u < an) legt(ctx, was === null && A ? A : foto('c', before), [0, 0], [0, 0], 1, 1 - s2(u / an));
    if (u > 1 - aus) legt(ctx, was === null && B ? B : foto('c', after), [0, 0], [0, 0], 1, s2((u - 1 + aus) / aus));
  },
});
/** Kamera k-fach um den Punkt f, dazu verschoben um d */
export const sicht7 = (ctx, { k, f, d = [0, 0] }, draw) => { ctx.save(); ctx.translate(f[0] + d[0], f[1] + d[1]); ctx.scale(k, k); ctx.translate(-f[0], -f[1]); withUnit(k, () => draw(ctx)); ctx.restore(); };
export const wo = ({ k, f, d = [0, 0] }, [x, y]) => [f[0] + d[0] + (x - f[0]) * k, f[1] + d[1] + (y - f[1]) * k];

/** Eine flache Figur aus mehreren Teilen mit Deckkraft a: erst ganz auf eine eigene Leinwand, dann einmal hingelegt. Nichts scheint durch, der Ausschnitt von ctx gilt */
export function flach(ctx, a, draw) {
  if (a <= 0.004) return;
  const bild = foto('flach', (c) => { c.setTransform(ctx.getTransform()); draw(c); });
  ctx.save(); ctx.resetTransform(); ctx.globalAlpha *= a; ctx.drawImage(bild, 0, 0); ctx.restore();
}

// ══ Regen ══
const kachel = (nr) => art(`s7 regen ${nr}`, 960, 1080, (c) => {
  const random = prng(70 + nr * 7); const [n, l, w] = [[90, 60, 1.6], [46, 120, 2.6], [16, 230, 4.2]][nr];
  for (let i = 0; i < n; i++) { const [x, y, a] = [960 * random(), 1080 * random(), 0.35 + 0.65 * random()]; const g = l * (0.7 + 0.6 * random()); for (const [ox, oy] of [[0, 0], [960, 0], [0, -1080], [960, -1080], [-960, 0]]) { c.strokeStyle = rgba('#cfeef0', a * 0.7); c.lineWidth = w * (0.7 + 0.5 * random()); c.lineCap = 'round'; c.beginPath(); c.moveTo(x + ox, y + oy); c.lineTo(x + ox - g * 0.16, y + oy + g); c.stroke(); } }
}, 1);
/** Regen über einem Rechteck, reine Funktion von t. a = Stärke, nah 0..2 = welche Schichten, steht = Zeit, in der er langsam wird (7.23): eigene Uhr übergeben */
export function regen(ctx, uhr, { a = 0.5, schichten = [0, 1], x = 0, y = 0, w = W, h = H } = {}) {
  if (a <= 0.004) return;
  ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); ctx.globalAlpha *= a;
  for (const nr of schichten) {
    const dy = (((uhr * [1500, 2100, 3000][nr]) % 1080) + 1080) % 1080; const dx = -dy * 0.16;
    for (let ix = -1; ix <= 2; ix++) for (const iy of [-1, 0]) { const [px, py] = [ix * 960 + dx, iy * 1080 + dy]; if (px < x + w && px + 960 > x && py < y + h) ctx.drawImage(kachel(nr), px, py, 960, 1080); }
  }
  ctx.restore();
}
/** Aufschlagende Tropfen: kleine Kronen auf einer nassen Fläche ort(i, zufall) → [x, y, größe] */
export function spritzer(ctx, uhr, n, ort, a = 0.7, seed = 4) {
  for (let i = 0; i < n; i++) {
    const random = prng((seed * 7919 + i * 104729 + Math.floor(uhr * 1.7 + i * 0.37) * 15485863) % 2147483647); random(); random(); const u = (((uhr * 1.7 + i * 0.37) % 1) + 1) % 1; const [x, y, g] = ort(random);
    ctx.save(); ctx.globalAlpha *= a * (1 - u) * Math.min(1, u * 6); ctx.strokeStyle = '#d6f1f0'; ctx.lineWidth = Math.max(1.4, g * 0.07); ctx.beginPath(); ctx.ellipse(x, y, g * (0.3 + u), g * (0.3 + u) * 0.3, 0, 0, 7); ctx.stroke();
    if (u < 0.5) for (const k of [-1, 0, 1]) { ctx.beginPath(); ctx.arc(x + k * g * u * 1.2, y - g * 1.6 * u * (1 - u) * (k ? 1.4 : 2.2), Math.max(1.2, g * 0.08), 0, 7); ctx.fillStyle = '#d6f1f0'; ctx.fill(); }
    ctx.restore();
  }
}

// ══ Leute ══
export const DIENST = dress(['#2b4a5c', '#d9eef0', '#122530'], 'tan', { hair: '#1c161d', jaw: 0.98 });
export const DIENST2 = dress(['#2b4a5c', '#d9eef0', '#122530'], 'light', { hair: '#4a3020', jaw: 0.95 });
/** Dienstmütze ohne Wappen auf einem Kopf, Mitte des Kopfes (x, y) in Einheiten der Figur. sicht: 'hinten' | 'vorn' | 'seite' (schaut nach rechts) */
export function dienstmuetze(c, x, y, sicht = 'hinten', { flat = null, l = 0.8, r = 0.4, s = 1 } = {}) {
  const lit = (...steps) => (flat ? [] : steps);
  scaled(c, x, y, s, (q) => {
    if (sicht !== 'hinten') { const vorn = sicht === 'seite' ? 34 : 0; form(q, (p) => blob(p, sicht === 'seite' ? [[-10, -34, 1], [54, -36], [104, -16], [98, -8], [50, -20], [-10, -20, 1]] : [[-60, -34, 1], [60, -34, 1], [56, -8], [0, 4], [-56, -8]]), flat ?? '#0a161e', ...lit(sh(vorn + 60, -50, vorn, -10, '#6f929c', 0.6 * r))); }
    form(q, (p) => blob(p, [[-62, -36, 1], [-66, -58], [-86, -84], [-60, -112], [0, -120], [60, -112], [86, -84], [66, -58], [62, -36, 1]]), flat ?? '#21404f', ...lit(sh(-92, -100, -20, -70, '#a9cfd4', 0.75 * l), sh(92, -100, 20, -70, '#ffd9a0', 0.75 * r), sh(0, -30, 0, -80, '#0b1a23', 0.8)));
    form(q, (p) => blob(p, [[-63, -36, 1], [-65, -58, 1], [0, -64], [65, -58, 1], [63, -36, 1], [0, -44]]), flat ?? '#0c1a23', ...lit(sh(-70, 0, -20, 0, '#5d828c', 0.6 * l), sh(70, 0, 24, 0, '#e0b27a', 0.6 * r)));
    if (sicht !== 'hinten' && !flat) form(q, (p) => p.arc(sicht === 'seite' ? 48 : 0, -74, 10, 0, 7), '#d8b25a');
  });
}
/** Polizist: ansicht 'hinten' | 'vorn' | 'seite', sonst wie personF / personS. In der Hocke der Bewegung folgt die Mütze dem Kopf nur im Stand, darum amp klein halten */
export function polizist(ctx, x, y, h, ansicht, { look = DIENST, muetze = true, flat = null, ...o } = {}) {
  const L = flat ? flatLook(flat) : look; const t = o.t ?? 0; const cycle = 2 * Math.PI * (o.ph ?? 0); const amp = o.amp ?? 0; const sit = o.sit ?? 0;
  if (ansicht === 'seite') personS(ctx, x, y, h, { hair: 'short', ...o, look: L }); else personF(ctx, x, y, h, { hair: 'short', ...o, back: ansicht === 'hinten' ? 1 : 0, look: L });
  if (muetze) scaled(ctx, x, y, h / 1000, (c) => dienstmuetze(c, ansicht === 'seite' ? mix(0, -30, sit) + 12 : (o.turn ?? 0) * 6 + (o.lean ?? 0) - 11 * amp * Math.sin(cycle), -922 + sit * 214 + (ansicht === 'seite' ? amp * (6 - 13 * Math.abs(Math.sin(cycle))) : amp * (7 - 15 * Math.abs(Math.sin(cycle)))) - 1.6 * Math.sin(t * 1.85), ansicht, { flat, l: o.l ?? 1, r: o.r ?? 0.5 }), 0, Boolean(o.flip));
}

/** Ein leerer Mantel an einem Haken, einmal gemalt. x, y = Haken, h = Länge, was: 'mann' (schwer, dunkel) | 'dienst' (Uniform, die Mütze hängt darüber), kipp = pendelt */
export function mantelHaken(ctx, x, y, h, was, kipp = 0) {
  const T = was === 'dienst' ? { g: '#2f5a70', d: '#122c3a', l: '#c5e4ea', k: '#d8b25a' } : { g: '#4a3a3c', d: '#1d1518', l: '#f0bd84', k: '#1d1518' };
  const bild = art(`s7 mantel ${was}`, 900, 1200, (c) => {
    c.translate(450, 130);
    form(c, (q) => blob(q, [[-20, 70], [250, 160], [330, 520], [320, 960], [340, 1010, 1], [-180, 1020, 1], [-220, 300]]), 'rgba(24,14,12,.3)');
    for (const w of [-1, 1]) form(c, (q) => blob(q, [[w * 150, 90], [w * 250, 220], [w * 292, 520], [w * 284, 720, 1], [w * 200, 730, 1], [w * 190, 480], [w * 140, 260]]), T.g, sh(w * 300, 400, w * 190, 420, w < 0 ? T.l : T.d, w < 0 ? 0.45 : 0.7), sh(w * 240, 760, w * 240, 600, T.d, 0.6));
    form(c, (q) => blob(q, [[-34, 8, 1], [34, 8, 1], [150, 60], [214, 170], [206, 420], [238, 960, 1], [90, 985], [0, 965, 1], [-90, 985], [-238, 960, 1], [-206, 420], [-214, 170], [-150, 60]]), T.g, sh(-250, 300, -40, 420, T.l, 0.6), sh(250, 400, 60, 460, T.d, 0.85), sh(0, 1000, 0, 700, T.d, 0.45));
    for (const v of [-120, 110, 170]) form(c, (q) => blob(q, [[v - 6, 420, 1], [v + 10, 640], [v + 16, 960, 1], [v - 12, 960, 1], [v - 4, 640]]), rgba(T.d, 0.55));
    form(c, [[-4, 130], [5, 130], [9, 968], [-3, 968]], rgba(T.d, 0.9)); for (const v of [260, 380, 500, 620]) form(c, circlePts(30, v, 12, 18), T.k, orb(26, v - 4, 11, was === 'dienst' ? '#fff0c0' : '#8a6a5a', 0.8));
    for (const w of [-1, 1]) { form(c, (q) => blob(q, [[w * 4, 12, 1], [w * 62, 0], [w * 118, 70], [w * 92, 190, 1], [w * 6, 132, 1]]), T.g, sh(w * 120, 180, w * 30, 20, w < 0 ? T.l : T.d, 0.5)); form(c, [[w * 80, 640], [w * 178, 628], [w * 180, 662], [w * 82, 674]], T.d, sh(0, 620, 0, 660, T.l, 0.25)); }
    form(c, (q) => q.roundRect(-9, -40, 18, 62, 9), '#d8b25a', sh(-10, 0, 8, 0, '#fff0c0', 0.8));
    if (was === 'dienst') { form(c, circlePts(-104, 250, 17, 24), '#d8b25a', orb(-110, 243, 16, '#fff6d8', 0.9)); dienstmuetze(c, 0, 62, 'vorn', { l: 0.9, r: 0.4, s: 1.45 }); }
  }, 1);
  ctx.save(); ctx.translate(x, y); ctx.rotate(kipp); const k = h / 1000; ctx.drawImage(bild, -450 * k, -130 * k, 900 * k, 1200 * k); ctx.restore();
}

// ══ Kreide ══
/** Rauer Kreidestrich durch Punkte, u = wie weit */
export function kreidestrich(ctx, points, dick, { u = 1, farbe = '#e9efe6', a = 1, seed = 1 } = {}) {
  if (u <= 0 || a <= 0.004) return;
  const line = resample2(points, 26); const n = Math.max(2, Math.round(26 * clamp(u))); const random = prng(seed * 31 + 5);
  ctx.save(); ctx.globalAlpha *= a; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = farbe;
  for (const [breit, deck, wackel] of [[1, 0.5, 0], [0.55, 0.85, 0.18], [0.24, 0.9, 0.36]]) { ctx.globalAlpha *= 1; ctx.lineWidth = dick * breit; ctx.save(); ctx.globalAlpha *= deck; ctx.beginPath(); line.slice(0, n + 1).forEach(([x, y], i) => { const [px, py] = [x + (random() - 0.5) * dick * wackel, y + (random() - 0.5) * dick * wackel]; if (i) ctx.lineTo(px, py); else ctx.moveTo(px, py); }); ctx.stroke(); ctx.restore(); }
  ctx.restore();
}
const resample2 = (points, n) => { if (points.length === 2) return Array.from({ length: n + 1 }, (_, i) => [mix(points[0][0], points[1][0], i / n), mix(points[0][1], points[1][1], i / n)]); return spline(points, n); };

export { art, blass, blob, canvas, circlePts, clamp, drin, foto, halo, legt, limb, lin, mixHex, orb, orbIn, P, personF, personS, RAD, rect, resample, rgba, scaled, sh, strich, type, unit, widthOf };
