// What several pictures of station 5 share: KJ's mother, his tiny jersey, the clear crib, and the brass hand wheel whose spokes are one letter.
import { art, blob, circlePts, clamp, dress, form, H, halo, limb, memo, mix, mixHex, orb, P, rgb, rgba, scaled, sh, trace, W } from '../../../../bausatz/index.mjs';
import { band } from './s3_teile.mjs';

const TURN = 2 * Math.PI;

// ── people ──
/** KJ's mother: dark blue, as large and as important as Kyle in every picture */
export const MOM = dress(['#36418f', '#ffd6a6', '#161c50'], 'light', { hair: '#6b4528', jaw: 0.92 });
/** White coats of the clinic: [base, lit edge, shadow] */
export const WHITES = ['#c9d2ee', '#ffffff', '#6c79b4'];

/** A colour that changes in steps, so that the pictures of the grain are used again */
export const step = (from, to, share, steps = 14) => mixHex(from, to, Math.round(clamp(share) * steps) / steps);
/**
 * The last thing in every picture that plays by day: the picture times itself, share 0..1. Light stays light, everything else gets deeper and stronger in colour,
 * so that the day is as deep as the nights of this film and not pale. For pictures without transparent places; type comes after it.
 * Black in soft light is exactly that square. Do not draw the page onto itself for it: whoever reads the page while he draws it loses the motion blur of the final render,
 * because all of its moments then show the last one
 */
export function deepen(ctx, share) {
  if (share <= 0.004) return;
  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalCompositeOperation = 'soft-light';
  ctx.globalAlpha *= share;
  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height);
  ctx.restore();
}
/** The colour one has to paint so that it comes out as this one when the picture is deepened by `share` afterwards */
export function before(colour, share) {
  if (share <= 0.004) return colour;
  const kept = 1 - share;
  return `#${rgb(colour).map((value) => Math.round((255 * (Math.sqrt(kept * kept + (4 * share * value) / 255) - kept)) / (2 * share)).toString(16).padStart(2, '0')).join('')}`;
}
/** Somebody in a picture that is deepened by `share`: coat and skin keep their own colours. Without it an orange jacket turns red, because the picture times itself takes more from its green than from its red. In steps, so that the pictures of the grain are used again */
export const byDay = (look, share, steps = 8) => {
  const n = Math.round(clamp(share) * steps);
  const own = DAYS.get(look) ?? DAYS.set(look, []).get(look);
  own[n] ??= { ...look, coat: look.coat.map((colour) => before(colour, n / steps)), skin: look.skin.map((colour) => before(colour, n / steps)) };
  return own[n];
};
const DAYS = new Map();
/**
 * A way at an even pace, 0..1: soft for the share a of the time at its start and b at its end. With a quarter at both ends it is never faster than 4/3 of its mean.
 * So a long zoom stays under 12 % a picture (more looks like a cut), and wheels or storeys that fly by stay under four tenths of their distance a picture (more, and they seem to run backwards)
 */
export function cruise(x, a = 0.25, b = a) {
  const [u, fast] = [clamp(x), 1 / (1 - (a + b) / 2)];
  if (u < a) return (fast * u * u) / (2 * a);
  return u > 1 - b ? 1 - (fast * (1 - u) ** 2) / (2 * b) : fast * (u - a / 2);
}
/** Moves by `way` and comes back: 0 at both ends of from … to, 1 in the middle */
export const hump = (t, from, to) => (t <= from || t >= to ? 0 : Math.sin(Math.PI * (t - from) / (to - from)) ** 2);

// ── the jersey ──
/** Its green: [base, lit, dark, line] */
export const GREEN = ['#1f9a68', '#a9f7d2', '#0b4a40', '#e9fff4'];
/** The figure 1 as a block letter: its middle at 0, 0, 100 units high. Its long stroke is the one that becomes a pipe */
export const ONE = [[-10, -50], [11, -50], [11, 34], [24, 34], [24, 50], [-24, 50], [-24, 34], [-9, 34], [-9, -26], [-24, -18], [-24, -36]];
/** The outline of the jersey: 100 units wide under the arms, its collar at 0. hang 0..1 = how far it has unfolded, sway −1 … 1 = its hem swings */
export const cut = (hang = 1, sway = 0) => {
  const low = (y) => y * hang;
  const right = [[15, -4], [30, -2], [48, 4, 1], [66, low(20)], [86, low(40), 1], [67, low(60), 1], [52, low(46), 1], [50, low(80)], [52, low(128), 1]];
  const hem = [[26, low(131)], [0, low(132)], [-26, low(131)]];
  const swung = ([x, y, ...rest]) => [x + 9 * sway * (y / 130) ** 2, y, ...rest];
  return [[0, 9], ...right, ...hem, ...right.toReversed().map(([x, y, ...rest]) => [-x, y, ...rest])].map(swung);
};
/** The outline as a path in the units of the picture, for a clip */
export const jerseyPath = (c, { hang = 1, sway = 0 } = {}) => blob(c, cut(hang, sway), { k: 0.4 });
/**
 * The jersey. (x, y) = the middle of its collar, size = px of 100 units (its width) · back: true = we see its back (no neckline) · one 0..1 = the figure on it, one: 0 leaves it out
 * hang 0..1 = unfolded, sway −1 … 1 · l, r, top = light from the sides and from above · tilt = radians
 */
