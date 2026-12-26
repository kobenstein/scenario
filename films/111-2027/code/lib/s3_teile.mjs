// What several pictures of station 3 share: the furnace crew, arms that end where a thing is, long shadows on any ground, and boards with words on them.
import { art, blob, circlePts, clamp, dress, flatLook, form, limb, memo, mix, mixHex, orb, P, rgba, scaled, sh, trace, type } from '../../../../bausatz/index.mjs';
import { hand, handAt, POSE } from '../../../../bausatz/hands.mjs';
import { breath, handShape, joint } from '../../../../bausatz/person-parts.mjs';

export { type };

// ── who works at the furnace ──
/** The green suits and blue gloves are the ones of the real crew in clip C4 */
export const CREW = dress(['#35594c', '#d6efb0', '#132b2c'], 'light', { hair: '#2a1c18' });
/** The same for somebody else of the crew */
export const CREW_BROWN = dress(['#2f4f4b', '#cfe8b4', '#102628'], 'brown', { hair: '#140f22' });
/** The blue of their gloves: [base, lit, dark] */
export const GLOVE = ['#3f86d8', '#d3efff', '#173f86'];
/** Somebody in the crew's suit and gloves */
export const GLOVED = { ...CREW, skin: GLOVE };

/** A white safety helmet, origin in the middle of the head, 100 units = half the width of a head of person-parts. turn −1 … 1 as in headF, back 1 = from behind, lamp 0..1 = its light */
export function helmet(ctx, x, y, size, { turn = 0, back = 0, lamp = 0, tilt = 0, l = 1, r = 1 } = {}) {
  scaled(ctx, x, y, size / 100, (c) => {
    const m = 34 * Math.sin((turn * Math.PI) / 2) * (back ? -1 : 1);
    const shell = [[-108, -4, 1], [-104, -58], [-66, -112], [m * 0.3, -132], [66, -112], [104, -58], [108, -4, 1], [m + 58, 8], [m, 12], [m - 58, 8]];
    form(c, (q) => blob(q, shell), '#dfe6fb', sh(0, 30, 0, -70, '#7d8bd0', 0.85), sh(-116, -50, -30, -40, '#ffffff', 0.95 * l), sh(118, -40, 44, -40, '#ffffff', 0.6 * r));
    for (const side of [-1, 0, 1]) form(c, limb([[m * 0.6 + side * 44, -14], [m * 0.8 + side * 36, -78], [m * 0.5 + side * 18, -122]], [4.5, 5, 3]), rgba('#7d8bd0', 0.55), sh(m + side * 44 - 7, 0, m + side * 44 + 1, 0, '#ffffff', 0.8));
    form(c, (q) => blob(q, [[-126, 2], [-104, -16], [m, -6], [104, -16], [126, 2], [100, 20], [m * 1.2, back ? 14 : 30], [-100, 20]]), '#f3f6ff', sh(0, 34, 0, 2, '#8b98da', 0.9), sh(-130, 0, -70, 4, '#ffffff', l));
    if (!back) {
      form(c, (q) => q.roundRect(m - 34, -74, 68, 52, 14), '#2a336f', sh(m + 40, 0, m - 10, -40, '#0f1440', 0.9), sh(m - 38, -60, m - 14, -50, '#8f9ae0', 0.7));
      form(c, circlePts(m, -48, 21, 40), mixHex('#8f7a5a', P.g1, Math.round(lamp * 12) / 12), orb(m - 4, -52, 20, '#ffffff', 0.35 + 0.65 * lamp));
    }
  }, tilt);
}

// ── arms that end where a thing is ──
/**
 * One arm in the units of the body (1000 = height, feet at 0): from the shoulder to the point where the hand has to be. bend: 1 or −1 = to which side the elbow goes
 * look: whose coat and hand · palm = rotation of the hand · side = −1 | 1 where the light on it comes from · part: 'all' | 'sleeve' | 'hand'
 */
