// 4.33 to 4.36 · The one arm that is up at the round table becomes the first hand of a chain, and the table itself becomes the sun. Five people hand on a golden parcel, and with every hand the sun rises and sets once: + 1 DAY. At the far end your first grader waits. Then the people go out and the parcel flies alone. Then a second parcel comes, just as golden and just as alone: one of them has stayed. She lifts her hand, and behind her the X of the closed runway lights up.
// The people, the parcel, the child, plain and sky: s4_handers.mjs. Everything in px on the screen.
import { hand } from '../../../../bausatz/hands.mjs';
import { clamp, glide, H, halo, lin, mix, ring, s2, W, words } from '../../../../bausatz/index.mjs';
import { ARM_LAMPS, crossOnScreen } from './closed_cross.mjs';
import { smooth, timesOf, zoomBetween } from './passage.mjs';
import { raisedGeometry, tube } from './s4_boardroom.mjs';
import { childOnChair, CHILD, FEET, FOLK, fromHers, HALF, hander, HORIZON, inHers, parcel, PARCEL, plain, raisedPlaces, skyAbove, SUN, sunDisc } from './s4_handers.mjs';
import { nearness, roundPicture, roundPlan } from './s4_round.mjs';
import { snapshot } from './s4_tiles.mjs';
import { turned } from './s1_teile.mjs';

export function relayPlan(s) {
  const first = s.w('medicine') - 0.3;
  const step = 0.78;
  return {
    start: s.r('4.33'), kid: s.w('own kid') + 0.3, first, step, last: first + FOLK.length * step,
    dark: s.r('4.34'), gone: s.w('gone'), home: s.w('gone') + 0.8,
    second: s.w('second vaccine') - 0.55, vaccine: s.w('vaccine'),
    somebody: s.w('somebody had'), was: s.w('had to be'), watching: s.w('watching to stop'), trial: s.w('trial'), end: s.r('4.37'),
  };
}

// ── the sun hops along behind the chain ──
export const FIRST_SUN = [FOLK[0].x + 2, 256];
const TOP = 252;
const BELOW = HORIZON + 1.2 * SUN.r;
/** Where the sun is, and how light it makes the world (0 night … 1 day) */
export function sunAt(t, p) {
  if (t < p.first - 0.05) { // the first one is the table, it goes down before the parcel comes
    const falls = lin(p.start + 0.98, p.first - 0.1, t) ** 1.8;
    const y = mix(FIRST_SUN[1], BELOW, falls);
    return { x: FIRST_SUN[0] + 90 * falls, y, day: s2(clamp((BELOW - y) / (BELOW - TOP))) };
  }
  const phase = (t - p.first) / p.step;
  const high = phase > 0 && phase < FOLK.length ? Math.abs(Math.sin(Math.PI * phase)) : 0;
  return { x: FOLK[0].x + HALF * (2 * phase - 1), y: mix(BELOW, TOP, high), day: s2(high) };
}

// ── the first parcel ──
const CARRIED = 372; // height of its middle while it goes from hand to hand
/** Where the first parcel is. alone 0..1 = its way through the air, caught = it lies in her arms */
function firstParcel(t, p) {
  const phase = Math.min((t - p.first) / p.step, FOLK.length);
  const [whole, part] = [Math.floor(phase), phase - Math.floor(phase)];
  const from = [FOLK[0].x + HALF * (2 * (whole + mix(part, s2(part), 0.4)) - 1), CARRIED - 5 * Math.sin(2 * Math.PI * phase)];
  const alone = lin(p.gone + 0.02, p.home, t);
  if (alone <= 0) return { at: from, tilt: 0, caught: false };
  const arrives = fromHers(CATCH);
  if (alone < 1) {
    const u = mix(alone, s2(alone), 0.7);
    return { at: [mix(from[0], arrives[0], u), mix(from[1], arrives[1], u) - 520 * u * (1 - u)], tilt: 0.5 * Math.sin(2 * Math.PI * u) * (1 - u), caught: false };
  }
  const hug = s2(lin(p.home, p.home + 0.55, t));
  const rock = rocks(t, p);
  return { at: fromHers([mix(CATCH[0], LAP[0], hug) + 90 * rock, mix(CATCH[1], LAP[1], hug) + 170 * rock]), tilt: -0.07 * hug - rock, caught: true };
}
/** She rocks the parcel in her arms: how far she leans forward, in radians */
const rocks = (t, p) => 0.055 * Math.sin(2.6 * (t - p.home)) * s2(lin(p.home, p.home + 0.55, t));
/** In her units: where she catches it, where it lies in her arms */
const CATCH = [268, -560];
const LAP = [168, -492];

