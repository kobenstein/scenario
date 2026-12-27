// S.01 and S.02 · Your kitchen table in the evening. The lamp hangs where the light came from before the break. Over your phone small planes circle and wait for you.
// One of them wants to land. You blow it up again, and behind it it pulls what you do with it every time: MARK AS UNREAD.
import { circlePts, clamp, form, glide, H, halo, limb, lin, mix, orb, P, prng, rgba, rrPts, s2, scaled, sh, unit, W, xo } from '../../../../bausatz/index.mjs';
import { personS } from '../../../../bausatz/person-side.mjs';
import { POSE } from '../../../../bausatz/hands.mjs';
import { lookAt, outline, place } from './eye.mjs';
import { CAST } from './people.mjs';
import { plane } from './plane.mjs';
import { onBody } from './s1_teile.mjs';
import { along, flowing } from './s2_tape.mjs';
import { fullArm } from './s3_teile.mjs';
import { drawnBus, SHEET } from './s6_bus.mjs';
import { coneOfLight, typeOn, wayOf } from './s6_teile.mjs';

const RAD = Math.PI / 180;
const LENS = 1500;
/** The small world on the table, in metres: radius of the light, height of the lamp and half its mouth, so that they lie exactly where the light of 5.37 lay */
const SPOT = 0.3;
const LAMP = { y: 0.4536, r: 0.0338 };
const PHONE = { long: 0.136, wide: 0.069, thick: 0.013, turn: -0.12 };
const RING = { r: 0.212, y: 0.108, speed: 0.62 };
const TOY = 0.00305; // metres of the kitchen per metre of a plane
const COUNT = 6;
const MAIL = 0; // the one with the golden dot

export function kitchenPlan(s) {
  const mark = s.w('marking');
  return {
    start: s.a, waits: s.w('twenty') - 0.55, tokyo: s.w('tokyo'), leaves: s.r('S.02') - 0.34, comes: s.w('email') - 0.4, lands: mark - 0.4,
    blows: mark - 0.16, unread: s.w('unread'), away: s.r('S.03') - 0.2, end: s.r('S.03') + 1,
  };
}

/** The camera goes up from the edge of the table until it looks down on the phone. In the first frame the light lies as it lay in 5.37: lamp at (960, 90), spot round (960, 800), 430 × 120 */
function camera(t, p) {
  const high = glide(t, [[p.start, 16.2], [p.waits, 39], [p.comes, 43.5], [p.end, 40]]) * RAD;
  const k = glide(t, [[p.start, SPOT * 1433 / SPOT], [p.waits + 0.2, 1960], [p.comes, 2080], [p.end, 1900]]);
  const [x, y] = [glide(t, [[p.start, 960], [p.waits + 0.2, 960], [p.comes, 900], [p.blows + 0.2, 742], [p.end, 730]]), glide(t, [[p.start, 800], [p.waits, 604], [p.comes, 590], [p.end, 640]])];
  const round = glide(t, [[p.start, 0], [p.waits, -0.1], [p.comes, -0.03], [p.end, 0.1]]);
  const far = LENS / k;
  return lookAt([-far * Math.cos(high) * Math.sin(round), far * Math.sin(high), -far * Math.cos(high) * Math.cos(round)], [0, 0, 0], { f: LENS, cx: x, cy: y, near: 0.02 });
}

const onTable = (see) => (x, z, y = 0) => see([x, y, z]);
/** Where a sheet of paper lies on the table, as a transform: units of a millimetre round its middle, x to the right, y towards us */
function sheetAt(see, [x, z], turn) {
  const e = 0.02;
  const [o, a, b] = [see([x, 0.001, z]), see([x + e * Math.cos(turn), 0.001, z - e * Math.sin(turn)]), see([x - e * Math.sin(turn), 0.001, z - e * Math.cos(turn)])];
  return [...[a[0] - o[0], a[1] - o[1], b[0] - o[0], b[1] - o[1]].map((value) => value / (1000 * e)), o[0], o[1]];
}
/** The drawing of the bus: its place on the table, and how large it is there */
const DRAWN = { at: [-0.3, 0.172], turn: 0.2, wide: 0.216 };
const MM = (1000 * DRAWN.wide) / SHEET.w;
/** The transform that lays the drawing on the table, in the measure of the real bus */
function drawingAt(see) {
  const [a, b, c, d, e, f] = sheetAt(see, DRAWN.at, DRAWN.turn);
  const [mx, my] = [SHEET.x + SHEET.w / 2, SHEET.y + SHEET.h / 2];
  return [a * MM, b * MM, c * MM, d * MM, e - (a * mx + c * my) * MM, f - (b * mx + d * my) * MM];
}
/** The same for the way into S.03 */
export const drawingInKitchen = (t, s) => drawingAt(camera(t, kitchenPlan(s)));

