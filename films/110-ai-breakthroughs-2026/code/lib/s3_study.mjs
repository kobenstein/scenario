// Place seven, rows 3.19 to 3.23: Kevin Buzzard's study in London, rain on the window. He draws line after line out of a thick proof and presses each one into a brick.
// Five boards wait for five years. Then the door flies open, and the bricks pour in like water. At the end the window opens, and he speaks for himself.
// World: px at zoom 1, the floor is at y = 1000, a person who stands is 560 high. z = px in front of the wall, only the tilt of the camera needs it.
import {
  art, blob, c3i, c3o, clamp, form, H, halo, handShape, kf, limb, lin, memo, mix, mixHex, orb, personS, prng, q4, ring, s2, scaled, script, sh, shading, soft, spring, timing, trace, type, W, widthOf,
} from '../../../../bausatz/index.mjs';
import { GOLD, WHO } from './look.mjs';
import { line as cyan, lit } from './line.mjs';
import { bulb, closeness, deskAt, evenly, handsAt, HEMP, LAMP as OLD_LAMP, lampLight, rope, ropeAt, SHEET, THICK } from './s3_knot.mjs';
import * as my from './s3_parts.mjs';

// ── where things stand ──
const FLOOR = 1000;
const TALL = 560;
const DESK = { x: 1290, w: 735, y: 784, deep: 232 };
const WINDOW = { x: 1200, y: 84, w: 450, h: 615.3 }; // the shape of the portrait clip, 588 : 804
const SHELF = { x: 430, w: 660, thick: 38, tops: [262, 386, 510, 634, 758] };
const DOOR = { x: 30, w: 330, top: 322 };
const LAMP = { x: 1748, y: 474 };
const STACK = { x: 1500, w: 160, h: 150, far: 58, near: 140 };
const MAN = 2084;
const CUP = 1998;

// ── the camera ──
/** The world point in the middle of the picture and the zoom */
const VIEW = { work: [1868, 672, 2], years: [1318, 606, 0.99], flood: [1165, 560, 0.87], sip: [2022, 642, 2.24], window: [1432, 453, 4 / 3] };
/** How steeply we look down, in radians. The top of the desk is the axis: a quarter turn shows it from straight above, and all that stands folds up out of it */
const LEVEL = 0.06;
const through = (ctx, [x, y, zoom], draw) => scaled(ctx, W / 2 - x * zoom, H / 2 - y * zoom, zoom, draw);
const blend = (a, b, u) => [mix(a[0], b[0], u), mix(a[1], b[1], u), Math.exp(mix(Math.log(a[2]), Math.log(b[2]), u))];
/** Things that stand upright, z px in front of the wall */
function upright(ctx, tilt, z, draw) {
  ctx.save();
  ctx.transform(1, 0, 0, Math.cos(tilt), 0, DESK.y * (1 - Math.cos(tilt)) + z * Math.sin(tilt));
  draw(ctx);
  ctx.restore();
}
/** Things that lie flat, `up` px above the top of the desk. Then y is their distance from the wall */
function flat(ctx, tilt, up, draw) {
  ctx.save();
  ctx.transform(1, 0, 0, Math.sin(tilt), 0, DESK.y - up * Math.cos(tilt));
  draw(ctx);
  ctx.restore();
}

/** Moments of the study. They only need the timing of the film, so the stage of the clip knows them too */
const when = (T) => memo('moments of the study', () => {
  const start = T.G('Kevin Buzzard');
  const at = (phrase) => T.G(phrase, 0, start - 0.1);
  const { start: clip, end: over } = T.clip('C5');
  return {
    start, name: start + 0.1, trade: at('mathematician') - 0.06, city: at('London') - 0.08,
    set: [at('mathematician') - 0.12, at('London') + 0.06, at('rewriting') + 0.04, at('proof') + 0.02], check: [at('computer') + 0.1, at('check') + 0.36],
    years: at('He had') - 0.3, each: [0, 1, 2, 3, 4].map((i) => at('five years') + 0.13 * i),
    door: at('machine did') + 0.02, eleven: at('eleven') - 0.1, days: at('days') - 0.1, sink: at('You might') - 0.26, sips: [at('heartbroken') - 0.12, clip + 0.55 * (over - clip)],
  };
});

// ── bricks: a line of the proof, pressed ──
const BRICK = { w: 57, h: 32 };
const SIGNS = ['a + b', 'x = y', 'p | q', 'n > 2', 'g · h', 'f (x)', 'k + 1', 'y : E'];
const TONES = {
  his: { base: '#e3d8c2', lit: '#fffaf0', dark: '#8a80a6', ink: '#24408e' },
  new: { base: '#e9c27a', lit: '#fff2c8', dark: '#93603f', ink: '#6b3f22' }, // clip C5 is baked into its stage with these colours: keep them
};
const brickArt = (i, tone) => art(`brick ${i} ${tone}`, 65, 40, (c) => {
  const { base, lit: light, dark, ink } = TONES[tone];
  form(c, (q) => q.roundRect(4, 4, 57, 32, 4), base, sh(-6, -10, 34, 26, light, 0.95), sh(64, 44, 34, 18, dark, 0.85));
  form(c, [[7, 4], [58, 4], [60, 8], [6, 8]], light);
  type(c, SIGNS[i], 32.5, 27, { font: 'italic', size: 21, color: ink, align: 'center' });
}, 4);
/** One brick, its middle at (x, y). high 0..1 = not yet pressed out of its line, size 1 = 57 × 32 px */
export function brick(ctx, x, y, { i = 0, tone = 'his', turn = 0, high = 1, size = 1 } = {}) {
  ctx.save();
  ctx.translate(x, y);
  if (turn) ctx.rotate(turn);
  ctx.scale(size, size * high);
  ctx.drawImage(brickArt(i % SIGNS.length, tone), -32.5, -20, 65, 40);
  ctx.restore();
}

// ── the room ──
/** Wallpaper, panels, cornice. The lamp warms the wall behind the desk */
function wall(ctx) {
  form(ctx, [[-300, -240], [3000, -240], [3000, FLOOR], [-300, FLOOR]], '#24367a', sh(0, -260, 0, 560, '#101a4a', 0.95), (c) => {
    c.fillStyle = 'rgba(150,176,240,.09)';
    for (let x = -290; x < 3000; x += 46) c.fillRect(x, -240, 15, 1100);
  }, sh(3000, 0, 2250, 0, '#0d1642', 0.9), orb(LAMP.x + 40, LAMP.y + 90, 700, '#4f4c8c', 0.95), orb(LAMP.x + 40, LAMP.y + 90, 430, '#a87a78', 0.8), orb(LAMP.x + 30, LAMP.y + 70, 230, '#f0bb80', 0.8));
  form(ctx, [[-300, -240], [3000, -240], [3000, 4], [-300, 4]], '#33468c', sh(0, -60, 0, 20, '#16225a', 0.9));
  form(ctx, [[-300, 4], [3000, 4], [3000, 15], [-300, 15]], '#5a70b8');
  form(ctx, [[-300, 826], [3000, 826], [3000, FLOOR], [-300, FLOOR]], '#1b2a66', sh(0, 1040, 0, 860, '#0c1440', 0.9), orb(LAMP.x, 800, 420, '#6a5a8c', 0.7));
  form(ctx, [[-300, 814], [3000, 814], [3000, 828], [-300, 828]], '#4c61ac');
  ctx.strokeStyle = 'rgba(120,146,222,.4)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  for (let x = -280; x < 3000; x += 170) ctx.rect(x + 18, 850, 134, 116);
  ctx.stroke();
}
const floor = (ctx) => form(ctx, [[-300, FLOOR], [3000, FLOOR], [3000, FLOOR + 420], [-300, FLOOR + 420]], '#2c2757', sh(0, FLOOR + 260, 0, FLOOR, '#0e1138', 0.95), orb(1640, FLOOR - 20, 520, '#94687a', 0.7));