// ── the second one ──
const STOP_X = 790;
/** It comes alone out of the dark, stops at her hand, goes out and falls */
function secondParcel(t, p) {
  if (t < p.second - 0.9) return null; // so far outside that its glow does not reach the picture yet
  const stops = p.watching + 0.08;
  const x = glide(t, [[p.second - 0.9, -420], [p.second - 0.1, -110], [stops - 0.75, 560], [stops, STOP_X]]) - 14 * ring(t - stops, 3.4, 7) * (t > stops);
  const falls = Math.max(0, t - p.trial - 0.02);
  const floor = FEET - 6 - PARCEL.high / 2;
  const drop = CARRIED + 1750 * falls * falls;
  const landed = p.trial + 0.02 + Math.sqrt((floor - CARRIED) / 1750);
  const hop = t > landed ? 34 * Math.abs(Math.sin((t - landed) * 9)) * Math.exp(-6 * (t - landed)) : 0;
  const hover = 6 * Math.sin(2.1 * t) * (1 - s2(lin(stops - 0.3, stops, t)));
  return { at: [x, Math.min(drop + hover, floor) - hop], tilt: t > landed ? 0.05 * Math.exp(-5 * (t - landed)) * Math.cos(26 * (t - landed)) : 0.09 * s2(lin(p.trial, p.trial + 0.3, t)), glow: 1 - s2(lin(stops + 0.05, stops + 0.45, t)) };
}

// ── who does what ──
const comes = (k, p) => p.first + k * p.step;
/** How far the hands of number k are at the parcel */
function handsAt(t, p, k) {
  const there = s2(lin(comes(k, p) - 0.44, comes(k, p) - 0.05, t));
  if (k === FOLK.length - 1) return there * (1 - s2(lin(p.gone - 0.02, p.gone + 0.34, t)));
  return there * (1 - s2(lin(comes(k + 1, p) + 0.03, comes(k + 1, p) + 0.42, t)));
}
/** The arm that was up at the table comes down to take the parcel */
const armUp = (t, p) => 1 - s2(lin(p.first - 0.62, p.first - 0.14, t));
/** Everybody but the last one goes out like a lamp, from left to right */
const goneAt = (t, p, k) => (k === FOLK.length - 1 ? 0 : lin(p.dark + 0.02 + 0.1 * k, p.dark + 0.4 + 0.1 * k, t));
/** Where number k looks: at the child when we hear about it, then always at the parcel */
function gaze(t, p, k, first, second) {
  const { x } = FOLK[k];
  const to = (place, wide) => clamp((place - x) / wide, -0.86, 0.86);
  const idle = 0.1 * Math.sin(0.8 * t + 2 * k);
  let turn = mix(idle, to(CHILD.x, 420), s2(lin(p.kid - 0.1 + 0.04 * k, p.kid + 0.3 + 0.04 * k, t)));
  turn = mix(turn, to(first[0], 210), s2(lin(p.first - 0.42 - 0.03 * k, p.first - 0.02, t)));
  if (k === FOLK.length - 1 && second) turn = mix(turn, to(second[0], 160), s2(lin(p.second + 0.05, p.second + 0.6, t)));
  return turn;
}
/** The X stands in the grass far behind number 4 */
const CROSS = { x: FOLK.at(-1).x, y: 746, tall: 606 };
const crossUp = (t, p) => s2(lin(p.vaccine - 0.5, p.vaccine + 0.72, t));
const lampLit = (t, p, n) => s2(lin(0, 0.24, t - p.watching - 0.02 - 0.075 * n));
const crossLit = (t, p) => lampLit(t, p, ARM_LAMPS / 2) * (0.94 + 0.06 * Math.sin(2.4 * t));

