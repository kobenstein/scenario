// The chandelier with eleven arms: eleven organ ages read from one sample. Its stem is the tube with your blood (always amber), every holder has the form of its organ,
// and every flame stands as high as its organ is young. Drawn in space, so it can be seen from the side, from right below, or small in somebody's back.
import { blob, clamp, form, halo, lin, limb, memo, mix, mixHex, P, scaled, spline } from '../../../../bausatz/index.mjs';
import { heat } from './a_tones.mjs';
import { ageAt, body, fade, flame, rim } from './signs.mjs';

const TAU = 2 * Math.PI;
const smooth = (points) => (c) => blob(c, points);
const open = (points) => (c) => blob(c, points, { close: false });
const disc = (x, y, rx, ry = rx, rot = 0) => (c) => { c.moveTo(x + rx * Math.cos(rot), y + rx * Math.sin(rot)); c.ellipse(x, y, rx, ry, rot, 0, 7); };
const all = (...paths) => (c) => paths.forEach((path) => (Array.isArray(path) ? c.moveTo(...path[0]) || path.forEach((point) => c.lineTo(...point)) || c.closePath() : path(c)));

// ── the organs ──
const COIL = memo('117 bowel', () => limb([[-33, -27], [0, -30], [31, -27], [36, -18], [28, -10], [0, -11], [-28, -9], [-36, 0], [-28, 9], [0, 7], [28, 9], [35, 18], [26, 27], [2, 27], [-14, 28], [-20, 40]], [8.5, 8.5, 8.5], 120));
const LUNG = [[-9, -14], [-13, -34], [-26, -34], [-41, -4], [-48, 32], [-36, 42], [-13, 30], [-7, 6]];
const WHITE_CELL = Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * TAU + 0.2; const r = (i % 2 ? 37 : 45) + 3 * Math.sin(i * 2.6); return [Math.cos(a) * r, Math.sin(a) * r * 0.96]; }); // it crawls: soft arms all around
/** Shapes in a box of 100 × 100 around the origin. outline(c) = path · lines(c) = what is engraved in it · top = where the cup of the candle sits */
const SHAPES = {
  heart: {
    top: -44, tube: [[[-2, -26], [0, -42], [12, -50], [24, -42]], 8.5],
    outline: smooth([[-6, -30], [10, -28], [26, -34], [40, -22], [42, -2], [32, 20], [16, 38], [2, 50], [-16, 38], [-34, 18], [-43, -4], [-38, -26], [-22, -34]]),
    lines: (c) => { blob(c, [[6, -26], [0, -6], [6, 14], [2, 34]], { close: false }); blob(c, [[2, -2], [16, 4], [24, 14]], { close: false }); blob(c, [[1, 4], [-14, 10], [-22, 6]], { close: false }); },
  },
  liver: {
    top: -30,
    outline: smooth([[-52, -4], [-46, -24], [-22, -33], [10, -28], [36, -22], [54, -16], [48, -3], [26, 6], [8, 20], [-14, 33], [-36, 31], [-50, 16]]),
    lines: (c) => { blob(c, [[12, -27], [6, -8], [8, 18]], { close: false }); blob(c, [[-40, -8], [-24, -18], [-6, -20]], { close: false }); },
  },
  brain: {
    top: -38,
    outline: all(smooth([[-46, 8], [-50, -10], [-38, -30], [-16, -40], [12, -40], [35, -30], [49, -9], [46, 9], [32, 17], [14, 20], [-4, 24], [-26, 22]]), smooth([[16, 18], [30, 14], [43, 20], [38, 32], [22, 34]]), smooth([[4, 18], [14, 20], [20, 44], [11, 47]])),
    lines: (c) => {
      blob(c, [[-38, -4], [-28, -14], [-22, -4], [-12, -10], [-14, -24]], { close: false }); blob(c, [[-4, -39], [-2, -26], [8, -22], [4, -10], [16, -4]], { close: false });
      blob(c, [[20, -34], [18, -22], [30, -18], [28, -6], [40, -4]], { close: false }); blob(c, [[-40, 10], [-22, 6], [-4, 10], [14, 4], [32, 8]], { close: false }); blob(c, [[-30, -28], [-26, -20]], { close: false });
    },
  },
  kidney: {
    top: -42, tube: [[[-8, 2], [-22, 10], [-25, 28], [-24, 48]], 4.5],
    outline: smooth([[8, -44], [28, -36], [38, -12], [37, 14], [27, 36], [8, 44], [-12, 36], [-17, 20], [-6, 6], [-6, -6], [-17, -20], [-11, -37]]),
    lines: (c) => { blob(c, [[-4, -2], [10, -8], [18, -22]], { close: false }); blob(c, [[-4, 2], [12, 2], [24, 0]], { close: false }); blob(c, [[-4, 6], [10, 12], [17, 25]], { close: false }); },
  },
  lung: {
    top: -48, tube: [[[0, -50], [0, -34], [0, -18]], 5.5],
    outline: all(smooth(LUNG), smooth(LUNG.map(([x, y]) => [-x, y]))),
    lines: (c) => { for (const s of [-1, 1]) { blob(c, [[0, -19], [9 * s, -12], [20 * s, 0], [30 * s, 22]], { close: false }); blob(c, [[19 * s, -2], [30 * s, -4]], { close: false }); blob(c, [[24 * s, 8], [18 * s, 24]], { close: false }); } },
  },
  artery: {
    top: -40, lumen: [[-28, -39, 9, 4.5, -0.5], [30, -37, 9, 4.5, 0.55], [-5, 47, 12, 5, 0.05]],
    outline: all(limb([[-5, 46], [-3, 20], [1, 0]], [12, 12, 12]), limb([[1, 4], [-14, -14], [-27, -38]], [11, 9, 9]), limb([[1, 4], [18, -12], [29, -36]], [11, 9, 9])),
    lines: (c) => { blob(c, [[-12, 36], [-10, 20], [-8, 6], [-20, -14]], { close: false }); },
  },
  gut: { top: -36, outline: (c) => COIL.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))), lines: (c) => { for (let i = 0; i < 6; i++) { c.moveTo(-24 + i * 10, -33); c.lineTo(-22 + i * 10, -25); c.moveTo(-24 + i * 10, -14); c.lineTo(-22 + i * 10, -6); c.moveTo(-24 + i * 10, 4); c.lineTo(-22 + i * 10, 12); } } },
  pancreas: {
    top: -16,
    outline: smooth([[-52, 8], [-44, -9], [-28, -14], [-12, -8], [4, -11], [20, -17], [36, -23], [54, -20], [52, -9], [34, -2], [18, 5], [2, 11], [-10, 20], [-20, 34], [-36, 35], [-48, 24]]),
    lines: (c) => { blob(c, [[-36, 18], [-22, 6], [0, 1], [24, -8], [46, -15]], { close: false }); for (const [x, y] of [[-34, 0], [-12, -2], [10, -6], [30, -14], [-26, 20], [-6, 10], [16, -1]]) { c.moveTo(x, y); c.lineTo(x + 3, y + (y > 5 ? 6 : 7)); } },
  },
  fat: { top: -34, outline: all(disc(-21, 15, 21), disc(19, 17, 20), disc(-2, -13, 22), disc(-34, -11, 13), disc(31, -11, 15), disc(0, 33, 13)), lines: (c) => { for (const [x, y, r] of [[-21, 15, 13], [19, 17, 12], [-2, -13, 14], [-34, -11, 7], [31, -11, 8], [0, 33, 7]]) { c.moveTo(x + r * Math.cos(3.6), y + r * Math.sin(3.6)); c.arc(x, y, r, 3.6, 5); } } },
  immune: { top: -44, outline: smooth(WHITE_CELL), lines: (c) => { blob(c, [[-20, -16], [-8, -20], [-2, -10], [8, -18], [21, -12], [20, 2], [10, 6], [14, 18], [0, 24], [-10, 16], [-6, 6], [-20, 0]]); for (const [x, y] of [[-26, 14], [24, 20], [-14, 30], [30, -20]]) { c.moveTo(x + 2.4, y); c.arc(x, y, 2.4, 0, 7); } } },
  muscle: { top: -30, outline: smooth([[-54, 30], [-44, 20], [-30, 2], [-8, -20], [16, -30], [36, -30], [48, -38], [54, -32], [46, -18], [32, 2], [10, 22], [-14, 30], [-36, 29], [-49, 37]]), lines: (c) => { for (const v of [-0.62, -0.22, 0.2, 0.6]) blob(c, [[-42, 25], [-12 + v * 10, 3 + v * 22], [18 + v * 10, -10 + v * 20], [46, -30]], { close: false }); } },
};
/** Everything the machine reads, in the order of the arms from left to right as seen from the side */
export const ORGANS = [['fat', 'FAT'], ['kidney', 'KIDNEYS'], ['artery', 'ARTERIES'], ['heart', 'HEART'], ['gut', 'INTESTINE'], ['liver', 'LIVER'], ['pancreas', 'PANCREAS'], ['brain', 'BRAIN'], ['muscle', 'MUSCLE'], ['lung', 'LUNGS'], ['immune', 'IMMUNE SYSTEM']].map(([id, label]) => ({ id, label }));
/** The place of an organ among the arms: armOf('heart') → 3 */
export const armOf = (id) => ORGANS.findIndex((one) => one.id === id);

