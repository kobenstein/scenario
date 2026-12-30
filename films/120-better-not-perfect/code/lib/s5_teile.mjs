// Film #120, station 5 "the mistake you can take back": what only this station draws.
// Station 6 uses these again, so their places and numbers are fixed:
//
//   hotelzimmer(ctx, t, { on, kappe, laptop })                the whole room of 5.12: bed, cap on the pillow, rain at the window, the captain on the edge of the bed. on 0..1 = the laptop is lit, kappe 0 = no cap. Places: ZIMMER (lap = corner of the laptop)
//   captain(ctx, x, y, h, { t, l, r, arms, bow, nod, flip })  only him, sitting, from the side: floor under his feet at y, h = his height standing up, look: KUEHL = lit by a screen
//   schirm(ctx, x, y, r, { auf: [a, b, c], text, wann, stock, griff, l, t })  the open umbrella made of the report (5.16): x, y = tip, r = half its width, auf = how far each panel is open, text = [[line, line], …] on the panels, wann = 0..1 per text. dach(dx, r) = how far below the tip the canopy lies
//   schirmZu(ctx, x, y, long, { rot, l, r })          the same umbrella furled: x, y = middle of the handle's bow (it hangs from there), long = length in px
//   staender(ctx, x, y, h, { schirm, l, r })          the umbrella stand: x, y = middle of its foot, schirm 0..1 = the umbrella is in it
//   autoVorn(ctx, x, y, w, { an, innen, fahrer, spiegel, t })  the car of 5.25 from the front: x, y = ground below its middle, w = width, an = headlights, innen = light of the dashboard, spiegel = the lit window in the glass (where: SPIEGEL), all 0..1
//   labor(ctx, x, w, { klappe, licht, spiegel, dunkel })  one lab of 5.31 from the front, from x on, w wide (960 = as in 5.31): klappe 0..1 = the hatch opens (1 = the slit, 26 x 250 px, middle (x + 440, 470)), dunkel 0..1 = night comes over it, spiegel = mirrored. Places: LABOR
//   laborSchnitt(ctx, t, { innen, aussen, klappe, dampf, ganz })  the lab of 5.22 cut open: machine, hatch, rain outside. Places: SCHNITT. nasseSpur = the wet footprints
//
// The mountain: gebirge / kartenblatt / fluglinie seen through sicht(FERN), kammY(x) = its ridge on screen, stapelreihe(j) = the same ridge made of paper stacks (5.17).
import {
  art, at, blob, circlePts, clamp, dress, flatLook, form, H, halo, limb, lin, memo, mix, mixHex, orb, orbIn, P, personS, plate, prng, rgba, rrPts, s2, scaled, sh, spline, type, W, widthOf, 
} from '../../../../bausatz/index.mjs';
import { WHO } from './f120_teile.mjs';

export const poly = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
export const ALL = poly(-40, -40, W + 80, H + 80);
export const veil = (ctx, colour, a) => { if (a > 0.003) form(ctx, ALL, rgba(colour, a)); };
/** Colour mixed in 16 steps, so the grain pictures stay few */
export const step = (a, b, u) => mixHex(a, b, Math.round(clamp(u) * 16) / 16);
export const PAPIER = ['#e9dfc8', '#fffaf0', '#8f87a6'];

/** Rain: thin slanted strokes, a pure function of t. n strokes, long px, slant = dx per dy, near = how fast */
export function regen(ctx, t, { n = 120, long = 60, slant = 0.12, speed = 1500, colour = '#9fb6e8', a = 0.35, thick = 2, seed = 1, box = [-60, -80, W + 120, H + 160] } = {}) {
  if (a <= 0) return;
  const random = prng(seed * 31 + 7);
  const [bx, by, bw, bh] = box;
  ctx.save();
  ctx.globalAlpha *= a;
  ctx.strokeStyle = colour;
  ctx.lineWidth = thick;
  ctx.lineCap = 'round';
  ctx.beginPath();
  for (let i = 0; i < n; i += 1) {
    const [rx, ry, rv, rl] = [random(), random(), random(), random()];
    const y = by + ((ry * bh + t * speed * (0.8 + 0.4 * rv)) % (bh + long)) - long;
    const len = long * (0.6 + 0.7 * rl);
    const x = bx + rx * bw - (y - by) * slant;
    ctx.moveTo(x, y);
    ctx.lineTo(x - len * slant, y + len);
  }
  ctx.stroke();
  ctx.restore();
}

/** Rings where drops hit wet ground. area = [x, y, w, h] */
export function ringe(ctx, t, { n = 26, area = [0, 800, W, 260], r = 34, colour = '#a9c2f2', a = 0.4, flat = 0.28, seed = 3 } = {}) {
  const random = prng(seed);
  ctx.save();
  ctx.lineWidth = 2;
  ctx.strokeStyle = colour;
  const base = ctx.globalAlpha;
  for (let i = 0; i < n; i += 1) {
    const [px, py, off, size] = [random(), random(), random(), random()];
    const life = (t * 1.1 + off) % 1;
    const near = 0.5 + py * 0.8;
    ctx.globalAlpha = base * a * (1 - life) * Math.min(1, life * 8);
    ctx.beginPath();
    ctx.ellipse(area[0] + px * area[2], area[1] + py * area[3], r * near * (0.4 + 0.6 * size) * (0.15 + life), r * near * flat * (0.4 + 0.6 * size) * (0.15 + life), 0, 0, 7);
    ctx.stroke();
  }
  ctx.restore();
}

// ── 5.01: two worlds on a ball ──
/** Something painted on a ball: lon in radians (0 = facing us) at height v (−1..1). draw(ctx) at its place, squeezed towards the rim. */
export function aufKugel(ctx, x, y, r, lon, v, draw) {
  const c = Math.cos(lon);
  if (c < 0.03) return;
  const wide = Math.sqrt(1 - v * v);
  ctx.save();
  ctx.globalAlpha *= lin(0.03, 0.3, c);
  ctx.translate(x + r * wide * Math.sin(lon), y + r * v);
  ctx.scale(Math.max(0.03, c), 1);
  draw(ctx);
  ctx.restore();
}
/** A word that runs round a ball, letter by letter */
export function wortAufKugel(ctx, text, x, y, r, turn, { size = 110, v = 0, color, edge }) {
  const widths = [...text].map((sign) => size * 0.5 * (sign === 'I' ? 0.56 : sign === 'M' ? 1.5 : sign === 'S' ? 0.95 : 1.12) + size * 0.03);
  const total = widths.reduce((a, b) => a + b, 0);
  let run = -total / 2;
  [...text].forEach((sign, i) => {
    const lon = (run + widths[i] / 2) / r + turn;
    run += widths[i];
    aufKugel(ctx, x, y, r, lon, v, (c) => {
      type(c, sign, 0, size * 0.33 + 3, { size, align: 'center', color: edge });
      type(c, sign, 0, size * 0.33, { size, align: 'center', color });
    });
  });
}
export function schloss(ctx, s) { // a golden padlock, s = width of its body
  const rim = limb([[-s * 0.3, -s * 0.32], [-s * 0.3, -s * 0.72], [0, -s * 0.98], [s * 0.3, -s * 0.72], [s * 0.3, -s * 0.32]], [s * 0.075, s * 0.075]);
  form(ctx, rim, P.g4, sh(-s * 0.42, 0, 0, 0, P.g1, 0.8));
  form(ctx, (q) => q.roundRect(-s / 2, -s * 0.36, s, s * 0.82, s * 0.12), P.g3, sh(-s * 0.5, -s * 0.4, s * 0.1, 0, P.g0, 0.85), sh(s * 0.55, s * 0.5, -s * 0.05, s * 0.1, P.g5, 0.8));
  form(ctx, circlePts(0, -s * 0.03, s * 0.095, 30), '#2a1a20');
  form(ctx, [[-s * 0.05, 0], [s * 0.05, 0], [s * 0.085, s * 0.25], [-s * 0.085, s * 0.25]], '#2a1a20');
}