// ── light on people who are already painted on a page of their own ──
function lightOn(c, draw) {
  c.save();
  c.globalCompositeOperation = 'source-atop';
  draw();
  c.restore();
}
const veil = (c, colour, a, [x, y, w, h] = [0, 0, W, H]) => { if (a > 0) { c.save(); c.globalAlpha *= a; c.fillStyle = colour; c.fillRect(x, y, w, h); c.restore(); } };
const lamp = (c, [x, y], r, colour, a) => halo(c, x, y, r, colour, a, { op: 'source-atop', grain: 0.1 });

/** The people of the chain on a page of their own, with the light of the sun and of the parcels on them */
function chainPage(t, p, { sun, first, second, bareArm }) {
  return snapshot('people of the chain', (c) => {
    const lit = crossLit(t, p);
    const watcher = FOLK.length - 1;
    const she = FOLK[watcher].x;
    const near = second ? clamp(1.25 - Math.abs(second.at[0] - she) / 900) * second.glow : 0; // the second parcel brings light to the one who has stayed
    for (let k = -1; k < FOLK.length; k++) {
      if (k < 0 && Math.abs(t - p.first) > 0.5) continue;
      if (k >= 0 && goneAt(t, p, k) >= 1) continue;
      const x = k < 0 ? -115 : FOLK[k].x;
      const aside = clamp((sun.x - x) / 300, -1, 1);
      const edge = (side) => 0.22 + 0.78 * sun.day * clamp(0.55 + 0.6 * side * aside) + (k === watcher ? 0.78 * lit : 0);
      hander(c, k, t, {
        to: [first.at[0], first.at[1] + PARCEL.high / 2].map((value, axis) => (axis ? value : clamp(value, x - HALF, x + HALF))),
        q: k < 0 ? 1 - s2(lin(p.first + 0.02, p.first + 0.4, t)) : handsAt(t, p, k), turn: k < 0 ? 0.5 : gaze(t, p, k, first.at, second?.at),
        up: k === 0 ? armUp(t, p) : 0, bare: k === 0 && bareArm, stop: k === watcher ? s2(lin(p.watching - 0.5, p.watching + 0.04, t)) : 0,
        l: clamp(edge(-1) + (k === watcher ? near : 0)), r: clamp(edge(1)), shade: 0.75,
      });
    }
    lightOn(c, () => {
      const night = 1 - sun.day;
      veil(c, '#0d0a35', (0.6 * night + 0.26 * s2(lin(p.dark, p.gone + 0.3, t))) * (1 - 0.62 * Math.max(near, lit)));
      veil(c, '#421c5c', 0.24 * sun.day);
      lamp(c, [sun.x, sun.y], 340, '#ffb676', 0.62 * sun.day);
      if (!first.caught) lamp(c, first.at, 290, '#ffc877', 0.8 * night);
      lamp(c, [mix(second?.at[0] ?? 0, she, 0.45), CARRIED], 420, '#ffb95e', 0.95 * near);
      for (const [k, { x }] of FOLK.entries()) if (goneAt(t, p, k) < 1) veil(c, '#0e0b38', s2(lin(0, 0.6, goneAt(t, p, k))), [x - HALF, 0, 2 * HALF, H]);
    });
    c.globalCompositeOperation = 'destination-out'; // and dark as they are, they are gone
    for (const [k, { x }] of FOLK.entries()) if (goneAt(t, p, k) < 1) veil(c, '#000', s2(lin(0.45, 1, goneAt(t, p, k))), [x - HALF - (k ? 0 : 200), 0, 2 * HALF + (k ? 0 : 200), H]);
  });
}
function childPage(t, p, { sun, first }) {
  return snapshot('child beside the chain', (c) => {
    const up = s2(lin(p.home - 0.42, p.home - 0.04, t));
    const hug = s2(lin(p.home, p.home + 0.55, t));
    const [px, py] = inHers(first.at);
    const lap = first.caught ? 1 : 0;
    childOnChair(c, t, {
      awake: up > 0 ? { up, hands: first.caught ? [px + 6, py + 26] : [mix(CATCH[0], px, 0.2), CATCH[1] + 30], nod: mix(1.2, -1.5, hug), bow: mix(0.1, 0.16, hug) + rocks(t, p) } : null,
      thing: lap ? (q) => parcel(q, px, py, { size: 1000 / CHILD.h, tilt: -first.tilt }) : null,
      l: clamp(0.25 + 0.4 * sun.day), r: clamp(0.3 + 0.7 * sun.day + 0.8 * lap), shade: 0.7,
    });
    lightOn(c, () => {
      const night = 1 - sun.day;
      const comesNear = first.caught ? 1 : s2(clamp(1 - Math.hypot(first.at[0] - 1580, first.at[1] - 540) / 420));
      veil(c, '#0d0a35', night * mix(0.52, 0.2, comesNear));
      veil(c, '#421c5c', 0.2 * sun.day);
      lamp(c, [sun.x, sun.y], 520, '#ffb676', 0.4 * sun.day);
      lamp(c, first.at, 250, '#ffc877', 0.5 * night * comesNear * (first.caught ? 0.55 : 1));
    });
  });
}
/** What stands against a low light at x throws its shadow towards us: everybody lies on his head on the ground, and the further he stands from the light, the more aslant. list = [[page, middle, from, to], …] = one figure on a page */
const LONG = 0.46;
function shadows(ctx, name, list, x, a) {
  if (a <= 0.01) return;
  const dark = snapshot(name, (c) => {
    for (const [page, middle, from, to] of list) {
      const slant = 0.0011 * (middle - x);
      c.save();
      c.transform(1, 0, -slant, -LONG, slant * FEET, FEET - 6 + LONG * FEET);
      c.drawImage(page, from, 0, to - from, FEET + 4, from, 0, to - from, FEET + 4);
      c.restore();
    }
    const fading = c.createLinearGradient(0, FEET, 0, H);
    fading.addColorStop(0, 'rgba(18, 10, 56, 1)');
    fading.addColorStop(1, 'rgba(18, 10, 56, 0.1)');
    c.globalCompositeOperation = 'source-in';
    c.fillStyle = fading;
    c.fillRect(0, 0, W, H);
  });
  ctx.save();
  ctx.globalAlpha *= a;
  ctx.drawImage(dark, 0, 0, W, H);
  ctx.restore();
}
/** Everybody who stands on the plain, one by one */
const figures = (people, child) => [...FOLK.map(({ x }) => [people, x, x - HALF, x + HALF]), [child, CHILD.x, CHILD.x - 170, W]];

