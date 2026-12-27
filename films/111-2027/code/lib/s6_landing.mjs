// S.35 to S.38 and the end screen · One camera. It hangs over your bed as in the first second of the film, and the lamp goes out. It rises: ten years of the machines sink past us and turn round your one, which lies still.
// One of them settles in yours. Then your ring bends open and is runway 27, the other nine fly ahead and land in it, one after the other, while you sleep. They come to rest round your bed.
// Metres, for a camera of eye.mjs: x to the right, y up, z away from us, the origin on the ground under your bed. Your ring has a radius of 25 m there, exactly as far as the lamps of the runway stand from its middle.
import {
  art, canvas, circlePts, clamp, form, glide, H, halo, limb, lin, memo, mix, mixHex, orb, P, plate, prng, rgba, s2, scaled, sh, trace, W,
} from '../../../../bausatz/index.mjs';
import { bedAbove, POOL, rimOfLight } from './bed.mjs';
import { eye, outline, place, together } from './eye.mjs';
import { smooth } from './passage.mjs';
import { plane } from './plane.mjs';
import { circling } from './ring.mjs';
import { lightOver, ringOfLight } from './s2_light.mjs';
import { BED, roomFrom, roomLying } from './s6_room.mjs';
import { sunDisc } from './s6_school.mjs';
import { rugOnRunway, sleeperOnRunway } from './s6_sleeper.mjs';
import { evenGrain, inSteps, layDown, page } from './s6_teile.mjs';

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
    touch: Array.from({ length: 9 }, (_, i) => (i ? mix(land + 2.2, end - 3.6, (i - 1) / 7) : land)), // the second at which each of the nine sets down
  };
}