export function armTo(c, look, shoulder, hand, { bend = 1, palm = null, l = 0.4, r = 1, shade = 0.55, thumb = -1, upper = 156, fore = 150, wide = [47, 44, 31], part = 'all', back = null } = {}) {
  const elbow = joint(shoulder, hand, upper, fore, bend);
  const way = Math.atan2(hand[1] - elbow[1], hand[0] - elbow[0]);
  const wrist = [hand[0] - 25 * Math.cos(way), hand[1] - 25 * Math.sin(way)];
  const [coat, lit, dark] = look.coat;
  const steps = look.flat ? [] : [
    sh(mix(shoulder[0], elbow[0], 0.5) + 60, mix(shoulder[1], elbow[1], 0.5) + 60, mix(shoulder[0], elbow[0], 0.5) - 10, mix(shoulder[1], elbow[1], 0.5) - 14, dark, shade),
    r > 0 && sh(Math.max(shoulder[0], elbow[0], wrist[0]) + 50, 0, Math.max(shoulder[0], elbow[0], wrist[0]) - 12, 0, lit, r),
    l > 0 && sh(Math.min(shoulder[0], elbow[0], wrist[0]) - 50, 0, Math.min(shoulder[0], elbow[0], wrist[0]) + 6, 0, lit, l)];
  if (part !== 'hand') form(c, limb([shoulder, elbow, wrist], wide), back ?? coat, ...steps);
  if (part !== 'sleeve') handShape(c, look, hand[0], hand[1], palm ?? way, r >= l ? 1 : -1, 1.05, thumb);
}

// ── arms with a real hand at their end, for people who stand large in the picture ──
/** Outline of one piece of a sleeve from a to b, so wide to each side. flat = it ends straight at b, like a cuff */
function sleevePiece(a, b, wideA, wideB, flat) {
  const way = Math.atan2(b[1] - a[1], b[0] - a[0]);
  const quarter = Math.PI / 2;
  const round = ([x, y], r, from, to) => Array.from({ length: 13 }, (_, i) => [x + r * Math.cos(way + mix(from, to, i / 12)), y + r * Math.sin(way + mix(from, to, i / 12))]);
  const put = (out, aside) => [b[0] + out * Math.cos(way) - aside * Math.sin(way), b[1] + out * Math.sin(way) + aside * Math.cos(way)];
  return [...round(a, wideA, quarter, 3 * quarter), ...(flat ? [put(0, -wideB), put(4, 0), put(0, wideB)] : round(b, wideB, -quarter, quarter))];
}
/** Fills that piece and lets the light fall on it from the direction `sun` = [x, y] */
function clothPiece(c, look, a, b, wideA, wideB, flat, { sun, shine, shade, rim }) {
  const [coat, lit, dark] = look.coat;
  const outline = sleevePiece(a, b, wideA, wideB, flat);
  if (look.flat) return form(c, outline, coat);
  const long = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
  const across = [-(b[1] - a[1]) / long, (b[0] - a[0]) / long];
  const facing = across[0] * sun[0] + across[1] * sun[1];
  const side = facing < 0 ? -1 : 1;
  const w = Math.max(wideA, wideB);
  const [mx, my] = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const at = (u) => [mx + side * across[0] * w * u, my + side * across[1] * w * u];
  return form(c, outline, coat,
    sh(...at(-1.15), ...at(0.35), dark, shade),
    shine > 0 && sh(...at(1.1), ...at(0.1), lit, shine * (0.4 + 0.6 * Math.abs(facing))),
    rim > 0 && sh(...at(-1.08), ...at(-0.62), lit, rim),
    flat && ((q) => form(q, limb([[b[0] - 9 * (b[0] - a[0]) / long - across[0] * wideB * 1.1, b[1] - 9 * (b[1] - a[1]) / long - across[1] * wideB * 1.1], [b[0] - 9 * (b[0] - a[0]) / long + across[0] * wideB * 1.1, b[1] - 9 * (b[1] - a[1]) / long + across[1] * wideB * 1.1]], [1.5, 1.5], 6), rgba(dark, 0.7))));
}
/**
 * One arm with a hand of hands.mjs, in the units of the body (1000 = height, feet at 0). It ends where the middle of the palm has to be.
 * how = everything hand() takes: pose, yaw, pitch, roll, side, holds, only, plain … · bend: 1 | −1 = to which side the elbow goes, or elbow = its place
 * part: 'all' | 'upper' | 'hand' | 'fore' | 'below' (hand and forearm) | 'front' (only the fingers in front of a held thing, after 'all' with only: 'behind' and the thing) · size = from the wrist to the tip of the middle finger · wide = half the sleeve at shoulder, elbow and cuff
 * sun = direction the light comes from · shine 0..1 = lit edge there · rim 0..1 = lit edge on the other side · shade 0..1 = depth of the shadow
 */
