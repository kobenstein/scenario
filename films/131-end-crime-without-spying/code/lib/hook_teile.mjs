// Kulissen und Verwandlungen des Hooks (scenes/hook.mjs). Alles, was auch andere Stationen brauchen, liegt in f131_teile.mjs.
import {
  art, blob, canvas, circlePts, clamp, flatLook, form, H, halo, lin, memo, mix, mixHex, orb, osc, P, personF, personS, plate, prng, rgba, s2, scaled, sh, spline, stage, STRIDE, type, W, withUnit,
} from '../../../../bausatz/index.mjs';
import { board, hand, makeThing, POSE, space } from '../../../../bausatz/hands.mjs';
import { blase, strich, zipfel } from './f131_teile.mjs';

export const RAD = Math.PI / 180;
export const rect = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
/** Stufen für Farben, die sich mit der Zeit ändern */
export const st = (u, n = 8) => Math.round(clamp(u) * n) / n;
/** Malt draw(c) nur innerhalb einer Punktliste */
export function innen(ctx, points, draw) {
  ctx.save();
  ctx.beginPath();
  points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.clip();
  draw(ctx);
  ctx.restore();
}
/** Mit Deckkraft a, einmal für alles, was draw malt (nur für flache Einzelteile) */
export function blass(ctx, a, draw) {
  if (a <= 0.004) return;
  ctx.save();
  ctx.globalAlpha *= clamp(a);
  draw(ctx);
  ctx.restore();
}
/** Bildschirm so verschieben und vergrößern, dass Punkt [ax, ay] auf [bx, by] liegt, k-fach groß */
export function sicht(ctx, [ax, ay], [bx, by], k, draw, rot = 0) {
  ctx.save();
  ctx.translate(bx, by);
  ctx.rotate(rot);
  ctx.scale(k, k);
  ctx.translate(-ax, -ay);
  withUnit(k, () => draw(ctx));
  ctx.restore();
}

/** Was sich nicht mehr bewegt, wird einmal in voller Größe gemalt und liegt dann als fertiges Bild da */
export const standbild = (ctx, key, draw) => ctx.drawImage(art(`f131 stand ${key}`, W, H, draw), 0, 0);
/** Geworfener Schatten: fig(c) malt die Figur flach, 1000 hoch, Füße bei 0. Er läuft vom Fuß (x, y) um [dx, dy] px, h = Körperhöhe in px */
export function wurf(ctx, x, y, h, [dx, dy], fig, a = 1) {
  if (a <= 0.004) return;
  ctx.save();
  ctx.globalAlpha *= a;
  ctx.transform(h / 1000, 0, -dx / 1000, -dy / 1000, x, y);
  fig(ctx);
  ctx.restore();
}

// ── Nacht ──
/** Nachthimmel als Fläche, hell bei [lx, ly] */
export const himmel = (key, w, h, [lx, ly], stark = 0.5, stops = [[0, '#060a26'], [0.4, '#0f1a55'], [0.75, '#23409c'], [1, '#4f78d6']]) => memo(`f131 himmel ${key}`, () => plate(w, h, (x, y) => 0.12 + stark * Math.exp(-((Math.hypot((x - lx) * 0.75, y - ly) / 760) ** 1.6)) + 0.16 * (y / h), stops, { grain: 0.3 }));
export const sterne = (ctx, t, count, h, seed = 3, w = W) => {
  const random = prng(seed);
  for (let i = 0; i < count; i++) {
    const [x, y, r] = [random() * w, random() * h, 1.2 + 2 * random() ** 3];
    ctx.fillStyle = rgba('#cfe0ff', 0.35 + 0.35 * random() + 0.18 * Math.sin(t * (0.6 + random()) + i));
    ctx.beginPath();
    ctx.arc(x, y, r, 0, 7);
    ctx.fill();
  }
};

