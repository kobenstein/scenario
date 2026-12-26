// An arm for people who stand large in the picture, like fullArm in s3_teile and called in the same way, but its light turns with the arm: no side of the sleeve changes at once when it lies across the light.
// Its cloth bulges a little and has creases on the inside of the elbow, the deeper the more the arm is bent.
import { clamp, form, limb, mix, rgba, sh } from '../../../../bausatz/index.mjs';
import { hand, handAt } from '../../../../bausatz/hands.mjs';
import { joint } from '../../../../bausatz/person-parts.mjs';

const QUARTER = Math.PI / 2;
/** Outline of one piece of the sleeve from a to b. flat = it ends straight at b, like a cuff */
function pieceOf(a, b, wideA, wideB, flat, belly) {
  const long = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
  const way = Math.atan2(b[1] - a[1], b[0] - a[0]);
  const [cos, sin] = [Math.cos(way), Math.sin(way)];
  const put = (along, aside) => [a[0] + along * cos - aside * sin, a[1] + along * sin + aside * cos];
  const half = (u) => mix(wideA, wideB, u) + belly * Math.sin(Math.PI * u);
  const round = ([x, y], r, from, to) => Array.from({ length: 13 }, (_, i) => { const angle = way + mix(from, to, i / 12); return [x + r * Math.cos(angle), y + r * Math.sin(angle)]; });
  const side = (s) => [0.2, 0.4, 0.6, 0.8].map((u) => put(u * long, s * half(u)));
  return [...round(a, wideA, QUARTER, 3 * QUARTER), ...side(-1), ...(flat ? [put(long, -wideB), put(long + 4, 0), put(long, wideB)] : round(b, wideB, -QUARTER, QUARTER)), ...side(1).reverse()];
}
/** How strongly the light meets both sides of a piece: 1 = the side on the right of its way, 0 = straight from the front */
function cloth(c, look, a, b, wideA, wideB, flat, { sun, shine, shade, rim }, creases) {
  const [coat, lit, dark] = look.coat;
  const outline = pieceOf(a, b, wideA, wideB, flat, 0.035 * Math.hypot(b[0] - a[0], b[1] - a[1]) * 0.5);
  if (look.flat) return form(c, outline, coat);
  const long = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
  const across = [-(b[1] - a[1]) / long, (b[0] - a[0]) / long];
  const facing = clamp(across[0] * sun[0] + across[1] * sun[1], -1, 1);
  const w = Math.max(wideA, wideB);
  const [mx, my] = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const at = (u) => [mx + across[0] * w * u, my + across[1] * w * u];
  const steps = [];
  for (const s of [-1, 1]) {
    const toLight = clamp(0.5 + 0.5 * s * facing * 1.6); // 1 = this side looks into the light, 0 = away from it, in between both a little
    const deep = shade * clamp(1.25 - 1.6 * toLight);
    if (deep > 0.01) steps.push(sh(...at(1.15 * s), ...at(mix(0.5, -0.35, clamp(1 - toLight * 1.4)) * s), dark, deep));
    const bright = shine * clamp(1.7 * toLight - 0.62);
    if (bright > 0.01) steps.push(sh(...at(1.1 * s), ...at(0.1 * s), lit, bright));
    if (rim > 0) steps.push(sh(...at(1.08 * s), ...at(0.62 * s), lit, rim * (1 - toLight)));
  }
  return form(c, outline, coat, ...steps, creases, flat && ((q) => {
    const back = 0.16 * wideB + 5;
    const [ex, ey] = [b[0] - (back * (b[0] - a[0])) / long, b[1] - (back * (b[1] - a[1])) / long];
    form(q, limb([[ex - across[0] * wideB * 1.1, ey - across[1] * wideB * 1.1], [ex + across[0] * wideB * 1.1, ey + across[1] * wideB * 1.1]], [0.032 * wideB, 0.032 * wideB], 4), rgba(dark, 0.8)); // the seam of the cuff
  }));
}
/** Creases that run out from the inside of the elbow: on the forearm (dir = towards the hand) or on the upper arm */
const creasesOf = (look, joints, far, other, wide) => (c) => {
  const long = Math.hypot(far[0] - joints[0], far[1] - joints[1]) || 1;
  const [dx, dy] = [(far[0] - joints[0]) / long, (far[1] - joints[1]) / long];
  const back = Math.hypot(other[0] - joints[0], other[1] - joints[1]) || 1;
  const cross = dx * ((other[1] - joints[1]) / back) - dy * ((other[0] - joints[0]) / back); // on which side the arm is bent, and how much
  const bent = clamp(1.4 * Math.abs(cross));
  if (bent < 0.06) return;
  const s = cross > 0 ? 1 : -1;
  const at = (along, aside) => [joints[0] + wide * (along * dx - aside * s * dy), joints[1] + wide * (along * dy + aside * s * dx)];
  for (const [from, to, high, thick] of [[0.15, 0.55, 0.05, 0.05], [0.5, 1.02, 0.3, 0.042], [0.95, 1.5, 0.52, 0.03]]) {
    form(c, limb([at(from, 1.02), at(mix(from, to, 0.5) + 0.06, mix(1, high, 0.45 * bent)), at(to, mix(1, high, bent))], [0.4 * thick * wide, thick * wide * bent, 0.2 * thick * wide], 14), rgba(look.coat[2], 0.62 * bent));
  }
};