export function fullArm(c, look, shoulder, palm, how, { bend = 1, elbow = null, upper = 164, fore = 138, size = 118, wide = [47, 43, 30], sun = [0.8, -0.6], shine = 0.9, rim = 0, shade = 0.6, part = 'all' } = {}) {
  const options = { look, l: sun[0] < 0 ? 0.9 : 0.15, r: sun[0] > 0 ? 0.9 : 0.15, top: sun[1] < -0.4 ? 0.5 : 0, shade: 0.7, lines: 0, ...how, sleeve: false };
  const loose = handAt(...palm, size, options).wrist;
  const joints = elbow ?? joint(shoulder, loose, upper, fore, bend);
  const drawn = { ...options, elbow: [mix(loose[0], joints[0], 0.62), mix(loose[1], joints[1], 0.62)] }; // the bare forearm ends inside the sleeve
  const [wx, wy] = handAt(...palm, size, drawn).wrist;
  const long = Math.hypot(wx - joints[0], wy - joints[1]) || 1;
  const cuff = [wx - (6 * (wx - joints[0])) / long, wy - (6 * (wy - joints[1])) / long];
  const light = { sun, shine, shade, rim };
  if (part === 'front') hand(c, ...palm, size, { ...drawn, only: 'before' }); // the kit draws the bare forearm with it, the sleeve goes over that again
  if (part === 'all' || part === 'upper') clothPiece(c, look, shoulder, joints, wide[0], wide[1], false, light);
  if (part === 'all' || part === 'hand' || part === 'below') {
    if (!look.flat) form(c, (q) => q.ellipse(...cuff, wide[2] * 0.3, wide[2] * 0.96, Math.atan2(wy - joints[1], wx - joints[0]), 0, 7), look.coat[2]); // the dark inside of the cuff
    hand(c, ...palm, size, drawn);
  }
  if (part === 'all' || part === 'fore' || part === 'below' || part === 'front') clothPiece(c, look, joints, cuff, wide[1], wide[2], true, light);
  return joints;
}
/** The elbow of an arm that hangs: of its two possible places the lower one that lies more to the outside. In between it comes towards us, so it never jumps. out = −1 | 1: the side of the body this arm is on */
export const lowElbow = (shoulder, palm, out = 0, upper = 164, fore = 186) => {
  const [a, b] = [1, -1].map((bend) => joint(shoulder, palm, upper, fore, bend));
  const good = ([x, y]) => y + 0.4 * out * x;
  const x = clamp(0.5 + (good(a) - good(b)) / (0.7 * (Math.hypot(a[0] - b[0], a[1] - b[1]) || 1)));
  const share = x * x * (3 - 2 * x);
  return [mix(b[0], a[0], share), mix(b[1], a[1], share)];
};