// ── 5.03: posters ──
const PW = 640;
const PH = 760;
export const plakat = (kind, i) => art(`plakat ${kind} ${i}`, PW, PH, (c) => {
  const hell = kind === 'hell';
  const [sky, glow, far, mid, near] = hell ? ['#f2a457', '#fff0b8', '#e98f5b', '#4f9a8a', '#1f5f66'] : ['#1c1440', '#6b4c9a', '#251a4e', '#140f33', '#080718'];
  form(c, poly(0, 0, PW, PH), sky, sh(0, 0, 0, PH * 0.8, hell ? '#f6c56f' : '#0a0826', 0.8), orb(PW * 0.5, 330, 430, glow, hell ? 0.95 : 0.7));
  const [sx, sy, sr] = [PW * (i % 2 ? 0.6 : 0.44), 300, 118];
  if (hell) form(c, circlePts(sx, sy, sr), '#fff6cf', orb(sx, sy, sr, '#ffffff', 0.9));
  else {
    halo(c, sx, sy, 300, '#b48adf', 0.8);
    form(c, circlePts(sx, sy, sr), '#050414', orbIn(sx, sy, sr, '#7a58b8', 0.7, 5));
  }
  form(c, (q) => blob(q, [[-60, 470], [140, 400], [330, 470], [520, 410], [720, 460], [720, 820], [-60, 820]]), far, sh(0, 390, 0, 520, glow, hell ? 0.6 : 0.25));
  if (hell) {
    const t = [[150, 210, 60], [240, 300, 74], [330, 170, 54], [420, 250, 66]];
    if (i % 3 === 0) for (const [tx, th, tw] of t) form(c, (q) => { q.moveTo(tx - tw / 2, 560); q.lineTo(tx - tw / 2, 560 - th); q.arc(tx, 560 - th, tw / 2, Math.PI, 0); q.lineTo(tx + tw / 2, 560); }, '#fff2cf', sh(tx + tw / 2, 0, tx - tw * 0.2, 0, '#d98a5a', 0.7));
    if (i % 3 === 1) form(c, (q) => { q.arc(330, 560, 210, Math.PI, 0); }, '#d9f2e2', sh(560, 0, 260, 0, '#5aa79a', 0.7), orb(260, 420, 130, '#ffffff', 0.8));
    if (i % 3 === 2) for (const [bx, by, br] of [[170, 440, 70], [470, 400, 90], [340, 480, 60]]) { form(c, limb([[bx, by + br * 0.6], [bx, 600]], [12, 16]), '#7a4a36'); form(c, circlePts(bx, by, br), '#5fae7f', orb(bx - br * 0.3, by - br * 0.4, br, '#ffe9a0', 0.8)); }
  } else {
    if (i % 3 === 0) for (const [tx, th, tw, lean] of [[120, 250, 80, 0.1], [230, 330, 90, -0.06], [360, 210, 84, 0.16], [480, 300, 80, -0.12]]) form(c, [[tx - tw / 2, 580], [tx - tw / 2 + lean * th, 580 - th], [tx + lean * th, 580 - th + 40], [tx + tw / 2 + lean * th, 580 - th - 16], [tx + tw / 2, 580]], '#0b0824', sh(tx - tw / 2, 0, tx + tw * 0.3, 0, '#5b4390', 0.6));
    if (i % 3 === 1) form(c, (q) => blob(q, [[-80, 620], [60, 360], [240, 250], [420, 300], [470, 400], [390, 380], [330, 420], [420, 560], [720, 600], [720, 800], [-80, 800]]), '#0d0a2a', sh(60, 250, 200, 520, '#7a5cb0', 0.6));
    if (i % 3 === 2) for (const bx of [110, 260, 410, 540]) form(c, limb([[bx, 640], [bx + 10, 480], [bx - 40, 390]], [16, 9, 4]), '#0a0820', sh(bx - 40, 0, bx + 10, 0, '#6a4da0', 0.5));
    if (i % 3 === 2) for (const bx of [110, 260, 410, 540]) form(c, limb([[bx + 4, 520], [bx + 56, 420]], [8, 3]), '#0a0820');
  }
  form(c, (q) => blob(q, [[-60, 560], [180, 540], [420, 590], [720, 540], [720, 820], [-60, 820]]), mid, sh(0, 530, 0, 650, glow, hell ? 0.4 : 0.15));
  form(c, poly(0, 640, PW, 120), near);
  type(c, 'TOMORROW', PW / 2, 733, { size: 112, align: 'center', color: hell ? '#fff0c0' : '#a58fd6' });
  form(c, (q) => { q.rect(0, 0, PW, PH); q.rect(PW - 18, 18, 36 - PW, PH - 36); }, hell ? '#fff4d8' : '#3a2f62');
});
/** The poster on a wall that runs away from us: columns of it, each as high as the camera S sees it. X = the wall, y0 y1 = lower and upper edge in metres */
export function anWand(ctx, picture, S, X, z0, z1, y0, y1, flip = false) {
  const [a, b] = [Math.max(z0, 0.6 - S.d), z1];
  if (b <= a) return;
  const n = a < 4 ? 64 : 26;
  const share = (x) => { const k = (S.f * (X - S.x)) / (x - W / 2); return clamp((k - S.d - z0) / (z1 - z0)); }; // screen x → place on the poster
  const [xa, xb] = [S.X(X, a), S.X(X, b)];
  ctx.save();
  ctx.beginPath();
  for (const [i, [px, py]] of [[xa, S.Y(y1, a)], [xb, S.Y(y1, b)], [xb, S.Y(y0, b)], [xa, S.Y(y0, a)]].entries()) (i ? ctx.lineTo(px, py) : ctx.moveTo(px, py));
  ctx.clip();
  for (let i = 0; i < n; i += 1) {
    const [x0, x1] = [mix(xa, xb, i / n), mix(xa, xb, (i + 1) / n)];
    const xm = (x0 + x1) / 2;
    if (xm < -60 || xm > W + 60) continue;
    const Z = (S.f * (X - S.x)) / (xm - W / 2) - S.d;
    const [top, bottom] = [S.Y(y1, Z), S.Y(y0, Z)];
    const [u0, u1] = [share(x0), share(x1)].map((v) => (flip ? 1 - v : v));
    const [l, r] = [Math.min(u0, u1), Math.max(u0, u1)];
    ctx.drawImage(picture, l * picture.width, 0, Math.max(1, (r - l) * picture.width), picture.height, Math.min(x0, x1) - 0.6, top - 2, Math.abs(x1 - x0) + 1.2, bottom - top + 4);
  }
  ctx.restore();
}

// ── 5.05: the knitting ──
export const MASCHE = { w: 120, h: 92 };
/** One stitch: a loop of wool, narrow at the foot, round at the top. The next row comes out of it and covers its top, so the wall shows its V. kind 'schlecht' = the loop is twisted, in the wrong wool. x = middle, y = its foot */
export const masche = (kind = 'gut') => art(`masche ${kind}`, 200, 220, (c) => {
  const col = kind === 'gut' ? ['#d9c7a4', '#fff6dc', '#5a4a6c'] : ['#d07a28', '#ffd890', '#5a2430'];
  const shade = [sh(44, 40, 112, 104, col[1], 0.85), sh(176, 196, 108, 96, col[2], 0.8)];
  const twist = (line) => line.forEach((q, i) => { if (i % 3 === 1) form(c, limb([[q[0] - 17, q[1] + 10], [q[0] + 16, q[1] - 10]], [2.4, 1.5], 8), rgba(col[2], 0.34)); });
  const wool = (points, radii) => { const line = spline(points, 5); form(c, limb(line, line.map((_, i) => { const u = (i / (line.length - 1)) * (radii.length - 1); const k = Math.min(radii.length - 2, Math.floor(u)); return mix(radii[k], radii[k + 1], u - k); }), 40), col[0], ...shade); twist(line); };
  form(c, limb([[100, 150], [100, 186]], [36, 20], 20), rgba('#2a1f4a', 0.45)); // it stands out from the row below
  if (kind === 'gut') wool([[95, 177], [73, 132], [61, 92], [100, 55], [139, 92], [127, 132], [105, 177]], [13, 24, 23, 20, 23, 24, 13]);
  else { wool([[70, 180], [122, 138], [142, 88], [100, 46]], [14, 20, 21, 20]); form(c, limb([[132, 176], [84, 130]], [20, 25], 20), rgba(col[2], 0.6)); wool([[130, 180], [78, 138], [58, 88], [100, 46]], [14, 20, 21, 20]); }
}, 1.2);
export function drawMasche(ctx, x, y, { kind = 'gut', rot = 0, sx = 1, sy = 1 } = {}) {
  ctx.save();
  ctx.translate(x, y);
  if (rot) ctx.rotate(rot);
  ctx.scale(sx, sy);
  ctx.drawImage(masche(kind), -100, -178, 200, 220);
  ctx.restore();
}

// ── 5.07, 5.10, 5.17: one mountain, three times ──
// Height field in px: x −1250..1250, z −330 (far) … 330 (near).
const CREST = [[-1250, 10], [-1080, 70], [-960, 60], [-800, 168], [-700, 150], [-520, 330], [-455, 300], [-350, 418], [-250, 330], [-160, 300], [-60, 392], [20, 410], [130, 520], [232, 612], [300, 520], [372, 486], [450, 372], [560, 340], [668, 402], [760, 300], [880, 214], [980, 226], [1100, 96], [1250, 20]];
const crest = (x) => {
  const i = Math.max(1, CREST.findIndex(([px]) => px >= x));
  const [[x0, y0], [x1, y1]] = [CREST[i - 1], CREST[i] ?? CREST.at(-1)];
  return mix(y0, y1, clamp((x - x0) / (x1 - x0))) + (8 * Math.sin(x / 29) + 5 * Math.sin(x / 11 + 2)) * clamp(Math.abs(x - 232) / 60);
};
/** Height of the terrain at x, z */
export const hoehe = (x, z) => {
  if (Math.abs(x) >= 1249 || Math.abs(z) >= 329) return -20;
  const zz = z - 34 * Math.sin(x / 210) + 10;
  const wide = 120 + 26 * Math.sin(x / 57 + (z > 0 ? 0 : 2)) + 20 * Math.sin(x / 113 + 1);
  const spur = 1 + 0.22 * Math.sin(x / 74) * clamp(Math.abs(zz) / 120);
  const hills = 26 * Math.sin(x / 160 + z / 90) * Math.sin(z / 70 + 1) - 14;
  return Math.max(crest(x) * Math.exp(-((Math.abs(zz) / (wide * spur)) ** 1.08)), hills);
};
export const STUFE = 21;
export const LAGEN = 28;
/** The contour lines at every level as closed loops [[x, z], …] (marching squares) */
export const linien = () => memo('s5 contour', () => {
  const [nx, nz, dx, dz] = [250, 66, 10, 10];
  const h = Array.from({ length: nz + 1 }, (_, j) => Array.from({ length: nx + 1 }, (__, i) => hoehe(-1250 + i * dx, -330 + j * dz)));
  return Array.from({ length: LAGEN }, (_, k) => {
    const level = 8 + k * STUFE;
    const next = new Map();
    const key = ([a, b]) => `${a.toFixed(2)},${b.toFixed(2)}`;
    for (let j = 0; j < nz; j += 1) for (let i = 0; i < nx; i += 1) {
      const c = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]];
      const v = c.map(([a, b]) => h[b][a] - level);
      const cuts = [];
      for (let e = 0; e < 4; e += 1) {
        const f = (e + 1) % 4;
        if (v[e] > 0 !== v[f] > 0) { const u = v[e] / (v[e] - v[f]); cuts.push([[-1250 + dx * mix(c[e][0], c[f][0], u), -330 + dz * mix(c[e][1], c[f][1], u)], v[e] > 0]); }
      }
      for (let m = 0; m + 1 < cuts.length + 1 && cuts.length >= 2; m += 2) {
        const [p, q] = [cuts[m], cuts[m + 1]];
        if (!q) break;
        const [from, to] = p[1] ? [p[0], q[0]] : [q[0], p[0]];
        next.set(key(from), [from, to]);
      }
    }
    const loops = [];
    while (next.size) {
      const [first] = next.keys();
      const loop = [];
      let at0 = first;
      while (next.has(at0)) { const [from, to] = next.get(at0); next.delete(at0); loop.push(from); at0 = key(to); }
      if (loop.length > 4) loops.push(loop);
    }
    return loops.sort((a, b) => b.length - a.length);
  });
});
/** How the camera sees the terrain. tilt 1 = straight down … .45, cy = where its middle lies, rise 0..1 = how far the paper stands up */
export const sicht = ({ tilt = 0.45, cy = 655, rise = 0.86 } = {}) => (x, z, h) => {
  const near = 1 + z * 0.00055 * (1 - tilt);
  return [W / 2 + x * near, cy + z * tilt * near - h * rise * Math.sqrt(1 - tilt * tilt) * 0.9];
};
export const FERN = { tilt: 0.45, cy: 655, rise: 0.86 };
/** Upper edge of the mountain on screen for every x, in the standing view */
const kamm = () => memo('s5 ridge', () => {
  const see = sicht(FERN);
  const top = new Float32Array(W + 401).fill(2000);
  for (let z = -330; z <= 330; z += 6) for (let x = -1250; x <= 1250; x += 3) {
    const k = Math.floor((hoehe(x, z) - 8) / STUFE);
    if (k < 0) continue;
    const [px, py] = see(x, z, (Math.min(LAGEN - 1, k) + 1) * STUFE);
    for (let i = -2; i <= 2; i += 1) { const q = Math.round(px) + 200 + i; if (q >= 0 && q < top.length) top[q] = Math.min(top[q], py); }
  }
  return top;
});
export const kammY = (x) => kamm()[clamp(Math.round(x) + 200, 0, W + 400)];
export const GIPFEL = () => memo('s5 summit', () => { let best = [0, 2000]; for (let x = 200; x < 1800; x += 1) if (kammY(x) < best[1]) best = [x, kammY(x)]; return { x: best[0], y: best[1] }; });

