// Parts that only the hook needs: its grounds and skies, its props, its lights. Every function paints on the page in px unless its comment says otherwise.
import { art, bk, blob, canvas, circlePts, clamp, even, form, H, halo, limb, lin, memo, mixHex, mix, morph, P, plate, prng, rgb, rgba, s2, scaled, spline, trace, type, W, withUnit } from '../../../../bausatz/index.mjs';
import { body, bump, fade, flame, HAND_LINE, relief, ridge, rim } from './signs.mjs';

const TAU = 2 * Math.PI;
const EDGE = 60; // every ground reaches this far over the page, the camera breathes

// ── H.01: night hall ──
/** Dark sky over the giant, from ink down to navy */
export function nightSky(ctx) {
  ctx.drawImage(memo('hook night sky', () => plate(W + 2 * EDGE, H + 2 * EDGE, (x, y) => (y - EDGE) / 900, [[0, '#070a22'], [0.6, '#0a1136'], [1, '#0e1a50']])), -EDGE, -EDGE);
}
/** A few still stars, two groups that glimmer by turns */
export function stars(ctx, t, alpha = 1) {
  for (const group of [0, 1]) {
    const picture = art(`hook stars ${group}`, W, 700, (c) => {
      const random = prng(12 + group);
      for (let i = 0; i < 34; i++) {
        const r = 0.8 + 1.7 * random() ** 3;
        c.fillStyle = random() > 0.75 ? P.g1 : '#9fb4f0';
        c.globalAlpha = 0.35 + 0.6 * random();
        c.beginPath();
        c.arc(random() * W, random() * 700, r, 0, 7);
        c.fill();
      }
    });
    ctx.save();
    ctx.globalAlpha *= alpha * (0.66 + 0.34 * Math.sin(t * 1.3 + group * 2.6));
    ctx.drawImage(picture, 0, 0);
    ctx.restore();
  }
}
/** The ground in front of the giant with the pool of light its key throws. y = line of the ground, light 0..1, bare = only the pool */
export function nightFloor(ctx, y, light = 1, bare = false) {
  const dark = memo('hook night floor', () => plate(W + 700, 420, (x, py) => py / 420, [[0, '#0b1240'], [0.25, '#080d2c'], [1, '#050820']]));
  const pool = memo('hook night pool', () => plate(W + 700, 420, (x, py) => {
    const [dx, dy] = [(x - W / 2 - 350) / 900, (py - 58) / 122];
    return clamp(1.12 - Math.hypot(dx, dy) - 0.3 * clamp(1 - py / 46));
  }, [[0, P.g5, 0], [0.12, P.g5, 0.2], [0.4, P.g4, 0.85], [0.7, P.g3, 1], [1, P.g2, 1]], { grain: 0.5 }));
  if (!bare) ctx.drawImage(dark, -350, y);
  ctx.save();
  ctx.globalAlpha *= clamp(light);
  ctx.drawImage(pool, -350, y);
  ctx.restore();
}

// ── H.02 and H.03: the wide plain ──
export const PLAIN = { horizon: 540, sun: [250, 506], sunR: 112 };
const FAR = 1100; // the plain reaches this much further to the right, the picture follows the leap
/** Evening sky, the night stays on the right. up 0 = the sun is going down … 1 = it has come up again, y = how much lower its horizon lies than at rest */
export function eveningSky(ctx, up = 0, alpha = 1, y = 0) {
  const [sx] = PLAIN.sun;
  const make = (key, near, high, stops) => memo(`hook evening ${key}`, () => plate(W + 2 * EDGE + FAR, 760, (x, y) => {
    const [dx, dy] = [(x - EDGE - sx) / near, (y - EDGE - PLAIN.horizon) / high];
    const band = clamp(1 - Math.abs(y - EDGE - PLAIN.horizon) / (high * 0.8)) ** 1.6 * Math.exp(-Math.abs(dx) * 0.55);
    return clamp(0.98 * Math.exp(-1.6 * Math.hypot(dx, dy)) + 0.36 * band);
  }, stops, { grain: 0.24 }));
  const low = make('low', 640, 320, [[0, '#080d2e'], [0.1, '#0f1445'], [0.26, '#2a2360'], [0.44, '#713a5c'], [0.62, '#bb6047'], [0.8, '#eda24f'], [1, '#ffdf94']]);
  const high = make('high', 860, 470, [[0, '#0a1038'], [0.1, '#141a55'], [0.24, '#33306f'], [0.4, '#7c4366'], [0.56, '#cf7648'], [0.74, '#f6b75f'], [1, '#fff2c2']]);
  ctx.save();
  ctx.globalAlpha *= alpha;
  if (y > 0) {
    ctx.fillStyle = '#080d2e';
    ctx.fillRect(-EDGE, -EDGE, W + 2 * EDGE + FAR, y);
  }
  ctx.drawImage(low, -EDGE, y - EDGE);
  ctx.globalAlpha *= clamp(up);
  if (up > 0.01) ctx.drawImage(high, -EDGE, y - EDGE);
  ctx.restore();
}
/** The disc of the sun */
export function sun(ctx, x, y, r, glow = 1) {
  halo(ctx, x, y, r * 4, '#ffb35c', 0.6 * glow, { grain: 0.35 });
  form(ctx, (c) => c.arc(x, y, r, 0, 7), SUN, ...sunShade(x, y, r));
}
const SUN = '#ffdf86';
const sunShade = (x, y, r, low = 1) => [fade(x, y + r * 1.05, x, y - r * 0.5, '#f39a3c', 0.95 * low), fade(x - r * 0.4, y - r, x + r * 0.2, y + r * 0.1, P.g0, 0.9)];
/** The plain with its far hills, y = how much lower it lies than at rest. warm 0..1 = light of the sun on it */
export function plain(ctx, y = 0, warm = 1) {
  const { horizon, sun: [sx] } = PLAIN;
  const [wide, high] = [W + 2 * EDGE + FAR, 640];
  const waves = [[90, 0.0021, 0.4], [178, 0.0016, 2.1], [300, 0.0012, 3.6]]; // long low swells of the ground, their backs catch the light
  const ground = (key, stops) => memo(`hook plain ${key}`, () => plate(wide, high, (x, py) => {
    const path = clamp(1 - Math.abs(x - EDGE - sx - py * 1.7) / (150 + py * 2.6)); // the way of the light widens towards us
    let swell = 0;
    for (const [at, rate, shift] of waves) {
      const crest = at + 0.24 * at * Math.sin(x * rate + shift);
      const below = py - crest;
      if (below > 0) swell += 0.2 * Math.exp(-below / (at * 0.16));
    }
    const near = clamp(1.25 - (x - EDGE) / 2100);
    return clamp(0.1 + 0.62 * path ** 1.4 + swell * near * (0.35 + path) + 0.26 * near * clamp(1 - py / 20));
  }, stops, { grain: 0.38 }));
  const night = ground('night', [[0, '#070b2a'], [0.3, '#0d1440'], [1, '#1d235e']]);
  const lit = ground('lit', [[0, '#080c2c'], [0.12, '#10133f'], [0.26, '#2c2055'], [0.44, '#77404a'], [0.64, '#c67a3e'], [0.84, '#f0b05a'], [1, '#ffe0a0']]);
  const hills = art('hook far hills', wide, 120, (c) => {
    const line = [[0, 100], [140, 88], [330, 104], [560, 92], [800, 102], [1010, 78], [1250, 52], [1420, 76], [1640, 56], [1900, 84], [2100, 60], [wide, 78], [wide, 120], [0, 120]];
    body(c, (q) => blob(q, line, { k: 0.45 }), '#0f154a', fade(-60, 0, 900, 0, '#7c4458', 0.95), rim((q) => blob(q, line.slice(0, 8), { close: false }), '#c07a50', 9, 0.7, { open: true }));
  });
  ctx.save();
  ctx.translate(0, y);
  ctx.drawImage(hills, -EDGE, horizon - 100);
  ctx.drawImage(night, -EDGE, horizon);
  ctx.globalAlpha *= clamp(warm);
  ctx.drawImage(lit, -EDGE, horizon);
  ctx.restore();
}
const GRAINS = (() => {
  const random = prng(77);
  return Array.from({ length: 130 }, () => [random(), random(), random(), random()]);
})();
/** A trail of golden light along points on the page: a sheaf of strands, wide apart at its start and drawn together at its end. `spread` = px across at the start, grains of gold hang around it */
export function lightTrail(ctx, points, spread, t, alpha = 1) {
  if (alpha <= 0.01) return;
  const line = spline(points, 48);
  const apart = (v) => spread * (1 - v) ** 1.5 * (0.35 + 0.65 * clamp(v * 7)) + 5;
  ctx.save();
  ctx.globalAlpha *= alpha;
  const veil = limb(line, line.map((_, i) => apart(i / 48) * 0.9 + 4), 48);
  const [[x0, y0], [x1, y1]] = [line[34], line[0]];
  form(ctx, veil, null, fade(x0, y0, x1, y1, P.g3, 0.75, 1.2));
  for (let k = 0; k < 6; k++) {
    const side = (k - 2.5) / 2.5;
    const strand = line.map(([x, y], i) => {
      const v = i / 48;
      return [x + side * 0.5 * apart(v), y + side * apart(v) * 0.8 + 9 * (1 - v) * Math.sin(v * 9 - t * 5 + k * 2.1)];
    }).slice(2 * (k % 3) + Math.abs(k - 2));
    form(ctx, limb(strand, strand.map((_, i) => 0.6 + (2.6 + 2.6 * (k % 2)) * (i / strand.length) ** 0.7), 40), [P.g2, P.g1, P.g3][k % 3]);
  }
  for (const [a, b, d, e] of GRAINS) {
    const v = a ** 0.8;
    const [px, py] = line[Math.floor(v * 47)];
    const life = (b + t * (0.3 + 0.4 * e)) % 1;
    const far = 12 + apart(v) * 1.4 + 70 * life;
    ctx.save();
    ctx.globalAlpha *= (1 - life) * clamp(life * 6);
    ctx.fillStyle = e > 0.5 ? P.g1 : P.g2;
    const r = 1.6 + 3.8 * d * d;
    ctx.fillRect(px + (d - 0.5) * far * 2, py + (e - 0.6) * far * 1.4 + 40 * life * life, r, r);
    ctx.restore();
  }
  ctx.restore();
}
/** Gold dust that flies up from the ground at a contact. age = seconds since then */
export function goldBurst(ctx, x, y, age, size = 1) {
  if (age <= 0 || age > 1.1) return;
  for (const [a, b, d, e] of GRAINS.slice(0, 80)) {
    const angle = -0.15 - 2.85 * a;
    const speed = (160 + 560 * b) * size;
    const slow = (1 - Math.exp(-3.2 * age)) / 3.2;
    const [px, py] = [x + Math.cos(angle) * speed * slow * 1.5, y + Math.sin(angle) * speed * slow * 0.55 + 190 * age * age * size];
    if (py > y + 26) continue;
    ctx.save();
    ctx.globalAlpha *= clamp(1.1 - age / (0.5 + 0.6 * e));
    ctx.fillStyle = d > 0.5 ? P.g1 : P.g2;
    const r = (2 + 5 * d * d) * size;
    ctx.fillRect(px, py, r, r);
    ctx.restore();
  }
}
/** Blades of grass in front, black against the light */
export function grass(ctx, t, y = 0) {
  const random = prng(5);
  ctx.save();
  ctx.translate(0, y);
  ctx.fillStyle = '#050822';
  ctx.beginPath();
  for (let i = 0; i < 46; i++) {
    const x = -80 + (i / 45) * (W + 560) + random() * 30;
    const tall = 46 + 95 * random() * (0.45 + 0.75 * Math.abs(x / W - 0.45));
    const bend = (random() - 0.35) * 60 + 7 * Math.sin(t * 1.4 + i * 0.8);
    ctx.moveTo(x - 7, H + 70);
    ctx.quadraticCurveTo(x - 3, H + 70 - tall * 0.8, x + bend, H + 30 - tall);
    ctx.quadraticCurveTo(x + 9, H + 70 - tall * 0.6, x + 10, H + 70);
  }
  ctx.fill();
  ctx.restore();
}

// ── from the key to the sun ──
const keyPts = memo('hook key outlines', () => [-0.232, 0.268].map((side) => {
  const [w, h, r] = [0.535, 0.66, 0.07];
  const tip = [side - w / 2, 0];
  const [top, low] = [[side + w / 2, -h / 2], [side + w / 2, h / 2]];
  const corner = ([ax, ay], [bx, by], [cx, cy]) => { // rounded corner b between a and c
    const near = ([px, py]) => { const d = Math.hypot(px - bx, py - by); return [bx + ((px - bx) / d) * r * 1.5, by + ((py - by) / d) * r * 1.5]; };
    return [near([ax, ay]), [bx + (near([ax, ay])[0] - bx) * 0.25 + (near([cx, cy])[0] - bx) * 0.25, by + (near([ax, ay])[1] - by) * 0.25 + (near([cx, cy])[1] - by) * 0.25], near([cx, cy])];
  };
  return even([...corner(low, tip, top), ...corner(tip, top, low), ...corner(top, low, tip)], 90, 0.35);
}));
/** The light of the rewind key as one shape that turns into a disc: share 0 = both triangles, 1 = disc of radius r. w = width of the key */
export function keyToDisc(ctx, x, y, w, r, share, glow = 1) {
  if (glow > 0) halo(ctx, x, y, Math.max(w * 0.95, r * 4.2), '#ffb35c', 0.6 * glow, { grain: 0.35 });
  for (const outline of keyPts) {
    const [cx, cy] = outline.reduce(([a, b], [px, py]) => [a + px / outline.length, b + py / outline.length], [0, 0]);
    const start = Math.atan2(outline[0][1] - cy, outline[0][0] - cx);
    const disc = outline.map((_, i) => {
      const a = start + (i / outline.length) * TAU;
      return [Math.cos(a) * r, Math.sin(a) * r];
    });
    const now = morph(outline.map(([px, py]) => [px * w, py * w]), disc, share).map(([px, py]) => [x + px, y + py]);
    form(ctx, now, mixHex(P.g1, SUN, Math.round(share * 12) / 12), ...sunShade(x, y, r, share));
  }
}