export function jersey(ctx, x, y, size, { back = false, one = 1, hang = 1, sway = 0, l = 0.3, r = 0.9, top = 0, tilt = 0, tones = GREEN, shade = 0.75, under = 0 } = {}) {
  const [base, lit, dark, line] = tones;
  const shape = (c) => jerseyPath(c, { hang, sway });
  scaled(ctx, x, y, size / 100, (c) => {
    if (!back) form(c, (q) => q.ellipse(0, -1, 17, 8, 0, 0, 7), dark); // the inside of the collar
    form(c, shape, base,
      sh(0, 140 * hang, 0, 62 * hang, dark, shade), sh(-94, 40, -30, 34, l >= r ? lit : dark, 0.9 * Math.max(l, 0.5)), sh(94, 40, 30, 34, r >= l ? lit : dark, 0.9 * Math.max(r, 0.5)),
      top > 0 && sh(0, -14, 0, 26, lit, 0.8 * top), under > 0 && sh(0, 140, 0, 96, lit, 0.8 * under),
      (q) => { // the seams of the sleeves, two stripes round each of them, folds
        for (const side of [-1, 1]) {
          form(q, limb([[side * 47, 4], [side * 51, 24 * hang], [side * 52, 46 * hang]], [0.9, 1.1, 0.9], 12), rgba(dark, 0.85));
          for (const at of [0.62, 0.78]) form(q, limb([[side * mix(48, 88, at), mix(4, 40, at) * hang], [side * mix(51, 69, at), mix(46, 61, at) * hang]], [1.9, 1.9], 6), line);
          form(q, limb([[side * 34, 126 * hang], [side * 30, 92 * hang], [side * 38, 60 * hang]], [2.4, 1.7, 0.4], 14), rgba(dark, 0.5));
        }
        form(q, limb([[-15, -4], [-10, back ? 4 : 11], [0, back ? 6 : 17], [10, back ? 4 : 11], [15, -4]], [2.6, 2.6], 22), line);
      });
    if (one > 0) scaled(c, 5 * sway * 0.3, 70 * hang, 0.56, (q) => {
      q.scale(1, hang);
      q.globalAlpha *= one;
      form(q, ONE.map(([px, py]) => [px + 3, py + 3]), rgba(dark, 0.55));
      form(q, ONE, P.cream, sh(30, 60, -8, -14, '#c8c3dd', 0.65), sh(-30, -60, 4, -10, '#ffffff', 0.8));
    });
  }, tilt);
}

// ── the crib from the side ──
/** The knitted cap, seen from the side, r = its radius. The face looks away from us */
export function littleCap(c, x, y, r, { l = 0.9, r: right = 0.2 } = {}) {
  scaled(c, x, y, r / 40, (q) => {
    form(q, circlePts(37, -23, 8, 20), '#4fae98', sh(28, -30, 38, -20, '#c9ffe9', 0.8));
    form(q, circlePts(0, 0, 40, 50), '#f6e7c8', sh(-48, -34, 6, 4, '#fffdf0', l), sh(50, 40, -4, 0, '#cf9a72', 0.95), right > 0.5 && sh(52, -20, 10, 0, '#fffdf0', right), (z) => {
      for (const [at, tone, wide] of [[-0.42, '#4fae98', 4.4], [-0.02, '#7f9fe0', 3.6], [0.36, '#4fae98', 3]]) form(z, limb([[at * 40 - 10, 44], [at * 40 + 12, 0], [at * 40 + 22, -44]], [wide, wide, wide], 20), tone);
    });
  });
}
/**
 * The clear crib of the clinic from the side. (x, y) = the middle of its upper rim, k = px per unit, 250 units wide · the same as the shadow in 4.51 · bundle 0..1 = he lies in it, his head on the right
 * l, r = light from the sides · top = light from above
 */
