// 3.49 · The water from your can drives the mill of the beginning. Nobody is there any more: the sacks fill themselves, golden light runs through them to the horizon,
// there the number rises like a sun, and at “all by themselves” one sack after the other ties itself up.
import {
  art, blob, circlePts, clamp, form, H, halo, limb, lin, memo, mix, mixHex, orb, P, plate, prng, rgba, s2, scaled, sh, spline, trace, W, widthOf,
} from '../../../../bausatz/index.mjs';
import { eye, outline } from './eye.mjs';
import { spin } from './machine.mjs';
import { mill, onTheWater, wayLength } from './mill.mjs';
import { discAt, WALL } from './needed.mjs';
import { smooth, timesOf } from './passage.mjs';
import { searchCamera, searching, searchPlan } from './s3_search.mjs';
import { clipped, type } from './s3_teile.mjs';

/** When what happens in 3.49 */
export function millionsPlan(s) {
  const a = s.r('3.49');
  const w = (phrase) => s.T.G(phrase, 0, a);
  const tens = w('tens');
  return { a, runs: a + 0.2, fills: a + 0.75, november: w('November'), clark: w('Clark'), tens, millions: w('millions'), all: w('all by'), alone: w('themselves'), end: s.r('3.50') };
}

/** Horizon on the screen, and the foot of the light on it: everything throws its shadow away from there */
const LINE = 352;
const LIGHT = [1392, LINE];
const SPOUT = [1.4, 12, -0.2]; // from here the water falls on the wheel
const HIGH = 2.9; // height of our eyes in metres
const TALL = 1.62; // height of a full sack in metres
const [GAP, STEP] = [1.8, 1.56]; // the same grid as the wall of discs in row 3.50, only larger: there every sack becomes a disc

const AWAY = Math.atan(((LIGHT[0] - W / 2) * Math.cos(0.08)) / 1250) - 0.13; // direction of that light in the world, seen from the first camera

/** The camera glides slowly ahead, the horizon stays where it is */
export function millionsCamera(t, p) {
  const u = clamp((t - p.a) / 7.5);
  const pitch = -0.08;
  return eye({ at: [9.4 + 0.35 * u, HIGH, -18.6 + 0.9 * u], yaw: -0.13, pitch, f: 1250, cy: LINE - 1250 * Math.tan(pitch) });
}
const dot = ([a, b, c], [d, e, f]) => a * d + b * e + c * f;
/** The three directions of a camera from eye() */
const basisOf = (see) => {
  const [cp, sp, cw, sw] = [Math.cos(see.pitch), Math.sin(see.pitch), Math.cos(see.yaw), Math.sin(see.yaw)];
  return see.basis ?? { ahead: [sw * cp, sp, cw * cp], up: [-sw * sp, cp, -cw * sp], right: [cw, 0, -sw] };
};
/** A camera like eye(), but given by the directions `ahead` and `up`, so that it may also look straight down */
function view({ at, ahead, up, f = 1250, cx = W / 2, cy = H / 2 }) {
  const norm = (v) => { const long = Math.hypot(...v); return v.map((value) => value / long); };
  const a = norm(ahead);
  const u = norm(up.map((value, i) => value - dot(up, a) * a[i]));
  const r = [u[1] * a[2] - u[2] * a[1], u[2] * a[0] - u[0] * a[2], u[0] * a[1] - u[1] * a[0]];
  const see = (point) => {
    const d = point.map((value, i) => value - at[i]);
    const deep = dot(d, a);
    const k = f / Math.max(0.05, deep);
    return [cx + dot(d, r) * k, cy - dot(d, u) * k, k, deep];
  };
  return Object.assign(see, { at, yaw: Math.atan2(a[0], a[2]), pitch: Math.asin(clamp(a[1], -1, 1)), roll: 0, f, near: 0.05, basis: { ahead: a, up: u, right: r }, cx, cy });
}
/** The point of the ground under a point of the screen, in metres */
function groundAt(see, sx, sy) {
  const cy = LINE - see.f * Math.tan(see.pitch);
  const [right, up] = [(sx - W / 2) / see.f, -(sy - cy) / see.f];
  const [cp, sp, cw, sw] = [Math.cos(see.pitch), Math.sin(see.pitch), Math.cos(see.yaw), Math.sin(see.yaw)];
  const dy = up * cp + sp;
  const ahead = cp - up * sp;
  const far = -see.at[1] / dy;
  return [see.at[0] + (right * cw + ahead * sw) * far, 0, see.at[2] + (-right * sw + ahead * cw) * far];
}
/* ---------- one sack ---------- */

const PRINTED = 0.53; // where on a sack the middle of its print lies, 0 = foot, 1 = top. It has to stay above the subtitles

const NIGHT = { base: '#8c82c8', lit: '#d8d2fb', dark: '#473a8a', deep: '#281f62' };
const DAWN = { base: '#a27a9e', lit: '#ffdf9c', dark: '#573a7c', deep: '#331f5c' };
/**
 * One sack that can tie itself up. (x, y) = the middle of its foot, h = px of a full one
 * full 0..1 = how much is in it · tied 0..1 = how far its cord has been pulled · squash −1..1 = pressed flat or stretched · tone { base, lit, dark, deep }
 * l, r 0..1 = light on its sides, top 0..1 = light from above and behind · gold 0..1 = shine of the flour · text (| = new line), ink, there 0..1 = how much of it can be read
 */