// ── the room ──
const WALL = 1.3;
function room(ctx, see) {
  const put = (points) => points.map((point) => see(point));
  ctx.fillStyle = '#191544';
  ctx.fillRect(-60, -60, W + 120, H + 120);
  const wall = put([[-2.4, 1.9, WALL], [2.4, 1.9, WALL], [2.4, -0.5, WALL], [-2.4, -0.5, WALL]]);
  const [lx, ly, lk] = see([0, 0.42, WALL]);
  form(ctx, wall, '#2a2160', sh(0, ly - 1.5 * lk, 0, ly - 0.1 * lk, '#0e0d34', 0.9), orb(lx, ly + 0.05 * lk, 1.15 * lk, '#7a4a78', 0.75));
  // a window, the last light of the evening behind it
  const [x0, x1, y0, y1] = [-1.24, -0.5, 0.2, 0.98];
  form(ctx, put([[x0 - 0.05, y1 + 0.05, WALL - 0.01], [x1 + 0.05, y1 + 0.05, WALL - 0.01], [x1 + 0.05, y0 - 0.07, WALL - 0.01], [x0 - 0.05, y0 - 0.07, WALL - 0.01]]), '#4b3f92', sh(see([x1, 0, WALL])[0] + 30, 0, see([x0, 0, WALL])[0], 0, '#6d5bb4', 0.6));
  const pane = put([[x0, y1, WALL], [x1, y1, WALL], [x1, y0, WALL], [x0, y0, WALL]]);
  form(ctx, pane, '#1a2468', sh(0, pane[3][1] + 8, 0, mix(pane[3][1], pane[0][1], 0.62), '#e98f6d', 0.95), sh(0, pane[3][1] + 2, 0, mix(pane[3][1], pane[0][1], 0.3), '#ffc98c', 0.7));
  const roofs = [[-1.24, 0.33], [-1.1, 0.33], [-1.02, 0.42], [-0.94, 0.33], [-0.8, 0.33], [-0.8, 0.39], [-0.66, 0.39], [-0.58, 0.31], [-0.5, 0.31]];
  form(ctx, [...put(roofs.map(([x, y]) => [x, y, WALL])), pane[2], pane[3]], '#2b2468');
  for (const [a, b] of [[[-0.885, y1, WALL], [-0.855, y0, WALL]], [[x0, 0.63, WALL], [x1, 0.6, WALL]]]) form(ctx, put([a, [b[0], a[1], WALL], b, [a[0], b[1], WALL]]), '#4b3f92');
  // the fridge with a drawing on it
  const F = 1.12;
  const fridge = put([[0.72, 1.35, F], [1.46, 1.35, F], [1.46, -0.5, F], [0.72, -0.5, F]]);
  form(ctx, fridge, '#3d3384', sh(fridge[1][0] + 40, 0, mix(fridge[1][0], fridge[0][0], 0.75), 0, '#141038', 0.95), sh(fridge[0][0] - 10, 0, mix(fridge[0][0], fridge[1][0], 0.16), 0, '#c98a78', 0.75));
  form(ctx, put([[0.72, 0.8, F], [1.46, 0.8, F], [1.46, 0.785, F], [0.72, 0.785, F]]), '#1a1546');
  form(ctx, put([[0.79, 0.76, F], [0.815, 0.76, F], [0.815, 0.44, F], [0.79, 0.44, F]]), '#8d7cc4', sh(0, fridge[2][1], 0, fridge[0][1], '#5b4f9e', 0.6));
  const sheet = put([[0.93, 0.7, F], [1.2, 0.72, F], [1.21, 0.5, F], [0.94, 0.48, F]]);
  form(ctx, sheet, '#d9cde6', sh(sheet[1][0], sheet[2][1], sheet[0][0], sheet[0][1], '#7d6fae', 0.75));
  const sun = see([1.14, 0.655, F]);
  form(ctx, circlePts(sun[0], sun[1], 0.026 * sun[2], 20), '#e8a94c');
  form(ctx, put([[0.98, 0.55, F], [0.98, 0.6, F], [1.02, 0.64, F], [1.06, 0.6, F], [1.06, 0.55, F]]), '#5a78c8');
  // two chairs on the other side of the table
  for (const side of [-1, 1]) {
    const x = side * 0.47;
    const C = 0.66;
    for (const post of [-0.13, 0.13]) form(ctx, put([[x + post - 0.014, 0.27, C], [x + post + 0.014, 0.27, C], [x + post + 0.014, -0.3, C], [x + post - 0.014, -0.3, C]]), '#140f36', sh(see([x + post - side * 0.03, 0, C])[0], 0, see([x + post + side * 0.01, 0, C])[0], 0, '#a8636a', 0.8));
    for (const [low, high] of [[0.19, 0.29], [0.06, 0.12]]) {
      const rail = put([[x - 0.15, high, C], [x, high + 0.02, C], [x + 0.15, high, C], [x + 0.15, low, C], [x, low + 0.02, C], [x - 0.15, low, C]]);
      form(ctx, rail, '#1a1442', sh(see([x - side * 0.19, 0, C])[0], 0, see([x + side * 0.02, 0, C])[0], 0, '#b56e6a', 0.85));
    }
  }
}