/** London: roofs and chimney pots in the rain, far away a clock tower */
const roofs = () => art('roofs of London', 470, 640, (c) => {
  form(c, [[0, 0], [470, 0], [470, 640], [0, 640]], '#5c79c4', sh(0, -60, 0, 330, '#2b448f', 0.95), sh(0, 660, 0, 380, '#a7bde8', 0.75));
  const tower = [[92, 640], [92, 196], [84, 196], [84, 182], [94, 182], [94, 152], [120, 88], [146, 152], [146, 182], [156, 182], [156, 196], [148, 196], [148, 640]];
  form(c, tower, '#4763ad', sh(160, 0, 100, 0, '#8ea9e0', 0.75));
  form(c, (q) => q.arc(120, 226, 20, 0, 7), '#ffdf9a', orb(116, 222, 26, '#fff8dc', 1));
  form(c, [[119, 227], [121, 227], [121, 211], [119, 211]], '#33406f');
  form(c, [[120, 225], [130, 232], [129, 234], [119, 227]], '#33406f');
  const row = (base, colour, light, seed, step) => {
    const random = prng(seed);
    for (let x = -30; x < 500; x += step) {
      const top = base + 34 * random();
      const pitch = 44 + 22 * random();
      form(c, [[x, 640], [x, top + pitch], [x + step * 0.5, top], [x + step, top + pitch], [x + step, 640]], colour, sh(x + step + 10, top, x + step * 0.3, top + 60, light, 0.7));
      const pots = x + step * (0.16 + 0.5 * random());
      form(c, [[pots, top + 60], [pots, top - 26], [pots + 32, top - 26], [pots + 32, top + 60]], colour, sh(pots + 40, 0, pots + 10, 0, light, 0.8));
      for (let k = 0; k < 3; k++) form(c, [[pots + 3 + k * 10, top - 26], [pots + 4 + k * 10, top - 40], [pots + 9 + k * 10, top - 40], [pots + 10 + k * 10, top - 26]], colour);
      if (random() < 0.6) form(c, (q) => q.roundRect(x + step * 0.42, top + pitch + 16, 17, 25, 2), '#ffcb7c');
    }
  };
  row(414, '#3a55a0', '#7f9ad8', 5, 96);
  row(488, '#22387f', '#6480c6', 12, 128);
  row(566, '#13225a', '#4460ab', 21, 164);
}, 1.6);
const streaks = () => art('rain behind the glass', 470, 640, (c) => {
  const random = prng(77);
  c.lineCap = 'round';
  for (let i = 0; i < 150; i++) {
    const [x, y, long] = [random() * 500, random() * 640, 34 + 60 * random()];
    c.strokeStyle = `rgba(214,228,255,${0.16 + 0.34 * random()})`;
    c.lineWidth = 0.9 + 1.2 * random();
    for (const dy of [0, -640, 640]) {
      c.beginPath();
      c.moveTo(x, y + dy);
      c.lineTo(x - long * 0.16, y + dy + long);
      c.stroke();
    }
  }
}, 1.6);
const DROPS = memo('drops on the glass', () => {
  const random = prng(31);
  return Array.from({ length: 46 }, (_, i) => ({ x: random() * WINDOW.w, y: random() * WINDOW.h, r: 1.6 + 2.6 * random(), runs: i < 12, pace: 26 + 40 * random(), late: random() * 20 }));
});
function rain(ctx, t) {
  for (const [size, speed, from] of [[1, 940, 0], [0.62, 620, 210]]) {
    const y = (t * speed + from) % (640 * size);
    for (const dy of [y - 640 * size, y, y + 640 * size]) for (const dx of size < 1 ? [0, 470 * size] : [0]) ctx.drawImage(streaks(), WINDOW.x - 6 + dx, WINDOW.y + dy, 470 * size, 640 * size);
  }
  for (const { x, y, r, runs, pace, late } of DROPS) {
    const way = (t + late) * pace * 0.05;
    const slid = runs ? pace * 2.4 * (Math.floor(way) + s2(lin(0.45, 0.8, way % 1))) : 0; // it sticks, then it runs
    const down = (y + slid) % (WINDOW.h + 40);
    const [px, py] = [WINDOW.x + x + (runs ? 5 * Math.sin(down * 0.03 + late) : 0), WINDOW.y + down - 20];
    if (runs) {
      ctx.strokeStyle = 'rgba(200,218,255,.22)';
      ctx.lineWidth = r * 1.1;
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.quadraticCurveTo(px - 3, py - 60, px + 4 * Math.sin(late), py - 130);
      ctx.stroke();
    }
    form(ctx, (q) => q.ellipse(px, py, r, r * 1.25, 0, 0, 7), 'rgba(28,48,112,.55)');
    form(ctx, (q) => q.ellipse(px + 0.3 * r, py + 0.4 * r, r * 0.6, r * 0.62, 0, 0, 7), 'rgba(238,245,255,.9)');
  }
}
/** The sash window. raised 0..1 = the sashes with the rain on them slide up, behind them appears tile(ctx, x, y, w, h) */
function windowIn(ctx, t, raised, tile) {
  const { x, y, w, h } = WINDOW;
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();
  tile?.(ctx, x, y, w, h);
  if (raised < 1) {
    ctx.translate(0, -(h + 30) * raised);
    form(ctx, [[x, y + h], [x + w, y + h], [x + w, y + h + 30], [x, y + h + 30]], '#b9c6ea', sh(0, y + h + 34, 0, y + h + 8, '#4b62ab', 0.9));
    ctx.beginPath();
    ctx.rect(x, y, w, h);
    ctx.clip();
    ctx.drawImage(roofs(), x - 10, y - 10, 470, 640);
    rain(ctx, t);
    form(ctx, [[x, y + h * 0.5 - 13], [x + w, y + h * 0.5 - 13], [x + w, y + h * 0.5 + 13], [x, y + h * 0.5 + 13]], '#b9c6ea', sh(x + w + 30, 0, x + w * 0.3, 0, '#ffe9c8', 0.9), sh(0, y + h * 0.5 + 18, 0, y + h * 0.5 - 6, '#4b62ab', 0.9));
  }
  ctx.restore();
  // the frame, warm on the side of the lamp
  const side = (from, to, colour, ...steps) => form(ctx, [[from, y - 34], [to, y - 34], [to, y + h + 6], [from, y + h + 6]], colour, ...steps);
  side(x - 34, x, '#8fa2dc', sh(x - 40, 0, x - 10, 0, '#4c62ad', 0.9));
  side(x + w, x + w + 34, '#b3bfe6', sh(x + w + 46, 0, x + w + 4, 0, '#ffe3bb', 0.95));
  form(ctx, [[x - 44, y - 62], [x + w + 44, y - 62], [x + w + 34, y - 1], [x - 34, y - 1]], '#93a6dd', sh(x + w + 40, 0, x + w * 0.5, 0, '#ffe3bb', 0.8), sh(0, y + 4, 0, y - 34, '#3c51a0', 0.8));
  form(ctx, [[x - 56, y + h], [x + w + 56, y + h], [x + w + 50, y + h + 24], [x - 50, y + h + 24]], '#a9b7e4', sh(x + w + 60, 0, x + w * 0.4, 0, '#ffedd0', 0.95), sh(0, y + h + 28, 0, y + h + 8, '#3a4f9c', 0.9));
}
/** Heavy curtains to both sides of the window */
const curtain = (warm) => art(`curtain ${warm}`, 130, 860, (c) => {
  form(c, (q) => blob(q, [[14, 0, 1], [116, 0, 1], [120, 200], [104, 430], [92, 520], [110, 640], [122, 850, 1], [4, 850, 1], [16, 640], [30, 520], [18, 420], [8, 200]]), '#3a2f74', sh(warm ? -10 : 140, 0, warm ? 80 : 40, 0, warm ? '#e9a987' : '#7c74c2', 0.8), (q) => {
    q.lineCap = 'round';
    for (let k = 0; k < 6; k++) {
      const x = 22 + k * 17;
      q.strokeStyle = k % 2 ? 'rgba(14,12,52,.55)' : 'rgba(198,176,240,.25)';
      q.lineWidth = 7;
      q.beginPath();
      q.moveTo(x, -10);
      q.bezierCurveTo(x + 4, 300, mix(x, 62, 0.6), 420, mix(x, 62, 0.62), 520);
      q.bezierCurveTo(mix(x, 62, 0.5), 620, x - 4, 700, x + 2, 860);
      q.stroke();
    }
  });
  form(c, (q) => blob(q, [[23, 512], [62, 522], [101, 512], [102, 526], [62, 538], [22, 526]]), warm ? '#c79a8c' : '#6b62ac', sh(20, 508, 80, 534, warm ? '#ffe3bf' : '#a9a2e0', 0.8));
}, 2);