export function bag(ctx, x, y, h, { full = 1, tied = 0, squash = 0, tone = NIGHT, l = 0.6, r = 0.3, top: above = 0, gold = 1, text = '', ink = '#22113f', there = 1, seed = 1, sway = 0, size: big = null } = {}) {
  scaled(ctx, x, y, h / 100, (c) => {
    c.scale(1 + 0.12 * squash, 1 - 0.14 * squash);
    const f = clamp(full);
    const u = clamp(tied);
    const wobble = prng(200 + seed)();
    const belly = mix(23, 33, f ** 0.7);
    const up = mix(70, 100, f);
    const mouth = mix(mix(24, 21, f), 7.5, u);
    const neck = 15 * u;
    const bend = 3 * (wobble - 0.5);
    const lean = sway * 3;
    const turn = clamp((l - r) / 0.25, -1, 1); // which side is the lit one; when the light changes sides, both are the same for a moment
    const flank = (from, to, way, light, dark) => sh(from, 0, to, 0, turn * way > 0 ? tone.lit : tone.dark, (turn * way > 0 ? light : dark) * Math.abs(turn));
    const slack = 1 - f; // an empty one has creases, a full one is as round as a pear
    const left = [[-belly * mix(0.66, 0.84, slack), 0, 1], [-belly * mix(0.9, 0.95, slack), -2.6], [-belly * 1.05, -12 - 3 * f], [-belly * mix(1.12, 1.02, slack), -up * 0.36], [-belly * mix(0.99, 0.92, slack), -up * 0.6], [lean * 0.7 - mix(mouth + 3.5, mouth + 1, slack), -up * 0.84 + neck * 0.5], [lean - mouth, -up + neck, 1]];
    const right = [[lean + mouth, -up + neck, 1], [lean * 0.7 + mix(mouth + 3, mouth + 2, slack), -up * 0.83 + neck * 0.5], [belly * mix(1, 0.9, slack), -up * 0.59], [belly * mix(1.13, 1.05, slack), -up * 0.34 + bend], [belly * 1.05, -11 - 3 * f], [belly * mix(0.9, 0.95, slack), -2.4], [belly * mix(0.66, 0.84, slack), 0, 1]];
    const body = (q) => blob(q, [...left, ...right], { k: 0.45 });
    const open = 1 - u;
    if (open > 0.02) { // the back of its rim, and what is in it
      form(c, (q) => q.ellipse(lean, -up + neck * 0.4, mouth, mouth * 0.3, 0, 0, 7), tone.dark, sh(0, -up - mouth * 0.3, 0, -up + 2, tone.deep, 0.8));
      const level = -up + neck * 0.4 + mix(11, 1.2, f);
      if (f > 0.02) form(c, (q) => q.ellipse(lean, level, mouth * 0.93, mouth * 0.26, 0, 0, 7), P.g2, orb(lean, level, mouth, P.g0, 0.95 * gold));
    }
    if (u > 0.02) { // the ruffle above the cord
      const m = mouth;
      const spread = mix(1, 1.6, u);
      const tips = [[-0.8 * m, -up + neck, 1], [-spread * m, -up + 4], [-1.2 * m, -up - 3 * u, 1], [-0.4 * m, -up + 2, 1], [0.13 * m, -up - 5 * u, 1], [0.67 * m, -up + 2, 1], [1.46 * m * mix(0.7, 1, u), -up - 2 * u, 1], [spread * 0.92 * m, -up + 5], [0.8 * m, -up + neck, 1]].map(([px, py, corner]) => [lean + px, py, corner]);
      c.save();
      c.globalAlpha *= Math.min(1, u * 3);
      form(c, (q) => blob(q, tips, { k: 0.35 }), tone.base, flank(lean - 13, lean - 2, 1, 0.7, 0.7), flank(lean + 13, lean + 3, -1, 0.7, 0.7), above > 0 && sh(0, -up - 7, 0, -up + 12, tone.lit, 0.95 * above));
      c.restore();
    }
    form(c, body, tone.base,
      flank(-belly * 1.1, -belly * 0.25, 1, 0.9 * l, 0.8),
      flank(belly * 1.1, belly * 0.2, -1, 0.95 * r, 0.8),
      sh(0, 2, 0, -up * 0.36, tone.dark, 0.8),
      above > 0 && sh(0, -up + neck - 4, 0, -up * 0.62, tone.lit, 0.85 * above));
    if (gold > 0 && f > 0.02 && open > 0) form(c, body, null, sh(0, -up - 2, 0, -up * 0.55, P.g2, 0.75 * gold * open)); // the flour shines through the linen
    const short = text ? 0.34 : 1; // no fold runs through what is printed on it
    for (const [side, long, thick] of [[-0.6, 0.52 * mix(short, 1, 0.35), 6], [0.55, 0.44 * mix(short, 1, 0.35), 5.5], [0.05, 0.32 * short, 4], [-0.25, 0.4 * short, 3.5 * u], [0.26, 0.5 * short, 4 * u]]) { // folds from the neck down
      if (thick < 0.3) continue;
      const from = [lean + side * mouth, -up + neck + 2];
      const to = [side * belly * mix(0.8, 1.05, 1 - f), -up + neck + long * up];
      form(c, limb([from, [mix(from[0], to[0], 0.45), mix(from[1], to[1], 0.5)], to], [0.4, thick * mix(0.42, 0.26, f), 0.4], 10), rgba(tone.dark, 0.6));
    }
    for (const [side, lift] of [[-1, 9], [1, 11]]) form(c, limb([[side * belly * 0.98, -lift], [side * belly * 0.6, -lift * 0.55], [side * belly * 0.3, -lift * 0.75]], [0.4, 1.5, 0.3], 10), rgba(tone.dark, 0.55));
    if (open > 0.02) { // the rolled rim towards us
      const line = -up + neck * 0.4;
      const rim = (grow, down) => Array.from({ length: 13 }, (_, i) => { const a = (Math.PI * i) / 12; return [lean + (mouth + grow) * Math.cos(a), line + down + (mouth * 0.3 + grow) * Math.sin(a) + (down ? 0.75 * Math.sin(i * 2.3 + seed) : 0)]; });
      form(c, (q) => blob(q, [...rim(0.9, 0), ...rim(1.3, 3.4).reverse()], { k: 0.4 }), mixHex(tone.base, tone.lit, 0.8), sh(-mouth, 0, 0, 0, tone.dark, 0.55), sh(0, line + 12, 0, line + 3, tone.dark, 0.5));
    }
    { // the cord: loose under the rim, then pulled tight round the neck
      const half = mix(mouth * 1.06 + 1, 8.4, u);
      const at = -up + mix(8.5, neck, u);
      form(c, (q) => { q.ellipse(lean, at, half, half * mix(0.3, 0.12, u) + 1.5, 0, 0, Math.PI); q.ellipse(lean, at - 1, half, half * mix(0.3, 0.12, u) - 0.9, 0, Math.PI, 0, true); q.closePath(); }, '#b8683f', sh(0, at + 6, 0, at + 1, '#5a2c36', 0.7));
      const drop = mix(half * 0.3 + 1, 2, u);
      const tail = text ? 0.6 : 1; // its ends stay above what is printed on it
      for (const side of [-1, 1]) form(c, limb([[lean + side * 1.2, at + drop], [lean + side * mix(4, 9, u) + sway * 5, at + drop + tail * mix(9, 5, u)], [lean + side * mix(6, 14, u) + sway * 9, at + drop + tail * mix(17, 13, u)]], [1.1, 0.95, 1.5], 12), '#b8683f');
      form(c, circlePts(lean, at + drop, mix(1.2, 2.5, u), 12), '#8d4a34');
    }
    if (text && there > 0) {
      const lines = text.split('|');
      const size = big ?? Math.min(15, 50 / Math.max(...lines.map((line) => line.length)) / 0.42);
      lines.forEach((line, i) => type(c, line, 0, -up * PRINTED + (i - (lines.length - 1) / 2) * size * 1.02 + size * 0.34, { size, align: 'center', color: ink, a: there }));
    }
  });
}