/**
 * One arm with a hand of hands.mjs. It ends where the middle of the palm has to be. All places in the units of the picture or of a body, whatever ctx stands in
 * how = everything hand() takes: pose, yaw, pitch, roll, side, holds, only, plain … · elbow = its place, or bend = 1 | −1: to which side it goes, with the lengths upper and fore
 * part: 'all' | 'upper' | 'hand' | 'fore' | 'below' (hand and forearm) | 'front' (only the fingers in front of a held thing, after 'all' with only: 'behind' and the thing)
 * size = from the wrist to the tip of the middle finger · wide = half the sleeve at shoulder, elbow and cuff · sun = direction the light comes from · shine, shade, rim 0..1
 */
export function longArm(c, look, shoulder, palm, how, { bend = 1, elbow = null, upper = 164, fore = 138, size = 118, wide = [47, 43, 30], sun = [0.8, -0.6], shine = 0.9, rim = 0, shade = 0.7, part = 'all' } = {}) {
  const options = { look, l: clamp(0.5 - 0.9 * sun[0]), r: clamp(0.5 + 0.9 * sun[0]), top: clamp(-sun[1]), under: clamp(sun[1]), shade: 0.75, lines: 0, ...how, sleeve: false };
  const loose = handAt(...palm, size, options).wrist;
  const joints = elbow ?? joint(shoulder, loose, upper, fore, bend);
  const drawn = { ...options, elbow: [mix(loose[0], joints[0], 0.62), mix(loose[1], joints[1], 0.62)] }; // the bare forearm ends inside the sleeve
  const [wx, wy] = handAt(...palm, size, drawn).wrist;
  const long = Math.hypot(wx - joints[0], wy - joints[1]) || 1;
  const cuff = [wx - (6 * (wx - joints[0])) / long, wy - (6 * (wy - joints[1])) / long];
  const light = { sun, shine, shade, rim };
  if (part === 'front') hand(c, ...palm, size, { ...drawn, only: 'before' }); // the kit draws the bare forearm with it, the sleeve goes over that again
  if (part === 'all' || part === 'upper') cloth(c, look, shoulder, joints, wide[0], wide[1], false, light, creasesOf(look, joints, shoulder, cuff, wide[1]));
  if (part === 'all' || part === 'hand' || part === 'below') {
    if (!look.flat) form(c, (q) => q.ellipse(...cuff, wide[2] * 0.3, wide[2] * 0.96, Math.atan2(wy - joints[1], wx - joints[0]), 0, 7), look.coat[2]); // the dark inside of the cuff
    hand(c, ...palm, size, drawn);
  }
  if (part === 'all' || part === 'fore' || part === 'below' || part === 'front') cloth(c, look, joints, cuff, wide[1], wide[2], true, light, creasesOf(look, joints, cuff, shoulder, wide[1]));
  return joints;
}