/** Five boards on the wall, one for each year. named(i) 0..1 = how much of its name is there */
function boards(ctx, named) {
  const { x, w, thick, tops } = SHELF;
  tops.forEach((y, i) => {
    form(ctx, [[x + 14, y + thick], [x + w + 30, y + thick], [x + w + 6, y + thick + 40], [x - 6, y + thick + 40]], null, sh(0, y + thick - 4, 0, y + thick + 42, '#0a1238', 0.75));
    form(ctx, [[x, y], [x + w, y], [x + w, y + thick], [x, y + thick]], '#6e4d55', sh(x + w + 60, 0, x + 120, 0, '#c08a68', 0.9), sh(0, y + thick + 8, 0, y + 12, '#38264a', 0.85));
    form(ctx, [[x + 4, y - 7], [x + w - 4, y - 7], [x + w, y], [x, y]], '#a3777a', sh(x + w + 20, 0, x + 200, 0, '#ffd9a6', 0.95));
    const u = named(i);
    if (u > 0) type(ctx, `YEAR ${i + 1}`, x + 28, y + 30 + 5 * (1 - u), { font: 'sans', size: 31, weight: 600, sp: 4, color: '#fff3dc', a: u });
  });
}

/** The door. open 0..1 = it has flown open, its free edge comes towards us. cold and warm = the light behind it */
function doorIn(ctx, open, cold, warm) {
  const { x, w, top } = DOOR;
  const high = FLOOR - top;
  form(ctx, [[x - 34, top - 40], [x + w + 34, top - 40], [x + w + 34, FLOOR], [x - 34, FLOOR]], '#4c61ac', sh(x + w + 50, 0, x + w * 0.4, 0, '#8fa2dc', 0.7), sh(0, top - 50, 0, top - 14, '#2a3c84', 0.8));
  form(ctx, [[x, top], [x + w, top], [x + w, FLOOR], [x, FLOOR]], '#0b1236', ...[[cold, '#66d8f6', '#f0fdff'], [warm, '#f2b45e', '#fff3d0']].flatMap(([a, wide, core]) => (a > 0 ? [sh(0, FLOOR, 0, top - 200, wide, 0.9 * a), sh(0, FLOOR - 160, 0, top + 40, core, 0.9 * a)] : [])));
  const swing = mix(0, 1.78, open);
  const wide = w * Math.cos(swing);
  const near = 1 + 0.2 * Math.sin(swing);
  const spot = (share, v) => [x + wide * share, mix(top + high / 2, top + v * high, 1 + (near - 1) * share)];
  const quad = (a, b, c0, d) => [spot(a, c0), spot(b, c0), spot(b, d), spot(a, d)];
  const colour = mixHex('#3a4d9a', '#22316f', Math.round(6 * Math.abs(Math.sin(swing))) / 6);
  form(ctx, quad(0, 1, 0, 1), colour, sh(x + wide, 0, x + wide * 0.2, 0, open > 0 ? '#1a2658' : '#7086cc', 0.7));
  for (const [a, b, c0, d] of [[0.12, 0.46, 0.06, 0.44], [0.54, 0.88, 0.06, 0.44], [0.12, 0.46, 0.54, 0.94], [0.54, 0.88, 0.54, 0.94]]) form(ctx, quad(a, b, c0, d), mixHex(colour, '#0c1440', 0.38), sh(x + wide * b + 6, 0, x + wide * a, 0, '#5a70b8', 0.4));
  form(ctx, (q) => q.ellipse(...spot(0.92, 0.5), 11 * Math.max(0.3, Math.abs(Math.cos(swing))), 11, 0, 0, 7), GOLD.base, orb(x + wide * 0.9 - 4, top + high / 2 - 5, 13, '#fff6d0', 1));
}
/** All that hangs and stands at the wall */
function atTheWall(ctx, t, m, { raised, tile }) {
  const since = t - m.door;
  wall(ctx);
  floor(ctx);
  doorIn(ctx, c3o(lin(-0.06, 0.24, since)), lin(-0.05, 0.12, since) * (1 - lin(1.1, 1.8, since)), 0.8 * lin(1.1, 1.8, since));
  boards(ctx, (i) => c3o(lin(m.each[i] - 0.1, m.each[i] + 0.25, t)));
  for (const [i, x, y] of [[2, 62, 23], [5, 120, 23], [1, 178, 23], [7, 91, 55]]) brick(ctx, SHELF.x + x, SHELF.tops[0] - y, { i });
  windowIn(ctx, t, raised, tile);
  ctx.drawImage(curtain(0), WINDOW.x - 128, 18, 130, 860);
  ctx.drawImage(curtain(1), WINDOW.x + WINDOW.w + 2, 18, 130, 860);
}