const CREAM = '#fff3d6';
/** One more day on the ground below everybody who had the parcel in his hands */
function days(ctx, t, p) {
  for (const [k, { x }] of FOLK.entries()) {
    const said = comes(k, p) + 0.34;
    const leaves = k === FOLK.length - 1 ? lin(p.gone, p.gone + 0.35, t) : goneAt(t, p, k);
    if (t < said - 0.1 || leaves >= 1) continue;
    ctx.save();
    ctx.globalAlpha *= 1 - s2(leaves);
    words(ctx, t, [{ w: '+ 1 DAY', t: said }], x, 866, { size: 66, align: 'center', color: CREAM });
    ctx.restore();
  }
}

/** Sky, sun and plain */
function plainAndSky(ctx, t, p, { sky = true, land = 1 }) {
  const sun = sunAt(t, p);
  if (sky) skyAbove(ctx, sun.day, { drift: turned(t, [[p.start, 34], [p.last - 0.3, 34], [p.last + 0.6, 7], [p.end, 7]]) });
  if (sky && sun.day > 0) {
    halo(ctx, sun.x, Math.min(sun.y, HORIZON), 620, '#ff9e5e', 0.62 * sun.day, { grain: 0.3 });
    sunDisc(ctx, sun.x, sun.y, SUN.r);
  }
  if (land <= 0) return;
  ctx.save();
  ctx.globalAlpha *= land;
  plain(ctx, sun.day);
  if (sun.day > 0) halo(ctx, sun.x, HORIZON + 24, 700, '#ff9a5c', 0.5 * sun.day, { flat: 0.16, grain: 0.3 });
  ctx.restore();
}
function crossInGrass(ctx, t, p) {
  const seen = s2(lin(p.second, p.second + 0.4, t));
  if (seen <= 0) return;
  ctx.save();
  ctx.globalAlpha *= seen;
  crossOnScreen(ctx, CROSS.x, CROSS.y, CROSS.tall, { below: 1, up: crossUp(t, p), lit: (arm, n) => lampLit(t, p, n), glow: 0.94 + 0.06 * Math.sin(2.4 * t), rim: ['#8d7be0', -1] });
  ctx.restore();
}
/** Everybody on the plain with shadows, words and parcels */
function folkOnPlain(ctx, t, p) {
  const sun = sunAt(t, p);
  const first = firstParcel(t, p);
  const second = secondParcel(t, p);
  const night = 1 - sun.day;
  const people = chainPage(t, p, { sun, first, second });
  const child = childPage(t, p, { sun, first });
  shadows(ctx, 'shadows of the sun', figures(people, child), sun.x, 0.55 * sun.day);
  shadows(ctx, 'shadow of the cross', [[people, CROSS.x, 700, 1400]], CROSS.x, 0.6 * crossLit(t, p));
  days(ctx, t, p);
  words(ctx, t, [{ w: 'SOMEBODY', t: p.somebody }, { w: 'WAS', t: p.was }, { w: 'WATCHING', t: p.watching }], CROSS.x - 60, 866, { size: 92, align: 'center', color: CREAM });
  if (first.caught) halo(ctx, ...first.at, 300, '#e8893c', 0.5 * night, { grain: 0.35 });
  ctx.drawImage(people, 0, 0, W, H);
  ctx.drawImage(child, 0, 0, W, H);
  if (!first.caught) parcel(ctx, ...first.at, { tilt: first.tilt, night });
  if (second) parcel(ctx, ...second.at, { tilt: second.tilt, glow: second.glow, night: 1 });
}
/** From the last hand on we go nearer to her, slowly at first */
const NEAR = [FOLK.at(-1).x, 800];
const near = (t, p) => glide(t, [[p.last - 0.2, 1], [p.gone, 1.012], [p.second, 1.032], [p.somebody - 0.4, 1.042], [p.watching + 0.6, 1.068], [p.end + 0.9, 1.095]]);
/** The picture as the camera sees it, or only parts of it, for the way up to the tower: back = { sky, land 0..1 } or false · sunk = how many px the X and the people have already sunk */
export function relayPicture(ctx, t, p, { back = {}, front = true, sunk = [0, 0] } = {}) {
  const size = near(t, p);
  ctx.save();
  ctx.translate(...NEAR);
  ctx.scale(size, size);
  ctx.translate(-NEAR[0], -NEAR[1]);
  if (back) plainAndSky(ctx, t, p, back);
  if (front && sunk[0] < 1180) { // as long as its upper tips and their glow are in the picture
    ctx.save();
    ctx.translate(0, sunk[0] / size);
    crossInGrass(ctx, t, p);
    ctx.restore();
  }
  if (front && sunk[1] < 1000) {
    ctx.save();
    ctx.translate(0, sunk[1] / size);
    folkOnPlain(ctx, t, p);
    ctx.restore();
  }
  ctx.restore();
}
export const relay = (ctx, t, s) => relayPicture(ctx, t, relayPlan(s));

