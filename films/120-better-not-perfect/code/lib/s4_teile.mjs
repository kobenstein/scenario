// Film #120, station 4 (already here, and the catch): what this station draws itself.
//
// Meant to be used again by the end of the film:
//   schuhschachtel(ctx, x, y, w, { t, figur, hoch, licht, deckel, daran, schatten })   the hall as a model for films in a shoe box that lies on its long side.
//        x, y = middle of the front edge of its floor · w = width of its opening in px, its height is 0.5625 · w (16:9: a picture or a clip fits in)
//        figur 0..1 = the tiny you stands in it (0 = nobody) · hoch = px the figure still hangs above its place · licht 0..1 = the lamp shines in
//        deckel 0..1 = the lid stands up behind it · daran(c, w) = what hangs on the lid, origin in the middle of its upper edge · schatten 0..1 = shadow on the table
//        SCHACHTEL.ort(w) = [dx, dy] from x, y to the place of the figure · SCHACHTEL.figur · w = its height · SCHACHTEL.oben(w) = dy of the upper edge · SCHACHTEL.deckel · w = height of the lid
//        Example: schuhschachtel(ctx, 960, 968, 900, { t, figur: 1, licht: 1 })
//   einBrett, schritte, haken14 … draw a whole picture: (ctx, t, s)
// Parts: otterLauf (otter on all fours) · otterWache (otter upright from behind, one paw up) · fischTasche (the bag in the shape of a fish, offen 0..1 = cut open) · brett (a board, four corners)
//   abdruckForm (outline of a print, with or without a shoe) · rauchKugel (the world as smoke) · gussform (the mould for the world)
// Ways between pictures: treppeZurStrasse (up the stairs onto the street) · strasseZumSteg (the camera turns onto the crossing) · sticker (a corner is pulled off) · oeffnet (a shape becomes four corners, these open to the picture)
import {
  art, at, blob, circlePts, clamp, dress, even, form, H, halo, limb, lin, memo, mix, mixHex, morph, orb, P, personF, personS, plate, prng, q4, rgba, ring, s2, scaled, sh, soft, spline, spoken, type, W, words, worldDots, xo, zoomTo,
} from '../../../../bausatz/index.mjs';
import { scrawl } from '../../../../bausatz/handwriting.mjs';
import { hand, handAt, makeThing, space, turnedBody } from '../../../../bausatz/hands.mjs';
import { anlage, COAT, flur, flurBild, holz, lampe, lichtkreis, matte, MUSTER, NACHT, perle, pfosten, SCHUH, schuh, senkel, strich, WHO, zettel } from './f120_teile.mjs';
import * as S2 from './s2_teile.mjs';
import { handBild, POSE } from './s2_teile.mjs';
import { bild, fenster, grund, otterKopf } from './s3_teile.mjs';
import { duOben } from './hook_teile.mjs';

export const poly = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
export const ALL = poly(-80, -80, W + 160, H + 160);
export const stufe = (u, n = 16) => Math.round(clamp(u) * n) / n;
const farbe = (a, b, u) => mixHex(a, b, stufe(u));
/** Seconds of a spoken phrase of this station, whichever shot asks */
export const wann = (s, phrase, nth = 0) => s.T.G(phrase, nth, s.r('4.01') - 0.2);
export const wannEnde = (s, phrase, nth = 0) => s.T.GE(phrase, nth, s.r('4.01') - 0.2);
/** A finished picture at its place */
const einmal = (ctx, key, x, y, w, h, draw, d = 1) => ctx.drawImage(art(`s4 ${key}`, w, h, (c) => { c.translate(-x, -y); draw(c); }, d), x, y, w, h);

// ── 4.01, 4.02 · the bathing jetty in fifty years. Light: the noon sun, upper left ──
const stegHimmel = grund('s4 steg himmel', (x, y) => 0.12 + 0.8 * (y / 470) ** 1.25 + 0.22 * Math.exp(-((Math.hypot(x - 300, y - 60) / 620) ** 2)), [[0, '#2f87b8'], [0.35, '#6cbcc8'], [0.7, '#c9e8d2'], [1, '#fff4cf']], { h: 640 });
const uferFern = (c) => { // the far bank: small houses, trees
  const r = prng(401);
  const walls = ['#e9c9a0', '#d9a58a', '#f0dcb4', '#b98a8c', '#c9b79a', '#8fa8b4'];
  form(c, (q) => { q.moveTo(-100, 440); blob(q, [[-100, 380], [160, 330], [520, 366], [900, 340], [1300, 372], [1700, 330], [2020, 372]], { close: false, move: false }); q.lineTo(2020, 440); q.closePath(); }, '#5c9a86', sh(0, 320, 0, 400, '#d6ecc0', 0.6));
  for (let i = 0; i < 46; i += 1) {
    const x = -80 + i * 46 + r() * 14;
    const [w, h] = [36 + r() * 16, 40 + r() * 52];
    if (i % 5 === 3) { form(c, circlePts(x + 16, 412, 28 + r() * 12, 30), '#3f7f62', orb(x + 6, 396, 26, '#dff0ae', 0.75)); continue; }
    const col = walls[Math.floor(r() * 6)];
    form(c, poly(x, 436 - h, w, h + 6), col, sh(x, 0, x + w * 0.8, 0, '#fff6dc', 0.55), sh(x + w + 4, 0, x + w * 0.5, 0, '#6a5a80', 0.5));
    form(c, [[x - 4, 437 - h], [x + w / 2, 437 - h - 18 - r() * 16], [x + w + 4, 437 - h]], '#8a5a56', sh(x, 0, x + w, 0, '#f0b890', 0.6));
    for (let k = 0; k < 4; k += 1) form(c, poly(x + 7 + (k % 2) * (w * 0.42), 446 - h + Math.floor(k / 2) * 20, 7, 11), '#53617e');
  }
  form(c, poly(-100, 434, W + 200, 12), '#c9b58e', sh(0, 430, 0, 446, '#fff0cc', 0.5));
};
const wasserFern = grund('s4 steg wasser', (x, y) => 0.92 - 0.72 * ((y - 440) / 620) ** 0.62 + 0.1 * Math.exp(-(((x - 340) / 330) ** 2)) + 0.028 * Math.sin(y / 7 + 3 * Math.sin(x / 130)), [[0, '#0b3d50'], [0.35, '#14707a'], [0.65, '#4fb0a2'], [1, '#e2f6dc']], { y: 440, h: 740 });
/** Glints on water seen at an angle: they open and close */
function glitzern(ctx, t, { n = 70, seed = 9, x0 = -40, x1 = 1960, y0 = 450, y1 = 1000, hx = 340, wide = 420, big = 1, colour = '#ffffff' } = {}) {
  const r = prng(seed);
  ctx.save();
  ctx.fillStyle = rgba(colour, 0.85);
  ctx.beginPath();
  for (let i = 0; i < n; i += 1) {
    const [q, p, a, b] = [r(), r(), r(), r()];
    const y = mix(y0, y1, q ** 1.4);
    const near = (y - y0) / (y1 - y0);
    const x = i % 3 ? clamp(hx + (p - 0.5) * 2 * wide * (0.5 + near), x0, x1) : mix(x0, x1, p);
    const live = Math.max(0, Math.sin(t * (1.1 + a) + b * 6.28)) ** 1.5;
    const w = (10 + 46 * near) * live * big;
    if (w < 1.5) continue;
    const h = (1.6 + 4.4 * near) * live * big;
    ctx.moveTo(x - w, y);
    ctx.quadraticCurveTo(x, y - h * 1.4, x + w, y);
    ctx.quadraticCurveTo(x, y + h * 1.4, x - w, y);
  }
  ctx.fill();
  ctx.restore();
}
/** The yellow coat on a peg: x, y = the peg */
function mantelAmHaken(ctx, x, y, h, swing) {
  const [coat, lit, dark] = WHO.you.look.coat;
  scaled(ctx, x, y, h / 1000, (c) => {
    c.rotate(swing);
    const flat = swing * 260;
    const sleeve = (side) => [[side * 150, 170], [side * 236, 420], [side * 214 - flat, 690]];
    form(c, limb(sleeve(1), [70, 62, 50]), mixHex(coat, dark, 0.32), sh(300, 0, 180, 0, dark, 0.7), sh(0, 740, 0, 640, dark, 0.5));
    form(c, (q) => blob(q, [[-40, 60], [44, 60], [168, 130], [206, 420], [226 - flat, 900], [120 - flat, 968], [0 - flat, 950], [-130 - flat, 972], [-236 - flat, 900], [-210, 420], [-172, 130]]), coat,
      sh(-250, 300, -40, 340, lit, 0.95), sh(250, 500, 40, 460, dark, 0.75), sh(0, 1000, 0, 720, dark, 0.45));
    form(c, limb(sleeve(-1), [72, 64, 52]), coat, sh(-310, 0, -170, 0, lit, 0.95), sh(-120, 0, -200, 0, dark, 0.5));
    form(c, limb([[6, 210], [2, 560], [-flat, 940]], [5, 6, 6]), dark);
    for (let i = 0; i < 4; i += 1) form(c, circlePts(34 - (flat * i) / 6, 300 + i * 150, 13, 20), dark, orb(30, 296 + i * 150, 9, lit, 0.7));
    for (const side of [-1, 1]) form(c, [[side * 60 - flat * 0.6, 660], [side * 176 - flat * 0.6, 650], [side * 178 - flat * 0.6, 690], [side * 60 - flat * 0.6, 700]], mixHex(coat, dark, 0.35), sh(0, 650, 0, 700, lit, 0.4));
    form(c, (q) => blob(q, [[-128, 150], [-96, 36], [0, -14], [96, 36], [128, 150], [60, 250], [0, 280], [-60, 250]]), mixHex(coat, dark, 0.12), sh(-140, 60, 0, 110, lit, 0.95), sh(140, 200, 20, 150, dark, 0.7));
    form(c, (q) => blob(q, [[-66, 110], [0, 40], [66, 110], [34, 196], [0, 214], [-34, 196]]), dark, sh(-60, 0, 20, 0, '#5a2a10', 0.4));
    form(c, limb([[-14, 44], [0, -6], [16, 44]], [7, 7, 7]), dark);
  });
}
const ALT2 = { look: dress(['#2f7a78', '#ffe6b0', '#173f4c'], 'deep', { hair: '#e4e2ee' }), hair: 'bun' }; // an old friend, only here
const DECK = 650;
/** The picture of 4.01 without the sticker */
export function badesteg(ctx, t, s) {
  stegHimmel(ctx);
  halo(ctx, 300, 40, 620, '#fff6cf', 0.75);
  einmal(ctx, 'ufer fern', -100, 280, W + 200, 180, uferFern);
  wasserFern(ctx);
  glitzern(ctx, t, { n: 90, y1: 960 });
  // far out somebody floats home already: a head, and a bright fish in front of it
  for (const [x0, y, k, fish] of [[1180, 520, 1, '#ff8fb0'], [1560, 548, 1.3, '#7fe0d0'], [420, 560, 1.25, '#f3a6d8']]) {
    const x = x0 - (t - s.a) * 26 * k;
    const bob = 2 * Math.sin(t * 2.2 + x0);
    form(ctx, (q) => blob(q, [[x - 58 * k, y - 4 + bob], [x - 40 * k, y - 20 * k + bob], [x - 14 * k, y - 8 * k + bob], [x - 2 * k, y - 16 * k + bob], [x - 4 * k, y + 4 + bob], [x - 40 * k, y + 5 + bob]]), fish, sh(0, y - 22 * k, 0, y, '#ffffff', 0.6));
    form(ctx, circlePts(x + 18 * k, y - 10 * k + bob, 11 * k, 24), '#3a2230', orb(x + 14 * k, y - 15 * k + bob, 9 * k, '#d79a70', 0.8));
    form(ctx, (q) => q.ellipse(x - 14 * k, y + 5, 62 * k, 4 * k, 0, 0, 7), rgba('#eafff4', 0.7));
  }
  // the jetty: other piles in its shadow, the deck, its boards
  einmal(ctx, 'steg', -100, 560, W + 200, 420, (c) => {
    form(c, poly(-100, 700, W + 200, 150), null, sh(0, 690, 0, 856, '#06283a', 0.72));
    for (const x of [180, 610, 1330, 1760]) {
      form(c, poly(x - 24, 696, 48, 130), '#4a2f35', sh(x - 26, 0, x + 6, 0, '#a5714c', 0.6));
      form(c, (q) => q.ellipse(x, 826, 44, 7, 0, 0, 7), rgba('#d6f4e6', 0.6));
    }
    form(c, [[-100, 612], [W + 100, 612], [W + 100, DECK], [-100, DECK]], '#e2b87c', sh(0, 606, 0, 650, '#fff3cd', 0.75));
    for (let i = 0; i < 34; i += 1) form(c, [[-90 + i * 62 + (i * 62 - 960) * 0.02, 612], [-87 + i * 62 + (i * 62 - 960) * 0.02, 612], [-86 + i * 62, DECK], [-91 + i * 62, DECK]], '#8a5a3c');
    c.save(); c.beginPath(); c.rect(-100, DECK, W + 200, 50); c.clip();
    for (let i = 0; i < 3; i += 1) c.drawImage(holz('s4 deck', 900, 60, { tone: 'tag', knots: [[0.3, 0.5, 0.05], [0.8, 0.4, 0.04]] }), -100 + i * 900, DECK - 4);
    c.restore();
    form(c, poly(-100, DECK, W + 200, 50), null, sh(0, DECK + 54, 0, DECK + 12, '#5a3428', 0.75), sh(0, DECK - 2, 0, DECK + 8, '#fff6da', 0.8));
    // the shadow of the post and of the two falls to the right
    form(c, [[1075, 614], [1130, 614], [1260, DECK], [1075, DECK]], rgba('#5a3440', 0.55));
    form(c, [[1440, 640], [1560, 616], [1620, 616], [1540, DECK], [1420, DECK]], rgba('#5a3440', 0.45));
  });
  // two people who grow old here, with their feet in the river
  const wasser = 812;
  ctx.save();
  ctx.beginPath(); ctx.rect(1100, 0, 900, wasser); ctx.clip();
  personF(ctx, 1340, 836, 590, { ...WHO.old, t, sit: 1, arms: 'down', l: 1, r: 0.25, turn: 0.55 + 0.2 * Math.sin(t * 0.9), nod: 0.1 });
  personF(ctx, 1590, 836, 560, { ...ALT2, t: t + 2, sit: 1, short: 1, arms: 'pocket', l: 1, r: 0.25, turn: -0.75 + 0.15 * Math.sin(t * 1.1), nod: 0.2 * Math.sin(t * 2.3) });
  ctx.restore();
  for (const [x, k] of [[1306, 0], [1378, 2], [1556, 1], [1624, 3]]) for (let i = 0; i < 3; i += 1) {
    const u = ((t * 0.55 + k * 0.27 + i / 3) % 1);
    ctx.save();
    ctx.globalAlpha *= 0.8 * (1 - u);
    ctx.strokeStyle = '#eafff2';
    ctx.lineWidth = 3.5 * (1 - u) + 0.6;
    ctx.beginPath();
    ctx.ellipse(x, wasser, 20 + 64 * u, 5 + 14 * u, 0, 0, 7);
    ctx.stroke();
    ctx.restore();
  }
  // one shoe on the boards, its lace over the edge
  schuh(ctx, 520, 644, 168, { flip: true, swing: 0.25 * Math.sin(t * 1.7), l: 0.5, r: 1 });
  // the post, 230 wide, the coat on it
  pfosten(ctx, 960, -80, 968, 230, { tone: 'tag', size: 'fern' });
  form(ctx, poly(808, 860, 267, 108), null, sh(0, 980, 0, 884, '#2f4a3a', 0.85));
  ctx.save();
  ctx.globalAlpha *= 0.5;
  for (let i = 0; i < 6; i += 1) { const [y, dx] = [986 + i * 20, 12 * Math.sin(t * 2 + i * 1.3)]; form(ctx, poly(838 + dx + i * 4, y, 244 - i * 9, 11), i % 2 ? '#d9a566' : '#9a6a44'); }
  ctx.restore();
  for (const [k, a] of [[0, 0.75], [1, 0.4]]) { ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = '#effff4'; ctx.lineWidth = 5 - 2 * k; ctx.beginPath(); ctx.ellipse(941, 966, 150 + k * 46 + 6 * Math.sin(t * 2 + k), 13 + k * 7, 0, 0.1, 3.05); ctx.stroke(); ctx.restore(); }
  form(ctx, limb([[906, 186], [866, 176], [842, 160]], [13, 12, 14]), '#6b3a20', sh(840, 150, 880, 190, '#ffe6ae', 0.9));
  form(ctx, [[930, 250], [1075, 236], [1075, 640], [968, 660]], rgba('#5a3440', 0.4));
  mantelAmHaken(ctx, 856, 168, 470, 0.022 * Math.sin(t * 1.3) + 0.012 * Math.sin(t * 2.9));
  // leaves of a willow, right in front of the lens
  [0, 1, 0, 0, 1, 2, 1, 2].forEach((k, i) => {
    ctx.save();
    ctx.translate(-34 + i * 72, -70 - (i % 3) * 22);
    ctx.rotate(-0.05 + 0.034 * Math.sin(t * 0.9 - i * 0.55) + 0.014 * Math.sin(t * 2.1 - i * 0.9));
    ctx.drawImage(weidenzweig(k), -130, 0, 260, 760);
    ctx.restore();
  });
}
/** A branch of a willow that hangs down, k 0..2 = long … short, its top at (130, 0) */
const weidenzweig = (k) => soft(`s4 weidenzweig ${k}`, 260, 760, (c) => {
  const r = prng(60 + k * 7);
  const lang = [660, 520, 380][k];
  const zug = spline([[130, -10], [138 - 12 * k, lang * 0.36], [120 + 6 * k, lang * 0.72], [142, lang]], 60);
  form(c, limb(zug, zug.map((_, i) => 6 - 4 * (i / (zug.length - 1)))), '#6d7a3a');
  const n = Math.round(lang / 21);
  for (let i = 1; i <= n; i += 1) {
    const [x, y] = zug[Math.min(zug.length - 1, Math.round((i / n) * (zug.length - 1)))];
    const g = Math.PI / 2 + (i % 2 ? 1 : -1) * (0.34 + 0.34 * r());
    const [l, b] = [62 + 30 * r(), 8 + 4 * r()];
    const [tx, ty, mx, my] = [x + Math.cos(g) * l, y + Math.sin(g) * l, x + Math.cos(g) * l * 0.42, y + Math.sin(g) * l * 0.42];
    const [nx, ny] = [-Math.sin(g) * b, Math.cos(g) * b];
    form(c, (q) => { q.moveTo(x, y); q.quadraticCurveTo(mx + nx * 1.7, my + ny * 1.7, tx, ty); q.quadraticCurveTo(mx - nx * 1.7, my - ny * 1.7, x, y); }, ['#3f7048', '#5c9a52', '#86b862', '#4d8450'][Math.floor(r() * 4)], sh(x - 20, y, x + 14, y + 18, '#eaf6a4', i % 2 ? 0.3 : 0.75));
  }
}, 4);
/** The future comes off like a sticker, from the upper right corner. L = how far, in px along the edges */
export function sticker(ctx, L, oben, unten, t = 0) {
  if (L <= 0) return oben(ctx);
  unten(ctx);
  const [p, q] = [[W + 80 - L, -80], [W + 80, -80 + L]]; // the fold
  fenster(ctx, [[-90, -90], p, q, [W + 90, H + 90 + L], [-90, H + 90]].map(([x, y]) => [x, y]), oben);
  const [mx, my] = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
  const reach = (L / Math.SQRT2) * mix(0.62, 0.3, lin(700, 3000, L)) + 26 * Math.sin(t * 1.1) * lin(3200, 1200, L);
  const [dx, dy] = [-Math.SQRT1_2 * reach, Math.SQRT1_2 * reach];
  const along = (k, out) => [mix(p[0], q[0], k) + dx * out, mix(p[1], q[1], k) + dy * out];
  const flap = [p, along(0.16, 0.52), along(0.36, 0.9), along(0.47, 1.0), along(0.55, 0.985), along(0.7, 0.82), along(0.87, 0.42), q];
  const path = (off) => (c) => { const f = flap.map(([x, y]) => [x - off, y + off]); c.moveTo(...f[0]); blob(c, f, { close: false, move: false }); c.closePath(); };
  form(ctx, path(30), rgba('#0a2436', 0.38));
  form(ctx, path(12), rgba('#0a2436', 0.32));
  form(ctx, path(0), '#efe4cb', sh(mx, my, mx + dx * 0.34, my + dy * 0.34, '#b79f8c', 0.75), sh(mx + dx * 0.12, my + dy * 0.12, mx + dx * 0.55, my + dy * 0.55, '#fffdf2', 0.0), sh(mx + dx * 1.05, my + dy * 1.05, mx + dx * 0.4, my + dy * 0.4, '#ffffff', 0.9));
  form(ctx, limb([p, [mx, my], q], [5, 7, 5]), '#fffaf0');
}

// ── 4.03 · the Rhine in Basel from straight above, north is up. Light: noon, from the upper left; houses throw their shadow to the lower right ──
/** The middle of the river: it comes from the east and bends to the north. u 0..1 → [x, y] */
const LAUF = memo('s4 rhein lauf', () => spline([[2560, 1010], [2140, 938], [1720, 846], [1330, 706], [1050, 500], [900, 240], [850, -60], [840, -420]], 300));
const HALB = 232; // half its width
const flussAn = (u, across = 0) => {
  const i = clamp(u) * (LAUF.length - 1);
  const k = Math.min(LAUF.length - 2, Math.floor(i));
  const [a, b] = [LAUF[k], LAUF[k + 1]];
  const [x, y] = [mix(a[0], b[0], i - k), mix(a[1], b[1], i - k)];
  const far = LAUF[Math.min(LAUF.length - 1, k + 6)];
  const near = LAUF[Math.max(0, k - 5)];
  const rot = Math.atan2(far[1] - near[1], far[0] - near[0]);
  return { x: x - Math.sin(rot) * across, y: y + Math.cos(rot) * across, rot };
};
const flussForm = (half) => { const l = []; const r = []; for (let i = 0; i <= 60; i += 1) { const a = flussAn(i / 60, -half); const b = flussAn(i / 60, half); l.push([a.x, a.y]); r.unshift([b.x, b.y]); } return [...l, ...r]; };
const abstandFluss = (x, y) => { let best = 1e9; for (let i = 0; i < LAUF.length; i += 6) best = Math.min(best, Math.hypot(LAUF[i][0] - x, LAUF[i][1] - y)); return best; };
/** A house from above: gable roof with a bright and a dark side, its shadow */
function dach(c, x, y, w, h, rot, colour, { schatten = 26 } = {}) {
  c.save();
  c.translate(x, y);
  const [sx, sy] = [Math.cos(-rot) * schatten - Math.sin(-rot) * schatten * 0.8, Math.sin(-rot) * schatten + Math.cos(-rot) * schatten * 0.8];
  c.rotate(rot);
  form(c, [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2 + sx, -h / 2 + sy], [w / 2 + sx, h / 2 + sy], [-w / 2 + sx, h / 2 + sy], [-w / 2, h / 2]], rgba('#1d2748', 0.5));
  form(c, poly(-w / 2, -h / 2, w, h / 2), colour, sh(0, -h / 2, 0, h * 0.1, '#ffe9c4', 0.65));
  form(c, poly(-w / 2, 0, w, h / 2), mixHex(colour, '#33203f', 0.36), sh(0, h / 2, 0, 0, '#2a1a3c', 0.35));
  form(c, poly(-w / 2, -2, w, 4), mixHex(colour, '#ffffff', 0.45));
  form(c, poly(w * 0.2, -h * 0.34, 9, 9), '#4a3344');
  if (w > 60) for (const k of [-0.3, 0]) form(c, poly(w * k, h * 0.16, 11, 9), '#ffe7a8');
  c.restore();
}
const baum = (c, x, y, r, seed = 1) => {
  form(c, circlePts(x + r * 0.7, y + r * 0.6, r, 24), rgba('#1d2748', 0.42));
  form(c, (q) => blob(q, Array.from({ length: 9 }, (_, i) => { const a = i * 0.698; const k = r * (0.97 + 0.07 * Math.sin(i * 2.1 + seed)); return [x + k * Math.cos(a), y + k * Math.sin(a)]; })), '#4b8a58', orb(x - r * 0.4, y - r * 0.4, r, '#d9eda0', 0.8), orb(x + r * 0.6, y + r * 0.6, r, '#1f4a48', 0.6));
};
/** Basel's cathedral from above: two sandstone towers in the west, roof tiles in lozenges, the platform above the river */
const muenster = (c, x, y, k, rot) => scaled(c, x, y, k, (q) => {
  form(q, poly(150, -150, 190, 330), '#b9a88a', sh(150, 0, 330, 0, '#e9dcb0', 0.6)); // the terrace over the river
  for (const [bx, by] of [[205, -100], [290, -100], [205, 0], [290, 0], [205, 100], [290, 100]]) baum(q, bx, by, 34, bx + by);
  form(q, [[-230, -62], [140, -62], [230, 40], [230, 170], [-140, 170], [-230, 62]], rgba('#1d2748', 0.5));
  form(q, poly(-62, -120, 96, 240), '#a9604f', sh(0, -120, 0, 120, '#ffc9a0', 0.6));
  form(q, poly(-200, -62, 330, 62), '#c4745a', sh(0, -66, 0, 10, '#ffd9b0', 0.7));
  form(q, poly(-200, 0, 330, 62), '#7d4454', sh(0, 66, 0, 0, '#3a2040', 0.5));
  q.save(); q.beginPath(); q.rect(-200, -62, 330, 124); q.clip();
  for (let i = -6; i < 9; i += 1) for (let j = -2; j < 3; j += 1) form(q, [[i * 40, j * 40 - 16], [i * 40 + 14, j * 40], [i * 40, j * 40 + 16], [i * 40 - 14, j * 40]], (i + j) % 2 ? '#f2d27a' : '#5f9a7c');
  q.restore();
  form(q, [[130, -52], [178, -26], [178, 26], [130, 52]], '#b56a58', sh(130, -50, 170, 40, '#ffc9a0', 0.6));
  for (const side of [-1, 1]) { // the spires, seen from above: a pyramid and its long shadow
    const ty = side * 50;
    form(q, [[-206, ty - 34], [-20, ty + 78], [-6, ty + 96], [-206, ty + 36]], rgba('#1d2748', 0.45));
    form(q, poly(-262, ty - 36, 72, 72), '#a5594c');
    const p = [-226, ty];
    form(q, [[-262, ty - 36], [-190, ty - 36], p], '#f0b48e'); form(q, [[-262, ty - 36], [-262, ty + 36], p], '#dd9070');
    form(q, [[-190, ty - 36], [-190, ty + 36], p], '#7f3f4c'); form(q, [[-262, ty + 36], [-190, ty + 36], p], '#5d2f48');
  }
}, rot);
const WASSER = [[0, '#0d5a58'], [0.3, '#1c8274'], [0.62, '#43ae90'], [0.85, '#8fd6ac'], [1, '#d3f2c8']];
const STADT = { x: -140, y: -140, w: W + 280, h: H + 280 };
/** City and river without anybody in it */
const baselBild = () => art('s4 basel', STADT.w, STADT.h, (c) => {
  c.translate(-STADT.x, -STADT.y);
  c.drawImage(plate(STADT.w, STADT.h, (x, y) => 0.5 + 0.38 * Math.exp(-Math.hypot(x - 300, y - 200) / 1300) - 0.1 * (y / 1360), [[0, '#8f7a86'], [0.4, '#c9ac94'], [0.75, '#ead2a8'], [1, '#fff0cc']], { grain: 0.24, seed: 43 }), STADT.x, STADT.y);
  form(c, flussForm(HALB + 34), '#8d7f8c'); // quay wall and promenade
  form(c, flussForm(HALB + 30), '#efdfb8', sh(300, 0, 1900, 900, '#fff6d8', 0.4));
  form(c, flussForm(HALB + 5), '#7d8a86');
  c.save(); // water
  c.beginPath(); flussForm(HALB).forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); c.clip();
  c.drawImage(plate(STADT.w, STADT.h, (x, y) => {
    const d = abstandFluss(x + STADT.x, y + STADT.y) / HALB;
    return 0.66 - 0.5 * Math.abs(d) ** 2.4 + 0.3 * Math.exp(-((Math.hypot(x - 1080, y - 640) / 470) ** 2)) + 0.05 * Math.sin((x + y * 0.6) / 37 + 3 * Math.sin(y / 90));
  }, WASSER, { grain: 0.22, step: 5, seed: 44 }), STADT.x, STADT.y);
  c.restore();
  const r = prng(4031);
  const colours = ['#c98264', '#b5685c', '#d99a6c', '#a8707c', '#cf8f58', '#8f6a80'];
  const place = (u, out, w, h, col, turn = 0) => { const p = flussAn(u, out); dach(c, p.x, p.y, w, h, p.rot + turn, col); };
  // rows of houses along both banks, then streets further inland. −: the south and west bank, the old town
  for (const side of [-1, 1]) for (let row = 0; row < 9; row += 1) {
    const out = side * (HALB + 104 + row * 104);
    let u = 0.02;
    while (u < 0.98) {
      const w = 62 + r() * 58;
      const p = flussAn(u, out);
      const room = side > 0 ? 1 - Math.min(0.7, row * 0.09) : 1 + row * 0.16; // inside of the bend it gets narrower
      const free = Math.hypot((p.x - 610) / 1.35, p.y - 852) > 235 && Math.hypot((p.x - 470) * 0.85 - (p.y - 670) * 0.52, ((p.x - 470) * 0.52 + (p.y - 670) * 0.85) * 1.9) > 290 && !(p.x > 1690 && p.x < 1850 && row < 1 && side > 0);
      if (abstandFluss(p.x, p.y) > HALB + 84 && free && p.x > STADT.x - 80 && p.x < STADT.x + STADT.w + 80 && p.y > STADT.y - 80 && p.y < STADT.y + STADT.h + 80) {
        if (r() < 0.13) for (let k = 0; k < 3; k += 1) baum(c, p.x + (k - 1) * 30, p.y + (r() - 0.5) * 34, 20 + r() * 12, k);
        else place(u, out + (r() - 0.5) * 10, w, 62 + r() * 16, colours[Math.floor(r() * 6)], r() < 0.16 ? Math.PI / 2 : 0);
      }
      u += (w + 12) / (3560 * room);
    }
  }
  for (const side of [-1, 1]) for (let i = 0; i < 64; i += 1) { const p = flussAn(0.05 + i * 0.0148, side * (HALB + 40)); if (abstandFluss(p.x, p.y) > HALB + 20) baum(c, p.x, p.y, 13 + (i % 4) * 2, i); }
  muenster(c, 610, 860, 0.94, -0.55);
  // steps down to the water on the sunny bank
  for (let i = 0; i < 9; i += 1) for (let k = 0; k < 4; k += 1) { const p = flussAn(0.36 + i * 0.012, HALB + 4 - k * 8 + 14); void p; }
});
/** Somebody in the water from above, swimming to the right: 100 units from hair to feet. fisch = colours of the bag in front */
const SCHWIMMER = memo('s4 schwimmer', () => { const r = prng(77); return Array.from({ length: 44 }, (_, i) => ({ u0: i / 44 + r() * 0.02, across: [-0.8, 0.34, -0.2, 0.84][i % 4] + (r() - 0.5) * 0.34, v: 0.97 + r() * 0.06, skin: Math.floor(r() * 4), hair: Math.floor(r() * 5), suit: Math.floor(r() * 5), fish: Math.floor(r() * 6), size: 0.9 + r() * 0.3, back: r() < 0.2, turn: (r() - 0.5) * 0.7 })); });
const HAUT = [['#c98f69', '#ffd3a2', '#74483a'], ['#b67d57', '#f4c18b', '#68402f'], ['#865843', '#ffd598', '#402829'], ['#694435', '#ffd598', '#36232b']];
const HAAR = ['#2a1a2e', '#5a3524', '#0c1132', '#c9a05c', '#e4e2ee'];
const ANZUG = ['#2d4482', '#3b2b68', '#1f5a4c', '#8a3f6a', '#1b2454'];
const FISCHE = [['#f27fa4', '#ffe0ea', '#8f3568'], ['#4fc0d8', '#e6fbff', '#1d5f8c'], ['#f6f0dc', '#ffffff', '#a99ab0'], ['#a884e0', '#f0e2ff', '#503a8c'], ['#c4dc5a', '#fbffd0', '#5a7a34'], ['#f59ac8', '#fff0fa', '#8a3f7c']];
const FISCH = [[-104, 0], [-70, -42], [0, -58], [58, -40], [88, -10], [132, -46], [150, -34], [138, 0], [150, 34], [132, 46], [88, 10], [58, 40], [0, 58], [-70, 42]]; // nose to the left
const fischForm = (c, wag = 0) => blob(c, FISCH.map(([x, y]) => [x, y + (x > 40 ? wag * ((x - 40) / 100) ** 1.5 * 34 : 0)]));
function schwimmerOben(c, p, kick) {
  const [skin, lit, dark] = HAUT[p.skin];
  const suit = ANZUG[p.suit];
  for (const side of [-1, 1]) form(c, limb([[-14, side * 9], [-46, side * 12 + 3 * kick * side], [-78, side * 9 - 5 * kick * side]], [9, 7.5, 5]), skin, sh(0, -22, 0, 4, lit, 0.7));
  form(c, limb([[-20, 0], [4, 0], [26, 0]], [15, 16, 19]), skin, sh(0, -22, 0, 4, lit, 0.8), sh(0, 24, 0, 2, dark, 0.7));
  form(c, limb([[-22, 0], [2, 0]], [16, 16]), suit, sh(0, -18, 0, 4, '#ffffff', 0.4));
  for (const side of [-1, 1]) form(c, limb([[27, side * 17], [46, side * 25], [67, side * 13]], [7.5, 6.5, 5]), skin, sh(0, -34, 0, side * 12, lit, 0.8));
  form(c, circlePts(43, 0, 13.5, 24), HAAR[p.hair], orb(38, -6, 13, '#ffe0b0', 0.6));
}
const schwimmerBild = (i, kick) => art(`s4 schwimmer ${i} ${kick}`, 260, 170, (c) => {
  const p = SCHWIMMER[i];
  c.translate(110, 78);
  form(c, (q) => { q.ellipse(-14, 24, 74, 20, 0, 0, 7); }, rgba('#0a4048', 0.42));
  form(c, (q) => q.ellipse(98, 24, 46, 22, 0, 0, 7), rgba('#0a4048', 0.42));
  schwimmerOben(c, p, kick);
  c.save(); c.translate(98, 0); c.scale(-0.44, 0.44);
  const [a, b, d] = FISCHE[p.fish];
  form(c, (q) => fischForm(q, kick * 0.4), a, sh(0, -60, 0, 10, b, 0.9), sh(0, 62, 0, 14, d, 0.8));
  form(c, circlePts(-66, -10, 9, 16), '#1a1438');
  c.restore();
}, 1.7);
const VORNE = 21; // the one who comes near
const RHEIN_V = 0.0135; // how much of the river they float in a second
export const heldAn = (t, s) => { const p = flussAn(0.402 + (t - wann(s, 'clothes')) * RHEIN_V, -14); return p; };
/** Zoom to the one swimmer: { s, x, y } */
const RHEIN_NAH = 9.4;
const rheinKamera = (t, s) => {
  const from = wann(s, 'with their') - 0.45;
  const h = heldAn(t, s);
  const u = q4(lin(from, wann(s, 'clothes') + 0.42, t));
  const drift = t - s.r('4.03');
  const z0 = mix(1.09, 1.0, s2(lin(-0.6, 5, drift)));
  const cam = zoomTo({ s: z0, x: 960 * (1 - z0) + 16, y: 540 * (1 - z0) }, { s: RHEIN_NAH, x: 905 - RHEIN_NAH * h.x, y: 455 - RHEIN_NAH * h.y }, u);
  return { ...cam, u, h };
};
const naheWasser = () => art('s4 nahes wasser', W + 160, H + 160, (c) => {
  c.drawImage(plate(W + 160, H + 160, (x, y) => { const w = Math.sin(x / 150 + 2.2 * Math.sin(y / 190)) + Math.sin(y / 120 + 2 * Math.sin(x / 240)); return 0.42 + 0.2 * Math.exp(-((Math.hypot(x - 700, y - 380) / 700) ** 2)) + 0.13 * clamp(w) ** 2; }, WASSER, { grain: 0.2, seed: 45, step: 5 }), 0, 0);
});
/** Nets of light on the water, k = size */
function lichtnetz(ctx, t, { a = 0.5, colour = '#e9ffe0', n = 26, seed = 5, box = [0, 0, W, H], size = 90 } = {}) {
  const r = prng(seed);
  ctx.save();
  ctx.strokeStyle = colour;
  ctx.lineCap = 'round';
  for (let i = 0; i < n; i += 1) {
    const [x0, y0, p, q] = [r(), r(), r() * 6.28, r()];
    const [x, y] = [box[0] + ((x0 * box[2] + t * 34) % box[2]), box[1] + y0 * box[3] + 12 * Math.sin(t * 0.8 + p)];
    ctx.globalAlpha = a * (0.25 + 0.75 * Math.max(0, Math.sin(t * 1.3 + p)));
    ctx.lineWidth = size * 0.05 * (0.5 + q);
    ctx.beginPath();
    ctx.moveTo(x - size, y + 8 * Math.sin(t * 1.7 + p));
    ctx.quadraticCurveTo(x - size * 0.4, y - size * 0.3, x, y + 6 * Math.sin(t * 2 + p));
    ctx.quadraticCurveTo(x + size * 0.45, y + size * 0.28, x + size * 1.1, y - 10 * Math.sin(t * 1.4 + p));
    ctx.stroke();
  }
  ctx.restore();
}
/** What lies in the fish: a folded shirt, a pair of shoes, the key card and the keys of the office. Units of the big fish: 1000 = its length */
const innenleben = (c) => {
  form(c, poly(-420, -260, 900, 520), '#3a1f4a', sh(-300, -230, 60, 60, '#8a4a7c', 0.75), sh(200, 260, 0, -40, '#160c2c', 0.7));
  // shirt
  form(c, (q) => q.roundRect(-262, -150, 290, 268, 16), rgba('#0e0822', 0.55));
  form(c, (q) => q.roundRect(-276, -164, 290, 268, 16), '#cfe0f6', sh(-290, -170, -60, 20, '#ffffff', 0.85), sh(30, 110, -110, 0, '#6d7fb8', 0.7));
  form(c, poly(-140, -132, 5, 230), '#8d9fce');
  for (const y of [-84, -26, 32, 84]) form(c, circlePts(-137, y, 7, 16), '#5d6fa6');
  form(c, [[-206, -178], [-138, -120], [-170, -84], [-226, -142]], '#eef5ff', sh(-220, -170, -160, -90, '#ffffff', 0.6), sh(-160, -80, -190, -120, '#8d9fce', 0.6));
  form(c, [[-70, -178], [-138, -120], [-106, -84], [-50, -142]], '#eef5ff', sh(-60, -90, -120, -130, '#8d9fce', 0.7));
  // shoes
  schuh(c, 184, 6, 250, { colours: SCHUH.child, swing: 0.5, l: 1, rot: -0.1 });
  schuh(c, 206, 126, 250, { colours: SCHUH.child, swing: 0.3, l: 1, rot: 0.05 });
  // key card and keys
  form(c, limb([[-60, 150], [10, 168], [40, 60], [96, -30], [60, -130]], [6, 6, 6]), '#2f8f8a');
  form(c, (q) => q.roundRect(-128, 116, 108, 72, 9), '#f7f1de', sh(-130, 110, -40, 180, '#ffffff', 0.7));
  form(c, poly(-116, 130, 28, 34), '#8fa3d8'); form(c, poly(-78, 134, 44, 7), '#5b4a7a'); form(c, poly(-78, 150, 32, 6), '#a99ab0');
};
/** The bag, big: x, y = its middle, k = px per 1000. offen 0..1 = its side is cut open, wag = tail, zu: water drops */
export function fischTasche(ctx, x, y, len, { rot = 0, offen = 0, wag = 0, t = 0, farben = FISCHE[0], licht = 1 } = {}) {
  const [a, b, d] = farben;
  scaled(ctx, x, y, len / 1000, (c) => {
    const K = 3.9;
    const body = FISCH.map(([px, py]) => [(px - 22) * K, py * K + (px > 40 ? wag * ((px - 40) / 100) ** 1.5 * 130 : 0)]);
    form(c, (q) => blob(q, body), a, sh(0, -240, 0, 30, b, 0.92 * licht), sh(0, 250, 0, 40, d, 0.85));
    for (let i = 0; i < 5; i += 1) form(c, limb([[300 + 24 * i, -70 + i * 6 + wag * 40], [380 + 14 * i, -60 + 28 * i + wag * 90]], [3, 2]), rgba(d, 0.5));
    // gill, eye, mouth
    form(c, limb([[-292, -150], [-262, 0], [-292, 150]], [5, 9, 5]), d, sh(-310, 0, -270, 0, b, 0.4));
    if (offen > 0.01) {
      const cut = [[-262, 0], [-236, -124], [-60, -186], [130, -150], [250, -60], [284, 10], [246, 72], [120, 150], [-60, 186], [-232, 126]].map(([px, py]) => [px, py * offen]);
      form(c, (q) => blob(q, cut.map(([px, py]) => [px * 1.035 - 1, py * 1.07])), '#fff6ee', sh(0, -200, 0, 60, '#ffffff', 0.6), sh(0, 220, 0, 60, d, 0.6));
      c.save();
      c.beginPath(); blob(c, cut); c.clip();
      c.translate(-10, 0); c.scale(0.92, 0.92);
      c.drawImage(art('s4 fisch innen', 900, 520, (q) => { q.translate(420, 260); innenleben(q); }, 1.2), -420, -260, 900, 520);
      c.restore();
    } else form(c, limb([[-240, 6], [20, 10], [280, 4]], [4, 5, 4]), d);
    form(c, circlePts(-352, -46, 34, 40), '#ffffff', sh(-352, 0, -352, -40, '#b9a6cf', 0.6));
    form(c, circlePts(-358, -44, 19, 30), '#1a1438', orb(-364, -52, 10, '#ffffff', 0.95));
    form(c, limb([[-470, 34], [-424, 44], [-392, 30]], [4, 6, 4]), d);
    // rolled closure behind the tail: three turns and a buckle, that makes it waterproof
    form(c, limb([[352, -120 + wag * 90], [366, wag * 100], [352, 120 + wag * 90]], [16, 18, 16]), mixHex(a, d, 0.5), sh(330, 0, 372, 0, b, 0.6));
    const r = prng(12);
    for (let i = 0; i < 16; i += 1) { const [px, py] = [-240 + r() * 520, -170 + r() * 90]; const z = 5 + r() * 9; if (offen > 0.05 && Math.abs(px) < 250) continue; form(c, circlePts(px, py, z, 16), rgba('#ffffff', 0.5), orb(px + z * 0.3, py + z * 0.4, z, a, 0.7)); }
    form(c, limb([[-300, -128], [-140, -186], [60, -190]], [6, 13, 5]), rgba('#ffffff', 0.7 * licht));
  }, rot);
}
const ZUG = memo('s4 zug', () => { const r = prng(31); return Array.from({ length: 34 }, () => [r(), (r() - 0.5) * 1.8, 0.02 + r() * 0.03, r()]); });
/** Where the big fish is, px */
export const GROSSFISCH = { x: 640, y: 470, len: 800 };
export function rhein(ctx, t, s, fish = true) {
  const cam = rheinKamera(t, s);
  const a = s.r('4.03');
  const near = lin(2.2, 5.4, cam.s);
  if (near < 1) scaled(ctx, cam.x, cam.y, cam.s, (c) => {
    c.drawImage(baselBild(), STADT.x, STADT.y);
    // the current
    c.save();
    c.beginPath(); flussForm(HALB - 6).forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); c.clip();
    c.strokeStyle = '#e4fbe0'; c.lineCap = 'round';
    for (const [u0, across, long, q] of ZUG) {
      const u = (u0 + (t - a) * RHEIN_V * 1.25 + 3) % 1;
      c.save(); c.globalAlpha *= 0.2 + 0.25 * q; c.lineWidth = 1.6 + 2.4 * q; c.beginPath();
      for (let k = 0; k <= 8; k += 1) { const p = flussAn(Math.min(1, u + (k / 8) * long), across * (HALB - 26) + 5 * Math.sin(k + q * 9)); if (k) c.lineTo(p.x, p.y); else c.moveTo(p.x, p.y); }
      c.stroke(); c.restore();
    }
    c.restore();
    // the name lies on the paving of the cathedral square
    c.save();
    c.translate(452, 688);
    c.rotate(-0.55);
    [...'BASEL'].forEach((sign, i) => {
      const come = s2(lin(wann(s, 'Basel') - 0.1 + i * 0.05, wann(s, 'Basel') + 0.3 + i * 0.05, t));
      type(c, sign, -212 + i * 88 + (i > 2 ? 4 : 0), (1 - come) * 16, { size: 164, color: '#2a2350', a: come });
    });
    type(c, 'SWITZERLAND', -206, 52, { size: 38, font: 'sans', weight: 700, sp: 14, color: '#5a3a5c', a: s2(lin(wann(s, 'Switzerland') - 0.1, wann(s, 'Switzerland') + 0.3, t)) });
    c.restore();
    // the ferry on its rope: it crosses with nothing but the current
    const rope = [flussAn(0.605, -HALB - 26), flussAn(0.605, HALB + 26)];
    form(c, limb([[rope[0].x, rope[0].y], [rope[1].x, rope[1].y]], [1.6, 1.6]), '#2a3350');
    const f = 0.35 + 0.3 * s2(lin(a - 1, a + 7, t));
    const [fx, fy] = [mix(rope[0].x, rope[1].x, f) + 20, mix(rope[0].y, rope[1].y, f) + 62];
    form(c, limb([[mix(rope[0].x, rope[1].x, f), mix(rope[0].y, rope[1].y, f)], [fx, fy]], [1.3, 1.3]), '#2a3350');
    scaled(c, fx, fy, 0.62, (q) => {
      form(q, (z) => blob(z, [[-104, 22], [-60, -10], [40, -10], [108, 22], [40, 60], [-60, 60]]), rgba('#0a4048', 0.45));
      form(q, (z) => blob(z, [[-112, 0], [-66, -34], [44, -34], [112, 0], [44, 34], [-66, 34]]), '#8a4f34', sh(0, -36, 0, 20, '#ffd9a0', 0.7));
      form(q, (z) => z.roundRect(-52, -25, 96, 50, 10), '#f2e6c8', sh(-50, -26, 30, 20, '#ffffff', 0.7), sh(0, 28, 0, 0, '#a98a80', 0.6));
      for (const k of [-86, 68, 86]) form(q, circlePts(k, k > 80 ? 8 : -4, 9, 16), k < 0 ? '#1b2454' : '#5a3524', orb(k - 3, -8, 7, '#ffe0b0', 0.6));
    }, 0.36);
    // dozens of them
    SCHWIMMER.forEach((p, i) => {
      if (i === VORNE) return;
      const u = ((p.u0 + (t - a) * RHEIN_V * p.v) % 1 + 1) % 1;
      const boat = Math.hypot((flussAn(u, p.across * (HALB - 44)).x - fx), (flussAn(u, p.across * (HALB - 44)).y - fy)); // everybody makes way for the ferry
      const at0 = flussAn(u, (p.across + (p.across < 0.1 ? -0.42 : 0.42) * s2(lin(210, 70, boat))) * (HALB - 44));
      if (at0.x > W + 160 || at0.y < -160) return;
      const [ax, ay] = [at0.x - cam.h.x, at0.y - cam.h.y]; // and for the one who comes near
      const off = Math.hypot(ax, ay) || 1;
      const push = (Math.hypot(off, 96) / off - 1) * s2(lin(330, 120, off));
      at0.x += ax * push; at0.y += ay * push;
      const kick = Math.round(1.45 * Math.sin(t * 5 + i * 1.7));
      c.save(); c.translate(at0.x, at0.y + 1.6 * Math.sin(t * 2 + i)); c.rotate(at0.rot + p.turn * 0.5 + 0.06 * Math.sin(t * 1.6 + i)); c.scale(p.size * 0.88, p.size * 0.88);
      c.drawImage(schwimmerBild(i, kick), -110, -78, 260, 170);
      c.restore();
    });
    // light glides over the bend
    halo(c, 1010 + 120 * Math.sin((t - a) * 0.4), 520, 420, '#fffbd8', 0.34);
  });
  nahImRhein(ctx, t, s, cam, near, fish);
}
/** The one who comes near. cam = rheinKamera */
function nahImRhein(ctx, t, s, cam, near, fish) {
  if (near > 0) { ctx.save(); ctx.globalAlpha *= s2(near); ctx.drawImage(naheWasser(), -80 - 40 * Math.sin(t * 0.3), -80); lichtnetz(ctx, t, { a: 0.55, n: 34 }); ctx.restore(); }
  const g = cam.s / RHEIN_NAH;
  const [hx, hy] = [cam.x + cam.h.x * cam.s, cam.y + cam.h.y * cam.s];
  scaled(ctx, hx, hy, g, (c) => tasche(c, t, s, fish));
}
/** Fish and swimmer round the point (0, 0) = the place (905, 455) of the picture */
function tasche(c, t, s, fish = true) {
  const p = SCHWIMMER[VORNE];
  const bob = 7 * Math.sin(t * 1.7);
  const rot = 0.35 + 0.02 * Math.sin(t * 1.3);
  form(c, (q) => q.ellipse(-130, 150, 520, 170, 0.3, 0, 7), rgba('#0a4048', 0.4));
  // arms, shoulders, head: he lies behind the bag and holds on to it
  c.save(); c.translate(-265 + 6 * Math.sin(t), 15 + bob); c.rotate(rot);
  scaled(c, 830, 0, 7.6, (q) => {
    q.scale(-1, 1);
    schwimmerOben(q, { ...p, skin: 1, hair: 1, suit: 3 }, Math.sin(t * 4));
  });
  c.restore();
  if (fish) fischTasche(c, -265, 15 + bob, 800, { rot, t, offen: offen(t, s), wag: wedelt(t, s) });
}
const wedelt = (t, s) => 0.5 * Math.sin(t * 2.4) + 1.3 * ring(t - wann(s, 'shaped like'), 1.6, 1.4);
const offen = (t, s) => { const u = lin(wann(s, 'clothes') + 0.05, wann(s, 'clothes') + 0.6, t); const v = clamp(u) - 1; return (1 + 2.4 * v ** 3 + 1.4 * v ** 2) * (1 - q4(lin(wann(s, 'fish') - 0.15, wann(s, 'fish') + 0.4, t))); };
/** How far the corner of the future has come off */
export const eckeWeit = (t, s) => { const u = lin(wann(s, 'already') - 0.35, wann(s, 'already') + 0.35, t); return 1010 * (u >= 1 ? 1 : 1 - (1 - u) ** 3) + 22 * Math.sin(t * 1.6) * u; };
/** The river as it is today, with ALREADY REAL on it until the current takes the words away */
export function rheinMitStempel(ctx, t, s) {
  rhein(ctx, t, s);
  const away = lin(s.r('4.03') - 0.3, s.r('4.03') + 1.5, t);
  if (away >= 1) return;
  ctx.save();
  ctx.globalAlpha *= 1 - s2(lin(0.45, 1, away));
  const drift = 260 * away ** 2;
  ['ALREADY', 'REAL'].forEach((word, i) => {
    const [x, y] = [1822 - drift * (1 + i * 0.12) + 3 * Math.sin(t * 1.3 + i), 196 + i * 146 - drift * 0.1];
    for (const [dx, dy, color] of [[7, 9, '#1d2748'], [0, 0, '#fffbe6']]) type(ctx, word, x + dx, y + dy, { size: 164, align: 'right', color });
  });
  ctx.restore();
}