// ── H.04, H.05 and H.18: the bathroom before dawn, the mirror is its only lamp ──
const hash = (a, b) => { const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return v - Math.floor(v); };
/** A tiled wall. The lamp at (x, y) with half axes rx, ry throws its light on it, light 0..1. key names the view: every wall is painted once */
export function tileWall(ctx, key, { x, y, rx, ry, reach = 760 }, light = 1, { tile = 104, width = W, height = H } = {}) {
  const tiles = (px, py) => { // → [own shade −1..1, inside the joint 0..1, lift of the edges −1..1 towards the lamp]
    const [column, row] = [Math.floor(px / tile), Math.floor(py / tile)];
    const [u, v] = [px - column * tile, py - row * tile];
    const joint = Math.min(u, tile - u, v, tile - v);
    const [dx, dy] = [x - px, y - py];
    const far = Math.hypot(dx, dy) || 1;
    const edge = 8;
    const lift = (u < edge ? -dx : tile - u < edge ? dx : 0) / far + (v < edge ? -dy : tile - v < edge ? dy : 0) / far;
    const gloss = clamp(1 - Math.abs((u - v) / tile + (hash(column, row) - 0.5) * 0.9) * 5) * 0.5; // a slanting reflection in the glaze
    return [2 * hash(row, column) - 1 + gloss, joint < 2 ? 1 : 0, lift];
  };
  const near = (px, py) => {
    const d = Math.hypot((px - x) / rx, (py - y) / ry);
    return d <= 1 ? 1 : 1 / (1 + ((d - 1) * Math.min(rx, ry)) / (reach * 0.3)) ** 1.55;
  };
  const wide = width + 2 * EDGE;
  const high = height + 2 * EDGE;
  const dark = memo(`hook tiles ${key} dark`, () => plate(wide, high, (px, py) => {
    const [shade, joint, lift] = tiles(px - EDGE, py - EDGE);
    return joint ? 0.05 : clamp(0.34 + 0.16 * shade + 0.32 * lift + 0.2 * near(px - EDGE, py - EDGE));
  }, [[0, '#050822'], [0.3, '#0a1036'], [0.7, '#121a4c'], [1, '#22317c']], { grain: 0.2, coarse: false }));
  const lit = memo(`hook tiles ${key} lit`, () => plate(wide, high, (px, py) => {
    const [shade, joint, lift] = tiles(px - EDGE, py - EDGE);
    return clamp(near(px - EDGE, py - EDGE) * (joint ? 0.42 : 1 + 0.12 * shade + 0.42 * lift));
  }, [[0, P.g5, 0], [0.17, P.g5, 0], [0.3, P.g5, 0.8], [0.5, P.g4, 1], [0.76, P.g3, 1], [1, P.g2, 1]], { grain: 0.4, coarse: false }));
  ctx.drawImage(dark, -EDGE, -EDGE);
  ctx.save();
  ctx.globalAlpha *= clamp(light);
  if (light > 0.01) ctx.drawImage(lit, -EDGE, -EDGE);
  ctx.restore();
}
/** The washstand under the mirror: y = its back edge at the wall, (x) = middle of the basin, light 0..1 of the mirror */
export function washstand(ctx, x, y, light = 1) {
  const picture = memo('hook washstand', () => plate(W + 2 * EDGE, 400, (px, py) => {
    const dx = (px - EDGE - x) / 620;
    if (py < 74) return 0.42 + 0.58 * Math.exp(-dx * dx * 1.7) * (0.55 + 0.45 * (1 - py / 74)); // the top
    if (py < 92) return 0.42 + 0.58 * Math.exp(-dx * dx * 2.2); // the rounded front edge
    return Math.max(0, 0.3 - (py - 92) / 420 + 0.12 * Math.exp(-dx * dx * 3));
  }, [[0, '#050822'], [0.22, '#0b1240'], [0.42, '#1a2766'], [0.56, '#6d5a68'], [0.72, '#c8953f'], [0.88, P.g2], [1, P.g1]], { grain: 0.34 }));
  const dark = memo('hook washstand dark', () => plate(W + 2 * EDGE, 400, (px, py) => (py < 92 ? 0.8 : 0.45 - (py - 92) / 500), [[0, '#050822'], [1, '#16215c']], { grain: 0.2 }));
  ctx.drawImage(dark, -EDGE, y);
  ctx.save();
  ctx.globalAlpha *= clamp(light);
  ctx.drawImage(picture, -EDGE, y);
  ctx.restore();
  form(ctx, (c) => c.ellipse(x, y + 40, 300, 23, 0, 0, 7), '#0b1240', fade(x, y + 66, x, y + 22, P.g3, 0.85 * light), fade(x - 300, y + 30, x - 160, y + 40, '#050822', 0.9));
}
/** The tap over the basin, (x, y) = its foot */
export function tap(ctx, x, y, size, light = 1) {
  scaled(ctx, x, y, size, (c) => {
    const brass = (from, to) => [fade(from, 0, mix(from, to, 0.6), 0, P.g1, 0.95 * light), fade(to, 0, mix(from, to, 0.45), 0, '#0b1240', 0.85)];
    for (const side of [-1, 1]) {
      form(c, (q) => q.roundRect(side * 74 - 13, -40, 26, 46, 6), '#5a5f9a', ...brass(side * 74 - 13, side * 74 + 13));
      form(c, (q) => q.roundRect(side * 74 - 34, -52, 68, 15, 7), '#5a5f9a', ...brass(side * 74 - 34, side * 74 + 34));
    }
    const neck = limb([[0, 4], [0, -92], [6, -128], [32, -146], [60, -132], [66, -96]], [16, 13, 13, 13, 13, 15], 40);
    body(c, neck, '#5a5f9a', ...brass(-18, 74), rim(neck, P.g0, 4, 0.8 * light));
    form(c, (q) => q.roundRect(-26, -6, 52, 13, 6), '#5a5f9a', ...brass(-26, 26));
  });
}
/** The small birthday cake, (x, y) = the middle of its plate, w = its width. six and zero 0..1 = the two candles are lit, light 0..1 = light of the mirror from its left */
export function cake(ctx, x, y, w, { t = 0, six = 1, zero = 1, light = 1 } = {}) {
  scaled(ctx, x, y, w / 200, (c) => {
    const own = Math.max(six, zero);
    form(c, (q) => q.ellipse(0, 0, 136, 15, 0, 0, 7), '#3a4a92', fade(-136, -8, 20, 4, P.g1, 0.9 * light), fade(136, 6, 40, 0, '#0b1240', 0.9));
    const side = (q) => blob(q, [[-100, -84, 1], [100, -84, 1], [100, -10], [82, 2], [0, 8], [-82, 2], [-100, -10]], { k: 0.4 });
    body(c, side, '#9a5d3a', fade(-104, 0, 10, 0, '#e8b06a', 0.95 * light), fade(110, 0, 10, 0, '#2a1a3c', 0.95), rim(side, '#3f2338', 9, 0.8));
    form(c, (q) => { q.rect(-99, -44, 198, 9); }, '#f3dfb8', fade(110, 0, 0, 0, '#5a4460', 0.95));
    const icing = [[-104, -86], [-60, -97], [0, -100], [60, -97], [104, -86], [105, -62], [94, -46], [82, -62], [64, -64], [54, -38], [42, -60], [20, -62], [8, -48], [-4, -62], [-26, -62], [-38, -30], [-52, -60], [-70, -62], [-80, -44], [-94, -48], [-105, -64]];
    body(c, (q) => blob(q, icing, { k: 0.5 }), '#f0dcc0', fade(112, -60, -10, -74, '#59508c', 0.95 - 0.3 * own), fade(-108, -80, 20, -80, '#fffaf0', 0.9 * light), rim((q) => blob(q, icing.slice(6), { close: false }), '#8d7196', 7, 0.7, { open: true }));
    form(c, (q) => q.ellipse(0, -87, 101, 12, 0, 0, 7), '#fbeed4', fade(104, -80, 0, -90, '#8b7fb4', 0.8 - 0.4 * own));
    for (const [digit, dx, lit] of [['6', -38, six], ['0', 40, zero]]) {
      const wax = mixHex('#d98d45', '#ffc56e', Math.round(clamp(own) * 8) / 8);
      const thick = (ox, colour, r) => { for (let a = 0; a < TAU; a += TAU / 8) type(c, digit, dx + ox + r * Math.cos(a), -89 + r * Math.sin(a), { size: 126, color: colour, align: 'center' }); };
      thick(4, '#7c4a34', 3.4);
      thick(0, wax, 3);
      form(c, limb([[dx, -170], [dx + 1, -184]], [2.2, 1.8], 6), '#2b1830');
      flame(c, dx + 1, -176, 58, { t: t + dx, lit, glow: 2.6, smoke: 0 });
    }
  });
}

// ── H.06: the back of your hand, close as a landscape ──
export const SKIN_UNIT = 10; // drawing units per unit of HAND_LINE
const HAND_EDGE = HAND_LINE.map(([x, y]) => [x * SKIN_UNIT, y * SKIN_UNIT]);
export const CUT = [[-128, -300], [72, -398]]; // from … to, as on the note
/** The outline of the hand with the arm behind it */
const handPath = (c) => blob(c, [[-176, 420], [-164, 200], ...HAND_EDGE, [168, 200], [184, 420]], { close: false, k: 0.45 });
/** How deep a point lies inside the hand, from a coarse grid */
const depthOf = () => memo('hook hand depth', () => {
  const [left, top, step, wide, high] = [-600, -1040, 12, 100, 126];
  const line = spline([[-176, 420], [-164, 200], ...HAND_EDGE, [168, 200], [184, 420]], 260);
  const inside = (x, y) => {
    let hit = false;
    for (let i = 0, j = line.length - 1; i < line.length; j = i++) {
      const [[ax, ay], [bx, by]] = [line[i], line[j]];
      if (ay > y !== by > y && x < ((bx - ax) * (y - ay)) / (by - ay) + ax) hit = !hit;
    }
    return hit;
  };
  const grid = new Float32Array(wide * high);
  for (let row = 0; row < high; row++) {
    for (let column = 0; column < wide; column++) {
      const [x, y] = [left + column * step, top + row * step];
      let best = 1e9;
      for (let i = 1; i < line.length; i++) {
        const [[ax, ay], [bx, by]] = [line[i - 1], line[i]];
        const [dx, dy] = [bx - ax, by - ay];
        const u = clamp(((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy || 1));
        best = Math.min(best, Math.hypot(x - ax - u * dx, y - ay - u * dy));
      }
      grid[row * wide + column] = inside(x, y) ? best : -best;
    }
  }
  return (x, y) => {
    const u = clamp((x - left) / step, 0, wide - 1.001);
    const v = clamp((y - top) / step, 0, high - 1.001);
    const [i, j] = [Math.floor(u), Math.floor(v)];
    const at = (a, b) => grid[(j + b) * wide + i + a];
    return mix(mix(at(0, 0), at(1, 0), u - i), mix(at(0, 1), at(1, 1), u - i), v - j);
  };
});
const KNUCKLES = [[-196, -470], [-62, -512], [72, -496], [206, -420]];
const VEINS = [[[-96, -120], [-40, -230]], [[-40, -230], [-52, -340]], [[-40, -230], [58, -330]], [[58, -330], [66, -440]], [[118, -110], [128, -240]], [[128, -240], [186, -330]]];
/** Heights of the back of the hand */
function handHeight(x, y) {
  const d = depthOf()(x, y);
  if (d <= 0) return 0;
  const round = 1 - Math.min(d, 64) / 64;
  const within = clamp(d / 46);
  let level = 128 * Math.sqrt(1 - round * round) + 46 * bump(x, y, 0, -330, 330, 420);
  KNUCKLES.forEach(([kx, ky], i) => {
    level += within * (52 * bump(x, y, kx, ky, 66, 84) + 26 * ridge(x, y, [kx * 0.98, ky + 30], [kx * 0.28, -70], 30));
    for (const [share, depth] of [[0.1, 1], [0.22, 0.6]]) level -= within * 7 * depth * ridge(x, y, [kx - 50, ky + 6 - 340 * share + 10 * i], [kx + 50, ky - 340 * share], 7);
  });
  for (const [from, to] of VEINS) level += within * 17 * ridge(x, y, from, to, 15, 9);
  // the cut: raised lips around a groove
  const [[ax, ay], [bx, by]] = CUT;
  const [dx, dy] = [bx - ax, by - ay];
  const along = ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy);
  if (along > -0.15 && along < 1.15) {
    const off = Math.abs((x - ax) * dy - (y - ay) * dx) / Math.hypot(dx, dy);
    level += Math.sin(Math.PI * clamp((along + 0.15) / 1.3)) * (20 * Math.exp(-(((off - 26) / 15) ** 2)) - 16 * Math.exp(-((off / 15) ** 2)));
  }
  return level + within * 1.0 * Math.sin(x * 0.17 + 2 * Math.sin(y * 0.05)) * Math.sin(y * 0.14 + 2 * Math.sin(x * 0.045)); // pores
}
/**
 * The hand in drawing units, wrist in the origin, fingers up, lit from above left. For the way in: skin 0..1 = from the paper of the note to flesh and light
 * gap 0..1.5 = how wide the cut stands open, ember 0..1 its glow
 */
