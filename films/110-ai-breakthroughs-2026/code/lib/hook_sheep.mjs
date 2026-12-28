// The sheep of row H.11. They jump over the fence one after the other, each with its number in the wool, and every prime number stays in the air.
//   counted(ctx, S, t, number, apex, { turned, wool, grown })   one that is being counted: above the fence at second `apex`, a prime turns to gold at `turned`
//   flock(ctx, S, t, { gold })          all the other primes. They hang over the hill from the first picture on, dim as little night clouds
//   STAY                                the numbers among the counted ones that stay
//   inTheSky(S, t) · smallSheep         the places of the flock and one sheep of it
//   whereIs(S, t, number, apex) · curls(number)   place of a counted sheep on the screen, and the curls of its fleece
import { art, blob, circlePts, clamp, form, lin, memo, mix, mixHex, orb, plate, prng, s2, scaled, sh, type, W } from '../../../../bausatz/index.mjs';
import { depth, eye, moonAt, seenAt, size, spot, unturned, VIEW } from './hook_night.mjs';
import { GOLD } from './look.mjs';

// ── one sheep, in centimetres, origin in the middle of its body, faces left ──
const WOOL = {
  silver: { base: '#ccd4f5', lit: '#ffffff', shade: '#8792d0', deep: '#5a66b2', skin: '#2a2b6b', legs: '#454b98', rim: '#9dabea', ink: '#1f2668' },
  dim: { base: '#293989', lit: '#4559ae', shade: '#22307a', deep: '#1c296c', skin: '#17215f', legs: '#141d58', rim: '#22307a', ink: '#213078' },
  gold: { base: GOLD.base, lit: GOLD.core, shade: '#d79f33', deep: GOLD.deep, skin: GOLD.dark, legs: '#6b4718', rim: '#d79f33', ink: GOLD.dark },
};
const BOX = { w: 200, h: 160, x: 100, y: 86 }; // the picture of a body, x and y = where its origin lies
/** The curls of the five fleeces as [x, y, r] */
const CURLS = memo('curls', () => Array.from({ length: 5 }, (_, variant) => {
  const random = prng(variant * 17 + 3);
  const turn = random() * 7;
  return [
    ...Array.from({ length: 12 }, (__, i) => [43 * Math.cos(turn + i * 0.5236), 25 * Math.sin(turn + i * 0.5236), mix(14, 19, random())]),
    ...Array.from({ length: 9 }, (__, i) => [27 * Math.cos(turn + i * 0.698) + 5 * (random() - 0.5), 14 * Math.sin(turn + i * 0.698) + 4 * (random() - 0.5), mix(12, 17, random())]),
    [55, -8, 11],
  ];
}));
export const curls = (number) => CURLS[number % 5];
const circles = (list) => (c) => {
  for (const [x, y, r] of list) {
    c.moveTo(x + r, y);
    c.arc(x, y, r, 0, 7);
  }
};
const drawCurl = (c, [x, y, r], { base, lit, shade }) => form(c, circlePts(x, y, r, 30), base, sh(x - 0.8 * r, y + 0.9 * r, x + 0.2 * r, y - 0.2 * r, shade, 0.75), sh(x + 0.8 * r, y - 0.95 * r, x - 0.1 * r, y - 0.1 * r, lit, 0.7));
/** One curl of silver wool in px */
export const curl = (ctx, x, y, r) => ctx.drawImage(art('curl', 40, 40, (c) => drawCurl(c, [20, 20, 18], WOOL.silver), 2.6), x - 1.111 * r, y - 1.111 * r, 2.222 * r, 2.222 * r);
const fleece = (variant, mood) => art(`fleece ${variant} ${mood}`, BOX.w, BOX.h, (c) => {
  c.translate(BOX.x, BOX.y);
  const { base, lit, shade, deep } = WOOL[mood];
  form(c, circles([...CURLS[variant], [0, 0, 30]]), base, (q) => {
    for (const one of CURLS[variant]) drawCurl(q, one, { base, lit, shade });
    sh(-14, 48, 6, 2, deep, 0.85)(q);
    orb(2, 2, 40, base, 0.9, 1)(q); // a quiet place for the number
    sh(40, -52, 12, -18, lit, 0.8)(q);
  });
}, 3.3);
const body = (number, mood, density) => art(`sheep ${number} ${mood} ${density}`, BOX.w, BOX.h, (c) => {
  c.drawImage(fleece(number % 5, mood), 0, 0, BOX.w, BOX.h);
  const high = number > 99 ? 42 : 58;
  type(c, String(number), BOX.x + 3, BOX.y + high * 0.33, { size: high, align: 'center', color: WOOL[mood].ink });
}, density);
const HEAD = { w: 60, h: 70, x: 32, y: 38, at: [-55, -13] };
const headPicture = (mood) => art(`sheep head ${mood}`, HEAD.w, HEAD.h, (c) => {
  const { base, lit, skin, rim } = WOOL[mood];
  c.translate(HEAD.x, HEAD.y);
  form(c, (q) => q.ellipse(8, -8, 5.5, 13, -1.15, 0, 7), skin, sh(18, -14, 6, -6, rim, 0.8));
  form(c, (q) => blob(q, [[2, -19], [9, -4], [2, 12], [-9, 23], [-19, 22], [-21, 11], [-14, -7], [-8, -18]]), skin, sh(10, -16, -10, 2, rim, 0.8), sh(-16, 30, -8, 8, '#0d0e36', 0.5));
  form(c, circles([[-7, -19, 8], [2, -22, 9], [10, -17, 8]]), base, sh(12, -32, 0, -16, lit, 0.9));
}, 3.3);
function drawHead(c, tilt, mood, grown = 1) {
  c.save();
  c.translate(...HEAD.at);
  c.rotate(tilt);
  c.scale(grown, grown);
  c.drawImage(headPicture(mood), -HEAD.x, -HEAD.y, HEAD.w, HEAD.h);
  c.restore();
}
const HIPS = [[-27, 14], [-19, 12], [27, 14], [34, 12]];
/** feet = four times [forward, down] from the hip: front near, front far, rear near, rear far */
function drawLegs(c, feet, mood) {
  const { skin, legs, rim } = WOOL[mood];
  for (const i of [1, 3, 0, 2]) {
    const [[x, y], [ahead, down]] = [HIPS[i], feet[i]];
    const long = Math.hypot(ahead, down) || 1;
    const bend = (i < 2 ? -1 : 1) * Math.sqrt(Math.max(0, 44 ** 2 - long ** 2)) * 0.42;
    const knee = [x - ahead * 0.5 + bend * (down / long), y + down * 0.5 + (bend * ahead) / long];
    const foot = [x - ahead, y + down];
    const angle = Math.atan2(foot[1] - knee[1], foot[0] - knee[0]);
    const [nx, ny] = [-3.6 * Math.sin(angle), 3.6 * Math.cos(angle)];
    const far = i % 2;
    form(c, [[x - 7, y], [knee[0] - 4.6, knee[1]], [foot[0] + nx, foot[1] + ny], [foot[0] - nx, foot[1] - ny], [knee[0] + 4.6, knee[1]], [x + 7, y]], far ? mixHex(legs, skin, 0.75) : legs, !far && sh(x + 7, 0, x - 2, 0, rim, 0.7), sh(0, y - 2, 0, y + 14, skin, 0.9));
    form(c, circlePts(...foot, 4.6, 12), skin);
  }
}
const drawBody = (c, number, mood, density) => c.drawImage(body(number, mood, density), -BOX.x, -BOX.y, BOX.w, BOX.h);
/**
 * A sheep in full at (x, y), k px per metre. gold 0..1 · tilt, head = turn of the body and of the head · feet as in drawLegs()
 * wool 0..1 = how much of the fleece is there, grown 0..1 = head and legs have grown out of it
 */
