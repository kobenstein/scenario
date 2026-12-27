// 4.33 to 4.36 · The one arm that is up at the round table belongs to somebody who stands far away on an evening meadow, and the table itself is the sun behind her. From there a chain of five people comes towards us, each of them larger than the one before, and at its end, right beside us, your first grader waits.
// They hand on a golden parcel, and with every hand the sun rises and sets once: + 1 DAY. Then the people go out and the parcel flies alone. Then a second parcel comes over the empty meadow, just as golden and just as alone: one of them has stayed. She lifts her hand, and behind her the X of the closed runway lights up.
// The people, the parcel, the child, meadow and sky: s4_handers.mjs. Places on the meadow in metres, everything else in px on the screen.
import { hand } from '../../../../bausatz/hands.mjs';
import { clamp, glide, H, halo, lin, mix, ring, s2, scaled, W, words } from '../../../../bausatz/index.mjs';
import { ARM_LAMPS, crossOnScreen } from './closed_cross.mjs';
import { eye } from './eye.mjs';
import { smooth, timesOf, zoomBetween } from './passage.mjs';
import { turned } from './s1_teile.mjs';
import { raisedGeometry, tube } from './s4_boardroom.mjs';
import { blades, CHILD, childOnChair, FOLK, fromHers, grass, inHers, LAB, meadow, parcel, PARCEL, raisedPlaces, skyAbove, stander, SUN, sunDisc } from './s4_handers.mjs';
import { nearness, roundPicture, roundPlan } from './s4_round.mjs';
import { snapshot } from './s4_tiles.mjs';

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

// ── the camera ──
const EYES = 0.62; // metres: we look from the height of the child
const FOCUS = 1400;
/** It goes along with the parcel, a little to the right and forward, and then closer to the one who has stayed. tilt = px that everything still lies lower */
export function relayCamera(t, p, tilt = 0) {
  const [x, z, line] = glide(t, [[p.start + 0.7, [-0.14, -0.24, 606]], [p.last, [0, 0, 600]], [p.second, [0.04, 0.03, 602]], [p.watching + 0.1, [0.21, 0.13, 610]], [p.end + 0.9, [0.26, 0.21, 612]]]);
  const world = ([sx, , k]) => [x + (sx - 960) / k, z + FOCUS / k]; // from [px, px, px per metre] back to [x, z] on the meadow
  return Object.assign(eye({ at: [x, EYES, z], f: FOCUS, cy: line + tilt, near: 0.1 }), { horizon: line + tilt, world });
}
/**
 * Where everything is on the screen. folk, kid = { x, y: the ground below them, k: px per metre, u: px per unit of the body }
 * hands = the six places [x, y, px per metre] where the parcel goes from one to the next, way = all places it passes: number n + 0.5 = in front of person n
 */
function stage(see) {
  const standing = ([x, z], tall) => { const [sx, sy, k] = see([x, 0, z]); return { x: sx, y: sy, k, u: (tall * k) / 1000 }; };
  const folk = FOLK.map(({ at, tall }) => standing(at, tall));
  const kid = standing(CHILD.at, CHILD.tall);
  const meet = (a, b) => { // both of them have to reach equally far
    const share = a.u / (a.u + b.u);
    const k = a.k ** (1 - share) * b.k ** share;
    return [mix(a.x, b.x, share), mix(a.y, b.y, share) - 1.1 * k, k];
  };
  const [one, last] = [folk[0], folk.at(-1)];
  const hands = [[one.x - 300 * one.u, one.y - 1.06 * one.k, 0.97 * one.k], ...folk.slice(1).map((next, i) => meet(folk[i], next)), [last.x + 226 * last.u, last.y - 1.13 * last.k, 1.03 * last.k]]; // the last one is before the eyes of the child
  const way = [...folk.flatMap((who, i) => [[i, hands[i]], [i + 0.5, [who.x, who.y - 1.13 * who.k, 1.05 * who.k]]]), [folk.length, hands.at(-1)]];
  return { folk, kid, hands, way, horizon: see.horizon };
}