// ── 4.04 · Singapore, half above and half under the water. Light: a low golden sun in the upper right ──
const PEGEL = 612;
const OTTER = ['#7a5238', '#f0bd84', '#2f1c26'];
/** An otter on all fours, faces right: x, y = where its paws stand, len = nose to tail tip. ph = strides, 0.42 · len each. nass 0..1, held(c, [x, y]) = what it carries in its mouth, amp 0..1 = how much it walks */
export function otterLauf(ctx, x, y, len, { ph = 0, rot = 0, amp = 1, l = 0.4, r = 1, nass = 0, held = null, nod = 0, t = 0, flip = false } = {}) {
  const [base, lit, dark] = OTTER;
  scaled(ctx, x, y, len / 1000, (c) => {
    if (flip) c.scale(-1, 1);
    c.rotate(rot);
    const w = 2 * Math.PI * ph;
    const arch = amp * 26 * Math.sin(2 * w);
    const leg = (hx, hy, phase, far) => {
      const p = ((ph + phase) % 1 + 1) % 1;
      const [fx, fy] = p < 0.6 ? [mix(62, -62, p / 0.6), 0] : [mix(-62, 62, s2((p - 0.6) / 0.4)), -46 * Math.sin((Math.PI * (p - 0.6)) / 0.4)];
      const foot = [hx + fx * amp + 10, -14 + fy * amp];
      const col = far ? mixHex(base, dark, 0.62) : base;
      form(c, limb([[hx, hy], [hx - 10 + fx * amp * 0.4, (hy + foot[1]) / 2], foot], [58, 40, 27]), col, sh(0, hy - 60, 0, hy + 30, lit, far ? 0.15 : 0.45 * r));
      form(c, (q) => blob(q, [[foot[0] - 30, foot[1] + 12], [foot[0] - 16, foot[1] - 14], [foot[0] + 24, foot[1] - 10], [foot[0] + 50, foot[1] + 6], [foot[0] + 40, foot[1] + 15]]), far ? dark : mixHex(base, dark, 0.35));
    };
    leg(170, -130, 0.5, true); leg(-150, -120, 0.0, true);
    const wag = 16 * Math.sin(w + 1);
    form(c, limb([[-160, -170 + arch * 0.4], [-290, -130], [-400, -70 + wag], [-520, -50 + wag * 1.8]], [74, 52, 32, 10]), base, sh(0, -200, 0, -70, lit, 0.7), sh(0, 0, 0, -90, dark, 0.5));
    form(c, limb([[-190, -168 + arch * 0.4], [-40, -196 - arch], [130, -190 + arch * 0.5], [250, -232 + arch * 0.3]], [92, 100, 90, 70]), base, sh(0, -300, 0, -170, lit, 0.85), sh(0, -80, 0, -180, dark, 0.75));
    form(c, limb([[120, -140 + arch * 0.4], [230, -190 + arch * 0.3], [300, -230]], [30, 44, 34]), '#d9b78e', sh(0, -120, 0, -210, '#8d6a50', 0.6));
    leg(-150, -132, 0.5, false); leg(180, -140, 0.0, false);
    if (nass) for (let i = 0; i < 5; i += 1) { const u = (t * 1.1 + i * 0.21) % 1; form(c, (q) => q.ellipse(-150 + i * 80, -90 + 90 * u * u, 5, 9, 0, 0, 7), rgba('#e8fbff', 0.8 * nass * (1 - u))); }
    c.save();
    c.translate(312, -262 + arch * 0.25);
    c.rotate(nod + 0.05 * Math.sin(2 * w + 0.6));
    if (held) held(c, [120, 40]);
    otterKopf(c, { l: 0.5, r, wet: nass });
    c.restore();
  });
}
/** Swims under water to the right */
function otterSchwimmt(ctx, x, y, len, { t = 0, rot = 0, seed = 0, held = null } = {}) {
  const [base, lit, dark] = OTTER;
  scaled(ctx, x, y, len / 1000, (c) => {
    c.rotate(rot);
    const w = (k) => 26 * Math.sin(t * 7 + seed - k);
    form(c, limb([[-120, w(1)], [-260, w(2)], [-390, w(3) * 1.3], [-500, w(4) * 1.6]], [72, 52, 32, 8]), base, sh(0, -90, 0, 20, lit, 0.6), sh(0, 90, 0, 10, dark, 0.6));
    form(c, limb([[-150, 30 + w(1)], [-240, 70 + w(2)], [-310, 60 + w(3)]], [34, 28, 14]), mixHex(base, dark, 0.5));
    form(c, limb([[-150, w(1)], [20, w(0.4)], [200, 0]], [92, 98, 74]), base, sh(0, -110, 0, 20, lit, 0.85), sh(0, 110, 0, 20, dark, 0.7));
    form(c, limb([[120, 40], [40, 96], [-50, 90]], [34, 26, 16]), mixHex(base, dark, 0.3), sh(0, 30, 0, 90, lit, 0.4));
    c.translate(282, -10); if (held) held(c, [120, 40]); otterKopf(c, { l: 0.5, r: 1, wet: 1 });
    for (let i = 0; i < 4; i += 1) form(c, circlePts(-60 - i * 60 - 40 * ((t * 1.3 + i * 0.3) % 1), -120 - i * 26 - 70 * ((t * 1.3 + i * 0.3) % 1), 9 - i, 14), rgba('#eaffff', 0.7));
  });
}
const sgHimmel = grund('s4 singapur himmel', (x, y) => 0.1 + 0.62 * (y / PEGEL) ** 1.3 + 0.45 * Math.exp(-((Math.hypot(x - 1560, y - 250) / 560) ** 2)), [[0, '#2f6fa8'], [0.3, '#5fa9bf'], [0.6, '#ffd9a4'], [0.82, '#ffeec0'], [1, '#fffbe6']], { h: 820 });
const TREPPE = (i) => ({ x: 1190 + i * 72, y: 668 - i * 36 }); // step i of the quay: front edge, tread. 0 lies under water
const KAI = 380; // height of the quay on the right
/** Singapore today: skyline with gardens in it, a clear river, stairs that come out of it */
const sgNeu = () => art('s4 singapur neu', W + 200, H + 200, (c) => { c.translate(100, 100); sgHinten(c); sgVorn(c); });
const sgHinten = (c) => { // sky, skyline, the green bank
  sgHimmel(c);
  halo(c, 1560, 250, 520, '#fff6cf', 0.9);
  form(c, circlePts(1560, 250, 62, 60), '#fffbe8', orb(1560, 250, 70, '#ffffff', 0.8));
  const r = prng(65);
  for (const [n, base, seed, low, high, w0] of [[26, '#8fb9c2', 3, 170, 440, 62], [17, '#5f95a8', 9, 120, 500, 86]]) { // skyline in two depths
    const q = prng(seed);
    for (let i = 0; i < n; i += 1) {
      const [w, h] = [w0 * (0.7 + q() * 0.6), mix(low, high, q() ** 1.3)];
      const x = -60 + i * (2100 / n) + q() * 20;
      if (Math.abs(x - 1560) < 120 && h > 280) continue;
      form(c, q() < 0.4 ? (k) => k.roundRect(x, PEGEL - h, w, h + 10, [w / 2, w / 2, 0, 0]) : [[x, PEGEL - h + q() * 30], [x + w, PEGEL - h], [x + w, PEGEL + 10], [x, PEGEL + 10]], base, sh(x + w + 6, 0, x + w * 0.2, 0, '#fff0c4', 0.75), sh(x - 4, 0, x + w * 0.5, 0, '#2f6a86', 0.55));
      for (let y = PEGEL - h + 40; y < PEGEL - 14; y += 15) form(c, poly(x + 7, y, w - 14, 3), rgba('#eafcf4', 0.4));
      if (n === 17) for (const g of [0.35, 0.7]) if (q() < 0.75) form(c, (k) => { for (let m = 0; m < 5; m += 1) { const cx = x + 4 + m * (w - 8) / 4; k.moveTo(cx + 12, PEGEL - h * g); k.arc(cx, PEGEL - h * g, 12, 0, 7); } }, '#3f8a66', sh(0, PEGEL - h * g - 14, 0, PEGEL - h * g + 12, '#d9f0a4', 0.7));
    }
  }
  form(c, (q) => { q.moveTo(-100, PEGEL + 6); for (let i = 0; i <= 40; i += 1) { const x = -80 + i * 50; q.lineTo(x, 566 - 26 * r()); q.arc(x + 24, 572, 28 + r() * 10, Math.PI, 0); } q.lineTo(2020, PEGEL + 6); q.closePath(); }, '#2f7a5e', sh(1900, 540, 900, 620, '#e6f0a0', 0.65));
};
const sgVorn = (c) => { // the water and the quay
  const r = prng(65);
  for (let i = 0; i < 82; i += 1) r(); // the bank has used these
  // clear water, cut open: light falls in, one sees down to the pebbles
  c.drawImage(plate(W + 200, 580, (x, y) => 0.93 - 0.75 * (y / 520) ** 0.8 + 0.2 * Math.exp(-(((x - 1300 + y * 0.8) / 200) ** 2)) + 0.12 * Math.exp(-(((x - 800 + y * 0.8) / 110) ** 2)), [[0, '#0e5a7a'], [0.4, '#2f9fb0'], [0.75, '#8fe0d2'], [1, '#e2fff0']], { grain: 0.22, seed: 66 }), -100, PEGEL);
  form(c, (q) => { q.moveTo(-100, 1200); blob(q, [[-100, 980], [300, 1010], [700, 960], [1080, 940], [1500, 1000], [2020, 980]], { close: false, move: false }); q.lineTo(2020, 1200); q.closePath(); }, '#d9c79a', sh(0, 940, 0, 1070, '#fff6d2', 0.6));
  for (let i = 0; i < 70; i += 1) { const [x, k] = [-60 + r() * 2040, 8 + r() * 22]; form(c, (q) => q.ellipse(x, 990 + r() * 70, k, k * 0.6, 0, 0, 7), ['#8fa8a4', '#c9a98a', '#6f8f9a'][i % 3], sh(0, 970, 0, 1040, '#fff6da', 0.6)); }
  for (let i = 0; i < 12; i += 1) { const x = 60 + i * 72 + r() * 40; for (let k = -1; k < 2; k += 1) form(c, limb([[x + k * 9, 1010], [x + k * 16 + 12, 930], [x + k * 30 + 4, 850 - r() * 60]], [6, 6, 2]), '#2f8a6a', sh(x + 40, 0, x - 10, 0, '#c4f0a4', 0.6)); }
  // the quay with its stairs
  const s0 = '#dcb88c';
  form(c, [[TREPPE(8).x - 4, KAI], [2100, KAI], [2100, 1300], [TREPPE(0).x + 40, 1300], [TREPPE(0).x + 40, 700]], mixHex(s0, '#8a5a64', 0.4), sh(0, 1240, 0, 700, '#1f6a80', 0.75), sh(1500, KAI, 1700, 800, '#ffe2b0', 0.55));
  for (let row = 0; row < 12; row += 1) for (let i = 0; i < 9; i += 1) { const [bx, by] = [1240 + i * 112 + (row % 2) * 56, KAI + 26 + row * 62]; if (by > 668 - (bx - 1190) / 2 + 34) { form(c, poly(bx, by, 104, 4), rgba('#5a3a50', 0.32)); form(c, poly(bx, by, 4, 58), rgba('#5a3a50', 0.26)); } }
  for (let i = 0; i < 16; i += 1) form(c, (q) => q.ellipse(1250 + i * 52, PEGEL + 6 + (i * 7) % 11, 40, 13, 0, 0, 7), '#4f8a5a', sh(0, PEGEL - 8, 0, PEGEL + 14, '#d3e88c', 0.6));
  for (let i = 8; i >= -5; i -= 1) {
    const { x, y } = TREPPE(i);
    form(c, poly(x, y, 90, 400), mixHex(s0, '#7a4a60', 0.34), sh(x, 0, x + 60, 0, '#ffe6b8', 0.4));
    form(c, poly(x - 6, y - 6, 84, 13), y > PEGEL ? '#9fd4c8' : '#f6e6c4', sh(x - 10, 0, x + 80, 0, '#ffffff', 0.5));
  }
  form(c, poly(TREPPE(8).x - 8, KAI - 8, 900, 18), '#fbeccc', sh(0, KAI - 10, 0, KAI + 8, '#ffffff', 0.6));
  form(c, [[TREPPE(-5).x - 80, PEGEL], [2100, PEGEL], [2100, 1300], [TREPPE(-5).x - 80, 1300]], null, sh(0, 1250, 0, PEGEL - 100, '#1a7a90', 0.5));
};
/** The river as it was: barges side by side, black water, smoke */
const sgAlt = () => art('s4 singapur alt', W + 200, H + 200, (c) => {
  c.translate(100, 100);
  c.drawImage(plate(W + 200, 760, (x, y) => 0.15 + 0.6 * (y / 700) ** 1.2 + 0.18 * Math.exp(-((Math.hypot(x - 1100, y - 420) / 500) ** 2)), [[0, '#2a2438'], [0.4, '#5a4a52'], [0.75, '#a08468'], [1, '#d9b88a']], { grain: 0.34, seed: 67 }), -100, -100);
  const r = prng(66);
  for (let i = 0; i < 24; i += 1) { // shop houses along the water
    const [x, h] = [-90 + i * 86, 130 + r() * 70];
    form(c, poly(x, PEGEL - h, 84, h + 10), ['#7a5f58', '#8a6f5c', '#6a5464'][i % 3], sh(x + 90, 0, x + 20, 0, '#d9b48a', 0.45), sh(0, PEGEL + 10, 0, PEGEL - 80, '#2a1f30', 0.7));
    form(c, [[x - 6, PEGEL - h], [x + 16, PEGEL - h - 34], [x + 68, PEGEL - h - 34], [x + 92, PEGEL - h]], '#5a3a3c', sh(0, PEGEL - h - 40, 0, PEGEL - h, '#c98f6a', 0.5));
    for (const k of [14, 48]) form(c, poly(x + k, PEGEL - h + 24, 20, 44), '#2f2438');
  }
  for (const [x, y] of [[230, 380], [820, 360], [1400, 390]]) for (let i = 0; i < 6; i += 1) form(c, circlePts(x + i * 34 + 12 * Math.sin(i * 2), y - i * 56, 26 + i * 13, 30), rgba('#4a3f4a', 0.6), sh(0, y - i * 56 - 60, 0, y - i * 56 + 20, '#8a7468', 0.4));
  c.drawImage(plate(W + 200, 580, (x, y) => 0.55 - 0.5 * (y / 330) ** 0.6 + 0.05 * Math.sin(y / 9 + Math.sin(x / 60) * 2), [[0, '#0f0c18'], [0.4, '#2f2a2c'], [0.8, '#5f5240'], [1, '#93805c']], { grain: 0.4, seed: 68 }), -100, PEGEL);
  for (const [x, w, k] of [[60, 420, 0], [470, 380, 1], [860, 430, 2], [1290, 390, 3], [1690, 430, 4]]) { // barges, eye at the bow
    const y = PEGEL + 14 + (k % 2) * 16;
    form(c, (q) => blob(q, [[x - w * 0.56, y - 74, 1], [x - w * 0.3, y - 34], [x + w * 0.2, y - 32], [x + w * 0.5, y - 62, 1], [x + w * 0.42, y + 26], [x - w * 0.4, y + 30]]), ['#5a3a34', '#3f3a4a', '#4f4436'][k % 3], sh(0, y - 70, 0, y, '#d9a878', 0.5), sh(0, y + 40, 0, y - 10, '#120c18', 0.7));
    form(c, circlePts(x - w * 0.42, y - 26, 11, 20), '#e6d6b4'); form(c, circlePts(x - w * 0.43, y - 25, 6, 14), '#1a1220');
    form(c, (q) => { q.moveTo(x - w * 0.16, y - 34); q.quadraticCurveTo(x + w * 0.06, y - 140, x + w * 0.3, y - 38); q.closePath(); }, '#7a6044', sh(x + w * 0.3, y - 120, x, y - 60, '#e0bd8c', 0.6));
    for (let i = 0; i < 4; i += 1) form(c, (q) => q.ellipse(x - w * 0.27 + i * 20, y - 52 - (i % 2) * 14, 16, 20, 0, 0, 7), '#9a805c', sh(0, y - 80, 0, y - 40, '#e6cba0', 0.5));
  }
  // what lay in it
  form(c, (q) => { q.ellipse(300, 860, 92, 84, 0, 0, 6.2832); q.moveTo(344, 860); q.ellipse(300, 860, 44, 40, 0, 0, 6.2832, true); }, '#241c26', sh(220, 780, 330, 880, '#7a6a5c', 0.5));
  for (const [x, y, w, rot] of [[520, 770, 90, 0.5], [760, 910, 120, -0.3], [1120, 800, 80, 0.9], [1500, 880, 130, 0.2], [130, 960, 110, -0.6]]) { c.save(); c.translate(x, y); c.rotate(rot); form(c, poly(-w / 2, -w * 0.3, w, w * 0.6), '#4a3a34', sh(0, -w * 0.3, 0, w * 0.2, '#8a7058', 0.5)); form(c, poly(-w / 2, -4, w, 7), '#2a1f28'); c.restore(); }
  for (const [x, y, rot] of [[640, 860, 0.7], [980, 930, -0.4], [1330, 780, 1.2], [420, 930, 0.1]]) { c.save(); c.translate(x, y); c.rotate(rot); form(c, (q) => { q.roundRect(-16, -34, 32, 74, 9); q.rect(-7, -58, 14, 30); }, '#53695a', sh(-20, 0, 10, 0, '#a9b48a', 0.5)); c.restore(); }
  for (let i = 0; i < 30; i += 1) form(c, (q) => q.ellipse(r() * W, PEGEL + 10 + r() * 60, 40 + r() * 80, 5 + r() * 6, 0, 0, 7), rgba('#120c16', 0.4));
});
const SPUR = (d) => { // the way of the otters: d in px along it → [x, y, slope]. They swim up, climb the stairs, run on along the quay
  const foot = [TREPPE(-0.6).x, TREPPE(-0.6).y];
  const top = [TREPPE(8).x + 10, KAI - 8];
  const long = Math.hypot(top[0] - foot[0], top[1] - foot[1]);
  if (d < 0) { const k = clamp(-d / 900); return [foot[0] + d * 0.94, foot[1] + 200 * Math.sin(k * Math.PI * 0.62) * 0.95, d > -70 ? -0.45 : -0.3 * (1 - k * 1.8), 0]; }
  if (d < long) return [mix(foot[0], top[0], d / long), mix(foot[1], top[1], d / long), Math.atan2(top[1] - foot[1], top[0] - foot[0]), 1];
  return [top[0] + d - long, top[1], -0.45 * (1 - clamp((d - long) / 60)), 2];
};
const FAMILIE = [1, 0.62, 0.7, 0.6, 0.66, 0.58, 0.96]; // sizes, the last one carries the fish
const FAMILIE_LEN = 350;
const wasserLicht = (q, t) => {
  q.save(); q.beginPath(); q.moveTo(200, PEGEL); q.lineTo(TREPPE(1).x, PEGEL); q.lineTo(TREPPE(-5).x, TREPPE(-5).y); q.lineTo(TREPPE(-5).x, 1080); q.lineTo(100, 1080); q.closePath(); q.clip();
  lichtnetz(q, t, { a: 0.55, n: 26, seed: 8, box: [250, PEGEL + 40, 1000, 300], size: 70 });
  // rays of the sun in the water
  for (let i = 0; i < 5; i += 1) { const x = 620 + i * 170 + 26 * Math.sin(t * 0.5 + i); form(q, [[x, PEGEL], [x + 60, PEGEL], [x - 180, 1060], [x - 330, 1060]], rgba('#f4ffe6', 0.13 + 0.05 * Math.sin(t * 0.9 + i * 2))); }
  q.restore();
};
const wasserLinie = (c, t) => {
  const wave = (x) => PEGEL + 5 * Math.sin(x / 90 + t * 1.8) + 3 * Math.sin(x / 37 - t * 2.3);
  form(c, limb(Array.from({ length: 30 }, (_, i) => [-60 + i * 41, wave(-60 + i * 41)]), [5, 5]), rgba('#f4fff4', 0.85));
};
export function singapur(ctx, t, s, fish = true) {
  const wipe = s2(lin(wann(s, 'cleaned up') - 0.3, wannEnde(s, 'the river') + 0.35, t));
  const line = mix(W + 190, 300, wipe) + 5 * Math.sin(t * 0.9) * wipe;
  const z = zoomSg(t, s);
  bild(ctx, (c) => {
    c.drawImage(sgAlt(), -100 + 8 * Math.sin(t * 0.6), -100);
    const edge = [[line + 46, -120], [line + 8, PEGEL], [line - 40, H + 120]];
    if (wipe > 0) fenster(c, [...edge, [W + 200, H + 120], [W + 200, -120]], (q) => {
      q.drawImage(sgNeu(), -100, -100);
      wasserLicht(q, t);
    });
    wasserLinie(c, t);
    familieKlettert(c, t, s);
    if (wipe > 0) {
      const thin = s2(lin(0.8, 1, wipe));
      form(c, limb(edge, [mix(15, 6, thin), mix(17, 7, thin), mix(15, 6, thin)]), '#fffdf4');
      if (thin < 1) { halo(c, line, 500, 320, '#eaffef', 0.9 * Math.sin(Math.PI * wipe)); for (let i = 0; i < 12; i += 1) form(c, circlePts(line + 18 + (i * 37) % 90, 60 + i * 86, 4 + (i * 5) % 9, 14), rgba('#ffffff', 0.8 * (1 - thin))); }
    }
  }, { s: z, px: 1240, py: 520 });
  if (fish) fischAuftauchen(ctx, t, s);
}
const fangZeit = (s) => wann(s, 'otters moved') + 0.873; // the last one has the sinking bag
const zoomSg = (t, s) => 1.035 + 0.035 * s2(lin(s.r('4.04'), s.r('4.05'), t));
const familieWeg = (t, s) => { const a = wann(s, 'otters moved'); return glideD(t - a); };
const glideD = (d) => 440 * d + 120 * d * Math.exp(-d) - 60;
const spritzt = (c, x, y, d) => { // drops where one of them leaves the water
  const splash = lin(70, 0, d);
  if (splash > 0) for (let n = 0; n < 6; n += 1) form(c, circlePts(x + (n - 2.5) * 26, y - 20 - 50 * Math.sin(Math.PI * splash) * (0.5 + ((n * 37) % 10) / 14), 5 + (n % 3) * 2, 14), rgba('#f4ffff', 0.85));
};
function familieKlettert(c, t, s, nur = null) {
  const lead = familieWeg(t, s);
  FAMILIE.map((k, i) => [k, i]).reverse().forEach(([k, i]) => {
    const d = lead - i * 168;
    if (d < -1800 || (nur !== null && nur !== i)) return;
    const [x, y, rot, where] = SPUR(d);
    const len = FAMILIE_LEN * k;
    const fish = i === 6 && t >= fangZeit(s) ? (q, [hx, hy]) => fischTasche(q, hx + 20, hy + 80, 260, { rot: 1.25, wag: 0.8 * Math.sin(t * 9), t }) : null;
    if (where === 0) otterSchwimmt(c, x, y - 20, len, { t, rot: rot + 0.05 * Math.sin(t * 3 + i), seed: i, held: fish });
    else {
      form(c, (q) => q.ellipse(x - 12, y + 5, len * 0.36, 8, rot, 0, 7), rgba('#3a2a4c', 0.35));
      otterLauf(c, x, y + 2, len, { ph: d / (0.42 * len), rot, nass: where === 1 ? 1 : 0.5, t: t + i, held: fish });
      spritzt(c, x, y, d);
    }
  });
}
/** The bag comes up in the old river, bobs, and the last one of the family gets it */
export const fischWeg = (t, s) => {
  const a = s.r('4.04');
  const u = xo(lin(a + 0.1, a + 1.5, t));
  const tc = fangZeit(s);
  const gone = lin(tc - 0.75, tc, t);
  // the hand of the last otter, in the picture (with its zoom)
  const [ox, oy, orot] = SPUR(familieWeg(tc, s) - 6 * 168);
  const [k, g] = [(FAMILIE_LEN * FAMILIE[6]) / 1000, orot + 0.05 * Math.sin(tc * 3 + 6)];
  const z = zoomSg(tc, s);
  const [hx, hy] = [ox + k * (422 * Math.cos(g) - 110 * Math.sin(g)), oy - 20 + k * (422 * Math.sin(g) + 110 * Math.cos(g))];
  const hand = [1240 + (hx - 1240) * z, 520 + (hy - 520) * z];
  const e = s2(gone);
  return { x: mix(mix(560, 640, u), hand[0], e), y: mix(mix(880, PEGEL + 8, u) + 9 * Math.sin(t * 3.4) * u, hand[1], gone ** 1.7), rot: mix(mix(1.35, 0.06, u) + 0.05 * Math.sin(t * 2.6), 1.25 + g, e), len: mix(mix(300, 250, u), 260 * k * z, e), u, gone };
};
const wedelt2 = (t, f) => 0.8 * Math.sin(t * 7) * (1 - f.u) + 0.3 * Math.sin(t * 3);
function fischAuftauchen(ctx, t, s, on = true) {
  const f = fischWeg(t, s);
  if (f.gone >= 1) return;
  for (let i = 0; i < 9; i += 1) { const k = ((t * 0.9 + i / 9) % 1); form(ctx, circlePts(f.x + 40 + 34 * Math.sin(i * 2.4 + t * 2), mix(980, PEGEL + 16, k), 5 + (i % 4) * 3, 16), rgba('#e8fbf0', 0.55 * (1 - f.u * 0.6) * (1 - f.gone)), orb(f.x, 700, 60, '#ffffff', 0.2)); }
  if (on) fischTasche(ctx, f.x, f.y, f.len, { rot: f.rot, wag: wedelt2(t, f), t });
}
/** Way from Basel to Singapore: the fish dives, and in the hole that it leaves lies the other river */
export const tauchtAb = { k: 'fn', lead: 0.55, dur: 1.3, fn(ctx, u, before, after, t, s) {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  rhein(ctx, t, s, false);
  const e = q4(u);
  const g = fischWeg(t, s);
  const [bx, by] = [905 - 265, 455 + 15 + 7 * Math.sin(t * 1.7)];
  const [x, y] = [mix(bx, g.x, e), mix(by, g.y, e) - 90 * Math.sin(Math.PI * e)];
  // the water closes over it in rings, the innermost ring is the hole
  const r = 1500 * s2(lin(0.16, 1, u)) ** 1.35;
  for (let i = 3; i > 0; i -= 1) { const rr = r * 1.0 + i * 74 * Math.sin(Math.PI * u) + 6; ctx.save(); ctx.globalAlpha *= 0.6 * Math.sin(Math.PI * u); ctx.strokeStyle = i % 2 ? '#eafff0' : '#0d5a58'; ctx.lineWidth = 16 / i; ctx.beginPath(); ctx.ellipse(bx, by, rr * 1.25, rr, 0, 0, 7); ctx.stroke(); ctx.restore(); }
  if (r > 2) {
    ctx.save(); ctx.beginPath(); ctx.ellipse(bx, by, r * 1.25, r, 0, 0, 7); ctx.clip();
    singapur(ctx, t, s, false);
    fischAuftauchen(ctx, t, s, false);
    ctx.restore();
    ctx.save(); ctx.globalAlpha *= 1 - lin(0.6, 0.9, u); ctx.strokeStyle = '#f4fff2'; ctx.lineWidth = 9; ctx.beginPath(); ctx.ellipse(bx, by, r * 1.25, r, 0, 0, 7); ctx.stroke(); ctx.restore();
  }
  const k = mix(0.35 + 0.02 * Math.sin(t * 1.3), g.rot, s2(lin(0, 0.55, u)));
  fischTasche(ctx, x, y, mix(800, g.len, e), { rot: k, t, offen: offen(t, s), wag: 1.1 * Math.sin(t * 9) * Math.sin(Math.PI * u) + mix(wedelt(t, s), wedelt2(t, g), e) });
} };

