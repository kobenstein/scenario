// Place seven, rows 3.24 and 3.25: the morning after the rain. Kevin Buzzard checks it himself.
// The interview shrinks to one brick in a wall. He walks along the wall with a small hammer, we go round with him, and the wall turns out to be the back of an armchair as high as the room. Then he falls into it.
// World: px, origin on the floor under the middle of the chair, X to the right and Z towards us for somebody in front of it, Y up. No perspective: every flat side is one drawing, turned and squeezed.
import {
  art, blob, c3o, clamp, flatLook, form, H, halo, handShape, kf, lin, memo, mix, mixHex, orb, personF, personS, personT, prng, q4, ring, s2, scaled, sh, soft, STRIDE, type, W,
} from '../../../../bausatz/index.mjs';
import { GOLD, WHO } from './look.mjs';
import { evenly } from './s3_knot.mjs';
import * as my from './s3_parts.mjs';
import { brick, cup } from './s3_study.mjs';

const GROUND = 960;
const [UP, DOWN] = [Math.cos(0.085), Math.sin(0.085)]; // we look down a little
const ROOM = { half: 1120, tall: 880 };
const STONE = { w: 44, h: 24.75 };
const MAN = 400;

// ── the camera goes round ──
/** The point of the picture where a point of the world lies, seen from direction a: Math.PI = from behind the chair, 2 Math.PI = from the front */
export const seen = (a) => ([X, Y, Z]) => [W / 2 + X * Math.cos(a) - Z * Math.sin(a), GROUND - Y * UP + (X * Math.sin(a) + Z * Math.cos(a)) * DOWN];
/** Runs draw(ctx) on a flat side of the world. along and down = where its x and its y axis point */
function on(ctx, a, origin, along, down, draw) {
  const put = seen(a);
  const [[x0, y0], [x1, y1], [x2, y2]] = [origin, origin.map((v, i) => v + along[i]), origin.map((v, i) => v + down[i])].map(put);
  ctx.save();
  ctx.transform(x1 - x0, y1 - y0, x2 - x0, y2 - y0, x0, y0);
  draw(ctx);
  ctx.restore();
}
/** The three directions a flat side can face, and how its x axis runs so that nothing is mirrored */
const FACING = { back: [-1, 0, 0], side: [0, 0, 1], front: [1, 0, 0] };
const DOWNWARDS = [0, -1, 0];
const quad = (ctx, a, corners, colour, ...steps) => form(ctx, corners.map(seen(a)), colour, ...steps);

/** Moments. The taps come in the beat of a hammer that knows what it does */
const when = (s) => memo('moments of the throne', () => {
  const check = s.w('check himself');
  return {
    start: s.r('3.24'), taps: Array.from({ length: 7 }, (_, i) => check + 0.5 * i), round: [s.r('3.24') + 0.86, s.w('machine hands') + 0.5], turn: s.w('hands you') - 0.02, grab: s.w('hands you') + 0.62, land: s.w('holds') + 0.02,
  };
});

// ── the chair ──
/** Its blocks: from, to on every axis. Everything fits the bricks: 15 wide, 34 rows high */
const BLOCKS = {
  low: { x: [-330, 330], y: [0, 594], z: [-242, -110] },
  middle: { x: [-242, 242], y: [594, 742.5], z: [-242, -110] },
  top: { x: [-154, 154], y: [742.5, 841.5], z: [-242, -110] },
  seat: { x: [-198, 198], y: [0, 99], z: [-110, 198] },
  left: { x: [-330, -198], y: [0, 198], z: [-110, 242] },
  right: { x: [198, 330], y: [0, 198], z: [-110, 242] },
};
/** The brick that was the interview: two wide, two high, on the back. X runs to the left there */
const WINDOW_STONE = { x: 484, row: 15 };
const spread = ([from, to]) => to - from;
const sizeOf = (block, facing) => [facing === 'side' ? spread(block.z) : spread(block.x), spread(block.y)];
/** Upper left corner of a side */
const cornerOf = ({ x, y, z }, facing) => ({ back: [x[1], y[1], z[0]], side: [x[0], y[1], z[0]], front: [x[0], y[1], z[1]] })[facing];

