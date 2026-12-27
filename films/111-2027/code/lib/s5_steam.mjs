// 5.30 and 5.31, by day · Kyle is a steamfitter. The long stroke of the 1 on the jersey becomes a pipe, and he carries it on his shoulder right across the picture, with his trade standing on it.
// He drops its front end into the socket, heaves it up like a ladder until it stands, and steam shoots out of its top. He looks up, and it gets dusk. What comes then is in s5_coach.mjs.
// Metres: x to the right, y up, z away from us. His socket stands at 0.
import { c3i, circlePts, clamp, form, glide, H, halo, limb, mix, mixHex, P, prng, rgba, s2, scaled, sh, spline, W, words } from '../../../../bausatz/index.mjs';
import { handAt, POSE } from '../../../../bausatz/hands.mjs';
import { eye } from './eye.mjs';
import { smooth, timesOf } from './passage.mjs';
import { CAST } from './people.mjs';
import { body, RIGHT } from './s5_body.mjs';
import { inUnits, stand } from './s5_family.mjs';
import { beam, beams, crane, grownFrom, hardHat, roundLine, steam, tube } from './s5_steel.mjs';
import { byDay, deepen, once, step } from './s5_teile.mjs';
import { strokeOnScreen, walkWorld } from './s5_walk.mjs';

const TURN = 2 * Math.PI;
const F = 1500;
const EYE = 1.1; // height of the camera
const LINE = 660; // the horizon in the morning
const LONG = 3.9; // his pipe
const THICK = 0.065; // its radius
const SOCKET = 0.36;
const KYLE = 1.96;
const SHOULDER = 1.664; // the middle of the pipe when it lies on his shoulder
const SUN = [1580, LINE - 168];
const ASIDE = -(SUN[0] - W / 2) / F;

export function steamPlan(s) {
  const w = (phrase, id) => s.T.G(phrase, 0, s.r(id) - 0.1);
  const a = s.r('5.30');
  return {
    a, start: a - 0.45, fitter: w('steamfitter', '5.30'), b: s.r('5.31'), pipes: w('pipes', '5.31'), sites: w('sites', '5.31'), side: w('side', '5.31'), coaches: w('coaches', '5.31'), football: w('football', '5.31'), end: s.r('5.32'),
  };
}

// ── the way he goes, and the way of the pipe ──
/** Where he stands: metres from the socket. He walks, pushes himself under the pipe, and steps back to look at it */
const walksTo = (t, p) => glide(t, [[p.start - 0.3, -1.72 - 1.25 * (p.pipes - p.start + 0.3)], [p.pipes, -1.72], [p.pipes + 0.3, -1.46], [p.sites - 0.12, -0.5], [p.sites + 0.12, -0.44], [p.sites + 0.4, -0.46], [p.sites + 1, -0.86], [p.sites + 1.3, -0.88]]);
const cycleOf = (x) => x / 1.05;
const walking = (t, p) => 0.92 * (1 - smooth(p.pipes - 0.16, p.pipes + 0.12, t)) + 0.55 * smooth(p.pipes + 0.05, p.pipes + 0.3, t) * (1 - smooth(p.sites - 0.3, p.sites, t)) + 0.4 * smooth(p.sites + 0.3, p.sites + 0.5, t) * (1 - smooth(p.sites + 0.75, p.sites + 1.05, t));
/** How deep the tones of this hour are, see deepen() */
const depthAt = (dusk) => mix(0.86, 0.66, dusk);
/** Its front end and how steeply it stands: { foot: [x, y], turn: 0 = level, a quarter turn = upright } */
function pipeAt(t, p) {
  const x = walksTo(t, p);
  const step = Math.abs(Math.sin(TURN * cycleOf(x)));
  const heave = smooth(p.pipes + 0.02, p.pipes + 0.34, t);
  const over = [x - 0.02 + 0.1 * heave, mix(SHOULDER, 2.16, heave) + (KYLE * walking(t, p) * (13 * step - 6)) / 1000]; // it rests on his shoulder, then on his hands
  const falls = clamp((t - p.pipes + 0.42) / 0.42) ** 1.7;
  const foot = [mix(over[0] + 1.6, 0, falls), mix(over[1] - 0.02, SOCKET + 0.09, falls)];
  const lean = Math.atan2(over[1] - foot[1], foot[0] - over[0]);
  const last = clamp((t - p.sites + 0.34) / 0.34) ** 2.1;
  const after = Math.max(0, t - p.sites);
  return { foot: [foot[0], foot[1] - 0.09 * clamp((t - p.sites + 0.05) / 0.05)], turn: mix(lean, Math.PI / 2, last) + 0.014 * Math.exp(-8 * after) * Math.sin(40 * after) };
}
/** The point of the pipe that lies so many metres from its front end */
const along = ({ foot, turn }, far) => [foot[0] - far * Math.cos(turn), foot[1] + far * Math.sin(turn), 0];
/** His pipe between two points of the screen, a = its front end. metal 0..1 = 0: still the cream stroke on a jersey */
function hisPipe(ctx, a, b, r, dusk, { metal = 1, sun } = {}) {
  const day = ['#cfd3ee', '#ffffff', '#6268b4', '#ffd3a0'].map((colour, i) => (metal >= 1 ? colour : step([P.cream, '#ffffff', '#c8c3dd', P.cream][i], colour, metal)));
  tube(ctx, a, b, r, { sun, tones: day.map((colour, i) => tone(colour, ['#7565ae', '#ffb490', '#2f2c78', '#c06a7e'][i], dusk)), bands: metal > 0.2 ? [[0.004, 0.02], [0.972, 0.988]].map(([from, to]) => [from, to, 1 + 0.12 * metal]) : [], open: 0.3 * metal });
}