// ── desk, chair, lamp ──
function deskTop(ctx, tilt) {
  const { x, w, deep } = DESK;
  flat(ctx, tilt, 0, (c) => {
    form(c, [[x, 0], [x + w, 0], [x + w, deep], [x, deep]], '#8a5e54', sh(x + w * 0.62, 0, x + 60, 0, '#d69d74', 0.7), sh(x + w * 0.62, 0, x + w - 20, 0, '#d69d74', 0.7));
    form(c, (q) => q.roundRect(1397, 13, 366, 186, 9), '#4d9176', sh(1800, 0, 1420, 0, '#8ecfa2', 0.7));
  });
}
function deskFront(ctx) {
  const { x, w, y } = DESK;
  form(ctx, [[x + 40, y + 20], [x + w - 40, y + 20], [x + w - 40, FLOOR - 40], [x + 40, FLOOR - 40]], '#24183f');
  for (const left of [x + 18, x + w - 238]) {
    form(ctx, [[left, y + 18], [left + 220, y + 18], [left + 220, FLOOR], [left, FLOOR]], '#5c3d4e', sh(left + 260, y, left + 20, y + 120, '#8e6260', 0.7), sh(0, FLOOR + 30, 0, y + 90, '#2b1c40', 0.9));
    for (let k = 0; k < 2; k++) {
      form(ctx, (q) => q.roundRect(left + 16, y + 34 + k * 88, 188, 76, 4), '#6b4a55', sh(0, y + 26 + k * 88, 0, y + 70 + k * 88, '#a57a6c', 0.7), sh(0, y + 118 + k * 88, 0, y + 80 + k * 88, '#38254a', 0.8));
      form(ctx, (q) => q.arc(left + 110, y + 72 + k * 88, 8, 0, 7), GOLD.base, orb(left + 107, y + 69 + k * 88, 9, '#fff6d0', 1));
    }
  }
  form(ctx, [[x - 8, y], [x + w + 8, y], [x + w + 4, y + 24], [x - 4, y + 24]], '#7a5150', sh(0, y - 8, 0, y + 14, '#e6b184', 0.85), sh(0, y + 32, 0, y + 12, '#38244a', 0.8));
}
function chair(ctx) {
  const [seat, wood, light, dark] = [848, '#5a3c50', '#b98474', '#251840'];
  form(ctx, (q) => blob(q, [[2146, 580, 1], [2172, 586, 1], [2168, 720], [2152, seat + 10, 1], [2122, seat + 10, 1], [2136, 720]]), wood, sh(2120, 0, 2160, 0, light, 0.6));
  form(ctx, [[2020, seat], [2156, seat], [2150, seat + 18], [2026, seat + 18]], wood, sh(0, seat - 6, 0, seat + 12, light, 0.7), sh(0, seat + 26, 0, seat + 8, dark, 0.8));
  for (const [x, lean] of [[2036, -8], [2140, 14]]) form(ctx, [[x, seat + 14], [x + 14, seat + 14], [x + 12 + lean, FLOOR], [x + 2 + lean, FLOOR]], wood, sh(x - 6, 0, x + 12, 0, light, 0.5));
}
/** An opal glass dome on a cord from the ceiling, x = where it hangs, swing = radians */
function lamp(ctx, x, swing) {
  scaled(ctx, x, -60, 1, (c) => {
    const low = LAMP.y + 60;
    form(c, [[-2, 0], [2, 0], [2, low - 66], [-2, low - 66]], '#0c1338', sh(-4, 0, 3, 0, '#9d7b84', 0.7));
    form(c, (q) => blob(q, [[-15, low - 74, 1], [15, low - 74, 1], [19, low - 52, 1], [-19, low - 52, 1]]), '#b98f7c', sh(-20, 0, 12, 0, '#ffe9c8', 0.8), sh(24, 0, 4, 0, '#6a4350', 0.8));
    form(c, (q) => blob(q, [[-19, low - 53, 1], [19, low - 53, 1], [66, low - 28], [88, low + 14, 1], [-88, low + 14, 1], [-66, low - 28]]), '#ffe2a6', orb(0, low + 6, 88, '#fffdf0', 1), sh(0, low - 62, 0, low - 26, '#d9985c', 0.75));
    form(c, (q) => q.ellipse(0, low + 14, 88, 9, 0, 0, 7), '#fffbe8');
    halo(c, 0, low + 20, 330, '#ffc27a', 0.62, { grain: 0.45 });
    halo(c, 0, low + 14, 130, '#fff3d6', 0.6, { grain: 0.1 });
  }, swing);
}

/** The proof: a thick pile of sheets, seen from the front. The top sheet is drawn by itself */
const pile = () => art('pile of the proof', 180, 160, (c) => {
  c.translate(10, 4);
  const random = prng(19);
  form(c, [[0, 0], [160, 0], [160, 150], [0, 150]], '#cdbfae', sh(190, -20, 40, 50, '#fff2d2', 0.95), sh(-20, 120, 60, 80, '#7d72a4', 0.8));
  for (let y = 1; y < 150; y += 2.6) {
    const [left, right] = [3 * random() - 2, 3 * random() - 1];
    form(c, [[left, y], [160 + right, y], [160 + right, y + 1.7], [left, y + 1.7]], `rgba(${random() < 0.5 ? '255,250,234' : '92,80,130'},${0.18 + 0.4 * random()})`);
  }
}, 3);
function topSheet(ctx) {
  const [x, right] = [STACK.x, STACK.x + STACK.w];
  form(ctx, [[x - 1, STACK.far], [right - 1, STACK.far - 2], [right + 1, STACK.near], [x, STACK.near + 1]], '#fbf0d8', sh(right + 20, 0, x + 30, 0, '#fffdf4', 1), sh(x - 30, 0, x + 70, 0, '#b9acc4', 0.6));
}

/** Tea, (x, y) = the foot of the cup. lean = radians it tips towards his mouth */
export function cup(ctx, x, y, { lean = 0, saucer = 0, t = 0 } = {}) {
  if (saucer) form(ctx, (q) => q.ellipse(x, y, 34, 5, 0, 0, 7), '#cfd3ea', sh(x - 40, y - 6, x + 10, y + 4, '#fffaf0', 0.95));
  ctx.save();
  ctx.lineCap = 'round';
  for (let k = 0; k < 2; k++) {
    ctx.strokeStyle = 'rgba(255,240,222,.2)';
    ctx.lineWidth = 6 - 2 * k;
    ctx.beginPath();
    for (let v = 0; v <= 1.01; v += 0.1) {
      const [px, py] = [x - 6 + 12 * k + (4 + 9 * v) * Math.sin(v * 5 - t * 1.6 + 2 * k), y - 36 - 62 * v];
      if (v) ctx.lineTo(px, py);
      else ctx.moveTo(px, py);
    }
    ctx.stroke();
  }
  ctx.restore();
  scaled(ctx, x, y - 16, 1, (c) => {
    c.lineWidth = 5;
    c.strokeStyle = '#dcdcec';
    c.beginPath();
    c.ellipse(21, -1, 9, 8, 0, -1.6, 1.8);
    c.stroke();
    form(c, (q) => blob(q, [[-21, -15, 1], [21, -15, 1], [18, 4], [8, 15, 1], [-8, 15, 1], [-18, 4]]), '#e4e3ee', sh(-26, -8, 8, 4, '#fffdf6', 1), sh(26, 14, 4, 0, '#8d86b4', 0.8));
    form(c, (q) => q.ellipse(0, -15, 21, 3.6, 0, 0, 7), '#8a4f3a', sh(-20, 0, 14, 0, '#e09a5c', 0.8));
  }, lean);
}