const METAL = { dark: '#141a4a', mid: '#8a5a24', lit: '#f6cf62', deep: '#3a2440' };
/**
 * organ(ctx, id, x, y, w, options): one organ alone, cast in brass, (x, y) = its middle, w = px of its box of 100 units.
 * warm 0 = dark metal at night … 1 = lit by its flame from above · own 0..1 = it glows from inside · fine = false leaves out grain and engraving, for sizes under 40 px · flat = '#hex' only the silhouette · line = '#hex' only its drawing as a line
 */
export function organ(ctx, id, x, y, w, { warm = 1, own = 0, fine = true, flat = null, line = null, rot = 0 } = {}) {
  const { outline, lines, tube, lumen } = SHAPES[id];
  const pipe = tube && limb(tube[0], [tube[1], tube[1]], 24);
  scaled(ctx, x, y, w / 100, (c) => {
    if (line) {
      c.lineWidth = 3.4;
      c.lineCap = 'round';
      c.lineJoin = 'round';
      c.strokeStyle = line;
      if (pipe) { c.beginPath(); all(pipe)(c); c.stroke(); }
      c.beginPath();
      outline(c);
      c.stroke();
      c.lineWidth = 2.2;
      c.beginPath();
      lines(c);
      c.stroke();
      return;
    }
    const step = Math.round(clamp(warm) * 10) / 10;
    const glow = Math.round(clamp(own) * 10) / 10;
    const base = flat ?? mixHex(heat(METAL.dark, METAL.mid, step), P.g2, glow * 0.9);
    if (pipe) form(c, pipe, base, !flat && fine && fade(0, -54, 0, -20, heat('#33439a', METAL.lit, Math.max(step, glow)), 0.8));
    if (flat || !fine) {
      form(c, outline, base, !flat && fade(0, -50, 0, 14, heat('#33439a', METAL.lit, Math.max(step, glow)), 0.85));
      return;
    }
    const bright = heat('#4a63c4', '#ffe596', Math.max(step, glow));
    body(c, outline, base,
      fade(0, -52, 0, 26, heat('#2c3c92', P.g3, Math.max(step, glow)), 0.9),
      fade(10, 56, 0, -4, heat('#080b2a', METAL.deep, step), 0.85 * (1 - 0.7 * glow)),
      glow > 0 && ((q) => halo(q, 0, 0, 62, P.g0, 0.8 * glow, { grain: 0.4, op: 'source-over' })),
      rim(outline, bright, 5, 0.85, { fall: 1.2 }));
    c.lineCap = 'round';
    for (const [dy, colour, alpha, wide] of [[0, heat('#070a26', '#4a2434', step), 0.85 * (1 - 0.4 * glow), 2.6], [1.8, bright, 0.55, 1.1]]) {
      c.save();
      c.translate(0, dy);
      c.globalAlpha *= alpha;
      c.strokeStyle = colour;
      c.lineWidth = wide;
      c.beginPath();
      lines(c);
      c.stroke();
      c.restore();
    }
    for (const [lx, ly, rx, ry, turn] of lumen ?? []) form(c, disc(lx, ly, rx, ry, turn), heat('#070a26', '#3a1c2c', step), rim(disc(lx, ly, rx, ry, turn), bright, 2.6, 0.9, { fall: 1 }));
  }, rot);
}

