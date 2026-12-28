// What the two tables of 4.14 to 4.22 are made of, and the look at the work itself in 4.20: the camera comes down from the scale to the tables. There a robot sets down plates of laundry, and in front of him a page fills with code.
// The robots' table is always warm, the table of the chatbots always cool.
import { even, form, halo, lin, memo, mix, osc, P, plate, ring, s2, scaled, sh, type, W, widthOf } from '../../../../bausatz/index.mjs';
import { arm, blend, blendTop, capsule, handT, lampFor, matter, mindDisc, oval, part, plank, robotF, SHELL } from './signs.mjs';
import { ghost, WOOD } from './s4.mjs';

export const WARM = {
  cloth: matter('#a96a44', '#f2bf7c', '#54305a', '#fff0c8'),
  china: matter('#ecd3b4', '#fffaf0', '#8c5f72', '#ffffff'),
  steel: matter('#d0a880', '#fff0cc', '#6a4058', '#ffffff'),
};
export const COOL = {
  cloth: matter('#2c5ca6', '#8fd0ec', '#142560', '#dff8ff'),
  paper: matter('#d3e4f4', '#ffffff', '#6583be', '#ffffff'),
};

// ── one camera from straight above down to the table ──
const FOCUS = 1240;
export const TABLE_HIGH = 0.76;
/**
 * A lens over the tables, with the functions of stage() and above(). view = { s, x, y, rot, tilt, eye }: s = px per metre in the middle of the picture, x and y = where the spot (0, 0) of the table plane would be on the screen from straight above,
 * rot = turned, tilt 0 = straight down, up to 1.2 = nearly along the tables; it turns round the spot in the middle of the picture, eye = height of that middle in px
 */
export function lens({ s, x, y, rot = 0, tilt = 0, eye = 540 }) {
  const [cos, sin, ct, st] = [Math.cos(rot), Math.sin(rot), Math.cos(tilt), Math.sin(tilt)];
  const [dx, dy] = [(960 - x) / s, (eye - y) / s];
  const [atX, atZ] = [dx * cos + dy * sin, dx * sin - dy * cos];
  const far = FOCUS / s;
  const pt = (px, py, pz) => {
    const [right, high, away] = [px - atX, py - TABLE_HIGH, pz - atZ];
    const k = FOCUS / Math.max(0.35, far - high * ct + away * st);
    const up = high * st + away * ct;
    return [960 + k * (right * cos + up * sin), eye + k * (right * sin - up * cos)];
  };
  return { pt, k: (z) => FOCUS / Math.max(0.35, far + (z - atZ) * st), turn: (a, b) => [a, b], X: (a, z = 0) => pt(a, 0, z)[0], Y: (b, z = 0) => pt(0, b, z)[1], fl: (a, z) => pt(a, 0, z), above: tilt < 0.001, d: 0, rot, before: (z) => far + TABLE_HIGH * ct + (z - atZ) * st };
}

// ── laundry on a plate ──
const SHIRTS = [matter('#b8708e', '#ffd8e2', '#4e2a5e', '#fff0f4'), matter('#7f93d8', '#e6ecff', '#2c3a86', '#ffffff'), matter('#e6ddd2', '#ffffff', '#8f8abf', '#ffffff'), matter('#8a5fa6', '#e8c8f0', '#38246a', '#ffe9ff'), matter('#4f9a94', '#c8f2e2', '#1c4660', '#ffffff')];
/** A folded shirt on a plate: on(x, y, up) = spot on the plate as dish() gives it, i = which one, a 0..1 = it is there */
export function foldedShirt(ctx, on, i, lamp, a = 1) {
  if (a <= 0) return;
  const cotton = SHIRTS[i % SHIRTS.length];
  const grown = mix(0.7, 1, a);
  const flat = (points, up) => points.map(([x, y]) => on(x * grown, y * grown, up));
  ghost(ctx, a, (c) => {
    form(c, flat(plank(-0.62, -0.7, 1.28, 1.42, 0.08), 0.06), 'rgba(40,18,48,.4)');
    for (const [up, wide] of [[0.1, 0.62], [0.24, 0.6]]) part(c, flat(plank(-wide, -0.68, 2 * wide, 1.38, 0.1), up), { ...cotton, ground: cotton.dark }, lamp, { edge: 0.03 }); // two layers below, their edges show
    part(c, flat(plank(-0.6, -0.66, 1.2, 1.36, 0.09), 0.34), cotton, lamp, { edge: 0.05, wrap: 0.5 });
    form(c, flat(plank(-0.022, -0.6, 0.044, 1.1), 0.35), cotton.dark);
    for (const y of [-0.44, -0.12, 0.2]) form(c, flat(oval([0, y], 0.05, 0.05, 0, 14), 0.36), cotton.hot);
    form(c, flat(oval([0, 0.68], 0.17, 0.09, 0, 20), 0.36), cotton.dark);
    for (const side of [-1, 1]) part(c, flat(even([[0, 0.4, 1], [side * 0.1, 0.7, 1], [side * 0.42, 0.72, 1], [side * 0.36, 0.36, 1]], 30, 0.3), 0.4), cotton, lamp, { edge: 0.16 });
  });
}

