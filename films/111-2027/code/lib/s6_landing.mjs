// S.35 to S.38 and the end screen · One camera. It hangs over your bed as in the first second of the film, and the lamp goes out. It rises: ten years of the machines sink past us and turn round your one, which lies still.
// One of them settles in yours. Then your ring opens and is runway 27, the other nine fly ahead and land in it, one after the other, while you sleep. They come to rest round your bed.
// Metres, for a camera of eye.mjs: x to the right, y up, z away from us, the origin on the ground under your bed. Your ring has a radius of 25 m there, exactly as far as the lamps of the runway stand from its middle.
import {
  art, circlePts, clamp, form, glide, H, halo, limb, lin, mix, mixHex, orb, P, plate, prng, rgba, s2, scaled, sh, trace, W,
} from '../../../../bausatz/index.mjs';
import { bedAbove, POOL, rimOfLight } from './bed.mjs';
import { eye, place } from './eye.mjs';
import { smooth } from './passage.mjs';
import { plane } from './plane.mjs';
import { circling, skyRing } from './ring.mjs';
import { lightOver, ringOfLight } from './s2_light.mjs';
import { BED, roomFrom, roomLying } from './s6_room.mjs';
import { sleeperOnRunway } from './s6_sleeper.mjs';
import { inSteps } from './s6_teile.mjs';

const TURN = 2 * Math.PI;
const [F, ABOVE, R] = [1300, 108, 25]; // focal length, height of the camera over your ring, radius of your ring
const RING = (F * R) / ABOVE; // the same radius on the screen, px

export function landingPlan(s) {
  const w = (phrase, id) => s.T.G(phrase, 0, s.r(id) - 0.1);
  const land = w('land', 'S.38');
  const end = s.T.duration;
  return {
    a: s.r('S.35'), click: s.T.GE('sleep', 0, s.r('S.35') - 0.1) - 0.05, machines: w('machines', 'S.36'), years: w('years', 'S.36'), you: w('you', 'S.37'), one: w('one', 'S.37'),
    every: s.r('S.38'), theirs: w('theirs', 'S.38'), land, yours: w('yours', 'S.38'), end,
    touch: Array.from({ length: 9 }, (_, i) => (i ? mix(land + 2.6, end - 1.95, (i - 1) / 7) : land)), // the second at which each of the nine sets down
  };
}

// ── the camera ──
/** From straight above the bed down to a place behind it, the look goes from the ground to the horizon. see.horizon = its height on the screen */
function camera(t, p) {
  const tilt = smooth(p.every - 0.04, p.land + 0.06, t);
  const sinks = smooth(p.every + 0.1, p.yours + 1.1, t);
  const back = smooth(p.theirs - 0.25, p.yours + 1.5, t);
  const calm = glide(t, [[p.yours + 0.3, 0], [p.yours + 5, 0.55], [p.end + 1, 1]]);
  const pitch = mix(-Math.PI / 2, -0.0077, tilt);
  const see = eye({ at: [0, Math.exp(mix(Math.log(ABOVE), Math.log(23.4), sinks)) + 0.9 * calm, -90 * back - 10 * calm], pitch, f: F, near: 1 });
  see.cy = H / 2;
  see.horizon = pitch < -1.2 ? -9000 : H / 2 + F * Math.tan(pitch);
  return see;
}
/** z of the nearest ground that lies safely in front of the lens */
const nearest = (see) => { const [c, s] = [Math.cos(see.pitch), Math.sin(see.pitch)]; return c < 0.03 ? see.at[2] - 300 : Math.max(see.at[2] - 300, see.at[2] + (3 + see.at[1] * s) / c); };
/** A strip of ground between two lines along the runway */
function strip(see, x0, x1, z0, z1) {
  const from = Math.max(z0, nearest(see));
  return from >= z1 ? null : [[x0, from], [x1, from], [x1, z1], [x0, z1]].map(([x, z]) => see([x, 0, z]).slice(0, 2));
}
/** How flat a circle on the ground looks from here: 1 = from above */
const flatAt = (see, z) => see.at[1] / Math.hypot(see.at[1], z - see.at[2]);

