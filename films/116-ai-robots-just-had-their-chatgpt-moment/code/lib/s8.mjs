// What station 8 shares: the golden afternoon in apricot and plum, its two cooks with their hats, a slow way in, a flight through any outline, and the popcorn that fills the picture and turns into snow.
import { art, clamp, even, form, H, lin, memo, mix, orb, osc, prng, rgba, s2, scaled, sh, W } from '../../../../bausatz/index.mjs';
import { other } from './cast.mjs';
import { POPCORN, popped } from './kitchen.mjs';
import { lampFor, matter, part, plank } from './matter.mjs';
import { wall } from './s6.mjs';
import { flight } from './s6-fly.mjs';

// ── the light of this station ──
/** Walls from the shadow to the side of the low sun */
export const APRICOT = [[0, '#4b2c5e'], [0.36, '#93566f'], [0.7, '#e29a6b'], [1, '#ffe2ab']];
export const PLUM = [[0, '#1d1540'], [0.4, '#432a5e'], [0.75, '#8e5170'], [1, '#e6a277']];
/** The light of wall() for a picture that is painted once, 100 px larger than the screen on every side */
export const backWall = (c, key, light, stops) => {
  c.save();
  c.translate(100, 100);
  wall(c, key, light, stops);
  c.restore();
};
export const TIMBER = matter('#a8644e', '#ffc98a', '#51305a', '#fff0c8');
export const TIMBER_DARK = matter('#6d4052', '#e39a6c', '#2d1c46', '#ffd9a0');
export const TIN = matter('#a99bb8', '#ffe9cc', '#4d3f76', '#fffaf0');
export const SOOT = matter('#2a2150', '#8f5f7c', '#110d30', '#ffcf94');
export const LINEN8 = matter('#efdfcb', '#fffaf0', '#a98bb0', '#ffffff');
export const LEAF = matter('#5f8a63', '#e3dc8c', '#263c5c', '#fff6c0');

// ── the two cooks ──
export const COOKS = { same: other(3), market: other(1) };
const PUFF = even([[-50, -34, 1], [-66, -66], [-70, -104], [-46, -132], [-18, -128], [6, -146], [38, -138], [66, -112], [68, -72], [50, -34, 1]], 110, 0.55);
/** A chef's hat from the front. x, y = middle of the lower edge of its band, w = width of the band in px · squash = pressed flat, − = pulled up */
export function chefHat(ctx, x, y, w, { lamp, angle = 0, squash = 0, flip = false } = {}) {
  const size = w / 100;
  const at = lampFor(lamp, x, y, size, angle, flip);
  scaled(ctx, x, y, size, (c) => {
    c.scale(1 + 0.1 * squash, 1 - 0.22 * squash);
    part(c, PUFF, LINEN8, at, { edge: 0.05, wrap: 0.46 });
    for (const [a, b, bend] of [[-34, -40, -10], [-14, -10, -4], [8, 14, 3], [30, 40, 9]]) form(c, [[a - 1.4, -36], [a + 1.4, -36], [b + bend * 0.5, -108], [b + bend * 0.5 - 0.6, -108]], rgba('#8a6a9c', 0.55));
    part(c, plank(-51, -38, 102, 38, 3), LINEN8, at, { edge: 0.04 });
    form(c, plank(-51, -38, 102, 3, 1), rgba('#8a6a9c', 0.6));
  }, angle, flip);
}
/** Where the hat of personF at x, y, h sits when the head is not bowed */
export const hatOn = (x, y, h) => [x, y - 0.95 * h, 0.142 * h];

// ── camera ──
const nearer = (t, s, amount) => 1 + amount * lin(s.a - 0.7, s.b + 0.7, t);
/** The shot with a slow way in, amount 0.03 = 3 % nearer at its end (negative: back). middle = what it goes towards */
export const creep = (amount, draw, middle = [W / 2, H / 2]) => (ctx, t, s) => {
  const k = nearer(t, s, amount);
  scaled(ctx, middle[0] * (1 - k), middle[1] * (1 - k), k, (c) => draw(c, t, s));
};
/** Where a spot [x, y, r] of such a shot is at t */
export const creptTo = (amount, spot, middle = [W / 2, H / 2]) => (t, s) => {
  const k = nearer(t, s, amount);
  const [x, y, r] = typeof spot === 'function' ? spot(t, s) : spot;
  return [middle[0] + k * (x - middle[0]), middle[1] + k * (y - middle[1]), r * k];
};

/**
 * The way through a thing that both pictures have. a(t, s), b(t, next.s) = [x, y, r] of it in the old and the new picture, m = where it is largest, edge(r) = its outline round the origin,
 * draw(ctx, [x, y, r], v) = the thing itself on top while it changes from one into the other
 */
export const through8 = (a, b, { m = [960, 520, 420], lead = 0.5, dur = 1.1, edge, draw = null, beyond = false } = {}) => (next) => ({
  k: 'fn', lead, dur,
  fn(ctx, u, before, after, t, s) {
    flight(ctx, u, before, after, { a: a(t, s), b: b(t, next.s), m, beyond, ...(edge ? { edge } : {}), carrier: draw && ((c, spot, v) => draw(c, spot, v, t, s)) });
  },
});
/** A box as an outline round the origin: r = half its width, flat = height against width */
export const boxed = (flat, round = 0) => (r) => plank(-r, -r * flat, 2 * r, 2 * r * flat, round * r);

