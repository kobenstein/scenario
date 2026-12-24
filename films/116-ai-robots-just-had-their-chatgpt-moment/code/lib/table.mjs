// The table that gets longer. One plate is eight seconds that a robot can work alone, so the number of plates has to be right in every picture.
// Everything stands on a camera in metres, stage() or above(): the same table can be seen along its length, from the side and straight from above.
import { clamp, form, mix, P, trace } from '../../../../bausatz/index.mjs';
import { label, labelWidth } from './lettering.mjs';
import { matter, oval, part, put } from './matter.mjs';

/** Metres from one plate to the next */
export const PITCH = 0.62;
/** What a task of so many seconds is in plates: 8 s = 1, 40 s = 5, 6:53 = 51 (rounded down, the last one is not finished) */
export const platesFor = (seconds) => Math.floor(seconds / 8);

/** Tablecloths in the light of the film: flame of the stove, dusk, day, moon, dawn, big hall */
export const LINEN = {
  flame: matter('#6d5a86', '#ffe3ac', '#262457', '#fff6dc'),
  dusk: matter('#c9a7bf', '#ffe2b4', '#5a4384', '#fff4da'),
  day: matter('#efe4d2', '#fffaf0', '#b3a6cf', '#ffffff'),
  moon: matter('#4b5cae', '#a9b8f0', '#1c2560', '#dfe6ff'),
  dawn: matter('#e2b6a9', '#ffe9c4', '#7f6aa8', '#fff8e6'),
  hall: matter('#8088bf', '#e6e4f2', '#2c3272', '#ffffff'),
};
const PLATE = {
  flame: matter('#cfae86', '#fff0c8', '#54406f', '#ffffff'),
  dusk: matter('#ecd9cc', '#fff6e2', '#8a6f9f', '#ffffff'),
  day: matter('#f6efe2', '#ffffff', '#b9aed0', '#ffffff'),
  moon: matter('#8d9de0', '#dbe3ff', '#38458f', '#ffffff'),
  dawn: matter('#f3d9c6', '#fffaf0', '#a285b0', '#ffffff'),
  hall: matter('#c6c8e6', '#ffffff', '#545c9e', '#ffffff'),
};
const STEEL = {
  flame: matter('#8a7a9c', '#ffe9b8', '#2c2a5c', '#ffffff'),
  dusk: matter('#a59cc6', '#fff3d6', '#4a3f80', '#ffffff'),
  day: matter('#b3b8dc', '#ffffff', '#6a6fa8', '#ffffff'),
  moon: matter('#6f7fcb', '#dbe3ff', '#27316f', '#ffffff'),
  dawn: matter('#b7a6c4', '#fff3dc', '#6a5a92', '#ffffff'),
  hall: matter('#8f96c8', '#ffffff', '#3a4080', '#ffffff'),
};

/**
 * A camera straight above, with the functions of stage(): the spot `at` [X, Z] of the world lies at screen point `px`, k px per metre, rot = turned.
 * What stands up leans away from the middle of the picture a little (rise), as through a real lens.
 */
export function above({ at = [0, 0], px = [960, 540], k = 300, rot = 0, rise = 0.14 } = {}) {
  const [cos, sin] = [Math.cos(rot), Math.sin(rot)];
  const pt = (x, y, z) => {
    const [right, away] = [x - at[0], z - at[1]];
    const lean = 1 + y * rise;
    return [960 + (px[0] + k * (right * cos + away * sin) - 960) * lean, 540 + (px[1] + k * (right * sin - away * cos) - 540) * lean];
  };
  return { pt, k: () => k, turn: (x, z) => [x, z], X: (x, z = 0) => pt(x, 0, z)[0], Y: (y, z = 0) => pt(0, y, z)[1], fl: (x, z) => pt(x, 0, z), above: true, d: 0 };
}

const NEAR = 0.35; // metres in front of the lens where a long table is cut off
/**
 * A table on camera S. at = [X, Z] of the middle of its first edge, angle 0 = it runs to the right, Math.PI / 2 = away from us · length, width, height in metres · lamp = [X, Y, Z] in metres
 * Returns spot(u, v, up) = that place on the screen (u metres along the table, v across: − is the side nearer to us at angle 0, up = above the cloth), k(u, v) = px per metre there, seen(u) = is it in the picture, and all it was given.
 */