export function skinHand(ctx, t, { skin = 1, gap = 1, ember = 1 } = {}) {
  const base = mixHex('#efe6cf', '#4d2738', Math.round(skin * 16) / 16);
  body(ctx, handPath, base, skin > 0.5 && fade(330, -60, -40, -330, '#1b1547', 0.95 * lin(0.5, 1, skin)));
  ctx.save();
  ctx.beginPath();
  handPath(ctx);
  ctx.clip();
  relief(ctx, 'hook skin hand', [-560, -1010, 900, 1430], handHeight, { x: -900, y: -1350, z: 760, reach: 1500, wrap: 0.04 }, [[0, '#6d3a3c', 0], [0.16, '#6d3a3c', 0], [0.3, '#8d5038', 1], [0.46, '#c07f4f', 1], [0.62, '#e9ae72', 1], [0.8, '#ffdfa6', 1], [1, '#fff6d8', 1]], { alpha: s2(skin), grain: 0.36, soft: 0, tone: (value) => value * 1.25 });
  ctx.restore();
  rim(handPath, '#0d1240', 30, 0.55 * skin)(ctx);
  rim((c) => blob(c, HAND_EDGE.slice(0, 27), { close: false, k: 0.45 }), '#ffc987', 13, 0.6 * skin, { open: true, fall: 2 })(ctx);
  cut(ctx, t, gap, ember * skin);
}
const CUT_LONG = Math.hypot(CUT[1][0] - CUT[0][0], CUT[1][1] - CUT[0][1]);
const CUT_TURN = Math.atan2(CUT[1][1] - CUT[0][1], CUT[1][0] - CUT[0][0]);
/** The two lips of the cut, from its left to its right end, in units along the cut */
function lips(gap) {
  const random = prng(8);
  return [-1, 1].map((side) => Array.from({ length: 11 }, (_, i) => {
    const u = i / 10;
    return [u * CUT_LONG, side * (3 + 21 * gap * Math.sin(Math.PI * u) ** 0.75 * (0.82 + 0.36 * random())) + 7 * Math.sin(u * 5)];
  }));
}
/** Outline of the cut in units of the hand, 120 points: it can turn into something else */
export const cutOutline = (gap) => {
  const [up, low] = lips(gap);
  return even([...up, ...low.reverse()], 120, 0.5).map(([x, y]) => [CUT[0][0] + x * Math.cos(CUT_TURN) - y * Math.sin(CUT_TURN), CUT[0][1] + x * Math.sin(CUT_TURN) + y * Math.cos(CUT_TURN)]);
};
/** The cut: an open seam that still glows */
function cut(ctx, t, gap, ember) {
  if (ember <= 0.02) return;
  const size = CUT_LONG;
  ctx.save();
  ctx.translate(...CUT[0]);
  ctx.rotate(CUT_TURN);
  const [up, low] = lips(gap);
  const lens = (c) => blob(c, [[-6, 0, 1], ...up.slice(1, -1), [size + 6, 0, 1], ...low.slice(1, -1).reverse()]);
  halo(ctx, size / 2, 0, size * 0.85, '#ff9d3c', 0.75 * ember * (0.8 + 0.2 * Math.sin(t * 2.4)), { flat: 0.62, grain: 0.4 });
  body(ctx, lens, '#54202a');
  ctx.save();
  ctx.globalAlpha *= ember;
  body(ctx, lens, '#f7932e', fade(0, 0, size * 0.4, 0, '#c2571f', 0.8), fade(size, 0, size * 0.6, 0, '#c2571f', 0.8), rim(lens, '#7c2f22', 9, 0.95));
  form(ctx, (c) => blob(c, [[size * 0.14, 2, 1], ...up.slice(2, 9).map(([x, y]) => [x, y * 0.42 + 2]), [size * 0.88, 1, 1], ...low.slice(2, 9).reverse().map(([x, y]) => [x, y * 0.42 + 2])]), P.g1, fade(0, 0, size * 0.5, 0, '#ffb35c', 0.9), fade(size, 0, size * 0.5, 0, '#ffb35c', 0.9));
  ctx.restore();
  rim((c) => blob(c, up, { close: false }), '#ffe3b0', 5, 0.8 * ember, { open: true })(ctx);
  ctx.restore();
}
/** A sticking plaster, (x, y) = its middle, w = its length. old 0..1 = grey and used, lift 0..1 = its right end has come off and bends up, squash = foreshortened by turning, shadow 0..1 = it lies on something */
export function plaster(ctx, x, y, w, { rot = 0, old = 0, lift = 0, squash = 1, shadow = 1 } = {}) {
  scaled(ctx, x, y, w / 200, (c) => {
    c.scale(1, squash);
    const end = 100 - 26 * lift;
    const up = -46 * lift;
    const strip = (q) => blob(q, [[-92, -29], [0, -29 + 2 * lift], [end - 12, -29 + up * 0.8], [end, -16 + up], [end, 14 + up], [end - 12, 28 + up * 0.8], [0, 29 + 2 * lift], [-92, 29], [-100, 16], [-100, -16]], { k: 0.32 });
    const colour = mixHex('#e2ae7c', '#6d5470', old);
    form(c, (q) => blob(q, [[-94, -20], [0, -18], [96, -18 - up * 0.2], [104, 20 - up * 0.3], [90, 40 - up * 0.3], [0, 40], [-94, 40]], { k: 0.3 }), `rgba(8,8,34,${(0.5 - 0.2 * lift) * shadow})`);
    body(c, strip, colour, fade(-104, -34, 10, 10, mixHex('#ffe0b0', '#9d83a0', old), 0.95), fade(104, 40 + up, 20, 0, mixHex('#a96a4c', '#33264e', old), 0.9), rim(strip, mixHex('#8d5038', '#241a44', old), 4, 0.8));
    form(c, (q) => q.roundRect(-36, -24 + up * 0.12, 70, 48, 5), mixHex('#f3d2a8', '#8d7694', old), fade(-38, -26, 20, 10, mixHex('#fff0cf', '#b39bb2', old), 0.8));
    c.fillStyle = mixHex('#a96a4c', '#33264e', old);
    for (const side of [-1, 1]) for (let i = 0; i < 6; i++) c.fillRect(side * 66 - 9 + (i % 3) * 9 + (side > 0 ? -8 * lift : 0), -9 + Math.floor(i / 3) * 14 + (side > 0 ? up * 0.6 : 0), 3.4, 3.4);
  }, rot);
}
/** All the old plasters, thrown on one heap. (x, y) = the ground under its middle */
export function plasterHeap(ctx, x, y, size = 1) {
  const picture = art('hook plaster heap', 760, 420, (c) => {
    const random = prng(41);
    form(c, (q) => q.ellipse(390, 350, 360, 60, 0, 0, 7), 'rgba(5,7,30,.6)');
    for (let i = 0; i < 26; i++) {
      const layer = i / 26;
      const spread = 300 * (1 - layer) ** 0.8;
      plaster(c, 380 + (random() * 2 - 1) * spread, 345 - 170 * layer ** 1.1 + (random() - 0.5) * 34, 176, { rot: (random() - 0.5) * 2.4, old: Math.round((0.75 - 0.5 * layer + 0.2 * random()) * 8) / 8, lift: random() * 0.7, squash: 0.72 });
    }
  });
  ctx.drawImage(picture, x - 380 * size, y - 350 * size, 760 * size, 420 * size);
}
/** The table under the hand, light from above left */
export function handGround(ctx) {
  ctx.drawImage(memo('hook hand ground', () => plate(W + 2 * EDGE, H + 2 * EDGE, (x, y) => clamp(1.06 - Math.hypot((x - 420) / 1750, (y + 120) / 1500)) ** 1.5, [[0, '#050822'], [0.2, '#0a1036'], [0.42, '#141a4e'], [0.6, '#3a2a58'], [0.78, '#8a5a3f'], [0.92, '#d0924a'], [1, '#f2c472']], { grain: 0.36 })), -EDGE, -EDGE);
}