/** Half the width of a full tied sack at a height, both in its own units (100 = its height) */
const PROFILE = [[0, 22], [3, 30], [14, 35], [34, 37.2], [50, 35.6], [60, 32], [67, 25], [72, 17.5], [77, 11.5], [85, 7.8]];
const widthAt = (up) => { const i = Math.max(1, PROFILE.findIndex(([h]) => h >= up)); const [[h0, r0], [h1, r1]] = [PROFILE[i - 1], PROFILE[i]]; return mix(r0, r1, clamp((up - h0) / (h1 - h0))); };
/** A tied sack seen from above. (x, y) = the middle of its foot, h = px of its height, above = how far we look down on it in radians: 0 from the side, a quarter turn = straight from above */
export function bagFromAbove(ctx, x, y, h, above, { tone = DAWN, seed = 1, l = 0.3, r = 0.8, text = '', ink = '#22113f', size = 10 } = {}) {
  const [flat, high] = [Math.sin(above), Math.cos(above)];
  const at = (radius, angle, up) => [radius * Math.cos(angle), -up * high + radius * flat * Math.sin(angle)];
  const rings = (from, to, count) => outline(Array.from({ length: count }, (_, i) => mix(from, to, i / (count - 1))).flatMap((up) => Array.from({ length: 26 }, (_, k) => at(widthAt(up), (k / 26) * 2 * Math.PI, up))));
  scaled(ctx, x, y, h / 100, (c) => {
    const pieces = [rings(0, 48, 8), rings(44, 61, 4), rings(57, 68, 4), rings(65, 74, 4), rings(71, 85, 5)]; // each of them is round, together they have a neck
    const [top, low] = [-60 * high - 33 * flat, 34 * flat];
    form(c, (q) => { for (const piece of pieces) trace(q, piece); }, tone.base,
      sh(0, low + 4, 0, mix(low, top, 0.55), tone.dark, 0.85),
      sh(-40, 0, -8, 0, l > r ? tone.lit : tone.dark, l > r ? 0.85 * l : 0.6), sh(40, 0, 8, 0, r >= l ? tone.lit : tone.dark, r >= l ? 0.85 * r : 0.6),
      sh(0, top - 26 * high - 3, 0, mix(top, low, 0.42), tone.lit, 0.9));
    const random = prng(310 + seed);
    for (let i = 0; i < 15; i++) { // the folds run from the knot over its shoulders, all the way round
      const angle = ((i + 0.35 * random()) / 15) * 2 * Math.PI;
      const seen = Math.sin(angle) * high + 0.75 * flat; // is this side turned to us?
      const end = text ? mix(66, 70, random()) : mix(26, 48, random()); // none of them runs through what is printed
      if (seen < 0.16) continue;
      const line = [84, 78, 71, mix(71, end, 0.4), end].map((up) => at(widthAt(up) * 0.985, angle + 0.05 * (84 - up) / 40, up));
      form(c, limb(line, [0.5, 1.5, 1.9, 1.5, 0.3], 14), rgba(tone.dark, 0.62 * clamp(seen * 2)));
    }
    const star = Array.from({ length: 14 }, (_, i) => { // the ruffle: a crown, and from above a rosette
      const tip = i % 2 === 0;
      const angle = (i / 14) * 2 * Math.PI + 0.3;
      return [...at((tip ? 13 : 8.4) * (0.9 + 0.2 * random()), angle, tip ? 95 + 10 * random() : 91), tip ? 1 : 0];
    });
    const collar = Array.from({ length: 9 }, (_, i) => at(8, (i / 8) * Math.PI, 85));
    form(c, (q) => { blob(q, star, { k: 0.3 }); blob(q, outline([...star, ...collar].map(([px, py]) => [px, py])).map(([px, py]) => [px * 0.93, py]), { k: 0.2 }); }, tone.base, sh(-13, 0, -1, 0, l > r ? tone.lit : tone.dark, 0.6), sh(13, 0, 2, 0, r >= l ? tone.lit : tone.dark, 0.6), sh(0, -104 * high - 11 * flat, 0, -94 * high + 6 * flat, tone.lit, 0.5 + 0.4 * flat));
    for (let i = 0; i < 7; i++) form(c, limb([at(1.5, (i / 7) * 6.283 + 0.6, 92), at(10.5, (i / 7) * 6.283 + 0.6, 95)], [0.9, 0.2], 5), rgba(tone.dark, 0.6 * flat));
    if (flat < 0.7) for (const side of [-4, 0.6, 4.6]) form(c, limb([[side * 0.6, -86 * high], [side * 1.1, -95 * high]], [0.9, 0.3], 5), rgba(tone.dark, 0.6 * (1 - flat / 0.7)));
    form(c, (q) => q.ellipse(0, -85 * high, 8.8, 8.8 * flat + 1.2, 0, 0, Math.PI), null);
    form(c, (q) => { q.ellipse(0, -84 * high, 9, 9 * flat + 1.6, 0, 0, Math.PI); q.ellipse(0, -84 * high - 2.6 * high, 8.6, 8.6 * flat + 0.2, 0, Math.PI, 0, true); q.closePath(); }, '#b8683f'); // the cord
    if (flat > 0.5) form(c, (q) => q.ellipse(0, -96 * high, 2.6, 2.6 * flat, 0, 0, 7), tone.dark);
    if (text && high > 0.2) {
      const lines = text.split('|');
      c.translate(0, 30 * flat);
      c.scale(1, high);
      lines.forEach((line, i) => type(c, line, 0, -100 * PRINTED + (i - (lines.length - 1) / 2) * size * 1.02 + size * 0.34, { size, align: 'center', color: ink, a: clamp((high - 0.2) * 3) }));
    }
  });
}
/** … and as a small picture. step 1..8 = eighths of a quarter turn */
const abovePicture = (kind, step, px) => art(`bag above ${kind} ${step} ${px}`, px, Math.ceil(px * 1.6), (c) => bagFromAbove(c, px * 0.5, px * 1.13, px, (step / 8) * (Math.PI / 2), { seed: kind }));

/** The same sack as a small picture for the field. px = its height in the picture, far 0..4 = how much of the night lies in front of it, side: 0 by night, −1 | 1 = the light of the number comes from the left | right */
const bagPicture = (kind, level, far, side, px) => art(`bag ${kind} ${level} ${far} ${side} ${px}`, Math.ceil(px * 0.9), Math.ceil(px * 1.2), (c) => {
  const haze = side ? '#8a5a86' : '#2f2a78';
  const own = side ? DAWN : NIGHT;
  const tone = Object.fromEntries(Object.entries(own).map(([name, colour]) => [name, mixHex(colour, haze, (name === 'lit' ? 0.1 : 0.15) * far)]));
  bag(c, px * 0.45, px * 1.13, px, { full: level / 7, tied: level > 7 ? 1 : 0, seed: kind, tone, gold: 1, l: side ? (side < 0 ? 0.8 : 0) : 0.55, r: side > 0 ? 0.8 : 0.1, top: side ? 0.95 : 0 });
});

/* ---------- the sky, the field and its light ---------- */

const night = () => memo('millions night', () => plate(W + 120, 700, (x, y) => clamp((y / (LINE + 60)) ** 1.25), [[0, '#0a0d38'], [0.4, '#1d1b60'], [0.75, '#43307e'], [1, '#7a4a92']], { grain: 0.18, step: 6, seed: 491 }));
const dawn = () => memo('millions dawn', () => plate(W + 120, 700, (x, y) => clamp(1.12 - Math.hypot((x - 60 - LIGHT[0]) / 1500, (y - 60 - LINE) / 640)), [[0, '#2a1c66'], [0.35, '#5f3584'], [0.6, '#a94f7e'], [0.82, '#dd7a63'], [1, '#f2a75e']], { grain: 0.2, step: 6, seed: 492 }));
const stars = () => memo('stars over the mill', () => { const random = prng(495); return Array.from({ length: 60 }, () => [W * random(), 250 * random() ** 1.3, 0.9 + 1.7 * random() ** 3, random()]); });
/** The far end of the field, where a sack is only a dot: a mass of heads that melts into the horizon */
const farEnd = (side) => memo(`millions farEnd ${side}`, () => plate(W + 120, 70, (x, y) => clamp(0.12 + 0.75 * (1 - y / 64) + 0.2 * Math.sin(y * 2.1 + 0.4 * Math.sin(x * 0.21)) * (y / 70)), side ? [[0, '#6d4680'], [0.5, '#b0758c'], [1, '#ffcf8e']] : [[0, '#4d449a'], [0.6, '#5c50a8'], [1, '#6a57a8']], { grain: 0.5, step: 2, seed: 493 }));