// ── H.02: das Telefon in deiner Hand ──
const [LANG, BREIT] = [860, 420];
const telefon = (face) => makeThing({ long: LANG, hold: [0, 0] }, (c, { tilt, turn, light, shade }) => board(c, space({ tilt, turn }), [LANG, BREIT, 44], { corner: 54, colours: ['#1b2454', '#7f95e6', '#0a1030'], light, shade, face })).held();
/** Deine Hand mit dem Telefon. bild(q) malt den Bildschirm: Ursprung in seiner Mitte, 380 × 800, aufrecht */
export function handMitTelefon(ctx, x, y, size, bild, options = {}) {
  hand(ctx, x, y, size, {
    pose: POSE.phone, roll: -50, l: 0.15, r: 0.35, top: 0.2, shade: 0.8, ...options,
    holds: telefon((q) => {
      q.save();
      q.rotate(90 * RAD);
      form(q, (c) => c.roundRect(-190, -406, 380, 812, 40), '#0c1440');
      bild(q);
      q.restore();
    }),
  });
}

// ── H.03 / H.04: der Schatten als Teppichrolle ──
export const SAMT = { hell: '#8a78e0', grund: '#35288a', dunkel: '#120d3a' };
/** Eine Rolle aus Schatten von a nach b, Radius r. dreh = Umdrehungen (die Spirale am Ende läuft mit). licht: Farbe der Kante */
export function rolle(ctx, [ax, ay], [bx, by], r, { dreh = 0, licht = SAMT.hell, ende = 0.42, rb = r, ton = null } = {}) {
  const angle = Math.atan2(by - ay, bx - ax);
  const long = Math.hypot(bx - ax, by - ay);
  const oben = Math.cos(angle) < 0 ? -1 : 1; // das Licht kommt immer von oben
  const [grund, dunkel] = ton ? [ton[0], ton[2]] : [SAMT.grund, SAMT.dunkel];
  ctx.save();
  ctx.translate(ax, ay);
  ctx.rotate(angle);
  scaled(ctx, 0, 0, 1, (c) => {
    const flat = ende;
    const body = [...circlePts(0, 0, 1, 40).map(([x, y]) => [x * r * flat, y * r]).filter(([x]) => x <= 0).sort((p, q) => p[1] - q[1]), ...circlePts(0, 0, 1, 40).map(([x, y]) => [long + x * rb * flat, y * rb]).filter(([x]) => x >= long).sort((p, q) => q[1] - p[1])];
    form(c, body, grund, sh(0, -r * oben, 0, -r * 0.1 * oben, licht, 0.85), sh(0, r * oben, 0, -r * 0.35 * oben, dunkel, 0.95));
    // das offene Ende: eine Spirale
    form(c, (q) => q.ellipse(0, 0, r * flat, r, 0, 0, 7), dunkel, orb(-r * 0.1, -r * 0.4, r * 1.1, grund, 0.9));
    const turns = 3.2;
    const spiral = Array.from({ length: 70 }, (_, i) => { const u = i / 69; const a = (u * turns + dreh) * 2 * Math.PI; return [Math.cos(a) * r * 0.94 * (1 - u * 0.93) * flat, Math.sin(a) * r * 0.94 * (1 - u * 0.93)]; });
    strich(c, spiral, rgba(licht, 0.85), Math.max(1.6, r * 0.05));
  });
  ctx.restore();
}

/** Ein Leuchtstreifen, der im Korn ausläuft: Rechteck von oben nach unten */
export function streif(ctx, points, colour, a) {
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  form(ctx, points, null, sh(...points[0], ...points[2], colour, a, 1.2));
  ctx.restore();
}

// ── H.05 bis H.08: die Stadt aus Samt ──
const FLUSS = spline([[-3.4, 60], [-3.2, 26], [-4.2, 17], [-0.4, 11.5], [2.6, 7.2], [0.4, 3.2], [-1.4, 0.2], [-1.2, -6]], 90);
const flussNah = (x, z) => Math.min(...FLUSS.map(([px, pz]) => Math.hypot(px - x, (pz - z) * 0.9)));
const BLOCKS = (() => {
  const random = prng(77);
  const list = [];
  for (let iz = 0; iz < 17; iz++) for (let ix = -9; ix < 15; ix++) {
    const [x, z] = [ix * 2.7 + 0.5 * random(), 0.6 + iz * 2.5 + 0.5 * random()];
    const near = flussNah(x + 0.9, z + 0.8);
    const [w, d, high, pick, lampen] = [1.7 + 0.55 * random(), 1.5 + 0.5 * random(), 0.8 + 3.1 * random() ** 1.5 + (iz > 6 ? 3.2 * random() ** 3 : 0), random(), random()];
    if (near < 1.75) continue;
    list.push({ x, z, w, d, high: near < 3 ? Math.min(high, 1.7) : high, pick, lampen, near });
  }
  return list.sort((a, b) => b.z - a.z);
})();
const SAMTE = [['#33297c', '#6a5ac8', '#17113f'], ['#2a3182', '#5b72d6', '#131743'], ['#46297a', '#8a5cc0', '#1e1040'], ['#262a6e', '#4c5ec0', '#11133a']];
export const samtboden = () => memo('f131 samtboden', () => plate(1000, 900, (x, y) => 0.1 + 0.5 * (y / 900) ** 0.8 + 0.05 * Math.sin(x * 0.05 + y * 0.02), [[0, '#0d0c34'], [0.4, '#1c1755'], [1, '#3a2f8c']], { grain: 0.35, seed: 51 }));
/**
 * Die Stadt in der Kamera S: steht(z) 0..1 = wie weit die Häuser dort aufgestanden sind, gold 0..1 = wie weit der Fluss gelaufen ist, kante = bis zu welchem Z der Teppich liegt
 */