// ── H.07: December in your chest ──
/** A room in the morning sun of another season: a window with a twig in blossom on the left */
export function morningRoom(ctx, t) {
  ctx.drawImage(memo('hook morning wall', () => plate(W + 2 * EDGE, H + 2 * EDGE, (x, y) => {
    const [dx, dy] = [(x - 560) / 1250, (y - 420) / 900];
    return clamp(1.02 - Math.hypot(dx, dy) ** 1.15);
  }, [[0, '#24123f'], [0.18, '#3d1c46'], [0.38, '#74333f'], [0.6, '#b8623a'], [0.8, '#e3924a'], [1, '#f3b163']], { grain: 0.3 })), -EDGE, -EDGE);
  const panes = art('hook window', 620, 900, (c) => {
    c.save();
    c.beginPath();
    for (const [x, y, w, h] of [[30, 30, 262, 262], [318, 30, 262, 262], [30, 318, 262, 524], [318, 318, 262, 524]]) c.rect(x, y, w, h);
    c.clip();
    c.drawImage(memo('hook window light', () => plate(620, 900, (x, y) => clamp(1.05 - Math.hypot((x - 330) / 620, (y - 300) / 900)), [[0, '#f0a955'], [0.45, '#ffc872'], [0.75, '#ffe3a0'], [1, '#fff6d2']], { grain: 0.24 })), 0, 0);
    c.restore();
    for (const [x, y, w, h] of [[0, 0, 612, 30], [0, 842, 612, 40], [0, 0, 30, 880], [580, 0, 30, 880], [292, 0, 26, 880], [0, 292, 612, 26]]) form(c, (q) => q.rect(x, y, w, h), '#4a2145', fade(x, y, x + Math.min(w, 40), y + Math.min(h, 40), '#8a4442', 0.7));
  });
  ctx.drawImage(panes, 70, 40);
  ctx.save();
  ctx.beginPath();
  ctx.rect(100, 70, 550, 812);
  ctx.clip();
  ctx.translate(-20, 470);
  ctx.rotate(0.012 * Math.sin(t * 1.1));
  const twig = [[0, 60], [150, 10], [290, -70], [420, -190]];
  form(ctx, limb(twig, [13, 10, 7, 3], 30), '#5a2a45');
  for (const [from, to] of [[[150, 10], [250, 50]], [[290, -70], [400, -62]], [[220, -30], [250, -150]]]) form(ctx, limb([from, [mix(from[0], to[0], 0.6), mix(from[1], to[1], 0.35)], to], [6, 4, 2], 14), '#5a2a45');
  const random = prng(19);
  for (const [x, y] of [[250, 50], [400, -62], [250, -150], [420, -190], [330, -108], [190, -8], [345, -66], [232, -92], [110, 26], [284, 40]]) {
    for (let k = 0; k < 5; k++) {
      const a = (k / 5) * TAU + random();
      form(ctx, (c) => c.ellipse(x + 13 * Math.cos(a), y + 13 * Math.sin(a), 11, 8, a, 0, 7), '#fff0dc', fade(x - 20, y + 20, x + 10, y - 8, '#e59a86', 0.8));
    }
    form(ctx, (c) => c.arc(x, y, 5, 0, 7), '#f39a3c');
  }
  ctx.restore();
}
/** The night of December behind the round glass: a lamp, firs, driving snow. r = radius, gust 0..1 whirls the flakes up. Fills a circle around the origin */
export function snowNight(ctx, r, t, gust = 0) {
  scaled(ctx, 0, 0, r / 200, (c) => {
    c.drawImage(memo('hook snow sky', () => plate(440, 440, (x, y) => clamp(0.95 - Math.hypot((x - 262) / 260, (y - 168) / 300)), [[0, '#060a28'], [0.35, '#122056'], [0.62, '#2b4798'], [0.84, '#7f9fe6'], [1, '#e4edff']], { grain: 0.3 })), -220, -220);
    const firs = art('hook firs', 440, 440, (q) => {
      const fir = (x, y, h, colour, edge) => {
        const tiers = [];
        for (let i = 0; i <= 5; i++) { const w = h * (0.05 + 0.055 * i); const v = y - h * (1 - i / 5.4); tiers.push([x - w, v, 1], [x - w * 0.62, v - 2, 1]); }
        const right = tiers.map(([px, py]) => [2 * x - px, py, 1]).reverse();
        body(q, (p) => blob(p, [[x, y - h * 1.06, 1], ...tiers, ...right]), colour, fade(x + h * 0.3, 0, x - h * 0.05, 0, edge, 0.8));
      };
      fir(96, 330, 170, '#122058', '#3f62b8');
      fir(172, 322, 120, '#16286a', '#4f74c8');
      fir(372, 334, 150, '#122058', '#2b4798');
      fir(38, 352, 230, '#0a123c', '#2b4798');
      form(q, (p) => { p.moveTo(-10, 330); p.bezierCurveTo(110, 300, 250, 336, 450, 306); p.lineTo(450, 450); p.lineTo(-10, 450); }, '#5f7fcf', fade(262, 300, 90, 430, '#dfe9ff', 0.95), fade(0, 450, 80, 330, '#122058', 0.9));
      form(q, limb([[262, 334], [262, 176]], [4, 3]), '#070b2a');
      form(q, [[248, 178], [276, 178], [272, 146], [252, 146]], '#ffd98a', fade(262, 150, 262, 180, P.g0, 0.9));
      form(q, (p) => blob(p, [[244, 146, 1], [262, 132, 1], [280, 146, 1]], { k: 0 }), '#070b2a');
    });
    c.drawImage(firs, -220, -220);
    halo(c, 42, -58, 120, '#ffc56e', 0.75, { grain: 0.35 });
    const random = prng(3);
    c.lineCap = 'round';
    for (const layer of [0, 1, 2]) {
      c.strokeStyle = ['#9fb8f0', '#dbe6ff', '#ffffff'][layer];
      c.lineWidth = 2.2 + layer * 1.9;
      c.beginPath();
      for (let i = 0; i < 88 - 22 * layer; i++) {
        const [a, b, d] = [random(), random(), random()];
        const speed = (150 + 130 * layer) * (0.8 + 0.4 * d);
        const whirl = gust * (30 + 60 * d);
        const px = ((((a * 480 - t * speed) % 480) + 480) % 480) - 240;
        const py = ((((b * 480 + t * speed * 0.52) % 480) + 480) % 480) - 240;
        const turn = t * (5 + 4 * d) + a * 9;
        const [x, y] = [px + whirl * Math.cos(turn), py + whirl * Math.sin(turn) - 60 * gust * d];
        const angle = 2.65 + gust * 1.6 * Math.sin(turn);
        const long = (2 + 6 * layer) * (1 + 0.8 * gust);
        c.moveTo(x, y);
        c.lineTo(x + Math.cos(angle) * long, y + Math.sin(angle) * long);
      }
      c.stroke();
    }
  });
}
/** A round window of brass with bolts around an opening of radius r, frost 0..1 creeps in from its edge */
export function brassRing(ctx, x, y, r, { frost = 1, rot = 0 } = {}) {
  scaled(ctx, x, y, r / 200, (c) => {
    const picture = art('hook brass ring', 560, 560, (q) => {
      q.translate(280, 280);
      const circle = (radius) => (p) => p.arc(0, 0, radius, 0, 7);
      q.save();
      q.beginPath();
      q.arc(0, 0, 262, 0, 7);
      q.moveTo(200, 0);
      q.arc(0, 0, 200, 0, 7, true);
      q.clip('evenodd');
      body(q, circle(262), '#a96a24', fade(-230, -220, 90, 90, P.g1, 0.95), fade(230, 210, -40, -20, P.g5, 0.95), rim(circle(262), '#3a1f2a', 9, 0.95));
      body(q, circle(222), P.g4, fade(200, 190, -60, -60, P.g1, 0.9), fade(-190, -180, 40, 40, P.g5, 0.95));
      rim(circle(246), P.g0, 9, 0.7)(q);
      q.restore();
      for (let i = 0; i < 10; i++) {
        const a = (i / 10) * TAU + 0.16;
        const [bx, by] = [240 * Math.cos(a), 240 * Math.sin(a)];
        body(q, (p) => p.arc(bx, by, 13, 0, 7), P.g3, fade(bx - 10, by - 10, bx + 5, by + 5, P.g0, 0.95), fade(bx + 12, by + 12, bx, by, P.g5, 0.95));
      }
    });
    c.save();
    c.rotate(rot);
    if (frost > 0) rim((q) => q.arc(0, 0, 202, 0, 7), '#eaf1ff', 40, 0.75 * frost, { fall: 1.5 })(c);
    c.drawImage(picture, -280, -280);
    c.restore();
  });
}
/** Breath with snow in it, leaving the mouth to the left. age = seconds since it began, power 0..1 */
export function coldBreath(ctx, x, y, age, power = 1) {
  if (age <= 0 || age > 2.2) return;
  const out = 1 - Math.exp(-2.6 * age);
  const random = prng(51);
  for (let i = 0; i < 5; i++) {
    const [px, py] = [x - (60 + 90 * i) * out * power - 12 * i, y - (10 + 14 * i) * out + 10 * Math.sin(i * 2 + age * 3)];
    halo(ctx, px, py, (46 + 34 * i) * (0.4 + 0.9 * out), '#dfe8ff', 0.62 * power * clamp(1.15 - age / 1.6) * clamp(age * 12), { flat: 0.72, grain: 0.42 });
  }
  ctx.fillStyle = '#f4f8ff';
  for (let i = 0; i < 46; i++) {
    const [a, b, d, e] = [random(), random(), random(), random()];
    const go = 1 - Math.exp(-(1.8 + 1.4 * a) * age);
    const spread = (b - 0.5) * 250 * go;
    ctx.save();
    ctx.globalAlpha *= clamp(age * 14) * clamp(1.9 - age - 0.6 * e) * clamp(power * 1.4 - 0.4 * a);
    const r = 2.5 + 6 * d * d;
    ctx.beginPath();
    ctx.arc(x - 26 - (90 + 520 * a) * go * power, y + spread * 0.55 + 120 * age * age * (0.4 + 0.6 * d) - 40 * go, r, 0, 7);
    ctx.fill();
    ctx.restore();
  }
}

// ── H.08: out of the overhead bin ──
/** The cabin across the aisle in warm light: closed bins, reading lights, windows at dusk, the first rows waiting. Covers 2040 × 860 from (−60, 0) */
export function cabin(ctx) {
  ctx.drawImage(art('hook cabin', 2040, 860, (c) => {
    c.drawImage(memo('hook cabin wall', () => plate(2040, 860, (x, y) => clamp(0.98 - 0.42 * Math.abs(x - 1000) / 1000 - 0.62 * Math.abs(y - 455) / 460), [[0, '#6a3240'], [0.25, '#a3563f'], [0.5, '#dd9550'], [0.75, '#f8c878'], [1, '#fff0c0']], { grain: 0.26 })), 0, 0);
    for (let i = 0; i < 4; i++) { // the bins on the other side
      const x = -180 + i * 580;
      const door = (q) => q.roundRect(x, 40, 556, 330, 54);
      form(c, (q) => q.roundRect(x + 6, 58, 556, 330, 54), 'rgba(74,24,52,.55)');
      body(c, door, '#eab469', fade(x, 380, x, 170, '#fff0c4', 0.95), fade(x, 30, x, 190, '#9a5145', 0.85), rim(door, '#7c3a40', 9, 0.8));
      form(c, (q) => q.roundRect(x + 208, 322, 140, 24, 12), '#8a4544', fade(x + 208, 346, x + 208, 324, '#ffe3a4', 0.6));
    }
    form(c, (q) => q.rect(0, 402, 2040, 40), '#b7683f', fade(0, 446, 0, 404, '#ffe3a4', 0.85));
    for (let i = 0; i < 6; i++) {
      const x = 150 + i * 350;
      halo(c, x, 440, 120, '#fff2c8', 0.8, { flat: 1.2, grain: 0.35 });
      form(c, (q) => q.ellipse(x, 436, 30, 8, 0, 0, 7), P.g0);
    }
    for (let i = 0; i < 8; i++) { // windows
      const x = 40 + i * 262;
      const pane = (q) => q.roundRect(x, 492, 112, 158, 50);
      form(c, (q) => q.roundRect(x - 15, 478, 142, 188, 62), '#e2a35c', fade(x - 20, 480, x + 90, 600, '#fff2c8', 0.8));
      body(c, pane, '#22367f', fade(x, 660, x, 540, '#c96f58', 0.95), rim(pane, '#0d1440', 14, 0.8));
    }
    for (let i = 0; i < 7; i++) { // seats and those who already sit
      const x = -20 + i * 330;
      if (i % 3 !== 1) {
        const hair = ['#3a1c3c', '#5a2c3a', '#241c4e'][i % 3];
        form(c, (q) => q.ellipse(x + 118, 640, 52, 64, 0, 0, 7), '#8a4f42');
        form(c, (q) => blob(q, [[x + 58, 660], [x + 60, 600], [x + 118, 566], [x + 176, 600], [x + 178, 660], [x + 150, 640], [x + 118, 632], [x + 86, 640]]), hair, fade(x + 118, 560, x + 118, 620, '#d98f5a', 0.6));
      }
      const seat = (q) => q.roundRect(x, 676, 236, 300, 56);
      body(c, seat, '#2b2a6e', fade(x + 118, 660, x + 118, 780, '#7f5a9a', 0.9), rim(seat, '#150f3c', 14, 0.8));
      form(c, (q) => q.roundRect(x + 38, 668, 160, 74, 16), '#f3dcb4', fade(x + 40, 750, x + 90, 690, '#b98a86', 0.8));
    }
  }), -60, 0);
}
/** The hard suitcase seen from its end, (x, y) = middle of its lower edge, w = width. lit 0..1 = warm light on its rims, swing = turn of the luggage tag */
export function suitcase(ctx, x, y, w, { rot = 0, swing = 0, lit = 1 } = {}) {
  scaled(ctx, x, y, w / 760, (c) => {
    const shell = (q) => q.roundRect(-380, -372, 760, 372, 66);
    body(c, shell, '#28398f', fade(0, 10, 0, -170, '#121950', 0.95), fade(-390, -380, -60, -170, '#5a77d8', 0.9), rim(shell, '#0a1036', 16, 0.8), rim((q) => { q.moveTo(-378, -250); q.quadraticCurveTo(-378, -371, -300, -371); q.lineTo(300, -371); q.quadraticCurveTo(378, -371, 378, -250); }, '#ffd08a', 13, 0.95 * lit, { open: true, fall: 1.2 }));
    for (const gx of [-262, -174, 174, 262]) { // ribs
      form(c, (q) => q.roundRect(gx - 12, -338, 24, 300, 12), '#1c2a78', fade(gx - 14, 0, gx + 2, 0, '#6f8ce6', 0.8), fade(gx + 14, 0, gx + 4, 0, '#0a1036', 0.8));
    }
    for (const side of [-1, 1]) body(c, (q) => { q.moveTo(side * 380, -96); q.lineTo(side * 380, -50); q.quadraticCurveTo(side * 378, 0, side * 314, 0); q.lineTo(side * 268, 0); q.quadraticCurveTo(side * 330, -26, side * 344, -96); }, '#8d9fe0', fade(side * 384, 0, side * 300, -60, '#31407e', 0.9));
    form(c, (q) => q.roundRect(-128, -252, 256, 96, 30), '#141d5c');
    body(c, limb([[-112, -196], [-96, -222], [0, -232], [96, -222], [112, -196]], [17, 19, 20, 19, 17], 30), '#0b1036', fade(0, -262, 0, -222, '#8fa8f0', 0.8));
    // a tag on a strap
    c.save();
    c.translate(86, -212);
    c.rotate(swing);
    form(c, limb([[0, 0], [2, 60]], [4, 4]), '#c97a3a');
    form(c, (q) => q.roundRect(-32, 56, 68, 104, 12), '#f0b02c', fade(-36, 50, 20, 110, '#ffe7a6', 0.9), fade(40, 170, 0, 100, '#8a4a1c', 0.8));
    form(c, (q) => { q.roundRect(-18, 92, 40, 7, 3); q.roundRect(-18, 110, 30, 7, 3); q.roundRect(-18, 128, 36, 7, 3); }, '#6b3520');
    c.restore();
  }, rot);
}
/** An arm of yours that holds the side of something: fingers over its edge at (x, y), the arm goes down to (fx, fy). side −1 = on its left edge, 1 = on its right. Draw part 'arm' before and part 'fingers' after the thing */
export function grip(ctx, part, x, y, side, [fx, fy], { strain = 0 } = {}) {
  ctx.save();
  if (part === 'arm') {
    const wrist = [x + side * 52, y + 92];
    const along = (share, bow = 0) => [mix(wrist[0], fx, share) + side * bow, mix(wrist[1], fy, share)];
    const round = (points, radii) => { const outline = limb(points, radii, 12); return (c) => blob(c, outline); };
    const palm = round([[x + side * 4, y - 62], [x + side * 26, y + 6], wrist, along(0.3)], [36, 50, 40, 42]);
    body(ctx, palm, '#a9694a', fade(x + side * 84, y, x + side * 20, y, '#ffcf98', 0.95), fade(x - side * 20, y, x + side * 30, y, '#5a2c3a', 0.9));
    const sleeve = round([along(0.13), along(0.5, 16), [fx, fy]], [60, 82, 100]);
    const [cx, cy] = along(0.5);
    body(ctx, sleeve, '#dd9a2e', fade(cx + side * 88, cy, cx + side * 8, cy, '#ffe391', 0.95), fade(cx - side * 84, cy, cx + side * 10, cy, '#8a4520', 0.95), rim(sleeve, '#6e3520', 7, 0.6));
    const turn = Math.atan2(fy - wrist[1], fx - wrist[0]) - Math.PI / 2;
    scaled(ctx, ...along(0.13), 1, (c) => body(c, (q) => q.roundRect(-68, -34, 136, 44, 20), '#c27a24', fade(side * 70, 0, 0, 0, '#ffe391', 0.95), fade(-side * 70, 0, 0, 0, '#6e3520', 0.95)), turn);
  } else {
    [[-78, 96, 21], [-34, 116, 24], [12, 112, 24], [54, 88, 21]].forEach(([dy, long, r], i) => {
      const from = [x + side * 30, y + dy - 6];
      const knuckle = [x + side * 4, y + dy - 10 - 3 * strain];
      const tip = [x - side * (long - 20), y + dy + 8 + 3 * Math.sin(i * 2)];
      const finger = limb([from, knuckle, [mix(knuckle[0], tip[0], 0.55), y + dy - 12 - 5 * strain], tip], [r, r * 1.08, r, r * 0.82], 20);
      form(ctx, finger.map(([px, py]) => [px + 3, py + 11]), 'rgba(8,8,40,.45)');
      body(ctx, finger, '#c08050', fade(x, y + dy + 26, x, y + dy - 2, '#5f3040', 0.95), fade(x, y + dy - 36, x, y + dy - 12, '#ffdca8', 0.95), rim(finger, '#5f3040', 5, 0.7));
      form(ctx, (c) => c.ellipse(tip[0] + side * 7, tip[1] - 5, 13, 10, side * -0.12, 0, 7), '#efc39a', fade(tip[0], tip[1] + 6, tip[0], tip[1] - 8, '#a9694a', 0.6));
    });
  }
  ctx.restore();
}
const BIN_EDGE = 280; // while the opening is still small, its light has to reach further
/** The dark inside of the bin around an opening (points of its outline). reach = how far the dark goes outwards in shares of the outline, null = everywhere. warm 0..1 = light on its rim */
export function binInside(ctx, hole, { warm = 1, colour = '#070a26' } = {}) {
  const [left, right] = [Math.min(...hole.map(([x]) => x)), Math.max(...hole.map(([x]) => x))];
  const [top, low] = [Math.min(...hole.map(([, y]) => y)), Math.max(...hole.map(([, y]) => y))];
  ctx.save();
  ctx.beginPath();
  ctx.rect(-200, -200, W + 400, H + 400);
  trace(ctx, hole);
  ctx.clip('evenodd');
  ctx.fillStyle = colour;
  ctx.fillRect(-200, -200, W + 400, H + 400);
  ctx.save();
  ctx.globalAlpha *= warm;
  ctx.translate((left + right) / 2, (top + low) / 2);
  ctx.scale((right - left) / 1560, (low - top) / 620);
  ctx.translate(-960, -460);
  // light that falls on floor, ceiling and sides, ribs in the floor run towards us
  ctx.drawImage(memo('hook bin light', () => plate(W + 2 * BIN_EDGE, H + 2 * BIN_EDGE, (px, py) => {
    const [x, y] = [px - BIN_EDGE, py - BIN_EDGE];
    const [dx, dy] = [Math.max(0, Math.abs(x - 960) - 700), Math.max(0, y < 460 ? 230 - y : y - 690)];
    const far = Math.hypot(dx, dy * (y < 460 ? 1.5 : 0.8));
    let level = 1.02 / (1 + (far / 150) ** 1.7);
    if (y > 740) {
      const lane = ((x - 960) / (1 + (y - 770) / 330)) / 74;
      level *= Math.abs(lane - Math.round(lane)) < 0.075 ? 0.45 : 1;
    }
    return level;
  }, [[0, '#070a26'], [0.16, '#0d1038'], [0.34, '#241a4a'], [0.55, '#6a3444'], [0.76, '#c07844'], [0.92, '#f0b868'], [1, '#ffe0a0']], { grain: 0.36 })), -BIN_EDGE, -BIN_EDGE);
  ctx.restore();
  rim(hole, '#04061a', 26, 0.95)(ctx);
  ctx.restore();
}
/** The brass of the round window along any outline (clockwise), wide = px. dark 0..1 = it turns into the shaded edge of the bin, bolts = how many */
export function brassAlong(ctx, hole, wide, dark = 0, bolts = 10) {
  const count = hole.length;
  const outward = hole.map((_, i) => {
    const [ax, ay] = hole[(i + count - 2) % count];
    const [bx, by] = hole[(i + 2) % count];
    const long = Math.hypot(bx - ax, by - ay) || 1;
    return [(by - ay) / long, (ax - bx) / long];
  });
  const ring = (share) => hole.map(([x, y], i) => [x + outward[i][0] * wide * share, y + outward[i][1] * wide * share]);
  const [outer, inner] = [ring(1), ring(0.35)];
  const [left, right] = [Math.min(...outer.map(([x]) => x)), Math.max(...outer.map(([x]) => x))];
  const [top, low] = [Math.min(...outer.map(([, y]) => y)), Math.max(...outer.map(([, y]) => y))];
  const step = Math.round(dark * 12) / 12;
  const tone = (colour) => mixHex(mixHex(colour, '#6a2c1c', clamp(step * 1.7)), '#170f34', clamp(step * 2 - 1)); // over a red brown, so it never gets grey
  ctx.save();
  ctx.beginPath();
  trace(ctx, outer);
  trace(ctx, hole);
  ctx.clip('evenodd');
  body(ctx, outer, tone('#a96a24'), fade(left, top, mix(left, right, 0.62), mix(top, low, 0.62), tone(P.g1), 0.95), fade(right, low, mix(left, right, 0.4), mix(top, low, 0.4), tone(P.g5), 0.95), rim(outer, '#3a1f2a', wide * 0.15, 0.95));
  body(ctx, inner, tone(P.g4), fade(right, low, mix(left, right, 0.35), mix(top, low, 0.35), tone(P.g1), 0.9), fade(left, top, mix(left, right, 0.6), mix(top, low, 0.6), tone(P.g5), 0.95));
  ctx.restore();
  for (let i = 0; i < bolts; i++) {
    const at = Math.round((0.275 + i / bolts) * count) % count;
    const [x, y] = ring(0.65)[at];
    const r = wide * 0.21 * (1 - dark);
    if (r > 0.5) body(ctx, (c) => c.arc(x, y, r, 0, 7), tone(P.g3), fade(x - r * 0.8, y - r * 0.8, x + r * 0.4, y + r * 0.4, tone(P.g0), 0.95), fade(x + r, y + r, x, y, tone(P.g5), 0.95));
  }
}

