// S.32 · The drop falls out of the attic into the night. The camera falls with it, past nine rings that hang in the sky, each askew in its own way. At the bottom the drop is the light in your house on the hill.
// Metres, for a camera of eye.mjs: y = 0 is the ground your house stands on, the camera stands lower, on the slope.
import {
  art, blob, circlePts, clamp, form, glide, H, halo, limb, lin, mix, orb, P, personF, prng, rgba, s2, sh, W,
} from '../../../../bausatz/index.mjs';
import { eye } from './eye.mjs';
import { smooth, timesOf } from './passage.mjs';
import { CAST } from './people.mjs';
import { standsAt, roundTree, yourHouse } from './s6_house.mjs';
import { glance, inSteps } from './s6_teile.mjs';
import { dropOnScreen, weekendPlan } from './s6_weekend.mjs';

const TURN = 2 * Math.PI;
export function ninePlan(s) {
  const drop = weekendPlan(timesOf(s, 'S.25', 'S.32'));
  return { a: s.r('S.32'), so: s.w('So where'), nine: s.w('nine go'), go: s.w('go', 0), end: s.r('S.33'), drop, falls: s.r('S.32') - 0.62, lands: s.r('S.32') + 0.66 };
}

// ── the camera ──
const STAND = [0, -3, -44];
const LENS = { pitch: 0.3, f: 1050, near: 0.5 };
const HOUSE = { x: -13.5, z: 0 };
/** It falls 150 m, brakes, and moves a little to the side, so that your house ends up on the left. dip = radians it looks down again on the way out */
export function nineEye(t, p, dip = 0) {
  const share = lin(p.falls, p.lands + 0.5, t);
  const high = 158 * (1 - share) ** 2.3;
  const aside = glide(t, [[p.falls + 0.5, 0], [p.lands + 0.34, 1]]);
  const later = lin(p.lands, p.end, t);
  return eye({ at: [mix(HOUSE.x, STAND[0], aside), STAND[1] + high, STAND[2] + 1.6 * later], ...LENS, pitch: LENS.pitch - dip });
}

// ── the sky ──
const sky = () => art('night sky with nine years', W, H, (c) => {
  form(c, (q) => q.rect(0, 0, W, H), '#1b2170', sh(0, -60, 0, 640, '#080b30', 0.98), sh(0, H, 0, 560, '#4b469e', 0.7));
  const random = prng(3201);
  for (let i = 0; i < 260; i++) form(c, circlePts(W * random(), 860 * random() ** 1.15, 0.9 + 2.1 * random() ** 4, 8), rgba(i % 7 ? '#eef2ff' : '#ffe9b8', 0.25 + 0.65 * random()));
}, 1);

// ── the nine rings ──
/** Where a point of the sky lies that is seen at [sx, sy] from so many metres away, when the camera has arrived */
const placed = ([sx, sy], deep) => {
  const [c, s] = [Math.cos(LENS.pitch), Math.sin(LENS.pitch)];
  const [x, y] = [((sx - W / 2) / LENS.f) * deep, ((H / 2 - sy) / LENS.f) * deep];
  return [STAND[0] + x, STAND[1] + y * c + deep * s, STAND[2] + deep * c - y * s];
};
// on the screen, half as wide there, metres away, how open the ellipse is, which way its short axis points (degrees, 90 = up), seconds for one round of its light
// The nearest one is cut by the edge, and clearly. All the others hang free, so that one can count them: none touches the edge or its neighbour
const NINE = [
  [[1610, 218], 396, 46, 0.42, 60, 3.1], [[396, 190], 272, 62, 0.4, 114, 2.7], [[958, 150], 206, 84, 0.34, 80, 2.3], [[1322, 562], 166, 104, 0.46, 102, 2.9], [[770, 396], 124, 128, 0.42, 64, 2.1],
  [[250, 508], 132, 116, 0.44, 72, 2.5], [[1068, 404], 84, 170, 0.42, 116, 1.9], [[1690, 640], 112, 150, 0.4, 78, 2.2], [[526, 462], 62, 210, 0.44, 96, 1.8],
].map(([on, half, deep, open, angle, round], i) => ({ i, at: placed(on, deep), r: (half / LENS.f) * deep, deep, open, angle: (angle * Math.PI) / 180, round }));
const SINKS = 2; // this one will be the sun