// ── the round table becomes the sun ──
const QUARTER = Math.PI / 2;
/** The disc of the carpet draws together, turns by a quarter and starts to glow: it is the sun. The plain with its people comes up from below, and the arm that is up gets the woman who belongs to it */
export const tableIsSun = {
  k: 'fn', lead: 0.27, dur: 1.08,
  fn(ctx, u, before, after, t, s) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const old = roundPlan(s);
    const p = relayPlan(timesOf(s, '4.33', '4.37'));
    const share = smooth(0, 0.9, u);
    const disc = zoomBetween({ x: 960, y: 540, r: 1130 }, { x: FIRST_SUN[0], y: FIRST_SUN[1], r: SUN.r }, share);
    const spin = -QUARTER * smooth(0.02, 0.78, u);
    const size = (disc.r / mix(1130, 716, smooth(0, 0.34, u))) * nearness(t, old);
    const gold = smooth(0.24, 0.7, u);
    const rise = 860 * (1 - smooth(0.14, 0.86, u));
    const world = [disc.x - FIRST_SUN[0], (disc.y - FIRST_SUN[1]) * (1 - smooth(0.3, 0.9, u)) + rise];
    skyAbove(ctx, 1, { down: Math.min(world[1], 690), drift: turned(t, [[p.start, 34], [p.end, 34]]) });
    // the disc: inside it the room from above
    halo(ctx, disc.x, disc.y, disc.r + 508, '#ff9e5e', 0.62 * gold, { grain: 0.3 });
    if (gold < 1) {
      ctx.save();
      ctx.beginPath();
      ctx.arc(disc.x, disc.y, disc.r, 0, 7);
      ctx.clip();
      ctx.translate(disc.x, disc.y);
      ctx.rotate(spin);
      ctx.scale(size, size);
      ctx.translate(-960, -540);
      roundPicture(ctx, t, old, { one: u < 0.1 });
      ctx.restore();
    }
    if (gold > 0) {
      ctx.save();
      ctx.globalAlpha *= gold;
      sunDisc(ctx, disc.x, disc.y, disc.r);
      ctx.restore();
    }
    // plain and people come up from below
    if (world[1] < 900) {
      const sun = { x: FIRST_SUN[0], y: FIRST_SUN[1], day: 1 };
      const page = snapshot('chain on its way up', (c) => {
        const first = firstParcel(t, p);
        const people = chainPage(t, p, { sun, first, second: null, bareArm: u < HERS });
        const child = childPage(t, p, { sun, first });
        shadows(c, 'shadows of the sun', figures(people, child), sun.x, 0.55);
        for (const one of [people, child]) c.drawImage(one, 0, 0, W, H);
      });
      plain(ctx, 1, world[1]);
      halo(ctx, sun.x, HORIZON + 24 + world[1], 700, '#ff9a5c', 0.5, { flat: 0.16, grain: 0.3 });
      ctx.drawImage(page, 0, world[1], W, H);
    }
    arm(ctx, u, { disc, spin, size, world });
  },
};
const HERS = 0.86; // from here on the arm lies exactly where hers is, and hers takes over
/** The arm on its way from the table to the chain. It lies over everything, because it is nearest to us */
function arm(ctx, u, { disc, spin, size, world }) {
  const [from, to] = [raisedGeometry(0), raisedPlaces()];
  const v = smooth(0.06, 0.82, u);
  const near = size ** (1 - v) * mix(1, 0.62, smooth(0, 0.8, u)) ** v; // while the table goes away, the arm stays longer with us
  const [cos, sin] = [Math.cos(spin), Math.sin(spin)];
  const inDisc = ([x, y], scale) => [scale * ((x - 960) * cos - (y - 540) * sin), scale * ((x - 960) * sin + (y - 540) * cos)];
  const root = inDisc(from.sleeve[0], size);
  const old = (point) => { const [x, y] = inDisc([point[0] - from.sleeve[0][0] + 960, point[1] - from.sleeve[0][1] + 540], near); return [disc.x + root[0] + x, disc.y + root[1] + y]; };
  const place = (before, after) => { const [ax, ay] = old(before); return [mix(ax, after[0] + world[0] * (1 - v), v), mix(ay, after[1] + (disc.y - FIRST_SUN[1]), v)]; };
  const palm = place(from.palm, to.palm);
  const wrist = to.palm.map((value, axis) => value + 0.42 * (to.elbow[axis] - to.palm[axis]));
  const [shoulder, elbow, cuff] = [place(from.sleeve[0], to.shoulder), place(from.sleeve[1], to.elbow), place(from.sleeve[2], wrist)];
  const wide = from.radii.map((one, i) => mix(one * near, to.wide[i], v));
  const turnedBy = (spin * 180) / Math.PI;
  const page = snapshot('arm on its way to the sun', (c) => {
    hand(c, ...palm, mix(from.size * near, to.size, v), { ...from.how, elbow, yaw: mix(180, 0, v), pitch: mix(from.how.pitch, 0, v), roll: mix(from.how.roll + turnedBy, -5, v), sleeve: false });
    const coat = FOLK[0].look.coat;
    tube(c, shoulder, elbow, wide[0], wide[1], coat, false);
    tube(c, elbow, cuff, wide[1], wide[2], coat, true);
    const light = smooth(0.4, HERS, u); // the light that lies on all of them in chainPage() comes over it while the disc begins to glow
    lightOn(c, () => { veil(c, '#421c5c', 0.24 * light); lamp(c, [disc.x, disc.y], 340, '#ffb676', 0.62 * light); });
  });
  ctx.save();
  ctx.globalAlpha *= smooth(0, 0.09, u) * (1 - smooth(HERS, 1, u));
  ctx.drawImage(page, 0, 0, W, H);
  ctx.restore();
}
