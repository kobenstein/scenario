// Station 8 und Schluss: Werkzeug für Verwandlungen, der Ring der Superintelligenz, Dinge dieser Station
import {
  art, blob, c3i, c3o, clamp, dress, form, H, halo, lin, memo, mix, mixHex, orb, P, plate, prng, q4, rgba, s2, scaled, sh, spline, type, W, circlePts, widthOf,
} from '../../../../bausatz/index.mjs';
import { strich, WHO } from './f131_teile.mjs';
import { rect } from './hook_teile.mjs';
import { drin, foto, legt } from './s2_teile.mjs';

/** Anbruch des Tages, dunkel nach hell */
export const TAG = { tief: '#0c0a20', nacht: '#191436', pflaume: '#34254f', malve: '#6a4468', rose: '#a8627a', lachs: '#d88f7c', gold: '#f4b469', licht: '#ffe0a6', weiss: '#fff4d6', cyan: P.c1 };
export const MORGEN = [[0, '#14112f'], [0.22, '#2c2150'], [0.42, '#5f3f6b'], [0.6, '#a65f78'], [0.78, '#e09a72'], [0.92, '#fbcf88'], [1, '#fff0c4']];
export const ABEND = [[0, '#0d1238'], [0.25, '#22265e'], [0.46, '#5b3f74'], [0.64, '#b0626e'], [0.82, '#ee9f62'], [1, '#ffe0a0']];
export const NACHT = [[0, '#060a26'], [0.45, '#0c1648'], [0.75, '#1c3486'], [1, '#4a6fce']];

// ══ Werkzeug ══
let traeger = null;
/** Zeichnet die Verwandlung gerade selbst, was `name` heißt? Dann lässt das Bild es weg */
export const traegt = (name) => (Array.isArray(traeger) ? traeger.includes(name) : traeger === name);
export const ohne = (what, draw) => { const vorher = traeger; traeger = what; try { draw(); } finally { traeger = vorher; } };
/** Verwandlung: die ersten und letzten Einzelbilder liegen genau auf dem alten und dem neuen Bild. A und B sind fertige Bilder ohne den Träger `weg` */
export const wird = (weg, fn, { lead = 0.5, dur = 1, an = 0.06, aus = 0.08, bisA = 1, abB = 0 } = {}) => ({
  k: 'fn', lead, dur,
  fn(ctx, u, before, after, t, s) {
    if (u <= 0) { before(ctx); return; }
    if (u >= 1) { after(ctx); return; }
    let A; let B;
    ohne(weg, () => { if (u <= bisA) A = foto('a', before); if (u >= abB) B = foto('b', after); });
    fn(ctx, u, A, B, t, s);
    if (u < an) legt(ctx, weg ? foto('c', before) : A, [0, 0], [0, 0], 1, 1 - s2(u / an));
    if (u > 1 - aus) legt(ctx, weg ? foto('c', after) : B, [0, 0], [0, 0], 1, s2((u - 1 + aus) / aus));
  },
});
/** Eine ruhige Fahrt über das ganze Bild, auch durch beide Verwandlungen */
const FAHRT = {};
export const fahrt = (id, von, bis, draw, { f = [960, 540], k0 = 1, k1 = 1.06, weg = [0, 0] } = {}) => {
  FAHRT[id] = (t, s) => { const u = lin(von(s) - 1.2, bis(s) + 1.2, t); return { k: mix(k0, k1, u), f, d: [weg[0] * u, weg[1] * u] }; };
  return (ctx, t, s) => { const { k, d } = FAHRT[id](t, s); ctx.save(); ctx.translate(f[0] + d[0], f[1] + d[1]); ctx.scale(k, k); ctx.translate(-f[0], -f[1]); draw(ctx, t, s); ctx.restore(); };
};
export const ort = (id, [x, y], t, s) => { const { k, f, d } = FAHRT[id](t, s); return [f[0] + d[0] + (x - f[0]) * k, f[1] + d[1] + (y - f[1]) * k]; };
export const ortK = (id, t, s) => FAHRT[id](t, s).k;
export const orte = (id, points, t, s) => points.map((p) => ort(id, p, t, s));