export function tableOn(S, { at = [0, 0], angle = 0, length = 2, width = 0.96, height = 0.76, lamp = [2, 3, -1] } = {}) {
  const [cos, sin] = [Math.cos(angle), Math.sin(angle)];
  const ground = (u, v) => S.turn(at[0] + u * cos - v * sin, at[1] + u * sin + v * cos);
  const spot = (u, v = 0, up = 0) => {
    const [x, z] = ground(u, v);
    return S.pt(x, height + up, z);
  };
  const depth = (u, v = 0) => ground(u, v)[1] + (S.d ?? 0);
  const k = (u, v = 0) => S.k(ground(u, v)[1]);
  // the part of the table that lies in front of the lens
  let [from, to] = [0, length];
  if (!S.above) {
    for (const v of [-width / 2, width / 2]) {
      const [a, b] = [depth(0, v), depth(1, v)];
      if (Math.abs(b - a) < 1e-6) continue;
      const cut = (NEAR - a) / (b - a);
      if (b > a) from = Math.max(from, cut);
      else to = Math.min(to, cut);
    }
  }
  const [lampX, lampZ] = S.turn(lamp[0], lamp[2]);
  const local = [(lamp[0] - at[0]) * cos + (lamp[2] - at[1]) * sin, -(lamp[0] - at[0]) * sin + (lamp[2] - at[1]) * cos, lamp[1] - height];
  const seen = (u, margin = 160) => {
    if (u < from || u > to) return false;
    const [x, y] = spot(u);
    const extra = margin + 0.5 * k(u);
    return x > -extra && x < 1920 + extra && y > -extra && y < 1080 + extra;
  };
  return { S, at, angle, length, width, height, from, to, spot, depth, k, seen, lamp: S.pt(lampX, lamp[1], lampZ), local };
}

const area = (points) => points.reduce((sum, [x, y], i) => sum + x * points[(i + 1) % points.length][1] - points[(i + 1) % points.length][0] * y, 0) / 2;
/** Points on the table (u, v[, up]) → screen */
const flat = (T, points, up = 0) => points.map(([u, v, more = 0]) => T.spot(u, v, up + more));

/**
 * The table with its cloth. light = one of LINEN or a material · hem = how far the cloth hangs down in metres · legs = colour or null · seams = [u, …] where extension leaves meet · sway = moves the hem (give t)
 * shade 0..1 = how dark the floor under it is
 */