const TINTE = {
  tag: { unten: '#2c4f8c', mitte: '#a9b3c4', oben: '#fff3d6', wand: '#142250', licht: '#ffd9a0', blatt: ['#3a5a94', '#7fa0cc', '#142250'], linie: '#8fb0dc' },
  nacht: { unten: '#0f1947', mitte: '#253573', oben: '#6f82bd', wand: '#070b28', licht: '#8ea4e6', blatt: ['#0f1946', '#24367a', '#060a24'], linie: '#2c3f86' },
};
/** The mountain made of cut paper layers. from, to = which layers. Every layer: its wall, its shadow on the layer below, its face */
export function gebirge(ctx, view, wann = 'tag', { from = 0, to = LAGEN, spread = null, schnell = false } = {}) {
  const see = sicht(view);
  const T = TINTE[wann];
  const lines = linien();
  for (let k = from; k < to; k += 1) {
    const up = spread ? spread(k) : 1;
    const [low, high] = [k * STUFE * up, (k + 1) * STUFE * up];
    const share = k / (LAGEN - 1);
    const face = share < 0.5 ? mixHex(T.unten, T.mitte, share * 2) : mixHex(T.mitte, T.oben, share * 2 - 1);
    for (const loop of lines[k]) {
      const top = loop.map(([x, z]) => see(x, z, high));
      const foot = loop.map(([x, z]) => see(x, z, low));
      const shade = loop.map(([x, z]) => { const [a, b] = see(x + 26, z + 26, low); return [a, b]; });
      form(ctx, shade, rgba(T.wand, 0.42)); // it throws a shadow on the sheet below
      const xs = top.map(([x]) => x);
      const [l, r] = [Math.min(...xs), Math.max(...xs)];
      const wall = mixHex(T.wand, face, 0.62);
      if (schnell) { // while it moves: the light of the walls as a gradient, grain only on the faces
        const g = ctx.createLinearGradient(l - 20, 0, r + 20, 0);
        g.addColorStop(0, step(wall, T.licht, 0.62)); g.addColorStop(0.5, wall); g.addColorStop(1, mixHex(T.wand, face, 0.28));
        const flat = (points, fill) => { ctx.fillStyle = fill; ctx.beginPath(); points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); ctx.fill(); };
        flat(foot, mixHex(T.wand, face, 0.2));
        for (const v of [0.72, 0.36]) flat(top.map(([x, y], i) => [mix(x, foot[i][0], v), mix(y, foot[i][1], v)]), g);
        const q = ctx.createLinearGradient(l + (r - l) * 0.62, 0, r + 10, 0);
        q.addColorStop(0, face); q.addColorStop(1, mixHex(face, T.wand, 0.34));
        flat(top, q);
        if (k % 4 === 0 || k > to - 3) form(ctx, top, null, sh(l - 10, 0, l + (r - l) * 0.55, (r - l) * 0.1, step(face, T.licht, 0.6), 0.6));
        else { const p = ctx.createLinearGradient(l - 10, 0, l + (r - l) * 0.55, (r - l) * 0.1); p.addColorStop(0, rgba(step(face, T.licht, 0.6), 0.4)); p.addColorStop(1, rgba(step(face, T.licht, 0.6), 0)); flat(top, p); }
        continue;
      }
      const light = [sh(l - 20, 0, l + (r - l) * 0.62, (r - l) * 0.06, step(wall, T.licht, 0.72), 0.85), sh(r + 20, 0, r - (r - l) * 0.5, 0, mixHex(T.wand, face, 0.18), 0.8)];
      form(ctx, foot, mixHex(T.wand, face, 0.2));
      form(ctx, top.map(([x, y], i) => [mix(x, foot[i][0], 0.72), mix(y, foot[i][1], 0.72)]), wall, ...light);
      form(ctx, top.map(([x, y], i) => [mix(x, foot[i][0], 0.36), mix(y, foot[i][1], 0.36)]), wall, ...light);
      form(ctx, top, face, sh(l - 10, 0, l + (r - l) * 0.55, (r - l) * 0.1, step(face, T.licht, 0.6), 0.6), sh(r + 10, 0, r - (r - l) * 0.35, -20, mixHex(face, T.wand, 0.55), 0.55));
    }
  }
}
/** The sheet the map is printed on, with its grid. Its near edge has a thickness */
export function kartenblatt(ctx, view, wann = 'tag') {
  const see = sicht(view);
  const { blatt: [base, lit, dark], linie } = TINTE[wann];
  const [a, b, c, d] = [see(-1500, -700, 0), see(1500, -700, 0), see(1500, 560, 0), see(-1500, 560, 0)];
  form(ctx, [d, c, [c[0], c[1] + 26], [d[0], d[1] + 26]], dark, sh(0, d[1], 0, d[1] + 20, lit, 0.35));
  form(ctx, [a, b, c, d], base, sh(-100, a[1], 1300, c[1], lit, 0.55), sh(W + 200, c[1] + 100, 900, a[1] + 60, dark, 0.7));
  ctx.save();
  ctx.lineWidth = 2;
  ctx.strokeStyle = rgba(linie, 0.42);
  ctx.beginPath();
  for (let x = -1500; x <= 1500; x += 150) { ctx.moveTo(...see(x, -700, 0)); ctx.lineTo(...see(x, 560, 0)); }
  for (let z = -700; z <= 560; z += 140) { ctx.moveTo(...see(-1500, z, 0)); ctx.lineTo(...see(1500, z, 0)); }
  ctx.stroke();
  ctx.restore();
}
/** The flight: only a golden line. points on screen, u 0..1 = how far it is drawn. fade = how many px at its tail thin out */
export function fluglinie(ctx, points, u, { wide = 7, colour = P.g2, core = P.g0, glow = 1, head = 1, a = 1, hof = P.g1 } = {}) {
  if (u <= 0) return;
  const last = (points.length - 1) * clamp(u);
  const n = Math.floor(last);
  const line = points.slice(0, n + 1);
  if (last > n) line.push([mix(points[n][0], points[n + 1][0], last - n), mix(points[n][1], points[n + 1][1], last - n)]);
  if (line.length < 2) return;
  ctx.save();
  ctx.globalAlpha *= a;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  for (const [w, col] of [[wide * 4.2, rgba(colour, 0.13 * glow)], [wide * 2.2, rgba(colour, 0.24 * glow)], [wide, colour], [wide * 0.42, core]]) {
    ctx.strokeStyle = col;
    ctx.lineWidth = w;
    ctx.beginPath();
    line.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.stroke();
  }
  ctx.restore();
  const [hx, hy] = line.at(-1);
  if (head > 0) {
    halo(ctx, hx, hy, 110, hof, 0.85 * head * a);
    form(ctx, circlePts(hx, hy, wide * 0.95, 24), rgba(core, head * a));
  }
}

// ── 5.08, 5.09, 5.14: the wall of pigeonholes ──
export const FACH = { w: 262, h: 204, step: [288, 230], cols: 5, rows: 3, x: 253, y: 236, block: 1720 };
/** Place of a hole in the world of the wall: block 0 = the airline's own, 1 = all the others */
export const fachOrt = (block, i, j) => [FACH.x + block * FACH.block + i * FACH.step[0], FACH.y + j * FACH.step[1]];
/** One hole, seen in depth: x, y, w, h = its opening on screen, [vx, vy] = where the lines run to, lit 0..1 */
export function fach(ctx, x, y, w, h, [vx, vy], lit, { warm = true, deep = 0.3 } = {}) {
  const f = 1 - deep;
  const back = [vx + (x - vx) * f, vy + (y - vy) * f, w * f, h * f];
  const [dark, mid, hell] = warm ? ['#120c26', '#5d3528', '#f0b566'] : ['#070a22', '#1a2350', '#6f8fd6'];
  const v = Math.round(lit * 8) / 8;
  const [bx, by, bw, bh] = back;
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();
  form(ctx, poly(x, y, w, h), dark);
  form(ctx, [[x, y + h], [x + w, y + h], [bx + bw, by + bh], [bx, by + bh]], mixHex(dark, mid, 0.35 + 0.65 * v), sh(0, y + h + 4, 0, by + bh - 10, hell, 0.75 * v));
  form(ctx, [[x, y], [bx, by], [bx, by + bh], [x, y + h]], mixHex(dark, mid, 0.5 * v), sh(x - 4, 0, bx + 10, 0, hell, 0.3 * v));
  form(ctx, [[x + w, y], [bx + bw, by], [bx + bw, by + bh], [x + w, y + h]], mixHex(dark, mid, 0.62 * v), sh(x + w + 4, 0, bx + bw - 10, 0, hell, 0.4 * v));
  form(ctx, poly(bx, by, bw, bh), mixHex('#05061a', mid, 0.3 * v), sh(0, by + bh, 0, by + bh * 0.3, mid, 0.55 * v));
  ctx.restore();
}
/** A warning note, 190 × 236, origin in its middle: the mountain on it, a sign, lines nobody reads */
export const warnzettel = () => art('s5 warnzettel', 240, 290, (c) => {
  c.translate(120, 145);
  form(c, poly(-95, -118, 190, 236), '#e9dfc8', sh(-100, -120, 60, 60, '#fffaf0', 0.85), sh(100, 120, 10, 20, '#a08aa0', 0.6));
  for (const [y, w] of [[72, 150], [88, 132], [104, 96]]) form(c, poly(-76, y - 3, w, 5), rgba('#3b3f78', 0.5));
  form(c, [[-52, 58], [-30, 18], [-8, 58]], '#d98a2a', sh(-52, 20, -20, 50, '#ffd27a', 0.8));
  form(c, [[-32, 32], [-28, 32], [-29, 46], [-31, 46]], '#2a1a20');
  form(c, circlePts(-30, 52, 2.6, 12), '#2a1a20');
  for (const [y, w] of [[34, 74], [48, 58]]) form(c, poly(6, y - 3, w, 5), rgba('#3b3f78', 0.5));
}, 2);
export const ZETTELBILD = [-82, -106, 164, 92]; // where the picture sits on the note
/** Brass plate with a line punched into it, origin in its middle */
export function schild(ctx, text, x, y, { size = 58, lit = 1, w = 0 } = {}) {
  const wide = w || widthOf(ctx, text, { size }) + 90;
  form(ctx, poly(x - wide / 2 + 6, y - size * 0.72 + 10, wide, size * 1.44), rgba('#060820', 0.55));
  form(ctx, rrPts(x - wide / 2, y - size * 0.72, wide, size * 1.44, 8, 60), mixHex('#3a2c3c', '#a9743a', lit), sh(x - wide / 2, y - size, x + wide * 0.1, y + size * 0.5, mixHex('#5a4a5c', '#ffe0a0', lit), 0.8));
  for (const side of [-1, 1]) form(ctx, circlePts(x + side * (wide / 2 - 20), y, 5, 16), mixHex('#1a1430', '#5a3a1e', lit));
  type(ctx, text, x, y + size * 0.35 + 2, { size, align: 'center', color: mixHex('#6a5a6c', '#ffeec0', lit) });
  type(ctx, text, x, y + size * 0.35, { size, align: 'center', color: mixHex('#120c26', '#2a1a20', lit) });
}

