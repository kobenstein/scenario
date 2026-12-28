// Rows 1.26 and 1.27: the stone from straight above. A hand scratches lines into it, heads bend over it for centuries. After the break two programs play on it until their tracks fit the worn places.
import {
  art, blob, circlePts, clamp, form, H, halo, limb, lin, memo, mix, mixHex, plate, q4, rgba, ring, s2, sh, spring, type, W,
} from '../../../../bausatz/index.mjs';
import { hand, handAt, handPath, POSE } from '../../../../bausatz/hands.mjs';
import { box, dust, oneSheet } from './s1a_parts.mjs';
import { line } from './line.mjs';
import { GOLD, LINE, WHO } from './look.mjs';
import { ABOVE, museum, REST, rim } from './s1a_museum.mjs';
import { linePart, LINES, NODES, onStone, stone, stoneShadow, WORN } from './stone.mjs';

const { x: SX, y: SY, wide: WIDE } = ABOVE;
const put = onStone(SX, SY, WIDE);
const ground = () => memo('1a board ground', () => plate(W + 120, H + 120, (x, y) => clamp(0.75 - Math.hypot((x - 200) * 0.7, y - 120) / 1500 + 0.025 * Math.sin(y * 0.05 + Math.sin(x * 0.01))), [[0, '#1d2219'], [0.4, '#474a36'], [0.75, '#7f7b56'], [1, '#c4b584']], { grain: 0.32, seed: 51 }));
/** Stone and ground, the light always from the upper left */
function table(ctx, options) {
  ctx.drawImage(ground(), -60, -60);
  halo(ctx, 160, 60, 900, '#ffe6ae', 0.35);
  stoneShadow(ctx, SX, SY, WIDE, { long: 74, sun: [-1, -0.8], colour: '#0f120c' });
  stone(ctx, SX, SY, WIDE, options);
}

