// The consulting room, cream above and petrol below. Seen from behind the head of the couch (row H.03) and from the couch itself (S.11 to S.15, 4.49, 4.55).
//   behindCouch(ctx, t, { on, crinkle, calm })         the room of H.03: huge in front the paper on the couch, at the back the light box. Camera: BEHIND, your seat: SEAT
//   fromCouch(ctx, t, { swing, on, dawn, calm })       the other way round: in front the paper under your hands, at the back desk, window and a screen on a long arm. Camera: FROM
//   couchPaper(ctx, S, { press, crinkle, calm })       only the paper, for any camera S made with stage(). calm 0..1 lays its wrinkles down one after the other
//   lightBox(ctx, x, y, w, { on })                     the lit panel with both scans, its middle at (x, y)
//   doctor(ctx, x, y, h, { t, sheet: {…} })            the doctor in her cream coat, feet at (x, y). With sheet she has a page where her face would be, sheet: null = a person like all others
//   clipboard                                          what she carries: doctor(…, { arms: 'carry', load: clipboard, loadW: 236 })
//   page(ctx, x, y, w, { t, settle, word })            that page alone: it hangs softly, grey lines twitch on it, and while settle runs from 0 to 1 they stand still and are the word
//   onPage(ctx, x, y, w, t, draw)                      draws on the hanging page yourself, 1000 units = its width, origin in its middle
//   room(key, S, { … })                                walls, floor and ceiling for any camera S, lit by lamps, as a cached picture
import {
  art, blob, canvas, clamp, form, H, halo, lin, memo, mix, mixHex, orb, osc, personF, personT, pixels, prng, rgb, rgba, s2, scaled, sh, stage, trace, type, W, widthOf,
} from '../../../../bausatz/index.mjs';
import { WHO } from './look.mjs';
import { sheet } from './scan.mjs';

// ── the room as a box of light: every pixel asks which wall it hits and how much light arrives there ──
const CREAM = ['#1b2430', '#4c4a50', '#a3977f', '#e7dabd', '#fff8e6'];
const PETROL = ['#06141b', '#0c2a33', '#155059', '#2f8486', '#a5d6cb'];
const FLOOR = ['#050d13', '#0f2229', '#24444a', '#5f8582', '#d5ded0'];
const CEILING = ['#141b26', '#2f3238', '#6f695e', '#b7ad97', '#efe6cf'];
const NORMAL = { back: [0, 0, -1], left: [1, 0, 0], right: [-1, 0, 0], ceiling: [0, -1, 0], floor: [0, 1, 0] };
const ramp = (colours) => {
  const table = colours.map(rgb);
  return (level) => {
    const position = clamp(level) * (table.length - 1);
    const i = Math.min(table.length - 2, Math.floor(position));
    return table[i].map((channel, k) => mix(channel, table[i + 1][k], position - i));
  };
};

/**
 * key     name of the picture in the cache
 * S       camera, stage() without rot
 * left, right, back, high   the walls in metres · panel = height of the petrol part
 * lamps   [{ at: [x, y, z], power, reach }] reach = metres at which half of it is left
 * dim     light that is there without any lamp
 */
export const room = (key, S, { left = -2.4, right = 3.9, back = 3.4, high = 2.7, panel = 1.16, lamps = [], dim = 0.12, grain = 0.2 } = {}) => {
  const [cream, petrol, floor, ceiling] = [CREAM, PETROL, FLOOR, CEILING].map(ramp);
  return pixels(`clinic ${key}`, W, H, (px, py, noise) => {
    const [dx, dy] = [(px - W / 2) / S.f, (S.yh - py) / S.f];
    // how far it is to each wall, in metres of depth
    const walls = [[back + S.d, 'back'], [((dx > 0 ? right : left) - S.x) / dx, dx > 0 ? 'right' : 'left'], [dy > 0 ? (high - S.h) / dy : -S.h / dy, dy > 0 ? 'ceiling' : 'floor']];
    const [far, wall] = walls.reduce((one, other) => (other[0] > 0 && other[0] < one[0] ? other : one));
    const [x, y, z] = [S.x + dx * far, S.h + dy * far, far - S.d];
    const normal = NORMAL[wall];
    let level = dim;
    for (const { at, power, reach } of lamps) {
      const way = [at[0] - x, at[1] - y, at[2] - z];
      const distance = Math.hypot(...way) + 0.001;
      const facing = Math.max(0.16, (way[0] * normal[0] + way[1] * normal[1] + way[2] * normal[2]) / distance);
      level += (power * (0.35 + 0.65 * facing)) / (1 + (distance / reach) ** 2);
    }
    const upright = wall !== 'floor' && wall !== 'ceiling';
    const corner = Math.min(wall === 'back' ? 9 : back - z, upright ? Math.min(y, high - y) : 9, wall === 'left' || wall === 'right' ? 9 : Math.min(x - left, right - x));
    level *= 0.7 + 0.3 * s2(corner / 0.5);
    const value = level + noise * grain * (0.35 + level);
    if (!upright) return [...(wall === 'floor' ? floor : ceiling)(value), 1];
    return [...(y > panel ? cream : petrol)(Math.abs(y - panel) < 0.018 ? value + 0.16 : value), 1];
  });
};