function masonry(c, w, h, seed) {
  c.fillStyle = '#3a2748';
  c.fillRect(0, 0, w, h);
  const random = prng(seed);
  for (let row = 0; row * STONE.h < h - 1; row++) {
    for (let x = row % 2 ? 0 : STONE.w / 2; x <= w; x += STONE.w) brick(c, x, h - (row + 0.5) * STONE.h, { i: Math.floor(random() * 8), tone: random() < 0.86 ? 'new' : 'his', size: STONE.w / 57 });
  }
}
/** Low sun through a tall window, as it falls on a wall: four panes, leaning. In X and Y of the wall */
const PANES = [[0, 0], [1, 0], [0, 1], [1, 1]].map(([col, row]) => {
  const at = (u, v) => [-70 + 400 * u, 130 + 620 * v - 90 * u];
  const [u0, u1, v0, v1] = [col * 0.52, col * 0.52 + 0.48, row * 0.515, row * 0.515 + 0.485];
  return [at(u0, v0), at(u1, v0), at(u1, v1), at(u0, v1)];
});
/** One side of a block with its own light: the back lies in the shade, the side is grazed, on the front stands the sun */
const sideOf = (name, facing) => {
  const block = BLOCKS[name];
  const [w, h] = sizeOf(block, facing);
  const seed = 7 + 10 * Object.keys(BLOCKS).indexOf(name) + Object.keys(FACING).indexOf(facing);
  return art(`throne ${name} ${facing}`, w, h, (c) => {
    const rect = [[0, 0], [w, 0], [w, h], [0, h]];
    const below = block.y[0];
    masonry(c, w, h, seed);
    if (facing === 'back' && name === 'low') {
      const [x, y] = [WINDOW_STONE.x, h - (WINDOW_STONE.row + 2) * STONE.h];
      form(c, (q) => q.roundRect(x - 1, y - 1, 90, 51.5, 4), '#3a2748');
      form(c, (q) => q.roundRect(x + 1, y + 1, 86, 47.5, 4), '#fff0d2', sh(x + 100, y + 60, x + 30, y + 16, '#d9a878', 0.8));
    }
    c.globalCompositeOperation = 'multiply';
    c.fillStyle = { back: '#74649f', side: '#8c79ab', front: '#8873a4' }[facing];
    c.fillRect(0, 0, w, h);
    c.globalCompositeOperation = 'source-over';
    if (facing === 'back') form(c, rect, null, sh(-14, 0, 40, 0, '#ffd8a0', 0.8), sh(w + 14, 0, w - 40, 0, '#ffd8a0', 0.8), sh(0, -16, 0, 40, '#ffe2b0', name === 'low' ? 0.2 : 0.9), sh(0, h + below + 90, 0, h + below - 520, '#1f1747', 0.85));
    if (facing === 'side') form(c, rect, null, sh(w + 20, 0, w * (name === 'left' ? 0.35 : 0.1), 0, '#ffd8a0', 0.95), sh(0, h + below + 60, 0, h + below - 260, '#33245c', 0.8));
    if (facing === 'front') {
      form(c, rect, null, sh(0, h + below + 50, 0, h + below - 300, '#3a2a66', 0.7));
      c.save();
      c.beginPath();
      for (const pane of PANES) {
        pane.forEach(([x, y], i) => (i ? c.lineTo(x - block.x[0], block.y[1] - y) : c.moveTo(x - block.x[0], block.y[1] - y)));
        c.closePath();
      }
      c.clip();
      masonry(c, w, h, seed);
      c.fillStyle = 'rgba(255,238,196,.3)';
      c.fillRect(0, 0, w, h);
      c.restore();
    }
  }, 2.2);
};