const unit = ([x, y, z]) => { const long = Math.hypot(x, y, z) || 1; return [x / long, y / long, z / long]; };
const cross = ([a, b, c], [d, e, f]) => [b * f - c * e, c * d - a * f, a * e - b * d];
/** The axis a ring turns round, so that from the ground it looks like an ellipse that is `open` (0 = a line, 1 = a circle) and whose short axis points to `angle` */
export function axisOf(at, open, angle) {
  const ahead = unit(at.map((value, i) => value - STAND[i]));
  const [c, s] = [Math.cos(LENS.pitch), Math.sin(LENS.pitch)];
  const wish = [Math.cos(angle), Math.sin(angle) * c, -Math.sin(angle) * s];
  const along = wish.reduce((sum, value, i) => sum + value * ahead[i], 0);
  const side = unit(wish.map((value, i) => value - along * ahead[i]));
  const rest = Math.sqrt(Math.max(0, 1 - open * open));
  return ahead.map((value, i) => -open * value + rest * side[i]);
}
/** One year of the machines as a hoop in the sky, askew: up = the axis it turns round. lit 0..1 · fresh 0..1 = it flares up · gold 0..1 = it turns into our colour */
export function askew(ctx, see, { at, r, up, round = 2.4 }, t, { lit = 1, fresh = 0, gold = 0, a = 1 } = {}) {
  const middle = see(at);
  if (middle[3] < 2 || a <= 0) return;
  const u = unit(cross(up, [1, 0, 0])); // no ring ever turns its axis to the side, so the light on it never jumps
  const v = cross(up, u);
  const point = (radius, angle, low = 0) => see([0, 1, 2].map((i) => at[i] + radius * (u[i] * Math.cos(angle) + v[i] * Math.sin(angle)) - low * up[i]));
  const line = (radius, low = 0, count = 84) => Array.from({ length: count }, (_, i) => point(radius, (i / count) * TURN, low));
  const [outer, inner] = [line(r), line(0.875 * r)];
  if ([...outer, ...inner].some((one) => one[3] < 0.5)) return;
  if (outer.every(([x, y]) => x < -60) || outer.every(([x]) => x > W + 60) || outer.every(([, y]) => y > H + 60) || outer.every(([, y]) => y < -60)) return;
  const tone = (cyan, golden) => inSteps(cyan, golden, gold, 10);
  const [base, light, deep, white] = [tone(P.c2, P.g2), tone(P.c1, P.g0), tone('#0c4f78', P.g4), tone(P.c0, P.g0)];
  const px = r * middle[2];
  const path = (from, back) => (q) => { for (const list of [from, back.toReversed()]) { list.forEach(([x, y], i) => (i ? q.lineTo(x, y) : q.moveTo(x, y))); q.closePath(); } };
  ctx.save();
  const whole = ctx.globalAlpha;
  ctx.globalAlpha = whole * a;
  // light in the air round the band
  ctx.save();
  ctx.globalAlpha = whole;
  ctx.globalCompositeOperation = 'screen';
  ctx.lineJoin = 'round';
  const centre = line(0.94 * r);
  ctx.beginPath();
  centre.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.closePath();
  // alpha has only 255 steps: twenty strokes that all take the same step at once are a jump of the light. So they take it one after another
  const strength = 255 * 0.021 * lit * (1 + 0.6 * fresh) * a;
  for (let i = 1; i <= 20; i++) { ctx.strokeStyle = rgba(base, Math.floor(strength + ((0.618 * i) % 1)) / 255); ctx.lineWidth = (0.1 * px + 5) * (i / 20) ** 1.7 * 7 + 0.11 * px; ctx.stroke(); }
  ctx.restore();
  const [left, right] = [middle[0] - px, middle[0] + px];
  form(ctx, path(line(r, 0.05 * r), line(0.875 * r, 0.05 * r)), deep); // its thickness, seen from below
  form(ctx, path(outer, inner), inSteps(deep, base, 0.35 + 0.65 * lit), sh(left - 0.1 * px, middle[1] - 0.4 * px, middle[0] + 0.1 * px, middle[1], light, 0.9 * lit), sh(right + 0.1 * px, middle[1] + 0.3 * px, middle[0] + 0.2 * px, middle[1], deep, 0.8));
  form(ctx, path(line(0.9 * r), inner), inSteps(base, white, 0.45 + 0.55 * lit)); // the inner edge is the brightest line
  if (fresh > 0) form(ctx, path(outer, inner), rgba(white, 0.75 * fresh));
  // one light runs round on it, with a tail: a year of theirs takes no longer than this
  const head = (t / round) * TURN;
  ctx.fillStyle = rgba(white, 0.95 * lit);
  const wide = Math.max(1.6, 0.03 * px);
  const tail = Array.from({ length: 13 }, (_, i) => point(0.94 * r, head - 0.055 * i));
  form(ctx, limb(tail.map(([x, y]) => [x, y]), [wide, 0.6 * wide, 0.2], 40), rgba(white, 0.9 * lit));
  halo(ctx, tail[0][0], tail[0][1], 7 * wide, light, 0.8 * lit, { grain: 0 });
  ctx.restore();
}
/**
 * The one ring that will be the sun, on its way out: it turns its face to us, becomes golden, fills with light and sinks to the place [x, y] on the screen, where it is a circle with the radius r
 * share 0..1 = how far it has come, turned = how far it looks at us, gold, full 0..1. Returns where it is: [x, y, r]
 */