export function cot(ctx, x, y, k, { t = 0, bundle = 1, l = 0.9, r = 0.2, top = 0, legs = 235, shade = 0.9 } = {}) {
  scaled(ctx, x, y, k, (c) => {
    const [bar, lit, dark] = ['#7f8be0', '#eef0ff', '#2a3290'];
    const light = (w) => [sh(-w, 0, -0.2 * w, 0, lit, 0.9 * l), sh(w, 0, 0.1 * w, 0, r > 0.5 ? lit : dark, 0.9 * Math.max(r, 0.6))];
    for (const s of [-1, 1]) { // legs, a bar, wheels
      form(c, limb([[s * 104, 78], [s * 104, legs - 12]], [5, 5], 6), bar, sh(s * 104 - 6, 0, s * 104 + 1, 0, lit, 0.9 * l), sh(s * 104 + 6, 0, s * 104, 0, dark, 0.9));
      form(c, circlePts(s * 104, legs - 7, 10, 20), '#39439e', sh(s * 104 - 10, legs - 14, s * 104, legs - 6, lit, 0.6 * l));
    }
    form(c, (q) => q.roundRect(-104, 152, 208, 7, 3), bar, ...light(110));
    if (bundle > 0) {
      const breath = 1.4 * Math.sin(t * 2.6);
      littleCap(c, 62, 1, 25, { l, r });
      form(c, (q) => blob(q, [[-104, 40, 1], [-100, 14], [-70, 2], [-20, -8 - breath], [24, -9 - breath], [44, 2], [54, 20], [56, 40, 1]]), '#f6e7c8', sh(-110, -20, -30, 16, '#fffdf0', l), sh(60, 44, 10, 0, '#cf9a72', 0.95),
        (q) => { for (const [at, tone] of [[-52, '#4fae98'], [-44, '#7f9fe0'], [6, '#4fae98'], [14, '#7f9fe0']]) form(q, limb([[at - 12, 42], [at, 14], [at + 16, -14]], [1.8, 1.8, 1.8], 14), tone); });
    }
    // the tub is clear: one sees the mattress through it
    form(c, [[-125, -2], [125, -2], [112, 84], [-112, 84]], rgba('#7f8be8', 0.62), sh(0, 92, 0, 30, dark, shade), sh(-130, 0, -90, 20, lit, 0.55 * l));
    form(c, (q) => q.roundRect(-110, 44, 220, 34, 8), rgba('#c9c4f2', 0.5));
    form(c, limb([[-106, 12], [-98, 70]], [2.4, 1.4], 10), rgba('#ffffff', 0.7 * l));
    form(c, (q) => q.roundRect(-131, -9, 262, 13, 6), '#a3adf2', ...light(132), top > 0 && sh(0, -12, 0, 2, '#fffdf0', top));
  });
}

// ── the wheel ──
/** Brass: [base, lit, dark, deep] */
export const BRASS = ['#c88b3c', '#ffe9b0', '#74401f', '#3a1f2a'];
const hoopAt = (outer, inner) => (c) => { c.moveTo(outer, 0); c.arc(0, 0, outer, 0, TURN); c.closePath(); c.moveTo(inner, 0); c.arc(0, 0, inner, 0, TURN, true); c.closePath(); };
/** The four letters as spokes: outlines in units where the rim reaches from 82 to 100. Their ends run into the rim, so the wheel is one piece */
const SPOKES = {
  A: [[[-9, -92], [9, -92], [76, 52], [57, 63], [-1, -62]], [[9, -92], [-9, -92], [-76, 52], [-57, 63], [1, -62]], [[-44, 8], [44, 8], [52, 26], [-52, 26]]],
  T: [[[-70, -56], [70, -56], [79, -37], [-79, -37]], [[-10.5, -50], [10.5, -50], [10.5, 90], [-10.5, 90]]],
  C: [band(8, 0, 64, 44, 0.72, TURN - 0.72, 60), [[-90, -9], [-42, -9], [-42, 9], [-90, 9]]],
  G: [band(6, 0, 64, 44, 0.02, TURN - 0.74, 60), [[-90, -9], [-46, -9], [-46, 9], [-90, 9]], [[14, -8], [70, -8], [70, 11], [14, 11]]],
};
/** One wheel at the origin, radius 100. The light always comes from the upper left, whatever the wheel does */
function wheel(c, letter, turn, { lit = 0, ill = 0 }) {
  const glow = Math.round(lit * 8) / 8;
  const tint = 0.3 * Math.round(ill * 8) / 8; // it stays brass, the violet comes from behind
  const [base, bright, dark, deep] = [step(step(BRASS[0], '#f0b04a', glow, 8), '#8c6a86', tint, 8), BRASS[1], step(BRASS[2], '#4a2f6a', tint, 8), BRASS[3]];
  const [cos, sin] = [Math.cos(-turn), Math.sin(-turn)];
  const sun = ([x, y]) => [x * cos - y * sin, x * sin + y * cos]; // a direction on the screen in the measures of the wheel
  const light = (from, to, colour, a) => sh(...sun(from), ...sun(to), colour, a);
  c.save();
  c.rotate(turn);
  for (let i = 0; i < 16; i++) { // the ridges for the hand
    const angle = (i / 16) * TURN;
    form(c, circlePts(98 * Math.cos(angle), 98 * Math.sin(angle), 7.5, 14), base, light([-110, -110], [40, 40], bright, 0.5), light([110, 110], [-20, -20], dark, 0.9));
  }
  for (const piece of SPOKES[letter]) form(c, piece, base);
  form(c, (q) => SPOKES[letter].forEach((piece) => { trace(q, piece); }), null, light([70, 70], [-30, -30], dark, 0.8), light([-80, -80], [10, 10], bright, 0.9));
  c.restore();
  form(c, hoopAt(100, 81), base, sh(84, 84, -8, -8, dark, 0.95), sh(-80, -84, 16, 20, bright, 0.95));
  form(c, hoopAt(100, 96.5), base, sh(70, 70, -20, -20, deep, 0.9), sh(-70, -76, 40, 44, '#fff8dc', 1));
  form(c, hoopAt(84, 81), base, sh(-60, -60, 10, 10, deep, 0.9), sh(60, 60, -10, -10, '#fff0c0', 0.9));
}
/** A wheel that does not turn, as a picture. state = 'lit' | 'dark' | 'ill' */
export const wheelPicture = (letter, state, density = 1) => art(`letter wheel ${letter} ${state} ${density}`, 240, 240, (c) => {
  c.translate(120, 120);
  form(c, circlePts(5, 8, 103, 60), rgba('#05072a', 0.5));
  wheel(c, letter, 0, { lit: state === 'lit' ? 1 : 0, ill: state === 'ill' ? 1 : 0 });
}, density);
/**
 * A brass hand wheel whose spokes are one letter. x, y = its middle, r = its radius in px, turn = radians: 0 = the letter stands upright, π = on its head
 * lit 0..1 = golden water behind it, ill 0..1 = violet water behind it · shadow 0..1 = the shadow on what lies behind · plate = the colour of a round plate behind the letter, so that it reads on a bright pipe
 */