export function cloth(ctx, T, { light = LINEN.dusk, hem = 0.34, legs = '#1c1a48', seams = [], sway = 0, shade = 0.45, floor = '#070a22' } = {}) {
  const { from, to, width, height, S } = T;
  if (to <= from) return;
  const half = width / 2;
  const top = flat(T, [[from, -half], [to, -half], [to, half], [from, half]]);
  if (!S.above) {
    if (shade) form(ctx, flat(T, [[from, -half * 0.94], [to, -half * 0.94], [to + 0.1, half * 1.3], [from, half * 1.3]], -height), null, (c) => {
      c.globalAlpha *= shade;
      c.fillStyle = floor;
      c.fill();
    });
    if (legs) for (let u = Math.ceil((from - 0.24) / 1.86) * 1.86 + 0.24; u < to; u += 1.86) {
      if (!T.seen(u, 60)) continue;
      for (const v of [half * 0.8, -half * 0.8]) form(ctx, flat(T, [[u - 0.03, v, -hem * 0.8], [u + 0.03, v, -hem * 0.8], [u + 0.022, v, -height], [u - 0.022, v, -height]]), legs);
    }
    // the sides of the cloth that we can see
    const turning = Math.sign(area(top)) || 1;
    const sides = [[[to, half], [to, -half]], [[from, half], [to, half]], [[from, -half], [from, half]], [[to, -half], [from, -half]]];
    if (from > 0) sides.splice(2, 1);
    for (const [a, b] of sides) hanging(ctx, T, a, b, { light, hem, sway, turning });
  }
  part(ctx, top, light, T.lamp, { wrap: 0.5, dark: 0.5, edge: 0.02, shade: 0.5, s: 0.7, deep: 700 });
  for (const u of seams) if (u > from && u < to) form(ctx, flat(T, [[u - 0.005, -half], [u + 0.005, -half], [u + 0.005, half], [u - 0.005, half]]), light.dark);
}
function hanging(ctx, T, [ua, va], [ub, vb], { light, hem, sway, turning }) {
  const long = Math.hypot(ub - ua, vb - va);
  const count = Math.min(400, Math.max(6, Math.round(long / 0.07)));
  const out = [Math.sign(va + vb) * (va === vb ? 1 : 0), ua === ub ? (ua > 0.001 ? 1 : -1) : 0];
  const edge = (share, down) => {
    const along = share * long;
    const fold = Math.sin(along * 17 + 1.3 * Math.sin(along * 3.1)) * Math.min(1, down / hem);
    const swing = sway ? 0.012 * Math.sin(sway * 1.3 + along * 2.1) * (down / hem) : 0;
    const away = 0.012 + 0.03 * (down / hem) + 0.016 * fold + swing;
    return T.spot(mix(ua, ub, share) + out[1] * away, mix(va, vb, share) + out[0] * away, -down);
  };
  const row = (down, wave = 0) => Array.from({ length: count + 1 }, (_, i) => edge(i / count, down + wave * Math.sin((i / count) * long * 17)));
  const upper = row(0.0001);
  const lower = row(hem, 0.008);
  const outline = [...upper, ...lower.slice().reverse()];
  if (Math.sign(area(outline)) !== turning) return;
  const fall = { ground: light.dark, lit: light.ground, dark: light.dark, hot: light.lit };
  part(ctx, outline, fall, T.lamp, { wrap: 0.8, dark: 0.3, edge: 0, s: 0.75, shade: 0.7 });
  // the folds: narrow where the cloth leaves the table, wide at the hem
  ctx.save();
  ctx.fillStyle = light.dark;
  ctx.globalAlpha *= 0.5;
  ctx.beginPath();
  const period = (2 * Math.PI) / 17;
  for (let along = period * 0.6, i = 0; along < long - 0.05; along += period * (0.8 + 0.4 * ((i * 0.618) % 1)), i++) {
    const [left, right] = [Math.max(0, along - 0.05 - 0.03 * ((i * 0.37) % 1)), Math.min(long, along + 0.05)];
    const [a, b] = [edge(left / long, hem), edge(right / long, hem)];
    if (Math.hypot(b[0] - a[0], b[1] - a[1]) < 1.2) continue;
    ctx.moveTo(...edge(along / long, hem * (0.06 + 0.3 * ((i * 0.77) % 1))));
    ctx.lineTo(...b);
    ctx.lineTo(...a);
    ctx.closePath();
  }
  ctx.fill();
  ctx.restore();
}

/** Runs draw(i, u) for `count` places from the far end to the near one, so that near things cover far ones. first = u of the first plate */
export function places(T, count, draw, { first = PITCH / 2, pitch = PITCH } = {}) {
  const list = Array.from({ length: Math.ceil(count) }, (_, i) => ({ i, u: first + i * pitch })).filter(({ u }) => T.seen(u));
  if (!T.S.above) list.sort((a, b) => T.depth(b.u) - T.depth(a.u) || b.u - a.u);
  for (const { i, u } of list) draw(i, u);
}

/** The shadow of a thing on the cloth: footprint = [[u, v], …], tall = its height in metres */
export function shadowOn(ctx, T, footprint, tall, colour = '#1c1a48', alpha = 0.42) {
  const [lu, lv, lh] = T.local;
  const [u, v] = footprint.reduce(([a, b], [x, y]) => [a + x / footprint.length, b + y / footprint.length], [0, 0]);
  const length = Math.min(0.5, tall / Math.max(0.15, lh - tall));
  const [du, dv] = [(u - lu) * length, (v - lv) * length];
  const reach = Math.hypot(du, dv);
  const limit = reach > 0.42 ? 0.42 / reach : 1;
  const moved = footprint.map(([x, y]) => [x + du * limit, y + dv * limit]);
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.fillStyle = colour;
  ctx.beginPath();
  trace(ctx, flat(T, hull([...footprint, ...moved])));
  ctx.fill();
  ctx.restore();
}
function hull(points) {
  const sorted = points.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const half = (list) => {
    const kept = [];
    for (const point of list) {
      while (kept.length > 1) {
        const [a, b] = kept.slice(-2);
        if ((b[0] - a[0]) * (point[1] - a[1]) - (b[1] - a[1]) * (point[0] - a[0]) > 0) break;
        kept.pop();
      }
      kept.push(point);
    }
    return kept.slice(0, -1);
  };
  return [...half(sorted), ...half(sorted.reverse())];
}