export function ringSinks(ctx, t, p, see, [x, y, r], { share, turned, gold, full }) {
  const ring = NINE[SINKS];
  const from = nineEye(t, p)(ring.at);
  const deep = Math.exp(mix(Math.log(from[3]), Math.log((ring.r * LENS.f) / r), share));
  const [sx, sy] = [mix(from[0], x, share), mix(from[1], y, share)];
  const [c, s] = [Math.cos(see.pitch), Math.sin(see.pitch)];
  const [px, py] = [((sx - W / 2) / LENS.f) * deep, ((H / 2 - sy) / LENS.f) * deep];
  const at = [see.at[0] + px, see.at[1] + py * c + deep * s, see.at[2] + deep * c - py * s];
  const now = axisAt(ring, t, p, at, turned);
  if (full > 0) {
    halo(ctx, sx, sy, (2.6 * ring.r * LENS.f) / deep, '#ffb04e', 0.55 * full * turned, { grain: 0.35 });
    ctx.save();
    ctx.globalAlpha *= full;
    const disc = hoopOf(see, at, now, 0.9 * ring.r);
    const [top, low] = [Math.min(...disc.map((one) => one[1])), Math.max(...disc.map((one) => one[1]))];
    form(ctx, disc, '#ffdf98', sh(0, low + 0.2 * (low - top), 0, mix(low, top, 0.55), '#ffb35c', 0.7), sh(0, top - 0.1 * (low - top), 0, mix(top, low, 0.8), '#fffaf0', 0.95));
    ctx.restore();
  }
  askew(ctx, see, { at, r: ring.r, up: now, round: ring.round }, t, { gold });
  return [sx, sy, (ring.r * LENS.f) / deep];
}
/** A circle with the radius r round the axis `up` as points on the screen */
function hoopOf(see, at, up, r, count = 84) {
  const u = unit(cross(up, Math.abs(up[2]) > 0.95 ? [1, 0, 0] : [0, 0, 1]));
  const v = cross(up, u);
  return Array.from({ length: count }, (_, n) => { const a = (n / count) * TURN; return see([0, 1, 2].map((i) => at[i] + r * (u[i] * Math.cos(a) + v[i] * Math.sin(a)))); });
}