// ── H.09: the reflection turns into cells ──
/** One round cell in a colour, 128 px across, painted once per shade: soft body, bright rim, nucleus */
const cellSprite = (key, colour) => memo(`hook cell ${key}`, () => {
  const [pic, c] = canvas(128, 128);
  c.translate(64, 64);
  withUnit(1, () => {
    const round = (r) => (q) => q.arc(0, 0, r, 0, 7);
    body(c, round(60), colour, fade(-58, -58, 20, 20, mixHex(colour, '#fff6d8', 0.55), 0.9), fade(60, 58, 0, 0, mixHex(colour, '#2a1240', 0.5), 0.9), rim(round(60), mixHex(colour, '#fff6d8', 0.75), 7, 0.9));
    c.translate(5, 6);
    body(c, round(23), mixHex(colour, '#3a1645', 0.45), fade(-22, -22, 8, 8, mixHex(colour, '#ffe3a0', 0.5), 0.85), rim(round(23), mixHex(colour, '#2a1240', 0.7), 4, 0.8));
    c.fillStyle = mixHex(colour, '#fff6d8', 0.7);
    c.beginPath();
    c.arc(-6, -6, 5, 0, 7);
    c.fill();
  });
  return pic;
});
/** The cells a picture falls apart into, as a list { x, y, r, turn, key, colour }. The picture fills w × h around the origin, only its oval counts. size = px from one cell to the next */
export const cellField = (key, picture, w, h, size = 56) => memo(`hook cells ${key} ${size}`, () => {
  const [small, sc] = canvas(Math.round(w / 8), Math.round(h / 8));
  sc.drawImage(picture, 0, 0, small.width, small.height);
  const data = sc.getImageData(0, 0, small.width, small.height).data;
  const random = prng(23);
  const list = [];
  const step = size * 0.86;
  for (let row = 0; row * step < h + size; row++) {
    for (let column = 0; column * size < w + size; column++) {
      const x = column * size + (row % 2 ? size / 2 : 0) + (random() - 0.5) * size * 0.16 - w / 2;
      const y = row * step + (random() - 0.5) * size * 0.16 - h / 2;
      const far = Math.hypot(x / (w / 2), y / (h / 2));
      if (far > 1 + size / w) continue;
      const pull = Math.min(1, 0.95 / (far || 1)); // the colour comes from inside the oval
      const [px, py] = [Math.round((x * pull + w / 2) / 8), Math.round((y * pull + h / 2) / 8)];
      const at = (clamp(py, 0, small.height - 1) * small.width + clamp(px, 0, small.width - 1)) * 4;
      const tone = [0, 1, 2].map((i) => Math.min(255, Math.round(data[at + i] / 28) * 28));
      list.push({ x, y, r: size * (0.52 + 0.06 * random()), turn: random() * TAU, key: tone.join('-'), colour: `#${tone.map((v) => v.toString(16).padStart(2, '0')).join('')}` });
    }
  }
  return list;
});
/** One cell of a field at a place of its own, r = px */
export function cellAt(ctx, { key, colour }, x, y, r, alpha = 1) {
  if (alpha <= 0.01) return;
  ctx.save();
  ctx.globalAlpha *= clamp(alpha);
  ctx.drawImage(cellSprite(key, colour), x - r, y - r, 2 * r, 2 * r);
  ctx.restore();
}
/** A whole field of cells. go(x, y) → 0..1 = how far the one at that place is a cell already, sway = px they swing */
export function cells(ctx, field, t, go, sway = 4) {
  for (const cell of field) {
    const share = go(cell.x, cell.y);
    if (share > 0.01) cellAt(ctx, cell, cell.x + sway * Math.sin(t * 1.7 + cell.turn), cell.y + sway * Math.cos(t * 1.4 + cell.turn * 2), cell.r * (0.35 + 0.65 * bk(share, 1.4)), share * 3);
  }
}

/** Lays night over a golden picture. light 1 = nothing … 0 = night, on the way it turns amber and never grey. dark = the shade it is multiplied with */
export function nightfall(ctx, light, dark = '#1f225c') {
  if (light >= 1) return;
  const shades = [[0, dark], [0.22, '#54254c'], [0.5, '#bd7440'], [1, '#ffffff']]; // over plum and amber, never through grey
  const next = shades.findIndex(([at]) => at >= light && at > 0);
  const shade = mixHex(shades[next - 1][1], shades[next][1], lin(shades[next - 1][0], shades[next][0], light));
  ctx.save();
  ctx.globalCompositeOperation = 'multiply';
  ctx.fillStyle = shade;
  ctx.fillRect(-200, -200, W + 400, H + 400);
  ctx.globalCompositeOperation = 'lighter';
  ctx.fillStyle = `rgba(6,8,35,${1 - light})`;
  ctx.fillRect(-200, -200, W + 400, H + 400);
  ctx.restore();
}