export function stadt(ctx, S, { steht = () => 1, gold = 0, kante = 90, t = 0, still = 1, teil = null } = {}) {
  const horizon = Math.max(S.yh + 2, S.Y(0, kante));
  if (horizon < H && teil !== 'oben') {
    ctx.save();
    ctx.beginPath();
    ctx.rect(-60, horizon, W + 120, H + 60 - horizon);
    ctx.clip();
    ctx.drawImage(samtboden(), -60, S.yh, W + 120, Math.max(200, H + 60 - S.yh));
    ctx.restore();
  }
  // der Fluss: ohne Quelle, ohne Ende
  if (gold > 0 && teil !== 'oben') {
    const last = Math.max(2, Math.round(gold * FLUSS.length));
    const line = FLUSS.slice(0, last).filter(([, z]) => z > 0.5 - S.d);
    const side = (shift) => line.map(([x, z], i) => { const [nx, nz] = line[Math.min(line.length - 1, i + 1)]; const l = Math.hypot(nx - x, nz - z) || 1; const wide = shift * (1 + 0.08 * Math.sin(i * 0.9 + t * 2)); return S.pt(x + ((z - nz) / l) * wide, 0, Math.max(0.4 - S.d, z + ((nx - x) / l) * wide)); });
    if (line.length > 2) {
      const [bx, by] = [960, S.yh];
      form(ctx, [...side(-0.92), ...side(0.92).toReversed()], '#d98a2c', sh(bx, by + 60, bx, H + 100, '#ffd067', 0.55));
      form(ctx, [...side(-0.62), ...side(0.62).toReversed()], P.g2, sh(bx, by, bx, H, '#fff0b0', 0.7));
      for (let k = 0; k < 7; k++) { // Glanz läuft mit
        const lane = -0.42 + 0.14 * k;
        const glints = side(lane);
        for (let i = 0; i < glints.length - 4; i++) if ((((i + k * 5 - t * 13) % 17) + 17) % 17 < 3.4) strich(ctx, glints.slice(i, i + 3), rgba('#fffbe0', 0.7), clamp(S.k(line[i][1]) * 0.05, 1, 7));
      }
      for (let i = 4; i < line.length; i += 9) { const [x, z] = line[i]; halo(ctx, ...S.pt(x, 0, z), S.k(z) * 2.7, P.amber, 0.34, { flat: 0.42 }); }
    }
  }
  if (teil === 'unten') return;
  for (const { x, z, w, d, high, pick, lampen, near } of BLOCKS) {
    const up = steht(z);
    if (up < 0.02 || z < 0.7 - S.d || z > kante) continue;
    const k = S.k(z);
    if (Math.max(S.X(x + w, z), S.X(x + w, z + d)) < -80 || Math.min(S.X(x, z), S.X(x, z + d)) > W + 80) continue;
    const y = high * up;
    const [base, lit, dark] = SAMTE[Math.floor(pick * 4)];
    const p = (px, py, pz) => S.pt(px, py, pz);
    const centre = x + w / 2 < S.x;
    const warm = gold > 0 && near < 4.6 ? st(clamp((gold * FLUSS.length - FLUSS.findIndex(([, fz]) => fz < z)) / 9) * clamp((4.8 - near) / 2.6), 8) : 0;
    const sx = centre ? x + w : x;
    const fein = k > 27; // weit hinten sieht man die Schattierung der schmalen Seiten nicht
    const winzig = k < 17;
    const glut = (path, from, to, a) => { if (warm) form(ctx, path, null, sh(...from, ...to, '#f0a040', a * warm)); };
    const side = [p(sx, 0, z), p(sx, y, z), p(sx, y, z + d), p(sx, 0, z + d)];
    form(ctx, side, fein || !warm ? dark : mixHex(dark, '#8a5230', 0.5 * warm), fein && sh(...p(sx, 0, z + d / 2), ...p(sx, y * 0.9, z + d / 2), base, 0.3));
    if (fein) glut(side, p(sx, 0, z + d / 2), p(sx, y * 0.9, z + d / 2), 0.85);
    if (S.h > y) form(ctx, [p(x, y, z), p(x, y, z + d), p(x + w, y, z + d), p(x + w, y, z)], mixHex(base, lit, fein ? 0.55 : 0.75), fein && sh(...p(x, y, z + d), ...p(x + w * 0.7, y, z), lit, 0.8));
    const front = [p(x, 0, z), p(x, y, z), p(x + w, y, z), p(x + w, 0, z)];
    form(ctx, front, winzig ? mixHex(base, lit, 0.3) : base, !winzig && sh(...p(x, y, z), ...p(x, y * 0.35, z), lit, 0.75), fein && sh(...p(x, 0, z), ...p(x, y * 0.6, z), dark, 0.75 * (1 - 0.7 * warm)));
    glut(front, p(x, 0, z), p(x, y * 0.6, z), 0.75);
    const dach = Math.floor(pick * 40) % 4;
    if (up > 0.5 && dach === 1 && high < 2.4) { // Giebeldach, damit es Häuser sind und keine Kisten
      const top = y + 0.62 * w * up;
      form(ctx, [p(x + w / 2, top, z), p(x + w / 2, top, z + d), p(sx, y, z + d), p(sx, y, z)], mixHex(base, dark, 0.35), sh(...p(x + w / 2, top, z + d / 2), ...p(sx, y, z + d / 2), lit, 0.6));
      form(ctx, [p(x, y, z), p(x + w / 2, top, z), p(x + w, y, z)], base, sh(...p(x + w * 0.2, top, z), ...p(x + w * 0.7, y, z), lit, 0.7));
    } else if (up > 0.5 && dach === 2 && high > 1.6) { // zurückgesetztes Obergeschoss
      const [x1, w1, y1] = [x + w * 0.2, w * 0.6, y + 0.55 * high * 0.5 * up];
      const s1 = centre ? x1 + w1 : x1;
      form(ctx, [p(s1, y, z + 0.3), p(s1, y1, z + 0.3), p(s1, y1, z + d), p(s1, y, z + d)], dark);
      if (S.h > y1) form(ctx, [p(x1, y1, z + 0.3), p(x1, y1, z + d), p(x1 + w1, y1, z + d), p(x1 + w1, y1, z + 0.3)], mixHex(base, lit, 0.7));
      form(ctx, [p(x1, y, z + 0.3), p(x1, y1, z + 0.3), p(x1 + w1, y1, z + 0.3), p(x1 + w1, y, z + 0.3)], base, sh(...p(x1, y1, z), ...p(x1, y, z), lit, 0.8));
    } else if (up > 0.5 && dach === 3 && k > 22) { // Wassertank
      const [tx, tr] = [x + w * 0.66, 0.24];
      for (const leg of [-0.16, 0.16]) strich(ctx, [p(tx + leg, y, z + 0.5), p(tx + leg, y + 0.34 * up, z + 0.5)], dark, Math.max(1.5, 0.05 * k));
      form(ctx, [p(tx - tr, y + 0.32 * up, z + 0.5), p(tx - tr, y + 0.8 * up, z + 0.5), p(tx, y + 1.02 * up, z + 0.5), p(tx + tr, y + 0.8 * up, z + 0.5), p(tx + tr, y + 0.32 * up, z + 0.5)], base, sh(...p(tx - tr, y + 0.6, z + 0.5), ...p(tx + tr * 0.6, y + 0.6, z + 0.5), lit, 0.9));
    }
    if (lampen > 0.35 && up > 0.8 && k > 26) { // ein paar Fenster
      const floors = Math.floor(high / 0.62);
      for (let row = 0; row < floors; row++) for (let col = 0; col < 3; col++) if ((row * 7 + col * 5 + Math.floor(pick * 40)) % 6 === 0) {
        const [a, b] = [p(x + w * (0.16 + col * 0.27), y * ((row + 0.72) / floors), z), p(x + w * (0.3 + col * 0.27), y * ((row + 0.34) / floors), z)];
        ctx.fillStyle = rgba('#ffce7a', 0.85 * still * clamp((up - 0.8) * 5));
        ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]);
      }
    }
  }
}
/** Der Laster, von der Seite, fährt nach rechts: x = hintere Kante, y = Boden, l = Länge, h = Höhe */
export function laster(ctx, x, y, l, h, { rad = 0, t = 0 } = {}) {
  void t;
  scaled(ctx, x, y, h / 1000, (c) => {
    const L = (l * 1000) / h;
    form(c, [[-30, 20], [L + 40, 20], [L - 60, 70], [60, 70]], '#0a0d2e');
    form(c, rect(20, -250, L - 60, 110), '#101638', sh(0, -250, 0, -150, '#2a3a80', 0.8));
    form(c, rect(330, -262, L - 960, 232), '#182a5e', sh(0, -262, 0, -120, '#3f5fae', 0.6), sh(0, -20, 0, -110, '#0a1034', 0.8));
    // Kasten
    form(c, (q) => q.roundRect(0, -1000, L - 640, 790, 26), '#27407f', sh(0, -1010, 0, -520, '#6f9ae6', 0.85), sh(0, -200, 0, -520, '#101c4c', 0.85), sh(L - 600, 0, L - 1100, 0, '#152458', 0.6));
    for (let k = 1; k < (L - 640) / 230; k++) form(c, rect(k * 230 - 5, -985, 10, 760), '#1c3170', sh(k * 230 - 8, 0, k * 230 + 8, 0, '#7ea6ea', 0.5));
    form(c, rect(0, -262, L - 640, 34), '#0f1840', sh(0, -266, 0, -226, '#4766b8', 0.8));
    form(c, (q) => q.roundRect(14, -360, 34, 70, 10), '#ffb648', orb(30, -325, 40, '#fff0b8', 0.8));
    form(c, rect(L - 640, -200, 620, 150), '#0d1338');
    // Fahrerhaus
    form(c, (q) => { q.moveTo(L - 600, -170); q.lineTo(L - 600, -880); q.quadraticCurveTo(L - 590, -920, L - 540, -920); q.lineTo(L - 250, -920); q.quadraticCurveTo(L - 190, -915, L - 160, -840); q.lineTo(L - 60, -560); q.quadraticCurveTo(L - 20, -530, L - 14, -470); q.lineTo(L, -170); q.closePath(); }, '#d08a3c', sh(0, -930, 0, -560, '#ffd48a', 0.85), sh(0, -160, 0, -520, '#6d3b24', 0.8));
    form(c, [[L - 470, -820], [L - 260, -820], [L - 130, -540], [L - 470, -540]], '#13235e', sh(L - 470, -820, L - 250, -600, '#5c86dc', 0.8));
    form(c, (q) => q.roundRect(L - 70, -340, 70, 90, 18), '#fff0b8');
    halo(c, L + 10, -295, 330, P.amber, 0.8);
    for (const wx of [230, 560, 890, L - 900, L - 330]) {
      form(c, (q) => q.arc(wx, -110, 128, 0, 7), '#070a24', sh(wx - 90, -230, wx, -110, '#26366f', 0.7));
      form(c, (q) => q.arc(wx, -110, 60, 0, 7), '#3c56a4', sh(wx - 50, -160, wx + 20, -90, '#9dbcf4', 0.8));
      for (let k = 0; k < 5; k++) { const a = rad / 128 + (k / 5) * 2 * Math.PI; form(c, (q) => q.arc(wx + 36 * Math.cos(a), -110 + 36 * Math.sin(a), 9, 0, 7), '#14205a'); }
    }
  });
}
/** Der Papierstreifen, der aus der Scheibe fällt: entlang einer Linie mit Breiten, u 0..1 = wie weit er da ist, mit Listenzeilen. flach 0..1: das untere Ende liegt schon als Fahrbahn, ohne Zeilen und ohne dunkles Ende */
export function listenband(ctx, points, widths, { u = 1, farbe = ['#efe3c8', '#fffaf0', '#a3926f'], tinte = '#4b4685', zeilen = 26, tinteA = 1, flach = 0 } = {}) {
  const line = spline(points, 60);
  const last = Math.max(2, Math.round(clamp(u) * 60));
  const wide = (i) => { const p = (i / 60) * (widths.length - 1); const a = Math.floor(Math.min(p, widths.length - 1.001)); return mix(widths[a], widths[a + 1], p - a); };
  const edge = (side) => line.slice(0, last + 1).map(([x, y], i) => { const [nx, ny] = line[Math.min(60, i + 1)]; const [px, py] = line[Math.max(0, i - 1)]; const l = Math.hypot(nx - px, ny - py) || 1; return [x + (side * wide(i) * (ny - py)) / l / 2, y - (side * wide(i) * (nx - px)) / l / 2]; });
  const [a, b] = [edge(-1), edge(1)];
  form(ctx, [...a, ...b.toReversed()], farbe[0], sh(...b[0], mix(a[0][0], b[0][0], 0.2), mix(a[0][1], b[0][1], 0.2), farbe[1], 0.7), sh(...a[last], ...b[Math.max(0, last - 12)], farbe[2], 0.4 * (1 - flach)));
  for (let k = 1; k < zeilen; k++) {
    const i = Math.round((k / zeilen) * 60);
    if (i >= last || (flach && i > 47)) break;
    const teile = [[0.12, 0.2], [0.27, 0.46 + 0.1 * Math.sin(k * 2.7)], [0.62, 0.8 + 0.08 * Math.sin(k * 4.1)]]; // Punkt der Aufzählung, zwei Wörter
    for (const [n, m] of teile) strich(ctx, [[mix(a[i][0], b[i][0], n), mix(a[i][1], b[i][1], n)], [mix(a[i][0], b[i][0], m), mix(a[i][1], b[i][1], m)]], rgba(tinte, tinteA), clamp(wide(i) * 0.05, 1.5, 8));
  }
  return { ende: line[last], breite: wide(last) };
}
/** Loses Tuch, das durch die Luft taumelt: size = Breite. enden: die beiden gelösten Zipfel. glatt 0..1: es strafft sich zum Rechteck, `hoch` mal so hoch wie breit */
export function fetzen(ctx, x, y, size, rot, t, { a = 1, enden = 1, glatt = 0, hoch = 0.4 } = {}) {
  ctx.save();
  ctx.globalAlpha *= a;
  scaled(ctx, x, y, size / 1000, (c) => {
    const w = (k, amount) => amount * (1 - 0.75 * glatt) * Math.sin(t * 5.2 + k * 1.3);
    const straff = (points, side) => points.map(([px, py], i) => [mix(px, side * (i * 200 - 500), glatt), mix(py, side * -500 * hoch, glatt) + (glatt ? 9 * glatt * Math.sin(i * 1.7 + side + t * 1.6) : 0), ...(i === 0 || i === 5 ? [1] : [])]);
    const top = straff([[-500, -150 + w(0, 34)], [-330, -250 + w(1, 40)], [-120, -205 + w(2, 44)], [120, -285 + w(3, 40)], [350, -205 + w(4, 44)], [500, -240 + w(5, 34)]], 1);
    const low = straff([[520, 60 + w(5.4, 36)], [360, 215 + w(4.6, 44)], [130, 160 + w(3.4, 50)], [-110, 270 + w(2.3, 44)], [-320, 200 + w(1.4, 44)], [-470, 235 + w(0.3, 36)]], -1);
    const zipf = enden * (1 - s2(clamp(glatt * 1.25)));
    if (zipf > 0.03) for (const [ex, ey, angle, seed] of [[...top[0], 205, 1].toSpliced(2, 1), [...top[5], -28, 4].toSpliced(2, 1)]) zipfel(c, ex + (seed === 1 ? 24 : -14), ey + 30, 420 * zipf, angle, { t: t * 1.4, wind: 0.9, seed, breit: 120 * mix(0.4, 1, zipf) });
    const outline = [...top, ...low];
    form(c, (q) => blob(q, outline), '#eda928', sh(-420, -300, 80, 60, '#ffd45e', 0.85), sh(460, 330, 60, -20, '#b87418', 0.85));
    c.save();
    c.beginPath();
    blob(c, outline);
    c.clip();
    for (let k = 0; k < 5; k++) { // Falten von Kante zu Kante
      const [p, q] = [top[k + (k > 2 ? 1 : 0)], low[4 - k + (k > 2 ? 0 : 0)] ?? low[0]];
      const bend = 60 * Math.sin(k * 2.1 + t * 2.6);
      const line = spline([[p[0], p[1] - 20], [mix(p[0], q[0], 0.35) + bend, mix(p[1], q[1], 0.35)], [mix(p[0], q[0], 0.7) - bend * 0.7, mix(p[1], q[1], 0.7)], [q[0], q[1] + 20]], 18);
      const deep = 34 + 26 * Math.sin(k * 1.7 + 1);
      form(c, [...line, ...line.map(([lx, ly], i) => [lx + deep * Math.sin((i / 18) * Math.PI) + 8, ly]).toReversed()], '#b87418', sh(p[0] + deep + 20, 0, p[0] - 10, 0, '#d8942a', 0.7));
      form(c, [...line, ...line.map(([lx, ly], i) => [lx - 13 * Math.sin((i / 18) * Math.PI), ly]).toReversed()], rgba('#ffe28a', 0.85));
    }
    c.restore();
  }, rot);
  ctx.restore();
}