// ── the sky ──
const [SKY, BESIDE] = [1100, 60]; // height of the sheet above the horizon, how far it reaches beyond the frame
const skySheet = (dawn) => art(`the last sky ${dawn}`, W + 2 * BESIDE, SKY, (c) => {
  const stops = dawn
    ? [[0, '#0a1140'], [0.3, '#17237c'], [0.52, '#3a3a9e'], [0.7, '#7a519e'], [0.83, '#cc7690'], [0.93, '#ff9f78'], [1, '#ffd694']]
    : [[0, '#070b30'], [0.34, '#0e1654'], [0.6, '#1d2378'], [0.8, '#3a3290'], [0.92, '#65458f'], [1, '#93588e']];
  c.drawImage(plate(W + 2 * BESIDE, SKY, (x, y) => (y / SKY) ** 1.5 * (1 - 0.12 * ((x - W / 2 - BESIDE) / (W / 2)) ** 2), stops, { grain: 0.24, seed: dawn ? 381 : 380 }), 0, 0);
  const random = prng(3801);
  for (let i = 0; i < 330; i++) {
    const [x, y, r] = [(W + 2 * BESIDE) * random(), 0.93 * SKY * random() ** 0.9, 0.7 + 1.9 * random() ** 4];
    form(c, circlePts(x, y, r, 8), rgba(i % 8 ? '#e9edff' : '#ffe7b6', (0.2 + 0.6 * random()) * (1 - (y / SKY) ** 3) * (dawn ? 0.4 : 1)));
  }
}, 1);
/** Hills at the edge of the land, and the lights of a town that sleeps */
const hills = () => art('hills behind the last runway', W + 2 * BESIDE, 90, (c) => {
  const range = (seed, up, foot, colour, light) => {
    const random = prng(seed);
    const points = Array.from({ length: 13 }, (_, i) => [-100 + 190 * i, foot - up * (0.3 + 0.7 * random())]);
    form(c, (q) => { q.moveTo(-120, 90); points.forEach(([x, y], i) => (i ? q.quadraticCurveTo(points[i - 1][0] + 95, points[i - 1][1], x, y) : q.lineTo(x, y))); q.lineTo(W + 300, 90); q.closePath(); }, colour, sh(0, foot - up - 6, 0, foot + 4, light, 0.6));
  };
  range(41, 46, 66, '#2a2470', '#6a4a96');
  range(47, 24, 74, '#1b1c5e', '#3a3488');
  const random = prng(3805);
  for (let i = 0; i < 46; i++) { const x = 60 + (W - 0) * random(); if (Math.abs(x - W / 2 - BESIDE) > 210) form(c, circlePts(x, 72 + 12 * random(), 0.9 + 1.1 * random(), 8), rgba(i % 6 ? '#ffd28a' : '#bfefff', 0.75)); }
}, 1);
/** dawn 0..1 = the first light of the morning */
function sky(ctx, see, dawn) {
  if (see.horizon < -30) return;
  ctx.fillStyle = '#070b30';
  ctx.fillRect(-60, -60, W + 120, H + 120);
  const y = see.horizon - SKY;
  ctx.drawImage(skySheet(0), -BESIDE, y, W + 2 * BESIDE, SKY);
  if (dawn > 0) {
    ctx.save();
    ctx.globalAlpha *= dawn;
    ctx.drawImage(skySheet(1), -BESIDE, y, W + 2 * BESIDE, SKY);
    ctx.restore();
  }
  halo(ctx, W / 2, see.horizon + 4, 900, '#ff9a68', 0.22 + 0.4 * dawn, { flat: 0.2, grain: 0.5 });
}

