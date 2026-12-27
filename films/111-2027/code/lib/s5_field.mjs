// 5.36 and 5.37 · You. The camera draws back along the shadow of the tower until it looks straight down: the shadow of its mast points at somebody very small in yellow, who looks up.
// It falls, and while it falls the sun goes down, until it stands behind your shoulders. Over the tower nine lights have been waiting, one above the other.
// One of them turns. Its beam wanders over the meadow and stays on you. The last picture is the first one of S.01: the light at (960, 90), its pool round (960, 800), and in the middle you.
// Metres as in s5_newbuilding.mjs. The camera always looks towards +z.
import { circlePts, clamp, form, glide, H, halo, limb, mix, orb, P, prng, rgba, sh, trace, W } from '../../../../bausatz/index.mjs';
import { eye, place } from './eye.mjs';
import { smooth, timesOf } from './passage.mjs';
import { plane } from './plane.mjs';
import { circling, skyRing } from './ring.mjs';
import { PANE, PROFILE } from './s5_crown.mjs';
import { horizon, meadow, SHADE, towerShadow, TREES, trees, treeShadows } from './s5_land.mjs';
import { ALL, CAB, depthOf, nextEye, nextPlan, STOREY, YOU } from './s5_newbuilding.mjs';
import { nextWorld } from './s5_nextdoor.mjs';
import { drawClouds, someClouds, warmAir } from './s5_steam.mjs';
import { beams } from './s5_steel.mjs';
import { deepen, once } from './s5_teile.mjs';
import { headAt, largerAt, yourShadow, youThere } from './s5_you.mjs';
import { coneOfLight } from './s6_teile.mjs';

const TURN = 2 * Math.PI;
const HERE = [YOU[0], YOU[2]];
const EVENING = { night: 0, evening: 1, last: 0, dusk: 0.72, morning: 0, late: 1 };

export function fieldPlan(s) {
  const p = nextPlan(timesOf(s, '5.32', '5.37'));
  const turns = p.somethings - 0.02;
  return { ...p, gone: [p.falls + 0.5, p.falls + 2.02], leavesRing: p.f + 0.12, turns, touches: turns + 0.16, stays: p.you - 0.02, hangs: p.you - 0.24 };
}
/** 0 = late sun … 1 = the sun has gone */
const sunGone = (t, p) => smooth(p.gone[0], p.gone[1], t);
/** 1 = the long shadows lie on the meadow … 0 = none is left. They stay until the horizon is in the picture: on the whole way down the shadow of the tower leads to you, and at the end to the tower itself */
const shadowsLeft = (t, p) => mix(1, 0.85, sunGone(t, p)) * (1 - smooth(p.leavesRing - 0.62, p.leavesRing - 0.02, t));
/** Your head goes back with “looking up” */
const looksUpAt = (t, p) => mix(0.55, 1, smooth(p.looking - 0.05, p.upwards + 0.15, t));

// ── the ground, first with the long shadows of the late sun ──
/** The shadow of both buildings. The tip of the mast ends just before your feet */
const SHADOW = { half: 14.75, solid: 19 * STOREY, floors: [19, ALL, STOREY], profile: PROFILE, glass: PANE, mast: CAB.mast - 2.8, beside: [-62, 0, 0, 22, 33] };
/** More trees far behind you: one sees them at the end, when one stands on the ground */
const FAR_TREES = [[222, -170, 4.6, 5], [236, -150, 5.2, 5.6], [247, -186, 4.2, 4.6], [252, -128, 4.8, 5.2], [268, -148, 5.4, 5.8], [214, -96, 4.6, 5], [230, -78, 5.4, 5.8], [292, -110, 5, 5.4], [60, -74, 4.6, 5], [44, -92, 5.2, 5.6], [30, -60, 4.4, 4.8]];
const ALL_TREES = [...TREES, ...FAR_TREES];
/** sun = how strong the long shadows are */
function lateGround(ctx, see, last, back, sun = 1) {
  meadow(ctx, see, { last, back });
  towerShadow(ctx, see, [CAB.x, CAB.z], SHADOW, sun);
  treeShadows(ctx, see, ALL_TREES, sun);
  trees(ctx, see, ALL_TREES, { ...EVENING, last });
}
function youAndYourShadow(ctx, see, t, p, last) {
  const [, , k] = see([HERE[0], 0, HERE[1]]);
  const size = largerAt(k);
  const lift = 1 - smooth(p.leavesRing - 0.6, p.leavesRing - 0.06, t); // your hand shields your eyes from the late sun, and sinks when it has gone
  yourShadow(ctx, see, HERE, { way: SHADE.way, long: 1.55 * (1 + 0.9 * last), size, a: 0.8 * shadowsLeft(t, p), lift });
  youThere(ctx, see, t, HERE, { size, looksUp: looksUpAt(t, p), dusk: last, sun: 1 - last, lift, deep: depthOf({ ...EVENING, last }) });
}