// ── the table and what lies on it ──
const TABLE = { far: 0.54, near: -1.05, half: 1.25 };
const PLANK = 0.165;
function table(ctx, see) {
  const put = onTable(see);
  const near = Math.max(TABLE.near, -Math.hypot(see.at[0], see.at[2]) + 0.12);
  const top = [put(-TABLE.half, TABLE.far), put(TABLE.half, TABLE.far), put(TABLE.half, near), put(-TABLE.half, near)];
  const [cx, cy, k] = put(0, 0);
  const squash = Math.abs(see([0, 0, -0.1])[1] - see([0, 0, 0.1])[1]) / (0.2 * k);
  const lines = (tone, wide) => {
    for (let i = -8; i <= 8; i++) form(ctx, [put((i + 0.5) * PLANK - wide, TABLE.far), put((i + 0.5) * PLANK + wide, TABLE.far), put((i + 0.5) * PLANK + wide, near), put((i + 0.5) * PLANK - wide, near)], tone);
    const random = prng(61);
    for (let i = -8; i <= 7; i++) for (let n = 0; n < 3; n++) { // grain of the wood
      const [x, z, long] = [(i + 0.5 + 0.15 + 0.7 * random()) * PLANK, mix(near + 0.1, TABLE.far - 0.3, random()), 0.12 + 0.2 * random()];
      form(ctx, [put(x, z), put(x + 0.0022, z + long / 2), put(x, z + long), put(x - 0.0022, z + long / 2)], tone);
    }
  };
  form(ctx, top, '#2b1c4c', sh(0, top[0][1] - 4, 0, top[0][1] + 170, '#1a1240', 0.9), sh(0, H + 60, 0, H - 300, '#120d34', 0.9));
  form(ctx, [put(-TABLE.half, TABLE.far), put(TABLE.half, TABLE.far), put(TABLE.half, TABLE.far - 0.008), put(-TABLE.half, TABLE.far - 0.008)], '#a8635c');
  lines('#140d36', 0.0022);
  halo(ctx, cx, cy, 2.1 * SPOT * k, '#c4622e', 0.75, { flat: squash });
  // the light itself: a hard round edge like that of your lamp at night
  const rim = Array.from({ length: 96 }, (_, i) => put(SPOT * Math.cos((i / 48) * Math.PI), SPOT * Math.sin((i / 48) * Math.PI)));
  form(ctx, rim, '#c4722f', (c) => {
    c.save();
    c.translate(cx, cy);
    c.scale(1, squash);
    orb(0, 0, 1.2 * SPOT * k, '#f2b45a', 1, 0.8)(c);
    orb(0, 0, 0.72 * SPOT * k, '#ffe0a0', 0.9, 1)(c);
    c.restore();
  }, () => lines(rgba('#7a3517', 0.55), 0.0016));
  ctx.save();
  ctx.strokeStyle = rgba('#ffedb8', 0.75);
  ctx.lineWidth = 3;
  ctx.beginPath();
  rim.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.closePath();
  ctx.stroke();
  ctx.restore();
  return { cx, cy, k, squash };
}