// ── H.13: ein Häuserblock genau von oben, Licht von links oben. 340 × 340, der Block selbst 300 × 300 in der Mitte ──
const DACH = [['#2a3d93', '#6f8fe6', '#101a4c'], ['#3a2d86', '#8a78e0', '#191046'], ['#235a86', '#6cc0e0', '#0c2442'], ['#323585', '#7c86dc', '#141646']];
export const block13 = (n, nah = false) => art(`f131 h13 block ${n % 8} ${nah}`, 340, 340, (c) => {
  const random = prng(130 + (n % 8));
  form(c, rect(34, 38, 300, 296), 'rgba(4,6,28,.55)');
  form(c, rect(20, 20, 300, 300), '#0d1440');
  const [cut, mid] = [110 + 70 * random(), 120 + 60 * random()];
  const roofs = [[20, 20, cut, mid], [20 + cut, 20, 300 - cut, mid * 0.8], [20, 20 + mid, cut * 0.8, 300 - mid], [20 + cut * 1.25, 20 + mid * 1.15, 300 - cut * 1.25, 300 - mid * 1.15]];
  roofs.forEach(([x, y, w, h], i) => {
    const [base, lit, dark] = DACH[(n + i * (1 + (n & 1))) % 4];
    const g = 5;
    form(c, rect(x + g + 7, y + g + 9, w - 2 * g, h - 2 * g), 'rgba(3,5,24,.6)');
    form(c, rect(x + g, y + g, w - 2 * g, h - 2 * g), dark, sh(x, y, x + w, y + h, lit, 0.55)); // die Attika
    form(c, rect(x + g + 7, y + g + 7, w - 2 * g - 14, h - 2 * g - 14), base, sh(x, y, x + w * 0.7, y + h * 0.7, lit, 0.7), sh(x + w, y + h, x + w * 0.45, y + h * 0.45, dark, 0.8));
    const [kx, ky] = [x + w * (0.3 + 0.35 * random()), y + h * (0.3 + 0.35 * random())];
    form(c, rect(kx + 6, ky + 8, 26, 20), 'rgba(3,5,24,.6)');
    if (i === n % 4) form(c, rect(kx, ky, 26, 20), '#e6a452', sh(kx, ky, kx + 26, ky + 20, '#ffe6a8', 0.8)); else form(c, rect(kx, ky, 26, 20), base, sh(kx - 4, ky - 4, kx + 22, ky + 16, lit, 0.95));
  });
}, nah ? 4 : 1.5);