// ── the evening over the meadow ──
const DUSK = [[0, '#ffb27c'], [0.05, '#f08f80'], [0.16, '#a85a9a'], [0.36, '#5c3f9c'], [0.68, '#2c2c78'], [1, '#191b57']];
const stars = () => once('stars over the meadow', () => { const random = prng(5401); return Array.from({ length: 64 }, () => [random() * W, 90 + 290 * random() ** 0.7, 0.8 + 1.1 * random(), 7 * random()]); });
const hedge = () => once('trees at the end of the meadow', () => { const random = prng(5402); return Array.from({ length: 74 }, (_, i) => [-1050 + 34 * i + 10 * random(), 5 + 6 * random(), 9 + 7 * random()]); });
function duskSky(ctx, see, t) {
  const line = horizon(see);
  if (line < -60) return;
  const g = ctx.createLinearGradient(0, line, 0, line - 430);
  for (const [at, colour] of DUSK) g.addColorStop(at, colour);
  ctx.fillStyle = g;
  ctx.fillRect(-60, -80, W + 120, line + 82);
  warmAir(ctx, 380, line + 40, 760, '#ff9d62', 0.8, line);
  form(ctx, (c) => { for (const [x, up, r, own] of stars()) { const y = line - up; if (y > -5) { c.moveTo(x + r, y); c.arc(x, y, r * (0.75 + 0.25 * Math.sin(2.2 * t + own)), 0, TURN); } } }, rgba('#e6e4ff', 0.8));
  drawClouds(ctx, someClouds('over the meadow', 5403, 6, [70, 250]), line, 1.4 * t, 1);
}
/** A dark line of trees and the lamps of the runway, a kilometre away */
function farLand(ctx, see, t) {
  const line = horizon(see);
  if (line < -60) return;
  const z = HERE[1] + 640;
  const list = hedge().map(([x, high, r]) => { const [px, py, k] = see([HERE[0] + x, 0, z]); return [px, py, high * k, r * k]; });
  const [, foot] = see([HERE[0], 0, z]);
  form(ctx, (c) => c.rect(-60, line - 1, W + 120, Math.max(1, foot + 8 - line)), '#8f588f'); // as long as we are still high up, one sees the land behind the trees up to the horizon
  form(ctx, (c) => { c.rect(-60, foot - 7, W + 120, 14); for (const [x, y, high, r] of list) { c.moveTo(x + r, y); c.ellipse(x, y, r, 1.1 * high, 0, 0, TURN); } }, '#2b2767', sh(0, foot - 26, 0, foot - 4, '#a85f8e', 0.7), sh(300, 0, 1300, 0, '#c96f84', 0.35));
  for (let i = 0; i < 15; i++) for (const side of [0, 1]) {
    const x = 1190 + 24 * i + side * (150 - 7 * i);
    const y = foot - 5 - 0.35 * i;
    const on = 0.7 + 0.3 * Math.sin(3 * t - 0.55 * i);
    halo(ctx, x, y, 9, side ? P.g1 : P.c1, 0.75 * on, { grain: 0 });
    form(ctx, circlePts(x, y, 1.5, 8), '#fffdf0');
  }
}