// ── the camera ──
/** 0 = close to him, 1 = we see the whole pipe */
const backAt = (t, p) => s2(clamp((t - p.b + 0.06) / 0.86));
export function steamEye(t, p) {
  const x = walksTo(t, p);
  const back = backAt(t, p);
  const deep = Math.exp(mix(Math.log(2.5), Math.log(8.5), back)) - 0.4 * smooth(p.pipes, p.sites + 0.6, t);
  return eye({ at: [mix(x - 0.55, -1.1, back), EYE, -deep], f: F, cx: W / 2, cy: LINE, near: 0.3 });
}
/** With him we look up at the top of the pipe: so many px everything sinks */
const liftAt = (t, p) => 96 * smooth(p.pipes + 0.1, p.sites + 0.16, t) + 82 * smooth(p.sites + 0.16, p.side - 0.12, t);
/** 0 = morning, 1 = dusk: the time runs while he looks up at his pipe */
const duskAt = (t, p) => smooth(p.sites + 0.42, p.side + 0.02, t);
export const tone = (morning, evening, dusk) => (dusk <= 0 ? morning : dusk >= 1 ? evening : mixHex(morning, evening, Math.round(dusk * 24) / 24));
/** Where the pipe stands on the screen: { x, top, foot, r }. From here on it is the mast of a floodlight */
export function pipeOnScreen(t, p) {
  const see = steamEye(t, p);
  const pipe = pipeAt(t, p);
  const [x, top, k] = see(along(pipe, LONG));
  const lift = liftAt(t, p);
  return { x, top: top + lift, foot: see(along(pipe, 0))[1] + lift, r: THICK * k };
}