// ── the paper on the couch: a net of small facets, each a little tilted ──
const PAPER = { deep: '#8d86a4', shade: '#b8b0bb', base: '#ebe3d2', lit: '#fffbf2', cast: '#6f6a86' };
const TONES = Array.from({ length: 25 }, (_, i) => {
  const u = i / 24;
  return u < 0.25 ? mixHex(PAPER.deep, PAPER.shade, u / 0.25) : u < 0.6 ? mixHex(PAPER.shade, PAPER.base, (u - 0.25) / 0.35) : mixHex(PAPER.base, PAPER.lit, (u - 0.6) / 0.4);
});
const FLAT_TONE = 0.66;

/** Corners of the net { x, z, high (metres), late (when it lies down) } and its triangles, and the sharp folds that run out from the hands */
const crumple = (key, { x0, x1, z0, z1, press, cell, folds, reach }) => memo(`crumple ${key}`, () => {
  const random = prng(61);
  const [columns, rows] = [Math.ceil((x1 - x0) / cell), Math.ceil((z1 - z0) / cell)];
  const near = (x, z) => press.reduce((sum, [px, pz]) => sum + 1 / (1 + (Math.hypot(x - px, z - pz) / 0.2) ** 2), 0);
  const corners = [];
  for (let row = 0; row <= rows; row++) {
    for (let column = 0; column <= columns; column++) {
      const inside = row > 0 && row < rows && column > 0 && column < columns;
      const x = x0 + ((column + (inside ? 0.8 * (random() - 0.5) : 0)) / columns) * (x1 - x0);
      const z = z0 + ((row + (inside ? 0.8 * (random() - 0.5) : 0)) / rows) * (z1 - z0);
      corners.push({ x, z, high: (random() - 0.42) * cell * (0.2 + 0.62 * Math.min(1.3, near(x, z))) * (inside ? 1 : 0.4), late: random(), phase: random() * 6.28 });
    }
  }
  const triangles = [];
  for (let row = 0; row < rows; row++) {
    for (let column = 0; column < columns; column++) {
      const a = row * (columns + 1) + column;
      const [b, c, d] = [a + 1, a + columns + 1, a + columns + 2];
      triangles.push(...(random() < 0.5 ? [[a, b, c], [b, d, c]] : [[a, b, d], [a, d, c]]));
    }
  }
  const creases = [];
  const fold = (x, z, angle, long, high) => {
    const bend = (random() - 0.5) * (long > 0.5 ? 0.3 : 1.1);
    const points = [[x, z]];
    for (let i = 1; i < 9; i++) {
      const turn = angle + bend * (i / 8) + 0.34 * (random() - 0.5);
      points.push([points[i - 1][0] + (Math.cos(turn) * long) / 8, points[i - 1][1] + (Math.sin(turn) * long) / 8]);
    }
    creases.push({ points, high, late: random() });
  };
  for (const [x, z] of press) {
    for (let i = 0; i < folds; i++) {
      const angle = ((i + 0.7 * random()) / folds) * 2 * Math.PI;
      fold(x + Math.cos(angle) * 0.05, z + Math.sin(angle) * 0.05, angle, mix(0.12, reach, random() ** 1.3), mix(0.006, 0.013, random()));
    }
  }
  for (let i = 0; i < folds * 1.6; i++) fold(mix(x0, x1, 0.05 + 0.8 * random()), mix(z0, z1, random() ** 1.3), random() * 6.28, mix(0.07, 0.24, random()), mix(0.004, 0.009, random()));
  return { corners, triangles, creases };
});

/**
 * S       camera
 * x0 … z1, y   the lying surface in metres · key = name in the cache, a new one as soon as the measures or the hands are different
 * press   [[x, z], …] where hands press · folds = sharp folds per hand, reach = length of the longest in metres · cell = size of a facet in metres
 * crinkle 0..1.5 how high all of it stands · calm 0..1 facets and folds lie down one after the other, at 1 the paper is as smooth as snow
 * rustle  0..1 how much it moves right now, t = time. Without it the paper is a cached picture
 * lamp    [x, y, z] direction to the light · bright 0..1 how much of it
 * overhang metres it hangs over the edge
 */