function sheep(ctx, x, y, k, number, { gold = 0, tilt = 0, head = 0, feet, wool = 1, grown = 1 }) {
  const mood = gold > 0.5 ? 'gold' : 'silver';
  const density = k > 150 ? 3.3 : 1.6;
  scaled(ctx, x, y, k / 100, (c) => {
    c.rotate(tilt);
    if (grown > 0) drawLegs(c, grown < 1 ? feet.map(([ahead, down]) => [ahead * grown, down * grown]) : feet, mood);
    for (const [colour, a] of [['silver', gold < 1 ? wool : 0], ['gold', gold]]) {
      if (a <= 0) continue;
      c.save();
      c.globalAlpha *= a;
      drawBody(c, number, colour, density);
      c.restore();
    }
    if (grown > 0.02) drawHead(c, head, mood, grown);
  });
}

// ── the count ──
/** Where the ones that nobody notices stay. On the screen of VIEW.bed: [number, px, py, metres from the lens]. They come from the right, so 2, 3 and 5 stop one before the other and none flies over a gold number */
const PLACES = memo('places in the air', () => new Map([[2, 152, 440, 8], [3, 146, 212, 9], [5, 352, 296, 8.6], [7, 462, 150, 10], [11, 272, 78, 11], [13, 660, 90, 11.6]].map(([number, ...where]) => [number, seenAt(...where)])));
export const STAY = [...PLACES.keys()];
const TRACK = { z: 2.9, start: 2.15, end: -2.75, up: 0.72, high: 1.75, air: 0.92, pace: 4.7 }; // metres and seconds, `air` = how long a jump takes
const LEAVE = 0.56; // share of the jump after which the ones that stay leave its path
const FLOAT = 1.25; // seconds from there until they hang still
const FEET = {
  stand: [[0, 38], [0, 37], [0, 38], [0, 37]], reach: [[30, 20], [26, 24], [-30, 24], [-34, 20]], tuck: [[14, 26], [22, 24], [4, 26], [-6, 24]], down: [[22, 36], [14, 37], [-2, 24], [-10, 22]],
};
const mixFeet = (a, b, u) => a.map(([x, y], i) => [mix(x, b[i][0], u), mix(y, b[i][1], u)]);
const mixPose = (a, b, u) => ({ feet: mixFeet(a.feet, b.feet, u), tilt: mix(a.tilt, b.tilt, u), head: mix(a.head, b.head, u) });
const gallop = (x, number) => {
  const phase = x * 0.55 + number * 0.37;
  const feet = [0, 0.12, 0.5, 0.62].map((late) => {
    const angle = 2 * Math.PI * (phase + late);
    return [20 * Math.cos(angle), 37 - 11 * Math.max(0, Math.sin(angle))];
  });
  return { feet, tilt: 0.055 * Math.sin(2 * Math.PI * phase), head: 0, bounce: 0.06 * Math.sin(2 * Math.PI * phase + 1) };
};
/** Path of a jump, p = 0 take-off … 1 landing */
const jumpAt = (p) => ({ x: mix(TRACK.start, TRACK.end, p), y: TRACK.up + TRACK.high * 4 * p * (1 - p), z: TRACK.z });
const jumping = (p) => {
  const u = clamp(p);
  return { feet: u < 0.5 ? mixFeet(FEET.reach, FEET.tuck, s2(u * 2)) : mixFeet(FEET.tuck, FEET.down, s2(u * 2 - 1)), tilt: mix(0.36, -0.36, s2(u)), head: mix(-0.2, 0.22, s2(u)) };
};
/** What sheep `number` does at p = its share of the jump: { at, feet, tilt, head }, or null as long as it is not there */
function doing(t, number, p) {
  if (p < 0) {
    const leap = s2(lin(-0.14, 0, p));
    if (number === 1) { // the first one stands at the fence already, and goes down on its knees before it jumps
      const dip = 0.13 * Math.sin(Math.PI * lin(-0.42, 0, p));
      const waiting = { feet: FEET.stand.map(([x, y]) => [x, y - 100 * dip]), tilt: -0.5 * dip, head: 0.07 * Math.sin(t * 5) };
      return { at: { x: TRACK.start, y: TRACK.up - dip, z: TRACK.z }, ...mixPose(waiting, jumping(0), leap) };
    }
    if (p < -0.75) return null;
    const x = TRACK.start - p * TRACK.air * TRACK.pace;
    const run = gallop(x, number);
    return { at: { x, y: TRACK.up + run.bounce * (1 - leap), z: TRACK.z }, ...mixPose(run, jumping(0), leap) };
  }
  const place = PLACES.get(number);
  if (!place && p >= 1) {
    const since = (p - 1) * TRACK.air;
    if (since > 2.4) return null;
    const x = TRACK.end - since * TRACK.pace * 1.12;
    const run = gallop(x, number);
    const settled = s2(lin(0, 0.16, since));
    return { at: { x, y: TRACK.up + run.bounce * settled - 0.15 * Math.exp(-11 * since) * Math.sin(17 * since), z: TRACK.z }, ...mixPose(jumping(1), run, settled) };
  }
  if (!place || p < LEAVE) return { at: jumpAt(p), ...jumping(p) };
  // it leaves the jump with the speed it has, and comes to rest in the air
  const u = clamp(((p - LEAVE) * TRACK.air) / FLOAT);
  const [start, before] = [jumpAt(LEAVE), jumpAt(LEAVE - 0.02)];
  const along = (axis) => {
    const speed = ((start[axis] - before[axis]) * FLOAT) / (0.02 * TRACK.air);
    return start[axis] * (2 * u ** 3 - 3 * u ** 2 + 1) + speed * (u ** 3 - 2 * u ** 2 + u) + place[axis] * (3 * u ** 2 - 2 * u ** 3);
  };
  const dangling = { feet: [0, 1, 2, 3].map((i) => [3 + 3.5 * Math.sin(t * 1.5 + i * 1.7 + number), 39]), tilt: 0.05 * Math.sin(t * 0.9 + number), head: 0.1 * Math.sin(t * 0.8 + number) };
  return { at: { x: along('x'), y: along('y') + 0.05 * Math.sin(t * 1.25 + number) * s2(u), z: along('z') }, ...mixPose(jumping(LEAVE), dangling, s2(u)) };
}
/** { x, y, k = px per metre, feet, tilt, head } on the screen, or null as long as it is not there */
export function whereIs(S, t, number, apex) {
  const now = doing(t, number, (t - apex) / TRACK.air + 0.5);
  if (!now) return null;
  const { at, ...pose } = now;
  const [x, y] = spot(S, at.x, at.y, at.z);
  return { x, y, k: size(S, at.x, at.z), ...pose };
}
/** wool, grown: see sheep() */
export function counted(ctx, S, t, number, apex, { turned = Infinity, ...made } = {}) {
  const now = whereIs(S, t, number, apex);
  if (!now || now.x < -now.k || now.x > W + now.k) return;
  const { x, y, k, ...pose } = now;
  const gold = PLACES.has(number) ? lin(turned, turned + 0.14, t) : 0;
  if (gold > 0) glow(ctx, x, y, k * 1.45, gold);
  sheep(ctx, x, y, k * (gold > 0 ? 1 + 0.16 * Math.sin(Math.PI * lin(turned - 0.02, turned + 0.34, t)) : 1), number, { gold, ...pose, ...made });
}