// ── H.10, H.11, H.17: the round hall inside a cell ──
export const HALL = { x: 1000, y: 640, rx: 830, ry: 560 }; // its floor
/** The windows of its wall: [x, y, half width, half height, angle seen from the middle, brightness of their depth] */
export const pores = memo('hook pores', () => {
  const list = [];
  for (let tier = 0; tier < 4; tier++) {
    const [rx, ry, up] = [HALL.rx * (1.13 + tier * 0.2), HALL.ry * (1.13 + tier * 0.19), 34 + tier * 46];
    const count = 27 + tier * 3;
    const size = 50 + tier * 10;
    for (let i = 0; i < count; i++) {
      const a = ((i + (tier % 2) / 2) / count) * TAU + 0.05;
      const [x, y] = [Math.cos(a) * rx, Math.sin(a) * ry - up];
      if (Math.abs(x + HALL.x - 960) > 1100 || y + HALL.y < -130 || y + HALL.y > H + 130) continue;
      list.push([x + HALL.x, y + HALL.y, size * (0.62 + 0.38 * Math.abs(Math.sin(a))), size * 0.88, Math.atan2(y / ry, x / rx), clamp(1.1 - 0.22 * tier) * (y > 0 ? 0.55 : 1)]);
    }
  }
  return list;
});
/** The hall from above: a floor, around it the wall of the nucleus with rows of pores like deep windows. light 1 = golden … 0 = night, dark = the shade that lies over it then */
export function nucleusHall(ctx, light = 1, dark = '#1f225c') {
  ctx.drawImage(art('hook hall', W + 2 * EDGE, H + 2 * EDGE, (c) => {
    c.drawImage(plate(W + 2 * EDGE, H + 2 * EDGE, (px, py) => {
      const [x, y] = [px - EDGE - HALL.x, py - EDGE - HALL.y];
      const d = Math.hypot(x / HALL.rx, y / HALL.ry);
      if (d < 1) return 1.04 - 0.4 * d ** 2 - 0.34 * clamp((d - 0.86) / 0.14) ** 2;
      const near = clamp(0.5 + y / 900); // the wall on our side turns away from the light
      return 0.86 - 0.66 * (d - 1) - 0.36 * near;
    }, [[0, '#120f3a'], [0.18, '#2a1a4c'], [0.36, '#5c2c4a'], [0.54, '#a3532f'], [0.72, '#dc8f3a'], [0.88, '#f3bf62'], [1, '#fbdc92']], { grain: 0.36 }), 0, 0);
    c.translate(EDGE, EDGE);
    for (const [step, width] of [[1.24, 9], [1.44, 9], [1.63, 9]]) rim((q) => q.ellipse(HALL.x, HALL.y - 60 * step + 14, HALL.rx * step, HALL.ry * step, 0, 0, 7), '#5c2c4a', width, 0.5)(c); // courses of the wall
    const kerb = (q) => q.ellipse(HALL.x, HALL.y, HALL.rx, HALL.ry, 0, 0, 7);
    c.beginPath();
    kerb(c);
    c.strokeStyle = '#fbdc92';
    c.lineWidth = 7;
    c.stroke();
    rim(kerb, '#f3bf62', 14, 0.9, { fall: 1 })(c);
    for (const [x, y, w, h, turn, shine] of pores) {
      const [ox, oy] = [Math.cos(turn), Math.sin(turn)];
      const hole = (q) => q.ellipse(x, y, w, h, 0, 0, 7);
      body(c, hole, mixHex('#7a3a34', '#f0b55a', shine), fade(x + ox * w, y + oy * h, x - ox * w * 0.4, y - oy * h * 0.4, '#5c2c4a', 0.9), rim(hole, mixHex('#a3532f', P.g0, shine), 7, 0.9, { fall: 1 })); // the depth of the wall
      c.save();
      c.beginPath();
      hole(c);
      c.clip();
      body(c, (q) => q.ellipse(x + ox * w * 0.3, y + oy * h * 0.34, w * 0.92, h * 0.9, 0, 0, 7), '#0a1040', fade(x + ox * w, y + oy * h, x, y, '#1c2f86', 0.9));
      c.restore();
    }
  }), -EDGE, -EDGE, W + 2 * EDGE, H + 2 * EDGE);
  nightfall(ctx, light, dark);
}

// ── H.12 to H.14: the lab ──
const TALL_WALL = 2100;
/** The wall of the lab behind everything: shelves with glasses. light 0 = night … 1 = golden in the light of the great flame, down = px it has moved down as the picture looks up */
export function labWall(ctx, light = 0, down = 0) {
  ctx.drawImage(art('hook lab wall', W + 2 * EDGE, TALL_WALL, (c) => {
    c.drawImage(plate(W + 2 * EDGE, TALL_WALL, (x, y) => 0.98 - 0.42 * Math.hypot((x - 1240) / 1500, (y - 760) / 1100), [[0, '#6a2f45'], [0.3, '#a95a35'], [0.55, '#e39b43'], [0.8, '#f8cf7a'], [1, '#ffe9b4']], { grain: 0.34 }), 0, 0);
    const shelf = (y) => {
      form(c, (q) => q.rect(-10, y, W + 200, 20), '#8a4030', fade(1000, y - 2, 1000, y + 14, '#fbdc92', 0.9));
      form(c, (q) => q.rect(-10, y + 20, W + 200, 46), null, fade(1000, y + 18, 1000, y + 66, '#7a3436', 0.7));
    };
    const glass = (path, x0, x1, level, y1, colour) => {
      c.save();
      c.beginPath();
      path(c);
      c.clip();
      form(c, (q) => q.rect(x0 - 20, y1 - level, x1 - x0 + 40, level + 10), colour, fade(x1, 0, mix(x0, x1, 0.3), 0, '#6a2f45', 0.7));
      c.restore();
      body(c, path, null, fade(x0, 0, mix(x0, x1, 0.4), 0, '#fff3cf', 0.65), rim(path, '#fff3cf', 7, 0.75, { fall: 1.1 }), rim(path, '#8a4030', 5, 0.6, { fall: 1 }));
    };
    const flask = (x, y, h, colour = '#c9713a') => glass((q) => { q.moveTo(x - h * 0.1, y - h); q.lineTo(x - h * 0.1, y - h * 0.62); q.lineTo(x - h * 0.4, y - h * 0.08); q.quadraticCurveTo(x - h * 0.42, y, x - h * 0.32, y); q.lineTo(x + h * 0.32, y); q.quadraticCurveTo(x + h * 0.42, y, x + h * 0.4, y - h * 0.08); q.lineTo(x + h * 0.1, y - h * 0.62); q.lineTo(x + h * 0.1, y - h); q.closePath(); }, x - h * 0.4, x + h * 0.4, h * 0.34, y, colour);
    const bottle = (x, y, w, h, colour = '#a2503a') => glass((q) => { q.moveTo(x - w * 0.18, y - h); q.lineTo(x - w * 0.18, y - h * 0.8); q.quadraticCurveTo(x - w * 0.5, y - h * 0.74, x - w * 0.5, y - h * 0.6); q.lineTo(x - w * 0.5, y); q.lineTo(x + w * 0.5, y); q.lineTo(x + w * 0.5, y - h * 0.6); q.quadraticCurveTo(x + w * 0.5, y - h * 0.74, x + w * 0.18, y - h * 0.8); q.lineTo(x + w * 0.18, y - h); q.closePath(); }, x - w * 0.5, x + w * 0.5, h * 0.46, y, colour);
    const rack = (x, y, count) => {
      for (let i = 0; i < count; i++) glass((q) => q.roundRect(x + i * 46, y - 142, 28, 132, [4, 4, 14, 14]), x + i * 46, x + i * 46 + 28, 40 + 22 * ((i * 7) % 4), y - 10, ['#c9713a', '#a2503a', '#d98a3c'][i % 3]);
      form(c, (q) => { q.rect(x - 16, y - 88, count * 46 + 14, 13); q.rect(x - 16, y - 14, count * 46 + 14, 14); }, '#8a4030', fade(x, y - 90, x, y - 78, '#fbdc92', 0.7));
    };
    c.translate(0, TALL_WALL - 1500);
    for (const y of [700, 1070, 1440]) shelf(y);
    bottle(140, 700, 150, 250); rack(300, 700, 5); flask(690, 700, 250); bottle(910, 700, 110, 190, '#d98a3c'); bottle(1040, 700, 90, 150); flask(1830, 700, 230, '#a2503a'); bottle(2000, 700, 120, 210);
    flask(230, 1070, 260, '#d98a3c'); bottle(470, 1070, 140, 240); bottle(630, 1070, 100, 170, '#c9713a'); rack(790, 1070, 7); bottle(1700, 1070, 130, 220); rack(1840, 1070, 4);
  }), -EDGE, down - (TALL_WALL - H) + EDGE, W + 2 * EDGE, TALL_WALL);
  nightfall(ctx, light);
}
/** The table top, y = its far edge. light as for the wall */
export function labTable(ctx, y, light = 0) {
  const tall = H + 160 - y;
  if (tall <= 0) return;
  ctx.save();
  ctx.translate(0, y);
  ctx.beginPath();
  ctx.rect(-200, 0, W + 400, tall);
  ctx.clip();
  ctx.save();
  ctx.scale(1, Math.max(0.3, tall / 900));
  ctx.drawImage(memo('hook lab table', () => plate(W + 2 * EDGE, 900, (px, py) => 0.95 - (py / 900) * 0.75 - 0.25 * Math.abs(px - 1040) / 1100, [[0, '#0a0d33'], [0.3, '#141a55'], [0.6, '#263a92'], [0.85, '#4868cc'], [1, '#7e97ea']], { grain: 0.4 })), -EDGE, 0);
  ctx.restore();
  if (light > 0) {
    ctx.save();
    ctx.globalAlpha *= light;
    fade(960, 0, 960, tall * 1.1, '#e39b43', 0.95)(ctx);
    ctx.restore();
  }
  ctx.fillStyle = mixHex('#8fa8f0', '#ffe9b4', light);
  ctx.fillRect(-200, 0, W + 400, 5);
  ctx.restore();
}
/** The ring a dish stands on: a brass dial with thirteen marks, one for each day. (x, y) = its middle, w = its width, turn = marks it has been turned back (against the clock), each one that has passed the pointer in front glows */
export function dial(ctx, x, y, w, { tilt = 0.4, turn = 0, warm = 0 } = {}) {
  const r = w / 2;
  const ring = (share, up = 0) => (c) => c.ellipse(x, y - up, r * share, r * share * tilt, 0, 0, 7);
  form(ctx, (c) => c.ellipse(x, y + r * 0.07, r * 1.05, r * 1.05 * tilt, 0, 0, 7), 'rgba(4,7,28,.6)');
  body(ctx, ring(1, -r * 0.045), '#5d3a22', fade(x - r, 0, x + r * 0.2, 0, '#e0a04c', 0.7), fade(x + r, 0, x + r * 0.3, 0, '#2a1838', 0.9));
  body(ctx, ring(1), '#a8742f', fade(x - r, y - r * tilt, x + r * 0.2, y, P.g1, 0.85), fade(x + r, y + r * tilt, x, y, P.g5, 0.9), rim(ring(1), P.g0, r * 0.012, 0.9, { fall: 1 }));
  for (let day = 0; day < 13; day++) {
    const a = Math.PI / 2 + ((day + 1 - turn) / 13) * TAU;
    const on = clamp((turn - day - 0.75) * 4);
    const at = (share) => [x + Math.cos(a) * r * share, y + Math.sin(a) * r * share * tilt];
    const [p, q] = [at(0.8), at(0.95)];
    const wide = r * 0.03 * (0.75 + 0.25 * Math.sin(a));
    form(ctx, limb([p, q], [wide * 0.8, wide], 8), mixHex('#3a2030', P.g0, on));
    if (on > 0) halo(ctx, (p[0] + q[0]) / 2, (p[1] + q[1]) / 2, r * 0.13, P.g1, 0.8 * on, { flat: 0.7, grain: 0.35 });
  }
  body(ctx, ring(0.74), '#141a55', rim(ring(0.74), '#3a2030', r * 0.03, 0.9), fade(x, y - r * tilt, x, y + r * tilt * 0.4, '#2b4798', 0.5));
  if (warm > 0) halo(ctx, x, y, r * 0.9, '#d08a2c', 0.5 * warm, { flat: tilt, grain: 0.42 });
  const nose = y + r * tilt; // the pointer
  body(ctx, [[x, nose - r * 0.035, 1], [x + r * 0.05, nose + r * 0.085, 1], [x - r * 0.05, nose + r * 0.085, 1]].map(([px, py]) => [px, py]), P.g1, fade(x + r * 0.05, 0, x - r * 0.02, 0, P.g4, 0.9));
}
/** A glass pipette hanging straight down, (x, y) = its tip, h = px. fill 0..1 = how much is left in it, colour of its drops */
export function pipette(ctx, x, y, h, { fill = 1, squeeze = 0 } = {}) {
  scaled(ctx, x, y, h / 1000, (c) => {
    const tube = (q) => { q.moveTo(-5, 0); q.lineTo(-10, -110); q.quadraticCurveTo(-26, -190, -26, -250); q.lineTo(-26, -700); q.lineTo(26, -700); q.lineTo(26, -250); q.quadraticCurveTo(26, -190, 10, -110); q.lineTo(5, 0); q.closePath(); };
    c.save();
    c.beginPath();
    tube(c);
    c.clip();
    const top = -60 - 420 * fill;
    form(c, (q) => q.rect(-40, top, 80, 700), '#e2a045', fade(-30, 0, 20, 0, P.g0, 0.8));
    c.restore();
    body(c, tube, null, rim(tube, '#cfe3ff', 9, 0.8, { fall: 1 }), fade(-28, 0, -6, 0, '#ffffff', 0.7), fade(28, 0, 14, 0, '#7e97ea', 0.7));
    c.lineWidth = 4;
    c.strokeStyle = '#cfe3ff';
    c.beginPath();
    tube(c);
    c.stroke();
    const w = 44 - 13 * squeeze;
    const bulb = (q) => { q.moveTo(-32, -690); q.bezierCurveTo(-w - 22, -760, -w - 14, -960, -20, -1000); q.lineTo(20, -1000); q.bezierCurveTo(w + 14, -960, w + 22, -760, 32, -690); q.closePath(); };
    body(c, bulb, '#c97a3a', fade(-w - 14, 0, 0, 0, '#ffd99a', 0.8), fade(w + 14, 0, 4, 0, '#6b2d26', 0.9));
    form(c, (q) => q.roundRect(-38, -712, 76, 30, 10), '#8a4a26', fade(-38, 0, 0, 0, '#f0b45a', 0.8));
  });
}