export function couchPaper(ctx, S, { key = 'couch', x0 = -0.36, x1 = 0.56, z0 = 0.02, z1 = 1.95, y = 0.75, press = [[-0.16, 1.42]], folds = 15, reach = 0.42, cell = 0.05, crinkle = 1, calm = 0, rustle = 0, t = 0, lamp = [0.75, 0.42, 1], bright = 1, overhang = 0.045 } = {}) {
  const at = (x, z, up = 0) => S.pt(x, y + up, z);
  const [far, near] = [at((x0 + x1) / 2, z1), at((x0 + x1) / 2, z0)];
  const net = (c) => {
    const { corners, triangles, creases } = crumple(key, { x0, x1, z0, z1, press, cell, folds, reach });
    const stands = (late) => crinkle * (1 - s2(lin(late * 0.82, late * 0.82 + 0.18, calm)));
    const length = Math.hypot(...lamp);
    const [lx, ly, lz] = lamp.map((value) => value / length);
    const jump = Math.floor(t * 11);
    const now = corners.map(({ x, z, high, late, phase }) => ({ x, z, up: high * stands(late) * (1 + 0.8 * rustle * Math.sin(phase + jump * 2.4)) }));
    const seen = now.map(({ x, z, up }) => at(x, z, up));
    const facets = TONES.map(() => []);
    for (const triangle of triangles) {
      const [a, b, d] = triangle.map((i) => now[i]);
      const [ux, uy, uz] = [b.x - a.x, b.up - a.up, b.z - a.z];
      const [vx, vy, vz] = [d.x - a.x, d.up - a.up, d.z - a.z];
      let [nx, ny, nz] = [uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx];
      if (ny < 0) [nx, ny, nz] = [-nx, -ny, -nz];
      const facing = (nx * lx + ny * ly + nz * lz) / (Math.hypot(nx, ny, nz) || 1);
      facets[Math.round(24 * clamp(FLAT_TONE + (facing - ly) * 1.9))].push(triangle);
    }
    c.lineWidth = 0.8;
    facets.forEach((list, tone) => {
      if (!list.length) return;
      c.fillStyle = TONES[tone];
      c.strokeStyle = TONES[tone];
      c.beginPath();
      for (const triangle of list) trace(c, triangle.map((i) => seen[i]));
      c.fill();
      c.stroke();
    });
    for (const crease of creases) foldLine(c, at, crease, stands(crease.late), [lx, lz]);
  };
  for (const side of [x0, x1]) { // what hangs over the edges
    const edge = Array.from({ length: 21 }, (_, i) => mix(z0, z1, i / 20));
    form(ctx, [...edge.map((z) => at(side, z)), ...edge.toReversed().map((z) => at(side + 0.004 * Math.sin(z * 19), z, -overhang * (1 + 0.16 * Math.sin(z * 31))))], PAPER.shade, sh(0, near[1], 0, far[1], '#4a4964', 0.8));
  }
  const still = rustle === 0 && (calm === 0 || calm === 1);
  form(ctx, [at(x0, z0), at(x0, z1), at(x1, z1), at(x1, z0)], TONES[Math.round(24 * FLAT_TONE)],
    still ? (c) => c.drawImage(art(`paper ${key} ${crinkle} ${calm}`, W, H, net), 0, 0) : net,
    // the lamp shines from the far end: bright there, blue shadow towards us
    sh(0, near[1] + 20, 0, mix(near[1], far[1], 0.74), '#4d4a78', mix(0.88, 0.62, bright)),
    sh(far[0] + 90, far[1] - 30, mix(far[0], near[0], 0.5), mix(far[1], near[1], 0.42), PAPER.lit, 0.62 * bright));
}

/** A sharp fold: a lit side, a side in shade, and a small hard shadow on the paper */
function foldLine(ctx, at, { points, high }, amount, [lx, lz]) {
  if (amount < 0.04) return;
  const body = (k) => Math.sin((Math.PI * (k + 0.3)) / 8.6);
  const crest = points.map(([x, z], k) => at(x, z, high * amount * body(k)));
  const [first, last] = [points[0], points.at(-1)];
  const way = Math.hypot(last[0] - first[0], last[1] - first[1]) || 1;
  const [nx, nz] = [-(last[1] - first[1]) / way, (last[0] - first[0]) / way];
  const across = nx * lx + nz * lz;
  const away = across > 0 ? -1 : 1; // which side lies away from the lamp
  const beside = (reach) => points.map(([x, z], k) => at(x + nx * reach * high * body(k), z + nz * reach * high * body(k)));
  const strength = clamp(amount) * (0.3 + 0.7 * Math.abs(across));
  form(ctx, [...crest, ...beside(away * (1.4 + 1.5 * amount)).toReversed()], rgba(PAPER.cast, 0.5 * strength));
  form(ctx, [...crest, ...beside(away * 0.8).toReversed()], rgba(PAPER.shade, 0.9 * strength));
  form(ctx, [...crest, ...beside(-away * 0.8).toReversed()], rgba(PAPER.lit, 0.9 * strength));
}