/** Long thin clouds. dawn 0..1 = the light of the number from below */
function clouds(ctx, t, p, light) {
  for (const [x, y, wide, high, seed] of [[1180, 116, 520, 13, 1], [1640, 214, 460, 11, 2], [930, 262, 380, 9, 3], [1840, 68, 420, 10, 4], [560, 176, 300, 8, 5]]) {
    const at = x - 7 * (t - p.a);
    const points = Array.from({ length: 9 }, (_, i) => [at - wide / 2 + (wide * i) / 8, y - high * Math.sin((Math.PI * i) / 8) * (0.7 + 0.5 * Math.sin(i * 1.9 + seed))]);
    form(ctx, (c) => { blob(c, [[at - wide / 2, y, 1], ...points.slice(1, -1), [at + wide / 2, y, 1], [at + wide * 0.2, y + 0.34 * high], [at - wide * 0.24, y + 0.3 * high]], { k: 0.45 }); }, mixHex('#4a3a8c', '#c0607c', Math.round(16 * light) / 16),
      sh(0, y + high * 0.6, 0, y - high * 0.9, mixHex('#7a559e', '#ffd08a', Math.round(16 * light) / 16), 0.85));
  }
}
/** The number as a block of standing letters, w × 292 px: both lines are equally wide */
const BLOCK = { w: 880, h: 300 };
const block = () => art('tens of millions', BLOCK.w + 80, BLOCK.h + 60, (c) => {
  const style = { font: 'sans', weight: 800, sp: -1 };
  const lines = ['TENS OF', 'MILLIONS'].map((text) => {
    const size = (100 * BLOCK.w) / widthOf(c, text, { ...style, size: 100 });
    return { text, size, high: 0.727 * size };
  });
  const gap = BLOCK.h - lines[0].high - lines[1].high;
  const feet = [30 + lines[0].high, 30 + lines[0].high + gap + lines[1].high];
  lines.forEach(({ text, size }, i) => {
    for (let k = 14; k >= 1; k--) type(c, text, 40 - 0.75 * k, feet[i] + 0.62 * k, { ...style, size, color: mixHex('#d98242', '#7a3346', k / 14) }); // as thick as a wall
    type(c, text, 40, feet[i], { ...style, size, color: P.g0 });
  });
});

/** How bright the number has risen, 0..1, and how far it still stands below the horizon in px */
const risen = (t, p) => {
  const u = s2(lin(p.tens - 0.1, p.millions + 0.62, t));
  return { u, below: (BLOCK.h + 40) * (1 - u), light: smooth(p.tens - 0.25, p.millions + 0.5, t) };
};
/** When the flour comes into a sack whose foot is at y on the screen, and when its cord is pulled */
const fillsAt = (y, p) => p.fills + 2.05 * clamp((H - 60 - y) / (H - 60 - LINE)) ** 1.15;
const tiesAt = (y, p) => p.all - 0.05 + 0.95 * clamp((H - 60 - y) / (H - 60 - LINE)) ** 1.2;

/** The three sacks right in front of us: where they stand on the screen at the beginning, how high they are in metres, what is printed on them */
const FRONT = [
  { sx: 1030, sy: 966, high: 1.86, text: 'BY|NOVEMBER', size: 14.6, seed: 2, fills: (p) => p.november - 0.1, ties: (p) => p.all },
  { sx: 1560, sy: 998, high: 2.02, text: "JACK CLARK'S|PREDICTION", size: 10.2, seed: 4, fills: (p) => p.clark - 0.25, ties: (p) => p.alone - 0.12 },
  { sx: 196, sy: 1215, high: 2.0, text: '', seed: 5, fills: (p) => p.fills - 0.3, ties: (p) => p.all + 0.25 },
];

/** The shadow of a sack at [x, z] metres, `high` times as large as usual: it lies away from the light on the horizon, so it comes towards us */
function shadowOf(see, x, z, high) {
  const [ax, az, rx, rz] = [-Math.sin(AWAY), -Math.cos(AWAY), Math.cos(AWAY), -Math.sin(AWAY)];
  let long = 2.9 * high;
  while (long > 0.2 && see([x + ax * long, 0, z + az * long])[3] < 0.9) long -= 0.2;
  const line = [[0, 0.42], [0.35, 0.47], [0.7, 0.32], [0.88, 0.12], [0.94, 0.11], [1, 0.2]].map(([share, half]) => [share * long, half * high]);
  const side = (way) => line.map(([far, half]) => see([x + ax * far + way * rx * half, 0, z + az * far + way * rz * half]));
  return [...side(-1), ...side(1).reverse()];
}

/** Which rows of the field the camera can see: [nearest z, farthest z] */
function rowsSeen(see) {
  const { ahead, up, right } = basisOf(see);
  const [cx, cy] = [see.cx ?? W / 2, see.cy ?? LINE - see.f * Math.tan(see.pitch)];
  let [low, high] = [Infinity, -Infinity];
  for (const [sx, sy] of [[-90, -60], [W + 90, -60], [-90, H + 160], [W + 90, H + 160]]) {
    const way = ahead.map((value, i) => value + (right[i] * (sx - cx) - up[i] * (sy - cy)) / see.f);
    const z = way[1] < -0.02 ? see.at[2] - (see.at[1] * way[2]) / way[1] : see.at[2] + 1e3 * Math.sign(way[2]);
    [low, high] = [Math.min(low, z), Math.max(high, z)];
  }
  return [Math.max(FIRST - 0.1, low - 2), Math.min(FAR, high + 2)];
}
const FIRST = -11; // where the first row stands
const FAR = 96;
/**
 * The field: every sack is where it is in the world. [near, far] = nearest and farthest z of the rows that are drawn · show.above = how far we look down on them in radians
 * show.even 0..1 = the sacks stand exactly in their grid · show.gone(i, row) = this one is hidden by its disc
 */