// ── the ground ──
/** Mown grass at night, in broad stripes along the runway. blue 0..1 = light of the rings on it */
function lawn(ctx, see, dawn = 0) {
  const top = Math.max(-80, see.horizon);
  const far = see.horizon > -500;
  form(ctx, (q) => q.rect(-900, top < -60 ? -900 : top, W + 1800, H + 1800), '#10175a');
  form(ctx, (q) => { for (let i = -9; i <= 9; i += 2) { const edge = strip(see, 22 * i - 11, 22 * i + 11, -400, 1500); if (edge) trace(q, edge); } }, '#141d69');
  if (!far) return;
  form(ctx, (q) => q.rect(-60, top, W + 120, H), null, sh(0, top - 4, 0, top + 190, inSteps('#4a3a86', '#a8627e', dawn), 0.75), sh(0, H + 260, 0, top + 230, '#080b36', 0.85));
  ctx.drawImage(hills(), -BESIDE, see.horizon - 72, W + 2 * BESIDE, 90);
}
// the digits as they are painted on runways, corners on a grid of 6 × 9 (as in lib/runway.mjs)
const DIGITS = [
  [[0, 0], [6, 0], [6, 1.5], [2, 1.5], [5.4, 4.6], [6, 5.9], [6, 7.2], [5.2, 8.5], [4, 9], [2, 9], [0.8, 8.5], [0, 7.2], [0, 6.2], [1.6, 6.2], [1.8, 7.1], [2.4, 7.5], [3.7, 7.5], [4.3, 6.9], [4.3, 6], [3.9, 5.2], [0, 1.6]],
  [[1.5, 0], [3.3, 0], [6, 7.4], [6, 9], [0, 9], [0, 7.4], [4.3, 7.4]],
];
const PAINT = { near: -38, far: -20.5, wide: 10.6, gap: 4.2 }; // where the number lies, in front of your bed
/** far = how far away the asphalt has come, in metres. number 0..1 = the paint on it */
function asphalt(ctx, see, far, { a = 1, number = 1 } = {}) {
  const [near, half] = [-70, 29];
  const lay = (x0, x1, z0, z1, colour, ...steps) => { const edge = strip(see, x0, x1, z0, Math.min(z1, far)); if (edge && z0 < far) form(ctx, edge, colour, ...steps); };
  if (a <= 0 || far <= near) return;
  ctx.save();
  ctx.globalAlpha *= a;
  const top = Math.max(-60, see.horizon);
  const deep = see.horizon > -500 ? [sh(0, top, 0, top + 120, '#7a558c', 0.7), sh(0, H + 120, 0, top + 260, '#0a0d3c', 0.8)] : [];
  lay(-half, half, near, 900, '#262d86', ...deep);
  lay(-half + 1.2, half - 1.2, near, 900, '#1a1f66', ...deep);
  for (const side of [-1, 1]) lay(side * 21.6 - 0.32, side * 21.6 + 0.32, near, 900, rgba('#b9bdf0', 0.8));
  for (let z = 30; z < far; z += 34) lay(-0.62, 0.62, z, z + 19, rgba('#dcdcf6', 0.85));
  if (number > 0) {
    const { wide, gap } = PAINT;
    ctx.globalAlpha *= number;
    for (const [i, digit] of DIGITS.entries()) {
      const x0 = i ? gap / 2 : -gap / 2 - wide;
      const corners = digit.map(([gx, gy]) => see([x0 + (gx / 6) * wide, 0, mix(PAINT.near, PAINT.far, gy / 9)]));
      if (corners.every((point) => point[3] > 3)) form(ctx, corners, '#f6e9cf', sh(corners[0][0] - 60, 0, corners[1][0] + 90, 0, i ? '#fff6dc' : '#ffcf8c', 0.45));
    }
  }
  ctx.restore();
}

// ── your ring, which becomes the lamps ──
const PAIRS = 12;
const AWAY = Array.from({ length: PAIRS }, (_, n) => -100 + 78 * (900 / 78) ** (n / (PAIRS - 1))); // so that all twelve pairs can be counted from behind the bed
/** Where the lamp n of one side stands (n also between two lamps): share 0 = on the ring, 1 = in its row */
function lampAt(n, side, share) {
  const angle = -Math.PI / 2 + ((n + 0.5) / PAIRS) * Math.PI;
  const [x, z] = [R * Math.cos(angle), R * Math.sin(angle)];
  const i = clamp(Math.floor(n), 0, PAIRS - 2);
  const there = AWAY[i] + (AWAY[i + 1] - AWAY[i]) * (n - i);
  return [side * mix(x, R, s2(clamp(1.5 * share))), mix(z, there, share ** 1.7)];
}
/** How far lamp n has come: the ring opens at its far end */
const openAt = (n, t, p) => smooth(p.every - 0.12 + 0.03 * (PAIRS - n), p.every + 0.85 + 0.03 * (PAIRS - n), t);