/** The couch under the paper: petrol cover with a rounded edge, chrome legs */
function couchBody(ctx, S, { x0 = -0.4, x1 = 0.6, z0 = 0.02, z1 = 2, y = 0.74, thick = 0.13, glow = 1 } = {}) {
  const corner = (x, height, z) => S.pt(x, height, z);
  for (const [x, z] of [[x0 + 0.06, z1 - 0.1], [x1 - 0.06, z1 - 0.1], [x0 + 0.06, z1 - 1.3], [x1 - 0.06, z1 - 1.3]]) {
    const k = S.k(z);
    const [px, py] = corner(x, y - thick, z);
    form(ctx, [[px - 0.022 * k, py], [px + 0.022 * k, py], [px + 0.022 * k, S.Y(0, z)], [px - 0.022 * k, S.Y(0, z)]], '#10272f', sh(px + 0.024 * k, 0, px - 0.01 * k, 0, '#7fb0ab', 0.6 * glow));
  }
  for (const side of [x0, x1]) {
    const face = [corner(side, y, z0), corner(side, y, z1), corner(side, y - thick, z1), corner(side, y - thick, z0)];
    form(ctx, face, '#12464f', sh(...face[0], ...face[1], '#071d25', 0.9), sh(face[1][0], face[1][1] - 4, face[2][0] - 30, face[2][1] + 6, '#5fa9a3', 0.6 * glow));
  }
  form(ctx, [corner(x0, y, z0), corner(x0, y, z1), corner(x1, y, z1), corner(x1, y, z0)], '#155059');
}

// ── the light box with both scans ──
/** Height of the panel, where the two sheets hang in it, and how wide their ovals are, all in widths of the panel */
export const BOX = { ratio: 0.385, ovals: [-0.249, 0.249], oval: 0.385 };
/** x, y = middle · w = width of the panel · on 0..1 the lamp in it · spill 0..1 its light on the wall round it */
export function lightBox(ctx, x, y, w, { on = 1, spill = 1, yours = true } = {}) {
  const high = w * BOX.ratio;
  const edge = w * 0.022;
  const corners = (grow) => [[x - w / 2 - grow, y - high / 2 - grow], [x + w / 2 + grow, y - high / 2 - grow], [x + w / 2 + grow, y + high / 2 + grow], [x - w / 2 - grow, y + high / 2 + grow]];
  if (spill > 0) halo(ctx, x, y, w * 0.95, '#f3f0e2', 0.72 * on * spill, { flat: 0.72, grain: 0.12 });
  form(ctx, corners(edge), '#2a3a42', sh(x, y - high / 2 - edge, x, y + high / 2, '#8fa7a4', 0.5));
  form(ctx, corners(0), mixHex('#3a4a55', '#f6f5ea', Math.round(on * 16) / 16), orb(x, y, w * 0.6, '#ffffff', 0.7 * on));
  BOX.ovals.forEach((share, i) => sheet(ctx, x + share * w, y, w * BOX.oval, { yours: yours && i === 1, lit: 0.35 + 0.65 * on }));
}

// ── the page where her face would be ──
export const PAGE_RATIO = 1.26;
const sway = (t) => ({ lean: osc(t, 0.022, 3, 0.9), curl: 1 + osc(t, 0.35, 1, 1.2) });
/** Runs draw() on the hanging page: 1000 units = its width, origin in its middle */
export function onPage(ctx, x, y, w, t, draw) {
  scaled(ctx, x, y - (w * PAGE_RATIO) / 2, w / 1000, (c) => {
    c.transform(1, 0, Math.tan(sway(t).lean), 1, 0, 0);
    c.translate(0, 500 * PAGE_RATIO);
    draw(c);
  });
}
const pageOutline = (curl) => {
  const [wide, high] = [500, 500 * PAGE_RATIO];
  return [[-wide, -high, 1], [-wide * 0.4, -high - 8], [wide * 0.4, -high - 10], [wide, -high + 4, 1], [wide + 7, -high * 0.3], [wide - 4, high * 0.45], [wide - 16 - 20 * curl, high - 46 * curl, 1], [wide * 0.72, high - 12 * curl], [wide * 0.1, high + 6], [-wide * 0.6, high - 2], [-wide + 6, high - 12, 1], [-wide - 9, high * 0.3], [-wide + 5, -high * 0.4]];
};