const ringAt = (u, v, r, count = 40) => oval([u, v], r, r, 0, count);
/**
 * A plate. u, v = its middle on the table, r in metres. lift = metres above the cloth · turn = turned over round its long axis in radians (Math.PI = upside down) · roll = tilted sideways in radians (the wobble when it lands)
 * light = key of LINEN or a material · food(ctx, on) draws what lies on it, on(x, y, up) = place on the plate in shares of its radius → screen
 */
export function dish(ctx, T, u, v = -0.06, { r = 0.135, lift = 0, turn = 0, roll = 0, light = 'dusk', food = null, shadow = true } = {}) {
  const material = PLATE[light] ?? light;
  const [ct, st, cr, sr] = [Math.cos(turn), Math.sin(turn), Math.cos(roll), Math.sin(roll)];
  const on = (x, y, up = 0) => {
    const [px, py, pz] = [x * r, y * r * ct - up * r * st, y * r * st + up * r * ct];
    return T.spot(u + px * cr - pz * sr, v + py, lift + 0.008 + pz * cr + Math.abs(px * sr) + px * sr);
  };
  const circle = (size, up = 0, count = 48) => Array.from({ length: count }, (_, i) => on(Math.cos((i / count) * 2 * Math.PI) * size, Math.sin((i / count) * 2 * Math.PI) * size, up));
  const px = T.k(u, v) * r;
  if (shadow && px > 3) shadowOn(ctx, T, ringAt(u, v, r * 0.92, 24), 0.03 + lift);
  const upright = ct >= 0;
  const outline = circle(1, upright ? 0.12 : -0.02);
  if (px < 7) {
    part(ctx, outline, material, T.lamp);
    return on;
  }
  part(ctx, circle(0.96, upright ? 0 : 0.1), { ...material, ground: material.dark }, T.lamp, { edge: 0, wrap: 0.2 }); // its thickness
  part(ctx, outline, material, T.lamp, { edge: 0.05, wrap: 0.34, dark: 0.4 });
  const middle = on(0, 0, 0.05);
  const across = [2 * middle[0] - T.lamp[0], 2 * middle[1] - T.lamp[1]];
  if (upright) {
    part(ctx, circle(0.7, 0.05), material, across, { edge: 0.05, wrap: 0.3, dark: 0.34, shade: 0.8 }); // the well is hollow, so its light lies on the other side
    food?.(ctx, on);
  } else {
    part(ctx, circle(0.56, -0.1), material, T.lamp, { edge: 0.1, dark: 0.5 });
    part(ctx, circle(0.48, -0.08), material, across, { edge: 0.05, dark: 0.5 });
  }
  return on;
}

const FORK = [[-0.006, -0.1], [0.006, -0.1], [0.0045, 0.02], [0.013, 0.036], [0.013, 0.092], [0.0085, 0.092], [0.0085, 0.05], [0.0022, 0.05], [0.0022, 0.092], [-0.0022, 0.092], [-0.0022, 0.05], [-0.0085, 0.05], [-0.0085, 0.092], [-0.013, 0.092], [-0.013, 0.036], [-0.0045, 0.02]];
const KNIFE = [[-0.007, -0.1], [0.007, -0.1], [0.005, 0.0], [0.012, 0.01], [0.012, 0.07], [0.004, 0.108], [-0.005, 0.11], [-0.005, 0]];
const SPOON = oval([0, 0.072], 0.021, 0.034, 0, 18);
/** Cutlery flat on the cloth: kind 'fork' | 'knife' | 'spoon', angle 0 = pointing away from the guest, lift in metres, light = key of LINEN or a material */
export function cutlery(ctx, T, kind, u, v = -0.06, { angle = 0, lift = 0, light = 'dusk' } = {}) {
  const material = STEEL[light] ?? light;
  const place = (points) => put(points, [u, v], angle);
  if (T.k(u, v) < 60) return;
  const outline = { fork: FORK, knife: KNIFE, spoon: SPOON }[kind];
  if (T.k(u, v) > 220) shadowOn(ctx, T, place([[-0.008, -0.1], [0.008, -0.1], [0.012, 0.09], [-0.012, 0.09]]), 0.012 + lift, '#1c1a48', 0.34);
  if (kind === 'spoon') part(ctx, flat(T, place([[-0.006, -0.1], [0.006, -0.1], [0.004, 0.05], [-0.004, 0.05]]), 0.004 + lift), material, T.lamp);
  part(ctx, flat(T, place(outline), 0.004 + lift), material, T.lamp, { edge: 0.12 });
}