// ── the frame ──
const FAR = 5.2; // distance of the lens in radii
const SEAT = -0.06; // height of the plate under a candle
const PROFILE = memo('117 chandelier arm', () => spline([[0.07, -0.2], [0.24, -0.4], [0.52, -0.47], [0.8, -0.36], [0.97, -0.2], [1, SEAT - 0.02]], 22)); // [away from the stem, up]
/** Angle of an arm around the stem. Seen from the side the eleven are spread so that each one can be read, from below they stand evenly */
const angleOf = (i, even) => {
  const across = [-1, -0.7, -0.62, -0.38, -0.2, 0, 0.2, 0.38, 0.62, 0.7, 1][i];
  const front = i % 2 ? 1 : -1;
  const spread = i === 0 ? Math.PI : i === 10 ? 0 : front * Math.acos(across);
  const order = i === 0 ? 0 : i === 10 ? 6 : front > 0 ? (i + 1) / 2 : 6 + (10 - i) / 2; // walking around it: left, front, right, back
  const round = Math.PI - (order / 11) * TAU;
  return spread + Math.atan2(Math.sin(round - spread), Math.cos(round - spread)) * even;
};
/** From space (right, up, towards us, in radii) to the page */
function lens({ view, turn, sway, even }) {
  const [cos, sin] = [Math.cos(view), Math.sin(view)];
  const [cs, ss] = [Math.cos(sway), Math.sin(sway)];
  const at = ([a, up, b]) => {
    const [x, y] = [a * cs + (up - 2.2) * ss, 2.2 + (up - 2.2) * cs - a * ss]; // it swings around its hook
    const near = b * cos + y * sin;
    const size = FAR / (FAR - near);
    return { x: x * size, y: (b * sin - y * cos) * size, size, near };
  };
  const onArm = (i, away, up) => { const a = angleOf(i, even) + turn; return at([away * Math.cos(a), up, away * Math.sin(a)]); };
  return { at, onArm };
}
const value = (given, i) => (typeof given === 'function' ? given(i) : Array.isArray(given) ? given[i] : given);
/** Length of a candle in radii at an age: a long one at 20, a stub at 80 */
const longAt = (age) => 0.1 + 0.42 * ageAt(age);
const settings = (options) => {
  const view = options.view ?? -0.16;
  return { ...options, view, turn: options.turn ?? 0, sway: options.sway ?? 0, even: options.even ?? clamp((-view - 0.35) / 0.8) };
};
/** Where things of chandelier(…) lie on the page, without painting: { seat, wick, organ: [x, y], size } for arm i, size = px per radius there */
export function chandelierPlaces(x, y, r, i, options = {}) {
  const { at, onArm } = lens(settings(options));
  const put = (p) => [x + p.x * r, y + p.y * r];
  if (i === null) return { tube: put(at([0, 0.2, 0])), hook: put(at([0, 1.02 + (options.hang ?? 1.2), 0])) };
  const seat = onArm(i, 1, SEAT);
  return { seat: put(seat), wick: put(onArm(i, 1, SEAT + longAt(value(options.ages ?? 45, i)))), organ: put(onArm(i, 1, SEAT - 0.15)), size: r * seat.size, front: seat.near > 0 };
}
/**
 * chandelier(ctx, x, y, r, options): (x, y) = the middle of the ring of candles, r = px from the stem to an arm's end. It reaches from about −1.1 r (cap of the tube) to .75 r.
 *
 * ages    one age for all, eleven, or fn(i): 20 = tall candle … 80 = stub · lit 0..1 likewise = the flames · built 0..1 likewise = how far an arm has grown out of the stem (its candle comes last)
 * view    how we see it, in radians: 0 eye level · −.16 a little from below · −1.57 from right below · .4 from above · turn = turned around its stem · sway = swinging on its hook, radians · even 0..1 = arms at equal angles, follows the view if left out
 * blood   0..1 = how full the tube is · bloodLit 0..1 = how much it glows · hang = length of the chain above it in radii, 0 = none
 * hot     { i, amount, long } = this one burns at both ends: its candle lies across its holder, long = how many times its usual length · hiss = { i, amount } = this flame flares and spits
 * glow    0..1 = light it throws around itself · small = true: without grain and engraving, for less than about 200 px across
 */