function field(ctx, see, t, p, [near, far], show = {}, shadowsOnly = false) {
  const sun = risen(t, p);
  const { ahead, right } = basisOf(see);
  const cx = see.cx ?? W / 2;
  const above = show.above ?? 0;
  const loose = 1 - (show.even ?? 0);
  const dy = -see.at[1];
  const xAt = (sx, dz) => { // the place of a row that lies at screen x
    const q = (sx - cx) / see.f;
    const x = -((right[1] - q * ahead[1]) * dy + (right[2] - q * ahead[2]) * dz) / (right[0] - q * ahead[0] || 1e-6);
    return x * ahead[0] + dy * ahead[1] + dz * ahead[2] > 0.3 ? see.at[0] + x : see.at[0] + 70 * Math.sign(sx - cx);
  };
  const [closest, farthest] = rowsSeen(see);
  const [zNear, zFar] = [Math.max(near, closest), Math.min(far, farthest)];
  const rows = [];
  const shadows = [];
  const whole = ctx.globalAlpha;
  for (let row = Math.ceil((zNear - FIRST) / STEP); FIRST + row * STEP < zFar; row++) rows.push(row);
  const eighth = (above / (Math.PI / 2)) * 8;
  const step = Math.min(8, Math.round(eighth));
  for (const row of rows.reverse()) {
    const z = FIRST + row * STEP;
    const [from, to] = [xAt(-90, z - see.at[2]), xAt(W + 90, z - see.at[2])];
    for (let i = Math.ceil(from / GAP - 1); i * GAP <= to; i++) {
      if (show.gone?.(i, row)) continue;
      const x = (i + (row % 2 ? 0.5 : 0)) * GAP + 0.2 * loose * Math.sin(row * 12.9 + i * 78.2);
      if (x < 6.9 && z > -3.4 && z < 3.4) continue; // the wheel
      if (z > -2.7 && z < 2.7) continue; // the race
      if (z < 0 && z > -5.2 && x > 3.4 && x < 7.6) continue; // a clearing, so that we see where the water lands
      const [sx, sy, k, deep] = see([x, 0, z + 0.12 * loose * Math.sin(row * 3.1 + i * 41.7)]);
      const size = TALL * k;
      if (deep < 1 || sy > H + 160 + size || sx < -size || sx > W + size) continue;
      if (FRONT.some((one) => { const [fx, fy] = one.now; return Math.abs(sx - fx) < 0.45 * size + 40 && sy > fy - 70; })) continue;
      if (shadowsOnly) {
        if (size > 15) shadows.push(shadowOf(see, x, z, 1));
        continue;
      }
      const starts = fillsAt(sy, p) + 0.22 * Math.sin(i * 5.3 + row * 9.1);
      const full = show.done ? 1 : s2(lin(starts, starts + 0.75, t));
      const ties = tiesAt(sy, p) + 0.16 * Math.sin(i * 7.7 + row * 3.3);
      const hop = !show.done && t > ties ? 0.16 * size * Math.max(0, Math.sin(Math.PI * lin(ties, ties + 0.3, t))) : 0;
      const kind = (i * 3 + row + 300) % 4;
      const px = size > 105 ? 190 : size > 46 ? 96 : size > 20 ? 44 : 22;
      const haze = Math.min(4, Math.round(5 * (1 - Math.exp(-deep / 48))));
      const soft = size > 40 && !show.done; // the large ones go softly from one picture to the next
      const filled = show.done ? 8 : t > ties ? 7 + (soft ? lin(ties, ties + 0.13, t) : 1) : 7 * full;
      const level = soft ? Math.floor(filled) : Math.round(filled);
      const more = soft ? filled - level : 0;
      const scale = size / px;
      if (step > 0) {
        ctx.drawImage(abovePicture(kind, step, px), sx - 0.5 * size, sy - 1.13 * size, size, Math.ceil(px * 1.6) * scale);
        continue;
      }
      const put = (picture) => ctx.drawImage(picture, sx - 0.45 * size, sy - 1.13 * size - hop, Math.ceil(px * 0.9) * scale, Math.ceil(px * 1.2) * scale);
      // no save and restore for each of two thousand sacks, that takes seconds
      for (const [side, alpha] of [[0, sun.light < 1 ? 1 : 0], [sx > LIGHT[0] ? -1 : 1, sun.light]]) {
        if (alpha <= 0) continue;
        ctx.globalAlpha = whole * alpha;
        put(bagPicture(kind, level, haze, side, px));
        if (more > 0.02) {
          ctx.globalAlpha = whole * alpha * more;
          put(bagPicture(kind, level + 1, haze, side, px));
        }
      }
      ctx.globalAlpha = whole;
    }
  }
  if (shadowsOnly && sun.light > 0) {
    form(ctx, (c) => { for (const points of shadows) trace(c, points); }, rgba('#33206e', 0.74 * sun.light * (show.shadow ?? 1)));
  }
}

/** Our side of the race: its edge of stones, and the ground up to our feet with the light of the number on it. [ox, oy] = how far the horizon has moved on the screen */
function bank(ctx, see, light, [ox, oy], warm = 0) {
  const edge = [[-34, 0, -1.3], [52, 0, -1.3], [52, -0.95, -1.3], [-34, -0.95, -1.3]].map(see);
  if (edge.some((point) => point[3] < 0.4) || Math.min(edge[0][1], edge[1][1]) > H + 60) return;
  const [a, b, c, d] = edge;
  form(ctx, [a, b, c, d], '#24245f');
  const area = [[a[0], a[1]], [b[0], b[1]], [W + 90, H + 90], [-90, H + 90]];
  form(ctx, area, '#37367f', sh(0, H + 40, 0, b[1] + 40, '#17164a', 0.95));
  if (light > 0) {
    clipped(ctx, area, (q) => {
      q.globalAlpha *= 0.94 * light;
      if (LINE + oy > -1140) q.drawImage(onGround(), -60 + ox, LINE + oy);
    });
  }
  if (warm > 0) form(ctx, area, rgba('#8a4c80', warm));
  const random = prng(471);
  const [stone, lit] = [mixHex('#46459a', '#c9786c', Math.round(12 * light) / 16), mixHex('#8a86e0', '#ffd592', Math.round(16 * light) / 16)];
  for (let x = -14; x < 48;) { // the edge of the race
    const wide = 0.8 + 0.5 * random();
    const corners = [[x + 0.05, 0.02, -1.32], [x + wide - 0.05, 0.02, -1.32], [x + wide - 0.05, 0.02, -1.95], [x + 0.05, 0.02, -1.95]].map(see);
    x += wide;
    if (corners[1][0] < -40 || corners[0][0] > W + 40) continue;
    form(ctx, (q) => blob(q, corners.map(([sx, sy]) => [sx, sy]), { k: 0.18 }), stone, sh(0, corners[0][1] - 1, 0, mix(corners[0][1], corners[2][1], 0.8), lit, 0.6));
  }
}
/** The race when the wheel is out of the picture: water between two walls */
function race(ctx, see, t) {
  const band = (z0, z1, y0, y1) => [[-3.6, y0, z0], [60, y0, z0], [60, y1, z1], [-3.6, y1, z1]].map(see);
  const water = band(1.35, -1.3, -0.35, -0.35);
  if (water.some((point) => point[3] < 0.4)) return;
  form(ctx, band(1.35, 1.35, 0, -0.35), '#1f1f5c');
  form(ctx, water, '#3b57bd', sh(water[3][0], water[3][1], water[0][0], water[0][1], '#1f2b7c', 0.9));
  const random = prng(31);
  for (let i = 0; i < 40; i++) {
    const [z, phase, long] = [-1.2 + 2.4 * random(), random(), 0.8 + 1.8 * random()];
    const x = 4.4 + ((phase * 34 + t * 2.4) % 34);
    const line = [see([x, -0.35, z]), see([x + long, -0.35, z])];
    if (line[0][3] > 0.5 && line[1][3] > 0.5) form(ctx, limb(line, [0.6, 0.032 * line[0][2]], 6), rgba(i % 3 ? '#d9f6ff' : '#8fb4ff', 0.8 * lin(38, 30, x) * lin(4.4, 6, x)));
  }
}
const onGround = () => memo('millions onGround', () => plate(W + 120, 1200, (x, y) => clamp(1.04 - Math.hypot((x - 60 - LIGHT[0]) / 1750, y / 1080)), [[0, '#4a2f86', 0], [0.28, '#8a4a86', 0.6], [0.6, '#dd7f69', 0.86], [1, '#ffd48a', 0.97]], { grain: 0.3, step: 4, seed: 494 }));