/** The word cut into thin level strips [from x, to x, y] in units of the page. Before that, every strip is a piece of a line nobody can read. */
const strips = (word, size) => memo(`page ${word} ${size}`, () => {
  const ROWS = 26;
  const WIDE = 1000;
  const BASE = 240;
  const [picture, ctx] = canvas(WIDE, 300);
  type(ctx, word, (WIDE - widthOf(ctx, word, { size })) / 2, BASE, { size, color: '#ffffff' });
  const cap = size * 0.7;
  const bytes = ctx.getImageData(0, 0, picture.width, picture.height).data;
  const list = [];
  for (let row = 0; row < ROWS; row++) {
    const y = Math.round(BASE - cap + (cap * (row + 0.5)) / ROWS);
    let start = -1;
    for (let x = 0; x <= WIDE; x++) {
      const on = x < WIDE && bytes[(y * WIDE + x) * 4 + 3] > 120;
      if (on && start < 0) start = x;
      if (!on && start >= 0) {
        list.push({ from: start - WIDE / 2, to: x - WIDE / 2, y: y - BASE + cap / 2 });
        start = -1;
      }
    }
  }
  const random = prng(word.length * 131 + 7);
  const places = [];
  for (let line = 0; line < 9; line++) {
    for (let x = -390; x < (line === 8 ? 60 : 385);) {
      const long = mix(16, 74, random());
      places.push({ x, long: Math.min(long, 400 - x), row: -430 + line * 104 });
      x += long + mix(9, 26, random());
    }
  }
  return { high: cap / ROWS, list: list.map((strip, i) => ({ ...strip, share: i / list.length, place: places[Math.floor((i / list.length) * places.length)], phase: random() * 6.28, late: random() })) };
});

/**
 * x, y    middle of the page · w = its width, it is PAGE_RATIO as high
 * settle  0..1 the lines stop and become the word · word, size (units of the page), ink = colours before and after
 * twitch  0..1 how much the lines jump before that · lines 0..1 how much is written on it at all
 * light   [x, y] the side the light comes from
 */
export function page(ctx, x, y, w, { t = 0, settle = 0, word = 'NORMAL', size = 270, ink = ['#8f8c98', '#26253a'], twitch = 1, lines = 1, light = [1, -0.4] } = {}) {
  const { curl } = sway(t);
  const [lx, ly] = light;
  const low = 500 * PAGE_RATIO;
  onPage(ctx, x, y, w, t, (c) => {
    form(c, (q) => blob(q, pageOutline(curl), { k: 0.5 }), '#f1eada', sh(-lx * 760, -ly * 950, lx * 60, ly * 60, '#b3abb4', 0.85), sh(lx * 900, ly * 1000, lx * 230, ly * 180, '#ffffff', 0.8),
      (q) => { // soft waves run down the hanging paper
        for (const [px, wide] of [[-250, 150], [190, 120]]) form(q, [[px, -700], [px + wide, -700], [px + wide * 0.7, 700], [px - wide * 0.4, 700]], null, sh(px, 0, px + wide * 0.7, 0, '#c9c1c4', 0.4));
      });
    // the lower corner that has rolled up shows its back
    form(c, (q) => blob(q, [[352, low - 8, 1], [482 - 20 * curl, low - 48 * curl, 1], [440, low - 70 * curl], [388, low - 44 * curl]]), '#d9d0c6', sh(480, 560, 390, 620, '#8d8597', 0.7));
    if (lines <= 0) return;
    const { list, high } = strips(word, size);
    const jump = Math.floor(t * 9);
    const nervous = twitch * (1 - s2(settle * 1.6));
    for (const { from, to, y: row, share, place, phase, late } of list) {
      if (share > lines) break;
      const u = s2(lin(late * 0.38, 0.62 + late * 0.38, settle));
      const hop = Math.sin(phase + jump * 2.39 + place.row);
      const long = place.long * (1 + 0.42 * nervous * Math.sin(phase * 3 + jump * 1.7));
      const [ax, bx] = [mix(place.x + 7 * nervous * hop, from, u), mix(place.x + 7 * nervous * hop + long, to, u)];
      const cy = mix(place.row + 13 * nervous * Math.sin(phase + jump * 4.1) * (hop > 0.2 ? 1 : 0.2), row, u);
      const thick = mix(15, high * 1.18, u);
      c.fillStyle = mixHex(ink[0], ink[1], Math.round(12 * u) / 12);
      c.fillRect(ax, cy - thick / 2, bx - ax, thick);
    }
    if (settle >= 1) type(c, word, 0, size * 0.35, { size, align: 'center', color: ink[1] });
  });
}