/** One lamp of the runway: a dome of glass on a short foot, its light lies round it on the ground */
function lampOn(ctx, see, [x, z], lit, size = 1) {
  const [bx, by, px, deep] = see([x, 0, z]);
  if (lit <= 0 || deep < 4 || bx < -300 || bx > W + 300 || by < -300 || by > H + 300) return;
  const k = px * size;
  const [hx, hy] = see([x, 1.25 * size, z]);
  const flat = flatAt(see, z);
  halo(ctx, bx, by, 9 * k, '#ff9a3c', 0.62 * lit, { flat: Math.max(0.12, flat), grain: 0.45 });
  halo(ctx, hx, hy, Math.max(9, 3.6 * k), '#ffb95e', 0.9 * lit, { grain: 0.2 });
  const r = Math.max(1.7, 0.62 * k);
  if (r < 4) { form(ctx, circlePts(hx, hy, r, 10), '#fff3cd'); return; }
  form(ctx, (q) => q.ellipse(bx, by, 1.25 * r, 1.25 * r * Math.max(0.24, flat), 0, 0, 7), '#3a2f7a', sh(bx, by + r, bx, by - r, '#1a1650', 0.6));
  form(ctx, [[bx - 0.86 * r, by], [bx + 0.86 * r, by], [hx + 0.74 * r, hy], [hx - 0.74 * r, hy]], '#8a78c8', sh(bx - r, 0, bx + 0.3 * r, 0, '#4a3f96', 0.8));
  form(ctx, circlePts(hx, hy, r, 26), '#ffd778', orb(hx, hy - 0.1 * r, 1.05 * r, '#ffffff', 0.95), sh(hx + r, hy + r, hx, hy + 0.1 * r, '#f09a3c', 0.55));
}
/** The line of light between the lamps. It is your ring at first, then it gets thinner until only the lamps are left */
function goldenLine(ctx, see, t, p, a) {
  if (a <= 0) return;
  const side = (which) => Array.from({ length: 67 }, (_, i) => { const n = -0.5 + (i / 66) * PAIRS; return see([lampAt(n, which, openAt(n, t, p))[0], 0, lampAt(n, which, openAt(n, t, p))[1]]); });
  const [left, right] = [side(-1), side(1)];
  const open = openAt(PAIRS, t, p) > 0.001;
  const way = open ? [...left.toReversed(), ...right.slice(1)] : [...left.toReversed(), ...right.slice(1, -1)];
  const seen = way.filter((point) => point[3] > 4);
  const stroke = (wide, colour, strength) => {
    ctx.strokeStyle = rgba(colour, strength);
    ctx.lineWidth = wide;
    ctx.beginPath();
    trace(ctx, seen, !open);
    ctx.stroke();
  };
  ctx.save();
  ctx.globalAlpha *= a;
  ctx.lineJoin = 'round';
  ctx.globalCompositeOperation = 'screen';
  for (const [wide, strength] of [[64, 0.07], [46, 0.1], [30, 0.16], [19, 0.24]]) stroke(wide, P.g2, strength);
  ctx.globalCompositeOperation = 'source-over';
  stroke(11, P.g1, 1);
  ctx.restore();
}