// ── the tower far away, and over it the nine lights ──
/** Everything far away stands upright although the camera looks down a little: a level camera with the same horizon */
const levelEye = (see) => eye({ at: see.at, f: 1560, cx: see.cx, cy: horizon(see) });
const STACK = { at: [HERE[0] - 548, HERE[1] + 1350], low: 157, every: 12.4, r: 55, w: 4.2 };
const LEAVER = 4;
const SPEED = 0.62;
const STARTS = [0.5, 2.5, 4.35, 5.6, 0, 1.35, 3.3, 5.15, 0.15];
const level = (i) => ({ at: [STACK.at[0], STACK.low + STACK.every * i, STACK.at[1]], r: STACK.r + 1.2 * i, w: STACK.w });
const angleOf = (i, t, p) => (i === LEAVER ? 0 : STARTS[i]) - SPEED * (1 + 0.12 * Math.sin(5 * i)) * (t - p.leavesRing);
const panes = () => once('lit windows of the far tower', () => { const random = prng(5404); return Array.from({ length: 24 }, (_, i) => [0, 1, 2, 3, 4, 5].filter(() => random() < 0.42).map((n) => [-11.6 + 4.6 * n, 3.4 + i * STOREY])).flat(); });
function farTower(ctx, far, t) {
  const [x, foot, k] = far([STACK.at[0], 0, STACK.at[1]]);
  if (foot < -40) return;
  const at = (aside, up) => far([STACK.at[0] + aside, up, STACK.at[1]]).slice(0, 2);
  const block = (left, right, low, high) => [at(left, high), at(right, high), at(right, low), at(left, low)];
  const top = ALL * STOREY;
  halo(ctx, ...at(0, top + 10), 74 * k, '#ffa45e', 0.6, { grain: 0.2 });
  form(ctx, block(-78, -15, -9, 33), '#37337f', sh(x - 80 * k, 0, x - 40 * k, 0, '#d9788a', 0.7)); // the old clinic beside it
  form(ctx, block(-14.8, 14.8, -9, top), '#3d3a8e', sh(x - 17 * k, 0, x + 2 * k, 0, '#e88a86', 0.8), sh(x + 17 * k, 0, x - 2 * k, 0, '#1d1f60', 0.9), sh(0, foot, 0, foot - 50 * k, '#1d1f60', 0.7));
  form(ctx, (c) => { for (const [wx, wy] of panes()) trace(c, block(wx - 1.3, wx + 1.3, wy - 1.1, wy + 1.1)); }, '#ffcf8a');
  form(ctx, block(-21.2, -18.6, 15.5, 18), '#ffcf8a');
  const cone = [at(-9.4, top), at(-13.6, top + 2.8), at(-20.6, top + 5), at(20.6, top + 5), at(13.6, top + 2.8), at(9.4, top)];
  form(ctx, limb([at(0, top + 20), at(0, top + CAB.mast)], [0.9 * k, 0.5 * k], 4), '#8f86d8');
  form(ctx, [at(-27, top + 16.4), at(-26, top + 19.2), at(-7, top + 22.4), at(7, top + 22.4), at(26, top + 19.2), at(27, top + 16.4)], '#5f59b8', sh(x - 28 * k, 0, x - 4 * k, 0, '#ffb694', 0.9), sh(x + 28 * k, 0, x + 4 * k, 0, '#23246c', 0.85));
  form(ctx, [at(-20.4, top + 5), at(-25.4, top + 16.4), at(25.4, top + 16.4), at(20.4, top + 5)], '#ffd9a0', sh(x + 26 * k, 0, x + 6 * k, 0, '#c4749c', 0.8), sh(x - 26 * k, 0, x - 12 * k, 0, '#fff4d2', 0.7));
  form(ctx, (c) => { for (let i = -3; i <= 3; i++) trace(c, limb([at(6.6 * i, top + 16.4), at(5.4 * i, top + 5)], [0.45, 0.45], 2)); }, '#6a4a9e');
  form(ctx, cone, '#3d3a8e', sh(x - 21 * k, 0, x - 2 * k, 0, '#e88a86', 0.75), sh(x + 21 * k, 0, x + 2 * k, 0, '#1d1f60', 0.9));
  const [mx, my] = at(0, top + CAB.mast);
  halo(ctx, mx, my, 15, P.amber, 0.4 + 0.6 * clamp(Math.sin(3.1 * t) * 2.2 - 0.7), { grain: 0 });
  form(ctx, circlePts(mx, my, 1.9, 10), P.g0);
}
function waitingLights(ctx, far, t, p) {
  if (far([STACK.at[0], STACK.low, STACK.at[1]])[1] < -60) return;
  for (const part of ['back', 'front']) for (let i = 8; i >= 0; i--) skyRing(ctx, far, { ...level(i), part, lit: 0.9, a: 0.85 });
  for (let i = 8; i >= 0; i--) if (i !== LEAVER || t < p.leavesRing) circling(ctx, far, { ...level(i), angle: angleOf(i, t, p), size: 1.3, tail: 0.6 });
}