// ── 5.12: the captain ──
/** Cap of a captain, seen from the side, origin in the middle of its lower edge, w = width */
export const muetze = (ctx, x, y, w, { rot = 0, lit = '#cfe4ff', a = 0.8 } = {}) => scaled(ctx, x, y, w / 200, (c) => {
  form(c, (q) => blob(q, [[-92, -14], [-112, -54], [-70, -86], [20, -92], [96, -72], [104, -44], [84, -12]]), '#c9cfe6', sh(110, -60, -20, -40, '#ffffff', a), sh(-110, -40, -20, -60, '#3f4a86', 0.8));
  form(c, [[-90, -32], [86, -30], [88, 0], [-88, 0]], '#10173e', sh(90, 0, 0, 0, lit, 0.4 * a));
  form(c, poly(-88, -12, 176, 7), P.g3, sh(90, 0, -40, 0, P.g0, 0.8));
  form(c, (q) => blob(q, [[34, -6], [92, -8], [138, 12], [120, 20], [60, 10]]), '#070a24', sh(140, 0, 60, 0, lit, 0.7 * a));
  form(c, circlePts(74, -44, 13, 20), P.g3, orb(78, -48, 12, P.g0, 0.9));
}, rot);
/** His uniform in the light of a screen */
export const KUEHL = dress([WHO.captain.look.coat[0], '#cfe4ff', WHO.captain.look.coat[2]], 'light', { hair: '#a7abc4' });
/** The captain, sitting, seen from the side */
export function captain(ctx, x, y, h, { t = 0, l = 0.05, r = 1, flip = false, arms = 'desk', bow = 0.2, nod = -0.45, lean = 0, look = WHO.captain.look, sit = 1, ...more } = {}) {
  personS(ctx, x, y, h, { ...WHO.captain, look, t, sit, arms, bow, nod, lean, l, r, front: 1, flip, ...more });
  if (arms === 'desk' && !look.flat && sit > 0.9) scaled(ctx, x, y, h / 1000, (c) => { // four golden rings on the sleeve
    if (flip) c.scale(-1, 1);
    for (let i = 0; i < 4; i += 1) form(c, limb([[176 + i * 11 - 7, -352 + i * 7], [168 + i * 11 - 7, -318 + i * 7]], [2.6, 2.6], 8), P.g2);
  });
}

const zimmerwand = () => memo('s5 hotelwand', () => plate(W + 200, 1000, (x, y) => 0.05 + 0.62 * Math.exp(-((Math.hypot((x - 1230) * 0.8, y - 700) / 520) ** 1.4)), [[0, '#060922'], [0.3, '#121b4e'], [0.6, '#2c3f82'], [0.85, '#6f8cc8'], [1, '#c6dcf6']], { grain: 0.3, seed: 121 }));
export const ZIMMER = { floor: 930, bed: 713, feet: 1080, h: 820, lap: [1384, 690] };
/** Rain on a night window with frame and curtain. x, y, w, h = the glass */
export function regenfenster(ctx, t, x, y, w, h, { seed = 5 } = {}) {
  form(ctx, poly(x - 18, y - 18, w + 36, h + 36), '#0a0f30', sh(x - 20, 0, x + 40, 0, '#4a62a8', 0.5));
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();
  form(ctx, poly(x, y, w, h), '#111a4c', orb(x + w * 0.4, y + h * 1.1, h * 0.9, '#4a5fa8', 0.7));
  const random = prng(seed);
  for (let i = 0; i < 16; i += 1) halo(ctx, x + random() * w, y + h * (0.45 + 0.5 * random()), 10 + 16 * random(), i % 3 ? '#ffcf86' : '#9fc4ff', 0.4, { grain: 0 });
  regen(ctx, t, { n: 46, long: 70, slant: 0.14, speed: 1100, a: 0.32, box: [x - 40, y - 60, w + 120, h + 120], seed });
  for (let i = 0; i < 15; i += 1) { // drops running down the glass
    const [a, b, c] = [random(), random(), random()];
    const yy = y + ((b * h + t * (18 + 60 * c) * (0.6 + 0.4 * Math.sin(t * 0.8 + i))) % (h + 40)) - 20;
    form(ctx, limb([[x + a * w, yy - 26 - 40 * c], [x + a * w + 1, yy]], [0.5, 1.6 + 1.2 * c], 10), rgba('#bcd2ff', 0.4));
  }
  ctx.restore();
  form(ctx, poly(x + w / 2 - 6, y, 12, h), '#0a0f30');
}
/** A laptop from the side on somebody's knees: x, y = its hinge, facing left (the screen looks to the left) */
export const LAPTOP = { long: 196, tall: 176, lean: 0.34 };
export function laptopSeite(ctx, x, y, on = 1) {
  const { long, tall, lean } = LAPTOP;
  const [tx, ty] = [x + tall * Math.sin(lean), y - tall * Math.cos(lean)];
  halo(ctx, x - 60, y - 90, 360, '#cfe6ff', 0.75 * on);
  form(ctx, [[x - long, y - 2], [x + 6, y - 6], [x + 6, y + 9], [x - long, y + 9]], '#3f4a78', sh(0, y - 8, 0, y + 6, '#e9f5ff', 0.9 * on));
  form(ctx, limb([[x, y], [tx, ty]], [8, 7], 20), '#1a2148', sh(x + 60, y, x + 10, y - 20, '#4a5fa0', 0.4));
  form(ctx, limb([[x - 9, y - 8], [tx - 9, ty + 4]], [3.4, 3.4], 20), mixHex('#3a4a80', '#f4fbff', on));
}
/** The room of 5.12. on = how bright the laptop is, laptop 0 = without it, only its light on him */
export function hotelzimmer(ctx, t, { on = 1, kappe = 1, laptop = 1 } = {}) {
  const { floor, bed, feet, h, lap } = ZIMMER;
  ctx.drawImage(zimmerwand(), -100, -60);
  form(ctx, poly(-60, floor - 34, W + 120, 300), '#0a0d2e', sh(1230, floor - 60, 1230, floor + 120, '#3a4f92', 0.6 * on));
  regenfenster(ctx, t, 1450, 150, 330, 430);
  form(ctx, (q) => blob(q, [[1400, 90], [1440, 90], [1428, 400], [1446, 760], [1372, 764], [1392, 400]]), '#141a48', sh(1370, 0, 1420, 0, '#7f98d8', 0.5 * on));
  form(ctx, (q) => blob(q, [[1790, 90], [1920, 90], [1960, 760], [1800, 764], [1812, 400]]), '#0c1036', sh(1790, 0, 1850, 0, '#5a70b4', 0.4 * on));
  // his shadow, twice as big as he is
  ctx.save();
  ctx.beginPath();
  ctx.rect(-60, -60, W + 120, floor - 34 + 60);
  ctx.clip();
  captain(ctx, 640, 1330, 1330, { t, look: flatLook('#0a0e30'), nod: -0.5 });
  ctx.restore();
  // headboard, bed, pillow
  form(ctx, rrPts(-80, 430, 130, 520, 30, 80), '#1d1836', sh(60, 0, -20, 0, '#6a5a86', 0.5 * on));
  form(ctx, poly(-60, bed + 92, 1000, 90), '#0d0f30');
  form(ctx, (q) => blob(q, [[-80, bed + 2], [300, bed - 6], [820, bed + 4], [1010, bed + 8], [1034, bed + 60], [1016, bed + 120], [500, bed + 128], [-80, bed + 128]]), '#4d5688', sh(1050, bed - 40, 500, bed + 60, '#dcebff', 0.8 * on), sh(0, bed + 150, 0, bed + 50, '#12153e', 0.9));
  form(ctx, (q) => blob(q, [[60, bed - 2], [90, bed - 74], [250, bed - 92], [400, bed - 66], [424, bed - 4], [240, bed + 12]]), '#7680ae', sh(450, bed - 100, 160, bed - 20, '#e6f0ff', 0.75 * on), sh(40, bed + 20, 200, bed - 50, '#1a1f4e', 0.8));
  if (kappe) muetze(ctx, 256, bed - 72, 190, { rot: -0.05, a: 0.85 * on });
  // a small case at the window
  form(ctx, rrPts(1560, 742, 150, 190, 14, 60), '#0c1034', sh(1556, 0, 1620, 0, '#6f89cc', 0.55 * on));
  form(ctx, poly(1610, 690, 8, 56), '#0c1034');
  form(ctx, poly(1656, 690, 8, 56), '#0c1034');
  form(ctx, poly(1606, 684, 62, 10), '#0c1034', sh(1600, 0, 1650, 0, '#6f89cc', 0.5 * on));
  form(ctx, (q) => q.ellipse(1040, floor + 6, 260, 16, 0, 0, 7), rgba('#04061c', 0.7));
  captain(ctx, feet, floor, h, { t, r: on, look: KUEHL });
  if (laptop) laptopSeite(ctx, ...lap, on);
  else halo(ctx, lap[0] - 60, lap[1] - 90, 360, '#cfe6ff', 0.75 * on);
}