// ── 1.26 ──
const ROMAN = { skin: ['#a8734e', '#ffe0ac', '#5f3a34'], coat: ['#d9cdb8', '#fff6dd', '#8d7a76'], legs: ['#8d7a76', '#fff6dd', '#5f3a34'], shoe: '#5f3a34', hair: '#2a1a1c', jaw: 1 };
/** An iron nail in units of the hand, its point on the right */
const NAIL = [[-330, -40], [-296, -44], [-290, -21], [300, -12], [455, 0], [300, 12], [-290, 21], [-296, 44], [-330, 40]];
/** The hand with the nail between thumb and forefinger: where it lies so that the point is at 330, 330 */
const nailGrip = () => memo('1a nail grip', () => {
  const [size, turned] = [600, { look: ROMAN, pose: POSE.pinch, yaw: 80, pitch: 0.6, roll: 4, sleeve: false, l: 1, r: 0.1, top: 0.6, shade: 0.85 }];
  const { grip } = handAt(0, 0, size, turned);
  const point = ([x, y]) => [grip.x + (size / 1000) * (x * Math.cos(grip.angle) - y * Math.sin(grip.angle)), grip.y + (size / 1000) * (x * Math.sin(grip.angle) + y * Math.cos(grip.angle))];
  const [tx, ty] = point(NAIL[4]);
  const [x, y] = [330 - tx, 330 - ty];
  return { x, y, size, nail: NAIL.map((p) => { const [px, py] = point(p); return [x + px, y + py]; }), options: { ...turned, elbow: [x + 430, y + 900] } };
});
const nailHand = () => art('1a nail hand', 1300, 1300, (c) => {
  const { x, y, size, options } = nailGrip();
  hand(c, x, y, size, { ...options, holds: (q) => { form(q, NAIL, '#4c4a55', sh(0, -30, 0, 16, '#e6dfd0', 0.7)); return NAIL; } });
}, 1);
const nailShadow = () => art('1a nail hand shadow', 1300, 1300, (c) => {
  const { x, y, size, nail, options } = nailGrip();
  form(c, handPath(x, y, size, options), '#17150f');
  form(c, nail, '#17150f');
}, 0.6);
const scratched = (t, { scratch, ready }) => LINES.length * lin(scratch, ready, t) ** 0.92;
/** Shadows of heads: what they wear is drawn on a head of 200 px, the middle of the head at 0, 0, the neck downwards */
const HEADS = [
  (c) => { form(c, box(-84, -330, 168, 240), '#17150f'); form(c, (q) => q.ellipse(0, -92, 150, 26, 0, 0, 6.29), '#17150f'); },
  (c) => { form(c, circlePts(12, -146, 62, 40), '#17150f'); form(c, circlePts(0, -22, 116, 50), '#17150f'); },
  (c) => { form(c, (q) => { q.arc(0, -30, 114, Math.PI, 0); }, '#17150f'); form(c, (q) => blob(q, [[60, -66], [220, -52], [226, -30], [60, -26]]), '#17150f'); },
  (c) => { form(c, limb([[-120, 6], [-112, -92], [0, -142], [112, -92], [120, 6]], [17, 16, 16, 16, 17], 60), '#17150f'); for (const s of [-1, 1]) form(c, (q) => q.ellipse(s * 118, 18, 36, 56, 0, 0, 6.29), '#17150f'); },
];
const shadowOf = (i) => art(`1a head shadow ${i}`, 900, 1100, (c) => {
  c.translate(450, 400);
  form(c, (q) => q.ellipse(0, 0, 104, 128, 0, 0, 6.29), '#17150f');
  form(c, box(-48, 90, 96, 90), '#17150f');
  form(c, (q) => blob(q, [[-60, 150], [60, 150], [250, 210], [330, 360], [350, 720, 1], [-350, 720, 1], [-330, 360], [-250, 210]]), '#17150f');
  HEADS[i](c);
}, 0.6);
/** when = { start, scratch, ready, roman, times, heads: [4 seconds], end } */
export function scratching(ctx, t, when) {
  const n = scratched(t, when);
  table(ctx, { lines: n, carve: (c) => { // ROMAN TIMES, cut into the edge of the stone
    for (const [text, said, x] of [['ROMAN', when.roman, -286], ['TIMES', when.times, 24]]) {
      const u = s2(lin(said - 0.1, said + 0.3, t));
      if (u <= 0) continue;
      c.save();
      c.beginPath();
      c.rect(x - 6, -300, 6 + 280 * u, 110);
      c.clip();
      type(c, text, x + 2, -209, { size: 82, sp: 5, color: '#fffbe6' });
      type(c, text, x, -212, { size: 82, sp: 5, color: '#5a4148' });
      c.restore();
    }
  } });
  // pale dust jumps away under the nail
  const i = Math.min(LINES.length - 1, Math.floor(n));
  const tip = put(linePart(i, Math.max(0.03, n - i)).at(-1));
  if (n > 0 && n < LINES.length) {
    dust(ctx, t, { seed: 5, count: 34, from: [tip[0] - 14, tip[1] - 10, 28, 20], fly: [150, -90], life: 0.5, sway: 40, size: [2, 7], colour: '#fff6dc', a: 0.9 });
    dust(ctx, t, { seed: 6, count: 26, from: [tip[0] - 14, tip[1] - 10, 28, 20], fly: [-130, 70], life: 0.45, sway: 40, size: [2, 6], colour: '#fff6dc', a: 0.9 });
  }
  const leave = q4(lin(when.ready, when.ready + 0.55, t));
  const come = 1 - q4(lin(when.scratch - 0.5, when.scratch, t));
  if (leave < 1) {
    // the hand is slower than the nail: where a line ends and the next begins elsewhere it glides
    const [mx, my] = [-3, -2, -1, 0, 1, 2, 3].map((step) => {
      const m = Math.min(LINES.length - 0.001, Math.max(0, scratched(t + step * 0.02, when)));
      const j = Math.floor(m);
      const [a, b] = [NODES[LINES[j][0]], NODES[LINES[j][1]]];
      return put([mix(a[0], b[0], m - j), mix(a[1], b[1], m - j)]);
    }).reduce(([x, y], p) => [x + p[0] / 7, y + p[1] / 7], [0, 0]);
    const [hx, hy] = [mx + 900 * Math.max(leave, come), my + 620 * Math.max(leave, come)];
    ctx.save(); // the shadow begins at the point and is further away the higher the hand is
    ctx.globalAlpha *= 0.4;
    ctx.translate(hx, hy);
    ctx.scale(1.1, 1.1);
    ctx.drawImage(nailShadow(), -330, -330, 1300, 1300);
    ctx.restore();
    ctx.drawImage(nailHand(), hx - 330, hy - 330, 1300, 1300);
  }
  // heads, one after the other: it bends in, shakes, goes
  const near = when.heads.map((start, k) => ({ age: t - start, k })).filter(({ age, k }) => age > 0 && (k === when.heads.length - 1 || age < 0.72));
  if (near.length) oneSheet(ctx, 0.48, (c) => near.forEach(({ age, k }) => { // each pushes the one before it out of the light, and where two meet it is no darker
    const last = k === when.heads.length - 1;
    const [enter, go] = [q4(lin(0, 0.36, age)), last ? 0 : s2(lin(0.36, 0.72, age))];
    const x = mix(mix(-520, 760 + 90 * k, enter), 2500, go);
    const y = mix(1300, 640, enter) + 260 * go;
    c.save();
    c.translate(x, y);
    c.rotate(0.24 + 0.1 * Math.sin(age * 11) * s2(lin(0.3, 0.44, age)) * (1 - go) - 0.3 * (1 - enter) + 0.2 * go);
    c.scale(1.45, 1.45);
    c.drawImage(shadowOf(k), -450, -400, 900, 1100);
    c.restore();
  }), 'multiply');
}
/** 1.25 ⇒ 1.26: the camera rises over the stone and looks straight down on it. The hall leaves the picture over the upper edge */
export function hallToStone(ctx, u, { before, after, t }, was) {
  if (u <= 0) { before(ctx); return; }
  if (u >= 1) { after(ctx); return; }
  const v = s2(lin(0, 0.9, u));
  const now = Object.fromEntries(['x', 'y', 'wide', 'up', 'turn'].map((key) => [key, mix(REST[key], ABOVE[key], v)]));
  ctx.drawImage(ground(), -60, -60);
  halo(ctx, 160, 60, 900, '#ffe6ae', 0.35 * v);
  if (v < 0.98) {
    const lift = -1050 * v;
    ctx.save();
    ctx.beginPath();
    ctx.rect(-60, -60, W + 120, H + 180 + lift);
    ctx.clip();
    museum(ctx, t, was, { item: false, lift });
    ctx.restore();
    ctx.save(); // the plinth under the stone widens into the ground of the next picture
    ctx.beginPath();
    ctx.rect(-60, 712 + lift, W + 120, H);
    ctx.clip();
    ctx.globalAlpha *= s2(lin(0.06, 0.42, u));
    ctx.drawImage(ground(), -60, -60);
    halo(ctx, 160, 60, 900, '#ffe6ae', 0.35 * v);
    ctx.restore();
  }
  const options = { up: now.up, turn: now.turn };
  stoneShadow(ctx, now.x, now.y, now.wide, { ...options, long: mix(150, 74, v), sun: [-1, mix(-0.45, -0.8, v)], colour: '#0f120c' });
  stone(ctx, now.x, now.y, now.wide, { ...options, lines: 0 });
  if (v < 1) rim(ctx, now.x, now.y, now.wide, options, 1 - v);
  if (u > 0.9) { ctx.save(); ctx.globalAlpha *= s2(lin(0.9, 1, u)); after(ctx); ctx.restore(); }
}