/** A clipboard seen from behind, her other papers look out at its sides. For doctor(…, { arms: 'carry', load: clipboard, loadW: 236 }), so she has arms and hands */
export const clipboard = (ctx, x, y, w, h, { l = 0.2, r = 1, shade = 0.6 } = {}) => {
  const high = w * 0.8;
  const half = w / 2;
  form(ctx, [[x - half + 13, y - 9], [x + half - 9, y - 13], [x + half + 5, y + high - 22], [x - half + 20, y + high - 18]], '#e6decd', sh(x - half, y, x + half * 0.4, y, '#a79fae', 0.8));
  form(ctx, (c) => c.roundRect(x - half, y, w, high, 11), '#6d4a38',
    sh(x - half, y + high, x + half * 0.5, y, '#2b1c26', shade), sh(x + half + 8, y, x + half * 0.2, y + 30, '#c98e5f', 0.75 * r), sh(x - half - 4, y, x - half + 26, y, '#a98a78', 0.6 * l));
  form(ctx, (c) => c.roundRect(x - 40, y - 15, 80, 27, 8), '#8e979f', sh(x - 40, y + 12, x + 30, y - 12, '#454c58', 0.7), sh(x + 46, y, x + 14, y, '#f2f6fa', 0.8 * r));
};

/**
 * The doctor. x, y = her feet, h = height in px. Everything personF() or personT() knows can be passed on.
 * u       1 = from the front, less = turned to the right (personT)
 * sheet   options of page(), null = her own head · wide = width of the page in heights of her body. Her hair and her bun stay in sight above it
 */
export function doctor(ctx, x, y, h, { t = 0, u = 1, sheet: written = {}, wide = 0.215, l = 0.2, r = 1, ...more } = {}) {
  if (u >= 1) personF(ctx, x, y, h, { ...WHO.doctor, t, arms: 'pocket', l, r, shade: 0.6, ...more });
  else personT(ctx, x, y, h, { ...WHO.doctor, t, u, side: 1, l, r, ...more });
  if (!written) return;
  const w = h * wide;
  page(ctx, x + h * 0.004, y - h * 0.955 + (w * PAGE_RATIO) / 2, w, { t, light: [r - l, -0.4], ...written });
}

// ── the view of row H.03 ──
/** Camera behind the head of the couch */
export const BEHIND = stage({ x: -0.1, h: 1.2, d: 0.45, yh: 430, f: 700 });
/** Where you sit, right at the edge of the couch: [x, height of the seat, z] in metres */
export const SEAT = [-0.385, 0.75, 1.5];
/** The long edge you sit on, on screen: from its far to its near end */
export const COUCH_EDGE = [BEHIND.pt(-0.4, 0.74, 2), BEHIND.pt(-0.4, 0.74, 0.12)];
const BOX_AT = { x: 2.2, y: 1.74, z: 3.38, wide: 2.95 };
/** Where the light box is on screen: its middle and the width of the panel */
export const boxOnScreen = () => {
  const [x, y] = BEHIND.pt(BOX_AT.x, BOX_AT.y, BOX_AT.z);
  return { x, y, w: BOX_AT.wide * BEHIND.k(BOX_AT.z) };
};
/**
 * The room without people. Draw the doctor and yourself over it.
 * on      0..1 the light box · crinkle, calm, rustle as in couchPaper()
 */
export function behindCouch(ctx, t, { on = 1, crinkle = 1, calm = 0, rustle = 0 } = {}) {
  const walls = (c) => {
    c.drawImage(room('behind', BEHIND, { lamps: [{ at: [BOX_AT.x, BOX_AT.y, 2.9], power: 1.02, reach: 1.35 }], dim: 0.13 }), 0, 0);
    c.drawImage(doorAndChart(), 0, 0);
    if (on < 1) {
      c.fillStyle = rgba('#060d16', 0.7 * (1 - on));
      c.fillRect(0, 0, W, H);
    }
    const { x, y, w } = boxOnScreen();
    lightBox(c, x, y, w, { on });
    couchBody(c, BEHIND, { glow: on });
  };
  if (on === 1) ctx.drawImage(art('clinic behind', W, H, walls), 0, 0);
  else walls(ctx);
  couchPaper(ctx, BEHIND, { key: 'behind', press: [[-0.27, 1.42]], folds: 24, reach: 1.25, crinkle, calm, rustle, t, bright: on });
}