/** When each brick has been checked. Every tap runs through the masonry like a ripple, and every ripple goes further than the one before */
const checked = (m) => memo('when the bricks ring', () => {
  const taps = m.taps.map((time, i) => ({ time, far: [230, 270, 310, 420, 640, 950, 1700][i], point: tapAt(i, m) }));
  return Object.fromEntries(Object.entries(BLOCKS).flatMap(([name, block]) => Object.keys(FACING).map((facing) => {
    const [w, h] = sizeOf(block, facing);
    const [corner, along] = [cornerOf(block, facing), FACING[facing]];
    const stones = [];
    for (let row = 0; row * STONE.h < h - 1; row++) {
      for (let x = row % 2 ? 0 : STONE.w / 2; x <= w; x += STONE.w) {
        const [from, to] = [Math.max(0, x - STONE.w / 2), Math.min(w, x + STONE.w / 2)];
        const y = h - (row + 1) * STONE.h;
        const place = [corner[0] + along[0] * x, corner[1] - y - STONE.h / 2, corner[2] + along[2] * x];
        const rings = taps.map(({ time, far, point }) => {
          const share = Math.hypot(...place.map((v, i) => v - point[i])) / far;
          return share < 0.98 ? time - Math.log(1 - share) / 2.6 : Infinity;
        });
        const lands = m.land + Math.hypot(place[0], place[1] - 110, place[2]) / 1900;
        stones.push({ x: from, y, w: to - from, rings: Math.min(...rings), lands });
      }
    }
    return [`${name} ${facing}`, stones];
  })));
});
/** The joints of a side: golden where a tap has gone through, brighter while it does */
function joints(c, stones, t) {
  const fresh = (since, long) => (since > 0 && since < long ? 1 - since / long : 0);
  c.lineWidth = 2;
  c.strokeStyle = GOLD.base;
  c.beginPath();
  for (const { x, y, w, rings } of stones) if (t > rings) c.rect(x + 1, y + 1, w - 2, STONE.h - 2);
  c.stroke();
  for (let step = 1; step <= 4; step++) {
    const cells = (age) => {
      c.beginPath();
      for (const stone of stones) if (Math.ceil(4 * age(stone)) === step) c.rect(stone.x + 1, stone.y + 1, stone.w - 2, STONE.h - 2);
    };
    c.fillStyle = `rgba(255,246,206,${0.17 * step})`;
    cells(({ rings }) => fresh(t - rings, 0.36));
    c.fill();
    c.strokeStyle = `rgba(255,252,232,${0.24 * step})`; // when he lands, only the joints light up
    cells(({ lands }) => fresh(t - lands, 0.45));
    c.stroke();
  }
}
function block(ctx, a, t, m, name) {
  const shape = BLOCKS[name];
  const { x, y, z } = shape;
  const facings = [Math.cos(a) < -1e-3 && 'back', Math.sin(a) < -1e-3 && 'side', Math.cos(a) > 1e-3 && 'front'].filter(Boolean);
  for (const facing of facings) {
    const [w, h] = sizeOf(shape, facing);
    on(ctx, a, cornerOf(shape, facing), FACING[facing], DOWNWARDS, (c) => {
      c.drawImage(sideOf(name, facing), 0, 0, w, h);
      joints(c, checked(m)[`${name} ${facing}`], t);
    });
  }
  if (['low', 'middle', 'top'].includes(name)) quad(ctx, a, [[x[0], y[1], z[0]], [x[1], y[1], z[0]], [x[1], y[1], z[1]], [x[0], y[1], z[1]]], '#ffe6b8');
}
/** The broad rest for an arm: a smooth pale slab with round ends. side −1 | 1. Its front end becomes the address bar of 3.26 */
export const SLAB = { x: [183, 345], y: [198, 228], z: [-104, 264] };
function slab(ctx, a, side) {
  const { x, y, z } = SLAB;
  const [x0, x1] = side > 0 ? x : [-x[1], -x[0]];
  const [w, h, deep] = [x1 - x0, spread(y), spread(z)];
  const level = Math.cos(a) > 0.96 ? mixHex('#fff6e2', '#d9c6d2', Math.round(8 * lin(0.96, 1, Math.cos(a))) / 8) : '#fff6e2'; // from the front its top lies in the shade of its round end
  quad(ctx, a, [[x0 + 5, y[1], z[0]], [x1 - 5, y[1], z[0]], [x1 - 5, y[1] - 6, z[1] - 4], [x0 + 5, y[1] - 6, z[1] - 4]], level);
  if (Math.sin(a) < 0) on(ctx, a, [x0, y[1], z[0]], FACING.side, DOWNWARDS, (c) => form(c, (q) => q.roundRect(0, 0, deep, h, 10), '#d9c9d6', sh(deep + 20, 0, deep * 0.2, 0, '#fff3d8', 1), sh(0, h + 6, 0, 4, '#8f7fae', 0.7)));
  if (Math.cos(a) > 0) on(ctx, a, [x0, y[1], z[1]], FACING.front, DOWNWARDS, (c) => form(c, (q) => q.roundRect(0, 0, w, h, 12), '#efe6d8', sh(0, -6, 0, h * 0.9, '#fffaf0', 1)));
}
function cushion(ctx, a) {
  const [x, y, z] = [190, [97, 116], [-104, 206]];
  quad(ctx, a, [[-x, y[1], z[0]], [x, y[1], z[0]], [x, y[1], z[1]], [-x, y[1], z[1]]], '#c98aa6');
  if (Math.sin(a) < 0) on(ctx, a, [-x, y[1], z[0]], FACING.side, DOWNWARDS, (c) => form(c, (q) => q.roundRect(0, 0, spread(z), 19, 8), '#6f3f6c'));
  if (Math.cos(a) > 0) on(ctx, a, [-x, y[1], z[1]], FACING.front, DOWNWARDS, (c) => form(c, (q) => q.roundRect(0, 0, 2 * x, 19, 8), '#8a4a78', sh(2 * x + 40, 0, 120, 0, '#e8a8b8', 0.9), sh(0, 24, 0, 6, '#4a2752', 0.8)));
}
/** The whole chair, sorted from the back to the front. sunk 0..1 = the cushion gives way under him */
function chair(ctx, a, t, m) {
  const back = () => ['top', 'middle', 'low'].forEach((name) => block(ctx, a, t, m, name));
  if (Math.cos(a) > 0) back();
  block(ctx, a, t, m, 'right');
  slab(ctx, a, 1);
  block(ctx, a, t, m, 'seat');
  cushion(ctx, a);
  block(ctx, a, t, m, 'left');
  slab(ctx, a, -1);
  if (Math.cos(a) <= 0) back();
}