/** A round thing that stands on the table: rings = [[height, radius], …] from below */
const turned = (see, [x, z], rings, count = 40) => rings.map(([y, r]) => Array.from({ length: count }, (_, i) => see([x + r * Math.cos((i / count) * 2 * Math.PI), y, z + r * Math.sin((i / count) * 2 * Math.PI)])));
/** Your coffee, at the edge of the light. wind 0..1 = your breath bends its steam */
function coffee(ctx, see, t, [x, z], wind) {
  const [foot, middle, upper] = turned(see, [x, z], [[0, 0.031], [0.03, 0.036], [0.066, 0.036]]);
  const inner = turned(see, [x, z], [[0.066, 0.031]])[0];
  const drink = turned(see, [x, z], [[0.056, 0.03]])[0];
  const long = Math.hypot(x, z);
  const [ux, uz] = [x / long, z / long]; // its shadow runs away from the lamp
  const cast = turned(see, [x, z], [[0.0005, 0.033]])[0];
  const end = turned(see, [x + 0.075 * ux, z + 0.075 * uz], [[0.0005, 0.036]])[0];
  form(ctx, outline([...cast, ...end]), rgba('#2a1030', 0.6));
  const [hx, hy, hk] = see([x + 0.05, 0.036, z + 0.01]);
  ctx.save();
  ctx.strokeStyle = '#b8a3cf';
  ctx.lineWidth = 0.011 * hk;
  ctx.beginPath();
  ctx.ellipse(hx - 0.008 * hk, hy, 0.019 * hk, 0.017 * hk, 0, -1.9, 1.7);
  ctx.stroke();
  ctx.restore();
  const body = outline([...foot, ...middle, ...upper]);
  const [left, right] = [Math.min(...body.map(([px]) => px)), Math.max(...body.map(([px]) => px))];
  form(ctx, body, '#e9dff0', sh(right + 6, 0, mix(right, left, 0.8), 0, '#6f5b9e', 0.95), sh(left - 4, 0, mix(left, right, 0.3), 0, '#fff4d8', 0.9));
  form(ctx, upper, '#fff3da');
  form(ctx, inner, '#8a5a6e', sh(0, Math.min(...inner.map(([, y]) => y)), 0, Math.max(...inner.map(([, y]) => y)), '#3a1d2e', 0.8));
  ctx.save();
  ctx.beginPath();
  inner.forEach(([px, py], i) => (i ? ctx.lineTo(px, py) : ctx.moveTo(px, py)));
  ctx.clip();
  form(ctx, drink, '#4a2418', sh(right, 0, left, 0, '#8a4a28', 0.8));
  ctx.restore();
  const [sx, sy, sk] = see([x, 0.07, z]);
  for (const side of [-1, 0, 1]) {
    const line = Array.from({ length: 9 }, (_, i) => {
      const up = i / 8;
      return [sx + side * 0.012 * sk + (0.004 + 0.011 * up) * sk * Math.sin(4.4 * up - 2.1 * t + 1.7 * side) - 0.17 * wind * up ** 1.2 * sk, sy - (0.1 - 0.05 * wind + 0.016 * side) * up * sk];
    });
    const top = line.at(-1);
    form(ctx, limb(line, [0.0008, 0.0026, 0.0036, 0.0036, 0.0028, 0.0008].map((r) => r * sk), 36), null, sh(sx, mix(sy, top[1], 0.12), mix(sx, top[0], 0.98), mix(sy, top[1], 1.02), '#ffe9cc', 0.55, 1.4));
  }
}
/** What else lies on an evening table: the bus that your first grader has drawn, crayons, the post of the week */
function things(ctx, see, t, wind) {
  const put = onTable(see);
  const lies = ([x, z], turn, w, h, more = 0) => { // its edge and its shadow
    const corner = (sx, sz, grow) => put(x + (sx * (w / 2 + grow)) * Math.cos(turn) + sz * (h / 2 + grow) * Math.sin(turn) + more * x, z - (sx * (w / 2 + grow)) * Math.sin(turn) + sz * (h / 2 + grow) * Math.cos(turn) + more * z);
    return [corner(-1, 1, 0), corner(1, 1, 0), corner(1, -1, 0), corner(-1, -1, 0)];
  };
  const bus = [DRAWN.at, DRAWN.turn, DRAWN.wide, (DRAWN.wide * SHEET.h) / SHEET.w];
  form(ctx, lies(...bus, 0.03), rgba('#120a30', 0.5));
  scaled(ctx, 0, 0, 1, (c) => {
    c.transform(...drawingAt(see));
    drawnBus(c, unit() > 1.4);
  });
  const [farLeft, , nearRight] = lies(...bus);
  form(ctx, lies(...bus), null, sh(farLeft[0] - 0.1 * (nearRight[0] - farLeft[0]), farLeft[1], mix(farLeft[0], nearRight[0], 0.62), mix(farLeft[1], nearRight[1], 0.5), '#33205c', 0.8));
  for (const [x, z, turn, tone, light] of [[-0.302, 0.052, 0.72, '#3f7fc4', '#a9d8ff'], [-0.352, 0.03, 0.28, '#3f9a74', '#b8f0cf'], [-0.262, 0.012, -0.35, '#d98a3c', '#ffe0a0']]) {
    const [a, b] = [put(x - 0.034 * Math.cos(turn), z - 0.034 * Math.sin(turn)), put(x + 0.034 * Math.cos(turn), z + 0.034 * Math.sin(turn))];
    const r = 0.0052 * a[2];
    form(ctx, limb([[a[0] - 0.8 * r, a[1] + r], [b[0] - 0.8 * r, b[1] + r]], [r, r], 6), rgba('#120a30', 0.5));
    form(ctx, limb([a, b].map(([px, py]) => [px, py]), [r, r], 6), tone, sh(0, Math.min(a[1], b[1]) - r, 0, Math.max(a[1], b[1]), light, 0.7));
  }
  for (const [x, z, turn, tone] of [[0.4, 0.2, -0.32, '#c9b6da'], [0.415, 0.185, -0.12, '#efe3d8']]) {
    form(ctx, lies([x, z], turn, 0.2, 0.115, 0.03), rgba('#120a30', 0.55));
    const [a, b, c, d] = lies([x, z], turn, 0.2, 0.115);
    form(ctx, [a, b, c, d], tone, sh(b[0] + 20, 0, a[0] + 0.25 * (b[0] - a[0]), 0, '#3a2768', 0.95));
    const m = [mix(d[0], b[0], 0.5), mix(d[1], b[1], 0.5) + 0.1 * (d[1] - a[1])];
    for (const [from, to] of [[a, m], [b, m]]) form(ctx, limb([[from[0], from[1]], m], [1.6, 1.6], 4), rgba('#54408a', 0.8), !to);
  }
  coffee(ctx, see, t, [0.355, -0.135], wind);
}