// ── the sun hops along behind the chain ──
/** The first one is the table: her raised hand lies in it */
const firstSun = ({ folk: [one] }) => [one.x - 116 * one.u, one.y - 1335 * one.u];
/** How high it climbs behind each of them, in px above the horizon */
const CLIMBS = [132, 182, 246, 316, 386];
/** Where the sun is, and how light it makes the world (0 night … 1 day) */
export function sunAt(t, p, place) {
  const below = place.horizon + 1.2 * SUN.r;
  if (t < p.first - 0.05) { // the table goes down before the parcel comes
    const [x, y] = firstSun(place);
    const falls = lin(p.start + 0.98, p.first - 0.1, t) ** 1.8;
    const now = mix(y, below, falls);
    return { x: x + 26 * falls, y: now, day: s2(clamp((below - now) / (below - y))) };
  }
  const phase = (t - p.first) / p.step;
  const n = clamp(Math.floor(phase), 0, FOLK.length - 1);
  const high = phase > 0 && phase < FOLK.length ? Math.abs(Math.sin(Math.PI * phase)) : 0;
  const [from, to] = [place.hands[n], place.hands[n + 1]];
  return { x: mix(from[0], to[0], clamp(phase - n)), y: mix(below, place.horizon - CLIMBS[n], high), day: s2(high) };
}

// ── the first parcel ──
const METRES = 0.32 / PARCEL.wide; // so large is one px of its picture
/** How far it has come: n = between person n − 1 and person n */
const phaseOf = (t, p) => { const phase = clamp((t - p.first) / p.step, 0, FOLK.length); const whole = Math.min(Math.floor(phase), FOLK.length - 1); return whole + mix(phase - whole, s2(phase - whole), 0.4); };
const carried = (place, phase) => glide(phase, place.way);
/** Where the first parcel is: at = its middle, k = px per metre there. holder = who has it, null = nobody, hug = null: it is not in her arms yet, 0..1: how close she holds it, so much of its light her arms cover */
function firstParcel(t, p, place) {
  const { hands, kid } = place;
  const comes = lin(p.first - 0.95, p.first, t);
  if (comes < 1) { // it leaves the house far away
    const u = mix(comes, s2(comes), 0.6);
    const [x, y, k] = hands[0];
    return { at: [mix(LAB.x, x, u), mix(place.horizon - 6, y, u) - 16 * Math.sin(Math.PI * u)], k: mix(26, k, u), tilt: 0, there: s2(lin(0, 0.2, comes)), holder: 0 };
  }
  const alone = lin(p.gone + 0.02, p.home, t);
  if (alone <= 0) {
    const phase = phaseOf(t, p);
    const [x, y, k] = carried(place, phase);
    return { at: [x, y - 0.014 * k * Math.sin(2 * Math.PI * phase)], k, tilt: 0, there: 1, holder: Math.min(Math.floor(phase), FOLK.length - 1) };
  }
  const [from, to] = [hands.at(-1), fromHers(kid, CATCH)];
  if (alone < 1) { // up past her face and down again in one large bow, nobody holds it
    const u = mix(alone, s2(alone), 0.7);
    const bow = (a, b, c, d) => a * (1 - u) ** 3 + 3 * b * u * (1 - u) ** 2 + 3 * c * u * u * (1 - u) + d * u ** 3;
    return { at: [bow(from[0], from[0] + 22, to[0] + 66, to[0]), bow(from[1], from[1] - 350, to[1] - 480, to[1])], k: mix(from[2], kid.k, u), tilt: 0.42 * Math.sin(2 * Math.PI * u) * (1 - u), there: 1, holder: null, hug: null };
  }
  const hug = s2(lin(p.home, p.home + 0.55, t));
  const rock = rocks(t, p);
  return { at: fromHers(kid, [mix(CATCH[0], LAP[0], hug) + 90 * rock, mix(CATCH[1], LAP[1], hug) + 170 * rock]), k: kid.k, tilt: -0.07 * hug - rock, there: 1, holder: null, hug };
}
/** How much of its light still reaches the others */
const openLight = ({ hug, there }) => there * (1 - 0.72 * (hug ?? 0));
/** She rocks the parcel in her arms: how far she leans forward, in radians */
const rocks = (t, p) => 0.055 * Math.sin(2.6 * (t - p.home)) * s2(lin(p.home, p.home + 0.55, t));
/** In her units: where she catches it, where it lies in her arms */
const CATCH = [268, -560];
const LAP = [168, -492];