/** A door on the left wall and a chart on the back wall: enough to know where we are */
const doorAndChart = () => art('clinic things', W, H, (c) => {
  const onLeft = (z, y) => BEHIND.pt(-2.38, y, z);
  form(c, [onLeft(2.05, 0.02), onLeft(2.05, 2.1), onLeft(2.95, 2.1), onLeft(2.95, 0.02)], '#5b5a57', sh(...onLeft(2.95, 1.2), ...onLeft(2.05, 1.2), '#cfc3a8', 0.75));
  form(c, [onLeft(2.05, 0.02), onLeft(2.05, 2.1), onLeft(2, 2.16), onLeft(2, 0.02)], '#2b2f36');
  form(c, [onLeft(2.8, 1.02), onLeft(2.8, 1.07), onLeft(2.9, 1.07), onLeft(2.9, 1.02)], '#efe2c0');
  const back = (x, y) => BEHIND.pt(x, y, 3.38);
  form(c, [back(-1.5, 1.45), back(-1.04, 1.45), back(-1.04, 2.13), back(-1.5, 2.13)], '#efe5cd', sh(...back(-1.5, 1.8), ...back(-1.08, 1.8), '#8f8778', 0.7));
  for (let row = 0; row < 6; row++) {
    const wide = 0.05 + row * 0.028;
    form(c, [back(-1.27 - wide, 2.03 - row * 0.095), back(-1.27 + wide, 2.03 - row * 0.095), back(-1.27 + wide, 2 - row * 0.091), back(-1.27 - wide, 2 - row * 0.091)], '#4a4a55');
  }
});

// ── the view from the couch ──
/** Camera where you sit, looking at the desk */
export const FROM = stage({ x: 0, h: 1.32, d: 0.62, yh: 392, f: 800 });
const DESK = { x: 1.25, z: 2.45, wide: 1.9, high: 0.74 };
const ARM = [2.3, 1.62, 3.3];

/**
 * The room without people. Draw the doctor behind or beside the desk (z about 2.6), your hands and sleeves over the paper.
 * swing   0..1 the screen turns on its arm: 0 = to the doctor, we see its back … 1 = to us
 * on      0..1 the screen · picture = fn(ctx) draws on it, 1000 units wide, origin in its middle
 * dawn    0..1 morning in the window · crinkle, calm, rustle as in couchPaper(), press = where your hands lie
 */
export function fromCouch(ctx, t, { swing = 0, on = 1, picture = null, dawn = 0, crinkle = 1, calm = 0, rustle = 0, press = [[-0.42, 0.3], [0.42, 0.3]] } = {}) {
  const turned = s2(swing);
  ctx.drawImage(room('from', FROM, { left: -2.6, right: 2.7, lamps: [{ at: [0.6, 1.9, 2.2], power: 0.5, reach: 1.2 }], dim: 0.16 }), 0, 0);
  windowOn(ctx, FROM, { dawn });

  // desk, then the screen on its arm. Its light wanders over the wall while it turns
  const middle = [mix(1.5, 0.52, turned), mix(1.5, 1.52, turned), mix(2.5, 1.35, turned)];
  const [mx, my] = FROM.pt(...middle);
  halo(ctx, mix(1720, mx, turned), my, mix(520, 900, turned), '#d7ecff', 0.62 * on, { grain: 0 });
  const [deskLeft, deskRight] = [DESK.x - DESK.wide / 2, DESK.x + DESK.wide / 2];
  const at = (x, y, back = 0) => FROM.pt(x, y, DESK.z + back);
  form(ctx, [at(deskLeft + 0.05, 0.02), at(deskLeft + 0.05, DESK.high), at(deskRight, DESK.high), at(deskRight, 0.02)], '#17343b', sh(...at(deskLeft, 0.4), ...at(deskLeft + 0.6, 0.4), '#3f7472', 0.6));
  form(ctx, [at(deskLeft, DESK.high), at(deskLeft + 0.04, DESK.high, 0.6), at(deskRight, DESK.high, 0.6), at(deskRight, DESK.high)], '#b7a888', sh(...at(DESK.x - 0.5, DESK.high), ...at(DESK.x + 0.6, DESK.high), '#f3e6c6', 0.7 * on));
  form(ctx, [at(deskLeft, DESK.high), at(deskLeft, DESK.high - 0.05), at(deskRight, DESK.high - 0.05), at(deskRight, DESK.high)], '#6f6752');
  screenOnArm(ctx, FROM, { middle, yaw: mix(2.62, 0.05, turned), foot: ARM, on, picture });

  couchBody(ctx, FROM, { x0: -1.5, x1: 1.5, z0: -0.1, z1: 0.62, glow: 0.5 });
  couchPaper(ctx, FROM, { key: 'from', x0: -1.46, x1: 1.46, z0: -0.1, z1: 0.6, cell: 0.04, folds: 18, reach: 0.6, press, crinkle, calm, rustle, t, lamp: [0.3, 0.42, 1], bright: mix(0.45, 1, on * turned) });
}