// ── 1.27 ──
/** Tracks the games leave: first here, then there, then where the stone is really worn */
const TRACKS = [[0, 5, 9], [3, 4, 6], WORN];
/** Three teal stones against two white ones: where each lies at first */
const COLOURS = [0, 0, 0, 1, 1];
export const FIRST = ['b', 'd', 'r', 'l', 'p'];
/** [which stone, where to]. The two take turns, every stone goes along one line to the next free point, and with the last move one of the whites is shut in. The first 15 belong to RULES 1, the next 5 to RULES 2 */
export const MOVES = [
  [0, 'a'], [4, 'q'], [0, 'p'], [3, 'a'], [1, 'c'], [4, 'b'], [0, 'l'], [3, 'p'], [1, 'q'], [4, 'a'], [2, 'c'], [3, 'd'], [1, 'b'], [4, 'p'], [0, 'a'],
  [3, 'l'], [2, 'd'], [4, 'q'], [2, 'c'], [3, 'p'],
  [1, 'r'], [4, 'b'], [2, 'q'], [3, 'd'], [1, 'c'], [4, 'r'], [0, 'b'],
];
/** The five points on which they lie after so many moves */
export const stonesAfter = (count) => MOVES.slice(0, count).reduce((places, [i, goal]) => places.with(i, goal), FIRST);
const pebble = (colour) => art(`1a pebble ${colour}`, 120, 100, (c) => {
  c.translate(60, 50);
  form(c, (q) => blob(q, [[-44, -4], [-26, -30], [12, -34], [42, -14], [40, 16], [8, 30], [-32, 24]]), colour ? '#f7f3ea' : '#1f6f86', sh(-60, -44, 8, 6, colour ? '#ffffff' : '#b5f3ff', 0.8), sh(56, 44, 6, 2, colour ? '#9d93a6' : '#08263a', 0.75));
}, 1);
/** when = { start: the cut, played, changing, until, fit, spots, worn, end } */
const games = (when) => [[when.start - 0.4, 0], [when.changing - 0.1, 1], [when.until - 0.12, 2]];
export function playing(ctx, t, when) {
  const game = games(when).findLastIndex(([from]) => t >= from);
  const fits = s2(lin(when.fit - 0.35, when.fit + 0.2, t));
  const gold = s2(lin(when.fit + 0.15, when.worn + 0.55, t));
  const flash = ring(t - when.fit - 0.2, 2.2, 5);
  table(ctx, { worn: 0.85, gold: gold * (1 + 0.1 * Math.max(0, flash)) });
  if (gold > 0) for (const i of WORN) { const [a, b] = LINES[i].map((name) => put(NODES[name])); halo(ctx, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 260, GOLD.base, 0.3 * gold); }
  if (gold > 0) halo(ctx, 960, 500, 1100, GOLD.base, 0.17 * gold * (1 - Math.cos((t - when.fit) * 5)), { grain: 0 }); // the whole stone answers, in slow beats
  // the tracks of the games: rubbed in, wiped away again when the rules change
  games(when).forEach(([from], g) => {
    if (g > game) return;
    const until = games(when)[g + 1]?.[0] ?? Infinity;
    const grown = lin(from + 0.15, Math.min(until, when.fit), t);
    const fade = until === Infinity ? 1 : 1 - s2(lin(until - 0.05, until + 0.3, t));
    if (fade <= 0) return;
    TRACKS[g].forEach((i, k) => {
      const u = lin(k * 0.14, 0.45 + k * 0.14, grown);
      if (u <= 0) return;
      const off = g === 2 ? 0 : 13;
      const pts = linePart(i, u).map((p) => put([p[0] + off, p[1] - off]));
      for (const [r, a] of [[24, 0.3], [14, 0.55], [6, 0.8]]) form(ctx, limb(pts, [r * 0.8, r, r * 0.8], 36), rgba(g === 2 ? mixTone(gold) : ['#1d8fb0', '#8a4fb0'][g], a * fade * (1 - gold)));
    });
  });
  // it fits: a glint runs through the gold, again and again
  if (gold > 0.2) WORN.forEach((i, k) => {
    const run = (((t - when.fit) * 1.25 - k * 0.2) % 1.6 + 1.6) % 1.6;
    if (run >= 1) return;
    const pts = linePart(i, 1).slice(Math.floor(33 * run), Math.floor(33 * run) + 8).map(put);
    const [x, y] = pts[4];
    halo(ctx, x, y, 130, '#fff6cf', 0.75 * gold * Math.sin(Math.PI * run));
    form(ctx, limb(pts, [2, 13, 2], 20), rgba('#fffdf0', gold * Math.sin(Math.PI * run) ** 0.5));
  });
  // the pieces and the two that move them
  const pace = (time) => { const a = Math.max(0, time - when.start + 0.4); return 2.1 * a + 0.32 * a * a; }; // faster and faster
  const done = Math.min(MOVES.length * (pace(t) / pace(when.fit + 0.1)), MOVES.length - 0.001); // moves until this second, the last one ends when it fits
  const [turnOf, goal] = MOVES[Math.floor(done)];
  const step = q4(lin(0.05, 0.8, done % 1));
  const now = stonesAfter(Math.floor(done));
  COLOURS.forEach((colour, i) => {
    const moving = turnOf === i;
    const [a, b] = [NODES[now[i]], NODES[moving ? goal : now[i]]];
    const u = moving ? step : 0;
    const p = [mix(a[0], b[0], u), mix(a[1], b[1], u)];
    const lie = [(i % 3) * 9 - 9, (i % 2) * 12 - 6];
    const [x, y] = put([p[0] + lie[0], p[1] + lie[1]]);
    form(ctx, (c) => c.ellipse(x + 17, y + 17, 44, 32, 0.3, 0, 6.29), 'rgba(40,30,34,0.42)');
    ctx.drawImage(pebble(colour), x - 58, y - 48 - 8 * Math.sin(Math.PI * u), 116, 97);
    if (moving) { // a stroke of light behind it, that pushes
      const there = s2(lin(0, 0.22, done % 1)) * (1 - s2(lin(0.7, 1, done % 1)));
      ctx.save();
      ctx.globalAlpha *= there;
      const angle = Math.atan2(b[1] - a[1], b[0] - a[0]);
      const [cx, cy] = [x - Math.cos(angle) * 62, y - Math.sin(angle) * 62];
      const [sx, sy] = [-Math.sin(angle) * 92, Math.cos(angle) * 92];
      halo(ctx, cx, cy, 430, colour ? '#fff3d6' : LINE.base, 0.42); // each stroke brings its own light along
      halo(ctx, cx, cy, 170, colour ? '#ffffff' : LINE.base, 0.5);
      if (colour) { form(ctx, limb([[cx - sx, cy - sy], [cx + sx, cy + sy]], [5, 5], 8), 'rgba(255,255,255,0.5)'); form(ctx, limb([[cx - sx, cy - sy], [cx + sx, cy + sy]], [3, 3], 8), '#ffffff'); } else line(ctx, [[cx - sx, cy - sy], [cx + sx, cy + sy]], { t, w: 6 });
      ctx.restore();
    }
  });
  cards(ctx, t, when);
}
const mixTone = (gold) => mixHex('#4ccbe6', GOLD.base, s2(gold));
/** The rules, a pile of cards on the right that is leafed through */
function cards(ctx, t, when) {
  const [x, y, w, h] = [1622, 196, 236, 316];
  const flips = [when.changing - 0.1, when.until - 0.12];
  const rapid = lin(when.changing + 0.25, when.until + 0.35, t);
  const card = (text, turn, lift, dark = 0) => {
    ctx.save();
    ctx.translate(x + w / 2, y + 16);
    ctx.rotate(turn);
    ctx.scale(1, Math.max(0.02, lift));
    form(ctx, (c) => c.roundRect(-w / 2 + 9, 9, w, h, 14), 'rgba(12,14,10,0.45)');
    form(ctx, (c) => c.roundRect(-w / 2, 0, w, h, 14), '#f3ead4', sh(-w, -40, w * 0.3, h * 0.7, '#ffffff', 0.6), sh(w, h, 0, h * 0.4, '#b59f8a', 0.45 + dark));
    if (text) {
      type(ctx, 'RULES', 0, 84, { size: 46, font: 'sans', weight: 700, sp: 4, align: 'center', color: '#3d3440' });
      type(ctx, text, 0, 236, { size: text.length > 1 ? 116 : 168, align: 'center', color: '#1f6f86' });
    }
    ctx.restore();
  };
  for (const [turn, i] of [[0.07, 0], [-0.05, 1], [0.03, 2]]) card(null, turn, 1, 0.1 * i);
  const shown = t < flips[0] ? '1' : t < flips[1] - 0.25 ? '2' : '100+';
  card(shown, 0.012 * Math.sin(t * 2), 1);
  const throwOff = (from, dur, text) => { // the uppermost card turns over its upper edge
    const u = lin(from, from + dur, t);
    if (u <= 0 || u >= 1) return;
    card(text, 0, Math.cos(u * Math.PI * 0.5) ** 0.8, 0.4 * u);
  };
  throwOff(flips[0] - 0.02, 0.3, '1');
  if (rapid > 0 && rapid < 1) for (let i = 0; i < 9; i++) throwOff(mix(when.changing + 0.25, when.until + 0.15, i / 8), 0.14, i ? null : '2');
  const pop = spring(t - flips[1], 2.4, 6);
  if (pop > 0 && t < flips[1] + 0.5) halo(ctx, x + w / 2, y + h / 2, 240, LINE.base, 0.3 * (1 - lin(flips[1], flips[1] + 0.5, t)));
}