// ── things this station needs more than once ──
/** A board in any perspective: corners [far left, far right, near right, near left], its grain runs from left to right. thick = height of its near edge in px, tone [base, lit, dark], nails at both ends */
export function brett(ctx, [a, b, c, d], { seed = 1, thick = 0, tone = ['#d9a35e', '#ffe9b8', '#7a4a2c'], naegel = true, licht = 0.7, a: alpha = 1 } = {}) {
  const [base, lit, dark] = tone;
  const r = prng(seed * 31 + 7);
  const on = (u, v) => [mix(mix(a[0], b[0], u), mix(d[0], c[0], u), v), mix(mix(a[1], b[1], u), mix(d[1], c[1], u), v)];
  const [mx, my] = on(0.5, 0.5);
  const deep = Math.hypot(d[0] - a[0], d[1] - a[1]);
  ctx.save();
  if (alpha < 1) ctx.globalAlpha *= alpha;
  if (thick > 0.5) form(ctx, [d, c, [c[0], c[1] + thick], [d[0], d[1] + thick]], mixHex(base, dark, 0.7), sh(0, d[1] + thick, 0, d[1], dark, 0.5));
  form(ctx, [a, b, c, d], mixHex(base, r() < 0.5 ? lit : dark, 0.05 + 0.1 * r()), sh(a[0], a[1], mx, my, lit, licht), sh(c[0], c[1], mx, my, dark, 0.45));
  ctx.lineCap = 'round';
  for (let i = 0; i < 6; i += 1) {
    const v = 0.1 + i * 0.155 + r() * 0.05;
    const [bend, u0, u1] = [(r() - 0.5) * 0.12, r() * 0.2, 1 - r() * 0.2];
    ctx.strokeStyle = rgba(dark, 0.22 + 0.2 * r());
    ctx.lineWidth = Math.max(1, deep * (0.012 + 0.02 * r()));
    ctx.beginPath();
    for (let k = 0; k <= 8; k += 1) { const p = on(mix(u0, u1, k / 8), clamp(v + bend * Math.sin((k / 8) * 3.1 + i), 0.04, 0.96)); if (k) ctx.lineTo(...p); else ctx.moveTo(...p); }
    ctx.stroke();
  }
  if (naegel) for (const u of [0.035, 0.965]) for (const v of [0.26, 0.74]) { const [x, y] = on(u, v); form(ctx, circlePts(x, y, Math.max(2, deep * 0.035), 14), '#4a3444', orb(x - 1, y - 2, deep * 0.03, '#ffe9c4', 0.7)); }
  form(ctx, limb([d, c], [1.4, 1.4]), rgba(dark, 0.6));
  form(ctx, limb([a, b], [1.2, 1.2]), rgba(lit, 0.7));
  ctx.restore();
}
// ── 4.05 · who has right of way. Light: the same low sun, upper right ──
const strassenBild = () => art('s4 strasse', W + 200, H + 200, (c) => { c.translate(100, 100); strHimmel(c); strHaeuser(c); strBoden(c); });
const strHimmel = (c) => c.drawImage(memo('s4 strasse himmel', () => plate(W + 200, 760, (x, y) => 0.2 + 0.55 * (y / 640) + 0.4 * Math.exp(-((Math.hypot(x - 1700, y - 260) / 620) ** 2)), [[0, '#3f7fae'], [0.35, '#7fb8c0'], [0.65, '#ffdca8'], [1, '#fff8dc']], { seed: 80 })), -100, -100);
const strHaeuser = (c) => { // houses with gardens on them, a row of bushes
  const r = prng(81);
  for (const [n, col, hi, w] of [[15, '#8fb0bc', 520, 130], [11, '#5f8b9c', 440, 170]]) for (let i = 0; i < n; i += 1) {
    const [x, h] = [-100 + i * (2150 / n) + r() * 30, hi * (0.55 + r() * 0.5)];
    form(c, poly(x, 610 - h, w, h), col, sh(x + w + 10, 0, x + w * 0.3, 0, '#ffe9bc', 0.8), sh(x - 4, 0, x + w * 0.5, 0, '#2f5a80', 0.5));
    for (let y = 640 - h; y < 590; y += 22) form(c, poly(x + 10, y, w - 20, 5), rgba('#f2fff4', 0.35));
    for (const g of [0.3, 0.62, 0.9]) if (r() < 0.6) for (let m = 0; m < 6; m += 1) form(c, circlePts(x + 8 + m * (w - 16) / 5, 612 - h * g, 15, 18), '#3f8a66', orb(x + 14 + m * (w - 16) / 5, 602 - h * g, 15, '#e3f2a8', 0.75));
  }
  for (let i = 0; i < 26; i += 1) { const [x, k] = [-80 + i * 84 + r() * 30, 50 + r() * 34]; form(c, (q) => blob(q, Array.from({ length: 9 }, (_, m) => { const a = m * 0.698; const z = k * (0.9 + 0.12 * Math.sin(m * 2.3 + i)); return [x + z * Math.cos(a), 590 + z * 0.8 * Math.sin(a)]; })), '#2f7a5e', orb(x + 20, 560, k, '#e6f0a0', 0.75)); }
};
const strBoden = (c) => c.drawImage(memo('s4 strasse boden', () => plate(W + 200, 620, (x, y) => 0.36 + 0.24 * (y / 560) + 0.3 * Math.exp(-((Math.hypot(x - 1600, y - 160) / 640) ** 2)), [[0, '#2a2f58'], [0.4, '#5a5a80'], [0.75, '#a98f98'], [1, '#e6c4a4']], { seed: 82, grain: 0.3 })), -100, 600);
/** The strips of the crossing: 9 of them, far edge y 700, near edge y 905 */
export const ZEBRA = Array.from({ length: 9 }, (_, i) => { const k = i - 4; return [[960 + k * 196 - 56, 704], [960 + k * 196 + 56, 704], [960 + k * 262 + 78, 912], [960 + k * 262 - 78, 912]]; });
/** Front of a bus, 1000 wide, wheels on y = 0 */
const busBild = () => art('s4 bus', 1240, 1000, (c) => {
  c.translate(620, 940);
  const body = '#2f7f86';
  for (const side of [-1, 1]) { form(c, (q) => q.roundRect(side * 380 - 74, -150, 148, 160, 26), '#17162c', sh(side * 380 + 80, 0, side * 380, 0, '#6a6080', 0.5)); form(c, (q) => q.roundRect(side * 548 - 44, -640, 70, 190, 24), '#1c2a48', sh(side * 548 + 30, 0, side * 548 - 30, 0, '#ffe0b0', 0.7)); form(c, limb([[side * 500, -720], [side * 556, -700], [side * 548, -640]], [9, 9, 9]), '#1c2a48'); }
  form(c, (q) => q.roundRect(-500, -900, 1000, 850, [70, 70, 34, 34]), body, sh(520, 0, 120, 0, '#ffe9bc', 0.8), sh(-510, 0, -120, 0, '#12344c', 0.75), sh(0, -40, 0, -260, '#12344c', 0.5));
  form(c, (q) => q.roundRect(-440, -760, 880, 420, 40), '#1b2f52', sh(430, -780, 60, -420, '#ffdca8', 0.8), sh(-440, -340, -200, -560, '#0c1430', 0.7));
  form(c, [[120, -760], [260, -760], [40, -340], [-100, -340]], rgba('#fff2d4', 0.22));
  // the driver: two hands, a cap
  c.save(); c.beginPath(); c.roundRect(-440, -760, 880, 420, 40); c.clip();
  form(c, limb([[-250, -330], [-250, -440], [-250, -520]], [96, 90, 40]), '#0e1732'); form(c, circlePts(-250, -556, 52, 40), '#141d3c'); form(c, (q) => q.roundRect(-306, -622, 112, 44, 20), '#0a1128');
  form(c, limb([[-360, -372], [-250, -396], [-140, -372]], [12, 12, 12]), '#6d7fb0');
  c.restore();
  form(c, (q) => q.roundRect(-300, -872, 600, 84, 18), '#141a3c', sh(0, -880, 0, -800, '#4a5590', 0.4));
  type(c, 'RIVER WALK', 0, -808, { size: 64, font: 'sans', weight: 700, sp: 10, align: 'center', color: '#ffe7a8' });
  form(c, poly(-500, -300, 1000, 26), '#f3e6c6', sh(500, 0, 0, 0, '#ffffff', 0.6));
  for (const side of [-1, 1]) { form(c, circlePts(side * 370, -186, 62, 50), '#e9e0c8', orb(side * 370 - 10, -196, 60, '#ffffff', 0.9)); form(c, circlePts(side * 370, -186, 42, 40), '#fff3c0', orb(side * 370, -190, 44, '#ffffff', 0.8)); }
  form(c, (q) => q.roundRect(-250, -226, 500, 74, 20), '#1b3a52', sh(0, -240, 0, -160, '#6fa8b0', 0.4));
  form(c, (q) => q.roundRect(-530, -112, 1060, 74, 24), '#e2d6bc', sh(520, 0, 100, 0, '#ffffff', 0.7), sh(0, -30, 0, -80, '#7a6a80', 0.6));
}, 1.2);
/** Front of a car, 620 wide */
const autoBild = (key, colour, lit, dark) => art(`s4 auto ${key}`, 760, 560, (c) => {
  c.translate(380, 520);
  for (const side of [-1, 1]) form(c, (q) => q.roundRect(side * 236 - 48, -110, 96, 116, 20), '#17162c');
  form(c, (q) => blob(q, [[-236, -270], [-176, -440], [0, -470], [176, -440], [236, -270]]), mixHex(colour, dark, 0.2), sh(200, -460, 40, -300, lit, 0.7));
  form(c, (q) => blob(q, [[-196, -282], [-150, -412], [0, -434], [150, -412], [196, -282], [0, -262]]), '#1b2f52', sh(170, -440, 20, -300, '#ffdca8', 0.8));
  form(c, (q) => blob(q, [[-306, -90], [-300, -230], [-220, -292], [0, -306], [220, -292], [300, -230], [306, -90], [260, -50], [-260, -50]]), colour, sh(320, -200, 60, -160, lit, 0.85), sh(-320, 0, -80, -120, dark, 0.7), sh(0, -40, 0, -130, dark, 0.5));
  for (const side of [-1, 1]) form(c, (q) => q.ellipse(side * 214, -196, 50, 42, 0, 0, 7), '#fff3c8', orb(side * 214, -204, 44, '#ffffff', 0.9));
  form(c, (q) => q.roundRect(-130, -176, 260, 56, 26), dark, sh(0, -180, 0, -120, lit, 0.25));
}, 1.1);
/** An otter from behind, upright like a crossing guard: feet at x, y. paw 0..1 = its right paw goes up, kopf −1 … 1 = where it looks (0 away from us) */
export function otterWache(ctx, x, y, h, { t = 0, paw = 1, kopf = 0, l = 0.3, r = 1, kelle = 0 } = {}) {
  const [base, lit, dark] = OTTER;
  scaled(ctx, x, y, h / 1000, (c) => {
    const sway = 7 * Math.sin(t * 2.3);
    form(c, (q) => q.ellipse(-60, 6, 300, 34, 0, 0, 7), rgba('#1a1a40', 0.4));
    for (const side of [-1, 1]) form(c, (q) => blob(q, [[side * 40, -60], [side * 96, -84], [side * 156, -30], [side * 150, 4], [side * 50, 6]]), dark, sh(160, -80, 60, -20, lit, 0.35 * r));
    const lift = q4(clamp(paw));
    const wave = 26 * ring(t, 2.2, 0.01);
    form(c, limb([[-96, -560], [-196, -440 + sway], [-150, -330]], [52, 42, 34]), mixHex(base, dark, 0.25), sh(-230, 0, -130, 0, lit, 0.4 * l));
    form(c, limb([[0, -130], [sway * 0.4, -350], [sway, -640]], [168, 158, 116]), base, sh(200, -400, 40, -380, lit, 0.9 * r), sh(-200, -300, -40, -320, dark, 0.7), sh(0, 0, 0, -200, dark, 0.4));
    form(c, limb([[0, -150], [60, -60 + sway], [210, -24], [390, -40 - sway * 2]], [92, 62, 42, 14]), base, sh(0, -140, 0, -40, lit, 0.6), sh(0, 10, 0, -40, dark, 0.5));
    const hand = [mix(190, 232, lift) + wave * 0.2, mix(-330, -1010, lift) + sway];
    form(c, limb([[92, -590], [mix(212, 214, lift), mix(-450, -790, lift)], hand], [54, 44, 38]), base, sh(290, 0, 170, 0, lit, 0.9 * r), sh(100, 0, 190, 0, dark, 0.4));
    form(c, (q) => blob(q, [[-52, 18], [-60, -36], [-34, -70], [0, -80], [36, -70], [60, -34], [50, 20], [0, 40]].map(([a, b]) => [hand[0] + a, hand[1] + b])), mixHex(base, dark, 0.2), orb(hand[0] + 34, hand[1] - 40, 60, lit, 0.8 * r));
    c.save();
    c.translate(sway * 1.3, -770);
    c.scale(1.3, 1.3);
    if (Math.abs(kopf) > 0.45) { c.scale(Math.sign(kopf) * mix(0.62, 1, lin(0.45, 1, Math.abs(kopf))), 1); otterKopf(c, { l: kopf > 0 ? l : r, r: kopf > 0 ? r : l }); }
    else {
      c.translate(kopf * 40, 0); c.scale(1 - 0.5 * Math.abs(kopf), 1);
      for (const side of [-1, 1]) form(c, circlePts(side * 80, -62, 28, 24), dark, orb(side * 80 + 8, -70, 24, lit, 0.6 * r));
      form(c, (q) => blob(q, [[-108, 0], [-84, -82], [0, -108], [84, -82], [108, 0], [86, 74], [0, 96], [-86, 74]]), base, sh(120, -60, 10, 0, lit, 0.85 * r), sh(-110, 60, -10, 10, dark, 0.6));
    }
    c.restore();
  });
}
// everybody brakes: they come nearer, dive forward and swing back
const bremst = (t, from) => 1 - (1 - lin(from - 0.5, from + 0.55, t)) ** 3;
const nickt = (t, from) => (t > from ? 26 * Math.exp(-(t - from) * 4.2) * Math.cos((t - from) * 13) : 26 * lin(from - 0.3, from, t));
const HIER = (x, y) => [x, y, 1];
/** Two cars and the bus. wo(x, y) → [x, y, k] | null: where a place of the road lies now, and how large things are there */
const verkehr = (c, t, s, wo = HIER) => {
  const a = wann(s, 'So yes');
  for (const [key, col, x0, y0, k0, k1, from] of [['flieder', ['#8a7ab8', '#ffe6d0', '#3a2d60'], 1700, 716, 0.72, 0.94, a + 0.25], ['moos', ['#5f7a5c', '#ffeab8', '#22382f'], 196, 716, 0.7, 0.92, a + 0.1]]) {
    const p = wo(x0, y0);
    if (!p) continue;
    const [x, y, m] = p;
    const [k, d] = [mix(k0, k1, bremst(t, from)) * m, nickt(t, from)];
    form(c, (q) => q.ellipse(x - 30 * m, y + 4 * m, 330 * k, 26 * k, 0, 0, 7), rgba('#14143a', 0.55));
    c.save(); c.translate(x, y + d * 0.5 * m); c.scale(k, k * (1 - d * 0.0016)); c.drawImage(autoBild(key, ...col), -380, -520, 760, 560); c.restore();
    for (const side of [-1, 1]) halo(c, x + side * 214 * k, y - 200 * k + d * m, 90 * m, '#fff3c0', 0.75);
  }
  const p = wo(960, 712);
  if (!p) return;
  const [x, y, m] = p;
  const [k, d] = [mix(0.62, 0.9, bremst(t, a - 0.05)) * m, nickt(t, a - 0.05)];
  form(c, (q) => q.ellipse(x - 30 * m, y + 4 * m, 560 * k, 34 * k, 0, 0, 7), rgba('#14143a', 0.6));
  c.save(); c.translate(x, y + d * 0.8 * m); c.scale(k, k * (1 - d * 0.0022)); c.drawImage(busBild(), -620, -940, 1240, 1000); c.restore();
  for (const side of [-1, 1]) halo(c, x + side * 370 * k, y - 186 * k + d * m, 130 * m, '#fff3c0', 0.8);
};
const zebraMalen = (c, wo = HIER) => {
  const at2 = (x, y) => wo(x, y).slice(0, 2);
  const hoehe = (y) => wo(960, y)[1];
  for (const q of ZEBRA) { const Q = q.map(([x, y]) => at2(x, y)); form(c, Q, '#f4ead4', sh(Q[1][0], hoehe(700), Q[3][0], hoehe(900), '#ffffff', 0.5), sh(0, hoehe(930), 0, hoehe(780), '#b9a0a8', 0.5)); }
  form(c, [[380, 700], [1500, 700], [1360, 800], [300, 800]].map(([x, y]) => at2(x, y)), null, sh(0, hoehe(690), 0, hoehe(806), '#1a1a48', 0.5)); // shadow of the bus
};
/** The one that stops the traffic */
const wache05 = (c, t, s, [x, y, m] = [1000, 806, 1], { steht = 1 } = {}) => {
  const [a, late] = [wann(s, 'So yes'), wann(s, 'organized')];
  otterWache(c, x, y, 330 * m * steht, { t, paw: lin(a - 0.45, a + 0.05, t), kopf: -s2(lin(late - 0.34, late - 0.02, t)) });
};
const LAEUFER = [1, 0.72, 0.66, 0.78, 0.62];
const laeuferWeg = (t, s, i) => 640 * (t - wann(s, 'So yes')) + 940 - i * 270;
/** Everybody else runs, and the last one much too late, with a bag that is bigger than itself */
const rennen05 = (c, t, s, wo = HIER, ab = 0) => { // ab = from which runner on
  LAEUFER.map((k, i) => [k, i]).reverse().forEach(([k, i]) => {
    if (i < ab) return;
    const d = laeuferWeg(t, s, i);
    const p = wo(d, 902 + (i % 2) * 8);
    if (p) otterLauf(c, p[0], p[1], 400 * k * p[2], { ph: d / (0.42 * 400 * k), t: t + i, l: 0.3, r: 1 });
  });
  const d = -240 + 760 * Math.max(0, t - wann(s, 'organized') + 0.16) ** 0.9;
  const p = d > -230 && wo(d, 934 - 13 * Math.abs(Math.sin(t * 12)));
  if (p) otterLauf(c, p[0], p[1], 340 * p[2], { ph: d / 92, amp: 1.25, t, l: 0.3, r: 1, nod: -0.16, held: (q, [hx, hy]) => fischTasche(q, hx + 70, hy + 40, 760, { rot: 0.24 + 0.16 * Math.sin(t * 12), wag: Math.sin(t * 13), t }) });
};
const zoom05 = (t, s) => { const a = wann(s, 'So yes'); return 1.0 + 0.035 * s2(lin(a, a + 2.4, t)); };
export function zebrastreifen(ctx, t, s) {
  bild(ctx, (c) => {
    c.drawImage(strassenBild(), -100, -100);
    halo(c, 1700, 240, 560, '#fff3c8', 0.8);
    verkehr(c, t, s);
    zebraMalen(c);
    wache05(c, t, s);
    rennen05(c, t, s);
  }, { s: zoom05(t, s), px: 1000, py: 800 });
}
/**
 * Way 4.04 → 4.05: the camera climbs the stairs with the family. The quay is a line in front of us, then we are above it and its top opens: the street.
 * hoch = height of the eye above the street, −0.41 (below the quay) … 1 (the picture of 4.05). The bank on the horizon stays where it is.
 */
export const treppeZurStrasse = { k: 'fn', lead: 0.75, dur: 1.0, fn(ctx, u, before, after, t, s) {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const e = mix(s2(u), q4(u), 0.35);
  const hoch = mix(-220 / 540, 1, e);
  const [X, Y, N] = [-1960 * e, 760 * e, 2060 * (1 - e)]; // how far the old things have gone, and how far the new ones still are
  const kante = 600 + 540 * hoch; // the edge of the quay
  const [z0, z1] = [zoomSg(t, s), zoom05(t, s)];
  const wo = (x, y) => [x + N, 600 + (y - 600) * hoch, 1];
  const [t0, da] = [t - u * 1.0, s2(lin(0.25, 0.85, e))];
  scaled(ctx, mix(1240 * (1 - z0), 1000 * (1 - z1), e), mix(520 * (1 - z0), 800 * (1 - z1), e), mix(z0, z1, e), (c) => {
    c.drawImage(art('s4 sg hinten', W + 200, 800, (q) => { q.translate(100, 100); sgHinten(q); }), -100 - 700 * e, -100, W + 200, 800);
    for (let i = 0; i < 9; i += 1) { const x = 1990 - 2060 * e + 40 * i - 500 * s2(lin(0.8, 0.96, e)); if (x < 2000) fenster(c, poly(x, -200, 4000, 900), (q) => { q.globalAlpha *= i < 8 ? 0.35 : 1; strHimmel(q); }); } // its sky, with a soft edge
    // from above one sees the river itself
    if (Y > 1) form(c, poly(-80, 606, W + 160, Y + 14), '#7fcfc8', sh(0, 604, 0, 612 + Y * 0.8, '#eafaec', 0.9), sh(0, 620 + Y, 0, 612 + Y * 0.4, '#2f9fb0', 0.5));
    c.drawImage(art('s4 str haeuser', W + 200, 780, (q) => { q.translate(100, 100); strHaeuser(q); }), -100 + N, -100, W + 200, 780);
    const links = TREPPE(8).x - 8 + X;
    if (hoch > 0) fenster(c, [[links + 420 * hoch * (1 - e), 600], [2100, 600], [2100, kante + 2], [links, kante + 2]], strBoden);
    halo(c, 1700, 240, 560, '#fff3c8', 0.8 * da);
    verkehr(c, t, s, wo);
    if (hoch > 0.004) zebraMalen(c, wo);
    // what we leave behind: the river, the stairs, the wall of the quay
    c.save(); c.translate(X, Y);
    const vorn = art('s4 sg vorn', W + 200, H + 300, (q) => { q.translate(100, 100); sgVorn(q); });
    const mass = vorn.width / (W + 200);
    if (e < 0.16) fenster(c, [[-200, -300], [346 + 5 * Math.sin(t * 0.9), -120], [308 + 5 * Math.sin(t * 0.9), PEGEL], [260 + 5 * Math.sin(t * 0.9), H + 120], [-200, H + 120]], (q) => q.drawImage(sgAlt(), -100 + 8 * Math.sin(t * 0.6), -100));
    fenster(c, [[346 + 5 * Math.sin(t * 0.9), -120], [308 + 5 * Math.sin(t * 0.9), PEGEL], [260 + 5 * Math.sin(t * 0.9), H + 220], [4000, H + 220], [4000, -120]], (q) => {
      q.drawImage(vorn, -100, -100, W + 200, H + 300);
      for (let x = 2014; x + X < W + 80; x += 224) if (x + X > -300) q.drawImage(vorn, 1890 * mass, 460 * mass, 225 * mass, 900 * mass, x, 360, 225, 900); // the wall goes on
      wasserLicht(q, t);
    });
    wasserLinie(c, t);
    familieKlettert(c, t, s, 6);
    if (e < 0.16) { const l = 300 + 5 * Math.sin(t * 0.9); form(c, limb([[l + 46, -120], [l + 8, PEGEL], [l - 40, H + 120]], [6, 7, 6]), '#fffdf4'); }
    c.restore();
    // the family: up the stairs, along the quay, over the street
    const oben = TREPPE(8).x + 10;
    const lauf = (i, zx, zy) => { // old place → new place, but always on something
      const [ax] = SPUR(familieWeg(t, s) - i * 168);
      const x = mix(ax, zx, e);
      const welt = x - X; // where that is on the quay
      if (welt < oben) { const [x0, y0] = [TREPPE(-0.6).x, TREPPE(-0.6).y]; const v = (welt - x0) / (oben - x0); return [x, mix(y0, KAI - 8, v) + Y, Math.atan2(KAI - 8 - y0, oben - x0)]; }
      const rand = kante - 8;
      if (hoch <= 0) return [x, rand, 0];
      return [x, mix(rand, 600 + (zy - 600) * hoch, s2(clamp((welt - oben) / (zx + 1960 - oben)))), 0];
    };
    // the first one stops, turns away from us and gets up
    const dreh = lin(0.6, 0.84, e);
    const erster = () => {
      const [x, y, rot] = lauf(0, 1000, 806);
      c.save(); c.translate(x, y);
      if (dreh < 0.5) { c.scale(1 - 1.2 * dreh, 1); form(c, (q) => q.ellipse(-12, 5, FAMILIE_LEN * 0.36, 8, rot, 0, 7), rgba('#3a2a4c', 0.35)); otterLauf(c, 0, 2, FAMILIE_LEN, { ph: familieWeg(t, s) / (0.42 * FAMILIE_LEN) + 2.4 * e, rot, nass: 0.5 * (1 - e), t }); } else { const auf = s2(2 * dreh - 1); c.scale(mix(0.45, 1, auf), mix(0.62, 1, auf)); wache05(c, t, s, [0, 0, 1]); }
      c.restore();
    };
    if (dreh >= 0.5) erster();
    LAEUFER.map((k, j) => [k, j]).reverse().forEach(([k, j]) => {
      const i = j + 1;
      const [x, y, rot] = lauf(i, laeuferWeg(t, s, j), 902 + (j % 2) * 8);
      const [l0, l1] = [FAMILIE_LEN * FAMILIE[i], 400 * k];
      const weg0 = (zeit) => familieWeg(zeit, s) - i * 168;
      const ph0 = (zeit) => weg0(zeit) / (0.42 * l0);
      const ph1 = (zeit) => laeuferWeg(zeit, s, j) / (0.42 * l1);
      const n = Math.round(ph0(t0) + 6 - ph1(t0 + 1)); // about six strides on the way
      if (e < 0.98) form(c, (q) => q.ellipse(x - 12, y + 5, l0 * 0.36, 8, rot, 0, 7), rgba('#3a2a4c', 0.35 * (1 - e)));
      otterLauf(c, x, y + 2 * (1 - e), mix(l0, l1, e), { ph: mix(ph0(t), ph1(t) + n, e), rot, nass: weg0(t) < 705 ? 1 - e : 0.5 * (1 - e), t: t + mix(i, j, e), l: mix(0.4, 0.3, e), r: 1 });
      spritzt(c, x, y, weg0(t));
    });
    if (dreh < 0.5) erster();
  });
} };

// ── 4.06 · the jetty that ends. Light: low sun in the haze, right ──
const STEG_AUGE = [860, 330]; // where the jetty would end if it went on
const stegBrett = (y0, y1) => { const hw = (y) => (y - STEG_AUGE[1]) * 1.42; return [[STEG_AUGE[0] - hw(y0), y0], [STEG_AUGE[0] + hw(y0), y0], [STEG_AUGE[0] + hw(y1), y1], [STEG_AUGE[0] - hw(y1), y1]]; };
const STEG_Y = [594, 716, 862, 1040, 1260];
export const STEGBRETTER = [0, 1, 2, 3].map((i) => stegBrett(STEG_Y[i] + 5, STEG_Y[i + 1] - 5));
const dunstBild = () => art('s4 dunst', W + 200, H + 500, (c) => {
  c.translate(100, 100);
  c.drawImage(plate(W + 200, 540, (x, y) => 0.18 + 0.6 * (y / 440) ** 1.2 + 0.4 * Math.exp(-((Math.hypot(x - 1500, y - 380) / 520) ** 2)), [[0, '#3a5a9a'], [0.35, '#8f9ac4'], [0.65, '#f4c8b0'], [1, '#fff1cc']], { seed: 90 }), -100, -100);
  form(c, circlePts(1500, 268, 58, 60), '#fffbe4');
  const r = prng(91);
  for (const [n, col, hi, w] of [[24, '#c0b8d0', 200, 60], [16, '#a59fc4', 270, 84]]) for (let i = 0; i < n; i += 1) {
    const [x, h] = [-90 + i * (2100 / n) + r() * 24, hi * (0.35 + r() * 0.7)];
    form(c, r() < 0.45 ? (q) => q.roundRect(x, 338 - h, w, h, [w / 2, w / 2, 0, 0]) : poly(x, 338 - h, w, h), col, sh(x + w + 4, 0, x, 0, '#fff0d4', 0.7), sh(0, 340, 0, 240, '#ffe6cc', 0.75));
  }
  c.drawImage(plate(W + 200, 1180, (x, y) => 0.98 - 0.86 * (y / 800) ** 0.5 + 0.34 * Math.exp(-(((x - 1600) / 200) ** 2)) * Math.exp(-y / 520) + 0.03 * Math.sin(y / 8 + 2 * Math.sin(x / 90)), [[0, '#123a5e'], [0.35, '#2f7a94'], [0.7, '#9ac4c4'], [1, '#ffeed0']], { seed: 92 }), -100, 334);
});
const zoom06 = (t, s) => 1 + 0.075 * s2(lin(s.r('4.06') - 0.6, s.r('4.06') + 5.6, t));
/** Light on the water, and long swells that roll in towards the jetty */
const seegang06 = (c, t) => {
  glitzern(c, t, { n: 80, seed: 12, y0: 350, y1: 1000, hx: 1560, wide: 330, big: 1.1, colour: '#fff6da' });
  for (let i = 0; i < 18; i += 1) {
    const v = (i / 18 + t * 0.04) % 1; // 0 = far away, 1 = in front of us
    const [y, w] = [346 + 660 * v ** 2.1, 80 + 640 * v];
    const x = 960 + (((i * 733) % 2300) - 1150) * (0.55 + 0.6 * v);
    form(c, limb([[x - w / 2, y + 3 * v], [x - w * 0.2, y - 9 * v], [x + w * 0.22, y - 7 * v], [x + w / 2, y + 4 * v]], [0.5, 1 + 6 * v, 1 + 5 * v, 0.5]), rgba('#f4fff2', 0.36 * lin(0, 0.12, v) * lin(1, 0.86, v)));
  }
};
/** n = how many boards are there (from the front), names: 50 YEARS and PROMISED BY, wer: you stand at the end, letztes: draw the last board */
export function stegEnde(ctx, t, s, { letztes = true, wer = true, fall = 0 } = {}) {
  const a = s.r('4.06');
  const z = zoom06(t, s);
  bild(ctx, (c) => {
    c.drawImage(dunstBild(), -100, -100);
    halo(c, 1500, 268, 420, '#fff6d4', 0.85);
    seegang06(c, t);
    // the last posts stand in the water, behind them nothing
    for (const x of [500, 1225]) { form(c, limb([[x, 620], [x + (x > 800 ? -4 : 4), 780]], [20, 20]), '#5a3a44', sh(x + 24, 0, x - 10, 0, '#ffcf98', 0.6)); form(c, (q) => q.ellipse(x, 742, 46, 8, 0, 0, 7), rgba('#eafff4', 0.5)); }
    form(c, [[480, 600], [1240, 600], [1200, 640], [430, 700]], null, sh(0, 596, 0, 700, '#0c2440', 0.6));
    STEGBRETTER.map((q, i) => [q, i]).reverse().forEach(([q, i]) => {
      if (i === 0 && !letztes) return;
      const come = lin(a - 0.02 + (3 - i) * 0.05, a + 0.35 + (3 - i) * 0.09, t);
      const wackel = steg06(i, t, s);
      const drop = fall > 0 && i > 0 ? 900 * lin((3 - i) * 0.12, 0.6 + (3 - i) * 0.12, fall) ** 2 : 0;
      void come;
      c.save(); c.translate(0, wackel + drop);
      if (drop < 700) brett(c, q, { seed: 20 + i, thick: 16 + i * 5 });
      c.restore();
    });
    stegSchrift(c, t, s, fall, letztes);
    if (wer) werSteht(c, t, s);
  }, { s: z, px: 860, py: 330 });
}
function werSteht(c, t, s, schatten = 1, wo = HIER) {
      const look = s2(lin(wann(s, 'nobody') - 0.2, wann(s, 'nobody') + 0.4, t));
      form(c, [[1150, 690], [1210, 690], [1010, 905], [900, 905]].map(([x, y]) => wo(x, y).slice(0, 2)), rgba('#3a1f34', 0.42 * schatten));
      const [x, y, k] = wo(1176, 694);
      personF(c, x, y, 470 * k, { ...WHO.you, back: 1, t, l: 0.25, r: 1, wind: 0.35 + 0.15 * Math.sin(t * 1.4), away: 1 - 0.35 * look, turn: 0.4 * look, nod: -0.1 });
}
function stegSchrift(c, t, s, fall = 0, jahre = true) {
  const ink = '#4a2434';
  const u = s2(lin(wann(s, 'fifty') - 0.12, wann(s, 'fifty') + 0.22, t));
  if (u > 0 && jahre) type(c, '50 YEARS', 790, 700, { size: 116, align: 'center', color: ink, a: 0.92 * u, sp: 4 });
  const p = s2(lin(wann(s, 'nobody') - 0.1, wann(s, 'nobody') + 0.3, t)) * (1 - lin(0, 0.3, fall));
  if (p > 0) {
    type(c, 'PROMISED BY', 316, 822, { size: 72, color: ink, a: 0.92 * p, sp: 2 });
    form(c, limb([[806, 826], [806 + 590 * q4(lin(wann(s, 'nobody') + 0.1, wann(s, 'promised') + 0.5, t)), 828]], [4, 4]), rgba(ink, 0.92 * p));
  }
}
const steg06 = (i, t, s) => (i === 0 ? 9 * Math.exp(-Math.max(0, t - s.r('4.06') - 0.4) * 3) * Math.sin((t - s.r('4.06')) * 14) : 0); // the last board still rocks
/**
 * Way 4.05 → 4.06: the camera turns onto the crossing and looks along it. Whoever walks over a crossing has its stripes lying across his way, like the boards of a jetty, and that is what they are behind the kerb.
 * The ground is a real plane here: 1 = from one stripe to the next. Way of the otters = X, away from us = Z.
 */