// ── the camera ──
const BEHIND = { arrives: 100, drifts: 8, up: 23.4, pitch: -0.0077 }; // metres behind your bed, and how far it still drifts back while they land. So the 27 lies free above the lower edge, and the horizon below the two cards of the end screen
/** From straight above the bed down to a place behind it, the look goes from the ground to the horizon. see.horizon = its height on the screen */
function camera(t, p) {
  const tilt = smooth(p.every - 0.04, p.land - 0.16, t);
  const sinks = smooth(p.every + 0.1, p.yours + 1.1, t);
  const back = smooth(p.theirs - 0.25, p.yours + 1.5, t);
  const calm = glide(t, [[p.yours + 0.3, 0], [p.yours + 5, 0.55], [p.end + 1, 1]]);
  const pitch = mix(-Math.PI / 2, BEHIND.pitch, tilt);
  const see = eye({ at: [0, Math.exp(mix(Math.log(ABOVE), Math.log(BEHIND.up), sinks)) + 0.9 * calm, -BEHIND.arrives * back - BEHIND.drifts * calm], pitch, f: F, near: 1 });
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

// ── the last morning ──
const SUN = { r: 168, hidden: 36, up: 158 }; // px: its radius, where its upper edge waits behind the hills (above the horizon), how much higher it has come in the last picture. So it stands free between the two cards of the end screen
/**
 * The sun comes up where the runway ends, straight behind the ninth, which flies in front of it.
 * x, y, r = its disc on the screen · out 0..1 = how far it has come · light 0..1 = its light on everything that stands high · field 0..1 = its light on the grass · low = how steeply it shines down, for the shadows
 */
function morningOf(t, p, see) {
  const out = glide(t, [[p.touch[8] - 7.4, 0], [p.touch[8] - 2.4, 0.56], [p.end + 0.6, 1]]);
  const y = see.horizon - SUN.hidden - SUN.up * out + SUN.r;
  return { x: W / 2, y, r: SUN.r, out, light: s2(lin(0.04, 0.62, out)), field: s2(lin(0.12, 0.95, out)), low: mix(0.03, 0.064, out) };
}
/** Its light comes down the runway to you. It begins as the ninth comes down, passes one pair of lamps after the other, and in the end the 27 lies in it. The second at which it reaches the place of lamp n (n also between two lamps, below 0 = in front of the last pair) */
const RUN = { from: 11.6, to: -1.7, quick: 2.3, brakes: 1.15 };
const reaches = (n, p) => { const u = (RUN.from - n) / (RUN.from - RUN.to); return p.touch[8] - 0.72 + RUN.quick * u + RUN.brakes * u * u; };
/** The other way round: how far it has come at time t, counted in lamps */
function reached(t, p) {
  const since = t - p.touch[8] + 0.72;
  const u = since <= 0 ? since / RUN.quick : (Math.sqrt(RUN.quick ** 2 + 4 * RUN.brakes * since) - RUN.quick) / (2 * RUN.brakes);
  return RUN.from - (RUN.from - RUN.to) * Math.min(1.6, u);
}

// ── the sky ──
const [SKY, BESIDE] = [1100, 60]; // height of the sheet above the horizon, how far it reaches beyond the frame
const skySheet = (dawn) => art(`the last sky ${dawn}`, W + 2 * BESIDE, SKY, (c) => {
  const stops = dawn
    ? [[0, '#0c1448'], [0.26, '#1b2a88'], [0.46, '#4040a6'], [0.64, '#8055a2'], [0.78, '#cf7590'], [0.89, '#ff9c74'], [1, '#ffd08c']]
    : [[0, '#070b30'], [0.34, '#0e1654'], [0.6, '#1d2378'], [0.8, '#3a3290'], [0.92, '#65458f'], [1, '#93588e']];
  c.drawImage(plate(W + 2 * BESIDE, SKY, (x, y) => (y / SKY) ** 1.5 * (1 - 0.12 * ((x - W / 2 - BESIDE) / (W / 2)) ** 2), stops, { grain: 0.15, seed: dawn ? 381 : 380 }), 0, 0);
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
  for (let i = 0; i < 46; i++) { const x = 60 + W * random(); if (Math.abs(x - W / 2 - BESIDE) > 210) form(c, circlePts(x, 72 + 12 * random(), 0.9 + 1.1 * random(), 8), rgba(i % 6 ? '#ffd28a' : '#bfefff', 0.75)); }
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
  halo(ctx, W / 2, see.horizon + 4, 900, '#ff9a68', 0.22 + 0.4 * dawn, { flat: 0.2, grain: 0.3 });
}
/** The sun of the school, once more. The hills are drawn over it afterwards */
function sunrise(ctx, sun) {
  if (sun.out > 0) sunDisc(ctx, [sun.x, sun.y, sun.r], { glow: s2(lin(0, 0.4, sun.out)) });
}
/** Its light runs over the edge of the hills and stands in the air above the field */
function overTheHills(ctx, see, sun) {
  halo(ctx, sun.x, see.horizon - 40, 760, '#ff9a58', 0.62 * sun.light, { flat: 0.13, grain: 0.5 });
  halo(ctx, sun.x, see.horizon - 34, 330, '#ffd99a', 0.66 * sun.light, { flat: 0.14, grain: 0.3 });
}

// ── the ground ──
/** The lawn at night from straight above, in px, the middle of your ring in the middle of the sheet. lit 1 = the light of their rings lies on it */
const UNDER = [2240, 1700];
const lawnUnder = (lit) => art(`lawn under their rings ${lit}`, ...UNDER, (c) => {
  const far = (x, y) => Math.hypot(x - UNDER[0] / 2, y - UNDER[1] / 2);
  const stops = lit ? [[0, '#060a2a'], [0.25, '#0a1850'], [0.6, '#10357e'], [1, '#1b62a6']] : [[0, '#060924'], [0.5, '#0a1040'], [1, '#121b62']];
  const value = lit ? (x, y) => 0.05 + 0.62 * Math.exp(-(((far(x, y) - 430) / 330) ** 2)) : (x, y) => 0.66 - 0.55 * Math.min(1, far(x, y) / 1200);
  c.drawImage(plate(...UNDER, value, stops, { grain: 0.34, seed: 77 + lit }), 0, 0);
}, 1);
/** lit 0..1, (x, y) = where the middle of your ring lies */
function lawnBelow(ctx, x, y, lit) {
  ctx.drawImage(lawnUnder(0), x - UNDER[0] / 2, y - UNDER[1] / 2);
  if (lit <= 0) return;
  ctx.save();
  ctx.globalAlpha *= lit;
  ctx.drawImage(lawnUnder(1), x - UNDER[0] / 2, y - UNDER[1] / 2);
  ctx.restore();
}
/** How much we look over the land instead of down on it: 0 = from above, 1 = the horizon is in the picture */
const over = (see) => s2(lin(-1.25, -0.42, see.pitch));
/** Mown grass at night, in broad stripes along the runway */
function lawn(ctx, see, dawn = 0) {
  const top = Math.max(-80, see.horizon);
  form(ctx, (q) => q.rect(-900, top < -60 ? -900 : top, W + 1800, H + 1800), '#0e1452');
  const wide = over(see);
  if (wide <= 0) return;
  form(ctx, (q) => { for (let i = -9; i <= 9; i += 2) { const edge = strip(see, 22 * i - 11, 22 * i + 11, -400, 1500); if (edge) trace(q, edge); } }, rgba('#141d69', wide));
  form(ctx, (q) => q.rect(-60, top, W + 120, H + 160 - top), null, sh(0, top - 4, 0, top + 190, inSteps('#4a3a86', '#a8627e', dawn), 0.75 * wide), sh(0, H + 260, 0, top + 230, '#080b36', 0.85 * wide));
  if (see.horizon > -100) ctx.drawImage(hills(), -BESIDE, see.horizon - 72, W + 2 * BESIDE, 90);
}
// the digits as they are painted on runways, corners on a grid of 6 × 9 (as in lib/runway.mjs)
const DIGITS = [
  [[0, 0], [6, 0], [6, 1.5], [2, 1.5], [5.4, 4.6], [6, 5.9], [6, 7.2], [5.2, 8.5], [4, 9], [2, 9], [0.8, 8.5], [0, 7.2], [0, 6.2], [1.6, 6.2], [1.8, 7.1], [2.4, 7.5], [3.7, 7.5], [4.3, 6.9], [4.3, 6], [3.9, 5.2], [0, 1.6]],
  [[1.5, 0], [3.3, 0], [6, 7.4], [6, 9], [0, 9], [0, 7.4], [4.3, 7.4]],
];
const PAINT = { near: -38, far: -20.5, wide: 10.6, gap: 4.2 }; // where the number lies, in front of your bed
/** The corners of digit i of the number as the camera sees them, or null when it lies behind the lens */
function digitOf(see, i) {
  const { wide, gap, near, far } = PAINT;
  const x0 = i ? gap / 2 : -gap / 2 - wide;
  const corners = DIGITS[i].map(([gx, gy]) => see([x0 + (gx / 6) * wide, 0, mix(near, far, gy / 9)]));
  return corners.every((point) => point[3] > 3) ? corners : null;
}
const LONG = 1700; // m: the runway goes on to the foot of the hills
/** far = how far away the asphalt has come, in metres. number 0..1 = the paint on it */
function asphalt(ctx, see, far, { a = 1, number = 1 } = {}) {
  const [near, half] = [-70, 29];
  const lay = (x0, x1, z0, z1, colour, ...steps) => { const edge = strip(see, x0, x1, z0, Math.min(z1, far)); if (edge && z0 < far) form(ctx, edge, colour, ...steps); };
  if (a <= 0 || far <= near) return;
  ctx.save();
  ctx.globalAlpha *= a;
  const [top, wide] = [Math.max(-60, see.horizon), over(see)];
  const deep = [sh(0, top, 0, top + 120, '#7a558c', 0.7 * wide), sh(0, H + 120, 0, top + 260, '#0a0d3c', 0.8 * wide)];
  lay(-half, half, near, LONG, '#262d86', ...deep);
  lay(-half + 1.2, half - 1.2, near, LONG, '#1a1f66', ...deep);
  for (const [x, w, strength] of [[-6.4, 1.1, 0.3], [-4.6, 0.5, 0.2], [5, 1, 0.3], [6.9, 0.6, 0.22]]) lay(x - w, x + w, 13, 640, rgba('#0a0c38', strength * wide)); // where thousands of wheels have touched it
  for (const side of [-1, 1]) lay(side * 21.6 - 0.32, side * 21.6 + 0.32, near, 900, rgba('#b9bdf0', 0.8));
  for (let z = 30; z < Math.min(far, 900); z += 34) lay(-0.62, 0.62, z, z + 19, rgba('#dcdcf6', 0.85));
  if (number > 0) {
    ctx.globalAlpha *= number;
    for (const i of DIGITS.keys()) {
      const corners = digitOf(see, i);
      if (!corners) continue;
      const [low, high] = [Math.max(...corners.map(([, y]) => y)), Math.min(...corners.map(([, y]) => y))];
      const outer = see([(i ? 1 : -1) * (PAINT.gap / 2 + PAINT.wide), 0, PAINT.near])[0];
      const tall = low - high; // 106 px when the camera has arrived, 90 in the last second
      evenGrain(Math.max(150, tall), tall, () => form(ctx, corners, '#efe3cc', sh(0, high - 0.1 * tall, 0, high + 0.75 * tall, '#9a93c8', 0.6), sh(outer, 0, mix(outer, W / 2, 0.75), 0, '#ffd592', 0.75)));
    }
  }
  ctx.restore();
}

// ── your ring, which becomes the lamps ──
const PAIRS = 12;
const awayAt = (n) => -100 + 78 * (900 / 78) ** (n / (PAIRS - 1)); // so that all twelve pairs can be counted from behind the bed
const AWAY = Array.from({ length: PAIRS }, (_, n) => awayAt(n));
/** Where the lamp n of one side stands (n also between two lamps): share 0 = on the ring, 1 = in its row. The ring bends open like a clasp, and only then its two halves grow long */
function lampAt(n, side, share) {
  const along = ((n + 0.5) / PAIRS - 0.5) * Math.PI * R; // metres along the ring, from the point where it lies farthest to the side
  const bend = (1 - s2(clamp(1.7 * share))) / R;
  const angle = along * bend;
  const [x, z] = bend < 1e-5 ? [R, along] : [R - (1 - Math.cos(angle)) / bend, Math.sin(angle) / bend];
  const i = clamp(Math.floor(n), 0, PAIRS - 2);
  const there = AWAY[i] + (AWAY[i + 1] - AWAY[i]) * (n - i);
  return [side * x, mix(z, there, lin(0.1, 1, share) ** 1.8)];
}
/** How far lamp n has come: the ring opens at its far end first */
const openAt = (n, t, p) => smooth(p.every - 0.12 + 0.028 * (PAIRS - n), p.every + 0.85 + 0.028 * (PAIRS - n), t);

/** Where the light of the morning has come to them, nobody needs the lamps of the runway any more: they go out pair by pair, from the far end to your bed. Only the pair right in front of you stays on, like the light in the hall. 1 = it burns, 0 = it is out */
const burnsAt = (n, t, p) => (n < 1 ? 1 : 1 - s2(lin(0, 0.36, t - reaches(n, p) - 0.05)));
/** One lamp of the runway: a dome of glass on a short foot, its light lies round it on the ground. there 0..1 = how much of it can be seen, burns 0..1 = its light */
function lampOn(ctx, see, [x, z], there, size = 1, burns = 1) {
  const [bx, by, px, deep] = see([x, 0, z]);
  if (there <= 0 || deep < 4 || bx < -300 || bx > W + 300 || by < -300 || by > H + 300) return;
  const k = px * size;
  const [hx, hy] = see([x, 1.25 * size, z]);
  const flat = flatAt(see, z);
  const lit = there * burns;
  if (lit > 0) {
    halo(ctx, bx, by, 9 * k, '#ff9a3c', 0.62 * lit, { flat: Math.max(0.12, flat), grain: 0.45 });
    halo(ctx, hx, hy, Math.max(9, 3.6 * k), '#ffb95e', 0.9 * lit, { grain: 0.2 });
  }
  const r = Math.max(1.7, 0.62 * k);
  if (r < 4) { form(ctx, circlePts(hx, hy, r, 10), inSteps('#4b4590', '#fff3cd', burns)); return; }
  ctx.save();
  ctx.globalAlpha *= there;
  form(ctx, (q) => q.ellipse(bx, by, 1.3 * r, 1.3 * r * Math.max(0.24, flat), 0, 0, 7), inSteps('#4a3a86', '#a4683f', flat), sh(bx, by + r, bx, by - r, inSteps('#1f1a58', '#6a3c3c', flat), 0.6));
  if (flat < 0.8) form(ctx, [[bx - 0.86 * r, by], [bx + 0.86 * r, by], [hx + 0.74 * r, hy], [hx - 0.74 * r, hy]], '#8a78c8', sh(bx - r, 0, bx + 0.3 * r, 0, '#4a3f96', 0.8));
  form(ctx, circlePts(hx, hy, r, 26), inSteps('#6a63b4', '#ffd778', burns), orb(hx, hy - 0.1 * r, 1.05 * r, '#ffffff', 0.95 * burns), sh(hx + r, hy + r, hx, hy + 0.1 * r, inSteps('#2f2a78', '#f09a3c', burns), 0.55));
  ctx.restore();
}
/** The line of light between the lamps. It is your ring at first, then it gets thinner until only the lamps are left */
function goldenLine(ctx, see, t, p, a) {
  if (a <= 0) return;
  const halves = [-1, 1].map((side) => Array.from({ length: 81 }, (_, i) => {
    const n = -0.5 + (i / 80) * PAIRS;
    const [x, z] = lampAt(n, side, openAt(n, t, p));
    return see([x, 0, z]);
  }).filter((point) => point[3] > 4));
  const stroke = (wide, colour, strength) => {
    ctx.strokeStyle = rgba(colour, strength);
    ctx.lineWidth = wide;
    ctx.beginPath();
    for (const half of halves) if (half.length > 1) trace(ctx, half, false);
    ctx.stroke();
  };
  ctx.save();
  ctx.globalAlpha *= a;
  [ctx.lineJoin, ctx.lineCap] = ['round', 'round'];
  ctx.globalCompositeOperation = 'screen';
  for (const [wide, strength] of [[74, 0.05], [60, 0.06], [47, 0.07], [36, 0.09], [27, 0.12], [19, 0.18]]) stroke(wide, P.g2, strength);
  ctx.globalCompositeOperation = 'source-over';
  stroke(11, P.g1, 1);
  ctx.restore();
}

// ── ten years of the machines ──
/** Their rings: how large they are on the screen when they have come to rest over yours, px. The lowest one is the smallest, the darkest and the thinnest */
const ROUND = Array.from({ length: 10 }, (_, i) => 372 * 1.1 ** i);
const OUT = 30; // m, their radius
const heightOf = (px) => ABOVE - (F * OUT) / px;
const bandOf = (i) => 8 + 1.6 * i; // px
const litOf = (i) => mix(0.3, 1, (i / 9) ** 0.8);
/** The second at which ring i sinks past us. The first one closes round your room */
const sinksAt = (i, p) => p.machines - 0.34 + 0.118 * i;
const SINK = 0.8;
/** Radius of ring i on the screen at time t */
function roundAt(i, t, p) {
  const u = lin(sinksAt(i, p), sinksAt(i, p) + SINK, t);
  const rest = Math.max(0, t - sinksAt(i, p) - 0.72 * SINK);
  const settles = 0.022 * Math.sin(9 * rest) * Math.exp(-5 * rest) * Number(u > 0.72);
  return ROUND[i] * Math.exp(Math.log(1500 / ROUND[i]) * (1 - u) ** 3 - settles);
}
/** On every one circles a light, and it is quick: a year of theirs is soon over */
const angleOf = (i, t) => 1.9 * i - t * (2.3 + 0.9 * Math.sin(2.4 * i + 1));

/** One of their years: a flat band of light in the air. w = its width in metres, lit 0..1 = how bright it is, glow 0..1 = the light around it */
function hoop(ctx, see, { at: [x, y, z], r, w, lit = 1, glow = 1, a = 1 }) {
  if (a <= 0) return;
  const circle = (radius) => Array.from({ length: 121 }, (_, i) => see([x + radius * Math.cos((TURN * i) / 120), y, z + radius * Math.sin((TURN * i) / 120)])).filter((point) => point[3] > 1.5);
  const band = (outer, inner) => (c) => { trace(c, circle(outer)); trace(c, circle(Math.max(0, inner)).reverse()); };
  const [[x0, y0], [x1, y1]] = [see([x - r, y, z]), see([x + r, y, z])];
  const px = w * see([x, y, z])[2];
  ctx.save();
  ctx.globalAlpha *= a;
  const shines = glow * lin(70, 26, px); // close to the lens the layers of the light would show as steps
  if (shines > 0) {
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    for (const [reach, strength] of [[1.7, 0.028], [1.3, 0.034], [0.95, 0.042], [0.65, 0.056], [0.4, 0.075], [0.2, 0.1]]) form(ctx, band(r + reach * w, r - w - reach * w), rgba(P.c2, strength * shines));
    ctx.restore();
  }
  form(ctx, band(r, r - w), mixHex(P.c3, P.c2, lit), sh(x1, y1, mix(x1, x0, 0.7), y0, P.c4, 0.7), sh(mix(x0, x1, -0.03), y0, mix(x0, x1, 0.5), y1, P.c0, 0.25 + 0.7 * lit));
  form(ctx, band(r - 0.8 * w, r - w), mixHex(P.c2, P.c0, 0.2 + 0.8 * lit)); // its inner edge is the brightest line
  ctx.restore();
}
/** The light on ring i. The ring is `wide` metres wide, the light keeps its size on the thin ones */
function lightOn(ctx, see, i, t, at, r, wide, a) {
  const w = Math.max(wide, 14 / see(at)[2]);
  circling(ctx, see, { at, r: r - wide / 2 + w / 2, w, angle: angleOf(i, t), size: 0.8, tail: 0.75, a });
}
/** gold 0..1 = the lowest one has settled in yours */
function theirYears(ctx, see, t, p, gold) {
  for (let i = 0; i < 10; i++) {
    if (t < sinksAt(i, p)) continue;
    const px = i ? roundAt(i, t, p) : mix(roundAt(0, t, p), RING, gold);
    const at = [0, heightOf(px), 0];
    const fresh = Math.exp(-3.2 * Math.max(0, t - sinksAt(i, p) - 0.3));
    const a = i ? 1 : 1 - s2(lin(0.86, 1, gold));
    const w = bandOf(i) / (px / OUT);
    hoop(ctx, see, { at, r: OUT, w, lit: Math.min(1, litOf(i) + 0.4 * fresh), glow: 0.7 + 0.3 * litOf(i), a });
    lightOn(ctx, see, i, t, at, OUT, w, a * s2(lin(0.2, 0.6, t - sinksAt(i, p))));
  }
}
/** The light that your ring throws on the lawn round it, as soon as it is full. (x, y) = its middle, r = its radius on the screen */
function yourLight(ctx, x, y, r, a, flash = 0) {
  halo(ctx, x, y, 1.75 * r, '#ff9c4a', 0.62 * a, { grain: 0.5 });
  halo(ctx, x, y, 1.75 * r, '#ffd08a', 0.6 * flash, { grain: 0.4 });
}

/** How much nearer than in the end we are to your bed when we come to it, 1 … 0 */
const nearer = (t, p) => 1 - s2(lin(p.a - 0.4, p.machines - 0.3, t));
const LOWER = 14; // px your bed lies lower than in the first picture of the film, because here the camera floats up at that moment
/** Where the middle of the light of your lamp is while we draw back, and how much larger it is: [x, y, times]. Its upper end keeps its height, so the light never touches the edge of the picture */
const lampNow = (t, p) => { const more = 0.06 * nearer(t, p); return [POOL.x, POOL.y + LOWER + more * POOL.r, 1 + more]; };
/** The circle of light of your lamp on the screen: [x, y, radius] */
export const lampLight = (t, s) => { const [x, y, times] = lampNow(t, landingPlan(s)); return [x, y, POOL.r * times]; };

/** S.35 to S.37, everything from straight above */
function fromAbove(ctx, t, p) {
  const lamp = 1 - s2(lin(p.click, p.click + 0.13, t));
  const rise = smooth(p.machines - 0.34, p.years + 0.5, t);
  if (rise <= 0) {
    const [lx, ly, times] = lampNow(t, p);
    scaled(ctx, lx, ly, times, (c) => {
      c.translate(-POOL.x, -POOL.y);
      roomFrom(c, t, { x: POOL.x, y: POOL.y }); // wider than the picture: we still turn a little, and the room of the first picture of the film would end before the upper left corner
      if (lamp > 0) bedAbove(c, t, { lamp, rim: 1 - lamp });
      else rimOfLight(c, POOL.x, POOL.y, POOL.r);
    }, -0.024 * nearer(t, p));
    return;
  }
  const [x, y] = [mix(POOL.x, W / 2, rise), mix(POOL.y + LOWER, H / 2, rise)];
  const r = Math.exp(mix(Math.log(POOL.r), Math.log(RING), rise));
  const size = Math.exp(mix(0, Math.log(RING / (R * 30)), rise)); // px per px of the room: at the end it is the size it has on the runway
  const turn = (-Math.PI / 2) * smooth(p.machines - 0.2, p.years + 0.5, t);
  const pivot = [mix(POOL.x, BED.x, rise), mix(POOL.y, BED.y, rise)];
  const room = (c, warm = false) => roomFrom(c, t, { x, y, size, turn, pivot, warm });
  const see = Object.assign(eye({ at: [0, ABOVE, 0], pitch: -Math.PI / 2, f: F, near: 1 }), { cy: H / 2, horizon: -9000 });
  const gold = smooth(p.you + 0.12, p.one + 0.06, t);
  const closes = mix(roundAt(0, t, p), RING, gold) * (r / RING); // the first of their rings cuts your room out of the night
  const outside = t >= sinksAt(0, p);
  const lit = s2(lin(sinksAt(0, p) + 0.1, p.years + 0.25, t)); // how much of their light has come down
  const warm = smooth(p.one - 0.08, p.one + 0.6, t);
  const stack = (draw) => scaled(ctx, x, y, r / RING, (c) => { c.translate(-W / 2, -H / 2); draw(c); });
  const inside = (radius, draw) => { ctx.save(); ctx.beginPath(); ctx.arc(x, y, radius, 0, 7); ctx.clip(); draw(); ctx.restore(); };
  const flash = Math.exp(-3.4 * Math.max(0, t - p.one)) * smooth(p.one - 0.1, p.one + 0.02, t);
  if (outside && closes < 1300) {
    stack((c) => lawnBelow(c, W / 2, H / 2, lit));
    yourLight(ctx, x, y, r, warm, flash);
    inside(closes, () => room(ctx, warm >= 1));
  } else room(ctx);
  // the light runs from your ring to the middle and lies on you. It begins outside, so that nothing is lit before it is there
  if (warm > 0 && warm < 1) inside(r, () => lightOver(ctx, 'golden light in your ring', (c) => room(c, true), ringOfLight(x, y, r * mix(1.36, -0.35, warm), 2.4 * r, 0.35 * r)));
  rimOfLight(ctx, x, y, r, { wide: 9 + 2 * rise + 5 * flash });
  if (outside) stack((c) => theirYears(c, see, t, p, gold));
}

// ── the nine, how they come down ──
const DOWN = { z: 330, slope: 0.26, speed: 75, size: 1.26 }; // where they set down, how steep they come, metres in a second
const FLOOR = 7.4; // height of the middle of the cabin when they stand: so there is air under their engines
/** Their wheels, in metres of the plane: [ahead, up where the leg begins, right]. WHEEL = radius, half its width, how far the two of one leg stand from its middle */
const LEGS = [[-1.6, -1.9, 2.9], [-1.6, -1.9, -2.9], [14, -2.3, 0]];
const WHEEL = { r: 0.7, wide: 0.24, apart: 0.46 };
const GROUND = -FLOOR / DOWN.size; // how far below the middle of the cabin the ground lies, in metres of the plane
/** The legs with their wheels. They are drawn before the plane, whose belly hides where they begin */
function wheels(ctx, see, where) {
  const k = see(where.put([0, GROUND, 0]))[2] * DOWN.size;
  const there = lin(1.1, 2.4, WHEEL.r * k);
  if (there <= 0) return;
  const to = (point) => see(where.put(point));
  ctx.save();
  ctx.globalAlpha *= there;
  for (const [ahead, up, right] of LEGS) {
    const axle = GROUND + WHEEL.r;
    const [a, b] = [to([ahead, up, right]), to([ahead, axle, right])];
    form(ctx, limb([a, [mix(a[0], b[0], 0.5), mix(a[1], b[1], 0.5)], b], [0.24 * k, 0.17 * k, 0.15 * k], 8), '#6f74cc', sh(a[0], a[1], b[0], b[1], '#232a7c', 0.8));
    for (const side of [-1, 1]) {
      const round = (across) => Array.from({ length: 14 }, (_, i) => to([ahead + WHEEL.r * Math.cos((TURN * i) / 14), axle + WHEEL.r * Math.sin((TURN * i) / 14), right + side * WHEEL.apart + across]));
      const [x, y] = to([ahead, axle, right + side * WHEEL.apart]);
      form(ctx, outline([...round(-WHEEL.wide), ...round(WHEEL.wide)]), '#17123f', sh(x, y - 1.05 * WHEEL.r * k, x, y + 0.1 * WHEEL.r * k, '#7f82d6', 0.75));
    }
  }
  ctx.restore();
}
/**
 * Everything of a plane that stands between the sun and the grass, as outlines on the ground. The light comes low along the runway, so all of it falls long and straight towards us.
 * low = how steeply the light comes down, whole = false: only the cabin and the legs
 */
function thrownBy(see, where, low, whole = true) {
  const floor = nearest(see) + 2;
  const cast = (points) => outline(points.map((point) => { const [x, y, z] = where.put(point); return see([x, 0, Math.max(floor, z - Math.max(0, y) / low)]); }));
  const round = ([ahead, radius, up], right = 0) => Array.from({ length: 10 }, (_, i) => [ahead, up + radius * Math.sin((TURN * i) / 10), right + radius * Math.cos((TURN * i) / 10)]);
  const tube = [[20, 0.2, -0.6], [18.4, 1.9, -0.4], [13.2, 3, 0], [-11, 3, 0], [-16.5, 1.7, 0.9], [-21, 0.3, 2.2]].map((ring) => round(ring));
  const pieces = tube.slice(1).map((ring, i) => cast([...tube[i], ...ring]));
  for (const side of whole ? [-1, 1] : []) {
    pieces.push(cast([[6.6, -1.1, 2.3 * side], [6.6, -1.9, 2.3 * side], [-4.4, 0, 19.6 * side], [-6.6, -0.2, 19.6 * side], [-4.4, -1.9, 2.3 * side], [-4.4, -1.3, 2.3 * side]]));
    pieces.push(cast([[-15.6, 2.1, 1.7 * side], [-19.7, 2.4, 7.4 * side], [-21, 2.2, 7.4 * side], [-19.8, 1.7, 0.8 * side]]));
    pieces.push(cast([...round([9.2, 1.4, -3.3], 6.9 * side), ...round([6.4, 1.66, -3.3], 6.9 * side), ...round([2.9, 0.8, -3.3], 6.9 * side)]));
  }
  if (whole) pieces.push(cast([[-13.4, 3, 0.12], [-13.4, 3, -0.12], [-18.8, 9.4, 0.12], [-18.8, 9.4, -0.12], [-21.4, 9.4, 0.12], [-21.4, 9.4, -0.12], [-19.6, 2.4, 0.12], [-19.6, 2.4, -0.12]]));
  for (const [ahead, up, right] of LEGS) pieces.push(cast([-0.62, 0.62].flatMap((aside) => [[ahead, GROUND, right + aside], [ahead, GROUND + 2 * WHEEL.r, right + aside], [ahead, up, right + 0.4 * aside]])));
  return pieces;
}
/** Where they come to rest: four on each side of your bed, the ninth stays on the middle line. The wings of the first two end well before the edge of the picture, their other ends are behind your bed */
const SPOTS = [[-54, 28], [54, 28], [-62, 70], [62, 70], [-64, 132], [64, 132], [-64, 230], [64, 230], [0, 232]];
const LOOKS_AT = [0, -56];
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
/** How long plane i rolls, and when nothing on it moves any more */
const rolls = (i) => (2 * ways[i].at(-1).gone) / DOWN.speed;
const asleepAt = (i, p) => p.touch[i] + rolls(i) + 2;
/** Plane i at time t: where it is, how it lies in the air, and since when it stands on the ground */
function flightOf(i, t, p) {
  const since = t - p.touch[i];
  const sway = Math.sin(0.8 * t + 2.1 * i);
  if (since < 0) {
    const left = -since * DOWN.speed;
    const flare = Math.hypot(left, 26) - 26;
    return { at: [1.6 * sway * lin(0, 200, left), FLOOR + DOWN.slope * flare, DOWN.z + left], heading: -Math.PI / 2 + 0.012 * sway * lin(0, 120, left), climb: -0.25 * lin(0, 90, left), bank: 0.004 + 0.022 * (sway + 0.1) * lin(0, 120, left), since, stands: 0 };
  }
  const way = ways[i];
  const all = way.at(-1).gone;
  const brakes = rolls(i);
  const u = clamp(since / brakes);
  const far = all * (2 * u - u * u);
  const [a, b] = [along(way, Math.max(0, far - 1.5)), along(way, Math.min(all, far + 1.5))];
  const [x, z] = along(way, far);
  const still = Math.max(0, since - brakes);
  const nod = -0.02 * s2(lin(0, 0.5, since)) * (1 - u) + 0.013 * Math.sin(7 * still) * Math.exp(-3.5 * still) * (1 - s2(lin(1.2, 1.9, still)));
  return { at: [x, FLOOR, z], heading: Math.atan2(b[1] - a[1], b[0] - a[0]), climb: nod, bank: 0.004, since, stands: s2(lin(brakes - 0.2, brakes + 0.8, since)) };
}
/** The clock of plane i, for its engines and its lamps: when it stands they run down. It stops in a moment in which the lamp under its belly is dark */
function clockOf(i, t, p) {
  const rest = p.touch[i] + rolls(i);
  const beat = TURN / 5.2;
  const dark = (((-0.25 * beat - rest - 1 / 2.2) % beat) + beat) % beat;
  return Math.min(t, rest) + (1 - Math.exp(-2.2 * Math.max(0, t - rest))) / 2.2 + dark;
}
const FINS = ['#f6cf62', '#8fe6ff', '#c9b6ff'];
/** How much of its side a plane shows us, 0 = it points straight at us. From there one sees no window, so there is no light from them either */
function sideOf(see, { at, heading }) {
  const [dx, dz] = [see.at[0] - at[0], see.at[2] - at[2]];
  return s2(lin(0.1, 0.36, Math.abs(Math.cos(heading) * dz - Math.sin(heading) * dx) / (Math.hypot(dx, dz) || 1)));
}
/**
 * From steeply above plane() draws both wings below the cabin, from the side it draws the nearer one before it. A plane that turns crosses this line in one frame, and the root of its wing would jump.
 * So close to the line it is drawn in both orders, and where wing and tail grow out of the tube the one goes over into the other
 */
const STEEP = 1.4; // on the line the camera is so many times farther above the plane than beside it
function otherOrder(ctx, see, pose, options) {
  const [ahead, up, right] = place(pose).local(see.at);
  const soft = 180 / ahead; // metres to both sides of the line. When they stand, all of them are farther away from it
  const beyond = Math.abs(right) - up / STEEP; // above 0 the nearer wing lies before the cabin
  if (up < 3 || Math.abs(beyond) >= soft) return;
  const side = Math.sign(right);
  const wish = side * (up / STEEP - 0.04 * Math.sign(beyond));
  const across = place({ ...pose, heading: pose.heading + (wish - right) / ahead }); // its nose a hair to the side, just across the line
  const k = see(pose.at)[2] * pose.size;
  const sheet = page(ctx, 'a plane in the other order', (c) => {
    c.beginPath();
    for (const [point, r] of [[[1.5, -1.8, 2.3 * side], 5.5], [[-17.5, 2.8, 0], 4]]) { const [x, y] = see(across.put(point)); c.moveTo(x + r * k, y); c.arc(x, y, r * k, 0, TURN); }
    c.clip();
    plane(c, see, across, options);
  });
  const share = smooth(-soft, soft, beyond);
  layDown(ctx, sheet, beyond < 0 ? share : 1 - share);
}
/** Where a plane is, for plane() and for its shadow */
const poseOf = ({ at, heading, climb, bank }) => ({ at, heading, climb, bank, size: DOWN.size });
function drawPlane(ctx, see, i, t, p, flight) {
  const pose = poseOf(flight);
  const where = place(pose);
  const options = { t: clockOf(i, t, p), lit: (0.35 + 0.65 * s2(lin(0, 0.7, flight.since))) * (1 - 0.7 * flight.stands) * sideOf(see, flight), fin: FINS[i % 3] };
  ctx.save();
  ctx.imageSmoothingQuality = 'medium';
  wheels(ctx, see, where);
  plane(ctx, see, where, options);
  otherOrder(ctx, see, pose, options);
  ctx.restore();
  return where;
}
/** The part of the picture that a plane takes up: [left, upper, right, lower edge] */
function boundsOf(see, where, more) {
  const seen = [[20, 0, 0], [-22, 10, 0], [-22, -3, 0], [-5, 3, 21], [-5, 3, -21], [9.5, GROUND, 7], [9.5, GROUND, -7], [0, 4, 0]].map((point) => see(where.put(point)));
  const [xs, ys] = [0, 1].map((axis) => seen.map((point) => point[axis]));
  return [Math.floor(Math.min(...xs) - more), Math.floor(Math.min(...ys) - more), Math.ceil(Math.max(...xs) + more), Math.ceil(Math.max(...ys) + more)];
}

// ── things before the sun ──
const ROOMS = [[230, 140], [440, 250], [780, 420], [1240, 700]]; // the sizes of the pages, in units of the picture: the smaller, the quicker
/** A small page for a thing that takes up only the part `box` of the picture, wiped and ready. key = one per use in a frame, because the canvas looks at a page only when it is done itself. at, size = where it lies on the canvas, in pixels */
function patch(ctx, key, [x0, y0, x1, y1], draw) {
  const m = ctx.getTransform();
  const at = [Math.floor(m.a * x0 + m.e), Math.floor(m.d * y0 + m.f)];
  const room = (ROOMS.find(([w, h]) => x1 - x0 <= w && y1 - y0 <= h) ?? ROOMS.at(-1)).map((length) => Math.ceil(length * m.a) + 2);
  const size = [m.a * (x1 - x0), m.d * (y1 - y0)].map((length, axis) => Math.min(room[axis], Math.ceil(length) + 1));
  const [sheet, c] = memo(`patch of the last morning ${key} ${room}`, () => canvas(...room));
  c.reset();
  c.setTransform(m.a, 0, 0, m.d, m.e - at[0], m.f - at[1]);
  draw(c);
  return { key, sheet, c, at, size };
}
/** Lays a patch() down pixel by pixel */
function putDown(ctx, { sheet, at, size }, a = 1) {
  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalAlpha *= a;
  ctx.drawImage(sheet, 0, 0, ...size, ...at, ...size);
  ctx.restore();
}
/**
 * What stands between us and the sun: the side it shows us lies in its own shadow, and only the edge that looks at the sun shines. thing = the patch() on which it is painted, box = the part of the picture it takes up,
 * wide = width of the bright edge in px · light 0..1 = how much of the sun reaches it · dark 0..1 = how deep its shadow side is
 */
function againstTheSun(ctx, sun, thing, box, { wide, light, dark = 0.4, colour = '#2b1a5c' }) {
  if (light <= 0) return;
  const { sheet, c: page, size } = thing;
  const scale = ctx.getTransform().a;
  const [dx, dy] = [(box[0] + box[2]) / 2 - sun.x, (box[1] + box[3]) / 2 - sun.y];
  const long = Math.hypot(dx, dy) || 1;
  const edges = [['warm edge', '#ff9a5a', 3.6 * wide, 0.42], ['bright edge', '#ffe9b4', wide, 0.96]].map(([name, fill, away, strength]) => [strength, patch(ctx, `${name} of ${thing.key}`, box, (c) => {
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.drawImage(sheet, 0, 0);
    c.globalCompositeOperation = 'source-in';
    c.fillStyle = fill;
    c.fillRect(0, 0, ...size);
    c.globalCompositeOperation = 'destination-out';
    c.drawImage(sheet, (dx / long) * away * scale, (dy / long) * away * scale);
  }).sheet]);
  page.save();
  page.setTransform(1, 0, 0, 1, 0, 0);
  page.globalCompositeOperation = 'source-atop';
  page.globalAlpha = dark * light;
  page.fillStyle = colour;
  page.fillRect(0, 0, ...size);
  for (const [strength, edge] of edges) { page.globalAlpha = strength * light; page.drawImage(edge, 0, 0); }
  page.restore();
}
/** How wide the bright edge of a plane is, k = px per metre */
const edgeOf = (k) => clamp(0.3 * k, 1, 3.2);
/** Plane i once it sleeps: a picture of it as the camera saw it in that moment, and one more in the light of the morning. Afterwards only the camera still drifts */
const sleepingPlane = (i, p) => memo(`plane ${i} asleep`, () => {
  const t = asleepAt(i, p);
  const see = camera(t, p);
  const flight = flightOf(i, t, p);
  const box = boundsOf(see, place(poseOf(flight)), 40);
  const [x0, y0, x1, y1] = box;
  const from = see(flight.at);
  const sheet = art(`sheet of plane ${i} asleep`, x1 - x0, y1 - y0, (c) => { c.translate(-x0, -y0); drawPlane(c, see, i, t, p, flight); }, 1);
  const lit = art(`sheet of plane ${i} in the morning`, x1 - x0, y1 - y0, (c) => {
    c.translate(-x0, -y0);
    const thing = patch(c, `plane ${i} asleep`, box, (q) => q.drawImage(sheet, x0, y0));
    againstTheSun(c, morningOf(t, p, see), thing, box, { wide: edgeOf(from[2]), light: 1 });
    putDown(c, thing);
  }, 1);
  return { sheet, lit, x0, y0, from };
});
/** A light that comes towards us. warm 0..1 = it has landed, so it has our colour */
function beam(ctx, x, y, r, a, warm) {
  if (a <= 0) return;
  halo(ctx, x, y, 7 * r, inSteps('#7fdcff', '#ffc878', warm), 0.75 * a, { grain: 0.3 });
  halo(ctx, x, y, 2.6 * r, inSteps('#dff7ff', '#fff0c8', warm), a, { grain: 0 });
  form(ctx, circlePts(x, y, r * Math.min(1, 1.5 * a), 16), '#ffffff');
}
/** One of the nine. there 0..1 = how much of it can be seen, before that it is one of their rings */
function oneOfNine(ctx, see, i, t, p, sun, there = 1) {
  const flight = flightOf(i, t, p);
  const { at, since, stands } = flight;
  const [x, y, k, deep] = see(at);
  if (deep < 40 || there <= 0) return;
  const warm = s2(lin(0, 0.7, since));
  if (since > -0.6) {
    const [gx, gy] = see([at[0], 0, at[2]]);
    const flat = Math.max(0.1, flatAt(see, at[2]));
    halo(ctx, gx, gy, 25 * k, '#05071f', 0.5 * lin(-0.6, 0, since), { flat, op: 'source-over', grain: 0.2 });
    halo(ctx, gx, gy, 34 * k, '#ffa95a', 0.3 * warm * (1 - 0.35 * stands), { flat, grain: 0.5 });
  }
  if (t >= asleepAt(i, p)) {
    const { sheet, lit, x0, y0, from } = sleepingPlane(i, p);
    const grown = k / from[2];
    const lay = (picture, a) => { ctx.save(); ctx.globalAlpha *= a; ctx.drawImage(picture, x + (x0 - from[0]) * grown, y + (y0 - from[1]) * grown, picture.width * grown, picture.height * grown); ctx.restore(); };
    if (sun.light < 1) lay(sheet, 1);
    if (sun.light > 0) lay(lit, sun.light);
    return;
  }
  const where = place(poseOf(flight));
  const box = boundsOf(see, where, 10 + 2 * k);
  const thing = patch(ctx, `plane ${i}`, box, (c) => { drawPlane(c, see, i, t, p, flight); });
  againstTheSun(ctx, sun, thing, box, { wide: edgeOf(k), light: sun.light });
  putDown(ctx, thing, there);
  // what the wheels stir up when they touch the ground
  if (since > 0 && since < 1.3) for (const side of [-1, 1]) for (let n = 0; n < 3; n++) {
    const u = lin(0, 1.3, since - 0.05 * n);
    const [sx, sy, sk] = see([side * (5 + 5 * u + 2 * n), 1 + 4 * u, DOWN.z + 6 * n + 10 * u]);
    form(ctx, circlePts(sx, sy, sk * (1.2 + 5 * Math.sqrt(u)), 24), rgba('#b9b4ea', 0.34 * (1 - u) * lin(0, 0.08, since)));
  }
  // two lights where the wings begin. When it stands they go out, so that you can sleep
  const on = there * (1 - stands);
  const big = clamp((k - 1.4) / 1.6);
  if (big < 1) beam(ctx, x, y, Math.max(2.3, 1.7 * k), on * (1 - big), warm);
  if (big > 0) for (const side of [-1, 1]) { const [sx, sy] = see(where.put([7.4, -1.7, 3.3 * side])); beam(ctx, sx, sy, Math.max(1.5, 0.62 * k), on * big, warm); }
}
/** Ring i + 1 on its way from over your bed to its place in the line: 0 = still there, 1 = it is a light */
const leaves = (i, t, p) => smooth(p.every - 0.06 + 0.055 * i, p.every + 1.3 + 0.055 * i, t);
/** The larger of two values, without a kink where they meet */
const softMax = (a, b, wide) => { const high = Math.max(a, b); return high + wide * Math.log(1 + Math.exp(-Math.abs(a - b) / wide)); };
/** While the camera lifts its look they stay before our eyes: each one draws together and waits in the upper middle until its place in the line has come into the picture */
function ringOnItsWay(ctx, see, i, t, p) {
  const e = leaves(i, t, p);
  if (e >= 0.995) return;
  const [toX, toY, toK, toDeep] = see(flightOf(i, t, p).at);
  const y = mix(H / 2, softMax(toDeep > 1 ? toY : -9000, 330 - 24 * i, 32), e);
  const x = mix(W / 2, W / 2 + (toX - W / 2) * lin(0.6, 1, e), e);
  const px = mix(5, ROUND[i + 1], (1 - e) ** 1.45); // its radius on the screen
  const deep = Math.exp(mix(Math.log((F * OUT) / ROUND[i + 1]), Math.log(Math.max(60, toDeep)), e));
  const [side, down] = [(x - W / 2) / F, (y - H / 2) / F];
  const [c, sn] = [Math.cos(see.pitch), Math.sin(see.pitch)];
  const at = [see.at[0] + deep * side, see.at[1] + deep * (sn - down * c), see.at[2] + deep * (c + down * sn)];
  const [r, w] = [(px * deep) / F, (Math.min(0.5 * px, mix(bandOf(i + 1), 3.4, e)) * deep) / F];
  hoop(ctx, see, { at, r, w, lit: mix(litOf(i + 1), 1, s2(lin(0, 0.4, e))), glow: 0.7 + 0.3 * litOf(i + 1), a: 1 - s2(lin(0.9, 0.99, e)) });
  lightOn(ctx, see, i + 1, t, at, r, w, 1 - s2(lin(0.55, 0.8, e)));
  if (e > 0.6) beam(ctx, x, y, Math.max(2.3, 1.7 * toK), s2(lin(0.6, 0.93, e)), 0);
}

// ── the morning on the ground ──
const BESIDE_YOU = 20.9; // m: where the posts of your bed stand
/** The light of the morning on the ground, on its own page: the runway as far as it has come, the grass, and then everything that stands in its way is cut out of it */
function daylight(ctx, see, t, p, sun) {
  if (sun.light <= 0) return;
  const top = see.horizon + 17; // where the hills end
  const floor = nearest(see) + 2;
  const sheet = page(ctx, 'light of the morning on the ground', (c) => {
    const smoothly = (y0, colour0, a0, y1, colour1, a1) => (q) => { const fall = q.createLinearGradient(0, y0, 0, y1); fall.addColorStop(0, rgba(colour0, a0)); fall.addColorStop(1, rgba(colour1, a1)); q.fillStyle = fall; q.fillRect(-60, -60, W + 120, H + 200); };
    const way = strip(see, -29, 29, awayAt(reached(t, p)), LONG);
    if (way) {
      form(c, way, null, smoothly(top, '#f0a45c', 0.85, H, '#a9545c', 0.6), sh(0, top, 0, H + 420, '#ee964e', 0.62), sh(0, top, 0, top + 400, '#ffdc92', 0.95),
        (q) => { for (const i of DIGITS.keys()) { const corners = digitOf(see, i); if (corners) form(q, corners, '#fff0c2'); } });
      const near = way[0][1];
      const soft = mix(14, 190, lin(top, H, near));
      if (near < H + soft) { // it has no edge where it ends
        const ends = c.createLinearGradient(0, near, 0, near - soft);
        for (const [at, a] of [[0, 1], [0.25, 0.86], [0.5, 0.5], [0.75, 0.14], [1, 0]]) ends.addColorStop(at, `rgba(0,0,0,${a})`);
        c.globalCompositeOperation = 'destination-out';
        c.fillStyle = ends;
        c.fillRect(-60, near - soft, W + 120, soft + 60);
      }
    }
    c.globalCompositeOperation = 'destination-over';
    c.globalAlpha = sun.field;
    const beside = (q) => { q.rect(-60, top, W + 120, H + 60 - top); trace(q, strip(see, -29, 29, floor, LONG)); }; // the runway stays dark until its own light has come, so the 27 and the lamps keep theirs
    form(c, beside, null, (q) => halo(q, sun.x, top, 1400, '#f7a062', 0.8, { flat: 0.26, op: 'destination-over', grain: 0.6 }), sh(0, top, 0, H + 120, '#c8656a', 0.6), smoothly(top, '#b85c70', 0.5, H - 40, '#5a3478', 0.1));
    c.globalAlpha = 0.9;
    c.globalCompositeOperation = 'destination-out';
    const thrown = [];
    for (let i = 0; i < 9; i++) thrown.push(...thrownBy(see, place(poseOf(flightOf(i, t, p))), sun.low, i < 8)); // of the ninth only the cabin and the legs: its engines would lie as black spots behind your back, its fin would draw a line through the number
    const ground = (x0, x1, z0, z1) => { const edge = strip(see, x0, x1, Math.max(floor, z0), z1); if (edge) thrown.push(outline(edge.map(([x, y]) => [x, y, 1, 1]))); };
    for (const side of [-1, 1]) {
      ground(side * BESIDE_YOU - 0.95, side * BESIDE_YOU + 0.95, floor, -10.1); // the posts of your bed. Under the blanket the light runs through, and lies on the 27
      for (let n = 0; n < 7; n++) ground(side * R - 0.5, side * R + 0.5, AWAY[n] - 1.9 / sun.low, AWAY[n]);
    }
    ground(-BESIDE_YOU, BESIDE_YOU, floor, -10.4 - 2.7 / sun.low);
    form(c, together(thrown), '#000000');
  });
  layDown(ctx, sheet);
}
/** You in your bed. In the morning the same bed once more in other colours, with the light over its back */
function yourBed(ctx, see, t, p, sun) {
  const k = see([0, 0, 0])[2]; // in the end the camera only drifts back: from 90 m on the grain of your bed keeps its scale
  const grain = (draw) => evenGrain(Math.max(k, F / 90), k, draw);
  if (sun.light < 1) grain(() => sleeperOnRunway(ctx, see, t, { look: 'night', glow: burnsAt(0, t, p), behind: 0.34 }));
  if (sun.light <= 0) return;
  const under = smooth(reaches(1, p), reaches(-0.8, p), t); // the light that runs through under you
  const corners = [[-22.4, 0, -10.4], [22.4, 0, -10.4], [-21, 20.4, -10.1], [-20.6, 19.6, 0], [0, 17.2, 3], [21, 14, -10.1]].map((point) => see(point));
  const [xs, ys] = [0, 1].map((axis) => corners.map((point) => point[axis]));
  const box = [Math.min(...xs) - 10, Math.min(...ys) - 14, Math.max(...xs) + 10, Math.max(...ys) + 10];
  const thing = patch(ctx, 'your bed', box, (c) => {
    grain(() => sleeperOnRunway(c, see, t, { look: 'morning', glow: 0.7 * burnsAt(0, t, p), behind: 1 }));
    const [x, y] = see([6, 2.6, -10.4]);
    halo(c, x, y, 25 * k, '#ff9c50', 0.62 * under, { flat: 0.17, op: 'source-atop', grain: 0.5 });
    const [middle, back] = see([4, 16.2, 0]); // the sun stands behind you and shines over your back
    halo(c, middle, back, 15.5 * k, '#fff0b4', 0.85, { flat: 0.34, op: 'source-atop', grain: 0.6 });
  });
  againstTheSun(ctx, sun, thing, box, { wide: clamp(0.24 * k, 1.4, 3.6), light: 1, dark: 0 });
  putDown(ctx, thing, sun.light);
}

/** S.38 and the end screen */
function runway27(ctx, t, p) {
  const see = camera(t, p);
  const sun = morningOf(t, p, see);
  const dawn = smooth(p.touch[8] - 10.8, p.touch[8] + 0.4, t);
  const opened = openAt(PAIRS, t, p);
  const [mx, my] = see([0, 0, 0]);
  sky(ctx, see, 0.94 * dawn);
  sunrise(ctx, sun);
  lawn(ctx, see, dawn);
  overTheHills(ctx, see, sun);
  const fromHere = 1 - s2(lin(p.every, p.every + 0.5, t)); // the lawn as it looked from above
  if (fromHere > 0) { ctx.save(); ctx.globalAlpha *= fromHere; lawnBelow(ctx, mx, my, 1); ctx.restore(); }
  if (opened < 0.7) halo(ctx, mx, my, 1150, P.c3, 0.4 * (1 - fromHere) * (1 - s2(lin(0.1, 0.7, opened))), { grain: 0.3 });
  const line = 1 - s2(lin(0.05, 0.75, opened));
  yourLight(ctx, mx, my, RING, line);
  asphalt(ctx, see, mix(-10, 900, opened ** 1.7) * mix(1, LONG / 900, s2(lin(0.7, 1, opened))), { a: s2(lin(0.01, 0.2, opened)), number: s2(lin(p.theirs - 0.3, p.theirs + 0.2, t)) });
  const lamps = [];
  for (let n = 0; n < PAIRS; n++) for (const side of [-1, 1]) {
    const e = openAt(n, t, p);
    const [x, z] = lampAt(n, side, e);
    lamps.push({ z, draw: () => lampOn(ctx, see, [x, z], s2(lin(p.every - 0.02, p.every + 0.35, t)), mix(0.8, 1, e), burnsAt(n, t, p)) });
  }
  const nine = Array.from({ length: 9 }, (_, i) => ({ z: flightOf(i, t, p).at[2], draw: () => { oneOfNine(ctx, see, i, t, p, sun, s2(lin(0.9, 1, leaves(i, t, p)))); } }));
  if (t < p.land - 0.6) roomLying(ctx, see, t, { metre: 30, warm: 1, cut: 1 - s2(lin(p.every, p.every + 0.45, t)) }); // from above your room still lies on the ground, in the light of the lamps round it
  if (line > 0) {
    const round = 1 - s2(lin(p.every - 0.04, p.every + 0.12, t));
    rimOfLight(ctx, mx, my, RING, { a: round, wide: 11 });
    goldenLine(ctx, see, t, p, line * (1 - round));
  }
  const things = [...lamps, ...nine].sort((one, other) => other.z - one.z);
  const seen = t > p.land - 0.35; // your bed comes into the picture from below
  daylight(ctx, see, t, p, sun);
  if (seen) {
    const k = see([0, 0, 0])[2];
    evenGrain(Math.max(k, F / 90), k, () => rugOnRunway(ctx, see, { glow: burnsAt(0, t, p), lit: smooth(reaches(1.6, p), reaches(-0.7, p), t) }));
  }
  for (const { z, draw } of things) if (z > -9.5 || !seen) draw();
  if (seen) {
    yourBed(ctx, see, t, p, sun);
    for (const { z, draw } of things) if (z <= -9.5) draw();
  }
  for (let i = 8; i >= 0; i--) ringOnItsWay(ctx, see, i, t, p);
}

export function landing(ctx, t, s) {
  const p = landingPlan(s);
  if (t < p.every - 0.04) fromAbove(ctx, t, p);
  else runway27(ctx, t, p);
}
/** For the scene list: the seconds in which something is so quick that it needs motion blur. Their rings sink past us, the camera lifts its look */
export function quickInLanding(s) {
  const p = landingPlan(s);
  return [[p.machines - 0.36, p.years + 0.6], [p.every - 0.04, p.yours + 0.95]];
}