// ── H.15, H.16: your fingertip, close as a landscape ──
const TIP = { left: -600, right: 600, top: -630, low: 800, half: 560, pitch: 42 }; // px around the middle of its whorl, the tip points up
const FORK = [236, 196]; // where its loops, arcs and cross lines meet, on both sides
const LOOPS = 262; // the loops end at this distance from the middle
/** Places where a ridge ends or forks */
const ENDS = [[-134, -370, 1], [45, -440, -1], [280, -213, 1], [356, -67, -1], [-336, -134, 1], [-235, 34, -1], [108, -134, 1], [-45, -220, -1], [-78, 134, 1], [100, 235, -1], [-370, 370, 1], [-190, 425, -1], [224, 470, 1], [392, 370, -1], [0, 336, 1], [67, 526, -1]];
const smoothMin = (a, b, k) => { const share = clamp(0.5 + (0.5 * (b - a)) / k); return mix(b, a, share) - k * share * (1 - share); };
/** Phase of the ridges at a place: one crest for every full turn */
const ridgePhase = (x, y) => {
  const wx = x + 11 * Math.sin(y / 132 + 0.6) + 7 * Math.sin(y / 59 + x / 235);
  const wy = y + 10 * Math.sin(x / 147 + 1.1) + 6 * Math.sin(x / 68 - y / 190);
  const loops = Math.hypot(wx * 1.08, Math.max(0, wy - 80, -wy));
  const aside = Math.abs(wx) - FORK[0];
  const lines = aside > 0 ? Math.abs(wy - FORK[1] - 0.42 * aside) * 0.92 : Math.hypot(aside, 0.92 * (wy - FORK[1]));
  return ENDS.reduce((sum, [ex, ey, turn]) => sum + turn * Math.atan2(y - ey, x - ex), (TAU * smoothMin(loops, LOOPS + lines, 100)) / TIP.pitch);
};
/** Half its width at height y */
const tipHalf = (y) => (y < -67 ? TIP.half * (1 - Math.min(1, (-67 - y) / TIP.half) ** 2.3) ** (1 / 2.3) : TIP.half + 16 * Math.sin(Math.PI * clamp((y + 67) / 540)) - 45 * s2(lin(370, 660, y)));
/** Its outline, 200 points clockwise from the middle of the tip */
export const tipOutline = memo('hook tip outline', () => {
  const right = Array.from({ length: 41 }, (_, i) => { const a = (i / 80) * Math.PI; return [TIP.half * Math.sin(a) ** (2 / 2.3), -67 - TIP.half * Math.cos(a) ** (2 / 2.3)]; });
  for (let y = -40; y <= TIP.low; y += 20) right.push([tipHalf(y), y]);
  return even([...right, ...right.slice(1).toReversed().map(([x, y]) => [-x, y])], 200, 0);
});
/** Slopes of the pad and of its ridges for every px, worked out once on a coarser net */
const tipField = () => memo('hook tip field', () => {
  const NET = 3;
  const [w, h] = [TIP.right - TIP.left, TIP.low - TIP.top];
  const [nw, nh] = [Math.ceil(w / NET) + 3, Math.ceil(h / NET) + 3];
  const [level, pad] = [new Float32Array(nw * nh), new Float32Array(nw * nh)];
  for (let j = 0, i = 0; j < nh; j++) for (let k = 0; k < nw; k++, i++) {
    const [x, y] = [TIP.left + (k - 1) * NET, TIP.top + (j - 1) * NET];
    const out = y < -67 ? (Math.abs(x / TIP.half) ** 2.3 + ((-67 - y) / TIP.half) ** 2.3) ** (1 / 2.3) : Math.abs(x) / tipHalf(y);
    pad[i] = out >= 1 ? 0 : 280 * (1 - out ** 2.6) ** 0.45;
    level[i] = out > 1.03 ? 0 : Math.cos(ridgePhase(x, y));
  }
  const field = { w, h, inside: new Uint8Array(w * h), top: new Float32Array(w * h), sx: new Float32Array(w * h), sy: new Float32Array(w * h), px: new Float32Array(w * h), py: new Float32Array(w * h) };
  for (let j = 0, i = 0; j < h; j++) {
    const half = tipHalf(TIP.top + j) + 1.5;
    const gy = j / NET + 1;
    const iy = gy | 0;
    const fy = gy - iy;
    for (let k = 0; k < w; k++, i++) {
      if (Math.abs(TIP.left + k) > half) continue;
      const gx = k / NET + 1;
      const ix = gx | 0;
      const fx = gx - ix;
      const n = iy * nw + ix;
      const slope = (net, step) => clamp((mix(net[n + step], net[n + step + 1], fx) + (mix(net[n + nw + step], net[n + nw + step + 1], fx) - mix(net[n + step], net[n + step + 1], fx)) * fy - (mix(net[n - step], net[n - step + 1], fx) + (mix(net[n + nw - step], net[n + nw - step + 1], fx) - mix(net[n - step], net[n - step + 1], fx)) * fy)) / (2 * NET), -5, 5);
      field.inside[i] = 1;
      field.top[i] = mix(mix(level[n], level[n + 1], fx), mix(level[n + nw], level[n + nw + 1], fx), fy);
      field.sx[i] = slope(level, 1) * 5.6;
      field.sy[i] = slope(level, nw) * 5.6;
      field.px[i] = slope(pad, 1);
      field.py[i] = slope(pad, nw);
    }
  }
  return field;
});
const TIP_NOISE = 512;
const tipNoise = memo('hook tip grain', () => {
  const raw = Float32Array.from({ length: TIP_NOISE ** 2 }, prng(77));
  const at = (x, y) => raw[(y % TIP_NOISE) * TIP_NOISE + (x % TIP_NOISE)];
  return raw.map((_, i) => { const [x, y] = [i % TIP_NOISE, Math.floor(i / TIP_NOISE)]; return clamp(((at(x, y) + at(x + 1, y) + at(x, y + 1) + at(x + 1, y + 1)) / 4 - 0.5) * 1.75 + 0.5) - 0.5; });
});
const SKIN_RAMP = [[0, '#241038'], [0.14, '#4a1d40'], [0.32, '#8f4334'], [0.52, '#d0804a'], [0.76, '#f3bd7c'], [1, '#fff0cf']];
const WAX_RAMP = [[0, '#3a2348'], [0.14, '#6d4a58'], [0.32, '#a98068'], [0.52, '#dcb67f'], [0.76, '#f3dba6'], [1, '#fff6dc']];
const rampOf = (wax) => memo(`hook tip ramp ${wax}`, () => Uint32Array.from({ length: 256 }, (_, i) => {
  const [a, b] = [SKIN_RAMP, WAX_RAMP].map((stops) => { const n = Math.max(1, stops.findIndex(([at]) => at >= i / 255)); return rgb(mixHex(stops[n - 1][1], stops[n][1], lin(stops[n - 1][0], stops[n][0], i / 255))); });
  const [red, green, blue] = a.map((value, k) => Math.round(mix(value, b[k], wax)));
  return (255 << 24) | (blue << 16) | (green << 8) | red;
}));
/**
 * Your fingertip at place = { x, y, size, rot }: (x, y) = the middle of its whorl, at size 1 it is 1120 px wide.
 * lamp = [x, y, z] in its own px, power = strength of the lamp, raised 0..1 = height of the ridges, wax 0..1 = how much it still has the colour of wax,
 * shade(c) paints what throws its shadow on it, in its own px and any colour
 */
export function fingertip(ctx, { x, y, size, rot }, lamp, { power = 1, raised = 1, wax = 0, shade = null } = {}) {
  const field = tipField();
  const { w, h, inside, top, sx, sy, px, py } = field;
  const [pic, pc] = memo('hook tip picture', () => canvas(w, h));
  const image = memo('hook tip pixels', () => pc.getImageData(0, 0, w, h));
  const out = memo('hook tip words', () => new Uint32Array(image.data.buffer));
  const ramp = rampOf(Math.round(wax * 12) / 12);
  const MASK = 4;
  const mw = Math.ceil(w / MASK);
  let mask = null;
  if (shade) {
    const [, mc] = memo('hook tip mask', () => canvas(mw, Math.ceil(h / MASK)));
    mc.setTransform(1, 0, 0, 1, 0, 0);
    mc.clearRect(0, 0, mw, h);
    mc.setTransform(1 / MASK, 0, 0, 1 / MASK, -TIP.left / MASK, -TIP.top / MASK);
    mc.fillStyle = '#000';
    shade(mc);
    mask = mc.getImageData(0, 0, mw, Math.ceil(h / MASK)).data;
  }
  const [lampX, lampY, lz] = [lamp[0] - TIP.left, lamp[1] - TIP.top, lamp[2]];
  for (let j = 0, i = 0; j < h; j++) {
    const ly = lampY - j;
    const row = (j & (TIP_NOISE - 1)) * TIP_NOISE;
    for (let k = 0; k < w; k++, i++) {
      if (!inside[i]) { out[i] = 0; continue; }
      const lx = lampX - k;
      const far2 = lx * lx + ly * ly + lz * lz;
      const nx = px[i] + raised * sx[i];
      const ny = py[i] + raised * sy[i];
      const facing = (lz - nx * lx - ny * ly) / Math.sqrt(far2 * (nx * nx + ny * ny + 1));
      const crest = 1 - raised * 0.24 * (1 - top[i]);
      const noise = tipNoise[row + (k & (TIP_NOISE - 1))];
      let light = facing > 0 ? (facing * power * crest) / (0.72 + far2 / 1.35e6) : 0;
      if (mask) { // the ridges lift the shadow a little, its edge breaks up into grain
        const across = Math.min(w - MASK - 1, Math.max(0, k + 5 * top[i] + 7 * noise)) / MASK;
        const down = Math.min(h - MASK - 1, Math.max(0, j + 3 * top[i] - 7 * noise)) / MASK;
        const [ix, iy] = [across | 0, down | 0];
        const n = (iy * mw + ix) * 4 + 3;
        light *= 1 - 0.0036 * mix(mix(mask[n], mask[n + 4], across - ix), mix(mask[n + mw * 4], mask[n + mw * 4 + 4], across - ix), down - iy);
      }
      let value = 0.05 + 0.04 * top[i] * raised + light;
      value = value > 0.62 ? 0.62 + (value - 0.62) * 0.62 : value;
      value += noise * 0.32 * (value < 0.4 ? value * 2.5 : 1);
      out[i] = ramp[value <= 0 ? 0 : value >= 1 ? 255 : (value * 255) | 0];
    }
  }
  pc.putImageData(image, 0, 0);
  scaled(ctx, x, y, size, (c) => {
    c.save();
    c.beginPath();
    trace(c, tipOutline);
    c.clip();
    c.drawImage(pic, TIP.left, TIP.top);
    if (power > 0.3) rim(tipOutline.slice(2, 100), '#4f6fd0', 22, 0.55 * raised, { open: true, fall: 1.2 })(c);
    c.restore();
  }, rot);
}
/** The crests of its ridges, from the tip downwards: every one as two halves that start in the middle and run to the left and to the right, 28 points each, and its height y in the middle */
export const tipCrests = () => memo('hook tip crests', () => {
  const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));
  const slope = (x, y) => [wrap(ridgePhase(x + 1, y) - ridgePhase(x - 1, y)) / 2, wrap(ridgePhase(x, y + 1) - ridgePhase(x, y - 1)) / 2];
  const list = [];
  for (let y = TIP.top + 20; y < TIP.low - 60; y++) {
    const [now, next] = [wrap(ridgePhase(0, y)), wrap(ridgePhase(0, y + 1))];
    if (now * next > 0 || Math.abs(now - next) > 2) continue;
    const halves = [-1, 1].map((side) => {
      let [px, py, dx, dy] = [0, y + 0.5, side, 0];
      const line = [[px, py]];
      for (let step = 0; step < 150; step++) {
        const [gx, gy] = slope(px, py);
        const steep = Math.hypot(gx, gy) || 1;
        const along = [-gy / steep, gx / steep];
        const turn = along[0] * dx + along[1] * dy < 0 ? -1 : 1;
        [dx, dy] = [along[0] * turn, along[1] * turn];
        if (dx * side < -0.05 && step > 2) break; // its widest place
        [px, py] = [px + 7 * dx, py + 7 * dy];
        const [hx, hy] = slope(px, py);
        const off = wrap(ridgePhase(px, py)) / Math.max(0.0025, hx * hx + hy * hy);
        [px, py] = [px - clamp(off * hx, -4, 4), py - clamp(off * hy, -4, 4)];
        if (Math.abs(px) > tipHalf(py) - 4) break;
        line.push([px, py]);
      }
      return line.length > 2 ? Array.from({ length: 28 }, (_, i) => { const at = (i / 27) * (line.length - 1); const n = Math.min(line.length - 2, Math.floor(at)); return [mix(line[n][0], line[n + 1][0], at - n), mix(line[n][1], line[n + 1][1], at - n)]; }) : null;
    });
    if (halves.every(Boolean)) list.push({ y, halves });
  }
  return list;
});
/** The pillar of the candle of the lab as an outline in the same px, for the way from wax to skin: 255 px half width, 1500 high, tapered by a quarter, its core at 0.366 of the size here */
export const pillarOutline = memo('hook pillar outline', () => {
  const wall = (side) => Array.from({ length: 13 }, (_, i) => { const v = 1 - i / 16; return [(side * 255 * (1 - 0.25 * v) * (1 + 0.03 * Math.sin(v * 9 + side))) / 0.366, (1270 - 1500 * v) / 0.366]; });
  return even([[0, -642], [430, -640], ...wall(1), ...wall(-1).toReversed(), [-430, -640]], 200, 0.3);
});
/** What your skin cells did not become. A nerve cell with its branches … */
const NERVE = (() => {
  const random = prng(29);
  const list = [];
  const grow = (x, y, a, long, thick, forks) => { // an arm that bends and splits in two
    const bend = (random() - 0.5) * 0.7;
    const line = [0, 0.35, 0.7, 1].map((v) => [x + Math.cos(a + bend * v) * long * v, y + Math.sin(a + bend * v) * long * v]);
    list.push({ points: line, thick: forks ? [thick, thick * 0.7, thick * 0.58, thick * 0.55] : [thick, thick * 0.8, thick * 0.55, thick * 0.2] });
    if (forks) for (const side of [-1, 1]) grow(...line[3], a + bend + side * (0.38 + 0.2 * random()), long * (0.62 + 0.2 * random()), thick * 0.55, forks - 1);
  };
  for (const [a, long] of [[0.95, 0.27], [1.75, 0.3], [2.45, 0.27], [3.15, 0.33], [3.85, 0.27], [4.5, 0.31], [5.3, 0.26]]) grow(Math.cos(a) * 0.05, Math.sin(a) * 0.05, a, long, 0.062, 2);
  list.push({ points: [[0, 0], [0.3, 0.03], [0.55, -0.05], [0.8, 0.02], [1.02, -0.03]], thick: [0.075, 0.034, 0.03, 0.028, 0.03] }); // the long fibre
  for (const a of [-0.75, -0.1, 0.6]) grow(1.0, -0.03, a, 0.17, 0.028, 1);
  return list;
})();
/** … at (x, y), size = px of its unit: about half its length */
export function nerveCell(ctx, x, y, size, rot = 0) {
  scaled(ctx, x, y, size, (c) => {
    for (const { points, thick } of NERVE) { c.beginPath(); blob(c, limb(points, thick, 30)); c.fill(); }
    c.beginPath();
    blob(c, circlePts(0, 0, 0.125, 18).map(([px, py], i) => [px * (i % 3 ? 0.95 : 1.16), py * (i % 3 ? 0.95 : 1.16)]));
    c.fill();
  }, rot);
}
/** … and a thigh bone. size = px of its unit: half its length */
export function bone(ctx, x, y, size, rot = 0) {
  scaled(ctx, x, y, size, (c) => {
    c.beginPath();
    blob(c, [[-0.93, -0.31], [-0.77, -0.2], [-0.66, -0.12], [-0.4, -0.085], [0, -0.07], [0.42, -0.085], [0.66, -0.13], [0.8, -0.225], [0.96, -0.215], [1.03, -0.1], [0.975, 0], [1.03, 0.1], [0.96, 0.215], [0.8, 0.225], [0.66, 0.13], [0.42, 0.085], [0, 0.085], [-0.4, 0.1], [-0.62, 0.17], [-0.74, 0.25], [-0.88, 0.22], [-0.9, 0.08], [-0.86, 0], [-0.95, -0.06], [-1.07, -0.13], [-1.07, -0.27]]);
    c.fill();
  }, rot);
}
/** The dark room around the fingertip, warm where the lamp is. (x, y) = its place on the page, light 0..1 */
export function lampRoom(ctx, x, y, light = 1) {
  ctx.drawImage(memo('hook lamp room', () => plate(W + 2 * EDGE, H + 2 * EDGE, (px, py) => 1 - py / 1300, [[0, '#070a22'], [0.5, '#0b1038'], [1, '#141b56']])), -EDGE, -EDGE);
  if (light <= 0.01) return;
  ctx.save();
  ctx.globalAlpha *= light;
  ctx.drawImage(memo('hook lamp glow', () => plate(1900, 1900, (px, py) => clamp(1 - Math.hypot(px - 950, py - 950) / 950) ** 1.3, [[0, '#7a3524', 0], [0.05, '#7a3524', 0], [0.3, '#b8642c', 0.75], [0.6, '#eba44c', 1], [1, '#ffe2a0', 1]], { grain: 0.5 })), x - 950, y - 950);
  ctx.restore();
}