// ── ten years of the machines ──
/** Their rings: how large they are on the screen when they have come to rest over yours, px */
const ROUND = Array.from({ length: 10 }, (_, i) => 372 * 1.1 ** i);
const OUT = 30; // m, their radius
const heightOf = (px) => ABOVE - (F * OUT) / px;
/** The second at which ring i sinks past us. The first one closes round your room */
const sinksAt = (i, p) => p.machines - 0.34 + 0.118 * i;
const SINK = 0.8;
/** Radius of ring i on the screen at time t */
function roundAt(i, t, p) {
  const u = lin(sinksAt(i, p), sinksAt(i, p) + SINK, t);
  const settles = 0.022 * Math.sin(9 * Math.max(0, t - sinksAt(i, p) - 0.72 * SINK)) * Math.exp(-5 * Math.max(0, t - sinksAt(i, p) - 0.72 * SINK)) * Number(u > 0.72);
  return ROUND[i] * Math.exp(Math.log(1500 / ROUND[i]) * (1 - u) ** 3 - settles);
}
/** On every one circles a light, and it is quick: a year of theirs is soon over */
const angleOf = (i, t) => 1.9 * i - t * (2.3 + 0.9 * Math.sin(2.4 * i + 1));
/** gold 0..1 = the lowest one has settled in yours */
function theirYears(ctx, see, t, p, gold) {
  for (let i = 0; i < 10; i++) {
    if (t < sinksAt(i, p)) continue;
    const px = i ? roundAt(i, t, p) : mix(roundAt(0, t, p), RING, gold);
    const at = [0, heightOf(px), 0];
    const k = px / OUT;
    const fresh = Math.exp(-3.2 * Math.max(0, t - sinksAt(i, p) - 0.3));
    const a = i ? 1 : 1 - s2(lin(0.86, 1, gold));
    skyRing(ctx, see, { at, r: OUT, w: (15 + 0.9 * i) / k, lit: 0.72 + 0.28 * fresh, a });
    circling(ctx, see, { at, r: OUT, w: (15 + 0.9 * i) / k, angle: angleOf(i, t), size: 0.8, a: a * s2(lin(0.2, 0.6, t - sinksAt(i, p))), tail: 0.75 });
  }
}

/** S.35 to S.37, everything from straight above */
function fromAbove(ctx, t, p) {
  const lamp = 1 - s2(lin(p.click, p.click + 0.13, t));
  const rise = smooth(p.machines - 0.34, p.years + 0.5, t);
  const x = mix(POOL.x, W / 2, rise);
  const y = mix(POOL.y, H / 2, rise);
  const r = Math.exp(mix(Math.log(POOL.r), Math.log(RING), rise));
  const size = Math.exp(mix(0, Math.log(RING / (R * 30)), rise)); // px per px of the room: at the end it is the size it has on the runway
  const turn = (-Math.PI / 2) * smooth(p.machines - 0.2, p.years + 0.5, t);
  if (rise <= 0) {
    const near = mix(1.06, 1, s2(lin(p.a - 0.4, p.machines - 0.3, t)));
    const lean = -0.024 * (1 - s2(lin(p.a - 0.4, p.machines - 0.3, t)));
    scaled(ctx, POOL.x, POOL.y, near, (c) => {
      c.translate(-POOL.x, -POOL.y);
      if (lamp > 0) bedAbove(c, t, { lamp, rim: 1 - lamp });
      else { roomFrom(c, t, { x: POOL.x, y: POOL.y }); rimOfLight(c, POOL.x, POOL.y, POOL.r); }
    }, lean);
    return;
  }
  const see = Object.assign(eye({ at: [0, ABOVE, 0], pitch: -Math.PI / 2, f: F, near: 1 }), { cy: H / 2, horizon: -9000 });
  const gold = smooth(p.you + 0.12, p.one + 0.06, t);
  const closes = mix(roundAt(0, t, p), RING, gold) * (r / RING); // the first of their rings cuts your room out of the night
  const pivot = [mix(POOL.x, BED.x, rise), mix(POOL.y, BED.y, rise)];
  const room = (c, warm = false) => roomFrom(c, t, { x, y, size, turn, pivot, warm });
  const outside = t >= sinksAt(0, p);
  const stack = (draw) => scaled(ctx, x, y, r / RING, (c) => { c.translate(-W / 2, -H / 2); draw(c); });
  if (outside && closes < 1300) {
    stack((c) => { lawn(c, see); halo(c, W / 2, H / 2, 1150, P.c3, 0.5 * s2(lin(sinksAt(0, p), p.years, t)), { grain: 0.6 }); });
    ctx.save();
    ctx.beginPath();
    ctx.arc(x, y, closes, 0, 7);
    ctx.clip();
    room(ctx);
    ctx.restore();
  } else room(ctx);
  const warm = smooth(p.one - 0.06, p.one + 0.6, t);
  if (warm > 0) { ctx.save(); ctx.globalAlpha *= 0.92 * warm; lightOver(ctx, 'golden light in your ring', (c) => room(c, true), ringOfLight(x, y, 0, 0.8 * r, 0.17 * r)); ctx.restore(); }
  // their light comes round and round over everything, yours does not move
  halo(ctx, x, y, 1.25 * r, P.c2, 0.16 * s2(lin(sinksAt(0, p), p.years, t)) * (1 - 0.6 * warm), { grain: 0.5 });
  const flash = Math.exp(-3.4 * Math.max(0, t - p.one)) * smooth(p.one - 0.1, p.one + 0.02, t);
  rimOfLight(ctx, x, y, r, { a: 1, wide: 9 + 2 * rise + 5 * flash });
  if (warm > 0) halo(ctx, x, y, 1.5 * r, '#ffb45c', 0.3 * warm + 0.45 * flash, { grain: 0.4 });
  if (outside) stack((c) => theirYears(c, see, t, p, gold));
}