// ── 5.14: the counter ──
/** A letter: x, y = its upper left corner. cut 0..1 = the strip with the name is off (then only the rest is drawn) */
export function brief(ctx, x, y, w, h, { strip = 1, big = 0, lines = 6, a = 1 } = {}) {
  const top = y + h * 0.17;
  form(ctx, poly(x + 12, (strip ? y : top) + 16, w, strip ? h : h * 0.83), rgba('#050820', 0.45 * a));
  if (strip) form(ctx, poly(x, y, w, h), '#e4e6ee', sh(x - 10, y, x + w * 0.6, y + h * 0.4, '#ffffff', 0.9), sh(x + w, y + h, x + w * 0.3, y + h * 0.5, '#b7bcd8', 0.6));
  else form(ctx, poly(x, top, w, h * 0.83), '#e4e6ee', sh(x - 10, y, x + w * 0.6, y + h * 0.4, '#ffffff', 0.9), sh(x + w, y + h, x + w * 0.3, y + h * 0.5, '#b7bcd8', 0.6));
  if (big) type(ctx, 'I', x + w * 0.11, y + h * 0.43, { size: h * 0.24, color: '#1b1f4a', a: big });
  for (let k = 0; k < lines; k += 1) form(ctx, poly(x + w * (k < 2 ? 0.26 : 0.11), y + h * (0.29 + k * 0.105) - w * 0.012, w * (k < 2 ? 0.6 : k === lines - 1 ? 0.42 : 0.76), w * 0.026), rgba('#33407c', 0.7));
}
/** The strip that is cut off, with the name */
export function namensstreifen(ctx, x, y, w, h, rot = 0) {
  ctx.save();
  ctx.translate(x + w / 2, y + h / 2);
  ctx.rotate(rot);
  form(ctx, poly(-w / 2, -h / 2, w, h), '#eceef4', sh(-w / 2, 0, w * 0.2, 0, '#ffffff', 0.9), sh(w / 2, h / 2, 0, 0, '#b7bcd8', 0.6));
  type(ctx, 'NAME', -w / 2 + w * 0.09, h * 0.27, { size: h * 0.72, color: '#1b1f4a' });
  form(ctx, limb([[w * 0.05, h * 0.16], [w * 0.13, -h * 0.2], [w * 0.17, h * 0.2], [w * 0.26, -h * 0.14], [w * 0.33, h * 0.14], [w * 0.42, h * 0.02]], [2, 4, 3, 4, 3, 2], 40), '#33407c');
  ctx.restore();
}
/** Scissors: x, y = the screw, they point to the left, open in radians, s = size */
export function schere(ctx, x, y, s, open, rot = 0) {
  scaled(ctx, x, y, s, (c) => {
    for (const side of [-1, 1]) {
      c.save();
      c.rotate(side * open);
      form(c, [[-330, side * 2], [-120, side * -22], [30, side * -24], [44, side * 16], [-20, side * 20]], side < 0 ? '#8b97c6' : '#6d79ac', sh(-300, side * -30, -200, side * 14, '#f2f8ff', 0.9), sh(60, 0, -60, 0, '#2a3468', 0.7));
      form(c, limb([[30, side * -4], [120, side * 26], [170, side * 60]], [20, 17, 15]), '#c98b2a', sh(0, side * 60, 0, -20, '#ffe2a0', 0.6));
      form(c, (q) => { q.ellipse(236, side * 88, 82, 54, side * 0.35, 0, 7); q.ellipse(236, side * 88, 54, 30, side * 0.35, 0, 7, true); }, '#c98b2a', sh(170, 20, 260, 110, '#ffe2a0', 0.8), sh(330, 140, 230, 80, '#5a2f1c', 0.7));
      c.restore();
    }
    form(c, circlePts(0, 0, 13, 24), '#e9c27a', orb(-4, -4, 12, '#fff6da', 0.9));
  }, rot);
}

// ── 5.16: the umbrella made of the report ──
const RIPPE = [-1, -0.37, 0.37, 1];
const DOM = 0.56; // height of the dome against half its width
const rippe = (f, r, q) => [f * r * Math.sin(q * Math.PI / 2), DOM * r * (1 - Math.cos(q * Math.PI / 2))];
/** Upper edge of the open umbrella above the place dx from its middle, measured from its tip */
export const dach = (dx, r) => DOM * r * (1 - Math.sqrt(Math.max(0, 1 - (dx / r) ** 2)));
/** x, y = tip, r = half the width. auf [a, b, c] 0..1 = the panels, a little more than 1 while they swing. text = what stands on the panels, wann = alpha of each. stock: length of the shaft in r */
export function schirm(ctx, x, y, r, { auf = [1, 1, 1], t = 0, text = [], wann = [1, 1, 1], stock = 1.42, griff = 1, licht = '#ffe6b0', l = 1 } = {}) {
  scaled(ctx, x, y, 1, (c) => {
    const full = Math.min(...auf);
    // inside, in the dark
    if (full > 0.05) form(c, (q) => { q.moveTo(-r * 0.98, DOM * r * full); q.quadraticCurveTo(0, DOM * r * full * 0.62, r * 0.98, DOM * r * full); q.quadraticCurveTo(0, DOM * r * full * 1.16, -r * 0.98, DOM * r * full); }, '#3a3460', sh(0, DOM * r * 1.1, 0, DOM * r * 0.8, '#c9a98a', 0.5));
    form(c, limb([[0, -r * 0.09], [0, r * stock]], [r * 0.011, r * 0.011], 20), '#6a4a38', sh(-r * 0.02, 0, r * 0.01, 0, licht, 0.8 * l));
    if (griff) form(c, limb([[0, r * stock - 4], [0, r * (stock + 0.08)], [r * 0.045, r * (stock + 0.135)], [r * 0.1, r * (stock + 0.1)], [r * 0.105, r * (stock + 0.05)]], [r * 0.021, r * 0.023, r * 0.023, r * 0.023, r * 0.02], 40), '#a8632a', sh(-r * 0.03, 0, r * 0.05, 0, '#ffd694', 0.8));
    for (let k = 0; k < 3; k += 1) {
      const a = auf[k];
      if (a <= 0.02) continue;
      const [f0, f1] = [RIPPE[k], RIPPE[k + 1]];
      const left = Array.from({ length: 19 }, (_, i) => rippe(f0, r, (i / 18) * a));
      const right = Array.from({ length: 19 }, (_, i) => rippe(f1, r, (i / 18) * a));
      const [p, q] = [left.at(-1), right.at(-1)];
      const sag = 0.075 * r * a + 3 * Math.sin(t * 2.1 + k);
      form(c, (z) => { z.moveTo(0, 0); left.forEach((v) => z.lineTo(...v)); z.quadraticCurveTo((p[0] + q[0]) / 2, (p[1] + q[1]) / 2 - sag * 2, ...q); right.reverse().forEach((v) => z.lineTo(...v)); z.closePath(); },
        ['#d9cdb4', '#ece2cb', '#cbbda6'][k], sh(-r * 0.9, 0, -r * 0.1, r * 0.4, '#fffaf0', [0.85, 0.7, 0.25][k] * l), sh(r * 1.02, r * 0.5, r * 0.3, r * 0.2, '#7d7399', [0, 0.35, 0.85][k]), sh(0, DOM * r * 1.04, 0, DOM * r * 0.7, '#a08d92', 0.45), (z) => { // the lines of the report run along the panel
          z.lineWidth = Math.max(2, r * 0.007);
          z.strokeStyle = rgba('#33407c', 0.34);
          z.beginPath();
          for (let i = 3; i < 10; i += 1) {
            if (text[k] && i > 5 && i < 9) continue;
            const w = (i / 10) * a;
            const [A, B2] = [rippe(mix(f0, f1, 0.13), r, w), rippe(mix(f0, f1, i % 3 ? 0.87 : 0.6), r, w)];
            z.moveTo(...A);
            z.quadraticCurveTo((A[0] + B2[0]) / 2, (A[1] + B2[1]) / 2 - 0.05 * r * w, ...B2);
          }
          z.stroke();
        });
      if (text[k] && a > 0.5) {
        const m = rippe((f0 + f1) / 2, r, 0.71);
        c.save();
        c.translate(m[0] * [0.98, 1, 0.98][k], m[1] - 0.012 * r);
        c.rotate([-0.5, 0, 0.5][k]);
        text[k].forEach((line, i) => type(c, line, 0, (i - (text[k].length - 1) / 2) * r * 0.105 + r * 0.03, { size: r * 0.1, align: 'center', color: '#1b1f4a', a: wann[k] }));
        c.restore();
      }
    }
    for (const f of RIPPE) form(c, limb(Array.from({ length: 9 }, (_, i) => rippe(f, r, i / 8)), [r * 0.008, r * 0.006], 24), '#4a4f7c', sh(0, 0, 0, r * 0.3, '#dfe6ff', 0.6));
    form(c, circlePts(0, -r * 0.09, r * 0.02, 20), P.g3, orb(-2, -r * 0.095, r * 0.018, P.g0, 0.9));
  });
}
/** The umbrella furled. x, y = where the bow of the handle hangs, long = from the bow to the point */
export function schirmZu(ctx, x, y, long, { rot = 0, l = 1, r = 0.4, flat = null } = {}) {
  scaled(ctx, x, y, long / 1000, (c) => {
    const wood = flat ?? '#a8632a';
    const steps = (...s) => (flat ? [] : s);
    form(c, limb([[-86, 58], [-84, 12], [-42, -12], [0, 14], [0, 190]], [21, 23, 24, 23, 21], 50), wood, ...steps(sh(-110, 0, -20, 40, '#ffd694', 0.8 * l), sh(40, 0, -10, 0, '#4a2416', 0.7)));
    form(c, limb([[0, 170], [0, 985]], [9, 6], 30), flat ?? '#4a4f7c');
    form(c, (q) => blob(q, [[-28, 214], [30, 208], [62, 330], [56, 560], [26, 860], [6, 940, 1], [-10, 930, 1], [-40, 700], [-60, 420], [-56, 300]]), flat ?? '#d9cdb4', ...steps(sh(-70, 0, 14, 0, '#fffaf0', 0.85 * l), sh(74, 0, 6, 0, r > 0.6 ? '#fff0cf' : '#6f668f', 0.8), sh(0, 960, 0, 700, '#7d7399', 0.5)));
    if (!flat) {
      for (const [p, col] of [[[[-34, 226], [-6, 520], [-14, 900]], '#8d83a4'], [[[22, 222], [34, 500], [4, 880]], '#7d7399']]) form(c, limb(p, [2, 5, 2], 30), rgba(col, 0.75));
      c.save();
      c.beginPath(); c.rect(-70, 200, 140, 760); c.clip();
      for (let i = 0; i < 7; i += 1) form(c, limb([[-46, 280 + i * 80], [40, 262 + i * 80]], [3, 3], 6), rgba('#33407c', 0.34));
      c.restore();
      form(c, limb([[-60, 470], [0, 486], [62, 462]], [13, 13, 13], 16), '#a8632a', sh(-60, 0, 10, 0, '#ffd694', 0.7 * l));
    }
  }, rot);
}

