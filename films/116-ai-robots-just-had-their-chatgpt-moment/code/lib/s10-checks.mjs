// 10.07 to 10.12: two fingers pull the small robot video open. Then the three checks, each with its picture from the hook, larger and quicker, and the clock that rolls along the table and runs out of table.
import { art, bk, clamp, form, H, halo, lin, mix, mixHex, orb, P, plate, prng, rgba, ring, s2, sh, W } from '../../../../bausatz/index.mjs';
import { applePeel, drawersAbove, drawerSpot } from './hook.mjs';
import { handShade, through } from './hook-parts.mjs';
import { backdrop } from './hook-rooms.mjs';
import { flight } from './s6-fly.mjs';
import { eye, eyeBetween, solid } from './s1.mjs';
import { battery, blendTop, capsule, card, cloth, GOLD, handT, label, labelWidth, LINEN, matter, oval, part, PITCH, place, places, plank, put, remote, robotF, SHELL, tableOn, tomato, trail } from './signs.mjs';
import { cardFalls, come, FULL, thumb } from './s10.mjs';
import { phoneAt } from './s10-watch.mjs';

// ── the three checks: a list that grows. The new one stands large on the left, the earlier ones stay above it, and in the end all three fly onto the card ──
const CHECKS = [['ONE', 'TAKE?'], ['NEW', 'PLACE?'], ['NOBODY', 'STEERING?']];
const CREAM = '#fff0d2';
const STAMPS = [(s) => [s.w('one') - 0.05, s.w('take') - 0.04], (s) => [s.w('place') - 0.06, s.w('place') + 0.06], (s) => [s.w('anyone') + 0.02, s.w('steering') - 0.1]]; // when the number comes, when its words
const LARGE = [[70, 512, 340], [92, 688, 172], [92, 852, 172]]; // number and two lines: x, baseline, size
const CLAY = '#8a3f2a'; // the numbers on the card
/** The same three in one row */
const inRow = (ctx, i, [x, y, size]) => [[x, y, size], [x + 0.66 * size, y, size], [x + 0.9 * size + labelWidth(ctx, CHECKS[i][0], { size }), y, size]];
const ROW = (i) => [70, 128 + 96 * i, 88];
/** Number and two lines on their way from one place to the other. bow = how high they fly, large = they come out of the large picture: then the lower line goes to the right first, so it never runs through the one above it */
function onTheWay(from, to, go, { bow, large }) {
  const u = s2(go);
  const [arrives, leaves] = bow ? [0.88, 0.12] : [0.6, 0.25]; // the lower line: when it is far enough to the right, when it begins to rise
  return from.map(([x, y, size], n) => {
    const lower = large && n === 2;
    const smaller = large && n === 0 ? s2(lin(0, 0.6, go)) : u;
    return [
      mix(x, to[n][0], lower ? s2(lin(0, arrives, go)) : u),
      mix(y, to[n][1], lower ? s2(lin(leaves, 1, go)) : u) - bow * Math.sin(Math.PI * u),
      Math.exp(mix(Math.log(size), Math.log(to[n][2]), smaller)),
    ];
  });
}
/** Number and two lines at their places. knock 0..1 = the number is stamped, a = how much of the words is there */
function lines(ctx, i, at, { gold = P.g1, color = CREAM, a = 1, knock = 1 } = {}) {
  const [x, y, size] = at[0];
  ctx.save();
  ctx.translate(x + 0.22 * size, y - 0.33 * size);
  ctx.scale(mix(1.24, 1, knock), mix(1.24, 1, knock));
  label(ctx, String(i + 1), -0.22 * size, 0.33 * size, { size, color: gold, a: clamp(4 * knock) });
  ctx.restore();
  CHECKS[i].forEach((text, k) => label(ctx, text, at[k + 1][0] - 40 * (1 - a), at[k + 1][1], { size: at[k + 1][2], color, a }));
}
let quiet = false; // while a transition moves the pictures, it draws the list itself, above both of them
const quietly = (draw) => (c) => { quiet = true; try { draw(c); } finally { quiet = false; } };
/** The list in the picture of check i. go 0..1 = this check goes up into its row, only = without the earlier ones, goal(k) = their rows on the card: then all of them fly there and turn from light into ink */
function list(ctx, t, i, s, { go = 0, goal = null, only = false } = {}) {
  if (quiet) return;
  const ink = goal ? s2(lin(0.5, 0.74, go)) : 0;
  const colours = { color: mixHex(CREAM, P.ink, ink), gold: mixHex(P.g1, CLAY, ink) };
  if (!only) for (let k = 0; k < i; k++) {
    const row = inRow(ctx, k, ROW(k));
    lines(ctx, k, goal ? onTheWay(row, inRow(ctx, k, goal(k)), go, { bow: 190, large: false }) : row, colours);
  }
  const [stamped, said] = STAMPS[i](s);
  const to = inRow(ctx, i, goal ? goal(i) : ROW(i));
  lines(ctx, i, onTheWay(LARGE, to, go, { bow: goal ? 190 : 0, large: true }), { ...colours, knock: bk(lin(stamped - 0.1, stamped + 0.2, t)), a: come(t, said - 0.06, 0.2) });
}
/** The dark on the left on which the list stands */
const shade = (ctx, a = 1) => form(ctx, FULL, null, sh(-60, 0, 1020, 0, '#080928', 0.85 * a, 1.1));