// ── the kitchen behind the tables ──
const WALL_Z = 2.5;
const wall = () => memo('work wall', () => plate(W + 200, 900, (x, y) => {
  const lamp = Math.exp(-((Math.hypot((x - 1560) / 760, (y - 640) / 520)) ** 1.8));
  const seam = Math.min(1, Math.abs(((x + 60) % 118) - 59) / 4); // boards that stand
  return (0.12 + 0.8 * lamp) * mix(0.72, 1, seam);
}, [[0, '#070b2a'], [0.3, '#1b1c55'], [0.62, '#5a3a62'], [1, '#c98a58']], { grain: 0.26 }));
const PENDANT = [3.75, 1.74, 0.6]; // in metres
/** Wall, shelf and lamp, low 0..1 = how far the camera has come down */
export function kitchenBehind(ctx, S, low) {
  const there = lin(0.45, 0.95, low);
  if (there <= 0) return;
  ghost(ctx, s2(there), (c) => {
    const [, foot] = S.pt(2, 0, WALL_Z);
    c.drawImage(wall(), -100, foot - 900);
    form(c, plank(-120, foot - 26, W + 240, 26), '#2a2050', sh(1560, foot, 500, foot, '#8a5a55', 0.7));
    // a shelf with the laundry that is done
    const high = 1.02;
    const [left, right] = [S.pt(1.1, high, WALL_Z - 0.12), S.pt(3.3, high, WALL_Z - 0.12)];
    const k = (right[0] - left[0]) / 2.2;
    const lamp = S.pt(...PENDANT);
    [[1.3, 3, 0], [1.72, 4, 2], [2.98, 4, 1]].forEach(([u, count, first]) => {
      const x = left[0] + (u - 1.1) * k;
      for (let i = 0; i < count; i++) part(c, plank(x - 0.15 * k + 2 * ((i * 7) % 3), left[1] - (i + 1) * 0.062 * k, 0.3 * k, 0.058 * k, 0.026 * k), SHIRTS[(first + i) % SHIRTS.length], lamp, { edge: 0.12, shade: 0.9, s: 0.55 });
    });
    part(c, plank(left[0], left[1], right[0] - left[0], 13, 3), WOOD.warm, lamp, { edge: 0.2 });
    for (const x of [left[0] + 60, right[0] - 60]) form(c, [[x - 6, left[1] + 13], [x + 6, left[1] + 13], [x + 6, left[1] + 52]], '#3a2450');
  });
}
/** The lamp over the robots' table and its light, in front of the wall and behind the robot */
export function pendant(ctx, S, t, low) {
  const there = s2(lin(0.45, 0.95, low));
  if (there <= 0) return;
  const [x, y] = S.pt(...PENDANT);
  halo(ctx, x, y + 60, 620, P.g3, 0.62 * there, { grain: 0.4 });
  ghost(ctx, there, (c) => {
    const swing = 0.012 * Math.sin(t * 1.4);
    scaled(c, x, y - 700, 1, (q) => {
      form(q, plank(-2.5, 0, 5, 640), '#1b1a3a');
      part(q, even([[-20, 632, 1], [20, 632, 1], [44, 672], [96, 716, 1], [-96, 716, 1], [-44, 672]], 80, 0.4), WOOD.warm, [-300, 1000], { edge: 0.06 });
      form(q, oval([0, 716], 95, 13), P.g1);
    }, swing);
  });
}

// ── the robot that lays the table ──
const TALL = 1.74;
const STANDS = [2.5, 1.08]; // where he stands: X, Z in metres
/** When he sets his two plates down: the fourth place with his one hand, the fifth with the other */
export const landings = (s) => ({ 3: s.w('laundry') + 0.32, 4: s.w('work,') + 0.12 });
/** Where plate i is at this moment, above its place: { du, dv, lift, roll } */
export function carried(i, t, s, low) {
  const land = landings(s)[i];
  if (!land || low <= 0) return { du: 0, dv: 0, lift: 0, roll: 0 };
  const held = (1 - s2(lin(land - 0.5, land, t))) * s2(lin(0.05, 0.6, low));
  const side = i === 3 ? 1 : -1;
  return { du: 0.03 * side * held, dv: 0.13 * held, lift: 0.36 * held + 0.012 * held * Math.sin(t * 3.1 + i), roll: 0.09 * side * held + 0.05 * ring(t - land, 3.4, 7) };
}
/**
 * The robot behind his table. Returns { body(ctx), hands(ctx) }: his body belongs behind the table, his arms in front of it.
 * rims = { 3: [u, v, lift], 4: … } = the far rim of the plates he holds
 */