/** The lamp: a small bell on a cable, and the light under it */
function lamp(ctx, see) {
  const [mouth, waist, neck] = turned(see, [0, 0], [[LAMP.y, 1.32 * LAMP.r], [LAMP.y + 0.034, 1.02 * LAMP.r], [LAMP.y + 0.06, 0.32 * LAMP.r]]);
  const bulb = turned(see, [0, 0], [[LAMP.y, LAMP.r]])[0];
  const body = outline([...mouth, ...waist, ...neck]);
  const [x, y, k] = see([0, LAMP.y, 0]);
  if (y < -260) return;
  const [cx, cy] = see([0, LAMP.y + 0.055, 0]);
  form(ctx, limb([[cx, cy], [cx, cy - 900]], [0.0035 * k, 0.0035 * k], 4), '#0f0c30');
  form(ctx, body, '#3b2f7c', sh(x + 1.4 * LAMP.r * k, 0, x - 0.4 * LAMP.r * k, 0, '#15103c', 0.95), sh(0, y + 6, 0, y - 0.03 * k, '#e08a4c', 0.8));
  form(ctx, bulb, '#fff6d8');
  halo(ctx, x, y, 0.16 * k, '#ffd88c', 0.9, { grain: 0.2 });
}
function beam(ctx, see) {
  const edge = Array.from({ length: 64 }, (_, i) => see([SPOT * Math.cos((i / 32) * Math.PI), 0, SPOT * Math.sin((i / 32) * Math.PI)]));
  const [left, right] = [edge.reduce((a, b) => (b[0] < a[0] ? b : a)), edge.reduce((a, b) => (b[0] > a[0] ? b : a))];
  const [a, b] = [see([-LAMP.r, LAMP.y, 0]), see([LAMP.r, LAMP.y, 0])];
  coneOfLight(ctx, [a, b], [right, left], '#ffcf85', 0.92);
}

/** Your phone. words = [line, line], there(i) 0..1 = how much of line i stands on it */
function phone(ctx, see, { words = [], there = () => 0, strip = 0 }) {
  const { long, wide, thick, turn } = PHONE;
  const on = (a, b, y = thick) => see([a * Math.cos(turn) - b * Math.sin(turn), y, a * Math.sin(turn) + b * Math.cos(turn)]);
  const shape = (inset, y) => rrPts(-long + inset, -wide + inset, 2 * (long - inset), 2 * (wide - inset), 0.02 - 0.6 * inset, 64).map(([a, b]) => on(a, b, y));
  const [foot, top, screen] = [shape(0, 0), shape(0, thick), shape(0.0065, thick)];
  const [x, y, k] = on(0, 0);
  form(ctx, foot.map(([px, py]) => [px, py + 0.006 * k]), rgba('#4a1d1a', 0.7));
  form(ctx, outline([...foot, ...top]), '#1b1c56', sh(0, Math.max(...foot.map(([, py]) => py)), 0, y, '#0a0b30', 0.8));
  form(ctx, top, '#2a2c74', sh(top[0][0], Math.min(...top.map(([, py]) => py)) - 4, x, y, '#d6c9ff', 0.7));
  form(ctx, screen, '#0e1748', orb(x, y, 1.1 * long * k, '#1f3f96', 0.9));
  halo(ctx, x, y, 1.7 * long * k, P.c2, 0.3, { flat: 0.55, grain: 0.15 });
  if (strip > 0) { // when somebody comes in, it is a small runway
    ctx.save();
    ctx.globalAlpha *= strip;
    for (let i = -4; i <= 4; i++) form(ctx, [[-0.008, -0.0028], [0.008, -0.0028], [0.008, 0.0028], [-0.008, 0.0028]].map(([a, b]) => on(a + 0.026 * i, b)), '#dff3ff');
    for (const side of [-1, 1]) for (let i = -5; i <= 5; i++) { const [px, py] = on(0.023 * i, side * 0.05); form(ctx, circlePts(px, py, 0.0026 * k, 12), P.c1); }
    ctx.restore();
  }
  words.forEach((word, i) => {
    const share = there(i);
    if (share <= 0) return;
    const base = i === 0 ? 0.0055 : -0.0465;
    typeOn(ctx, (s, v) => on(s, base + v), word, { size: 0.066, color: '#e9fbff', there: (n) => clamp(share * 1.6 - 0.06 * n), rise: 0.12 });
  });
}