// ── 10.07: the video ──
const PEEL_WALL = (c) => backdrop(c, 's10 video', (x, y) => clamp(1 - Math.hypot((x - 640) / 1500, (y - 260) / 1100)), [[0, '#0e1140'], [0.35, '#3b2768'], [0.7, '#a0626a'], [1, '#f2b06c']], {});
const CORE = [968, 640, 118]; // the apple in the video: x, y, r
/** What everybody sends around: a robot peels an apple */
function video(ctx, t) {
  PEEL_WALL(ctx);
  form(ctx, plank(-90, 270, 520, 14), rgba('#2a1f5c', 0.5));
  for (const [x, w, h] of [[20, 90, 150], [150, 130, 96], [320, 74, 180]]) form(ctx, plank(x, 270 - h, w, h, 16), rgba('#2a1f5c', 0.4));
  const lamp = [420, -300];
  const saw = Math.sin(3.2 * t);
  robotF(ctx, 960, 1690, 1500, { who: SHELL.flame, lamp, eye: 1, mind: 0.7, nod: 26, tilt: 0.05 * Math.sin(1.4 * t), lean: 0.02 * saw,
    left: { to: [-128, -640], pose: 'cup', bend: 1, angle: -0.35 }, right: { to: [128 + 5 * saw, -722 + 7 * saw], pose: 'pinch', bend: -1 } });
  applePeel(ctx, ...CORE, { share: 0.3 + 0.03 * (t % 6), code: 20 + (t % 40), turns: 2.6, marks: false, hands: false, lamp, sway: 0.06 * Math.sin(2 * t) });
  part(ctx, capsule([CORE[0] + 84, CORE[1] - 24 + 8 * saw], [CORE[0] + 196, CORE[1] - 52 + 8 * saw], 7, 10), matter('#aeb8e6', '#ffffff', '#4a5296', '#ffffff'), lamp);
  form(ctx, plank(-120, 960, 2200, 300), '#2a1c58', sh(0, 1100, 0, 950, '#a8646e', 0.8));
  form(ctx, plank(-120, 952, 2200, 9), '#ffc98a');
}
const SMALL = { x: 960, y: 520, w: 470, h: 330 }; // the video in the feed
const tile = (i, j) => [960 + (i - 1) * 520, 520 + (j - 1) * 392];
const TILES = [['#2f6b7c', '#9fe0c4'], ['#5a3f94', '#e8a8c0'], ['#37459c', '#a9b8f0'], ['#8a4f5c', '#ffc890'], ['#2b3a86', '#f0b98a']]; // ground and light
const [HILL, SAUCER, PUDDING, CAT, WHEEL, BODY] = [matter('#3f4fa8', '#ffd9a8', '#1b2264', '#ffffff'), matter('#e8d8cc', '#fff6e2', '#7a6a9c', '#ffffff'), matter('#e79a34', '#ffe08a', '#8a4330', '#fff6d0'), matter('#2a2658', '#c69ac0', '#0c0c30', '#ffe0c0'), matter('#232a6c', '#a9b8f0', '#0a0e36', '#ffffff'), matter('#c9803f', '#ffe0a0', '#5a2a52', '#ffffff')];
/** What such a video shows, each round 0, 0: mountains, a pudding, a cat, a car */
const CLIPS = [
  (c, l) => { for (const k of [0, 1, 2]) part(c, [[k * 150 - 260, 170], [k * 150 - 120, -40 - 30 * k], [k * 150 + 40, 170]], HILL, l); },
  (c, l) => { part(c, oval([0, 40], 130, 34), SAUCER, l); part(c, oval([0, 12], 84, 50), PUDDING, l); },
  (c, l) => { part(c, oval([0, 110], 90, 110), CAT, l); part(c, oval([0, -20], 62), CAT, l); for (const side of [-1, 1]) part(c, [[side * 56, -40], [side * 50, -104], [side * 10, -74]], CAT, l); },
  (c, l) => { form(c, plank(-240, 60, 480, 120), '#1a2368'); for (const x of [-90, 90]) part(c, oval([x, 80], 44), WHEEL, l); part(c, plank(-150, -20, 300, 80, 34), BODY, l); },
];
/** The other videos of the feed: what everybody else posts */
const feed = () => art('s10 feed', 1700, 1500, (c) => {
  c.translate(-110, 200);
  form(c, plank(110, -200, 1700, 1500), '#141a56', sh(110, 1200, 110, 100, '#2b3488', 0.6));
  for (let j = -1; j < 3; j++) for (let i = 0; i < 3; i++) {
    if (i === 1 && j === 1) continue; // here is the robot video
    const [x, y] = tile(i, j);
    const [ground, glow] = TILES[(i + 3 * j + 8) % 5];
    c.save();
    c.translate(x, y);
    form(c, plank(-235, -165, 470, 330, 22), ground, orb(-80, -80, 330, glow, 0.7));
    c.beginPath();
    c.roundRect(-235, -165, 470, 330, 22);
    c.clip();
    CLIPS[(i + 2 * j + 6) % 4](c, [500 - x, -400 - y]);
    c.restore();
  }
});
/** 0..1 how far the two fingers have pulled the video open */
const opened = (t, s) => 0.1 * come(t, s.w('look') - 0.62, 0.3) + 0.9 * come(t, s.w('look') - 0.12, 0.95);
const rollOf = (t, s) => -70 * lin(s.a, s.w('video'), t);
function pinching(ctx, t, s) {
  const open = opened(t, s);
  const grown = Math.exp(mix(0, Math.log(W / SMALL.w), open));
  const roll = rollOf(t, s) * (1 - open);
  if (open < 1) {
    // the phone, so near that its edges are cut off, and the dark room behind it
    form(ctx, FULL, '#120f3c', orb(-60, 200, 700, '#b0705e', 0.6));
    form(ctx, plank(64, -200, 1792, 1500, 60), '#070a26', sh(64, 0, 150, 0, '#8f9ff0', 0.7));
    ctx.save();
    ctx.beginPath();
    ctx.rect(110, -120, 1700, 1320);
    ctx.clip();
    const near = 1 + 0.35 * open;
    ctx.translate(960, 520);
    ctx.scale(near, near);
    ctx.translate(-960, -520 + roll);
    ctx.drawImage(feed(), 110, -200, 1700, 1500);
    ctx.restore();
    if (open > 0) form(ctx, FULL, rgba('#080a2c', 0.6 * open));
  }
  const [w, h] = [SMALL.w * grown, mix(SMALL.h * grown, 1080, open)];
  const [x, y] = [SMALL.x, mix(SMALL.y + roll, 540, open)];
  ctx.save();
  ctx.beginPath();
  if (open >= 1) ctx.rect(-120, -120, 2160, 1320);
  else ctx.roundRect(x - w / 2, y - h / 2, w, h, 22 * (1 - open));
  ctx.clip();
  const inside = Math.max(w / 1920, h / 1080);
  ctx.translate(x, y);
  ctx.scale(inside, inside);
  ctx.translate(-960, -540);
  video(ctx, t);
  ctx.restore();
  if (open < 1) { // its bright frame
    ctx.save();
    ctx.globalAlpha *= 1 - open;
    ctx.strokeStyle = '#ffe2ae';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.roundRect(x - w / 2, y - h / 2, w, h, 22);
    ctx.stroke();
    ctx.restore();
  }
  // thumb and index finger of your hand
  const here = come(t, s.w('goes') - 0.3, 0.5) * (1 - come(t, s.w('closer') + 0.12, 0.45));
  if (here <= 0) return;
  const away = 1 - here;
  const spread = mix(0.16, 1.05, open);
  thumb(ctx, x - 330 * spread + 500 * away, y + 250 * spread + 900 * away, 118, 0.12, [400, -300], open);
  thumb(ctx, x + 420 * spread + 800 * away, y - 250 * spread + 900 * away, 92, -0.3, [400, -300], open);
}
/** The middle of the feed as it stands on the phone in your hand, 500 × 1083 of it */
export const phoneScreen = () => art('s10 phone screen', 500, 1083, (c) => {
  c.translate(-710, 21.5);
  c.drawImage(feed(), 110, -200, 1700, 1500);
  c.beginPath();
  c.roundRect(SMALL.x - SMALL.w / 2, SMALL.y - SMALL.h / 2, SMALL.w, SMALL.h, 22);
  c.clip();
  const inside = Math.max(SMALL.w / 1920, SMALL.h / 1080);
  c.translate(SMALL.x, SMALL.y);
  c.scale(inside, inside);
  c.translate(-960, -540);
  video(c, 0);
}, 2);
/** 10.06 to 10.07: into the phone in your hand. The small video on it is the one in the middle of the feed */
export const intoThePhone = (next) => ({
  k: 'fn', lead: 0.45, dur: 1.05,
  fn(ctx, u, before, after, t, s) {
    if (u >= 1) return after(ctx);
    const [x, y, r, turn] = phoneAt(t, s);
    const level = turn * (1 - s2(lin(0.36, 0.62, u))); // the phone is held at an angle, the feed comes upright
    const there = art('s10 feed rests', W, H, (c) => pinching(c, next.a + 0.6, next.s), 2);
    const roll = rollOf(next.a + 0.6, next.s);
    flight(ctx, u, before, (c) => {
      c.save();
      c.translate(SMALL.x, SMALL.y + roll);
      c.rotate(level);
      c.translate(-SMALL.x, -SMALL.y - roll);
      c.drawImage(there, 0, 0, W, H);
      c.restore();
    }, { a: [x, y, r], b: [SMALL.x, SMALL.y + roll, SMALL.h / 2], m: [960, 540, 430], edge: (size) => put(plank(-size * 1.424, -size, size * 2.848, 2 * size, size * 0.13), [0, 0], level) });
  },
});