const glowPicture = (half) => memo(`meadow glow ${half}`, () => plate(2 * half, 2 * half, (x, y) => clamp(1 - Math.hypot(x - half, y - half) / (half - 2)) ** 1.8, [[0, GOLD.deep, 0], [0.4, '#c98f2f', 0.2], [1, GOLD.light, 0.75]], { grain: 0.16, step: 4, seed: 5 }));
export const glow = (ctx, x, y, r, a) => {
  ctx.save();
  ctx.globalAlpha *= a;
  ctx.drawImage(glowPicture(r > 110 ? 320 : 100), x - r, y - r, 2 * r, 2 * r);
  ctx.restore();
};

// ── the flock: every other prime up to 1300. On a square spiral of all numbers, as Ulam drew it, they stand on slanting lines ──
const isPrime = (n) => n > 1 && Array.from({ length: Math.floor(Math.sqrt(n)) - 1 }, (_, i) => i + 2).every((d) => n % d);
const CEILING = 7.5; // metres
const FLOCK = memo('meadow flock', () => {
  const random = prng(31);
  const [bedView, farView] = [eye(VIEW.bed), eye(VIEW.far)];
  const list = [];
  let [x, z, dx, dz, run, left, turns] = [0, 0, 1, 0, 1, 1, 0];
  for (let n = 1; n < 1300; n++) {
    if (n > 13 && isPrime(n)) list.push({ number: n, ...unturned(-1.5 + 1.72 * x + 0.5 * (random() - 0.5), 26 + 1.72 * z + 0.5 * (random() - 0.5)), y: CEILING + 2.2 * (random() - 0.5), phase: random() * 7, big: mix(0.94, 1.16, random()) });
    x += dx;
    z += dz;
    if (--left) continue;
    [dx, dz] = [-dz, dx];
    run += ++turns % 2 ? 0 : 1;
    left = run;
  }
  // none in front of the moon, and none hidden behind another one
  const place = (S, one) => [...spot(S, one.x, one.y, one.z), size(S, one.x, one.z) * one.big];
  const free = list.filter((one) => depth(farView, one.x, one.z) > 7 && [bedView, farView].every((S) => {
    const [px, py, k] = place(S, one);
    const [mx, my, r] = moonAt(S);
    return depth(S, one.x, one.z) < 5 || Math.hypot((px - mx) / (r * 1.25 + 0.75 * k), (py - my) / (r * 1.25 + 0.6 * k)) > 1;
  })).sort((a, b) => depth(farView, a.x, a.z) - depth(farView, b.x, b.z));
  const kept = [];
  for (const one of free) {
    const [px, py, k] = place(farView, one);
    if (kept.every(({ at }) => Math.hypot((px - at[0]) / 1.5, py - at[1]) > 0.33 * (k + at[2]))) kept.push({ ...one, at: [px, py, k] });
  }
  return kept;
});
/** The ones that the camera sees, the farthest first: { number, x, z in metres, px, py and k = px per metre on the screen } */
export const inTheSky = (S, t) => FLOCK.map((one) => ({ ...one, away: depth(S, one.x, one.z) })).filter(({ away }) => away > 5).sort((a, b) => b.away - a.away).map((one) => {
  const [px, py] = spot(S, one.x, one.y + 0.12 * Math.sin(t * 0.8 + one.phase), one.z);
  return { ...one, px, py, k: (S.f / one.away) * one.big };
}).filter(({ px, py, k }) => px > -k && px < W + k && py > -k);
const whole = (number, mood) => art(`small sheep ${number} ${mood}`, BOX.w, BOX.h, (c) => {
  c.translate(BOX.x, BOX.y);
  drawLegs(c, [[4, 38], [0, 36], [3, 38], [-2, 36]], mood);
  drawBody(c, number, mood, 1.5);
  drawHead(c, 0, mood);
}, 1.5);
/** mood: 'dim' | 'gold' */
export const smallSheep = (ctx, number, mood, px, py, k, a = 1) => {
  ctx.save();
  ctx.globalAlpha *= a;
  ctx.drawImage(whole(number, mood), px - k, py - 0.86 * k, 2 * k, 1.6 * k);
  ctx.restore();
};
/** gold(sheep) → 0..1 how far it has turned to gold */
export function flock(ctx, S, t, { gold = () => 0 } = {}) {
  for (const one of inTheSky(S, t)) {
    const { number, px, py, k } = one;
    const u = gold(one);
    if (u < 1) smallSheep(ctx, number, 'dim', px, py, k, 0.9);
    if (u <= 0) continue;
    glow(ctx, px, py, 1.3 * k, 0.75 * u);
    smallSheep(ctx, number, 'gold', px, py, k * (1 + 0.22 * Math.sin(Math.PI * u)), u);
  }
}