// ── the planes ──
const FROM_ABOVE = [
  [[20, 0], [18, 1.9], [13, 3], [-11, 3], [-21, 0.4], [-21, -0.4], [-11, -3], [13, -3], [18, -1.9]],
  [[6.6, 2.3], [-4.4, 19.6], [-6.6, 19.6], [-4.4, 2.3]], [[-4.4, -2.3], [-6.6, -19.6], [-4.4, -19.6], [6.6, -2.3]],
  [[-15.6, 1], [-19.7, 7.4], [-21, 7.4], [-19.8, 0.7]], [[-19.8, -0.7], [-21, -7.4], [-19.7, -7.4], [-15.6, -1]],
];
/** The lamp throws their shadow on the table, larger than they are */
function shadowOnTable(ctx, see, where, alpha) {
  if (alpha <= 0) return;
  ctx.save();
  ctx.fillStyle = rgba('#3a1430', 0.58 * alpha);
  ctx.beginPath();
  for (const piece of FROM_ABOVE) {
    piece.forEach(([ahead, right], i) => {
      const [x, y, z] = where.put([ahead, 0, right]);
      const far = LAMP.y / Math.max(0.1, LAMP.y - Math.max(0, y));
      const [sx, sy] = see([x * far, 0.001, z * far]);
      if (i) ctx.lineTo(sx, sy); else ctx.moveTo(sx, sy);
    });
    ctx.closePath();
  }
  ctx.fill();
  ctx.restore();
}
/** On which place of the ring each one flies: the one with the dot comes round to your side just when it is its turn */
const flightAngle = (i, t, p) => -0.1 + RING.speed * (p.leaves - t) - 0.36 * s2(lin(p.blows + 0.1, p.blows + 1.9, t)) + (i / COUNT) * 2 * Math.PI;
function onRing(i, t, p) {
  const angle = flightAngle(i, t, p);
  const since = t - p.blows - 0.12 - 0.09 * (1 - Math.cos(angle)); // your breath also rocks the others, those next to you first
  const rocks = since > 0 ? Math.exp(-2.6 * since) * Math.min(1, 9 * since) : 0;
  const y = RING.y + 0.012 * Math.sin(1.3 * t + 2.1 * i) + 0.012 * rocks;
  return { at: [RING.r * Math.cos(angle), y, RING.r * Math.sin(angle)], heading: angle - Math.PI / 2, bank: 0.24 + 0.42 * rocks * Math.sin(11 * since), climb: 0.02 * Math.sin(1.1 * t + i) };
}
/** 0 → 1 with a given speed at the beginning and at the end */
const along3 = (u, m0, m1) => (m0 + m1 - 2) * u ** 3 + (3 - 2 * m0 - m1) * u ** 2 + m0 * u;
const bezier = (points, u) => points[0].map((_, axis) => (1 - u) ** 3 * points[0][axis] + 3 * u * (1 - u) ** 2 * points[1][axis] + 3 * u * u * (1 - u) * points[2][axis] + u ** 3 * points[3][axis]);
const DOWN = [-0.01, PHONE.thick + 3.2 * TOY, 0];
const HOLD = [-0.118, 0.2, 0.13];
/** The one with the golden dot: out of the ring in one bend, down on the phone, and with your breath up again */
function mail(t, p) {
  if (t <= p.leaves) return onRing(MAIL, t, p);
  const first = onRing(MAIL, p.leaves, p);
  const direction = (way) => ({ heading: Math.atan2(way[2], way[0]), climb: Math.atan2(way[1], Math.hypot(way[0], way[2])) });
  const landing = [first.at, first.at.map((value, i) => value + 0.12 * [Math.cos(first.heading), -0.12, Math.sin(first.heading)][i]), [DOWN[0] + 0.19, DOWN[1] + 0.052, DOWN[2] - 0.19 * Math.tan(-PHONE.turn)], DOWN];
  if (t < p.blows) {
    const time = lin(p.leaves, p.lands, t);
    const u = along3(time, 0.5, 0.3);
    const [here, next] = [bezier(landing, u), bezier(landing, Math.min(1, u + 0.02))];
    const last = s2(lin(0.86, 0.97, u));
    const { heading, climb } = direction(next.map((value, i) => value - here[i] + (i === 0 ? -1e-6 : 0)));
    const turned = heading > 0 ? heading - 2 * Math.PI : heading; // it turns to the right, from us to the left
    return { at: here, heading: mix(turned, PHONE.turn - Math.PI, last), climb: climb * 0.6 * (1 - last), bank: mix(0.24, 0.56, s2(lin(0, 0.3, u))) * (1 - s2(lin(0.42, 0.9, u))) };
  }
  const since = t - p.blows;
  const u = xo(lin(0, 0.95, since)) * 0.93 + 0.07 * lin(0, 1.6, since);
  const lifted = bezier([DOWN, [DOWN[0] - 0.05, DOWN[1] + 0.012, 0.004], [HOLD[0] + 0.1, HOLD[1] - 0.05, HOLD[2] - 0.05], HOLD], u);
  const gone = Math.max(0, t - p.away);
  const shake = Math.exp(-3.4 * since) * Math.min(1, since * 12);
  return {
    at: [lifted[0] - 0.5 * gone ** 2, lifted[1] + 0.005 * Math.sin(2.3 * t) + 0.1 * gone ** 2, lifted[2] + 0.1 * gone ** 2],
    heading: PHONE.turn - Math.PI + 0.12 * shake * Math.sin(19 * since) + 0.02 * s2(lin(0, 0.5, since)), climb: 0.3 * s2(lin(0, 0.12, since)) * (1 - s2(lin(0.1, 0.8, since))) + 0.05 * s2(lin(0, 0.6, since)) + 0.2 * shake * Math.sin(15 * since),
    bank: 0.05 * s2(lin(0, 0.6, since)) + 0.55 * shake * Math.sin(17 * since),
  };
}
const planeOf = (i, t, p) => place({ ...(i === MAIL ? mail(t, p) : onRing(i, t, p)), size: TOY });
/** A small plane from close by. Drawn at double size and laid down at half, so that its engines do not change their look on the way round */
function toy(ctx, see, where, options) {
  const twice = Object.assign((point) => { const [x, y, k, deep] = see(point); return [2 * x, 2 * y, 2 * k, deep]; }, see);
  scaled(ctx, 0, 0, 0.5, (c) => plane(c, twice, where, options));
}
/** The dot that says: not read yet. It goes out when the plane sits on the phone, and comes back with "unread" */
function dot(ctx, see, where, on) {
  if (on <= 0) return;
  const [x, y, k] = see(where.put([-1, 5.4, 0]));
  const r = 2.5 * k * where.size;
  halo(ctx, x, y, 5.4 * r, '#ffb84a', 0.85 * on, { grain: 0.25 });
  form(ctx, circlePts(x, y, r * (0.4 + 0.6 * on), 30), '#ffd05a', orb(x - 0.3 * r, y - 0.35 * r, 0.9 * r, '#fffbe2', 0.95));
}