// ── the room around it ──
function plain(c, base, stripe) {
  form(c, [[0, 0], [2240, 0], [2240, ROOM.tall], [0, ROOM.tall]], base);
  c.fillStyle = stripe;
  for (let x = 10; x < 2240; x += 56) c.fillRect(x, 0, 18, 760);
  form(c, [[0, 0], [2240, 0], [2240, 34], [0, 34]], '#e4e9fb', sh(0, 40, 0, 8, '#8f9fd8', 0.8));
  form(c, [[0, 34], [2240, 34], [2240, 44], [0, 44]], '#7384c6');
  form(c, [[0, 760], [2240, 760], [2240, ROOM.tall], [0, ROOM.tall]], '#5566b0', sh(0, 900, 0, 770, '#38478f', 0.8));
  form(c, [[0, 752], [2240, 752], [2240, 764], [0, 764]], '#a9b8ea');
}
/** The wall with the windows: the rain is over, the sun is low above the wet roofs */
const windowWall = () => art('throne room, window wall', 2240, ROOM.tall, (c) => {
  plain(c, '#434f94', 'rgba(190,206,255,.08)');
  form(c, [[0, 44], [2240, 44], [2240, 752], [0, 752]], null, orb(480, 420, 520, '#f3bf95', 0.75), orb(1760, 420, 520, '#f3bf95', 0.75));
  [480, 1760].forEach((x, i) => {
    const [left, top, w, h] = [x - 200, 104, 400, 640];
    form(c, [[left - 26, top - 26], [left + w + 26, top - 26], [left + w + 26, top + h + 26], [left - 26, top + h + 26]], '#41508f', sh(left - 30, 0, left + 30, 0, '#ffe2b6', 0.7), sh(left + w + 30, 0, left + w - 30, 0, '#ffe2b6', 0.7));
    c.save();
    c.beginPath();
    c.rect(left, top, w, h);
    c.clip();
    form(c, [[left, top], [left + w, top], [left + w, top + h], [left, top + h]], '#ffe3b2', sh(0, top - 60, 0, top + 420, '#a9ccff', 0.95), orb(x + 60, top + 330, 300, '#fffbe6', 1));
    const random = prng(40 + i);
    for (const [base, colour, light] of [[430, '#b3a4d6', '#ffe0b4'], [500, '#7f78bd', '#ffd2a0'], [570, '#56539c', '#f3b98e']]) {
      for (let px = left - 40; px < left + w + 40; px += 96) {
        const peak = top + base + 30 * random();
        form(c, [[px, top + h], [px, peak + 50], [px + 48, peak], [px + 96, peak + 50], [px + 96, top + h]], colour, sh(px + 40, peak - 20, px + 60, peak + 40, light, 0.9));
        const pot = px + 16 + 40 * random();
        form(c, [[pot, peak + 50], [pot, peak - 24], [pot + 24, peak - 24], [pot + 24, peak + 50]], colour, sh(pot - 4, 0, pot + 12, 0, light, 0.8));
      }
    }
    c.restore();
    form(c, [[left, top + h / 2 - 11], [left + w, top + h / 2 - 11], [left + w, top + h / 2 + 11], [left, top + h / 2 + 11]], '#4a589c', sh(0, top + h / 2 - 16, 0, top + h / 2 + 4, '#ffe9c8', 0.9));
    form(c, [[x - 7, top], [x + 7, top], [x + 7, top + h], [x - 7, top + h]], '#4a589c');
    for (const side of [-1, 1]) {
      const edge = x + side * 226;
      form(c, (q) => blob(q, [[edge - side * 34, 60, 1], [edge + side * 104, 60, 1], [edge + side * 98, 420], [edge + side * 112, 800, 1], [edge - side * 10, 800, 1], [edge + side * 6, 520], [edge - side * 24, 300]]), '#7263b8', sh(edge - side * 50, 0, edge + side * 50, 0, '#ffd9b8', 0.95), sh(edge + side * 124, 0, edge + side * 60, 0, '#3b3480', 0.7));
    }
  });
}, 1);
/** The wall at the side: the five boards are empty now, everything went into the chair */
const shelfWall = () => art('throne room, shelf wall', 2240, ROOM.tall, (c) => {
  plain(c, '#5160a6', 'rgba(210,222,255,.1)');
  form(c, [[0, 44], [2240, 44], [2240, 752], [0, 752]], null, sh(2300, 0, 1200, 0, '#f6bd8c', 0.75), sh(-60, 0, 900, 0, '#323e84', 0.85));
  [190, 300, 410, 520, 630].forEach((y, i) => {
    form(c, [[1250, y + 26], [1960, y + 26], [1920, y + 62], [1210, y + 62]], null, sh(0, y + 22, 0, y + 64, '#3d4a94', 0.7));
    form(c, [[1240, y], [1960, y], [1960, y + 28], [1240, y + 28]], '#8d5f66', sh(1990, 0, 1300, 0, '#e9ab86', 0.9));
    form(c, [[1240, y - 6], [1960, y - 6], [1960, y], [1240, y]], '#ffe0b6');
    type(c, `YEAR ${i + 1}`, 1262, y + 23, { font: 'sans', size: 24, weight: 600, sp: 3, color: '#fff3dc' });
  });
  form(c, [[260, 180], [620, 180], [620, ROOM.tall], [260, ROOM.tall]], '#8c9bd6', sh(640, 0, 400, 0, '#e8d6d8', 0.6));
  form(c, [[290, 210], [590, 210], [590, ROOM.tall], [290, ROOM.tall]], '#4a5aa8', sh(620, 0, 330, 0, '#8494d6', 0.8));
}, 1);
/** The last wall: the sun reaches it, and the chair throws its shadow on it */
const sunnyWall = () => art('throne room, sunny wall', 2240, ROOM.tall, (c) => {
  plain(c, '#5a67ac', 'rgba(228,234,255,.11)');
  form(c, [[0, 44], [2240, 44], [2240, 752], [0, 752]], null, sh(-80, 0, 1000, 0, '#38458c', 0.85), orb(1560, 420, 700, '#f0b893', 0.5));
  const light = (dx, k) => {
    for (const pane of PANES) form(c, pane.map(([x, y]) => [1120 + dx + k * x, ROOM.tall - 40 - 0.98 * y]), '#ffe2ac', sh(1120 + dx + 480 * k, 0, 1120 + dx - 120 * k, 0, '#fff6dc', 0.9));
  };
  light(-790, 1.1);
  light(520, 1.15);
  const chairShade = [[-330, 0], [-330, 594], [-242, 594], [-242, 742], [-154, 742], [-154, 841], [154, 841], [154, 742], [242, 742], [242, 594], [330, 594], [330, 0]].map(([x, y]) => [1120 + x - 260 - 0.12 * y, ROOM.tall - 0.9 * y]);
  form(c, chairShade, '#38427f', sh(420, 0, 900, 0, '#2a3370', 0.7));
}, 1.4);
/** The floor from above: a round rug, the light from the windows, the shadow of the chair. 3000 × 3000, the chair in the middle */
const floorPlan = () => art('throne room, floor', 3000, 3000, (c) => {
  const disc = (r, colour, ...steps) => form(c, (q) => q.arc(1500, 1500, r, 0, 7), colour, ...steps);
  for (const x of [-640, 640]) form(c, [[1500 + x - 190, 2620], [1500 + x + 190, 2620], [1500 + x - 260, 900], [1500 + x - 640, 900]], '#ffdcae', sh(0, 800, 0, 1900, '#6a5a9c', 0.95));
  disc(660, '#5b3565');
  disc(636, '#e9c6b4');
  disc(610, '#6d3f73');
  disc(520, '#8d5a86');
  disc(505, '#5b3565');
  form(c, [[1170, 1742], [1830, 1742], [1560, 700], [900, 700]], 'rgba(26,18,62,.62)');
}, 0.4);
function room(ctx, a) {
  const { half, tall } = ROOM;
  const wall = (picture, corner, facing) => on(ctx, a, corner, FACING[facing], DOWNWARDS, (c) => c.drawImage(picture, 0, 0, 2 * half + 1, tall));
  form(ctx, [[-200, -500], [W + 200, -500], [W + 200, 700], [-200, 700]], '#5663a8'); // the ceiling
  form(ctx, [[-200, 700], [W + 200, 700], [W + 200, H + 500], [-200, H + 500]], '#4f427f', sh(0, H + 160, 0, 860, '#2a2158', 0.9));
  on(ctx, a, [-1500, 0, -1500], [1, 0, 0], [0, 0, 1], (c) => c.drawImage(floorPlan(), 0, 0, 3000, 3000));
  if (Math.cos(a) < -1e-3) wall(windowWall(), [half, tall, half], 'back');
  if (Math.sin(a) < -1e-3) wall(shelfWall(), [half, tall, -half], 'side');
  if (Math.cos(a) > 1e-3) wall(sunnyWall(), [-half, tall, -half], 'front');
}
/** A small picture on the last wall: the knot. It is the one thing here that is not steady */
function picture(ctx, a, since) {
  if (Math.cos(a) < 0.2) return;
  on(ctx, a, [500, 520, -ROOM.half + 2], FACING.front, DOWNWARDS, (c) => {
    c.rotate(0.1 * c3o(lin(0, 0.3, since)) + 0.2 * ring(since, 1.7, 2.6));
    form(c, [[-84, 16], [92, 16], [92, 146], [-84, 146]], 'rgba(60,64,130,.4)');
    form(c, [[-90, 6], [90, 6], [90, 136], [-90, 136]], '#8a4a5c', sh(100, 0, -40, 0, '#e8a88a', 0.8));
    form(c, [[-76, 20], [76, 20], [76, 122], [-76, 122]], '#fff3d8');
    c.strokeStyle = '#b5814e';
    c.lineWidth = 9;
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(-62, 84);
    c.bezierCurveTo(-10, 86, 26, 96, 24, 62);
    c.bezierCurveTo(22, 32, -26, 34, -24, 62);
    c.bezierCurveTo(-22, 100, 20, 80, 62, 78);
    c.stroke();
  });
}