// ── Kevin Buzzard ──
const UPPER = 164;
const FORE = 148;
const UNIT = TALL / 1000;
/** Where a point of his upper body is while he sits and bends by `bow`, in the units of his body */
const bent = ([x, y], bow, t) => {
  const [dy, c, sn] = [y + 474, Math.cos(bow), Math.sin(bow)];
  return [x * c - dy * sn - 30, x * sn + dy * c - 474 + 214 - 1.6 * Math.sin(t * 1.85)];
};
/** One arm from the shoulder to a hand at (x, y) in the world. He looks to the left, far = the arm behind his body */
function arm(ctx, [x, y], { bow, t, far = false }) {
  const { look } = WHO.buzzard;
  const [coat, light, dark] = look.coat;
  const shoulder = bent(far ? [14, -764] : [-10, -762], bow, t);
  const [dx, dy] = [(MAN - x) / UNIT - shoulder[0], (y - FLOOR) / UNIT - shoulder[1]];
  const way = Math.hypot(dx, dy) || 1;
  const reach = Math.min(way - 22, UPPER + FORE - 2);
  const wrist = [shoulder[0] + (dx / way) * reach, shoulder[1] + (dy / way) * reach];
  const bend = Math.atan2(dy, dx) + Math.acos(clamp((UPPER ** 2 + reach ** 2 - FORE ** 2) / (2 * UPPER * reach), -1, 1));
  const elbow = [shoulder[0] + UPPER * Math.cos(bend), shoulder[1] + UPPER * Math.sin(bend)];
  const palm = [wrist[0] + (dx / way) * 22, wrist[1] + (dy / way) * 22];
  scaled(ctx, MAN, FLOOR, UNIT, (c) => {
    if (far) {
      handShape(c, look, ...palm, Math.atan2(dy, dx), 1);
      form(c, limb([shoulder, elbow, wrist], [42, 38, 27]), dark, sh(shoulder[0] + 170, shoulder[1] - 80, shoulder[0] + 60, shoulder[1] + 60, coat, 0.9));
    } else {
      form(c, limb([shoulder, elbow, wrist], [50, 46, 29]), coat, ...shading(look, sh(shoulder[0] - 60, elbow[1] + 40, shoulder[0] + 60, elbow[1] - 40, dark, 0.8), sh(wrist[0] + 30, wrist[1] - 70, elbow[0], elbow[1] + 10, light, 0.8)));
      handShape(c, look, ...palm, Math.atan2(dy, dx), 1);
    }
  }, 0, true);
}
const PRESS = [1974, 724];
const SLOTS = [[1948, 768], [1920, 736], [1863, 736], [1891, 704]];
/** What he does at time t: both hands, how far he bends, what is between his fingers, where his tea is */
function acts(t, m) {
  const [hx, hy] = PRESS;
  const near = [[m.start - 2, [hx + 34, hy + 6]]];
  const far = [[m.start - 2, [hx - 52, hy - 6]]];
  const bow = [[m.start - 2, 0.2]];
  let held = null;
  m.set.forEach((set, k) => {
    const [x, y] = SLOTS[k];
    const deep = 0.2 + (hx - x) * 0.0021;
    near.push([set - 0.58, [hx + 36, hy + 8]], [set - 0.44, [hx + 30, hy], s2], [set - 0.3, [hx + 27, hy]], [set, [x + 27, y - 1], s2], [set + 0.1, [x + 30, y - 8]], [set + 0.36, [hx + 36, hy + 8], s2]);
    far.push([set - 0.58, [hx + 6, hy + 2], s2], [set - 0.44, [hx - 27, hy], s2], [set - 0.3, [hx - 27, hy]], [set - 0.06, [hx - 62, hy - 10], s2], [set + 0.16, [hx - 66, hy - 12]]);
    bow.push([set - 0.3, 0.22], [set, deep, s2], [set + 0.1, deep], [set + 0.36, 0.2, s2]);
    if (t > set - 0.46 && t < set) held = { k, high: s2(lin(set - 0.46, set - 0.3, t)) };
  });
  // he watches the line, then he stirs, then he saves his tea
  const stir = [CUP + 4 + 5 * Math.cos(t * 7.4), 738 + 1.6 * Math.sin(t * 7.4)];
  near.push([m.check[0], [hx + 40, 770], s2], [m.years - 0.1, [hx + 40, 770]], [m.years + 0.3, stir, s2], [m.door + 0.1, stir], [m.door + 0.34, [CUP + 20, 764], s2], [m.door + 0.44, [CUP + 20, 764]], [m.door + 0.95, [CUP + 10, 632], s2]);
  far.push([m.check[0], [hx - 40, 772], s2], [m.door + 0.2, [hx - 40, 772]], [m.door + 0.6, [hx - 10, 756], s2]);
  bow.push([m.check[0], 0.24, s2], [m.years - 0.1, 0.22], [m.years + 0.4, 0.1, s2], [m.door + 0.1, 0.1], [m.door + 0.3, -0.06, s2], [m.sink + 0.6, 0.02, s2]);
  const sip = Math.max(...m.sips.map((mouth) => s2(lin(mouth - 0.55, mouth - 0.1, t)) * (1 - s2(lin(mouth + 0.75, mouth + 1.15, t)))));
  let hand = kf(t, near);
  if (t > m.door + 1) hand = [mix(hand[0], 2062, sip), mix(hand[1] + 2 * Math.sin(t * 1.7), 640, sip)];
  return { near: hand, far: kf(t, far), bow: kf(t, bow) - 0.05 * sip, held, sip, tea: t > m.door + 0.42 ? [hand[0] - 21, hand[1] + 16] : null, stirring: t > m.years + 0.25 && t < m.door + 0.2 };
}

/** The line of ink that runs from the pile to his fingers, as evenly spaced points of the world */
const threadTo = ([hx, hy], t) => {
  const [x0, y0] = [STACK.x + 26, DESK.y - STACK.h + 4];
  return evenly(Array.from({ length: 30 }, (_, i) => i / 29).map((u) => [mix(x0, hx, u), mix(y0, hy, u ** 1.7) - (58 + 8 * Math.sin(t * 2.1)) * Math.sin(Math.PI * u ** 0.8) * (1 - 0.35 * u)]), 160);
};
const INK = '#dfeaff';
const PROOF = 'let p be a prime, and take a curve over the rational numbers. suppose that it is stable at p, then every line that follows from the lemma is again a line of the proof, and so on until there is nothing left to show, ';
/** Handwriting along a path. slid = px it has moved along it, xh = height of a small letter, upTo 0..1 = the part of the path that is there */
function written(ctx, path, slid, xh, wide, upTo = 1) {
  const { strokes, w } = script(PROOF);
  const step = Math.hypot(path[1][0] - path[0][0], path[1][1] - path[0][1]);
  const last = (path.length - 1) * upTo;
  const long = w * xh;
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.strokeStyle = INK;
  ctx.lineWidth = wide;
  ctx.beginPath();
  for (const { points } of strokes) {
    const begin = points[0][0] * xh;
    const from = begin + slid - long * Math.ceil((begin + slid - last * step) / long);
    if (from < -24 * xh) continue;
    let down = false;
    for (const [px, py] of points) {
      const k = (from + (px * xh - begin)) / step;
      if (k < 0 || k >= last) {
        down = false;
        continue;
      }
      const i = Math.floor(k);
      const [[ax, ay], [bx, by]] = [path[i], path[i + 1]];
      const [x, y] = [mix(ax, bx, k - i) - ((by - ay) / step) * py * xh, mix(ay, by, k - i) + ((bx - ax) / step) * py * xh];
      if (down) ctx.lineTo(x, y);
      else ctx.moveTo(x, y);
      down = true;
    }
  }
  ctx.stroke();
  ctx.restore();
}
/** How far the writing has run through his fingers, px. It runs while he pulls */
const pulled = (t, m) => 60 * (t - m.start) + m.set.reduce((sum, set) => sum + 150 * s2(lin(set - 1, set - 0.4, t)), 0);

/** The name on a plate at the front edge of the desk */
function plateOf(ctx, t, m) {
  const [x, y, w, h] = [1404, 726, 300, 62];
  form(ctx, [[x - 10, y + h - 8], [x + w + 10, y + h - 8], [x + w + 20, y + h], [x - 20, y + h]], '#2f1f44');
  form(ctx, (q) => q.roundRect(x, y, w, h - 6, 5), '#59384c', sh(x + w + 40, y - 20, x + 60, y + 60, '#a26f66', 0.8), sh(0, y + h + 6, 0, y + 30, '#2a1a3e', 0.8));
  ctx.strokeStyle = '#d9a86c';
  ctx.lineWidth = 1.4;
  ctx.strokeRect(x + 5, y + 5, w - 10, h - 16);
  const u = c3o(lin(m.name, m.name + 0.4, t));
  if (u > 0) type(ctx, 'KEVIN BUZZARD', x + w / 2, y + 33 + 5 * (1 - u), { size: 32.5, align: 'center', color: '#fff4d8', a: u, sp: 0.6 });
  const small = { font: 'sans', size: 13.2, weight: 600, sp: 1.9 };
  const [first, second] = ['MATHEMATICIAN,', 'LONDON'].map((text) => widthOf(ctx, text, small));
  const left = x + (w - first - second - 7) / 2;
  for (const [text, dx, from] of [['MATHEMATICIAN,', 0, m.trade], ['LONDON', first + 7, m.city]]) {
    const v = c3o(lin(from, from + 0.35, t));
    if (v > 0) type(ctx, text, left + dx, y + 48, { ...small, color: '#f6cf86', a: v });
  }
}