// ── H.18: the bathroom from its door ──
export const ROOM = { corner: 470, eye: 560, floor: 850 }; // the edge between the left wall with the mirror and the back wall, height of the eye, foot of the back wall
const GLASS_AT = [236, 392]; // the mirror on the left wall, the only lamp
const PATCH_AT = [1310, 420, 560, 540]; // the oval of light it throws on the back wall
const nearer = (x) => 1 + Math.max(0, ((ROOM.corner - x) / 530) * 0.55); // the left wall comes towards us
const TILE = 94;
/** The joints of both walls and of the floor as lines on the page */
const joints = memo('hook corner joints', () => {
  const lines = [];
  const left = -EDGE;
  const foot = (x) => ROOM.eye + (ROOM.floor - ROOM.eye) * nearer(x);
  for (let v = 4; v > -8; v--) {
    const y = ROOM.floor + 0 * v - TILE * (4 - v);
    lines.push([[ROOM.corner, y], [W + EDGE, y]], [[ROOM.corner, y], [left, ROOM.eye + (y - ROOM.eye) * nearer(left)]]);
  }
  for (let x = ROOM.corner; x < W + EDGE; x += TILE) lines.push([[x, -EDGE], [x, ROOM.floor]]);
  for (let i = 0; i < 9; i++) { // equal steps on the wall come out wider the nearer they are
    const near = 1 / (1 - (i * TILE) / 1500);
    const x = ROOM.corner - ((near - 1) / 0.55) * 530;
    if (x > left - 60) lines.push([[x, ROOM.eye - 700 * near], [x, foot(x)]]);
  }
  for (let i = -8; i < 9; i++) lines.push([[960 + i * 170, ROOM.floor], [960 + i * 170 * 1.9, ROOM.eye + 290 * 1.9]]);
  for (let i = 1; i < 6; i++) { const y = ROOM.eye + 290 / (1 - (i * 170) / 1900); lines.push([[left, y], [W + EDGE, y]]); }
  return lines.map((line, i) => ({ line, floor: i >= lines.length - 22 }));
});
/** Runs draw(c) on the two walls or on the floor only */
function onPlane(c, floor, draw) {
  const foot = ROOM.eye + (ROOM.floor - ROOM.eye) * nearer(-EDGE);
  const edge = [[-EDGE, foot], [ROOM.corner, ROOM.floor], [W + EDGE, ROOM.floor]];
  c.save();
  c.beginPath();
  trace(c, floor ? [...edge, [W + EDGE, H + EDGE], [-EDGE, H + EDGE]] : [...edge, [W + EDGE, -EDGE], [-EDGE, -EDGE]]);
  c.clip();
  draw();
  c.restore();
}
const jointLines = (c, colour, width, dx = 0, dy = 0) => {
  c.strokeStyle = colour;
  c.lineWidth = width;
  for (const floor of [false, true]) onPlane(c, floor, () => {
    c.beginPath();
    for (const one of joints) if (one.floor === floor) { c.moveTo(one.line[0][0] + dx, one.line[0][1] + dy); c.lineTo(one.line[1][0] + dx, one.line[1][1] + dy); }
    c.stroke();
  });
};
/** The corner of the bathroom in the light of its mirror, light 0..1: on the back wall lies an oval of light. shadow(c) paints what stands in it, in black: there the walls and the floor stay dark. inside(c) paints light that only shows within this shadow */
export function cornerRoom(ctx, light = 1, shadow = null, inside = null) {
  const [wide, high] = [W + 2 * EDGE, H + 2 * EDGE];
  const planeOf = (x, y) => (y > ROOM.eye + (ROOM.floor - ROOM.eye) * nearer(x) ? 2 : x < ROOM.corner ? 1 : 0);
  const shadeOf = (x, y) => (planeOf(x, y) ? 0 : 2 * hash(Math.floor((y - ROOM.floor) / TILE), Math.floor((x - ROOM.corner) / TILE)) - 1);
  ctx.drawImage(art('hook corner dark', wide, high, (c) => {
    c.drawImage(plate(wide, high, (px, py) => {
      const [x, y] = [px - EDGE, py - EDGE];
      return clamp([0.42, 0.3, 0.34][planeOf(x, y)] + 0.1 * shadeOf(x, y) + 0.16 * clamp(1 - Math.abs(x - 760) / 700) - 0.14 * clamp((300 - y) / 400));
    }, [[0, '#050822'], [0.3, '#0a1036'], [0.7, '#141d56'], [1, '#22317c']], { grain: 0.2 }), 0, 0);
    c.translate(EDGE, EDGE);
    jointLines(c, '#2a3a86', 1.6, 2.4, 2.4);
    jointLines(c, '#050822', 3);
  }), -EDGE, -EDGE, wide, high);
  if (light <= 0.01) return;
  const lit = art('hook corner lit', wide, high, (c) => {
    c.drawImage(plate(wide, high, (px, py) => {
      const [x, y] = [px - EDGE, py - EDGE];
      const plane = planeOf(x, y);
      if (plane === 1) return 1.02 / (1 + (Math.max(0, Math.hypot((x - GLASS_AT[0]) / 146, (y - GLASS_AT[1]) / 308) - 1) * 2.1) ** 1.3);
      if (plane === 2) return clamp(0.98 - 0.9 * (Math.abs(y - 895 + (x - 640) * 0.03) / 130) ** 1.5 - 0.35 * clamp((x - 800) / 900) - clamp((560 - x) / 160));
      const d = Math.hypot((x - PATCH_AT[0]) / PATCH_AT[2], (y - PATCH_AT[1]) / PATCH_AT[3]);
      return clamp(d < 0.86 ? 1 - 0.2 * d ** 2 : 0.852 - (d - 0.86) * 2.1) + 0.07 * shadeOf(x, y) * clamp(1.3 - d);
    }, [[0, P.g5, 0], [0.12, P.g5, 0], [0.26, '#6a3b1c', 0.75], [0.48, '#b06a26', 1], [0.74, '#e0a540', 1], [1, '#fbdc86', 1]], { grain: 0.34, step: 4 }), 0, 0);
    c.translate(EDGE, EDGE);
    c.globalCompositeOperation = 'source-atop';
    c.globalAlpha = 0.5;
    jointLines(c, '#fff0bd', 2, 2.6, 2.6);
    c.globalAlpha = 1;
    c.globalCompositeOperation = 'destination-out';
    c.globalAlpha = 0.62;
    jointLines(c, '#000', 3);
  });
  let picture = lit;
  if (shadow || light < 1) {
    const [mask, m] = memo('hook corner shadow', () => canvas(wide, high));
    m.setTransform(1, 0, 0, 1, 0, 0);
    m.clearRect(0, 0, wide, high);
    m.translate(EDGE, EDGE);
    shadow?.(m);
    const [pic, c] = memo('hook corner light', () => canvas(wide, high));
    c.globalCompositeOperation = 'copy';
    c.drawImage(lit, 0, 0, wide, high);
    if (light < 1) { // comes up through a deep orange
      c.globalCompositeOperation = 'source-atop';
      c.fillStyle = rgba('#a8480f', 0.9 * (1 - light));
      c.fillRect(0, 0, wide, high);
    }
    c.globalCompositeOperation = 'destination-out';
    c.drawImage(mask, 0, 0);
    picture = pic;
  }
  ctx.save();
  ctx.globalAlpha *= clamp(light * 2.4);
  ctx.drawImage(picture, -EDGE, -EDGE, wide, high);
  if (inside) {
    const [glow, c] = memo('hook corner glow', () => canvas(wide, high));
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.clearRect(0, 0, wide, high);
    c.save();
    c.translate(EDGE, EDGE);
    inside(c);
    c.restore();
    c.globalCompositeOperation = 'destination-in';
    c.drawImage(memo('hook corner shadow', () => canvas(wide, high))[0], 0, 0);
    c.globalCompositeOperation = 'source-over';
    ctx.drawImage(glow, -EDGE, -EDGE);
  }
  ctx.restore();
}
/** The washstand along the left wall, light 0..1 of the mirror above it */
export function sideStand(ctx, light = 1) {
  const front = [[554, 697], [554, 872], [-70, 1096], [-70, 794]];
  const top = [[-70, 759], [404, 697], [554, 697], [-70, 794]];
  form(ctx, front, '#0b1140', fade(554, 760, 200, 860, '#1a2560', 0.8), fade(200, 720, 240, 900, '#26347c', 0.5 * light), fade(0, 1100, 60, 860, '#050822', 0.9));
  for (const x of [-10, 190, 372]) form(ctx, limb([[x, 794 - (x + 70) * 0.155 + 20], [x, 1090 - (x + 70) * 0.36]], [2.5, 2.5], 4), '#070b2c');
  form(ctx, top, '#1a2560');
  if (light > 0.01) {
    ctx.save();
    ctx.globalAlpha *= clamp(light * 2.4);
    form(ctx, top, mixHex('#a8480f', '#d59a38', light), fade(150, 0, 420, 0, mixHex('#a8480f', P.g1, light), 0.75), fade(560, 0, 380, 0, '#8a4f1e', 0.85));
    ctx.restore();
  }
  form(ctx, [[554, 695], [554, 709], [-70, 812], [-70, 792]], '#2a3a80', fade(60, 0, 640, 0, P.g1, 0.95 * light));
  form(ctx, (c) => c.ellipse(262, 735, 92, 12, -0.13, 0, 7), mixHex('#0b1240', '#5d3214', light), fade(262, 752, 262, 726, P.g2, 0.9 * light), fade(262, 720, 262, 740, '#24123a', 0.9));
}