const TEXT = 'MARK AS UNREAD';
const CLOTH = { long: 800, wide: 122, lines: 63 }; // lines = how long the two lines are that hold it behind the tail
/** The banner behind it unrolls as it flies up. It hangs in the air like cloth */
function banner(ctx, see, where, t, p) {
  const since = t - p.blows;
  if (since <= 0.06) return;
  const [tx, ty] = see(where.put([-21, 1.5, 0]));
  const long = CLOTH.long * s2(lin(0.08, 0.62, since));
  if (long < 12) return;
  const gone = Math.max(0, t - p.away);
  const cloth = Array.from({ length: 41 }, (_, i) => {
    const s = mix(CLOTH.lines, long + 70, i / 40);
    const free = Math.min(1, s / 300);
    return [tx + s * 0.985, ty + 0.115 * s + free * (15 * Math.sin(s / 118 - 5.2 * t) + 6 * Math.sin(s / 61 - 7.1 * t)) - 60 * gone * free];
  });
  const rows = along(cloth, CLOTH.wide);
  const upper = rows.map((row) => row.a);
  const lower = rows.map((row) => row.b);
  for (const [cx, cy] of [upper[0], lower[0]]) form(ctx, limb([[tx, ty], [cx, cy]], [1.6, 1.6], 4), '#f6e3b8');
  form(ctx, limb([upper[0], lower[0]].map(([x, y]) => [x, y]), [4, 4], 6), '#8f6126');
  form(ctx, [...upper, ...lower.toReversed()], '#f4e8cf');
  for (let i = 0; i < rows.length - 1; i++) { // where the cloth turns away from the lamp it is darker
    const tilt = clamp(0.5 + 2.6 * ((rows[i + 1].a[1] - rows[i].a[1]) / Math.max(1, rows[i + 1].a[0] - rows[i].a[0]) - 0.115));
    ctx.fillStyle = rgba('#8a6fb0', Math.round(26 * tilt) / 52);
    ctx.beginPath();
    for (const [x, y] of [rows[i].a, rows[i + 1].a, rows[i + 1].b, rows[i].b]) ctx.lineTo(x, y);
    ctx.fill();
  }
  const way = wayOf(cloth);
  typeOn(ctx, (s, v) => way(34 + s, v - 0.31 * 0.86 * CLOTH.wide), TEXT, { size: 0.86 * CLOTH.wide, align: 'left', color: '#241c5e', there: (i, u) => lin(0, 60, way.long - 40 - u * (CLOTH.long - 150)) });
}