/** The little wall he builds. The line reads it, and every brick behind the line sits */
function littleWall(ctx, t, m) {
  const there = [[1720, 768], [1777, 768], [1834, 768], [1891, 768], ...SLOTS.filter((_, k) => t >= m.set[k])];
  const head = mix(1672, 2000, s2(lin(...m.check, t)));
  there.forEach(([x, y], i) => {
    const landed = i >= 4 ? 5 * ring(t - m.set[i - 4], 5, 11) : 0;
    const gone = head - x - BRICK.w / 2;
    form(ctx, (q) => q.ellipse(x + 3, y + 17, 34, 5, 0, 0, 7), 'rgba(24,14,44,.3)');
    brick(ctx, x, y - landed + 3 * ring(gone / 300, 4, 9), { i: i * 3 + 1 });
    if (gone > 0) {
      ctx.strokeStyle = GOLD.base;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.roundRect(x - 28.5, y - 16, 57, 32, 4);
      ctx.stroke();
      halo(ctx, x, y, 40, GOLD.base, 0.3 * (1 - lin(0, 90, gone)) + 0.12, { grain: 0 });
    }
  });
  const a = lin(m.check[0] - 0.1, m.check[0] + 0.1, t) * (1 - lin(m.check[1], m.check[1] + 0.25, t));
  if (a <= 0) return;
  ctx.save();
  ctx.beginPath();
  for (const [x, y] of there) ctx.rect(x - 28.5, y - 16, 57, 32);
  ctx.clip();
  lit(ctx, [head, 660], [head, 792], { reach: 90, strength: 0.9 * a, behind: 1 });
  ctx.restore();
  cyan(ctx, [[head, 664], [head, 794]], { t, w: 2.6, a });
}

// ── the flood ──
const REST = 264; // how deep they lie at the end
const RUN = [DOOR.x + 40, 3000]; // from the door to far behind the picture
const frontAt = (since) => mix(...RUN, 1 - (1 - lin(0, 1.55, since)) ** 1.6);
/** How deep the bricks lie at x, `since` seconds after the door flew open */
function depthAt(x, since) {
  const behind = frontAt(since) - x;
  if (since <= 0 || behind <= 0) return 0;
  const settled = s2(lin(0.5, 1.6, since));
  const level = REST * mix(0.45, 1, s2(lin(0.1, 1.5, since)));
  const crest = 130 * Math.exp(-(((behind - 130) / 125) ** 2)) * (1 - lin(1.05, 1.5, since));
  const atTheDoor = 190 * Math.exp(-Math.max(0, x - DOOR.x) / 260) * s2(lin(0, 0.5, since));
  const uneven = (14 * Math.sin(x * 0.0065 + 1) + 9 * Math.sin(x * 0.017 + 4)) * settled;
  const slosh = 26 * ring(since - 1.2, 1.15, 2.1) * Math.cos(x * 0.0021);
  return Math.max(0, (level + crest + atTheDoor + uneven) * (1 - Math.exp(-behind / 60)) + slosh);
}
/** A heap of bricks as wide as the room, 3100 × 880 */
const heap = () => art('heap of bricks', 3100, 880, (c) => {
  c.fillStyle = '#4a3350';
  c.fillRect(0, 0, 3100, 880);
  const random = prng(404);
  for (let i = 0; i < 4200; i++) {
    const [x, y, turn, k] = [random() * 3160 - 30, random() * 920 - 20, (random() - 0.5) * 2.4, Math.floor(random() * 8)];
    c.globalAlpha = 0.3;
    form(c, (q) => q.ellipse(x + 2, y + 9, 30, 17, turn, 0, 7), '#2a1a3c');
    c.globalAlpha = 1;
    brick(c, x, y, { i: k, tone: random() < 0.86 ? 'new' : 'his', turn });
  }
}, 1.8);
/** Bricks on top of the flood. They ride on the front until their own place is reached, then they roll out */
const LOOSE = memo('loose bricks', () => {
  const random = prng(63);
  return Array.from({ length: 330 }, (_, i) => ({ x: -160 + i * 9.6 + 8 * random(), back: 30 + 170 * random(), sunk: i % 2 ? 6 + 10 * random() : 18 + 14 * random(), turn: (random() - 0.5) * 1.5, i: Math.floor(random() * 8), tone: random() < 0.86 ? 'new' : 'his' }));
});
const SPRAY = memo('spray of bricks', () => {
  const random = prng(88);
  return Array.from({ length: 74 }, (_, i) => {
    const from = 260 + i * 27;
    const launched = 1.55 * (1 - (1 - (from - RUN[0]) / (RUN[1] - RUN[0])) ** (1 / 1.6)) + 0.06; // when the front has just gone by
    return { from, launched, up: 420 + 520 * random(), along: 240 + 380 * random(), spin: 6 + 9 * random(), i: Math.floor(random() * 8) };
  });
});
/** Where in the shelf each new brick belongs: two rows on every board. The four that are his stay where they are */
const PLACES = memo('places on the boards', () => {
  const random = prng(29);
  return SHELF.tops.flatMap((top, board) => [0, 1].flatMap((row) => Array.from({ length: 11 }, (_, k) => ({ x: SHELF.x + 34 + k * 59 + (row ? 22 : 0), y: top - 23 - 32 * row, board, row, k, late: 0.05 * random(), i: Math.floor(random() * 8), high: 60 + 110 * random() }))))
    .filter(({ x, board, row }) => x < SHELF.x + SHELF.w - 28 && !(board === 0 && x < SHELF.x + (row ? 122 : 210)));
});
/** The bricks that jump onto the boards while the wave goes by */
function filling(ctx, since) {
  if (since < 0.1) return;
  for (const { x, y, board, row, k, late, i, high } of PLACES) {
    const start = 0.2 + 0.022 * k + 0.085 * (4 - board) + 0.09 * row + late;
    const u = lin(start, start + 0.42, since);
    if (u <= 0) continue;
    const landed = 4 * ring(since - start - 0.42, 5, 9);
    brick(ctx, mix(x - 330, x, u), mix(FLOOR - 230, y, u) - 4 * high * u * (1 - u) - landed, { i, tone: 'new', turn: -5 * (1 - u) ** 2 });
  }
}
function flood(ctx, since) {
  if (since <= 0) return;
  const front = frontAt(since);
  const surface = (x) => FLOOR - depthAt(x, since);
  const calm = lin(1.0, 1.7, since);
  const edge = [];
  for (let x = -200; x <= Math.min(front, 2850); x += 26) edge.push([x, surface(x)]);
  if (front < 2850) edge.push([front, FLOOR]);
  form(ctx, [...edge, [edge.at(-1)[0], FLOOR + 230], [-200, FLOOR + 230]], null, (c) => {
    const drift = -900 * (1 - s2(lin(-0.4, 1.5, since))); // what lies below comes along
    c.drawImage(heap(), -220 + drift, FLOOR - 640, 3100, 880);
    if (drift < 0) c.drawImage(heap(), 2870 + drift, FLOOR - 640, 3100, 880);
  }, sh(0, FLOOR + 40, 0, FLOOR - 250, '#1d1545', 0.94));
  for (const { x: home, back, sunk, turn, i, tone } of LOOSE) {
    const x = Math.min(home, front - back);
    if (x < -160) continue;
    const riding = clamp((home - x) / 140);
    brick(ctx, x, surface(x) + sunk - 18 * riding * Math.abs(Math.sin(since * 9 + i + home)), { i, tone, turn: turn + (home - x) / 70 });
  }
  for (const { from, launched, up, along, spin, i } of SPRAY) {
    const air = since - launched;
    if (air <= 0 || air > 1.1) continue;
    const [x, y] = [from + along * air, surface(from) - up * air + 950 * air * air];
    if (y < surface(Math.min(x, front - 40)) + 10) brick(ctx, x, y, { i, tone: 'new', turn: spin * air });
  }
  if (calm < 1) {
    halo(ctx, front - 120, surface(front - 130) + 30, 420, '#57d3f5', 0.6 * (1 - calm) * lin(0, 0.15, since), { grain: 0.4 });
    cyan(ctx, edge.filter(([x]) => x > front - 900 && x < front - 60).map(([x, y]) => [x, y - 6]), { t: since, w: 3.4, a: 0.8 * (1 - calm) });
  }
}
/** Big letters, built of bricks: a solid block that shows its side */
const BLOCK = 400;
const blocks = (text) => art(`blocks ${text}`, 1220, 460, (c) => {
  const face = art(`face ${text}`, 1220, 460, (q) => {
    type(q, text, 610, 380, { size: BLOCK, align: 'center', color: '#fff3cf' });
    q.globalCompositeOperation = 'source-atop';
    sh(0, 460, 0, 170, GOLD.base, 0.95)(q);
    q.strokeStyle = 'rgba(150,96,40,.3)';
    q.lineWidth = 2.4;
    q.beginPath();
    for (let row = 0; row < 15; row++) {
      q.moveTo(0, 60 + row * 32);
      q.lineTo(1220, 60 + row * 32);
      for (let x = (row % 2) * 28; x < 1220; x += 57) {
        q.moveTo(x, 60 + row * 32);
        q.lineTo(x, 92 + row * 32);
      }
    }
    q.stroke();
  });
  c.save();
  c.shadowColor = 'rgba(14,10,48,.9)';
  c.shadowBlur = 46;
  type(c, text, 594, 388, { size: BLOCK, align: 'center', color: '#2a1840' });
  c.restore();
  for (let k = 34; k > 0; k--) type(c, text, 610 - k, 380 + 0.42 * k, { size: BLOCK, align: 'center', color: k > 30 ? '#22143c' : '#5a3548' });
  c.drawImage(face, 0, 0, 1220, 460);
});
/** ELEVEN and DAYS come up out of the flood like corks */
function letters(ctx, t, m) {
  const sunk = 330 * s2(lin(m.sink + 0.1, m.sink + 1.1, t)); // later they sink back, the window needs the room
  [['11', 690, m.eleven], ['DAYS', 1330, m.days]].forEach(([text, x, start], i) => {
    const since = t - start;
    if (since <= 0) return;
    const y = FLOOR - 248 + 420 * (1 - spring(since, 1.5, 5.2)) + sunk;
    scaled(ctx, x, y, 1, (c) => c.drawImage(blocks(text), -610, -380, 1220, 460), 0.03 * ring(since - 0.1, 1.5, 3) * (i ? 1 : -1));
    if (since > 0.9) return;
    const random = prng(300 + i);
    for (let k = 0; k < 16; k++) {
      const [dx, up, along] = [(random() - 0.5) * (i ? 900 : 330), 420 + 460 * random(), (random() - 0.5) * 500];
      const high = FLOOR - 270 - up * since + 900 * since * since;
      if (high < FLOOR - 230) brick(ctx, x + dx + along * since, high, { i: k, tone: 'new', turn: (8 + k) * since });
    }
  });
}
/** Bricks right in front of the lens */
const nearBricks = () => soft('bricks at the lens', 1100, 520, (c) => {
  for (const [x, y, turn, size] of [[150, 330, 0.3, 6.4], [520, 440, -0.22, 6], [860, 330, 0.5, 5.6]]) {
    scaled(c, x, y, size, (q) => form(q, (p) => p.roundRect(-28, -16, 57, 32, 4), '#5a3b4c', sh(-20, -30, 10, 8, '#c08a5a', 0.8), sh(30, 20, 0, 0, '#23163a', 0.9)), turn);
  }
}, 20, 4);
/** They come into the picture when the camera sinks into the flood, u 0..1. low = px they stay further down */
function foreground(ctx, u, low = 0) {
  if (u <= 0) return;
  const lift = 520 * (1 - c3o(u)) + low;
  ctx.drawImage(nearBricks(), -290, 700 + lift, 1100, 520);
  ctx.save();
  ctx.translate(2180, 760 + 1.3 * lift);
  ctx.scale(-1, 1);
  ctx.drawImage(nearBricks(), 0, 0, 1000, 473);
  ctx.restore();
}