// ── H.13 / H.14: das Gewebe ──
const FADEN = 96;
/** Ein Stück Garn, eine Zelle lang, waagrecht: gedreht, oben hell, unten dunkel */
const garn = (kind) => art(`f131 garn ${kind}`, FADEN, FADEN, (c) => {
  const [base, lit, dark] = [['#1f8fb4', '#a9f1ff', '#0b3d63'], ['#1a7ba6', '#8fe6ff', '#08335a']][kind];
  form(c, [[0, 6], [FADEN, 6], [FADEN, 90], [0, 90]], base, sh(0, 2, 0, 52, lit, 0.85), sh(0, 96, 0, 46, dark, 0.95));
  for (let k = -1; k < 5; k++) strich(c, [[k * 24, 88], [k * 24 + 30, 8]], rgba(dark, 0.42), 5);
}, 1);
/**
 * Garn über einem Raster. ox, oy = Bildpunkt der Kreuzung (0, 0), c = Abstand der Straßen in px, dick 0..1 = Fadenstärke, da(kind, i, along) → 0..1 ob der Faden dort schon liegt (kind 0 waagrecht: i = Zeile, along = Spalte)
 */
export function gewebe(ctx, { ox, oy, c, dick = 0.9, da, x0 = -20, y0 = -20, x1 = W + 20, y1 = H + 20, fest = false }) {
  const [i0, i1, j0, j1] = [Math.floor((x0 - ox) / c) - 1, Math.ceil((x1 - ox) / c) + 1, Math.floor((y0 - oy) / c) - 1, Math.ceil((y1 - oy) / c) + 1];
  const w = c * dick;
  const [across, along] = [garn(0), garn(1)];
  const put = (kind, i, j, share) => {
    const [x, y] = [ox + i * c, oy + j * c];
    if (kind === 0) ctx.drawImage(across, 0, 0, FADEN * share, FADEN, x - c / 2, y - w / 2, c * share + 0.6, w);
    else {
      ctx.save();
      ctx.transform(0, 1, -1, 0, x, y - c / 2);
      ctx.drawImage(along, 0, 0, FADEN * share, FADEN, 0, -w / 2, c * share + 0.6, w);
      ctx.restore();
    }
  };
  const lies = new Map();
  const read = (kind, i, j) => { const key = kind * 1e6 + (i + 500) * 1000 + (j + 500); if (!lies.has(key)) lies.set(key, clamp(kind ? da(1, i, j) : da(0, j, i))); return lies.get(key); };
  // fest: c bleibt gleich, dann liegen vier mal vier fertige Kreuzungen als ein Bild
  const fertig = new Set();
  if (fest) {
    const n = 4;
    const feld = art(`f131 gewebe ${c.toFixed(3)} ${dick}`, n * c + 2, n * c + 2, (q) => gewebe(q, { ox: c / 2, oy: c / 2, c, dick, da: (kind, line, along) => +(line >= -1 && line <= n && along >= -1 && along <= n), x0: 0, y0: 0, x1: n * c, y1: n * c }), 1);
    for (let j = Math.ceil(j0 / n) * n; j + n - 1 <= j1; j += n) for (let i = Math.ceil(i0 / n) * n; i + n - 1 <= i1; i += n) {
      let voll = true;
      for (let k = 0; k < n * n && voll; k++) { const [a, b] = [i + (k % n), j + Math.floor(k / n)]; voll = read(0, a, b) >= 1 && read(1, a, b) >= 1; }
      if (!voll) continue;
      for (let k = 0; k < n * n; k++) fertig.add((i + (k % n)) * 10000 + j + Math.floor(k / n));
      ctx.drawImage(feld, 0, 0, Math.ceil(n * c + 0.6), Math.ceil(n * c + 0.6), ox + (i - 0.5) * c, oy + (j - 0.5) * c, Math.ceil(n * c + 0.6), Math.ceil(n * c + 0.6));
    }
  }
  for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
    if (fertig.has(i * 10000 + j)) continue;
    const first = (i + j) & 1; // oben liegt immer abwechselnd der andere
    for (const kind of [1 - first, first]) { const share = read(kind, i, j); if (share > 0.01) put(kind, i, j, share); }
  }
}
/** Ring aus Cyan-Licht auf dem Boden, flach = Stauchung */
export function ring8(ctx, x, y, r, flach, a = 1, dick = 9) {
  if (a <= 0.01) return;
  halo(ctx, x, y, r * 1.75, P.c1, 0.55 * a, { flat: flach });
  ctx.save();
  ctx.globalAlpha *= a;
  form(ctx, (c) => { c.ellipse(x, y, r + dick / 2, (r + dick / 2) * flach, 0, 0, 7); c.ellipse(x, y, Math.max(0.1, r - dick / 2), Math.max(0.1, r - dick / 2) * flach, 0, 7, 0, true); }, '#8fe6ff', sh(x, y - r * flach, x, y + r * flach * 0.4, '#effdff', 0.8));
  ctx.restore();
}