// ── the second one ──
/** It comes alone over the meadow, past all the places where nobody stands any more, stops at her hand, goes out and falls */
function secondParcel(t, p, { folk, horizon }) {
  const leaves = p.second - 0.25;
  if (t < leaves) return null;
  const she = folk.at(-1);
  const stops = p.watching + 0.08;
  const way = [[0, [LAB.x, horizon - 6, 26]], ...folk.slice(0, -1).map((who, i) => [i + 1, [who.x + 20 * who.u, who.y - 1.12 * who.k, who.k]]), [5, [she.x - 553 * she.u, she.y - 690 * she.u, 0.97 * she.k]]];
  const [x, y, k] = glide(glide(t, [[leaves, 0], [leaves + 0.9, 1.25], [leaves + 1.7, 2.6], [stops - 0.6, 4.05], [stops, 5]]), way);
  const back = t > stops ? 15 * ring(t - stops, 3.4, 7) : 0;
  const falls = Math.max(0, t - p.trial - 0.02);
  const floor = she.y - 5 - 0.5 * PARCEL.high * METRES * k;
  const landed = p.trial + 0.02 + Math.sqrt(Math.max(0, floor - y) / 1900);
  const hop = t > landed ? 34 * Math.abs(Math.sin((t - landed) * 9)) * Math.exp(-6 * (t - landed)) : 0;
  const hover = 0.016 * k * Math.sin(2.1 * t) * (1 - s2(lin(stops - 0.3, stops, t)));
  return {
    at: [x - back, Math.min(y + 1900 * falls * falls + hover, floor) - hop], k, floor, there: s2(lin(leaves, leaves + 0.3, t)),
    tilt: t > landed ? 0.05 * Math.exp(-5 * (t - landed)) * Math.cos(26 * (t - landed)) : 0.09 * s2(lin(p.trial, p.trial + 0.3, t)), glow: 1 - s2(lin(stops + 0.05, stops + 0.45, t)),
  };
}
const drawParcel = (ctx, { at, k, tilt, there, glow = 1 }, night) => {
  ctx.save();
  ctx.globalAlpha *= there;
  parcel(ctx, ...at, { size: k * METRES, tilt, glow, night });
  ctx.restore();
};

// ── who does what ──
const comes = (k, p) => p.first + k * p.step;
const LAST = FOLK.length - 1;
/** Everybody but the last one goes out like a lamp, one after the other, the farthest first */
const goneAt = (t, p, k) => (k === LAST ? 0 : lin(p.dark + 0.02 + 0.1 * k, p.dark + 0.4 + 0.1 * k, t));
/** What the body of number k does: he turns back to take the parcel, swings round with it and holds it out to the next one */
const bodyAt = (t, p, k) => {
  const [take, give] = [comes(k, p), comes(k + 1, p)];
  const lets = k === LAST ? p.gone : give; // here his hands leave it
  const swing = glide(t, [[take - 0.62, k ? 0.5 : 0], [take - 0.07, -1.3], [take + 0.07, -1.3], [take + 0.4, 0], [give - 0.05, 0.84], [lets + 0.08, 0.86], [lets + 0.8, 0.46]]);
  return k === LAST ? mix(swing, -0.42, s2(lin(p.second + 0.1, p.watching - 0.1, t))) : swing;
};
function poseOf(t, p, k, place, first, second, bare) {
  const [take, give] = [comes(k, p), comes(k + 1, p)];
  const lets = k === LAST ? p.gone : give;
  const who = place.folk[k];
  const his = ([x, y]) => [(x - who.x) / who.u, (y - who.y) / who.u];
  const [px, py, pk] = carried(place, clamp(phaseOf(t, p), k, k + 1));
  const looksTo = ([x]) => 1.45 * clamp((x - who.x) / (430 * who.u), -1, 1);
  const wakes = k ? comes(k - 1, p) - 0.5 : p.first - 0.9; // he sees it coming one person earlier
  let face = (k ? 0.5 : 0.1) + 0.12 * Math.sin(0.8 * t + 2 * k);
  face = mix(face, 1.3, s2(lin(p.kid - 0.1 + 0.04 * k, p.kid + 0.35 + 0.04 * k, t))); // at the child, when we hear about her
  face = mix(face, looksTo(first.at), s2(lin(wakes, wakes + 0.45, t)));
  if (k === LAST && second) face = mix(face, looksTo(second.at), s2(lin(p.second + 0.05, p.second + 0.7, t)));
  const q = s2(lin(take - 0.46, take - 0.06, t)) * (1 - s2(lin(lets + 0.04, lets + 0.46, t)));
  return {
    body: bodyAt(t, p, k), spin: (bodyAt(t + 0.02, p, k) - bodyAt(t - 0.02, p, k)) / 0.04, face, nod: -0.4 * q, q, bare,
    lean: glide(t, [[take - 0.52, 0], [take - 0.04, -46], [take + 0.08, -46], [take + 0.42, 0], [give - 0.03, 42], [lets + 0.08, 42], [lets + 0.62, 0]]) - (k === LAST ? 24 * s2(lin(p.watching - 0.5, p.watching, t)) : 0),
    to: his([px, py + 0.5 * PARCEL.high * METRES * pk]), way: glide(t, [[take, -1], [take + 0.38, 0], [give - 0.05, 1]]),
    up: k ? 0 : 1 - s2(lin(p.first - 0.72, p.first - 0.24, t)), // the arm that was up at the table comes down to take the parcel
    stop: k === LAST ? s2(lin(p.watching - 0.5, p.watching + 0.04, t)) : 0,
  };
}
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