/**
 * The whole room, layer by layer. raised and tile = the window is open and shows a picture.
 * For the way in from 3.18: tilt, ink 0..1 = how much of the handwriting has formed, hang = where the lamp hangs, over = { desk(ctx), sheet(ctx) } draws the old picture on desk and pile
 */
function room(ctx, t, m, { tilt = LEVEL, ink = 1, raised = 0, tile = null, hang = LAMP.x, over = null } = {}) {
  const act = acts(t, m);
  const since = t - m.door;
  upright(ctx, tilt, 0, (c) => {
    atTheWall(c, t, m, { raised, tile });
    filling(c, since);
  });
  upright(ctx, tilt, 128, (c) => {
    chair(c);
    arm(c, act.far, { bow: act.bow, t, far: true });
    const { look, hair } = WHO.buzzard;
    const nod = -0.32 * (1 - lin(m.check[0], m.check[0] + 0.4, t)) - 0.2 * lin(m.years, m.years + 0.4, t) * (1 - lin(m.door, m.door + 0.2, t)) + 0.24 * act.sip;
    personS(c, MAN, FLOOR, TALL, { look, hair, t, sit: 1, flip: true, arms: 'none', bow: act.bow, l: 0.12, r: 1, front: 1, shade: 0.75, nod });
  });
  deskTop(ctx, tilt);
  if (over) flat(ctx, tilt, 0, over.desk);
  const swept = s2(lin(0.72, 1.2, since)); // the wave carries the pile off
  if (swept < 1) {
    ctx.save();
    ctx.translate(150 * swept, 190 * swept);
    upright(ctx, tilt, STACK.near, (c) => c.drawImage(pile(), STACK.x - 10, DESK.y - STACK.h - 4, 180, 160));
    flat(ctx, tilt, STACK.h, over ? over.sheet : topSheet);
    ctx.restore();
  }
  upright(ctx, tilt, 134, (c) => {
    littleWall(c, t, m);
    if (!act.tea) cup(c, CUP, DESK.y, { t, saucer: 1 });
    const slack = s2(lin(m.set[3] - 0.2, m.set[3] + 0.5, t));
    if (ink > 0 && slack < 1) written(c, threadTo([act.far[0] - 4, act.far[1] + 2], t), pulled(t, m), 8.6 * ink, 1.25, 1 - slack);
    if (act.held) brick(c, act.near[0] - 27, act.near[1] + 1, { i: act.held.k * 3 + 13, high: Math.max(0.08, act.held.high) });
    if (act.stirring) {
      c.strokeStyle = '#e8e2d4';
      c.lineWidth = 2.6;
      c.lineCap = 'round';
      c.beginPath();
      c.moveTo(act.near[0] - 2, act.near[1] - 8);
      c.lineTo(CUP + 3 * Math.cos(t * 7.4), DESK.y - 22);
      c.stroke();
    }
    if (act.tea) cup(c, ...act.tea, { t, lean: 0.75 * act.sip });
    arm(c, act.near, { bow: act.bow, t });
  });
  upright(ctx, tilt, DESK.deep, (c) => {
    deskFront(c);
    plateOf(c, t, m);
  });
  letters(ctx, t, m);
  flood(ctx, since);
  upright(ctx, tilt, 16, (c) => lamp(c, hang, 0.15 * ring(since - 0.55, 0.5, 0.85) + 0.004 * Math.sin(t * 0.9)));
  if (tile) { // no lamp light on the real picture
    upright(ctx, tilt, 0, (c) => {
      const { x, y, w, h } = WINDOW;
      c.beginPath();
      c.rect(x, y + (h + 30) * (1 - raised), w, (h + 30) * raised - 30);
      c.clip();
      if (raised > 0.06) tile(c, x, y, w, h);
    });
  }
}