/** A window on the back wall of camera S, x0 … y1 in metres. dawn 0..1: from the night to the first light, which then falls into the room */
export function windowOn(ctx, S, { x0 = -1.85, x1 = -0.35, y0 = 1.02, y1 = 2.24, z = 3.38, dawn = 0 } = {}) {
  const pane = (x, y) => S.pt(x, y, z);
  const u = Math.round(dawn * 20) / 20;
  const quad = (a, b, low, high) => [pane(a, low), pane(a, high), pane(b, high), pane(b, low)];
  const [mx, my] = pane((x0 + x1) / 2, (y0 + y1) / 2);
  const k = S.k(z);
  halo(ctx, mx, my, 2.6 * k, '#ffd9a0', 0.6 * dawn, { grain: 0 });
  form(ctx, quad(x0, x1, y0, y1), mixHex('#16246a', '#ffcf8f', u), sh(...pane(x0, y1 + 0.1), ...pane(x0, y0 + 0.3), mixHex('#070d30', '#7f9ad6', u), 0.95),
    (c) => { // roofs outside
      for (const [x, wide, high] of [[0, 0.3, 0.24], [0.22, 0.24, 0.38], [0.5, 0.36, 0.2], [0.82, 0.22, 0.44], [1.02, 0.34, 0.28], [1.3, 0.3, 0.18]]) {
        form(c, quad(x0 + x, x0 + x + wide, y0, y0 + high), mixHex('#050a26', '#5d4a7c', u), sh(...pane(x0 + x + wide, y0 + high), ...pane(x0 + x, y0 + high), '#ffd9a0', 0.55 * u));
      }
    });
  const bar = 0.035;
  for (const x of [x0, (x0 + x1) / 2, x1]) form(ctx, quad(x - bar, x + bar, y0 - bar, y1 + bar), '#b8ae97', sh(...pane(x - bar, 0), ...pane(x + bar, 0), '#fff1d0', 0.3 + 0.6 * u));
  form(ctx, quad(x0 - bar, x1 + bar, y1 - bar, y1 + bar), '#a89f8b');
  form(ctx, quad(x0 - 0.1, x1 + 0.1, y0 - 0.08, y0), '#d8cdb2');
}

/** A flat screen on a long arm. middle = [x, y, z] in metres · yaw 0 = it faces us, more than 1.6 = we see its back · foot = where the arm is fixed on the wall */
function screenOnArm(ctx, S, { middle: [x, y, z], yaw, foot, on, picture }) {
  const [wide, high] = [0.78, 0.5];
  const corner = (side, up, grow = 0) => S.pt(x + side * (wide / 2 + grow) * Math.cos(yaw), y + up * (high / 2 + grow), z + side * (wide / 2 + grow) * Math.sin(yaw));
  const quad = (grow) => [corner(-1, 1, grow), corner(1, 1, grow), corner(1, -1, grow), corner(-1, -1, grow)];
  const elbow = [mix(foot[0], x, 0.45), Math.max(foot[1], y) + 0.16, mix(foot[2], z, 0.3)];
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  for (const [size, tone] of [[0.05, '#1d2a31'], [0.018, '#8ba2a6']]) {
    ctx.lineWidth = size * S.k(mix(foot[2], z, 0.5));
    ctx.strokeStyle = tone;
    ctx.beginPath();
    trace(ctx, [S.pt(...foot), S.pt(...elbow), S.pt(x, y, z)], false);
    ctx.stroke();
  }
  ctx.restore();
  const [a, b, c, d] = quad(0);
  const shown = ((c[0] - a[0]) * (d[1] - b[1]) - (c[1] - a[1]) * (d[0] - b[0])) / (2 * wide * high * S.k(z) ** 2); // share of the glass we see, below 0 = we look at its back. The corners know it, yaw alone does not: S may stand beside the screen
  form(ctx, quad(0.022), '#1a252c', shown > 0 ? null : sh(...a, ...b, '#5d747a', 0.7));
  if (shown < 0.05) return;
  form(ctx, [a, b, c, d], mixHex('#1d2a38', '#eaf4ff', Math.round(on * 15) / 16), (q) => {
    if (!picture) return;
    q.transform((b[0] - a[0]) / 1000, (b[1] - a[1]) / 1000, 0, (d[1] - a[1] + c[1] - b[1]) / 2 / (1000 * (high / wide)), (a[0] + c[0]) / 2, (a[1] + c[1] + b[1] + d[1]) / 4);
    picture(q);
  });
}