/**
 * 3.49. For the passages: show.see = another camera · show.above = how far we look down on the sacks, in radians · show.even, show.gone, show.done = see field()
 * show.warm 0..1 = the ground itself is warm (when the horizon has left the picture) · show.left = px that are drawn beyond the left edge
 */
export function millions(ctx, t, s, show = {}) {
  const p = millionsPlan(s);
  const see = show.see ?? millionsCamera(t, p);
  const sun = risen(t, p);
  const above = show.above ?? 0;
  const first = millionsCamera(p.a, p);
  for (const one of FRONT) { // they stand in the world, the camera glides past them
    one.at = groundAt(first, one.sx, one.sy);
    one.now = see(one.at);
  }
  const far = see([see.at[0] + 1e5 * Math.sin(AWAY), see.at[1], see.at[2] + 1e5 * Math.cos(AWAY)]); // where the light stands on the horizon
  const moved = show.see ? [far[0] - LIGHT[0], far[1] - LINE] : [0, 0];
  const line = LINE + moved[1];
  if (line > -60 && far[3] > 0) { // the sky, and in it the number
    ctx.save();
    ctx.translate(0, moved[1]);
    if (sun.light < 1) ctx.drawImage(night(), -60, -60);
    if (sun.light < 1) for (const [x, y, r, a] of stars()) form(ctx, circlePts(x, y, r, 8), rgba('#e4defc', (0.25 + 0.6 * a) * (1 - sun.light)));
    const wave = smooth(p.fills + 0.5, p.tens + 0.2, t); // the light of the open sacks at the end of the field
    if (wave > 0 && sun.light < 1) {
      ctx.save();
      ctx.translate(LIGHT[0] - 120, LINE);
      ctx.scale(1, 0.22);
      halo(ctx, 0, 0, 900, P.amber, 0.55 * wave * (1 - sun.light), { grain: 0.4 });
      ctx.restore();
    }
    if (sun.light > 0) {
      ctx.save();
      ctx.globalAlpha *= sun.light;
      ctx.drawImage(dawn(), -60, -60);
      ctx.restore();
    }
    ctx.translate(moved[0], 0);
    clouds(ctx, t, p, sun.light);
    if (sun.light > 0) {
      halo(ctx, LIGHT[0], LINE - 40 + 0.4 * sun.below, 640, P.amber, 0.6 * sun.light, { grain: 0.4 });
      ctx.save();
      ctx.beginPath();
      ctx.rect(-600, -200, W + 1200, LINE + 202);
      ctx.clip();
      ctx.drawImage(block(), LIGHT[0] - BLOCK.w / 2 - 40, LINE - BLOCK.h - 24 + sun.below);
      ctx.restore();
    }
    ctx.restore();
  }
  const top = Math.max(-60, line);
  form(ctx, (c) => c.rect(-60, top, W + 120, H - top + 60), '#2c2a72', line > -60 && sh(0, line, 0, line + 90, '#5a4a9a', 0.55)); // the plain
  const warm = (c) => { // light of the number on the ground
    if (show.warm > 0) form(c, (q) => q.rect(-60, top, W + 120, H - top + 60), rgba('#8a4c80', show.warm));
  };
  const behind = () => {
    if (line > -70) ctx.drawImage(farEnd(0), -60, line - 1);
    if (sun.light > 0) {
      ctx.save();
      ctx.globalAlpha *= sun.light;
      if (line > -70) ctx.drawImage(farEnd(1), -60, line - 1);
      if (line > -1140) ctx.drawImage(onGround(), -60 + moved[0], line);
      ctx.restore();
    }
    warm(ctx);
    field(ctx, see, t, p, [2.7, FAR], show, true);
    field(ctx, see, t, p, [2.7, FAR], show);
  };
  const wheelAt = see([5.2, 3.8, 0]);
  if (!show.see || (wheelAt[3] > 3 && wheelAt[0] > -60)) mill(ctx, { see, t, turn: spin(t, p.runs, 1.15, 0.9), source: SPOUT, house: false, ground: false, between: behind });
  else {
    behind();
    race(ctx, see, t);
  }
  bank(ctx, see, sun.light, moved, show.warm);
  field(ctx, see, t, p, [FIRST - 1, -2.7], show, true);
  field(ctx, see, t, p, [FIRST - 1, -2.7], show);
  const deepFront = 1 - clamp(above / 0.5);
  if (deepFront > 0) form(ctx, (c) => c.rect(-60, H - 240, W + 120, 320), null, sh(0, H + 90, 0, H - 200, '#160f44', (0.9 - 0.25 * sun.light) * deepFront)); // dark in front
  if (sun.light > 0) form(ctx, (c) => { for (const one of FRONT) if (one.now[3] > 0.9) trace(c, shadowOf(see, one.at[0], one.at[2], 1.15)); }, rgba('#2a1a60', 0.82 * sun.light));
  for (const one of FRONT) {
    const [x, y, k, deep] = one.now;
    const h = one.high * k;
    if (deep < 0.9 || y - h * Math.max(0.6, Math.cos(above)) > H + 80 || x < -h || x > W + h) continue;
    const starts = one.fills(p);
    const ties = one.ties(p);
    const full = s2(lin(starts, starts + 0.7, t));
    const u = s2(lin(ties - 0.12, ties + 0.16, t));
    const hop = 0.085 * h * Math.max(0, Math.sin(Math.PI * lin(ties + 0.1, ties + 0.42, t)));
    const squash = 0.5 * Math.sin(Math.PI * lin(starts + 0.35, starts + 1, t)) * 0.5 + 0.8 * Math.sin(Math.PI * lin(ties - 0.16, ties + 0.1, t)) - 0.5 * Math.sin(Math.PI * lin(ties + 0.1, ties + 0.36, t)) + 0.6 * Math.sin(Math.PI * lin(ties + 0.4, ties + 0.66, t));
    const mixTone = (name) => mixHex(NEAR[name], NEAR_DAWN[name], Math.round(16 * sun.light) / 16);
    const tone = { base: mixTone('base'), lit: mixTone('lit'), dark: mixTone('dark'), deep: mixTone('deep') };
    const lights = x > LIGHT[0] ? { l: 0.75, r: 0.2 } : { l: 0.35, r: 0.8 };
    if (full > 0 && u < 1) halo(ctx, x, y - h - hop, 0.55 * h, P.amber, 0.5 * full * (1 - u) * (1 - 0.5 * sun.light), { grain: 0.4 });
    if (above < 0.14) bag(ctx, x, y - hop, h, { full, tied: u, squash, tone, l: mix(0.6, lights.l, sun.light), r: mix(0.35, lights.r, sun.light), top: 0.95 * sun.light, seed: one.seed, text: one.text, size: one.size, there: smooth(starts + 0.05, starts + 0.55, t) });
    if (above > 0) {
      ctx.save();
      ctx.globalAlpha *= clamp(above / 0.1);
      bagFromAbove(ctx, x, y, h, above, { tone, seed: one.seed, ...lights, text: one.text, size: one.size });
      ctx.restore();
    }
  }
  if (sun.light > 0 && line > -300) { // it blinds over the horizon
    ctx.save();
    ctx.translate(moved[0], moved[1]);
    halo(ctx, LIGHT[0], LINE + 6, 560, P.amber, 0.35 * sun.light, { flat: 0.32, grain: 0.35 });
    ctx.restore();
  }
}
const NEAR = { base: '#a79bdb', lit: '#e6defd', dark: '#4d4092', deep: '#281f62' };
const NEAR_DAWN = { base: '#c39ab0', lit: '#ffe6ae', dark: '#5c3c80', deep: '#331f5c' };