// ── 10.08: one take ──
const APPLE = [1290, 330, 320];
const LAMP = [560, -260];
function oneTake(ctx, t, s) {
  backdrop(ctx, 's10 take', (x, y) => clamp(1 - Math.hypot((x - 900) / 1750, (y - 120) / 1250)) ** 0.9, [[0, '#090d34'], [0.3, '#1c1a56'], [0.6, '#5a3670'], [0.84, '#b56c5c'], [1, '#f2b06c']], {});
  const go = lin(s.a - 0.4, s.b + 0.2, t);
  const band = { share: mix(0.26, 0.8, go), turns: mix(1.3, 2.15, go), code: 41 + 2.6 * (t - s.a + 0.4), sway: 0.09 * Math.sin(5 * t) }; // its end hangs above the subtitles and gets longer
  through(ctx, { x: 960, y: 540, s: 1 + 0.03 * go }, (c) => applePeel(c, ...APPLE, { ...band, lamp: LAMP }));
  shade(ctx, lin(s.w('one') - 0.25, s.w('one') + 0.1, t));
  list(ctx, t, 0, s);
}
/** 10.07 to 10.08: his apple comes up to us */
const intoTheApple = (next) => ({
  k: 'fn', lead: 0.5, dur: 0.78,
  fn(ctx, u, before, after, t) {
    flight(ctx, u, before, quietly(after), { a: CORE, b: APPLE, m: [1100, 520, 430] });
    list(ctx, t, 0, next.s);
  },
});