const [F06, D05, H05, LANG06] = [1200, 1200 / 262, 825 / 262, 1200 / 196 - 1200 / 262]; // focal length · how far we stand from the crossing in 4.05 · how high · how long a stripe is
const [H06, X06, KANTE06] = [LANG06 / 2.84, 5.6, 6]; // eye in 4.06 · its place · the kerb, behind it is the water
const blick06 = (e) => {
  const g = (Math.PI / 2) * e;
  const [cx, cy, cz] = [X06 * e, mix(H05, H06, e), mix(-D05, LANG06 / 2, e)];
  const [px, hy] = [mix(960, 860, e), mix(87, STEG_AUGE[1], e)];
  const tief = (X, Z) => (X - cx) * Math.sin(g) + (Z - cz) * Math.cos(g);
  const p = (X, Z) => { const d = Math.max(0.02, tief(X, Z)); return [px + (F06 * ((X - cx) * Math.cos(g) - (Z - cz) * Math.sin(g))) / d, hy + (F06 * cy) / d]; };
  // a polygon on the ground, cut off right in front of the eye and where it is `bis` away
  const schnitt = (pts, innen) => pts.flatMap(([X, Z], i) => { const [U, V] = pts[(i + 1) % pts.length]; const [a, b] = [innen(X, Z), innen(U, V)]; const m = a / (a - b); return [...(a > 0 ? [[X, Z]] : []), ...(a * b < 0 ? [[mix(X, U, m), mix(Z, V, m)]] : [])]; });
  const flaeche = (pts, bis = 1e6) => schnitt(schnitt(pts, (X, Z) => tief(X, Z) - 0.08), (X, Z) => bis - tief(X, Z)).map(([X, Z]) => p(X, Z));
  return { p, tief, flaeche, horizont: (y) => (F06 * cy) / Math.max(0.5, y - hy) };
};
const [BLICK05, BLICK06] = [blick06(0), blick06(1)];
/** Place on the ground that lies at x, y in the picture of 4.05 / of 4.06 */
const boden05 = (x, y) => { const d = (F06 * H05) / (y - 87); return [((x - 960) * d) / F06, d - D05]; };
const boden06 = (x, y) => { const d = (F06 * H06) / (y - STEG_AUGE[1]); return [X06 + d, LANG06 / 2 - ((x - STEG_AUGE[0]) * d) / F06]; };
export const strasseZumSteg = { k: 'fn', lead: 0.25, dur: 1.05, fn(ctx, u, before, after, t, s) {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const e = mix(s2(u), q4(u), 0.3);
  const B = blick06(e);
  const [z0, z1] = [zoom05(t, s), zoom06(t, s)];
  const [pan, sinkt] = [1900 * e, 266 * s2(lin(0, 0.45, e))]; // the horizon goes by, and comes up
  const wo5 = (x, y) => { const [X, Z] = boden05(x, y); const W0 = Math.min(X, mix(Math.max(X, 4.6), 4.6, lin(0.05, 0.3, e))); const d = B.tief(W0, Z); return d < 0.6 ? null : [...B.p(W0, Z), BLICK05.tief(X, Z) / d]; }; // nobody runs ahead of us onto the jetty
  const wo6 = (x, y) => { const [X, Z] = boden06(x, y); return [...B.p(X, Z), BLICK06.tief(X, Z) / B.tief(X, Z)]; };
  scaled(ctx, mix(1000 * (1 - z0), 860 * (1 - z1), e), mix(800 * (1 - z0), 330 * (1 - z1), e), mix(z0, z1, e), (c) => {
    const see = (q) => { // the sea and the city in the haze
      const [x, y] = [1900 - pan - 100, 266 - sinkt - 100];
      const b = dunstBild();
      if (y > -82) q.drawImage(b, 0, 0, b.width, b.height * 0.05, x, y - 199, W + 200, 200);
      q.drawImage(b, x, y);
      if (x > -80) { q.save(); q.translate(2 * x + 1, 0); q.scale(-1, 1); q.drawImage(b, x, y); q.restore(); } // the sea goes on to the left
    };
    if (e > 0.05) see(c);
    c.drawImage(art('s4 str himmel haeuser', W + 200, 780, (q) => { q.translate(100, 100); strHimmel(q); strHaeuser(q); }), -100 - pan, -100 - sinkt, W + 200, 780);
    halo(c, 1700 - pan, 240 - sinkt, 560, '#fff3c8', 0.8);
    c.save(); c.translate(0, 600 - sinkt); c.scale(1, 1 + 0.7 * e); c.translate(0, -600); strBoden(c); c.restore();
    const hor = 600 - sinkt;
    for (let i = 0; i < 9; i += 1) { const x = 1960 + 40 * i - pan - 260 * s2(lin(0.05, 0.25, e)) - 480 * s2(lin(0.6, 0.9, e)); if (x < 1960) fenster(c, poly(x, -200, 4000, 202 + hor), (q) => { q.globalAlpha *= i < 8 ? 0.35 : 1; see(q); }); }
    const wasser = B.flaeche([[KANTE06, -900], [900, -900], [900, 900], [KANTE06, 900]], B.horizont(hor));
    if (wasser.length > 2) fenster(c, wasser, see);
    const bord = B.flaeche([[KANTE06 - 0.14, -900], [KANTE06, -900], [KANTE06, 900], [KANTE06 - 0.14, 900]], B.horizont(hor));
    if (bord.length > 2) form(c, bord, '#e6d2c0');
    fenster(c, [[-400, -400], [4000, -400], [4000, 3000], [-400, 3000]], (q) => { q.save(); q.translate(1900 - pan, 266 - sinkt); halo(q, 1500, 268, 420, '#fff6d4', 0.85 * lin(0.3, 0.7, e)); q.restore(); });
    if (e > 0.5) { c.save(); c.translate(1900 - pan, 0); c.globalAlpha *= lin(0.5, 0.8, e); seegang06(c, t); c.restore(); }
    verkehr(c, t, s, wo5);
    // the stripes, then the boards
    for (let k = -4; k <= 5; k += 1) {
      const eckig = [[k - 0.292, LANG06], [k + 0.292, LANG06], [k + 0.292, 0], [k - 0.292, 0]];
      let q = B.flaeche(eckig);
      if (q.length < 3) continue;
      if (k < 5 && q.length === 4) { const alt = eckig.map(([X, Z]) => BLICK05.p(X, Z)); q = q.map(([x, y], i) => [x + (ZEBRA[k + 4][i][0] - alt[i][0]) * (1 - e), y + (ZEBRA[k + 4][i][1] - alt[i][1]) * (1 - e)]); }
      const ys = q.map((v) => v[1]); const [oben, unten] = [Math.min(...ys), Math.max(...ys)];
      form(c, q, '#f4ead4', sh(q[1][0], oben - 4, q.at(-1)[0], unten - 12, '#ffffff', 0.5), sh(0, unten + 18, 0, oben + 76, '#b9a0a8', 0.5));
    }
    const bus = [[380, 700], [1500, 700], [1360, 800], [300, 800]].map(([x, y]) => boden05(x, y));
    const schatten = B.flaeche(bus);
    if (schatten.length > 2) { const ys = schatten.map((v) => v[1]); form(c, schatten, null, sh(0, Math.min(...ys) - 10, 0, Math.max(...ys) + 6, '#1a1a48', 0.5)); }
    const planke = (ecken, dick, opt, dy = 0) => {
      const q = B.flaeche(ecken).map(([x, y]) => [x, y + dy]);
      if (q.length !== 4) { if (q.length > 2) form(c, q, '#d9a35e'); return; }
      for (const f of [1, 0.5]) form(c, q.map(([x, y]) => [x, y + dick * f]), '#8a5636', sh(0, q[2][1] + dick, 0, q[2][1] - 20, '#7a4a2c', 0.6));
      brett(c, q, { thick: dick * lin(0.8, 1, e), ...opt });
    };
    const [weissholz] = [['#e8c896', '#fff4d4', '#8a5c3e']];
    const nah = X06 + (F06 * H06) / (STEG_Y[4] - 330);
    for (const X of [6.5, 7.1, 7.7]) for (const Z of [LANG06 - 0.1, 0.1]) { // the posts it stands on
      const d = B.tief(X, Z);
      if (d < 0.5) continue;
      const [[x, y], k] = [B.p(X, Z), F06 / d];
      form(c, limb([[x, y + 0.06 * k], [x, y + 0.24 * k]], [0.045 * k, 0.045 * k]), '#5a3a44', sh(x + 0.05 * k, 0, x - 0.03 * k, 0, '#ffcf98', 0.6));
      form(c, (q) => q.ellipse(x, y + 0.24 * k, 0.1 * k, 0.018 * k, 0, 0, 7), rgba('#eafff4', 0.5));
    }
    planke([[nah - 0.02, LANG06], [nah - 0.02, 0], [KANTE06 - 0.1, 0], [KANTE06 - 0.1, LANG06]], 14, { seed: 19, tone: weissholz, naegel: false });
    [3, 2, 1, 0].forEach((i) => planke([[STEGBRETTER[i][0]], [STEGBRETTER[i][1]], [STEGBRETTER[i][2]], [STEGBRETTER[i][3]]].map(([[x, y]]) => boden06(x, y)), (16 + i * 5) * mix(0.5, 1, e), { seed: 20 + i }, steg06(i, t, s) * e));
    if (e > 0.1) werSteht(c, t, s, 1, wo6);
    wacheUndRenner(c, t, s, wo5);
  });
} };
const wacheUndRenner = (c, t, s, wo) => { const p = wo(1000, 806); if (p) wache05(c, t, s, p); rennen05(c, t, s, wo, 1); }; // the first runner is out of the picture by now

// ── 4.07 · one board. Seen from above. Light: from the upper left ──
const VON_OBEN = { alt: [[250, 236], [1670, 236], [1670, 386], [250, 386]], neu: [[340, 445], [1580, 445], [1580, 595], [340, 595]] };
const wasserOben = grund('s4 wasser oben', (x, y) => { const w = Math.sin(x / 210 + 1.8 * Math.sin(y / 170)) + Math.sin(y / 150 + 2 * Math.sin(x / 260)); return 0.34 + 0.34 * Math.exp(-((Math.hypot(x - 420, y - 200) / 760) ** 2)) + 0.1 * clamp(w) ** 2; }, [[0, '#0f2f56'], [0.35, '#1f6684'], [0.7, '#6ab4b8'], [1, '#d9f2dc']], { seed: 95 });
export function einBrett(ctx, t, s, { altes = true, statt = null } = {}) {
  const [a, da] = [s.r('4.07'), wann(s, 'modest')];
  wasserOben(ctx);
  lichtnetz(ctx, t, { a: 0.4, n: 22, seed: 14, size: 110 });
  // rings run over the water when the board lands. The water lies under joists, board and hand
  for (let i = 0; i < 3; i += 1) { const u = lin(da + i * 0.1, da + 0.9 + i * 0.1, t); if (u > 0 && u < 1) for (const bx of [490, 1430]) form(ctx, (c) => { c.ellipse(bx, 620, 70 + 200 * u, 30 + 90 * u, 0, 0, 6.2832); c.moveTo(bx + 64 + 198 * u, 620); c.ellipse(bx, 620, 64 + 198 * u, 26 + 88 * u, 0, 0, 6.2832, true); }, rgba('#eafff4', 0.5 * (1 - u))); }
  einmal(ctx, 'balken', 380, -60, 1160, 1240, (c) => { // two joists under it
    for (const x of [450, 1390]) { form(c, poly(x + 26, -60, 80, 1240), rgba('#081a3c', 0.45)); c.drawImage(holz('s4 balken', 80, 1240, { tone: 'nacht', knots: [[0.5, 0.7, 0.8]] }), x, -60); form(c, poly(x, -60, 80, 1240), null, sh(x - 4, 0, x + 40, 0, '#ffe0b0', 0.5)); }
  });
  if (statt) statt(ctx);
  if (altes) { form(ctx, VON_OBEN.alt.map(([x, y]) => [x + 16, y + 22]), rgba('#081a3c', 0.4)); brett(ctx, VON_OBEN.alt, { seed: 20, thick: 12 }); type(ctx, '50 YEARS', 960, 352, { size: 116, align: 'center', color: '#4a2434', a: 0.92, sp: 4 }); }
  // the new one comes down, lands, and later turns towards us as a picture
  const come = lin(a - 0.35, da + 0.05, t);
  const down = 1 - (1 - come) ** 3;
  const land = t > da ? Math.exp(-(t - da) * 7) * Math.cos((t - da) * 24) * 5 : 0;
  const hoch = (1 - down) ** 1.2;
  const flip = q4(lin(s.r('4.08') - 0.95, s.r('4.08') - 0.38, t));
  const [w, h] = [1240 * (1 + hoch * 0.16), mix(150, 697.5, flip) * (1 + hoch * 0.16)];
  const [x, y] = [960 + 620 * hoch, 520 + 330 * hoch + land];
  const rot = -0.24 * hoch;
  const q = [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]].map(([px, py]) => [x + px * Math.cos(rot) - py * Math.sin(rot), y + px * Math.sin(rot) + py * Math.cos(rot)]);
  const shade = 20 + 130 * hoch + 60 * flip;
  form(ctx, q.map(([px, py]) => [px + shade * 0.8, py + shade]), rgba('#081a3c', 0.42 - 0.2 * hoch));
  brett(ctx, q, { seed: 4, thick: 12 * (1 - flip), tone: ['#f0c684', '#fffbe0', '#9a6238'], naegel: false });
  const off = q4(lin(da + 0.12, da + 0.8, t));
  if (off < 1) handBild(ctx, 's4 legt 2', x + 474 + 40 * off, y + 52 + 1150 * off, 540, { pose: POSE.pat, yaw: 172, roll: -14, look: WHO.engineer.look, l: 0.9, r: 0.3, top: 0.7, arm: [1.0, 3.4] });
}
/** Way 4.06 → 4.07: all boards fall away, the camera tips down, the last one stays */
export const einesBleibt = { k: 'fn', lead: 0.6, dur: 1.25, fn(ctx, u, before, after, t, s) {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const e = q4(lin(0.12, 1, u));
  const z = zoom06(t, s);
  const from = STEGBRETTER[0].map(([x, y]) => [860 + (x - 860) * z, 330 + (y - 330) * z]);
  const now = from.map((p, k) => [0, 1].map((m) => mix(p[m], VON_OBEN.alt[k][m], q4(u))));
  const eins = (c) => {
    form(c, now.map(([x, y]) => [x + 16 * e, y + 22 * e]), rgba('#081a3c', 0.4 * e));
    brett(c, now, { seed: 20, thick: mix(16, 12, e) });
    type(c, '50 YEARS', mix(860 + (790 - 860) * z, 960, q4(u)), mix(330 + 370 * z, 352, q4(u)), { size: 116 * mix(z, 1, q4(u)), align: 'center', color: '#4a2434', a: 0.92, sp: 4 });
  };
  if (e < 1) { ctx.save(); ctx.translate(0, -1080 * e); stegEnde(ctx, t, s, { letztes: false, wer: false, fall: lin(0.03, 0.73, u) }); ctx.restore(); }
  eins(ctx);
  if (e < 1) { ctx.save(); ctx.translate(0, -1080 * e); bild(ctx, (c) => werSteht(c, t, s, 1 - lin(0, 0.3, u)), { s: z, px: 860, py: 330 }); ctx.restore(); }
  if (e > 0) S2.clipTo(ctx, poly(-10, 1080 * (1 - e), W + 20, H + 10), (c) => { c.save(); c.translate(0, 1080 * (1 - e)); einBrett(c, t, s, { altes: false, statt: (q) => { q.save(); q.translate(0, -1080 * (1 - e)); eins(q); q.restore(); } }); c.restore(); });
} };

// ── 4.09 · the boardwalk that is built while one walks. Light: the morning, low on the right ──
const DECK9 = 800;
const SCHRITT9 = 150; // px a second
const LANG9 = 240; // one board
/** An otter that looks at us out of the water: a broad flat head, small ears low at the sides, long whiskers. Middle of the head at 0, 0, width 250. Light from the right */
function otterVorn(c) {
  const [base, lit, dark] = OTTER;
  form(c, (q) => blob(q, [[-112, 210], [-98, 70], [0, 24], [98, 70], [112, 210]]), base, sh(124, 0, 0, 0, lit, 0.8), sh(-124, 0, -10, 0, dark, 0.55));
  form(c, (q) => blob(q, [[-56, 210], [-58, 104], [0, 66], [58, 104], [56, 210]]), '#e8cfa8', sh(70, 60, -30, 150, '#fff3da', 0.7), sh(0, 60, 0, 120, '#8a6246', 0.6));
  for (const side of [-1, 1]) { form(c, circlePts(side * 112, -30, 20, 22), base, orb(side * 112 + 8, -38, 20, lit, side > 0 ? 0.9 : 0.3)); form(c, circlePts(side * 110, -27, 11, 16), dark); }
  form(c, (q) => blob(q, [[-128, 14], [-106, -50], [-42, -82], [42, -82], [106, -50], [128, 14], [86, 70], [0, 88], [-86, 70]]), base, sh(146, -40, 10, 10, lit, 0.85), sh(-146, -10, -40, 10, dark, 0.5), sh(0, 110, 0, 40, dark, 0.45));
  form(c, (q) => blob(q, [[-94, 36], [-60, 2], [0, -12], [60, 2], [94, 36], [54, 74], [0, 84], [-54, 74]]), '#e8cfa8', sh(100, 0, 0, 40, '#fff3da', 0.75), sh(-90, 90, -30, 30, '#a07a58', 0.55));
  form(c, (q) => blob(q, [[-32, -4], [0, -15], [32, -4], [17, 20], [0, 27], [-17, 20]]), '#1c1220', orb(9, -7, 14, '#ffffff', 0.7));
  form(c, limb([[0, 24], [0, 42]], [3, 3]), dark);
  for (const side of [-1, 1]) {
    form(c, limb([[0, 42], [side * 17, 53], [side * 35, 45]], [3, 3.6, 1.4]), dark);
    form(c, circlePts(side * 64, -30, 13, 20), '#140c1a'); form(c, circlePts(side * 64 + 4, -35, 4.6, 12), '#fff6e0');
    for (const k of [0, 1, 2, 3]) form(c, limb([[side * 48, 26 + k * 10], [side * 104, 14 + k * 17], [side * 152, 20 + k * 27]], [2.2, 1.9, 0.7]), rgba('#fff0d0', 0.85));
  }
}
export const TAFEL9 = [1118, 560, 426]; // where the clip closes
const morgenBild = () => art('s4 morgen', W + 200, H + 200, (c) => {
  c.translate(100, 100);
  c.drawImage(plate(W + 200, 720, (x, y) => 0.1 + 0.6 * (y / 620) ** 1.3 + 0.5 * Math.exp(-((Math.hypot(x - 1560, (y - 610) * 1.3) / 640) ** 2)), [[0, '#2c4a8c'], [0.3, '#7f8fc4'], [0.55, '#f0b9b4'], [0.78, '#ffe0ae'], [1, '#fffbe4']], { seed: 100 }), -100, -100);
  const r = prng(101);
  for (const [base, y0, amp, lit] of [['#a99cc8', 470, 60, '#ffe9d0'], ['#7f8fb4', 512, 40, '#ffe3bc']]) form(c, (q) => { q.moveTo(-100, 620); blob(q, Array.from({ length: 12 }, (_, i) => [-100 + i * 193, y0 + (r() - 0.5) * amp * 2]), { close: false, move: false }); q.lineTo(2020, 620); q.closePath(); }, base, sh(1700, 420, 700, 600, lit, 0.7));
  c.drawImage(plate(W + 200, 660, (x, y) => 0.95 - 0.8 * (y / 520) ** 0.62 + 0.42 * Math.exp(-(((x - 1660) / 170) ** 2)) * Math.exp(-y / 420) + 0.03 * Math.sin(y / 7 + 2 * Math.sin(x / 80)), [[0, '#173a5e'], [0.35, '#3f7f94'], [0.7, '#c4c4c0'], [1, '#fff3d6']], { seed: 102 }), -100, 548);
});
const schilfStueck = (seed) => art(`s4 schilf ${seed}`, 700, 260, (c) => {
  const r = prng(seed);
  for (let i = 0; i < 46; i += 1) { const [x, h, b] = [60 + r() * 580, 90 + r() * 140, (r() - 0.5) * 70]; form(c, limb([[x, 262], [x + b * 0.3, 262 - h * 0.6], [x + b, 262 - h]], [5, 4, 1]), ['#3f7a62', '#2f6256', '#5f8f5c'][i % 3], sh(x + 30, 0, x - 16, 0, '#ffe9b0', 0.6)); if (i % 6 === 0) form(c, limb([[x + b, 262 - h - 6], [x + b * 1.1, 262 - h - 42]], [7, 7]), '#6a4030', sh(x + b + 12, 0, x + b - 8, 0, '#ffd9a0', 0.7)); }
});
/** Second at which board k lands */
const landet = (s, k) => s.r('4.09') + 1.12 + k * (LANG9 / SCHRITT9);
export function holzweg(ctx, t, s) {
  const a = s.r('4.09');
  const T0 = landet(s, 0);
  const way = SCHRITT9 * (t - T0); // how far everybody has walked since the first board
  const end0 = 1128; // where the deck ends on the screen when the first board lands (left edge of that board)
  const z = 1.035 - 0.035 * s2(lin(a, a + 5, t));
  bild(ctx, (c) => {
    c.drawImage(morgenBild(), -100, -100);
    // a calm light that is no sun: a ring, very far away
    const near = 1 + 0.1 * s2(lin(a, a + 7, t));
    halo(c, 1560, 548, 420, '#fff6da', 0.85);
    fenster(c, poly(-80, -80, W + 160, 632), (q) => { halo(q, 1560, 540, 250, '#bfeef6', 0.55); lichtkreis(q, 1560, 540, 118 * near, { a: 0.85 + 0.08 * Math.sin(t * 1.2) }); });
    glitzern(c, t, { n: 90, seed: 21, y0: 566, y1: 1040, hx: 1560, wide: 330, colour: '#fff6da' });
    for (let i = 0; i < 6; i += 1) { const x = ((i * 470 - way * 0.35) % 2820 + 2820) % 2820 - 700; c.drawImage(schilfStueck(110 + (i % 3)), x, 452 + (i % 2) * 30, 420, 156); }
    const deckEnd = (k) => end0 + k * LANG9 - way; // left edge of board k on the screen
    // the last board that lies: count
    const lies = Math.floor((t - T0) / (LANG9 / SCHRITT9)); // boards 0 … lies are down
    // legs of the walk in the water
    for (let k = -10; k <= lies + 1; k += 1) { const x = deckEnd(k) + 14; if (x < -80 || x > 2000) continue; const auf = k > lies && k > 0 ? s2(lin(landet(s, lies) - 0.02, landet(s, lies) + 0.45, t)) : 1; if (auf <= 0) continue; form(c, limb([[x - 5 * (1 - auf), DECK9 + 20 + 150 * (1 - auf)], [x - 5, DECK9 + 170]], [14, 14]), '#5a3a44', sh(x + 18, 0, x - 12, 0, '#ffd9a4', 0.65)); form(c, (q) => q.ellipse(x - 4, DECK9 + 166, 44, 7, 0, 0, 7), rgba('#fff6e0', 0.5 * auf)); }
    // the otter in the water that hands the boards up
    const next = lies + 1;
    const tk = landet(s, next);
    const incl = wann(s, 'otters included');
    const oben = s2(lin(tk - 1.25, tk - 0.8, t)) * (1 - s2(lin(tk - 0.36, tk - 0.02, t)));
    const guckt = s2(lin(incl - 0.1, incl + 0.2, t));
    const [ox, oy] = [deckEnd(next) + 92 - LANG9 * (next > 0 ? 1 - s2(lin(landet(s, lies), landet(s, lies) + 0.65, t)) : 0), DECK9 + 142 + 120 * (1 - Math.max(oben, guckt)) - 40 * guckt + 4 * Math.sin(t * 3)];
    if (Math.max(oben, guckt) > 0.02 && t > a + 1.4) fenster(c, poly(-80, -80, W + 160, DECK9 + 80 + 164), (q) => scaled(q, ox, oy, 0.6, (k) => {
      form(k, limb([[-70, 110], [-64, 20], [-50, -70 - 60 * oben]], [36, 30, 24]), OTTER[0], sh(-110, 0, -40, 0, OTTER[1], 0.4));
      if (guckt > 0.35) otterVorn(k);
      else { form(k, (m) => blob(m, [[-120, 130], [-100, 40], [0, 10], [100, 40], [120, 130]]), OTTER[0], sh(130, 0, 0, 0, OTTER[1], 0.8)); otterKopf(k, { front: 0, l: 0.4, r: 1, wet: 1 }); }
    }));
    if (Math.max(oben, guckt) > 0.02 && t > a + 1.4) for (const [w, al] of [[78, 0.62], [112, 0.3]]) form(c, (q) => q.ellipse(ox, DECK9 + 165, w + 5 * Math.sin(t * 3), w * 0.1, 0, 0, 7), rgba('#fff6e0', al * lin(0.3, 0.8, Math.max(oben, guckt))));
    // boards that lie: near edge and what one sees of their top
    for (let k = -10; k <= lies; k += 1) {
      const x = deckEnd(k);
      if (x < -300 || x > 2000) continue;
      const bump = t < landet(s, k) + 0.5 && k >= 0 ? 6 * Math.exp(-(t - landet(s, k)) * 9) * Math.cos((t - landet(s, k)) * 30) : 0;
      brett(c, [[x + 10, DECK9 - 16 + bump], [x + LANG9 + 8, DECK9 - 16 + bump], [x + LANG9 - 3, DECK9 + 12 + bump], [x - 2, DECK9 + 12 + bump]], { seed: 40 + ((k % 7) + 7) % 7, thick: 20 });
    }
    // the board that is on its way: up out of the water, upright, over, down
    if (next === 0) { // the first one was the picture
      const u = lin(T0 - 0.5, T0, t) ** 2.2;
      const [tx, ty, tw] = TAFEL9;
      const x = mix(tx, deckEnd(0), s2(lin(T0 - 0.55, T0, t)));
      const [wide, high] = [mix(tw, LANG9, s2(u)), mix((tw * 9) / 16, 28, u)];
      const lean = 60 * Math.sin(Math.PI * u);
      brett(c, [[x + 10 + lean, DECK9 + 12 - high], [x + wide + 10 + lean, DECK9 + 12 - high], [x + wide, DECK9 + 12], [x, DECK9 + 12]], { seed: 40, thick: 20 * u + 6, naegel: u > 0.9 });
      if (u > 0.96) for (let i = 0; i < 6; i += 1) void i;
    } else {
      const rise = s2(lin(tk - 1.05, tk - 0.5, t));
      const angle = -(Math.PI / 2) * (1 - lin(tk - 0.46, tk, t) ** 2.2);
      const [hx, hy] = [deckEnd(next) + 4, DECK9 + 6 + (1 - rise) * 300];
      if (rise > 0.01) fenster(c, poly(-80, -80, W + 160, DECK9 + 80 + 166), (q) => { q.save(); q.translate(hx, hy); q.rotate(angle); brett(q, [[4, -9], [LANG9 + 4, -9], [LANG9, 13], [0, 13]], { seed: 40 + (next % 7), thick: 9 }); q.restore(); });
    }
    // dust where a board has landed
    for (const k of [lies]) { const u = lin(landet(s, k), landet(s, k) + 0.5, t); if (k >= 0 && u < 1) for (let i = 0; i < 7; i += 1) form(c, circlePts(deckEnd(k) + 30 + i * 32 + 14 * u * (i - 3), DECK9 + 26 + 16 * u, 5 + 12 * u, 14), rgba('#fff0cf', 0.55 * lin(0, 0.2, u) * (1 - u))); }
    // who walks here
    const leute = [[850, 456, { look: dress(COAT.schiefer, 'deep'), hair: 'short' }, 1], [686, 420, WHO.rival, 0], [520, 448, { look: dress(COAT.pflaume, 'tan', { hair: '#e4e2ee' }), hair: 'bun' }, 2]];
    leute.reverse().forEach(([x, h, who, traegt], i) => {
      const [ph, y] = [(way + x * 1.31) / (0.6 * h), DECK9 + 2];
      form(c, (q) => q.ellipse(x - 30, y + 2, 90, 7, 0, 0, 7), rgba('#3a1f34', 0.35));
      personS(c, x, y, h, { ...who, t: t + i, ph, amp: 0.8, l: 0.25, r: 1, turn: i === 1 ? 0.62 + 0.3 * Math.sin(t * 0.9) : 1, arms: 'down' });
      if (traegt) { const by = y - h * (traegt > 1 ? 0.56 : 0.5) + 5 * Math.sin(ph * 12.57); const k = traegt > 1 ? 34 : -20; const lang = traegt > 1 ? 118 : 136; brett(c, [[x - lang, by - 15 - k], [x + lang, by - 15 + k], [x + lang + 2, by + 13 + k], [x - lang + 2, by + 13 - k]], { seed: 60 + i, thick: 9 }); form(c, (q) => q.ellipse(x + 16, by + 12, 15, 12, 0, 0, 7), who.look.skin?.[0] ?? '#8a5a40', orb(x + 22, by + 6, 12, '#ffd9a0', 0.6)); }
    });
    form(c, (q) => q.ellipse(1010, DECK9 + 4, 96, 7, 0, 0, 7), rgba('#3a1f34', 0.35));
    personS(c, 1040, DECK9 + 2, 456, { ...WHO.you, t, ph: way / (0.6 * 456), amp: 0.8 * s2(lin(T0 - 0.2, T0 + 0.3, t)) + 0.0, l: 0.25, r: 1, wind: 0.3, nod: 0.1 });
    // and the otters: two under one board, one on top. They have to hurry
    const ot = 1 - s2(lin(incl - 1.5, incl - 0.05, t));
    if (ot < 1) {
      const x = 262 - 760 * ot; const run = way + 760 * (1 - ot);
      const jog = 7 * Math.abs(Math.sin(run / 34));
      for (const [dx, k] of [[-150, 0], [120, 0.4]]) otterLauf(c, x + dx, DECK9 + 44, 270, { ph: run / (0.42 * 270) + k, t, l: 0.25, r: 1 });
      brett(c, [[x - 240, DECK9 - 52 - jog], [x + 226, DECK9 - 60 - jog], [x + 230, DECK9 - 42 - jog], [x - 236, DECK9 - 34 - jog]], { seed: 66, thick: 9 });
      otterLauf(c, x - 40, DECK9 - 50 - jog, 190, { amp: 0.1, ph: 0.2, t, l: 0.25, r: 1, nod: -0.1 + 0.1 * Math.sin(t * 5) });
    }
    for (let i = 0; i < 5; i += 1) { const x = ((i * 640 - way * 1.5) % 3200 + 3200) % 3200 - 800; c.save(); c.globalAlpha *= 0.96; c.drawImage(schilfStueck(120 + (i % 3)), x, 930, 760, 250); c.restore(); }
  }, { s: z, px: 1300, py: 700 });
}