// ── Kevin Buzzard with his hammer ──
const PATH = evenly([[-70, -314], [-340, -314], [-402, -250], [-402, 250], [-340, 314], [-120, 314]], 240); // X, Z
const LONG = PATH.slice(1).reduce((sum, [x, z], i) => sum + Math.hypot(x - PATH[i][0], z - PATH[i][1]), 0);
/** How far he has come, 0..1. He sets off with the first tap and slows down in front of the seat */
const come = (t, m) => {
  const u = lin(m.taps[0] - 0.12, m.turn + 0.1, t);
  return u < 0.86 ? u * 1.07 : 1 - (1 - 0.86 * 1.07) * (1 - lin(0.86, 1, u)) ** 1.9;
};
const stands = (t, m) => {
  const k = come(t, m) * (PATH.length - 1);
  const i = Math.min(PATH.length - 2, Math.floor(k));
  const [from, to] = [PATH[i], PATH[i + 1]];
  return { x: mix(from[0], to[0], k - i), z: mix(from[1], to[1], k - i), way: [to[0] - from[0], to[1] - from[1]].map((v) => v / Math.hypot(to[0] - from[0], to[1] - from[1])) };
};
/** Where tap i hits the masonry */
function tapAt(i, m) {
  const { x, z, way } = stands(m.taps[i], m);
  const [px, pz] = [x + way[0] * 130, z + way[1] * 130];
  return [Math.max(-330, px), i ? 308 : 392, clamp(pz, -242, 242)];
}
/** Hand and hammer between two taps: up it goes slowly, down it comes fast. [palm x, palm y, rotation of the hammer] in units of his body */
function strike(t, m) {
  const keys = [[m.taps[0] - 0.5, [120, -840, -1.9]]];
  m.taps.forEach((time, i) => {
    const hit = i ? [196, -762, -0.12] : [188, -936, -0.2];
    keys.push([time - 0.09, [132, i ? -880 : -980, -1.75], s2], [time, hit, (u) => u * u], [time + 0.05, [hit[0] - 14, hit[1] - 18, -0.5]], [time + 0.12, [hit[0] - 20, hit[1] - 26, -0.7]]);
  });
  keys.push([m.turn, [12, -456, 1.5], s2]);
  return kf(t, keys);
}
function hammer(c, [x, y], turn) {
  scaled(c, x, y, 1, (q) => {
    form(q, (p) => p.roundRect(-40, -8, 196, 16, 7), '#9c6a4a', sh(0, -14, 0, 6, '#ffd8a8', 0.8));
    form(q, (p) => p.roundRect(134, -52, 38, 92, 6), '#7d8ec4', sh(182, -60, 140, 0, '#f4f7ff', 0.95), sh(0, 50, 0, 6, '#3d4a86', 0.8));
  }, turn);
}
const LOOK = WHO.buzzard;
/** His shadow, thrown on whatever is behind him */
const SHADE = { look: flatLook('#6a4f8e'), hair: LOOK.hair };
function walker(ctx, x, y, t, m, a) {
  const amp = lin(m.taps[0] - 0.14, m.taps[0] + 0.14, t) * (1 - s2(lin(m.turn - 0.16, m.turn + 0.06, t)));
  const ph = (come(t, m) * LONG) / (STRIDE * MAN);
  const cycle = 2 * Math.PI * ph;
  const bob = amp * (6 - 13 * Math.abs(Math.sin(cycle))) - 1.6 * Math.sin(t * 1.85);
  const body = (draw) => scaled(ctx, x, y, MAN / 1000, (c) => {
    c.translate(0, bob);
    draw(c);
  });
  const [px, py, turn] = strike(t, m);
  const front = Math.cos(a) > 0 ? 1 : 0;
  const swing = 0.2 + 0.42 * amp * Math.cos(cycle - 0.3);
  body((c) => my.armTo(c, LOOK.look, [14, -764], [14 + 296 * Math.sin(swing), -764 + 296 * Math.cos(swing)], { far: true, bend: 1 }));
  const nod = t < m.taps[1] - 0.2 ? 0.45 : 0.18;
  personS(ctx, x, y, MAN, { ...LOOK, t, ph, amp, arms: 'none', nod, bow: 0.05 * amp, l: mix(0.75, 0.35, front), r: 1, front: 1, shade: 0.7 });
  const lowered = lin(m.turn - 0.2, m.turn, t);
  body((c) => {
    if (lowered < 0.6) hammer(c, [px, py], turn);
    my.armTo(c, LOOK.look, [-10, -762], [px, py], { bend: 1, turn: mix(turn + 0.3, Math.PI / 2 - 0.27, lowered) });
  });
}
/** He turns to us, takes his tea from the arm of the chair and lets himself fall */
function sitter(ctx, t, m) {
  const falls = lin(m.land - 0.3, m.land, t);
  const [X, Z] = [mix(-120, 0, s2(falls)), mix(314, 214, s2(falls))];
  const hop = 34 * Math.sin(Math.PI * Math.min(1, falls * 1.15) ** 0.8) * (falls < 0.87 ? 1 : 0);
  const [x, y] = seen(0)([X, hop, Z]);
  const sit = lin(0.34, 1, falls) ** 1.7;
  const give = 26 * ring(t - m.land, 1.6, 7);
  const u = s2(lin(m.turn, m.turn + 0.34, t));
  if (u < 1) {
    personT(ctx, x, y, MAN, { ...LOOK, t, u, side: 1, l: 0.35, r: 1, shade: 0.55 });
    return null;
  }
  const inUnits = (draw) => scaled(ctx, x, y, MAN / 1000, (c) => {
    c.translate(0, sit * 214 + give - 1.6 * Math.sin(t * 1.85));
    draw(c);
  });
  const { grab, land } = m;
  const tea = kf(t, [[m.turn + 0.34, [-134, -440]], [grab, [-226, -596], s2], [grab + 0.03, [-226, -598]], [grab + 0.24, [-186, -700], s2], [land - 0.18, [-190, -716]], [land - 0.04, [-212, -836], s2], [land + 0.12, [-196, -640], s2], [land + 0.34, [-190, -676], s2], [land + 0.5, [-190, -676]], [land + 0.95, [-122, -874], s2]]);
  const drinks = s2(lin(land + 0.5, land + 0.95, t)); // and only now, when it has held, he drinks
  const free = kf(t, [[grab, [134, -440]], [land - 0.28, [140, -450]], [land - 0.06, [286, -720], s2], [land + 0.14, [120, -486], s2], [land + 0.3, [112, -500], s2]]);
  if (sit > 0) { // his shadow on the back of the chair
    const shadow = my.sheet(2, (c) => {
      c.setTransform(ctx.getTransform());
      personF(c, x - 66, y - 8, MAN, { ...SHADE, t, sit, arms: 'none' });
    });
    ctx.save();
    ctx.beginPath();
    ctx.rect(W / 2 - 330, 0, 660, GROUND - 112);
    ctx.clip();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalCompositeOperation = 'multiply';
    ctx.globalAlpha *= 0.62 * sit;
    ctx.drawImage(shadow, 0, 0);
    ctx.restore();
  }
  personF(ctx, x, y + give * 0.4, MAN, { ...LOOK, t, sit, arms: 'none', nod: 0.4 * falls * (1 - lin(land, land + 0.3, t)) - 0.12 - 0.2 * drinks, turn: -0.92 * s2(lin(m.turn + 0.34, grab, t)), l: 0.3, r: 1, shade: 0.5 }); // he only has eyes for his tea
  let palm = null;
  const arm = (c, hand) => my.armTo(c, LOOK.look, [-98, -768], tea, { bend: -1, rim: 1, lit: 0.4, hand, turn: mix(Math.PI / 2, Math.PI - 0.2, s2(lin(grab - 0.2, grab, t))) });
  inUnits((c) => {
    my.armTo(c, LOOK.look, [98, -768], free, { bend: -1, rim: 1, thumb: -1 });
    ({ palm } = arm(c, t < grab));
  });
  if (t < grab) return null;
  const lifted = sit * 214 + give - 1.6 * Math.sin(t * 1.85);
  const place = [x + palm[0] * 0.4 + mix(-19, 15, drinks), y + (palm[1] + lifted) * 0.4 + mix(15, 9, drinks)];
  cup(ctx, ...place, { t, lean: 0.4 * drinks });
  inUnits((c) => handShape(c, LOOK.look, ...palm, Math.PI - 0.2, 1, 1, -1));
  return place;
}
/** The tea jumps out of the cup when he lands, and every drop of it falls back */
function tea(ctx, [x, y], since) {
  const u = since / 0.46;
  if (u <= 0 || u >= 1) return;
  const high = 4 * u * (1 - u);
  const top = y - 31;
  const drop = (dx, up, r) => {
    const [px, py] = [x + dx * high, top - up * high];
    form(ctx, (q) => blob(q, [[px, py - 1.9 * r], [px + 0.95 * r, py], [px, py + 0.95 * r], [px - 0.95 * r, py]]), '#8a4f3a', sh(px - 1.4 * r, py - r, px + 0.5 * r, py, '#f6bd80', 0.95));
  };
  form(ctx, (q) => blob(q, [[x - 13, top + 1], [x - 4, top - 9 * high], [x, top - 24 * high], [x + 4, top - 9 * high], [x + 13, top + 1]]), '#8a4f3a');
  for (const [dx, up, r] of [[-3, 62, 6.4], [-15, 40, 4], [13, 46, 4.6], [5, 30, 3.2]]) drop(dx, up, r);
}
/** Bricks that were left over, close to the lens. They pass by while we go round */
const leftover = () => soft('bricks left over', 760, 300, (c) => {
  for (const [x, y, turn, size] of [[170, 210, 0.12, 4.6], [390, 226, -0.06, 4.4], [286, 120, -0.2, 4.2], [590, 236, 0.3, 4]]) {
    scaled(c, x, y, size, (q) => form(q, (p) => p.roundRect(-28, -16, 57, 32, 4), '#5d4470', sh(34, -24, 0, 4, '#e2b08a', 0.8), sh(-30, 20, 0, 0, '#2a1f52', 0.9)), turn);
  }
}, 14, 3);