// ── 10.09: a new place ──
const ROOM = { row: 2, i: 1 }; // the keys of H.26
const VIEW = { at: [1290, 430], k: 2.05, rot: -0.08 };
function newPlace(ctx, t, s) {
  const pull = come(t, s.w('place') - 0.42, 0.55);
  const spot = drawerSpot('strange', ROOM.row, ROOM.i);
  const k = VIEW.k + 0.06 * lin(s.a, s.b, t);
  const [cos, sin] = [Math.cos(VIEW.rot), Math.sin(VIEW.rot)];
  const grid = { k, rot: VIEW.rot, x: VIEW.at[0] - k * (spot.x * cos - spot.y * sin), y: VIEW.at[1] - k * (spot.x * sin + spot.y * cos) };
  drawersAbove(ctx, { house: 'strange', ...grid, light: (row, i) => (row === ROOM.row && i === ROOM.i ? 0.2 + 0.8 * pull : 0.06), over: (c) => {
    const reach = come(t, s.w('place') - 0.25, 0.5);
    const lost = Math.max(0, t - s.w('new') + 0.1);
    const [hx, hy] = [spot.x + 210 + 260 * (1 - reach) + 20 * Math.sin(7 * lost), spot.y + 118 + 160 * (1 - reach) + 15 * Math.sin(5 * lost)];
    const pose = blendTop('rest', 'open', 0.5 + 0.5 * Math.sin(8 * lost));
    const tangle = Array.from({ length: 40 }, (_, i) => { const a = i * 0.24; return [spot.x - 40 - 62 * Math.sin(a * 0.9) * (1 + i / 60), spot.y + 44 * Math.cos(a * 1.5) + 0.6 * i]; });
    if (lost > 0) trail(c, tangle, { to: lin(0, 0.7, lost), w: 7, alpha: 0.9 });
    handShade(c, hx + 24, hy + 40, 0.86, { pose: 'open', angle: -2.72, arm: 900, alpha: 0.5 });
    handT(c, hx, hy, 0.86, { who: SHELL.flame, pose, angle: -2.72, lamp: [500, -900], arm: 1200, armR: [33, 74], glow: 0.55 + 0.4 * Math.sin(9 * lost) });
  } });
  shade(ctx);
  list(ctx, t, 1, s);
}
/** The next picture is pulled in like a drawer, its front first. from 1 = from the right, −1 = from the left */
const pulledIn = (from, colour, i) => (next) => ({
  k: 'fn', lead: 0.34, dur: 0.66,
  fn(ctx, u, before, after, t, s) {
    slide(ctx, u, quietly(before), quietly(after), from, colour);
    list(ctx, t, i, s, { go: lin(0, 0.62, u) });
    if (u > 0.4) list(ctx, t, i + 1, next.s, { only: true });
  },
});
function slide(ctx, u, before, after, from, colour) {
  const go = u < 1 ? s2(u) * 1.03 - 0.03 * s2(lin(0.8, 1, u)) : 1;
  const way = 2140 * (1 - go);
  ctx.save();
  ctx.translate(-from * 420 * go, 0);
  before(ctx);
  ctx.restore();
  const left = from * way;
  ctx.save();
  ctx.beginPath();
  ctx.rect(left - (from < 0 ? 100 : 0), -120, 2100, 1320);
  ctx.translate(left, 0);
  ctx.clip();
  after(ctx);
  ctx.restore();
  if (go >= 1) return;
  const edge = from > 0 ? left - 100 : left + 1940;
  form(ctx, plank(from > 0 ? edge - 130 : edge + 80, -120, 140, 1320), null, sh(from > 0 ? edge + 10 : edge + 70, 0, from > 0 ? edge - 130 : edge + 210, 0, '#04061c', 0.8));
  part(ctx, plank(edge, -140, 110, 1360), colour, [edge - 400, -300], { edge: 0.12 });
  part(ctx, capsule([edge + 55, 430], [edge + 55, 650], 20), GOLD, [edge - 400, -300], { edge: 0.2 });
}
const FRONT = matter('#3d49a0', '#e0b0a0', '#141a56', '#ffe0b8');