// ── the ninth light ──
/** The point of the world that lies at (x, y) on the screen, `deep` metres in front of the lens */
function behindPixel(see, x, y, deep) {
  const [px, py] = [((x - see.cx) / see.f) * deep, (-(y - see.cy) / see.f) * deep];
  const [sin, cos] = [Math.sin(see.tip), Math.cos(see.tip)];
  return [see.at[0] + px, see.at[1] + py * cos - deep * sin, see.at[2] + py * sin + deep * cos];
}
const MOUTH = 55; // half the width of the light at the end, in px, as the lamp of S.01
const LAST = 72; // so many metres in front of the lens it hangs there
/** { x, y, deep, mouth = half its width in px, flat, u = 0 on its ring … 1 it hangs over you, size = as a share of its last size } */
function ninth(see, far, t, p) {
  const { at, r, w } = level(LEAVER);
  const [x0, y0, , away] = far([at[0] + r - w / 2, at[1], at[2]]);
  const u = glide(t, [[p.leavesRing, 0], [p.turns + 0.1, 0.36], [p.hangs, 0.985], [p.stays + 0.3, 1]]);
  const deep = Math.exp(mix(Math.log(away), Math.log(LAST), u));
  const along = u ** 0.9;
  const still = smooth(p.stays, p.stays + 0.5, t);
  const x = mix(x0, 960, along) + 3 * (1 - still) * Math.sin(5 * t) * u;
  const y = mix(y0, 90, along) + 92 * Math.sin(Math.PI * along) * (1 - along);
  const size = LAST / deep;
  return { x, y, deep, mouth: Math.max(2.6, MOUTH * size), flat: mix(0.62, 0.158, smooth(0.45, 1, u)), u, size };
}
/** The plane behind it. Its lamp sits in its nose */
function comingPlane(ctx, see, t, p, { x, y, deep, u }) {
  if (u <= 0.2) return;
  const hangs = smooth(p.stays, p.stays + 0.6, t);
  const wave = 0.012 * Math.sin(1.9 * t);
  // it bows, as the nine did in 4.16. So the lamp in its chin looks down on you
  const turned = { heading: -Math.PI / 2 + 0.42 * (1 - u) ** 0.8, bank: 0.42 * Math.sin(Math.PI * clamp((u - 0.2) / 0.8)) + wave * hangs, climb: mix(-0.04, -0.14, smooth(0.5, 1, u)) };
  const offset = place(turned).put([17.6, -2.6, 0]);
  const spot = behindPixel(see, x, y, deep);
  ctx.save();
  ctx.globalAlpha *= smooth(0.2, 0.42, u);
  plane(ctx, see, place({ ...turned, at: spot.map((value, i) => value - offset[i]) }), { t, lit: 0.8 });
  ctx.restore();
}
/** When it turns towards us it blinds us for a moment */
const blinds = (t, p) => clamp(1 - Math.abs(t - p.turns - 0.06) / 0.26) ** 2;
/** Its light, first what lies behind the plane, then the bright mouth of S.01 in front of it */
function glowBehind(ctx, t, p, { x, y, size }) {
  halo(ctx, x, y, mix(22, 262, size ** 0.85) + 150 * blinds(t, p), '#ffd88c', 0.92, { grain: 0.2 });
}
function lightSource(ctx, t, p, { x, y, mouth, flat, size }) {
  const flash = blinds(t, p);
  halo(ctx, x, y, mix(20, 150, size ** 0.85) + 90 * flash, '#ffd88c', 0.85, { grain: 0.2, flat: mix(1, 0.6, size) });
  halo(ctx, x, y, mix(9, 84, size ** 0.85) + 60 * flash, P.g0, 0.85, { grain: 0, flat: mix(1, 0.5, size) });
  form(ctx, (c) => c.ellipse(x, y, mouth, Math.max(2.6, mouth * flat), 0, 0, TURN), '#fff6d8');
}