const DEGREE = Math.PI / 180;
/** Angle of a held bar in the picture for every fifth degree of yaw from the back of the hand (180) over the thumb to the palm (0), without roll */
const barAngles = (pose, side, pitch) => {
  const first = handAt(0, 0, 1000, { pose, side, yaw: 180, pitch }).grip.angle / DEGREE;
  let last = first;
  return Array.from({ length: 37 }, (_, i) => {
    let now = handAt(0, 0, 1000, { pose, side, yaw: 180 - 5 * i, pitch }).grip.angle / DEGREE;
    now += 180 * Math.round((last - now) / 180);
    last = now;
    return now;
  });
};
/**
 * A fist round a bar, as options for hand() and fullArm(): the bar lies at the angle `bar` in the picture, the forearm comes along the angle `fore` (radians). The hand turns so that its wrist follows the forearm as well as it can.
 * pose = POSE.grip for a thin bar, POSE.mic or POSE.bottle for a thicker one
 */
export function gripAround(side, fore, bar, { pose = POSE.grip, pitch = -50, name = 'grip' } = {}) {
  const table = memo(`bar angles ${name} ${side} ${pitch}`, () => barAngles(pose, side, pitch));
  const [start, end] = [table[0], table.at(-1)];
  const middle = (start + end) / 2;
  let want = (bar - fore) / DEGREE - 90;
  want -= 180 * Math.round((want - middle) / 180); // a bar has no front and no back
  const rising = end > start;
  want = clamp(want, Math.min(start, end), Math.max(start, end));
  const i = Math.max(1, table.findIndex((angle) => (rising ? angle >= want : angle <= want)));
  const share = clamp((want - table[i - 1]) / (table[i] - table[i - 1] || 1));
  const yaw = 180 - 5 * (i - 1 + share);
  let roll = bar / DEGREE - mix(table[i - 1], table[i], share);
  roll -= 180 * Math.round((roll - fore / DEGREE - 90) / 180);
  return { pose, side, yaw, pitch, roll };
}

/** Where a place of the upper body lies when somebody seen from the side (personS, standing still) leans and bends: from the units of the upright body to those of the figure. The same lean, bow, dip and t as in personS */
export const bentPlace = ({ lean = 0, bow = 0, dip = 0, t = 0 } = {}) => ([px, py]) => {
  const about = ([x, y], angle, pivot) => [x * Math.cos(angle) - (y - pivot) * Math.sin(angle), pivot + x * Math.sin(angle) + (y - pivot) * Math.cos(angle)];
  const [x, y] = about(about([px, py], bow, -474), 0.1 * lean, 0); // −474 = the hip of the kit
  return [x - 40 * lean, y + dip - breath(t)];
};

// ── long shadows on any ground ──
/** The shadow of somebody on the ground: feet at [x, y], the shadow of the head ends at [tx, ty], h = height of the person in px. draw(c, look) draws the figure 1000 units high with its feet at 0 */
export function longShadow(ctx, [x, y], [tx, ty], h, draw, { colour = '#0b0e34', a = 0.8, wide = 1 } = {}) {
  if (a <= 0) return;
  ctx.save();
  ctx.globalAlpha *= a;
  ctx.transform((h / 1000) * wide, 0, -(tx - x) / 1000, -(ty - y) / 1000, x, y);
  draw(ctx, flatLook(colour));
  ctx.restore();
}

// ── shapes in perspective ──
/** Corners closer than half a pixel to the one before become one. Without this the drawing library loses a very slender shape in some frames, such as a road that runs to its vanishing point. */
export const firm = (points) => points.filter(([x, y], i) => {
  const [px, py] = points[(i + points.length - 1) % points.length];
  return Math.hypot(x - px, y - py) >= 0.5;
});