// ── 5.17: two million reports ──
export const STAPEL = { rows: 15, dz: 44, dx: 47 };
/** One row of paper stacks as a finished picture (W + 200 wide, 1000 high, drawn at −100, 0) and the line it stands on. Same height field, same camera as the mountain of 5.07 */
export const stapelreihe = (j) => {
  const z = -308 + j * STAPEL.dz;
  const see = sicht(FERN);
  return { foot: see(0, z + 20, 0)[1], picture: art(`s5 stapel ${j}`, W + 200, 1000, (c) => {
    c.translate(100, 0);
    const random = prng(200 + j);
    for (let i = 0; i < 53; i += 1) {
      const x = -1230 + i * STAPEL.dx;
      const h = hoehe(x + 20, z);
      const [jit, ton] = [random() - 0.5, random()];
      if (h < 8) continue;
      const share = clamp(h / 560);
      const [w, d] = [STAPEL.dx - 9, 32];
      const [A, Bq, C, D] = [see(x, z + d / 2, h), see(x + w, z + d / 2, h), see(x + w + jit * 8, z - d / 2, h), see(x + jit * 8, z - d / 2, h)];
      const [F, G] = [see(x, z + d / 2, 0), see(x + w, z + d / 2, 0)];
      const sun = step('#b9826a', '#ffe6b0', 0.25 + 0.6 * share + 0.15 * ton);
      form(c, [A, Bq, G, F], mixHex('#4a3a66', '#c79f86', 0.25 + 0.6 * share), sh(A[0] - 6, 0, A[0] + w * 0.8, 0, sun, 0.9), sh(0, F[1] + 10, 0, mix(F[1], A[1], 0.75), '#2b2558', 0.75));
      c.lineWidth = 1.4;
      c.strokeStyle = rgba('#35285a', 0.42);
      c.beginPath();
      for (let y = A[1] + 7; y < F[1] - 4; y += 7) { const o = 2.4 * Math.sin(y * 1.7 + i * 3); c.moveTo(A[0] + 1 + o, y); c.lineTo(Bq[0] - 1 + o, y); }
      c.stroke();
      form(c, [A, Bq, C, D], mixHex('#d9b994', '#fff3d2', 0.3 + 0.7 * share), sh(D[0] - 10, D[1], Bq[0], Bq[1], '#fffdf2', 0.8));
    }
  }) };
};

// ── 5.18, 5.19: a data centre at night ──
/** World → screen: x to the right, z towards us, h up */
export const saal = (x, z, h = 0) => { const k = 1 + z * 0.00062; return [W / 2 + x * k, 570 + z * 0.78 * k - h * 0.55 * k]; };
export const REIHE = { z: [-640, -400, -160, 80, 320, 560], blocks: [[-1500, -700], [-540, 40], [200, 780], [940, 1700]], tall: 96, deep: 84 };
/** All racks in the row j as a picture with a thousand quiet lights (W + 200 × 1300, drawn at −100, −100) */
export const rackreihe = (j) => art(`s5 racks ${j}`, W + 200, 1300, (c) => {
  c.translate(100, 100);
  const random = prng(300 + j);
  const z = REIHE.z[j];
  for (const [x0, x1] of REIHE.blocks) {
    const n = Math.round((x1 - x0) / 64);
    form(c, [saal(x0 - 6, z + 30), saal(x1 + 40, z + 30), saal(x1 + 24, z - 20), saal(x0, z - 20)], rgba('#03051a', 0.7));
    const { tall, deep } = REIHE;
    form(c, [saal(x0, z, tall), saal(x1, z, tall), saal(x1, z - deep, tall), saal(x0, z - deep, tall)], '#33407c', sh(...saal(x0, z - deep, tall), ...saal(x0 + 60, z + 90, tall), '#8fa9e6', 0.6));
    const [A, Bq, C, D] = [saal(x0, z, tall), saal(x1, z, tall), saal(x1, z, 0), saal(x0, z, 0)];
    form(c, [A, Bq, C, D], '#141b48', sh(0, A[1] - 4, 0, D[1], '#3f58a4', 0.6), sh(0, D[1] + 6, 0, mix(A[1], D[1], 0.5), '#080b28', 0.8));
    for (let i = 0; i < n; i += 1) {
      const [xa, xb] = [mix(x0, x1, i / n), mix(x0, x1, (i + 1) / n)];
      form(c, [saal(xa, z, tall), saal(xa + 3, z, tall), saal(xa + 3, z, 0), saal(xa, z, 0)], rgba('#060a26', 0.8));
      if (random() < 0.4) form(c, [saal(xa + 10, z - 14, tall), saal(xb - 10, z - 14, tall), saal(xb - 10, z - deep + 16, tall), saal(xa + 10, z - deep + 16, tall)], rgba('#1a2256', 0.7));
      for (let row = 0; row < 7; row += 1) for (let k = 0; k < 3; k += 1) {
        const v = random();
        if (v > 0.72) continue;
        const [lx, ly] = saal(mix(xa + 14, xb - 12, k / 2.2), z, 12 + row * 11);
        const s = 2.1 * (1 + z * 0.0006);
        form(c, poly(lx - s, ly - s * 0.8, s * (v < 0.2 ? 4 : 2), s * 1.6), v < 0.5 ? '#63c6e8' : v < 0.64 ? '#a9ecff' : '#4a7fd0');
      }
    }
  }
}, 1.3);

// ── 5.20 to 5.24: the engineer, the umbrella stand, the lab in section ──
/** The engineer in the light of the machine */
export const CYANLICHT = dress([WHO.engineer.look.coat[0], '#a8f0ff', WHO.engineer.look.coat[2]], 'deep');
/** Umbrella stand, x, y = middle of its foot, h = its height. schirm 0..1: the umbrella is in it */
export function staender(ctx, x, y, h, { schirm: voll = 1, l = 0.6, r = 0.4 } = {}) {
  if (voll > 0) schirmZu(ctx, x + h * 0.1, y - h * 1.52, h * 1.5, { rot: 0.05, l, r });
  scaled(ctx, x, y, h / 100, (c) => {
    form(c, (q) => q.ellipse(0, 1, 40, 6, 0, 0, 7), rgba('#04061c', 0.6));
    form(c, [[-30, -100], [30, -100], [26, 0], [-26, 0]], '#4a3a5c', sh(-34, 0, 6, 0, '#e8c08a', 0.7 * l), sh(34, 0, 4, 0, '#ffd9a0', 0.6 * r));
    form(c, (q) => q.ellipse(0, -100, 30, 5, 0, 0, Math.PI), '#4a3a5c');
    for (const yy of [-84, -20]) form(c, poly(-29, yy, 58, 5), P.g4, sh(-30, 0, 10, 0, P.g1, 0.8));
  });
}
export const SCHNITT = { floor: 900, wall: 1180, thick: 62, top: 648, rack: [600, 420, 170, 480] };
const schnittbild = () => art('s5 schnitt', W + 200, H + 200, (c) => {
  c.translate(100, 100);
  const { floor, wall, thick, top, rack } = SCHNITT;
  // outside
  c.drawImage(plate(900, H + 200, (x, y) => 0.08 + 0.6 * Math.exp(-((Math.hypot((x - 640) * 0.9, y - 360) / 420) ** 1.5)), [[0, '#0a0d30'], [0.4, '#232c62'], [0.75, '#8a6a6a'], [1, '#ffd394']], { grain: 0.3, seed: 221 }), wall, -100);
  for (const [x, y, w, col] of [[1290, 520, 170, '#0d1138'], [1470, 430, 150, '#0b0f34'], [1700, 560, 330, '#0d1138']]) form(c, poly(x, y, w, 500), col, sh(1730, 0, 1500, 0, '#6a5a78', 0.25));
  form(c, limb([[1690, 930], [1690, 300], [1664, 262], [1610, 256]], [9, 7, 6, 6], 40), '#0a0d2a', sh(1600, 0, 1700, 0, '#ffd394', 0.4));
  form(c, [[1560, 250], [1632, 250], [1620, 274], [1572, 274]], '#ffe9b8');
  form(c, poly(wall, floor + 8, 900, 300), '#10143c', sh(1620, floor, 1620, floor + 90, '#c98f6a', 0.6));
  // the room
  c.save();
  c.beginPath(); c.rect(-100, -100, wall + 100, H + 200); c.clip();
  c.drawImage(plate(wall + 100, H + 200, (x, y) => 0.1 + 0.42 * Math.exp(-((Math.hypot((x - 200) * 0.9, y - 700) / 430) ** 1.5)), [[0, '#080b2a'], [0.35, '#1a2256'], [0.7, '#4a4a78'], [1, '#c99a78']], { grain: 0.3, seed: 222 }), -100, -100);
  form(c, poly(-100, floor, wall + 100, 300), '#0f1338', sh(200, floor - 10, 200, floor + 120, '#a87a60', 0.5));
  // a table with a dark screen, a stool
  // the plan on the wall: every door is on it, this one is not
  form(c, poly(796, 214, 300, 236), rgba('#04061c', 0.5));
  form(c, poly(788, 204, 300, 236), '#31508f', sh(780, 200, 1000, 380, '#7fa3dc', 0.6));
  c.strokeStyle = '#dbe8ff'; c.lineWidth = 5; c.lineJoin = 'miter';
  c.beginPath();
  c.moveTo(826, 330); c.lineTo(826, 408); c.lineTo(1046, 408); c.lineTo(1046, 240); c.lineTo(826, 240); c.lineTo(826, 290);
  c.moveTo(930, 240); c.lineTo(930, 306); c.moveTo(930, 346); c.lineTo(930, 408);
  c.stroke();
  c.lineWidth = 2.5; c.beginPath(); c.arc(826, 330, 40, -Math.PI / 2, 0); c.moveTo(826, 330); c.lineTo(866, 330); c.arc(930, 346, 40, -Math.PI / 2, 0); c.moveTo(930, 346); c.lineTo(970, 346); c.stroke();
  for (const [px, py] of [[798, 214], [1078, 214]]) form(c, circlePts(px, py, 5, 16), P.g2);
  c.restore();
  // the wall, cut through. Ceiling, floor
  form(c, poly(wall, -100, thick, top + 100), '#4a3f62', sh(wall + thick + 6, 0, wall + 6, 0, '#e0a87a', 0.5));
  for (let y = -90; y < top; y += 34) form(c, limb([[wall + 4, y + 30], [wall + thick - 4, y]], [2, 2], 6), rgba('#120f30', 0.6));
  form(c, poly(-100, -100, wall + thick + 100, 176), '#2a2448', sh(0, 90, 0, 40, '#6a5a86', 0.6));
  form(c, poly(wall - 6, top - 16, thick + 12, 16), '#8b93bd', sh(0, top - 18, 0, top, '#eef4ff', 0.6));
  form(c, poly(wall - 4, floor, thick + 8, 14), '#8b93bd');
  // the machine
  const [x, y, w, h] = rack;
  form(c, poly(x + w, y + 20, 26, h - 20), '#0a0e30');
  form(c, poly(x, y, w, h), '#1b2354', sh(x - 10, 0, x + 80, 0, '#5a6cb0', 0.5), sh(0, y + h, 0, y + h * 0.4, '#070a24', 0.7));
  const random = prng(88);
  for (let i = 0; i < 9; i += 1) { form(c, poly(x + 12, y + 16 + i * 50, w - 24, 40), '#0c1138'); for (let k = 0; k < 12; k += 1) if (random() < 0.7) form(c, poly(x + 20 + k * 11, y + 30 + i * 50, 6, 4), random() < 0.6 ? '#4fc3e4' : '#a9ecff'); }
});
/** How high the mass of light stands at x: it pours out of the machine, squeezes through the hatch and rears up outside */
const pegel = (t, xl, xr, hi, ho, fluss) => (x) => {
  const { floor, wall, thick, top } = SCHNITT;
  const mid = wall + thick / 2;
  const q = clamp((x - xl) / (mid + 60 - xl));
  const stream = mix(1, 0.56, s2(q)) * clamp((x - xl) / 46) ** 0.5;
  const heap = Math.sin(Math.PI * clamp((x - xl) / (xr - xl))) ** 0.5;
  const inside = hi * mix(heap, stream, fluss);
  const p = clamp((x - (mid - 30)) / (xr - mid + 30));
  const outside = ho > 0 ? ho * Math.sin(Math.PI * p ** 1.35) ** 0.55 : 0;
  const room = ho > 0 ? floor - top - 8 + 620 * lin(thick / 2 + 2, 270, Math.abs(x - mid)) ** 0.72 : 900;
  const wave = 1 + 0.035 * Math.sin(x / 74 - t * 2.1) + 0.014 * Math.sin(x / 33 + t * 3.2);
  const neck = Math.abs(x - mid) < 90 && ho > 0 && x < xr - 20 ? 232 : 0;
  return Math.min(room, Math.max(x < mid + 40 || !ho ? inside : 0, outside, neck) * wave);
};
/** Its outline on the floor */
const masse = (t, xl, xr, hi, ho, fluss) => {
  const at1 = pegel(t, xl, xr, hi, ho, fluss);
  const pts = Array.from({ length: 131 }, (_, i) => { const x = mix(xl, xr, i / 130); return [x, SCHNITT.floor + 6 - at1(x)]; });
  return [...pts, [xr, SCHNITT.floor + 6], [xl, SCHNITT.floor + 6]];
};
/**
 * The lab of 5.22 cut open. innen 0..1 = how much of the machine lies in the room, aussen 0..1 = how much of it is outside, klappe 0..1 = the hatch is open, dampf = seconds since the outer half was cut off (−1 = not yet)
 * ganz: fn(ctx) draws what stands between the machine and the hatch, the man
 */