// ── where its beam falls ──
const REACH = 2.6;
function poolAt(t, p) {
  const [x, z] = glide(t, [[p.touches, [38, 54]], [p.touches + 0.34, [17, 21]], [p.touches + 0.72, [5.4, 5.6]], [p.stays - 0.04, [-0.42, -0.2]], [p.stays + 0.36, [0, 0]]]);
  return { at: [HERE[0] + x, HERE[1] + z], r: REACH * (1 + 0.035 * Math.max(0, z)), a: smooth(p.touches - 0.06, p.touches + 0.16, t) };
}
const rimOf = (see, { at: [x, z], r }) => Array.from({ length: 96 }, (_, i) => see([x + r * Math.cos((i / 96) * TURN), 0, z + r * Math.sin((i / 96) * TURN)]).slice(0, 2));
function pool(ctx, see, { at: [x, z], r, a }, rim) {
  if (a <= 0) return;
  const [cx, cy, k] = see([x, 0, z]);
  const flat = Math.abs(see([x, 0, z - 0.1])[1] - see([x, 0, z + 0.1])[1]) / (0.2 * k);
  ctx.save();
  ctx.globalAlpha *= a;
  halo(ctx, cx, cy, 2.3 * r * k, '#d08a3a', 0.8, { flat: Math.max(0.05, flat) });
  form(ctx, rim, '#b98534', (c) => {
    c.save();
    c.translate(cx, cy);
    c.scale(1, flat);
    orb(0, 0, 1.2 * r * k, '#f0bd5c', 1, 0.8)(c);
    orb(0, 0, 0.72 * r * k, '#ffe7ac', 0.9, 1)(c);
    c.restore();
  });
  ctx.strokeStyle = rgba('#fff0bd', 0.75);
  ctx.lineWidth = mix(1.2, 3, clamp((r * k) / 420));
  ctx.beginPath();
  trace(ctx, rim);
  ctx.stroke();
  ctx.restore();
}