/** Kameraschwenk: A geht hinaus, B kommt nach, dazwischen eine weiche Naht im Ton `naht`. dx, dy = −1 | 0 | 1: wohin die Kamera schwenkt */
export function schwenk(ctx, u, A, B, [dx, dy], naht = null, e = c3io(u)) {
  if (A && e < 0.999) legt(ctx, A, [0, 0], [-dx * W * e, -dy * H * e]);
  if (B && e > 0.001) legt(ctx, B, [0, 0], [dx * W * (1 - e), dy * H * (1 - e)]);
  if (!naht) return e;
  const b = 190 * Math.sin(Math.PI * clamp(e));
  if (b < 2) return e;
  const m = dx ? (dx > 0 ? W * (1 - e) : W * e) : (dy > 0 ? H * (1 - e) : H * e);
  if (dx) { form(ctx, rect(m - b, -20, b * 2, H + 40), null, sh(m - b, 0, m, 0, naht, 0), sh(m - b * 1.2, 0, m, 0, naht, 0)); form(ctx, rect(m - b, 0, b + 1, H), null, sh(m, 0, m - b, 0, naht, 1)); form(ctx, rect(m - 1, 0, b, H), null, sh(m, 0, m + b, 0, naht, 1)); } else { form(ctx, rect(0, m - b, W, b + 1), null, sh(0, m, 0, m - b, naht, 1)); form(ctx, rect(0, m - 1, W, b), null, sh(0, m, 0, m + b, naht, 1)); }
  return e;
}
export const c3io = (u) => (u < 0.5 ? 4 * u ** 3 : 1 - (-2 * u + 2) ** 3 / 2);
/** Umriss öffnet sich zum ganzen Bild: innen B (vom Ausschnitt um `mb`, Größe kb → 1), außen A, das mitwächst. von = Umriss in A, nach = Umriss, der das Bild deckt */
export function oeffnet(ctx, u, A, B, von, nach, { ma, mb = [960, 540], kb = 0.5, kA = 1.6, rand = null, breit = 6, misch = [0.02, 0.3], e = q4(u), ueber = null, ton = null } = {}) {
  const outline = von.map(([x, y], i) => [mix(x, nach[i][0], e), mix(y, nach[i][1], e)]);
  const mitte = (q) => [(Math.min(...q.map((p) => p[0])) + Math.max(...q.map((p) => p[0]))) / 2, (Math.min(...q.map((p) => p[1])) + Math.max(...q.map((p) => p[1]))) / 2];
  const m = mitte(outline); const start = ma ?? mitte(von);
  legt(ctx, A, start, m, mix(1, kA, e));
  if (u > misch[0]) {
    const a = s2(lin(...misch, u));
    drin(ctx, outline, (c) => { if (ton) { c.save(); c.globalAlpha *= a; c.fillStyle = ton; c.fillRect(0, 0, W, H); c.restore(); } legt(c, B, mb, [mix(m[0], mb[0], e), mix(m[1], mb[1], e)], mix(kb, 1, e), ton ? s2(lin(misch[1], misch[1] + 0.4, u)) : a); });
  }
  if (rand && u > 0.01) { ctx.save(); ctx.globalAlpha *= Math.min(1, u * 8) * (1 - s2(lin(0.8, 1, u))); strich(ctx, [...outline, outline[0]], rand, breit * mix(1, 4, e)); ctx.restore(); }
  ueber?.(outline, m, e);
}
/** A schrumpft in ein Ding in B: außen B (das von kB auf 1 zurückgeht), innen A. von = Umriss, der das Bild deckt, nach = Umriss des Dings */
export function schrumpft(ctx, u, A, B, von, nach, { kB = 1.5, rand = null, breit = 6, aus = [0.62, 0.96], e = q4(u), mb = null, ka = null } = {}) {
  const outline = von.map(([x, y], i) => [mix(x, nach[i][0], e), mix(y, nach[i][1], e)]);
  const box = (q) => { const [xs, ys] = [0, 1].map((k) => q.map((p) => p[k])); return [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)]; };
  const [n, o] = [box(nach), box(outline)];
  const [mn, mo] = [[(n[0] + n[1]) / 2, (n[2] + n[3]) / 2], [(o[0] + o[1]) / 2, (o[2] + o[3]) / 2]];
  legt(ctx, B, mb ?? mn, mb ? [mix(mb[0] + (mo[0] - mn[0]) * 0, mb[0], e), mb[1]] : mo, mix(kB, 1, e));
  const a = 1 - s2(lin(...aus, u));
  if (a > 0.004) drin(ctx, outline, (c) => legt(c, A, [960, 540], mo, ka ?? Math.max(Math.min(1, (o[1] - o[0]) / W), Math.min(1, (o[3] - o[2]) / H)) * (1 + 0.35 * s2(lin(0, 0.35, e))), a));
  if (rand) { ctx.save(); ctx.globalAlpha *= Math.min(1, u * 8) * (1 - s2(lin(0.82, 1, u))); strich(ctx, [...outline, outline[0]], rand, breit); ctx.restore(); }
}
/** B liegt hinter einer wandernden Lichtkante: alles auf der einen Seite von y (oder x) ist schon B */
export function kante(ctx, A, B, pos, { quer = false, seite = 1, farbe = TAG.licht, breit = 120, a = 1, legA = null, legB = null } = {}) {
  if (legA) legA(ctx, A); else legt(ctx, A, [0, 0], [0, 0]);
  const flach = quer ? rect(seite > 0 ? -20 : pos, -20, seite > 0 ? pos + 20 : W + 40 - pos, H + 40) : rect(-20, seite > 0 ? -20 : pos, W + 40, seite > 0 ? pos + 20 : H + 40 - pos);
  drin(ctx, flach, (c) => (legB ? legB(c, B) : legt(c, B, [0, 0], [0, 0])));
  if (breit > 0 && pos > -breit && pos < (quer ? W : H) + breit) for (const d of [-1, 1]) { const b = d === seite ? breit * 0.55 : breit; form(ctx, quer ? rect(d > 0 ? pos : pos - b, -20, b, H + 40) : rect(-20, d > 0 ? pos : pos - b, W + 40, b), null, quer ? sh(pos, 0, pos + d * b, 0, farbe, 0.95 * a) : sh(0, pos, 0, pos + d * b, farbe, 0.95 * a)); }
}
export const VOLL = [[-60, -60], [W + 60, -60], [W + 60, H + 60], [-60, H + 60]];
export const kreisum = (x, y, r, n = 48) => circlePts(x, y, r, n);