/** All of them, the far ones first. instead = draws the one that will be the sun, when it is its turn */
export function nineRings(ctx, t, p, see, { instead = null, a = 1 } = {}) {
  for (const ring of [...NINE].sort((one, other) => other.deep - one.deep)) {
    if (instead && ring.i === SINKS) { instead(); continue; }
    const called = p.nine + 0.02 + 0.05 * ring.i; // at the word they light up one after the other: count them
    const fresh = smooth(called - 0.06, called + 0.05, t) * (1 - smooth(called + 0.08, called + 0.5, t));
    askew(ctx, see, { ...ring, up: axisAt(ring, t, p) }, t, { lit: mix(0.72, 1, smooth(called - 0.06, called + 0.2, t)), fresh: 0.8 * fresh, a });
  }
}
/** Every ring sways a little. After the question they all begin to look round for a place. turned 0..1 = it looks at us, a full circle */
export function axisAt(ring, t, p, at = ring.at, turned = 0) {
  const asks = smooth(p.go - 0.1, p.end + 0.4, t);
  const open = ring.open + 0.03 * Math.sin(1.1 * t + 2 * ring.i) + 0.12 * asks * (ring.i % 2 ? 1 : -0.6);
  return axisOf(at, Math.sin(mix(Math.asin(open), Math.PI / 2, turned)), ring.angle + 0.05 * Math.sin(0.7 * t + ring.i) + 0.3 * asks * (ring.i % 3 ? 1 : -1));
}