// ── you ──
const YOU = { h: 2380, head: [1612, 428] };
function youBlow(ctx, t, p) {
  const comes = s2(lin(p.comes, p.lands + 0.02, t));
  if (comes <= 0) return;
  const push = s2(lin(p.blows - 0.16, p.blows + 0.1, t)) * (1 - s2(lin(p.blows + 0.5, p.blows + 1, t)));
  const back = s2(lin(p.blows - 0.45, p.blows - 0.12, t)) * (1 - push);
  const body = { t, sit: 1, bow: mix(0.16, 0.3, comes) - 0.03 * back + 0.045 * push, nod: -0.42 + 0.1 * push, look: CAST.you, hair: 'short', flip: true, l: 0.12, r: 1, shade: 0.72 };
  const k = YOU.h / 1000;
  const [hx, hy] = onBody([12, -922], body);
  const [x, y] = [mix(2560, YOU.head[0], comes) + 26 * back - 34 * push + hx * k, YOU.head[1] - 10 * push - hy * k];
  personS(ctx, x, y, YOU.h, { ...body, arms: 'none' });
  scaled(ctx, x, y, k, (c) => { // the arm that lies on the table
    const shoulder = onBody([-14, -748], body);
    fullArm(c, CAST.you, shoulder, [226, -372], { pose: POSE.rest, side: 'left', yaw: 112, pitch: 4, roll: 96 }, { bend: -1, elbow: [66, -430], size: 124, sun: [0.9, -0.5], shine: 1, shade: 0.75 });
  }, 0, true);
}
/** Your breath: a few long strokes from your lips to the phone */
function breath(ctx, t, p) {
  const since = t - p.blows;
  if (since < -0.04 || since > 0.85) return;
  const from = [1448, 566];
  for (let i = 0; i < 6; i++) {
    const start = -0.03 + 0.05 * i;
    const u = lin(start, start + 0.46, since);
    if (u <= 0 || u >= 1) continue;
    const spread = (i - 2.5) * 30;
    const line = flowing([from, [1290, 578 + 0.3 * spread], [1100, 606 + 0.75 * spread], [890, 600 + 1.5 * spread], [640, 520 + 2.3 * spread]], 60);
    const [head, tail] = [Math.min(1, 1.5 * u), Math.max(0, 1.5 * u - 0.5)];
    const part = line.slice(Math.floor(tail * 60), Math.max(Math.floor(tail * 60) + 4, Math.ceil(head * 60) + 1));
    ctx.save();
    ctx.globalAlpha *= 0.62 * Math.sin(Math.PI * u) ** 0.7;
    form(ctx, limb(part, [0.8, 5.5 - 0.4 * i, 0.8], 24), '#fff6e4');
    ctx.restore();
  }
}
/** A jar with crayons, dark and close to the lens. When the camera goes up it sinks out of the picture */
function jarBefore(ctx, see) {
  const [x, z] = [-0.292, -0.47];
  const [, foot, k] = see([x, 0, z]);
  const rim = turned(see, [x, z], [[0.088, 0.04]])[0];
  if (Math.min(...rim.map(([, y]) => y)) > H + 520) return;
  const lit = '#c0704a';
  [[-0.024, 0.01, 0.19, -0.03, '#1c2a6b'], [0.0, 0.016, 0.215, 0.016, '#173f4c'], [0.02, 0.006, 0.18, 0.05, '#4a2238'], [-0.006, -0.012, 0.166, -0.014, '#33205c']].forEach(([dx, dz, high, lean, tone]) => {
    const [a, b, tip] = [see([x + dx, 0.05, z + dz]), see([x + dx + 0.8 * lean, high - 0.022, z + dz]), see([x + dx + lean, high, z + dz])];
    const r = 0.0062 * a[2];
    form(ctx, limb([[a[0], a[1]], [b[0], b[1]]], [r, r], 6), tone, sh(b[0] + 1.5 * r, 0, b[0] - 0.2 * r, 0, lit, 0.8));
    form(ctx, [[b[0] - 0.8 * r, b[1], 1], [tip[0] - 0.24 * r, tip[1], 1], [tip[0] + 0.24 * r, tip[1], 1], [b[0] + 0.8 * r, b[1], 1]], tone, sh(b[0] + r, 0, b[0], 0, lit, 0.8));
  });
  const [low, high] = turned(see, [x, z], [[0, 0.036], [0.088, 0.04]]);
  const body = outline([...low, ...high]);
  const right = Math.max(...body.map(([px]) => px));
  form(ctx, body, '#100c30', sh(right + 4, 0, right - 0.034 * k, 0, '#a85f48', 0.85), sh(0, foot, 0, foot - 0.05 * k, '#0b0826', 0.7));
}

/** S.01 and S.02 */
export function kitchen(ctx, t, s) {
  const p = kitchenPlan(s);
  const see = camera(t, p);
  const wind = s2(lin(p.blows - 0.02, p.blows + 0.14, t)) * (1 - s2(lin(p.blows + 0.5, p.blows + 1.2, t)));
  room(ctx, see);
  table(ctx, see);
  things(ctx, see, t, wind);
  const leaves = 1 - s2(lin(p.leaves + 0.05, p.leaves + 0.4, t));
  phone(ctx, see, { words: ['WAITING', 'FOR YOU'], there: (i) => s2(lin(p.waits + 0.26 * i, p.waits + 0.26 * i + 0.34, t)) * leaves, strip: s2(lin(p.leaves + 0.4, p.leaves + 0.75, t)) });
  const flights = Array.from({ length: COUNT }, (_, i) => ({ i, where: planeOf(i, t, p) }));
  for (const { where } of flights) shadowOnTable(ctx, see, where, 1);
  beam(ctx, see);
  lamp(ctx, see);
  const far = ({ i, where }) => (i === MAIL && t > p.blows ? -1 : see(where.put([0, 0, 0]))[3]); // with its banner it flies above and in front of the others
  flights.sort((one, other) => far(other) - far(one));
  for (const { i, where } of flights) {
    if (i === MAIL) banner(ctx, see, where, t, p);
    toy(ctx, see, where, { t: 0.7 * t + i, lit: 0.6, bright: 0.12 });
    if (i === MAIL) dot(ctx, see, where, 1 - s2(lin(p.lands - 0.16, p.lands + 0.1, t)) * (1 - s2(lin(p.unread - 0.2, p.unread + 0.06, t))));
  }
  jarBefore(ctx, see);
  breath(ctx, t, p);
  youBlow(ctx, t, p);
}