// ── the sky ──
const SKY = [[0, '#ffe3b0', '#ffb07c'], [0.1, '#ffd9b4', '#f0947f'], [0.3, '#cdd0f2', '#a0589c'], [0.6, '#83acf0', '#4d3f9e'], [1, '#4a7fe0', '#1f2272']];
/** The sky above the horizon at y = line, dusk 0..1 */
export function openSky(ctx, line, dusk) {
  const g = ctx.createLinearGradient(0, line, 0, line - 760);
  for (const [up, day, evening] of SKY) g.addColorStop(up, mixHex(day, evening, dusk));
  ctx.fillStyle = g;
  ctx.fillRect(-BESIDE, -300, W + 2 * BESIDE, line + 302);
}
const BESIDE = 640; // px more on both sides, for the moment when the camera turns
/** The colour of the sun in the air around it, smooth, above y = line (or below it, for the ground) */
export function warmAir(ctx, x, y, r, colour, a, line, below = false) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  // orange over blue would be grey: farther out the warm light turns to rose first
  for (const [at, share, rose] of [[0, 1, 0], [0.18, 0.86, 0], [0.4, 0.52, 0.42], [0.66, 0.2, 0.75], [0.86, 0.05, 0.85], [1, 0, 0.85]]) g.addColorStop(at, rgba(below ? colour : mixHex(colour, '#d873b4', rose), a * share));
  ctx.fillStyle = g;
  if (below) ctx.fillRect(-BESIDE, line, W + 2 * BESIDE, H + 120 - line);
  else ctx.fillRect(-BESIDE, -300, W + 2 * BESIDE, line + 302);
}
/** Some clouds, their height counted from the horizon: [{ x, y, wide, high, speed }] */
export const someClouds = (name, seed, count, [low, high]) => once(`clouds: ${name}`, () => {
  const random = prng(seed);
  return Array.from({ length: count }, () => { const wide = mix(190, 520, random()); return { x: random() * 2300 - 190, y: -low - (high - low) * random(), wide, high: wide * mix(0.05, 0.09, random()), speed: mix(6, 16, random()) }; });
});
/** line = the horizon, gone = seconds they have been on their way. Whoever leaves the picture on the right comes in again on the left */
export function drawClouds(ctx, list, line, gone, dusk) {
  for (const one of list) {
    const round = W + 2 * one.wide + 200;
    const cx = ((((one.x + one.speed * gone + one.wide + 100) % round) + round) % round) - one.wide - 100;
    const y = line + one.y;
    if (y > line || y < -2 * one.high) continue;
    form(ctx, (c) => { c.moveTo(cx - one.wide, y); c.quadraticCurveTo(cx - 0.3 * one.wide, y - 2.1 * one.high, cx + one.wide, y - 0.2 * one.high); c.quadraticCurveTo(cx + 0.1 * one.wide, y + 1.4 * one.high, cx - one.wide, y); }, tone('#dfe4fb', '#8a5aa4', dusk), sh(0, y - 1.6 * one.high, 0, y + 0.4 * one.high, tone('#ffffff', '#5a489c', dusk), 0.85), sh(0, y + 1.2 * one.high, 0, y - 0.2 * one.high, tone('#ffe9c6', '#ff9f86', dusk), 0.85));
  }
}
function sky(ctx, t, dusk) {
  openSky(ctx, LINE, dusk);
  const [x, y] = [SUN[0], SUN[1] + 250 * dusk];
  warmAir(ctx, x, Math.min(y, LINE - 30), 900, tone('#ffd796', '#ff9a5e', dusk), 0.96, LINE);
  drawClouds(ctx, someClouds('over the building site', 5300, 9, [190, 750]), LINE, t - 890, dusk);
  if (y < LINE + 60) form(ctx, circlePts(x, y, 58, 70), tone('#fffbe8', '#ffd49a', dusk));
  halo(ctx, x, Math.min(y, LINE + 40), 230, tone('#fff6cf', '#ffb070', dusk), 0.95, { flat: 0.25, grain: 0 });
}
const hills = () => once('hills behind the building site', () => [[5301, 34, 26], [5302, 14, 26]].map(([seed, low, more]) => { const random = prng(seed); return Array.from({ length: 24 }, (_, i) => [-160 + i * 98, LINE - low - more * random() + 7 * Math.sin(i * 0.9 + seed)]); }));