export function letterWheel(ctx, x, y, r, letter, turn = 0, { lit = 0, ill = 0, shadow = 1, plate = null } = {}) {
  if (lit > 0) halo(ctx, x, y, 1.9 * r, P.amber, 0.5 * lit, { grain: 0.25 });
  if (ill > 0) halo(ctx, x, y, 2 * r, '#7a3fd0', 0.75 * ill, { grain: 0.3 });
  scaled(ctx, x, y, r / 100, (c) => {
    if (shadow > 0) form(c, circlePts(9, 13, 104, 90), rgba('#05072a', 0.5 * shadow));
    if (plate) form(c, circlePts(0, 0, 88, 70), plate, sh(-60, -66, 10, 16, '#04061f', 0.8), ill > 0 && orb(-70, 20, 130, '#8a4be0', 0.9 * ill), lit > 0 && orb(20, 30, 100, '#8a4a2c', 0.7 * lit));
    wheel(c, letter, turn, { lit, ill });
  });
}

/** A soft ring of light round (x, y) on the screen: the edge of a new world that spreads from there. wide = half its width in px */
export function ringGlow(ctx, x, y, r, wide, colour, a) {
  if (a <= 0) return;
  const light = ctx.createRadialGradient(x, y, Math.max(0, r - wide), x, y, r + wide);
  for (const [at, share] of [[0, 0], [0.3, 0.35], [0.5, 1], [0.7, 0.35], [1, 0]]) light.addColorStop(at, rgba(colour, share));
  ctx.save();
  ctx.globalAlpha *= a;
  ctx.globalCompositeOperation = 'screen';
  ctx.fillStyle = light;
  ctx.fillRect(-60, -60, W + 120, H + 120);
  ctx.restore();
}

// ── small helpers ──
/** The same list of numbers for every frame: make(random) runs once per key */
export const once = (key, make) => memo(`s5 ${key}`, make);
/** Draws a switch without the word NO: where it would only stick out of the lower edge of the picture or lie in the wet ground below the subtitles */
export function withoutNo(ctx, draw) {
  const { fillText } = ctx;
  ctx.fillText = (text, ...rest) => { if (text !== 'NO') fillText.call(ctx, text, ...rest); };
  try { draw(); } finally { delete ctx.fillText; }
}
/** A colour of light on dark ground that dies towards its edge, cheap: for lamps far away */
export function glimmer(ctx, x, y, r, colour, a = 1) {
  halo(ctx, x, y, r, colour, a, { grain: 0 });
  form(ctx, circlePts(x, y, 0.16 * r, 14), P.g0, orb(x, y, 0.16 * r, '#ffffff', 0.8));
}