export function laborSchnitt(ctx, t, { innen = 1, aussen = 0.6, klappe = 1, dampf = -1, ganz = null } = {}) {
  const { floor, wall, thick, top, rack } = SCHNITT;
  ctx.drawImage(schnittbild(), -100, -100);
  halo(ctx, 1596, 280, 420, '#ffcf86', 0.75);
  regen(ctx, t, { n: 90, long: 76, slant: 0.16, speed: 1300, a: 0.42, box: [wall + thick + 120, -80, 760, floor + 60], seed: 21 });
  const xr = innen > 0 ? wall + thick + 20 + 480 * aussen : 0;
  const glow = Math.max(innen, 0);
  if (glow > 0.01) {
    halo(ctx, 940, 720, 760, P.c2, 0.42 * glow);
    halo(ctx, 900, floor + 30, 640, P.c2, 0.6 * glow, { flat: 0.16 });
  }
  const draussen = dampf >= 0 ? 1 - lin(0, 0.3, dampf) : aussen;
  if (draussen > 0.02) halo(ctx, wall + 330, 760, 560, P.c2, 0.6 * draussen);
  const body = (xl, xb, hi, ho, fluss = 1) => {
    const mid = wall + thick / 2;
    const lamps = [[mix(xl, mid, 0.5), hi, (mid - xl) * 0.62], ...(ho > 0 ? [[mix(mid, xb, 0.52), ho, Math.max(60, (xb - mid) * 0.62)]] : [])];
    form(ctx, masse(t, xl, xb, hi, ho, fluss), '#126094', ...lamps.map(([x, high, rr]) => orb(x, floor - high * 0.42, Math.max(rr, high * 0.72), '#35b9e2', 0.95, 1.3)), sh(xl - 10, 0, xl + 90, 0, '#58d4f2', 0.65), sh(xb + 10, 0, xb - 90, 0, '#7be6fa', 0.75),
      ...lamps.map(([x, high, rr]) => orb(x, floor - high * 0.36, Math.max(rr * 0.78, high * 0.5), '#a6f0ff', 0.9, 1.2)), ho > 0 && orb(mid, floor - 105, 190, '#d9fcff', 0.85), sh(0, floor + 12, 0, floor - 60, '#0f5a92', 0.45));
    if (ho > 0) form(ctx, poly(wall + 2, top + 10, thick - 4, floor - top - 10), null, sh(0, top, 0, top + 110, '#0b3f78', 0.55)); // the wall throws its shadow on it
    // the little lights of the rack run along inside it, all of them towards the hatch and out
    const high = pegel(t, xl, xb, hi, ho, fluss);
    const random = prng(91);
    ctx.save();
    ctx.fillStyle = '#f0ffff';
    for (let k = 0; k < 9; k += 1) for (let n = 0; n < 30; n += 1) {
      const [off, on] = [random(), random()];
      if (on > 0.62) continue;
      const run = (n / 30 + off * 0.02 + t * (0.035 + 0.008 * (k % 3))) % 1;
      const x = mix(xl + 14, xb - 16, run);
      const y = floor - 14 - (high(x) - 34) * ((k + 0.6) / 9.4);
      ctx.globalAlpha = 0.85 * glow * Math.min(1, run * 14, (1 - run) * 9) * (0.55 + 0.45 * Math.sin(t * 5 + n * 3 + k));
      if (ctx.globalAlpha > 0.02) ctx.fillRect(x, y, 13, 5);
    }
    ctx.restore();
    if (ho > 0) halo(ctx, mid, floor - 110, 210, '#d8fbff', 0.5);
  };
  if (innen > 0.01) {
    const xl = rack[0] + 24;
    if (aussen > 0.01 && dampf < 0) body(xl, xr, 430 * innen, 470 * Math.sqrt(aussen));
    else body(xl, mix(xl + 60, wall - 4, innen), 430 * innen, 0, dampf < 0 ? 1 : 1 - s2(lin(0, 0.4, dampf))); // cut off from the rest it sinks back into itself
  }
  if (dampf >= 0 && dampf < 0.17) { // the outer half does not go out like a lamp, it tears off within a few frames
    ctx.save();
    ctx.beginPath(); ctx.rect(wall + 1, -200, 1200, H + 400); ctx.clip();
    ctx.globalAlpha *= 1 - dampf / 0.17;
    body(rack[0] + 24, wall + thick + 500, 430, 470);
    ctx.restore();
  }
  if (dampf >= 0 && dampf < 2.2) { // what was outside comes off the wall, thins out and goes up with the rain steam
    const random = prng(23);
    for (let i = 0; i < 70; i += 1) {
      const [a, b, c, d] = [random(), random(), random(), random()];
      const life = clamp(dampf / (0.6 + 1.5 * d));
      const [x, y] = [wall + thick + 14 + 480 * a + 34 * Math.sin(dampf * 2.4 + i), floor - 16 - 420 * b * Math.sin(Math.PI * (0.1 + 0.8 * a)) - 330 * life * (0.4 + c)];
      const show = (1 - life) * lin(0, 0.17, dampf);
      if (show <= 0.01) continue;
      halo(ctx, x, y, 80 + 110 * c * (1 - life * 0.4), P.c2, 0.55 * show);
      form(ctx, limb([[x - 12, y + 46 + 40 * c], [x + 10 * Math.sin(i), y + 14], [x + 6, y - 30 - 40 * c]], [0.6, (2 + 5 * d) * show, 0.6], 24), rgba('#c4f7ff', 0.45 * show));
    }
  }
  ganz?.(ctx);
  // the hatch, hinged above, opens into the room
  const angle = mix(Math.PI / 2, Math.PI * 1.03, klappe);
  const long = floor - top - 4;
  const [ex, ey] = [wall - 5 + long * Math.cos(angle), top + 2 + long * Math.sin(angle)];
  form(ctx, limb([[wall - 5, top + 2], [ex, ey]], [9, 9], 12), '#6d79ac', sh(0, ey + 20, 0, ey - 14, klappe > 0.5 ? P.c1 : '#e0a87a', 0.7), sh(ex - 8, 0, ex + 90, 0, '#e8f2ff', 0.5));
  form(ctx, circlePts(wall - 5, top + 2, 11, 20), '#aab6dc');
  return [ex, ey];
}
/** Wet footprints on the floor of the lab. trocken(i) 0..1 = this one is dry */
export function nasseSpur(ctx, t, xs, trocken) {
  xs.forEach((x, i) => {
    const a = 1 - trocken(i);
    if (a <= 0.01) return;
    const y = SCHNITT.floor + (i % 2 ? 30 : 16);
    const k = 0.6 + 0.4 * a;
    form(ctx, (q) => { q.ellipse(x, y, 25 * k, 6 * k, 0, 0, 7); q.moveTo(x - 32 * k + 9, y); q.ellipse(x - 34 * k, y, 9 * k, 4.6 * k, 0, 0, 7); }, rgba('#93a9e6', 0.75 * a));
  });
}