// ── the hill ──
const TOP = { x: -12, flat: 5, r: 52 }; // a round hill, on its top there is just enough room for the house
const down = (x) => { const away = Math.max(0, Math.abs(x - TOP.x) - TOP.flat); return away < TOP.r ? -(TOP.r - Math.sqrt(TOP.r ** 2 - away ** 2)) : -TOP.r; };
const RIDGE = Array.from({ length: 25 }, (_, i) => { const x = TOP.x + mix(-55, 55, i / 24); return [x, 0.72 * down(x) + 0.16 * Math.sin(0.9 * x)]; });
/** The hill with your house, and you. light 0..1 = the lamp in it is on, burst = seconds since the drop has landed · counts 0..1 = your arm points up to them, along 0..1 = how far you have looked along the row */
export function hillAndHouse(ctx, t, see, { light, burst = -1, counts = 0, along = 0.5 }) {
  const [fx, fy, k] = see([HOUSE.x, 0, HOUSE.z]);
  if (fy - 9 * k > H) return;
  const at = ([x, y]) => [fx + (x - HOUSE.x) * k, fy - y * k];
  const crest = RIDGE.map(at);
  // behind it, much lower, the land that sleeps
  form(ctx, (q) => blob(q, [[-60, H + 700, 1], [-60, fy + 60], [380, fy + 34], [820, fy + 74], [1300, fy + 42], [1700, fy + 66], [W + 60, fy + 30], [W + 60, H + 700, 1]]), '#232a78', sh(0, fy + 20, 0, fy + 150, '#4a55b4', 0.7));
  form(ctx, (q) => blob(q, [[crest[0][0], H + 900, 1], ...crest, [crest.at(-1)[0], H + 900, 1]]), '#191d5e', sh(0, fy - 0.6 * k, 0, fy + 4.5 * k, '#3c63b4', 0.75), sh(0, fy + 16 * k, 0, fy + 5 * k, '#0a0d34', 0.95));
  // the years of the machines shine on it too: cold patches on the grass, one below each of the large ones. They sway with them
  ctx.save();
  ctx.beginPath();
  blob(ctx, [[-60, H + 700, 1], [-60, fy + 60], [380, fy + 34], [820, fy + 74], [1300, fy + 42], [1700, fy + 66], [W + 60, fy + 30], [W + 60, H + 700, 1]]);
  crest.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.lineTo(crest.at(-1)[0], H + 900);
  ctx.lineTo(crest[0][0], H + 900);
  ctx.closePath();
  ctx.clip();
  for (const [dx, dy, r, a, i] of [[27, 7.4, 23, 0.5, 1], [-13, 8.4, 15, 0.4, 2], [13, 12.5, 16, 0.34, 3], [48, 4.6, 19, 0.42, 4]]) halo(ctx, fx + (dx + 0.5 * Math.sin(0.9 * t + i)) * k, fy + dy * k, r * k, '#2aa9d8', a, { flat: 0.24, grain: 0.8 });
  ctx.restore();
  // the warm light on the grass before the house
  if (light > 0) {
    halo(ctx, fx + 0.6 * k, fy + 1.6 * k, 13 * k, '#e08a3c', 0.72 * light, { flat: 0.3, grain: 0.7 });
    halo(ctx, fx, fy + 0.7 * k, 6 * k, '#ffc76e', 0.7 * light, { flat: 0.26, grain: 0.5 });
  }
  if (burst > 0 && burst < 0.75) { // where the drop has fallen a wave of light runs over the grass
    const r = 24 * k * (1 - Math.exp(-3.4 * burst));
    const ring = (r1, r2) => (q) => { q.ellipse(fx, fy + 0.6 * k + 0.12 * r1, r1, 0.27 * r1, 0, 0, TURN); q.ellipse(fx, fy + 0.6 * k + 0.12 * r2, r2, 0.27 * r2, 0, TURN, 0, true); };
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(-60, H + 60);
    ctx.lineTo(-60, crest[0][1]);
    crest.forEach(([x, y]) => ctx.lineTo(x, y + 0.1 * k));
    ctx.lineTo(W + 60, H + 60);
    ctx.clip();
    form(ctx, ring(r, 0.72 * r), null, sh(fx, fy - 2 * k, fx, fy + 9 * k, '#ffd98c', 0.8 * (1 - s2(lin(0.2, 0.75, burst)))));
    ctx.restore();
  }
  for (const [x, z, high, seed] of [[-25.5, 2, 7.4, 1], [-21.2, 3, 5, 3], [-1.6, 2, 6.6, 2], [9, 2, 4.6, 1]]) roundTree(ctx, ([px, py, pz]) => see([px, py + 0.72 * down(x) - 0.3, pz]), [x, z], high, seed);
  halo(ctx, fx, fy - 3 * k, 13 * k, '#ffa347', 0.4 * light, { grain: 0.5 });
  yourHouse(ctx, see, standsAt([HOUSE.x, HOUSE.z], 0.24, 1), t, { glow: light, on: light, sky: ['#8fe0ff', 0.55] });
  // you stand beside it on the grass and count them
  const [px, py] = at([-6.7, -0.28]);
  form(ctx, [[px - 0.3 * k, py - 0.08 * k], [px + 0.3 * k, py - 0.08 * k], [px + 4.6 * k, py + 0.95 * k], [px + 3.7 * k, py + 1.2 * k]], null, sh(px, py, px + 4.4 * k, py + k, '#070a2c', 0.75 * light));
  personF(ctx, px, py, 1.95 * k, { t, back: 1, look: CAST.you, hair: 'short', arms: 'reach', raise: mix(0.06, 0.92, counts), ...glance(mix(-0.55, 0.5, along)), nod: 0.55, l: 0.25 + 0.75 * light, r: 0.7, shade: 0.8 });
  // the path down the hill with its lamps, they have all said yes
  const way = [[-15.3, -0.3], [-14.6, -2.2], [-11.2, -4.4], [-9.6, -7.2], [-12.4, -10.4], [-10.2, -15]];
  form(ctx, limb(way.map(at), [0.32 * k, 0.5 * k, 0.7 * k, 0.95 * k, 1.3 * k, 1.9 * k], 50), '#34408e', sh(fx - 3 * k, fy, fx + 4 * k, fy + 6 * k, '#e0955a', 0.55 * light), sh(0, fy + 15 * k, 0, fy + 5 * k, '#12164a', 0.9));
  way.slice(1, 5).forEach((one, i) => {
    const size = [0.55, 0.75, 1, 1.35][i];
    for (const side of [-1, 1]) {
      const [lx, ly] = at([one[0] + side * 1.55 * size, one[1] + 0.1 * side]);
      halo(ctx, lx, ly, 2.6 * size * k, '#ffb45c', 0.7 * light, { grain: 0.4, flat: 0.6 });
      form(ctx, circlePts(lx, ly - 0.3 * size * k, 0.19 * size * k, 16), inSteps('#4d4c9a', '#fff0bc', light));
    }
  });
}
/** Grass close to us, dark */
function blades(ctx, t, low) {
  const random = prng(3211);
  form(ctx, (q) => {
    if (low < 0) q.rect(-20, H + 12 + low, W + 40, 40 - low);
    for (let i = 0; i < 150; i++) {
      const [x, high, lean] = [W * ((i + random()) / 150), 26 + 52 * random(), 22 * (random() - 0.5) + 6 * Math.sin(1.1 * t + 0.4 * i)];
      const foot = H + 14 + low;
      q.moveTo(x - 5, foot);
      q.quadraticCurveTo(x + 0.3 * lean, foot - 0.6 * high, x + lean, foot - high);
      q.quadraticCurveTo(x + 5 + 0.3 * lean, foot - 0.5 * high, x + 6, foot);
      q.closePath();
    }
  }, '#0a0d34');
}