// ── the building site ──
/** A steel frame: columns, beams, some braces. from = [x, z] of its left front corner, bays = [across, deep], size = [metres of a bay across, deep, floor height] */
function frame(ctx, see, { from, bays, size, floors, braces = [], up = 0.45, thick = 0.3 }, colours) {
  const [x0, z0] = from;
  const [nx, nz] = bays;
  const [dx, dz, dy] = size;
  for (let j = nz; j >= 0; j--) {
    const z = z0 + j * dz;
    const [base, lit] = colours[Math.min(j, colours.length - 1)];
    const [list, bright] = [[], []];
    for (let i = 0; i <= nx; i++) {
      const x = x0 + i * dx;
      const high = floors * dy + up * dy * ((i * 0.618 + j * 0.37) % 1 > 0.35 ? 1 : 0.3);
      list.push(beam(see, [x, 0, z], [x, high, z], thick), beam(see, [x, 0, z], [x, 0.22, z], 2.6 * thick));
      bright.push(beam(see, [x, 0, z], [x, high, z], thick, -0.38, 0.24));
      if (j < nz) for (let n = 1; n <= floors; n++) list.push(beam(see, [x, n * dy, z], [x, n * dy, z + dz], 0.8 * thick));
    }
    for (let n = 1; n <= floors; n++) {
      list.push(beam(see, [x0 - (n === floors ? 0 : 0.3 * dx), n * dy, z], [x0 + nx * dx, n * dy, z], 1.25 * thick));
      bright.push(beam(see, [x0, n * dy, z], [x0 + nx * dx, n * dy, z], 1.25 * thick, 0.42, 0.16));
    }
    for (const [i, n] of j ? [] : braces) list.push(beam(see, [x0 + i * dx, n * dy, z], [x0 + (i + 1) * dx, (n + 1) * dy, z], 0.45 * thick), beam(see, [x0 + (i + 1) * dx, n * dy, z], [x0 + i * dx, (n + 1) * dy, z], 0.45 * thick));
    beams(ctx, list, base);
    beams(ctx, bright, lit);
  }
}
/** Somebody far away on the steel: [x, y] = the feet on the screen, k = px per metre, busy = seconds, arm = where the hand is, in metres from the shoulder */
export function mate(ctx, [x, y], k, colour, helmet, [ax, ay], legs = 0) {
  const at = (px, py) => [x + px * k, y - py * k];
  form(ctx, (c) => {
    for (const line of [limb([at(-0.12 - legs, 0), at(-0.07, 0.5), at(-0.05, 0.95)], [0.09 * k, 0.1 * k, 0.12 * k], 8), limb([at(0.12 + legs, 0), at(0.09, 0.5), at(0.05, 0.95)], [0.09 * k, 0.1 * k, 0.12 * k], 8), limb([at(0, 0.9), at(0.01, 1.4)], [0.17 * k, 0.21 * k], 8), limb([at(0.06, 1.42), at(0.06 + 0.5 * ax, 1.42 + 0.5 * ay - 0.12), at(0.06 + ax, 1.42 + ay)], [0.09 * k, 0.08 * k, 0.07 * k], 8), circlePts(...at(0.02, 1.68), 0.13 * k, 16)]) { c.moveTo(...line[0]); for (const point of line) c.lineTo(...point); c.closePath(); }
  }, colour);
  form(ctx, (c) => { const [hx, hy] = at(0.02, 1.7); c.arc(hx, hy, 0.17 * k, Math.PI, 0); c.closePath(); c.rect(hx - 0.18 * k, hy - 0.02 * k, 0.42 * k, 0.05 * k); }, helmet);
}
function site(ctx, see, t, dusk) {
  for (const [n, tops] of hills().entries()) form(ctx, [...spline(tops, 6), [W + 200, LINE + 8], [-200, LINE + 8]], tone(['#bcb6e0', '#a09fd8'][n], ['#6a4a96', '#4a3a86'][n], dusk), sh(0, LINE + 9, 0, LINE - 66, tone('#ffe3bd', '#e8848a', dusk), n ? 0.4 : 0.75)); // the ramp begins below their foot, or a dark hair shows where it starts
  const far = tone('#98a0de', '#4f429a', dusk);
  const [cx, , ck] = see([-9, 0, 84]);
  crane(ctx, cx, LINE + 6, ck, far, { high: 17, way: -1, turn: 0.55 + 0.2 * Math.sin(0.3 * t), rope: 5 });
  const farLit = tone('#ffe9c8', '#d9808f', dusk);
  frame(ctx, see, { from: [-34, 70], bays: [5, 1], size: [5, 6, 3.4], floors: 3, up: 0.5, thick: 0.36 }, [[far, farLit], [tone('#b0b4e8', '#5b4ca6', dusk), farLit]]);
  // the ground: raw earth with the sky in it
  const g = ctx.createLinearGradient(0, LINE, 0, H + 40);
  for (const [at, day, evening] of [[0, '#f7cf9c', '#b86a7c'], [0.12, '#dcb0a4', '#8a5590'], [0.42, '#a590c6', '#5a4596'], [1, '#6a69bb', '#2f2f7c']]) g.addColorStop(at, mixHex(day, evening, dusk));
  ctx.fillStyle = g;
  ctx.fillRect(-BESIDE, LINE, W + 2 * BESIDE, H + 120 - LINE);
  warmAir(ctx, SUN[0], LINE + 10, 620, tone('#ffe2a0', '#ff9a72', dusk), 0.8, LINE, true);
  tracks(ctx, see, dusk);
  const near = tone('#5964ba', '#2e2c7c', dusk);
  const lit = tone('#ffdc9f', '#ff9f7a', dusk);
  const steel = { from: [6.6, 13], bays: [5, 2], size: [4.4, 5, 3.6], floors: 4, braces: [[1, 0], [1, 1], [3, 2]] };
  frame(ctx, see, steel, [[near, lit], [tone('#7a80ca', '#3d358c', dusk), tone('#ffe2b4', '#e88a84', dusk)], [tone('#9c9cd8', '#4d409a', dusk), tone('#ffe9c6', '#c8789a', dusk)]]);
  // two of his mates up there
  const dark = tone('#3c4498', '#1c1b5c', dusk);
  const up = (x, n) => see([x, n * 3.6 + 0.18, 13]);
  const [one, two] = [up(9.6, 1), up(13.4 + 0.25 * Math.sin(0.9 * t), 2)];
  mate(ctx, one, one[2], dark, tone('#f3f5ff', '#e6a0a0', dusk), [0.42, 0.1 + 0.16 * Math.sin(5 * t)]);
  mate(ctx, two, two[2], dark, tone('#f3f5ff', '#e6a0a0', dusk), [-0.3, -0.5], 0.05 * Math.sin(6 * t));
}
/** Ruts of the trucks and puddles with the sky in them */
function tracks(ctx, see, dusk) {
  const quads = [];
  for (const x of [-9.4, -7.7, 6.2, 7.9]) for (let z = 3; z < 60; z += 6) quads.push([[x + 0.02 * z, 0, z], [x + 0.34 + 0.02 * z, 0, z], [x + 0.34 + 0.02 * (z + 4.6), 0, z + 4.6], [x + 0.02 * (z + 4.6), 0, z + 4.6]].map((point) => see(point).slice(0, 2)));
  beams(ctx, quads, rgba(tone('#7f74bf', '#3a3180', dusk), 0.4));
  for (const [x, z, w, d] of once('puddles of the building site', () => [[-7.2, 7.6, 1.3, 1], [-2.6, 11, 1.9, 1.6], [2.4, 7.2, 1.2, 0.7], [-12, 15, 2.6, 2.4]])) {
    const rim = Array.from({ length: 30 }, (_, i) => { const a = (i / 30) * TURN; const r = 1 + 0.16 * Math.sin(3 * a + x) + 0.1 * Math.sin(5 * a + z); return see([x + w * r * Math.cos(a), 0, z + d * r * Math.sin(a)]).slice(0, 2); });
    const ys = rim.map(([, y]) => y);
    form(ctx, rim, tone('#9db0ec', '#7a4f9c', dusk), sh(0, Math.min(...ys), 0, Math.max(...ys), tone('#ffe6b8', '#ff9f80', dusk), 0.7));
  }
}
/** The stack from which he took his pipe */
function stack(ctx, see, dusk) {
  const r = 0.075;
  const [z, x0, x1] = [2.4, -9.4, -4.9];
  const tones = [tone('#c3c8ea', '#6a5aa8', dusk), tone('#ffffff', '#d98a90', dusk), tone('#5b62b2', '#2c2a72', dusk), tone('#ffd3a0', '#b8627e', dusk)];
  for (const x of [x0 + 0.5, x1 - 0.7]) { const [sx, sy, k] = see([x, 0, z]); form(ctx, (c) => c.rect(sx - 0.09 * k, sy - 0.1 * k, 0.18 * k, 0.14 * k), tone('#8a6a72', '#4a3568', dusk)); }
  for (const [row, count] of [[0, 4], [1, 3], [2, 2]]) for (let i = count - 1; i >= 0; i--) {
    const [y, own] = [0.1 + r + row * 1.72 * r, z + (i - (count - 1) / 2) * 2 * r];
    const shift = 0.12 * Math.sin(7 * row + 3 * i);
    const [a, b] = [see([x0 + shift, y, own]), see([x1 + shift, y, own])];
    tube(ctx, b, a, r * b[2], { tones, open: 0.34 });
  }
}
/** The pipeline on its concrete blocks and the socket that still waits for a pipe. front = only the socket, before his pipe */
function pipeline(ctx, see, dusk, front) {
  const tones = [tone('#a9b2e6', '#5d4fa2', dusk), tone('#ffffff', '#e39a94', dusk), tone('#4d55a8', '#26256a', dusk), tone('#ffd3a0', '#b8627e', dusk)];
  const gold = tone('#dda74e', '#a8623e', dusk);
  const at = (x, y) => see([x, y, 0]);
  const [, , k] = at(0, 0);
  if (front) {
    tube(ctx, at(0, 0.3), at(0, SOCKET + 0.02), 0.1 * k, { tones, bands: [[0.55, 1.02, 1.5, gold]] });
    return;
  }
  for (const x of [0.62, 3.1, 5.6]) { const [sx, sy] = at(x, 0); form(ctx, (c) => c.rect(sx - 0.2 * k, sy - 0.13 * k, 0.4 * k, 0.17 * k), tone('#8f86c4', '#4a3a80', dusk), sh(sx + 0.24 * k, 0, sx, 0, tone('#ffe0b0', '#e8887c', dusk), 0.8)); }
  tube(ctx, at(-0.3, 0.2), at(11, 0.2), 0.12 * k, { tones, bands: [[0, 0.009], [0.075, 0.084], [0.27, 0.277], [0.281, 0.288], [0.5, 0.507], [0.511, 0.518]].map(([from, to]) => [from, to, 1.26, gold]) });
}
/** The shadow on the ground of something that stands at x: it falls towards us, away from the sun. profile = [[height, left, right], …] in metres */
function shadowOf(see, x, profile) {
  const until = -see.at[2] - 0.5;
  const sides = [[], []];
  for (const [i, [up, left, right]] of profile.entries()) {
    const [before] = profile[Math.max(0, i - 1)];
    if (1.75 * before >= until) break;
    const share = up > before ? Math.min(1, (until / 1.75 - before) / (up - before)) : 1;
    const d = 1.75 * mix(before, up, share);
    const [, l0, r0] = profile[Math.max(0, i - 1)];
    sides[0].push(see([x + ASIDE * d + mix(l0, left, share), 0, -d]).slice(0, 2));
    sides[1].push(see([x + ASIDE * d + mix(r0, right, share), 0, -d]).slice(0, 2));
  }
  return [...sides[0], ...sides[1].reverse()];
}
/** The shadow of his pipe: from its lower to its upper end, in pieces */
function pipeShadow(see, pipe) {
  const ends = [along(pipe, 0), along(pipe, LONG)].sort((a, b) => a[1] - b[1]);
  const [[ax, ay], [bx, by]] = ends;
  return shadowOf(see, 0, Array.from({ length: 9 }, (_, i) => { const u = i / 8; const x = mix(ax, bx, u); const wide = 0.075; return [mix(ay, by + 0.001, u), x - wide, x + wide]; }));
}