/* ---------- the way into the wall of row 3.50 ---------- */

/** The field is the wall: metres of the wall per metre of the field, and which place of the field is its lower left corner. Row 9 of the field is the lowest row of the wall */
const SAME = WALL.x / GAP;
const CORNER = { x: 9.5 * GAP, z: FIRST + 9 * STEP - WALL.r / SAME };
/** From the way a camera stands before the wall to the way it stands over the field */
const overField = ({ at, ahead, up }) => ({ at: [at[0] / SAME + CORNER.x, -at[2] / SAME, at[1] / SAME + CORNER.z], ahead: [ahead[0], -ahead[2], ahead[1]], up: [up[0], -up[2], up[1]] });
const beforeWall = ({ at, ahead, up }) => ({ at: [(at[0] - CORNER.x) * SAME, (at[2] - CORNER.z) * SAME, -at[1] * SAME], ahead: [ahead[0], ahead[2], -ahead[1]], up: [up[0], up[2], -up[1]] });

/**
 * 3.49 → 3.50. The camera rises over the field and looks straight down: from above a tied sack is round, and its folds run from the knot like blades.
 * Every knot opens and is a disc. The field is the wall we have been lying on, and the camera sinks to its foot, where you already walk.
 */
export const sacksAreDiscs = {
  k: 'fn', lead: 0.8, dur: 1.95,
  fn(ctx, u, before, after, t, s) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const next = timesOf(s, '3.50', '3.52');
    const [p, q] = [millionsPlan(s), searchPlan(next)];
    const [first, last] = [millionsCamera(t, p), searchCamera(t, q)];
    const start = beforeWall({ at: first.at, ...basisOf(first) });
    const lift = smooth(0, 0.58, u); // from lying on it to looking straight at it
    const way = smooth(0.44, 1, u);
    const turn = 0.5 * smooth(0.52, 1, u);
    const high = [0.9, 4.95, -6.1]; // the highest point of the flight: from here the foot of the wall lies just below the picture, so that you come in from below
    const at = [smooth(0, 0.6, u), smooth(0.05, 0.62, u), smooth(0, 0.5, u)].map((share, i) => mix(mix(start.at[i], high[i], share), last.at[i], way));
    let [ahead, up] = [start.ahead.map((value, i) => mix(value, [0, 0, 1][i], lift)), start.up.map((value, i) => mix(value, [0, 1, 0][i], lift))];
    const [c, d] = [Math.cos(turn), Math.sin(turn)];
    [ahead, up] = [ahead, up].map(([x, y, z]) => [x * c + z * d, y, z * c - x * d]);
    const cy = mix(first([first.at[0] + 1e5 * Math.sin(first.yaw), first.at[1], first.at[2] + 1e5 * Math.cos(first.yaw)])[1] - 1250 * Math.tan(first.pitch), 459, way);
    const see = view({ at, ahead, up, cy });
    const field = view({ ...overField({ at, ahead, up }), cy });
    const above = Math.max(0, Math.asin(clamp(ahead[2] / Math.hypot(...ahead))) + first.pitch * (1 - smooth(0, 0.3, u))); // at first we look at them as the picture before does
    const opens = (i, row) => { // from the middle of the picture outwards
      const [x, y] = see([...discAt(i, row), 0]);
      return s2(lin(0, 0.17, u - 0.42 - 0.13 * Math.hypot((x - W / 2) / W, (y - H / 2) / H)));
    };
    const dark = smooth(0.42, 0.7, u);
    searching(ctx, t, next, {
      see, you: u > 0.56, grown: opens, back: dark, night: smooth(0.5, 0.74, u), lamp: smooth(0.62, 0.96, u),
      under: (c2) => millions(c2, t, s, { see: field, above, even: smooth(0.04, 0.36, u), done: u > 0.08, warm: 0.75 * lift, shadow: 1 - dark, gone: (i, row) => row >= 9 && opens(i - (row % 2 ? 9 : 10), row - 9) > 0.98 }),
    });
  },
};

/* ---------- the way out of the garden of row 3.48 ---------- */

/** So far the camera goes down, and where the earth begins and ends on this way (screen px of the garden) */
const DOWN = 1660;
const EARTH = { top: 1094, bottom: 1516, lowest: 1628 };
const edgeAt = (x) => EARTH.top + 5 * Math.sin(x * 0.011) + 3 * Math.sin(x * 0.037 + 1);
const roofAt = (x) => EARTH.bottom + 17 * Math.sin(x * 0.0083 + 2) + 11 * Math.sin(x * 0.023) + 6 * Math.sin(x * 0.061 + 4);
/** The earth under your garden, cut like a cake: turf, roots, stones. Its lower side is the roof over the mill */
const earth = () => art('earth under the garden', W + 120, EARTH.lowest - 1040, (c) => {
  c.translate(60, -1040);
  const xs = Array.from({ length: 108 }, (_, i) => -60 + i * 19.2);
  const random = prng(481);
  for (let i = 0; i < 46; i++) { // fine roots hang out of it
    const x = -40 + (W + 80) * random();
    const long = 24 + 62 * random();
    form(c, limb([[x, roofAt(x) - 12], [x + 9 * (random() - 0.5), roofAt(x) + long * 0.5], [x + 22 * (random() - 0.5), roofAt(x) + long]], [2.8, 1.9, 0.5]), i % 3 ? '#5b3f78' : '#8a68a0');
  }
  const whole = [...xs.map((x) => [x, edgeAt(x)]), ...xs.toReversed().map((x) => [x, roofAt(x)])];
  form(c, whole, '#4a2f62', sh(0, EARTH.top - 20, 0, EARTH.top + 130, '#6b4870', 0.75), sh(0, EARTH.bottom + 30, 0, EARTH.bottom - 210, '#1c1240', 0.92));
  clipped(c, whole, (q) => {
    for (const [y, tone, a] of [[1204, '#38234f', 0.75], [1296, '#5a3b74', 0.6], [1388, '#2f1d4a', 0.8]]) form(q, blobBand(y, 34), rgba(tone, a)); // layers
    for (let i = 0; i < 74; i++) { // stones
      const [x, y, r] = [-40 + (W + 80) * random(), mix(EARTH.top + 46, EARTH.bottom - 4, random()), 9 + 34 * random() ** 2.4];
      const tone = [['#7a68ae', '#b9a9e4', '#3f2f72'], ['#8d6f9c', '#d8b2c0', '#4a3268'], ['#5d558f', '#9a90d0', '#2f2660']][i % 3];
      const shape = Array.from({ length: 7 }, (_, k) => { const a = (k / 7) * 2 * Math.PI; const l = r * (0.8 + 0.35 * random()); return [x + l * 1.25 * Math.cos(a), y + l * 0.85 * Math.sin(a)]; });
      form(q, (o) => blob(o, shape, { k: 0.45 }), tone[0], sh(x + r, y + r, x - r * 0.2, y - r * 0.2, tone[2], 0.9), sh(x - r, y - r * 1.1, x, y - r * 0.1, tone[1], 0.75));
    }
    for (let i = 0; i < 15; i++) { // roots of your flowers
      const x = 1250 + 26 * i;
      const long = 60 + 120 * random();
      const line = [[x, EARTH.top - 6], [x + 14 * (random() - 0.5), EARTH.top + long * 0.35], [x + 34 * (random() - 0.5), EARTH.top + long * 0.7], [x + 60 * (random() - 0.5), EARTH.top + long]];
      form(q, limb(line, [4.4, 3.2, 2, 0.5]), '#c3a0bc', sh(x + 8, 0, x - 4, 0, '#7a5590', 0.7));
      for (const [k, side] of [[1, -1], [2, 1]]) form(q, limb([line[k], [line[k][0] + side * 16, line[k][1] + 18], [line[k][0] + side * 24, line[k][1] + 40]], [1.8, 1.2, 0.4]), '#b08fb4');
    }
    for (let i = 0; i < 230; i++) { const x = -60 + (W + 120) * random(); form(q, limb([[x, edgeAt(x) - 2], [x + 8 * (random() - 0.5), edgeAt(x) + 12 + 26 * random()]], [1.7, 0.4], 6), rgba('#c9b0cc', 0.55)); }
  });
  form(c, limb(xs.map((x) => [x, roofAt(x) - 3]), xs.map(() => 3.4), 108), rgba('#8f6cc0', 0.7)); // the evening over the mill on its lower edge
  for (let i = 0; i < 520; i++) { // the turf hangs over
    const x = -60 + (W + 120) * random();
    const up = random() < 0.55;
    const long = up ? 14 + 22 * random() : -(16 + 30 * random());
    form(c, limb([[x, edgeAt(x) + (up ? 8 : -8)], [x + 7 * (random() - 0.5), edgeAt(x) - long * 0.5], [x + 18 * (random() - 0.5), edgeAt(x) - long]], [3.6, 2.6, 0.4], 8), ['#17575c', '#2a7a70', '#0d3d50', '#3f9480'][i % 4]);
  }
}, 1);
/** One layer in the earth: a band across the whole picture */
const blobBand = (y, high) => (c) => blob(c, [...Array.from({ length: 13 }, (_, i) => [-80 + i * 175, y + 16 * Math.sin(i * 1.7 + y)]), ...Array.from({ length: 13 }, (_, i) => [2020 - i * 175, y + high + 14 * Math.sin(i * 2.3 + y * 2)])], { k: 0.45 });