// ══ Der Ring: die Superintelligenz, die abhebt ══
/** Cyan-Ring mit goldenem Punkt. offen = Lücke in Radiant, winkel = Mitte der Lücke, punkt 0..1, hoerer 0..1 = ein goldener Hörer statt des Punkts, der abgehoben wird */
export function ringS(ctx, x, y, r, { offen = 0, winkel = -Math.PI / 2, punkt = 1, hoerer = null, licht = 1, dick = 0.13, a = 1, matt = 0, t = 0 } = {}) {
  if (a <= 0.004 || r < 0.4) return;
  ctx.save(); ctx.globalAlpha *= a;
  const w = Math.max(1, r * dick);
  const bogen = () => { ctx.beginPath(); if (offen) ctx.arc(x, y, r, winkel + offen / 2, winkel - offen / 2 + 2 * Math.PI); else ctx.arc(x, y, r, 0, 7); };
  ctx.lineCap = 'round';
  if (r > 16 && licht > 0) halo(ctx, x, y, r * 2.1, P.c2, 0.34 * licht);
  ctx.strokeStyle = matt ? mixHex(P.c2, P.c4, 0.6) : P.c2; ctx.lineWidth = w; bogen(); ctx.stroke();
  if (r > 7) { ctx.strokeStyle = matt ? P.c3 : P.c0; ctx.lineWidth = w * 0.42; bogen(); ctx.stroke(); }
  if (hoerer !== null) hoererG(ctx, x, y + 0.1 * r, r * 0.95, hoerer, t);
  else if (punkt > 0) { const p = r * 0.3 * punkt; if (r > 9) halo(ctx, x, y, r * 0.95, P.g2, 0.6 * punkt); ctx.fillStyle = P.g2; ctx.beginPath(); ctx.arc(x, y, Math.max(0.9, p), 0, 7); ctx.fill(); if (r > 9) { ctx.fillStyle = P.g0; ctx.beginPath(); ctx.arc(x - p * 0.2, y - p * 0.25, p * 0.5, 0, 7); ctx.fill(); } }
  ctx.restore();
}
/** Telefonhörer, golden: w = Länge. ab 0..1 = abgehoben (kippt hoch) */
export function hoererG(ctx, x, y, w, ab = 1, t = 0, farbe = ['#e9b04a', '#fff0b8', '#8a5422']) {
  scaled(ctx, x, y - 0.12 * w * ab, w / 200, (c) => {
    form(c, (q) => { q.moveTo(-100, 34); q.bezierCurveTo(-112, -50, -60, -66, 0, -66); q.bezierCurveTo(60, -66, 112, -50, 100, 34); q.bezierCurveTo(98, 48, 42, 48, 40, 30); q.bezierCurveTo(38, 2, 30, -16, 0, -16); q.bezierCurveTo(-30, -16, -38, 2, -40, 30); q.bezierCurveTo(-42, 48, -98, 48, -100, 34); q.closePath(); }, farbe[0], sh(-60, -80, 0, 0, farbe[1], 0.9), sh(60, 60, 10, -10, farbe[2], 0.8));
  }, -0.5 * ab + 0.03 * Math.sin(t * 9) * ab);
}