// ── Kyle with the pipe ──
/** A closed hand round a bar that lies at this angle on the screen */
export const fist = (side, bar, yaw, pitch = 4) => {
  const own = handAt(0, 0, 100, { side, pose: POSE.grip, yaw, pitch, roll: 0 }).grip.angle;
  return { yaw, pitch, roll: ((bar - own) * 180) / Math.PI };
};
/** His pipe wrench. The origin lies where he holds it, it points to the right; units of the body */
function wrench(c, dusk) {
  form(c, limb([[-86, 0], [150, 0]], [15, 12], 12), tone('#2f8fb8', '#234a86', dusk), sh(0, -20, 0, 0, tone('#c9f3ff', '#e0907c', dusk), 0.9), sh(0, 20, 0, -2, tone('#114a72', '#151c58', dusk), 0.85));
  form(c, (q) => { q.moveTo(140, 20); q.lineTo(206, 26); q.lineTo(228, 46); q.lineTo(264, 40); q.lineTo(262, -14); q.lineTo(242, -18); q.lineTo(238, 10); q.lineTo(206, 6); q.lineTo(200, -20); q.lineTo(140, -18); q.closePath(); }, tone('#c9ceec', '#7a6ab0', dusk), sh(200, -40, 200, 0, '#ffffff', 0.85), sh(200, 60, 200, 14, tone('#5d64ad', '#2d2a70', dusk), 0.9));
  form(c, (q) => { q.moveTo(168, -24); q.lineTo(264, -46); q.lineTo(270, -26); q.lineTo(226, -12); q.lineTo(176, -8); q.closePath(); }, tone('#aab0dc', '#6a5aa4', dusk), sh(230, -60, 230, -26, '#ffffff', 0.8));
  form(c, (q) => q.roundRect(148, -26, 26, 52, 5), tone('#e2ad55', '#a8623e', dusk), sh(0, -34, 0, -4, '#fff0c4', 0.8));
}
/** The belt with the bag for his tools, in the units of the body, from the side */
function toolBelt(c, dusk) {
  const [leather, bright, dark] = [tone('#8a5638', '#4d2f4c', dusk), tone('#ffcf96', '#f0906e', dusk), tone('#3f2036', '#20163e', dusk)];
  form(c, limb([[-78, -512], [0, -503], [70, -514]], [13, 13, 13], 20), leather, sh(90, -520, 30, -510, bright, 0.9), sh(-96, -500, -20, -500, dark, 0.9));
  form(c, (q) => { q.moveTo(-70, -514); q.lineTo(6, -508); q.lineTo(0, -408); q.quadraticCurveTo(-34, -392, -64, -410); q.closePath(); }, leather, sh(26, -470, -14, -460, bright, 0.85), sh(-84, -420, -34, -450, dark, 0.9));
  form(c, limb([[-68, -488], [4, -482]], [3, 3], 8), dark);
}
/** He and his pipe. pose = how the pipe looks instead, while the 1 still turns into it · letters: draws what stands on the pipe, behind it */
function worker(ctx, see, t, p, dusk, { pose, letters }) {
  const x = walksTo(t, p);
  const at = stand(see, { x, h: KYLE });
  const pipe = pipeAt(t, p);
  const k = see([0, 0, 0])[2];
  const on = (far) => see(along(pipe, far)).slice(0, 2);
  const bar = pipe.turn - Math.PI; // from the front end to the rear one, on the screen
  const amp = walking(t, p);
  const ph = cycleOf(x);
  const swing = amp * Math.cos(TURN * ph - 0.3);
  const heaves = smooth(p.pipes + 0.02, p.pipes + 0.3, t);
  const stands = smooth(p.sites - 0.3, p.sites, t);
  const farHand = glide(t, [[p.b, 1.22], [p.pipes, 1.9], [p.pipes + 0.35, 2.22], [p.sites - 0.45, 2.06], [p.sites - 0.04, 1.46], [p.sites + 0.4, 1.46]]); // the far one above his head,
  const nearHand = glide(t, [[p.pipes - 0.1, 1.42], [p.pipes + 0.45, 1.3], [p.sites - 0.08, 0.98], [p.sites + 0.4, 0.98]]); // the near one before his chest, so that his face stays free
  const strains = heaves * (1 - stands);
  const looksUp = smooth(p.sites + 0.35, p.sites + 0.85, t);
  const he = {
    t, look: byDay(CAST.kyle, depthAt(dusk), 16), short: 1, angle: RIGHT, ph, amp, lean: 0.5 * strains + 0.06 - 0.3 * looksUp, bow: 0.1 * strains, nod: mix(0.45 * strains, 0.6, looksUp), tip: 0.22 * strains + 0.52 * looksUp,
    l: 0.15, r: 1, shade: 0.8, sun: [0.9, -0.42], shine: 0.95, rim: 0.12, wide: [55, 51, 34], size: 126, hat: (c) => hardHat(c, { l: 0.2, r: 1 }),
  };
  const left = { at: inUnits(on(farHand), at), pose: POSE.grip, turned: fist('left', bar, 8), free: 1, bend: -1, on: 1 - smooth(p.sites + 0.3, p.sites + 0.62, t), only: 'behind' };
  // his other hand carries the wrench, puts it into the belt when he needs both, and helps
  const puts = smooth(p.b + 0.02, p.b + 0.34, t);
  const tool = { x: mix(62 + 58 * swing, -34, puts), y: mix(-486 - 10 * Math.abs(swing), -452, puts), turn: mix(0.34 + 0.16 * swing, 1.62, puts) };
  const carries = { on: 1, at: [tool.x, tool.y], elbow: [mix(-66 + 30 * swing, -96, puts), mix(-604, -622, puts)], pose: POSE.grip, turned: fist('right', tool.turn, 176) };
  const helps = { on: heaves * (1 - smooth(p.sites + 0.42, p.sites + 0.74, t)), at: inUnits(on(nearHand), at), pose: POSE.grip, turned: fist('right', bar, 172), free: 1, bend: -1 };
  const lets = smooth(p.b + 0.34, p.pipes + 0.04, t);
  const right = lets <= 0 ? carries : lets < 1 ? { ...carries, on: 1 - lets, free: 1 } : helps;
  body(ctx, ...at, { ...he, left, right: { hidden: true }, parts: 'arms' }); // the far arm, its fingers come round the pipe towards us
  letters(pipe, on, k);
  if (pose) posed(ctx, see, pose);
  else hisPipe(ctx, on(0), on(LONG), THICK * k, dusk);
  if (left.on > 0.9) body(ctx, ...at, { ...he, left: { ...left, only: 'before', part: 'front' }, right: { hidden: true }, parts: 'arms' });
  body(ctx, ...at, { ...he, parts: 'body' });
  scaled(ctx, at[0], at[1], at[2] / 1000, (c) => {
    c.translate(-20 * strains, amp * (6 - 13 * Math.abs(Math.sin(TURN * ph))));
    toolBelt(c, dusk);
    scaled(c, tool.x, tool.y, 1.1, (q) => wrench(q, dusk), tool.turn);
  });
  body(ctx, ...at, { ...he, right, left: { hidden: true }, parts: 'arms' });
}