/** A page for somebody whose feet stand at (x, y): from left to right and from top to foot in his units, u = px per unit, most = the largest u of the whole take. draw(c) paints in px on the screen */
function pageOf(name, { x, y, u }, [left, right, top, foot], most, draw) {
  const [w, h] = [Math.ceil((right - left) * most), Math.ceil((foot - top) * most)];
  const [x0, y0] = [Math.round(x + left * u - 0.5 * (right - left) * (most - u)), Math.round(y + top * u - (foot - top) * (most - u))];
  if (y0 > H || x0 > W || x0 + w < 0) return null; // out of the picture
  const picture = snapshot(name, (c) => { c.translate(-x0, -y0); draw(c, [x0, y0, w, h]); }, w, h);
  return { picture, x0, y0, w, h, x, y, tall: 1000 * u };
}
const layPage = (ctx, { picture, x0, y0, w, h }) => ctx.drawImage(picture, x0, y0, w, h);

/** Number k on a page of his own, with the light of the sun and of the parcels on him */
function personPage(t, p, k, place, { sun, first, second, bare }) {
  if (goneAt(t, p, k) >= 1) return null;
  const who = place.folk[k];
  const most = (FOLK[k].tall * FOCUS) / (FOLK[k].at[1] - 0.24) / 1000;
  return pageOf(`number ${k} of the chain`, who, [-640, 640, -1250, 40], most, (c, all) => {
    const last = k === LAST;
    const night = 1 - sun.day;
    const lit = last ? crossLit(t, p) : 0;
    const near = last && second ? clamp(1.3 - Math.abs(second.at[0] - who.x) / (1000 * who.u)) * second.glow : 0; // the second parcel brings light to the one who has stayed
    const his = (first.at[0] - who.x) / (420 * who.u); // the first one: so far beside him, −1 … 1
    const open = night * openLight(first);
    const shines = open * clamp(1.5 - Math.abs(his));
    const aside = clamp((sun.x - who.x) / 300, -1, 1);
    const edge = (side) => clamp(0.2 + 0.8 * sun.day * clamp(0.6 + 0.6 * side * aside) + 0.8 * lit + 0.7 * shines * clamp(0.6 + 1.2 * side * his) + (side < 0 ? near : 0));
    const pose = poseOf(t, p, k, place, first, second, bare);
    scaled(c, who.x, who.y, who.u, (q) => stander(q, k, t, { ...pose, l: edge(-1), r: edge(1), shade: 0.75 }));
    lightOn(c, () => {
      const far = [0.34, 0.24, 0.13, 0.05, 0][k]; // the air between us
      veil(c, '#c7597c', far * 0.75 * sun.day, all);
      veil(c, '#1c1760', far * night, all);
      veil(c, '#0d0a35', (0.56 * night + 0.16 * s2(lin(p.dark, p.gone + 0.3, t))) * (1 - 0.66 * Math.max(near, lit, 0.7 * shines)), all);
      veil(c, '#421c5c', 0.22 * sun.day, all);
      lamp(c, [sun.x, sun.y], 330, '#ffb676', 0.6 * sun.day);
      lamp(c, first.at, Math.max(60, 0.72 * first.k), '#ffc877', 0.85 * open);
      if (second) lamp(c, second.at, 1.5 * second.k, '#ffc06a', 0.9 * near);
      veil(c, '#0e0b38', s2(lin(0, 0.6, goneAt(t, p, k))), all); // he goes out
    });
  });
}
function childPage(t, p, place, { sun, first }) {
  const { kid } = place;
  return pageOf('child beside the chain', kid, [-520, 540, -980, 40], (CHILD.tall * FOCUS) / (CHILD.at[1] - 0.24) / 1000, (c, all) => {
    const up = s2(lin(p.home - 0.42, p.home - 0.04, t));
    const [px, py] = inHers(kid, first.at);
    const caught = first.hug != null;
    const hug = first.hug ?? 0;
    const comesNear = caught ? 1 : s2(clamp(1.15 - Math.hypot(first.at[0] - kid.x + 130, first.at[1] - kid.y + 380) / 560));
    childOnChair(c, t, kid, {
      awake: up > 0 ? { up, hands: caught ? [px + 6, py + 26] : [mix(CATCH[0], clamp(px, 150, 330), 0.2), CATCH[1] + 30], nod: mix(1.2, -1.5, hug), bow: mix(0.1, 0.16, hug) + rocks(t, p) } : null,
      thing: caught ? (q) => parcel(q, px, py, { size: (METRES * kid.k) / kid.u, tilt: -first.tilt }) : null,
      l: clamp(0.3 + 0.7 * sun.day + 0.8 * comesNear * (1 - sun.day)), r: clamp(0.25 + 0.4 * sun.day), shade: 0.7,
    });
    lightOn(c, () => {
      const night = 1 - sun.day;
      veil(c, '#0d0a35', night * mix(0.46, 0.18, comesNear), all);
      veil(c, '#421c5c', 0.18 * sun.day, all);
      lamp(c, [sun.x, sun.y], 760, '#ffb676', 0.42 * sun.day);
      lamp(c, first.at, 0.66 * kid.k, '#ffc877', 0.5 * night * comesNear * mix(1, 0.6, hug));
    });
  });
}
/** What stands against a low light at [lx, ly] on the ground throws its shadow towards us, on the line from the light through his feet. pages = who stands there, longs = how long each shadow is, as a share of the way from the light to him */
function shadows(ctx, name, pages, [lx, ly], longs, a) {
  if (a <= 0.01) return;
  const dark = snapshot(name, (c) => {
    pages.forEach((page, i) => {
      if (!page) return;
      const [dx, dy] = [((page.x - lx) * longs[i]) / page.tall, ((page.y - ly) * longs[i]) / page.tall];
      c.save();
      c.transform(1, 0, -dx, -dy, dx * page.y, page.y + dy * page.y);
      layPage(c, page);
      c.restore();
    });
    const fading = c.createLinearGradient(0, ly, 0, H + 60);
    fading.addColorStop(0, 'rgba(20, 10, 58, 1)');
    fading.addColorStop(1, 'rgba(20, 10, 58, 0.25)');
    c.globalCompositeOperation = 'source-in';
    c.fillStyle = fading;
    c.fillRect(0, 0, W, H);
  });
  ctx.save();
  ctx.globalAlpha *= a;
  ctx.drawImage(dark, 0, 0, W, H);
  ctx.restore();
}
/** How long the evening makes everybody's shadow: the farther away, the shorter it looks. The last one is the child's */
const LONGS = [0.2, 0.32, 0.54, 0.95, 1.7, 1.9];