/** A glass, empty or with something in it (fill 0..1, drink = colour). tip = lying down in radians is left to the scenes. */
export function glass(ctx, T, u, v = 0.14, { tall = 0.115, r = 0.036, fill = 0, drink = P.g3, lift = 0, tint = '#dfe6ff' } = {}) {
  const k = T.k(u, v);
  if (k < 70) return;
  shadowOn(ctx, T, ringAt(u, v, r * 0.9, 16), tall, '#1c1a48', 0.24);
  const ring = (radius, up) => ringAt(u, v, radius, 28).map(([x, y]) => T.spot(x, y, up + lift));
  const wall = (low, high, ra, rb) => hull([...ring(ra, low), ...ring(rb, high)]);
  const at = (share) => mix(r * 0.78, r, share);
  ctx.save();
  if (fill) form(ctx, wall(0.008, tall * fill, at(0), at(fill)), drink);
  if (fill) part(ctx, ring(at(fill) * 0.97, tall * fill), matter(drink, P.g0, P.g5), T.lamp);
  ctx.globalAlpha *= 0.3;
  form(ctx, wall(0, tall, at(0), r), tint);
  ctx.globalAlpha /= 0.3;
  ctx.strokeStyle = tint;
  ctx.lineWidth = Math.max(0.8, k * 0.0035);
  ctx.beginPath();
  trace(ctx, ring(r, tall));
  ctx.stroke();
  const [left, right] = [T.spot(u - r * 0.62, v, tall * 0.86 + lift), T.spot(u - r * 0.5, v, tall * 0.16 + lift)];
  ctx.lineCap = 'round';
  ctx.lineWidth = Math.max(1, k * 0.007);
  ctx.beginPath();
  ctx.moveTo(...left);
  ctx.lineTo(...right);
  ctx.stroke();
  ctx.restore();
}

/** A folded napkin */
export function napkin(ctx, T, u, v = -0.06, { colour = '#d9893d', angle = 0, size = 1 } = {}) {
  if (T.k(u, v) < 60) return;
  const place = (points) => flat(T, put(points, [u, v], angle, size), 0.006);
  const material = typeof colour === 'string' ? matter(colour, '#ffd28a', '#6b3a5e', '#fff0c8') : colour;
  part(ctx, place([[-0.045, -0.09], [0.045, -0.09], [0.045, 0.08], [-0.045, 0.08]]), material, T.lamp);
  form(ctx, place([[-0.045, -0.09], [0.045, 0.08], [-0.045, 0.08]]), material.dark, (c) => { c.globalAlpha *= 0.6; });
}

/** One whole place: plate, fork, knife, glass, napkin. drop 0..1 = it has landed (0 = still in the air), light = key of LINEN */
export function place(ctx, T, u, { light = 'dusk', drop = 1, roll = 0, turn = 0, food = null, forkAngle = 0, knifeAngle = 0, full = true, fill = 0, napkins = null, v = -0.08 } = {}) {
  if (drop <= 0) return;
  const air = (1 - drop) ** 2 * 0.5;
  if (full && T.k(u, v) > 60) {
    if (napkins) napkin(ctx, T, u - 0.2, v, { colour: napkins });
    glass(ctx, T, u + 0.17, v + 0.21, { fill, lift: air * 1.3 });
    cutlery(ctx, T, 'fork', u - 0.19, v, { angle: forkAngle, lift: air * 0.9, light });
    cutlery(ctx, T, 'knife', u + 0.19, v, { angle: knifeAngle, lift: air * 0.9, light });
  }
  dish(ctx, T, u, v, { light, lift: air, roll, turn, food });
}

const CARD = matter('#efe4cf', '#fffaf0', '#a99cc6', '#ffffff');
/**
 * A place card that stands like a tent. x, y = middle of its foot on the screen, w = its width in px. text = one line, [big, small] or fn(ctx) in units of 100 = its width, origin in its middle
 * flap 0..1 = it folds down flat · turn = it spins round its upright axis in radians (text shows only on the front) · dashed = only drawn as an outline (“expected”) · light = material
 */