/** The pipe while it is still on its way: pose = { foot, turn, long, thick, metal } in metres */
const posed = (ctx, see, pose) => hisPipe(ctx, see(along(pose, 0)).slice(0, 2), see(along(pose, pose.long)).slice(0, 2), pose.thick * see([0, 0, 0])[2], 0, { metal: pose.metal, sun: [-0.5, -0.86] });

/** The building site. pose = how the pipe looks instead, while the 1 still turns into it */
export function siteWorld(ctx, t, s, { pose = null } = {}) {
  const p = steamPlan(s);
  const see = steamEye(t, p);
  const dusk = duskAt(t, p);
  ctx.save();
  ctx.translate(0, liftAt(t, p));
  sky(ctx, t, dusk);
  site(ctx, see, t, dusk);
  stack(ctx, see, dusk);
  const shadows = [shadowOf(see, walksTo(t, p), [[0, -0.11, 0.11], [0.8, -0.11, 0.12], [1.3, -0.16, 0.18], [1.6, -0.12, 0.13], [1.75, -0.07, 0.07], [1.98, -0.05, 0.06]])];
  if (!pose) shadows.push(pipeShadow(see, pipeAt(t, p)));
  beams(ctx, shadows, rgba(tone('#4a479c', '#1f1f62', dusk), 0.62 * (1 - 0.7 * dusk)));
  pipeline(ctx, see, dusk, false);
  const letters = (pipe, on, k) => {
    const gone = smooth(p.b - 0.06, p.b + 0.2, t);
    if (t < p.fitter - 0.12 || gone >= 1) return;
    const [ex, ey] = on(LONG);
    const [fx, fy] = on(0);
    ctx.save();
    ctx.translate(...on(1.6));
    ctx.rotate(Math.atan2(fy - ey, fx - ex));
    ctx.beginPath();
    ctx.rect(-1500, -600, 3000, 600);
    ctx.clip(); // they rise from behind the pipe and sink behind it again
    words(ctx, t, [{ w: 'STEAMFITTER', t: p.fitter }], -150, -THICK * k + 2 + 220 * gone, { size: 206, align: 'right', color: '#fffdf0' }); // deepen() makes it the cream of all other lines
    ctx.restore();
  };
  worker(ctx, see, t, p, dusk, { pose, letters });
  pipeline(ctx, see, dusk, true);
  const [tx, ty, tk] = see(along(pipeAt(t, p), LONG));
  steam(ctx, tx, ty, tk, t - p.sites - 0.01, { tones: [tone('#eef0ff', '#c98fb4', dusk), tone('#fffaf0', '#ffc09a', dusk), tone('#a7a6dc', '#5a4a9c', dusk)], size: 1.1, last: 1.5, seed: 1.2 });
  ctx.restore();
  deepen(ctx, depthAt(dusk));
}