// ── the grass around you ──
/** Tufts on the mown meadow, clover that catches the light, and in front of us the long grass that nobody has mown */
const tufts = () => once('tufts of grass round you', () => {
  const random = prng(5405);
  const all = Array.from({ length: 560 }, () => {
    const [a, b, c, d, e] = [random(), random(), random(), random(), random()];
    const z = -4.4 + 34 * a ** 1.5;
    return { x: (b - 0.5) * (10 + 1.5 * (z + 5)), z, high: 0.07 + 0.12 * c, lean: d - 0.5, own: 7 * e };
  });
  return all.filter(({ x, z }) => Math.hypot(x, z) > 0.36).sort((one, other) => other.z - one.z);
});
const clover = () => once('clover round you', () => { const random = prng(5407); return Array.from({ length: 26 }, () => { const [a, b, c] = [random(), random(), random()]; const z = -4 + 8 * a; return { x: (b - 0.5) * (9 + 1.4 * (z + 5)), z, r: 0.018 + 0.012 * c }; }).filter(({ x, z }) => Math.hypot(x, z) > 0.7); });
const longGrass = () => once('long grass in front', () => {
  const random = prng(5408);
  return Array.from({ length: 560 }, () => {
    const [a, b, c, d, e] = [random(), random(), random(), random(), random()];
    const x = (a < 0.5 ? -1 : 1) * mix(1.3, 10.5, 2 * Math.abs(a - 0.5));
    return { x, z: -4.6 + 0.8 * b + 0.05 * Math.max(0, Math.abs(x) - 3), high: mix(0.14, 1.12, clamp((Math.abs(x) - 1.2) / 2.9) ** 1.3) * (0.5 + 0.6 * c), lean: 0.6 * (d - 0.5) - 0.16 * Math.sign(x), own: 7 * e, seeds: c > 0.74 };
  }).sort((one, other) => other.z - one.z);
});
/** One blade: a thin wedge that bends */
function blade(x, y, high, wide, bend) {
  const at = (u) => [x + bend * u * u, y - high * u * (1 - 0.12 * Math.abs(bend / (high || 1)) * u)];
  const [low, middle, tip] = [at(0), at(0.55), at(1)];
  return [[low[0] - wide, low[1]], [middle[0] - 0.62 * wide, middle[1]], tip, [middle[0] + 0.62 * wide, middle[1]], [low[0] + wide, low[1]]];
}
/** wind 0..1 = it blows down from the light */
const swayOf = (t, own, x, wind) => (0.22 + 0.4 * wind) * Math.sin((2 + 4.5 * wind) * t + own + 0.7 * x) + 0.75 * wind * clamp(x, -1, 1);
function grass(ctx, see, t, spot, wind, seen) {
  if (seen <= 0) return;
  const inLight = (x, z) => spot.a > 0.5 && Math.hypot(HERE[0] + x - spot.at[0], HERE[1] + z - spot.at[1]) < 0.985 * spot.r;
  const upright = Math.cos(see.tip); // the steeper we look down, the shorter it is
  const [dark, bright] = [[], []];
  for (const { x, z, high, lean, own } of tufts()) {
    const [px, py, k, deep] = see([HERE[0] + x, 0, HERE[1] + z]);
    if (deep < 1 || px < -20 || px > W + 20 || py > H + 60) continue;
    const sway = swayOf(t, own, x, wind);
    const list = inLight(x, z) ? bright : dark;
    for (const [aside, share] of k > 70 ? [[-0.9, 0.6], [-0.45, 0.86], [0, 1], [0.5, 0.9], [0.95, 0.62]] : [[-0.6, 0.75], [0, 1], [0.6, 0.8]]) list.push(blade(px + aside * 0.028 * k, py, high * share * k * upright, Math.max(0.7, 0.008 * k), (0.045 * aside + 0.07 * (lean + sway) * share) * k));
  }
  const flowers = clover().map(({ x, z, r }) => { const [px, py, k, deep] = see([HERE[0] + x, 0.05, HERE[1] + z]); return [px, py, r * k, deep, inLight(x, z)]; }).filter(([x, y, , deep]) => deep > 1 && x > -10 && x < W + 10 && y < H + 10);
  const dots = (list) => (c) => { for (const [x, y, r] of list) { c.moveTo(x + r, y); c.ellipse(x, y, r, 0.72 * r, 0, 0, TURN); } };
  ctx.save();
  ctx.globalAlpha *= seen;
  const every = Math.ceil(dark.length / 4);
  for (let i = 0; i < 4; i++) beams(ctx, dark.slice(i * every, (i + 1) * every), ['#4c569c', '#3d4c92', '#304384', '#273a78'][i]);
  beams(ctx, bright, '#9c6a28');
  form(ctx, dots(flowers.filter((one) => !one[4])), '#aeb8f2');
  form(ctx, dots(flowers.filter((one) => one[4])), '#fff8dc');
  ctx.restore();
}
function grassInFront(ctx, see, t, wind, seen, lamp) {
  if (seen <= 0) return;
  const [blades, heads] = [[], []];
  for (const { x, z, high, lean, own, seeds } of longGrass()) {
    const [px, py, k, deep] = see([HERE[0] + x, 0, HERE[1] + z]);
    if (deep < 1 || px < -90 || px > W + 90) continue;
    const bend = (lean + 0.55 * swayOf(t, own, x, wind)) * high * k * 0.75;
    blades.push(blade(px, py, high * k * Math.cos(see.tip), 0.012 * k, bend));
    if (seeds) { const tip = blades.at(-1)[2]; const from = [mix(px, tip[0], 0.84), mix(py, tip[1], 0.86)]; heads.push(limb([from, [mix(from[0], tip[0], 0.5), mix(from[1], tip[1], 0.5)], tip], [0.006 * k, 0.018 * k, 0.004 * k], 10)); }
  }
  if (!blades.length) return;
  ctx.save();
  ctx.globalAlpha *= seen;
  const every = Math.ceil(blades.length / 3);
  for (let i = 0; i < 3; i++) beams(ctx, blades.slice(i * every, (i + 1) * every), ['#232b6a', '#1a205a', '#12164a'][i], lamp > 0 && sh(960, 860, 380, 940, '#c98f55', 0.4 * lamp), lamp > 0 && sh(960, 860, 1540, 940, '#c98f55', 0.4 * lamp));
  beams(ctx, heads, '#1d215c', lamp > 0 && sh(960, 860, 300, 940, '#e0a868', 0.6 * lamp), lamp > 0 && sh(960, 860, 1620, 940, '#e0a868', 0.6 * lamp));
  ctx.restore();
}

// ── dust in the beam ──
const motes = () => once('dust in the beam', () => { const random = prng(5406); return Array.from({ length: 46 }, () => [random(), 2 * random() - 1, 0.7 + 1.5 * random(), 0.05 + 0.09 * random(), 7 * random()]); });
function dustInBeam(ctx, t, light, [left, right], a) {
  if (a <= 0) return;
  form(ctx, (c) => {
    for (const [from, across, r, speed, own] of motes()) {
      const down = (from + speed * t) % 1;
      const half = 0.86 * (across + 0.12 * Math.sin(1.7 * t + own));
      const x = mix(light.x + half * light.mouth, mix(left[0], right[0], 0.5 + 0.5 * half), down);
      const y = mix(light.y, mix(left[1], right[1], 0.5 + 0.5 * half), down);
      const size = r * Math.sin(Math.PI * down) ** 0.6;
      c.moveTo(x + size, y);
      c.arc(x, y, size, 0, TURN);
    }
  }, rgba('#fff3cf', 0.62 * a));
}