// ── 4.10 · SUBSCRIBE. Light: from the door, behind ──
export const MATTE10 = { x: 960, y: 712, w: 1600, h: 344, taper: 0.9 };
const TUER10 = { l: 430, r: 1490, foot: 486 };
const schwelleBild = () => art('s4 schwelle', W + 200, H + 200, (c) => {
  c.translate(100, 100);
  c.drawImage(plate(W + 200, 620, (x, y) => 0.3 + 0.3 * Math.exp(-((Math.hypot(x - 1060, y - 560) / 760) ** 2)) + 0.03 * Math.sin(y / 3), [[0, '#241a40'], [0.4, '#6a4a68'], [0.75, '#c08a70'], [1, '#ffd9a4']], { seed: 130 }), -100, -100);
  for (let row = 0; row < 8; row += 1) for (let i = 0; i < 12; i += 1) form(c, (q) => q.roundRect(-90 + i * 190 + (row % 2) * 95, -90 + row * 78, 180, 68, 8), rgba('#2a1a3c', 0.18), sh(0, -90 + row * 78, 0, -40 + row * 78, '#ffcf9c', 0.18));
  form(c, poly(TUER10.l - 74, -100, TUER10.r - TUER10.l + 148, TUER10.foot + 104), '#e2c69a', sh(TUER10.r + 80, 0, TUER10.l, 0, '#fff0cc', 0.6), sh(TUER10.l - 80, 0, TUER10.l + 60, 0, '#6a4458', 0.6));
  form(c, poly(-100, TUER10.foot, W + 200, 26), '#9a7a80', sh(0, TUER10.foot - 4, 0, TUER10.foot + 26, '#ffe6bc', 0.6));
  c.drawImage(plate(W + 200, 680, (x, y) => 0.24 + 0.5 * Math.exp(-((Math.hypot((x - 1060) * 0.7, y + 30) / 620) ** 2)), [[0, '#1c1a40'], [0.35, '#4a3f66'], [0.7, '#a07f80'], [1, '#f6cfa0']], { seed: 131, grain: 0.3 }), -100, TUER10.foot + 26);
  for (let i = -4; i < 6; i += 1) form(c, limb([[960 + i * 330, 512], [960 + i * 560, 1190]], [2, 4]), rgba('#1a1438', 0.4));
  form(c, limb([[-100, 640], [2020, 640]], [2, 2]), rgba('#1a1438', 0.35));
});
/** The outline of the open gap of the door, px */
export const spaltTuer = (t, s) => { const u = q4(lin(wann(s, 'part of the way') - 0.1, wann(s, 'part of the way') + 0.95, t)); const g = 26 + 760 * u; return [[TUER10.r - g, -60], [TUER10.r, -60], [TUER10.r, TUER10.foot], [TUER10.r - g, TUER10.foot]]; };
/** A lower leg from behind, giant: x, y = heel on the ground, hoch = px above it, schuhe: with a shoe */
function bein(ctx, x, y, { hoch = 0, shoe = true, side = 1, lean = 0 } = {}) {
  ctx.save();
  ctx.translate(x, y - hoch);
  ctx.rotate(lean);
  form(ctx, limb([[side * 40, -900], [side * 16, -420], [0, -150]], [128, 104, 74]), '#232c5c', sh(150, -300, 10, -300, '#ffc98c', 0.75), sh(-150, -200, -20, -200, '#0c1030', 0.6));
  form(ctx, (q) => blob(q, [[-84, -196, 1], [0, -184], [84, -196, 1], [86, -150], [0, -138], [-86, -150]]), '#2f3a70', sh(90, 0, 0, 0, '#ffc98c', 0.8));
  if (shoe) {
    form(ctx, (q) => blob(q, [[-66, -150], [-78, -80], [-86, -18, 1], [86, -18, 1], [78, -80], [66, -150], [0, -168]]), SCHUH.you[0], sh(96, -80, 10, -70, SCHUH.you[1], 0.85), sh(-96, -40, -20, -60, SCHUH.you[2], 0.7));
    form(ctx, limb([[0, -160], [0, -34]], [15, 15]), mixHex(SCHUH.you[0], SCHUH.you[2], 0.4), sh(16, 0, -6, 0, SCHUH.you[1], 0.5));
    form(ctx, (q) => q.roundRect(-94, -26, 188, 30, 9), SCHUH.you[2], sh(100, 0, 20, 0, '#c98a5a', 0.6));
    senkel(ctx, [[70, -40], [104, -20], [126, 6], [168, 8]], 9);
  } else {
    form(ctx, (q) => blob(q, [[-58, -170], [-60, -90], [-74, -30], [-50, 2], [50, 2], [74, -30], [60, -90], [58, -170]]), '#efe3c8', sh(86, -80, 6, -70, '#fffaf0', 0.9), sh(-80, -40, -16, -60, '#8a7296', 0.75));
    form(ctx, (q) => blob(q, [[-52, -26], [0, -52], [52, -26], [40, 2], [-40, 2]]), '#d8a24a', sh(60, 0, -10, 0, '#fff0b0', 0.6));
    for (let i = 0; i < 3; i += 1) form(ctx, limb([[-56, -158 + i * 14], [0, -152 + i * 14], [56, -158 + i * 14]], [2, 2, 2]), rgba('#8a7296', 0.5));
  }
  ctx.restore();
}
const zoom10 = (t, s) => 1 + 0.03 * s2(lin(s.r('4.10'), s.r('4.10') + 3.6, t));
/** Wall, floor and the door that opens */
const tuer10 = (c, t, s) => {
  c.drawImage(schwelleBild(), -100, -100);
  const gap = spaltTuer(t, s);
  const g = gap[1][0] - gap[0][0];
  // light from the other side, then the leaf in front of it
  form(c, gap, '#ffd58a', sh(TUER10.r, 200, TUER10.r - g, 300, '#fff6d8', 0.8));
  fenster(c, gap, (q) => { halo(q, 1360, 200, 460, '#fffbe6', 0.9); form(q, poly(900, 380, 700, 130), '#e0a060', sh(0, 370, 0, 490, '#fff0c4', 0.6)); });
  const leaf = [[TUER10.l, -60], [TUER10.r - g, -60 + g * 0.0], [TUER10.r - g, TUER10.foot - g * 0.07], [TUER10.l, TUER10.foot]];
  form(c, leaf, '#24584c', sh(TUER10.r - g + 10, 0, TUER10.l + 200, 0, '#b9d49a', 0.55), sh(TUER10.l - 20, 0, TUER10.l + 420, 0, '#0a2230', 0.7));
  const lw = TUER10.r - g - TUER10.l;
  for (const [p, q] of [[0.1, 0.45], [0.55, 0.9]]) form(c, [[TUER10.l + lw * p, 40], [TUER10.l + lw * q, 40], [TUER10.l + lw * q, 380 - g * 0.05], [TUER10.l + lw * p, 390 - g * 0.03]], '#1c463f', sh(TUER10.l + lw * q, 380, TUER10.l + lw * p, 40, '#9fc08a', 0.4), sh(0, 40, 0, 90, '#081c26', 0.6));
  form(c, circlePts(TUER10.r - g - 44, 216, 21, 30), P.g3, orb(TUER10.r - g - 36, 206, 22, P.g0, 0.95));
};
/** The mat, and you on it */
const matte10 = (c, t, s) => {
  const g = spaltTuer(t, s)[1][0] - spaltTuer(t, s)[0][0];
  // the light falls over the mat
  const shine = lin(26, 700, g);
  const [m, first, second] = [MATTE10, wann(s, 'walk part') + 0.06, wann(s, 'with us') + 0.02];
  const feder = (from) => (t > from ? 15 * Math.exp(-(t - from) * 5) * Math.cos((t - from) * 17) * s2(lin(from - 0.03, from + 0.09, t)) : 0);
  const down = feder(first) + feder(second) + 7 * lin(first, first + 0.2, t);
  matte(c, m.x, m.y, m.w, m.h, { taper: m.taper, press: down });
  form(c, [[TUER10.r - g, 520], [TUER10.r, 520], [TUER10.r + 260, 930], [TUER10.r - g * 1.35 - 60, 930]], null, sh(1200, 500, 1080, 980, '#ffdf9c', 0.55 * shine + 0.12));
  for (const [dx, dy, color] of [[4, 7, '#2a1428'], [0, 0, '#fff4da']]) type(c, 'SUBSCRIBE', m.x + dx, 838 + dy + down, { size: 236, align: 'center', color, sp: 6 });
  // one foot in a sock, one in a shoe
  const step = (from) => { const u = lin(from - 0.62, from, t); return u >= 1 ? 0 : 640 * (1 - u ** 1.7); };
  for (const [x, from, shoe, side] of [[760, first, false, -1], [1150, second, true, 1]]) {
    const hoch = step(from);
    if (hoch >= 640) continue;
    form(c, (q) => q.ellipse(x - 20, 640 + down, 130 - hoch * 0.05, 22, 0, 0, 7), rgba('#1a0f24', 0.5 * (1 - hoch / 700)));
    bein(c, x, 640 + down, { hoch, shoe, side, lean: side * -0.05 * (hoch / 640) });
  }
  const coat = 620 * (1 - s2(lin(first - 0.5, first + 0.4, t)));
  if (coat < 620) form(c, (q) => blob(q, [[560, -260, 1], [600, 24 - coat * 0.9], [780, 52 - coat * 0.9], [960, 40 - coat * 0.9], [1150, 56 - coat * 0.9], [1330, 20 - coat * 0.9], [1370, -260, 1]]), '#e9a92e', sh(1380, 0, 1000, 0, '#fff0a0', 0.8), sh(560, 0, 800, 0, '#8a5a1c', 0.6));
};
export function abo(ctx, t, s) {
  bild(ctx, (c) => { tuer10(c, t, s); matte10(c, t, s); }, { s: zoom10(t, s), px: 960, py: 780 });
}
/** Way 4.10 → 4.11: the camera goes on over the mat, between your legs, through the open door into the workshop. Three depths: your legs, the door, the room */
export const durchDieTuer = { k: 'fn', lead: 0.5, dur: 1.1, fn(ctx, u, before, after, t, s) {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const weit = mix(s2(u), q4(u), 0.35); // 1 = we have reached your legs
  const [PX, PY] = [962, 300];
  const lage = (k, draw) => scaled(ctx, PX * (1 - k), PY * (1 - k), k, draw);
  const z = zoom10(t, s);
  const [beine, tuer, raum] = [1 / (1 - 0.985 * weit), 1.3 / (1.3 - weit), 2 / (3 - weit)];
  lage(tuer, (c) => bild(c, (q) => tuer10(q, t, s), { s: z, px: 960, py: 780 }));
  const loch = spaltTuer(t, s).map(([x, y]) => [960 + (x - 960) * z, 780 + (y - 780) * z]).map(([x, y]) => [PX + (x - PX) * tuer, PY + (y - PY) * tuer]);
  const licht = s2(lin(0.03, 0.5, u)); // first the light dazzles
  if (licht > 0) fenster(ctx, loch, (q) => { q.globalAlpha *= licht; form(q, ALL, '#33244f'); scaled(q, PX * (1 - raum), PY * (1 - raum), raum, (c) => werkstatt(c, t, s)); });
  if (beine < 12) lage(beine, (c) => bild(c, (q) => matte10(q, t, s), { s: z, px: 960, py: 780 }));
} };
const matteUmriss = () => { const { x, y, w, h, taper } = MATTE10; return [[x - (w / 2) * taper, y - h / 2], [x + (w / 2) * taper, y - h / 2], [x + w / 2, y + h / 2], [x - w / 2, y + h / 2]]; };
/** A shape becomes four corners (upper left, upper right, lower right, lower left), and these four corners open to the whole picture. from: outline or (t, s) → outline · to: () → four corners · skin(ctx, points, e, t) paints the shape on its way */
export function oeffnet({ from, to, colour = ['#c98b4a', '#c98b4a'], light = '#ffe0a2', lead = 0.5, dur = 1.1, push = 1.1, skin = null, turn = 0.5 }) {
  return { k: 'fn', lead, dur, fn(ctx, u, before, after, t, s) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const A = typeof from === 'function' ? from(t, s) : from;
    const B = to();
    const same = A.length === B.length;
    const [a, b] = same ? [A, B] : [even(A.map(([x, y]) => [x, y, 1]), 120), even(B.map(([x, y]) => [x, y, 1]), 120)];
    const e = q4(lin(0, turn + 0.04, u));
    const now = morph(a, b, e);
    const z = mix(1, push, s2(u));
    const [mx, my] = [0, 1].map((k) => (Math.min(...A.map((p) => p[k])) + Math.max(...A.map((p) => p[k]))) / 2);
    ctx.save(); ctx.translate(mx, my); ctx.scale(z, z); ctx.translate(-mx, -my); before(ctx); ctx.restore();
    const v = s2(lin(turn, 1, u));
    if (v > 0) S2.clipTo(ctx, B.map(([x, y], k) => [mix(x, k === 1 || k === 2 ? W + 80 : -80, v), mix(y, k > 1 ? H + 80 : -80, v)]), after);
    const shown = lin(0, 0.1, u) * (1 - s2(lin(turn + 0.02, 0.84, u)));
    if (shown > 0) {
      ctx.save(); ctx.globalAlpha *= shown;
      const ys = now.map((p) => p[1]); const [y0, y1] = [Math.min(...ys), Math.max(...ys)];
      if (skin) skin(ctx, now, e, t); else form(ctx, now, farbe(colour[0], colour[1], e), sh(0, y0 - 4, 0, mix(y0, y1, 0.6), light, 0.6));
      ctx.restore();
    }
  } };
}
/** Way 4.09 → 4.10: the front board turns over and is the mat */
export const brettZuMatte = oeffnet({
  from: (t, s) => { const x = 1128 + 4 * LANG9 - SCHRITT9 * (t - landet(s, 0)) - LANG9; return [[x + 10, DECK9 - 16], [x + LANG9 + 8, DECK9 - 16], [x + LANG9 - 3, DECK9 + 12], [x - 2, DECK9 + 12]]; },
  to: matteUmriss, lead: 0.5, dur: 1.15, push: 1.1,
  skin: (ctx, q, e) => { if (e < 0.5) brett(ctx, q, { seed: 42, thick: 20 * (1 - e) }); else form(ctx, q, farbe('#c98b4a', '#8a5a34', (e - 0.5) * 2), sh(q[0][0], 0, q[1][0], 0, '#e8b776', 0.5), sh(q[2][0], q[2][1], q[0][0], q[0][1], '#3a2030', 0.5)); },
});

// ── 4.11 to 4.13 · the shoe box with the hall in it (comes back at the end of the film) ──
/** Where the tiny figure stands in the box: distance from x, y */
export const SCHACHTEL = { hoch: 0.5625, ort: (w) => [-0.085 * w, -0.118 * w], figur: 0.2, oben: (w) => -0.5625 * w, deckel: 0.42 };
const PAPPE = ['#c39a68', '#ffe9bc', '#6f4a34'];
const DECKEL = ['#2f7480', '#bfeee0', '#123a4e'];
const stube = () => art('s4 stube', 1200, 675, (c) => { c.scale(0.625, 0.625); c.drawImage(flurBild('nacht'), -100, -100); flur(c, 0.6, { wann: 'nacht', marks: 5 }); }, 1);
/**
 * The hall of the film as a model in a shoe box that lies on its long side. x, y = middle of the front edge of its floor, w = width of its opening, height = 0.5625 · w.
 * figur 0..1 = the tiny you is in it (0 = not) · hoch = px it still hangs above its place · licht 0..1 = lamp light falls in · deckel 0..1 = the lid stands up behind it · daran(c, w) = what hangs on the lid, origin in the middle of its upper edge
 */
export function schuhschachtel(ctx, x, y, w, { t = 0, figur = 1, hoch = 0, licht = 1, deckel = 0, daran = null, schatten = 1 } = {}) {
  const h = w * SCHACHTEL.hoch;
  const wall = w * 0.026;
  const [x0, x1, y0] = [x - w / 2, x + w / 2, y - h];
  const back = w * 0.075; // depth of its top as we see it
  if (schatten) { form(ctx, [[x0 - wall, y + wall * 0.4], [x1 + wall, y + wall * 0.4], [x1 + w * 0.2, y - w * 0.05], [x1 + wall, y - w * 0.13]], rgba('#150c26', 0.55)); form(ctx, (q) => q.ellipse(x, y + wall, w * 0.55, w * 0.026, 0, 0, 7), rgba('#150c26', 0.5)); }
  if (deckel > 0.01) { // the lid, behind
    const lh = w * SCHACHTEL.deckel * deckel;
    const [lx, ly] = [x - w * 0.53, y0 - back * 0.6 - lh];
    form(ctx, poly(lx + 12, ly + 14, w * 1.06, lh), rgba('#150c26', 0.4));
    form(ctx, poly(lx, ly, w * 1.06, lh + 4), DECKEL[0], sh(lx, ly, lx + w * 0.6, ly + lh * 0.7, DECKEL[1], 0.6 * (0.4 + 0.6 * licht)), sh(lx + w * 1.1, y0, lx + w * 0.5, ly, DECKEL[2], 0.7));
    form(ctx, poly(lx, ly, w * 1.06, w * 0.03 * deckel), mixHex(DECKEL[0], DECKEL[1], 0.3), sh(0, ly, 0, ly + w * 0.03, '#ffffff', 0.4));
    form(ctx, poly(lx + w * 0.03, ly + w * 0.055 * deckel, w, Math.max(0.1, 2.4)), rgba(DECKEL[2], 0.5));
    if (daran) { ctx.save(); ctx.translate(x, ly); ctx.scale(1, deckel); daran(ctx, w); ctx.restore(); }
  }
  // the box: top, frame, inside
  form(ctx, [[x0 - wall, y0 - wall], [x1 + wall, y0 - wall], [x1 - w * 0.03, y0 - wall - back], [x0 + w * 0.03, y0 - wall - back]], mixHex(PAPPE[0], PAPPE[1], 0.22), sh(x0, y0 - back, x, y0, PAPPE[1], 0.7), sh(x1, y0, x, y0 - back, PAPPE[2], 0.35));
  form(ctx, (q) => q.roundRect(x0 - wall, y0 - wall, w + 2 * wall, h + 2 * wall, 4), PAPPE[0], sh(x0 - wall, y0, x, y, PAPPE[1], 0.8), sh(x1 + wall, y, x, y0, PAPPE[2], 0.6));
  for (let i = 0; i < 40; i += 1) form(ctx, poly(x0 + (i + 0.3) * (w / 40), y + wall * 0.32, w / 90, wall * 0.36), rgba(PAPPE[2], 0.4)); // corrugated edge
  fenster(ctx, poly(x0, y0, w, h), (c) => {
    c.drawImage(stube(), x0, y0, w, h);
    // side walls, ceiling and floor of the box
    const [ix, iy, il] = [w * 0.042, w * 0.03, w * 0.042];
    form(c, [[x0, y0], [x1, y0], [x1 - ix, y0 + iy], [x0 + ix, y0 + iy]], '#6f4a3a', sh(0, y0, 0, y0 + iy, '#2a1628', 0.6));
    form(c, [[x0, y0], [x0 + ix, y0 + iy], [x0 + ix, y - il], [x0, y]], '#7f5640', sh(x0, 0, x0 + ix, 0, '#2a1628', 0.6));
    form(c, [[x1, y0], [x1 - ix, y0 + iy], [x1 - ix, y - il], [x1, y]], '#c0875a', sh(x1, 0, x1 - ix, 0, '#ffe0a4', 0.6 * licht));
    form(c, [[x0, y], [x0 + ix, y - il], [x1 - ix, y - il], [x1, y]], '#a9713f', sh(0, y - il, 0, y, '#ffdc9c', 0.5));
    for (let i = 1; i < 9; i += 1) form(c, limb([[mix(x0 + ix, x1 - ix, i / 9), y - il], [mix(x0, x1, i / 9), y]], [1.4, 2]), rgba('#4a2a24', 0.5));
    if (licht > 0) { halo(c, x - w * 0.18, y - h * 0.8, w * 0.42, '#ffdc98', 0.5 * licht); form(c, [[x0, y0], [x0 + w * 0.36, y0], [x0 + w * 0.74, y], [x0 + w * 0.12, y]], rgba('#ffe6ac', 0.14 * licht)); }
    if (figur > 0) winzig(c, x + SCHACHTEL.ort(w)[0], y + SCHACHTEL.ort(w)[1] - hoch, w * SCHACHTEL.figur, { t, a: figur, boden: hoch });
  });
  if (figur > 0 && hoch > h * 0.5) winzig(ctx, x + SCHACHTEL.ort(w)[0], y + SCHACHTEL.ort(w)[1] - hoch, w * SCHACHTEL.figur, { t, a: figur, boden: hoch });
}
/** The tiny paper figure of you on its little stand */
function winzig(c, x, y, h, { boden = 0 } = {}) {
  if (boden < h) form(c, (q) => q.ellipse(x + h * 0.12, y + 2, h * (0.36 - boden * 0.0006), h * 0.045, 0, 0, 7), rgba('#1c0f28', 0.5));
  form(c, (q) => q.ellipse(x, y, h * 0.22, h * 0.05, 0, 0, 7), '#efe0be', sh(x - h * 0.2, 0, x + h * 0.1, 0, '#ffffff', 0.6));
  personF(c, x, y - h * 0.02, h, { ...WHO.you, t: 0.4, l: 1, r: 0.2 });
}
const werkstattBild = () => art('s4 werkstatt', W + 200, H + 200, (c) => {
  c.translate(100, 100);
  c.drawImage(plate(W + 200, 900, (x, y) => 0.1 + 0.72 * Math.exp(-((Math.hypot(x - 640, (y - 420) * 1.15) / 720) ** 2)), [[0, '#141238'], [0.3, '#3a2a5a'], [0.6, '#94606a'], [0.85, '#dda070'], [1, '#ffdca4']], { seed: 140 }), -100, -100);
  // the wall: pictures of films, hung up with pegs
  for (const [row, y, n, x0] of [[0, 62, 8, 60], [1, 286, 8, -40]]) {
    const cord = (x) => y + 26 * Math.sin(((x + 100) / 2120) * Math.PI);
    form(c, limb(Array.from({ length: 14 }, (_, i) => [-100 + i * 164, cord(-100 + i * 164)]), [2.4, 2.4]), '#2a1a34');
    for (let i = 0; i < n; i += 1) {
      const x = x0 + i * 246;
      c.save(); c.translate(x + 90, cord(x + 90)); c.rotate(0.05 * Math.sin(i * 2.3 + row));
      form(c, poly(-88, 14, 200, 150), rgba('#120a24', 0.4));
      form(c, poly(-98, 4, 200, 150), '#f0e2c4', sh(-98, 0, 60, 120, '#fffaf0', 0.6));
      c.drawImage(S2.filmBild([0, 3, 2, 1, 4, 7, 5, 0][(i + row * 5) % 8], 2.2), -86, 14, 124 * 1.46, 92 * 1.46);
      form(c, poly(-6, -16, 12, 40), '#c98f58', sh(-8, 0, 6, 0, '#ffe6b4', 0.7));
      c.restore();
    }
  }
  // table
  c.drawImage(plate(W + 200, 480, (x, y) => 0.24 + 0.55 * Math.exp(-((Math.hypot((x - 760) * 0.7, (y - 90)) / 420) ** 2)) + 0.03 * Math.sin(y / 5 + Math.sin(x / 120)), [[0, '#2a1a30'], [0.35, '#6a4038'], [0.7, '#c08450'], [1, '#ffdc9c']], { seed: 141, grain: 0.3 }), -100, 720);
  form(c, poly(-100, 716, W + 200, 8), rgba('#ffe6b0', 0.4));
  // on it: pots of paint, brushes, scissors, a ruler, a roll of tape
  form(c, poly(1590, 560, 190, 210), '#3f6a80', sh(1580, 0, 1700, 0, '#dff0e0', 0.6), sh(1790, 0, 1680, 0, '#142a48', 0.6));
  for (const [dx, tall, rot, col] of [[20, 250, -0.16, '#d79f38'], [62, 300, -0.05, '#7a5ab0'], [104, 270, 0.06, '#d9d0e0'], [140, 320, 0.15, '#4f9a8a'], [168, 240, 0.24, '#c9805a']]) { c.save(); c.translate(1590 + dx, 566); c.rotate(rot); form(c, poly(-9, -tall, 18, tall), col, sh(-9, 0, 5, 0, '#ffffff', 0.5)); form(c, (q) => blob(q, [[-12, -tall], [-14, -tall - 34], [0, -tall - 62], [14, -tall - 34], [12, -tall]]), '#4a2f3a', sh(-14, 0, 6, 0, '#ffd9a0', 0.4)); c.restore(); }
  form(c, (q) => { q.ellipse(1760, 852, 84, 66, 0, 0, 6.2832); q.moveTo(1804, 852); q.ellipse(1760, 852, 44, 32, 0, 0, 6.2832, true); }, '#d9b27a', sh(1680, 800, 1780, 860, '#fff2cc', 0.7));
  form(c, [[60, 938], [520, 880], [526, 916], [66, 976]], '#e2c078', sh(60, 0, 420, 0, '#fff4cc', 0.6)); for (let i = 0; i < 24; i += 1) form(c, poly(80 + i * 18.4, 939 - i * 2.3, 3, i % 5 ? 10 : 18), '#5a3a34');
});
const lampeWerk = (c, x, y, an) => { // a desk lamp, its head at x, y, shines to the lower right
  form(c, limb([[150, 806], [110, 560], [240, 330], [x - 10, y - 16]], [13, 13, 13]), '#2f5a66', sh(90, 0, 160, 0, '#dff4e4', 0.5));
  form(c, (q) => q.ellipse(150, 812, 118, 24, 0, 0, 7), '#24485a', sh(40, 800, 180, 812, '#cfeee4', 0.5));
  c.save(); c.translate(x, y); c.rotate(-0.62);
  form(c, (q) => q.ellipse(0, 76, 104, 26, 0, 0, 7), mixHex('#8a7a60', '#fff4cc', stufe(an)));
  form(c, [[-50, -56], [50, -56], [108, 78], [-108, 78]], '#2f7480', sh(-110, 0, 20, 0, '#d4f6ea', 0.6), sh(110, 0, 20, 0, '#0f2f44', 0.6));
  form(c, (q) => q.ellipse(0, 78, 104, 24, 0, 0, Math.PI), '#fff4cc');
  c.restore();
};
const wieGross = (t, s) => { const u = q4(lin(wann(s, 'share') - 0.1, wann(s, 'soon') + 0.15, t)); return { w: mix(760, 900, u), x: mix(1010, 960, u), y: mix(886, 968, u), u }; };
/** Where the pin sits that holds the note, px */
export const NADEL = [960, 94];
export function werkstatt(ctx, t, s, { nadel = true } = {}) {
  const a = s.r('4.11');
  const { w, x, y, u } = wieGross(t, s);
  const z = 1.05 - 0.05 * s2(lin(a, a + 2.4, t));
  bild(ctx, (c) => {
    c.save(); c.translate(960, 540); c.scale(1 + 0.05 * u, 1 + 0.05 * u); c.translate(-960, -540 + 14 * u);
    c.drawImage(werkstattBild(), -100, -100);
    halo(c, 470, 420, 520, '#ffe0a0', 0.55);
    lampeWerk(c, 420, 366, 1);
    form(c, [[400, 440], [540, 386], [1500, 760], [1180, 960], [640, 960]], rgba('#ffe6ac', 0.1));
    c.restore();
    const lid = lin(wann(s, 'waitlist') - 0.34, wann(s, 'waitlist') + 0.24, t);
    const up = lid <= 0 ? 0 : lid >= 1 ? 1 : 1 + 2.2 * (lid - 1) ** 3 + 1.2 * (lid - 1) ** 2;
    const [sit0, sit1] = [wann(s, 'films like') - 0.5, wann(s, 'made') + 0.05];
    const down = 1 - q4(lin(sit0, sit1, t));
    const hoch = 330 * down;
    const swing = 0.03 * Math.sin(t * 2.2);
    const pin = s2(lin(wann(s, 'pinned') - 0.12, wann(s, 'pinned') + 0.06, t));
    schuhschachtel(c, x, y, w, { t, figur: t > a - 0.6 ? 1 : 0, hoch, licht: 1, deckel: up, daran: up > 0.02 ? (q) => {
      const wo = NADEL[1] - (y - w * SCHACHTEL.hoch - w * 0.045 - w * SCHACHTEL.deckel);
      const [rot, sway] = [-0.03 * (1 - pin) - 0.012, swing * (1 - pin) + 0.02 * ring(t - wann(s, 'pinned'), 3, 3)];
      zettel(q, 0, wo, 560, { rot, sway });
      if (nadel) reisszwecke(q, 0, wo, 1 + 0.5 * (1 - pin) * lin(0, 1, up));
      else { q.save(); q.translate(0, wo); q.rotate(rot + sway); form(q, circlePts(0, 0, 22, 30), P.paper, sh(-280, 0, 56, 139, '#fffaf0', 0.7)); form(q, circlePts(0, 0, 3.4, 12), '#6a4a3a'); q.restore(); } // the pin is out: paper and a small hole
    } : null });
    // the hand that sets it down and lets go
    const off = q4(lin(sit1 + 0.05, sit1 + 0.75, t));
    const [fx, fy] = [x + SCHACHTEL.ort(w)[0], y + SCHACHTEL.ort(w)[1] - hoch - w * SCHACHTEL.figur];
    if (off < 1) handBild(c, 's4 setzt', fx + 86 + 420 * off, fy - 74 - 1000 * off, 420, { pose: { ...POSE.pinch }, yaw: 32, roll: -128, look: WHO.engineer.look, l: 0.95, r: 0.25, top: 0.4, arm: [2.6, -2.6] });
    // the hand that pushes the box to us
    const push = lin(wann(s, 'I will') - 0.3, wann(s, 'share') + 0.05, t);
    const away = q4(lin(wann(s, 'soon') + 0.2, wann(s, 'soon') + 0.8, t));
    if (push > 0 && away < 1) handBild(c, 's4 schiebt', x + w / 2 + 40 + 700 * (1 - s2(push)) + 1100 * away, y - w * 0.3 - 60 * away, 470, { pose: POSE.flat, yaw: 178, roll: -84, look: WHO.engineer.look, l: 0.9, r: 0.3, top: 0.5, arm: [3.2, -0.5] });
  }, { s: z, px: 960, py: 560 });
}
function reisszwecke(c, x, y, k = 1) { scaled(c, x, y, k, (q) => { form(q, (m) => m.ellipse(8, 12, 24, 20, 0, 0, 7), rgba('#1a0f24', 0.4)); form(q, circlePts(0, 0, 23, 40), P.g3, orb(-7, -9, 24, P.g0, 0.95), orb(10, 12, 18, '#7a4a1c', 0.6)); }); }

// ── 4.14 · the catch. Light: a low sun, left ──
const NAGEL = { x: 1310, y: 716, kopf: [1374, 330], lang: 396 };
const NAGEL_RICHTUNG = Math.atan2(NAGEL.y + 4 - NAGEL.kopf[1], NAGEL.x + 14 - NAGEL.kopf[0]); // from the head to the tip
const NAGEL_MITTE = 0.42; // it tumbles about this point of its length
/** The nail as a thing in space: x, y = the point it tumbles about, phi = way from head to tip, kipp 0 = we look at its head (it is the pin), 1 = we see it from the side, k = size, alt 0 gold … 1 old iron */
function nagelBild(c, x, y, phi, kipp, k = 1, alt = 1) {
  const [sin, cos] = [Math.sin((kipp * Math.PI) / 2), Math.cos((kipp * Math.PI) / 2)];
  const [ux, uy] = [Math.cos(phi), Math.sin(phi)];
  const lang = NAGEL.lang * k * sin;
  const at2 = (d, q = 0) => [x + ux * lang * (d - NAGEL_MITTE) - uy * q * k, y + uy * lang * (d - NAGEL_MITTE) + ux * q * k];
  const n = ux * 0 - uy > 0 ? 1 : -1; // the side of it that the light from the left meets
  const [grund2, hell, dunkel] = [farbe(P.g3, '#7f7690', alt), farbe(P.g0, '#fff4d8', alt), farbe('#7a4a1c', '#2a2140', alt)];
  if (lang > 6) {
    const [l0, l1] = [at2(0.4, 22 * n), at2(0.4, -8 * n)];
    const [d0, d1] = [at2(0.4, -24 * n), at2(0.4, 6 * n)];
    form(c, (q) => blob(q, [at2(0.02, 13), at2(0.4, 15), at2(0.96, 16), at2(1, 9), at2(1, -9), at2(0.96, -16), at2(0.5, -21), at2(0.3, -17), at2(0.02, -13)]), grund2, sh(l1[0], l1[1], l0[0], l0[1], hell, 0), sh(l0[0], l0[1], l1[0], l1[1], hell, 0.95), sh(d0[0], d0[1], d1[0], d1[1], dunkel, 0.8));
    for (const d of [0.12, 0.17, 0.22]) form(c, limb([at2(d, -13), at2(d + 0.006, 0), at2(d, 13)], [2.4 * k, 2.4 * k, 2.4 * k]), rgba('#2a2140', 0.45 * alt));
  }
  const [hx, hy] = at2(0);
  const [breit, hoch] = [46 * k, 46 * k * cos + 13 * k * sin];
  c.save();
  c.translate(hx, hy);
  c.rotate(phi - Math.PI / 2);
  if (sin > 0.05) form(c, (q) => blob(q, [[-breit, 0], [-breit * 0.8, hoch * 0.9 + 10 * k * sin], [0, hoch + 13 * k * sin], [breit * 0.8, hoch * 0.9 + 10 * k * sin], [breit, 0]]), mixHex(grund2, dunkel, 0.45));
  form(c, (q) => q.ellipse(0, 0, breit, hoch, 0, 0, 7), grund2, orb(-breit * 0.3, -hoch * 0.4, breit * 1.05, hell, 0.95), orb(breit * 0.44, hoch * 0.5, breit * 0.8, dunkel, 0.6));
  c.restore();
}
/** The nail as it stands in the board */
const nagelSteht = (c, dx = 0, dy = 0, wippt = 0) => nagelBild(c, mix(NAGEL.kopf[0], NAGEL.x + 14, NAGEL_MITTE) + dx, mix(NAGEL.kopf[1], NAGEL.y + 4, NAGEL_MITTE) + dy, NAGEL_RICHTUNG + wippt, 1);
const zoom14 = (t, s) => { const [a, f] = [s.r('4.14'), wann(s, 'catch')]; return 1.0313 + 0.05 * s2(lin(a - 0.8, a + 2.9, t)) + 0.012 * (t > f ? Math.exp(-(t - f) * 7) * Math.cos((t - f) * 32) : 0); };
const brettNah = () => art('s4 brett nah', W + 200, H + 200, (c) => {
  c.translate(100, 100);
  c.drawImage(plate(W + 200, 780, (x, y) => 0.16 + 0.5 * (y / 660) ** 1.2 + 0.42 * Math.exp(-((Math.hypot(x - 260, y - 560) / 640) ** 2)), [[0, '#26407c'], [0.35, '#8a86b8'], [0.65, '#f2bfa4'], [1, '#fff0c8']], { seed: 150 }), -100, -100);
  const r = prng(151);
  for (let i = 0; i < 40; i += 1) { const [x, h, b] = [-60 + r() * 2040, 150 + r() * 330, (r() - 0.5) * 160]; form(c, limb([[x, 700], [x + b * 0.3, 700 - h * 0.6], [x + b, 700 - h]], [13, 10, 2]), ['#7f9a94', '#6f8a90', '#98a894'][i % 3], sh(x - 60, 0, x + 40, 0, '#ffeec4', 0.75)); }
  form(c, poly(-100, 620, W + 200, 400), '#5a3424'); // nothing shines through between the boards
  brett(c, [[-140, 632], [2060, 632], [2160, 700], [-240, 700]], { seed: 70, thick: 14, naegel: false });
  brett(c, [[-160, 716], [2080, 716], [2300, 1000], [-380, 1000]], { seed: 71, thick: 34, naegel: false });
  form(c, poly(-100, 1034, W + 200, 200), '#241a34');
});
/** nagel: a function that draws the nail while it still falls · steht 0..1 = it stands in the board: its shadow is there, the loop hangs on it instead of lying about */
export function haken14(ctx, t, s, { nagel = nagelSteht, steht = 1 } = {}) {
  const a = s.r('4.14');
  const f = wann(s, 'catch');
  bild(ctx, (c) => {
    c.drawImage(brettNah(), -100, -100);
    halo(c, 260, 560, 520, '#fff0c4', 0.7);
    // shadow of the nail
    if (steht > 0) form(c, [[1306, 720], [1346, 720], [1700, 806], [1790, 852], [1740, 858]].map(([x, y]) => [mix(1326, x, steht), mix(720, y, steht)]), rgba('#3a1830', 0.5));
    // the shoe wants to go on to the left; its lace does not
    const walk = q4(lin(a + 0.52, f, t));
    const zug = t > f ? 1 : s2(lin(f - 0.35, f, t));
    const tremble = t > f ? 5 * Math.exp(-(t - f) * 3.2) * Math.sin((t - f) * 46) : 0;
    const back = t > f ? 34 * Math.exp(-(t - f) * 3) * (1 - Math.exp(-(t - f) * 14)) : 0;
    const [sx, sy] = [mix(560, 300, walk) + back, 806 - 60 * Math.sin(Math.PI * walk) * (1 - zug)];
    form(c, (q) => q.ellipse(sx + 90, 838, 520, 40, 0, 0, 7), rgba('#3a1830', 0.5));
    schuh(c, sx, sy, 1000, { flip: true, laces: false, l: 1, r: 0.2, rot: 0.1 * zug });
    // your leg stands in it: sock, trousers, turned up at the hem
    const [cr, sr] = [Math.cos(0.1 * zug), Math.sin(0.1 * zug)];
    const [ox, oy] = [sx + 254 * cr + 440 * sr, sy + 254 * sr - 440 * cr];
    const lehnt = 60 * walk + 70 * zug; // the leg is already ahead, towards the left
    form(c, (q) => blob(q, [[ox - 126, oy - 90], [ox - 146, oy + 6], [ox - 70, oy + 34], [ox + 30, oy + 40], [ox + 122, oy + 26], [ox + 150, oy - 2], [ox + 132, oy - 90]]), '#efe3c8', sh(ox - 150, 0, ox - 20, 0, '#fffaf0', 0.9), sh(ox + 160, 0, ox + 10, 0, '#7b6a92', 0.8), sh(0, oy + 44, 0, oy - 30, '#5a3a5a', 0.7));
    form(c, (q) => blob(q, [[ox - 150 - lehnt, -900, 1], [ox - 150 - lehnt * 0.3, oy - 420], [ox - 160, oy - 110], [ox + 162, oy - 110], [ox + 150 - lehnt * 0.3, oy - 420], [ox + 170 - lehnt, -900, 1]]), '#232c5c', sh(ox - 190 - lehnt * 0.5, 0, ox - 10, 0, '#ffd9a0', 0.75), sh(ox + 190, 0, ox + 40, 0, '#0c1030', 0.65));
    form(c, (q) => blob(q, [[ox - 176, oy - 138, 1], [ox, oy - 126], [ox + 178, oy - 142, 1], [ox + 184, oy - 60], [ox + 96, oy - 34], [ox - 20, oy - 30], [ox - 110, oy - 38], [ox - 182, oy - 58]]), '#2f3a70', sh(ox - 200, 0, ox - 30, 0, '#ffd9a0', 0.8), sh(ox + 200, 0, ox + 60, 0, '#0c1030', 0.6), sh(0, oy - 146, 0, oy - 110, '#10163c', 0.5));
    const eye = [sx - 30, sy - 330];
    const hang = 1 - zug;
    const tief = 46 * (1 - steht); // before the nail is there the loop lies on the board
    const line = [eye, [mix(eye[0], NAGEL.x, 0.3), mix(eye[1], 640, 0.3) + 330 * hang + tremble], [mix(eye[0], NAGEL.x, 0.66), mix(eye[1], 640, 0.66) + 210 * hang - tremble], [NAGEL.x + 8 - tief, 652 + tief], [NAGEL.x + 46, 644 + tief]];
    form(c, limb(line.map(([x, y]) => [x + 40, Math.min(y + 190, 860)]), [9, 9, 9, 8, 6]), rgba('#3a1830', 0.3 * (0.4 + 0.6 * hang)));
    // the bow at the shoe
    for (const [dx, dy] of [[-120, -50], [70, -96]]) form(c, (q) => { const p = [[0, 0], [dx * 0.7, dy], [dx * 1.15, dy * 0.3], [dx * 0.6, dy * -0.2]].map(([m, n]) => [eye[0] + m, eye[1] + n]); blob(q, p); blob(q, p.map(([m, n]) => [mix(m, eye[0] + dx * 0.6, 0.42), mix(n, eye[1] + dy * 0.3, 0.42)]).reverse()); }, '#f3e6c6', sh(eye[0] - 120, eye[1] - 80, eye[0] + 40, eye[1], '#ffffff', 0.7));
    senkel(c, line, 21);
    if (nagel) nagel(c);
    // the loop round it, in front
    senkel(c, [[NAGEL.x + 46 + tief, 640 + tief], [NAGEL.x + 58 + tief, 664 + tief], [NAGEL.x + 20, 676 + tief], [NAGEL.x - 14 - tief, 664 + tief], [NAGEL.x - 6 - tief, 646 + tief]], 21);
    senkel(c, [[NAGEL.x + 40 + tief, 668 + tief], [NAGEL.x + 96, 700 + tief * 0.6 + 6 * Math.sin(t * 3)], [NAGEL.x + 150, 712 + tief * 0.5], [NAGEL.x + 210, 740]], 19);
    if (t > f) for (let i = 0; i < 6; i += 1) { const u = lin(f, f + 0.4, t); const g = -2.6 + i * 0.42; form(c, limb([[1330 + Math.cos(g) * (90 + 60 * u), 640 + Math.sin(g) * (70 + 60 * u)], [1330 + Math.cos(g) * (130 + 110 * u), 640 + Math.sin(g) * (100 + 100 * u)]], [6 * (1 - u), 2 * (1 - u)]), rgba('#fff6dc', 0.9 * (1 - u))); }
  }, { s: zoom14(t, s), px: 1330, py: 640 });
}
/** Way 4.13 → 4.14: the pin comes out of the note and falls, the camera falls with it past the edge of the table. On the way it tumbles, and we see that it is a nail. It lands in the loop of your lace */
export const nadelZuNagel = { k: 'fn', lead: 0.6, dur: 1.0, fn(ctx, u, before, after, t, s) {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const TIEF = H + 170; // so far below the workshop lies the other picture
  const LANDET = 0.8;
  const E = s2(lin(0.06, 1, u)) ** 1.5; // the camera
  const v = lin(0, LANDET, u);
  const g = v < 0.08 ? 0 : ((v - 0.08) / 0.92) ** 1.9; // the fall
  const z = zoom14(t, s);
  const ziel = [1330 + (mix(NAGEL.kopf[0], NAGEL.x + 14, NAGEL_MITTE) - 1330) * z, 640 + (mix(NAGEL.kopf[1], NAGEL.y + 4, NAGEL_MITTE) - 640) * z];
  const [x, y] = [mix(NADEL[0], ziel[0], s2(v)), mix(NADEL[1] - TIEF, ziel[1], g) + TIEF * (1 - E)];
  const steckt = u >= LANDET ? u - LANDET : -1;
  const wippt = steckt < 0 ? 0 : 0.05 * Math.exp(-steckt * 16) * Math.sin(steckt * 70) * (1 - s2(lin(LANDET, 0.98, u)));
  const phi = NAGEL_RICHTUNG - 2 * Math.PI * (1 - s2(lin(0.1, 0.97, v)) ** 0.9);
  const [kipp, k, alt] = [s2(lin(0.03, 0.55, v)), mix(0.5, 1, s2(lin(0.05, 0.85, v))), s2(lin(0.2, 0.8, v))];
  const steht = s2(lin(LANDET, LANDET + 0.12, u));
  const drin = u > 0.74; // from here on it falls behind the front of the loop
  const dunkel = 1 - s2(lin(0.6, 0.95, E)); // the shade under the table
  const imBild = (c) => {
    if (dunkel > 0) form(c, poly(-60, -60, W + 120, 440), rgba('#140c26', 0), sh(0, 10, 0, 370, '#140c26', 0.95 * dunkel));
    if (!drin) return;
    if (steckt < 0) nagelBild(c, 1330 + (x - 1330) / z, 640 + (y - TIEF * (1 - E) - 640) / z, phi, kipp, k, alt); else nagelSteht(c, 0, 0, wippt);
  };
  // below: the board outside. Above: the workshop
  if (TIEF * (1 - E) < H) { ctx.save(); ctx.translate(0, TIEF * (1 - E)); haken14(ctx, t, s, { nagel: imBild, steht }); ctx.restore(); }
  if (TIEF * E < H) fenster(ctx, poly(-20, -20, W + 40, H - TIEF * E + 21), (c) => { c.translate(0, -TIEF * E); werkstatt(c, t, s, { nadel: false }); });
  // between them: the front edge of the table
  const kante = H - TIEF * E;
  if (kante > -180 && kante < H) {
    form(ctx, poly(-20, kante - 2, W + 40, 174), '#8a5638', sh(0, kante - 2, 0, kante + 40, '#ffd9a0', 0.85), sh(0, kante + 176, 0, kante + 60, '#1c1028', 0.95));
    for (const [d, w, a] of [[62, 2.2, 0.35], [92, 3, 0.4], [128, 2, 0.35]]) form(ctx, limb(Array.from({ length: 9 }, (_, i) => [-40 + i * 250, kante + d + 5 * Math.sin(i * 1.7 + d)]), [w, w, w]), rgba('#2a1428', a));
  }
  if (!drin) {
    const los = lin(0, 0.3, v);
    if (los < 1) form(ctx, (q) => q.ellipse(x + 8 + 30 * los, y + 12 + 40 * los, 24, 20, 0, 0, 7), rgba('#1a0f24', 0.4 * (1 - los)));
    nagelBild(ctx, x, y, phi, kipp, k, alt);
  }
} };
/** Way 4.14 → 4.15: the taut lace is the track, the new boards open to both sides of it */
export const senkelZuSpur = { k: 'fn', lead: 0.5, dur: 1.15, fn(ctx, u, before, after, t) {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const e = q4(lin(0, 0.6, u));
  const A = [[260, 480], [560, 520], [960, 572], [1318, 640], [1376, 646], [1560, 760]];
  const line = spline(A, 40).map(([x, y], i, all) => { const k = i / (all.length - 1); return [mix(x, -80 + k * 2080, e), mix(y, 540 + 16 * Math.sin(k * 18), e)]; });
  const open = q4(lin(0.22, 1, u)) * 700;
  before(ctx);
  if (open > 1) S2.clipTo(ctx, [...line.map(([x, y]) => [x, y - open]), ...line.map(([x, y]) => [x, y + open]).reverse()], after);
  if (open > 1 && u < 0.92) for (const d of [-1, 1]) form(ctx, limb(line.filter((_, i) => i % 6 === 0).map(([x, y]) => [x, y + d * open]), [7, 7]), rgba('#fff2cc', 0.8 * (1 - lin(0.6, 0.92, u))));
  const wide = 21 * (1 - s2(lin(0.6, 0.9, u)));
  if (wide > 0.6) { ctx.save(); ctx.globalAlpha *= s2(lin(0, 0.14, u)); senkel(ctx, line, wide); ctx.restore(); }
} };