// ── 5.29 → 5.30: the long stroke of the 1 comes off the jersey, grows, becomes round and falls on the shoulder of his father. His morning opens around it ──
export const strokeIsAPipe = {
  k: 'fn', lead: 0.45, dur: 0.96,
  fn(ctx, u, before, after, t, s) {
    if (u === 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const [old, own] = [timesOf(s, '5.25', '5.30'), timesOf(s, '5.30', '5.32')];
    const p = steamPlan(own);
    const see = steamEye(t, p);
    const k = see([0, 0, 0])[2];
    const from = strokeOnScreen(t, old);
    const goal = pipeAt(t, p);
    const [gx, gy] = along(goal, LONG / 2);
    const [fx, fy] = [see.at[0] + (from.x - W / 2) / k, EYE - (from.y - LINE) / k];
    const grows = s2(clamp((u - 0.08) / 0.7));
    const turn = mix(-Math.PI / 2, goal.turn, c3i(clamp((u - 0.12) / 0.66)) * 0.55 + 0.45 * s2(clamp((u - 0.12) / 0.66)));
    const long = Math.exp(mix(Math.log(from.high / k), Math.log(LONG), grows));
    const [mx, my] = [mix(fx, gx, s2(clamp((u - 0.09) / 0.33))), mix(fy, gy, s2(clamp((u - 0.08) / 0.7)))]; // first to the side, so that it does not pass over the boy's head
    const pose = { foot: [mx + 0.5 * long * Math.cos(turn), my - 0.5 * long * Math.sin(turn)], turn, long, thick: Math.exp(mix(Math.log((0.5 * from.wide) / k), Math.log(THICK), grows)), metal: smooth(0.04, 0.4, u) };
    walkWorld(ctx, t, old, { one: 1 - smooth(0.05, 0.15, u) });
    ctx.save();
    ctx.globalAlpha *= smooth(0, 0.1, u); // at first it lies exactly on the 1
    posed(ctx, see, pose);
    ctx.restore();
    const open = clamp((u - 0.34) / 0.6);
    const r = 1500 * open ** 1.7;
    // with a clean edge: nobody may stand there half transparent while it passes over him
    if (r > 0.5) grownFrom(ctx, 'the pipe of his father', (c) => siteWorld(c, t, own, { pose }), roundLine(see(along(pose, 0)), see(along(pose, long)), r, Math.min(2 * r, 0.008 * r + 7)));
    return undefined;
  },
};