// ── the nine, how they come down ──
const DOWN = { z: 330, slope: 0.26, speed: 75, size: 1.3 }; // where they set down, how steep they come, metres in a second
const FLOOR = 4.4; // height of the middle of the cabin when they stand
/** Where they come to rest: four on each side of your bed, the ninth stays on the middle line */
const SPOTS = [[-58, 24], [58, 24], [-60, 66], [60, 66], [-61, 130], [61, 130], [-61, 230], [61, 230], [0, 232]];
const LOOKS_AT = [0, -52];
/** The way of plane i on the ground: points with the metres it has rolled until there */
const ways = SPOTS.map(([x, z], i) => {
  const straight = i === 8;
  const [dx, dz] = [LOOKS_AT[0] - x, LOOKS_AT[1] - z];
  const long = Math.hypot(dx, dz);
  const run = DOWN.z - z;
  const [p0, p1, p2, p3] = [[0, DOWN.z], [0, DOWN.z - 0.42 * run], [x - (straight ? 0 : (0.4 * run * dx) / long), z - (straight ? -0.3 * run : (0.4 * run * dz) / long)], [x, z]];
  const at = (u, axis) => (1 - u) ** 3 * p0[axis] + 3 * (1 - u) ** 2 * u * p1[axis] + 3 * (1 - u) * u * u * p2[axis] + u ** 3 * p3[axis];
  let gone = 0;
  const points = [];
  for (let n = 0; n <= 80; n++) {
    const point = [at(n / 80, 0), at(n / 80, 1)];
    if (n) gone += Math.hypot(point[0] - points.at(-1).at[0], point[1] - points.at(-1).at[1]);
    points.push({ at: point, gone });
  }
  return points;
});
function along(way, far) {
  let i = 1;
  while (i < way.length - 1 && way[i].gone < far) i++;
  const [a, b] = [way[i - 1], way[i]];
  const u = clamp((far - a.gone) / (b.gone - a.gone || 1));
  return [mix(a.at[0], b.at[0], u), mix(a.at[1], b.at[1], u)];
}
/** Plane i at time t: where it is, how it lies in the air, and since when it stands on the ground */
function flightOf(i, t, p) {
  const since = t - p.touch[i];
  const sway = Math.sin(0.8 * t + 2.1 * i);
  if (since < 0) {
    const left = -since * DOWN.speed;
    const flare = Math.hypot(left, 26) - 26;
    return { at: [1.6 * sway * lin(0, 200, left), FLOOR + DOWN.slope * flare, DOWN.z + left], heading: -Math.PI / 2 + 0.012 * sway, climb: -0.25 * lin(0, 90, left), bank: 0.006 + 0.022 * sway, since, stands: 0, left };
  }
  const way = ways[i];
  const all = way.at(-1).gone;
  const brakes = (2 * all) / DOWN.speed;
  const u = clamp(since / brakes);
  const far = all * (2 * u - u * u);
  const [a, b] = [along(way, Math.max(0, far - 1.5)), along(way, Math.min(all, far + 1.5))];
  const [x, z] = along(way, far);
  const nod = -0.02 * s2(lin(0, 0.5, since)) * (1 - u) + 0.013 * Math.sin(7 * Math.max(0, since - brakes)) * Math.exp(-3.5 * Math.max(0, since - brakes)) * Number(u >= 1);
  return { at: [x, FLOOR, z], heading: Math.atan2(b[1] - a[1], b[0] - a[0]), climb: nod, bank: 0.004, since, stands: s2(lin(brakes - 0.2, brakes + 0.9, since)), left: 0 };
}
/** A light that comes towards us. warm 0..1 = it has landed, so it has our colour */
function beam(ctx, x, y, r, a, warm) {
  if (a <= 0) return;
  halo(ctx, x, y, 7 * r, inSteps('#7fdcff', '#ffc878', warm), 0.75 * a, { grain: 0.3 });
  halo(ctx, x, y, 2.6 * r, inSteps('#dff7ff', '#fff0c8', warm), a, { grain: 0 });
  form(ctx, circlePts(x, y, r * Math.min(1, 1.5 * a), 16), '#ffffff');
}
const FINS = ['#f6cf62', '#8fe6ff', '#c9b6ff'];
/** One of the nine. there 0..1 = how much of it can be seen, before that it is one of their rings */
function oneOfNine(ctx, see, i, t, p, there = 1) {
  const flight = flightOf(i, t, p);
  const { at, heading, climb, bank, since, stands } = flight;
  const [x, y, k, deep] = see(at);
  if (deep < 40 || there <= 0) return;
  const where = place({ at, heading, climb, bank, size: DOWN.size });
  const warm = s2(lin(0, 0.7, since));
  if (since > -0.6) {
    const [gx, gy] = see([at[0], 0, at[2]]);
    halo(ctx, gx, gy, 27 * k, '#05071f', 0.6 * lin(-0.6, 0, since), { flat: Math.max(0.1, flatAt(see, at[2])), op: 'source-over', grain: 0.2 });
    halo(ctx, gx, gy, 34 * k, '#ffa95a', 0.3 * warm * (1 - 0.35 * stands), { flat: Math.max(0.1, flatAt(see, at[2])), grain: 0.5 });
  }
  ctx.save();
  ctx.globalAlpha *= there;
  plane(ctx, see, where, { t: t + 0.7 * i, lit: 0.35 + 0.65 * warm, fin: FINS[i % 3] });
  ctx.restore();
  // what the wheels stir up when they touch the ground
  if (since > 0 && since < 1.3) for (const side of [-1, 1]) for (let n = 0; n < 3; n++) {
    const u = lin(0, 1.3, since - 0.05 * n);
    const [sx, sy, sk] = see([side * (5 + 5 * u + 2 * n), 1 + 4 * u, DOWN.z + 6 * n + 10 * u]);
    form(ctx, circlePts(sx, sy, sk * (1.2 + 5 * Math.sqrt(u)), 24), rgba('#b9b4ea', 0.34 * (1 - u) * lin(0, 0.08, since)));
  }
  // two lights where the wings begin. When it stands they go out, so that you can sleep
  const on = there * (1 - 0.94 * stands);
  const big = clamp((k - 1.4) / 1.6);
  const spots = [-1, 1].map((side) => see(where.put([7.4, -1.7, 3.3 * side])));
  if (big < 1) beam(ctx, x, y, Math.max(2.3, 1.7 * k), on * (1 - big), warm);
  if (big > 0) for (const [sx, sy] of spots) beam(ctx, sx, sy, Math.max(1.5, 0.62 * k), on * big, warm);
}
/** Ring i + 1 on its way from over your bed to its place in the line: 0 = still there, 1 = it is a light */
const leaves = (i, t, p) => smooth(p.every - 0.08 + 0.055 * i, p.every + 1.2 + 0.055 * i, t);
function ringOnItsWay(ctx, see, i, t, p) {
  const e = leaves(i, t, p);
  if (e >= 0.995) return;
  const to = flightOf(i, t, p).at;
  const at = [0, mix(heightOf(ROUND[i + 1]), to[1], s2(e)), to[2] * e ** 2.4];
  const r = OUT * (1 - e) ** 0.9 + 0.8;
  const [x, y, k, deep] = see(at);
  if (deep < 6) return;
  const w = Math.min(0.5 * r, mix((15.9 + 0.9 * i) / (ROUND[i + 1] / OUT), 0.24 * r, e));
  skyRing(ctx, see, { at, r, w, lit: 1, a: 1 - s2(lin(0.86, 0.99, e)) });
  circling(ctx, see, { at, r, w, angle: angleOf(i + 1, t), size: 0.8, tail: 0.75, a: 1 - s2(lin(0.5, 0.75, e)) });
  if (e > 0.5) beam(ctx, x, y, Math.max(2.3, 1.7 * k), s2(lin(0.5, 0.9, e)), 0);
}