/** What rushes past while we fall: small lights, long as long as we are fast */
function dust(ctx, t, p) {
  const share = lin(p.falls, p.lands + 0.5, t);
  const speed = 2.3 * 158 * (1 - share) ** 1.3 / (p.lands + 0.5 - p.falls);
  const high = 158 * (1 - share) ** 2.3;
  const random = prng(3220);
  const a = s2(lin(6, 40, speed));
  if (a <= 0) return;
  for (let i = 0; i < 46; i++) {
    const [x, y0, deep] = [W * random(), random(), 14 + 50 * random()];
    const size = LENS.f / deep;
    const y = ((((y0 * 1500 - high * size) % 1500) + 1500) % 1500) - 200;
    form(ctx, limb([[x, y], [x, y + Math.min(230, (speed / 30) * size * 0.8)]], [1.1 + 16 / deep, 0.5], 6), rgba('#cfe6ff', 0.4 * a));
  }
}

/** The drop while it falls through the night: it leaves the attic where that camera sees it and ends in your house. There its light opens up behind the window and goes over into the lamp */
export function fallingDrop(ctx, t, p) {
  const opens = lin(p.lands, p.lands + 0.4, t);
  if (opens >= 1) return;
  const [hx, hy, k] = nineEye(t, p)([HOUSE.x, 3.7, HOUSE.z]);
  if (opens > 0) {
    halo(ctx, hx, hy, (1.54 * k + 20) * (1 + 1.7 * s2(opens)), '#ffa63c', 0.75 * (1 - opens) ** 1.4, { grain: 0.3 });
    return;
  }
  const from = dropOnScreen(t, p.drop);
  const share = smooth(p.falls + 0.34, p.lands, t);
  const [x, y] = [mix(from.x, hx, share), mix(Math.min(from.y, 640), Math.min(hy, 900), share ** 1.6)]; // it waits at the lower edge until the hill comes up to it
  const r = Math.exp(mix(Math.log(Math.max(6, from.r)), Math.log(0.22 * k), share));
  halo(ctx, x, y, 7 * r + 20, '#ffa63c', 0.75, { grain: 0.3 });
  form(ctx, limb([[x, y - 9 * r], [x, y - 2 * r]], [0.4, 0.55 * r], 10), rgba('#ffc66e', 0.5));
  form(ctx, (q) => { q.moveTo(x, y - 2.3 * r); q.bezierCurveTo(x + 0.2 * r, y - 1.2 * r, x + r, y - 0.7 * r, x + r, y); q.arc(x, y, r, 0, Math.PI); q.bezierCurveTo(x - r, y - 0.7 * r, x - 0.2 * r, y - 1.2 * r, x, y - 2.3 * r); q.closePath(); }, '#ff9a3c', sh(x + r, y + 0.8 * r, x - 0.3 * r, y - 0.2 * r, '#b4481f', 0.6), orb(x - 0.2 * r, y, 1.1 * r, '#fff2c2', 0.95));
}

/** S.32. instead = draws the ring that will be the sun · dip = radians the camera looks down on the way out */
export function nine(ctx, t, s, { instead = null, dip = 0 } = {}) {
  const p = ninePlan(s);
  const see = nineEye(t, p, dip);
  ctx.drawImage(sky(), 0, -LENS.f * dip);
  nineRings(ctx, t, p, see, { instead });
  dust(ctx, t, p);
  hillAndHouse(ctx, t, see, {
    light: s2(lin(p.lands - 0.08, p.lands + 0.13, t)) * (1 - 0.06 * clamp(Math.sin(1.7 * t))), burst: t - p.lands, // the window takes over the light of the drop, there is no dark moment in between
    counts: smooth(p.nine - 0.3, p.nine + 0.12, t) * (1 - smooth(p.go + 0.22, p.go + 0.7, t)), along: smooth(p.nine - 0.1, p.go + 0.2, t),
  });
  blades(ctx, t, 16 * (see.at[1] - STAND[1]) - LENS.f * dip);
  fallingDrop(ctx, t, p);
}