const CREAM = '#fff3d6';
/** One more day in the grass between everybody who had the parcel in his hands and the next one */
function days(ctx, t, p, { folk, kid, hands, horizon }) {
  for (const [k, who] of folk.entries()) {
    const said = comes(k, p) + 0.34;
    const leaves = k === LAST ? lin(p.gone, p.gone + 0.35, t) : goneAt(t, p, k);
    if (t < said - 0.1 || leaves >= 1) continue;
    const next = folk[k + 1];
    const [from, to] = [who.x + 88 * who.u, next ? next.x - 88 * next.u : kid.x - 170 * kid.u];
    const near = hands[k + 1][2];
    const size = Math.min(75, 15 + 0.17 * near); // the last one has to fit between her shoe and the chair
    ctx.save();
    ctx.globalAlpha *= 1 - s2(leaves);
    words(ctx, t, [{ w: '+ 1 DAY', t: said }], (from + to) / 2, Math.min(880, horizon + EYES * near + 0.5 * size), { size, align: 'center', color: CREAM });
    ctx.restore();
  }
}

/** Sky, sun and meadow */
function meadowAndSky(ctx, see, t, p, place, { sky = true, land = 1 }) {
  const sun = sunAt(t, p, place);
  if (sky) skyAbove(ctx, see.horizon, sun.day, { drift: turned(t, [[p.start, 34], [p.last - 0.3, 34], [p.last + 0.6, 7], [p.end, 7]]) });
  if (sky && sun.day > 0) {
    halo(ctx, sun.x, Math.min(sun.y, see.horizon), 640, '#ff9e5e', 0.62 * sun.day, { grain: 0.3 });
    sunDisc(ctx, sun.x, sun.y, SUN.r);
  }
  if (land <= 0) return;
  const paint = (c) => {
    meadow(c, see, t, sun.day, { lights: shining(t, p, place, sun, see) });
    if (sun.day > 0) halo(c, sun.x, see.horizon + 24, 720, '#ff9a5c', 0.5 * sun.day, { flat: 0.16, grain: 0.3 });
  };
  if (land >= 1) {
    paint(ctx);
    return;
  }
  ctx.save();
  ctx.globalAlpha *= land;
  ctx.drawImage(snapshot('meadow that sinks', paint), 0, 0, W, H);
  ctx.restore();
}
/** Everything below the sun shines, the nearer to its column the more */
const underSun = (x, strength) => (sx) => strength * clamp(1 - Math.abs(sx - x) / 620) ** 1.5;
/** What makes the grass shine, for meadow() and grass() */
function shining(t, p, place, sun, see) {
  const first = firstParcel(t, p, place);
  const second = secondParcel(t, p, place);
  const lights = [underSun(sun.x, 0.9 * sun.day)];
  const around = ({ at, k }, strength) => { const [px, pz] = see.world([...at, k]); lights.push((sx, x, z) => strength * clamp(1 - Math.hypot(x - px, z - pz) / 2.1) ** 1.3); }; // so far, in metres, a parcel lights up the grass
  around(first, (1 - sun.day) * openLight(first));
  if (second) around(second, second.glow * second.there);
  return lights;
}
/** The X stands in the grass behind the one who has stayed */
function crossInGrass(ctx, see, t, p, place) {
  const seen = s2(lin(p.second, p.second + 0.4, t));
  if (seen <= 0) return;
  const [, y, k] = see([0, 0, 6.3]);
  ctx.save();
  ctx.globalAlpha *= seen;
  crossOnScreen(ctx, place.folk.at(-1).x + 4, y, 3.02 * k, { below: 1, up: crossUp(t, p), lit: (arm, n) => lampLit(t, p, n), glow: 0.94 + 0.06 * Math.sin(2.4 * t), rim: ['#8d7be0', -1] });
  ctx.restore();
}
/** A few blades of grass before the feet of somebody, so that he stands in the meadow. right = so far to his right they may grow, in metres: beside the last one of the chain the + 1 DAY begins there, and a blade before its plus makes it ÷ 1 DAY */
const atHisFeet = ([x, z], right = 1) => [[-0.2, 0.05, -0.3], [-0.11, 0.034, 0.1], [0.02, 0.03, -0.1], [0.13, 0.04, 0.2], [0.22, 0.055, 0.4]].filter(([aside]) => aside < right).map(([aside, high, lean], i) => [x + aside, z - 0.05, high, lean, 0.3 + 0.12 * i, 0]);
/** Everybody on the meadow with shadows, words and parcels. sun = null: the one of this moment, bare = true: somebody else draws the raised arm */
function folkOnMeadow(ctx, see, t, p, place, { sun = sunAt(t, p, place), bare = false } = {}) {
  const first = firstParcel(t, p, place);
  const second = secondParcel(t, p, place);
  const night = 1 - sun.day;
  const people = FOLK.map((_, k) => personPage(t, p, k, place, { sun, first, second, bare: bare && k === 0 }));
  const child = childPage(t, p, place, { sun, first });
  shadows(ctx, 'shadows of the sun', [...people, child], [sun.x, see.horizon], LONGS, 0.6 * sun.day);
  shadows(ctx, 'shadow of the cross', [people.at(-1)], [place.folk.at(-1).x, see.horizon + 60], [1.5], 0.6 * crossLit(t, p));
  days(ctx, t, p, place);
  words(ctx, t, [{ w: 'SOMEBODY', t: p.somebody }], 100, 758, { size: 92, color: CREAM });
  words(ctx, t, [{ w: 'WAS', t: p.was }, { w: 'WATCHING', t: p.watching }], 100, 856, { size: 92, color: CREAM });
  const lights = shining(t, p, place, sun, see);
  const caught = first.hug != null;
  const onGround = ({ at: [x], k }, a) => halo(ctx, x, see.horizon + EYES * k, 1.15 * k, '#ffb765', a * night, { flat: 0.2, grain: 0.4 });
  onGround(first, 0.55 * openLight(first));
  if (second) onGround(second, 0.6 * second.glow * second.there);
  if (caught) halo(ctx, ...first.at, 0.62 * first.k, '#e8893c', 0.5 * night * first.hug, { grain: 0.35 }); // from behind her, while her arms close around it
  people.forEach((page, k) => {
    if (second && k === LAST) drawParcel(ctx, second, 1); // her hand comes before it
    if (page) {
      ctx.save();
      ctx.globalAlpha *= 1 - s2(lin(0.45, 1, goneAt(t, p, k)));
      layPage(ctx, page);
      grass(ctx, see, t, sun.day, lights, atHisFeet(FOLK[k].at, k === LAST ? 0.1 : 1));
      ctx.restore();
    }
    if (first.holder === k && first.there > 0) drawParcel(ctx, first, night);
  });
  if (child) {
    layPage(ctx, child);
    grass(ctx, see, t, sun.day, lights, atHisFeet([CHILD.at[0] - 0.12, CHILD.at[1]]));
  }
  if (first.holder === null && !(first.hug >= 1)) drawParcel(ctx, { ...first, there: 1 - (first.hug ?? 0) }, night); // in front of her hands, until they close around it
}
/** The picture as the camera sees it, or only parts of it, for the way up to the tower: back = { sky, land 0..1 } or false · sunk = how many px the X and the people have already sunk */
export function relayPicture(ctx, t, p, { back = {}, front = true, sunk = [0, 0] } = {}) {
  const see = relayCamera(t, p);
  const place = stage(see);
  if (back) meadowAndSky(ctx, see, t, p, place, back);
  if (front && sunk[0] < 1180) { // as long as its upper tips and their glow are in the picture
    ctx.save();
    ctx.translate(0, sunk[0]);
    crossInGrass(ctx, see, t, p, place);
    ctx.restore();
  }
  if (front && sunk[1] < 1000) {
    ctx.save();
    ctx.translate(0, sunk[1]);
    folkOnMeadow(ctx, see, t, p, place);
    blades(ctx, t, sunAt(t, p, place).day);
    ctx.restore();
  }
}
export const relay = (ctx, t, s) => relayPicture(ctx, t, relayPlan(s));