// ── the picture ──
/** x, y, w of the brick that was the interview, at the start of the walk. The film closes the clip into it */
const NEAR = 0.94;
const place = ([x, y], [cx, cy, zoom]) => [W / 2 + (x - cx) * zoom, H / 2 + (y - cy) * zoom];
const OPENING = [960, 556, NEAR];
const STONE_PLACE = (() => {
  const [x, y] = place(seen(Math.PI)([330 - WINDOW_STONE.x, (WINDOW_STONE.row + 2) * STONE.h, -242]), OPENING);
  return [x, y, 2 * STONE.w * NEAR];
})();
const angleAt = (t, m) => mix(Math.PI, 2 * Math.PI, s2(lin(...m.round, t)));
/** How far the interview has shrunk, 0..1: it gets smaller by the same factor in every moment, so the eye can follow */
const CLOSING = [0.12, 1.16]; // seconds before the row, how long
const shrunk = (u) => {
  const small = STONE_PLACE[2] / W;
  return (1 - Math.exp(Math.log(small) * s2(u))) / (1 - small);
};
/** The way out of the interview, in step with the lens */
const intoTheBrick = {
  k: 'fn',
  lead: CLOSING[0],
  dur: CLOSING[1],
  fn(ctx, u, clip, after) {
    after(ctx);
    const [x, y, w] = STONE_PLACE;
    const share = shrunk(u);
    const size = mix(1, w / W, share);
    ctx.save();
    ctx.globalAlpha *= 1 - s2(lin(0.8, 1, u));
    ctx.beginPath();
    ctx.roundRect(x * share, y * share, W * size, H * size, 12 * share);
    ctx.clip();
    ctx.translate(x * share, y * share);
    ctx.scale(size, size);
    clip(ctx);
    ctx.restore();
  },
};
/** Middle of the picture and zoom. While the interview shrinks to its brick, the camera flies back from this very brick */
function lens(t, m) {
  const closing = lin(m.start - CLOSING[0], m.start - CLOSING[0] + CLOSING[1], t);
  if (closing < 1) {
    const [x, y, w] = STONE_PLACE;
    const share = shrunk(closing);
    const size = mix(1, w / W, share);
    const k = (W * size) / w; // how much nearer than at the end
    const [mx, my] = [(W / 2 - x * share) / k + x, (H / 2 - y * share) / k + y];
    return [OPENING[0] + (mx - W / 2) / NEAR, OPENING[1] + (my - H / 2) / NEAR, NEAR * k];
  }
  const near = q4(lin(m.turn + 0.35, m.land + 0.1, t));
  const zoom = Math.exp(mix(Math.log(mix(NEAR, 0.97, lin(m.round[0], m.round[1], t))), Math.log(1.42), near)) * (1 + 0.03 * lin(m.land, m.land + 1.6, t));
  return [mix(960, 982, near), mix(556, 668, near), zoom];
}
/** The same for the way out, which starts from here: [x, y, zoom] */
export const throneLens = (t, s) => lens(t, when(s));
/** The room at time t. view = the camera, for a transition that has its own */
export function throneRoom(ctx, t, s, view = null) {
  const m = when(s);
  const a = angleAt(t, m);
  const [cx, cy, zoom] = view ?? lens(t, m);
  const thud = 5 * Math.exp(-9 * (t - m.land)) * (t > m.land ? Math.sin((t - m.land) * 60) : 0);
  scaled(ctx, W / 2 - cx * zoom, H / 2 - cy * zoom, zoom, (c) => {
    c.save();
    c.translate(0, thud); // the room trembles, the chair does not
    room(c, a);
    picture(c, a, t - m.land);
    c.restore();
    if (Math.cos(a) < 0) for (const X of [-640, 640]) halo(c, ...seen(a)([X, 430, ROOM.half]), 560, '#ffd9a0', 0.62 * -Math.cos(a), { grain: 0.35 });
    chair(c, a, t, m);
    const { x, z } = stands(t, m);
    const [px, py] = seen(a)([x, 0, z]);
    form(c, (q) => q.ellipse(mix(px, seen(a)([0, 0, 214])[0], lin(m.land - 0.3, m.land, t)), py + 4, 84, 10, 0, 0, 7), 'rgba(22,16,58,.42)');
    m.taps.forEach((time, i) => {
      const since = t - time;
      if (since <= 0 || since > 0.3) return;
      const [hx, hy] = seen(a)(tapAt(i, m));
      halo(c, hx, hy, 90 + 200 * since, GOLD.light, 0.9 * (1 - since / 0.3), { grain: 0.1 });
    });
    const teaCup = t < m.grab ? seen(a)([-212, SLAB.y[1], 214]) : null;
    if (teaCup && Math.cos(a) > 0.05) cup(c, teaCup[0], teaCup[1] - 1, { t });
    if (t < m.turn) walker(c, px, py, t, m, a);
    else {
      const held = sitter(c, t, m);
      if (held) tea(c, held, t - m.land - 0.03);
    }
    for (const [from, y] of [[3.5, 0], [5.2, 40]]) { // near things go the other way
      const sx = W / 2 - 1500 * Math.sin(a - from);
      if (sx > -500 && sx < W + 500) c.drawImage(leftover(), sx - 380, H - 196 + y, 760, 300);
    }
  });
}
export const throneShots = (out) => [{ id: '3.24', draw: throneRoom, out, screen: STONE_PLACE, fromClip: intoTheBrick }];