export function chandelier(ctx, x, y, r, options = {}) {
  const { t = 0, ages = 45, lit = 1, built = 1, blood = 0.82, bloodLit = 1, hang = 1.2, hot = null, hiss = null, glow = 1, small = false } = options;
  const set = settings(options);
  const { at, onArm } = lens(set);
  const under = clamp(-set.view / 1.57); // 1 = from right below
  scaled(ctx, x, y, r / 1000, (c) => {
    const px = (p) => [p.x * 1000, p.y * 1000];
    const arms = ORGANS.map((_, i) => ({ i, grown: clamp(value(built, i)), on: clamp(value(lit, i)), age: value(ages, i), near: onArm(i, 1, 0).near + (under > 0.5 ? i * 1e-4 : 0) })).filter(({ grown }) => grown > 0.01).toSorted((a, b) => a.near - b.near);
    const mean = arms.reduce((sum, { on }) => sum + on, 0) / 11;
    if (glow > 0 && mean > 0) halo(c, 0, -80, 1750, '#c27a28', 0.5 * mean * glow, { grain: 0.18 });
    if (hang > 0) chain(c, px, at, hang, mean, small);
    const paint = (arm) => armOfIt(c, px, onArm, arm, { t, small, hot, hiss, under, mean });
    arms.filter(({ near }) => near <= 0).forEach(paint);
    stem(c, px, at, { blood, bloodLit, mean, small, under });
    arms.filter(({ near }) => near > 0).forEach(paint);
  });
}
function chain(c, px, at, hang, warm, small) {
  const count = Math.round(hang * (small ? 6 : 13));
  const colour = heat('#1c2560', METAL.mid, Math.round(warm * 8) / 8);
  for (let i = 0; i <= count; i++) {
    const p = at([0, 1.02 + ((i + 0.5) / (count + 1)) * hang, 0]);
    const [x, y] = px(p);
    c.strokeStyle = i % 2 ? colour : mixHex(colour, P.g2, 0.3 * warm);
    c.lineWidth = 11 * p.size;
    c.beginPath();
    c.ellipse(x, y, (i % 2 ? 7 : 20) * p.size, ((1000 * hang) / (count + 1)) * 0.62 * p.size, 0, 0, 7);
    c.stroke();
  }
}
/** The tube with your blood */
function stem(c, px, at, { blood, bloodLit, mean, small, under }) {
  const TOP = 0.98;
  const LOW = -0.46;
  const [low, top, level] = [at([0, LOW, 0]), at([0, TOP, 0]), at([0, mix(LOW, TOP - 0.16, blood), 0])];
  const wide = 78;
  const tube = (from, to, w) => limb([px(from), px({ x: mix(from.x, to.x, 0.5), y: mix(from.y, to.y, 0.5) }), px(to)], [w * from.size, w * mix(from.size, to.size, 0.5), w * to.size], 20);
  const [lx, ly] = px(low);
  const amber = Math.round(clamp(bloodLit) * 10) / 10;
  if (amber > 0 && blood > 0.02) halo(c, ...px(at([0, 0.1, 0])), 620, '#d07a1e', 0.55 * amber * blood, { grain: 0.2 });
  form(c, tube(low, top, wide), heat('#141d5a', '#3b3266', amber), fade(-wide, 0, 20, 0, '#5b76d8', 0.55), fade(wide, 0, 0, 0, '#0a1034', 0.7));
  if (blood > 0.02) {
    const red = tube(low, level, wide * 0.8);
    const fill = mixHex('#7a451a', '#e8942c', amber);
    if (small) form(c, red, fill, fade(-wide, 0, wide * 0.3, 0, mixHex('#a8641f', '#ffd27a', amber), 0.8));
    else body(c, red, fill, fade(wide, 0, -wide * 0.4, 0, '#8a4416', 0.8), fade(-wide, 0, wide * 0.1, 0, mixHex('#a8641f', '#ffdc8c', amber), 0.95), rim(red, mixHex('#c07a2a', '#fff0bc', amber), 14, 0.7, { fall: 1.1 }));
    if (under < 0.5) form(c, (q) => q.ellipse(...px(level), wide * 0.8, wide * 0.2, 0, 0, 7), mixHex('#a8641f', '#ffe09a', amber));
  }
  if (under < 0.6) { // glass and cap
    c.save();
    c.globalAlpha *= 1 - under / 0.6;
    const [x0, y0] = px(at([0, TOP - 0.05, 0]));
    form(c, limb([[lx - wide * 0.62, ly - 40], [x0 - wide * 0.62, y0 + 60]], [7, 7], 6), 'rgba(236,244,255,.55)');
    const [cx, cy] = px(top);
    const cap = (q) => q.roundRect(cx - 98, cy - 66, 196, 132, 26);
    form(c, cap, heat('#1b2668', '#6b4220', Math.round(mean * 8) / 8), fade(-100, 0, 30, 0, heat('#3d55a8', P.g3, mean), 0.8), fade(0, cy - 66, 0, cy, heat('#3d55a8', P.g2, mean), 0.5));
    c.restore();
  }
  // the ring the arms grow from
  const hub = at([0, -0.24, 0]);
  const [hx, hy] = px(hub);
  const flat = Math.abs(at([0, -0.24, 0.1]).y - at([0, -0.24, -0.1]).y) / 0.2;
  const ringAt = (q) => { q.ellipse(hx, hy, 116, 116 * flat + 26, 0, 0, 7); };
  if (under < 0.75) form(c, (q) => q.roundRect(hx - 112, hy - 34, 224, 68, 34), heat('#1c2560', METAL.mid, Math.round(mean * 8) / 8), fade(0, hy - 40, 0, hy + 20, heat('#4a63c4', P.g2, Math.round(Math.max(mean, 0.4 * amber) * 8) / 8), 0.85));
  else rim(ringAt, heat('#33439a', P.g3, Math.round(mean * 8) / 8), 30, 0.9)(c);
}
function armOfIt(c, px, onArm, { i, grown, on, age }, { t, small, hot, hiss, under, mean }) {
  const reach = clamp(grown / 0.65);
  const ripe = clamp((grown - 0.5) / 0.5);
  const count = PROFILE.length;
  const line = PROFILE.map(([away, up]) => onArm(i, away, up));
  const seen = Math.max(2, Math.ceil(count * reach));
  const warm = Math.round(Math.max(on, 0.55 * mean) * 32) / 32;
  const arm = limb(line.slice(0, seen).map(px), line.slice(0, seen).map((p, k) => p.size * mix(24, 13, k / (count - 1)) * (k > seen - 3 && reach < 1 ? 0.5 : 1)), small ? 16 : 34);
  const metal = heat('#1a2464', METAL.mid, warm);
  if (small) form(c, arm, metal);
  else body(c, arm, metal, rim(open(line.slice(0, seen).map(px)), heat('#0a1034', METAL.deep, warm), 9, 0.6, { open: true }), rim(open(line.slice(0, seen).map((p) => { const [ax, ay] = px(p); return [ax, ay - 16 * p.size]; })), heat('#4a63c4', P.g2, warm), 17, 0.9, { open: true, fall: 1.1 }));
  if (ripe <= 0) return;
  const seat = onArm(i, 1, SEAT);
  const [sx, sy] = px(seat);
  const ease = 1 - (1 - ripe) ** 3;
  const { id } = ORGANS[i];
  const [ox, oy] = px(onArm(i, 1, SEAT - 0.13));
  const long = longAt(age) * ease;
  const twice = hot?.i === i ? clamp(hot.amount) : 0;
  const ahead = hot?.long ?? 1;
  const top = px(onArm(i, 1, SEAT + long));
  const flare = hiss?.i === i ? clamp(hiss.amount) : 0;
  const candleIt = () => {
    if (twice > 0) { doubleCandle(c, sx, sy - 34 * seat.size * ahead, 330 * seat.size * ahead, { t, rot: -0.42 * twice, twice, lit: on, small }); return; }
    const w = 30 * seat.size;
    const wax = [[sx, sy], [mix(sx, top[0], 0.5), mix(sy, top[1], 0.5)], top];
    const stick = limb(wax, [w, w * 0.97, w * 0.94], small ? 8 : 16);
    const bright = heat('#8b84b8', '#fff3cf', warm);
    form(c, stick, heat('#4a4378', '#e9c98c', warm), fade(sx + w, 0, sx - w * 0.5, 0, heat('#171a45', '#5d3a48', warm), 0.8), on > 0.05 && fade(0, top[1] - 20, 0, top[1] + 190 * seat.size, bright, 0.95 * on));
    if (!small && under < 0.6) for (const [dx, len] of [[-0.62, 0.5], [0.4, 0.34], [0.05, 0.22]]) form(c, limb([[top[0] + dx * w, top[1] - 2], [top[0] + dx * w * 1.02, top[1] + len * Math.hypot(sx - top[0], sy - top[1])]], [w * 0.24, w * 0.3], 8), bright);
    // from below the flame stands behind the rim of its candle and leans to the middle of the ring
    const lean = Math.atan2(top[0] - sx, sy - top[1]) * clamp(long * 6);
    c.save();
    c.translate(...top);
    c.rotate(lean);
    const high = 165 * seat.size * mix(1, 0.8, under) * (1 + 0.55 * flare * (0.6 + 0.4 * Math.sin(t * 31)));
    flame(c, 0, 0, high, { t: t + i * 1.7, lit: on, glow: small ? 0 : 2.3 + flare, lean: (6 * Math.sin(t * 2.3 + i) + 34 * flare * Math.sin(t * 23)) * seat.size, wick: !small });
    if (small && on > 0) halo(c, 0, -high * 0.5, high * 1.9, P.g3, 0.65 * on, { grain: 0 });
    c.restore();
  };
  const holder = () => {
    const wide = mix(238, 330, clamp(under * 2 - 1)) * seat.size * ease;
    if (!small) form(c, (q) => q.ellipse(sx, sy + 6, 62 * seat.size * ease, Math.max(12, 62 * under) * seat.size * ease, 0, 0, 7), heat('#26317a', P.g3, warm), fade(0, sy - 14, 0, sy + 14, heat('#5b76d8', P.g1, warm), 0.8 * (1 - under)));
    organ(c, id, ox, oy, wide, { warm: on * mix(1, 0.8, under), fine: !small });
  };
  if (under > 0.5) { candleIt(); holder(); } else { holder(); candleIt(); }
}