// ── 10.10: nobody steers ──
const REMOTE = { x: 1310, y: 400, w: 1120, angle: -0.16 };
const board = () => art('s10 board', 2160, 1300, (c) => {
  c.drawImage(plate(2160, 1300, (x, y) => clamp(1 - Math.hypot((x - 1500) / 1500, (y - 260) / 1050)) ** 1.1, [[0, '#120e3c'], [0.35, '#3a2359'], [0.7, '#8d5560'], [1, '#e8a878']], { grain: 0.25 }), 0, 0);
  const random = prng(1010);
  for (let i = 0; i < 6; i++) { form(c, plank(0, 60 + i * 226, 2160, 5), rgba('#120c34', 0.7)); for (let k = 0; k < 7; k++) form(c, plank(random() * 1900, 80 + i * 226 + random() * 180, 160 + random() * 420, 2.5), rgba('#120c34', 0.28)); }
});
/** Where the two batteries lie: they jump out of the case and roll off across the wood */
function batteries(t, s) {
  const start = s.w('anyone') - 0.12;
  return [0, 1].map((i) => {
    const go = Math.max(0, t - start - 0.12 * i);
    const far = 640 * (1 - Math.exp(-1.7 * go)) + 60 * go;
    const from = [REMOTE.x + (i ? 40 : -30), REMOTE.y + (i ? 60 : -30)];
    const way = i ? 1.02 : 1.86;
    return { x: from[0] + Math.cos(way) * far, y: from[1] + Math.sin(way) * far * 0.86, w: 430, turn: far / 40, angle: way - Math.PI / 2 - 0.1 * i, out: go > 0 };
  });
}
function unsteered(ctx, t, s) {
  ctx.drawImage(board(), -120, -110);
  const all = batteries(t, s);
  remote(ctx, REMOTE.x, REMOTE.y + 6 * ring(t - s.w('anyone') + 0.12, 5, 8), REMOTE.w, { back: true, angle: REMOTE.angle, batteries: all[0].out ? 0 : 2, lamp: [700, -500] });
  shade(ctx);
  for (const { x, y, w, turn, angle, out } of all) {
    if (!out) continue;
    ctx.save();
    ctx.translate(x + 14, y + 26);
    ctx.rotate(angle);
    form(ctx, plank(-w / 2, -w * 0.12, w, w * 0.24, 24), rgba('#08082a', 0.55));
    ctx.restore();
    battery(ctx, x, y, w, { angle, turn, lamp: [700, -500] });
  }
  list(ctx, t, 2, s);
}