/** Everything drawn in fn is seen only inside the outline that path(ctx) draws */
export function inside(ctx, path, fn) {
  ctx.save();
  ctx.beginPath();
  path(ctx);
  ctx.clip();
  fn(ctx);
  ctx.restore();
}
/** A veil of one colour over everything, a 0..1 */
export const veil = (ctx, colour, a) => a > 0.004 && form(ctx, plank(-200, -200, W + 400, H + 400), rgba(colour, a));

/** Steam in front of the lens: large soft clouds that rise. strength 0..1 */
export function vapour(ctx, t, x, y, wide, high, strength, colour = '#ffe6cc') {
  if (strength <= 0) return;
  for (let i = 0; i < 9; i++) {
    const u = (t * 0.22 + i * 0.37) % 1;
    const side = ((i * 0.618) % 1) * 2 - 1;
    orb(x + side * wide * (0.5 + 0.5 * u) + 26 * osc(t, 1, i), y - high * u, wide * (0.28 + 0.34 * u), colour, 0.5 * strength * Math.sin(Math.PI * u), 1)(ctx);
  }
}

// ── the popcorn that fills the picture ──
const WIDE = 260;
/**
 * Every piece of 8.33 at its place, from the back to the front. x, y, w = where it lies and how wide it is when the picture is full · late 0..1 = when it comes · seed, turn, spin = its shape and how it tumbles ·
 * depth 0..1 = how near. Station 9 takes the same list, so that every flake was once one of these.
 */
export const POPS = memo('pops of station 8', () => {
  const random = prng(8331);
  const list = [];
  for (let layer = 0; layer < 3; layer++) {
    const pitch = [168, 178, 214][layer];
    for (let row = -1; row * pitch * 0.82 < H + pitch; row++) {
      for (let column = -1; column * pitch < W + pitch; column++) {
        const x = (column + (row % 2 ? 0.5 : 0)) * pitch + (random() - 0.5) * 60;
        const y = row * pitch * 0.82 + (random() - 0.5) * 50;
        list.push({ x, y, w: WIDE * [0.86, 1, 1.14][layer] * (0.9 + 0.2 * random()), late: clamp(layer * 0.17 + 0.44 * (1 - y / H) + 0.2 * random()), seed: Math.floor(random() * 12), turn: Math.floor(random() * 8), spin: (random() - 0.5) * 7, depth: (layer + random()) / 3, high: random() });
      }
    }
  }
  return list;
});
/** One piece as a kept picture. light = 'day' as in the pan, 'night' = as it looks as snow */
const popPicture = (seed, turn, light) => art(`station 8 pop ${seed} ${turn} ${light}`, 300, 300, (c) => popped(c, 150, 150, 256, { seed, angle: (turn / 8) * 2 * Math.PI, light: POPCORN[light], lamp: light === 'day' ? [-400, -1100] : [150, -1400] }));
/**
 * The popcorn of 8.33. u 0..1: 0 = nothing, 1 = no spot of the picture is free. Every piece bursts out of `from` = [x, y], flies in an arc to its place in POPS and hangs there, breathing with t.
 * place(piece, i) → { x, y, w, angle, a, night } changes single pieces on top of that: Station 9 lets them shrink, whiten and fall with it. At the end of 8.33 u is 1 and place is not used.
 */
export function popFill(ctx, u, t, { from = [960, 700], place = null } = {}) {
  POPS.forEach((piece, i) => {
    const fly = clamp((u - piece.late * 0.5) / 0.5);
    if (fly <= 0) return;
    const go = 1 - (1 - fly) ** 2.2;
    const peak = Math.min(piece.y, from[1]) - 260 - 420 * piece.high;
    const bend = [mix(from[0], piece.x, 0.5), peak];
    let spot = {
      x: (1 - go) ** 2 * from[0] + 2 * go * (1 - go) * bend[0] + go * go * piece.x + 7 * osc(t, 1, i * 1.7),
      y: (1 - go) ** 2 * from[1] + 2 * go * (1 - go) * bend[1] + go * go * piece.y + 6 * osc(t, 1, i * 2.3 + 1),
      w: piece.w * (0.24 + 0.76 * s2(clamp(fly * 1.5))) * (1 + 0.22 * Math.sin(Math.PI * fly) * piece.depth), angle: piece.spin * (1 - go) + 0.05 * osc(t, 1, i), a: 1, night: 0,
    };
    if (place) spot = { ...spot, ...place(piece, i, spot) };
    if (spot.a <= 0 || spot.w < 0.5) return;
    ctx.save();
    ctx.globalAlpha *= spot.a;
    ctx.translate(spot.x, spot.y);
    ctx.rotate(spot.angle);
    const wide = (spot.w * 300) / 256;
    ctx.drawImage(popPicture(piece.seed, piece.turn, 'day'), -wide / 2, -wide / 2, wide, wide);
    if (spot.night > 0) {
      ctx.globalAlpha *= spot.night;
      ctx.drawImage(popPicture(piece.seed, piece.turn, 'night'), -wide / 2, -wide / 2, wide, wide);
    }
    ctx.restore();
  });
}

// ── small things that come back ──
/** A shadow that lies on something */
export const lies = (ctx, outline, a = 0.45, colour = '#1a1240') => {
  ctx.save();
  ctx.globalAlpha *= a;
  form(ctx, outline, colour);
  ctx.restore();
};
/** A pane of low sun that lies on a wall or a floor, corners = its outline */
export const sunPatch = (ctx, corners, a = 0.5, colour = '#ffdf9c') => {
  const xs = corners.map(([x]) => x);
  const ys = corners.map(([, y]) => y);
  form(ctx, corners, null, sh(Math.min(...xs), Math.min(...ys), Math.max(...xs) + 300, Math.max(...ys) + 200, colour, a, 1.2));
};