// ── open lines ──
/** An open line as `count` points at equal distances, both ends among them. until 0..1 = only so much of the way (resample() of the kit closes its line) */
export function evenly(points, count, until = 1) {
  const way = [0];
  for (let i = 1; i < points.length; i++) way.push(way[i - 1] + Math.hypot(points[i][0] - points[i - 1][0], points[i][1] - points[i - 1][1]));
  let k = 0;
  return Array.from({ length: count }, (_, i) => {
    const target = (way.at(-1) * until * i) / (count - 1);
    while (k < points.length - 2 && way[k + 1] < target) k++;
    const share = clamp((target - way[k]) / (way[k + 1] - way[k] || 1));
    return [mix(points[k][0], points[k + 1][0], share), mix(points[k][1], points[k + 1][1], share)];
  });
}

// ── people so small that nobody sees them breathe ──
const TINY = 120; // px, so high they are painted
/**
 * Somebody far away, painted once per `key` and then only placed: feet at (x, y), h = height in px, up to about 150. draw(c, x, y, h) paints the figure.
 * sway = radians, a little of it keeps them alive
 */
export function tiny(ctx, key, x, y, h, draw, { sway = 0, flip = false } = {}) {
  const [w, high] = [2.2 * TINY, 1.5 * TINY];
  const picture = art(`tiny ${key}`, w, high, (c) => draw(c, w / 2, high - 12, TINY));
  const size = h / TINY;
  ctx.save();
  ctx.translate(x, y);
  if (sway) ctx.rotate(sway);
  ctx.scale(flip ? -size : size, size);
  ctx.drawImage(picture, -w / 2, 12 - high);
  ctx.restore();
}

// ── smaller things ──
/** A painted board on two legs. (x, y) = middle of its face, from −1 | 1 = the light comes from the left or from the right. write(c) draws on it, origin in its middle */
export function sign(ctx, x, y, wide, high, { face = P.cream, edge = '#7c6a94', leg = '#3a2a5c', legs = 120, tilt = 0, from = -1, light = '#fffaf0', shade = '#8d7fbe', write } = {}) {
  scaled(ctx, x, y, 1, (c) => {
    for (const side of [-1, 1]) if (legs) form(c, (q) => q.rect(side * wide * 0.32 - 9, high / 2 - 8, 18, legs + 8), leg, sh(side * wide * 0.32 + from * 12, 0, side * wide * 0.32 - from * 4, 0, light, 0.6));
    form(c, (q) => q.roundRect(-wide / 2 - from * 9, -high / 2 + 10, wide, high, 12), '#2b2458'); // the board is as thick as a door
    form(c, (q) => q.roundRect(-wide / 2, -high / 2, wide, high, 12), edge, sh(0, -high / 2 - 3, 0, -high / 2 + 7, light, 0.8));
    form(c, (q) => q.roundRect(-wide / 2 + 7, -high / 2 + 7, wide - 14, high - 14, 8), face, sh(-from * wide * 0.62, high * 0.4, -from * wide * 0.08, -high * 0.1, shade, 0.75), sh(from * wide * 0.52, -high * 0.3, from * wide * 0.1, 0, light, 0.9));
    write?.(c);
  }, tilt);
}

/** A strip between two arcs round one middle: outer and inner radius, from and to in radians */
export const band = (x, y, outer, inner, from, to, count = 60) => {
  const arc = (radius, a, b) => Array.from({ length: count + 1 }, (_, i) => {
    const angle = mix(a, b, i / count);
    return [x + radius * Math.cos(angle), y + radius * Math.sin(angle)];
  });
  return [...arc(outer, from, to), ...arc(inner, to, from)];
};

/** Runs once through a list of moments: how far the i-th is, each takes `dur`, the next one starts `every` later */
export const turnOf = (t, start, i, every, dur, ease = (x) => x) => ease(clamp((t - start - i * every) / dur));

/** Clips to a path while draw runs */
export function clipped(ctx, path, draw) {
  ctx.save();
  ctx.beginPath();
  if (Array.isArray(path)) trace(ctx, path);
  else path(ctx);
  ctx.clip();
  draw(ctx);
  ctx.restore();
}
export { art };