// ── the round table becomes the sun ──
const QUARTER = Math.PI / 2;
/** The disc of the carpet draws together, turns by a quarter and starts to glow: it is the sun, far away. The meadow comes up from below with its people, they stand before the huge disc, and the arm that is up belongs to the smallest of them */
export const tableIsSun = {
  k: 'fn', lead: 0.27, dur: 1.08,
  fn(ctx, u, before, after, t, s) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const old = roundPlan(s);
    const p = relayPlan(timesOf(s, '4.33', '4.37'));
    const tilt = 960 * (1 - smooth(0.06, 0.74, u)); // we lower our eyes from the sky to the meadow
    const see = relayCamera(t, p, tilt);
    const place = stage(see);
    const there = firstSun(stage(relayCamera(t, p)));
    const disc = zoomBetween({ x: 960, y: 540, r: 1130 }, { x: there[0], y: there[1], r: SUN.r }, smooth(0, 0.92, u));
    const spin = -QUARTER * smooth(0.02, 0.78, u);
    const size = (disc.r / mix(1130, 716, smooth(0, 0.34, u))) * nearness(t, old);
    const gold = smooth(0.24, 0.7, u);
    const sun = { x: disc.x, y: disc.y, day: 1 };
    skyAbove(ctx, Math.min(see.horizon, 1330), 1, { drift: turned(t, [[p.start, 34], [p.end, 34]]) });
    // the disc: inside it the room from above
    halo(ctx, disc.x, disc.y, disc.r + 520, '#ff9e5e', 0.62 * gold, { grain: 0.3 });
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
    arm(ctx, u, { disc, spin, size, one: place.folk[0] });
    if (see.horizon < H + 80) { // the meadow and everybody on it
      meadow(ctx, see, t, 1, { lights: [underSun(disc.x, 0.9)] });
      halo(ctx, disc.x, see.horizon + 24, 720, '#ff9a5c', 0.5, { flat: 0.16, grain: 0.3 });
      folkOnMeadow(ctx, see, t, p, place, { sun, bare: u < HERS });
      blades(ctx, t, 1, tilt);
    }
  },
};
const HERS = 0.88; // from here on the arm lies exactly where hers is, and hers takes over
/** The arm on its way from the table into the sun. It stands up behind the meadow like a tower and shrinks until it is hers */
function arm(ctx, u, { disc, spin, size, one }) {
  const [from, to] = [raisedGeometry(0), raisedPlaces(one)];
  const v = smooth(0.1, 0.84, u);
  const [cos, sin] = [Math.cos(spin), Math.sin(spin)];
  const place = ([px, py], after) => { const [x, y] = [size * (px - 960), size * (py - 540)]; return [mix(disc.x + x * cos - y * sin, after[0], v), mix(disc.y + x * sin + y * cos, after[1], v)]; };
  const palm = place(from.palm, to.palm);
  const wrist = to.palm.map((value, axis) => value + 0.42 * (to.elbow[axis] - to.palm[axis]));
  const [shoulder, elbow, cuff] = [place(from.sleeve[0], to.shoulder), place(from.sleeve[1], to.elbow), place(from.sleeve[2], wrist)];
  const wide = from.radii.map((value, i) => Math.exp(mix(Math.log(value * size), Math.log(to.wide[i]), v)));
  const turnedBy = (spin * 180) / Math.PI;
  const page = snapshot('arm on its way to the sun', (c) => {
    hand(c, ...palm, Math.exp(mix(Math.log(from.size * size), Math.log(to.size), v)), { ...from.how, elbow, yaw: mix(180, 0, v), pitch: mix(from.how.pitch, 0, v), roll: mix(from.how.roll + turnedBy, -5, v), sleeve: false });
    const coat = FOLK[0].look.coat;
    tube(c, shoulder, elbow, wide[0], wide[1], coat, false);
    tube(c, elbow, cuff, wide[1], wide[2], coat, true);
    const light = smooth(0.4, HERS, u); // the light that lies on all of them comes over it while the disc begins to glow
    lightOn(c, () => { veil(c, '#c7597c', 0.25 * light); veil(c, '#421c5c', 0.22 * light); lamp(c, [disc.x, disc.y], 330, '#ffb676', 0.6 * light); });
  });
  ctx.save();
  ctx.globalAlpha *= smooth(0, 0.09, u) * (1 - smooth(HERS, 1, u));
  ctx.drawImage(page, 0, 0, W, H);
  ctx.restore();
}