export function card(ctx, x, y, w, { text = null, flap = 0, turn = 0, dashed = false, light = CARD, ink = P.ink, lamp = [x + 400, y - 700], a = 1, tall = 0.56 } = {}) {
  const front = Math.cos(turn);
  const half = (w / 2) * Math.max(0.03, Math.abs(front));
  const h = w * tall * (1 - flap);
  const lean = w * 0.05;
  ctx.save();
  ctx.globalAlpha *= a;
  const face = [[x - half, y], [x + half, y], [x + half * 0.97, y - h], [x - half * 0.97, y - h]];
  if (dashed) {
    ctx.strokeStyle = light.lit;
    ctx.lineWidth = Math.max(1.5, w * 0.012);
    ctx.setLineDash([w * 0.05, w * 0.035]);
    ctx.beginPath();
    trace(ctx, face);
    ctx.stroke();
  } else {
    form(ctx, [[x - half * 0.97, y - h], [x + half * 0.97, y - h], [x + half * 1.04, y - lean * 1.6], [x + half * 1.04, y - lean * 1.6 - 1], [x - half * 1.04, y - lean * 1.6]], light.dark);
    part(ctx, face, light, lamp, { edge: 0.02, wrap: 0.3, dark: 0.3 });
  }
  if (text && front > 0.05 && h > w * 0.05) {
    ctx.translate(x, y - h / 2);
    ctx.scale((w / 100) * front, (w / 100) * (1 - flap));
    if (typeof text === 'function') text(ctx);
    else {
      const [big, small] = Array.isArray(text) ? text : [text];
      const size = Math.min(30, (86 / labelWidth(ctx, big, { size: 30 })) * 30);
      label(ctx, big, 0, small ? 3 : size * 0.33, { size, color: dashed ? light.lit : ink, align: 'center' });
      if (small) label(ctx, small, 0, 18, { size: Math.min(9, (84 / labelWidth(ctx, small, { size: 9, font: 'sans', weight: 700, sp: 0.6 })) * 9), font: 'sans', weight: 700, sp: 0.6, color: dashed ? light.lit : ink, align: 'center' });
    }
  }
  ctx.restore();
}
/** The card at a place of the table: v + is behind the plate. size = its width in metres */
export function cardAt(ctx, T, u, v = 0.24, { size = 0.24, up = 0, ...options } = {}) {
  const [x, y] = T.spot(u, v, up);
  if (!options.dashed && !T.S.above) shadowOn(ctx, T, [[u - size / 2, v], [u + size / 2, v], [u + size / 2, v + 0.03], [u - size / 2, v + 0.03]], 0.13);
  card(ctx, x, y, size * T.k(u, v), { lamp: T.lamp, ...options });
}

/** A sheet of paper on the table of the chatbots. written 0..1 = how many of its lines are there, code = lines like a program */
export function page(ctx, T, u, v = -0.06, { angle = 0, written = 1, w = 0.21, h = 0.29, light = 'dusk', lift = 0, code = false, ink = '#3a3a78' } = {}) {
  const material = PLATE[light] ?? light;
  const on = (points) => flat(T, put(points, [u, v], angle), 0.004 + lift);
  const sheet = [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]];
  shadowOn(ctx, T, put(sheet, [u, v], angle), 0.012 + lift, '#1c1a48', 0.34);
  part(ctx, on(sheet), material, T.lamp, { edge: 0.02, dark: 0.36, shade: 0.7 });
  if (T.k(u, v) < 60) return;
  const lines = 8;
  for (let i = 0; i < lines; i++) {
    const share = clamp(written * lines - i);
    if (share <= 0) break;
    const y = h * (0.36 - (0.72 * i) / (lines - 1));
    const inset = code ? [0, 0.03, 0.05, 0.05, 0.03, 0.05, 0.03, 0][i] : 0;
    const length = w * [0.74, 0.7, 0.76, 0.5, 0.72, 0.68, 0.74, 0.36][i] * (code ? 0.7 : 1);
    form(ctx, on([[-w * 0.38 + inset, y], [-w * 0.38 + inset + length * share, y], [-w * 0.38 + inset + length * share, y - 0.009], [-w * 0.38 + inset, y - 0.009]]), ink);
  }
}