/** Where the camera is */
function lens(t, m) {
  const move = (view, to, start, dur) => blend(view, to, q4(lin(start, start + dur, t)));
  let view = blend(VIEW.work, [1886, 680, 2.1], lin(m.start, m.years, t));
  view = move(view, VIEW.years, m.years, 0.95);
  view = move(view, VIEW.flood, m.door - 0.6, 0.72);
  view = move(view, VIEW.sip, m.sink, 1);
  const shake = t > m.door ? 7 * Math.exp(-2.4 * (t - m.door)) * Math.sin((t - m.door) * 40) : 0;
  return [view[0] + 0.6 * shake, view[1] + shake, view[2] * (1 + 0.012 * lin(m.sink + 1, m.sink + 4, t))];
}
export function sceneStudy(ctx, t, s) {
  const m = when(s.T);
  through(ctx, lens(t, m), (c) => room(c, t, m));
  foreground(ctx, lin(m.sink + 0.3, m.sink + 1.2, t));
}

/** 3.18 → 3.19: the camera tilts from straight above down to the side. The desk stays the desk, the sheet has been the top of a thick pile all along, and the rope becomes the line of ink between the pile and his fingers */
const MIDDLE = 1580;
export const ropeToInk = (next) => ({
  k: 'fn',
  lead: 0.45,
  dur: 1.2,
  fn(ctx, u, before, after, t, s) {
    const m = when(next.T);
    const Q = STACK.w / (SHEET[1][0] - SHEET[0][0]); // px of the study for one px of the knot
    const tilt = mix(Math.PI / 2, LEVEL, s2(lin(0.04, 0.94, u)));
    const view = blend([MIDDLE, DESK.y + (H / 2) * Q, 1 / Q], lens(t, m), s2(u));
    const near = closeness(t, s);
    const picture = my.sheet(0, (c) => deskAt(c, t, s));
    const old = 1 - lin(0.74, 0.96, u);
    const hang = mix(MIDDLE, LAMP.x, s2(lin(0.1, 0.9, u)));
    const paint = (c) => {
      c.save();
      c.globalAlpha *= old;
      c.drawImage(picture, MIDDLE - (W / 2) * Q, 0, W * Q, H * Q);
      c.restore();
    };
    const closer = ([x, y]) => [960 + (x - 960) * near, 560 + (y - 560) * near];
    const lying = ([x, y]) => [MIDDLE + (x - 960) * Q, y * Q]; // a px of the knot on the plane of the desk
    const put = ([x, y], z) => [W / 2 + (x - view[0]) * view[2], H / 2 + (DESK.y + (y - DESK.y) * Math.cos(tilt) + z * Math.sin(tilt) - view[1]) * view[2]];
    through(ctx, view, (c) => {
      room(c, t, m, {
        tilt, hang, ink: s2(lin(0.72, 1, u)),
        over: {
          desk: paint,
          sheet(q) {
            if (old < 1) topSheet(q);
            q.save();
            q.beginPath();
            trace(q, SHEET.map((corner) => lying(closer(corner))));
            q.clip();
            paint(q);
            q.restore();
          },
        },
      });
      const above = 1 - lin(0.5, 0.95, u);
      if (above > 0) {
        c.save();
        c.globalAlpha *= above;
        flat(c, tilt, DESK.y - LAMP.y, (q) => scaled(q, hang, closer(OLD_LAMP)[1] * Q, Q * near, bulb));
        c.restore();
      }
    });
    // the rope: it lies on the sheet, then it is drawn up into the line
    const flow = s2(lin(0.1, 0.86, u));
    const { far } = acts(t, m);
    const thread = evenly(threadTo([far[0] - 4, far[1] + 2], t).map((point) => put(point, 134)), 420);
    const line = evenly(ropeAt(t, s).map((point, i) => {
      const [x, z] = lying(closer(point));
      const on = put([x, DESK.y - STACK.h], z);
      return [mix(on[0], thread[i][0], flow), mix(on[1], thread[i][1], flow)];
    }), 420);
    const r = near * Math.exp(mix(Math.log(THICK), Math.log(2.2), flow));
    const drawRope = (c) => {
      if (r > 6) rope(c, line, r, closer(OLD_LAMP), { cast: 1 - lin(0.05, 0.4, u) });
      const thin = lin(9, 5, r) * (1 - lin(0.84, 1, u));
      if (thin <= 0) return;
      c.save();
      c.globalAlpha *= thin;
      c.strokeStyle = mixHex(HEMP.base, INK, Math.round(10 * lin(0.45, 0.8, u)) / 10);
      c.lineWidth = 2 * r;
      c.lineCap = 'round';
      c.beginPath();
      trace(c, line, false);
      c.stroke();
      c.restore();
    };
    const away = 1100 * c3i(lin(0, 0.42, u));
    if (away < 1100) {
      handsAt(ctx, t, s, ropeAt(t, s), {
        away,
        between(c) { // the rope is already in px of the picture
          c.save();
          c.translate(960, 560);
          c.scale(1 / near, 1 / near);
          c.translate(-960, -560);
          drawRope(c);
          c.restore();
        },
      });
    } else {
      drawRope(ctx);
    }
    const dim = 1 - lin(0, 0.5, u);
    if (dim > 0) lampLight(ctx, t, s, dim);
  },
});

// ── the clip in the window ──
const showing = (picture, from = null) => (c, x, y, w, h) => (from ? c.drawImage(picture, ...from, x, y, w, h) : c.drawImage(picture, x, y, w, h));
/** Where the window is in the picture while the clip runs: x, y, width, height */
const CARD = memo('the card in the window', () => {
  const [x, y, zoom] = VIEW.window;
  const flatter = Math.cos(LEVEL); // see upright
  return [W / 2 + (WINDOW.x - x) * zoom, H / 2 + (DESK.y + (WINDOW.y - DESK.y) * flatter - y) * zoom, WINDOW.w * zoom, WINDOW.h * flatter * zoom];
});
/** 3.23: the interview in the open window, below it the bricks, to the right he sits with his tea. t = seconds of the film, tile = the picture of the clip, 588 × 804 */
export function stageC5(ctx, t, tile) {
  const m = when(memo('timing for the stage', () => timing(new URL('../audio/timing.json', import.meta.url))));
  through(ctx, VIEW.window, (c) => room(c, t, m, { raised: 1, tile: showing(tile) }));
}
/** 3.22 → 3.23: the camera goes back to the window, the sashes slide up, and there he is */
export const intoTheWindow = {
  k: 'fn',
  lead: 0.78,
  dur: 0.98,
  fn(ctx, u, before, after, t, s) {
    const m = when(s.T);
    const clip = my.sheet(1, after);
    const back = q4(lin(0, 0.92, u));
    through(ctx, blend(lens(t, m), VIEW.window, back), (c) => room(c, t, m, { raised: s2(lin(0.28, 0.98, u)), tile: showing(clip, CARD) }));
    foreground(ctx, 1, 420 * back);
  },
};

export const studyShots = () => [{ id: '3.19', draw: sceneStudy, out: intoTheWindow }];