export function waiter(S, T, t, s, low, rims) {
  const [x, z] = STANDS;
  const [foot, crown] = [S.pt(x, 0, z), S.pt(x, TALL, z)];
  const size = Math.hypot(crown[0] - foot[0], crown[1] - foot[1]) / 1000;
  const lamp = S.pt(3.1, 1.9, -0.2);
  const land = landings(s);
  const body = ([px, py]) => {
    const [dx, dy] = [(px - foot[0]) / size, (py - foot[1]) / size];
    return [dx * Math.cos(S.rot) + dy * Math.sin(S.rot), dy * Math.cos(S.rot) - dx * Math.sin(S.rot)];
  };
  const reach = (i, side) => {
    const [u, v, lift] = rims[i];
    const free = s2(lin(land[i] + 0.12, land[i] + 0.6, t)); // he lets go and draws his hand back
    const strokes = 0.03 * free * Math.sin((t - land[i]) * 3.2) * lin(land[i] + 0.6, land[i] + 1, t);
    const wrist = T.spot(u + side * (0.15 - 0.03 * free) + strokes, v + 0.08 + 0.12 * free, lift + 0.12 + 0.07 * free);
    return { to: body(wrist), pose: blend('cup', 'hover', free), angle: Math.PI / 2 + side * (0.42 - 0.22 * free), bend: side };
  };
  // he goes down with a plate and up again when it lies there
  const crouch = [3, 4].reduce((sum, i) => sum + 0.95 * s2(lin(land[i] - 0.5, land[i] - 0.08, t)) * (1 - s2(lin(land[i] + 0.16, land[i] + 0.8, t))), 0);
  const sunk = 120 * crouch;
  const standing = (spec) => ({ ...spec, to: [spec.to[0], spec.to[1] - sunk] }); // robotF counts as if he stood straight
  const [left, right] = [reach(3, -1), reach(4, 1)];
  // he looks at the plate he sets down, then over to the page, then back at his work
  const [first, second] = [s2(lin(land[3] - 0.7, land[3] - 0.3, t)), s2(lin(land[4] - 0.75, land[4] - 0.3, t))];
  const over = s2(lin(land[4] + 0.45, land[4] + 0.85, t));
  const turn = mix(mix(-0.3 * first, 0.34, second), -0.62, over);
  const look = { who: SHELL.flame, lamp, turn, nod: 14 + 10 * Math.max(ring(t - land[3], 1.6, 4), 0) + osc(t, 3, 2), tilt: 0.05 * turn, mind: 1, eye: 1, apron: '#2a2a5c' };
  return {
    body: (ctx) => size > 0.02 && scaled(ctx, ...foot, 1, (c) => robotF(c, 0, 0, size * 1000, { ...look, crouch, lamp: lampFor(lamp, ...foot, 1, S.rot), left: standing(left), right: standing(right) }), S.rot),
    hands: (ctx) => size > 0.02 && scaled(ctx, ...foot, size, (c) => {
      const near = lampFor(lamp, ...foot, size, S.rot);
      for (const [side, spec] of [[-1, left], [1, right]]) arm(c, [side * 118, sunk - 738], spec.to, spec, { who: SHELL.flame, lamp: near, mirror: side < 0 });
    }, S.rot),
  };
}
/** His hand from straight above, in 4.18: it runs along the table and turns the plates over. x, y = wrist, k = px per metre, in 0..1 = it has come in, grip 0..1 = the fingers close */
export function turningHand(ctx, x, y, k, there, grip) {
  if (there <= 0) return;
  handT(ctx, x, y - 1.1 * k * (1 - there), k / 440, { who: SHELL.flame, pose: blendTop('open', 'hook', grip), angle: Math.PI / 2 + 0.1, mirror: true, lamp: [x + 500, y - 300], arm: 560, armR: [36, 70] });
}