// ── 4.15, 4.16 · small steps, seen from above. Light: the morning, from the left, but it goes round once ──
const FUSS = 118; // one step = one foot
/** The print of a shoe (or of a sock) from above, toes to the right: x, y = middle, len */
export const abdruckForm = (c, len, shoe = true) => {
  const k = len / 100;
  const p = (list) => list.map(([x, y]) => [x * k, y * k]);
  blob(c, p([[-4, -12], [16, -19], [38, -16], [50, 0], [38, 16], [14, 18], [-4, 11]]));
  blob(c, p([[-50, 0], [-42, -13], [-24, -14], [-14, 0], [-24, 13], [-42, 12]]));
  if (!shoe) blob(c, p([[-20, -8], [2, -11], [2, 7], [-20, 8]]));
};
const STOP = 1060; // where you stand: one step before the board that breaks
const REIHE = { y0: 236, y1: 846, w: 148, x0: -120 };
const dielenBild = () => art('s4 schritte', W + 200, H + 200, (c) => { c.drawImage(teichBild(), 0, 0); c.translate(100, 100); dielenSchatten(c); for (let i = 0; i < 9; i += 1) diele(c, i); });
const dielenSchatten = (c, a = 1) => form(c, poly(-100, REIHE.y1, 1460, 40), rgba('#06182c', 0.5 * a));
const teichBild = () => art('s4 teich', W + 200, H + 200, (c) => { // water, leaves, and the joists that already go on
  c.translate(100, 100);
  c.drawImage(plate(W + 200, H + 200, (x, y) => { const w = Math.sin(x / 170 + 2 * Math.sin(y / 150)) + Math.sin(y / 110 + 2 * Math.sin(x / 210)); return 0.24 + 0.16 * clamp(w) + 0.3 * Math.exp(-Math.hypot(x - 100, y - 100) / 900); }, [[0, '#0c2c48'], [0.4, '#1d5a6c'], [0.75, '#5fa59a'], [1, '#c9ecc8']], { seed: 160 }), -100, -100);
  const r = prng(161);
  for (let i = 0; i < 26; i += 1) { // leaves on the water and tufts of reed from above
    const [x, y] = [-60 + r() * 2040, r() < 0.5 ? r() * 170 : 910 + r() * 170];
    if (i % 3) { const k = 26 + r() * 34; const g = r() * 6; form(c, (q) => { q.moveTo(x + 6, y + 9); q.arc(x + 6, y + 9, k, g, g + 5.7); }, rgba('#06182c', 0.4)); form(c, (q) => { q.moveTo(x, y); q.arc(x, y, k, g, g + 5.7); q.closePath(); }, ['#4f8f5f', '#3f7f64', '#7fa85a'][i % 3], orb(x - k * 0.4, y - k * 0.4, k, '#e9f7b4', 0.7)); } else for (let m = 0; m < 14; m += 1) { const a = r() * 6.28; const l = 50 + r() * 60; form(c, limb([[x, y], [x + Math.cos(a) * l * 0.6, y + Math.sin(a) * l * 0.6], [x + Math.cos(a + 0.2) * l, y + Math.sin(a + 0.2) * l]], [5, 4, 1]), ['#2f6e58', '#6f9a58'][m % 2], sh(x - 40, y - 40, x + 30, y + 30, '#f0f4b4', 0.6)); }
  }
  // joists, they already go on where there are no boards yet
  for (const y of [350, 730]) { form(c, poly(-100, y + 30, W + 200, 50), rgba('#06182c', 0.45)); form(c, poly(-100, y - 26, W + 200, 52), '#7a4a3a', sh(0, y - 28, 0, y + 10, '#ffd9a0', 0.6)); }
});
const dielePlatz = (i, dx = 0) => { const x = REIHE.x0 + i * REIHE.w; const j = ((i * 37) % 11) - 5; return [[x + dx, REIHE.y0 + j * 2], [x + REIHE.w - 7 + dx, REIHE.y0 + j * 2], [x + REIHE.w - 7 + dx, REIHE.y1 + j * 1.5], [x + dx, REIHE.y1 + j * 1.5]]; };
/** Board i of this walk, laid across: far end above */
const diele = (c, i, { seed = 80 + i, tone } = {}) => { const [a, b, d, e] = dielePlatz(i); brett(c, [e, a, b, d], { seed, licht: 0.55, ...(tone ? { tone } : {}) }); };
const KNACKS = 9; // the board that breaks
const NEUES = { seed: 201, tone: ['#f0c684', '#fffbe0', '#9a6238'] }; // the one that comes for it
/** The first u of a line, measured along it */
function teilstueck(pts, u) {
  const lens = [0]; for (let i = 1; i < pts.length; i += 1) lens.push(lens[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const goal = lens.at(-1) * clamp(u);
  const n = lens.findIndex((l) => l >= goal);
  if (n <= 0) return [pts[0], [pts[0][0] + 0.01, pts[0][1]]];
  const k = (goal - lens[n - 1]) / (lens[n] - lens[n - 1] || 1);
  return [...pts.slice(0, n), [mix(pts[n - 1][0], pts[n][0], k), mix(pts[n - 1][1], pts[n][1], k)]];
}
/** An open line as n points at equal distances */
function verteilt(pts, n) {
  const lens = [0]; for (let i = 1; i < pts.length; i += 1) lens.push(lens[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  let k = 0;
  return Array.from({ length: n }, (_, i) => {
    const goal = (lens.at(-1) * i) / (n - 1);
    while (k < pts.length - 2 && lens[k + 1] < goal) k += 1;
    const u = clamp((goal - lens[k]) / (lens[k + 1] - lens[k] || 1));
    return [mix(pts[k][0], pts[k + 1][0], u), mix(pts[k][1], pts[k + 1][1], u)];
  });
}
const OBEN = 0.66; // size of you from above
/** One foot from above, toes to the right: x, y = the middle of the body it belongs to, hoch 0..1 = lifted */
function fussOben(c, x, y, shoe, hoch = 0) {
  const seite = shoe ? 1 : -1;
  form(c, (q) => q.ellipse(x + 71 - 10 * hoch - 4, y + seite * 63 + 5 + 14 * hoch, 58, 25, 0, 0, 7), rgba('#1c0f28', 0.42 - 0.16 * hoch));
  scaled(c, x - 5 * hoch, y - seite * 4 * hoch, OBEN * (1 + 0.07 * hoch), (q) => {
    q.rotate(Math.PI / 2);
    if (shoe) {
      form(q, (m) => blob(m, [[62, -20], [58, -150], [96, -196], [134, -150], [128, -20]]), '#5a341f', sh(50, 0, 100, 0, '#f0b56c', 0.7), sh(0, -20, 0, -110, '#24101a', 0.7));
      for (let i = 0; i < 4; i += 1) form(q, limb([[78, -70 - i * 22], [96, -76 - i * 22], [114, -70 - i * 22]], [4, 4, 4]), '#f3e6c6');
    } else form(q, (m) => blob(m, [[-128, -20], [-132, -140], [-96, -180], [-62, -140], [-64, -20]]), '#efe3c8', sh(-140, 0, -90, 0, '#ffffff', 0.8), sh(0, -10, 0, -110, '#7b6a92', 0.8));
  });
}
/** You from above on your way to the right, with feet that walk. sock, shoe = where each foot is, as the place of the body it belongs to, px · hebt = how far each one is lifted */
function duGeht(c, x, y, { sock = x, shoe = x, hebt = [0, 0], ...mehr } = {}) {
  for (const [ort, schuhfuss, hoch] of [[sock, false, hebt[0]], [shoe, true, hebt[1]]]) {
    const weit = ort - x;
    if (Math.abs(weit) > 14) form(c, limb([[x + (weit > 0 ? 24 : -20), y + (schuhfuss ? 56 : -56)], [x + weit * 0.5 + 16, y + (schuhfuss ? 62 : -62)], [ort + 32, y + (schuhfuss ? 63 : -63)]], [54, 50, 46]), '#232c5c', sh(0, y - 90, 0, y + 20, '#8f9ad0', 0.35), sh(0, y + 96, 0, y + 60, '#0c1030', 0.6));
    fussOben(c, ort, y, schuhfuss, hoch);
  }
  // the figure of the opening brings its own feet along, they stay out
  c.save();
  c.beginPath();
  c.rect(x - 400, y - 400, 800, 800);
  for (const v of [-1, 1]) { [[83, 50], [80, 92], [62, 143], [212, 143], [212, 50]].forEach(([a, b], i) => (i ? c.lineTo(x + a * OBEN, y + v * b * OBEN) : c.moveTo(x + a * OBEN, y + v * b * OBEN))); c.closePath(); }
  c.clip('evenodd');
  duOben(c, x, y, OBEN, mehr);
  c.restore();
}
/** Where your body and your two feet are on the walk */
const gang16 = (t, s) => {
  const [a, tr] = [s.r('4.15'), wann(s, 'try something')];
  const T0 = a - 0.35;
  const steps = clamp((t - T0) / 0.4, 0, 6);
  const n = Math.min(5, Math.floor(steps));
  const f = steps - n;
  const ort = (i) => STOP - (5 - i) * FUSS; // where the body is when foot i has landed. Even: the sock, odd: the shoe
  const fuss = [0, 0];
  const hebt = [0, 0];
  fuss[n % 2] = ort(n - 2) + 2 * FUSS * s2(f);
  hebt[n % 2] = Math.sin(Math.PI * f);
  fuss[1 - (n % 2)] = ort(n - 1);
  const zu = lin(T0 + 2.42, T0 + 2.72, t); // the last one comes up beside the other
  if (zu > 0) { fuss[0] = ort(4) + FUSS * s2(zu); hebt[0] = 0.7 * Math.sin(Math.PI * zu); }
  // one foot goes ahead and tries, and comes back
  const [vor, rueck] = [lin(tr - 0.1, tr + 0.3, t), lin(tr + 0.7, tr + 1.04, t)];
  const probe = s2(vor) - s2(rueck);
  if (probe > 0) { fuss[1] = STOP + 158 * probe; hebt[1] = 0.9 * Math.max(Math.sin(Math.PI * vor), Math.sin(Math.PI * rueck)); }
  const x = STOP - 6 * FUSS + FUSS * (n + s2(f)) + 20 * probe - 26 * ring(t - tr - 0.36, 5, 1.2) * (t > tr + 0.36 ? 1 : 0);
  const spur = []; // the prints: where a foot has stood and is gone
  for (let i = -5; i <= 5; i += 1) if (i <= n - 2 || (i === 4 && zu > 0.15) || (i === 5 && probe > 0.15)) spur.push([ort(i), i % 2 !== 0]);
  return { x, fuss, hebt, spur, steps, probe };
};
const abdruecke = (c, spur, a = 1) => {
  for (const [ort, shoe] of spur) {
    c.save(); c.translate(ort + 71, 540 + (shoe ? 63 : -63)); c.rotate(shoe ? 0.05 : -0.05);
    form(c, (q) => abdruckForm(q, FUSS, shoe), shoe ? rgba('#3a1a2a', 0.72 * a) : rgba('#5a3a4a', 0.5 * a), sh(0, 30, 0, -10, '#c98a5a', 0.3 * a));
    c.restore();
  }
};
const zoom16 = (t, s) => 1.0 + 0.05 * s2(lin(s.r('4.15'), wann(s, 'broke'), t));
/** Your shadow and the light it comes from, sun = where the light stands */
const licht16 = (c, x, sun, a = 1) => {
  const [ux, uy] = [Math.cos(sun), Math.sin(sun)];
  halo(c, x + ux * 620, 540 + uy * 420, 620, '#fff0c0', 0.5 * a);
  form(c, limb([[x, 540], [x - ux * 160, 540 - uy * 160], [x - ux * 330, 540 - uy * 330]], [110, 96, 54]), rgba('#0c1636', 0.34 * a));
};
export function schritte(ctx, t, s) {
  const [tr, lo, fi, br] = [wann(s, 'try something'), wann(s, 'look around'), wann(s, 'fix what'), wann(s, 'broke')];
  bild(ctx, (c) => {
    c.drawImage(dielenBild(), -100, -100);
    const knack = lin(tr + 0.32, tr + 0.54, t);
    // the board in question: whole, broken, out, a new one in
    const raus = lin(fi - 0.12, fi + 0.3, t) ** 1.8;
    const rein = s2(lin(fi + 0.05, br + 0.04, t));
    const [bx] = dielePlatz(KNACKS)[0];
    if (raus < 1) {
      c.save(); c.translate(bx + 70, 540 - 900 * raus); c.rotate(-0.35 * raus); c.translate(-bx - 70, -540);
      if (knack <= 0) diele(c, KNACKS);
      else {
        const zack = [[bx - 8, 566], [bx + 26, 548], [bx + 44, 590], [bx + 74, 560], [bx + 96, 604], [bx + 120, 572], [bx + 150, 588]];
        for (const side of [-1, 1]) {
          const bend = side * 0.045 * Math.min(1, knack);
          c.save(); c.beginPath(); (side < 0 ? [[bx - 90, 100], [bx + 230, 100], ...[...zack].reverse()] : [...zack, [bx + 230, 960], [bx - 90, 960]]).forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); c.clip();
          c.translate(bx + 70, side < 0 ? 240 : 846); c.rotate(bend); c.translate(-bx - 70, side < 0 ? -240 + side * 3 * knack : -846 + side * 5 * knack);
          diele(c, KNACKS); form(c, poly(bx - 10, 480, 170, 190), null, sh(0, 575 + side * 4, 0, 575 + side * 90, '#3a1a28', 0.55 * s2(knack)));
          c.restore();
        }
        form(c, limb(knack < 1 ? teilstueck(zack, 0.04 + 0.96 * knack) : zack, [3, 7, 9, 10, 8, 6, 2].map((k) => k * (0.3 + 0.7 * knack))), '#1a0f28');
      }
      c.restore();
    }
    if (rein > 0) { const y = 860 * (1 - rein) + (t > br ? 7 * Math.exp(-(t - br) * 9) * Math.cos((t - br) * 34) : 0); c.save(); c.translate(0, y); diele(c, KNACKS, NEUES); c.restore(); }
    // the walk: heel to toe, every print where a foot has stood
    const g = gang16(t, s);
    abdruecke(c, g.spur);
    // the light goes round once while you look to both sides
    const rund = lin(lo - 0.05, fi - 0.02, t);
    licht16(c, g.x, Math.PI + 2 * Math.PI * s2(rund));
    if (knack > 0 && t < tr + 1.1) for (let i = 0; i < 9; i += 1) { const u = lin(tr + 0.36, tr + 0.92, t); const w = i * 0.7 + 0.3; form(c, limb([[bx + 74 + Math.cos(w) * (60 + 110 * u), 600 + Math.sin(w) * (40 + 96 * u)], [bx + 74 + Math.cos(w) * (78 + 130 * u), 600 + Math.sin(w) * (54 + 112 * u)]], [4.6 * (1 - u), 1.5 * (1 - u)]), '#ffe9b8'); }
    duGeht(c, g.x, 540 + 5 * Math.sin(g.steps * Math.PI), { sock: g.fuss[0], shoe: g.fuss[1], hebt: g.hebt, t, kopf: 1.2 * Math.sin(2 * Math.PI * rund) * Math.sin(Math.PI * rund) ** 0.5 + 0.12 * Math.sin(t * 1.3) * (1 - Math.sin(Math.PI * rund)), schwung: 0.2 * Math.sin(g.steps * Math.PI) });
  }, { s: zoom16(t, s), px: 900, py: 560 });
}

// ── 4.17 · a step as large as a block. Light: only what the city and the print give ──
const HOR = 262;
const grundriss = (X, Z, h = 0) => { const k = 560 / Z; return [960 + X * k, HOR + k * (1.02 - h)]; };
const PRINT = { X: 0.6, Z: 1.5, lang: 2.05, phi: 0.72 };
/** A place on the giant sole: along −0.5 … 0.5 from heel to toe, across, h = how high it still is above the ground */
const sohle = (along, across, h = 0) => { const { X, Z, lang, phi } = PRINT; return grundriss(X + (along * Math.cos(phi) + across * Math.sin(phi)) * lang, Z + (along * Math.sin(phi) - across * Math.cos(phi)) * lang, h); };
const SOHLE_VORN = [[-17, -11], [-4, -12], [14, -19], [33, -18.5], [46, -9], [50, 2], [45, 13], [30, 19], [12, 17.5], [-4, 11], [-17, 10]];
const SOHLE_FERSE = [[-50, 0], [-46, -11], [-35, -14], [-23, -12.5], [-22, 0], [-23, 11.5], [-35, 14], [-46, 11]];
/** Outline of the giant print on the ground of the city, as large as a block of houses */
const riesenForm = (c, h = 0) => { for (const teil of [SOHLE_VORN, SOHLE_FERSE]) blob(c, teil.map(([x, y]) => sohle(x / 100, y / 100, h))); };
/** The tread, far too regular: angles in front, bars at the heel */
const riesenProfil = (c, colour, h = 0) => {
  for (let i = 0; i < 9; i += 1) { const x = -0.12 + i * 0.068; const b = [0.075, 0.1, 0.135, 0.15, 0.155, 0.155, 0.145, 0.12, 0.07][i]; form(c, [[x - 0.02, -b], [x + 0.026, 0], [x - 0.02, b], [x + 0.006, b], [x + 0.052, 0], [x + 0.006, -b]].map(([u, v]) => sohle(u, v, h)), colour); }
  for (let i = 0; i < 4; i += 1) { const x = -0.45 + i * 0.056; const b = [0.085, 0.11, 0.115, 0.105][i]; form(c, [[x, -b], [x + 0.026, -b], [x + 0.026, b], [x, b]].map(([u, v]) => sohle(u, v, h)), colour); }
};
const unterSohle = (X, Z) => { // how deep a place lies under the sole: > 0 = in it, about in units of the ground
  const { lang, phi } = PRINT;
  const [dx, dz] = [X - PRINT.X, Z - PRINT.Z];
  const along = (dx * Math.cos(phi) + dz * Math.sin(phi)) / lang;
  const across = Math.abs(dx * Math.sin(phi) - dz * Math.cos(phi)) / lang;
  const breit = along > 0.05 ? 0.2 : along > -0.18 ? 0.13 : 0.15;
  return Math.min(breit - across, 0.52 - Math.abs(along)) * lang;
};
const huegel = (q) => { q.moveTo(-100, HOR + 4); blob(q, [[-100, HOR - 14], [300, HOR - 34], [700, HOR - 12], [1100, HOR - 22], [1500, HOR - 40], [2020, HOR - 10]], { close: false, move: false }); q.lineTo(2020, HOR + 4); q.closePath(); };
/** The city at night. platt: the step has been taken, the houses under it are gone and the ground shines */
const stadtNacht = (platt = false) => art(`s4 stadt nacht ${platt}`, W + 200, H + 200, (c) => {
  c.translate(100, 100);
  c.drawImage(memo('s4 stadt himmel', () => plate(W + 200, 480, (x, y) => 0.12 + 0.6 * (y / 380) ** 2 + 0.1 * Math.exp(-(((x - 1180) / 420) ** 2)), [[0, '#070b28'], [0.4, '#16205c'], [0.75, '#3a4f9a'], [1, '#7f9ad0']], { seed: 170 })), -100, -100);
  const r = prng(171);
  for (let i = 0; i < 90; i += 1) form(c, circlePts(r() * W, r() * 200, 0.8 + r() * 1.4, 8), rgba('#e6ecff', 0.4 + 0.5 * r()));
  form(c, huegel, '#0c1240');
  c.drawImage(memo('s4 stadt boden', () => plate(W + 200, 940, (x, y) => 0.7 - 0.5 * (y / 700) + 0.1 * Math.exp(-((Math.hypot(x - 1180, y - 300) / 500) ** 2)), [[0, '#080a2a'], [0.5, '#141a50'], [1, '#3f55a4']], { seed: 172 })), -100, HOR);
  if (platt) {
    const [gx, gy] = sohle(0, 0);
    halo(c, gx, gy, 620, '#3fb4ee', 0.8, { flat: 0.6 });
    c.save(); c.translate(0, -15); form(c, (q) => riesenForm(q), '#04082a', sh(0, gy - 200, 0, gy + 200, '#1a5a94', 0.6)); c.restore(); // it is pressed in: the far wall of the hole
    form(c, (q) => riesenForm(q), '#34b9ea', sh(0, gy - 190, 0, gy + 160, '#dcfbff', 0.95), orb(gx, gy, 300, '#ffffff', 0.35));
    fenster(c, (q) => riesenForm(q), (q) => riesenProfil(q, '#0e5f9e'));
    form(c, (q) => riesenForm(q), null, sh(0, sohle(-0.5, 0)[1] + 60, 0, gy + 40, '#0e5f9e', 0.35));
  }
  const nichts = () => {};
  for (let iz = 15; iz >= 0; iz -= 1) for (let ix = -22; ix <= 22; ix += 1) {
    const [Z, X] = [0.74 + iz * 0.42 + iz * iz * 0.03, ix * 0.4 + 0.06];
    const [w, d] = [0.3, 0.3 + iz * 0.03];
    const p = grundriss(X, Z);
    if (p[0] < -260 || p[0] > 2180) continue;
    const high = (0.05 + r() * 0.16) * (560 / Z);
    const tief = platt ? Math.max(...[[0, 0], [w, 0], [0, d], [w, d], [w / 2, d / 2], [w / 2, 0], [w / 2, d], [0, d / 2], [w, d / 2]].map(([a, b]) => unterSohle(X + a, Z + b))) : -9;
    const F = tief > 0 ? nichts : form; // the same city: what is under the step is counted but not drawn
    const nah = platt ? clamp(1 + tief / 0.7) : 0; // light of the print on the houses round it
    const [A, B, C, D] = [grundriss(X, Z), grundriss(X + w, Z), grundriss(X + w, Z + d), grundriss(X, Z + d)];
    const up = ([x, y], f = 1) => [x, y - high * f];
    const back = Z / (Z + d);
    const base = mixHex(['#1c2464', '#232a70', '#1a1f58', '#2a2a6c'][Math.floor(r() * 4)], '#2a7ab4', 0.35 * nah);
    F(c, [A, B, up(B), up(A)], base, sh(0, A[1], 0, up(A)[1], '#0a0d34', 0.5));
    if (X + w < 0) F(c, [B, C, up(C, back), up(B)], mixHex(base, '#0a0d34', 0.4)); else if (X > 0) F(c, [A, D, up(D, back), up(A)], mixHex(base, '#4a5ab0', 0.3));
    F(c, [up(A), up(B), up(C, back), up(D, back)], mixHex(base, nah > 0.05 ? '#8fe6ff' : '#6f86d8', 0.35 + 0.1 * nah), sh(0, up(D)[1], 0, up(A)[1], '#a9bff4', 0.3));
    const nw = Math.max(2, Math.round((B[0] - A[0]) / 15));
    const nh = Math.max(1, Math.round(high / 15));
    for (let i = 0; i < nw; i += 1) for (let j = 0; j < nh; j += 1) if (r() < 0.4) F(c, poly(A[0] + ((i + 0.3) / nw) * (B[0] - A[0]), up(A)[1] + ((j + 0.3) / nh) * high, Math.max(1.4, ((B[0] - A[0]) / nw) * 0.42), Math.max(1.4, (high / nh) * 0.42)), r() < 0.75 ? '#ffd48a' : '#fff0c8');
  }
});
// your walk in this picture: a thread of boards. You stand at knot 26
const KNOTEN = memo('s4 weg 17', () => Array.from({ length: 29 }, (_, i) => { const Z = 0.62 + i * 0.034; return [...grundriss(-1.0 + i * 0.0135 + 0.03 * Math.sin(i * 0.5), Z), 560 / Z]; }));
const DU17 = KNOTEN[26];
/** Board b of the walk: back left, front left, front right, back right */
const wegBrett = (b) => { const [[x, y, k], [nx, ny, nk]] = [KNOTEN[b], KNOTEN[b + 1]]; const w = 0.045; return [[x - k * w, y], [nx - nk * w, ny + 3], [nx + nk * w, ny + 3], [x + k * w, y - 1]]; };
const wegTon = (b) => (b % 2 ? '#e0a860' : '#f0c27c');
const zoom17 = (t, s) => { const a = s.r('4.17'); return 1.06 - 0.06 * s2(lin(a, a + 3, t)); };
const landet17 = (s) => [wann(s, 'superintelligence take') + 0.62, wann(s, 'small steps', 1) + 0.0]; // the first step, the second one
/** The city, the light behind the horizon, the great step. No walk, no you */
const stadt17 = (c, t, s) => {
  const [f1, f2] = landet17(s);
  const [liegt, hebtAb] = [s2(lin(f1 - 0.02, f1 + 0.09, t)), s2(lin(f1 + 0.08, f1 + 0.22, t))]; // the city lights up round the sole, then the sole is gone and its print stays
  if (liegt < 1) c.drawImage(stadtNacht(false), -100, -100);
  if (liegt > 0) { c.save(); c.globalAlpha *= liegt; c.drawImage(stadtNacht(true), -100, -100); c.restore(); }
  // the second one is already behind the horizon
  const far = lin(f2 - 0.04, f2 + 0.14, t);
  if (far > 0) {
    const glow2 = far * (0.72 + 0.28 * Math.exp(-(t - f2) * 2.4));
    fenster(c, poly(-80, -80, W + 160, HOR + 78), (q) => {
      halo(q, 1560, HOR - 6, 470, '#7fe6ff', 0.95 * glow2, { flat: 0.5 });
      halo(q, 1560, HOR - 10, 150, '#a9f0ff', 0.75 * glow2, { flat: 1.7 });
      halo(q, 1560, HOR - 18, 150, '#f2ffff', 0.95 * glow2, { flat: 0.36 });
      fenster(q, (m) => { m.rect(1100, -80, 960, HOR + 79); }, (m) => form(m, huegel, '#0c1240'));
    });
    form(c, limb([[1240, HOR - 27], [1400, HOR - 37], [1500, HOR - 40], [1620, HOR - 38], [1760, HOR - 29], [1900, HOR - 18]], [1, 3, 4, 4, 3, 1]), rgba('#c9f6ff', glow2));
  }
  // the first one: a sole comes down on the houses
  const faellt = lin(f1 - 0.3, f1, t);
  if (faellt > 0 && hebtAb < 1) {
    c.save(); c.globalAlpha *= 1 - hebtAb;
    form(c, (q) => riesenForm(q), rgba('#02041a', 0.75 * faellt ** 2));
    const h = 2.3 * (1 - faellt ** 1.7) + 0.02;
    form(c, (q) => riesenForm(q, h + 0.07), '#0d5a96');
    const [oben, unten] = [sohle(0.4, 0, h)[1], sohle(-0.4, 0, h)[1]];
    form(c, (q) => riesenForm(q, h), '#34b9ea', sh(0, oben, 0, unten, '#dcfbff', 0.8));
    fenster(c, (q) => riesenForm(q, h), (q) => riesenProfil(q, '#0e5f9e', h));
    c.restore();
  }
  if (liegt > 0) {
    const [gx, gy] = sohle(0, 0);
    const blitz = Math.exp(-Math.max(0, t - f1) * 5) * liegt;
    halo(c, gx, gy, 560, '#5fd8ff', liegt * (0.3 + 0.06 * Math.sin(t * 2.6)) + 0.6 * blitz, { flat: 0.6 });
    // light runs over the roofs, away from it
    const lauf = lin(f1, f1 + 1.1, t);
    if (lauf < 1) for (const d of [0, 0.14]) {
      const v = clamp(lauf - d) / (1 - d);
      if (v <= 0) continue;
      const R = 0.9 + 3.6 * v ** 0.8;
      const pts = Array.from({ length: 73 }, (_, i) => { const w = (i / 72) * 2 * Math.PI; return [PRINT.X + R * Math.cos(w), PRINT.Z + R * Math.sin(w)]; }).filter(([, Z]) => Z > 0.5).map(([X, Z]) => [...grundriss(X, Z, 0.1), Math.min(16, 9 / Z)]);
      const start = pts.findIndex((q, i) => i > 0 && Math.hypot(q[0] - pts[i - 1][0], q[1] - pts[i - 1][1]) > 900);
      const line = start > 0 ? [...pts.slice(start), ...pts.slice(0, start)] : pts;
      form(c, limb(line.map(([x, y]) => [x, y]), line.map((q) => q[2] * (1 - v) + 0.5)), rgba('#c9f6ff', 0.75 * (1 - v) * lin(0, 0.12, v)));
    }
  }
};
/** Your walk: a thread of boards */
const weg17 = (c) => {
  for (let b = 0; b < 28; b += 1) {
    const q = wegBrett(b);
    form(c, q.map(([x, y]) => [x + 8, y + 9]), rgba('#05071e', 0.5));
    form(c, q, wegTon(b), sh(q[0][0], 0, q[3][0], 0, '#fff0c4', 0.5));
  }
};
const du17 = (c, t, s) => {
  const [f1] = landet17(s);
  const [x, y] = DU17;
  const schau = s2(lin(f1 + 0.02, f1 + 0.42, t));
  const hopst = 13 * Math.sin(Math.PI * lin(f1 + 0.02, f1 + 0.28, t)); // the ground gives him a push
  halo(c, x, y - 30, 150, '#ffd58a', 0.8);
  personF(c, x, y + 4 - hopst, 78, { ...WHO.you, back: 1, t, l: 1, r: mix(0.4, 1, s2(lin(f1, f1 + 0.12, t))), turn: 0.5 * schau, away: 1 - 0.5 * schau });
};
export function riesenSchritt(ctx, t, s) {
  const [f1, f2] = landet17(s);
  const bebt = (f, k) => (t > f ? k * Math.exp(-(t - f) * 5) * Math.sin((t - f) * 40) : 0);
  bild(ctx, (c) => { stadt17(c, t, s); weg17(c); du17(c, t, s); }, { y: bebt(f1, 11) + bebt(f2, 3), s: zoom17(t, s), px: 900, py: 500 });
}
/** Way 4.16 → 4.17: the camera goes straight up. The day shrinks to a circle of light round you, the night lights a city, and the walk is a thread in it */
const nachtRing = () => memo('s4 nacht ring', () => plate(1000, 1000, (x, y) => Math.hypot(x - 500, y - 500) / 500, [[0, '#0c123c', 0], [0.34, '#0c123c', 0], [0.96, '#0c123c', 1], [1, '#0c123c', 1]], { seed: 173, grain: 0.4 }));
export const hochHinaus = { k: 'fn', lead: 0.45, dur: 1.1, fn(ctx, u, before, after, t, s) {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const [z0, z1] = [zoom16(t, s), zoom17(t, s)];
  const A = ([x, y]) => [900 + (x - 900) * z0, 560 + (y - 560) * z0];
  const B = ([x, y]) => [900 + (x - 900) * z1, 500 + (y - 500) * z1];
  const [P0, P1] = [A([STOP, 540]), B(DU17)];
  const [S0, S1] = [(REIHE.y1 - REIHE.y0) * z0, 2 * 0.045 * DU17[2] * z1]; // how long a board is in the one picture and in the other
  const E = mix(s2(u), q4(u), 0.3);
  const S = Math.exp(mix(Math.log(S0), Math.log(S1), E));
  const P = [mix(P0[0], P1[0], E), mix(P0[1], P1[1], E)];
  const DREH = -0.68; // the walk ran to the right, now it runs up and away
  const a = s2(lin(0.05, 0.62, u));
  const kippt = s2(lin(0.3, 0.92, u)); // from straight above to the view over the roofs
  const dreh = ([x, y], w) => [x * Math.cos(w) - y * Math.sin(w), x * Math.sin(w) + y * Math.cos(w)];
  const imTeich = (draw) => scaled(ctx, P[0], P[1], S / S0, (c) => { c.translate(-P0[0], -P0[1]); bild(c, draw, { s: z0, px: 900, py: 560 }); }, DREH * a);
  form(ctx, ALL, '#0c123c');
  // the pond in daylight, smaller and smaller
  const R = Math.exp(mix(Math.log(3300), Math.log(70), s2(lin(0, 0.58, u))));
  if (u < 0.56) {
    imTeich((c) => { // round it the same water again, mirrored: strips of leaves above and below, all of it to the left and right
      const b = teichBild();
      for (const seite of [-1, 0, 1]) {
        c.save();
        if (seite) { c.translate(seite < 0 ? -200 : 2 * W + 200, 0); c.scale(-1, 1); }
        c.drawImage(b, -100, -100);
        for (const [y, aus, um] of [[-430, 0, true], [-760, 0, false], [1180, 950, true], [1510, 950, false]]) { c.save(); c.translate(0, um ? y + 330 : y); if (um) c.scale(1, -1); c.drawImage(b, 0, aus, W + 200, 330, -100, 0, W + 200, 330); c.restore(); }
        c.restore();
      }
      dielenSchatten(c, 1 - s2(lin(0.2, 0.4, u)));
    });
    ctx.drawImage(nachtRing(), P[0] - R, P[1] - R, 2 * R, 2 * R);
    for (const [x0, y0, x1, y1] of [[-20, -20, W + 20, P[1] - R + 1], [-20, P[1] + R - 1, W + 20, H + 20], [-20, P[1] - R, P[0] - R + 1, P[1] + R], [P[0] + R - 1, P[1] - R, W + 20, P[1] + R]]) if (x1 > x0 && y1 > y0) form(ctx, [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], '#0c123c');
  }
  // the lights of the city come up
  const stadt = s2(lin(0.28, 0.68, u));
  if (stadt > 0) scaled(ctx, P[0], P[1], S / S1, (c) => { c.globalAlpha *= stadt; c.translate(-P1[0], -P1[1]); bild(c, (q) => stadt17(q, t, s), { s: z1, px: 900, py: 500 }); }, -DREH * (1 - a));
  // the walk itself, board by board
  const klein = lin(Math.log(300), Math.log(110), Math.log(S));
  const quads = [];
  for (let b = 0; b < 28; b += 1) {
    const j = b - 18;
    const [o0, o1, u1, u0] = dielePlatz(j).map(A).map(([x, y]) => dreh([(x - P0[0]) / S0, (y - P0[1]) / S0], DREH * a));
    const neu = wegBrett(b).map(B).map(([x, y]) => dreh([(x - P1[0]) / S1, (y - P1[1]) / S1], -DREH * (1 - a)));
    quads.push([b, j, [o0, o1, u1, u0].map(([x, y], i) => [P[0] + S * mix(x, neu[i][0], kippt), P[1] + S * mix(y, neu[i][1], kippt)])]);
  }
  const da = quads.filter(([, , q]) => q.some(([x, y]) => x > -60 && x < W + 60 && y > -60 && y < H + 60));
  const wirft = 0.5 * kippt;
  for (const [b, j, q] of da) {
    if (wirft > 0.02) form(ctx, q.map(([x, y]) => [x + 8 * z1, y + 9 * z1]), rgba('#05071e', wirft));
    const ton = j === KNACKS ? NEUES.tone : ['#d9a35e', '#ffe9b8', '#7a4a2c'];
    if (S > 110) brett(ctx, [q[3], q[0], q[1], q[2]], { seed: j === KNACKS ? NEUES.seed : 80 + j, licht: 0.55, tone: [farbe(ton[0], wegTon(b), klein), ton[1], ton[2]] });
    else form(ctx, q, wegTon(b), sh(q[0][0], q[0][1], q[3][0], q[3][1], '#fff0c4', 0.5));
  }
  const spur = 1 - s2(lin(0.12, 0.36, u));
  if (spur > 0) imTeich((c) => { abdruecke(c, gang16(t, s).spur, spur); licht16(c, STOP, Math.PI, 1 - s2(lin(0, 0.3, u))); });
  // you, from above and then from behind
  const steht = s2(lin(0.5, 0.95, u));
  const licht = s2(lin(0.3, 0.9, u));
  if (licht > 0) halo(ctx, P[0], P[1] - 30 * z1 * licht, 150 * z1 * mix(1.5, 1, licht), '#ffd58a', 0.8 * licht);
  if (S > 104) scaled(ctx, P[0], P[1], (S / S0) * z0, (c) => duGeht(c, 0, 0, { sock: 0, shoe: 0, t, kopf: 0.12 * Math.sin(t * 1.3) }), mix(0, -Math.PI / 2, s2(lin(0.05, 0.5, u))));
  else {
    const h = S * mix(1.62, 78 / (2 * 0.045 * DU17[2]), steht);
    const platt = mix(0.34, 1, steht);
    ctx.save(); ctx.translate(P[0], P[1] + mix(0.5 * platt * h, 4 * z1, steht)); ctx.scale(1, platt); personF(ctx, 0, 0, h, { ...WHO.you, back: 1, t, l: 1, r: 0.4, turn: 0, away: 1 }); ctx.restore();
  }
  if (u < 0.1) scaled(ctx, P[0], P[1], S / S0, (c) => { c.globalAlpha *= 1 - s2(u / 0.1); c.translate(-P0[0], -P0[1]); before(c); }, DREH * a); // the same picture as below, only its grain is the old one
} };

// ── 4.18, 4.19 · a century between two marks (WOW) ──
const MARKE = { unten: 770, oben: 430 };
const makroHolz = () => holz('s4 makro', 2040, 1240, { tone: 'lampe', knots: [[0.86, 0.2, 0.5], [0.1, 0.9, 0.4]] });
function makro(ctx, t, s) {
  const a = s.r('4.18');
  ctx.drawImage(makroHolz(), -60, -60, W + 120, H + 160);
  form(ctx, ALL, null, sh(-60, 0, 700, 300, '#ffe9b0', 0.4), sh(W + 60, H, 1100, 500, '#2a1230', 0.6));
  strich(ctx, 330, MARKE.unten, 1180, { thick: 13, seed: 3, label: 'MAY 3', size: 96 });
  const u = 0.06 + 0.02 * lin(a, a + 3, t);
  strich(ctx, 560, MARKE.oben, 950, { u, thick: 13, seed: 5 });
  const hebt = s2(lin(wann(s, 'cover') - 0.3, wann(s, 'cover') + 0.5, t)); // the hand waits, and is out of the way when we get there
  stiftHand12(ctx, 560 + 950 * u + 20 * hebt, MARKE.oben - 4 + 1.5 * Math.sin(t * 2.4) - 90 * hebt);
}
const stiftHand12 = (ctx, x, y) => S2.stiftHand(ctx, x, y, 620);
const SCHICHT = [ // foot of the layer, height of what stands on it, colours: ground, things, light, dark
  { y: 1016, tone: ['#8a4f2c', '#b5703a', '#ffe2a0', '#4a2422'], kind: 'dampf' },
  { y: 858, tone: ['#8f5444', '#b8715a', '#ffdcae', '#4a2638'], kind: 'tram' },
  { y: 706, tone: ['#7f4f68', '#a56f86', '#ffd9c4', '#3a2348'], kind: 'hoch' },
  { y: 560, tone: ['#5f5488', '#8579b0', '#f0dcf4', '#2a2558'], kind: 'glas' },
  { y: 420, tone: ['#40649c', '#6590c4', '#dcf2ff', '#1c2f68'], kind: 'kuppel' },
  { y: 288, tone: ['#2f8fb4', '#5fc4dc', '#effeff', '#155078'], kind: 'licht' },
];
const schichtBild = (k) => art(`s4 schicht ${k}`, 2200, 330, (c) => { // foot at y = 300
  const { tone: [boden, ding, lit, dark], kind } = SCHICHT[k];
  const r = prng(180 + k);
  c.translate(100, 300);
  const box = (x, w, h, col = ding) => form(c, poly(x, -h, w, h + 4), mixHex(col, dark, r() * 0.35), sh(x - 4, 0, x + w * 0.9, 0, lit, 0.7), sh(x + w + 6, 0, x + w * 0.4, 0, dark, 0.55));
  const fens = (x, w, h, stepX = 18, stepY = 22) => { for (let i = 0; i * stepX < w - 14; i += 1) for (let j = 0; j * stepY < h - 20; j += 1) if (r() < 0.55) form(c, poly(x + 8 + i * stepX, -h + 12 + j * stepY, 8, 10), lit); };
  form(c, (q) => { q.moveTo(-100, 4); for (let i = 0; i <= 46; i += 1) q.lineTo(-100 + i * 48, -46 - 54 * r()); q.lineTo(2110, 4); q.closePath(); }, mixHex(ding, dark, 0.45), sh(0, -120, 0, 0, lit, 0.25));
  let x = -90;
  while (x < 2060) {
    if (kind === 'dampf') { const w = 90 + r() * 90; const h = 60 + r() * 34; box(x, w, h); for (let i = 0; i < 3; i += 1) form(c, [[x + (i * w) / 3, -h], [x + (i * w) / 3, -h - 24], [x + ((i + 1) * w) / 3, -h]], mixHex(ding, dark, 0.3), sh(x, 0, x + w, 0, lit, 0.5)); fens(x, w, h - 14); if (r() < 0.7) { const cx = x + w * 0.7; form(c, [[cx - 12, -h], [cx - 8, -h - 104], [cx + 8, -h - 104], [cx + 12, -h]], mixHex(ding, dark, 0.2), sh(cx - 14, 0, cx + 8, 0, lit, 0.8)); } x += w + 14; }
    else if (kind === 'tram') { const w = 62 + r() * 30; const h = 96 + r() * 44; box(x, w, h); form(c, [[x - 4, -h], [x + w * 0.2, -h - 26], [x + w * 0.8, -h - 26], [x + w + 4, -h]], mixHex(ding, dark, 0.45), sh(x, 0, x + w, 0, lit, 0.5)); fens(x, w, h, 20, 30); x += w + (r() < 0.3 ? 40 : 3); }
    else if (kind === 'hoch') { const w = 58 + r() * 44; const h = 90 + r() * 130; box(x, w, h); fens(x, w, h, 15, 17); if (r() < 0.4) form(c, poly(x + w / 2 - 2, -h - 34, 4, 36), dark); x += w + 10; }
    else if (kind === 'glas') { const w = 46 + r() * 50; const h = 110 + r() * 130; form(c, [[x, 0], [x, -h + 30], [x + w, -h], [x + w, 0]], mixHex(ding, lit, r() * 0.35), sh(x, -h, x + w, 0, lit, 0.7), sh(x + w, 0, x + w * 0.4, 0, dark, 0.4)); for (let j = 1; j < 9; j += 1) form(c, poly(x, -h + 30 + j * 24, w, 2), rgba(dark, 0.3)); x += w + 16; }
    else if (kind === 'kuppel') { const w = 120 + r() * 150; const h = w * 0.55; form(c, (q) => { q.moveTo(x, 2); q.ellipse(x + w / 2, 0, w / 2, h, 0, Math.PI, 0); q.closePath(); }, mixHex(ding, lit, 0.2), orb(x + w * 0.3, -h * 0.7, w * 0.5, lit, 0.85), sh(x + w, 0, x + w * 0.5, 0, dark, 0.35)); for (let m = 0; m < 7; m += 1) form(c, circlePts(x + w * (0.2 + m * 0.1), -8 - r() * 20, 13 + r() * 8, 16), '#3f9a7a', orb(x + w * (0.2 + m * 0.1) - 4, -26, 14, '#e6ffc4', 0.7)); for (const v of [0.25, 0.5, 0.75]) form(c, limb([[x + w * v, 0], [x + w * (0.5 + (v - 0.5) * 0.7), -h * 0.7], [x + w / 2, -h]], [1.6, 1.6]), rgba(lit, 0.8)); x += w + 24; }
    else { const w = 130 + r() * 170; const h = 70 + r() * 80; const bow = (f) => Array.from({ length: 17 }, (_, i) => { const a = Math.PI * (1 - i / 16); return [x + w / 2 + Math.cos(a) * w * 0.5 * f, -Math.sin(a) * h * f]; }); form(c, limb(bow(1), [5, 7, 5]), lit, sh(0, 0, 0, -h, '#ffffff', 0.7)); form(c, limb(bow(0.72), [2, 3, 2]), rgba(lit, 0.75)); form(c, circlePts(x + w / 2, -h - 16, 9, 24), '#ffffff'); if (r() < 0.6) form(c, limb([[x + w + 12, 0], [x + w + 12, -90 - r() * 90]], [6, 1]), lit); x += w * 0.86; }
  }
  form(c, poly(-100, 0, 2200, 30), boden, sh(0, 0, 0, 20, lit, 0.55), sh(0, 34, 0, 10, dark, 0.6));
});
const RISS = [[770, 1130], [812, 1020], [780, 960], [858, 880], [832, 800], [912, 716], [884, 640], [972, 566], [950, 500], [1046, 424], [1020, 352], [1112, 276], [1090, 210], [1168, 120], [1150, 60], [1196, -40]];
const RISSLINIE = memo('s4 riss', () => { const r = prng(33); const out = []; for (let i = 0; i < RISS.length - 1; i += 1) for (let k = 0; k < 4; k += 1) out.push([mix(RISS[i][0], RISS[i + 1][0], k / 4) + (r() - 0.5) * 22, mix(RISS[i][1], RISS[i + 1][1], k / 4) + (r() - 0.5) * 10]); return [...out, RISS.at(-1)]; });
const rissBei = (y) => { let best = RISS[0]; for (const p of RISS) if (Math.abs(p[1] - y) < Math.abs(best[1] - y)) best = p; return best[0]; };
/** The layers bow like the rings of a tree */
const bogen = (x) => 34 * ((x - 960) / 960) ** 2;
const kommt = (s) => { const c = wann(s, 'century'); return [c - 1.3, c - 0.28, c + 0.42, c + 0.84, c + 1.16, c + 1.4]; };
/** The gap between the two marks fills the picture when the camera has come so much closer. MITTE18 = the height that stays where it is */
const NAEHER = H / (MARKE.unten - MARKE.oben);
const MITTE18 = (MARKE.oben * NAEHER) / (NAEHER - 1);
/** 4.18, 4.19: two marks on the post, and in the gap between them a century grows on the lower one while the camera comes closer */
export function zwischenDenStrichen(ctx, t, s) {
  const cr = wann(s, 'breaks');
  const cover = wann(s, 'cover');
  const z = 1.0 + 0.03 * s2(lin(wann(s, 'century'), s.r('4.20'), t));
  const riss = s2(lin(cr - 0.05, cr + 1.15, t));
  const fahrt = s2(lin(cover - 0.78, cover + 0.86, t));
  const q = Math.exp(Math.log(NAEHER) * fahrt); // the camera
  const e = q / NAEHER; // size of the century
  const holzDa = 1 - s2(lin(cover + 0.74, cover + 1.75, t)); // the wood behind it turns to sky
  const [xl, xr] = [960 - 1000 / e, 960 + 1000 / e]; // so much of it is in the picture
  bild(ctx, (alles) => {
    const nah = (draw) => scaled(alles, 960 * (1 - q), MITTE18 * (1 - q), q, draw);
    if (holzDa >= 1) nah((c) => makro(c, t, s));
    scaled(alles, 960 * (1 - e), MARKE.oben * q + MITTE18 * (1 - q), e, (c) => {
    if (holzDa < 1) {
      c.drawImage(memo('s4 jahr grund', () => plate(W + 200, H + 200, (x, y) => 0.95 - 0.75 * (y / 1280) + 0.22 * Math.exp(-((Math.hypot(x - 400, y - 1000) / 500) ** 2)), [[0, '#5a2c24'], [0.25, '#a8643a'], [0.45, '#9a6a80'], [0.65, '#5f78b4'], [0.85, '#4fb4d4'], [1, '#c9f6ff']], { seed: 190 })), -100, -100);
      if (holzDa > 0) { c.save(); c.globalAlpha *= holzDa; scaled(c, 960 * (1 - NAEHER), -MARKE.oben * NAEHER, NAEHER, (m) => makro(m, t, s)); c.restore(); }
    }
    halo(c, 1240, 230, 620, '#ffffff', 0.32 * (1 - holzDa));
    const [weitL, weitR] = [Math.max(xl - 40, 960 - 1965), Math.min(xr + 40, 960 + 1715)]; // as long as the mark is
    c.beginPath(); c.rect(weitL, -4000, weitR - weitL, 4000 + H + (e > 0.999 ? 200 : 0)); c.clip(); // nothing grows below the lower mark
    const tagt = s2(lin(kommt(s)[0], kommt(s)[0] + 1.1, t)) * holzDa; // a morning over the first roofs, they stand dark against it
    if (tagt > 0) halo(c, 835, 1040, 2050, '#ffeec4', 0.85 * tagt, { flat: 0.3 });
    kommt(s).map((from, k) => [from, k]).reverse().forEach(([from, k]) => {
      const u = lin(from, from + mix(0.5, 0.24, k / 5), t);
      if (u <= 0) return;
      // it comes up in the middle first and runs along the mark to both sides
      const steigt = (x) => { const v = lin(from, from + mix(0.5, 0.24, k / 5), t - Math.max(0, Math.abs(x - 960) - 260) / (k ? 6000 : 2700)); return v <= 0 ? 0 : 1 + 2.1 * (v - 1) ** 3 + 1.1 * (v - 1) ** 2; };
      const [tief, biegt] = [k ? 260 : 330, (q - 1) / (NAEHER - 1)];
      const lage = (x) => biegt * bogen(x) + (1 - steigt(x)) * tief;
      const up = steigt(960);
      const { y } = SCHICHT[k];
      // where the crack passes, the layer slips
      const p = lin(k / 6 - 0.02, k / 6 + 0.12, riss);
      const dx = (k % 2 ? 1 : -1) * 15 * p + 3 * p * Math.sin(t * 40) * Math.exp(-Math.max(0, t - cr - k * 0.19) * 5);
      const [bildK, gx] = [schichtBild(k), Math.round(rissBei(y - 60))];
      const [i0, i1] = [Math.floor((xl + 100) / 110), Math.ceil((xr + 100) / 110)];
      const cuts = [...Array.from({ length: i1 - i0 + 1 }, (_, i) => -100 + (i0 + i) * 110), gx].sort((m, n) => m - n).filter((x) => steigt(x) > 0 || steigt(x + 110) > 0 || steigt(x - 110) > 0);
      if (cuts.length < 2) return;
      form(c, [...cuts.map((x) => [x, y - 210 + lage(x)]), [cuts.at(-1), y + 30], [cuts[0], y + 30]], null, sh(0, y + 20, 0, y - 200, SCHICHT[k].tone[2], 0.42 * up)); // haze between the years
      for (let i = 0; i < cuts.length - 1; i += 1) { // bent in strips, and broken where the crack runs
        const [x0, x1] = [cuts[i], cuts[i + 1]];
        if (x1 - x0 < 1) continue;
        const [y0, y1] = [lage(x0), lage(x1)];
        const fall = x0 >= gx ? 17 * p : 0;
        const over = i < cuts.length - 2 && cuts[i + 1] !== gx ? 1 : 0;
        const feld = Math.floor((x0 + 100 + 0.5) / 2200); // left and right of the picture the same town again, mirrored
        const start = x0 + 100 - 2200 * feld;
        const wide = x1 - x0 + over;
        c.save(); c.transform(1, (y1 - y0) / (x1 - x0), 0, 1, x0 + (x0 >= gx ? dx * 0.4 : -dx * 0.2), y - 300 + y0 + fall);
        if (feld % 2) { c.translate(wide, 0); c.scale(-1, 1); }
        c.drawImage(bildK, ((feld % 2 ? Math.max(0, 2200 - start - wide) : start) / 2200) * bildK.width, 0, (wide / 2200) * bildK.width, bildK.height, 0, 0, wide, 330);
        c.restore();
      }
      if (k === 0 && e < 0.999) form(c, [...cuts.map((x) => [x, y + 24 + lage(x)]), [cuts.at(-1), H + 420], [cuts[0], H + 420]], '#7a4226', sh(0, y + 20, 0, H, '#4a2422', 0.7)); // the ground down to the mark
      // what moves on it
      const go = (t - from) * 1;
      if (k === 0) { const x = -300 + ((go * 210 + 900) % 2700); zug18(c, x, y - 2 + lage(x), t); }
      if (u < 1) return;
      if (k === 1) for (const x0 of [300, 1400]) { const x = ((x0 + go * 260) % 2300) - 200; c.save(); c.translate(0, bogen(x + 60)); form(c, (q) => q.roundRect(x, y - 52, 130, 48, 8), '#d9b26a', sh(x, y - 52, x + 100, y, '#fff6d0', 0.6)); for (let i = 0; i < 4; i += 1) form(c, poly(x + 12 + i * 29, y - 42, 20, 18), '#5a3048'); form(c, limb([[x + 60, y - 52], [x + 84, y - 84]], [2, 2]), '#4a2638'); c.restore(); }
      if (k === 2) for (let i = 0; i < 12; i += 1) form(c, circlePts(((i * 190 + go * 380) % 2200) - 100, y - 8 + bogen(((i * 190 + go * 380) % 2200) - 100), 6, 12), i % 2 ? '#fff0c4' : '#ffb48a');
      if (k === 3) for (let i = 0; i < 7; i += 1) { const x = ((i * 330 - go * 460) % 2310 + 2310) % 2310 - 200; form(c, (q) => q.roundRect(x, y - 18 + bogen(x + 55), 110, 11, 5), '#f4eaff'); }
      if (k === 5) for (let i = 0; i < 9; i += 1) { const v = (go * 0.7 + i / 9) % 1; form(c, circlePts(((i * 251 + 90) % 1960), y - 20 - v * 120, 6 * (1 - v), 12), rgba('#ffffff', 0.9 * (1 - v))); }
    });
    // the next mark: an edge of graphite above everything
    const m = lin(wann(s, 'the next') - 0.42, wann(s, 'the next') + 0.12, t);
    if (m > 0) {
      const long = 2080 * s2(m);
      const pts = Array.from({ length: 30 }, (_, i) => [-80 + (i / 29) * long, 96 + 5 * Math.sin(i * 1.9) + 4 * Math.sin(i * 0.7)]);
      form(c, limb(pts, [26, 34, 30, 35, 31, 34, 24]), '#2a2138', sh(0, 60, 0, 110, '#8d84a8', 0.7));
      if (m < 1) { const x = -80 + long; form(c, [[x - 6, 104], [x + 92, -40], [x + 190, -180], [x + 330, -80], [x + 170, 24]], '#efd3a0', sh(x, 0, x + 240, 0, '#fff6dc', 0.6), sh(x + 300, 0, x + 100, 60, '#9a6a3a', 0.5)); form(c, [[x - 10, 110], [x + 40, 34], [x + 84, 62]], '#2a2138', sh(x, 30, x + 50, 90, '#6d6480', 0.6)); }
    }
    if (riss > 0) {
      const n = riss * (RISSLINIE.length - 1);
      const pts = RISSLINIE.slice(0, Math.floor(n) + 1); const i = Math.floor(n); if (i < RISSLINIE.length - 1) pts.push([mix(RISSLINIE[i][0], RISSLINIE[i + 1][0], n - i), mix(RISSLINIE[i][1], RISSLINIE[i + 1][1], n - i)]);
      if (pts.length > 2) {
        const w = (4 + 6 * s2(lin(cr + 1, cr + 2.6, t)));
        const breit = (k) => w * (0.5 + 0.5 * Math.min(1, (pts.length - 1 - k) / 14)) * (0.7 + 0.5 * Math.abs(Math.sin(k * 2.1)));
        const flaeche = (more) => [...pts.map(([x, y], k) => [x - breit(k) - more, y]), ...pts.map(([x, y], k) => [x + breit(k) + more * 2.2, y + more]).reverse()];
        form(c, flaeche(3.2), rgba('#fff4d8', 0.85)); form(c, flaeche(0), '#180f2c');
        for (const [k, dx, dy] of [[9, 74, -34], [21, -86, -30], [33, 92, -44], [44, -70, -36]]) if (pts.length > k + 3) { const [bx, by] = pts[k]; form(c, [[bx - 3, by - 4], [bx + dx * 0.5, by + dy * 0.3], [bx + dx, by + dy], [bx + dx * 0.45, by + dy * 0.3 + 7], [bx + 3, by + 8]], '#180f2c'); }
      }
      const [hx, hy] = pts.at(-1); if (riss < 1) halo(c, hx, hy, 90, '#ffffff', 0.8);
    }
    // you, tiny, have only just begun to turn your head
    const dreh = 0.55 * s2(lin(cr - 0.4, s.r('4.20') + 0.6, t));
    const auf = lin(kommt(s)[0] + 0.12, kommt(s)[0] + 0.62, t);
    const tiefer = 330 * (auf <= 0 ? 1 : -(2.1 * (auf - 1) ** 3 + 1.1 * (auf - 1) ** 2)); // the ground lifts you with it
    if (auf > 0) {
      halo(c, 470, 930 + tiefer, 150, '#3a1a28', 0.62);
      form(c, (m) => m.ellipse(486, 1028 + tiefer, 58, 7, 0, 0, 7), rgba('#2a1428', 0.6));
      personF(c, 470, 1030 + tiefer, 200, { ...WHO.you, t, l: 1, r: 0.6, turn: -0.75 + dreh * 1.0, nod: 0.12 });
    }
    });
    if (holzDa > 0) nah((c) => { c.globalAlpha *= holzDa; strich(c, 330, MARKE.unten, 1180, { thick: 13, seed: 3 }); }); // everything stands on the lower mark
  }, { s: z, px: 700, py: 700 });
}
function zug18(c, x, y, t) { // a steam train, goes right
  const [col, lit, dark] = ['#3a2a40', '#ffd9a0', '#1a1026'];
  for (let i = 0; i < 3; i += 1) { form(c, (q) => q.roundRect(x - 130 - i * 124, y - 50, 114, 40, 5), i % 2 ? '#7a3f4a' : '#5a3a5a', sh(0, y - 50, 0, y - 20, lit, 0.5)); for (let k = 0; k < 4; k += 1) form(c, poly(x - 122 - i * 124 + k * 26, y - 42, 16, 13), '#ffe7a8'); for (const w of [24, 90]) form(c, circlePts(x - 130 - i * 124 + w, y - 8, 10, 18), dark); }
  form(c, (q) => q.roundRect(x, y - 48, 110, 36, 12), col, sh(0, y - 50, 0, y - 24, lit, 0.6)); form(c, poly(x - 8, y - 74, 42, 62), col, sh(x - 8, 0, x + 30, 0, lit, 0.4)); form(c, poly(x + 78, y - 78, 16, 34), dark); form(c, [[x + 108, y - 12], [x + 134, y], [x + 104, y]], dark);
  for (const w of [16, 52, 90]) form(c, circlePts(x + w, y - 12, 14, 20), dark, orb(x + w - 3, y - 15, 9, '#a98a90', 0.6));
  for (let i = 0; i < 9; i += 1) { const u = (t * 0.7 + i / 9) % 1; form(c, circlePts(x + 86 - u * 330, y - 86 - 74 * u ** 0.7, 9 + 26 * u, 20), rgba('#fff0d8', 0.62 * (1 - u))); }
}
/** Way 4.17 → 4.18: the horizon opens. The sky goes up, the city goes down with the horizon and is pressed flat: a pencil mark on wood */
export const horizontZuStrich = { k: 'fn', lead: 0.45, dur: 1.15, fn(ctx, u, before, after) {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  after(ctx);
  const linie = (y, w, x0 = -60, x1 = W + 60) => limb(Array.from({ length: 24 }, (_, i) => [mix(x0, x1, i / 23), y + 2.5 * Math.sin(i * 1.7)]), [w * 0.6, w * 1.2, w, w * 1.2, w * 0.6]);
  const grau = farbe('#a9f0ff', '#2a2138', lin(0.05, 0.5, u));
  const oben = mix(HOR, -60, q4(lin(0, 0.64, u))); // lower edge of the sky
  if (oben > -40) {
    S2.clipTo(ctx, poly(-10, -80, W + 20, oben + 80), (c) => { c.translate(0, oben - HOR); before(c); });
    form(ctx, linie(oben, 9 * lin(0, 0.16, u)), grau);
  }
  const y = mix(HOR, MARKE.unten - 1, q4(lin(0, 0.8, u))); // upper edge of the city
  const low = mix(H + 80, MARKE.unten + 1, q4(lin(0.2, 0.96, u)));
  const kurz = s2(lin(0.7, 1, u)); // it draws in its ends until it is as long as the mark
  const [x0, x1] = [mix(-20, 334, kurz), mix(W + 20, 1506, kurz)];
  if (low - y > 3) S2.clipTo(ctx, poly(x0, y, x1 - x0, low - y), (c) => { c.translate(0, y - HOR); before(c); });
  const zart = 1 - s2(lin(0.9, 1, u));
  form(ctx, linie(y, 9 * lin(0, 0.16, u) * zart, x0, x1), grau);
  if (u > 0.2) form(ctx, linie(low, 9 * lin(0.2, 0.5, u) * zart, x0, x1), '#2a2138');
} };

// ── 4.20 · the same warning, year after year. Light: a lamp from the upper left ──
const ZEILE = (i) => 118 + i * 82; // baseline of line i, 0 … 7 are old, the newest is line 8
const NEU20 = 790;
const wandBild = () => art('s4 wand', W + 200, H + 200, (c) => {
  c.translate(100, 100);
  c.drawImage(plate(W + 200, H + 200, (x, y) => { const w = Math.sin(x / 230 + 2 * Math.sin(y / 170)) + Math.sin(y / 90 + 1.4 * Math.sin(x / 330)); return 0.2 + 0.5 * Math.exp(-((Math.hypot(x - 380, y - 300) / 900) ** 2)) + 0.05 * w; }, [[0, '#0d1a2e'], [0.35, '#1c3a4a'], [0.7, '#356068'], [1, '#6f9a94']], { seed: 210, grain: 0.3 }), -100, -100);
  // eight layers of old writing, half wiped away again and again
  const r = prng(211);
  for (let i = 0; i < 9; i += 1) for (const [dx, dy, a] of [[-40, 24, 0.05], [30, -12, 0.06]]) scrawl(c, 'warning  warning  warning  warning  warning', -60 + dx + r() * 60, ZEILE(i) + dy, 44, { color: '#d9ece4', lw: 0.2, a: a + 0.05 * (i / 8) });
  for (let i = 0; i < 16; i += 1) { const [x, y] = [r() * 1700, 80 + r() * 800]; form(c, limb([[x, y], [x + 120 + r() * 160, y - 20 + r() * 40], [x + 320 + r() * 200, y + r() * 30]], [30, 44, 26]), rgba('#8fb4ac', 0.06)); }
});
const zeileBild = (i) => art(`s4 zeile ${i}`, 1560, 130, (c) => scrawl(c, 'warning  warning  warning', 20, 88, 54, { color: '#eef6ee', lw: 0.17 }), 1);
const KREIDE = makeThing({ long: 520, hold: [0, 0] }, (c, { tilt, turn, light, shade }) => {
  const view = space({ tilt, turn });
  turnedBody(c, view, [[-190, 32], [300, 34]], { colours: ['#eef2ee', '#ffffff', '#93a5ab'], light, shade });
  return turnedBody(c, view, [[300, 34], [326, 22]], { colours: ['#ffffff', '#ffffff', '#c9d2d2'], light, shade });
});
const MANN = dress(['#2a2f45', '#ffe2b0', '#0e1222'], 'light', { hair: '#1c1622' });
/** His hand with the chalk, its point at (x, y), the forearm runs down to the right */
const kreideHand = (ctx, x, y, size) => {
  const from = [size * 1.0, size * 0.9];
  const o = { pose: POSE.pinch3, yaw: 118, roll: -58, look: MANN, holds: KREIDE.held(), l: 0.9, r: 0.2, top: 0.75, elbow: [from[0] + size * 1.5, from[1] + size * 1.35], grip: { along: [-0.52, -0.62, 0.42] } };
  const picture = art(`s4 kreidehand ${size}`, size * 3.2, size * 3, (c) => hand(c, ...from, size, o));
  const [tx, ty] = memo(`s4 kreidehand spitze ${size}`, () => handAt(...from, size, o)).along(322);
  ctx.drawImage(picture, x - tx, y - ty);
};
const zoomWand = (t, s) => 1 + 0.045 * s2(lin(s.r('4.20'), s.r('4.20') + 5, t));
export function warnung(ctx, t, s) {
  const a = s.r('4.20');
  const dec = wann(s, 'for decades');
  const z = zoomWand(t, s);
  bild(ctx, (c) => {
    c.drawImage(wandBild(), -100, -100);
    halo(c, 300, 180, 760, '#ffe9bc', 0.34);
    // the years light up once, from the oldest to the one of today
    for (let i = 0; i < 8; i += 1) {
      const old = 0.1 + 0.36 * (i / 7) ** 1.6;
      const hell = Math.max(0, 1 - Math.abs((t - (dec - 1.25 + i * 0.2)) / 0.34));
      c.save(); c.globalAlpha *= Math.min(1, old + 0.5 * hell); c.translate(((i * 53) % 90) - 30, ZEILE(i) - 88); c.rotate(0.006 * Math.sin(i * 2.2)); c.drawImage(zeileBild(i % 2), 0, 0, 1560, 130); c.restore();
    }
    // where the name stands the wall has been wiped
    const nam = s2(lin(wann(s, 'Eliezer') - 0.12, wann(s, 'Eliezer') + 0.22, t));
    c.drawImage(soft('s4 wisch', 1120, 520, (q) => { form(q, limb([[150, 130], [560, 110], [960, 140]], [70, 90, 70]), '#1c3a4a'); form(q, limb([[150, 260], [560, 270], [960, 250]], [90, 110, 90]), '#1a3645'); form(q, limb([[170, 390], [500, 400], [820, 380]], [60, 70, 50]), '#18323f'); }, 26), 40, 150, 1120, 520);
    type(c, 'ELIEZER', 140, 330, { size: 150, color: '#f6f1de', a: nam });
    type(c, 'YUDKOWSKY', 140, 476, { size: 150, color: '#f6f1de', a: lin(wann(s, 'Yudkowsky') - 0.3, wann(s, 'Yudkowsky') + 0.55, t) });
    type(c, 'RESEARCHER', 146, 560, { size: 46, font: 'sans', weight: 700, sp: 12, color: '#ffd58a', a: s2(lin(wann(s, 'a researcher') - 0.1, wann(s, 'a researcher') + 0.25, t)) });
    // the newest line
    const da = 1 - lin(s.r('4.21') - 0.44, s.r('4.21') - 0.36, t); // then this very stroke lifts off and becomes the match
    if (da > 0) form(c, strichKreide(), rgba('#ffffff', da));
    const u = mix(0.56, 0.985, s2(lin(a - 0.3, a + 4.4, t)));
    const [px, py] = scrawl(c, 'warning  warning', 150, NEU20, 74, { u, color: '#ffffff', lw: 0.16 });
    for (let i = 0; i < 8; i += 1) { const v = (t * 1.3 + i / 8) % 1; form(c, circlePts(px + 10 * Math.sin(i * 3), py + 8 + 150 * v * v, 2.4 * (1 - v) + 0.6, 8), rgba('#ffffff', 0.7 * (1 - v))); }
    // the man in the dark shirt, from behind
    const mx = px + 398;
    c.save(); c.translate(mx, 0);
    form(c, (q) => blob(q, [[-250, 1180], [-230, 700], [-120, 420], [120, 400], [280, 700], [330, 1180]].map(([x, y]) => [x + 80, y + 30])), rgba('#060d1c', 0.42));
    c.restore();
    const schreibt = 3 * Math.sin(t * 19) * (u < 0.98 ? 1 : 0); // it trembles while it writes
    kreideHand(c, px + 2, py - 2 + schreibt, 230);
    personF(c, mx, 1720, 1420, { look: MANN, hair: 'short', short: 1, back: 1, t, l: 1, r: 0.25, arms: 'none', turn: -0.2, away: 0.96, nod: 0.05 });
  }, { s: z, px: 700, py: 560 });
}
/** Way 4.19 → 4.20: the crack straightens and is a stroke of chalk */
const strichKreide = () => { const top = Array.from({ length: 30 }, (_, i) => [150 + i * 24, NEU20 + 44 + 4 * Math.sin(i * 1.3)]); return [...top.map(([x, y], i) => [x, y - 5 - (i % 3)]), ...top.map(([x, y], i) => [x, y + 5 + (i % 2) * 2]).reverse()]; };
export const rissWirdKreide = { k: 'fn', lead: 0.45, dur: 1.15, fn(ctx, u, before, after, t) {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  // the two halves of the century drift apart, behind them is the wall
  const open = 2760 * s2(lin(0.04, 1, u));
  const line = [[RISS[0][0] - 20, 1400], ...RISS, [1210, -200]];
  if (open < 2) before(ctx); else after(ctx);
  for (const side of [-1, 1]) S2.clipTo(ctx, [...line.map(([x, y]) => [x + (side * open) / 2, y]), [side * 4000, -200], [side * 4000, 1400]], (c) => { c.save(); c.translate((side * open) / 2, 0); before(c); c.restore(); });
  const k = q4(lin(0.02, 0.72, u));
  const fade = s2(lin(0.02, 0.14, u)) * (1 - s2(lin(0.82, 1, u)));
  const n = 46;
  const auf = (p, v) => { const f = v * (p.length - 1); const m = Math.min(p.length - 2, Math.floor(f)); return [mix(p[m][0], p[m + 1][0], f - m), mix(p[m][1], p[m + 1][1], f - m)]; };
  const ziel = Array.from({ length: n }, (_, i) => auf(Array.from({ length: 30 }, (__, m) => [150 + m * 24, NEU20 + 44 + 4 * Math.sin(m * 1.3)]), i / (n - 1)));
  const quelle = Array.from({ length: n }, (_, i) => auf(RISS, i / (n - 1)));
  const mitte = Array.from({ length: n }, (_, i) => [mix(quelle[i][0], ziel[i][0], k), mix(quelle[i][1], ziel[i][1], k)]);
  form(ctx, limb(mitte, [6, 8, 7, 6]), rgba(farbe('#180f2c', '#ffffff', lin(0.05, 0.4, u)), fade));
  void t;
} };

// ── 4.21, 4.23, 4.24 · one try. Light: a cold evening, upper left ──
export const FACH = [700, 262, 800]; // the open drawer of the box, 16:9: here the clip opens
export const FACH2 = [96, 418, 580]; // here it closes again
const steinBild = () => art('s4 stein', W + 200, H + 200, (c) => {
  c.translate(100, 100);
  c.drawImage(plate(W + 200, H + 200, (x, y) => { const w = Math.sin(x / 260 + 2.2 * Math.sin(y / 210)) + Math.sin(y / 170 + 1.8 * Math.sin(x / 290)); return 0.26 + 0.42 * Math.exp(-((Math.hypot(x - 420, y - 160) / 860) ** 2)) + 0.07 * w; }, [[0, '#141636'], [0.35, '#2f3a68'], [0.65, '#6a7aa4'], [1, '#c9d9e6']], { seed: 220, grain: 0.34 }), -100, -100);
  const r = prng(221);
  for (let i = 0; i < 7; i += 1) { const [x, y] = [r() * W, r() * H]; const pts = [[x, y]]; for (let k = 0; k < 6; k += 1) pts.push([pts.at(-1)[0] + 40 + r() * 60, pts.at(-1)[1] + (r() - 0.5) * 90]); form(c, limb(pts, [1, 3, 4, 3, 1]), rgba('#0c0f2a', 0.6)); form(c, limb(pts.map(([a, b]) => [a + 2, b + 4]), [1, 2, 2, 1]), rgba('#dfe9f4', 0.25)); }
  for (let i = 0; i < 60; i += 1) { const [x, y, k] = [r() * W, r() * H, 3 + r() * 12]; form(c, (q) => q.ellipse(x, y, k, k * 0.7, r() * 3, 0, 7), rgba(r() < 0.5 ? '#0c0f2a' : '#c9d9e6', 0.22)); }
});
/** A match: head at (x1, y1). burnt 0..1 */
const holzchen = (c, [x0, y0], [x1, y1], wide, burnt = 0) => {
  const [dx, dy] = [x1 - x0, y1 - y0]; const l = Math.hypot(dx, dy); const [nx, ny] = [-dy / l * wide / 2, dx / l * wide / 2];
  const quadr = (a, b, k0 = 1, k1 = 1) => [[x0 + dx * a + nx * k0, y0 + dy * a + ny * k0], [x0 + dx * b + nx * k1, y0 + dy * b + ny * k1], [x0 + dx * b - nx * k1, y0 + dy * b - ny * k1], [x0 + dx * a - nx * k0, y0 + dy * a - ny * k0]];
  form(c, quadr(0, 1).map(([x, y]) => [x + wide * 0.5, y + wide * 0.9]), rgba('#0c0f2a', 0.42));
  form(c, quadr(0, burnt > 0 ? 0.42 : 0.94, 1, burnt > 0 ? 0.8 : 1), '#ecc78e', sh(x0 - nx * 2, y0 - ny * 2, x0 + nx, y0 + ny, '#fffbe4', 0.8), sh(x0 + nx * 2, y0 + ny * 2, x0 - nx, y0 - ny, '#8a5a3c', 0.4));
  if (burnt > 0) { // black and bent
    const p = [0.36, 0.48, 0.6, 0.75, 0.88, 0.99].map((k, i) => [x0 + dx * k - nx * 0.9 * (i / 5) ** 2 * 3, y0 + dy * k - ny * 0.9 * (i / 5) ** 2 * 3]);
    form(c, limb(p, [wide * 0.3, wide * 0.46, wide * 0.5, wide * 0.46, wide * 0.42, wide * 0.5]), '#1a1526', sh(x0 - nx * 3, y0 - ny * 3, x0 + nx * 3, y0 + ny * 3, '#8a86a8', 0.45));
  } else form(c, limb([[x0 + dx * 0.9, y0 + dy * 0.9], [x0 + dx * 0.95, y0 + dy * 0.95], [x1, y1]], [wide * 0.55, wide * 0.8, wide * 0.62]), '#5a3f8c', orb(x1 - wide * 0.3, y1 - wide * 0.4, wide, '#d9c4ff', 0.8));
};
/** The drawer of the box from above, inner size 16:9 */
const fach = (c, [x, y, w], { schatten = 1 } = {}) => {
  const h = (w * 9) / 16; const r = w * 0.028;
  if (schatten) form(c, poly(x - r + w * 0.03, y - r + w * 0.05, w + 2 * r, h + 2 * r), rgba('#0a0c28', 0.55));
  form(c, poly(x - r, y - r, w + 2 * r, h + 2 * r), '#d9c3a0', sh(x, y - r, x + w * 0.5, y + h, '#fff8e0', 0.75), sh(x + w, y + h + r, x + w * 0.5, y, '#7a6a80', 0.5));
  form(c, poly(x, y, w, h), '#8f7f86', sh(x, y - 4, x + w * 0.2, y + h * 0.45, '#2a2444', 0.75), sh(x + w, y + h, x + w * 0.3, y + h * 0.3, '#e9dcc4', 0.7));
};
const wind = (c, t, { n = 9, a = 0.5, seed = 4 } = {}) => { const r = prng(seed); for (let i = 0; i < n; i += 1) { const [y, v, p, l] = [r() * 1000 + 30, 0.55 + r() * 0.5, r(), 260 + r() * 420]; const u = (t * v + p) % 1; const x = -700 + u * 3300; form(c, limb(Array.from({ length: 9 }, (_, k) => [x - l + (k / 8) * l, y + 16 * Math.sin((k / 8) * 5 + i + t)]), [0.6, 2.6, 3, 1]), rgba('#eaf4ff', a * Math.sin(Math.PI * u))); } };
const halmWind = (c, t, x, y, h, i) => { const b = 120 + 40 * Math.sin(t * 5.2 + i) + 26 * Math.sin(t * 9.1 + i * 2); form(c, limb([[x, y], [x + b * 0.35, y - h * 0.6], [x + b, y - h * 0.86]], [11, 8, 1.5]), i % 2 ? '#1c2a50' : '#2a3f66', sh(x - 20, y - h, x + 30, y, '#a9c4dc', 0.4)); };
export const HOLZ21 = [[838, 636], [1370, 356]];
/** The sleeve of the box, 720 × 542 at k = 1 */
const huelse = (ctx, x, y, k, one = 1, two = 1, rot = 0) => scaled(ctx, x, y, k, (c) => {
  const [w, h] = [720, 542];
  form(c, poly(26, 40, w, h), rgba('#0a0c28', 0.5));
  form(c, poly(0, 0, w, h), '#2f3f7a', sh(0, 0, w * 0.7, h * 0.8, '#a9bdf0', 0.6), sh(w, h, w * 0.4, h * 0.3, '#121a44', 0.6));
  form(c, poly(34, 34, w - 68, h - 68), '#f0e2c2', sh(0, 0, w * 0.6, h, '#fffbea', 0.7), sh(w, h, w * 0.4, 0, '#b99a86', 0.4));
  c.strokeStyle = '#2f3f7a'; c.lineWidth = 5; c.strokeRect(52, 52, w - 104, h - 104);
  type(c, 'ONE', w / 2, 262, { size: 210, align: 'center', color: '#232c5c', a: one });
  type(c, 'TRY', w / 2, 446, { size: 210, align: 'center', color: '#232c5c', a: two });
}, rot);
export function schachtelOffen(ctx, t, s) {
  const a = s.r('4.21');
  const [one] = [wann(s, 'only one')];
  const z = 1.0 + 0.0 * a;
  const auf = q4(lin(a - 0.45, one + 0.1, t));
  const boe = Math.max(0, ring(t - one - 0.9, 1.6, 0.9));
  bild(ctx, (c) => {
    c.drawImage(steinBild(), -100, -100);
    halo(c, 520, 160, 760, '#ffe2b4', 0.42);
    form(c, [[-80, 700], [900, -80], [1500, -80], [-80, 1180]], rgba('#ffe9c4', 0.1));
    wind(c, t, { n: 9, a: 0.55, seed: 6 });
    const zitter = 1.6 * Math.sin(t * 31) * (0.4 + 0.6 * Math.abs(Math.sin(t * 1.9)));
    c.save(); c.translate(0, zitter * 0.5);
    fach(c, FACH);
    const roll = 7 * Math.sin(t * 2.6) + 10 * boe;
    holzchen(c, [HOLZ21[0][0], HOLZ21[0][1] + roll * 0.4], [HOLZ21[1][0] + roll, HOLZ21[1][1]], 30);
    // the sleeve
    huelse(c, mix(560, 96, auf) + zitter, FACH[1] - 46, 1, s2(lin(one - 0.12, one + 0.2, t)), s2(lin(one + 0.12, one + 0.45, t)));
    c.restore();
    for (let i = 0; i < 26; i += 1) halmWind(c, t, i < 11 ? -110 + i * 34 : 1330 + (i - 11) * 42, 1140, (i < 11 ? 200 : 300) + (i * 61) % 210, i);
  }, { s: z });
}
/** Way 4.20 → 4.21: the stroke of chalk is a match */
export const kreideWirdHolz = oeffnet({ from: (t, s) => { const z = zoomWand(t, s); return strichKreide().map(([x, y]) => [700 + (x - 700) * z, 560 + (y - 560) * z]); }, to: () => { const [[x0, y0], [x1, y1]] = HOLZ21; const l = Math.hypot(x1 - x0, y1 - y0); const [nx, ny] = [((y1 - y0) / l) * 15, (-(x1 - x0) / l) * 15]; return [[x0 + nx, y0 + ny], [x1 + nx, y1 + ny], [x1 - nx, y1 - ny], [x0 - nx, y0 - ny]]; }, colour: ['#ffffff', '#ecc78e'], light: '#fffbe4', lead: 0.5, dur: 1.15, push: 1.12 });

const nachtDunst = grund('s4 nacht dunst', (x, y) => 0.12 + 0.5 * Math.exp(-((Math.hypot(x - 960, y - 430) / 720) ** 2)) + 0.1 * (y / 1080), [[0, '#0c0f30'], [0.35, '#2a2f66'], [0.7, '#6a6a9c'], [1, '#c4b4c4']], { seed: 230 });
/** One thread of smoke */
const faden = (ctx, pts, w, a) => { if (a <= 0 || pts.length < 2) return; ctx.save(); ctx.strokeStyle = rgba('#eef0ff', a); ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.stroke(); ctx.restore(); };
/** Places on land, off the rows of the map: [lon, lat, size of the puff] */
const landpunkte = () => memo('s4 landpunkte', () => { const r = prng(589); return worldDots().map(({ lon, lat }) => [lon + (r() - 0.5) * 2.6, lat + (r() - 0.5) * 2.6, 13 + 11 * r() ** 2]); });
const RAUCH = [[37, 0.1, 0], [18, 0.2, 1.3], [6.4, 0.77, 2.1]]; // width, alpha, phase: a veil, a haze, the core
/** The outline of the world, u 0..1 = how far round, it starts on the left */
const rauchBogen = (x, y, r, t, ph, u) => { const n = Math.max(1, Math.ceil(70 * u)); return Array.from({ length: n + 1 }, (_, i) => { const g = Math.PI * 1.06 + (Math.min(i, 70 * u) / 70) * 2 * Math.PI * 1.02; const rr = r * (1 + 0.012 * Math.sin(g * 5 + t * 1.8 + ph) + 0.01 * Math.sin(g * 9 - t * 2.3)); return [x + Math.cos(g) * rr, y + Math.sin(g) * rr]; }); };
/** The world as smoke. u 0..1 = how much of the outline stands, land 0..1 */
export function rauchKugel(ctx, x, y, r, t, { u = 1, land = 1, a = 1 } = {}) {
  if (a <= 0) return;
  ctx.save();
  ctx.globalAlpha *= a;
  if (land > 0) {
    halo(ctx, x, y, r * 1.15, '#d9dcf4', 0.2 * land);
    const turn = 4 + (t - 589) * 5;
    const hauch = art('s4 hauch', 64, 64, (c) => { const g = c.createRadialGradient(32, 32, 0, 32, 32, 31); for (const [k, v] of [[0, 1], [0.3, 0.72], [0.65, 0.22], [1, 0]]) g.addColorStop(k, `rgba(236,239,255,${v})`); c.fillStyle = g; c.fillRect(0, 0, 64, 64); });
    // the land is a haze: every place gives off a puff, the puffs drift and grow together
    ctx.save();
    const satt = ctx.globalAlpha * land;
    landpunkte().forEach(([lon, lat, gross]) => {
      const [la, lo] = [(lat * Math.PI) / 180, ((lon - turn) * Math.PI) / 180];
      const front = Math.cos(la) * Math.cos(lo);
      if (front < 0.05) return;
      const zieht = Math.sin(lon * 0.16 + lat * 0.11 + t * 1.1) * Math.sin(lat * 0.19 - t * 0.8);
      const [dx, dy] = [7 * Math.sin(lat * 0.21 + t * 1.6) + 5 * Math.sin(lon * 0.17 - t * 2.1), 6 * Math.sin(lon * 0.19 + t * 1.4)];
      const [px, py] = [x + (Math.cos(la) * Math.sin(lo) * r + dx * front), y + (-Math.sin(la) * r + dy * front)];
      const k = (gross + 4 * zieht) * (0.4 + 0.6 * front) * (r / 330);
      ctx.globalAlpha = satt * (0.3 + 0.07 * zieht) * (0.45 + 0.55 * front);
      ctx.drawImage(hauch, px - k, py - k, k * 2, k * 2);
    });
    ctx.restore();
  }
  if (u > 0) for (const [w, al, ph] of RAUCH) faden(ctx, rauchBogen(x, y, r, t, ph, u), w, al);
  ctx.restore();
}
/** dahinter: what stands behind the smoke */
export function verbrannt(ctx, t, s, { dahinter = null } = {}) {
  const a = s.r('4.23');
  const [look, afraid] = [wann(s, 'But look'), wann(s, 'afraid')];
  const weg = q4(lin(look - 0.1, look + 1.5, t)); // the camera follows the smoke
  nachtDunst(ctx);
  if (weg < 1) { ctx.save(); ctx.globalAlpha *= (1 - s2(weg)) * 0.8; ctx.translate(-90 * weg, 70 * weg); ctx.drawImage(steinBild(), -100, -100); ctx.restore(); }
  const [hx, hy] = [-800 * weg, 470 * weg];
  ctx.save();
  ctx.translate(hx, hy);
  ctx.save(); ctx.translate(1700 * weg, -350 * weg);
  huelse(ctx, 1190, 470, 0.66, 0.85, 0.85, 0.07);
  form(ctx, [[1190, 470], [1665, 503], [1640, 861], [1165, 828]], rgba('#1a1f4c', 0.3));
  ctx.restore();
  const [fx, fy, fw] = FACH2;
  const fh = (fw * 9) / 16;
  fach(ctx, FACH2);
  const kopf = [fx + fw * 0.8, fy + fh * 0.3];
  holzchen(ctx, [fx + fw * 0.2, fy + fh * 0.8], kopf, 25, 1);
  const glut = Math.max(0, 1 - lin(a, a + 1.2, t));
  if (glut > 0) halo(ctx, kopf[0], kopf[1], 60, '#ffb070', 0.8 * glut);
  ctx.restore();
  // the thread of smoke goes up and lies down into a circle
  if (dahinter) dahinter(ctx);
  const [kx, ky] = [kopf[0] + hx, kopf[1] + hy - 8];
  const start = [960 + Math.cos(Math.PI * 1.06) * 330, 430 + Math.sin(Math.PI * 1.06) * 330];
  const up = lin(a - 0.4, look - 0.28, t);
  const legt = s2(lin(look - 0.42, look + 0.42, t)); // first it only rises, then it bends round
  const um = 0.36 + 0.64 * s2(lin(look - 0.1, afraid + 0.16, t)); // how far round it reaches
  const weg1 = spline([[kx, ky], [kx + 34, ky - 120], [kx + 6, ky - 250], [kx + 150, ky - 330], [kx + 330, ky - 300], [kx + 470, ky - 420], [kx + 420, -90]], 34);
  const weg2 = spline([[kx, ky], [mix(kx, start[0], 0.18) + 20, mix(ky, start[1], 0.34)], [mix(kx, start[0], 0.7) - 24, mix(ky, start[1], 0.62)], [start[0] - 14, start[1] + 46], start], 51);
  const off = mix(1, 0, lin(afraid + 0.7, afraid + 1.4, t));
  const N = 150;
  const vor = teilstueck(weg1, 0.02 + 0.98 * up);
  const lang = (l) => l.reduce((sum, [x, y], i) => sum + (i ? Math.hypot(x - l[i - 1][0], y - l[i - 1][1]) : 0), 0);
  for (const [w, al, ph] of RAUCH) {
    const bogen = legt > 0 && legt < 1 ? rauchBogen(960, 430, 330, t, ph, um) : [];
    const ziel = [...weg2, ...bogen.slice(1)];
    const teil = legt > 0 && legt < 1 ? lang(weg2) / lang(ziel) : 1;
    const [p, q] = [verteilt(vor, N), legt > 0 ? verteilt(ziel, N) : null];
    const weht = p.map(([x, y], i) => {
      const d = i / (N - 1) / mix(1, teil, legt); // 1 = where the world begins
      const stark = mix(26, 12, legt) * Math.min(1, d * 9) * (1 - legt * Math.min(1, d) ** 3);
      const s = stark * Math.sin(d * mix(5, 8.5, legt) - t * 3 + ph);
      return [(q ? mix(x, q[i][0], legt) : x) + s, q ? mix(y, q[i][1], legt) : y];
    });
    faden(ctx, weht, w * mix(1.6, 1, legt) * (w < 10 ? mix(0.62, 1, legt) : 1), al * off);
  }
  rauchKugel(ctx, 960, 430, 330, t, { u: legt >= 1 ? um : 0, land: s2(lin(look + 0.45, afraid + 0.35, t)) });
}

// ── 4.25, 4.26 · the mould, big as mountains and cut open in front. Light: from the upper left, later from inside ──
const STUFEN = [[118, -30], [430, -30], [430, 64], [560, 64], [560, 186], [700, 186], [700, 330], [840, 330], [840, 560], [940, 560], [940, 1240]]; // terraces, from the seam outwards
const hohl = (r, n = 40) => { const g0 = -Math.PI / 2 + Math.asin(22 / r); return Array.from({ length: n + 1 }, (_, i) => { const g = g0 + (i / n) * (Math.PI / 2 - g0); return [Math.cos(g) * r, 430 + Math.sin(g) * r]; }); };
const HALB25 = (side) => [[118, -30], [30, 62], [22, 80], ...hohl(334), [0, 1240], ...STUFEN.slice(1).reverse()].map(([x, y]) => [960 + side * x, y]); // funnel, channel, the hollow with r = 334 round (960, 430), the seam, the outside
const RIEGEL = { x: 200, y: 872, lang: 400 };
const halbBild = (side) => art(`s4 form ${side}`, 1400, 1360, (c) => {
  c.translate(side < 0 ? 420 : -940, 120);
  const X = (dx) => 960 + side * dx;
  c.save(); c.beginPath(); HALB25(side).forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); c.clip();
  form(c, poly(-440, -130, 2800, 1400), '#5b6096');
  // every terrace is a block of its own, the outer ones stand behind
  const bloecke = [[840, 960, 560], [700, 860, 330], [560, 720, 186], [430, 580, 64], [-10, 450, -40]];
  const r = prng(240 + side);
  for (const [d0, d1, y0] of bloecke) {
    const [x0, x1] = [Math.min(X(d0), X(d1)), Math.max(X(d0), X(d1))];
    form(c, poly(x0, y0, x1 - x0, 1300 - y0), mixHex('#5b6096', '#6d72a8', r()), sh(x0 - 10, 0, x0 + (x1 - x0) * 0.6, 0, '#dbe3ff', side < 0 ? 0.42 : 0.26), sh(0, y0 - 10, 0, y0 + 210, '#e9eeff', 0.42), sh(x1 + 10, 0, x1 - (x1 - x0) * 0.4, 0, '#1c214e', 0.34), sh(0, 1140, 0, 620, '#12163c', 0.75));
    for (let i = 0; i < 5; i += 1) { const y = y0 + 90 + i * 176 + r() * 30; form(c, limb([[x0, y], [(x0 + x1) / 2, y + 3], [x1, y]], [3, 3, 3]), rgba('#1c214e', 0.34)); form(c, limb([[x0, y + 5], [x1, y + 5]], [2, 2]), rgba('#e9eeff', 0.2)); }
  }
  // cut open: the saw has left its lines all over the face
  form(c, (q) => { q.rect(-440, -130, 2800, 1400); }, null, orb(960 + side * 180, 430, 560, '#aab2e2', 0.36));
  for (let k = -9; k < 34; k += 1) form(c, limb([[X(-60 + k * 38), 1000], [X(-60 + k * 38 + 620), 180]], [2.2, 2.2]), rgba(k % 2 ? '#e9eeff' : '#1c214e', 0.12));
  // the word is cut into the stone
  const wort = side < 0 ? 'DECIDED' : 'ONCE';
  for (const [dy, col] of [[4, rgba('#eef2ff', 0.6)], [-3, '#141840'], [0, '#262b5c']]) type(c, wort, X(588), 486 + dy, { size: 118, align: 'center', color: col, sp: 4 });
  c.restore();
  // the edge of the hollow: dark where it turns away from the light, bright where it meets it
  const rand = [[118, -30], [30, 62], [22, 80], ...hohl(334)].map(([x, y]) => [X(x), y]);
  form(c, limb(rand, rand.map(() => 9)), side < 0 ? '#232858' : '#8d95c8', sh(0, 480, 0, 760, '#eef2ff', 0.75), sh(0, 260, 0, 60, '#171b44', 0.6));
  form(c, limb([[X(3), 770], [X(3), 1240]], [6, 6]), '#141840');
  // snow lies on the terraces
  for (const [d0, d1, y] of [[132, 430, -30], [432, 562, 64], [562, 702, 186], [702, 842, 330], [842, 944, 560]]) {
    const n = Math.max(4, Math.round((d1 - d0) / 34));
    const oben = Array.from({ length: n + 1 }, (_, i) => [X(mix(d0, d1, i / n)), y - 7 - 7 * Math.sin((i / n) * Math.PI) - 3 * r()]);
    const unten = Array.from({ length: n + 1 }, (_, i) => [X(mix(d0, d1, i / n)), y + 5 + 13 * r()]);
    form(c, (q) => blob(q, [...oben, ...unten.reverse()]), '#e3e9fd', sh(0, y - 16, 0, y + 14, '#ffffff', 0.7), sh(X(d1) + 10, 0, X(d0), 0, '#8f98cc', side < 0 ? 0.2 : 0.5));
  }
  // lugs with a bolt for the bar, doors with light in them: so large is it
  form(c, circlePts(X(RIEGEL.x), RIEGEL.y, 46, 40), '#3a3f70', orb(X(RIEGEL.x) - 16, RIEGEL.y - 18, 46, '#aab2e2', 0.7));
  form(c, circlePts(X(RIEGEL.x), RIEGEL.y, 22, 30), '#1c214e', orb(X(RIEGEL.x) - 7, RIEGEL.y - 8, 20, '#c9d0f2', 0.6));
  for (const [dx, y] of [[470, 700], [640, 640], [770, 760], [520, 846], [700, 900]]) form(c, poly(X(dx) - 5, y, 10, 15), '#ffdf9c', orb(X(dx), y + 8, 14, '#fff4cc', 0.7));
});
/** The far wall of the hollow: it curves away from us */
const rueckwand = (side) => art(`s4 form hinten ${side}`, 390, 900, (c) => {
  c.translate(side < 0 ? -580 : -950, 40);
  const pts = [[-3, -30], [122, -30], [34, 62], [26, 90], ...hohl(338), [-3, 770]].map(([x, y]) => [960 + side * x, y]);
  form(c, pts, '#141a48', orb(960 + 170, 640, 420, '#4a5298', 0.75), orb(960 - 190, 220, 380, '#05081f', 0.8), sh(0, -40, 0, 90, '#3a4080', 0.6));
});
const halbWeit = (t, s) => { // how far each half stands away from the seam, px
  const [zu, auf] = [wann(s, 'decided') + 0.02, wann(s, 'You know') - 0.02];
  const u = lin(zu - 1.05, zu, t);
  const stoss = t > zu ? 22 * Math.exp(-(t - zu) * 9) * Math.abs(Math.sin((t - zu) * 20)) : 0;
  return t < auf ? 1240 * (1 - u ** 2.4) + stoss : 1300 * q4(lin(auf, auf + 1.35, t));
};
const formHinten = (ctx, t, s) => { const weit = halbWeit(t, s); if (weit < 1290) for (const side of [-1, 1]) ctx.drawImage(rueckwand(side), (side < 0 ? 580 : 950) + side * weit, -40, 390, 900); };
/** The bar that locks both halves: it hangs folded back on the left one, swings over and falls onto the bolt */
function riegel25(ctx, t, s, weit) {
  const [nie, auf] = [wann(s, 'never again') + 0.1, wann(s, 'You know') - 0.06];
  const schlaegt = lin(nie - 0.36, nie, t) ** 2.2;
  const federt = t > nie ? 0.06 * Math.exp(-(t - nie) * 11) * Math.abs(Math.sin((t - nie) * 26)) : 0;
  const loest = s2(lin(auf - 0.36, auf, t));
  const g = Math.PI * (1.06 + 0.94 * schlaegt - 0.94 * loest) - federt; // π = to the left, 2π = to the right
  const { x, y, lang } = RIEGEL;
  const ort = [960 - x - weit, y];
  const spitze = [ort[0] + Math.cos(g) * lang, ort[1] + Math.sin(g) * lang];
  const quer = [-Math.sin(g), Math.cos(g)];
  const an = (d, q) => [ort[0] + Math.cos(g) * lang * d + quer[0] * q, ort[1] + Math.sin(g) * lang * d + quer[1] * q];
  form(ctx, limb([[ort[0] + 10, ort[1] + 18], [spitze[0] + 10, spitze[1] + 18]], [62, 62]), rgba('#0a0c28', 0.42));
  form(ctx, [an(-0.11, -30), an(1.08, -30), an(1.13, 0), an(1.08, 30), an(-0.11, 30), an(-0.15, 0)], '#8d93bd', sh(...an(0.5, Math.cos(g) > 0 ? -34 : 34), ...an(0.5, Math.cos(g) > 0 ? 12 : -12), '#f4f7ff', 0.85), sh(...an(0.5, Math.cos(g) > 0 ? 36 : -36), ...an(0.5, 0), '#2a2f5c', 0.75));
  for (const d of [0, 1]) { const [px, py] = an(d, 0); form(ctx, circlePts(px, py, 21, 30), '#2a2f5c', orb(px - 7, py - 8, 20, '#dfe6ff', 0.8)); }
  const funke = lin(nie, nie + 0.35, t);
  if (funke > 0 && funke < 1) for (let i = 0; i < 9; i += 1) { const w = -0.3 - i * 0.32; form(ctx, limb([[960 + x + Math.cos(w) * (50 + 70 * funke), y + Math.sin(w) * (50 + 70 * funke)], [960 + x + Math.cos(w) * (66 + 120 * funke), y + Math.sin(w) * (66 + 120 * funke)]], [5 * (1 - funke), 1.5 * (1 - funke)]), '#f4f7ff'); }
}
/** The halves from in front. The words fill with the same white as the hollow when they are said. nur: only one side */
function formHaelften(ctx, t, s, nur = 0) {
  const weit = halbWeit(t, s);
  if (weit > 1290) return;
  const [zu, eins] = [wann(s, 'decided') + 0.02, wann(s, 'once', 0)];
  for (const side of nur ? [nur] : [-1, 1]) {
    ctx.save(); ctx.translate(side * weit, 0);
    ctx.drawImage(halbBild(side), side < 0 ? -420 : 940, -120, 1400, 1360);
    const x = 960 + side * 588;
    const u = s2(side < 0 ? lin(zu - 0.16, zu + 0.16, t) : lin(eins - 0.1, eins + 0.2, t));
    if (u > 0) { halo(ctx, x, 446, 330, '#dfe8ff', 0.34 * u, { flat: 0.42 }); fenster(ctx, poly(x - 330, mix(500, 380, u), 660, 140), (c) => type(c, side < 0 ? 'DECIDED' : 'ONCE', x, 486, { size: 118, align: 'center', color: '#fbfcff', sp: 4 })); }
    ctx.restore();
  }
}
/** The land at its foot, and you, so small */
const fussland = (ctx, t, hoch) => {
  if (hoch <= 0) return;
  ctx.save(); ctx.translate(0, 190 * (1 - hoch));
  ctx.drawImage(art('s4 fussland', W + 200, 260, (c) => {
    c.translate(100, 0);
    form(c, (q) => { q.moveTo(-100, 260); blob(q, [[-100, 84], [240, 62], [560, 78], [960, 92], [1340, 74], [1700, 60], [2020, 80]], { close: false, move: false }); q.lineTo(2020, 260); q.closePath(); }, '#1a2148', sh(0, 50, 0, 150, '#8f9ad0', 0.55));
    const r = prng(247);
    for (let i = 0; i < 74; i += 1) { const x = -90 + r() * 2100; if (Math.abs(x - 1210) < 60) continue; const y = 78 + r() * 34; const h = 26 + r() * 26; form(c, [[x - h * 0.24, y], [x, y - h], [x + h * 0.24, y]], '#101a38', sh(x - 10, 0, x + 6, 0, '#7f9ac0', 0.5)); }
  }), -100, 910, W + 200, 260);
  halo(ctx, 1210, 966, 90, '#ffd58a', 0.5);
  personF(ctx, 1210, 996, 62, { ...WHO.you, back: 1, t, l: 1, r: 0.5, turn: -0.2 });
  ctx.restore();
};
/** Seam of the pearl seen while it turns: angle 0 = straight in front of us, ±π/2 = at its rim */
const nahtDreht = (ctx, x, y, r, g, a) => { if (a <= 0 || Math.abs(g) > 1.5) return; const pts = Array.from({ length: 31 }, (_, i) => { const v = -1 + (i / 30) * 2; const k = Math.sqrt(Math.max(0, 1 - v * v)); return [x + r * (Math.sin(g) * k + 0.022 * Math.cos(v * 4)), y + v * r]; }); form(ctx, limb(pts, [r * 0.003, r * 0.0062, r * 0.0062, r * 0.003]), rgba('#5d6799', a)); };
const veranda = () => art('s4 veranda 2', W + 200, H + 200, (c) => {
  c.translate(100, 100);
  c.drawImage(plate(W + 200, 900, (x, y) => 0.14 + 0.5 * Math.exp(-((Math.hypot(x - 1540, y - 360) / 560) ** 2)) + 0.24 * Math.exp(-((Math.hypot(x - 420, y - 240) / 520) ** 2)), [[0, '#0c1138'], [0.35, '#2a2a62'], [0.65, '#6a5a86'], [1, '#c9c4d8']], { seed: 250 }), -100, -100);
  // the door behind it, a step, the wall
  form(c, poly(360, -100, 1200, 900), '#1a1f4c', sh(1560, 0, 1300, 0, '#8fb0dc', 0.4));
  form(c, poly(410, -100, 1100, 890), '#1f4a48', sh(1520, 200, 800, 500, '#8fd0c0', 0.5), sh(400, 0, 900, 0, '#08192c', 0.7));
  for (const [x, y, w, h] of [[480, -60, 420, 330], [1020, -60, 420, 330], [480, 360, 420, 380], [1020, 360, 420, 380]]) form(c, poly(x, y, w, h), '#1a3f42', sh(x, y, x + 60, y + 60, '#06121f', 0.6), sh(x + w, y + h, x + w - 120, y + h - 120, '#7fc0b4', 0.35));
  form(c, poly(790, 296, 340, 40), '#a9834a', sh(780, 290, 1000, 330, '#ffe9b0', 0.7));
  form(c, poly(-100, 770, W + 200, 22), '#5a5a86', sh(0, 768, 0, 792, '#cfd4f0', 0.5));
  c.drawImage(plate(W + 200, 420, (x, y) => 0.2 + 0.4 * Math.exp(-((Math.hypot((x - 960) * 0.6, y - 80) / 420) ** 2)), [[0, '#0b1032'], [0.4, '#2a2c5c'], [0.8, '#6f6c98'], [1, '#c4c4dc']], { seed: 251 }), -100, 790);
  halo(c, 210, 250, 620, '#ffb866', 0.62);
  lampe(c, 210, 220, { on: 1 });
  form(c, [[60, 792], [420, 792], [700, 1180], [-100, 1180]], null, sh(100, 780, 300, 1100, '#ffc98a', 0.4));
});
export function gussform(ctx, t, s) {
  const [zu, eins, auf] = [wann(s, 'decided') + 0.02, wann(s, 'once', 0), wann(s, 'You know')];
  const nacht = s2(lin(s.e('4.27') - 1.35, s.e('4.27') - 0.5, t));
  const [X, Y, R] = [960, 430, 330];
  const weit = halbWeit(t, s);
  if (nacht >= 1) { form(ctx, ALL, NACHT); perle(ctx, X, Y, R, { naht: 1 }); return; }
  if (t < auf - 0.02) {
    if (t < zu) verbrannt(ctx, t, s, { dahinter: (c) => formHinten(c, t, s) }); else { nachtDunst(ctx); formHinten(ctx, t, s); }
    if (t >= zu) {
      const glanz = lin(eins + 0.05, eins + 1.15, t);
      rauchKugel(ctx, X, Y, R - 8 * s2(lin(zu, zu + 0.12, t)), t, { a: 1 - lin(0.2, 0.75, glanz) });
      // white runs through the funnel and fills the hollow
      if (glanz > 0) {
        const level = mix(Y + R + 14, Y - R - 24, s2(lin(0.22, 1, glanz)));
        const strom = 1 - lin(0.86, 1, glanz);
        const kopf = lin(0, 0.24, glanz);
        if (strom > 0) {
          form(ctx, limb([[X, -40], [X + 4 * Math.sin(t * 14), mix(20, Y - 100, kopf)], [X, mix(Y - R - 20, Math.max(level, Y - 280), kopf ** 1.3)]], [34 * strom, 26 * strom, 34 * strom]), '#eef2ff', sh(X - 30, 0, X + 20, 0, '#ffffff', 0.8), sh(X + 34, 0, X + 4, 0, '#9fb0dc', 0.5));
          const voll = s2(lin(0.02, 0.2, glanz)) * strom; // it stands in the funnel
          form(ctx, [[X - 30 * strom - 70 * voll, 62 - 74 * voll], [X + 30 * strom + 70 * voll, 62 - 74 * voll], [X + 26 * strom, 70], [X - 26 * strom, 70]], '#eef2ff', sh(X - 90, 0, X + 40, 0, '#ffffff', 0.8), sh(X + 100, 0, X + 10, 0, '#9fb0dc', 0.5));
        }
        if (level < Y + R) {
          const welle = (x) => level + 9 * (1 - glanz) * Math.sin(x / 46 + t * 9) + 5 * Math.sin(x / 90 - t * 6) * (1 - glanz);
          ctx.save(); ctx.beginPath(); ctx.arc(X, Y, R + 6, 0, 7); ctx.clip();
          ctx.beginPath(); ctx.moveTo(X - 400, 900); for (let i = 0; i <= 30; i += 1) ctx.lineTo(X - 400 + i * 27, welle(X - 400 + i * 27)); ctx.lineTo(X + 410, 900); ctx.closePath(); ctx.clip();
          perle(ctx, X, Y, R, { naht: 0, glow: 0, rand: s2(lin(0.8, 1, glanz)) });
          form(ctx, (q) => q.ellipse(X, level + 6, 340, 16, 0, 0, 7), rgba('#ffffff', 0.75 * (1 - lin(0.9, 1, glanz))));
          ctx.restore();
        }
      }
      // it sets: one gleam, then nothing moves any more
      const hart = lin(eins + 1.15, eins + 1.75, t);
      if (hart > 0 && hart < 1) { ctx.save(); ctx.beginPath(); ctx.arc(X, Y, R, 0, 7); ctx.clip(); const x = mix(X - 520, X + 520, hart); const hell = 0.8 * Math.sin(Math.PI * hart); for (const d of [-1, 1]) form(ctx, [[x, 60], [x + d * 130, 60], [x - 150 + d * 130, 800], [x - 150, 800]], null, sh(x - 75, 430, x - 75 + d * 122, 430 + d * 25, '#ffffff', hell)); ctx.restore(); }
    }
    formHaelften(ctx, t, s);
    const ganz = s2(lin(eins + 1.75, auf - 0.05, t)); // it begins to shine, over the edge of the mould
    if (ganz > 0) { halo(ctx, X, Y, R * 1.9, '#a9d8f4', 0.5 * ganz); ctx.save(); ctx.beginPath(); ctx.arc(X, Y, R * mix(0.98, 1.02, ganz), 0, 7); ctx.clip(); perle(ctx, X, Y, R, { naht: 0, glow: 0 }); ctx.restore(); }
    if (weit < 1290) riegel25(ctx, t, s, weit);
    const staub = lin(zu, zu + 0.7, t);
    if (staub > 0 && staub < 1) for (let i = 0; i < 12; i += 1) { const w = (i - 5.5) * 74; halo(ctx, X + w * (0.5 + 1.1 * staub), 962 - 40 * Math.sin(staub * 2) - (i % 3) * 16 * staub, 60 + 90 * staub, '#c9cfee', 0.5 * (1 - staub), { flat: 0.6 }); }
    fussland(ctx, t, s2(lin(zu - 0.95, zu - 0.2, t)));
    return;
  }
  // your own front door, behind the halves
  ctx.drawImage(veranda(), -100, -100);
  const spr = MUSTER.sprechen(t, 0.55 + 0.3 * Math.sin(t * 3.1));
  halo(ctx, 1690, 330, 330, '#8fe6ff', 0.4 + 0.2 * Math.sin(t * 6));
  anlage(ctx, 1690, 330, 128, { muster: spr, l: 0.5, right: 0.8, glow: 1 });
  for (let i = 0; i < 3; i += 1) { const v = (t * 0.6 + i / 3) % 1; ctx.save(); ctx.globalAlpha *= 0.4 * (1 - v) * lin(0, 0.2, v); ctx.strokeStyle = '#c9f6ff'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(1690, 330, 140 + 190 * v, 0, 7); ctx.stroke(); ctx.restore(); }
  matte(ctx, X, 838, 1180, 190, { taper: 0.84 });
  form(ctx, (q) => q.ellipse(X + 20, 800, 300, 40, 0, 0, 7), rgba('#0a0c24', 0.6));
  halo(ctx, X, 770, 420, '#a9d8f4', 0.35, { flat: 0.25 });
  if (nacht > 0) form(ctx, ALL, rgba(NACHT, stufe(nacht, 48)));
  // the mould opens: each half takes its half of the night with it
  if (weit < 1290) for (const side of [-1, 1]) {
    ctx.save(); ctx.beginPath(); ctx.rect(side < 0 ? -400 : X + weit, -100, side < 0 ? 400 + X - weit : 1400, H + 200); ctx.clip();
    ctx.save(); ctx.translate(side * weit, 0); nachtDunst(ctx); ctx.restore();
    ctx.drawImage(rueckwand(side), (side < 0 ? 580 : 950) + side * weit, -40, 390, 900);
    formHaelften(ctx, t, s, side);
    ctx.save(); ctx.translate(side * weit, 0); fussland(ctx, t, 1); ctx.restore();
    ctx.restore();
  }
  // the pearl rolls a little, and there is a line on it
  const dreh = lin(auf + 0.4, auf + 3.4, t);
  const g = -1.5 * (1 - mix(dreh, s2(dreh), 0.45));
  const fest = s2(lin(0.93, 1, dreh));
  perle(ctx, X, Y, R, { naht: fest });
  nahtDreht(ctx, X, Y, R, g, (1 - fest) * lin(0, 0.3, dreh) * 0.68);
  if (weit < 1290) riegel25(ctx, t, s, weit);
  const gl = lin(auf + 3.35, auf + 4, t);
  if (gl > 0 && gl < 1) halo(ctx, X + R * 0.02, mix(Y - R, Y + R, gl), 70, '#ffffff', 0.85 * Math.sin(Math.PI * gl));
}