/**
 * doubleCandle(ctx, x, y, w, options): a candle that burns at both ends: an organ that runs far ahead. (x, y) = its middle, w = its length in px, rot = how it lies (0 = level).
 * twice 0..1 = the second flame, at its lower left end · lit 0..1 · short 0..1 = how much is burnt away already · lean = px both flames lean to the side
 */
export function doubleCandle(ctx, x, y, w, { t = 0, rot = -0.35, twice = 1, lit = 1, short = 0, small = false, lean = 0, glow = 2.6 } = {}) {
  const long = w * (1 - 0.6 * short);
  const thick = w * 0.095;
  scaled(ctx, x, y, 1, (c) => {
    const stick = limb([[-long / 2 + thick, 0], [0, w * 0.012], [long / 2 - thick, 0]], [thick * 0.96, thick, thick * 0.96], 20);
    form(c, stick, heat('#4a4378', '#e9c98c', lit), fade(0, thick, 0, -thick * 0.4, '#5d3a48', 0.8), ...[-1, 1].map((side) => fade((side * long) / 2, 0, side * long * 0.12, 0, '#fff3cf', 0.95 * (side < 0 ? twice : 1) * lit)));
    if (!small) for (const [at, len] of [[-0.44, 0.26], [-0.37, 0.14], [0.45, 0.2], [0.38, 0.11], [0.31, 0.2]]) form(c, (q) => all(limb(turnBack([[at * long, thick * 0.6], [at * long, thick * 0.6 + len * w * lin(0, 0.6, twice)]], rot), [w * 0.018, w * 0.026], 10))(q), '#ffe9b4', fade(0, thick, 0, w * 0.3, '#b98a5a', 0.6));
    for (const [side, on] of [[1, 1], [-1, twice]]) {
      if (on * lit <= 0.02) continue;
      c.save();
      c.translate((side * (long - thick * 0.7)) / 2, -thick * 0.1);
      c.rotate(-rot + side * 0.35);
      flame(c, 0, 0, w * 0.46 * (0.4 + 0.6 * on), { t: t * 1.25 + side, lit: on * lit, glow: small ? 0 : glow, wick: !small, lean: lean + side * w * 0.03 });
      if (small) halo(c, 0, -w * 0.2, w * 0.9, P.g3, 0.7 * on * lit, { grain: 0 });
      c.restore();
    }
  }, rot);
}
/** Points that hang straight down although their thing lies askew */
const turnBack = ([from, to], rot) => { const long = Math.hypot(to[0] - from[0], to[1] - from[1]); return [from, [from[0] + Math.sin(rot) * long, from[1] + Math.cos(rot) * long]]; };