/** The picture from the ground */
function evening(ctx, see, t, p, last) {
  const far = levelEye(see);
  duskSky(ctx, see, t);
  farTower(ctx, far, t);
  waitingLights(ctx, far, t, p);
  farLand(ctx, see, t);
  lateGround(ctx, see, last, last > 0 ? 900 : 44, shadowsLeft(t, p));
  const [, , k] = see([HERE[0], 0, HERE[1]]);
  const close = smooth(26, 80, k);
  if (close > 0) form(ctx, (c) => c.rect(-60, 700, W + 120, H), null, sh(0, H + 60, 0, 760, '#1d2560', 0.6 * close));
  if (t < p.leavesRing) {
    grass(ctx, see, t, { a: 0 }, 0, close);
    youAndYourShadow(ctx, see, t, p, last);
    grassInFront(ctx, see, t, 0, smooth(78, 112, k), 0);
    deepen(ctx, depthOf({ ...EVENING, last }));
    return;
  }
  const light = ninth(see, far, t, p);
  const spot = poolAt(t, p);
  const rim = rimOf(see, spot);
  const [left, right] = [rim.reduce((a, b) => (b[0] < a[0] ? b : a)), rim.reduce((a, b) => (b[0] > a[0] ? b : a))];
  const beam = smooth(p.turns, p.touches + 0.2, t);
  const lamp = smooth(p.stays - 0.16, p.stays + 0.06, t);
  const wind = smooth(p.stays - 0.5, p.stays + 0.5, t);
  const lift = smooth(p.stays + 0.02, p.stays + 0.5, t);
  pool(ctx, see, spot, rim);
  glowBehind(ctx, t, p, light);
  comingPlane(ctx, see, t, p, light);
  if (lamp > 0) { // your shadow: it swings with the light, and then it grows towards us until it leaves the pool
    const from = behindPixel(see, light.x, light.y, light.deep);
    const away = [HERE[0] - from[0], HERE[1] - from[2]];
    const cast = { way: away.map((value) => value / Math.hypot(...away)), long: glide(t, [[p.stays - 0.2, 1.3], [p.stays + 0.3, 1.42], [p.too, 1.62], [p.cut, 1.92]]), spread: 0.1, lift };
    yourShadow(ctx, see, HERE, { ...cast, a: 0.42 * lamp, colour: '#1b1f58' });
    yourShadow(ctx, see, HERE, { ...cast, a: 0.72 * lamp, colour: '#4a2440', within: rim });
  }
  grass(ctx, see, t, spot, wind, close);
  if (beam > 0) coneOfLight(ctx, [[light.x - light.mouth, light.y], [light.x + light.mouth, light.y]], [right, left], '#ffcf85', 0.92 * beam);
  if (lamp > 0) { const [hx, hy] = headAt(see, HERE); halo(ctx, hx, hy + 60, 230, '#ffdf9a', 0.5 * lamp, { grain: 0.2 }); }
  youThere(ctx, see, t, HERE, { looksUp: 1, dusk: last, lamp, lift, wind: 0.5 * wind * Math.sin(7 * t) + 0.25 * wind, sun: 0 });
  grassInFront(ctx, see, t, wind, close, lamp);
  dustInBeam(ctx, t, light, [left, right], beam * lamp);
  lightSource(ctx, t, p, light);
  deepen(ctx, depthOf({ ...EVENING, last }));
}

/** 5.36 and 5.37 as one flight */
export function field(ctx, t, s) {
  const p = fieldPlan(s);
  const see = nextEye(t, p);
  if (t >= p.above) { evening(ctx, see, t, p, sunGone(t, p)); return; }
  nextWorld(ctx, t, timesOf(s, '5.32', '5.37'), { ground: () => {
    lateGround(ctx, see, 0, 44);
    youAndYourShadow(ctx, see, t, p, 0);
  } });
}