/** S.38 and the end screen */
function runway27(ctx, t, p) {
  const see = camera(t, p);
  const dawn = smooth(p.end - 11, p.end - 0.4, t);
  const opened = openAt(PAIRS, t, p);
  sky(ctx, see, 0.8 * dawn);
  lawn(ctx, see, dawn);
  const over = see.horizon < -500 || see.pitch < -0.3;
  if (over) halo(ctx, W / 2, H / 2 + F * Math.tan(clamp(see.pitch + Math.PI / 2, 0, 1.2)), 1150, P.c3, 0.5 * (1 - s2(lin(0, 0.5, opened))), { grain: 0.6 });
  asphalt(ctx, see, mix(-10, 900, opened ** 1.7), { a: s2(lin(0.01, 0.2, opened)), number: s2(lin(p.theirs - 0.3, p.theirs + 0.2, t)) });
  const lamps = [];
  for (let n = 0; n < PAIRS; n++) for (const side of [-1, 1]) {
    const e = openAt(n, t, p);
    const [x, z] = lampAt(n, side, e);
    lamps.push({ z, draw: () => lampOn(ctx, see, [x, z], s2(lin(p.every - 0.02, p.every + 0.3, t)), mix(0.8, 1, e)) });
  }
  const nine = Array.from({ length: 9 }, (_, i) => ({ z: flightOf(i, t, p).at[2], draw: () => { oneOfNine(ctx, see, i, t, p, s2(lin(0.9, 1, leaves(i, t, p)))); } }));
  const flat = see.pitch < -0.6; // still from above: the room lies on the ground, the rings hang over everything
  if (flat || t < p.land - 0.6) {
    const warm = 0.92 * (1 - s2(lin(p.every, p.every + 0.7, t)));
    roomLying(ctx, see, t, { metre: 30, warm });
  }
  goldenLine(ctx, see, t, p, 1 - s2(lin(0.05, 0.75, opened)));
  const things = [...lamps, ...nine].sort((one, other) => other.z - one.z);
  const seen = t > p.land - 0.35; // your bed comes into the picture from below
  for (const { z, draw } of things) if (z > -9.5 || !seen) draw();
  if (seen) {
    sleeperOnRunway(ctx, see, t, { glow: 1, behind: 1 });
    for (const { z, draw } of things) if (z <= -9.5) draw();
  }
  for (let i = 8; i >= 0; i--) ringOnItsWay(ctx, see, i, t, p);
}

export function landing(ctx, t, s) {
  const p = landingPlan(s);
  if (t < p.every - 0.04) fromAbove(ctx, t, p);
  else runway27(ctx, t, p);
}