// ── 10.11 and 10.12: how long it keeps going ──
const DINING = 52 * PITCH; // the last place that is laid: about seven minutes
const LAST = DINING - PITCH / 2;
const RUNG = LAST - 9.2; // here the clock starts
const RIM = -0.33; // it rolls along the edge of the cloth
const BIG = 0.3; // its width in metres
const NOTE = { u: RUNG + 0.95, v: 0.4, size: 1.22 }; // the card with the three checks
const starting = (s) => s.w('see') + 0.34;
const ending = (s) => s.w('minutes') - 0.02;
/** How far the clock is, in metres along the table: it gets going, then slower and slower, and stays lying where the places end */
function along(t, s) {
  const u = lin(starting(s), ending(s), t);
  return mix(RUNG, LAST + 0.02, 0.35 * s2(u) + 0.65 * (1 - (1 - u) ** 2.4) * s2(lin(0, 0.3, u)));
}
const ride = { h: 1.5, yh: 300, f: 1300 };
/** We stay with the card until it is read, then we go after the clock */
function rideEye(t, s) {
  const at = along(t, s);
  const start = { ...ride, at: [RUNG - 0.02, -1.95], yaw: 0.06 };
  const beside = { ...ride, at: [at - 0.05, -2.2], yaw: 0.34 };
  const halt = { ...ride, h: 1.46, yh: 270, at: [LAST - 0.5, -1.62], yaw: 0.74 };
  const off = come(t, starting(s) + 0.3, 0.9);
  const rest = s2(lin(s.w('today') - 0.3, ending(s) + 0.45, t));
  const view = eyeBetween(eyeBetween(start, beside, off), halt, rest);
  return { ...view, at: [view.at[0] + 0.12 * lin(ending(s), s.b, t), view.at[1]] };
}
const HALL = { wall: 3.1, high: 3.6 };
/** The dining room: a wall with tall windows, the moon in one of them */
function dining(ctx, S, from, to) {
  form(ctx, FULL, '#141a56', sh(0, 1100, 0, 300, '#0a0e36', 0.8));
  solid(ctx, S, [[from, 0, HALL.wall], [to, 0, HALL.wall], [to, HALL.high, HALL.wall], [from, HALL.high, HALL.wall]], '#232a78', sh(0, 700, 0, 60, '#4a4fae', 0.5));
  for (let x = Math.ceil(from / 2.4) * 2.4; x < to; x += 2.4) {
    solid(ctx, S, [[x, 0.9, HALL.wall], [x + 1.3, 0.9, HALL.wall], [x + 1.3, 3.2, HALL.wall], [x, 3.2, HALL.wall]], '#5f7ad8', sh(0, 640, 0, 60, '#b9c9ff', 0.6));
    for (const dx of [0, 0.62, 1.24]) solid(ctx, S, [[x + dx, 0.9, HALL.wall], [x + dx + 0.06, 0.9, HALL.wall], [x + dx + 0.06, 3.2, HALL.wall], [x + dx, 3.2, HALL.wall]], '#151b5c');
    for (const y of [0.88, 2.1, 3.16]) solid(ctx, S, [[x, y, HALL.wall], [x + 1.3, y, HALL.wall], [x + 1.3, y + 0.07, HALL.wall], [x, y + 0.07, HALL.wall]], '#151b5c');
  }
  solid(ctx, S, [[from, 0, HALL.wall], [to, 0, HALL.wall], [to, 0, -3], [from, 0, -3]], '#0f1446', sh(0, 1100, 0, 460, '#2f3a90', 0.6));
}
/** The tick as a shape, no letter of the fonts has one */
export const tick = (ctx, x, y, size, colour) => form(ctx, [[-0.5, 0.02], [-0.34, -0.14], [-0.12, 0.1], [0.4, -0.5], [0.56, -0.36], [-0.1, 0.42]].map(([px, py]) => [x + px * size, y + py * size]), colour);
const clockAt = (T, t, s) => { const u = along(t, s); return [...T.spot(u, RIM), BIG * T.k(u, RIM)]; };
const rideTable = (S) => tableOn(S, { at: [0, 0], length: DINING + 26, width: 0.96, lamp: [LAST - 1, 3.2, -1.2] });
const noteAt = (T) => [...T.spot(NOTE.u, NOTE.v), NOTE.size * T.k(NOTE.u, NOTE.v)];
const NOTED = (i) => [-46, -12 + i * 16.4, 10]; // a row on the card, in its own hundredths
/** What the card says: the three checks, and one tick after the other. While they still fly here it is empty */
const passed = (t, s) => (c) => CHECKS.forEach((_, i) => {
  lines(c, i, inRow(c, i, NOTED(i)), { gold: CLAY, color: P.ink });
  const start = s.w('passes') + 0.04 + 0.1 * i;
  const shown = bk(lin(start, start + 0.2, t));
  if (shown > 0) tick(c, 42, -15 + i * 16.4, 10 * shown, '#1f8a72');
});
/** What the card at the end of the ride says */
const today = (c) => {
  label(c, 'TODAY', 0, -9, { size: 15, align: 'center', color: CLAY });
  label(c, 'MINUTES', 0, 18, { size: 26, align: 'center', color: P.ink });
};
function keepsGoing(ctx, t, s) {
  const view = rideEye(t, s);
  const S = eye(view);
  dining(ctx, S, view.at[0] - 6, view.at[0] + 26);
  const T = rideTable(S);
  cloth(ctx, T, { light: LINEN.hall, sway: t, legs: '#0b0f3a', hem: 0.36 });
  const now = along(t, s);
  // the clock takes its light along, the rest of the table lies in the dark
  ctx.save();
  ctx.beginPath();
  [[T.from, -0.48], [T.to, -0.48], [T.to, 0.48], [T.from, 0.48]].map((at) => T.spot(...at)).forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.clip();
  form(ctx, FULL, rgba('#0d1148', 0.45));
  ctx.translate(...T.spot(now, 0));
  ctx.scale(1, 0.36);
  form(ctx, oval([0, 0], 1.5 * T.k(now)), null, orb(0, 0, 1.5 * T.k(now), '#ffbf78', 0.95, 0.9));
  ctx.restore();
  places(T, Math.round(LAST / PITCH + 0.5), (i, u) => {
    if (Math.abs(u - NOTE.u) < 0.68 * NOTE.size) return; // the card stands here
    const gone = now - u; // the clock is past it: the plate is lit and trembles for a moment
    place(ctx, T, u, { light: gone > 0 ? 'dusk' : 'hall', v: 0.1, roll: gone > 0 ? 0.05 * Math.sin(24 * gone) * Math.exp(-3 * gone) : 0, full: T.k(u) > 170 });
  });
  const [nx, ny, size] = noteAt(T);
  if (nx > -size) card(ctx, nx, ny, size, { lamp: [900, -200], text: quiet ? null : passed(t, s) });
  cardFalls(ctx, T, LAST + 0.78, 0, t, ending(s) + 0.02, { size: 0.82, lamp: [900, -300], text: today });
  const [x, y, w] = clockAt(T, t, s);
  const wobble = 0.16 * ring(t - ending(s), 1.6, 2.6);
  form(ctx, oval([x - 0.04 * w, y + 0.02 * w], 0.6 * w, 0.13 * w), rgba('#070a26', 0.6));
  halo(ctx, x, y - 0.4 * w, 1.5 * w, P.g2, 0.45, { grain: 0.35 });
  tomato(ctx, x, y, w, { turn: 7 * lin(RUNG, LAST, now), roll: ((now - LAST) * 2) / BIG + wobble, lamp: [900, -300] });
}
/** Where the clock lies at the end, for the rise over it: [x, y, r] */
export const clockSpot = (t, s) => { const [x, y, w] = clockAt(rideTable(eye(rideEye(t, s))), t, s); return [x, y - 0.42 * w, 0.5 * w]; };
/** The end of a battery that turns while it comes at us: what the clock is until we see the clock */
function rollingEnd(ctx, [x, y, r], turn, a) {
  if (a <= 0) return;
  ctx.save();
  ctx.globalAlpha *= a;
  ctx.translate(x, y);
  ctx.rotate(turn);
  part(ctx, oval([0, 0], r), GOLD, [-600, -700], { edge: 0.06, wrap: 0.4 });
  part(ctx, oval([0, 0], r * 0.72), PUDDING, [-600, -700], { edge: 0.05 });
  ctx.restore();
}
/** 10.10 to 10.11: a battery rolls on and is the clock, the list flies onto its card */
const batteryToClock = (next) => ({
  k: 'fn', lead: 0.52, dur: 0.82,
  fn(ctx, u, before, after, t, s) {
    const { x, y, w, angle } = batteries(t, s)[0]; // its golden end
    const clock = clockSpot(t, next.s);
    let seen = clock; // where the clock is while the new picture flies
    flight(ctx, u, quietly(before), quietly(after), {
      a: [x + 0.3 * w * Math.cos(angle), y + 0.3 * w * Math.sin(angle), 52], b: clock, m: [860, 600, 300],
      carrier(c, spot, v) {
        if (v >= 0.5) seen = spot;
        rollingEnd(c, spot, -6 * (1 - v), lin(0.05, 0.22, v) * (1 - lin(0.82, 0.96, v)));
      },
    });
    // the card moves with the new picture, and the rows fly after it
    const [nx, ny, size] = noteAt(rideTable(eye(rideEye(t, next.s))));
    const k = seen[2] / clock[2];
    const goal = (i) => {
      const [gx, gy, own] = NOTED(i).map((share) => (share * size) / 100);
      return [seen[0] + k * (nx + gx - clock[0]), seen[1] + k * (ny - 0.28 * size + gy - clock[1]), k * own];
    };
    list(ctx, t, 2, s, { go: lin(0.3, 0.8, u), goal });
  },
});

export default (T, ontoTheLand) => [
  { id: '10.07', draw: pinching, out: intoTheApple },
  { id: '10.08', draw: oneTake, out: pulledIn(1, FRONT, 0) },
  { id: '10.09', draw: newPlace, out: pulledIn(-1, matter('#7a4a58', '#ffb878', '#33204f', '#ffe6b8'), 1) },
  { id: '10.10', draw: unsteered, out: batteryToClock },
  { id: '10.11', draw: keepsGoing, out: ontoTheLand },
];