// ── 5.25: the car in the drive ──
/** The car from the front. x, y = ground below its middle, w = its width. an = headlights, innen = light of the dashboard, fahrer 0..1 = somebody sits in it, spiegel 0..1 = a lit window lies in the glass (fenster: where, in units of 1000 = w) */
export const SPIEGEL = [-196, -604, 44, 58];
export function autoVorn(ctx, x, y, w, { an = 1, innen = 0.6, fahrer = 1, spiegel = 0, t = 0, look = '#0a0f30', lit = '#7f98d8' } = {}) {
  scaled(ctx, x, y, w / 1000, (c) => {
    form(c, (q) => q.ellipse(0, -4, 520, 26, 0, 0, 7), rgba('#030418', 0.85));
    for (const s of [-1, 1]) form(c, rrPts(s * 392 - 62, -186, 124, 186, 26, 60), '#05071c', sh(s * 392, 6, s * 392, -80, '#26305f', 0.4));
    // cabin
    form(c, (q) => blob(q, [[-400, -400], [-318, -640], [-240, -696], [0, -712], [240, -696], [318, -640], [400, -400]]), '#24346e', sh(0, -716, 0, -640, lit, 0.85), sh(-400, 0, -290, 0, lit, 0.35), sh(410, 0, 300, 0, '#0a0f30', 0.6));
    const glass = [[-338, -412], [-262, -628], [-190, -656], [0, -664], [190, -656], [262, -628], [338, -412]];
    c.save();
    c.beginPath();
    glass.forEach(([a, b], i) => (i ? c.lineTo(a, b) : c.moveTo(a, b)));
    c.closePath();
    c.clip();
    form(c, poly(-400, -700, 800, 320), '#0b1138', sh(-200, -700, 60, -420, '#33478c', 0.55));
    halo(c, 150, -400, 230, '#ffc277', 0.75 * innen);
    if (fahrer) {
      form(c, (q) => blob(q, [[58, -380], [66, -470], [112, -500], [188, -500], [236, -470], [246, -380]]), '#070a24', sh(150, -396, 150, -480, '#e0a060', 0.6 * innen));
      form(c, (q) => blob(q, [[112, -548], [124, -604], [152, -618], [180, -604], [190, -548], [176, -508], [152, -496], [128, -508]]), '#070a24', sh(150, -484, 150, -560, '#e8a868', 0.75 * innen));
      form(c, (q) => { q.ellipse(150, -396, 86, 48, 0, Math.PI, 0); q.ellipse(150, -396, 74, 37, 0, 0, Math.PI, true); }, '#05071c', sh(0, -400, 0, -450, '#e0a060', 0.6 * innen));
    }
    if (spiegel > 0) { // a window of the house lies in the glass
      const [sx, sy, sw, sh1] = SPIEGEL;
      halo(c, sx + sw / 2, sy + sh1 / 2, 120, P.amber, 0.7 * spiegel);
      form(c, [[sx + 6, sy], [sx + sw + 6, sy], [sx + sw, sy + sh1], [sx, sy + sh1]], rgba('#ffdf98', spiegel));
    }
    form(c, [[-262, -664], [-130, -664], [-240, -400], [-372, -400]], rgba('#9fb8f0', 0.09));
    const random = prng(251); // drops on the glass
    for (let i = 0; i < 70; i += 1) { const [a, b, d] = [random(), random(), random()]; form(c, circlePts(-330 + 660 * a, -650 + 240 * ((b + t * 0.02 * d) % 1), 1.4 + 2.6 * d, 10), rgba('#c4d6ff', 0.5)); }
    c.restore();
    for (const s of [-1, 1]) { form(c, limb([[s * 330, -424], [s * 380, -440]], [10, 10], 6), '#0c1238'); form(c, (q) => blob(q, [[s * 372, -496], [s * 440, -490], [s * 452, -448], [s * 432, -424], [s * 372, -430]]), '#1b2858', sh(0, -500, 0, -450, lit, 0.7)); }
    // hood and front
    form(c, (q) => blob(q, [[-486, -150], [-494, -300], [-440, -386], [-330, -424], [0, -440], [330, -424], [440, -386], [494, -300], [486, -150], [440, -92], [0, -84], [-440, -92]]), '#22326c', sh(0, -446, 0, -330, lit, 0.8), sh(0, -70, 0, -230, '#070a24', 0.85), sh(-500, 0, -360, 0, lit, 0.3));
    form(c, limb([[-250, -414], [-210, -330]], [3, 2], 8), rgba('#0a0f30', 0.7));
    form(c, limb([[250, -414], [210, -330]], [3, 2], 8), rgba('#0a0f30', 0.7));
    form(c, rrPts(-206, -300, 412, 76, 22, 80), '#060920', sh(0, -224, 0, -262, '#3a4c90', 0.5));
    for (let i = 0; i < 4; i += 1) form(c, poly(-196, -288 + i * 17, 392, 4), rgba('#4a5fa8', 0.6));
    form(c, poly(-440, -176, 880, 9), rgba('#7f98d8', 0.45));
    form(c, rrPts(-78, -164, 156, 42, 6, 40), '#8f98bd', sh(0, -110, 0, -150, '#3a4474', 0.6));
    for (const s of [-1, 1]) {
      form(c, (q) => blob(q, [[s * 250, -302], [s * 350, -334], [s * 448, -322], [s * 462, -276], [s * 390, -242], [s * 272, -252]]), mixHex('#4a5c96', '#fff6d6', an), an > 0.05 ? orb(s * 352, -288, 90, '#ffffff', an) : sh(0, -340, 0, -260, '#a9bdf0', 0.5));
    }
  });
  if (an > 0.01) for (const s of [-1, 1]) {
    const [hx, hy] = [x + s * 0.352 * w, y - 0.288 * w];
    halo(ctx, hx, hy, 0.42 * w, '#ffe9b0', 0.8 * an);
    halo(ctx, hx, hy, 0.95 * w, '#ffd58a', 0.3 * an);
  }
}

// ── 5.31: one lab, twice ──
export const LABOR = { hatch: [420, 345, 200, 250], floor: 640, slit: 26 };
const laborbild = (hell) => art(`s5 labor ${hell}`, 960, H + 40, (c) => {
  const { hatch: [x, y, w, h], floor } = LABOR;
  c.drawImage(plate(960, floor, (px, py) => 0.08 + (hell ? 0.62 : 0.3) * Math.exp(-((Math.hypot((px - 740) * 0.9, py - 120) / 440) ** 1.5)), [[0, '#080b2a'], [0.35, '#1b2458'], [0.65, '#4a4f86'], [1, hell ? '#e0b48a' : '#7f8fc6']], { grain: 0.3, seed: 311 }), 0, 0);
  c.drawImage(plate(960, H + 40 - floor, (px, py) => 0.1 + (hell ? 0.5 : 0.24) * Math.exp(-((Math.hypot((px - 740) * 0.7, (py - 160) * 1.6) / 420) ** 1.6)), [[0, '#070a24'], [0.4, '#1b2150'], [1, hell ? '#c99a78' : '#6476b4']], { grain: 0.3, seed: 312 }), 0, floor);
  form(c, poly(0, floor - 16, 960, 18), '#0c1034');
  // the plan
  form(c, poly(424, 118, 196, 146), '#31508f', sh(420, 100, 560, 230, '#7fa3dc', 0.6));
  c.strokeStyle = '#dbe8ff'; c.lineWidth = 4;
  c.beginPath(); c.moveTo(450, 196); c.lineTo(450, 240); c.lineTo(594, 240); c.lineTo(594, 142); c.lineTo(450, 142); c.lineTo(450, 168); c.moveTo(520, 142); c.lineTo(520, 184); c.moveTo(520, 210); c.lineTo(520, 240); c.stroke();
  // the machine
  form(c, poly(96, 170, 176, floor + 40 - 170), '#18204e', sh(280, 0, 190, 0, '#6f80c0', 0.45), sh(0, floor + 40, 0, 420, '#070a24', 0.7));
  form(c, poly(78, 190, 18, floor + 40 - 190), '#0a0e30');
  const random = prng(66);
  for (let i = 0; i < 9; i += 1) { form(c, poly(108, 186 + i * 52, 152, 42), '#0b1036'); for (let k = 0; k < 12; k += 1) if (random() < 0.7) form(c, poly(116 + k * 11, 202 + i * 52, 6, 4), random() < 0.6 ? '#4fc3e4' : '#a9ecff'); }
  // the frame of the hatch
  form(c, poly(x - 16, y - 16, w + 32, h + 32), '#6d79ac', sh(x + w + 20, 0, x + 40, 0, hell ? '#ffe0b0' : '#c4d2f6', 0.6), sh(0, y + h + 20, 0, y + h - 40, '#2a3468', 0.7));
  form(c, poly(x, y, w, h), '#05071c');
  // lamp
  form(c, limb([[740, -10], [740, 40]], [4, 4], 6), '#0a0e30');
  form(c, [[690, 40], [790, 40], [812, 78], [668, 78]], '#39457e', sh(0, 80, 0, 40, hell ? '#ffe2a0' : '#8fa9e6', 0.7));
  if (hell) form(c, poly(672, 78, 136, 7), '#fff3cf');
});
/** One lab from the front, 960 px wide, x = its left edge. spiegel: mirrored. klappe 0..1 = the hatch is open, 1 = a slit of 26 × 250 px, middle (520, 470) or mirrored. licht 0..1 = its lamp */
export function labor(ctx, x, w, { klappe = 0, licht = 1, spiegel = false, dunkel = 0 } = {}) {
  scaled(ctx, spiegel ? x + w : x, 0, w / 960, (c) => {
    if (spiegel) c.scale(-1, 1);
    const { hatch: [hx, hy, hw, hh], floor, slit } = LABOR;
    c.drawImage(laborbild(licht > 0.5), 0, 0, 960, H + 40);
    if (licht > 0.5) halo(c, 740, 130, 420, '#ffd58a', 0.42 * (1 - dunkel));
    if (dunkel > 0) form(c, poly(-2, -10, 964, H + 60), rgba('#05071c', 0.72 * dunkel));
    const open = (slit / 2) * klappe;
    if (klappe > 0) form(c, poly(hx + hw / 2 - open, hy, open * 2, hh), '#ffe2a0');
    for (const s of [-1, 1]) {
      const x0 = s < 0 ? hx : hx + hw / 2 + open;
      form(c, poly(x0, hy, hw / 2 - open, hh), mixHex('#4a5890', '#232c5c', dunkel), sh(x0 - 6, hy, x0 + 90, hy + 60, mixHex('#a9b9ea', '#3f4d86', dunkel), 0.55), sh(0, hy + hh + 6, 0, hy + hh - 90, '#1a2150', 0.7));
      for (const yy of [40, 200]) form(c, poly(x0 + 14, hy + yy, hw / 2 - open - 28, 5), rgba('#141a48', 0.55));
      if (klappe > 0) form(c, poly(s < 0 ? x0 + hw / 2 - open - 5 : x0, hy, 5, hh), rgba('#ffe2a0', klappe));
    }
    if (klappe > 0) {
      halo(c, hx + hw / 2, hy + hh / 2, 330, '#ffd58a', 0.75 * klappe);
      form(c, [[hx + hw / 2 - open, floor], [hx + hw / 2 + open, floor], [hx + hw / 2 + 150, H + 20], [hx + hw / 2 - 70, H + 20]], rgba('#ffdf9c', 0.42 * klappe), sh(0, floor, 0, H, '#ffefc4', 0.6 * klappe));
    }
  });
}