// ── the page that fills with code ──
const [WORD, NAME, VALUE] = ['#6a3fb0', '#1b1f55', '#0d7c94'];
const CODE = [
  [0, ['function ', WORD], ['add(list) {', NAME]],
  [1, ['let ', WORD], ['sum = ', NAME], ['0', VALUE], [';', NAME]],
  [1, ['for ', WORD], ['(', NAME], ['let ', WORD], ['x ', NAME], ['of ', WORD], ['list) {', NAME]],
  [2, ['sum = sum + x;', NAME]],
  [1, ['}', NAME]],
  [1, ['return ', WORD], ['sum;', NAME]],
  [0, ['}', NAME]],
];
const SIGNS = CODE.reduce((sum, [, ...parts]) => sum + parts.reduce((n, [text]) => n + text.length, 0), 0);
const LEAF = { w: 484, h: 618 }; // the page as we read it, in px
const CODE_STYLE = { size: 44, font: 'sans', weight: 700 };
/** Writes the program on the page, typed 0..1. Returns where the next sign comes, in px of the page */
function writeCode(ctx, typed) {
  let left = Math.round(typed * SIGNS);
  let end = [32, 88];
  CODE.forEach(([indent, ...parts], row) => {
    let x = 32 + indent * 30;
    const y = 88 + row * 78;
    for (const [text, color] of parts) {
      if (left <= 0) return;
      const shown = text.slice(0, left);
      type(ctx, shown, x, y, { ...CODE_STYLE, color });
      x += widthOf(ctx, shown, CODE_STYLE);
      left -= text.length;
      end = [x, y];
    }
  });
  form(ctx, plank(end[0] + 6, end[1] - 37, 18, 47, 2), '#19a3c4');
  return end;
}
/**
 * A page that stands up from the table while it is being written. u, v = its place, w, h = its size in metres, rise 0..1, at = [x, y] = its middle on the screen when it stands, typed 0..1.
 * Returns the spot on the screen where it is written at this moment
 */
export function standingPage(ctx, T, u, v, { w, h, rise, spot, typed, t }) {
  const up = s2(rise);
  const lying = [[-w / 2, h / 2], [w / 2, h / 2], [w / 2, -h / 2], [-w / 2, -h / 2]].map(([a, b]) => T.spot(u + a, v + b, 0.006));
  const tilt = 0.018 * Math.sin(t * 0.9);
  const upright = [[-0.5, -0.5], [0.5, -0.5], [0.5, 0.5], [-0.5, 0.5]].map(([a, b]) => [spot[0] + a * LEAF.w * (1 - 0.03 * b) - b * LEAF.h * tilt, spot[1] + b * LEAF.h + a * LEAF.w * tilt]);
  const quad = lying.map((from, i) => from.map((value, axis) => mix(value, upright[i][axis], up)));
  const lamp = [spot[0] + 420, spot[1] - 260];
  form(ctx, lying, null, (c) => { c.globalAlpha *= 0.5 * up; c.fillStyle = '#0a1444'; c.fill(); }); // its place on the cloth stays, in the shade
  if (up > 0) halo(ctx, ...spot, 560, P.c2, 0.5 * up, { grain: 0.3 });
  form(ctx, quad.map(([x, y]) => [x + 14 * up, y + 20 * up]), `rgba(4,8,36,${0.45 * up})`);
  part(ctx, quad, COOL.paper, lamp, { edge: 0.02, wrap: 0.5, dark: 0.34, shade: 0.8 });
  const [a, b, , d] = quad;
  const [ex, ey] = [[(b[0] - a[0]) / LEAF.w, (b[1] - a[1]) / LEAF.w], [(d[0] - a[0]) / LEAF.h, (d[1] - a[1]) / LEAF.h]];
  ctx.save();
  ctx.transform(...ex, ...ey, ...a);
  const end = writeCode(ctx, typed);
  ctx.restore();
  return [a[0] + end[0] * ex[0] + end[1] * ey[0], a[1] + end[0] * ex[1] + end[1] * ey[1]];
}
/** The mind that writes it: it hangs beside the page, and what it thinks runs over into the line */
export function writer(ctx, x, y, r, to, t, busy) {
  mindDisc(ctx, x, y, r, { on: 1, turn: t * 3, lamp: [x - 200, y - 700] });
  if (busy <= 0) return;
  for (let i = 0; i < 4; i++) {
    const u = (t * 1.5 + i / 4) % 1;
    const wide = 44 * Math.sin(Math.PI * u) * busy;
    const [px, py] = [mix(x - r * 1.1, to[0] + 24, u), mix(y + r * 0.2, to[1] - 8, u) + 26 * Math.sin(Math.PI * u)]; // below the line, where nothing is written yet
    form(ctx, capsule([px - wide / 2, py], [px + wide / 2, py], 5), P.c0);
  }
}
/** The sign { } on a page that lies on the table: u, v = the middle of the page, size in metres */
export function braces(ctx, T, u, v, size, a) {
  if (a <= 0) return;
  const [o, right, up] = [T.spot(u, v, 0.006), T.spot(u + 0.01, v, 0.006), T.spot(u, v + 0.01, 0.006)];
  const px = 100 / size; // px of the type per metre
  ctx.save();
  ctx.transform((right[0] - o[0]) / 0.01 / px, (right[1] - o[1]) / 0.01 / px, -(up[0] - o[0]) / 0.01 / px, -(up[1] - o[1]) / 0.01 / px, ...o);
  type(ctx, '{ }', 0, 26, { size: 100, align: 'center', color: '#1b3a8c', a });
  ctx.restore();
}