/** The letter hangs over the edge of the lawn, page by page */
function hangingPages(ctx, t) {
  const [left, right] = [580, 1540];
  const page = 104;
  form(ctx, [[597, EARTH.top - 38], [1522, EARTH.top - 38], [right, EARTH.top - 8], [left, EARTH.top - 8]], '#efe6e2', sh(0, EARTH.top - 4, 0, EARTH.top - 30, '#fffaf0', 0.9)); // where it bends over the edge
  for (let i = 0; i < 3; i++) {
    const wind = (y) => 5 * Math.sin(t * 5 + y * 0.012) * (y / 300);
    const [y0, y1] = [EARTH.top - 10 + i * page, EARTH.top - 10 + (i + (i === 2 ? 0.72 : 1)) * page];
    const area = [[left + wind(y0 - 1084), y0], [right + wind(y0 - 1084), y0], [right + wind(y1 - 1084), y1], [left + wind(y1 - 1084), y1]];
    form(ctx, area, i % 2 ? '#c9bcdf' : '#efe6e2', sh(left - 40, 0, left + 380, 0, '#9fb8e0', 0.45), sh(right + 40, 0, right - 330, 0, '#ffe0b4', 0.7), sh(0, y1 + 6, 0, y0 + 20, '#6f5fa8', i % 2 ? 0.6 : 0.35));
    const random = prng(487 + i);
    for (let row = 0; row < 3; row++) {
      const y = y0 + 18 + row * 29;
      if (y + 12 > y1) break;
      form(ctx, (c) => c.rect(left + 66 + wind(y - 1084), y, (right - left) * (0.62 + 0.24 * random()), 12), rgba('#2b2262', 0.72));
    }
  }
  form(ctx, [[left, EARTH.top + 254], [right, EARTH.top + 254], [right - 10, EARTH.top + 292], [left - 4, EARTH.top + 288]], rgba('#160c36', 0.35)); // its shadow on the earth
}

/**
 * 3.48 → 3.49. We follow the water out of your can: it seeps into your flower bed, runs through the earth as a small shining stream
 * and falls out on the other side, on the wheel of the mill from the beginning.
 */
export const waterFalls = {
  k: 'fn', lead: 0.32, dur: 1.3,
  fn(ctx, u, before, after, t, s) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const down = DOWN * s2(u);
    if (down < H + 80) {
      ctx.save();
      ctx.translate(0, -down);
      before(ctx);
      ctx.restore();
    }
    const see = millionsCamera(t, millionsPlan(s));
    if (down + H > EARTH.bottom - 40) {
      ctx.save();
      ctx.translate(0, DOWN - down);
      ctx.fillStyle = '#0a0d38';
      ctx.fillRect(-60, -240, W + 120, 184);
      after(ctx);
      ctx.restore();
    }
    ctx.save();
    ctx.translate(0, -down + 50 * (1 - smooth(0, 0.16, u))); // at first it lies just below the picture
    if (down < EARTH.lowest + 20) {
      ctx.drawImage(earth(), -60, 1040);
      const outlet = see(onTheWater((SPOUT[1] - 11) / wayLength(SPOUT), 0, { source: SPOUT }))[0]; // where the mill's water comes out of the earth
      const stream = spline([[1566, EARTH.top + 26], [1590, 1180], [1520, 1270], [1330, 1336], [1100, 1366], [900, 1398], [outlet + 34, 1440], [outlet + 2, EARTH.bottom - 6], [outlet, EARTH.bottom + 74]], 10);
      for (const [x, y, r] of [[1560, 1200, 150], [1210, 1352, 190], [860, 1410, 170], [outlet, 1490, 150]]) halo(ctx, x, y, r, '#5fb4ff', 0.5, { grain: 0.4 });
      form(ctx, limb(stream, [5, 9, 12, 14, 16, 19, 25, 30, 29], 90), rgba('#23307c', 0.85)); // its bed
      form(ctx, limb(stream, [2.5, 6, 8.5, 10.5, 12.5, 15.5, 22, 28, 29], 90), '#5f8fe6', sh(0, 1180, 0, 1490, '#d9f6ff', 0.6));
      const onIt = (share) => { const at = clamp(share) * (stream.length - 1); const i = Math.min(stream.length - 2, Math.floor(at)); return [0, 1].map((k) => mix(stream[i][k], stream[i + 1][k], at - i)); };
      for (let i = 0; i < 15; i++) { // light runs along with it
        const head = (i / 15 + t * 0.55) % 1;
        const piece = Array.from({ length: 6 }, (_, k) => onIt(head + k * 0.008)).map(([x, y]) => [x + 4 * Math.sin(i * 2.4), y + 5 * Math.cos(i * 3.1)]);
        form(ctx, limb(piece, [0.4, 2, 2.8, 2.8, 2, 0.4], 12), rgba('#effbff', 0.9 * lin(0, 0.06, head) * lin(1, 0.94, head)));
      }
      hangingPages(ctx, t);
    }
    ctx.restore();
  },
};