// ══ Dinge ══
/** Ein kleines Haus aus der Ferne: Giebel mit Lichtkante. b = Breite in px */
export function haeuschen(c, x, y, b, { hoch = 0.7, giebel = 0.45, farbe = '#33244c', licht = '#ffcf8a', nach = 1, dach = '#241a3c', fenster = 0, stark = 0.9 } = {}) {
  const h = b * hoch; const g = b * giebel;
  form(c, [[x - b / 2, y], [x - b / 2, y - h], [x, y - h - g], [x + b / 2, y - h], [x + b / 2, y]], farbe, sh(x + nach * b * 0.52, y, x + nach * b * 0.05, y, licht, stark));
  if (b > 9) form(c, [[x - b * 0.58, y - h + b * 0.05], [x, y - h - g - b * 0.03], [x + b * 0.58, y - h + b * 0.05], [x + b * 0.5, y - h - b * 0.06], [x, y - h - g - b * 0.14], [x - b * 0.5, y - h - b * 0.06]], dach, sh(x + nach * b * 0.6, y - h - g, x - nach * b * 0.1, y - h, licht, stark));
  if (fenster && b > 14) { c.fillStyle = '#1a1230'; c.fillRect(x - b * 0.24, y - h * 0.72, b * 0.17, h * 0.36); c.fillRect(x + b * 0.08, y - h * 0.72, b * 0.17, h * 0.36); }
}
/** Baum: runde Krone aus drei Ballen */
export function baumS(c, x, y, h, { farbe = '#2b2145', licht = '#e9a070', nach = 1, seed = 0, stamm = '#1a1230' } = {}) {
  const random = prng(900 + seed);
  form(c, [[x - 0.035 * h, y], [x - 0.02 * h, y - 0.5 * h], [x + 0.02 * h, y - 0.5 * h], [x + 0.04 * h, y]], stamm, sh(x + nach * 0.05 * h, 0, x, 0, licht, 0.6));
  const krone = Array.from({ length: 14 }, (_, i) => { const a = (i / 14) * 2 * Math.PI; const r = (0.27 + 0.05 * random() + 0.03 * Math.sin(i * 2.4)) * h; return [x + r * Math.cos(a) * 0.92, y - 0.66 * h + r * Math.sin(a)]; });
  form(c, (q) => blob(q, krone), farbe, orb(x + nach * 0.18 * h, y - 0.8 * h, 0.34 * h, licht, 0.85), sh(x - nach * 0.3 * h, y - 0.4 * h, x, y - 0.6 * h, mixHex(farbe, '#0a0820', 0.6), 0.8));
  for (let i = 0; i < 9; i++) { const [a, r] = [6.28 * random(), 0.2 * h * random()]; form(c, (q) => q.ellipse(x + r * Math.cos(a), y - 0.68 * h + r * Math.sin(a), 0.045 * h, 0.028 * h, a, 0, 7), rgba(i % 2 ? licht : '#0d0a22', 0.22)); }
}
/** Himmel im Anbruch oder Abend: Fläche mit Lichtquelle [lx, ly] und waagerechter Glut auf Höhe yh */
export const himmelS = (key, stops, { yh = 700, lx = 960, h = H + 80, w = W + 160, stark = 0.75, breit = 900, hoch = 300, boden = 0.1 } = {}) => memo(`s8 himmel ${key}`, () => plate(w, h, (px, py) => { const [x, y] = [px - 80, py - 40]; const d = Math.max(0, yh - y); return boden + 0.38 * Math.exp(-d / (hoch * 1.35)) + stark * Math.exp(-((Math.hypot((x - lx) / breit, d / hoch)) ** 1.5)) * 0.62; }, stops, { grain: 0.34 }));
export const legtHimmel = (c, bild) => c.drawImage(bild, -80, -40);
/** Weiche Wolkenbänke, von unten beleuchtet */
export function wolken(c, seed, { y0 = 120, y1 = 560, n = 9, licht = '#ffbf8a', dunkel = '#4a3262', a = 0.7, x0 = -100, x1 = 2020 } = {}) {
  const random = prng(seed);
  for (let i = 0; i < n; i++) {
    const v = i / Math.max(1, n - 1); const y = mix(y0, y1, v) + 26 * (random() - 0.5); const x = mix(x0, x1, random()); const l = mix(520, 260, v) * (0.7 + 0.7 * random()); const d = mix(34, 12, v);
    c.save(); c.globalAlpha *= a * (0.55 + 0.45 * random());
    form(c, (q) => blob(q, [[x - l / 2, y], [x - l * 0.3, y - d * 0.8], [x - l * 0.08, y - d * 0.55], [x + l * 0.12, y - d], [x + l * 0.34, y - d * 0.4], [x + l / 2, y], [x + l * 0.2, y + d * 0.35], [x - l * 0.2, y + d * 0.35]]), dunkel, sh(0, y + d * 0.5, 0, y - d * 0.7, licht, 0.95));
    c.restore();
  }
}
/** Holzbrett oder Balken mit Lichtkante */
export const brett = (c, x, y, w, h, { ton = ['#6b4632', '#e6b176', '#33201f'], nach = 1 } = {}) => form(c, rect(x, y, w, h), ton[0], sh(0, y - 2, 0, y + h * 0.7, ton[1], 0.85), sh(nach > 0 ? x : x + w, 0, nach > 0 ? x + w * 0.4 : x + w * 0.6, 0, ton[2], 0.7));
/** Schild mit Schrift: dunkle Tafel mit Goldrand */
export function tafelS(c, x, y, text, size, { farbe = '#1b1430', rand = '#c98f4c', schrift = P.g1, weight = 700, sp = 0.1, w = null, h = null } = {}) {
  const b = w ?? widthOf(c, text, { size, font: 'sans', weight, sp: size * sp }) + size * 1.4; const k = h ?? size * 1.9;
  form(c, (q) => q.roundRect(x - b / 2, y - k / 2, b, k, size * 0.18), rand, sh(x - b / 2, y - k / 2, x + b / 3, y + k / 2, '#ffe2a4', 0.8), sh(x + b / 2, y + k / 2, x, y, '#5a3420', 0.7));
  form(c, (q) => q.roundRect(x - b / 2 + size * 0.12, y - k / 2 + size * 0.12, b - size * 0.24, k - size * 0.24, size * 0.1), farbe, sh(x, y - k, x, y + k * 0.2, mixHex(farbe, '#8a6a8c', 0.5), 0.6));
  type(c, text, x, y + size * 0.355, { size, font: 'sans', weight, sp: size * sp, align: 'center', color: schrift });
  return b;
}
/** Spiralkabel: Punkte entlang einer Linie mit Windungen */
export function wendel(line, r, n, phase = 0) {
  const out = []; const m = line.length - 1;
  for (let i = 0; i <= n * 10; i++) { const u = i / (n * 10); const f = u * m; const k = Math.min(m - 1, Math.floor(f)); const v = f - k; const [a, b] = [line[k], line[k + 1]]; const [dx, dy] = [b[0] - a[0], b[1] - a[1]]; const l = Math.hypot(dx, dy) || 1; const w = (i / 10) * 2 * Math.PI + phase; out.push([mix(a[0], b[0], v) + r * (Math.sin(w) * (-dy / l) + 0.7 * Math.cos(w) * (dx / l)), mix(a[1], b[1], v) + r * (Math.sin(w) * (dx / l) + 0.7 * Math.cos(w) * (dy / l))]); }
  return out;
}
/** Vorhanghälften aus Samt. auf 0..1 = offen, B = Breite der Öffnung (Mitte 960), y0..y1 */
export function samt(c, auf, t, { b = 1920, y0 = -40, y1 = H + 60, rest = 0.075, ton = ['#7c2f4c', '#f0a07c', '#2c1130'], seite = null } = {}) {
  const n = 9;
  for (const side of seite ? [seite] : [-1, 1]) {
    const breite = mix(b / 2 + 14, b * rest, auf); const x0 = 960 + side * (b / 2 + 10);
    for (let i = n - 1; i >= 0; i--) {
      const [u0, u1] = [i / n, (i + 1.25) / n]; const welle = (v) => 5 * Math.sin(t * 1.1 + i * 1.7 + v * 3) * (0.3 + auf);
      const X = (u, v) => x0 - side * breite * (u + 0.05 * auf * Math.sin(v * 2.6) * u) + welle(v);
      const pts = [...Array.from({ length: 6 }, (_, k) => [X(u0, k / 5), mix(y0, y1, k / 5)]), ...Array.from({ length: 6 }, (_, k) => [X(Math.min(u1, 1 + 0.02), 1 - k / 5), mix(y1, y0, k / 5)])];
      const [xa, xb] = [X(u0, 0.5), X(u1, 0.5)];
      form(c, pts, ton[0], sh(xb, 0, mix(xa, xb, 0.35), 0, ton[1], 0.62), sh(xa, 0, mix(xa, xb, 0.55), 0, ton[2], 0.95));
    }
  }
}
/** Neue Leute */
export const FRAU = { look: dress(['#7d5470', '#ffd9b0', '#33203c'], 'light', { hair: '#33211f', jaw: 0.9 }), hair: 'bob' };
export const AMT = { look: dress(['#5a6274', '#ffe0ae', '#262b3c'], 'tan', { hair: '#2a1d20' }), hair: 'short' };
export const du = { look: WHO.du.look, hair: WHO.du.hair };
export { c3i, c3o, spline };
